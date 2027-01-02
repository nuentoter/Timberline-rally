dispatch();let d;
function run(){
 accept(1+d);tx=marker()[0];ty=marker()[1];countyStep(.01,false);tx=marker()[0];ty=marker()[1];countyStep(.01,false);count=0
 let r=stages[st],c=cars[id],L=chassis[id][1],maxOff=0,topSpeed=0
 while(!gym&&page==='race'&&time<620){
 let goal=Math.min(c[2]*.9,37),mu=surface[st]*9.81
 for(let [a,b,k,e] of r.turns)if(b>pos){
 let u=Math.sqrt(.53*mu*radius[Math.max(Math.abs(k),e)]*Math.min(...r.grip.slice(a,b)))
 goal=Math.min(goal,Math.sqrt(u*u+.88*mu*Math.max(0,a-pos-13)))
 if(a>pos+280)break}
 let fwd=Math.max(6,speed),k=road(pos+speed*.42)
 let aim=k-(off*1.5+(heading*speed+side)*2.0)/fwd**2
 let axis=clamp((aim*L*(1+speed*speed*.00029)+(1.0*(k*speed-yawRate))*.1)/steerLimit(speed),-1,1)
 topSpeed=Math.max(topSpeed,speed)
 drive(axis,clamp((goal-speed)*.68,0,1),clamp((speed-goal)*.64,0,1),0)
 assert(!hits&&!spinCount,"Impact or spin before arrival")
 maxOff=Math.max(Math.abs(off),maxOff)}
 assert(gym&&job.phase===2&&page==="race"&&place===job.to);tx=marker()[0];ty=marker()[1];countyStep(.01,false);assert(pay>0)
 assert(!hits&&!spinCount);console.log(r.len,d,id,fmt(elapsed),hits,spinCount,maxOff.toFixed(2),Math.round(topSpeed*3.6))
}
for(d of [0,1])for(id=0;id<cars.length;id++)for(let i=0;i<3;i++){place=i;run()}
