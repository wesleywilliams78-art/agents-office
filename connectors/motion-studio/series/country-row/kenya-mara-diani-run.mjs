// Render "Maasai Mara or Diani?" (Kenya, Issue 04) with the Motion Studio engine.
// node kenya-mara-diani-run.mjs <stills|draft|final> [extra seconds...]
// Frames: output/library/video/kenya-mara-diani/frames/{lion,zebra,diani}/f_0001.jpg … (30 fps, graded 1080×1920).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), MS = path.resolve(HERE, '..', '..'), ROOT = path.resolve(MS, '..', '..');
const load = f => import(pathToFileURL(f).href);
const { writeProject, projectDir, OUT } = await load(path.join(MS, 'shared.mjs'));
const { render } = await load(path.join(MS, 'engine.mjs'));
const { reportPalette } = await load(path.join(ROOT, 'connectors', 'franchise-report', 'palette.mjs'));
const [mode = 'stills', ...at] = process.argv.slice(2);
const pal = reportPalette('04-kenya'); if (pal.error) throw new Error(pal.error);
const frames = path.join(ROOT, 'output', 'library', 'video', 'kenya-mara-diani', 'frames');
const shots = ['lion', 'zebra', 'diani'].map(dir => ({ dir, n: fs.readdirSync(path.join(frames, dir)).filter(f => f.endsWith('.jpg')).length }));
const reel = { root: pathToFileURL(frames).href, shots, ground: pal.colour, groundType: pal.accent.front };
const html = fs.readFileSync(path.join(HERE, 'kenya-mara-diani.html'), 'utf8').replace('__REEL__', JSON.stringify(reel));
const id = 'kenyamaradiani' + mode;
writeProject(id, html);
const r = await render({ dir: projectDir(id), out: path.join(OUT, id), mode, at: at.map(Number), series: 'country-row', onStep: s => console.log('·', s) });
console.log(JSON.stringify({ file: r.file, stills: r.stills, errors: r.errors, warnings: r.warnings, checks: r.checks, dead: r.dead, offBeatCuts: r.offBeatCuts, hardColourCuts: r.hardColourCuts, sheets: r.sheets, seconds: r.seconds }, null, 1));
