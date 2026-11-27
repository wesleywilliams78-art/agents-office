# Handover, 27 Nov 2026 (evening): WhatsApp charts, updated daily

Follows `HANDOVER-27-nov-openbot-whatsapp.md`. Memory: `openbot-whatsapp`.

## Where things stand
Built, live and viewed in the office. Wilhemina's AIOS card (`/aios#office/emails/wapp`, below "Done lately") charts the last 7 days of WhatsApp: totals, who sends most, who he sends to most, give and take with reply time, weekday and hour grid, mix of kinds.

- First real run (about 20:59, 41 s): 142 received, 96 sent, 10 chats, 21 to 27 Nov.
- `npm run check` 110/110; stand-in tests of the daily update passed (bad totals, refusal, agent not found, clock).
- Office restarted with the daily clock on.

## Not yet seen working
- The first scheduled run, 28 Nov 07:15. Look at the card header ("updated …"), `data/whatsapp-daily.json` (tries, error) and `data/office.out.log` (lines starting ✆).
- A WhatsApp catch-up (`whatsapp_summary`) since the agent name fix.

Both need OpenBot open, "Local scripts" on for "Wilhemina (WhatsApp)", WhatsApp Web signed in, PC awake.

## Decided (Wesley)
- Rolling 7 days only; no long history.
- Full names. M = Mofe (his wife; saved as "My Eternal Love ❤️", shown "Mofe"). T = Tawheed, Imran's Diner (saved "Tawheed - Imrans", shown "Tawheed (Imran's Diner)").
- Once a day through OpenBot, 07:15.
- The four chats he tagged "ignore" stay left out (applied by default, told to him, not re-asked).

## Files
- `connectors/openbot-whatsapp/`: `daily.mjs` (request, checks, clock), `page-stats.js` (read-only script run on WhatsApp Web), `openbot.mjs` (agent name, CLI call), `mcp.mjs` (catch-up, now uses `openbot.mjs`).
- `serve.mjs`: route `/api/whatsapp-stats`, one-minute clock (off under `npm run check`). `src/aios.html`: `waLoad()`, `waCard()`, `.wa` styles.
- `office.config.local.json`: `"whatsapp": { "dailyAt": "07:15" }`.
- `data/` (not in git): `whatsapp-stats.json`, `whatsapp-daily.json`, `whatsapp-names.json` (saved name → shown name), `whatsapp-tags.json` (chat id → "ignore").
- `docs/INDEX.md`, `README.md` updated.

Run it now: `node connectors/openbot-whatsapp/daily.mjs`

## Open
- Nothing is committed. `serve.mjs`, `src/aios.html` and the tree also hold earlier work that is not from this chat, and other files changed while it ran, so check the diff before staging.
- The test harness for the daily update was in the old chat's scratchpad, so it is not in the repo; `npm run check` has no WhatsApp step.
- OpenWA data (Docker volume, `C:\Users\Wesley\openwa`) is still kept; nothing uses it now. Do not delete without asking.
- From the earlier handover, still open: OpenBot's licence is noncommercial (told); advised switching that agent's computer use off.
- The old chat ran on Sonnet 5.5.
