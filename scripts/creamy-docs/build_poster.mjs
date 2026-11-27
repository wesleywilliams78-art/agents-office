// Founding Timeline poster v2 (A3 portrait, 1123 x 1587 px): a typographic poster led by one big line.
// usage: node build_poster.mjs out.html [SIGNED OFF]
import fs from 'node:fs';

const SIGNED = process.argv[3] === 'SIGNED OFF';
const STATUS = SIGNED ? 'SIGNED OFF v1.0  |  WESLEY WILLIAMS, 24 NOVEMBER 2026' : 'DRAFT v1.0';
const ACC = '#ED1589', SOFT = '#FF7FC4', PLUM = '#4B1F37', INK = '#0A0A0A';

// [year, title, line, highlight]
const rows = [
  ['2010–12', 'THE QUESTION', '“Why don’t we have this in Norway?”'],
  ['2016', 'FIRST CREAMY', 'Grønland, Oslo. Pink walls, black chairs. Open every day.'],
  ['2016/17', 'THE FIRST WINTER', 'Sales almost stopped. His father said: “Hold out. It will turn.”'],
  ['2017', 'THE GOLDEN WAFFLE', 'A better recipe, and the customers came back. Still on the menu.', true],
  ['2017', 'JUST COME HERE', '“I’m at Creamy”: no address needed.'],
  ['2020', 'A SECOND BAR', 'A second Dessert Bar opens in Grønland.'],
  ['2026', 'STRØMMEN', 'Creamy Strømmen opens, built to today’s standard.'],
];

const rowHtml = rows.map(([y, t, l, hi]) => `
  <div class="row${hi ? ' hi' : ''}">
    <div class="yr">${y}</div>
    <div class="dot"></div>
    <div class="cap"><div class="t">${t}</div><div class="l">${l}</div></div>
  </div>`).join('');

const html = `<!doctype html><html><head><meta charset="utf-8"><title>Creamy Founding Timeline Poster</title>
<link href="https://fonts.googleapis.com/css2?family=Cookie&family=Sora:wght@400;600;700&family=Urbanist:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
@page { size: 1123px 1587px; margin: 0 }
* { box-sizing: border-box; margin: 0; padding: 0 }
html, body { background: ${INK}; width: 1123px; height: 1587px }
.root { position: relative; width: 1123px; height: 1587px; overflow: hidden; background: ${INK}; font-family: Urbanist, Calibri, sans-serif; color: #F4EFF2 }
.wave { position: absolute; z-index: 0 }
.wrap { position: relative; z-index: 1; height: 100%; padding: 44px 72px 36px; display: flex; flex-direction: column }
.mast { height: 52px; display: flex; align-items: center; gap: 18px }
.mast .wm { font-family: Cookie, cursive; font-size: 58px; color: ${ACC}; line-height: 1 }
.mast .dv { width: 1px; height: 24px; background: #3A3A3A }
.mast .om { font: 600 12px Sora, sans-serif; letter-spacing: .28em; color: #B9B1B6 }
.kick { margin-top: 70px; font: 700 14px Sora, sans-serif; letter-spacing: .3em; color: ${ACC} }
h1 { margin-top: 14px; font: 800 140px/124px Urbanist, sans-serif; text-transform: uppercase; color: #fff; letter-spacing: -.01em }
h1 span { color: ${ACC}; display: block }
.sub { margin-top: 30px; max-width: 900px; font: 500 24px/32px Urbanist, sans-serif; color: #F4EFF2 }
.sub b { color: ${SOFT}; font-weight: 700 }
.tl { position: relative; margin-top: 40px }
.tl:before { content: ''; position: absolute; left: 306px; top: 20px; bottom: 20px; width: 3px; background: ${ACC} }
.row { position: relative; display: flex; align-items: center; height: 114px }
.yr { width: 280px; text-align: right; font: 800 70px/1 Urbanist, sans-serif; color: #fff; letter-spacing: -.02em }
.dot { position: absolute; left: 296px; top: 47px; width: 22px; height: 22px; border-radius: 50%; background: ${INK}; border: 4px solid ${ACC} }
.cap { margin-left: 62px }
.t { font: 800 30px/32px Urbanist, sans-serif; text-transform: uppercase; color: #fff }
.l { margin-top: 3px; font: 400 19px/26px Urbanist, sans-serif; color: #F4EFF2; max-width: 560px }
.row.hi { background: ${SOFT}; margin: 0 -72px; padding: 0 72px; width: 1123px }
.row.hi .yr, .row.hi .t, .row.hi .l { color: ${INK} }
.row.hi .dot { background: ${INK}; border-color: ${INK}; left: 368px }
.row.hi .yr { width: 280px }
.foot { margin-top: auto; text-align: right; font: 400 11px Sora, sans-serif; letter-spacing: .14em; color: #B9B1B6 }
.line { margin-top: 26px; font: 700 20px/28px Urbanist, sans-serif; color: #fff }
.line span { color: ${ACC} }
</style></head><body><div class="root">
<svg class="wave" style="top:0;right:0" width="560" height="330" viewBox="0 0 560 380" preserveAspectRatio="none" aria-hidden="true">
 <path d="M96 0 C146 86 76 174 208 222 C334 268 328 148 432 182 C492 200 524 262 560 286" stroke="${ACC}" stroke-width="1.5" opacity=".4" fill="none"/>
 <path d="M118 0 C168 78 98 162 218 206 C332 246 328 134 430 166 C488 183 522 246 560 268" stroke="${ACC}" stroke-width="1.5" opacity=".65" fill="none"/>
 <path d="M140 0 C190 70 120 150 230 190 C330 226 330 120 430 150 C490 168 520 230 560 250 L560 0 Z" fill="${PLUM}"/>
 <path d="M230 0 C270 60 210 120 290 150 C370 180 380 100 450 120 C500 134 530 180 560 190 L560 0 Z" fill="${ACC}"/>
 <path d="M330 0 C350 30 320 60 360 80 C410 104 430 50 480 62 C520 72 545 95 560 100 L560 0 Z" fill="${SOFT}"/></svg>
<svg class="wave" style="bottom:0;left:0" width="560" height="100" viewBox="0 0 520 120" preserveAspectRatio="none" aria-hidden="true">
 <path d="M0 28 C60 8 115 50 185 58 C268 70 305 28 388 58 C440 78 490 100 520 108" stroke="${ACC}" stroke-width="1.5" opacity=".6" fill="none"/>
 <path d="M0 120 L0 40 C60 20 110 60 180 70 C260 82 300 40 380 70 C430 90 480 110 520 120 Z" fill="${PLUM}"/>
 <path d="M0 120 L0 78 C60 62 110 96 180 104 C240 110 290 80 360 100 C400 111 450 118 470 120 Z" fill="${ACC}"/></svg>
<div class="wrap">
 <div class="mast"><span class="wm">creamy</span><span class="dv"></span><span class="om">OPERATIONS MANUAL</span></div>
 <div class="kick">THE CREAMY STORY</div>
 <h1>Ask why not.<span>Then build it.</span></h1>
 <div class="sub">How one question in 2010 became three <b>Dessert Bars</b>, built from scratch.</div>
 <div class="tl">${rowHtml}</div>
 <div class="line">There is always room for <span>Dessert.</span></div>
 <div class="foot">FOUNDING TIMELINE  |  CREAMY OPERATIONS MANUAL  |  CHAPTER 1.1  |  ${STATUS}</div>
</div></div></body></html>`;
fs.writeFileSync(process.argv[2], html);
console.log('written', process.argv[2]);
