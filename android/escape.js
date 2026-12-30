// Drive from Market Square via Bank, Mill and Garage to Depot in Alder Falls.
place=0;dispatch();id=1;accept(3)
let course=[[182,168,1],[182,65],[244,65],[244,16],[16,16],[16,168],[78,168],[78,65]]
let i=0
for(let t=0;t<12000&&page==='race';t++){
 let [x,y,park]=course[i],gap=Math.hypot(x-tx,y-ty)
 let a=Math.atan2(x-tx,ty-y)-heading
 let err=Math.atan2(Math.sin(a),Math.cos(a))
 let goal=Math.min(18,Math.sqrt((park?0:25)+12*Math.max(0,gap-(park?3:6))))/(1+Math.abs(err)*.7)
 if(t===1520){save.fps=false;draw();fs.writeFileSync('/tmp/chasing.png',cv.toBuffer('image/png'))}
 drive(clamp((err*1.7-yawRate*.36),-1,1),clamp((goal-speed)*.6,0,1),clamp((speed-goal)*.8,0,1),false)
 if(i<course.length-1&&(park?job.phase:gap<6)){console.log(i,Math.round(time),Math.round(tx),Math.round(ty),job.step);i++}
}
console.log(page,reason,pay,time,tx,ty);assert(pay>0)
