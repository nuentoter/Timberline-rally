let residual=0,taps=0
// Isolated straight sections.

for(st=0;st<3;st++)for(id=0;id<3;id++){
 let out=[]
 for(let [v,n] of [[33,6],[20,12],[16,36],[12,60]]){
 start();count=-1;speed=v;gear=v>30?4:v>15?3:2
 fingers.set(1,{name:'right',level:1})
 for(let j=0;j<n;j++)touchDrive(1,0,false)
 let a=heading
 fingers.clear()
 for(let j=0;j<36;j++)touchDrive(1,0,false)
 if(n===6)taps+=Math.abs(heading)*57.3
 if(n===36)residual+=Math.abs(yawRate)*57.3
 out.push([a*57.3,heading*57.3,yawRate*57.3].map(x=>x.toFixed(1)).join('/'))
 }
 console.log(st,id,...out)
}
console.log('Mean 50ms tap heading and mean absolute yaw rate after 300ms hold + 300ms release',taps/9,residual/9)
