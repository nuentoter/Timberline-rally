// Timberline Rally 2.0. Minimal SDL2 public ABI declarations for runtime-only installations.
#include <bits/stdc++.h>
using namespace std;
using U=uint32_t;
struct Audio {int freq;uint16_t format;uint8_t channels,silence;uint16_t samples,padding;U size;void(*callback)(void*,uint8_t*,int);void* data;};
extern "C"{
int SDL_Init(U);int SDL_InitSubSystem(U);void SDL_Quit();const char* SDL_GetError();
void* SDL_CreateWindow(const char*,int,int,int,int,U);int SDL_SetWindowFullscreen(void*,U);
void* SDL_CreateRenderer(void*,int,U);int SDL_RenderSetLogicalSize(void*,int,int);
void* SDL_CreateTexture(void*,U,int,int,int);int SDL_UpdateTexture(void*,void*,void*,int);
int SDL_RenderClear(void*);int SDL_RenderCopy(void*,void*,void*,void*);void SDL_RenderPresent(void*);
int SDL_PollEvent(void*);const uint8_t* SDL_GetKeyboardState(int*);int SDL_ShowCursor(int);
U SDL_OpenAudioDevice(const char*,int,const Audio*,Audio*,int);void SDL_PauseAudioDevice(U,int);
void SDL_Delay(U);
}
#include "draw.h"
string num(int n){return to_string(n);}
string clockstr(double t){
 if(t<=0)return "--:--.--";
 int v=round(t*100);char a[64];snprintf(a,sizeof a,"%02d:%02d.%02d",v/6000,v/100%60,v%100);return a;
}
struct Spec{string name,drive;double top,power,grip,turn;U paint;};
Spec cars[]={{"FINCH 16","FWD",47,8.7,1.02,1.12,0xff4721},{"LYNX RS","AWD",51,8,1.09,1,0x3688ff},{"MOOSE V8","RWD",57,9.4,.94,.92,0xffbd22}};
struct Stage{string title,terrain;double width,traction;U zenith,horizon,land,road,pine;vector<int> bends;};
// Signed corner grades alternate with straight sections.
Stage routes[]={
{"CEDAR RUN","GRAVEL",5.8,1,0x5288b8,0xffdfa1,0x83964a,0xb58b66,0x124338,
{2,-2,3,2,-4,1,-3,4,-2,-2,3,-4,3,2,-3,4,-2,1}},
{"COPPER PASS","TARMAC",5.2,1.16,0x713f78,0xffad58,0xb65227,0x545265,0x481d35,
{-3,4,-4,2,5,-3,3,-5,4,-1,3,5,-4,-2,4,-5,3,-4,5,-2,3,-3}},
{"FROST LAKE","SNOW",5.6,.82,0x102354,0x83b9cb,0xdde7ef,0x97aec5,0x142949,
{2,3,-4,2,-5,3,-2,-4,4,-3,5,-2,3,-4,2,4,-5,3,-3,4,-4,3,-5,2,3,-2}}};
int st=0,id=0;
struct Bend{double start,end;int grade;};
vector<Bend> turns;
double lengthM,curve[10000],elev[10000],heading[10000],target[3];
double road(double d){int i=int(d);return curve[i]+(curve[i+1]-curve[i])*(d-i);}

void course(){
 turns.clear();fill_n(curve,10000,0.);
 int p=115,k=0;
 for(int g:routes[st].bends){
 int d=80+(5-abs(g))*14+hash1(k+st)%30;
 turns.push_back({double(p),double(p+d),g});
 for(int j=0;j<d;j++)curve[p+j]=copysign(.00105*g*g,g)*min({1.,j/26.,(d-j)/26.});
 p+=d+42+hash1(++k*13)%88;}
 lengthM=p+50;
 for(int i=0;i<10000;i++){
 elev[i]=sin(i*.012+st)*4+sin(i*.024)*1.55+sin(i*.005)*9;
 if(i)heading[i]=heading[i-1]+curve[i];}
 
}
double pos,v,offset,side,steer,timer,penalty,flash,splitTime,countdown,drift;
int sector,hits;
bool braking,slide;
string notice;
struct Print {double p,x;bool skid;};
deque<Print> tracks;
void reset(){
 tracks.clear();
 pos=v=offset=side=steer=timer=penalty=flash=splitTime=drift=0;
 sector=hits=0;braking=slide=false;countdown=3;
}
void message(string s){notice=s;flash=1.65;}
void drive(double dt,double axis,bool gas,bool brake,bool hand){
 auto &c=cars[id];auto &r=routes[st];
 timer+=dt;
 steer+=clamp(axis-steer,-dt*5,dt*5);
 double grip=c.grip*r.traction;
 bool dirt=abs(offset)>r.width-.85;
 braking=brake||hand;
 drift+=((hand?1.:0.)-drift)*dt*4;
 v=clamp(v+dt*((gas?c.power*(1-.83*pow(v/c.top,2)): -2.4)-(brake?15*grip:0)-(hand?10:0)-(dirt?4+v*.44:0)),0.,c.top);
 double force=v*v*road(pos),cap=17*grip*(dirt?.72:1);
 double lateral=steer*cap*c.turn*(1+drift*.47)*min(1.,v/10);
 side+=dt*(lateral-force-side*(3.35-drift*2.08));
 offset+=side*dt;pos+=v*dt;
 slide=v>12&&(hand||abs(force)>cap*.94||abs(side)>4.1);
 if(tracks.empty()||pos-tracks.back().p>.32){
 tracks.push_back({pos,offset-.56*steer,slide||braking});
 while(pos-tracks.front().p>12)tracks.pop_front();}
 flash-=dt;
 if(abs(offset)>r.width+1.65){
 offset=copysign(r.width+1.2,offset);side=-copysign(2.,offset);v*=.39;
 penalty+=2;hits++;message("IMPACT  +2 SEC");}
 if(sector<2&&pos>=lengthM*(sector+1)/3){
 sector++;splitTime=timer+penalty;message("SPLIT "+num(sector)+"  "+clockstr(splitTime));}
}


#include "graphics.h"
double safeSpeed(int g){return g?min(cars[id].top,sqrt(15*routes[st].traction*cars[id].grip*cars[id].turn/.00105)/abs(g)):cars[id].top;}
void pilot(){
 double goal=cars[id].top;
 for(auto b:turns)if(b.end>pos){
 double u=safeSpeed(b.grade);
 goal=min(goal,sqrt(u*u+22*max(0.,b.start-pos-5)));
 if(b.start>pos+155)break;}
 double a=(v*v*road(pos+v*.12)-offset*6-side*2.5)/(17*cars[id].grip*cars[id].turn*routes[st].traction);
 drive(1./120,clamp(a,-1.,1.),v<goal,v>goal+.35,false);
}
atomic<int> motor{0},noise{0},ping{0};
void audio(void*,uint8_t* data,int bytes){
 static float phase=0,rpm=0,volume=0,filtered=0;
 static U seed=13;
 static int tone=0,remain=0;
 int hz=motor.load(),rough=noise.load(),cue=ping.exchange(0);
 if(cue){tone=cue;remain=cue==120?7800:3800;}
 for(int i=0;i<bytes/2;i++){
 rpm+=(hz-rpm)*.003f;volume+=((hz?1.f:0.f)-volume)*.004f;
 phase+=rpm/44100;if(phase>=1)phase--;
 seed=seed*1664525+1013904223;
 filtered+=((float(seed>>16)/32768-1)-filtered)*.54;
 float sample=volume*(3000*(phase-.5)+1800*(abs(phase*2-1)-.5)+1000*(phase<.22?1:-1)+filtered*rough);
 if(remain>0){sample+=sin(remain*tone*6.2831853/44100)*remain*.67;remain--;}
 ((int16_t*)data)[i]=sample;}
}
int gear(){return min(5,1+int(v/cars[id].top*5));}
double rev(){return clamp((v/cars[id].top*5-(gear()-1))*.53+(gear()>1?.45:.12),.1,1.);}
enum Screen{MENU,GARAGE,SELECT,RACE,PAUSE,RESULT,CUP,BOOK,HELP};
Screen page=MENU;
bool rally=false,muted=false,fullscreen=false,showFPS=false,pb=false,won=false,quitGame=false;
int choice=0,fps=0;
double best[3][3]{},cupBest=0,results[3]{},anim=0;
string saveFile;
void save(){
 if(saveFile.empty())return;
 ofstream f(saveFile+".tmp");
 f<<setprecision(12)<<cupBest<<" "<<muted<<" "<<fullscreen<<" "<<showFPS<<"\n";
 for(auto &a:best)for(double t:a)f<<t<<" ";
 f.close();if(f)rename((saveFile+".tmp").c_str(),saveFile.c_str());
}
void load(){
 if(auto h=getenv("HOME"))saveFile=string(h)+"/.timberline-rally";
 ifstream f(saveFile);
 if(f>>cupBest>>muted>>fullscreen>>showFPS)for(auto &a:best)for(double &t:a)f>>t;
}
string medal(double t,int i){
 return t<=0?"-":t<=target[i]?"GOLD":t<=target[i]*1.11?"SILVER":t<=target[i]*1.25?"BRONZE":"FINISH";
}
void start(){course();reset();page=RACE;ping=510;}
void finish(){
 page=RESULT;results[st]=timer+penalty;pb=!best[st][id]||results[st]<best[st][id];
 if(pb)best[st][id]=results[st];
 if(rally&&st==2){
 double t=accumulate(results,results+3,0.);
 won=!cupBest||t<cupBest;if(won)cupBest=t;}
 save();ping=980;
}
vector<pair<double,string>> standings(int last){
 vector<pair<double,string>> board;
 string names[]={"N. ROY","M. FOX","J. PELLETIER","A. WOLF","B. HILL","YOU"};
 for(int j=0;j<6;j++){
 double sum=0;for(int k=0;k<=last;k++)
 sum+=j==5?results[k]:target[k]*(1.01+j*.063+(int(hash1(5*k+j)%9)-4)*.006);
 board.emplace_back(sum,names[j]);}
 sort(board.begin(),board.end());return board;
}
void HUD(){
 fast=low;world(pos,offset);
 float cam=viewAngle(pos);
 P o={float(480+offset*8-cam*460),375};
 float yaw=cam+steer*.38+side*.034;
 for(int a:{-1,1}){
 P last=o;
 for(auto it=tracks.rbegin();it!=tracks.rend();++it){
 float d=it->p-pos-1.45f;
 float k=25/(1+.028*d);
 P z=o+P{k*float(it->x-offset+cam*d+.88*a+.44*road(pos)*d*d),-d*k*.675f};
 if(it!=tracks.rbegin()&&(it->skid||st!=1))
 stroke(last,z,.104*k,it->skid?0x841f2434:(st==2?0x383a6882:0x287c3916));
 last=z;}
 }
 if(v>4)for(int a:{-1,1}){
 for(int j=32;j>=0;j--){
 float t=fmod(pos*1.8+j,33.)/33;
 U h=hash1(int(pos*1.8+j)/33*171+j+a);
 P p=o+P{a*(19+t*float(h%64))-yaw*(35+125*t),31+t*159};
 if(slide||st!=1){
 float r=t*(25+h%42);
 U color=((st==0?0xffe9bf:0xf7fbff)&0xffffff)|(U(1+115*(1-t))<<24);
 quad(p+P{-r,0},p+P{-r*.4f,-r*.58f},p+P{r,-r*.31f},p+P{r*.4f,r*.72f},color);
 tri(p,p+P{3,0},p+P{1,5},colors[st].rock);}
 }}
 racer(o,29,yaw,id,braking);
 if(fast){
 for(int j=B/2-1;j>=0;j--){
 for(int i=R/2-1;i>=0;i--)pix[j*2][2*i+1]=pix[j*2][2*i]=pix[j][i];
 memcpy(pix[j*2+1],pix[j*2],R*4);}
 fast=false;}
 if(st==2)for(int i=0;i<125;i++){
 int x=(hash1(i)%W+int(timer*16))%W,y=(hash1(99+i)%H+int(timer*(23+i%42)+pos*(i%3)))%H;
 box(x,y,1,1,white);}
 box(10,10,106,39,ink);box(10,10,3,39,gold);
 label(21,16,"0"+num(st+1)+" / "+routes[st].title,gold);
 label(20,29,clockstr(max(.001,timer+penalty)),white,2);
 box(362,10,108,31,ink);label(371,16,num(max(0,int(lengthM-pos)))+" M LEFT");
 box(371,29,90,4,0x384258);box(371,29,90*pos/lengthM,4,teal);
 for(int k:{1,2})box(371+k*30,28,1,6,white);
 for(size_t bi=0;bi<turns.size();bi++){
 auto b=turns[bi];if(b.end<=pos)continue;
 int d=max(0,int(b.start-pos));if(d>185)break;
 U c=abs(b.grade)>3?gold:teal;
 box(205,10,70,35,ink);label(X,15,string(b.grade<0?"L ":"R ")+num(6-abs(b.grade)),c,2,1);
 label(X,34,d>0?num(d)+" M":"HOLD",white,1,1);
 if(d==0&&bi+1<turns.size()&&turns[bi+1].start-pos<142){
 auto next=turns[bi+1];
 box(291,15,61,28,ink);
 label(321,20,string(next.grade<0?"L ":"R ")+num(6-abs(next.grade)),abs(next.grade)>3?gold:teal,1,1);
 label(321,31,num(int(next.start-pos))+" M",white,1,1);}
 int s=b.grade<0?-1:1;
 for(int a=-7;a<=7;a++)box(X+s*(27-abs(a))-2,24+a,5,1,c);
 break;}
 box(364,212,106,48,ink);
 label(425,220,num(int(v*3.6)),white,3,2,true);
 label(434,220,"KM/H",gray);label(434,234,"G "+num(gear()),teal);
 for(int i=0;i<18;i++)box(372+i*5,248,4,5,i<rev()*18?(i>14?red:gold):0x39435a);
 box(10,234,111,26,ink);
 label(17,239,"GOLD "+clockstr(target[st]),gold);
 label(17,249,abs(offset)>routes[st].width-.85?"OFF ROAD":slide?"SLIDING":routes[st].terrain,white);
 if(countdown>-.66){
 box(207,79,66,46,ink);label(X,88,countdown>0?num(int(ceil(countdown))):"GO",countdown>0?white:teal,4,1);}
 if(flash>0){box(145,60,190,19,ink);label(X,66,notice,gold,1,1);}
}
void header(string title){
 box(0,0,W,H,ink);box(0,0,W,4,gold);
 label(20,18,title,white,3,0,true);label(460,28,"TIMBERLINE / 01",gold,1,2);
 box(20,50,440,1,0x374458);}
void footer(string s){box(0,248,W,22,0x202e42);label(X,256,s,gray,1,1);}
void item(int x,int y,int w,string s,bool on){
 box(x,y,w,22,on?gold:0x1c293c);label(x+8,y+8,s,on?ink:white);if(on)label(x+w-15,y+8,">",ink);}
void draw(){
 if(page==MENU){
 world(140+sin(anim*.22)*4,-9.4);
 for(int i=0;i<H;i++)box(0,i,218-i/5,1,ink);
 for(int i=0;i<3;i++)box(19+i*14,18,10,5,i==0?red:i==1?gold:teal);
 label(19,33,"TIMBERLINE",white,3,0,true);label(19,60,"RALLY",gold,4,0,true);
 label(20,99,"NORTH MAINE / STAGE SERIES",gray);
 racer({655,306},66,.08,id,false);
 string opts[]={"CHAMPIONSHIP","TIME TRIAL","RECORDS","HOW TO DRIVE","QUIT"};
 for(int i=0;i<5;i++)item(16,117+i*25,147,opts[i],i==choice);
 footer("ARROWS  MOVE     ENTER  SELECT     F11  FULLSCREEN     M  SOUND");}
 if(page==GARAGE){
 header(rally?"CHAMPIONSHIP":"TIME TRIAL");
 for(int j=0;j<3;j++){
 int x=18+j*150;
 box(x,64,144,164,j==id?gold:0x202d40);
 U c=j==id?ink:white;
 label(x+72,76,cars[j].name,c,2,1,true);vehicle(x+72,141,j,1,-3,0);
 label(x+72,153,cars[j].drive+" / "+num(int(3.6*cars[j].top))+" KM/H",c,1,1);
 int k=0;
 for(auto [s,val]:vector<pair<string,double>>{{"SPEED",cars[j].top/58},{"POWER",cars[j].power/10},{"GRIP",cars[j].grip/1.13},{"TURN",cars[j].turn/1.15}}){
 label(x+10,170+13*k,s,c);box(x+54,171+13*k,80,5,0x465166);box(x+54,171+13*k,80*val,5,c);k++;}}
 footer("LEFT / RIGHT  CHOOSE CAR     ENTER  CONTINUE     ESC  BACK");}
 if(page==SELECT){
 header(rally?"RALLY BRIEFING":"PICK A STAGE");
 for(int j=0;j<3;j++)item(18,67+29*j,170,"0"+num(j+1)+" / "+routes[j].title,j==st);
 label(20,173,rally?"ALL THREE STAGES":"SINGLE STAGE",teal);
 label(20,188,rally?"LOWEST TOTAL TIME WINS":"BEAT YOUR PERSONAL BEST");
 label(20,212,cars[id].name,gold,2);
 box(204,65,257,162,0x202d40);
 label(218,78,routes[st].title,white,2);label(218,101,routes[st].terrain+" / "+num(lengthM)+" M",gray);
 for(int x=0;x<226;x++){
 int i=x*lengthM/226;
 box(218+x,135,1,1,gray);
 int y=curve[i]*720;
 box(218+x,135+min(0,y),1,abs(y)+1,y<0?teal:gold);}
 label(218,165,"GOLD     "+clockstr(target[st]),gold);
 label(218,180,"SILVER   "+clockstr(target[st]*1.11));
 label(218,195,"BRONZE   "+clockstr(target[st]*1.25),0xea9168);
 label(218,210,"BEST     "+clockstr(best[st][id]),teal);
 footer(rally?"ENTER  START CHAMPIONSHIP     ESC  BACK":"UP / DOWN  STAGE     ENTER  RACE     ESC  BACK");}
 if(page==RACE||page==PAUSE)HUD();
 if(page==PAUSE){
 box(137,65,206,143,ink);label(X,78,"PAUSED",white,2,1);
 string o[]={"RESUME","RESTART STAGE","ABANDON EVENT"};
 for(int i=0;i<3;i++)item(152,107+i*30,176,o[i],choice==i);}
 if(page==RESULT){
 header(routes[st].title);
 label(21,73,medal(results[st],st),gold,3);
 label(21,111,clockstr(results[st]),white,3);
 label(21,151,"DRIVING   "+clockstr(timer));label(21,169,"PENALTY   +"+num(penalty)+" SEC");
 label(21,187,"IMPACTS   "+num(hits));label(21,215,pb?"NEW PERSONAL BEST":"BEST  "+clockstr(best[st][id]),teal);
 vehicle(345,154,id,3,-3,0);label(345,178,cars[id].name,white,2,1);
 if(rally){auto a=standings(st);for(int i=0;i<6;i++)if(a[i].second=="YOU")label(345,207,"OVERALL  "+num(i+1)+" / 6",gold,1,1);}
 footer(rally?"ENTER  STANDINGS":"ENTER  RETRY     ESC  MAIN MENU");}
 if(page==CUP){
 header(st==2?"FINAL STANDINGS":"STANDINGS");
 auto a=standings(st);
 for(int i=0;i<6;i++){
 int y=61+i*24;bool you=a[i].second=="YOU";
 box(20,y,440,21,you?gold:0x202d40);label(32,y+7,"0"+num(i+1)+"    "+a[i].second,you?ink:white);
 label(447,y+7,clockstr(a[i].first),you?ink:white,1,2);}
 label(X,220,st==2?(a[0].second=="YOU"?"SERIES CHAMPION":won?"NEW RALLY BEST":"RALLY COMPLETE"):"NEXT / "+routes[st+1].title,teal,2,1);
 footer(st==2?"ENTER  MAIN MENU":"ENTER  NEXT STAGE");}
 if(page==BOOK){
 header("RECORDS");
 for(int j=0;j<3;j++){
 label(156+j*105,70,cars[j].name,gold);
 label(21,97+j*34,routes[j].title);
 for(int i=0;i<3;i++){
 label(156+i*105,97+j*34,clockstr(best[j][i]));
 label(156+i*105,108+j*34,medal(best[j][i],j),teal);}}
 label(21,211,"RALLY  "+clockstr(cupBest),gold,2);footer("ESC  BACK");}
 if(page==HELP){
 header("HOW TO DRIVE");
 int y=64;
 for(string s:{"W / UP     GAS                  S / DOWN   BRAKE","A D / LEFT RIGHT   STEER        SPACE      HANDBRAKE","R   RECOVER +3 SEC              ESC        PAUSE","F3  FPS    F4  DETAIL    F11  FULLSCREEN    M  SOUND","","L AND R CALL THE NEXT BEND. 1 IS TIGHTEST. 5 IS FAST.","BRAKE BEFORE TURNING. TAP STEER TO HOLD YOUR LINE.","TAP THE HANDBRAKE TO ROTATE. RELEASE TO REGAIN GRIP.","SHOULDERS SLOW YOU DOWN. HITTING THE EDGE COSTS 2 SEC.","TWO CHECKPOINTS PER STAGE. LOWEST TOTAL WINS THE CUP."}){
 label(21,y,s,y<130?teal:white);y+=17;}
 footer("ESC  BACK");}
 if(showFPS){box(212,0,58,9,ink);label(X,1,num(fps)+(low?" FPS L":" FPS"),teal,1,1);}
 if(muted)label(477,1,"MUTE",gold,1,2);
}


void home(){page=MENU;choice=0;st=0;course();}
void key(int k){
 int dir=(k==79||k==81||k==7||k==22)-(k==80||k==82||k==4||k==26);
 bool enter=k==40||k==88,back=k==41;
 if(k==61){low=!low;message(low?"LIGHT GRAPHICS":"FULL GRAPHICS");return;}
 if(k==16){muted=!muted;ping=0;save();return;}
 if(k==60){showFPS=!showFPS;save();return;}
 switch(page){
 case MENU:
 choice=(choice+dir+5)%5;
 if(back)choice=4;
 if(enter){
 rally=choice==0;
 if(choice<=1)page=GARAGE;
 if(choice==2)page=BOOK;
 if(choice==3)page=HELP;
 if(choice==4)quitGame=true;}
 break;
 case GARAGE:
 id=(id+dir+3)%3;
 if(enter){page=SELECT;st=0;course();}
 if(back)home();
 break;
 case SELECT:
 if(!rally&&dir){st=(st+dir+3)%3;course();}
 if(enter)start();
 if(back)page=GARAGE;
 break;
 case RACE:
 if(back||k==19){page=PAUSE;choice=0;}
 if(k==21&&countdown<=0){tracks.clear();side=steer=offset=v=drift=0;penalty+=3;message("RECOVERED  +3 SEC");}
 break;
 case PAUSE:
 choice=(choice+dir+3)%3;
 if(back||k==19)page=RACE;
 if(enter){if(!choice)page=RACE;else if(choice==1)start();else home();}
 break;
 case RESULT:
 if(rally){if(enter||back)page=CUP;}
 else if(enter)start();else if(back)home();
 break;
 case CUP:
 if(enter||back){if(st==2)home();else{st++;start();}}
 break;
 default:if(back||enter)home();}
}
void tick(const uint8_t* keys){
 constexpr double dt=1./120;
 anim+=dt;
 if(page!=RACE)return;
 double old=countdown;countdown-=dt;
 if(old>0){
 if(countdown<=0)ping=1040;
 else if(ceil(countdown)<ceil(old))ping=510;
 return;}
 int h=hits,se=sector;
 drive(dt,(keys[79]||keys[7])-(keys[80]||keys[4]),keys[26]||keys[82],keys[22]||keys[81],keys[44]);
 if(h!=hits)ping=120;else if(se!=sector)ping=850;
 if(pos>=lengthM)finish();
}
using Clock=chrono::steady_clock;
double now(){return chrono::duration<double>(Clock::now().time_since_epoch()).count();}
void initTargets(){target[0]=112;target[1]=145;target[2]=188;}
int selftest(){
 for(st=0;st<3;st++){
 course();
 for(id=0;id<3;id++){
 reset();while(pos<lengthM&&timer<500)pilot();
 cout<<routes[st].title<<" / "<<cars[id].name<<" "<<clockstr(timer)<<" hits "<<hits<<"\n";
 assert(pos>=lengthM&&sector==2&&hits==0&&timer<target[st]);}}
 home();id=0;key(40);key(40);key(40);
 for(int i=0;i<3;i++){
 assert(st==i&&page==RACE);key(41);assert(page==PAUSE);key(40);
 while(pos<lengthM)pilot();
 finish();key(40);assert(page==CUP);key(40);}
 assert(page==MENU&&cupBest>0);
 key(81);key(40);key(79);key(40);key(80);key(40);
 assert(!rally&&st==2&&id==1&&page==RACE);
 key(41);key(81);key(40);assert(page==RACE&&pos==0);
 unsigned char held[512]{};held[26]=1;
 for(int j=0;j<800;j++)tick(held);
 assert(timer>3&&v>10);key(21);assert(penalty==3&&v==0);
 held[80]=1;for(int j=0;j<2000;j++)tick(held);
 assert(hits>0);
 cout<<"Tests passed\n";return 0;
}
int main(int argc,char**argv){
 initTargets();fontInit();
 set<string> opts(argv+1,argv+argc);
 low=opts.count("--low")||opts.count("--small");
 if(opts.count("--test"))return selftest();
 bool bench=opts.count("--benchmark"),head=opts.count("--headless");
 if(opts.count("--capture")){
 for(st=0;st<3;st++){course();id=st;page=RACE;reset();countdown=-1;
 while(pos<(st==0?231:st==1?175:580))pilot();
 draw();fwrite(pix,4,R*B,stdout);}
 id=0;home();draw();fwrite(pix,4,R*B,stdout);
 for(Screen q:{GARAGE,SELECT,BOOK,HELP,RESULT,CUP}){page=q;draw();fwrite(pix,4,R*B,stdout);}return 0;}
 if(!bench&&!head)load();
 if(opts.count("--window")||opts.count("--small"))fullscreen=false;
 if(opts.count("--fullscreen"))fullscreen=true;
 void *window=nullptr,*renderer=nullptr,*texture=nullptr;
 auto error=[](){cerr<<"SDL2: "<<SDL_GetError()<<"\n";return 1;};
 if(!head){
 if(SDL_Init(32))return error();
 window=SDL_CreateWindow("Timberline Rally",0x2fff0000,0x2fff0000,opts.count("--small")?480:960,opts.count("--small")?270:540,32|(fullscreen?4097:0));
 if(!window)return error();
 SDL_ShowCursor(0);
 renderer=SDL_CreateRenderer(window,-1,1);
 if(!renderer||SDL_RenderSetLogicalSize(renderer,R,B))return error();
 texture=SDL_CreateTexture(renderer,0x16161804,1,R,B);if(!texture)return error();
 if(!bench&&!SDL_InitSubSystem(16)){
 Audio a{44100,0x8010,1,0,512,0,0,audio,nullptr};
 U dev=SDL_OpenAudioDevice(nullptr,0,&a,nullptr,0);if(dev)SDL_PauseAudioDevice(dev,0);}}
 auto present=[&](){
 draw();
 if(!head){
 if(SDL_UpdateTexture(texture,nullptr,pix,R*4)||SDL_RenderClear(renderer)||SDL_RenderCopy(renderer,texture,nullptr,nullptr)){quitGame=true;error();}
 SDL_RenderPresent(renderer);}};
 if(bench||head){
 for(st=0;st<3;st++){
 id=st;start();countdown=-1;vector<double> ms;
 for(int j=0;j<900;j++){
 if(!head){alignas(8) U e[16];while(SDL_PollEvent(e))if(e[0]==256)return 1;}
 double t=now();
 pilot();pilot();present();if(quitGame)return 1;
 ms.push_back(1000*(now()-t));
 if(j%30==29){pos=lengthM*(j+1)/930;offset=side=0;v=32;}
 }
 sort(ms.begin(),ms.end());
 cout<<routes[st].title<<"  mean "<<accumulate(ms.begin(),ms.end(),0.)/ms.size()<<" ms  p99 "<<ms[891]<<" ms  over 16.67 ms: "<<count_if(ms.begin(),ms.end(),[](double a){return a>1000./60;})<<"/900\n"<<flush;}
 if(!head)SDL_Quit();
 return 0;}
 home();
 double last=now(),next=last,acc=0,epoch=last;
 int frames=0;
 while(!quitGame){
 alignas(8) U e[16];
 while(SDL_PollEvent(e)){
 auto b=reinterpret_cast<uint8_t*>(e);
 if(e[0]==256)quitGame=true;
 if(e[0]==512&&b[12]==13&&page==RACE){page=PAUSE;choice=0;}
 if(e[0]==768&&!b[13]){
 if(e[4]==68){if(!SDL_SetWindowFullscreen(window,fullscreen?0:4097)){fullscreen=!fullscreen;save();}}
 else key(e[4]);}}
 auto keys=SDL_GetKeyboardState(nullptr);
 double t=now();acc+=min(.125,t-last);last=t;
 while(acc>=1./120){tick(keys);acc-=1./120;}
 if(!muted&&page==RACE){
 motor=39+id*7+int(rev()*128);noise=slide?4700:int(v*(st==1?15:36));}
 else{motor=0;if(muted)ping=0;}
 present();frames++;
 if(t-epoch>=1){fps=round(frames/(t-epoch));frames=0;epoch=t;}
 next+=1./60;
 double left=next-now();
 if(left>0) this_thread::sleep_for(chrono::duration<double>(left));
 if(left<-.05)next=now();
 }
 motor=0;SDL_Quit();
}

