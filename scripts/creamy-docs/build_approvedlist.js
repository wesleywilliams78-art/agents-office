// Approved product and ingredient list (Chapter 1.4), dark. usage: node build_approvedlist.js out.docx bg_first.png bg_inner.png [SIGNED OFF]
// Data: approved_list_data.json, derived from the Drive recipe book "oppskrift Creamy.docx" (names and ingredients only, no weights, no costs).
const fs = require('fs');
const run = require('./rollout_common.js');
const D = JSON.parse(fs.readFileSync(__dirname + '/approved_list_data.json', 'utf8'));
const short = (n) => n.replace(/\s*\(.*?\)/g, '');
const CATS = [
  ['Waffles', 'Waffles'], ['Mini waffles', 'Mini waffles'], ['Gluten-free waffles', 'Gluten-free waffles'], ['Crepes', 'Crepes'],
  ['Cookie dough', 'Cookie dough'], ['Dubai chocolate', 'Dubai chocolate'], ['Fruit cups', 'Fruit cups'], ['American pancakes', 'American pancakes'],
  ['Milkshakes', 'Milkshakes'], ['Mocktails', 'Mocktails'], ['Lemonades', 'Lemonades'],
];
const GROUPS = ['Batters, doughs and mixes', 'Ice cream and dairy', 'Chocolate, spreads and sauces', 'Fruit, berries and herbs', 'Biscuits, sweets and toppings', 'Drinks and syrups'];
const catOf = {}; D.prods.forEach((p) => { catOf[p.name] = p.cat; });

run({ title: ['APPROVED PRODUCT', '& INGREDIENT LIST'], shortTitle: 'Approved Product and Ingredient List', docTitle: 'Creamy Approved Product and Ingredient List', kicker: 'HEAD OFFICE LIST  |  CHAPTER 1.4' }, (L, { SIGNED, STATUS }) => {
  const { C, W } = L;
  const out = [
    L.callout('PURPOSE', 'The list of what a Creamy unit may serve and what it may serve it with. Only products on this list are sold, and only ingredients on this list go into them. Nothing else is bought, tested or served as a "local special".', C.PINK), L.gap(360),
    L.metaTable([
      ['Manual chapter', 'Chapter 1.4 Brand standards overview: non-negotiables (a) and (b). Names are taken from the recipe book; no gram weights, no costs'],
      ['Owner', 'Creamy Head Office (Adnan Tasleem). Units may not edit this list'],
      ['Controlling documents', 'Recipe book and portion specification for quantities and method. Approved ingredient specification list (Chapter 2.4) for product codes. This list says what is approved; those say how much and which exact product'],
      ['Status', STATUS],
      ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
    ]),
    L.h1('How to use this list'),
    L.numbered('n1', 'Serve only the products in Part A. A new product, special, seasonal or promotional item goes through the new-product approval gate (Chapter 5.2) and is added here only when Head Office has approved it in writing.'),
    L.numbered('n1', 'Buy and use only the ingredients in Part B, from the supplier shown. Where a code is shown it must match the delivery. If a specified item is unavailable, follow the single substitution procedure in Chapter 2.4. Never source independently.'),
    L.numbered('n1', 'Quantities and method are never taken from this list. They come from the recipe book, which controls.'),
    L.numbered('n1', 'When Head Office changes this list it issues a new version through the rollout process (Chapter 1.3), with 2 weeks notice for a standard change or 48 hours if urgent or regulatory. Each unit confirms within 5 working days. A unit holds the current version only.'),

    L.h1('Part A: Approved products', true),
    L.note(D.prods.length + ' products on the recipe book. "Made with" lists the main components; the recipe book holds every quantity. Every product is finished with icing sugar unless the recipe book says otherwise.'),
  ];
  CATS.forEach(([cat, label]) => {
    const rows = D.prods.filter((p) => p.cat === cat).map((p) => [p.name, p.keys.filter((k) => k !== 'isugar').map((k) => short(D.ING[k][0]).toLowerCase()).join(', ')]);
    if (!rows.length) return;
    out.push(L.section(label + ' (' + rows.length + ')'));
    out.push(L.dataTable(['Product', 'Made with'], [3300, W - 3300], rows, 70));
    out.push(L.gap(120));
  });

  out.push(L.h1('Part B: Approved ingredients'));
  out.push(L.note('One line per ingredient, whichever products use it. A supplier is shown only where the manual or the Delivery Quality Check Form names one. Head Office completes the rest and the product code column.'));
  GROUPS.forEach((g) => {
    const keys = Object.keys(D.ING).filter((k) => D.ING[k][1] === g && D.used[k]);
    const rows = keys.map((k) => {
      const uses = D.used[k];
      const cats = []; uses.forEach((u) => { const c = catOf[u] || (u === 'Extra toppings' ? 'Extra toppings' : u.startsWith('Waffle prep') ? 'Waffle preparation' : null); if (c && !cats.includes(c)) cats.push(c); });
      const n = uses.filter((u) => catOf[u]).length;
      const where = (n ? n + ' product' + (n > 1 ? 's' : '') : 'Waffle preparation') + (cats.length && n ? ': ' + cats.slice(0, 3).join(', ') + (cats.length > 3 ? ' +' + (cats.length - 3) : '') : '');
      return [D.ING[k][0], D.ING[k][2] || 'Head Office to confirm', 'Tbc', where];
    });
    out.push(L.section(g + ' (' + rows.length + ')'));
    out.push(L.dataTable(['Ingredient', 'Supplier / brand', 'Code', 'Used in'], [2900, 2800, 900, W - 6600], rows, 60));
    out.push(L.gap(120));
  });

  out.push(L.h1('Part C: Open for Head Office'));
  out.push(L.note('These do not stop the list being used. They are what Head Office still adds to make it final.'));
  out.push(L.dataTable(['No.', 'Open item', 'Why it matters'], [600, 4200, W - 4800], [
    ['1', 'Product code, grade and exact brand for every ingredient in Part B', 'The delivery check compares each delivery with the code. These are held in the approved ingredient specification list (Chapter 2.4), still waiting on product codes from Head Office'],
    ['2', 'Powerking or Red Bull for the four Red Bull mojitos', 'The recipe book uses Powerking; the menu names say Red Bull. The list names one product. A product served under another name is a misdescription risk'],
    ['3', 'Supplier of the gluten-free waffle mix', 'The three gluten-free waffles use their own mix, which is not the Vaffelprinsen mix'],
    ['4', 'Pancake mix, cookie dough and ice cream: supplier or make', 'Not named in the manual. Needed before a unit can order them'],
    ['5', 'Hot drinks (coffee list) and bought-in ice cream', 'On the sales data but no recipe card in the recipe book, so not listed in Part A yet'],
    ['6', 'Crepe mix quantity', 'The recipe book marks 160 g with a question mark. The quantity belongs in the recipe book, not this list'],
  ], 100));
  out.push(L.gap(200));
  out.push(L.callout('RELATED', 'Recipe book and portion specification, Approved ingredient specification list (Chapter 2.4), Allergen matrix, New-product approval form and gate (Chapter 5.2), Master Changelog and Rollout Log (Chapter 1.3). Questions go to Creamy Head Office.', C.SOFT));
  return out;
});
