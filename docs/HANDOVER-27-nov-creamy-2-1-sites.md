# Handover: Creamy 2.1, site review and Excel tools signed off (27 Nov 2026)

Continues `docs/HANDOVER-27-nov-creamy-2-1-pack.md` (pack, seven forms, sign-off workflow, build kit). Ids below replace any older ones there.

## Done this chat (all SIGNED OFF v1.0 by Wesley, 27 Nov, Drive 2. New Business Setup & Support `1hLocSDr2qTyIHCzUwVPm43A9EfF5Gg_D`)
- **Site Evaluation Scorecard** `1euZHh9zSMBZAOggUZHkwluAkKDavh66S` and **Post-opening Site Performance Review** `1tnQEE_z8qXQpTY6zeQBzBotqLPnFGZEP`: white Word, 3 pages each. Build `build_sitereview.js` (copy with `sop_lib_light.js` to a scratch folder; the repo is `"type": "module"`, so run it there with `NODE_PATH`). Pass or fail tests: site type, evening and weekend culture, window frontage, site visit test, premium pricing. "Evening" = weekdays from 17:00.
- **Site Economics Model** `1vPF77scv6EiCxM1TgQuT-wPPuB-czwm3` (How to use, Ceiling from unit P&Ls with 12% default, Model with tests, unit P&L chain, 60–120% sensitivity) and **Stage Gate Tracker** `1i7OxI8aaz-fsswSrJylTXDT7tgFbIqbu` (60 rows, 14-day, 12-week, lease and fit-out breach checks, Quarterly summary). Build `python build_siteexcel.py <outDir> DRAFT|"SIGNED OFF"` (openpyxl). All calculations are formulas; formulas tested with sample figures recalculated in LibreOffice.
- **Live manual** `Creamy Operations Manual v1.3.docx` id `1B6zd6C31Wnx4WxKlquWp3TDkzlw0IIqp` (Ops Manual `1UGCx7nl6asdh63a3GTb-tggClD5abZJd`): four rows marked built (section tables and Appendix A). Edits: `edit_manual_21_review.py`, `edit_manual_21_excel.py` (change the STAT dict for the next rows). Archive `1MTL0PpL769q9Za98bDc5gnJ8wFyn9bmp` gained "before site review resources built edit" and "before site economics and tracker built edit".
- **Master Changelog** `1tGbQreKgML25ieHiBhXN4oZ2RRCukppX`, now 4 pages (Part C on its own page). Next row: add to the v1.3 "What changed" text and an archive row in `build_changelog.js`.
- Brain notes done; 2.1 section note lists only the rows below as todo.

## Next (2.1, Wesley picks)
4. **Site Type Guide**, white Word: site type classification guide (approved / excluded / exception) and shopping centre exception checklist (the four conditions). Manual text: 2.1 "Site type exclusions" (shopping centres excluded with one exception pathway, all four conditions in writing in heads of terms; food courts not yet available; dark kitchens, kiosks/pop-ups, shared premises excluded; no change of site type without approval).
5. **Priority City Profiles**, white Word: Bergen, Trondheim, Stavanger, Kristiansand. Source "Creamy Best Norwegian Cities to Grow In Ranked v1.0", Drive id `15qi7oYhd2pcNsOr8wbAepxBNmdFDVG0C` (weights assumed; Kristiansand confidence thin). Search client Drive before writing anything as not found.
- Food court adaptation brief stays blocked (future workstream).

## Lessons from Wesley this chat
- Do not lock Excel sheets: he could not edit the protected drafts. Leave sheets unlocked and say "type only in the pink cells".

## Open, none blocking
- Manual still shows "[ADNAN INPUT REQUIRED: minimum 100 m²...]". Ask Adnan.
- Ask Adnan for the Strømmen and Grønland unit P&Ls to set the occupancy-cost ceiling.
- Drive sorts by name, so the pack is not top of the folder (Wesley told, no answer).
- Layouts checked in LibreOffice, not Word or Excel.
- Earlier items in the pack handover stand. Nothing in `scripts/creamy-docs/` or the handovers is committed.

## Start prompt for the next chat
Read `docs/HANDOVER-27-nov-creamy-2-1-sites.md`, then tell Wesley in two lines that you are ready, propose the next build (Site Type Guide: classification guide and shopping centre exception checklist, white Word) and ask one yes/no. Build nothing until he says. Ask yes/no before running any skill he did not name. Do not commit unless he asks.
