gym=true;st=1;save.north=false
for(id=0;id<3;id++)for(let dir of [-1,1]){
 start();speed=17;gear=2
 let lock=0,peak=0,view=0
 for(let i=0;i<150;i++){
  drive(dir,0,0,true)
  if(tread[2]===0&&tread[3]===0)lock++
  peak=Math.max(peak,dir*yawRate)
  view=Math.max(view,dir*(heading-camYaw))
 }
 assert(!hits&&lock>=149&&Math.abs(dir*heading-Math.PI)<.07&&Math.hypot(speed,side)<.15&&view>1.15&&view<2.3)
 if(id===1&&dir===1){draw();fs.writeFileSync("/tmp/rot317.png",canvas.toBuffer("image/png"))}
 for(let i=0;i<210;i++)drive(0,0,0,false)
 assert(Math.abs(heading*dir-Math.PI)<.07&&Math.abs(yawRate)<.15&&!hits)
 console.log(id,dir,lock,...[heading*dir,peak,view].map(x=>Math.round(x*57.296)),hits)
}
for(id=0;id<3;id++){
 start();speed=17;gear=2
 for(let i=0;i<130;i++)drive(0,0,0,true)
 assert(Math.abs(heading)<.001&&Math.abs(side)<.001)
}
for(id=0;id<3;id++)for(let dir of [-1,1]){
 start();speed=17;gear=2
 for(let i=0;i<400;i++)drive(dir,0,0,true)
 console.log('held',id,dir,heading*dir*57.296)
 assert(Math.abs(heading*dir-Math.PI)<.09&&!hits)
}
