// Les mines des deux chemins sont fixes : leur empreinte ne doit jamais changer, sinon les scores ne sont plus comparables.
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const h = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const M = new Function(h.slice(h.indexOf('/*ENGINE*/'), h.indexOf('/*END*/')) + ';return {BIG,PB,CP,shoot,LAB,FIX,LV,enc,dec,setSize,conflicts,hiddenGems,makeMine,rnd}')();
test('150 mines valides, 1 à 140 inchangées', () => {
  assert.equal(M.FIX.length, 150);
  M.FIX.forEach((d, i) => { assert.ok(d, 'niveau ' + (i + 1)); assert.deepEqual(d.g, M.LV[i].g); assert.equal(d.mine.map(x => x.k).sort().join(''), [...M.LV[i].k].sort().join('')); });
  assert.equal(crypto.createHash('sha1').update(M.FIX.slice(0, 140).map(d => M.enc(d.mine, d.g)).join()).digest('hex'), 'f1507d641bbae208fbb1f5c63cc1f8d15135ccc0');
});
test('codes : aller-retour, et fautes de frappe refusées', () => {
  let faux = 0, n = 0;
  for (let z = 0; z < 300; z++) { const L = M.LV[z % 150]; M.setSize(L.g); const m = M.makeMine(L.k, .5), c = M.enc(m, L.g), d = M.dec('Code : ' + c.toLowerCase().match(/.{1,4}/g).join('-') + '. Mon score'); assert.ok(d); assert.equal(M.enc(d.mine, d.g), c);
    const i = M.rnd(c.length), x = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'[M.rnd(32)]; if (x !== c[i]) { n++; if (M.dec(c.slice(0, i) + x + c.slice(i + 1))) faux++; } }
  assert.ok(faux <= 3, faux + ' fautes acceptées sur ' + n);
});
test('libre géante : mine valide, 52 entrées distinctes, code aller-retour', () => {
  M.setSize(M.BIG); const K = [...'JJRRBBWWwwTTNNQQ'];
  for (let z = 0; z < 4; z++) { const m = M.makeMine(K, 1, 6); assert.ok(m); assert.equal(m.length, 16); assert.equal(M.conflicts(m).size, 0); assert.equal(M.hiddenGems(m).length, 0);
    assert.equal(new Set([...Array(52)].map((_, e) => M.LAB(e))).size, 52); const c = M.enc(m, M.BIG), d = M.dec(c); assert.ok(d); assert.equal(M.enc(d.mine, d.g), c); M.setSize(M.BIG); }
});
test('150 problèmes : pièces valides, rayons exacts, repères tous différents', () => {
  assert.equal(M.PB.length, 150); assert.equal(M.CP.length, 15);
  assert.equal(crypto.createHash('sha1').update(JSON.stringify(M.PB.slice(0, 80))).digest('hex'), '9a1d057f6b1c3ae71291fb09ec0107be92078c99', 'problèmes 1 à 80 inchangés');
  M.PB.forEach((p, i) => { M.setSize(p.g); const E = 2 * (p.g[0] + p.g[1]);
    assert.equal(M.conflicts(p.mine).size, 0, 'problème ' + (i + 1)); assert.equal(M.hiddenGems(p.mine).length, 0, 'problème ' + (i + 1));
    assert.equal(new Set([...Array(E)].map((_, e) => M.LAB(e))).size, E); assert.ok(p.log.length < E);
    for (const l of p.log) { const a = M.shoot(p.mine, l.e); assert.equal(a.x, l.x); assert.equal(a.m, l.m); } });
});
