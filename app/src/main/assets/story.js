// Scenes d'histoire : petits plans animes entre les nuits.
'use strict';
let CN=null;
const at=(x,y,s,f,r=0)=>{c.save();c.translate(x,y);c.scale(s,s);if(r)c.rotate(r);f();c.restore()};
const T12=()=>Math.floor(T*12)/12;
function back(p,z,dx=0,dy=0){c.save();c.translate(W/2+dx,GY*.7+dy);c.scale(z,z);c.translate(-W/2,-GY*.7);c.drawImage(bg(p).k,-12,-12,W+24,H+24);c.restore()}
function embers(n,f,v=1){for(let i=0;i<n;i++){const y=H-((rnd(i+7)*H+T*v*(160+rnd(i)*300))%H),x=rnd(i+2)*W+sin(T*1.4+i)*60,s=3+rnd(i+5)*8;poly([[x-s,y],[x,y-s*1.5],[x+s,y],[x,y+s*1.5]],f[i%f.length])}}
function flame(x,y,w,h,k){for(const[q,f]of[[1,'#c9341a'],[.68,'#ff8a2a'],[.36,'#ffe08a']]){const a=sin(T12()*9+k)*w*.16,b=h*q*(.85+.15*sin(T12()*13+k*2));smooth([[x-w*q*.5,y],[x-w*q*.42,y-b*.35],[x-w*q*.1+a,y-b*.7],[x+a*1.6,y-b],[x+w*q*.2+a,y-b*.6],[x+w*q*.45,y-b*.3],[x+w*q*.5,y]],f)}}
function house(x,y,s,k){flame(x-70*s,y-150*s,130*s,300*s,k);flame(x+60*s,y-140*s,150*s,360*s,k+2);poly([[x-150*s,y],[x-150*s,y-150*s],[x+150*s,y-150*s],[x+150*s,y]],'#120609');poly([[x-215*s,y-135*s],[x-110*s,y-255*s],[x+110*s,y-255*s],[x+215*s,y-135*s]],'#0b0406');c.fillStyle='#ff9a3a';c.globalAlpha=.6+.4*sin(T*11+k);c.fillRect(x-80*s,y-105*s,54*s,62*s);c.fillRect(x+30*s,y-105*s,54*s,62*s);c.globalAlpha=1;flame(x-120*s,y+6,90*s,150*s,k+4);flame(x+130*s,y+6,80*s,130*s,k+5)}
function maskAt(i,x,y,s,r,g=0,k=0,a=1){const o=MV;MV=mskOf(i);c.globalAlpha=a;at(x,y,s,()=>mask(g,k),r);c.globalAlpha=1;MV=o}
const ground=(f,y=GY)=>{c.fillStyle=f;c.fillRect(-60,y,W+120,H)};
const SHOT={
 feu:t=>{back(7,1.1+t*.03,-t*14);ground('#160607',GY-20);house(230,GY-70,.75,1);house(850,GY-50,.95,3);house(520,GY+60,1.15,6);ground('#0b0304',GY+50);embers(60,['#ff8a3a','#ffd27a','#ff4a2a'],1.6);
   at(W/2-20,GY+250,2.3,()=>{for(const q of[-1,1]){c.save();c.translate(q*2.4,-2);heroBody({...HP_.rest,x:0},T12(),0,'#ff8a3a');c.restore()}heroBody({...HP_.rest,x:0},T12(),0,'#0a0406')})},
 sourire:t=>{back(0,1.5);dim(.55);embers(30,['#ff8a3a','#ff4a2a']);maskAt(0,W/2,H*.43,5.4+t*.22,sin(T)*.02,cl((t-.9)*2),0)},
 marche:t=>{back(0,1.05,-t*22);ground(PAL[0][5],GY+20);const k=T12()*5,p={...HP_.rest,x:0,h:86+Math.abs(sin(k))*5,fF:[sin(k)*34,-Math.max(0,cos(k))*12],fB:[-sin(k)*34,-Math.max(0,-cos(k))*12],tor:.12};at(300+t*85,GY+70,2.7,()=>hero(p,T12()));grass(bg(0),2,GY+10,-40-(t*60)%60);ground(PAL[0][6],GY+262)},
 neuf:t=>{c.fillStyle='#07050b';c.fillRect(-90,-90,W+180,H+180);embers(24,['#5a1020','#8c1d36'],.6);MASKS.slice(0,9).forEach((m,i)=>{const a=i/9*TAU-Math.PI/2+t*.06,k=eo((t-.15-i*.16)/.3);if(k>0)maskAt(i,W/2+cos(a)*350,H*.43+sin(a)*560,1.45+(1-k)*1.5,sin(T+i)*.08,0,0,k)});if(t>1.8)at(W/2,H*.43+230,2.1,()=>hero({...HP_.rest,x:0},T12()))},
 oeil:t=>{c.fillStyle='#07050b';c.fillRect(-90,-90,W+180,H+180);at(W/2,EY()+t*8,2.5+t*.06,()=>face(eo((t-.7)/.14),T12()));if(t>.7&&t<.8)dim(.4)},
 genou:t=>{back(8,1.1);ground('#120307',GY+20);at(430,GY+80,2.9,()=>hero({...HP_.dead,x:0},T12()));maskAt(8,790,GY+30,1.15,1.25,0,1);embers(26,['#8c1d36','#ff3048'],.7)},
 respire:t=>{c.fillStyle='#07050b';c.fillRect(-90,-90,W+180,H+180);const b=1+.03*sin(T*2.6);maskAt(8,W/2,H*.43,5.6*b,0,t>1.7?eo((t-1.7)/.12):0,1);if(t>1.7&&t<1.78){c.fillStyle='#ff3048';c.fillRect(-90,-90,W+180,H+180)}},
 porte:t=>{back(8,1.2);dim(.35);const k=eio(t/1.6);const M=()=>maskAt(8,0,lerp(520,4,k),lerp(1.6,3.45,k),(1-k)*.5,0,1),un=k>.8;at(W/2,EY()+60,2,()=>{face(1-k*.95,T12(),0,un?M:0);if(!un)M()})},
 pose:t=>{back(5,1.15,0,-t*8);ground('#3a1a34',GY+40);maskAt(8,790,GY+20,1.1,.15,0,1);at(430,GY+90,2.9,()=>hero({...HP_.dead,x:0,sw:1.5},T12()));embers(16,['#ffd0a0','#fff0d0'],.4)},
 brise:t=>{c.fillStyle='#f3d9c4';c.fillRect(-90,-90,W+180,H+180);const f=ei((t-1.3)/1.3);for(const r of[0,1])at(W/2+(r?1:-1)*(eo((t-1)/.2)*30+f*260),H*.43+f*1500,5.4,()=>{c.beginPath();c.moveTo(CRACK[0][0],-150);CRACK.forEach(q=>c.lineTo(q[0],q[1]));c.lineTo(CRACK[7][0],150);c.lineTo(r?150:-150,150);c.lineTo(r?150:-150,-150);c.closePath();c.clip();maskAt(8,0,0,1,0,0,0)},(r?1:-1)*f*.9)},
 aube:t=>{back(5,1.25-t*.025,0,t*10);const g=c.createRadialGradient(560,GY-470,60,560,GY-470,900);g.addColorStop(0,'rgba(255,240,200,.75)');g.addColorStop(1,'rgba(255,220,170,0)');c.fillStyle=g;c.fillRect(-90,-90,W+180,H+180);ground('#4a2440',GY+20);const k=T12()*4;at(540+t*24,GY+70,Math.max(1,2.2-t*.16),()=>hero({...HP_.rest,x:0,h:86+Math.abs(sin(k))*5,fF:[sin(k)*30,0],fB:[-sin(k)*30,0]},T12()));for(let i=0;i<30;i++){const x=W+80-((rnd(i+9)*1500+T*180*(.6+rnd(i)))%1300),y=(rnd(i+77)*H+T*90*(.4+rnd(i+3)))%H;poly([[x-9,y],[x,y-5],[x+9,y],[x,y+5]],'#ffd0d8')}},
 eclats:t=>{c.fillStyle='#07050b';c.fillRect(-90,-90,W+180,H+180);embers(20,['#5a1020','#8c1d36'],.5);for(let i=0;i<9;i++){const f=ei((t-.9-i*.12)/1.3);maskAt(i,W/2+(i%3-1)*300+f*(i%3-1)*90,H*.27+Math.floor(i/3)*330+f*1300,1.75,(i%2?1:-1)*(.08+f*1.4),0,cl(t*1.6-i*.08))}},
 atelier:t=>{back(15,1.25-t*.03,0,t*8);dim(.25);for(let i=0;i<5;i++){const x=130+i*205,s=1+rnd(i)*.4,y=H*.3+rnd(i+4)*220,r=sin(T*.9+i)*.09;c.strokeStyle='#1a0a08';c.lineWidth=5;c.beginPath();c.moveTo(x,-20);c.lineTo(x,y-70*s);c.stroke();maskAt([15,9,12,10,13][i],x,y,s,r)}embers(14,['#ffd08a','#ffb04a'],.4)},
 sept:t=>{c.fillStyle='#07050b';c.fillRect(-90,-90,W+180,H+180);embers(24,['#7a4a1a','#c98a3a'],.6);for(let i=0;i<7;i++){const a=i/7*TAU-Math.PI/2+t*.06,k=eo((t-.15-i*.2)/.3);if(k>0)maskAt(9+i,W/2+cos(a)*340,H*.43+sin(a)*520,1.5+(1-k)*1.5,sin(T+i)*.08,0,0,k)}if(t>1.8)at(W/2,H*.43+230,2.1,()=>hero({...HP_.rest,x:0},T12()))},
 aveu:t=>{back(15,1.3);dim(.5);maskAt(15,W/2,H*.43,5.4+t*.15,sin(T)*.02,.3+.3*Math.abs(sin(T*6)),eo((t-.8)/.3))},
 commande:t=>{back(15,1.15,-t*12);dim(.3);ground('#120805',GY+20);at(330,GY+80,2.8,()=>hero({...HP_.rest,x:0},T12()));const o=MV;MV=MASKS[15];at(810,GY+80,2.4,()=>monster({...MP.idle,x:0},T12(),-1));MV=o;embers(14,['#ffd08a','#ffb04a'],.5)}};
Object.assign(SHOT,{
 ramasse:t=>{back(5,1.2,0,-t*6);ground('#4a2440',GY+40);for(let i=0;i<7;i++)maskAt([0,3,5,10,13,18,20][i],150+i*135,GY+70+(i%2)*60,.62,(rnd(i)-.5)*2.4,0,1);at(500,GY+110,2.7,()=>hero({...HP_.dead,x:0,sw:1.5,head:.6},T12()));embers(10,['#ffd0a0','#fff0d0'],.3)},
 montee:t=>{back(21,1.12,-t*10,t*14);ground(PAL[21][5],GY+30);const k=T12()*4.4,p={...HP_.rest,x:0,h:84+Math.abs(sin(k))*5,fF:[sin(k)*32,-Math.max(0,cos(k))*12],fB:[-sin(k)*32,-Math.max(0,-cos(k))*12],tor:.24,wind:1.5};at(330+t*70,GY+80-t*9,2.5,()=>hero(p,T12()));neige(80,1.3)},
 six:t=>{c.fillStyle='#0a1020';c.fillRect(-90,-90,W+180,H+180);neige(50,.6);for(let i=0;i<6;i++){const k=eo((t-.2-i*.22)/.35);if(k>0)maskAt(21+i,W/2+(i%2?1:-1)*(230-(i>3?60:0)),H*.24+Math.floor(i/2)*400,1.75+(1-k)*1.4,sin(T+i)*.06,0,0,k)}},
 verdict:t=>{back(26,1.35);dim(.3);maskAt(26,W/2,H*.43,5.2+t*.16,sin(T)*.02,.1,eo((t-1.2)/.4)*.9);neige(40,.5)},
 depose:t=>{back(26,1.18,0,-t*10);ground('#8a5230',GY+30);for(let i=0;i<9;i++)maskAt(i*3,200+i*86,GY-6-(i%2)*16,.5,(rnd(i+2)-.5)*.5,0,1);at(540,GY+110,2.7,()=>hero({...HP_.dead,x:0,sw:1.55},T12()));neige(40,.5)},
 dort:t=>{back(22,1.3-t*.03,0,t*12);dim(.18);ground('#6a4424',GY+30);const p={...HP_.rest,x:0,h:26,tor:-.22,head:.35,hF:[22,40],hB:[-14,44],fF:[64,0],fB:[40,0],sw:1.5,two:0,wind:.4};at(520,GY+80,2.8,()=>hero(p,T12()*.4));neige(60,.4)}});
function neige(n,v=1){c.fillStyle='rgba(255,255,255,.85)';c.beginPath();for(let i=0;i<n;i++){const s=3+rnd(i)*8,x=(rnd(i+9)*1300+sin(T*.8+i)*50+T*60*v)%1200-60,y=(rnd(i+77)*H+T*v*(130+rnd(i)*190))%H;c.moveTo(x+s,y);c.arc(x,y,s,0,TAU)}c.fill()}
const CINE={a:{n:'Le village',s:[['feu',3.6,'Cette nuit-là, le village a brûlé.'],['sourire',3.2,'Au milieu des flammes, quelqu’un souriait.'],['marche',3.6,'Depuis, je chasse ceux qui portent un masque.'],['neuf',4,'Ils sont neuf.'],['oeil',3,'Ce soir, je les brise tous.']]},
 b:{n:'Le neuvième',s:[['genou',3.6,'Le neuvième masque… c’était moi.'],['respire',3.6,'Il est brisé. Et pourtant, il respire.'],['porte',3.4,'Il veut que je recommence. Que j’oublie.']]},
 d:{n:'L’atelier',s:[['eclats',3.6,'Neuf masques brisés. Ils ne reviendront pas.'],['atelier',3.6,'Mais un masque ne naît pas tout seul.'],['sept',4,'Ils sont sept à les avoir fabriqués.'],['oeil',3.2,'Cette nuit, je remonte jusqu’à eux.']]},
 f:{n:'La commande',s:[['aveu',3.6,'Le Sculpteur a parlé avant de tomber.'],['commande',3.8,'« Neuf masques. Un seul client. Toi. »'],['oeil',3.2,'Alors c’est moi qui ai tout commencé.'],['feu',4,'La réponse est là où tout a brûlé.']]},
 c:{n:'L’aube',s:[['pose',3.8,'Trois nuits pour me souvenir d’eux.'],['brise',3,'Cette fois, je ne le remettrai pas.'],['aube',5,'Le jour se lève. Il me reste à les porter.']]},
 g:{n:'La montagne',s:[['ramasse',3.8,'Au matin, j’ai ramassé tous les morceaux.'],['montee',3.8,'Là-haut, un temple garde ce que les hommes regrettent.'],['six',4,'Six gardiens. On n’y dépose rien sans leur accord.'],['oeil',3,'Je n’y vais pas pour gagner.']]},
 h:{n:'Le verdict',s:[['verdict',4,'« Coupable. Et vivant. Porte les deux. »'],['depose',4,'Il ne m’a pas pardonné. Il m’a laissé passer.'],['dort',6.5,'FIN']]}};
function cine(id,next){save.cin[id]=1;store();CN={id,i:0,t:0,next};ptr=null;Snd.mood('calm')}
function cineNext(all){const q=CN;if(!all&&++q.i<CINE[q.id].s.length){q.t=0;Snd.play('boom',.35);return}CN=null;q.next()}
function cineStep(rd){T+=rd;CN.t+=rd;if(CN.t>CINE[CN.id].s[CN.i][1])cineNext()}
function drawCine(){const[k,d,s]=CINE[CN.id].s[CN.i],t=CN.t;c.save();SHOT[k](t);c.restore();c.globalAlpha=1;c.fillStyle='#000';c.fillRect(-90,-90,W+180,90+H*.085);c.fillRect(-90,H*.86,W+180,H*.2);
 const a=cl(t*2.5)*cl((d-t)*4);c.globalAlpha=a;if(s==='FIN')txt('終',W/2,H*.3,300,'#fff','center',700,FJ,26);txt(s,W/2,H*.915,s.length>38?43:50,'#fff','center',500,FJ);c.globalAlpha=1;const f=cl(1-t*4)+cl(1-(d-t)*5);if(f>0){c.fillStyle=`rgba(0,0,0,${cl(f)})`;c.fillRect(-90,-90,W+180,H+180)}
 btn(W-330,H-108,280,76,'Passer',()=>cineNext(1),{c:'rgba(60,40,60,.6)',z:38,t:'#cfc4d8'})}
