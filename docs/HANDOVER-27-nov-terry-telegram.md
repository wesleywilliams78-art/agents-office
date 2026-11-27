# Handover, 27 Nov 2026: Terry, the Telegram desk

## Where things stand
- **Terry** (`terry`, TELEGRAM, AIOS desk in Communications = `emails`) is live: Brain `Agents Office/aios-desks.json`, skill `Agents Office/skills/telegram/SKILL.md`, portrait `assets/people/terry.png` (Canva generate-image, house prompt).
- **Connector `connectors/telegram-chats/`** (user-scope MCP `telegram-chats`, wired to `emails` via the `telegram` alias in `mcp.mjs`): signs in as Wesley's own Telegram account (shows as "Agents Office" under Telegram Settings > Devices).
  - Tools: `telegram_chats`, `telegram_read` (never marks read), `telegram_save_draft` (cloud draft; refused if he already has one in that chat). No send tool.
  - `guard()` lets through 9 Telegram methods only; send, forward, mark-read, delete and status are refused before they leave the PC. `npm run check` step "telegram-chats connector" scans the code, tests the guard and the new-DM rule.
  - GramJS 2.26.22 + qrcode-terminal 0.12.0 in the connector's own `node_modules` (Wesley approved both downloads).
  - State in `%USERPROFILE%\.claude\channels\telegram-user\` (`app.json`, `session` (plain text, full account access), `chats.json`).
  - `setup.mjs`: Wesley runs it in a terminal tab. Default sign-in is a QR code (Telegram > Settings > Devices > Link Desktop Device); `--code` (+`--sms`) for a login code, which never reached him on 27 Nov and then hit SEND_CODE_UNAVAILABLE. It also re-picks chats and switches new DMs; `--sign-out` ends it.
- **Chats readable:** picked: The Office, OpenBot, Manual Magic AI Ltd Penny. `newDMs` is ON: one-to-one chats from anyone not in his contacts (lane "new DM"); contacts, groups, channels, bots, Telegram's service chat and deleted accounts stay out.
- **Routine `telegram-dms`** (Terry, weekdays 09:00 and 14:00, needsOk false, first run Mon 30 Nov 09:00): replies come as draft decisions, leads as a decision `to: ilm` (Ines). A run with nothing new closes quietly.
- **Account renamed "WRW Hospitality"** (first name WRW, last name Hospitality), professional use only. Profile picture `assets/brand/WRW-avatar-circle.png` (white WRW on logo red, circle, 1024 px), sent to his Telegram and on the Desktop.
- Terry's first catch-up (task `mwzhd227l5vm`) is waiting for review in the office with two decisions: resend the corrected Portugal captions (rec yes) and a disk clean-up step.
- `npm run check` 110/110 (the TEAM smoke test failed once, passed on rerun). Docs: `docs/INDEX.md` line for `connectors/telegram-chats/`. Memory: `telegram-chats-terry.md`.

## Decided by Wesley
- Read and draft, never send, the same as Outlook. OpenBot does not reply on Telegram (no-send rule, licence, no free-text route without his yes).
- Leads from the LinkedIn Telegram link go to Ines.
- No work chats on Telegram yet; the account is for professional use only.

## Next
1. **Commit (needs his yes).** Nothing from today is committed. Repo files: `connectors/telegram-chats/` (not `node_modules`), `check.mjs`, `mcp.mjs`, `docs/INDEX.md`, `assets/people/terry.png`, `assets/brand/WRW-avatar-circle.png`, this note. Other people's uncommitted work is in the tree too: stage only these. Push only `git push fork main`.
2. **His to-do before the link goes live:** done 27 Nov: username **@WRWHospitality** (link `t.me/WRWHospitality`) and Privacy > Messages = Everybody. Left: the link on LinkedIn; optional Telegram Business greeting (Premium) for an instant first reply.
3. **Offered, not answered:** Ada writes the LinkedIn profile line for the Telegram link (yes/no).
4. **Not yet proven:** a real stranger's DM going through the routine to a draft and a hand-off to Ines; that reading leaves unread messages unread (no unread messages existed to test; ReadHistory is refused by the guard).
5. Old terminal tabs from the sign-in (Telegram sign-in, 2, 3, SMS, QR) can be closed.

## Start prompt for the next chat
"Read docs/HANDOVER-27-nov-terry-telegram.md and put the commit to me as a yes/no."
