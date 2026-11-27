// Competitive Landscape Tracker. usage: node build_tracker.js out.docx bg_first.png bg_inner.png [SIGNED OFF]
const fs = require('fs');
const { Document, Packer } = require('docx');
const L = require('./sop_lib.js');
const { C, W } = L;

const SIGNED = process.argv[5] === 'SIGNED OFF';
const c = { title: ['COMPETITIVE LANDSCAPE', 'TRACKER'], shortTitle: 'Competitive Landscape Tracker' };
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const blank = (n, k) => Array.from({ length: n }, () => Array(k).fill(''));

const children = [
  ...L.titleBlock(c, 60, 'RESOURCE TEMPLATE  |  CHAPTER 1.1'),
  L.callout('STATUS', SIGNED ? STATUS + '. Reviewed and confirmed by Wesley Williams on 24 November 2026.' : STATUS + '. Awaiting review by Wesley Williams. Not yet signed off.', C.SOFT), L.gap(260),
  L.callout('PURPOSE', 'The quarterly record of who else competes for Creamy guests\' spend, whether anyone is copying Creamy, and what Head Office decides to do about it. It keeps Creamy one step ahead without ever following.', C.PINK), L.gap(360),
  L.metaTable([
    ['Category', '1. Introduction'],
    ['Manual chapter', 'Chapter 1.1 — Positioning vs. category (Measure row 2) and Vision & long-term ambition (competitor review)'],
    ['Applies to', 'Creamy Head Office completes it each quarter. Franchise Owners / Operators and Operations Managers feed it through local reports.'],
    ['Template owner', 'Creamy Head Office (Adnan Tasleem)'],
    ['Status', STATUS],
    ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
  ]),
  L.h1('How to complete this tracker'),
  L.numbered('n1', 'Head Office completes Parts A to C once a quarter and logs the findings. Keep the register (Part B) from quarter to quarter and update it; do not start again.'),
  L.numbered('n1', 'Units report local competitor activity to Head Office within 5 working days. Head Office records each report in Part D.'),
  L.numbered('n1', 'Anything that needs a decision goes into Part E. Head Office decides within 30 days.'),
  L.numbered('n1', 'Finish with Part F. The findings feed the roadmap, the positioning and each unit\'s "one step ahead" check in the Annual Strategic Plan.'),
  L.gap(200),
  L.callout('INTERNAL ONLY', 'This tracker names other brands, so it stays inside Creamy. Never share it with guests, journalists or on any public channel. Creamy never names or compares itself with another brand in customer-facing material.', C.SOFT),

  L.h1('A. Scan details', true),
  L.metaTable([['Quarter and year', ''], ['Scan completed by', ''], ['Date completed', ''], ['Areas covered', ''], ['Sources used', '']]),
  L.gap(240),
  L.callout('STRATEGIC, NOT TACTICAL', 'This tracker is about who could change Creamy\'s market position over the next one to three years. It is not a price list and not a weekly watch. Price comparisons belong in the Competitor pricing survey (Chapter 6.2).', C.PINK),

  L.h1('B. Competitor register'),
  L.para('List only the competitors that matter strategically: concepts that could compete with a Dessert Bar for guests\' spend in a city Creamy trades in or has on its roadmap. Cafés, bakeries, ice cream and quick-service brands count when they are close to a Creamy unit or site.'),
  L.dataTable(['Competitor', 'Type and where', 'How they compete with Creamy', 'Threat', 'Last reviewed'], [2000, 2300, 2900, 1100, W - 8300], [
    ['', 'Multi-unit dessert concept / café / bakery / ice cream / quick-service / other', '', 'Low / Watch / High', ''],
    ...blank(5, 5),
  ], 150),
  L.note('Threat levels: Low = no overlap today. Watch = overlaps a Creamy city or roadmap city. High = a multi-unit dessert concept, or copying of Creamy.'),

  L.h1('C. Quarterly strategic questions', true),
  L.para('Answer each question with evidence and a source. "Nothing to report" is an answer; a blank is not.'),
  L.dataTable(['Question', 'Answer and evidence', 'If yes'], [3700, 3300, W - 7000], [
    ['Has a new multi-unit dessert concept launched in Norway?', '', 'Head Office review within 30 days (Part E)'],
    ['Has anyone copied Creamy\'s name, look, products, campaigns or story?', '', 'Head Office decides on a response within 30 days (Part E)'],
    ['Is a competitor entering a city on the Creamy roadmap?', '', 'Raise in the roadmap review (Part F)'],
    ['Has a competitor changed what guests expect from a dessert place?', '', 'Raise in the positioning review (Part F)'],
    ['Is any Creamy product, promotion or campaign justified only by what a competitor is doing?', '', 'Stop it. The "one step ahead" rule rejects it'],
    ['Do guests still describe Creamy as a dessert bar, dessert place or treat? (HARLYY)', '', 'Perception gap: review the Approved Language Guide'],
  ], 150),

  L.h1('D. Local reports from units'),
  L.para('Franchise Owners / Operators report local competitor activity within 5 working days. A new competitor, closure or other change in the catchment is reported within 14 days. Head Office records each report and decides whether it is Level B (Head Office informed) or needs a decision.'),
  L.dataTable(['Date', 'Unit', 'What was seen', 'Reported by', 'Head Office assessment'], [1100, 1500, 3100, 1500, W - 7200], blank(5, 5), 200),

  L.h1('E. Decisions'),
  L.para('Record every competing concept launch and every case of copying here. Head Office decides on a response within 30 days.'),
  L.dataTable(['Date found', 'What and evidence', 'Decision', 'Owner', 'Decided by'], [1200, 3200, 2800, 1200, W - 8400], blank(4, 5), 200),
  L.gap(240),
  L.callout('KEY RULE', 'Creamy answers competition with originality and quality, not with price. A unit that feels price pressure holds its price and contacts Head Office. Nobody matches or undercuts a competitor.', C.SOFT),

  L.h1('F. What it means for the strategy', true),
  L.para('Close each scan by saying what, if anything, changes. If nothing changes, write "No change" and why.'),
  L.dataTable(['Area', 'What the scan tells us', 'Change needed and owner'], [2600, 3600, W - 6200], [
    ['Growth roadmap and site pipeline (Chapter 1.1; 6.4)', '', ''],
    ['Positioning and approved language (Chapter 1.1)', '', ''],
    ['Product originality and the new-product gate (Chapter 5.2)', '', ''],
    ['Annual Strategic Plan, "one step ahead" check, Part D', '', ''],
  ], 190),

  L.h1('G. Sign-off'),
  L.para('Head Office reviews the scan once a quarter and keeps each completed copy. A concept launch or copying decision is dated in Part E.'),
  L.dataTable(['Quarter', 'Date reviewed', 'Reviewed by', 'Findings logged (yes / no)'], [2000, 2200, 2800, W - 7000], [
    ['Quarter 1', '', '', ''], ['Quarter 2', '', '', ''], ['Quarter 3', '', '', ''], ['Quarter 4', '', '', ''],
  ], 170),
  L.note('Related: Chapter 1.1 — Vision & long-term ambition; Chapter 1.1 — Positioning vs. category; Approved Language Guide; Annual Strategic Plan Template; Chapter 6.2 — Competitor pricing survey template. Questions go to Creamy Head Office.'),
];

const doc = new Document({ ...L.docBase('Creamy Competitive Landscape Tracker ' + STATUS),
  sections: [{ properties: { titlePage: true, page: { size: { width: 11906, height: 16838 }, margin: { top: 1500, bottom: 1300, left: 1134, right: 1134, header: 600, footer: 560 } } },
    headers: { first: L.mkHeader(process.argv[3]), default: L.mkHeader(process.argv[4]) },
    footers: { first: L.mkFooter(c.shortTitle + '  |  ' + STATUS), default: L.mkFooter(c.shortTitle + '  |  ' + STATUS) }, children }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
