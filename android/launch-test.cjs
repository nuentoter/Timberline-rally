const {chromium}=require('playwright'),assert=require('assert'),{pathToFileURL}=require('url')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']})
 try{
 const p=await b.newPage({viewport:{width:832,height:384},hasTouch:true,isMobile:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.addInitScript(()=>{
  window.Timberline={firstFrame(){window.rendered=true},failed(msg){window.fault=msg}}
  window.captions=[]
  const native=CanvasRenderingContext2D.prototype.fillText
  CanvasRenderingContext2D.prototype.fillText=function(s,...args){
   if(!window.captions.includes(s))window.captions.push(s)
   return native.call(this,s,...args)
  }
 })
 for(const mode of ['normal','restored','compat']){
  await p.goto(pathToFileURL(process.argv[2]).href+(mode==='compat'?'#compat':''))
  if(mode!=='normal'){
   await p.evaluate(value=>localStorage.setItem('timberlineSim1',value),mode==='compat'?'null':'{"cash":567,"place":0,"countyCar":1,"performanceVersion":1}')
   await p.reload()
  }
  await p.waitForFunction(()=>window.rendered&&window.captions.includes('TIMBERLINE'),null,{timeout:5500})
  assert(!(await p.evaluate(()=>performance.getEntriesByType('resource').some(v=>v.name.includes('valley-data')))))
  if(mode==='restored'){
   await p.touchscreen.tap(590,36)
   await p.waitForFunction(()=>window.captions.includes('PINE RIDGE VALLEY')&&window.captions.some(s=>String(s).includes('$567')),null,{timeout:6000})
   await p.touchscreen.tap(578,340)
  }else await p.touchscreen.tap(590,99)
  await p.waitForFunction(()=>window.captions.includes('TAP FOR MAP'),null,{timeout:6000})
  await p.touchscreen.tap(128,48)
  await p.waitForFunction(()=>window.captions.includes('ZOOM TO CAR'),null,{timeout:6000})
  assert(!await p.evaluate(()=>window.fault));assert(!errors.length)
  console.log(mode,'menu, deferred map, drive and navigator passed')
 }
 }finally{await b.close()}
})()
