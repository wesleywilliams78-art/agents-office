# Handover, 27 Nov 2026: WhatsApp through OpenBot

## Where things stand
Done and confirmed working by Wesley. Nothing is waiting to be built.

Flow: task in the office → Wilhemina (`wapp`) → `whatsapp_summary` (`connectors/openbot-whatsapp`) → OpenBot "WhatsApp Orchestrator" → WhatsApp Web in OpenBot's built-in browser → report waits in the office for his review.

Last checks: `npm run check` 108/108, connector stand-in tests passed, office restarted, `openbot-whatsapp` connected.

## Decided
- OpenBot replaces OpenWA (his choice; I had advised keeping OpenWA).
- The office gets one fixed request, no free text into OpenBot.
- WhatsApp Web in the built-in browser, so his screen is left alone.
- Chats: names containing Qamaria, Creamy or Imran; Music For Life Kids; Yousif's chats; names with recruiter or recruitment.
- He works from the office, not from OpenBot. About 6.5 minutes per catch-up is fine as it is.

## Open
- His step: switch computer use off for the WhatsApp Orchestrator; on the phone, log out any old OpenWA entry under Linked devices.
- OpenBot's site lists a noncommercial licence (licence text not read).
- The 8-minute limit in `REQUEST` is untested on a stuck page.
- OpenBot's own linked WhatsApp and Telegram connections were left as found; the summary does not use them.
- Older failed test cards from `wapp` may still be on the board.
- Nothing is committed.

## Files
- `connectors/openbot-whatsapp/mcp.mjs` (new; `REQUEST` holds the chat rules)
- `mcp.mjs`, `skillaudit.mjs`, `docs/INDEX.md` (changed). The tree also holds earlier uncommitted work that is not from this chat.
- `office.config.local.json`: `openbot-whatsapp` added to `mcp.hidden`
- Brain: `Agents Office/aios-desks.json` (desk `wapp`), `Agents Office/skills/whatsapp/SKILL.md`; earlier copies in `data/brain-backups/*before-openbot`
- Claude Code user scope: MCP `openbot-whatsapp` added, `openwa` removed
- `C:\Users\Wesley\start-office.ps1` starts only the office; old one: `start-office.ps1.openwa-backup-20261127`
- OpenWA kept but stopped: `C:\Users\Wesley\openwa` (volumes and `.env` kept). Do not delete without asking.
- Test: the stand-in script was in the old chat's scratchpad, so it is not in the repo.

## Memory
`openbot-whatsapp` and `openwa-trial-resume` are up to date.
