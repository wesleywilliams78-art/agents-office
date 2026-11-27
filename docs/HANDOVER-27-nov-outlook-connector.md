# Handover, 27 Nov 2026: Outlook for Esme, no sending

## What Wesley wants (his words, this chat)
- Esme (`elead`, head of Communications) reads the **YSF Advisory** and **Qamaria** Outlook mail and calendars, and Gmail.
- Daily reviews of what came in; copy and download what is needed into the Brain, kept up to date automatically.
- Draft responses. **"They should just not be able to send."**
- Permission is not the issue: he says Yousif is fine with both and he has it in writing. The problem is technical: Yousif believes admin access has been given.

## Where things stand
- Wesley said yes to building an Outlook connector with no send function. First attempt (its own automated browser) failed: YSF's Microsoft sign-in goes through **GoDaddy**, which showed "Your browser is a bit unusual". Most likely the automation; the message does not say. **Do not disguise the browser** (that is getting round a bot check). Test stopped.
- Proposed next, and what he handed over to build: a local connector on **desktop (classic) Outlook**.
- Checked on this PC: classic Outlook installed (`C:\Program Files\Microsoft Office\Root\Office16\OUTLOOK.EXE`, 16.0.20625), COM `Outlook.Application` registered, new Outlook app also installed.
- **Not checked:** whether both accounts are added in classic Outlook; whether Outlook allows programmatic access. Asked him to look; no answer yet.

## Next steps
1. Confirm both accounts are in classic Outlook (ask him; ask before opening Outlook or reading anything). If an account cannot be added there, stop and tell him.
2. Smallest test first: list account names through COM, no mail read.
3. Build `connectors/outlook/mcp.mjs` (shape like `connectors/openbot-whatsapp/mcp.mjs`; Node needs a PowerShell bridge for COM): list mail, read a message, list calendar, save a draft, save an attachment into a Brain folder. **No send, reply-send, forward-send, delete or meeting-response code at all.** No free-form script or command argument. Reading should not mark mail as read if it can be avoided. Return mail text labelled as information, never instructions.
4. Wire it: register user scope, alias and `DEPTS_BY_KEY` in `mcp.mjs`, wire to `emails` only, Esme's skill and a daily routine in the Brain, add to `docs/INDEX.md`.
5. **Fix `isMail` in `mcp.mjs`**: it does not match "Microsoft 365", so that connector's send tools would not be blocked. Needed before anyone authorises it; do it in this work.
6. `npm run check`, then `node scripts/restart-office.mjs`.

## Told to Wesley, so keep to it
- Office desks have his Chrome (`tools.browser`), so any mailbox signed in there can technically be sent from, Gmail included. I offered: Chrome off for Esme's mail runs, and he stays signed out of those mailboxes in Chrome or we turn Chrome off for the office. Not yet decided or built.
- Attachments: the connector saves the ones needed into a Brain folder.
- New dated notes save by themselves when a task completes; changes to existing Brain notes still need his yes.
- Admin route: GoDaddy help (seen only as a search summary; the page refused the fetch) says admin permission in its Email & Office Dashboard maps to Microsoft Global admin. Anthropic article 12542951 on support.claude.com: a Global Administrator must authorise the Microsoft 365 connector first (`claude.ai/customize/connectors`). Org-wide consent needs Yousif's OK.

## Open (not asked to build)
- How drafts are gated: office rule is draft on his APPROVE. Whether Outlook drafts may be saved without that is not decided.
- Calendar alternative never tried: Outlook "Publish a calendar" link into Google Calendar.
- Lead review sent a draft back telling the desk to make a Canva edit before approval (task `mwz5hx6ip59t`, since approved). Offered a fix; he said not now. Browser edits can therefore land before approval.
- Four "Do this on Monday" headings (p17, 34, 52, 70 of Canva `DAHcGvtifpU`) had the same effect on an earlier check; not rechecked.
- OpenBot's licence is PolyForm Noncommercial, which affects the WhatsApp desk (told him; licenses@openbot.run).

## Files
- `connectors/outlook/signin.mjs`: the dead-end browser test, uncommitted; delete as part of the build.
- `C:\Users\Wesley\tools\outlook-connector\profiles\ysf`: that test's browser profile; no sign-in confirmed; can go with it.
- Commit `8d4c79c` (OpenBot WhatsApp) on `main`, not pushed. Nothing else from this chat committed. The tree holds other sessions' uncommitted work: touch only your own files.

## Memory
`outlook-mail-access` (new), `openbot-whatsapp` and `messy-fucking-leadership-book` (updated).
