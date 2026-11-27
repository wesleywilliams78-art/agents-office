// Annual Strategic Plan Template. usage: node build_template.js out.docx bg_first.png bg_inner.png
const fs = require('fs');
const { Document, Packer } = require('docx');
const L = require('./sop_lib.js');
const { C, W } = L;

const c = { title: ['ANNUAL STRATEGIC PLAN', 'TEMPLATE'], shortTitle: 'Annual Strategic Plan Template' };
const blank = (n, k = 3) => Array.from({ length: n }, () => Array(k).fill(''));
const blankRows = (n, k) => blank(n, k);

const children = [
  ...L.titleBlock(c, 60, 'RESOURCE TEMPLATE  |  CHAPTER 1.1'),
  L.callout('STATUS', 'SIGNED OFF v1.1. Reviewed and confirmed by Wesley Williams on 24 November 2026.', C.SOFT), L.gap(260),
  L.callout('PURPOSE', 'The plan each Franchise Owner / Operator completes once a year to show how the unit supports the Creamy growth roadmap and the "one step ahead" principle, without cutting quality to protect margin.', C.PINK), L.gap(360),
  L.metaTable([
    ['Category', '1. Introduction'],
    ['Manual chapter', 'Chapter 1.1 — Vision & long-term ambition (Standard 4)'],
    ['Applies to', 'Every Franchise Owner / Operator. Company-owned units complete it for Head Office.'],
    ['Template owner', 'Creamy Head Office'],
    ['Status', 'SIGNED OFF v1.1'],
    ['Reviewed and signed off', 'Wesley Williams, 24 November 2026'],
  ]),
  L.h1('How to complete this template'),
  L.numbered('n1', 'Fill in Part A, then Part B: the strategic position of the unit. Use real figures and name your sources.'),
  L.numbered('n1', 'Complete Parts C to F. Every row must name one owner and a date.'),
  L.numbered('n1', 'Check Part D before you submit. A plan justified only by what a competitor is doing is rejected.'),
  L.numbered('n1', 'Send the finished plan to Head Office by [Head Office to set the annual submission date], then agree it at the next monthly business review.'),
  L.note('If a row does not apply, write "Not applicable" and why. Do not leave it blank.'),

  L.h1('A. Plan details', true),
  L.metaTable([
    ['Unit', ''], ['Franchise Owner / Operator', ''], ['Plan year', ''], ['Prepared by', ''], ['Date submitted', ''],
  ]),
  L.h1('B. Strategic position'),
  L.para('This is the year-long view of the business, not the weekly or monthly KPIs, which are reviewed under Chapter 6.3. Answer each part with evidence, not opinion.'),
  L.label('B1. EBITDA growth potential'),
  L.dataTable(['Question', 'This unit', 'Evidence'], [3800, 2700, W - 6500], [
    ['EBITDA, last 12 months', '', ''],
    ['EBITDA target for this plan year', '', ''],
    ['EBITDA ambition in 3 years', '', ''],
    ['Where the growth comes from: sales, margin or cost base', '', ''],
    ['Investment needed to unlock it', '', ''],
  ], 150),

  L.h1('B. Strategic position (continued)', true),
  L.label('B2. Know your market: demographics and dispersal'),
  L.dataTable(['Question', 'Your answer and source'], [3800, W - 3800], [
    ['Who lives, works and visits within the catchment', ''],
    ['Where customers come from across the catchment, and which areas are under-reached', ''],
    ['How the catchment has changed in the last year', ''],
    ['Customer groups this unit does not yet win', ''],
  ], 170),
  L.label('B3. How well the unit is integrated with its market'),
  L.para('Score each area 1 (not present) to 5 (Creamy is part of local life). The aim is the origin-story standard: a customer can say "I\'m at Creamy, just come here" with no address needed.'),
  L.dataTable(['Area', 'Score 1–5', 'Evidence'], [3800, 1400, W - 5200], [
    ['Local community, schools and events', '', ''],
    ['Local businesses and partners', '', ''],
    ['Reputation and word of mouth in the area', '', ''],
    ['Known as a destination, not passing trade', '', ''],
  ], 150),

  L.h1('B. Strategic position (continued)', true),
  L.label('B4. How we will attack the market differently this year'),
  L.dataTable(['Question', 'Your answer'], [3800, W - 3800], [
    ['The opportunity we see this year', ''],
    ['What we will do differently from last year', ''],
    ['Which customers or areas it targets (from B2)', ''],
    ['Why competitors are not doing it', ''],
    ['What success looks like in 12 months', ''],
  ], 190),
  L.gap(240),
  L.callout('STRATEGIC, NOT TACTICAL', 'Part B is about where the unit is going over the year and beyond. Weekly and monthly KPIs (sales, rating, labour) belong in the business reviews, not here.', C.PINK),

  L.h1('C. Fit with the Creamy roadmap', true),
  L.para('The roadmap below is the Head Office position in Chapter 1.1. Say what this unit will do to support it. Investment, staffing and local marketing must all line up with it.'),
  L.dataTable(['Horizon', 'Network position (Chapter 1.1)', 'What this unit does'], [1700, 4100, W - 5800], [
    ['Today', '3 company-owned units, Oslo area', ''],
    ['3 years (c. 2029)', '4 company-owned, about 4 franchised, about 8 in total. Major Norwegian cities', ''],
    ['5 years (c. 2031)', '4 company-owned, 10 franchised, about 14 in total. Major cities covered; mid-sized cities begin', ''],
    ['10 years (c. 2036)', '4 company-owned, 20 franchised. Norway-wide, then first Swedish sites', ''],
  ], 150),
  L.gap(240),
  L.dataTable(['Area', 'Plan for the year', 'Link to the roadmap'], [2300, 4100, W - 6400], [
    ['Investment', '', ''], ['Staffing', '', ''], ['Local marketing', '', ''],
  ], 170),

  L.h1('D. "One step ahead" check'),
  L.para('List every new product, promotion, store modification or campaign planned for the year. Each must be original to Creamy.'),
  L.dataTable(['Initiative', 'Why it is original', 'Approval route', 'Owner and date'], [2300, 3100, 2200, W - 7600], [
    ['', '', 'New-product gate, Chapter 5.2', ''],
    ['', '', '', ''],
    ['', '', '', ''],
    ['', '', '', ''],
  ], 170),
  L.gap(240),
  L.callout('KEY RULE', 'A proposal justified only by "a competitor is doing well with it" is rejected. Competitor activity may inform the plan; it may not be the reason for it.', C.SOFT),

  L.h1('E. Priorities and targets', true),
  L.para('Choose three to five strategic priorities that follow from Part B. Each needs a measure, a year-end target, one owner and a review date.'),
  L.dataTable(['Priority', 'Measure', 'Year-end target', 'Owner and review date'], [2700, 2300, 1800, W - 6800], blankRows(5, 4), 160),
  L.gap(240),
  L.callout('QUALITY CHECK', 'Does anything in this plan cut quality, portions or ingredients to protect margin?  Yes / No.  If yes, remove it before submitting. A plan that does this is not accepted.', C.PINK),

  L.h1('F. Review and sign-off'),
  L.para('The plan is reviewed at the monthly business review. Head Office also carries out a quarterly competitor review, which feeds Part D.'),
  L.dataTable(['Review', 'Date', 'Outcome and changes agreed'], [2600, 2000, W - 4600], [
    ['Quarter 1', '', ''], ['Quarter 2', '', ''], ['Quarter 3', '', ''], ['Quarter 4 / year end', '', ''],
  ], 170),
  L.gap(240),
  L.dataTable(['Plan sign-off', 'Name', 'Signature and date'], [3000, 3000, W - 6000], [
    ['Franchise Owner / Operator', '', ''], ['Creamy Head Office', '', ''],
  ], 170),
  L.note('Related: Chapter 1.1 — Vision & long-term ambition; Chapter 5.2 — new-product approval gate; Chapter 6.3 — Performance review cadence. Questions on this template go to Creamy Head Office.'),
];

const doc = new Document({ ...L.docBase('Creamy Annual Strategic Plan Template SIGNED OFF'),
  sections: [{ properties: { titlePage: true, page: { size: { width: 11906, height: 16838 }, margin: { top: 1500, bottom: 1300, left: 1134, right: 1134, header: 600, footer: 560 } } },
    headers: { first: L.mkHeader(process.argv[3]), default: L.mkHeader(process.argv[4]) },
    footers: { first: L.mkFooter(c.shortTitle + '  |  SIGNED OFF v1.1'), default: L.mkFooter(c.shortTitle + '  |  SIGNED OFF v1.1') }, children }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
