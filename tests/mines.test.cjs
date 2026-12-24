// Les 100 mines de la route sont fixes : leur empreinte ne doit jamais changer, sinon les scores ne sont plus comparables.
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const h = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const M = new Function(h.slice(h.indexOf('/*ENGINE*/'), h.indexOf('/*END*/')) + ';return {BIG,BIGK,shoot,LAB,FIX,LV,enc,dec,setSize,conflicts,hiddenGems,makeMine,rnd}')();
test('100 mines valides et inchangées', () => {
  assert.equal(M.FIX.length, 100);
  M.FIX.forEach((d, i) => { assert.ok(d, 'niveau ' + (i + 1)); assert.deepEqual(d.g, M.LV[i].g); assert.equal(d.mine.map(x => x.k).sort().join(''), [...M.LV[i].k].sort().join('')); });
  assert.equal(crypto.createHash('sha1').update(M.FIX.map(d => M.enc(d.mine, d.g)).join()).digest('hex'), '3a6b94dbf14af6d1353410a5aeb98818a1d2ddca');
});
test('codes : aller-retour, et fautes de frappe refusées', () => {
  let faux = 0, n = 0;
  for (let z = 0; z < 300; z++) { const L = M.LV[z % 100]; M.setSize(L.g); const m = M.makeMine(L.k, .5), c = M.enc(m, L.g), d = M.dec('Code : ' + c.toLowerCase().match(/.{1,4}/g).join('-') + '. Mon score'); assert.ok(d); assert.equal(M.enc(d.mine, d.g), c);
    const i = M.rnd(c.length), x = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'[M.rnd(32)]; if (x !== c[i]) { n++; if (M.dec(c.slice(0, i) + x + c.slice(i + 1))) faux++; } }
  assert.ok(faux <= 3, faux + ' fautes acceptées sur ' + n);
});
test('mode impossible : mine valide, 52 entrées distinctes, code aller-retour', () => {
  M.setSize(M.BIG);
  for (let z = 0; z < 4; z++) { const m = M.makeMine(M.BIGK, 1, 6); assert.ok(m); assert.equal(m.length, 16); assert.equal(M.conflicts(m).size, 0); assert.equal(M.hiddenGems(m).length, 0);
    assert.equal(new Set([...Array(52)].map((_, e) => M.LAB(e))).size, 52); const c = M.enc(m, M.BIG), d = M.dec(c); assert.ok(d); assert.equal(M.enc(d.mine, d.g), c); M.setSize(M.BIG); }
});
