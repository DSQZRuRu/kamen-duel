// Banc d'essai sans navigateur : fait jouer un robot et enregistre des captures.
// Usage : node sim.js <dossier de captures> ; demande @napi-rs/canvas.
const vm=require('vm'),fs=require('fs'),path=require('path');const{createCanvas}=require(process.env.CANVAS||'@napi-rs/canvas');
const A=path.join(__dirname,'../app/src/main/assets');const out=process.argv[2];
function boot(err,seedTut){const cv=createCanvas(810,1755);cv.addEventListener=()=>{};let now=0;const store={};if(seedTut)store.kamen=JSON.stringify({tut:{p:1,r:1,s:1,x:1,h:1,v:1,f:1,w:9,t:9,g:1,d:1,i:1,m:1,c:1}});
 const X={console,Math:Object.create(Math),JSON,Object,Float32Array,setTimeout,innerWidth:405,innerHeight:878,devicePixelRatio:2,localStorage:store,performance:{now:()=>now},requestAnimationFrame:()=>{},addEventListener:()=>{},document:{getElementById:()=>cv,createElement:()=>createCanvas(1,1),addEventListener:()=>{},hidden:false}};X.window=X;vm.createContext(X);
 for(const f of['art.js','sound.js','places.js','story.js','trials.js','game.js'])vm.runInContext(fs.readFileSync(path.join(A,f),'utf8'),X,{filename:f});
 const run=s=>vm.runInContext(s,X);return{cv,run,tick(d){now+=d*1000;run(`last=${now};step(${d})`)},X}}
module.exports={boot};
if(require.main===module){fs.mkdirSync(out,{recursive:true});const g=boot(0,false);let n=0;const seen={};
 const shot=k=>{if(seen[k])return;seen[k]=1;g.run('draw()');const s=createCanvas(405,878);s.getContext('2d').drawImage(g.cv,0,0,405,878);fs.writeFileSync(`${out}/${String(n++).padStart(2,'0')}-${k}.png`,s.toBuffer('image/png'))};
 const B=bot(g);g.tick(.016);shot('titre');for(const m of['masques','duels','missions','armes','forge','style','succes']){g.run(`open('${m}');draw()`);shot(m)}g.run('home()');g.run('newRun('+(+process.argv[3]||0)+')');for(let i=0;i<60*400;i++){g.tick(1/60);if(i%5===0)g.run('draw()');const s=B();if(s.k)shot(s.k);if(s.end){for(let j=0;j<100;j++)g.tick(1/60);shot('fin-'+s.end);break}}console.log(Object.keys(seen).join(' '));console.log(g.run('JSON.stringify({score:G.score,i:G.i,s:G.s,hp:G.hp,par:G.par,perf:G.perf,u:G.u})'))}
function bot(g,err=0,miss=0){let held=0,plan=null,id=1,z=0,rt=0;const ev=(f,x,y)=>g.run(`${f}({pointerId:1,clientX:${x*405/1080},clientY:${y*405/1080}})`);const sw=(x0,y0,x1,y1)=>{ev('down',x0,y0);for(let i=1;i<=6;i++)ev('move',x0+(x1-x0)*i/6,y0+(y1-y0)*i/6);ev('up',x1,y1)};
 return()=>{rt+=1/60;const o=JSON.parse(g.run(`JSON.stringify({s:G.s,t:G.t,st:G.f.st,i:G.i,q:G.f.q[0]?{k:G.f.q[0].k,r:G.f.q[0].T-G.f.t,T:G.f.q[0].T,W:G.f.q[0].W,v:G.f.q[0].v}:null,fr:freeze,fury:G.fury,cut:G.s==='exec'?(G.cuts[G.cn]||{}).a:null,imp:impT,op:G.f.op,wk:G.f.wk})`));let k='';
  if(o.imp>0.01&&o.s==='fight')k='impact';
  if(o.s==='fight'){if(o.fr===1){k='tuto-tape';if(z++>30){z=0;ev('down',500,1500);ev('up',500,1500)}}else if(o.fr===2){k='tuto-glisse';if(z++>30){z=0;sw(400,1500,700,1500)}}
   else if(o.fr===4){k='tuto-dore';if(z++>30){z=0;ev('down',500,1500);ev('up',500,1500)}}else if(o.fr===5){k='tuto-fleche';if(z++>30){z=0;const a=o.q.v*Math.PI/2;sw(540-Math.cos(a)*150,1300-Math.sin(a)*150,540+Math.cos(a)*150,1300+Math.sin(a)*150)}}
   else if(o.fr===3){k='tuto-maintiens';if(z++>30){z=0;ev('down',500,1500);held=1}}
   else if(held){k='maintien-'+o.i;if(!o.q||o.q.k!=='h'){held=0;ev('up',500,1500)}}
   else if(o.st==='atk'&&o.q&&o.q.k==='f'){k='feinte';if(!plan||plan.T!==o.q.T)plan={T:o.q.T,bad:Math.random()<miss*2};if(plan.bad&&o.q.r<.05){plan.bad=0;ev('down',500,1500);ev('up',500,1500)}}
   else if(o.st==='atk'&&o.q){if(!plan||plan.T!==o.q.T)plan={T:o.q.T,at:(o.q.k==='r'||o.q.k==='s'?.16:o.q.k==='h'?.12:0)+(Math.random()+Math.random()+Math.random()-1.5)*err,miss:Math.random()<miss,done:0};if(o.q.r<.25&&o.q.r>.1)k=o.q.k==='t'?'projectile-'+o.i:o.q.k==='r'?'rouge-'+o.i:'attaque-'+o.i;if(!plan.done&&!plan.miss&&o.q.r<=plan.at+.008){plan.done=1;if(o.q.k==='r')sw(400,1500,700,1500);else if(o.q.k==='s'){const a=o.q.v*Math.PI/2;sw(540-Math.cos(a)*150,1300-Math.sin(a)*150,540+Math.cos(a)*150,1300+Math.sin(a)*150)}else if(o.q.k==='h'){held=1;ev('down',500,1500)}else{ev('down',500,1500);ev('up',500,1500)}}}
   else if(o.st==='open'){k=k||'ouverture-'+o.i;if((z=(z+1)%14)===0){const a=(Math.random()<miss*4?Math.floor(Math.random()*4):o.wk)*Math.PI/2;sw(540-Math.cos(a)*250,1300-Math.sin(a)*250,540+Math.cos(a)*250,1300+Math.sin(a)*250)}}
   else if(o.st==='in'&&o.t>.6)k='intro-'+o.i;
   if(o.fury>=1&&o.st!=='in'){g.run('furyGo()')}}
  else if(o.s==='choc'){k=o.t>.7?'choc':'';if((z=(z+1)%8)===0){ev('down',500,1300);ev('up',500,1300)}}
  else if(o.s==='fury'&&o.t>.6)k='fureur';
  else if(o.s==='exec'){k='execution-'+o.i;if(o.t>.7&&(z=(z+1)%16)===0&&o.cut!=null){const a=o.cut;sw(540-Math.cos(a)*400,800-Math.sin(a)*400,540+Math.cos(a)*400,800+Math.sin(a)*400)}}
  else if(o.s==='reveal'){if(o.t>.8&&o.t<1)k='masque-'+o.i;if(o.t>2.4)k='revele-'+o.i;if(o.t>2.6){ev('down',500,900);ev('up',500,900)}}
  else if(o.s==='cur'){k='malediction';if(o.t>.9)g.run('takeC(Math.floor(Math.random()*2))')}
  else if(o.s==='way'){k='halte';if(o.t>.9)g.run('{const n=ways().map((w,i)=>w[5]?i:-1).filter(i=>i>=0&&(i||G.hp<G.mx));takeW(n[Math.floor(Math.random()*n.length)])}')}
  else if(o.s==='cut'){if(o.t>5)k='lanternes';if((z=(z+1)%14)===0){const q=JSON.parse(g.run('JSON.stringify(G.ob.filter(q=>q.c===null&&!q.k&&q.y<H-150)[0]||null)'));if(q&&Math.random()>miss)sw(q.x-130,q.y,q.x+130,q.y)}}
  else if(o.s==='cutend'){k=o.t>.6?'epreuve':'';if(o.t>.9)g.run('foe(G.nx)')}
  else if(o.s==='up'){if(o.t>.7){k='choix';}if(o.t>.9)g.run('take(Math.floor(Math.random()*3))')}
  return{k,end:o.s==='dead'||o.s==='win'?o.s:null,i:o.i}}}
module.exports.bot=bot;
