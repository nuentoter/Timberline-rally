// Exercise the real touch zones and all save keys.
function tap(x,y){cv.onpointerdown({preventDefault(){},clientX:x,clientY:y,pointerId:1})}
function shot(name){draw();fs.writeFileSync('/tmp/'+name+'.png',canvas.toBuffer('image/png'))}
draw();tap(700,55);assert(page==='dispatch');tap(170,470);assert(page==='garage')
shot('garage1')
for(let j=0;j<fleet.length;j++){
 if(j&&j%3===0)tap(680,50)
 tap(170+300*(j%3)+(3-Math.min(3,fleet.length-garagePage*3))*150,210)
 assert(id===j&&save.countyCar===j&&JSON.parse(localStorage.v).countyCar===j)
 if(j===4)shot('garage2')
 if(j===8)shot('garage3')
 if(j===10)shot('garage4')
 if(j===13)shot('garage5')
 if(j===16)shot('garage6')
 if(j===20)shot('garage7')
 if(j===22)shot('garage8')
 if(j===24)shot('garage9')
}
tap(650,475);assert(page==='dispatch');tap(500,156);assert(page==='race'&&id===24)
shot('firefly')
home();draw();tap(120,405);assert(page==='records');tap(490,50);assert(garagePage===7)
home();choose(false,true);draw();tap(490,50);tap(470,235);tap(600,460)
assert(page==='race'&&id===22)
shot('boreal')
moveTown=dt=>{heading+=yawRate*dt}
for(id=0;id<cars.length;id++){
 start()
 let ticks=0
 while(speed<26.8224&&ticks<3000){drive(0,1,0,0);ticks++}
 assert(ticks<3000)
 start();speed=17;gear=2
 let path=0
 for(let j=0;j<500;j++){
  drive(1,0,0,true)
  path+=Math.hypot(speed,side)/120
 }
 assert(Math.hypot(speed,side)<.15&&Number.isFinite(heading)&&path>0)
 assert(Math.abs(heading-Math.PI)<.11)
 console.log(cars[id][0],(ticks/120).toFixed(2),path.toFixed(1),Math.round(heading*180/Math.PI))
}
// Match each electrified car against itself on the same flat surface.
for(id of [10,12,22]){
 const profile=fleet[id],regen=profile.regen
 function coast(){
  start();gear=profile.electric?1:3;speed=20
  for(let i=0;i<120;i++)drive(0,0,0,0)
  return speed
 }
 const lift=coast()
 profile.regen=0
 const free=coast()
 profile.regen=regen
 assert(free-lift>regen*.8)
 if(profile.electric){
  save.manual=true;start();shift(2)
  for(let i=0;i<1200;i++){
   drive(0,1,0,0)
   assert(gear===1&&!shiftTime)
  }
  assert(speed>35)
 }else{
  function launch(){
   start()
   for(let i=0;i<90;i++)drive(0,.45,0,0)
   return speed
  }
  const boost=launch()
  profile.hybrid=false
  assert(boost>launch())
  profile.hybrid=true
 }
 console.log(profile.name,'extra speed lost in one second', (free-lift).toFixed(2),'m/s')
}
