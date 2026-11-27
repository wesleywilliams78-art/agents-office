# Handover: Creamy 2.1 complete (27 Nov 2026)

Continues `docs/HANDOVER-27-nov-creamy-2-1-sites.md`. Ids below replace any older ones there.

## Done this chat (all SIGNED OFF v1.0 by Wesley, 27 Nov, Drive 2. New Business Setup & Support `1hLocSDr2qTyIHCzUwVPm43A9EfF5Gg_D`)
- **Site Type Classification Guide** `17vOWpfeTqdhM53FrPmFYlCIsVZaHiS26`, white Word, 3 pages: four classifications (approved, exception pathway, not yet available, excluded), the eight site types (same list as the Site Proposal Form) with the manual's reasons, five screening steps, what an approved type must still pass, rules for every site, annual review log.
- **Shopping Centre Exception Checklist** `1fHRwltYWafjM7Sdf7qQhOc4SlLthrGbx`, white Word, 2 pages: the four conditions (yes/no, heads of terms clause), centre charges for the cost and break-even tests (no 12% printed), result, sign-off.
- **Priority City Profiles** `1TOmWvWjEZJsIXw5imHKxZ2YKdcrsWR4d`, white Word, 5 pages: overview (scores, scoring method, what every site must still meet), then one page per city in ranking order (Trondheim, Bergen, Stavanger with Sandnes and Sola, Kristiansand): six key numbers, scores, why and watch, a blank candidate areas table for Head Office.
- Builds: `build_sitetype.js` and `build_cityprofiles.js`, each `<outDir> DRAFT|"SIGNED OFF"` (copy with `sop_lib_light.js` to a scratch folder, `NODE_PATH`). Drafts binned. No combined files.
- **Live manual** `Creamy Operations Manual v1.3.docx` id `1tAWV2rVckspThilybGh7uoRtMbcMvXST`: all three rows read "Built: ... v1.0, signed off" in the section tables and Appendix A (`edit_manual_21_sitetype.py`, `edit_manual_21_cities.py`). Archive gained "before site type resources built edit" `1v-3bM0EBp0JNSK8GfLrR9F5pz53brEZg` and "before city profiles built edit" `1FyIJtXTEKs2km1pDs6ogV1gEj0NcSph1`. The Drive mount may show the live file as "v1.3 (1).docx"; check its size against Drive.
- **Master Changelog** `1rpCwn_jhRzuZy--Xx2psXQFeJMsVutB1`, 4 pages (Part C on its own page).
- Brain notes done. The 2.1 section note's only todo is the food court adaptation brief, which stays blocked (future workstream).

## Wesley's calls, not in the manual
- Site Type Guide: "if a site fits more than one type, the stricter classification applies". Signed off with that line in.
- City Profiles: the ranking's weights (footfall 30, age 25, income 25, delivery 20) are printed as Creamy's method; the ranking itself still marks them assumed. Only source is the ranking v1.0 `15qi7oYhd2pcNsOr8wbAepxBNmdFDVG0C` (client Drive has nothing else). No webshop or turnover figures printed. Kristiansand hotel guest nights shown as "Not published" (SSB suppressed).

## Next
- Chapter 2.1 is complete. Next chapter is 2.2 Fit-out and equipment spec: read the Brain note `creamy-2-2-fit-out-and-equipment-spec.md` and the manual's 2.2 Tools & Resources rows, then propose the first build.

## Open, none blocking
- Adnan: minimum unit area ("[ADNAN INPUT REQUIRED: minimum 100 m²...]"), and the Strømmen and Grønland unit P&Ls for the occupancy-cost ceiling.
- Layouts checked in LibreOffice, not Word. Nothing in `scripts/creamy-docs/` or the handovers is committed.
- Older chats `local_b6558649…` (Creamy 2.1: remaining resources) and `local_72d257bf…` (2.1 pack) still unarchived: archiving either from inside this family would take the current chat with it. Wesley archives them from the sidebar.

## Start prompt for the next chat
Read `docs/HANDOVER-27-nov-creamy-2-1-sitetype.md`, then tell Wesley in two lines that you are ready, propose the first Chapter 2.2 build and ask one yes/no. Build nothing until he says. Ask yes/no before running any skill he did not name. Do not commit unless he asks. Excel files are never sheet-locked.
