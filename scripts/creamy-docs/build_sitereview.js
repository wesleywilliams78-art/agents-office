// Head Office Site Review (Chapter 2.1), printable white: site evaluation scorecard and 3/6/12 month performance review.
// usage: node build_sitereview.js outDir "SIGNED OFF"|DRAFT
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

const sec = (t, newPage = false) => newPage
  ? new Paragraph({ pageBreakBefore: true, keepNext: true, spacing: { after: 120 }, children: [r(t.toUpperCase(), { bold: true, size: 18, color: C.PINK, characterSpacing: 40 })] })
  : L.section(t);
const table = (headers, widths, rows, pad = 70) => L.dataTable(headers, widths, rows, pad);
const fields = (names, pad = 70) => table(['Detail', 'Entry'], [3600, W - 3600], names.map((n) => [n, '']), pad);
const blank = (n, k) => Array.from({ length: n }, () => Array(k).fill(''));
const sign = (roles, pad = 180) => table(['', 'Name', 'Signature', 'Date'], [3000, 2600, 2500, W - 8100], roles.map((x) => [x, '', '', '']), pad);
const title = (text, kicker) => [
  new Paragraph({ spacing: { before: 0, after: 60 }, children: [r(text.toUpperCase(), { size: 34, bold: true, color: C.WHITE })] }),
  new Paragraph({ spacing: { after: 60 }, border: { bottom: { style: BorderStyle.SINGLE, size: 18, color: C.PINK, space: 8 } },
    children: [r(kicker, { size: 17, color: C.PINK, bold: true, characterSpacing: 40 })] }),
  new Paragraph({ spacing: { after: 140 }, children: [r(STATUS_LINE, { size: 16, color: C.MUTED })] }),
];

// Scoring table: criterion with its standard underneath, three tick boxes, evidence.
const none = { style: BorderStyle.NONE, size: 0, color: C.GROUND };
const hair = { style: BorderStyle.SINGLE, size: 4, color: C.HAIR };
const accent = { style: BorderStyle.SINGLE, size: 12, color: C.PINK };
function scoreTable(headers, widths, rows) {
  const centred = (i) => i > 0 && i < widths.length - 1;
  const cell = (paras, i, o = {}) => new TableCell({ width: { size: widths[i], type: WidthType.DXA }, verticalAlign: 'center',
    margins: { top: 80, bottom: 80, left: centred(i) ? 40 : 140, right: centred(i) ? 40 : 140 },
    borders: { top: none, left: none, right: none, bottom: o.rule ? accent : hair },
    shading: o.fill ? { type: ShadingType.CLEAR, color: 'auto', fill: o.fill } : undefined,
    children: paras.map((runs) => new Paragraph({ spacing: { after: 0 }, alignment: centred(i) ? AlignmentType.CENTER : AlignmentType.LEFT, children: runs })) });
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: widths, rows: [
    new TableRow({ tableHeader: true, cantSplit: true, children: headers.map((h, i) => cell([[r(h.toUpperCase(), { bold: true, size: 17, color: C.PINK, characterSpacing: 10 })]], i, { rule: true })) }),
    ...rows.map(([name, standard, source], ri) => {
      const fill = ri % 2 === 0 ? C.STRIPE : undefined;
      const first = [[r(name, { bold: true, size: 19 })], [r(standard, { size: 17 })]];
      if (source) first.push([r('Evidence: ' + source, { size: 15, italics: true, color: C.MUTED })]);
      return new TableRow({ cantSplit: true, children: widths.map((_, i) =>
        cell(i === 0 ? first : i === widths.length - 1 ? [[]] : [[r(BOX, { size: 24 })]], i, { fill })) });
    }),
  ] });
}

const scorecard = () => [
  ...title('Site Evaluation Scorecard', 'HEAD OFFICE SITE REVIEW  |  CHAPTER 2.1'),
  L.callout('HOW TO SCORE', 'Score every criterion: meets, partially meets or does not meet, and write the evidence. A failed pass or fail test rejects the site whatever else it scores. No minimum overall score is set. Head Office keeps the final decision.', C.PINK, 100),
  L.gap(140),
  L.metaTable([['Completed by', 'Creamy Head Office, for every franchised and company-owned site'], ['Read with', 'The Site Approval Pack submission and the Site Visit Report']]),
  sec('1. The site'),
  fields(['Site address', 'City', 'Franchise Owner / Operator', 'Scored by', 'Date scored', 'Date the complete submission was received', 'Written decision due (within 14 days)']),
  sec('2. Pass or fail tests'),
  scoreTable(['Test', 'Pass', 'Fail', 'Evidence'], [4400, 700, 700, W - 5800], [
    ['Site type', 'Not an excluded type, including a shopping centre unit without its own independent street entrance', 'Site Proposal Form'],
    ['Evening and weekend culture', 'The area has a strong evening and weekend trading culture and does not empty after 17:00 or at weekends', 'Catchment Area Analysis'],
    ['Window frontage', 'The unit has window frontage: not hidden, below street level or set back with no window presence', 'Photographs, Site Visit Report'],
    ['Site visit test', 'Streets are busy and neighbours open on the Friday evening, Saturday afternoon and Sunday visits', 'Site Visit Checklist'],
    ['Premium pricing', 'The site does not depend on discounting to work', 'Catchment Area Analysis'],
  ]),
  L.gap(100),
  L.note('A shopping centre unit with its own street entrance proceeds only if all four exception conditions are confirmed in writing in the lease heads of terms.'),
  sec('3. Selection criteria', true),
  scoreTable(['Criterion and standard', 'Meets', 'Partly', 'Not met', 'Evidence'], [3700, 760, 800, 800, W - 6060], [
    ['Location', 'High street, or an active mid-high street. The test is footfall and visibility, not prestige of address', 'Site Visit Report'],
    ['Frontage', 'Prominent window frontage with at least two large windows', 'Photographs, Site Visit Report'],
    ['Catchment', 'Draws people from several surrounding areas, not only a local residential neighbourhood', 'Catchment Area Analysis'],
    ['Footfall generators', 'Near a shopping centre or major shopping street, cinema, leisure venue or cluster of food outlets', 'Catchment Area Analysis'],
    ['Access', 'Train or bus within comfortable walking distance, with parking nearby', 'Catchment Area Analysis'],
    ['Target customers', 'Mainly aged about 15 to 35: families with children, couples, friend groups and students', 'Catchment Area Analysis'],
    ['Local population', 'A multicultural local population alongside the wider Norwegian population', 'Catchment Area Analysis'],
    ['Trade dependency', 'Does not depend on weekday office lunch trade, or on tourists with no local evening base', 'Catchment Area Analysis'],
    ['Income and leisure fit', 'Not a very high-income area where leisure leans to fine dining and customers skew older than 35', 'Catchment Area Analysis'],
  ]),
  sec('4. Commercial review tests'),
  scoreTable(['Test', 'Pass', 'Fail', 'Figures and source'], [4400, 700, 700, W - 5800], [
    ['Occupancy-cost ceiling', 'Total occupancy cost is at or below the ceiling set by Head Office, as a share of projected net sales excluding MVA', 'Lease Summary'],
    ['Break-even', 'The financial model breaks even at no more than 80% of projected sales', 'Site financial model'],
  ]),
  sec('5. Assessment', true),
  table(['Heading', 'Notes'], [2600, W - 2600], ['Main strengths', 'Main concerns', 'Projected revenue and fit-out cost', 'Other checklist findings'].map((q) => [q, '']), 220),
  sec('6. Decision'),
  table(['Decision', 'Tick'], [W - 1100, 1100], [['Approval', BOX], ['Conditional approval (list the conditions below)', BOX], ['Rejection (give the reasons below)', BOX]], 60),
  L.gap(120),
  table(['Reasons or conditions'], [W], blank(1, 1), 520),
  L.gap(120),
  fields(['Date the written decision was sent']),
  L.gap(160),
  sign(['Head Office decision maker', 'Finance / commercial lead']),
];

const COLS = ['At approval', 'Month 3', 'Month 6', 'Month 12'];
const WIDE = [3238, 1600, 1600, 1600, 1600];
const track = (head, rows, pad = 100) => table([head, ...COLS], WIDE, rows.map((q) => [q, '', '', '', '']), pad);

const review = () => [
  ...title('Post-opening Site Performance Review', 'HEAD OFFICE SITE REVIEW  |  MONTHS 3, 6 AND 12  |  CHAPTER 2.1'),
  L.callout('PURPOSE', 'Tests whether the site trades as approved. Keep one form per site: enter the approval assumptions first, then complete a column at 3, 6 and 12 months after opening. Where revenue by day and time or customer mix differs materially, record why and feed it back into Chapter 2.1.', C.PINK, 100),
  L.gap(140),
  L.metaTable([['Held by', 'Creamy Head Office with the Franchise Owner / Operator'], ['Before you start', 'Take the approval assumptions from the site approval file and the sales figures from the EPOS, excluding MVA']]),
  sec('1. The site'),
  fields(['Site address', 'Franchise Owner / Operator', 'Opening date', 'Date of site approval'], 60),
  sec('2. Review meetings'),
  table(['Review', 'Due', 'Held', 'Attendees'], [1700, 1400, 1400, W - 4500], ['Month 3', 'Month 6', 'Month 12'].map((q) => [q, '', '', '']), 80),
  L.gap(100),
  track('Period measured', ['From', 'To'], 60),
  sec('3. Average weekly sales by day (NOK, excl. MVA)'),
  track('Day', ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Weekly total'], 60),
  sec('4. Average weekly sales by time (NOK, excl. MVA)', true),
  track('Time', ['A. Monday to Friday, before 17:00', 'B. Monday to Friday, from 17:00', 'C. Saturday', 'D. Sunday', 'Evening and weekend share: (B + C + D) ÷ total, %'], 90),
  L.gap(100),
  table(['Test', 'Month 3', 'Month 6', 'Month 12'], [W - 4800, 1600, 1600, 1600], [['Evening and weekend share is over 50% (write Yes or No)', '', '', '']], 110),
  sec('5. Customer mix (share of customers, %)'),
  track('Group', ['Families with children', 'Couples and friend groups', 'Students', 'Other customers', 'Aged about 15 to 35 (of all customers)'], 100),
  L.gap(100),
  track('Origin and method', ['Main areas customers come from', 'Peak times', 'How the mix was measured'], 200),
  sec('6. Costs and surroundings'),
  track('Check', ['Occupancy cost, % of net sales (at approval: the ceiling)', 'Anchor tenant departures', 'New competitors', 'Transport changes or construction'], 150),
  sec('7. Findings', true),
  table(['Question', 'Month 3', 'Month 6', 'Month 12'], [W - 4800, 1600, 1600, 1600], [
    ['Does revenue by day or time differ materially from approval? (Yes or No)', '', '', ''],
    ['Does customer mix differ materially from approval? (Yes or No)', '', '', ''],
    ['Is any issue traced to a gap in the site evaluation? (Yes or No)', '', '', ''],
    ['Does Chapter 2.1 or a site checklist need updating? (Yes or No)', '', '', ''],
  ], 100),
  sec('What differs and why'),
  table(['Review', 'Explanation'], [1700, W - 1700], ['Month 3', 'Month 6', 'Month 12'].map((q) => [q, '']), 280),
  sec('8. Actions'),
  table(['Review', 'Action', 'Owner', 'Due', 'Done'], [1200, W - 5200, 1900, 1200, 900], blank(5, 5), 120),
  sec('9. Sign-off'),
  table(['Review', 'Head Office (name, signature)', 'Franchise Owner / Operator (name, signature)', 'Date'], [1500, 3200, 3600, W - 8300], ['Month 3', 'Month 6', 'Month 12'].map((q) => [q, '', '', '']), 150),
];

const page = { size: { width: 11906, height: 16838 }, margin: { top: 1150, bottom: 850, left: 1134, right: 1134, header: 450, footer: 380 } };
const header = () => new Header({ children: [new Paragraph({ spacing: { after: 0 }, children: [
  new TextRun({ text: 'creamy', font: L.FONT, size: 38, bold: true, italics: true, color: C.PINK }),
  new TextRun({ text: '   |   ', font: L.FONT, size: 16, color: C.HAIR }),
  new TextRun({ text: 'HEAD OFFICE SITE REVIEW', font: L.FONT, size: 16, bold: true, color: C.MUTED, characterSpacing: 40 })] })] });

async function save(name, children) {
  const file = path.join(OUT, '2.1 Creamy ' + name + ' v1.0 ' + (SIGNED ? 'SIGNED OFF' : 'DRAFT') + '.docx');
  const sections = [{ properties: { page }, headers: { default: header() }, footers: { default: L.mkFooter(name + '  |  ' + STATUS) }, children }];
  fs.writeFileSync(file, await Packer.toBuffer(new Document({ ...L.docBase('Creamy ' + name + ' ' + STATUS), sections })));
  console.log('written', file);
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  await save('Site Evaluation Scorecard', scorecard());
  await save('Post-opening Site Performance Review', review());
})();
