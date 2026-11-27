// Pre-opening Regulatory Checklist (Chapter 2.3), printable white: page 1 the items and deadlines, page 2 documents on file, rules and sign-off.
// Items, deadlines and rules are the manual's 2.3 wording only. No VERIFY tags, no advisor, no costs or sums insured.
// usage: node build_preopen_reg.js outDir DRAFT|"SIGNED OFF"
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, Table, TableRow, TableCell } = require('docx');
const L = require('./sop_lib_light.js');
const { C, W, r } = L;
const OUT = process.argv[2];
const SIGNED = process.argv[3] === 'SIGNED OFF';
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const NAME = 'Pre-opening Regulatory Checklist';

const heading = (title, sub, pageBreakBefore = false) => [
  new Paragraph({ pageBreakBefore, spacing: { before: 0, after: 40 }, children: [r(title.toUpperCase(), { size: 34, bold: true, color: C.WHITE })] }),
  new Paragraph({ spacing: { after: 140 }, border: { bottom: { style: 'single', size: 18, color: C.PINK, space: 8 } },
    children: [r(sub, { size: 17, color: C.PINK, bold: true, characterSpacing: 40 })] }),
];
const BOX = '☐';
const YN = BOX + ' Yes   ' + BOX + ' No';
const rulePoint = (t) => new Paragraph({ numbering: { reference: 'bul', level: 0 }, spacing: { after: 30, line: 252 }, children: [r(t, { size: 19 })] });
// One table for all items, so the column headings print once (and repeat if it ever breaks).
const COLS = [4300, 2088, 900, 1450, 900];
const hair = { style: 'single', size: 4, color: C.HAIR };
const none = { style: 'none', size: 0, color: C.GROUND };
const tc = (text, width, o = {}) => new TableCell({
  width: { size: width, type: 'dxa' }, columnSpan: o.span, verticalAlign: 'center',
  margins: { top: 78, bottom: 78, left: 100, right: 100 },
  borders: { top: none, left: none, right: none, bottom: o.rule ? { style: 'single', size: 12, color: C.PINK } : hair },
  shading: o.fill ? { type: 'clear', color: 'auto', fill: o.fill } : undefined,
  children: [new Paragraph({ spacing: { after: 0 }, keepNext: o.keep, children: [r(text, { size: o.size || 17, bold: o.bold, color: o.color || C.TEXT, characterSpacing: o.spacing || 0 })] })],
});
const row = (cells, o = {}) => new TableRow({ cantSplit: true, ...o, children: cells });
const items = (groups) => new Table({ width: { size: W, type: 'dxa' }, columnWidths: COLS, rows: [
  row(['Requirement', 'Deadline', 'Due date', 'Date and ref. filed', 'Initials'].map((h, i) => tc(h.toUpperCase(), COLS[i], { color: C.PINK, bold: true, size: 14, rule: true })), { tableHeader: true }),
  ...groups.flatMap(([title, rows]) => [
    row([tc(title.toUpperCase(), W, { span: COLS.length, color: C.PINK, bold: true, size: 17, spacing: 30, fill: C.PANEL, keep: true })]),
    ...rows.map(([a, b]) => row([a, b, '', '', ''].map((t, i) => tc(t, COLS[i], { bold: i === 0 })))),
  ]),
] });

const unitTable = (pairs) => new Table({ width: { size: W, type: 'dxa' }, columnWidths: [2500, 2319, 2500, 2319],
  rows: pairs.map(([a, b]) => row([a, '', b, ''].map((t, i) => tc(t, i % 2 ? 2319 : 2500, { bold: true })))) });

const list = [
  ...heading(NAME, 'CHAPTER 2.3  |  KEPT AT THE UNIT BY THE FRANCHISE OWNER / OPERATOR'),
  L.callout('BEFORE TRADING', 'A Creamy unit may not trade until every registration, licence and internal-control document below is in place and filed. Trading without them risks enforcement action by Mattilsynet, the kommune or Arbeidstilsynet.', C.PINK, 90),
  L.section('The unit'),
  unitTable([['Unit and address', 'Planned soft-launch date'], ['Franchise Owner / Operator', 'Planned opening date'], ['Daglig leder (name)', '']]),
  L.gap(200),
  items([['Registration and licences', [
    ['Business registered in Brønnøysundregistrene, with an organisasjonsnummer', 'Before any contract, lease or licence application is signed in its name'],
    ['Daglig leder decision recorded: the Franchise Owner / Operator, unless an Operations Manager is recruited at least 16 weeks before opening and named instead', '16 weeks before opening; recorded before the licence application'],
    ['Serveringsbevilling application lodged with the kommune through Altinn, with documents such as the lease, ownership details and a floor plan', 'At least 12 weeks before opening'],
    ['Etablererprøve passed by the daglig leder and certificate supplied (allow at least 4 weeks to prepare and book)', 'Before the licence decision'],
    ['Serveringsbevilling granted and held', 'Before the first public service, soft launch included'],
    ['Food business registered with Mattilsynet through its online form service', 'At least 4 weeks before opening'],
  ]], ['Internal control and fire safety', [
    ['IK-mat documented: HACCP principles, allergen management, cleaning, temperature control, traceability and staff training', 'Before the soft launch'],
    ['HMS internal control documented and working-environment obligations met (arbeidsmiljøloven), if employing staff', 'Before the first employee starts'],
    ['Fire risk assessment completed and documented', 'Before opening'],
    ['Local brannvesen asked whether a pre-opening fire inspection applies to the site; answer filed', 'Before opening'],
  ]], ['Insurance', [
    ['In force through the Tryg group arrangement: yrkesskadeforsikring, alminnelig ansvarsforsikring, fritidsulykkesforsikring, næringsforsikring', 'Before trading; yrkesskade from the first day any employee works'],
    ['Proof of insurance (policy schedule or certificate) sent to Head Office', 'Before the soft launch'],
  ]]]),
];

const signoff = [
  ...heading('Documents and sign-off', 'CHAPTER 2.3  |  ' + NAME.toUpperCase(), true),
  L.section('On file at the unit before opening day'),
  L.dataTable(['Document', 'On file', 'Date filed', 'Where it is kept'], [3900, 1400, 1500, W - 6800], [
    'Mattilsynet registration confirmation', 'Serveringsbevilling', 'Etablererprøve certificate', 'IK-mat documentation', 'Fire risk assessment', 'Insurance certificates',
  ].map((t) => [t, BOX, '', '']), 100),
  L.section('Franchise Owner / Operator'),
  L.para('Every registration, licence and internal-control document on this checklist is in place, and copies are filed at the unit.', { keepNext: true, spacing: { after: 80 } }),
  L.dataTable(['Name', 'Signature', 'Date'], [3900, 3700, W - 7600], [['', '', '']], 140),
  L.section('Creamy Head Office'),
  L.dataTable(['Head Office', 'Entry'], [4700, W - 4700], [
    ['Licence register complete for this unit', YN],
    ['Written confirmation issued to the unit (date)', ''],
    ['Name', ''],
    ['Signature', ''],
  ], 100),
  L.section('Rules that apply'),
  rulePoint('No unit is authorised to trade until Head Office confirms in writing that the licence register is complete.'),
  rulePoint('Serveringsbevilling application not lodged 12 weeks before opening: Head Office reviews the opening date. In Oslo the kommune’s stated normal processing time is about 60 days from receipt of complete documents.'),
  rulePoint('Mattilsynet registration later than 4 weeks before opening: the opening date is reviewed. It is a registration, not an approval, and Mattilsynet may inspect.'),
  rulePoint('An etablererprøve certificate not available when the application is lodged is supplied as soon as the exam is passed.'),
  rulePoint('Policies placed outside the Tryg group arrangement need written Head Office approval. A unit does not open or continue to trade without valid cover.'),
  L.note('Head Office contact: Adnan Tasleem, adnan@creamy.no, +47 45131313.'),
  L.note(SIGNED ? STATUS + '. Signed off by Wesley Williams, 27 November 2026.' : STATUS + '. Awaiting review. Not yet signed off.'),
];

const doc = new Document({ ...L.docBase('Creamy ' + NAME + ' ' + STATUS), sections: [{
  properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1150, bottom: 850, left: 1134, right: 1134, header: 450, footer: 380 } } },
  headers: { default: L.mkHeader() }, footers: { default: L.mkFooter(NAME + '  |  ' + STATUS) },
  children: [...list, ...signoff],
}] });
fs.mkdirSync(OUT, { recursive: true });
const file = path.join(OUT, '2.3 Creamy ' + NAME + ' v1.0 ' + (SIGNED ? 'SIGNED OFF' : 'DRAFT') + '.docx');
Packer.toBuffer(doc).then((b) => { fs.writeFileSync(file, b); console.log('written', file); });
