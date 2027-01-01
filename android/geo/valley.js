const escapeCheckpoints=[[3049.63,3298.04,'ROOSEVELT AVE'],[3188.23,3332.4,'WASHINGTON AVE']]
// Census TIGER/Line 2024, Aroostook County. Microsoft US Building Footprints, ODbL 1.0.
// The playable coordinates are metres east and south. See geo/README.md.
const VB=__SURVEY__
const roofs=__ROOFS__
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
function valleyWalls(collide,px,py){
 const cell=bucket(tx,ty)
 // A few inferred roof outlines overlap mapped pavement. Road travel wins.
 if(roadGap>3.4&&cell)for(const {p} of cell.walls){
  let best=1.6*1.6,nx=0,ny=0
  for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i],u=tx-a[0],v=ty-a[1],dx=b[0]-a[0],dy=b[1]-a[1]
   const f=clamp((u*dx+v*dy)/(dx*dx+dy*dy||1),0,1)
   let x=u-f*dx,y=v-f*dy,d=x*x+y*y
   if(d<best){best=d;nx=x;ny=y}
  }
  if(best<1.6*1.6&&best>1e-10){
   const d=Math.sqrt(best);collide(nx/d,ny/d,1.6-d)
  }
 }
 if(roadGap>5&&insideShape(tx,ty,VB.water[0])){
  const d=Math.hypot(tx-px,ty-py)
  if(d>0)collide((px-tx)/d,(py-ty)/d,d+.02)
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
