# Handover: Creamy ops manual, Planday guide done, 2.1 started (27 Nov 2026)

Continues `docs/HANDOVER-24-nov-creamy-1-4-finish.md` (and the ones it points to) for Drive ids, sign-off workflow and build kit.

## Done this chat
- **Cover wording:** manual cover and page header now read "Version 1.3".
- **5.4 Planday Setup Guide v1.0 SIGNED OFF** (dark docx, Drive 5. Day-to-Day Operating Requirements, id 13i06nt-xnPula7rzXB5NM1DDNjilpN1c). One guide for all 17 Planday resource rows; all 17 Brain notes and chapter lines done; manual rows read "Built: Planday Setup Guide v1.0, signed off" (34 cells). Build: `scripts/creamy-docs/build_plandayguide.js`.
- **Live manual:** `Creamy Operations Manual v1.3.docx`, id 178oE2a5yqoBXEIEed_a53XE05gWXPcRB (Ops Manual folder 1UGCx7nl6asdh63a3GTb-tggClD5abZJd). Archive (1MTL0PpL769q9Za98bDc5gnJ8wFyn9bmp) gained "before cover wording update" and "before Planday guide built edit".
- **Master Changelog** rebuilt, 4 pages, id 1zWq0387_i7IHy-k7cPcNbQpB2f812PMj (1. Introduction, folder 16B2y3mBTx4GLU8QMmfSeeiZ8BTt8LDwY).
- **Email to Lajla** (brand guidelines and logo pack): Gmail draft "Creamy: brand guidelines and logo pack", not sent, To blank (no address found). Layla Cole (DRNewitt) is a different person.
- **2.1 Site Decision Letters v1.0 SIGNED OFF** (white docx, 4 pages: Conditional Approval, Final Approval, not approved, guidance page; Drive 2. New Business Setup & Support 1hLocSDr2qTyIHCzUwVPm43A9EfF5Gg_D, id 1aGJBWYcqbl_GOCDhn3-Sw14aa4YVGO9c). Brain note and 2.1 line done. Build: `build_siteletters.js`.

## Next
- 2.1 resources still todo (check each Brain note and Drive for an existing file first): lease legal review confirmation, site evaluation scorecard, catchment area analysis template, occupancy-cost ceiling and break-even model, priority city profiles, site visit checklist, post-opening site performance review (3/6/12 month), site type classification guide, shopping centre exception checklist, site proposal form, food court adaptation brief, site evaluation checklist, site visit report template, lease summary template, site approval pack template, stage gate tracker.
- Many overlap (checklist, scorecard, visit report, proposal form, lease summary, approval pack): propose one document per purpose and cross-reference the rest before building. Wesley picks the order.
- 2.1 manual text in short: stages 1 evaluation, 2 commercial review, 3 conditional, 4 final; written decision within 14 days; non-negotiables are shopping centre without independent street entrance, no evening/weekend culture, no window frontage.

## Owed
- Manual rows for "Approval / rejection letter templates" still "To be produced"; one manual edit and one Changelog row after more of 2.1.
- Cover subtitle still says "tools & resources register, open items" (flagged to Wesley, no answer).
- 5.1 Tools rows (daily temperature log, cash sheet etc.) still "To be produced"; Appendix B "Name of unit food safety lead" placeholder.
- 1.3 Provider support contacts waits on Adnan (tracker ID 107); add the question "who administers Planday: Head Office or each unit?".
- Planday internal questions (Adnan, Norwegian advisor, account-holder check): `C:\Users\Wesley\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_90f3d2f1-c66e-442c-8155-dd379e4f8b62\planday-internal-open-items.md`. The guide dropped the [PROPOSED]/[VERIFY] tags; they remain in Chapters 3.4, 3.5, 5.4, 6.1.
- Audit resources held for site visits (Jan/Feb 2027). Brand pack items wait on Lajla.

## Build notes
- Recipe: copy lib + script to a scratch folder, `NODE_PATH=C:/Users/Wesley/agents-office/node_modules node build_x.js ...`, render with `"C:/Program Files/LibreOffice/program/soffice.exe" --headless --convert-to pdf`, check pages with pymupdf (`python -I -X utf8`). Dark needs `python make_bg.py .` first.
- `rollout_common.js` and several older scripts hard-code "24 November 2026" as the sign-off date: set the real date before building a new SIGNED OFF file (`build_siteletters.js` has its own `TODAY`).
- Upload with Drive `create_file`, `base64Content: sha256:<hash>:<path>`, conversion disabled; title prefixed with chapter number.
- Nothing in `scripts/creamy-docs/` or these handovers is committed; commit only if Wesley asks.

## Rules
- No visible "open items", TBC lists or account-holder checklists in franchisee-facing documents (memory `creamy-no-visible-open-items`).
- One form or guide per purpose; never invent suppliers, codes or figures.
- "Signed off" = rebuild SIGNED OFF, upload, bin any Drive draft, set Brain note done. Yes/no before any unnamed skill; end each turn with one yes/no and a two-minute step.

## Start prompt for the next chat
Read `docs/HANDOVER-27-nov-creamy-2-1.md`, then tell Wesley in two lines that you are ready, propose how to group the remaining 2.1 resources and which to build first (check Drive for existing files), and ask one yes/no. Build nothing until he says. Ask yes/no before running any skill he did not name. Do not commit unless he asks.
