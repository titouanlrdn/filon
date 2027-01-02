/* Brochettes, règles. Un niveau : taille cachés(0/1) brochettes solution. Une brochette : aliments a, b, c… du manche vers la pointe, puis c<places> si elle est courte, r<aliment> si elle est réservée, v<nombre> si elle est fermée tant que ce nombre de brochettes n'est pas terminé.
   m<aliments> : commande d'un client, à remplir dans l'ordre, du manche vers la pointe ; rien n'en repart. */
{
const lis=l=>{const[k,c,b,s]=l.split(' ');return{k:+k,cache:c==='1',b:b.split('/').map(t=>{const m=t.match(/^(-|[a-l]*?)(?:c(\d))?(?:m([a-l]+))?(?:r([a-l]))?(?:v(\d))?$/);const f=m[1]==='-'?'':m[1];return{f:[...f].map(x=>x.charCodeAt(0)-97),cap:m[2]?+m[2]:+k,rec:m[3]?[...m[3]].map(x=>x.charCodeAt(0)-97):null,res:m[4]?m[4].charCodeAt(0)-97:-1,ver:+(m[5]||0)}}),s:s.match(/../g).map(q=>[q.charCodeAt(0)-97,q.charCodeAt(1)-97])}};
const pleine=(p,k)=>p.length===k&&p.every(x=>x===p[0]),complete=(N,P,i)=>N.b[i].rec?P[i].length===N.b[i].rec.length:pleine(P[i],N.k),finies=(N,P)=>P.filter((_,i)=>complete(N,P,i)).length;
// nombre d'aliments qui passent de la brochette a à la brochette b (les identiques voisins partent ensemble)
const peut=(N,P,a,b)=>{const A=P[a],B=P[b],np=finies(N,P),rec=N.b[b].rec;if(a===b||!A.length||N.b[a].rec||pleine(A,N.k)||N.b[a].ver>np||N.b[b].ver>np||B.length>=N.b[b].cap)return 0;const c=A.at(-1);if(rec)return rec[B.length]===c?1:0;if(B.length&&B.at(-1)!==c||N.b[b].res>=0&&N.b[b].res!==c)return 0;let n=1;while(n<A.length&&A[A.length-1-n]===c)n++;return Math.min(n,N.b[b].cap-B.length)};
const gagne=(N,P)=>P.every((p,i)=>complete(N,P,i)||!p.length&&!N.b[i].rec);
// un aliment sous cloche vaut 100 de plus : il ne ressemble à rien tant qu'il n'est pas découvert, ce qui arrive quand il se retrouve au bout
const depart=N=>N.b.map(b=>b.f.map((k,i)=>N.cache&&i<b.f.length-1?k+100:k)),decouvre=p=>{if(p.length&&p.at(-1)>99)p[p.length-1]-=100};
REGLES.brochettes={lis,depart,decouvre,peut,pleine,complete,finies,gagne};
}
