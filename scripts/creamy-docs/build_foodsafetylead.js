// Unit Food Safety Lead sheet TEMPLATE (Chapter 1.3), printable white. usage: node build_foodsafetylead.js out.docx [SIGNED OFF]
const fs = require('fs');
const { Document, Packer, Paragraph } = require('docx');
const L = require('./sop_lib_light.js');
const { C, W } = L;
const SIGNED = process.argv[3] === 'SIGNED OFF';
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const blank = (n, k) => Array.from({ length: n }, () => Array(k).fill(''));
const FW = [3000, W - 3000];
const lead = [
  ['Name', ''], ['Job title at this unit', ''], ['Phone (answered on shift)', ''], ['Email', ''],
  ['Date appointed', ''], ['Food safety training: course and date', ''], ['Next refresher due', ''],
];
const cover = [['Name', ''], ['Job title at this unit', ''], ['Phone', '']];
const children = [
  L.gap(120),
  ...L.titleBlock({ title: ['UNIT FOOD', 'SAFETY LEAD'] }, 44, 'TEMPLATE  |  CHAPTER 1.3').slice(0, 2),
  L.dataTable(['Unit', 'Franchise Owner / Operator', 'Last updated', 'Updated by'], [2600, 3000, 2000, W - 7600], blank(1, 4), 260),
  L.gap(60),
  L.section('The person in charge of food safety at this unit'),
  L.note('One named person. They run the IK-mat folder, review it weekly and correct deviations within 24 hours. The Franchise Owner / Operator stays accountable.'),
  L.dataTable(['Detail', 'Entry'], FW, lead, 110),
  L.gap(60),
  L.section('Who covers when the lead is away'),
  L.dataTable(['Detail', 'Entry'], FW, cover, 110),
  L.gap(60),
  L.section('Confirmed'),
  L.dataTable(['', 'Name', 'Signature', 'Date'], [3000, 2600, 2400, W - 8000],
    [['Food safety lead', '', '', ''], ['Franchise Owner / Operator', '', '', '']], 200),

  new Paragraph({ pageBreakBefore: true, spacing: { after: 0 }, children: [] }),
  L.section('Changes of lead'),
  L.note('Write a new line each time the lead or the cover changes. Tell Head Office the same day, then update page 1 and reprint it.'),
  L.dataTable(['Date', 'Previous lead', 'New lead', 'Reason', 'Head Office told'], [1300, 2000, 2000, 2800, W - 8100], blank(12, 5), 200),
  L.gap(100),
  L.note('Display this sheet at the front of the IK-mat folder, so a Mattilsynet inspector sees who is responsible. Keep the superseded copies in the folder for 2 years.'),

  L.h1('About this template', true),
  L.callout('STATUS', SIGNED ? STATUS + '. Reviewed and confirmed by Wesley Williams on 24 November 2026.' : STATUS + '. Awaiting review by Wesley Williams. Not yet signed off.', C.SOFT), L.gap(200),
  L.callout('PURPOSE', 'One sheet that says who is in charge of food safety at a unit, and who covers when they are away. Anyone on shift, and any inspector, can see the answer without searching. Each unit names its own person, so the sheet is blank until the Franchise Owner / Operator fills it in.', C.PINK), L.gap(240),
  L.metaTable([
    ['Category', '1. Introduction'],
    ['Manual chapter', 'Chapter 1.3 — How to use this manual. Supports Chapters 3.6 (HACCP and food safety procedures) and 5.6'],
    ['Head Office sets', 'The layout and what the lead is responsible for'],
    ['Each unit sets', 'The name of its food safety lead and cover. This can be any suitable person the Franchise Owner / Operator appoints, for example the Operations Manager or the owner’s partner. It can change as the business changes'],
    ['Owner', 'The Franchise Owner / Operator appoints the lead and keeps the sheet current'],
    ['Printing', 'Print pages 1 and 2 on white paper. Page 3 stays with the manual'],
    ['Status', STATUS],
    ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
  ]),
  L.h1('What the lead does'),
  L.numbered('n1', 'Runs the IK-mat (internal control) folder and reviews it every week.'),
  L.numbered('n1', 'Corrects any deviation within 24 hours and records what was done.'),
  L.numbered('n1', 'Makes sure fridge and freezer temperatures are logged twice a day, and cleaning sheets are signed.'),
  L.numbered('n1', 'Hosts or briefs whoever hosts a Mattilsynet visit, and tells the Franchise Owner / Operator and Head Office the same day.'),
  L.numbered('n1', 'Keeps food safety training and allergen sign-offs up to date for every team member.'),
  L.h1('How to use the sheet'),
  L.numbered('n2', 'Choose the lead and a person to cover. Pick people who are on site most days and who have done food safety training.'),
  L.numbered('n2', 'Fill in page 1, then both sign it. Display it at the front of the IK-mat folder.'),
  L.numbered('n2', 'When the lead changes, add a line to page 2, update page 1 and reprint. Tell Head Office the same day.'),
  L.numbered('n2', 'Check the sheet at each quarterly Head Office audit.'),
];
const doc = new Document({ ...L.docBase('Creamy Unit Food Safety Lead ' + STATUS),
  sections: [{ properties: { titlePage: true, page: { size: { width: 11906, height: 16838 }, margin: { top: 1300, bottom: 1100, left: 1134, right: 1134, header: 500, footer: 460 } } },
    headers: { first: L.mkHeader(), default: L.mkHeader() },
    footers: { first: L.mkFooter('Food Safety Lead  |  ' + STATUS), default: L.mkFooter('Food Safety Lead  |  ' + STATUS) }, children }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
