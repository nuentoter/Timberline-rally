
// Logical coordinates for menus, full resolution for triangles and text.
constexpr int W=480,H=270,X=240,R=960,B=540;
U pix[B][R];
constexpr U ink=0x101f28,white=0xfff8e7,gold=0xffad39,red=0xff4827,teal=0x68edce,gray=0xb8c7c8;
U mixc(U a,U b,int t){
 t=clamp(t,0,256);
 return (((a&0xff00ff)*(256-t)+(b&0xff00ff)*t)>>8&0xff00ff) | (((a&65280)*(256-t)+(b&65280)*t)>>8&65280);
}
U hash1(U x){x^=x>>16;x*=0x7feb352d;x^=x>>15;x*=0x846ca68b;return x^(x>>16);}
void box(int x,int y,int w,int h,U c){
 int l=max(0,x*2),r=min(R,(x+w)*2);
 if(l>=r)return;
 for(int j=max(0,y*2);j<min(B,(y+h)*2);j++)fill(pix[j]+l,pix[j]+r,c);
}
#include "type.h"
const unsigned char *glyph[5][91];
void fontInit(){
 auto p=letters;
 for(auto &row:glyph)for(int k=33;k<=90;k++){row[k]=p;p+=4+p[2]*p[3];}
}
void label(int x,int y,string s,U c=white,int z=1,int align=0,bool italic=false){
 int widths[]={10,19,28,38,57},height[]={14,27,41,55,84},w=widths[z-1];
 int len=0;
 for(char a:s)len+=a==' '?w*2/3:glyph[z-1][int(a)][2]+(z==1?2:1);
 x=x*2-len*align/2;y=2*y+height[z-1];
 for(char a:s){
 if(a==' '){x+=w*2/3;continue;}
 auto data=glyph[z-1][int(a)];int top=y+data[1]-112;
 for(int j=0;j<data[3];j++)if(unsigned(top+j)<B)for(int i=0;i<data[2];i++)if(unsigned(x+i)<R){
 auto &v=pix[top+j][x+i];v=mixc(v,c,data[4+j*data[2]+i]);}
 x+=data[2]+(z==1?2:1);}
}
struct P{float x,y;
 P operator+(P b)const{return {x+b.x,y+b.y};}
 P operator-(P b)const{return {x-b.x,y-b.y};}
 P operator*(float f)const{return {x*f,y*f};}
};
bool low=false,fast=false;
void tri(P a,P b,P c,U col){
 if((a.x<0&&b.x<0&&c.x<0)||(a.x>=R&&b.x>=R&&c.x>=R))return;
 if(fast){a=a*.5f;b=b*.5f;c=c*.5f;}
 if(a.y>b.y)swap(a,b);
 if(b.y>c.y)swap(b,c);
 if(a.y>b.y)swap(a,b);
 int start=max(0,int(ceilf(a.y))),end=min(fast?B/2:B,int(ceilf(c.y)));
 if(start>=end)return;
 float d=(c.x-a.x)/(c.y-a.y);
 auto half=[&](P u,P v,int first,int last){
 if(first>=last)return;
 float e=(v.x-u.x)/(v.y-u.y),x=a.x+(first-a.y)*d,f=u.x+(first-u.y)*e;
 for(int y=first;y<last;y++,x+=d,f+=e){
 int l=max(0,int(min(x,f))),r=min(fast?R/2:R,int(max(x,f))+1);
 if(l>=r)continue;
 if(col<0x1000000)fill(pix[y]+l,pix[y]+r,col);
 else for(int i=l;i<r;i++){auto &k=pix[y][i];k=mixc(k,col,col>>24);}
 }};
 int mid=clamp(int(ceilf(b.y)),start,end);
 half(a,b,start,mid);half(b,c,mid,end);
}
void quad(P a,P b,P c,P d,U col){tri(a,b,c,col);tri(c,d,a,col);}
void stroke(P a,P b,float w,U col){
 P q=b-a;float f=w/sqrtf(.01f+q.x*q.x+q.y*q.y);P v={-q.y*f,q.x*f};
 quad(a-v,a+v,b+v,b-v,col);
}

