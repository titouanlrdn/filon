/* Comptes GROCERVO : connexion e-mail / mot de passe et sauvegarde de la progression dans Supabase.
   Une ligne par compte dans la table `grocervo`. Tout reste d'abord sur l'appareil ; la version en ligne
   est fusionnée avec la version locale, sans jamais effacer un score déjà obtenu. */
(function (racine) {
  const URL_ = 'https://cidjrcscmnuuijsqdiyp.supabase.co', CLE = 'sb_publishable_wOXxtuSTp2LSfhNS2QLx4A_atAp5sgm';
  const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};

  // Fusion de deux progressions ORAPA. A et B : {P, PV, PS, A, Z:{z,t}, S:{appareil:{…}}} ; B est la version en ligne
  function fusion(a, b) {
    a = obj(a); b = obj(b);
    const P = { ...obj(a.P), ...obj(b.P) };                       // le premier score enregistré est définitif
    const pa = a.PV || 0, pb = b.PV || 0;                         // PV : édition des problèmes ; une ancienne édition est ignorée
    const PS = { ...(pa >= pb ? obj(a.PS) : {}), ...(pb >= pa ? obj(b.PS) : {}) };
    const parties = {};
    for (const src of [obj(a.A), obj(b.A)]) for (const k in src) {
      if (k[0] === 'p' ? PS[k.slice(1)] : P[k]) continue;         // niveau déjà terminé
      if (!parties[k] || (src[k].el || 0) > (parties[k].el || 0)) parties[k] = src[k];
    }
    const za = obj(a.Z), zb = obj(b.Z), Z = (zb.t || 0) > (za.t || 0) ? zb : za;
    return { P, PV: Math.max(pa, pb), PS, A: parties, Z, S: { ...obj(b.S), ...obj(a.S) } };
  }

  // Scores des autres jeux : {jeu:{niveau:{s,t,c,a}}} ; on garde le meilleur résultat de chaque niveau
  function fusionJeux(a, b) {
    const r = {}; a = obj(a); b = obj(b);
    for (const j of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const x = obj(a[j]), y = obj(b[j]), z = r[j] = {};
      for (const n of new Set([...Object.keys(x), ...Object.keys(y)])) {
        const u = x[n], v = y[n];
        z[n] = !u ? v : !v ? u : u.a || v.a ? (u.s >= v.s ? u : v) : { s: Math.max(u.s, v.s), t: Math.min(u.t, v.t), c: Math.min(u.c, v.c) };
      }
    }
    return r;
  }

  function creer(stock, aller) {
    const lire = () => { try { return JSON.parse(stock.getItem('grocervo.session')); } catch (e) { return null; } };
    const ecrire = s => { try { s ? stock.setItem('grocervo.session', JSON.stringify(s)) : stock.removeItem('grocervo.session'); } catch (e) {} };
    async function req(chemin, corps, jeton, plus) {
      let r;
      try { r = await aller(URL_ + chemin, { method: corps === undefined ? 'GET' : 'POST', headers: { apikey: CLE, 'Content-Type': 'application/json', ...(jeton ? { Authorization: 'Bearer ' + jeton } : {}), ...plus }, body: corps === undefined ? undefined : JSON.stringify(corps) }); }
      catch (e) { throw Object.assign(Error('reseau'), { code: 'reseau' }); }
      const t = await r.text(); let d = null; try { d = t ? JSON.parse(t) : null; } catch (e) {}
      if (!r.ok) throw Object.assign(Error(d?.msg || d?.message || d?.error_description || r.status), { statut: r.status, code: r.status >= 500 ? 'reseau' : d?.error_code || d?.code || String(r.status) });
      return d;
    }
    const garder = d => { const s = { a: d.access_token, r: d.refresh_token, x: Date.now() + (d.expires_in || 3600) * 1000, id: d.user.id, mail: d.user.email }; ecrire(s); return s; };
    let tour = null;
    async function jeton() {
      const s = lire(); if (!s) throw Object.assign(Error('session'), { code: 'session' });
      if (s.x - Date.now() > 60000) return s;
      return tour = tour || (async () => {
        try { return garder(await req('/auth/v1/token?grant_type=refresh_token', { refresh_token: s.r })); }
        catch (e) { if (e.code !== 'reseau' && e.statut !== 429) { ecrire(null); throw Object.assign(Error('session'), { code: 'session' }); } throw e; }
        finally { tour = null; }
      })();
    }
    return {
      get session() { return lire(); },
      async connecter(email, password) { return garder(await req('/auth/v1/token?grant_type=password', { email, password })); },
      async inscrire(email, password) { const d = await req('/auth/v1/signup', { email, password }); if (!d?.access_token) throw Object.assign(Error('confirmer'), { code: 'confirmer' }); return garder(d); },
      async sortir() { const s = lire(); ecrire(null); if (s) try { await req('/auth/v1/logout?scope=local', {}, s.a); } catch (e) {} },
      async charger() { const s = await jeton(), l = await req('/rest/v1/grocervo?select=donnees&user_id=eq.' + s.id, undefined, s.a); return l?.[0]?.donnees || null; },
      async tempsTotal() { const s = await jeton(); return +(await req('/rest/v1/rpc/grocervo_temps_total', {}, s.a)) || 0; },
      async tempsJoueurs() { const s = await jeton(), l = await req('/rest/v1/rpc/grocervo_temps_joueurs', {}, s.a); return Array.isArray(l) ? l : []; },
      async envoyer(donnees) { const s = await jeton(); await req('/rest/v1/grocervo?on_conflict=user_id', { user_id: s.id, donnees, maj: new Date().toISOString() }, s.a, { Prefer: 'resolution=merge-duplicates,return=minimal' }); }
    };
  }
  racine.Compte = { creer, fusion, fusionJeux };
})(typeof window !== 'undefined' ? window : globalThis);
