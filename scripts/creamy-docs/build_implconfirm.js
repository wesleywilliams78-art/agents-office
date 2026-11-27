// Implementation confirmation form (Chapter 1.3), dark. usage: node build_implconfirm.js out.docx bg_first.png bg_inner.png [SIGNED OFF]
const run = require('./rollout_common.js');
run({ title: ['IMPLEMENTATION', 'CONFIRMATION FORM'], shortTitle: 'Implementation Confirmation Form', docTitle: 'Creamy Implementation Confirmation Form' }, (L, { SIGNED, STATUS }) => {
  const { C, W } = L;
  const FW = [3400, W - 3400];
  const rows = (a) => a.map((x) => [x, '']);
  return [
    L.callout('PURPOSE', 'The unit’s written confirmation that a change has been put into practice, not just read. The Franchise Owner / Operator completes it within 5 working days of the effective date for every Moderate and Major change. It is Step 3 (implement) of the four-step change process.', C.PINK), L.gap(360),
    L.metaTable([
      ['Category', '1. Introduction'],
      ['Manual chapter', 'Chapter 1.3 — Network rollout and change adoption process'],
      ['Completed by', 'The Franchise Owner / Operator of the unit'],
      ['Returned to', 'Creamy Head Office (Adnan Tasleem), who records it in the Rollout log'],
      ['When', 'Within 5 working days of the effective date. A missing form triggers a Head Office follow-up'],
      ['Status', STATUS],
      ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
    ]),
    L.gap(240),
    L.callout('RELATED', 'Non-adoption found at verification goes to franchisee support (Chapter 6.5). Persistent non-adoption goes to Chapter 6.7. See also the Rollout log and the Change communication template.', C.SOFT),
    L.h1('The form', true),
    L.section('1. The change'),
    L.dataTable(['Detail', 'Entry'], FW, rows(['Unit', 'Franchise Owner / Operator', 'Change reference (from the message)', 'Class (Moderate or Major)', 'Effective date']), 60),
    L.gap(70),
    L.section('2. What the unit has done'),
    L.dataTable(['Question', 'Answer'], FW, rows([
      'Date the change started in the unit', 'Team briefed (who, date)', 'Training or guidance used', 'Daily routines or documents changed',
      'Anything not yet in place, and the date it will be', 'Barriers Head Office should know about']), 60),
    L.gap(70),
    L.section('3. Confirmed'),
    L.dataTable(['', 'Name', 'Signature', 'Date'], [3400, 2400, 2200, W - 8000], [['Franchise Owner / Operator', '', '', '']], 200),

    L.h1('For Head Office'),
    L.note('Completed by Creamy Head Office. Copy the result into the Rollout log.'),
    L.dataTable(['Detail', 'Entry'], FW, rows(['Form received (date)', 'Verification method (audit, spot check or remote check)', 'Verification date and by whom', 'Result (adopted, partly adopted, not adopted)', 'Follow-up needed and by when']), 60),
  ];
});
