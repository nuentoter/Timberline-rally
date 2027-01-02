// Twenty-five cars, 16 headings (mirrored at runtime) per car, followed by three sets of four trees.
// Scale the packed BGRA output to 2016x1920 for Android.
#define main originalMain
#include "rally.cpp"
#undef main
int main(){
 for(int row=0;row<20;row++){
  vector<U> band(4032*192);
  for(int col=0;col<21;col++){
   int i=row*21+col;
   if(i>=412)break;
   memset(pix,0,sizeof pix);
   if(i<400)racer({92,110},i>=208&&i<304?24:31,-(i%16)*.065f,i/16,false);
   else fir({96,189},184,(31+(i-400)%4)*5317,colors[(i-400)/4]);
   for(int y=0;y<192;y++)for(int x=0;x<192;x++)
    if(U c=pix[y][x])band[y*4032+192*col+x]=c|0xff000000;
  }
  fwrite(band.data(),4,band.size(),stdout);
 }
}
