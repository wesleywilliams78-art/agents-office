// Quick-reference guide (Chapter 1.3), dark house style, lives in the manual. usage: node build_quickref_dark.js out.docx bg_first.png bg_inner.png [SIGNED OFF]
const fs = require('fs');
const { Document, Packer } = require('docx');
const L = require('./sop_lib.js');
const { C, W } = L;

const SIGNED = process.argv[5] === 'SIGNED OFF';
const c = { title: ['QUICK REFERENCE', 'WHERE TO FIND IT'], shortTitle: 'Quick-Reference Guide' };
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const QW = [3500, 1319, 3500, 1319];

const rows = [
  ['Open, close and run a shift', '5.1', 'Make a product to the spec', '5.2'],
  ['Count, order and rotate stock', '5.3', 'Use the till, Planday or Runwell', '5.4'],
  ['Greet, serve and remake', '5.5', 'Clean, maintain, pest control', '5.6'],
  ['Handle a complaint', '5.7', 'A machine or system is down', '5.8'],
  ['Food safety, allergens, H&S', '3.6', 'Train or onboard a new starter', '3.1, 3.3'],
  ['Who does what', '3.2', 'Build a rota', '3.4'],
  ['Conduct, leave, grievance', '3.5', 'Brand rules: logo, colours, wording', '4.1'],
  ['Local marketing and social', '4.2, 4.3', 'Promotions and loyalty', '4.4'],
  ['Our values', '1.2', 'The non-negotiables', '1.4'],
  ['Choose or order from suppliers', '2.4', 'Open a unit', '2.1 to 2.5'],
  ['Reports and KPIs', '6.1 to 6.3', 'Ask Head Office for support', '6.5'],
  ['Money, margins, cash flow', '6.2, 6.6', 'Understand this manual', '1.3'],
];

const children = [
  ...L.titleBlock(c, 60, 'MANUAL REFERENCE  |  CHAPTER 1.3'),
  L.callout('STATUS', SIGNED ? STATUS + '. Reviewed and confirmed by Wesley Williams on 24 November 2026.' : STATUS + '. Awaiting review by Wesley Williams. Not yet signed off.', C.SOFT), L.gap(260),
  L.callout('PURPOSE', 'A one-page finder at the front of the manual: say what you need to do and it points you to the chapter. Anyone on shift can find the right chapter in seconds.', C.PINK), L.gap(360),
  L.metaTable([
    ['Category', '1. Introduction'],
    ['Manual chapter', 'Chapter 1.3 — How to use this manual (Manual structure and navigation)'],
    ['Lives in', 'The manual itself, in Runwell. Open to every unit to read; only Head Office edits it'],
    ['Template owner', 'Creamy Head Office (Adnan Tasleem) keeps the list and reissues it with every manual update'],
    ['Manual version', 'v1.3'],
    ['Status', STATUS],
    ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
  ]),

  L.h1('I need to… go to chapter', true),
  L.dataTable(['I need to', 'Chapter', 'I need to', 'Chapter'], QW, rows, 120),
  L.gap(200),
  L.section('Every chapter has the same five headings'),
  L.strip([['1', 'Introduction'], ['2', 'Minimum operating standards'], ['3', 'Roles and responsibilities'], ['4', 'Measure, analyse, improve'], ['5', 'Tools and resources']]),
  L.gap(200),
  L.callout('ONE VERSION', 'Use only the current version of the manual, held in Runwell. Never alter, annotate or keep a local copy of a chapter. Ask Head Office for a change.', C.SOFT),

  L.h1('How to use the finder'),
  L.numbered('n1', 'Find what you need in the left-hand words, then open that chapter in Runwell.'),
  L.numbered('n1', 'Every chapter reads the same way: the standard first, then who does what, then how it is measured, then the tools.'),
  L.numbered('n1', 'Stuck? Ask your Shift Leader, then the Operations Manager. Still open after 48 hours: Head Office, Adnan Tasleem, adnan@creamy.no, +47 45131313. Contact numbers are on the Back-of-House Contact Sheet.'),
  L.numbered('n1', 'Head Office updates the finder, and the version number above, with every manual release.'),
  L.note('Related: Chapter 1.3 — Update and version control; Back-of-House Contact Sheet. Questions go to Creamy Head Office.'),
];

const doc = new Document({ ...L.docBase('Creamy Quick-Reference Guide ' + STATUS),
  sections: [{ properties: { titlePage: true, page: { size: { width: 11906, height: 16838 }, margin: { top: 1500, bottom: 1300, left: 1134, right: 1134, header: 600, footer: 560 } } },
    headers: { first: L.mkHeader(process.argv[3]), default: L.mkHeader(process.argv[4]) },
    footers: { first: L.mkFooter(c.shortTitle + '  |  ' + STATUS), default: L.mkFooter(c.shortTitle + '  |  ' + STATUS) }, children }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
