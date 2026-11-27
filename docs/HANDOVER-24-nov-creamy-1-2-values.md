# Handover: Creamy ops manual resources, next is 1.2 Values (24 Nov 2026, evening)

Continues `docs/HANDOVER-24-nov-creamy-manual-resources.md` (read it first for Drive ids, the Brain tracker and the sign-off workflow). This note covers what changed since.

## Where things stand
- **Chapter 1.1 is finished.** Every resource is signed off, each as `1.1 Creamy <Name> v1.0 SIGNED OFF.<ext>` in Drive `1. Introduction` (id 16B2y3mBTx4GLU8QMmfSeeiZ8BTt8LDwY), drafts binned, Brain resource notes `status: done`, and the 1.1 section note `status: done`.
  - Annual Strategic Plan Template v1.1 and External Brand Story v1.0 (earlier chat).
  - This chat: Approved Language Guide, Competitive Landscape Tracker, Franchise Pipeline Tracker, Growth Roadmap One-Pager, Onboarding Module: Origin Story (all Word, creamy-sop dark style); Founding Timeline Poster (A3 PDF); Positioning Summary Card (A5 PDF).
- The Chapter 1 parent note `creamy-ch1-introduction` was left alone.
- **Next:** 1.2 Values (Brain note `creamy-1-2-values.md`; resources listed in its Resources section; the manual text for 1.2 starts around line 176 of the extracted manual). 1.2 resources (all todo except the Remake log, waiting): Core values card, Onboarding module: values (3.1), Values alignment section of operational audit, Values-in-action reference card by role, Product quality photo reference, Operational audit template - values component. Section has 1 open item: website wording (creamy.no lists professionalism, precision, "100% laget med hjertet"); the manual line already carries Adnan's reply "It is right.", so ask Wesley whether to close it and have the manual v1.3 text tidied. Ask Wesley which 1.2 resource to build first; build nothing until he says.

## How the resources were built (so the next chat does not rediscover it)
- **Word documents:** `scripts/creamy-docs/sop_lib.js` + `make_bg.py` + a `build_<name>.js` per resource (`build_language.js`, `build_tracker.js`, `build_pipeline.js`, `build_roadmap.js`, `build_origin.js`; older `build_template.js`, `build_story.js`).
  - The repo's `package.json` has `"type": "module"`, so these CommonJS scripts **fail if run inside the repo**. Copy `sop_lib.js`, the build script and `make_bg.py` into a scratch folder, run `python make_bg.py .`, then `NODE_PATH=C:/Users/Wesley/agents-office/node_modules node build_x.js "out.docx" bg_first.png bg_inner.png [SIGNED OFF]`. Each build script takes `SIGNED OFF` as an optional 5th argument.
  - Render with `"C:/Program Files/LibreOffice/program/soffice.exe" --headless --convert-to pdf`, check pages with `pymupdf`, and look at a contact sheet of the pages. Fix layout by moving page breaks (`L.h1('...', true)`), not by shrinking type. Orphaned headings and one-row spill pages were the usual problems.
- **Poster and card:** `scripts/creamy-docs/build_poster.mjs` (A3, 1123x1587 px) and `build_card.mjs` (A5, 559x794 px) write an HTML file (runs fine in the repo, it is `.mjs`). Render with headless Chrome: `chrome.exe --headless=new --print-to-pdf=... file:///...html` for the PDF and `--screenshot` with `--window-size` for a preview PNG. Fonts (Cookie, Sora, Urbanist) load from Google Fonts, so it needs the internet. Both take `SIGNED OFF` as a second argument.
- **Upload:** Drive `create_file` with `parentId` of the chapter folder, `disableConversionToGoogleType: true`, and `base64Content: sha256:<hash>:<absolute path with forward slashes>`. Get the hash with `sha256sum`.
- **Sign-off:** rebuild with SIGNED OFF (file name, status, "Wesley Williams, 24 November 2026", footer), upload, `trash_file` the DRAFT, set the Brain resource note `status: done` and update its line in the section note. For a one-page/poster/card the footer must not run over the bottom wave: keep the signed-off footer short.
- To read the live manual: download `Creamy Operations Manual v1.3.docx` (id 1dAbHNhJNVooEoYVS5mOcanXrVozlVjDJ) and extract text with python-docx (`python -I`).

## Rules Wesley gave in this chat
- **Templates strategic, not tactical** (already in the earlier handover); this chat's trackers carry a "strategic, not tactical" callout.
- **Posters get their own design.** Not every poster uses the guest-journey road layout. The goal is attention and readability; only the brand colours, fonts and guidance are fixed. Saved as memory `poster-design-attention-first`. The Layout A / B text lives in the creamy-sop plugin skill, not in the Brain (not edited).
- **Inspirational, not negative.** The back-of-house poster headline "Hold out. It will turn." was replaced with "Ask why not. Then build it." because it opened on a negative. Keep back-of-house wording positive.
- **Ask yes/no before running a skill Wesley did not name.** He asked for the creamy-sop style for these resources, so that skill is covered; anything else needs a yes/no.
- **Be honest about his assumptions.** He assumed the "Onboarding module: origin story" was for franchise partners; it is the team-member week-1 module (Chapter 1.1 Standard 1 / 3.1). Say so before building.

## Open items
- **Franchise-partner onboarding SOP is a real gap.** The manual only has gate 7 ("agreement and training") in 6.4 and the operator training route in 3.3. Offer to scope it as its own resource; Wesley has not asked for it yet.
- The Approved Language Guide's Norwegian equivalents of the "Say" terms are for Head Office to confirm with Lajla.
- The poster and card use a text wordmark, not Lajla's logo (not supplied); swap in the real logo if it arrives.
- The Franchise Pipeline Tracker's gate 3 depends on the YSF Advisory selection framework (still blocked).
- Manual cover still says "Final draft v1.3"; ask Wesley before changing it.
- All build scripts in `scripts/creamy-docs/` are uncommitted. Commit only if Wesley asks.

## Start prompt for the next chat
Read `docs/HANDOVER-24-nov-creamy-1-2-values.md` and the handover it points to. Then tell Wesley in two lines that you are ready: Chapter 1.1 is fully signed off, and list the 1.2 Values resources and their status from the Brain note. Ask which one he wants built next and build nothing until he says.
