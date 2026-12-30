let calls=0
for(let key of ['fill','stroke','fillRect','drawImage','fillText']){let f=g[key].bind(g);g[key]=(...a)=>{calls++;return f(...a)}}
for(let mode of [false,true]){
 save.low=mode;id=1
 for(st=0;st<3;st++){
 start();if(typeof resolution==="function")resolution();count=-1;speed=27;let ms=[],total=0
 for(let j=0;j<34;j++){
 pos=123+j*41.36;time=j;calls=0
 let t=performance.now();draw();g.getImageData(440,270,1,1)
 if(j>4){ms.push(performance.now()-t);total+=calls}}
 console.log(mode,st,(total/ms.length).toFixed(0),(ms.reduce((a,b)=>a+b)/ms.length).toFixed(2),ms.sort((a,b)=>a-b)[14].toFixed(2))
 }}
save.low=false
for(let i=0;i<3;i++){
 st=0;id=i;start();count=0
 while(speed<22.22&&time<20)drive(0,1,0,0)
 console.log('0-80',id,time.toFixed(2))
}
