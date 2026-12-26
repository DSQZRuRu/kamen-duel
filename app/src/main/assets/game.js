'use strict';
/* KAMEN DUEL : taper = parer, glisser = esquiver / trancher. */
const cvs=document.getElementById('g'),main=cvs.getContext('2d',{alpha:false});c=main;
const N=window.Android||null,VER=N?N.version():'dev';
const save=Object.assign({best:0,night:0,snd:true,vib:true,flash:true,tut:{},wins:0},(()=>{try{return JSON.parse(localStorage.kamen||'{}')}catch(e){return{}}})());
const store=()=>{try{localStorage.kamen=JSON.stringify(save)}catch(e){}};
Snd.set(save.snd);
const buzz=ms=>{if(save.vib&&N)N.vibrate(ms)};
/* ---------- ecran ---------- */
let SC=1,OX=0,GY=1500;
const newCv=(w,h)=>{const k=document.createElement('canvas');k.width=Math.ceil(w);k.height=Math.ceil(h);return k};
function resize(){const w=innerWidth||360,h=innerHeight||780,d=Math.min(window.devicePixelRatio||1,900/w);cvs.width=Math.round(w*d);cvs.height=Math.round(h*d);
  SC=cvs.width/W;H=cvs.height/SC;OX=0;if(H<1680){H=1680;SC=cvs.height/H;OX=(cvs.width-W*SC)/2}GY=Math.round(H*.665);BG={};}
let BG={};
const PAL=[['#0b0a1e','#3a1233','#8c1d36','255,70,50',['#ffb38a','#f5503c','#b3162f'],'#4a1836','#1c0a20'],
 ['#04101f','#0d2a4a','#1c5a86','70,170,255',['#e6f6ff','#79b8e8','#2a5f9e'],'#17395a','#081626'],
 ['#12061f','#3b1259','#8a2f86','255,150,240',['#ffe3a8','#f0a03c','#a8357a'],'#45194f','#1a0922'],
 ['#04130f','#0c3a33','#1e7560','90,255,200',['#e9fff2','#7fd6b2','#23705f'],'#154a3e','#071d18'],
 ['#170a05','#4d1c0c','#b0561b','255,180,70',['#fff0b8','#ffbb45','#c9521c'],'#5a2a12','#220e07'],
 ['#050507','#25060d','#6d0716','255,30,50',['#2a0a12','#14040a','#050105'],'#3a0a15','#120307']];
function bg(p){if(BG[p])return BG[p];const P=PAL[p],R=.6,k=newCv(W*R,H*R),x=k.getContext('2d'),old=c;x.scale(R,R);c=x;
  let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,P[0]);g.addColorStop(.42,P[1]);g.addColorStop(.68,P[2]);g.addColorStop(1,P[6]);x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<90;i++){x.fillStyle=`rgba(255,240,235,${.15+.5*rnd(i)})`;x.fillRect(rnd(i+1)*W,rnd(i+200)*H*.42,3,3)}
  const mx=560,my=GY-470,r=430;g=x.createRadialGradient(mx,my,r*.9,mx,my,r*1.75);g.addColorStop(0,`rgba(${P[3]},.55)`);g.addColorStop(1,`rgba(${P[3]},0)`);x.fillStyle=g;x.fillRect(0,0,W,H);
  g=x.createLinearGradient(0,my-r,0,my+r);P[4].forEach((q,i)=>g.addColorStop(i/2,q));x.fillStyle=g;x.beginPath();x.arc(mx,my,r,0,TAU);x.fill();x.save();x.clip();for(let i=0;i<30;i++){x.fillStyle=`rgba(60,5,40,${.04+rnd(i)*.08})`;x.beginPath();x.ellipse(mx-r+rnd(i+50)*r*2,my-r+rnd(i+90)*r*2,20+rnd(i+7)*110,14+rnd(i+3)*60,rnd(i)*3,0,TAU);x.fill()}x.restore();
  if(p===5){x.strokeStyle='#ff3048';x.lineWidth=9;x.beginPath();x.arc(mx,my,r,0,TAU);x.stroke()}
  for(let i=0;i<8;i++){x.fillStyle=`rgba(20,8,28,${.3+rnd(i+4)*.4})`;x.beginPath();x.ellipse(rnd(i+p*3)*W,my-300+i*85,200+rnd(i+9)*240,8+rnd(i+2)*14,0,0,TAU);x.fill()}
  for(let l=0;l<2;l++){x.fillStyle=l?P[6]:P[5];x.beginPath();x.moveTo(0,H);for(let i=0;i<=W;i+=20){const u=i*.006+p*2;x.lineTo(i,GY-95+l*48-sin(u+l*2)*42-sin(u*2.7+l)*18)}x.lineTo(W,H);x.fill()}
  const tx=850,z=GY-112;x.fillStyle='#0c0612';x.fillRect(tx-60,z-110,13,170);x.fillRect(tx+47,z-110,13,170);x.fillRect(tx-76,z-82,152,11);poly([[tx-98,z-128],[tx+98,z-128],[tx+88,z-108],[tx-88,z-108]],'#0c0612');
  // herbes : 8 images par couche, en boucle
  const gr=[];for(let l=0;l<3;l++){const gh=[110,150,230][l],fr=[];for(let f=0;f<8;f++){const q=newCv(W*R,(gh+30)*R),y=q.getContext('2d');y.scale(R,R);y.fillStyle=[P[6],P[5],P[6]][l];y.beginPath();const n=[170,190,150][l];
    for(let i=0;i<n;i++){const X=rnd(i+l*300)*(W+120)-30,hh=gh*(.4+rnd(i+500+l)*.6),b=(sin(f/8*TAU+X*.012)*.2-.36)*hh,w=4+rnd(i+30)*6;y.moveTo(X-w,gh+30);y.quadraticCurveTo(X+b*.25,gh+30-hh*.55,X+b,gh+30-hh);y.quadraticCurveTo(X+b*.35+w,gh+30-hh*.5,X+w,gh+30)}y.fill();fr.push(q)}gr.push(fr)}
  const v=newCv(W*.25,H*.25),w=v.getContext('2d');w.scale(.25,.25);g=w.createRadialGradient(W/2,H*.48,500,W/2,H*.5,H*.62);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(3,0,10,.72)');w.fillStyle=g;w.fillRect(0,0,W,H);
  c=old;BG={[p]:{k,gr,v}};return BG[p]}
/* ---------- contenu ---------- */
const FOES=[
 {n:'LE SOURIANT',k:'微笑',hp:105,m:1,w:.92,cb:['p','p','pp','r','pr','ppp'],say:'« Tu n’as pas toujours porté ce sabre. »'},
 {n:'LE PLEUREUR',k:'涙',hp:150,m:1,w:.82,cb:['pq','dp','r','pqq','rp','ppr'],say:'« Le village brûlait. Toi, tu souriais. »'},
 {n:'LE RIEUR',k:'哄笑',hp:195,m:1,w:.74,cb:['qq','dpq','rq','pqqr','qqd'],say:'« Six masques. Un seul visage. »'},
 {n:'L’AVEUGLE',k:'盲目',hp:235,m:1,w:.68,cb:['d','dq','qqq','rr','dqr','qdq'],say:'« Même sans yeux, je t’ai reconnu. »'},
 {n:'LE ROI',k:'王',hp:200,m:2,w:.62,cb:['pqq','qqrq','drq','qqqq','rdr'],say:'« Retire-le. Et regarde. »'},
 {n:'TOI',k:'己',hp:230,m:2,w:.57,cb:['qqq','dqqr','rqrq','qqqqq','ddq'],say:'« …Moi ? »',dbl:1}];
const UPS=[['vie','Cœur de cendre','+1 vie, et tu te soignes'],['lame','Lame longue','Tes coups font +35 % de dégâts'],['oeil','Œil calme','Parade parfaite plus facile'],['fury','Rage froide','La fureur monte 40 % plus vite'],
 ['contre','Contre','Parades parfaites : +60 % de dégâts'],['souffle','Second souffle','L’ennemi reste ouvert plus longtemps'],['brume','Pas de brume','Une esquive réussie charge la fureur'],['garde','Garde de fer','Ignore un coup par duel'],['soif','Soif','Chaque masque brisé te soigne'],['phenix','Phénix','Reviens une fois d’entre les morts']];
/* ---------- poses ---------- */
const HB={x:-112,h:80,tor:.18,head:-.05,hF:[34,24],hB:[-10,56],fF:[30,0],fB:[-34,0],sw:-.75,two:1,wind:1,wa:-.1},h=o=>({...HB,...o});
const HP_={idle:h({}),
 par:[h({x:-96,h:68,tor:.42,head:-.2,hF:[46,-4],fF:[52,0],fB:[-50,0],sw:-.55}),h({x:-104,h:60,tor:-.12,head:-.1,hF:[36,-34],fF:[46,0],fB:[-52,0],sw:-.1}),h({x:-100,h:72,tor:.1,hF:[38,20],fF:[44,0],fB:[-46,0],sw:-1.5})],
 early:h({h:76,hF:[30,30],sw:-.2}),
 dodge:h({x:-215,h:46,tor:.8,head:-.5,hF:[-22,30],fF:[52,0],fB:[-54,0],sw:2.7,two:0,hB:[36,54],wind:1.4}),
 str:[h({x:-38,h:78,tor:.35,head:-.2,hF:[48,-30],fF:[48,0],fB:[-54,0],sw:-1.0}),h({x:-30,h:70,tor:.6,head:-.3,hF:[46,38],fF:[52,0],fB:[-56,0],sw:.7}),h({x:-34,h:74,tor:.2,head:-.2,hF:[54,4],fF:[50,0],fB:[-52,0],sw:-.1})],
 hit:h({x:-190,h:58,tor:-.35,head:-.4,hF:[-10,50],fF:[44,0],fB:[-40,0],sw:1.8,two:0,hB:[40,10]}),
 dead:h({x:-150,h:44,tor:.75,head:.5,hF:[36,40],fF:[36,0],fB:[-52,0],sw:1.45,two:0,hB:[10,54]}),
 rest:h({h:88,tor:.05,head:0,hF:[16,50],fF:[20,0],fB:[-20,0],sw:.95,two:0})};
const MB={x:-84,h:138,tor:.42,head:.08,hF:[60,150],hB:[10,160],fF:[36,0],fB:[-34,0],op:1,g:.2},m=o=>({...MB,...o});
const MP={idle:m({}),w:[m({x:-104,tor:.08,hF:[-60,-110],hB:[40,120],g:.6}),m({x:-100,tor:.04,hF:[30,90],hB:[-10,-150],g:.7}),m({x:-108,tor:-.12,hF:[-110,20],hB:[-40,60],g:.8})],
 a:[m({x:-76,tor:.62,hF:[130,38],hB:[-20,120],g:1}),m({x:-74,tor:.75,hF:[20,140],hB:[116,24],g:1}),m({x:-66,tor:.7,hF:[122,46],hB:[-60,40],g:1})],
 rw:m({x:-140,h:92,tor:.95,head:-.45,hF:[-70,60],hB:[-90,30],fF:[60,0],fB:[-70,0],g:1}),ra:m({x:6,h:112,tor:.95,head:-.3,hF:[150,30],hB:[140,64],fF:[70,0],fB:[-90,0],g:1}),
 stun:m({x:-104,h:122,tor:-.12,head:-.35,hF:[-30,100],hB:[-60,110],g:0}),out:m({x:-430,h:138}),down:m({x:-120,h:70,tor:.95,head:.5,hF:[70,90],hB:[40,90],g:0})};
const DP={idle:h({x:-104}),w:[h({x:-120,h:84,tor:-.3,hF:[-6,-46],sw:-2.5}),h({x:-116,h:62,tor:.7,head:-.4,hF:[-26,34],fF:[50,0],fB:[-50,0],sw:2.6}),h({x:-124,h:72,tor:.1,hF:[-26,4],sw:-2.9})],
 a:[h({x:-86,h:66,tor:.45,head:-.2,hF:[48,6],fF:[52,0],fB:[-50,0],sw:-.2}),h({x:-84,h:78,tor:.05,head:-.1,hF:[46,-22],fF:[46,0],fB:[-50,0],sw:-.8}),h({x:-80,h:66,tor:.4,head:-.2,hF:[54,2],fF:[54,0],fB:[-52,0],sw:.05})],
 rw:h({x:-165,h:44,tor:.95,head:-.6,hF:[-34,34],fF:[56,0],fB:[-58,0],sw:2.95}),ra:h({x:0,h:56,tor:.8,head:-.5,hF:[56,10],fF:[66,0],fB:[-66,0],sw:.0}),
 stun:h({x:-122,h:66,tor:-.3,head:-.3,hF:[-6,56],sw:1.7,two:0}),out:h({x:-400}),down:HP_.dead};
const mix=(a,b,k)=>{for(const n in b){const v=b[n];if(Array.isArray(v)){if(!a[n])a[n]=[...v];a[n][0]+=(v[0]-a[n][0])*k;a[n][1]+=(v[1]-a[n][1])*k}else a[n]=(a[n]??v)+(v-(a[n]??v))*k}};
const clone=p=>JSON.parse(JSON.stringify(p));
/* ---------- etat ---------- */
let G={s:'title',t:0},T=0,TS=1,slowT=0,slowV=1,stop=0,shake=0,impT=0,impN=1,flash=0,last=0,cam={x:0,z:2.62};
let H1={p:clone(HP_.rest),tg:HP_.rest,sp:12,back:0},parts=[],pops=[],trailP=[],cutFx=[],upd={st:'idle',p:0,v:'',notes:''};
const D_=()=>G.f&&G.f.dbl?DP:MP;
function pop(s,o={}){pops.push({s,t:0,x:o.x??W/2,y:o.y??GY-760,c:o.c||'#fff',z:o.z||84,d:o.d||.7});if(pops.length>6)pops.shift()}
function spark(x,y,n,cols,sp=1,gr=500){for(let i=0;i<n&&parts.length<260;i++){const a=Math.random()*TAU,v=(120+Math.random()*560)*sp;parts.push({x,y,vx:cos(a)*v,vy:sin(a)*v-60,t:0,d:.2+Math.random()*.45,g:gr,c:cols[i%cols.length],w:1+Math.random()*3})}}
const slow=(v,d)=>{slowV=v;slowT=d};
const imp=(n,k=1)=>{if(save.flash){impT=.075*k;impN=n}};
function newRun(night){G={s:'fight',t:0,i:0,night,score:0,combo:0,maxc:0,hp:3,mx:3,fury:0,u:{},par:0,perf:0,phenix:0};H1.p=clone(HP_.rest);foe(0)}
function foe(i){const F=FOES[i];G.i=i;G.f={...F,mi:0,ms:F.m,hpM:F.hp*Math.pow(1.22,G.night),p:clone((F.dbl?DP:MP).out),tg:null,sp:5,st:'in',t:0,q:[],op:0,last:'',hurt:0,crack:0};G.f.w*=Math.pow(.92,G.night);G.f.po=G.f.hpM;G.f.tg=D_().idle;MV=MASKS[i];G.guard=!!G.u.garde;G.s='fight';G.t=0;pose(HP_.idle,8);G.locked=0;G.inv=0;bg(i);Snd.mood('fight');Snd.play('boom',.7)}
const pose=(p,sp=30,back=0)=>{H1.tg=p;H1.sp=sp;H1.back=back};
const U=k=>G.u[k]||0;
/* ---------- combat ---------- */
function combo(){const f=G.f;let s;do s=f.cb[Math.floor(Math.random()*f.cb.length)];while(s===f.last&&f.cb.length>1);
  if(G.i===0&&!save.tut.p)s='p';else if(G.i===0&&!save.tut.r)s='r';f.last=s;let t=f.t+.12;f.q=[];f.st='atk';
  for(const k of s){const w=f.w*({p:1,q:.6,d:1.5,r:1.12}[k]);t+=w;f.q.push({k,T:t,W:w,an:Math.floor(Math.random()*3),cue:0,go:0})}}
const winP=()=>.05*(1+.3*U('oeil')),winE=()=>.135-.008*Math.min(6,G.i+G.night);
function parry(a,dt){const perf=Math.abs(dt)<=winP();a.done=1;G.f.q.shift();save.tut.p=1;G.par++;G.combo++;G.maxc=Math.max(G.maxc,G.combo);
  G.score+=Math.round((perf?150:60)*(1+G.combo*.08));G.fury=cl(G.fury+(perf?.13:.05)*(1+.4*U('fury')));pose(HP_.par[a.an],70,.2);
  const x=sx(-8),y=sy(-130);if(perf){G.perf++;Snd.play('perfect',1);imp(1);slow(.25,.16);stop=.05;shake=26;spark(x,y,46,['#fff','#ffe9b0','#ff7a3a'],1.3);pop('PARFAIT',{c:'#ffe07a',z:96});buzz(35);dmg(11*(1+.6*U('contre')))}
  else{Snd.play('clang'+a.an,.8);stop=.03;shake=13;spark(x,y,20,['#ffe9b0','#ff9a5a']);pop('PARÉ',{z:62,d:.45});buzz(15);dmg(5)}
  G.f.tg=D_().w[(a.an+1)%3];G.f.sp=16;if(G.f.st==='atk'&&!G.f.q.length)open_()}
function open_(){const f=G.f;f.st='open';f.op=1.05+.4*U('souffle')+(save.tut.s?0:1.2);f.opM=f.op;f.tg=D_().stun;f.sp=12;f.strikes=0}
function dmg(d){const f=G.f;f.po-=d;f.hurt=.12;if(f.po<=0&&f.st!=='exec')exec()}
function strike(dx,dy){const f=G.f;if(G.sLock>0||f.strikes>=6)return false;G.sLock=.12;f.strikes++;save.tut.s=1;const n=f.strikes%3;pose(HP_.str[n],60,.28);G.combo++;G.maxc=Math.max(G.maxc,G.combo);G.score+=Math.round(40*(1+G.combo*.08));G.fury=cl(G.fury+.018*(1+.4*U('fury')));
  Snd.play('slash',.8,.9+n*.12);shake=12;stop=.028;buzz(10);const x=sx(78),y=sy(-170+n*36);cutFx.push({x,y,a:Math.atan2(dy,dx),t:0,l:520});spark(x,y,12,['#120810','#2a0f20','#ff4a4a'],1,1100);dmg(6.5*(1+.35*U('lame')));return true}
function dodge(){if(G.dcd>0)return;G.dcd=.42;G.inv=.3;pose(HP_.dodge,42,.3);Snd.play('whoosh',.8);for(let i=0;i<8;i++)parts.push({x:sx(-110),y:sy(-6),vx:Math.random()*160,vy:-Math.random()*90,t:0,d:.4,g:0,c:'dust',w:12+Math.random()*16})}
function hurt(){const a=G.f.q.shift();G.f.sp=9;
  if(G.guard){G.guard=false;Snd.play('clang1',.9,.7);pop('GARDE',{c:'#9fd0ff'});shake=20;pose(HP_.par[1],60,.25)}
  else{G.hp--;G.combo=0;G.inv=.5;Snd.play('hit',1);imp(2,1.4);shake=60;stop=.09;flash=.5;buzz(110);pose(HP_.hit,45,.4);spark(sx(-105),sy(-120),26,['#ff3040','#a01020'],1,1200);
    if(G.hp<=0){if(G.u.phenix&&!G.phenix){G.phenix=1;G.hp=2;pop('PHÉNIX',{c:'#ffb347',z:120,d:1.3});Snd.play('fury',1);slow(.3,.7);G.f.q=[];G.f.st='wait';G.f.wt=1.4;G.f.tg=D_().idle;return}
      G.s='dead';G.t=0;Snd.mood('calm');Snd.play('boom');slow(.25,.9);pose(HP_.dead,6);G.f.tg=D_().idle;G.f.q=[];end();return}}
  if(!G.f.q.length){G.f.st='wait';G.f.wt=.75;G.f.tg=D_().idle;G.f.sp=7}}
function end(){G.rec=G.score>save.best;if(G.rec)save.best=G.score;store()}
function furyGo(){if(G.fury<1||G.s!=='fight'||G.f.st==='in')return;G.fury=0;save.tut.f=1;G.s='fury';G.t=0;G.n=0;G.f.q=[];Snd.play('fury',1);buzz(60)}
/* execution : tracer la ligne */
function exec(){const f=G.f;f.po=0;f.q=[];f.st='exec';G.s='exec';G.t=0;G.cuts=[];const n=Math.min(3,1+Math.floor((G.i+G.night)/2));for(let i=0;i<n;i++){const a=[-1.05,.5,2.6][i]+(Math.random()-.5)*.5;G.cuts.push({a,ok:0})}G.cn=0;G.tl=1.5+n*.85+(save.tut.x?0:2);G.tM=G.tl;pose(HP_.idle,10);stop=.12;slow(1,0);Snd.play('boom',1);Snd.mood('off');imp(1,1.4);buzz(50)}
function tryCut(x0,y0,x1,y1){const k=G.cuts[G.cn];if(!k||G.t<.15)return;const L=Math.hypot(x1-x0,y1-y0);if(L<330)return;let d=Math.atan2(y1-y0,x1-x0)-k.a;d=Math.abs(Math.atan2(sin(d),cos(d)));if(d>.62)return;
  k.ok=1;G.cn++;save.tut.x=1;Snd.play('perfect',.9,.9+G.cn*.12);Snd.play('slash',1);imp(G.cn%2+1,1.3);shake=40;stop=.06;buzz(50);cutFx.push({x:W/2,y:EY(),a:k.a,t:0,l:1300,big:1});spark(W/2,EY(),34,['#fff','#ffd0c0','#ff4050'],1.7);
  if(G.cn>=G.cuts.length)broke()}
const EY=()=>H*.44;
function broke(){const f=G.f;f.mi++;G.score+=Math.round(1000*(1+G.i*.3)*(1+G.night*.5));Snd.play('crack',1);Snd.play('boom',.8);if(U('soif'))G.hp=Math.min(G.mx,G.hp+1);
  G.s='reveal';G.t=0;G.final=f.mi>=f.ms;Snd.mood('calm');store()}
function failCut(){const f=G.f;pop('IL SE RELÈVE',{c:'#ff6a6a',y:H*.3,d:1});Snd.play('red',1);G.s='fight';f.po=f.hpM*.3;f.st='wait';f.wt=1;f.tg=D_().idle;Snd.mood('fight')}
function afterReveal(){const f=G.f;if(!G.final){f.po=f.hpM;f.w*=.94;f.st='wait';f.wt=1.1;f.tg=D_().idle;G.s='fight';Snd.mood('fight');pop('SECOND MASQUE',{c:'#ff8a7a',z:92,d:1.2});return}
  if(G.i===FOES.length-1){G.s='win';G.t=0;save.wins++;save.night=Math.max(save.night,G.night+1);end();return}
  G.s='up';G.t=0;const pool=UPS.filter(u=>!((u[0]==='garde'||u[0]==='phenix'||u[0]==='soif')&&G.u[u[0]]));G.ch=[];while(G.ch.length<3)G.ch.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])}
function take(i){const u=G.ch[i][0];G.u[u]=(G.u[u]||0)+1;if(u==='vie'){G.mx=Math.min(6,G.mx+1);G.hp=G.mx}Snd.play('heal',1);foe(G.i+1)}
/* ---------- entrees ---------- */
let ptr=null;const vx=e=>(e.clientX*(cvs.width/(innerWidth||360))-OX)/SC,vy=e=>e.clientY*(cvs.height/(innerHeight||780))/SC;
const btns=[];const hitB=(x,y)=>btns.find(b=>x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h);
function down(e){e.preventDefault&&e.preventDefault();Snd.start();if(ptr)return;const x=vx(e),y=vy(e);const b=hitB(x,y);if(b){Snd.play('ui');b.f();ptr={id:e.pointerId,used:1,x,y,x0:x,y0:y,path:[],t:T};return}
  ptr={id:e.pointerId,x,y,x0:x,y0:y,t:realT,used:0,path:[[x,y]],dir:null};
  if(G.s==='fight'){const a=G.f.q[0],lag=cl((performance.now()-last)/1000,0,.03)*TS;if(a&&a.k!=='r'&&G.f.st==='atk'&&!(G.locked>0)){const dt=a.T-(G.f.t+lag);if(freeze||(dt<winE()&&dt>-.08)){ptr.used=1;parry(a,freeze?0:dt);freeze=0;return}ptr.dt=dt}}}
function move(e){if(!ptr||e.pointerId!==ptr.id)return;const x=vx(e),y=vy(e);ptr.x=x;ptr.y=y;ptr.path.push([x,y]);if(ptr.path.length>14)ptr.path.shift();const dx=x-ptr.x0,dy=y-ptr.y0,L=Math.hypot(dx,dy);
  if(G.s==='exec'){const n=G.cn;tryCut(ptr.x0,ptr.y0,x,y);if(G.s==='exec'&&G.cn>n){ptr.x0=x;ptr.y0=y}return}
  if(G.s!=='fight'||ptr.used===1)return;
  if(G.f.st==='open'){const nd=[dx/(L||1),dy/(L||1)];if(L>90&&(!ptr.dir||nd[0]*ptr.dir[0]+nd[1]*ptr.dir[1]<.3)){if(strike(dx,dy)){ptr.dir=nd;ptr.x0=x;ptr.y0=y;ptr.used=2}}else if(ptr.dir&&nd[0]*ptr.dir[0]+nd[1]*ptr.dir[1]>=.3){ptr.x0=x;ptr.y0=y}}
  else if(L>70&&!ptr.used){ptr.used=1;if(freeze&&G.f.q[0]&&G.f.q[0].k==='r'){freeze=0;save.tut.r=1}if(!freeze)dodge()}}
function up(e){if(!ptr||(e&&e.pointerId!==undefined&&e.pointerId!==ptr.id))return;const p=ptr;ptr=null;if(p.used)return;
  if(G.s==='fight'){if(G.f.st==='atk'&&!freeze&&G.f.q[0]&&!(G.locked>0)){G.locked=.22;pose(HP_.early,40,.15);Snd.play('early',.8);if(G.f.q[0].k==='r')pop('ESQUIVE !',{c:'#ff6a6a',z:58,d:.4});else if(p.dt>.1)pop('TROP TÔT',{c:'#b9b0c8',z:54,d:.4})}}
  else if(G.s==='reveal'&&G.t>1.5)afterReveal()}
/* ---------- boucle ---------- */
let freeze=0,realT=0;const sx=x=>W/2+(x-cam.x)*cam.z,sy=y=>GY+y*cam.z;
function step(rd){realT+=rd;if(G.s==='pause')return;if(stop>0){stop-=rd;impT-=rd;return}
  TS=slowT>0?slowV:1;slowT-=rd;if(freeze)TS=0;const d=rd*TS;T+=rd*(freeze?.3:Math.max(.25,TS));G.t+=rd;impT-=rd;shake*=Math.exp(-rd*11);flash=Math.max(0,flash-rd*2);
  mix(H1.p,H1.tg,1-Math.exp(-(freeze?rd*.5:d)*H1.sp));if(H1.back>0){H1.back-=d;if(H1.back<=0)pose(HP_.idle,11)}
  const f=G.f;if(f){f.hurt-=d;mix(f.p,f.tg,1-Math.exp(-d*f.sp))}
  G.locked-=d;G.inv-=d;G.dcd-=d;G.sLock-=rd;
  for(const p of parts){p.t+=d||rd*.1;p.x+=p.vx*d;p.y+=p.vy*d;p.vy+=p.g*d}parts=parts.filter(p=>p.t<p.d);for(const p of pops)p.t+=rd;pops=pops.filter(p=>p.t<p.d);for(const k of cutFx)k.t+=rd;cutFx=cutFx.filter(k=>k.t<.3);
  if(G.s==='fight'){f.t+=d;
    if(f.st==='in'){if(f.t>1.5){f.st='wait';f.wt=.2}}
    else if(f.st==='wait'){f.wt-=d;if(f.wt<=0)combo()}
    else if(f.st==='open'){f.op-=save.tut.s?d:d*.35;if(f.op<=0||f.strikes>=6){f.st='wait';f.wt=f.strikes>=6?.5:.35;f.tg=D_().idle;f.sp=8}}
    else if(f.st==='atk'){const a=f.q[0];if(a){const r=a.T-f.t;
      if(r<a.W&&!a.cue){a.cue=1;Snd.play(a.k==='r'?'red':'cue',a.k==='r'?.8:.5);f.tg=a.k==='r'?D_().rw:D_().w[a.an];f.sp=a.k==='q'?20:12}
      if(r<.075&&!a.go){a.go=1;f.tg=a.k==='r'?D_().ra:D_().a[a.an];f.sp=48;Snd.play('whoosh',.5,1.15)}
      if(a.k!=='r'&&!save.tut.p&&r<.03)freeze=1;if(a.k==='r'&&!save.tut.r&&r<.2)freeze=2;
      if(a.k==='r'?r<=0:r<=-.08){if(G.inv>0){f.q.shift();const red=a.k==='r';if(red){G.combo++;G.score+=120;pop('ESQUIVÉ',{c:'#9fe8ff',z:72,y:GY-850});slow(.3,.18);G.fury=cl(G.fury+.05+.12*U('brume'))}f.sp=9;if(!f.q.length){if(red)open_();else{f.st='wait';f.wt=.5;f.tg=D_().idle}}}else hurt()}}}}
  else if(G.s==='exec'){if(G.t>.35)G.tl-=rd;if(G.tl<=0)failCut()}
  else if(G.s==='fury'){const n=Math.floor((G.t-.35)/.09);if(G.t>.35&&n>G.n&&G.n<7){G.n=n;Snd.play('slash',.8,.8+n*.07);cutFx.push({x:W/2+(Math.random()-.5)*380,y:GY-420+(Math.random()-.5)*380,a:Math.random()*3,t:0,l:1300,big:1});shake=22;buzz(12)}
    if(G.t>1.15){G.s='fight';imp(1,1.5);shake=50;Snd.play('boom',1);f.st='wait';f.wt=.8;f.tg=D_().stun;f.sp=20;G.score+=500;dmg(f.hpM*.3)}}
  else if(G.s==='reveal'&&G.t>4.2)afterReveal()}
/* ---------- dessin ---------- */
const F_='"Roboto Condensed","sans-serif-condensed","Bahnschrift",sans-serif',FJ='"Noto Serif CJK JP","Yu Gothic",serif';
function txt(s,x,y,z,f='#fff',al='center',w=700,ff=F_,st=0){c.font=`${w} ${z}px ${ff}`;c.textAlign=al;if(st){c.lineJoin='round';c.lineWidth=st;c.strokeStyle='#08050c';c.strokeText(s,x,y)}c.fillStyle=f;c.fillText(s,x,y)}
function btn(x,y,w,hh,s,f,o={}){btns.push({x,y,w,h:hh,f});poly([[x+18,y],[x+w,y],[x+w-18,y+hh],[x,y+hh]],o.c||'#e3202f');txt(s,x+w/2,y+hh/2+(o.z||56)*.36,o.z||56,o.t||'#fff')}
function radial(x,y,n,r0,f,s){c.fillStyle=f;c.beginPath();for(let i=0;i<n;i++){const g=rnd(i+s)*TAU,w=.006+rnd(i+s+9)*.024,r=r0*(.8+rnd(i+s+4)*.7);c.moveTo(x+cos(g)*r,y+sin(g)*r);c.lineTo(x+cos(g-w)*2800,y+sin(g-w)*2800);c.lineTo(x+cos(g+w)*2800,y+sin(g+w)*2800)}c.fill()}
function scene(pi){const B=bg(pi);if(IMP){c.fillStyle=IMP===1?'#fff':'#000';c.fillRect(-90,-90,W+180,H+180);radial(sx(-8),sy(-130),60,260,IMP===1?'#000':'#fff',Math.floor(T*60))}else{c.drawImage(B.k,-12,-12,W+24,H+24);
   for(let i=0;i<22;i++){const s=6+rnd(i)*12,x=W+80-((rnd(i+9)*1500+T*300*(.6+rnd(i)))%1300),y=(rnd(i+77)*H+T*110*(.4+rnd(i+3)))%H;c.save();c.translate(x,y);c.rotate(T*3*(rnd(i)-.3)+i);c.scale(1,.35+.65*Math.abs(sin(T*4+i)));poly([[-s,0],[0,-s*.5],[s,0],[0,s*.5]],PAL[pi][4][1]);c.restore()}
   grass(B,0,GY-108,-40)}}
function grass(B,l,y,dx){const f=B.gr[l][Math.floor(T*7+l*3)%8];c.drawImage(f,dx,y,W+80,(f.height/f.width)*(W+80))}
function fore(pi){if(IMP)return;const B=bg(pi);grass(B,1,GY-70,-40);c.fillStyle=PAL[pi][5];c.fillRect(-60,GY+100,W+120,H);grass(B,2,GY+20,-40);c.fillStyle=PAL[pi][6];c.fillRect(-60,GY+272,W+120,H);c.drawImage(B.v,-12,-12,W+24,H+24)}
function drawFoe(f){const p=clone(f.p),t2=Math.floor(T*12)/12;if(f.st==='wait'||f.st==='in'){p.hF[1]+=sin(t2*3)*5;p.tor+=sin(t2*2.2)*.02}if(f.hurt>0)p.x-=Math.random()*10;const a=f.q[0];if(a&&a.cue&&!a.go)p.x+=(Math.random()-.5)*3;
  if(f.dbl){HC=DOUBLE;hero(p,t2,-1);
    if(!IMP){const s=[p.x+sin(p.tor)*54,-p.h-cos(p.tor)*54],r=p.tor*.45+p.head;c.save();c.scale(-1,1);c.translate(s[0]+sin(p.tor)*8+sin(r)*17+3,s[1]-8-cos(r)*17);c.rotate(r);c.scale(.17,.17);mask(.8,f.mi?1:0);c.restore()}HC=HERO}
  else{p.crack=f.mi?1:0;monster(p,t2,-1)}}
function world(){c.save();c.translate(W/2,GY);c.scale(cam.z,cam.z);c.translate(-cam.x,0);if(G.f)drawFoe(G.f);const p=clone(H1.p),t2=Math.floor(T*12)/12;p.h+=sin(t2*3)*1.2;
  const P=heroPts(p);trailP.unshift([P.ha,P.tip]);if(trailP.length>6)trailP.pop();if(trailP.length>2&&!IMP){let v=Math.hypot(trailP[0][1][0]-trailP[2][1][0],trailP[0][1][1]-trailP[2][1][1]);if(v>38){const A=[],B=[];trailP.slice(0,5).forEach((q,i)=>{const k=.45+i*.11;A.push(q[1]);B.unshift([lerp(q[0][0],q[1][0],k),lerp(q[0][1],q[1][1],k)])});poly(A.concat(B),'rgba(255,238,232,.88)')}}
  if(G.inv>0&&G.s==='fight')c.globalAlpha=.75;hero(p,t2,1);c.globalAlpha=1;c.restore()}
function fx(){c.lineCap='round';for(const p of parts){const k=1-p.t/p.d;if(p.c==='dust'){c.globalAlpha=.35*k;limb([p.x,p.y],[p.x,p.y],p.w*(1.6-k*.6),p.w*(1.6-k*.6),PAL[G.i||0][4][1]);c.globalAlpha=1;continue}c.strokeStyle=IMP?col(0):p.c;c.lineWidth=p.w*k*2.4;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.045,p.y-p.vy*.045);c.stroke()}
  for(const k of cutFx){const q=1-k.t/.3,l=k.l*(.6+.4*eo(k.t/.06)),w=(k.big?26:13)*q;c.save();c.translate(k.x,k.y);c.rotate(k.a);if(!IMP){c.globalAlpha=.4*q;poly([[-l,0],[0,-w*2.6],[l,0],[0,w*2.6]],'#ff3040');c.globalAlpha=1}poly([[-l,0],[0,-w],[l,0],[0,w]],IMP?col(0):'#fff');c.restore()}}
function ring(){const f=G.f,a=f.q[0];if(!a||f.st!=='atk'||IMP)return;const r=a.T-f.t;if(r>a.W)return;const x=sx(-8),y=sy(-130),red=a.k==='r';let k=cl(r/a.W);if(a.k==='d')k=k>.45?.62+(k-.45)*.69:k*1.378;
  const R=74+k*330,C=red?'#ff2a3c':'#ffffff',al=cl((1-k)*2.4);c.save();c.translate(x,y);if(red)c.rotate(Math.PI/4);c.globalAlpha=al;
  const sh=(q,w)=>{c.lineWidth=w;c.beginPath();if(red)c.rect(-q*.8,-q*.8,q*1.6,q*1.6);else c.arc(0,0,q,0,TAU);c.stroke()};c.strokeStyle='rgba(8,4,12,.55)';sh(R,18);sh(74,16);c.strokeStyle=C;sh(R,9);c.globalAlpha=al*(r<.15&&!red?1:.6);c.strokeStyle=r<.15&&!red?'#ffe07a':C;sh(74,7);c.restore();
  if(red){c.globalAlpha=al;txt('!',x,y+34,100,'#ff2a3c','center',900,F_,14);c.globalAlpha=1}
  let j=0;for(const q of f.q){txt(q.k==='r'?'◆':'●',W/2+(j-(f.q.length-1)/2)*54,GY-690,j?30:44,q.k==='r'?'#ff3a4a':'#fff','center',700,F_,8);j++}}
function hud(){const f=G.f,y=150;txt(f.n,W/2,y,58,'#fff','center',800,F_,12);txt(f.k,W/2,y+62,40,MASKS[G.i].eye,'center',700,FJ,10);
  const w=720,x=(W-w)/2,k=cl(f.po/f.hpM);poly([[x-8,y+86],[x+w+8,y+86],[x+w-4,y+116],[x+4,y+116]],'rgba(6,3,10,.75)');G.lag=lerp(G.lag??1,k,.07);if(G.lag<k)G.lag=k;poly([[W/2-w/2*G.lag,y+91],[W/2+w/2*G.lag,y+91],[W/2+w/2*G.lag-6,y+111],[W/2-w/2*G.lag+6,y+111]],'#fff');poly([[W/2-w/2*k,y+91],[W/2+w/2*k,y+91],[W/2+w/2*k-6,y+111],[W/2-w/2*k+6,y+111]],k<.3?'#ffb03a':'#e3202f');
  if(f.ms>1)for(let i=0;i<f.ms;i++){c.globalAlpha=i<f.mi?.25:1;limb([W/2+(i-.5)*44,y+144],[W/2+(i-.5)*44,y+144],11,11,'#f3ece0');c.globalAlpha=1}
  const by=H-190;for(let i=0;i<G.mx;i++){c.save();c.translate(96+i*76,by+30);c.rotate(-.5);const s=i<G.hp?30:22;smooth([[-s,0],[0,-s*.75],[s,0],[0,s*.75]],i<G.hp?'#ff4a55':'rgba(255,255,255,.16)');c.restore()}if(G.guard)txt('盾',96+G.mx*76,by+46,44,'#9fd0ff','center',700,FJ);
  txt(G.score.toLocaleString('fr-FR'),70,by-40,46,'#fff','left',800);if(G.combo>2)txt('×'+G.combo,70,by-96,58,'#ffe07a','left',900);
  const fx_=W-150,fy=by-10,full=G.fury>=1;c.lineWidth=16;c.strokeStyle='rgba(8,4,12,.7)';c.beginPath();c.arc(fx_,fy,82,0,TAU);c.stroke();c.strokeStyle=full?'#ffe07a':'#ff4a55';c.beginPath();c.arc(fx_,fy,82,-Math.PI/2,-Math.PI/2+TAU*Math.max(.001,G.fury));c.stroke();const s=full?1+sin(T*9)*.06:1;limb([fx_,fy],[fx_,fy],66*s,66*s,full?'#e3202f':'rgba(20,8,20,.75)');txt('怒',fx_,fy+26,72,full?'#fff':'rgba(255,255,255,.35)','center',700,FJ);
  if(full&&!save.tut.f&&G.s==='fight')txt('Fureur prête : touche ici !',W-50,fy-130,46,'#ffe07a','right',800,F_,12);
  if(full&&G.s==='fight')btns.push({x:fx_-110,y:fy-110,w:220,h:220,f:furyGo});
  btns.push({x:W-150,y:70,w:150,h:130,f:pause});c.fillStyle='rgba(255,255,255,.75)';c.fillRect(W-98,112,12,44);c.fillRect(W-72,112,12,44)}
function pause(){if(G.s==='fight'||G.s==='exec'){G.ps=G.s;G.s='pause';ptr=null;Snd.pause()}}
function resume(){G.s=G.ps;Snd.resume()}
function dim(a){c.fillStyle=`rgba(5,2,9,${a})`;c.fillRect(-90,-90,W+180,H+180)}
function closeup(){const pi=G.i;c.drawImage(bg(pi).k,-W*.5,-H*.5,W*2,H*2);const y=EY(),s=5.6+Math.min(1,G.t)*.5;c.save();c.translate(W/2,y);c.scale(s,s);c.rotate(sin(T*2)*.03);
  const hh=[];for(let i=0;i<30;i++){const a=i/30*TAU,r=i%2?64:98+sin(Math.floor(T*12)/12*9+i*2)*9;hh.push([cos(a)*r*.86,sin(a)*r*1.06])}poly(hh,MV.rim);c.translate(-1.5,1.4);poly(hh,col('#08050e'));mask(G.s==='exec'?.15+.1*sin(T*20):0,G.cn/G.cuts.length*.8+(G.f.mi?.2:0));c.restore()}
function drawExec(){closeup();const k=G.cuts[G.cn],y=EY();fx();if(k&&!IMP){const L=430,q=(T*1.3)%1;c.save();c.translate(W/2,y);c.rotate(k.a);c.lineCap='round';c.strokeStyle='rgba(8,4,12,.6)';c.lineWidth=26;c.beginPath();c.moveTo(-L,0);c.lineTo(L,0);c.stroke();c.setLineDash([34,34]);c.strokeStyle='#fff';c.lineWidth=11;c.stroke();c.setLineDash([]);poly([[L+58,0],[L-10,-42],[L-10,42]],'#fff');c.globalAlpha=1-q*.6;limb([-L+q*2*L,0],[-L+q*2*L,0],27,27,'#ffe07a');c.restore();
   txt('TRANCHE LE MASQUE',W/2,H*.8,74,'#fff','center',900,F_,14);if(!save.tut.x)txt('Glisse le long de la ligne',W/2,H*.8+66,46,'#ffe07a','center',600,F_,10);const w=700*cl(G.tl/G.tM);poly([[W/2-w/2,H*.86],[W/2+w/2,H*.86],[W/2+w/2-6,H*.86+16],[W/2-w/2+6,H*.86+16]],'#ff4a55')}}
function drawReveal(){const pi=G.i,f=G.f,t=G.t,last=G.final&&f.dbl;c.fillStyle='#07050b';c.fillRect(-90,-90,W+180,H+180);if(last){c.save();c.translate(W/2,EY());c.scale(2.15,2.15);face(t<1.4?0:eo((t-1.4)/.15),Math.floor(T*12)/12);c.restore()}else{c.globalAlpha=cl(1.2-t);c.drawImage(bg(pi).k,-W*.5,-H*.5,W*2,H*2);c.globalAlpha=1}
  const fall=ei((t-.45)/.9);for(const r of[0,1]){c.save();c.translate(W/2+(r?1:-1)*(eo((t-.2)/.4)*26+fall*150),EY()+fall*1700*(r?1:.8));c.rotate((r?1:-1)*fall*.8);c.scale(6,6);c.beginPath();c.moveTo(CRACK[0][0],-150);CRACK.forEach(q=>c.lineTo(q[0],q[1]));c.lineTo(CRACK[7][0],150);c.lineTo(r?150:-150,150);c.lineTo(r?150:-150,-150);c.closePath();c.clip();mask(0,0);c.restore()}fx();
  if(t>1.2){c.globalAlpha=cl((t-1.2)*2);const y=last?H*.82:H*.46;if(last){c.fillStyle='rgba(5,2,9,.6)';c.fillRect(-90,y-80,W+180,120)}txt(G.final?f.say:'« Encore. »',W/2,y,54,'#fff','center',500,FJ);c.globalAlpha=1}if(t>2.2)txt('Touche pour continuer',W/2,H*.93,36,'rgba(255,255,255,.45)')}
function tog(x,y,l,k){btn(x,y,290,88,l+(save[k]?' : oui':' : non'),()=>{save[k]=!save[k];store();if(k==='snd')Snd.set(save.snd)},{c:save[k]?'#3a1830':'#1a1020',z:38,t:save[k]?'#fff':'#8b8194'})}
function toggles(y){tog(85,y,'Son','snd');tog(395,y,'Vibre','vib');tog(705,y,'Flashs','flash')}
function updBtn(y){const s=upd.st;if(s==='new')btn(140,y,800,120,'Mettre à jour · '+upd.v,()=>{upd.st='dl';upd.p=0;N.startUpdate()},{c:'#1f8f5f',z:50});
  else if(s==='dl'){poly([[140,y],[940,y],[940,y+120],[140,y+120]],'#142a22');c.fillStyle='#1f8f5f';c.fillRect(140,y,800*upd.p/100,120);txt(upd.p>=100?'Installation…':'Téléchargement '+upd.p+' %',W/2,y+78,46)}
  else if(s==='err')btn(140,y,800,120,upd.msg||'Échec. Réessayer',()=>{upd.st='chk';N.checkUpdate()},{c:'#5a2030',z:42});
  else if(N)btn(240,y+16,600,84,s==='chk'?'Vérification…':s==='ok'?'Jeu à jour ✓':'Chercher une mise à jour',()=>{if(s!=='chk'){upd.st='chk';N.checkUpdate()}},{c:'rgba(30,14,32,.85)',z:38,t:'#cfc4d8'})}
function draw(){btns.length=0;IMP=impT>0?impN:0;c=main;c.setTransform(1,0,0,1,0,0);c.fillStyle='#07050b';c.fillRect(0,0,cvs.width,cvs.height);const sh=shake>.6?shake:0;c.setTransform(SC,0,0,SC,OX+(Math.random()-.5)*sh*SC,(Math.random()-.5)*sh*SC);c.globalAlpha=1;const s=G.s==='pause'?G.ps:G.s,pi=G.i||0;
  if(s==='title'){MV=MASKS[0];scene(0);c.save();c.translate(W/2,GY);c.scale(2.62,2.62);hero({...HP_.rest,x:-10},Math.floor(T*12)/12);c.restore();fore(0);
    c.save();c.translate(W/2,H*.19);c.scale(1.9,1.9);c.rotate(sin(T)*.05);mask(.5+.5*sin(T*.8),0);c.restore();txt('KAMEN DUEL',W/2,H*.35,150,'#fff','center',900,F_,24);txt('仮面の決闘',W/2,H*.35+76,54,'#ffe0d0','center',700,FJ,12);
    btn(190,H*.72,700,150,'COMBATTRE',()=>newRun(0),{z:78});if(save.night>0)btn(240,H*.72+172,600,104,'Nuit '+(save.night+1)+' (plus dur)',()=>newRun(save.night),{c:'#4a1836',z:48});updBtn(H*.72+296);toggles(H-150);
    if(save.best)txt('Record '+save.best.toLocaleString('fr-FR'),W/2,H*.35+136,42,'#ffe07a','center',700,F_,8);txt('v'+VER,W-30,54,28,'rgba(255,255,255,.4)','right',500)}
  else if(s==='exec')drawExec();else if(s==='reveal')drawReveal();
  else{scene(pi);if(s==='fury'&&!IMP)dim(cl(G.t*5)*.82);world();fore(pi);fx();
    if(s==='fight'){ring();hud();const f=G.f;if(f.st==='in'&&f.t<1.5){const k=eo(f.t/.3);c.globalAlpha=k;txt(f.k,W/2,GY-560,230,MASKS[pi].eye,'center',700,FJ,20);txt(f.n,W/2,GY-440,96,'#fff','center',900,F_,16);c.globalAlpha=1}
      if(f.st==='open'&&!IMP){const k=f.op/f.opM;txt('TRANCHE !',W/2,GY-690,92+sin(T*20)*4,'#ffe07a','center',900,F_,16);poly([[W/2-200*k,GY-660],[W/2+200*k,GY-660],[W/2+200*k,GY-650],[W/2-200*k,GY-650]],'#ffe07a');if(!save.tut.s)txt('Glisse le doigt plusieurs fois',W/2,GY+330,56,'#fff','center',700,F_,12)}
      if(freeze){txt(freeze===1?'TAPE !':'GLISSE !',W/2,GY+300,130,freeze===1?'#fff':'#ff4a5a','center',900,F_,20);txt(freeze===1?'quand le cercle se referme':'le rouge ne se pare pas',W/2,GY+375,50,'#ffe0d0','center',600,F_,10)}}
    if(flash>0){c.fillStyle=`rgba(255,20,40,${flash*.5})`;c.fillRect(-90,-90,W+180,H+180)}
    if(s==='dead'){dim(cl(G.t/1.2)*.78);if(G.t>.9){txt('死',W/2,H*.3,300,'#e3202f','center',700,FJ);txt(G.rec?'NOUVEAU RECORD':'TU ES TOMBÉ',W/2,H*.39,82,G.rec?'#ffe07a':'#fff','center',900);stats(H*.47);btn(190,H*.66,700,150,'REJOUER',()=>newRun(G.night),{z:78});btn(290,H*.66+180,500,104,'Accueil',home,{c:'#3a1830',z:46})}}
    if(s==='win'){dim(.8);txt('己',W/2,H*.26,280,'#ffe07a','center',700,FJ);txt('NUIT '+(G.night+1)+' TERMINÉE',W/2,H*.35,88,'#fff','center',900);txt('Le masque est tombé. Il t’allait bien.',W/2,H*.35+72,44,'#d8cde0','center',500,FJ);stats(H*.47);btn(190,H*.66,700,150,'NUIT '+(G.night+2),()=>newRun(G.night+1),{z:78});btn(290,H*.66+180,500,104,'Accueil',home,{c:'#3a1830',z:46})}
    if(s==='up'){dim(.76);txt('CHOISIS UN DON',W/2,H*.2,88,'#fff','center',900);txt('Prochain : '+FOES[G.i+1].n,W/2,H*.2+66,44,'#ffb3a0');G.ch.forEach((u,i)=>{const y=H*.3+i*270,k=eo((G.t-i*.09)/.3);c.save();c.translate((1-k)*500,0);if(G.t>.35)btns.push({x:90,y,w:900,h:235,f:()=>take(i)});poly([[114,y],[990,y],[966,y+235],[90,y+235]],'#e3202f');poly([[122,y+6],[982,y+6],[960,y+229],[98,y+229]],'#1b0e1e');txt(u[1]+(G.u[u[0]]?'  +':''),160,y+100,68,'#fff','left',900);txt(u[2],160,y+168,44,'#d8cde0','left',500);c.restore()})}}
  for(const p of pops){const k=p.t/p.d;c.globalAlpha=cl((1-k)*2.5);const z=p.z*(1+.35*(1-eo(p.t/.1)));txt(p.s,p.x,p.y-k*50,z,IMP?col(0):p.c,'center',900,F_,IMP?0:14)}c.globalAlpha=1;
  if(ptr&&ptr.path.length>1&&(s==='exec'||s==='fight')&&!IMP){const P=ptr.path;c.lineCap='round';c.strokeStyle='#fff';for(let i=1;i<P.length;i++){c.globalAlpha=i/P.length*.8;c.lineWidth=i/P.length*13;c.beginPath();c.moveTo(P[i-1][0],P[i-1][1]);c.lineTo(P[i][0],P[i][1]);c.stroke()}c.globalAlpha=1}
  if(G.s==='pause'){btns.length=0;dim(.8);txt('PAUSE',W/2,H*.34,150,'#fff','center',900);btn(190,H*.45,700,150,'REPRENDRE',resume,{z:78});btn(290,H*.45+185,500,104,'Abandonner',()=>{Snd.resume();home()},{c:'#3a1830',z:46});toggles(H*.68)}IMP=0}
function stats(y){txt(G.score.toLocaleString('fr-FR'),W/2,y,120,'#fff','center',900);txt(`Parades ${G.par}   ·   Parfaites ${G.perf}   ·   Combo ${G.maxc}`,W/2,y+80,42,'#d8cde0');txt('Record '+save.best.toLocaleString('fr-FR'),W/2,y+146,42,'#ffe07a')}
function home(){G={s:'title',t:0};freeze=0;slowT=0;H1.p=clone(HP_.rest);Snd.mood('calm')}
function loop(n){const rd=cl((n-last)/1000,0,.05);last=n;step(rd);draw();requestAnimationFrame(loop)}
window.onNative=(k,v)=>{if(k==='back'){if(G.s==='fight'||G.s==='exec')pause();else if(G.s==='pause')resume();else if(G.s==='title')N.exit();else if(G.s!=='reveal'&&G.s!=='fury')home()}
  else if(k==='pause'){pause();Snd.pause()}else if(k==='resume'){if(G.s!=='pause')Snd.resume()}
  else if(k==='upd'){const o=typeof v==='string'?JSON.parse(v):v;upd={...upd,...o}}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();Snd.pause()}else if(G.s!=='pause')Snd.resume()});
addEventListener('resize',resize);cvs.addEventListener('pointerdown',down);cvs.addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up);
resize();if(N){upd.st='chk';N.checkUpdate()}last=performance.now();requestAnimationFrame(loop);
