// Priority City Profiles (Chapter 2.1), printable white. Source: Creamy Best Norwegian Cities to Grow In Ranked v1.0 (13 Nov 2026).
// usage: node build_cityprofiles.js outDir "SIGNED OFF"|DRAFT
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, Header, BorderStyle } = require('docx');
const L = require('./sop_lib_light.js');
const { C, W, r } = L;
const OUT = process.argv[2];
const SIGNED = process.argv[3] === 'SIGNED OFF';
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const TODAY = '27 November 2026';
const STATUS_LINE = SIGNED ? STATUS + '. Signed off by Wesley Williams, ' + TODAY + '.' : STATUS + '. Awaiting review. Not yet signed off.';
const NAME = 'Priority City Profiles';

const sec = (t) => L.section(t);
const table = (headers, widths, rows, pad = 70) => L.dataTable(headers, widths, rows, pad);
const p = (t, o = {}) => L.para([r(t, { size: 20 })], { spacing: { after: 120, line: 290 }, ...o });
const lead = (k, t) => L.para([r(k + '  ', { bold: true, size: 20, color: C.PINK }), r(t, { size: 20 })], { spacing: { after: 140, line: 290 } });

const CITIES = [
  { rank: 1, city: 'Trondheim', also: '', total: '59.9', s: ['66', '100', '15', '58'],
    numbers: [['Aged 15 to 40', '40.4%'], ['Students', '39,886'], ['Household income', 'NOK 659,600'],
      ['Hotel guest nights', '1,339,332'], ['Delivery places', '74'], ['Creamy score', '59.9 of 100']],
    why: 'The youngest of the ten cities ranked: it has the highest share of people aged 15 to 40, a large student population and a strong food delivery market.',
    watch: 'Household income is its weakest score. Test premium pricing site by site in the catchment analysis.' },
  { rank: 2, city: 'Bergen', also: '', total: '55.9', s: ['100', '78', '26', '0'],
    numbers: [['Aged 15 to 40', '38.2%'], ['Students', '43,844'], ['Household income', 'NOK 671,700'],
      ['Hotel guest nights', '2,735,499'], ['Delivery places', '49'], ['Creamy score', '55.9 of 100']],
    why: 'The strongest footfall of the ten cities ranked: the most students, and nearly twice the hotel guest nights of any other priority city. The second youngest city after Trondheim. It ranks first if footfall carries double weight.',
    watch: 'Its delivery count is the lowest of the ten, but it covers the central Bergen delivery zone only: Bergen Sør and Askøy are counted as separate zones.' },
  { rank: 3, city: 'Stavanger', also: 'With Sandnes and Sola', total: '53.8', s: ['38', '49', '100', '26'],
    numbers: [['Aged 15 to 40', '35.4%'], ['Students (Stavanger)', '15,548'], ['Household income', 'NOK 751,200'],
      ['Hotel guest nights', '1,426,311'], ['Delivery places', '64'], ['Creamy score', '53.8 of 100']],
    why: 'The highest household income of the ten cities ranked (Sola alone NOK 838,300). It ranks first if income carries double weight.',
    watch: 'Footfall is lower, and the students are in Stavanger rather than Sandnes. Creamy does not target very high-income areas where leisure leans to fine dining and customers skew older than 35, so look for districts with a young, mixed evening and weekend crowd.' },
  { rank: 4, city: 'Kristiansand', also: '', total: '39.4', s: ['24', '55', '13', '76'],
    numbers: [['Aged 15 to 40', '36.0%'], ['Students', '12,537'], ['Household income', 'NOK 657,200'],
      ['Hotel guest nights', 'Not published'], ['Delivery places', '29'], ['Creamy score', '39.4 of 100']],
    why: 'The strongest food delivery market of the four priority cities per head, and a younger population than Stavanger.',
    watch: 'Its footfall score rests on students alone, because hotel guest nights are not published for the city. The weekend site visits carry extra weight here.' },
];

const title = () => [
  new Paragraph({ spacing: { before: 0, after: 60 }, children: [r(NAME.toUpperCase(), { size: 34, bold: true, color: C.WHITE })] }),
  new Paragraph({ spacing: { after: 60 }, border: { bottom: { style: BorderStyle.SINGLE, size: 18, color: C.PINK, space: 8 } },
    children: [r('BERGEN, TRONDHEIM, STAVANGER, KRISTIANSAND  |  CHAPTER 2.1', { size: 17, color: C.PINK, bold: true, characterSpacing: 40 })] }),
  new Paragraph({ spacing: { after: 140 }, children: [r(STATUS_LINE, { size: 16, color: C.MUTED })] }),
];

const SCORE_W = [W - 5 * 1300, 1300, 1300, 1300, 1300, 1300];

const overview = () => [
  ...title(),
  L.callout('HOW TO USE', 'These are the four cities Creamy grows into first. Head Office uses each profile to look for candidate sites before recruiting a Franchise Owner / Operator there, so viable locations can be shown to prospects. A profile shows where to look. It does not approve a site: every site still goes through the Site Approval Pack.', C.PINK, 100),
  L.gap(140),
  L.metaTable([['Owned by', 'Creamy Head Office, which keeps the priority city list'], ['Based on', 'Creamy Best Norwegian Cities to Grow In, Ranked v1.0 (13 November 2026)']]),
  sec('1. The four cities at a glance'),
  table(['City', 'Footfall', 'Age', 'Income', 'Delivery', 'Total'], SCORE_W,
    CITIES.map((c) => [c.rank + '. ' + c.city + (c.also ? ' area' : ''), ...c.s, c.total]), 90),
  L.note('Scores out of 100, set against the ten largest Norwegian cities after Oslo. Ålesund ranks fifth and is assessed as the estate grows.'),
  sec('2. How the cities were scored'),
  L.bullet('Footfall (30%): students (SSB 2025) and hotel guest nights (SSB 2025).'),
  L.bullet('Age (25%): share of the population aged 15 to 40 (SSB, 1 January 2026).'),
  L.bullet('Income (25%): median household income after tax (SSB 2024).'),
  L.bullet('Delivery (20%): food delivery places per 10,000 residents (Wolt, burger category, read 13 November 2026).'),
  p('Each city scores 0 to 100 on each measure, from lowest to highest of the ten. Trondheim, Bergen and Stavanger stay the top three whichever single measure is given double weight.'),
  sec('3. What every site in these cities must still meet'),
  L.bullet('A high street or active mid-high street with strong evening and weekend trading, not an area that empties after 17:00.'),
  L.bullet('Prominent window frontage with at least two large windows.'),
  L.bullet('A catchment that draws from several areas, mainly people aged about 15 to 35: families, couples, friend groups and students.'),
  L.bullet('Not an excluded site type (see the Site Type Classification Guide), and a pass on the Friday evening, Saturday and Sunday site visits.'),
];

const profile = (c) => [
  L.h1(c.rank + '. ' + c.city, true),
  ...(c.also ? [new Paragraph({ spacing: { before: 0, after: 140 }, keepNext: true, children: [r(c.also.toUpperCase(), { bold: true, size: 17, color: C.MUTED, characterSpacing: 40 })] })] : []),
  L.strip(c.numbers.slice(0, 3)),
  L.strip(c.numbers.slice(3)),
  sec('Scores'),
  table(['', 'Footfall', 'Age', 'Income', 'Delivery', 'Total'], SCORE_W, [['Out of 100', ...c.s, c.total]], 90),
  sec('The case'),
  lead('WHY', c.why),
  lead('WATCH', c.watch),
  sec('Candidate areas and sites (Head Office)'),
  table(['Area or street', 'Why it fits', 'Checked by, date', 'Status'], [2600, W - 6900, 2300, 2000], Array.from({ length: 6 }, () => ['', '', '', '']), 190),
  L.note('Status: shortlisted, visited, proposed or dropped. A site moves forward only through the Site Approval Pack.'),
];

const SOURCES = () => [
  sec('Sources'),
  p('Statistics Norway (SSB): urban settlements 04862 (1 January 2026), population by age 07459 (1 January 2026), household income 06944 (2024), students 03814 (2025), hotel guest nights 12894 (2025). Age and income figures cover the municipalities in each urban area. Wolt (wolt.com, read 13 November 2026). Head Office reviews these profiles once a year with the priority city list.', { spacing: { after: 80, line: 270 } }),
];

const page = { size: { width: 11906, height: 16838 }, margin: { top: 1150, bottom: 850, left: 1134, right: 1134, header: 450, footer: 380 } };
const header = () => new Header({ children: [new Paragraph({ spacing: { after: 0 }, children: [
  new TextRun({ text: 'creamy', font: L.FONT, size: 38, bold: true, italics: true, color: C.PINK }),
  new TextRun({ text: '   |   ', font: L.FONT, size: 16, color: C.HAIR }),
  new TextRun({ text: 'PRIORITY CITY PROFILES', font: L.FONT, size: 16, bold: true, color: C.MUTED, characterSpacing: 40 })] })] });

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const children = [...overview(), ...CITIES.flatMap((c, i) => [...profile(c), ...(i === CITIES.length - 1 ? SOURCES() : [])])];
  const file = path.join(OUT, '2.1 Creamy ' + NAME + ' v1.0 ' + (SIGNED ? 'SIGNED OFF' : 'DRAFT') + '.docx');
  const sections = [{ properties: { page }, headers: { default: header() }, footers: { default: L.mkFooter(NAME + '  |  ' + STATUS) }, children }];
  fs.writeFileSync(file, await Packer.toBuffer(new Document({ ...L.docBase('Creamy ' + NAME + ' ' + STATUS), sections })));
  console.log('written', file);
})();
