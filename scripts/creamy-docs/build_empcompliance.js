// Employment compliance checklist TEMPLATE (Chapter 1.4), printable white; two landscape log pages + portrait guidance. usage: node build_empcompliance.js out.docx [SIGNED OFF]
const fs = require('fs');
const { Document, Packer, PageOrientation, SectionType } = require('docx');
const L = require('./sop_lib_light.js');
const { C, W } = L;
const SIGNED = process.argv[3] === 'SIGNED OFF';
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const blank = (n, k) => Array.from({ length: n }, () => Array(k).fill(''));
const LW = 14570;
const margin = { top: 1300, bottom: 1100, left: 1134, right: 1134, header: 500, footer: 460 };
const unitRow = () => L.dataTable(['Unit', 'Franchise Owner / Operator', 'Month or date checked'], [5000, 5000, LW - 10000], blank(1, 3), 110);

const personCols = [1700, 1300, 1100, 1000, 1300, 1500, 1300, 1300, 1400, 1500, LW - 13400];
const personPage = [
  L.gap(60),
  ...L.titleBlock({ title: ['EMPLOYMENT COMPLIANCE CHECKLIST'] }, 40, 'PRINT AND KEEP  |  CHAPTER 1.4  |  PART 1: EACH PERSON').slice(0, 2),
  unitRow(),
  L.gap(60),
  L.note('One line per person, checked by the Franchise Owner / Operator before their first shift. Write the date in each box. No contract, no work: leave nobody on the rota with a blank in the contract or Planday box.'),
  L.dataTable(['Name', 'Role', 'Start date', 'Under 18', 'Written contract signed (date)', 'Job description issued and signed', 'Code of conduct signed', 'Planday profile and log-in set up', 'Payroll and tax paperwork', 'Emergency contact form', 'Checked by'], personCols, blank(7, 11), 185),
];
const monthCols = [4900, 4900, 1000, LW - 10800];
const monthPage = [
  L.gap(60),
  ...L.titleBlock({ title: ['EMPLOYMENT COMPLIANCE CHECKLIST'] }, 40, 'PRINT AND KEEP  |  CHAPTER 1.4  |  PART 2: EVERY MONTH, AND BEFORE ANY AUDIT').slice(0, 2),
  unitRow(),
  L.gap(60),
  L.dataTable(['Check', 'Standard', 'Met (Y/N)', 'Action and owner if not met'], monthCols, [
    ['Everyone who worked this month was logged in on Planday and has a signed contract', 'No contract, no work. No working off-system', '', ''],
    ['Rota, Planday and signed contracts cross-checked, name by name', '0 discrepancies. A discrepancy is a serious breach: tell Head Office', '', ''],
    ['Every contract was signed on or before day 1', 'Never later than 7 days after start (legal limit)', '', ''],
    ['Rotas were published in Planday at least 2 weeks ahead', 'Arbeidsmiljøloven §10-3', '', ''],
    ['Working time within the limits', 'No more than 9 hours in 24 and 40 hours in 7 days. Rest of 11 hours in 24 and 35 hours in 7 days', '', ''],
    ['Overtime was approved in advance by the Franchise Owner / Operator and logged', 'Special, time-limited need only. Supplement of at least 40%', '', ''],
    ['Under-18s: hours and night work', '8 hours a day and 40 a week, all employers added together. No protected night hours. Never open or close alone', '', ''],
    ['A job description is on each personnel file', 'Issued with the contract, on or before the first day', '', ''],
  ], 60),
  L.gap(60),
  L.dataTable(['', 'Name', 'Signature', 'Date'], [3500, 4000, 4000, LW - 11500], [['Operations Manager', '', '', ''], ['Franchise Owner / Operator', '', '', '']], 110),
];
const guidance = [
  L.h1('About this template'),
  L.callout('STATUS', SIGNED ? STATUS + '. Reviewed and confirmed by Wesley Williams on 24 November 2026.' : STATUS + '. Awaiting review by Wesley Williams. Not yet signed off.', C.SOFT), L.gap(100),
  L.callout('PURPOSE', "The unit's record that everyone who works at Creamy is on the system and on a contract, and that rotas keep inside the working-time law. It is the evidence for non-negotiable (i) in Chapter 1.4, checked by Head Office at every audit.", C.PINK), L.gap(100),
  L.metaTable([
    ['Category', '1. Introduction'],
    ['Manual chapter', 'Chapter 1.4 — Brand standards overview, non-negotiable (i). Draws on Chapter 3.1 (contracts and onboarding), Chapter 3.4 (rotas and working time) and Chapter 3.5 (HR policies)'],
    ['Kept by', 'The Franchise Owner / Operator signs Part 1 for each new starter. The Operations Manager completes Part 2 each month; the Franchise Owner / Operator countersigns'],
    ['Printing and keeping', 'Print on white A4, landscape. Keep the sheets in the personnel records for the legally required period'],
    ['Not a second onboarding list', 'The 3.1 Day 1 and Week 1 Onboarding Checklist is the day-by-day starter list. This sheet only records the legal and system items Head Office audits'],
    ['Status', STATUS],
    ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
  ]),
  L.h1('How to use it'),
  L.numbered('n1', 'Part 1: add a line for every new starter before their first shift. Fill in each box with the date it was done.'),
  L.numbered('n1', 'If the contract box is empty, the person does not work. Say so to the Operations Manager the same day.'),
  L.numbered('n1', 'Part 2: once a month, check the rota against Planday and the signed contracts, name by name. Answer yes or no to each check.'),
  L.numbered('n1', 'Any no gets an action and an owner. A name on the rota with no contract or no Planday profile is a serious breach: tell Head Office.'),
  L.numbered('n1', 'Both of you sign Part 2. Bring the sheets to every audit and visit.'),
  L.note('The working-time figures are those in Chapter 3.4 and are still to be confirmed by a Norwegian advisor before first use. Probation terms and notice periods are set in each contract, not on this sheet.'),
];
const common = { headers: { first: L.mkHeader(), default: L.mkHeader() },
  footers: { first: L.mkFooter('Employment Compliance Checklist  |  ' + STATUS), default: L.mkFooter('Employment Compliance Checklist  |  ' + STATUS) } };
const land = { size: { width: 11906, height: 16838, orientation: PageOrientation.LANDSCAPE }, margin };
const doc = new Document({ ...L.docBase('Creamy Employment Compliance Checklist ' + STATUS), sections: [
  { properties: { page: land }, ...common, children: personPage },
  { properties: { type: SectionType.NEXT_PAGE, page: land }, ...common, children: monthPage },
  { properties: { type: SectionType.NEXT_PAGE, page: { size: { width: 11906, height: 16838 }, margin } }, ...common, children: guidance },
] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
