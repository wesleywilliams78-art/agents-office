// Serveringsbevilling Application Guide (Chapter 2.3), printable white: page 1 what applies in every city and Altinn access,
// then Oslo, Bergen, Trondheim, Stavanger and Kristiansand, and an application record.
// Creamy rules: manual 2.3 wording. City details: each kommune's own pages, read 27 November 2026 (URLs below).
// No VERIFY tags, no advisor, no fees or costs. Where a kommune does not publish an item, it is left out.
// usage: node build_kommuneguide.js outDir DRAFT|"SIGNED OFF"
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, Table, TableRow, TableCell, WidthType, ExternalHyperlink } = require('docx');
const L = require('./sop_lib_light.js');
const { C, W, r } = L;
const OUT = process.argv[2];
const SIGNED = process.argv[3] === 'SIGNED OFF';
const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
const NAME = 'Serveringsbevilling Application Guide';
const statusLine = STATUS + (SIGNED ? '. Signed off by Wesley Williams, 27 November 2026.' : '. Awaiting review. Not yet signed off.');
const BOX = '☐';

const heading = (title, sub, pageBreakBefore = false) => [
  new Paragraph({ pageBreakBefore, keepNext: true, spacing: { before: 0, after: 40 }, children: [r(title.toUpperCase(), { size: 34, bold: true, color: C.WHITE })] }),
  new Paragraph({ keepNext: true, spacing: { after: 140 }, border: { bottom: { style: 'single', size: 18, color: C.PINK, space: 8 } },
    children: [r(sub, { size: 17, color: C.PINK, bold: true, characterSpacing: 40 })] }),
];
const hair = { style: 'single', size: 4, color: C.HAIR };
const pinkRule = { style: 'single', size: 12, color: C.PINK };
const none = { style: 'none', size: 0, color: C.GROUND };
const link = (text, url, size = 18) => new ExternalHyperlink({ link: url, children: [r(text, { size, color: 'B0106A', underline: {} })] });
// A cell takes a string or a list of lines; a line is a string or a list of runs.
const tc = (content, width, o = {}) => new TableCell({
  width: { size: width, type: WidthType.DXA }, verticalAlign: 'center',
  margins: { top: o.pad || 64, bottom: o.pad || 64, left: 100, right: 100 },
  borders: { top: none, left: none, right: none, bottom: o.rule ? pinkRule : hair },
  children: (Array.isArray(content) ? content : [content]).map((line) => new Paragraph({ spacing: { after: 0 },
    children: Array.isArray(line) ? line : [r(line, { size: o.size || 18, bold: o.bold, color: o.color || C.TEXT, characterSpacing: o.spacing || 0 })] })),
});
const table = (headers, widths, rows, o = {}) => new Table({
  width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA }, columnWidths: widths,
  rows: [
    ...(headers ? [new TableRow({ tableHeader: true, cantSplit: true, children: headers.map((h, i) => tc(h.toUpperCase(), widths[i], { color: C.PINK, bold: true, size: 14, rule: true })) })] : []),
    ...rows.map((cells) => new TableRow({ cantSplit: true, height: o.height ? { value: o.height, rule: 'atLeast' } : undefined,
      children: cells.map((t, i) => tc(t, widths[i], { bold: o.boldCols ? o.boldCols.includes(i) : false, pad: o.pad })) })),
  ],
});
const point = (t) => new Paragraph({ numbering: { reference: 'bul', level: 0 }, spacing: { after: 30, line: 252 }, children: [r(t, { size: 19 })] });
const step = (t) => new Paragraph({ numbering: { reference: 'n1', level: 0 }, spacing: { after: 30, line: 252 }, children: [r(t, { size: 19 })] });
const ticks = (items) => table(['Attach or have ready', 'Done'], [W - 800, 800], items.map((t) => [t, BOX]), { pad: 50 });

// City details, as each kommune publishes them.
const CITIES = [
  { name: 'Oslo', office: 'Næringsetaten',
    form: ['skjema.oslo.kommune.no/id/4241', 'https://skjema.oslo.kommune.no/id/4241'],
    page: 'https://www.oslo.kommune.no/skatt-og-naring/salg-servering-og-skjenking/soke-bevilling-eller-gjore-endringer/serveringsbevilling/',
    who: 'The board chair (styreleder), the daglig leder or a person with the Altinn role “kommunale tjenester”.',
    time: 'Usually within 60 days, counted from when the kommune has the documents it needs.',
    contact: [['21 80 21 80'], ['postmottak@nae.oslo.kommune.no'], ['Tollbugata 27, 0157 Oslo']],
    attach: ['Proof that the daglig leder has passed the etablererprøve, if it was not taken in Oslo. It can follow if the exam is not yet taken.',
      'Taking over a licensed site only: documentation of the transfer.'] },
  { name: 'Bergen', office: 'Kontor for skjenkesaker',
    form: ['Bergen online form BK015', 'https://skjema.bergen.kommune.no/viewer/bergen/BK015-SKJENK-Soknad_serveringsbevilling'],
    page: 'https://www.bergen.kommune.no/innbyggerhjelpen/naring-avgifter-og-anskaffelser/naring/bevilling-og-tillatelser/soknad-om-serveringsbevilling',
    time: '1 to 2 months. Missing documents are given a deadline; missing it can lead to refusal.',
    contact: [['53 03 57 75 (08:00 to 15:00)'], ['skjenkesaker@bergen.kommune.no'], ['Strandgaten 5, Bergen']],
    attach: ['Operating concept for the site (driftskonsept)', 'Lease for the serving premises (leiekontrakt)',
      'Use permit: the premises are regulated for serving food and drink (brukstillatelse)', 'Confirmation of registration with Mattilsynet',
      'Share register extract, or proof of sole-trader registration (aksjebok)', 'Occupational injury insurance for all employees at the site (yrkesskadeforsikring)',
      'Etablererprøve passed; proof attached if taken in another kommune'] },
  { name: 'Trondheim', office: 'Eierskapsenheten, bevillingsgruppa',
    form: ['Min side, minside.trondheim.kommune.no/bevilling', 'https://minside.trondheim.kommune.no/bevilling'],
    page: 'https://www.trondheim.kommune.no/tema/klima-miljo-og-naring/tillatelser-og-bevillinger/bevillinger/',
    who: 'For a company: a person given the Altinn access package “Mine sider hos kommunen” for that company.',
    time: 'As soon as possible and within 60 days of a complete application.',
    contact: [['Bevillingsgruppa 95 16 64 13'], ['Eierskapsenheten switchboard 97 74 34 00'], ['In writing: a general enquiry on Min side']],
    attach: ['Building authority approval for serving in the premises, with an approved change of use if they are regulated for another purpose',
      'Etablererprøve passed by the daglig leder', 'Every attachment the online form asks for'] },
  { name: 'Stavanger', office: 'Juridisk avdeling',
    form: ['Stavanger online form', 'https://skjema.no/stavanger/1103_702428'],
    page: 'https://www.stavanger.kommune.no/naring-og-arbeidsliv/salgs--og-skjenkebevillinger/serveringsbevilling/',
    time: 'Usually within 60 days, counted from when the kommune has the documents it needs. Have every attachment before sending.',
    contact: [['51 50 70 90'], ['bente.mellegard@stavanger.kommune.no'], ['Post: Postboks 8001, 4068 Stavanger']],
    attach: ['Company certificates for every company involved in running the site (firmaattest)', 'Etablererprøve confirmation for the daglig leder',
      'Lease or deed; for a sublease, also the permission to sublet and the sublease', 'Shareholder register, no older than six months, with ownership in percent',
      'Ownership overview down to individuals, including any companies behind the operating company', 'Floor plan with the serving area indoors, and outdoors if any, clearly shaded',
      'Auditor or accountant documentation of the employment of the styrer and deputy', 'Outdoor serving only: landowner’s permission, and the area in m² with length and width',
      'Taking over an existing business only: the transfer agreement'] },
  { name: 'Kristiansand', office: 'Bevilling, Innbyggertorg',
    form: ['Altinn: ikta.apps.altinn.no/ikta/soknad-bevillinger', 'https://ikta.apps.altinn.no/ikta/soknad-bevillinger'],
    page: 'https://www.kristiansand.kommune.no/bevilling',
    who: 'The registered owner, board chair or daglig leder, or a person one of them has given the rights to in Altinn.',
    time: 'Within 60 days, counted from when the kommune has the documents it needs.',
    contact: [['38 07 50 00'], ['Bevilling@Kristiansand.kommune.no'], ['Rådhusgata 18, 4611 Kristiansand']],
    attach: ['Lease (leiekontrakt)', 'Occupancy calculation from an approved firm (beregning av personantall)',
      'Proof the daglig leder passed the etablererprøve, if it was not taken in Kristiansand', 'Floor plans showing areas and functions, with tables and chairs drawn in',
      'Copy of the Mattilsynet registration', 'Shareholder register (aksjeeierbok)', 'Employment agreement for the daglig leder',
      'Use approval from the planning and building authority (bruksgodkjennelse)'] },
];

const city = (c, pageBreakBefore) => [
  ...heading(c.name, c.office.toUpperCase(), pageBreakBefore),
  table(null, [1900, W - 1900], [
    ['Apply here', [[link(c.form[0], c.form[1])]]],
    ...(c.who ? [['Who applies', c.who]] : []),
    ['Time', c.time],
    ['Contact', c.contact.map((l) => l[0])],
    ['Kommune page', [[link('Serving licence page', c.page)]]],
  ], { boldCols: [0], pad: 50 }),
  L.gap(120),
  ticks(c.attach),
];

const page1 = [
  ...heading(NAME, 'CHAPTER 2.3  |  OSLO, BERGEN, TRONDHEIM, STAVANGER, KRISTIANSAND'),
  L.callout('THE RULE', 'Lodge the application with the kommune at least 12 weeks before the planned opening date. The licence is held before the first public service, soft launch included.', C.PINK, 90),
  L.section('Before you apply, in every city'),
  table(['Step', 'Done'], [W - 800, 800], [
    'The company is registered in Brønnøysundregistrene and has an organisasjonsnummer, before any contract, lease or licence application is signed in its name',
    'Daglig leder decided and recorded: the Franchise Owner / Operator, unless an Operations Manager recruited at least 16 weeks before opening is named instead',
    'Etablererprøve booked, allowing at least 4 weeks to prepare. If the certificate is not ready when you lodge, send it as soon as you pass, always before the decision',
    'Zoning and change-of-use rules allow food service in the premises',
    'Lease, ownership details and floor plan ready',
    'The person applying has access in Altinn for the company',
    'Bergen and Kristiansand only: food business registered with Mattilsynet, as both ask for it with the application',
  ].map((t) => [t, BOX]), { pad: 50 }),
  L.section('Who can be licensed'),
  point('Good conduct (uklanderlig vandel) is required. The police and the tax authority are consulted.'),
  point('The daglig leder has passed the etablererprøve, and is employed at the site unless an owner fills the role.'),
  L.section('Give a person access in Altinn'),
  L.para([r('The styreleder, the daglig leder or a person with the relevant Altinn role applies. To give someone else access:', { size: 19 })], { spacing: { after: 60 }, keepNext: true }),
  step('In Altinn, choose the company, then Tilgangsstyring and Brukere.'),
  step('Pick the person, or Ny bruker to add them.'),
  step('On the Tilgangspakker tab choose Gi fullmakt, and give the access this application needs. The city pages name it where the kommune does.'),
  L.section('Apply'),
  point('Open the form on the city page that follows, sign in, complete it, attach the documents and send it.'),
  point('Check the kommune page before you apply. Its current list of documents is the one that counts.'),
];

const record = [
  L.section('Application record'),
  table(['Entry', 'Detail'], [4100, W - 4100], [
    'Unit and address', 'Kommune', 'Planned soft-launch date', 'Latest lodging date (12 weeks before opening)', 'Date lodged', 'Kommune reference',
    'Missing documents asked for, and date sent', 'Decision and date', 'Licence filed at the unit and sent to Head Office for the licence register',
  ].map((t) => [t, '']), { height: 400, boldCols: [0], pad: 40 }),
  L.note('Application not lodged 12 weeks before opening: Head Office reviews the opening date. Head Office contact: Adnan Tasleem, adnan@creamy.no, +47 45131313.'),
  L.note('City details taken from each kommune’s website, 27 November 2026. ' + statusLine),
];

const [oslo, bergen, trondheim, stavanger, kristiansand] = CITIES;
const children = [
  ...page1,
  ...city(oslo, true), L.gap(260), ...city(bergen, false),
  ...city(trondheim, true), L.gap(260), ...city(stavanger, false),
  ...city(kristiansand, true), L.gap(120), ...record,
];

const doc = new Document({ ...L.docBase('Creamy ' + NAME + ' ' + STATUS), sections: [{
  properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1150, bottom: 850, left: 1134, right: 1134, header: 450, footer: 380 } } },
  headers: { default: L.mkHeader() }, footers: { default: L.mkFooter(NAME + '  |  ' + STATUS) },
  children,
}] });
fs.mkdirSync(OUT, { recursive: true });
const file = path.join(OUT, '2.3 Creamy ' + NAME + ' v1.0 ' + (SIGNED ? 'SIGNED OFF' : 'DRAFT') + '.docx');
Packer.toBuffer(doc).then((b) => { fs.writeFileSync(file, b); console.log('written', file); });
