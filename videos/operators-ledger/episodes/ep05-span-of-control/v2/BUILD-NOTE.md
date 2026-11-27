# Episode 05 (Span of control) v2: build note (21 Nov 2026)
v2 answers Wesley's review of v1 ("It's good"). He raised three things:
- clipping on the squares;
- cubes that were not full at some angles;
- a voiceover that "chops quickly through sentences and then chops quickly into following sentences".

Everything else is v1: same script, devices and look. The v1 note (`../v1/BUILD-NOTE.md`) still covers the devices and the rules broken.

**Video** `../renders/operators-ledger-ep05-span-of-control-v2.mp4`:
- 1080 × 1350, 30 fps, 93.7 s including the end card.
- - Loudness, measured with Earshot on the final: −14.9 LUFS integrated, −1.4 dBTP true peak, LRA 2.8 LU, no clipped samples.

Captions, thumbnail (frame 0) and contact sheets sit beside the video with the same `-v2` names. Render with `node run.mjs <stills|draft|final>`. This version used stills, one draft and the final.

## 1. The clipping: a drawing-order fault, now fixed
**Cause.** The 3D picture is painted back to front. v1 sorted every face of every block by the depth of that face's own centre. Two kinds of face are long: each step and rail runs the full nine hours, and the trouble slab runs eight. The centre of a long face sits in the middle of the week, so at the far end of a row the rail's face counted as nearer than the cubes standing on it, and was painted over their lower halves. That is the "cubes not full", and it changed with the camera angle, because the camera decides which end is far. The same fault:
- painted the slot outlines on top of the red slab;
- hid the day labels (Mon to Fri) on the steps under the rails;
- drew the red frame for site 7 across its cubes.

I found it by repainting one frame with each part in its own colour: blue rails, yellow steps, green site cubes.

**Fix** (in `index.html`, the renderer only):
- Each block now goes into the list whole, with its box in 3D space.
- Blocks are ordered by which one can really hide which: find a plane between two boxes, and see which side the camera is on.
- The slot outlines and the two red frames join the same sort as flat shapes, so cubes and the stand cover them where they should.
- Blocks that genuinely overlap, mid-air or in the middle of a landing bounce, fall back to depth.
- The day labels now read.

**Also fixed: cubes inside each other.**
- Fallen cubes left Friday's end 36 units apart, less than a cube's 44, so they started the fall overlapping. They now leave 50 apart.
- The floor pile's scatter let neighbours overlap by up to 6 units. It now keeps a gap of at least 2, and the rows start beside Friday's end instead of in front of it.

## 2. Captions over the picture: fixed
I measured every quarter second how much of the 3D picture sits behind the caption text. In v1 the stand or the fallen pile sat behind it for about 15 s in total:
- the hook ("Where is the line?");
- the stakes ("You find out from the P and L");
- the clue 1 dolly ("Start with the hours");
- the admin shot ("Twelve go on reports…");
- the clue 2 top-down ("Each site costs…").

Dark or pale text then sat on a dark rail or pale cubes. Those camera poses are now a little higher and wider. One quarter-second remains at 10%, as the dolly starts at 28.25 s.

## 3. The voice: paced for a natural read
**What was wrong.** v1 joined its sentences with 0.2 s of silence, and only about 0.3 s separated the scenes. Inside its sentences it ran at 157 words a minute, and short lines raced:
- "Where is the line?": about 260
- "You find out from the P and L.": about 240
- "There is a week.": about 260

VoxCPM2 picks a new pace on every take and ignores VoiceStudio's speed setting. I tested this: speed 0.8 came out shorter than speed 1.

**What v2 does** (all in `narrate.mjs`, in memory: `series.json` and `voice.mjs` are untouched):
- **Breath between sentences:** 0.55 s (series default 0.42).
- **Calmest take:** each sentence is voiced up to three times. The slowest take at or above 125 words a minute is kept.
- **Stretch only if still fast:** a take above 160 words a minute is slowed with rubberband, keeping pitch and formants. The limit is 15%, or 20% for the three short lines.
- **Short lines:** the three that still raced were re-voiced with six takes each.
  - "Where is the line?" is now 155 words a minute, and "There is a week." is 149.
  - "You find out from the P and L." is 196. That is the only take of six where Whisper heard the "and", slowed by the full 20%.
- **Between scenes:** the gap after a scene's last word is now 0.7 to 1.1 s (v1 0.25 to 0.85).

Every take's rate and the one kept are in `takes.json` and `takes-redo.json`. The first full pass is kept as `data/motion/narration/ep05v2-pass1`.

**Clock** (half-beat grid at 100 bpm, each scene after the last word of the line before):

| Scene | Starts at |
|---|---|
| Stakes | 9.6 s |
| Tool | 17.1 s |
| Hours | 27.3 s |
| Sites | 36.3 s |
| Trouble | 49.5 s |
| Verdict | 62.1 s |
| Lesson | 78.9 s |
| End card | 91.2 s |

## Length: 93.7 s, over the brief's 90
The brief says to shorten the verdict's last clause if a run passes 90 s. That clause, "Cut each visit to three hours, and eight.", carries two of the figures, and cutting it saves about a second. Getting back under 90 at this pace means cutting about ten words from elsewhere. No words were cut. Wesley chose to keep 93.7 s (21 Nov 2026).

## Checks passed (engine, final)
The final render returned no errors and no warnings.
- No text overlaps anywhere (checked every quarter second).
- Frame 0 is a finished, held picture, and the page paints the same picture for the same moment.
- Every change of colour scheme is a managed transition: no hard colour cuts.
- Every frame scanned: no dead stretches.
- No off-beat hard cuts.
- 2,811 frames, 93.70 s at 30 fps. The narration is mixed over the score with the music ducked, finished to −15 LUFS.

My own checks:
- **Drawing order:** frames repainted with each part in its own colour, before and after the fix.
- **Close crops:** of the stand at 14.1 s and 53.7 s.
- **The moving parts:** the falls, the low shots, the numeral, the verdict slabs and the hire, painted at chosen seconds.
- **Captions:** the caption-band measure every quarter second. One quarter-second remains at 10%, at 28.25 s.
- **Earshot on the draft:** 100 bpm read back, matching the grid.

## Not verified
- **Nobody has listened to v2.** The pacing is measured (words a minute, gaps), not heard.
  - The rubberband stretch on four sentences is the part to listen for: "Where is the line?", "You find out from the P and L.", "There is a week." and "So the limit isn't a number of sites."
  - Takes chosen from different seeds may differ slightly in tone from sentence to sentence.
- **"You find out from the P and L." still runs at about 196 words a minute.** It is a short punchline and is still the quickest line.
- **The "and" in "P and L":** Whisper heard it on the chosen take alone, but not in the full line (it writes "P&L").
- **The opening has a 0.6 s quiet spot at 2.1 s,** the breath after "One operations manager." while the music is still thin.
- **I looked at the engine's stills and my own peeks,** not every frame.
- **The phone read at 50% zoom was not checked.**

## Suggested changes (not made)
- **Engine, the drawing order:** fold the block sort into the Motion Studio kit, so every 3D ledger episode gets it. Ep 03 and Ep 04 use the same per-face sort and could show the same fault on long blocks.
- **Engine, the voice:** add the take choice (pick by measured words a minute) and a per-run pause setting to `voice.mjs` instead of patching them in memory.
- **Engine, the caption check:** add the caption-band check (`band.mjs` in this session's scratchpad) to the engine's checks, beside text overlap.
- **Whisper and "P&L":** Whisper writes "P and L" as "P&L", so its "did not hear and" warning is unreliable for that line. A listen settles it.
