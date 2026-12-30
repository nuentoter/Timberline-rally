#define main originalMain
#include "rally.cpp"
#undef main
int main(){
 for(int stage=0;stage<3;stage++) {
 st=stage; course(); cerr<<lengthM<<"\n";
 for(int row=0;row<7;row++){
 memset(pix,0,sizeof pix);
 for(int col=0;col<5;col++){
 int i=row*5+col;
 P ctr={96.f+192*col,110};
 if(i<31)racer(ctr,35,(i-15)*.065f,st,0);
 else fir({ctr.x,189},184,i*5317,colors[st]);}
 for(int j=0;j<192;j++)for(auto c:pix[j]){if(c)c|=0xff000000;fwrite(&c,4,1,stdout);}
 }}
}
