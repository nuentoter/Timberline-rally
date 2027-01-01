from pathlib import Path
root=Path(__file__).resolve().parent
p=root.parent/'assets/game.js'
s=p.read_text()
js=(root/'valley.js').read_text().replace('__SURVEY__',(root/'survey.json').read_text()).replace('__ROOFS__',(root/'buildings.json').read_text())
p.write_text(s[:s.index('// BEGIN VALLEY')]+'// BEGIN VALLEY\n'+js+'// END VALLEY'+s.split('// END VALLEY',1)[1])
atlas=(root/'atlas.html').read_text().replace('__RENDER__',js[js.index('function tracePath'):js.index('function valleyLoad')])
(root/'Pine-Ridge-Valley.html').write_text(atlas.replace('__SURVEY__',(root/'survey.json').read_text()).replace('__ROOFS__',(root/'buildings.json').read_text()))
