// Flat unobstructed tarmac. Integrate path length including sideways travel.
// 3.2.1 time in seconds and distance in metres, paired straight/full lock.
const baseline=[[2.37, 11.1], [1.32, 6.3], [3.84, 31.0], [2.19, 18.0], [6.5, 92.9], [3.8, 55.0], [9.27, 196.1], [5.13, 113.9], [2.23, 10.8], [1.28, 6.2], [3.7, 30.6], [2.25, 18.8], [6.33, 92.3], [3.86, 56.3], [9.13, 196.5], [5.24, 116.4], [2.17, 10.6], [1.28, 6.2], [3.65, 30.5], [2.27, 19.3], [6.29, 92.3], [3.88, 57.1], [9.11, 197.7], [5.33, 118.7]]
let trial=0
gym=true;st=1;moveTown=dt=>{heading+=yawRate*dt}
for(id=0;id<3;id++)for(const v of [10,17,30,45])for(const turn of [0,1]){
 start();speed=v;gear=v>25?4:2
 let dist=0,n=0
 for(;n<2400&&Math.hypot(speed,side)>.15;n++){
  drive(turn,0,0,true);dist+=Math.hypot(speed,side)/120
 }
 const [seconds,metres]=baseline[trial++]
 assert(dist>metres*.4&&dist<metres*.56)
 assert(Math.abs(n/120/seconds-.5)<.09)
 if(turn&&v>=17)assert(Math.abs(heading-Math.PI)<.075)
 console.log(id,v,turn,(n/120).toFixed(2),dist.toFixed(1),Math.round(heading*180/Math.PI))
}
