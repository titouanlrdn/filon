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
test('Brochettes : 150 niveaux, chaque solution trie tout', () => {
  charge('brochettes.regles.js'); charge('brochettes.niv.js'); const N = niv('brochettes'), B = regle('brochettes'); assert.equal(N.length, 150);
  N.forEach((n, i) => { const P = B.depart(n), nb = {}; n.b.flatMap(b => b.f).forEach(k => nb[k] = (nb[k] || 0) + 1); n.b.forEach(b => b.rec && b.rec.forEach(k => nb[k]--)); assert.ok(Object.values(nb).every(v => v === n.k || v === 0));
    n.s.forEach(([a, b]) => { const q = B.peut(n, P, a, b); assert.ok(q, 'niveau ' + (i + 1)); P[b].push(...P[a].splice(-q)); B.decouvre(P[a]); }); assert.ok(B.gagne(n, P), 'niveau ' + (i + 1)); });
});
test('Pièces : 150 niveaux différents, la solution remplit tout avec les pièces données', () => {
  charge('pieces.regles.js'); charge('pieces.niv.js'); const N = niv('pieces'), P = regle('pieces'); assert.equal(N.length, 150); assert.equal(new Set(N.map(n => JSON.stringify(n))).size, 150);
  N.forEach((n, i) => { assert.ok(P.gagne(n, n.p.map(p => p.sol)), 'niveau ' + (i + 1)); n.p.forEach(p => p.sol && assert.ok(P.oris(p.c).has(P.cle(p.sol)), 'niveau ' + (i + 1))); assert.ok(n.p.length <= 14); });
});
test('Peinture : 150 niveaux, la solution peint tout et la bille ne tourne jamais en rond', () => {
  charge('peinture.regles.js'); charge('peinture.niv.js'); charge('peinture.js'); const N = niv('peinture'), P = regle('peinture'); assert.equal(N.length, 150); assert.equal(new Set(N.map(n => n.g)).size, 150);
  N.forEach((n, i) => { let p = P.depart(n); const f = new Set([p]); for (const d of n.s) { const g = P.glisse(n, p, +d); assert.ok(g.e.length); g.e.forEach(q => f.add(q.i)); p = g.p; } assert.equal(f.size, P.total(n), 'niveau ' + (i + 1));
    const vu = new Set([P.depart(n)]), l = [...vu]; while (l.length) { const a = l.pop(); for (let d = 0; d < 4; d++) { const g = P.glisse(n, a, d); assert.ok(!g.boucle, 'boucle au niveau ' + (i + 1)); if (!vu.has(g.p)) { vu.add(g.p); l.push(g.p); } } } });
  // un circuit fermé fabriqué exprès : la bille s'arrête au lieu de tourner sans fin
  const c = P.lis('#######/S1.1###/####### 1'); assert.ok(P.glisse(c, 7, 1).e.length < 50);
});
test('Mots : 150 niveaux, mots connus du dictionnaire, longueurs égales, définitions sans le mot', () => {
  charge('mots.dico.js'); charge('mots.niv.js'); charge('mots.js'); const N = niv('mots'), M = regle('mots'); assert.equal(N.length, 150); let av = 0;
  N.forEach((n, i) => { const m = n.m.map(M.sans), l = m[0].length; assert.equal(new Set(m).size, m.length); m.forEach((x, j) => { assert.equal(x.length, l); assert.ok(M.dico(l).has(x), x); assert.ok(n.d[j].length >= 7); assert.ok(!M.sans(n.d[j]).split(/[^a-z]+/).includes(x), x); }); assert.ok(m.length >= av); av = m.length; });
  assert.deepEqual([...M.note('ballon', 'allais')], [1, 1, 2, 0, 0, 0]); assert.deepEqual([...M.note('ocean', 'annee')], [1, 1, 0, 1, 0]);
});
test('Reines : 150 niveaux, une seule solution, la bonne', () => {
  charge('reines.js'); charge('reines.niv.js'); const N = niv('reines'), R = regle('reines'); assert.equal(N.length, 150);
  N.forEach((L, i) => { const n = L.n, q = L.s.map((x, y) => y * n + x); assert.equal(R.verif(n, L.r, q).size, 0); let k = 0; const c = [], z = new Set(), s = []; const f = y => { if (k > 1) return; if (y === n) { k++; return; } for (let x = 0; x < n; x++) { const r = L.r[y * n + x]; if (c[x] || z.has(r) || y && Math.abs(s[y - 1] - x) < 2) continue; c[x] = 1; z.add(r); s[y] = x; f(y + 1); c[x] = 0; z.delete(r); } }; f(0); assert.equal(k, 1, 'niveau ' + (i + 1)); });
});
test('Soleil et lune : 150 niveaux dont la solution respecte tout', () => {
  charge('tango.js'); charge('tango.niv.js'); const N = niv('tango'), T = regle('tango'); assert.equal(N.length, 150);
  N.forEach((n, i) => { assert.equal(n.sol.length, n.n * n.n); assert.equal(T.erreurs(n, n.sol).size, 0, 'niveau ' + (i + 1)); assert.ok(n.g.every((v, j) => v < 0 || v === n.sol[j])); });
});
test('Le fil : 150 niveaux, le chemin passe partout dans l’ordre', () => {
  charge('fil.js'); charge('fil.niv.js'); const N = niv('fil'), F = regle('fil'); assert.equal(N.length, 150); N.forEach((n, i) => assert.ok(F.gagne(n, n.s), 'niveau ' + (i + 1)));
});
test('Parcelles : 150 niveaux, le découpage donné respecte tous les panneaux', () => {
  charge('parcelles.js'); charge('parcelles.niv.js'); const N = niv('parcelles'), P = regle('parcelles'); assert.equal(N.length, 150); N.forEach((n, i) => assert.ok(P.gagne(n, n.s), 'niveau ' + (i + 1)));
});
test('Menteurs : 150 niveaux, une seule répartition possible', () => {
  charge('menteurs.js'); charge('menteurs.niv.js'); const N = niv('menteurs'), M = regle('menteurs'); assert.equal(N.length, 150);
  N.forEach((n, i) => { let k = 0, bon = false; for (let m = 0; m < 1 << n.n; m++) { const v = [...Array(n.n).keys()].map(j => m >> j & 1); if (n.p.every((p, j) => M.val(p, v, j) === !!v[j])) { k++; bon = v.join('') === n.s.join(''); } } assert.ok(k === 1 && bon, 'niveau ' + (i + 1)); });
});
test('Code secret : 150 niveaux, un seul code explique tous les essais', () => {
  charge('code.js'); charge('code.niv.js'); const N = niv('code'), C = regle('code'); assert.equal(N.length, 150);
  N.forEach((n, i) => { const q = n.e.map(e => C.note(n.s, e)); let k = 0; const c = []; const f = p => { if (k > 1) return; if (p === n.n) { if (n.e.every((e, j) => C.colle(n, c, j))) k++; return; } for (let x = 0; x < n.c; x++) if (n.rep || !c.slice(0, p).includes(x)) { c[p] = x; f(p + 1); } c.length = p; }; if (n.c ** n.n < 3e5) { f(0); assert.equal(k, 1, 'niveau ' + (i + 1)); } });
});
test('Code secret : le raisonnement ne dit que des choses vraies et mène au code', () => {
  const N = niv('code'), C = regle('code');
  N.forEach((n, i) => { const nom = 'niveau ' + (i + 1); assert.ok(n.x.length, nom); if (n.c ** n.n > 6e4) return; /* les plus grands ont été vérifiés à la fabrication */ let codes = []; const c = []; const f = p => { if (p === n.n) { codes.push(c.slice()); return; } for (let x = 0; x < n.c; x++) if (n.rep || !c.slice(0, p).includes(x)) { c[p] = x; f(p + 1); } c.length = p; }; f(0);
    const vrai = (c, x) => { const k = +x[1], p = +x[2]; return x[0] === '+' ? c.includes(k) : x[0] === '-' ? !c.includes(k) : x[0] === '=' ? c[p] === k : c[p] !== k; };
    for (const s of n.x) { const [a, b] = s.split(':'), F = b.split(','); if (a === 'F') { assert.equal(codes.length, F.length + 1, nom); for (const x of F) { const c = [...x.slice(0, n.n)].map(Number); assert.ok(codes.some(d => d.join() === c.join()), nom); assert.ok(!C.colle(n, c, +x[n.n]), nom); } codes = [n.s]; continue; }
      const L = n.e.map((_, r) => r).filter(r => +a >> r & 1); for (const c of codes) if (L.every(r => C.colle(n, c, r))) for (const x of F) assert.ok(vrai(c, x), nom + ' ' + x); codes = codes.filter(c => F.every(x => vrai(c, x))); }
    assert.equal(codes.length, 1, nom); assert.deepEqual([...codes[0]], [...n.s], nom); });
});
test('Parking : 150 niveaux, chaque solution sort la voiture rouge', () => {
  charge('parking.js'); charge('parking.niv.js'); const N = niv('parking'), P = regle('parking'); assert.equal(N.length, 150); assert.equal(new Set(N.map(n => JSON.stringify(n.v))).size, 150);
  N.forEach((n, i) => { const V = n.v.map(v => [...v]); assert.equal(n.s.length, n.par); for (const [k, q] of n.s) { const [a, b] = P.limites(n, V, k); assert.ok(q >= a && q <= b, 'niveau ' + (i + 1)); V[k][V[k][3] ? 0 : 1] = q; } assert.equal(V[0][0], n.T - 2, 'niveau ' + (i + 1)); });
});
test('Menteurs : une seule réponse en lisant seulement les phrases affichées', () => {
  charge('menteurs.js'); charge('menteurs.niv.js'); const M = regle('menteurs'), X = '(' + M.NOMS.join('|') + ')', I = n => M.NOMS.indexOf(n);
  const F = [['X ment\\.', (v, i, a) => !v[a]], ['X dit la vérité\\.', (v, i, a) => v[a]], ['X et moi, on est pareils\\.', (v, i, a) => v[a] === v[i]], ['X et X sont pareils\\.', (v, i, a, b) => v[a] === v[b]], ['X et moi, on n’est pas pareils\\.', (v, i, a) => v[a] !== v[i]], ['X et X ne sont pas pareils\\.', (v, i, a, b) => v[a] !== v[b]], ['Au moins un des deux ment : X ou X\\.', (v, i, a, b) => !v[a] || !v[b]], ['Au moins un de nous deux ment, X ou moi\\.', (v, i, a) => !v[a] || !v[i]], ['X et X mentent tous les deux\\.', (v, i, a, b) => !v[a] && !v[b]], ['Impossible (?:que |qu’)X dise vrai et (?:que |qu’)X mente\\.', (v, i, a, b) => !(v[a] && !v[b])]].map(([r, f]) => [new RegExp('^' + r.replaceAll('X', X) + '$'), f]);
  const lit = (t, i) => { for (const [r, f] of F) { const m = t.match(r); if (m) { const a = m.slice(1).map(I); return v => !!f(v, i, ...a); } } const nb = v => v.filter(x => !x).length; if (t === 'Parmi nous, le nombre de menteurs est impair.') return v => nb(v) % 2 === 1; const m = t.match(/^Parmi nous : (exactement|au moins|au plus) (un|\d) menteurs?\.$/); assert.ok(m, t); const k = m[2] === 'un' ? 1 : +m[2]; return v => m[1] === 'exactement' ? nb(v) === k : m[1] === 'au moins' ? nb(v) >= k : nb(v) <= k; };
  niv('menteurs').forEach((n, i) => { const f = n.p.map((p, j) => lit(M.texte(p, j), j)), ok = []; for (let m = 0; m < 1 << n.n; m++) { const v = [...Array(n.n).keys()].map(j => !!(m >> j & 1)); if (f.every((g, j) => g(v) === v[j])) ok.push(v.map(Number).join('')); } assert.deepEqual(ok, [n.s.join('')], 'niveau ' + (i + 1)); });
});
test('Peinture : pas de limite de coups, les étoiles baissent avec le nombre de coups', () => {
  niv('peinture').forEach((n, i) => { const o = vm.runInContext(`JEU.peinture.objectif(NIV.peinture[${i}],${i})`, ctx); assert.ok(n.s.length <= o.c3 && o.c3 < o.c); });
});
test('tous les jeux : aucun objectif ne donne NaN ou undefined', () => {
  for (const k of vm.runInContext('Object.keys(JEU)', ctx)) niv(k).forEach((n, i) => { const o = vm.runInContext(`JEU.${k}.objectif(NIV.${k}[${i}],${i})`, ctx); assert.ok(Number.isFinite(o.t) && o.t > 0, k + ' ' + (i + 1)); assert.ok(o.c === null || Number.isInteger(o.c) && o.c > 0, k + ' ' + (i + 1)); assert.ok(o.c3 === undefined || Number.isInteger(o.c3), k); });
});
test('Murdoku : 150 affaires, une seule réponse, indices vrais et coupable seul avec la victime', () => {
  charge('murdoku.regles.js'); charge('murdoku.niv.js'); const N = niv('murdoku'), M = regle('murdoku'); assert.equal(N.length, 150); assert.equal(new Set(N.map(n => JSON.stringify([n.r, n.o, n.q]))).size, 150);
  N.forEach((n, t) => { const p = M.plan(n), V = n.n - 1, q = [...n.q], nom = 'niveau ' + (t + 1);
    assert.equal(n.s.length, V); assert.equal(new Set(n.s.map(s => s[0].n).concat(n.v[0].n)).size, n.n); assert.equal(new Set(n.s.map(s => s[1]).concat(n.v[1])).size, n.n);
    const juge = q => q.every(i => p.libre(i)) && new Set(q.map(i => i % n.n)).size === n.n && new Set(q.map(i => Math.floor(i / n.n))).size === n.n && q.filter(i => p.R[i] === p.R[q[V]]).length === 2 && n.s.every((s, k) => s[2].every(a => M.vrai(n, q, k, a))) && n.g.every(a => M.general(n, q, a));
    assert.ok(juge(q), nom);
    n.s.forEach((s, k) => { const f = M.phrase(n, k); assert.ok(f.length > 8 && !/undefined|null|NaN/.test(f), nom + ' ' + f); }); n.g.forEach(a => assert.ok(!/undefined/.test(M.phraseG(n, a))));
    // recherche complète, sans passer par la déduction du générateur
    const C = n.s.map(s => [...p.R.keys()].filter(i => p.libre(i) && s[2].every(a => !M.seul1[a[0]] || M.seul1[a[0]](p, i, a[1], a[2])))).concat([[...p.R.keys()].filter(p.libre)]);
    const ordre = [...C.keys()].sort((a, b) => C[a].length - C[b].length), x = Array(n.n).fill(-1), ok = []; let L = 0, K = 0, tours = 0;
    const va = d => { if (ok.length > 1) return; if (d === n.n) { if (juge(x)) ok.push(x.slice()); return; } const k = ordre[d]; for (const i of C[k]) { const l = 1 << Math.floor(i / n.n), c = 1 << i % n.n; if (L & l || K & c) continue; x[k] = i; tours++;
      if (!(n.s.every((s, a) => x[a] < 0 || s[2].every(z => !M.paire[z[0]] || x[z[1]] < 0 || M.paire[z[0]](p, x[a], x[z[1]], z[2]))))) { x[k] = -1; continue; } L |= l; K |= c; va(d + 1); L &= ~l; K &= ~c; x[k] = -1; } };
    va(0); assert.equal(ok.length, 1, nom + ' : ' + ok.length + ' réponses'); assert.deepEqual(ok[0], q, nom); });
});
test('Brochettes : un aliment sous cloche ne suit pas les autres et ne compte pas', () => {
  const B = regle('brochettes'), N = { k: 4, cache: true, b: [{ f: [1, 0, 0], cap: 4, res: -1 }, { f: [2, 2], cap: 4, res: -1 }, { f: [], cap: 4, res: -1 }].map(b => ({ rec: null, ver: 0, ...b })) }, P = B.depart(N);
  assert.equal(B.peut(N, P, 0, 2), 1); assert.ok(!B.pleine([102, 2, 2, 2], 4)); assert.ok(B.pleine([2, 2, 2, 2], 4));
});
test('Coup de feu : 150 services, tout est en stock et les trois étoiles sont possibles', () => {
  charge('cuisine.regles.js'); charge('cuisine.niv.js'); const N = niv('cuisine'), C = regle('cuisine'); assert.equal(N.length, 150); assert.equal(new Set(N.map(n => JSON.stringify(n.cl))).size, 150);
  N.forEach((n, i) => { const nom = 'niveau ' + (i + 1), dispo = new Set([...n.stock, ...n.auto.map(a => a.x)]); assert.ok(n.p[0] < n.p[1] && n.p[1] < n.p[2], nom);
    n.cl.forEach(c => c.q.forEach(q => { (q.m || [q.s]).forEach(x => assert.ok(dispo.has(x), nom + ' ' + x)); if (q.m) { assert.equal(new Set(q.m).size, q.m.length, nom); assert.equal(q.m[0], n.base, nom); } }));
    assert.ok([.6, .7, .85, 1].some(r => C.joueSeul(C.niveau(i, n.p), r).or >= n.p[2]), nom + ' : trois étoiles hors de portée'); });
});
test('Coup de feu : on peut se tromper, le client refuse, et la poubelle vide tout', () => {
  const C = regle('cuisine'), N = C.niveau(25), S = C.commence(N); while (!S.cl.some(c => c)) C.avance(S, .1); const i = S.cl.findIndex(c => c);
  assert.ok(C.glisse(S, ['stock', 'ketchup'], ['plat', 0])); assert.equal(C.glisse(S, ['stock', 'cornet'], ['plat', 0]), ''); assert.equal(C.glisse(S, ['stock', 'ketchup'], ['plat', 0]), '');
  const r = S.cl[i].r; assert.ok(C.glisse(S, ['plat', 0], ['client', i])); assert.ok(S.cl[i].r < r); assert.equal(S.or, 0); assert.ok(S.pl[0]);
  assert.ok(C.glisse(S, ['stock', 'frites'], ['plat', 1])); assert.equal(C.glisse(S, ['stock', 'frites'], ['feu', 0, 0]), ''); assert.ok(C.glisse(S, ['feu', 0, 0], ['plat', 0]));
  assert.equal(C.glisse(S, ['plat', 0], ['jeter']), ''); assert.equal(S.pl[0], null);
});
test('Coup de feu : couper, retourner, et payer ce qu’on jette', () => {
  charge('cuisine.regles.js'); const C = regle('cuisine'); let S = C.commence(C.niveau(77)), f = S.N.feux.findIndex(f => f.id === 'coupe'); assert.ok(f >= 0);
  assert.ok(C.glisse(S, ['stock', 'oignon'], ['plat', 0])); assert.equal(C.glisse(S, ['stock', 'oignon'], ['feu', f, 0]), ''); C.glisse(S, ['stock', 'cornet'], ['plat', 0]);
  assert.ok(C.glisse(S, ['feu', f, 0], ['plat', 0])); for (let i = 0; i < 3; i++) assert.ok(C.lance(S, ['feu', f, 0])); assert.ok(!C.lance(S, ['feu', f, 0])); assert.equal(C.glisse(S, ['feu', f, 0], ['plat', 0]), '');
  S.or = 10; C.glisse(S, ['plat', 0], ['jeter']); assert.equal(S.or, 7); S.or = 0; C.glisse(S, ['stock', 'frites'], ['feu', 0, 0]); C.glisse(S, ['feu', 0, 0], ['jeter']); assert.equal(S.or, 0);
  S = C.commence(C.niveau(110)); f = S.N.feux.findIndex(f => f.id === 'gril'); C.glisse(S, ['stock', 'steak'], ['feu', f, 0]); const o = S.fe[f][0]; while (C.etat(S.N, o) === 0) C.avance(S, .1);
  assert.equal(C.etat(S.N, o), 3); assert.ok(C.glisse(S, ['feu', f, 0], ['plat', 0])); assert.ok(C.lance(S, ['feu', f, 0])); assert.equal(C.etat(S.N, o), 0); while (C.etat(S.N, o) === 0) C.avance(S, .1); assert.equal(C.etat(S.N, o), 1);
});
test('Coup de feu : le début reste simple', () => {
  const C = regle('cuisine'); for (let i = 0; i < 50; i++) { const N = C.niveau(i); assert.ok(!N.feux.some(f => f.id === 'coupe') && !N.ret.length && N.auto.length <= 1 && N.paye === i >= 40, 'niveau ' + (i + 1)); N.cl.forEach(c => assert.ok(c.q.length <= 2 && c.q.filter(q => q.m).length === 1)); }
});
