// Keep native raster caches isolated between scenes.
if (!process.env.STRESS_SCENE) {
 for(let i=0;i<14;i++) require("child_process").execFileSync(process.execPath,process.argv.slice(1),{stdio:"inherit",env:{...process.env,STRESS_SCENE:String(i)}})
 process.exit(0)
}
const {Path2D,createCanvas,GlobalFonts,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),assert=require('assert')
GlobalFonts.registerFromPath('assets/BarlowCondensed_700Bold.ttf','Race')
GlobalFonts.registerFromPath('assets/BarlowCondensed_700Bold_Italic.ttf','Fast')
const canvas=createCanvas(960,540)
canvas.setPointerCapture=()=>{}
canvas.getBoundingClientRect=()=>({width:960,height:540,left:0,top:0})
const document={createElement:()=>createCanvas(1,1),querySelector:()=>canvas,fonts:{load:()=>Promise.resolve()}},window={},requestAnimationFrame=()=>{},localStorage={getItem(){return '{}'},setItem(k,v){this.v=v}}
Promise.all(['models','alder','overview'].map(n=>loadImage('assets/'+n+'.png'))).then(([image,largeMap,smallMap])=>{
let index=0;function Image(){return [image,largeMap,smallMap][index++]}
let game=fs.readFileSync(process.argv[2]||'assets/game.js','utf8')
if(game.startsWith('(function(){')){
 const data=fs.readFileSync(require('path').join(require('path').dirname(process.argv[2]),'valley-data.js'),'utf8')
 game=data+'\n'+game.slice('(function(){'.length,-5).replace('let VB\n','let VB=window.valleyData[0]\n').replace('let roofs\n','let roofs=window.valleyData[1]\n')
}
eval(game.replace("atlas.src='models.png'","").replace("townArt.src='alder.png';townOverview.src='overview.png'","")+ '\n'+fs.readFileSync('stress.js','utf8'))
})
