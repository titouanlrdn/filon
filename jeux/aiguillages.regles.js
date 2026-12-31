/* Aiguillages, règles. Une lettre par case : a-f voie fixe entre deux côtés, x croisement, 0-3 gare (côté de sortie),
   R virage tournant (4 positions), S droite tournante (2), D double virage tournant (2).
   Côtés : 0 haut, 1 droite, 2 bas, 3 gauche. Un train ×1 parcourt une case par temps. Il a deux voitures. */
{
const DX=[0,1,0,-1],DY=[-1,0,1,0],PA=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],NE={R:4,S:2,D:2};
// paires de côtés reliées par une pièce tournante dans la position o
const paires=(t,o)=>t==='R'?[[o,(o+1)%4]]:t==='S'?[[o,o+2]]:o?[[1,2],[3,0]]:[[0,1],[2,3]];
const lis=l=>{const[w,h,D,c,t,ini,sw,re]=l.split(' ');let n=0;return{w:+w,h:+h,D:+D,c:[...c].map(k=>k==='.'?null:k==='x'?{t:'x'}:k>='0'&&k<='3'?{t:'g',c:+k}:NE[k]?{t:'r',k,n:n++}:{t:'v',c:PA[k.charCodeAt(0)-97]}),na:n,trains:t.split('/').map(q=>{const[d,a,v,x]=q.split(',');return{d:+d,a:+a,v:+v,...(x?{h:parseFloat(x),x:x.endsWith('!')}:{})}}),ini:[...ini].map(Number),sw:[...sw].map(Number),re:[...re].map(Number)}};
const ecris=(n,sw,re)=>[n.w,n.h,n.D,n.c.map(c=>!c?'.':c.t==='x'?'x':c.t==='g'?c.c:c.t==='r'?c.k:String.fromCharCode(97+PA.findIndex(p=>p.join()===[...c.c].sort().join()))).join(''),n.trains.map(t=>[t.d,t.a,t.v,...(t.h?[t.h+(t.x?'!':'')]:[])].join()).join('/'),n.ini.join(''),sw.join(''),re.join('')].join(' ');
// sortie d'une case quand on y entre par le côté e ; -1 : la voie n'est pas reliée
const sortie=(c,e,sw)=>{if(c.t==='x')return(e+2)%4;for(const[a,b]of c.t==='v'?[c.c]:paires(c.k,sw[c.n])){if(a===e)return b;if(b===e)return a}return-1};
// trajet : cases traversées, q = distance parcourue, fin = gare atteinte ou -1 si le train déraille
function trajet(n,t,sw){let i=n.trains[t].d,s=n.c[i].c;const L=[[i,-1,s]];for(let k=0;k<200;k++){const x=i%n.w+DX[s],y=Math.floor(i/n.w)+DY[s],e=(s+2)%4;i=y*n.w+x;const c=x<0||y<0||x>=n.w||y>=n.h?null:n.c[i];if(c?.t==='g'&&c.c===e){L.push([i,e,-1]);return{L,fin:i,q:L.length-1}}s=c&&c.t!=='g'?sortie(c,e,sw):-1;if(s<0){L.push([y*n.w+x,e,-1,x,y]);return{L,fin:-1,q:L.length-1.7}}L.push([i,e,s])}return{L,fin:-1,q:L.length-1}}
const long=T=>T.q;
// position et angle à la distance q (en cases) du centre de la gare de départ
function pos(n,T,q){const L=T.L,x0=i=>i%n.w+.5,y0=i=>Math.floor(i/n.w)+.5,b=(i,s)=>[x0(i)+DX[s]/2,y0(i)+DY[s]/2],an=s=>[-90,0,90,180][s];if(q<=.5){const[i,,s]=L[0];return[x0(i)+DX[s]*q,y0(i)+DY[s]*q,an(s)]}let k=Math.floor(q-.5)+1,f=q-.5-(k-1);if(k>=L.length-1){const[i,e,,u,v]=L[L.length-1],d=(e+2)%4;f=q-.5-(L.length-2);return[(u===undefined?x0(i):u+.5)+DX[d]*(f-.5),(v===undefined?y0(i):v+.5)+DY[d]*(f-.5),an(d)]}
 const[i,e,s]=L[k],A=b(i,e);if((e+2)%4===s)return[A[0]+DX[s]*f,A[1]+DY[s]*f,an(s)];const B=b(i,s),cx=A[0]+DX[s]/2,cy=A[1]+DY[s]/2,a0=Math.atan2(A[1]-cy,A[0]-cx),a1=Math.atan2(B[1]-cy,B[0]-cx);let d=a1-a0;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;const a=a0+d*f;return[cx+Math.cos(a)/2,cy+Math.sin(a)/2,(a+Math.sign(d)*Math.PI/2)*180/Math.PI]}
const E=.23,R2=.4*.4,P=24,voitures=(n,T,q)=>[pos(n,T,q+E),pos(n,T,q-E)];
const proche=(A,B)=>A.some(a=>B.some(b=>(a[0]-b[0])**2+(a[1]-b[1])**2<R2));
const ponctuel=(t,f)=>!t.h||(t.x?Math.abs(f-t.h)<1e-6:f<=t.h+1e-6);
// déroule la partie : {ok,t,quoi:'choc'|'rail'|'gare'|'tot'|'tard',qui,ou}
function jouer(n,sw,ret){const T=n.trains.map((_,t)=>trajet(n,t,sw)),fin=n.trains.map((tr,t)=>ret[t]+long(T[t])/tr.v),max=Math.ceil(Math.max(...fin)*P);
 for(let k=0;k<=max;k++){const t=k/P,p=T.map((x,i)=>t>=fin[i]-1e-9?null:voitures(n,x,Math.max(0,t-ret[i])*n.trains[i].v));for(let a=0;a<p.length;a++)for(let b=a+1;b<p.length;b++)if(p[a]&&p[b]&&proche(p[a],p[b]))return{ok:false,t,quoi:'choc',qui:[a,b],ou:[(p[a][0][0]+p[b][0][0])/2,(p[a][0][1]+p[b][0][1])/2]};
  for(let i=0;i<T.length;i++)if(fin[i]<=t+1e-9&&fin[i]>t-1/P+1e-9){if(T[i].fin<0)return{ok:false,t,quoi:'rail',qui:[i],ou:pos(n,T[i],T[i].q+.2)};if(T[i].fin!==n.trains[i].a)return{ok:false,t,quoi:'gare',qui:[i]};if(!ponctuel(n.trains[i],fin[i]))return{ok:false,t,quoi:fin[i]<n.trains[i].h?'tot':'tard',qui:[i]}}}return{ok:true,t:Math.max(...fin)}}
REGLES.aiguillages={DX,DY,NE,paires,sortie,lis,ecris,trajet,long,pos,voitures,proche,ponctuel,jouer,P};
}
