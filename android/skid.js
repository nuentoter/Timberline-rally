// Isolate the tire model from roadside collisions.
gym=true;st=1;moveTown=()=>{}
for(save.raw of [false,true])for(id=0;id<3;id++)for(let dir of [-1,1]){
 start();speed=37.4;gear=4
 let opposed=0,peakYaw=0,peakSlip=0
 for(let i=0;i<600;i++){
  drive(dir,i>=124?1:0,0,i>=12&&i<87)
  opposed=Math.max(opposed,-dir*yawRate*57.296)
  peakYaw=Math.max(peakYaw,dir*yawRate*57.296)
  peakSlip=Math.max(peakSlip,Math.abs(Math.atan2(side,speed))*57.296)
 }
 assert(peakSlip>20&&peakSlip<70&&peakYaw>45&&opposed<(save.raw?60:30)&&dir*yawRate>0)
 console.log(save.raw,id,dir,...[opposed,peakYaw,peakSlip,yawRate*57].map(n=>n.toFixed(1)))
}
