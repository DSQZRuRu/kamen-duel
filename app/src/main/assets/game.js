'use strict';
/* KAMEN DUEL : taper = parer, glisser = esquiver / trancher. */
const cvs=document.getElementById('g'),main=cvs.getContext('2d',{alpha:false});c=main;
const N=window.Android||null,VER=N?N.version():'dev';
const save=Object.assign({best:0,night:0,snd:true,vib:true,flash:true,tut:{},wins:0,ash:0,perm:{},skins:[0],skin:0,ach:{},wpn:0,wpns:[0],fur:0,furs:[0],fail:0,renv:0,sig:0,off:0,cin:{},met:{},rk:{},mis:null,run:null,tour:0,day:{},tot:0,holds:0,lan:0},(()=>{try{return JSON.parse(localStorage.kamen||'{}')}catch(e){return{}}})());
const store=()=>{try{localStorage.kamen=JSON.stringify(save)}catch(e){}};
Snd.set(save.snd);
const buzz=ms=>{if(save.vib&&N)N.vibrate(ms)};
/* ---------- ecran ---------- */
let SC=1,OX=0,GY=1500;
const newCv=(w,h)=>{const k=document.createElement('canvas');k.width=Math.ceil(w);k.height=Math.ceil(h);return k};
function resize(){const w=innerWidth||360,h=innerHeight||780,d=Math.min(window.devicePixelRatio||1,(save.q||900)/w);cvs.width=Math.round(w*d);cvs.height=Math.round(h*d);
  SC=cvs.width/W;H=cvs.height/SC;OX=0;if(H<1680){H=1680;SC=cvs.height/H;OX=(cvs.width-W*SC)/2}GY=Math.round(H*.665);BG={};}
let BG={};
const PAL=[['#0b0a1e','#3a1233','#8c1d36','255,70,50',['#ffb38a','#f5503c','#b3162f'],'#4a1836','#1c0a20'],
 ['#04101f','#0d2a4a','#1c5a86','70,170,255',['#e6f6ff','#79b8e8','#2a5f9e'],'#17395a','#081626'],
 ['#12061f','#3b1259','#8a2f86','255,150,240',['#ffe3a8','#f0a03c','#a8357a'],'#45194f','#1a0922'],
 ['#0d0410','#34102c','#7d2350','255,120,180',['#fff0f6','#f3a6c4','#9a3566'],'#43182f','#190811'],
 ['#04130f','#0c3a33','#1e7560','90,255,200',['#e9fff2','#7fd6b2','#23705f'],'#154a3e','#071d18'],
 ['#140a26','#4a2458','#c2586a','255,190,150',['#fff6e0','#ffc79a','#e0708a'],'#5a2a4e','#200d24'],
 ['#04060f','#101a3c','#2a3f80','130,170,255',['#dfe8ff','#8ea6e6','#33468f'],'#1b2750','#090d20'],
 ['#170a05','#4d1c0c','#b0561b','255,180,70',['#fff0b8','#ffbb45','#c9521c'],'#5a2a12','#220e07'],
 ['#050507','#25060d','#6d0716','255,30,50',['#2a0a12','#14040a','#050105'],'#3a0a15','#120307']];
function bg(p){if(BG[p])return BG[p];const P=PAL[p],R=.6,k=newCv(W*R,H*R),x=k.getContext('2d'),old=c;x.scale(R,R);c=x;
  let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,P[0]);g.addColorStop(.42,P[1]);g.addColorStop(.68,P[2]);g.addColorStop(1,P[6]);x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<90;i++){x.fillStyle=`rgba(255,240,235,${.15+.5*rnd(i)})`;x.fillRect(rnd(i+1)*W,rnd(i+200)*H*.42,3,3)}
  const mx=560,my=GY-470,r=430;g=x.createRadialGradient(mx,my,r*.9,mx,my,r*1.75);g.addColorStop(0,`rgba(${P[3]},.55)`);g.addColorStop(1,`rgba(${P[3]},0)`);x.fillStyle=g;x.fillRect(0,0,W,H);
  g=x.createLinearGradient(0,my-r,0,my+r);P[4].forEach((q,i)=>g.addColorStop(i/2,q));x.fillStyle=g;x.beginPath();x.arc(mx,my,r,0,TAU);x.fill();x.save();x.clip();for(let i=0;i<30;i++){x.fillStyle=`rgba(60,5,40,${.04+rnd(i)*.08})`;x.beginPath();x.ellipse(mx-r+rnd(i+50)*r*2,my-r+rnd(i+90)*r*2,20+rnd(i+7)*110,14+rnd(i+3)*60,rnd(i)*3,0,TAU);x.fill()}x.restore();
  if(p===PAL.length-1){x.strokeStyle='#ff3048';x.lineWidth=9;x.beginPath();x.arc(mx,my,r,0,TAU);x.stroke()}
  for(let i=0;i<8;i++){x.fillStyle=`rgba(20,8,28,${.3+rnd(i+4)*.4})`;x.beginPath();x.ellipse(rnd(i+p*3)*W,my-300+i*85,200+rnd(i+9)*240,8+rnd(i+2)*14,0,0,TAU);x.fill()}
  for(let l=0;l<2;l++){if(l)PLACE[p](GY-40,P);x.fillStyle=l?P[6]:P[5];x.beginPath();x.moveTo(0,H);for(let i=0;i<=W;i+=20){const u=i*.006+p*2;x.lineTo(i,GY-95+l*48-sin(u+l*2)*42-sin(u*2.7+l)*18)}x.lineTo(W,H);x.fill()}
  // herbes : 8 images par couche, en boucle
  const gr=[];for(let l=0;l<3;l++){const gh=[110,150,230][l],fr=[];for(let f=0;f<8;f++){const q=newCv(W*R,(gh+30)*R),y=q.getContext('2d');y.scale(R,R);y.fillStyle=[P[6],P[5],P[6]][l];y.beginPath();const n=[170,190,150][l];
    for(let i=0;i<n;i++){const X=rnd(i+l*300)*(W+120)-30,hh=gh*(.4+rnd(i+500+l)*.6),b=(sin(f/8*TAU+X*.012)*.2-.36)*hh,w=4+rnd(i+30)*6;y.moveTo(X-w,gh+30);y.quadraticCurveTo(X+b*.25,gh+30-hh*.55,X+b,gh+30-hh);y.quadraticCurveTo(X+b*.35+w,gh+30-hh*.5,X+w,gh+30)}y.fill();fr.push(q)}gr.push(fr)}
  const v=newCv(W*.25,H*.25),w=v.getContext('2d');w.scale(.25,.25);g=w.createRadialGradient(W/2,H*.48,500,W/2,H*.5,H*.62);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(3,0,10,.72)');w.fillStyle=g;w.fillRect(0,0,W,H);
  c=old;BG={[p]:{k,gr,v}};return BG[p]}
/* ---------- contenu ---------- */
const FOES=[
 {n:'LE SOURIANT',sig:['MILLE GRIFFES','qpqqp','griffes'],k:'微笑',hp:105,m:1,w:.92,cb:['p','p','pp','r','pr','ppp'],say:'« Tu n’as pas toujours porté ce sabre. »'},
 {n:'LE PLEUREUR',sig:['DÉLUGE','tttttt','pluie'],k:'涙',hp:150,m:1,w:.82,cb:['pq','dp','r','t','pqq','tt','rp','ppr'],say:'« Le village brûlait. Toi, tu souriais. »'},
 {n:'LE RIEUR',sig:['GRAND FINAL','qdqdq','fete'],k:'哄笑',hp:195,m:1,w:.74,cb:['qq','dpq','ttt','rq','pqqr','ttq','qqd'],say:'« Tant de masques. Un seul visage. »'},
 {n:'LA VEUVE',sig:['LE VOILE','pqpfq','voile'],k:'喪',hp:215,m:1,w:.74,cb:['fp','pfq','ttt','rq','fr','ttr','ppfq','qfd'],say:'« Il ne m’a jamais dit ton nom. »'},
 {n:'L’AVEUGLE',sig:['NUIT NOIRE','dqpdq','noir'],k:'盲目',hp:235,m:1,w:.69,cb:['d','dq','qqq','rr','dqr','qdq','fdq'],say:'« Même sans yeux, je t’ai reconnu. »'},
 {n:'LE RENARD',sig:['SEPT REFLETS','fqfpq','copies'],k:'狐',hp:230,m:1,w:.74,hid:1,cb:['p','qp','fq','pr','fpf','qqp','rfq'],say:'« Tu mens encore mieux que moi. »'},
 {n:'LE MOINE',sig:['TONNERRE','qhqh','foudre'],k:'雷',hp:255,m:1,w:.7,cb:['h','ph','hq','rh','qqh','hr'],say:'« La foudre se souvient de toi. »'},
 {n:'LE ROI',sig:['SENTENCE','rqrqr','griffes'],k:'王',hp:200,m:2,w:.63,cb:['pqq','qqrq','drq','qqqq','rdr','hqq','fqr'],say:'« Retire-le. Et regarde. »'},
 {n:'TOI',sig:['TOUT CE QUE TU SAIS','qrtfdq','copies'],k:'己',hp:230,m:2,w:.57,cb:['qqq','dqqr','rqrq','tttt','qqqqq','ddq','ttr','hqr','fqfq'],say:'« …Moi ? »',dbl:1}];
const UPS=[['vie','Cœur de cendre','+1 vie, et tu te soignes'],['lame','Lame longue','Tes coups font +35 % de dégâts'],['oeil','Œil calme','Parade parfaite plus facile'],['fury','Rage froide','La fureur monte 40 % plus vite'],
 ['contre','Contre','Parades parfaites : +60 % de dégâts'],['souffle','Second souffle','L’ennemi reste ouvert plus longtemps'],['brume','Pas de brume','Une esquive réussie charge la fureur'],['garde','Garde de fer','Ignore un coup par duel'],['soif','Soif','Chaque masque brisé te soigne'],['phenix','Phénix','Reviens une fois d’entre les morts'],
 ['croc','Croc','1 coup sur 6 fait triple dégâts'],['sursis','Dernier souffle','À 1 vie : +50 % de dégâts'],['sang','Pacte de sang','Soigne 1 vie tous les 30 de combo'],['bourreau','Bourreau','Masque exposé dès 15 % de garde'],['avide','Avide','+40 % de cendres'],['echo','Écho','Un parfait sur deux frappe deux fois']];
const FUS=[['foudre','Foudre','echo','contre','La foudre tombe tous les 3 parfaits'],['vampire','Vampire','soif','sang','Chaque masque brisé te soigne entièrement'],['instant','Instant','oeil','brume','Une esquive ralentit le temps 2 secondes'],['ouragan','Ouragan','lame','souffle','Chaque faille touchée frappe deux fois'],['furie','Furie','fury','sursis','Après une fureur, la jauge reste à 40 %'],['ame','Armure d’âme','garde','vie','Bloque 2 coups par duel au lieu d’un']];
const CUR=[['vite','Sang pressé','Ennemis 8 % plus rapides'],['dur','Peau de pierre','Ennemis : +30 % de garde'],['court','Souffle court','Ouvertures 18 % plus courtes'],['brume','Brouillard','Les cercles s’effacent'],['chair','Chair fragile','Une vie maximum en moins']];
const CU=k=>G.cu&&G.cu[k]||0;
/* ---------- progression ---------- */
const PERM=[['coeur','Cœur','+1 vie au départ',[300,900]],['lame','Tranchant','+7 % de dégâts',[60,120,220,360,540]],['regard','Regard','Parade parfaite plus facile',[60,120,220,360,540]],['braise','Braise','La fureur monte 10 % plus vite',[60,120,220,360,540]],['fortune','Fortune','+15 % de cendres',[80,160,280,440,640]],['destin','Destin','4 dons au choix au lieu de 3',[500]]];
const ACH=[['un','Premier masque','Brise un masque'],['pur','Intouchable','Gagne un duel sans être touché'],['dix','Métronome','10 parades parfaites de suite'],['c50','Danse','Combo de 50'],['c150','Tempête','Combo de 150'],['rage','Colère','4 fureurs en une partie'],['foudre','Paratonnerre','Tiens 20 attaques bleues'],['nuit1','…Moi ?','Termine la nuit 1'],['nuit3','Insomnie','Termine la nuit 3'],['t10','Ascension','10 masques dans la tour'],['t25','Vertige','25 masques dans la tour'],['jour','Quotidien','5 masques dans un défi du jour'],['cinq','Mille lames','500 parades au total'],['mode','Garde-robe','Possède 4 styles'],['faille','Chirurgien','100 failles touchées'],['elite','Téméraire','3 ennemis enragés en une partie'],['sign','Briseur','Brise 10 attaques signature'],['fusion','Alchimie','Obtiens une fusion'],['maudit','Maudit','5 malédictions en une partie'],['renvoi','Boomerang','Renvoie 50 projectiles'],['perf','Perfection','Note S contre les 9 masques'],['lan','Main sûre','Épreuve des lanternes sans une erreur'],['lueur','Porteur de feu','60 lanternes en entraînement']];
const MODS=[{n:'VERRE',one:1},{n:'TEMPÊTE',sp:.86},{n:'GÉANTS',hp:1.5},{n:'FRÉNÉSIE',sp:.93,hp:1.15}];
const WPN=[['Sabre',0,'Équilibré',{},{n:6,d:1}],['Lames jumelles',200,'10 coups rapides, plus légers',{len:.7,twin:1},{n:10,d:.72,l:.07,o:.5}],['Odachi',350,'4 coups énormes',{len:1.4,wid:1.5},{n:4,d:1.65}],['Croissant',500,'Parades parfaites ×1,9',{len:.95,wid:1.3,bend:34},{n:5,d:.85,p:1.9}]];
const FUR=[['Tempête',0,'Garde ennemie : -30 %'],['Temps mort',250,'Le monde ralentit 6 secondes'],['Renaissance',400,'+1 vie, garde ennemie : -15 %']];
const wp=()=>WPN[save.wpn][4];
const M_=k=>save.perm[k]||0,rage=()=>1+.4*U('fury')+.1*M_('braise');
const dayN=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const R=()=>{if(!G.seed)return Math.random();G.seed=(G.seed*48271+11)%2147483647;return G.seed/2147483647};
let sel=save.night,ghosts=[],gT=0,gN=0;
const ghost=()=>{gT=.16;gN=1};
const setSkin=()=>{HERO0=HERO0||{...HERO};Object.assign(HERO,HERO0,{len:1,wid:1,bend:0,twin:0},SKINS[save.skin][2],WPN[save.wpn][3])};let HERO0=null;setSkin();
function pick(){const last=G.f?G.i:-1,n=FOES.length;if(G.fl%8===7)return n-1;let k;do k=Math.floor(R()*Math.min(n-1,3+G.fl));while(k===last);return k}
function ach(k){if(save.ach[k])return;save.ach[k]=1;save.ash+=40;const a=ACH.find(x=>x[0]===k);toast={s:'Succès : '+a[1],t:0};Snd.play('heal',.8);store()}
let toast=null;
function combo_(){if(G.combo>=50)ach('c50');if(G.combo>=150)ach('c150');if(U('sang')&&Math.floor(G.combo/30)>(G.sg||0)){G.sg=Math.floor(G.combo/30);G.hp=Math.min(G.mx,G.hp+1);pop('+1 VIE',{c:'#ff7a8a',z:60,y:GY-860})}if(G.combo<30)G.sg=0}
const open=s=>{G={s,t:0}};
function menu(s){c.drawImage(bg(0).k,-12,-12,W+24,H+24);dim(.8);const T0={forge:'FORGE',style:'STYLE',succes:'SUCCÈS',armes:'ARMES',duels:'DUELS',missions:'MISSIONS'}[s];txt(T0,W/2,190,110,'#fff','center',900);txt(save.ash+' cendres',W/2,256,46,'#ffb37a','center',700);const av=H-420,row=(n)=>Math.min(200,av/n);
  if(s==='forge')PERM.forEach((p,i)=>{const h=row(6),y=300+i*h,l=M_(p[0]),co=p[3][l],ok=co!=null&&save.ash>=co;poly([[74,y],[1010,y],[996,y+h-16],[60,y+h-16]],'#1b0e1e');txt(p[1],110,y+h*.38,52,'#fff','left',900);txt(p[2],110,y+h*.68,36,'#cfc4d8','left',500);for(let j=0;j<p[3].length;j++)limb([480+j*34,y+h*.3],[480+j*34,y+h*.3],10,10,j<l?'#ffb03a':'#3a2a40');
    if(co==null)txt('MAX',880,y+h*.54,48,'#ffb03a','center',900);else btn(770,y+h*.2,210,h*.5,''+co,()=>{if(ok){save.ash-=co;save.perm[p[0]]=l+1;Snd.play('heal',1);store()}else Snd.play('early')},{c:ok?'#e3202f':'#33202c',z:48,t:ok?'#fff':'#8b7a88'})});
  if(s==='style')SKINS.forEach((k,i)=>{const h=row(7),y=290+i*h,own=save.skins.includes(i),on=save.skin===i,ok=save.ash>=k[1];poly([[74,y],[1010,y],[996,y+h-14],[60,y+h-14]],on?'#3a1428':'#1b0e1e');c.save();c.beginPath();c.rect(70,y,250,h-14);c.clip();c.translate(215,y+h*1.02);const z=h/178;c.scale(z,z);const o={...HERO};Object.assign(HERO,HERO0,k[2]);hero({...HP_.rest,x:0,sw:-.9},Math.floor(T*12)/12);Object.assign(HERO,o);c.restore();txt(k[0],360,y+h*.55,56,'#fff','left',900);
    btn(740,y+h*.2,240,h*.5,on?'PORTÉ':own?'PORTER':''+k[1],()=>{if(!own){if(!ok){Snd.play('early');return}save.ash-=k[1];save.skins.push(i);if(save.skins.length>=4)ach('mode')}save.skin=i;setSkin();Snd.play('slash',.7);store()},{c:on?'#5a3a20':own||ok?'#e3202f':'#33202c',z:42})});
  if(s==='missions')save.mis.forEach((m,i)=>{const d=MIS[m.i],y=310+i*250,k=m.n/d[2];poly([[74,y],[1010,y],[990,y+225],[54,y+225]],'#1b0e1e');txt(d[1],110,y+80,52,'#fff','left',900);poly([[110,y+125],[760,y+125],[754,y+155],[104,y+155]],'#3a2a40');if(k>0)poly([[110,y+125],[110+650*k,y+125],[104+650*k,y+155],[104,y+155]],'#ffb03a');txt(m.n+' / '+d[2],800,y+155,46,'#ffe07a','left',800);txt('+ '+d[3]+' cendres',110,y+203,38,'#ffb37a','left',600)});
  if(s==='missions')txt('Une mission finie est remplacée aussitôt.',W/2,1110,38,'#9a8fa6','center',500),btn(90,1170,900,130,'Épreuve des lanternes',()=>trial(1),{z:56}),txt(save.lan?'Record : '+save.lan+' lanternes':'Trois erreurs et c’est fini',W/2,1355,40,'#ffe07a','center',700);
  if(s==='duels'){const h=Math.min(150,(av-210)/9);FOES.forEach((f,i)=>{const y=290+i*h,ok=save.met[i],k=save.rk[i];poly([[74,y],[1010,y],[996,y+h-12],[60,y+h-12]],'#1b0e1e');if(ok)maskAt(i,140,y+h*.46,h/210,0);txt(ok?f.n:'???',215,y+h*.6,50,ok?'#fff':'#6a5c72','left',900);if(k)txt(k,690,y+h*.68,84,RC[k],'center',900);if(ok)btn(760,y+h*.16,220,h*.58,'Dojo',()=>dojo(i),{c:'#e3202f',z:42})});
    const y=290+9*h+60;txt('HISTOIRE',W/2,y,46,'#ffe07a','center',900);['a','b','c'].forEach((k,i)=>{const ok=save.cin[k];btn(74+i*316,y+24,300,96,ok?CINE[k].n:'???',()=>{if(ok)cine(k,()=>{})},{c:ok?'#4a1836':'#1a1020',z:40,t:ok?'#fff':'#6a5c72'})})}
  if(s==='armes')[...WPN,...FUR].forEach((k,i)=>{const w=i<4,j=w?i:i-4,L=w?'wpns':'furs',K=w?'wpn':'fur',h=Math.min(190,(av-90)/7),y=290+i*h+(w?0:90),own=save[L].includes(j),on=save[K]===j,ok=save.ash>=k[1];if(i===4)txt('FUREUR',W/2,y-24,52,'#ffe07a','center',900);poly([[74,y],[1010,y],[996,y+h-14],[60,y+h-14]],on?'#3a1428':'#1b0e1e');
    if(w){c.save();c.translate(150,y+h*.68);const z=h/190;c.scale(z,z);const o=HC;HC={...HERO,len:1,wid:1,bend:0,twin:0,...k[3]};blade([0,0],-.5,q=>q);if(HC.twin)blade([26,14],-.5,q=>q);HC=o;c.restore()}else txt(['嵐','止','生'][j],165,y+h*.62,76,on?'#ffe07a':'#ff6a6a','center',700,FJ);
    txt(k[0],330,y+h*.4,50,'#fff','left',900);txt(k[2],330,y+h*.72,33,'#cfc4d8','left',500);
    btn(800,y+h*.2,180,h*.5,on?'PRIS':own?'PRENDRE':''+k[1],()=>{if(!own){if(!ok){Snd.play('early');return}save.ash-=k[1];save[L].push(j)}save[K]=j;setSkin();Snd.play('slash',.7);store()},{c:on?'#5a3a20':own||ok?'#e3202f':'#33202c',z:38})});
  if(s==='succes')ACH.forEach((a,i)=>{const h=Math.min(130,av/ACH.length),y=290+i*h,ok=save.ach[a[0]],z=Math.min(1,h/92);c.globalAlpha=ok?1:.45;poly([[74,y],[1010,y],[1000,y+h-10],[64,y+h-10]],ok?'#3a1428':'#1b0e1e');star(120,y+h*.46,26*z,ok?'#ffb03a':'#5a4860');txt(a[1],175,y+h*.42,42*z,'#fff','left',900);txt(a[2],175,y+h*.76,32*z,'#cfc4d8','left',500);c.globalAlpha=1});
  btn(290,H-118,500,96,'Retour',home,{c:'#4a1836',z:48})}
function weather(pi){const k=[0,1,0,2,3,0,4,5,5][pi],C=PAL[pi][4][1];
  if(k===1||k===4){c.strokeStyle=k===4?'rgba(190,210,255,.5)':'rgba(170,215,255,.38)';c.lineWidth=3;c.beginPath();for(let i=0;i<70;i++){const y=(rnd(i+7)*H+T*(1900+rnd(i)*900))%(H+200)-100,x=(rnd(i+3)*1400-y*.16+1400)%1400-100;c.moveTo(x,y);c.lineTo(x-13,y+70+rnd(i)*50)}c.stroke();
    if(k===4&&save.flash){const q=(T+1.5)%6.5;if(q<.28){c.fillStyle=`rgba(200,215,255,${.3*(1-q/.28)})`;c.fillRect(-90,-90,W+180,H+180);const X=200+rnd(Math.floor(T/6.5))*700;c.strokeStyle='#eaf2ff';c.lineWidth=9*(1-q/.28);c.beginPath();c.moveTo(X,-20);for(let i=1;i<9;i++)c.lineTo(X+(rnd(i+Math.floor(T/6.5)*9)-.5)*170,i*(GY-150)/8);c.stroke()}}return}
  if(k===2){c.fillStyle='rgba(255,240,248,.8)';c.beginPath();for(let i=0;i<60;i++){const s=3+rnd(i)*8,x=(rnd(i+9)*1300+sin(T*.8+i)*60+T*40)%1200-60,y=(rnd(i+77)*H+T*(90+rnd(i)*140))%H;c.moveTo(x+s,y);c.arc(x,y,s,0,TAU)}c.fill();return}
  if(k===3){for(let i=0;i<26;i++){const x=rnd(i)*W+sin(T*.7+i*2)*90,y=GY-60-rnd(i+4)*620+cos(T*.9+i)*50,a=.5+.5*sin(T*2.4+i*1.7);c.globalAlpha=a*.25;limb([x,y],[x,y],17,17,'#baffdf');c.globalAlpha=a;limb([x,y],[x,y],5,5,'#f0fff8')}c.globalAlpha=1;return}
  if(k===5){for(let i=0;i<44;i++){const y=H-((rnd(i+7)*H+T*(120+rnd(i)*260))%H),x=rnd(i+2)*W+sin(T*1.4+i)*50,s=3+rnd(i+5)*6;c.globalAlpha=cl(y/H*1.3);poly([[x-s,y],[x,y-s*1.5],[x+s,y],[x,y+s*1.5]],i%3?'#ff8a3a':'#ffd27a')}c.globalAlpha=1;return}
  for(let i=0;i<22;i++){const s=6+rnd(i)*12,x=W+80-((rnd(i+9)*1500+T*300*(.6+rnd(i)))%1300),y=(rnd(i+77)*H+T*110*(.4+rnd(i+3)))%H;c.save();c.translate(x,y);c.rotate(T*3*(rnd(i)-.3)+i);c.scale(1,.35+.65*Math.abs(sin(T*4+i)));poly([[-s,0],[0,-s*.5],[s,0],[0,s*.5]],C);c.restore()}}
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
function dojo(i){newRun(0,'dojo');foe(i);pop('DOJO : tu ne peux pas mourir',{y:GY-900,d:1.6,z:60,c:'#ffe07a'})}
function newRun(night,mode='hist'){G={s:'fight',t:0,i:0,night,n0:night,mode,fl:0,ncu:0,cu:{},kills:0,hits:0,row:0,furies:0,seed:mode==='jour'?dayN():0,mod:mode==='jour'?MODS[dayN()%MODS.length]:null,score:0,combo:0,maxc:0,hp:3,mx:3,fury:0,u:{},par:0,perf:0,phenix:0};G.mx=G.hp=3+M_('coeur');if(G.mod&&G.mod.one)G.mx=G.hp=1;H1.p=clone(HP_.rest);foe(mode==='hist'?0:pick())}
function cont(){const o=save.run;G={...JSON.parse(JSON.stringify(o)),s:'fight',t:0,hits:0,row:0,seed:0,mod:null,elN:o.el};H1.p=clone(HP_.rest);foe(o.i)}
function drop(){G={...save.run,mod:null};end();const n=G.ash;home();toast={s:'+ '+n+' cendres',t:0}}
function foe(i){rets=[];const F=FOES[i];G.i=i;G.f={...F,mi:0,ms:F.m,hpM:F.hp*(G.mode==='hist'?Math.pow(1.22,G.night):1+.17*G.night),p:clone((F.dbl?DP:MP).out),tg:null,sp:5,st:'in',t:0,q:[],op:0,last:'',hurt:0,crack:0};G.f.w*=Math.pow(G.mode==='hist'?.93:.875,G.night)*(G.mod&&G.mod.sp||1);G.f.hpM*=G.mod&&G.mod.hp||1;G.f.w*=Math.pow(.92,CU('vite'));G.f.hpM*=1+.3*CU('dur');if(CU('brume'))G.f.hid=1;if(G.elN){G.f.el=1;G.f.hpM*=1.3;G.f.w*=.92;G.elN=0}G.hits=0;G.p0=G.par;G.q0=G.perf;if(G.mode!=='dojo')save.met[i]=1;Snd.rate(.94+.022*i);if(G.mode==='tour'&&G.fl===0||G.mode==='jour'&&G.fl===0)pop(G.mode==='tour'?'TOUR SANS FIN':'DÉFI : '+G.mod.n,{y:GY-900,d:1.6,z:66,c:'#ffe07a'});G.f.po=G.f.hpM;G.f.tg=D_().idle;MV=MASKS[i];G.guard=G.u.ame?2:G.u.garde?1:0;G.s='fight';G.t=0;pose(HP_.idle,8);G.locked=0;G.inv=0;if(G.kills>0&&G.mode!=='jour'){G.sv=1;const o={};for(const k of['i','night','n0','mode','fl','kills','furies','score','combo','maxc','hp','mx','fury','u','par','perf','phenix','eb','els','sg','sv','cu','ncu','rt'])o[k]=G[k];o.el=G.f.el?1:0;save.run=JSON.parse(JSON.stringify(o))}store();bg(i);Snd.boss(i>=FOES.length-2||G.f.el);Snd.mood('fight');Snd.play('boom',.7)}
const pose=(p,sp=30,back=0)=>{H1.tg=p;H1.sp=sp;H1.back=back};
const U=k=>G.u[k]||0;
/* ---------- combat ---------- */
function combo(){const f=G.f;let s;f.sa=0;const sg=!f.sd&&save.tut.x&&f.po<f.hpM*.55;if(sg){f.sd=f.sa=1;f.sh=0;s=f.sig[1]}else do s=f.cb[Math.floor(R()*f.cb.length)];while(s===f.last&&f.cb.length>1);
  if(sg);else if(G.i===0&&!save.tut.p)s='p';else if(G.i===0&&!save.tut.r)s='r';f.last=s;let t=f.t+(sg?1.25:.12)+(s[0]==='t'?.45:0);if(sg){f.sT=t;f.tg=D_().w[2];f.sp=9;Snd.play('fury',.7,.7);Snd.play('boom',.6);shake=24;buzz(40)}f.q=[];f.st='atk';
  for(const k of s){const w=f.w*({p:1,q:.6,d:1.5,r:1.12,h:1.1,f:.9,t:.52}[k]);t+=w;f.q.push({k,T:t,W:k==='t'?.8:w,an:Math.floor(R()*3),cue:0,go:0,D:k==='h'?.85:0});if(k==='h')t+=.95}}
const lv=()=>G.mode==='hist'||G.mode==='dojo'?G.i+G.night:G.fl/2;
const winP=()=>.05*(1+.3*U('oeil')+.07*M_('regard')),winE=()=>.135-.008*Math.min(6,lv());
function parry(a,dt){const perf=Math.abs(dt)<=winP();a.done=1;G.f.q.shift();save.tut.p=1;G.par++;G.combo++;G.maxc=Math.max(G.maxc,G.combo);
  G.score+=Math.round((perf?150:60)*(1+G.combo*.08));G.row=perf?G.row+1:0;if(G.row>=10)ach('dix');save.tot++;if(save.tot>=500)ach('cinq');G.fury=cl(G.fury+(perf?.13:.05)*rage());combo_();pose(HP_.par[a.an],70,.2);
  const x=sx(-8),y=sy(-130);if(perf){G.perf++;mis('perf');Snd.play('perfect',1);imp(1);slow(.25,.16);stop=.05;shake=26;spark(x,y,46,['#fff','#ffe9b0','#ff7a3a'],1.3);pop('PARFAIT',{c:'#ffe07a',z:96});buzz(35);cam.p=.34;if(U('echo')&&G.perf%2===0){cutFx.push({x:sx(78),y:sy(-170),a:-.7,t:0,l:520});Snd.play('slash',.7,1.2);dmg(8*U('echo'))}if(G.f.st!=='exec')if(a.k==='t')rets.push({t:0,d:16*(wp().p||1)*(1+.6*U('contre'))});else dmg(11*(wp().p||1)*(1+.6*U('contre')))}
  else{Snd.play('clang'+a.an,.8);stop=.03;shake=13;spark(x,y,20,['#ffe9b0','#ff9a5a']);pop(a.k==='t'?'DÉVIÉ':'PARÉ',{z:62,d:.45});buzz(15);dmg(a.k==='t'?3:5)}
  if(a.k==='t'){save.tut.t=(save.tut.t||0)+1;if(perf){mis('renvoi');if(++save.renv>=50)ach('renvoi')}}
  G.f.tg=D_().w[(a.an+1)%3];G.f.sp=16;if(G.f.st==='atk'&&!G.f.q.length)open_();if(perf&&U('foudre')&&G.perf%3===0&&G.s==='fight'){bolt=.3;bs_=Math.random()*99;Snd.play('boom',1,1.3);Snd.play('crack',.7);shake=50;imp(2,1.2);dmg(28)}if(perf&&!G.f.cl&&!G.f.sa&&G.s==='fight'&&G.i>0&&save.tut.x&&G.f.po<G.f.hpM*.6)choc()}
let bolt=0,bs_=0;
function open_(){const f=G.f;f.st='open';f.op=1.05+(wp().o||0)+.4*U('souffle')+(save.tut.s?0:1.2);f.op*=Math.pow(.82,CU('court'));f.opM=f.op;f.tg=D_().stun;f.sp=12;f.strikes=0;f.wk=Math.floor(Math.random()*4);if(f.sa){f.sa=0;if(!f.sh){f.op*=1.45;f.opM=f.op;G.score+=600;mis('sig');if(++save.sig>=10)ach('sign');pop('SIGNATURE BRISÉE',{c:'#ffe07a',z:88,d:1.1,y:GY-860});imp(1,1.4);shake=50;Snd.play('perfect',1);dmg(f.hpM*.1)}}}
function dmg(d){const f=G.f;d*=(1+.07*M_('lame'))*(U('sursis')&&G.hp===1?1+.5*U('sursis'):1);f.po-=d;f.hurt=.12;if(f.po<=(U('bourreau')?f.hpM*.15:0)&&f.st!=='exec')exec()}
function strike(dx,dy){const f=G.f;if(G.sLock>0||f.strikes>=wp().n)return false;G.sLock=wp().l||.12;const dw=Math.atan2(dy,dx)-f.wk*Math.PI/2,hitW=Math.abs(Math.atan2(sin(dw),cos(dw)))<.65;f.strikes++;save.tut.s=1;const n=f.strikes%3;pose(HP_.str[n],60,.28);G.combo++;G.maxc=Math.max(G.maxc,G.combo);G.score+=Math.round(40*(1+G.combo*.08));G.fury=cl(G.fury+.018*rage());combo_();ghost();
  Snd.play('slash',.8,.9+n*.12);shake=12;stop=.028;buzz(10);const x=sx(78),y=sy(-170+n*36);cutFx.push({x,y,a:Math.atan2(dy,dx),t:0,l:520});spark(x,y,12,['#120810','#2a0f20','#ff4a4a'],1,1100);const cr=U('croc')&&Math.random()<.17*U('croc');if(cr){pop('CRITIQUE',{c:'#ff7a5a',z:76,y:GY-560,d:.5});shake=30}if(hitW){f.wk=(f.wk+1+Math.floor(Math.random()*3))%4;save.tut.w=(save.tut.w||0)+1;mis('faille');if(++save.fail>=100)ach('faille');G.score+=60;G.fury=cl(G.fury+.012*rage());pop('FAILLE',{c:'#ffe07a',z:60,x:sx(110),y:sy(-250),d:.4});spark(x,y,16,['#ffe07a','#fff'],1.5)}if(hitW&&U('ouragan'))cutFx.push({x:x+30,y:y+20,a:Math.atan2(dy,dx)+.5,t:0,l:620});dmg((hitW?U('ouragan')?17:9.6:4.6)*wp().d*(1+.35*U('lame'))*(cr?3:1));return true}
function dodge(){if(G.dcd>0)return;G.dcd=.42;G.inv=.3;ghost();pose(HP_.dodge,42,.3);Snd.play('whoosh',.8);for(let i=0;i<8;i++)parts.push({x:sx(-110),y:sy(-6),vx:Math.random()*160,vy:-Math.random()*90,t:0,d:.4,g:0,c:'dust',w:12+Math.random()*16})}
function hurt(){const a=G.f.q.shift(),hk=a?a.k:'c';G.f.sp=9;G.f.sh=1;if(!a)G.f.sa=0;
  if(G.guard){G.guard--;Snd.play('clang1',.9,.7);pop('GARDE',{c:'#9fd0ff'});shake=20;pose(HP_.par[1],60,.25)}
  else{if(G.mode!=='dojo')G.hp--;G.dk=G.dk||{};G.dk[hk]=(G.dk[hk]||0)+1;G.hits++;G.row=0;G.combo=0;G.inv=.5;Snd.play('hit',1);imp(2,1.4);shake=60;stop=.09;flash=.5;buzz(110);pose(HP_.hit,45,.4);spark(sx(-105),sy(-120),26,['#ff3040','#a01020'],1,1200);
    if(G.hp<=0){if(G.u.phenix&&!G.phenix){G.phenix=1;G.hp=2;pop('PHÉNIX',{c:'#ffb347',z:120,d:1.3});Snd.play('fury',1);slow(.3,.7);G.f.q=[];G.f.st='wait';G.f.wt=1.4;G.f.tg=D_().idle;return}
      G.s='dead';G.t=0;Snd.mood('calm');Snd.play('boom');slow(.25,.9);pose(HP_.dead,6);G.f.tg=D_().idle;G.f.q=[];end();return}}
  if(!G.f.q.length){G.f.st='wait';G.f.wt=.75;G.f.tg=D_().idle;G.f.sp=7}}
function end(){G.rec=G.score>save.best;if(G.rec)save.best=G.score;G.ash=Math.round((G.score/260+G.kills*8)*(1+.15*M_('fortune')+.4*U('avide'))*(G.mod?1.5:1))+(G.eb||0);save.ash+=G.ash;G.snap=G.sv&&(G.mode==='hist'||G.mode==='tour')?save.run:null;if(G.sv)save.run=null;if(G.mode==='tour')save.tour=Math.max(save.tour,G.kills);if(G.mode==='jour'){const d=dayN();save.day={d,b:Math.max(save.day.d===d?save.day.b:0,G.kills)}}store()}
function furyGo(){if(G.fury<1||G.s!=='fight'||G.f.st==='in')return;G.fury=U('furie')?.4:0;save.tut.f=1;mis('rage');if(++G.furies>=4)ach('rage');if(save.fur===1){G.tm=6;Snd.play('fury',1);buzz(60);pop('TEMPS MORT',{c:'#9fd0ff',z:96,d:1.1});imp(2,1.4);return}G.s='fury';G.t=0;G.n=0;G.f.q=[];G.f.sa=0;Snd.play('fury',1);buzz(60)}
/* execution : tracer la ligne */
function exec(){const f=G.f;f.po=0;f.q=[];f.sa=0;f.st='exec';G.s='exec';G.t=0;G.cuts=[];const n=Math.min(3,1+Math.floor(lv()/2));for(let i=0;i<n;i++){const a=[-1.05,.5,2.6][i]+(Math.random()-.5)*.5;G.cuts.push({a,ok:0})}G.cn=0;G.tl=1.5+n*.85+(save.tut.x?0:2);G.tM=G.tl;pose(HP_.idle,10);stop=.12;slow(1,0);Snd.play('boom',1);Snd.mood('off');imp(1,1.4);buzz(50)}
function tryCut(x0,y0,x1,y1){const k=G.cuts[G.cn];if(!k||G.t<.15)return;const L=Math.hypot(x1-x0,y1-y0);if(L<330)return;let d=Math.atan2(y1-y0,x1-x0)-k.a;d=Math.abs(Math.atan2(sin(d),cos(d)));if(d>.62)return;
  k.ok=1;G.cn++;save.tut.x=1;Snd.play('perfect',.9,.9+G.cn*.12);Snd.play('slash',1);imp(G.cn%2+1,1.3);shake=40;stop=.06;buzz(50);cutFx.push({x:W/2,y:EY(),a:k.a,t:0,l:1300,big:1});spark(W/2,EY(),34,['#fff','#ffd0c0','#ff4050'],1.7);
  if(G.cn>=G.cuts.length)broke()}
const EY=()=>H*.44;
function rank(){const n=G.par-G.p0,q=n?(G.perf-G.q0)/n:1,h=G.hits;G.rk=h===0?(q>=.6?'S':'A'):h===1?(q>=.6?'A':'B'):h===2?'B':'C';if(G.mode==='dojo')return;G.eb=(G.eb||0)+{S:15,A:8,B:3,C:0}[G.rk];const o=save.rk[G.i];if(!o||'SABC'.indexOf(G.rk)<'SABC'.indexOf(o))save.rk[G.i]=G.rk;if(G.rk==='S')mis('s');if(FOES.every((_,i)=>save.rk[i]==='S'))ach('perf')}
const TIP={p:'Coup normal : attends que les deux cercles se touchent.',q:'Coups rapides : tape sans attendre la fin du précédent.',d:'Coup retardé : le cercle marque un temps d’arrêt. Patiente.',r:'Losange rouge : glisse le doigt, ne tape pas.',h:'Cercle bleu : garde le doigt posé jusqu’au bout.',f:'Feinte violette : ne tape pas du tout.',t:'Étoile : tape quand elle entre dans le cercle.',c:'Choc des lames : martèle plus vite.'};
const tip=()=>{const e=Object.entries(G.dk||{}).sort((a,b)=>b[1]-a[1])[0];if(!e)return'';const n=e[1];return(G.te||0)>=6&&(G.te||0)>n*2&&'pqd'.includes(e[0])?'Tu tapes trop tôt ('+G.te+' fois). Laisse venir le coup.':TIP[e[0]]};
const COST=50,canRe=()=>G.snap&&!G.snap.rt&&save.ash-G.ash>=COST;
function retry(){save.ash-=G.ash+COST;const o=G.snap;o.rt=1;o.hp=o.mx;save.run=o;Snd.play('heal',1);cont()}
const RC={S:'#ffe07a',A:'#ff8a5a',B:'#8fd0ff',C:'#b9b0c8'};
/* choc des lames : marteler l'ecran */
function choc(){const f=G.f;f.cl=1;f.q=[];G.s='choc';G.t=0;G.n=0;G.nd=Math.round(8+Math.min(5,G.i*.6));ptr=null;freeze=0;pose(HP_.par[0],30);f.tg=D_().a[1];f.sp=30;Snd.play('fury',.8,1.3);imp(1,1.2);shake=40;buzz(50)}
function tapChoc(){if(hold>0||G.t<.25)return;G.n++;Snd.play('clang'+G.n%3,.6,.9+G.n*.04);shake=16+G.n;buzz(12);spark(sx(-8),sy(-130),12,['#fff','#ffe07a','#ff7a3a'],1.2);if(G.n>=G.nd){G.s='fight';G.combo+=5;G.maxc=Math.max(G.maxc,G.combo);G.score+=400;combo_();mis('choc');pop('CHOC GAGNÉ',{c:'#ffe07a',z:100,d:.9});imp(1,1.5);stop=.08;shake=60;Snd.play('perfect',1);Snd.play('boom',1);pose(HP_.str[0],50,.3);open_();dmg(G.f.hpM*.12)}}
/* missions : trois a la fois */
const MIS=[['perf','Réussis 40 parades parfaites',40,60],['faille','Touche 30 failles',30,60],['red','Esquive 15 attaques rouges',15,50],['kill','Brise 10 masques',10,60],['s','Obtiens 3 notes S',3,80],['tenu','Tiens 8 attaques bleues',8,60],['elite','Bats 2 ennemis enragés',2,80],['tour','Brise 8 masques dans la tour',8,70],['choc','Gagne 4 chocs des lames',4,60],['rage','Déclenche 8 fureurs',8,50],['renvoi','Renvoie 12 projectiles',12,60],['sig','Brise 4 attaques signature',4,70],['lan','Tranche 80 lanternes',80,60]];
const newMis=()=>{let i;do i=Math.floor(Math.random()*MIS.length);while(save.mis.some(m=>m.i===i));return{i,n:0}};
if(!Array.isArray(save.mis)){save.mis=[{i:0,n:0},{i:3,n:0},{i:1,n:0}]}
function mis(k){if(G.mode==='dojo')return;save.mis.forEach((m,j)=>{const d=MIS[m.i];if(d[0]!==k||++m.n<d[2])return;save.ash+=d[3];toast={s:'Mission : + '+d[3]+' cendres',t:0};Snd.play('heal',.9);save.mis[j]=newMis();store()})}
function broke(){const f=G.f;f.mi++;if(f.mi>=f.ms){G.kills++;rank();mis('kill');if(G.mode==='tour')mis('tour');if(f.el){mis('elite');G.eb=(G.eb||0)+45;if((G.els=(G.els||0)+1)>=3)ach('elite')}if(G.mode!=='dojo'){ach('un');if(!G.hits)ach('pur')}if(G.mode==='tour'){if(G.kills>=10)ach('t10');if(G.kills>=25)ach('t25')}if(G.mode==='jour'&&G.kills>=5)ach('jour')}G.score+=Math.round(1000*(1+G.i*.3)*(1+G.night*.5));Snd.play('crack',1);Snd.play('boom',.8);if(U('vampire'))G.hp=G.mx;else if(U('soif'))G.hp=Math.min(G.mx,G.hp+1);
  G.s='reveal';G.t=0;G.final=f.mi>=f.ms;Snd.mood('calm');store()}
function failCut(){const f=G.f;pop('IL SE RELÈVE',{c:'#ff6a6a',y:H*.3,d:1});Snd.play('red',1);G.s='fight';f.po=f.hpM*.3;f.st='wait';f.wt=1;f.tg=D_().idle;Snd.mood('fight')}
function afterReveal(){const f=G.f;if(!G.final){f.po=f.hpM;f.cl=0;f.sd=0;f.w*=.94;f.st='wait';f.wt=1.1;f.tg=D_().idle;G.s='fight';Snd.boss(1);Snd.mood('fight');pop('SECOND MASQUE',{c:'#ff8a7a',z:92,d:1.2});return}
  if(G.mode==='dojo')return open('duels');
  if(G.mode==='hist'&&G.i===FOES.length-1){ach('nuit1');if(G.night>=2)ach('nuit3');G.s='win';G.t=0;save.wins++;if(G.night===0&&!save.cin.b)cine('b',()=>{});if(G.night===2&&!save.cin.c)cine('c',()=>{});save.night=Math.max(save.night,G.night+1);sel=save.night;end();return}
  if(G.mode==='hist')G.nx=G.i+1;else{G.fl++;G.night=G.fl/3;G.nx=pick()}G.s='up';if(G.mode==='tour'&&(G.fl%5===0||G.fl>15&&G.fl%3===0)){const q=CUR.filter(u=>!(u[0]==='brume'&&CU('brume'))&&!(u[0]==='chair'&&G.mx<2));G.cc=[0,0].map(()=>q.splice(Math.floor(R()*q.length),1)[0]);G.s='cur'}G.t=0;G.f.p.x=9999;gifts()}
function gifts(){const pool=UPS.filter(u=>!((u[0]==='garde'||u[0]==='phenix'||u[0]==='soif'||u[0]==='bourreau')&&G.u[u[0]]));const nc=3+(M_('destin')?1:0);G.ch=[];while(G.ch.length<nc)G.ch.push(pool.splice(Math.floor(R()*pool.length),1)[0]);const fu=FUS.filter(q=>U(q[2])&&U(q[3])&&!U(q[0]));if(fu.length){const q=fu[Math.floor(R()*fu.length)];G.ch[0]=[q[0],q[1],q[4],1]}}
function takeC(i){const k=G.cc[i][0];G.cu=G.cu||{};G.cu[k]=(G.cu[k]||0)+1;G.eb=(G.eb||0)+30;if(k==='chair'){G.mx=Math.max(1,G.mx-1);G.hp=Math.min(G.hp,G.mx)}if(++G.ncu>=5)ach('maudit');Snd.play('red',1);G.s='up';G.t=0}
function take(i){const u=G.ch[i][0];if(G.ch[i][3]){ach('fusion');toast={s:'Fusion : '+G.ch[i][1],t:0};Snd.play('fury',.9)}G.u[u]=(G.u[u]||0)+1;if(u==='vie'){G.mx=Math.min(6,G.mx+1);G.hp=G.mx}Snd.play('heal',1);if(G.buy){G.buy=0;save.ash-=BUY}else if(G.kills>0&&G.kills%(G.mode==='hist'?3:4)===0){G.s='way';G.t=0;return}foe(G.nx)}
/* ---------- haltes : une tous les trois duels ---------- */
const BUY=60,worst=()=>CUR.map(q=>q[0]).filter(CU).sort((a,b)=>CU(b)-CU(a))[0];
const ways=()=>[['Sanctuaire',worst()?'+1 vie et lève une malédiction':G.hp<G.mx?'Te rend 2 vies':'Tu es déjà en pleine forme','癒','#3fae7a','#0a2018',1],['Marchand',save.ash>=BUY?'Un don de plus pour '+BUY+' cendres':'Il te faut '+BUY+' cendres','商','#e0a030','#2a1a08',save.ash>=BUY],['Épreuve des lanternes','À gagner : cendres, fureur, vie','灯','#e3202f','#2a0c14',1]];
function takeW(i){if(i===1){if(save.ash<BUY)return Snd.play('early');G.buy=1;gifts();G.s='up';G.t=0;return}if(i===2)return trial(0);const k=worst();if(k){G.cu[k]--;if(k==='chair')G.mx++}G.hp=Math.min(G.mx,G.hp+(k?1:2));Snd.play('heal',1);toast={s:k?'Malédiction levée : '+CUR.find(q=>q[0]===k)[1]:'Tu es soigné',t:0};foe(G.nx)}
/* ---------- epreuve des lanternes ---------- */
const NW=10,GR=1500;
function trial(solo){if(solo){G={mode:'solo',solo:1,i:0,nx:0,u:{},cu:{},hp:3,mx:3};H1.p=clone(HP_.rest);pose(HP_.idle,8)}G.s='cut';G.t=0;G.ob=[];G.nw=0;G.wt=1.6;G.cut=G.tn=G.bad=G.tp=0;ptr=null;freeze=0;slowT=0;Snd.rate(1);Snd.boss(0);Snd.mood('fight')}
function throwOb(k){const h=H*(.5+Math.random()*.27),x=170+Math.random()*740;G.ob.push({k,x,y:H+90,vx:(W/2-x)*(.1+Math.random()*.3),vy:-Math.sqrt(2*GR*h),a:0,va:(Math.random()-.5)*2.4,c:null,t:0});if(!k)G.tn++}
function wave(){const n=G.nw++,m=1+Math.floor(Math.random()*Math.min(4,1+n*.45));for(let i=0;i<m;i++)throwOb(0);if(n>1&&Math.random()<Math.min(.75,.3+n*.03))throwOb(1);Snd.play('whoosh',.5,.8);G.wt=G.solo?Math.max(.75,1.5-n*.02):1.3}
function lose(){G.bad++;if(G.solo&&--G.hp<=0)endTrial()}
function cutOb(x0,y0,x1,y1){const dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy;if(L<64)return;for(const o of G.ob){if(o.c!==null||G.s!=='cut')continue;const k=cl(((o.x-x0)*dx+(o.y-y0)*dy)/L);if(Math.hypot(x0+dx*k-o.x,y0+dy*k-o.y)>(o.k?78:112))continue;o.c=Math.atan2(dy,dx);
  if(o.k){Snd.play('hit',.9);imp(2,1.2);shake=50;flash=.4;buzz(90);G.tp=Math.max(0,G.tp-3);pop('MAUDIT',{c:'#c65bff',x:o.x,y:o.y,z:80});pose(HP_.hit,45,.4);lose();continue}
  G.cut++;G.tp++;mis('lan');const q=G.t-(ptr.ct??-9)<.4;ptr.cn=q?ptr.cn+1:1;ptr.ct=G.t;Snd.play('slash',.8,.9+ptr.cn*.12);shake=Math.max(shake,12);buzz(12);pose(HP_.str[G.cut%3],60,.28);ghost();cutFx.push({x:o.x,y:o.y,a:o.c,t:0,l:380});spark(o.x,o.y,16,['#ffe07a','#ff9a3a','#fff'],1.1);
  if(ptr.cn>=3){G.tp+=2;pop(ptr.cn+' D’UN COUP',{c:'#ffe07a',x:cl(o.x,260,W-260),y:o.y-110,z:74});Snd.play('perfect',.7,1.1)}}}
function endTrial(){G.s='cutend';G.t=0;ptr=null;Snd.mood('calm');G.ob=[];if(G.solo){G.rec=G.cut>save.lan;if(G.rec)save.lan=G.cut;if(G.cut>=60)ach('lueur');Snd.play('boom',.8);return store()}
  G.eb=(G.eb||0)+G.tp;const k=G.cut/G.tn;G.w1=k>=.8;G.w2=k===1&&!G.bad;if(G.w1)G.fury=1;if(G.w2){G.hp=Math.min(G.mx,G.hp+1);ach('lan')}Snd.play(G.w1?'heal':'boom',1)}
function stepCut(d){if(G.nw<NW||G.solo){G.wt-=d;if(G.wt<=0)wave()}
  for(const o of G.ob){o.x+=o.vx*d;o.y+=o.vy*d;o.vy+=GR*d;o.a+=o.va*d;if(o.c!==null)o.t+=d;else if(o.y>H+120&&o.vy>0&&!o.out){o.out=1;if(!o.k&&G.s==='cut'){if(G.solo){pop('RATÉE',{c:'#ff6a6a',x:cl(o.x,160,W-160),y:H-260,z:60});Snd.play('early');shake=16}lose()}}}
  if(G.s!=='cut')return;G.ob=G.ob.filter(o=>!o.out&&o.t<1.2&&o.y<H+400);if(!G.solo&&G.nw>=NW&&!G.ob.length)endTrial()}
function lant(o){if(o.k){const g=c.createRadialGradient(0,0,40,0,0,150);g.addColorStop(0,'rgba(170,60,255,.75)');g.addColorStop(1,'rgba(170,60,255,0)');c.fillStyle=g;c.fillRect(-150,-150,300,300);limb([0,0],[0,0],82,82,'#c65bff');limb([0,0],[0,0],72,72,'#1a0a26');txt('呪',0,34,94,'#d99aff','center',700,FJ);return}
  const g=c.createRadialGradient(0,0,30,0,0,190);g.addColorStop(0,'rgba(255,170,60,.6)');g.addColorStop(1,'rgba(255,140,40,0)');c.fillStyle=g;c.fillRect(-190,-190,380,380);
  c.fillStyle='#c93a1c';c.beginPath();c.ellipse(0,0,84,96,0,0,TAU);c.fill();c.fillStyle='#ff8a34';c.beginPath();c.ellipse(0,0,66,94,0,0,TAU);c.fill();c.fillStyle='#ffd98a';c.beginPath();c.ellipse(0,4,38,74,0,0,TAU);c.fill();c.strokeStyle='rgba(120,24,10,.55)';c.lineWidth=5;c.beginPath();for(let i=-2;i<3;i++){const w=84*Math.sqrt(1-(i*34/98)**2);c.moveTo(-w,i*34);c.quadraticCurveTo(0,i*34+12,w,i*34)}c.stroke();
  poly([[-42,-104],[42,-104],[48,-84],[-48,-84]],'#1a0a10');poly([[-48,84],[48,84],[42,104],[-42,104]],'#1a0a10');limb([0,104],[0,140],4,3,'#e3202f')}
function drawCut(){for(const o of G.ob){if(o.c===null){c.save();c.translate(o.x,o.y);c.rotate(o.a);lant(o);c.restore();continue}
   for(const e of[-1,1]){c.save();c.globalAlpha=cl(1.2-o.t);c.translate(o.x-sin(o.c)*e*(18+o.t*230),o.y+cos(o.c)*e*(18+o.t*230));c.rotate(o.c+e*o.t*1.6);c.beginPath();c.rect(-220,e>0?0:-220,440,220);c.clip();c.rotate(o.a-o.c);lant(o);c.restore()}}c.globalAlpha=1}
function hudCut(){txt(G.solo?'ENTRAÎNEMENT':'ÉPREUVE DES LANTERNES',W/2,150,58,'#fff','center',800,F_,12);txt(G.cut,W/2,290,140,'#ffe07a','center',900,F_,18);
  if(G.solo){for(let i=0;i<3;i++)limb([W/2-60+i*60,345],[W/2-60+i*60,345],16,16,i<G.hp?'#ff4a55':'rgba(255,255,255,.18)');if(save.lan)txt('Record '+save.lan,70,150,40,'#ffe07a','left',700,F_,8)}
  else{const w=300*(1-G.nw/NW);poly([[W/2-w,335],[W/2+w,335],[W/2+w,347],[W/2-w,347]],'#ff9a3a')}
  if(G.t<2.6){c.globalAlpha=cl((2.6-G.t)*3);txt('TRANCHE LES LANTERNES',W/2,H*.4,76,'#ffe07a','center',900,F_,16);txt('Évite les malédictions violettes',W/2,H*.4+72,50,'#d99aff','center',700,F_,12);c.globalAlpha=1}
  btns.push({x:W-150,y:70,w:150,h:130,f:pause});c.fillStyle='rgba(255,255,255,.75)';c.fillRect(W-98,112,12,44);c.fillRect(W-72,112,12,44)}
function drawCutEnd(){dim(.76);txt('灯',W/2,H*.27,250,'#ff9a3a','center',700,FJ);const y=H*.36;if(G.solo){txt(G.cut+(G.cut>1?' lanternes':' lanterne'),W/2,y,110,'#fff','center',900);txt(G.rec?'NOUVEAU RECORD':'Record '+save.lan,W/2,y+84,54,'#ffe07a','center',800);if(G.t>.5){btn(190,H*.55,700,150,'REJOUER',()=>trial(1),{z:78});btn(290,H*.55+185,500,104,'Retour',()=>{home();open('missions')},{c:'#3a1830',z:46})}return}
  txt(G.cut+' / '+G.tn,W/2,y,130,'#fff','center',900);[['+ '+G.tp+' cendres',1,'#ffb37a'],['Fureur pleine (80 % des lanternes)',G.w1,'#ff6a6a'],['+ 1 vie (sans une erreur)',G.w2,'#7fe0a8']].forEach((q,i)=>{star(190,y+94+i*76,24,q[1]?q[2]:'#3a2a40');txt(q[0],235,y+110+i*76,48,q[1]?q[2]:'#6a5c72','left',700)});if(G.t>.5)btn(190,H*.6,700,150,'CONTINUER',()=>foe(G.nx),{z:78})}
/* ---------- entrees ---------- */
let ptr=null;const vx=e=>(e.clientX*(cvs.width/(innerWidth||360))-OX)/SC,vy=e=>e.clientY*(cvs.height/(innerHeight||780))/SC;
let btns=[];const hitB=(x,y)=>btns.find(b=>x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h);
function down(e){e.preventDefault&&e.preventDefault();Snd.start();if(G.s==='choc'&&!hitB(vx(e),vy(e)))return tapChoc();if(ptr&&(realT-ptr.t<.3||G.s==='fight'&&G.f.q[0]&&G.f.q[0].k==='h'))return;ptr=null;/* un doigt oublie sur l'ecran ne bloque plus l'autre main */const x=vx(e),y=vy(e);const b=hitB(x,y);if(b){Snd.play('ui');b.f();ptr={id:e.pointerId,used:1,x,y,x0:x,y0:y,path:[],t:realT};return}if(CN){if(CN.t>.4)cineNext();return}if(hold>0&&G.s!=='pause')return;
  ptr={id:e.pointerId,x,y,x0:x,y0:y,t:realT,used:0,path:[[x,y]],dir:null};
  if(G.s==='fight'){const a=G.f.q[0],lag=cl((performance.now()-last)/1000,0,.03)*TS;if(a&&a.k==='h'&&G.f.st==='atk'){const dt=a.T-G.f.t;if(freeze===3){freeze=0;save.tut.h=1}if(dt<.3){ptr.used=1;pose(HP_.par[1],60)}ptr.dt=dt}
  else if(a&&a.k!=='r'&&a.k!=='f'&&G.f.st==='atk'&&!(G.locked>0)){const dt=a.T-(G.f.t+lag)-save.off;if(!freeze&&!(G.tm>0)&&slowT<=0&&Math.abs(dt+save.off)<.1)save.off=cl(save.off+dt*.03,-.045,.02);if(freeze||(dt<winE()&&dt>-.08)){ptr.used=1;parry(a,freeze?0:dt);freeze=0;return}ptr.dt=dt}}}
function move(e){if(!ptr||e.pointerId!==ptr.id)return;const x=vx(e),y=vy(e);if(Math.hypot(x-ptr.x,y-ptr.y)>8)ptr.t=realT;ptr.x=x;ptr.y=y;ptr.path.push([x,y]);if(ptr.path.length>14)ptr.path.shift();const dx=x-ptr.x0,dy=y-ptr.y0,L=Math.hypot(dx,dy);
  if(G.s==='exec'){const n=G.cn;tryCut(ptr.x0,ptr.y0,x,y);if(G.s==='exec'&&G.cn>n){ptr.x0=x;ptr.y0=y}return}
  if(G.s==='cut'){const q=ptr.path[ptr.path.length-2];if(q)cutOb(q[0],q[1],x,y);return}
  if(G.s!=='fight'||ptr.used===1)return;
  if(G.f.st==='open'){const nd=[dx/(L||1),dy/(L||1)];if(L>90&&(!ptr.dir||nd[0]*ptr.dir[0]+nd[1]*ptr.dir[1]<.3)){if(strike(dx,dy)){ptr.dir=nd;ptr.x0=x;ptr.y0=y;ptr.used=2}}else if(ptr.dir&&nd[0]*ptr.dir[0]+nd[1]*ptr.dir[1]>=.3){ptr.x0=x;ptr.y0=y}}
  else if(L>70&&!ptr.used){ptr.used=1;if(freeze&&G.f.q[0]&&G.f.q[0].k==='r'){freeze=0;save.tut.r=1}if(!freeze)dodge()}}
function up(e){if(!ptr||(e&&e.pointerId!==undefined&&e.pointerId!==ptr.id))return;const p=ptr;ptr=null;if(p.used)return;
  if(G.s==='fight'){if(G.f.st==='atk'&&!freeze&&G.f.q[0]&&!(G.locked>0)){G.locked=.22;pose(HP_.early,40,.15);Snd.play('early',.8);if(G.f.q[0].k==='f'){G.locked=.4;pop('FEINTE !',{c:'#c8a8ff',z:62,d:.5})}else if(G.f.q[0].k==='r')pop('ESQUIVE !',{c:'#ff6a6a',z:58,d:.4});else if(p.dt>.1){G.te=(G.te||0)+1}if(p.dt>.1)pop('TROP TÔT',{c:'#b9b0c8',z:54,d:.4})}}
  else if(G.s==='reveal'&&G.t>1.5)afterReveal()}
/* ---------- boucle ---------- */
let freeze=0,realT=0,hold=0;const sx=x=>W/2+(x-cam.x)*cam.z,sy=y=>GY+y*cam.z;
// la pause du tutoriel ne tient que si l'attaque attendue est encore la
const frz=()=>{const a=G.s==='fight'&&G.f.st==='atk'&&G.f.q[0],k=a?a.k==='r'?2:a.k==='h'?3:a.k==='f'?0:1:0;if(k!==freeze)freeze=0;else G.locked=G.dcd=0};
function step(rd){realT+=rd;bolt-=rd;if(CN)return cineStep(rd);if(G.s==='pause')return;if(hold>0){hold-=rd;return}if(stop>0){stop-=rd;impT-=rd;return}
  if(freeze)frz();TS=slowT>0?slowV:1;if(G.s==='fight'&&G.tm>0){G.tm-=rd;TS*=.5}slowT-=rd;if(freeze)TS=0;const d=rd*TS;T+=rd*(freeze?.3:Math.max(.25,TS));G.t+=rd;impT-=rd;shake*=Math.exp(-rd*11);cam.p=(cam.p||0)*Math.exp(-rd*7);const oz=G.s==='fight'&&G.f&&G.f.st==='open'?.22:0;cam.o=lerp(cam.o||0,oz,1-Math.exp(-rd*8));cam.z=2.62+cam.p+cam.o;for(const g of ghosts)g.t+=d;ghosts=ghosts.filter(g=>g.t<.22);if(gT>0){gT-=rd;if((gN+=rd)>.028){gN=0;ghosts.push({p:clone(H1.p),t:0})}}flash=Math.max(0,flash-rd*2);
  mix(H1.p,H1.tg,1-Math.exp(-(freeze?rd*.5:d)*H1.sp));if(H1.back>0){H1.back-=d;if(H1.back<=0)pose(HP_.idle,11)}
  const f=G.f;if(f){f.hurt-=d;mix(f.p,f.tg,1-Math.exp(-d*f.sp))}
  G.locked-=d;G.inv-=d;G.dcd-=d;G.sLock-=rd;
  for(const p of parts){p.t+=d||rd*.1;p.x+=p.vx*d;p.y+=p.vy*d;p.vy+=p.g*d}parts=parts.filter(p=>p.t<p.d);for(const p of pops)p.t+=rd;pops=pops.filter(p=>p.t<p.d);for(const q of rets){q.t+=rd;if(q.t>=.15&&!q.done){q.done=1;if(G.s==='fight'&&G.f.st!=='in'){Snd.play('hit',.6,1.4);spark(sx(100),sy(-190),18,['#ffe07a','#fff','#ff7a3a'],1.2);shake=Math.max(shake,16);dmg(q.d)}}}rets=rets.filter(q=>!q.done);for(const k of cutFx)k.t+=rd;cutFx=cutFx.filter(k=>k.t<.3);
  if(G.s==='fight'){f.t+=d;
    if(f.st==='in'){if(f.t>1.5){f.st='wait';f.wt=.2}}
    else if(f.st==='wait'){f.wt-=d;if(f.wt<=0)combo()}
    else if(f.st==='open'){f.op-=save.tut.s?d:d*.35;if(f.op<=0||f.strikes>=wp().n){f.st='wait';f.wt=f.strikes>=wp().n?.5:.35;f.tg=D_().idle;f.sp=8}}
    else if(f.st==='atk'){const a=f.q[0];if(a){const r=a.T-f.t;
      if(r<a.W&&!a.cue){a.cue=1;Snd.play(a.k==='r'?'red':'cue',a.k==='r'?.8:.5);f.tg=a.k==='r'?D_().rw:a.k==='t'?D_().a[a.an]:D_().w[a.an];f.sp=a.k==='q'?20:a.k==='t'?34:12;if(a.k==='h')Snd.play('fury',.35,1.6)}
      if(r<.075&&!a.go&&a.k!=='f'&&a.k!=='t'){a.go=1;f.tg=a.k==='r'?D_().ra:D_().a[a.an];f.sp=48;Snd.play('whoosh',.5,1.15)}
      if(a.k==='h'&&!save.tut.h&&r<.03&&!ptr&&!(G.inv>0))freeze=3;if(a.k!=='r'&&a.k!=='h'&&a.k!=='f'&&!save.tut.p&&r<.03)freeze=1;if(a.k==='r'&&!save.tut.r&&r<.2)freeze=2;
      if(a.k==='f'){if(r<=0){f.q.shift();save.tut.v=1;f.tg=D_().idle;if(!f.q.length)open_()}}
      else if(a.k==='h'&&r<=0&&(ptr||a.on)&&!(G.inv>0&&!a.on)){if(!a.on){a.on=1;Snd.play('clang1',.8);G.locked=0;H1.back=0;pose(HP_.par[1],60)}
        if(!ptr&&r>-a.D+.08){a.on=0;pop('LÂCHÉ TROP TÔT',{c:'#8fd0ff',z:60});hurt()}
        else{if((a.n=(a.n||0)+d)>.07){a.n=0;spark(sx(-8),sy(-130),5,['#fff','#8fd0ff','#6a8cff'],.9);shake=Math.max(shake,8);buzz(8);if(Math.random()<.4)Snd.play('clang2',.25,1.5)}
          if(r<=-a.D+.08&&f.q[0]===a){f.q.shift();if(ptr){ptr.used=1}save.tut.h=1;save.holds++;mis('tenu');if(save.holds>=20)ach('foudre');G.par++;G.combo+=3;G.score+=250;G.fury=cl(G.fury+.12*rage());combo_();Snd.play('perfect',.9,.8);imp(1);shake=26;pop('TENU',{c:'#8fd0ff',z:90});pose(HP_.idle,11);dmg(15);if(f.st==='atk'&&!f.q.length)open_()}}}
      else if(a.k==='h'?r<=-.1:a.k==='r'?r<=0:r<=-.08+Math.min(0,save.off)){if(G.inv>0){f.q.shift();const red=a.k==='r';if(red){mis('red');G.combo++;G.score+=120;if(U('instant'))G.tm=Math.max(G.tm||0,2);pop('ESQUIVÉ',{c:'#9fe8ff',z:72,y:GY-850});slow(.3,.18);G.fury=cl(G.fury+(.05+.12*U('brume'))*rage());combo_()}f.sp=9;if(!f.q.length){if(red)open_();else{f.st='wait';f.wt=.5;f.tg=D_().idle}}}else hurt()}}}}
  else if(G.s==='choc'){cam.o=lerp(cam.o,.55,1-Math.exp(-rd*9));shake=Math.max(shake,5);if(Math.random()<.5)spark(sx(-8),sy(-130),3,['#ffe9b0','#ff7a3a']);if(G.t>2.7){G.s='fight';pop('REPOUSSÉ',{c:'#ff6a6a',z:80});hurt()}}
  else if(G.s==='exec'){if(G.t>.35)G.tl-=rd;if(G.tl<=0)failCut()}
  else if(G.s==='fury'){const n=Math.floor((G.t-.35)/.09);if(G.t>.35&&n>G.n&&G.n<7){G.n=n;Snd.play('slash',.8,.8+n*.07);cutFx.push({x:W/2+(Math.random()-.5)*380,y:GY-420+(Math.random()-.5)*380,a:Math.random()*3,t:0,l:1300,big:1});shake=22;buzz(12)}
    if(G.t>1.15){G.s='fight';if(save.fur===2){G.hp=Math.min(G.mx,G.hp+1);pop('+1 VIE',{c:'#ff7a8a',z:90});Snd.play('heal',1)}imp(1,1.5);shake=50;Snd.play('boom',1);f.st='wait';f.wt=.8;f.tg=D_().stun;f.sp=20;G.score+=500;dmg(f.hpM*(save.fur===2?.15:.3))}}
  else if(G.s==='cut')stepCut(d);
  else if(G.s==='reveal'&&G.t>4.2)afterReveal()}
/* ---------- dessin ---------- */
const SG=()=>G.f&&G.f.sa&&!IMP&&G.s==='fight'?G.f.sig[2]:'';
function sigBack(){const f=G.f,k=SG(),C=MASKS[G.i].eye;if(!k)return;dim(k==='noir'?.3:.42);
  if(k==='fete')for(let i=0;i<9;i++){const x=(i*137+T*60)%(W+120)-60;c.globalAlpha=.16+.08*sin(T*3+i);poly([[x,-20],[x+30,-20],[x+190*sin(T*.7+i)+90,GY],[x+190*sin(T*.7+i)-90,GY]],['#ff964a','#ff5a9a','#ffd06a'][i%3])}
  if(k==='pluie'){c.globalAlpha=.55;c.strokeStyle=C;c.lineWidth=5;c.beginPath();for(let i=0;i<60;i++){const y=(rnd(i+7)*H+T*(2600+rnd(i)*900))%(H+300)-150,x=rnd(i+3)*W+60-y*.05;c.moveTo(x,y);c.lineTo(x-9,y+150)}c.stroke()}
  if(k==='foudre')for(let j=0;j<3;j++){const s=Math.floor(T*5)+j*31,X=rnd(s)*W;c.globalAlpha=.55;c.strokeStyle='#bcd0ff';c.lineWidth=7;c.beginPath();c.moveTo(X,-20);for(let i=1;i<8;i++)c.lineTo(X+(rnd(i+s)-.5)*200,i*GY/7);c.stroke()}
  if(k==='griffes')for(let i=0;i<5;i++){const q=(T*.9+i*.2)%1,x=W*.3+i*150,l=260*sin(q*Math.PI);c.globalAlpha=.5*(1-q);c.save();c.translate(x,GY-620+i%2*180);c.rotate(1.1);poly([[-l,0],[0,-12],[l,0],[0,12]],C);c.restore()}
  c.globalAlpha=1}
function sigFoe(){const f=G.f,k=SG();if(k!=='copies')return;for(let i=0;i<4;i++){c.save();c.globalAlpha=.3;c.translate([-250,-130,70,130][i]*.45+sin(T*2+i*2)*10,0);c.scale(.94-.06*(i%2),.94-.06*(i%2));drawFoe(f);c.restore()}c.globalAlpha=1}
function sigFront(){const f=G.f,k=SG();if(!k)return;if(k==='noir'){const x=sx(-8),y=sy(-130),q=c.createRadialGradient(x,y,120,x,y,640);q.addColorStop(0,'rgba(0,4,3,0)');q.addColorStop(1,'rgba(0,4,3,.96)');c.fillStyle=q;c.fillRect(-90,-90,W+180,H+180)}
  const l=f.sT-f.t;if(l>0){const e=1.25-l,a=cl(e*6)*cl(l*5),x=(1-eo(cl(e/.25)))*W;c.globalAlpha=a;poly([[-40,GY-655],[W+40,GY-715],[W+40,GY-535],[-40,GY-475]],'rgba(8,4,12,.88)');poly([[-40,GY-663],[W+40,GY-723],[W+40,GY-713],[-40,GY-653]],MASKS[G.i].eye);txt(f.sig[0],W/2+x,GY-565,f.sig[0].length>14?78:112,'#fff','center',900,F_,10);txt('ATTAQUE SIGNATURE',W/2-x,GY-742,38,MASKS[G.i].eye,'center',800,F_,10);c.globalAlpha=1}}
const F_='"Roboto Condensed","sans-serif-condensed","Bahnschrift",sans-serif',FJ='"Noto Serif CJK JP","Yu Gothic",serif';
function txt(s,x,y,z,f='#fff',al='center',w=700,ff=F_,st=0){c.font=`${w} ${z}px ${ff}`;c.textAlign=al;if(st){c.lineJoin='round';c.lineWidth=st;c.strokeStyle='#08050c';c.strokeText(s,x,y)}c.fillStyle=f;c.fillText(s,x,y)}
function btn(x,y,w,hh,s,f,o={}){btns.push({x,y,w,h:hh,f});poly([[x+18,y],[x+w,y],[x+w-18,y+hh],[x,y+hh]],o.c||'#e3202f');txt(s,x+w/2,y+hh/2+(o.z||56)*.36,o.z||56,o.t||'#fff')}
function radial(x,y,n,r0,f,s){c.fillStyle=f;c.beginPath();for(let i=0;i<n;i++){const g=rnd(i+s)*TAU,w=.006+rnd(i+s+9)*.024,r=r0*(.8+rnd(i+s+4)*.7);c.moveTo(x+cos(g)*r,y+sin(g)*r);c.lineTo(x+cos(g-w)*2800,y+sin(g-w)*2800);c.lineTo(x+cos(g+w)*2800,y+sin(g+w)*2800)}c.fill()}
function scene(pi){const B=bg(pi);if(IMP){c.fillStyle=IMP===1?'#fff':'#000';c.fillRect(-90,-90,W+180,H+180);radial(sx(-8),sy(-130),60,260,IMP===1?'#000':'#fff',Math.floor(T*60))}else{c.drawImage(B.k,-12,-12,W+24,H+24);
   weather(pi);
   grass(B,0,GY-108,-40)}}
function grass(B,l,y,dx){const f=B.gr[l][Math.floor(T*7+l*3)%8];c.drawImage(f,dx,y,W+80,(f.height/f.width)*(W+80))}
function fore(pi){if(IMP)return;const B=bg(pi);grass(B,1,GY-70,-40);c.fillStyle=PAL[pi][5];c.fillRect(-60,GY+100,W+120,H);grass(B,2,GY+20,-40);c.fillStyle=PAL[pi][6];c.fillRect(-60,GY+272,W+120,H);c.drawImage(B.v,-12,-12,W+24,H+24)}
function drawFoe(f){const z=MV.sc||1;if(z!==1&&!f.dbl){c.save();c.scale(z,z);drawFoe_(f);c.restore()}else drawFoe_(f)}
function drawFoe_(f){const p=clone(f.p),t2=Math.floor(T*12)/12;if(f.st==='wait'||f.st==='in'){p.hF[1]+=sin(t2*3)*5;p.tor+=sin(t2*2.2)*.02}if(f.hurt>0)p.x-=Math.random()*10;const a=f.q[0];if(a&&a.cue&&!a.go)p.x+=(Math.random()-.5)*3;
  if(f.el&&!IMP&&parts.length<120&&Math.random()<.5)parts.push({x:sx(60+Math.random()*90),y:sy(-Math.random()*220),vx:(Math.random()-.5)*60,vy:-160-Math.random()*220,t:0,d:.7,g:-200,c:Math.random()<.5?'#ff4a2a':'#ffb03a',w:2+Math.random()*3});
  if(f.dbl){HC=DOUBLE;hero(p,t2,-1);
    if(!IMP){const s=[p.x+sin(p.tor)*54,-p.h-cos(p.tor)*54],r=p.tor*.45+p.head;c.save();c.scale(-1,1);c.translate(s[0]+sin(p.tor)*8+sin(r)*17+3,s[1]-8-cos(r)*17);c.rotate(r);c.scale(.17,.17);mask(.8,f.mi?1:0);c.restore()}HC=HERO}
  else{p.crack=f.mi?1:0;monster(p,t2,-1)}}
function world(){c.save();c.translate(W/2,GY);c.scale(cam.z,cam.z);c.translate(-cam.x,0);sigFoe();if(G.f&&G.s!=='cutend'&&G.s!=='cut'&&G.ps!=='cut')drawFoe(G.f);const p=clone(H1.p),t2=Math.floor(T*12)/12;p.h+=sin(t2*3)*1.2;
  const P=heroPts(p);trailP.unshift([P.ha,P.tip]);if(trailP.length>6)trailP.pop();if(trailP.length>2&&!IMP){let v=Math.hypot(trailP[0][1][0]-trailP[2][1][0],trailP[0][1][1]-trailP[2][1][1]);if(v>38){const A=[],B=[];trailP.slice(0,5).forEach((q,i)=>{const k=.45+i*.11;A.push(q[1]);B.unshift([lerp(q[0][0],q[1][0],k),lerp(q[0][1],q[1][1],k)])});poly(A.concat(B),'rgba(255,238,232,.88)')}}
  if(!IMP)for(const g of ghosts){c.globalAlpha=.42*(1-g.t/.22);heroBody(g.p,t2,0,HC.red)}c.globalAlpha=1;if(G.inv>0&&G.s==='fight')c.globalAlpha=.75;hero(p,t2,1);c.globalAlpha=1;c.restore()}
function fx(){c.lineCap='round';if(bolt>0){const X=sx(96),k=bolt/.3;for(const[w,q]of[[46*k,'rgba(140,180,255,.5)'],[18*k,IMP?col(0):'#fff']]){c.strokeStyle=q;c.lineWidth=w;c.beginPath();c.moveTo(X-120,-40);for(let i=1;i<10;i++)c.lineTo(X+(rnd(i+bs_)-.5)*190*(1-i/10),i*(GY-300)/9);c.stroke()}}for(const p of parts){const k=1-p.t/p.d;if(p.c==='dust'){c.globalAlpha=.35*k;limb([p.x,p.y],[p.x,p.y],p.w*(1.6-k*.6),p.w*(1.6-k*.6),PAL[G.i||0][4][1]);c.globalAlpha=1;continue}c.strokeStyle=IMP?col(0):p.c;c.lineWidth=p.w*k*2.4;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.045,p.y-p.vy*.045);c.stroke()}
  for(const k of cutFx){const q=1-k.t/.3,l=k.l*(.6+.4*eo(k.t/.06)),w=(k.big?26:13)*q;c.save();c.translate(k.x,k.y);c.rotate(k.a);if(!IMP){c.globalAlpha=.4*q;poly([[-l,0],[0,-w*2.6],[l,0],[0,w*2.6]],'#ff3040');c.globalAlpha=1}poly([[-l,0],[0,-w],[l,0],[0,w]],IMP?col(0):'#fff');c.restore()}}
function weak(f){const x=sx(92),y=sy(-165),q=(T*2.4)%1;c.save();c.translate(x,y);c.rotate(f.wk*Math.PI/2);for(const[g,w]of[['rgba(8,4,12,.8)',12],['#ffe07a',0]]){const o=-26+eo(q)*52;poly([[-150-w,-13-w],[30+o,-13-w],[30+o,-52-w*1.5],[128+o+w*1.4,0],[30+o,52+w*1.5],[30+o,13+w],[-150-w,13+w]],g)}c.restore()}
let rets=[];
function dart(x,y,z,a,C){c.save();c.translate(x,y);c.rotate(a);for(const[q,f]of[[z+9,'rgba(8,4,12,.85)'],[z,C]])poly([0,1,2,3,4,5,6,7].map(i=>{const g=i*Math.PI/4,d=i%2?q*.36:q*1.25;return[cos(g)*d,sin(g)*d]}),f);limb([0,0],[0,0],z*.24,z*.24,'#0b0710');c.restore()}
function darts(){if(IMP)return;const f=G.f,x=sx(-8),y=sy(-130),X=sx(100),Y=sy(-190),C=MASKS[G.i].eye;for(const q of rets){const k=q.t/.15;dart(lerp(x,X,k),lerp(y,Y,k),30,T*30,'#ffe07a')}
  if(f.st!=='atk')return;for(const a of f.q){if(a.k!=='t')continue;const r=a.T-f.t;if(r>a.W)continue;const k=r/a.W,px=lerp(x,X,k),py=lerp(y,Y,k)-sin(k*Math.PI)*70;c.globalAlpha=.4;poly([[px,py-12],[px+190*k+40,py-50*k],[px,py+12]],C);c.globalAlpha=1;dart(px,py,38,-T*22,C);dart(px,py,25,-T*22,'#fff')}
  const a=f.q[0];if(a&&a.k==='t'&&a.T-f.t<a.W){const n=a.T-f.t<.12;c.strokeStyle='rgba(8,4,12,.6)';c.lineWidth=18;c.beginPath();c.arc(x,y,70,0,TAU);c.stroke();c.strokeStyle=n?'#ffe07a':'#fff';c.lineWidth=8;c.beginPath();c.arc(x,y,70,0,TAU);c.stroke();if((save.tut.t||0)<3)txt('TAPE QUAND ÇA ARRIVE SUR LE CERCLE',W/2,GY+310,52,'#ffe07a','center',900,F_,14);pips()}}
function ring(){darts();const f=G.f,a=f.q[0];if(!a||f.st!=='atk'||IMP||a.k==='t')return;const r=a.T-f.t;if(r>a.W)return;if(a.k==='h'||a.k==='f')return ring2(a,r);const x=sx(-8),y=sy(-130),red=a.k==='r';let k=cl(r/a.W);if(a.k==='d')k=k>.45?.62+(k-.45)*.69:k*1.378;
  const R=74+k*330,C=red?'#ff2a3c':'#ffffff',al=cl((1-k)*2.4)*((f.hid||f.sa&&f.sig[2]==='voile')&&!red&&r>.09?1-.88*cl((.62-k)*6):1);c.save();c.translate(x,y);if(red)c.rotate(Math.PI/4);c.globalAlpha=al;
  const sh=(q,w)=>{c.lineWidth=w;c.beginPath();if(red)c.rect(-q*.8,-q*.8,q*1.6,q*1.6);else c.arc(0,0,q,0,TAU);c.stroke()};c.strokeStyle='rgba(8,4,12,.55)';sh(R,18);sh(74,16);c.strokeStyle=C;sh(R,9);c.globalAlpha=al*(r<.15&&!red?1:.6);c.strokeStyle=r<.15&&!red?'#ffe07a':C;sh(74,7);c.restore();
  if(red){c.globalAlpha=al;txt('!',x,y+34,100,'#ff2a3c','center',900,F_,14);c.globalAlpha=1}
  pips()}
function sym(k,x,y,z){const C={r:'#ff3a4a',h:'#8fd0ff',f:'#c8a8ff'}[k]||'#fff',D='rgba(8,4,12,.85)';for(const[q,f]of[[z+6,D],[z,C]]){if(k==='r')poly([[x-q*1.2,y],[x,y-q*1.2],[x+q*1.2,y],[x,y+q*1.2]],f);else if(k==='t')poly([0,1,2,3,4,5,6,7].map(i=>{const g=i*Math.PI/4,d=i%2?q*.45:q*1.3;return[x+cos(g)*d,y+sin(g)*d]}),f);else if(k==='h')limb([x-z*.8,y],[x+z*.8,y],q*.75,q*.75,f);else limb([x,y],[x,y],q,q,f)}if(k==='f')limb([x,y],[x,y],z*.5,z*.5,'#1b0e1e')}
const star=(x,y,z,f)=>{const P=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?z*.45:z;P.push([x+cos(a)*q,y+sin(a)*q])}poly(P,f)};
function pips(){let j=0;const f=G.f;for(const q of f.q){sym(q.k,W/2+(j-(f.q.length-1)/2)*60,GY-705,j?11:17);j++}}
function ring2(a,r){const x=sx(-8),y=sy(-130),k=cl(r/a.W),h=a.k==='h',C=h?'#8fd0ff':'#c8a8ff',al=cl((1-k)*2.4);c.globalAlpha=al*(h?1:cl(r/.25+.15));c.lineCap='butt';const R=74+k*330;c.strokeStyle='rgba(8,4,12,.55)';c.lineWidth=18;if(!h)c.setLineDash([26,22]);c.beginPath();c.arc(x,y,R,0,TAU);c.stroke();c.strokeStyle=C;c.lineWidth=9;c.beginPath();c.arc(x,y,R,0,TAU);c.stroke();c.setLineDash([]);
  if(h){c.lineWidth=20;c.strokeStyle='rgba(8,4,12,.6)';c.beginPath();c.arc(x,y,74,0,TAU);c.stroke();c.strokeStyle='#fff';if(r<0){c.beginPath();c.arc(x,y,74,-Math.PI/2,-Math.PI/2+TAU*cl(-r/(a.D-.08)));c.stroke()}txt('MAINTIENS',x,GY-610,64,C,'center',900,F_,14)}else if(!save.tut.v)txt('FEINTE : NE TAPE PAS',W/2,GY+300,72,C,'center',900,F_,16);c.globalAlpha=1;pips()}
function hud(){const f=G.f,y=150;txt(f.n+(f.el?'  ·  RAGE':''),W/2,y,58,f.el?'#ff6a4a':'#fff','center',800,F_,12);txt(f.k,W/2,y+62,40,MASKS[G.i].eye,'center',700,FJ,10);
  const w=720,x=(W-w)/2,k=cl(f.po/f.hpM);poly([[x-8,y+86],[x+w+8,y+86],[x+w-4,y+116],[x+4,y+116]],'rgba(6,3,10,.75)');G.lag=lerp(G.lag??1,k,.07);if(G.lag<k)G.lag=k;poly([[W/2-w/2*G.lag,y+91],[W/2+w/2*G.lag,y+91],[W/2+w/2*G.lag-6,y+111],[W/2-w/2*G.lag+6,y+111]],'#fff');poly([[W/2-w/2*k,y+91],[W/2+w/2*k,y+91],[W/2+w/2*k-6,y+111],[W/2-w/2*k+6,y+111]],k<.3?'#ffb03a':'#e3202f');
  if(f.ms>1)for(let i=0;i<f.ms;i++){c.globalAlpha=i<f.mi?.25:1;limb([W/2+(i-.5)*44,y+144],[W/2+(i-.5)*44,y+144],11,11,'#f3ece0');c.globalAlpha=1}
  const by=H-190;for(let i=0;i<G.mx;i++){c.save();c.translate(96+i*76,by+30);c.rotate(-.5);const s=i<G.hp?30:22;smooth([[-s,0],[0,-s*.75],[s,0],[0,s*.75]],i<G.hp?'#ff4a55':'rgba(255,255,255,.16)');c.restore()}if(G.guard)txt(G.guard>1?'盾盾':'盾',96+G.mx*76+(G.guard>1?22:0),by+46,44,'#9fd0ff','center',700,FJ);
  txt(G.score.toLocaleString('fr-FR'),70,by-40,46,'#fff','left',800);if(G.combo>2)txt('×'+G.combo,70,by-96,58,'#ffe07a','left',900);
  const fx_=W-150,fy=by-10,full=G.fury>=1;c.lineWidth=16;c.strokeStyle='rgba(8,4,12,.7)';c.beginPath();c.arc(fx_,fy,82,0,TAU);c.stroke();c.strokeStyle=full?'#ffe07a':'#ff4a55';c.beginPath();c.arc(fx_,fy,82,-Math.PI/2,-Math.PI/2+TAU*Math.max(.001,G.fury));c.stroke();const s=full?1+sin(T*9)*.06:1;limb([fx_,fy],[fx_,fy],66*s,66*s,full?'#e3202f':'rgba(20,8,20,.75)');txt('怒',fx_,fy+26,72,full?'#fff':'rgba(255,255,255,.35)','center',700,FJ);
  if(full&&!save.tut.f&&G.s==='fight')txt('Fureur prête : touche ici !',W-50,fy-130,46,'#ffe07a','right',800,F_,12);
  if(full&&G.s==='fight')btns.push({x:fx_-110,y:fy-110,w:220,h:220,f:furyGo});
  btns.push({x:W-150,y:70,w:150,h:130,f:pause});c.fillStyle='rgba(255,255,255,.75)';c.fillRect(W-98,112,12,44);c.fillRect(W-72,112,12,44)}
function pause(){if(G.s==='fight'||G.s==='exec'||G.s==='choc'||G.s==='cut'){G.ps=G.s;G.s='pause';ptr=null;Snd.pause()}}
function resume(){G.s=G.ps;G.ps='';hold=.99;Snd.resume()}
function dim(a){c.fillStyle=`rgba(5,2,9,${a})`;c.fillRect(-90,-90,W+180,H+180)}
function closeup(){const pi=G.i;c.drawImage(bg(pi).k,-W*.5,-H*.5,W*2,H*2);const y=EY(),s=5.6+Math.min(1,G.t)*.5;c.save();c.translate(W/2,y);c.scale(s,s);c.rotate(sin(T*2)*.03);
  const hh=[];for(let i=0;i<30;i++){const a=i/30*TAU,r=i%2?64:98+sin(Math.floor(T*12)/12*9+i*2)*9;hh.push([cos(a)*r*.86,sin(a)*r*1.06])}poly(hh,MV.rim);c.translate(-1.5,1.4);poly(hh,col('#08050e'));mask(G.s==='exec'?.15+.1*sin(T*20):0,G.cn/G.cuts.length*.8+(G.f.mi?.2:0));c.restore()}
function drawExec(){closeup();const k=G.cuts[G.cn],y=EY();fx();if(k&&!IMP){const L=430,q=(T*1.3)%1;c.save();c.translate(W/2,y);c.rotate(k.a);c.lineCap='round';c.strokeStyle='rgba(8,4,12,.6)';c.lineWidth=26;c.beginPath();c.moveTo(-L,0);c.lineTo(L,0);c.stroke();c.setLineDash([34,34]);c.strokeStyle='#fff';c.lineWidth=11;c.stroke();c.setLineDash([]);poly([[L+58,0],[L-10,-42],[L-10,42]],'#fff');c.globalAlpha=1-q*.6;limb([-L+q*2*L,0],[-L+q*2*L,0],27,27,'#ffe07a');c.restore();
   txt('TRANCHE LE MASQUE',W/2,H*.8,74,'#fff','center',900,F_,14);if(!save.tut.x)txt('Glisse le long de la ligne',W/2,H*.8+66,46,'#ffe07a','center',600,F_,10);const w=700*cl(G.tl/G.tM);poly([[W/2-w/2,H*.86],[W/2+w/2,H*.86],[W/2+w/2-6,H*.86+16],[W/2-w/2+6,H*.86+16]],'#ff4a55')}}
function drawReveal(){const pi=G.i,f=G.f,t=G.t,last=G.final&&f.dbl;c.fillStyle='#07050b';c.fillRect(-90,-90,W+180,H+180);if(last){c.save();c.translate(W/2,EY());c.scale(2.15,2.15);face(t<1.4?0:eo((t-1.4)/.15),Math.floor(T*12)/12);c.restore()}else{c.globalAlpha=cl(1.2-t);c.drawImage(bg(pi).k,-W*.5,-H*.5,W*2,H*2);c.globalAlpha=1}
  const fall=ei((t-.45)/.9);for(const r of[0,1]){c.save();c.translate(W/2+(r?1:-1)*(eo((t-.2)/.4)*26+fall*150),EY()+fall*1700*(r?1:.8));c.rotate((r?1:-1)*fall*.8);c.scale(6,6);c.beginPath();c.moveTo(CRACK[0][0],-150);CRACK.forEach(q=>c.lineTo(q[0],q[1]));c.lineTo(CRACK[7][0],150);c.lineTo(r?150:-150,150);c.lineTo(r?150:-150,-150);c.closePath();c.clip();mask(0,0);c.restore()}fx();
  if(t>1.2){c.globalAlpha=cl((t-1.2)*2);const y=last?H*.82:H*.46;if(last){c.fillStyle='rgba(5,2,9,.6)';c.fillRect(-90,y-80,W+180,120)}txt(G.final?f.say:'« Encore. »',W/2,y,54,'#fff','center',500,FJ);c.globalAlpha=1}if(G.final&&t>.9){const k=eo((t-.9)/.18),y=last?H*.17:H*.27;c.save();c.globalAlpha=k;c.translate(W/2,y);c.rotate(-.12);c.scale(3-2*k,3-2*k);txt(G.rk,0,0,300,RC[G.rk],'center',900,F_,30);c.restore();c.globalAlpha=k;txt(G.hits?G.hits+(G.hits>1?' coups reçus':' coup reçu'):'Sans une égratignure',W/2,y+80,44,'#d8cde0','center',600);c.globalAlpha=1}if(t>2.2)txt('Touche pour continuer',W/2,H*.93,36,'rgba(255,255,255,.45)')}
function tog(x,y,l,k){btn(x,y,290,88,l+(save[k]?' : oui':' : non'),()=>{save[k]=!save[k];store();if(k==='snd')Snd.set(save.snd)},{c:save[k]?'#3a1830':'#1a1020',z:38,t:save[k]?'#fff':'#8b8194'})}
function toggles(y){tog(85,y,'Son','snd');tog(395,y,'Vibre','vib');tog(705,y,'Flashs','flash')}
function updBtn(y){const s=upd.st;if(s==='new')btn(140,y,800,120,'Mettre à jour · '+upd.v,()=>{upd.st='dl';upd.p=0;N.startUpdate()},{c:'#1f8f5f',z:50});
  else if(s==='dl'){poly([[140,y],[940,y],[940,y+120],[140,y+120]],'#142a22');c.fillStyle='#1f8f5f';c.fillRect(140,y,800*upd.p/100,120);txt(upd.p>=100?'Installation…':'Téléchargement '+upd.p+' %',W/2,y+58,46);txt('Le jeu va se fermer : rouvre-le ensuite',W/2,y+100,32,'#cfe8dc')}
  else if(s==='err')btn(140,y,800,120,upd.msg||'Échec. Réessayer',()=>{upd.st='chk';N.checkUpdate()},{c:'#5a2030',z:42});
  else if(N)btn(240,y+16,600,84,s==='chk'?'Vérification…':s==='ok'?'Jeu à jour ✓':'Chercher une mise à jour',()=>{if(s!=='chk'){upd.st='chk';N.checkUpdate()}},{c:'rgba(30,14,32,.85)',z:38,t:'#cfc4d8'})}
function draw(){btns.length=0;IMP=impT>0?impN:0;c=main;c.setTransform(1,0,0,1,0,0);c.fillStyle='#07050b';c.fillRect(0,0,cvs.width,cvs.height);const sh=shake>.6?shake:0;c.setTransform(SC,0,0,SC,OX+(Math.random()-.5)*sh*SC,(Math.random()-.5)*sh*SC);c.globalAlpha=1;if(CN)return drawCine();const s=G.s==='pause'?G.ps:G.s,pi=(s==='cut'||s==='cutend'?G.nx:G.i)||0;
  if(s==='title'){MV=MASKS[0];scene(0);c.save();c.translate(W/2,GY);c.scale(2.62,2.62);hero({...HP_.rest,x:-10},Math.floor(T*12)/12);c.restore();fore(0);
    c.save();c.translate(W/2,H*.19);c.scale(1.9,1.9);c.rotate(sin(T)*.05);mask(.5+.5*sin(T*.8),0);c.restore();txt('KAMEN DUEL',W/2,H*.35,150,'#fff','center',900,F_,24);txt('仮面の決闘',W/2,H*.35+76,54,'#ffe0d0','center',700,FJ,12);
    const y0=Math.min(GY+50,H-716),nn=save.night>0;if(save.run){btn(90,y0,740,140,'REPRENDRE',cont,{z:74});txt((save.run.mode==='tour'?'Tour':'Nuit '+(save.run.n0+1))+'  ·  '+FOES[save.run.i].n,W/2-80,y0-22,40,'#ffe07a','center',700,F_,10);btn(850,y0,140,140,'×',drop,{c:'#4a1836',z:90})}else btn(nn?230:190,y0,nn?620:700,140,nn?'NUIT '+(sel+1):'COMBATTRE',()=>{const go=()=>newRun(sel);if(sel===0&&!save.cin.a)cine('a',go);else go()},{z:78});if(nn&&!save.run){btn(90,y0,130,140,'‹',()=>{sel=Math.max(0,sel-1)},{c:'#4a1836',z:90});btn(860,y0,130,140,'›',()=>{sel=Math.min(save.night,sel+1)},{c:'#4a1836',z:90})}
    btn(90,y0+156,440,100,'Tour sans fin',()=>newRun(0,'tour'),{c:'#4a1836',z:46});btn(550,y0+156,440,100,'Défi du jour',()=>newRun(0,'jour'),{c:'#4a1836',z:46});
    [['Duels','duels'],['Armes','armes'],['Forge','forge'],['Style','style'],['Missions','missions'],['Succès','succes']].forEach((q,i)=>btn(90+i%3*305,y0+270+(i>2?98:0),290,86,q[0],()=>open(q[1]),{c:'#2c1430',z:40}));updBtn(y0+466);toggles(H-120);
    txt((save.best?'Record '+save.best.toLocaleString('fr-FR')+'   ·   ':'')+save.ash+' cendres',W/2,H*.35+136,42,'#ffe07a','center',700,F_,8);txt('v'+VER,W-30,54,28,'rgba(255,255,255,.4)','right',500)}
  else if(s==='forge'||s==='style'||s==='succes'||s==='armes'||s==='duels'||s==='missions')menu(s);
  else if(s==='exec')drawExec();else if(s==='reveal')drawReveal();
  else{scene(pi);if(s==='fury'&&!IMP)dim(cl(G.t*5)*.82);sigBack();world();fore(pi);sigFront();if(s==='cut')drawCut();fx();if(s==='cut')hudCut();if(s==='cutend')drawCutEnd();
    if(s==='fight'){ring();hud();const f=G.f;if(f.st==='in'&&f.t<1.5){const k=eo(f.t/.3);c.globalAlpha=k;txt(f.k,W/2,GY-560,230,MASKS[pi].eye,'center',700,FJ,20);txt(f.n,W/2,GY-440,96,'#fff','center',900,F_,16);c.globalAlpha=1}
      if(f.st==='open'&&!IMP){const k=f.op/f.opM;txt('TRANCHE !',W/2,GY-690,92+sin(T*20)*4,'#ffe07a','center',900,F_,16);poly([[W/2-200*k,GY-660],[W/2+200*k,GY-660],[W/2+200*k,GY-650],[W/2-200*k,GY-650]],'#ffe07a');weak(f);if((save.tut.w||0)<6)txt('Tranche dans le sens de la flèche',W/2,GY+330,56,'#ffe07a','center',700,F_,12);else if(!save.tut.s)txt('Glisse le doigt plusieurs fois',W/2,GY+330,56,'#fff','center',700,F_,12)}
      if(freeze){txt(['','TAPE !','GLISSE !','MAINTIENS !'][freeze],W/2,GY+300,130,['','#fff','#ff4a5a','#8fd0ff'][freeze],'center',900,F_,20);txt(['','quand le cercle se referme','le rouge ne se pare pas','garde le doigt appuyé jusqu’au bout'][freeze],W/2,GY+375,50,'#ffe0d0','center',600,F_,10)}}
    if(s==='choc'){hud();if(!IMP){const x=sx(-8),y=sy(-130),k=cl(G.n/G.nd),q=cl(1-(G.t-.25)/2.45);c.lineWidth=30;c.strokeStyle='rgba(8,4,12,.7)';c.beginPath();c.arc(x,y,190,0,TAU);c.stroke();c.lineWidth=20;c.strokeStyle='#ffe07a';c.beginPath();c.arc(x,y,190,-Math.PI/2,-Math.PI/2+TAU*Math.max(.001,k));c.stroke();txt('MARTÈLE !',W/2,GY+300,140+sin(T*30)*10,'#ffe07a','center',900,F_,22);txt('Tape le plus vite possible',W/2,GY+375,48,'#fff','center',600,F_,10);poly([[W/2-300*q,GY+405],[W/2+300*q,GY+405],[W/2+300*q,GY+421],[W/2-300*q,GY+421]],'#ff4a55')}}
    if(flash>0){c.fillStyle=`rgba(255,20,40,${flash*.5})`;c.fillRect(-90,-90,W+180,H+180)}
    if(s==='dead'){dim(cl(G.t/1.2)*.78);if(G.t>.9){txt('死',W/2,H*.3,300,'#e3202f','center',700,FJ);txt(G.rec?'NOUVEAU RECORD':'TU ES TOMBÉ',W/2,H*.39,82,G.rec?'#ffe07a':'#fff','center',900);stats(H*.47);txt('Vaincu par '+FOES[G.i].n,W/2,H*.075,48,'#ffb3a0','center',800);txt(tip(),W/2,H*.075+62,37,'#ffe07a','center',600);const re=canRe(),y=H*.66;if(re)btn(140,y,800,150,'Reprendre ce duel · '+COST+' cendres',retry,{z:46});btn(190,y+(re?170:0),700,re?120:150,re?'Tout recommencer':'REJOUER',()=>newRun(G.n0,G.mode),{z:re?54:78,c:re?'#4a1836':'#e3202f'});btn(290,y+(re?310:180),500,104,'Accueil',home,{c:'#3a1830',z:46})}}
    if(s==='win'){dim(.8);txt('己',W/2,H*.26,280,'#ffe07a','center',700,FJ);txt('NUIT '+(G.night+1)+' TERMINÉE',W/2,H*.35,88,'#fff','center',900);txt('Le masque est tombé. Il t’allait bien.',W/2,H*.35+72,44,'#d8cde0','center',500,FJ);stats(H*.47);btn(190,H*.66,700,150,'NUIT '+(G.night+2),()=>newRun(G.night+1),{z:78});btn(290,H*.66+180,500,104,'Accueil',home,{c:'#3a1830',z:46})}
    if(s==='cur'){dim(.8);txt('MALÉDICTION',W/2,H*.2,100,'#c65bff','center',900);txt('La tour exige un prix. Choisis lequel.  + 30 cendres',W/2,H*.2+70,42,'#d8c0ea');G.cc.forEach((u,i)=>{const y=H*.3+i*290;if(G.t>.4)btns.push({x:90,y,w:900,h:255,f:()=>takeC(i)});poly([[114,y],[990,y],[966,y+255],[90,y+255]],'#8d3fd0');poly([[122,y+6],[982,y+6],[960,y+249],[98,y+249]],'#1a0a26');txt(u[1]+(CU(u[0])?'  +':''),160,y+110,70,'#fff','left',900);txt(u[2],160,y+182,46,'#d8c0ea','left',500)})}
    if(s==='way'){dim(.8);txt('UNE HALTE',W/2,H*.2,100,'#fff','center',900);txt('Une seule. Prochain : '+FOES[G.nx].n,W/2,H*.2+70,44,'#ffb3a0');ways().forEach((u,i)=>{const y=H*.28+i*290,k=eo((G.t-i*.09)/.3);c.save();c.translate((1-k)*500,0);if(G.t>.4)btns.push({x:90,y,w:900,h:255,f:()=>takeW(i)});if(!u[5])c.globalAlpha=.5;poly([[114,y],[990,y],[966,y+255],[90,y+255]],u[3]);poly([[122,y+6],[982,y+6],[960,y+249],[98,y+249]],u[4]);txt(u[2],215,y+168,120,u[3],'center',700,FJ);txt(u[0],320,y+112,62,'#fff','left',900);txt(u[1],320,y+180,38,'#d8cde0','left',500);c.restore()})}
    if(s==='up'){dim(.76);txt(G.buy?'LE MARCHAND':'CHOISIS UN DON',W/2,H*.2,88,'#fff','center',900);txt('Prochain : '+FOES[G.nx].n+(G.mode==='hist'?'':'   ·   Étage '+(G.fl+1)),W/2,H*.2+66,44,'#ffb3a0');G.ch.forEach((u,i)=>{const au=u[3],fz=!au&&FUS.find(q=>!U(q[0])&&!U(u[0])&&(q[2]===u[0]&&U(q[3])||q[3]===u[0]&&U(q[2]))),y=H*.27+i*265,k=eo((G.t-i*.09)/.3);c.save();c.translate((1-k)*500,0);if(G.t>.35)btns.push({x:90,y,w:900,h:235,f:()=>take(i)});poly([[114,y],[990,y],[966,y+235],[90,y+235]],au?'#ffcf5a':'#e3202f');poly([[122,y+6],[982,y+6],[960,y+229],[98,y+229]],au?'#4a2a0c':'#1b0e1e');if(au)txt('FUSION',930,y+66,44,'#ffcf5a','right',900);if(fz)txt('Permet la fusion : '+fz[1],160,y+212,34,'#ffcf5a','left',700);txt(u[1]+(G.u[u[0]]?'  +':''),160,y+100,68,'#fff','left',900);txt(u[2],160,y+168,44,'#d8cde0','left',500);c.restore()});btn(150,H*.27+G.ch.length*265+16,780,112,G.elN?'ENRAGÉ : +45 cendres  ·  OUI':'Rendre l’ennemi enragé ?',()=>{G.elN=!G.elN},{c:G.elN?'#b5481a':'#3a1830',z:44})}}
  for(const p of pops){const k=p.t/p.d;c.globalAlpha=cl((1-k)*2.5);const z=p.z*(1+.35*(1-eo(p.t/.1)));txt(p.s,p.x,p.y-k*50,z,IMP?col(0):p.c,'center',900,F_,IMP?0:14)}c.globalAlpha=1;
  if(ptr&&ptr.path.length>1&&(s==='exec'||s==='fight'||s==='cut')&&!IMP){const P=ptr.path;c.lineCap='round';c.strokeStyle='#fff';for(let i=1;i<P.length;i++){c.globalAlpha=i/P.length*.8;c.lineWidth=i/P.length*13;c.beginPath();c.moveTo(P[i-1][0],P[i-1][1]);c.lineTo(P[i][0],P[i][1]);c.stroke()}c.globalAlpha=1}
  if(toast){toast.t+=.016;const k=eo(toast.t/.25)*cl((2.6-toast.t)*4);c.globalAlpha=k;const ty=H-330+(1-k)*60;poly([[170,ty],[910,ty],[890,ty+90],[190,ty+90]],'#ffb03a');txt(toast.s,W/2,ty+62,46,'#1b0e1e','center',900);c.globalAlpha=1;if(toast.t>2.6)toast=null}
  if(hold>0&&(s==='fight'||s==='exec'||s==='choc'||s==='cut')&&G.s!=='pause'){dim(.35);txt(Math.ceil(hold/.33),W/2,H*.4,260,'#fff','center',900,F_,24)}
  if(G.tm>0&&s==='fight'&&!IMP){c.fillStyle='rgba(70,130,255,.13)';c.fillRect(-90,-90,W+180,H+180);const w=300*G.tm/6;poly([[W/2-w,GY-880],[W/2+w,GY-880],[W/2+w,GY-868],[W/2-w,GY-868]],'#9fd0ff')}
  if(G.s==='pause'){btns.length=0;dim(.8);txt('PAUSE',W/2,H*.34,150,'#fff','center',900);btn(190,H*.45,700,150,'REPRENDRE',resume,{z:78});btn(290,H*.45+185,500,104,G.sv?'Accueil (partie gardée)':'Abandonner',()=>{Snd.resume();home()},{c:'#3a1830',z:46});toggles(H*.68);const L=[...FUS.filter(q=>U(q[0])).map(q=>[q[1],'#ffcf5a']),...UPS.filter(q=>U(q[0])).map(q=>[q[1]+(U(q[0])>1?' ×'+U(q[0]):''),'#cfc4d8']),...CUR.filter(q=>CU(q[0])).map(q=>[q[1]+(CU(q[0])>1?' ×'+CU(q[0]):''),'#c65bff'])];L.forEach((q,i)=>txt(q[0],200+i%3*340,H*.68+150+Math.floor(i/3)*52,34,q[1],'center',700))}IMP=0}
function stats(y){txt(G.score.toLocaleString('fr-FR'),W/2,y,120,'#fff','center',900);txt(`Parades ${G.par}   ·   Parfaites ${G.perf}   ·   Combo ${G.maxc}`,W/2,y+80,42,'#d8cde0');txt('Record '+save.best.toLocaleString('fr-FR')+(G.mode==='hist'?'':'   ·   Étage '+(G.kills+1)),W/2,y+146,42,'#ffe07a');txt('+ '+G.ash+' cendres',W/2,y+220,54,'#ff9a6a','center',800)}
function home(){hold=0;G={s:'title',t:0};Snd.rate(1);freeze=0;slowT=0;H1.p=clone(HP_.rest);Snd.mood('calm')}
let fm=16,fn=0,fb=0;
function quality(ms){if(ms>200||G.s!=='fight'||hold>0||fb<0)return;fm+=(ms-fm)*.03;if(++fn<150)return;fn=0;
  if(fb){if(fm>fb*.88){save.q=0;fb=-1;resize()}else fb=0;store();return}
  if(fm>23&&save.q!==540){fb=fm;save.q=save.q===700?540:700;resize()}}
function loop(n){quality(n-last);const rd=cl((n-last)/1000,0,.05);last=n;step(rd);draw();requestAnimationFrame(loop)}
window.onNative=(k,v)=>{if(k==='back'){if(CN)return cineNext(1);if(G.s==='fight'||G.s==='exec'||G.s==='choc'||G.s==='cut')pause();else if(G.s==='pause')resume();else if(G.s==='title')N.exit();else if(G.s!=='reveal'&&G.s!=='fury')home()}
  else if(k==='pause'){pause();Snd.pause()}else if(k==='resume'){if(G.s!=='pause')Snd.resume()}
  else if(k==='upd'){const o=typeof v==='string'?JSON.parse(v):v;upd={...upd,...o}}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();Snd.pause()}else if(G.s!=='pause')Snd.resume()});
addEventListener('resize',resize);cvs.addEventListener('pointerdown',down);cvs.addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up);
resize();if(N){upd.st='chk';N.checkUpdate()}last=performance.now();requestAnimationFrame(loop);
