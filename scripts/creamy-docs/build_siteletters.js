// Site decision letters TEMPLATE (Chapter 2.1), printable white. usage: node build_siteletters.js out.docx [SIGNED OFF]
const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, Header, Footer } = require('docx');
const L = require('./sop_lib_light.js');
const { C, W, r } = L;
const SIGNED = process.argv[3] === 'SIGNED OFF';
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const TODAY = '27 November 2026';

const p = (t, o = {}) => new Paragraph({ spacing: { after: 130, line: 264 }, ...o, children: [r(t, { size: 20 })] });
const head = (t) => new Paragraph({ keepNext: true, spacing: { before: 90, after: 80 }, children: [r(t, { bold: true, size: 20, color: C.PINK })] });
const li = (t) => new Paragraph({ numbering: { reference: 'bul', level: 0 }, spacing: { after: 40, line: 252 }, children: [r(t, { size: 20 })] });

// Top and tail shared by the three letters.
const open = (decision, subject, first) => [
  ...(first ? [] : [new Paragraph({ pageBreakBefore: true, spacing: { after: 0 }, children: [] })]),
  p('[Date of letter]', { spacing: { after: 100 } }),
  p('[Name of Franchise Owner / Operator]', { spacing: { after: 0 } }),
  p('[Company name]', { spacing: { after: 0 } }),
  p('[Address]', { spacing: { after: 160 } }),
  new Paragraph({ spacing: { after: 140 }, children: [r(subject + ': [site address]', { bold: true, size: 26 })] }),
  L.dataTable(['Complete submission received', 'Decision date', 'Decision'], [3300, 2400, W - 5700], [['[Date]', '[Date]', decision]], 60),
  L.gap(200),
  p('Dear [first name],'),
];
const close = () => [
  p('Yours sincerely,', { spacing: { before: 120, after: 440 }, keepNext: true }),
  p('[Name]', { spacing: { after: 0 }, keepNext: true }),
  p('[Title], Creamy Head Office', { spacing: { after: 0 } }),
];
const BREACH = 'Proceeding without the approval described in this letter is a breach of the franchise agreement and may lead to termination.';
const EXCEPTION = 'Shopping centre sites only (delete this paragraph for any other site): this site proceeds under the single exception pathway. The lease heads of terms must confirm in writing all four conditions: its own independent street entrance; our right to set our own hours through that entrance, including evenings and Sundays; at least two large windows of visible frontage; and that, with all centre charges included, the unit passes the occupancy-cost and break-even tests. If any one condition is missing, the site is excluded.';

const letters = [
  // 1. Conditional approval
  ...open('Conditional Approval', 'Conditional Approval', true),
  p('Thank you for proposing [site address]. Creamy Head Office has reviewed your complete submission and gives this site Conditional Approval.'),
  head('This approval is subject to'),
  li('lease terms that Head Office accepts;'),
  li('a written review of the lease by an independent Norwegian commercial property lawyer, filed in the site approval pack;'),
  li('planning;'),
  li('licensing; and'),
  li('[any further condition, or delete this line].'),
  head('What this means now'),
  li('You may take the lease forward. Do not sign it until the lawyer’s written review is filed.'),
  li('Do not start any fit-out works until you hold our written Final Approval.'),
  li('The serveringsbevilling application must be lodged at least 12 weeks before your planned opening and needs the lease and floor plan, so please plan the lease signature to meet that date.'),
  p(EXCEPTION, { spacing: { before: 120, after: 130, line: 264 } }),
  p(BREACH),
  ...close(),

  // 2. Final approval
  ...open('Final Approval', 'Final Approval'),
  p('Further to our Conditional Approval dated [date], Creamy Head Office is pleased to give [site address] Final Approval.'),
  head('We have confirmed'),
  L.dataTable(['Requirement', 'Date confirmed'], [W - 2800, 2800], [
    ['The lease is agreed', '[Date]'],
    ['The independent lawyer’s written lease review is filed', '[Date]'],
    ['Licences are confirmed', '[Date]'],
    ['The fit-out plan is signed off', '[Date]'],
  ], 70),
  L.gap(200),
  head('What this means now'),
  li('Fit-out works may now start, following the signed-off fit-out plan.'),
  li('Any later change of site type, including subletting, reconfiguring or repurposing any part of the premises, needs our written approval first.'),
  li('We both keep the approval documents for the term of the franchise agreement plus 5 years.'),
  p(BREACH, { spacing: { before: 120, after: 130, line: 264 } }),
  p('Congratulations. We look forward to opening this Creamy with you.'),
  ...close(),

  // 3. Rejection
  ...open('Not approved', 'Site decision'),
  p('Thank you for proposing [site address]. Creamy Head Office has reviewed your submission and is not able to approve this site. This decision is about the site, not about you.'),
  head('Our reasons'),
  L.dataTable(['Criterion not met (tick all that apply)', 'Tick'], [W - 1100, 1100], [
    ['No strong evening and weekend trading culture in the area', '☐'],
    ['No prominent window frontage with at least two large windows', '☐'],
    ['Shopping centre unit without an independent street entrance, or an exception condition not met', '☐'],
    ['Excluded site type', '☐'],
    ['The site would only work with discounting, so it does not support premium pricing', '☐'],
    ['The financial tests are not met (revenue, occupancy cost, break-even or fit-out cost)', '☐'],
    ['Other', '☐'],
  ], 50),
  L.gap(160),
  p('What we found: [the evidence behind each reason ticked].'),
  p('Please make no lease, contractor or supplier commitment on this site.'),
  p('We would be glad to look at another site. Use these reasons to guide your search, and send us a new site proposal when you have one.'),
  ...close(),
];

// Guidance page, kept with the manual and never sent to the franchisee.
const about = [
  L.h1('About these templates'),
  L.callout('STATUS', SIGNED ? STATUS + '. Reviewed and confirmed by Wesley Williams on ' + TODAY + '.' : STATUS + '. Awaiting review by Wesley Williams. Not yet signed off.', C.SOFT), L.gap(200),
  L.callout('PURPOSE', 'The written decision Creamy Head Office sends on every site proposal: Conditional Approval, Final Approval, or a rejection with reasons. This page stays with the manual and is not sent.', C.PINK), L.gap(240),
  L.metaTable([
    ['Category', '2. New Business Setup and Support'],
    ['Manual chapter', 'Chapter 2.1 — Site selection criteria (Sign-off and approval process)'],
    ['Who sends it', 'Creamy Head Office, to the Franchise Owner / Operator or prospective franchisee'],
    ['When', 'Within 14 days of receiving a complete submission'],
    ['Records', 'Head Office and the Franchise Owner / Operator keep each letter for the term of the franchise agreement plus 5 years'],
    ['Status', STATUS],
    ['Reviewed and signed off', SIGNED ? 'Wesley Williams, ' + TODAY : 'Pending review'],
  ]),
  L.h1('How to use them'),
  L.numbered('n1', 'Pick the letter that matches the decision and delete the other pages.'),
  L.numbered('n1', 'Replace every field in [square brackets]. Delete any optional line or paragraph that does not apply.'),
  L.numbered('n1', 'Send Conditional Approval before any lease, contractor or supplier commitment, and Final Approval before any fit-out works.'),
  L.numbered('n1', 'Log every rejection and its reasons. Rejections are reviewed each quarter.'),
  L.numbered('n1', 'File the letter in the site approval pack and update the stage gate tracker.'),
];

// Two sections so the letters carry a clean letterhead and the guidance page carries the manual header.
const page = { size: { width: 11906, height: 16838 }, margin: { top: 1200, bottom: 900, left: 1134, right: 1134, header: 500, footer: 420 } };
const letterHead = new Header({ children: [new Paragraph({ spacing: { after: 0 }, children: [
  new TextRun({ text: 'creamy', font: L.FONT, size: 38, bold: true, italics: true, color: C.PINK }),
  new TextRun({ text: '   |   ', font: L.FONT, size: 16, color: C.HAIR }),
  new TextRun({ text: 'HEAD OFFICE', font: L.FONT, size: 16, bold: true, color: C.MUTED, characterSpacing: 40 })] })] });
const letterFoot = new Footer({ children: [new Paragraph({ spacing: { after: 0 }, children: [
  r('Creamy Head Office  |  Confidential' + (SIGNED ? '' : '  |  ' + STATUS), { size: 16, color: C.MUTED })] })] });
const doc = new Document({ ...L.docBase('Creamy Site Decision Letters ' + STATUS), sections: [
  { properties: { page }, headers: { default: letterHead }, footers: { default: letterFoot }, children: letters },
  { properties: { page }, headers: { default: L.mkHeader() }, footers: { default: L.mkFooter('Site Decision Letters  |  ' + STATUS) }, children: about },
] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
