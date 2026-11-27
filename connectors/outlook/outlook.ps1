# Outlook bridge for connectors/outlook/mcp.mjs (27 Nov 2026). Reads mail and calendars in classic Outlook and saves drafts.
# Wesley's rule: the office may read and draft, never send. This file has no call that sends, forwards, deletes or answers a meeting,
# and no way to run a script or command it is given. npm run check scans it for those calls.
# Usage: powershell -File outlook.ps1 <verb>, arguments as JSON on stdin. Prints one JSON object.
# Reading through COM does not mark mail as read: nothing here sets UnRead or opens a window.
param([Parameter(Mandatory = $true)][ValidateSet('accounts', 'list', 'read', 'calendar', 'draft', 'attachment')][string]$Verb)
$ErrorActionPreference = 'Stop'
[Console]::InputEncoding = [Text.Encoding]::UTF8
[Console]::OutputEncoding = [Text.Encoding]::UTF8

function Out-Json($o) { [Console]::Out.Write(($o | ConvertTo-Json -Depth 6 -Compress)) }
function Clip([string]$s, [int]$n) { if (-not $s) { return '' }; $s = ($s -replace '\s+', ' ').Trim(); if ($s.Length -gt $n) { $s.Substring(0, $n) + '...' } else { $s } }
function When($d) { if ($d) { ([datetime]$d).ToString('yyyy-MM-dd HH:mm') } else { '' } }

$raw = [Console]::In.ReadToEnd()
$a = if ($raw -and $raw.Trim()) { $raw | ConvertFrom-Json } else { New-Object psobject }

try {
  $ol = New-Object -ComObject Outlook.Application
  $ns = $ol.GetNamespace('MAPI')
  $accounts = @($ns.Accounts | ForEach-Object { $_ })

  function Get-Account($want) {
    $names = ($accounts | ForEach-Object { $_.SmtpAddress }) -join ', '
    if (-not $want) { throw "Name the account. Accounts in Outlook: $names" }
    $w = "$want".ToLower()
    $hit = @($accounts | Where-Object { $_.SmtpAddress.ToLower() -eq $w })
    if (-not $hit.Count) { $hit = @($accounts | Where-Object { $_.SmtpAddress.ToLower().Contains($w) }) }
    if ($hit.Count -ne 1) { throw "No single account matches '$want'. Accounts in Outlook: $names" }
    $hit[0]
  }
  function Get-Folder($acct, [string]$name) {
    $store = $acct.DeliveryStore
    switch ($name) {
      'inbox' { return $store.GetDefaultFolder(6) }
      'sent' { return $store.GetDefaultFolder(5) }
      'drafts' { return $store.GetDefaultFolder(16) }
      'junk' { return $store.GetDefaultFolder(23) }
      'archive' { foreach ($f in $store.GetRootFolder().Folders) { if ($f.Name -eq 'Archive') { return $f } }; throw 'This account has no Archive folder.' }
      default { throw "Unknown folder '$name'." }
    }
  }
  function Find-Item([string]$id) {
    foreach ($acc in $accounts) {
      try { $x = $ns.GetItemFromID($id, $acc.DeliveryStore.StoreID); if ($x) { return @{ item = $x; account = $acc } } } catch {}
    }
    throw 'No item with that id. List the mail again for fresh ids.'
  }
  function Sender-Address($it) {
    try {
      if ($it.SenderEmailType -eq 'EX') { $u = $it.Sender.GetExchangeUser(); if ($u) { return $u.PrimarySmtpAddress } }
      return $it.SenderEmailAddress
    } catch { return '' }
  }
  function Mail-Row($it) {
    [ordered]@{
      id = $it.EntryID; received = When $it.ReceivedTime; from = $it.SenderName; fromAddress = Sender-Address $it
      to = $it.To; subject = $it.Subject; unread = [bool]$it.UnRead; flagged = ($it.FlagStatus -eq 2)
      attachments = [int]$it.Attachments.Count; preview = Clip $it.Body 240
    }
  }

  switch ($Verb) {
    'accounts' {
      Out-Json @{ accounts = @($accounts | ForEach-Object { [ordered]@{ address = $_.SmtpAddress; name = $_.DisplayName } }) }
    }
    'list' {
      $acct = Get-Account $a.account
      $folder = Get-Folder $acct ([string]$a.folder)
      $days = [int]$a.days; $limit = [int]$a.limit
      $field = if ($a.folder -eq 'drafts') { '[LastModificationTime]' } else { '[ReceivedTime]' }
      $since = (Get-Date).Date.AddDays(1 - $days)
      $items = $folder.Items.Restrict("$field >= '" + $since.ToString('g') + "'")
      $items.Sort($field, $true)
      $q = "$($a.query)".ToLower(); $rows = New-Object System.Collections.ArrayList; $seen = 0; $matched = 0
      $it = $items.GetFirst()
      while ($it -and $seen -lt 3000) {
        $seen++
        $ok = $true
        if ($a.unreadOnly -and -not $it.UnRead) { $ok = $false }
        if ($ok -and $q) { $hay = "$($it.Subject) $($it.SenderName) $($it.SenderEmailAddress)".ToLower(); if (-not $hay.Contains($q)) { $ok = $false } }
        if ($ok) { $matched++; if ($rows.Count -lt $limit) { [void]$rows.Add((Mail-Row $it)) } }
        $it = $items.GetNext()
      }
      Out-Json ([ordered]@{ account = $acct.SmtpAddress; folder = $folder.Name; since = $since.ToString('yyyy-MM-dd'); matched = $matched; shown = $rows.Count; mail = $rows })
    }
    'read' {
      $f = Find-Item ([string]$a.id); $it = $f.item
      $atts = New-Object System.Collections.ArrayList
      for ($i = 1; $i -le $it.Attachments.Count; $i++) {
        $x = $it.Attachments.Item($i)
        [void]$atts.Add([ordered]@{ index = $i; name = $x.FileName; sizeKB = [math]::Round($x.Size / 1KB); file = ($x.Type -eq 1) })
      }
      $body = [string]$it.Body; $max = 30000
      Out-Json ([ordered]@{
          account = $f.account.SmtpAddress; folder = $it.Parent.Name; id = $it.EntryID; received = When $it.ReceivedTime
          from = $it.SenderName; fromAddress = Sender-Address $it; to = $it.To; cc = $it.CC; subject = $it.Subject
          unread = [bool]$it.UnRead; attachments = $atts; truncated = ($body.Length -gt $max)
          body = if ($body.Length -gt $max) { $body.Substring(0, $max) } else { $body }
        })
    }
    'calendar' {
      $acct = Get-Account $a.account
      $start = [datetime]::ParseExact([string]$a.from, 'yyyy-MM-dd', $null); $end = $start.AddDays([int]$a.days)
      $items = $acct.DeliveryStore.GetDefaultFolder(9).Items
      $items.Sort('[Start]'); $items.IncludeRecurrences = $true
      $r = $items.Restrict("[Start] < '" + $end.ToString('g') + "' AND [End] > '" + $start.ToString('g') + "'")
      $resp = @{ 0 = 'none'; 1 = 'organiser'; 2 = 'tentative'; 3 = 'accepted'; 4 = 'declined'; 5 = 'not answered' }
      $rows = New-Object System.Collections.ArrayList
      $it = $r.GetFirst()
      while ($it -and $rows.Count -lt 200) {
        [void]$rows.Add([ordered]@{
            id = $it.EntryID; start = When $it.Start; end = When $it.End; allDay = [bool]$it.AllDayEvent; subject = $it.Subject
            location = $it.Location; organiser = $it.Organizer; required = $it.RequiredAttendees; optional = $it.OptionalAttendees
            response = $resp[[int]$it.ResponseStatus]; recurring = [bool]$it.IsRecurring; cancelled = (@(5, 7) -contains [int]$it.MeetingStatus); notes = Clip $it.Body 400
          })
        $it = $r.GetNext()
      }
      Out-Json ([ordered]@{ account = $acct.SmtpAddress; from = $start.ToString('yyyy-MM-dd'); to = $end.AddDays(-1).ToString('yyyy-MM-dd'); events = $rows })
    }
    'draft' {
      $acct = Get-Account $a.account
      $drafts = $acct.DeliveryStore.GetDefaultFolder(16)
      if ($a.replyTo) {
        $orig = (Find-Item ([string]$a.replyTo)).item
        $d = if ($a.replyAll) { $orig.ReplyAll() } else { $orig.Reply() }   # builds an unsent reply item; nothing goes out
        if ($d.BodyFormat -eq 2) {
          $html = [Net.WebUtility]::HtmlEncode([string]$a.body) -replace "`r?`n", '<br>'
          $d.HTMLBody = ([regex]'(?i)<body[^>]*>').Replace($d.HTMLBody, { param($m) $m.Value + "<div style=`"font-family:Calibri,Arial,sans-serif;font-size:11pt`">$html</div><br>" }, 1)
        } else { $d.Body = [string]$a.body + "`r`n`r`n" + $d.Body }
      } else {
        $d = $drafts.Items.Add(0)
        $d.Subject = [string]$a.subject
        $d.Body = [string]$a.body
      }
      $d.SendUsingAccount = $acct
      foreach ($x in @($a.to)) { if ($x) { [void]$d.Recipients.Add([string]$x) } }
      foreach ($x in @($a.cc)) { if ($x) { $r = $d.Recipients.Add([string]$x); $r.Type = 2 } }
      if ($a.subject -and $a.replyTo) { $d.Subject = [string]$a.subject }
      [void]$d.Recipients.ResolveAll()
      $d.Save()
      Out-Json ([ordered]@{ saved = $true; account = $acct.SmtpAddress; folder = $d.Parent.FolderPath; inAccountDrafts = ($d.Parent.EntryID -eq $drafts.EntryID); subject = $d.Subject; to = $d.To; cc = $d.CC; id = $d.EntryID })
    }
    'attachment' {
      $f = Find-Item ([string]$a.id); $it = $f.item; $i = [int]$a.index
      if ($i -lt 1 -or $i -gt $it.Attachments.Count) { throw "No attachment $i on that mail; it has $($it.Attachments.Count)." }
      $x = $it.Attachments.Item($i)
      if ($x.Type -ne 1) { throw 'That attachment is not a file (an embedded mail or object). Read it from the mail instead.' }
      if ($x.Size -gt 25MB) { throw 'That attachment is over 25 MB.' }
      $name = ($x.FileName -replace '[\\/:*?"<>|\x00-\x1f]', '_').Trim(' .')
      $ext = [IO.Path]::GetExtension($name).ToLower()
      if (@('.exe', '.dll', '.bat', '.cmd', '.com', '.scr', '.msi', '.ps1', '.psm1', '.vbs', '.vbe', '.js', '.jse', '.wsf', '.hta', '.lnk', '.reg', '.jar', '.iso', '.img') -contains $ext) { throw "Refused: $ext files are programs or scripts and are not saved." }
      if (-not $name) { $name = "attachment-$i" }
      $domain = ($f.account.SmtpAddress -split '@')[1] -split '\.' | Select-Object -First 1
      $day = if ($it.ReceivedTime) { ([datetime]$it.ReceivedTime).ToString('yyyy-MM-dd') } else { (Get-Date).ToString('yyyy-MM-dd') }
      $dir = Join-Path (Join-Path ([string]$a.root) $domain) $day
      [void](New-Item -ItemType Directory -Force -Path $dir)
      $dest = Join-Path $dir $name; $n = 2
      while (Test-Path -LiteralPath $dest) { $dest = Join-Path $dir ([IO.Path]::GetFileNameWithoutExtension($name) + " ($n)" + $ext); $n++ }
      $x.SaveAsFile($dest)
      Out-Json ([ordered]@{ saved = $dest; name = $x.FileName; sizeKB = [math]::Round($x.Size / 1KB); from = $it.SenderName; subject = $it.Subject })
    }
  }
} catch {
  Out-Json @{ error = $_.Exception.Message }
}
