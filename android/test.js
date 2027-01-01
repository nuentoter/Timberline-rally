function tap(clientX,clientY,pointerId=1){cv.onpointerdown({preventDefault(){},clientX,clientY,pointerId})}
function snap(n){draw();fs.writeFileSync('/tmp/'+n+'.png',cv.toBuffer('image/png'))}
snap('menu');tap(130,263);tap(480,215);tap(658,475);tap(622,453)
assert(page==='race'&&id===1&&cup)
count=-1;time=7;pos=188;speed=21;gear=3;tap(255,406);tap(877,330,2)
frame(100);frame(200);assert(speed>21&&steer>.8)
snap('race')
tap(907,56);assert(page==='pause');tap(180,146)
for(let i=0;i<3;i++){
 assert(st===i);pos=stages[st].len-.01;speed=21;count=-1;time=130;frame(300+i*100)
 assert(page==='result');tap(525,460);assert(page==='cup');tap(525,460)}
assert(page==='menu'&&JSON.parse(localStorage.v).cup>0)
tap(143,330);tap(759,218);tap(684,465);tap(155,333);tap(676,448)
assert(page==='race'&&st===2&&id===2&&!cup)
save.manual=true;save.tips=true
for(st=0;st<3;st++){start();count=-2;pos=stages[st].turns.find(n=>Math.abs(n[2])===6)[0]+24;speed=8;rpm=3970;snap('hp'+st)}
st=0;pos=410;snap('bridge')
go('setup');snap('setup');go('help');snap('help')
st=0;id=1;start();count=-1
draw();tap(218,220);assert(gear===2)
shiftTime=0;speed=27;shift(1);assert(gear===2)
save.manual=false
start();count=0;pos=140;speed=22;gear=3
for(let j=0;j<240;j++)drive(0,0,0,0)
assert(heading<-.03&&off<-.2,'car should continue straight through bend')
start();count=0;speed=20;gear=3
for(let j=0;j<28;j++)drive(0,0,.65,false)
assert(frontLoad>chassis[id][2]+.06)
console.log('Brake load transfer',frontLoad)
let braking=[]
for(st=0;st<3;st++){
 start();count=0;speed=20;gear=3
 for(let j=0;j<1000&&speed>.1;j++)drive(0,0,1,0)
 braking.push(pos)}
console.log('72 km/h stops',braking)
assert(braking[1]<braking[0]&&braking[0]<braking[2])
st=0;start();count=0;off=7;speed=22;drive(0,0,0,0);assert(hits===1&&damage>0)
recover();assert(speed===0&&penalty===3&&damage>0)
save.raw=true;start();count=0;speed=21;gear=3
for(let i=0;i<60;i++)drive(.57,0,0,1)
assert(Math.abs(rearSlip)>.1||spinCount>0)
console.log('Touch input, shifts, braking, steering, damage, handbrake, championship, time trial and storage passed')
save.manual=false;save.raw=false;st=0;id=1;start();count=-1;speed=18;gear=3;draw()
let ts=last
function press(x,y,t,i){cv.onpointerdown({preventDefault(){},pointerId:i,clientX:x,clientY:y,timeStamp:t+ts})}
press(875,501,1,2);press(255,434,3,1)
cv.onpointerup({pointerId:1,timeStamp:ts+36})
assert(steer>0&&input('gas')===1)
frame(ts+65);assert(yawRate>0)
press(95,401,69,1)
cv.onpointermove({pointerId:1,clientX:223,clientY:460,timeStamp:ts+142})
assert(steer<0)
frame(ts+208);assert(steer>0)
tap(890,43);tap(460,39);assert(page==='touch');snap('controls')
tap(498,390);tap(765,308);tap(426,479);tap(150,137)
assert(page==='race'&&save.analog&&save.response===2)
tap(161,407);cv.onpointermove({pointerId:1,clientX:241,clientY:407});tap(906,465,2)
assert(input('wheel')>.55&&input('gas')<.35)
console.log('Between-frame tap, direction reversal, full pedal, analog pedal and settings passed')
home();save.raw=false;save.manual=false;save.analog=false;save.slider=false
draw();tap(430,488);assert(gym&&page==='garage')
tap(123,212);tap(555,464);assert(page==='race'&&gym)
snap('town');assert(street===largeMap)
tap(750,54);assert(reverse);for(let i=0;i<180;i++)drive(0,1,0,false)
assert(ty>140);tap(750,54);assert(reverse&&changing)
tap(908,32);tap(177,345);assert(ty===138&&!reverse)
for(let k=0;k<3;k++){
 id=k;start();tx=130;for(let i=0;i<1000;i++)drive(0,1,0,false)
 assert(ty>=120&&ty<=121&&gym&&page==='race')
 start();for(let i=0;i<2400;i++)drive(1,.68,0,false)
 console.log('circles',k,tx,ty,heading);assert(heading>Math.PI*2)
}
tx=79;ty=94;camYaw=heading=.42;snap('town2')
tap(915,44);tap(182,456);assert(page==='menu'&&!gym)
choose(false,true);start();save.north=true;draw()
tx=cones[0].x;ty=cones[0].y;drive(0,0,0,0);assert(cones[0].down)
start();assert(!cones[0].down)
tx=254;ty=100;heading=Math.PI/2;speed=25
for(let i=0;i<40;i++)drive(0,1,0,0)
assert(tx<=254.701)
console.log('Town bounds, reverse, respawn, buildings, cones and free rotation passed')

let baked=JSON.stringify([obstacles,cones.map(({x,y})=>[x,y])])
obstacles=[];cones=[];paintTown()
assert.strictEqual(JSON.stringify([obstacles,cones.map(({x,y})=>[x,y])]),baked)
save.low=true;page='race';renderScale=.7;previousPaint=frames=slowWindows=goodWindows=0
let clock=100;pacing(clock)
for(let i=0;i<65;i++)pacing(clock+=34)
resolution();assert(cv.width===528&&cv.height===297)
for(let i=0;i<700;i++)pacing(clock+=1000/60)
resolution();assert(cv.width===672&&cv.height===378)
save.low=false;for(let i=0;i<70;i++)pacing(clock+=34)
resolution();assert(cv.width===960)
console.log('Town map collision parity and frame-pacing tests passed')
assert(save.fps===true)
for(const town of [false,true]){
 gym=town;start();count=-1
 for(let i=0;i<=60;i++)pacing(100+1000*i/60)
 assert.strictEqual(fps,60)
 snap(town?'fpsTown':'fpsRace')
 for(let i=1;i<=30;i++)pacing(1100+1000*i/30)
 assert.strictEqual(fps,30)
 tap(907,56);snap('fpsPause');tap(700,440);assert(!save.fps)
 tap(700,440);assert(save.fps)
}
console.log('Live FPS samples and settings passed')
save.slider=save.raw=save.manual=save.auto=save.analog=false
save.response=1;gym=false;st=0;id=1;start();count=-1;speed=16;gear=3;draw()
function move(pointerId,clientX,clientY){cv.onpointermove({pointerId,clientX,clientY})}
tap(132,428,1);tap(798,500,2)
assert(held('left')&&held('gas'))
move(1,140,433);assert(held('left'))
move(1,193,430);assert(input('wheel')>0)
move(2,790,430);assert(held('gas'))
move(2,700,430);assert(held('brake')&&held('gas'))
move(2,700,375);assert(held('brake'))
move(2,700,360);assert(!held('hand'))
move(2,226,429);assert(!held('hand')&&input('wheel')>0)
tap(98,405,3)
for(let i=0;i<10;i++)touchDrive(1,1,false)
assert(steer<0&&throttle===1&&pedal===1)
cv.onpointercancel({pointerId:3})
for(let i=0;i<10;i++)touchDrive(1,0,false)
assert(steer>0&&throttle===1)
cv.onlostpointercapture({pointerId:1});assert(!held('wheel'))
save.slider=save.analog=true;draw();tap(165,399);tap(906,510,2)
assert(input('wheel')===0&&input('gas')===0)
move(2,906,320);assert(input('gas')===1)
for(let m=0;m<3;m++){
 save.response=m;move(1,285,414)
 for(let i=0;i<12;i++)touchDrive(1,0,false)
 assert(steer===1)
}
pause();assert(fingers.size===0)
console.log('Control edges, thumb overlap, slider, pedal priority and cancellation passed')
start();draw();tap(750,441,2);move(2,750,367)
assert(!input('brake')&&held('hand'))
save.slider=save.analog=false
for(st=0;st<3;st++)for(id=0;id<3;id++)for(let v of [5,10,17,28]){
 start();count=-1;speed=v;gear=v<10?1:v<15?2:v<22?3:4
 fingers.set(1,{name:'left',level:1})
 for(let i=0;i<14;i++)touchDrive(1,0,false)
 fingers.clear()
 for(let i=0;i<90;i++)touchDrive(1,0,false)
 assert(Math.abs(yawRate)<.08&&hits===0&&spinCount===0,[st,id,v,yawRate,hits])
}
console.log('36 steering release sweeps passed')
for(gym of [false,true]){
 save.auto=false;save.manual=false;save.response=1;save.analog=false
 id=1;st=1;start();count=-1;speed=13;gear=2;draw()
 tap(71,403,1);tap(844,400,2)
 assert(held('left')&&input('gas')===1)
 for(let j=0;j<20;j++)touchDrive(input('gas'),0,false)
 assert(steer<-.99&&throttle===1)
 move(1,161,410);move(2,909,408)
 assert(input('wheel')===0&&input('gas')===.5)
 move(1,294,407);move(2,906,302)
 assert(input('wheel')===1&&input('gas')===1)
 move(1,43,455);move(2,900,510)
 assert(input('wheel')<-.98&&!input('gas'))
 cv.onpointerup({pointerId:1});cv.onpointerup({pointerId:2})
 tap(222,458,1);tap(904,365,2)
 assert(input('wheel')>.46&&input('wheel')<.52&&Math.abs(input('gas')-.75)<.01)
 cv.onpointercancel({pointerId:2});assert(input('gas')===0)
 move(1,161,420);assert(input('wheel')===0)
 cv.onpointerup({pointerId:1})
 tap(846,410,2);move(2,845,450)
 assert(Math.abs(input('gas')-.25)<.01)
 pause();assert(!fingers.size)
}
console.log('Combined steering gestures and throttle gauge passed')
gym=false;st=0;id=1;save.tips=false;save.fps=false;save.low=false;start();count=-1;gear=4;pos=512;speed=30;time=19;draw()
tap(174,458,1);tap(906,376,2)
for(let j=0;j<24;j++)touchDrive(input('gas'),0,false)
snap('gestures')
