const rawText=fs.readFileSync(process.argv[3],'utf8'),report=JSON.parse(rawText.slice(rawText.indexOf('{')))
const rows=report.rows
place=0;dispatch();id=1;accept(-1)
const startTick=1296
if(rows.length<=1933||report.version!=="3.1.2")throw Error("Requires the 23.09 second 3.1.2 Lynx capture")
{
 const r=rows[startTick],q=rows[startTick-1];tx=r[7];ty=r[8];heading=r[9];speed=q[13];side=q[14];yawRate=q[15];gear=q[16];steer=q[20];throttle=q[25];ax=q[31];rollG=q[32];pitch=q[67];roll=q[68];heave=q[69];tireY[0]=tireY[1]=q[36]*.5;tireY[2]=tireY[3]=q[37]*.5
}
tread.set(rows[startTick-1].slice(71,75));primed=true
let left=0,right=0,slipMax=0
for(let i=startTick;i<=1933;i++){
 const r=rows[i]
 drive(r[19],r[22],r[23],r[24])
 left=Math.min(left,yawRate*57.296);right=Math.max(right,yawRate*57.296)
 slipMax=Math.max(slipMax,Math.abs(Math.atan2(side,speed)*57.296))
 if(i%36===0)console.log(i/120,...[speed,side,yawRate*57.3,gear,hits].map(n=>n.toFixed(1)))
}
console.log({left,right,slipMax,hits})
if(process.argv.includes("--verify"))assert(right<12&&slipMax<60&&left< -50&&!hits)
