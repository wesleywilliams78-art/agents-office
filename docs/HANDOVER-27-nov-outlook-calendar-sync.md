# Handover, 27 Nov 2026 (evening): Outlook connector built, calendars synced to Google

## Done in this chat
- **Outlook connector** `connectors/outlook/` (mcp.mjs + outlook.ps1, COM into classic Outlook). Accounts: Wesley@ysfadvisory.com, wesley@qamariacoffee.co.uk (both Exchange, signed in to classic Outlook). Tools: list_accounts, list_mail, read_mail, list_calendar (now with `cancelled`), save_draft, save_attachment (Brain `50-Emails/Attachments/<account>/<date>/`). No send, forward, delete, move or invite-answer code. `npm run check` step "outlook connector" scans for it and checks tools, verbs and wiring. Registered user scope as `outlook`; `mcp.mjs` wires it to `emails` only.
- **Tested live:** reading leaves mail unread, reply drafts land in the right account's Drafts, attachment save works, no Outlook security prompt. Test drafts were deleted (they're in each account's Deleted Items).
- **`isMail` fix** in `mcp.mjs`: Microsoft 365 now counts as mail, so its send tools are blocked.
- **Esme (elead):** "outlook" added to her tools; her brief now says drafts go to Gmail, or Outlook for YSF and Qamaria (in `office.agents.local.json`). Skill `outlook-mail` (Brain, bound to the `emails` dept): daily review, drafts, filing, calendar sync.
- **Routines** (Brain `Agents Office/routines.json`): `outlook-review` (weekdays 08:00, needs OK) and `outlook-calendar-sync` (daily 07:30, no OK needed; deletes and changes to Wesley's own events come as yes/no).
- **Google Calendar is the master (Wesley's rule).** Upcoming meetings: added F&B OS/Circle walkthrough (27 Nov), Harlyy demo (1 Dec), Gather follow up (23 Dec), and the Qamaria UK Baker Street series (Mondays 17:00, 7 Dec–5 Apr). History: 79 added, 45 already there. Every copy says "Copied from the … Outlook calendar" and was created with no invites.
- Deleted the old browser sign-in test (`connectors/outlook/signin.mjs`) and its profile `C:\Users\Wesley\tools\outlook-connector`.
- `npm run check`: 109/109. The SOP builder check failed once and passed on the rerun. The office was restarted after the connector was added.

## Waiting on Wesley
1. Two past meetings were left out because they might duplicate one of his: 23 Sep 16:35 "Regional Director – Virtual Coffee" (vs "Joe & Juice (YSF Email)" 16:30), and 5 Nov 07:00–19:00 "Imran's Diner – Assessment" (vs "Operational Observations: client restaurant" 08:30–17:30). Add either if he says it's separate.
2. He said "two things" and gave only the first. Ask what the second was.
3. Flagged, not acted on: Google "Service" on 2 Feb is 09:00–10:00, while Outlook has 09:00–16:00 at BrewDog Waterloo, and his Doha–Manchester flight lands 12:20 that day. The Imran's Diner Monday site visits (30 Nov, 7 Dec) clash with Baker Street at 17:00. His Google "Creamy check-in" series has no end, while Outlook ends 5 Mar 2027.
4. Open from before: office desks have his Chrome, so any mailbox signed in there could be sent from (choice: Chrome off for Esme's mail runs, or he stays signed out).
5. Nothing committed. Uncommitted, all from this work: `connectors/outlook/`, `mcp.mjs`, the `check.mjs` step (that file also holds other sessions' changes), `docs/INDEX.md`, this note. Push only to `fork`.

## Check next
- First `outlook-calendar-sync` run: Sat 28 Nov 07:30. First `outlook-review`: Mon 30 Nov 08:00. Read their results in the office. Both need the PC on and classic Outlook open.

## Memory
`outlook-mail-access` (updated with the build and the Google-master rule).
