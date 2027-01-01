newLog();recording=true;start();count=-1
for(let j=0;j<14400;j++){drive(0,0,0,false);if(j%2===0)frameLog(j*1000/120)}
let runs=[]
for(let j=0;j<9;j++){
 let begin=performance.now(),r=recentReport(30)
 assert(r.rows.length===3600&&r.frames.length===1800)
 runs.push(performance.now()-begin)
}
console.log('Median 30 s report assembly, ms',runs.sort((a,b)=>a-b)[4].toFixed(2))
