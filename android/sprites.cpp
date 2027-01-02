// Nineteen cars, 16 headings (mirrored at runtime) per car, followed by three sets of four trees.
// Scale the packed BGRA output to 1632x2040 for Android.
#define main originalMain
#include "rally.cpp"
#undef main
int main(){
 for(int row=0;row<20;row++){
  vector<U> band(3072*192);
  for(int col=0;col<16;col++){
   int i=row*16+col;
   if(i>=316)break;
   memset(pix,0,sizeof pix);
   if(i<304)racer({96,110},i>=208?26:35,-(i%16)*.065f,i/16,false);
   else fir({96,189},184,(31+(i-304)%4)*5317,colors[(i-304)/4]);
   for(int y=0;y<192;y++)for(int x=0;x<192;x++)
    if(U c=pix[y][x])band[y*3072+192*col+x]=c|0xff000000;
  }
  fwrite(band.data(),4,band.size(),stdout);
 }
}
