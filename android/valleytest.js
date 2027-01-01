function tap(clientX,clientY){cv.onpointerdown({preventDefault(){},clientX,clientY,pointerId:1})}
function shot(name){draw();fs.writeFileSync('/tmp/'+name+'.png',cv.toBuffer('image/png'))}
shot('newmenu');tap(620,127);assert(inValley()&&!job);shot('valley')
tap(75,75);assert(page==='valley');shot('bigmap');tap(728,263);shot('closer');tap(151,260);assert(waypoint&&routeLine.length);tap(820,50);assert(page==='race');shot('routed')
for(const goal of [...valleyGates,...stops[0]])assert(pathTo(tx,ty,goal).length)
for(const [name,t,i,p] of VB.roads)for(const [x,y] of p){roadAt(x,y);assert(roadGap<.001)}
for(let i=0;i<32;i++)tileAt(i,30)
assert(valleyCache.size===16)
for(let a=0;a<2;a++){enterTown(a);roadAt(tx,ty);assert(roadGap<2);assert(dist(gates[a])>20)}
enterTown();newLog();recording=true
for(let j=0;j<250;j++)drive(0,.7,0,0)
fs.writeFileSync('/tmp/valley.txt',reportText(assemble()))
recording=false
console.log('map, click, cache, spawn, exports and centerlines passed',network.size)
save.tilt=true;save.north=false
place=0;dispatch();accept(-1);draw()
assert(nearby.length&&nearby.every(m=>m.edges.length>=3&&m.floors>0))
const view=canvas.toBuffer('image/png');save.north=true;save.tilt=false;draw();assert(canvas.toBuffer('image/png').equals(view))
pause();draw();tap(706,155);assert(page==='setup');draw();tap(700,470);assert(page==='pause');draw();tap(169,149);assert(page==='race')
for(let i=0;i<3;i++){
 county=i!==0;place=i;gym=true;start();tx=72;ty=113;draw()
 assert(nearby.length>0)
}
console.log('Unified camera and raised buildings passed')
