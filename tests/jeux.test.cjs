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
