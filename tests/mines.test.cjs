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
  M.PB.forEach((p, i) => { M.setSize(p.g); const E = 2 * (p.g[0] + p.g[1]);
    assert.equal(M.conflicts(p.mine).size, 0, 'problème ' + (i + 1)); assert.equal(M.hiddenGems(p.mine).length, 0, 'problème ' + (i + 1));
    assert.equal(new Set([...Array(E)].map((_, e) => M.LAB(e))).size, E); assert.ok(p.log.length < E);
    for (const l of p.log) { const a = M.shoot(p.mine, l.e); assert.equal(a.x, l.x); assert.equal(a.m, l.m); } });
});
test('problèmes : une nouvelle règle par série, seule puis mélangée, et des grilles qui ne rétrécissent jamais', () => {
  const debut = { j: 4, b: 5, h: 6, r: 7, T: 9, N: 10, Q: 11 }, base = 'RJBWw'; let taille = 0; const vus = new Set();
  M.PB.forEach((p, i) => { const c = Math.floor(i / 10) + 1, j = i % 10, k = p.kinds.join(''), n = 'problème ' + (i + 1) + ' : ' + k, fois = x => p.kinds.filter(y => y === x).length;
    const a = p.g[0] * p.g[1]; assert.ok(a >= taille, n); taille = a; const cle = JSON.stringify([p.g, p.mine]); assert.ok(!vus.has(cle), n); vus.add(cle);
    for (const [x, d] of Object.entries(debut)) { if (c < d) assert.ok(!k.includes(x), n); if (c === d) assert.ok(k.includes(x), n); if (j < 4 && c < 15 && c !== d && !(c === 8 && 'rjbh'.includes(x))) assert.ok(!k.includes(x), n + ' : règle seule'); }
    const max = Math.max(...p.kinds.map(fois)), jumeaux = [['r', 'R'], ['j', 'J'], ['b', 'B'], ['h', 'W'], ['h', 'w']].some(([x, y]) => k.includes(x) && k.includes(y));
    if (c < 3) assert.equal(max, 1, n); if (c === 3) assert.equal(max, 2, n); if (c > 3 && c < 13 && j < 4) assert.equal(max, 1, n); if (c === 14) assert.ok(max >= 3, n); if (c < 14) assert.ok(max < 3, n);
    if (c < 8) assert.ok(!jumeaux, n); if (c === 8) assert.ok(jumeaux, n); if (c === 13) assert.ok(k.length >= 10, n);
    if (c === 12) { M.setSize(p.g); assert.ok(Math.max(...p.log.map(l => M.shoot(p.mine, l.e).hits)) >= 8, n); }
    if (c === 15 && j > 3) for (const x of 'TNQrjbh') assert.ok(k.includes(x), n); });
});
