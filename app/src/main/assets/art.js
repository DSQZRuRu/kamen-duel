// Dessin des personnages : tout est trace en direct, aucune image.
'use strict';
let c=null;const W=1080;let H=2340;
const TAU=Math.PI*2, sin=Math.sin, cos=Math.cos;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t;
const eo=t=>1-Math.pow(1-cl(t),3), ei=t=>Math.pow(cl(t),3), eio=t=>{t=cl(t);return t*t*(3-2*t)};
const rnd=s=>{const x=sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let IMP=0; // 0 normal, 1 noir sur blanc, 2 blanc sur noir
const col=x=>IMP===1?'#000':IMP===2?'#fff':x;
function poly(p,f){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=f;c.fill()}
function smooth(p,f,close=true){c.beginPath();const n=p.length;const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  let s=m(p[n-1],p[0]);c.moveTo(s[0],s[1]);for(let i=0;i<n;i++){const e=m(p[i],p[(i+1)%n]);c.quadraticCurveTo(p[i][0],p[i][1],e[0],e[1])}c.closePath();c.fillStyle=f;c.fill()}
function limb(a,b,ra,rb,f){const d=Math.atan2(b[1]-a[1],b[0]-a[0]),n=[-sin(d),cos(d)];
  c.fillStyle=f;c.beginPath();c.arc(a[0],a[1],ra,d+Math.PI/2,d-Math.PI/2);c.arc(b[0],b[1],rb,d-Math.PI/2,d+Math.PI/2);c.closePath();c.fill()}
function ik(a,t,l1,l2,bend){let dx=t[0]-a[0],dy=t[1]-a[1],d=Math.hypot(dx,dy)||.01;const D=Math.min(d,(l1+l2)*.995);
  const e=[a[0]+dx/d*D,a[1]+dy/d*D],A=Math.acos(cl((l1*l1+D*D-l2*l2)/(2*l1*D),-1,1)),g=Math.atan2(dy,dx)+A*bend;
  return [[a[0]+cos(g)*l1,a[1]+sin(g)*l1],e]}
function keys(K,t){if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){const[a,p]=K[i-1],[b,q,e]=K[i];const k=(e||eio)((t-a)/(b-a)),o={};
  for(const n in p)o[n]=Array.isArray(p[n])?p[n].map((v,j)=>lerp(v,q[n][j],k)):lerp(p[n],q[n],k);return o}return K[K.length-1][1]}

/* ---------- HEROS ---------- */
function heroPts(p){const hip=[p.x,-p.h],sh=[hip[0]+sin(p.tor)*54,hip[1]-cos(p.tor)*54],hand=[sh[0]+p.hF[0],sh[1]+p.hF[1]];
  const [el,ha]=ik(sh,hand,31,31,1);return{hip,sh,el,ha,tip:[ha[0]+cos(p.sw)*105*(HC.len||1),ha[1]+sin(p.sw)*105*(HC.len||1)]}}
function ribbon(x,y,ang,len,w,t,ph,f,amp=1){const L=[],R=[];for(let i=0;i<=12;i++){const k=i/12,o=sin(t*9-k*6+ph)*15*k*amp+sin(t*5-k*3+ph)*8*k*amp,
  px=x+cos(ang)*len*k-sin(ang)*o,py=y+sin(ang)*len*k+cos(ang)*o,ww=w*(1-k*.45);L.push([px-sin(ang)*ww,py+cos(ang)*ww]);R.unshift([px+sin(ang)*ww,py-cos(ang)*ww])}
  poly(L.concat(R),f)}
function blade(ha,a,F){const u=[cos(a),sin(a)],v=[-u[1],u[0]],l=HC.len||1,w=HC.wid||1,b=HC.bend||0;limb([ha[0]-u[0]*17,ha[1]-u[1]*17],[ha[0]+u[0]*7,ha[1]+u[1]*7],2.6,2.6,F('#2a0d14'));
  limb([ha[0]+u[0]*8-v[0]*5*w,ha[1]+u[1]*8-v[1]*5*w],[ha[0]+u[0]*8+v[0]*5*w,ha[1]+u[1]*8+v[1]*5*w],1.8,1.8,F('#d6a546'));
  const q=(d,o)=>{const D=9+(d-9)*l,k=(d-9)/99,O=o*w-b*k*k;return[ha[0]+u[0]*D+v[0]*O,ha[1]+u[1]*D+v[1]*O]};
  poly([q(9,-2.2),q(35,-3.4),q(60,-4),q(80,-3.8),q(98,-3.2),q(108,-5.5),q(97,.8),q(80,.7),q(60,.6),q(35,1.4),q(9,2.2)],F(HC.blade))}
function heroBody(p,t,o,rim){const P=heroPts(p),{hip,sh,el,ha}=P,w=p.wind??1,F=x=>rim||col(x);
  const coat=F(HC.coat),coat2=F(HC.coat2),pant=F('#0f1020'),skin=F(HC.skin),red=F(HC.red),hair=F(HC.hair),hair2=F(HC.hair2);
  const fF=[p.x+p.fF[0],p.fF[1]],fB=[p.x+p.fB[0],p.fB[1]];
  const wa=Math.PI+ (p.wa??0);
  ribbon(sh[0]-3,sh[1]-3,wa+.22,105*w,6,t,1.3,F(HC.red2));
  // bras arriere
  const hb=[ha[0]-cos(p.sw)*11,ha[1]-sin(p.sw)*11];const[eb,h2]=ik([sh[0]-3,sh[1]+3],p.two>.5&&!HC.twin?hb:[sh[0]+p.hB[0],sh[1]+p.hB[1]],31,31,1);
  limb([sh[0]-3,sh[1]+3],eb,8,6.5,coat2);limb(eb,h2,7,5.5,coat2);limb(h2,h2,5,5,skin);if(HC.twin)blade(h2,p.sw+(p.sw>1.2?-.5:.55),F);
  // jambes
  const leg=(f,c1)=>{const[k,e]=ik(hip,[f[0],f[1]-6],47,47,-1);limb(hip,k,12.5,9,c1);limb(k,e,9.5,5.5,c1);poly([[e[0]-6,e[1]-4],[e[0]+5,e[1]-4],[e[0]+16,e[1]+6],[e[0]-7,e[1]+6]],F('#07070f'))};
  leg(fB,F('#0a0b17'));
  // pans du manteau
  const s=(k)=>sin(t*8+k)*7*w;
  smooth([[hip[0]-10,hip[1]-14],[hip[0]+11,hip[1]-12],[hip[0]+10,hip[1]+22],[hip[0]-16*w,hip[1]+54+s(1)],[hip[0]-52*w,hip[1]+56+s(2)],[hip[0]-34*w,hip[1]+38+s(2.6)],[hip[0]-66*w,hip[1]+34+s(3)],[hip[0]-26,hip[1]+6]],coat2);
  leg(fF,pant);
  poly([[hip[0]-3,hip[1]-10],[hip[0]+12,hip[1]-10],[hip[0]+17,hip[1]+30+s(4)*.4],[hip[0]+4,hip[1]+36],[hip[0]-10,hip[1]+28]],coat);
  // torse
  const n=[cos(p.tor),sin(p.tor)];
  smooth([[sh[0]-n[0]*17,sh[1]-n[1]*17-2],[sh[0]+n[0]*15,sh[1]+n[1]*15],[sh[0]+n[0]*17,sh[1]+n[1]*17+20],[hip[0]+n[0]*12,hip[1]-8],[hip[0]+n[0]*12,hip[1]+5],[hip[0]-n[0]*12,hip[1]+5],[hip[0]-n[0]*12,hip[1]-14]],coat);
  limb([hip[0]-n[0]*10,hip[1]-9],[hip[0]+n[0]*10,hip[1]-9],3.4,3.4,red);
  // tete
  const ha0=p.tor*.45+p.head,hx=sh[0]+sin(p.tor)*8+sin(ha0)*17,hy=sh[1]-8-cos(ha0)*17;
  limb([sh[0]+1,sh[1]],[hx-1,hy+6],6,6,skin);
  c.save();c.translate(hx,hy);c.rotate(ha0);
  poly([[-9,-9],[9,-11],[12.5,-2],[14.5,2],[12.5,4.5],[11.5,10],[6,15],[-3,12],[-9,6]],skin);
  if(!rim&&!IMP){poly([[-9,-3],[-1,-1],[-1,9],[4,14],[-3,12],[-9,6]],'#b98a86');poly([[5,-1.5],[12.5,-1],[11.5,1.2],[6,1]],'#fff');poly([[9,-1.4],[11.6,-1.2],[11,1.1],[9,1]],'#d1121f');c.strokeStyle=HC.coat2;c.lineWidth=1.7;c.beginPath();c.moveTo(4,-3.6);c.lineTo(13,-1.8);c.stroke()}
  const hw=sin(t*10)*2.4;
  poly([[10,-17],[13,-7],[15.5,2+hw*.4],[9,-4],[6,3],[3,-4],[-2,6],[-5,-1],[-8,12],[-13,4],[-25*1,9+hw],[-19,-1],[-32,-3+hw],[-20,-9],[-29,-17+hw],[-15,-17],[-18,-28+hw],[-6,-22],[0,-31],[3,-22],[12,-25]],hair);
  if(!rim&&!IMP)poly([[-8,12],[-13,4],[-25,9+hw],[-19,-1],[-32,-3+hw],[-20,-8],[-12,-5],[-8,0]],hair2);
  if(!rim&&HC.msk>=0){const o=MV;MV=mskOf(HC.msk);maskSide(.35,0);MV=o}
  c.restore();
  // echarpe
  ribbon(sh[0]-2,sh[1]-6,wa,135*w,8,t,0,red);
  smooth([[sh[0]-13,sh[1]-10],[sh[0]+2,sh[1]-14],[sh[0]+15,sh[1]-8],[sh[0]+14,sh[1]+4],[sh[0],sh[1]+8],[sh[0]-14,sh[1]+3]],red);
  // sabre
  blade(ha,p.sw,F);
  // bras avant
  limb(sh,el,9,7,coat);limb(el,ha,7.6,6,coat);limb(ha,ha,5.4,5.4,skin);
}
const SKINS=[['Origine',0,{}],['Corbeau',150,{red:'#2c2a3a',red2:'#17151f',coat:'#15141d',coat2:'#0c0b12',rim:'#b9a4ff'}],['Jade',250,{red:'#19a875',red2:'#0d6a4a',coat:'#12322c',coat2:'#0a1f1c',rim:'#7dffcf',blade:'#d8fff0'}],
 ['Sakura',350,{red:'#ff8fb8',red2:'#c4527f',coat:'#f1e3ea',coat2:'#bda3b2',hair:'#3a2230',hair2:'#22121b',rim:'#ffd0e2'}],['Empereur',500,{red:'#f0b530',red2:'#a8741a',coat:'#3a1020',coat2:'#23080f',hair:'#1a1420',hair2:'#0e0a12',blade:'#fff0b8'}],
 ['Spectre',700,{red:'#8fe0ff',red2:'#4b93c8',coat:'#dfeaf6',coat2:'#9fb4cc',hair:'#ffffff',hair2:'#b8d8f0',skin:'#d5e4ee',rim:'#8fe0ff',blade:'#9ff0ff'}],['Oni',1000,{red:'#ffcf5a',red2:'#c08a20',coat:'#7a0f1c',coat2:'#4a0812',hair:'#120a10',hair2:'#060306',skin:'#d8483f',blade:'#ff5a4a'}],
 /* tenues du Voyage : elles se gagnent, elles ne s'achetent pas */
 ['Voyageur',0,{red:'#3f8fd8',red2:'#24588c',coat:'#5a4230',coat2:'#38281c',rim:'#ffc98a',blade:'#e8f4ff'}],['Artisan',0,{red:'#ff7a2a',red2:'#b04a10',coat:'#2a2622',coat2:'#171412',hair:'#5a2a18',hair2:'#38180c',rim:'#ffae6a',blade:'#ffb46a'}],['Veilleur de nuit',0,{red:'#8a5aff',red2:'#5530b0',coat:'#101830',coat2:'#090e1e',rim:'#c6a8ff',blade:'#d0b4ff'}],['Neige',0,{red:'#e3202f',red2:'#9a1420',coat:'#f4f6fa',coat2:'#c2cbd8',hair:'#e8edf4',hair2:'#b4bfce',rim:'#ffffff',blade:'#ffffff'}]];
function hero(p,t,dir=1){c.save();c.scale(dir,1);if(!IMP){c.save();c.translate(2.6*dir,-2);heroBody(p,t,0,HC.rim);c.restore()}heroBody(p,t,0,null);c.restore()}

/* ---------- MONSTRE ---------- */
const MASKS=[
 {base:'#f3ece0',sh:'#c3b3b0',mark:'#8f1624',eye:'#ff3040',rim:'#c02a3a',mouth:1},
 {base:'#dfe9f2',sh:'#9fb2c8',mark:'#2b6fd0',eye:'#58b6ff',rim:'#2f6fc0',mouth:-1,tears:1,acc:'hair'},
 {base:'#f6d58a',sh:'#c79644',mark:'#7a2bb0',eye:'#c65bff',rim:'#8d3fd0',mouth:1.5,cheeks:1,acc:'fou'},
 {base:'#f0e4ec',sh:'#b99fb4',mark:'#a3123f',eye:'#ff5a9a',rim:'#c03a78',mouth:-.8,veil:1,body:'#120612',sc:1.07,acc:'robe'},
 {base:'#d8d2c4',sh:'#a19a8c',mark:'#12806a',eye:'#3dffc8',rim:'#1c9c80',mouth:.5,blind:1,acc:'canne'},
 {base:'#fbf6f0',sh:'#cdb9b4',mark:'#e0452c',eye:'#ffb347',rim:'#ff9a5a',mouth:.75,fox:1,body:'#140a14',sc:.98},
 {base:'#474166',sh:'#2b2742',mark:'#8fd0ff',eye:'#b8e6ff',rim:'#6a8cff',mouth:.9,blind:1,cheeks:1,body:'#0a0a1a',sc:.94,acc:'kasa'},
 {base:'#d6323c',sh:'#8e1626',mark:'#ffcf5a',eye:'#ffe07a',rim:'#e0982c',mouth:1.2,horns:1,sc:1.1,acc:'roi'},
 {base:'#f7f3ff',sh:'#b9b0d6',mark:'#e3202f',eye:'#ff3040',rim:'#ff4058',mouth:1.1},
 // nuit 2 : l'atelier
 {base:'#a9743f',sh:'#6f4522',mark:'#4a2a12',eye:'#ffb14a',rim:'#c98a3a',mouth:.8,wood:1,body:'#120b08',sc:1.08,acc:'hache'},
 {base:'#ece6f4',sh:'#a79cc0',mark:'#b3124a',eye:'#ff4f8a',rim:'#c04a8a',mouth:-.7,eyes:1,stitch:1,body:'#0e0714',acc:'fils'},
 {base:'#6a6f7c',sh:'#3c404c',mark:'#23262e',eye:'#ff7a1e',rim:'#e0641c',mouth:1.1,blind:1,rivet:1,body:'#0c0a0c',sc:1.14,acc:'marteau'},
 {base:'#f2e2b8',sh:'#c4a765',mark:'#1f8a8a',eye:'#4ff0e0',rim:'#2aa8a0',mouth:1.2,half:'#25606a',acc:'faux',body:'#07100f'},
 {base:'#fbfaf4',sh:'#c9c6ba',mark:'#14121a',eye:'#e3202f',rim:'#b8b4c8',mouth:-.75,ink:1,body:'#08070c',acc:'pinceau',sc:1.02},
 {base:'#9fb0a4',sh:'#64766c',mark:'#233a34',eye:'#c8ffd8',rim:'#6fb09a',mouth:-1,blind:1,body:'#060d0c',sc:1.04,acc:'rame'},
 {base:'#ead2a0',sh:'#b08a4c',mark:'#7a1020',eye:'#ffd24a',rim:'#e0a83c',mouth:1.3,facet:1,body:'#140a08',sc:1.12,acc:'ciseau'},
 // nuit 3 : le village
 {base:'#8f8a92',sh:'#5a5560',mark:'#ff6a2a',eye:'#ffb04a',rim:'#ff7a3a',mouth:.7,one:1,ash:1,body:'#0b0708',acc:'lanterne'},
 {base:'#d9cfd0',sh:'#9a8a90',mark:'#5a1020',eye:'#ff6a5a',rim:'#d0586a',mouth:1.5,script:1,ash:1,body:'#120609',acc:'rouleaux',sc:1.04},
 {base:'#eef0fa',sh:'#a4aacd',mark:'#e3202f',eye:'#ff5a4a',rim:'#ff5a3a',mouth:-.9,scar:1,ash:1,body:'#0a0c18',acc:'frere',sc:.96},
 {base:'#c8b79a',sh:'#8a7558',mark:'#3a2418',eye:'#ffe0a0',rim:'#d8a868',mouth:-.8,beard:1,ash:1,body:'#0d0908',acc:'maitre',sc:1.06},
 {base:'#17131c',sh:'#08060c',mark:'#ff2a3c',eye:'#ffffff',rim:'#ff2a3c',mouth:1.6,horns:1,ash:1,body:'#050308',acc:'halo',sc:1.16},
 // nuit 4 : la montagne
 {base:'#ece7da',sh:'#aea594',mark:'#35699c',eye:'#6fd0ff',rim:'#9fd4f6',mouth:.6,blind:1,body:'#131a26',body2:'#1d2737',acc:'pelerin',sc:1.02},
 {base:'#c08e3c',sh:'#7d5618',mark:'#3a2408',eye:'#ffe48a',rim:'#f0c25a',mouth:1.4,rivet:1,blind:1,body:'#17110a',body2:'#261b0e',acc:'cloche',sc:1.12},
 {base:'#f6f2fa',sh:'#bcb2cc',mark:'#6a2a9a',eye:'#ff7ad8',rim:'#d08af0',mouth:1.1,half:'#2a2036',body:'#120c1a',body2:'#20162c',acc:'jumeaux',sc:1.02},
 {base:'#dbe6dc',sh:'#8ea394',mark:'#245a3a',eye:'#7dffa4',rim:'#7adca0',mouth:-.6,scar:1,body:'#0c1611',body2:'#16251c',acc:'arc'},
 {base:'#f8fbff',sh:'#b6c8e0',mark:'#6aa4e0',eye:'#4aa8ff',rim:'#5f8fd0',mouth:.45,tears:1,body:'#e4edf8',body2:'#b9cae2',acc:'neige'},
 {base:'#fbf6e8',sh:'#c9b88e',mark:'#b8791e',eye:'#ffc02a',rim:'#ffdf8a',mouth:-.5,horns:1,eyes:1,body:'#1c1526',body2:'#33264a',acc:'juge',sc:1.18}];
let MV=MASKS[0];
/* version doree d'un masque : i + 100 */
const GOLD={},mskOf=i=>i<100?MASKS[i]:GOLD[i]||(GOLD[i]={...MASKS[i-100],base:'#f2c64e',sh:'#a06a14',mark:'#6a2408',eye:'#fff6c8',rim:'#ffe08a',half:MASKS[i-100].half&&'#c98a1e'});
const HERO={coat:'#20233f',coat2:'#14162b',red:'#e3202f',red2:'#a01221',hair:'#eef0fa',hair2:'#a9afd0',skin:'#f0c9b4',rim:'#ff6a4a',blade:'#f7f9ff'};
const DOUBLE={coat:'#4a0f1c',coat2:'#2c0812',red:'#f2f2ff',red2:'#a8a8c8',hair:'#17131f',hair2:'#3a2f48',skin:'#e9dccf',rim:'#ff4058',blade:'#ffd9dd'};
let HC=HERO;
const CRACK=[[-30,-72],[-16,-44],[-22,-26],[-2,-6],[-8,14],[12,34],[6,52],[22,78]];
function mask(g=0,crack=0){const V=MV,k=IMP?(IMP===1?'#fff':'#000'):'#0b0710';
  if(V.horns)for(const s of[-1,1]){poly([[s*22,-62],[s*44,-48],[s*74,-96],[s*62,-132],[s*52,-92]],IMP?col(0):'#f3e3bd')}
  if(V.fox)for(const s of[-1,1]){poly([[s*12,-60],[s*30,-128],[s*56,-40]],col(V.base));poly([[s*22,-66],[s*31,-108],[s*46,-52]],IMP?k:V.mark)}
  smooth([[-44,-58],[0,-76],[44,-58],[52,-8],[42,40],[20,76],[0,84],[-20,76],[-42,40],[-52,-8]],col(V.base));
  if(!IMP)smooth([[-44,-58],[-20,-70],[-34,-10],[-26,44],[-6,82],[-20,76],[-42,40],[-52,-8]],V.sh);
  if(!IMP){c.lineCap='round';c.save();c.beginPath();c.moveTo(-44,-58);c.quadraticCurveTo(0,-90,44,-58);c.quadraticCurveTo(58,-8,42,40);c.quadraticCurveTo(20,88,0,84);c.quadraticCurveTo(-20,88,-42,40);c.quadraticCurveTo(-58,-8,-44,-58);c.clip();
    if(V.half){c.fillStyle=V.half;c.fillRect(0,-90,60,180)}
    if(V.wood){c.strokeStyle=V.mark;c.lineWidth=2.6;c.globalAlpha=.6;c.beginPath();for(let i=0;i<7;i++){c.moveTo(-46+i*15,-80);c.bezierCurveTo(-60+i*17,-30,-34+i*13,20,-46+i*15,90)}c.stroke();for(const r of[5,10,16]){c.beginPath();c.ellipse(0,-50,r*.7,r,0,0,TAU);c.stroke()}c.globalAlpha=1}
    if(V.facet){c.strokeStyle='rgba(90,50,14,.55)';c.lineWidth=3;c.beginPath();for(const q of[[-50,-20,-10,-60],[50,-20,10,-60],[-44,40,-12,4],[44,40,12,4],[-20,78,0,48],[20,78,0,48],[-10,-60,10,-60],[-12,4,12,4]]){c.moveTo(q[0],q[1]);c.lineTo(q[2],q[3])}c.stroke()}
    if(V.ink){c.fillStyle=V.mark;for(const q of[[-30,-60,20,64],[4,-72,15,44],[30,-62,22,86]]){c.beginPath();c.arc(q[0],q[1],q[2],0,TAU);c.fill();limb([q[0]-3,q[1]],[q[0]-3,q[1]+q[3]],6,4,V.mark)}}
    if(V.script){c.strokeStyle=V.mark;c.lineWidth=3;c.globalAlpha=.6;for(let i=-3;i<4;i++){c.setLineDash([7+i%2*4,5]);c.beginPath();c.moveTo(i*13,-74);c.lineTo(i*13,-34);c.stroke()}c.setLineDash([]);c.globalAlpha=1}
    if(V.ash){c.strokeStyle=V.acc==='halo'?'#ff2a3c':'#ff7a2a';c.lineWidth=2.4;c.beginPath();for(const q of[[-52,-30,-36,-38,-30,-52],[50,16,38,24,40,44],[-40,46,-26,52,-24,70],[30,-74,26,-56,36,-44]]){c.moveTo(q[0],q[1]);c.lineTo(q[2],q[3]);c.lineTo(q[4],q[5])}c.stroke()}
    c.restore();if(V.rivet)for(const q of[[-34,-48],[34,-48],[-42,4],[42,4],[-28,52],[28,52]])limb(q,q,4.5,4.5,'#b9bec9');if(V.scar){c.strokeStyle='#7a1020';c.lineWidth=5;c.beginPath();c.moveTo(14,-46);c.lineTo(36,22);c.stroke()}}
  for(const s of[-1,1]){
    if(V.one){if(s>0){smooth([[-34,-16],[0,-42],[34,-16],[0,8]],k);if(!IMP){c.globalAlpha=.35;limb([0,-17],[0,-17],17,17,V.eye);c.globalAlpha=1;limb([0,-17],[0,-17],8,8,V.eye)}}}
    else if(V.blind){poly([[s*8,-18],[s*44,-24],[s*46,-12],[s*10,-10]],k);if(!IMP)poly([[s*14,-16],[s*40,-19],[s*40,-16],[s*14,-13.5]],V.eye)}
    else{smooth([[s*10,-14],[s*20,-32],[s*38,-30],[s*42,-10],[s*28,2],[s*14,-2]],k);if(!IMP){c.globalAlpha=.3;limb([s*26,-14],[s*26,-14],10,10,V.eye);c.globalAlpha=1;limb([s*26,-14],[s*26,-14],4.4,4.4,V.eye)}}
    if(!IMP){if(V.eyes)for(const q of[[14,-46],[34,-42],[46,-2]])limb([s*q[0],q[1]],[s*q[0],q[1]],5.5,5.5,'#0b0710'),limb([s*q[0],q[1]],[s*q[0],q[1]],2.6,2.6,V.eye);if(V.tears)poly([[s*22,4],[s*31,4],[s*30,46],[s*26,54],[s*22,46]],V.mark);
      if(V.cheeks){c.globalAlpha=.85;limb([s*36,14],[s*36,14],7,7,V.mark);c.globalAlpha=1}}}
  c.save();if(V.mouth<0){c.translate(0,92);c.scale(1,-1)}
  const m=lerp(24,34,g)*Math.min(1.12,Math.max(.7,Math.abs(V.mouth))),y0=lerp(26,14,g);
  c.beginPath();c.moveTo(-m,y0);c.quadraticCurveTo(0,44,m,y0);c.quadraticCurveTo(m*.7,lerp(52,70,g),0,lerp(54,74,g));c.quadraticCurveTo(-m*.7,lerp(52,70,g),-m,y0);c.fillStyle=k;c.fill();
  c.save();c.clip();const T=IMP?col(0):'#efe3cf';for(let i=-5;i<=5;i++){const x=i*6.6,yt=35-i*i*.45,yb=lerp(54,73,g)-i*i*.75;poly([[x-3,yt-4],[x+3,yt-4],[x+2.3,yt+lerp(6,13,g)],[x-2.3,yt+lerp(6,13,g)]],T);poly([[x-2.3,yb-lerp(5,12,g)],[x+2.3,yb-lerp(5,12,g)],[x+3,yb+4],[x-3,yb+4]],T)}c.restore();c.restore();
  if(!IMP){c.strokeStyle=V.mark;c.lineWidth=4;c.beginPath();if(!V.tears&&!V.cheeks)for(const s of[-1,1]){c.moveTo(s*27,6);c.lineTo(s*24,20)}c.moveTo(0,-70);c.lineTo(0,-42);c.stroke()}
  if(V.stitch&&!IMP){c.lineWidth=3.4;c.beginPath();for(let i=-3;i<4;i++){c.moveTo(i*8-3,34);c.lineTo(i*8+3,66)}c.stroke()}
  if(V.beard)for(let i=-3;i<4;i++)poly([[i*9-7,64-Math.abs(i)*7],[i*9+7,64-Math.abs(i)*7],[i*5,150-Math.abs(i)*17]],IMP?col(0):i%2?'#d8d0c4':'#f2ece2');
  if(V.fox&&!IMP){c.lineWidth=4;c.beginPath();for(const s of[-1,1])for(const q of[8,18,28]){c.moveTo(s*32,q);c.lineTo(s*50,q-5+(q-18)*.4)}c.stroke();limb([0,14],[0,14],5,5,k)}
  if(V.veil&&!IMP){c.globalAlpha=.55;c.strokeStyle='#1a0616';c.lineWidth=1.6;c.beginPath();for(let i=-6;i<=6;i++){c.moveTo(i*8-20,-70);c.lineTo(i*8+18,2);c.moveTo(i*8+20,-70);c.lineTo(i*8-18,2)}c.save();c.beginPath();c.rect(-46,-62,92,60);c.clip();c.beginPath();for(let i=-7;i<=7;i++){c.moveTo(i*9-22,-64);c.lineTo(i*9+18,0);c.moveTo(i*9+22,-64);c.lineTo(i*9-18,0)}c.stroke();c.restore();c.globalAlpha=1}
  if(crack>0){c.strokeStyle=IMP?k:'#120008';c.lineWidth=3.2;c.beginPath();const n=cl(crack)*(CRACK.length-1);CRACK.forEach((q,i)=>{if(i<=n)i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.stroke()}
}
/* masque de trois quarts, pour une tete tournee vers la droite : la moitie proche s'etire, l'autre s'ecrase */
function maskSide(g,crack){limb([-2,-4],[-17,-6],1.5,1.2,IMP?'#000':'#7a1220');for(const[x,w,s]of[[0,200,.075],[-200,201,.262]]){c.save();c.translate(10.2,-.5);c.scale(s,.187);c.beginPath();c.rect(x,-200,w,420);c.clip();mask(g,crack);c.restore()}}
const FH=[0,0];/* bout de la main qui frappe, pour la trainee */
function monBody(p,t,rim){const F=x=>rim||col(x),B=F(MV.body||'#0a0812'),B2=F(MV.body2||'#161026');
  const hip=[p.x,-p.h],sh=[hip[0]+sin(p.tor)*112,hip[1]-cos(p.tor)*112];
  const leg=(f,q)=>{const[k,e]=ik(hip,[p.x+f[0],f[1]-5],76,76,-1);limb(hip,k,17,9,q);limb(k,e,10,5,q);for(const a of[-6,6,18])poly([[e[0]-3,e[1]-5],[e[0]+4,e[1]-5],[e[0]+a+8,e[1]+5],[e[0]+a-2,e[1]+5]],q)};
  const arm=(h,q,open)=>{const[k,e]=ik([sh[0],sh[1]+6],[sh[0]+h[0],sh[1]+h[1]],92,92,-1);limb([sh[0],sh[1]+6],k,13,7.5,q);limb(k,e,8.5,6,q);
    const a0=Math.atan2(e[1]-k[1],e[0]-k[0]);for(let i=0;i<5;i++){const a=a0+(i-2)*open*.32,j=[e[0]+cos(a)*20,e[1]+sin(a)*20],b=a+.35;limb(e,j,4.6,3.4,q);poly([[j[0]-sin(b)*3.4,j[1]+cos(b)*3.4],[j[0]+cos(b)*34,j[1]+sin(b)*34],[j[0]+sin(b)*3.4,j[1]-cos(b)*3.4]],rim||(IMP?col(0):'#cfc3c0'))}return[e,a0]},acc=MV.acc,pale=x=>rim||(IMP?col(0):x);
  if(MV.fox)for(let i=0;i<5;i++){const A=Math.PI*1.1+i*.2;ribbon(hip[0]-12,hip[1]-6,A,165,14,t*.45,i*1.3,B2,1.2);if(!rim&&!IMP)ribbon(hip[0]-12+cos(A)*100,hip[1]-6+sin(A)*100,A,62,9,t*.45,i*1.3,MV.rim,1)}
  if(acc==='fils'||acc==='ciseau')for(let i=0;i<4;i++){const s=i%2?1:-1,u=i>1?1:0,o=sin(t*3+i*1.7)*9,a=[sh[0]-8,sh[1]+14+u*26],b=[a[0]-62-u*22,a[1]-96+u*74+o],d=[b[0]+(s>0?118:-46),b[1]-64+u*20-o];if(acc==='ciseau'&&u)continue;limb(a,b,7,5,B2);limb(b,d,5,2.6,B2);if(acc==='fils')poly([[d[0]-3,d[1]],[d[0]+3,d[1]],[d[0]+(s>0?18:-12),d[1]+34]],pale('#d8cfe6'));else{const m=s>0?1:-1;smooth([[d[0]-15,d[1]-22],[d[0]+15,d[1]-22],[d[0]+14,d[1]+8],[d[0],d[1]+24],[d[0]-14,d[1]+8]],pale('#ead2a0'));if(!rim&&!IMP){limb([d[0]-6,d[1]-5],[d[0]-6,d[1]-5],3,3,'#140a08');limb([d[0]+6,d[1]-5],[d[0]+6,d[1]-5],3,3,'#140a08')}}}
  if(acc==='halo'){const h=[sh[0]+14,sh[1]-44];for(let i=0;i<9;i++){const a=i/9*TAU+t*.5,q=[h[0]+cos(a)*104,h[1]+sin(a)*104];c.save();c.translate(q[0],q[1]);c.rotate(a+1.57);smooth([[-13,-17],[13,-17],[12,8],[0,21],[-12,8]],pale(MASKS[i].base));if(!rim&&!IMP){limb([-5,-3],[-5,-3],3,3,'#0b0710');limb([5,-3],[5,-3],3,3,'#0b0710')}c.restore()}}
  if(acc==='juge'){const h=[sh[0]+16,sh[1]-46];c.strokeStyle=pale('#ffd76a');c.lineWidth=5;c.beginPath();c.arc(h[0],h[1],86,0,TAU);c.stroke();c.lineWidth=2.5;c.beginPath();c.arc(h[0],h[1],99,0,TAU);c.stroke();for(let i=0;i<12;i++){const a=i/12*TAU+t*.25;poly([[h[0]+cos(a-.07)*101,h[1]+sin(a-.07)*101],[h[0]+cos(a)*(i%3?118:136),h[1]+sin(a)*(i%3?118:136)],[h[0]+cos(a+.07)*101,h[1]+sin(a+.07)*101]],pale('#ffd76a'))}}
  if(acc==='cloche'){const x=sh[0]-46,y=sh[1]+20;limb([x-10,y-58],[sh[0]+6,sh[1]-4],4,4,pale('#4a3216'));smooth([[x-16,y-62],[x+16,y-62],[x+32,y-22],[x+40,y+40],[x+52,y+58],[x-52,y+58],[x-40,y+40],[x-32,y-22]],pale('#b98a34'));if(!rim&&!IMP){c.strokeStyle='#6a4a12';c.lineWidth=3;c.beginPath();for(const q of[-18,8,40]){c.moveTo(x-34-q*.12,y+q);c.lineTo(x+34+q*.12,y+q)}c.stroke();limb([x,y+64],[x,y+64],9,9,'#5a3a10')}}
  if(acc==='arc')for(let i=0;i<4;i++){const a=[sh[0]-20+i*5,sh[1]+30],b=[sh[0]-58+i*13,sh[1]-68-i%2*9];limb(a,b,2.4,2.4,pale('#c8a878'));poly([[b[0]-7,b[1]+18],[b[0],b[1]-10],[b[0]+7,b[1]+18]],pale(i%2?'#7adca0':'#f0f6f0'))}
  if(acc==='neige')for(let i=0;i<7;i++)ribbon(sh[0]-4-i*3,sh[1]-34+i*3,Math.PI*(.62+i*.05),230-i*16,9,t*.45,i*.9,pale(i%2?'#cfdcf0':'#f6faff'),.8);
  if(acc==='faux')for(let i=0;i<3;i++){const a=t*.9+i*TAU/3,q=[sh[0]+cos(a)*112,sh[1]-10+sin(a)*46];smooth([[q[0]-15,q[1]-20],[q[0]+15,q[1]-20],[q[0]+13,q[1]+8],[q[0],q[1]+24],[q[0]-13,q[1]+8]],pale(['#f3ece0','#d6323c','#dfe9f2'][i]));if(!rim&&!IMP)for(const s of[-6,6])limb([q[0]+s,q[1]-4],[q[0]+s,q[1]-4],3,3,'#0b0710')}
  if(acc==='rouleaux')for(let i=0;i<4;i++)ribbon(sh[0]-14,sh[1]+4+i*16,Math.PI*(.86+i*.09),150-i*14,8,t*.5,i*1.4,pale(i%2?'#e8dcc0':'#cdbb96'),.9);
  if(acc==='frere')for(let i=0;i<2;i++)ribbon(sh[0]-8,sh[1]-10,Math.PI+i*.24,180-i*30,10,t,i*1.2,F(i?'#5a0c16':'#a01221'));
  if(acc==='roi'||acc==='halo'){const w=sin(t*5)*12;smooth([[sh[0]-6,sh[1]-22],[sh[0]-70,sh[1]+20],[hip[0]-120,hip[1]-20+w],[hip[0]-150,hip[1]+90-w],[hip[0]-60,hip[1]+118+w],[hip[0]-10,hip[1]+60],[sh[0]+20,sh[1]+30]],F(acc==='halo'?'#12060c':'#5a0c16'))}
  const hb=arm(p.hB,B2,p.op)[0];if(acc==='canne'){limb([hb[0]+10,hb[1]-78],[hb[0]-8,hb[1]+122],4.5,3.5,pale('#8d7a5c'));limb([hb[0]+10,hb[1]-82],[hb[0]+10,hb[1]-82],8,8,pale('#3dffc8'))}
  leg(p.fB,B2);leg(p.fF,B);
  if(acc==='juge'){const b=hb,s=sin(t*2)*7;limb([b[0],b[1]],[b[0],b[1]+18],2.4,2.4,pale('#ffd76a'));limb([b[0]-42,b[1]+18-s],[b[0]+42,b[1]+18+s],3,3,pale('#ffd76a'));for(const q of[-1,1]){const X=b[0]+q*42,Y=b[1]+18+q*s;for(const d of[-15,15])limb([X,Y],[X+d,Y+38],1.2,1.2,pale('#ffd76a'));poly([[X-22,Y+38],[X+22,Y+38],[X+12,Y+50],[X-12,Y+50]],pale('#ffd76a'))}}
  if(acc==='robe'||acc==='rouleaux'||acc==='maitre'||acc==='neige'||acc==='juge'){const w=sin(t*4)*8;poly([[hip[0]-26,hip[1]-26],[hip[0]+24,hip[1]-22],[hip[0]+58+w,-22],[hip[0]+70+w,-3],[hip[0]+36,-9],[hip[0]+18+w,0],[hip[0]-12,-8],[hip[0]-40-w,0],[hip[0]-66,-10],[hip[0]-96-w,-2],[hip[0]-74-w,-34]],B);if(!rim&&!IMP){c.strokeStyle=acc==='neige'?'#8fa8cc':acc==='juge'?'#c9992e':'#4a1636';c.lineWidth=2.4;c.beginPath();for(const q of[-44,-12,22]){c.moveTo(hip[0]+q*.3,hip[1]);c.lineTo(hip[0]+q*1.1+w*.6,-12)}c.stroke()}}
  const e=(i)=>sin(t*7+i*1.9)*9;
  const n=[cos(p.tor),sin(p.tor)],back=[-n[0],-n[1]];
  poly([[sh[0]+n[0]*30,sh[1]+4],[sh[0]+n[0]*24,sh[1]+40],[hip[0]+20,hip[1]-6],[hip[0]+26+e(1),hip[1]+46],[hip[0]+12,hip[1]+24],[hip[0]+4+e(2),hip[1]+66],[hip[0]-8,hip[1]+26],[hip[0]-26+e(3),hip[1]+62],[hip[0]-28,hip[1]+12],[hip[0]-60+e(4),hip[1]+30],[hip[0]-34,hip[1]-30],[sh[0]-62+e(5),sh[1]+64],[sh[0]-36,sh[1]+22],[sh[0]-70+e(6),sh[1]+12],[sh[0]-30,sh[1]-12],[sh[0]-40+e(7)*.7,sh[1]-34],[sh[0]-4,sh[1]-18]],B);
  if(!rim&&!IMP){c.strokeStyle=acc==='neige'?'#9fb4d4':'#3a1c3c';c.lineWidth=2;for(let i=0;i<4;i++){const k=.25+i*.16,x=lerp(sh[0],hip[0],k),y=lerp(sh[1],hip[1],k);c.beginPath();c.moveTo(x+3,y);c.quadraticCurveTo(x+16,y-3,x+22-i*2,y+7);c.stroke()}}
  const hd=[sh[0]+sin(p.tor)*18+14,sh[1]-26];
  if(acc==='hair')for(let i=0;i<6;i++)ribbon(hd[0]-6-i*5,hd[1]-34+i*4,Math.PI*(.56+i*.035),150-i*8,7,t*.5,i*.9,i%2?B2:B,.7);
  if(acc==='roi')for(const s of[-34,26]){smooth([[sh[0]+s-26,sh[1]+16],[sh[0]+s-20,sh[1]-16],[sh[0]+s+8,sh[1]-26],[sh[0]+s+28,sh[1]-6],[sh[0]+s+22,sh[1]+18]],F('#8a5a1c'));if(!rim&&!IMP)limb([sh[0]+s-14,sh[1]+12],[sh[0]+s+16,sh[1]+12],2.6,2.6,'#ffcf5a')}
  limb(sh,hd,12,9,B);if(acc==='kasa')for(let i=0;i<9;i++){const k=i/8*Math.PI,q=[sh[0]+6+cos(k)*30,sh[1]+2+sin(k)*42];limb(q,q,6,6,pale(i%2?'#8fd0ff':'#4a5a9a'))}c.save();c.translate(hd[0],hd[1]-8);c.rotate(p.head);
  const hh=[];for(let i=0;i<13;i++){const a=Math.PI*.62+i/12*Math.PI*1.12;const r=i%2?31:50+sin(t*8+i)*6;hh.push([cos(a)*r*.86,sin(a)*r])}poly(hh,B);
  c.scale(.46,.46);if(rim)smooth([[-44,-58],[0,-76],[44,-58],[52,-8],[20,76],[-20,76],[-52,-8]],rim);else mask(p.g??0,p.crack??0);
  if(acc==='jumeaux'){c.save();c.translate(-92,-4);c.rotate(-.24);c.scale(.82,.82);const o=MV;if(rim)smooth([[-44,-58],[0,-76],[44,-58],[52,-8],[20,76],[-20,76],[-52,-8]],rim);else{MV={...o,base:'#2a2036',sh:'#171020',half:'#f6f2fa',mouth:-1.1,eye:'#8ab4ff'};mask(p.g??0,p.crack??0);MV=o}c.restore()}
  if(acc==='kasa'||acc==='rame'||acc==='pelerin'){poly([[-104,-26],[0,-128],[104,-26],[60,-38],[0,-42],[-60,-38]],pale(acc==='rame'?'#4f6a5c':acc==='pelerin'?'#e8eef6':'#a88a56'));if(!rim&&!IMP){c.strokeStyle='#6a5230';c.lineWidth=4;c.beginPath();for(const q of[-70,-36,0,36,70]){c.moveTo(0,-126);c.lineTo(q,-38)}c.stroke()}}
  if(acc==='fou')for(const s of[-1,1]){const w=sin(t*8+s)*8;smooth([[s*4,-62],[s*34,-112],[s*84,-120+w],[s*112,-72+w],[s*86,-86+w],[s*58,-66],[s*46,-34]],pale(s>0?'#7a2bb0':'#c23a4a'));limb([s*112,-66+w],[s*112,-66+w],10,10,pale('#ffd25a'))}
  if(acc==='robe'){limb([-16,-92],[16,-92],24,24,B);for(const s of[-1,1])limb([s*8,-86],[s*62,-128],3.4,2,pale('#ffd0e2'))}
  c.restore();
  const hf=arm(p.hF,B,p.op);if(!rim){FH[0]=-hf[0][0]-cos(hf[1])*26;FH[1]=hf[0][1]+sin(hf[1])*26}{const e=hf[0],a=hf[1]+.15,u=[cos(a),sin(a)],v=[-u[1],u[0]],q=(d,o)=>[e[0]+u[0]*d+v[0]*o,e[1]+u[1]*d+v[1]*o];
    if(acc==='hache'){limb(q(-60,0),q(122,0),5.5,5,pale('#7a5230'));poly([q(78,-6),q(66,-58),q(96,-68),q(128,-60),q(112,-6)],pale('#d5d9e2'));poly([q(66,-58),q(96,-68),q(128,-60),q(97,-54)],pale('#fff'))}
    if(acc==='pelerin'){limb(q(-120,0),q(150,0),4.5,4.5,pale('#7a5a3a'));c.strokeStyle=pale('#e8c45a');c.lineWidth=5;c.beginPath();const o=q(172,0);c.arc(o[0],o[1],22,0,TAU);c.stroke();for(const d of[-1,1]){const w=q(172+sin(t*6)*3,d*22);c.lineWidth=3;c.beginPath();c.arc(w[0],w[1],10,0,TAU);c.stroke()}}
    if(acc==='arc'){c.strokeStyle=pale('#8a5a30');c.lineWidth=8;c.lineCap='round';const A=q(6,-118),B=q(6,118),M=q(74,0);c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo(M[0],M[1],B[0],B[1]);c.stroke();c.strokeStyle=pale('#e8f4ea');c.lineWidth=2;c.beginPath();c.moveTo(A[0],A[1]);const S=q(-18,0);c.lineTo(S[0],S[1]);c.lineTo(B[0],B[1]);c.stroke();limb(q(-18,0),q(78,0),2.6,2.6,pale('#d9b98a'));poly([q(74,-9),q(100,0),q(74,9)],pale('#fff'))}
    if(acc==='jumeaux')for(const d of[-1,1]){limb(q(-10,d*9),q(12,d*11),4,4,pale(d>0?'#f6f2fa':'#2a2036'));poly([q(14,d*8),q(100,d*30),q(118,d*42),q(92,d*38),q(14,d*16)],pale(d>0?'#f6eaff':'#a884d8'))}
    if(acc==='neige'){poly([q(8,-6),q(150,-3),q(176,0),q(150,3),q(8,6)],pale('#dff0ff'));limb(q(-22,0),q(8,0),4,4,pale('#8fb4e0'))}
    if(acc==='cloche'){limb(q(-60,0),q(110,0),6,6,pale('#6a4a26'));smooth([q(86,-34),q(136,-34),q(142,0),q(136,34),q(86,34),q(80,0)],pale('#8a6430'));limb(q(111,-34),q(111,34),4,4,pale('#e0b050'))}
    if(acc==='marteau'){limb(q(-50,0),q(118,0),6,6,pale('#5a4034'));poly([q(92,-44),q(142,-44),q(142,44),q(92,44)],pale('#8d929e'));poly([q(92,30),q(142,30),q(142,46),q(92,46)],pale('#ff8a2a'))}
    if(acc==='pinceau'){limb(q(-80,0),q(104,0),5,6,pale('#c9a26a'));limb(q(104,0),q(118,0),12,14,pale('#3a2a20'));smooth([q(116,-15),q(140,-17),q(178,2),q(140,16),q(116,14)],pale('#14121a'));if(!rim&&!IMP)limb(q(168,2),q(182,4),4,2,'#e3202f')}
    if(acc==='rame'){limb(q(-120,0),q(120,0),5,5,pale('#6a5a40'));smooth([q(110,-14),q(150,-20),q(196,-12),q(200,8),q(150,18),q(110,12)],pale('#8a7756'))}
    if(acc==='ciseau'){limb(q(-22,0),q(26,0),8,7,pale('#6a3a1c'));poly([q(26,-7),q(110,-11),q(134,8),q(26,7)],pale('#e6ebf2'))}
    if(acc==='lanterne'){limb(q(-110,0),q(134,0),4.5,4.5,pale('#5a4634'));poly([q(130,-10),q(190,0),q(130,10)],pale('#e0d4c8'))}
    if(acc==='frere'||acc==='maitre'||acc==='halo'||acc==='juge'){const L=acc==='juge'?172:acc==='halo'?180:140;limb(q(-28,0),q(14,0),4.5,4.5,pale('#2a0d14'));limb(q(16,-11),q(16,11),3.5,3.5,pale('#d6a546'));poly([q(18,-6),q(L*.7,-9),q(L,-12),q(L*.86,4),q(18,5)],pale(acc==='halo'?'#ff2a3c':acc==='juge'?'#ffe9a8':'#eef2ff'))}}
  if(acc==='lanterne'&&!rim&&!IMP){const x=hb[0],y=hb[1]+34;limb([x,y-30],[x,y-14],2,2,'#2a1a14');c.globalAlpha=.3;limb([x,y],[x,y],42,42,'#ffb04a');c.globalAlpha=1;smooth([[x-15,y-18],[x+15,y-18],[x+20,y],[x+15,y+20],[x-15,y+20],[x-20,y]],'#ffb04a')}
  if(acc==='roi'){const e=hf[0],a=hf[1]+.15,u=[cos(a),sin(a)],v=[-u[1],u[0]],q=(d,o)=>[e[0]+u[0]*d+v[0]*o,e[1]+u[1]*d+v[1]*o];limb(q(-26,0),q(20,0),5,5,pale('#5a2a12'));limb(q(22,-20),q(22,20),5,5,pale('#ffcf5a'));poly([q(26,-11),q(120,-15),q(168,-4),q(150,13),q(26,11)],pale('#e8dcc8'))}}
function monster(p,t,dir=-1){c.save();c.scale(dir,1);if(!IMP){c.save();c.translate(-3*-dir*-1,-2.4);monBody(p,t,MV.rim);c.restore()}monBody(p,t,null);c.restore()}

/* visage du heros, grand format (repere ~ 400 de large) */
function face(open,t,lookX=0,mid){
  const skin='#f2cdb8',sh='#b9807f',ln='#1a1024';
  smooth([[-260,120],[260,120],[330,420],[330,700],[-330,700],[-330,420]],'#171931');
  poly([[-70,170],[70,170],[86,330],[-86,330]],sh);
  smooth([[-165,-190],[0,-230],[165,-190],[176,-20],[158,90],[96,186],[0,250],[-96,186],[-158,90],[-176,-20]],skin);
  smooth([[-168,-190],[-90,-215],[-96,-40],[-88,70],[-46,170],[0,248],[-96,186],[-158,90],[-176,-20]],sh);
  smooth([[-160,-120],[0,-60],[160,-120],[168,-190],[0,-230],[-168,-190]],sh);
  for(const s of[-1,1]){c.save();c.scale(s,1);const o=open;
    if(o>.05){c.save();c.beginPath();c.moveTo(26,8);c.quadraticCurveTo(70,8-54*o,138,-22*o);c.quadraticCurveTo(116,22+8*o,70,26);c.quadraticCurveTo(42,24,26,8);c.closePath();c.fillStyle='#fbf3ef';c.fill();c.clip();
      const ix=80+lookX*s,iy=-6;const g=c.createLinearGradient(0,-40,0,30);g.addColorStop(0,'#3d0610');g.addColorStop(1,'#ff3340');c.fillStyle=g;c.beginPath();c.ellipse(ix,iy,25,31,0,0,TAU);c.fill();c.fillStyle='#120308';c.beginPath();c.ellipse(ix,iy,8,14,0,0,TAU);c.fill();
      c.fillStyle='rgba(40,8,30,.45)';c.fillRect(0,-60,160,34*o+14);c.fillStyle='#fff';c.beginPath();c.arc(ix-s*9,iy-11,6.5,0,TAU);c.arc(ix+s*8,iy+13,3.4,0,TAU);c.fill();c.restore()}
    const yy=o>.05?-54*o:26;
    c.fillStyle=ln;c.beginPath();c.moveTo(22,o>.05?10:12);c.quadraticCurveTo(70,8+yy-3,140,o>.05?-22*o-4:8);c.lineTo(158,(o>.05?-22*o:8)-12);c.quadraticCurveTo(70,yy-10+(o>.05?0:12),22,o>.05?10:12);c.fill();
    c.strokeStyle=ln;c.lineWidth=4;c.beginPath();c.moveTo(66,30);c.quadraticCurveTo(96,30,118,18);c.stroke();
    poly([[18,-34],[60,-62],[150,-86],[158,-78],[70,-46],[24,-22]],'#7f86ad');c.restore()}
  c.strokeStyle='#8b5157';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(6,62);c.lineTo(-10,92);c.lineTo(4,98);c.stroke();
  c.strokeStyle='#4a1f2c';c.lineWidth=6;c.beginPath();c.moveTo(-40,154);c.quadraticCurveTo(0,148,42,152);c.stroke();
  if(mid)mid();
  const w=sin(t*7)*7,hr='#eef0fa',h2='#a4aacd';
  poly([[-230,-60],[-255,60+w],[-190,20],[-205,150+w],[-150,40],[-140,-120],[-170,-260]],h2);poly([[230,-60],[262,50+w],[192,20],[212,140+w],[152,40],[140,-120],[170,-260]],hr);
  poly([[-215,-150],[-290,-190+w],[-215,-250],[-260,-340+w],[-140,-320],[-110,-430+w],[-30,-345],[50,-440+w],[95,-335],[205,-370+w],[195,-270],[290,-250+w],[215,-160],[186,-30+w],[160,-120],[138,-24+w],[96,-140],[70,-8+w],[34,-146],[-6,22+w],[-38,-140],[-76,-10+w],[-108,-138],[-150,-6+w],[-166,-120]],hr);
  poly([[-215,-150],[-290,-190+w],[-215,-250],[-150,-255],[-108,-138],[-150,-6+w],[-166,-120]],h2);
  c.strokeStyle='#a4aacd';c.lineWidth=5;for(const q of[[-40,-300,-22,-160],[40,-310,46,-160],[110,-280,104,-150]]){c.beginPath();c.moveTo(q[0],q[1]);c.quadraticCurveTo(q[2]+16,q[1]*.75,q[2],q[3]);c.stroke()}
  smooth([[-250,262],[-90,214],[0,268],[100,212],[250,256],[290,360],[120,430],[-110,424],[-290,366]],'#e3202f');smooth([[-250,300],[-60,300],[60,350],[180,320],[60,410],[-110,410],[-270,356]],'#a01221');
}
