from pathlib import Path
import base64
def embedded(name,mime):
 return 'data:'+mime+';base64,'+base64.b64encode(Path('assets/'+name).read_bytes()).decode()
js=Path('assets/game.js').read_text().split('cv.onpointerdown=')[0]
full=Path('assets/game.js').read_text()
js+=full[full.index('// Alder Falls. Metres'):full.rindex('requestAnimationFrame(frame)')]
js=js.replace("atlas.src='models.png'","atlas.src='"+embedded('models.png','image/png')+"'").replace("if(county)markers()","").replace("if(!county&&(chain>1||receipt>0))scoreHud()","")
js=js.replace("try{save=JSON.parse(localStorage.getItem('timberlineSim1')||'{}')}catch(e){storage=false}","").replace("function persist(){","function persist(){return;")
html=Path('viewer.html').read_text().replace('/*GAME*/',js).replace('FONTB',embedded('BarlowCondensed_700Bold.ttf','font/ttf')).replace('FONTI',embedded('BarlowCondensed_700Bold_Italic.ttf','font/ttf'))
Path('Timberline-Replay.html').write_text(html)
