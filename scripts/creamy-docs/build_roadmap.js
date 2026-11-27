// Growth Roadmap One-Pager. usage: node build_roadmap.js out.docx bg_first.png bg_inner.png [SIGNED OFF]
const fs = require('fs');
const { Document, Packer } = require('docx');
const L = require('./sop_lib.js');
const { C, W } = L;

const SIGNED = process.argv[5] === 'SIGNED OFF';
const c = { title: ['GROWTH ROADMAP', 'ONE-PAGER'], shortTitle: 'Growth Roadmap One-Pager' };
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';

const children = [
  ...L.titleBlock(c, 44, 'FRANCHISE RECRUITMENT AND NETWORK MEETING  |  CHAPTER 1.1'),
  L.callout('STATUS', SIGNED ? STATUS + '. Reviewed and confirmed by Wesley Williams on 24 November 2026.' : STATUS + '. Awaiting review by Wesley Williams. Not yet signed off.', C.SOFT), L.gap(160),
  L.callout('OUR AMBITION', 'Creamy will be recognised as Norway\'s leading modern, high-quality dessert brand: always one step ahead and never following. Full coverage of Norway first, then Sweden.', C.PINK), L.gap(160),
  L.h1('The roadmap'),
  L.dataTable(['Horizon', 'Company-owned', 'Franchised', 'Total', 'Where'], [1700, 1800, 1500, 1100, W - 6100], [
    ['Today', '3', '0', '3', 'Oslo area (Grønland x2, Strømmen)'],
    ['3 years (c. 2029)', '4', 'About 4', 'About 8', 'Major Norwegian cities'],
    ['5 years (c. 2031)', '4', '10', 'About 14', 'Major cities covered; mid-sized cities begin'],
    ['10 years (c. 2036)', '4', '20', '24', 'All of Norway, then first Swedish sites'],
  ], 70),
  L.note('Priority cities for franchise expansion: Bergen, Trondheim, Stavanger and Kristiansand.'),
  L.h1('How we grow'),
  L.bullet('Quality before pace. Franchisee selection quality always comes before the speed of opening. Expect 1–2 franchise openings a year in years 1–3, then faster.'),
  L.bullet('Ready first. A new site opens only when the previous one is stable and the readiness criteria are met.'),
  L.bullet('One step ahead. New products, promotions and campaigns are Creamy\'s own. We never copy or closely imitate a competitor.'),
  L.bullet('Built to scale. Every procedure in the manual works at 14 units without the founder\'s personal involvement.'),
  L.h1('What it means for you'),
  L.bullet('Head Office presents the roadmap at signing and at the annual network meeting, reviews it every year, and communicates any change within 2 weeks. Your annual plan refers to it.'),
  L.note('Owner: Creamy Head Office (Adnan Tasleem). A plan, not a forecast or a promise of results.'),
];

const doc = new Document({ ...L.docBase('Creamy Growth Roadmap One-Pager ' + STATUS),
  sections: [{ properties: { titlePage: true, page: { size: { width: 11906, height: 16838 }, margin: { top: 1500, bottom: 1300, left: 1134, right: 1134, header: 600, footer: 560 } } },
    headers: { first: L.mkHeader(process.argv[3]), default: L.mkHeader(process.argv[4]) },
    footers: { first: L.mkFooter(c.shortTitle + '  |  ' + STATUS), default: L.mkFooter(c.shortTitle + '  |  ' + STATUS) }, children }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
