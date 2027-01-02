'use strict'
const cv=document.querySelector('canvas'),atlas=new Image()
let g=cv.getContext('2d',{alpha:false})
atlas.src='models.png'
const ink='#0c111c',white='#f7fafb',gold='#dbff4a',red='#ff644e',teal='#5fe3d6',gray='#afbdcb',slate='#202c3d',glass='#0c1422e6'
// Stable index is the saved and recorded car ID. Each profile owns its
// chassis, suspension, wheel inertia, steering, sound and surface tuning.
const fleet=[
 {name:'FINCH 16',body:'HOT HATCH',drive:'FWD',top:47,lock:41,wheel:10.6,tone:1.5,
  frame:[1030,2.44,.62,.51,1,135,.98,.68],springs:[1.48,28200,20200,2860,2030,11600,8200,.39]},
 {name:'LYNX RS',body:'SPORT SEDAN',drive:'AWD',top:51,lock:41,wheel:12.7,tone:1.5,
  frame:[1285,2.56,.55,.49,.46,202,1.15,.64],springs:[1.56,35200,30200,3340,2980,15200,11700,.43]},
 {name:'MOOSE V8',body:'MUSCLE COUPE',drive:'RWD',top:57,lock:41,wheel:14.8,tone:2,
  frame:[1400,2.72,.51,.52,0,251,1.33,.62],springs:[1.61,34400,32500,3270,3110,13800,13200,.49]},
 {name:'PIP 10',body:'CITY HATCH',drive:'FWD',top:36.65,lock:43,wheel:8,tone:1.25,grip:[.97,.96,.99],
  frame:[820,2.29,.61,.50,1,48,.82,.67],springs:[1.40,16000,12000,2200,1640,6100,4700,.34]},
 {name:'ASTER LX',body:'COMPACT SEDAN',drive:'FWD',top:49.62,lock:38,wheel:11.4,tone:1.45,grip:[.97,.98,1],
  frame:[1240,2.66,.60,.53,1,95,1.23,.66],springs:[1.52,23000,18000,2950,2120,9400,6800,.43]},
 {name:'BIRCH ESTATE',body:'FAMILY WAGON',drive:'AWD',top:51.86,lock:37,wheel:14,tone:1.6,pivotDamping:.27,grip:[.99,.98,1.03],
  frame:[1620,2.82,.56,.56,.60,132,1.54,.64],springs:[1.58,29000,31000,3540,3230,12300,10300,.5]},
 {name:'MARTEN S',body:'SHORT BED PICKUP',drive:'RWD',top:46.49,lock:39,wheel:16,tone:1.75,pivotDamping:.32,grip:[1,.95,.96],
  frame:[1490,2.86,.59,.66,0,121,1.63,.68],springs:[1.58,30000,34000,3450,2920,11600,8400,.56]},
 {name:'ROCKHOPPER 2',body:'TRAIL 4×4',drive:'4WD',top:40.68,lock:42,wheel:19,tone:1.7,pivotDamping:.59,grip:[1.07,.93,1.08],
  frame:[1630,2.41,.53,.78,.50,121,1.19,.62],springs:[1.61,24000,23000,3220,2900,9100,7600,.61]},
 {name:'SWIFTWATER GT',body:'SPORT HATCH',drive:'AWD',top:57.22,lock:39,wheel:13,tone:1.65,grip:[.96,1.06,.93],
  frame:[1360,2.59,.57,.52,.55,174,1.16,.65],springs:[1.55,34000,30000,3450,2940,14300,11900,.45]},
 {name:'REGENT 6',body:'EXECUTIVE SEDAN',drive:'RWD',top:61.24,lock:36,wheel:15.5,tone:1.8,pivotDamping:.26,grip:[.96,1,.98],
  frame:[1700,2.95,.52,.53,0,183,1.66,.63],springs:[1.62,32000,30000,3660,3370,14500,12200,.54]},
 {name:'ORIOLE HYBRID',body:'FAMILY SEDAN',drive:'FWD',top:48.73,lock:37,wheel:13.5,tone:1.35,hybrid:true,regen:.75,grip:[.97,.98,1],
  frame:[1480,2.79,.58,.51,1,107,1.40,.66],springs:[1.57,25000,20000,3040,2310,11100,8800,.46]},
 {name:'HEARTH XL',body:'SEVEN-SEAT MINIVAN',drive:'FWD',top:47.83,lock:38,wheel:17,tone:1.55,pivotDamping:.27,grip:[.97,.97,.99],
  frame:[1900,3.06,.59,.66,1,149,1.86,.68],springs:[1.67,32000,30000,3850,3280,13800,11200,.6]},
 {name:'LOFT E',body:'ELECTRIC HATCH',drive:'RWD',top:48.28,lock:40,wheel:14,tone:3.4,electric:true,regen:2.25,grip:[.98,1,.99],
  frame:[1530,2.70,.48,.43,0,150,1.25,.60],springs:[1.57,32000,35000,3230,3450,13700,12500,.42]},
 // Utility profiles carry nose, tail and half width in metres for town contact.
 {name:'SPRUCE 4',body:'COMPACT CROSSOVER',drive:'AWD',top:50.07,lock:39,wheel:15,tone:1.52,pivotDamping:.15,grip:[1,.98,1.09],hull:[2.16,2.25,1],
  frame:[1510,2.67,.58,.63,.65,122,1.34,.66],springs:[1.58,27000,24000,3140,2630,11300,8800,.53]},
 {name:'NORTHSTAR',body:'THREE-ROW SUV',drive:'AWD',top:52.30,lock:36,wheel:19,tone:1.7,pivotDamping:.43,grip:[1,.97,1.07],hull:[2.42,2.64,1.08],
  frame:[2110,2.98,.54,.71,.52,193,1.79,.65],springs:[1.70,38000,36000,4210,3810,14900,13200,.67]},
 {name:'GRANITE CREW',body:'CREW CAB PICKUP',drive:'4WD',top:50.07,lock:36,wheel:22,tone:1.92,pivotDamping:.42,grip:[1.07,.94,1.06],hull:[2.72,3.01,1.1],
  frame:[2280,3.69,.57,.76,.45,218,2.38,.67],springs:[1.73,43000,47000,4820,4250,17900,14600,.75]},
 {name:'OX 350',body:'LONG BED TRUCK',drive:'RWD',top:44.26,lock:34,wheel:27,tone:1.38,pivotDamping:.7,grip:[1,.95,.96],hull:[2.86,3.31,1.15],
  frame:[2720,4.07,.60,.81,0,237,2.89,.69],springs:[1.80,54000,68000,5800,5140,21800,16900,.84]},
 {name:'PARCEL 200',body:'PANEL VAN',drive:'FWD',top:43.36,lock:39,wheel:17,tone:1.36,pivotDamping:.3,grip:[1,.95,.98],hull:[2.48,2.71,1.05],
  frame:[1770,3.20,.62,.72,1,104,1.95,.70],springs:[1.65,36000,39000,3900,3220,14800,11800,.71]},
 {name:'TIMBER WOLF',body:'FOUR-DOOR 4×4',drive:'4WD',top:43.81,lock:38,wheel:21,tone:1.75,pivotDamping:.54,grip:[1.09,.93,1.08],hull:[2.3,2.65,1.08],
  frame:[2020,2.97,.52,.80,.50,154,1.65,.62],springs:[1.66,29000,30000,3630,3420,11800,9300,.7]},
 {name:'KESTREL R',body:'LIGHT ROADSTER',drive:'RWD',top:57.22,lock:40,wheel:12,tone:2.25,pivotDamping:0.1,grip:[0.96, 1.06, 0.91],
  frame:[985, 2.32, 0.5, 0.44, 0.0, 128, 1.12, 0.61],springs:[1.49, 28000, 27000, 2440, 2390, 12400, 11800, 0.36]},
 {name:'MERIDIAN GT',body:'GRAND TOURER',drive:'RWD',top:71.08,lock:35,wheel:18,tone:1.35,pivotDamping:0.1,grip:[0.98, 1.07, 0.96],
  frame:[1740, 2.88, 0.51, 0.48, 0.0, 302, 1.75, 0.63],springs:[1.66, 43000, 40000, 3980, 3770, 17300, 14400, 0.42]},
 {name:'FALCON MR',body:'MID-ENGINE SPORTS CAR',drive:'RWD',top:69.74,lock:35,wheel:14,tone:2.15,pivotDamping:0.1,grip:[0.92, 1.09, 0.9],
  frame:[1310, 2.54, 0.43, 0.45, 0.0, 245, 1.31, 0.58],springs:[1.64, 34000, 45000, 2790, 3760, 13600, 15300, 0.34]},
 {name:'BOREAL E',body:'ELECTRIC SPORT SEDAN',drive:'AWD',top:67.50,lock:36,wheel:19,tone:3.8,pivotDamping:0.1,electric:true,regen:2.8,launch:11.5,grip:[0.98, 1.08, 0.96],
  frame:[2070, 2.96, 0.49, 0.41, 0.4, 360, 1.76, 0.63],springs:[1.68, 51000, 53000, 4670, 4810, 19700, 17400, 0.39]},
 {name:'SWITCHBACK',body:'DRIFT COUPE',drive:'RWD',top:59.01,lock:49,wheel:14,tone:1.9,pivotDamping:0.1,ratios:[0,.256,.395,.565,.764,1],grip:[0.96, 0.99, 0.93],
  frame:[1260, 2.57, 0.53, 0.5, 0.0, 205, 1.32, 0.64],springs:[1.55, 34000, 36000, 3020, 2930, 11700, 14900, 0.44]},
 {name:'FIREFLY CLUB',body:'TRACK COUPE',drive:'RWD',top:63.93,lock:34,wheel:13,tone:2.55,pivotDamping:0.1,grip:[0.87, 1.12, 0.86],
  frame:[1140, 2.48, 0.49, 0.42, 0.0, 176, 1.21, 0.61],springs:[1.58, 42000, 44000, 3150, 3280, 17400, 16400, 0.3]}
]
const cars=fleet.map(p=>[p.name,p.drive,p.top])
const frontDrive=()=>fleet[id].drive==='FWD',rearDrive=()=>fleet[id].drive==='RWD'
const allDrive=()=>!frontDrive()&&!rearDrive()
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
// A partially restored WebView store must not feed NaN into steering or navigation.
if(!save||typeof save!=='object'||Array.isArray(save))save={}
for(const key of ['response','place'])if(![0,1,2].includes(save[key]))delete save[key]
if(!Number.isInteger(save.countyCar)||!fleet[save.countyCar])delete save.countyCar
id=save.countyCar??0
// Per-car choices use immutable garage IDs, independent of filters.
const setups=fleet.map((_,i)=>{
 const v=save.builds?.[i]
 return [6,3,3,3].map((n,j)=>Number.isInteger(v?.[j])&&v[j]>=0&&v[j]<n?v[j]:0)
})
save.builds=setups
const compounds=[[1,1,1],[.91,1.075,.85],[1.09,.935,1.13]]
const bodyClass=[1,2,5,1,2,2,4,3,1,2,2,2,1,3,3,4,4,4,3,5,5,5,2,5,5]
function freight(i,haul){
 if(!haul)return 60
 return [180,180,240,320,480,150][bodyClass[i]]
}
function persist(){try{localStorage.setItem('timberlineSim1',JSON.stringify(save))}catch(e){storage=false}}
// Use the lighter racing canvas on the first launch after updating.
function unit(){return save.metric?'KM/H':'MPH'}
function displaySpeed(ms){return Math.round(ms*(save.metric?3.6:2.236936292))}
if(window.location?.hash==='#compat'){save.low=true;save.mute=true}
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
 for(let v of fingers.values()){
 if(v.name===n)level=n==='wheel'?v.level:Math.max(level,v.level)
 if(n==='brake'&&v.name==='gas')level=Math.max(level,v.brake||0)
 }
 return level}
// In-memory flight recorder. Sample after integration, log raw touch changes
// at their event timestamps. No pointer capture outside the driving page.
const fields='tick car stage town county reversedRoad reverse x y heading camera pos offset speed lateralSpeed yawRate gear rpm request axis rack wheelAngle gas brake hand throttle pedal ebrake frontSlip rearSlip frontLoad pitchAccel rollG grip frontFx rearFx frontFy rearFy yawAccel longAccel lateralAccel powerSlide wheelExcess slipPower air loadZ rutForce grade curvature width damage impacts spins countdown lockout shiftTime heldFor flags canvasWidth frameMs simTime angleDemand contact loadFL_N loadFR_N loadRL_N loadRR_N pitchRad rollRad heaveM sideslipRad treadFL treadFR treadRL treadRR payloadKg tireOption springOption brakeOption'.split(' ')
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
 const flags=(save.raw?1:0)|(save.manual?2:0)|(save.auto?4:0)|(save.analog?8:0)|(save.low?32:0)|((save.response??1)<<6)|(save.metric?256:0)
 let m=Math.floor(pos),r=stages[st]
 l.ring.set([k,id,st,gym?(county?place:0):-1,+county,+(!!trip?.d),+(gym&&reverse),tx,ty,heading,camYaw,pos,off,speed,side,yawRate,gear,rpm,requestAxis,axis,steer,angle,+gas,+brake,+hand,throttle,pedal,drift,frontSlip,rearSlip,frontLoad,ax,rollG,mu,fx,rx,fy,ry,yaw,long,lat,powerSlide,wheelExcess,slipPower,air,loadZ,rutForce,gym?0:r.grade[m],gym?0:r.curve[m],gym?0:r.width[m],damage,hits,spinCount,count,lockout,shiftTime,heldFor,flags,cv.width,l.delta,time,steer*steerLimit(Math.hypot(speed,side))*(gym?1.15:1),contact,loads[0],loads[1],loads[2],loads[3],pitch,roll,heave,Math.hypot(speed,side)>.25?Math.atan2(side,speed):0,tread[0],tread[1],tread[2],tread[3],payload,setups[id][1],setups[id][2],setups[id][3]],i)
}
function isSliding(row){return row[44]===0&&(row[41]>.3||(row[13]>4&&Math.abs(row[70])>.116))}
function assemble(seconds=120){
 const ticks=clamp(Math.round(seconds*120),0,LIMIT)
 let l=logbook,first=Math.max(0,l.n-ticks),rows=[],peak=0,sliding=0,opposed=0
 const recent=(a,n)=>{
  const out=[]
  for(let j=n-1;j>=n-a.length;j--){
   const entry=a[j%a.length]
   if(entry[0]<first)break
   out.push(entry)
  }
  return out.reverse()
 }
 let events=recent(l.events,l.ptr),frames=recent(l.frames,l.fc)
 for(let k=first;k<l.n;k++){
 let start=k%LIMIT*fields.length
 let row=new Array(fields.length)
 for(let j=0;j<fields.length;j++)row[j]=Math.round(l.ring[start+j]*100000)/100000
 rows.push(row);peak=Math.max(peak,row[13])
 if(isSliding(row))sliding++
 if(row[18]*row[15]<-.08)opposed++}
 let timings=frames.map(f=>f[2]).filter(x=>x>0).sort((a,b)=>a-b)
 return {format:'Timberline handling 1',version:'3.7.0',hz:120,firstTick:first,totalTicks:l.n,
 chassisSI:chassis.map(([mass,wheelbase,frontFraction,cgHeight],j)=>({mass,wheelbase,frontFraction,cgHeight,track:suspension[j][0]})),created:new Date().toISOString(),cars:cars.map(c=>c[0]),stages:stages.map(r=>r[0]),towns,
 viewport:[window.innerWidth,window.innerHeight,window.devicePixelRatio],
 summary:{seconds:rows.length/120,peakForwardMps:peak,slideSeconds:sliding/120,opposedInputYawSeconds:opposed/120,frameP95ms:timings[Math.floor(.95*timings.length)]||0,framesOver34ms:timings.filter(x=>x>34).length,flags:events.filter(e=>e[2]==='FLAG').map(e=>e[0])},
 units:'SI, radians, right positive. Request before stability, axis after assist, rack normalized. Forces per kg before slide blending. Town -1 means stage. Touch XY in 960x540.',
 flagBits:'1 raw, 2 manual, 4 auto gas, 8 analog brake, 32 light, bits 6-7 response, 256 metric',
 eventColumns:'tick receivedMs type pointer x y control level eventMs',events,frameColumns:'tick rafMs intervalMs',frames,fields,rows}
}
const recentReport=assemble
function steeringText(r){
 let lines=['Timberline '+r.version+' | last '+r.summary.seconds.toFixed(2)+' s | 120 Hz source, 5 Hz overview',
 'Car '+fleet.map((p,j)=>j+' '+p.name).join(' / ')+'. Positive = right. Input and rack in %, angles in degrees.',
 'seconds car mph request assisted rack wheel yawDegPerSec frontSlip rearSlip gas% brake% frameMs hand%']
 for(let j=0;j<r.rows.length;j+=24){
 let v=r.rows[j]
 lines.push([(j/120).toFixed(1),v[1],Math.round(Math.hypot(v[13],v[14])*2.23694),...[18,19,20].map(i=>Math.round(v[i]*100)),...[21,15,28,29].map(i=>Math.round(v[i]*57.296)),Math.round(v[25]*100),Math.round(v[26]*100),v[59],Math.round(v[27]*100)].join(' '))}
 for(const e of r.events)if(e[2].startsWith('IMPACT '))lines.push(((e[0]-r.firstTick)/120).toFixed(2)+'s '+e[2])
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
 if(window.Timberline){
 let saved=false
 try{saved=window.Timberline.saveDownloads(file)}catch{}
 if(saved){tone='Verified in Downloads / Timberline-Handling*.txt / '+size.toLocaleString()+' bytes';dirty=true;return}
 window.Timberline.saveReport(file)
 }
 else{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([file],{type:'text/plain'}));a.download='Timberline-Handling.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
 tone='Use picker / '+size.toLocaleString()+' bytes. Wait for verification.'}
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
 txt(tone||'Save to Downloads or copy the last 30 seconds.',40,392,22,gray)
 button(40,432,251,74,clearAsk?'DELETE?':'CLEAR',()=>{if(!clearAsk){clearAsk=true;return}recording=false;logbook=null;clearAsk=false;tone='Cleared.'},clearAsk?red:slate)
 button(304,432,349,74,'COPY SUMMARY',copySummary,gold,24)
 button(666,432,251,74,'BACK',()=>go(recBack),slate)
}

const finishSheets=new Map()
function paintSheet(k){
 if(!finishSheets.has(k)){
  if(finishSheets.size>=3)finishSheets.delete(finishSheets.keys().next().value)
  const sheet=new Image()
  finishSheets.set(k,sheet)
  sheet.onload=()=>dirty=true
  sheet.src='finish-'+k+'.png'
 }
 return finishSheets.get(k)
}
let garagePage=0,category=0,drivetrain=0
const categories=['ALL','HATCH','FAMILY','SUV','WORK','SPORT']
const drivetrains=['ALL','FWD','RWD','AWD','4WD']
function matches(){
 return fleet.map((v,j)=>j).filter(j=>(!category||category===bodyClass[j])&&
  (!drivetrain||fleet[j].drive===drivetrains[drivetrain]))
}
function filterMenu(){
 header('FIND A VEHICLE',()=>go('garage'))
 const list=matches()
 txt('BODY STYLE',36,128,22,teal)
 txt('DRIVETRAIN',36,264,22,teal)
 categories.forEach((label,j)=>button(36+150*j,154,138,73,label,()=>category=j,category===j?gold:slate,23))
 drivetrains.forEach((label,j)=>button(36+180*j,291,168,73,label,()=>drivetrain=j,drivetrain===j?gold:slate,23))
 txt(list.length?list.length+' OF 25   /   '+(list.includes(id)?fleet[id].name+' SELECTED':'TAP A CARD TO CHANGE VEHICLE'):'NO MATCHES   /   CHANGE A FILTER',36,402,21,list.length?white:red)
 button(36,439,275,76,'CLEAR FILTERS',()=>{category=drivetrain=0},slate,23)
 button(325,439,599,76,list.length?'SHOW '+list.length+' VEHICLE'+(list.length===1?'':'S')+'   ›':'SHOW ALL',()=>{
  if(!list.length)category=drivetrain=0
  go('garage')
 },gold)
}
function workshop(){
 const v=fleet[id],parts=setups[id]
 header('WORKSHOP    /    '+v.name,()=>go('garage'))
 plate(36,110,306,302,slate)
 txt(v.body,189,143,21,teal,'center')
 car(id,189,254,-.63,244)
 txt(v.frame[0]+' KG    /    '+v.drive,189,354,23,white,'center')
 txt(storage?'SAVED ON THIS CAR':'SESSION ONLY',189,387,18,gray,'center')
 const palette=['','#e84534','#2775e4','#25bc94','#f6ba2e','#e3e7ed']
 palette.forEach((color,j)=>{
  let x=361+95*j
  button(x,110,87,64,j?'':'OEM',()=>{parts[0]=j;persist()},parts[0]===j?gold:slate,21)
  if(j)plate(x+7,117,73,50,color)
 })
 ;[['TIRES','STOCK','SPORT','TRAIL'],['SPRINGS','STOCK','SOFT','FIRM'],['BRAKE BIAS','STOCK','REAR +','FRONT +']].forEach(([label,...opts],r)=>{
  const y=192+r*79
  txt(label,362,y+32,20,gray)
  opts.forEach((name,j)=>button(481+149*j,y,141,63,name,()=>{parts[r+1]=j;persist()},parts[r+1]===j?gold:slate,22))
 })
 button(36,439,306,76,'RESTORE STOCK',()=>{parts.fill(0);persist()},slate,23)
 button(361,439,563,76,'DONE   ›',()=>go('garage'),gold)
}
function garageTabs(total=fleet.length){
 const pages=Math.max(1,Math.ceil(total/3))
 button(448,18,86,60,'‹',()=>{garagePage=(garagePage+pages-1)%pages},slate,34)
 txt((garagePage+1)+' / '+pages,588,48,23,teal,'center')
 button(642,18,86,60,'›',()=>{garagePage=(garagePage+1)%pages},slate,34)
}
function go(n){if(n==='records')garagePage=Math.floor(id/3)
 if(n==='garage'){
  if(!['filter','workshop','setup'].includes(page))category=drivetrain=0
  if(!matches().length)category=drivetrain=0
  garagePage=Math.floor(Math.max(0,matches().indexOf(id))/3)
 }
 if(recording){trace('PAGE '+n);logbook.lastFrame=0}if(n==='race')fps=null;previousPaint=frames=slowWindows=goodWindows=0;heldFor=lastDir=0;acc=0;page=n;fingers.clear();if(vol)vol.gain.value=lastVolume=0;dirty=true}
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
const chassis=fleet.map(p=>p.frame)
const surface=[.86,1.13,.55],gearFractions=[0,.295,.45,.616,.798,1]
let heading=0,yawRate=0,ax=0,gear=1,rpm=1000,shiftTime=0,throttle=0,pedal=0,frontSlip=0,rearSlip=0,frontLoad=.55,damage=0,peak=0,spinCount=0,lockout=0,slipPower=0
// Track (m), front/rear wheel rates (N/m), damping (Ns/m),
// roll bar stiffness per axle (Nm/rad), roll radius squared (m²).
const suspension=fleet.map(p=>p.springs)
// Recompute moments only on setup or payload changes, outside the tick loop.
function moments([m,L,f,h,,,iz],i){
 const [t,kf,kr,cf,cr,bf,br,ix]=suspension[i],a=L*(1-f),b=L*f
 return {m,L,f,h,iz,t,ix,k:2*(kf+kr),c:2*(cf+cr),
  kp:2*(kf*a*a+kr*b*b),cp:2*(cf*a*a+cr*b*b),
  kfront:.5*t*t*kf+bf,krear:.5*t*t*kr+br,crf:.5*t*t*cf,crr:.5*t*t*cr}
}
const modes=chassis.map(moments)
let payload=0
function configure(kg=0){
 const v=fleet[id], [,,ride,brakes]=setups[id]
 const frame=v.frame.slice(),spr=v.springs.slice()
 const [m,L,f,h,,,iz]=frame
 if(kg){
  // Cargo sits slightly ahead of the rear axle. Distances measured from front axle.
  const x=L*(bodyClass[id]===4?.94:.87),height=h+.19
  const total=m+kg,dx=x-L*(1-f)
  frame[0]=total
  frame[2]=(m*f+kg*(1-x/L))/total
  frame[3]=(m*h+kg*height)/total
  frame[6]=(m*iz+kg*.14+m*kg/total*dx*dx)/total
  spr[7]=(m*spr[7]+kg*.13+m*kg/total*(height-h)**2)/total
 }
 const rate=[1,.82,1.22][ride]
 for(let j=1;j<=6;j++)spr[j]*=j===3||j===4?Math.sqrt(rate):rate
 frame[7]+=[0,-.035,.035][brakes]
 chassis[id]=frame;suspension[id]=spr;modes[id]=moments(frame,id)
 payload=kg
}
function unload(){
 if(payload){configure();resetSprings();frontLoad=chassis[id][2]}
}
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
 const {m,L,f,h,iz,t,ix,k,c,kp,cp,kfront,krear,crf,crr}=modes[id]
 heaveRate+=dt*(9.81*(verticalG-1)-(k*heave+c*heaveRate)/m)
 heave=clamp(heave+dt*heaveRate,-.12,.12)
 const total=air?0:m*9.81*clamp(1+(k*heave+c*heaveRate)/(m*9.81),.1,1.65)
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
let pitchRate=0,rollG=0
// Four independently integrated tread speeds, in m/s at the contact patch.
// Reflected wheel mass = polar inertia / rolling radius squared.
const tread=new Float64Array(4),tireX=new Float64Array(4)
const wheelMass=fleet.map(p=>p.wheel)
let changing=false,burnout=false,exitWindow=0,exitGrip=0
let primed=false,wheelExcess=0,powerSlide=0,cornerTime=0,spinHold=0,breakaway=0
function clearSlip(){
 exitWindow=exitGrip=0;burnout=false;primed=false;tread.fill(0);tireX.fill(0)
 powerSlide=wheelExcess=spinHold=breakaway=0
}
function slipState(dt,hand,brake){
 const v=Math.hypot(speed,side)
 if(hand&&v>4)breakaway=.62
 else breakaway=Math.max(0,breakaway-dt)
 // A rolling correction must not reactivate the rear brake on a FWD car.
 const aligned=steer*yawRate>=-.08
 if(!save.raw&&frontDrive()&&!aligned)spinHold=0
 const launch=!hand&&gym&&Math.abs(steer)>.79&&throttle>.78&&!brake&&v<12&&
  (save.raw||!frontDrive()||aligned&&(spinHold>0||v<8.5&&exitWindow===0&&steer*side<.8))
 spinHold=clamp(spinHold+dt*(launch?5:-9),0,1)
 const intent=Math.max(spinHold,clamp(breakaway*4,0,1),v<24&&breakaway>0?powerSlide*throttle:0)
 return brake||air?0:intent
}
function lateralScrub(v){return smooth(clamp((Math.abs(v)-6)/7,0,1))}
function contactForce(j,x,delta,drive,limit,stiffness,bite,dt,braking,fast=0){
 // At high lateral speed blend into sliding friction in wheel coordinates.
 // Both forces share one budget, including as longitudinal velocity crosses zero.
 const scrub=lateralScrub(side)
 const track=suspension[id][0],vy=side+x*yawRate
 const ca=Math.cos(delta),sa=Math.sin(delta),mass=chassis[id][0]
 const step=dt*mass/wheelMass[id]
 const redline=cars[id][2]*driveRatio(gear)
 for(let i=j;i<j+2;i++){
  const vx=speed+(i===j?.5:-.5)*yawRate*track
  const rolling=vx*ca+vy*sa,cross=vy*ca-vx*sa
  const cap=capacity[i],fraction=cap/Math.max(limit,1e-6)
  let w=primed?tread[i]:rolling
  const torque=drive*fraction
  const brakeStep=braking*step
  // Implicit linear longitudinal tire stiffness, then the friction limit.
  const stiffnessX=cap*22/Math.max(4,Math.abs(rolling))
  const free=w+step*torque
  let next=(free+step*stiffnessX*rolling)/(1+step*stiffnessX)
  next-=clamp(next,-brakeStep/(1+step*stiffnessX),brakeStep/(1+step*stiffnessX))
  let force=clamp(stiffnessX*(next-rolling),-cap,cap)
  if(braking>0&&Math.abs(free-step*force)<=brakeStep){
   // Locked rubber opposes the actual velocity vector at this contact.
   const scrubLoss=.19*clamp((Math.abs(side)-3)/4,0,1)*clamp((25-Math.hypot(speed,side))/7,0,1)
   const k=cap*(braking>5?.98-scrubLoss:.84)/Math.max(.6,Math.hypot(rolling,cross))
   tireX[i]=-rolling*k;tireY[i]=-cross*k;tread[i]=0
   continue
  }
  let driven=free-step*force
  driven-=clamp(driven,-brakeStep,brakeStep)
  const excess=Math.max(0,driven-rolling)
  if(torque>0&&excess>1.2){
   force*=1-.19*clamp((excess-1.2)/4,0,1)
   driven=Math.min(Math.max(rolling,redline),driven+step*(cap-force))
  }
  let lateral
  if(excess>1.2&&torque>0){
   const rel=driven-rolling,k=.86*cap/Math.max(1,Math.hypot(rel,cross))
   force=k*rel;lateral=-k*cross
  }else{
   const slip=vx<0?-Math.atan2(cross,Math.max(3.6,Math.abs(rolling))):delta-Math.atan2(vy,Math.max(3.6,vx))
   const bound=1.15*Math.sqrt(Math.max(0,cap*cap-force*force))*bite
   const q=stiffness*slip
   const target=bound*((1-fast)*Math.tanh(q)+fast*q/Math.sqrt(1+q*q))
   const alpha=clamp(vx*dt/.34,.32,1)
   lateral=clamp(tireY[i]+alpha*(target-tireY[i]),-bound,bound)
  }
  if(scrub>0){
   const rel=driven-rolling,k=.88*cap/Math.max(1,Math.hypot(rel,cross))
   const change=scrub*(k*rel-force)
   force+=change;lateral+=scrub*(-k*cross-lateral)
   driven=Math.min(Math.max(rolling,redline),driven-step*change)
  }
  tread[i]=driven;tireX[i]=force;tireY[i]=lateral
 }
 return tireY[j]+tireY[j+1]
}
function resetBody(){
 configure(county&&job?.phase?job.kg:0)
 cameraSwing=0
 changing=false
 cornerTime=0
 resetSprings();clearSlip()
 air=vz=compression=slopeZ=rutForce=0;loadZ=1
 heading=yawRate=side=steer=speed=drift=shiftTime=throttle=pedal=frontSlip=rearSlip=lockout=slipPower=0
 gear=1;rpm=1000;frontLoad=chassis[id][2];slide=false;trails=[]
}
function driveRatio(n){return fleet[id].electric?1:(fleet[id].ratios??gearFractions)[n]}
function rpmFor(n){return speed*7500/(driveRatio(n)*cars[id][2])}
function shift(n){
 if(fleet[id].electric||shiftTime>0||n<1||n>5||gear===n)return
 if(rpmFor(n)>7700){note('DOWNSHIFT BLOCKED');return}
 gear=n;shiftTime=.073
}
function recover(){if(gym){if(county&&job&&job.escape&&job.phase){settle(false,'CREW STRANDED');return}townStart(false);return}off=0;resetBody();penalty+=3;note('RECOVERED   +3 SEC');go('race')}
function steerLimit(u){return (.59/(1+.0073*u*u)+.037)*(fleet[id].lock/41)}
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
 axis=clamp(-yawRate*.85-clamp(beta,-.095,.095)*(rearDrive()?-.22:1.18)+1.6*(beta-clamp(beta,-.095,.095)),-.29,.29)}
 drive(axis,gas,brake,hand)}
function drive(axis,gas,brake,hand){
 const dt=1/120,r=stages[st],c=cars[id]
 if(recording&&(count>0||lockout>0))sample(axis,gas,brake,hand)
 if(count>0){let m=Math.ceil(count);count-=dt;if(Math.ceil(count)<m)beep(count<=0?1040:520);return}
 count-=dt;time+=dt;flash-=dt
 if(county&&job&&job.phase){
 elapsed+=dt;remaining-=dt
 if(remaining<=0){settle(false,'TIME EXPIRED');return}}
 if(lockout>0){lockout-=dt;return}
 const [mass,L,front,,split,power,inertia,bias]=chassis[id]
 const a=L*(1-front),b=L*front,curvature=gym?0:road(pos)
 if(gym&&changing){
  if(Math.hypot(speed,side)<.45)engageDirection()
  else {gas=0;brake=1}
 }
 let rate=axis===0||axis*steer<0?44:32
 steer+=clamp(axis-steer,-dt*rate,dt*rate)
 throttle+=clamp((hand&&!(gym&&frontDrive())?0:Number(gas))-throttle,-dt*28,dt*24)
 pedal+=clamp(Number(brake)-pedal,-dt*23,dt*18)
 drift+=clamp(Number(hand)-drift,-dt*10,dt*30)
 shiftTime=Math.max(0,shiftTime-dt)
 // Prevent stationary brake torque from turning a parked car.
 if(!speed&&Math.abs(side)<.01&&Math.abs(yawRate)<.01&&pedal>.2&&!throttle&&!air){
  side=yawRate=frontSlip=rearSlip=slipPower=ax=rollG=0
  tireY.fill(0);clearSlip();slide=false;cornerTime=0
  rpm=950
  supportLoads(dt,1,1)
  if(recording)sample(axis,gas,brake,hand,steer*((reverse&&gym) ? .54:steerLimit(0)*(gym?1.15:1)))
  if(gym)moveTown(dt)
  return
 }
 if(gym&&reverse){
 speed=clamp(speed+dt*(throttle*8.4-1-pedal*12-drift*(hand?48:24)),0,15)
 yawRate=-Math.tan(steer*.54)*speed/L;side=0
 tread.fill(-speed);primed=false;rpm=950+speed*420;if(recording)sample(axis,gas,brake,hand,steer*.54);moveTown(dt);return}
 // Brake stand. Hold the non-driven axle and spin the driven pair.
 // The Lynx opens its front coupling here, leaving the front brakes free.
 if(!air&&!hand&&pedal>.88&&throttle>.88&&Math.hypot(speed,side)<1.25&&Math.abs(yawRate)<.6){
  burnout=true;gear=1;shiftTime=0;slide=true
  const driven=frontDrive()?0:2,target=c[2]*driveRatio(1)*.96
  const spinSpeed=Math.min(target,Math.max(0,tread[driven])+dt*power*5/wheelMass[id])
  tread.fill(0);tread[driven]=tread[driven+1]=spinSpeed
  tireX.fill(0);tireY.fill(0);primed=true
  speed=side=yawRate=frontSlip=rearSlip=rollG=ax=powerSlide=spinHold=breakaway=0
  wheelExcess=spinSpeed;slipPower=spinSpeed/target;rpm=1350+5850*slipPower
  supportLoads(dt,1,1)
  if(recording)sample(axis,gas,brake,hand,steer*steerLimit(0)*(gym?1.15:1),1)
  if(gym)moveTown(dt)
  return
 }
 burnout=false
 if(fleet[id].electric){gear=1;shiftTime=0}
 else if(!save.manual){
 if(rpmFor(gear)>7040&&gear<5)shift(gear+1)
 else if(gear>1&&rpmFor(gear-1)<(pedal>.15?6100:5480))shift(gear-1)}
 rpm=fleet[id].electric?Math.abs(rpmFor(gear)):Math.max(950+throttle*1350,rpmFor(gear))
 // Split longitudinal demands before limiting each axle's combined force.
 const idx=Math.floor(pos),width=r.width[idx],grade=gym?0:r.grade[idx],vertical=gym?0:(r.grade[idx+5]-r.grade[Math.max(0,idx-5)])*.1
 const verge=clamp((Math.abs(off)-width+.9)/1.4,0,1)
 ground(r,idx,dt)
 const friction=compounds[setups[id][1]][gym?1:st]*(fleet[id].grip?.[gym?1:st]??1)*1.105*(gym?(inValley()?valleySurface():1.07):surface[st]*r.grip[idx]*(1-.44*verge))
 const normal=supportLoads(dt,loadZ*clamp(1+vertical*speed*speed/9.81,.62,1.28),friction)
 const mu=Math.max(.0001,normal*friction)
 let F=Math.max(.00001,capacity[0]+capacity[1]),R=Math.max(.00001,capacity[2]+capacity[3])
 // Assisted power pickup after a handbrake slide. Leave donuts, raw
 // handling, intentional braking and airborne motion alone.
 if(hand||air||save.raw||pedal>.3){
  exitWindow=hand&&!save.raw&&!air&&Math.hypot(speed,side)>3?2:0
  exitGrip=0
 }else{
  exitWindow=Math.max(0,exitWindow-dt)
  const bite=smooth(clamp((throttle-.16)/.74,0,1))*smooth(clamp(exitWindow/.45,0,1))
  exitGrip+=clamp(bite-exitGrip,-dt*10,dt*6)
 }
 // When the car has pivoted past sideways, use total rolling speed
 // to arm pickup. Forward speed alone is negative during a rollback.
 const exitSpeed=exitGrip?Math.hypot(speed,side):0
 const catchSlide=exitGrip*(1-drift)*smooth(clamp((Math.abs(side)-3)/4,0,1))
 const pull=exitGrip*(1-drift)*smooth(clamp((exitSpeed-2)/6,0,1))*
  smooth(clamp((Math.abs(side)-.06*speed)/4,0,1))*clamp(friction,0,1)
 const spin=slipState(dt,hand,brake)*(1-pull)
 const scrub=lateralScrub(side)
 // Active center coupling follows the available load on each axle.
 // Blend out intervention at parking speeds, in the air and during deliberate slides.
 if(steer*cornerTime<0)cornerTime=0
 if(Math.abs(steer)>.55)cornerTime=clamp(cornerTime+steer*dt,-.7,.7)
 else cornerTime-=clamp(cornerTime,-dt*2,dt*2)
 const highway=(!gym&&!save.raw&&!air)?smooth(clamp((speed-10)/12,0,1))*(1-spin)*(1-drift)*smooth(clamp((Math.abs(cornerTime)-.42)/.28,0,1)):0
 // Keep high-speed cornering changes out of deliberate slides.
 const fast=air?0:smooth(clamp((speed-24)/14,0,1))*(1-drift)*(1-exitGrip)*(1-clamp(breakaway*4,0,1))
 const steeringLoad=fast*smooth(clamp(Math.abs(steer)*1.6,0,1))
 const assist=save.raw?0:steeringLoad
 // AWD follows load transfer with the Lynx's 46% front split as the reference.
 const share=fleet[id].drive==='AWD'?clamp(split-.46+.2*.46+.8*frontLoad-.27*spin-.06*assist,.25,.63):split
 let torqueCurve=1-.25*((rpm-5350)/4300)**2
 let driveForce=(shiftTime>0||rpm>7500?0:throttle)*power*1000/mass*torqueCurve/(c[2]*driveRatio(gear)*.72)*(1-.33*damage)
 // Single-speed motor has constant launch torque followed by a power limit.
 const motor=fleet[id]
 if(motor.electric)driveForce=throttle*Math.min((motor.launch??7.2)*(motor.frame[0]/mass),power*1000/(mass*Math.max(1,speed)))*clamp((motor.top-speed)/1.2,0,1)*(1-.33*damage)
 if(motor.hybrid)driveForce+=throttle*1.15*clamp(1-speed/14,0,1)*(1-.33*damage)
 if(!save.raw&&spin<.1){let load=Math.abs(yawRate)*speed/(mu*9.81);driveForce=Math.min(driveForce,Math.min(F/(share||.001),R/(1-share||.001))*clamp(.99-.62*load*load*(1-spin),.21,.99))}
 if(assist)driveForce=Math.min(driveForce,(F+R)*(.99-.85*(rearDrive()?Math.sqrt(assist):assist)))
 if(highway){
 // Reduce driven tire demand as steering builds. Avoid a power spike
 // when yaw rate momentarily falls even though the driver still holds lock.
 const corner=clamp(Math.abs(steer)*1.3,0,1)
 driveForce=Math.min(driveForce,(F+R)*(.99-.80*corner*highway))
 }
 let engineBrake=(1-throttle)*(.34+1.33*rpm/7500+(rearDrive()?-.35:.85)*steeringLoad)*clamp(speed/3,-1,1)
 if(motor.regen!==undefined){
  const lift=motor.regen*(1-throttle)*(1-drift)*smooth(clamp(speed/5,0,1))
  engineBrake=motor.electric?lift:engineBrake+lift
 }
 let request=driveForce*(1-.45*smooth(clamp((pedal-.8)/.2,0,1)))-engineBrake,stop=pedal*11.8*(fleet[id].frame[0]/mass)*(speed<0?-1:1)
 const brakingBias=clamp(bias+.48*(frontLoad-front),.56,.85)
 let fx=request*share-stop*brakingBias,rx=request*(1-share)-stop*(1-brakingBias)
 slipPower=Math.max(0,fx/F-1,rx/R-1)
 fx=clamp(fx,-.94*F,F*(.98+.12*spin));rx=clamp(rx,-R*.93,R*(.98+.48*spin))
 // Leave room for lateral force under power instead of saturating the front axle.
 let demand=clamp(Math.abs(steer)*1.6,0,1)*clamp(speed/8,0,1)
 if((!save.raw||spin>0)&&fx>0)fx=Math.min(fx,F*(.98-(.71-(allDrive()?.18:.66)*spin)*demand))
 // Leave some front grip for trail braking when assists are enabled.
 if(!save.raw&&fx<0&&pedal>0)fx=Math.max(fx,-F*(.94-.18*demand))
 // Reserve rear grip as slip builds on corner exit. Raw mode allows power oversteer.
 if(!save.raw&&rx>0&&spin<.1)rx=Math.min(rx,R*(.98-.54*(1-spin)*clamp(Math.abs(rearSlip)*8+Math.abs(yawRate)*speed/(mu*9.81)*.52,0,1)))
 // Ease lock when momentum carries the nose backwards during a handbrake turn.
 const unwind=.76*drift*clamp((-speed-Math.abs(side))*1.1,0,1)
 let angle=(1-unwind)*steer*steerLimit(Math.hypot(speed,side))*(1-spinHold*(frontDrive()?.56:rearDrive()?.39:0))*(gym?1.15:1)
 // Slightly quicker response at small requests. Ease off excess lock
 // as front slip builds instead of pushing through the grip limit.
 const slipAngle=Math.abs(frontSlip)
 angle*=1+fast*.09*(1-Math.abs(steer))-.30*assist*smooth(clamp((slipAngle-.055)/.095,0,1))
 let u=Math.max(3.6,speed)
 frontSlip=Math.hypot(speed,side)<.1?0:angle-Math.atan2(side+a*yawRate,u)
 rearSlip=-Math.atan2(side-b*yawRate,u)
 const slope=[10,15,8][st]
 const bite=clamp(Math.hypot(speed,side)/2,0,1)
 // A front-drive pivot uses rear brake drag at full throttle and lock.
 const rearBrake=Math.max(drift*38,frontDrive()?spinHold*clamp((Math.hypot(speed,side)-3)*.4,0,1)*5:0)
 let fy=contactForce(0,a,angle,fx,F,slope*(1.10+.22*demand),bite,dt,0,fast)
 let ry=contactForce(2,-b,0,rx,R,slope*1.42,bite,dt,rearBrake,fast)
 primed=true
 fx=tireX[0]+tireX[1];rx=tireX[2]+tireX[3]
 wheelExcess=Math.max(0,Math.max(...tread)-Math.hypot(speed,side))
 rpm=Math.min(7600,Math.max(rpm,(speed+wheelExcess)*7500/(driveRatio(gear)*c[2])))
 const sliding=Math.abs(Math.atan2(side,Math.max(speed,.1)))
 powerSlide=air?0:smooth(clamp((sliding-.07)/.20,0,1))*clamp(speed/3,0,1)
 if(air>0)fy=ry=fx=rx=slipPower=0
 const ca=Math.cos(angle),sa=Math.sin(angle)
 let lateral=fy*ca+fx*sa+rutForce
 const halfTrack=suspension[id][0]*.5
 const differential=halfTrack*((ca*(tireX[0]-tireX[1])-(tireY[0]-tireY[1])*sa)+tireX[2]-tireX[3])
 // Let the axle forces turn the body once the rear wheels stop rolling.
 // Retain high-speed damping and blend it back in on release.
 const locked=drift>0&&tread[2]===0&&tread[3]===0?drift:0
 const pivot=locked*(1-smooth(clamp((Math.hypot(speed,side)-18)/15,0,1)))
 let yawAccel=(a*lateral-b*ry+differential)/inertia-((.31+2.4*scrub)*(1-pivot)+.95*(drift-pivot)+spinHold*(frontDrive()?.70:rearDrive()?2.87+.33*clamp((speed-5)/2,0,1):2.35-.1*clamp((speed-6.8)/1.2,0,1)))*yawRate
 // Optional stability control damps excess yaw using only vehicle state.
 if(!save.raw){
 let beta=Math.atan2(side,u)
 let cap=mu*9.81/u
 let original=clamp(8*(1-pull)*(1-.7*scrub)*(beta-clamp(beta,-.075,.075))-1.45*(yawRate-clamp(angle*speed/L,-cap,cap)),-1.6,1.6)
 // Target an attainable yaw rate based on available tire force. No route data.
 let limit=(F+R)*(.92+(rearDrive()?.02:.11)*assist)/u
 let desired=limit*Math.tanh(steer*2.1)
 let excess=beta-clamp(beta,-.07,.07)
 let correction=clamp(8*(desired-yawRate)+5*(1-.8*assist*(1-smooth(clamp((Math.abs(beta)-.10)/.10,0,1))))*(1-pull)*(1-.7*scrub)*excess,-3,3)
 // Stabilize unintended high-speed rotation during lift or reversal.
 // A brief steering tap never arms the sustained-turn timer.
 const highSpeed=smooth(clamp((speed-20)/12,0,1))
 let recovery=highSpeed*smooth(clamp((Math.abs(beta)-.055)/.105,0,1))
 if(steer*yawRate<=0||Math.abs(steer)<.12)recovery=Math.max(recovery,
  highSpeed*smooth(clamp((Math.abs(yawRate)-cap*.84)/.32,0,1)))
 let blend=Math.max(highway,recovery,assist*.9)*smooth(clamp(Math.max(Math.abs(steer)*1.4,Math.abs(beta)*12,Math.abs(yawRate)/(cap+.01))-.12,0,1))
 yawAccel+=(original*(1-blend)+correction*blend)*(1-drift)*(1-spin)}
 // Settle rotation during a powered rollback without forcing a heading.
 if(speed<0)yawAccel-=exitGrip*(1-drift)*yawRate*3.5
 // Dampen snap-back while the driver is powering out of a sideways slide.
 if(exitGrip&&yawRate*side>0)yawAccel-=exitGrip*(1-drift)*smooth(clamp((Math.abs(side)-1)/3,0,1))*yawRate*22
 const boost=hand&&!air?locked:0
 const vBrake=boost?Math.hypot(speed,side):0
 // Keep the pivot possible within the shorter slide. Fade with speed
 // and rollback, leaving normal steering and light taps alone.
 if(boost&&Math.abs(steer)>.8&&vBrake<32){
  const pivotGain=smooth((Math.abs(steer)-.8)/.2)*smooth(clamp((32-vBrake)/14,0,1))
  const leading=clamp((speed+.45*vBrake)/Math.max(3,vBrake),0,1)
  yawAccel+=boost*pivotGain*((yawAccel*steer>0?2.8:1.5)*yawAccel+steer*10*leading-yawRate*(fleet[id].pivotDamping??0))
 }
 let oldYaw=yawRate
 if(!air)yawRate+=yawAccel*dt
 let drag=(inValley()&&roadGap>7?Math.min(6,speed*.21):0)+.14+.00057*speed*speed+verge*(1.1+speed*.12)
 let long=fx*ca-fy*sa+rx-(speed<0?-1:1)*Math.abs(drag)
 let lat=lateral+ry
 // While still rolling backwards, use remaining brake grip to arrest rollback.
 if(speed<0&&exitGrip>0&&!air){
  const arrest=Math.min(-speed/dt,Math.sqrt(Math.max(0,(F+R)**2-lat*lat)))
  long+=Math.max(0,arrest-long)*exitGrip*(1-drift)
 }
 ax=air?0:(speed<0?long:Math.max(long,-speed/dt))
 rollG=air?0:lat/9.81
 // Additional scrub opposes travel, including sideways and backward motion.
 if(boost&&vBrake>0){
  const decel=Math.max(0,-(long*speed+lat*side)/vBrake)
  const gain=boost*Math.min(Math.max(0,vBrake/dt-decel),decel*(1.04+.12*Math.abs(steer)))/vBrake
  long-=gain*speed;lat-=gain*side
 }
 let old=speed
 // Rotate body-frame velocity without deleting momentum at 90 degrees.
 const forward=speed+dt*(long-9.81*(grade+slopeZ)),across=side+dt*lat
 const da=yawRate*dt,cs=Math.cos(da),sn=Math.sin(da)
 speed=forward*cs+across*sn
 side=across*cs-forward*sn
 // Rotate the momentum vector toward the nose without adding kinetic
 // energy. The existing tire solver retains control of heading and yaw.
 if(pull>0&&(speed>0||Math.abs(side)>Math.abs(speed))){
  const slip=Math.atan2(side,speed)
  const turn=clamp(slip*3,-1.03-catchSlide,1.03+catchSlide)*pull*dt
  const c=Math.cos(turn),s=Math.sin(turn),v=speed
  speed=v*c+side*s
  side=side*c-v*s
 }
 const rollingSpeed=Math.hypot(speed,side)
 if(!gym||rollingSpeed<1.2&&old>=0)speed=Math.max(0,speed)
 if(rollingSpeed<3.6){let damp=1-dt*16*(1-rollingSpeed/3.6);side*=damp;yawRate*=damp}
 if(speed<0&&old<0&&rollingSpeed<.5)speed=0
 if(recording)sample(axis,gas,brake,hand,angle,mu,fx,rx,fy,ry,(yawRate-oldYaw)/dt,long,lat)
 if(gym){
 slide=rollingSpeed>3&&(powerSlide>.25||(drift>.22||Math.abs(rearSlip)>.098||slipPower>.11))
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
 const entrySpeed=Math.hypot(speed,side)
 off=s*(width+.74);side=yawRate=0;heading=-s*.14;speed*=clamp(.64-impact*.022,.16,.63)
 if(recording)trace('IMPACT verge '+Math.round(entrySpeed*2.23694)+' to '+Math.round(speed*2.23694)+' mph')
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
 const tree=n%35>30
 const cell=tree?fleet.length*16+Math.floor(n/35)*4+n%35-31:Math.floor(n/35)*16+Math.abs(n%35-15)
 let u=cell%21*96,v=Math.floor(cell/21)*96
 if(tree){
 // Only columns 43..145 and rows 8..189 contain tree pixels.
 let k=size/192
 g.drawImage(atlas,u+20.5,v+3,53.5,93,x-55*k,y-size*.98+6*k,107*k,186*k)
 }else{
  const k=Math.floor(n/35),finish=setups[k][0],sheet=finish&&paintSheet(k)
  const painted=sheet&&sheet.naturalWidth===1536
  g.drawImage(painted?sheet:atlas,painted?cell%16*96:u,painted?(finish-1)*96:v,96,96,x-size*92/192,y-size*.57,size,size)
 }
}
function car(k,x,y,yaw,z){
 let step=clamp(Math.round(yaw/.065),-15,15)
 g.save();g.translate(x,y);g.rotate((yaw-step*.065)*(gym&&page==='race'?1:.82))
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
 if(step>0)g.scale(-1,1)
 z*=fleet[k].hull?(page==='race'?35/24:1.15*26/24):35/31
 sprite(k*35+15+step,0,0,z);g.restore()}
// Street view. The exporter uses this same 40 degree projection.
const chasePitch=40*Math.PI/180
const chaseDistance=1.5
const CHASE={scale:22/chaseDistance,depth:.021/chaseDistance,y:365,pitch:Math.sin(chasePitch),up:Math.cos(chasePitch),car:126/chaseDistance}
function chaseScale(d){return CHASE.scale/(1+CHASE.depth*d)}
const bend=new Float32Array(156)
// Use a single continuous outline per road layer. Sample on a fixed world grid
// so road markings and gravel do not jump when the camera crosses a metre.
const sx=new Float32Array(80),sy=new Float32Array(80),sw=new Float32Array(80),sf=new Float32Array(80),sm=new Int32Array(80)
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
 let top=Math.ceil((p+124)/step)*step
 for(let m=top;m>=p-20;m-=step){
 let d=m-p,f=chaseScale(d)
 let x=anchor+(bend[m-base+20]+cam*d-o)*f
 sx[n]=x;sy[n]=CHASE.y-(CHASE.pitch*d+.49*elevation(m))*f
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
 for(let i=21;i<=148;i++){
 let dk=r.curve[base+i-20]
 bend[i]=bend[i-1]+Math.tanh((slope+dk*.5)*.94)
 slope+=dk}
 slope=-frac*k
 for(let i=19;i>=0;i--){
 let dk=r.curve[Math.max(0,base+i-19)]
 bend[i]=bend[i+1]-Math.tanh((slope-dk*.5)*.94);slope-=dk}
 terrain(r,p,o,cam,anchor,grass,leaf,dirt,tarmac,edge,base,elevation)


 if(save.low)g.imageSmoothingEnabled=false
 for(let pass=save.low?1:0;pass<2;pass++)for(let i=139;i>=0;i--){
 let m=base+i-20,d=m-p,f=chaseScale(d),x=anchor+(bend[i]+cam*d-o)*f,y=CHASE.y-(CHASE.pitch*d+.49*elevation(m))*f;w=r.width[Math.max(0,m)]
 if(pass&&!menu&&!county&&(m===0||m===Math.floor(r.len/3)||m===Math.floor(r.len*2/3)||m===r.len))
 for(let j=0;j<18;j++)box(x-w*f+j*w*f/9,y,w*f/9+1,.54*f,j%2?white:ink)
 for(let a=-1;a<=1;a+=2){
 let h=hash(m*19+a*71),event=!menu&&!county&&a===1&&(m+16)%124<27
 if(!event)for(let j=save.low?2:3;j>=0;j--){
 let q=hash(h+134*j);if(q%4||(save.low&&q%12===4))continue
 let xx=x+a*(w+2.8+5.1*j+q%39*.1)*f,H=f*(4.5+q%47*.11)*clamp((d+20)*.28,0,1)
 if(xx<-H*1.1||xx>960+H*.3||y-H>540||y+H*.44<0)continue
 if(!pass&&y<540)poly('#10203242',xx,y,xx+H*.32,y+.35*H,xx+H,y+.44*H,xx+H*.42,y+.025*H)
 else if(pass&&y>=-2&&xx>-H*.28&&xx<960+H*.30&&H>1)sprite(st*35+31+q%3,xx,y,H)}
 if(!pass||y<-2||y-f*4.6>540||x+a*w*f < -10*f||x+a*w*f > 960+10*f)continue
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
 let yaw=cam+heading,localCurve=road(p)
 for(let a=-1;a<=1;a+=2){
 for(let [where,lat,skid] of trails){
 if(!skid&&(save.low||st===1))continue
 let d=where-p-1.45
 if(d < -8.5)continue
 let k=chaseScale(d)
 box(anchor+k*(lat-o+cam*d+.88*a+.44*localCurve*d*d),CHASE.y-d*k*CHASE.pitch,k*.19,13,skid?'#101a2250':'#293a461a')}
 if(speed>5&&(slide||st!==1))for(let j=0;j<(save.low?6:15);j++){
 let t=(p*1.6+j)%20/20,h=hash(Math.floor((p*1.6+j)/20)*23+j),x=anchor+a*(18+t*(h%61))-yaw*(38+120*t),y=405+t*154,f=t*(25+h%45)
 g.globalAlpha=.42*(1-t);poly(st?'#eaf9ff':'#ffe4ba',x-f,y,x-f*.5,y-f*.53,x+f,y-f*.32,x+f*.4,y+f*.5);g.globalAlpha=1}}
 if(air){g.fillStyle='#09112566';g.beginPath();g.ellipse(anchor+air*10,375,23/chaseDistance,34/chaseDistance,yaw,0,6.284);g.fill()}
 car(id,anchor,CHASE.y,yaw,CHASE.car)
 if(!air&&(pedal>.15||drift>.22))for(let a=-1;a<=1;a+=2){
 let x=anchor+23/chaseDistance*(a*.69*Math.cos(yaw)-2*Math.sin(yaw)),y=CHASE.y+16/chaseDistance*(2*Math.cos(yaw)+a*.69*Math.sin(yaw))-13/chaseDistance
 box(x-6,y-2,12,5,'#ff3c16')}
 if(st===2&&!save.low){
 g.beginPath();g.fillStyle=white
 for(let i=0;i<100;i++)g.rect((hash(i)%960+time*23)%960,(hash(i+90)%540+p*(i%3)+time*33)%540,2,3)
 g.fill()}
}
let setupReturn='garage',returnTo='setup';let zones=[],dirty=true,fps=null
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
const home=()=>{unload();restoreRoad();county=false;job=pursuer=null;gym=false;st=0;go('menu')}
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
// In-drive surfaces stay smaller than the touch zones. Use arcs for older WebViews.
const hudInk='#091420ca',hudTouch='#08152492',hudLine='#ffffff6b'
function capsule(x,y,w,h,c,r=h/2){
 g.beginPath();g.moveTo(x+r,y)
 g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r)
 g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()
 g.fillStyle=c;g.fill()
}
function hudKey(x,y,w,h,label,fn,width,color=white){
 const cx=x+w/2,cy=y+h/2
 capsule(cx-width/2,cy-22,width,44,hudInk)
 if(label==='II'){
  box(cx-8,cy-9,5,18,white);box(cx+3,cy-9,5,18,white)
 }else txt(label,cx,cy,label==='+'||label==='−'?34:20,color,'center',true)
 zones.push({x,y,w,h,fn})
}
function instruments(){
 const x=recording?551:480
 capsule(x-91,461,182,61,hudInk,19)
 txt(displaySpeed(gym?Math.hypot(speed,side):speed),x-12,488,44,white,'right',true)
 txt(unit(),x-5,493,17,white)
 box(x+35,477,1,23,hudLine)
 txt(gym&&reverse?'R':fleet[id].electric?'EV':(save.manual?'M':'D')+gear,x+61,488,28,rpm>6800?red:teal,'center')
 box(x-73,510,146,3,hudLine)
 box(x-73,510,146*clamp(rpm/7500,0,1),3,rpm>6800?red:gold)
 if(save.fps){
  capsule(857,county&&!gym?129:84,80,29,hudInk)
  txt((fps===null?'--':fps)+' FPS',897,county&&!gym?143:98,17,fps===null?white:fps>=55?teal:fps>=40?gold:red,'center')
 }
}
function drivePad(){
 for(const sign of [-1,1]){
  const x=161+sign*93,on=steer*sign>.04
  capsule(x-34,370,68,68,on?'#101c27c9':hudTouch)
  g.strokeStyle=on?gold:white;g.lineWidth=5
  g.beginPath();g.moveTo(x-sign*6,390);g.lineTo(x+sign*8,404);g.lineTo(x-sign*6,418);g.stroke()
 }
 capsule(33,449,256,18,hudTouch)
 box(42,456,238,3,hudLine);box(160,452,2,12,white)
 box(161+119*Math.min(0,steer),456,119*Math.abs(steer),4,gold)
 capsule(153+119*steer,446,16,24,gold,6)
 const hand=held('hand')
 capsule(675,306,102,55,hudTouch,18)
 txt('BRAKE',726,328,21,white,'center',true)
 box(685,346,82,4,hudLine);box(767-82*pedal,346,82*pedal,4,red)
 capsule(670,402,112,90,hand?gold:hudTouch,29)
 const fg=hand?ink:white
 g.strokeStyle=fg;g.lineWidth=2.5
 for(const side of [-1,1]){
  const a=side<0?Math.PI:0
  g.beginPath();g.arc(726,431,20,a-.83,a+.83);g.stroke()
 }
 g.beginPath();g.arc(726,431,14,0,Math.PI*2);g.stroke()
 txt('!',726,431,21,fg,'center')
 txt('E-BRAKE',726,468,20,fg,'center',true)
 capsule(808,373,76,88,hudTouch,24)
 txt(!gym&&save.auto?'COAST':'GAS',846,402,23,gold,'center',true)
 txt(Math.round(throttle*100)+'%',846,433,18,white,'center')
 if(pedal>.02&&held('gas')){
  capsule(808,317,76,32,hudTouch)
  txt('‹ BRAKE',846,333,17,pedal?red:white,'center',true)
 }
 capsule(889,306,44,204,hudTouch)
 capsule(905,323,12,170,hudLine)
 box(905,493-170*throttle,12,170*throttle,gold)
 for(let j=0;j<5;j++)box(920,322+42.5*j,6,2,white)
 capsule(897,490-170*throttle,28,6,white)
}
// County driving reuses the normal stage and free-drive physics.
const towns=['PINE RIDGE VALLEY','COPPER HARBOR','FROST HOLLOW']
const stops=[
 [[3222.35,3560.09,'FREIGHT YARD'],[2787.52,3121.93,'POPLAR ST'],[2748.78,2773.72,'PARK ST'],[2499.33,3039.11,'WATERMILL']],
 [[182,65,'SHIPYARD'],[78,168,'FERRY'],[16,65,'FISH HOUSE'],[244,168,'WAREHOUSE']],
 [[78,168,'LODGE'],[182,65,'RANGER POST'],[244,168,'ICE HOUSE'],[16,65,'SAWMILL']]]
const smallGates=[[130,14,'NORTH EXIT'],[130,217,'SOUTH EXIT']]
let gates=smallGates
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
let waitingForMap=false
function enterCounty(free){
 const open=()=>{
  if(free)place=0
  id=save.countyCar??id;dispatch()
  if(free)accept(-1)
 }
 if(VB&&roofs){open();return}
 if(waitingForMap)return
 waitingForMap=true
 const banner=document.getElementById('boot')
 banner.textContent='PINE RIDGE VALLEY   /   LOADING';banner.style.display='grid'
 const script=document.createElement('script')
 script.src='valley-data.js'
 script.onerror=()=>{waitingForMap=false;window.reportFailure('Unable to read valley-data.js')}
 script.onload=()=>{
  if(!window.valleyData?.[0]?.roads||!window.valleyData[1]?.length){script.onerror();return}
  ;[VB,roofs]=window.valleyData
  delete window.valleyData
  waitingForMap=false;banner.style.display='none';open();draw()
 }
 document.body.appendChild(script)
}
function dispatch(){
 unload()
 restoreRoad();county=true;job=pursuer=null;gym=true;st=1;cup=false
 preloadTown();go('dispatch')
}
function loadPlace(){
 let target=county?(place===0?3:place):0
 TW=target===3?VB.width:260;TH=target===3?VB.height:232
 gates=target===3?valleyGates:smallGates
 if(target!==3)valleyCache.clear()
 if(mapId!==target){street=mini=null;mapId=target;obstacles=[];cones=[];rubber=[]}
}
function enterTown(gate=-1){
 gym=true;st=1;loadPlace();townStart(true)
 if(gate>=0&&inValley()){
  if(gate){tx=1777;ty=5350;heading=camYaw=.40}
  else{tx=1579;ty=59;heading=camYaw=2.62}
 }else if(gate>=0){tx=130;ty=gate?196:36;heading=camYaw=gate?0:Math.PI}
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
 job=kind<0?null:{kind,haul,escape,d,to,kg:escape?0:freight(id,haul),phase:0,step:0,loss:0,
 price:escape?680:haul?900+routeIndex(place,d)*125:245,
 pickup:stops[place][escape?1:0],drop:stops[to][escape?0:haul?3:2]}
 remaining=escape?75:haul?stages[routeIndex(place,d)][4]*1.8+80:65
 if(place===0||to===0)remaining+=escape?155:haul?370:90
 enterTown()
}
function marker(){
 if(!job)return null
 if(!job.phase)return job.pickup
 if(job.haul&&job.phase===1)return gates[job.d]
 if(job.escape&&job.step<2)return inValley()?escapeCheckpoints[job.step]:stops[place][2+job.step]
 return job.drop
}
function settle(ok,why){
 unload()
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
 if(job.kg){configure(job.kg);resetSprings();frontLoad=chassis[id][2]}
 if(job.escape){pursuer={x:tx,y:ty,ready:time+4,angle:heading};trail=[[tx,ty]];head=0;note('GO   /   4 SEC LEAD')}
 else note('LOADED   /   '+job.kg+' KG')}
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
 if(place!==0)button(51,369,316,43,'GO TO PINE RIDGE VALLEY',()=>{place=save.place=0;persist();dispatch()},teal,18)
 else txt('Tap the car below to switch',210,395,18,gray,'center')
 button(36,438,348,74,cars[id][0]+'    /    '+cars[id][1]+'    ›',()=>go('garage'),teal,24)
 for(let i=0;i<4;i++){
 let y=111+i*81,d=i-1,mid=i===1||i===2,ri=mid?routeIndex(place,d):0
 button(401,y,522,73,'',()=>accept(i),slate)
 txt((mid?'TO '+towns[adjacent(place,d)]:i?'GETAWAY':'LOCAL DELIVERY')+(i===3?'':'   /   '+freight(id,mid)+' KG'),421,y+24,22,i===3?'#ff947c':white,'left',true)
 txt(mid?stages[ri][0]+'   /   '+(stages[ri].len/1609.34).toFixed(1)+' MI':i?'Clear two gates and reach the hideout':stops[place][0][2]+'   >   '+stops[place][2][2],421,y+51,18,gray)
 txt('$'+(mid?900+125*ri:i?680:245),896,y+35,28,gold,'right',true)}
 button(401,438,522,74,'FREE ROAM    ›',()=>accept(-1),gold)
}
function navHud(){
 if(!gym){
 capsule(647,91,290,32,hudInk)
 txt(towns[trip.to]+(job?'   /   '+Math.ceil(remaining)+' S':''),792,107,18,gold,'center')
 return}
 let target=marker()||(inValley()?waypoint:null),action='FREE ROAM'
 if(job){
 action=!job.phase?(job.escape?'CREW':'COLLECT'):job.haul&&job.phase===1?'EXIT':job.escape?(job.step<2?'GATE '+(job.step+1)+'/2':'HIDEOUT'):'DELIVER'
 if(dist(target)<7&&(!job.phase||!job.escape&&action==='DELIVER'))action='STOP HERE'}
 capsule(145,20,target?361:327,61,hudInk,16)
 txt(job?action+'   /   '+target[2]:inValley()?(nearestStreet||'PINE RIDGE VALLEY').toUpperCase():towns[place],159,39,20,gold,'left',true)
 txt(target?Math.ceil(dist(target))+' M'+(!job?'   /   WAYPOINT':job.phase?'    •    '+Math.ceil(remaining)+' S':'    •    STOP AT RING'):'N / '+towns[adjacent(place,0)]+'    S / '+towns[adjacent(place,1)],159,63,16,white)
 for(let p of target?[target]:gates){
 let x=inValley()?clamp(83+(p[0]-tx)*.19,24,142):20+p[0]*126/TW,y=inValley()?clamp(74+(p[1]-ty)*.19,22,127):18+p[1]*113/TH
 x=10+x*.81;y=9+y*.81;box(x-5,y-5,10,10,ink);box(x-4,y-4,8,8,teal)}
 if(target){
 let guide=inValley()&&routeLine.length>1?routeLine[Math.min(3,routeLine.length-1)]:target
 let angle=Math.atan2(guide[0]-tx,ty-guide[1])-camYaw
 g.save();g.translate(478,50);g.rotate(angle);poly(teal,0,-17,-12,12,0,6,12,12);g.restore()}
 hudKey(531,12,146,81,job?'JOB INFO':'JOBS',()=>job?go('brief'):dispatch(),104)
 if(pursuer){
 let gap=Math.hypot(tx-pursuer.x,ty-pursuer.y)
 capsule(145,86,187,31,hudInk)
 txt(time<pursuer.ready?'HEAD START   '+Math.ceil(pursuer.ready-time):'PATROL   '+Math.ceil(gap)+' M',159,101,18,gap<15?red:white)
 g.save();g.translate(10,9);g.scale(.81,.81)
 box(inValley()?clamp(79+(pursuer.x-tx)*.19,20,137):16+pursuer.x*126/TW,inValley()?clamp(70+(pursuer.y-ty)*.19,18,122):14+pursuer.y*113/TH,9,9,Math.floor(time*6)%2?red:'#4da8ff');g.restore()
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

let updateState='idle',updateText=''
window.updateStatus=(state,message)=>{
 updateState=state;updateText=message;dirty=true
}
function updateAction(action){
 if(updateState==='busy')return
 window.updateStatus('busy','Connecting…')
 try{window.Timberline.updates(action)}
 catch(e){window.updateStatus('error','Updates require the Android app.')}
}
function openUpdates(){
 go('updates')
 if(updateState!=='ready'&&updateState!=='busy')updateAction('check')
}
function draw(){
 resolution()
 dirty=false;zones.length=0
 let r=stages[st],c=cars[id]
 if(page==='valley'){valleyMap()
 }else if(page==='dev'){devMenu()
 }else if(page==='dispatch'){countyBoard()
 }else if(page==='brief'){
 header(job.escape?'GETAWAY':job.haul?'COUNTY DELIVERY':'LOCAL DELIVERY',()=>go('race'))
 txt(job.pickup[2]+'    ›    '+job.drop[2],46,151,37,gold,'left',true)
 txt(job.escape?'Stop for the crew. Pass both gates, then drive into the hideout.':job.haul?'Stop to load. Follow the exit marker, drive the stage, then park at delivery.':'Stop in the pickup circle, then park in the delivery circle.',46,218,25)
 txt(job.escape?'You have a four-second head start. Keep the patrol away from your car.':'The timer starts at pickup. Hard impacts cost $25 each.',46,260,24,gray)
 txt((job.kg?job.kg+' KG  '+(job.phase?'ON BOARD':'TO LOAD')+'    /    ':'')+towns[job.to]+'      /      '+Math.ceil(remaining)+' S      /      $'+Math.max(50,job.price-job.loss),46,345,28,teal)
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
 txt('NORTH MAINE    /    3.7.0',87,33,18,gray)
 txt('TIMBERLINE',36,113,82,white,'left',true);txt('PINE RIDGE VALLEY',41,175,31,teal)
 car(id,690,278,-.42,260)
 button(552,106,385,60,'PINE RIDGE VALLEY   /   DRIVE',()=>enterCounty(true),teal,23)
 button(552,20,385,71,'COUNTY DRIVE    ›',()=>enterCounty(false),gold,31)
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
 button(605,360,188,58,'UPDATES',openUpdates,ink,22)
 button(805,360,132,58,recording?'REC':'DEV',openDev,recording?red:ink,22)
 if(!storage)txt('SAVING UNAVAILABLE',685,34,22,red)
 }else if(page==='updates'){
 header('GAME UPDATES',()=>go('menu'))
 txt('ANDROID   /   INSTALLED  3.7.0',42,148,23,teal)
 txt(updateText,42,213,33,white)
 txt('Updates come from the Timberline GitHub repository.',42,284,24,gray)
 txt('Android will ask before installing. You can keep playing offline.',42,320,24,gray)
 if(updateState!=='busy'){
 const ready=updateState==='ready',available=updateState==='available'
 button(40,404,427,84,ready?'INSTALL UPDATE':available?'DOWNLOAD UPDATE':'CHECK AGAIN',
   ()=>updateAction(ready?'install':available?'download':'check'),gold)
 }
 button(490,404,428,84,'BACK TO GAME',()=>go('menu'),slate)
 }else if(page==='filter'){filterMenu()
 }else if(page==='workshop'){workshop()
 }else if(page==='garage'){
 header(county?'COUNTY GARAGE':gym?'GYMKHANA':cup?'CHAMPIONSHIP':'TIME TRIAL',county?()=>go('dispatch'):home)
 const options=matches()
 garageTabs(options.length)
 const first=garagePage*3,visible=options.slice(first,first+3).map(j=>fleet[j])
 if(visible.length===1&&!visible[0].electric){
  const spec=visible[0]
  txt('DRIVE SPLIT',184,220,25,teal,'center')
  txt(Math.round(spec.frame[4]*100)+'% FRONT',184,259,23,white,'center')
  txt(Math.round((1-spec.frame[4])*100)+'% REAR',184,288,23,gray,'center')
  txt('WHEELBASE',773,220,25,teal,'center')
  txt(spec.frame[1].toFixed(2)+' M',773,259,23,white,'center')
  txt(['STOCK','SPORT','TRAIL'][setups[options[first]][1]]+' TIRES',773,288,23,gray,'center')
 }else if(visible.length===1&&visible[0].electric){
  txt('SINGLE SPEED',184,220,26,teal,'center')
  txt('Instant torque',184,258,23,white,'center')
  txt('No shifting',184,287,23,gray,'center')
  txt('REGEN',773,220,26,teal,'center')
  txt('Lift off the gas',773,258,23,white,'center')
  txt('to slow down',773,287,23,gray,'center')
 }
 visible.forEach((v,i)=>{
 const j=options[first+i],x=36+i*300+(3-visible.length)*150,q=j===id
 button(x,106,282,310,'',()=>{id=j;save.countyCar=id;persist()},slate)
 if(q)box(x+10,106,272,5,gold)
 txt(v.name,x+141,140,31,q?gold:white,'center',true)
 txt(v.body,x+141,170,17,teal,'center')
 car(j,x+141,253,-.55,188)
 txt(v.drive+'    /    '+displaySpeed(v.top)+' '+unit(),x+141,327,21,white,'center')
 plate(x,351,282,65,q?gold:'#15202e')
 txt(v.frame[0]+' KG    ·    '+v.frame[5]+' kW',x+141,383,22,q?ink:white,'center')
 })
 button(36,439,121,76,category||drivetrain?'FILTER •':'FILTER',()=>go('filter'),category||drivetrain?teal:slate,21)
 button(166,439,120,76,'TUNE',()=>go('workshop'),teal,23)
 button(295,439,99,76,'SETUP',()=>{setupReturn='garage';go('setup')},slate,20)
 button(404,439,518,76,fleet[id].name+'    /    '+(county?'JOB BOARD':gym?'FREE DRIVE':'CONTINUE')+'   ›',()=>county?go('dispatch'):gym?start():go('select'),gold,25)
 }else if(page==='setup'){
 header('DRIVING SETUP',()=>go(setupReturn))
 ;[['manual','TRANSMISSION','AUTOMATIC','SEQUENTIAL'],['raw','TRACTION + STABILITY','ON','OFF'],['auto','AUTO GAS (STAGES)','OFF','ON'],['tips','CORNER SPEED GUIDE','OFF','ON']].forEach(([k,t,a,b],j)=>{
 txt(t,44,143+j*79,26,white)
 for(let q=0;q<=1;q++)button(410+258*q,110+j*79,246,65,q?b:a,()=>{save[k]=!!q;persist()},!!save[k]===!!q?gold:slate,23)})
 button(36,440,432,74,'TOUCH CONTROLS',()=>{returnTo='setup';go('touch')},gold)
 button(490,440,430,74,'DONE',()=>go(setupReturn),teal)
 }else if(page==='touch'){
 header('TOUCH CONTROLS',()=>go(returnTo))
 txt('STEER',40,139,25,gold)
 txt('Tap to nudge, hold to turn, or slide along the steering bar.',214,139,24)
 txt('THROTTLE',40,211,25,gold)
 txt('Drag up for gas. Slide left to add brake.',214,211,24)
 txt('STEERING RESPONSE',40,302,26)
 ;['GENTLE','NORMAL','QUICK'].forEach((v,i)=>button(332+201*i,268,189,68,v,()=>{save.response=i;persist()},(save.response??1)===i?gold:slate))
 txt('BRAKE',40,390,25)
 for(let j=0;j<2;j++)button(210+204*j,356,194,70,j?'ANALOG':'FULL',()=>{save.analog=!!j;persist()},!!save.analog===!!j?gold:slate,23)
 button(643,356,289,70,'SPEED    /    '+unit(),()=>{save.metric=!save.metric;persist()},slate,23)
 button(36,443,886,71,'DONE',()=>go(returnTo),teal)

 }else if(page==='select'){
 header(cup?'STAGE BRIEFING':'PICK A STAGE',()=>go('garage'))
 stages.forEach((s,j)=>{button(36,112+94*j,368,82,'0'+(j+1)+'    /    '+s[0],()=>{if(!cup)st=j},j===st?gold:slate)})
 txt(cup?'ALL THREE STAGES IN ORDER':'SINGLE STAGE',36,433,25,teal)
 txt(c[0]+'    /    '+(fleet[id].electric?'SINGLE SPEED':save.manual?'SEQ':'AUTO')+'    /    '+(save.raw?'NO TC':'TC'),36,481,28,white,'left',true)
 plate(430,112,492,283,slate);txt(r[1]+'    /    '+r.len+' M    /    +'+Math.round(r.climb)+' M',463,151,27)
 txt(features[st].filter(f=>f[2]==='JUMP').length+' JUMPS    /    BUMPS'+(st===1?'':'    /    RUTS'),463,183,18,gray)
 ;['GOLD','SILVER','BRONZE','PERSONAL BEST'].forEach((s,j)=>{
 let col=[gold,white,'#e49d74',teal][j];txt(s,463,226+43*j,24,col);txt(fmt(j===3?save[st+'-'+id]:r[4]*[1,1.11,1.25][j]),881,226+43*j,27,col,'right')})
 button(430,409,492,98,'START   >',start,gold,38)
 }else if(page==='race'){
 if(gym)townView();else{
 world(pos,off)
 capsule(19,19,224,72,hudInk,16)
 txt(fmt(Math.max(.01,time+penalty)),33,41,29,white,'left',true)
 txt(Math.ceil(r.len-pos)+' M LEFT',34,68,17,white)
 box(34,81,115,3,hudLine);box(34,81,115*pos/r.len,3,teal)
 hudKey(849,12,96,81,'II',()=>go('pause'),48)
 let j=r.turns.findIndex(b=>b[1]>pos)
 if(j>=0){
 let [a,b,k,e]=r.turns[j],d=Math.max(0,Math.ceil(a-pos)),n=r.turns[j+1]
 let grade=Math.max(e,Math.abs(k))
 if(d<260){
 capsule(622,19,110,65,hudInk,16);txt(call(k),677,39,30,grade>3?gold:teal,'center',true)
 txt(d?d+' M':e>Math.abs(k)?'TIGHTENS':e<Math.abs(k)?'OPENS':'HOLD',677,66,17,white,'center')
 if(n&&n[0]-pos<220){capsule(739,19,95,65,hudInk,16);txt(call(n[2]),786,39,26,gold,'center');txt(n[0]-b<22?'INTO':Math.ceil(n[0]-pos)+' M',786,66,17,white,'center')}
 if(save.tips){
 let v=Math.round(3.6*Math.sqrt(.62*surface[st]*9.81*radius[grade]*r.grip[Math.floor((a+b)*.5)]))
 v=Math.min(v,Math.floor(c[2]*3.6))
 capsule(622,county?129:90,130,28,hudInk);txt('GUIDE   '+displaySpeed(v/3.6)+' '+unit(),687,county?143:104,16,speed*3.6>v+6?gold:teal,'center')}}}
 let m=Math.floor(pos),zone=r.zone[m],next=sections[st].find(a=>a[0]>pos&&a[0]-pos<135)
 let hazard=features[st].find(e=>e[1]>=pos&&e[0]<pos+115)
 let warning=air?'AIR   '+air.toFixed(1)+' M':hazard?hazard[2]+(hazard[0]>pos?'   '+Math.ceil(hazard[0]-pos)+' M':''):zone||(next?next[2]+'   '+Math.ceil(next[0]-pos)+' M':r[1])
 if(hazard||zone||next||air){capsule(19,97,165,30,hudInk);txt(warning,33,112,17,hazard||air?gold:teal)}
 }
 instruments()
 let feel=burnout?'BURNOUT':gym&&powerSlide>.55&&Math.abs(side)>1&&Math.abs(yawRate)>1?'DONUT':powerSlide>.32&&Math.abs(side)>1.1?'DRIFT':air?'AIRBORNE':compression>.45?'LANDING':!gym&&Math.abs(off)>r.width[Math.floor(pos)]-.85?'OFF ROAD':drift>.24?'HANDBRAKE':slipPower>.1?'WHEELSPIN':Math.abs(rearSlip)>.12?'OVERSTEER':Math.abs(frontSlip)>.125&&speed>7&&Math.abs(yawRate)*speed<.85*surface[st]*9.81?'UNDERSTEER':'GRIP'
 if(feel!=='GRIP'||damage>.005){
 capsule(24,291,198,34,hudInk);txt(feel,38,308,18,gold)
 txt(gym?Math.round(county?Math.atan2(Math.abs(side),Math.max(1,speed))*57.3:driftAngle)+'°':'DMG '+Math.round(100*damage)+'%',208,308,17,damage>.25?red:white,'right')}
 if(save.manual&&!fleet[id].electric&&!(gym&&reverse)){
 hudKey(14,182,141,88,'−',()=>shift(gear-1),76)
 hudKey(165,182,143,88,'+',()=>shift(gear+1),76)}

 if(count>-.7){capsule(442,133,76,76,hudInk);txt(count>0?Math.ceil(count):'GO',480,171,48,teal,'center',true)}
 if(flash>0){capsule(23,139,242,34,hudInk);txt(msg,144,156,20,gold,'center')}
 drivePad()
 if(recording)hudKey(342,county&&!gym?421:453,119,53,logbook.n-lastFlag<120?'FLAGGED':'FLAG',()=>{lastFlag=logbook.n;trace('FLAG')},92,red)
 if(county)navHud()
 if(inValley()&&job&&!pursuer){capsule(145,86,230,31,hudInk);txt((nearestStreet||'OFF ROAD').toUpperCase(),159,101,17,white)}
 if(!gym){g.save();g.translate(22,10);g.scale(.7,.7);drawRoute(r);g.restore()}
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
 if(gym)button(490,117,432,82,'DRIVING SETUP',()=>{setupReturn='pause';go('setup')},slate,24)
 ;[['auto','AUTO GAS'],['mute','MUTE'],['low','LIGHT GRAPHICS'],['fps','FPS COUNTER']].forEach(([k,s],j)=>{
 if(!gym||j)button(490,117+98*j,432,82,s+(save[k]?'   ON':'   OFF'),()=>{save[k]=!save[k];persist();sound()},save[k]?teal:slate)})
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
 garageTabs()
 const startCar=garagePage*3
 cars.slice(startCar,startCar+3).forEach((v,i)=>{
  txt(v[0],377+205*i,137,24,gold,'center')
  stages.forEach((r,j)=>txt(fmt(save[j+'-'+(startCar+i)]),377+205*i,210+j*74,28,teal,'center'))
 })
 stages.forEach((r,j)=>txt(r[0],38,210+j*74,29))
 txt('BEST CHAMPIONSHIP    '+fmt(save.cup),38,460,33,gold)
 }else{
 header('HOW TO DRIVE',home)
 ;['Tap or hold the arrows. Slide to steer. Tap GAS or drag its gauge to set power.','Drift: turn, tap E-BRAKE, then get on GAS and countersteer. Lift to exit.','Slide left from GAS to add brake. Hold both fully from rest for a burnout.','L / R indicate direction. 5 is fast, 1 is tight and HP means hairpin. Watch for ice.','Choose driving setup in the garage. Sequential uses the + and - paddles.','Impacts reduce power until the next stage. Recovery costs 3 seconds.','Donuts: hold GAS and full lock. Exit cleanly to bank points in Gymkhana.','Select DRIVE or REVERSE while moving. Hold gas to launch the other way.'].forEach((s,i)=>txt(s,40,125+i*51,23,i%2?white:teal))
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
 }else if(!left&&(prior||p.x>=636&&p.y>=285)){
 // Capture the pedal on touch-down. Crossing the e-brake never fires it.
 name=prior||(p.x>=798?'gas':p.y<379?'brake':'hand')
 if(name==='gas'){
  if(!prior){v.x=p.x;v.y=p.y;v.gauge=p.x>=881}
  const dx=v.x-p.x
  v.brake=clamp((dx-36)/61,0,1)
  if(!v.gauge&&Math.abs(p.y-v.y)>10&&Math.abs(p.y-v.y)>Math.abs(dx)*.5)v.gauge=true
  if(p.x>=881&&dx<0)v.gauge=true
  if(v.gauge)level=clamp((493-p.y)/170,0,1)
  else if(!gym&&save.auto&&!v.brake)level=0
 }else if(name==='brake'&&save.analog)level=clamp((790-p.x)/103,0,1)
 }
 v.name=name;v.level=level
 if(!prev)fingers.set(e.pointerId,v)
 if(recording)trace(prev?'MOVE':'DOWN',e,p)}
cv.onpointerdown=e=>{e.preventDefault();let old=page;advance(e.timeStamp);if(old!==page)return;sound();cv.setPointerCapture(e.pointerId);let p=locate(e)
 if(typeof p.fn==='function'){if(page==='valley')mapTap=p;if(recording&&page==='race')trace('BUTTON',e,p);p.fn();draw()}else if(page==='race')control(e,p)}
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
let menuPresented=false
function frame(t){
 if(recording&&page==='race')frameLog(t)
 advance(t)
 if(page==='race'){
 if(vol){
 let volume=save.mute?0:fleet[id].electric?.028*clamp(Math.abs(speed)/6+throttle,0,1):shiftTime>0?.03:.045+.059*throttle
 if(lastVolume!==volume)vol.gain.value=lastVolume=volume
 let hz=(rpm/60)*(fleet[id].tone)
 if(volume&&t-lastTone>=24&&(Math.abs(hz-lastHz)>.3||t-lastTone>80)){
 if(tireGain){
 tireGain.gain.setTargetAtTime(air?0:burnout?slipPower:Math.min(1.4,powerSlide*1.05+Math.abs(rearSlip)*.75),audio.currentTime,.065)
 tireFilter.frequency.setTargetAtTime(480+wheelExcess*54+speed*13,audio.currentTime,.08)}
 exhaust.frequency.setTargetAtTime(hz*.5,audio.currentTime,.039);exhaustLevel.gain.setTargetAtTime(fleet[id].electric?0:.18+.38*throttle,audio.currentTime,.04);lastTone=t;lastHz=hz;engine.frequency.setTargetAtTime(hz,audio.currentTime,.022)}}
 pacing(t)
 draw()
 }else if(dirty)draw()
 if(!menuPresented&&document.getElementById){
  menuPresented=true
  const boot=document.getElementById('boot')
  if(boot)boot.style.display='none'
  if(window.Timberline?.firstFrame)window.Timberline.firstFrame()
 }
 requestAnimationFrame(frame)}
// Alder Falls. Metres east and south, yaw measured clockwise from north.
let gym=false,tx=130,ty=138,camYaw=0,cameraSwing=0,reverse=false,street=null,mini=null
let obstacles=[],rubber=[],smoke=[],cones=[],lastMark=0,contact=0
let TW=260,TH=232
const ppm=7,wallInset=5.3
// Decode on entry to the Gymkhana garage, never during normal rally play.
let townArt=null,townOverview=null
// BEGIN VALLEY
const escapeCheckpoints=[[3049.63,3298.04,'ROOSEVELT AVE'],[3188.23,3332.4,'WASHINGTON AVE']]
// Census TIGER/Line 2024, Aroostook County. Microsoft US Building Footprints, ODbL 1.0.
// The playable coordinates are metres east and south. See geo/README.md.
const VB={"origin":[-67.976,47.185],"scale":[75820,-111180],"width":4800,"height":5400,"detached":[["Simplex St","S1400",642914938,[[1303.8,147.98],[1296.14,147.87],[1286.29,139.09],[1280.75,131.64],[1274.84,123.63],[1262.93,106.51],[1254.67,93.61],[1251.03,86.5],[1250.65,80.27],[1254.21,75.38],[1264.22,67.26]]],["Wilson St","S1400",123827077,[[1343.21,0.0],[1338.37,4.22],[1318.43,20.9]]],["Hillside St","S1400",626999967,[[1027.44,166.77],[1021.6,171.55],[987.02,197.23],[962.38,214.58],[951.92,220.25],[940.4,220.91],[929.7,219.25],[919.62,216.69],[908.25,216.02],[902.33,217.8],[897.33,222.69],[896.57,229.36]]],["Monroe St","S1400",123836227,[[1175.51,130.53],[1217.29,189.34],[1303.8,147.98]]],["Monroe St","S1400",123842422,[[1477.49,0.0],[1311.69,142.76],[1303.8,147.98]]],["Hillside St","S1400",626999966,[[1173.31,43.8],[1088.85,115.74],[1027.44,166.77]]],["Wilson St","S1400",123827080,[[1318.43,20.9],[1296.37,40.91],[1264.22,67.26]]],["Wilson St","S1400",640094480,[[1175.51,130.53],[1227.68,90.06],[1264.22,67.26]]],["Monroe St","S1400",123827280,[[1264.22,67.26],[1248.07,31.02]]],["","S1400",626999968,[[911.28,429.04],[915.3,435.49],[918.79,441.05],[922.58,447.17],[927.13,453.95],[931.37,460.84],[935.24,468.4],[938.58,476.52],[942.14,484.97],[945.78,493.64],[949.34,502.2],[952.83,510.65],[956.32,519.1],[960.56,527.55],[965.72,534.55],[972.16,539.22],[980.58,541.56],[989.91,540.78],[998.25,536.67],[1005.37,530.66],[1008.33,526.21],[1013.87,518.77],[1018.26,510.87],[1022.13,501.98],[1023.95,497.2],[1026.98,487.52],[1029.94,478.19],[1032.44,469.4],[1035.17,460.73],[1037.9,451.95],[1040.86,442.72],[1042.15,437.27],[1043.43,432.16],[1044.57,427.15],[1046.85,417.15],[1048.36,407.25],[1048.89,401.8],[1049.88,393.13],[1050.49,384.24],[1050.94,374.34],[1051.17,369.23],[1051.17,360.22],[1051.24,350.77],[1050.71,340.77],[1050.87,330.87],[1051.02,325.87],[1051.4,316.42],[1051.47,310.53],[1051.09,304.19],[1050.11,297.18],[1049.05,290.4],[1047.83,283.95],[1046.54,278.28],[1044.5,272.72],[1041.92,266.83],[1038.81,260.83],[1035.63,255.05],[1032.37,249.6],[1029.18,243.93],[1023.19,232.59],[1020.76,226.92],[1016.82,214.91],[1014.4,203.46],[1013.79,198.12],[1013.87,193.01],[1017.73,179.89],[1022.51,172.88],[1027.44,166.77]]],["Hillside St","S1400",123836220,[[1224.66,0.0],[1173.31,43.8]]],["Berry Ave","S1400",123827078,[[1318.43,20.9],[1300.74,0.0]]]],"roads":[["Birch Ave","S1400",123827037,[[2821.34,2507.11],[2841.05,2541.69],[2861.6,2579.49]]],["Smith St","S1400",123827354,[[3684.4,3976.35],[3647.17,4014.82]]],["Franklin St","S1400",647731111,[[2818.91,3531.63],[2837.34,3534.41],[2849.01,3534.63],[2884.95,3530.74],[2925.67,3526.3],[3000.96,3520.18]]],["Champlain St","S1400",123855886,[[2372.41,1619.67],[2359.44,1625.67],[2352.32,1634.9]]],["Roosevelt Ave","S1400",123827100,[[2933.55,3173.3],[2985.03,3227.56]]],["","S1400",123855840,[[2656.28,2560.81],[2675.31,2640.19],[2693.58,2689.11],[2698.66,2704.56],[2703.59,2722.46]]],["","S1400",123855782,[[2645.21,4309.0],[2662.95,4322.79]]],["Champlain St","S1400",123848380,[[2352.32,1634.9],[2338.59,1644.35],[2286.81,1692.83]]],["","S1400",123855849,[[2907.09,2447.07],[2901.78,2434.62],[2877.22,2397.6]]],["Ferry St","S1400",123827033,[[2522.08,1749.75],[2546.26,1738.74],[2559.83,1731.29]]],["Main St","S1200",123843501,[[2754.46,2791.17],[2748.78,2773.72]]],["St John Ave","S1400",123851730,[[3123.63,3002.75],[3152.29,3031.88]]],["State St","S1200",123827140,[[2413.65,4541.26],[2407.97,4547.04],[2217.89,4737.16],[2155.03,4801.09],[2028.26,4928.28],[1967.76,4992.09]]],["St John Ave","S1400",123851734,[[3166.62,3047.11],[3187.09,3067.79],[3200.59,3082.13]]],["McKinley St","S1400",123848386,[[3049.63,3298.04],[3045.99,3302.05]]],["Main St","S1200",123848361,[[3636.25,3676.17],[3654.3,3696.18]]],["Main St","S1200",123826994,[[2375.82,1629.23],[2394.32,1677.71],[2412.52,1727.74],[2430.41,1779.44]]],["Roosevelt Ave","S1400",123829288,[[2985.03,3227.56],[3049.63,3298.04]]],["Poplar St","S1400",123827072,[[2673.19,3237.34],[2596.53,3314.16]]],["State St","S1200",123848407,[[2843.48,4104.65],[2791.01,4159.91]]],["Poplar St","S1400",123848422,[[2534.13,3374.31],[2493.64,3415.0]]],["Jackson St","S1400",123827034,[[2569.62,2226.16],[2612.3,2209.04],[2686.08,2177.57],[2733.39,2154.78]]],["Franklin St","S1400",123827115,[[3000.96,3520.18],[3023.7,3519.18],[3077.84,3515.85],[3116.66,3512.4]]],["Castonguay Rd","S1400",123851281,[[958.44,4004.81],[941.23,3996.25],[904.46,3979.58],[863.51,3960.23],[810.59,3933.88],[703.23,3874.51],[626.88,3830.6],[577.9,3800.8]]],["Laplante Hts","S1400",636224421,[[2329.04,2012.14],[2318.27,2022.92],[2311.6,2029.7],[2281.27,2061.39],[2247.23,2095.63]]],["Franklin St","S1400",123827113,[[3303.17,3449.36],[3360.57,3389.88]]],["","S1400",123855865,[[2140.7,2061.83],[2152.98,2077.18]]],["Fulton St","S1400",123848414,[[2176.64,1942.09],[2132.29,1988.68],[2104.0,2016.69],[2092.94,2028.92]]],["","S1400",123858073,[[2640.58,4401.51],[2631.33,4392.72],[2621.1,4380.16]]],["Harrison St","S1400",123827088,[[2419.72,2390.26],[2423.21,2386.03],[2431.93,2377.25],[2445.95,2364.13],[2479.16,2335.78],[2494.55,2327.22],[2568.25,2299.54],[2587.58,2291.42]]],["","S1400",123857827,[[2807.84,2361.46],[2794.65,2361.57],[2784.57,2368.13],[2769.7,2381.25]]],["Marion Dr","S1400",123851285,[[2552.1,2391.82],[2568.48,2379.7],[2583.49,2372.47],[2610.26,2360.57]]],["","S1400",123855866,[[2092.94,2028.92],[2099.15,2037.93],[2103.25,2042.27],[2108.1,2043.93],[2113.41,2041.26],[2117.43,2037.71]]],["Main St","S1200",123848347,[[2372.41,1619.67],[2373.24,1622.45]]],["Notre Dame St","S1400",123827041,[[2861.6,2579.49],[2936.51,2537.68]]],["Main St","S1200",123827294,[[2479.39,1936.87],[2495.24,1990.79],[2542.47,2144.66],[2546.64,2156.67]]],["","S1400",123856905,[[2731.95,2508.33],[2734.3,2513.89]]],["Fulton St","S1400",123827084,[[2430.41,1779.44],[2385.68,1796.56],[2348.37,1809.9],[2311.37,1824.02],[2275.89,1841.14]]],["","S1400",123856911,[[2877.22,2397.6],[2848.86,2354.35],[2840.52,2343.01],[2835.29,2339.12],[2830.66,2338.23],[2825.66,2340.89],[2820.81,2344.79],[2815.95,2349.46],[2807.84,2361.46]]],["Marion Dr","S1400",123851282,[[2333.44,2608.62],[2338.9,2603.28],[2348.15,2592.16],[2379.61,2557.25],[2443.07,2491.99],[2474.99,2461.08]]],["Soucy Rd","S1400",123837359,[[4166.01,4258.42],[4209.45,4211.28],[4305.89,4116.33],[4329.78,4094.2],[4335.46,4090.31]]],["Gerard Dr","S1400",625140714,[[817.49,4111.66],[805.06,4123.89],[800.66,4127.56],[795.73,4131.67],[790.2,4136.12],[777.31,4145.9],[770.48,4150.68],[763.89,4155.02],[757.21,4159.47],[750.47,4163.91],[743.72,4168.47],[737.2,4173.47],[730.75,4178.92],[724.54,4184.59],[713.16,4197.16],[707.78,4204.16],[702.55,4211.61],[697.54,4219.39],[692.99,4227.62],[689.05,4236.07],[685.79,4244.74],[683.06,4253.75],[680.94,4263.09],[679.35,4272.65],[677.68,4282.32],[675.56,4291.99],[672.98,4301.67],[669.87,4311.0],[666.31,4320.23],[662.14,4329.46],[657.28,4338.58],[652.05,4347.92],[645.99,4356.92],[639.09,4365.71],[631.81,4374.82],[624.0,4383.72],[615.96,4392.72],[607.77,4401.51],[599.43,4410.29],[583.21,4426.41],[575.55,4433.52],[567.74,4440.2],[552.05,4453.2],[543.71,4460.1],[534.76,4467.66],[525.74,4475.55],[516.86,4483.89],[507.99,4492.67],[498.82,4502.23],[489.65,4512.02],[480.55,4522.25],[471.6,4532.81],[462.5,4543.7],[453.18,4554.6],[443.7,4565.38],[434.15,4576.06],[405.03,4605.97],[395.86,4615.19],[387.36,4624.2],[379.1,4633.43],[371.37,4642.88],[364.62,4652.55],[358.63,4662.56],[353.62,4672.56],[348.77,4682.57],[344.15,4692.35],[339.83,4701.69],[335.88,4710.36],[332.17,4718.37],[328.15,4725.82],[323.75,4732.82],[320.19,4739.38],[316.32,4745.38],[312.68,4750.17],[308.66,4753.5],[300.93,4756.17]]],["Main St","S1200",123843499,[[2373.24,1622.45],[2375.82,1629.23]]],["St Bruno St","S1400",123848366,[[2687.52,2596.28],[2750.98,2555.14]]],["Roosevelt Ave","S1400",123829290,[[2985.03,3227.56],[3029.77,3187.53]]],["","S1400",123855841,[[2521.01,2603.5],[2507.44,2589.38],[2487.35,2561.81],[2482.8,2558.81],[2476.89,2558.7],[2471.81,2563.59],[2471.05,2571.15],[2473.55,2577.6],[2481.21,2589.05],[2495.01,2614.73],[2497.06,2623.51],[2492.81,2631.3],[2481.74,2637.19]]],["McBride Ave","S1400",123827325,[[3200.44,2928.93],[3162.15,2864.78],[3138.04,2820.19],[3133.56,2813.41]]],["Jackson St","S1400",123827305,[[2733.39,2154.78],[2782.75,2126.32]]],["Acadia Ter","S1400",123848416,[[2178.46,2024.03],[2190.29,2011.69],[2198.4,2002.57],[2204.92,1992.01]]],["Main St","S1200",123827403,[[2873.88,2947.27],[2886.47,2954.5]]],["School Dr","S1400",123851302,[[2521.01,2603.5],[2518.82,2614.51],[2520.33,2621.62],[2524.81,2635.97],[2558.77,2737.36],[2562.94,2753.15],[2566.36,2759.15],[2571.28,2761.16],[2585.77,2757.26],[2601.38,2752.26],[2617.53,2750.48],[2634.21,2751.26],[2650.29,2748.15],[2666.67,2742.37],[2682.06,2733.58],[2703.59,2722.46]]],["Main St","S1200",123848419,[[2663.86,2528.01],[2671.44,2553.36]]],["","S1400",123855905,[[437.94,1124.7],[441.73,1120.92],[455.75,1105.8],[492.83,1058.88],[505.95,1044.31],[519.97,1029.53],[533.09,1016.52],[561.75,990.28],[574.87,977.72],[594.2,962.49],[636.81,930.8],[651.9,915.79],[655.39,910.34],[657.36,903.23],[658.65,895.33],[658.65,879.66],[657.51,872.32],[653.42,859.2],[650.54,851.75],[648.56,843.19],[648.79,835.74],[651.29,828.62],[655.39,822.73],[663.42,813.28],[724.84,748.46],[790.8,676.75],[799.22,666.64],[803.46,660.52],[807.41,653.29],[809.53,646.51],[810.89,639.62],[810.82,631.72],[808.92,615.71],[810.21,608.15],[813.32,601.59],[817.26,595.92],[821.81,590.81],[856.92,555.12],[881.26,528.44]]],["Washington Ave","S1400",123827110,[[3208.85,3350.63],[3241.46,3385.76]]],["","S1400",123855892,[[1345.73,2029.59],[1377.57,1996.68],[1400.09,1974.56],[1490.01,1882.94],[1534.52,1836.8],[1691.09,1674.82],[1713.99,1651.91],[1803.23,1559.41],[1918.09,1443.45],[1940.92,1419.44],[2034.78,1323.26]]],["Leola Ave","S1400",123835463,[[2247.23,2095.63],[2290.98,2137.55],[2316.23,2162.9]]],["","S1400",123855843,[[2578.71,2591.83],[2574.85,2579.04],[2569.08,2566.03],[2558.62,2548.13],[2546.41,2532.79],[2537.32,2524.68],[2526.78,2521.01],[2515.48,2524.34],[2510.63,2529.35],[2508.13,2536.57],[2508.28,2543.8],[2517.07,2562.37],[2524.12,2575.04],[2537.62,2597.05]]],["Lafayette St","S1400",123848376,[[3337.37,3222.44],[3301.96,3256.68]]],["Brook Ave","S1400",123843745,[[2944.92,2675.99],[2980.86,2741.81],[2991.02,2762.49]]],["Main St","S1200",123827157,[[3443.59,3476.49],[3448.98,3482.05]]],["Champlain St","S1400",123848381,[[2286.81,1692.83],[2247.91,1733.3],[2207.73,1773.32]]],["School Dr","S1400",123851300,[[2537.62,2597.05],[2526.32,2599.61],[2521.01,2603.5]]],["Gerard","S1400",123855788,[[958.44,4004.81],[944.64,4018.27],[902.41,4053.29],[884.44,4066.52],[869.96,4075.3],[848.96,4087.42],[831.9,4099.54],[817.49,4111.66]]],["Poplar St","S1400",123848382,[[2787.52,3121.93],[2743.32,3168.41],[2703.44,3208.21]]],["","S1400",123855884,[[2579.4,1720.62],[2591.6,1743.52],[2607.6,1775.66],[2611.54,1780.66],[2615.79,1784.44],[2620.79,1786.33],[2631.64,1785.88],[2642.78,1784.11],[2654.91,1788.33],[2663.86,1802.45],[2668.41,1817.13],[2669.09,1840.81],[2665.76,1872.38],[2666.97,1888.17],[2672.12,1901.51],[2704.65,1955.1],[2728.08,2000.57],[2751.74,2043.93],[2772.28,2076.73]]],["McKinley St","S1400",123848389,[[3033.25,3314.28],[2994.36,3347.85],[2869.18,3475.71],[2837.56,3508.51],[2818.91,3531.63]]],["Main St","S1200",123826997,[[2569.62,2226.16],[2587.58,2291.42]]],["","S1400",632874065,[[3584.01,3621.13],[3574.84,3623.25],[3563.92,3633.47],[3558.54,3640.81],[3554.59,3646.37],[3550.8,3650.37],[3545.8,3655.82],[3537.23,3664.16],[3532.07,3669.27],[3523.51,3677.39],[3517.44,3683.17],[3511.53,3688.95],[3502.88,3696.96],[3497.35,3702.29],[3491.81,3707.85],[3486.81,3713.08],[3480.59,3720.19],[3477.56,3724.31],[3475.51,3728.09],[3484.84,3736.32],[3490.3,3742.76],[3496.97,3750.43],[3504.4,3757.33],[3512.06,3762.44],[3519.94,3766.67],[3527.37,3769.89],[3532.38,3771.67]]],["Garfield Ave","S1400",123827032,[[2522.08,1749.75],[2498.04,1681.15],[2480.15,1631.68],[2464.76,1587.54]]],["Alexander Rd","S1400",123827264,[[0.0,1145.24],[15.54,1152.05],[25.78,1156.61]]],["Champlain St","S1400",123848378,[[2375.82,1629.23],[2360.35,1635.79],[2352.32,1634.9]]],["Castonguay Rd","S1400",649921257,[[525.51,3749.21],[524.07,3746.99],[517.02,3730.53],[511.03,3712.19],[508.37,3697.18],[507.16,3683.84],[506.93,3665.72],[507.24,3633.36],[508.37,3625.25],[511.48,3546.31],[512.47,3499.28],[512.54,3485.05],[514.44,3455.47]]],["St Marys Brook Rd","S1400",625140316,[[0.0,4381.17],[4.32,4376.27],[26.08,4350.7],[47.08,4324.79],[100.76,4256.97],[113.73,4241.96],[139.89,4213.39],[198.04,4151.68],[216.09,4133.89],[226.17,4125.56],[250.21,4108.43],[256.73,4104.21]]],["Main St","S1200",123843152,[[2108.86,974.05],[2175.81,1133.7]]],["High St","S1400",123827096,[[2933.55,3173.3],[2969.57,3135.5],[3041.44,3063.45]]],["School Dr","S1400",123851294,[[2671.44,2553.36],[2656.28,2560.81]]],["Lynne St","S1400",123827285,[[2088.77,1656.8],[2167.85,1578.87],[2199.23,1546.62],[2231.08,1515.83],[2267.09,1493.04],[2314.41,1472.02]]],["","S1400",123855864,[[2794.27,2119.65],[2804.05,2104.19],[2807.84,2089.18],[2808.15,2080.96],[2807.61,2073.28],[2804.28,2067.95],[2799.27,2066.06],[2788.81,2068.39],[2772.28,2076.73]]],["Cyr Ave","S1400",123827308,[[2770.08,2224.93],[2755.98,2196.92],[2733.39,2154.78]]],["McKinley St","S1400",123848388,[[3045.99,3302.05],[3033.25,3314.28]]],["Main St","S1200",647731134,[[3167.23,3194.2],[3181.94,3208.1],[3195.13,3221.66],[3237.21,3263.36],[3266.86,3292.6]]],["Watermill Rd","S1400",123827395,[[2499.33,3039.11],[2499.41,3030.77],[2501.98,3025.1],[2506.15,3020.54],[2511.23,3017.31],[2522.0,3013.98],[2533.15,3015.31],[2543.84,3019.76],[2580.31,3038.22],[2616.4,3058.23],[2653.02,3077.46],[2689.71,3095.47],[2727.09,3110.93],[2766.22,3118.82],[2787.52,3121.93]]],["St Bruno St","S1400",123848370,[[2877.37,2466.86],[2901.78,2450.96],[2907.09,2447.07]]],["Bridge St","S1400",123827324,[[3200.44,2928.93],[3213.4,2920.37],[3224.7,2916.03]]],["Franklin St","S1400",123848393,[[3191.42,3508.4],[3213.25,3508.73],[3229.4,3506.95],[3240.02,3504.73]]],["Pierce St","S1400",123827290,[[2373.24,1622.45],[2392.5,1614.0],[2429.5,1599.88],[2464.76,1587.54]]],["Reagan Dr","S1400",123855808,[[3033.25,3314.28],[3044.63,3328.62],[3058.81,3343.85],[3065.33,3352.63],[3068.44,3360.42]]],["St Bruno St","S1400",123848368,[[2821.34,2507.11],[2833.77,2497.66],[2848.1,2487.99],[2877.37,2466.86]]],["Laplante Hts","S1400",123842416,[[2059.2,2423.06],[2067.38,2418.5],[2145.4,2340.56],[2271.57,2211.37],[2316.23,2162.9]]],["","S1400",123855792,[[3654.3,3696.18],[3644.59,3708.63],[3639.81,3713.63],[3635.72,3720.53],[3640.35,3736.87]]],["Main St","S1200",123826995,[[2430.41,1779.44],[2479.39,1936.87]]],["","S1400",123858651,[[2794.19,3996.03],[2816.56,3982.02],[2826.04,3974.69],[2832.1,3976.02],[2837.26,3979.24],[2849.77,3993.25],[2856.22,3997.7],[2855.46,4004.93],[2855.31,4006.48],[2852.42,4012.49],[2843.78,4023.38],[2839.38,4027.16],[2834.0,4028.16],[2828.39,4028.05],[2822.7,4026.16],[2813.07,4018.27],[2794.19,3996.03]]],["","S1400",123858071,[[2640.58,4401.51],[2649.91,4392.39]]],["Poplar St","S1400",123827185,[[2490.61,3418.12],[2422.15,3487.49],[2390.3,3519.07],[2375.82,3531.19],[2364.22,3540.3]]],["","S1400",123855851,[[2474.99,2461.08],[2488.41,2467.2],[2493.34,2466.08],[2497.97,2462.97],[2554.3,2411.94],[2556.42,2403.82],[2552.1,2391.82]]],["","S1400",123858072,[[2621.1,4380.16],[2616.32,4385.61],[2613.97,4393.39],[2615.71,4400.28],[2619.28,4405.06],[2623.83,4408.73],[2629.29,4410.07],[2640.58,4401.51]]],["","S1400",123856890,[[2662.95,4322.79],[2660.68,4334.24],[2657.34,4343.36],[2649.0,4353.59],[2630.65,4370.82]]],["Acadia Ter","S1400",123851288,[[2062.08,2137.77],[2082.7,2119.98],[2093.92,2108.53]]],["Fulton St","S1400",123848415,[[2092.94,2028.92],[2032.36,2089.74],[2012.87,2108.64]]],["Alexander Rd","S1400",123848413,[[292.97,1273.46],[332.93,1291.58],[432.78,1335.16],[561.9,1392.2],[643.56,1427.66],[674.65,1442.12],[715.59,1462.57],[736.44,1474.36],[745.01,1480.14]]],["Washington Ave","S1400",123827108,[[3188.23,3332.4],[3208.85,3350.63]]],["Acadia Ter","S1400",123848417,[[2204.92,1992.01],[2204.85,1980.23],[2203.1,1970.78],[2195.67,1960.88],[2176.64,1942.09]]],["Champlain St","S1400",123827068,[[1661.37,2320.77],[1616.79,2363.02],[1572.66,2406.05]]],["Park St","S1400",123827035,[[2748.78,2773.72],[2766.29,2766.38],[2781.76,2761.49],[2818.15,2743.59],[2921.57,2688.33]]],["Sullivan Rd","S1500",624366237,[[0.0,2219.92],[62.02,2251.4],[166.27,2303.32],[341.11,2391.93],[382.89,2412.38],[522.85,2483.98],[615.43,2530.23],[625.74,2534.9],[646.97,2543.46],[657.97,2547.13],[679.12,2553.36],[690.11,2555.81],[701.03,2557.7],[712.48,2559.14],[732.88,2560.48],[753.65,2560.25],[776.17,2558.47],[788.0,2556.7],[798.08,2554.03],[808.7,2550.47],[819.24,2546.24],[829.62,2541.24],[838.95,2535.68],[858.51,2521.78]]],["Poplar St","S1400",123848420,[[2596.53,3314.16],[2570.22,3338.74],[2534.13,3374.31]]],["","S1400",623805026,[[3684.47,3720.08],[3705.32,3702.52],[3714.88,3693.4]]],["Sullivan Rd","S1400",123855882,[[1345.73,2029.59],[1315.63,2060.83],[1288.56,2088.18]]],["McKinley St","S1400",123827103,[[3049.63,3298.04],[3064.19,3285.92],[3108.17,3245.79]]],["Franklin St","S1400",123849822,[[2818.91,3531.63],[2775.16,3517.07],[2763.87,3510.17],[2755.22,3501.39]]],["Main St","S1200",614380088,[[3053.57,3075.57],[3067.6,3091.69],[3074.5,3098.7]]],["Park St","S1400",123843502,[[2921.57,2688.33],[2944.92,2675.99]]],["Center St","S1400",123827091,[[2682.74,2990.07],[2687.97,2984.96],[2722.92,2959.28],[2758.48,2939.27],[2794.8,2922.26],[2804.89,2916.58],[2817.85,2910.36]]],["Main St","S1200",123827007,[[3360.57,3389.88],[3390.37,3421.56],[3443.59,3476.49]]],["Main St","S1200",123848346,[[2314.41,1472.02],[2338.82,1532.84],[2358.84,1581.31],[2367.25,1602.77],[2372.41,1619.67]]],["Laplante Hts","S1400",123834344,[[2409.03,2002.91],[2408.65,2028.15],[2412.21,2044.27],[2411.91,2056.61]]],["","S1400",123856908,[[2849.69,2421.06],[2837.79,2433.95],[2806.48,2465.75],[2797.15,2473.75],[2786.54,2479.43],[2781.61,2483.21],[2777.97,2489.88],[2775.47,2496.21],[2758.03,2515.34],[2753.25,2519.45],[2747.72,2521.12],[2734.3,2513.89]]],["","S1400",123857821,[[2692.06,4348.47],[2708.59,4362.59],[2713.37,4368.04],[2716.02,4376.38],[2713.67,4382.6],[2706.17,4390.83],[2674.63,4423.19],[2670.08,4426.63],[2664.54,4425.85],[2655.52,4417.4],[2640.58,4401.51]]],["Lynne St","S1400",123829308,[[1539.22,2208.81],[1649.08,2097.52],[1776.46,1972.33],[2062.15,1685.04],[2088.77,1656.8]]],["Acadia Ter","S1400",123851293,[[2140.7,2061.83],[2166.1,2035.82],[2178.46,2024.03]]],["Madison Ave","S1400",123848384,[[2768.19,3338.62],[2713.52,3279.92]]],["Main St","S1200",625028516,[[3457.92,3491.27],[3533.67,3570.21],[3584.01,3621.13]]],["Morse St","S1400",123827081,[[1847.51,1292.69],[1868.81,1283.13],[1906.11,1264.12],[1980.12,1229.21],[2016.74,1211.19],[2126.22,1159.16],[2175.81,1133.7]]],["Washington Ave","S1400",123827114,[[3303.17,3449.36],[3254.73,3400.22],[3241.46,3385.76]]],["Tyler St","S1400",123827306,[[2624.21,2406.16],[2715.87,2356.79],[2750.45,2333.89],[2784.94,2305.87],[2794.8,2297.09],[2800.79,2293.2],[2802.99,2287.31]]],["Pierce St","S1400",123849605,[[2555.89,1551.85],[2595.7,1536.95]]],["Ferry St","S1400",123848398,[[2579.4,1720.62],[2605.25,1704.95],[2625.95,1690.6]]],["Adams St","S1400",123827087,[[2392.27,2309.43],[2410.55,2290.98],[2438.14,2264.4],[2481.44,2221.82]]],["Dufour Dr","S1400",649912951,[[3235.92,2911.8],[3243.73,2916.58],[3250.63,2922.14],[3262.31,2930.59],[3276.94,2948.6],[3286.95,2965.84],[3310.53,3010.2],[3316.37,3021.87]]],["","S1400",123855795,[[3652.1,3662.05],[3636.25,3676.17]]],["Castonguay Rd","S1400",123827023,[[577.9,3800.8],[557.66,3786.68],[553.11,3782.9],[542.11,3772.45],[537.79,3767.56],[532.71,3760.44],[525.51,3749.21]]],["Franklin St","S1400",123848431,[[3401.74,3351.08],[3422.59,3330.4],[3427.22,3325.06],[3430.32,3317.94]]],["Main St","S1200",123831317,[[2687.52,2596.28],[2728.23,2712.35]]],["Main St","S1200",123827126,[[2847.27,2932.15],[2855.15,2937.93],[2873.88,2947.27]]],["Violette St","S1400",648247411,[[2273.77,3073.46],[2442.01,2934.04],[2475.6,2907.02],[2509.79,2885.01],[2546.49,2870.11],[2658.17,2826.31],[2694.95,2812.85],[2731.57,2800.18],[2754.46,2791.17]]],["High St","S1400",123827097,[[2933.55,3173.3],[2896.85,3209.77],[2833.39,3274.36],[2768.19,3338.62]]],["High St","S1400",123827099,[[2768.19,3338.62],[2697.52,3408.67]]],["Maple Ave","S1400",123827093,[[2698.81,3212.77],[2641.27,3162.52],[2622.46,3144.84]]],["Hamlin Rd","S1200",123837358,[[4166.01,4258.42],[4194.59,4285.99],[4227.57,4315.23],[4295.35,4368.37],[4331.44,4390.94],[4367.84,4411.18],[4378.68,4416.63],[4453.97,4452.65]]],["Castonguay Rd","S1400",123827019,[[1967.76,4992.09],[1928.1,4936.95],[1848.87,4824.32],[1824.61,4791.08],[1799.36,4759.06],[1782.07,4738.83],[1760.09,4714.81],[1727.48,4683.57],[1689.19,4650.66]]],["Freight Yard Dr","S1400",123827344,[[3222.35,3560.09],[3240.02,3504.73]]],["Main St","S1200",614380089,[[3074.5,3098.7],[3078.82,3102.92]]],["Main St","S1200",625028517,[[3584.01,3621.13],[3596.9,3634.14],[3636.25,3676.17]]],["School Dr","S1400",123851296,[[2656.28,2560.81],[2611.47,2582.6],[2600.63,2587.38],[2578.71,2591.83]]],["Franklin St","S1400",123849823,[[2755.22,3501.39],[2738.77,3500.95],[2727.93,3499.95],[2690.47,3491.27],[2652.49,3479.38],[2634.21,3472.04]]],["Produce Dr","S1400",654762237,[[1581.15,707.66],[1579.1,730.01],[1573.87,755.8],[1566.29,770.48],[1552.49,787.27],[1535.36,806.17]]],["Maple Ave","S1400",123827094,[[2622.46,3144.84],[2542.17,3078.35],[2504.64,3045.44],[2499.33,3039.11]]],["Hamlin Rd","S1200",123827355,[[4524.48,4494.01],[4532.75,4500.46],[4546.09,4512.35],[4576.27,4545.37],[4605.46,4582.84],[4661.94,4658.11],[4715.25,4737.38],[4764.15,4822.21],[4800.0,4897.45]]],["Cyr Ave","S1400",123827398,[[2802.99,2287.31],[2800.87,2280.75],[2770.08,2224.93]]],["Elder Ave","S1400",123827085,[[2275.89,1841.14],[2253.22,1817.35],[2207.73,1773.32]]],["Park St","S1400",123827040,[[2944.92,2675.99],[2997.62,2647.53]]],["Pierce St","S1400",123834338,[[2464.76,1587.54],[2480.07,1581.42]]],["Birch Ave","S1400",123827038,[[2861.6,2579.49],[2904.66,2658.2],[2921.57,2688.33]]],["Jefferson St","S1400",123848391,[[3158.66,3469.59],[3140.24,3486.16],[3116.66,3512.4]]],["St Bruno St","S1400",123843883,[[2935.37,2427.39],[2940.38,2423.72],[2944.85,2415.39],[2943.41,2407.05],[2937.04,2394.71],[2913.08,2351.9],[2889.05,2307.87],[2864.25,2264.63],[2843.1,2225.6]]],["US Hwy 1a","S1200",623805031,[[3680.0,3723.75],[3684.55,3729.2]]],["Poplar St","S1400",123848383,[[2703.44,3208.21],[2698.81,3212.77]]],["","S1400",623805025,[[3680.0,3723.75],[3684.47,3720.08]]],["","S1400",123827270,[[25.78,1156.61],[0.0,1207.89]]],["Washington Ave","S1400",123827107,[[3188.23,3332.4],[3164.95,3307.27],[3132.65,3274.92],[3108.17,3245.79]]],["","S1400",123857820,[[2649.91,4392.39],[2675.08,4366.93],[2692.06,4348.47]]],["Franklin St","S1400",123827343,[[3240.02,3504.73],[3250.4,3499.95],[3260.94,3492.27],[3303.17,3449.36]]],["Main St","S1200",123848348,[[2933.63,2974.06],[2955.99,2985.63],[2989.96,3011.53],[3021.5,3043.55],[3028.55,3049.22]]],["Marion Dr","S1400",123851284,[[2474.99,2461.08],[2516.69,2420.83],[2552.1,2391.82]]],["St John Ave","S1400",123851732,[[3152.29,3031.88],[3166.62,3047.11]]],["","S1400",123856910,[[2849.69,2421.06],[2841.96,2407.83],[2830.51,2390.7],[2807.84,2361.46]]],["Bridge St","S1400",123827044,[[3123.63,3002.75],[3157.9,2966.5],[3200.44,2928.93]]],["Notre Dame St","S1400",123827314,[[2936.51,2537.68],[2964.33,2520.23],[2972.83,2516.0]]],["Lafayette St","S1400",123827392,[[3358.98,3201.76],[3337.37,3222.44]]],["Main St","S1200",642914937,[[3448.98,3482.05],[3454.21,3487.38],[3457.92,3491.27]]],["","S1400",123855847,[[2877.37,2466.86],[2855.53,2432.62],[2849.69,2421.06]]],["Lafayette St","S1400",123848377,[[3301.96,3256.68],[3282.63,3275.36],[3266.86,3292.6]]],["Jackson St","S1400",123827164,[[2782.75,2126.32],[2794.27,2119.65]]],["Main St","S1200",123826992,[[2175.81,1133.7],[2229.03,1264.01],[2269.22,1359.95],[2314.41,1472.02]]],["Riverview Dr","S1500",123827053,[[3422.82,4360.15],[3427.82,4366.04],[3433.66,4368.71],[3440.03,4366.93],[3444.05,4361.37],[3448.9,4356.59]]],["Main St","S1200",123826998,[[2587.58,2291.42],[2600.25,2333.0],[2610.26,2360.57]]],["Wright St","S1400",123858565,[[1796.33,1102.68],[1774.95,1099.35],[1758.57,1101.57],[1742.8,1111.24],[1730.67,1128.92],[1725.81,1145.82],[1725.36,1169.28],[1726.72,1172.06],[1731.2,1180.95],[1740.98,1185.29],[1751.14,1181.07],[1757.58,1168.72],[1761.37,1145.82],[1768.65,1125.25],[1775.86,1114.25],[1796.33,1102.68]]],["Ferry St","S1400",123848396,[[2559.83,1731.29],[2579.4,1720.62]]],["Madore Ave","S1400",123842419,[[2596.53,3314.16],[2609.57,3328.4],[2697.52,3408.67]]],["Roy Dr","S1400",648247472,[[2848.48,3007.64],[2816.18,3044.78]]],["","S1400",123856893,[[2770.31,4012.6],[2780.24,4004.59],[2794.19,3996.03]]],["Champlain St","S1400",123827067,[[1835.53,2149.78],[1695.18,2288.86],[1661.37,2320.77]]],["St Francis","S1400",123855805,[[2634.21,3472.04],[2588.72,3460.7]]],["","S1400",123858601,[[3640.35,3736.87],[3627.99,3748.99],[3617.37,3755.66],[3612.06,3759.89],[3606.98,3765.56],[3606.45,3773.34],[3608.96,3778.9],[3613.2,3782.45],[3617.9,3784.9],[3622.83,3783.46],[3632.38,3777.23],[3642.7,3769.0],[3647.32,3764.55],[3651.19,3762.0],[3652.63,3755.55],[3651.11,3748.99],[3640.35,3736.87]]],["Acadia Ter","S1400",123851292,[[2096.42,2106.19],[2106.13,2097.74],[2140.7,2061.83]]],["Champlain St","S1400",624366239,[[1262.71,2743.26],[1253.99,2746.15],[1249.59,2748.59],[1239.88,2754.26],[1229.72,2762.04],[1220.7,2770.61]]],["","S1400",123855860,[[2093.92,2108.53],[2076.56,2091.85],[2071.71,2086.74]]],["St Francis","S1400",123855806,[[2588.72,3460.7],[2571.97,3457.03],[2534.51,3444.36],[2519.04,3435.91],[2508.13,3429.12],[2493.64,3415.0]]],["Champlain St","S1400",624366240,[[1220.7,2770.61],[1214.86,2775.28],[1210.16,2780.39],[1187.27,2802.96],[1120.47,2871.56],[1075.2,2917.14],[1029.41,2962.95],[1002.34,2990.41],[980.58,3013.65],[952.91,3040.77],[862.45,3132.83],[840.01,3154.62],[795.2,3199.43],[771.77,3221.22],[744.7,3247.79],[721.12,3268.8],[679.8,3307.27],[609.74,3369.64],[595.11,3381.87],[563.27,3410.34],[544.62,3427.12],[539.31,3431.13],[514.44,3455.47]]],["Wright St","S1400",123827284,[[2108.86,974.05],[2055.56,1000.62],[1983.68,1038.87],[1948.12,1058.99],[1912.03,1077.78],[1873.44,1093.12],[1835.68,1102.24],[1819.07,1103.02],[1796.33,1102.68]]],["Park St","S1400",123827315,[[2997.62,2647.53],[3023.78,2633.41]]],["Castonguay Rd","S1400",640094729,[[1689.19,4650.66],[1569.02,4542.04],[1526.64,4503.01],[1512.99,4489.67],[1499.64,4475.77],[1486.3,4460.43],[1476.14,4447.2],[1474.02,4444.42],[1461.96,4427.85],[1408.89,4349.25],[1365.67,4287.55],[1353.69,4270.87],[1341.48,4254.75],[1328.82,4239.52],[1311.69,4220.06],[1284.85,4192.15],[1267.03,4174.81],[1248.3,4158.58],[1229.19,4143.46],[1209.4,4129.56],[1178.85,4110.66],[1137.3,4088.53],[1126.99,4084.09],[1116.68,4078.53],[1066.18,4054.85],[1010.07,4028.27],[994.53,4021.38],[979.22,4013.38],[968.52,4008.48],[958.44,4004.81]]],["Cleveland Ave","S1400",123827307,[[2733.39,2154.78],[2721.94,2134.43],[2698.81,2090.74],[2650.44,2002.69],[2639.14,1987.56]]],["","S1400",123855878,[[2207.73,1773.32],[2183.54,1751.75],[2174.67,1742.19],[2169.97,1738.74],[2164.59,1737.3],[2159.66,1739.52],[2150.79,1748.31],[2145.25,1757.87],[2140.78,1762.43]]],["Champlain St","S1400",123827066,[[2207.73,1773.32],[2129.48,1853.37],[2101.73,1880.61],[2057.22,1926.42],[2034.17,1949.1],[1966.47,2017.36],[1944.56,2040.82],[1921.13,2063.39],[1875.71,2108.86],[1853.72,2131.88],[1835.53,2149.78]]],["Main St","S1200",123827321,[[2671.44,2553.36],[2687.52,2596.28]]],["Main St","S1200",123848351,[[3078.82,3102.92],[3091.18,3115.04],[3137.36,3162.07],[3167.23,3194.2]]],["Riverview Dr","S1400",123827236,[[3685.53,4116.33],[3723.67,4076.97],[3862.57,3939.55]]],["Main St","S1200",123848349,[[3028.55,3049.22],[3041.44,3063.45]]],["","S1400",123856909,[[2849.69,2421.06],[2877.22,2397.6]]],["State St","S1200",123848352,[[3448.98,3482.05],[3434.19,3498.28],[3425.4,3509.95],[3416.22,3520.85],[3410.46,3531.3]]],["St Francis","S1400",123855804,[[3191.42,3508.4],[3183.15,3496.5],[3176.1,3487.49],[3158.66,3469.59]]],["Lincoln St","S1400",123827106,[[3000.96,3520.18],[3048.27,3469.48],[3111.35,3404.33],[3143.27,3372.76],[3188.23,3332.4]]],["Smith St","S1400",123827353,[[3797.29,3863.06],[3693.95,3966.46],[3684.4,3976.35]]],["Riverview Dr","S1400",123827191,[[3472.78,4332.8],[3536.24,4269.87],[3685.53,4116.33]]],["Upland Rd","S1400",635726396,[[3315.23,3623.02],[3292.71,3615.35],[3276.49,3615.46],[3238.35,3617.69],[3187.85,3621.91],[3101.72,3627.69],[3063.66,3631.14],[3025.67,3635.81],[2987.23,3642.03],[2970.32,3643.48],[2953.72,3642.81],[2937.27,3639.59],[2899.96,3630.81],[2862.05,3627.36],[2812.54,3626.8],[2806.55,3626.14]]],["","S1400",123855857,[[2062.08,2137.77],[2066.63,2162.01]]],["","S1400",123855858,[[2096.42,2106.19],[2104.54,2114.31],[2108.18,2120.31]]],["Tower Dr","S1400",123848429,[[2692.75,4072.63],[2614.5,4008.71],[2591.3,3990.81]]],["Alexander Rd","S1400",123848412,[[25.78,1156.61],[173.55,1222.42],[226.32,1245.44],[251.72,1257.0],[292.97,1273.46]]],["Adams St","S1400",123827295,[[2481.44,2221.82],[2503.12,2200.47],[2546.64,2156.67]]],["Main St","S1200",123827002,[[2817.85,2910.36],[2847.27,2932.15]]],["Alexander Rd","S1400",123827287,[[1539.22,2208.81],[1566.14,2234.61],[1612.54,2277.41],[1661.37,2320.77]]],["St Bruno St","S1400",123848367,[[2750.98,2555.14],[2821.34,2507.11]]],["","S1400",123856897,[[3714.88,3693.4],[3756.81,3656.04],[3762.34,3652.49]]],["Acadia Ter","S1400",123851290,[[2093.92,2108.53],[2096.42,2106.19]]],["Sullivan Rd","S1400",123855881,[[1288.56,2088.18],[1224.64,2152.78],[1143.59,2236.05],[1115.99,2264.4]]],["Riverview Dr","S1500",123827142,[[3448.9,4356.59],[3472.78,4332.8]]],["Main St","S1200",654762231,[[1545.21,0.0],[1554.31,16.12],[1703.3,275.06],[1856.91,530.55],[1886.17,581.69]]],["Marist Dr","S1400",123827350,[[2591.3,3990.81],[2550.36,4034.5],[2487.5,4098.43],[2450.43,4134.78]]],["Ferry St","S1400",123848399,[[2625.95,1690.6],[2645.81,1674.93],[2650.74,1672.15]]],["Industrial Dr","S1400",654762236,[[1581.15,707.66],[1501.99,701.43],[1483.87,702.77],[1470.07,708.33],[1456.73,718.89],[1352.93,823.62]]],["State St","S1200",123857157,[[3410.46,3531.3],[3427.75,3521.29],[3438.13,3513.07],[3457.92,3491.27]]],["School Dr","S1400",123851298,[[2578.71,2591.83],[2537.62,2597.05]]],["Laplante Hts","S1400",123842429,[[2409.03,2002.91],[2394.85,2000.57],[2363.16,1990.68],[2352.24,1991.01],[2342.84,1998.24],[2329.04,2012.14]]],["Roy Dr","S1400",648247463,[[2886.47,2954.5],[2874.94,2972.4],[2852.42,3002.08],[2848.48,3007.64]]],["Lake Rd","S1400",123827024,[[514.44,3455.47],[471.83,3490.61],[451.74,3506.51],[441.65,3513.51],[432.25,3519.29],[421.94,3524.85],[411.55,3529.85],[389.03,3538.75],[368.49,3545.53],[345.82,3551.42],[334.75,3553.54],[313.74,3556.09],[301.92,3556.98],[279.7,3557.43],[258.55,3555.98],[246.57,3554.31],[226.78,3550.31],[215.1,3547.31],[193.87,3540.97],[182.73,3536.86],[163.09,3528.74],[152.85,3523.74],[142.01,3517.85],[121.69,3504.73],[103.34,3490.38],[93.87,3482.27],[75.14,3464.48],[51.48,3438.24],[0.0,3376.54]]],["State St","S1200",123827009,[[1967.76,4992.09],[1919.38,5055.02],[1892.92,5095.05],[1868.81,5139.3],[1846.75,5186.1],[1755.9,5400.0]]],["","S1400",123856891,[[2692.06,4348.47],[2662.95,4322.79]]],["Franklin St","S1400",123848430,[[3360.57,3389.88],[3401.74,3351.08]]],["St John Ave","S1400",123851736,[[3200.59,3082.13],[3236.15,3118.15]]],["Tower Dr","S1400",123827349,[[2591.3,3990.81],[2551.34,3957.23],[2536.48,3945.44],[2528.22,3933.55],[2520.33,3923.43],[2510.93,3919.98],[2483.26,3919.1],[2466.5,3921.76],[2455.96,3927.43],[2448.0,3938.44],[2443.0,3952.89],[2441.78,3967.9],[2446.03,3981.91],[2453.0,3994.7]]],["Alexander Rd","S1400",123848401,[[1345.73,2029.59],[1360.36,2042.27],[1420.64,2097.97],[1539.22,2208.81]]],["Main St","S1200",123827006,[[3266.86,3292.6],[3310.53,3339.18],[3360.57,3389.88]]],["","S1400",123855867,[[2178.46,2024.03],[2197.49,2037.48]]],["Main St","S1200",123827330,[[2886.47,2954.5],[2898.22,2959.72],[2933.63,2974.06]]],["","S1400",123855839,[[2537.62,2597.05],[2542.24,2606.06],[2550.43,2614.62],[2560.9,2617.07],[2572.04,2613.29],[2577.65,2602.17],[2578.71,2591.83]]],["Hamlin Rd","S1200",123827137,[[4453.97,4452.65],[4477.7,4463.99],[4513.11,4485.22],[4524.48,4494.01]]],["Poplar St","S1400",123843503,[[2698.81,3212.77],[2687.52,3224.0],[2673.19,3237.34]]],["State St","S1200",123848426,[[2791.01,4159.91],[2750.07,4203.05],[2717.77,4234.85],[2645.21,4309.0]]],["State St","S1200",123848406,[[2975.71,3970.13],[2945.46,4001.37],[2843.48,4104.65]]],["State St","S1200",123827345,[[3315.23,3623.02],[3260.49,3678.5],[3135.46,3806.8],[3071.32,3871.07],[2975.71,3970.13]]],["High St","S1400",123835777,[[2697.52,3408.67],[2678.34,3427.12],[2634.21,3472.04]]],["Bridge St","S1400",123858907,[[3324.02,2840.87],[3331.76,2838.09],[3336.99,2836.2],[3339.42,2835.31],[3341.01,2834.76],[3344.8,2833.42]]],["","S1400",123857819,[[2630.65,4370.82],[2649.91,4392.39]]],["","S1400",123855868,[[2178.46,2024.03],[2160.57,2012.36],[2155.34,2007.35]]],["Main St","S1200",123843500,[[3041.44,3063.45],[3053.57,3075.57]]],["State St","S1200",123848427,[[2645.21,4309.0],[2599.19,4354.7],[2566.43,4386.61],[2413.65,4541.26]]],["St John Ave","S1400",649916145,[[3337.37,3222.44],[3236.15,3118.15]]],["School Dr","S1400",123851303,[[2703.59,2722.46],[2728.23,2712.35]]],["Champlain St","S1400",123827181,[[1572.66,2406.05],[1561.89,2416.5],[1534.75,2445.96],[1530.81,2451.41],[1520.49,2468.42],[1514.81,2480.09],[1513.75,2482.32],[1510.03,2489.21],[1504.95,2502.77]]],["Cote St","S1400",123827309,[[2770.08,2224.93],[2719.21,2248.17],[2681.91,2264.18],[2665.83,2271.52]]],["US Hwy 1a","S1200",123848408,[[3654.3,3696.18],[3680.0,3723.75]]],["Pine St","S1400",123858373,[[2985.03,3227.56],[2939.01,3271.25],[2785.48,3426.12],[2782.37,3429.24],[2768.34,3442.91],[2759.85,3453.47],[2752.04,3466.26],[2750.52,3483.71],[2755.22,3501.39]]],["Montcalm St","S1400",123827316,[[2936.51,2537.68],[2962.29,2582.38],[2997.62,2647.53]]],["Roosevelt Ave","S1400",123827095,[[2835.14,3073.68],[2852.88,3090.92],[2933.55,3173.3]]],["Sullivan Rd","S1500",624366238,[[858.51,2521.78],[878.83,2505.55],[887.7,2497.55],[933.27,2452.07],[1000.6,2382.25],[1067.62,2314.1],[1097.57,2283.3]]],["Hamlin Rd","S1200",623805032,[[3684.55,3729.2],[3759.84,3818.03],[3797.29,3863.06]]],["Main St","S1200",123848418,[[2624.21,2406.16],[2634.14,2440.73],[2663.86,2528.01]]],["Ferry St","S1400",636224431,[[2430.41,1779.44],[2464.98,1769.43],[2472.87,1767.21],[2522.08,1749.75]]],["","S1400",123855891,[[2543.46,1555.19],[2541.03,1495.15],[2539.06,1479.81],[2540.27,1463.8],[2547.93,1432.55],[2548.84,1424.88],[2548.23,1417.1],[2546.04,1410.32],[2542.55,1404.87]]],["Main St","S1200",123827001,[[2754.46,2791.17],[2764.4,2825.31],[2788.81,2872.45],[2800.64,2889.12],[2817.85,2910.36]]],["Pond Rd","S1400",123827092,[[2517.53,3246.12],[2525.19,3237.12],[2534.36,3227.56],[2548.54,3214.66],[2622.46,3144.84]]],["","S1400",123857825,[[2769.7,2381.25],[2747.41,2402.16],[2739.3,2414.16],[2739.22,2422.06],[2743.24,2442.96]]],["Sullivan Rd","S1400",123855883,[[1115.99,2264.4],[1097.57,2283.3]]],["Fulton St","S1400",123827291,[[2012.87,2108.64],[1927.5,2195.47],[1918.25,2205.37],[1912.41,2209.15],[1906.57,2211.81]]],["Hamlin Rd","S1200",123837357,[[3862.57,3939.55],[3901.47,3982.13],[3961.52,4049.84],[4053.87,4149.46],[4117.18,4213.94],[4166.01,4258.42]]],["Jefferson St","S1400",123848390,[[3241.46,3385.76],[3226.6,3401.89],[3195.66,3433.46],[3158.66,3469.59]]],["Madison Ave","S1400",123848385,[[2713.52,3279.92],[2673.19,3237.34]]],["McKinley St","S1400",123827104,[[3108.17,3245.79],[3167.23,3194.2]]],["Main St","S1200",123826996,[[2546.64,2156.67],[2556.2,2181.91],[2569.62,2226.16]]],["","S1400",123855888,[[2555.89,1551.85],[2590.01,1618.45],[2612.15,1664.03],[2625.95,1690.6]]],["Main St","S1200",123826999,[[2610.26,2360.57],[2624.21,2406.16]]],["Grant St","S1400",635168131,[[2873.88,2947.27],[2890.26,2920.25],[2899.58,2910.47],[2907.7,2899.69],[2912.93,2895.91],[2918.99,2896.24],[2924.45,2899.46],[2925.44,2900.69]]],["","S1400",123857826,[[2743.24,2442.96],[2769.1,2419.5],[2778.65,2410.27],[2783.5,2402.04],[2769.7,2381.25]]],["Poplar St","S1400",638992141,[[2835.14,3073.68],[2818.31,3091.36],[2815.88,3093.81],[2787.52,3121.93]]],["St Marys Brook Rd","S1400",123827122,[[256.73,4104.21],[277.8,4090.31],[325.5,4057.29],[337.1,4048.17],[351.05,4036.17],[431.64,3954.67],[478.65,3906.42],[544.01,3841.16],[577.9,3800.8]]],["","S1400",623805022,[[3714.88,3693.4],[3705.02,3680.73],[3683.94,3656.27]]],["Tower Dr","S1400",123848428,[[2791.01,4159.91],[2742.11,4113.88],[2692.75,4072.63]]],["","S1400",123855906,[[292.97,1273.46],[304.19,1255.56],[338.01,1222.98],[360.68,1202.3],[383.65,1180.29],[406.85,1157.27],[428.38,1134.37],[437.94,1124.7]]],["Poplar St","S1400",123848423,[[2493.64,3415.0],[2490.61,3418.12]]],["Pierce St","S1400",123849602,[[2480.07,1581.42],[2525.19,1563.41],[2543.46,1555.19]]],["","S1400",123855787,[[2770.31,4012.6],[2769.02,4025.05],[2775.92,4036.61],[2815.8,4077.97],[2843.48,4104.65]]],["Hamlin Rd","S1200",123827351,[[3797.29,3863.06],[3824.59,3895.64],[3862.57,3939.55]]],["Spruce Ave","S1400",123827397,[[1906.57,2211.81],[1900.2,2211.7],[1894.36,2208.92],[1853.42,2168.34],[1835.53,2149.78]]],["Laplante Hts","S1400",123858371,[[2247.23,2095.63],[2173.08,2170.01],[2001.57,2346.12],[1995.96,2351.35],[1991.87,2356.9],[1992.7,2362.91],[1996.49,2367.58],[2012.57,2384.03],[2027.73,2399.6],[2042.59,2413.72],[2047.14,2417.5],[2059.2,2423.06]]],["Acadia Ter","S1400",123851286,[[2012.87,2108.64],[2027.28,2123.87],[2041.53,2134.21],[2047.06,2136.77],[2062.08,2137.77]]],["Clover Hill Dr","S1400",123827296,[[2479.39,1936.87],[2463.16,1952.32],[2430.11,1980.23],[2421.08,1991.12],[2409.03,2002.91]]],["Main St","S1200",123827322,[[2728.23,2712.35],[2748.78,2773.72]]],["Laplante Hts","S1400",123835462,[[2316.23,2162.9],[2354.21,2126.1],[2395.99,2084.96],[2405.24,2074.29],[2411.83,2060.05],[2411.91,2056.61]]],["Industrial Dr","S1400",654762235,[[1886.17,581.69],[1670.54,704.21],[1656.74,709.11],[1643.93,711.89],[1625.35,711.11],[1581.15,707.66]]],["Hoover Dr","S1400",123855809,[[3045.99,3302.05],[3062.98,3319.72],[3077.31,3332.51],[3087.62,3340.4]]],["Bridge St","S1400",123858796,[[3344.8,2833.42],[3423.88,2808.41]]],["Patricia St","S1400",123842433,[[2088.77,1656.8],[2047.14,1613.0],[2037.97,1604.22],[2028.34,1597.21],[2023.26,1594.99],[2017.87,1594.54],[2012.64,1595.66],[2008.09,1599.44],[1935.23,1673.37]]],["State St","S1200",647718891,[[3410.46,3531.3],[3403.33,3538.3],[3354.13,3585.11],[3315.23,3623.02]]],["","S1400",123855885,[[2286.81,1692.83],[2260.12,1666.59],[2251.47,1655.91]]],["","S1400",123855863,[[2772.28,2076.73],[2786.38,2106.08],[2794.27,2119.65]]],["","S1400",123855844,[[2734.3,2513.89],[2740.21,2527.57],[2750.98,2555.14]]],["Fulton St","S1400",123827086,[[2275.89,1841.14],[2261.48,1857.26],[2199.01,1920.3],[2176.64,1942.09]]],["Bridge St","S1400",123834352,[[3235.92,2911.8],[3290.74,2852.88],[3296.05,2850.88],[3324.02,2840.87]]],["Pierce St","S1400",123849604,[[2543.46,1555.19],[2555.89,1551.85]]],["St Bruno St","S1400",123848371,[[2907.09,2447.07],[2918.69,2439.51],[2935.37,2427.39]]],["","S1400",623805023,[[3683.94,3656.27],[3676.36,3648.48],[3670.52,3647.48],[3655.96,3658.6],[3652.1,3662.05]]],["","S1400",123855845,[[2663.86,2528.01],[2689.49,2518.78],[2731.95,2508.33]]],["Bridge St","S1400",123827043,[[3053.57,3075.57],[3097.78,3029.54],[3111.2,3014.42],[3123.63,3002.75]]],["Lafayette St","S1400",123827109,[[3208.85,3350.63],[3266.86,3292.6]]],["Franklin St","S1400",123848392,[[3116.66,3512.4],[3158.74,3510.62],[3191.42,3508.4]]],["Champlain St","S1400",123827133,[[1504.95,2502.77],[1478.41,2573.71],[1471.29,2594.5],[1458.17,2629.74],[1449.75,2649.64],[1440.81,2666.87],[1432.85,2678.1],[1427.24,2684.44],[1418.06,2694.22],[1396.07,2712.68],[1389.55,2717.24],[1378.86,2723.91],[1373.18,2726.02],[1368.4,2728.91],[1358.01,2732.69],[1352.33,2733.69],[1344.74,2735.81],[1332.99,2737.36],[1309.26,2738.36],[1303.42,2737.7],[1286.89,2738.14],[1275.82,2739.36],[1262.71,2743.26]]],["","S1400",123855869,[[2204.92,1992.01],[2220.77,1994.9],[2232.29,1996.24],[2237.45,1997.46]]],["Bridge St","S1400",123834351,[[3224.7,2916.03],[3235.92,2911.8]]],["","S1400",123857818,[[2630.65,4370.82],[2621.1,4380.16]]],["Poplar St","S1400",123827069,[[2933.63,2974.06],[2855.15,3054.56],[2835.14,3073.68]]],["Alexander Rd","S1400",123848400,[[745.01,1480.14],[756.0,1487.48],[775.87,1502.49],[789.06,1513.94],[858.21,1578.2],[904.46,1620.45],[928.11,1641.57],[1128.2,1827.47],[1183.85,1878.5],[1207.21,1900.51],[1303.42,1989.68],[1345.73,2029.59]]],["Main St","S1200",654762232,[[1886.17,581.69],[2078.45,918.46],[2108.86,974.05]]],["","S1400",123856906,[[2743.24,2442.96],[2755.15,2472.09],[2755.45,2480.43],[2752.87,2487.21],[2744.99,2498.21],[2731.95,2508.33]]]],"water":[[[4737.76,3991.47],[4146.97,3705.07],[4093.22,3670.16],[3694.48,3339.4],[3589.09,3199.87],[3423.88,2808.41],[3381.19,2708.79],[3341.16,2614.18],[3114.91,2377.58],[2964.41,2105.3],[2832.1,1618.45],[2819.82,1563.97],[2553.24,1114.36],[2482.04,994.39],[2343.14,800.61],[2091.57,373.12],[1860.32,170.77],[1870.7,0.0],[1756.58,0.0],[1758.11,68.15],[1915.44,383.24],[1946.83,517.43],[2051.01,674.31],[2224.18,843.97],[2348.83,992.62],[2445.95,1167.5],[2460.74,1197.08],[2511.69,1296.36],[2611.01,1489.59],[2635.81,1537.84],[2689.03,1645.35],[2698.51,1664.59],[2762.5,1844.25],[2852.95,2042.93],[2858.03,2054.05],[3024.16,2374.25],[3068.36,2537.91],[3197.48,2700.9],[3250.33,2738.92],[3259.2,2749.93],[3268.52,2757.6],[3282.78,2771.27],[3309.62,2790.73],[3331.53,2813.19],[3344.12,2830.53],[3344.8,2833.42],[3395.14,2982.85],[3426.99,3119.6],[3517.9,3287.59],[3597.05,3394.88],[3680.83,3465.93],[3814.73,3578.11],[3884.11,3637.03],[3935.06,3675.72],[3929.52,3683.17],[3951.74,3706.96],[4020.51,3755.1],[4216.2,3895.75],[4380.96,3967.68],[4467.01,4001.59],[4561.48,4091.2],[4591.05,4134.67],[4614.25,4121.11],[4648.45,4126.67],[4653.53,4073.41],[4697.43,4058.51],[4800.0,4127.14],[4800.0,4017.23],[4737.76,3991.47]]],"rail":[[[2935.37,2427.39],[2833.09,2222.15],[2782.75,2126.32]],[[2559.83,1731.29],[2480.07,1581.42]],[[2403.87,1442.67],[2395.99,1328.38],[2395.84,1269.9],[2436.32,1218.98],[2460.74,1197.08]],[[2403.87,1442.67],[2089.9,841.3],[1629.4,0.0]],[[2460.74,1197.08],[2497.28,1164.05],[2553.24,1114.36]],[[2782.75,2126.32],[2605.93,1814.35],[2597.37,1798.23],[2559.83,1731.29]],[[2480.07,1581.42],[2452.85,1532.73],[2403.87,1442.67]],[[3207.64,2884.45],[3115.6,2713.68]],[[3115.6,2713.68],[3054.94,2605.95],[3000.35,2508.89],[2935.37,2427.39]]],"streams":[[[256.73,4104.21],[253.24,4190.71],[238.07,4231.4],[207.67,4259.53],[190.0,4290.1],[169.76,4303.0],[126.85,4399.73],[55.96,4478.89],[0.0,4524.97]],[[1501.77,2922.48],[1470.3,2937.71],[1372.42,2942.16],[1293.26,2875.89],[1234.2,2895.46],[1216.15,2889.35],[1198.11,2898.13],[1181.2,2925.7],[1071.34,3000.86],[970.34,3173.86],[900.14,3313.5],[815.22,3376.54],[696.33,3496.94],[685.41,3537.75],[689.96,3559.32],[630.67,3620.91],[631.96,3634.47],[537.56,3692.84],[541.43,3706.41],[525.51,3749.21]],[[4453.97,4452.65],[4386.11,4597.52],[4403.93,4612.86],[4408.93,4651.1],[4396.2,4671.34],[4307.18,4699.69],[4248.65,4684.46],[4162.14,4735.6],[4151.98,4778.96],[4159.56,4822.21],[4149.25,4878.24],[4123.77,4903.82],[4095.87,4893.7],[4027.26,4906.6],[4014.44,4916.82],[3994.05,4967.86],[4006.63,5036.57],[4029.45,5090.15],[4034.31,5232.91],[4044.39,5250.7],[4120.51,5286.5],[4191.56,5307.07],[4193.98,5350.32],[4188.83,5381.0],[4176.97,5400.0]],[[1927.27,2757.04],[1914.23,2715.68],[1907.33,2702.23],[1897.32,2682.55],[1882.53,2677.44],[1868.2,2681.88],[1849.55,2699.78]],[[1504.95,2502.77],[1591.69,2501.77],[1611.63,2505.55],[1632.48,2510.67],[1648.1,2518.34],[1667.21,2532.35],[1675.02,2548.91],[1673.27,2569.26],[1668.95,2590.83],[1660.31,2612.51],[1652.5,2625.29],[1647.27,2643.08],[1646.36,2655.87],[1657.65,2672.32],[1664.63,2688.89],[1667.21,2724.58],[1667.05,2750.37],[1672.74,2758.49],[1692.38,2786.28]],[[2095.29,3081.35],[2100.52,3065.45],[2106.13,3041.88],[2106.96,3029.21],[2106.13,3006.31],[2100.52,2978.85],[2092.25,2946.38],[2077.01,2913.36],[2060.11,2882.79],[2054.49,2855.66],[2050.55,2844.87],[2037.97,2834.65],[2024.55,2832.2],[2011.05,2832.2],[1993.69,2830.87],[1978.9,2824.53],[1965.48,2818.75],[1956.38,2810.52],[1948.57,2804.18],[1939.4,2792.73],[1933.33,2781.17],[1927.27,2757.04]],[[0.0,1390.48],[21.84,1405.87],[26.99,1433.89],[11.75,1454.12],[14.33,1497.26],[22.06,1537.95],[60.2,1588.76],[70.44,1631.9],[65.36,1667.48],[52.77,1685.27],[22.29,1708.06],[12.13,1738.52],[14.78,1766.54],[50.34,1797.0],[111.46,1812.23],[164.83,1840.14],[215.71,1845.14],[266.58,1885.72],[358.17,1888.17],[406.47,1921.19],[444.61,1933.86],[505.72,1994.79],[574.49,1997.24],[597.31,1994.68],[630.37,2017.58],[671.08,2017.58],[706.72,2060.72],[752.51,2075.84],[767.75,2091.07],[833.87,2101.19],[887.25,2101.19],[946.54,2125.21],[981.34,2139.33],[1052.53,2169.68],[1095.83,2223.04],[1115.99,2264.4]],[[3448.9,4356.59],[3473.92,4416.51],[3487.11,4478.89],[3495.91,4535.7],[3526.39,4872.24],[3591.67,5159.75],[3655.67,5400.0]],[[2245.94,3161.63],[2217.28,3153.95],[2192.11,3146.28],[2173.84,3146.95],[2159.51,3148.84],[2148.66,3155.18],[2135.24,3160.96],[2116.52,3169.19],[2101.81,3172.41],[2089.22,3174.97],[2077.01,3174.97],[2065.79,3172.41],[2059.27,3168.63],[2051.01,3160.29],[2047.97,3149.51],[2061.02,3122.71],[2095.29,3081.35]],[[2260.88,4370.49],[2377.34,4479.55],[2413.65,4541.26]],[[2262.85,3164.18],[2245.94,3161.63]],[[1849.55,2699.78],[1845.23,2716.24],[1841.29,2732.8],[1833.93,2743.7],[1825.21,2748.7],[1813.99,2750.7],[1807.47,2746.26],[1805.27,2737.25],[1804.44,2732.25],[1798.3,2720.8],[1795.27,2716.24],[1787.08,2709.23],[1779.27,2705.45],[1769.71,2702.9],[1758.8,2703.56],[1747.12,2708.01],[1734.08,2718.8],[1718.01,2729.02],[1712.85,2734.14],[1709.36,2743.7],[1711.48,2752.59],[1711.48,2763.38],[1711.11,2769.72],[1708.91,2776.16],[1706.33,2782.5],[1703.3,2784.39],[1692.38,2786.28]],[[2413.65,4541.26],[2493.95,4553.49],[2649.68,4508.9],[2731.49,4494.56],[2810.87,4498.68],[3005.73,4438.75],[3140.16,4402.73],[3372.09,4345.36],[3419.94,4352.36],[3448.9,4356.59]],[[2847.27,2932.15],[2842.64,2946.16],[2803.75,2998.3]],[[3189.44,2719.13],[3172.76,2713.68],[3115.6,2713.68]],[[2803.75,2998.3],[2778.58,3023.32],[2767.05,3031.77],[2755.37,3039.33],[2741.27,3043.77],[2725.2,3042.89],[2703.29,3035.55],[2679.63,3026.32],[2656.58,3012.64],[2641.64,3002.08],[2632.93,2992.85],[2624.28,2985.52],[2618.82,2979.51],[2614.05,2972.84],[2603.05,2971.51],[2586.3,2975.4],[2558.39,2992.3],[2542.4,2996.75],[2530.72,2997.41],[2519.65,2995.52],[2511.01,2994.3],[2492.28,3000.97],[2473.25,3007.42],[2464.07,3012.98],[2458.01,3019.32],[2456.04,3023.1],[2454.75,3032.32],[2456.26,3044.11],[2459.75,3050.45],[2462.56,3055.0],[2465.74,3060.34],[2469.46,3068.68],[2485.99,3089.69],[2487.28,3101.7],[2485.99,3113.15],[2478.18,3119.6],[2460.36,3117.04],[2448.08,3109.26],[2438.22,3108.15],[2428.29,3110.71],[2421.61,3120.16],[2416.08,3136.17],[2412.59,3159.07],[2406.98,3175.63],[2396.97,3206.76],[2383.55,3237.34],[2367.48,3255.13],[2352.69,3262.13],[2340.56,3262.13],[2328.43,3255.8],[2325.4,3245.57],[2322.75,3236.12],[2322.75,3221.44],[2322.29,3205.54],[2317.51,3195.31],[2310.61,3184.53],[2304.55,3178.75],[2297.12,3173.08],[2287.57,3167.96],[2262.85,3164.18]],[[525.51,3749.21],[508.22,3782.23],[374.17,3912.98],[336.34,3982.58],[258.02,4071.75],[256.73,4104.21]],[[3250.33,2738.92],[3189.44,2719.13]],[[4648.45,4126.67],[4612.81,4187.71],[4572.17,4235.96],[4555.57,4277.21],[4529.79,4341.13],[4479.67,4397.72],[4453.97,4452.65]],[[3115.6,2713.68],[3074.05,2714.35],[3061.46,2718.24],[3048.42,2726.47],[3044.02,2733.47],[3044.93,2755.71],[3052.29,2775.5],[3064.49,2800.96],[3074.88,2823.86],[3083.14,2849.32],[3086.63,2864.66],[3088.76,2878.67],[3088.38,2897.68],[3085.27,2914.92],[3077.46,2930.15],[3071.39,2942.93],[3055.77,2948.05],[3032.35,2945.49],[3018.85,2938.49],[3000.2,2923.14],[2988.52,2910.47],[2983.29,2894.57],[2981.55,2882.45],[2978.97,2864.66],[2971.39,2836.09],[2965.02,2803.51],[2943.79,2775.5],[2918.99,2745.59],[2904.29,2738.59],[2886.01,2738.59],[2873.05,2747.48],[2858.72,2778.72],[2854.32,2806.74],[2850.91,2851.88],[2850.91,2886.23],[2852.65,2905.13],[2847.27,2932.15]],[[1115.99,2264.4],[1135.03,2304.43],[1142.83,2342.56],[1156.71,2359.13],[1174.91,2366.8],[1200.99,2361.69],[1211.38,2360.46],[1224.42,2378.25],[1233.14,2392.26],[1248.76,2402.49],[1254.82,2399.93],[1259.14,2394.82],[1260.89,2379.59],[1257.4,2370.58],[1257.4,2357.91],[1262.63,2350.23],[1270.44,2346.45],[1303.42,2352.79],[1319.04,2370.58],[1342.47,2389.7],[1363.32,2412.61],[1373.78,2429.17],[1397.21,2449.52],[1420.64,2463.53],[1463.17,2477.54],[1470.98,2478.87],[1504.95,2502.77]]]}
const roofs=[[[3877.06,2754.15],[3867.12,2743.7],[3858.63,2751.59],[3865.53,2758.93],[3869.78,2754.93],[3872.89,2758.04],[3877.06,2754.15]],[[3339.72,2060.5],[3346.69,2068.06],[3357.84,2057.83],[3350.86,2050.27],[3339.72,2060.5]],[[3129.55,2938.82],[3135.69,2945.05],[3143.72,2937.04],[3137.58,2930.82],[3129.55,2938.82]],[[3119.69,3379.32],[3128.86,3373.31],[3122.8,3364.08],[3127.65,3360.97],[3123.1,3354.19],[3117.72,3357.75],[3121.66,3363.64],[3113.02,3369.31],[3119.69,3379.32]],[[2970.48,2450.63],[2973.89,2456.3],[2982.23,2451.3],[2978.82,2445.63],[2970.48,2450.63]],[[2886.16,3249.12],[2889.88,3252.68],[2902.39,3239.67],[2898.67,3236.12],[2886.16,3249.12]],[[2817.4,2257.84],[2821.26,2264.85],[2829.45,2260.51],[2825.58,2253.4],[2817.4,2257.84]],[[2677.89,3185.2],[2682.66,3190.75],[2687.06,3186.86],[2691.23,3191.64],[2698.74,3185.2],[2692.14,3177.52],[2683.42,3184.97],[2681.22,3182.31],[2677.89,3185.2]],[[2651.43,4069.97],[2640.96,4061.18],[2635.65,4067.41],[2645.59,4075.75],[2643.69,4077.97],[2647.48,4081.31],[2645.81,4083.2],[2649.07,4085.98],[2656.05,4077.86],[2649.45,4072.3],[2651.43,4069.97]],[[2647.86,2414.94],[2651.65,2426.5],[2649.23,2427.28],[2651.96,2435.73],[2659.99,2433.17],[2657.64,2425.84],[2660.45,2424.95],[2656.35,2412.16],[2647.86,2414.94]],[[2517.6,2289.86],[2514.34,2279.19],[2507.44,2281.19],[2510.7,2291.98],[2517.6,2289.86]],[[2456.42,2434.29],[2461.42,2442.85],[2472.19,2436.62],[2467.18,2428.06],[2456.42,2434.29]],[[2441.78,1948.32],[2434.28,1940.65],[2419.26,1955.21],[2426.77,1962.88],[2441.78,1948.32]],[[2255.04,1761.87],[2247.23,1754.87],[2242.22,1760.54],[2250.03,1767.54],[2255.04,1761.87]],[[2165.87,2205.26],[2151.54,2220.49],[2158.37,2226.82],[2180.73,2203.25],[2174.14,2197.03],[2170.57,2200.7],[2168.15,2198.47],[2163.68,2203.14],[2165.87,2205.26]],[[1935.23,1263.56],[1942.43,1280.46],[1951.76,1276.46],[1944.56,1259.67],[1935.23,1263.56]],[[1892.16,1242.77],[1896.33,1252.33],[1903.46,1249.33],[1895.65,1231.32],[1890.27,1233.65],[1893.91,1242.1],[1892.16,1242.77]],[[1844.4,1873.27],[1851.3,1866.71],[1843.26,1858.26],[1835.68,1865.49],[1838.41,1868.38],[1829.69,1876.61],[1836.06,1883.39],[1845.53,1874.38],[1844.4,1873.27]],[[1794.28,2222.15],[1804.67,2232.49],[1810.81,2226.49],[1793.29,2208.92],[1785.64,2216.48],[1792.76,2223.6],[1794.28,2222.15]],[[1596.47,33.13],[1591.99,26.46],[1585.24,30.91],[1589.72,37.58],[1596.47,33.13]],[[1233.36,4198.94],[1242.92,4208.5],[1249.59,4201.83],[1240.04,4192.26],[1233.36,4198.94]],[[3521.08,2199.92],[3530.33,2191.25],[3523.2,2183.8],[3514.03,2192.36],[3521.08,2199.92]],[[3410.38,3627.91],[3404.47,3627.91],[3404.47,3631.69],[3410.38,3631.69],[3410.38,3627.91]],[[3375.35,3544.86],[3370.43,3533.41],[3329.94,3550.64],[3337.67,3568.54],[3355.11,3561.21],[3355.72,3562.65],[3362.16,3559.87],[3360.8,3556.65],[3370.96,3552.2],[3368.99,3547.53],[3375.35,3544.86]],[[3203.77,3678.17],[3211.96,3686.4],[3220.0,3678.39],[3211.81,3670.16],[3203.77,3678.17]],[[3171.63,2922.81],[3166.09,2914.25],[3167.53,2913.25],[3164.58,2908.69],[3156.99,2913.69],[3165.56,2926.81],[3171.63,2922.81]],[[3131.59,3336.73],[3136.75,3342.18],[3142.36,3336.73],[3137.13,3331.4],[3131.59,3336.73]],[[2739.91,2389.7],[2733.77,2379.25],[2728.23,2382.48],[2734.3,2392.93],[2739.91,2389.7]],[[2732.48,2307.54],[2729.97,2301.2],[2723.53,2303.76],[2727.09,2312.77],[2731.11,2311.1],[2730.05,2308.54],[2732.48,2307.54]],[[2703.44,2957.61],[2711.55,2954.39],[2707.61,2944.6],[2699.5,2947.83],[2703.44,2957.61]],[[2699.95,2064.28],[2718.07,2053.94],[2715.27,2049.05],[2697.14,2059.39],[2699.95,2064.28]],[[2683.88,2956.72],[2689.26,2963.84],[2697.6,2957.61],[2692.22,2950.49],[2683.88,2956.72]],[[2518.44,1372.41],[2518.44,1382.75],[2536.1,1382.75],[2536.1,1372.41],[2518.44,1372.41]],[[2464.07,4080.08],[2472.26,4071.41],[2463.47,4063.07],[2449.37,4077.97],[2454.82,4083.2],[2460.74,4076.97],[2464.07,4080.08]],[[2446.41,2264.18],[2450.65,2272.07],[2459.98,2267.07],[2455.73,2259.18],[2446.41,2264.18]],[[2198.63,1582.98],[2205.68,1589.87],[2207.65,1587.76],[2211.82,1591.88],[2215.92,1587.65],[2212.96,1584.76],[2215.92,1581.76],[2207.65,1573.75],[2198.63,1582.98]],[[1859.49,1934.42],[1856.3,1927.08],[1843.26,1932.64],[1846.44,1939.98],[1859.49,1934.42]],[[483.96,3779.23],[480.4,3776.01],[475.24,3781.68],[483.66,3789.24],[489.65,3782.57],[484.79,3778.23],[483.96,3779.23]],[[3625.11,3584.89],[3642.47,3603.01],[3651.11,3594.78],[3633.83,3576.66],[3625.11,3584.89]],[[3259.88,3331.4],[3256.32,3328.06],[3247.29,3337.62],[3261.78,3351.3],[3276.71,3335.51],[3265.72,3325.28],[3259.88,3331.4]],[[3246.99,3673.83],[3232.59,3660.82],[3230.77,3662.94],[3232.96,3664.94],[3229.25,3669.05],[3241.46,3679.95],[3246.99,3673.83]],[[3068.66,3407.33],[3059.41,3415.45],[3063.28,3419.9],[3065.93,3417.56],[3072.15,3424.68],[3078.22,3419.34],[3073.52,3414.0],[3075.34,3412.34],[3071.54,3408.11],[3077.46,3403.0],[3070.94,3395.66],[3063.89,3401.77],[3068.66,3407.33]],[[2971.84,3334.73],[2980.18,3343.85],[2988.37,3336.29],[2980.11,3327.28],[2971.84,3334.73]],[[2961.76,2766.27],[2965.09,2772.61],[2975.71,2767.16],[2972.3,2760.71],[2961.76,2766.27]],[[2936.28,2658.2],[2933.1,2651.53],[2926.35,2654.76],[2929.53,2661.32],[2936.28,2658.2]],[[2914.29,2536.24],[2909.97,2525.01],[2903.53,2527.45],[2907.85,2538.68],[2914.29,2536.24]],[[2875.55,2676.32],[2878.73,2686.66],[2897.99,2680.66],[2894.81,2670.32],[2875.55,2676.32]],[[2869.33,3319.72],[2862.81,3313.28],[2854.17,3321.84],[2860.69,3328.4],[2869.33,3319.72]],[[2837.94,2595.83],[2841.58,2603.17],[2850.38,2598.72],[2846.74,2591.49],[2837.94,2595.83]],[[2747.72,2907.36],[2746.05,2903.13],[2740.51,2905.24],[2742.11,2909.47],[2747.72,2907.36]],[[2702.76,2853.1],[2698.89,2841.2],[2686.91,2844.99],[2690.85,2856.99],[2702.76,2853.1]],[[2623.07,2457.41],[2619.43,2449.52],[2609.04,2454.3],[2612.76,2462.19],[2623.07,2457.41]],[[2348.83,2542.91],[2354.82,2549.47],[2364.98,2540.13],[2358.99,2533.68],[2348.83,2542.91]],[[2061.02,975.27],[2058.59,968.27],[2055.1,969.49],[2057.6,976.49],[2061.02,975.27]],[[1726.72,2214.04],[1735.82,2225.27],[1738.48,2223.04],[1729.38,2211.81],[1726.72,2214.04]],[[1408.51,4507.57],[1415.03,4514.02],[1425.8,4503.35],[1419.35,4496.79],[1408.51,4507.57]],[[1334.81,151.98],[1335.42,152.76],[1329.88,157.43],[1336.93,165.66],[1349.29,155.21],[1341.63,146.2],[1334.81,151.98]],[[568.73,3507.17],[547.19,3507.17],[547.19,3513.51],[568.73,3513.51],[568.73,3507.17]],[[3777.43,4070.63],[3789.03,4059.07],[3781.22,4051.29],[3769.62,4062.85],[3777.43,4070.63]],[[3591.9,4184.93],[3585.76,4178.81],[3580.07,4184.48],[3577.95,4182.37],[3574.08,4186.26],[3582.34,4194.38],[3591.9,4184.93]],[[3434.57,1984.45],[3445.26,1973.78],[3442.91,1971.44],[3445.87,1968.55],[3439.65,1962.33],[3426.0,1975.89],[3434.57,1984.45]],[[3267.46,3638.37],[3272.62,3644.48],[3281.34,3637.03],[3276.18,3630.92],[3267.46,3638.37]],[[3245.4,2873.0],[3239.33,2866.33],[3224.62,2879.56],[3229.7,2885.23],[3238.8,2877.0],[3245.55,2884.45],[3250.18,2880.34],[3244.41,2873.89],[3245.4,2873.0]],[[3174.2,3303.82],[3177.24,3300.82],[3178.68,3302.27],[3181.71,3299.16],[3175.19,3292.71],[3169.12,3298.82],[3174.2,3303.82]],[[3104.98,3232.89],[3096.79,3223.11],[3091.71,3227.44],[3099.9,3237.12],[3104.98,3232.89]],[[3018.55,3025.1],[3036.82,3008.42],[3027.57,2998.41],[3021.28,3004.08],[3015.97,2998.3],[3003.99,3009.31],[3018.55,3025.1]],[[2970.78,3915.98],[2977.0,3922.1],[2981.47,3917.65],[2975.25,3911.53],[2970.78,3915.98]],[[2852.5,3270.58],[2849.32,3273.81],[2857.13,3281.59],[2854.47,3284.26],[2860.69,3290.48],[2866.6,3284.59],[2852.5,3270.58]],[[2842.19,3318.61],[2847.27,3323.84],[2853.71,3317.72],[2848.63,3312.39],[2842.19,3318.61]],[[2734.15,3665.27],[2763.34,3659.71],[2757.95,3631.58],[2741.42,3634.7],[2742.11,3638.14],[2728.84,3640.7],[2728.16,3637.03],[2720.19,3638.48],[2724.06,3658.82],[2732.63,3657.27],[2734.15,3665.27]],[[2723.61,1712.51],[2728.16,1709.61],[2723.38,1702.39],[2718.83,1705.28],[2723.61,1712.51]],[[2666.59,2983.63],[2675.31,2977.73],[2668.86,2968.28],[2660.14,2974.18],[2666.59,2983.63]],[[2617.23,3255.02],[2624.43,3262.02],[2631.41,3254.79],[2624.21,3247.79],[2617.23,3255.02]],[[2592.36,2267.63],[2612.15,2261.29],[2610.1,2254.84],[2590.31,2261.18],[2592.36,2267.63]],[[2579.09,3123.27],[2572.04,3115.93],[2556.5,3130.72],[2563.55,3138.06],[2579.09,3123.27]],[[2571.59,3077.91],[2565.45,3070.68],[2556.95,3077.68],[2563.1,3085.02],[2571.59,3077.91]],[[2294.54,1886.28],[2290.14,1881.28],[2284.68,1885.95],[2289.16,1891.06],[2294.54,1886.28]],[[2233.81,2011.02],[2236.24,2019.92],[2256.86,2014.36],[2254.51,2005.46],[2233.81,2011.02]],[[2118.49,4757.28],[2121.75,4754.28],[2115.68,4747.72],[2112.42,4750.83],[2118.49,4757.28]],[[2042.44,939.8],[2058.74,931.91],[2038.27,890.0],[2021.97,897.89],[2042.44,939.8]],[[1957.98,1005.51],[1964.5,1018.3],[1985.5,1007.62],[1982.09,1000.95],[1985.04,999.51],[1980.95,991.5],[1971.85,996.06],[1976.17,1004.4],[1969.35,1007.85],[1966.09,1001.4],[1957.98,1005.51]],[[1875.56,1937.98],[1880.87,1932.75],[1873.21,1925.19],[1867.98,1930.42],[1875.56,1937.98]],[[1784.65,2004.69],[1794.96,1994.46],[1788.75,1988.34],[1778.43,1998.57],[1784.65,2004.69]],[[1617.39,2254.73],[1622.62,2248.5],[1615.5,2242.5],[1610.19,2248.84],[1617.39,2254.73]],[[1022.43,2905.13],[1034.72,2895.79],[1030.7,2890.57],[1018.41,2899.8],[1022.43,2905.13]],[[3505.77,2312.43],[3516.23,2324.77],[3521.76,2320.1],[3511.3,2307.76],[3505.77,2312.43]],[[3331.38,3453.14],[3337.22,3459.03],[3348.21,3448.14],[3342.37,3442.24],[3331.38,3453.14]],[[3219.7,3681.61],[3230.08,3689.51],[3236.15,3681.73],[3225.69,3673.72],[3219.7,3681.61]],[[3052.36,3210.43],[3047.89,3202.98],[3042.58,3206.21],[3047.13,3213.66],[3052.36,3210.43]],[[2966.23,3939.22],[2955.62,3929.55],[2942.95,3943.55],[2950.76,3950.56],[2954.93,3946.0],[2957.74,3948.56],[2966.23,3939.22]],[[2959.71,2493.55],[2947.96,2498.99],[2954.71,2513.45],[2966.46,2508.11],[2959.71,2493.55]],[[2956.68,3174.74],[2965.09,3182.42],[2970.7,3176.3],[2962.29,3168.63],[2956.68,3174.74]],[[2947.28,2601.61],[2952.43,2598.94],[2951.6,2597.28],[2953.8,2596.16],[2950.46,2589.6],[2943.1,2593.38],[2947.28,2601.61]],[[2930.29,3126.27],[2944.17,3140.06],[2950.99,3133.27],[2937.12,3119.49],[2930.29,3126.27]],[[2863.8,2626.74],[2865.69,2632.19],[2872.14,2629.96],[2870.17,2624.52],[2863.8,2626.74]],[[2823.54,2753.48],[2825.51,2761.16],[2834.38,2758.82],[2832.33,2751.15],[2823.54,2753.48]],[[2741.65,2219.6],[2751.81,2214.82],[2748.02,2206.7],[2737.78,2211.48],[2741.65,2219.6]],[[2692.97,3090.47],[2709.43,3095.47],[2713.75,3081.13],[2697.3,3076.24],[2692.97,3090.47]],[[2686.53,2343.01],[2690.7,2352.35],[2701.24,2347.79],[2697.14,2338.45],[2686.53,2343.01]],[[2636.49,2336.89],[2632.02,2319.33],[2619.51,2322.44],[2618.52,2318.33],[2613.89,2319.44],[2619.35,2341.23],[2636.49,2336.89]],[[2516.84,3232.34],[2509.95,3224.89],[2491.45,3242.12],[2498.42,3249.46],[2516.84,3232.34]],[[2395.68,1805.45],[2398.94,1812.79],[2407.44,1809.01],[2404.25,1801.78],[2395.68,1805.45]],[[2268.0,1402.98],[2264.82,1395.64],[2253.52,1400.53],[2256.71,1407.87],[2268.0,1402.98]],[[2191.2,2450.07],[2193.17,2456.74],[2199.69,2454.85],[2197.79,2448.18],[2191.2,2450.07]],[[2063.97,849.97],[2058.66,841.63],[2049.41,847.53],[2054.8,855.86],[2063.97,849.97]],[[1871.31,1824.46],[1863.96,1817.01],[1858.42,1822.46],[1865.78,1829.8],[1871.31,1824.46]],[[1724.0,261.16],[1715.35,265.05],[1718.99,273.17],[1727.63,269.28],[1724.0,261.16]],[[1648.93,246.71],[1651.21,251.04],[1666.75,242.71],[1663.19,236.04],[1650.98,242.59],[1652.27,244.93],[1648.93,246.71]],[[1407.07,32.69],[1409.27,31.35],[1406.76,27.24],[1404.57,28.57],[1407.07,32.69]],[[1354.68,132.42],[1345.2,122.97],[1336.93,131.19],[1346.41,140.64],[1354.68,132.42]],[[3773.11,2561.14],[3783.65,2551.14],[3772.2,2539.02],[3761.58,2549.14],[3773.11,2561.14]],[[3615.25,2223.71],[3619.5,2228.05],[3626.32,2221.49],[3622.15,2217.04],[3615.25,2223.71]],[[3196.04,3114.26],[3200.67,3118.93],[3207.41,3112.15],[3202.71,3107.48],[3196.04,3114.26]],[[2874.18,2682.88],[2868.88,2668.65],[2863.42,2670.65],[2868.73,2684.89],[2874.18,2682.88]],[[2784.11,2549.69],[2791.39,2561.81],[2796.39,2558.81],[2789.11,2546.58],[2784.11,2549.69]],[[2734.22,3464.81],[2741.58,3457.25],[2736.27,3452.14],[2728.91,3459.7],[2734.22,3464.81]],[[2631.48,2211.93],[2634.67,2222.04],[2643.31,2219.38],[2640.13,2209.26],[2631.48,2211.93]],[[2567.27,3024.21],[2572.19,3026.65],[2577.96,3015.09],[2565.75,3009.09],[2561.28,3017.98],[2568.63,3021.65],[2567.27,3024.21]],[[2267.7,3059.56],[2264.36,3055.34],[2249.96,3066.79],[2253.29,3071.01],[2267.7,3059.56]],[[2196.96,1489.92],[2227.52,1478.58],[2223.12,1466.91],[2192.56,1478.14],[2196.96,1489.92]],[[2126.45,2044.38],[2133.42,2051.38],[2144.49,2040.26],[2137.52,2033.26],[2126.45,2044.38]],[[1864.64,5213.23],[1874.12,5217.34],[1878.21,5207.67],[1868.74,5203.67],[1864.64,5213.23]],[[1848.72,477.74],[1854.25,489.64],[1859.18,487.3],[1864.19,498.2],[1871.09,494.97],[1860.47,472.29],[1848.72,477.74]],[[1771.76,2246.73],[1775.4,2250.39],[1789.96,2235.83],[1786.32,2232.16],[1771.76,2246.73]],[[629.15,3908.2],[636.36,3916.32],[644.55,3909.09],[646.9,3911.76],[651.67,3907.53],[642.04,3896.75],[629.15,3908.2]],[[4401.12,3273.58],[4384.22,3254.68],[4376.25,3261.8],[4393.09,3280.7],[4401.12,3273.58]],[[3980.93,4004.81],[3987.15,3999.7],[3983.73,3995.59],[3988.81,3991.36],[3984.27,3986.03],[3973.04,3995.36],[3980.93,4004.81]],[[3541.63,2229.94],[3551.79,2238.16],[3557.02,2231.83],[3546.78,2223.6],[3541.63,2229.94]],[[3526.54,2258.84],[3519.41,2248.06],[3511.07,2253.51],[3518.12,2264.29],[3526.54,2258.84]],[[3147.14,2891.35],[3152.6,2888.79],[3149.87,2883.12],[3144.41,2885.68],[3147.14,2891.35]],[[3129.02,3349.96],[3139.4,3360.3],[3145.39,3354.3],[3133.72,3342.63],[3130.76,3345.52],[3132.12,3346.85],[3129.02,3349.96]],[[3093.23,3459.25],[3107.18,3445.36],[3101.34,3439.58],[3087.39,3453.47],[3093.23,3459.25]],[[3064.87,3380.76],[3059.41,3375.31],[3051.98,3382.54],[3057.44,3388.1],[3064.87,3380.76]],[[2948.03,2583.27],[2952.13,2577.71],[2945.76,2573.15],[2941.74,2578.6],[2948.03,2583.27]],[[2907.62,2711.35],[2912.93,2720.8],[2932.19,2709.9],[2926.8,2700.45],[2907.62,2711.35]],[[2874.34,4103.76],[2889.96,4118.66],[2899.21,4108.88],[2897.76,4107.55],[2904.97,4099.98],[2895.79,4091.09],[2892.38,4094.65],[2887.45,4089.98],[2874.34,4103.76]],[[2844.84,2742.03],[2838.09,2738.81],[2833.55,2748.15],[2840.37,2751.37],[2844.84,2742.03]],[[2837.79,2512.45],[2847.8,2530.23],[2859.85,2523.45],[2855.99,2516.67],[2850.6,2519.67],[2844.39,2508.78],[2837.79,2512.45]],[[2785.7,3363.64],[2773.34,3350.19],[2764.47,3358.3],[2776.83,3371.76],[2785.7,3363.64]],[[2779.79,3168.85],[2785.85,3174.41],[2795.41,3164.18],[2789.42,3158.62],[2779.79,3168.85]],[[2738.62,2179.35],[2733.92,2168.57],[2723.68,2173.01],[2728.38,2183.8],[2738.62,2179.35]],[[2724.29,3131.61],[2719.74,3127.05],[2714.36,3132.39],[2718.91,3136.94],[2724.29,3131.61]],[[2700.41,4030.83],[2703.59,4027.72],[2706.02,4030.16],[2712.23,4023.94],[2703.13,4014.93],[2693.81,4024.27],[2700.41,4030.83]],[[2650.52,2076.18],[2654.61,2083.74],[2663.86,2078.73],[2659.77,2071.17],[2650.52,2076.18]],[[2628.45,3053.11],[2632.02,3044.44],[2613.89,3036.88],[2610.26,3045.44],[2628.45,3053.11]],[[2601.16,2806.74],[2603.28,2813.63],[2608.81,2811.96],[2606.77,2805.07],[2601.16,2806.74]],[[2556.12,2114.75],[2558.62,2125.21],[2564.76,2123.65],[2565.75,2127.76],[2575.0,2125.54],[2572.72,2116.31],[2569.84,2116.98],[2568.63,2111.86],[2556.12,2114.75]],[[2504.18,2118.09],[2504.94,2120.54],[2497.06,2122.76],[2499.63,2131.77],[2515.78,2127.1],[2514.8,2123.87],[2517.98,2122.87],[2515.63,2114.75],[2504.18,2118.09]],[[2461.19,2194.36],[2465.44,2200.36],[2469.46,2197.58],[2465.29,2191.58],[2461.19,2194.36]],[[2435.64,1876.72],[2442.01,1875.5],[2439.36,1862.04],[2432.99,1863.38],[2435.64,1876.72]],[[2209.39,2056.72],[2187.71,2051.05],[2185.28,2060.17],[2206.97,2065.84],[2209.39,2056.72]],[[2115.83,1957.99],[2122.58,1964.66],[2127.43,1959.77],[2120.76,1953.1],[2115.83,1957.99]],[[1921.96,1651.02],[1926.89,1656.47],[1930.53,1653.14],[1925.6,1647.69],[1921.96,1651.02]],[[913.25,1572.42],[926.37,1585.54],[945.25,1566.86],[932.21,1553.74],[913.25,1572.42]],[[560.31,3609.35],[560.54,3596.34],[566.6,3596.45],[566.68,3589.78],[563.12,3589.67],[563.27,3580.22],[552.96,3580.11],[552.88,3587.89],[548.48,3587.89],[548.41,3597.23],[550.76,3597.23],[550.68,3600.9],[536.65,3600.68],[536.58,3609.01],[560.31,3609.35]],[[301.16,4057.07],[311.92,4046.51],[306.54,4040.95],[295.7,4051.62],[301.16,4057.07]],[[290.69,4732.71],[291.22,4741.38],[285.54,4741.72],[285.92,4748.05],[302.22,4747.05],[301.31,4732.04],[290.69,4732.71]],[[4763.09,3608.12],[4775.52,3597.34],[4760.74,3580.33],[4752.02,3587.89],[4760.66,3597.78],[4756.87,3601.01],[4763.09,3608.12]],[[3747.63,4024.27],[3746.65,4023.27],[3751.27,4018.6],[3743.76,4011.04],[3729.96,4024.83],[3738.46,4033.39],[3747.63,4024.27]],[[3741.87,2676.44],[3747.4,2672.43],[3741.34,2664.1],[3735.73,2668.1],[3741.87,2676.44]],[[3681.21,2297.42],[3693.87,2285.75],[3668.63,2258.51],[3655.96,2270.18],[3681.21,2297.42]],[[3665.44,3042.66],[3671.96,3039.99],[3666.88,3027.65],[3660.36,3030.32],[3665.44,3042.66]],[[3186.49,3794.35],[3182.62,3798.24],[3188.76,3804.13],[3192.86,3799.91],[3187.17,3794.46],[3191.95,3789.57],[3182.85,3781.01],[3177.92,3786.12],[3186.49,3794.35]],[[2983.44,3210.88],[2988.67,3216.55],[2999.44,3206.65],[2994.21,3200.98],[2983.44,3210.88]],[[2931.05,3443.58],[2922.71,3436.8],[2916.95,3443.91],[2925.29,3450.69],[2931.05,3443.58]],[[2721.26,2786.84],[2734.15,2782.39],[2731.72,2775.72],[2718.75,2780.28],[2719.59,2782.61],[2712.92,2784.95],[2715.8,2793.29],[2722.7,2790.84],[2721.26,2786.84]],[[2668.33,2281.41],[2671.29,2290.64],[2682.28,2287.19],[2679.33,2277.86],[2668.33,2281.41]],[[2651.65,2364.02],[2643.24,2366.69],[2645.81,2375.03],[2654.23,2372.36],[2651.65,2364.02]],[[2627.85,2225.82],[2631.41,2235.05],[2638.69,2232.16],[2635.12,2223.04],[2627.85,2225.82]],[[2445.8,2378.03],[2454.9,2386.26],[2462.18,2378.36],[2453.0,2370.14],[2445.8,2378.03]],[[2077.01,1990.12],[2084.9,1997.9],[2089.14,1993.57],[2081.26,1985.9],[2077.01,1990.12]],[[2029.85,1619.0],[2019.09,1609.55],[2013.48,1615.89],[2024.24,1625.34],[2029.85,1619.0]],[[1864.34,2101.19],[1873.66,2092.19],[1866.84,2085.18],[1863.05,2088.74],[1866.01,2091.85],[1860.47,2097.19],[1864.34,2101.19]],[[4115.89,4424.41],[4122.64,4418.4],[4114.68,4409.4],[4107.85,4415.4],[4115.89,4424.41]],[[3918.15,3961.57],[3920.42,3964.01],[3911.78,3971.68],[3917.09,3977.69],[3922.7,3972.68],[3921.11,3970.9],[3930.66,3962.34],[3924.67,3955.67],[3918.15,3961.57]],[[3645.35,3792.46],[3639.21,3784.23],[3615.25,3802.36],[3621.39,3810.47],[3645.35,3792.46]],[[3512.82,2699.9],[3518.58,2714.68],[3526.31,2711.68],[3537.99,2741.25],[3551.86,2735.81],[3541.78,2710.23],[3537.23,2712.12],[3529.8,2693.34],[3512.82,2699.9]],[[2980.18,3430.9],[2969.49,3420.23],[2963.27,3426.46],[2973.96,3437.02],[2980.18,3430.9]],[[2906.48,3286.04],[2910.73,3281.26],[2899.89,3271.69],[2895.64,3276.47],[2906.48,3286.04]],[[2904.06,3056.23],[2890.03,3042.44],[2880.78,3051.78],[2888.59,3059.45],[2893.82,3054.23],[2900.04,3060.34],[2892.99,3067.46],[2898.07,3072.46],[2906.86,3063.45],[2901.86,3058.56],[2904.06,3056.23]],[[2816.11,3138.17],[2825.36,3129.27],[2816.33,3119.93],[2807.16,3128.94],[2816.11,3138.17]],[[2806.55,2850.88],[2805.42,2843.76],[2791.24,2846.1],[2792.45,2853.21],[2806.55,2850.88]],[[2734.9,3105.26],[2734.22,3095.14],[2726.11,3095.7],[2726.79,3105.81],[2734.9,3105.26]],[[2729.6,2979.51],[2726.03,2972.62],[2715.87,2977.96],[2719.44,2984.85],[2729.6,2979.51]],[[2669.77,2171.35],[2666.44,2161.34],[2658.93,2163.79],[2662.27,2173.9],[2669.77,2171.35]],[[2623.07,2354.13],[2624.74,2360.02],[2633.23,2357.57],[2634.29,2361.46],[2639.67,2360.02],[2636.94,2350.23],[2623.07,2354.13]],[[2541.79,2092.74],[2549.75,2091.18],[2547.93,2081.62],[2539.97,2083.07],[2541.79,2092.74]],[[2158.06,1890.17],[2150.03,1882.17],[2142.6,1889.62],[2148.81,1895.73],[2151.32,1893.17],[2153.14,1895.06],[2158.06,1890.17]],[[2104.84,1740.41],[2113.63,1749.08],[2120.76,1741.97],[2129.25,1750.31],[2138.73,1740.86],[2132.89,1735.08],[2157.46,1710.39],[2144.49,1697.5],[2140.02,1701.94],[2138.05,1700.05],[2116.59,1721.62],[2120.08,1725.07],[2104.84,1740.41]],[[2005.74,2079.07],[1997.4,2069.06],[1991.94,2073.51],[2000.36,2083.62],[2005.74,2079.07]],[[1978.07,1952.43],[1980.72,1949.76],[1975.19,1944.32],[1972.53,1946.98],[1978.07,1952.43]],[[1940.39,2008.91],[1935.31,2004.13],[1925.45,2014.36],[1919.99,2009.13],[1914.53,2014.92],[1924.69,2024.59],[1931.21,2017.81],[1931.51,2018.14],[1940.39,2008.91]],[[1465.07,2763.71],[1424.51,2725.13],[1407.3,2743.14],[1413.59,2749.15],[1406.31,2756.71],[1421.17,2770.94],[1427.92,2763.93],[1447.25,2782.39],[1457.26,2771.94],[1478.94,2792.62],[1495.02,2775.83],[1473.26,2755.15],[1465.07,2763.71]],[[1252.47,40.47],[1256.87,45.47],[1262.55,40.47],[1258.23,35.47],[1252.47,40.47]],[[4773.55,4370.71],[4770.29,4366.26],[4775.98,4362.04],[4767.56,4350.47],[4753.23,4360.81],[4764.98,4376.93],[4773.55,4370.71]],[[4373.83,4190.49],[4370.95,4194.27],[4374.66,4197.05],[4390.66,4175.92],[4383.31,4170.25],[4370.04,4187.59],[4373.83,4190.49]],[[4112.93,4275.98],[4121.73,4267.76],[4114.52,4260.2],[4105.73,4268.42],[4112.93,4275.98]],[[3669.61,4160.36],[3675.68,4166.36],[3681.06,4161.13],[3683.26,4163.36],[3686.9,4159.69],[3678.56,4151.35],[3669.61,4160.36]],[[3652.33,4101.87],[3656.42,4106.54],[3645.12,4116.44],[3648.46,4120.33],[3663.7,4106.99],[3656.27,4098.54],[3652.33,4101.87]],[[3455.57,2188.69],[3466.11,2182.02],[3459.89,2172.35],[3449.36,2179.02],[3455.57,2188.69]],[[3372.32,2093.3],[3383.32,2104.3],[3387.18,2100.41],[3383.69,2096.97],[3387.41,2093.3],[3379.83,2085.85],[3372.32,2093.3]],[[3259.88,3732.42],[3252.6,3725.53],[3247.9,3730.42],[3255.26,3737.32],[3259.88,3732.42]],[[3233.42,3411.56],[3227.43,3417.56],[3233.5,3423.68],[3236.98,3420.23],[3240.32,3423.68],[3249.19,3414.89],[3237.29,3403.0],[3230.99,3409.11],[3233.42,3411.56]],[[3043.79,3851.05],[3050.47,3858.72],[3060.25,3850.5],[3061.91,3852.5],[3068.51,3846.83],[3060.25,3837.04],[3043.79,3851.05]],[[2950.69,3371.09],[2945.61,3362.19],[2937.87,3366.64],[2942.95,3375.54],[2950.69,3371.09]],[[2934.61,4053.96],[2941.44,4060.63],[2950.84,4051.07],[2944.09,4044.39],[2934.61,4053.96]],[[2916.64,2348.9],[2932.87,2341.34],[2930.14,2335.56],[2913.91,2343.12],[2916.64,2348.9]],[[2691.76,2147.78],[2696.24,2159.67],[2702.3,2157.45],[2697.83,2145.44],[2691.76,2147.78]],[[2688.35,2235.72],[2691.76,2244.17],[2700.78,2240.5],[2697.37,2232.16],[2688.35,2235.72]],[[2524.81,2898.68],[2529.28,2905.91],[2543.31,2897.24],[2538.83,2890.12],[2524.81,2898.68]],[[2512.52,2907.13],[2510.32,2901.24],[2499.03,2905.58],[2502.82,2915.47],[2508.2,2913.47],[2506.61,2909.36],[2512.52,2907.13]],[[2481.82,2934.37],[2493.72,2924.7],[2490.38,2920.59],[2478.48,2930.15],[2481.82,2934.37]],[[2479.77,1839.7],[2478.63,1836.8],[2490.99,1832.02],[2487.43,1822.91],[2465.14,1831.58],[2469.84,1843.48],[2479.77,1839.7]],[[2430.87,1565.75],[2434.66,1581.76],[2446.41,1578.98],[2442.62,1562.97],[2430.87,1565.75]],[[2212.43,1953.77],[2218.8,1946.87],[2203.63,1932.86],[2197.26,1939.76],[2212.43,1953.77]],[[2119.32,2146.55],[2097.11,2142.33],[2095.36,2151.67],[2117.5,2155.89],[2119.32,2146.55]],[[1956.38,2113.64],[1962.07,2107.97],[1955.78,2101.75],[1950.09,2107.42],[1956.38,2113.64]],[[1878.9,4927.83],[1883.14,4934.06],[1888.6,4930.28],[1892.39,4935.72],[1899.59,4930.83],[1891.41,4919.16],[1878.9,4927.83]],[[1375.07,55.48],[1381.29,61.7],[1389.1,53.81],[1382.88,47.7],[1375.07,55.48]],[[570.01,3308.49],[576.16,3303.16],[571.23,3297.49],[565.09,3302.82],[570.01,3308.49]],[[3699.18,2500.33],[3701.76,2496.66],[3696.0,2492.66],[3693.42,2496.32],[3699.18,2500.33]],[[3514.48,3578.66],[3508.49,3572.55],[3501.97,3578.88],[3498.94,3575.88],[3493.71,3580.89],[3496.44,3583.78],[3500.31,3580.0],[3506.52,3586.44],[3514.48,3578.66]],[[3283.23,3679.17],[3295.14,3691.06],[3301.73,3684.51],[3289.91,3672.61],[3283.23,3679.17]],[[3232.81,3758.55],[3242.37,3768.45],[3241.0,3769.78],[3244.11,3773.0],[3246.08,3771.11],[3251.69,3776.9],[3257.3,3771.34],[3238.95,3752.55],[3232.81,3758.55]],[[3130.99,2880.01],[3134.55,2887.68],[3142.06,2884.23],[3138.49,2876.56],[3130.99,2880.01]],[[3024.61,3163.29],[3033.41,3172.08],[3045.01,3160.51],[3036.14,3151.73],[3024.61,3163.29]],[[2997.92,2584.16],[2996.03,2581.38],[2987.91,2586.83],[2989.81,2589.72],[2997.92,2584.16]],[[2859.48,3032.77],[2852.42,3025.1],[2841.81,3034.55],[2848.86,3042.33],[2859.48,3032.77]],[[2812.77,2276.74],[2817.09,2285.53],[2826.65,2280.86],[2822.25,2272.07],[2812.77,2276.74]],[[2809.81,3329.73],[2816.41,3324.5],[2810.19,3316.83],[2803.6,3322.06],[2809.81,3329.73]],[[2766.37,3304.05],[2775.77,3312.94],[2780.62,3307.83],[2771.22,3298.93],[2766.37,3304.05]],[[2702.45,2143.33],[2713.37,2138.44],[2708.97,2128.87],[2698.05,2133.77],[2702.45,2143.33]],[[2655.29,2228.16],[2660.37,2226.38],[2657.34,2217.49],[2667.12,2214.15],[2662.12,2199.36],[2652.18,2202.81],[2656.43,2215.15],[2651.43,2216.93],[2655.29,2228.16]],[[2643.16,3426.46],[2655.06,3437.13],[2663.18,3428.12],[2651.27,3417.45],[2643.16,3426.46]],[[2575.98,3223.78],[2582.73,3216.88],[2570.75,3204.99],[2563.93,3211.77],[2575.98,3223.78]],[[2473.78,2323.44],[2481.97,2320.88],[2475.67,2301.2],[2467.49,2303.76],[2473.78,2323.44]],[[2293.1,1845.7],[2295.6,1855.59],[2305.23,1853.15],[2302.73,1843.25],[2293.1,1845.7]],[[2241.85,1461.13],[2244.65,1472.13],[2258.37,1468.69],[2255.57,1457.57],[2241.85,1461.13]],[[2152.45,2312.1],[2159.51,2304.76],[2149.42,2295.2],[2142.45,2302.54],[2152.45,2312.1]],[[2103.85,2071.06],[2108.71,2075.73],[2117.35,2066.84],[2112.5,2062.17],[2103.85,2071.06]],[[2050.86,967.15],[2047.44,959.82],[2039.63,963.6],[2043.05,970.82],[2050.86,967.15]],[[2022.5,800.27],[2024.62,804.5],[2026.97,803.39],[2032.13,813.84],[2040.62,809.61],[2033.42,794.94],[2022.5,800.27]],[[1915.82,1094.34],[1919.16,1102.13],[1936.52,1094.68],[1934.24,1089.56],[1925.83,1093.12],[1924.77,1090.56],[1915.82,1094.34]],[[1779.57,2030.26],[1774.42,2022.36],[1766.83,2027.26],[1771.99,2035.15],[1779.57,2030.26]],[[1717.63,354.33],[1729.98,349.22],[1724.45,335.87],[1712.09,340.99],[1717.63,354.33]],[[1634.3,2281.52],[1641.2,2284.97],[1644.23,2278.75],[1637.33,2275.3],[1634.3,2281.52]],[[1443.76,11.9],[1449.91,7.45],[1439.22,-7.12],[1434.51,-3.67],[1439.37,2.78],[1437.85,3.89],[1443.76,11.9]],[[1256.79,4.0],[1251.64,-2.33],[1240.26,7.12],[1245.34,13.34],[1256.79,4.0]],[[1088.02,73.82],[1082.79,67.71],[1077.02,72.71],[1082.25,78.83],[1088.02,73.82]],[[3883.12,3896.75],[3889.57,3903.2],[3898.66,3894.19],[3895.4,3890.97],[3899.27,3887.08],[3896.01,3883.85],[3883.12,3896.75]],[[3881.98,4021.94],[3893.13,4034.28],[3902.46,4025.94],[3895.25,4017.93],[3896.77,4016.6],[3886.0,4004.7],[3869.7,4019.38],[3876.45,4026.94],[3881.98,4021.94]],[[3496.14,2164.9],[3508.04,2155.67],[3506.3,2153.45],[3509.63,2150.89],[3504.1,2143.77],[3488.93,2155.67],[3496.14,2164.9]],[[3293.47,3487.49],[3285.05,3482.05],[3281.11,3488.05],[3289.6,3493.5],[3293.47,3487.49]],[[3255.79,3628.47],[3255.79,3637.25],[3267.16,3637.25],[3267.16,3628.47],[3255.79,3628.47]],[[3196.57,3125.71],[3191.95,3121.38],[3186.87,3126.83],[3191.49,3131.16],[3196.57,3125.71]],[[3130.15,3206.1],[3141.07,3195.09],[3130.76,3184.75],[3119.77,3195.76],[3130.15,3206.1]],[[2999.97,3288.04],[3009.75,3279.14],[3003.15,3271.92],[2993.37,3280.81],[2999.97,3288.04]],[[2924.91,2676.88],[2933.55,2675.55],[2931.88,2664.65],[2923.24,2665.99],[2924.91,2676.88]],[[2867.21,3025.76],[2864.33,3022.98],[2868.8,3018.31],[2863.19,3012.98],[2853.11,3023.43],[2861.6,3031.55],[2867.21,3025.76]],[[2819.37,3341.74],[2824.9,3348.19],[2829.45,3344.18],[2823.92,3337.85],[2819.37,3341.74]],[[2720.42,2110.75],[2723.99,2118.98],[2733.08,2115.09],[2729.52,2106.86],[2720.42,2110.75]],[[2688.8,3162.85],[2696.16,3162.85],[2696.16,3154.95],[2688.8,3154.95],[2688.8,3162.85]],[[2581.14,3157.51],[2573.41,3149.51],[2567.64,3154.95],[2575.38,3162.96],[2581.14,3157.51]],[[2562.19,2712.46],[2573.41,2753.37],[2592.36,2748.26],[2584.4,2719.35],[2587.28,2718.57],[2583.95,2706.57],[2562.19,2712.46]],[[2558.17,3310.61],[2555.97,3308.49],[2561.81,3302.38],[2554.0,3294.82],[2534.21,3315.39],[2541.41,3322.28],[2546.34,3317.17],[2549.22,3319.83],[2558.17,3310.61]],[[2539.67,2242.61],[2540.96,2250.51],[2556.04,2248.17],[2554.75,2240.17],[2539.67,2242.61]],[[2495.92,2175.79],[2497.89,2181.57],[2505.55,2179.02],[2503.58,2173.24],[2495.92,2175.79]],[[2183.01,1872.94],[2186.95,1877.05],[2190.59,1873.61],[2186.65,1869.38],[2183.01,1872.94]],[[2130.16,1575.87],[2121.29,1567.08],[2114.7,1573.64],[2123.57,1582.42],[2130.16,1575.87]],[[2127.21,1650.13],[2133.04,1656.8],[2143.2,1648.13],[2137.37,1641.35],[2127.21,1650.13]],[[1682.67,340.99],[1687.75,337.43],[1683.28,331.09],[1678.2,334.76],[1682.67,340.99]],[[1578.34,105.62],[1571.29,95.06],[1565.83,98.62],[1572.89,109.18],[1578.34,105.62]],[[1531.79,7.89],[1527.92,-1.45],[1520.27,1.67],[1521.86,5.45],[1515.19,8.23],[1517.46,13.79],[1531.79,7.89]],[[68.16,3577.99],[62.02,3573.44],[54.29,3583.66],[60.43,3588.22],[68.16,3577.99]],[[3924.29,2709.68],[3928.16,2714.24],[3931.8,2711.24],[3927.86,2706.68],[3924.29,2709.68]],[[3657.78,3049.33],[3662.49,3047.22],[3659.3,3040.22],[3654.6,3042.33],[3657.78,3049.33]],[[3526.39,3807.14],[3520.55,3830.15],[3538.52,3834.71],[3540.34,3827.48],[3537.69,3826.82],[3540.95,3813.81],[3554.14,3817.14],[3557.85,3802.47],[3546.78,3799.69],[3549.21,3790.13],[3509.25,3780.12],[3508.34,3783.79],[3502.81,3782.45],[3504.25,3776.56],[3480.97,3770.67],[3479.53,3776.23],[3470.96,3774.01],[3466.87,3790.02],[3473.77,3791.79],[3471.57,3800.24],[3494.92,3806.14],[3496.59,3799.58],[3526.39,3807.14]],[[3321.3,3332.18],[3327.82,3338.74],[3344.12,3322.39],[3337.6,3315.94],[3321.3,3332.18]],[[3290.51,3359.3],[3300.22,3349.52],[3294.23,3343.52],[3284.45,3353.3],[3290.51,3359.3]],[[3237.21,3351.19],[3246.31,3341.85],[3241.84,3337.51],[3232.74,3346.85],[3237.21,3351.19]],[[3136.6,3120.04],[3125.68,3108.82],[3131.67,3102.92],[3122.5,3093.58],[3114.38,3101.48],[3106.27,3093.14],[3094.29,3104.81],[3122.57,3133.72],[3136.6,3120.04]],[[3123.03,2841.76],[3136.98,2835.42],[3134.17,2829.2],[3120.14,2835.53],[3123.03,2841.76]],[[2970.63,3413.89],[2976.77,3420.34],[2982.99,3414.34],[2976.77,3407.89],[2970.63,3413.89]],[[2864.33,2623.96],[2855.46,2606.84],[2850.6,2609.39],[2859.48,2626.52],[2864.33,2623.96]],[[2810.87,2825.97],[2812.62,2831.64],[2824.07,2828.2],[2822.32,2822.53],[2810.87,2825.97]],[[2752.65,2362.35],[2744.0,2352.46],[2737.78,2357.91],[2746.5,2367.8],[2752.65,2362.35]],[[2621.55,3183.19],[2627.24,3188.64],[2639.07,3176.19],[2632.24,3169.74],[2624.43,3177.86],[2625.65,3178.97],[2621.55,3183.19]],[[2535.8,3240.45],[2548.61,3253.24],[2554.38,3247.46],[2541.56,3234.67],[2535.8,3240.45]],[[2529.89,1633.79],[2560.44,1693.94],[2590.09,1679.04],[2559.53,1618.78],[2529.89,1633.79]],[[2237.68,1561.63],[2242.15,1556.74],[2238.89,1553.74],[2247.99,1543.73],[2246.17,1542.07],[2249.12,1538.84],[2242.83,1533.17],[2235.78,1540.95],[2237.22,1542.29],[2233.58,1546.29],[2237.45,1549.85],[2231.69,1556.19],[2237.68,1561.63]],[[2209.17,2097.41],[2202.19,2090.3],[2165.27,2126.32],[2172.32,2133.43],[2209.17,2097.41]],[[1860.24,2080.4],[1864.79,2085.18],[1870.18,2080.18],[1865.63,2075.4],[1860.24,2080.4]],[[1391.83,4541.48],[1381.44,4531.81],[1375.0,4538.7],[1385.38,4548.37],[1391.83,4541.48]],[[270.37,3627.91],[260.44,3627.91],[260.44,3631.69],[270.37,3631.69],[270.37,3627.91]],[[3669.99,3948.67],[3668.47,3947.22],[3662.64,3953.12],[3665.29,3955.67],[3660.97,3960.12],[3666.96,3966.01],[3683.79,3949.0],[3676.59,3942.0],[3669.99,3948.67]],[[3580.6,3694.4],[3586.67,3687.73],[3569.07,3671.61],[3562.93,3678.28],[3580.6,3694.4]],[[3577.57,3765.78],[3585.07,3765.78],[3585.07,3758.88],[3577.57,3758.88],[3577.57,3765.78]],[[3561.19,2276.74],[3566.65,2271.19],[3558.61,2263.18],[3553.15,2268.74],[3561.19,2276.74]],[[3529.04,2293.98],[3538.75,2303.87],[3543.37,2299.31],[3533.74,2289.42],[3529.04,2293.98]],[[3307.8,3386.88],[3319.48,3375.2],[3312.65,3368.42],[3300.98,3380.09],[3307.8,3386.88]],[[3096.94,3466.7],[3091.48,3460.37],[3085.72,3465.26],[3091.18,3471.6],[3096.94,3466.7]],[[3086.25,3374.54],[3078.44,3366.42],[3072.53,3372.09],[3077.15,3376.87],[3075.41,3378.43],[3078.67,3381.76],[3086.25,3374.54]],[[2946.67,3290.59],[2951.75,3288.48],[2948.56,3280.81],[2943.48,3282.92],[2946.67,3290.59]],[[2911.41,3126.27],[2949.63,3087.69],[2940.68,3078.91],[2902.47,3117.38],[2911.41,3126.27]],[[2798.06,2221.15],[2801.62,2228.27],[2813.68,2222.27],[2810.12,2215.15],[2798.06,2221.15]],[[2766.82,2061.5],[2791.24,2053.94],[2776.07,2005.69],[2761.9,2010.13],[2765.99,2023.25],[2755.83,2026.48],[2766.82,2061.5]],[[2743.55,3109.59],[2755.3,3110.48],[2756.36,3096.59],[2749.46,3096.03],[2749.99,3089.69],[2745.14,3089.25],[2743.55,3109.59]],[[2703.13,2023.48],[2701.01,2018.47],[2681.75,2026.48],[2683.8,2031.48],[2703.13,2023.48]],[[2571.51,2185.35],[2573.79,2193.91],[2577.65,2192.8],[2578.49,2195.92],[2594.48,2191.69],[2591.38,2180.13],[2571.51,2185.35]],[[2280.89,4766.18],[2289.84,4757.28],[2268.38,4735.71],[2258.53,4745.38],[2260.95,4747.83],[2259.21,4749.61],[2265.2,4755.61],[2267.85,4753.06],[2280.89,4766.18]],[[2100.59,1984.9],[2093.85,1977.89],[2087.86,1983.56],[2094.53,1990.57],[2100.59,1984.9]],[[1912.94,1965.11],[1915.67,1962.44],[1911.04,1957.77],[1908.39,1960.44],[1912.94,1965.11]],[[1359.45,1.67],[1363.17,9.12],[1371.81,4.89],[1368.1,-2.56],[1359.45,1.67]],[[3727.92,4000.15],[3734.29,3993.7],[3727.54,3986.91],[3721.09,3993.36],[3727.92,4000.15]],[[3657.56,3838.71],[3667.34,3829.6],[3660.74,3822.59],[3650.96,3831.71],[3657.56,3838.71]],[[3426.38,3366.75],[3409.78,3355.41],[3404.39,3363.2],[3415.54,3370.87],[3415.99,3370.09],[3421.53,3373.87],[3426.38,3366.75]],[[3421.23,3559.21],[3413.11,3550.98],[3404.32,3559.54],[3412.51,3567.77],[3421.23,3559.21]],[[3233.72,3447.14],[3241.15,3454.36],[3251.62,3443.58],[3244.26,3436.35],[3233.72,3447.14]],[[3070.63,3819.59],[3082.99,3831.26],[3098.61,3814.81],[3086.25,3803.13],[3070.63,3819.59]],[[2916.64,2516.11],[2921.8,2532.12],[2928.77,2529.9],[2923.7,2513.89],[2916.64,2516.11]],[[2782.06,2817.52],[2782.82,2827.53],[2791.16,2826.97],[2790.4,2816.86],[2782.06,2817.52]],[[2693.28,2545.58],[2698.43,2563.37],[2729.29,2554.58],[2729.67,2555.81],[2741.42,2552.47],[2734.68,2529.01],[2721.63,2532.79],[2722.85,2537.13],[2693.28,2545.58]],[[2556.95,3446.8],[2563.4,3435.91],[2543.46,3424.01],[2536.94,3434.91],[2556.95,3446.8]],[[2485.68,2076.4],[2482.2,2068.95],[2476.21,2071.73],[2479.69,2079.18],[2485.68,2076.4]],[[2459.52,1996.01],[2461.88,2005.35],[2458.77,2006.13],[2460.81,2014.36],[2470.06,2012.02],[2468.17,2004.58],[2473.7,2003.24],[2471.2,1993.12],[2459.52,1996.01]],[[2437.92,2528.9],[2444.06,2536.02],[2452.85,2528.34],[2446.79,2521.34],[2437.92,2528.9]],[[2294.16,1509.71],[2306.9,1502.15],[2300.83,1491.92],[2288.1,1499.48],[2294.16,1509.71]],[[2280.06,1302.7],[2261.94,1309.26],[2265.35,1318.59],[2274.3,1315.37],[2276.42,1321.04],[2285.59,1317.82],[2280.06,1302.7]],[[2078.91,2106.08],[2064.28,2091.52],[2057.98,2097.74],[2072.62,2112.42],[2078.91,2106.08]],[[1807.55,2132.54],[1809.29,2130.76],[1800.8,2122.54],[1791.85,2131.77],[1805.96,2145.33],[1813.16,2137.99],[1807.55,2132.54]],[[1492.29,21.46],[1486.98,14.01],[1475.99,21.68],[1481.3,29.24],[1492.29,21.46]],[[3900.48,2717.68],[3907.46,2727.25],[3915.95,2721.13],[3908.98,2711.57],[3900.48,2717.68]],[[3894.34,2688.0],[3887.67,2679.22],[3870.69,2692.0],[3877.28,2700.78],[3894.34,2688.0]],[[3384.45,3381.32],[3386.65,3383.76],[3381.42,3388.54],[3388.4,3396.22],[3403.64,3382.54],[3394.46,3372.31],[3384.45,3381.32]],[[3229.63,3314.39],[3249.87,3294.6],[3239.33,3283.92],[3219.09,3303.6],[3229.63,3314.39]],[[3213.63,3806.8],[3219.77,3800.91],[3214.77,3795.69],[3208.63,3801.58],[3213.63,3806.8]],[[3164.8,3229.45],[3165.86,3230.45],[3158.51,3237.67],[3165.11,3244.45],[3162.53,3247.01],[3168.37,3253.02],[3177.24,3244.34],[3170.19,3237.23],[3182.85,3224.78],[3176.25,3218.11],[3164.8,3229.45]],[[2869.33,3073.13],[2861.45,3065.57],[2855.68,3071.46],[2858.64,3074.35],[2854.24,3078.8],[2859.17,3083.58],[2869.33,3073.13]],[[2744.76,2576.71],[2755.22,2597.39],[2762.73,2593.72],[2752.27,2572.93],[2744.76,2576.71]],[[2643.01,2161.78],[2634.97,2164.12],[2640.51,2182.8],[2648.54,2180.46],[2643.01,2161.78]],[[2605.86,3176.52],[2612.3,3181.75],[2627.47,3163.4],[2621.02,3158.07],[2605.86,3176.52]],[[2587.51,3138.72],[2577.65,3148.17],[2586.6,3157.4],[2596.46,3147.95],[2587.51,3138.72]],[[2481.29,1684.6],[2484.24,1683.38],[2482.2,1678.48],[2479.31,1679.71],[2479.09,1679.26],[2472.11,1682.04],[2474.69,1688.27],[2481.66,1685.49],[2481.29,1684.6]],[[2461.34,2419.94],[2467.94,2426.84],[2474.54,2420.72],[2467.87,2413.83],[2461.34,2419.94]],[[2355.73,2152.89],[2361.41,2158.56],[2370.74,2149.22],[2365.05,2143.55],[2355.73,2152.89]],[[2296.13,1707.5],[2312.89,1723.4],[2320.4,1715.51],[2314.63,1710.06],[2313.04,1711.62],[2302.12,1701.28],[2296.13,1707.5]],[[2220.54,1800.23],[2210.3,1790.0],[2205.45,1794.89],[2215.69,1805.12],[2220.54,1800.23]],[[2216.14,1583.09],[2230.85,1595.99],[2237.14,1588.87],[2222.44,1575.98],[2216.14,1583.09]],[[2084.14,1708.39],[2093.16,1699.39],[2085.88,1692.05],[2076.79,1701.17],[2084.14,1708.39]],[[1892.24,2118.53],[1891.1,2119.65],[1886.7,2115.2],[1880.49,2121.31],[1889.59,2130.43],[1896.86,2123.2],[1892.24,2118.53]],[[1789.43,381.68],[1797.16,395.91],[1804.59,391.91],[1796.93,377.68],[1789.43,381.68]],[[518.46,3814.47],[523.23,3818.03],[525.21,3815.48],[520.43,3811.92],[518.46,3814.47]],[[487.52,3870.84],[495.56,3874.07],[498.36,3867.17],[499.96,3867.73],[502.91,3860.5],[493.36,3856.61],[487.52,3870.84]],[[4179.8,4334.13],[4193.45,4319.45],[4185.57,4312.12],[4171.92,4326.68],[4179.8,4334.13]],[[3847.71,3977.13],[3854.61,3984.8],[3851.2,3987.92],[3856.66,3993.92],[3866.67,3985.14],[3854.31,3971.24],[3847.71,3977.13]],[[3826.86,2647.2],[3836.34,2640.19],[3831.64,2633.74],[3822.09,2640.75],[3826.86,2647.2]],[[3739.06,2677.66],[3729.66,2669.32],[3723.22,2676.44],[3727.16,2679.99],[3722.61,2685.11],[3728.07,2689.89],[3739.06,2677.66]],[[3500.61,2278.63],[3506.37,2274.08],[3493.41,2257.95],[3484.46,2265.07],[3495.15,2278.3],[3498.33,2275.85],[3500.61,2278.63]],[[3131.14,3028.88],[3122.87,3020.65],[3114.46,3029.1],[3122.72,3037.22],[3131.14,3028.88]],[[2917.86,4094.31],[2911.18,4087.87],[2907.85,4091.31],[2914.52,4097.76],[2917.86,4094.31]],[[2895.04,2275.52],[2891.17,2267.52],[2886.85,2269.63],[2884.42,2264.51],[2875.02,2268.96],[2878.66,2276.52],[2886.09,2272.96],[2888.74,2278.52],[2895.04,2275.52]],[[2838.62,3285.15],[2850.53,3297.93],[2856.29,3292.6],[2844.46,3279.81],[2838.62,3285.15]],[[2785.17,3435.13],[2794.42,3444.25],[2799.81,3438.8],[2790.56,3429.68],[2785.17,3435.13]],[[2751.43,2981.4],[2754.39,2985.96],[2759.01,2983.07],[2761.74,2987.3],[2779.94,2975.73],[2774.25,2966.84],[2751.43,2981.4]],[[2715.72,2948.83],[2721.18,2944.71],[2715.8,2937.6],[2710.26,2941.82],[2715.72,2948.83]],[[2644.6,2813.08],[2641.34,2802.51],[2624.96,2807.52],[2628.22,2818.08],[2644.6,2813.08]],[[2626.03,1721.4],[2635.58,1715.29],[2630.04,1706.72],[2620.57,1712.84],[2626.03,1721.4]],[[2567.27,2268.74],[2564.76,2261.96],[2546.04,2268.96],[2548.54,2275.63],[2567.27,2268.74]],[[2547.86,2323.55],[2550.21,2333.0],[2557.26,2331.22],[2554.91,2321.77],[2547.86,2323.55]],[[2520.64,3209.77],[2525.19,3205.88],[2521.01,3200.98],[2516.47,3204.87],[2520.64,3209.77]],[[2366.65,1770.76],[2363.16,1759.09],[2354.06,1761.87],[2357.55,1773.54],[2366.65,1770.76]],[[2347.84,1610.33],[2330.78,1615.56],[2332.68,1621.67],[2349.74,1616.45],[2347.84,1610.33]],[[2310.24,1616.22],[2305.23,1622.12],[2324.79,1638.57],[2329.8,1632.68],[2310.24,1616.22]],[[2255.64,1890.28],[2259.44,1885.06],[2252.31,1879.94],[2248.52,1885.06],[2255.64,1890.28]],[[2243.13,1984.56],[2258.22,1999.57],[2264.82,1993.01],[2249.73,1978.0],[2243.13,1984.56]],[[1980.8,1813.01],[1991.11,1802.78],[1985.04,1796.78],[1974.81,1807.01],[1980.8,1813.01]],[[1597.22,154.1],[1601.09,152.21],[1602.61,155.32],[1607.61,152.87],[1597.6,132.19],[1588.73,136.42],[1597.22,154.1]],[[1421.4,4311.34],[1425.19,4317.9],[1431.33,4314.34],[1427.54,4307.78],[1421.4,4311.34]],[[4599.47,3398.77],[4615.01,3415.34],[4622.75,3408.0],[4613.12,3397.77],[4612.13,3398.66],[4606.29,3392.44],[4599.47,3398.77]],[[3523.73,2309.54],[3528.36,2305.54],[3523.2,2299.54],[3518.58,2303.43],[3523.73,2309.54]],[[3181.33,3455.36],[3165.86,3471.15],[3186.26,3490.94],[3220.99,3455.25],[3222.27,3456.48],[3240.02,3438.35],[3229.33,3428.01],[3212.27,3445.47],[3204.53,3438.02],[3184.59,3458.48],[3181.33,3455.36]],[[3086.25,3914.31],[3093.46,3907.09],[3083.83,3897.64],[3076.62,3904.98],[3086.25,3914.31]],[[3056.91,3336.18],[3061.38,3340.85],[3066.31,3335.96],[3061.84,3331.4],[3056.91,3336.18]],[[2935.83,2550.69],[2927.87,2550.14],[2927.03,2561.25],[2935.07,2561.81],[2935.83,2550.69]],[[2890.41,3266.58],[2894.43,3262.58],[2889.05,3257.13],[2885.03,3261.13],[2890.41,3266.58]],[[2737.1,3410.34],[2741.88,3405.55],[2732.7,3396.33],[2727.93,3401.0],[2737.1,3410.34]],[[2731.49,4183.7],[2721.79,4174.03],[2714.28,4181.59],[2711.32,4178.59],[2711.25,4178.7],[2709.5,4176.92],[2706.47,4179.92],[2711.02,4184.59],[2701.47,4194.04],[2711.25,4203.83],[2731.49,4183.7]],[[2688.73,4036.39],[2695.02,4030.16],[2686.0,4021.16],[2679.71,4027.38],[2688.73,4036.39]],[[2603.36,2446.29],[2620.19,2437.4],[2616.78,2430.95],[2599.87,2439.73],[2603.36,2446.29]],[[2563.55,2844.43],[2575.61,2840.32],[2572.5,2831.09],[2560.44,2835.09],[2563.55,2844.43]],[[2540.12,2279.41],[2544.14,2284.97],[2546.95,2283.08],[2542.85,2277.41],[2540.12,2279.41]],[[2323.05,1845.37],[2328.96,1842.7],[2325.1,1834.14],[2319.18,1836.8],[2323.05,1845.37]],[[2247.99,1381.63],[2251.55,1392.64],[2259.59,1390.08],[2256.02,1379.08],[2247.99,1381.63]],[[2066.63,1132.92],[2056.92,1136.15],[2063.29,1155.6],[2072.99,1152.38],[2066.63,1132.92]],[[1949.71,772.7],[1956.99,768.59],[1952.06,759.92],[1944.78,764.14],[1949.71,772.7]],[[1753.94,2187.36],[1748.86,2182.35],[1735.22,2195.92],[1740.3,2201.03],[1753.94,2187.36]],[[1691.62,380.01],[1702.08,373.9],[1697.99,367.01],[1687.53,373.12],[1691.62,380.01]],[[1414.88,4477.0],[1406.23,4485.56],[1415.79,4495.12],[1424.43,4486.45],[1414.88,4477.0]],[[1378.41,4.78],[1383.34,10.9],[1387.13,7.78],[1382.12,1.78],[1378.41,4.78]],[[3970.16,3996.7],[3962.05,3987.03],[3953.18,3994.36],[3961.29,4004.04],[3970.16,3996.7]],[[3922.78,2712.79],[3917.39,2705.45],[3911.33,2710.01],[3916.79,2717.24],[3922.78,2712.79]],[[3436.69,2098.52],[3445.18,2091.41],[3439.12,2084.29],[3440.86,2082.85],[3436.69,2077.95],[3433.58,2080.51],[3430.7,2077.18],[3423.58,2083.18],[3436.69,2098.52]],[[3232.59,3481.27],[3242.67,3491.27],[3252.75,3481.27],[3242.67,3471.26],[3232.59,3481.27]],[[3112.71,3298.04],[3117.95,3303.27],[3125.98,3295.15],[3115.97,3285.26],[3102.71,3298.6],[3107.48,3303.27],[3112.71,3298.04]],[[3093.61,3337.96],[3102.63,3347.19],[3110.14,3339.96],[3101.11,3330.62],[3093.61,3337.96]],[[3087.92,3244.79],[3079.88,3236.01],[3086.71,3229.89],[3081.78,3224.44],[3068.13,3236.78],[3081.1,3251.01],[3087.92,3244.79]],[[3025.75,3205.1],[3034.39,3212.88],[3040.53,3206.1],[3031.97,3198.32],[3025.75,3205.1]],[[2956.9,2638.86],[2953.04,2629.74],[2943.79,2633.74],[2947.65,2642.75],[2956.9,2638.86]],[[2895.04,3118.27],[2904.59,3108.7],[2898.3,3102.48],[2888.74,3112.04],[2895.04,3118.27]],[[2796.09,3378.54],[2802.38,3384.88],[2810.72,3376.54],[2808.22,3373.98],[2811.25,3370.98],[2807.46,3367.2],[2796.09,3378.54]],[[2728.08,2968.84],[2734.3,2977.96],[2742.64,2972.17],[2736.42,2963.17],[2728.08,2968.84]],[[2715.42,3152.06],[2720.12,3147.51],[2714.58,3141.95],[2709.88,3146.51],[2715.42,3152.06]],[[2634.75,3244.57],[2640.96,3250.79],[2647.26,3244.45],[2641.04,3238.34],[2634.75,3244.57]],[[2555.21,3161.29],[2549.07,3154.73],[2542.85,3160.51],[2548.99,3167.07],[2555.21,3161.29]],[[2475.37,2192.58],[2484.01,2201.03],[2494.63,2190.36],[2488.49,2184.35],[2482.88,2190.13],[2480.3,2187.58],[2475.37,2192.58]],[[2441.56,2011.02],[2431.09,2008.36],[2425.33,2030.15],[2435.79,2032.82],[2441.56,2011.02]],[[2398.94,1649.02],[2402.21,1658.81],[2421.99,1652.25],[2418.73,1642.57],[2398.94,1649.02]],[[2273.99,2255.4],[2279.15,2251.28],[2276.95,2248.5],[2280.06,2246.06],[2274.22,2238.61],[2266.49,2244.72],[2267.47,2245.84],[2261.71,2250.39],[2267.02,2256.95],[2272.1,2252.95],[2273.99,2255.4]],[[2273.77,3033.44],[2279.98,3043.33],[2291.66,3035.99],[2287.94,3029.99],[2296.28,3024.87],[2291.43,3017.09],[2280.89,3023.65],[2283.24,3027.43],[2273.77,3033.44]],[[2030.0,2015.69],[2033.8,2011.58],[2025.0,2003.69],[2021.21,2007.91],[2030.0,2015.69]],[[1966.62,2108.08],[1964.8,2109.97],[1974.66,2119.31],[1979.74,2113.98],[1970.79,2105.53],[1972.53,2103.64],[1967.3,2098.63],[1965.71,2100.3],[1963.21,2097.97],[1959.8,2101.52],[1966.62,2108.08]],[[1938.79,1764.2],[1942.36,1760.65],[1937.28,1755.42],[1933.71,1758.98],[1938.79,1764.2]],[[1936.75,2086.96],[1946.75,2097.86],[1953.2,2091.96],[1947.59,2085.85],[1946.83,2086.63],[1941.14,2080.4],[1939.02,2082.4],[1931.74,2074.4],[1925.45,2080.29],[1931.44,2086.74],[1933.64,2084.74],[1936.22,2087.52],[1936.75,2086.96]],[[1912.48,2052.49],[1918.47,2047.27],[1910.13,2037.71],[1903.84,2043.15],[1901.19,2040.15],[1894.89,2045.6],[1901.64,2053.27],[1908.24,2047.6],[1912.48,2052.49]],[[1861.68,1270.23],[1854.1,1247.55],[1847.73,1249.66],[1855.32,1272.34],[1861.68,1270.23]],[[83.48,1199.3],[100.01,1204.97],[102.13,1198.97],[85.52,1193.29],[83.48,1199.3]],[[4746.64,4388.39],[4751.34,4394.17],[4760.97,4386.27],[4756.19,4380.6],[4746.64,4388.39]],[[4327.96,3216.99],[4325.68,3222.89],[4342.82,3229.45],[4347.75,3216.77],[4335.77,3212.1],[4333.04,3218.99],[4327.96,3216.99]],[[3769.85,2495.66],[3767.04,2498.44],[3761.05,2492.43],[3753.17,2500.33],[3767.04,2514.22],[3777.73,2503.55],[3769.85,2495.66]],[[3646.71,3779.45],[3652.93,3787.01],[3676.13,3768.33],[3669.99,3760.77],[3646.71,3779.45]],[[3573.4,3550.76],[3580.75,3558.09],[3588.11,3550.87],[3580.68,3543.42],[3573.4,3550.76]],[[3545.8,2173.79],[3559.22,2160.45],[3552.09,2153.33],[3538.67,2166.68],[3545.8,2173.79]],[[3446.55,2041.15],[3431.08,2030.81],[3425.47,2039.26],[3440.94,2049.6],[3446.55,2041.15]],[[3384.45,3446.14],[3358.3,3419.45],[3346.09,3431.46],[3372.25,3458.03],[3384.45,3446.14]],[[3337.98,3654.71],[3327.13,3643.92],[3321.3,3649.71],[3332.21,3660.49],[3337.98,3654.71]],[[3057.14,3969.01],[3050.54,3962.68],[3043.19,3970.13],[3049.86,3976.58],[3057.14,3969.01]],[[2838.09,2611.95],[2840.82,2617.07],[2846.89,2613.95],[2844.16,2608.73],[2838.09,2611.95]],[[2770.92,3313.83],[2770.24,3314.5],[2762.96,3307.16],[2758.18,3311.94],[2768.57,3322.28],[2773.95,3316.94],[2770.92,3313.83]],[[2766.29,3102.48],[2770.24,3106.59],[2774.33,3102.59],[2770.39,3098.59],[2766.29,3102.48]],[[2680.84,2125.76],[2688.5,2122.87],[2685.54,2115.09],[2677.89,2117.98],[2680.84,2125.76]],[[2549.98,2367.58],[2546.19,2359.46],[2534.97,2364.8],[2538.76,2372.8],[2549.98,2367.58]],[[2501.98,2313.32],[2498.12,2302.09],[2500.92,2301.09],[2497.06,2289.64],[2489.85,2292.09],[2493.04,2301.31],[2490.46,2302.2],[2495.08,2315.66],[2501.98,2313.32]],[[2496.22,4038.95],[2502.82,4045.51],[2513.96,4034.5],[2507.29,4027.94],[2496.22,4038.95]],[[2494.02,1923.75],[2495.84,1933.42],[2508.2,1930.97],[2506.38,1921.3],[2494.02,1923.75]],[[2348.52,1843.03],[2354.29,1840.47],[2350.57,1831.91],[2344.81,1834.47],[2341.4,1826.58],[2334.35,1829.58],[2339.27,1840.92],[2346.25,1837.92],[2348.52,1843.03]],[[2335.71,1799.0],[2334.73,1792.78],[2332.15,1793.22],[2331.39,1788.44],[2324.26,1789.66],[2326.01,1800.45],[2335.71,1799.0]],[[2267.55,1862.38],[2275.28,1872.49],[2282.56,1866.93],[2274.83,1856.82],[2267.55,1862.38]],[[1697.0,234.37],[1701.86,243.15],[1710.65,238.26],[1705.8,229.48],[1697.0,234.37]],[[1659.78,1241.1],[1685.02,1243.1],[1684.72,1246.55],[1694.96,1247.33],[1695.18,1244.77],[1723.77,1246.99],[1727.63,1197.52],[1706.4,1195.85],[1710.04,1148.49],[1696.7,1147.49],[1696.55,1149.93],[1667.13,1147.71],[1665.46,1169.39],[1669.56,1169.72],[1668.72,1180.84],[1664.48,1180.51],[1659.78,1241.1]],[[1585.4,148.76],[1579.71,141.87],[1571.98,148.09],[1575.62,152.54],[1578.72,149.98],[1580.77,152.54],[1585.4,148.76]],[[1381.52,38.47],[1378.86,35.36],[1375.83,37.8],[1384.32,48.14],[1392.59,41.36],[1386.75,34.24],[1381.52,38.47]],[[1299.63,121.3],[1302.74,127.75],[1321.32,118.74],[1318.13,112.29],[1299.63,121.3]],[[919.09,425.37],[922.35,436.05],[946.69,427.71],[946.46,414.26],[943.35,414.26],[940.47,415.15],[938.27,415.15],[937.67,413.37],[937.51,404.25],[933.65,404.36],[926.14,406.59],[926.14,408.81],[927.43,413.14],[927.51,414.48],[929.48,421.15],[929.55,422.6],[927.96,422.71],[919.09,425.37]],[[250.21,4189.93],[258.17,4171.47],[250.96,4168.47],[243.0,4186.82],[250.21,4189.93]],[[3786.53,2635.3],[3793.12,2632.41],[3787.89,2620.73],[3781.3,2623.74],[3786.53,2635.3]],[[3715.71,2566.59],[3708.89,2558.81],[3702.52,2564.26],[3698.95,2560.25],[3689.02,2568.93],[3690.54,2570.7],[3673.4,2585.49],[3682.65,2596.16],[3693.34,2586.83],[3697.74,2591.83],[3710.71,2580.49],[3705.93,2575.04],[3715.71,2566.59]],[[3506.6,2131.54],[3517.37,2142.77],[3525.86,2134.54],[3519.94,2128.43],[3522.75,2125.76],[3517.9,2120.76],[3506.6,2131.54]],[[3177.92,2985.85],[3187.32,2976.84],[3179.66,2968.84],[3176.86,2971.51],[3172.84,2967.28],[3166.17,2973.62],[3177.92,2985.85]],[[3155.55,3481.05],[3148.5,3488.05],[3160.25,3499.72],[3167.23,3492.72],[3155.55,3481.05]],[[2991.1,3377.87],[2984.12,3384.43],[2995.04,3395.88],[2996.48,3394.55],[3004.29,3402.66],[3009.83,3397.55],[2991.1,3377.87]],[[2985.87,3200.54],[2983.21,3196.65],[2988.07,3193.42],[2983.74,3186.97],[2979.04,3190.2],[2981.55,3193.87],[2972.75,3199.76],[2977.15,3206.32],[2985.87,3200.54]],[[2768.26,2271.52],[2765.53,2265.74],[2750.75,2272.63],[2753.48,2278.41],[2768.26,2271.52]],[[2733.92,2855.21],[2741.04,2870.11],[2750.29,2865.66],[2743.24,2850.77],[2733.92,2855.21]],[[2722.7,3355.3],[2725.43,3352.74],[2731.64,3359.19],[2736.57,3354.52],[2726.64,3344.07],[2718.91,3351.41],[2722.7,3355.3]],[[2671.06,3119.27],[2678.95,3123.49],[2684.03,3114.04],[2676.14,3109.82],[2671.06,3119.27]],[[2653.78,3059.01],[2656.66,3052.0],[2649.45,3049.11],[2646.57,3056.12],[2653.78,3059.01]],[[2643.46,3152.95],[2654.23,3138.5],[2648.09,3133.94],[2637.32,3148.4],[2643.46,3152.95]],[[2611.62,3276.47],[2615.18,3272.81],[2611.47,3269.25],[2607.9,3272.81],[2611.62,3276.47]],[[2569.01,2891.9],[2575.23,2889.9],[2572.88,2882.79],[2568.71,2884.12],[2566.73,2878.12],[2554.38,2882.12],[2557.64,2892.01],[2567.87,2888.68],[2569.01,2891.9]],[[2040.39,1888.28],[2049.64,1880.05],[2041.3,1870.83],[2032.05,1879.05],[2040.39,1888.28]],[[2011.13,2065.61],[2008.24,2067.28],[2006.88,2064.95],[2004.0,2066.61],[2013.17,2082.51],[2018.93,2079.18],[2011.13,2065.61]],[[1980.27,1958.66],[1973.97,1952.43],[1963.28,1963.11],[1969.65,1969.33],[1980.27,1958.66]],[[1896.64,552.56],[1895.2,543.67],[1882.99,545.67],[1884.51,554.57],[1896.64,552.56]],[[1807.85,1895.95],[1817.56,1900.84],[1824.0,1888.28],[1816.5,1884.5],[1812.4,1892.51],[1810.2,1891.39],[1807.85,1895.95]],[[92.88,3552.09],[95.46,3553.31],[91.89,3560.54],[100.23,3564.65],[103.72,3557.65],[106.91,3559.21],[111.46,3549.98],[97.35,3542.97],[92.88,3552.09]],[[3977.52,4144.23],[3994.65,4127.45],[3987.6,4120.33],[3981.91,4125.89],[3983.43,4127.45],[3979.03,4131.78],[3977.67,4130.34],[3970.62,4137.23],[3977.52,4144.23]],[[3704.19,4126.0],[3711.62,4133.23],[3721.62,4123.0],[3723.37,4124.67],[3728.6,4119.33],[3719.43,4110.44],[3704.19,4126.0]],[[3638.91,4191.04],[3643.08,4195.71],[3650.35,4189.15],[3652.02,4191.15],[3656.19,4187.48],[3653.69,4184.7],[3657.18,4181.59],[3653.77,4177.7],[3638.91,4191.04]],[[3214.62,2886.46],[3220.0,2892.68],[3228.04,2885.9],[3222.65,2879.56],[3214.62,2886.46]],[[3155.48,3166.63],[3168.29,3180.3],[3168.14,3180.42],[3175.49,3188.2],[3190.13,3174.52],[3183.08,3167.07],[3191.11,3159.62],[3184.82,3152.84],[3172.84,3163.96],[3158.89,3149.17],[3148.2,3159.07],[3155.4,3166.74],[3155.48,3166.63]],[[3021.5,3303.82],[3015.74,3297.6],[3017.33,3296.15],[3014.53,3293.26],[3019.08,3288.93],[3013.39,3282.81],[3001.56,3293.82],[3015.89,3309.05],[3021.5,3303.82]],[[2993.07,3485.27],[3000.65,3492.94],[3010.74,3482.94],[3003.15,3475.26],[2993.07,3485.27]],[[2975.33,3309.94],[2992.24,3332.18],[2998.15,3327.73],[2981.17,3305.49],[2975.33,3309.94]],[[2792.91,3473.04],[2794.42,3471.48],[2791.24,3468.37],[2771.3,3488.27],[2777.74,3494.72],[2788.51,3483.94],[2796.54,3491.94],[2804.2,3484.27],[2792.91,3473.04]],[[2785.17,2750.26],[2805.34,2745.15],[2799.2,2721.35],[2779.03,2726.58],[2785.17,2750.26]],[[2770.84,2165.01],[2779.41,2161.23],[2770.84,2142.33],[2762.35,2146.22],[2770.84,2165.01]],[[2748.63,2889.46],[2750.83,2897.68],[2761.06,2895.02],[2758.86,2886.79],[2748.63,2889.46]],[[2747.26,2264.74],[2749.31,2269.07],[2756.59,2265.74],[2754.54,2261.4],[2747.26,2264.74]],[[2683.8,3259.35],[2675.92,3251.57],[2670.3,3257.13],[2672.96,3259.8],[2671.44,3261.24],[2680.54,3270.25],[2685.92,3264.91],[2682.06,3261.02],[2683.8,3259.35]],[[2642.63,2543.58],[2637.93,2531.79],[2625.27,2536.91],[2627.69,2542.8],[2624.43,2544.13],[2626.71,2549.91],[2642.63,2543.58]],[[2640.2,3104.81],[2647.71,3088.69],[2635.96,3083.24],[2628.38,3099.36],[2640.2,3104.81]],[[2516.24,2161.45],[2515.4,2158.0],[2521.55,2156.56],[2518.21,2143.33],[2507.67,2146.0],[2508.73,2150.22],[2497.81,2153.0],[2501.0,2165.34],[2516.24,2161.45]],[[2504.64,2860.22],[2512.83,2857.88],[2514.04,2861.88],[2528.6,2857.66],[2525.34,2846.88],[2509.11,2851.66],[2508.2,2848.65],[2501.76,2850.54],[2504.64,2860.22]],[[2497.59,1872.38],[2494.63,1860.71],[2470.75,1866.82],[2473.7,1878.39],[2497.59,1872.38]],[[2483.41,1905.51],[2485.46,1913.3],[2506.61,1907.74],[2504.56,1899.96],[2483.41,1905.51]],[[2431.09,2550.25],[2423.74,2542.91],[2414.26,2552.36],[2421.61,2559.7],[2431.09,2550.25]],[[2204.24,1885.17],[2203.71,1880.72],[2200.52,1881.17],[2200.98,1884.72],[2199.39,1884.95],[2200.14,1891.17],[2207.2,1890.28],[2206.51,1884.83],[2204.24,1885.17]],[[2157.53,1658.92],[2162.99,1653.47],[2149.88,1640.35],[2144.34,1645.8],[2157.53,1658.92]],[[2099.0,2066.5],[2106.66,2058.72],[2092.94,2045.04],[2085.2,2052.72],[2099.0,2066.5]],[[2067.16,2191.47],[2052.52,2176.57],[2046.23,2182.69],[2060.86,2197.58],[2067.16,2191.47]],[[2001.57,1684.04],[2008.62,1692.94],[2019.92,1683.93],[2014.61,1677.26],[2010.44,1680.49],[2008.78,1678.37],[2001.57,1684.04]],[[1934.02,1767.32],[1936.75,1769.87],[1930.07,1777.1],[1936.22,1782.66],[1945.39,1772.65],[1936.52,1764.54],[1934.02,1767.32]],[[1893.68,573.02],[1897.09,580.25],[1908.77,574.8],[1905.28,567.46],[1893.68,573.02]],[[1871.47,2158.0],[1875.48,2154.0],[1869.27,2147.89],[1865.32,2151.78],[1871.47,2158.0]],[[1797.77,1909.52],[1787.53,1919.75],[1793.37,1925.64],[1803.68,1915.41],[1797.77,1909.52]],[[4256.38,4394.28],[4260.4,4386.83],[4241.75,4377.05],[4237.81,4384.49],[4256.38,4394.28]],[[3581.96,3778.23],[3599.1,3796.91],[3606.45,3790.13],[3589.32,3771.45],[3581.96,3778.23]],[[3544.36,2278.86],[3554.06,2288.42],[3559.52,2282.97],[3549.89,2273.41],[3544.36,2278.86]],[[3427.75,3643.04],[3429.41,3644.59],[3435.86,3638.14],[3427.22,3629.47],[3418.19,3638.48],[3420.09,3640.48],[3418.42,3642.15],[3423.5,3647.26],[3427.75,3643.04]],[[3202.86,3760.55],[3209.76,3767.11],[3215.15,3761.44],[3208.32,3754.88],[3202.86,3760.55]],[[3151.84,2880.45],[3155.02,2887.12],[3165.41,2882.23],[3162.22,2875.56],[3151.84,2880.45]],[[2986.17,2563.48],[2982.46,2556.14],[2969.57,2562.48],[2973.28,2569.93],[2986.17,2563.48]],[[2855.53,3367.64],[2858.34,3373.76],[2863.87,3371.31],[2861.07,3365.09],[2855.53,3367.64]],[[2817.62,4017.71],[2823.76,4024.16],[2830.36,4017.93],[2834.45,4022.27],[2841.51,4015.6],[2831.27,4004.81],[2817.62,4017.71]],[[2814.74,2262.18],[2811.1,2251.62],[2802.46,2254.51],[2806.1,2265.07],[2814.74,2262.18]],[[2775.09,2197.7],[2783.88,2193.14],[2777.59,2181.24],[2768.87,2185.8],[2775.09,2197.7]],[[2760.08,2372.47],[2754.77,2364.69],[2748.63,2368.91],[2753.93,2376.69],[2760.08,2372.47]],[[2748.85,3390.99],[2754.92,3396.88],[2759.47,3392.21],[2753.4,3386.32],[2748.85,3390.99]],[[2686.91,2274.08],[2690.4,2282.86],[2702.07,2278.41],[2698.59,2269.52],[2686.91,2274.08]],[[2675.76,2445.96],[2672.28,2440.85],[2654.53,2452.63],[2657.95,2457.75],[2675.76,2445.96]],[[2608.06,2410.05],[2585.92,2415.94],[2587.89,2423.39],[2610.03,2417.39],[2608.06,2410.05]],[[2582.43,3944.33],[2591.38,3951.56],[2597.74,3943.78],[2577.96,3927.77],[2570.98,3936.44],[2581.75,3945.22],[2582.43,3944.33]],[[2525.64,2183.13],[2526.47,2186.69],[2523.14,2187.36],[2523.97,2191.02],[2518.36,2192.36],[2520.26,2200.59],[2529.13,2198.58],[2527.91,2193.25],[2540.8,2190.25],[2538.53,2180.24],[2525.64,2183.13]],[[2305.91,1421.55],[2317.82,1416.77],[2313.5,1405.98],[2301.59,1410.76],[2305.91,1421.55]],[[2297.73,1730.52],[2285.52,1716.95],[2280.89,1721.07],[2293.1,1734.63],[2297.73,1730.52]],[[2240.94,2131.99],[2240.56,2148.11],[2251.7,2148.33],[2252.46,2117.42],[2244.12,2117.2],[2243.74,2131.99],[2240.94,2131.99]],[[2176.49,1210.31],[2175.88,1208.53],[2167.01,1211.75],[2168.07,1214.53],[2171.86,1213.2],[2173.15,1216.64],[2188.85,1210.97],[2187.18,1206.41],[2176.49,1210.31]],[[2000.43,1776.1],[2006.96,1783.33],[2017.72,1773.54],[2011.2,1766.32],[2000.43,1776.1]],[[1936.97,1040.31],[1954.72,1030.31],[1949.03,1020.19],[1946.68,1021.52],[1940.54,1010.63],[1929.85,1016.63],[1936.14,1027.75],[1931.36,1030.42],[1936.97,1040.31]],[[1804.59,1983.12],[1817.25,1977.78],[1813.92,1969.89],[1801.26,1975.22],[1804.59,1983.12]],[[1706.78,2293.2],[1713.99,2300.43],[1722.86,2291.64],[1715.65,2284.42],[1706.78,2293.2]],[[1477.28,2502.66],[1471.29,2498.88],[1466.36,2506.44],[1472.35,2510.33],[1477.28,2502.66]],[[535.06,3814.92],[530.06,3812.58],[528.24,3816.36],[533.24,3818.7],[535.06,3814.92]],[[42.46,4231.62],[37.91,4226.06],[31.62,4231.29],[36.24,4236.74],[42.46,4231.62]],[[3926.26,4110.32],[3931.49,4114.77],[3936.65,4108.77],[3931.34,4104.32],[3926.26,4110.32]],[[3825.8,3946.11],[3820.34,3939.44],[3823.15,3937.11],[3810.56,3921.76],[3803.43,3927.54],[3812.53,3938.66],[3807.53,3942.78],[3812.23,3948.56],[3814.66,3946.56],[3818.9,3951.78],[3825.8,3946.11]],[[3772.58,2649.64],[3780.31,2642.19],[3771.67,2633.19],[3763.93,2640.64],[3772.58,2649.64]],[[3752.03,2648.86],[3761.28,2658.09],[3766.28,2653.09],[3757.03,2643.86],[3752.03,2648.86]],[[3731.56,4099.65],[3740.73,4109.32],[3748.69,4101.76],[3745.13,4097.98],[3758.4,4085.42],[3752.79,4079.53],[3731.56,4099.65]],[[3495.76,2098.41],[3488.33,2105.19],[3502.5,2120.76],[3509.94,2113.98],[3495.76,2098.41]],[[3330.47,3512.62],[3360.87,3505.62],[3358.07,3493.39],[3327.66,3500.5],[3330.47,3512.62]],[[3094.82,3090.92],[3098.16,3095.47],[3106.57,3089.36],[3103.31,3084.8],[3094.82,3090.92]],[[3046.14,3256.57],[3061.01,3271.69],[3069.27,3263.69],[3060.32,3254.57],[3058.5,3256.35],[3052.59,3250.35],[3046.14,3256.57]],[[2954.63,3318.83],[2961.15,3326.95],[2968.05,3321.39],[2961.53,3313.28],[2954.63,3318.83]],[[2931.28,2492.99],[2935.22,2500.44],[2940.0,2497.88],[2936.05,2490.43],[2931.28,2492.99]],[[2923.01,2567.15],[2918.31,2557.81],[2908.61,2562.59],[2913.38,2572.04],[2923.01,2567.15]],[[2824.14,4046.4],[2806.86,4029.39],[2808.22,4028.05],[2793.44,4013.49],[2781.23,4025.72],[2798.06,4042.39],[2799.5,4040.95],[2815.04,4056.4],[2805.64,4065.85],[2812.92,4073.08],[2813.0,4072.97],[2824.3,4084.09],[2836.12,4072.3],[2840.82,4076.97],[2845.83,4071.86],[2841.05,4067.19],[2846.06,4062.18],[2837.94,4054.18],[2840.98,4051.18],[2849.16,4059.29],[2858.03,4050.4],[2849.77,4042.17],[2865.54,4026.27],[2879.26,4039.84],[2889.5,4029.5],[2865.01,4005.26],[2824.14,4046.4]],[[2808.07,3084.8],[2800.56,3078.8],[2795.26,3085.47],[2802.69,3091.36],[2808.07,3084.8]],[[2788.28,3282.92],[2783.05,3287.81],[2792.91,3298.27],[2800.03,3291.6],[2790.25,3281.26],[2795.86,3276.03],[2788.81,3268.58],[2781.38,3275.59],[2788.28,3282.92]],[[2761.59,2777.05],[2764.7,2787.73],[2770.61,2785.95],[2771.22,2788.06],[2775.32,2786.84],[2774.33,2783.39],[2785.4,2780.17],[2782.59,2770.83],[2761.59,2777.05]],[[2727.85,3277.36],[2742.33,3291.15],[2756.28,3276.7],[2741.8,3262.91],[2727.85,3277.36]],[[2711.63,3355.3],[2716.78,3350.3],[2710.49,3343.74],[2705.33,3348.63],[2711.63,3355.3]],[[2665.45,3296.6],[2673.11,3303.16],[2680.39,3294.82],[2672.73,3288.15],[2665.45,3296.6]],[[2657.34,3111.26],[2665.68,3116.04],[2671.59,3105.81],[2663.18,3101.03],[2657.34,3111.26]],[[2527.08,3043.66],[2546.41,3052.22],[2550.05,3043.89],[2530.72,3035.33],[2527.08,3043.66]],[[2475.52,2369.69],[2468.09,2359.02],[2461.65,2363.46],[2469.08,2374.14],[2475.52,2369.69]],[[2461.95,2327.22],[2455.05,2320.33],[2446.79,2328.55],[2453.76,2335.45],[2461.95,2327.22]],[[2448.15,2284.42],[2441.1,2276.41],[2432.15,2284.42],[2439.21,2292.31],[2448.15,2284.42]],[[2157.69,1997.02],[2172.85,2011.25],[2179.45,2004.35],[2164.28,1990.01],[2157.69,1997.02]],[[1901.11,2161.45],[1894.36,2170.12],[1918.4,2188.58],[1925.15,2179.8],[1901.11,2161.45]],[[1815.36,400.14],[1809.9,392.47],[1801.1,398.69],[1806.56,406.36],[1815.36,400.14]],[[1720.2,2307.99],[1725.51,2313.32],[1729.08,2309.76],[1723.77,2304.43],[1720.2,2307.99]],[[1291.52,88.39],[1279.46,74.82],[1271.35,81.94],[1283.48,95.5],[1291.52,88.39]],[[981.87,2887.12],[988.39,2880.45],[983.61,2875.78],[977.09,2882.56],[981.87,2887.12]],[[71.12,3562.87],[77.72,3554.98],[52.69,3534.3],[46.1,3542.31],[71.12,3562.87]],[[3936.27,3968.24],[3948.93,3958.12],[3938.92,3945.67],[3933.09,3950.23],[3932.03,3948.89],[3925.2,3954.34],[3936.27,3968.24]],[[3754.91,2475.31],[3806.16,2435.18],[3781.9,2404.49],[3762.11,2420.06],[3760.82,2418.28],[3728.83,2443.4],[3732.54,2448.18],[3728.37,2451.41],[3742.25,2469.09],[3747.02,2465.31],[3754.91,2475.31]],[[3550.65,2217.15],[3543.9,2210.37],[3538.6,2215.71],[3545.42,2222.49],[3550.65,2217.15]],[[3470.43,2122.87],[3464.06,2129.21],[3478.02,2143.11],[3484.38,2136.66],[3470.43,2122.87]],[[3121.89,3791.24],[3136.75,3776.01],[3130.23,3769.67],[3121.36,3778.67],[3119.77,3777.12],[3113.7,3783.23],[3121.89,3791.24]],[[3091.33,3361.19],[3097.1,3367.42],[3102.86,3362.19],[3097.1,3355.86],[3091.33,3361.19]],[[2861.98,3302.49],[2874.87,3315.39],[2880.93,3309.38],[2867.97,3296.49],[2861.98,3302.49]],[[2825.51,3355.52],[2819.97,3350.08],[2811.56,3358.53],[2817.02,3363.97],[2825.51,3355.52]],[[2800.03,2552.58],[2805.72,2548.8],[2799.35,2539.24],[2793.66,2543.02],[2800.03,2552.58]],[[2707.91,2290.64],[2716.48,2286.75],[2711.7,2276.3],[2703.13,2280.19],[2707.91,2290.64]],[[2685.39,2162.56],[2682.51,2152.67],[2675.61,2154.67],[2678.42,2164.45],[2685.39,2162.56]],[[2678.42,4218.5],[2687.06,4227.06],[2709.66,4204.49],[2701.09,4195.93],[2678.42,4218.5]],[[2554.22,2093.85],[2570.68,2090.18],[2568.1,2078.51],[2551.65,2082.18],[2554.22,2093.85]],[[2238.74,1724.07],[2245.41,1719.07],[2242.91,1715.73],[2245.71,1713.62],[2237.6,1702.83],[2234.04,1705.5],[2237.68,1710.39],[2231.84,1714.84],[2238.74,1724.07]],[[2161.78,1155.38],[2156.55,1166.28],[2164.96,1170.28],[2170.2,1159.39],[2161.78,1155.38]],[[2086.11,909.34],[2090.89,921.9],[2099.61,918.68],[2094.75,906.12],[2086.11,909.34]],[[2049.87,1654.58],[2040.77,1645.46],[2033.57,1652.69],[2042.59,1661.7],[2049.87,1654.58]],[[2044.64,2000.35],[2049.04,1997.79],[2045.02,1990.79],[2040.54,1993.24],[2044.64,2000.35]],[[1973.29,1587.65],[1979.05,1593.32],[1989.9,1582.65],[1984.06,1576.87],[1973.29,1587.65]],[[1783.82,1916.08],[1792.01,1907.96],[1784.65,1900.73],[1776.54,1908.85],[1783.82,1916.08]],[[456.66,3882.29],[450.14,3873.07],[442.49,3878.51],[449.01,3887.74],[456.66,3882.29]],[[3585.07,4158.8],[3594.02,4167.8],[3597.43,4164.36],[3588.48,4155.35],[3585.07,4158.8]],[[3138.11,3755.33],[3141.9,3758.88],[3146.15,3754.44],[3144.33,3752.66],[3144.33,3752.66],[3142.36,3750.88],[3138.11,3755.33]],[[3007.25,3893.08],[3017.33,3902.86],[3023.78,3896.3],[3020.52,3893.19],[3021.5,3892.08],[3014.68,3885.52],[3007.25,3893.08]],[[2929.53,3388.1],[2936.51,3380.76],[2927.41,3372.2],[2920.43,3379.54],[2929.53,3388.1]],[[2916.64,2943.6],[2922.25,2948.38],[2927.64,2942.05],[2914.9,2931.15],[2907.01,2940.38],[2914.14,2946.49],[2916.64,2943.6]],[[2907.92,3319.5],[2915.73,3327.28],[2926.88,3316.17],[2919.15,3308.38],[2907.92,3319.5]],[[2828.31,3482.49],[2824.22,3486.16],[2830.82,3493.61],[2834.91,3489.94],[2828.31,3482.49]],[[2647.41,2253.29],[2650.44,2251.95],[2647.63,2245.28],[2644.6,2246.5],[2647.41,2253.29]],[[2529.28,4089.98],[2534.21,4098.21],[2541.87,4093.65],[2536.94,4085.42],[2529.28,4089.98]],[[2511.99,1911.96],[2518.59,1908.18],[2515.94,1903.62],[2509.34,1907.4],[2511.99,1911.96]],[[2467.49,1822.57],[2470.14,1814.35],[2462.94,1812.01],[2460.28,1820.35],[2467.49,1822.57]],[[2359.82,1902.96],[2375.29,1921.41],[2401.98,1899.18],[2386.51,1880.72],[2359.82,1902.96]],[[2324.41,1694.61],[2318.35,1684.49],[2309.63,1689.6],[2315.69,1699.72],[2324.41,1694.61]],[[2021.89,1980.89],[2031.82,1990.79],[2036.75,1986.01],[2026.74,1976.0],[2021.89,1980.89]],[[1927.27,1305.48],[1926.74,1299.25],[1922.34,1299.58],[1922.8,1305.81],[1927.27,1305.48]],[[1860.55,1951.54],[1853.34,1945.32],[1848.57,1950.76],[1855.69,1956.99],[1860.55,1951.54]],[[1757.43,2020.14],[1763.72,2026.37],[1773.88,2016.25],[1767.59,2010.02],[1757.43,2020.14]],[[955.48,3955.67],[940.62,3957.12],[941.68,3967.9],[957.23,3966.35],[956.77,3962.01],[956.09,3962.12],[955.48,3955.67]],[[3470.05,2007.91],[3461.64,1998.68],[3455.04,2004.69],[3463.46,2013.8],[3470.05,2007.91]],[[3352.91,3660.6],[3361.78,3650.82],[3355.41,3645.04],[3346.47,3654.93],[3352.91,3660.6]],[[3352.38,3347.3],[3354.88,3349.85],[3343.74,3360.75],[3350.49,3367.64],[3373.31,3345.63],[3363.98,3336.07],[3352.38,3347.3]],[[3351.77,3193.53],[3342.68,3184.42],[3329.64,3197.31],[3338.81,3206.54],[3351.77,3193.53]],[[3288.54,3482.05],[3295.74,3489.27],[3302.72,3482.38],[3295.44,3475.15],[3288.54,3482.05]],[[3158.43,3806.8],[3165.18,3814.03],[3172.38,3807.25],[3165.71,3800.13],[3158.43,3806.8]],[[3116.28,3854.39],[3130.23,3868.29],[3137.05,3861.5],[3123.1,3847.61],[3116.28,3854.39]],[[3033.48,3243.12],[3027.04,3236.45],[3016.65,3246.57],[3023.1,3253.13],[3033.48,3243.12]],[[2936.13,2485.43],[2941.89,2497.1],[2949.17,2493.55],[2943.41,2481.87],[2936.13,2485.43]],[[2933.1,3239.23],[2941.97,3248.9],[2948.34,3243.23],[2934.23,3227.78],[2928.55,3233.0],[2933.7,3238.67],[2933.1,3239.23]],[[2931.13,2375.47],[2942.12,2370.14],[2945.08,2376.25],[2953.26,2372.25],[2950.31,2366.13],[2943.79,2369.36],[2940.22,2362.13],[2927.56,2368.25],[2931.13,2375.47]],[[2837.41,3116.71],[2844.16,3107.37],[2834.99,3100.7],[2828.24,3110.15],[2837.41,3116.71]],[[2739.76,2639.08],[2733.31,2641.19],[2731.11,2634.41],[2724.29,2636.52],[2732.33,2661.54],[2742.49,2658.31],[2738.92,2647.31],[2742.11,2646.31],[2739.76,2639.08]],[[2633.0,2259.07],[2636.49,2267.74],[2646.65,2263.74],[2643.24,2255.06],[2633.0,2259.07]],[[2632.17,3323.73],[2638.01,3318.28],[2631.64,3311.39],[2625.72,3316.94],[2632.17,3323.73]],[[2541.26,3405.22],[2546.95,3399.55],[2537.09,3389.54],[2531.4,3395.21],[2541.26,3405.22]],[[2528.67,3205.32],[2536.71,3197.31],[2529.51,3190.2],[2521.47,3198.2],[2528.67,3205.32]],[[2332.98,1679.6],[2330.18,1671.7],[2321.15,1674.93],[2324.03,1682.82],[2332.98,1679.6]],[[2253.22,1429.44],[2251.47,1421.88],[2242.6,1423.99],[2244.35,1431.44],[2253.22,1429.44]],[[2210.84,2081.07],[2217.66,2087.63],[2250.34,2054.16],[2243.59,2047.6],[2210.84,2081.07]],[[2164.28,2074.95],[2169.21,2094.41],[2177.4,2092.3],[2172.55,2072.84],[2164.28,2074.95]],[[1933.94,2136.21],[1928.71,2127.32],[1922.57,2130.88],[1927.8,2139.77],[1933.94,2136.21]],[[1548.85,4450.87],[1531.49,4431.08],[1520.27,4440.75],[1537.63,4460.65],[1548.85,4450.87]],[[3694.03,4162.8],[3699.71,4157.13],[3691.6,4149.13],[3685.91,4154.8],[3694.03,4162.8]],[[3338.51,3668.72],[3332.44,3662.71],[3327.21,3668.05],[3333.2,3674.05],[3338.51,3668.72]],[[3206.73,3286.81],[3215.91,3295.49],[3232.74,3277.81],[3223.56,3269.14],[3206.73,3286.81]],[[3156.92,2893.68],[3155.02,2890.24],[3149.18,2893.46],[3151.08,2896.91],[3156.92,2893.68]],[[3087.69,3348.3],[3079.28,3339.96],[3074.5,3344.74],[3082.92,3353.08],[3087.69,3348.3]],[[2993.45,3144.95],[3000.96,3152.29],[3006.34,3146.73],[3001.03,3141.61],[3014.68,3127.72],[3006.11,3119.38],[2999.06,3126.6],[3001.03,3128.49],[2994.81,3134.83],[2999.21,3139.17],[2993.45,3144.95]],[[2957.43,2643.19],[2949.93,2645.42],[2954.17,2659.65],[2961.68,2657.42],[2957.43,2643.19]],[[2903.22,3347.19],[2911.87,3338.96],[2903.53,3330.29],[2887.38,3345.63],[2894.5,3352.97],[2901.93,3345.85],[2903.22,3347.19]],[[2837.11,3236.67],[2843.63,3243.45],[2853.49,3234.23],[2842.26,3222.44],[2837.34,3227.11],[2842.04,3232.0],[2837.11,3236.67]],[[2813.83,2324.0],[2818.91,2318.77],[2813.23,2313.21],[2808.15,2318.44],[2813.83,2324.0]],[[2733.08,4065.07],[2725.43,4072.63],[2732.48,4079.64],[2745.29,4066.85],[2735.89,4057.51],[2730.73,4062.74],[2733.08,4065.07]],[[2707.68,2380.14],[2699.72,2384.7],[2705.71,2395.15],[2710.03,2392.7],[2707.76,2388.81],[2712.46,2386.03],[2710.56,2382.7],[2716.71,2379.25],[2711.85,2370.8],[2704.65,2374.92],[2707.68,2380.14]],[[2692.44,3010.64],[2696.69,3005.42],[2703.67,3010.98],[2707.99,3005.53],[2695.02,2995.19],[2693.13,2997.64],[2691.16,2995.97],[2684.48,3004.31],[2692.44,3010.64]],[[2662.5,3352.19],[2667.42,3347.52],[2657.57,3337.4],[2654.08,3340.74],[2659.61,3346.41],[2658.1,3347.74],[2662.5,3352.19]],[[2657.34,2807.52],[2655.29,2799.07],[2646.27,2801.29],[2648.32,2809.74],[2657.34,2807.52]],[[2638.38,3308.72],[2646.72,3300.38],[2638.01,3291.71],[2629.67,3299.93],[2638.38,3308.72]],[[2604.42,2294.53],[2607.07,2303.76],[2615.71,2301.2],[2612.98,2292.09],[2604.42,2294.53]],[[2595.62,3221.77],[2588.42,3214.77],[2581.6,3221.77],[2588.8,3228.78],[2595.62,3221.77]],[[2388.94,1626.67],[2392.73,1637.13],[2414.79,1629.12],[2411.0,1618.56],[2388.94,1626.67]],[[2344.05,3058.01],[2337.0,3047.67],[2323.81,3056.67],[2330.86,3067.01],[2344.05,3058.01]],[[2232.9,1633.46],[2226.91,1625.79],[2216.83,1633.68],[2222.74,1641.24],[2232.9,1633.46]],[[2100.06,1900.96],[2107.95,1910.18],[2110.3,1908.18],[2115.23,1913.85],[2120.15,1909.63],[2114.62,1903.29],[2117.12,1901.07],[2109.77,1892.62],[2100.06,1900.96]],[[2074.21,2187.58],[2083.31,2189.69],[2088.01,2169.34],[2078.91,2167.23],[2074.21,2187.58]],[[2063.21,2019.25],[2072.39,2027.48],[2076.71,2022.7],[2067.54,2014.47],[2063.21,2019.25]],[[2033.26,2158.45],[2045.24,2170.46],[2051.92,2163.9],[2039.86,2151.89],[2033.26,2158.45]],[[1904.83,1813.79],[1915.21,1803.45],[1909.3,1797.56],[1898.99,1807.9],[1904.83,1813.79]],[[1737.34,254.27],[1733.47,246.04],[1721.72,251.71],[1725.59,259.83],[1737.34,254.27]],[[3806.54,4026.38],[3813.9,4033.72],[3831.18,4016.27],[3823.75,4009.04],[3806.54,4026.38]],[[3755.97,3747.77],[3767.57,3737.09],[3761.73,3730.87],[3756.43,3735.76],[3745.2,3723.64],[3738.91,3729.42],[3755.97,3747.77]],[[3595.69,3746.77],[3601.3,3754.66],[3626.32,3736.98],[3620.71,3728.98],[3595.69,3746.77]],[[3330.85,3631.14],[3340.71,3640.92],[3347.15,3634.59],[3337.22,3624.69],[3330.85,3631.14]],[[3238.5,3720.31],[3246.76,3728.53],[3252.75,3722.64],[3244.49,3714.41],[3238.5,3720.31]],[[3117.72,2834.65],[3125.98,2830.98],[3123.33,2825.08],[3131.75,2821.3],[3128.56,2814.3],[3118.25,2818.97],[3118.78,2819.97],[3112.34,2822.86],[3117.72,2834.65]],[[3068.51,3318.28],[3074.58,3312.72],[3077.23,3315.61],[3082.92,3310.27],[3076.02,3302.94],[3070.86,3307.72],[3068.51,3305.16],[3061.99,3311.27],[3068.51,3318.28]],[[3043.57,3321.17],[3052.97,3330.51],[3059.49,3323.95],[3050.09,3314.72],[3043.57,3321.17]],[[2987.84,3266.58],[2972.45,3249.9],[2963.96,3257.8],[2973.74,3268.36],[2971.31,3270.58],[2976.92,3276.7],[2987.84,3266.58]],[[2907.01,2460.19],[2916.34,2472.2],[2921.19,2468.42],[2911.87,2456.41],[2907.01,2460.19]],[[2861.3,3439.46],[2872.44,3450.69],[2879.34,3443.8],[2868.19,3432.57],[2861.3,3439.46]],[[2858.11,3147.39],[2865.24,3140.28],[2853.79,3128.83],[2846.66,3135.94],[2858.11,3147.39]],[[2799.81,3457.7],[2803.98,3453.47],[2796.47,3446.14],[2792.3,3450.47],[2799.81,3457.7]],[[2683.72,1777.99],[2693.73,1771.43],[2680.01,1750.75],[2670.0,1757.31],[2683.72,1777.99]],[[2120.31,4730.82],[2130.92,4741.38],[2137.29,4735.16],[2126.68,4724.48],[2120.31,4730.82]],[[1954.64,2151.11],[1942.36,2138.21],[1937.43,2142.88],[1949.79,2155.78],[1954.64,2151.11]],[[1804.36,2202.7],[1814.98,2213.59],[1817.94,2210.81],[1807.25,2199.81],[1804.36,2202.7]],[[1774.72,2256.29],[1781.62,2262.62],[1785.64,2258.18],[1778.74,2251.84],[1774.72,2256.29]],[[3864.47,2599.61],[3870.0,2606.5],[3875.77,2601.83],[3870.23,2594.94],[3864.47,2599.61]],[[3629.88,3987.25],[3622.98,3993.7],[3630.49,4001.7],[3647.78,3985.58],[3641.41,3978.8],[3631.02,3988.47],[3629.88,3987.25]],[[3331.38,3307.16],[3326.53,3302.38],[3329.18,3299.71],[3326.07,3296.71],[3327.74,3295.04],[3320.01,3287.48],[3297.56,3310.05],[3313.18,3325.5],[3331.38,3307.16]],[[3264.28,3653.49],[3255.94,3645.26],[3249.87,3651.15],[3258.21,3659.49],[3264.28,3653.49]],[[3199.53,3310.27],[3197.1,3307.38],[3188.99,3314.28],[3191.34,3317.06],[3199.53,3310.27]],[[3195.59,3706.07],[3191.34,3702.07],[3186.56,3707.07],[3197.33,3717.3],[3211.43,3702.41],[3204.91,3696.29],[3195.59,3706.07]],[[3003.08,3365.75],[3010.81,3375.76],[3032.27,3359.3],[3024.54,3349.3],[3003.08,3365.75]],[[2774.48,2327.89],[2779.56,2334.11],[2787.6,2327.44],[2782.52,2321.33],[2774.48,2327.89]],[[2696.92,2227.6],[2702.53,2225.71],[2700.78,2220.38],[2695.17,2222.15],[2696.92,2227.6]],[[2691.99,2948.16],[2695.33,2945.83],[2691.61,2940.71],[2688.27,2943.05],[2691.99,2948.16]],[[2656.43,2791.4],[2662.87,2788.51],[2659.46,2780.83],[2653.02,2783.72],[2656.43,2791.4]],[[2624.28,2511.45],[2631.71,2507.66],[2625.8,2496.1],[2618.37,2499.88],[2624.28,2511.45]],[[2535.65,792.82],[2533.15,793.83],[2539.67,809.39],[2549.14,805.39],[2541.26,786.6],[2534.28,789.6],[2535.65,792.82]],[[2495.92,2089.63],[2508.73,2085.74],[2506.61,2078.84],[2493.8,2082.73],[2495.92,2089.63]],[[2495.62,1713.62],[2493.11,1705.95],[2478.86,1710.5],[2480.68,1716.29],[2473.7,1718.51],[2476.36,1726.63],[2486.44,1723.4],[2484.47,1717.18],[2495.62,1713.62]],[[2330.93,2176.35],[2332.15,2177.68],[2328.66,2180.68],[2334.27,2187.02],[2343.9,2178.57],[2337.15,2170.9],[2330.93,2176.35]],[[2228.2,1836.25],[2236.01,1857.82],[2242.6,1855.48],[2234.79,1833.8],[2228.2,1836.25]],[[2009.91,5020.0],[2018.33,5030.56],[2024.17,5026.0],[2015.75,5015.44],[2009.91,5020.0]],[[1924.77,2123.54],[1917.79,2116.53],[1912.71,2121.65],[1919.69,2128.54],[1924.77,2123.54]],[[1865.4,2149.89],[1861.76,2146.22],[1858.5,2149.44],[1854.86,2145.77],[1851.6,2149.11],[1858.88,2156.34],[1865.4,2149.89]],[[3710.48,2515.67],[3703.58,2508.78],[3680.23,2531.79],[3687.13,2538.68],[3710.48,2515.67]],[[3576.2,2375.47],[3580.6,2383.81],[3591.59,2378.14],[3587.27,2369.8],[3576.2,2375.47]],[[3535.18,4223.95],[3540.41,4217.61],[3531.7,4210.39],[3526.46,4216.72],[3535.18,4223.95]],[[3145.01,3334.29],[3154.87,3343.74],[3163.89,3334.29],[3154.04,3324.84],[3145.01,3334.29]],[[3124.01,3136.28],[3142.21,3153.4],[3158.13,3136.5],[3148.8,3127.72],[3147.97,3128.61],[3139.18,3120.27],[3124.01,3136.28]],[[3114.53,3182.08],[3119.77,3187.2],[3128.94,3178.08],[3123.71,3172.97],[3114.53,3182.08]],[[2947.88,2934.71],[2944.55,2932.15],[2937.8,2941.04],[2947.43,2948.27],[2956.53,2936.37],[2950.23,2931.59],[2947.88,2934.71]],[[2797.3,2762.38],[2799.88,2769.94],[2813.91,2765.16],[2814.51,2766.83],[2819.97,2764.94],[2816.71,2755.71],[2797.3,2762.38]],[[2762.43,2924.59],[2760.99,2919.48],[2768.87,2917.25],[2765.38,2905.13],[2753.55,2908.58],[2758.48,2925.7],[2762.43,2924.59]],[[2760.61,2315.77],[2769.63,2306.76],[2761.97,2298.98],[2752.87,2307.99],[2760.61,2315.77]],[[2714.74,3421.01],[2712.46,3423.01],[2715.57,3426.57],[2707.91,3433.35],[2712.23,3438.24],[2720.57,3430.79],[2721.03,3431.24],[2727.02,3425.9],[2713.29,3410.56],[2708.82,3414.45],[2714.74,3421.01]],[[2693.2,2397.15],[2688.05,2387.59],[2680.46,2391.7],[2685.7,2401.27],[2693.2,2397.15]],[[2520.64,3252.68],[2535.5,3267.58],[2539.36,3263.69],[2524.5,3248.9],[2520.64,3252.68]],[[2475.67,2017.81],[2479.09,2026.59],[2489.55,2022.59],[2486.14,2013.69],[2475.67,2017.81]],[[2433.82,1622.12],[2433.82,1612.22],[2427.68,1612.22],[2427.68,1622.12],[2433.82,1622.12]],[[2085.05,1190.29],[2088.08,1199.85],[2100.67,1195.85],[2097.64,1186.4],[2085.05,1190.29]],[[1943.57,1200.97],[1949.86,1212.64],[1957.44,1208.64],[1958.81,1211.08],[1964.8,1207.86],[1959.11,1197.19],[1950.77,1201.63],[1948.88,1198.19],[1943.57,1200.97]],[[1684.19,2367.8],[1691.39,2360.68],[1681.99,2351.23],[1674.71,2358.46],[1684.19,2367.8]],[[1642.26,2260.85],[1647.27,2256.73],[1641.96,2250.28],[1636.95,2254.4],[1642.26,2260.85]],[[1448.92,170.22],[1455.9,177.22],[1460.22,172.88],[1453.17,165.99],[1448.92,170.22]],[[1382.65,115.63],[1397.74,105.95],[1392.97,98.62],[1377.95,108.4],[1382.65,115.63]],[[1162.62,2804.18],[1166.72,2799.73],[1163.38,2796.62],[1159.21,2800.96],[1162.62,2804.18]],[[3854.46,2770.05],[3847.41,2761.38],[3830.43,2775.05],[3836.64,2782.61],[3845.44,2775.5],[3848.93,2779.83],[3854.61,2775.16],[3852.04,2772.05],[3854.46,2770.05]],[[3254.95,3747.1],[3240.77,3733.09],[3233.5,3740.32],[3247.67,3754.44],[3254.95,3747.1]],[[3097.93,3066.12],[3096.79,3065.01],[3103.24,3058.78],[3093.08,3048.33],[3065.55,3074.91],[3076.85,3086.58],[3097.93,3066.12]],[[3035.0,3968.9],[3039.85,3964.23],[3030.98,3955.23],[3021.05,3964.9],[3027.87,3971.79],[3032.95,3966.9],[3035.0,3968.9]],[[2936.96,3206.1],[2929.84,3198.98],[2927.18,3201.65],[2923.62,3198.09],[2916.8,3204.87],[2921.27,3209.32],[2924.6,3205.99],[2930.82,3212.21],[2936.96,3206.1]],[[2894.13,2590.61],[2890.49,2579.82],[2880.33,2583.27],[2883.97,2593.94],[2894.13,2590.61]],[[2868.12,3273.03],[2870.77,3275.03],[2869.33,3276.92],[2873.88,3280.48],[2877.22,3276.14],[2870.01,3270.58],[2868.12,3273.03]],[[2743.24,2249.28],[2747.34,2259.73],[2772.28,2250.17],[2769.02,2241.94],[2761.59,2244.84],[2760.76,2242.5],[2743.24,2249.28]],[[2739.15,2261.62],[2735.36,2252.73],[2724.82,2257.18],[2728.69,2266.07],[2739.15,2261.62]],[[2731.34,3442.24],[2723.15,3435.35],[2717.46,3442.02],[2725.65,3448.91],[2731.34,3442.24]],[[2527.23,2042.82],[2528.29,2051.72],[2536.03,2050.72],[2534.97,2041.93],[2527.23,2042.82]],[[2490.16,2046.6],[2486.29,2034.04],[2477.34,2036.82],[2481.29,2049.38],[2490.16,2046.6]],[[2480.75,2365.69],[2483.56,2373.58],[2490.08,2371.36],[2487.28,2363.35],[2480.75,2365.69]],[[2370.51,1698.05],[2366.95,1699.05],[2369.98,1710.06],[2381.73,1706.84],[2377.94,1693.38],[2369.83,1695.61],[2370.51,1698.05]],[[2351.71,1712.17],[2360.43,1709.84],[2357.77,1699.83],[2349.06,1702.17],[2351.71,1712.17]],[[2283.47,2108.53],[2287.03,2092.52],[2278.54,2090.63],[2276.87,2097.97],[2262.17,2094.63],[2260.19,2103.3],[2283.47,2108.53]],[[2061.62,860.76],[2064.96,866.76],[2071.86,862.87],[2068.52,856.98],[2061.62,860.76]],[[1987.7,1164.39],[1994.9,1160.5],[1990.05,1151.82],[1982.84,1155.72],[1987.7,1164.39]],[[1892.09,5202.89],[1886.1,5200.11],[1884.2,5204.22],[1890.19,5207.0],[1892.09,5202.89]],[[1709.44,2319.55],[1714.75,2325.55],[1723.46,2317.77],[1718.16,2311.88],[1709.44,2319.55]],[[1699.35,292.85],[1692.38,281.84],[1679.19,290.18],[1686.16,301.19],[1699.35,292.85]],[[1514.35,2368.13],[1506.09,2360.68],[1494.34,2373.58],[1502.6,2381.03],[1514.35,2368.13]],[[1422.99,16.9],[1426.7,13.12],[1429.97,16.34],[1434.36,12.01],[1419.81,-2.45],[1411.69,5.67],[1422.99,16.9]],[[1019.4,4010.26],[1037.45,4017.6],[1041.84,4006.82],[1023.8,3999.48],[1019.4,4010.26]],[[328.68,4012.82],[336.72,4009.37],[328.91,3991.47],[320.87,3995.03],[328.68,4012.82]],[[3173.22,2921.14],[3178.15,2926.26],[3184.97,2919.81],[3180.04,2914.58],[3173.22,2921.14]],[[3163.29,2943.71],[3167.15,2939.82],[3156.61,2929.37],[3152.75,2933.15],[3163.29,2943.71]],[[3142.74,3495.5],[3147.74,3500.39],[3153.73,3494.5],[3148.73,3489.5],[3142.74,3495.5]],[[3056.83,3434.13],[3052.06,3429.35],[3037.27,3444.02],[3042.05,3448.8],[3056.83,3434.13]],[[3030.37,2666.43],[3028.02,2667.54],[3025.75,2662.76],[3009.14,2670.77],[3014.75,2682.33],[3033.63,2673.21],[3030.37,2666.43]],[[2549.3,2296.53],[2545.13,2287.86],[2535.8,2292.42],[2539.97,2300.98],[2549.3,2296.53]],[[2496.83,2479.43],[2505.4,2488.99],[2565.82,2435.18],[2557.26,2425.5],[2496.83,2479.43]],[[2379.84,1606.77],[2392.8,1602.33],[2391.97,1599.88],[2404.33,1595.66],[2397.96,1577.42],[2385.45,1581.76],[2387.72,1588.21],[2374.91,1592.65],[2379.84,1606.77]],[[2248.37,1703.83],[2253.45,1701.05],[2249.66,1694.27],[2244.58,1697.05],[2248.37,1703.83]],[[2189.61,1284.91],[2192.71,1291.47],[2201.36,1287.46],[2198.17,1280.79],[2189.61,1284.91]],[[2159.35,2059.94],[2166.18,2066.73],[2177.17,2055.83],[2170.35,2049.05],[2159.35,2059.94]],[[1395.32,18.23],[1402.67,25.35],[1413.44,14.34],[1406.08,7.23],[1395.32,18.23]],[[1052.61,2685.33],[1061.78,2690.33],[1063.22,2687.78],[1059.96,2685.89],[1060.19,2685.66],[1054.28,2682.33],[1052.61,2685.33]],[[1010.98,2868.22],[1022.81,2861.77],[1016.22,2849.65],[1023.8,2845.76],[1022.05,2842.54],[996.35,2816.63],[995.9,2815.74],[976.86,2796.51],[973.3,2798.4],[957.68,2813.74],[959.5,2817.08],[1010.98,2868.22]],[[4738.67,4359.37],[4725.71,4340.24],[4704.86,4354.25],[4712.74,4365.93],[4727.68,4355.92],[4732.76,4363.37],[4738.67,4359.37]],[[3743.46,2658.09],[3738.0,2652.42],[3734.44,2655.76],[3739.97,2661.43],[3743.46,2658.09]],[[3654.22,4037.72],[3656.5,4034.83],[3650.66,4030.16],[3648.38,4032.94],[3654.22,4037.72]],[[3494.16,2035.37],[3484.91,2024.14],[3478.09,2029.81],[3492.57,2047.38],[3502.73,2039.04],[3497.5,2032.59],[3494.16,2035.37]],[[3481.96,2299.76],[3471.49,2290.64],[3467.17,2295.64],[3477.64,2304.65],[3481.96,2299.76]],[[3373.99,3481.71],[3367.7,3475.38],[3363.53,3479.6],[3369.82,3485.83],[3373.99,3481.71]],[[3319.93,3486.6],[3328.8,3477.82],[3321.67,3470.71],[3312.88,3479.49],[3319.93,3486.6]],[[3274.82,3393.32],[3266.93,3401.77],[3300.75,3433.24],[3308.63,3424.79],[3274.82,3393.32]],[[2735.96,2371.91],[2729.14,2360.57],[2720.42,2365.8],[2727.25,2377.14],[2735.96,2371.91]],[[2717.01,2622.18],[2719.82,2632.52],[2737.1,2627.96],[2734.3,2617.51],[2717.01,2622.18]],[[2709.5,3313.05],[2704.04,3307.72],[2698.36,3313.39],[2703.74,3318.72],[2709.5,3313.05]],[[2699.95,4113.77],[2689.71,4104.32],[2682.74,4111.88],[2687.67,4116.44],[2685.39,4118.77],[2690.78,4123.78],[2699.95,4113.77]],[[2533.3,3105.81],[2551.65,3119.04],[2557.56,3110.93],[2539.21,3097.7],[2533.3,3105.81]],[[2502.74,3990.14],[2507.37,3984.91],[2519.04,3994.92],[2525.72,3987.25],[2507.37,3971.46],[2496.07,3984.36],[2502.74,3990.14]],[[2444.06,2326.55],[2437.84,2318.55],[2433.97,2321.55],[2440.19,2329.55],[2444.06,2326.55]],[[2373.01,1752.64],[2379.31,1771.88],[2383.63,1770.43],[2385.22,1775.32],[2380.6,1776.77],[2382.57,1782.88],[2404.93,1775.66],[2399.1,1757.76],[2393.79,1759.53],[2391.06,1751.09],[2387.04,1752.42],[2385.83,1748.53],[2373.01,1752.64]],[[2341.32,1473.58],[2345.57,1487.03],[2379.69,1476.25],[2375.74,1463.91],[2366.87,1466.69],[2366.04,1464.13],[2354.59,1467.8],[2353.6,1464.57],[2347.08,1466.58],[2348.6,1471.24],[2341.32,1473.58]],[[2050.32,1728.29],[2058.66,1736.63],[2068.14,1727.18],[2059.8,1718.84],[2050.32,1728.29]],[[1971.93,799.38],[1972.61,801.83],[1980.8,799.27],[1980.12,796.94],[1971.93,799.38]],[[1792.23,1885.39],[1798.15,1892.62],[1804.36,1887.5],[1798.45,1880.28],[1792.23,1885.39]],[[1607.61,2231.94],[1615.88,2223.71],[1611.1,2218.93],[1602.83,2227.05],[1607.61,2231.94]],[[1405.1,74.05],[1411.16,81.49],[1416.24,77.27],[1410.18,69.93],[1405.1,74.05]],[[1252.62,4092.09],[1237.38,4087.42],[1234.2,4097.76],[1249.44,4102.43],[1252.62,4092.09]],[[1047.07,3014.98],[1062.09,3030.66],[1060.34,3036.88],[1063.3,3039.99],[1065.8,3040.66],[1072.17,3034.66],[1075.36,3023.43],[1076.19,3022.65],[1077.63,3017.76],[1062.47,3001.97],[1061.1,3001.53],[1057.01,2997.3],[1047.15,3006.64],[1046.09,3010.53],[1045.25,3011.31],[1045.94,3012.09],[1052.99,3005.31],[1051.32,3010.98],[1047.07,3014.98]],[[3938.32,4101.43],[3951.74,4114.77],[3958.33,4108.21],[3944.91,4094.87],[3938.32,4101.43]],[[3815.57,2750.48],[3828.46,2738.81],[3823.22,2733.14],[3810.41,2744.81],[3815.57,2750.48]],[[3125.98,3427.12],[3139.48,3414.0],[3132.2,3406.56],[3118.7,3419.56],[3125.98,3427.12]],[[3055.93,3918.87],[3060.17,3923.21],[3064.34,3919.32],[3060.1,3914.87],[3055.93,3918.87]],[[2867.97,2444.74],[2870.39,2448.52],[2874.11,2446.07],[2871.76,2442.29],[2867.97,2444.74]],[[2854.77,3336.62],[2845.15,3327.06],[2840.07,3332.18],[2849.69,3341.74],[2854.77,3336.62]],[[2675.23,2252.06],[2686.53,2246.95],[2683.04,2239.28],[2671.75,2244.39],[2675.23,2252.06]],[[2654.31,3987.47],[2644.0,3977.91],[2638.08,3984.25],[2648.39,3993.81],[2654.31,3987.47]],[[2574.85,2354.79],[2572.19,2346.23],[2577.43,2344.56],[2573.86,2333.22],[2564.08,2336.23],[2570.3,2356.24],[2574.85,2354.79]],[[2556.42,2054.38],[2554.0,2046.38],[2543.53,2049.49],[2545.96,2057.5],[2556.42,2054.38]],[[2466.58,1722.07],[2471.2,1721.4],[2470.44,1715.29],[2465.82,1715.84],[2466.58,1722.07]],[[2436.02,667.19],[2447.62,657.85],[2439.13,647.4],[2427.53,656.74],[2436.02,667.19]],[[2407.06,1837.69],[2410.47,1849.7],[2431.62,1843.59],[2428.14,1831.69],[2407.06,1837.69]],[[2406.15,2366.13],[2411.76,2371.25],[2416.0,2366.58],[2410.39,2361.46],[2406.15,2366.13]],[[2288.85,2173.12],[2287.79,2161.56],[2252.69,2164.9],[2253.75,2176.46],[2288.85,2173.12]],[[2205.3,1745.97],[2209.62,1750.2],[2218.95,1740.86],[2212.88,1734.74],[2204.92,1742.64],[2206.74,1744.53],[2205.3,1745.97]],[[1966.54,2060.61],[1974.13,2068.06],[1980.42,2061.83],[1972.91,2054.27],[1966.54,2060.61]],[[1129.72,58.15],[1131.54,61.48],[1137.38,58.26],[1132.37,49.14],[1123.65,53.92],[1126.84,59.7],[1129.72,58.15]],[[992.56,2879.9],[999.23,2886.46],[1005.07,2880.45],[998.4,2874.0],[992.56,2879.9]],[[4493.09,3317.72],[4488.47,3313.05],[4474.97,3326.17],[4479.52,3330.84],[4493.09,3317.72]],[[3687.96,4081.97],[3681.67,4075.75],[3669.31,4088.2],[3675.53,4094.43],[3687.96,4081.97]],[[3440.64,2177.24],[3454.51,2164.67],[3448.67,2158.11],[3446.4,2160.23],[3438.82,2151.89],[3429.95,2159.89],[3437.83,2168.68],[3435.1,2171.12],[3440.64,2177.24]],[[3430.1,1934.64],[3437.83,1926.42],[3432.07,1921.08],[3434.19,1918.86],[3428.43,1913.41],[3418.57,1923.97],[3430.1,1934.64]],[[2967.06,2752.15],[2963.35,2744.03],[2955.01,2747.81],[2951.45,2740.14],[2943.1,2743.92],[2947.5,2753.6],[2954.78,2750.26],[2957.66,2756.49],[2967.06,2752.15]],[[2931.35,3366.86],[2937.87,3360.75],[2930.52,3352.97],[2923.92,3359.08],[2931.35,3366.86]],[[2895.94,2540.91],[2891.62,2531.57],[2883.97,2535.02],[2888.29,2544.47],[2895.94,2540.91]],[[2745.75,2976.51],[2749.76,2981.51],[2753.02,2978.96],[2751.43,2977.07],[2756.44,2973.06],[2751.74,2967.28],[2753.48,2965.84],[2746.2,2956.83],[2741.95,2960.28],[2749.61,2969.73],[2746.73,2972.06],[2748.55,2974.18],[2745.75,2976.51]],[[2735.28,2499.99],[2743.7,2496.1],[2740.29,2488.76],[2731.95,2492.54],[2735.28,2499.99]],[[2684.71,2289.64],[2687.74,2296.53],[2692.29,2294.42],[2689.26,2287.64],[2684.71,2289.64]],[[2618.97,3324.62],[2623.45,3320.17],[2610.86,3307.6],[2606.39,3312.05],[2618.97,3324.62]],[[2602.14,2531.79],[2607.98,2528.9],[2602.29,2517.34],[2596.38,2520.23],[2602.14,2531.79]],[[2533.98,1710.95],[2525.72,1713.95],[2532.92,1733.41],[2541.18,1730.29],[2533.98,1710.95]],[[2406.98,1844.48],[2403.27,1835.92],[2395.31,1839.36],[2399.02,1847.92],[2406.98,1844.48]],[[2368.39,2169.23],[2361.11,2161.9],[2355.2,2167.79],[2362.55,2175.13],[2368.39,2169.23]],[[2315.77,1528.95],[2310.84,1518.27],[2301.97,1522.28],[2306.82,1533.06],[2315.77,1528.95]],[[2215.16,1644.02],[2199.92,1644.02],[2199.92,1654.36],[2215.16,1654.36],[2215.16,1644.02]],[[2140.02,2252.28],[2129.63,2242.06],[2121.06,2250.73],[2129.48,2258.96],[2134.48,2253.95],[2136.46,2255.95],[2140.02,2252.28]],[[2079.97,894.33],[2088.61,890.77],[2082.24,875.32],[2068.37,880.99],[2071.63,889.0],[2076.86,886.88],[2079.97,894.33]],[[2056.09,1864.6],[2062.83,1873.05],[2075.04,1863.49],[2068.37,1855.04],[2056.09,1864.6]],[[2045.4,990.5],[2039.18,977.94],[2031.82,981.61],[2038.04,994.06],[2045.4,990.5]],[[2040.85,1679.26],[2045.02,1675.15],[2046.61,1676.71],[2052.6,1670.7],[2044.79,1662.92],[2034.63,1673.04],[2040.85,1679.26]],[[1937.05,1177.51],[1935.38,1172.95],[1930.38,1174.73],[1932.05,1179.29],[1937.05,1177.51]],[[1921.51,1111.69],[1918.09,1102.91],[1906.65,1107.35],[1910.06,1116.14],[1921.51,1111.69]],[[1827.34,2173.24],[1837.57,2183.35],[1842.35,2178.57],[1832.11,2168.45],[1827.34,2173.24]],[[1721.11,2217.37],[1725.06,2213.26],[1719.6,2208.03],[1715.58,2212.04],[1721.11,2217.37]],[[1396.23,133.53],[1394.41,129.75],[1388.26,132.64],[1390.08,136.42],[1396.23,133.53]],[[3903.9,3891.86],[3909.89,3897.08],[3914.13,3892.19],[3912.16,3890.41],[3918.38,3883.3],[3914.36,3879.74],[3903.9,3891.86]],[[3707.07,2612.17],[3721.55,2626.52],[3729.36,2618.73],[3714.88,2604.39],[3707.07,2612.17]],[[3218.18,3124.83],[3215.68,3122.05],[3216.89,3120.93],[3210.22,3113.6],[3204.3,3118.82],[3206.88,3121.6],[3203.32,3124.83],[3207.94,3129.94],[3212.57,3125.83],[3214.62,3128.05],[3218.18,3124.83]],[[3157.14,2866.11],[3153.66,2859.44],[3143.88,2864.66],[3147.36,2871.22],[3157.14,2866.11]],[[3110.59,3443.36],[3117.64,3436.35],[3111.65,3430.35],[3104.6,3437.35],[3110.59,3443.36]],[[3104.9,3043.11],[3108.54,3050.67],[3115.52,3047.33],[3111.8,3039.77],[3104.9,3043.11]],[[3090.95,3290.37],[3101.34,3281.26],[3095.2,3274.14],[3084.74,3283.37],[3090.95,3290.37]],[[2994.89,2951.72],[2986.47,2944.94],[2975.86,2957.94],[2984.2,2964.73],[2994.89,2951.72]],[[2977.6,3105.7],[2983.14,3099.7],[2978.66,3095.58],[2983.74,3090.14],[2978.82,3085.58],[2966.61,3098.81],[2961.61,3094.25],[2955.01,3101.37],[2963.65,3109.26],[2971.84,3100.48],[2977.6,3105.7]],[[2971.84,3399.88],[2969.04,3402.55],[2973.51,3407.0],[2982.76,3397.77],[2975.71,3390.77],[2969.19,3397.22],[2971.84,3399.88]],[[2927.18,3451.92],[2931.13,3456.03],[2937.34,3450.14],[2933.4,3446.02],[2927.18,3451.92]],[[2903.15,2485.65],[2892.61,2470.75],[2888.51,2473.53],[2899.05,2488.54],[2903.15,2485.65]],[[2902.84,2983.29],[2894.13,2975.51],[2878.43,2993.08],[2887.15,3000.75],[2902.84,2983.29]],[[2869.03,3076.91],[2874.11,3082.02],[2880.17,3075.91],[2875.09,3070.79],[2869.03,3076.91]],[[2856.06,3218.88],[2862.13,3226.0],[2872.06,3217.66],[2866.0,3210.43],[2856.06,3218.88]],[[2759.92,3304.94],[2753.78,3298.82],[2748.1,3304.49],[2754.16,3310.61],[2759.92,3304.94]],[[2717.01,2761.27],[2713.37,2748.04],[2706.24,2750.04],[2704.88,2744.92],[2690.09,2748.93],[2696.24,2771.16],[2712.54,2766.71],[2711.4,2762.82],[2717.01,2761.27]],[[2595.93,2131.32],[2597.14,2138.1],[2614.05,2134.99],[2612.83,2128.32],[2595.93,2131.32]],[[2557.56,1759.09],[2552.25,1747.19],[2544.97,1750.42],[2550.28,1762.31],[2557.56,1759.09]],[[2491.98,2119.87],[2488.34,2110.53],[2476.28,2115.2],[2479.92,2124.54],[2491.98,2119.87]],[[2487.2,2273.63],[2483.48,2262.74],[2475.9,2265.29],[2479.62,2276.19],[2487.2,2273.63]],[[2282.18,2223.16],[2289.08,2227.38],[2290.14,2225.71],[2305.69,2235.39],[2310.69,2227.27],[2298.41,2219.71],[2296.59,2222.71],[2286.35,2216.37],[2282.18,2223.16]],[[2147.75,4969.19],[2117.73,4966.52],[2116.52,4980.86],[2146.46,4983.42],[2147.75,4969.19]],[[2089.52,2076.73],[2075.04,2062.28],[2068.14,2069.17],[2082.62,2083.62],[2089.52,2076.73]],[[2053.28,1585.87],[2059.27,1591.88],[2072.62,1578.53],[2066.63,1572.64],[2059.65,1579.53],[2057.75,1577.76],[2053.21,1582.31],[2055.03,1584.2],[2053.28,1585.87]],[[1899.59,1300.14],[1904.67,1311.03],[1912.79,1307.25],[1907.71,1296.47],[1899.59,1300.14]],[[1749.17,282.95],[1745.68,277.84],[1728.39,289.18],[1731.8,294.4],[1749.17,282.95]],[[1638.24,88.17],[1633.85,78.05],[1620.8,83.61],[1625.2,93.84],[1638.24,88.17]],[[547.8,3544.42],[581.16,3544.75],[581.31,3529.74],[547.95,3529.41],[547.8,3544.42]],[[529.91,3658.16],[555.23,3660.71],[556.52,3648.48],[531.19,3645.93],[529.91,3658.16]],[[3850.06,2630.3],[3845.36,2623.74],[3839.07,2628.3],[3843.85,2634.85],[3850.06,2630.3]],[[3727.31,3608.68],[3721.4,3602.79],[3714.27,3609.9],[3720.18,3615.8],[3727.31,3608.68]],[[3586.82,3500.06],[3581.96,3494.17],[3563.77,3509.17],[3568.62,3514.96],[3586.82,3500.06]],[[3584.24,2241.06],[3593.94,2253.06],[3598.49,2249.39],[3588.79,2237.39],[3584.24,2241.06]],[[3464.44,3581.55],[3483.78,3563.32],[3455.95,3534.08],[3436.62,3552.31],[3464.44,3581.55]],[[3390.52,2010.47],[3397.12,2017.58],[3412.2,2003.57],[3405.68,1996.46],[3390.52,2010.47]],[[3309.85,3400.0],[3318.87,3409.22],[3337.67,3390.77],[3328.57,3381.54],[3309.85,3400.0]],[[3233.04,3244.9],[3253.97,3265.47],[3283.61,3235.56],[3269.36,3221.55],[3254.35,3236.67],[3247.75,3230.22],[3233.04,3244.9]],[[3180.72,3835.82],[3174.81,3840.71],[3178.45,3845.05],[3170.79,3851.39],[3175.34,3856.72],[3180.65,3852.39],[3182.7,3854.94],[3186.71,3851.61],[3185.5,3850.16],[3189.75,3846.72],[3180.72,3835.82]],[[3009.52,3190.2],[3013.54,3186.31],[3008.08,3180.64],[3000.27,3187.98],[3007.4,3195.42],[3011.12,3191.87],[3009.52,3190.2]],[[2951.98,4049.95],[2958.88,4056.85],[2964.87,4050.84],[2957.97,4043.95],[2951.98,4049.95]],[[2911.18,3139.28],[2927.94,3156.18],[2933.63,3150.62],[2935.45,3152.4],[2944.09,3143.95],[2925.51,3125.16],[2911.18,3139.28]],[[2900.04,4009.48],[2913.16,3996.37],[2906.33,3989.58],[2893.22,4002.7],[2900.04,4009.48]],[[2863.27,2533.46],[2859.93,2527.23],[2846.74,2534.13],[2850.0,2540.46],[2863.27,2533.46]],[[2817.55,2795.84],[2829.37,2795.84],[2829.37,2784.28],[2817.55,2784.28],[2817.55,2795.84]],[[2723.45,2088.85],[2716.4,2073.28],[2706.77,2077.73],[2714.43,2094.52],[2725.58,2089.41],[2728.76,2096.52],[2736.72,2092.85],[2732.93,2084.63],[2723.45,2088.85]],[[2602.45,2864.33],[2603.13,2866.55],[2593.2,2869.44],[2595.55,2877.56],[2619.13,2870.78],[2616.17,2860.44],[2602.45,2864.33]],[[2548.61,2217.6],[2528.22,2222.93],[2530.8,2232.61],[2551.19,2227.38],[2548.61,2217.6]],[[2477.57,4163.47],[2479.31,4166.69],[2477.42,4167.69],[2479.69,4171.92],[2484.09,4169.58],[2482.04,4165.8],[2485.0,4164.25],[2483.03,4160.47],[2477.57,4163.47]],[[2472.57,2046.27],[2470.52,2037.71],[2463.24,2039.6],[2465.29,2048.05],[2472.57,2046.27]],[[2415.02,1684.6],[2421.16,1681.26],[2416.99,1673.48],[2416.16,1673.93],[2413.96,1669.81],[2405.09,1674.59],[2408.65,1681.15],[2412.21,1679.26],[2415.02,1684.6]],[[2410.24,2355.01],[2420.4,2365.13],[2427.83,2357.79],[2417.67,2347.68],[2410.24,2355.01]],[[2275.21,2267.18],[2266.11,2257.29],[2259.89,2262.96],[2268.99,2272.85],[2275.21,2267.18]],[[2113.48,1593.99],[2119.85,1600.44],[2131.98,1588.43],[2125.61,1581.98],[2113.48,1593.99]],[[4341.91,4041.5],[4350.7,4028.16],[4342.67,4022.83],[4333.87,4036.17],[4341.91,4041.5]],[[4023.31,4168.47],[4040.14,4184.82],[4047.35,4177.37],[4030.59,4161.13],[4023.31,4168.47]],[[3864.17,2621.18],[3860.15,2608.62],[3852.49,2611.17],[3856.51,2623.63],[3864.17,2621.18]],[[3779.63,2702.34],[3786.45,2696.56],[3774.93,2683.0],[3768.1,2688.78],[3779.63,2702.34]],[[3644.36,2210.04],[3635.72,2217.82],[3645.2,2228.16],[3639.59,2233.16],[3643.3,2237.28],[3654.98,2226.82],[3651.04,2222.38],[3653.54,2220.26],[3644.36,2210.04]],[[3584.92,2259.84],[3576.73,2252.51],[3571.58,2258.18],[3579.77,2265.51],[3584.92,2259.84]],[[3453.22,2070.39],[3461.56,2062.17],[3454.51,2055.05],[3446.17,2063.28],[3453.22,2070.39]],[[3263.52,3185.86],[3269.21,3192.2],[3278.76,3183.64],[3273.07,3177.3],[3263.52,3185.86]],[[3214.39,3767.89],[3223.56,3777.01],[3229.25,3771.34],[3220.15,3762.22],[3214.39,3767.89]],[[2834.91,3314.83],[2839.38,3310.38],[2832.33,3303.27],[2827.86,3307.83],[2834.91,3314.83]],[[2731.49,2317.21],[2739.53,2328.0],[2747.19,2322.33],[2739.15,2311.54],[2731.49,2317.21]],[[2639.37,3132.72],[2626.18,3122.49],[2619.13,3131.61],[2632.24,3141.84],[2639.37,3132.72]],[[2603.66,3041.33],[2607.98,3043.89],[2611.85,3037.55],[2607.53,3034.88],[2603.66,3041.33]],[[2555.89,3370.42],[2549.67,3376.65],[2562.49,3389.43],[2568.71,3383.21],[2555.89,3370.42]],[[2513.58,2252.28],[2518.97,2251.28],[2516.69,2238.94],[2511.31,2239.94],[2513.58,2252.28]],[[2460.06,1663.36],[2461.72,1668.37],[2468.7,1666.14],[2467.03,1661.14],[2460.06,1663.36]],[[2264.36,2518.56],[2285.06,2530.23],[2300.61,2502.66],[2290.6,2497.1],[2281.42,2513.22],[2270.81,2507.22],[2264.36,2518.56]],[[2252.01,2039.71],[2259.21,2046.49],[2294.77,2008.8],[2287.57,2002.02],[2252.01,2039.71]],[[2143.81,2023.03],[2151.17,2015.36],[2135.85,2000.57],[2128.42,2008.24],[2143.81,2023.03]],[[2119.17,2120.31],[2124.78,2141.1],[2134.26,2138.55],[2128.65,2117.76],[2119.17,2120.31]],[[2104.91,937.14],[2111.06,949.25],[2109.62,950.03],[2111.74,954.15],[2113.63,953.26],[2115.91,957.59],[2120.46,955.37],[2109.92,934.69],[2104.91,937.14]],[[2031.82,980.16],[2026.9,968.38],[2021.51,970.71],[2026.44,982.39],[2031.82,980.16]],[[2031.75,1998.46],[2017.65,1984.34],[2014.39,1987.56],[2028.49,2001.68],[2031.75,1998.46]],[[1855.54,4909.82],[1863.58,4905.37],[1854.86,4889.92],[1846.82,4894.37],[1855.54,4909.82]],[[1845.61,2120.98],[1835.3,2109.53],[1830.29,2113.98],[1840.68,2125.43],[1845.61,2120.98]],[[1207.36,4166.03],[1212.36,4159.13],[1208.42,4156.35],[1209.63,4154.69],[1200.0,4147.79],[1193.86,4156.24],[1207.36,4166.03]],[[4306.73,4078.75],[4321.51,4090.2],[4329.93,4079.42],[4315.14,4067.97],[4306.73,4078.75]],[[3812.99,2526.68],[3799.42,2512.67],[3791.61,2520.12],[3805.18,2534.13],[3812.99,2526.68]],[[3603.8,4166.92],[3609.87,4166.92],[3609.87,4160.91],[3614.72,4160.91],[3614.72,4153.35],[3603.8,4153.35],[3603.8,4166.92]],[[3516.61,3589.56],[3514.18,3587.22],[3509.48,3592.11],[3519.64,3601.79],[3528.74,3592.34],[3521.08,3584.89],[3516.61,3589.56]],[[3442.38,3593.34],[3428.66,3579.66],[3421.76,3586.56],[3435.48,3600.23],[3442.38,3593.34]],[[3208.4,3779.34],[3199.68,3770.67],[3191.95,3778.34],[3200.67,3787.12],[3208.4,3779.34]],[[3047.96,3120.49],[3049.56,3122.16],[3041.06,3130.16],[3055.09,3144.95],[3065.33,3135.28],[3059.64,3129.27],[3071.7,3117.93],[3061.76,3107.48],[3047.96,3120.49]],[[3034.24,3263.58],[3052.06,3281.37],[3058.96,3274.47],[3041.14,3256.68],[3034.24,3263.58]],[[2992.24,3277.59],[2988.22,3273.7],[2983.21,3278.92],[2987.23,3282.7],[2992.24,3277.59]],[[2840.52,3121.16],[2845.07,3125.6],[2851.89,3118.6],[2847.42,3114.26],[2840.52,3121.16]],[[2822.4,2544.35],[2817.17,2535.68],[2821.34,2533.13],[2818.0,2527.68],[2807.39,2534.01],[2816.03,2548.25],[2822.4,2544.35]],[[2815.65,3312.27],[2824.75,3321.84],[2829.3,3317.61],[2820.2,3307.94],[2815.65,3312.27]],[[2666.59,3201.43],[2668.48,3196.76],[2661.05,3193.87],[2658.02,3201.54],[2659.99,3202.32],[2656.88,3210.32],[2667.12,3214.21],[2671.37,3203.32],[2666.59,3201.43]],[[2657.72,3222.33],[2660.37,3220.66],[2657.79,3216.55],[2649.83,3221.55],[2652.18,3225.33],[2648.62,3227.56],[2652.87,3234.23],[2661.81,3228.67],[2657.72,3222.33]],[[2648.92,3280.25],[2644.37,3284.7],[2658.25,3298.71],[2662.8,3294.26],[2648.92,3280.25]],[[2629.44,2371.36],[2630.8,2379.7],[2642.93,2377.81],[2641.57,2369.47],[2629.44,2371.36]],[[2501.15,1945.98],[2515.4,1942.2],[2513.05,1933.75],[2498.88,1937.65],[2501.15,1945.98]],[[2500.16,1783.99],[2497.36,1770.99],[2487.88,1772.99],[2490.69,1786.11],[2500.16,1783.99]],[[2480.45,4159.91],[2498.88,4147.01],[2492.89,4138.56],[2474.54,4151.46],[2480.45,4159.91]],[[2391.89,2288.75],[2400.69,2281.3],[2393.56,2272.96],[2383.86,2281.08],[2380.82,2277.52],[2376.35,2281.3],[2382.8,2288.97],[2388.18,2284.42],[2391.89,2288.75]],[[2378.93,2588.83],[2387.72,2597.72],[2397.28,2588.16],[2388.48,2579.26],[2378.93,2588.83]],[[2224.48,1812.35],[2230.7,1818.24],[2236.61,1812.12],[2230.4,1806.12],[2224.48,1812.35]],[[2037.81,826.18],[2041.38,833.41],[2046.61,830.85],[2047.67,832.96],[2052.22,830.74],[2047.67,821.4],[2037.81,826.18]],[[2005.29,1794.89],[2013.25,1802.89],[2019.09,1797.11],[2011.2,1789.11],[2005.29,1794.89]],[[1980.19,1822.68],[1987.85,1829.91],[1993.91,1823.46],[1986.26,1816.35],[1980.19,1822.68]],[[1965.71,672.42],[1959.72,657.96],[1945.77,663.74],[1948.65,670.75],[1955.93,667.75],[1959.04,675.08],[1965.71,672.42]],[[1893.23,2143.77],[1897.62,2139.44],[1891.33,2132.99],[1886.93,2137.21],[1893.23,2143.77]],[[1886.86,5182.43],[1892.32,5171.09],[1885.04,5167.65],[1879.58,5178.99],[1886.86,5182.43]],[[3760.37,2521.78],[3751.12,2511.78],[3743.84,2518.45],[3753.09,2528.46],[3760.37,2521.78]],[[3721.47,3824.15],[3713.44,3814.81],[3699.18,3827.15],[3707.22,3836.49],[3721.47,3824.15]],[[3483.63,2291.42],[3490.45,2286.08],[3482.41,2275.85],[3475.59,2281.19],[3483.63,2291.42]],[[3412.43,2070.73],[3423.8,2060.61],[3417.06,2053.05],[3405.61,2063.06],[3412.43,2070.73]],[[3242.44,3649.82],[3253.82,3638.25],[3246.92,3631.47],[3241.38,3637.14],[3243.2,3638.92],[3237.36,3644.93],[3242.44,3649.82]],[[2915.2,2318.1],[2909.9,2310.77],[2905.04,2314.21],[2906.86,2316.77],[2901.48,2320.66],[2904.97,2325.44],[2915.2,2318.1]],[[2829.53,3330.4],[2834.68,3335.51],[2839.0,3331.18],[2833.85,3326.06],[2829.53,3330.4]],[[2705.26,2607.62],[2724.44,2602.39],[2721.71,2592.16],[2702.45,2597.39],[2705.26,2607.62]],[[2698.05,3171.74],[2706.7,3180.3],[2713.45,3173.63],[2704.8,3165.07],[2698.05,3171.74]],[[2659.84,2466.86],[2663.48,2472.42],[2678.95,2462.41],[2675.31,2456.86],[2659.84,2466.86]],[[2415.17,2567.81],[2424.12,2576.82],[2430.87,2570.04],[2421.92,2561.14],[2415.17,2567.81]],[[2355.2,1532.39],[2359.82,1548.29],[2380.07,1542.4],[2374.53,1523.28],[2365.89,1525.83],[2366.87,1528.95],[2355.2,1532.39]],[[2220.01,1321.82],[2232.6,1317.82],[2229.94,1309.48],[2217.36,1313.59],[2220.01,1321.82]],[[2207.88,2012.14],[2210.23,2020.14],[2226.53,2015.47],[2224.26,2007.35],[2207.88,2012.14]],[[2174.82,1230.65],[2171.11,1218.64],[2161.02,1221.76],[2164.81,1233.76],[2174.82,1230.65]],[[2162.77,2100.41],[2142.22,2096.85],[2140.55,2106.42],[2161.1,2109.97],[2162.77,2100.41]],[[2052.6,2115.2],[2037.51,2100.41],[2030.61,2107.42],[2045.7,2122.2],[2052.6,2115.2]],[[1443.23,39.14],[1452.18,49.81],[1456.96,45.81],[1447.93,35.13],[1443.23,39.14]],[[4276.78,4292.44],[4293.91,4309.0],[4303.54,4299.11],[4291.72,4287.66],[4289.21,4290.21],[4283.91,4285.1],[4276.78,4292.44]],[[3793.73,2576.04],[3801.16,2568.7],[3794.79,2562.37],[3787.44,2569.81],[3793.73,2576.04]],[[3721.93,2597.39],[3729.81,2605.28],[3736.49,2598.72],[3728.52,2590.72],[3721.93,2597.39]],[[3564.83,2224.27],[3572.18,2217.71],[3563.69,2208.26],[3556.34,2214.82],[3564.83,2224.27]],[[3344.5,3274.36],[3349.73,3270.14],[3333.35,3249.68],[3328.12,3253.91],[3344.5,3274.36]],[[3253.21,3208.77],[3259.65,3202.54],[3254.12,3196.76],[3247.6,3203.1],[3253.21,3208.77]],[[3137.28,3326.95],[3134.78,3324.06],[3146.98,3313.5],[3141.0,3306.6],[3131.21,3315.17],[3132.43,3316.61],[3129.62,3318.95],[3131.52,3321.17],[3121.51,3329.84],[3126.89,3335.96],[3137.28,3326.95]],[[2990.87,2728.02],[2994.28,2735.7],[3000.05,2733.14],[3005.05,2744.48],[3012.56,2741.25],[3004.22,2722.13],[2990.87,2728.02]],[[2985.41,3919.98],[2994.97,3910.53],[2988.98,3904.53],[2979.42,3914.09],[2985.41,3919.98]],[[2912.78,2323.44],[2915.13,2328.0],[2923.01,2323.77],[2920.66,2319.33],[2912.78,2323.44]],[[2875.7,3252.35],[2865.92,3262.02],[2871.68,3267.69],[2881.39,3258.02],[2875.7,3252.35]],[[2748.7,2200.7],[2746.66,2196.69],[2740.67,2199.7],[2742.71,2203.7],[2748.7,2200.7]],[[2734.37,4161.69],[2741.2,4168.47],[2749.84,4159.8],[2747.41,4157.46],[2749.01,4155.8],[2744.61,4151.46],[2734.37,4161.69]],[[2725.05,2269.96],[2727.93,2274.74],[2731.11,2272.85],[2728.23,2268.07],[2725.05,2269.96]],[[2587.74,4054.73],[2610.18,4053.96],[2609.88,4044.73],[2587.43,4045.4],[2587.74,4054.73]],[[2534.74,2647.42],[2551.34,2706.01],[2584.63,2696.67],[2587.13,2682.11],[2584.25,2671.99],[2589.33,2670.54],[2595.77,2693.22],[2601.31,2694.22],[2602.75,2699.23],[2630.8,2691.33],[2645.28,2742.37],[2663.33,2737.36],[2650.44,2691.67],[2658.17,2689.56],[2661.21,2700.45],[2675.38,2696.45],[2657.95,2634.85],[2633.08,2641.86],[2625.95,2616.84],[2631.79,2615.18],[2636.34,2588.6],[2616.32,2594.27],[2617.46,2598.39],[2606.92,2601.28],[2608.51,2606.95],[2601.91,2608.84],[2605.78,2622.29],[2606.16,2622.18],[2613.52,2648.09],[2591.07,2654.42],[2585.08,2633.19],[2534.74,2647.42]],[[2522.46,1783.55],[2516.31,1764.65],[2511.23,1766.21],[2517.45,1785.22],[2522.46,1783.55]],[[2494.63,2414.83],[2508.73,2400.82],[2502.14,2394.15],[2488.03,2408.27],[2494.63,2414.83]],[[2400.61,2145.55],[2391.59,2137.77],[2386.43,2143.66],[2395.46,2151.44],[2400.61,2145.55]],[[2398.79,1977.11],[2401.3,1967.33],[2352.54,1954.99],[2350.04,1964.77],[2398.79,1977.11]],[[2358.99,2975.62],[2357.02,2972.95],[2363.61,2968.06],[2356.56,2958.5],[2351.41,2962.28],[2354.97,2967.17],[2341.17,2977.29],[2346.55,2984.63],[2358.99,2975.62]],[[2338.36,1962.44],[2331.39,1956.32],[2300.45,1991.34],[2307.43,1997.46],[2338.36,1962.44]],[[2261.26,1811.12],[2265.88,1806.67],[2268.61,1809.45],[2274.07,1804.12],[2264.82,1794.67],[2254.74,1804.45],[2261.26,1811.12]],[[2212.96,1153.38],[2217.13,1164.83],[2214.85,1165.72],[2217.81,1173.73],[2233.43,1168.06],[2230.62,1160.5],[2222.74,1163.39],[2218.42,1151.38],[2212.96,1153.38]],[[2149.95,1032.64],[2169.29,1078.45],[2185.21,1071.89],[2175.12,1047.87],[2171.79,1049.21],[2162.61,1027.3],[2149.95,1032.64]],[[2060.41,2035.59],[2052.83,2028.15],[2058.82,2022.14],[2048.43,2011.91],[2042.36,2018.03],[2049.19,2024.7],[2042.36,2031.59],[2053.51,2042.49],[2060.41,2035.59]],[[1906.42,1279.68],[1910.36,1288.47],[1921.73,1283.46],[1917.79,1274.57],[1906.42,1279.68]],[[1781.77,1928.42],[1773.96,1925.64],[1769.49,1937.98],[1777.3,1940.87],[1781.77,1928.42]],[[1738.1,1973.56],[1731.65,1968.89],[1722.86,1981.12],[1729.38,1985.79],[1738.1,1973.56]],[[1456.88,39.47],[1460.82,46.25],[1466.74,42.8],[1462.8,36.02],[1456.88,39.47]],[[1451.35,62.04],[1445.51,53.7],[1441.41,56.48],[1447.25,64.82],[1451.35,62.04]],[[1020.76,2728.25],[1023.34,2724.58],[1016.9,2719.91],[1014.24,2723.58],[1020.76,2728.25]],[[4655.42,3444.36],[4640.56,3429.24],[4634.04,3435.57],[4638.9,3440.58],[4636.7,3442.69],[4646.63,3452.92],[4655.42,3444.36]],[[3878.34,4067.85],[3884.87,4074.08],[3899.5,4059.18],[3892.98,4052.84],[3878.34,4067.85]],[[3792.9,2613.62],[3802.68,2623.29],[3807.76,2618.29],[3797.98,2608.51],[3792.9,2613.62]],[[3083.45,3032.21],[3070.71,3018.65],[3055.93,3032.43],[3054.33,3030.66],[3042.81,3041.44],[3049.78,3048.78],[3044.48,3053.78],[3053.65,3063.56],[3072.61,3045.89],[3070.86,3043.89],[3083.45,3032.21]],[[3081.86,3389.66],[3088.22,3394.99],[3092.55,3389.99],[3096.41,3393.21],[3101.8,3386.88],[3097.1,3382.87],[3102.33,3376.65],[3096.79,3372.09],[3081.86,3389.66]],[[2938.1,2454.52],[2934.16,2440.96],[2922.63,2444.29],[2926.58,2457.75],[2938.1,2454.52]],[[2913.38,3389.32],[2906.41,3382.43],[2888.36,3400.55],[2895.34,3407.44],[2913.38,3389.32]],[[2862.74,2977.29],[2854.93,2974.18],[2849.39,2988.07],[2857.2,2991.19],[2862.74,2977.29]],[[2844.61,3434.57],[2858.34,3449.8],[2861.83,3446.69],[2848.1,3431.46],[2844.61,3434.57]],[[2834.83,3057.45],[2829.3,3051.78],[2822.55,3058.12],[2828.01,3063.9],[2834.83,3057.45]],[[2728.38,2324.33],[2720.35,2303.54],[2711.78,2306.76],[2715.87,2317.32],[2713.22,2318.44],[2717.16,2328.67],[2728.38,2324.33]],[[2650.89,2859.22],[2646.88,2847.54],[2624.59,2855.21],[2627.69,2864.11],[2631.33,2862.89],[2632.24,2865.55],[2650.89,2859.22]],[[2648.32,1619.34],[2662.72,1638.24],[2671.52,1631.57],[2666.59,1625.12],[2672.58,1620.67],[2663.1,1608.11],[2648.32,1619.34]],[[2531.93,2299.65],[2528.67,2291.09],[2520.94,2294.09],[2524.28,2302.65],[2531.93,2299.65]],[[2490.84,2245.06],[2480.68,2233.94],[2475.22,2238.83],[2485.38,2249.95],[2490.84,2245.06]],[[2232.37,1348.06],[2225.17,1350.17],[2227.67,1358.73],[2239.19,1355.28],[2236.69,1346.83],[2244.27,1344.61],[2239.87,1329.71],[2227.97,1333.16],[2232.37,1348.06]],[[2192.79,1124.36],[2197.79,1136.15],[2196.05,1136.93],[2197.57,1140.6],[2203.25,1138.15],[2199.31,1128.7],[2202.57,1127.37],[2199.99,1121.36],[2192.79,1124.36]],[[1993.38,2106.86],[2004.91,2093.07],[1999.45,2088.52],[1987.92,2102.3],[1993.38,2106.86]],[[1973.52,1732.41],[1963.59,1741.75],[1970.03,1748.53],[1985.12,1734.3],[1973.59,1722.18],[1968.44,1727.07],[1973.52,1732.41]],[[1879.43,1231.32],[1884.66,1242.55],[1889.36,1240.44],[1884.13,1229.21],[1879.43,1231.32]],[[1761.45,2176.9],[1779.65,2161.9],[1773.2,2154.22],[1755.08,2169.23],[1761.45,2176.9]],[[1672.97,2368.36],[1675.77,2362.24],[1655.76,2353.12],[1652.95,2359.24],[1672.97,2368.36]],[[4726.16,3557.65],[4731.17,3553.65],[4729.2,3551.09],[4724.12,3555.09],[4726.16,3557.65]],[[3802.37,2468.97],[3811.85,2460.41],[3799.19,2446.63],[3789.71,2455.19],[3802.37,2468.97]],[[3759.99,3996.59],[3766.89,4003.26],[3782.96,3986.91],[3776.06,3980.13],[3759.99,3996.59]],[[3470.58,2089.29],[3481.96,2100.63],[3489.84,2092.74],[3478.47,2081.4],[3470.58,2089.29]],[[3298.55,3207.65],[3291.12,3200.32],[3282.63,3208.77],[3290.06,3216.1],[3298.55,3207.65]],[[3199.98,3261.91],[3192.02,3254.24],[3187.09,3251.79],[3183.68,3255.35],[3177.09,3268.69],[3173.52,3272.36],[3166.62,3265.8],[3161.31,3263.24],[3150.85,3274.03],[3150.02,3275.81],[3167.08,3292.15],[3169.73,3293.49],[3199.6,3262.69],[3199.98,3261.91]],[[3049.33,3186.97],[3063.81,3201.87],[3076.24,3189.87],[3084.59,3198.54],[3112.41,3171.74],[3089.51,3148.17],[3049.33,3186.97]],[[2973.58,2444.85],[2965.02,2429.51],[2960.16,2432.17],[2968.66,2447.52],[2973.58,2444.85]],[[2948.49,3066.79],[2963.05,3080.24],[2969.11,3073.68],[2961.68,3066.79],[2978.06,3049.11],[2981.62,3052.34],[2995.88,3036.99],[2985.26,3027.21],[2948.49,3066.79]],[[2849.32,3388.43],[2839.91,3379.09],[2834.91,3383.99],[2844.31,3393.32],[2849.32,3388.43]],[[2815.27,2780.17],[2816.64,2784.28],[2825.2,2781.39],[2821.19,2769.49],[2785.63,2781.61],[2788.28,2789.28],[2815.27,2780.17]],[[2814.29,3343.63],[2820.2,3337.73],[2813.15,3330.73],[2807.24,3336.73],[2814.29,3343.63]],[[2790.18,2215.04],[2788.58,2212.15],[2780.7,2216.37],[2787.37,2228.6],[2795.1,2224.49],[2793.13,2220.82],[2796.7,2218.93],[2793.66,2213.26],[2790.18,2215.04]],[[2784.79,3355.63],[2796.7,3343.07],[2790.02,3336.85],[2778.12,3349.41],[2784.79,3355.63]],[[2735.36,2109.97],[2739.15,2118.65],[2751.81,2113.09],[2748.02,2104.42],[2735.36,2109.97]],[[2716.86,4313.9],[2722.92,4320.23],[2738.01,4306.0],[2731.95,4299.55],[2716.86,4313.9]],[[2673.26,2967.17],[2680.84,2975.07],[2687.74,2968.39],[2680.16,2960.5],[2673.26,2967.17]],[[2560.59,2842.43],[2557.64,2833.42],[2541.79,2838.54],[2543.08,2842.43],[2539.29,2843.65],[2542.32,2852.77],[2552.03,2849.65],[2550.74,2845.65],[2560.59,2842.43]],[[2457.55,1962.99],[2460.74,1972.67],[2472.11,1969.0],[2468.93,1959.21],[2457.55,1962.99]],[[2427.76,1707.5],[2417.52,1710.84],[2420.63,1720.18],[2431.17,1716.73],[2429.73,1712.28],[2435.64,1710.39],[2432.84,1701.94],[2426.62,1704.06],[2427.76,1707.5]],[[2383.33,3019.87],[2379.23,3014.2],[2384.31,3010.64],[2379.76,3004.42],[2361.03,3017.76],[2367.56,3026.88],[2373.62,3022.54],[2375.67,3025.32],[2383.33,3019.87]],[[2353.23,1791.22],[2361.57,1788.55],[2357.93,1777.32],[2349.59,1779.88],[2353.23,1791.22]],[[2328.43,2193.69],[2337.23,2202.36],[2341.4,2198.14],[2332.6,2189.47],[2328.43,2193.69]],[[2248.21,2459.86],[2255.8,2451.41],[2238.05,2435.84],[2232.52,2442.18],[2237.98,2446.96],[2236.08,2449.18],[2248.21,2459.86]],[[2133.2,1546.96],[2138.43,1553.07],[2142.6,1549.52],[2137.29,1543.4],[2133.2,1546.96]],[[2127.81,1879.83],[2120.99,1888.73],[2126.22,1892.73],[2137.14,1878.61],[2129.94,1873.05],[2125.92,1878.27],[2127.81,1879.83]],[[2106.58,2350.23],[2099.99,2343.56],[2081.26,2362.24],[2087.86,2368.8],[2106.58,2350.23]],[[1946.83,752.13],[1948.8,756.47],[1960.86,750.91],[1957.67,744.13],[1949.48,747.91],[1950.62,750.35],[1946.83,752.13]],[[1943.11,1857.6],[1949.18,1851.81],[1951.0,1853.7],[1953.35,1851.48],[1959.87,1858.37],[1967.15,1851.48],[1958.2,1842.03],[1959.42,1840.92],[1952.21,1833.25],[1935.23,1849.26],[1943.11,1857.6]],[[3920.35,4068.08],[3927.32,4062.07],[3915.95,4048.95],[3908.98,4054.96],[3920.35,4068.08]],[[3596.45,2196.25],[3589.09,2188.58],[3581.36,2195.92],[3588.71,2203.59],[3596.45,2196.25]],[[3459.67,2122.32],[3465.96,2115.64],[3452.16,2102.75],[3445.87,2109.53],[3459.67,2122.32]],[[3183.23,3368.2],[3164.88,3385.88],[3173.45,3394.66],[3171.17,3396.77],[3172.92,3398.55],[3193.69,3378.54],[3200.74,3385.76],[3206.66,3380.09],[3185.73,3358.53],[3179.59,3364.42],[3183.23,3368.2]],[[3116.73,3551.87],[3151.91,3552.53],[3152.06,3545.2],[3143.95,3545.09],[3143.88,3547.31],[3116.88,3546.75],[3116.73,3551.87]],[[2875.55,3158.4],[2884.34,3148.51],[2877.67,3142.5],[2868.8,3152.4],[2875.55,3158.4]],[[2812.39,3267.25],[2817.02,3262.58],[2811.56,3257.13],[2800.26,3268.36],[2809.59,3277.7],[2816.26,3271.03],[2812.39,3267.25]],[[2803.44,3152.29],[2810.65,3145.06],[2802.08,3136.5],[2794.88,3143.73],[2803.44,3152.29]],[[2752.8,2671.88],[2751.89,2668.65],[2761.59,2665.99],[2759.39,2658.09],[2744.23,2662.21],[2744.91,2664.54],[2730.05,2668.54],[2732.48,2677.44],[2752.8,2671.88]],[[2752.11,2722.24],[2763.49,2719.13],[2764.4,2722.46],[2769.1,2721.13],[2763.87,2702.34],[2747.79,2706.79],[2752.11,2722.24]],[[2701.47,3307.49],[2710.56,3298.38],[2704.04,3291.82],[2694.95,3300.93],[2701.47,3307.49]],[[2671.75,2369.02],[2668.94,2356.35],[2663.33,2357.57],[2666.13,2370.25],[2671.75,2369.02]],[[2613.97,2814.86],[2617.31,2823.19],[2626.78,2819.41],[2623.37,2811.08],[2613.97,2814.86]],[[2606.31,3340.4],[2597.21,3330.29],[2589.63,3337.18],[2598.81,3347.19],[2606.31,3340.4]],[[2478.18,2860.77],[2482.73,2869.44],[2478.1,2871.89],[2482.12,2879.56],[2493.64,2873.56],[2488.34,2863.44],[2493.11,2860.88],[2489.85,2854.66],[2478.18,2860.77]],[[2472.41,1672.04],[2480.0,1670.03],[2477.72,1661.59],[2470.14,1663.59],[2472.41,1672.04]],[[2335.56,2540.35],[2343.52,2548.25],[2348.83,2543.02],[2340.87,2535.13],[2335.56,2540.35]],[[2253.6,1281.68],[2255.11,1291.8],[2265.65,1290.24],[2264.14,1280.13],[2253.6,1281.68]],[[2188.09,1101.57],[2194.76,1099.57],[2189.61,1083.12],[2182.93,1085.12],[2188.09,1101.57]],[[2073.07,2007.13],[2066.25,2000.35],[2060.41,2006.13],[2067.23,2012.91],[2073.07,2007.13]],[[2056.39,1848.26],[2049.79,1838.36],[2038.8,1845.7],[2045.4,1855.59],[2056.39,1848.26]],[[2014.84,1222.87],[2018.33,1232.32],[2037.81,1225.09],[2034.25,1215.64],[2014.84,1222.87]],[[2012.26,1045.98],[2005.29,1049.09],[2009.23,1057.88],[2024.39,1051.21],[2019.39,1040.09],[2011.28,1043.65],[2012.26,1045.98]],[[1883.29,2073.28],[1873.13,2062.61],[1865.02,2070.28],[1879.43,2085.4],[1883.9,2081.18],[1879.65,2076.73],[1883.29,2073.28]],[[1689.65,2244.28],[1693.59,2248.62],[1710.65,2232.94],[1706.71,2228.6],[1689.65,2244.28]],[[117.37,1226.98],[122.07,1229.09],[125.18,1222.31],[120.48,1220.09],[117.37,1226.98]],[[2686.83,2800.85],[2695.78,2797.84],[2694.19,2793.29],[2702.91,2790.4],[2700.41,2782.84],[2682.74,2788.73],[2686.83,2800.85]],[[2667.04,2878.89],[2674.93,2876.56],[2671.37,2864.33],[2663.48,2866.67],[2667.04,2878.89]],[[2593.88,2828.53],[2602.82,2826.53],[2601.08,2818.86],[2592.13,2820.86],[2592.97,2824.31],[2582.43,2826.64],[2584.4,2835.53],[2594.94,2833.2],[2593.88,2828.53]],[[2578.64,2386.03],[2584.93,2405.27],[2596.91,2401.38],[2593.8,2391.93],[2596.38,2391.04],[2593.2,2381.25],[2578.64,2386.03]],[[2562.34,2313.32],[2560.06,2313.88],[2562.41,2323.22],[2574.39,2320.22],[2571.21,2307.87],[2561.58,2310.32],[2562.34,2313.32]],[[2459.3,1917.74],[2457.4,1910.18],[2432.91,1916.3],[2435.57,1926.75],[2452.17,1922.64],[2451.49,1919.75],[2459.3,1917.74]],[[2402.81,2117.65],[2396.59,2111.75],[2382.19,2126.98],[2391.21,2135.43],[2396.52,2129.99],[2393.64,2127.21],[2402.81,2117.65]],[[2218.64,1971.78],[2230.47,1983.34],[2236.77,1976.89],[2224.94,1965.33],[2218.64,1971.78]],[[2208.03,1815.46],[2196.05,1802.12],[2191.05,1806.67],[2202.95,1820.02],[2208.03,1815.46]],[[2101.43,1676.59],[2107.72,1682.93],[2119.09,1671.48],[2112.8,1665.25],[2101.43,1676.59]],[[2082.62,951.14],[2077.09,953.48],[2078.68,957.15],[2074.36,959.04],[2076.33,963.71],[2062.53,969.6],[2065.94,977.72],[2089.68,967.6],[2082.62,951.14]],[[2074.74,1952.32],[2061.7,1941.09],[2054.72,1949.1],[2067.84,1960.33],[2074.74,1952.32]],[[2030.31,1900.62],[2037.36,1907.96],[2048.35,1897.51],[2041.3,1890.17],[2030.31,1900.62]],[[1950.62,1082.89],[1948.27,1084.01],[1953.73,1095.9],[1960.78,1092.68],[1959.04,1088.9],[1963.89,1086.67],[1954.87,1066.88],[1945.31,1071.22],[1950.62,1082.89]],[[1757.51,1941.43],[1766.61,1945.09],[1769.41,1938.09],[1760.24,1934.42],[1757.51,1941.43]],[[1559.39,49.36],[1548.02,54.59],[1555.9,71.49],[1567.28,66.15],[1559.39,49.36]],[[605.95,3299.38],[599.28,3290.48],[582.15,3303.38],[581.31,3302.16],[571.53,3309.5],[579.11,3319.5],[605.95,3299.38]],[[554.02,3644.59],[554.62,3634.81],[539.38,3633.81],[538.78,3643.59],[554.02,3644.59]],[[261.88,4071.19],[265.9,4067.19],[260.06,4061.29],[250.81,4070.52],[260.97,4080.75],[266.2,4075.53],[261.88,4071.19]],[[4793.87,3501.17],[4803.05,3510.29],[4809.79,3503.5],[4800.69,3494.39],[4793.87,3501.17]],[[3772.8,2595.61],[3780.92,2588.72],[3764.54,2569.59],[3756.43,2576.49],[3772.8,2595.61]],[[3434.34,3352.08],[3422.89,3341.18],[3417.59,3346.74],[3429.11,3357.64],[3434.34,3352.08]],[[3306.13,3655.6],[3309.39,3658.71],[3304.08,3664.16],[3306.97,3666.94],[3315.0,3658.6],[3308.86,3652.71],[3306.13,3655.6]],[[3208.78,3219.66],[3214.09,3214.21],[3216.44,3216.55],[3210.67,3222.44],[3225.61,3237.12],[3249.8,3212.43],[3242.21,3205.1],[3239.11,3208.32],[3217.35,3186.97],[3208.85,3195.54],[3204.38,3191.2],[3192.33,3203.54],[3208.78,3219.66]],[[2805.79,2305.43],[2812.47,2311.77],[2818.91,2304.98],[2812.32,2298.76],[2805.79,2305.43]],[[2773.8,3100.25],[2782.52,3110.15],[2787.75,3105.48],[2779.03,3095.7],[2773.8,3100.25]],[[2773.19,2277.74],[2782.97,2291.75],[2790.56,2286.64],[2780.77,2272.52],[2773.19,2277.74]],[[2701.16,4324.57],[2705.26,4329.13],[2709.88,4325.01],[2705.79,4320.45],[2701.16,4324.57]],[[2646.04,2517.78],[2643.46,2511.78],[2634.14,2515.67],[2635.5,2518.89],[2631.56,2520.56],[2634.06,2526.45],[2639.07,2524.34],[2637.78,2521.23],[2646.04,2517.78]],[[2609.95,3353.41],[2603.66,3347.41],[2598.12,3353.08],[2604.49,3359.08],[2609.95,3353.41]],[[2523.52,1962.55],[2518.82,1963.77],[2517.53,1959.1],[2505.93,1962.1],[2509.11,1974.22],[2525.49,1970.0],[2523.52,1962.55]],[[2506.08,1805.12],[2503.65,1798.11],[2492.05,1802.12],[2494.4,1809.12],[2506.08,1805.12]],[[2463.77,2216.26],[2471.05,2212.93],[2467.03,2204.03],[2459.68,2207.37],[2463.77,2216.26]],[[2445.27,2456.63],[2439.21,2450.63],[2433.14,2456.86],[2431.85,2455.52],[2427.76,2459.64],[2425.03,2456.97],[2419.57,2462.64],[2425.1,2467.97],[2430.87,2462.08],[2435.49,2466.53],[2445.27,2456.63]],[[2435.79,2915.81],[2442.69,2908.58],[2432.38,2898.68],[2425.48,2905.8],[2435.79,2915.81]],[[2257.69,1416.54],[2260.04,1424.1],[2272.63,1420.21],[2270.2,1412.65],[2257.69,1416.54]],[[2232.67,1474.36],[2241.47,1470.58],[2237.22,1461.13],[2228.5,1465.02],[2232.67,1474.36]],[[2203.78,2246.28],[2197.19,2239.61],[2191.5,2245.28],[2188.47,2242.28],[2183.92,2246.84],[2186.95,2249.84],[2176.26,2260.4],[2182.86,2267.07],[2203.78,2246.28]],[[1861.76,1915.96],[1869.49,1923.64],[1879.2,1913.85],[1871.47,1906.18],[1861.76,1915.96]],[[1698.82,218.58],[1689.72,207.02],[1683.66,211.69],[1692.76,223.36],[1698.82,218.58]],[[1425.26,54.7],[1435.05,66.26],[1439.06,62.93],[1429.28,51.37],[1425.26,54.7]],[[936.98,4074.97],[946.61,4079.08],[945.02,4082.86],[953.74,4086.53],[956.85,4079.08],[947.3,4075.08],[950.71,4067.19],[941.91,4063.41],[936.98,4074.97]],[[4709.18,3545.2],[4713.5,3551.09],[4717.67,3547.98],[4721.61,3553.31],[4729.88,3547.2],[4721.61,3535.97],[4709.18,3545.2]],[[3789.26,2683.33],[3796.38,2676.77],[3789.26,2669.21],[3782.13,2675.77],[3789.26,2683.33]],[[3518.28,4237.63],[3526.08,4243.07],[3536.93,4227.62],[3529.88,4222.73],[3526.16,4228.06],[3522.6,4225.51],[3520.02,4229.06],[3522.9,4231.07],[3518.28,4237.63]],[[3457.09,1947.1],[3454.81,1949.32],[3451.33,1945.65],[3442.38,1954.1],[3451.93,1964.22],[3463.23,1953.54],[3457.09,1947.1]],[[3450.8,3811.14],[3444.12,3809.47],[3441.7,3819.14],[3448.37,3820.81],[3450.8,3811.14]],[[3314.85,3460.48],[3321.9,3467.48],[3328.27,3461.03],[3321.3,3454.14],[3314.85,3460.48]],[[3297.72,3227.0],[3303.78,3233.0],[3310.83,3226.11],[3313.33,3228.56],[3316.9,3225.0],[3308.25,3216.44],[3297.72,3227.0]],[[3221.67,3352.3],[3228.34,3358.75],[3233.5,3353.41],[3226.9,3346.96],[3221.67,3352.3]],[[3218.48,3268.47],[3210.07,3260.02],[3203.77,3266.36],[3212.19,3274.7],[3218.48,3268.47]],[[3159.12,3077.68],[3150.93,3069.24],[3140.46,3079.46],[3148.65,3087.8],[3159.12,3077.68]],[[3146.61,3776.34],[3153.28,3769.67],[3146.0,3762.33],[3139.25,3769.0],[3146.61,3776.34]],[[3104.9,3314.94],[3095.81,3305.71],[3089.36,3311.94],[3098.46,3321.17],[3104.9,3314.94]],[[3048.95,3350.41],[3055.09,3344.96],[3049.86,3339.18],[3043.72,3344.52],[3048.95,3350.41]],[[2953.8,2539.46],[2957.97,2546.36],[2973.28,2537.13],[2969.19,2530.35],[2953.8,2539.46]],[[2874.72,3192.09],[2883.51,3200.65],[2890.03,3194.09],[2885.48,3189.64],[2887.91,3187.09],[2881.77,3181.08],[2885.1,3177.75],[2879.42,3172.19],[2875.85,3175.75],[2881.24,3181.08],[2877.29,3185.08],[2879.49,3187.2],[2874.72,3192.09]],[[2757.35,2127.21],[2753.25,2118.65],[2730.35,2129.43],[2734.52,2138.1],[2757.35,2127.21]],[[2739.15,2218.37],[2734.75,2208.37],[2728.46,2211.15],[2730.2,2215.15],[2720.35,2219.49],[2724.74,2229.71],[2734.15,2225.6],[2732.33,2221.38],[2739.15,2218.37]],[[2649.45,983.83],[2665.22,974.94],[2660.98,967.38],[2645.13,976.27],[2649.45,983.83]],[[2599.34,3101.59],[2604.49,3089.91],[2591.07,3084.02],[2585.92,3095.7],[2599.34,3101.59]],[[2595.7,2274.08],[2597.37,2281.64],[2603.2,2280.3],[2604.27,2285.3],[2609.35,2284.19],[2606.54,2271.63],[2595.7,2274.08]],[[2586.52,2448.63],[2589.78,2454.3],[2598.96,2449.07],[2595.7,2443.4],[2586.52,2448.63]],[[2580.38,2226.16],[2583.04,2233.83],[2589.94,2231.38],[2590.77,2233.72],[2598.35,2231.05],[2594.86,2221.15],[2580.38,2226.16]],[[2563.85,1770.21],[2558.55,1760.65],[2551.8,1764.43],[2557.11,1773.88],[2563.85,1770.21]],[[2497.51,2107.53],[2514.34,2103.41],[2511.84,2093.19],[2495.01,2097.3],[2497.51,2107.53]],[[2219.48,2216.93],[2226.3,2224.04],[2241.62,2209.37],[2234.79,2202.25],[2219.48,2216.93]],[[2168.22,1832.58],[2159.58,1840.58],[2168.15,1849.7],[2170.73,1847.37],[2174.29,1851.26],[2180.36,1845.7],[2168.22,1832.58]],[[2119.62,1192.63],[2125.61,1190.18],[2124.25,1186.74],[2127.74,1185.29],[2126.6,1182.4],[2133.27,1179.73],[2129.78,1170.95],[2117.8,1175.73],[2120.23,1181.84],[2116.06,1183.51],[2119.62,1192.63]],[[1882.53,1836.58],[1891.71,1827.02],[1884.89,1820.46],[1875.71,1830.13],[1882.53,1836.58]],[[1864.49,1251.66],[1861.15,1243.99],[1855.32,1246.55],[1858.73,1254.22],[1864.49,1251.66]],[[1621.87,2218.71],[1616.48,2213.59],[1612.01,2218.26],[1617.47,2223.38],[1621.87,2218.71]],[[1104.17,2960.5],[1104.17,2957.83],[1090.14,2957.83],[1090.14,2960.5],[1104.17,2960.5]],[[3749.0,2725.58],[3742.7,2716.46],[3724.51,2728.91],[3730.8,2738.03],[3749.0,2725.58]],[[3745.05,3629.03],[3736.56,3619.13],[3719.43,3633.7],[3707.98,3620.35],[3698.73,3628.36],[3710.86,3642.48],[3697.13,3654.15],[3706.08,3664.6],[3720.03,3652.6],[3731.1,3665.49],[3741.26,3656.82],[3729.13,3642.59],[3745.05,3629.03]],[[3282.63,3597.45],[3282.63,3603.57],[3289.37,3603.57],[3289.37,3597.45],[3282.63,3597.45]],[[3258.21,3476.38],[3263.52,3470.59],[3252.0,3460.26],[3251.01,3461.26],[3246.69,3457.48],[3245.1,3459.25],[3249.72,3463.37],[3247.07,3466.37],[3258.21,3476.38]],[[3049.33,3019.43],[3045.92,3015.65],[3056.46,3005.86],[3050.24,2999.19],[3020.59,3026.76],[3030.22,3037.1],[3049.33,3019.43]],[[2945.68,2515.89],[2941.13,2507.0],[2930.9,2512.22],[2935.45,2521.12],[2945.68,2515.89]],[[2920.89,3013.65],[2929.23,3022.21],[2940.83,3010.75],[2932.49,3002.3],[2920.89,3013.65]],[[2834.76,3453.47],[2839.46,3457.92],[2844.69,3452.36],[2839.99,3447.91],[2834.76,3453.47]],[[2439.13,2902.13],[2445.42,2909.47],[2455.28,2901.02],[2448.99,2893.68],[2439.13,2902.13]],[[2395.38,2931.04],[2400.08,2937.38],[2408.19,2931.26],[2411.91,2936.26],[2423.28,2927.7],[2416.31,2918.36],[2406.15,2925.92],[2404.71,2924.03],[2395.38,2931.04]],[[2214.47,2050.16],[2222.74,2048.05],[2217.43,2027.7],[2209.17,2029.81],[2214.47,2050.16]],[[2021.97,2146.22],[2006.73,2130.99],[2000.13,2137.66],[2015.37,2152.78],[2021.97,2146.22]],[[2000.66,1705.28],[2007.26,1711.39],[2018.4,1699.5],[2011.88,1693.38],[2000.66,1705.28]],[[1920.98,1872.05],[1918.7,1869.71],[1923.63,1865.04],[1917.79,1859.04],[1909.6,1867.05],[1917.64,1875.27],[1920.98,1872.05]],[[1767.14,2126.54],[1778.43,2137.77],[1785.41,2130.88],[1774.11,2119.65],[1767.14,2126.54]],[[1713.0,1970.78],[1721.19,1979.0],[1727.79,1972.33],[1719.6,1964.22],[1713.0,1970.78]],[[537.72,3699.18],[538.25,3701.29],[552.2,3697.74],[550.45,3691.06],[537.87,3694.29],[539.0,3698.85],[537.72,3699.18]],[[253.69,4163.8],[260.21,4149.79],[247.4,4143.79],[240.8,4157.8],[253.69,4163.8]],[[3746.04,2708.46],[3756.58,2721.35],[3763.55,2715.68],[3761.2,2712.9],[3766.13,2708.9],[3757.87,2698.78],[3746.04,2708.46]],[[3710.1,3604.68],[3713.89,3605.57],[3714.65,3602.01],[3710.93,3601.23],[3710.1,3604.68]],[[3648.76,4212.05],[3654.45,4206.38],[3645.8,4197.82],[3640.12,4203.6],[3648.76,4212.05]],[[3545.27,3555.76],[3555.58,3545.53],[3561.87,3551.87],[3567.03,3546.64],[3559.6,3539.3],[3553.0,3545.86],[3547.24,3540.08],[3538.37,3548.87],[3545.27,3555.76]],[[2789.49,3086.36],[2783.96,3081.91],[2781.15,3085.36],[2786.69,3089.8],[2789.49,3086.36]],[[2747.49,3377.09],[2757.04,3386.65],[2763.94,3379.76],[2754.39,3370.2],[2747.49,3377.09]],[[2715.11,2925.59],[2711.47,2919.48],[2707.53,2921.7],[2711.17,2927.93],[2715.11,2925.59]],[[2681.15,2101.52],[2688.5,2114.64],[2696.54,2110.2],[2689.26,2097.08],[2681.15,2101.52]],[[2544.52,3197.43],[2555.44,3186.75],[2547.7,3178.97],[2536.86,3189.64],[2544.52,3197.43]],[[2447.85,638.73],[2442.09,631.61],[2434.2,638.06],[2439.96,645.07],[2447.85,638.73]],[[2323.96,2087.07],[2325.85,2076.95],[2295.68,2071.28],[2293.78,2081.51],[2323.96,2087.07]],[[2205.07,1143.38],[2207.04,1148.27],[2214.85,1145.27],[2212.88,1140.26],[2205.07,1143.38]],[[2181.95,1984.23],[2188.54,1977.45],[2173.84,1963.11],[2167.24,1969.78],[2181.95,1984.23]],[[2122.58,2110.42],[2134.56,2098.52],[2127.96,2091.85],[2115.91,2103.86],[2122.58,2110.42]],[[2033.8,2050.72],[2026.21,2043.82],[2021.89,2048.38],[2029.47,2055.38],[2033.8,2050.72]],[[1881.78,1894.73],[1887.99,1900.96],[1897.4,1891.51],[1891.25,1885.28],[1881.78,1894.73]],[[1841.59,1951.99],[1832.34,1955.21],[1831.28,1952.1],[1819.3,1956.32],[1822.26,1964.66],[1836.36,1959.66],[1839.32,1968.0],[1846.37,1965.55],[1841.59,1951.99]],[[1655.45,291.18],[1665.92,285.73],[1663.72,281.62],[1653.33,287.07],[1655.45,291.18]],[[1583.5,114.85],[1573.26,120.63],[1580.09,132.53],[1590.25,126.63],[1583.5,114.85]],[[1519.51,37.8],[1515.79,31.35],[1509.96,34.69],[1513.75,41.14],[1519.51,37.8]],[[1296.22,75.49],[1303.04,71.04],[1295.31,59.48],[1288.56,63.93],[1296.22,75.49]],[[608.0,3935.1],[615.13,3927.66],[609.14,3921.87],[602.01,3929.43],[608.0,3935.1]],[[3689.25,4011.49],[3683.41,4005.59],[3673.63,4015.38],[3679.54,4021.27],[3689.25,4011.49]],[[3646.87,3728.2],[3663.93,3752.99],[3671.96,3747.43],[3654.9,3722.75],[3646.87,3728.2]],[[3390.97,2025.25],[3383.54,2017.92],[3375.51,2025.92],[3382.94,2033.26],[3390.97,2025.25]],[[3357.46,3043.89],[3365.88,3040.44],[3363.15,3033.66],[3354.66,3037.1],[3357.46,3043.89]],[[3179.13,3815.7],[3186.79,3823.26],[3191.26,3818.81],[3183.61,3811.25],[3179.13,3815.7]],[[2993.98,3992.81],[3001.41,4000.26],[3016.04,3985.58],[3008.61,3978.24],[2993.98,3992.81]],[[2944.24,3224.89],[2951.98,3232.67],[2957.66,3227.0],[2949.93,3219.22],[2944.24,3224.89]],[[2929.31,3261.91],[2918.24,3250.9],[2912.85,3256.24],[2923.92,3267.36],[2929.31,3261.91]],[[2761.52,2363.8],[2766.6,2369.47],[2770.01,2366.47],[2765.0,2360.8],[2761.52,2363.8]],[[2718.0,2148.78],[2714.36,2140.33],[2704.8,2144.44],[2708.44,2152.89],[2718.0,2148.78]],[[2525.72,1927.08],[2527.31,1933.53],[2535.19,1931.64],[2533.6,1925.19],[2525.72,1927.08]],[[2458.31,1791.55],[2468.62,1791.0],[2468.17,1782.44],[2457.78,1782.99],[2458.31,1791.55]],[[2436.4,2298.42],[2442.09,2307.21],[2449.67,2302.32],[2443.98,2293.53],[2436.4,2298.42]],[[2283.93,1367.63],[2287.03,1374.63],[2295.68,1370.85],[2292.57,1363.73],[2283.93,1367.63]],[[2187.03,1868.05],[2194.76,1875.05],[2200.83,1868.49],[2193.17,1861.38],[2187.03,1868.05]],[[2134.48,2160.89],[2134.26,2160.67],[2128.8,2166.34],[2136.3,2173.68],[2158.14,2151.22],[2150.86,2144.11],[2134.48,2160.89]],[[2005.36,999.95],[2008.62,1008.74],[2015.22,1006.18],[2011.96,997.51],[2005.36,999.95]],[[1957.37,1600.1],[1960.17,1603.44],[1953.88,1608.66],[1958.58,1614.33],[1971.09,1603.99],[1963.59,1594.99],[1957.37,1600.1]],[[1735.6,282.73],[1743.48,278.39],[1741.43,274.84],[1733.55,279.17],[1735.6,282.73]],[[1675.62,274.95],[1681.08,279.95],[1689.27,271.17],[1683.81,266.16],[1675.62,274.95]],[[1455.36,1.0],[1463.71,-6.11],[1455.59,-15.68],[1447.25,-8.67],[1455.36,1.0]],[[1192.19,6.0],[1184.69,-3.11],[1172.18,7.12],[1179.61,16.23],[1192.19,6.0]],[[4079.65,4322.12],[4084.88,4328.24],[4091.32,4322.68],[4086.17,4316.67],[4079.65,4322.12]],[[4015.05,4040.84],[4002.69,4025.16],[3992.76,4033.05],[4005.12,4048.62],[4015.05,4040.84]],[[3234.1,3156.84],[3232.59,3155.18],[3236.45,3151.62],[3234.78,3149.84],[3240.4,3144.73],[3236.38,3140.17],[3229.4,3146.51],[3230.16,3147.39],[3220.99,3155.62],[3227.43,3162.85],[3234.1,3156.84]],[[2901.18,3182.75],[2910.73,3173.97],[2904.89,3167.63],[2895.34,3176.41],[2901.18,3182.75]],[[2843.25,3302.38],[2833.7,3293.26],[2829.83,3297.27],[2839.38,3306.38],[2843.25,3302.38]],[[2797.53,2839.31],[2794.8,2830.64],[2781.91,2834.65],[2784.64,2843.32],[2797.53,2839.31]],[[2688.96,2189.02],[2692.67,2198.81],[2700.1,2195.92],[2696.46,2186.13],[2688.96,2189.02]],[[2688.73,3121.6],[2697.6,3125.05],[2700.71,3117.04],[2691.91,3113.6],[2688.73,3121.6]],[[2650.14,3306.94],[2643.92,3306.94],[2643.92,3312.72],[2650.06,3312.83],[2650.14,3306.94]],[[2581.82,2472.2],[2574.24,2462.86],[2568.02,2467.86],[2575.53,2477.2],[2581.82,2472.2]],[[2384.08,2517.56],[2386.66,2520.23],[2396.14,2510.67],[2390.07,2504.66],[2381.35,2513.45],[2377.18,2509.33],[2372.56,2514.0],[2374.38,2515.78],[2371.12,2519.01],[2376.96,2524.79],[2384.08,2517.56]],[[2340.79,4736.05],[2323.88,4753.5],[2353.3,4781.96],[2370.21,4764.62],[2340.79,4736.05]],[[2293.78,1722.4],[2299.85,1728.85],[2304.02,1724.96],[2297.95,1718.51],[2293.78,1722.4]],[[2210.68,1270.79],[2207.73,1265.56],[2198.93,1270.57],[2201.89,1275.68],[2210.68,1270.79]],[[2150.63,1814.24],[2161.17,1803.12],[2145.02,1787.77],[2137.06,1796.22],[2148.44,1807.01],[2145.86,1809.68],[2150.63,1814.24]],[[2127.59,1955.43],[2133.2,1961.22],[2140.55,1954.1],[2134.94,1948.32],[2127.59,1955.43]],[[2125.84,1813.79],[2136.38,1824.35],[2142.67,1818.13],[2132.13,1807.56],[2125.84,1813.79]],[[2125.39,4749.39],[2127.74,4751.72],[2123.49,4755.95],[2129.71,4762.17],[2140.55,4751.28],[2131.98,4742.72],[2125.39,4749.39]],[[2070.42,2462.19],[2086.72,2445.4],[2077.77,2436.84],[2061.55,2453.63],[2070.42,2462.19]],[[1968.29,2046.49],[1975.11,2053.27],[1984.66,2043.71],[1977.84,2036.93],[1968.29,2046.49]],[[1750.15,1967.22],[1756.83,1951.1],[1749.17,1947.98],[1742.5,1964.11],[1750.15,1967.22]],[[1559.24,156.54],[1561.59,171.11],[1571.9,169.44],[1569.47,154.87],[1559.24,156.54]],[[1464.99,2585.6],[1455.44,2578.26],[1433.91,2605.95],[1443.39,2613.29],[1464.99,2585.6]],[[3845.59,2709.68],[3832.32,2722.91],[3839.9,2730.36],[3853.1,2717.24],[3845.59,2709.68]],[[3639.59,4140.23],[3646.71,4133.01],[3637.62,4124.22],[3629.88,4132.12],[3632.08,4134.12],[3629.81,4136.45],[3634.28,4140.79],[3637.16,4137.9],[3639.59,4140.23]],[[3612.82,3555.98],[3601.22,3544.53],[3593.34,3552.42],[3605.01,3563.87],[3612.82,3555.98]],[[3273.15,3461.7],[3279.29,3455.14],[3262.38,3439.46],[3256.24,3446.02],[3273.15,3461.7]],[[3209.99,3654.49],[3220.38,3653.37],[3218.26,3632.03],[3207.87,3633.03],[3209.99,3654.49]],[[3148.58,3399.66],[3155.17,3392.21],[3148.35,3386.21],[3141.75,3393.55],[3148.58,3399.66]],[[3135.76,2850.1],[3139.86,2860.22],[3130.0,2864.22],[3131.75,2868.56],[3143.57,2863.66],[3141.07,2857.55],[3149.41,2854.21],[3146.0,2845.87],[3135.76,2850.1]],[[3121.59,3215.33],[3105.51,3196.09],[3091.79,3207.43],[3110.14,3229.45],[3118.93,3222.22],[3116.66,3219.44],[3121.59,3215.33]],[[3007.48,3235.0],[3013.92,3228.89],[3006.64,3221.22],[3000.2,3227.33],[3007.48,3235.0]],[[2949.09,3342.18],[2956.83,3335.51],[2951.98,3329.84],[2944.17,3336.4],[2949.09,3342.18]],[[2903.98,3046.89],[2908.61,3051.11],[2917.86,3041.11],[2913.31,3036.88],[2903.98,3046.89]],[[2790.86,2333.78],[2795.71,2339.89],[2802.08,2335.0],[2797.23,2328.78],[2790.86,2333.78]],[[2758.48,2973.29],[2762.96,2970.06],[2758.56,2964.06],[2754.16,2967.17],[2758.48,2973.29]],[[2750.6,3403.44],[2745.59,3398.66],[2741.88,3402.44],[2746.88,3407.33],[2750.6,3403.44]],[[2744.38,2196.36],[2740.36,2184.58],[2730.51,2187.91],[2734.52,2199.7],[2744.38,2196.36]],[[2702.3,2410.38],[2705.79,2408.27],[2699.95,2398.37],[2696.46,2400.38],[2702.3,2410.38]],[[2676.37,3410.78],[2680.62,3406.11],[2671.37,3397.88],[2667.12,3402.55],[2676.37,3410.78]],[[2433.52,1750.08],[2438.67,1766.54],[2462.94,1758.98],[2458.92,1746.19],[2455.58,1747.3],[2452.55,1737.63],[2443.3,1740.52],[2445.2,1746.53],[2433.52,1750.08]],[[2426.09,1690.16],[2447.62,1684.71],[2445.73,1677.26],[2424.19,1682.71],[2426.09,1690.16]],[[2156.55,1903.85],[2174.14,1921.64],[2180.66,1915.19],[2163.07,1897.4],[2156.55,1903.85]],[[2152.07,2249.62],[2145.33,2242.95],[2139.56,2248.73],[2146.31,2255.4],[2152.07,2249.62]],[[2116.36,1928.53],[2108.25,1920.41],[2100.21,1928.42],[2108.33,1936.53],[2116.36,1928.53]],[[2102.26,1146.04],[2089.37,1111.47],[2071.48,1118.14],[2084.29,1152.6],[2102.26,1146.04]],[[2090.43,1611.44],[2085.96,1616.0],[2088.77,1618.78],[2084.52,1623.12],[2090.43,1628.9],[2100.82,1618.34],[2093.85,1611.44],[2101.65,1603.55],[2094.83,1596.77],[2085.35,1606.44],[2090.43,1611.44]],[[2082.4,1716.84],[2086.87,1720.96],[2092.1,1715.06],[2087.63,1711.06],[2082.4,1716.84]],[[2042.06,1751.2],[2036.6,1744.75],[2025.76,1753.98],[2031.22,1760.31],[2042.06,1751.2]],[[2009.53,5004.77],[2015.45,5011.88],[2029.78,5000.1],[2023.86,4992.98],[2009.53,5004.77]],[[1744.85,469.74],[1765.39,454.39],[1761.37,449.06],[1758.8,450.95],[1758.87,451.17],[1740.98,464.51],[1744.85,469.74]],[[1498.96,2432.95],[1516.85,2445.18],[1523.75,2435.06],[1503.66,2421.39],[1498.96,2428.28],[1501.16,2429.84],[1498.96,2432.95]],[[3728.45,4042.39],[3721.02,4034.61],[3711.62,4043.62],[3709.04,4040.95],[3703.88,4045.95],[3707.07,4049.29],[3695.69,4060.07],[3702.44,4067.08],[3728.45,4042.39]],[[3231.07,3749.21],[3222.88,3741.1],[3215.83,3747.99],[3224.09,3756.22],[3231.07,3749.21]],[[3114.91,2980.07],[3121.89,2986.85],[3127.2,2981.51],[3120.22,2974.73],[3114.91,2980.07]],[[3095.28,3273.36],[3105.59,3283.7],[3113.55,3275.81],[3103.24,3265.47],[3095.28,3273.36]],[[2984.28,2976.62],[2989.58,2970.4],[2983.14,2964.95],[2977.83,2971.17],[2984.28,2976.62]],[[2976.09,2781.95],[2974.87,2779.17],[2968.43,2782.17],[2972.6,2791.4],[2983.44,2786.5],[2980.48,2779.94],[2976.09,2781.95]],[[2925.67,3296.6],[2938.56,3309.94],[2944.77,3304.05],[2931.88,3290.59],[2925.67,3296.6]],[[2899.43,2533.13],[2902.92,2531.9],[2900.65,2525.34],[2897.16,2526.57],[2899.43,2533.13]],[[2883.74,3295.15],[2876.76,3288.26],[2870.39,3294.49],[2877.44,3301.49],[2883.74,3295.15]],[[2807.84,2729.8],[2814.67,2727.36],[2812.24,2720.35],[2805.34,2722.8],[2807.84,2729.8]],[[2797.68,3045.11],[2803.22,3039.66],[2797.53,3033.99],[2792.07,3039.33],[2797.68,3045.11]],[[2785.48,2569.15],[2779.11,2555.25],[2769.25,2559.7],[2772.06,2565.81],[2769.48,2567.04],[2771.45,2571.48],[2774.86,2569.93],[2776.38,2573.26],[2785.48,2569.15]],[[2646.65,2066.5],[2649.53,2071.51],[2668.71,2060.61],[2665.83,2055.61],[2646.65,2066.5]],[[2626.86,2473.2],[2622.54,2464.3],[2602.29,2474.2],[2606.69,2483.09],[2626.86,2473.2]],[[2590.85,3273.14],[2599.03,3280.81],[2604.11,3275.36],[2595.93,3267.69],[2590.85,3273.14]],[[2523.59,2207.92],[2527.16,2215.37],[2544.52,2207.15],[2540.96,2199.7],[2523.59,2207.92]],[[2509.34,1838.47],[2529.96,1831.36],[2526.47,1821.46],[2505.85,1828.58],[2509.34,1838.47]],[[2506.99,2333.67],[2510.7,2344.34],[2513.96,2343.23],[2517.22,2352.57],[2525.19,2349.9],[2522.3,2341.45],[2517.22,2343.23],[2513.21,2331.56],[2506.99,2333.67]],[[2460.06,2252.84],[2469.68,2264.07],[2475.22,2259.4],[2465.59,2248.17],[2460.06,2252.84]],[[2308.19,2137.55],[2319.18,2140.21],[2327.9,2105.75],[2316.91,2102.97],[2308.19,2137.55]],[[2154.5,1934.64],[2146.92,1931.42],[2141.38,1944.54],[2149.04,1947.76],[2154.5,1934.64]],[[2100.14,2432.17],[2092.4,2424.61],[2083.84,2433.29],[2091.65,2440.96],[2100.14,2432.17]],[[2074.66,2157.23],[2085.05,2159.89],[2089.22,2143.66],[2078.76,2140.99],[2074.66,2157.23]],[[1852.06,1855.93],[1859.18,1861.26],[1866.92,1851.04],[1859.71,1845.7],[1852.06,1855.93]],[[430.73,3664.27],[448.78,3662.49],[448.02,3654.93],[455.6,3654.15],[454.24,3640.92],[435.43,3642.81],[436.42,3652.82],[429.67,3653.49],[430.73,3664.27]]]
const valleyGates=[[1554.31,16.12,'MAIN NORTH'],[1763.7,5381.6,'STATE SOUTH']]
const valleyStart=[2933.63,2974.06,-1.18]
const valleyCell=96, valleyCache=new Map(), valleyIndex=new Map(), network=new Map()
let nearestStreet='',roadGap=0,routeLine=[],nextRoute=-1,routeTarget=null,waypoint=null
const inValley=()=>gym&&mapId===3
function group(x,y){return Math.floor(y/valleyCell)*100+Math.floor(x/valleyCell)}
function bucket(x,y){return valleyIndex.get(group(x,y))}
function addGeometry(kind,v,p,pad){
 let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity
 for(const [x,y] of p){l=Math.min(x,l);r=Math.max(x,r);t=Math.min(y,t);b=Math.max(y,b)}
 for(let j=Math.floor((t-pad)/96);j<=Math.floor((b+pad)/96);j++)
 for(let i=Math.floor((l-pad)/96);i<=Math.floor((r+pad)/96);i++){
  const key=j*100+i
  if(!valleyIndex.has(key))valleyIndex.set(key,{roads:[],walls:[],tracks:[],creeks:[],segments:[]})
  valleyIndex.get(key)[kind].push(v)
 }
}
function junction(x,y){
 const k=x+','+y
 if(!network.has(k))network.set(k,{x,y,links:[]})
 return network.get(k)
}
function buildIndex(){
 if(network.size)return
 for(const road of VB.roads.concat(VB.detached)){
  const [name,type,,p]=road
  addGeometry('roads',road,p,12)
  for(let i=1;i<p.length;i++){
   const [x,y]=p[i-1],dx=p[i][0]-x,dy=p[i][1]-y,q=dx*dx+dy*dy
   if(!q)continue
   addGeometry('segments',{x,y,dx,dy,q,name,type},[p[i-1],p[i]],30)
   if(VB.detached.includes(road))continue
   let a=junction(x,y),n=Math.ceil(Math.sqrt(q)/16)
   for(let j=1;j<=n;j++){
    let b=j===n?junction(...p[i]):junction(x+dx*j/n,y+dy*j/n)
    a.links.push([b,Math.sqrt(q)/n]);b.links.push([a,Math.sqrt(q)/n]);a=b
   }
  }
 }
 roofs.forEach((p,i)=>addGeometry('walls',{p,i},p,6))
 for(const p of VB.rail)addGeometry('tracks',p,p,6)
 for(const p of VB.streams)addGeometry('creeks',p,p,8)
}
function nearestNode(x,y){
 let best=Infinity,node
 for(const v of network.values()){
  const d=(x-v.x)**2+(y-v.y)**2
  if(d<best){best=d;node=v}
 }
 return node
}
// A* only runs on route changes and periodic position updates.
function pathTo(x,y,target){
 const src=nearestNode(x,y),goal=nearestNode(...target),open=new Set([src]),cost=new Map([[src,0]]),prev=new Map()
 while(open.size){
  let v,min=Infinity
  for(const n of open){let s=cost.get(n)+Math.hypot(goal.x-n.x,goal.y-n.y);if(s<min){min=s;v=n}}
  if(v===goal){
   let line=[]
   for(;v;v=prev.get(v))line.push([v.x,v.y])
   return line.reverse()
  }
  open.delete(v)
  for(const [n,d] of v.links){
   const alt=cost.get(v)+d
   if(alt<(cost.get(n)??Infinity)){prev.set(n,v);cost.set(n,alt);open.add(n)}
  }
 }
 return []
}
function updateRoute(){
 let goal=job?marker():waypoint
 if(!job&&goal&&dist(goal)<10){waypoint=goal=null;note('ARRIVED')}
 if(routeTarget!==goal||time>=nextRoute){
  routeTarget=goal;nextRoute=time+.8
  routeLine=goal?pathTo(tx,ty,goal):[]
 }
}
function insideShape(x,y,p){
 let inside=false
 for(let j=p.length-1,i=0;i<p.length;j=i++){
  const a=p[i],b=p[j]
  if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside
 }
 return inside
}
function roadAt(x,y){
 let best=Infinity,hit
 const cell=bucket(x,y)
 if(cell)for(const s of cell.segments){
  const u=x-s.x,v=y-s.y,f=clamp((u*s.dx+v*s.dy)/s.q,0,1)
  let d=(u-f*s.dx)**2+(v-f*s.dy)**2
  if(d<best){best=d;hit=s}
 }
 roadGap=Math.sqrt(best)
 nearestStreet=roadGap<22&&hit?hit.name:''
 return hit
}
function valleySurface(){
 let s=roadAt(tx,ty)
 let verge=clamp((roadGap-(s?.type==='S1200'?5.6:4.1))/2.8,0,1)
 return (s?.type==='S1500'?.8:1.07)-verge*.39
}
function valleyWalls(collide,px,py,dxBody=0,dyBody=0,radius=1.6){
 const cell=bucket(tx+dxBody,ty+dyBody)
 // A few inferred roof outlines overlap mapped pavement. Road travel wins.
 if(roadGap>3.4&&cell)for(const {p} of cell.walls){
  let best=radius*radius,nx=0,ny=0
  for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i],u=tx+dxBody-a[0],v=ty+dyBody-a[1],dx=b[0]-a[0],dy=b[1]-a[1]
   const f=clamp((u*dx+v*dy)/(dx*dx+dy*dy||1),0,1)
   let x=u-f*dx,y=v-f*dy,d=x*x+y*y
   if(d<best){best=d;nx=x;ny=y}
  }
  if(best<radius*radius&&best>1e-10){
   const d=Math.sqrt(best);collide(nx/d,ny/d,radius-d,"building")
  }
 }
 if(!dxBody&&!dyBody&&roadGap>5&&insideShape(tx,ty,VB.water[0])){
  const d=Math.hypot(tx-px,ty-py)
  if(d>0)collide((px-tx)/d,(py-ty)/d,d+.02,"water")
 }
}
function tracePath(c,p){c.beginPath();c.moveTo(...p[0]);for(let j=1;j<p.length;j++)c.lineTo(...p[j])}
function lineOn(c,p,color,w){
 tracePath(c,p);c.strokeStyle=color;c.lineWidth=w;c.stroke()
}
function areaOn(c,p,color){tracePath(c,p);c.fillStyle=color;c.fill()}
function mapBase(c,scale,detail){
 c.fillStyle='#1f3a34';c.fillRect(0,0,VB.width,VB.height)
 for(let p of VB.water)areaOn(c,p,'#16708c')
 for(let p of VB.streams)lineOn(c,p,'#428b97',Math.max(4,1/scale))
 if(detail)for(let p of roofs)areaOn(c,p,'#526761')
 for(const p of VB.rail)lineOn(c,p,'#988466',Math.max(2,.8/scale))
 for(let main of [false,true])for(let [,t,,p] of VB.roads.concat(VB.detached)){
  if((t==='S1200')===main)lineOn(c,p,main?'#ffca65':'#d3dfd2',Math.max(main?11:6,(main?2:1)/scale))
 }
}
function valleyLoad(){
 buildIndex();routeLine=[];nextRoute=-1;routeTarget=waypoint=null
 mini=document.createElement('canvas');mini.width=720;mini.height=810
 const c=mini.getContext('2d');c.scale(.15,.15);mapBase(c,.15,true)
 street=mini;obstacles=[];cones=[]
}
// The canopy and verge treatment are decorative, never used for routing.
function canopy(c,x,y,k){
 function dot(a,b,r,col){c.fillStyle=col;c.beginPath();c.arc(x+a,y+b,r,0,Math.PI*2);c.fill()}
 let r=1.6+(k%20)*.096
 dot(1.5,2,r*1.1,'#253d3559');dot(0,0,r,'#24483d')
 dot(-.45,-.4,r*.87,k%3?'#3a6743':'#577338')
 dot(-r*.4,-r*.45,r*.53,k%3?'#577f46':'#839846')
 dot(r*.22,-r*.19,r*.39,'#60934d')
}
function tileAt(i,j){
 let key=j*100+i,canvas=valleyCache.get(key)
 if(canvas){valleyCache.delete(key);valleyCache.set(key,canvas);return canvas}
 const x=i*96,y=j*96,cell=valleyIndex.get(key)
 canvas=document.createElement('canvas');canvas.width=canvas.height=392
 let c=canvas.getContext('2d',{alpha:false})
 c.setTransform(4,0,0,4,4-x*4,4-y*4)
 c.fillStyle='#7f985c';c.fillRect(x-1,y-1,98,98)
 c.lineCap=c.lineJoin='round'
 for(let n=0;n<105;n++){
  const h=hash(key*157+n);c.fillStyle=n%2?'#678753':'#96a85f'
  c.fillRect(x+h%96,y+(h>>>12)%96,.8+(h%17)/11,.45)
 }
 for(let n=0;n<(cell?.walls.length?19:48);n++){
  const seed=hash(key*241+n),u=x+6+seed%84,v=y+6+(seed>>>12)%84
  canopy(c,u,v,seed)
 }
 for(const p of VB.water){lineOn(c,p,'#c7b478',8);areaOn(c,p,'#357f91')}
 if(cell){
  for(const p of cell.creeks){lineOn(c,p,'#627b45',8);lineOn(c,p,'#5299aa',5)}
  for(const p of cell.tracks){
   lineOn(c,p,'#8d8068',5);c.setLineDash([.32,.64]);lineOn(c,p,'#594b42',2.6);c.setLineDash([]);lineOn(c,p,'#303b42',1.64);lineOn(c,p,'#80786d',1.27)
  }
  for(const {p} of cell.walls)lineOn(c,p,'#b1b196',4)
  for(const [padded,local,major] of [['#bbaf92',11.6,15],['#e2d6b9',8.8,11.9],['#474e58',8.1,11.2],['#dbd8bf',7.5,10.2],['#545a63',7.2,9.83]]){
   for(const [,t,,p] of cell.roads)lineOn(c,p,t==='S1500'?'#aa8456':padded,t==='S1200'?major:local)
  }
  for(const [,t,,p] of cell.roads)if(t==='S1200'){
   lineOn(c,p,'#ebbd58',.4);lineOn(c,p,'#535963',.13)
  }
  for(const [,t,,p] of cell.roads)if(t==='S1400')lineOn(c,p,'#545a63',5.9)
  for(const {p,i:id} of cell.walls){
   c.save();c.translate(1.5,2.1);areaOn(c,p,'#18252070');c.restore()
   lineOn(c,p,'#283639',.8)
   areaOn(c,p,['#a85942','#486274','#c0b595','#516d68','#80746b'][hash(id)%5])
   lineOn(c,p.slice(0,2),'#fff5c375',.45)
   const a=p[0],b=p[1],d=p[2]
   c.fillStyle='#383d45';c.fillRect(a[0]*.6+d[0]*.4,a[1]*.6+d[1]*.4,1.25,1.25)
   c.fillStyle='#c7ccc1';c.fillRect(a[0]*.6+d[0]*.4,a[1]*.6+d[1]*.4,1,1)
   lineOn(c,[[(a[0]+b[0])/2,(a[1]+b[1])/2],[(d[0]+p[3][0])/2,(d[1]+p[3][1])/2]],'#13283855',.35)
  }
 }
 if(valleyCache.size>=16)valleyCache.delete(valleyCache.keys().next().value)
 valleyCache.set(key,canvas);return canvas
}
function drawValley(half){
 for(let i=Math.floor((tx-half)/96);i<=Math.floor((tx+half)/96);i++)
 for(let j=Math.floor((ty-half)/96);j<=Math.floor((ty+half)/96);j++)
 g.drawImage(tileAt(i,j),0,0,392,392,i*96-1,j*96-1,98,98)
 if(routeLine.length>1){
  g.save();g.setLineDash([2.2,2]);lineOn(g,routeLine,'#55ffdfb5',.6);g.restore()
 }
}
function valleyMap(){
 header('PINE RIDGE VALLEY',()=>go('race'))
 const x=28,y=104,w=584,h=414,scale=mapZoom?.46:.075
 const ox=x+w/2-scale*(mapZoom?tx:2400),oy=y+h/2-scale*(mapZoom?ty:2700)
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(ox,oy);g.scale(scale,scale)
 mapBase(g,scale,true)
 if(routeLine.length>1)lineOn(g,routeLine,teal,3/scale)
 const seenLabels=[]
 for(const name of ['Main St','State St','Bridge St','Champlain St','Park St','Watermill Rd','Poplar St','Industrial Dr','Freight Yard Dr','Ferry St','Violette St','Hamlin Rd','Castonguay Rd','Lincoln St','School Dr','Washington Ave']){
  let best=0,point
  for(const [n,,,p] of VB.roads)if(n===name){
   for(let i=1;i<p.length;i++){
    const a=p[i-1],b=p[i],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2
    let sx=ox+mx*scale,sy=oy+my*scale,len=Math.hypot(a[0]-b[0],a[1]-b[1])
    if(sx<x+50||sx>x+w-50||sy<y+20||sy>y+h-12||len<best||seenLabels.some(([u,v])=>Math.abs(sx-u)<99&&Math.abs(sy-v)<24))continue
    best=len;point=[sx,sy]
   }
  }
  if(point){
   seenLabels.push(point)
   g.save();g.translate((point[0]-ox)/scale,(point[1]-oy)/scale);g.scale(1/scale,1/scale)
   plate(-48,-18,96,20,'#101d25d9',3);txt(name,0,-8,15,white,'center');g.restore()
  }
 }
 for(let p of [...gates,...stops[0]])box(p[0]-4/scale,p[1]-4/scale,8/scale,8/scale,white)
 if(routeTarget)box(routeTarget[0]-6/scale,routeTarget[1]-6/scale,12/scale,12/scale,teal)
 g.translate(tx,ty);g.rotate(heading);g.scale(1/scale,1/scale);poly(gold,0,-13,-8,9,0,5,8,9);g.restore()
 zones.push({x,y,w,h,fn:()=>{
  if(job||!mapTap)return
  let n=nearestNode((mapTap.x-ox)/scale,(mapTap.y-oy)/scale)
  waypoint=[n.x,n.y,'WAYPOINT'];updateRoute()
 }})
 txt('VAN BUREN   /   MAINE',634,130,23,gold)
 txt(nearestStreet||'OFF ROAD',634,171,27,white)
 txt(job?marker()[2]:waypoint?'WAYPOINT SET':'Tap a road to navigate',634,212,22,teal)
 button(634,240,288,58,mapZoom?'WHOLE TOWN':'ZOOM TO CAR',()=>mapZoom=!mapZoom,slate,21)
 button(634,313,288,58,job?'RESUME JOB':'CLEAR ROUTE',()=>{if(job)go('race');else{waypoint=null;updateRoute()}},slate,21)
 txt('N   MAIN ST    /    CEDAR RUN',634,407,18,gray)
 txt('S   STATE ST   /    FROST LAKE',634,435,18,gray)
 txt('US Census TIGER/Line 2024',634,477,16,gray)
 txt('Microsoft building data • ODbL 1.0',634,501,16,gray)
}
let mapZoom=false,mapTap=null
// END VALLEY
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
 resetBody();resetChain();hits=spinCount=penalty=sector=peak=0;receipt=0;time=pos=off=damage=0;tx=121;ty=138;heading=camYaw=0;reverse=false;contact=lastMark=0;smoke=[]
 loadPlace()
 if(inValley()){
  if(!street)valleyLoad()
  ;[tx,ty,heading]=valleyStart;camYaw=heading;waypoint=routeTarget=null;routeLine=[];nextRoute=-1
  roadAt(tx,ty)
 }else if(!street)prepareTown()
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
 capsule(375,19,210,60,hudInk,16)
 let label=active?(turns?turns+(turns===1?' ROTATION':' ROTATIONS'):'DRIFT CHAIN'):receipt>0?(bank<0?'IMPACT':'BANKED'):'BEST CHAIN'
 txt(label,392,35,16,gray)
 txt(active?Math.floor(chain):receipt>0?Math.max(0,bank):save['slide'+id]||0,392,58,26,gold,'left',true)
 if(active){
 txt('×'+Math.min(3,1+cleanTime*.2).toFixed(1),566,50,25,teal,'right',true)
 box(390,73,180*grace/.85,3,teal)}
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
 const oldX=tx,oldY=ty
 tx+=vx*dt;ty+=vy*dt;heading+=yawRate*dt
 // Follow travel during rear lock so the car rotates independently of the road.
 const travel=Math.atan2(side,Math.max(speed,1))
 cameraSwing+=(drift-cameraSwing)*(1-Math.exp(-dt*(drift>cameraSwing?16:5)))
 const swing=cameraSwing*smooth(clamp(Math.hypot(speed,side)/5,0,1))
 const lead=travel*(.38*powerSlide*(1-swing)+.78*swing)
 const step=(heading+lead-camYaw)*(1-Math.exp(-dt*(5.7-2.1*swing)))
 camYaw+=clamp(step,-dt*3.6,dt*3.6)
 let bumped=false,hitType='',hardest=0
 const before=recording?Math.hypot(vx,vy):0
 function collide(nx,ny,depth,kind='boundary'){
 if(depth<=0)return
 tx+=nx*depth;ty+=ny*depth
 let closing=vx*nx+vy*ny
 if(closing<0){vx-=nx*closing;vy-=ny*closing;if(closing<-3){
  bumped=true
  if(-closing>hardest){hardest=-closing;hitType=kind}
 }}}
 collide(1,0,wallInset-tx);collide(-1,0,tx-(TW-wallInset));collide(0,1,wallInset-ty);collide(0,-1,ty-(TH-wallInset))
 // Test the cab and both overhangs. Keep the original contact circle for older cars.
 const hull=fleet[id].hull,valley=inValley()
 if(valley)roadAt(tx,ty)
 const radius=hull?hull[2]:1.5
 for(let part=0;part<(hull?3:1);part++){
  const along=part===0?0:part===1?hull[0]-radius:radius-hull[1]
  const ox=along*sin,oy=-along*cos
  if(valley)valleyWalls(collide,oldX,oldY,ox,oy,hull?radius:1.6)
  for(let b of obstacles){
   let dx=tx+ox-clamp(tx+ox,b.x,b.x+b.w),dy=ty+oy-clamp(ty+oy,b.y,b.y+b.h)
   if(dx*dx+dy*dy<radius*radius){
    const d=Math.hypot(dx,dy)
    if(d>0)collide(dx/d,dy/d,radius-d,"obstacle")
   }
  }
 }
 speed=dir*(vx*sin-vy*cos);if(reverse)speed=Math.max(0,speed)
 if(Math.abs(speed)<1e-7)speed=0
 side=vx*cos+vy*sin
 // Preserve the velocity tangent to an obstacle even if the nose points away.
 if(recording&&bumped)trace('IMPACT '+hitType+' '+Math.round(before*2.23694)+' to '+Math.round(Math.hypot(speed,side)*2.23694)+' mph')
 contact-=dt
 if(county){countyStep(dt,bumped);if(!gym||page!=='race')return}else scoreSlide(dt,bumped)
 if(bumped){clearSlip();yawRate*=.4;if(contact<=0){hits++;contact=.4;beep(102)}}
 for(let cone of cones)if(!cone.down&&(cone.x-tx)**2+(cone.y-ty)**2<2.3)cone.down=true
 const rearSkid=drift>.3&&!tread[2]&&!tread[3]&&Math.hypot(speed,side)>5
 if((burnout||rearSkid||slide&&powerSlide>.32&&Math.abs(yawRate)>.2)&&lastMark<=0){
 const rear=rearSkid?-chassis[id][1]*chassis[id][2]:frontDrive()?1.05:-1.32
 smoke.push([tx+rear*sin,ty-rear*cos,time])
 if(burnout)lastMark=.04
 if(smoke.length>32)smoke.shift()
 }
 if(slide||pedal>.6){
 if(lastMark<=0&&Math.hypot(speed,side)>1){rubber.push([tx,ty,heading,printId++,time]);if(rubber.length>240)rubber.shift();lastMark=.04}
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

function changeDirection(){
 if(changing){changing=false;return}
 if(Math.hypot(speed,side)>.45){changing=true;return}
 engageDirection()
}
function engageDirection(){
 changing=false
 resetSprings();clearSlip();reverse=!reverse
 gear=1;rpm=950;frontLoad=chassis[id][2]
 speed=side=yawRate=throttle=pedal=drift=shiftTime=cornerTime=0
 frontSlip=rearSlip=slipPower=steer=heldFor=lastDir=0
 slide=false
}
const models3D=new WeakMap(),nearby=[],seenBuildings=new Set()
function structure(item,index){
 let m=models3D.get(item)
 if(m)return m
 let {x,y,w,h}=item
 const p=item.p||[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]
 const seed=hash(index+51),floorCount=1+seed%3
 let area=0,max=0,angle=0,l=Infinity,r=-Infinity,t=Infinity,b=-Infinity
 const edges=[],path=new Path2D()
 for(let i=0;i<p.length;i++){
  const [u,v]=p[i],[a,d]=p[(i+1)%p.length],dx=a-u,dy=d-v,len=Math.hypot(dx,dy)
  i?path.lineTo(u,v):path.moveTo(u,v)
  area+=u*d-v*a
  l=Math.min(u,l);r=Math.max(u,r);t=Math.min(v,t);b=Math.max(v,b)
  if(len>max){max=len;angle=Math.atan2(dy,dx)}
  if(len>.08)edges.push({u,v,dx,dy,len})
 }
 path.closePath()
 m={path,edges,sign:Math.sign(area),angle,seed,x:(l+r)/2,y:(t+b)/2,
    radius:Math.hypot(r-l,b-t)/2,floors:Math.abs(area)<85?1:floorCount,
    color:['#ac5038','#546b7c','#997961','#496660','#884137','#657486'][seed%6]}
 models3D.set(item,m);return m
}
function gatherBuildings(half,cam,far,near){
 const sn=Math.sin(cam),cs=Math.cos(cam)
 nearby.length=0;seenBuildings.clear()
 function collect(item,i){
  if(seenBuildings.has(item))return
  seenBuildings.add(item)
  const m=structure(item,i),dx=m.x-tx,dy=m.y-ty
  m.depth=dy*cs-dx*sn
  if(Math.abs(dx*cs+dy*sn)>480/chaseScale(-m.depth+m.radius)+m.radius||m.depth< -far-m.radius||
     m.depth> -near+m.radius+14)return
  nearby.push(m)
 }
 if(inValley()){
  for(let y=Math.floor((ty-half-14)/96);y<=Math.floor((ty+half+14)/96);y++)
  for(let x=Math.floor((tx-half-14)/96);x<=Math.floor((tx+half+14)/96);x++){
   const cell=valleyIndex.get(y*100+x)
   if(cell)for(const item of cell.walls)collect(item,item.i)
  }
 }else obstacles.forEach((o,i)=>{if(o.w>=10&&o.h>=10)collect(o,i)})
 nearby.sort((a,b)=>a.depth-b.depth)
 // Shadows are ground geometry, so include them in the texture pass.
 for(const m of nearby){
  const h=m.floors*3.2+.55
  g.save();g.translate(h*.42,h*.34);g.fillStyle='#17233365';g.fill(m.path);g.restore()
 }
}
// Camera coordinates are right, forward, up. Draw facades separately so
// their vertical edges and their ground contacts use the same perspective.
function townBuildings(cy){
 const sn=Math.sin(camYaw),cs=Math.cos(camYaw)
 let px,py
 function point(x,y,z){
  const right=(x-tx)*cs+(y-ty)*sn,d=(x-tx)*sn-(y-ty)*cs
  const k=CHASE.scale/Math.max(.24,1+CHASE.depth*(d-z*CHASE.pitch/CHASE.up))
  px=480+right*k;py=cy-(CHASE.pitch*d+CHASE.up*z)*k
 }
 for(const m of nearby){
  const ht=m.floors*3.2+.55
  // Leave a sight line to the car when passing just behind a facade.
  if(m.depth>0&&m.depth-m.radius<12&&Math.abs((m.x-tx)*cs+(m.y-ty)*sn)<m.radius+2)g.globalAlpha=.45
  for(const edge of m.edges){
   const {u,v,dx,dy,len}=edge
   const cameraDist=1/CHASE.depth
   if(((u-tx+sn*cameraDist)*dy-(v-ty-cs*cameraDist)*dx)*m.sign>=0)continue
   const ux=dx/len,uy=dy/len
   function panel(x,y,w,h,color){
    const a=u+ux*x,b=v+uy*x,c=a+ux*w,d=b+uy*w
    g.beginPath();point(a,b,y);g.moveTo(px,py);point(c,d,y);g.lineTo(px,py)
    point(c,d,y+h);g.lineTo(px,py);point(a,b,y+h);g.lineTo(px,py)
    g.closePath();g.fillStyle=color;g.fill()
   }
   const sun=(dx*.8+dy*.6)*m.sign/len
   panel(0,0,len,ht,sun<-.4?'#d3bb93':sun<.2?'#ad9076':'#80736b')
   panel(0,0,len,.45,'#35414a')
   const n=Math.min(14,Math.floor(len/3))
   for(let j=0;j<m.floors;j++)for(let k=0;k<n;k++){
    const x=(k+.5)*len/n-.74,z=j*3.2,door=!j&&k===Math.floor(n/2)
    if(!save.low)panel(x-.12,z+(door?0:.78),1.72,door?2.5:1.72,'#efe0bb')
    panel(x,z+(door?0:.92),1.48,door?2.35:1.43,door?'#573f36':'#263846')
    if(!save.low)panel(x+.1,z+1.45,1.28,.74,(k+j+m.seed)%6?'#73949b':'#fac974')
   }
  }
  g.beginPath()
  for(const edge of m.edges){point(edge.u,edge.v,ht);g.lineTo(px,py)}
  g.closePath();g.fillStyle=m.color;g.fill();g.strokeStyle='#283442';g.lineWidth=2;g.stroke()
  g.save();g.clip()
  const ux=Math.cos(m.angle),uy=Math.sin(m.angle),r=m.radius
  function roofPoint(a,b){point(m.x+ux*a-uy*b,m.y+uy*a+ux*b,ht);g.lineTo(px,py)}
  g.beginPath();roofPoint(-r,-r);roofPoint(r,-r);roofPoint(r,0);roofPoint(-r,0)
  g.fillStyle='#ffffff25';g.fill()
  g.beginPath();roofPoint(-r,0);roofPoint(r,0);g.strokeStyle='#17243588';g.stroke()
  g.beginPath();roofPoint(-1,-2);roofPoint(1,-2);roofPoint(1,-.5);roofPoint(-1,-.5)
  g.fillStyle='#c8c6ae';g.fill();g.stroke()
  g.restore();g.globalAlpha=1
 }
}
let groundCanvas,groundContext
function groundDepth(y,cy){
 return (cy-y)/(CHASE.scale*CHASE.pitch-(cy-y)*CHASE.depth)
}
function townView(){
 const cy=reverse?190:CHASE.y,cam=camYaw
 const far=groundDepth(0,cy),near=groundDepth(540,cy)
 // Include the far corners when looking diagonally across a tile.
 const half=Math.ceil(Math.hypot(far,480/chaseScale(far)))+3
 const ppmView=save.low?4:6
 const width=Math.ceil(960/chaseScale(far)*ppmView)+4,height=Math.ceil((far-near)*ppmView)+4
 if(!groundCanvas){
  groundCanvas=document.createElement('canvas')
  groundContext=groundCanvas.getContext('2d',{alpha:false})
 }
 if(groundCanvas.width!==width||groundCanvas.height!==height){
  groundCanvas.width=width;groundCanvas.height=height
 }
 const output=g
 try{
  g=groundContext
  g.setTransform(1,0,0,1,0,0);box(0,0,width,height,'#24677a')
  g.save();g.translate(width*.5,2+far*ppmView);g.scale(ppmView,ppmView);g.rotate(-cam);g.translate(-tx,-ty)
 let left=Math.max(0,Math.floor(tx)-half),top=Math.max(0,Math.floor(ty)-half)
 let w=Math.min(TW-left,2*half+2),h=Math.min(TH-top,2*half+2)
 if(inValley()){updateRoute();drawValley(half)}
 else g.drawImage(street,left*ppm,top*ppm,w*ppm,h*ppm,left,top,w,h)
 for(let cone of cones){
 let {x,y,down}=cone;if(Math.abs(x-tx)>half||Math.abs(y-ty)>half)continue
 box(x-.42,y-.42,.84,.84,ink);box(x-.3,y-.34,down?1.1:.6,.62,red);box(x-.2,y-.18,.38,.34,white)}
 paintPrints(half)
 gatherBuildings(half,cam,far,near)
 if(county)markers()
 for(let i=smoke.length-1;i>=0;i-=save.low?2:1){
 let [px,py,born]=smoke[i],age=(time-born)/1.28
 if(age>=1)break
 let d=2.8+age*5
 g.globalAlpha=(save.low?.51:.31)*(1-age)
 g.drawImage(smokeSprite(),px+age*(1.3+Math.sin(born*32))-d*.5,py-age-d*.5,d,d)
 }
 g.restore()
 }finally{g=output}
 // Reproject the cached surface in narrow bands, reusing the same canvas.
 const band=save.low?6:3
 for(let y=0;y<540;y+=band){
  const a=groundDepth(y,cy),b=groundDepth(y+band,cy)
  const w=960*ppmView/chaseScale((a+b)*.5)
  g.drawImage(groundCanvas,(width-w)*.5,2+(far-a)*ppmView,w,(a-b)*ppmView,0,y,960,band+.45)
 }
 townBuildings(cy)
 const yaw=heading-cam
 car(id,480,cy,yaw,CHASE.car)
 g.save();g.translate(10,9);g.scale(.81,.81)
 capsule(14,12,138,126,hudInk,8)
 if(!inValley())g.drawImage(mini,20,18,126,113)
 if(inValley()){
  zones.push({x:14,y:12,w:138,h:126,fn:()=>{mapZoom=false;go('valley')}})
  g.save();g.beginPath();g.rect(20,18,126,113);g.clip()
  box(20,18,126,113,'#1f3a34');g.translate(83,74);g.scale(.19,.19);g.translate(-tx,-ty)
  g.drawImage(mini,0,0,TW,TH)
  if(routeLine.length>1)lineOn(g,routeLine,teal,12)
  g.restore()
  capsule(114,101,36,36,hudInk);txt('+',132,118,30,white,'center')
 }
 let x=inValley()?83:20+tx*126/TW,y=inValley()?74:18+ty*113/TH
 g.save();g.translate(x,y);g.rotate(heading);poly(gold,0,-9,-6,6,0,4,6,6);g.restore()
 g.restore()
 if(!county&&(chain>1||receipt>0))scoreHud()
 hudKey(849,12,96,81,'II',()=>go('pause'),48)
 hudKey(688,12,151,81,changing?(reverse?'TO DRIVE':'TO REV'):(reverse?'DRIVE':'REVERSE'),changeDirection,110,changing?teal:reverse?gold:white)
}

requestAnimationFrame(frame)
