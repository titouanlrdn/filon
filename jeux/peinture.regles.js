/* Peinture, règles. Cases : # mur, S départ, . sol, 1 et 2 tunnels jumeaux, o case collante, z et n rebonds en biais, h d b g flèches (haut, droite, bas, gauche).
   La bille glisse jusqu'à un mur. Si elle repasse au même endroit dans la même direction, elle s'arrête : aucun tunnel ne peut la garder prisonnière. */
{
const DX=[0,1,0,-1],DY=[-1,0,1,0],lis=l=>{const[g,s]=l.split(' '),r=g.split('/');return{W:r[0].length,H:r.length,g:r.join(''),s}},depart=N=>N.g.indexOf('S'),total=N=>N.g.replace(/#/g,'').length;
const tourne=(c,d)=>c==='z'?[1,0,3,2][d]:c==='n'?[3,2,1,0][d]:'hdbg'.includes(c)?'hdbg'.indexOf(c):d;
// étapes : {i, d (direction après la case), saut (elle vient de sortir du tunnel)}
const glisse=(N,p,d)=>{const e=[],vu=new Set();let boucle=false;while(1){const x=p%N.W+DX[d],y=Math.floor(p/N.W)+DY[d];if(x<0||y<0||x>=N.W||y>=N.H)break;let q=y*N.W+x;const c=N.g[q];if(c==='#')break;if(c==='1'||c==='2'){e.push({i:q,d});q=N.g.indexOf(c)===q?N.g.lastIndexOf(c):N.g.indexOf(c);e.push({i:q,d,saut:1})}else{d=tourne(c,d);e.push({i:q,d})}p=q;const k=p*4+d;if(vu.has(k)){boucle=true;break}vu.add(k);if(c==='o')break}return{p,e,boucle}};
REGLES.peinture={DX,DY,lis,depart,total,glisse,tourne};
}
