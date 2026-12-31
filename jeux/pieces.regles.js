/* Pièces, règles. Un niveau : largeur hauteur grille (# bloqué, a, b, c… la pièce de la solution) pièces-en-trop cases-colorées nom */
{
const norme=p=>{const a=Math.min(...p.map(c=>c[0])),b=Math.min(...p.map(c=>c[1]));return p.map(([x,y])=>[x-a,y-b]).sort((u,v)=>u[1]-v[1]||u[0]-v[0])},tour=p=>norme(p.map(([x,y])=>[-y,x])),miroir=p=>norme(p.map(([x,y])=>[-x,y])),cle=p=>norme(p).join('|');
const lis=l=>{const[w,h,g,ex,pt,nom]=l.split(' '),W=+w,H=+h,P=[],z=[],m={};let s=7;for(const c of l)s=(s*31+c.charCodeAt(0))>>>0;const al=n=>{s=(s*1103515245+12345)>>>0;return(s>>>8)%n};
 [...g].forEach((c,i)=>{if(c==='#')z.push(i);else(m[c]=m[c]||[]).push([i%W,Math.floor(i/W)])});for(const k of Object.keys(m).sort())P.push({sol:m[k],k});if(ex!=='-')for(const e of ex.split(','))P.push({sol:null,c:e.match(/../g).map(q=>[+q[0],+q[1]])});
 for(let i=P.length-1;i>0;i--){const j=al(i+1);[P[i],P[j]]=[P[j],P[i]]}
 for(const p of P){let c=norme(p.sol||p.c);const d=cle(c);for(let q=0;q<9;q++){for(let r=al(4);r--;)c=tour(c);if(al(2))c=miroir(c);if(cle(c)!==d)break}p.c=c}
 return{W,H,z,p:P,pt:pt==='-'?[]:pt.split(',').map(i=>[+i,P.findIndex(p=>p.k===g[i])]),nom:nom==='-'?'':nom}};
const oris=p=>{const o=new Map();let q=norme(p);for(let f=0;f<2;f++){for(let r=0;r<4;r++){o.set(cle(q),q);q=tour(q)}q=miroir(q)}return o};
// pose : liste de cases par pièce (ou null) ; gagné si tout est couvert, sans chevauchement, couleurs respectées
const gagne=(n,pose)=>{const o=new Map();for(let i=0;i<pose.length;i++)for(const[x,y]of pose[i]||[]){const j=y*n.W+x;if(x<0||y<0||x>=n.W||y>=n.H||n.z.includes(j)||o.has(j))return false;o.set(j,i)}return o.size===n.W*n.H-n.z.length&&n.pt.every(([j,i])=>o.get(j)===i)};
REGLES.pieces={norme,tour,miroir,cle,lis,oris,gagne};
}
