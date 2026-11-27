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
// --redo=s1-3,s2-1 --lines=s1,s2: voice only those lines again (as ep05v2fix, then merged into ep05v2); the named sentences (line-sentence,
// counted from 0) get six fresh takes and up to 20% stretch. A sentence with a "must hear" word keeps only takes where Whisper hears it
// ("and" in "P and L", which the first passes swallowed).
const REDO = new Set((process.argv.find(a => a.startsWith('--redo=')) || '').slice(7).split(',').filter(Boolean)), MUST = { 's2-1': 'and' };
const ONLY = new Set((process.argv.find(a => a.startsWith('--lines=')) || '').slice(8).split(',').filter(Boolean)), NAR = path.resolve(MS, '..', '..', 'data', 'motion', 'narration');
const ORDER = []; // the engine voices lines in order, sentences in order: the n-th request is ORDER[n]
const realFetch = globalThis.fetch;
const hears = async (f, word) => { const fd = new FormData(); fd.append('file', new Blob([fs.readFileSync(f)], { type: 'audio/wav' }), 'take.wav'); fd.append('model', 'Systran/faster-whisper-large-v3'); fd.append('response_format', 'verbose_json'); fd.append('language', 'en');
  const r = await realFetch('http://127.0.0.1:3900/v1/audio/transcriptions', { method: 'POST', body: fd }); const j = await r.json(); return new RegExp(`\\b${word}\\b`, 'i').test(j.text || ''); };
globalThis.fetch = async (url, opts) => {
  if (!String(url).endsWith('/v1/audio/speech')) return realFetch(url, opts);
  const key = ORDER[n], redo = REDO.has(key);
  const body = JSON.parse(opts.body), words = String(body.input).trim().split(/\s+/).length, takes = [], nt = redo ? 6 : TAKES, seed0 = (body.seed ?? 7) + (redo ? 1000 : 0);
  for (let k = 0; k < nt; k++) {
    const r = await realFetch(url, { ...opts, body: JSON.stringify({ ...body, seed: seed0 + 101 * k }) });
    if (!r.ok) { if (k === 0) return r; break; }
    const f = path.join(TMP, `s${n}-t${k}.wav`); fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
    const sec = voiced(f), t = { f, sec, wpm: Math.round(60 * words / sec), heard: MUST[key] ? await hears(f, MUST[key]) : true }; takes.push(t);
    if (t.heard && t.wpm >= FLOOR && t.wpm <= 150) break; // a calm take: no need for more
  }
  const pool = takes.some(t => t.heard) ? takes.filter(t => t.heard) : takes, ok = pool.filter(t => t.wpm >= FLOOR);
  const pick = ok.length ? ok.reduce((a, b) => b.wpm < a.wpm ? b : a) : pool.reduce((a, b) => b.wpm > a.wpm ? b : a);
  let out = pick.f, tempo = 1;
  if (pick.wpm > FAST) { tempo = Math.max(redo ? 0.8 : MAXSTRETCH, TARGET / pick.wpm); out = path.join(TMP, `s${n}-slow.wav`); ff(['-i', pick.f, '-af', `rubberband=tempo=${tempo.toFixed(3)}:pitchq=quality:formant=preserved`, '-ar', '48000', '-ac', '1', out]); }
  log.push({ key, text: body.input, words, takes: takes.map(t => t.wpm + (t.heard ? '' : '(no ' + MUST[key] + ')')), kept: takes.indexOf(pick), tempo: +tempo.toFixed(3), wpm: Math.round(pick.wpm * tempo) }); n++;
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
const todo = ONLY.size ? lines.filter(l => ONLY.has(l.id)) : lines;
for (const l of todo) String(l.text).match(/[^.?!]+[.?!]+["”’]?|[^.?!]+$/g).map(s => s.trim()).filter(Boolean).forEach((_, i) => ORDER.push(`${l.id}-${i}`)); // the engine's own split
const r = await narrate({ id: ONLY.size ? 'ep05v2fix' : 'ep05v2', lines: todo, source: 'clone', series: 'ledger-fresh', onStep: s => console.log('·', s) });
fs.writeFileSync(path.join(import.meta.dirname, REDO.size ? 'takes-redo.json' : 'takes.json'), JSON.stringify(log, null, 1));
fs.rmSync(TMP, { recursive: true, force: true });
if (ONLY.size) { // merge the re-voiced lines into ep05v2: their wavs, word timings and meta rows
  const A = path.join(NAR, 'ep05v2'), B = path.join(NAR, 'ep05v2fix'), wa = JSON.parse(fs.readFileSync(path.join(A, 'words.json'))), wb = JSON.parse(fs.readFileSync(path.join(B, 'words.json')));
  const ma = JSON.parse(fs.readFileSync(path.join(A, 'meta.json'))), mb = JSON.parse(fs.readFileSync(path.join(B, 'meta.json')));
  for (const id of ONLY) { fs.copyFileSync(path.join(B, id + '.wav'), path.join(A, id + '.wav')); wa[id] = wb[id]; const rows = ma.lines || ma; const i = rows.findIndex(x => x.id === id), nb = (mb.lines || mb).find(x => x.id === id); if (i >= 0 && nb) rows[i] = nb; }
  fs.writeFileSync(path.join(A, 'words.json'), JSON.stringify(wa)); fs.writeFileSync(path.join(A, 'meta.json'), JSON.stringify(ma, null, 1)); console.log('merged', [...ONLY].join(','), 'into ep05v2');
}
console.log(JSON.stringify(r, null, 1));
