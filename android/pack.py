"""Build a small single-Activity WebView host and sign the APK with v2."""
import struct,hashlib,zlib,zipfile,os,io,sys
from pathlib import Path
from cryptography.hazmat.primitives.asymmetric import rsa,padding
from cryptography.hazmat.primitives import hashes,serialization as ser
from cryptography import x509
from cryptography.x509.oid import NameOID
import datetime
def u(*v):return struct.pack('<'+'I'*len(v),*v)
def h(*v):return struct.pack('<'+'H'*len(v),*v)
def align(v):return v+b'\0'*(-len(v)%4)
def leb(n):return bytes([n]) if n<128 else bytes([128|(n&127)])+leb(n>>7)
pkg='com.nuentoter.timberline'
def manifest():
 ns='http://schemas.android.com/apk/res/android'
 ids={'theme':0x1010000,'label':0x1010001,'name':0x1010003,'exported':0x1010010,'screenOrientation':0x101001e,'configChanges':0x101001f,'minSdkVersion':0x101020c,'targetSdkVersion':0x1010270,'versionCode':0x101021b,'versionName':0x101021c,'allowBackup':0x1010280,'hardwareAccelerated':0x10102d3}
 strings=list(ids)
 def idx(s):
  if s not in strings:strings.append(s)
  return strings.index(s)
 nil=0xffffffff
 def chunk(k,sz,p):return h(k,sz)+u(len(p)+8)+p
 def xml(k,p):return chunk(k,16,u(1,nil)+p)
 def tag(name,attrs={},nested=b''):
  body=b''
  for key,val in sorted(attrs.items(),key=lambda j:ids.get(j[0],0)):
   kind=3 if isinstance(val,str) else 18 if isinstance(val,bool) else 1 if key=='theme' else 16
   n=idx(val) if kind==3 else (nil if val is True else int(val))
   body+=u(idx(ns) if key in ids else nil,idx(key),n if kind==3 else nil,8+(kind<<24),n)
  base=u(nil,idx(name))
  return xml(258,base+h(20,20,len(attrs),0,0,0)+body)+nested+xml(259,base)
 nsid=u(idx('android'),idx(ns))
 filt=tag('intent-filter',{},tag('action',{'name':'android.intent.action.MAIN'})+tag('category',{'name':'android.intent.category.LAUNCHER'}))
 act=tag('activity',{'name':'.Rally','exported':True,'screenOrientation':6,'configChanges':0x4a0},filt)
 app=tag('application',{'theme':0x01030007,'label':'Timberline Rally','allowBackup':False,'hardwareAccelerated':True},act)
 tree=tag('manifest',{'package':pkg,'versionCode':300,'versionName':'3.0.0'},tag('uses-sdk',{'minSdkVersion':26,'targetSdkVersion':35})+app)
 raw=b'';offset=[]
 for s in strings:
  offset.append(len(raw));raw+=h(len(s))+s.encode('utf-16le')+h(0)
 pool=chunk(1,28,u(len(strings),0,0,28+4*len(strings),0)+u(*offset)+align(raw))
 return chunk(3,8,pool+chunk(384,8,u(*ids.values()))+xml(256,nsid)+tree+xml(257,nsid))

def dex():
 A='Landroid/app/Activity;';C='L'+pkg.replace('.','/')+'/Rally;'
 W='Landroid/webkit/WebView;';S='Landroid/webkit/WebSettings;';V='Landroid/view/View;'
 B='Landroid/os/Bundle;';T='Ljava/lang/String;';url='file:///android_asset/index.html'
 methods=[]
 def method(cls,name,ret='V',*args):
  m=(cls,name,(ret,args));methods.append(m);return m
 init=method(C,'<init>');sup=method(A,'<init>')
 create=method(C,'onCreate','V',B);parent=method(A,'onCreate','V',B)
 new=method(W,'<init>','V','Landroid/content/Context;')
 setting=method(W,'getSettings',S)
 js=method(S,'setJavaScriptEnabled','V','Z');dom=method(S,'setDomStorageEnabled','V','Z')
 screen=method(V,'setKeepScreenOn','V','Z');ui=method(V,'setSystemUiVisibility','V','I')
 content=method(A,'setContentView','V',V);load=method(W,'loadUrl','V',T)
 def short(p):return ''.join(t[0] for t in (p[0],*p[1]))
 types=sorted({t for c,n,(r,args) in methods for t in (c,r,*args)})
 strings=sorted({url,*types,*[n for c,n,p in methods],*[short(p) for c,n,p in methods]})
 ti=types.index;si=strings.index
 protos=sorted({p for c,n,p in methods},key=lambda p:(ti(p[0]),list(map(ti,p[1]))))
 methods.sort(key=lambda m:(ti(m[0]),si(m[1]),protos.index(m[2])))
 mi=methods.index
 def call(op,m,*args):return [op+(len(args)<<12),mi(m),sum(v<<(4*i) for i,v in enumerate(args))]
 codes={init:(1,1,call(0x70,sup,0)+[14]),
 create:(5,2,call(0x6f,parent,3,4)+[0x22,ti(W)]+call(0x70,new,0,3)+call(0x6e,setting,0)+[0x010c,0x1212]+call(0x6e,js,1,2)+call(0x6e,dom,1,2)+call(0x6e,screen,0,2)+[0x0213,5894]+call(0x6e,ui,0,2)+call(0x6e,content,3,0)+[0x021a,si(url)]+call(0x6e,load,0,2)+[14])}
 so=112;to=so+4*len(strings);po=to+4*len(types);mo=po+12*len(protos);co=mo+8*len(methods);do=co+32
 data=b'';maps=[(0,1,0),(1,len(strings),so),(2,len(types),to),(3,len(protos),po),(5,len(methods),mo),(6,1,co)]
 def here():return do+len(data)
 offsets=[];maps.append((0x2002,len(strings),here()))
 for s in strings:offsets.append(here());data+=leb(len(s))+s.encode()+b'\0'
 data=align(data);argsOff={():0}
 for r,args in protos:
  if args not in argsOff:
   argsOff[args]=here();data+=align(u(len(args))+h(*map(ti,args)))
 maps.append((0x1001,len(argsOff)-1,min(x for x in argsOff.values() if x)))
 maps.append((0x2001,2,here()));enc=b''
 for m,(regs,ins,code) in codes.items():
  enc+=leb(mi(m))+leb(0x10001 if m==init else 4)+leb(here())
  data+=align(h(regs,ins,2,0)+u(0,len(code))+h(*code))
 cl=here();maps.append((0x2000,1,cl));data=align(data+b'\0\0\1\1'+enc)
 mp=here();maps.append((0x1000,1,mp));data+=u(len(maps))+b''.join(u(*a) for a in maps)
 hdr=u(here(),112,0x12345678,0,0,mp,len(strings),so,len(types),to,len(protos),po,0,0,len(methods),mo,1,co,len(data),do)
 body=hdr+u(*offsets)+u(*map(si,types))+b''.join(u(si(short(p)),ti(p[0]),argsOff[p[1]]) for p in protos)
 body+=b''.join(h(ti(c),protos.index(p))+u(si(n)) for c,n,p in methods)
 body+=u(ti(C),1,ti(A),0,0xffffffff,0,cl,0)+data
 assert len(body)+32==here()
 body=hashlib.sha1(body).digest()+body
 return b'dex\n035\0'+u(zlib.adler32(body))+body

def lp(v):return u(len(v))+v
def digest(parts):
 chunks=[hashlib.sha256(b'\xa5'+lp(b[i:i+1048576])).digest() for b in parts for i in range(0,len(b),1048576)]
 return hashlib.sha256(b'\x5a'+u(len(chunks))+b''.join(chunks)).digest()
def sign(raw,keyfile):
 if keyfile.exists():key=ser.load_pem_private_key(keyfile.read_bytes(),None)
 else:
  key=rsa.generate_private_key(65537,2048)
  with open(os.open(keyfile,os.O_WRONLY|os.O_EXCL|os.O_CREAT,0o600),'wb') as f:f.write(key.private_bytes(ser.Encoding.PEM,ser.PrivateFormat.PKCS8,ser.NoEncryption()))
 name=x509.Name([x509.NameAttribute(NameOID.COMMON_NAME,'Timberline Rally Android Test')])
 cert=x509.CertificateBuilder().subject_name(name).issuer_name(name).serial_number(201).public_key(key.public_key()).not_valid_before(datetime.datetime(2024,1,1)).not_valid_after(datetime.datetime(2054,1,1)).sign(key,hashes.SHA256()).public_bytes(ser.Encoding.DER)
 e=raw[-22:];start=int.from_bytes(e[16:20],'little')
 d=digest([raw[:start],raw[start:-22],e]);alg=u(0x103)
 info=lp(lp(alg+lp(d)))+lp(lp(cert))+lp(b'')
 sig=key.sign(info,padding.PKCS1v15(),hashes.SHA256())
 pub=key.public_key().public_bytes(ser.Encoding.DER,ser.PublicFormat.SubjectPublicKeyInfo)
 value=lp(lp(lp(info)+lp(lp(alg+lp(sig)))+lp(pub)))
 q=lambda n:struct.pack('<Q',n)
 pair=q(len(value)+4)+u(0x7109871a)+value
 size=q(len(pair)+24);block=size+pair+size+b'APK Sig Block 42'
 return raw[:start]+block+raw[start:-6]+u(start+len(block))+raw[-2:]
if __name__=='__main__':
 stream=io.BytesIO()
 with zipfile.ZipFile(stream,'w',8) as z:
  z.writestr('AndroidManifest.xml',manifest());z.writestr('classes.dex',dex())
  import base64
  index=Path('assets/index.html').read_text()
  for p in sorted(Path('assets').glob('*')):
   if p.suffix=='.ttf':index=index.replace(p.name,'data:font/ttf;base64,'+base64.b64encode(p.read_bytes()).decode())
   elif p.name!='index.html':z.write(p)
  z.writestr('assets/index.html',index)
 Path('Timberline-Rally-3.0.0.apk').write_bytes(sign(stream.getvalue(),Path(sys.argv[1])))

