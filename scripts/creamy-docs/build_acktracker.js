// Franchisee acknowledgement tracker (Chapter 1.3), dark. usage: node build_acktracker.js out.docx bg_first.png bg_inner.png [SIGNED OFF]
const run = require('./rollout_common.js');
run({ title: ['FRANCHISEE', 'ACKNOWLEDGEMENT TRACKER'], shortTitle: 'Franchisee Acknowledgement Tracker', docTitle: 'Creamy Franchisee Acknowledgement Tracker', kicker: 'RESOURCE LOG  |  CHAPTER 1.3' }, (L, { SIGNED, STATUS }) => {
  const { C, W } = L;
  const blank = (n, k) => Array.from({ length: n }, () => Array(k).fill(''));
  return [
    L.callout('PURPOSE', 'Head Office issues every update to every unit. This tracker shows which Franchise Owner / Operator has confirmed receipt, and chases the ones who have not. Receipt is not the same as doing the work: implementation is tracked on the Rollout log.', C.PINK), L.gap(360),
    L.metaTable([
      ['Category', '1. Introduction'],
      ['Manual chapter', 'Chapter 1.3 — Update/version control process. Linked to the Master Changelog and the Rollout log'],
      ['Kept by', 'Creamy Head Office (Adnan Tasleem)'],
      ['Standard', 'Each Franchise Owner / Operator acknowledges receipt of every update in writing (email is acceptable) within 5 working days of issue'],
      ['Target', '100% of units, every update'],
      ['Status', STATUS],
      ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
    ]),
    L.h1('How to keep this tracker'),
    L.numbered('n1', 'When an update is issued, add one row for each unit. Write the version from the Master Changelog and the date issued.'),
    L.numbered('n1', 'When the Franchise Owner / Operator replies, write the date received. Mark Yes if it was within 5 working days of issue, No if not.'),
    L.numbered('n1', 'No reply by day 6: chase the same day and write the date in the Chased box.'),
    L.numbered('n1', 'Second miss for the same unit: escalate to franchisee support (Chapter 6.5) and write the date in the Escalated box.'),
    L.numbered('n1', 'Moderate and Major changes also need the Implementation confirmation form. Record that on the Rollout log, not here.'),

    L.h1('The tracker', true),
    L.dataTable(['Ver.', 'Issued', 'Unit', 'Owner / Operator', 'Received', 'In 5 days', 'Chased', 'Escalated'], [800, 1100, 1300, 1900, 1150, 900, 1100, W - 8250], blank(14, 8), 120),
    L.note('One row per unit per update. Newest at the bottom.'),
    L.gap(160),
    L.callout('RELATED', 'Master Changelog and Archive (the version issued), Rollout log, Change communication template and the Implementation confirmation form. Questions go to Creamy Head Office.', C.SOFT),
  ];
});
