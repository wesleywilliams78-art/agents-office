// Change communication template (Chapter 1.3), dark. usage: node build_changecomms.js out.docx bg_first.png bg_inner.png [SIGNED OFF]
const run = require('./rollout_common.js');
run({ title: ['CHANGE COMMUNICATION', 'TEMPLATE'], shortTitle: 'Change Communication Template', docTitle: 'Creamy Change Communication Template' }, (L, { SIGNED, STATUS }) => {
  const { C, W } = L;
  const FW = [2900, W - 2900];
  const form = [
    ['Change reference', 'Version from the Master Changelog, for example v1.4'],
    ['Class', 'Minor, Moderate or Major'],
    ['Sent by and date', 'Head Office contact and the date this goes out'],
    ['Sent to', 'All units, or the named units'],
    ['What is changing', 'Two or three plain sentences. Name the chapter and section'],
    ['Why', 'The reason, in one or two sentences. Say what goes wrong if nothing changes'],
    ['Effective date', 'The day the new way starts. At least 2 weeks after this message, or 48 hours if urgent or regulatory'],
    ['Who is affected', 'Franchise Owner / Operator, Operations Manager, Shift Leaders, Team Members'],
    ['What each person must do', 'One line per role, starting with a verb'],
    ['Training provided', 'Written guidance, video or briefing. Say where it is and who runs it'],
    ['Confirm by', 'Within 5 working days of the effective date, on the Implementation confirmation form (Moderate and Major)'],
    ['Questions to', 'Name and phone or email at Creamy Head Office'],
  ];
  return [
    L.callout('PURPOSE', 'A single message Head Office uses for every change, so every unit hears the same thing, with the same notice, and knows what to do and by when. It is Step 1 (communicate) of the four-step change process.', C.PINK), L.gap(360),
    L.metaTable([
      ['Category', '1. Introduction'],
      ['Manual chapter', 'Chapter 1.3 — Network rollout and change adoption process'],
      ['Used by', 'Creamy Head Office (Adnan Tasleem), for every Moderate and Major change. Minor changes use the same message, kept short'],
      ['Lead time', '2 weeks for a standard change. 48 hours for an urgent or regulatory change'],
      ['Status', STATUS],
      ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
    ]),
    L.h1('How to use it'),
    L.numbered('n1', 'Copy the message on the next page. Fill every box. Leave nothing blank; write “none” if it does not apply.'),
    L.numbered('n1', 'Check the effective date against the lead time before sending.'),
    L.numbered('n1', 'Send it to every unit the change affects, in the usual channel, and attach any guidance or video.'),
    L.numbered('n1', 'Write the date sent in the Rollout log. Moderate and Major changes also need the Implementation confirmation form attached.'),
    L.numbered('n1', 'Plain words, short sentences. A Team Member should understand it without the manual open.'),

    L.h1('The message', true),
    L.dataTable(['Box', 'Write here (replace the guidance)'], FW, form.map(([a, b]) => [a, b]), 150),
    L.gap(160),
    L.note('Replace the guidance in the right-hand column with your own words before sending.'),
    L.gap(160),
    L.callout('RELATED', 'Rollout log (record the date sent), Implementation confirmation form (attach for Moderate and Major changes) and the Master Changelog (the version this message announces).', C.SOFT),
  ];
});
