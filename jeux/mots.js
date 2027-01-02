/* Mots : un essai compte dans toutes les grilles à la fois */
{
const sans=m=>m.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
// 2 bien placée, 1 ailleurs, 0 absente
const note=(m,e)=>{const l=m.length,r=Array(l).fill(0),c={};for(let i=0;i<l;i++)if(m[i]===e[i])r[i]=2;else c[m[i]]=(c[m[i]]||0)+1;for(let i=0;i<l;i++)if(!r[i]&&c[e[i]]){r[i]=1;c[e[i]]--}return r};
// pas de limite d'essais : ils ne comptent que pour les étoiles (3 jusqu'à mots + 3, 2 jusqu'à mots + 5)
const DS={},dico=l=>{if(!DS[l]){DS[l]=new Set();const t=REGLES.dico[l];for(let i=0;i<t.length;i+=l)DS[l].add(t.slice(i,i+l))}return DS[l]};
REGLES.mots={sans,note,dico};
JEU.mots={regles:['Devine le mot caché. <b class="mv">Vert</b> : lettre bien placée. <b class="mj">Jaune</b> : lettre présente ailleurs. Gris : lettre absente.','Quand il y a plusieurs grilles, chaque essai compte dans toutes à la fois.','Touche une grille : le clavier montre alors les couleurs de cette grille.','Tu as autant d’essais que tu veux : moins tu en fais, plus tu gagnes d’étoiles.','Les accents ne comptent pas. À la fin, tu lis la définition de chaque mot.'],
 objectif:N=>({but:N.m.length>1?`Trouver les ${N.m.length} mots`:'Trouver le mot',c:N.m.length+5,c3:N.m.length+3,u:'essai',t:Math.round((60+N.m.length*50)/10)*10}),
 jouer(zone,N,api,e0){const{el,attends}=OUTILS,M=N.m.map(sans),l=M[0].length,n=M.length,D=dico(l);let E=e0?.E||[],cur=e0?.cur||'',fin=false,foc=-1,bloque=false;const avant=Math.max(0,api.c-E.length),nb=()=>avant+E.length; // recommencer garde les essais déjà faits
 
  const Z=el('mots');Z.dataset.n=n;Z.style.setProperty('--l',l);Z.dataset.co=n<2?1:n<5?2:n<7?2:3;const R=el('reste'),cl=el('clav');zone.append(R,Z,cl);
  const trouve=j=>E.indexOf(M[j]),lib=(j,neuf)=>{const t=trouve(j),L=t<0?E:E.slice(0,t+1),vide=t<0&&!fin;let h=L.map((e,k)=>{const c=note(M[j],e);return[...e].map((x,i)=>`<i class="n${c[i]}${neuf&&k===E.length-1?' tn':''}" style="--d:${i*(n>4?45:95)}ms">${x}</i>`).join('')}).join('');
   if(vide){h+=[...Array(l).keys()].map(i=>`<i class="${cur[i]?'p':'v'}">${cur[i]||''}</i>`).join('');if(n<3)h+=Array(Math.max(0,(n<2?6-E.length:3)-1)*l).fill('<i class="z"></i>').join('')}return h};
  function grilles(neuf){Z.innerHTML=M.map((_,j)=>{const t=trouve(j);return`<button class="gr ${t>=0?'ok':''} ${foc===j?'foc':''}" data-j="${j}" aria-label="Grille ${j+1}${t>=0?', trouvée : '+N.m[j]:''}">${t>=0&&n>4&&!(neuf&&t===E.length-1)?[...E[t]].map(x=>`<i class="n2">${x}</i>`).join(''):lib(j,neuf)}</button>`}).join('')}
  function saisie(){Z.querySelectorAll('.gr:not(.ok)').forEach(g=>{const L=g.children;for(let i=0;i<l;i++){const c=L[E.length*l+i];if(!c)return;c.textContent=cur[i]||'';c.className=cur[i]?'p':'v'}})}
  function clavier(){const best={},J=foc>=0?[foc]:M.map((_,j)=>j).filter(j=>n===1||trouve(j)<0);J.forEach(j=>E.forEach(e=>note(M[j],e).forEach((c,i)=>best[e[i]]=Math.max(best[e[i]]??0,c))));const seul=J.length===1;
   cl.innerHTML=['azertyuiop','qsdfghjklm','>wxcvbn<'].map(r=>`<div>${[...r].map(k=>k==='>'?'<button data-k="Enter" class="gd va">Valider</button>':k==='<'?'<button data-k="Backspace" class="gd" aria-label="Effacer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5h11v14H9l-6-7zM12 9.500l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg></button>':`<button data-k="${k}" class="${best[k]===undefined?'':best[k]===0?'n0':seul?'n'+best[k]:'n3'}">${k}</button>`).join('')}</div>`).join('');
   const ok=M.filter((_,j)=>trouve(j)>=0).length;R.hidden=n<2;R.innerHTML=`<b>${ok}</b> mot${ok>1?'s':''} sur ${n}`}
  const def=()=>'<dl>'+M.map((_,j)=>`<dt>${N.m[j]}</dt><dd>${N.d[j]}.</dd>`).join('')+'</dl>';
  const suit=()=>{const g=[...Z.children].find(g=>!g.classList.contains('ok'));if(g&&foc<0){const L=g.children[E.length*l];if(L){const a=L.getBoundingClientRect(),b=Z.getBoundingClientRect();if(a.bottom>b.bottom)Z.scrollTop+=a.bottom-b.bottom+10}}};
  async function essai(m){const ec=api.doux?0:n>4?.045:.095,R0=M.map((x,j)=>trouve(j)<0?note(x,m):null).filter(Boolean);SON('revele',[...m].map((_,i)=>[Math.max(...R0.map(c=>c[i])),i*ec+.1]));E.push(m);cur='';if(foc>=0&&M[foc]===m)foc=-1;bloque=true;grilles(true);api.coups(nb());const T=api.doux?30:(l-1)*(n>4?45:95)+380;await attends(T);if(!api.vif())return;bloque=false;grilles();clavier();suit()}
  async function valide(){if(cur.length<l)return refus(`Il faut ${l} lettres.`);if(!D.has(cur)&&!M.includes(cur))return refus('Ce mot n’est pas dans mon dictionnaire.');if(E.includes(cur))return refus('Tu as déjà essayé ce mot.');api.dit('');await essai(cur);if(!api.vif())return;const reste=M.filter((_,j)=>trouve(j)<0).length;if(!reste){fin=true;Z.classList.add('fete');api.gagne(`En ${nb()} essai${nb()>1?'s':''}.`,def())}}
  function refus(t){api.dit(t);Z.classList.remove('non');void Z.offsetWidth;Z.classList.add('non');navigator.vibrate?.(40);SON('non')}
  function touche(k){if(fin||bloque)return false;if(k==='Enter'){valide();return true}if(k==='Backspace'){if(cur)SON('efface');cur=cur.slice(0,-1)}else if(/^[a-zà-ÿ]$/i.test(k)){if(cur.length<l){SON('lettre');cur+=sans(k)}}else return false;saisie();api.dit('');api.note();return true}
  cl.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-k]');if(b){e.preventDefault();b.classList.add('ap');setTimeout(()=>b.classList.remove('ap'),110);navigator.vibrate?.(4);touche(b.dataset.k)}});cl.addEventListener('click',e=>{if(e.detail===0){const b=e.target.closest('[data-k]');if(b)touche(b.dataset.k)}});
  Z.addEventListener('click',e=>{const g=e.target.closest('[data-j]');if(!g||n<2||bloque)return;const j=+g.dataset.j;foc=foc===j||trouve(j)>=0?-1:j;Z.querySelectorAll('.gr').forEach((x,i)=>x.classList.toggle('foc',i===foc));clavier()});
  api.touche(touche);grilles();clavier();api.coups(nb());
  return{etat:()=>({E,cur}),async solution(){bloque=true;cl.hidden=R.hidden=true;await attends(500);for(const m of M){if(!api.vif())return;for(const x of m){cur+=x;saisie();await attends(api.doux?5:n>4?35:80)}await attends(120);await essai(m);bloque=true;await attends(n>4?120:350)}zone.append(el('defs',def()));await attends(300)}}}};
}
