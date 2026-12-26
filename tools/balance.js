// Difficulte : robots avec erreur de timing (err, en s) et taux d'oubli (miss).
const{boot,bot}=require('./sim.js');const[err,miss,n]=process.argv.slice(2).map(Number);const r=[];
for(let k=0;k<n;k++){const g=boot(0,true);g.run(`save.wpn=${+process.argv[6]||0};save.fur=${+process.argv[7]||0};if(${+(process.argv[9]??-1)}>=0){save.msk=${+(process.argv[9]??-1)};save.rk[save.msk]='A'}setSkin();newRun(${+process.argv[8]||0},'${process.argv[5]||'hist'}')`);const B=bot(g,err,miss);let t=0,e;for(;t<60*600;t++){g.tick(1/60);e=B();if(e.end)break}r.push([g.run('G.kills'),Math.round(t/60)])}
console.log(`err ${err*1000}ms oubli ${miss*100}% -> ennemis battus ${r.map(x=>x[0]).join(',')} | duree moy ${Math.round(r.reduce((s,x)=>s+x[1],0)/n)}s`);
