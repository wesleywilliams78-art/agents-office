// External Brand Story. usage: node build_story.js out.docx bg_first.png bg_inner.png
const fs = require('fs');
const { Document, Packer } = require('docx');
const L = require('./sop_lib.js');
const { C, W } = L;

const c = { title: ['EXTERNAL BRAND STORY', ''], shortTitle: 'External Brand Story' };
const STATUS = 'SIGNED OFF v1.0';

const children = [
  ...L.titleBlock(c, 60, 'APPROVED TEXT FOR PUBLIC USE  |  CHAPTER 1.1'),
  L.callout('STATUS', STATUS + '. Reviewed and confirmed by Wesley Williams on 24 November 2026.', C.SOFT), L.gap(260),
  L.callout('PURPOSE', 'The public version of the Creamy story, for press, social media, recruitment and franchise sales. It is the shorter edition of the founding story in Chapter 1.1.', C.PINK), L.gap(360),
  L.metaTable([
    ['Category', '1. Introduction'],
    ['Manual chapter', 'Chapter 1.1 — Origin story & founder journey (Standard 6)'],
    ['Applies to', 'Anyone telling the Creamy story outside the business: Head Office, franchisees, recruitment and franchise sales.'],
    ['Owner', 'Creamy Head Office (Adnan Tasleem)'],
    ['Status', STATUS],
    ['Reviewed and signed off', 'Wesley Williams, 24 November 2026'],
  ]),
  L.h1('How to use this text'),
  L.numbered('n1', 'Use the version that fits the space: the full story, the short version or the one-liner. Use it as written.'),
  L.numbered('n1', 'Anything beyond these three versions needs Head Office approval, given within 5 working days of the request.'),
  L.numbered('n1', 'Check that the market-position line is still true before each new use.'),
  L.gap(200),
  L.callout('KEY RULE', 'Never publish the internal version from the manual. Family financing and any approach to another brand stay out of every public text.', C.SOFT),

  L.h1('1. The full story', true),
  L.para('Creamy started with a simple question. On regular visits to London between 2010 and 2012, Adnan Tasleem found something Norway did not have: dessert restaurants where dessert is the main event. His question was "Why don\'t we have this in Norway?"'),
  L.para('Adnan built his own concept from scratch, with no background in food, hospitality or management. He taught himself everything, from making crepes to running a team, and every system Creamy uses today comes from learning it first-hand.'),
  L.para('The first Creamy opened in Grønland, Oslo, in 2016, with the pink walls and black chairs and tables that are still the Creamy look. For the first year it was Adnan and one part-time colleague, open every day.'),
  L.para('The first winter was hard. Sales almost stopped, and Adnan thought about giving up. His father told him: "Hold out. It will turn." In spring 2017 Adnan changed the waffle recipe to the golden waffle mix, and the customers came back. The golden waffle is still on the menu, and so is the lesson: when times are hard, make the product better.'),
  L.para('Creamy became part of Grønland. Customers started telling friends "I\'m at Creamy, just come here", with no address needed. A second Grønland Dessert Bar opened in 2020, and Creamy Strømmen, built to the brand\'s current standard, opened in March 2026.'),
  L.para('Today Creamy is Norway\'s only multi-location dessert brand. The ambition is to be Norway\'s leading modern, high-quality dessert brand, always one step ahead and never following: first across Norway, then Sweden.'),

  L.h1('2. Short version'),
  L.para('Creamy is a Norwegian-built Dessert Bar, founded by Adnan Tasleem in Grønland, Oslo, in 2016. Inspired by dessert restaurants abroad but developed from the ground up, Creamy serves high-quality desserts as the main event in its signature pink-and-black Dessert Bars. Today there are three, and Creamy aims to become Norway\'s leading modern dessert brand. There is always room for Dessert.'),

  L.h1('3. One-liner'),
  L.para('Creamy: Norway\'s Dessert Bar, built in Grønland since 2016. There is always room for Dessert.'),

  L.h1('4. Founder lines approved for quotation', true),
  L.dataTable(['Line', 'Use it to show'], [5600, W - 5600], [
    ['"What we serve is something we would like to be served."', 'Quality over margin'],
    ['"If somebody else is doing it, I don\'t believe we should do it."', 'Originality'],
    ['"Why don\'t we have this in Norway?"', 'The founding idea'],
    ['A "happy place": giving yourself a luxury in an everyday normal life', 'The Creamy experience'],
  ], 140),
  L.h1('5. What stays out'),
  L.dataTable(['Never in public text', 'Why'], [4400, W - 4400], [
    ['Who funded the first unit or owned the premises', 'Internal only (Chapter 1.1, Standard 6)'],
    ['The approach to a UK dessert chain', 'Internal only (Chapter 1.1, Standard 6)'],
    ['Any comparison with another brand', 'Creamy is Norwegian-built (Chapter 1.1, Positioning)'],
    ['The 2018 shopping-centre unit', 'An internal lesson, not part of the public story'],
  ], 140),
  L.gap(240),
  L.callout('IF ASKED', 'If a customer or journalist compares Creamy with another brand: "There are dessert brands in other countries, but Creamy is a Norwegian-built concept; we\'ve developed our own menu and identity from the ground up."', C.PINK),
  L.note('Related: Chapter 1.1 — Origin story & founder journey; Chapter 1.1 — Positioning vs. category; Approved language guide (to be produced). Questions go to Creamy Head Office.'),
];

const doc = new Document({ ...L.docBase('Creamy External Brand Story ' + STATUS),
  sections: [{ properties: { titlePage: true, page: { size: { width: 11906, height: 16838 }, margin: { top: 1500, bottom: 1300, left: 1134, right: 1134, header: 600, footer: 560 } } },
    headers: { first: L.mkHeader(process.argv[3]), default: L.mkHeader(process.argv[4]) },
    footers: { first: L.mkFooter(c.shortTitle + '  |  ' + STATUS), default: L.mkFooter(c.shortTitle + '  |  ' + STATUS) }, children }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
