const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
require('../compte.js'); const { fusion, fusionJeux, creer } = globalThis.Compte;
const v = s => ({ s, t: 10, q: 5 });
test('fusion : rien ne se perd, le premier score enregistré en ligne reste', () => {
  const d = fusion({ P: { 0: v(1), 1: v(2) }, PV: 2, PS: { 0: v(3) }, A: { 2: { el: 5 }, 4: { el: 9 }, p1: { el: 3 } }, Z: { z: { a: 1 }, t: 10 }, S: { moi: { t: 5 } } },
    { P: { 0: v(3), 2: v(1) }, PV: 2, PS: { 1: v(1) }, A: { 4: { el: 20 }, p5: { el: 1 } }, Z: { z: { b: 1 }, t: 20 }, S: { moi: { t: 1 }, autre: { t: 7 } } });
  assert.deepEqual(Object.keys(d.P), ['0', '1', '2']); assert.equal(d.P[0].s, 3); assert.deepEqual(Object.keys(d.PS), ['0', '1']);
  assert.deepEqual(d.A, { 4: { el: 20 }, p5: { el: 1 } }); assert.deepEqual(d.Z.z, { b: 1 }); assert.deepEqual(d.S, { moi: { t: 5 }, autre: { t: 7 } });
});
test('fusion : compte neuf, appareil neuf, ancienne édition des problèmes', () => {
  const a = { P: { 3: v(2) }, PV: 2, PS: { 1: v(1) }, A: {}, Z: { z: null, t: 0 }, S: {} };
  assert.deepEqual(fusion(a, null).P, a.P); assert.deepEqual(fusion({}, a).P, a.P); assert.deepEqual(fusion(a, { PV: 1, PS: { 9: v(3) } }).PS, a.PS);
});
test('session : une panne de réseau ne déconnecte pas, un jeton refusé oui', async () => {
  const m = {}, stock = { getItem: k => m[k] ?? null, setItem: (k, x) => m[k] = x, removeItem: k => delete m[k] };
  let mode = 'ok'; const rep = (s, o) => ({ ok: s < 400, status: s, text: async () => JSON.stringify(o) });
  const c = creer(stock, async u => { if (mode === 'panne') throw Error(); if (u.includes('refresh_token') && mode === 'refus') return rep(400, { error_code: 'refresh_token_not_found' }); if (u.includes('/token')) return rep(200, { access_token: 'a', refresh_token: 'r', expires_in: 1, user: { id: 'u', email: 'x' } }); return rep(200, []); });
  await c.connecter('x', 'y'); assert.equal(c.session.id, 'u'); assert.equal(await c.charger(), null);
  mode = 'panne'; await assert.rejects(c.charger(), e => e.code === 'reseau'); assert.ok(c.session);
  mode = 'refus'; await assert.rejects(c.charger(), e => e.code === 'session'); assert.equal(c.session, null);
});
test('compte.js est disponible hors connexion', () => assert.ok(fs.readFileSync(path.join(__dirname, '../sw.js'), 'utf8').includes("'compte.js'")));
test('scores des jeux : le meilleur résultat reste, un abandon ne retire rien', () => {
  const d = fusionJeux({ bloc: { 0: { s: 1, t: 50, c: 9 }, 1: { s: 0, t: 0, c: 0, a: 1 }, 2: { s: 2, t: 5, c: 4 } } }, { bloc: { 0: { s: 3, t: 60, c: 5 }, 2: { s: 0, t: 0, c: 0, a: 1 } }, fil: { 4: { s: 1, t: 1, c: 0 } } });
  assert.deepEqual(d, { bloc: { 0: { s: 3, t: 50, c: 5 }, 1: { s: 0, t: 0, c: 0, a: 1 }, 2: { s: 2, t: 5, c: 4 } }, fil: { 4: { s: 1, t: 1, c: 0 } } });
});
