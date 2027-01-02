function run(){
 start();count=0
 let r=stages[st],c=cars[id],L=chassis[id][1],maxOff=0
 while(page==='race'&&time<620){
 let goal=Math.min(c[2]*.9,37),mu=surface[st]*9.81
 for(let [a,b,k,e] of r.turns)if(b>pos){
 let u=Math.sqrt(.53*mu*radius[Math.max(Math.abs(k),e)]*Math.min(...r.grip.slice(a,b)))
 goal=Math.min(goal,Math.sqrt(u*u+.88*mu*Math.max(0,a-pos-13)))
 if(a>pos+280)break}
 let fwd=Math.max(6,speed),k=road(pos+speed*.42)
 let aim=k-(off*1.5+(heading*speed+side)*2.0)/fwd**2
 let axis=clamp((aim*L*(1+speed*speed*.00029)+(1.0*(k*speed-yawRate))*.1)/steerLimit(speed),-1,1)
 let prevHits=hits
 drive(axis,clamp((goal-speed)*.68,0,1),clamp((speed-goal)*.64,0,1),0)
 if(prevHits!==hits)console.log("hit",pos|0,k.toFixed(3),goal|0)
 maxOff=Math.max(Math.abs(off),maxOff)}
 assert(page==="result"&&hits===0&&spinCount===0&&Number.isFinite(time))
 console.log(r.len,st,id,fmt(time),hits,spinCount,maxOff.toFixed(2),Math.round(peak*3.6))
}
for(st=0;st<3;st++)for(id=0;id<cars.length;id++)run()
