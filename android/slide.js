for(gym of [false,true])for(st of gym?[1]:[0,1,2])for(id=0;id<3;id++){
 start();if(!gym){let turn=stages[st].turns.find(t=>t[2]===4);pos=turn[0]+27;heading=0;off=-.9}tx=85;ty=148;speed=14;gear=2;count=0
 let a=[]
 for(let i=0;i<180;i++){
 drive(i<22?.65:i<(gym?160:88)?-.18:0,i<(gym?160:88)?.76:0,0,i<18)
 if(i===59)assert(Math.atan2(-side,speed)>.155&&powerSlide>.6)
 if(i===179)assert(!hits&&!spinCount&&powerSlide<.3)
 if(i%60===59)a.push([Math.atan2(-side,speed)*57.3,powerSlide,off,hits].map(x=>x.toFixed(1)).join('/'))}
 console.log(gym,st,id,...a)}
gym=true;st=1
for(id=0;id<3;id++){
 start()
 for(let i=0;i<750;i++)drive(-1,1,0,false)
 assert(chain>100&&Math.abs(chainAngle)>6)
 for(let i=0;i<300;i++)drive(0,0,0,false)
 assert(save['slide'+id]>100&&JSON.parse(localStorage.v)['slide'+id]>100)
 start();chain=800;scoreSlide(1/120,true);assert(!chain&&bank===-1)
}
console.log('Clean exits, saved best chains and impacts passed')
