// Escalation log v1.1 (Chapter 3.2), printable white, landscape log page + portrait guidance. usage: node build_esclog.js out.docx [SIGNED OFF]
const fs = require('fs');
const { Document, Packer, Paragraph, PageOrientation, SectionType } = require('docx');
const L = require('./sop_lib_light.js');
const { C, W } = L;
const SIGNED = process.argv[3] === 'SIGNED OFF';
const STATUS = SIGNED ? 'SIGNED OFF v1.1' : 'DRAFT v1.1';
const blank = (n, k) => Array.from({ length: n }, () => Array(k).fill(''));
const LW = 14570;
const logCols = [1100, 1100, 2800, 1300, 800, 1500, 1000, 1300, 2470, 1200];
const margin = { top: 1300, bottom: 1100, left: 1134, right: 1134, header: 500, footer: 460 };

const logPage = [
  L.gap(60),
  ...L.titleBlock({ title: ['ESCALATION LOG'] }, 44, 'PRINT AND KEEP  |  CHAPTER 3.2').slice(0, 2),
  L.dataTable(['Unit', 'Operations Manager', 'Month'], [5000, 5000, LW - 10000], blank(1, 3), 200),
  L.gap(60),
  L.note('Log every matter at Level 3 and above, and anything you are unsure about. Phone Head Office within 1 hour for an allergen reaction, illness allegation, Mattilsynet or Arbeidstilsynet contact, a Mattilsynet result other than a smiley, or media interest. Anything else Level 5: same day. Open over 24 hours: move it up one level. Open over 48 hours: Head Office.'),
  L.dataTable(['Date', 'Time raised', 'Issue', 'Raised by', 'Level', 'Who was told (name)', 'Time told', 'Head Office phoned (time)', 'Outcome', 'Closed (initials, date)'], logCols, blank(7, 10), 185),
];
const guidance = [
  L.h1('About this log'),
  L.callout('STATUS', SIGNED ? STATUS + '. Reviewed and confirmed by Wesley Williams on 24 November 2026. Replaces v1.0.' : STATUS + '. Awaiting review by Wesley Williams. Not yet signed off. Replaces v1.0.', C.SOFT), L.gap(100),
  L.callout('PURPOSE', 'One record at the unit of every matter that goes above the shift, so nothing sits overnight and Head Office can see the pattern. It is the single escalation log for the manual: Chapters 1.3, 3.2, 4.3 and 5.7 all use it.', C.PINK), L.gap(120),
  L.metaTable([
    ['Category', '3. People'],
    ['Manual chapter', 'Chapter 3.2 — Roles and responsibilities. Used by Chapters 1.3 (queries open over 48 hours), 4.3 (reviews and social escalations) and 5.7 (escalation thresholds and complaints)'],
    ['Kept by', 'The Operations Manager, one sheet a month. Head Office checks it every quarter. Also use it for a manual question open over 48 hours at the unit'],
    ['Printing and keeping', 'Print page 1 on white A4, landscape. Keep each sheet for the legally required period: these are due-diligence records'],
    ['Status', STATUS],
    ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
  ]),
  L.h1('The levels (Chapter 5.7)'),
  L.dataTable(['Level', 'Who', 'Examples'], [1300, 3000, W - 4300], [
    ['3', 'Operations Manager', 'Refund above Shift Leader limit, written or review complaint, supplier or equipment problem'],
    ['4', 'Franchise Owner / Operator', 'Illness, allergen reaction, foreign body, legal threat, discrimination, media risk, any regulator contact. Within 1 hour'],
    ['5', 'Creamy Head Office', 'Brand-wide, media, legal claim, enforcement. Adnan Tasleem, adnan@creamy.no, +47 45131313'],
  ], 60),
  L.h1('How to use the log'),
  L.numbered('n1', 'Secure the guest or the situation first. Call 113 before anything else for serious injury or a suspected severe allergic reaction.'),
  L.numbered('n1', 'Write the date, the time and a one-line issue. Say who raised it.'),
  L.numbered('n1', 'Write the level reached, who you told, and the time you told them. Level 4 matters reach the Franchise Owner / Operator within 1 hour.'),
  L.numbered('n1', 'For the Head Office triggers, phone within 1 hour and write the time in the Head Office box.'),
  L.numbered('n1', 'An open matter moves up one level after 24 hours and reaches Head Office after 48. When it is resolved, write the outcome and close it with your initials and the date.'),
];
const common = { headers: { first: L.mkHeader(), default: L.mkHeader() },
  footers: { first: L.mkFooter('Escalation Log  |  ' + STATUS), default: L.mkFooter('Escalation Log  |  ' + STATUS) } };
const doc = new Document({ ...L.docBase('Creamy Escalation Log ' + STATUS), sections: [
  { properties: { page: { size: { width: 11906, height: 16838, orientation: PageOrientation.LANDSCAPE }, margin } }, ...common, children: logPage },
  { properties: { type: SectionType.NEXT_PAGE, page: { size: { width: 11906, height: 16838 }, margin } }, ...common, children: guidance },
] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
