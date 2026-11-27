// Site Approval Pack (Chapter 2.1), printable white: seven documents on their own, plus all seven in one pack.
// usage: node build_sitepack.js outDir "SIGNED OFF"|DRAFT bg_cover_light.png   (image: python make_bg.py <dir> light)
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, Header, Footer, BorderStyle } = require('docx');
const L = require('./sop_lib_light.js');
const { C, W, r } = L;
const OUT = process.argv[2];
const SIGNED = process.argv[3] === 'SIGNED OFF';
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const TODAY = '27 November 2026';
const STATUS_LINE = SIGNED ? STATUS + '. Signed off by Wesley Williams, ' + TODAY + '.' : STATUS + '. Awaiting review. Not yet signed off.';
const SEND = 'Creamy Head Office (Adnan Tasleem, adnan@creamy.no)';
const BOX = '☐';

const p = (t, o = {}) => new Paragraph({ spacing: { after: 100, line: 252 }, ...o, children: [r(t, { size: 19 })] });
const sec = (t, newPage = false) => newPage
  ? new Paragraph({ pageBreakBefore: true, keepNext: true, spacing: { after: 120 }, children: [r(t.toUpperCase(), { bold: true, size: 18, color: C.PINK, characterSpacing: 40 })] })
  : L.section(t);
const table = (headers, widths, rows, pad = 70) => L.dataTable(headers, widths, rows, pad);
const fields = (names, pad = 80) => table(['Detail', 'Entry'], [3600, W - 3600], names.map((n) => [n, '']), pad);
const blank = (n, k) => Array.from({ length: n }, () => Array(k).fill(''));
const checks = (items, pad = 60) => table(['Check', 'Yes', 'No', 'Evidence or note'], [4700, 650, 650, W - 6000], items.map((t) => [t, BOX, BOX, '']), pad);
const ticks = (items, pad = 50) => table(['Item', 'Tick'], [W - 1100, 1100], items.map((t) => [t, BOX]), pad);
const sign = (roles, pad = 190) => table(['', 'Name', 'Signature', 'Date'], [3000, 2600, 2500, W - 8100], roles.map((x) => [x, '', '', '']), pad);
const title = (text, kicker) => [
  new Paragraph({ spacing: { before: 0, after: 60 }, children: [r(text.toUpperCase(), { size: 36, bold: true, color: C.WHITE })] }),
  new Paragraph({ spacing: { after: 60 }, border: { bottom: { style: BorderStyle.SINGLE, size: 18, color: C.PINK, space: 8 } },
    children: [r(kicker, { size: 17, color: C.PINK, bold: true, characterSpacing: 40 })] }),
  new Paragraph({ spacing: { after: 140 }, children: [r(STATUS_LINE, { size: 16, color: C.MUTED })] }),
];

const documents = [
  { name: 'Site Proposal Form', who: 'You', when: 'Stage 1, with your submission', body: () => [
    L.callout('PURPOSE', 'Puts a site in front of Creamy Head Office. Complete one form for each site. Make no lease, contractor or supplier commitment before at least Conditional Approval.', C.PINK, 100), L.gap(140),
    L.metaTable([['Completed by', 'The prospective Franchise Owner / Operator (Head Office for company-owned sites)'], ['Send to', SEND]]),
    sec('1. You and the site'),
    fields(['Franchise Owner / Operator', 'Company name', 'Phone and email', 'Site address', 'City', 'Date of proposal', 'Date the unit is available']),
    sec('2. Site type (you must tick one)'),
    table(['Site type', 'Rule', 'Tick'], [4300, W - 5100, 800], [
      ['High street', 'Approved type', BOX],
      ['Mid-high street: one step back from the prime pitch, still active and well trafficked', 'Acceptable where prime rents do not work against unit economics', BOX],
      ['Shopping centre unit with its own independent street entrance', 'Only through the exception pathway below', BOX],
      ['Shopping centre unit without an independent street entrance', 'Excluded', BOX],
      ['Food court', 'Not available yet', BOX],
      ['Dark kitchen or delivery-only unit', 'Excluded', BOX],
      ['Kiosk or pop-up', 'Not approved as a trading unit', BOX],
      ['Premises or customer-facing identity shared with another food brand', 'Excluded', BOX],
      ['Other (describe):', 'Head Office decides', BOX],
    ], 50),
    L.gap(120),
    L.callout('SHOPPING CENTRE EXCEPTION', 'The lease heads of terms must confirm in writing all four: (1) the unit’s own independent street entrance; (2) the right to set your own hours through it, including evenings and Sundays; (3) at least two large windows of visible frontage; (4) with all centre charges included, the unit passes the occupancy-cost and break-even tests. If any one is missing, the site is excluded.', C.PINK, 100),
    sec('3. Location and frontage'),
    table(['Question', 'Answer'], [3600, W - 3600], [
      'Number of large street-facing windows', 'Is the unit at street level?', 'Neighbouring businesses (name and type)',
      'Nearby shopping street or centre, cinema, leisure or restaurant cluster (with walking distance)',
      'Nearest train and bus stops (walking minutes)', 'Parking nearby (on-street, public car park or shared)', 'Why this site suits Creamy',
    ].map((q) => [q, '']), 150),
    sec('4. Attached to this proposal'),
    ticks(['Frontage photographs', 'Site Visit Checklist', 'Site Evaluation Checklist', 'Lease Summary', 'Lease heads of terms (required for a shopping centre exception)', 'Other (list):']),
    sec('5. Declaration'),
    p('I confirm the site type and details are accurate and complete, and that I have made no lease, contractor or supplier commitment on this site.', { keepNext: true }),
    sign(['Franchise Owner / Operator']),
  ] },

  { name: 'Site Visit Checklist', who: 'You', when: 'Stage 1, before you submit', body: () => [
    L.callout('THE TEST', 'Visit on a Friday evening, a Saturday afternoon and a Sunday. Record the footfall and the neighbouring businesses open. If the streets are quiet and neighbours are closed, the site fails.', C.PINK, 100), L.gap(140),
    L.metaTable([['Completed by', 'The prospective Franchise Owner / Operator (Head Office for company-owned sites)'], ['Friday, Saturday, Sunday test', 'All three visits are needed. Count for the same number of minutes each time']]),
    sec('1. The site'),
    fields(['Site address', 'Completed by']),
    sec('2. What you saw'),
    table(['Record', 'Friday evening', 'Saturday afternoon', 'Sunday'], [3000, 2213, 2213, W - 7426], [
      'Date', 'Time from and to', 'Weather', 'Minutes counted', 'People passing the frontage', 'Neighbouring businesses checked (number)',
      'Neighbouring businesses open (number)', 'Food and leisure venues open', 'Families, couples, friend groups and students seen',
      'Train, bus and parking activity', 'Streets busy or quiet', 'Photographs taken',
    ].map((q) => [q, '', '', '']), 62),
    sec('3. Result'),
    table(['Result of the test', 'Pass', 'Fail', 'Why'], [3000, 800, 800, W - 4600], [['Friday, Saturday and Sunday', BOX, BOX, '']], 150),
    L.gap(100),
    sign(['Completed by'], 110),
  ] },

  { name: 'Site Evaluation Checklist', who: 'You, with a property advisor', when: 'Stage 1, before any lease or heads of terms is agreed', body: () => [
    L.callout('PURPOSE', 'Protects you and the brand from a lease that is not commercially viable or operationally suitable. Complete it in full before any lease or heads of terms is agreed.', C.PINK, 100), L.gap(140),
    L.metaTable([['Completed by', 'The prospective Franchise Owner / Operator, with a property advisor'], ['Reviewed by', 'Creamy Head Office, which visits the site and decides']]),
    sec('1. The site'),
    fields(['Site address', 'Property advisor (name and firm)', 'Date completed']),
    sec('2. Screening'),
    checks(['The site type is not excluded (see the Site Proposal Form)', 'Every occupancy charge and lease term is recorded in the Lease Summary']),
    sec('3. Physical requirements'),
    checks([
      'The unit area recorded in the Lease Summary suits the Creamy layout and equipment',
      'Ventilation and extraction capacity are adequate for the kitchen',
      'Water supply and drainage are adequate',
      'Electrical capacity is adequate for the equipment list (Chapter 2.2)',
      'Customer WC facilities comply with TEK17',
      'Universal access meets TEK17 universell utforming (must pass)',
    ]),
    sec('4. Planning and permissions'),
    checks([
      'Zoning (reguleringsplan) allows food service',
      'Change-of-use rules allow food service',
      'Nothing prevents a serveringsbevilling for this unit',
      'The serveringsbevilling application can be lodged at least 12 weeks before the planned opening',
    ]),
    sec('5. Environmental'),
    checks([
      'No known contamination affects the unit',
      'Asbestos has been checked (older buildings)',
      'Noise restrictions have been checked and allow evening and weekend trading',
      'Waste disposal limits have been checked and can be met',
    ]),
    L.gap(120),
    L.callout('FINANCIAL TESTS', 'Head Office runs these at Commercial Review: total occupancy cost within the ceiling set by Head Office, and break-even at no more than 80% of projected sales.', C.PINK, 100),
    L.gap(140),
    sign(['Franchise Owner / Operator', 'Property advisor']),
  ] },

  { name: 'Lease Summary', who: 'You, with a property advisor', when: 'Stage 1, with your submission', body: () => [
    L.callout('PURPOSE', 'Every occupancy cost and key lease term in one place for Head Office review. Give all amounts in NOK per year, excluding MVA.', C.PINK, 100), L.gap(140),
    L.metaTable([['Completed by', 'The prospective Franchise Owner / Operator, with a property advisor'], ['Attach', 'The heads of terms or draft lease']]),
    sec('1. The property'),
    fields(['Site address', 'Landlord', 'Agent', 'Unit area (m²)', 'Lease start date', 'Document attached (name and date)']),
    sec('2. Occupancy cost'),
    table(['Cost', 'NOK per year', 'Basis or notes'], [3600, 2200, W - 5800], [
      'Base rent', 'Common-area and service charges', 'Marketing levies', 'Turnover-linked rent (rate and threshold)', 'Other occupancy charges', 'Total occupancy cost',
    ].map((q) => [q, '', '']), 100),
    L.note('Total occupancy cost must not exceed the ceiling set by Head Office, as a share of projected net sales excluding MVA.'),
    sec('3. Lease terms', true),
    table(['Term', 'What the document says'], [3600, W - 3600], [
      'Lease term', 'Break clauses', 'Rent review mechanism', 'Indexation', 'Rent review period', 'Who pays for fit-out', 'Landlord contribution',
      'Reinstatement obligations at lease end', 'Permitted use (must allow food service)', 'Exclusivity clauses on competing food tenants',
      'Restrictions on signage and external branding', 'Opening-hours restrictions',
    ].map((q) => [q, '']), 190),
    L.gap(160),
    sign(['Franchise Owner / Operator']),
  ] },

  { name: 'Catchment Area Analysis', who: 'Head Office, or the advisor it appoints', when: 'Commissioned by Head Office', body: () => {
    const find = (items) => table(['Question', 'Finding', 'Source and date'], [3400, 3838, W - 7238], items.map((q) => [q, '', '']), 75);
    return [
      L.callout('PURPOSE', 'The evidence on who the site draws, when they come and whether the area supports a Creamy. Give a source and a date for every figure.', C.PINK, 100), L.gap(140),
      L.metaTable([['Commissioned by', 'Creamy Head Office'], ['Completed by', 'The person or advisor Head Office appoints']]),
      sec('1. The site'),
      fields(['Site address', 'Completed by', 'Date']),
      sec('2. Where customers come from'),
      find(['Street or district type (high street or mid-high street)', 'Areas the site draws people from (name them)', 'Does it draw beyond a local residential neighbourhood?']),
      sec('3. Who lives, studies and visits'),
      find(['People aged about 15 to 35', 'Families with children', 'Couples and friend groups', 'Students (nearby schools and colleges)', 'Multicultural local population alongside the wider Norwegian population', 'Household income and leisure habits']),
      sec('4. Footfall generators', true),
      table(['Generator', 'Name', 'Walking distance', 'Source and date'], [3400, 2400, 1700, W - 7500], [
        'Shopping centre or major shopping street', 'Cinema', 'Bowling or other leisure facility', 'Cluster of restaurants and food outlets',
      ].map((q) => [q, '', '', '']), 75),
      sec('5. Access'),
      find(['Train', 'Bus', 'Parking']),
      sec('6. Evening and weekend trading'),
      find(['Venues open in the evening', 'Businesses open on Saturday and Sunday', 'Does the area empty after 17:00 or at weekends?']),
      sec('7. Competition, pricing and change'),
      find(['Dessert and food competitors nearby', 'Can the catchment support premium pricing without discounting?', 'Known changes (construction, anchor tenant, transport)']),
      sec('8. Warning signs (tick any that apply)'),
      ticks(['Depends on weekday office lunch trade', 'Depends on tourists, with no local evening base', 'Very high-income area where leisure leans to fine dining and customers skew older than 35']),
      sec('9. Conclusion'),
      table(['Summary of findings'], [W], blank(1, 1), 300),
    ];
  } },

  { name: 'Site Visit Report', who: 'Head Office', when: 'After the Head Office visit', body: () => [
    L.callout('PURPOSE', 'Creamy Head Office’s record of its own visit to the site. It is filed in the approval pack. The prospective Franchise Owner / Operator does not need to complete it.', C.PINK, 100), L.gap(140),
    L.metaTable([['Completed by', 'Creamy Head Office']]),
    sec('1. The visit'),
    fields(['Site address', 'Visited by', 'Date and time', 'Also present']),
    sec('2. Findings'),
    table(['Area', 'What was seen'], [3000, W - 3000], [
      'Street, footfall and visibility', 'Window frontage', 'Neighbouring businesses and footfall generators', 'Evening and weekend activity',
      'Transport and parking', 'Condition of the premises', 'Fit with the area and premium pricing',
    ].map((q) => [q, '']), 260),
    sec('3. Differences from the submission', true),
    table(['Submitted', 'Found on site'], [W / 2, W - W / 2], blank(3, 2), 180),
    sec('4. Follow-up actions'),
    table(['Action', 'Owner', 'Due'], [W - 3800, 2200, 1600], blank(4, 3), 150),
    sec('5. Summary'),
    table(['Overall view for the site decision'], [W], blank(1, 1), 600),
    L.gap(160),
    sign(['Head Office visitor']),
  ] },

  { name: 'Lease Legal Review Confirmation', who: 'Your independent lawyer', when: 'Before the lease is signed', body: () => [
    L.callout('RULE', 'Every lease is reviewed by an independent Norwegian commercial property lawyer before signature, and the written review is filed in the approval pack. No lease is signed without it.', C.PINK, 100), L.gap(140),
    L.metaTable([['Arranged by', 'The Franchise Owner / Operator'], ['Completed by', 'The independent lawyer'], ['Send to', SEND]]),
    sec('1. The lease and the reviewer'),
    fields(['Site address', 'Franchise Owner / Operator', 'Lawyer (name and firm)', 'Phone and email', 'Lease version and date reviewed'], 80),
    sec('2. Areas reviewed'),
    table(['Area', 'Reviewed', 'Comment'], [4100, 1200, W - 5300], [
      'Term and break clauses', 'Rent review mechanism and indexation', 'All occupancy charges', 'Fit-out costs and landlord contribution',
      'Reinstatement obligations at lease end', 'Permitted use (food service)', 'Exclusivity clauses', 'Signage and external branding restrictions',
      'Opening-hours restrictions', 'Shopping centre sites: all four exception conditions confirmed in writing',
    ].map((q) => [q, BOX, '']), 95),
    sec('3. Matters raised', true),
    table(['Matter', 'Resolved? How'], [W / 2, W - W / 2], blank(6, 2), 200),
    sec('4. Confirmation'),
    p('I am independent of the landlord and the agent. I have reviewed the lease identified above, and my written review is attached ' + BOX + '.', { keepNext: true }),
    sign(['Independent lawyer', 'Franchise Owner / Operator (received)'], 190),
  ] },
];

const N = documents.length;
const docChildren = (d, i) => [...title(d.name, 'SITE APPROVAL PACK  |  DOCUMENT ' + (i + 1) + ' OF ' + N + '  |  CHAPTER 2.1'), ...d.body()];

const cover = () => [
  ...title('Site Approval Pack', 'FOR PROSPECTIVE FRANCHISE PARTNERS  |  CHAPTER 2.1'),
  L.callout('START HERE', 'Everything needed to put a site forward to Creamy, in one place. Read the next two pages, complete the documents marked “You”, and send them to Head Office together.', C.PINK, 120),
  sec('The documents'),
  table(['No.', 'Document', 'Who completes it', 'When'], [700, 3200, 2600, W - 6500], documents.map((d, i) => [String(i + 1), d.name, d.who, d.when]), 90),
  L.gap(200),
  L.metaTable([['Send to', SEND], ['Records', 'Head Office and the Franchise Owner / Operator keep the approval documents for the term of the franchise agreement plus 5 years']]),

  new Paragraph({ pageBreakBefore: true, spacing: { after: 0 }, children: [r('How approval works', { size: 30, bold: true, color: C.WHITE })] }),
  sec('The four stages'),
  table(['Stage', 'What happens', 'Documents'], [2500, W - 4200, 1700], [
    ['1. Site evaluation', 'You visit the site, complete your documents and submit them', '1 to 4'],
    ['2. Commercial review', 'Head Office visits the site and tests projected revenue, occupancy cost, break-even and fit-out cost', '5 and 6'],
    ['3. Conditional approval', 'Approval subject to lease terms, the lawyer’s review, planning and licensing', '7'],
    ['4. Final approval', 'Issued once the lease is agreed, licences are confirmed and the fit-out plan is signed off', ''],
  ], 110),
  L.gap(140),
  L.callout('DECISION', 'Head Office gives a written decision within 14 days of receiving a complete submission: approval, conditional approval, or rejection with reasons.', C.PINK, 100),
  sec('Before you commit'),
  L.bullet('No binding commitment to a lease, contractor or supplier before at least Conditional Approval.'),
  L.bullet('No lease is signed without the independent lawyer’s written review.'),
  L.bullet('No fit-out works before Final Approval.'),
  L.bullet('The serveringsbevilling application is lodged at least 12 weeks before opening and needs the lease and floor plan, so plan your dates around it.'),
  L.bullet('Proceeding without approval is a breach of the franchise agreement and may lead to termination.'),

  new Paragraph({ pageBreakBefore: true, spacing: { after: 0 }, children: [r('What Creamy looks for', { size: 30, bold: true, color: C.WHITE })] }),
  sec('A good site'),
  table(['Criterion', 'Standard'], [2500, W - 2500], [
    ['Location', 'High street, or an active mid-high street. The test is footfall and visibility, not prestige of address'],
    ['Frontage', 'Prominent window frontage with at least two large windows'],
    ['Catchment', 'Draws people from several surrounding areas, not only a local residential neighbourhood'],
    ['Neighbours', 'Near a shopping centre or major shopping street, cinema, leisure venue or cluster of food outlets'],
    ['Access', 'Train or bus within comfortable walking distance, with parking nearby'],
    ['Evenings and weekends', 'A strong evening and weekend trading culture'],
    ['Customers', 'Mainly aged about 15 to 35: families with children, couples, friend groups and students'],
    ['Pricing', 'Supports premium pricing without relying on discounts'],
  ], 70),
  L.gap(140),
  L.callout('REJECTED OUTRIGHT', 'A shopping centre unit without an independent street entrance, an area with no evening and weekend culture, or a unit without window frontage is rejected, whatever else it offers. Head Office has the final decision on every site.', C.PINK, 100),
  sec('Your submission'),
  ticks(['1. Site Proposal Form', '2. Site Visit Checklist', '3. Site Evaluation Checklist', '4. Lease Summary', 'Frontage photographs', 'Heads of terms or draft lease']),
  L.gap(140),
  sign(['Franchise Owner / Operator']),
];

const page = { size: { width: 11906, height: 16838 }, margin: { top: 1150, bottom: 850, left: 1134, right: 1134, header: 450, footer: 380 } };
const header = () => new Header({ children: [new Paragraph({ spacing: { after: 0 }, children: [
  new TextRun({ text: 'creamy', font: L.FONT, size: 38, bold: true, italics: true, color: C.PINK }),
  new TextRun({ text: '   |   ', font: L.FONT, size: 16, color: C.HAIR }),
  new TextRun({ text: 'SITE APPROVAL', font: L.FONT, size: 16, bold: true, color: C.MUTED, characterSpacing: 40 })] })] });
// Front cover: wave art anchored to the page, no running header or footer.
const big = (text, size, o = {}) => new Paragraph({ spacing: { after: o.after || 0, before: o.before || 0, line: 228, lineRule: 'auto' },
  children: [new TextRun({ text, font: L.FONT, size, bold: o.bold !== false, italics: o.italics, color: o.color || C.WHITE, characterSpacing: o.spacing || 0 })] });
const frontCover = () => ({ properties: { page },
  headers: { default: new Header({ children: [new Paragraph({ spacing: { after: 0 }, children: [L.bgImage(process.argv[4])] })] }) },
  footers: { default: new Footer({ children: [new Paragraph({ spacing: { after: 0 }, children: [] })] }) },
  children: [
    big('creamy', 144, { italics: true, color: C.PINK, before: 3300, after: 500 }),
    big('SITE', 128), big('APPROVAL', 128), big('PACK', 128, { after: 240 }),
    new Paragraph({ spacing: { after: 260 }, indent: { right: W - 2400 }, border: { bottom: { style: BorderStyle.SINGLE, size: 36, color: C.PINK, space: 1 } }, children: [] }),
    big('For prospective franchise partners', 36, { bold: false, after: 120 }),
    big('Everything you need to put a site forward, in one place', 24, { bold: false, color: C.MUTED, after: 900 }),
    big('CREAMY HEAD OFFICE  |  VERSION 1.0  |  NOVEMBER 2026  |  CONFIDENTIAL', 17, { color: C.PINK, spacing: 30 }),
  ] });
const section = (footer, children) => ({ properties: { page }, headers: { default: header() }, footers: { default: L.mkFooter(footer + '  |  ' + STATUS) }, children });

async function save(name, sections) {
  const file = path.join(OUT, '2.1 Creamy ' + name + ' v1.0 ' + (SIGNED ? 'SIGNED OFF' : 'DRAFT') + '.docx');
  fs.writeFileSync(file, await Packer.toBuffer(new Document({ ...L.docBase('Creamy ' + name + ' ' + STATUS), sections })));
  console.log('written', file);
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  for (const [i, d] of documents.entries()) await save(d.name, [section(d.name, docChildren(d, i))]);
  await save('Site Approval Pack', [frontCover(), section('Site Approval Pack', cover()),
    ...documents.map((d, i) => section('Site Approval Pack  |  ' + (i + 1) + '. ' + d.name, docChildren(d, i)))]);
})();
