const {chromium}=require('playwright'),assert=require('assert'),{pathToFileURL}=require('url')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--disable-gpu']})
 try{
 const p=await b.newPage({viewport:{width:960,height:540},hasTouch:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.addInitScript(()=>{
  window.calls=[]
  window.Timberline={firstFrame(){window.ready=true},updates(a){calls.push(a)}}
 })
 await p.goto(pathToFileURL(process.argv[2]).href)
 await p.waitForFunction(()=>window.ready)
 const tap=async(x,y)=>{await p.touchscreen.tap(x,y);await p.waitForTimeout(100)}
 const status=async s=>{await p.evaluate(s=>window.updateStatus(s,'Test '+s),s);await p.waitForTimeout(160)}
 await tap(689,386)
 await status('error');await tap(210,443)
 await status('current');await tap(680,450);await tap(689,386)
 await status('available');await tap(220,449)
 await status('ready');await tap(221,445)
 assert.deepStrictEqual(await p.evaluate(()=>calls),['check','check','check','download','install'])
 assert(!errors.length,errors)
 console.log('Updates menu passed with simulated Android responses')
 }finally{await b.close()}
})()
