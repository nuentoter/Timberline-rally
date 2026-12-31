const {Path2D,createCanvas,GlobalFonts,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),assert=require('assert')
GlobalFonts.registerFromPath('assets/BarlowCondensed_700Bold.ttf','Race')
GlobalFonts.registerFromPath('assets/BarlowCondensed_700Bold_Italic.ttf','Fast')
const canvas=createCanvas(960,540)
canvas.setPointerCapture=()=>{}
canvas.getBoundingClientRect=()=>({width:960,height:540,left:0,top:0})
const document={createElement:()=>createCanvas(1,1),querySelector:()=>canvas,fonts:{load:()=>Promise.resolve()}},window={},requestAnimationFrame=()=>{},localStorage={getItem(){return '{}'},setItem(k,v){this.v=v}}
Promise.all(['models','alder','overview'].map(n=>loadImage('assets/'+n+'.png'))).then(([image,largeMap,smallMap])=>{
let index=0;function Image(){return [image,largeMap,smallMap][index++]}
const nodes={},Option=function(){}
document.getElementById=n=>nodes[n]??={append(){},add(){},replaceChildren(){},getContext(){return createCanvas(1080,110).getContext('2d')}}
document.createElement=t=>t==='canvas'?createCanvas(1,1):{append(){}}
let src=fs.readFileSync('Timberline-Replay.html','utf8').split('<script>')[1].split('</script>')[0].replace(/atlas.src='[^']*'/,'')
eval(src+'\nopenLog(fs.readFileSync(process.argv[2]||"/tmp/drive.txt","utf8"));for(let i=0;i<data.rows.length;i+=45)jump(i);jump(20);jump(data.rows.length-1);fs.writeFileSync("/tmp/viewer-shot.png",cv.toBuffer("image/png"));console.log(el("readout").textContent)')
})
