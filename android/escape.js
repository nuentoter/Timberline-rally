// Follow mapped road centrelines under simulated controls, no teleporting.
place=0;dispatch();id=1
for(id=0;id<3;id++)for(let kind of [0,3]){
 accept(kind)
 let goal,course,i
 for(let t=0;t<36000&&page==='race';t++){
  if(goal!==marker()){
   goal=marker();course=pathTo(tx,ty,goal);i=0
   console.log(goal[2],course.length,time.toFixed(2))
  }
  while(i<course.length-1&&dist(course[i])<11)i++
  let [x,y]=course[i],a=Math.atan2(x-tx,ty-y)-heading
  let err=Math.atan2(Math.sin(a),Math.cos(a))
  const stop=!job.phase||!job.escape
  const wanted=Math.min(17,stop?Math.sqrt(10*Math.max(0,dist(goal)-2)):16)/(1+Math.abs(err)*1.2)
  drive(clamp(err*1.8-yawRate*.42,-1,1),clamp((wanted-speed)*.6,0,1),clamp((speed-wanted)*.8,0,1),false)
 }
 console.log(page,reason,pay,time,tx,ty,hits);assert(pay>0)
}
