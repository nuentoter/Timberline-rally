function shot(file){draw();fs.writeFileSync('/tmp/'+file+'.png',cv.toBuffer('image/png'))}
function tap(x,y){cv.onpointerdown({preventDefault(){},pointerId:1,clientX:x,clientY:y})}
function at(p){tx=p[0];ty=p[1];speed=side=0;drive(0,0,0,false)}
shot('countyhome');tap(690,52);assert(page==='dispatch')
shot('board');tap(504,156);assert(gym&&county)
shot('pickup');at(marker());assert(job.phase===1);shot('job');at(marker());assert(page==='receipt'&&pay===245);shot('paid')
tap(126,472);assert(page==='dispatch')
for(place=0;place<3;place++){
 dispatch();accept(0);shot('place'+place)
 for(let p of [...stops[place],...gates,[130,36],[130,196],[121,138]])for(let b of obstacles){
 let dx=p[0]-clamp(p[0],b.x,b.x+b.w),dy=p[1]-clamp(p[1],b.y,b.y+b.h)
 assert(Math.hypot(dx,dy)>2,[p,b])}
 at(marker());at(marker());assert(page==='receipt'&&pay)
 dispatch();accept(3);at(marker());assert(pursuer)
 for(let n=0;n<560&&page==='race';n++)drive(0,0,0,false)
 assert(page==='receipt'&&!pay)
 dispatch();accept(3);at(marker());at(marker());at(marker());at(marker());assert(pay===680)
 dispatch();accept(1);at(marker());at(marker());assert(!gym&&trip);shot('road'+place);pos=stages[st].len-.01;count=-1;speed=12;drive(0,0,0,false)
 assert(gym&&job.phase===2&&place===job.to);shot('arrival'+place);at(marker());assert(page==='receipt'&&pay>=900)
 place=(place+2)%3
}
place=0;dispatch();accept(-1);at(gates[1]);assert(!gym&&trip.original)
let original=trip.original[0];home();assert(stages[2]===original)
console.log('Board, loading, destinations, clear markers, payouts, capture, getaway steps and road cleanup OK')
place=0;dispatch();accept(0);draw();tap(585,50);assert(page==='brief');shot('info');tap(150,475);assert(page==='race')
at(marker());remaining=.001;drive(0,0,0,false);assert(page==='receipt'&&!pay)
dispatch();accept(3);at(marker());time=6;tx=182;ty=155;shot('pursuit')
for(place=0;place<3;place++){
 dispatch();accept(0);tx=78;ty=85;shot('city'+place)}
home();choose(false,true);start();assert(mapId===0&&street===largeMap)
