// Exercise the real touch zones and all eight save keys.
function tap(x,y){cv.onpointerdown({preventDefault(){},clientX:x,clientY:y,pointerId:1})}
function shot(name){draw();fs.writeFileSync('/tmp/'+name+'.png',canvas.toBuffer('image/png'))}
draw();tap(700,55);assert(page==='dispatch');tap(170,470);assert(page==='garage')
shot('garage1')
for(let j=0;j<fleet.length;j++){
 if(j&&j%3===0)tap(680,50)
 tap(170+300*(j%3)+(j>=6?150:0),210)
 assert(id===j&&save.countyCar===j&&JSON.parse(localStorage.v).countyCar===j)
 if(j===4)shot('garage2')
 if(j===7)shot('garage3')
}
tap(650,475);assert(page==='dispatch');tap(500,156);assert(page==='race'&&id===7)
shot('rockhopper')
home();draw();tap(120,405);assert(page==='records');tap(490,50);assert(garagePage===1)
home();choose(false,true);draw();tap(320,235);tap(600,460)
assert(page==='race'&&id===6)
shot('marten')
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
