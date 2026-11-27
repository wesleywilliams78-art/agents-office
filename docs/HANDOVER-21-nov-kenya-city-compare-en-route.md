# Handover, 21 Nov 2026: Kenya city compare approved, Kenya En Route recap rendering

## Where things stand
- **Kenya pair 1 Reel "Nairobi or Mombasa?" is built and approved by Wesley.** `output/library/video/kenya-nairobi-mombasa/` holds the Reel, a `(no audio)` copy and `LICENCE.md`. Sent on Telegram twice (21 Nov). Figures: Nairobi 30.5%, Mombasa 11.1% (IEA 2015, `04-kenya/issue.json` and `sources.json`). Caption was sent as its own Telegram message.
  - It replaced "Nairobi or the Maasai Mara?" (animals, a reserve): set aside in `output/library/video/kenya-city-compare/`, never posted.
  - Posting day still open (the calendar said Mon 16 Nov, now past). Calendar row marked built; backup `content-calendar.md.bak-21nov` in the Brain.
- **Pair 2 (Kisumu or Nakuru) cannot be built.** No real city footage for Kisumu, Nakuru or Eldoret on Pexels, Pixabay or Wikimedia Commons (scanned 21 Nov). Needs Wesley-shot footage, or skip. Marked needs-Wesley in the calendar and `04-kenya/ISSUE.md`.
- **Kenya En Route recap (60 s, Issue 04): four 1440p finals rendered, checked (decode clean, -13.7 LUFS, -1.4 dBFS) and the four previews sent on Telegram 21 Nov.** Approved by Wesley 21 Nov. Finals in `videos/franchise-entry-report/issues/04-kenya/en-route/out1440/`; previews in `out1440/telegram/`. Plan: `PLAN.md` there.
  - Fixed: "−3%" cut off at the right in chapter 02 (divisor 3.6 to 4.2 in `sceneCustomer`).
  - Footage: `output/library/video/kenya-en-route/footage/` (c0 to c8). Proxy plan in `proxies-1440.sh`.

## Open, Wesley's call
- Posting day for the Nairobi or Mombasa Reel; pair 2 (footage or skip).
- En Route: fuel clip shows Shell colours on the uniforms (price board cropped out); the Nairobi time-lapse (12659644) is captioned "Nairobi" though its title does not name the city; chicken clip has the pizza cropped out.
- ~~Approve the En Route previews~~ approved by Wesley 21 Nov. Posting day and Drive covers still open.

## Next
1. Check `out1440/` has the four finals and `-effects-only` copies (render may still have been running). If a size failed, re-run with `ONLY="1440 2560 9x16" bash render-1440.sh`.
2. Look at frames of the finals (not only stills), run the visual check, send the four previews to Telegram (50 MB cap: make CRF copies).
3. Footage clean-up only after Wesley says the Reel is live: ask first, then clear `footage/` in `kenya-city-compare`, `kenya-nairobi-mombasa` and `kenya-en-route`; keep the finals and `LICENCE.md`.
4. Licence record for the En Route clips: write `output/library/video/kenya-en-route/LICENCE.md` (creators and titles are in `FOOTAGE-SHORTLIST.md`; add Ken Mwaura 29069375, Sanch Photography 28872224, In Old News LLC 30601090).

## Rules learned this session
- **Country-row compares cities for business, not animals or reserves.** Choose places by volume of real city footage first.
- **Pexels blocks curl and the web reader; use Claude in Chrome** to open pages, then curl the `videos.pexels.com` file links. Written into `connectors/motion-studio/series/country-row/BRIEF.md`.
- Altaf Shah's "Urban Skyline of Nairobi" (34553633) looks like Cardiff: do not use.

## Start prompt for a new chat
"Read docs/HANDOVER-21-nov-kenya-city-compare-en-route.md and carry on from Next."
