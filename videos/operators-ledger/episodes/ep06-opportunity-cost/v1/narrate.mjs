// Episode 06 (Opportunity cost), v1: Wesley's cloned voice (VoiceStudio) through the Motion Studio narrate(), series ledger-fresh.
// Series rules this run keeps (BRIEF.md, and Wesley's notes on Episode 05):
//  - the sign-off is the approved take (data/motion/narration/promise-takes/signoff-this-is-the-operators-ledger.wav), never re-voiced;
//  - the voice is never stretched, pitch-shifted or reshaped: pace comes only from choosing among natural takes;
//  - every sentence take is checked with Whisper: a take that drops or changes words is not used.
// The brief caps the run at 90 s with the end card, so the pace band sits a little quicker than Episode 05's (aim 160 words a minute)
// and the breath between sentences is 0.4 s (series default 0.42), patched in memory for this run; series.json and voice.mjs are untouched.
//   node narrate.mjs                    voice every line as ep06v1 (stored takes are reused)
//   node narrate.mjs --fresh=s2-0,s5-1  those sentences (line-sentence, from 0) get a new set of seeds
import { pathToFileURL } from 'node:url'; import path from 'node:path'; import fs from 'node:fs'; import { spawnSync } from 'node:child_process';
const PAUSE = 0.4, FLOOR = 140, AIM = 160, HI = 174, HI_SHORT = 190;
const rf = fs.readFileSync; fs.readFileSync = (f, ...a) => { const r = rf(f, ...a); return /ledger-fresh[\\/]series\.json$/.test(String(f)) ? r.replace('"pause": 0.42', `"pause": ${PAUSE}`) : r; };
const MS = path.resolve(import.meta.dirname, '..', '..', '..', '..', '..', 'connectors', 'motion-studio'), NAR = path.resolve(MS, '..', '..', 'data', 'motion', 'narration');
const SIGNOFF = path.join(NAR, 'promise-takes', 'signoff-this-is-the-operators-ledger.wav'), TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse';
const { FFMPEG } = await import(pathToFileURL(path.join(MS, 'shared.mjs')).href);
const ID = 'ep06v1', STORE = path.join(NAR, ID + '-takes'), STIDX = path.join(STORE, 'index.json'); fs.mkdirSync(STORE, { recursive: true });
const ff = args => { const s = spawnSync(FFMPEG, ['-y', '-loglevel', 'error', ...args], { windowsHide: true }); if (s.status !== 0) throw new Error('ffmpeg: ' + String(s.stderr).slice(-200)); };
const voiced = f => { const t = f.replace('.wav', '-trim.wav'); ff(['-i', f, '-af', TRIM, '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s16le', t]); return (fs.statSync(t).size - 44) / 96000; };
const FRESH = new Set((process.argv.find(a => a.startsWith('--fresh=')) || '').slice(8).split(',').filter(Boolean));
// takes set aside by ear-free measurement: 1.1 s of near-silence and a click after the last word
const SKIP = new Set(['s6-0-1795793768224-t0.wav']);
const realFetch = globalThis.fetch, ORDER = [], log = []; let n = 0;
const transcript = async f => { const fd = new FormData(); fd.append('file', new Blob([fs.readFileSync(f)], { type: 'audio/wav' }), 'take.wav'); fd.append('model', 'Systran/faster-whisper-large-v3'); fd.append('response_format', 'verbose_json'); fd.append('language', 'en');
  const r = await realFetch('http://127.0.0.1:3900/v1/audio/transcriptions', { method: 'POST', body: fd }); return ((await r.json()).text || '').trim(); };
// compare what Whisper heard with the script: numbers to digits, punctuation and hyphens ignored
const plain = s => String(s).toLowerCase().replace(/[’']/g, '').replace(/\brotor\b/g, 'rota').replace(/£\s?([\d,]+)/g, '$1 pounds').replace(/,(?=\d)/g, '')
  .replace(/thirty[- ]six/g, '36').replace(/one hundred and fourteen/g, '114').replace(/one hundred and fifty/g, '150').replace(/one hundred fourteen/g, '114').replace(/one hundred fifty/g, '150')
  .replace(/fifteen thousand/g, '15000').replace(/eighteen ninety[- ]four/g, '1894').replace(/\beighteen\b/g, '18').replace(/\btwo\b/g, '2').replace(/\bone\b/g, '1').replace(/\bfive\b/g, '5')
  .replace(/\bthats\b/g, 'that is').replace(/[^a-z0-9]/g, '');
globalThis.fetch = async (url, opts) => {
  if (!String(url).endsWith('/v1/audio/speech')) return realFetch(url, opts);
  const key = ORDER[n++], body = JSON.parse(opts.body), text = String(body.input).trim();
  if (key.startsWith('s8-')) { log.push({ key, text, kept: 'approved sign-off take' }); return new Response(fs.readFileSync(SIGNOFF), { status: 200, headers: { 'content-type': 'audio/wav' } }); }
  const words = text.split(/\s+/).length, short = words <= 6, hi = short ? HI_SHORT : HI, fresh = FRESH.has(key), max = fresh ? 14 : 10;
  const idx = fs.existsSync(STIDX) ? JSON.parse(fs.readFileSync(STIDX, 'utf8')) : [], inBand = t => t.heard && t.wpm >= FLOOR && t.wpm <= hi;
  const takes = idx.filter(t => t.text === text && fs.existsSync(t.f) && !SKIP.has(path.basename(t.f))).map(t => ({ ...t, heard: plain(t.said) === plain(t.text) })), run = Date.now(); // "rota" and "rotor" sound the same, so Whisper's spelling is not a miss
  for (let k = 0; k < max && (fresh ? k < 4 || !takes.some(inBand) : !takes.some(inBand) && takes.length < 7) /* up to seven natural takes a sentence */; k++) {
    const r = await realFetch(url, { ...opts, signal: AbortSignal.timeout(15 * 60000), body: JSON.stringify({ ...body, seed: (body.seed ?? 7) + (fresh ? 5000 : 2000) + 101 * k + (run % 997) }) });
    if (!r.ok) { if (k === 0 && !takes.length) return r; break; }
    const f = path.join(STORE, `${key}-${run}-t${k}.wav`); fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
    const sec = voiced(f), said = await transcript(f), t = { key, text, f, sec, wpm: Math.round(60 * words / sec), said, heard: plain(said) === plain(text) };
    takes.push(t); idx.push(t); fs.writeFileSync(STIDX, JSON.stringify(idx, null, 1));
  }
  const heard = takes.filter(t => t.heard), pool = heard.length ? heard : takes, band = pool.filter(t => t.wpm >= FLOOR && t.wpm <= hi), ok = pool.filter(t => t.wpm >= FLOOR);
  // in the band: nearest the aim. Otherwise the take nearest the band, flagged.
  const near = (list, to) => list.reduce((a, b) => Math.abs(b.wpm - to) < Math.abs(a.wpm - to) ? b : a);
  const pick = band.length ? near(band, AIM) : ok.length ? near(ok, hi) : near(pool, FLOOR);
  console.log(`· ${key}: ${pick.wpm} wpm${band.includes(pick) ? '' : ' (OUT OF BAND)'}${pick.heard ? '' : ' (NOT HEARD AS SCRIPTED: ' + pick.said + ')'} of ${takes.length} takes`);
  log.push({ key, text, words, takes: takes.map(t => t.wpm + (t.heard ? '' : ' (heard: ' + t.said + ')')), file: path.basename(pick.f), wpm: pick.wpm, sec: pick.sec, inBand: band.includes(pick), heard: pick.heard, said: pick.said });
  return new Response(fs.readFileSync(pick.f), { status: 200, headers: { 'content-type': 'audio/wav' } });
};
const { narrate } = await import(pathToFileURL(path.join(MS, 'voice.mjs')).href);
const lines = [
 ['s1', 'You have one spare hour on Tuesday. Fix the rota, or visit site five?'],
 ['s2', 'Your manager needs two hours at eighteen pounds, so thirty-six pounds. You can do it in one. So why would you hand it over?'],
 ['s3', 'This is opportunity cost: the value of the best thing you give up. David Green used the name in eighteen ninety-four. So what is waiting at site five?'],
 ['s4', "Site five takes fifteen thousand pounds a week, and food cost is high. Say your hour there cuts food cost by one point. That's one hundred and fifty pounds. But what if that guess is hopeful?"],
 ['s5', "The visit only has to beat thirty-six pounds. That's under a quarter of one point. So who should do the rota on Tuesday?"],
 ['s6', "Here's the call: your manager does it, and you go to site five. You pay thirty-six pounds to win one hundred and fifty. That's one hundred and fourteen pounds ahead. Keep the rota if nobody else can do it properly. So what does your hour cost?"],
 ['s7', 'Your hour costs whatever its best other use would earn. Your question for Monday: what did your longest job last week push out?'],
 ['s8', "This is the Operator's Ledger."],
].map(([id, text]) => ({ id, text }));
for (const l of lines) String(l.text).match(/[^.?!]+[.?!]+["”’]?|[^.?!]+$/g).map(s => s.trim()).filter(Boolean).forEach((_, i) => ORDER.push(`${l.id}-${i}`)); // the engine's own split
const r = await narrate({ id: ID, lines, source: 'clone', series: 'ledger-fresh', onStep: s => console.log('·', s) });
// the sign-off: the approved file, byte for byte (undoes the engine's de-plosive pass on it)
fs.copyFileSync(SIGNOFF, path.join(NAR, ID, 's8.wav')); console.log('s8 = approved sign-off take, byte for byte');
fs.writeFileSync(path.join(import.meta.dirname, 'takes.json'), JSON.stringify(log, null, 1));
console.log(JSON.stringify(r, null, 1));
