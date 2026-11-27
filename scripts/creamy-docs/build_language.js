// Approved Language Guide. usage: node build_language.js out.docx bg_first.png bg_inner.png
const fs = require('fs');
const { Document, Packer } = require('docx');
const L = require('./sop_lib.js');
const { C, W } = L;

const c = { title: ['APPROVED', 'LANGUAGE GUIDE'], shortTitle: 'Approved Language Guide' };
const STATUS = 'SIGNED OFF v1.0';

const children = [
  ...L.titleBlock(c, 60, 'TEAM REFERENCE  |  CHAPTER 1.1'),
  L.callout('STATUS', STATUS + '. Reviewed and confirmed by Wesley Williams on 24 November 2026.', C.SOFT), L.gap(260),
  L.callout('PURPOSE', 'One set of words for describing Creamy, so every team member, franchisee and marketing helper says the same thing, and every comparison with another brand gets the same calm reply.', C.PINK), L.gap(360),
  L.metaTable([
    ['Category', '1. Introduction'],
    ['Manual chapter', 'Chapter 1.1 — Positioning vs. category (Standard 5)'],
    ['Applies to', 'Franchise Owners / Operators, Operations Managers, Shift Leaders, Team Members, and anyone writing for Creamy.'],
    ['Owner', 'Creamy Head Office (Adnan Tasleem), with Lajla (Kreativ Branding)'],
    ['Status', STATUS],
    ['Reviewed and signed off', 'Wesley Williams, 24 November 2026'],
  ]),
  L.h1('How to use this guide'),
  L.numbered('n1', 'Use the words in Section 1 for how you describe Creamy. Use the replies in Section 3 when someone compares Creamy with another brand.'),
  L.numbered('n1', 'Use the lines in Sections 1 and 2 as written. Wording that is not in this guide needs Head Office approval, given within 5 working days of the request.'),
  L.numbered('n1', 'If you hear or see wording that undermines the positioning, correct it kindly and on the spot. Signage and local marketing are corrected within 7 days.'),
  L.gap(200),
  L.callout('KEY RULE', 'Creamy is a Dessert Bar. It is never described as a café, bakery, ice cream parlour or restaurant, and it is never compared with, named against or described as the Norwegian version of another brand.', C.SOFT),

  L.h1('1. Say this, not that', true),
  L.para('The category word is the most important word in the brand. Use it every time.'),
  L.dataTable(['Say', 'Never say', 'Why'], [3000, 3000, W - 6000], [
    ['Dessert Bar', 'Café, bakery, ice cream parlour, restaurant with a dessert menu', 'Category: a sit-down dessert destination where dessert is the main event'],
    ['Norway\'s Dessert Bar', 'The Norwegian version of [any brand]', 'Independence: Creamy is Norwegian-built, with its own menu and identity'],
    ['Norway\'s only multi-location dessert brand', 'The biggest, the best, number one', 'Only claims we can back up (check it is still true before each new use)'],
    ['Premium; no corners cut on ingredients', 'Cheap, bargain, only 99 kr, deal', 'Premium positioning: price is never the selling point'],
    ['A treat in everyday life; a happy place', 'Guilty pleasure, naughty, a sin', 'Experience: giving yourself a luxury in a normal day'],
    ['Global inspiration, Norwegian execution', 'Copied from, or inspired by, one brand', 'Never a copy; many sources, one identity'],
  ], 130),
  L.note('Norwegian equivalents of each "Say" term: Head Office to confirm with Lajla and add here before the guide is used in Norwegian signage or posts.'),

  L.h1('2. Approved lines'),
  L.dataTable(['Use', 'Line'], [2400, W - 2400], [
    ['Tagline', '"There is always room for Dessert." Used as published on creamy.no. Changes are a Head Office decision.'],
    ['One-liner', 'Creamy: Norway\'s Dessert Bar, built in Grønland since 2016. There is always room for Dessert.'],
    ['Describing Creamy to a friend', 'A Dessert Bar where dessert is the main event. A treat in everyday life.'],
    ['The look', 'Pink walls, black chairs and tables. The signature Creamy Dessert Bar.'],
    ['The story', 'Use only the approved External Brand Story (Chapter 1.1). Never improvise the founding story.'],
  ], 130),
  L.h1('Halal', true),
  L.para('All Creamy products are halal. Creamy does not hold a formal halal certificate, so the wording matters legally. Say exactly this:'),
  L.callout('SAY', '"Yes, all of our ingredients are halal. We don\'t use any non-halal products. We don\'t currently hold a formal halal certificate, but everything we serve is halal."', C.PINK),
  L.gap(160),
  L.callout('NEVER', 'Never say "halal certified". If a guest asks about a specific ingredient and you are not sure, check with Head Office before answering.', C.SOFT),
  L.h1('Product and ingredient claims'),
  L.para('Any claim about an ingredient or its origin (a named chocolate, "made with real…") is used only if Head Office has confirmed it is true and provable. Until the approved product claims list (Chapter 4.1) exists, ask Head Office before using one. Boasts are only used if they can be backed up.'),

  L.h1('3. When someone compares Creamy with another brand', true),
  L.para('The principle is the same every time: stay calm, stay positive, never name the other brand, and bring the conversation back to Creamy.'),
  L.callout('STANDARD REPLY', '"There are dessert brands in other countries, but Creamy is a Norwegian-built concept; we\'ve developed our own menu and identity from the ground up."', C.PINK),
  L.gap(240),
  L.dataTable(['Situation', 'Do', 'Never'], [2700, 3700, W - 6400], [
    ['A guest says "Is this like [brand]?" at the counter', 'Smile and give the standard reply. Then offer something from the menu: "Can I recommend our golden waffle?"', 'Agree, disagree or name the other brand'],
    ['A journalist makes the comparison', 'Give the standard reply word for word. For anything further, pass them to Head Office.', 'Speak on the record about another brand'],
    ['A comment or message on social media', 'Reply in the Creamy voice within 24 hours: the standard reply, short and friendly. Complaints follow Chapter 5.7.', 'Name, tag or argue with the other brand'],
    ['A guest says another place is cheaper', 'Thank them. Say Creamy is a premium Dessert Bar and the quality is the point. Hold the price.', 'Match or undercut the price, or offer a discount to compete'],
    ['A franchise prospect compares Creamy with other concepts', 'Explain the specialism: Norway\'s only multi-location dessert brand and first mover. Pass detail to Head Office.', 'Criticise the other concept or make forecasts about it'],
    ['A team member or helper says "the Norwegian [brand]"', 'Correct it kindly and give the right words from Section 1.', 'Let it pass in any official or team communication'],
  ], 130),
  L.gap(200),
  L.callout('AFTER THE CONVERSATION', 'Report any new competitor activity you see to Head Office within 5 working days. Head Office logs it in the quarterly competitive scan. Never respond on price yourself; contact Head Office.', C.SOFT),

  L.h1('4. Keeping the language consistent', true),
  L.dataTable(['What', 'Standard', 'Owner'], [3600, 3600, W - 7200], [
    ['Signage, local marketing and team language', '0 instances of "café", "restaurant" or lookalike wording; corrected within 7 days', 'Head Office (operational audit)'],
    ['Customer perception ("How would you describe Creamy to a friend?")', 'Most answers say dessert bar, dessert place or treat; checked through HARLYY', 'Head Office'],
    ['Wording not in this guide', 'Approved by Head Office within 5 working days', 'Head Office'],
    ['This guide', 'Reviewed once a year, and within 30 days when a new multi-unit dessert concept appears in Norway', 'Head Office with Lajla'],
  ], 130),
  L.h1('5. What stays out of public language'),
  L.dataTable(['Never in public text', 'Why'], [4400, W - 4400], [
    ['Who funded the first unit or owned the premises', 'Internal only (Chapter 1.1, Standard 6)'],
    ['Any approach to another brand', 'Internal only (Chapter 1.1, Standard 6)'],
    ['Any comparison with another brand', 'Creamy is Norwegian-built (Chapter 1.1, Positioning)'],
    ['Price-led words: "cheap", "bargain", "only 99 kr"', 'Premium positioning (Chapter 4.1, Tone of voice)'],
  ], 130),
  L.note('Related: Chapter 1.1 — Positioning vs. category; Chapter 4.1 — Tone of voice; Chapter 4.4 — Promotions & loyalty; External Brand Story; Positioning summary card (to be produced). Questions go to Creamy Head Office.'),
];

const doc = new Document({ ...L.docBase('Creamy Approved Language Guide ' + STATUS),
  sections: [{ properties: { titlePage: true, page: { size: { width: 11906, height: 16838 }, margin: { top: 1500, bottom: 1300, left: 1134, right: 1134, header: 600, footer: 560 } } },
    headers: { first: L.mkHeader(process.argv[3]), default: L.mkHeader(process.argv[4]) },
    footers: { first: L.mkFooter(c.shortTitle + '  |  ' + STATUS), default: L.mkFooter(c.shortTitle + '  |  ' + STATUS) }, children }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
