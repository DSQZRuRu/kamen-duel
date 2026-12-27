// Epreuves : la pluie de fleches et l'iai. Celle des lanternes est dans game.js.
'use strict';
/* id, nom, signe, regle, nom du record dans la sauvegarde, unite */
const TR={lan:['Les lanternes','灯','Tranche les lanternes, pas les boules noires','lan','lanternes'],
 pl:['Pluie de flèches','矢','Glisse vers chaque flèche pour la renvoyer','plu','flèches'],
 ia:['L’iaï','斬','Tranche dès que le signe rouge apparaît','iai','coupes']};
const TK=['lan','pl','ia'],EPR=s=>s==='cut'||s==='pl'||s==='ia';
/* mise en place commune : le heros se place au milieu */
function trialSet(k,solo){if(k==='lan')return trial(solo);if(solo){G={mode:'solo',solo:1,i:0,nx:0,u:{},cu:{},hp:3,mx:3};H1.p=clone(HP_.rest)}
  G.s=k;G.tr=k;G.t=0;G.cut=G.tn=G.bad=G.tp=0;G.ft=0;ptr=null;freeze=0;slowT=0;cam.x=-112;pose(HP_.idle,8);Snd.rate(1);Snd.boss(0);Snd.mood('fight');
  if(k==='pl'){G.fl_=[];G.nw=0;G.wt=1.9;return}G.ia={n:0,st:'pose',t:0,d:1.6,fk:0,cuts:[]};Snd.mood('off')}
function trialMiss(){G.bad++;Snd.play('hit',1);imp(2,1.2);shake=50;flash=.4;buzz(90);pose(HP_.hit,45,.4);if(G.solo){if(--G.hp<=0)trialEnd()}}
function trialEnd(){G.s='cutend';G.t=0;ptr=null;Snd.mood('calm');const K=TR[G.tr][3];
  if(G.solo){G.rec=G.cut>(save[K]||0);if(G.rec)save[K]=G.cut;if(G.tr==='pl'&&G.cut>=60)ach('fleches');Snd.play('boom',.8);return store()}
  G.eb=(G.eb||0)+G.tp;const k=G.cut/G.tn;G.w1=k>=.8;G.w2=k===1&&!G.bad;if(G.w1)G.fury=1;if(G.w2){G.hp=Math.min(G.mx,G.hp+1);if(G.tr==='ia')ach('iai')}Snd.play(G.w1?'heal':'boom',1);store()}
/* ---------- pluie de fleches ---------- */
const PN=18,PY=()=>GY-330,DV=[[1,0],[0,1],[-1,0],[0,-1]];
function stepPl(d){if(G.nw<PN||G.solo){G.wt-=d;if(G.wt<=0){const n=G.nw++,sp=G.solo?Math.min(1,n/70):n/PN*.75;let v;do v=Math.floor(Math.random()*4);while(v===G.lv&&Math.random()<.6);if(v===1)v=Math.random()<.5?0:2;G.lv=v;const w=1.25-.5*sp;G.fl_.push({v,T:G.t+w,W:w,o:0});G.tn++;Snd.play('whoosh',.45,1.4);G.wt=(1.05-.55*sp)*(G.solo&&n%9===8?1.7:1)*(Math.random()<.2?.72:1)}}
  for(const a of G.fl_){if(a.o){a.o+=d;continue}if(G.t>a.T+.09){a.x=1;a.o=.01;pop('TOUCHÉ',{c:'#ff6a6a',z:64,y:PY()-260});trialMiss();if(G.s!=='pl')return}}
  G.fl_=G.fl_.filter(a=>a.o<.5);if(!G.solo&&G.nw>=PN&&!G.fl_.length)trialEnd()}
function swPl(dx,dy){const a=G.fl_.find(q=>!q.o);if(!a)return;const u=DV[a.v],l=Math.hypot(dx,dy)||1,ok=(dx*u[0]+dy*u[1])/l>.6,r=a.T-G.t;if(!ok||r>.55){Snd.play('early');if(!ok&&r<.55)pop('MAUVAIS SENS',{c:'#ff9a4a',z:58,d:.4,y:PY()-260});return}
  const pf=Math.abs(r)<.13;a.o=.01;a.b=1;G.cut++;G.tp+=pf?2:1;Snd.play(pf?'perfect':'clang'+G.cut%3,pf?.8:.7);shake=pf?22:12;buzz(pf?25:12);pose(HP_.str[u[1]?1:G.cut%2?0:2],70,.2);ghost();spark(W/2+u[0]*110,PY()+u[1]*110,pf?26:12,['#fff','#ffe07a','#ff9a3a'],1.2);cutFx.push({x:W/2+u[0]*110,y:PY()+u[1]*110,a:Math.atan2(u[0],-u[1]),t:0,l:300});if(pf){imp(1,.8);pop('PARFAIT',{c:'#ffe07a',z:74,d:.45,y:PY()-260})}}
function drawPl(){const x=W/2,y=PY();c.globalAlpha=.9;circ(x,y,120,18,'rgba(8,4,12,.55)');circ(x,y,120,6,'rgba(255,255,255,.75)');c.globalAlpha=1;const nx=G.fl_.find(q=>!q.o);
  for(const a of G.fl_){const u=DV[a.v],r=a.T-G.t;c.save();if(a.b){c.globalAlpha=cl(1-a.o*2.4);c.translate(x+u[0]*(120+a.o*1500),y+u[1]*(120+a.o*1500)+a.o*a.o*600);c.rotate(Math.atan2(u[1],u[0])+a.o*9)}else{if(a.x){c.restore();continue}const q=120+Math.max(0,r)*620/.75;c.translate(x+u[0]*q,y+u[1]*q);c.rotate(Math.atan2(-u[1],-u[0]))}
    const on=a===nx,C=on&&r<.16?'#ffe07a':on?'#ff8a2a':'#fff';if(!a.b){const g=c.createLinearGradient(-420,0,0,0);g.addColorStop(0,'rgba(255,150,60,0)');g.addColorStop(1,on?'rgba(255,150,60,.75)':'rgba(255,240,230,.4)');c.fillStyle=g;c.fillRect(-420,-9,300,18)}
    limb([-150,0],[-10,0],8,8,'rgba(8,4,12,.85)');limb([-150,0],[-10,0],4,4,'#d9b98a');poly([[-22,-24],[34,0],[-22,24],[-8,0]],'rgba(8,4,12,.85)');poly([[-16,-17],[26,0],[-16,17],[-5,0]],C);for(const s of[-1,1])poly([[-160,0],[-120,0],[-138,s*24],[-184,s*24]],s>0?'#e3202f':'#b01624');c.restore()}
  if(nx){const u=DV[nx.v],r=nx.T-G.t;if(r<.6){const g=(T*2.6)%1*22;c.globalAlpha=cl((.6-r)*6);arrow(x+u[0]*(18+g),y+u[1]*(18+g),nx.v,58,'rgba(8,4,12,.8)',10);arrow(x+u[0]*(18+g),y+u[1]*(18+g),nx.v,58,r<.16?'#ffe07a':'#fff',0);c.globalAlpha=1}}}
/* ---------- iai : attendre, puis trancher au signal ---------- */
const IN=6,IL=()=>G.solo?Math.max(.4,.78-.016*G.ia.n):.76-.045*G.ia.n,FKS=['待','静','断','新'];
function stepIa(rd){const a=G.ia;a.t+=rd;for(const q of a.cuts)q.t+=rd;a.cuts=a.cuts.filter(q=>q.t<1.4);
  if(a.st==='pose'&&a.t>a.d){a.st='wait';a.t=0;a.d=1+Math.random()*2.2;a.fk=a.n>1&&Math.random()<.5?.45+Math.random()*.4*a.d:0;a.fs=FKS[Math.floor(Math.random()*FKS.length)];Snd.play('ui',.5,.6)}
  else if(a.st==='wait'){if(a.fk&&a.t>=a.fk&&!a.fd){a.fd=1;Snd.play('cue',.7,.6);a.d=Math.max(a.d,a.fk+.95)}if(a.t>a.d){a.st='go';a.t=0;G.tn++;Snd.play('red',1,1.5);Snd.play('boom',.8,1.4);buzz(40);shake=16}}
  else if(a.st==='go'&&a.t>IL()){pop('TROP TARD',{c:'#ff6a6a',z:96,d:.9,y:H*.3});iaNext();trialMiss()}
  else if(a.st==='end'&&a.t>1.15){if(!G.solo&&a.n>=IN)return trialEnd();Object.assign(a,{st:'pose',t:0,d:.35,fd:0,fk:0})}}
function iaNext(){const a=G.ia;a.n++;a.st='end';a.t=0}
function swIa(dx,dy){const a=G.ia;if(a.st==='wait'){pop('TROP TÔT',{c:'#ff6a6a',z:96,d:.9,y:H*.3});G.tn++;iaNext();trialMiss();return}if(a.st!=='go')return;
  const ms=Math.round(a.t*1000),b=ms<300;G.cut++;G.tp+=b?4:ms<420?3:2;if(!save.iat||ms<save.iat)save.iat=ms;a.ms=ms;a.cuts.push({t:0,a:Math.atan2(dy,dx)});iaNext();Snd.play('slash',1);Snd.play('perfect',.9);imp(1,1.8);stop=.05;shake=46;buzz(50);pose(HP_.str[0],80,.5);ghost();cutFx.push({x:W/2+150,y:GY-420,a:Math.atan2(dy,dx),t:0,l:1200,big:1});pop(b?'ÉCLAIR':ms<420?'TRANCHÉ':'DE JUSTESSE',{c:b?'#ffe07a':'#fff',z:104,d:.9,y:H*.3})}
/* le bambou a trancher : deux moities qui glissent une fois coupe */
function bamboo(x,y,h,f){for(let i=0;i<5;i++){const a=y-i*h/5,b=a-h/5+8;limb([x,a-12],[x,b],27,27,'#0c1f16');limb([x-3,a-12],[x-3,b],22,22,f);limb([x-12,a-16],[x-12,b+4],5,5,'rgba(230,255,220,.35)')}}
function drawIa(){const a=G.ia,go=a.st==='go',x=W/2+190,h=640,y=GY+30;dim(a.st==='wait'?.42*cl(a.t*2):go?.42:.42*cl(1-a.t*2));const q=a.cuts[0];
  if(q&&a.st==='end'){const k=ei((q.t-.06)/.7),t=Math.tan(cl(q.a>1.57?q.a-Math.PI:q.a<-1.57?q.a+Math.PI:q.a,-.9,.9)),cy=y-h*.55;for(const s of[0,1]){c.save();c.translate(s?k*150:0,s?k*760:0);if(s){c.translate(x,cy);c.rotate(k*1.1);c.translate(-x,-cy)}c.beginPath();const l=300;c.moveTo(x-l,cy-t*l);c.lineTo(x+l,cy+t*l);c.lineTo(x+l,s?cy-1200:y+80);c.lineTo(x-l,s?cy-1200:y+80);c.closePath();c.clip();bamboo(x,y,h,'#5fa04a');c.restore()}}
  else{const k=a.st==='pose'?eo(a.t/.3):1;bamboo(x,y+(1-k)*h,h,'#5fa04a')}
  if(a.st==='wait'&&a.fd&&a.t-a.fk<.6){c.globalAlpha=cl((.6-(a.t-a.fk))*5);txt(a.fs,W/2,H*.4,330,'#fff','center',700,FJ,20);c.globalAlpha=1}
  if(go&&!IMP){c.fillStyle='rgba(227,32,47,.28)';c.fillRect(-90,-90,W+180,H+180);const z=1+.5*(1-eo(a.t/.09));txt('斬',W/2,H*.42,430*z,'#ff2a3c','center',700,FJ,30);const w=330*cl(1-a.t/IL());poly([[W/2-w,H*.46],[W/2+w,H*.46],[W/2+w-8,H*.46+20],[W/2-w+8,H*.46+20]],'#ffe07a')}
  if(a.st==='wait'&&!a.fd)txt('…',W/2,H*.4,150,'rgba(255,255,255,.5)','center',700,FJ);
  if(a.st==='end'&&a.cuts.length)txt((a.ms/1000).toFixed(2).replace('.',',')+' s',W/2,H*.3+90,64,'#ffe07a','center',800,F_,12)}
/* ---------- affichage commun ---------- */
function hudTr(){const s=G.tr,K=TR[s];txt(K[0].toUpperCase(),W/2,150,58,'#fff','center',800,F_,12);txt(G.cut,W/2,290,140,'#ffe07a','center',900,F_,18);const n=G.solo?3:G.mx;for(let i=0;i<n;i++)if(G.solo)limb([W/2-60+i*60,345],[W/2-60+i*60,345],16,16,i<G.hp?'#ff4a55':'rgba(255,255,255,.18)');
  if(!G.solo){const k=s==='pl'?1-G.nw/PN:1-G.ia.n/IN,w=300*k;poly([[W/2-w,335],[W/2+w,335],[W/2+w,347],[W/2-w,347]],'#ff9a3a')}else{const r=save[K[3]];if(r)txt('Record '+r,70,150,40,'#ffe07a','left',700,F_,8)}
  if(G.t<2.2&&!(s==='ia'&&G.ia.n)){c.globalAlpha=cl((2.2-G.t)*3);txt(K[2],W/2,H*.27,50,'#ffe07a','center',800,F_,12);if(s==='ia')txt('Ne bouge pas avant. Les autres signes sont des pièges.',W/2,H*.27+62,42,'#fff','center',600,F_,10);c.globalAlpha=1}
  btns.push({x:W-150,y:70,w:150,h:130,f:pause});c.fillStyle='rgba(255,255,255,.75)';c.fillRect(W-98,112,12,44);c.fillRect(W-72,112,12,44)}
