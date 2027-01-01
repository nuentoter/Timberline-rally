from struct import unpack_from as read
from zipfile import ZipFile
from pathlib import Path
import json,math,sys
def records(layer):
 z=ZipFile(Path(sys.argv[1] if len(sys.argv)>1 else '/tmp')/(layer+'.zip'))
 db,sh=[z.read(next(f for f in z.namelist() if f.endswith(ext))) for ext in ['.dbf','.shp']]
 n,start,size=read('<IHH',db,4)
 fields=[(db[j:j+11].split(b'\0')[0].decode(),db[j+16]) for j in range(32,start-1,32)]
 k=100
 for i in range(n):
  length=read('>i',sh,k+4)[0]*2
  a=k+8;k=a+length
  if length<44:continue
  x,y,X,Y,np,nv=read('<4dii',sh,a+4)
  if X< -68.045 or x> -67.89 or Y<47.135 or y>47.21:continue
  j=start+i*size+1;d={}
  for f,w in fields:
   d[f]=db[j:j+w].strip().decode('latin1');j+=w
  inds=list(read('<%di'%np,sh,a+44))+[nv]
  for u,v in zip(inds,inds[1:]):
   yield d,[read('<dd',sh,a+44+4*np+16*r) for r in range(u,v)]
from shapely.geometry import LineString,Polygon,box
from collections import defaultdict
origin=(-67.976,47.185)
scale=(75820,-111180)
W,H=4800,5400
def project(p):return tuple((v-o)*s for v,o,s in zip(p,origin,scale))
def coords(g):
 return [[round(x,2),round(y,2)] for x,y in (g.exterior.coords if g.geom_type=='Polygon' else g.coords)]
def clip(g,t):
 r=g.intersection(box(0,0,W,H))
 if not r.is_empty:
  for part in getattr(r,'geoms',[r]):
   if part.geom_type==t:yield coords(part)
roads=[];water=[];rail=[];stream=[]
for d,p in records('EDGES'):
 typ=d['MTFCC']
 if typ not in ['S1200','S1400','S1500','R1011','H3010']:continue
 for pts in clip(LineString(list(map(project,p))),'LineString'):
  if typ[0]=='S':roads.append([d['FULLNAME'],typ,int(d['TLID']),pts])
  elif typ[0]=='R':rail.append(pts)
  else:stream.append(pts)
for d,p in records('AREAWATER'):
 geom=Polygon(list(map(project,p)))
 if not geom.is_valid:geom=geom.buffer(0)
 water.extend(clip(geom,'Polygon'))
adj=defaultdict(set)
for name,t,i,p in roads:
 a,b=tuple(p[0]),tuple(p[-1])
 adj[a].add(b);adj[b].add(a)
todo=set(adj);groups=[]
while todo:
 visited=set();stack=[todo.pop()]
 while stack:
  n=stack.pop()
  if n not in visited:visited.add(n);stack.extend(adj[n]-visited)
 todo-=visited;groups.append(visited)
groups.sort(key=len,reverse=True)
def subset(g):return [r for r in roads if tuple(r[3][0]) in g]
for g in groups[:10]:print(len(g),sorted(set(r[0] for r in subset(g)))[:6])
detached=[r for r in roads if tuple(r[3][0]) not in groups[0]];roads=subset(groups[0])
for n in ['Main St','State St','Freight Yard Dr','Park St','Ferry St','Produce Dr','Violette St','Bridge St','Watermill Rd','Poplar St','School Dr','Champlain St','Lincoln St']:
 pts=[q for name,t,i,p in roads if name==n for q in (p[0],p[-1])]
 if pts:print(n,len(pts),min(pts,key=lambda p:p[1]),max(pts,key=lambda p:p[1]))
print(len(roads),len(set(r[0] for r in roads if r[0])),round(sum(LineString(r[3]).length for r in roads)),len(water),len(rail),len(stream))
Path('survey.json').write_text(json.dumps(dict(origin=origin,scale=scale,width=W,height=H,detached=detached,roads=roads,water=water,rail=rail,streams=stream),separators=(',',':')))
# Derived building overlay, ODbL 1.0. Keep separate from the road data.
z=ZipFile(Path(sys.argv[1] if len(sys.argv)>1 else '/tmp')/'buildings.zip')
buildings=[]
for row in z.open(next(n for n in z.namelist() if n.endswith('.geojson'))):
 if b'47.1' not in row or b'-67.9' not in row:continue
 for p in json.loads(row.strip().rstrip(b','))['geometry']['coordinates'][:1]:
  x,y=project(p[0])
  if 0<x<W and 0<y<H:buildings.append(coords(Polygon(list(map(project,p)))))
print('buildings',len(buildings))
Path('buildings.json').write_text(json.dumps(buildings,separators=(',',':')))
