// Exercise both shift directions, a held brake at rest and loaded suspension.
gym=true;st=1
for(id=0;id<cars.length;id++){
 start();const startX=tx,startY=ty
 for(let k=0;k<360;k++)drive(1,0,1,false)
 assert(Math.hypot(tx-startX,ty-startY)<.001&&Math.abs(heading)<.001)
 shiftTime=.05;cornerTime=.6;drift=.8;slide=true;frontSlip=.24;rearSlip=.18
 changeDirection();assert(reverse&&!slide&&!drift&&!frontSlip&&!rearSlip&&!shiftTime&&!cornerTime)
 changeDirection();assert(!reverse)
 hits=spinCount=4;start();assert(!hits&&!spinCount)
 let seed=175
 const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)
 for(save.raw of [false,true])for(let k=0;k<12000;k++){
  if(!(k%60))fingers.set(1,{name:'wheel',level:random()*2-1})
  touchDrive(random()>.15?1:0,random()<.04?1:0,random()<.015)
  assert([speed,side,yawRate,heading,tx,ty,roll,pitch,...loads].every(Number.isFinite))
  assert(loads.every(v=>v>=0)&&Math.abs(speed)<80&&tread.every(Number.isFinite)&&Math.abs(loads.reduce((a,b)=>a+b)-chassis[id][0]*9.81)<.1)
 }
 console.log(cars[id][0],'park, direction changes, reset and 24000 randomized steps passed')
}
