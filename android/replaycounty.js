const rawText=fs.readFileSync(process.argv[3],'utf8'),report=JSON.parse(rawText.slice(rawText.indexOf('{')))
const rows=report.rows
place=0;dispatch();id=1;accept(-1)
let angles=[],lockTicks=0,total=0
let startTick=Number(process.argv[4]||0)
if(startTick){
 const r=rows[startTick],q=rows[startTick-1];tx=r[7];ty=r[8];heading=r[9];speed=q[13];side=q[14];yawRate=q[15];gear=q[16];steer=q[20];throttle=q[25];ax=q[31];rollG=q[32];pitch=q[67];roll=q[68];heave=q[69];tireY[0]=tireY[1]=q[36]*.5;tireY[2]=tireY[3]=q[37]*.5
}
for(let i=startTick;i<rows.length;i++){
 const r=rows[i]
 let axis=r[18]
 if(!axis&&powerSlide<.12&&!r[24]&&speed>4){
 const b=Math.atan2(side,speed)
 axis=clamp(-yawRate*.85-clamp(b,-.095,.095)*1.18+1.6*(b-clamp(b,-.095,.095)),-.29,.29)}
 drive(axis,r[22],r[23],r[24])
 if(i%120===0&&i>=19*120)console.log(i/120,...[speed,side,yawRate*57.3,(Math.hypot(side,speed)>1?Math.atan2(side,speed)*57.3:0),hits,tx,ty].map(x=>x.toFixed(1)))
 if(i>22*120&&i<26*120&&Math.hypot(side,speed)>5)angles.push((Math.hypot(side,speed)>1?Math.atan2(side,speed)*57.3:0))
 if(r[24]&&typeof tread!=='undefined'){total++;if(!tread[2]&&!tread[3])lockTicks++}
}
console.log('range',Math.min(...angles),Math.max(...angles),'locked',lockTicks,total)
