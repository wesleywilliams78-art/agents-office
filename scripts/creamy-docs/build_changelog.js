// Master changelog and archive (Chapter 1.3), dark house style. usage: node build_changelog.js out.docx bg_first.png bg_inner.png [SIGNED OFF]
const fs = require('fs');
const { Document, Packer } = require('docx');
const L = require('./sop_lib.js');
const { C, W } = L;

const SIGNED = process.argv[5] === 'SIGNED OFF';
const c = { title: ['MASTER CHANGELOG', 'AND ARCHIVE'], shortTitle: 'Master Changelog and Archive' };
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const blank = (n, k) => Array.from({ length: n }, () => Array(k).fill(''));

const versions = [
  ['v1.1', '19 Oct 2026', 'Moderate', 'Thresholds reset in 6.5, 3.6, 5.6, 4.1, 1.2, 6.1, 6.2, 1.1 and 6.7: audit pass mark (85% excellence, 70–84% meets, below 70% fails), staff turnover, food cost, labour cost, complaint rate, Google rating. Industry defaults added where blank. Full detail in the v1.1 change log one-pager (Drive, Ops Manual)', 'Wes'],
  ['v1.2', '24 Nov 2026 (confirm)', 'Minor', 'Every FINAL DRAFT tag removed; compound tags keep KEY ITEMS FOR ADNAN TO CONFIRM or TOOL-DEPENDENT. 10-year roadmap row corrected (total 24). HARLYY named wherever customer feedback is meant (17 references); 992 is the Ninito till. Sweden uses Adnan’s answer. Three 1.1 Appendix B items marked resolved', 'Wesley Williams'],
  ['v1.3', '24 Nov 2026', 'Minor', 'Website-wording item closed in 1.2 and Appendix B. Create Happiness and Never Give Up swapped in the Core values statement and Values in action. SmartMate replaced by Runwell throughout (80 mentions); Runwell named as the manual’s storage platform. Quick-reference wording: the standard now says the manual opens with a quick-reference guide (no longer printed or displayed in the back of house). Chapter 3.6: the food safety lead is the Operations Manager or another person the Franchise Owner / Operator appoints, named on the Unit Food Safety Lead sheet. Tools rows now name the resources built for 1.3, 1.4 and 5.1. Chapters 3.2, 3.6 and 6.5: Head Office phoned within 1 hour for allergen, illness, regulator or media matters. 1.4: brand-approval turnaround set to 3 working days. EPOS rows name Ninito as the provider. Cover and page header read Version 1.3 (was Final draft v1.3). Planday rows in the Tools registers name the Planday Setup Guide. Chapter 2.1 Tools registers name the Site Approval Pack, its seven site forms and the Site Decision Letters, with the pack listed first, then the Site Evaluation Scorecard, Post-opening Site Performance Review, Site Economics Model, Stage Gate Tracker, Site Type Classification Guide, Shopping Centre Exception Checklist and Priority City Profiles. Chapter 2.2 Tools registers name the Pre-opening Equipment Checklist and the Equipment Maintenance Schedule, which also fills the 5.6 preventive maintenance schedule row. The 2.2 equipment failure log row and the 3.2 and 5.6 equipment maintenance log rows name one Equipment Maintenance & Failure Log. The 2.2 contractor approval form and signage order form rows name the Contractor Approval Form and the Signage Order Form. The 2.2 Tur-nor Impex quote template row names the Tur-nor Impex Quote Template. The 2.3 pre-opening regulatory checklist row names the Pre-opening Regulatory Checklist and the licence register row the Licence Register. The 2.3 IK-mat / HACCP template row and the 3.6 IK-mat folder row name the IK-mat Folder & HACCP Plan Template, the 2.3 fire risk row the Fire Risk Assessment Template and the kommune guide row the Serveringsbevilling Application Guide (27 Nov 2026)','Wesley Williams'],
  ...blank(0, 5),
];
const archive = [
  ['v1', 'To confirm', 'To confirm', 'Archived unchanged when v1.1 was issued', 'Head Office'],
  ['v1.1', 'Creamy Operations Manual FINAL DRAFT v1.1 (Word and PDF)', 'Drive, Ops Manual folder, read-only', 'Kept as history', 'Head Office'],
  ['v1.2', 'Creamy Operations Manual v1.2', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 24 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before Runwell update)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3 with Runwell, 24 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before quick-reference wording update)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3 with new quick-reference wording, 24 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before food safety lead wording update)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3 with new food safety lead wording, 24 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before 1.3 resources built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 24 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before 1.4 resources built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 24 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before regulator 1-hour wording update)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 24 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before cover wording update)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 24 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before Planday guide built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 24 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before 2.1 resources built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 27 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before site review resources built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 27 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before site economics and tracker built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 27 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before site type resources built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 27 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before city profiles built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 27 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before pre-opening equipment checklist built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 27 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before maintenance schedule built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 27 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before maintenance and failure log built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 27 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before contractor approval form built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 27 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before signage order form built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 27 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before Tur-nor quote template built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 27 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before pre-opening regulatory checklist built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 27 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before licence register built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 27 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before IK-mat folder and HACCP plan built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 27 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before fire risk assessment template built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 27 Nov 2026', 'Head Office'],
  ['v1.3', 'Creamy Operations Manual v1.3 (before serveringsbevilling guide built edit)', 'Drive, Ops Manual, Archive folder', 'Superseded by v1.3, 27 Nov 2026', 'Head Office'],
  ...blank(0, 5),
];

const children = [
  ...L.titleBlock(c, 60, 'RESOURCE LOG  |  CHAPTER 1.3'),
  L.callout('STATUS', SIGNED ? STATUS + '. Reviewed and confirmed by Wesley Williams on 24 November 2026. Updated 27 November 2026.' : STATUS + '. Awaiting review by Wesley Williams. Not yet signed off.', C.SOFT), L.gap(260),
  L.callout('PURPOSE', 'The single record of every version of the Creamy Operations Manual: what changed, who approved it, and where the old version is kept. Franchisees do not alter the manual, so this log is how everyone knows which version is current.', C.PINK), L.gap(160),
  L.metaTable([
    ['Category', '1. Introduction'],
    ['Manual chapter', 'Chapter 1.3 — Update/version control process. Linked to Network rollout and change adoption'],
    ['Kept by', 'Creamy Head Office (Adnan Tasleem) owns the master, drafts and approves updates, and maintains the changelog and archive'],
    ['Current version', 'v1.3'],
    ['Annual review', 'The whole manual is reviewed at least once a year. The review date goes in Part C'],
    ['Status', STATUS],
    ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
  ]),
  L.h1('How to keep this log'),
  L.numbered('n1', 'Every update gets a version number (v[major].[minor]), an effective date and a short change summary. Add a row to Part A before the update is issued.'),
  L.numbered('n1', 'Class the change: Minor (wording only), Moderate (new or amended procedure) or Major (new system or regulatory change). Moderate and Major changes also go in the rollout log.'),
  L.numbered('n1', 'Record who approved it. Only Head Office issues updates. Emergency amendments follow the same numbering, on the 48-hour lead time.'),
  L.numbered('n1', 'When a new version is issued, move the old one to the archive and record it in Part B. A superseded manual is archived whole, never deleted. Drafts of individual resources are binned once replaced.'),
  L.numbered('n1', 'Review the whole manual at least once a year and record it in Part C.'),

  L.h1('A. Version history', true),
  L.dataTable(['Ver.', 'Effective', 'Class', 'What changed', 'Approved by'], [750, 1250, 1200, 5200, W - 8400], versions, 100),
  L.note('Newest at the bottom. One row per version. Where a date is marked to confirm, Head Office checks it against the file.'),

  L.h1('B. Archive register', true),
  L.para('Each superseded version of the whole manual is kept, unchanged, in the Archive folder next to the manual. Nothing is deleted. Drafts of individual resources are not archived here.'),
  L.dataTable(['Ver.', 'File', 'Kept at', 'Archived (why)', 'By'], [1050, 2650, 2250, 2350, W - 8300], archive, 12),

  L.h1('C. Annual review'),
  L.dataTable(['Review date', 'Version reviewed', 'Reviewed by', 'Outcome and actions'], [1800, 1800, 2200, W - 5800], blank(1, 4), 40),
  L.gap(160),
  L.callout('RELATED', 'Rollout log (every Moderate or Major change), Change communication template, Implementation confirmation form and the Franchisee acknowledgement tracker all hang off this log. Questions go to Creamy Head Office.', C.SOFT),
];

const doc = new Document({ ...L.docBase('Creamy Master Changelog and Archive ' + STATUS),
  sections: [{ properties: { titlePage: true, page: { size: { width: 11906, height: 16838 }, margin: { top: 1500, bottom: 1300, left: 1134, right: 1134, header: 600, footer: 560 } } },
    headers: { first: L.mkHeader(process.argv[3]), default: L.mkHeader(process.argv[4]) },
    footers: { first: L.mkFooter(c.shortTitle + '  |  ' + STATUS), default: L.mkFooter(c.shortTitle + '  |  ' + STATUS) }, children }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
