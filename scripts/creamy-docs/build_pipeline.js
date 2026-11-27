// Franchise Pipeline Tracker. usage: node build_pipeline.js out.docx bg_first.png bg_inner.png [SIGNED OFF]
const fs = require('fs');
const { Document, Packer } = require('docx');
const L = require('./sop_lib.js');
const { C, W } = L;

const SIGNED = process.argv[5] === 'SIGNED OFF';
const c = { title: ['FRANCHISE PIPELINE', 'TRACKER'], shortTitle: 'Franchise Pipeline Tracker' };
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const blank = (n, k) => Array.from({ length: n }, () => Array(k).fill(''));

const children = [
  ...L.titleBlock(c, 60, 'RESOURCE TOOL  |  CHAPTER 1.1 AND 6.4'),
  L.callout('STATUS', SIGNED ? STATUS + '. Reviewed and confirmed by Wesley Williams on 24 November 2026.' : STATUS + '. Awaiting review by Wesley Williams. Not yet signed off.', C.SOFT), L.gap(260),
  L.callout('PURPOSE', 'One place for Head Office to see where every franchise opportunity stands: which cities, which candidates, which sites, and whether each has passed the gates. It keeps growth at the pace the roadmap sets, never faster than selection quality allows.', C.PINK), L.gap(360),
  L.metaTable([
    ['Category', '1. Introduction'],
    ['Manual chapter', 'Chapter 1.1 — Vision & long-term ambition (Standard 7); Chapter 6.4 — Franchisee selection criteria; Territory/exclusivity policy; Readiness criteria for site #2'],
    ['Applies to', 'Creamy Head Office. Prospective franchisees see their own stage only.'],
    ['Tool owner', 'Creamy Head Office (Adnan Tasleem)'],
    ['Status', STATUS],
    ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
  ]),
  L.h1('How to use this tracker'),
  L.numbered('n1', 'Part A says where the pipeline stands against the roadmap. Update it each quarter.'),
  L.numbered('n1', 'Parts B to D follow each city, each candidate and each site through the manual\'s gates. Update a row whenever its stage changes.'),
  L.numbered('n1', 'Part E records every accept or reject with its reasons. Part F is the quarterly review.'),
  L.numbered('n1', 'A row moves forward only when its gate is fully met. There is no partial credit.'),
  L.gap(200),
  L.callout('KEY RULE', 'No site, lease or deposit is discussed with a candidate before Head Office has made its decision (gate 6). No sales or profit figure is promised; candidates see only the modelled range and its assumptions.', C.SOFT),

  L.h1('A. Pipeline against the roadmap', true),
  L.metaTable([['Review date', ''], ['Updated by', ''], ['Next review', '']]),
  L.gap(200),
  L.para('The roadmap is the Head Office position in Chapter 1.1. Franchise pace is planned at 1–2 openings a year in years 1–3, accelerating from year 4.'),
  L.dataTable(['Horizon', 'Franchised target (Chapter 1.1)', 'Open', 'In pipeline', 'Gap'], [1900, 3400, 1300, 1600, W - 8200], [
    ['3 years (c. 2029)', 'About 4 franchised units', '', '', ''],
    ['5 years (c. 2031)', '10 franchised units', '', '', ''],
    ['10 years (c. 2036)', '20 franchised units, then first Swedish sites', '', '', ''],
  ], 160),
  L.gap(240),
  L.callout('STRATEGIC, NOT TACTICAL', 'This tracker shows the shape of the pipeline over years, not the daily chasing of enquiries. Use it to decide whether to speed up recruitment, slow down or fix a constraint: site supply, candidate quality or operational readiness.', C.PINK),

  L.h1('B. City pipeline'),
  L.para('Territories are by city: one franchised location per city by default, with no franchised location within 30 km of another Creamy location, and no overlapping delivery zones. Head Office identifies viable sites in the priority cities before active recruitment, so prospects can be shown real locations. Further cities are those Adnan listed (Askim, Gjøvik, Hamar, Drammen, Tønsberg, Fredrikstad, Skien, Ålesund, Moss); Head Office confirms which apply.'),
  L.dataTable(['City', 'Priority', 'Territory decision', 'Site found', 'Stage and next step'], [1700, 1500, 2300, 1500, W - 7000], [
    ['Bergen', 'Priority', '', '', ''],
    ['Trondheim', 'Priority', '', '', ''],
    ['Stavanger', 'Priority', '', '', ''],
    ['Kristiansand', 'Priority', '', '', ''],
    ['Drammen', 'Further city', '', '', ''],
    ['Fredrikstad', 'Further city', '', '', ''],
  ], 110),

  L.h1('C. Candidate pipeline', true),
  L.para('Every candidate passes seven gates in order. Use a reference, not a full name, in the tracker, and keep the application, funds evidence and background checks in a restricted-access file, handled under Norwegian personal-data rules.'),
  L.dataTable(['Gate', 'What must be true'], [1200, W - 1200], [
    ['1', 'Written application and disclosure received'],
    ['2', 'Screened against the automatic-rejection list'],
    ['3', 'Scored assessment, on the same sheet as every other candidate'],
    ['4', 'Unit-economics review with the candidate, using the site model'],
    ['5', 'Interview and floor trial'],
    ['6', 'Head Office decision (Adnan Tasleem)'],
    ['7', 'Agreement and training'],
  ], 110),
  L.gap(240),
  L.dataTable(['Ref', 'City', 'Gate reached (1–7)', 'Scored on the same sheet', 'Date last moved', 'Next step and owner'], [1000, 1500, 1500, 1700, 1400, W - 7100], blank(7, 6), 170),

  L.h1('D. Site and readiness', true),
  L.para('Each site must pass the site criteria and the territory rules. A franchised site also needs a candidate through gate 6. Mark each area Met or Not met. Any Not met means no commitment.'),
  L.dataTable(['Site / city', 'Site criteria', 'Territory', 'Candidate gates', 'Readiness (site #2 gates)', 'Head Office decision'], [1900, 1400, 1300, 1500, 1800, W - 7900], blank(6, 6), 170),
  L.gap(240),
  L.callout('READINESS GATES', 'Financial, operational, unit economics, people and brand, as set in Chapter 6.4 — Readiness criteria for site #2. A written readiness assessment goes to Head Office before any lease, recruitment or marketing commitment. Franchised sites also show the franchisee\'s own unit economics first.', C.PINK),

  L.h1('E. Decision record'),
  L.para('Record every accept or reject with its reasons against the criteria. The same criteria apply to every candidate.'),
  L.dataTable(['Date', 'Ref and city', 'Decision', 'Reasons against the criteria', 'Decided by'], [1100, 1900, 1400, 3400, W - 7800], blank(6, 5), 190),

  L.h1('F. Quarterly review', true),
  L.para('Head Office answers each question and records any action. Pace never overrides selection quality.'),
  L.dataTable(['Question', 'Answer and action'], [5200, W - 5200], [
    ['Is the franchised count on track with the roadmap horizon, and if not, what is the constraint?', ''],
    ['Has any candidate progressed with a gate unmet or an unscored sheet?', ''],
    ['Has any site, lease or deposit been discussed before gate 6?', ''],
    ['Are the benchmark unit\'s KPIs holding since the last opening?', ''],
    ['Have any candidates dropped out, and what does it tell us about the criteria?', ''],
    ['Is a selection-criteria review due (annually, and after the first two franchise openings)?', ''],
  ], 190),
  L.gap(240),
  L.dataTable(['Quarter', 'Date reviewed', 'Reviewed by', 'Actions agreed'], [1600, 2000, 2400, W - 6000], [
    ['Quarter 1', '', '', ''], ['Quarter 2', '', '', ''], ['Quarter 3', '', '', ''], ['Quarter 4', '', '', ''],
  ], 170),
  L.note('Related: Chapter 1.1 — Vision & long-term ambition; Chapter 2.1 — Site selection criteria; Chapter 6.4 — Franchisee selection criteria, Territory/exclusivity policy and Readiness criteria for site #2; Annual Strategic Plan Template. Questions go to Creamy Head Office.'),
];

const doc = new Document({ ...L.docBase('Creamy Franchise Pipeline Tracker ' + STATUS),
  sections: [{ properties: { titlePage: true, page: { size: { width: 11906, height: 16838 }, margin: { top: 1500, bottom: 1300, left: 1134, right: 1134, header: 600, footer: 560 } } },
    headers: { first: L.mkHeader(process.argv[3]), default: L.mkHeader(process.argv[4]) },
    footers: { first: L.mkFooter(c.shortTitle + '  |  ' + STATUS), default: L.mkFooter(c.shortTitle + '  |  ' + STATUS) }, children }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
