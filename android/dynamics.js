gym=true;st=1
for(save.raw of [false,true])for(id=0;id<3;id++){
 start();let values=[]
 for(let i=0;i<1680;i++){
 drive(1,1,0,false)
 if(i>960)values.push([Math.hypot(speed,side),yawRate,rpm,-Math.atan2(side,speed)*57.3])
 }
 for(let k of [0,1,2,3]){let samples=values.map(row=>row[k]);assert(Math.min(...samples)>.85*Math.max(...samples)&&Math.min(...samples)>0)}
 console.log(save.raw,id,...values[0].map((_,k)=>{let a=values.map(v=>v[k]);return Math.min(...a).toFixed(2)+'..'+Math.max(...a).toFixed(2)}))}
