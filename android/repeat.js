// Evaluate pre-assist steering and pedal traces from a 3.x capture.
const rawFile=fs.readFileSync(process.argv[3]||'../upload/Timberline-Handling.txt','utf8')
const traceData=JSON.parse(rawFile.slice(rawFile.indexOf('{')))
let rec=traceData.rows.map(r=>Object.fromEntries(traceData.fields.map((f,j)=>[f,r[j]])))
for(let [begin,end] of (traceData.version==='3.0.4'?[[15,17],[21,24.125],[0,rec.length/120]]:[[9,12.5],[18,21.5],[22,26.4],[0,26.4]])){
 if(end*120>rec.length)continue;let first=rec[120*begin],pr=rec[120*begin-1]||first
 id=first.car;st=first.stage;start();count=first.countdown;pos=first.pos;heading=first.heading;off=first.offset
 speed=pr.speed;side=pr.lateralSpeed;yawRate=pr.yawRate;gear=pr.gear;ax=pr.pitchAccel;rollG=pr.rollG;damage=pr.damage;throttle=pr.throttle;steer=pr.rack;shiftTime=pr.shiftTime
 let out=[],peakBeta=0,maxOff=0,slip=0,errors=[],lo=99,hi=-99
 for(let k=begin*120;k<end*120;k++){
 let q=rec[k],a=q.request
 if(!a&&speed>4){
 let beta=Math.atan2(side,speed)
 a=clamp(-yawRate*.85-clamp(beta,-.095,.095)*(id===2?-.22:1.18)+1.6*(beta-clamp(beta,-.095,.095)),-.29,.29)}
 drive(a,q.gas,q.brake,q.hand)
 if(k%60===0&&begin>0)out.push(Math.round(yawRate*57.296))
 if(k>=2280&&k<=2556){lo=Math.min(lo,yawRate*57.296);hi=Math.max(hi,yawRate*57.296)}
 peakBeta=Math.max(peakBeta,Math.abs(Math.atan2(side,Math.max(speed,.1)))*57.296);maxOff=Math.max(maxOff,Math.abs(off));slip=Math.max(slip,Math.abs(rearSlip)*57.296)
 errors.push(Math.abs(yawRate-road(pos)*speed)*57.296)
 }
 console.log(begin,out.join(','),'spins',spinCount,'peak sideslip',peakBeta.toFixed(2),'hits',hits,'peakOffset,finalOffset,slip,yawErr,lo,hi,mph,dist',...[maxOff,off,slip,errors.reduce((a,b)=>a+b)/errors.length,lo,hi,speed*2.237,pos].map(v=>v.toFixed(2)))
}
