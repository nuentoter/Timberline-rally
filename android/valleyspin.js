for(let car=0;car<3;car++){
 place=0;dispatch();id=car;accept(-1);tx=1968;ty=4992
 let h
 for(let i=0;i<1800;i++){
  drive(1,1,0,false)
  if(i===719)h=heading
 }
 assert(heading-h>2*Math.PI&&!hits)
 console.log(id,heading-h,hits,speed,side,tx,ty)
}
