// Lumiere, eau, ombres et effets de frappe. Tout est dessine ici, rien n'est charge.
'use strict';
/* halo doux d'une couleur, prepare une fois puis reutilise */
const GLOW={};function glowS(rgb){if(GLOW[rgb])return GLOW[rgb];const k=newCv(128,128),x=k.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);for(const[o,a]of[[0,1],[.25,.55],[.55,.16],[1,0]])g.addColorStop(o,`rgba(${rgb},${a})`);x.fillStyle=g;x.fillRect(0,0,128,128);return GLOW[rgb]=k}
function glow(x,y,rx,ry,rgb,a){if(IMP||a<=0)return;c.globalAlpha=Math.min(1,a);c.globalCompositeOperation='lighter';c.drawImage(glowS(rgb),x-rx,y-ry,rx*2,ry*2);c.globalCompositeOperation='source-over';c.globalAlpha=1}
const hexRgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)).join();
/* ---------- decor vivant ---------- */
const WY=()=>GY+176;let rip=[],wob=0,RCV=null;
function ripple(x,k=1){rip.push({x,t:0,k});if(rip.length>9)rip.shift();wob=Math.min(1.6,wob+.5*k)}
/* rayons de lune et nappes de brume, derriere les personnages */
function ambient(pi){if(IMP)return;const L=PAL[pi][3],x=560,y=GY-470,p2=G.f&&G.f.p2;
  if(!p2){glow(x,y,760+sin(T*.7)*30,760+sin(T*.7)*30,L,.13+.03*sin(T*.9));c.save();c.translate(x,y);c.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const a=.55+i*.52+sin(T*.11+i*1.9)*.12,w=.045+.02*sin(T*.3+i*2.3);c.globalAlpha=.05+.025*sin(T*.5+i*1.7);c.fillStyle=`rgb(${L})`;c.beginPath();c.moveTo(cos(a-w*.7)*400,sin(a-w*.7)*400);c.lineTo(cos(a-w)*1300,sin(a-w)*1300);c.lineTo(cos(a+w)*1300,sin(a+w)*1300);c.lineTo(cos(a+w*.7)*400,sin(a+w*.7)*400);c.fill()}c.restore();c.globalAlpha=1}
  for(let i=0;i<4;i++){const w=560+i*70,X=((T*(9+i*5)+i*470)%(W+w*2))-w;glow(X,GY-90+i*26,w,74+i*10,L,(p2?.07:.15)-i*.015)}}
/* ombres au sol : la lune est derriere, elles s'allongent vers nous */
function shadows(){if(IMP)return;const S=(x,w)=>{c.fillStyle='rgba(6,0,14,.34)';c.beginPath();c.ellipse(x-w*.1,GY+26,w,27,0,0,TAU);c.fill();c.fillStyle='rgba(6,0,14,.3)';c.beginPath();c.ellipse(x-w*.35,GY+64,w*1.25,40,-.04,0,TAU);c.fill()};
  S(sx(H1.p.x),150);if(G.f&&G.s!=='cutend'&&!EPR(G.s)&&!EPR(G.ps))S(sx(G.f.dbl?-G.f.p.x:-G.f.p.x)+10,G.f.dbl?150:235)}
/* l'eau au premier plan : reflet de la scene, vagues et ronds a chaque coup */
function water(pi){const P=PAL[pi],y0=WY(),h=H-y0+20,w=W+120,rw=360,rh=300,L=P[3],F=GY+34,vis=h,hc=vis/.66,live=!save.q&&!save.eco&&!CN;
  if(!RCV){RCV=newCv(rw,rh);RCV.x=RCV.getContext('2d',{alpha:false})}
  /* on retourne l'image a partir des pieds : les personnages se refletent en entier */
  const src=live?cvs:bg(pi).k,k=live?SC:.6,q0=Math.max(0,(F-hc)*k),sh=Math.min(src.height,F*k)-q0,X=RCV.x;/* une image sur deux suffit, sauf si le decor change */if(RCV.p!==pi||RCV.l!==live||(RCV.n=(RCV.n||0)+1)%2){RCV.p=pi;RCV.l=live;X.setTransform(1,0,0,-1,0,rh);X.drawImage(src,Math.max(0,live?OX:0),q0,Math.min(src.width,W*k),sh,0,0,rw,rh)}
  c.fillStyle=P[6];c.fillRect(-60,y0-2,w,h);const N=save.q||save.eco?18:28;for(let i=0;i<N;i++){const u=i/N,v=(i+1)/N,a=u*(.55+.45*u),b=v*(.55+.45*v),A=(1.5+13*u)*(1+wob*1.5),X=sin(T*2.2-u*21)*A+sin(T*1.3+u*9)*A*.6;c.drawImage(RCV,0,rh*a,rw,Math.max(.6,rh*(b-a)),-34+X,y0+vis*a,W+68,vis*(b-a)+1.2)}
  const g=c.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'rgba(10,4,20,.22)');g.addColorStop(.4,'rgba(7,2,15,.42)');g.addColorStop(1,'rgba(4,1,9,.9)');c.fillStyle=g;c.fillRect(-60,y0-2,w,h);
  c.globalCompositeOperation='lighter';c.fillStyle=`rgb(${L})`;for(let i=0;i<17;i++){const u=rnd(i+3),yy=y0+14+u*u*h*.6,tw=sin(T*(1.3+rnd(i)*1.8)+i*2.4);if(tw<0)continue;const ww=(40+150*rnd(i+8))*(.5+u)*tw;c.globalAlpha=.2*tw*(1-u*.55);c.beginPath();c.ellipse(560+(rnd(i+20)-.5)*(280+u*320)+sin(T+i)*12,yy,ww,1.8+u*2.6,0,0,TAU);c.fill()}
  for(const r of rip){const q=r.t/1.5,e=eo(q);c.strokeStyle=`rgb(${L})`;for(const j of[0,.3]){const z=e-j;if(z<=0)continue;c.globalAlpha=.55*(1-q)*(1-j);c.lineWidth=(7-5*q)*r.k**.5;c.beginPath();c.ellipse(r.x,y0+66,40+z*430*r.k,9+z*84*r.k,0,0,TAU);c.stroke()}}
  c.globalCompositeOperation='source-over';c.globalAlpha=.5;c.strokeStyle=`rgba(${L},.55)`;c.lineWidth=3;c.beginPath();for(let i=0;i<=W+60;i+=45){const yy=y0+2+sin(i*.021+T*1.6)*4;i?c.lineTo(i,yy):c.moveTo(-40,yy)}c.stroke();c.globalAlpha=1}
/* roseaux noirs tout devant : ils encadrent l'image */
function reeds(){if(IMP)return;c.fillStyle='#050208';c.beginPath();for(let i=0;i<22;i++){const l=i<12,e=l?rnd(i+4)*230-40:W-rnd(i+6)*170+30,h=(l?1:.8)*(200+rnd(i+13)*330)*(l?1-Math.max(0,e)/420:1-Math.max(0,W-e)/330),y=H+20,b=(sin(T*1.15+e*.01)*.09+(l?.13:-.13))*h,w=7+rnd(i)*7;c.moveTo(e-w,y);c.quadraticCurveTo(e+b*.2,y-h*.6,e+b,y-h);c.quadraticCurveTo(e+b*.3+w,y-h*.5,e+w,y)}c.fill()}
/* ---------- frappe ---------- */
let V=[],K=[],kx=0,ky=0,kvx=0,kvy=0,kb=0,kbv=0;
const kick=(x,y)=>{kvx+=x*22;kvy+=y*22},knock=v=>{kbv+=v*14};
/* onde de choc */
const shock=(x,y,r,C='#fff',d=.34,w=26)=>K.push({x,y,r,C,d,w,t:0});
/* eclat en etoile au point de contact */
const flare=(x,y,r,C='255,220,140',d=.2)=>K.push({f:1,x,y,r,C,d,t:0,a:Math.random()*.5-.25});
/* degats : le chiffre saute hors de l'ennemi */
function num(d){if(d<2||!G.f)return;const v=Math.round(d*10),b=cl((d-4)/26),x=sx(105)+(Math.random()-.5)*150,y=sy(-190)+(Math.random()-.5)*90;V.push({n:v.toLocaleString('fr-FR'),x,y,vx:90+Math.random()*190,vy:-420-Math.random()*180,g:1150,t:0,d:.75,z:44+b*56,c:b>.75?'#ff8a4a':b>.25?'#ffe07a':'#fff'});if(V.length>150)V.shift()}
/* eclats solides qui tournent en tombant */
function shards(x,y,n,cols,sp=1,z=26){for(let i=0;i<n&&V.length<150;i++){const a=Math.random()*TAU,v=(260+Math.random()*900)*sp,s=z*(.35+Math.random()*.9),k=3+Math.floor(Math.random()*2),P=[];for(let j=0;j<k;j++){const q=j/k*TAU+Math.random()*.7;P.push([cos(q)*s,sin(q)*s*.75])}V.push({P,x:x+cos(a)*40,y:y+sin(a)*40,vx:cos(a)*v,vy:sin(a)*v-330*sp,g:1700,a:Math.random()*6,w:(Math.random()-.5)*17,t:0,d:.8+Math.random()*.9,c:cols[i%cols.length]})}}
/* braises qui montent vers la jauge */
function soul(x,y,n,C,tx,ty){for(let i=0;i<n&&V.length<150;i++)V.push({s:1,x,y,x0:x,y0:y,bx:x+(Math.random()-.5)*520,by:y-100-Math.random()*380,tx,ty,t:-i*.03,d:.55+Math.random()*.25,c:C})}
function stepJuice(rd,d){wob*=Math.exp(-rd*2.4);for(const r of rip)r.t+=rd;rip=rip.filter(r=>r.t<1.5);for(const q of K)q.t+=rd;K=K.filter(q=>q.t<q.d);
  for(const q of V){q.t+=q.s?rd:d;if(!q.s){q.vy+=q.g*d;q.x+=q.vx*d;q.y+=q.vy*d;if(q.P){q.a+=q.w*d;if(q.y>WY()+40&&!q.o){q.o=1;if(G.s!=='reveal'&&Math.random()<.4)ripple(q.x,.25)}}}}V=V.filter(q=>q.t<q.d);
  const S=n=>{const e=Math.min(rd,.034)/2;for(let i=0;i<2;i++)n(e)};S(e=>{kvx+=(-kx*620-kvx*26)*e;kx+=kvx*e;kvy+=(-ky*620-kvy*26)*e;ky+=kvy*e;kbv+=(-kb*230-kbv*19)*e;kb+=kbv*e});
  if(G.s==='fight'&&G.f&&!freeze){const l=aura();if(l!==G.al){if(l>(G.al||0))ignite(l);G.al=l}}}
function drawJuice(){for(const q of K){const u=q.t/q.d,e=eo(u);if(q.f){if(IMP)continue;glow(q.x,q.y,q.r*1.4,q.r*1.4,q.C,.7*(1-u));c.save();c.translate(q.x,q.y);c.rotate(q.a);const l=q.r*(.55+.7*e),w=q.r*.075*(1-u);for(const[a,b]of[[l*1.5,w],[w,l]])poly([[-a,0],[0,-b],[a,0],[0,b]],'#fff');c.rotate(.78);poly([[-l*.5,0],[0,-w*.8],[l*.5,0],[0,w*.8]],'#fff');poly([[0,-l*.5],[w*.8,0],[0,l*.5],[-w*.8,0]],'#fff');c.restore();continue}
   c.globalAlpha=1-u;circ(q.x,q.y,q.r*(.2+.8*e),q.w*(1-u)+1,IMP?col(0):q.C);c.globalAlpha=1}
  for(const q of V){if(q.t<0)continue;const u=q.t/q.d;if(q.s){const e=u*u*(3-2*u),a=1-e,X=a*a*q.x0+2*a*e*q.bx+e*e*q.tx,Y=a*a*q.y0+2*a*e*q.by+e*e*q.ty;glow(X,Y,46,46,q.c,.95);limb([X,Y],[X,Y],6,6,'#fff');continue}
   c.globalAlpha=cl((1-u)*3);if(q.n){const z=q.z*(1+.7*(1-eo(q.t/.1)));txt(q.n,q.x,q.y,z,IMP?col(0):q.c,'center',900,F_,IMP?0:11)}else{c.save();c.translate(q.x,q.y);c.rotate(q.a);c.scale(1,.35+.65*Math.abs(cos(q.a*1.3)));poly(q.P,IMP?col(0):q.c);c.restore()}}c.globalAlpha=1}
/* coupe : un croissant de lumiere, pas un trait */
function slashFx(k){const D=k.big?.42:.32,u=k.t/D;if(u>=1)return;const l=k.l*(.55+.45*eo(k.t/.07)),q=1-u,cu=(k.big?.10:.2)*l*(k.v||1),w=(k.big?60:44)*q*q+2,C=IMP?null:k.c||'255,60,70';c.save();c.translate(k.x,k.y);c.rotate(k.a);
  const arcP=(L,W0,o)=>{c.beginPath();c.moveTo(-L,o);c.quadraticCurveTo(0,-cu-W0+o,L,o);c.quadraticCurveTo(0,-cu+W0+o,-L,o);c.fill()};
  if(!IMP){glow(0,-cu*.5,l*1.05,w*5+30,C,.8*q);c.globalAlpha=.75*q;c.fillStyle=`rgb(${C})`;arcP(l*1.04,w*1.7,w*.5);c.globalAlpha=1}
  c.fillStyle=IMP?col(0):'#fff';arcP(l,w*.75,0);c.restore()}
/* ---------- la lame s'embrase avec le combo ---------- */
const AUR=[null,['255,140,50','#ff9a3a','LAME ARDENTE'],['255,214,110','#ffe07a','LAME D’OR'],['120,190,255','#a8dcff','LAME BLEUE']],aura=()=>G.combo>=90?3:G.combo>=45?2:G.combo>=20?1:0;
function ignite(l){const A=AUR[l],x=sx(H1.p.x),y=sy(-110);shock(x,y,420,A[1],.5,34);flare(sx(-20),sy(-150),230,A[0],.35);ripple(x,1.2);pop(A[2],{c:A[1],z:66,d:1});Snd.play('ignite',.8,[0,1,1.18,1.4][l]);buzz(35);spark(x,y,30,[A[1],'#fff'],1.3,-300)}
function bladeFx(P){const l=aura();if(!l||IMP||G.s==='dead'||!G.f)return;const A=AUR[l],a=P.ha,b=P.tip,n=7;for(let i=0;i<n;i++){const u=.15+i/(n-1)*.85,X=lerp(a[0],b[0],u),Y=lerp(a[1],b[1],u),f=1+.25*sin(T*23+i*2.1);glow(X,Y,(13+l*3)*f,(13+l*3)*f,A[0],.42)}c.strokeStyle=l>2?'#e6f6ff':'#fff6dc';c.lineWidth=2.2;c.lineCap='round';c.beginPath();c.moveTo(lerp(a[0],b[0],.16),lerp(a[1],b[1],.16));c.lineTo(b[0],b[1]);c.stroke();
  if(parts.length<170&&Math.random()<.3+l*.18){const u=.2+Math.random()*.8;parts.push({x:sx(lerp(a[0],b[0],u)),y:sy(lerp(a[1],b[1],u)),vx:-90-Math.random()*130,vy:-110-Math.random()*190,t:0,d:.35+Math.random()*.4,g:-260,c:Math.random()<.3?'#fff':A[1],w:2+Math.random()*3})}}
/* ruban lumineux sous le doigt */
function ribbonF(P){const n=P.length;if(n<2)return;for(const[z,f,a]of[[30,'255,120,70',.35],[13,'255,255,255',1]]){const A=[],B=[];for(let i=0;i<n;i++){const p=P[i],q=P[Math.min(n-1,i+1)],o=P[Math.max(0,i-1)],d=Math.atan2(q[1]-o[1],q[0]-o[0]),w=z*(i/(n-1))**1.3*(i===n-1?.4:1);A.push([p[0]-sin(d)*w,p[1]+cos(d)*w]);B.unshift([p[0]+sin(d)*w,p[1]-cos(d)*w])}c.globalAlpha=a;poly(A.concat(B),`rgb(${f})`)}c.globalAlpha=1;const e=P[n-1];glow(e[0],e[1],90,90,'255,190,120',.8)}
/* derniere vie : le bord de l'ecran bat comme un coeur */
function heartbeat(){if(G.hp!==1||G.mx===1||IMP||G.mode==='dojo')return;const b=(T*1.15)%1,k=Math.max(Math.exp(-b*9),.75*Math.exp(-Math.abs(b-.24)*13)),g=c.createRadialGradient(W/2,H/2,H*.33,W/2,H/2,H*.62);g.addColorStop(0,'rgba(200,0,30,0)');g.addColorStop(1,`rgba(200,0,30,${.16+.32*k})`);c.fillStyle=g;c.fillRect(-90,-90,W+180,H+180)}

/* trainee de griffes : le coup se voit partir */
let CLW=[];
function claw(){if(IMP){CLW=[];return}CLW=CLW.filter(q=>realT-q[2]<.13&&realT>=q[2]);CLW.push([FH[0],FH[1],realT]);const n=CLW.length;if(n<3)return;const a=CLW[0],b=CLW[n-1],d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<70)return;
  const k=cl((d-70)/90),q=G.f.q[0],C=q&&rouge(q.k)?'255,60,60':hexRgb(MV.rim||'#ffffff');c.lineCap='round';
  for(let j=-1;j<2;j++){const X=u=>CLW[u][0]+j*7*(u/n),Y=u=>CLW[u][1]+j*21*(u/n);for(let i=1;i<n;i++){const u=i/(n-1);c.beginPath();c.moveTo(X(i-1),Y(i-1));c.lineTo(X(i),Y(i));c.strokeStyle=`rgba(${C},${.55*u*k})`;c.lineWidth=19*u;c.stroke();c.strokeStyle=`rgba(255,255,255,${.85*u*k})`;c.lineWidth=7*u;c.stroke()}}}
/* l'ennemi tombe du ciel et le sol encaisse */
const LAND=.36;
function dropY(){const f=G.f;return f&&f.st==='in'&&f.t<LAND&&G.s==='fight'?-620*(1-(f.t/LAND)**2):0}
function landing(){const f=G.f;if(!f||f.st!=='in')return;if(f.t<LAND){f.p=clone(D_().rw);return}if(f.ld)return;f.ld=1;f.p=clone(D_().rw);f.tg=D_().idle;f.sp=6;const x=sx(135),big=BOSS.includes(G.i);Snd.play('thud',.9,big?.6:.8);kick(0,big?26:16);shake=Math.max(shake,big?26:11);buzz(big?45:20);ripple(x,1.3);shock(x,GY,big?420:270,MASKS[G.i].rim,.4,big?26:16);shards(x,GY-10,big?16:9,['#0a0610','#1d1420',MASKS[G.i].rim],.9,16)}
/* chaque don a son signe et sa couleur */
const DON={vie:['心','#ff6a7a'],lame:['刀','#e8eef8'],oeil:['眼','#8fd0ff'],fury:['怒','#ff7a3a'],contre:['返','#ffe07a'],souffle:['息','#9fe8d0'],brume:['霧','#b9b0e0'],garde:['盾','#7ab0ff'],soif:['渇','#ff5a6a'],phenix:['鳳','#ffb03a'],croc:['牙','#f4e6d8'],sursis:['残','#ff8a5a'],sang:['血','#ff3a4a'],bourreau:['首','#d8a0ff'],avide:['欲','#ffcf5a'],echo:['響','#8fe0ff'],foudre:['雷','#ffe85a'],vampire:['鬼','#ff4a6a'],instant:['瞬','#9fe8ff'],ouragan:['嵐','#8ff0d0'],furie:['狂','#ff6a2a'],ame:['魂','#a8c8ff']};
function donCard(u,y,i){const[k,C]=DON[u[0]]||['力','#ffffff'],R=hexRgb(C);glow(880,y+118,150,130,R,.3+.1*sin(T*2.4+i*1.7));txt(k,880,y+160,124,C,'center',700,FJ,10)}
function donTake(i){const u=G.ch[i],C=(DON[u[0]]||[0,'#ffffff'])[1],y=H*.27+i*265+118;shock(W/2,y,760,C,.45,30);flare(880,y,280,hexRgb(C),.4);shards(880,y,16,[C,'#ffffff'],1.1,20);soul(880,y,5,hexRgb(C),W*.24,GY-150)}

/* la nuit est gagnee : rayons, masques vaincus qui se posent un par un, pluie d'or */

function winFx(){const t=G.t,k=eo(t/.6);if(!IMP){glow(W/2,H*.165,620*k,520*k,'255,190,80',.5+.08*sin(T*1.6));c.save();c.translate(W/2,H*.165);c.rotate(T*.07);c.fillStyle=`rgba(255,205,110,${.09*k})`;c.beginPath();for(let i=0;i<18;i++){const a=i/18*TAU,w=.05+.04*rnd(i);c.moveTo(0,0);c.lineTo(cos(a-w)*1500,sin(a-w)*1500);c.lineTo(cos(a+w)*1500,sin(a+w)*1500)}c.fill();c.restore()}
  for(let i=0;i<34;i++){const v=150+rnd(i)*170,y=((rnd(i+40)*H*1.1+T*v)%(H*1.1))-60,x=rnd(i+80)*W+sin(T*1.4+i)*46,r=T*(1.5+rnd(i+7)*2)+i,z=9+rnd(i+3)*9;c.globalAlpha=k*.85;c.save();c.translate(x,y);c.rotate(r);c.scale(1,.35+.65*Math.abs(sin(r*1.3)));poly([[-z,0],[0,-z*.6],[z,0],[0,z*.6]],i%4?'#ffcf5a':i%8?'#fff2c8':'#ff6a4a');c.restore()}c.globalAlpha=1}
function winMasks(y){const L=G.sq;if(!L)return;const n=L.length,z=Math.min(118,960/n);L.forEach((m,i)=>{const u=(G.t-.5-i*.13)/.22;if(u<=0)return;if(!G.wf||G.wf<=i){G.wf=i+1;Snd.play('chime',.5,2**([0,2,4,7,9,12,14,16,19][i%9]/12));buzz(8)}const q=1+1.2*(1-eo(u)),o=MV;c.save();c.translate(W/2+(i-(n-1)/2)*z,y);c.globalAlpha=cl(u*2);c.scale(q*z/185,q*z/185);c.rotate((1-eo(u))*.8);MV=G.hard?mskOf(m+100):MASKS[m];mask(.6,1);c.restore();MV=o})}
