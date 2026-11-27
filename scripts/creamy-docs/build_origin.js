// Onboarding Module: Origin Story. usage: node build_origin.js out.docx bg_first.png bg_inner.png [SIGNED OFF]
const fs = require('fs');
const { Document, Packer } = require('docx');
const L = require('./sop_lib.js');
const { C, W } = L;

const SIGNED = process.argv[5] === 'SIGNED OFF';
const c = { title: ['ONBOARDING MODULE', 'THE CREAMY ORIGIN STORY'], shortTitle: 'Onboarding Module: Origin Story' };
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const blank = (n, k) => Array.from({ length: n }, () => Array(k).fill(''));

const children = [
  ...L.titleBlock(c, 52, 'TRAINING MODULE  |  CHAPTERS 1.1 AND 3.1'),
  L.callout('STATUS', SIGNED ? STATUS + '. Reviewed and confirmed by Wesley Williams on 24 November 2026.' : STATUS + '. Awaiting review by Wesley Williams. Not yet signed off.', C.SOFT), L.gap(260),
  L.callout('PURPOSE', 'A 20-minute session that gives every new team member the Creamy story and the reasons behind the standards, so they can make good decisions in situations the manual does not cover.', C.PINK), L.gap(360),
  L.metaTable([
    ['Category', '3. People (onboarding), from 1. Introduction'],
    ['Manual chapter', 'Chapter 1.1 — Origin story & founder journey (Standard 1); Chapter 3.1 — Day 1 and week 1 onboarding'],
    ['Delivered by', 'Franchise Owner / Operator, with the Operations Manager'],
    ['Delivered to', 'Every new team member, in week 1'],
    ['Length', '20 minutes, in person'],
    ['Status', STATUS],
    ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
  ]),
  L.h1('Before you start'),
  L.numbered('n1', 'Deliver it in week 1, after the Day 1 briefing and before the week-1 check-in. Every starter must be able to summarise the story in their own words by the end of week 1.'),
  L.numbered('n1', 'Tell it in your own voice, using the six moments in Section 2. Do not read it out.'),
  L.numbered('n1', 'Use only the lines in this module. The family-financing detail and the approach to another brand stay out of every telling, in the room and online.'),
  L.gap(200),
  L.callout('KEY RULE', 'The team version of the story is for the team. Never publish it. For guests, press and social media, use only the approved External Brand Story.', C.SOFT),

  L.h1('1. The session at a glance', true),
  L.dataTable(['Step', 'Time', 'What you do'], [2600, 1200, W - 3800], [
    ['1. Ask', '2 min', 'Ask: "What do you think Creamy is?" Let the starter answer before you tell them anything.'],
    ['2. Tell', '8 min', 'Tell the six moments in Section 2. Pause after each one.'],
    ['3. Connect', '5 min', 'Show how the story explains the standards (Section 3). Ask which one surprised them.'],
    ['4. Practise', '3 min', 'Teach the guest answer to "How did Creamy start?" (Section 4). The starter says it back.'],
    ['5. Summarise', '2 min', 'The starter summarises the story in their own words. Record it on the card (Section 5).'],
  ], 140),

  L.h1('2. The story: six moments'),
  L.dataTable(['Moment', 'Tell it like this', 'What it teaches'], [1900, 4500, W - 6400], [
    ['The question (2010–2012)', 'On regular visits to London, Adnan found dessert restaurants where dessert is the main event. Norway had nothing like it. He asked: "Why don\'t we have this in Norway?"', 'Creamy started with a gap in the market, and a Dessert Bar is a destination.'],
    ['Built from scratch', 'Adnan had no background in food, hospitality or management. He taught himself everything, from making crepes to running a team.', 'Every system in the manual exists because the founder learned what working without it costs.'],
    ['The first Creamy (2016)', 'It opened in Grønland, Oslo, with pink walls and black chairs and tables, still the Creamy look. For the first year it was Adnan and one part-time colleague, open every day.', 'Our look and our standards were built by hand.'],
    ['The first winter (2016/17)', 'Sales almost stopped and Adnan thought about giving up. His father told him: "Hold out. It will turn."', 'Hard times pass. Hold your nerve.'],
    ['The turning point (spring 2017)', 'Adnan changed the waffle recipe to the golden waffle mix, and the customers came back. It is still on the menu.', 'When sales are down, make the product better. Never discount it.'],
    ['Part of Grønland', 'A customer on the phone said "I\'m at Creamy, just come here", with no address needed. A second Grønland Dessert Bar opened in 2020. Creamy Strømmen, built to the current standard, opened in March 2026.', 'Every unit aims to be part of its neighbourhood.'],
  ], 130),
  L.gap(240),
  L.callout('FOUNDER LINES YOU MAY QUOTE', '"What we serve is something we would like to be served."  |  "If somebody else is doing it, I don\'t believe we should do it."  |  "Why don\'t we have this in Norway?"  |  A "happy place": giving yourself a luxury in an everyday normal life.', C.PINK),

  L.h1('3. Why we do it this way'),
  L.para('When you correct a standard on shift, link the correction to the lesson behind it. Do not quote the rule alone.'),
  L.dataTable(['The lesson', 'The standard it explains', 'See'], [3400, 3900, W - 7300], [
    ['Quality over margin: "something we would like to be served"', 'Portions follow the specification exactly and are never reduced', 'Chapter 5.2'],
    ['Originality: if somebody else is doing it, we shouldn\'t', 'No product, promotion or campaign copies another brand', 'Chapter 5.2; 1.1'],
    ['When sales are down, improve the product', 'We do not discount to fix a quiet period', 'Chapter 4.4'],
    ['A second unit opened in a shopping centre in 2018 did not work and was sold after about a year (team only; never for guests)', 'Creamy does not open in shopping centres', 'Chapter 2.1'],
    ['"I\'m at Creamy, just come here"', 'We build a local reputation, not just passing trade', 'Chapter 4.2'],
    ['Making a mistake is never the problem; being brave enough to tell the team is what matters', 'Tell your Shift Leader at once. A remade dessert costs less than a bad review', 'Chapter 1.2'],
  ], 130),

  L.h1('4. When a guest asks: "How did Creamy start?"'),
  L.para('Use the approved short version. Practise it until the starter can say it without notes.'),
  L.callout('SAY', 'Creamy is a Norwegian-built Dessert Bar, founded by Adnan Tasleem in Grønland, Oslo, in 2016. He was inspired by dessert restaurants abroad but developed everything from the ground up. There is always room for Dessert.', C.PINK),
  L.gap(200),
  L.callout('NEVER', 'Never mention who funded the first unit, any approach to another brand, or any comparison with another brand. If a guest compares Creamy with another brand, use the standard reply from the Approved Language Guide.', C.SOFT),

  L.h1('5. Record and check', true),
  L.para('The starter must be able to say, in their own words: where Creamy started, what happened in the first winter, and what Adnan did when sales fell. The Operations Manager checks this at the week-1 check-in.'),
  L.dataTable(['Starter', 'Date delivered', 'Delivered by', 'Summary heard (yes / no)', 'Operations Manager initials'], [2200, 1600, 1800, 2100, W - 7700], blank(6, 5), 190),
  L.gap(240),
  L.callout('IF NOT COVERED', 'Any starter who cannot summarise the story by the end of week 1 is re-briefed within 7 days. Target: 100% of starters covered.', C.SOFT),

  L.h1('6. Keeping it alive'),
  L.dataTable(['What', 'Standard', 'Owner'], [3700, 3600, W - 7300], [
    ['Team understanding of the "why"', 'Each quarter, 3 of 3 sampled team members can explain where a standard came from. Two or fewer: run this module again', 'Operations Manager'],
    ['Daily use', 'Link corrections to the lesson behind them', 'Operations Manager and Shift Leaders'],
    ['The story itself', 'Only Head Office changes it, and only Head Office approves external use', 'Creamy Head Office'],
  ], 130),
  L.note('Related: Chapter 1.1 — Origin story & founder journey; Chapter 3.1 — Day 1 and week 1 onboarding checklist; External Brand Story; Approved Language Guide. Questions go to Creamy Head Office.'),
];

const doc = new Document({ ...L.docBase('Creamy Onboarding Module Origin Story ' + STATUS),
  sections: [{ properties: { titlePage: true, page: { size: { width: 11906, height: 16838 }, margin: { top: 1500, bottom: 1300, left: 1134, right: 1134, header: 600, footer: 560 } } },
    headers: { first: L.mkHeader(process.argv[3]), default: L.mkHeader(process.argv[4]) },
    footers: { first: L.mkFooter(c.shortTitle + '  |  ' + STATUS), default: L.mkFooter(c.shortTitle + '  |  ' + STATUS) }, children }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
