gym=true;st=1
function point(x,y){control({pointerId:2},{x,y})}
function run(n){for(let i=0;i<n;i++)touchDrive(input('gas'),input('brake'),held('hand'))}
for(id=0;id<3;id++){
 start();point(840,410);point(807,413)
 assert(input("gas")===1&&input("brake")===0)
 point(775,413);assert(input("brake")>.4&&input("brake")<.55)
 point(731,415)
 assert(input('gas')===1&&input('brake')===1&&!held('hand'))
 run(300)
 console.log(id,'burnout',tx,ty,...tread,rpm,smoke.length)
 assert(burnout&&smoke.length&&Math.hypot(tx-121,ty-138)<.2&&tread[id?2:0]>10&&tread[id?0:2]===0)
 point(840,410);run(140);assert(speed>4&&!burnout)
 let old=speed;changeDirection();assert(changing&&speed===old);run(500)
 console.log('reverse',speed,ty,hits)
 assert(reverse&&speed===15)
 changeDirection();run(350);assert(!reverse&&!changing&&speed>4)
 fingers.clear();point(730,445);assert(held('hand')&&!input('brake'))
 run(18);assert(!tread[2]&&!tread[3]);fingers.clear()
 save.analog=false;point(710,325);assert(input('brake')===1&&!held('gas'));fingers.clear()
 start();speed=18;gear=2;point(845,402);point(730,402);run(900)
 console.log('rolling stand',speed,burnout);assert(burnout)
 fingers.clear()
}
