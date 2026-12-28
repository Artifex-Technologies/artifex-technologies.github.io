/* Three moving scenes made only of characters, as the screensaver of Labyrinth OS draws them: waves on a shore, a full moon in a puddle in the rain, and northern
   lights. Each is worked out for the moment it is shown, from nothing but the time and a seed: no video, no loop, no seam.
   Places are in screen heights: u goes to the right, v goes down. */
const Scenes=(()=>{
const RAMP=' .,:;~+=ox*O%8#@',TAU=Math.PI*2,{floor,min,max,abs,sqrt,sin,cos,exp,round}=Math;
/* chance that is the same each time it is asked, and smooth noise between it */
const chance=(x,y,seed)=>{let h=Math.imul(x,0x9E3779B1)^Math.imul(y,0x85EBCA77)^Math.imul(seed,0xC2B2AE3D);h=Math.imul(h^h>>>15,0x2C1B3C6D);h=Math.imul(h^h>>>12,0x297A2D39);return((h^h>>>15)>>>8)/16777216};
const ease=k=>k*k*(3-2*k),smooth=(a,b,x)=>ease(max(0,min(1,(x-a)/(b-a)))),mix=(a,b,k)=>a+(b-a)*k,mix3=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k)];
const line=(x,seed)=>{const i=floor(x);return mix(chance(i,0,seed),chance(i+1,0,seed),ease(x-i))};
const plane=(x,y,seed)=>{const i=floor(x),j=floor(y),k=ease(x-i);return mix(mix(chance(i,j,seed),chance(i+1,j,seed),k),mix(chance(i,j+1,seed),chance(i+1,j+1,seed),k),ease(y-j))};
/* one place of the grid: which character, its color, and the faint light of the same color behind it, six numbers in a row */
let out,at6=0;
function put(light,r,g,b,glow){light=max(0,min(1,light));const c=floor(light*15+.5),k=c?.42+.58*light:0,ink=v=>min(255,round(max(0,min(1,v*k))*21.25)*12),back=v=>min(255,round(max(0,min(1,v*light*glow))*42.5)*6);
 out[at6]=c;out[at6+1]=ink(r);out[at6+2]=ink(g);out[at6+3]=ink(b);out[at6+4]=back(r)<<16|back(g)<<8|back(b)}

/* ---------- Shore: waves run up dark sand and back ---------- */
const SAND=[.74,.62,.44],WET=[.46,.40,.33],FOAM=[.86,.90,.90],NEAR=[.34,.58,.56],DEEP=[.22,.36,.46],TRAINS=[10,13.7],STEP=.02;
/* how far up the sand a wave stands, and how long ago it began: it runs up fast and slides back slowly */
function wave(k,t,seed){const way=t/TRAINS[k]+.5*k,n=floor(way),p=way-n,high=.17+.17*chance(n,k,seed^0x5a);return[high*(p<.32?1-(1-p/.32)**2:1-smooth(.32,1,p)),p]}
function shore({cols,rows,du,dv,wide},seed,t){
 const slope=max(.25,min(1.1,.75/wide)),norm=1/sqrt(1+slope*slope),along=t/600,tide=.04*sin(t/170*TAU),points=floor(((wide+slope)*norm+2*STEP)/STEP)+3,work=new Float32Array(points*3);
 for(let i=0;i<points;i++){const s=i*STEP,coast=.16*(line(s*1.3+along*1.3,seed)-.5)+.05*(line(s*7+along*7,seed^1)-.5);let front=-1e9,fresh=0,wet;
  const late=[0,1].map(k=>3.4*line(s*1.7+along*1.7+40*k,seed^2)),far=[0,1].map(k=>.55+.9*line(s*2.6+along*2.6+t/45,seed^3^k));
  for(let k=0;k<2;k++){const[up,p]=wave(k,t-late[k],seed);if(up*far[k]>front){front=up*far[k];fresh=1-smooth(.25,.95,p)}}
  wet=front;for(const ago of[1.5,3,5])for(let k=0;k<2;k++)wet=max(wet,wave(k,t-late[k]-ago,seed)[0]*far[k]-.004*ago);
  work[i*3]=coast+tide+front;work[i*3+1]=coast+tide+wet;work[i*3+2]=fresh}
 const grain=floor(along/du*norm),down=floor(along/dv*slope*norm);
 for(let y=0,n=0;y<rows;y++){const v=(y+.5)*dv;for(let x=0;x<cols;x++,n++){at6=n*5;
  const u=(x+.5)*du,s=(u+v*slope)*norm,d=(v-.44-(u-wide*.5)*slope)*norm,a=s/STEP,i=floor(a),k=a-i,own=q=>mix(work[i*3+q],work[i*3+3+q],k),front=own(0),wet=own(1),fresh=own(2);
  const rough=plane(s*26+along*26,d*26+t*.1,seed^4),under=front-d+.035*(rough-.5);
  if(under>0){const bits=plane(s*60+along*60,d*60+t*.23,seed^5),edge=1-smooth(.014,.034+.085*fresh,under),web=1-min(1,abs(rough-.5)*5);
   const foam=max(edge*(.72+.4*bits),web*(.4+.8*bits)*(1-smooth(.07,.2+.2*fresh,under))*(.55+.45*fresh)),roll=plane(s*3+along*3,d*13-under*2+t*.21,seed^6),far=smooth(0,.5,under);
   const water=.12+.29*smooth(.45,.85,roll)*(1-.3*far),spark=smooth(.8,.97,plane(s*22+along*22,d*46+t*.5,seed^7))*.35*smooth(.45,.7,roll),white=smooth(.18,.62,foam),c=mix3(mix3(NEAR,DEEP,far),FOAM,white);
   put(max(foam,water+spark),c[0],c[1],c[2],.14+.12*white)}
  else{const gx=x+grain,gy=y+down,one=chance(gx,gy,seed^8),turn=(t*.35+chance(gx,gy,seed^9)*9)%1,shine=one>.985?.35*smooth(.9,.97,turn)*(1-smooth(.97,1,turn)):0,damp=smooth(0,.03,wet-d),c=mix3(SAND,WET,damp);
   put((.08+.17*one+.3*smooth(.95,1,one))*(.8+.55*plane(s*2.2+along*2.2,d*5,seed^10))*(1-.3*damp)+shine+.1*damp*(1-smooth(0,.05,-under)),c[0],c[1],c[2],.17)}}}}

/* ---------- Moon in the rain: a full moon in a puddle, and drops whose rings break it up ---------- */
const PLAINS=[[-.38,-.30,.34,.30],[.06,-.44,.24,.24],[.36,-.10,.30,.28],[-.18,.12,.26,.20],[.20,.38,.20,.16],[-.52,.30,.18,.20],[.62,.32,.13,.18],[-.05,.68,.12,-.14],[.52,-.52,.10,-.12]],BANK=.6,RINGS=2.6,DROP=.28;
function moon({cols,rows,du,dv,wide},seed,t){const lit=(l,glow)=>put(l,.93,.95,1,glow),work=new Float32Array(cols*rows*3),rate=3.2*max(.5,min(4,wide)),first=Math.ceil((t-RINGS)*rate),last=floor((t+DROP)*rate);
 const place=n=>[chance(n,1,seed)*wide,.04+.96*chance(n,2,seed),.55+.75*chance(n,3,seed)];
 for(let n=first;n<=last;n++){const age=t-n/rate;if(age<0)continue;const[u,v,size]=place(n),far=.012+age*.055*sqrt(size),left=max(0,1-age/RINGS),strong=size*left*sqrt(left),r=far+.012;
  for(let y=max(0,floor((v-r*.62)/dv)),y1=min(rows,Math.ceil((v+r*.62)/dv));y<y1;y++){const dy=((y+.5)*dv-v)/.62;for(let x=max(0,floor((u-r)/du)),x1=min(cols,Math.ceil((u+r)/du));x<x1;x++){
   const dx=(x+.5)*du-u,way=sqrt(dx*dx+dy*dy),back=far-way;if(back<-.012||back>.075)continue;const lean=cos(back*210)*(1-smooth(.004,.075,back))*smooth(-.012,0,back)*strong,a=(y*cols+x)*3;
   work[a]+=lean*dx/max(.004,way);work[a+1]+=lean*dy/max(.004,way);work[a+2]=max(work[a+2],lean)}}}
 /* the moon goes slowly from side to side, so no place of the screen is bright for long */
 const turn=(s,from)=>sin((t/s+from)*TAU),radius=.215*min(1,wide/.9),MU=wide*.5+max(0,wide*.5-radius*1.08)*turn(1060,.03),MV=.42+.15*turn(390,0),gu=t/190,gv=t/900,su=floor(t/190/3.1/du),sv=floor(t/900/3.1/dv);
 for(let y=0,n=0;y<rows;y++){const v=(y+.5)*dv,calm=.004+.075*smooth(MV+.08,1,v);for(let x=0;x<cols;x++,n++){at6=n*5;
  const u=(x+.5)*du,off=(abs(u/wide-.5)*2)**2+(abs(v-.5)*2)**4*.45,land=plane(u*3.1+gu,v*3.1+gv,seed^11)*.72+plane(u*11+gu,v*11+gu,seed^12)*.28,clear=1-smooth(.9,2.3,sqrt(((u-MU)/radius)**2+((v-MV-.12)/radius*.62)**2)),bank=land+.42*off-.27-.5*clear;
  if(bank>BANK){const one=chance(x+su,y+sv,seed^13),edge=1-smooth(BANK,BANK+.035,bank);lit((.3*one*one+.42*smooth(.86,1,one))*(.45+.4*land)+edge*(.18+.45*one),.06);continue}
  const a=n*3,sway=plane(u*5+t*.12,v*48+t*.55,seed^14)-.5,mu=u+work[a]*.1+sway*calm*2.2-MU,below=max(0,v-MV),mv=v+work[a+1]*.1-MV+sway*calm,ru=mu/radius,rv=mv/radius,way=sqrt(ru*ru+rv*rv);let light=0;
  if(way<1.06){let dark=0;for(const[pu,pv,size,d]of PLAINS)dark+=d*(1-smooth(.45,1.25,sqrt((ru-pu)**2+(rv-pv)**2)/size));light=(1-dark-.1*way*way)*(1-smooth(.97,1.06,way))}
  const streak=smooth(.44,.78,plane(u*4+t*.05,v*70-t*.3,seed^15)),path=(1-smooth(.35,1.15,abs(ru)))*smooth(.75,1.1,way)*smooth(0,.06,below)*(1-smooth(.25,.62,below));
  light=max(light,path*streak*.72,.27*exp(-max(0,way-1)*1.15)*(.55+.75*streak));light+=max(0,work[a+2])*.6*(1-light);lit(light,.22)}}
 for(let n=first;n<=last;n++){const age=t-n/rate,[u,v,size]=place(n),x=floor(u/du);if(age<-DROP||age>=.03||x>=cols)continue;const foot=v+min(0,age)*1.9,long=.03+.03*size;
  for(let y=max(0,floor((foot-long)/dv)),y1=min(rows,floor(max(0,foot/dv)));y<y1;y++){at6=(y*cols+x)*5;lit(.25+.5*max(0,min(1,1-(foot-(y+.5)*dv)/long)),.1)}}}

/* ---------- Northern lights: curtains of light over a dark valley, and a lake that mirrors them ---------- */
const WATER=.885,POINTS=160,FALL=64,MARGIN=.7,HILLS=[.22,.34,.48],LAKE=[.16,.34,.46],STAR=[.86,.91,1];
/* foot, folds, how many, tall, bright, speed, lean, and the colors at the foot, in the middle and at the top */
const CURTAINS=[[.70,.21,1.1,.30,1,.016,.55,[.62,1,.62],[.12,.90,.50],[.06,.55,.52]],[.52,.24,.8,.26,.72,-.011,.35,[.45,.95,.90],[.16,.62,.86],[.24,.26,.80]],[.60,.24,.9,.36,.80,.009,-.30,[.98,.62,.86],[.88,.24,.62],[.44,.16,.74]],[.76,.08,.7,.07,.42,.021,0,[.80,.90,.34],[.46,.78,.30],[.12,.60,.40]]];
const FALLS=Array.from({length:FALL+1},(_,i)=>exp(-3.4*i/FALL)*(1-smooth(.75,1,i/FALL)));
function aurora({cols,rows,du,dv,wide},seed,t){const points=floor((wide+2*MARGIN)*POINTS)+2,work=new Float32Array(points*8),sum=[0,0,0];
 CURTAINS.forEach(([foot,folds,each,,bright,speed],k)=>{const s=seed^(100+10*k),go=t*speed;for(let i=0;i<points;i++){const u=i/POINTS,fold=line(u*each+go*each+t/70,s)-.5+.28*(line(u*3.7+go*3.7-t/38,s^1)-.5);
  const rays=.4+.75*line(u*17+go*17+t/11,s^2)*(.55+.9*line(u*46+go*46-t/7,s^3)),there=smooth(.24,.62,line(u*.9+go*.9-t/52,s^4)),a=(k*points+i)*2;work[a]=foot+folds*2*fold;work[a+1]=bright*rays*there}});
 const sky=(u,v)=>{sum[0]=sum[1]=sum[2]=0;for(let k=0;k<4;k++){const c=CURTAINS[k],a=max(0,min(points-2,(u+MARGIN+c[6]*(.8-v)*.5)*POINTS)),i=floor(a),q=a-i,o=(k*points+i)*2,up=mix(work[o],work[o+2],q)-v;let light,high=0;
   if(up<0){const left=1+up/.045;if(left<=0)continue;light=left*left*left}else{high=up/(c[3]*2.4);if(high>=1)continue;light=FALLS[floor(high*FALL)]+.3*exp(-up*26)-.3*exp(-up*90)}
   light*=mix(work[o+1],work[o+3],q);const low=high<.22,A=c[low?7:8],B=c[low?8:9],m=low?high/.22:(high-.22)/.78;for(let n=0;n<3;n++)sum[n]+=mix(A[n],B[n],m)*light}};
 /* curtains over each other would turn gray, so most of what is in all three colors is left out; very bright light turns toward white */
 const show=()=>{const gray=min(sum[0],sum[1],sum[2])*.62,r=sum[0]-gray,g=sum[1]-gray,b=sum[2]-gray,most=max(r,g,b);if(most<.02)return put(0,0,0,0,0);const over=max(0,most-1)*.35;put(min(1,most*.95)**.72,min(1,r/most+over),min(1,g/most+over),min(1,b/most+over),.46)};
 const pan=t/420,tree=floor(pan/du),star=floor(pan*.4/du);
 for(let x=0;x<cols;x++){const u=(x+.5)*du,top=WATER-.022-.15*max(0,line(u*1.7+pan*1.7,seed^20)-.3)-.025*line(u*13+pan*13,seed^21);for(let y=0;y<rows;y++){const v=(y+.5)*dv,wx=x+tree;at6=(y*cols+x)*5;
  if(v>=WATER){const deep=(v-WATER)/(1-WATER),w=plane(u*5+pan*5+t*.03,v*95+t*.35,seed^23);sky(u+(w-.5)*.05,WATER-(v-WATER)*3.6-.12);const k=.55*(.25+.75*smooth(.42,.75,w))*(1-.5*deep),own=.05+.16*smooth(.62,.85,w)*(1-.6*deep);for(let n=0;n<3;n++)sum[n]=sum[n]*k+LAKE[n]*own;show()}
  else if(v>=top){const one=chance(wx,y,seed^22);put((.1+.2*one*one+.16*(1-smooth(0,.02,v-top))+.1*chance(wx,floor(y/3),seed^24))*.9,HILLS[0],HILLS[1],HILLS[2],.12)}
  else{sky(u,v);if(chance(x+star,y,seed^25)>.988){const size=chance(x+star,y,seed^26),k=(.1+.55*size**3)*(.72+.28*sin(t*(.6+size)+size*40))*max(0,1-1.6*max(sum[0],sum[1],sum[2]));for(let n=0;n<3;n++)sum[n]+=STAR[n]*k}show()}}}}

const KINDS={shore,moon,aurora};
/* the scene on a canvas, as large as the page shows it. It moves while go() says so; without that it is a still picture */
function show(canvas,kind,go,seed=7,from=200){
 const k=min(2,devicePixelRatio||1),W=canvas.clientWidth,H=canvas.clientHeight,ch=max(9,round(min(W,H)/52)),cw=round(ch*.6),w=cw*k|0,h=ch*k|0,cols=Math.ceil(W*k/w),rows=Math.ceil(H*k/h),x=canvas.getContext('2d',{alpha:false});
 canvas.width=W*k;canvas.height=H*k;if(!cols||!rows)return{wake(){},stop(){}};
 /* how much of each point of its place each character covers */
 const s=document.createElement('canvas'),y=s.getContext('2d',{willReadFrequently:true});s.width=w*16;s.height=h;y.font=`500 ${h*1.02}px ui-monospace,"JetBrains Mono",Menlo,Consolas,monospace`;y.textAlign='center';y.fillStyle='#fff';
 [...RAMP].forEach((c,i)=>{y.save();y.beginPath();y.rect(i*w,0,w,h);y.clip();y.fillText(c,i*w+w/2,h*.8);y.restore()});const d=y.getImageData(0,0,w*16,h).data,masks=new Uint8Array(16*w*h);
 for(let c=0;c<16;c++)for(let p=0;p<w*h;p++)masks[c*w*h+p]=d[(floor(p/w)*w*16+c*w+p%w)*4+3];
 const dv=1/rows,grid={cols,rows,du:dv*w/h,dv,wide:dv*w/h*cols},now=new Int32Array(cols*rows*5),held=new Int32Array(cols*rows*5).fill(-1),img=x.createImageData(cols*w,rows*h),px=new Uint32Array(img.data.buffer);
 let raf=0,then=0,t=from,over=false;
 const paint=()=>{out=now;KINDS[kind](grid,seed,t);for(let n=0;n<cols*rows;n++){const a=n*5;if(now[a]===held[a]&&now[a+1]===held[a+1]&&now[a+2]===held[a+2]&&now[a+3]===held[a+3]&&now[a+4]===held[a+4])continue;for(let q=0;q<5;q++)held[a+q]=now[a+q];
   const r=now[a+1],g=now[a+2],b=now[a+3],B=now[a+4],br=B>>16,bg=B>>8&255,bb=B&255,m0=now[a]*w*h,p0=floor(n/cols)*h*cols*w+n%cols*w;
   for(let j=0,m=m0;j<h;j++){let p=p0+j*cols*w;for(let i=0;i<w;i++,m++,p++){const c=masks[m]/255;px[p]=0xff000000|(bb+(b-bb)*c)<<16|(bg+(g-bg)*c)<<8|br+(r-br)*c}}}
  x.putImageData(img,0,0)};
 const step=time=>{raf=0;if(over)return;if(go()){raf=requestAnimationFrame(step);if(time-then<62)return;t+=min(.2,then?(time-then)/1000:0);then=time;paint()}else then=0};
 paint();raf=requestAnimationFrame(step);
 /* wake: it may move again. stop: this canvas gets another scene, or none */
 return{wake(){if(!raf&&!over)raf=requestAnimationFrame(step)},stop(){over=true;cancelAnimationFrame(raf)}}}
return{show}})();
