/* Bloc : pavé 1×1×2 en 3D. x vers la droite, z vers le bas de l'écran, y vers le haut. o : 0 debout, 1 couché en largeur, 2 couché en longueur */
{
const roule=(x,y,o,d)=>o===0?[[x,y-2,2],[x+1,y,1],[x,y+1,2],[x-2,y,1]][d]:o===1?[[x,y-1,1],[x+2,y,0],[x,y+1,1],[x-1,y,0]][d]:[[x,y-1,0],[x+1,y,2],[x,y+2,0],[x-1,y,2]][d];
const cases=s=>s.o===0?[[s.x,s.y]]:s.o===1?[[s.x,s.y],[s.x+1,s.y]]:[[s.x,s.y],[s.x,s.y+1]];
const PONT={A:[1,0],B:[2,0],C:[1,1],D:[2,1]},tient=(c,p)=>c!=='.'&&(!PONT[c]||!!(p&PONT[c][0])!==!!PONT[c][1]);
// joue un coup : etat ok, gagne, casse (dalle fragile), tombe ; vides : cases sans appui
function bouge(L,s,d){const[x,y,o]=roule(s.x,s.y,s.o,d),n={x,y,o,p:s.p,etat:'ok',vides:[]},at=([a,b])=>(L[b]||'')[a]||'.',cs=cases(n);n.vides=cs.filter(c=>!tient(at(c),n.p));if(n.vides.length){n.etat='tombe';return n}if(!o&&at(cs[0])==='f'){n.etat='casse';return n}
 for(const c of cs){const t=at(c);if(t==='a'||t==='g'&&!o)n.p^=1;if(t==='b'||t==='h'&&!o)n.p^=2}n.vides=cs.filter(c=>!tient(at(c),n.p));if(n.vides.length){n.etat='tombe';n.pont=1}else if(!o&&at(cs[0])==='T')n.etat='gagne';return n}
REGLES.bloc={bouge,depart:L=>{for(let y=0;y<L.length;y++){const x=L[y].indexOf('S');if(x>=0)return{x,y,o:0,p:0}}}};

JEU.bloc={regles:['Glisse le doigt ou utilise les flèches : le pavé roule d’une face sur l’autre.','Il doit finir <b>debout</b>, pile dans le trou doré. Ses deux petites faces sont dorées aussi.','S’il dépasse du plateau, il tombe et tu repars du début.','Tous tes coups comptent, même après une chute, « Annuler » ou « Recommencer ».','Dalle <b>orange</b> : elle casse si le pavé s’y pose debout. Couché, il passe.','Bouton <b>rond</b> : il ouvre ou ferme le pont de sa couleur au moindre contact. Bouton en <b>croix</b> : seulement si le pavé est debout dessus.'],
 // 2 fois le minimum au premier niveau, 4 fois au dernier ; les coups s'additionnent après une chute ou un recommencement
 objectif:(N,i)=>{const p=N.s.length;return{but:'Tomber dans le trou',cumul:1,c:Math.max(p+4,Math.round(p*(2+2*i/149))),t:Math.round((15+p*3.2)/5)*5}},
 jouer(zone,N,api,e0){const T=THREE,L=N.g,H=L.length,W=L[0].length,{anime,attends,croix,direction}=OUTILS;
  const toile=OUTILS.el('toile');zone.append(toile);zone.append(croix(d=>coup(d)));
  let R;try{R=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})}catch(e){toile.textContent='La 3D n’est pas disponible sur cet appareil.';return{solution:async()=>{}}}
  R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.LinearToneMapping;R.toneMappingExposure=.93;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;toile.append(R.domElement);
  const S=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,200),brume=new T.Color('#1b5367');S.fog=new T.Fog(brume,30,60);
  S.add(new T.HemisphereLight('#fff1dc','#2a6a80',1.5));const sol=new T.DirectionalLight('#fff3dd',2.5);sol.position.set(W/2-6,12,H/2+3);sol.target.position.set(W/2,0,H/2);sol.castShadow=true;const q=Math.max(W,H)*.75+2;Object.assign(sol.shadow.camera,{left:-q,right:q,top:q,bottom:-q,near:1,far:40});sol.shadow.mapSize.set(1024,1024);sol.shadow.radius=5;sol.shadow.bias=-.0008;sol.shadow.normalBias=.02;S.add(sol,sol.target);
  // boîte arrondie : largeur, profondeur, hauteur ; les deux bouts forment le groupe 0
  const boite=(w,d,h,r=.08,b=.05)=>{const s=new T.Shape(),x=w/2-b,y=d/2-b;s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,-y+r);s.lineTo(x,y-r);s.quadraticCurveTo(x,y,x-r,y);s.lineTo(-x+r,y);s.quadraticCurveTo(-x,y,-x,y-r);s.lineTo(-x,-y+r);s.quadraticCurveTo(-x,-y,-x+r,-y);const g=new T.ExtrudeGeometry(s,{depth:h-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:4});g.translate(0,0,-(h-2*b)/2);g.rotateX(-Math.PI/2);return g};
  const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.55,...o}),EP=.32,gD=boite(.96,.96,EP),gF=boite(.92,.92,.16,.06,.03);
  const M={d1:mat('#f6f1e4'),d2:mat('#dcebe4'),f:mat('#ff9d42',{roughness:.2,transparent:true,opacity:.86}),A:mat('#ffcf3f',{roughness:.4}),B:mat('#a883ff',{roughness:.4}),noir:mat('#173b47'),or:mat('#ffd34d',{metalness:.35,roughness:.3,emissive:'#7a5200',emissiveIntensity:.55}),rose:new T.MeshPhysicalMaterial({color:'#ff6f96',roughness:.32,clearcoat:.8,clearcoatRoughness:.25})};
  const dalles={},ponts=[];const add=(g,m,x,y,z,r=true)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=r;S.add(o);return o};
  const cadre=(()=>{const s=new T.Shape([[-.48,-.48],[.48,-.48],[.48,.48],[-.48,.48]].map(p=>new T.Vector2(...p)));s.holes.push(new T.Path([[-.4,-.4],[-.4,.4],[.4,.4],[.4,-.4]].map(p=>new T.Vector2(...p))));const g=new T.ExtrudeGeometry(s,{depth:EP,bevelEnabled:false});g.rotateX(-Math.PI/2);g.translate(0,-EP,0);return g})();
  let trou;L.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='.')return;const X=x+.5,Z=y+.5;if(c==='T'){trou=[X,Z];add(cadre,M.or,X,0,Z);return}
   if(c==='f'){dalles[x+','+y]=add(gF,M.f,X,-.08,Z);return}
   if(PONT[c]){const m=add(gD,M['AB'[PONT[c][0]-1]],X,-EP/2,Z);m.scale.set(.96,1,.96);// contour visible quand le pont est fermé
     const f=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(.84,.02,.84)),new T.LineBasicMaterial({color:'AB'[PONT[c][0]-1]==='A'?'#ffcf3f':'#b99aff',transparent:true,opacity:.95}));f.position.set(X,-.05,Z);S.add(f);ponts.push({c,m,f,k:null});return}
   dalles[x+','+y]=add(gD,(x+y)%2?M.d1:M.d2,X,-EP/2,Z);
   if('ab'.includes(c)){add(new T.CylinderGeometry(.27,.3,.1,28),c==='a'?M.A:M.B,X,.05,Z);add(new T.TorusGeometry(.34,.03,8,30).rotateX(Math.PI/2),M.noir,X,.012,Z,false)}
   if('gh'.includes(c)){for(const a of[1,-1]){const b=add(boite(.7,.2,.12,.05,.02),c==='g'?M.A:M.B,X,.05,Z);b.rotation.y=a*Math.PI/4}}}));
  // lueur au fond du trou
  const lu=new T.PointLight('#ffcf66',2.2,3.2);lu.position.set(trou[0],-.7,trou[1]);S.add(lu);
  const pave=new T.Mesh(boite(.94,.94,1.94,.1,.06),[M.or,M.rose]);pave.castShadow=true;pave.receiveShadow=true;S.add(pave);
  // nuages sous le plateau
  const tx=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'#ffffffcc');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
  const nua=[...Array(12)].map((_,i)=>{const s=new T.Sprite(new T.SpriteMaterial({map:tx,color:i%3?'#bfe6e6':'#ffd9c2',transparent:true,opacity:.24,depthWrite:false,fog:false}));s.scale.set(9+i%4*2,3+i%3,1);s.position.set(W/2+Math.cos(i*2.4)*(3+i*.9),-7-i%4,H/2+Math.sin(i*2.4)*(3+i*.8));S.add(s);return s});

  let s=REGLES.bloc.depart(L),hist=[],occ=false,file=null,chutes=0,auto=false;if(e0?.s){s=e0.s;hist=e0.h||[]}
  const centre=s=>s.o===0?new T.Vector3(s.x+.5,.97,s.y+.5):s.o===1?new T.Vector3(s.x+1,.47,s.y+.5):new T.Vector3(s.x+.5,.47,s.y+1);
  const quat=o=>new T.Quaternion().setFromEuler(o===1?new T.Euler(0,0,Math.PI/2):o===2?new T.Euler(Math.PI/2,0,0):new T.Euler());
  const rendu=()=>R.render(S,cam);const pose=()=>{pave.visible=true;pave.position.copy(centre(s));pave.quaternion.copy(quat(s.o))};
  const etatPonts=(p,vite)=>{for(const b of ponts){const o=tient(b.c,p);if(b.k===o)continue;b.k=o;b.f.visible=!o;if(vite){b.m.visible=o;b.m.scale.set(.96,1,.96);b.m.position.y=-EP/2;continue}b.m.visible=true;anime(260,k=>{const u=o?1-Math.pow(1-k,3):1-k;b.m.scale.set(.96*Math.max(.01,u),1,.96*Math.max(.01,u));b.m.position.y=-EP/2-(1-u)*.6;rendu()},api).then(()=>{b.m.visible=b.k;rendu()})}};
  function taille(){const w=toile.clientWidth,h=toile.clientHeight;if(!w||!h)return;R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(w,h);cam.aspect=w/h;const dir=new T.Vector3(-.05,1,.72).normalize(),c=new T.Vector3(W/2,0,H/2),co=[];for(const x of[0,W])for(const z of[0,H])co.push(new T.Vector3(x,0,z),new T.Vector3(x,1.6,z));let a=4,b=90;for(let i=0;i<24;i++){const m=(a+b)/2;cam.position.copy(c).addScaledVector(dir,m);cam.lookAt(c);cam.updateProjectionMatrix();cam.updateMatrixWorld();const ok=co.every(p=>{const v=p.clone().project(cam);return Math.abs(v.x)<.97&&Math.abs(v.y)<.95&&v.z<1});ok?b=m:a=m}cam.position.copy(c).addScaledVector(dir,b);cam.lookAt(c);S.fog.near=b+3;S.fog.far=b+16;rendu()}
  const AXE=[new T.Vector3(-1,0,0),new T.Vector3(0,0,-1),new T.Vector3(1,0,0),new T.Vector3(0,0,1)];
  const pivot=(s,d)=>{const cs=cases(s),x0=s.x,y0=s.y,x1=cs.at(-1)[0]+1,y1=cs.at(-1)[1]+1;return new T.Vector3(d===1?x1:d===3?x0:0,0,d===2?y1:d===0?y0:0)};
  const tourne=(p0,q0,pv,ax,a)=>{const r=new T.Quaternion().setFromAxisAngle(ax,a);pave.position.copy(p0).sub(pv).applyQuaternion(r).add(pv);pave.quaternion.copy(r).multiply(q0)};
  // chute libre : le pavé garde sa vitesse et sa rotation ; la 3D le cache derrière ou sous les dalles
  const libre=(ax,w,v,d=850)=>{const p0=pave.position.clone(),q0=pave.quaternion.clone();return anime(d,k=>{const t=k*d/1000;pave.position.copy(p0).addScaledVector(v,t);pave.position.y-=13*t*t;pave.quaternion.setFromAxisAngle(ax,w*t).multiply(q0);rendu()},api)};
  const vitesse=(pv,ax,w)=>new T.Vector3().crossVectors(ax,pave.position.clone().sub(pv)).multiplyScalar(w);
  async function tombe(n,d,pv,w){chutes++;SON(n.etat==='casse'?'casse':'chute');navigator.vibrate?.(60);const tout=n.vides.length===cases(n).length;
   if(n.etat==='casse'){const m=dalles[n.x+','+n.y];m.visible=false;const ec=[...Array(9)].map((_,i)=>{const o=add(new T.TetrahedronGeometry(.16+.07*(i%3)),M.f,n.x+.2+(i%3)*.3,-.1,n.y+.2+Math.floor(i/3)*.3);o.u=[(i%3-1)*1.2,1+i%4*.3,(Math.floor(i/3)-1)*1.2,i];return o}),y0=ec.map(o=>o.position.clone());const ch=libre(new T.Vector3(1,0,.4).normalize(),.9,new T.Vector3(0,-.5,0));anime(850,k=>{const t=k*.85;ec.forEach((o,i)=>{o.position.set(y0[i].x+o.u[0]*t,y0[i].y+o.u[1]*t-10*t*t,y0[i].z+o.u[2]*t);o.rotation.set(t*7+i,t*5,i)})},api);await ch;ec.forEach(o=>S.remove(o));m.visible=true}
   else if(n.pont&&tout)await libre(new T.Vector3(1,0,0),.7,new T.Vector3());
   else if(tout)await libre(AXE[d],w,vitesse(pv,AXE[d],w));
   else{// à moitié dans le vide : il bascule autour du bord de la dalle qui le porte, puis glisse et tombe
    const vd=n.vides[0],ap=cases(n).find(c=>c!==vd&&(c[0]!==vd[0]||c[1]!==vd[1])),dx=vd[0]-ap[0],dy=vd[1]-ap[1],ax=dx>0?AXE[1]:dx<0?AXE[3]:dy>0?AXE[2]:AXE[0],pp=new T.Vector3(dx?Math.max(vd[0],ap[0]):0,0,dy?Math.max(vd[1],ap[1]):0),p0=pave.position.clone(),q0=pave.quaternion.clone();let a=0,v=.5,t=0;
    await anime(620,k=>{const u=k*.62,dt=u-t;t=u;const m=8;for(let i=0;i<m;i++){v+=11*Math.sin(a+.12)*dt/m;a=Math.min(1.25,a+v*dt/m)}tourne(p0,q0,pp,ax,a);rendu()},api);await libre(ax,v,vitesse(pp,ax,v))}
   api.dit(n.etat==='casse'?'La dalle a cassé. On repart du début.':'Tombé. On repart du début.');s=REGLES.bloc.depart(L);hist=[];etatPonts(0,true);pose();const y=pave.position.y;await anime(420,k=>{const b=k<.7?Math.pow(k/.7,2):1-Math.sin((k-.7)/.3*Math.PI)*.05;pave.position.y=y+(1-b)*7;rendu()},api);pose();rendu()}
  async function coup(d){if(occ){if(!auto)file=d;return}occ=true;const n=bouge(L,s,d),pv=pivot(s,d),p0=pave.position.clone(),q0=pave.quaternion.clone(),D=n.etat==='tombe'&&!n.pont?230:185;
   await anime(D,k=>{const u=n.etat==='tombe'&&!n.pont?k*k*.6+k*.4:k<.5?2*k*k:1-2*(1-k)*(1-k);tourne(p0,q0,pv,AXE[d],u*Math.PI/2);rendu()},api);
   if(n.p!==s.p){etatPonts(n.p);SON('pont')}
   if(n.etat==='ok'){SON('bloc',n.o===0);hist.push(s);s={x:n.x,y:n.y,o:n.o,p:n.p};// on garde l'orientation exacte des faces
    pave.position.copy(centre(s));api.coups(api.c+1);occ=false;if(!auto&&file!==null){const f=file;file=null;coup(f)}return}
   file=null;if(n.etat==='gagne'){SON('trou');api.coups(api.c+1);await anime(560,k=>{pave.position.y=.97-(k*.25+k*k*2.9);lu.intensity=2.2+k*9;rendu()},api);pave.visible=false;rendu();if(!auto)api.gagne(`${api.c} coups. Le minimum est ${N.s.length}.`+(chutes?` ${chutes} chute${chutes>1?'s':''}.`:''));return}
   api.coups(api.c+1);await tombe(n,d,pv,Math.PI/2/(D/1000)*1.6);occ=false}
  etatPonts(s.p,true);pose();taille();api.taille(taille);direction(toile,api,d=>coup(d));api.coups(api.c);
  // dérive lente des nuages, seulement quand rien d'autre ne bouge
  let boucle=0;const vie=t=>{if(!api.vif())return;boucle=requestAnimationFrame(vie);if(t%66<17&&!document.hidden&&!api.doux){nua.forEach((n,i)=>n.position.x+=Math.sin(t/4000+i)*.006);if(!occ){lu.intensity=2.2+Math.sin(t/500)*.7;rendu()}}};boucle=requestAnimationFrame(vie);
  return{coup,get libre(){return!occ},etat:()=>({s,h:hist.slice(-60)}),
   annuler(){if(occ||!hist.length)return;const p=s.p;s=hist.pop();if(p!==s.p)etatPonts(s.p);pose();rendu()},
   async solution(){auto=true;await attends(500);for(const c of N.s){while(occ&&api.vif()&&pave.visible)await attends(20);if(!api.vif())return;coup(+c);await attends(api.doux?60:N.s.length>40?210:300)}await attends(700)},
   detruit(){cancelAnimationFrame(boucle);S.traverse(o=>{o.geometry?.dispose?.()});R.dispose();R.forceContextLoss?.();R.domElement.remove()}}}};
}
