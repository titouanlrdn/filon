/* GROCERVO : ce que partagent tous les jeux (sauf ORAPA) : catalogue, chemin de 150 niveaux, écran de partie, étoiles, abandon.
   Un jeu s'inscrit avec JEU.<id> = { regles, objectif(N,i), jouer(zone,N,api,etat) } et ses niveaux dans NIV.<id>. */
const NIV={},JEU={},REGLES={};
const CATALOGUE={
 bloc:{n:'Bloc',d:'Roule le pavé et fais-le tomber debout dans le trou.',c:['#2b8a96','#12344f'],f:['three.min.js','bloc.niv.js','bloc.js'],
  ch:[['Premiers pas','Roule le pavé jusqu’au trou.'],['Passages étroits','Moins de place pour tourner.'],['Le verre','Les dalles orange cassent sous le pavé debout.'],['Fragile','Encore plus de dalles orange.'],['Boutons ronds','Un contact ouvre ou ferme le pont de la même couleur.'],['Ponts de verre','Boutons ronds et dalles orange.'],['Boutons lourds','La croix ne marche que si le pavé est debout dessus.'],['Poids et verre','Boutons lourds et dalles orange.'],['Ponts ouverts','Certains ponts sont ouverts au départ. Attention à ne pas les fermer.'],['Le mécanisme','Tout ce que tu as vu, avec un seul pont.'],['Deux couleurs','Un pont jaune et un pont violet.'],['Double poids','Deux ponts, des boutons lourds et du verre.'],['Le grand plateau','Deux ponts, ouverts ou fermés.'],['Le labyrinthe suspendu','Tout, sur un grand plateau.'],['Le vide','Jusqu’à 90 coups. Aucune erreur permise.']],
  a:'<defs><linearGradient id="b1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffd9a0"/><stop offset=".55" stop-color="#5fb8bd"/><stop offset="1" stop-color="#1d5f73"/></linearGradient><linearGradient id="b2" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffb3c4"/><stop offset="1" stop-color="#e85a86"/></linearGradient></defs><rect width="400" height="140" fill="url(#b1)"/><circle cx="352" cy="32" r="17" fill="#fff3cf"/><g fill="#fff" opacity=".5"><ellipse cx="190" cy="118" rx="60" ry="9"/><ellipse cx="350" cy="126" rx="70" ry="10"/><ellipse cx="60" cy="130" rx="80" ry="10"/></g><g transform="translate(22 0)"><g stroke="#1c4a57" stroke-opacity=".25"><path d="M196 74l38-13 38 13-38 14z" fill="#f4fbf8"/><path d="M234 88l38-14 38 14-38 14z" fill="#d8ece6"/><path d="M272 102l38-14 38 14-38 14z" fill="#f4fbf8"/><path d="M310 88l38-14 38 14-38 14z" fill="#ffb35c"/><path d="M272 74l38-13 38 13-38 14z" fill="#16333d"/></g><path d="M196 74v9l38 14v-9zM234 97l38 14v-9l-38-14zM272 111l38 14v-9l-38-14zM310 125l38-14v-9l-38 14zM348 111l38-14v-9l-38 14z" fill="#8bb9b1"/><path d="M215 24l19-7 19 7v50l-19 7-19-7z" fill="url(#b2)"/><path d="M234 31l19-7v50l-19 7z" fill="#b93766"/><path d="M215 24l19-7 19 7-19 7z" fill="#ffd34d"/></g>'},
 aiguillages:{n:'Aiguillages',d:'Règle les voies et les départs, puis lance tout sans collision.',c:['#5c9b52','#1f4a44'],f:['aiguillages.regles.js','aiguillages.niv.js','aiguillages.js'],
  ch:[['La première gare','Règle le levier et lance le train.'],['À deux','Deux trains, et bientôt des départs décalés.'],['Chacun son tour','Décale les départs pour éviter l’accident.'],['L’express','Un train ×2 va deux fois plus vite.'],['Trois trains','Un train de plus sur les mêmes voies.'],['À l’heure','Pendule : arriver avant l’heure indiquée.'],['Le bolide','Le train ×3 arrive.'],['Quatre trains','Le réseau se remplit.'],['Correspondances','Quatre trains et des horaires.'],['À la seconde','Pendule rouge : arriver pile à l’heure.'],['Cinq trains','Des croisements partout.'],['Heure de pointe','Cinq trains et des horaires.'],['Le grand nœud','Tout se croise.'],['Six trains','Le trafic est au maximum.'],['Le réseau national','Six trains, des horaires, aucune marge.']],
  a:'<defs><linearGradient id="a1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#bfe6f5"/><stop offset=".5" stop-color="#a6d98a"/><stop offset="1" stop-color="#4f9a52"/></linearGradient></defs><rect width="400" height="140" fill="url(#a1)"/><path d="M0 62Q110 22 220 56T400 42V140H0Z" fill="#8ccb78"/><path d="M0 84Q140 58 260 78T400 70V140H0Z" fill="#6bb263"/><g fill="none"><g stroke="#d8c7a0" stroke-width="19"><path d="M150 120H260C310 120 300 78 400 78"/><path d="M170 82H250C300 82 310 118 400 118"/></g><g stroke="#75573d" stroke-width="14" stroke-dasharray="4 6"><path d="M150 120H260C310 120 300 78 400 78"/><path d="M170 82H250C300 82 310 118 400 118"/></g><g stroke="#5c6570" stroke-width="9"><path d="M150 120H260C310 120 300 78 400 78"/><path d="M170 82H250C300 82 310 118 400 118"/></g><g stroke="#cdbb93" stroke-width="5.500"><path d="M150 120H260C310 120 300 78 400 78"/><path d="M170 82H250C300 82 310 118 400 118"/></g></g><g transform="translate(374 78)"><rect x="-44" y="-10" width="38" height="20" rx="5" fill="#ff5a72" stroke="#b52b45" stroke-width="2"/><path d="M0-10h22q14 2 14 10t-14 10H0z" fill="#ff5a72" stroke="#b52b45" stroke-width="2"/><circle cx="20" r="4" fill="#24323a"/><g fill="#fff" opacity=".85"><circle cx="14" cy="-20" r="6"/><circle cx="2" cy="-32" r="9"/><circle cx="-16" cy="-42" r="11"/></g></g><g transform="translate(362 116) rotate(2)"><rect x="-14" y="-10" width="38" height="20" rx="5" fill="#2f8dff" stroke="#1c5fc0" stroke-width="2"/><path d="M-20-10h-22q-14 2-14 10t14 10h22z" fill="#2f8dff" stroke="#1c5fc0" stroke-width="2"/></g><g><circle cx="312" cy="40" r="17" fill="#3d8444"/><circle cx="308" cy="35" r="11" fill="#57a552"/><circle cx="338" cy="48" r="12" fill="#3d8444"/><circle cx="335" cy="44" r="8" fill="#57a552"/></g>'}
};
{
const $=i=>document.getElementById(i),el=(c,h='')=>{const d=document.createElement('div');d.className=c;d.innerHTML=h;return d};
const mixe=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const doux=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const garde=()=>{try{localStorage.grocervoJeux=JSON.stringify(SC);localStorage.grocervoParties=JSON.stringify(EC)}catch(e){}};
let SC={},EC={}; // SC : scores par jeu et par niveau {s étoiles, t secondes, c coups} ; EC : une partie en cours par jeu
try{SC=JSON.parse(localStorage.grocervoJeux||'{}')||{};EC=JSON.parse(localStorage.grocervoParties||'{}')||{}}catch(e){}
let id=null,P=null; // jeu ouvert ; partie à l'écran
const charges={},charge=f=>charges[f]=charges[f]||new Promise((ok,ko)=>{const s=document.createElement('script');s.src='jeux/'+f;s.onload=ok;s.onerror=()=>{delete charges[f];s.remove();ko()};document.head.append(s)});
const prepare=async k=>{for(const f of CATALOGUE[k].f)await charge(f)};
const suivant=k=>{const s=SC[k]||{};let i=0;while(i<149&&s[i])i++;return i},etoiles=k=>Object.values(SC[k]||{}).reduce((a,v)=>a+(v.s||0),0),faits=k=>Object.keys(SC[k]||{}).length;

/* chemin des niveaux : le même que celui d'ORAPA */
function chemin(k){id=k;ferme();const C=CATALOGUE[k],nx=suivant(k);GC.montre('jr');GC.horloge();
 $('jrn').innerHTML=`${C.n}<small>${etoiles(k)} ★ sur 450</small>`;$('jrg').textContent='Niveau '+(nx+1);$('jr').style.setProperty('--fb',mixe(C.c[0],'#000000',.45));
 GC.route($('jroute'),C.ch.map(([n,d],i)=>({n,d,c:mixe(C.c[0],C.c[1],i/14),l:Array(10).fill(0)})),SC[k]||{},nx,'jx',i=>i<20?'sm':i>=120?'lg':'','Niveau');
 ($('jroute').querySelector('.go')||$('jroute').querySelector('.nd')).scrollIntoView({block:'center'});prepare(k).catch(()=>{})}
$('jroute').onclick=e=>{const b=e.target.closest('[data-jx]');if(b)ouvre(+b.dataset.jx)};$('jrg').onclick=()=>ouvre(suivant(id));$('jrb').onclick=()=>{id=null;GC.hub()};

/* partie */
const temps=()=>P?P.ms+(P.t0?Date.now()-P.t0:0):0,fige=()=>{if(P?.t0){P.ms=temps();P.t0=0}},reprend=()=>{if(P&&!P.fin&&!P.t0&&!document.hidden)P.t0=Date.now()};
const cl=s=>GC.fmt(s);
function ferme(){if(P){note();P.r?.detruit?.();P=null}$('jz').innerHTML='';$('jz').className=''}
function note(){if(!P||P.fin||P.sol)return;const e=P.r?.etat?.();if(P.c||temps()>3000)EC[id]={n:P.n,ms:temps(),c:P.c,e};garde()}
const obj=n=>JEU[id].objectif(NIV[id][n],n);
const buts=o=>[o.but||'Réussir',o.c!=null?(o.u==='essai'?(o.c>1?`En ${o.c} essais au plus`:'Du premier coup'):`En ${o.c} coups au plus`):`En ${cl(o.t*2)} au plus`,`En ${cl(o.t)} au plus`];
const compte=(o,c,s)=>1+(o.c!=null?c<=o.c:s<=o.t*2)+(s<=o.t);
async function ouvre(n){const k=id;try{await prepare(k)}catch(e){message('Ce jeu n’est pas encore téléchargé. Ouvre-le une fois avec internet.');return}if(id!==k)return;
 GC.montre('jp');GC.horloge();const C=CATALOGUE[k],i=Math.floor(n/10);$('jp').style.setProperty('--fa',mixe(C.c[0],C.c[1],i/20));$('jp').style.setProperty('--fb',C.c[1]);$('jp').dataset.jeu=k;scrollTo(0,0);
 const e=EC[k]?.n===n?EC[k]:null;lance(n,e);
 if(!GC.vu(k)){GC.vu(k,1);regles()}else if(n%10===0&&!e)dit(C.ch[i][1])}
function lance(n,e){P?.r?.detruit?.();const C=CATALOGUE[id],o=obj(n),B=buts(o);$('jz').innerHTML='';$('jz').className='z-'+id;P={n,ms:e?.ms||0,t0:0,c:e?.c||0,fin:0,sol:0,o};const moi=P,vif=()=>P===moi;
 $('jpn').innerHTML=`${C.n} ${n+1}<small id="jpc"></small>`;$('jpb').innerHTML=`<span id="jb1">★ ${B[1]}</span><span id="jb2">★ ${B[2]}</span>`;dit('');$('jann').hidden=$('jrec').hidden=$('jsol').hidden=false;
 const api={coups(c){if(!vif())return;P.c=c;affiche();note()},get c(){return moi.c},dit:t=>vif()&&dit(t),gagne:(x,plus)=>vif()&&fini(true,x,plus),perd:(x,plus)=>vif()&&fini(false,x,plus),vif,touche(f){moi.touche=f},doux:doux(),
  taille(f){const r=new ResizeObserver(()=>vif()&&f());r.observe($('jz'));moi.ro=r},note};
 P.r=JEU[id].jouer($('jz'),NIV[id][n],api,e?.e)||{};$('jann').hidden=!P.r.annuler;affiche();reprend()}
function affiche(){if(!P)return;const o=P.o,s=temps()/1000,u=o.u||'coup';$('jpt').textContent=cl(s);const c=$('jpc');if(c)c.textContent=P.sol?'Solution':o.c!=null?`${P.c} ${u}${P.c>1?'s':''}`:`Niveau ${P.n+1} sur 150`;$('jb1').className=(o.c!=null?P.c>o.c:s>o.t*2)?'off':'';$('jb2').className=s>o.t?'off':''}
setInterval(()=>{if(P&&!P.fin&&!P.sol)affiche()},500);
document.addEventListener('visibilitychange',()=>{if(document.hidden){fige();note()}else if(!$('jd').open)reprend()});addEventListener('pagehide',()=>{fige();note()});
const dit=t=>{$('jdit').textContent=t||'';$('jdit').classList.toggle('on',!!t)},message=t=>{dit(t)};
function fini(ok,x,plus=''){if(P.fin||P.sol)return;fige();P.fin=1;const s=Math.floor(P.ms/1000),f=SC[id]=SC[id]||{},av=f[P.n],e=ok?compte(P.o,P.c,s):0,B=buts(P.o);delete EC[id];
 // le meilleur résultat est gardé ; un niveau abandonné reste sans étoile
 if(ok&&!av?.a){f[P.n]=av?{s:Math.max(av.s,e),t:Math.min(av.t,s),c:Math.min(av.c,P.c)}:{s:e,t:s,c:P.c};garde();GC.envoi(500)}
 const oks=[ok,P.o.c!=null?P.c<=P.o.c:s<=P.o.t*2,s<=P.o.t],moi=P;setTimeout(()=>{if(P!==moi)return;feuille(`<div class="et">${[0,1,2].map(i=>`<i class="${ok&&oks[i]?'on':''}" style="--d:${i*.16}s">★</i>`).join('')}</div><h2>${ok?['Réussi','Bien joué','Parfait'][e-1]:'Perdu'}</h2><p>${x||''}</p>${plus}<ul>${B.map((b,i)=>`<li class="${ok&&oks[i]?'ok':''}">${b}</li>`).join('')}</ul>${av?.a?'<p>Tu avais demandé la solution : ce niveau reste sans étoile.</p>':''}
  ${ok&&P.n<149?'<button class="b" data-a="suiv">Niveau suivant</button>':''}<button class="${ok&&P.n<149?'g':'b'}" data-a="re">${ok?'Rejouer':'Réessayer'}</button>${ok?'':'<button class="g" data-a="sol">Voir la solution</button>'}<button class="g" data-a="ch">Retour au chemin</button>`);if(ok)confettis()},ok?650:350)}
// abandon : la solution est jouée à l'écran, le suivant se débloque
function solution(){if(!P)return;const f=SC[id]=SC[id]||{};if(!f[P.n]){f[P.n]={s:0,t:0,c:0,a:1};GC.envoi(500)}delete EC[id];garde();const n=P.n;lance(n);P.sol=1;fige();$('jrec').hidden=$('jann').hidden=$('jsol').hidden=true;affiche();const moi=P;dit('Voici la solution.');
 Promise.resolve(P.r.solution()).then(()=>{if(P!==moi)return;const b=el('solfin',`${n<149?'<button class="b" data-a="suiv">Niveau suivant</button>':''}<button class="g" data-a="re">Le refaire</button>`);$('jz').append(b);b.onclick=action})}
const action=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;if(a!=='x')$('jd').close('fait');if(a==='suiv')ouvre(P.n+1);if(a==='re')lance(P.n);if(a==='ch')chemin(id);if(a==='sol')solution();if(a==='x')$('jd').close()};
function feuille(h){$('jf').innerHTML=h;fige();if(!$('jd').open)$('jd').showModal();$('jd').scrollTop=0}
$('jf').onclick=action;$('jd').addEventListener('close',()=>{if(P?.fin&&$('jd').returnValue!=='fait'&&!$('jp').hidden)chemin(id);else reprend();$('jd').returnValue=''});
const regles=()=>feuille(`<h2>${CATALOGUE[id].n}</h2><ul class="re">${JEU[id].regles.map(r=>`<li>${r}</li>`).join('')}</ul><button class="b" data-a="x">C’est parti</button>`);
$('jpq').onclick=()=>chemin(id);$('jreg').onclick=regles;$('jann').onclick=()=>P?.r.annuler?.();
$('jrec').onclick=()=>{if(!P)return;delete EC[id];const o=P.o;lance(P.n,{ms:temps(),c:o.cumul||o.u==='essai'?P.c:0});note()};
$('jsol').onclick=()=>{const deja=SC[id]?.[P.n];feuille(`<h2>Abandonner ?</h2><p>La solution va se dérouler à l’écran et le niveau suivant se débloquera.</p>${deja?'':'<p><b>Ce niveau restera sans étoile.</b></p>'}<button class="b" data-a="x">Continuer à chercher</button><button class="g" data-a="sol">Voir la solution</button>`)};
addEventListener('keydown',e=>{if($('jp').hidden||$('jd').open||e.ctrlKey||e.metaKey||e.altKey||!P?.touche||P.sol)return;if(e.target.closest?.('button')&&(e.key==='Enter'||e.key===' ')&&id!=='mots')return;if(P.touche(e.key))e.preventDefault()});

/* confettis de victoire */
function confettis(){if(doux())return;const c=document.createElement('canvas'),D=$('jd'),w=c.width=innerWidth,h=c.height=innerHeight,x=c.getContext('2d');c.className='conf';D.append(c);const K=['#ff8fa6','#ffd34d','#7cc7ff','#8be0a4','#c9a2ff','#fff'];
 const L=[...Array(110)].map(()=>({x:w/2+(Math.random()-.5)*w*.3,y:h*.45,u:(Math.random()-.5)*15,v:-Math.random()*16-5,r:Math.random()*7,s:(Math.random()-.5)*.4,k:K[Math.floor(Math.random()*6)],l:5+Math.random()*7}));let t0=0;
 const pas=t=>{t0=t0||t;x.clearRect(0,0,w,h);for(const p of L){p.v+=.42;p.u*=.985;p.x+=p.u;p.y+=p.v;p.r+=p.s;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.scale(1,Math.cos(p.r*2.3));x.fillStyle=p.k;x.fillRect(-p.l/2,-p.l/3,p.l,p.l*.66);x.restore()}if(t-t0<2600&&D.open)requestAnimationFrame(pas);else c.remove()};requestAnimationFrame(pas)}

/* outils pour les jeux */
self.OUTILS={el,doux,mixe,
 // glissement du doigt, flèches du clavier et croix à l'écran → 0 haut, 1 droite, 2 bas, 3 gauche
 direction(zone,api,f){let p=null;zone.style.touchAction='none';zone.addEventListener('pointerdown',e=>{p=[e.clientX,e.clientY]});zone.addEventListener('pointermove',e=>{if(!p)return;const x=e.clientX-p[0],y=e.clientY-p[1];if(Math.max(Math.abs(x),Math.abs(y))<20)return;p=null;f(Math.abs(x)>Math.abs(y)?(x>0?1:3):(y>0?2:0))});addEventListener('pointerup',()=>p=null);
  api.touche(k=>{const d={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3}[k];if(d===undefined)return false;f(d);return true})},
 croix(f){const c=el('croix',['Haut','Droite','Bas','Gauche'].map((n,d)=>`<button data-d="${d}" aria-label="${n}" style="grid-area:${'hdbg'[d]}"><svg viewBox="0 0 24 24" style="transform:rotate(${d*90}deg)" aria-hidden="true"><path d="M12 6l6.500 8.500h-13z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>`).join(''));c.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-d]');if(b){e.preventDefault();f(+b.dataset.d)}});return c},
 attends:t=>new Promise(r=>setTimeout(r,t)),
 // animation : f(0→1) pendant d ms, s'arrête si la partie change
 anime:(d,f,api)=>new Promise(r=>{let t0=0;const pas=t=>{if(!api.vif())return;t0=t0||t;const k=api.doux?1:Math.min(1,(t-t0)/d);f(k);k<1?requestAnimationFrame(pas):r()};requestAnimationFrame(pas)})};

/* liens avec le reste de l'appli */
self.GJ={get id(){return id},cartes:()=>Object.entries(CATALOGUE).map(([k,C])=>({id:k,n:C.n,d:C.d,a:C.a,x:faits(k),y:150,et:etoiles(k),ouvrir:()=>chemin(k)})),
 get scores(){return SC},recoit(s){SC=s||{};garde()},vide:()=>!Object.keys(SC).length,raz(){SC={};EC={};garde()},quitte(){ferme();id=null}};
}
