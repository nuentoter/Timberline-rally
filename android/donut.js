gym=true;st=1;save.north=true
assert(unit()==='MPH'&&displaySpeed(26.8224)===60)
go('touch');draw()
function tap(x,y){cv.onpointerdown({preventDefault(){},pointerId:1,clientX:x,clientY:y})}
tap(770,390);assert(unit()==='KM/H'&&displaySpeed(20)===72&&JSON.parse(localStorage.v).metric)
tap(770,390);assert(unit()==='MPH'&&!JSON.parse(localStorage.v).metric)
let trials=0
for(save.raw of [false,true])for(id=0;id<3;id++)for(let v of [0,5,8])for(let dir of [-1,1]){
 start();speed=v;save.slider=v===5
 fingers.set(1,save.slider?{name:'wheel',level:dir}:{name:dir===1?'right':'left',level:1})
 let late=0,r=0,slip=0,hit=0
 for(let i=0;i<1440;i++){
 touchDrive(1,0,false)
 if(contact>0)hit++
 if(i===719)late=heading
 if(i>=720){r=Math.max(r,Math.hypot(tx-121,ty-138));slip+=Math.atan2(-side*dir,speed)*57.3/720}}
 assert((heading-late)*dir>6.283&&slip>12&&hit===0&&r<19,[save.raw,id,v,dir,r,hit,slip])
 assert(smoke.length&&rubber.length)
 if(!save.raw&&id===2&&v===0&&dir===1){draw();fs.writeFileSync('/tmp/spin.png',cv.toBuffer('image/png'))}
 fingers.clear()
 for(let i=0;i<180;i++)touchDrive(0,0,false)
 assert(powerSlide<.001&&Math.abs(yawRate)<.15,[save.raw,id,v,dir,yawRate])
 trials++
}
console.log(trials,'donut trials and speed unit tests passed')
