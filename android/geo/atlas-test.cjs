const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs'),assert=require('assert')
const c=createCanvas(900,690),nodes={view:c,street:{value:'',items:[],add(o){this.items.push(o)}}}
c.clientWidth=900;c.clientHeight=690
const document={getElementById:id=>nodes[id]??={}},window={},devicePixelRatio=1,Option=function(name){this.name=name},requestAnimationFrame=()=>{}
let src=fs.readFileSync(__dirname+'/Pine-Ridge-Valley.html','utf8').split('<script>')[1].split('</script>')[0]
eval(src+'\ndraw();fs.writeFileSync("/tmp/atlas310.png",canvas.toBuffer("image/png"));assert(names.length===81);for(let name of names){list.value=name;list.onchange();assert(Number.isFinite(x+y+z))};el("full").onclick();draw();console.log(el("status").textContent)')
