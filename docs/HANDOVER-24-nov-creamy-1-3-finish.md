# Handover: Creamy ops manual, Chapter 1.3 nearly done (24 Nov 2026, night)

Continues `docs/HANDOVER-24-nov-creamy-1-3-build.md` (and the three it points to: `...-1-3.md`, `...-1-2-values.md`, `...-manual-resources.md`) for Drive ids, sign-off workflow and build kit. This note covers what changed in the second 1.3 chat.

## Where things stand
- **1.3: 12 of 13 resources signed off.** All in Drive `1. Introduction` (id 16B2y3mBTx4GLU8QMmfSeeiZ8BTt8LDwY), drafts binned, Brain notes `done`. New this chat:
  - Unit Food Safety Lead (white template, 2 pages + guidance). Blank for each unit; Adnan's unit names his wife (name not recorded). Manual 3.6 wording changed to "Operations Manager, or another suitable person the Franchise Owner / Operator appoints and names on the sheet".
  - Rollout Log, Change Communication Template, Implementation Confirmation Form (dark, 2 pages each).
  - Franchisee Acknowledgement Tracker (dark, 2 pages).
  - Digital manual storage platform and Version-controlled repository: closed in the Brain on Wesley's yes, nothing built (Runwell).
- **Escalation log:** one log for the whole manual, home in 3.2. `3.2 Creamy Escalation Log v1.1 SIGNED OFF.docx` is in Drive `3. People` (id 1YxFG957WfF58uObDbwW_iEc08NTRH9bj), white, landscape log page plus guidance. Replaces v1.0 (read-only, Resources folder). The 1.3, 4.3 and 5.7 Brain notes are done by cross-reference. The 6.5 "Escalation log" is a different thing (Head Office's Level B-D support log) and is untouched; build it when 6.5 is worked. Rule: never build a second unit escalation log.
- **Still open in 1.3:**
  - Provider support contacts (EPOS, Planday, Runwell): waiting on Adnan. Tracker ID 107 (owner Adnan); Wesley is emailing him. Build the sheet when the details arrive.
  - Onboarding checklist, manual orientation item (todo): manual 3.1 Day 1 lists "how to use this operations manual"; check the Brain/Drive for the existing 3.1 onboarding checklist first (reuse, do not duplicate); this may be a single line in it, not a new document.
- **Manual edits owed (one re-upload, one changelog row):** live manual is `Creamy Operations Manual v1.3.docx`, id 18J4NuICe8iz7vsxm3utZT_S48QZLGOxB (Ops Manual folder). Archive folder id 1MTL0PpL769q9Za98bDc5gnJ8wFyn9bmp. Needed:
  1. 1.3 Tools rows still say "To be produced" for the resources now built (rollout log, change communication template, implementation confirmation form, acknowledgement tracker, master changelog, contact sheet, food safety lead sheet). Update to name the built resource.
  2. Escalation log rows in 1.3, 3.2, 4.3, 5.7 point at "Escalation log (Chapter 3.2)".
  3. Manual 3.2 text says Head Office is told "the same day" of regulator contact; the signed-off log and the 5.7 SOP say phone within 1 hour for allergen, illness, regulator, media. Wesley signed off the log with the 1-hour wording; ask him to confirm before aligning the 3.2 text (one yes/no).
  4. Chapter 3.6 Roles still says "Operations Manager: runs IK-mat; reviews the folder weekly"; ask whether to say "Food safety lead" instead.
  5. Then add a v1.3 row to the Master Changelog and an Archive row ("before <this edit>"), rebuild with `build_changelog.js` (it is signed off; re-upload and bin the old one, current changelog id 1uGlzD5081-yH--6AYHUzDGbiYX4WsOYZ).
- **Tracker:** ID 107 added (row 100).
- **Next chapter after 1.3:** 1.4 (Brain note in `creamy-manual`); ask Wesley which resource first.

## Build kit additions (in `scripts/creamy-docs/`, uncommitted; commit only if Wesley asks)
- `rollout_common.js` (shared wrapper for dark one-doc builds: `run(spec, (L, ctx) => children)`), `build_rolloutlog.js`, `build_changecomms.js`, `build_implconfirm.js`, `build_acktracker.js` (dark; args `out.docx bg_first.png bg_inner.png [SIGNED OFF]`).
- `build_foodsafetylead.js` (white; `out.docx [SIGNED OFF]`), `build_esclog.js` (white; landscape section + portrait section; `out.docx [SIGNED OFF]`).
- Recipe unchanged: copy the lib, `make_bg.py` (dark only) and build scripts to a scratch folder (repo is `"type": "module"`), `python make_bg.py .`, `NODE_PATH=C:/Users/Wesley/agents-office/node_modules node build_x.js ...`, render with LibreOffice, check with pymupdf, look at a contact sheet. Upload with Drive `create_file` using `base64Content: sha256:<hash>:<path>`.
- Manual edit recipe: download the live manual, unpack, edit `word/document.xml` with a short Python regex (each target paragraph is a single run), rezip in Python with the original member order (no `zip` on this machine), upload new, copy old into Archive by re-uploading under a "(before ...)" name, then trash the old working copy.
- Layout tips: row padding in `dataTable` is the last argument; a table that spills one row can be fixed by cutting a row or padding, not type size. Dark landscape was not needed; light lib supports a landscape section with `PageOrientation.LANDSCAPE` and explicit column widths.

## Rules reinforced this chat
- Reuse, never duplicate a resource across sections; the escalation log is the example.
- Closed items with no build (storage platform, repository) are marked done in the Brain with the reason in the note.
- "Signed off after I've reviewed" is not a sign-off: wait for his explicit yes before rebuilding and binning.
- Yes/no before running any skill he did not name; end each turn with one yes/no and the two-minute step for him.

## Open items
- Manual cover still says "Final draft v1.3"; ask before changing.
- v1.2 date in the changelog marked "confirm"; v1 archive location "To confirm".
- Earlier items stand: Lajla's Norwegian terms and logo, pipeline tracker gate 3, franchise-partner onboarding SOP gap, 3.2 Emergency Contact List still has a "SmartMate support" row (rebuild as Runwell when 3.2 is worked).
- Wesley's two-minute step: email Adnan for the provider support details (tracker ID 107).

## Start prompt for the next chat
Read `docs/HANDOVER-24-nov-creamy-1-3-finish.md` in full, then the handover it continues. Tell Wesley in two lines that you are ready: 1.3 has 12 of 13 resources done (Provider support contacts waiting on Adnan, Onboarding checklist item todo), and the manual edits owed after 1.3 are listed in the handover. Suggest the manual edit batch first (one yes/no on the 1-hour wording), then the onboarding checklist item, then 1.4. Build nothing until he says. Ask yes/no before running any skill he did not name.
