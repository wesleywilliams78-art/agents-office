# Handover: Creamy ops manual, 1.3 finished, 1.4 started (24 Nov 2026, night)

Continues `docs/HANDOVER-24-nov-creamy-1-3-finish.md` (and the ones it points to) for Drive ids, sign-off workflow and build kit.

## Done this chat
- **Manual edit batch (1.3 follow-ups): done.** New live manual `Creamy Operations Manual v1.3.docx`, id 1G4kcb5IWxkP5AF1UqMRYqcBiF1_Iha77 (Ops Manual folder). The untouched previous copy is in Archive as "Creamy Operations Manual v1.3 (before 1.3 resources built edit).docx" (id 1e86A3HSzX-ylLBNlQgLNWYkamJqQLlek); the old working copy is trashed.
  - 21 paragraphs changed: "To be produced" / "ADNAN INPUT REQUIRED" cells now name the built resource (rollout log, change communication template, implementation confirmation form, acknowledgement tracker, master changelog, contact sheet, food safety lead sheet; orientation row points at the 3.1 Day 1 and Week 1 checklist; escalation log rows in 1.3, 3.2, 4.3, 5.7 point at the one Chapter 3.2 log, in the chapters and Appendix A).
  - 3.2 text: Head Office phoned within 1 hour for allergen, illness, regulator, media; other matters same day (Wesley said yes).
  - 3.6 Roles: "Food safety lead (the Operations Manager, or the person named on the Unit Food Safety Lead sheet): runs IK-mat..." (Wesley said yes).
  - Recipe: download, edit `word/document.xml` by paragraph index with a short Python script (kept in the session scratchpad only), rezip in original order, upload. Paragraph indices come from regex `<w:p[ >].*?</w:p>`; a table cell's status paragraph is the 3rd after the resource name.
- **Onboarding checklist orientation item (1.3): closed by cross-reference.** The existing 3.1 Day 1 and Week 1 Onboarding Checklist (Resources folder, v1.0, not yet signed off) already has "How to use the operations manual". Noted in the Brain (`creamy-res-onboarding-checklist-manual-orientation-item`, done), the handbook plan note and the memory note `creamy-onboarding-handbook`.
- **1.4 Approved product and ingredient list: SIGNED OFF v1.0** (Drive 1. Introduction, id 1QmaPXZijC7dOxgBqgp22_MkMMOuglMV6). Dark, 8 pages, no costs (Wesley's yes: costs stay in the 6.2 margin work), no gram weights. Part A 79 products by category, Part B 61 ingredients with a supplier only where the manual names one, Part C six open items for Head Office. Source is the Drive recipe book `oppskrift Creamy.docx`. Also covers the 5.2 Product line list (Brain note `creamy-res-product-line-list` still says todo; close it by cross-reference when 5.2 is worked).
- **1.4 Brand approval request form: SIGNED OFF v1.0** (Drive 1. Introduction, id 1LH0g0HqI1Vo4dscgZ7xbTtj9Z6r5P_99). Dark, 3 pages. Not for dishes: new products, specials and regional dishes use the 5.2 New product approval form. Head Office replies within 3 working days.
- Brain 1.4 section note shows both as done.

## Where things stand
- **1.3:** 12 of 13 done plus the orientation item closed. Only Provider support contacts (EPOS, Planday, Runwell) waits on Adnan (tracker ID 107).
- **1.4 resources still todo:** Daily checklists (waiting), Mattilsynet inspection log (waiting), Planday configuration, Employment compliance checklist, Brand guidelines / Canva brand kit (blocked on Lajla), Logo file pack (blocked on Lajla), Recipe book (waiting), Non-negotiables summary card, Audit template (non-negotiable section), Corrective action form (waiting). Check each Brain note for whether a file already exists in Drive before building.

## Manual edits owed
1. **Master Changelog:** add a v1.3 row for the edit above and an Archive row ("before 1.3 resources built edit", Archive id 1e86A3HSzX-ylLBNlQgLNWYkamJqQLlek); rebuild with `scripts/creamy-docs/build_changelog.js`, re-upload and bin the old one (current changelog id 1j9aY9NE6UlkeHhIG2PZUXYMvPlZCaYVq per the 1.3 build handover; confirm the live id in Drive first). Do this after the 1.4 resources so one row covers them, or as a separate row if Wesley prefers.
2. **1.4 measure row "Approval turnaround for brand requests: 5 working days"** disagrees with 4.1 and 4.3 (3 working days) and the signed form. Ask Wesley yes/no to align the row to 3.
3. Regulator contact "same day" still appears in 3.6 (Mattilsynet visits) and a Chapter 6 line; they now disagree with 3.2 (1 hour phone). Ask yes/no before aligning.
4. Appendix B flat list still has the "Name of unit food safety lead" placeholder line.
5. Manual cover still says "Final draft v1.3"; ask before changing.

## Build kit additions (in `scripts/creamy-docs/`, uncommitted; commit only if Wesley asks)
- `build_approvedlist.js` + `approved_list_data.json` (data derived from the recipe book; regenerate if the recipe book changes), `build_brandapproval.js`. Both use `rollout_common.js` (dark; args `out.docx bg_first.png bg_inner.png [SIGNED OFF]`).
- Recipe unchanged: copy `sop_lib.js`, `rollout_common.js`, `make_bg.py`, the build script and any data file to a scratch folder, `python make_bg.py .`, `NODE_PATH=C:/Users/Wesley/agents-office/node_modules node build_x.js ...`, render with `"C:/Program Files/LibreOffice/program/soffice.exe" --headless --convert-to pdf`, check pages with pymupdf. `soffice` is not on PATH. Delete a stale PDF before re-rendering (it was not overwritten once). Never `rm b*.png` in the scratch folder: it removes bg_first.png.
- Upload with Drive `create_file`, `base64Content: sha256:<hash>:<absolute path>`.

## Rules reinforced
- One log or form per purpose; reuse, never duplicate (escalation log, orientation checklist, brand form vs new-product form).
- Costs never go in franchisee-facing lists; Head Office cost work stays in 6.2.
- Never invent supplier names, codes or quantities; mark "Head Office to confirm".
- "Signed off" in chat is the cue to rebuild as SIGNED OFF, upload, bin the draft and set the Brain note done.
- Yes/no before running any skill he did not name; end each turn with one yes/no and the two-minute step for him.

## Open items
- Wesley's two-minute step: email Adnan for the provider support details (tracker ID 107).
- Approved list Part C: Powerking vs Red Bull for the four Red Bull mojitos is a question for Adnan; also GF mix, pancake mix, cookie dough and ice cream suppliers, hot drinks and bought-in ice cream with no recipe card, crepe mix 160 g marked "?".
- Earlier items stand: v1.2 date "confirm" in the changelog, Lajla's Norwegian terms and logo, pipeline tracker gate 3, franchise-partner onboarding SOP gap, 3.2 Emergency Contact List still has a "SmartMate support" row (rebuild as Runwell when 3.2 is worked).

## Start prompt for the next chat
Read `docs/HANDOVER-24-nov-creamy-1-4.md` in full, then the handover it continues. Tell Wesley in two lines that you are ready: 1.3 is done bar Provider support contacts (waiting on Adnan), and in 1.4 the Approved product and ingredient list and Brand approval request form are signed off. Suggest the next 1.4 resource from the handover list (check Drive for an existing file first) and the one yes/no on aligning the 1.4 approval-turnaround row to 3 days. Build nothing until he says. Ask yes/no before running any skill he did not name.
