// Contractor Approval Form (Chapter 2.2), printable white: page 1 the unit's request, page 2 Head Office check and decision.
// Rules printed are the manual's 2.2 and 5.6 wording only. No costs.
// usage: node build_contractor.js outDir DRAFT|"SIGNED OFF"
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph } = require('docx');
const L = require('./sop_lib_light.js');
const { C, W, r } = L;
const OUT = process.argv[2];
const SIGNED = process.argv[3] === 'SIGNED OFF';
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const NAME = 'Contractor Approval Form';

const heading = (title, sub, pageBreakBefore = false) => [
  new Paragraph({ pageBreakBefore, spacing: { before: 0, after: 40 }, children: [r(title.toUpperCase(), { size: 34, bold: true, color: C.WHITE })] }),
  new Paragraph({ spacing: { after: 140 }, border: { bottom: { style: 'single', size: 18, color: C.PINK, space: 8 } },
    children: [r(sub, { size: 17, color: C.PINK, bold: true, characterSpacing: 40 })] }),
];
const fields = (labels, pad = 80) => L.dataTable(['Detail', 'Entry'], [3600, W - 3600], labels.map((t) => [t, '']), pad);
const BOX = '☐';
const rulePoint = (t) => new Paragraph({ numbering: { reference: 'bul', level: 0 }, spacing: { after: 30, line: 252 }, children: [r(t, { size: 19 })] });
const ticks = (names) => L.para(names.map((n) => BOX + '  ' + n).join('          '), { spacing: { after: 90 } });

const request = [
  ...heading(NAME, 'CHAPTER 2.2  |  ONE FORM FOR EACH CONTRACTOR'),
  L.callout('BEFORE ANY ENGAGEMENT', 'A contractor must be qualified for the work and approved in writing by Head Office before being engaged. Do not book work, place an order or let the contractor start until Head Office has signed the decision on page 2.', C.PINK, 100),
  L.section('The unit'),
  fields(['Unit', 'Franchise Owner / Operator', 'Date sent to Head Office']),
  L.section('The contractor'),
  fields(['Company name', 'Organisation number', 'Address', 'Contact name', 'Phone', 'Email']),
  L.section('Trade (tick one)'),
  ticks(['Electrician', 'Ventilation', 'Plumbing', 'Refrigeration service', 'Pest control']),
  ticks(['Other (name it): ______________________________']),
  L.section('The work'),
  fields(['What the contractor will do', 'Equipment or area affected', 'Planned start date', 'One job, or a continuing service', 'Listed supplier this replaces, if any', 'Why this contractor'], 180),
];

const decision = [
  ...heading('Check and decision', 'EVIDENCE FROM THE FRANCHISE OWNER / OPERATOR, DECISION BY CREAMY HEAD OFFICE', true),
  L.section('Evidence that the contractor is qualified (attach copies)'),
  L.dataTable(['Evidence', 'Reference or number', 'Valid until', 'Seen'], [4100, 2900, 1700, 938], [
    ['Qualification, certificate or training for this work', '', '', BOX],
    ['Registration, where the trade requires it (electricians must be registered)', '', '', BOX],
    ['Other evidence supplied', '', '', BOX],
  ], 60),
  L.section('Request confirmed'),
  L.para('I confirm these details are accurate, and that this contractor has not been engaged and will not be engaged before Head Office approves in writing.', { keepNext: true, spacing: { after: 100 } }),
  L.dataTable(['Franchise Owner / Operator', 'Signature', 'Date'], [3900, 3700, W - 7600], [['', '', '']], 130),
  L.section('Head Office decision'),
  L.dataTable(['Check or decision', 'Entry'], [3600, W - 3600], [
    ['Qualified for this work', BOX + '  Yes      ' + BOX + '  No'],
    ['Decision', BOX + '  Approved      ' + BOX + '  Not approved'],
    ['What the approval covers', ''],
    ['Conditions, or reason if not approved', ''],
    ['Head Office name', ''],
    ['Signature', ''],
    ['Date', ''],
  ], 60),
  L.note('The signed decision is the written approval. Keep this form and the evidence in the unit’s file of service contracts and warranties.'),
  L.section('Rules that apply'),
  rulePoint('Electrical work is done only by a qualified, registered electrician. Fixed equipment is installed by qualified professionals.'),
  rulePoint('Ventilation is specified by a qualified professional against TEK17 and local requirements before purchase.'),
  rulePoint('Fit-out, equipment and furniture come from Tur-nor Impex, the approved supplier. Any alternative needs written Head Office approval.'),
  rulePoint('Signage is ordered only through Head Office. Do not use this form to appoint a sign supplier.'),
  rulePoint('Head Office may remove a supplier from the approved list if quality or delivery fails. The Operations Manager reports installation and service issues.'),
  L.note(SIGNED ? STATUS + '. Signed off by Wesley Williams, 27 November 2026.' : STATUS + '. Awaiting review. Not yet signed off.'),
];

const doc = new Document({ ...L.docBase('Creamy ' + NAME + ' ' + STATUS), sections: [{
  properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1150, bottom: 850, left: 1134, right: 1134, header: 450, footer: 380 } } },
  headers: { default: L.mkHeader() }, footers: { default: L.mkFooter(NAME + '  |  ' + STATUS) },
  children: [...request, ...decision],
}] });
fs.mkdirSync(OUT, { recursive: true });
const file = path.join(OUT, '2.2 Creamy ' + NAME + ' v1.0 ' + (SIGNED ? 'SIGNED OFF' : 'DRAFT') + '.docx');
Packer.toBuffer(doc).then((b) => { fs.writeFileSync(file, b); console.log('written', file); });
