// Site Type Guide (Chapter 2.1 Site type exclusions), printable white: classification guide and shopping centre exception checklist.
// usage: node build_sitetype.js outDir "SIGNED OFF"|DRAFT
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
const sign = (roles, pad = 180) => table(['', 'Name', 'Signature', 'Date'], [3000, 2600, 2500, W - 8100], roles.map((x) => [x, '', '', '']), pad);
const title = (text, kicker) => [
  new Paragraph({ spacing: { before: 0, after: 60 }, children: [r(text.toUpperCase(), { size: 34, bold: true, color: C.WHITE })] }),
  new Paragraph({ spacing: { after: 60 }, border: { bottom: { style: BorderStyle.SINGLE, size: 18, color: C.PINK, space: 8 } },
    children: [r(kicker, { size: 17, color: C.PINK, bold: true, characterSpacing: 40 })] }),
  new Paragraph({ spacing: { after: 140 }, children: [r(STATUS_LINE, { size: 16, color: C.MUTED })] }),
];
const p = (t, o = {}) => L.para([r(t, { size: 20 })], { spacing: { after: 120, line: 290 }, ...o });

// Rich table: first column bold name with an optional muted line under it, other columns plain text or a tick box.
const none = { style: BorderStyle.NONE, size: 0, color: C.GROUND };
const hair = { style: BorderStyle.SINGLE, size: 4, color: C.HAIR };
const accent = { style: BorderStyle.SINGLE, size: 12, color: C.PINK };
function richTable(headers, widths, rows, o = {}) {
  const centred = (i) => (o.centre || []).includes(i);
  const cell = (paras, i, x = {}) => new TableCell({ width: { size: widths[i], type: WidthType.DXA }, verticalAlign: 'center',
    margins: { top: o.pad || 80, bottom: o.pad || 80, left: centred(i) ? 40 : 140, right: centred(i) ? 40 : 140 },
    borders: { top: none, left: none, right: none, bottom: x.rule ? accent : hair },
    shading: x.fill ? { type: ShadingType.CLEAR, color: 'auto', fill: x.fill } : undefined,
    children: paras.map((runs) => new Paragraph({ spacing: { after: 0, line: 264 }, alignment: centred(i) ? AlignmentType.CENTER : AlignmentType.LEFT, children: runs })) });
  const content = (v, i) => {
    if (Array.isArray(v)) return [[r(v[0], { bold: true, size: 19 })], ...v.slice(1).map((s) => [r(s, { size: 17, color: C.MUTED })])];
    if (v === BOX) return [[r(BOX, { size: 24 })]];
    return [[r(v, { size: 18, bold: i === 0 })]];
  };
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: widths, rows: [
    new TableRow({ tableHeader: true, cantSplit: true, children: headers.map((h, i) => cell([[r(h.toUpperCase(), { bold: true, size: 17, color: C.PINK, characterSpacing: 10 })]], i, { rule: true })) }),
    ...rows.map((row, ri) => new TableRow({ cantSplit: true, children: row.map((v, i) => cell(content(v, i), i, { fill: ri % 2 === 0 ? C.STRIPE : undefined })) })),
  ] });
}

// ---------- Site Type Classification Guide ----------
const guide = () => [
  ...title('Site Type Classification Guide', 'SITE TYPE EXCLUSIONS  |  APPROVED, EXCEPTION, EXCLUDED  |  CHAPTER 2.1'),
  L.callout('HOW TO USE', 'Classify every proposed site by its type before anyone visits it, scores it or talks lease terms. Find the site type in section 2 and follow the next step. The site type is then disclosed on the Site Proposal Form. An approved type is only the first gate: the site must still pass every test in the Site Approval Pack.', C.PINK, 100),
  L.gap(140),
  L.metaTable([['Owned by', 'Creamy Head Office. Applies to every franchised and company-owned site'], ['Read with', 'Site Proposal Form, Shopping Centre Exception Checklist, Site Evaluation Scorecard']]),
  sec('1. The four classifications'),
  richTable(['Classification', 'What it means', 'Next step'], [2300, 3900, W - 6200], [
    [['Approved type'], 'The site type suits Creamy’s operating model', 'Submit the Site Proposal Form and continue with the Site Approval Pack'],
    [['Exception pathway'], 'Excluded unless every exception condition is confirmed in writing', 'Complete the Shopping Centre Exception Checklist before any evaluation'],
    [['Not yet available'], 'Possible in principle, but Creamy has no approved model for it yet', 'Stop. No agreement is signed for this type'],
    [['Excluded'], 'Structurally incompatible with Creamy’s operating model, positioning or unit economics', 'Stop. Explain why and move the conversation to a site that works'],
  ]),
  sec('2. Site types'),
  richTable(['Site type', 'Classification', 'Why'], [3000, 1650, W - 4650], [
    [['High street unit'], 'Approved type', 'Footfall and visibility. The benchmark is Creamy Strømmen'],
    [['Mid-high street unit', 'One step back from the prime pitch, still commercially active and well trafficked'], 'Approved type', 'Acceptable where prime rents do not work against unit economics. The test is footfall and visibility, not prestige of address'],
    [['Shopping centre unit with its own independent street entrance'], 'Exception pathway', 'Proceeds to evaluation only if all four conditions are in writing in the lease heads of terms'],
    [['Shopping centre unit without an independent street entrance'], 'Excluded', 'High base rent plus common-area charges, marketing levies and often turnover-linked rent; no control over opening hours, and centres close early and on Sundays, Creamy’s peak periods; a destination brand is diluted where visits are incidental'],
    [['Food court'], 'Not yet available', 'Needs a food court operating model Head Office has not yet developed: adapted menu, disposable packaging, presentation standards, service-speed targets, its own unit economics, format brand guidelines and a franchise agreement addendum'],
    [['Dark kitchen or delivery-only unit'], 'Excluded', 'Creamy is a sit-down dessert destination'],
    [['Kiosk or pop-up'], 'Excluded', 'Not approved as a franchise or company trading unit. Head Office may run temporary brand-building stands at its discretion'],
    [['Premises shared with another food brand', 'Shared premises, branding or customer-facing identity'], 'Excluded', 'A Creamy unit has its own identity. Shared back-of-house with a separate identity needs written Head Office approval'],
 ], { pad: 66 }),
  L.note('Creamy learned the shopping centre rule from its own unit: a second unit opened inside a shopping centre in 2018 was sold after about a year at a loss (see Chapter 1.1).'),
  sec('3. Screening a proposed site'),
  L.numbered('n1', 'Identify the exact site type from section 2. If it fits more than one row, the stricter classification applies.'),
  L.numbered('n1', 'Excluded: stop. Tell the prospect which rule the site breaks and why, so the conversation can move to a site that works. The prospect is not being rejected, only the site.'),
  L.numbered('n1', 'Not yet available (food court): stop. Tell the prospect the format is possible in principle but not available yet.'),
  L.numbered('n1', 'Exception pathway: the prospect obtains lease heads of terms that confirm all four conditions in writing, and completes the Shopping Centre Exception Checklist. A verbal promise does not count. Any condition missing means the site is excluded.'),
  L.numbered('n1', 'Approved type, or an exception site with all four conditions met: the prospect discloses the exact site type on the Site Proposal Form and supplies full lease terms. The site then goes through the four approval stages in the Site Approval Pack.'),
  sec('4. What an approved type must still pass'),
  p('The site type opens the door; it does not approve the site. Every site is also tested on the Site Evaluation Scorecard, and these failures reject it whatever else it offers:'),
  L.bullet('No strong evening and weekend trading culture: an area that empties after 17:00 and at weekends.'),
  L.bullet('No window frontage: a unit that is hidden, below street level or set back with no window presence.'),
  L.bullet('A failed site visit test on the Friday evening, Saturday afternoon or Sunday visit.'),
  L.bullet('A site that only works with discounting.'),
  L.bullet('Occupancy cost above the Head Office ceiling, or break-even above 80% of projected sales.'),
  sec('5. Rules for every site'),
  richTable(['Rule', 'Applies to'], [W - 3000, 3000], [
    [['Written approval before commitment', 'No lease is signed for any site, including an exception-pathway site, without written Head Office approval'], 'Every prospect and Franchise Owner / Operator'],
    [['No change of site type', 'No subleasing, reconfiguring or repurposing any part of the premises without written Head Office approval, for example converting space to a delivery-only kitchen'], 'Every existing unit'],
    [['Disclose the exact site type', 'On the Site Proposal Form, with full lease terms'], 'Every prospect'],
    [['Head Office decides', 'Head Office alone owns and enforces the exclusions and approves an exception pathway or a food court adaptation'], 'Creamy Head Office'],
  ]),
  sec('6. Annual review of this guide', true),
  p('Head Office reviews the classifications once a year, and sooner after a market or format change such as a change to Sunday trading rules. Every change is recorded here and communicated to Franchise Owners / Operators and prospects in the pipeline.'),
  table(['Date reviewed', 'Changes made', 'Communicated to', 'Reviewed by'], [1700, W - 6100, 2400, 2000], Array.from({ length: 5 }, () => ['', '', '', '']), 160),
];

// ---------- Shopping Centre Exception Checklist ----------
const checklist = () => [
  ...title('Shopping Centre Exception Checklist', 'SITE TYPE EXCLUSIONS  |  EXCEPTION PATHWAY  |  CHAPTER 2.1'),
  L.callout('THE RULE', 'Creamy does not trade in shopping centres. A shopping centre unit may enter evaluation only if all four conditions below are confirmed in writing in the lease heads of terms. A verbal promise does not count. If any one condition is missing, the site is excluded: there is no partial compliance.', C.PINK, 100),
  L.gap(140),
  L.metaTable([['Completed by', 'The prospective Franchise Owner / Operator (Head Office for a company-owned site), checked by Head Office'], ['Attach', 'Lease heads of terms, floor plan, frontage photographs, Site Economics Model']]),
  sec('1. The site'),
  fields(['Site address', 'City', 'Shopping centre', 'Landlord or centre owner', 'Franchise Owner / Operator', 'Heads of terms: version and date', 'Completed by', 'Date']),
  sec('2. The four conditions'),
  richTable(['Condition', 'Yes', 'No', 'Heads of terms clause and evidence'], [4500, 700, 700, W - 5900], [
    [['1. Independent street entrance', 'The unit has its own entrance from the street, separate from the centre’s internal access'], BOX, BOX, ''],
    [['2. Own trading hours', 'The lease lets Creamy set its own hours through that street entrance, including evenings and Sundays'], BOX, BOX, ''],
    [['3. Window frontage', 'At least two large windows of visible frontage'], BOX, BOX, ''],
    [['4. Passes the commercial tests', 'All centre charges are set out in the heads of terms, and with them included the unit passes the occupancy-cost ceiling and the 80% break-even test'], BOX, BOX, ''],
  ], { centre: [1, 2], pad: 110 }),
  L.gap(100),
  L.note('Tick Yes only where the heads of terms say it in writing. Write the clause number in the last column.'),
  sec('3. Centre charges in the commercial tests', true),
  p('Take these figures from the heads of terms and enter them in the Site Economics Model. All amounts in NOK per year, excluding MVA.'),
  table(['Charge', 'In heads of terms (Yes or No)', 'NOK per year'], [W - 4800, 2600, 2200], [
    'Base rent', 'Common-area and service charges', 'Marketing levy', 'Turnover-linked rent', 'Other centre charges (name them)', 'Total occupancy cost',
  ].map((q) => [q, '', '']), 70),
  L.gap(100),
  table(['Test', 'Result'], [W - 3000, 3000], [
    ['Projected net sales, NOK per year excluding MVA', ''],
    ['Occupancy cost as % of projected net sales', ''],
    ['Occupancy-cost ceiling set by Head Office, %', ''],
    ['Within the ceiling? (Yes or No)', ''],
    ['Break-even as % of projected sales (must be no more than 80%)', ''],
    ['Break-even test passed? (Yes or No)', ''],
  ], 70),
  sec('4. Result'),
  table(['Outcome', 'Tick'], [W - 1100, 1100], [
    ['All four conditions confirmed in writing: the site may enter evaluation through the Site Approval Pack', BOX],
    ['One or more conditions missing: the site is excluded', BOX],
  ], 80),
  L.gap(100),
  L.note('Passing this checklist is not approval. The site is still scored on the Site Evaluation Scorecard, and no lease is signed without written Head Office approval. An approved exception site is reviewed monthly against its approval assumptions for its first 12 months.'),
  table(['Head Office notes'], [W], [['']], 220),
  sec('5. Sign-off'),
  sign(['Prospective Franchise Owner / Operator', 'Head Office decision maker'], 130),
];

const page = { size: { width: 11906, height: 16838 }, margin: { top: 1150, bottom: 850, left: 1134, right: 1134, header: 450, footer: 380 } };
const header = () => new Header({ children: [new Paragraph({ spacing: { after: 0 }, children: [
  new TextRun({ text: 'creamy', font: L.FONT, size: 38, bold: true, italics: true, color: C.PINK }),
  new TextRun({ text: '   |   ', font: L.FONT, size: 16, color: C.HAIR }),
  new TextRun({ text: 'SITE TYPE EXCLUSIONS', font: L.FONT, size: 16, bold: true, color: C.MUTED, characterSpacing: 40 })] })] });

async function save(name, children) {
  const file = path.join(OUT, '2.1 Creamy ' + name + ' v1.0 ' + (SIGNED ? 'SIGNED OFF' : 'DRAFT') + '.docx');
  const sections = [{ properties: { page }, headers: { default: header() }, footers: { default: L.mkFooter(name + '  |  ' + STATUS) }, children }];
  fs.writeFileSync(file, await Packer.toBuffer(new Document({ ...L.docBase('Creamy ' + name + ' ' + STATUS), sections })));
  console.log('written', file);
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  await save('Site Type Classification Guide', guide());
  await save('Shopping Centre Exception Checklist', checklist());
})();
