for(st=0;st<3;st++)for(id=0;id<3;id++){
 start();count=0;speed=16;gear=3;fingers.set(8,{name:'right',level:1})
 let out=[]
 for(let j=1;j<=96;j++){touchDrive(1,0,false);if([12,30,60,96].includes(j))out.push(+(heading*180/Math.PI).toFixed(2))}
 console.log(st,id,...out,+speed.toFixed(2))
}
