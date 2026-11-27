// Non-negotiables summary card, back-of-house display (A4 portrait, 794 x 1123 px). usage: node build_nonneg_card.mjs out.html [SIGNED OFF]
import fs from 'node:fs';
const SIGNED = process.argv[3] === 'SIGNED OFF';
const FOOT = SIGNED ? 'SIGNED OFF v1.0 | WESLEY WILLIAMS, 24 NOV 2026' : 'NON-NEGOTIABLES CARD | CHAPTER 1.4 | DRAFT v1.0';
const ACC = '#ED1589', SOFT = '#FF7FC4', PLUM = '#4B1F37', INK = '#0A0A0A';
const G = [
 ['1', 'PRODUCT INTEGRITY', ACC, '#fff', [
  ['a', 'Approved products only. No test or local specials.'],
  ['b', 'Never a cheaper or lower-quality ingredient than Head Office specifies.'],
  ['c', 'Follow the recipe book exactly.'],
  ['d', 'Serve standard met, or remake.'],
  ['e', 'Portions exact: never reduced, never topped up.']]],
 ['2', 'FOOD SAFETY', SOFT, INK, [
  ['f', 'Mattilsynet smiley at every inspection.'],
  ['g', 'Everything labelled and in date. Never relabel.'],
  ['h', 'All four daily checklists complete. A missing one is a breach.']]],
 ['3', 'EMPLOYMENT', PLUM, '#fff', [
  ['i', 'Everyone on shift is logged in on Planday and has a signed contract. No contract, no work.']]],
 ['4', 'OPENING HOURS', '#2A2A2A', '#fff', [
  ['j', 'Open and close at the agreed hours. Late? Tell Head Office at once.']]],
 ['5', 'BRAND AND PREMISES', ACC, '#fff', [
  ['k', 'No change to colours, signage, décor or layout without written Head Office approval.'],
  ['l', 'Approved uniform, unaltered.'],
  ['m', 'No price wars. Promotions never above 20%, except approved opening offers.']]],
 ['6', 'EQUIPMENT', SOFT, INK, [
  ['n', 'Working before opening and all through service. Report faults at once.']]],
];
const blocks = G.map(([n, t, bg, fg, items]) => `<div class="g" style="background:${bg};color:${fg};flex:${items.length + 1.4}"><div class="gt"><span class="gn">${n}</span>${t}</div>${items.map(([l, x]) => `<div class="it"><span class="l">${l}</span><span class="x">${x}</span></div>`).join('')}</div>`).join('');
const html = `<!doctype html><html><head><meta charset="utf-8"><title>Creamy Non-negotiables Card</title>
<link href="https://fonts.googleapis.com/css2?family=Cookie&family=Sora:wght@400;600;700&family=Urbanist:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
@page { size: 794px 1123px; margin: 0 }
* { box-sizing: border-box; margin: 0; padding: 0 }
html, body { background: ${INK}; width: 794px; height: 1123px }
.root { width: 794px; height: 1123px; overflow: hidden; background: ${INK}; font-family: Urbanist, Calibri, sans-serif; color: #F4EFF2; display: flex; flex-direction: column }
.head { padding: 34px 44px 18px }
.mast { display: flex; align-items: center; gap: 12px }
.wm { font-family: Cookie, cursive; font-size: 40px; color: ${ACC}; line-height: 1 }
.dv { width: 1px; height: 16px; background: #3A3A3A }
.om { font: 600 9px Sora, sans-serif; letter-spacing: .28em; color: #B9B1B6 }
.kick { margin-top: 16px; font: 700 11px Sora, sans-serif; letter-spacing: .3em; color: ${ACC} }
h1 { margin-top: 4px; font: 800 62px/60px Urbanist, sans-serif; text-transform: uppercase; color: #fff; letter-spacing: -.01em }
h1 span { color: ${ACC} }
.sub { margin-top: 8px; font: 600 15px/20px Urbanist, sans-serif; color: #D9D2D6 }
.grid { flex: 1; display: flex; flex-direction: column; min-height: 0 }
.g { display: flex; flex-direction: column; justify-content: center; padding: 6px 44px; gap: 4px }
.gt { font: 800 21px/22px Urbanist, sans-serif; letter-spacing: .02em; display: flex; align-items: center; gap: 12px }
.gn { font: 800 21px Urbanist, sans-serif; border: 2px solid currentColor; border-radius: 50%; width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center }
.it { display: flex; gap: 12px; align-items: baseline; font: 600 16.5px/21px Urbanist, sans-serif }
.l { font: 800 13px Sora, sans-serif; width: 18px; opacity: .85; }
.rule { padding: 12px 44px 6px; font: 700 15px/20px Urbanist, sans-serif; color: #fff }
.rule b { font: 700 9px Sora, sans-serif; letter-spacing: .24em; color: ${SOFT}; margin-right: 8px }
.foot { padding: 0 44px 16px; text-align: right; font: 400 8px Sora, sans-serif; letter-spacing: .14em; color: #B9B1B6 }
</style></head><body><div class="root">
<div class="head"><div class="mast"><span class="wm">creamy</span><span class="dv"></span><span class="om">OPERATIONS MANUAL</span></div>
<div class="kick">EVERY VISIT. EVERY AUDIT.</div><h1>14 non-negotiables. <span>No exceptions.</span></h1>
<div class="sub">No local interpretation and no acceptable reason. Compliance is yes or no.</div></div>
<div class="grid">${blocks}</div>
<div class="rule"><b>A BREACH</b>Is a serious compliance failure. Corrective action, straight away.</div>
<div class="foot">${FOOT}</div>
</div></body></html>`;
fs.writeFileSync(process.argv[2], html);
console.log('written', process.argv[2]);
