// Empty yard. Check both ends of each truck against the same loading dock.
gym=true;county=false;st=1
const townStep=moveTown,radii=[]
for(id=13;id<fleet.length;id++){
 const car=fleet[id],turn=[]
 if(!car.hull)continue
 for(const backing of [false,true]){
  start();moveTown=townStep
  obstacles=[{x:100,y:80,w:20,h:10}]
  const edge=backing?80-car.hull[1]:90+car.hull[0]
  heading=0;tx=110;ty=edge+(backing?-.01:.01)
  reverse=backing;speed=4
  moveTown(1/120)
  assert(Math.abs(ty-edge)<1e-6&&speed===0,car.name+' dock contact '+ty+' vs '+edge)
 }
 moveTown=dt=>{heading+=yawRate*dt}
 for(const direction of [-1,1]){
  start()
  for(let tick=0;tick<360;tick++){speed=4;drive(direction,0,0,false)}
  assert(yawRate*direction>0)
  turn.push(Math.hypot(speed,side)/Math.abs(yawRate))
  start();speed=17;gear=2
  for(let tick=0;tick<500;tick++)drive(direction,0,0,true)
  assert(Math.abs(heading*direction-Math.PI)<.11)
 }
 assert(Math.abs(turn[0]-turn[1])<.05)
 radii[id]=turn[0]
 console.log(car.name,'radius at 4 m/s',turn[0].toFixed(2),'m')
}
assert(radii[16]>radii[13]*1.25)
