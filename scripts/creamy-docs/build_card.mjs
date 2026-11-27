// Positioning summary card (A5 portrait, 559 x 794 px). usage: node build_card.mjs out.html [SIGNED OFF]
import fs from 'node:fs';

const SIGNED = process.argv[3] === 'SIGNED OFF';
const FOOT = SIGNED ? 'SIGNED OFF v1.0  |  WESLEY WILLIAMS, 24 NOV 2026' : 'POSITIONING SUMMARY CARD  |  CHAPTER 1.1  |  DRAFT v1.0';
const ACC = '#ED1589', SOFT = '#FF7FC4', PLUM = '#4B1F37', INK = '#0A0A0A';

const html = `<!doctype html><html><head><meta charset="utf-8"><title>Creamy Positioning Summary Card</title>
<link href="https://fonts.googleapis.com/css2?family=Cookie&family=Sora:wght@400;600;700&family=Urbanist:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
@page { size: 559px 794px; margin: 0 }
* { box-sizing: border-box; margin: 0; padding: 0 }
html, body { background: ${INK}; width: 559px; height: 794px }
.root { position: relative; width: 559px; height: 794px; overflow: hidden; background: ${INK}; font-family: Urbanist, Calibri, sans-serif; color: #F4EFF2 }
.wave { position: absolute; z-index: 0 }
.wrap { position: relative; z-index: 1; height: 100%; padding: 24px 30px 18px; display: flex; flex-direction: column }
.mast { height: 34px; display: flex; align-items: center; gap: 10px }
.mast .wm { font-family: Cookie, cursive; font-size: 34px; color: ${ACC}; line-height: 1 }
.mast .dv { width: 1px; height: 14px; background: #3A3A3A }
.mast .om { font: 600 8px Sora, sans-serif; letter-spacing: .28em; color: #B9B1B6 }
.kick { margin-top: 26px; font: 700 9px Sora, sans-serif; letter-spacing: .3em; color: ${ACC} }
h1 { margin-top: 6px; font: 800 46px/46px Urbanist, sans-serif; text-transform: uppercase; color: #fff; letter-spacing: -.01em }
h1 span { color: ${ACC} }
.sub { margin-top: 8px; font: 500 14px/19px Urbanist, sans-serif }
.hero { margin-top: 16px; background: ${SOFT}; color: ${INK}; border-left: 8px solid ${ACC}; padding: 12px 18px 14px }
.lab { font: 700 8px Sora, sans-serif; letter-spacing: .24em; text-transform: uppercase; color: ${ACC} }
.hero .lab { color: ${INK} }
.hero .big { font: 800 58px/56px Urbanist, sans-serif; text-transform: uppercase; margin-top: 4px; letter-spacing: -.01em }
.hero .ln { font: 600 14px/19px Urbanist, sans-serif; margin-top: 4px }
.grid { margin-top: 10px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px }
.tile { background: #141414; border: 1px solid #2E2E2E; border-left: 4px solid ${ACC}; padding: 9px 12px 11px }
.tile .big { font: 800 21px/22px Urbanist, sans-serif; text-transform: uppercase; color: #fff; margin-top: 4px }
.tile .ln { font: 400 12.5px/17px Urbanist, sans-serif; margin-top: 4px }
.tile.wide { grid-column: 1 / 3 }
.say { margin-top: 10px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px }
.say div { padding: 8px 12px 9px; border-top: 2px solid ${ACC} }
.say .n { border-top-color: #3A3A3A }
.say b { display: block; font: 700 8px Sora, sans-serif; letter-spacing: .24em; color: ${ACC}; margin-bottom: 3px }
.say .n b { color: #B9B1B6 }
.say span { font: 700 15px/19px Urbanist, sans-serif; color: #fff }
.cmp { margin-top: 8px; font: 400 11.5px/16px Urbanist, sans-serif; color: #F4EFF2 }
.cmp b { font: 700 8px Sora, sans-serif; letter-spacing: .22em; color: ${SOFT}; margin-right: 6px }
.foot { margin-top: auto; text-align: right; font: 400 7px Sora, sans-serif; letter-spacing: .14em; color: #B9B1B6 }
</style></head><body><div class="root">
<svg class="wave" style="top:0;right:0" width="260" height="153" viewBox="0 0 560 380" preserveAspectRatio="none" aria-hidden="true">
 <path d="M96 0 C146 86 76 174 208 222 C334 268 328 148 432 182 C492 200 524 262 560 286" stroke="${ACC}" stroke-width="3" opacity=".4" fill="none"/>
 <path d="M118 0 C168 78 98 162 218 206 C332 246 328 134 430 166 C488 183 522 246 560 268" stroke="${ACC}" stroke-width="3" opacity=".65" fill="none"/>
 <path d="M140 0 C190 70 120 150 230 190 C330 226 330 120 430 150 C490 168 520 230 560 250 L560 0 Z" fill="${PLUM}"/>
 <path d="M230 0 C270 60 210 120 290 150 C370 180 380 100 450 120 C500 134 530 180 560 190 L560 0 Z" fill="${ACC}"/>
 <path d="M330 0 C350 30 320 60 360 80 C410 104 430 50 480 62 C520 72 545 95 560 100 L560 0 Z" fill="${SOFT}"/></svg>
<svg class="wave" style="bottom:0;left:0" width="260" height="46" viewBox="0 0 520 120" preserveAspectRatio="none" aria-hidden="true">
 <path d="M0 28 C60 8 115 50 185 58 C268 70 305 28 388 58 C440 78 490 100 520 108" stroke="${ACC}" stroke-width="3" opacity=".6" fill="none"/>
 <path d="M0 120 L0 40 C60 20 110 60 180 70 C260 82 300 40 380 70 C430 90 480 110 520 120 Z" fill="${PLUM}"/>
 <path d="M0 120 L0 78 C60 62 110 96 180 104 C240 110 290 80 360 100 C400 111 450 118 470 120 Z" fill="${ACC}"/></svg>
<div class="wrap">
 <div class="mast"><span class="wm">creamy</span><span class="dv"></span><span class="om">OPERATIONS MANUAL</span></div>
 <div class="kick">POSITIONING</div>
 <h1>What Creamy <span>is</span></h1>
 <div class="sub">Six things every team member can say in one breath.</div>
 <div class="hero"><div class="lab">1  Category</div><div class="big">Dessert Bar</div><div class="ln">A sit-down destination where dessert is the main event.</div></div>
 <div class="grid">
  <div class="tile"><div class="lab">2  Market position</div><div class="big">Norway’s only multi-location dessert brand</div></div>
  <div class="tile"><div class="lab">3  Experience</div><div class="big">A treat in everyday life</div><div class="ln">A modern, high-quality dessert destination.</div></div>
  <div class="tile"><div class="lab">4  Price</div><div class="big">Premium</div><div class="ln">No price war. Promotions never above 20%, except at openings.</div></div>
  <div class="tile"><div class="lab">5  Stance</div><div class="big">First mover</div><div class="ln">Category leader. Originality over imitation.</div></div>
  <div class="tile wide"><div class="lab">6  Product</div><div class="big">Global inspiration, Norwegian execution</div><div class="ln">Never a copy of anyone.</div></div>
 </div>
 <div class="say"><div><b>WE SAY</b><span>Dessert Bar.</span></div><div class="n"><b>WE NEVER SAY</b><span>Café. Bakery. Restaurant.</span></div></div>
 <div class="cmp"><b>IF SOMEONE COMPARES US</b>“There are dessert brands in other countries, but Creamy is a Norwegian-built concept; we’ve developed our own menu and identity from the ground up.”</div>
 <div class="foot">${FOOT}</div>
</div></div></body></html>`;
fs.writeFileSync(process.argv[2], html);
console.log('written', process.argv[2]);
