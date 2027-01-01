// Measure changing scenes with a synchronous canvas readback. No physics time.
{
 const index=Number(process.env.STRESS_SCENE),scene=index%7
 save.low=index>=7
 const ms=[]
 for(id=0;id<3;id++){
  county=false;gym=scene>=3;st=gym?1:scene
  if(scene>3){place=scene-4;dispatch();accept(-1)}
  else start()
  count=-1;speed=24
  const base=camYaw
  for(let j=-4;j<32;j++){
   if(gym){
    camYaw=base+j*Math.PI/16;heading=camYaw+.35*Math.sin(j);reverse=j>=24
   }else pos=20+(stages[st].len-160)*Math.max(j,0)/32
   assert(page==='race')
   const t=performance.now()
   draw();g.getImageData(480,270,1,1)
   if(j>=0)ms.push(performance.now()-t)
  }
 }
 ms.sort((a,b)=>a-b)
 console.log(save.low?'low':'full',scene<3?stages[scene].len:scene===3?'gym':towns[scene-4],
  ms[47].toFixed(2),ms[91].toFixed(2),ms.filter(n=>n>1000/60).length)
}
