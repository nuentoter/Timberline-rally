'use strict'
const cv=document.querySelector('canvas'),g=cv.getContext('2d',{alpha:false}),atlas=new Image()
atlas.src='models.png'
const ink='#0c111c',white='#f7fafb',gold='#dbff4a',red='#ff644e',teal='#5fe3d6',gray='#afbdcb',slate='#202c3d',glass='#0c1422e6'
const cars=[['FINCH 16','FWD',47,8.7,1.02,1.12],['LYNX RS','AWD',51,8,1.09,1],['MOOSE V8','RWD',57,9.4,.94,.92]]
const stages=[
['CEDAR RUN','GRAVEL',4.85,1,207,null,'899c52 bac56a c88c51 de9b5e fbc578'],
['COPPER PASS','TARMAC',4.6,1.16,231,null,'b55a38 ffab34 e48c3d 464154 ffdfb3'],
['FROST LAKE','SNOW',4.75,.82,322,null,'e4eff2 b7d6e6 86aec8 a3c3d4 faffff']]
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
function hash(x){x=Math.imul(x^x>>>16,0x7feb352d);x=Math.imul(x^x>>>15,0x846ca68b);return (x^x>>>16)>>>0}
// Each note specifies the approach straight, signed severity, arc length and
// optional exit severity. Radius transitions use a smooth entry and exit.
const plans=[
 [[140,2,145],[28,-3,92],[14,3,84],[185,-2,170],[70,4,88,5],[33,-2,98],[225,1,177],[30,3,124],[0,-3,110],[21,4,82],[152,-6,72],[52,2,130],[122,-4,108,2],[9,2,104],[210,-1,192],[40,4,96],[12,-4,82],[72,3,140],[117,-2,165],[32,3,100,5],[63,-3,134]],
 [[178,-2,180],[35,3,112,4],[16,-4,102],[150,6,73],[56,-5,86],[41,4,106],[8,2,118],[220,-3,130],[12,3,110],[19,-4,95,5],[103,6,71],[95,-6,74],[115,2,193],[22,-2,155],[15,4,93],[28,-3,113],[100,5,95],[31,-5,87],[144,1,211],[64,-4,116,2],[11,3,96],[0,-3,95],[138,4,98],[46,-2,160]],
 [[115,2,165],[44,-3,143],[18,3,105],[130,-4,90],[70,5,93,3],[42,-2,155],[213,1,260],[65,-2,150],[5,3,130],[22,-4,101],[43,4,109],[180,-6,71],[65,2,135],[42,-3,119],[60,4,112,2],[106,-1,257],[166,2,172],[35,-3,128],[24,3,110],[7,-3,124,5],[73,4,105],[160,-2,157],[4,2,188],[67,-4,98],[129,2,181]]]
const radius=[Infinity,620,260,121,66,37,19]
const sections=[
 [[425,510,'BRIDGE',3.65,.96],[930,1085,'MUD',4.35,.72],[1590,1780,'CUT',3.9,.94],[2470,2600,'MUD',4.2,.76],[3180,3280,'BRIDGE',3.55,.96]],
 [[380,660,'WET',4.85,.76],[986,1150,'CUT',3.9,.94],[1750,1880,'WET',4.4,.72],[2540,2630,'BRIDGE',3.8,.94],[3450,3650,'WET',4.65,.75],[4160,4250,'CUT',3.95,.97]],
 [[345,425,'ICE',4.2,.69],[1040,1170,'CUT',3.8,.97],[1790,1990,'ICE',4.65,.66],[2650,2720,'BRIDGE',3.7,.91],[3330,3520,'ICE',4.45,.68],[4260,4380,'CUT',3.9,.94]]]
const hills=[
 [[0,0],[480,16],[880,-3],[1510,32],[1810,5],[2260,19],[2900,-9],[3420,18],[4120,4]],
 [[0,0],[750,43],[1240,89],[1620,70],[2310,134],[2730,119],[3160,145],[3910,72],[4850,22]],
 [[0,12],[380,-1],[1060,30],[1630,0],[2040,0],[2660,45],[3280,2],[3610,0],[4050,24],[5000,4]]]
const smooth=x=>x*x*(3-2*x)
for(const [i,r] of stages.entries()){
 let p=0;r.curve=new Float64Array(10000);r.turns=[];r.colors=r[6].split(' ').map(x=>'#'+x)
 for(let [gap,k,d,end] of plans[i]){
 p+=gap;let n=Math.abs(k),e=end||n,blend=Math.min(28,Math.floor(d*.25))
 r.turns.push([p,p+d,k,e])
 for(let j=0;j<d;j++){
 let t=smooth(clamp((j/d-.22)/.54,0,1))
 r.curve[p+j]=Math.sign(k)*((1-t)/radius[n]+t/radius[e])*smooth(Math.min(1,j/blend,(d-j)/blend))}
 p+=d}
 r.len=p+148;r.width=[];r.grip=[];r.zone=[];r.height=[];r.grade=[];r.climb=0
 let h=hills[i],k=1
 for(let j=0;j<=r.len+180;j++){
 while(k<h.length-1&&j>h[k][0])k++
 let [x,y]=h[k-1],[xx,yy]=h[k],t=clamp((j-x)/(xx-x),0,1)
 r.height[j]=y+(yy-y)*smooth(t);r.grade[j]=6*t*(1-t)*(yy-y)/(xx-x)
 r.climb+=Math.max(0,r.grade[j])
 let w=r[2]+.35*Math.sin(j*.013)+.21*Math.sin(j*.031)
 r.grip[j]=1;r.zone[j]=''
 for(let [a,b,name,width,grip] of sections[i]){
 let f=smooth(clamp(Math.min(j-a+35,b-j+35)/35,0,1))
 w+=(width-w)*f
 if(j>=a&&j<=b){r.grip[j]=grip;r.zone[j]=name}}
 r.width[j]=w}
}
// Distances in metres, height over the local grade. A crest only launches
// the car when its required downward acceleration exceeds gravity.
const features=[
 [[190,248,'BUMPS',.068],[552,586,'JUMP',1.12],[948,1070,'RUTS'],[1200,1236,'JUMP',1.26],[1960,2020,'BUMPS',.085],[2480,2592,'RUTS'],[2730,2766,'JUMP',1.18],[3620,3700,'RUTS']],
 [[230,286,'BUMPS',.042],[681,727,'BUMPS',.05],[1320,1358,'JUMP',.98],[2560,2610,'BUMPS',.048],[3272,3308,'JUMP',.85],[4000,4060,'BUMPS',.06]],
 [[198,300,'RUTS'],[625,680,'BUMPS',.086],[1230,1266,'JUMP',1.18],[1570,1690,'RUTS'],[2310,2348,'JUMP',1.08],[2940,3000,'BUMPS',.08],[3695,3800,'RUTS'],[4410,4470,'BUMPS',.076],[5060,5096,'JUMP',1.08]]
]
for(const [i,r] of stages.entries()){
 r.feature=[];r.rise=new Float32Array(r.len+200)
 for(let event of features[i]){
 let [a,b,kind,h]=event
 for(let m=a;m<=b;m++){
 r.feature[m]=event
 if(h){
 let t=(m-a)/(b-a),waves=kind==='JUMP'?1:5
 r.rise[m]=h*Math.sin(Math.PI*t*waves)**2
 r.height[m]+=r.rise[m]
 }}}
}
let air=0,vz=0,compression=0,loadZ=1,rutForce=0,slopeZ=0
function ground(r,m,dt){
 loadZ=1;rutForce=slopeZ=0
 compression*=1-dt*10
 if(gym)return
 let event=r.feature[m]
 if(!event&&!air){vz=0;return}
 let z=r.rise,t=pos-m,h=z[m]+t*(z[m+1]-z[m])
 if(event&&event[2]==='RUTS'){
 let depth=smooth(clamp(Math.min(pos-event[0],event[1]-pos)/5,0,1))
 let offset=off-.28*Math.sin(pos*.18)
 rutForce=-1.25*depth*Math.sin(offset*3.9)*Math.exp(-offset*offset*.7)*clamp(speed/9,0,1)
 loadZ=1-depth*(.075+.045*Math.cos(pos*2.7))
 compression=.18*depth*Math.sin(pos*1.4);return}
 let slope=(z[m+1]-z[m-1])*.5,curve=z[m+1]-2*z[m]+z[m-1]
 let support=1+curve*speed*speed/9.81
 if(air>0||event&&event[2]==='JUMP'&&support<0){
 if(!air)vz=slope*speed
 let p=pos+speed*dt,j=Math.floor(p)
 let gap=air+h+vz*dt-4.905*dt*dt-z[j]-(p-j)*(z[j+1]-z[j])
 vz-=9.81*dt
 if(gap>0){air=gap;loadZ=0;return}
 compression=clamp((slope*speed-vz)*.22,0,1)
 air=vz=0
 }
 slopeZ=slope
 if(event&&event[2]==='BUMPS'){
 loadZ=clamp(1+.24*(support-1),.58,1.24)
 compression=clamp((support-1)*.18,-.35,.35)
 }else loadZ=clamp(support+compression*.65,.16,1.45)
}
function call(k){return (k<0?'L ':'R ')+(Math.abs(k)===6?'HP':6-Math.abs(k))}

let page='menu',id=0,st=0,cup=false,pos=0,speed=0,off=0,side=0,steer=0,drift=0,penalty=0,time=0,count=3,sector=0,hits=0,flash=0,msg='',slide=false,trails=[],scores=[],pb=false,save={},storage=true
try{save=JSON.parse(localStorage.getItem('timberlineSim1')||'{}')}catch(e){storage=false}
function persist(){try{localStorage.setItem('timberlineSim1',JSON.stringify(save))}catch(e){storage=false}}
// Use the lighter racing canvas on the first launch after updating.
function unit(){return save.metric?'KM/H':'MPH'}
function displaySpeed(ms){return Math.round(ms*(save.metric?3.6:2.236936292))}
if(save.fps===undefined)save.fps=true
if(!save.performanceVersion){save.low=true;save.performanceVersion=1;persist()}
// A window of actual presentation intervals drives light-mode fallback.
// Ignore loading and pause intervals. Separate thresholds prevent oscillation.
let renderScale=.7,previousPaint=0,p95=0,goodWindows=0,slowWindows=0
const intervals=new Float32Array(180)
function pacing(t){
 if(previousPaint===0){epoch=previousPaint=t;frames=0;return}
 const delta=t-previousPaint
 if(delta<=0)return
 previousPaint=t
 if(frames<intervals.length)intervals[frames++]=delta
 if(t-epoch<1000&&frames<intervals.length)return
 fps=Math.round(frames*1000/(t-epoch))
 let sorted=intervals.subarray(0,frames).sort()
 p95=Math.round(sorted[Math.ceil(frames*.95)-1])
 if(save.low){
  slowWindows=fps<51||p95>=34?slowWindows+1:0
  goodWindows=fps>=58&&p95<=20?goodWindows+1:0
  if(slowWindows>=2&&renderScale>.55){renderScale=.55;slowWindows=goodWindows=0}
  if(goodWindows>=10&&renderScale<.7){renderScale=.7;slowWindows=goodWindows=0}
 }
 epoch=t;frames=0
}
function resolution(){
 let scale=page==='race'&&save.low?renderScale:1
 if(cv.width!==Math.round(960*scale)){
 cv.width=Math.round(960*scale);cv.height=Math.round(540*scale)
 g.setTransform(scale,0,0,scale,0,0);g.imageSmoothingQuality="low"}}
const fmt=x=>{if(!x)return '--:--.--';let n=Math.round(x*100),pad=v=>('0'+v).slice(-2);return pad(Math.floor(n/6000))+':'+pad(Math.floor(n/100)%60)+'.'+pad(n%100)}
const road=p=>{let a=stages[st].curve,i=Math.floor(p);return a[i]+(a[i+1]-a[i])*(p-i)}
let audio,vol,engine,tireGain,tireFilter,exhaust,exhaustLevel
function tireAudio(){
 const buffer=audio.createBuffer(1,audio.sampleRate,audio.sampleRate)
 let data=buffer.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 let src=audio.createBufferSource();src.buffer=buffer;src.loop=true
 tireFilter=audio.createBiquadFilter();tireFilter.type='bandpass';tireFilter.Q.value=3
 tireGain=audio.createGain();tireGain.gain.value=0
 src.connect(tireFilter);tireFilter.connect(tireGain);tireGain.connect(vol);src.start()
}
function sound(){
 if(save.mute)return
 try{if(!audio){audio=new AudioContext();engine=audio.createOscillator();engine.type='triangle';vol=audio.createGain();vol.gain.value=0;engine.connect(vol);vol.connect(audio.destination);engine.start();exhaust=audio.createOscillator();exhaustLevel=audio.createGain();exhaustLevel.gain.value=.33;exhaust.connect(exhaustLevel);exhaustLevel.connect(vol);exhaust.start();tireAudio()}
 if(audio.state==='suspended')audio.resume()}catch(e){}}
function beep(f){
 if(!audio||save.mute)return
 let a=audio.createOscillator(),b=audio.createGain();a.frequency.value=f;a.connect(b);b.connect(audio.destination);b.gain.value=.12;b.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.17);a.start();a.stop(audio.currentTime+.2)}
const fingers=new Map()
function held(n){return input(n)!==0}
function input(n){
 let level=0
 for(let v of fingers.values())if(v.name===n)level=n==='wheel'?v.level:Math.max(level,v.level)
 return level}
// In-memory flight recorder. Sample after integration, log raw touch changes
// at their event timestamps. No pointer capture outside the driving page.
const fields='tick car stage town county reversedRoad reverse x y heading camera pos offset speed lateralSpeed yawRate gear rpm request axis rack wheelAngle gas brake hand throttle pedal ebrake frontSlip rearSlip frontLoad pitchAccel rollG grip frontFx rearFx frontFy rearFy yawAccel longAccel lateralAccel powerSlide wheelExcess slipPower air loadZ rutForce grade curvature width damage impacts spins countdown lockout shiftTime heldFor flags canvasWidth frameMs simTime angleDemand contact loadFL_N loadFR_N loadRL_N loadRR_N pitchRad rollRad heaveM sideslipRad'.split(' ')
const LIMIT=14400
let recording=false,recBack='menu',tone='',logbook=null,lastFlag=-999,clearAsk=false
function newLog(){
 logbook={n:0,ptr:0,events:[],frames:[],fc:0,ring:new Float64Array(fields.length*LIMIT),origin:performance.now(),lastFrame:0,delta:0}
 lastFlag=-999;tone='';clearAsk=false
}
function trace(kind,e,p){
 if(!recording)return
 const l=logbook,v=e&&fingers.get(e.pointerId)
 l.events[l.ptr++%48000]=[l.n,Math.round(performance.now()-l.origin),kind,e?.pointerId??null,
 p?Math.round(p.x):null,p?Math.round(p.y):null,v?.name||'',v?.level??0,
 Number.isFinite(e?.timeStamp)?Math.round(e.timeStamp-l.origin):null]
}
function frameLog(t){
 const l=logbook
 l.delta=l.lastFrame?Math.round((t-l.lastFrame)*10)/10:0
 l.lastFrame=t
 l.frames[l.fc++%30000]=[l.n,Math.round(t-l.origin),l.delta]
}
let requestAxis=0
function sample(axis,gas,brake,hand,angle=0,mu=0,fx=0,rx=0,fy=0,ry=0,yaw=0,long=0,lat=0){
 const l=logbook,k=l.n++,i=k%LIMIT*fields.length
 const flags=(save.raw?1:0)|(save.manual?2:0)|(save.auto?4:0)|(save.analog?8:0)|(save.north?16:0)|(save.low?32:0)|((save.response??1)<<6)|(save.metric?256:0)
 let m=Math.floor(pos),r=stages[st]
 l.ring.set([k,id,st,gym?placeForTrace():-1,+county,+(!!trip?.d),+(gym&&reverse),tx,ty,heading,camYaw,pos,off,speed,side,yawRate,gear,rpm,requestAxis,axis,steer,angle,+gas,+brake,+hand,throttle,pedal,drift,frontSlip,rearSlip,frontLoad,ax,rollG,mu,fx,rx,fy,ry,yaw,long,lat,powerSlide,wheelExcess,slipPower,air,loadZ,rutForce,gym?0:r.grade[m],gym?0:r.curve[m],gym?0:r.width[m],damage,hits,spinCount,count,lockout,shiftTime,heldFor,flags,cv.width,l.delta,time,steer*steerLimit(speed)*(gym?1.15:1),contact,...loads,pitch,roll,heave,Math.atan2(side,Math.max(speed,.1))],i)
}
function placeForTrace(){return county?place:0}
function isSliding(row){return row[44]===0&&(row[41]>.3||(row[13]>4&&Math.abs(row[70])>.116))}
function assemble(){
 let l=logbook,first=Math.max(0,l.n-LIMIT),rows=[],peak=0,sliding=0,opposed=0
 const recent=(a,n)=>a.slice(n%a.length).concat(a.slice(0,n%a.length)).filter(v=>v[0]>=first)
 let events=recent(l.events,l.ptr),frames=recent(l.frames,l.fc)
 for(let k=first;k<l.n;k++){
 let start=k%LIMIT*fields.length
 let row=Array.from(l.ring.subarray(start,start+fields.length),v=>Math.round(v*100000)/100000)
 rows.push(row);peak=Math.max(peak,row[13])
 if(isSliding(row))sliding++
 if(row[18]*row[15]<-.08)opposed++}
 let timings=frames.map(f=>f[2]).filter(x=>x>0).sort((a,b)=>a-b)
 return {format:'Timberline handling 1',version:'3.0.5',hz:120,firstTick:first,totalTicks:l.n,
 chassisSI:chassis.map(([mass,wheelbase,frontFraction,cgHeight],j)=>({mass,wheelbase,frontFraction,cgHeight,track:suspension[j][0]})),created:new Date().toISOString(),cars:cars.map(c=>c[0]),stages:stages.map(r=>r[0]),towns,
 viewport:[window.innerWidth,window.innerHeight,window.devicePixelRatio],
 summary:{seconds:rows.length/120,peakForwardMps:peak,slideSeconds:sliding/120,opposedInputYawSeconds:opposed/120,frameP95ms:timings[Math.floor(.95*timings.length)]||0,framesOver34ms:timings.filter(x=>x>34).length,flags:events.filter(e=>e[2]==='FLAG').map(e=>e[0])},
 units:'SI, radians, right positive. Request before stability, axis after assist, rack normalized. Forces per kg before slide blending. Town -1 means stage. Touch XY in 960x540.',
 flagBits:'1 raw, 2 manual, 4 auto gas, 8 analog brake, 16 north, 32 light, bits 6-7 response, 256 metric',
 eventColumns:'tick receivedMs type pointer x y control level eventMs',events,frameColumns:'tick rafMs intervalMs',frames,fields,rows}
}
function recentReport(seconds){
 let report=assemble(),first=Math.max(report.firstTick,report.totalTicks-seconds*120)
 report.firstTick=first
 report.rows=report.rows.slice(-seconds*120)
 report.events=report.events.filter(e=>e[0]>=first)
 report.frames=report.frames.filter(f=>f[0]>=first)
 let timing=report.frames.map(f=>f[2]).filter(t=>t>0).sort((a,b)=>a-b)
 let r=report.rows
 report.summary={seconds:r.length/120,peakForwardMps:Math.max(...r.map(a=>a[13])),
 slideSeconds:r.filter(isSliding).length/120,opposedInputYawSeconds:r.filter(a=>a[18]*a[15]<-.08).length/120,
 frameP95ms:timing[Math.floor(.95*timing.length)]||0,framesOver34ms:timing.filter(t=>t>34).length,
 flags:report.summary.flags.filter(t=>t>=first)}
 return report
}
function steeringText(r){
 let lines=['Timberline '+r.version+' | last '+r.summary.seconds.toFixed(2)+' s | 120 Hz source, 5 Hz overview',
 'Car 0 Finch 1 Lynx 2 Moose. Positive = right. Input and rack in %, angles in degrees.',
 'seconds car mph request assisted rack wheel yawDegPerSec frontSlip rearSlip gas% brake% frameMs']
 for(let j=0;j<r.rows.length;j+=24){
 let v=r.rows[j]
 lines.push([(j/120).toFixed(1),v[1],Math.round(Math.hypot(v[13],v[14])*2.23694),...[18,19,20].map(i=>Math.round(v[i]*100)),...[21,15,28,29].map(i=>Math.round(v[i]*57.296)),Math.round(v[25]*100),Math.round(v[26]*100),v[59]].join(' '))}
 lines.push('Flags in seconds: '+r.summary.flags.map(t=>((t-r.firstTick)/120).toFixed(2)).join(', '))
 return lines.join('\n')
}
function reportText(r){
 if(!r.rows.length)throw Error('Empty')
 return steeringText(r)+'\n--- TIMBERLINE REPLAY ---\n'+JSON.stringify(r,null,0).replace(/\],\[/g,'],\n[')
}
function copySummary(){
 if(!logbook?.n){tone='Drive first to collect samples.';return}
 recording=false
 let field=document.createElement('textarea')
 field.value=steeringText(recentReport(30));field.readOnly=true
 field.style.cssText='position:fixed;inset:4% 4% 22%;width:92%;height:74%;background:white;color:black;user-select:text;-webkit-user-select:text;touch-action:auto;font:13px monospace;z-index:20'
 let close=document.createElement('button')
 close.style.cssText='position:fixed;left:5%;bottom:3%;width:90%;height:16%;background:#dbff4a;color:black;font:bold 16px sans-serif;z-index:21'
 close.textContent='Select and copy the text above  /  Close'
 close.onclick=()=>{field.remove();close.remove()}
 document.body.append(field,close);field.focus();field.select()
 try{if(document.execCommand('copy'))close.textContent='Copied. Paste in chat  /  Close'}catch{}
}
function exportLog(seconds=30){
 recording=false;clearAsk=false
 try{
 const file=reportText(recentReport(seconds))
 const size=new TextEncoder().encode(file).length
 if(window.Timberline)window.Timberline.saveReport(file)
 else{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([file],{type:'text/plain'}));a.download='Timberline-Handling.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
 tone='Prepared '+size.toLocaleString()+' bytes. Wait for Android verification.'}
 catch(e){tone='No export. Try Copy Summary.'}
}
function openDev(){recBack=page;clearAsk=false;go('dev')}
function devMenu(){
 header('HANDLING RECORDER',()=>go(recBack))
 let n=logbook?.n||0
 txt(recording?'RECORDING ENABLED':n?'CAPTURE PAUSED':'RECORDER OFF',40,132,26,recording?red:teal)
 txt((Math.min(n,LIMIT)/120).toFixed(1)+' / 120 S',917,132,26,white,'right')
 box(40,160,877,5,slate);box(40,160,877*Math.min(1,n/LIMIT),5,gold)
 txt('Records controls, car physics and frame timing while driving. No video or mic.',40,203,23,white)
 txt('Tap FLAG after a bad turn. The last two minutes stay in memory until you quit.',40,240,23,gray)
 button(40,278,422,81,recording?'STOP RECORDING':n?'CONTINUE RECORDING':'START RECORDING',()=>{
 if(!logbook)newLog();recording=!recording;tone='';trace('START');if(recording)go(recBack==='pause'?'race':recBack)},recording?slate:gold)
 button(482,278,211,81,'SAVE 30 S',()=>exportLog(),n?teal:slate,24)
 button(704,278,213,81,'SAVE ALL',()=>exportLog(120),n?teal:slate,24)
 txt(tone||'Save as TXT to Downloads or copy the last 30 seconds.',40,392,22,gray)
 button(40,432,251,74,clearAsk?'DELETE?':'CLEAR',()=>{if(!clearAsk){clearAsk=true;return}recording=false;logbook=null;clearAsk=false;tone='Cleared.'},clearAsk?red:slate)
 button(304,432,349,74,'COPY SUMMARY',copySummary,gold,24)
 button(666,432,251,74,'BACK',()=>go(recBack),slate)
}

function go(n){if(recording){trace('PAGE '+n);logbook.lastFrame=0}if(n==='race')fps=null;previousPaint=frames=slowWindows=goodWindows=0;heldFor=lastDir=0;acc=0;page=n;fingers.clear();if(vol)vol.gain.value=lastVolume=0;dirty=true}
function start(){renderScale=.7;if(gym){townStart(true);return}damage=peak=spinCount=0;resetBody();pos=speed=off=side=steer=drift=penalty=time=sector=hits=flash=0;trails=[];count=3;slide=false;go('race');beep(520)}
function finish(){
 if(county){arrive();return}
 scores[st]=time+penalty
 let k=st+'-'+id;pb=!save[k]||save[k]>scores[st];if(pb)save[k]=scores[st]
 if(cup&&st===2)save.cup=Math.min(save.cup||Infinity,scores.reduce((a,b)=>a+b,0))
 persist();go('result');beep(986)}
function note(s){if(recording)trace(s);msg=s;flash=1.55}
// SI units. Body +x forward, lateral and yaw positive to the right.
// Mass, wheelbase, front static load, CG height, front torque split,
// peak wheel power (kW), effective yaw radius squared, brake bias.
const chassis=[
 [1030,2.44,.62,.51,1,135,.98,.68],
 [1285,2.56,.55,.49,.46,202,1.15,.64],
 [1400,2.72,.51,.52,0,251,1.33,.62]]
const surface=[.86,1.13,.55],gearFractions=[0,.295,.45,.616,.798,1]
let heading=0,yawRate=0,ax=0,gear=1,rpm=1000,shiftTime=0,throttle=0,pedal=0,frontSlip=0,rearSlip=0,frontLoad=.55,damage=0,peak=0,spinCount=0,lockout=0,slipPower=0
// Track (m), front/rear wheel rates (N/m), damping (Ns/m),
// roll bar stiffness per axle (Nm/rad), roll radius squared (m²).
const suspension=[
 [1.48,28200,20200,2860,2030,11600,8200,.39],
 [1.56,35200,30200,3340,2980,15200,11700,.43],
 [1.61,34400,32500,3270,3110,13800,13200,.49]]
let pitch=0,roll=0,rollRate=0,heave=0,heaveRate=0
const loads=new Float64Array(4),capacity=new Float64Array(4),tireY=new Float64Array(4)

function resetSprings(){
 pitch=roll=rollRate=heave=heaveRate=pitchRate=rollG=ax=0
 const [m,,f]=chassis[id]
 loads[0]=loads[1]=m*4.905*f
 loads[2]=loads[3]=m*4.905*(1-f)
 tireY.fill(0)
}
// Positive pitch is nose up. Positive lateral acceleration loads the left wheels.
// Integrate sprung body modes about the CG. Use spring + damper reactions
// for tire loads, including the direct part of weight transfer.
function supportLoads(dt,verticalG,friction){
 const [m,L,f,h,,,iz]=chassis[id],a=L*(1-f),b=L*f
 const [t,kf,kr,cf,cr,bf,br,ix]=suspension[id]
 const k=2*(kf+kr),c=2*(cf+cr)
 heaveRate+=dt*(9.81*(verticalG-1)-(k*heave+c*heaveRate)/m)
 heave=clamp(heave+dt*heaveRate,-.12,.12)
 const total=air?0:m*9.81*clamp(1+(k*heave+c*heaveRate)/(m*9.81),.1,1.65)
 const kp=2*(kf*a*a+kr*b*b),cp=2*(cf*a*a+cr*b*b)
 const kfront=.5*t*t*kf+bf,krear=.5*t*t*kr+br
 const crf=.5*t*t*cf,crr=.5*t*t*cr
 const mp=kp*pitch+cp*pitchRate
 const mf=kfront*roll+crf*rollRate,mr=krear*roll+crr*rollRate
 pitchRate+=dt*(.8*m*h*ax-mp)/(m*iz)
 rollRate+=dt*(.8*m*h*rollG*9.81-mf-mr)/(m*ix)
 pitch+=dt*pitchRate;roll+=dt*rollRate
 const frontN=clamp(f*total-(mp+.2*m*h*ax)/L,0,total)
 const rearN=total-frontN,direct=.2*m*h*rollG*9.81
 frontLoad=total?frontN/total:f
 loads[0]=clamp(frontN*.5+(mf+direct*f)/t,0,frontN)
 loads[1]=frontN-loads[0]
 loads[2]=clamp(rearN*.5+(mr+direct*(1-f))/t,0,rearN)
 loads[3]=rearN-loads[2]
 for(let j=0;j<4;j++){
  // Load-sensitive friction, normalized at 3200 N. Return N/kg.
  const n=loads[j]
  capacity[j]=friction*n/m*clamp(1+.12*(1-n/3200),.78,1.12)
 }
 return total/(m*9.81)
}
// Axle torque is shared in proportion to traction. Each contact has
// its own rolling velocity, combined-force ellipse and relaxation distance.
function axleForce(j,x,delta,fx,limit,stiffness,scale,dt){
 const track=suspension[id][0],vy=side+x*yawRate
 const fraction=clamp(fx/Math.max(limit,1e-6),-1,1)
 const lateral=1.15*Math.sqrt(1-fraction*fraction)*scale
 for(let i=j;i<j+2;i++){
  const vx=Math.max(3.6,speed+(i===j?.5:-.5)*yawRate*track)
  const slip=delta-Math.atan2(vy,vx)
  const bound=capacity[i]*lateral
  const target=bound*Math.tanh(stiffness*slip)
  const alpha=clamp(vx*dt/.34,.32,1)
  tireY[i]=clamp(tireY[i]+alpha*(target-tireY[i]),-bound,bound)
 }
 return tireY[j]+tireY[j+1]
}
let pitchRate=0,rollG=0
// Tire spin is stored as excess driven-wheel tread speed (m/s). Grip
// recovers over time when power is removed, independent of body heading.
const slideTune=[
 [6.1,.41,6.0,8.8], // road speed at lock, slip radians, drive, yaw response
 [6.5,.54,7.0,9.6],
 [6.8,.67,7.4,8.4]]
let wheelExcess=0,breakaway=0,slideDir=0,spinHold=0
function clearSlip(){powerSlide=wheelExcess=breakaway=slideDir=spinHold=0}
function slipState(dt,hand,brake){
 const v=Math.hypot(speed,side),lock=Math.abs(steer)
 if(hand&&v>5&&lock>.12){breakaway=.92;slideDir=Math.sign(steer)}
 else breakaway=Math.max(0,breakaway-dt)
 const hard=gym&&lock>.71&&throttle>.56&&!brake&&v<14
 if(hard)spinHold=Math.min(.34,spinHold+dt)
 else spinHold=Math.max(0,spinHold-3*dt)
 if(hard&&spinHold>.09)slideDir=Math.sign(steer)
 let power=clamp((throttle-.22)/.46,0,1)
 let circle=hard?smooth(clamp((spinHold-.09)/.21,0,1))*smooth(clamp((v-1.7)/2.5,0,1)):0
 let carry=powerSlide>.4&&v<25&&slideDir*steer>-.58&&Math.abs(side)>1.2&&v>6.9
 let slide=Math.max(clamp(breakaway*3,0,1),carry?1:0)
 let target=brake||air?0:Math.max(circle,slide*(gym?1:.74)*clamp((v-3)/3,0,1)*(hand?1:power))
 powerSlide+=dt*(target-powerSlide)*(target>powerSlide?13:9)
 if(powerSlide<.0005&&!target){powerSlide=0;if(!breakaway)slideDir=0}
 const excess=powerSlide*throttle*Math.max(0,cars[id][2]*gearFractions[gear]*([.86,.9,.94][id]-.025*Math.abs(rollG))-speed)
 wheelExcess+=(excess-wheelExcess)*dt*(excess>wheelExcess?12:5)
 rpm=Math.min(7480,Math.max(rpm,(speed+wheelExcess)*7500/(gearFractions[gear]*cars[id][2])))
}
// Resolve acceleration along and across the travel direction during
// sustained slip. Limit the sum by the available tire force.
function slidingForces(dt,mu,oldYaw,normalLong,normalLat){
 const [pace,beta,driveG,response]=slideTune[id]
 const v=Math.max(.5,Math.hypot(speed,side)),cs=speed/v,sn=side/v
 const grip=mu*9.81,dir=slideDir,turn=steer*dir
 const lock=smooth(clamp((turn-.48)/.45,0,1))
 const slip=Math.atan2(-side,Math.max(speed,.1))
 const targetSlip=dir*(beta*(.56+.44*lock)+.18*turn+.15*drift)*(.65+.35*throttle+.2*drift)*clamp(v/4,0,1)
 const traction=throttle*(shiftTime>0?.35:1)
 const thrust=driveG*traction*(1-.48*clamp((v-10)/12,0,1))-1.15-(.9+lock*3.6)*Math.abs(slip)-drift*5-pedal*10
 const accel=clamp(thrust-lock*(v-pace)*2.25,-grip*.7,grip*.7)
 const cross=dir*clamp(.64+.32*turn+.05*traction,-1,1)*Math.sqrt(Math.max(0,grip*grip-accel*accel))
 const rotation=cross/v+clamp((targetSlip-slip)*4.8,-2.6,2.6)
 const torque=clamp((rotation-oldYaw)*response,-grip,grip)
 const mix=powerSlide
 yawRate=oldYaw+(yawRate-oldYaw)*(1-mix)+torque*dt*mix
 slideLong=normalLong+(cs*accel-sn*cross-normalLong)*mix
 slideLat=normalLat+(sn*accel+cs*cross-normalLat)*mix
}
let slideLong=0,slideLat=0
let powerSlide=0,cornerTime=0
function resetBody(){
 cornerTime=0
 resetSprings();clearSlip()
 pitchRate=rollG=air=vz=compression=slopeZ=rutForce=0;loadZ=1
 heading=yawRate=ax=side=steer=speed=drift=shiftTime=throttle=pedal=frontSlip=rearSlip=lockout=slipPower=0
 gear=1;rpm=1000;frontLoad=chassis[id][2];slide=false;trails=[]
}
function rpmFor(n){return speed*7500/(gearFractions[n]*cars[id][2])}
function shift(n){
 if(shiftTime>0||n<1||n>5||gear===n)return
 if(rpmFor(n)>7700){note('DOWNSHIFT BLOCKED');return}
 gear=n;shiftTime=.073
}
function recover(){if(gym){if(county&&job&&job.escape&&job.phase){settle(false,'CREW STRANDED');return}townStart(false);return}off=0;resetBody();penalty+=3;note('RECOVERED   +3 SEC');go('race')}
function steerLimit(u){return .59/(1+.0073*u*u)+.037}
// Buttons request a controlled turn. Short taps trim heading, a sustained
// hold builds lock. No course information is used for the steering assist.
let heldFor=0,lastDir=0
function touchDrive(gas,brake,hand){
 let dir=0,axis=0
 for(let v of fingers.values()){
 if(v.name==='wheel'){axis=v.level;dir=0}
 if(v.name==='right'||v.name==='left')dir=v.name==='right'?1:-1}
 if(dir){
 heldFor=dir&&dir===lastDir?heldFor+1/120:0;lastDir=dir
 // All three presets retain full lock. Shape the first part of a press.
 const mode=save.response??1,fast=clamp((speed-18)/20,0,1)
 let initial=[.24,.41,.52][mode]*(1-.34*fast)
 let amount=initial+(1-initial)*clamp(heldFor/([.21,.135,.092][mode]*(1+.32*fast)),0,1)
 if(yawRate*dir<-.10)amount=Math.max(amount,.82)
 axis=dir*amount*(1-.24*fast)
 }else{
 heldFor=lastDir=0
 let shape=[.36,.13,-.25][save.response??1]
 axis*=1-shape*(1-Math.abs(axis))
 }
 if(recording)requestAxis=axis
 if(!axis&&powerSlide<.12&&!save.raw&&!hand&&!(gym&&reverse)&&speed>4){
 // Unwind with sideslip. Fade correction as rotation stops.
 let beta=Math.atan2(side,speed)
 axis=clamp(-yawRate*.85-clamp(beta,-.095,.095)*(id===2?-.22:1.18)+1.6*(beta-clamp(beta,-.095,.095)),-.29,.29)}
 drive(axis,save.raw?gas:gas*(1-brake),brake,hand)}
function drive(axis,gas,brake,hand){
 const dt=1/120,r=stages[st],c=cars[id]
 if(recording&&(count>0||lockout>0))sample(axis,gas,brake,hand)
 if(count>0){let m=Math.ceil(count);count-=dt;if(Math.ceil(count)<m)beep(count<=0?1040:520);return}
 count-=dt;time+=dt;flash-=dt
 if(county&&job&&job.phase){
 elapsed+=dt;remaining-=dt
 if(remaining<=0){settle(false,'TIME EXPIRED');return}}
 if(lockout>0){lockout-=dt;return}
 const [mass,L,front,height,split,power,inertia,bias]=chassis[id]
 const a=L*(1-front),b=L*front,curvature=gym?0:road(pos)
 let rate=axis===0||axis*steer<0?44:32
 steer+=clamp(axis-steer,-dt*rate,dt*rate)
 throttle+=clamp((hand&&!(gym&&id===0)?0:Number(gas))-throttle,-dt*28,dt*24)
 pedal+=clamp(Number(brake)-pedal,-dt*23,dt*18)
 drift+=clamp(Number(hand)-drift,-dt*10,dt*18)
 shiftTime=Math.max(0,shiftTime-dt)
 if(gym&&reverse){
 speed=clamp(speed+dt*(throttle*5-1-pedal*10-drift*8),0,7)
 yawRate=-Math.tan(steer*.54)*speed/L;side=0
 rpm=950+speed*540;if(recording)sample(axis,gas,brake,hand,steer*.54);moveTown(dt);return}
 if(!save.manual){
 if(rpmFor(gear)>7040&&gear<5)shift(gear+1)
 else if(gear>1&&rpmFor(gear-1)<(pedal>.15?6100:5480))shift(gear-1)}
 rpm=Math.max(950+throttle*1350,rpmFor(gear))
 // Split longitudinal demands before limiting each axle's combined force.
 const idx=Math.floor(pos),width=r.width[idx],grade=gym?0:r.grade[idx],vertical=gym?0:(r.grade[idx+5]-r.grade[Math.max(0,idx-5)])*.1
 const verge=clamp((Math.abs(off)-width+.9)/1.4,0,1)
 ground(r,idx,dt)
 const friction=1.105*(gym?1.07:surface[st]*r.grip[idx]*(1-.44*verge))
 const normal=supportLoads(dt,loadZ*clamp(1+vertical*speed*speed/9.81,.62,1.28),friction)
 const mu=Math.max(.0001,normal*friction)
 let F=Math.max(.00001,capacity[0]+capacity[1]),R=Math.max(.00001,capacity[2]+capacity[3])
 slipState(dt,hand,brake)
 const spin=powerSlide
 // Active center coupling follows the available load on each axle.
 // Blend out intervention at parking speeds, in the air and during deliberate slides.
 if(steer*cornerTime<0)cornerTime=0
 if(Math.abs(steer)>.55)cornerTime=clamp(cornerTime+steer*dt,-.7,.7)
 else cornerTime-=clamp(cornerTime,-dt*2,dt*2)
 const highway=(!gym&&!save.raw&&!air)?smooth(clamp((speed-10)/12,0,1))*(1-spin)*(1-drift)*smooth(clamp((Math.abs(cornerTime)-.42)/.28,0,1)):0
 const share=id===1?clamp(.2*split+.8*frontLoad-.18*spin,.25,.63):split
 let torqueCurve=1-.25*((rpm-5350)/4300)**2
 let driveForce=(shiftTime>0||rpm>7500?0:throttle)*power*1000/mass*torqueCurve/(c[2]*gearFractions[gear]*.72)*(1-.33*damage)
 if(!save.raw){let load=Math.abs(yawRate)*speed/(mu*9.81);driveForce=Math.min(driveForce,Math.min(F/(share||.001),R/(1-share||.001))*clamp(.99-.62*load*load*(1-spin),.21,.99))}
 if(highway){
 // Reduce driven tire demand as steering builds. Avoid a power spike
 // when yaw rate momentarily falls even though the driver still holds lock.
 const corner=clamp(Math.abs(steer)*1.3,0,1)
 driveForce=Math.min(driveForce,(F+R)*(.99-.80*corner*highway))
 }
 let engineBrake=(1-throttle)*(.34+1.33*rpm/7500)*Math.min(1,speed/3)
 let request=driveForce-engineBrake,stop=pedal*11.8
 const brakingBias=clamp(bias+.48*(frontLoad-front),.56,.85)
 let fx=request*share-stop*brakingBias,rx=request*(1-share)-stop*(1-brakingBias)-drift*R*1.45
 slipPower=Math.max(0,fx/F-1,rx/R-1)
 fx=clamp(fx,-.94*F,.98*F);rx=clamp(rx,-R*(.93+.07*drift),.98*R)
 // Leave room for lateral force under power instead of saturating the front axle.
 let demand=clamp(Math.abs(steer)*1.6,0,1)*clamp(speed/8,0,1)
 if((!save.raw||powerSlide>.12)&&fx>0)fx=Math.min(fx,F*(.98-(.71-(id===1?0:.49)*spin)*demand))
 // Leave some front grip for trail braking when assists are enabled.
 if(!save.raw&&fx<0&&pedal>0)fx=Math.max(fx,-F*(.94-.18*demand))
 // Reserve rear grip as slip builds on corner exit. Raw mode allows power oversteer.
 if(!save.raw&&rx>0)rx=Math.min(rx,R*(.98-.54*(1-spin)*clamp(Math.abs(rearSlip)*8+Math.abs(yawRate)*speed/(mu*9.81)*.52,0,1)))
 let angle=steer*steerLimit(speed)*(gym?1.15:1)
 let u=Math.max(3.6,speed)
 frontSlip=angle-Math.atan2(side+a*yawRate,u)
 rearSlip=-Math.atan2(side-b*yawRate,u)
 const slope=[10,15,8][st]
 const bite=clamp(speed/2,0,1)
 let fy=axleForce(0,a,angle,fx,F,slope*(1.10+.22*demand),bite,dt)
 let ry=axleForce(2,-b,0,rx,R,slope*1.42,bite*(1-.91*drift)*(1-spin*(id===0?.67:.12)),dt)
 if(air>0)fy=ry=fx=rx=slipPower=0
 let lateral=fy*Math.cos(angle)+fx*Math.sin(angle)+rutForce
 const halfTrack=suspension[id][0]*.5
 const differential=halfTrack*((fx*Math.cos(angle)*(capacity[0]-capacity[1])/F-(tireY[0]-tireY[1])*Math.sin(angle))+rx*(capacity[2]-capacity[3])/R)
 let yawAccel=(a*lateral-b*ry+differential)/inertia-.31*yawRate
 // Optional stability control damps excess yaw using only vehicle state.
 if(!save.raw){
 let beta=Math.atan2(side,u)
 let cap=mu*9.81/u
 let original=clamp(8*(beta-clamp(beta,-.075,.075))-1.45*(yawRate-clamp(angle*speed/L,-cap,cap)),-1.6,1.6)
 // Target an attainable yaw rate based on available tire force. No route data.
 let limit=(F+R)*.92/u
 let desired=limit*Math.tanh(steer*2.1)
 let excess=beta-clamp(beta,-.07,.07)
 let correction=clamp(8*(desired-yawRate)+5*excess,-3,3)
 let blend=highway*smooth(clamp(Math.max(Math.abs(steer)*1.4,Math.abs(beta)*12,Math.abs(yawRate)/(cap+.01))-.12,0,1))
 yawAccel+=(original*(1-blend)+correction*blend)*(1-drift)*(1-spin)}
 let oldYaw=yawRate
 if(!air)yawRate+=yawAccel*dt
 let drag=.14+.00057*speed*speed+verge*(1.1+speed*.12)
 let long=fx*Math.cos(angle)-fy*Math.sin(angle)+rx-drag
 let lat=lateral+ry
 if(powerSlide&&!air){
 slidingForces(dt,mu,oldYaw,long,lat)
 long=slideLong;lat=slideLat
 }
 ax=air?0:Math.max(long,-speed/dt)
 rollG=air?0:lat/9.81
 let old=speed
 speed=Math.max(0,speed+dt*(long-9.81*(grade+slopeZ)+yawRate*side))
 side+=dt*(lat-yawRate*old)
 if(speed<3.6){let damp=1-dt*16*(1-speed/3.6);side*=damp;yawRate*=damp}
 if(recording)sample(axis,gas,brake,hand,angle,mu,fx,rx,fy,ry,(yawRate-oldYaw)/dt,long,lat)
 if(gym){
 slide=speed>3&&(powerSlide>.25||(drift>.22||Math.abs(rearSlip)>.098||slipPower>.11))
 moveTown(dt);return}
 let progress=(speed*Math.cos(heading)-side*Math.sin(heading))/(1-curvature*off)
 off+=dt*(speed*Math.sin(heading)+side*Math.cos(heading))
 pos+=dt*Math.max(0,progress)
 heading+=dt*(yawRate-curvature*progress)
 peak=Math.max(peak,speed)
 slide=old>5&&(powerSlide>.2||drift>.25||Math.abs(rearSlip)>.116||slipPower>.13)
 if(!trails.length||pos-trails[trails.length-1][0]>.34){trails.push([pos,off-b*Math.sin(heading),slide||pedal>.6]);if(trails.length>34)trails.shift()}
 if(Math.abs(heading)>1.15){
 spinCount++;off=0;resetBody();lockout=.85;note('SPIN   /   RESET');beep(125)
 }else if(Math.abs(off)>width+1.65){
 let s=Math.sign(off),impact=Math.abs(speed*Math.sin(heading)+side*Math.cos(heading))
 damage=clamp(damage+.03+impact*.014,0,1)
 off=s*(width+.74);side=yawRate=0;heading=-s*.14;speed*=clamp(.64-impact*.022,.16,.63)
 if(county&&job)job.loss+=25
 hits++;note('IMPACT   /   DAMAGE '+Math.round(100*damage)+'%');beep(95)}
 if(sector<2&&pos>=r.len*(sector+1)/3){sector++;note('SPLIT '+sector+'    '+fmt(time));beep(850)}
 if(pos>=r.len)finish()
}

function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function txt(s,x,y,z,c=white,a='left',i=false){g.fillStyle=c;g.font=z+'px '+(i?'Fast':'Race')+',sans-serif';g.textAlign=a;g.textBaseline='middle';g.fillText(s,x,y)}
function poly(c,...pts){g.fillStyle=c;g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.fill()}
function sprite(n,x,y,size){
 if(!atlas.naturalWidth)return
 let u=n%5*192,v=Math.floor(n/5)*192
 if(n%35>30){
 // Only columns 43..145 and rows 8..189 contain tree pixels.
 let k=size/192
 g.drawImage(atlas,u+41,v+6,107,186,x-55*k,y-size*.98+6*k,107*k,186*k)
 }else g.drawImage(atlas,u,v,192,192,x-size/2,y-size*.57,size,size)}
function car(k,x,y,yaw,z){
 let step=clamp(Math.round(yaw/.065),-15,15)
 g.save();g.translate(x,y);g.rotate((yaw-step*.065)*.82)
 if(page==='race'&&!(gym&&reverse)){
 if(!gym){
 g.translate(0,heave*48+compression*4-air*27)
 let scale=1+Math.min(air,.95)*.11
 g.scale(scale,scale)
 }
 // Subtle suspension movement in body coordinates.
 let lean=clamp(roll*17,-1.3,1.3),tilt=clamp(pitch*24,-1.25,1.25)
 let dx=-lean*z*.017,dy=tilt*z*.019
 g.translate(dx*Math.cos(yaw)-dy*Math.sin(yaw),dy*Math.cos(yaw)+dx*Math.sin(yaw))
 }
 sprite(k*35+15+step,0,0,z);g.restore()}
const bend=new Float32Array(124)
// Use a single continuous outline per road layer. Sample on a fixed world grid
// so road markings and gravel do not jump when the camera crosses a metre.
const sx=new Float32Array(64),sy=new Float32Array(64),sw=new Float32Array(64),sf=new Float32Array(64),sm=new Int32Array(64)
function strip(n,left,right,col,from=0,to=n-1){
 if(to<=from)return
 g.beginPath()
 for(let j=from;j<=to;j++)g.lineTo(sx[j]+sw[j]*left,sy[j])
 for(let j=to;j>=from;j--)g.lineTo(sx[j]+sw[j]*right,sy[j])
 g.fillStyle=col;g.fill()
}
function terrain(r,p,o,cam,anchor,grass,leaf,dirt,tarmac,edge,base,elevation){
 box(0,0,960,540,grass)
 let step=save.low?4:2,n=0
 let top=Math.ceil((p+94)/step)*step
 for(let m=top;m>=p-13;m-=step){
 let d=m-p,f=28/(1+.028*d)
 let x=anchor+(bend[m-base+20]+cam*d-o)*f
 sx[n]=x;sy[n]=375-(.675*d+.49*elevation(m))*f
 sf[n]=f;sw[n]=r.width[Math.max(0,m)]*f;sm[n]=m;n++
 if(sy[n-1]>555)break}
 strip(n,-1.14,1.14,dirt)
 strip(n,-1,1,edge)
 strip(n,-.944,.944,tarmac)
 if(st===1){
 strip(n,-.875,-.85,white);strip(n,.85,.875,white)
 g.fillStyle=gold;g.beginPath()
 for(let i=1;i<n;i++)if((sm[i]+32)%8<4){
  let t=i-1;g.moveTo(sx[t]-sf[t]*.065,sy[t]);g.lineTo(sx[t]+sf[t]*.065,sy[t]);g.lineTo(sx[i]+sf[i]*.065,sy[i]);g.lineTo(sx[i]-sf[i]*.065,sy[i]);g.closePath()}
 g.fill()}
 for(let j=0;j<n-1;){
 let z=r.zone[sm[j]],end=j+1
 if(!z){j++;continue}
 while(end<n-1&&r.zone[sm[end]]===z)end++
 strip(n,-.944,.944,zonePaint[z],j,end)
 if(z==='BRIDGE'){
 strip(n,-1.05,-.94,ink,j,end);strip(n,.94,1.05,ink,j,end)
 for(let t=j;t<end;t++)box(sx[t]-sw[t],sy[t],sw[t]*2,1.6,'#553729')}
 if(z==='WET'||z==='ICE')strip(n,-.73,-.46,'#ffffff38',j,end)
 j=end}
 for(let j=1;j<n;j++){
 let m=sm[j],event=r.feature[m]
 if(!event)continue
 let [a,b,kind]=event
 if(kind==='RUTS'){
 for(let sign of [-1,1]){
 let x=sx[j]+sf[j]*(sign*.82+.28*Math.sin(m*.18)),xx=sx[j-1]+sf[j-1]*(sign*.82+.28*Math.sin(sm[j-1]*.18))
 let w=sf[j]*.21
 poly('#281d255e',x-w,sy[j],xx-w,sy[j-1],xx+w,sy[j-1],x+w,sy[j])
 poly('#fff1cc77',x+w,sy[j],xx+w,sy[j-1],xx+w*1.5,sy[j-1],x+w*1.5,sy[j])}
 }else{
 strip(n,-.94,.94,r.rise[m]>r.rise[m-1]?'#08142722':'#fff3c43d',j-1,j)
 if(kind==='JUMP'&&m<a+12&&m%4===0){
 let x=sx[j],y=sy[j],d=sf[j]
 poly('#fffae7cc',x-2*d,y,x,y-d,x+2*d,y,x+2*d,y+d*.38,x,y-d*.62,x-2*d,y+d*.38)}
 }}
 strip(n,-.39,-.28,'#13263b15');strip(n,.28,.39,'#13263b15')
 if(!save.low){strip(n,.57,.66,'#1426380e');strip(n,-.66,-.57,'#1426380e')}
 g.fillStyle='#ffffff42';g.beginPath()
 for(let i=1;i<n;i++){
 let m=sm[i],f=sf[i]
 for(let j=0;j<(save.low?4:9);j++){
 let h=hash(m*31+j),dx=(h%1000-500)*sw[i]/550
 g.rect(sx[i]+dx,sy[i]-(h%94)*.01*(sy[i]-sy[i-1]),Math.max(1,f*.085),f*.15)}}
 g.fill()
}
const zonePaint={BRIDGE:'#917358',MUD:'#9d613d',WET:'#31475a',ICE:'#d6f5ff'}
function world(p,o,menu=false){
 let r=stages[st],w=r[2],[grass,leaf,dirt,tarmac,edge]=r.colors,base=Math.floor(p)
 let cam=menu?.02:clamp(-(road(p+6)+road(p+13)+road(p+20))*1.85,-.245,.245)
 let anchor=480+o*10-cam*309
 const h0=r.height[base]+(p-base)*(r.height[base+1]-r.height[base])
 const elevation=m=>r.height[Math.max(0,m)]-h0
 // Fractional camera origin removes the old whole-metre heading steps.
 let frac=p-base,k=r.curve[base],slope=-frac*k
 bend[20]=frac*frac*k*.47
 for(let i=21;i<=120;i++){
 let dk=r.curve[base+i-20]
 bend[i]=bend[i-1]+Math.tanh((slope+dk*.5)*.94)
 slope+=dk}
 slope=-frac*k
 for(let i=19;i>=5;i--){
 let dk=r.curve[Math.max(0,base+i-19)]
 bend[i]=bend[i+1]-Math.tanh((slope-dk*.5)*.94);slope-=dk}
 terrain(r,p,o,cam,anchor,grass,leaf,dirt,tarmac,edge,base,elevation)


 if(save.low)g.imageSmoothingEnabled=false
 for(let pass=save.low?1:0;pass<2;pass++)for(let i=107;i>=7;i--){
 let m=base+i-20,d=m-p,f=28/(1+.028*d),x=anchor+(bend[i]+cam*d-o)*f,y=375-(.675*d+.49*elevation(m))*f;w=r.width[Math.max(0,m)]
 if(pass&&(m===0||m===Math.floor(r.len/3)||m===Math.floor(r.len*2/3)||m===r.len))
 for(let j=0;j<18;j++)box(x-w*f+j*w*f/9,y,w*f/9+1,.54*f,j%2?white:ink)
 for(let a=-1;a<=1;a+=2){
 let h=hash(m*19+a*71),event=a===1&&(m+16)%124<27
 if(!event)for(let j=save.low?2:3;j>=0;j--){
 let q=hash(h+134*j);if(q%4||(save.low&&q%12===4))continue
 let xx=x+a*(w+2.8+5.1*j+q%39*.1)*f,H=f*(4.5+q%47*.11)*clamp((d+13)*.28,0,1)
 if(xx<-H*1.1||xx>960+H*.3||y-H>540||y+H*.44<0)continue
 if(!pass&&y<540)poly('#10203242',xx,y,xx+H*.32,y+.35*H,xx+H,y+.44*H,xx+H*.42,y+.025*H)
 else if(pass&&y>=-2&&xx>-H*.28&&xx<960+H*.30&&H>1)sprite(st*35+31+q%3,xx,y,H)}
 if(!pass||y<-2||y-f*4.6>540)continue
 if(r.zone[m]==='BRIDGE'){
 let q=x+a*w*f;box(q-.13*f,y-f,.26*f,f,ink);box(q-.13*f,y-f,.26*f,.26*f,m%4<2?gold:ink)}
 if(m%7===0&&r.curve[m]*a<-.019){
 let q=x+a*(w+.62)*f;box(q-.54*f,y-1.85*f,1.08*f,f,gold)
 poly(ink,q+a*.33*f,y-1.74*f,q-a*.33*f,y-1.35*f,q+a*.33*f,y-.96*f)}
 
 if(m%8===0){let xx=x+a*(w+.54)*f;box(xx,y-f,.2*f,f,white);box(xx,y-f,.2*f,.38*f,red)}
 if(!save.low&&m%2===0&&y-f<540){
 let xx=x+a*(w+1.5+h%76*.13)*f
 poly(leaf,xx,y,xx-f*.35,y-f*.44,xx+f*.1,y-.1*f,xx+f*.36,y-f*.52,xx+.26*f,y)}
 if(event&&(!save.low||m%2===0)){
 let xx=x+(w+2.6+h%8*.17)*f
 box(xx,y-f*1.35,f*.46,f*1.35,ink);box(xx,y-f*1.35,f*.46,f*.73,[gold,red,white][h%3]);box(xx+.06*f,y-f*1.72,.34*f,.36*f,'#e4ac79')
 box(x+(w+1.3)*f,y-f,.16*f,f,white);box(x+(w+1.3)*f,y-f,.2*f,.45*f,red)
 if((m+16)%124===14){xx=x+(w+6.5)*f;box(xx-2*f,y-2*f,4*f,2*f,slate);poly(white,xx-2.3*f,y-2*f,xx,y-4.5*f,xx+2.3*f,y-2*f);poly(red,xx-f,y-2*f,xx,y-4.5*f,xx+f,y-2*f)}}
 }}
 if(save.low)g.imageSmoothingEnabled=true
 if(menu)return
 let yaw=cam+heading
 for(let a=-1;a<=1;a+=2){
 for(let [where,lat,skid] of trails){
 if(!skid&&(save.low||st===1))continue
 let d=where-p-1.45,k=28/(1+.028*d)
 box(anchor+k*(lat-o+cam*d+.88*a+.44*road(p)*d*d),375-d*k*.675,k*.19,13,skid?'#101a2250':'#293a461a')}
 if(speed>5&&(slide||st!==1))for(let j=0;j<(save.low?6:15);j++){
 let t=(p*1.6+j)%20/20,h=hash(Math.floor((p*1.6+j)/20)*23+j),x=anchor+a*(18+t*(h%61))-yaw*(38+120*t),y=405+t*154,f=t*(25+h%45)
 g.globalAlpha=.42*(1-t);poly(st?'#eaf9ff':'#ffe4ba',x-f,y,x-f*.5,y-f*.53,x+f,y-f*.32,x+f*.4,y+f*.5);g.globalAlpha=1}}
 if(air){g.fillStyle='#09112566';g.beginPath();g.ellipse(anchor+air*10,388,29,43,yaw,0,6.284);g.fill()}
 car(id,anchor,375,yaw,160)
 if(!air&&(pedal>.15||drift>.22))for(let a=-1;a<=1;a+=2){
 let x=anchor+29*(a*.69*Math.cos(yaw)-2*Math.sin(yaw)),y=375+20*(2*Math.cos(yaw)+a*.69*Math.sin(yaw))-13
 box(x-6,y-2,12,5,'#ff3c16')}
 if(st===2&&!save.low){
 g.beginPath();g.fillStyle=white
 for(let i=0;i<100;i++)g.rect((hash(i)%960+time*23)%960,(hash(i+90)%540+p*(i%3)+time*33)%540,2,3)
 g.fill()}
}
let returnTo='setup';let zones=[],dirty=true,fps=null
function plate(x,y,w,h,c,cut=10){
 poly(c,x+cut,y,x+w,y,x+w,y+h-cut,x+w-cut,y+h,x,y+h,x,y+cut)}
function button(x,y,w,h,s,fn,c=slate,z=26){
 let down=typeof fn==='string'&&held(fn),race=page==='race'
 let accent=c===gold||c===teal
 let color=down?gold:race?glass:c
 plate(x,y,w,h,color,race?13:9)
 let cx=x+w*.5,cy=y+h*.5,fg=down||accent?ink:white
 if(fn==='right'||fn==='left'){
 let d=fn==='right'?1:-1
 cy-=11
 poly(down?ink:white,cx-16*d,cy-27,cx+8*d,cy-27,cx+29*d,cy,cx+8*d,cy+27,cx-16*d,cy+27,cx+5*d,cy)
 }else if(s==='II'){
 box(cx-11,cy-12,7,24,white);box(cx+4,cy-12,7,24,white)
 }else if(fn==='brake'||fn==='gas'||fn==='hand'){
 let line=fn==='gas'?gold:fn==='brake'?red:white
 box(x+18,y+10,w-36,4,down?ink:line)
 txt(s,cx,cy+4,z,down?ink:line,'center',true)
 }else txt(s,cx,cy,z,fg,'center',true)
 zones.push({x,y,w,h,fn})}
function header(s,back){
 box(0,0,960,540,ink)
 for(let i=0;i<3;i++){let x=37+i*11;poly(gold,x,69,x+10,29,x+17,29,x+7,69)}
 txt(s,88,50,43,white,'left',true)
 box(36,92,888,1,slate)
 if(back)button(755,19,169,58,'‹   BACK',back,slate,22)
}
const home=()=>{restoreRoad();county=false;job=pursuer=null;gym=false;st=0;go('menu')}
function choose(c,free=false){county=false;loadPlace();if(free)preloadTown();gym=free;cup=c;st=gym?1:0;scores=[];go('garage')}
function table(){
 let a=['N. ROY','M. FOX','J. PELLETIER','A. WOLF','B. HILL','YOU'].map((n,j)=>{
 let t=0;for(let k=0;k<=st;k++)t+=j===5?scores[k]:stages[k][4]*(1.01+j*.063+(hash(5*k+j)%9-4)*.006)
 return [n,t]})
 return a.sort((x,y)=>x[1]-y[1])}
// Integrate centreline curvature in the road frame for the navigator's strip.
const routePts=new Float32Array(82)
function drawRoute(r){
 let x=0,y=0,h=0,x0=0,y0=0,x1=0,y1=0,n=0
 for(let m=0;m<160&&pos+m<r.len;m+=4){
 h+=4*road(pos+m+2)
 x+=4*Math.sin(h);y-=4*Math.cos(h);routePts[n++]=x;routePts[n++]=y
 x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
 let k=Math.min(1.25,86/Math.max(1,x1-x0),76/Math.max(1,y1-y0))
 let u=249-(x0+x1)*k/2,v=64-(y0+y1)*k/2

 g.beginPath();g.moveTo(u,v)
 for(let i=0;i<n;i+=2)g.lineTo(u+routePts[i]*k,v+routePts[i+1]*k)
 g.strokeStyle=white;g.lineWidth=4;g.stroke()
 box(u+x*k-4,v+y*k-4,8,8,teal)
 let a=Math.sin(heading),b=Math.cos(heading)
 poly(gold,u+11*a,v-11*b,u-7*b-7*a,v-7*a+7*b,u+7*b-7*a,v+7*a+7*b)
}
function drivePad(){
 const tint='#0a1424bb'
 plate(14,356,294,141,tint,20)
 for(let sign of [-1,1]){
 let x=161+sign*93
 poly(steer*sign>.04?gold:white,x+sign*14,404,x-sign*4,386,x-sign*15,386,x+sign*3,404,x-sign*15,422,x-sign*4,422)}
 box(160,391,2,27,gray)
 box(42,456,238,4,'#ffffff62')
 box(161+119*Math.min(0,steer),455,119*Math.abs(steer),6,gold)
 plate(150+119*steer,444,22,28,gold,5)
 plate(663,298,126,76,held('hand')?gold:tint)
 txt('E-BRAKE',726,336,22,held('hand')?ink:white,'center',true)
 plate(663,382,126,129,held('brake')?red:tint)
 txt('BRAKE',726,447,26,held('brake')?ink:white,'center',true)
 box(677,489,98,4,red)
 if(pedal)box(666,501-104*pedal,5,104*pedal,white)
 plate(801,298,144,213,tint,15)
 txt(!gym&&save.auto?'COAST':'GAS',845,402,26,gold,'center',true)
 txt(Math.round(throttle*100)+'%',845,437,20,white,'center')
 box(893,323,28,170,'#ffffff38')
 box(893,493-170*throttle,28,170*throttle,gold)
 for(let j=0;j<5;j++)box(923,322+42.5*j,9,2,white)
 box(884,490-170*throttle,39,6,white)
}
// County driving reuses the normal stage and free-drive physics.
const towns=['ALDER FALLS','COPPER HARBOR','FROST HOLLOW']
const stops=[
 [[78,65,'DEPOT'],[182,168,'BANK'],[244,65,'MILL'],[16,168,'GARAGE']],
 [[182,65,'SHIPYARD'],[78,168,'FERRY'],[16,65,'FISH HOUSE'],[244,168,'WAREHOUSE']],
 [[78,168,'LODGE'],[182,65,'RANGER POST'],[244,168,'ICE HOUSE'],[16,65,'SAWMILL']]]
const gates=[[130,14,'NORTH EXIT'],[130,217,'SOUTH EXIT']]
let county=false,place=save.place||0,mapId=0,job=null,trip=null,pay=0,reason='',elapsed=0,remaining=0
let pursuer=null,trail=[],head=0
const adjacent=(i,d)=>(i+(d?2:1))%3
const routeIndex=(i,d)=>d?adjacent(i,1):i
const dist=p=>Math.hypot(tx-p[0],ty-p[1])
function restoreRoad(){
 if(trip&&trip.original){
 let [r,f,z]=trip.original
 stages[trip.road]=r;features[trip.road]=f;sections[trip.road]=z}
 trip=null
}
// Reverse a stage as a whole, including hazards, blind notes and grade.
function backRoad(i){
 const src=stages[i],L=src.len,r=Object.assign([],src)
 trip.original=[src,features[i],sections[i]]
 for(let key of ['height','grade','curve','width','grip','zone','rise']){
 let v=src[key],out=v.slice()
 for(let n=0;n<L+178;n++){
 let m=Math.max(0,L-n)
 out[n]=key==='grade'||key==='curve'?-v[m]:v[m]}
 r[key]=out}
 r.turns=src.turns.map(([a,b,k,e])=>[L-b,L-a,-Math.sign(k)*e,Math.abs(k)]).reverse()
 const flip=list=>list.map(([a,b,...args])=>[L-b,L-a,...args]).reverse()
 sections[i]=flip(sections[i]);features[i]=flip(features[i]);r.feature=[]
 for(let event of features[i])for(let j=event[0];j<=event[1];j++)r.feature[j]=event
 stages[i]=r
}
function dispatch(){
 restoreRoad();county=true;job=pursuer=null;gym=true;st=1;cup=false
 preloadTown();go('dispatch')
}
function loadPlace(){
 let target=county?place:0
 if(mapId!==target){street=mini=null;mapId=target;obstacles=[];cones=[];rubber=[]}
}
function enterTown(gate=-1){
 gym=true;st=1;loadPlace();townStart(true)
 if(gate>=0){tx=130;ty=gate?196:36;heading=camYaw=gate?0:Math.PI}
}
function depart(d){
 const road=routeIndex(place,d)
 trip={road,d,to:adjacent(place,d)}
 if(d)backRoad(road)
 gym=false;st=road;start();count=1.5
}
function arrive(){
 let {d,to}=trip
 restoreRoad();place=save.place=to;persist()
 if(job)job.phase=2
 enterTown(1-d);note(towns[place])
}
function accept(kind){
 elapsed=0;reason='';pay=0;trail=[];head=0;pursuer=null
 const haul=kind===1||kind===2,escape=kind===3,d=kind-1
 const to=haul?adjacent(place,d):place
 job=kind<0?null:{kind,haul,escape,d,to,phase:0,step:0,loss:0,
 price:escape?680:haul?900+routeIndex(place,d)*125:245,
 pickup:stops[place][escape?1:0],drop:stops[to][escape?0:haul?3:2]}
 remaining=escape?75:haul?stages[routeIndex(place,d)][4]*1.8+80:65
 enterTown()
}
function marker(){
 if(!job)return null
 if(!job.phase)return job.pickup
 if(job.haul&&job.phase===1)return gates[job.d]
 if(job.escape&&job.step<2)return stops[place][2+job.step]
 return job.drop
}
function settle(ok,why){
 reason=why;pay=ok?Math.max(50,job.price-job.loss):0
 if(ok){save.cash=(save.cash||0)+pay;save.completed=(save.completed||0)+1;persist()}
 go('receipt');beep(ok?880:112)
}
function chase(dt){
 const p=pursuer,lastPoint=trail[trail.length-1]
 if(dist(lastPoint)>.85)trail.push([tx,ty])
 if(time<p.ready)return
 let next=trail[head]||[tx,ty],dx=next[0]-p.x,dy=next[1]-p.y,len=Math.hypot(dx,dy)
 if(len<.6&&head<trail.length){head++;return}
 p.angle=Math.atan2(dx,-dy)
 let step=Math.min(len,(9+job.step*1.4)*dt)/Math.max(.001,len)
 p.x+=dx*step;p.y+=dy*step
 if(Math.hypot(tx-p.x,ty-p.y)<3.5)settle(false,'CAUGHT BY PATROL')
}
function countyStep(dt,bump){
 if(!job){
 for(let d=0;d<2;d++)if(dist(gates[d])<9){depart(d);return}
 return}
 let goal=marker(),near=dist(goal)<7,slow=Math.hypot(speed,side)<2.3
 if(!job.phase){
 if(near&&slow){
 job.phase=1;beep(720)
 if(job.escape){pursuer={x:tx,y:ty,ready:time+4,angle:heading};trail=[[tx,ty]];head=0;note('GO   /   4 SEC LEAD')}
 else note('LOADED')}
 return}
 if(bump&&contact<=0)job.loss+=25
 if(job.escape){
 chase(dt);if(page!=='race')return
 if(job.step<2){if(near){job.step++;beep(670)}return}}
 if(job.haul&&job.phase===1){if(near)depart(job.d);return}
 if(near&&(slow||job.escape))settle(true,job.escape?'PATROL LOST':'DELIVERED')
}
function countyBoard(){
 header(towns[place],home)
 txt('$'+(save.cash||0)+'    /    '+(save.completed||0)+' JOBS',705,49,24,teal,'right')
 plate(36,111,348,307,slate)
 txt('NORTH MAINE',59,137,20,gray)
 let pts=[[200,189],[301,331],[106,331]]
 for(let i=0;i<3;i++){
 let a=pts[i],b=pts[(i+1)%3]
 g.strokeStyle=['#f5ab63',teal,'#a9caff'][i];g.lineWidth=4;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()}
 for(let i=0;i<3;i++){
 let [x,y]=pts[i];box(x-8,y-8,16,16,i===place?gold:white)
 txt(towns[i],x,i?359:168,19,i===place?gold:white,'center',true)}
 txt('CEDAR',298,250,18,'#f5ab63','center');txt('FROST',102,251,18,'#a9caff','center');txt('COPPER',203,312,18,teal,'center')
 txt('Tap the car below to switch',210,395,18,gray,'center')
 button(36,438,348,74,cars[id][0]+'    /    '+cars[id][1]+'    ›',()=>{id=(id+1)%3;save.countyCar=id;persist()},teal,24)
 for(let i=0;i<4;i++){
 let y=111+i*81,d=i-1,mid=i===1||i===2,ri=mid?routeIndex(place,d):0
 button(401,y,522,73,'',()=>accept(i),slate)
 txt(mid?'TO '+towns[adjacent(place,d)]:i?'GETAWAY':'LOCAL DELIVERY',421,y+24,25,i===3?'#ff947c':white,'left',true)
 txt(mid?stages[ri][0]+'   /   '+(stages[ri].len/1609.34).toFixed(1)+' MI':i?'Clear two gates and reach the hideout':stops[place][0][2]+'   >   '+stops[place][2][2],421,y+51,18,gray)
 txt('$'+(mid?900+125*ri:i?680:245),896,y+35,28,gold,'right',true)}
 button(401,438,522,74,'FREE ROAM    ›',()=>accept(-1),gold)
}
function navHud(){
 if(!gym){
 plate(321,490,318,39,glass)
 txt(towns[trip.to]+(job?'   /   '+Math.ceil(remaining)+' S':''),480,509,21,gold,'center')
 return}
 let target=marker(),action='FREE ROAM'
 if(job){
 action=!job.phase?(job.escape?'CREW':'COLLECT'):job.haul&&job.phase===1?'EXIT':job.escape?(job.step<2?'GATE '+(job.step+1)+'/2':'HIDEOUT'):'DELIVER'
 if(dist(target)<7&&(!job.phase||!job.escape&&action==='DELIVER'))action='STOP HERE'}
 plate(164,12,356,81,glass)
 txt(job?action+'   /   '+target[2]:towns[place],179,36,22,gold,'left',true)
 txt(job?Math.ceil(dist(target))+' M'+(job.phase?'    •    '+Math.ceil(remaining)+' S':'    •    STOP AT RING'):'N / '+towns[adjacent(place,0)]+'    S / '+towns[adjacent(place,1)],179,68,18,white)
 for(let p of target?[target]:gates){
 let x=20+p[0]*126/TW,y=18+p[1]*113/TH
 box(x-5,y-5,10,10,ink);box(x-4,y-4,8,8,teal)}
 if(target){
 let angle=Math.atan2(target[0]-tx,ty-target[1])-(save.north?0:camYaw)
 g.save();g.translate(490,53);g.rotate(angle);poly(teal,0,-17,-12,12,0,6,12,12);g.restore()}
 button(531,12,146,81,job?'JOB INFO':'JOBS',()=>job?go('brief'):dispatch(),slate,23)
 if(pursuer){
 let gap=Math.hypot(tx-pursuer.x,ty-pursuer.y)
 plate(164,99,212,41,glass)
 txt(time<pursuer.ready?'HEAD START   '+Math.ceil(pursuer.ready-time):'PATROL   '+Math.ceil(gap)+' M',180,119,21,gap<15?red:white)
 box(16+pursuer.x*126/TW,14+pursuer.y*113/TH,9,9,Math.floor(time*6)%2?red:'#4da8ff')
 }
}
function markers(){
 for(let p of job?[marker()]:gates){
 g.strokeStyle=gold;g.lineWidth=.4;g.beginPath();g.arc(p[0],p[1],job?7:9,0,Math.PI*2);g.stroke()
 g.fillStyle='#dbff4a38';g.fill()}
 if(pursuer&&time>=pursuer.ready){
 g.save();g.translate(pursuer.x,pursuer.y);g.rotate(pursuer.angle)
 box(-1.1,-2.3,2.2,4.6,ink);box(-1,-1,2,2,white)
 box(-1.3,-.4,2.6,.8,Math.floor(time*7)%2?red:'#3989ff');g.restore()}
}

function draw(){
 resolution()
 dirty=false;zones.length=0
 let r=stages[st],c=cars[id]
 if(page==='dev'){devMenu()
 }else if(page==='dispatch'){countyBoard()
 }else if(page==='brief'){
 header(job.escape?'GETAWAY':job.haul?'COUNTY DELIVERY':'LOCAL DELIVERY',()=>go('race'))
 txt(job.pickup[2]+'    ›    '+job.drop[2],46,151,37,gold,'left',true)
 txt(job.escape?'Stop for the crew. Pass both gates, then drive into the hideout.':job.haul?'Stop to load. Follow the exit marker, drive the stage, then park at delivery.':'Stop in the pickup circle, then park in the delivery circle.',46,218,25)
 txt(job.escape?'You have a four-second head start. Keep the patrol away from your car.':'The timer starts at pickup. Hard impacts cost $25 each.',46,260,24,gray)
 txt(towns[job.to]+'      /      '+Math.ceil(remaining)+' S      /      $'+Math.max(50,job.price-job.loss),46,345,28,teal)
 button(36,423,432,84,'RESUME',()=>go('race'),gold)
 button(490,423,432,84,'ABANDON JOB',dispatch)
 }else if(page==='receipt'){
 header(reason,dispatch);if(logbook)button(540,19,165,58,'DEV',openDev,teal)
 txt(towns[place],42,154,30,gray)
 txt(pay?'+ $'+pay:'NO PAYOUT',38,237,78,pay?gold:red,'left',true)
 txt('WALLET   $'+(save.cash||0)+'      /      '+(save.completed||0)+' COMPLETE',42,318,25,teal)
 txt('TIME   '+fmt(elapsed)+'      /      IMPACTS   $'+job.loss,42,367,22,gray)
 car(id,705,257,-.6,313)
 button(38,430,430,76,'JOB BOARD',dispatch,gold)
 button(485,430,435,76,'FREE ROAM',()=>accept(-1))
 }else if(page==='menu'){
 world(140,-9.4,true)
 box(0,0,960,540,'#0b132239')
 poly(gold,0,0,490,0,367,540,0,540)
 poly(ink,0,0,483,0,360,540,0,540)
 for(let i=0;i<3;i++){let x=41+i*10;poly(gold,x,43,x+6,21,x+12,21,x+6,43)}
 txt('NORTH MAINE    /    3.0.5',87,33,18,gray)
 txt('TIMBERLINE',36,92,82,white,'left',true);txt('RALLY',36,169,94,gold,'left',true)
 car(id,661,253,-.23,372)
 button(552,20,385,71,'COUNTY DRIVE    ›',()=>{id=save.countyCar??id;dispatch()},gold,31)
 ;['CHAMPIONSHIP','TIME TRIAL','RECORDS','HOW TO DRIVE'].forEach((s,i)=>{
 let y=239+i*70
 let fn=[()=>choose(true),()=>choose(false),()=>go('records'),()=>go('help')][i]
 button(38,y,304,58,'',fn,i?slate:gold)
 txt(s,60,y+29,26,i?white:ink,'left',true)
 txt('›',313,y+27,33,i?gray:ink,'center')})
 plate(387,441,564,86,ink)
 button(396,454,185,60,'GYMKHANA',()=>choose(false,true),teal,24)
 button(591,454,166,60,save.mute?'SOUND OFF':'SOUND ON',()=>{save.mute=!save.mute;sound();persist()},slate,22)
 button(767,454,170,60,save.low?'LIGHT GFX':'FULL GFX',()=>{save.low=!save.low;persist()},slate,22)
 button(805,360,132,58,recording?'REC':'DEV',openDev,recording?red:ink,22)
 if(!storage)txt('SAVING UNAVAILABLE',685,34,22,red)
 }else if(page==='garage'){
 header(gym?'GYMKHANA   /   ALDER FALLS':cup?'CHAMPIONSHIP':'TIME TRIAL',home)
 cars.forEach((v,j)=>{
 let x=36+j*300,q=j===id
 button(x,106,282,310,'',()=>{id=j},slate)
 if(q){box(x+10,106,272,5,gold);plate(x,359,282,57,gold)}
 txt('0'+(j+1),x+19,144,18,q?gold:gray)
 txt(v[0],x+141,145,34,q?gold:white,'center',true);car(j,x+141,260,-.58,212)
 txt(v[1]+'    /    '+displaySpeed(v[2])+' '+unit(),x+141,335,22,gray,'center')
 txt(['AGILE','STABLE','POWERFUL'][j],x+141,387,22,q?ink:teal,'center')})
 button(36,439,424,76,'DRIVING SETUP',()=>go('setup'))
 button(476,439,442,76,gym?'FREE DRIVE   >':'CONTINUE   >',()=>gym?start():go('select'),gold,32)
 }else if(page==='setup'){
 header('DRIVING SETUP',()=>go('garage'))
 ;[['manual','TRANSMISSION','AUTOMATIC','SEQUENTIAL'],['raw','TRACTION + STABILITY','ON','OFF'],['auto','AUTO GAS (RALLY)','OFF','ON'],['tips','CORNER SPEED GUIDE','OFF','ON']].forEach(([k,t,a,b],j)=>{
 txt(t,44,143+j*79,26,white)
 for(let q=0;q<=1;q++)button(410+258*q,110+j*79,246,65,q?b:a,()=>{save[k]=!!q;persist()},!!save[k]===!!q?gold:slate,23)})
 button(36,440,432,74,'TOUCH CONTROLS',()=>{returnTo='setup';go('touch')},gold)
 button(490,440,430,74,'DONE',()=>go('garage'),teal)
 }else if(page==='touch'){
 header('TOUCH CONTROLS',()=>go(returnTo))
 txt('STEER',40,139,25,gold)
 txt('Tap to nudge, hold to turn, or slide along the steering bar.',214,139,24)
 txt('THROTTLE',40,211,25,gold)
 txt('Tap GAS for full power. Tap or drag the gauge to adjust.',214,211,24)
 txt('STEERING RESPONSE',40,302,26)
 ;['GENTLE','NORMAL','QUICK'].forEach((v,i)=>button(332+201*i,268,189,68,v,()=>{save.response=i;persist()},(save.response??1)===i?gold:slate))
 txt('BRAKE',40,390,25)
 for(let j=0;j<2;j++)button(210+204*j,356,194,70,j?'ANALOG':'FULL',()=>{save.analog=!!j;persist()},!!save.analog===!!j?gold:slate,23)
 button(643,356,289,70,'SPEED    /    '+unit(),()=>{save.metric=!save.metric;persist()},slate,23)
 button(36,443,886,71,'DONE',()=>go(returnTo),teal)

 }else if(page==='select'){
 header(cup?'RALLY BRIEFING':'PICK A STAGE',()=>go('garage'))
 stages.forEach((s,j)=>{button(36,112+94*j,368,82,'0'+(j+1)+'    /    '+s[0],()=>{if(!cup)st=j},j===st?gold:slate)})
 txt(cup?'ALL THREE STAGES IN ORDER':'SINGLE STAGE',36,433,25,teal)
 txt(c[0]+'    /    '+(save.manual?'SEQ':'AUTO')+'    /    '+(save.raw?'NO TC':'TC'),36,481,28,white,'left',true)
 plate(430,112,492,283,slate);txt(r[1]+'    /    '+r.len+' M    /    +'+Math.round(r.climb)+' M',463,151,27)
 txt(features[st].filter(f=>f[2]==='JUMP').length+' JUMPS    /    BUMPS'+(st===1?'':'    /    RUTS'),463,183,18,gray)
 ;['GOLD','SILVER','BRONZE','PERSONAL BEST'].forEach((s,j)=>{
 let col=[gold,white,'#e49d74',teal][j];txt(s,463,226+43*j,24,col);txt(fmt(j===3?save[st+'-'+id]:r[4]*[1,1.11,1.25][j]),881,226+43*j,27,col,'right')})
 button(430,409,492,98,'START   >',start,gold,38)
 }else if(page==='race'){
 if(gym)townView();else{
 world(pos,off)
 plate(14,12,294,105,glass)
 txt(fmt(Math.max(.01,time+penalty)),30,45,38,white,'left',true)
 txt(Math.ceil(r.len-pos)+' M LEFT',30,83,20,gray)
 box(28,103,165,4,slate);box(28,103,165*pos/r.len,4,teal)
 button(849,12,96,81,'II',()=>go('pause'),ink,35)
 let j=r.turns.findIndex(b=>b[1]>pos)
 if(j>=0){
 let [a,b,k,e]=r.turns[j],d=Math.max(0,Math.ceil(a-pos)),n=r.turns[j+1]
 let grade=Math.max(e,Math.abs(k))
 if(d<260){
 plate(365,12,150,88,glass);txt(call(k),440,39,36,grade>3?gold:teal,'center',true)
 txt(d?d+' M':e>Math.abs(k)?'TIGHTENS':e<Math.abs(k)?'OPENS':'HOLD',440,79,21,white,'center')
 if(n&&n[0]-pos<220){plate(522,12,117,88,glass);txt(call(n[2]),580,39,28,gold,'center');txt(n[0]-b<22?'INTO':Math.ceil(n[0]-pos)+' M',580,77,20,white,'center')}
 if(save.tips){
 let v=Math.round(3.6*Math.sqrt(.62*surface[st]*9.81*radius[grade]*r.grip[Math.floor((a+b)*.5)]))
 v=Math.min(v,Math.floor(c[2]*3.6))
 plate(365,102,150,32,glass);txt('GUIDE   '+displaySpeed(v/3.6)+' '+unit(),440,118,18,speed*3.6>v+6?gold:teal,'center')}}}
 let m=Math.floor(pos),zone=r.zone[m],next=sections[st].find(a=>a[0]>pos&&a[0]-pos<135)
 let hazard=features[st].find(e=>e[1]>=pos&&e[0]<pos+115)
 let warning=air?'AIR   '+air.toFixed(1)+' M':hazard?hazard[2]+(hazard[0]>pos?'   '+Math.ceil(hazard[0]-pos)+' M':''):zone||(next?next[2]+'   '+Math.ceil(next[0]-pos)+' M':r[1])
 if(hazard||zone||next||air){plate(14,121,185,39,glass);txt(warning,29,140,21,hazard||air?gold:teal)}
 }
 plate(745,save.fps?146:177,200,save.fps?134:103,glass)
 txt(displaySpeed(gym?Math.hypot(speed,side):speed),759,217,52,white,'left',true)
 txt(unit(),837,222,18,gray);txt(gym&&reverse?'R':(save.manual?'M':'D')+gear,930,217,33,rpm>6800?red:teal,'right')
 box(761,255,167,7,slate);box(761,255,167*Math.min(1,rpm/7500),7,rpm>6800?red:gold)
 let feel=gym&&powerSlide>.55&&Math.abs(side)>1&&Math.abs(yawRate)>1?'DONUT':powerSlide>.32&&Math.abs(side)>1.1?'DRIFT':air?'AIRBORNE':compression>.45?'LANDING':!gym&&Math.abs(off)>r.width[Math.floor(pos)]-.85?'OFF ROAD':drift>.24?'HANDBRAKE':slipPower>.1?'WHEELSPIN':Math.abs(rearSlip)>.12?'OVERSTEER':Math.abs(frontSlip)>.125&&speed>7&&Math.abs(yawRate)*speed<.85*surface[st]*9.81?'UNDERSTEER':'GRIP'
 if(feel!=='GRIP'||damage>.005){
 plate(14,283,270,46,glass);txt(feel,30,306,21,gold)
 txt(gym?Math.round(county?Math.atan2(Math.abs(side),Math.max(1,speed))*57.3:driftAngle)+'°':'DMG '+Math.round(100*damage)+'%',265,306,20,damage>.25?red:white,'right')}
 if(save.manual&&!(gym&&reverse)){
 button(14,182,141,88,'−',()=>shift(gear-1),slate,45)
 button(165,182,143,88,'+',()=>shift(gear+1),slate,45)}

 if(count>-.7){plate(423,150,114,100,glass);txt(count>0?Math.ceil(count):'GO',480,200,66,teal,'center',true)}
 if(flash>0){plate(335,144,290,52,glass);txt(msg,480,170,24,gold,'center')}
 drivePad()
 if(recording)button(342,county&&!gym?421:453,119,53,logbook.n-lastFlag<120?'FLAGGED':'FLAG',()=>{lastFlag=logbook.n;trace('FLAG')},red,20)
 if(county)navHud()
 if(!gym)drawRoute(r)
 if(save.fps)txt((fps===null?'--':fps)+' FPS',843,169,21,fps===null?gray:fps>=55?teal:fps>=40?gold:red,'center')
 }else if(page==='pause'){
 header('PAUSED',()=>go('race'));
 txt((county?towns[place]+'    /    $'+(save.cash||0):gym?'ALDER FALLS    /    BEST '+(save['slide'+id]||0):r[0]+'    /    '+r[1])+'     •     '+Math.round(rpm)+' RPM',36,520,18,gray)
 if(save.fps&&fps!==null)txt('P95  '+p95+' MS   /   '+Math.round(renderScale*100*save.low||100)+'%',356,51,17,teal,'right')
 button(364,23,202,61,'CONTROLS',()=>{returnTo='pause';go('touch')},gold)
 button(579,23,153,61,'DEV',openDev,teal)
 button(36,117,432,82,'RESUME',()=>go('race'),gold)
 button(36,215,432,82,county?(job?'ABANDON JOB':'JOB BOARD'):gym?'RESET TOWN':'RESTART STAGE',county?dispatch:start)
 button(36,313,432,82,gym?'RESPAWN':count>0?'BACK TO COUNTDOWN':'RECOVER   +3 SEC',()=>count>0?go('race'):recover())
 button(36,411,432,82,county?'MAIN MENU':gym?'LEAVE TOWN':'ABANDON EVENT',home,red)
 ;[[gym?'north':'auto',gym?'NORTH UP':'AUTO GAS'],['mute','MUTE'],['low','LIGHT GRAPHICS'],['fps','FPS COUNTER']].forEach(([k,s],j)=>button(490,117+98*j,432,82,s+(save[k]?'   ON':'   OFF'),()=>{save[k]=!save[k];persist();sound()},save[k]?teal:slate))
 }else if(page==='result'){
 header(r[0]);if(logbook)button(755,19,169,58,'DEV',openDev,teal);let t=scores[st]
 txt(t<=r[4]?'GOLD':t<=r[4]*1.11?'SILVER':t<=r[4]*1.25?'BRONZE':'FINISH',38,151,58,gold,'left',true)
 txt(fmt(t),38,223,60);txt('IMPACTS   '+hits+'    /    SPINS   '+spinCount+'    /    PENALTY   +'+penalty+' SEC',38,301,28)
 txt('PEAK   '+displaySpeed(peak)+' '+unit()+'       DAMAGE   '+Math.round(damage*100)+'%',38,264,21,gray);txt(pb?'NEW PERSONAL BEST':'BEST   '+fmt(save[st+'-'+id]),38,360,26,teal)
 car(id,709,265,-.52,326)
 if(cup)button(38,429,884,82,'STANDINGS   >',()=>go('cup'),gold)
 else{button(38,429,420,82,'MAIN MENU',home);button(475,429,447,82,'RETRY',start,gold)}
 }else if(page==='cup'){
 let board=table();header(st===2?(board[0][0]==='YOU'?'SERIES CHAMPION':'FINAL STANDINGS'):'STANDINGS')
 board.forEach(([s,t],i)=>{let you=s==='YOU';box(38,97+i*53,884,48,you?gold:slate);txt((i+1)+'     '+s,56,121+i*53,26,you?ink:white);txt(fmt(t),897,121+i*53,26,you?ink:white,'right')})
 button(38,437,884,74,st===2?'MAIN MENU':'NEXT    /    '+stages[st+1][0],()=>{if(st===2)home();else{st++;start()}},gold)
 }else if(page==='records'){
 header('RECORDS',home)
 cars.forEach((v,i)=>txt(v[0],377+205*i,137,26,gold,'center'))
 stages.forEach((r,j)=>{txt(r[0],38,210+j*74,29);cars.forEach((v,i)=>txt(fmt(save[j+'-'+i]),377+205*i,210+j*74,28,teal,'center'))})
 txt('BEST CHAMPIONSHIP    '+fmt(save.cup),38,460,33,gold)
 }else{
 header('HOW TO DRIVE',home)
 ;['Tap or hold the arrows. Slide to steer. Tap GAS or drag its gauge to set power.','Drift: turn, tap E-BRAKE, then get on GAS and countersteer. Lift to exit.','Brake before turning. E-BRAKE locks the rear. Release it before adding power.','L / R indicate direction. 5 is fast, 1 is tight and HP means hairpin. Watch for ice.','Choose driving setup in the garage. Sequential uses the + and - paddles.','Impacts reduce power until the next stage. Recovery costs 3 seconds.','Donuts: hold GAS and full lock. Exit cleanly to bank points in Gymkhana.','Slow before chevrons. Land straight. Ease off over bumps and avoid deep ruts.'].forEach((s,i)=>txt(s,40,125+i*51,23,i%2?white:teal))
 }}
function locate(e){let a=cv.getBoundingClientRect(),x=(e.clientX-a.left)*960/a.width,y=(e.clientY-a.top)*540/a.height
 return {x,y,fn:zones.find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)?.fn}}
function control(e,p){
 const prev=fingers.get(e.pointerId),prior=prev?.name
 const left=prev?prev.left:p.x<360
 const v=prev||{left,x:p.x,y:p.y,drag:false}
 let name,level=1
 if(left&&(prior||p.y>=326)){
 // A small movement threshold separates a hold from intentional scrubbing.
 if(!prior){v.x=p.x;v.drag=p.y>=440||Math.abs(p.x-161)<=14}
 if(Math.abs(p.x-v.x)>10)v.drag=true
 if(v.drag){
 name='wheel'
 let raw=clamp((p.x-161)/119,-1,1)
 level=Math.sign(raw)*Math.max(0,Math.abs(raw)-.045)/.955
 }else name=v.x<161?'left':'right'
 }else if(!left&&p.x>=636&&(p.y>=(prior?257:285)||prior==='gas')){
 if(p.x>=(prior==='gas'?790:prior==='brake'||prior==='hand'?806:798)){
 name='gas'
 if(prior!=='gas'){v.y=p.y;v.drag=false}
 if(p.x>=881||Math.abs(p.y-v.y)>10)v.drag=true
 if(v.drag)level=clamp((493-p.y)/170,0,1)
 else if(!gym&&save.auto)level=0
 }else{
 name=p.y<(prior==='hand'?385:prior==='brake'?(save.analog?350:372):379)?'hand':'brake'
 if(name==='brake'&&save.analog)level=clamp((506-p.y)/101,0,1)
 }}
 v.name=name;v.level=level
 if(!prev)fingers.set(e.pointerId,v)
 if(recording)trace(prev?'MOVE':'DOWN',e,p)}
cv.onpointerdown=e=>{e.preventDefault();let old=page;advance(e.timeStamp);if(old!==page)return;sound();cv.setPointerCapture(e.pointerId);let p=locate(e)
 if(typeof p.fn==='function'){if(recording&&page==='race')trace('BUTTON',e,p);p.fn();draw()}else if(page==='race')control(e,p)}
cv.onpointermove=e=>{
 if(!fingers.has(e.pointerId))return
 advance(e.timeStamp)
 if(fingers.has(e.pointerId))control(e,locate(e))}
cv.onpointercancel=cv.onpointerup=cv.onlostpointercapture=e=>{advance(e.timeStamp);if(recording&&fingers.has(e.pointerId))trace(e.type||'pointerup',e,locate(e));fingers.delete(e.pointerId)}

window.oncontextmenu=e=>e.preventDefault()
function pause(){fingers.clear();if(page==='race')go('pause');if(vol)vol.gain.value=lastVolume=0}
window.onblur=pause;document.onvisibilitychange=()=>{if(document.hidden)pause()}
atlas.onload=()=>dirty=true
document.fonts.load('24px Race').then(()=>dirty=true);document.fonts.load('24px Fast').then(()=>dirty=true)
let last=0,acc=0,epoch=0,frames=0,lastTone=0,lastHz=0,lastVolume=0
// Process the previous input up to this event, even between two paints.
function advance(t){
 if(!Number.isFinite(t)||t<=last||t>1e11)return
 let span=Math.min(.35,(t-last)/1000)
 last=t
 if(page!=='race')return
 acc+=span
 let b=input('brake'),h=held('hand'),gas=input('gas')
 if(!gym&&save.auto&&!b&&!h){
 let touched=false
 for(let v of fingers.values())if(v.name==='gas')touched=true
 if(!touched)gas=1
 }
 while(acc>=1/120&&page==='race'){acc-=1/120;touchDrive(gas,b,h)}
}
function frame(t){
 if(recording&&page==='race')frameLog(t)
 advance(t)
 if(page==='race'){
 if(vol){
 let volume=save.mute?0:shiftTime>0?.03:.045+.059*throttle
 if(lastVolume!==volume)vol.gain.value=lastVolume=volume
 let hz=(rpm/60)*(id===2?2:1.5)
 if(volume&&t-lastTone>=24&&(Math.abs(hz-lastHz)>.3||t-lastTone>80)){
 if(tireGain){
 tireGain.gain.setTargetAtTime(air?0:Math.min(1.4,powerSlide*1.05+Math.abs(rearSlip)*.75),audio.currentTime,.065)
 tireFilter.frequency.setTargetAtTime(480+wheelExcess*54+speed*13,audio.currentTime,.08)}
 exhaust.frequency.setTargetAtTime(hz*.5,audio.currentTime,.039);exhaustLevel.gain.setTargetAtTime(.18+.38*throttle,audio.currentTime,.04);lastTone=t;lastHz=hz;engine.frequency.setTargetAtTime(hz,audio.currentTime,.022)}}
 pacing(t)
 draw()
 }else if(dirty)draw()
 requestAnimationFrame(frame)}
// Alder Falls. Metres east and south, yaw measured clockwise from north.
let gym=false,tx=130,ty=138,camYaw=0,reverse=false,street=null,mini=null
let obstacles=[],rubber=[],smoke=[],cones=[],lastMark=0,contact=0
const TW=260,TH=232,ppm=7
// Decode on entry to the Gymkhana garage, never during normal rally play.
let townArt=null,townOverview=null
function preloadTown(){
 if(townArt)return
 townArt=new Image();townOverview=new Image()
 townArt.src='alder.png';townOverview.src='overview.png'
}
function prepareTown(){
 obstacles=[];cones=[];if(mapId){paintTown();return}
 if(townArt&&townArt.naturalWidth===TW*ppm&&townOverview.naturalWidth===151){
  const map={"solids":[{"x":126,"y":111,"w":8,"h":8},{"x":29,"y":29,"w":34,"h":22},{"x":91,"y":29,"w":26,"h":19},{"x":143,"y":28,"w":25,"h":22},{"x":198,"y":29,"w":30,"h":21},{"x":30,"y":76,"w":16,"h":21},{"x":51,"y":77,"w":15,"h":19},{"x":30,"y":132,"w":35,"h":19},{"x":91,"y":181,"w":25,"h":21},{"x":145,"y":183,"w":25,"h":17},{"x":28,"y":183,"w":11,"h":4},{"x":56,"y":196,"w":11,"h":4},{"x":193,"y":183,"w":11,"h":4},{"x":215,"y":194,"w":11,"h":4},{"x":193,"y":200,"w":11,"h":4},{"x":29.55,"y":52.55,"w":0.9,"h":0.9},{"x":42.55,"y":52.55,"w":0.9,"h":0.9},{"x":54.55,"y":52.55,"w":0.9,"h":0.9},{"x":63.55,"y":52.55,"w":0.9,"h":0.9},{"x":92.55,"y":52.55,"w":0.9,"h":0.9},{"x":109.55,"y":52.55,"w":0.9,"h":0.9},{"x":146.55,"y":52.55,"w":0.9,"h":0.9},{"x":161.55,"y":52.55,"w":0.9,"h":0.9},{"x":200.55,"y":52.55,"w":0.9,"h":0.9},{"x":221.55,"y":52.55,"w":0.9,"h":0.9},{"x":26.55,"y":81.55,"w":0.9,"h":0.9},{"x":67.55,"y":81.55,"w":0.9,"h":0.9},{"x":26.55,"y":92.55,"w":0.9,"h":0.9},{"x":67.55,"y":92.55,"w":0.9,"h":0.9},{"x":26.55,"y":134.55,"w":0.9,"h":0.9},{"x":67.55,"y":134.55,"w":0.9,"h":0.9},{"x":26.55,"y":146.55,"w":0.9,"h":0.9},{"x":67.55,"y":146.55,"w":0.9,"h":0.9}],"cones":[{"x":106,"y":90},{"x":106,"y":140},{"x":154,"y":90},{"x":154,"y":140},{"x":217,"y":81},{"x":208,"y":91},{"x":217,"y":101},{"x":208,"y":111},{"x":217,"y":121},{"x":208,"y":131},{"x":217,"y":141},{"x":208,"y":151}]}
  street=townArt;mini=townOverview;obstacles=map.solids;cones=map.cones
 }else paintTown()
}
function townStart(fresh){
 resetBody();resetChain();receipt=0;time=pos=off=damage=0;tx=121;ty=138;heading=camYaw=0;reverse=false;contact=lastMark=0;smoke=[]
 loadPlace();if(!street)prepareTown()
 if(fresh){rubber=[];for(let cone of cones)cone.down=false}
 count=-1;flash=0;go('race')}
function paintTown(){
 street=document.createElement('canvas');street.width=TW*ppm;street.height=TH*ppm
 let ctx=street.getContext('2d',{alpha:false})
 ctx.scale(ppm,ppm)
 function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 function shape(c,...p){ctx.fillStyle=c;ctx.beginPath();for(let i=0;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);ctx.fill()}
 function disc(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
 function ring(x,y,r,w,c){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke()}
 function label(s,x,y,z,c){ctx.font='bold '+z+'px sans-serif';ctx.textAlign='center';ctx.fillStyle=c;ctx.fillText(s,x,y)}
 function wall(x,y,w,h){obstacles.push({x,y,w,h})}
 const tar='#464e59',lane='#f4c863',chalk='#d8d9c9',concrete='#979992',lawn='#768d52'
 if(!mapId){
 rect(0,0,TW,TH,lawn)
 for(let j=0;j<4000;j++)rect(hash(j)%260,hash(j+8)%232,.75,.49,j%2?'#93a65b':'#617746')
 // A block grid around a paved market square, with a riverfront loop.
 for(let x of [16,78,182,244]){
 rect(x-10,0,20,232,concrete);rect(x-8,0,16,232,tar)
 for(let y=4;y<230;y+=7)rect(x-.09,y,.18,3.4,lane)}
 for(let y of [16,65,168,216]){
 rect(0,y-10,260,20,concrete);rect(0,y-8,260,16,tar)
 for(let x=4;x<258;x+=7)rect(x,y-.09,3.4,.18,lane)
 for(let x of [16,78,182,244]){
 rect(x-8,y-10,16,20,tar)
 for(let a=-1;a<=1;a+=2)for(let t=-6;t<=6;t+=1.65){
 rect(x+t,y+11*a,.78,2.65*a,chalk);rect(x+11*a,y+t,2.65*a,.78,chalk)}}}
 rect(122,6,16,220,tar)
 for(let y=26;y<210;y+=7)rect(129.9,y,.2,3,lane)
 rect(77,63,105,108,tar)
 rect(3,107,254,17,tar)
 rect(86,73,88,86,'#555b62')
 for(let i=0;i<9;i++){
 rect(86+i*11,73,.07,86,'#393e44');rect(86,73+i*10.7,88,.07,'#393e44')}
 for(let x of [89,170])for(let y=79;y<153;y+=4){
 rect(x,y,6.6,.14,chalk);rect(x,y,.14,3.95,chalk)}
 ring(130,115,28,.25,chalk);ring(130,115,27.35,.12,chalk)
 ring(130,115,11,.35,lane);ring(130,115,10.35,.15,lane)
 disc(130,115,5.7,concrete);disc(130,115,5.1,'#334253')
 disc(130,115,4.48,'#49a9ae');disc(130,115,3.8,'#74d4c3')
 disc(130,115,1.8,chalk);disc(130,115,1.1,'#347f96')
 wall(126,111,8,8)
 for(let i=0;i<38;i++){let a=i*Math.PI/19
 disc(130+5.48*Math.cos(a),115+5.48*Math.sin(a),.33,i%2?red:white)}
 label('MARKET',130,94,3.3,chalk)
 label('ALDER FALLS',130,149,3.2,chalk)
 for(let x of [106,154])for(let y of [90,140]){
 ring(x,y,5.6,.15,lane);ring(x,y,4.9,.1,lane)
 cones.push({x,y})}
 // Slalom yard and freight apron
 rect(189,74,46,84,'#535b63')
 for(let i=0;i<8;i++){
 let x=i%2?208:217,y=81+i*10
 ring(x,y,2,.15,chalk);cones.push({x,y})
 rect(191,y-1,5,.22,lane);rect(228,y-1,5,.22,lane)}
 label('S L A L O M',211,77,2.4,chalk)
 rect(25,177,44,29,tar);rect(32,167,16,49,tar)
 rect(189,177,46,30,'#876d54')
 for(let x=191;x<233;x+=5)rect(x,178,.1,28,'#ae9473')
 for(let i=0;i<5800;i++)rect(hash(i*41)%260,hash(i+179)%232,.1+(i%4)*.06,.11,i%2?'#ffffff16':'#090f1926')
 }
 function roof(x,y,w,h,c,s=''){
 wall(x,y,w,h)
 rect(x+1.35,y+1.9,w+.8,h+.5,'#14223260');rect(x-.4,y-.4,w+.8,h+.8,'#273644')
 rect(x,y,w,h,c);rect(x,y,w,h*.49,'#ffffff24')
 shape('#10273443',x,y,x+w*.25,y+h*.5,x,y+h)
 shape('#18253966',x+w,y,x+w*.75,y+h*.5,x+w,y+h)
 for(let i=1;i<w;i+=1.2)rect(x+i,y,.08,h,'#18253030')
 rect(x,y+h*.5,w,.28,'#312c36')
 for(let i=2;i<w-1;i+=3.8)rect(x+i,y+h-.3,1.85,.4,white)
 rect(x+2,y+1.5,2.4,2.1,ink);rect(x+1.6,y+1.15,2.4,2.1,'#bbbfbc')
 if(s){rect(x+w*.1,y+h*.31,w*.8,h*.38,ink);label(s,x+w/2,y+h*.58,Math.min(w*.96/s.length,h*.24),white)}}
 if(!mapId){
 roof(29,29,34,22,'#c14f38','DEPOT');roof(91,29,26,19,'#406683','POST')
 roof(143,28,25,22,'#976451','INN');roof(198,29,30,21,'#52647a','MILL')
 roof(30,76,16,21,'#ab4f3b');roof(51,77,15,19,'#537e78')
 roof(30,132,35,19,'#cd833f','GARAGE')
 roof(91,181,25,21,'#578086','CAFE');roof(145,183,25,17,'#a24738','BANK')
 for(let [x,y] of [[28,183],[56,196],[193,183],[215,194],[193,200]]){
 rect(x+1,y+1,11,4,'#36273480');wall(x,y,11,4);rect(x,y,11,4,x%2?red:teal)
 for(let i=.5;i<11;i+=.55)rect(x+i,y,.18,4,'#12253b44')}
 }
 function tree(x,y,r){
 disc(x+1.3,y+1.4,r*1.14,'#10223355');disc(x,y,r,'#164d45')
 disc(x-r*.18,y-r*.17,.83*r,'#35725a');disc(x-r*.36,y-r*.34,.53*r,'#66a460')
 disc(x-r*.48,y-r*.45,.28*r,'#aec364');wall(x-.45,y-.45,.9,.9)}
 if(!mapId){
 for(let x of [30,43,55,64,93,110,147,162,201,222])tree(x,53,2.1)
 for(let y of [82,93,135,147]){tree(27,y,2.25);tree(68,y,2)}
 }
 if(mapId){
 const snow=mapId===2,base=snow?'#cddce3':'#846452',stripe=snow?'#9eb8c8':'#b57e59'
 rect(0,0,TW,TH,base)
 for(let i=0;i<3100;i++)rect(hash(i*5)%260,hash(i+200)%232,1,.55,stripe)
 const lanes=[16,78,130,182,244]
 for(let x of lanes){rect(x-10,0,20,232,concrete);rect(x-8,0,16,232,tar)}
 for(let y of [16,65,115,168,216])rect(0,y-8,260,16,tar)
 for(let x of lanes)for(let y=0;y<232;y+=7)rect(x,y,.17,3,lane)
 for(let y of [16,65,115,168,216])for(let x=0;x<260;x+=7)rect(x,y,3,.17,lane)
 rect(87,124,86,36,tar)
 label(towns[mapId],130,151,4,chalk)
 for(let x of [16,78,130,182,244])for(let y of [16,65,115,168,216]){
 rect(x-7.9,y-7.9,15.8,15.8,tar)
 for(let k=-5;k<6;k+=1.5)rect(x+k,y-11,.78,3,chalk)}
 for(let j=0;j<4000;j++)rect(hash(j*29)%260,hash(j+312)%232,.18,.15,'#ffffff28')
 for(let x of [93,161])for(let y=127;y<157;y+=4)rect(x,y,6,.17,chalk)
 if(snow){
 rect(90,77,80,26,'#9bc4dc')
 for(let i=0;i<30;i++)rect(91+hash(i)%65,78+hash(i+77)%24,10,.2,'#d6f4ff')
 for(let x of [34,52,98,150,204,221])for(let y of [33,86,140,190]){
 if(x>75&&x<180&&y>50&&y<160||x<70&&y===140||x>190&&y===86)continue
 if((x+y)%3)roof(x-6,y-5,14,12,'#e7eff2')
 else tree(x,y,4)}
 roof(32,128,30,18,'#9d5b40','LODGE');roof(193,76,36,21,'#528284','RANGER')
 }else{
 rect(28,76,39,29,'#275466');rect(195,125,38,32,'#275466')
 for(let x of [30,198])for(let j=0;j<5;j++)rect(x+j*7,x===30?76:125,3,19,'#bb9460')
 roof(29,28,35,24,'#a45442','FISH HOUSE');roof(192,29,40,22,'#637989','SHIPYARD')
 roof(29,130,36,22,'#51878c','FERRY');roof(195,182,36,24,'#bb643c','FREIGHT')
 for(let x of [91,144])for(let y of [32,81,187])for(let k=0;k<3;k++){
 let col=['#ba533f','#cf933c','#336d80'][k];rect(x,y+k*6,24,4,col);wall(x,y+k*6,24,4)}
 for(let y of [38,143,192])for(let x of [39,89,168,209])rect(x,y,11,.2,'#fffbd250')
 }
 for(let y of [14,217])ring(130,y,7,.35,lane)
 }
 for(let i=0;i<260;i+=4){
 for(let y of [2,228])rect(i,y,4,2,i%8?red:white)
 if(i<232)for(let x of [2,256])rect(x,i,2,4,i%8?red:white)}
 mini=document.createElement('canvas');mini.width=151;mini.height=135
 mini.getContext('2d').drawImage(street,0,0,151,135)
}
// Untimed Gymkhana. Bank a clean run after straightening out.
let chain=0,cleanTime=0,grace=0,chainAngle=0,bank=0,receipt=0,driftAngle=0
function resetChain(){chain=cleanTime=grace=chainAngle=driftAngle=0}
function scoreSlide(dt,hit){
 receipt-=dt
 driftAngle=Math.atan2(Math.abs(side),Math.max(.1,speed))*57.296
 if(hit||reverse){
 if(chain>20){receipt=1;bank=-1}
 resetChain();return}
 let v=Math.hypot(speed,side)
 if(driftAngle>9&&driftAngle<78&&v>3.6&&Math.abs(yawRate)>.18&&slide){
 cleanTime+=dt;grace=.85
 chainAngle+=yawRate*dt
 chain+=dt*v*Math.min(driftAngle,50)*.4*Math.min(3,1+cleanTime*.2)
 }else if(chain){
 grace-=dt
 if(grace<=0){
 if(cleanTime>.45){
 bank=Math.floor(chain);receipt=1.6
 if(bank>(save['slide'+id]||0)){save['slide'+id]=bank;persist()}}
 resetChain()}}
}
function scoreHud(){
 let active=chain>1,turns=Math.floor(Math.abs(chainAngle)/6.2831853)
 plate(401,12,275,81,glass)
 let label=active?(turns?turns+(turns===1?' ROTATION':' ROTATIONS'):'DRIFT CHAIN'):receipt>0?(bank<0?'IMPACT':'BANKED'):'BEST CHAIN'
 txt(label,418,35,18,gray)
 txt(active?Math.floor(chain):receipt>0?Math.max(0,bank):save['slide'+id]||0,417,65,30,gold,'left',true)
 if(active){
 txt('×'+Math.min(3,1+cleanTime*.2).toFixed(1),650,58,30,teal,'right',true)
 box(413,85,248*grace/.85,3,teal)}
 else txt('PTS',655,63,18,gray,'right')
}
let plume
function smokeSprite(){
 if(plume)return plume
 plume=document.createElement('canvas');plume.width=plume.height=64
 let c=plume.getContext('2d'),fog=c.createRadialGradient(32,32,1,32,32,32)
 fog.addColorStop(0,'#f8faff');fog.addColorStop(.49,'#e8eff9a8');fog.addColorStop(1,'#dbe3ee00')
 c.fillStyle=fog;c.fillRect(0,0,64,64);return plume
}
function moveTown(dt){
 const sin=Math.sin(heading),cos=Math.cos(heading),dir=reverse?-1:1
 let vx=dir*speed*sin+side*cos,vy=-dir*speed*cos+side*sin
 tx+=vx*dt;ty+=vy*dt;heading+=yawRate*dt
 camYaw+=(heading+powerSlide*Math.atan2(side,Math.max(speed,2))*.38-camYaw)*(1-Math.exp(-dt*5.7))
 let bumped=false
 function collide(nx,ny,depth){
 if(depth<=0)return
 tx+=nx*depth;ty+=ny*depth
 let closing=vx*nx+vy*ny
 if(closing<0){vx-=nx*closing;vy-=ny*closing;if(closing<-3)bumped=true}}
 collide(1,0,5.3-tx);collide(-1,0,tx-254.7);collide(0,1,5.3-ty);collide(0,-1,ty-226.7)
 for(let b of obstacles){
 let dx=tx-clamp(tx,b.x,b.x+b.w),dy=ty-clamp(ty,b.y,b.y+b.h)
 if(dx*dx+dy*dy<2.25){let d=Math.hypot(dx,dy)
 if(d>0)collide(dx/d,dy/d,1.5-d)}}
 speed=Math.max(0,dir*(vx*sin-vy*cos));side=vx*cos+vy*sin
 contact-=dt
 if(county){countyStep(dt,bumped);if(!gym||page!=='race')return}else scoreSlide(dt,bumped)
 if(recording&&bumped)trace('IMPACT')
 if(bumped){clearSlip();yawRate*=.4;if(contact<=0){contact=.4;beep(102)}}
 for(let cone of cones)if(!cone.down&&(cone.x-tx)**2+(cone.y-ty)**2<2.3)cone.down=true
 if(slide&&powerSlide>.32&&Math.abs(yawRate)>.2&&lastMark<=0){
 const rear=id===0?1.05:-1.32
 smoke.push([tx+rear*sin,ty-rear*cos,time])
 if(smoke.length>32)smoke.shift()
 }
 if(slide||pedal>.6){
 if(lastMark<=0&&speed>1){rubber.push([tx,ty,heading,printId++,time]);if(rubber.length>240)rubber.shift();lastMark=.04}
 lastMark-=dt}
}
// Build a single retained path for the skid marks. It changes at most 25
// times per second while sliding and is reused when the camera moves.
let printHead=null,printTail=null,printPath=null,printId=0
function paintPrints(half){
 if(!rubber.length)return
 if(printHead!==rubber[0]||printTail!==rubber[rubber.length-1]){
  printHead=rubber[0];printTail=rubber[rubber.length-1]
  let path=new Path2D()
  for(let sign=-1;sign<=1;sign+=2){
   for(let i=0;i<rubber.length;i++){
    let m=rubber[i],s=Math.sin(m[2]),c=Math.cos(m[2])
    let u=m[0]+sign*.81*c-s*1.37,v=m[1]+sign*.81*s+c*1.37
    if(!i||m[4]-rubber[i-1][4]>.07||Math.abs(m[0]-rubber[i-1][0])>3||Math.abs(m[1]-rubber[i-1][1])>3)path.moveTo(u,v)
    else path.lineTo(u,v)}}
  printPath=path}
 g.strokeStyle='#101923aa';g.lineWidth=.26;g.stroke(printPath)
}

function townView(){
 let zoom=clamp(12.8-speed*.135,9,12.8)
 if(Math.min(tx,ty,TW-tx,TH-ty)<595/zoom)box(0,0,960,540,'#24677a')
 g.save();g.translate(480,save.north?270:reverse?215:329);g.scale(zoom,zoom);g.rotate(save.north?0:-camYaw);g.translate(-tx,-ty)
 let half=Math.ceil(595/zoom)
 let left=Math.max(0,Math.floor(tx)-half),top=Math.max(0,Math.floor(ty)-half)
 let w=Math.min(TW-left,2*half+2),h=Math.min(TH-top,2*half+2)
 g.drawImage(street,left*ppm,top*ppm,w*ppm,h*ppm,left,top,w,h)
 for(let cone of cones){
 let {x,y,down}=cone;if(Math.abs(x-tx)>half||Math.abs(y-ty)>half)continue
 box(x-.42,y-.42,.84,.84,ink);box(x-.3,y-.34,down?1.1:.6,.62,red);box(x-.2,y-.18,.38,.34,white)}
 if(county)markers()
 paintPrints(half)
 for(let i=smoke.length-1;i>=0;i-=save.low?2:1){
 let [px,py,born]=smoke[i],age=(time-born)/1.28
 if(age>=1)break
 let d=2.8+age*5
 g.globalAlpha=(save.low?.51:.31)*(1-age)
 g.drawImage(smokeSprite(),px+age*(1.3+Math.sin(born*32))-d*.5,py-age-d*.5,d,d)
 }
 g.restore()
 let angle=heading-camYaw
 if(save.north){
 g.save();g.translate(480,save.north?270:reverse?215:329);g.rotate(heading);car(id,0,0,0,zoom*7.4);g.restore()
 }else car(id,480,reverse?215:329,angle,zoom*7.4)
 plate(14,12,138,126,glass);g.drawImage(mini,20,18,126,113)
 let x=20+tx*126/TW,y=18+ty*113/TH
 g.save();g.translate(x,y);g.rotate(heading);poly(gold,0,-9,-6,6,0,4,6,6);g.restore()
 if(!county&&(chain>1||receipt>0))scoreHud()
 button(849,12,96,81,'II',()=>go('pause'),ink,35)
 button(688,12,151,81,reverse?'DRIVE':'REVERSE',()=>{
 if(Math.hypot(speed,side)>1.5){note('STOP TO SHIFT');return}
 resetSprings();clearSlip();reverse=!reverse;gear=1;speed=side=yawRate=ax=pitchRate=rollG=throttle=pedal=0;fingers.clear()},reverse?gold:slate,22)
}

requestAnimationFrame(frame)
