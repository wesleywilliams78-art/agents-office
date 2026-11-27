// Remake Log (Chapter 3.2), printable white version. usage: node build_remakelog.js out.docx [SIGNED OFF]
const fs = require('fs');
const { Document, Packer } = require('docx');
const L = require('./sop_lib_light.js');
const { C, W } = L;

const SIGNED = process.argv[3] === 'SIGNED OFF';
const c = { title: ['CREAMY REMAKE LOG', ''], shortTitle: 'Remake Log' };
const STATUS = SIGNED ? 'SIGNED OFF v1.2' : 'DRAFT v1.2';
const blank = (n, k) => Array.from({ length: n }, () => Array(k).fill(''));

const children = [
  L.gap(120),
  ...L.titleBlock({ title: ['REMAKE LOG', ''] }, 44, 'WEEKLY SHEET  |  CHAPTER 3.2').slice(0, 1),
  L.dataTable(['Week commencing', 'Unit', 'Shift Leader'], [3200, 3200, W - 6400], blank(1, 3), 300),
  L.gap(160),
  L.callout('RULE', 'Remake first, without debate, whenever a guest complains or a product fails the specification. Then tell the Shift Leader and log it here. Zero remakes in a week is a warning sign, not a good result.', C.PINK, 110),
  L.gap(160),
  L.dataTable(['Date', 'Time', 'Product', 'Reason', 'Remade by', 'SL told', 'Own mistake', 'Notes / coaching'], [880, 760, 1400, 1400, 1150, 800, 1250, W - 7640], blank(12, 8), 205),
  L.gap(100),
  L.note('Reason: complaint, taste, temperature, portion, presentation or other. SL told: tick once the Shift Leader knows. Own mistake: Y or N. The Operations Manager reviews this sheet every week. Head Office: Adnan Tasleem, adnan@creamy.no, +47 45131313.'),

  L.h1('About this log', true),
  L.callout('STATUS', SIGNED ? STATUS + '. Reviewed and confirmed by Wesley Williams on 24 November 2026.' : STATUS + '. Printable white version of v1.1. Awaiting review by Wesley Williams. Not yet signed off.', C.SOFT), L.gap(200),
  L.callout('PURPOSE', 'A remade dessert costs less than a bad review. This log records every remake so the team can see what goes wrong and fix it at the source. A mistake that is reported is thanked, fixed together and used for coaching. It is never a conduct matter.', C.PINK), L.gap(240),
  L.metaTable([
    ['Category', '3. People'],
    ['Manual chapter', 'Chapter 3.2 — Roles & responsibilities. Also used in Chapter 1.2 — Values in action (the remake and mistake rules), Chapter 3.5 and Chapter 5.5'],
    ['Completed by', 'The Team Member who remakes, with the Shift Leader. Reviewed every week by the Operations Manager'],
    ['Kept', 'One sheet per unit per week. Retain for the legally required period (due-diligence records)'],
    ['Printing', 'Print page 1 for each week, on white paper. Page 2 is the guidance and stays with the manual'],
    ['Status', STATUS],
    ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
  ]),
  L.h1('How to use the log'),
  L.numbered('n1', 'Remake first. Whenever a guest complains, or a product fails the specification on taste, temperature, portion or presentation, remake it immediately and without debate. You do not need to ask a manager.'),
  L.numbered('n1', 'Then tell the Shift Leader and log it: date, time, product, reason and who remade it.'),
  L.numbered('n1', 'If the remake is because of your own mistake, tick Own mistake. You will be thanked, and you fix it together. The cost is recorded as waste, never a reason to under-portion.'),
  L.numbered('n1', 'The Operations Manager reviews the log every week as quality data (training gap, supplier, equipment), not as blame.'),
];

const doc = new Document({ ...L.docBase('Creamy Remake Log ' + STATUS),
  sections: [{ properties: { titlePage: true, page: { size: { width: 11906, height: 16838 }, margin: { top: 1300, bottom: 1100, left: 1134, right: 1134, header: 500, footer: 460 } } },
    headers: { first: L.mkHeader(), default: L.mkHeader() },
    footers: { first: L.mkFooter(c.shortTitle + '  |  ' + STATUS), default: L.mkFooter(c.shortTitle + '  |  ' + STATUS) }, children }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
