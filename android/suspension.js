const near=(x,y,tol=.001)=>assert(Math.abs(x-y)<tol,[x,y].join(' vs '))
for(id=0;id<3;id++){
 const [m,L,f,h]=chassis[id],t=suspension[id][0]
 resetBody()
 function settle(x,y){
  ax=x;rollG=y/9.81
  for(let k=0;k<480;k++)supportLoads(1/120,1,1)
  near(loads.reduce((u,v)=>u+v),m*9.81)
  near(loads[0]+loads[1],m*(9.81*f-x*h/L))
  near(loads[0]+loads[2],m*(4.905+y*h/t))
  assert(loads.every(n=>n>0))
 }
 settle(0,0);near(loads[0],m*f*4.905);near(loads[3],m*(1-f)*4.905)
 settle(5,6);assert(pitch>0&&roll>0)
 settle(-7,-5);assert(pitch<0&&roll<0)
 settle(0,0);near(pitch,0);near(roll,0)
 air=.1;supportLoads(1/120,0,1);assert(loads.every(n=>n===0))
 resetBody();speed=24;side=5;supportLoads(1/120,1,1)
 const cap=capacity[0]+capacity[1]
 const lateral=contactForce(0,L*(1-f),0,.8*cap,cap,16,1,1/120,0)
 assert(lateral<0&&Math.abs(lateral)<=cap*1.15*.6+1e-6)
 console.log(cars[id][0],'static loads, pitch, roll, settling, flight and combined slip passed')
}
const row=Array(fields.length).fill(0)
row[13]=20;row[fields.indexOf('sideslipRad')]=.16;assert(isSliding(row));row[44]=1;assert(!isSliding(row))
