// Episode 05 v2: Wesley's cloned voice (VoiceStudio) through the Motion Studio narrate(), series ledger-fresh. Same route as v1 (ep05v1),
// paced for a natural read after Wesley heard v1 as rushed ("chops quickly through sentences and into the next"):
//  - the breath between sentences is 0.55 s (v1 0.2, series default 0.42);
//  - each sentence is voiced up to three times and the calmest take that is not sluggish is kept (the slowest at or above 125 words a minute);
//    a take still above 160 is slowed with rubberband (pitch and formants kept) to 155, never by more than 15%. VoxCPM2 picks a new pace on
//    every take and ignores VoiceStudio's speed setting (tested 21 Nov: 0.8 came out shorter than 1), and v1 averaged 157 words a minute
//    with short lines raced ("Where is the line?" over 260). Every take's rate and the choice are written to takes.json.
// Both are applied to this run only, in memory: series.json and voice.mjs are not edited.
import { pathToFileURL } from 'node:url'; import path from 'node:path'; import fs from 'node:fs'; import os from 'node:os'; import { spawnSync } from 'node:child_process';
const PAUSE = 0.55, TAKES = 3, FLOOR = 125, FAST = 160, TARGET = 155, MAXSTRETCH = 0.85;
const rf = fs.readFileSync; fs.readFileSync = (f, ...a) => { const r = rf(f, ...a); return /ledger-fresh[\/]series\.json$/.test(String(f)) ? r.replace('"pause": 0.42', `"pause": ${PAUSE}`) : r; };
const MS = path.resolve(import.meta.dirname, '..', '..', '..', '..', '..', 'connectors', 'motion-studio');
const { FFMPEG } = await import(pathToFileURL(path.join(MS, 'shared.mjs')).href);
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'ep05v2-')); let n = 0; const log = [];
const ff = args => { const s = spawnSync(FFMPEG, ['-y', '-loglevel', 'error', ...args], { windowsHide: true }); if (s.status !== 0) throw new Error('ffmpeg: ' + String(s.stderr).slice(-200)); };
// voiced seconds of a take: the same trim the engine applies, written as 16-bit mono 48 kHz so the length is the file size
const voiced = f => { const t = f.replace('.wav', '-trim.wav'); ff(['-i', f, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse', '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s16le', t]); return (fs.statSync(t).size - 44) / 96000; };
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, opts) => {
  if (!String(url).endsWith('/v1/audio/speech')) return realFetch(url, opts);
  const body = JSON.parse(opts.body), words = String(body.input).trim().split(/\s+/).length, takes = [];
  for (let k = 0; k < TAKES; k++) {
    const r = await realFetch(url, { ...opts, body: JSON.stringify({ ...body, seed: (body.seed ?? 7) + 101 * k }) });
    if (!r.ok) { if (k === 0) return r; break; }
    const f = path.join(TMP, `s${n}-t${k}.wav`); fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
    const sec = voiced(f); takes.push({ f, sec, wpm: Math.round(60 * words / sec) });
    if (takes.at(-1).wpm >= FLOOR && takes.at(-1).wpm <= 150) break; // a calm take: no need for more
  }
  const ok = takes.filter(t => t.wpm >= FLOOR), pick = ok.length ? ok.reduce((a, b) => b.wpm < a.wpm ? b : a) : takes.reduce((a, b) => b.wpm > a.wpm ? b : a);
  let out = pick.f, tempo = 1;
  if (pick.wpm > FAST) { tempo = Math.max(MAXSTRETCH, TARGET / pick.wpm); out = path.join(TMP, `s${n}-slow.wav`); ff(['-i', pick.f, '-af', `rubberband=tempo=${tempo.toFixed(3)}:pitchq=quality:formant=preserved`, '-ar', '48000', '-ac', '1', out]); }
  log.push({ text: body.input, words, takes: takes.map(t => t.wpm), kept: takes.indexOf(pick), tempo: +tempo.toFixed(3), wpm: Math.round(pick.wpm * tempo) }); n++;
  return new Response(fs.readFileSync(out), { status: 200, headers: { 'content-type': 'audio/wav' } });
};
const { narrate } = await import(pathToFileURL(path.join(MS, 'voice.mjs')).href);
const lines = [
 ['s1', "One operations manager. Six sites, and the week holds. Eleven sites, and it doesn't. Where is the line?"],
 ['s2', "Cross it, and the site nobody visits slips first. You find out from the P and L."],
 ['s3', "It's called span of control: how many sites one manager can really run. There is no magic number. There is a week."],
 ['s4', "Start with the hours. Forty-five in a week. Twelve go on reports and meetings. That leaves thirty-three."],
 ['s5', "Each site costs about four hours: three on site, one on the road. Six sites is twenty-four hours. Nine spare. Eleven sites is forty-four. Eleven short."],
 ['s6', "Now one site goes wrong. It eats eight hours. Six sites absorb that, with one to spare. Eleven can't: five sites go unvisited that week."],
 ['s7', "So the limit isn't a number of sites. It's the hours left after the trouble. One site in trouble: six is the limit. Two: four. Cut each visit to three hours, and eight."],
 ['s8', "Hire the second area manager at site seven. Your question for Monday: how many hours a week does each site really cost your ops manager?"],
 ['s9', "This is the Operator's Ledger."],
].map(([id, text]) => ({ id, text }));
const r = await narrate({ id: 'ep05v2', lines, source: 'clone', series: 'ledger-fresh', onStep: s => console.log('·', s) });
fs.writeFileSync(path.join(import.meta.dirname, 'takes.json'), JSON.stringify(log, null, 1));
fs.rmSync(TMP, { recursive: true, force: true });
console.log(JSON.stringify(r, null, 1));
