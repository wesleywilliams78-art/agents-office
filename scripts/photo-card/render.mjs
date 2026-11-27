// node render.mjs content.json out.png   (content.json: {kicker,title,points:[[head,line]x3],tag,photo})
import { chromium } from 'playwright-core';
import fs from 'node:fs'; import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const [,, src = 'sample.json', out = 'sample.png'] = process.argv;
const d = JSON.parse(fs.readFileSync(path.resolve(src), 'utf8'));
if (d.photo && !/^(file|https?):/.test(d.photo)) d.photo = pathToFileURL(path.resolve(d.photo)).href;
let b; try { b = await chromium.launch({ channel: 'chrome' }); } catch { b = await chromium.launch(); }
const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
await p.goto(pathToFileURL(path.join(dir, 'template.html')).href + '?d=' + encodeURIComponent(JSON.stringify(d)));
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: path.resolve(out) });
await b.close(); console.log('ok', out);
