# Handover: Creamy ops manual resources, next is 1.3 (24 Nov 2026, late evening)

Continues `docs/HANDOVER-24-nov-creamy-1-2-values.md` and `docs/HANDOVER-24-nov-creamy-manual-resources.md` (Drive ids, sign-off workflow, build kit). Read those for the basics; this note covers what changed in the 1.2 chat.

## Where things stand
- **1.1 and 1.2 are finished.** Everything buildable is signed off; the rest is parked with a plan. Chapter 1 now waits on 1.3 and 1.4 (the parent note `creamy-ch1-introduction` was left alone).
- **1.2 signed off** (all in Drive `1. Introduction`, id 16B2y3mBTx4GLU8QMmfSeeiZ8BTt8LDwY):
  - Core values card, A5 PDF. Order is Quality Always First, Generous Portions, **Create Happiness, Never Give Up** (Wesley swapped 3 and 4: Never Give Up is the finishing value). The swap was also made in the manual text.
  - Onboarding module: values, Word, 4 pages.
  - Values-in-action card, A4 PDF (by role). Two lines are my wording from the Roles section: Shift Leader x Never Give Up, Operations Manager x Create Happiness.
- **Remake log** signed off as `3.2 Creamy Remake Log v1.2 SIGNED OFF.docx` in `3. People` (id 1YxFG957WfF58uObDbwW_iEc08NTRH9bj). White, printable: page 1 weekly sheet with Week commencing, page 2 guidance. It lives in 3.2 only; the 3.5 and 5.5 Brain notes are cross-references, marked done. The 5.5 note's title mentions an "order error log", which is not built.
- **Manual** `Creamy Operations Manual v1.3.docx` (id 1lRL5dmlsrvLnvJJGIxH2JTg8g4XKTHK-, Ops Manual folder) is the current file. Edits made: website-wording item closed in 1.2 and Appendix B ("RESOLVED in v1.3"), Create Happiness and Never Give Up swapped in the Core values statement and Values in action. Cover still says "Final draft v1.3"; ask before changing it. Drive cannot overwrite a file's content, so each manual edit is a new upload followed by binning the old one.
- **Brain** (`C:\Users\Wesley\Agents Office Brain\30-Customers\creamy-manual\`): 1.2 section note has 0 open items. New plan note `creamy-onboarding-handbook-plan`.

## Parked, with the plan in each Brain note (all amber)
- **Product quality photo reference.** Creamy organises a day or two to photograph each finished dish to spec; the recipe book is then built with a photo on each dish card, which delivers this resource. Real photos only, never mocked up. Wesley's 2-minute job: ask Adnan for the photo day(s) and who shoots.
- **Values alignment section of the operational audit and Operational audit template, values component.** One document. Parked until a 2-day Creamy visit: day 1 a live audit using the Imran's Diner basics as a skeleton only, day 2 build the Creamy audit with the values section inside. Linked to the YSF audit framework note (tracker item 9), which also blocks the 6.5 audit scorecards. Wesley's 2-minute job: ask for two days when booking the next visit.
- **Onboarding Handbook** (not started, by design). One training handbook in 3.1, not SOPs stacked: week-1 running order up front, each signed-off module in full, one sign-off record at the back. Build it as chapters progress, from the same module scripts, signed-off modules only. Saved as memory `creamy-onboarding-handbook`. Wesley said "handover" but means onboarding.

- Both 2-minute jobs are logged on the Creamy Project Tracker sheet (Tracker tab, IDs 105 and 106, rows 98 and 99, added 24 Nov 2026): ID 105 dish photo shoot (owner Adnan), ID 106 two-day Creamy visit (owner Wes).

## What is next: 1.3 How to use this manual
Resources (all todo): Provider support contacts, Digital manual storage platform, Version-controlled repository, Name of unit food safety lead, Printed quick-reference guide, Onboarding checklist manual orientation item, Master changelog and archive, Franchisee acknowledgement tracker, Back-of-house contact sheet, Escalation log, Rollout log, Change communication template, Implementation confirmation form. Several depend on Adnan input (platform, provider contacts). Check the Brain for existing files before building (Wesley's rule: reuse, never duplicate; the Remake log was already built). Then 1.4. Ask Wesley which to build first; build nothing until he says.

## Rules Wesley gave in this chat (all saved except where noted)
- Printed regularly means white, with a Week commencing box for weekly sheets: use `scripts/creamy-docs/sop_lib_light.js` (memory `creamy-printed-docs-white`). Dark style stays for on-screen documents.
- Posters and cards get their own attention-first layout (memory `poster-design-attention-first`); he praised this approach.
- Reuse what already exists; do not duplicate a resource across sections. Search Drive and the Brain first.
- Park audit-related and photo-related items; log the plan on the Brain note rather than building.
- Bin superseded drafts. The Drive trash call was blocked by the permissions classifier until Wesley asked directly; it worked after that. Rename superseded files "ZZ BIN" only if trash is blocked. Bin the draft on sign-off every time. Not yet in memory.
- Ask yes/no before running any skill he did not name; end each turn with one yes/no and the two-minute step for him.

## Build kit additions (all in `scripts/creamy-docs/`, uncommitted; commit only if Wesley asks)
- `build_values_card.mjs` (A5), `build_actions_card.mjs` (A4), `build_values_module.js`, `build_remakelog.js`, `sop_lib_light.js`.
- Render HTML with headless Chrome using `--virtual-time-budget=15000`, otherwise Google Fonts fail to load and the text falls back to Arial.
- Word builds still run from a scratch folder (the repo is `"type": "module"`). The last working folder was the session scratchpad `vm/`, which a reboot may clear: recopy `sop_lib.js`, `make_bg.py`, the build script, run `python make_bg.py .`, then `NODE_PATH=C:/Users/Wesley/agents-office/node_modules node build_x.js out.docx bg_first.png bg_inner.png [SIGNED OFF]`. The light build takes `out.docx [SIGNED OFF]` only.
- Manual edits: unpack the docx, edit `word/document.xml` with a small Python script (see `edit2.py` for `sub_in` / `set_para`), re-zip with `[Content_Types].xml` first.
- Layout tip: `dataTable`'s last argument is cell padding, so larger means taller rows.

## Open items
- Manual cover still says "Final draft v1.3".
- Approved Language Guide's Norwegian terms need Lajla's confirmation; the poster and card use a text wordmark until Lajla's logo arrives; Franchise Pipeline Tracker gate 3 waits on the YSF selection framework; franchise-partner onboarding SOP is still a gap (none requested).
- The original `3.2 Creamy Remake Log v1.0` (plain style, Resources folder) is read-only to us. Wesley may want to bin it.

## Start prompt for the next chat
Read `docs/HANDOVER-24-nov-creamy-1-3.md` in full, then the two handovers it points to. Tell Wesley in two lines that you are ready: Chapters 1.1 and 1.2 are done (parked items have plans), and list the 1.3 How to use this manual resources with their status from the Brain note `creamy-1-3-how-to-use-this-manual.md`. Check the Brain and Drive for anything already built before proposing a build, ask which resource he wants first, and build nothing until he says. Every resource goes into its Drive chapter folder as DRAFT; mark it SIGNED OFF, bin the draft and turn the Brain note green only after he confirms.
