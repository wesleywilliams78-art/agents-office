// Shared wrapper for the Chapter 1.3 rollout set (dark style). usage in each build script: run(spec, (L, ctx) => children)
const fs = require('fs');
const { Document, Packer } = require('docx');
const L = require('./sop_lib.js');
const { C } = L;
// argv: out.docx bg_first.png bg_inner.png [SIGNED OFF]
module.exports = function run(c, makeChildren) {
  const SIGNED = process.argv[5] === 'SIGNED OFF';
  const STATUS = SIGNED ? 'SIGNED OFF v1.0' : 'DRAFT v1.0';
  const statusLine = SIGNED ? STATUS + '. Reviewed and confirmed by Wesley Williams on 24 November 2026.' : STATUS + '. Awaiting review by Wesley Williams. Not yet signed off.';
  const children = [
    ...L.titleBlock({ title: c.title, shortTitle: c.shortTitle }, 60, c.kicker || 'TEMPLATE  |  CHAPTER 1.3'),
    L.callout('STATUS', statusLine, C.SOFT), L.gap(260),
    ...makeChildren(L, { SIGNED, STATUS }),
  ];
  const doc = new Document({ ...L.docBase(c.docTitle + ' ' + STATUS),
    sections: [{ properties: { titlePage: true, page: { size: { width: 11906, height: 16838 }, margin: { top: 1500, bottom: 1300, left: 1134, right: 1134, header: 600, footer: 560 } } },
      headers: { first: L.mkHeader(process.argv[3]), default: L.mkHeader(process.argv[4]) },
      footers: { first: L.mkFooter(c.shortTitle + '  |  ' + STATUS), default: L.mkFooter(c.shortTitle + '  |  ' + STATUS) }, children }] });
  Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written', process.argv[2]); });
};
