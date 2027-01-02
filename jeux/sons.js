/* les petits bruits : tous fabriqués ici, sans fichier audio. SON('nom', valeur) en joue un */
{
const lit=()=>{try{return JSON.parse(localStorage.grocervoOptions||'{}').son!==false}catch(e){return true}};
let actif=lit(),ctx=null,sortie=null,bruit=null;const der={};
const GAM=[0,2,4,7,9],hz=m=>440*Math.pow(2,(m-69)/12),penta=(i,b=60)=>hz(b+GAM[((i%5)+5)%5]+12*Math.floor(i/5));
// la même palette pour un rendu en direct et pour les tests
function atelier(c,out,t0){const nz=bruit&&bruit.sampleRate===c.sampleRate?bruit:bruit=(()=>{const b=c.createBuffer(1,c.sampleRate,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b})();
 const env=(t,d,v,a)=>{const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(a+.01,d));g.connect(out);return g};
 return{n(f,o={}){const{t=0,d=.14,v=.25,type='sine',to=0,a=.004}=o,T=t0+t,s=c.createOscillator();s.type=type;s.frequency.setValueAtTime(f,T);if(to)s.frequency.exponentialRampToValueAtTime(to,T+d);s.connect(env(T,d,v,a));s.start(T);s.stop(T+d+.03)},
  b(f,o={}){const{t=0,d=.1,v=.2,q=1,to=0,type='bandpass',a=.003}=o,T=t0+t,s=c.createBufferSource(),w=c.createBiquadFilter();s.buffer=nz;s.loop=true;w.type=type;w.Q.value=q;w.frequency.setValueAtTime(f,T);if(to)w.frequency.exponentialRampToValueAtTime(to,T+d);s.connect(w);w.connect(env(T,d,v,a));s.start(T,Math.random()*.8);s.stop(T+d+.03)}}}
const cloche=(A,f,t=0,v=.16,d=.5)=>{A.n(f,{t,d,v});A.n(f*2.01,{t,d:d*.6,v:v*.35});A.n(f*3.02,{t,d:d*.3,v:v*.15})};
const B={
 // partout
 bouton:A=>A.n(520,{d:.06,v:.12,to:700,type:'triangle'}),
 non:A=>{A.n(190,{d:.11,v:.2,type:'triangle',to:150});A.n(165,{t:.11,d:.16,v:.2,type:'triangle',to:120})},
 retour:A=>{A.b(1400,{d:.14,v:.13,to:500,q:1.5});A.n(480,{d:.12,v:.1,to:280,type:'triangle'})},
 gagne:(A,e=3)=>{const m=[[0,4,7],[0,4,7,12],[0,4,7,12,16,19]][e-1]||[0,4,7];m.forEach((k,i)=>cloche(A,hz(67+k),i*.095,.15,.55));if(e===3)[24,28,31].forEach((k,i)=>A.n(hz(67+k),{t:.62+i*.05,d:.35,v:.05}))},
 etoile:(A,i=0)=>cloche(A,hz(76+[0,4,7][i%3]),0,.15,.4),
 perdu:A=>[64,60,57].forEach((m,i)=>A.n(hz(m),{t:i*.16,d:.3,v:.17,type:'triangle',to:hz(m)*.96})),
 // bloc : pierre qui bascule, chute, dalle, trou
 bloc:(A,debout=0)=>{A.n(debout?120:165,{d:.15,v:.5,to:debout?52:80});A.b(debout?520:800,{d:.07,v:.3,q:.8});A.b(2600,{d:.025,v:.1})},
 chute:A=>{A.n(760,{d:.75,v:.16,to:95,type:'triangle'});A.n(75,{t:.78,d:.2,v:.4,to:42});A.b(300,{t:.78,d:.14,v:.2})},
 casse:A=>{for(let i=0;i<6;i++)A.b(1500+i*420,{t:i*.032,d:.07,v:.2,q:3});A.n(140,{d:.2,v:.3,to:60})},
 pont:A=>{A.b(900,{d:.05,v:.22,q:4});A.b(600,{t:.09,d:.07,v:.25,q:4});A.n(210,{t:.09,d:.1,v:.16,type:'triangle'})},
 trou:A=>{A.n(300,{d:.42,v:.2,to:1100});A.b(700,{d:.42,v:.1,to:3200,a:.12})},
 // brochettes
 coupe:A=>{A.b(2400,{d:.035,v:.3,q:1.2});A.n(230,{d:.06,v:.25,to:150,type:'triangle'})},
 prend:A=>A.n(330,{d:.09,v:.2,to:560,type:'triangle'}),
 pique:(A,n=1)=>{for(let i=0;i<Math.min(n,4);i++){const t=.3+i*.07;A.n(420-i*25,{t,d:.08,v:.22,to:210});A.b(5200,{t:t+.02,d:.34,v:.055,q:.6,a:.03})}},
 grille:A=>{A.b(5600,{t:.05,d:.85,v:.12,q:.5,a:.06});for(let i=0;i<7;i++)A.b(3200+i%3*900,{t:.1+i*.09+Math.random()*.03,d:.02,v:.16,q:5});[0,4,7].forEach((k,i)=>cloche(A,hz(72+k),.08+i*.08,.12,.4))},
 cloche:A=>cloche(A,1320,.2,.12,.6),
 // pièces
 tourne:A=>{A.b(1900,{d:.07,v:.15,to:3000,q:2});A.n(380,{d:.06,v:.12,to:520,type:'triangle'})},
 bois:A=>{A.n(240,{d:.08,v:.35,to:130,type:'triangle'});A.b(1100,{d:.04,v:.28,q:2.5})},
 // peinture
 glisse:(A,n=4)=>{const d=Math.min(.45,.1+n*.032);A.b(500,{d,v:.2,to:1500,q:1.6,a:.02});A.n(200,{d,v:.07,to:340})},
 plouf:A=>{A.n(210,{d:.1,v:.28,to:430});A.n(480,{t:.06,d:.06,v:.1,to:720})},
 portail:A=>{A.n(300,{d:.24,v:.13,to:1300});A.n(1300,{t:.1,d:.24,v:.1,to:420})},
 // mots
 lettre:A=>{A.b(2300,{d:.03,v:.2,q:1.5});A.n(300,{d:.035,v:.13,type:'triangle'})},
 efface:A=>{A.b(1300,{d:.04,v:.18,q:1.5});A.n(210,{d:.04,v:.12,type:'triangle'})},
 revele:(A,c)=>{for(const[v,t]of c)v===2?cloche(A,hz(79),t,.12,.3):v===1?A.n(hz(72),{t,d:.13,v:.13,type:'triangle'}):A.n(hz(55),{t,d:.08,v:.13,type:'triangle'})},
 // crayon, reines, soleil et lune
 croix:A=>{A.b(3400,{d:.045,v:.13,q:1.2});A.b(2700,{t:.055,d:.045,v:.11,q:1.2})},
 reine:A=>{cloche(A,hz(76),0,.13,.35);cloche(A,hz(83),.07,.1,.4)},
 soleil:A=>A.n(hz(76),{d:.16,v:.17,to:hz(79),type:'triangle'}),
 lune:A=>A.n(hz(64),{d:.2,v:.2,to:hz(60)}),
 // fil : la note monte avec la longueur
 fil:(A,i=1)=>A.n(penta(i%15,60),{d:.1,v:.13,type:'triangle'}),
 nombre:(A,i=1)=>cloche(A,penta(i%12,67),0,.14,.4),
 recule:A=>A.n(330,{d:.07,v:.12,to:250,type:'triangle'}),
 // parcelles
 etire:(A,a=1)=>A.n(220+Math.min(a,24)*26,{d:.045,v:.1,type:'triangle'}),
 plante:A=>{A.b(700,{d:.09,v:.3,q:1});A.n(170,{d:.1,v:.3,to:100});A.n(520,{t:.05,d:.08,v:.1,to:760})},
 // code, menteurs
 bille:A=>{A.n(1500,{d:.05,v:.13,to:1150});A.n(820,{t:.03,d:.06,v:.11})},
 vrai:A=>A.n(hz(74),{d:.12,v:.16,to:hz(78),type:'triangle'}),
 ment:A=>A.n(hz(59),{d:.16,v:.2,to:hz(54),type:'triangle'}),
 // parking
 roule:(A,n=1)=>{const d=.14+Math.min(n,4)*.045;A.n(85,{d,v:.2,to:125,type:'sawtooth',a:.02});A.b(420,{d,v:.15,to:700,a:.02});A.n(110,{t:d,d:.06,v:.25,to:70})},
 sortie:A=>{A.n(440,{d:.11,v:.1,type:'square'});A.n(554,{d:.11,v:.08,type:'square'});A.n(440,{t:.16,d:.2,v:.1,type:'square'});A.n(554,{t:.16,d:.2,v:.08,type:'square'});A.n(80,{t:.1,d:.7,v:.22,to:240,type:'sawtooth',a:.05})},
 // murdoku
 suspect:A=>{A.n(hz(69),{d:.07,v:.14,type:'triangle'});A.n(hz(74),{t:.05,d:.1,v:.13,type:'triangle'})},
 pose:A=>{A.n(260,{d:.09,v:.3,to:150});A.b(1500,{d:.03,v:.16,q:2})},
 mystere:A=>[57,60,63,69].forEach((m,i)=>A.n(hz(m),{t:i*.13,d:.4,v:.13,type:'triangle'})),
 barreaux:A=>{for(const f of[310,523,787,1180])A.n(f,{d:.55,v:.1,type:'triangle'});A.b(2400,{d:.1,v:.28,q:1});A.n(70,{d:.2,v:.4,to:45})},
 // cuisine
 gresil:A=>{A.b(5200,{d:.5,v:.12,q:.5,a:.01});A.b(3000,{d:.06,v:.2,q:1})},
 pret:A=>{A.n(1568,{d:.14,v:.12});A.n(2093,{t:.09,d:.24,v:.12})},
 brule:A=>{A.b(1800,{d:.5,v:.13,to:500,q:.7});A.n(330,{d:.13,v:.13,type:'square',to:300});A.n(330,{t:.18,d:.16,v:.13,type:'square',to:280})},
 ajoute:A=>{A.n(300,{d:.07,v:.25,to:200});A.b(1700,{d:.03,v:.16,q:2})},
 jette:A=>{A.b(900,{d:.12,v:.22,to:300});A.n(150,{t:.06,d:.12,v:.25,to:80})},
 client:A=>{cloche(A,1175,0,.08,.3);cloche(A,1480,.1,.07,.35)},
 piece:A=>{A.n(988,{d:.07,v:.12,type:'triangle'});A.n(1319,{t:.065,d:.26,v:.13,type:'triangle'})},
 merci:(A,n=0)=>[0,4,7,12].slice(0,2+Math.min(n,2)).forEach((k,i)=>cloche(A,hz(74+k+n*2),.1+i*.07,.1,.35)),
 parti:A=>{A.n(392,{d:.16,v:.16,type:'triangle',to:370});A.n(294,{t:.16,d:.3,v:.16,type:'triangle',to:262})},
 // ORAPA
 signal:A=>{A.n(900,{d:.16,v:.15,to:1700});A.n(1700,{t:.2,d:.4,v:.1,to:1650});A.n(1700,{t:.42,d:.35,v:.04})},
 gemme:A=>{A.n(1250,{d:.08,v:.13,to:1600});cloche(A,2100,.03,.06,.25)}};
// le téléphone n'autorise le son qu'après un premier geste ; le mode « ambient » ne coupe pas la musique en cours
function reveille(){if(!actif)return;if(!ctx){const K=self.AudioContext||self.webkitAudioContext;if(!K)return;try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}ctx=new K();const g=ctx.createGain(),k=ctx.createDynamicsCompressor();g.gain.value=.8;k.threshold.value=-14;k.ratio.value=5;g.connect(k);k.connect(ctx.destination);sortie=g}if(ctx.state!=='running')ctx.resume?.().catch?.(()=>{})}
for(const e of['pointerdown','touchend','click','keydown'])addEventListener(e,reveille,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(ctx&&document.hidden)ctx.suspend?.().catch?.(()=>{})});
self.SON=(nom,x)=>{if(!actif||document.hidden||!B[nom])return;const m=performance.now();if(m-(der[nom]||-99)<28)return;der[nom]=m;reveille();if(!ctx)return;SON.joues++;const va=()=>{try{B[nom](atelier(ctx,sortie,ctx.currentTime+.005),x)}catch(e){}};if(ctx.state==='running')va();else ctx.resume?.().then(()=>{if(performance.now()-m<400)va()}).catch(()=>{})};
SON.joues=0;SON.noms=Object.keys(B);SON.rendu=(c,nom,x)=>B[nom](atelier(c,c.destination,.01),x);
Object.defineProperty(SON,'actif',{get:()=>actif,set(v){actif=!!v;try{const o=JSON.parse(localStorage.grocervoOptions||'{}');o.son=actif;localStorage.grocervoOptions=JSON.stringify(o)}catch(e){}if(!actif&&ctx)ctx.suspend?.().catch?.(()=>{})}});
}
