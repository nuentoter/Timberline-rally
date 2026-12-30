const times=[], stats={}
let calls=0
for(let key of ['fill','stroke','fillRect','drawImage','fillText']){let f=g[key].bind(g);g[key]=(...a)=>{calls++;stats[key]=(stats[key]||0)+1;return f(...a)}}
for(const mode of [true,false]){
 save.low=mode;id=1
 for(let k=0;k<4;k++){
 gym=k===3;if(gym&&typeof preloadTown==='function')preloadTown();st=gym?1:k;start();resolution();count=-1
 if(gym)for(let i=0;i<240;i++)rubber.push([127+15*Math.cos(i/21),115+15*Math.sin(i/21),i/21])
 let ms=[],total=0
 for(let j=0;j<Number(process.env.SAMPLES||46);j++){
 pos=gym?0:140+Math.floor(j/8)*537+j%8*.58;time=10+j/60;speed=23;gear=4;rpm=4000+j*13
 if(gym){tx=127+15*Math.cos(j/30);ty=115+15*Math.sin(j/30);heading=j/30;camYaw=heading-.12}
 calls=0;let t=performance.now();draw();g.getImageData(340,230,1,1)
 if(j>=6){ms.push(performance.now()-t);total+=calls}
 }
 ms.sort((a,b)=>a-b)
 console.log(mode?'light':'full',k,Math.round(total/ms.length),...([.5,.95].map(p=>+ms[Math.floor(p*ms.length)].toFixed(2))))
 }
}
console.log(stats)
