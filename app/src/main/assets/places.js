// Un lieu par ennemi : silhouettes posees une fois dans le decor.
'use strict';
const PLACE=(()=>{
 const box=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
 const torii=(x,y,s,f)=>{box(x-60*s,y-160*s,13*s,170*s,f);box(x+47*s,y-160*s,13*s,170*s,f);box(x-76*s,y-132*s,152*s,11*s,f);poly([[x-102*s,y-184*s],[x,y-176*s],[x+102*s,y-184*s],[x+88*s,y-158*s],[x-88*s,y-158*s]],f)};
 const roof=(x,y,w,h,f)=>poly([[x-w*.62,y+h*.12],[x-w*.5,y-h*.12],[x-w*.26,y-h],[x+w*.26,y-h],[x+w*.5,y-h*.12],[x+w*.62,y+h*.12],[x+w*.45,y],[x-w*.45,y]],f);
 const glow=(x,y,r,k)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${k},.75)`);g.addColorStop(1,`rgba(${k},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
 const branch=(x,y,a,l,w,n,f,s)=>{const X=x+cos(a)*l,Y=y+sin(a)*l;limb([x,y],[X,Y],w,w*.66,f);if(n)for(let i=0;i<2+(rnd(s)>.5);i++)branch(X,Y,a+(rnd(s+i*7)-.5)*1.7,l*(.62+rnd(s+i)*.2),w*.62,n-1,f,s*1.7+i+1)};
 const hill=(y,a,f,q)=>{c.fillStyle=f;c.beginPath();c.moveTo(0,H);for(let i=0;i<=W;i+=20)c.lineTo(i,y-Math.abs(sin(i*.0042+q))*a-sin(i*.017+q)*a*.12);c.lineTo(W,H);c.fill()};
 return[
 (g,P)=>torii(850,g-55,1,'#0c0612'),
 // Pleureur : saule au bord de l'eau
 (g,P)=>{c.globalAlpha=.55;for(let i=0;i<9;i++)box(120+rnd(i)*820,g-150+i*9,90+rnd(i+4)*240,4,P[4][0]);c.globalAlpha=1;const f='#071420';limb([985,g-40],[930,g-420],34,20,f);limb([930,g-420],[820,g-640],20,11,f);limb([930,g-420],[1040,g-660],18,10,f);
   for(let i=0;i<95;i++){const x=665+rnd(i+3)*450,y=g-690+Math.abs(x-900)*.3,l=190+rnd(i+8)*(x<760?420:330);c.strokeStyle=f;c.lineWidth=5+rnd(i+1)*9;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-22,y+l*.5,x-6-rnd(i)*34,y+l);c.stroke()}smooth([[700,g-650],[810,g-760],[930,g-780],[1060,g-740],[1130,g-620],[930,g-600]],f)},
 // Rieur : fete abandonnee
 (g,P)=>{const f='#1a0a26';for(const[x,s]of[[110,1],[985,1.15]]){box(x-110*s,g-250*s,220*s,220*s,f);roof(x,g-240*s,270*s,120*s,'#10061a');for(let i=0;i<5;i++)box(x-110*s+i*44*s,g-215*s,22*s,46*s,i%2?'#7a2b6a':'#3c1450')}
   for(let l=0;l<3;l++){const y=g-1010+l*170;c.strokeStyle='#12061f';c.lineWidth=4;c.beginPath();c.moveTo(-20,y);c.quadraticCurveTo(W/2,y+190,W+20,y-30+l*30);c.stroke();for(let i=0;i<7;i++){const k=(i+.5)/7,x=-20+k*(W+40),Y=(1-k)*(1-k)*y+2*k*(1-k)*(y+190)+k*k*(y-30+l*30)+34,C=['255,150,70','255,90,120','255,205,110'][(i+l)%3];glow(x,Y,74,C);smooth([[x-19,Y-24],[x+19,Y-24],[x+26,Y],[x+19,Y+24],[x-19,Y+24],[x-26,Y]],`rgb(${C})`);box(x-11,Y-28,22,6,'#1a0a16');box(x-11,Y+22,22,6,'#1a0a16')}}},
 // Veuve : cimetiere
 (g,P)=>{const f='#1c0814';branch(985,g-20,-1.75,250,26,5,f,3);for(let i=0;i<9;i++){const x=50+i*122+rnd(i)*40,h=80+rnd(i+5)*90,y=g-55+rnd(i+2)*18;if(i%3===1){box(x-6,y-h*1.7,12,h*1.7,f);box(x-30,y-h*1.35,60,10,f)}else{box(x-28,y-h,56,h,i%2?'#2a0f20':f);smooth([[x-28,y-h+10],[x-24,y-h-20],[x+24,y-h-20],[x+28,y-h+10]],i%2?'#2a0f20':f);box(x-40,y-14,80,16,f)}}},
 // Aveugle : bambous
 (g,P)=>{for(let l=0;l<2;l++)for(let i=0;i<(l?9:12);i++){const e=rnd(i+l*30),x=l?(i%2?e*210:W-e*230):e*W,w=l?17+rnd(i)*12:9+rnd(i)*6,f=l?'#062019':P[5],b=(rnd(i+9)-.5)*70;c.globalAlpha=l?1:.7;for(let y=g-20,j=0;y>-40;y-=120+w*3,j++){const q=y/g,X=x+b*(1-q),X2=x+b*(1-(y-120-w*3)/g);limb([X,y-5],[X2,y-114-w*3],w,w,f);if(j>2&&rnd(i*5+j)>.35)for(let n=0;n<4;n++){const a=(rnd(i+j+n)-.5)*3-(rnd(n+j)>.5?0:Math.PI),L=60+rnd(n+i)*60;poly([[X2,y-110],[X2+cos(a)*L*.5-7,y-110+sin(a)*L*.4+8],[X2+cos(a)*L,y-110+Math.abs(sin(a))*L*.7+20],[X2+cos(a)*L*.5+7,y-110+sin(a)*L*.4-8]],f)}}}c.globalAlpha=1},
 // Renard : allee de torii
 (g,P)=>{for(let i=5;i>=0;i--){const k=i/5;c.globalAlpha=.55+.45*(1-k);torii(lerp(900,640,k),lerp(g-10,g-150,k),lerp(2.5,.42,k),['#6a1f2c','#7a2836','#8c3642','#9d4850','#ab5c60','#b87070'][i])}c.globalAlpha=1;for(const x of[70,215]){box(x-9,g-170,18,130,'#1d0c22');box(x-34,g-220,68,54,'#1d0c22');roof(x,g-214,96,40,'#1d0c22');glow(x,g-192,80,'255,190,110');box(x-14,g-206,28,26,'#ffd9a0')}},
 // Moine : pagode dans la montagne
 (g,P)=>{hill(g-190,330,'#1a2448',.9);hill(g-120,200,'#131b38',2.4);const f='#0a1024';for(let i=0;i<5;i++){const w=250-i*36,y=g-90-i*112;box(985-w*.34,y-96,w*.68,100,f);roof(985,y-82,w*1.12,46,f);c.globalAlpha=.8;for(const s of[-1,1])box(985+s*w*.15-9,y-58,18,28,'#bcd0ff');c.globalAlpha=1}limb([985,g-650],[985,g-790],6,2,f)},
 // Roi : chateau
 (g,P)=>{const f='#241006',b='#38190a';poly([[640,g-60],[700,g-250],[1040,g-250],[1100,g-60]],f);for(let i=0;i<4;i++){const w=330-i*66,y=g-245-i*125;box(870-w*.42,y-112,w*.84,116,b);roof(870,y-92,w*1.15,62,f);for(let j=0;j<4-i;j++)box(870-(3-i)*27+j*54-9,y-66,18,32,'#ffcf6a')}for(const s of[-1,1])poly([[870+s*40,g-716],[870+s*66,g-770],[870+s*52,g-712]],'#ffcf5a');
   for(const x of[60,190,330]){box(x,g-430+x*.2,9,400,f);poly([[x+9,g-425+x*.2],[x+82,g-410+x*.2],[x+68,g-300+x*.2],[x+84,g-190+x*.2],[x+9,g-205+x*.2]],'#8e1626');limb([x+44,g-315+x*.2],[x+44,g-315+x*.2],19,19,'#ffcf5a')}},
 // Toi : le village en ruine
 (g,P)=>{const f='#0b0306';for(const[x,s,q]of[[90,1,1],[400,.7,2],[960,1.2,3]]){poly([[x-130*s,g-40],[x-130*s,g-170*s-40],[x-60*s,g-200*s-40],[x-20*s,g-130*s-40],[x+40*s,g-215*s-40],[x+90*s,g-120*s-40],[x+130*s,g-150*s-40],[x+130*s,g-40]],f);for(const d of[-100,-30,60])limb([x+d*s,g-60],[x+(d+30)*s,g-(270+rnd(q+d)*90)*s],8*s,5*s,f);glow(x,g-80,150*s,'255,60,40')}
   for(let i=0;i<5;i++){c.globalAlpha=.3;const x=[90,400,960,130,930][i];c.strokeStyle='#1c070c';c.lineWidth=34-i*3;c.beginPath();c.moveTo(x,g-240);c.bezierCurveTo(x+80,g-420,x-90,g-600,x+50+i*10,g-900);c.stroke()}c.globalAlpha=1}]})();
