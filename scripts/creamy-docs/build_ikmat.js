// IK-mat Folder & HACCP Plan Template (Chapters 2.3 and 3.6), printable white: page 1 front sheet and folder index,
// page 2 (landscape) HACCP plan, page 3 set-up check, sign-off and rules, page 4 weekly and annual reviews.
// Wording from manual 2.3 and 3.6. Pre-filled on Wesley's yes (27 Nov): the five starting control points and the three limits.
// No VERIFY tags, no advisor, no retention periods (the manual gives two).
// usage: node build_ikmat.js outDir DRAFT|"SIGNED OFF"
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, PageOrientation, SectionType, Table, TableRow, TableCell, WidthType } = require('docx');
const L = require('./sop_lib_light.js');
const { C, W, r } = L;
const OUT = process.argv[2];
const SIGNED = process.argv[3] === 'SIGNED OFF';
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const NAME = 'IK-mat Folder & HACCP Plan';
const LW = 14570;
const BOX = '☐';
const statusLine = STATUS + (SIGNED ? '. Signed off by Wesley Williams, 27 November 2026.' : '. Awaiting review. Not yet signed off.');

const heading = (title, sub) => [
  new Paragraph({ spacing: { before: 0, after: 40 }, children: [r(title.toUpperCase(), { size: 34, bold: true, color: C.WHITE })] }),
  new Paragraph({ spacing: { after: 140 }, border: { bottom: { style: 'single', size: 18, color: C.PINK, space: 8 } },
    children: [r(sub, { size: 17, color: C.PINK, bold: true, characterSpacing: 40 })] }),
];
const hair = { style: 'single', size: 4, color: C.HAIR };
const pinkRule = { style: 'single', size: 12, color: C.PINK };
const none = { style: 'none', size: 0, color: C.GROUND };
const tc = (text, width, o = {}) => new TableCell({
  width: { size: width, type: WidthType.DXA }, verticalAlign: o.top ? 'top' : 'center',
  margins: { top: o.pad || 80, bottom: o.pad || 80, left: 100, right: 100 },
  borders: { top: none, left: o.grid ? hair : none, right: o.grid ? hair : none, bottom: o.rule ? pinkRule : hair },
  shading: o.fill ? { type: 'clear', color: 'auto', fill: o.fill } : undefined,
  children: (Array.isArray(text) ? text : [text]).map((t, i) => new Paragraph({ spacing: { after: 0 },
    children: [r(t, { size: i ? 15 : o.size || 17, bold: i ? false : o.bold, color: i ? C.MUTED : o.color || C.TEXT, characterSpacing: o.spacing || 0 })] })),
});
// A ruled table; `height` gives writing space, `grid` adds the vertical lines a wide form needs.
const table = (headers, widths, rows, o = {}) => new Table({
  width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA }, columnWidths: widths,
  rows: [
    new TableRow({ tableHeader: true, cantSplit: true, children: headers.map((h, i) => tc(h.toUpperCase(), widths[i], { color: C.PINK, bold: true, size: 14, rule: true, grid: o.grid })) }),
    ...rows.map((cells) => new TableRow({ cantSplit: true, height: o.height ? { value: o.height, rule: 'atLeast' } : undefined,
      children: cells.map((t, i) => tc(t, widths[i], { bold: i === 0, grid: o.grid, pad: o.pad, top: o.top })) })),
  ],
});
const blank = (n, cols) => Array.from({ length: n }, () => Array(cols).fill(''));
const rulePoint = (t) => new Paragraph({ numbering: { reference: 'bul', level: 0 }, spacing: { after: 30, line: 252 }, children: [r(t, { size: 19 })] });

// Page 1: front sheet and folder index.
const unit = new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [2500, 2319, 2500, 2319],
  rows: [
    ['Unit and address', 'Planned soft-launch date'],
    ['Franchise Owner / Operator', 'Date folder set up'],
    ['Food safety lead (as named on the Unit Food Safety Lead sheet)', 'Next annual review due'],
    ['Folder held', 'Where it is on site'],
  ].map(([a, b]) => new TableRow({ cantSplit: true, height: { value: 460, rule: 'atLeast' },
    children: [a, a === 'Folder held' ? BOX + ' On paper   ' + BOX + ' Digitally' : '', b, ''].map((t, i) => tc(t, i % 2 ? 2319 : 2500, { bold: i % 2 === 0 })) })) });
const IW = [2300, 4300, 2138, 900];
const index = [
  ['1  HACCP plan', 'Page 2 of this document: hazard analysis, control points and limits'],
  ['2  Temperature logs', 'Fridge, freezer and delivery temperature logs (Ch. 3.6 and 5.1)'],
  ['3  Cleaning records', 'Signed cleaning sheets in the Weekly Operating Checklists (Ch. 5.1) and cleaning schedules (Ch. 5.6)'],
  ['4  Training and competency records', 'Training records and competency sign-offs, food safety and allergens included (Ch. 3.3)'],
  ['5  Pest control records', 'Provider contract, visit reports, monitor map and callout records (Ch. 5.6)'],
  ['6  Supplier specifications', 'Supplier specification files, with delivery notes and batch details for traceability (Ch. 3.6)'],
  ['7  Allergen matrix', 'Current matrix of products against the 14 allergens; the master is owned by Head Office (Ch. 3.6)'],
  ['8  Corrective action records', 'What was wrong, the action taken and the closing date (Ch. 3.6)'],
].map(([a, b]) => [a, b, '', BOX]);
const front = [
  ...heading(NAME, 'CHAPTERS 2.3 AND 3.6  |  KEPT AT THE UNIT, OPEN TO INSPECTORS'),
  L.callout('BEFORE THE SOFT LAUNCH', 'Every unit runs a written, HACCP-based internal control system (IK-mat), complete before the soft launch, available to all staff and reviewed at least every 12 months. This folder holds it.', C.PINK, 90),
  L.section('The unit'),
  unit,
  L.section('Folder index'),
  table(['Record', 'What goes in it', 'Where it is kept', 'In place'], IW, index, { height: 640 }),
  L.note(statusLine),
];

// Page 2: HACCP plan, landscape.
const HW = [2900, 1750, 1950, 1750, 1800, 1100, 1900, 1420];
// [step / control point (a second line prints small), critical limit]
const steps = [
  [['Goods receiving', 'Check temperature, use-by date and packaging; reject if not met'], ''],
  ['Cold storage', 'Chilled 0 to 4°C or colder; frozen −18°C or colder'],
  ['Hot holding, if used', '60°C or above'],
  ['Allergen control', ''],
  ['Cleaning and sanitising', ''],
].map(([step, limit]) => [step, '', '', limit, '', '', '', '']);
const plan = [
  ...heading('HACCP plan', 'CHAPTER 3.6  |  UNIT: ______________________      PLAN DATE: ______________'),
  L.para([r('The starting control points are filled in. Complete each row against the unit’s actual menu and processes, and add any further step in the blank rows. Head Office confirms the control points before the soft launch.', { size: 18 })], { spacing: { after: 120 } }),
  table(['Step / control point', 'Hazard', 'Control measure', 'Critical limit', 'How and how often checked', 'Who', 'Action if limit is not met', 'Record kept'],
    HW, [...steps, ...blank(3, 8)], { height: 590, grid: true }),
  L.section('Control points confirmed by Creamy Head Office'),
  table(['Name', 'Signature', 'Date'], [5600, 5600, LW - 11200], blank(1, 3), { height: 420, grid: true }),
];

// Page 3: set-up check, sign-off and rules.
const setup = [
  ...heading('Set-up check and sign-off', 'CHAPTERS 2.3 AND 3.6  |  COMPLETE BEFORE THE SOFT LAUNCH'),
  table(['The system covers', 'In the folder', 'Date', 'Initials'], [5338, 1500, 1600, 1200], [
    'HACCP principles', 'Goods receiving', 'Storage and temperature control', 'Cleaning', 'Hygiene', 'Allergen management',
    'Pest control', 'Traceability', 'Staff training', 'Records of measures and audits',
  ].map((t) => [t, BOX, '', '']), { pad: 55 }),
  L.section('Franchise Owner / Operator'),
  L.para('The IK-mat system is written, held in this folder, available to all staff and complete.', { keepNext: true, spacing: { after: 80 } }),
  table(['Name', 'Signature', 'Date'], [3900, 3700, W - 7600], blank(1, 3), { height: 460 }),
  L.section('Rules that apply'),
  rulePoint('The folder is on site, open to inspectors and available to all staff. The Franchise Owner / Operator stays accountable.'),
  rulePoint('The food safety lead runs IK-mat, reviews the folder weekly and corrects deviations within 24 hours.'),
  rulePoint('Product below the temperature, hygiene or quality standard is discarded and remade, not served. Waste is logged.'),
  rulePoint('Mattilsynet visit: the Operations Manager or Shift Leader on duty hosts, shows the folder, informs the Franchise Owner / Operator at once and phones Head Office within 1 hour.'),
  rulePoint('Smiley face on every inspection. Any other result: the Franchise Owner / Operator tells Head Office immediately and sends a written explanation and the corrective actions within 2 working days.'),
  rulePoint('Head Office runs an internal food safety audit at least quarterly.'),
  L.note('Head Office contact: Adnan Tasleem, adnan@creamy.no, +47 45131313.'),
  L.note(statusLine),
];

// Page 4: reviews.
const reviews = [
  ...heading('Folder reviews', 'CHAPTER 3.6  |  UNIT: ______________________'),
  L.section('Weekly review by the food safety lead'),
  table(['Week commencing', 'Deviations found (or none)', 'Corrected (date)', 'Initials'], [1900, 4838, 1700, 1200], blank(14, 4), { height: 430, grid: true }),
  L.section('Review of the whole system, at least every 12 months'),
  table(['Review date', 'Reviewed by', 'What changed', 'Next review due'], [1600, 2000, 4238, 1800], blank(3, 4), { height: 520, grid: true }),
];

const margin = { top: 1150, bottom: 850, left: 1134, right: 1134, header: 450, footer: 380 };
const portrait = { size: { width: 11906, height: 16838 }, margin };
const landscape = { size: { width: 11906, height: 16838, orientation: PageOrientation.LANDSCAPE }, margin };
const common = { headers: { default: L.mkHeader() }, footers: { default: L.mkFooter(NAME + '  |  ' + STATUS) } };
const doc = new Document({ ...L.docBase('Creamy ' + NAME + ' Template ' + STATUS), sections: [
  { properties: { page: portrait }, ...common, children: front },
  { properties: { type: SectionType.NEXT_PAGE, page: landscape }, ...common, children: plan },
  { properties: { type: SectionType.NEXT_PAGE, page: portrait }, ...common, children: setup },
  { properties: { type: SectionType.NEXT_PAGE, page: portrait }, ...common, children: reviews },
] });
fs.mkdirSync(OUT, { recursive: true });
const file = path.join(OUT, '2.3 Creamy ' + NAME + ' Template v1.0 ' + (SIGNED ? 'SIGNED OFF' : 'DRAFT') + '.docx');
Packer.toBuffer(doc).then((b) => { fs.writeFileSync(file, b); console.log('written', file); });
