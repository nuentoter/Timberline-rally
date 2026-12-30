for(st=0;st<3;st++)for(let [a,b,kind] of features[st]){
 for(id=0;id<3;id++)for(let v of [10,35]){
 start();count=-1;pos=a-2;speed=v;gear=v>20?4:2;off=.32
 let peakAir=0,maxRut=0,minLoad=1,land=false
 for(let i=0;i<4000&&pos<b+40;i++){
 drive(0,.45,0,false)
 peakAir=Math.max(peakAir,air);maxRut=Math.max(maxRut,Math.abs(rutForce));minLoad=Math.min(minLoad,loadZ)
 if(peakAir&&!air)land=true
 if(kind!=='JUMP'&&pos>a+15)break
 }
 if(kind==='JUMP'){if(id===1)console.log(st,a,v,peakAir,land)
 assert(v===10?!peakAir:peakAir>0&&land&&!air)}
 if(kind==='RUTS')assert(maxRut>.1)
 if(kind==='BUMPS')assert(minLoad<.99)
 assert(Number.isFinite(speed))
 }}
function shot(name){draw();fs.writeFileSync('/tmp/'+name+'.png',cv.toBuffer('image/png'))}
id=1;st=0;go('garage');shot('garage');go('select');shot('select')
save.fps=false
start();count=-1;gear=4;pos=503;speed=31;time=18
let shots=0
while(pos<610){
 drive(0,.8,0,false)
 if(!shots&&pos>=535){shot('jump');shots++}
 if(shots===1&&air>.60){shot('flight');shots++}
}
assert(shots===2&&!air)
pos=946;shot('ruts')
