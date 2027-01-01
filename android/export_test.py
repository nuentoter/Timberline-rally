"""Exercise the generated saveDownloads instructions against a memory provider."""
import sys,pack
def capture(frame,event,arg):
 if frame.f_code is pack.dex.__code__ and event=='return': globals().update({k:frame.f_locals[k] for k in ('d','methods','strings','handler1')})
sys.setprofile(capture)
pack.dex()
sys.setprofile(None)
def run(mode):
 r=[None]*10+['context','sample'*150000 if mode!='empty' else '']
 pc=0; saved=None; published=deleted=False
 while True:
  v=d[pc];op=v&255;a=(v>>8)&15;b=v>>12;dest=v>>8;pc+=1
  if op==18:r[a]=b if b<8 else b-16
  elif op==26:r[dest]=strings[d[pc]];pc+=1
  elif op==34:r[dest]={};pc+=1
  elif op==33:r[a]=len(r[b])
  elif op==35:r[a]=bytearray(r[b]);pc+=1
  elif op==7:r[a]=r[b]
  elif op in (10,12):r[dest]=value
  elif op==13:r[dest]='error'
  elif op in (51,56):pc+=d[pc]-2 if (r[a]!=r[b] if op==51 else not r[dest]) else 1
  elif op==40:pc+=dest-1
  elif op==15:
   assert bool(r[dest])==published==(mode=='ok')
   assert deleted==(mode in ('bad','short','extra','publish'))
   return
  elif op in (110,112,113):
   _,name,(_,types)=methods[d[pc]];args=d[pc+1]+(a<<16);pc+=2
   x=[r[args>>(4*i)&15] for i in range(b)]
   assert len(x)==len(types)+(op!=113)
   if name=='getBytes':value=x[0].encode()
   elif name=='getContentResolver':value='resolver'
   elif name=='getContentUri':value='downloads'
   elif name=='put':x[0][x[1]]=x[2]
   elif name=='clear':x[0].clear()
   elif name=='insert':
    assert x[:2]==['resolver','downloads'] and x[2]['is_pending']=='1'
    value='file' if mode!='null' else None
   elif name in ('openInputStream','openOutputStream'):assert x==['resolver','file'];value='stream'
   elif name=='write':saved=x[1]
   elif name=='readFully':
    if mode=='short':pc=handler1
    else:
     x[1][:]=saved
     if mode=='bad':x[1][0]=0
   elif name=='read':value=1 if mode=='extra' else -1
   elif name=='equals':value=x[0]==x[1]
   elif name=='update':
    assert x==['resolver','file',{'is_pending':'0'},0,0]
    published=value=mode!='publish'
   elif name=='delete':assert x==['resolver','file',0,0];deleted=True
   else:assert name in ('<init>','close')
  else:raise AssertionError(op)
for mode in ('ok','empty','bad','extra','short','publish','null'):run(mode)
print('Seven simulated provider paths passed')
