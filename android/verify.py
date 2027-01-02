import struct,zipfile,hashlib,zlib,sys
from cryptography import x509
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives import hashes,serialization
data=open(sys.argv[1],'rb').read()
def val(buf,p=0,n=4):return int.from_bytes(buf[p:p+n],'little')
def split(b):
 out=[]
 while b:
  n=val(b);assert len(b)>=4+n
  out.append(b[4:4+n]);b=b[4+n:]
 return out
end=data[-22:];cd=val(end,16)
assert data[cd-16:cd]==b'APK Sig Block 42'
size=val(data,cd-24,8);start=cd-8-size
assert val(data,start,8)==size
assert val(data,start+16)==0x7109871a
signers,=split(data[start+20:cd-24]);entry,=split(signers)
info,sigs,pub=split(entry);sig,=split(sigs);digs,certs,attr=split(info)
cert,=split(certs);key=x509.load_der_x509_certificate(cert).public_key()
assert pub==key.public_bytes(serialization.Encoding.DER,serialization.PublicFormat.SubjectPublicKeyInfo)
assert val(sig)==259
key.verify(split(sig[4:])[0],info,padding.PKCS1v15(),hashes.SHA256())
parts=[data[:start],data[cd:-22],end[:16]+struct.pack('<I',start)+end[20:]]
sha=lambda x:hashlib.sha256(x).digest()
# APK v2 splits each section separately into chunks of at most 1 MiB.
blocks=[]
for part in parts:
 for offset in range(0,len(part),1<<20):
  chunk=part[offset:offset+(1<<20)]
  blocks.append(sha(b'\xa5'+struct.pack('<I',len(chunk))+chunk))
assert split(split(digs)[0][4:])[0]==sha(b'\x5a'+struct.pack('<I',len(blocks))+b''.join(blocks))
archive=zipfile.ZipFile(sys.argv[1]);assert not archive.testzip()
dex=archive.read('classes.dex')
assert hashlib.sha1(dex[32:]).digest()==dex[12:32] and zlib.adler32(dex[12:])==val(dex,8)
assert val(dex,32)==len(dex)
a=archive.read('AndroidManifest.xml');assert val(a,4)==len(a)
p=8;stack=[]
while p<len(a):
 tag,hs,n=struct.unpack_from('<HHI',a,p)
 assert n>=8 and n%4==0
 if tag==1:
  strings=[]
  for j in range(val(a,p+8)):
   k=p+val(a,p+20)+val(a,p+28+j*4)
   strings.append(a[k+2:k+2+2*val(a,k,2)].decode('utf-16le'))
 if tag==258:
  name=strings[val(a,p+20)];stack.append(name);attrs={}
  for i in range(val(a,p+28,2)):
   k=p+36+i*20
   value=val(a,k+16);attrs[strings[val(a,k+4)]]=strings[value] if a[k+15]==3 else value
  print(name,attrs)
 if tag==259:assert strings[val(a,p+20)]==stack.pop()
 p+=n
assert p==len(a) and not stack
print('APK v2 signature, content digest, archive CRC, DEX checksums and manifest structure OK')
