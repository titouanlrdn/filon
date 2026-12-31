/* Brochettes, règles. Un niveau : taille cachés(0/1) brochettes solution. Une brochette : aliments a, b, c… du manche vers la pointe, puis c<places> si elle est courte, r<aliment> si elle est réservée, v<nombre> si elle est fermée tant que ce nombre de brochettes n'est pas terminé */
{
const lis=l=>{const[k,c,b,s]=l.split(' ');return{k:+k,cache:c==='1',b:b.split('/').map(t=>{const m=t.match(/^(-|[a-l]*?)(?:c(\d))?(?:r([a-l]))?(?:v(\d))?$/);const f=m[1]==='-'?'':m[1];return{f:[...f].map(x=>x.charCodeAt(0)-97),cap:m[2]?+m[2]:+k,res:m[3]?m[3].charCodeAt(0)-97:-1,ver:+(m[4]||0)}}),s:s.match(/../g).map(q=>[q.charCodeAt(0)-97,q.charCodeAt(1)-97])}};
const pleine=(p,k)=>p.length===k&&p.every(x=>x===p[0]),finies=(P,k)=>P.filter(p=>pleine(p,k)).length;
// nombre d'aliments qui passent de la brochette a à la brochette b (les identiques voisins partent ensemble)
const peut=(N,P,a,b)=>{const A=P[a],B=P[b],np=finies(P,N.k);if(a===b||!A.length||pleine(A,N.k)||N.b[a].ver>np||N.b[b].ver>np||B.length>=N.b[b].cap)return 0;const c=A.at(-1);if(B.length&&B.at(-1)!==c||N.b[b].res>=0&&N.b[b].res!==c)return 0;let n=1;while(n<A.length&&A[A.length-1-n]===c)n++;return Math.min(n,N.b[b].cap-B.length)};
const gagne=(N,P)=>P.every(p=>!p.length||pleine(p,N.k));
REGLES.brochettes={lis,peut,pleine,finies,gagne};
}
