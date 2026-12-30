// Flat tarmac, no scenery contacts. Times in seconds, loads as front axle fraction.
gym=true;st=1;moveTown=()=>{}
for(id=0;id<3;id++){
 start();let sixty=0,load=1
 for(let i=1;i<=1800&&speed<100/3.6;i++){
 drive(0,1,0,false);load=Math.min(load,frontLoad)
 if(!sixty&&speed>=60/3.6)sixty=time}
 assert(speed>=100/3.6)
 let sprint=time
 start();speed=20;gear=3
 for(let i=0;i<12;i++)drive(0,0,1,false)
 let brake=frontLoad
 start();speed=16;gear=3;fingers.set(8,{name:'right',level:1})
 let lock=0
 for(let i=1;i<=36;i++){touchDrive(1,0,false);if(!lock&&steer>.999)lock=i/120}
 let yaw=yawRate
 fingers.get(8).name='left'
 let reversal=0
 for(let i=1;i<=120;i++){touchDrive(1,0,false);if(!reversal&&yawRate<0)reversal=i/120}
 assert(reversal&&lock&&yaw>0)
 console.log(cars[id][0],...[sixty,sprint,load,brake,lock,yaw,reversal].map(x=>x.toFixed(3)))
}
for(id=0;id<3;id++){
 start();speed=20;gear=3
 for(let i=0;i<600;i++)drive(0,0,1,false)
 assert(speed===0&&Math.abs(frontLoad-chassis[id][2])<.001)
 start();speed=16;gear=3
 for(let i=0;i<40;i++)drive(.6,0,0,false)
 assert(rollG>.2)
 start();assert(!pitchRate&&!rollG&&!ax)
}
