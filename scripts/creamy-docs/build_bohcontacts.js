// Back-of-house contact sheet TEMPLATE (Chapter 1.3), printable white. usage: node build_bohcontacts.js out.docx [SIGNED OFF]
const fs = require('fs');
const { Document, Packer, Paragraph } = require('docx');
const L = require('./sop_lib_light.js');
const { C, W } = L;
const SIGNED = process.argv[3] === 'SIGNED OFF';
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const ho = ['Creamy Head Office: Adnan Tasleem', '+47 45131313'];
const blank = (n) => Array.from({ length: n }, () => ['', '', '', '']);
const HW = [2300, 2800, 1700, W - 6800];

const brand = [
  ['Head Office escalation', ho[0], ho[1], 'adnan@creamy.no. Anything you cannot settle at the unit'],
  ['Brand, marketing, food safety', ho[0], ho[1], 'Allergen reaction or illness allegation: phone within 1 hour'],
  ['Till (EPOS)', 'Ninito', '', 'Till and Z-report faults. Support line from Head Office'],
  ['Rota (Planday)', 'Planday', '', 'Rota and hours. Support line from Head Office'],
  ['Operating system', 'Runwell', '', 'Manual, checklists, logs. Support line from Head Office'],
  ['Waffle and crepe machines', 'Vaffelprinsen AS', '', 'Machine faults and mix orders'],
  ['Ingredients', 'Asko', '', 'Approved supplier. Account from Head Office'],
  ['Ingredients', 'Solberg og Hansen', '', 'Approved supplier. Account from Head Office'],
  ['Drinks', 'Coca-Cola', '', 'Approved supplier. Account from Head Office'],
  ['Packaging', 'Tingstad', '', 'Approved supplier. Account from Head Office'],
  ['Fit-out and equipment', 'Tur-nor Impex', '90424242', 'post@turnorstore.no. Kitchen and interior'],
];
const local = [
  ['Shopfitter', '', '', ''], ['Handyman', '', '', ''], ['Electrician', '', '', ''], ['Plumber', '', '', ''],
  ['Refrigeration engineer', '', '', ''], ['Ventilation and extraction', '', '', ''],
  ['Pest control', '', '', 'Head Office suggestion: Tingstad Skadedyrkontroll (Strømmen, Grønland)'],
  ['Waste and cleaning contractor', '', '', ''], ['Landlord / building contact', '', '', ''],
  ['', '', '', ''], ['', '', '', ''], ['', '', '', ''],
];
const children = [
  L.gap(120),
  ...L.titleBlock({ title: ['BACK-OF-HOUSE', 'CONTACT SHEET'] }, 44, 'TEMPLATE  |  CHAPTER 1.3').slice(0, 2),
  L.dataTable(['Unit', 'Franchise Owner / Operator', 'Last updated', 'Updated by'], [2600, 3000, 2000, W - 7600], blank(1), 260),
  L.gap(140),
  L.section('Set by Creamy Head Office'),
  L.note('Keep these as printed. If a number here is wrong or missing, tell Head Office. Do not change it yourself.'),
  L.dataTable(['Who', 'Name / company', 'Phone', 'Use for'], HW, brand, 95),

  new Paragraph({ pageBreakBefore: true, spacing: { after: 0 }, children: [] }),
  L.section('Chosen by you, for this unit'),
  L.note('Choose your own trades and write them in. Use someone you trust and who can come at short notice.'),
  L.dataTable(['Trade', 'Company / name', 'Phone', 'Account, ref. or notes'], HW, local, 200),
  L.gap(100),
  L.note('Display in the back of house and keep a copy in the Operations Manager’s phone. For emergency services, the call order and your own team, see the Emergency Contact List (Chapter 3.2). For regulators and escalation levels, see the Head Office and Regulator Contact Sheet (Chapter 5.7). Update within 5 working days of any change.'),

  L.h1('About this template', true),
  L.callout('STATUS', SIGNED ? STATUS + '. Reviewed and confirmed by Wesley Williams on 24 November 2026.' : STATUS + '. Awaiting review by Wesley Williams. Not yet signed off.', C.SOFT), L.gap(200),
  L.callout('PURPOSE', 'One sheet in the back of house, so anyone on shift can reach the right person for a system fault, a supplier problem or a repair without searching for it. Head Office fills in the part that is the same for every unit. You fill in the part that is yours.', C.PINK), L.gap(240),
  L.metaTable([
    ['Category', '1. Introduction'],
    ['Manual chapter', 'Chapter 1.3 — How to use this manual. Supports Chapters 2.4, 3.2, 5.4, 5.6, 5.7 and 5.8'],
    ['Head Office sets', 'The brand-level block: Head Office, systems and the approved supplier chain. Reissued whenever a provider or supplier changes'],
    ['Each unit sets', 'The local block: shopfitter, handyman, electrician, plumber, refrigeration, ventilation, pest control, waste, landlord and any others you use'],
    ['Owner', 'The Operations Manager keeps the sheet current. Head Office reissues the brand block'],
    ['Printing', 'Print pages 1 and 2 on white paper, in the back of house. Page 3 stays with the manual'],
    ['Status', STATUS],
    ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
  ]),
  L.h1('How to use the sheet'),
  L.numbered('n1', 'Print and display it in the back of house, where everyone on shift can see it.'),
  L.numbered('n1', 'Fill in the local block with your own trades. Write the company, a phone number that is answered out of hours, and any account or reference number.'),
  L.numbered('n1', 'Check the Head Office block against the copy Head Office issued. Report any missing number to Head Office the same day.'),
  L.numbered('n1', 'Update the sheet within 5 working days of any change and write the date in the box on page 1. Replace the printed copy.'),
  L.numbered('n1', 'Review the whole sheet every quarter, and again after any supplier or provider change.'),
];
const doc = new Document({ ...L.docBase('Creamy Back-of-House Contact Sheet ' + STATUS),
  sections: [{ properties: { titlePage: true, page: { size: { width: 11906, height: 16838 }, margin: { top: 1300, bottom: 1100, left: 1134, right: 1134, header: 500, footer: 460 } } },
    headers: { first: L.mkHeader(), default: L.mkHeader() },
    footers: { first: L.mkFooter('Contact Sheet  |  ' + STATUS), default: L.mkFooter('Contact Sheet  |  ' + STATUS) }, children }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
