# Episode 05 (Span of control) v3: build note (21 Nov 2026)
v3 answers Wesley's review of v2:
- "Tell a story. Don't just give the facts."
- "Lots of numbers floating around, especially where you're saying 2, 3, 4" (the verdict's run: "Two: four. Cut each visit to three hours, and eight").
- The sign-off came out "operators' aid ledger"; it must be "Operator's Ledger", said properly.

Wesley approved the story script (`../script-v3-story.md`) before the build ("Yes, build v3", 21 Nov 2026), and approved the finished v3 the same day ("Approved"). The picture, the drawing-order fix and the caption-band work are v2's (`../v2/BUILD-NOTE.md`); the devices and the rules bent are in `../v1/BUILD-NOTE.md`.

**Video** `../renders/operators-ledger-ep05-span-of-control-v3.mp4`:
- 1080 × 1350, 30 fps, 109.0 s including the end card.
- Loudness, measured with Earshot on the final: −14.9 LUFS integrated, −1.4 dBTP true peak, LRA 3.6 LU, no clipped samples.

Captions, thumbnail (frame 0) and contact sheets sit beside the video with the same `-v3` names. Render with `node run.mjs <stills|draft|final>`; voice with `node narrate.mjs` (see the head of that file).

## 1. The script: one person, one week that breaks
- **Sam, an operations manager**, is the story: six cafés and the week held; eleven and it fell apart. Sam is heard, never drawn.
- **Stakes as a story:** the café Sam couldn't reach slipped quietly (a late delivery, a short shift), and the owner found out a month later, in the P and L.
- **The trouble is concrete:** a fridge dies, a manager quits, one site swallows eight hours.
- **The verdict has no run of figures:** "So the limit was never a number of sites. It's the hours left, after the bad week. For Sam, that's six sites, with room for the day that goes wrong."
- **Athena** is named once, in the lesson, as the season tie: on her road to ten sites, the second area manager comes at site seven.
- **Figures no longer spoken:** the sums (twenty-four, forty-four), "three on site, one on the road", "two in trouble: four", "three-hour visits: eight".
- 223 spoken words (v2 188).

## 2. The picture: what changed
Only cues, words and the verdict. The renderer, poses and look are v2's.
- **Every cue** re-pointed to the new words. A new exact-word lookup (`ex()`) sits beside `at()`, because `at()` matches word starts and "a" would also find "answer".
- **The verdict** (on ink): Sam's six pieces stand on the stand. The eight-hour slab drops in on "bad", the six pieces bob in turn on "six sites", and the one hour left lights on "room". The second slab, the lifting pieces and the eight three-hour pieces are gone.
- **On-screen words** follow the voice:
  - "One visit: 4 hours." / "Drive included."
  - "It's a week."
  - "Sam: 6 sites." / "Room for a bad day."
  - "Road to 10 sites." / "Hire at site 7."
- **Story tags** (small red labels in the world, on their words):
  - "Late delivery" and "Short shift" over the café that slips;
  - "Fridge dies" and "Manager quits" above the site in trouble;
  - "Reports · payroll · calls" on the admin hours.
- **The pour of the "45"** into the week now starts on "forty-five", and the dolly eases in over 1 s, not 0.4 s, so the cubes land before the camera is close. The caption band is now clear at every quarter second (v2 left one quarter-second at 10%).

## 3. The voice: natural takes only, and the approved sign-off
**The sign-off** is `data/motion/narration/promise-takes/signoff-this-is-the-operators-ledger.wav`, byte for byte (checked with `cmp`), as the series brief requires. v2 re-voiced it, which is where "operators' aid ledger" came from.

**No stretching.** v2 slowed four sentences with Rubber Band, which the series brief forbids ("never pitch-shift or reshape the voice"). v3 does not touch tempo or pitch. Pace comes only from:
- **choosing among natural takes:** each sentence voiced until one lands at 125 to 155 words a minute (175 for sentences of four words or fewer);
- **splitting sentences:**
  - "The owner found out a month later. In the P and L."
  - "Your question for Monday. How many hours a week…"
  - a comma in "It's the hours left, after the bad week."
- **breaths:** 0.55 s between sentences, 0.7 to 1.1 s between scenes.

**A take store** (`data/motion/narration/ep05v3-takes/`, index in `index.json`): VoxCPM2 gives a new read on every call, even on the same seed, so every take is kept and the choice is made across runs. A re-run no longer throws away a good take.

**Rates kept** (words a minute, per sentence):

| Line | Sentences |
|---|---|
| s1 Hook | 141, 139, 137, 148 |
| s2 Stakes | 140, 143, **175**, **206** ("In the P and L.") |
| s3 Tool | 144, 146, 142, 161 ("It's a week.") |
| s4 Hours | 151, 138, 146 |
| s5 Sites | 141, 148, 144, **156** |
| s6 Trouble | 152, 138, 135, 148 |
| s7 Verdict | 151, **156**, 152 |
| s8 Lesson | 148, 160 ("Your question for Monday."), **178** (the Monday question) |

Whole lines, breaths included, run 124 to 150 words a minute. Ep 04 v2, which Wesley approved, ran 118 to 163.

The bold sentences are above the band. Two of them had at least 16 takes each and none was slower:
- "How many hours a week does each site really cost your ops manager?": all 16 takes 178 to 238.
- "In the P and L.": 16 takes, 206 to 424. It is five short words, so its rate reads high. The kept take says "P and L" in full: Whisper heard "P&L", not a bare "PL".

## Checks passed
- **Engine, final:** no errors and no warnings.
  - No text overlaps (checked every quarter second).
  - Frame 0 is a finished, held picture, painted the same for the same moment.
  - Every colour-scheme change is a managed transition.
  - No dead stretches and no off-beat hard cuts.
  - 3,270 frames, 109.00 s at 30 fps; narration mixed over the score with the music ducked, finished to −15 LUFS.
- **Earshot on the draft:** −14.9 LUFS, −1.4 dBTP, no clipped samples; tempo read back 101 bpm against the 100 bpm grid.
- **Caption band:** no 3D picture behind the caption text at any quarter second.
- **Close looks** at the story tags, the pour, the trouble and the verdict, painted at chosen seconds.

## Not verified
- **Nobody has listened to v3.** The pace is measured, not heard. Listen for:
  - the three fastest sentences: "In the P and L.", the Monday question and "The owner found out a month later.";
  - the sign-off's join: the approved take carries its own 0.6 s lead-in, so it starts after a slightly longer breath;
  - takes from different runs side by side in one line (s2, s3, s7, s8): the tone may shift a little between sentences.
- **"Cafés"** is voiced with the accent; Whisper heard the word, but its pronunciation was not listened to.
- **Two short overlaps on screen:**
  - the word "trouble:" shows its top for a frame or two as it rises in (the series' normal reveal);
  - during the whip to the admin shot (about 38.3 s), the headline "45 − 12" sits over the stand's back row for about half a second.
- **The phone read at 50% zoom** was not checked.
- **I looked at the engine's stills and my own frames,** not every frame.

## Rules bent (beyond v1's)
- **A protagonist.** Sam is the series' first named person inside a case, heard and never drawn. Ep 01 to Ep 05 v2 were told as facts.
- **109.0 s.** Within the series' 90 s to 2:00, and longer than Ep 04 (88.9 s).

## Suggested changes (not made)
- **Series brief:** add "tell it as a story: one person, the week it breaks, every figure tied to that person" to the script rules, and "the sign-off is the approved file byte for byte; never voice the sign-off text".
- **Engine, the voice:** move the take store and the choice by measured rate into `voice.mjs`, so every series gets it. Add a line option for a fixed file (the sign-off) so it no longer has to be swapped in after the run.
- **Ep 04's sign-off:** `data/motion/narration/ep04v2/s8.wav` is not the approved take: it does not line up with `signoff-this-is-the-operators-ledger.wav` at any offset (best correlation 0.08), so Ep 04 also re-voiced it. Worth a listen before Ep 04 is reused.
