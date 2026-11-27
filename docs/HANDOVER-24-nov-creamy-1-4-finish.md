# Handover: Creamy ops manual, 1.4 mostly done, manual edited (24 Nov 2026, late night)

Continues `docs/HANDOVER-24-nov-creamy-1-4.md` (and the ones it points to) for Drive ids, sign-off workflow and build kit.

## Done this chat
- **Signed off, uploaded, Brain notes done:**
  - 1.4 Non-negotiables Card v1.0 (A4 PDF, dark, Drive 1. Introduction, id 1AwDc1r8Qvm9Vr8zvUp6TNbe8dvj8P-8G). Build: `build_nonneg_card.mjs` (HTML, Chrome print-to-pdf).
  - 1.4 Employment Compliance Checklist v1.0 (white docx, 3 pages, Drive 1. Introduction, id 14effe7jiag97wLVtzlY6VqLxC8aF41J3). Build: `build_empcompliance.js`.
  - 5.1 Weekly Operating Checklists v2.0 (white docx, landscape, 5 weekly sheets + guidance; Drive 5. Day-to-Day Operating Requirements, id 1eJhXCZl3lVBNaiodFPZEJq7wo3hEjP8N). Replaces the old daily 5.1 v1.0 (Resources, read-only, left in place). Build: `build_weeklychecklists.js`.
- **Held for the site visits (Jan/Feb 2027):** Audit template non-negotiable section and the Corrective action form (1.4 and 6.5 notes say why). Existing 3.6 Corrective Action Log (food safety) and H&S Tracker (incidents) do not cover Head Office non-negotiable breaches.
- **Manual edited and re-uploaded.** Live: `Creamy Operations Manual v1.3.docx`, id 14g7AqLfgUOgiILv0PsEaTJDfSGChRdxK (Ops Manual folder 1UGCx7nl6asdh63a3GTb-tggClD5abZJd). 1.4 turnaround row now 3 working days; "To be produced" cells name the built resources; EPOS "provider not yet confirmed" rows and the 5.4 sentence name Ninito; 3.6 and 6.5 regulator contact now "phone Head Office within 1 hour". Archive (folder 1MTL0PpL769q9Za98bDc5gnJ8wFyn9bmp) holds "before 1.3 resources built edit" (1e86A3HSzX-ylLBNlQgLNWYkamJqQLlek), "before 1.4 resources built edit" (1dBo0r2li8mUvZRBYbbjMa57eORNZk8Lf) and "before regulator 1-hour wording update" (1FZXYEvGN-aDqcVt5wB46fsVjWlHMU5C1). Edit recipe: download, regex paragraph indices on `word/document.xml`, assert each old string appears once, rezip in original order, upload with `disableConversionToGoogleType: true`. The manual repeats resource rows in Appendix A, so each status change usually has two copies.
- **Master Changelog rebuilt** (3 pages, SIGNED OFF, id 1BP14VRcjwhYyzZSBhAiyjcxJXFaw8ZnQ, 1. Introduction); old copy binned. v1.3 row extended; three new Archive rows.
- **Memory:** `creamy-audit-on-hold-until-visit`, `creamy-ninito-epos-weekly-checklists`.

## Decisions this chat (Wesley)
- Approval turnaround stays 3 working days; only the 1.4 row changed.
- Ninito is the EPOS/till provider. Daily checklists are one weekly sheet with seven days, printed on Monday. Customer WC checked every hour with time and initials. Colour zones stay blue general, red WC, green food-contact. Mid-shift food safety check time is a blank per unit.
- Audit-related resources wait for the site visits and are done in one sweep.

## Where things stand
- **1.4 resources left:** Mattilsynet inspection log (waiting), Planday configuration (todo, Planday), Brand guidelines / Canva brand kit and Logo file pack (blocked on Lajla), Recipe book (waiting), plus the two held audit items.
- **1.3:** Provider support contacts waits on Adnan (tracker ID 107).
- Manual cover still says "Final draft v1.3" (ask before changing). Appendix B still has the "Name of unit food safety lead" placeholder line. 5.1 Tools rows for the daily temperature log, cash sheet etc. still say "To be produced"; untouched.
- Earlier items stand: v1.2 date "confirm" in the changelog, Lajla's Norwegian terms and logo, tracker gate 3, 3.2 Emergency Contact List "SmartMate support" row (rebuild as Runwell when 3.2 is worked), approved list Part C open items.

## Rules reinforced
- One form per purpose, reuse never duplicate (daily checklists live in 5.1, not rebuilt for 1.4).
- Wesley's "signed off" is the cue to rebuild SIGNED OFF, upload, set the Brain note done. Draft PDFs sent to him are not uploaded; nothing to bin.
- Printed sheets are white (`sop_lib_light.js`); upload with conversion disabled or Drive turns files into Google Docs.
- Uncommitted in `scripts/creamy-docs/`: `build_nonneg_card.mjs`, `build_empcompliance.js`, `build_weeklychecklists.js`, `build_changelog.js` edits. Commit only if Wesley asks.

## Start prompt for the next chat
Read `docs/HANDOVER-24-nov-creamy-1-4-finish.md` in full, then `docs/HANDOVER-24-nov-creamy-1-4.md`. Tell Wesley in two lines that you are ready: 1.4 is done bar the items waiting on Lajla/Adnan or held for the site visits, and the manual edits are in. Suggest the next chapter (check the Brain notes in `creamy-manual` and Drive for what exists first) and ask yes/no on the manual cover wording. Build nothing until he says. Ask yes/no before running any skill he did not name.
