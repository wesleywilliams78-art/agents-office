# Handover: Creamy 2.1, Site Approval Pack signed off (27 Nov 2026)

Continues `docs/HANDOVER-27-nov-creamy-2-1.md` (and the ones it points to) for Drive ids, sign-off workflow and build kit.

## Done this chat
- **2.1 Site Approval Pack v1.0 SIGNED OFF** (white docx, 17 pages: front cover with pink waves, contents, four approval stages, what Creamy looks for, submission checklist, seven forms). Drive 2. New Business Setup & Support `1hLocSDr2qTyIHCzUwVPm43A9EfF5Gg_D`, id `1nvmHjc08hdh8bS6qCj0LAMIedtqdLQyo`.
- **Seven standalone forms SIGNED OFF** in the same folder: Site Proposal Form, Site Visit Checklist, Site Evaluation Checklist, Lease Summary, Catchment Area Analysis, Site Visit Report, Lease Legal Review Confirmation. Same source as the pack, so they match. All drafts binned.
- **Live manual:** `Creamy Operations Manual v1.3.docx`, new id `1bQb888uXYXv4YoJS-wUI--HbnXBMA5h_` (Ops Manual `1UGCx7nl6asdh63a3GTb-tggClD5abZJd`). Archive `1MTL0PpL769q9Za98bDc5gnJ8wFyn9bmp` gained "before 2.1 resources built edit" (`1qMUP0lStgoAKIQLwk6_KqDLrv5j6Ta3O`); old live file binned. Nine 2.1 rows (including the Decision Letters) read "Built: ... v1.0, signed off" in the section tables and Appendix A. Pack row moved to the top of the first 2.1 Tools & Resources table and first among 2.1 rows in its Appendix A tier.
- **Master Changelog** rebuilt, 3 pages, id `1Cl6rM6okn7mtlqbS7d1sBqpfAM1gQ6sE` (1. Introduction `16B2y3mBTx4GLU8QMmfSeeiZ8BTt8LDwY`).
- **Brain:** eight resource notes `status: done` with the new links; pack first in the 2.1 section note.

## Later 27 Nov: Head Office Site Review signed off (these ids replace the ones above)
- **Site Evaluation Scorecard v1.0** `1euZHh9zSMBZAOggUZHkwluAkKDavh66S` and **Post-opening Site Performance Review v1.0** `1tnQEE_z8qXQpTY6zeQBzBotqLPnFGZEP`, white Word, 3 pages each, in Drive 2. Drafts binned. Build: `build_sitereview.js`. No combined file.
- Choices in them: pass or fail tests are site type, evening and weekend culture, window frontage, site visit test and premium pricing; "evening" is weekdays from 17:00.
- **Live manual** `1MHO9Ek60OQKjpZGkPh1Mxwd4_pWE-3va` (edit: `edit_manual_21_review.py`); Archive gained "before site review resources built edit" `1lKkyxzN7EcNumEPmVW3LvVPdoih-EF6d`.
- **Master Changelog** `1BjYMlhCsAL-wiW16O-jRq9kNg4YhdQiH`, 3 pages.
- Brain notes done.

## Later 27 Nov: item 3 built as DRAFT (awaiting sign-off)
- **Site Economics Model v1.0 DRAFT** `1qDm1HIicJji1RfR4qnKS3UCQSNQBeWVL` (How to use, Ceiling, Model: tests, unit P&L chain, 60–120% sensitivity) and **Stage Gate Tracker v1.0 DRAFT** `1aWCA_x3-np5tKsWN6XzGYIesN1vH0tDa` (60 rows, 14-day, 12-week, lease and fit-out breach checks, quarterly summary). Build: `python build_siteexcel.py <outDir> DRAFT|"SIGNED OFF"`. Formulas tested with sample figures through LibreOffice.
- On sign-off: rebuild SIGNED OFF, upload, bin drafts, Brain notes done, manual rows "Occupancy-cost ceiling and break-even model" and "Stage gate tracker" (copy `edit_manual_21_review.py`, archive the live manual first), Changelog row.

## Next: five 2.1 rows plus one blocked (item 3 is in review)
3. Site Economics and Stage Gate Tracker, Excel: occupancy-cost ceiling and break-even model; stage gate tracker.
4. Site Type Guide, white Word: classification guide; shopping centre exception checklist.
5. Priority City Profiles, white Word: Bergen, Trondheim, Stavanger, Kristiansand. Source: "Creamy Best Norwegian Cities to Grow In Ranked v1.0", id `15qi7oYhd2pcNsOr8wbAepxBNmdFDVG0C` (weights assumed; Kristiansand confidence thin).
- Food court adaptation brief stays blocked (future workstream).
- Ask whether any of these also need a combined file, as the pack did (memory `creamy-partner-packs`).

## 2.1 manual rules the next documents rest on
- Scorecard: each criterion meets / partially / does not meet, with evidence; no minimum total score; Head Office keeps final discretion. Rejected outright: shopping centre without independent street entrance, no evening/weekend culture, no window frontage.
- Post-opening review at 3, 6 and 12 months: revenue by day and time and customer mix against the approval assumptions; evening and weekend sales over 50%.
- Model: occupancy cost at or below the ceiling set from unit P&Ls (manual default 12% of projected net sales ex MVA, Head Office to replace); break-even at no more than 80% of projected sales.
- Tracker: four stages, written decision within 14 days, lease signature delays above 12 weeks reviewed, sites evaluated vs approved quarterly.

## Open, none blocking
- Manual still shows "[ADNAN INPUT REQUIRED: minimum 100 m²...]"; the forms print no minimum. Ask Adnan.
- The forms drop the manual's [VERIFY with Norwegian advisor] statements and print no 12% ceiling.
- Drive sorts by file name, so the pack is not top of the folder; Wesley was told, no answer.
- Layouts checked in LibreOffice, not Word.
- Earlier items stand: cover subtitle "tools & resources register, open items"; 5.1 Tools rows still "To be produced"; Appendix B unit food safety lead placeholder; 1.3 Provider support contacts (Adnan, tracker ID 107, plus "who administers Planday?"); Gmail draft to Lajla not sent; audit resources held for site visits (Jan/Feb 2027); Planday questions in the `local_90f3d2f1...` side-session notes folder.

## Build notes
- `scripts/creamy-docs/build_sitepack.js <outDir> "SIGNED OFF"|DRAFT bg_cover_light.png`; cover art: `python make_bg.py <dir> light`. Copy the script, `sop_lib_light.js` (now exports `bgImage`) and `make_bg.py` to a scratch folder; set `NODE_PATH=C:/Users/Wesley/agents-office/node_modules`.
- Manual edit example: `scripts/creamy-docs/edit_manual_21.py` (reads `old.docx`, writes `new.docx`; moves rows while keeping the zebra shading).
- The Drive is mounted: `G:\Shared drives\YSF Advisory - Client Storage\Creamy\Ops Manual\`. Copy the live manual from there to edit it; check size against Drive first.
- Upload with Drive `create_file`, `base64Content: sha256:<hash>:<path>`, conversion disabled.
- `build_changelog.js` fits 3 pages with the current spacing; each new row may need a layout check.
- Nothing in `scripts/creamy-docs/` or these handovers is committed; commit only if Wesley asks.

## Rules
- No visible open items in partner-facing documents; never invent suppliers, codes or figures; one form per purpose.
- DRAFT until Wesley approves; then SIGNED OFF, upload, bin the draft, Brain note done, manual row and changelog.
- Yes/no before any unnamed skill; end each turn with one yes/no and a two-minute step.

## Start prompt for the next chat
Read `docs/HANDOVER-27-nov-creamy-2-1-pack.md`, then tell Wesley in two lines that you are ready, propose the next build (Head Office Site Review) and ask one yes/no. Build nothing until he says. Ask yes/no before running any skill he did not name. Do not commit unless he asks.
