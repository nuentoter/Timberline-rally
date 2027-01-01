// Reconstruction from the 5 Hz overview, isolated from barriers and terrain.
gym=true;st=1;moveTown=()=>{}
for(id of [1,0,2])for(let dir of [1,-1]){
 start();speed=114/2.23694;gear=5
 let releaseSpeed=0,yaw=0,exit=0,opposed=0,out=[]
 for(let i=-216;i<=300;i++){
  const axis=dir*(i< -210?.65:i< -180?.78:i<0?.79:.8)
  drive(axis,i>=0?1:0,i>=216?.01:0,i>=-206&&i<0)
  yaw+=yawRate/120
  if(i===0){exit=yaw;releaseSpeed=speed}
  if(i>=0)opposed=Math.max(opposed,-dir*yawRate*57.296)
  if([0,60,120,180,240].includes(i)){
   const beta=Math.atan2(side,speed)
   if(i===0)assert(Math.abs(beta)>.7)
   // The longer hold now sheds about twice the speed. Require forward pickup from release.
   if(i===120)assert(Math.abs(beta)<.18&&speed>14&&speed>releaseSpeed&&dir*yawRate>0)
   out.push([speed,side,dir*beta*57.296,dir*(yaw-exit)*57.296,dir*yawRate*57.296].map(v=>Math.round(v)).join('/'))
  }
 }
 assert(opposed<4)
 console.log(id,dir,Math.round(opposed),...out)
}
for(id=0;id<3;id++){
 start();speed=17;gear=2;let yaw=0
 for(let i=0;i<500;i++){
 drive(i<150?1:0,i>=150?1:0,0,i<150);yaw+=yawRate/120
 if(i===270)assert(speed>1&&Math.abs(side)<.2&&Math.abs(yaw-Math.PI)<.16)
 }
}
