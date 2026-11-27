// Episode 05 v3: the story script (Sam's week), Wesley's cloned voice (VoiceStudio) through the Motion Studio narrate(), series ledger-fresh.
// Series rules this run keeps (BRIEF.md, and Wesley's notes on v1 and v2):
//  - the sign-off is the approved take (data/motion/narration/promise-takes/signoff-this-is-the-operators-ledger.wav), never re-voiced:
//    its sentence is answered from that file instead of VoiceStudio (so the engine times its words), and afterwards s9.wav is
//    replaced by a byte-for-byte copy of the file (no trim, no de-plosive pass, no other processing);
//  - the voice is never stretched, pitch-shifted or reshaped: pace comes only from choosing among natural takes;
//  - 0.55 s breath between sentences (series default 0.42), patched in memory for this run; series.json and voice.mjs are untouched.
// Take choice: VoxCPM2 picks a new pace on every take and ignores VoiceStudio's speed setting. Each sentence is voiced until a take lands
// in the band (125 to 155 words a minute; 175 for sentences of four words or fewer, whose measured rate runs high), up to 6 takes
// (8 for the short ones). The kept take is the one in the band nearest 145; if none is, the slowest at or above 125, and it is flagged.
// "P and L" keeps only takes where Whisper hears a joined P-and-L ("P&L" or "P and L"), not a bare "PL".
//   node narrate.mjs            voice every line as ep05v3
//   node narrate.mjs --lines=s2,s5   voice those lines again (as ep05v3fix) and merge them into ep05v3
import { pathToFileURL } from 'node:url'; import path from 'node:path'; import fs from 'node:fs'; import os from 'node:os'; import { spawnSync } from 'node:child_process';
const PAUSE = 0.55, FLOOR = 125, AIM = 145, HI = 155, HI_SHORT = 175;
const rf = fs.readFileSync; fs.readFileSync = (f, ...a) => { const r = rf(f, ...a); return /ledger-fresh[\/]series\.json$/.test(String(f)) ? r.replace('"pause": 0.42', `"pause": ${PAUSE}`) : r; };
const MS = path.resolve(import.meta.dirname, '..', '..', '..', '..', '..', 'connectors', 'motion-studio'), NAR = path.resolve(MS, '..', '..', 'data', 'motion', 'narration');
const SIGNOFF = path.join(NAR, 'promise-takes', 'signoff-this-is-the-operators-ledger.wav'), TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse';
const { FFMPEG } = await import(pathToFileURL(path.join(MS, 'shared.mjs')).href);
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'ep05v3-')); let n = 0; const log = [];
const STORE = path.join(NAR, 'ep05v3-takes'), STIDX = path.join(STORE, 'index.json'); fs.mkdirSync(STORE, { recursive: true });
const ff = args => { const s = spawnSync(FFMPEG, ['-y', '-loglevel', 'error', ...args], { windowsHide: true }); if (s.status !== 0) throw new Error('ffmpeg: ' + String(s.stderr).slice(-200)); };
const voiced = f => { const t = f.replace('.wav', '-trim.wav'); ff(['-i', f, '-af', TRIM, '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s16le', t]); return (fs.statSync(t).size - 44) / 96000; };
const ONLY = new Set((process.argv.find(a => a.startsWith('--lines=')) || '').slice(8).split(',').filter(Boolean)), ID = ONLY.size ? 'ep05v3fix' : 'ep05v3';
// --fresh=s3-3,s8-1: those sentences (line-sentence, from 0) get a new set of seeds and up to 10 takes
const FRESH = new Set((process.argv.find(a => a.startsWith('--fresh=')) || '').slice(8).split(',').filter(Boolean));
const MUST = { 'P and L': /\bP\s*(&|and|n)\s*L\b/i };
const realFetch = globalThis.fetch, ORDER = [];
const transcript = async f => { const fd = new FormData(); fd.append('file', new Blob([fs.readFileSync(f)], { type: 'audio/wav' }), 'take.wav'); fd.append('model', 'Systran/faster-whisper-large-v3'); fd.append('response_format', 'verbose_json'); fd.append('language', 'en');
  const r = await realFetch('http://127.0.0.1:3900/v1/audio/transcriptions', { method: 'POST', body: fd }); return (await r.json()).text || ''; };
globalThis.fetch = async (url, opts) => {
  if (!String(url).endsWith('/v1/audio/speech')) return realFetch(url, opts);
  const key = ORDER[n++], body = JSON.parse(opts.body), text = String(body.input).trim();
  if (key.startsWith('s9-')) { log.push({ key, text, kept: 'approved sign-off take' }); return new Response(fs.readFileSync(SIGNOFF), { status: 200, headers: { 'content-type': 'audio/wav' } }); }
  const words = text.split(/\s+/).length, short = words <= 4, hi = short ? HI_SHORT : HI, fresh = FRESH.has(key), max = fresh ? 16 : short ? 8 : 6, must = Object.entries(MUST).find(([k]) => text.includes(k));
  // the take store: VoxCPM2 gives a new read every call, even on the same seed, so every take is kept (STORE) and the choice is made
  // across all runs of the same sentence text. A sentence with a stored take in the band is not voiced again.
  const idx = fs.existsSync(STIDX) ? JSON.parse(fs.readFileSync(STIDX, 'utf8')) : [], inBand = t => t.heard && t.wpm >= FLOOR && t.wpm <= hi;
  const takes = idx.filter(t => t.text === text && fs.existsSync(t.f)), had = takes.length, run = Date.now();
  for (let k = 0; k < max && !takes.some(inBand); k++) {
    const r = await realFetch(url, { ...opts, body: JSON.stringify({ ...body, seed: (body.seed ?? 7) + (fresh ? 5000 : 2000) + 101 * k + (run % 997) }) });
    if (!r.ok) { if (k === 0 && !takes.length) return r; break; }
    const f = path.join(STORE, `${key}-${run}-t${k}.wav`); fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
    const sec = voiced(f), t = { key, text, f, sec, wpm: Math.round(60 * words / sec), heard: true };
    if (must) { const said = await transcript(f); t.heard = must[1].test(said); t.said = said.trim(); }
    takes.push(t); idx.push(t); fs.writeFileSync(STIDX, JSON.stringify(idx, null, 1));
  }
  if (had) console.log(`· ${key}: ${had} stored take(s) considered`);
  const pool = takes.some(t => t.heard) ? takes.filter(t => t.heard) : takes, band = pool.filter(t => t.wpm >= FLOOR && t.wpm <= hi), ok = pool.filter(t => t.wpm >= FLOOR);
  const pick = band.length ? band.reduce((a, b) => Math.abs(b.wpm - AIM) < Math.abs(a.wpm - AIM) ? b : a) : ok.length ? ok.reduce((a, b) => b.wpm < a.wpm ? b : a) : pool.reduce((a, b) => b.wpm > a.wpm ? b : a);
  log.push({ key, text, words, takes: takes.map(t => t.wpm + (t.heard ? '' : ' (not heard: ' + t.said + ')')), kept: takes.indexOf(pick), wpm: pick.wpm, inBand: band.includes(pick) });
  return new Response(fs.readFileSync(pick.f), { status: 200, headers: { 'content-type': 'audio/wav' } });
};
const { narrate } = await import(pathToFileURL(path.join(MS, 'voice.mjs')).href);
const lines = [
 ['s1', "Meet Sam, an operations manager. At six cafés, Sam's week held. At eleven, it fell apart. So where was the line?"],
 ['s2', "Nobody noticed at first. The café Sam couldn't reach slipped quietly: a late delivery, a short shift. The owner found out a month later. In the P and L."],
 ['s3', "There's a name for this: span of control. How many sites can one manager really run? The answer isn't a magic number. It's a week."],
 ['s4', "Sam's week is forty-five hours. Twelve are gone before the first coffee: reports, payroll, head-office calls. That leaves thirty-three for the sites."],
 ['s5', "A proper visit takes about four hours, drive included. Six sites fit, with nine hours to spare. Eleven sites don't. Sam is eleven hours short before anything has gone wrong."],
 ['s6', "And something always goes wrong. A fridge dies, a manager quits, and one site swallows eight hours. At six sites, Sam absorbs it. At eleven, five sites don't see Sam at all that week."],
 ['s7', "So the limit was never a number of sites. It's the hours left, after the bad week. For Sam, that's six sites, with room for the day that goes wrong."],
 ['s8', "On Athena's road to ten sites, that means a second area manager at site seven. Your question for Monday. How many hours a week does each site really cost your ops manager?"],
 ['s9', "This is the Operator's Ledger."],
].map(([id, text]) => ({ id, text }));
const todo = ONLY.size ? lines.filter(l => ONLY.has(l.id)) : lines;
for (const l of todo) String(l.text).match(/[^.?!]+[.?!]+["”’]?|[^.?!]+$/g).map(s => s.trim()).filter(Boolean).forEach((_, i) => ORDER.push(`${l.id}-${i}`)); // the engine's own split
const r = await narrate({ id: ID, lines: todo, source: 'clone', series: 'ledger-fresh', onStep: s => console.log('·', s) });
// the sign-off: the approved file with only the engine's silence trim (the engine's de-plosive pass is undone by this copy)
if (todo.some(l => l.id === 's9')) { fs.copyFileSync(SIGNOFF, path.join(NAR, ID, 's9.wav')); console.log('s9 = approved sign-off take, byte for byte'); }
fs.writeFileSync(path.join(import.meta.dirname, ONLY.size ? 'takes-fix.json' : 'takes.json'), JSON.stringify(log, null, 1));
fs.rmSync(TMP, { recursive: true, force: true });
if (ONLY.size) { // merge the re-voiced lines into ep05v3: their wavs, word timings and meta rows
  const A = path.join(NAR, 'ep05v3'), B = path.join(NAR, 'ep05v3fix'), wa = JSON.parse(fs.readFileSync(path.join(A, 'words.json'))), wb = JSON.parse(fs.readFileSync(path.join(B, 'words.json')));
  const ma = JSON.parse(fs.readFileSync(path.join(A, 'meta.json'))), mb = JSON.parse(fs.readFileSync(path.join(B, 'meta.json')));
  for (const id of ONLY) { fs.copyFileSync(path.join(B, id + '.wav'), path.join(A, id + '.wav')); wa[id] = wb[id]; const i = ma.lines.findIndex(x => x.id === id), nb = mb.lines.find(x => x.id === id); if (i >= 0 && nb) ma.lines[i] = nb; }
  fs.writeFileSync(path.join(A, 'words.json'), JSON.stringify(wa, null, 1)); fs.writeFileSync(path.join(A, 'meta.json'), JSON.stringify(ma, null, 1)); console.log('merged', [...ONLY].join(','), 'into ep05v3');
}
console.log(JSON.stringify(r, null, 1));
for (const l of log) console.log(l.key, l.kept === 'approved sign-off take' ? l.kept : `${l.wpm} wpm${l.inBand ? '' : ' (OUT OF BAND)'} takes ${l.takes.join(', ')}`);
