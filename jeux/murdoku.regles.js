/* Murdoku : le plan, les indices et la déduction
   Niveau N : n taille ; r pièce de chaque case (lettre, « . » hors du bâtiment) ; m noms des pièces ; o objets [type,case,largeur,hauteur] ;
   f fenêtres et p portes (bords de case) ; s suspects [prénom, animal, indices] ; v victime [prénom, animal] ; g indices généraux ; q cases (suspects puis victime) */
{
const LIBRE={lit:1,tapis:1,fauteuil:1},
 OBJ={lit:['un lit','le lit'],tapis:['un tapis','le tapis'],fauteuil:['un fauteuil','le fauteuil'],table:['une table','la table'],tele:['une télé','la télé'],plante:['une plante','la plante'],etagere:['une étagère','l’étagère'],carton:['un carton','le carton']};
const bit=(M,i)=>M[i>>5]>>>(i&31)&1,vide=()=>[0,0,0],met=(M,i)=>{M[i>>5]|=1<<(i&31)};
// tout ce que le plan permet de savoir, calculé une fois
function plan(N){if(N._p)return N._p;const n=N.n,nn=n*n,R=[...N.r].map(c=>c==='.'?-1:c.charCodeAt(0)-97),T=Array(nn).fill(''),I=Array(nn).fill(-1);
 N.o.forEach(([t,c,w,h],k)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){T[c+y*n+x]=t;I[c+y*n+x]=k}});
 const libre=i=>R[i]>=0&&(!T[i]||LIBRE[T[i]]),bord=(i,d)=>{const x=i%n,y=i/n|0;return 2*((y+(d===2))*(n+1)+x+(d===1))+(d%2)},// d : 0 haut, 1 droite, 2 bas, 3 gauche
 vois=(i,d)=>{const x=i%n,y=i/n|0;return d===0?y?i-n:-1:d===1?x<n-1?i+1:-1:d===2?y<n-1?i+n:-1:x?i-1:-1},
 mur=(i,d)=>{const j=vois(i,d);return j<0||R[j]!==R[i]},F=new Set(N.f),P=new Set(N.p||[]),D4=[0,1,2,3];
 const cote=(i,t)=>D4.some(d=>{const j=vois(i,d);return j>=0&&R[j]===R[i]&&T[j]===t&&I[j]!==I[i]}),fen=i=>D4.some(d=>F.has(bord(i,d))),porte=i=>D4.some(d=>P.has(bord(i,d))),coin=i=>D4.some(d=>mur(i,d)&&mur(i,(d+1)%4));
 return Object.defineProperty(N,'_p',{value:{n,R,T,I,libre,bord,vois,mur,cote,fen,porte,coin,nr:Math.max(...R)+1}})._p}
// indices qui ne parlent que de la personne : la case convient-elle ?
const seul1={on:(p,i,t)=>p.T[i]===t,pon:(p,i,t)=>p.T[i]!==t,bd:(p,i,t)=>p.cote(i,t),pb:(p,i,t)=>!p.cote(i,t),dans:(p,i,r)=>p.R[i]===r,ou:(p,i,a,b)=>p.R[i]===a||p.R[i]===b,pd:(p,i,r)=>p.R[i]!==r,lig:(p,i,y)=>(i/p.n|0)===y,col:(p,i,x)=>i%p.n===x,
 fen:(p,i)=>p.fen(i),pf:(p,i)=>!p.fen(i),porte:(p,i)=>p.porte(i),pp:(p,i)=>!p.porte(i),coin:(p,i)=>p.coin(i),ml:(p,i,t)=>p.T.some((u,j)=>u===t&&(j/p.n|0)===(i/p.n|0)),mc:(p,i,t)=>p.T.some((u,j)=>u===t&&j%p.n===i%p.n),ss:(p,i,t)=>p.T[i]===t};
// indices qui comparent deux personnes : i la sienne, j celle de l'autre
const paire={h:(p,i,j)=>(i/p.n|0)<(j/p.n|0),b:(p,i,j)=>(i/p.n|0)>(j/p.n|0),g:(p,i,j)=>i%p.n<j%p.n,d:(p,i,j)=>i%p.n>j%p.n,dl:(p,i,j,k)=>(i/p.n|0)-(j/p.n|0)===k,dc:(p,i,j,k)=>i%p.n-j%p.n===k,av:(p,i,j)=>p.R[i]===p.R[j],sans:(p,i,j)=>p.R[i]!==p.R[j]};
// un indice est-il vrai quand tout le monde est placé en q ?
function vrai(N,q,k,a){const p=plan(N),[t,x,y]=a,i=q[k],avec=q.filter((c,j)=>j!==k&&p.R[c]===p.R[i]).length;if(t==='seul')return!avec;if(t==='ps')return avec>0;if(paire[t])return paire[t](p,i,q[x],y);if(!seul1[t](p,i,x,y))return false;return t!=='ss'||!q.some((c,j)=>j!==k&&p.T[c]===x)}
function general(N,q,a){const p=plan(N);if(a[0]==='plein')return new Set(q.map(c=>p.R[c])).size===p.nr;if(a[0]==='x')return q.filter(c=>p.T[c]===a[1]).length===a[2];return q.filter(c=>p.R[c]===a[1]).length===a[2]}
// la déduction : on ne retire que des cases impossibles ; si tout se réduit à une case par personne, la réponse est unique
function moteur(N){const p=plan(N),n=N.n,nn=n*n,K=n,V=K-1,W=3;const base=[],ligne=[],colo=[],piece=[...Array(p.nr)].map(vide),sur={};for(let i=0;i<n;i++){ligne.push(vide());colo.push(vide())}const tous=vide();
 for(let i=0;i<nn;i++){met(ligne[i/n|0],i);met(colo[i%n],i);if(p.R[i]>=0)met(piece[p.R[i]],i);if(p.T[i])met(sur[p.T[i]]=sur[p.T[i]]||vide(),i);if(p.libre(i))met(tous,i)}
 for(let i=0;i<nn;i++)base.push([0,1,2].map(w=>tous[w]&~ligne[i/n|0][w]&~colo[i%n][w]));
 const rel=[...Array(K)].map(()=>Array(K).fill(null)),lie=(a,b,f)=>{const t=(rel[a][b]=rel[a][b]||base.map(m=>m.slice())),u=(rel[b][a]=rel[b][a]||base.map(m=>m.slice()));for(let i=0;i<nn;i++)for(let j=0;j<nn;j++)if(bit(base[i],j)&&!f(i,j)){t[i][j>>5]&=~(1<<(j&31));u[j][i>>5]&=~(1<<(i&31))}};
 const D0=new Int32Array(K*W),pasSeul=[],comptes=[];for(let k=0;k<K;k++){const A=k<V?N.s[k][2]:[];for(let i=0;i<nn;i++)if(p.libre(i)&&A.every(a=>!seul1[a[0]]||seul1[a[0]](p,i,a[1],a[2])))D0[k*W+(i>>5)]|=1<<(i&31);
  for(const a of A){if(paire[a[0]])lie(k,a[1],(i,j)=>paire[a[0]](p,i,j,a[2]));if(a[0]==='ps')pasSeul.push(k);if(a[0]==='seul')for(let j=0;j<K;j++)if(j!==k)lie(k,j,(i,c)=>p.R[i]!==p.R[c]);if(a[0]==='ss')for(let j=0;j<K;j++)if(j!==k)lie(k,j,(i,c)=>p.T[c]!==a[1])}}
 for(const a of N.g||[])if(a[0]==='plein')piece.forEach(S=>comptes.push([S,1,K]));else comptes.push([a[0]==='x'?sur[a[1]]:piece[a[1]],a[2],a[2]]);
 const dedans=(D,k,S)=>!(D[k*3]&~S[0]|D[k*3+1]&~S[1]|D[k*3+2]&~S[2]),touche=(D,k,S)=>D[k*3]&S[0]|D[k*3+1]&S[1]|D[k*3+2]&S[2];
 function compte(D,S,mi,ma){let f=0,o=0;for(let k=0;k<K;k++){if(dedans(D,k,S))f++;if(touche(D,k,S))o++}if(f>ma||o<mi)return-1;let c=0;if(f===ma&&o>f)for(let k=0;k<K;k++)if(!dedans(D,k,S)&&touche(D,k,S)){for(let w=0;w<3;w++)D[k*3+w]&=~S[w];c=1}if(o===mi&&f<o)for(let k=0;k<K;k++)if(touche(D,k,S)&&!dedans(D,k,S)){for(let w=0;w<3;w++)D[k*3+w]&=S[w];c=1}return c}
 // renvoie le nombre de tours, ou -1 si c'est contradictoire
 function prop(D){let t=0;for(;;){let ch=0;t++;
  for(let k=0;k<K;k++){let reste=0;for(let w=0;w<3;w++){let m=D[k*3+w];while(m){const b=m&-m,i=w*32+31-Math.clz32(b);m^=b;let ok=1;for(let j=0;j<K&&ok;j++)if(j!==k){const A=(rel[k][j]||base)[i];if(!(D[j*3]&A[0]|D[j*3+1]&A[1]|D[j*3+2]&A[2]))ok=0}
     if(ok&&k===V){const S=piece[p.R[i]];let f=0,o=0;for(let j=0;j<V;j++){if(dedans(D,j,S))f++;if(D[j*3]&S[0]&base[i][0]|D[j*3+1]&S[1]&base[i][1]|D[j*3+2]&S[2]&base[i][2])o++}if(f>1||!o)ok=0}
     if(ok&&pasSeul.includes(k)){const S=piece[p.R[i]];let o=0;for(let j=0;j<K&&!o;j++)if(j!==k){const A=(rel[k][j]||base)[i];if(D[j*3]&S[0]&A[0]|D[j*3+1]&S[1]&A[1]|D[j*3+2]&S[2]&A[2])o=1}if(!o)ok=0}
     if(ok)reste=1;else{D[k*3+w]&=~b;ch=1}}}if(!reste)return-1}
  for(const S of ligne.concat(colo)){const c=compte(D,S,1,1);if(c<0)return-1;ch|=c}for(const[S,a,b]of comptes){const c=compte(D,S,a,b);if(c<0)return-1;ch|=c}
  for(const S of piece)if(dedans(D,V,S)){const c=compte(D,S,2,2);if(c<0)return-1;ch|=c}
  if(!ch)return t}}
 const reste=D=>{let c=0;for(let m of D){while(m){m&=m-1;c++}}return c};
 // m : nombre de suppositions permises. Renvoie ce qui reste à trouver, les tours et les suppositions utiles
 function resous(m=0){const D=D0.slice();let t=prop(D),s=0;if(t<0)return{r:999,t,s,D};while(s<m&&reste(D)>K){let v=0;boucle:for(let k=0;k<K;k++){let c=0;for(let w=0;w<3;w++){let x=D[k*3+w];while(x){x&=x-1;c++}}if(c<2)continue;for(let i=0;i<nn;i++)if(D[k*3+(i>>5)]>>>(i&31)&1){const E=D.slice();E[k*3]=E[k*3+1]=E[k*3+2]=0;E[k*3+(i>>5)]=1<<(i&31);if(prop(E)<0){D[k*3+(i>>5)]&=~(1<<(i&31));t+=prop(D);s++;v=1;break boucle}}}if(!v)break}return{r:reste(D),t,s,D}}
 return{resous,D0,reste}}
// les phrases
const g=t=>`<b>${t}</b>`,RANG=['première','deuxième','troisième','quatrième','cinquième','sixième','septième','huitième','neuvième'],NB=['Personne','Une seule personne','Deux personnes','Trois personnes','Quatre personnes'];
function phrase(N,k){const p=plan(N),f=k<N.s.length?N.s[k][0].f:0,seulN=t=>N.o.filter(o=>o[0]===t).length<2,un=t=>OBJ[t][seulN(t)?1:0],de=t=>{const u=un(t);return u.startsWith('le ')?'du '+g(u.slice(3)):u.startsWith('la ')?'de la '+g(u.slice(3)):u.startsWith('l’')?'de l’'+g(u.slice(2)):`d’${u.split(' ')[0]} ${g(u.split(' ')[1])}`},obj=t=>{const u=un(t);return u.startsWith('l’')?'l’'+g(u.slice(2)):u.split(' ')[0]+' '+g(u.split(' ')[1])},
 piece=r=>{const[a,b]=N.m[r].split('|');return`${a} ${g(b)}`},nom=j=>g(j===N.s.length?N.v[0].n:N.s[j][0].n),deN=j=>{const x=j===N.s.length?N.v[0].n:N.s[j][0].n;return/^[AEIOUÉ]/.test(x)?'d’'+g(x):'de '+g(x)},queN=j=>{const x=j===N.s.length?N.v[0].n:N.s[j][0].n;return/^[AEIOUÉ]/.test(x)?'qu’'+g(x):'que '+g(x)},rg=(i,fem)=>i===N.n-1?'dernière':RANG[i];
 return(k<N.s.length?N.s[k][2]:[]).map(([t,x,y])=>({on:()=>`${x==='fauteuil'?'dans':'sur'} ${obj(x)}.`,pon:()=>`Pas ${x==='fauteuil'?'dans':'sur'} ${obj(x)}.`,bd:()=>`${g('à côté')} ${de(x)}.`,pb:()=>`${g('Pas à côté')} ${de(x)}.`,dans:()=>`${piece(x)}.`,ou:()=>`${piece(x)} ou ${piece(y)}.`,pd:()=>`Pas ${piece(x)}.`,
  lig:()=>`dans la ${g(rg(x)+' ligne')}.`,col:()=>`dans la ${g(rg(x)+' colonne')}.`,fen:()=>`devant une ${g('fenêtre')}.`,pf:()=>`Pas devant une ${g('fenêtre')}.`,porte:()=>`à côté d’une ${g('porte')}.`,pp:()=>`Pas à côté d’une ${g('porte')}.`,coin:()=>`dans un ${g('coin')} de sa pièce.`,
  ml:()=>`sur la même ${g('ligne')} ${queObj(x)}.`,mc:()=>`dans la même ${g('colonne')} ${queObj(x)}.`,ss:()=>`La ${g('seule')} personne ${x==='fauteuil'?'dans':'sur'} ${obj(x)}.`,seul:()=>`${g(f?'seule':'seul')} dans sa pièce.`,ps:()=>`${g(f?'Pas seule':'Pas seul')} dans sa pièce.`,
  h:()=>`${g('plus haut')} ${queN(x)}.`,b:()=>`${g('plus bas')} ${queN(x)}.`,g:()=>`${g('plus à gauche')} ${queN(x)}.`,d:()=>`${g('plus à droite')} ${queN(x)}.`,
  dl:()=>`${g(Math.abs(y)+(Math.abs(y)>1?' lignes ':' ligne ')+(y<0?'plus haut':'plus bas'))} ${queN(x)}.`,dc:()=>`${g(Math.abs(y)+(Math.abs(y)>1?' colonnes ':' colonne ')+(y<0?'plus à gauche':'plus à droite'))} ${queN(x)}.`,av:()=>`dans la ${g('même pièce')} ${queN(x)}.`,sans:()=>`${g('Pas dans la même pièce')} ${queN(x)}.`})[t]()).map(x=>x.replace(/^(<b>)?(.)/,(z,a,c)=>(a||'')+c.toUpperCase())).join(' ');
 function queObj(x){return'que '+obj(x)}}
function phraseG(N,[t,x,y]){if(t==='plein')return`Il n’y avait ${g('aucune pièce vide')}.`;if(t==='x'){const ou=x==='fauteuil'?'dans':'sur',o=OBJ[x][N.o.filter(o=>o[0]===x).length<2?1:0];return y?`${g(NB[y])} ${y>1?'étaient':'était'} ${ou} ${o}.`:`Personne n’était ${ou} ${o}.`}const[a,b]=N.m[x].split('|');return y?`Il y avait ${g(y+(y>1?' personnes':' personne'))} ${a} ${g(b)}.`:`Il n’y avait personne ${a} ${g(b)}.`}
// lecture d'un niveau : prénoms et pièces sont écrits par leur numéro
const PRE={f:'Alice Bianca Clara Daisy Elsa Flora Gaïa Hanna Agathe Brune Chloé Diane Emma Fanny Gina Héloïse Anouk Belle Coline Dora Eva Faustine Gloria Hortense'.split(' '),h:'Arthur Basile Côme Dario Edgar Félix Gaspard Hugo Anatole Boris César Diego Émile Ferdinand Gustave Henri Achille Bruno Cyril Denis Elliot Fabio Gabin Hector'.split(' '),vf:'Violette Valentine Vera Vanille Viviane'.split(' '),vh:'Victor Vasco Valentin Vincent Vladimir'.split(' ')},
 BET=['ours','chat','minou','renard','lapin','chien','castor','raton','lion','taupe','panda','grenouille','hibou','pingouin'];
const PIECES=['dans|le salon','dans|la chambre','dans|la cuisine','dans|l’entrée','dans|la salle de bains','dans|le bureau','dans|le garage','sur|la terrasse','dans|le jardin','dans|la cave','dans|le grenier','dans|la bibliothèque','dans|la réception','dans|le couloir','dans|la suite','dans|le spa','dans|la piscine','dans|le bar','dans|la cabine','sur|le pont','dans|la cale','dans|la salle des machines','dans|la classe','dans|le préau','dans|la cantine','dans|le gymnase','dans|le donjon','dans|la salle du trône','dans|les écuries','dans|la chapelle','sur|la scène','dans|les coulisses','dans|la loge','dans|le hall','dans|la réserve','dans|l’atelier','dans|la serre','dans|la grange','dans|le poulailler','dans|le potager','dans|la galerie','dans|la boutique','sur|la plage','dans|la paillote','dans|le vestiaire','dans|la salle à manger','dans|le wagon-lit','dans|le wagon-bar','dans|la véranda','dans|le dressing'];
// sol de chaque pièce : bois, carreaux, herbe, pierre, moquette, sable, eau
const SOL='bmcpcmpbhpbbmcmcebbbppbpcbpmspbpmcpbhsshbcsbccmbcm'.split('');
const TY=Object.keys(OBJ);
const lis=l=>{const[n,r,m,o,f,p,s,v,g,q]=l,nom=([x,b])=>({n:PRE[x<100?'f':'h'][x%100],f:x<100,b:BET[b]}),vic=([x,b])=>({n:PRE[x<100?'vf':'vh'][x%100],f:x<100,b:BET[b]});return{n,r,m:m.map(i=>PIECES[i]),so:m.map(i=>SOL[i]),o:o.map(([t,...x])=>[TY[t],...x]),f,p,s:s.map(([x,b,a])=>[nom([x,b]),b,a]),v:[vic(v),v[1]],g,q}};
REGLES.murdoku={LIBRE,OBJ,TY,PRE,BET,PIECES,SOL,plan,vrai,general,moteur,phrase,phraseG,lis,seul1,paire};
}
