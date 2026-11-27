# Handover: Creamy 2.2 started (27 Nov 2026)

Continues `docs/HANDOVER-27-nov-creamy-2-1-sitetype.md` (build kit, sign-off workflow). Ids below replace older ones.

## Done
- **Pre-opening Equipment Checklist** v1.0 SIGNED OFF by Wesley 27 Nov, `1bCw18jF3qoMfdG2ARvZESgMuAhYREa9n`, Drive 2. New Business Setup & Support `1hLocSDr2qTyIHCzUwVPm43A9EfF5Gg_D`. White Word, 3 pages: the unit, equipment by category (Qty, Installed, Tested, New/CE, make/model/serial, initials; "Strømmen:" line with Adnan's counts from the manual), nine standards checks, gaps and corrective actions, sign-off. Build `build_preopen_equip.js <outDir> DRAFT|"SIGNED OFF"`. Draft binned.
- **Live manual** `Creamy Operations Manual v1.3.docx` now `15MrRFr9XeNhyQZS7n_aBh2y82XRP6Psu` (old live binned). Both rows (2.2 table and Appendix A) read "Built: Pre-opening Equipment Checklist v1.0, signed off" (`edit_manual_22_preopen.py`; change STAT for the next rows). Archive gained "before pre-opening equipment checklist built edit" `1CupkhfPAN92Yf_oQHZdroiZPjtej3kYE`.
- **Master Changelog** now `10aMtpYdf2eWkEFK55Iowbkh5moHbNTeG` (1. Introduction `16B2y3mBTx4GLU8QMmfSeeiZ8BTt8LDwY`), old binned. Page 3 (Archive register) is full: the next archive row will spill; check the render.
- Brain: resource note done, 2.2 section line done.

## Wesley's calls
- Strømmen counts printed as the benchmark, not as required quantities. "Krampouz" spelled correctly (Adnan wrote "Krampousz"); "GW" and "S&H" printed as given.

## Open
- The dark 19 Oct "2.2 Creamy Pre-opening Equipment Checklist v1.0" (docx and pdf) is still in `Ops Manual/Resources`; not binned without Wesley's word.
- Buildable 2.2 resources without Adnan: equipment maintenance schedule template, equipment failure log, contractor approval form, signage order form, Tur-nor Impex quote template, brand-standard audit checklist, municipal signage permission guidance (has a VERIFY). A "3.2 Creamy Equipment Maintenance Log v1.0" already sits in Resources: read it before building the maintenance schedule.
- Blocked on Adnan or Strømmen walkthrough: equipment register, kitchen and front-of-house layouts, signage spec, logo pack, walkthrough. Tur-nor contact (post@turnorstore.no, 90424242) is now in the manual, so the supplier table needs only terms and any suppliers to avoid.
- Nothing committed.

## Done (second)
- **Equipment Maintenance Schedule** v1.0 SIGNED OFF 27 Nov, `1lqKNXpJBFcvX3p8DMMUR5vfnnTN4ETDy` (Excel, unlocked): How to use, Schedule (25 tasks from the 5.6 intervals plus 12 blank rows; Next due and Status by formula), Monthly check (completion %, target 100%). Build `python build_maintschedule.py <outDir> DRAFT|"SIGNED OFF"`. One file fills two rows: 2.2 "Equipment maintenance schedule template" and 5.6 "Preventive maintenance schedule (per item)", both marked built in the section tables and Appendix A (`edit_manual_22_maint.py`). Draft binned.
- Live manual now `1J0DZ7WKft3YLDuuupILCUjWvXJa0Y6tB`; Archive gained "before maintenance schedule built edit" `1QvfwXysSWcMcq2H6aFcoRJDLFAxyWtsF`.
- Master Changelog now `1PTyfNZgFYln7dDeLqvuYCN8qI6KIfrIG`, 4 pages: the Archive register spilled onto page 4, so Part C no longer forces its own page and follows it.
- Brain: both resource notes done, lines done in the 2.2 and 5.6 section notes.

## Wesley's direction (27 Nov)
- Every Franchise Owner gets a Creamy laptop set up at induction with all tools and resources. A daily, weekly, monthly, quarterly and annual resource calendar links each recurring check straight to the resource where it is logged. This is what ties the resources together. See memory `creamy-laptop-operations-calendar`.

## Operations Calendar (started 27 Nov)
- **Creamy Operations Calendar** v1.0 SIGNED OFF by Wesley 27 Nov, `1WI8atDNioDL71PaBbhg2h6G5cffp-Zd1` (draft binned; Brain note `creamy-operations-calendar.md`), Ops Manual root folder `1UGCx7nl6asdh63a3GTb-tggClD5abZJd` (it spans the manual, so no chapter prefix). Excel, unlocked: How to use, Daily (16), Weekly (24), Monthly (13), Quarterly (6), Annual (8), Register (all 67 with filter). Columns: When, Task, Who, Log it in (hyperlink to the Drive file when signed off), Ch.
- Build `python build_opscalendar.py <outDir> DRAFT|"SIGNED OFF"`. The `TASKS` list in the script is the register; `LINKS` maps resource names to Drive ids. **After every sign-off from now on: add the resource to `LINKS` (and any new recurring task to `TASKS`), rebuild and re-upload the calendar.**
- Tasks taken only from decided manual text (owners and frequencies as written); [PROPOSED]/[ADNAN] items with no answer left out (e.g. the 3.3 H&S refresher). Owner inferred as Operations Manager for first aid kits and outage supplies (manual names no owner).
- Next step for the laptop: an .ics export from `TASKS` once Wesley decides where owners' files live (Drive or the laptop).

## Next
- 2.2 resources buildable without Adnan: equipment failure log, contractor approval form, signage order form, Tur-nor Impex quote template, brand-standard audit checklist, municipal signage permission guidance (has a VERIFY). The equipment failure log may overlap the 3.2 Equipment Maintenance Log in Resources: read it first and propose one form per purpose.
- Every sign-off: also add the resource to the calendar's LINKS and rebuild it.

## Done (third)
- **Equipment Maintenance & Failure Log** v1.0 SIGNED OFF by Wesley 27 Nov, including the NOK repair limits (0 / 5,000 / above / Head Office told above 15,000), `1w1vxSFMcOXtVQG-rSOeh42oCCLOu-_Bm`. White Word, 4 pages: maintenance record and breakdown record (landscape), month review, about. Build `build_maintlog.js <outDir> DRAFT|"SIGNED OFF"`. One file fills three rows: 2.2 equipment failure log, 3.2 and 5.6 equipment maintenance log (`edit_manual_22_maintlog.py`). Draft binned.
- Live manual now `1H3R_B-CV_ZDmqhwlm44tFYwafFyRcw5D`; Archive gained "before maintenance and failure log built edit" `1Ha4YHC0bzfmzRSofHValet32mGZ84pw8`.
- Master Changelog now `1ygG5RrCBtT7twCfifixuBNy-Me5jfO2k`, 4 pages.
- Operations Calendar now `11ExgDdHKqQi-4SqkZYxD7Mp5Noa50QyV`, 70 tasks (17 daily, 25 weekly, 14 monthly, 6 quarterly, 8 annual).
- Brain: three resource notes, three section lines and the calendar note done.
- The dark 19 Oct "3.2 Creamy Equipment Maintenance Log" (docx and pdf) binned on Wesley's word. Open: the 5.6 Tools row "Repair authority table (NOK limits)" still reads Blocked although the log prints the limits.
- Next buildable 2.2 without Adnan: contractor approval form, signage order form, Tur-nor Impex quote template, brand-standard audit checklist (audit resources are on hold until the visits), municipal signage permission guidance (has a VERIFY).

## Done (fourth)
- **Contractor Approval Form** v1.0 SIGNED OFF by Wesley 27 Nov, `1NAtLIFqeBBQY-9P31SzAOt6uianG0WUz`. White Word, 2 pages: unit, contractor, trade and work; evidence, Franchise Owner confirmation, Head Office decision, rules. Build `build_contractor.js <outDir> DRAFT|"SIGNED OFF"`. Draft binned. Accepted at sign-off: the signed decision is the written approval; the form is kept in the service contracts and warranties file.
- Live manual now `1hOwr-FxZ8wPLMRUOtlXHFpMijBvIYzpn` (`edit_manual_22_contractor.py`); Archive gained "before contractor approval form built edit" `144Q81eyydCQ05f8GRn3TK_rI3E9MtwfX`.
- Master Changelog now `170Fe5T45raGbbWxygfZ8WaslFvuGhvwy`, 4 pages (version history blank rows cut from 4 to 2).
- Operations Calendar now `1ycGnRT72a0N9XXwycVxNvXC5AlJVdrMw`, still 70 tasks; the annual service contracts review now links the form (Ch. 2.2, 5.6).
- Brain: resource note, 2.2 section line and calendar note done. Old live manual, changelog and calendar binned.
- Upload with Drive `create_file`, not the G: mount (a mounted copy can only be binned through the mount).
- Next buildable 2.2 without Adnan: signage order form, Tur-nor Impex quote template, municipal signage permission guidance (has a VERIFY); brand-standard audit checklist is on hold until the visits.

## Done (fifth)
- **Signage Order Form** v1.0 SIGNED OFF by Wesley 27 Nov, `1Boutc-9qcgYT3G9LzrNE1g1alxWwbLMi`. White Word, 2 pages: unit, reason (including repair), signs needed; outside-sign consent, Franchise Owner confirmation, Head Office order, installation checks, rules. Build `build_signorder.js <outDir> DRAFT|"SIGNED OFF"`. Draft binned.
- Live manual now `1E_uaKY-EfPxCotlK0arNsW1IlHcJ9exH` (`edit_manual_22_signorder.py`); Archive gained "before signage order form built edit" `1_bLwUF-l__OKM5MR3qngFG0B_3SVqZuj`.
- Master Changelog now `1xnFvG3iXQw4mJNWuTVNS0_1pnDz8hidk`, 4 pages.
- Operations Calendar now `1C2IwWCCLW0Rk0Yga8Ji_LB7uuajW83dM`, 70 tasks; the weekly signage condition check links the form and names the 2-working-day repair request.
- Brain: resource note, 2.2 section line and calendar note done. Old live manual, changelog and calendar binned.
- Still buildable 2.2 without Adnan: Tur-nor Impex quote template, municipal signage permission guidance (has a VERIFY: Oslo and other kommune signage rules; needs a Norwegian advisor, and partner documents carry no visible open items). Brand-standard audit checklist is on hold until the visits.
- Nothing committed.

## Done (sixth)
- **Tur-nor Impex Quote Template** v1.0 SIGNED OFF by Wesley 27 Nov, `1Jx-SQVUdAEdBLCBp_-V7_wbwaQWGQp9A`, Drive 2. White Excel, unlocked: How to use, Quote, Acceptance, Delivery and final cost. Not quoted on it: waffle and crepe machines, Coca-Cola drinks fridge, signage. Build `python build_turnorquote.py <outDir> DRAFT|"SIGNED OFF"`. Draft binned.
- Live manual now `1pyVHklnuvI8Ql4AWzVl1CoUvprYUzKIL` (`edit_manual_22_turnorquote.py`); Archive gained "before Tur-nor quote template built edit" `1yJrzEBRh-yaDXLdB87TyY2YLta4HGmxh`.
- Master Changelog now `1iNixDr6jjzIrvdr8vkkm-3_uMMw_1ueV`, 4 pages.
- Operations Calendar now `1QbwZ7x6lFnzT6Cz679dzP1KSmYKly7RP`, 71 tasks (17 daily, 25 weekly, 14 monthly, 6 quarterly, 9 annual): on Wesley's yes, the 2.2 annual supplier performance review was added (Head Office, "Each year", linked to the quote template). Old calendar binned.
- Brain: resource note and 2.2 section line done. Old live manual and changelog binned.
- Only 2.2 item left without Adnan: municipal signage permission guidance (VERIFY). Brand-standard audit checklist on hold until the visits.

## Working rules for the next build
- Check the manual's own wording first; name anything added beyond it. Partner documents: no visible open items, no costs on franchisee lists, never invent suppliers, codes or figures.
- Printed forms are white Word; sums go in unlocked Excel with formulas. Excel test pattern: fill copies, recalculate in LibreOffice, render the pages.
- Upload with Drive `create_file` (base64Content file reference, conversion disabled), not the G: mount. Check the draft and each live file are unchanged before replacing; bin the old one after.
- Sign-off order: signed-off upload, archive copy and live manual, Master Changelog, Operations Calendar (`LINKS`, plus `TASKS` for a recurring task; no re-upload if the rebuild is identical), Brain notes, this handover.
- Changelog build: copy `build_changelog.js`, `sop_lib.js` and `bg_first.png` / `bg_inner.png` (from `make_bg.py` or an earlier scratch `cl` folder) to a scratch folder, `NODE_PATH` at the repo's `node_modules`.

## Next
- Chapter 2.2 is done apart from the items above. Propose Chapter 2.3 (Pre-opening checklist): read its Brain section notes in `30-Customers/creamy-manual/` and the manual's 2.3 Tools & Resources rows first.

## Start prompt for the next chat
Read `docs/HANDOVER-27-nov-creamy-2-2.md`, then tell Wesley in two lines that you are ready, propose the next Creamy manual build and ask one yes/no. Build nothing until he says. Ask yes/no before running any skill he did not name. Do not commit unless he asks. Excel files are never sheet-locked. After every sign-off, add the resource to the Operations Calendar, rebuild and re-upload it.
