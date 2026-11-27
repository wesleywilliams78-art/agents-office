// Onboarding Module: Values. usage: node build_values_module.js out.docx bg_first.png bg_inner.png [SIGNED OFF]
const fs = require('fs');
const { Document, Packer } = require('docx');
const L = require('./sop_lib.js');
const { C, W } = L;

const SIGNED = process.argv[5] === 'SIGNED OFF';
const c = { title: ['ONBOARDING MODULE', 'OUR FOUR VALUES'], shortTitle: 'Onboarding Module: Values' };
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const blank = (n, k) => Array.from({ length: n }, () => Array(k).fill(''));

const children = [
  ...L.titleBlock(c, 52, 'TRAINING MODULE  |  CHAPTERS 1.2 AND 3.1'),
  L.callout('STATUS', SIGNED ? STATUS + '. Reviewed and confirmed by Wesley Williams on 24 November 2026.' : STATUS + '. Awaiting review by Wesley Williams. Not yet signed off.', C.SOFT), L.gap(260),
  L.callout('PURPOSE', 'A 25-minute session that gives every new team member Creamy\'s four values and shows them, in real moments on shift, which way to lean when the manual does not cover the situation.', C.PINK), L.gap(360),
  L.metaTable([
    ['Category', '3. People (onboarding), from 1. Introduction'],
    ['Manual chapter', 'Chapter 1.2 — Core values statement and Values in action; Chapter 3.1 — Day 1 and week 1 onboarding'],
    ['Delivered by', 'Operations Manager, with the Shift Leader'],
    ['Delivered to', 'Every new team member, in week 1'],
    ['Length', '25 minutes, in person'],
    ['Status', STATUS],
    ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
  ]),
  L.h1('Before you start'),
  L.numbered('n1', 'Deliver it in week 1, after the Day 1 briefing (which already covers the two founder rules) and before the week-1 check-in. Every starter must be able to name the four values by the end of week 1.'),
  L.numbered('n1', 'Teach the values as decision tools, not slogans. Spend most of the time on the real moments in Section 4.'),
  L.numbered('n1', 'Give the Core Values Card to the starter at the end. Use it as the reference on every shift.'),
  L.gap(200),
  L.callout('KEY RULE', 'Four values only, in this order. Where two pull apart, quality prevails. A customer waiting never justifies a product below standard.', C.SOFT),

  L.h1('1. The session at a glance', true),
  L.dataTable(['Step', 'Time', 'What you do'], [2600, 1200, W - 3800], [
    ['1. Ask', '3 min', 'Ask: "What would you want from a dessert place you chose as a treat?" Let the starter answer before you tell them anything.'],
    ['2. Tell', '7 min', 'Walk through the four values in Section 2, in order. Pause after each one.'],
    ['3. Show', '5 min', 'Show what each value looks like in a Team Member\'s shift (Section 3).'],
    ['4. Practise', '8 min', 'Work through the real moments in Section 4. The starter says which way to lean and why.'],
    ['5. Check', '2 min', 'The starter names the four values from memory. Record it on the card (Section 5).'],
  ], 140),

  L.h1('2. The four values, in order'),
  L.para('The order resolves conflicts: 1 outranks 2, and so on. Learn the value, the line and the promise behind it.'),
  L.dataTable(['Value', 'The line', 'What it means on shift'], [2300, 3000, W - 5300], [
    ['1. Quality Always First', '"We will win when the quality of the product is high."', 'Quality is never traded for speed, cost or convenience. A product that cannot be served to specification is not served. Quality covers cleanliness, equipment, presentation and our appearance.'],
    ['2. Generous Portions', '"People appreciate being filled up with their favourite dessert."', 'The portion served is the specification exactly: never reduced, never topped up. The tenth visit gets the same as the first.'],
    ['3. Create Happiness', 'Customers choose Creamy to give themselves something extra special. We make that choice feel right.', 'Product, environment and service all have to be present. The standard is warmth, not scripts: guests are welcomed, not processed. The same applies within the team.'],
    ['4. Never Give Up', '"Everything has a solution."', 'Problems are worked through, not accepted. A quiet day, a bad review or a gap in the rota is something we solve. Leadership here is encouragement, not pressure.'],
  ], 130),
  L.gap(240),
  L.callout('WHY FOUR', 'Four are manageable; ten are wallpaper. Head Office adds to or changes the values only after written review. Creamy\'s website also speaks of professionalism, precision and "100% laget med hjertet" (100% made with heart). These are expressions of the same values, not extra ones.', C.PINK),

  L.h1('3. What each value looks like on your shift'),
  L.para('These are the Team Member behaviours from Chapter 1.2 — Values in action.'),
  L.dataTable(['Value', 'What a Team Member does'], [2600, W - 2600], [
    ['Quality Always First', 'Check each dessert against the specification (presentation, portion, temperature, freshness) before it leaves the kitchen. Remake if it fails. Report any ingredient that looks or smells wrong, even inside date.'],
    ['Generous Portions', 'Follow the portion specification exactly. If stock is low, tell the Shift Leader so availability can be decided. Never reduce portions quietly to stretch supply.'],
    ['Create Happiness', 'Greet warmly, acknowledge celebrations and keep tables, music and the serving area at standard. When something goes wrong, recover it with warmth.'],
    ['Never Give Up', 'Keep going on hard shifts, communicate and ask for help. "I don\'t know how to fix this but it needs fixing" is a valued contribution.'],
  ], 130),
  L.gap(240),
  L.callout('TWO FOUNDER RULES', 'The remake rule: when a guest complains about a product, remake it immediately, without debate and without asking a manager first. "A dessert we remake costs us less than a bad review." The mistake rule: making a mistake in the kitchen is never the problem; being brave enough to tell the team is what matters. Tell your Shift Leader as soon as you notice, and they will thank you and fix it with you.', C.SOFT),

  L.h1('4. Which way do you lean?'),
  L.para('Read each moment out. Ask the starter which value leads and what they would do. Then show the answer.'),
  L.dataTable(['The moment', 'Value that leads', 'What you do'], [3300, 2100, W - 5400], [
    ['The queue is long and a dessert comes to the pass with the presentation off.', '1. Quality Always First', 'Remake it. Where values pull apart, quality prevails. The guest waiting a little longer is better than the wrong dessert.'],
    ['Stock is running low and you could spread what is left across more portions.', '2. Generous Portions', 'Serve the exact specification. Tell the Shift Leader so availability can be decided. Never shrink a portion to stretch supply.'],
    ['A guest tells you it is a birthday.', '3. Create Happiness', 'Acknowledge it warmly. Welcome the table rather than processing it.'],
    ['A guest says the dessert is not right.', 'The remake rule', 'Remake it at once, without debate, then tell the Shift Leader. Log it: date, product, reason.'],
    ['You make a mistake and nobody has noticed.', 'The mistake rule', 'Tell the Shift Leader as soon as you notice. You will be thanked, and you will fix it together.'],
    ['It is a quiet day, a bad review has landed and the team is flat.', '4. Never Give Up', 'Solve it, do not accept it. Keep standards as they are, keep talking, and ask for help.'],
  ], 130),

  L.h1('5. Record and check', true),
  L.para('The starter must be able to name the four values in order and give one example of each from a real shift. The Operations Manager checks this at the week-1 check-in.'),
  L.dataTable(['Starter', 'Date delivered', 'Delivered by', 'Named the four values (yes / no)', 'Operations Manager initials'], [2200, 1600, 1800, 2100, W - 7700], blank(6, 5), 190),
  L.gap(240),
  L.callout('IF NOT COVERED', 'Any starter who cannot name the four values by the end of week 1 is re-briefed within 7 days. Target: 100% of starters covered.', C.SOFT),

  L.h1('6. Keeping it alive'),
  L.dataTable(['What', 'Standard', 'Owner'], [3700, 3600, W - 7300], [
    ['Team knowledge of the values', 'Each quarter, 3 of 3 sampled team members can name the four values and give an example. Two or fewer: run this module again', 'Operations Manager'],
    ['Daily use', 'Shift Leaders model the values in service and recognise them in the team on every shift', 'Shift Leader'],
    ['Raising a concern', 'Anyone who believes the values are being compromised raises it with their Operations Manager. If unresolved, it follows the grievance route in Chapter 3.5', 'Every team member'],
    ['The values themselves', 'Only Head Office changes them, after written review', 'Creamy Head Office'],
  ], 130),
  L.note('Related: Chapter 1.2 — Core values statement; Chapter 1.2 — Values in action; Chapter 3.1 — Day 1 and week 1 onboarding checklist; Core Values Card. Questions go to Creamy Head Office.'),
];

const doc = new Document({ ...L.docBase('Creamy Onboarding Module Values ' + STATUS),
  sections: [{ properties: { titlePage: true, page: { size: { width: 11906, height: 16838 }, margin: { top: 1500, bottom: 1300, left: 1134, right: 1134, header: 600, footer: 560 } } },
    headers: { first: L.mkHeader(process.argv[3]), default: L.mkHeader(process.argv[4]) },
    footers: { first: L.mkFooter(c.shortTitle + '  |  ' + STATUS), default: L.mkFooter(c.shortTitle + '  |  ' + STATUS) }, children }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
