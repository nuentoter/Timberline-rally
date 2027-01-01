gym=true;st=1
for(id=0;id<3;id++)for(let hold of [24,40]){
 start();tx=85;ty=148;speed=14;gear=2
 let peakSlip=0
 for(let i=0;i<360;i++){
  drive(i<hold?.72:i<hold+30?-.35:0,0,0,i<hold)
  if(i===hold-1)assert(!tread[2]&&!tread[3])
  peakSlip=Math.max(peakSlip,Math.abs(Math.atan2(side,speed))*57.296)
 }
 assert(!hits&&Math.abs(side)<.1&&Math.abs(yawRate)<.1&&tread[2]>5&&tread[3]>5)
 assert(hold===24?peakSlip>4&&peakSlip<9:peakSlip>10&&peakSlip<20)
 console.log(id,hold,peakSlip,side,yawRate,hits,tread[2])
}
