// Rollout log (Chapter 1.3), dark. usage: node build_rolloutlog.js out.docx bg_first.png bg_inner.png [SIGNED OFF]
const run = require('./rollout_common.js');
run({ title: ['ROLLOUT', 'LOG'], shortTitle: 'Rollout Log', docTitle: 'Creamy Rollout Log', kicker: 'RESOURCE LOG  |  CHAPTER 1.3' }, (L, { SIGNED, STATUS }) => {
  const { C, W } = L;
  const blank = (n, k) => Array.from({ length: n }, () => Array(k).fill(''));
  return [
    L.callout('PURPOSE', 'One record of every Moderate and Major change to the manual or the way units work, from the day it is announced to the day Head Office has checked it is being done. A unit can acknowledge an update and still not change what it does. This log shows where each change really stands.', C.PINK), L.gap(360),
    L.metaTable([
      ['Category', '1. Introduction'],
      ['Manual chapter', 'Chapter 1.3 — Network rollout and change adoption process. Linked to the Master Changelog, the Change communication template and the Implementation confirmation form'],
      ['Kept by', 'Creamy Head Office (Adnan Tasleem): classifies changes, prepares materials, tracks confirmation and verification'],
      ['What goes in', 'Every Moderate or Major change. Minor changes (wording only) are communicated and recorded in the Master Changelog only'],
      ['Status', STATUS],
      ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
    ]),
    L.h1('How to keep this log'),
    L.numbered('n1', 'Give the change a reference and class it: Minor (wording only), Moderate (new or amended procedure) or Major (new system or regulatory change). Use the Master Changelog version as the reference, for example v1.4 plus a letter if one version holds several changes.'),
    L.numbered('n1', 'Communicate with the Change communication template. Lead time is 2 weeks for a standard change and 48 hours for an urgent or regulatory one. Write the date it was sent.'),
    L.numbered('n1', 'Record the training given (written guidance, video or briefing) and the effective date.'),
    L.numbered('n1', 'Each unit confirms in writing on the Implementation confirmation form within 5 working days of the effective date. Write the date each unit confirmed. A missing confirmation triggers a Head Office follow-up.'),
    L.numbered('n1', 'Verify at the next audit, spot check or remote check and write the result. Non-adoption goes to franchisee support (Chapter 6.5); persistent non-adoption goes to Chapter 6.7.'),
    L.numbered('n1', 'For network-wide changes Head Office may pilot in one unit first. Creamy Strømmen is the default pilot unit. Apply what the pilot shows before the wider rollout.'),

    L.h1('The log'),
    L.dataTable(['Ref.', 'Class', 'Sent', 'Training', 'Effective', 'Unit confirmed', 'Verified (result)'], [900, 1100, 1150, 1850, 1250, 1700, W - 7950], blank(13, 7), 130),
    L.note('One row per change. If several units confirm on different days, write each unit and date in the Unit confirmed box.'),
    L.gap(200),
    L.callout('RELATED', 'Master Changelog and Archive (the version record), Change communication template, Implementation confirmation form and the Franchisee acknowledgement tracker. Questions go to Creamy Head Office.', C.SOFT),
  ];
});
