// Sons et musique synthetises au lancement : aucun fichier audio.
'use strict';
const Snd=(()=>{let ac=null,out=null,ready=false,on=true,music=null;const B={},RAW={},SR=32000,P=Math.PI*2,S=Math.sin;
 let sd=7;const rn=()=>{sd=(sd*16807)%2147483647;return sd/1073741823.5-1};
 const nz=q=>{let lo=0,b=0;return f=>{const w=2*S(Math.PI*Math.min(f,5000)/SR),h=rn()-lo-q*b;b+=w*h;lo+=w*b;return b}};
 function make(name,d,fn,rev=0){const n=Math.round((d+(rev?.5:0))*SR),a=new Float32Array(n);for(let i=0;i<d*SR;i++)a[i]=fn(i/SR)*Math.min(1,(d-i/SR)*60);
  if(rev)for(const D of[1571,2203,2903])for(let i=D;i<n;i++)a[i]+=a[i-D]*rev*.3;for(let i=0;i<n;i++)a[i]=Math.tanh(a[i])*Math.min(1,(n-i)/600);
  RAW[name]=a}
 const drum=(x,f,k)=>S(P*(f*x+4*(1-Math.exp(-x*30))/3))*Math.exp(-x*k);
 const jobs=[
 ()=>{for(let v=0;v<3;v++){const fr=[1130,1874,2790,3611,4920].map(f=>f*[1,.86,1.17][v]),n=nz(.6);make('clang'+v,.8,x=>.5*fr.reduce((s,f,i)=>s+S(P*f*x+i)*Math.exp(-x*(6+i*3))/(i*.6+1.4),0)+n(4800)*Math.exp(-x*60)*1.2+drum(x,90,16)*.5,.7)}},
 ()=>{const fr=[1560,2350,3120,4680],n=nz(.5);make('perfect',1.2,x=>.55*fr.reduce((s,f,i)=>s+S(P*f*x)*Math.exp(-x*(3+i*2))/(i+1.2),0)+n(5000)*Math.exp(-x*50)*1.3+drum(x,52,7)*.9,1)},
 ()=>{const n=nz(.5);make('whoosh',.26,x=>n(900+3800*x/.26)*Math.pow(S(Math.PI*x/.26),2)*1.3)},
 ()=>{const n=nz(.5),m=nz(.8);make('slash',.45,x=>n(5000-8000*x)*Math.exp(-x*16)*1.7+m(1200)*Math.exp(-x*12)*.7,.6)},
 ()=>{const n=nz(.9);make('hit',.8,x=>drum(x,58,6)*1.3+n(800)*Math.exp(-x*26)*1.8,.5)},
 ()=>{const n=nz(.9);make('boom',1.4,x=>S(P*(40*x+3*(1-Math.exp(-x*22))))*Math.exp(-x*3.2)*1.4+n(700)*Math.exp(-x*30),.6)},
 ()=>{const n=nz(.3);make('crack',.5,x=>{let v=0;for(let i=0;i<7;i++){const t=x-i*i*.007;if(t>0)v+=Math.exp(-t*90)}return n(2600)*v*1.3},.8)},
 ()=>{make('cue',.16,x=>S(P*2100*x)*Math.exp(-x*32)*.35);make('red',.42,x=>(S(P*(210+300*x)*x)+.6*S(P*(317+300*x)*x))*Math.min(1,x*40)*Math.exp(-x*5)*.55)},
 ()=>{make('chime',.9,x=>[784,1568,2352,3297].reduce((s,f,i)=>s+S(P*f*x)*Math.exp(-x*(5+i*4))/(i*1.4+1),0)*.34,.9)},
 ()=>{const n=nz(.6);make('thud',.3,x=>drum(x,64,15)*1.2+n(1500)*Math.exp(-x*55)*.9)},
 ()=>{const n=nz(.35),h=[2210,2930,3710,4480,5360,6120].map((f,i)=>[f,.02+i*.043,9+i*3]);make('shatter',1.3,x=>{let v=drum(x,70,9)*.9+n(5200)*Math.exp(-x*20)*1.5;for(const[f,a,k]of h)if(x>a)v+=S(P*f*(x-a))*Math.exp(-(x-a)*k)*.24;return v},.9)},
 ()=>{const n=nz(.5);make('ignite',1,x=>n(500+3600*x)*Math.sin(Math.PI*Math.min(1,x*1.25))**2*.9+[196,294,392,588].reduce((s,f)=>s+S(P*f*x),0)*.14*Math.min(1,x*9)*Math.exp(-x*3.4),.8)},
 ()=>{make('ui',.12,x=>drum(x,190,34)*.7);make('early',.14,x=>S(P*150*x)*Math.exp(-x*26)*.5)},
 ()=>{make('fury',1.1,x=>[110,165,220,330].reduce((s,f)=>s+S(P*(f+f*x*.4)*x),0)*.2*Math.min(1,x*3)*Math.exp(-x*1.5),1);make('heal',.8,x=>(S(P*523*x)+S(P*784*x))*Math.exp(-x*5)*.3,1)},
 ()=>{const L=60/132*16,st=60/132/2,pl=[164.8,0,174.6,0,246.9,0,220,174.6,164.8,0,146.8,0,123.5,0,146.8,155.6],bufs=pl.map(f=>{if(!f)return null;const M=Math.round(SR/f),b=Float32Array.from({length:M},()=>rn());return{b,M,k:0}}),n=nz(.35);
   const a=new Float32Array(Math.round(L*SR));for(let i=0;i<a.length;i++)a[i]=(S(P*41.25*i/SR)+.5*S(P*61.875*i/SR))*.13+n(330)*.05;
   pl.forEach((f,j)=>{if(!f)return;const o=bufs[j],s=Math.round(j*st*2*SR);for(let i=0;i<SR*2.2;i++){const v=o.b[o.k],q=(o.k+1)%o.M;o.b[o.k]=(v+o.b[q])*.498;o.k=q;a[(s+i)%a.length]+=v*.2*Math.min(1,(SR*2.2-i)/2000)}});
   for(let i=0;i<a.length;i++)a[i]*=Math.min(1,i/60,(a.length-i)/60);RAW.calm=a},
 ()=>{const L=60/132*16,st=60/132/4,N=Math.round(L*SR),a=new Float32Array(N),pat='X..x..X.x.X.x.x.X..x..X.x.XxXxXx',bs=[55,55,65.4,58.3];
   for(let j=0;j<64;j++){const h=pat[j%32],s=Math.round(j*st*SR);if(h!=='.'){const f=h==='X'?58:104,g=h==='X'?.8:.3;for(let i=0;i<SR*.4;i++)a[(s+i)%N]+=drum(i/SR,f,11)*g}
     const n=nz(.4);for(let i=0;i<SR*.04;i++)a[(s+i)%N]+=n(4800)*Math.exp(-i/SR*110)*(j%4===2?.3:.12);
     const f=bs[j>>4];for(let i=0;i<st*SR;i++){const x=i/SR;let v=0;for(let q=1;q<7;q++)v+=S(P*f*q*x)/q;a[(s+i)%N]+=v*Math.exp(-x*14)*Math.min(1,x*300)*.2}}
   for(let i=0;i<N;i++)a[i]=Math.tanh(a[i]);RAW.fight=a},
 ()=>{const L=60/132*16,st=60/132/2,N=Math.round(L*SR),a=new Float32Array(N),ml=[329.6,0,349.2,329.6,0,493.9,440,0,392,0,349.2,392,329.6,0,293.7,0,329.6,0,349.2,440,0,523.3,493.9,0,440,392,349.2,0,329.6,0,311.1,0],ch=[[82.4,123.5,164.8],[87.3,130.8,174.6],[98,146.8,196],[77.8,123.5,155.6]];
   for(let i=0;i<N;i++){const x=i/SR,q=Math.floor(x/(L/4))%4,u=(x%(L/4))/(L/4);let v=0;for(const f of ch[q])v+=S(P*f*x+.6*S(P*f*2*x))+.4*S(P*f*1.005*x);a[i]=v*.05*Math.min(1,u*14,(1-u)*14)}
   ml.forEach((f,j)=>{if(!f)return;const M=Math.round(SR/f),o=Float32Array.from({length:M},()=>rn()),s=Math.round(j*st*SR);let k=0;for(let i=0;i<SR*1.4;i++){const v=o[k],q=(k+1)%M;o[k]=(v+o[q])*.4975;k=q;a[(s+i)%N]+=v*.24*Math.min(1,(SR*1.4-i)/2000)}});
   for(const j of[0,3,6,8,11,14,15])for(let R=0;R<2;R++){const s=Math.round((j+R*16)*st*SR);for(let i=0;i<SR*.6;i++)a[(s+i)%N]+=drum(i/SR,46,7)*.5}
   for(let i=0;i<N;i++)a[i]=Math.tanh(a[i])*Math.min(1,i/200,(N-i)/200);RAW.boss=a}];
 function start(){if(ac){if(ac.state==='suspended'&&!document.hidden)ac.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A({latencyHint:'interactive'});out=ac.createGain();out.gain.value=on?.8:0;const cp=ac.createDynamicsCompressor();out.connect(cp);cp.connect(ac.destination);
  link()}
 let ji=0;const prep=()=>{if(ji<jobs.length){jobs[ji++]();setTimeout(prep,12)}else{ready=true;link()}};setTimeout(prep,250);
 function link(){if(!ac||!ready||music)return;for(const k in RAW){const b=ac.createBuffer(1,RAW[k].length,SR);b.copyToChannel(RAW[k],0);B[k]=b;delete RAW[k]}const t=ac.currentTime+.05;music={};for(const k of['calm','fight','boss']){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=B[k];s.loop=true;g.gain.value=0;s.connect(g);g.connect(out);s.start(t);music[k]=g;src.push(s);s.playbackRate.value=rate}mood(cur)}
 let cur='calm',rate=1,bs=false,mv=1;const src=[];function mood(m){cur=m;if(!music)return;const t=ac.currentTime;music.calm.gain.setTargetAtTime(mv*(m==='calm'?.8:m==='fight'?.25:0),t,.25);music.fight.gain.setTargetAtTime(mv*(m==='fight'?(bs?.34:.42):0),t,.12);music.boss.gain.setTargetAtTime(mv*(m==='fight'&&bs?.5:0),t,.2)}
 return{start,mood,mus(v){mv=v?1:0;mood(cur)},boss(v){bs=!!v},rate(r){rate=r;for(const s of src)s.playbackRate.setTargetAtTime(r,ac.currentTime,.3)},play(n,g=1,r=1){if(!ac||!on||!B[n])return;const s=ac.createBufferSource(),v=ac.createGain();s.buffer=B[n];s.playbackRate.value=r;v.gain.value=g;s.connect(v);v.connect(out);s.start()},
  set(v){on=v;if(out)out.gain.value=v?.8:0},pause(){ac&&ac.suspend()},resume(){ac&&ac.resume()},_jobs:jobs}})();
