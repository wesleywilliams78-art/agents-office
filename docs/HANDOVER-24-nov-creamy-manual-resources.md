# Handover: Creamy ops manual, chapter by chapter (24 Nov 2026)

## What we're doing
Wesley is tidying the Creamy Ops Manual Drive folder. He is working through the chapters one at a time and building the resources each chapter lists. He hands over each resource; we build it, he reviews it, then he signs it off.

## Where things live
- **Drive folder:** Ops Manual — https://drive.google.com/drive/folders/1UGCx7nl6asdh63a3GTb-tggClD5abZJd (shared drive)
  - Chapter folders, renamed to match the manual: `1. Introduction` (id 16B2y3mBTx4GLU8QMmfSeeiZ8BTt8LDwY), `2. New Business Setup & Support` (1hLocSDr2qTyIHCzUwVPm43A9EfF5Gg_D), `3. People` (1YxFG957WfF58uObDbwW_iEc08NTRH9bj), `4. Marketing & Promotion` (16hn2GI-ZlvVmyWpYLq9Zl3ssqs0qity-), `5. Day-to-Day Operating Requirements` (16El1cWcQta3a-ZZ_6ukTsYV_bLFnvt_S), `6. Development, Growth & Profit` (1VG9Cr2bsMk24X7N6Q0B8_djCxD0uaKQo). There is also a `Resources` folder holding older 2.5 and 5.5 files.
  - **Live manual:** `Creamy Operations Manual v1.3.docx` (id 1dAbHNhJNVooEoYVS5mOcanXrVozlVjDJ). `...FINAL DRAFT v1.1.docx` is read-only to us and kept as history. v1.2 is in the bin.
- **Brain tracker:** `C:\Users\Wesley\Agents Office Brain\30-Customers\creamy-manual\`. Each section has a note (`creamy-1-1-...md`) with a Resources list. Each resource has a note (`creamy-res-<name>.md`) whose front matter `status:` is todo = red, waiting = amber, done = green.
- **Build kit:** `scripts/creamy-docs/` holds `sop_lib.js` + `make_bg.py` (the creamy-sop house style), `build_template.js` and `build_story.js` (the two signed-off resources), and `edit.py` / `edit2.py` / `find.py` (manual XML edits; they run from a folder holding an unpacked `x/`). Build with `NODE_PATH=C:/Users/Wesley/agents-office/node_modules`. Render with LibreOffice (`C:/Program Files/LibreOffice/program/soffice.exe --headless --convert-to pdf`) and check pages with pymupdf. Upload with Drive `create_file`, `disableConversionToGoogleType: true`, `base64Content: sha256:<hash>:<path>`.

## The sign-off workflow (Wesley's rule)
1. Build in the creamy-sop dark house style. Name the file `<section> Creamy <Name> v1.x DRAFT.docx` and put it in the chapter folder. Mark it DRAFT on page 1, in the status row and in the footer. Don't share the file in chat.
2. Brain resource note: `status: waiting`.
3. When Wesley says "signed off" or "approved": rebuild with SIGNED OFF (file name, status, "Wesley Williams, <date>", footer), upload it, move the DRAFT to the Drive bin, and set the Brain note to `status: done`. Update the line in the parent section note too.
4. Templates must be strategic, not tactical (the annual plan was rewritten for this).

## Done so far (Chapter 1, section 1.1)
- Annual Strategic Plan Template v1.1: SIGNED OFF. It also covers 6.3 "Annual plan template", which is green too.
- External Brand Story v1.0: SIGNED OFF. It leaves out the family financing, the UK chain approach, brand comparisons and the 2018 shopping-centre unit.
- Manual v1.2 and v1.3 edits:
  - the 10-year roadmap row is fixed (total 24)
  - every FINAL DRAFT tag is removed; compound tags keep `[KEY ITEMS FOR ADNAN TO CONFIRM]` or `[TOOL-DEPENDENT]`
  - HARLYY is named everywhere customer feedback is meant (17 references); "992" is Ninito, the till
  - Sweden uses Adnan's answer
  - the three 1.1 Appendix B items are marked RESOLVED
- Adnan has been through the manual and is largely aligned. 1.1 has 0 open items.

## What's next
- 1.1 resources still red: Growth roadmap one-pager, Competitive landscape tracker, Franchise pipeline tracker (see 6.4), Onboarding module: origin story (see 3.1), One-page founding timeline (blocked on brand assets from Lajla), Positioning summary card, Approved language guide (with Lajla).
- Then 1.2 Values, 1.3, 1.4, and on through the chapters. Wesley says which resource to build next.

## Notes
- The cover still says "Final draft v1.3". Wesley asked only for the section tags to change; ask before changing the cover wording.
- Chapter 6 cross-references such as "6.2 — Pricing review process" are correct subsection names. Leave them.
- Before running any skill Wesley didn't name, ask yes/no (global rule). He asked for the creamy-sop style for these resources.
