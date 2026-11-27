// Values in action reference card by role (A4 portrait, 794 x 1123 px). usage: node build_actions_card.mjs out.html [SIGNED OFF]
import fs from 'node:fs';
const SIGNED = process.argv[3] === 'SIGNED OFF';
const FOOT = SIGNED ? 'SIGNED OFF v1.0 | WESLEY WILLIAMS, 24 NOV 2026' : 'VALUES IN ACTION CARD | CHAPTER 1.2 | DRAFT v1.0';
const ACC = '#ED1589', SOFT = '#FF7FC4', PLUM = '#4B1F37', INK = '#0A0A0A';
const VAL = [['1', 'QUALITY', ACC, '#fff'], ['2', 'PORTIONS', SOFT, INK], ['3', 'HAPPINESS', PLUM, '#fff'], ['4', 'NEVER GIVE UP', '#2A2A2A', '#fff']];
const ROLES = [
 ['Team Member', 'Every shift', [
  'Check every dessert against the spec before it leaves the kitchen. Remake if it fails. Flag anything that looks or smells wrong.',
  'Follow the spec exactly. Low on stock? Tell the Shift Leader. Never shrink a portion quietly.',
  'Greet warmly. Acknowledge celebrations. Keep tables, music and the serving area at standard.',
  'Keep going on hard shifts. Communicate. Ask for help.']],
 ['Shift Leader', 'Every service', [
  'Walk the pass at least once a service. Step in the moment standards slip. Never tell anyone to serve a flagged product.',
  'Spot-check portions every shift. Weigh-check against the recipe book weekly.',
  'Watch the atmosphere as part of running the shift. Share standout guest moments in briefings.',
  'Recognise effort and progress on every shift.']],
 ['Operations Manager', 'Every week', [
  'Review remakes and complaints as quality data, not blame.',
  'Investigate food cost in order: portion drift, waste, purchasing, pricing.',
  'Make warmth part of daily management. Coach it promptly where it slips.',
  'Lead with encouragement. Recognise something done well every shift. Frame setbacks as problems to solve.']],
 ['Franchise Owner / Operator', 'Every month', [
  'Invest in equipment, ingredients and training. Review HARLYY feedback monthly.',
  'Treat portions as a brand commitment, never a local variable.',
  'Invest in the environment, fair rotas and recognition.',
  'Make it safe to escalate bad news, and act on it.']],
];
const panels = ROLES.map(([r, when, rows]) => `<div class="panel"><div class="role"><div class="rn">${r}</div><div class="rw">${when.toUpperCase()}</div></div><div class="rows">${rows.map((t, i) => `<div class="row"><span class="chip" style="background:${VAL[i][2]};color:${VAL[i][3]}">${VAL[i][0]}</span><span class="vn">${VAL[i][1]}</span><span class="tx">${t}</span></div>`).join('')}</div></div>`).join('');
const html = `<!doctype html><html><head><meta charset="utf-8"><title>Creamy Values in Action Card</title>
<link href="https://fonts.googleapis.com/css2?family=Cookie&family=Sora:wght@400;600;700&family=Urbanist:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
@page { size: 794px 1123px; margin: 0 }
* { box-sizing: border-box; margin: 0; padding: 0 }
html, body { background: ${INK}; width: 794px; height: 1123px }
.root { width: 794px; height: 1123px; overflow: hidden; background: ${INK}; font-family: Urbanist, Calibri, sans-serif; color: #F4EFF2; display: flex; flex-direction: column; padding: 28px 34px 16px }
.mast { display: flex; align-items: center; gap: 10px; height: 36px }
.wm { font-family: Cookie, cursive; font-size: 36px; color: ${ACC}; line-height: 1 }
.dv { width: 1px; height: 14px; background: #3A3A3A }
.om { font: 600 8px Sora, sans-serif; letter-spacing: .28em; color: #B9B1B6 }
.kick { margin-top: 14px; font: 700 9px Sora, sans-serif; letter-spacing: .3em; color: ${ACC} }
h1 { margin-top: 4px; font: 800 44px/44px Urbanist, sans-serif; text-transform: uppercase; color: #fff; letter-spacing: -.01em }
h1 span { color: ${ACC} }
.sub { margin-top: 6px; font: 500 14px/19px Urbanist, sans-serif; color: #D9D2D7 }
.panels { margin-top: 14px; flex: 1; display: flex; flex-direction: column; gap: 9px }
.panel { flex: 1; display: flex; border: 1px solid #2E2E2E; background: #121212 }
.role { width: 168px; background: ${ACC}; color: #fff; padding: 12px 14px; display: flex; flex-direction: column; justify-content: center }
.panel:nth-child(even) .role { background: ${PLUM} }
.rn { font: 800 21px/22px Urbanist, sans-serif; text-transform: uppercase }
.rw { margin-top: 6px; font: 700 8px Sora, sans-serif; letter-spacing: .22em; opacity: .85 }
.rows { flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; padding: 4px 14px }
.row { display: flex; align-items: center; gap: 10px }
.chip { width: 20px; height: 20px; flex: none; display: flex; align-items: center; justify-content: center; font: 800 12px Urbanist, sans-serif }
.vn { width: 82px; flex: none; font: 700 8px Sora, sans-serif; letter-spacing: .12em; color: ${SOFT} }
.tx { font: 500 12.5px/16px Urbanist, sans-serif; color: #fff }
.rules { margin-top: 9px; display: grid; grid-template-columns: 1fr 1fr; gap: 9px }
.rl { background: ${SOFT}; color: ${INK}; border-left: 8px solid ${ACC}; padding: 9px 14px 10px }
.rl b { display: block; font: 700 8px Sora, sans-serif; letter-spacing: .22em }
.rl span { display: block; margin-top: 3px; font: 700 13px/17px Urbanist, sans-serif }
.pull { margin-top: 9px; text-align: center; font: 800 14px Urbanist, sans-serif; text-transform: uppercase; letter-spacing: .04em; color: #fff }
.pull i { font-style: normal; color: ${ACC} }
.foot { margin-top: 8px; text-align: right; font: 400 7px Sora, sans-serif; letter-spacing: .14em; color: #B9B1B6 }
</style></head><body><div class="root">
<div class="mast"><span class="wm">creamy</span><span class="dv"></span><span class="om">OPERATIONS MANUAL</span></div>
<div class="kick">VALUES IN ACTION</div><h1>What it looks like <span>by role</span></h1>
<div class="sub">The four values, in order, as behaviour you can see on shift.</div>
<div class="panels">${panels}</div>
<div class="rules"><div class="rl"><b>THE REMAKE RULE</b><span>Guest says it is not right? Remake it at once, no debate. Tell the Shift Leader. Log it.</span></div><div class="rl"><b>THE MISTAKE RULE</b><span>Tell your Shift Leader as soon as you notice. You are thanked, and you fix it together.</span></div></div>
<div class="pull">Where values pull apart, <i>quality comes first.</i></div>
<div class="foot">${FOOT}</div>
</div></body></html>`;
fs.writeFileSync(process.argv[2], html);
console.log('written', process.argv[2]);
