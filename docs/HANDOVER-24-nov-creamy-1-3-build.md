# Handover: Creamy ops manual, Chapter 1.3 in progress (24 Nov 2026, night)

Continues `docs/HANDOVER-24-nov-creamy-1-3.md`, `docs/HANDOVER-24-nov-creamy-1-2-values.md` and `docs/HANDOVER-24-nov-creamy-manual-resources.md` (Drive ids, sign-off workflow, build kit). Read those for the basics; this note covers what changed in the 1.3 chat.

## Where things stand
- **1.1 and 1.2 done.** 1.3 has **3 of 13 resources signed off**, all in Drive `1. Introduction` (id 16B2y3mBTx4GLU8QMmfSeeiZ8BTt8LDwY), drafts binned, Brain notes `status: done`:
  - `1.3 Creamy Back-of-House Contact Sheet v1.0 SIGNED OFF.docx`: white, printable, 3 pages. A template: page 1 is the brand block set by Head Office (Head Office, Ninito, Planday, Runwell, Vaffelprinsen, Asko, Solberg og Hansen, Coca-Cola, Tingstad, Tur-nor Impex), page 2 is blank rows the unit fills (shopfitter, handyman, electrician, plumber, refrigeration, ventilation, pest control, waste, landlord), page 3 guidance. Only Adnan's and Tur-nor's numbers are filled; none invented. Cross-refers to the 3.2 Emergency Contact List and the 5.7 Head Office and Regulator Contact Sheet instead of repeating them.
  - `1.3 Creamy Quick-Reference Guide v1.0 SIGNED OFF.docx`: dark style, 2 pages, lives in the manual (not printed). An "I need to... go to chapter" finder, the five chapter headings, escalation route. Brain note is still titled "Printed quick-reference guide".
  - `1.3 Creamy Master Changelog and Archive v1.0 SIGNED OFF.docx`: dark, 3 pages. Part A version history (v1.1, v1.2, v1.3 pre-filled), Part B archive register, Part C annual review.
- **Remaining 1.3 resources (all todo):** Provider support contacts (EPOS, Planday, Runwell); Digital manual storage platform; Version-controlled repository; Name of unit food safety lead (per unit); Onboarding checklist, manual orientation item; Franchisee acknowledgement tracker; Escalation log; Rollout log; Change communication template; Implementation confirmation form.
- **Suggested next:** Rollout log, Change communication template and Implementation confirmation form as one dark-style set. The manual's "Network rollout & change adoption process" gives the content: four steps (communicate, train, implement, verify); lead times 2 weeks standard and 48 hours urgent or regulatory; classes Minor, Moderate, Major; Franchise Owner / Operator confirms implementation in writing within 5 working days of the effective date for Moderate and Major; rollout log fields are change reference, class, communication date, training, effective date, confirmation by unit, verification result; pilot unit is Creamy Strømmen. Then the Franchisee acknowledgement tracker (receipt confirmed within 5 working days of issue).

## SmartMate is now Runwell
- Wesley said SmartMate is being replaced by Runwell. Done: 12 Brain notes in `creamy-manual` (filenames unchanged so links hold); the manual (80 mentions) as a new upload `Creamy Operations Manual v1.3.docx` (Ops Manual folder, the live file; current id 1j9RSSZuNOIZrk7rHrJJLGiK-qaAe1djW).
- Runwell is already Adnan's answer for the manual's storage platform ("Stored in Runwell") in places, so **Digital manual storage platform** and **Version-controlled repository** can probably be closed with Wesley's yes, not built.
- Runwell's scope (checklists, temperature logs, tasks) is still for Adnan to confirm; the manual keeps that item open. Runwell support details are still needed.
- **Not yet done:** the 3.2 Emergency Contact List (Resources folder, Word and PDF) still has a "SmartMate support" row; those files are read-only to us, so rebuild a Runwell version when 3.2 is worked. The 5.4 Brain resource note filenames still say smartmate.

## New rules from Wesley this chat
- **Quick references, contact sheets and anything personalised are templates**: Head Office sets the brand-level parts; the unit fills its own (local trades). Saved as memory `creamy-templates-brand-vs-unit`.
- **Quick-reference lives in the manual, dark style**, not printed. Manual 1.3 wording changed (Wesley said yes): the standard now reads "The manual opens with a quick-reference guide...", plus the audit-gap line, Head Office role line, the measure row and the two Tools rows (now "Quick-reference guide"). Old copy is in Drive Archive as "v1.3 (before quick-reference wording update)"; the live manual id is 1j9RSSZuNOIZrk7rHrJJLGiK-qaAe1djW (the Runwell id in this note is superseded). The changelog v1.3 row and archive register now record this edit (changelog re-uploaded, id 1j9aY9NE6UlkeHhIG2PZUXYMvPlZCaYVq).
- **Archive vs bin** (saved as memory `creamy-archive-vs-bin`): superseded versions of the whole manual go to Drive `Ops Manual > Archive` (id 1MTL0PpL769q9Za98bDc5gnJ8wFyn9bmp), never the bin; resource and SOP drafts are binned once replaced. Archive now holds `v1.2` and `v1.3 (before Runwell update)`. Trashed files cannot be moved back, so copy a manual into Archive by re-uploading it before binning the working copy. `FINAL DRAFT v1.1` stays in the Ops Manual folder (read-only to us).
- Before this chat the bin rule said bin the draft on sign-off every time: unchanged for resources. The Drive trash call works once Wesley has said yes in chat; it was refused once when I tried it unasked.

## Build kit additions (in `scripts/creamy-docs/`, uncommitted; commit only if Wesley asks)
- `build_bohcontacts.js` (white, uses `sop_lib_light.js`; takes `out.docx [SIGNED OFF]`).
- `build_quickref_dark.js` and `build_changelog.js` (dark, use `sop_lib.js`; take `out.docx bg_first.png bg_inner.png [SIGNED OFF]`).
- Recipe is unchanged: copy `sop_lib.js` / `sop_lib_light.js`, `make_bg.py` and the build script into a scratch folder (the repo is `"type": "module"`), `python make_bg.py .`, then `NODE_PATH=C:/Users/Wesley/agents-office/node_modules node build_x.js ...`. Render with LibreOffice and check with pymupdf (`import pymupdf`). A long heredoc into the shell was cut short once; write build scripts with the Write tool instead.
- Layout tips: a table header word that is too long for its column wraps mid-word (use "Ver." not "Version"); page-break before a table that would split.

## Open items
- Manual cover still says "Final draft v1.3"; ask before changing.
- v1.2 date in the changelog is marked "confirm"; the v1 archive location is "To confirm". v1.2 and v1.3 approver is recorded as Wesley Williams (Adnan has not seen them). v1.3 is classed Minor; the Runwell swap could count as Major under the manual's definition once units use it.
- Wesley's two 2-minute jobs from earlier are logged on the Creamy Project Tracker (IDs 105 and 106).
- Earlier open items still stand (Lajla's Norwegian terms and logo, pipeline tracker gate 3, franchise-partner onboarding SOP gap).

## Start prompt for the next chat
Read `docs/HANDOVER-24-nov-creamy-1-3-build.md` in full, then the three handovers it points to. Tell Wesley in two lines that you are ready: 1.1 and 1.2 done, 1.3 has three of thirteen signed off (contact sheet, quick-reference guide, master changelog), and list the ten still todo from the Brain note `creamy-1-3-how-to-use-this-manual.md`. Suggest the rollout log, change communication template and implementation confirmation form as the next set, and build nothing until he says. Ask yes/no before running any skill he did not name.
