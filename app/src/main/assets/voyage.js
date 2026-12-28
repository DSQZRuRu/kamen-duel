// Le Voyage : 36 etapes courtes, chacune avec sa regle et trois etoiles.
'use strict';
/* une etape : [ennemis, nom, regle, options, objectif 2, objectif 3]
   options : sp vitesse (plus petit = plus rapide), hp garde, one une vie, mx vies, cb coups imposes, hid cercles effaces,
   u dons offerts, wpn arme pretee, nf sans fureur, po seules les parfaites blessent, tl temps limite (s) */
const VG=[
 {n:'La plaine',s:7,e:[
  [[0],'Retrouvailles','Il est bien plus rapide qu’avant',{sp:.66,hp:1.7},['perf',10],['h',1]],
  [[1],'Sous la pluie','Que des projectiles : renvoie-les',{cb:['ttt','tttt','tt'],sp:.92,hp:1.7},['renvoi',13],['h',0]],
  [[4],'La grande lame','On te prête l’odachi : 4 coups énormes',{wpn:2,hp:1.7,sp:.85},['faille',16],['t',23]],
  [[3],'Entre chien et loup','Les cercles s’effacent avant l’impact',{hid:1,sp:.85,hp:1.4},['h',1],['perf',11]],
  [[6],'Paratonnerre','Presque que des cercles bleus',{cb:['h','hh','hq','qh'],sp:.85,hp:1.5},['tenu',8],['h',0]],
  [[2],'Verre','Tu n’as qu’une seule vie',{one:1,sp:.94,hp:1.15},['perf',10],['row',8]],
  [[5],'À la perfection','Seules les parades parfaites blessent',{po:1,sp:.9,hp:1.2},['row',8],['h',0]],
  [[0,1,2],'Trois d’affilée','Trois ennemis, sans soin entre eux',{sp:.78,hp:1.15},['c',50],['h',2]],
  [[8],'Ton reflet','Sans fureur : elle ne se remplit pas',{nf:1,sp:.9,hp:1.15},['h',2],['sig',1]]]},
 {n:'L’atelier',s:8,e:[
  [[9],'Bois vert','Que des cercles dorés et des coups rapides',{cb:['g','gq','qg','gg'],hp:1.3,sp:.92},['perf',12],['h',0]],
  [[10],'Quatre bras','On te prête les lames jumelles',{wpn:1,hp:1.5,sp:.88},['faille',20],['c',50]],
  [[11],'L’orage','Tu as Foudre et Écho. Il a deux fois plus de garde',{u:{foudre:1,echo:2,contre:1},hp:2.4,sp:.86},['row',9],['t',26]],
  [[12],'Tout est faux','Des feintes partout : ne tape pas trop vite',{cb:['fpf','ffq','pff','fqf','ffg'],hp:1.3,sp:.85},['h',0],['perf',7]],
  [[13],'Encre renversée','Cercles effacés et une seule vie',{hid:1,one:1,sp:.95},['perf',10],['t',17]],
  [[14],'Contre la montre','Bats-le en moins de 40 secondes',{tl:40,hp:1.05},['t',23],['h',1]],
  [[10,13],'Fil et pinceau','Deux ennemis, sans fureur',{nf:1},['h',2],['c',52]],
  [[9,11,12],'Heures supplémentaires','Trois ennemis. Chaque masque brisé te soigne',{u:{soif:1},mx:2,sp:.92},['h',1],['sig',2]],
  [[15],'La pièce maîtresse','Seules les parfaites et tes coupes blessent',{po:1},['h',1],['perf',13]]]},
 {n:'Le village',s:9,e:[
  [[16],'Ruelles','Que des flèches et des coups rouges : esquive',{cb:['s','sr','rs','ss','ssr'],hp:1.15,sp:.92},['red',16],['h',0]],
  [[17],'La fin de l’histoire','Une vie, mais tes coups critiquent sans arrêt',{one:1,u:{croc:3,sursis:1},hp:1.7,sp:.95},['t',15],['perf',4]],
  [[18],'Vieille querelle','On te prête le croissant : tout sur les parfaites',{wpn:3,hp:1.5,sp:.92},['row',8],['faille',16]],
  [[19],'Sans un mot','Les cercles s’effacent, et pas de fureur',{hid:1,nf:1},['h',1],['sig',1]],
  [[17],'Tempête','Il attaque beaucoup plus vite',{sp:.8,hp:.95},['h',1],['c',33]],
  [[18],'Colère noire','Ta fureur est pleine et remonte à toute vitesse',{fu:1,u:{fury:4,furie:1},hp:2.7,sp:.9},['rage',4],['t',14]],
  [[16,17],'Deux témoins','Seules les parfaites et tes coupes blessent',{po:1,hp:.9},['h',1],['row',8]],
  [[16,18,19],'Le banquet','Trois ennemis, deux vies',{mx:2,u:{soif:1}},['c',65],['h',2]],
  [[20],'Le premier, encore','Le Premier Masque, une seule vie. Tu as Phénix',{one:1,u:{phenix:1}},['h',0],['perf',14]]]},
 {n:'La montagne',s:10,e:[
  [[21],'Deux chemins','Que des côtés : gauche ou droite',{cb:['cc','ccc','cqc','cccc'],hp:1.1},['h',0],['perf',14]],
  [[22],'Cent huit coups','Martèle, encore et encore',{cb:['m','mq','qm','mm'],hp:1.15},['t',30],['h',0]],
  [[25],'Fleurs de glace','Presque que des cercles roses',{cb:['i','ii','iq','iii'],hp:1.1},['perf',13],['h',0]],
  [[24],'Ciel fermé','Projectiles et flèches à la chaîne',{cb:['ttts','stt','tst','sts'],hp:1.1},['renvoi',9],['red',7]],
  [[23],'Une seule voix','Une seule vie, sans fureur',{one:1,nf:1,hp:.72},['perf',14],['t',22]],
  [[25],'Dans le blanc','Cercles effacés, temps limité à 45 secondes',{hid:1,tl:45,hp:.85},['h',1],['t',20]],
  [[21,22],'Cordée','Deux ennemis. Tu as Ouragan : vise les failles',{u:{ouragan:1},hp:1.3},['faille',21],['h',1]],
  [[23,24,25],'Le dernier col','Trois ennemis, sans soin',{hp:.8},['c',55],['h',2]],
  [[26],'Tu peux redescendre','Le Juge, sans fureur ni erreur permise : deux vies',{mx:2,nf:1,hp:.9},['sig',2],['h',0]]]}];
/* tenues gagnees avec 20 etoiles dans une region */
const VN=20,VSK=['Voyageur','Artisan','Veilleur de nuit','Neige'];
const vk=(p,i)=>p+'-'+i,vb=(p,i)=>(save.voy||{})[vk(p,i)]||0,n3=b=>(b&1)+(b>>1&1)+(b>>2&1);
const vSum=p=>VG[p].e.reduce((s,_,i)=>s+n3(vb(p,i)),0),vAll=()=>VG.reduce((s,_,p)=>s+vSum(p),0),vOpen=p=>save.night>p;
const vNeed=12,vBoss=(p,i)=>i===8&&vSum(p)<vNeed;/* la derniere etape d'une region demande 12 etoiles */
let VP=0,VI=0;const VS=()=>VG[VP].e[VI];
const hitsN=()=>Object.values(G.dk||{}).reduce((a,b)=>a+b,0);
const VT={h:n=>n?'Au plus '+n+(n>1?' coups reçus':' coup reçu'):'Aucun coup reçu',perf:n=>n+' parades parfaites',row:n=>n+' parfaites de suite',c:n=>'Un combo de '+n,t:n=>'En moins de '+n+' secondes',faille:n=>n+' failles touchées',renvoi:n=>n+' projectiles renvoyés',tenu:n=>n+' coups bleus tenus',red:n=>n+' esquives',sig:n=>n>1?n+' signatures brisées':'Brise son attaque signature',rage:n=>n+' fureurs'};
const VV={h:hitsN,row:()=>G.mr||0,c:()=>G.maxc,t:()=>G.vt||0},vVal=k=>VV[k]?VV[k]():(G.mc||{})[k]||0;
const vLow=k=>k==='h'||k==='t',vOk=g=>vLow(g[0])?vVal(g[0])<=g[1]:vVal(g[0])>=g[1];
function voyGo(p,i){VP=p;VI=i;newRun(0,'voy')}
/* options appliquees au depart */
function voySet(){const o=G.mod;G.mc={};G.mr=0;G.vt=0;G.vp=VP;G.vi=VI;if(o.mx)G.mx=G.hp=o.mx;if(o.u)Object.assign(G.u,o.u);if(o.fu)G.fury=1;if(o.wpn!=null)G.wpn=o.wpn}
function stepVoy(rd){if(G.s!=='fight'&&G.s!=='choc'&&G.s!=='exec')return;const o=G.mod;if(!(G.s==='fight'&&(freeze||G.f.st==='in')))G.vt+=rd;G.mr=Math.max(G.mr,G.row);if(o.nf)G.fury=0;
  if(o.tl&&G.vt>=o.tl&&G.s!=='exec'){G.vto=1;G.s='dead';G.t=0;G.hp=0;Snd.mood('calm');Snd.play('boom');pose(HP_.dead,6);G.f.tg=D_().idle;G.f.q=[];end()}
  else if(o.tl){const r=Math.ceil(o.tl-G.vt);if(r<=5&&r!==G.vr&&r>0){G.vr=r;Snd.play('cue',.7,1.3)}}}
function voyNext(){if(G.ix<G.sq.length-1){G.fl++;return foe(G.sq[G.ix+1])}
  const e=VS(),old=vb(VP,VI),was=vSum(VP);let b=1;if(vOk(e[4]))b|=2;if(vOk(e[5]))b|=4;G.vb=b;G.vo=old;save.voy=save.voy||{};save.voy[vk(VP,VI)]=old|b;const nw=n3(old|b)-n3(old);G.s='win';G.t=0;G.wf=0;end();G.vn=nw*20;save.ash+=G.vn;
  if(was<VN&&vSum(VP)>=VN&&!save.skins.includes(7+VP)){save.skins.push(7+VP);G.vsk=VP+1}
  if(vAll()>=54)ach('voy1');if(vAll()>=108)ach('voy2');store();Snd.play('perfect',1)}
function voyAfter(){let i=VI+1,p=VP;if(i>8){i=0;p++}if(p>=VG.length||!vOpen(p)||vBoss(p,i))return open('voy');voyGo(p,i)}
/* objectifs pendant le duel */
function voyHud(y){const e=VS();if(G.sq.length>1)txt('ENNEMI '+(G.ix+1)+' / '+G.sq.length,W/2,y+122,34,'#ffb37a','center',800,F_,8);
  [e[4],e[5]].forEach((g,j)=>{const v=vVal(g[0]),low=vLow(g[0]),ok=vOk(g),dead=low&&!ok,x=130,Y=y-6+j*54;star(x,Y,20,dead?'#4a3a50':ok?'#ffe07a':'#8b7a98');
    txt(VT[g[0]](g[1]),x+40,Y+13,36,dead?'#7d6f86':ok&&!low?'#ffe07a':'#fff','left',700,F_,8);txt(g[0]==='t'?Math.floor(v)+' s':low?''+v:Math.min(v,g[1])+' / '+g[1],W-130,Y+13,38,dead?'#7d6f86':ok?'#ffe07a':'#fff','right',800,F_,8)});
  if(G.mod.tl){const r=Math.max(0,G.mod.tl-G.vt);txt(Math.ceil(r)+' s',W/2,y+(G.sq.length>1?215:165),r<10?84:64,r<10?'#ff5a4a':'#fff','center',900,F_,12)}}
/* carte : quatre regions, neuf etapes chacune */
function voyMenu(){txt('Des duels courts, chacun avec sa règle. '+vAll()+' / 108 étoiles',W/2,256,40,'#ffb37a','center',700);
  VG.forEach((r,p)=>btn(74+p*235,284,223,84,vOpen(p)?r.n:'???',()=>{VP=p;VI=0},{c:p===VP?'#e3202f':'#2c1430',z:35}));
  if(!vOpen(VP)){maskAt(BOSS[VP],W/2,H*.4,2,0,0,0,.35);txt('Région fermée',W/2,H*.56,80,'#fff','center',900);txt('Termine la nuit '+(VP+1)+' pour y entrer',W/2,H*.56+70,46,'#cfc4d8','center',600);return}
  const n=vSum(VP),own=save.skins.includes(7+VP);txt(own?'Tenue « '+VSK[VP]+' » gagnée ✓':n+' / '+VN+' étoiles pour la tenue « '+VSK[VP]+' »',W/2,428,40,own?'#7fe0a8':'#ffe07a','center',700);
  const y0=456,h=Math.min(320,(H-140-y0-600)/3),w=304;
  VG[VP].e.forEach((e,i)=>{const x=74+i%3*316,y=y0+Math.floor(i/3)*h,on=i===VI,lk=vBoss(VP,i),b=vb(VP,i);btns.push({x,y,w,h:h-12,f:()=>{VI=i}});poly([[x+8,y],[x+w,y],[x+w-8,y+h-12],[x,y+h-12]],on?'#e3202f':b===7?'#6a4a1c':'#2a1630');poly([[x+13,y+5],[x+w-6,y+5],[x+w-13,y+h-17],[x+6,y+h-17]],on?'#3a1428':'#1b0e1e');
    const z=Math.min(1.25,(h-76)/185)*(e[0].length>1?.72:1);e[0].forEach((q,j)=>maskAt(gm(q),x+w/2+(j-(e[0].length-1)/2)*84,y+(h-60)*.5+6,z,0,0,0,lk?.25:1));txt(i+1,x+34,y+48,36,'#ffb37a','center',900);if(lk)txt(vNeed+' étoiles',x+w/2,y+h*.5,42,'#fff','center',900,F_,10);
    for(let j=0;j<3;j++)star(x+w/2+(j-1)*50,y+h-42,j<n3(b)?18:14,j<n3(b)?'#ffe07a':'#4a3a50')});
  const e=VS(),y=y0+3*h+8,b=vb(VP,VI),lk=vBoss(VP,VI);poly([[74,y],[1010,y],[996,y+430],[60,y+430]],'#1b0e1e');txt(e[1],W/2,y+74,64,'#fff','center',900);txt(e[0].map(i=>FOES[i].n).join('  ·  '),W/2,y+122,34,'#ffb37a','center',700);
  {c.font='600 42px '+F_;const m=c.measureText(e[2]).width;txt(e[2],W/2,y+186,m>860?42*860/m:42,'#ffe07a','center',600)}
  ['Gagner le duel',VT[e[4][0]](e[4][1]),VT[e[5][0]](e[5][1])].forEach((q,j)=>{const Y=y+252+j*64,ok=b>>j&1;star(150,Y,22,ok?'#ffe07a':'#4a3a50');txt(q,200,Y+15,44,ok?'#ffe07a':'#fff','left',700)});
  if(lk)btn(190,y+446,700,130,'Il faut '+vNeed+' étoiles ici',()=>Snd.play('early'),{c:'#33202c',z:50,t:'#8b7a88'});else btn(190,y+446,700,130,b?'REJOUER':'COMMENCER',()=>voyGo(VP,VI),{z:70})}
/* victoire : les etoiles se posent une par une */
function voyWin(){dim(.84);winFx();const e=VS(),b=G.vb,y0=H*.36;txt('勝',W/2,H*.17,220,'#ffe07a','center',700,FJ);txt('ÉTAPE RÉUSSIE',W/2,H*.245,96,'#fff','center',900);txt(e[1],W/2,H*.245+66,46,'#ffb37a','center',700);
  let k=0;for(let j=0;j<3;j++){const ok=b>>j&1,x=W/2+(j-1)*230,big=j===1?96:76,t0=.4+k*.38,q=ok?eo((G.t-t0)/.25):0;star(x,y0,big,'#2a1a30');if(ok){if(G.t>t0){glow(x,y0,big*2.6,big*2.6,'255,200,90',.7*q);c.save();c.translate(x,y0);c.scale(2.6-1.6*q,2.6-1.6*q);star(0,0,big,'#ffe07a');c.restore();if((G.vst||0)<=k){G.vst=k+1;Snd.play('chime',.9,[1,1.25,1.5][k]);Snd.play('thud',.8,1.1);buzz(25);flare(x,y0,240);shake=14}}k++}}
  ['Gagner le duel',VT[e[4][0]](e[4][1]),VT[e[5][0]](e[5][1])].forEach((q,j)=>{const Y=y0+180+j*74,got=(G.vo|b)>>j&1,now=b>>j&1;star(190,Y,20,got?'#ffe07a':'#4a3a50');txt(q,236,Y+15,44,now?'#ffe07a':got?'#b9a878':'#a99ab4','left',700);if(!now&&got)txt('déjà eu',W-130,Y+14,34,'#8b7a92','right',600);else if(!now){const g=e[3+j];txt(g[0]==='t'?Math.round(vVal('t'))+' s':vVal(g[0])+(vLow(g[0])?'':' / '+g[1]),W-130,Y+15,40,'#ff8a7a','right',800)}});
  txt('+ '+(G.ash+G.vn)+' cendres',W/2,y0+430,54,'#ff9a6a','center',800);if(G.vsk)txt('TENUE GAGNÉE : '+VSK[G.vsk-1].toUpperCase(),W/2,y0+500,46,'#7fe0a8','center',900);
  const y=Math.max(y0+530,H*.66);btn(190,y,700,140,'ÉTAPE SUIVANTE',voyAfter,{z:62});btn(190,y+160,340,110,'Rejouer',()=>voyGo(VP,VI),{c:'#4a1836',z:48});btn(550,y+160,340,110,'La carte',()=>open('voy'),{c:'#3a1830',z:48})}
