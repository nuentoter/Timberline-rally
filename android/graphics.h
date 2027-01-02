
// Body sections are in metres, front along +y.
void racer(P origin,float scale,float angle,int k,bool stop,U finish=0){
 struct Body {float tail,width,nose,height,back;U color;};
 static constexpr Body bodies[]={
  {-1.85,1,1,1.50,-1.39,0xd75232},{-2.12,1,1,1.43,-.82,0x326ba5},
  {-2.34,1,1,1.29,-.59,0xd99636},{-1.60,.85,.86,1.56,-1.16,0x63c5ad},
  {-2.22,.96,1.06,1.44,-.87,0x9b475d},{-2.47,1,1.07,1.55,-2.00,0xb3c1c9},
  {-2.56,1.03,1.12,1.71,-.38,0x276455},{-1.94,1.04,.94,1.85,-1.48,0xe7b050},
  {-2.10,.97,1.02,1.42,-1.62,0x278ed6},{-2.54,1.04,1.15,1.47,-1.02,0x463348},
  {-2.29,.97,1.09,1.49,-1.11,0xe8e1c8},{-2.66,1.05,1.10,1.84,-2.20,0x846345},
  {-2.11,1.0,1.02,1.57,-1.56,0x95c344},
  {-2.25,1,1.08,1.65,-1.77,0x568b80},{-2.64,1.08,1.21,1.84,-2.18,0x374f78},
  {-3.01,1.1,1.36,1.92,-1.03,0xbd4538},{-3.31,1.15,1.43,1.98,-.52,0xe9ae47},
  {-2.71,1.05,1.24,2.16,-2.29,0xe8e4d2},{-2.49,1.08,1.15,1.92,-2.04,0x81864e},
  {-1.83,.88,.94,1.21,-.57,0xf6b829},{-2.39,1.03,1.19,1.32,-.96,0x155861},
  {-2.18,1.03,1,1.18,-.41,0xe34527},{-2.44,1.02,1.13,1.42,-1.28,0xb1c7df},
  {-2.14,.98,1.02,1.33,-.83,0x9956d0},{-1.95,.97,1,1.19,-.75,0xc8e33f}};
 auto body=bodies[k];
 float sn=sinf(angle),cs=cosf(angle),tail=body.tail;
 auto at=[&](float x,float y,float z){
  x*=body.width;if(y>0)y*=body.nose;
  return origin+P{x*cs+y*sn,(x*sn-y*cs)*.642788f-z*.766044f}*scale;};
 U paint=finish?finish:body.color,light=mixc(paint,white,68),dark=mixc(paint,ink,86);
 U trim=mixc(paint,ink,130),black=0x0f1821;
 auto panel=[&](float x,float y,float w,float d,float z,U c){
 quad(at(x,y,z),at(x+w,y,z),at(x+w,y+d,z),at(x,y+d,z),c);};
 auto rear=[&](float x,float y,float z,float w,float h,U c){
 quad(at(x,y,z),at(x+w,y,z),at(x+w,y,z+h),at(x,y,z+h),c);};
 panel(-1,tail-.22,2.3,4.5,0,0x750f1422);
 panel(-1,tail,2,2.1-tail,0,black);
 for(int s:{1,-1}){
 for(float yy:{tail+.47f,1.42f}){
 float x=s*1.02f;
 P a=at(x,yy,.36);
 for(int j=0;j<12;j++){
 auto wheel=[&](float t,float rad){return at(x,yy+cosf(t)*rad,.36f+sinf(t)*rad);};
 float t=j*.523599f;
 tri(a,wheel(t,.39),wheel(t+.524,.39),black);
 tri(a,wheel(t,.25),wheel(t+.524,.25),j%2?gray:white);
 tri(a,wheel(t,.12),wheel(t+.524,.12),ink);}}
 quad(at(s,tail,.27),at(s,2,.27),at(s*.94,2,.84),at(s*.94,tail,.89),s*sn>0?dark:paint);
 quad(at(s,tail,.34),at(s,2,.34),at(s,2,.49),at(s,tail,.49),trim);}
 panel(-.96,tail,1.92,2-tail,.88,light);
 // Hood and cabin.
 for(float x:{-.74f,.72f})panel(x,1.29,.025,.64,.895,dark);
 float z=body.height,back=body.back;
 quad(at(-.89,1.28,.9),at(.89,1.28,.9),at(.72,.48,z),at(-.72,.48,z),0x254150);
 tri(at(-.85,1.24,.91),at(.48,1.24,.91),at(-.69,.54,z),0x547986);
 for(int s:{-1,1}){
 quad(at(s*.92,1.26,.89),at(s*.92,back-.33,.89),at(s*.72,back,z),at(s*.72,.48,z),black);
 panel(s*1.09-.12,.61,.24,.22,1.05,paint);
 stroke(at(s*.91,-.27,.9),at(s*.72,-.24,z),scale*.047,dark);}
 rear(-.99,tail,.21,1.98,.69,dark);
 rear(-.98,tail,.42,1.96,.36,black);
 rear(-.28,tail,.38,.56,.19,white);
 for(int j=0;j<6;j++)rear(-.23+j*.08,tail,.43,.045,.092,ink);
 rear(-.09,tail,.68,.18,.06,gray);
 for(float x:{-.92f,.42f}){
 rear(x,tail,.5,.5,.22,stop?0xff3a1e:0xb11225);
 rear(x,tail,.63,.5,.07,stop?white:0xff7751);}
 rear(-.87,tail,.15,1.74,.14,black);
 rear(.45,tail,.16,.23,.09,gray);
 quad(at(-.84,back-.37,.89),at(.84,back-.37,.89),at(.72,back,z),at(-.72,back,z),0x142332);
 tri(at(-.8,back-.34,.92),at(.2,back,z),at(-.7,back,z),0x335164);
 panel(-.73,back,1.46,.5-back,z,paint);
 // Body-colour roof, rain channels, high-mounted stop lamp.
 panel(-.68,back+.04,1.36,.41-back,z+.01,mixc(paint,white,25));
 for(float x:{-.71f,.67f})panel(x,back,.04,.5-back,z+.01,dark);
 rear(-.22,back-.015,z-.06,.44,.045,0x9c1520);
 if(k==19){
  // Open cockpit with twin headrests and a windscreen frame.
  panel(-.73,back,1.46,1.02,.96,black);
  for(float x:{-.57f,.2f}){
   panel(x,back+.1,.37,.49,1,0x78412d);
   rear(x,back+.06,1,.37,.23,0x3b2630);
   rear(x+.05,back+.04,1.22,.27,.12,black);
  }
  panel(-.76,.44,1.52,.07,z,gray);
 }else if(k==20){
  for(float x:{-.57f,.31f})panel(x,1.4,.26,.42,.91,trim);
  panel(-.61,back+.1,1.22,1.18,z+.02,0x253443);
  rear(-.9,tail,.73,1.8,.04,gray);
  rear(-.68,tail,.16,.23,.09,gray);
 }else if(k==21){
  for(int j=0;j<7;j++)panel(-.63,tail+.23+j*.15,1.26,.095,.93,black);
  for(float x:{-.93f,.71f})panel(x,tail+.12,.22,1.44,.98,dark);
  rear(-.26,tail,.14,.52,.12,gray);
 }else if(k==22){
  panel(-.7,back,1.4,.46-back,z+.03,0x203142);
  panel(-.63,back+.12,1.26,.24-back,z+.04,0x42576b);
  rear(-.92,tail,.62,1.84,.065,0xff4935);
  rear(.44,tail,.16,.26,.1,black);
 }else if(k==23||k==24){
  float h=k==24?1.29f:1.09f;
  for(float x:{-.64f,.58f})rear(x,tail+.1,.88,.06,h-.88,black);
  panel(-1,tail-.06,2,.25,h,k==24?black:dark);
  if(k==24){
   for(float x:{-.97f,.92f})panel(x,tail-.11,.06,.36,h+.06,trim);
   panel(-.68,back+.02,1.36,.44-back,z+.04,black);
   for(int j=-1;j<=1;j++)rear(j*.21-.03,tail,.13,.06,.2,black);
  }else rear(-.81,tail,.16,.29,.14,gray);
 }else if(k==13||k==14){
  for(float x:{-.69f,.61f})panel(x,back+.08,.08,.31-back,z+.05,black);
  panel(-.53,k==13?-.48:-1.56,1.06,k==13?.76:1.84,z+.03,0x233543);
  if(k==14)panel(-.54,-.48,1.08,.09,z+.04,trim);
  rear(-.87,tail,.74,1.74,.046,gray);
 }else if(k==17){
  // Enclosed delivery body with twin doors, hinges and reinforced roof.
  for(float x:{-.9f,.74f})rear(x,tail,.42,.16,1.31,0xb32020);
  rear(-.74,tail,.8,1.48,1.24,light);
  rear(-.018,tail,.8,.036,1.23,trim);
  rear(.1,tail,1.02,.16,.06,black);
  for(float x:{-.59f,-.31f,-.025f,.26f,.54f})panel(x,back+.15,.05,2.11,z+.02,gray);
  for(int s:{-1,1})quad(at(s*.92,-.35,.9),at(s*.92,back-.33,.9),at(s*.72,back,z),at(s*.72,-.35,z),dark);
 }else if(k==8){
  panel(-.77,back-.11,1.54,.16,z+.02,dark);
  panel(-.54,-.67,1.08,.88,z+.02,black);
  panel(-.49,-.60,.98,.76,z+.03,0x344659);
 }else if(k==9){
  rear(-.90,tail,.40,1.80,.038,gray);
  panel(-.86,tail+.04,1.72,.035,.89,gray);
  for(float x:{-.72f,.68f})panel(x,back,.04,.5-back,z+.03,gray);
  panel(-.58,-.28,1.16,.54,z+.03,black);
 }else if(k==10){
  panel(-.68,back+.04,1.36,.40-back,z+.02,0x273844);
  panel(-.65,-.32,1.30,.05,z+.03,black);
  rear(-.31,tail,.73,.62,.05,0x58cdda);
 }else if(k==11){
  for(float x:{-.65f,.59f})panel(x,back+.09,.06,2.44,z+.03,black);
  for(float x:{-.92f,.77f})rear(x,tail,.45,.15,.86,0xc93324);
  for(float x:{-.49f,-.24f,.01f,.26f})panel(x,back+.14,.035,2.17,z+.03,light);
  for(int s:{-1,1})stroke(at(s*.9,-1.38,.9),at(s*.72,-1.37,z),scale*.06,trim);
 }else if(k==12){
  panel(-.73,back,1.46,.5-back,z+.03,black);
  panel(-.61,back+.13,1.22,.24-back,z+.04,0x395463);
  tri(at(-.61,.24,z+.05),at(.57,.24,z+.05),at(-.61,-.62,z+.05),0x517485);
  rear(-.91,tail,.65,1.82,.055,0xff5a51);
  rear(.44,tail,.16,.26,.1,black);
 }else if(k==5){
  for(float x:{-.61f,.53f})panel(x,back+.06,.08,2.23,z+.09,black);
  for(float y:{-1.55f,.16f})panel(-.61,y,1.22,.068,z+.1,trim);
 }else if(k==6||k==15||k==16){
  float cab=back-.42f;
  panel(-.81,tail+.13,1.62,cab-tail-.13,.9,black);
  for(int j=0;j<7;j++)panel(-.72+j*.23,tail+.21,.054,cab-tail-.30,.92,0x314047);
  for(float x:{-.95f,.82f})panel(x,tail,.13,cab-tail,.98,trim);
  rear(-.86,tail,.68,1.72,.21,paint);
  rear(-.2,tail,.73,.4,.08,black);
  if(k==16){
   for(float x:{-.9f,.76f})panel(x,tail+.11,.14,2.17,1.06,gray);
   for(int i=-2;i<=2;i++)panel(i*.21,.28,.11,.1,z+.05,0xff872a);
  }
 }else if(k==7||k==18){
  panel(-.74,back,1.48,.5-back,z+.02,black);
  for(int j=0;j<5;j++)panel(-.57+j*.27,back+.12,.08,1.72,z+.03,0x34414a);
  if(k==18){
   for(float y:{-1.87f,-.36f})panel(-.86,y,1.72,.09,z+.08,gray);
   for(float x:{-.84f,.75f})panel(x,-1.95,.09,1.8,z+.09,gray);
  }
  for(float r:{.43f,.24f,.1f})for(int i=0;i<24;i++){
   auto rim=[&](float a){return at(cosf(a)*r,tail-.16,.82+sinf(a)*r);};
   tri(at(0,tail-.16,.82),rim(i*.2618),rim((i+1)*.2618),r==.24f?gray:black);
  }
 }else if(k==0||k==3){
  stroke(at(-.56,back-.31,.97),at(.2,back-.3,1),scale*.035,black);
 }else if(k==1){
  panel(-.48,-.24,.96,.58,z+.02,0x142637);
  panel(-.44,-.20,.88,.50,z+.03,0x294459);
  tri(at(-.44,.30,z+.04),at(.4,.3,z+.04),at(-.44,.07,z+.04),0x466478);
 }else if(k==2){
  panel(-.91,tail+.03,1.82,.065,.9,dark);
  rear(-.68,tail,.16,.23,.09,gray);
 }
}
void vehicle(int x,int y,int k,int z,int yaw,bool brake){
 racer({2.f*x,2.f*y-z*19.f},z*22.f,-.59f,k,brake);}
struct Palette{U turf,grass,dirt,rock,tree,sun,road,edge,shade;};
Palette colors[]={
 {0x899c52,0xbac56a,0xc88c51,0x747767,0x103e39,0x498154,0xde9b5e,0xfbc578,0x55213042},
 {0xb55a38,0xffab34,0xe48c3d,0x774d54,0x541e39,0xe44d21,0x464154,0xffdfb3,0x601f1539},
 {0xe4eff2,0xb7d6e6,0x86aec8,0x62859e,0x153551,0x47728a,0xa3c3d4,0xfaffff,0x55425890}};
void fir(P base,float h,U seed,Palette q){
 if(base.x<-h*.55||base.x>R+h*.55||base.y-h>B)return;
 U dark=mixc(q.tree,ink,seed%62),lit=mixc(q.sun,q.tree,seed%104);
 if(st==1&&seed%3==1){dark=0x96322b;lit=0xffb221;}
 P up={-.048f*h,-h},right={h*.26f,0};
 stroke(base,base+up*.56,h*.029,0x432f37);
 for(int j=0;j<3;j++){
 float w=(1-.235f*j)*( .87f+float(seed%21)/100);
 P p=base+up*(.19f+j*.211f),top=p+up*(.42f-j*.022f);
 P l=p-right*w,c=p+P{-.036f*h,h*.092f*w},r=p+right*w;
 tri(l,c,top,lit);tri(c,r,top,dark);
 tri(c,p+right*(w*.36f),top,mixc(lit,dark,152));
 if(st==2){
 P a=top+(l-top)*.77,b=top+(c-top)*.84,d=top+(r-top)*.71;
 tri(a,b,top,0xf6fbff);tri(b,d,top,0x87abcc);}
 }}
struct RoadPt{float x,y,a;};
float viewAngle(double p){return .205*cos(p*.009+st*2)-road(p+12)*8;}
void world(double p,double off){
 Palette q=colors[st];box(0,0,fast?W/2:W,fast?H/2:H,q.turf);
 float width=routes[st].width;
 // Follow the local tangent with a small cinematic offset.
 float cam=viewAngle(p);
 float anchor=480+off*8-cam*460;
 float bend[160]{},slope[160]{};
 int zero=int(p);
 float fraction=p-zero;
 for(int i=21;i<160;i++){
 float k=curve[min(9999,zero+i-20)];
 slope[i]=slope[i-1]+k;
 bend[i]=bend[i-1]+slope[i] *.89f;}
 for(int i=19;i>=0;i--){
 slope[i]=slope[i+1]-curve[max(0,zero+i-20)];
 bend[i]=bend[i+1]-slope[i]*.89f;}
 auto scale=[](float d){return 25.f/(1+.028f*d);};
 auto at=[&](int i,float x){
 float d=i-20-fraction,k=scale(d);
 return P{anchor+(x-float(off)+bend[i]+cam*d)*k,375-d*k*.675f};};
 auto band=[&](int i,float a,float b,float c,float d,U col){
 quad(at(i,a),at(i,b),at(i+1,d),at(i+1,c),col);};
 for(int i=97;i>=6;i--){
 int m=zero+i-20;U h=hash1(m);float n=(int(h%17)-8)*.018f;
 for(int s:{-1,1}){
 float w=s*width;
 
 for(int j=0;j<4;j++){
 U g=hash1(h+s*131+j*67);float x=w+s*(1+g%320*.08);
 tri(at(i,x),at(i+1,x+s*3),at(i+g%8,x+s*(g%11)),mixc(q.turf,g%2?q.grass:q.tree,25+g%66));}
 band(i,w,w+s*(.67+n),w,w+s*.62,mixc(q.dirt,q.turf,70));
 band(i,w,w-s*.3,w,w-s*.3,st==1&&abs(curve[max(0,m)])>.005&&m%6<3?red:q.edge);}
 float w=width-.23;
 band(i,-w,w,-w,w,q.road);
 for(int s:{-1,1}){
 float x=s*w;
 band(i,x,x-s*(.5+n),x,x-s*.56,mixc(q.road,q.edge,70));
 if(st==1)band(i,x-s*.47,x-s*.57,x-s*.47,x-s*.57,white);
 for(int j=0;j<2;j++){
 float r=s*(1.4f+j*1.75f);
 band(i,r,r+.42,r,r+.42,mixc(q.road,ink,st==2?15:9));}}
 if(st==1&&(m+20)%8<4)band(i,-.055,.055,-.055,.055,0xffc96d);
 for(int j=0;j<(fast?5:10);j++){
 U g=hash1(h+j);float x=(int(g%1000)-500)*w/500.f;
 P a=at(i,x),b=at(i+1,x),u=a+(b-a)*((g%96)*.01);
 tri(u,u+P{scale(i-20)*.09f,0},u+(b-a)*.21,mixc(q.road,g%2?ink:white,30));}
 if(m==int(lengthM)||m==int(lengthM)/3||m==int(lengthM)*2/3||m==0)
 for(int j=0;j<20;j++){float l=width*(j*.1-1);
 band(i,l,l+width*.1,l,l+width*.1,j%2?white:ink);}
 }
 // Shadow pass before opaque geometry
 for(int pass=0;pass<2;pass++)for(int i=97;i>=7;i--){
 int m=zero+i-20;float f=scale(i-20-fraction);
 for(int s:{-1,1}){
 U h=hash1(m*19+s*71);
 for(int j=3;j>=0;j--){
 U g=hash1(h+134*j);
 if(g%4||((m+1024)/31)%4==1&&j<2||((m+16)%124<27&&s==1))continue;
 float x=s*(width+2.8f+5.1f*j+g%39*.1f);
 P a=at(i,x);
 float high=f*(4.5f+g%47*.11f)*clamp((i-7-fraction)*.27f,0.f,1.f);
 if(!pass){
 if(a.x>R||a.x+high*1.25f<0||a.y>B)continue;
 P dir={high*.99f,high*.43f},u={-.065f*high,.19f*high};
 P l=a+dir;
 stroke(a,a+dir*.22f,high*.03f,q.shade);
 P top=a+dir*.2f;
 for(int t=0;t<3;t++){
 float wid=1-t*.22;
 P n=a+dir*(.4f+.2f*t),v=top+u*wid,w=top-u*wid;
 quad(v,w,n-u*(wid-.44f),n+u*(wid-.44f),q.shade);
 top=n;}
 tri(top+u*.41,top-u*.41,l,q.shade);}
 else fir(a,high,g,q);}
 if(!pass)continue;
 // Service crews, shelter tents and timing boards occupy clearings.
 if(s==1&&(m+16)%124==14){
 P b=at(i,width+6.8f),up={0,-f},side={f,0};
 U paint=m%248<124?0xff4624:0x1d76a5;
 for(float x:{-2.f,2.f})stroke(b+side*x,b+side*x+up*2.3,.055*f,ink);
 P l=b+up*2.35-side*2.2,r=l+side*4.4,peak=b+up*4.75;
 quad(l,r,r-up*.41,l-up*.41,paint);
 tri(l,peak,r,white);tri(l,l+side*1.47,peak,paint);tri(r,r-side*1.47,peak,paint);
 tri(l,l+up*1.22+side*.57,peak,mixc(paint,ink,45));
 tri(r,r+up*1.22-side*.57,peak,mixc(paint,ink,117));
 }
 if(s==1&&(m+16)%124>4&&(m+16)%124<22){
 P a=at(i,width+2.65+h%9*.14),up={0,-f},right={f,0};
 U suit=h%3==0?gold:h%3==1?ink:0xf04e2e;
 for(int t:{-1,1}){
 stroke(a+right*(t*.14),a+up*.75,.092*f,ink);
 stroke(a+up*1.19,a+right*(t*.39)+up*(.83f+h%7*.13f),f*.085,suit);}
 stroke(a+up*.67,a+up*1.33,f*.23,suit);
 stroke(a+up*1.34,a+up*1.64,f*.151,0xc88865);
 stroke(a+up*1.58,a+up*1.75,f*.18,white);}
 if(m%124>=113||m%124<=5){
 P a=at(i,s*(width+1.42f)),b=at(i+1,s*(width+1.42f)),up={0,-f*.92f};
 quad(a,b,b+up,a+up,(m/2)%2?white:red);}
 
 if(m%3==0){
 P a=at(i,s*(width+1.3+h%54*.094));float w=f*(.18+h%16*.04);
 P b=a+P{w,-w*.52f},c=a+P{-.7f*w,-w},d=a+P{-w,0};
 tri(a,b,c,q.rock);tri(c,d,a,mixc(q.rock,white,96));tri(a,b,a+P{w,w*.2f},q.tree);}
 for(int j=0;j<4;j++){
 U g=hash1(h+71*j);P a=at(i,s*(width+.7+g%176*.064));
 float w=f*(.08+g%19*.018);
 for(int b=-1;b<=1;b++)
 tri(a,a+P{w*.5f,0},a+P{w*b,-w},g%2?q.grass:mixc(q.turf,q.tree,106));}
 if((m+500)%90<38&&m%3==0){
 P a=at(i,s*(width+1.65)),b=at(i+3,s*(width+1.65)),up={0,-f*.83f};
 stroke(a,a+up,.085*f,ink);stroke(a+up*.8,b+up*.74,.07*f,st==2?red:white);
 stroke(a+up*.55,b+up*.51,.045*f,red);}
 if(m%11==0){
 P a=at(i,s*(width+.54)),up={0,-1.14f*f};
 stroke(a,a+up,.095*f,white);stroke(a+up*.61,a+up,.105*f,red);}
 if(m%53==0){
 P a=at(i,s*(width+1.25)),up={0,-3.18f*f};
 stroke(a,a+up,.041*f,ink);
 quad(a+up,a+up+P{.68f*f,-.17f*f},a+up*.29+P{.68f*f,-.17f*f},a+up*.29,m%2?red:gold);
 for(int j=0;j<3;j++)stroke(a+up*(.52+j*.13),a+up*(.57+j*.13)+P{.68f*f,0},f*.05,ink);}
 }}
}

