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
VERSION='3.1.5'
CODE=315
def manifest():
 ns='http://schemas.android.com/apk/res/android'
 ids={'theme':0x1010000,'label':0x1010001,'name':0x1010003,'exported':0x1010010,'authorities':0x1010018,'grantUriPermissions':0x101001b,'screenOrientation':0x101001e,'configChanges':0x101001f,'minSdkVersion':0x101020c,'targetSdkVersion':0x1010270,'versionCode':0x101021b,'versionName':0x101021c,'allowBackup':0x1010280,'hardwareAccelerated':0x10102d3}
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
 provider=tag('provider',{'name':'.Rally$UpdateProvider','authorities':pkg+'.updates','exported':False,'grantUriPermissions':True})
 permissions=b''.join(tag('uses-permission',{'name':'android.permission.'+p}) for p in ['INTERNET','REQUEST_INSTALL_PACKAGES'])
 app=tag('application',{'theme':0x01030007,'label':'Timberline Rally','allowBackup':False,'hardwareAccelerated':True},act+provider)
 tree=tag('manifest',{'package':pkg,'versionCode':CODE,'versionName':VERSION},tag('uses-sdk',{'minSdkVersion':26,'targetSdkVersion':35})+permissions+app)
 raw=b'';offset=[]
 for s in strings:
  offset.append(len(raw));raw+=h(len(s))+s.encode('utf-16le')+h(0)
 pool=chunk(1,28,u(len(strings),0,0,28+4*len(strings),0)+u(*offset)+align(raw))
 return chunk(3,8,pool+chunk(384,8,u(*ids.values()))+xml(256,nsid)+tree+xml(257,nsid))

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
  z.writestr('AndroidManifest.xml',manifest());z.writestr('classes.dex',Path('classes.dex').read_bytes())
  import base64
  index=Path('assets/index.html').read_text()
  for p in sorted(Path('assets').glob('*')):
   if p.suffix=='.ttf':index=index.replace(p.name,'data:font/ttf;base64,'+base64.b64encode(p.read_bytes()).decode())
   elif p.name=='game.js':
    # Keep the desktop harness and portable viewer self-contained. On
    # Android, leave the survey arrays out of the initial JavaScript.
    js=p.read_text()
    data=[]
    for key in ('VB','roofs'):
     start=js.index('const '+key+'=')
     end=js.index('\n',start)
     data.append(js[start:end].split('=',1)[1])
     js=js[:start]+'let '+key+js[end:]
    z.writestr('assets/valley-data.js','window.valleyData=['+','.join(data)+'];')
    z.writestr('assets/game.js','(function(){\n'+js+'\n})();')
   elif p.name!='index.html':z.write(p)
  z.writestr('assets/index.html',index)
 import json
 apk=sign(stream.getvalue(),Path(sys.argv[1]))
 Path(f'Timberline-Rally-{VERSION}.apk').write_bytes(apk)
 Path('update.json').write_text(json.dumps(dict(version=VERSION,code=CODE,sha256=hashlib.sha256(apk).hexdigest()),indent=2)+chr(10))
