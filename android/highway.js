// Approximate the 3.1.8 input overview on uninterrupted dry pavement.
gym=true;st=1;save.raw=false
const moveOriginal=moveTown
moveTown=()=>{}
for(id of [1,0,2])for(const dir of [-1,1]){
 start();speed=101/2.23694;gear=5;throttle=1
 let peak=0,slip=0,late=0,min=99,points=[]
 for(let j=0;j<168;j++){
  const steps=[0,.67,.81,1,1,1,1,1],i=Math.floor(j/24),frac=j/24-i
  drive(dir*(steps[i]+(steps[i+1]-steps[i])*frac),j<112?1:0,0,false)
  const yaw=dir*yawRate*57.296
  peak=Math.max(peak,yaw);slip=Math.max(slip,Math.abs(frontSlip)*57.296)
  if(j>=96){late+=yaw/72;min=Math.min(min,yaw)}
  if(j%24===23)points.push([yaw,dir*frontSlip*57.296,frontLoad*100,speed*2.237].map(x=>x.toFixed(1)).join('/'))
 }
 assert(peak<30&&slip<15&&late>15&&min>11)
 for(let j=168;j<600;j++){drive(dir,0,0,false);assert(dir*yawRate>0&&Math.abs(frontSlip)<.29)}
 console.log(id,dir,peak.toFixed(1),slip.toFixed(1),late.toFixed(1),min.toFixed(1),...points)
}
moveTown=moveOriginal
// A glancing wall hit removes motion into the wall and keeps tangent speed.
for(let sign of [-1,1]){
 start();tx=wallInset+.01;ty=95;heading=0;speed=sign*37/2.23694
 side=-Math.sqrt((94/2.23694)**2-speed**2)
 recording=true;newLog();sample(0,0,0,0);moveTown(1/120)
 assert(Math.abs(speed*2.23694-sign*37)<.01&&Math.abs(side)<.001)
 assert(steeringText(assemble()).includes('IMPACT boundary 94 to 37 mph'))
 recording=false
}
