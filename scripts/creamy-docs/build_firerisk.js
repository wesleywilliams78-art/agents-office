// Fire Risk Assessment Template (Chapter 2.3), printable white: page 1 unit, brannvesen record and ignition checks,
// page 2 detection and escape checks, page 3 action plan, sign-off and review.
// Manual wording: completed and documented before opening; local brannvesen asked about a pre-opening inspection; on file before opening day.
// Added on Wesley's yes (27 Nov): header, brannvesen record, 15 checks and review triggers from the 19 Oct file, action plan, signatures.
// No VERIFY tags, no advisor, no retention period.
// usage: node build_firerisk.js outDir DRAFT|"SIGNED OFF"
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, Table, TableRow, TableCell, WidthType } = require('docx');
const L = require('./sop_lib_light.js');
const { C, W, r } = L;
const OUT = process.argv[2];
const SIGNED = process.argv[3] === 'SIGNED OFF';
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const NAME = 'Fire Risk Assessment';
const statusLine = STATUS + (SIGNED ? '. Signed off by Wesley Williams, 27 November 2026.' : '. Awaiting review. Not yet signed off.');
const BOX = '☐';
const YN = BOX + ' Yes     ' + BOX + ' No';

const heading = (title, sub, pageBreakBefore = false) => [
  new Paragraph({ pageBreakBefore, spacing: { before: 0, after: 40 }, children: [r(title.toUpperCase(), { size: 34, bold: true, color: C.WHITE })] }),
  new Paragraph({ spacing: { after: 140 }, border: { bottom: { style: 'single', size: 18, color: C.PINK, space: 8 } },
    children: [r(sub, { size: 17, color: C.PINK, bold: true, characterSpacing: 40 })] }),
];
const hair = { style: 'single', size: 4, color: C.HAIR };
const pinkRule = { style: 'single', size: 12, color: C.PINK };
const none = { style: 'none', size: 0, color: C.GROUND };
const tc = (text, width, o = {}) => new TableCell({
  width: { size: width, type: WidthType.DXA }, verticalAlign: 'center',
  margins: { top: 80, bottom: 80, left: 100, right: 100 },
  borders: { top: none, left: o.grid ? hair : none, right: o.grid ? hair : none, bottom: o.rule ? pinkRule : hair },
  children: [new Paragraph({ spacing: { after: 0 }, children: [r(text, { size: o.size || 18, bold: o.bold, color: o.color || C.TEXT, characterSpacing: o.spacing || 0 })] })],
});
// A ruled table; `height` gives writing space, `grid` adds vertical lines.
const table = (headers, widths, rows, o = {}) => new Table({
  width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA }, columnWidths: widths,
  rows: [
    ...(headers ? [new TableRow({ tableHeader: true, cantSplit: true, children: headers.map((h, i) => tc(h.toUpperCase(), widths[i], { color: C.PINK, bold: true, size: 14, rule: true, grid: o.grid })) })] : []),
    ...rows.map((cells) => new TableRow({ cantSplit: true, height: o.height ? { value: o.height, rule: 'atLeast' } : undefined,
      children: cells.map((t, i) => tc(t, widths[i], { bold: o.boldCols ? o.boldCols.includes(i) : false, grid: o.grid })) })),
  ],
});
const blank = (n, cols) => Array.from({ length: n }, () => Array(cols).fill(''));
const rulePoint = (t) => new Paragraph({ numbering: { reference: 'bul', level: 0 }, spacing: { after: 30, line: 252 }, children: [r(t, { size: 19 })] });

const CW = [4538, 700, 900, 3500];
const checks = (title, items, height) => [
  L.section(title),
  table(['Check', 'OK', 'Action', 'Notes'], CW, items.map((t) => [t, BOX, BOX, '']), { height, grid: true }),
];

// Page 1.
const page1 = [
  ...heading(NAME, 'CHAPTER 2.3  |  FILED AT THE UNIT'),
  L.callout('BEFORE OPENING', 'The fire risk assessment is completed and documented before opening and filed at the unit. The local brannvesen is asked whether a pre-opening fire service inspection applies to the site.', C.PINK, 90),
  L.section('The assessment'),
  table(null, [2500, 2319, 2500, 2319], [
    ['Unit and address', '', 'Date of assessment', ''],
    ['Assessed by (name and role)', '', 'Landlord or building fire contact', ''],
  ], { height: 620, boldCols: [0, 2] }),
  L.section('Local brannvesen'),
  table(null, [3900, W - 3900], [
    ['Date the brannvesen was asked', ''],
    ['Answer received', ''],
    ['Pre-opening inspection applies to this site', YN],
    ['Inspection date, if it applies', ''],
  ], { height: 430, boldCols: [0] }),
  ...checks('1  Fire hazards and ignition sources', [
    'Waffle machines, crepe machines, chocolate warmers: sound, on safe surfaces, clear of combustibles',
    'Food extraction system and ducts: installed to specification, cleaning arrangement in place',
    'Electrical installation, extension leads and sockets: no overloading, no damaged cables',
    'Combustible storage (packaging, paper, cardboard): kept clear of heat and exits',
    'Waste: stored away from ignition sources and exits, emptied regularly',
    'Flammable products and cleaning chemicals stored correctly',
    'Smoking and open flames controlled',
  ], 660),
];

// Page 2.
const page2 = [
  ...heading('Detection and escape', 'CHAPTER 2.3  |  UNIT: ______________________', true),
  ...checks('2  Detection, alarm and firefighting', [
    'Smoke or heat detection and alarm fitted and tested',
    'Fire extinguishers: right type, mounted, signed, in test date',
    'Fire blanket in the kitchen area',
    'Emergency lighting and exit signs working',
  ], 1150),
  ...checks('3  Escape and people at risk', [
    'Escape routes and exits clear and unlocked during trading',
    'Escape plan displayed; assembly point agreed and known',
    'Customers, staff and others at risk considered, including anyone who needs help to leave',
    'Staff trained in fire procedure and extinguisher use; names written in Notes',
  ], 1150),
];

// Page 3.
const page3 = [
  ...heading('Action plan and sign-off', 'CHAPTER 2.3  |  UNIT: ______________________', true),
  L.section('Action plan: one line for every check marked Action'),
  table(['Check and action', 'Owner', 'Deadline', 'Done', 'Initials'], [4938, 1900, 1200, 700, 900], blank(10, 5), { height: 540, grid: true }),
  L.section('Sign-off'),
  table(['Role', 'Name', 'Signature', 'Date'], [2900, 2600, 2738, 1400], [
    ['Assessment completed by', '', '', ''],
    ['Franchise Owner / Operator', '', '', ''],
  ], { height: 620, grid: true, boldCols: [0] }),
  table(null, [2900, W - 2900], [['Next review date', '']], { height: 520, grid: true, boldCols: [0] }),
  L.section('When this assessment is reviewed'),
  rulePoint('After any change to the layout, equipment or use of the premises.'),
  rulePoint('After any fire or near miss.'),
  rulePoint('At least once a year.'),
  L.note(statusLine),
];

const doc = new Document({ ...L.docBase('Creamy ' + NAME + ' Template ' + STATUS), sections: [{
  properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1150, bottom: 850, left: 1134, right: 1134, header: 450, footer: 380 } } },
  headers: { default: L.mkHeader() }, footers: { default: L.mkFooter(NAME + '  |  ' + STATUS) },
  children: [...page1, ...page2, ...page3],
}] });
fs.mkdirSync(OUT, { recursive: true });
const file = path.join(OUT, '2.3 Creamy ' + NAME + ' Template v1.0 ' + (SIGNED ? 'SIGNED OFF' : 'DRAFT') + '.docx');
Packer.toBuffer(doc).then((b) => { fs.writeFileSync(file, b); console.log('written', file); });
