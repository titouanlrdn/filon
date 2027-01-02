/* Coup de feu, règles : cinq cuisines, des clients pressés, tout se passe en même temps.
   Aucune image ici : le même moteur sert à l'écran, au cuisinier automatique (la solution) et au réglage des objectifs. */
{
// cu : où ça cuit ; t : secondes pour être cuit ; b : secondes de plus avant de brûler
const X={
 painhd:{n:'pain',cu:'toast',t:3,b:7},saucisse:{n:'saucisse',cu:'gril',t:5,b:7},ketchup:{n:'ketchup'},moutarde:{n:'moutarde'},oignon:{n:'oignons',cu:'coupe',t:3},cornichon:{n:'cornichons'},
 pain:{n:'pain',cu:'toast',t:3,b:7},steak:{n:'steak',cu:'gril',t:6,b:7},cheddar:{n:'fromage'},salade:{n:'salade'},tomate:{n:'tomate',cu:'coupe',t:3},bacon:{n:'bacon',cu:'poele',t:4,b:7},oeuf:{n:'œuf',cu:'poele',t:4,b:7},
 cornet:{n:'cornet'},frites:{n:'frites',cu:'frit',t:6,b:8},mayo:{n:'mayonnaise'},fondu:{n:'fromage fondu'},nuggets:{n:'nuggets',cu:'frit',t:6,b:8},
 riz:{n:'riz',cu:'cuiseur',t:4,b:11},saumon:{n:'saumon',cu:'coupe',t:3},thon:{n:'thon',cu:'coupe',t:3},avocat:{n:'avocat',cu:'coupe',t:3},nori:{n:'feuille d’algue'},crevette:{n:'crevette',cu:'frit',t:5,b:7},soja:{n:'sauce soja'},wasabi:{n:'wasabi'},sesame:{n:'sésame'},miso:{n:'soupe',cu:'feu',t:6,b:9},
 crepe:{n:'crêpe',cu:'bilig',t:4,b:6},choco:{n:'chocolat'},fraise:{n:'fraises',cu:'coupe',t:3},banane:{n:'banane',cu:'coupe',t:3},chantilly:{n:'chantilly'},gaufre:{n:'gaufre',cu:'gaufrier',t:6,b:7},jambon:{n:'jambon'},
 soda:{n:'cola',auto:3},limo:{n:'limonade',auto:3},menthe:{n:'sirop de menthe',auto:3},lait:{n:'milk-shake',auto:3},the:{n:'thé',auto:3},jus:{n:'jus d’orange',auto:3},cafe:{n:'café',auto:3}};
// cu:'coupe' : ça ne cuit pas, ça se coupe en t coups de couteau
// base : ce qui ouvre un plat ; coeur : toujours dedans ; un : au moins un de ceux-là. Chaque ligne : [aliment, à partir de quelle étape (0 à 29)]
const C={
 hotdog:{n:'Le stand de hot-dogs',base:'painhd',grille:10,coeur:['saucisse'],un:[],gar:[['ketchup',1],['moutarde',3],['oignon',12],['cornichon',20],['bacon',24]],cote:[['soda',6],['frites',15],['limo',17],['menthe',22]]},
 burger:{n:'Le burger',base:'pain',grille:4,coeur:['steak'],un:[],gar:[['salade',1],['cheddar',2],['tomate',10],['ketchup',16],['bacon',20],['oeuf',25]],cote:[['soda',6],['frites',13],['limo',18],['lait',22]]},
 friterie:{n:'La friterie',base:'cornet',coeur:['frites'],un:[],gar:[['ketchup',0],['mayo',2],['fondu',10],['bacon',13],['oignon',17],['saucisse',22]],cote:[['soda',4],['nuggets',7],['menthe',15],['limo',20]]},
 sushi:{n:'Les sushis',base:'riz',coeur:[],un:['saumon','thon','avocat','crevette'],gar:[['saumon',0],['nori',1],['thon',3],['avocat',7],['crevette',11],['soja',15],['wasabi',20],['sesame',25]],cote:[['the',5],['limo',13],['miso',17],['soda',22]]},
 crepe:{n:'La crêperie',base:'crepe',coeur:[],un:['choco','fraise','banane','fromage','jambon'],gar:[['choco',0],['fraise',1],['banane',4],['chantilly',10],['cheddar',19],['jambon',21],['oeuf',25]],cote:[['jus',6],['cafe',12],['gaufre',14],['lait',23]]}};
// les complications arrivent une par une, à partir de ces niveaux (comptés depuis 0)
const DES={cache:30,paye:40,coupe:50,habitue:60,duo:85},RET={saucisse:100,steak:110,crepe:140};
const NOMS='Léon Zoé Oscar Lila Marius Nina Jules Romy Tom Iris Simon Jade Paul Louna Gabin Mia Hugo Capucine Sacha Olive'.split(' ');
const ORDRE=['hotdog','burger','friterie','sushi','crepe'],SALE=['cheddar','jambon','oeuf'];
const hasard=g=>()=>{g=(g+0x6D2B79F5)|0;let t=Math.imul(g^g>>>15,1|g);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// le niveau i : sa cuisine, ce qui est disponible, les clients et leurs commandes, toujours les mêmes
function niveau(i,p){const se=Math.floor(i/10),d=i%10,to=Math.floor(se/5),k=ORDRE[se%5],c=C[k],e=to*10+d,R=hasard(i*9973+77),f=i/149,ent=(a,b)=>a+Math.floor(R()*(b-a+1)),li=(a,b)=>a+(b-a)*f;
 const gar=c.gar.filter(g=>g[1]<=e).map(g=>g[0]),cote=c.cote.filter(g=>g[1]<=e).map(g=>g[0]),neuf=[...c.gar,...c.cote].find(g=>g[1]===e&&e>0)?.[0]||(c.grille===e?'grille':null),grille=c.grille!==undefined&&e>=c.grille;
 const /* plus tard, un niveau sur deux : trois tables, mais des commandes à deux plats */duo=i>=DES.duo&&i%2===1,places=i<4?2:i<45||duo?3:4,plats=i<6?2:i<60?3:4,nc=Math.min(17-(duo?2:0),Math.round(5+f*6.500+d*.3+Math.max(0,i-60)*.06)),cp=i>=DES.coupe,rete=Object.keys(RET).filter(x=>i>=RET[x]);
 // le travail demandé par un aliment : le poser, le cuire, le retourner, le couper
 const tr=x=>!X[x].cu?1:X[x].cu==='coupe'?(cp?2.800:1):rete.includes(x)?2.500:2;
 const plat=()=>{const o=[c.base,...c.coeur];const sel=R()<.25&&k==='crepe'&&gar.includes('cheddar');let G=gar.filter(g=>k!=='crepe'||SALE.includes(g)===sel);if(c.un.length){const U=G.filter(g=>c.un.includes(g)||g==='cheddar'),u=neuf&&U.includes(neuf)&&R()<.5?neuf:U[Math.floor(R()*U.length)];o.push(u);G=G.filter(g=>g!==u&&(k!=='sushi'||!c.un.includes(g)||to>0&&R()<.3))}
  const mx=Math.min(G.length,1+to+(d>4?1:0)),n=ent(i<2?0:to?1:0,mx);if(neuf&&G.includes(neuf)&&R()<.6&&n){o.push(neuf);G=G.filter(g=>g!==neuf)}while(o.length<1+c.coeur.length+(c.un.length?1:0)+n&&G.length)o.push(G.splice(Math.floor(R()*G.length),1)[0]);return o};
 const noms=NOMS.slice();for(let j=noms.length-1;j>0;j--){const k=Math.floor(R()*(j+1));[noms[j],noms[k]]=[noms[k],noms[j]]}const cl=[];let t=.8;for(let j=0;j<nc;j++){const q=[{m:plat()}],p2=li(.12,.9),p3=i<50?0:li(0,.55),p4=duo?li(.15,.5):0;if(cote.length&&(R()<p2||cote.includes(neuf)&&j%2===0))q.push({s:neuf&&cote.includes(neuf)&&R()<.6?neuf:cote[Math.floor(R()*cote.length)]});if(R()<p4)q.splice(1,0,{m:plat()});const au=cote.filter(x=>x!==q.at(-1).s);if(R()<p3&&au.length&&q.at(-1).s&&q.length<4)q.push({s:au[Math.floor(R()*au.length)]})
  const nb=q.reduce((a,x)=>a+(x.m?x.m.reduce((b,y)=>b+tr(y),1):X[x.s].cu?2:1.500),0);/* la mémoire : ca = la bulle se cache vite ; hab = un client déjà venu veut la même chose que la première fois */const r1=R(),r2=R(),r3=R();let c={t,q,pa:li(42,32)+nb*li(2.600,2.100),b:Math.floor(R()*14),ca:i>=DES.cache&&r1<(i<50?.35:i<100?.5:.65)?1:0,nom:i>=30?noms[j%noms.length]:''};const ho=i>=DES.habitue&&j>3?cl.slice(0,j-3).filter(x=>!x.hab&&!x.re):[];if(ho.length&&r2<(i<100?.3:.42)){const o=ho[Math.floor(r3*ho.length)];o.re=1;o.ca=0;c={t,q:o.q,pa:o.pa,b:o.b,nom:o.nom,hab:1,ca:0}}cl.push(c);t+=j===0&&i>2?1.6:li(3,1)+(i<3?2:0)+nb*li(1.150,.930)*(.75+R()*.5)}
 // plaques de cuisson : tout ce qui cuit dans cette cuisine, avec plus de places au fil du jeu
 const cuit=[...new Set([c.base,...c.coeur,...gar,...cote])].filter(x=>X[x].cu&&(cp||X[x].cu!=='coupe')&&(x!==c.base||c.grille===undefined||grille)),F={};cuit.forEach(x=>(F[X[x].cu]=F[X[x].cu]||[]).push(x));
 const gros={gril:1,cuiseur:1,bilig:1,frit:k==='friterie',coupe:0};const feux=Object.entries(F).map(([id,x])=>({id,x,n:gros[id]?(i<8?2:i<80?3:4):id==='toast'?(i<60?2:3):id==='coupe'?(i<75?1:2):x.length>1&&i>=60?2:i<60?1:2}));
 const auto=cote.filter(x=>X[x].auto).map(x=>({x,n:1}));
 return{i,k,n:c.n,base:c.base,sansFeu:!cuit.includes(c.base),stock:[...new Set([c.base,...c.coeur,...gar,...cote.filter(x=>!X[x].auto)])],gar,cote,neuf,places,plats,cl,feux,auto,ret:rete,paye:i>=DES.paye,p:p||[1,2,3]}}
/* ---- partie en cours ---- */
const prix=q=>q.m?3+q.m.length:3;
const commence=N=>({N,t:0,or:0,pl:Array(N.plats).fill(null),fe:N.feux.map(f=>Array(f.n).fill(null)),au:N.auto.map(a=>Array(a.n).fill(0)),cl:Array(N.places).fill(null),pro:0,servis:0,perdus:0,jetes:0,gache:0,erreurs:0,serie:0,der:-99,ev:[],fini:false});
const reste=c=>c.q.filter((_,j)=>!c.ok[j]),inclus=(a,b)=>a.every(x=>b.includes(x)),pareil=(a,b)=>a.length===b.length&&inclus(a,b);
// à quel plat commandé chaque planche peut servir : les clients les plus pressés d'abord, les planches les plus avancées d'abord
function vise(S){const D=[];S.cl.forEach((c,i)=>c&&!c.part&&c.q.forEach((q,j)=>q.m&&!c.ok[j]&&D.push({i,j,m:q.m,u:c.r})));D.sort((a,b)=>a.u-b.u);const o=S.pl.map(()=>null),L=S.pl.map((p,i)=>[p,i]).filter(x=>x[0]).sort((a,b)=>b[0].length-a[0].length);const pris=new Set();for(const[p,i]of L){const d=D.find(d=>!pris.has(d)&&inclus(p,d.m));if(d){pris.add(d);o[i]=d}}return{o,libres:D.filter(d=>!pris.has(d))}}
// le client b reçoit ce qu'il avait demandé (la ligne jj de sa commande)
function donne(S,b,jj){const c=S.cl[b],k=c.r/c.pa;c.ok[jj]=1;S.or+=prix(c.q[jj]);c.gain+=prix(c.q[jj]);c.r=Math.min(c.pa,c.r+c.pa*.18);S.ev.push(['donne',b,prix(c.q[jj])]);
 if(c.ok.every(x=>x)){const pb=k>.6?3:k>.3?1:0;S.serie=S.t-S.der<5?Math.min(3,S.serie+1):0;S.der=S.t;const fid=c.hab&&!c.dem?4:0,bo=pb+S.serie+fid;if(fid)S.ev.push(['fidele',b]);S.or+=bo;c.part=1.1;c.ravi=1;S.servis++;S.ev.push(['servi',b,bo,S.serie])}}
// où en est un aliment : 0 cru, 1 prêt, 2 brûlé, 3 à retourner ; et l'avancement de l'étape
const seuil=(N,o)=>N.ret.includes(o.x)?X[o.x].t*(o.r?.5:.6):X[o.x].t;
const etat=(N,o)=>{const t=seuil(N,o);return o.s<t?0:X[o.x].cu==='coupe'?1:o.s>=t+X[o.x].b?2:N.ret.includes(o.x)&&!o.r?3:1};
const part=(N,o)=>{const t=seuil(N,o);return o.s<t?o.s/t:X[o.x].b?Math.min(1,(o.s-t)/X[o.x].b):0};
// ce que coûte un gâchis, dans les niveaux où il se paie : 2 pièces par aliment cuit ou coupé, 1 pour le reste
const cout=(N,L)=>N.paye?L.reduce((a,x)=>a+(N.feux.some(f=>f.x.includes(x))?2:1),0):0;
function jette(S,L){const c=cout(S.N,L);S.or=Math.max(0,S.or-c);S.gache+=c;S.jetes++;S.ev.push(['jete',c])}
// un aliment qui se sert tout seul, sans planche
const aPart=(N,x)=>N.cote.includes(x)&&!N.gar.includes(x)&&!C[N.k].coeur.includes(x);
const LE={pain:'le pain',painhd:'le pain',cornet:'le cornet',riz:'le riz',crepe:'la crêpe'};
// un aliment posé sur une planche : on peut se tromper, c'est le client qui jugera
function met(S,x,i){const N=S.N,p=S.pl[i];if(aPart(N,x))return'Ça se sert à part : glisse-le sur le client.';if(x===N.base){if(p)return'Cette planche est déjà prise.';S.pl[i]=[x]}else{if(!p)return`Pose d’abord ${LE[N.base]} sur la planche.`;if(p.includes(x))return'Il y en a déjà.';S.pl[i]=[...p,x]}S.ev.push(['met',i,x]);return''}
// quelque chose tendu à un client : la bonne ligne de sa commande, ou un refus qui l'agace
function tend(S,i,f){const c=S.cl[i];if(!c||c.part)return'Il n’y a personne ici.';const j=c.q.findIndex((q,j)=>!c.ok[j]&&f(q));if(j>=0){donne(S,i,j);return''}c.r=Math.max(.5,c.r-c.pa*.15);S.erreurs++;S.ev.push(['refuse',i]);return`${c.nom||'Ce client'} n’a pas commandé ça !`}
/* un glissement : de = ['stock',x] | ['feu',a,b] | ['auto',a,b] | ['plat',i] ; vers = ['feu',a,b] | ['plat',i] | ['client',i] | ['jeter'].
   Renvoie '' si c'est fait, sinon la raison du refus. */
function glisse(S,de,vers){if(S.fini)return'';const N=S.N,[g,a,b]=de,[v,c,e]=vers;if(v==='lancer'){lance(S,de);return''}
 if(g==='stock'){const x=a,f=N.feux.findIndex(f=>f.x.includes(x));if(v==='jeter')return'';
  if(f>=0){if(v!=='feu')return N.feux[f].id==='coupe'?'Il faut d’abord le couper.':'C’est cru : il faut d’abord le cuire.';if(c!==f)return N.feux[f].id==='coupe'?'Ça se coupe sur la planche en bois.':'Ça ne cuit pas ici.';const j=S.fe[f][e]?S.fe[f].indexOf(null):e;if(j<0)return'Plus de place ici.';S.fe[f][j]={x,s:0,on:1};S.ev.push([N.feux[f].id==='coupe'?'pose':'cuit',f,j,x]);return''}
  if(v==='plat')return met(S,x,c);return v==='feu'?'Ça ne se cuit pas.':'Pose-le d’abord sur une planche.'}
 if(g==='feu'){const o=S.fe[a][b];if(!o)return'';const t=etat(N,o);if(v==='jeter'){S.fe[a][b]=null;jette(S,[o.x]);return''}if(t===2)return'C’est brûlé : à la poubelle !';if(t===3)return'Appuie dessus pour le retourner.';if(!t)return N.feux[a].id==='coupe'?'Appuie dessus pour le couper.':'Pas encore cuit.';if(v==='feu')return'';
  const m=v==='plat'?met(S,o.x,c):aPart(N,o.x)?tend(S,c,q=>q.s===o.x):'Pose-le d’abord sur une planche.';if(!m)S.fe[a][b]=null;return m}
 if(g==='auto'){const x=N.auto[a].x;if(!S.au[a][b])return'Appuie sur la machine pour la démarrer.';if(S.au[a][b]<X[x].auto)return'Le verre se remplit.';if(v==='jeter'){S.au[a][b]=0;jette(S,[x]);return''}if(v!=='client')return'Glisse le verre sur un client.';const m=tend(S,c,q=>q.s===x);if(!m)S.au[a][b]=0;return m}
 if(g==='plat'){const p=S.pl[a];if(!p)return'';if(v==='jeter'){S.pl[a]=null;jette(S,p);return''}if(v==='plat'){if(c!==a&&!S.pl[c]){S.pl[c]=p;S.pl[a]=null}return''}if(v!=='client')return'Glisse le plat sur un client.';const m=tend(S,c,q=>q.m&&pareil(q.m,p));if(!m)S.pl[a]=null;return m}
 return''}
// appuyer : un coup de couteau, retourner ce qui cuit, ou lancer une boisson. Poser un aliment lance sa cuisson ; une machine à boissons, elle, se démarre en appuyant dessus, à chaque verre
function lance(S,[g,a,b]){if(S.fini)return false;if(g==='feu'){const o=S.fe[a][b];if(!o)return false;const t=etat(S.N,o);if(S.N.feux[a].id==='coupe'){if(t)return false;o.s++;S.ev.push(['coupe',a,b]);return true}if(t!==3)return false;o.r=1;o.s=0;S.ev.push(['tourne',a,b]);return true}else{if(S.au[a][b]>0)return false;S.au[a][b]=.001}S.ev.push(['lance',g]);return true}
// toucher un client dont la bulle est cachée : il répète, mais ça l'agace
function repete(S,i){const c=S.cl[i];if(!c||c.part||c.vu>0)return false;c.vu=2.600;c.dem=1;c.r=Math.max(.5,c.r-c.pa*.12);S.ev.push(['repete',i]);return true}
// le temps passe
function avance(S,dt){if(S.fini)return;const N=S.N;S.t+=dt;
 S.fe.forEach((F,f)=>F.forEach((o,j)=>{if(!o||N.feux[f].id==='coupe')return;const a=etat(N,o);o.s+=dt;const b=etat(N,o);if(b!==a)S.ev.push([b===1?'pret':b===3?'atourner':'brule',f,j])}));
 S.au.forEach((A,f)=>A.forEach((v,j)=>{const m=X[N.auto[f].x].auto;if(v>0&&v<m){A[j]=Math.min(m,v+dt)}}));
 S.cl.forEach((c,i)=>{if(!c)return;if(c.part){c.part-=dt;if(c.part<=0)S.cl[i]=null;return}c.ar=Math.min(1,c.ar+dt*2.500);if(c.vu>0)c.vu-=dt;c.r-=dt;if(c.r<=0){c.part=1.1;S.perdus++;S.serie=0;S.ev.push(['parti',i])}});
 while(S.pro<N.cl.length&&N.cl[S.pro].t<=S.t){const L=S.cl.map((c,i)=>c?-1:i).filter(i=>i>=0);if(!L.length)break;const q=N.cl[S.pro++],i=L[(S.pro*7)%L.length];S.cl[i]={q:q.q,ok:q.q.map(()=>0),pa:q.pa,r:q.pa,b:q.b,gain:0,ar:0,part:0,no:S.pro,nom:q.nom,ca:q.ca,hab:q.hab,re:q.re,vu:q.hab?0:q.ca?2.600+q.q.reduce((a,x)=>a+(x.m?.55*x.m.length:.7),0):1e9,dem:0};S.ev.push(['entre',i])}
 // s'il n'y a plus personne, le prochain client n'attend pas dehors
 if(S.pro<N.cl.length&&S.cl.every(c=>!c)){const d=N.cl[S.pro].t-S.t;if(d>1.200)N.cl.slice(S.pro).length&&(S.t+=d-1.200)}
 if(S.pro>=N.cl.length&&S.cl.every(c=>!c)){S.fini=true;S.ev.push(['fin'])}}
// le cuisinier automatique : le glissement le plus utile tout de suite [de, vers], ou null
function conseil(S){const N=S.N,A=S.cl.map((c,i)=>[c,i]).filter(([c])=>c&&!c.part).sort((a,b)=>a[0].r-b[0].r),{o,libres}=vise(S),qui=x=>A.find(([c])=>c.q.some((q,j)=>!c.ok[j]&&q.s===x))?.[1]??-1,veut=x=>A.reduce((n,[c])=>n+c.q.filter((q,j)=>!c.ok[j]&&q.s===x).length,0);
 for(let i=0;i<S.pl.length;i++)if(S.pl[i]&&o[i]&&pareil(S.pl[i],o[i].m))return[['plat',i],['client',o[i].i]];
 for(let f=0;f<N.auto.length;f++)for(let j=0;j<S.au[f].length;j++)if(S.au[f][j]>=X[N.auto[f].x].auto&&qui(N.auto[f].x)>=0)return[['auto',f,j],['client',qui(N.auto[f].x)]];
 for(let f=0;f<S.fe.length;f++)for(let j=0;j<S.fe[f].length;j++){const o=S.fe[f][j];if(o&&(etat(N,o)===3||!etat(N,o)&&N.feux[f].id==='coupe'))return[['feu',f,j],['lancer']]}
 for(let f=0;f<S.au.length;f++)for(let j=0;j<S.au[f].length;j++)if(!S.au[f][j])return[['auto',f,j],['lancer']];
 const ordre=S.pl.map((p,i)=>i).filter(i=>S.pl[i]&&o[i]).sort((a,b)=>o[a].u-o[b].u),ou=x=>{const i=ordre.find(i=>o[i].m.includes(x)&&!S.pl[i].includes(x));if(i!==undefined)return i;return C[N.k].coeur.includes(x)?S.pl.findIndex(p=>p&&!p.includes(x)&&p.length===1):-1};
 const P=[];S.fe.forEach((F,f)=>F.forEach((q,j)=>q&&etat(N,q)===1&&P.push([X[q.x].b?seuil(N,q)+X[q.x].b-q.s:99,f,j,q.x])));P.sort((a,b)=>a[0]-b[0]);
 for(const[,f,j,x]of P){if(aPart(N,x)){if(qui(x)>=0)return[['feu',f,j],['client',qui(x)]];continue}const i=x===N.base?S.pl.indexOf(null):ou(x);if(i>=0)return[['feu',f,j],['plat',i]]}
 for(const i of ordre)for(const x of o[i].m)if(!S.pl[i].includes(x)&&!N.feux.some(f=>f.x.includes(x)))return[['stock',x],['plat',i]];
 if(N.sansFeu&&S.pl.includes(null)&&libres.length)return[['stock',N.base],['plat',S.pl.indexOf(null)]];
 for(let f=0;f<S.fe.length;f++)for(let j=0;j<S.fe[f].length;j++){const q=S.fe[f][j];if(q&&etat(N,q)===2)return[['feu',f,j],['jeter']]}
 // ce qu'il faut mettre à cuire, moins ce qui cuit déjà
 const B={};for(const d of libres.slice(0,S.pl.filter(p=>!p).length+(S.pl.some((p,i)=>p&&!o[i])?1:0)))for(const x of d.m)B[x]=(B[x]||0)+1;S.pl.forEach((p,i)=>{if(p&&o[i])for(const x of o[i].m)if(!p.includes(x))B[x]=(B[x]||0)+1});for(const x of N.cote)B[x]=(B[x]||0)+veut(x);
 if(S.pro<N.cl.length&&A.length<3&&S.pl.filter(p=>!p).length>1)for(const x of[N.base,...C[N.k].coeur])B[x]=(B[x]||0)+1;
 for(let f=0;f<N.feux.length;f++){if(!S.fe[f].includes(null))continue;const L=N.feux[f].x.map(x=>[(B[x]||0)-S.fe[f].filter(q=>q&&q.x===x&&etat(N,q)!==2).length,x]).sort((a,b)=>b[0]-a[0]);if(L[0][0]>0)return[['stock',L[0][1]],['feu',f,S.fe[f].indexOf(null)]]}
 // une place prise par un aliment dont plus personne ne veut
 for(let f=0;f<N.feux.length;f++)if(!S.fe[f].includes(null)&&N.feux[f].x.some(x=>(B[x]||0)>S.fe[f].filter(q=>q.x===x).length)){const j=S.fe[f].findIndex(q=>etat(N,q)===1&&S.fe[f].filter(z=>z.x===q.x).length>(B[q.x]||0));if(j>=0)return[['feu',f,j],['jeter']]}
 if(!S.pl.includes(null)){const i=S.pl.findIndex((p,i)=>p&&!o[i]);if(i>=0&&libres.length)return[['plat',i],['jeter']]}
 return null}
function joueSeul(N,rythme,pas=.05){const S=commence(N);let d=1;while(!S.fini&&S.t<900){avance(S,pas);S.ev.length=0;d-=pas;if(d<=0){const c=conseil(S);if(c){glisse(S,...c);S.ev.length=0;d=c[1][0]==='lancer'?rythme*.4:rythme}else d=.15}}return S}
REGLES.cuisine={X,C,ORDRE,niveau,commence,avance,glisse,lance,repete,conseil,joueSeul,vise,etat,part,prix,cout,pareil,aPart};
}
