function tap(x,y){cv.onpointerdown({preventDefault(){},clientX:x,clientY:y,pointerId:1})}
function shot(name){draw();fs.writeFileSync('/tmp/'+name+'.png',canvas.toBuffer('image/png'))}
function pickUp(){tx=marker()[0];ty=marker()[1];countyStep(.01,false)}
draw();tap(700,55);tap(170,470);tap(90,472)
assert(page==='filter')
tap(695,188);tap(480,320);assert.deepStrictEqual(matches(),[6,16]);shot('filters370')
tap(640,470);tap(622,210);assert(id===16);shot('garage370')
tap(220,477);assert(page==='workshop')
finishSheets.set(16,paintedOx)
tap(590,145);tap(844,221);tap(825,297);tap(695,376)
assert.deepStrictEqual(JSON.parse(localStorage.v).builds[16],[2,2,2,1])
shot('tune370')
tap(660,475);tap(655,470);shot('board370')
assert(page==='dispatch')
accept(1);assert(payload===0)
const m=fleet[id].frame[0],front=chassis[id][2]
assert(modes[id].k===2*(54000+68000)*1.22)
assert(Math.abs(chassis[id][7]-.655)<1e-8)
pickUp();assert(payload===480&&chassis[id][0]===m+480&&chassis[id][2]<front)
assert(Math.abs(loads.reduce((a,b)=>a+b)-(m+480)*9.81)<.01)
recover();assert(payload===480&&chassis[id][0]===m+480)
go('brief');shot('brief370');tap(690,470)
assert(page==='dispatch'&&!payload&&chassis[id][0]===m)
tap(170,470);tap(220,472);tap(180,472);assert(setups[16].every(x=>x===0))
assert(JSON.parse(localStorage.v).builds[16].every(x=>x===0))
tap(650,475);tap(90,470);tap(838,190);tap(274,319)
assert(!matches().length);tap(577,460);assert(matches().length===25)
home()
for(id=0;id<25;id++){
 dispatch();accept(0);pickUp();assert(payload===60);pickUp();assert(!payload)
 dispatch();accept(1);pickUp()
 const base=fleet[id].frame
 assert(chassis[id][0]===base[0]+job.kg&&chassis[id][2]<base[2])
 assert(chassis[id][3]>base[3]&&modes[id].m===chassis[id][0])
 dispatch();assert.deepStrictEqual(chassis[id],base)
}
console.log('Workshop, filters, save, cargo, recovery and unload passed')
// Sweep every tire, spring and brake combination on a loaded haul.
moveTown=dt=>{heading+=yawRate*dt}
for(id=0;id<fleet.length;id++){
 dispatch();accept(1);pickUp()
 for(let n=0;n<27;n++){
  setups[id]=[0,n%3,Math.floor(n/3)%3,Math.floor(n/9)]
  resetBody();speed=19;gear=2
  for(let tick=0;tick<360;tick++){
   drive(Math.sin(tick*.03)*.66,tick<200?1:0,tick>=200?1:0,false)
   assert([speed,yawRate,side,pitch,roll,...loads].every(Number.isFinite))
  }
 }
 dispatch();setups[id].fill(0)
}
console.log('675 loaded tuning combinations passed')
