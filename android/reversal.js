// Synthetic countersteer at highway speed. Fixed road conditions.
id=1;st=1;save.raw=false
for(const sign of [-1,1]){
 start();count=-1;gear=5;speed=36;side=-sign*8;yawRate=sign*.55
 let delay=0,peak=0
 for(let k=0;k<100;k++){
 drive(-sign,1,0,false)
 peak=Math.max(peak,Math.abs(rearSlip))
 if(yawRate*sign<=0){delay=(k+1)/120;break}
 }
 console.log('countersteer',sign,delay,'s',peak*57.296,'deg peak rear slip')
 assert(delay>0&&delay<.45)
}
