const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const R = path.join(__dirname, '..'), lire = f => fs.readFileSync(path.join(R, f), 'utf8');
const ctx = vm.createContext({ console }); vm.runInContext('const NIV={},JEU={},REGLES={};', ctx);
const charge = f => vm.runInContext(lire('jeux/' + f), ctx), niv = j => vm.runInContext('NIV.' + j, ctx), regle = j => vm.runInContext('REGLES.' + j, ctx);
test('tous les fichiers des jeux sont disponibles hors connexion et dans la mise à jour', () => {
  const sw = lire('sw.js'), v = JSON.parse(lire('version.json')).fichiers;
  for (const f of fs.readdirSync(path.join(R, 'jeux'))) { assert.ok(sw.includes("'jeux/" + f + "'"), f); assert.ok(v.includes('jeux/' + f), f); }
});
test('Bloc : 150 niveaux, chaque solution gagne, difficulté croissante', () => {
  charge('bloc.niv.js'); charge('bloc.js'); const N = niv('bloc'), B = regle('bloc'); assert.equal(N.length, 150); let av = 0;
  N.forEach((n, i) => { let s = B.depart(n.g); [...n.s].forEach((d, k) => { s = B.bouge(n.g, s, +d); assert.equal(s.etat, k === n.s.length - 1 ? 'gagne' : 'ok', 'niveau ' + (i + 1)); }); assert.ok(n.s.length >= av - 3, 'niveau ' + (i + 1)); av = Math.max(av, n.s.length); });
});
test('Bloc : les coups se cumulent après une chute ou « Recommencer », avec 2 à 4 fois le minimum', () => {
  const N = niv('bloc'), o = i => vm.runInContext(`JEU.bloc.objectif(NIV.bloc[${i}],${i})`, ctx);
  assert.ok(o(0).cumul); N.forEach((n, i) => { const r = o(i).c / n.s.length; assert.ok(r >= 1.95 && (r <= 4.05 || o(i).c === n.s.length + 4), 'niveau ' + (i + 1)); });
});
test('Aiguillages : 150 niveaux, chaque réglage de la solution amène tous les trains', () => {
  charge('aiguillages.regles.js'); charge('aiguillages.niv.js'); const N = niv('aiguillages'), A = regle('aiguillages'); assert.equal(N.length, 150);
  N.forEach((n, i) => { assert.ok(A.jouer(n, n.sw, n.re).ok, 'niveau ' + (i + 1)); assert.equal(n.sw.length, n.na); assert.ok(n.re.every(r => r <= n.D)); assert.ok(!A.jouer(n, n.ini, n.re.map(() => 0)).ok || i < 9, 'déjà gagné ' + (i + 1)); });
  const tr = N.map(n => n.trains.length); assert.ok(tr.every((t, i) => !i || t >= tr[i - 1])); assert.equal(new Set(N.map(n => JSON.stringify(n.c))).size, 150);
});
test('Brochettes : 150 niveaux, chaque solution trie tout', () => {
  charge('brochettes.regles.js'); charge('brochettes.niv.js'); const N = niv('brochettes'), B = regle('brochettes'); assert.equal(N.length, 150);
  N.forEach((n, i) => { const P = n.b.map(b => [...b.f]), nb = {}; P.flat().forEach(k => nb[k] = (nb[k] || 0) + 1); assert.ok(Object.values(nb).every(v => v === n.k));
    n.s.forEach(([a, b]) => { const q = B.peut(n, P, a, b); assert.ok(q, 'niveau ' + (i + 1)); P[b].push(...P[a].splice(-q)); }); assert.ok(B.gagne(n, P), 'niveau ' + (i + 1)); });
});
test('Pièces : 150 niveaux différents, la solution remplit tout avec les pièces données', () => {
  charge('pieces.regles.js'); charge('pieces.niv.js'); const N = niv('pieces'), P = regle('pieces'); assert.equal(N.length, 150); assert.equal(new Set(N.map(n => JSON.stringify(n))).size, 150);
  N.forEach((n, i) => { assert.ok(P.gagne(n, n.p.map(p => p.sol)), 'niveau ' + (i + 1)); n.p.forEach(p => p.sol && assert.ok(P.oris(p.c).has(P.cle(p.sol)), 'niveau ' + (i + 1))); assert.ok(n.p.length <= 14); });
});
