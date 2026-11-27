// Weekly daily-operating checklists TEMPLATE (Chapter 5.1 / 1.4), printable white, landscape: one sheet per checklist, seven days on each.
// usage: node build_weeklychecklists.js out.docx [SIGNED OFF]
const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType, PageOrientation, SectionType } = require('docx');
const L = require('./sop_lib_light.js');
const { C, W, FONT } = L;
const SIGNED = process.argv[3] === 'SIGNED OFF';
const STATUS = SIGNED ? 'SIGNED OFF v2.0' : 'DRAFT v2.0';
const LW = 14570;
const margin = { top: 1100, bottom: 900, left: 1134, right: 1134, header: 500, footer: 460 };
const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const line = { style: BorderStyle.SINGLE, size: 4, color: C.HAIR };
const box = { top: line, bottom: line, left: line, right: line };
const blank = (n, k) => Array.from({ length: n }, () => Array(k).fill(''));

const run = (text, o = {}) => new TextRun({ text, font: FONT, size: o.size || 17, bold: o.bold, color: o.color || C.TEXT, characterSpacing: o.spacing || 0 });
const cellOf = (runs, width, o = {}) => new TableCell({
  width: { size: width, type: WidthType.DXA }, columnSpan: o.span, borders: box, verticalAlign: 'center',
  margins: { top: o.pad || 50, bottom: o.pad || 50, left: 80, right: 80 },
  shading: o.fill ? { type: ShadingType.CLEAR, color: 'auto', fill: o.fill } : undefined,
  children: [new Paragraph({ spacing: { after: 0 }, alignment: o.center ? 'center' : undefined, children: runs })],
});
const head = (t, w, o = {}) => cellOf([run(t, { size: 15, bold: true, color: C.PINK, spacing: 20 })], w, { fill: C.PANEL, center: true, ...o });
const taskCell = (n, lead, rest, w) => cellOf([run(n + '  ', { bold: true, color: C.PINK }), run(lead + (rest ? '. ' : ''), { bold: true }), run(rest || '')], w);
const row = (cells, min = 380) => new TableRow({ cantSplit: true, height: { value: min, rule: 'atLeast' }, children: cells });

// task list grid: Task | 7 days
function taskGrid(tasks, signLabel, firstW = 6370, min = 380) {
  const dw = Math.floor((LW - firstW) / 7), fw = LW - dw * 7;
  const widths = [fw, ...Array(7).fill(dw)];
  const rows = [row([head('TASK', fw, { center: false }), ...DAYS.map(d => head(d, dw))], 300),
    ...tasks.map(([lead, rest], i) => row([taskCell(i + 1, lead, rest, fw), ...DAYS.map(() => cellOf([run('')], dw))], min)),
    row([cellOf([run(signLabel, { bold: true, color: C.PINK })], fw, { fill: C.PANEL }), ...DAYS.map(() => cellOf([run('')], dw, { fill: C.PANEL }))], 520)];
  return new Table({ width: { size: LW, type: WidthType.DXA }, columnWidths: widths, rows });
}
// food safety grid: Check | 7 days x (open, mid, close)
function safetyGrid(checks) {
  const sub = 520, fw = LW - sub * 21;
  const widths = [fw, ...Array(21).fill(sub)];
  const rows = [
    row([head('CHECK', fw, { center: false }), ...DAYS.map(d => head(d, sub * 3, { span: 3 }))], 300),
    row([head('', fw), ...DAYS.flatMap(() => ['O', 'M', 'C'].map(s => head(s, sub)))], 260),
    ...checks.map(([lead, rest], i) => row([taskCell(i + 1, lead, rest, fw), ...Array(21).fill(0).map(() => cellOf([run('')], sub))], 360)),
    row([cellOf([run('Signed (initials)', { bold: true, color: C.PINK })], fw, { fill: C.PANEL }), ...Array(21).fill(0).map(() => cellOf([run('')], sub, { fill: C.PANEL }))], 520),
  ];
  return new Table({ width: { size: LW, type: WidthType.DXA }, columnWidths: widths, rows });
}
// round log: Round | 7 days of time / initials
function roundLog(n) {
  const fw = 1500, dw = Math.floor((LW - fw) / 7), lw = LW - dw * 7;
  const widths = [lw, ...Array(7).fill(dw)];
  return new Table({ width: { size: LW, type: WidthType.DXA }, columnWidths: widths, rows: [
    row([head('ROUND', lw, { center: false }), ...DAYS.map(d => head(d + '  (TIME / INITIALS)', dw))], 300),
    ...Array.from({ length: n }, (_, i) => row([cellOf([run('Round ' + (i + 1), { bold: true })], lw), ...DAYS.map(() => cellOf([run('')], dw))], 400)),
  ] });
}
const unitBar = () => L.dataTable(['Unit', 'Week commencing', 'Signed = done'], [5000, 3000, LW - 8000], [['', '', '']], 70);
const sheet = (title, sub, kids) => [...L.titleBlock({ title: [title] }, 38, sub).slice(0, 2), unitBar(), L.gap(80), ...kids];
const note = (t) => new Paragraph({ spacing: { before: 100, after: 0 }, children: [run(t, { size: 16, color: C.MUTED })] });

const opening = [
  ['Secure entry', 'Check the exterior for damage or break-in. If anything looks wrong, do NOT enter: call the Operations Manager / Franchise Owner and wait'],
  ['Alarm and clock-in', 'Deactivate the alarm, change into uniform, clock in on Planday'],
  ['Lights and ventilation', 'Lighting, heating/cooling and extraction. Extraction runs BEFORE any cooking equipment'],
  ['Temperature checks', 'Every fridge and freezer on the daily temperature log. Fridges 0–4°C; freezers −18°C or below. Out of limit: tell the Operations Manager at once, follow Chapter 3.6'],
  ['Equipment power-on, in order', 'EPOS, coffee machine, bain-marie (water first), waffle machines, crepe machines, blenders, display fridges / ice cream display, then the rest of the unit list'],
  ['Visual cleanliness check', 'Walk the whole front of house. Fix anything below standard and log it'],
  ['Restock', 'Napkins, cups, lids, straws, retail display items, consumables'],
  ['Prep', 'Melt chocolate, make waffle and crepe mix, cut strawberries, roll cutlery. Rest per the unit prep schedule (Ch. 5.2). Short of time: first hour of trading first'],
  ['Cash float', 'Count, record on the daily cash sheet, sign. Report any difference before opening'],
  ['Staff check', 'All scheduled team present and in uniform. At risk of falling below minimum staffing: tell the Operations Manager'],
  ['Final walk-through', 'Front to back. This is the quality gate'],
  ['Open doors at the published time', 'Not early, not late'],
];
const safety = [
  ['Fridge / freezer temperatures logged', 'Fridges 0–4°C; freezers −18°C or below. Out of limit: act at once, record the action (Ch. 3.6)'],
  ['Hand-wash stations stocked and unobstructed', 'Soap, paper towels, nothing blocking access'],
  ['Allergen information current and accessible at the counter', 'Written, in Norwegian, readable without asking staff'],
  ['Prep items date-labelled and in date', 'FIFO per Ch. 5.3. Expired: discard and log on the waste log'],
  ['No cross-contamination risks', 'Raw and ready-to-eat separated; colour-coded equipment where issued'],
  ['Sanitiser strength and probe checks', 'Per the unit HACCP plan'],
  ['Staff illness check', 'Vomiting, diarrhoea or infected wounds: stood down and reported (Ch. 3.6)'],
];
const cleaning = [
  ['Food-contact surfaces sanitised', 'After each use and at close'],
  ['Customer surfaces wiped', 'Tables and counters, through the day and at close'],
  ['Floors swept and mopped at close', 'Front of house AND kitchen'],
  ['Equipment exteriors, kiosks and EPOS screens wiped', ''],
  ['Bins emptied, liners replaced', ''],
  ['Hand-wash stations stocked', 'At open, at each WC round, at close'],
  ['Cloths and mops in the correct colour zone', 'Blue general · Red WC · Green food-contact. Never move between zones'],
  ['Customer WC checked and cleaned every hour in trading', 'Record time and initials on the hourly log (next page)'],
];
const closing = [
  ['Last customer', 'Serve everyone inside before closing time; never turn away someone who arrives within published hours. Lock the entrance after the last customer'],
  ['Front of house', 'Wipe surfaces, counters, menu boards; clean seating; sweep and mop; empty bins; glass as needed. Would this pass if a customer walked in now?'],
  ['Kitchen and prep area', 'Clean all equipment (coffee machine on its cycle; bain-marie drained and cleaned, no water overnight). Sanitise prep surfaces, cover and date-label open ingredients, discard expired items, sweep and mop'],
  ['Stock and cold storage', 'Perishables into cold storage (0–4°C; −18°C or below). Record temperatures. Secure dry stores. Anything left out beyond safe limits: discard and log on the waste log'],
  ['Cash reconciliation', 'Per Ch. 5.1. A variance above the threshold goes to the Operations Manager BEFORE the closing lead leaves'],
  ['EPOS end-of-day', 'Run the end-of-day (Z) report for every till on Ninito EPOS and file it per Ch. 5.4'],
  ['Equipment shut-down', 'Switch off EPOS terminals, coffee machine, waffle and crepe machines, blenders, display lighting. Fridges and freezers stay ON. In doubt: ask the Operations Manager'],
  ['Waste', 'Bag and remove all waste to the designated area; recycle to kommune rules. No waste bags inside overnight'],
  ['Security', 'Windows closed and locked; all doors secured; alarm armed. The closing lead is last out'],
  ['Sign-off', 'Sign after a front-to-back final walk-through, then dismiss the team. Everyone leaves together. Cash variance above threshold: tell the Operations Manager before you leave'],
];

const p1 = sheet('1 OF 5  OPENING CHECKLIST', 'WEEKLY SHEET  |  COMPLETE IN ORDER  |  ARRIVE 30 MINUTES BEFORE PUBLISHED OPENING', [
  taskGrid(opening, 'Opening lead: initials, time', 6370, 280),
  note('Signed by the Shift Leader or Operations Manager. Anything you cannot fix before opening: tell the Operations Manager now.')]);
const p2 = sheet('2 OF 5  FOOD SAFETY CHECKLIST', 'WEEKLY SHEET  |  THREE SIGNED ENTRIES EVERY DAY: OPENING, MID-SHIFT, CLOSE', [
  safetyGrid(safety),
  note('O = opening, M = mid-shift, C = close. Mid-shift check time, set by this unit (the middle of the longest trading block): ______________'),
  note('Tick only what you have physically checked. Any "no": follow the HACCP corrective action in Chapter 3.6 and write what you did here. Critical limits are those in the HACCP plan.'),
  L.dataTable(['Day', 'What was wrong and the action taken'], [1500, LW - 1500], blank(1, 2), 60)]);
const p3 = sheet('3 OF 5  CLEANING CHECKLIST', 'WEEKLY SHEET  |  TICK AGAINST THE SCHEDULES IN CHAPTER 5.6  |  THE PERSON WHO DID IT INITIALS', [
  taskGrid(cleaning, 'Shift Leader verified at close', 6370, 280),
  L.gap(80),
  L.dataTable(['Weekly / deep-clean task due: write it in, initial when done', 'Owner', 'Day due', 'Initials', 'Operations Manager verified'], [7000, 2000, 1500, 1500, LW - 12000], blank(3, 5), 90),
  note('Missed critical task (food-contact surface, hand-wash, WC): fix it before the next customer is served or close the area off. A cleaning failure is a food safety failure.')]);
const p4 = sheet('4 OF 5  CUSTOMER WC HOURLY LOG', 'WEEKLY SHEET  |  EVERY HOUR DURING TRADING  |  TIME AND INITIALS EACH ROUND', [
  roundLog(12),
  note('Check and clean the customer WC at least every hour while the unit is open. Write the time and your initials each round. Red cloths and mops for the WC only.')]);
const p5 = sheet('5 OF 5  CLOSING CHECKLIST', 'WEEKLY SHEET  |  COMPLETE IN ORDER  |  THE CLOSING LEAD IS LAST OUT', [
  taskGrid(closing, 'Closing lead: initials, time', 6370, 220),
  note('Operations Manager weekly review.   Signature: ______________________________    Date: ______________')]);

const guidance = [
  L.h1('About this template'),
  L.callout('STATUS', SIGNED ? STATUS + '. Reviewed and confirmed by Wesley Williams on 24 November 2026. Replaces the daily v1.0 sheets.' : STATUS + '. Awaiting review by Wesley Williams. Not yet signed off. Replaces the daily v1.0 sheets.', C.SOFT), L.gap(100),
  L.callout('PURPOSE', 'The four daily checklists of Chapter 5.1 (opening, food safety, cleaning, closing) and the hourly WC log, set out as one weekly set. Print it once on Monday: each sheet carries all seven days. A missing or unsigned sheet is a breach of non-negotiable (h) in Chapter 1.4.', C.PINK), L.gap(100),
  L.metaTable([
    ['Category', '5. Day-to-Day Operating Requirements (also listed under Chapter 1.4, item h)'],
    ['Manual chapter', 'Chapter 5.1 — Daily operating routines'],
    ['Kept by', 'The lead on shift signs each day. The Operations Manager reviews the set weekly and signs the closing sheet'],
    ['Printing and keeping', 'Print the five sheets on white A4, landscape, every Monday. Keep signed sheets with the temperature logs for at least 12 months (proposed; to be confirmed against Mattilsynet / IK-mat expectations)'],
    ['Unit decisions', 'The unit sets its own mid-shift check time on the food safety sheet, because opening hours differ'],
    ['Status', STATUS],
    ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
  ]),
  L.h1('How to use it'),
  L.numbered('n1', 'Print all five sheets on Monday. Write the unit and the week commencing date on each.'),
  L.numbered('n1', 'Each day, tick each task as you do it and write your initials and the time in the sign row. Tick only what you have done.'),
  L.numbered('n1', 'Anything outside the limit: follow the corrective action in Chapter 3.6 and record it on the food safety sheet.'),
  L.numbered('n1', 'Fill the hourly WC log at every round. Use the colour zones: blue general, red WC, green food-contact.'),
  L.numbered('n1', 'On Sunday evening, hand the set to the Operations Manager to review and sign.'),
];
const common = { headers: { first: L.mkHeader(), default: L.mkHeader() },
  footers: { first: L.mkFooter('Weekly Operating Checklists  |  ' + STATUS), default: L.mkFooter('Weekly Operating Checklists  |  ' + STATUS) } };
const land = { size: { width: 11906, height: 16838, orientation: PageOrientation.LANDSCAPE }, margin };
const sec = (children, first) => ({ properties: first ? { page: land } : { type: SectionType.NEXT_PAGE, page: land }, ...common, children });
const doc = new Document({ ...L.docBase('Creamy Weekly Operating Checklists ' + STATUS), sections: [
  sec(p1, true), sec(p2), sec(p3), sec(p4), sec(p5),
  { properties: { type: SectionType.NEXT_PAGE, page: { size: { width: 11906, height: 16838 }, margin } }, ...common, children: guidance },
] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
