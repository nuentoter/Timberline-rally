let file
window.Timberline={saveReport(data){file=data}}
function tap(x,y,id=1){cv.onpointerdown({preventDefault(){},clientX:x,clientY:y,pointerId:id,timeStamp:last})}
function shot(s){draw();fs.writeFileSync('/tmp/'+s+'.png',cv.toBuffer('image/png'))}
start();count=-1;frame(100);assert(!logbook)
tap(906,49);tap(610,48);assert(page==='dev');shot('dev')
tap(168,311);assert(recording&&page==='race')
tap(840,415,2);frame(380);tap(256,400)
for(let j=0;j<20;j++)frame(last+16.7)
cv.onpointermove({pointerId:1,clientX:93,clientY:408,timeStamp:last+4})
frame(last+34);tap(390,470,3);shot('flag')
pause();draw();tap(635,49);tap(638,315)
let test=JSON.parse(file.slice(file.indexOf('{')));assert(!recording&&test.summary.flags.length===1&&test.events.some(e=>e[2]==='MOVE'))
assert(test.rows.every(a=>a.length===fields.length&&a.every(Number.isFinite)))
recording=true;gym=true;st=1;start();draw();tap(840,414,2);tap(265,402)
for(let j=0;j<380;j++){advance(last+16.7);frameLog(last)}
tap(391,472,3);pause();exportLog()
fs.writeFileSync('/tmp/drive.txt',file)
console.log(file.length,JSON.parse(file.slice(file.indexOf('{'))).summary)
recording=true;start();count=-1
for(let j=0;j<14500;j++)touchDrive(0,0,0)
let report=assemble()
assert(report.rows.length===14400&&report.rows[0][0]===report.firstTick&&report.rows[14399][0]===report.totalTicks-1)
assert(!report.summary.flags.length)
console.log('Rolling window, opt-in, flags and JSON export passed',JSON.stringify(report).length)
for(let n of [30,120]){
 exportLog(n)
 let decoded=JSON.parse(file.slice(file.indexOf('{')))
 assert(decoded.rows.length===n*120&&decoded.summary.seconds===n&&decoded.rows[0][0]===decoded.firstTick)
 assert(file.includes('yawDegPerSec')&&file.includes('TIMBERLINE REPLAY'))
 console.log(n,'seconds TXT',Buffer.byteLength(file))}
go("dev");shot("saved")
let savedText='',pickerCalls=0
window.Timberline={saveDownloads(s){savedText=s;return true},saveReport(){pickerCalls++}}
exportLog(30);assert(savedText.includes('TIMBERLINE REPLAY')&&tone.includes('Verified')&&pickerCalls===0)
window.Timberline.saveDownloads=()=>false;exportLog(30);assert(pickerCalls===1&&!tone.includes('Verified'))
window.Timberline.saveDownloads=()=>{throw Error('unsupported')};exportLog(30);assert(pickerCalls===2)
console.log('Downloads and picker fallback routing passed')
