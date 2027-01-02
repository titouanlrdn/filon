const PREFIXE = 'filon-';
const VERSION = PREFIXE + '61';
const FICHIERS = ['./', 'index.html', 'compte.js', 'jeux/commun.js', 'jeux/three.min.js', 'jeux/bloc.niv.js', 'jeux/bloc.js', 'jeux/brochettes.js', 'jeux/brochettes.niv.js', 'jeux/brochettes.regles.js', 'jeux/pieces.js', 'jeux/pieces.niv.js', 'jeux/pieces.regles.js', 'jeux/peinture.js', 'jeux/peinture.niv.js', 'jeux/peinture.regles.js', 'jeux/mots.dico.js', 'jeux/mots.js', 'jeux/mots.niv.js', 'jeux/reines.js', 'jeux/reines.niv.js', 'jeux/tango.js', 'jeux/tango.niv.js', 'jeux/fil.js', 'jeux/fil.niv.js', 'jeux/parcelles.js', 'jeux/parcelles.niv.js', 'jeux/code.js', 'jeux/code.niv.js', 'jeux/menteurs.js', 'jeux/menteurs.niv.js', 'jeux/parking.js', 'jeux/parking.niv.js', 'jeux/persos.js', 'jeux/murdoku.js', 'jeux/murdoku.niv.js', 'jeux/murdoku.regles.js', 'jeux/sons.js', 'jeux/cuisine.js', 'jeux/cuisine.niv.js', 'jeux/cuisine.regles.js', 'rubik.woff2', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
// Chrono et Entre-Deux partagent la même adresse : ne supprimer que nos propres caches
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXE) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// Réseau d'abord (toujours la dernière version), copie locale si pas de connexion ou trop lent
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/version.json')) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    const cle = e.request.mode === 'navigate' ? 'index.html' : e.request;
    const reseau = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(cle, r.clone()); return r; });
    const local = await c.match(cle);
    if (!local) return reseau;
    return Promise.race([reseau.catch(() => local), new Promise(ok => setTimeout(() => ok(local), 3000))]);
  })());
});
