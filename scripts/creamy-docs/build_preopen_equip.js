// Pre-opening Equipment Checklist (Chapter 2.2), printable white. Replaces the dark 19 Oct v1.0 in Resources.
// usage: node build_preopen_equip.js outDir "SIGNED OFF"|DRAFT
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, Header, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, AlignmentType } = require('docx');
const L = require('./sop_lib_light.js');
const { C, W, r } = L;
const OUT = process.argv[2];
const SIGNED = process.argv[3] === 'SIGNED OFF';
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const TODAY = '27 November 2026';
const STATUS_LINE = SIGNED ? STATUS + '. Signed off by Wesley Williams, ' + TODAY + '.' : STATUS + '. Awaiting review. Not yet signed off.';
const BOX = '☐';
const NAME = 'Pre-opening Equipment Checklist';

const sec = (t, newPage = false) => newPage
  ? new Paragraph({ pageBreakBefore: true, keepNext: true, spacing: { after: 120 }, children: [r(t.toUpperCase(), { bold: true, size: 18, color: C.PINK, characterSpacing: 40 })] })
  : L.section(t);
const sub = (t, newPage = false) => new Paragraph({ keepNext: true, pageBreakBefore: newPage, spacing: { before: 160, after: 60 }, children: [r(t, { bold: true, size: 19 })] });
const table = (headers, widths, rows, pad = 70) => L.dataTable(headers, widths, rows, pad);
const fields = (names, pad = 70) => table(['Detail', 'Entry'], [3600, W - 3600], names.map((n) => [n, '']), pad);
const blank = (n, k) => Array.from({ length: n }, () => Array(k).fill(''));
const sign = (rows, pad = 200) => table(['', 'Name', 'Signature', 'Date'], [3400, 2400, 2300, W - 8100], rows.map((x) => [x, '', '', '']), pad);

// Tick table: first cell holds the item, its standard and the Strømmen reference; the given columns hold boxes or blanks.
const none = { style: BorderStyle.NONE, size: 0, color: C.GROUND };
const hair = { style: BorderStyle.SINGLE, size: 4, color: C.HAIR };
const accent = { style: BorderStyle.SINGLE, size: 12, color: C.PINK };
function tickTable(headers, widths, boxCols, rows) {
  const centred = (i) => boxCols.includes(i);
  const cell = (paras, i, o = {}) => new TableCell({ width: { size: widths[i], type: WidthType.DXA }, verticalAlign: 'center',
    margins: { top: 70, bottom: 70, left: centred(i) ? 30 : 120, right: centred(i) ? 30 : 120 },
    borders: { top: none, left: none, right: none, bottom: o.rule ? accent : hair },
    shading: o.fill ? { type: ShadingType.CLEAR, color: 'auto', fill: o.fill } : undefined,
    children: paras.map((runs) => new Paragraph({ spacing: { after: 0 }, alignment: centred(i) ? AlignmentType.CENTER : AlignmentType.LEFT, children: runs })) });
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: widths, rows: [
    new TableRow({ tableHeader: true, cantSplit: true, children: headers.map((h, i) => cell([[r(h.toUpperCase(), { bold: true, size: 15, color: C.PINK, characterSpacing: 10 })]], i, { rule: true })) }),
    ...rows.map(([name, standard, ref], ri) => {
      const fill = ri % 2 === 0 ? C.STRIPE : undefined;
      const first = [[r(name, { bold: true, size: 19 })]];
      if (standard) first.push([r(standard, { size: 16 })]);
      if (ref) first.push([r('Strømmen: ' + ref, { size: 15, italics: true, color: C.MUTED })]);
      return new TableRow({ cantSplit: true, children: widths.map((_, i) =>
        cell(i === 0 ? first : centred(i) ? [[r(BOX, { size: 24 })]] : [[]], i, { fill })) });
    }),
  ] });
}
// Item | Qty | Installed | Tested | New, CE | Make, model, serial | Initials
const EQ_W = [3500, 650, 820, 760, 760, 2048, 1100];
const equip = (rows) => tickTable(['Item', 'Qty', 'Installed', 'Tested', 'New, CE', 'Make, model, serial', 'Initials'], EQ_W, [2, 3, 4], rows);
// Check | Yes | No | Evidence or note
const checks = (rows) => tickTable(['Check', 'Yes', 'No', 'Evidence or note'], [4900, 640, 640, W - 6180], [1, 2], rows);

const children = [
  new Paragraph({ spacing: { before: 0, after: 60 }, children: [r(NAME.toUpperCase(), { size: 34, bold: true, color: C.WHITE })] }),
  new Paragraph({ spacing: { after: 60 }, border: { bottom: { style: BorderStyle.SINGLE, size: 18, color: C.PINK, space: 8 } },
    children: [r('FIT-OUT AND EQUIPMENT  |  CHAPTER 2.2', { size: 17, color: C.PINK, bold: true, characterSpacing: 40 })] }),
  new Paragraph({ spacing: { after: 140 }, children: [r(STATUS_LINE, { size: 16, color: C.MUTED })] }),
  L.callout('HOW TO USE', 'The Franchise Owner / Operator completes a line as each item is installed and tested. Head Office verifies every line at the pre-opening inspection. Nothing opens until every item is installed, tested and signed off. "New, CE" means new, commercial grade and CE marked. Quantities shown are the Creamy Strømmen benchmark; Head Office confirms the specification for this unit before anything is bought.', C.PINK, 100),
  L.gap(140),
  L.metaTable([['Completed by', 'Franchise Owner / Operator, verified by Creamy Head Office'], ['Read with', 'Chapter 2.2 Kitchen equipment list & specs; Chapter 2.3 Soft-launch protocol']]),
  sec('1. The unit'),
  fields(['Unit address', 'Franchise Owner / Operator', 'Planned opening date', 'Pre-opening inspection date', 'Head Office inspector']),

  sec('2. Equipment'),
  sub('Dessert preparation'),
  equip([
    ['Waffle machines', 'Supplied by Vaffelprinsen AS with the mixes; machine and mix are used as a pair', '3 × GW'],
    ['Crepe machines', 'Supplied by Vaffelprinsen AS with the mixes; machine and mix are used as a pair', '2 × Krampouz'],
    ['Milkshake blenders', '', '1 × Vitamix'],
    ['Chocolate warmers', '', '1'],
    ['Microwave', '', '1'],
  ]),
  sub('Beverage'),
  equip([['Coffee machine', '', '1 × S&H']]),
  sub('Cold storage and display', true),
  equip([
    ['Bar refrigerators', '', '1 beverage fridge from Coca-Cola'],
    ['Ice cream display unit', 'Positioned as a brand touchpoint, visible from the entrance', '1'],
    ['Ice cube machine', '', '1'],
    ['Freezer benches', '', '3 freezers'],
    ['Refrigerator benches', '', '3 fridges'],
  ]),
  sub('Sinks and hygiene'),
  equip([
    ['Handwash sink', 'Separate from all other sinks; hot and cold water, soap and paper towels'],
    ['Deep sink for plate washing'],
    ['Fruit and vegetable washing sink', 'Separate; produce is never washed with equipment'],
    ['Commercial dishwasher'],
  ]),
  sub('Ventilation and storage'),
  equip([
    ['Food extraction system', 'Specified by a qualified professional against TEK17 and local requirements before purchase'],
    ['Wall-mounted shelving'],
    ['Garbage station', 'Supports waste separation'],
  ]),
  sub('Smallwares'),
  equip([
    ['Knives'],
    ['Colour-coded cutting boards'],
    ['Measuring spoons'],
    ['Syrup bottle stand'],
    ['Water bottles'],
    ['Spoons for chocolate warmers', 'Dedicated to the warmers, never shared'],
  ]),

  sec('3. Standards', true),
  checks([
    ['Handwash sink is separate from all other sinks'],
    ['Produce washing is never combined with equipment washing'],
    ['All equipment is commercial grade; no domestic appliances'],
    ['All electrical equipment carries CE marking'],
    ['Fixed equipment was installed by qualified professionals', 'Name the installers in the note'],
    ['All equipment is new', 'Franchised units: no secondhand equipment. Company-owned units: any secondhand item has written Head Office approval'],
    ['Ventilation was specified against TEK17 and local requirements', 'Specification on file'],
    ['Installed equipment matches the Head Office specification for this unit'],
    ['A preventive maintenance schedule exists for refrigeration, dishwasher, ventilation and ice machine'],
  ]),

  sec('4. Gaps and corrective actions'),
  L.note('Every gap is corrected before opening or within 7 days. A critical defect still open means the opening date is reviewed. Equipment issues that come up during the soft launch go on its issue tracker and are closed before the grand opening.'),
  table(['Gap found', 'Critical', 'Corrective action', 'Owner', 'Due', 'Closed'], [2300, 1400, 2638, 1300, 1000, 1000], blank(6, 6), 150),

  sec('5. Sign-off'),
  sign(['Franchise Owner / Operator: every item installed and tested', 'Creamy Head Office: verified at the pre-opening inspection']),
];

const page = { size: { width: 11906, height: 16838 }, margin: { top: 1150, bottom: 850, left: 1134, right: 1134, header: 450, footer: 380 } };
const header = () => new Header({ children: [new Paragraph({ spacing: { after: 0 }, children: [
  new TextRun({ text: 'creamy', font: L.FONT, size: 38, bold: true, italics: true, color: C.PINK }),
  new TextRun({ text: '   |   ', font: L.FONT, size: 16, color: C.HAIR }),
  new TextRun({ text: 'FIT-OUT AND EQUIPMENT', font: L.FONT, size: 16, bold: true, color: C.MUTED, characterSpacing: 40 })] })] });

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const file = path.join(OUT, '2.2 Creamy ' + NAME + ' v1.0 ' + (SIGNED ? 'SIGNED OFF' : 'DRAFT') + '.docx');
  const sections = [{ properties: { page }, headers: { default: header() }, footers: { default: L.mkFooter(NAME + '  |  ' + STATUS) }, children }];
  fs.writeFileSync(file, await Packer.toBuffer(new Document({ ...L.docBase('Creamy ' + NAME + ' ' + STATUS), sections })));
  console.log('written', file);
})();
