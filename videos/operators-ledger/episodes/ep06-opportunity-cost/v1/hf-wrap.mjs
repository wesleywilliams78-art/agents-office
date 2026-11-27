// HyperFrames check for a Motion Studio composition: wraps the same index.html as a HyperFrames project (a root composition and a
// paused GSAP timeline that calls the page's own render(t)), so `hyperframes check` inspects the picture the video is made from.
//   node hf-wrap.mjs     (after a stills run) → data/motion/projects/ledger06v1hf
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), MS = path.resolve(HERE, '..', '..', '..', '..', '..', 'connectors', 'motion-studio');
const { writeProject } = await import(pathToFileURL(path.join(MS, 'shared.mjs')).href);
const words = JSON.parse(fs.readFileSync(path.resolve(MS, '..', '..', 'data', 'motion', 'narration', 'ep06v1', 'words.json'), 'utf8'));
const src = fs.readFileSync(path.join(HERE, 'index.html'), 'utf8');
// the page's own clock, run here to learn the duration
const clock = src.slice(src.indexOf('const NR=window.NARRATION'), src.indexOf('const WIPE1='));
const END = new Function('window', 'B', 'HB', clock + ';return END;')({ NARRATION: words }, 0.6, 0.3);
const html = src
  .replace('<div id="stage">', `<div id="root" data-composition-id="main" data-start="0" data-duration="${END.toFixed(3)}" data-width="1080" data-height="1350"><div id="stage">`)
  .replace('<div id="capP"></div></div></div>', '<div id="capP"></div></div></div></div>\n<script src="kit/gsap/gsap.min.js"></script>')
  .replace('</script></body></html>', `
window.__timelines=window.__timelines||{};
{const tl=gsap.timeline({paused:true});tl.to({},{duration:${END.toFixed(3)},ease:'none',onUpdate(){if(window.__ok)window.motion.render(tl.time());}});window.__timelines.main=tl;window.motion.ready.then(()=>{window.__ok=true;window.motion.render(tl.time());});}
</script></body></html>`);
const dir = writeProject('ledger06v1hf', html, { narration: 'ep06v1' });
console.log(dir, END);
