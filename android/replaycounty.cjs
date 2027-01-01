const {Path2D,createCanvas,GlobalFonts,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),assert=require('assert')
GlobalFonts.registerFromPath('assets/BarlowCondensed_700Bold.ttf','Race')
GlobalFonts.registerFromPath('assets/BarlowCondensed_700Bold_Italic.ttf','Fast')
const canvas=createCanvas(960,540)
canvas.setPointerCapture=()=>{}
canvas.getBoundingClientRect=()=>({width:960,height:540,left:0,top:0})
const document={createElement:()=>createCanvas(1,1),querySelector:()=>canvas,fonts:{load:()=>Promise.resolve()}},window={},requestAnimationFrame=()=>{},localStorage={getItem(){return '{}'},setItem(k,v){this.v=v}}
Promise.all(['models','alder','overview'].map(n=>loadImage('assets/'+n+'.png'))).then(([image,largeMap,smallMap])=>{
let index=0;function Image(){return [image,largeMap,smallMap][index++]}
eval(fs.readFileSync(process.argv[2]||'assets/game.js','utf8').replace("atlas.src='models.png'","").replace("townArt.src='alder.png';townOverview.src='overview.png'","")+ '\n'+fs.readFileSync('replaycounty.js','utf8'))
})
