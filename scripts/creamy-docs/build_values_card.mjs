// Core values card (A5 portrait, 559 x 794 px). usage: node build_values_card.mjs out.html [SIGNED OFF]
import fs from 'node:fs';
const SIGNED = process.argv[3] === 'SIGNED OFF';
const FOOT = SIGNED ? 'SIGNED OFF v1.0 | WESLEY WILLIAMS, 24 NOV 2026' : 'CORE VALUES CARD | CHAPTER 1.2 | DRAFT v1.0';
const ACC = '#ED1589', SOFT = '#FF7FC4', PLUM = '#4B1F37', INK = '#0A0A0A';
const V = [
 ['1', 'Quality Always First', 'We will win when the quality of the product is high.', ACC, '#fff'],
 ['2', 'Generous Portions', 'People appreciate being filled up with their favourite dessert.', SOFT, INK],
 ['3', 'Create Happiness', 'We make the extra-special choice feel right.', PLUM, '#fff'],
 ['4', 'Never Give Up', 'Everything has a solution.', '#1B1B1B', '#fff'],
];
const bands = V.map(([n, t, l, bg, fg]) => `<div class="band" style="background:${bg};color:${fg}"><span class="num">${n}</span><div class="txt"><div class="t">${t}</div><div class="l">${l}</div></div></div>`).join('');
const html = `<!doctype html><html><head><meta charset="utf-8"><title>Creamy Core Values Card</title>
<link href="https://fonts.googleapis.com/css2?family=Cookie&family=Sora:wght@400;600;700&family=Urbanist:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
@page { size: 559px 794px; margin: 0 }
* { box-sizing: border-box; margin: 0; padding: 0 }
html, body { background: ${INK}; width: 559px; height: 794px }
.root { position: relative; width: 559px; height: 794px; overflow: hidden; background: ${INK}; font-family: Urbanist, Calibri, sans-serif; color: #F4EFF2; display: flex; flex-direction: column }
.head { padding: 24px 30px 14px }
.mast { display: flex; align-items: center; gap: 10px; height: 34px }
.wm { font-family: Cookie, cursive; font-size: 34px; color: ${ACC}; line-height: 1 }
.dv { width: 1px; height: 14px; background: #3A3A3A }
.om { font: 600 8px Sora, sans-serif; letter-spacing: .28em; color: #B9B1B6 }
.kick { margin-top: 14px; font: 700 9px Sora, sans-serif; letter-spacing: .3em; color: ${ACC} }
h1 { margin-top: 4px; font: 800 44px/44px Urbanist, sans-serif; text-transform: uppercase; color: #fff; letter-spacing: -.01em }
h1 span { color: ${ACC} }
.band { flex: 1; display: flex; align-items: center; gap: 20px; padding: 0 30px }
.num { font: 800 92px/1 Urbanist, sans-serif; width: 56px; text-align: center; opacity: .95 }
.t { font: 800 29px/30px Urbanist, sans-serif; text-transform: uppercase; letter-spacing: -.005em }
.l { margin-top: 6px; font: 600 15px/20px Urbanist, sans-serif }
.rule { padding: 12px 30px 8px; font: 700 12.5px/17px Urbanist, sans-serif; color: #fff }
.rule b { font: 700 8px Sora, sans-serif; letter-spacing: .24em; color: ${SOFT}; margin-right: 6px }
.foot { padding: 0 30px 14px; text-align: right; font: 400 7px Sora, sans-serif; letter-spacing: .14em; color: #B9B1B6 }
</style></head><body><div class="root">
<div class="head"><div class="mast"><span class="wm">creamy</span><span class="dv"></span><span class="om">OPERATIONS MANUAL</span></div>
<div class="kick">OUR VALUES, IN ORDER</div><h1>Four values. <span>One way.</span></h1></div>
${bands}
<div class="rule"><b>WHEN THEY PULL APART</b>Quality comes first. A waiting customer never justifies a below-standard product.</div>
<div class="foot">${FOOT}</div>
</div></body></html>`;
fs.writeFileSync(process.argv[2], html);
console.log('written', process.argv[2]);
