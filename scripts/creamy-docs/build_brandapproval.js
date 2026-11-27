// Brand approval request form (Chapter 1.4), dark. usage: node build_brandapproval.js out.docx bg_first.png bg_inner.png [SIGNED OFF]
const run = require('./rollout_common.js');
run({ title: ['BRAND APPROVAL', 'REQUEST FORM'], shortTitle: 'Brand Approval Request Form', docTitle: 'Creamy Brand Approval Request Form', kicker: 'TEMPLATE  |  CHAPTER 1.4' }, (L, { SIGNED, STATUS }) => {
  const { C, W } = L;
  const FW = [3400, W - 3400];
  const rows = (a) => a.map((x) => [x, '']);
  return [
    L.callout('PURPOSE', 'The written request a unit sends to Head Office before it orders, prints, builds or publishes anything that carries the Creamy brand and is not already covered by an approved template. Nothing branded is ordered or printed until Head Office has approved it in writing.', C.PINK), L.gap(360),
    L.metaTable([
      ['Manual chapter', 'Chapter 1.4 Brand standards overview (non-negotiables (k) and (m)) and Chapter 4.1 Brand guidelines'],
      ['Who', 'Completed by the Franchise Owner / Operator and sent to Creamy Head Office (Adnan Tasleem, adnan@creamy.no)'],
      ['Reply', 'In writing within 3 working days. No reply by then: escalate to Adnan'],
      ['Status', STATUS],
      ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
    ]),
    L.h1('When to use this form'),
    L.bullet('New or changed signage, interior colours, décor or layout.'),
    L.bullet('Anything branded that is not on an approved template: vehicles, uniform changes, merchandise, packaging, partner or co-branded material.'),
    L.bullet('Marketing material that does not use an approved template (Chapter 4.2).'),
    L.bullet('A new social media platform in Creamy’s name (Chapter 4.3), or sponsorship above NOK 5,000.'),
    L.gap(80),
    L.callout('NOT FOR DISHES', 'New products, specials, regional dishes and seasonal or promotional items do not use this form. They go through the new-product approval gate and the New product approval form (Chapter 5.2). Only Creamy-approved products are served.', C.SOFT),
    L.gap(80),
    L.callout('BEFORE YOU SEND', 'Use only library logo files and the approved print supplier. Attach a proof or photo. Order, print or publish nothing until you hold written approval.', C.SOFT),

    L.h1('The form', true),
    L.section('1. The request'),
    L.dataTable(['Detail', 'Entry'], FW, rows(['Unit', 'Franchise Owner / Operator', 'Date of request', 'Date you need the answer by']), 80),
    L.gap(70),
    L.section('2. What it is (tick one)'),
    L.dataTable(['Type', 'Tick'], [W - 1200, 1200], [
      ['Signage', '☐'], ['Interior colours, décor or layout', '☐'], ['Vehicle, uniform or merchandise', '☐'], ['Packaging or printed material not on a template', '☐'],
      ['Partner, co-branded or sponsorship material', '☐'], ['New social media platform or account', '☐'], ['Other (say what)', '☐']], 50),
    L.gap(70),
    L.section('3. Details'),
    L.dataTable(['Question', 'Answer'], FW, rows([
      'What is it, in one or two lines', 'Where it will be used or shown', 'Logo files used (name and version from the library)',
      'Supplier or printer, and quantity', 'Proof, photo or quote attached (list)', 'Date you plan to order or publish']), 80),
    L.gap(70),
    L.section('4. Declaration'),
    L.note('I confirm this uses only approved Creamy logo files, colours and templates, and that I will not order, print or publish before I hold written approval from Head Office.'),
    L.dataTable(['', 'Name', 'Signature', 'Date'], [3400, 2400, 2200, W - 8000], [['Franchise Owner / Operator', '', '', '']], 200),

    L.h1('For Head Office', true),
    L.note('Completed by Creamy Head Office and returned to the unit in writing within 3 working days.'),
    L.dataTable(['Detail', 'Entry'], FW, rows(['Request received (date)', 'Decision (approved, approved with changes, not approved)', 'Changes or conditions', 'Reason, if not approved', 'Decided by and date']), 60),
  ];
});
