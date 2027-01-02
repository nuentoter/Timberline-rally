// Synthetic rolling direction changes and powered exits. No collision response.
gym=true;st=1;moveTown=()=>{}
for(id=0;id<cars.length;id++)for(const dir of [-1,1]){
 if(frontDrive()){
  start();speed=11;gear=2;throttle=1
  for(let k=0;k<55;k++)drive(-dir,1,0,0)
  for(let k=0;k<95;k++){
   drive(dir,1,0,0)
   assert(spinHold===0&&tread[2]>0&&tread[3]>0)
  }
  assert(dir*yawRate>.15)
  start();speed=7;side=dir*2.6;yawRate=-dir*.6;gear=2;throttle=1
  for(let k=0;k<25;k++){
   drive(dir,1,0,0)
   assert(spinHold===0)
  }
 }
 start();speed=-3;side=-dir*12;gear=2;exitWindow=1.6
 let worst=0
 for(let k=0;k<130;k++){
  drive(k<45?dir*.55:0,1,0,0)
  worst=Math.min(worst,dir*yawRate)
 }
 console.log(id,dir,speed.toFixed(2),side.toFixed(2),Math.round(worst*57.296))
 assert(speed>5&&Math.abs(side)<.5&&worst>-1)
}
