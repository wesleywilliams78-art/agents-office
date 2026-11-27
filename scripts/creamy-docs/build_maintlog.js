// Equipment Maintenance & Failure Log (Chapters 2.2, 3.2, 5.6, 5.8), printable white: two landscape log pages,
// then portrait month review and guidance. Replaces the dark 19 Oct "3.2 Equipment Maintenance Log" in Resources.
// usage: node build_maintlog.js outDir DRAFT|"SIGNED OFF"
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, PageOrientation, SectionType, Table, TableRow, TableCell, WidthType } = require('docx');
const L = require('./sop_lib_light.js');
const { C, W, r } = L;
const OUT = process.argv[2];
const SIGNED = process.argv[3] === 'SIGNED OFF';
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const NAME = 'Equipment Maintenance & Failure Log';
const blank = (n, k) => Array.from({ length: n }, () => Array(k).fill(''));
const LW = 14570;
const margin = { top: 1150, bottom: 850, left: 1134, right: 1134, header: 450, footer: 380 };

const heading = (title, sub) => [
  new Paragraph({ spacing: { before: 0, after: 40 }, children: [r(title.toUpperCase(), { size: 34, bold: true, color: C.WHITE })] }),
  new Paragraph({ spacing: { after: 140 }, border: { bottom: { style: 'single', size: 18, color: C.PINK, space: 8 } },
    children: [r(sub, { size: 17, color: C.PINK, bold: true, characterSpacing: 40 })] }),
];
// Landscape versions of the library callout and table: full width, tight headers for narrow columns.
const none = { style: 'none', size: 0, color: C.GROUND };
const hair = { style: 'single', size: 4, color: C.HAIR };
const rule = { style: 'single', size: 12, color: C.PINK };
const box = (width, o, runs) => new TableCell({ width: { size: width, type: WidthType.DXA }, verticalAlign: 'center',
  margins: { top: o.pad, bottom: o.pad, left: o.side, right: o.side }, borders: o.borders,
  shading: o.fill ? { type: 'clear', color: 'auto', fill: o.fill } : undefined,
  children: [new Paragraph({ spacing: { after: 0 }, children: runs })] });
const wide = (tag, text) => new Table({ width: { size: LW, type: WidthType.DXA }, columnWidths: [LW], rows: [new TableRow({ cantSplit: true, children: [
  box(LW, { pad: 80, side: 180, fill: C.PANEL, borders: { top: hair, bottom: hair, right: hair, left: { style: 'single', size: 36, color: C.PINK } } },
    [r(tag.toUpperCase() + '  ', { bold: true, size: 16, color: C.PINK, characterSpacing: 20 }), r(text, { size: 18 })])] })] });
const logTable = (headers, widths, count, pad) => new Table({ width: { size: LW, type: WidthType.DXA }, columnWidths: widths, rows: [
  new TableRow({ tableHeader: true, cantSplit: true, children: headers.map((h, i) =>
    box(widths[i], { pad: 70, side: 70, borders: { top: none, left: none, right: none, bottom: rule } }, [r(h.toUpperCase(), { bold: true, size: 15, color: C.PINK })])) }),
  ...Array.from({ length: count }, (_, ri) => new TableRow({ cantSplit: true, children: widths.map((w) =>
    box(w, { pad, side: 70, fill: ri % 2 === 0 ? C.STRIPE : undefined, borders: { top: none, bottom: hair, left: hair, right: hair } }, [r('', { size: 19 })])) })),
] });
const unitStrip = () => L.dataTable(['Unit', 'Operations Manager', 'Month', 'Sheet number'], [5200, 4800, 2870, 1700], blank(1, 4), 130);

const maintPage = [
  ...heading('Equipment maintenance record', 'EVERY SERVICE, CHECK AND REPAIR, ENTERED THE SAME DAY  |  CHAPTERS 2.2, 3.2, 5.6'),
  unitStrip(),
  L.note('Team Members report a fault to the Shift Leader immediately and never attempt a repair. The Shift Leader logs it and tells the Operations Manager within 1 hour during trading. Type: P = preventive, B = breakdown. Every B line also gets a line on the breakdown record, with the same number.'),
  logTable(['No.', 'Date', 'Equipment', 'Type P / B', 'Work done or fault', 'Parts', 'Done by (in-house or contractor)', 'Cost NOK', 'Initials'],
    [550, 950, 2200, 700, 3900, 1900, 2300, 1000, 1070], 12, 125),
];

const failPage = [
  ...heading('Breakdown record', 'ONE LINE FOR EVERY BREAKDOWN, FOR DOWNTIME TRACKING  |  CHAPTERS 2.2, 5.8'),
  unitStrip(),
  L.gap(100),
  wide('Food safety first, then the customer, then the repair',
    'Refrigeration: keep the door closed, check power and reset if safe, start probe readings every 30 minutes, tell the Operations Manager, call the provider and take a reference number. Contact the provider within 30 minutes. Stop serving anything whose safety cannot be shown. Record discarded product on the waste log as “equipment failure”.'),
  L.gap(100),
  logTable(['No.', 'Failed (date, time)', 'Reported by', 'OM told (time)', 'Provider called (time, ref.)', 'Out of use from', 'Back in use (date, time)', 'Hours down', 'Product lost (item, qty, NOK)', 'Repeat in 90 days? Y / N', 'HO phoned (time)', 'Closed (initials, date)'],
    [550, 1300, 1250, 900, 1900, 1200, 1300, 800, 2150, 1100, 900, 1220], 8, 150),
  L.gap(100),
  wide('Phone Head Office (Adnan Tasleem, +47 45131313) when',
    'the unit closes or may close; a core item is off the menu for more than one trading day; refrigeration fails with product loss; the same item fails twice in 90 days; equipment is down over 24 hours with no fix path; or a single repair is above NOK 15,000. All other failures go in the weekly review.'),
];

const review = [
  ...heading('Month review', 'COMPLETED BY THE OPERATIONS MANAGER AT MONTH END'),
  L.dataTable(['Detail', 'Entry'], [3600, W - 3600], [['Unit', ''], ['Month', ''], ['Trading hours this month', '']], 110),
  L.section('Results'),
  L.dataTable(['Measure', 'Target or trigger', 'This month', 'Action'], [2700, 3100, 1300, W - 7100], [
    ['Preventive tasks done against the schedule', '100%. Book any overdue item within 7 days; escalate a missed schedule to Head Office', '', ''],
    ['Breakdowns (number)', 'Same item twice in 90 days: replace-or-repair decision with the Franchise Owner / Operator', '', ''],
    ['Maintenance and repair cost (NOK)', 'Watch the trend', '', ''],
    ['Cost as % of revenue', 'Watch the trend', '', ''],
    ['Equipment downtime (hours)', 'Any single downtime above 4 hours: reviewed at the monthly business review', '', ''],
    ['Critical equipment downtime as % of trading hours', '1% or less', '', ''],
    ['Breakdowns with the provider contacted within 30 minutes', 'All. If slower, review the contact list and training', '', ''],
    ['Stop-serve decisions made within 15 minutes', '100%. Debrief any miss', '', ''],
    ['Product lost to failures (NOK)', 'Include in the monthly waste report', '', ''],
    ['Trading hours lost to failures', 'Watch the trend', '', ''],
  ], 90),
  L.section('Sign-off'),
  L.dataTable(['', 'Name', 'Signature', 'Date'], [3400, 2400, 2300, W - 8100],
    [['Operations Manager', '', '', ''], ['Franchise Owner / Operator: maintenance cost reviewed', '', '', '']], 220),
];

const guidance = [
  ...heading('About this log', NAME.toUpperCase()),
  L.callout('PURPOSE', 'One record at the unit of every service, check, repair and breakdown, so downtime, cost and repeat failures can be seen and acted on.', C.PINK, 100),
  L.gap(120),
  L.metaTable([
    ['Manual chapters', '2.2 Kitchen equipment list & specs (equipment failure log); 3.2 Roles & responsibilities and 5.6 Equipment maintenance log (maintenance log). Used on the day with 5.8 Equipment failure protocol'],
    ['Kept by', 'The Operations Manager. Entries are made the same day by the Shift Leader or Operations Manager'],
    ['Printing', 'White A4. Print pages 1 and 2 (landscape) as often as needed and page 3 once a month'],
    ['Keeping', 'Keep every sheet for the legally required period: these are due-diligence records'],
    ['Read with', 'Equipment Maintenance Schedule: when a scheduled task is done, record it here and enter the date in Last done'],
    ['Status', SIGNED ? STATUS + '. Signed off by Wesley Williams, 27 November 2026.' : STATUS + '. Awaiting review. Not yet signed off.'],
  ]),
  L.section('Critical equipment'),
  L.para('Anything whose failure affects food safety or the ability to trade: fridges, freezers, display chillers, ice cream machines, waffle and crepe machines, milkshake blenders, chocolate warmers, coffee machine, ovens and hobs, kiosks and EPOS hardware.'),
  L.section('Who may spend on a repair (per single repair)'),
  L.dataTable(['Role', 'Authority'], [3600, W - 3600], [
    ['Shift Leader', 'NOK 0. Reports only'],
    ['Operations Manager', 'Up to NOK 5,000'],
    ['Franchise Owner / Operator', 'Above NOK 5,000, and all replacement and capital spend'],
    ['Creamy Head Office', 'Informed of any single repair above NOK 15,000 and any repeat failure of the same item within 90 days'],
  ], 70),
  L.section('Before the equipment goes back into use'),
  L.bullet('Electrical work is done only by a qualified, registered electrician.'),
  L.bullet('A repaired refrigeration unit reaches and holds operating temperature for at least 1 hour before it is restocked. Note this on the maintenance record.'),
  L.bullet('Thawed product is never refrozen.'),
];

const common = { headers: { default: L.mkHeader() }, footers: { default: L.mkFooter(NAME + '  |  ' + STATUS) } };
const landscape = { size: { width: 11906, height: 16838, orientation: PageOrientation.LANDSCAPE }, margin };
const portrait = { size: { width: 11906, height: 16838 }, margin };
const doc = new Document({ ...L.docBase('Creamy ' + NAME + ' ' + STATUS), sections: [
  { properties: { page: landscape }, ...common, children: maintPage },
  { properties: { type: SectionType.NEXT_PAGE, page: landscape }, ...common, children: failPage },
  { properties: { type: SectionType.NEXT_PAGE, page: portrait }, ...common, children: review },
  { properties: { type: SectionType.NEXT_PAGE, page: portrait }, ...common, children: guidance },
] });
fs.mkdirSync(OUT, { recursive: true });
const file = path.join(OUT, '2.2 Creamy ' + NAME + ' v1.0 ' + (SIGNED ? 'SIGNED OFF' : 'DRAFT') + '.docx');
Packer.toBuffer(doc).then((b) => { fs.writeFileSync(file, b); console.log('written', file); });
