// Signage Order Form (Chapter 2.2), printable white: page 1 the unit's order, page 2 consent, Head Office order and installation.
// Rules printed are the manual's 2.2, 1.4 and 4.1 wording only. No costs. No sizes or materials: Head Office confirms them.
// usage: node build_signorder.js outDir DRAFT|"SIGNED OFF"
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph } = require('docx');
const L = require('./sop_lib_light.js');
const { C, W, r } = L;
const OUT = process.argv[2];
const SIGNED = process.argv[3] === 'SIGNED OFF';
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const NAME = 'Signage Order Form';

const heading = (title, sub, pageBreakBefore = false) => [
  new Paragraph({ pageBreakBefore, spacing: { before: 0, after: 40 }, children: [r(title.toUpperCase(), { size: 34, bold: true, color: C.WHITE })] }),
  new Paragraph({ spacing: { after: 140 }, border: { bottom: { style: 'single', size: 18, color: C.PINK, space: 8 } },
    children: [r(sub, { size: 17, color: C.PINK, bold: true, characterSpacing: 40 })] }),
];
const fields = (labels, pad = 80) => L.dataTable(['Detail', 'Entry'], [3600, W - 3600], labels.map((t) => [t, '']), pad);
const BOX = '☐';
const YN = BOX + ' Yes   ' + BOX + ' No';
const rulePoint = (t) => new Paragraph({ numbering: { reference: 'bul', level: 0 }, spacing: { after: 30, line: 252 }, children: [r(t, { size: 19 })] });
const ticks = (names) => L.para(names.map((n) => BOX + '  ' + n).join('          '), { spacing: { after: 90 } });

const order = [
  ...heading(NAME, 'CHAPTER 2.2  |  SENT TO CREAMY HEAD OFFICE BY THE FRANCHISE OWNER / OPERATOR'),
  L.callout('HEAD OFFICE ONLY', 'All signage is ordered, bought and installed through Creamy Head Office. Do not commission a sign from any other supplier.', C.PINK, 100),
  L.section('The unit'),
  fields(['Unit', 'Address', 'Franchise Owner / Operator', 'Contact for site access (name, phone)', 'Planned opening date (new unit)', 'Date sent to Head Office'], 70),
  L.section('Reason (tick one)'),
  ticks(['New unit opening', 'Replacement', 'Additional or changed sign']),
  ticks(['Repair: send within 2 working days of finding the fault']),
  L.section('Signs needed'),
  L.dataTable(['Sign type', 'Qty', 'Position', 'Space (W × H, mm)'], [3600, 800, 3138, 2100], [
    ['External sign, illuminated', '', '', ''],
    ['External sign, non-illuminated', '', '', ''],
    ['Window vinyl', '', '', ''],
    ['Internal wall graphic', '', '', ''],
    ['Packaging display', '', '', ''],
    ['Other (name it):', '', '', ''],
  ], 150),
  L.note('Colours are black and pink only. Head Office confirms the type, size and material of each sign. Attach a photo of each position.'),
  L.section('Fault, change or other detail'),
  L.dataTable(['What is wrong, what is changing, or anything Head Office should know'], [W], [[''], [''], ['']], 130),
];

const approval = [
  ...heading('Consent and order', 'CONSENT, HEAD OFFICE ORDER AND INSTALLATION', true),
  L.section('Before ordering: any sign outside the unit'),
  L.dataTable(['Check', 'Entry'], [4700, W - 4700], [
    ['Does this order include a sign outside?', YN],
    ['Need for municipal permission checked (date, result)', ''],
    ['Application made (date, reference)', ''],
    ['Permission received (date, reference)', ''],
    ['Landlord consent confirmed in the lease (clause)', ''],
  ], 60),
  L.note('Check the need for municipal permission before ordering. The application is the Franchise Owner / Operator’s responsibility, with Head Office support.'),
  L.section('Franchise Owner / Operator confirmation'),
  L.para('I will pay for this signage, obtain landlord and municipal consent, and provide site access for installation.', { keepNext: true, spacing: { after: 80 } }),
  L.dataTable(['Name', 'Signature', 'Date'], [3900, 3700, W - 7600], [['', '', '']], 110),
  L.section('Head Office order'),
  L.dataTable(['Head Office', 'Entry'], [4700, W - 4700], [
    ['Order accepted', YN],
    ['Type, size and material confirmed, artwork supplied', ''],
    ['Reason if not accepted', ''],
    ['Order placed (date)', ''],
    ['Installation date', ''],
    ['Name and signature', ''],
  ], 60),
  L.section('After installation'),
  L.dataTable(['Check', 'Entry'], [4700, W - 4700], [
    ['Installed (date)', ''],
    ['New unit: installed at least 3 weeks before opening', YN],
    ['All lit and undamaged (Operations Manager, date)', ''],
  ], 60),
  L.section('Rules that apply'),
  rulePoint('A new sign design or use not covered by an approved template needs a Brand Approval Request Form first. Head Office responds within 3 working days.'),
  rulePoint('Logo and brand assets are used only as supplied by Head Office.'),
  rulePoint('External signs and window branding are in place at least 3 weeks before opening, so the launch campaign can start.'),
  rulePoint('The Operations Manager checks signage condition weekly. Unapproved signage is removed at the unit’s expense.'),
  L.note(SIGNED ? STATUS + '. Signed off by Wesley Williams, 27 November 2026.' : STATUS + '. Awaiting review. Not yet signed off.'),
];

const doc = new Document({ ...L.docBase('Creamy ' + NAME + ' ' + STATUS), sections: [{
  properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1150, bottom: 850, left: 1134, right: 1134, header: 450, footer: 380 } } },
  headers: { default: L.mkHeader() }, footers: { default: L.mkFooter(NAME + '  |  ' + STATUS) },
  children: [...order, ...approval],
}] });
fs.mkdirSync(OUT, { recursive: true });
const file = path.join(OUT, '2.2 Creamy ' + NAME + ' v1.0 ' + (SIGNED ? 'SIGNED OFF' : 'DRAFT') + '.docx');
Packer.toBuffer(doc).then((b) => { fs.writeFileSync(file, b); console.log('written', file); });
