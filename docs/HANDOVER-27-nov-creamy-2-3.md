# Handover: Creamy 2.3 started (27 Nov 2026)

Continues `docs/HANDOVER-27-nov-creamy-2-2.md` (build kit, working rules). Ids below replace older ones.

## Done
- **Pre-opening Regulatory Checklist** v1.0 SIGNED OFF by Wesley 27 Nov, `1-tM06Z072cd8C6A3TUUC-ZgjXTpyQp0P`, Drive 2. New Business Setup & Support `1hLocSDr2qTyIHCzUwVPm43A9EfF5Gg_D`. White Word, 2 pages: unit, 12 items with deadlines (registration and licences, internal control and fire, insurance), six documents on file, Franchise Owner and Head Office sign-off, rules, Adnan's contact. Build `build_preopen_reg.js <outDir> DRAFT|"SIGNED OFF"`. Draft binned.
- **Live manual** `Creamy Operations Manual v1.3.docx` now `1X6XOD7j1qdN1c-ijK4l1DagcZiRpY8Cz` (old live binned). Both rows (2.3 table and Appendix A) read "Built: Pre-opening Regulatory Checklist v1.0, signed off" (`edit_manual_23_reg.py`). Archive gained "before pre-opening regulatory checklist built edit" `1kaxXhrAHBGIaRXzS90-NoarEA7PbwDxo`.
- **Master Changelog** now `1nhF2DSzgOPiyzclnucH-G8lsRudVAZIA` (1. Introduction `16B2y3mBTx4GLU8QMmfSeeiZ8BTt8LDwY`), old binned. 4 pages; version history is down to 1 blank row. Check the render on the next row.
- **Operations Calendar** unchanged, `1QbwZ7x6lFnzT6Cz679dzP1KSmYKly7RP`, 71 tasks. The checklist is added to `LINKS`; no task names it, so the rebuild was identical and was not re-uploaded.
- Brain: resource note done, 2.3 section line done.

## Done (second)
- **Licence Register** v1.0 SIGNED OFF by Wesley 27 Nov, `1vixrii5eirMHtRyCmRXXiOJNGC3fydT4`, Drive 2. Excel, unlocked: How to use, Units, Register, Quarterly check. Build `python build_licreg.py <outDir> DRAFT|"SIGNED OFF"`. Draft binned. Left out: the [PROPOSED] 60-day reminder; insurance and internal-control documents.
- **Live manual** now `1ITrAAYaiktpXnHQZ2Tp-VpXtitLscu6V` (`edit_manual_23_licreg.py`; local copy: scratchpad `manual2/new.docx`, 630532 bytes); Archive gained "before licence register built edit" `1r2Ne8nxBd0LlT0MuZucrlX-ykPvbRMy9`.
- **Master Changelog** now `1PuyHUenn5vxLm16I469N73x6dtFRfSln`, 4 pages.
- **Operations Calendar** now `1gcEHRjZ28zp_0j_onnRjqOhbWibQ92PC`, 72 tasks (17 daily, 25 weekly, 14 monthly, 7 quarterly, 9 annual): quarterly licence renewal check added, linked to the register.
- Brain: resource note, 2.3 section line and calendar note done. Old live manual, changelog and calendar binned.
- LibreOffice: if `soffice` exits 1 or says the source cannot be loaded, use full Windows paths and a separate `-env:UserInstallation=file:///...` profile.

## Done (third)
- **IK-mat Folder & HACCP Plan Template** v1.0 SIGNED OFF by Wesley 27 Nov, `1foEPKnLAvqjf4MD7g4Yxec2Py8Zcv7CT`, Drive 2. White Word, 4 pages: unit and index of the eight records, HACCP plan (landscape), set-up check, sign-off and rules, weekly and annual reviews. Pre-filled on Wesley's yes: the five starting control points and three temperature limits. No retention period or temperature frequency printed. Build `build_ikmat.js <outDir> DRAFT|"SIGNED OFF"`. Draft binned.
- Fills two rows: 2.3 IK-mat / HACCP template and 3.6 IK-mat folder (section tables and Appendix A). The 3.6 HACCP plan and 5.6 pest control section rows stay Blocked.
- **Live manual** now `1h8vBmYYs2Zn3uK8Sf0Vm62o9nJ7Omarj` (`edit_manual_23_ikmat.py`; local copy: scratchpad of chat a89af0aa, `manual2/new.docx`, 630644 bytes); Archive gained "before IK-mat folder and HACCP plan built edit" `1NKmE213RowcbkF6y66iHXkBCQ3ffXSWJ`.
- **Master Changelog** now `1P_3wIMZLh3yt58CuzjBjjdhB-rWAHUYC`, 4 pages. The last blank version-history row is gone and the v1.3 cell nearly fills page 2: the next summary line is likely to spill, so check the render.
- **Operations Calendar** now `1wbgnPWcFVX2YoFLIeqd1cEjDBi7nexTn`, still 72 tasks: the weekly folder review and annual IK-mat review link the new template (Ch. 2.3, 3.6).
- Brain: two resource notes, 2.3 and 3.6 section lines and the calendar note done. Old live manual, changelog, calendar and draft binned.
- For the temperature log row (3.6): the unsigned 19 Oct `3.6 Creamy Daily Temperature Log` sets mid-shift at 5pm; manual 3.6 says opening and mid-afternoon; the signed weekly checklists let each unit set its mid-shift time. A `5.1 Creamy Daily Temperature Log` also sits in Resources (not opened).

## Done (fourth)
- **Fire Risk Assessment Template** v1.0 SIGNED OFF by Wesley 27 Nov, `1nDUQSTAyEt2QuKoiJCBZeOgQh4t5U7qF`, Drive 2. White Word, 3 pages: unit, brannvesen record and 7 ignition checks; 4 detection and 4 escape checks; action plan, sign-off and review. Beyond the manual (accepted at sign-off): header, brannvesen record, 15 checks from the 19 Oct file, action plan, signatures, review after any change to layout, equipment or use, after any fire or near miss, and at least yearly. Dropped from the old file: doors opening outwards, candles, the chemical inventory reference, the retention line. Build `build_firerisk.js <outDir> DRAFT|"SIGNED OFF"` (copy with `sop_lib_light.js` to a scratch folder, `NODE_PATH` at the repo's `node_modules`). Draft binned.
- **Live manual** now `1e4vA8aI404kn0n3p5GleYzf4wUbpL3o-` (`edit_manual_23_firerisk.py`; local copy: scratchpad of chat a1c6c1d2, `manual2/new.docx`, 630670 bytes); Archive gained "before fire risk assessment template built edit" `1_pKGCilD4e8fbU5lH-61_e2YAlU0Ed3f`.
- **Master Changelog** now `1RJXEcBeUOowaeeHFGXp5QwoRAKCZ4z2Q`, 4 pages. Version-history columns re-set so page 2 still holds the note; room for about 2 more lines, so check the render.
- **Operations Calendar** now `15Qsi1Y15yw2W7qZsgKfYXgy0KAbSyUBy`, 73 tasks (17 daily, 25 weekly, 14 monthly, 7 quarterly, 10 annual): yearly fire risk review added (Franchise Owner), linked to the template.
- Brain: resource note, 2.3 section line and calendar note done. Old live manual, changelog, calendar and draft binned.
- The live manual still shows "Will be inRunwell" typed beside the 2.3 fire safety item: not decided; manual text unchanged.
- Next in manual order: kommune serveringsbevilling application guide (Brain `todo`).

## Done (fifth)
- **Serveringsbevilling Application Guide** v1.0 SIGNED OFF by Wesley 27 Nov, `1JF_MJcbIh8FzwRPdyTtZbsCORpw8kacO`, Drive 2. White Word, 4 pages: Oslo, Bergen, Trondheim, Stavanger, Kristiansand, from each kommune's pages read 27 Nov (URLs inside the script). Build `build_kommuneguide.js <outDir> DRAFT|"SIGNED OFF"`. Draft binned.
- Accepted at sign-off: only Kristiansand's form is on Altinn although the manual says "through Altinn" (manual unchanged); Bergen and Kristiansand need Mattilsynet registration with the application; Bergen also occupational injury insurance; no document list found for Trondheim; Stavanger's email is a named person's. Left out: fees, alcohol licences, Sandnes and Sola.
- **Live manual** now `1wJLIkrqUQYn0dad1y8XwRANnk2baAGv7` (`edit_manual_23_kommune.py`; local copy: scratchpad of chat a1c6c1d2, `manual3/new.docx`, 630688 bytes); Archive gained "before serveringsbevilling guide built edit" `1I2IJXpbbOy3A6oMJml0ozP-bj_XpaOBU`.
- **Master Changelog** now `1mBSPupZevwZSqiXtefEJsvVtLQ5rZ5FW`, 4 pages. Page 2 is nearly full: check the render on the next row.
- **Operations Calendar** unchanged, `15Qsi1Y15yw2W7qZsgKfYXgy0KAbSyUBy`, 73 tasks (guide added to `LINKS`; no task names it, rebuild identical).
- Brain: resource note and 2.3 section line done. Old live manual, changelog and draft binned.
- Scripts live in `scripts/creamy-docs/`; run the `.js` ones from a scratch folder holding the script and `sop_lib_light.js` (the repo is ES module), `NODE_PATH` at the repo's `node_modules`.

## Open
- The dark 19 Oct 2.3 files (11 resources, docx and some pdf) are still in `Ops Manual/Resources`; not binned without Wesley's word. Drive reports `canTrash: false` on the two regulatory checklist files, so the connector may not be able to bin them.
- The live manual shows typed replies beside 2.3 open items ("Right" beside VERIFY tags, "3 million" for liability cover, "Tryg covers everything", "Not sure", "992" beside EPOS). Not treated as decided: ask Wesley before the insurance card or any EPOS resource prints them.
- Nothing committed.

## 2.3 resources left
- 25 rows in 2.3: the regulatory checklist, the licence register, the IK-mat / HACCP template and the 2 Planday rows are built; 5 are blocked in the manual (Norwegian verification note, Tryg contact and terms, EPOS provider, EPOS procedures, Runwell onboarding).
- IK-mat / HACCP template (Done third), fire risk assessment template (Done fourth) and the serveringsbevilling guide (Done fifth) built. Next in manual order: **insurance** (summary card, proof of insurance tracker, incident report form, annual insurance review checklist; Brain shows three `waiting`, so check existing files first). Ask Wesley about the typed "3 million" and "Tryg covers everything" replies before a card prints them.
- Then: staffing (4, check 3.1 and 3.3; Launch Readiness Declaration is `waiting`), systems (labour-to-sales model, systems test script), soft launch (3).

## Working rules
As in `docs/HANDOVER-27-nov-creamy-2-2.md`. Live manual edits start from the previous chat's `new.docx` (check its byte size matches Drive's `fileSize`); the Creamy shared drive was not found on the G: mount.
- Latest local copies are in the scratchpad of chat a1c6c1d2, `C:\Users\Wesley\AppData\Local\Temp\claude\38fd8dfc9966ab97\a1c6c1d2-dd1d-457c-95aa-26efd5be9216\scratchpad`: `manual3\new.docx` (live manual) and `cl\` (changelog build assets, both background images). Copy them early; a reboot or cleanup can clear it.
- Drive `create_file` file reference form: `sha256:<64 hex>:<absolute path with forward slashes>`.
- These chats are nested under the earlier Creamy chats: do not archive them; Wesley archives them from the sidebar.

## Start prompt for the next chat
Read `docs/HANDOVER-27-nov-creamy-2-3.md`, then tell Wesley in two lines that you are ready, propose the next Creamy manual build and ask one yes/no. Build nothing until he says. Ask yes/no before running any skill he did not name. Do not commit unless he asks. Excel files are never sheet-locked. After every sign-off, add the resource to the Operations Calendar and rebuild; re-upload only if it changed.
