/* The page /upcoming/: the pictures and the mock-up of the desktop. It stores nothing and loads nothing but the page's own pictures. */
{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const still={matches:false};
let S={layout:'mac',menu:'start',tab:{mac:'dock',win:'task'},tile:'0',edge:'bottom',align:'center',hide:'0',hide2:'0',card:'',find:'',lit:-1,look:'auto',accent:'auto',door:'rain',head:false,bright:100,vol:60,mute:false,dnd:false,left:0,mins:30,mo:0,
 on:{wifi:true,bt:true,plane:false,save:false,night:false,dark:true},notes:[0,1,2],scene:'yakushima',pic:'yakushima',fy:'island',names:'0',idle:'blank',play:true,grow:1.5,fold:'1',glass:'1',wins:'1',rec:false,timer:false,
 lay:'even',skin:'full',ajar:'',recent:'1',short:['net','files','gear'],all:false,box:null,form:'small',kind:'All',page:0,pins:[0,1,10,3,{name:'Media',apps:[16,15,4,17]},5,6,14,11,2,7,8,12,18,25],
 folds:['wifi','shield','game','weather','sound','batt'],w:['clock','weather','sun','next','batt','media','month','system']};
const PICS=JSON.parse($('#pics').textContent);
/* the wallpapers that move, made of characters (scenes.js); the small picture is for the buttons and for what lies behind frosted glass */
const LIVE={shore:{town:'Shore',tint:'#141d1f',acc:'#ecdcb8',strong:'#c9ad78',img:'/upcoming/img/shore.webp'},moon:{town:'Moon in the rain',tint:'#13151b',acc:'#e3e9f6',strong:'#a9b9d6',img:'/upcoming/img/moon.webp'},aurora:{town:'Northern lights',tint:'#0b1a22',acc:'#b0f3d6',strong:'#43cf97',img:'/upcoming/img/aurora.webp'}},WALLS={...PICS,...LIVE};
let live=null,saver=null;
const FROM={shore:200,moon:430,aurora:200},moving=()=>seen&&!still.matches&&!document.hidden;
function paintLive(anew){const c=$('#live'),k=LIVE[S.scene]?S.scene:'';if(k===(c.dataset.id||'')&&!anew)return;live?.stop();live=null;c.dataset.id=k;c.hidden=!k;if(k)live=Scenes.show(c,k,()=>moving()&&!saver&&!locked,7,FROM[k])}
/* the screensaver covers the desktop until a click or a key */
function save(k){wakeUp();clearTimeout(start);const b=$('#saver'),rain=k==='rain',s=rain?pour():Scenes.show($('canvas',b),k,moving,11,FROM[k]);b.classList.add('on');
 saver={wake(){s?s.wake():pour()},stop(){s?.stop();b.classList.remove('on');if(rain)$('#rain').classList.remove('on')},end(e){if(e.type==='keydown'){e.preventDefault();e.stopPropagation()}wakeUp()}};for(const e of['pointerdown','keydown'])addEventListener(e,saver.end,true)}
function wakeUp(){if(!saver)return;for(const e of['pointerdown','keydown'])removeEventListener(e,saver.end,true);saver.stop();saver=null;live?.wake()}
const root=document.documentElement,bar=()=>root.style.setProperty('--sb',innerWidth-root.clientWidth+'px');root.classList.add('js');bar();addEventListener('resize',bar);
const desk=$('#desk'),use=(n,c='i')=>`<svg class="${c}"><use href="#${n}"/></svg>`;

/* ---------- pictures ---------- */
const rnd=s=>()=>(s=s*16807%2147483647)/2147483647;
const n1=v=>v.toFixed(1),path=(p,z='Z')=>p.map((q,i)=>(i?'L':'M')+n1(q[0])+' '+n1(q[1])).join('')+z;
const el=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
/* a Japanese maple leaf with seven lobes, point up */
const leafD=(()=>{const a=[-125,-82,-40,0,40,82,125],l=[.5,.78,.95,1.08,.95,.78,.5],at=(d,q)=>[Math.sin(d*Math.PI/180)*q,-Math.cos(d*Math.PI/180)*q],p=[[-.05,.12]];
 a.forEach((d,i)=>{p.push(at(d-13,l[i]*.52),at(d,l[i]),at(d+13,l[i]*.52));if(i<6)p.push(at((d+a[i+1])/2,.27))});p.push([.05,.12],[.05,.62],[-.05,.62]);return p})();
const leaf=(x,y,s,rot,c,o=1)=>{const k=Math.cos(rot)*s,m=Math.sin(rot)*s;return el(path(leafD.map(([a,b])=>[x+a*k-b*m,y+a*m+b*k])),c,o<1?`opacity="${o}"`:'')};
const purple=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="a" cx=".13" cy=".3" r=".5"><stop stop-color="#6a45b4"/><stop offset="1" stop-color="#6a45b4" stop-opacity="0"/></radialGradient><radialGradient id="b" cx=".88" cy=".6" r=".42"><stop stop-color="#48298a"/><stop offset="1" stop-color="#48298a" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="1000" fill="#150d28"/><rect width="1600" height="1000" fill="url(#a)"/><rect width="1600" height="1000" fill="url(#b)"/></svg>`;
/* four songs, each with the art of its cover; the last has none and takes the color of the wallpaper */
let paper='#ff8f74',nth=0;const SONGS=[{name:'Lanterns on the Water',by:'The Night Ferry',len:217},
 {name:'Slow Embers',by:'Harbor Lights',len:206,art:'<rect width="60" height="60" fill="#33131c"/><circle cx="-6" cy="34" r="60" fill="#6b1f22"/><circle cx="-6" cy="33" r="52" fill="#a5331f"/><circle cx="-6" cy="32" r="44" fill="#d65a24"/><circle cx="-6" cy="31" r="36" fill="#ec8f3a"/><circle cx="-6" cy="30" r="28" fill="#f5c26b"/><circle cx="-6" cy="29" r="20" fill="#fbe9bd"/>'},
 {name:'Moss and Rain',by:'Cedar Road',len:184,art:'<rect width="60" height="60" fill="#1d5a52"/><circle cx="20" cy="18" r="8" fill="#e8d26a"/><path d="M-2 44 14 24l10 13L40 16l22 30v16H-2Z" fill="#2f7a55"/><path d="M-2 52 12 38l12 11 14-15 24 20v8H-2Z" fill="#3f9a5a"/><path d="M8 4l-3 8M34 5l-3 8M50 8l-3 8M42 22l-3 8M56 26l-3 8" stroke="#bfe3d0" stroke-width="1.6" stroke-linecap="round"/>'},
 {name:'First Take',by:'Garage Session',len:151,bare:1,art:'<rect width="60" height="60" fill="#2b2d38"/><use href="#note" x="15" y="15" width="30" height="30" style="color:#aab0c4"/>'}];
const SONG=()=>SONGS[nth];
/* a color a little stronger, and on a dark ground brighter by its own light before any white is mixed in: a deep blue stays a deep blue */
const vivid=(m,on)=>{const top=Math.max(...m,1),c=m.map(v=>Math.max(0,top-(top-v)*1.15)),as=k=>'#'+c.map(v=>Math.round(Math.min(255,v*k)).toString(16).padStart(2,'0')).join(''),q=on==='#000000'?2:3,g=lum(on);if(g>.18)return clear(as(1),on,3);let k=Math.max(1,122/top);while(k*top<255&&(lum(as(k))+.05)/(g+.05)<q)k*=1.05;return clear(as(Math.min(k,255/top)),on,q)};
/* the bars are a window on a very soft copy of the cover: twelve spots of it, each the mean of its part, every one made readable on its ground */
const washes={};function wash(on){const q=SONG(),key=on+(q.bare?paper:q.name);if(washes[key])return washes[key];const c=document.createElement('canvas'),x=c.getContext('2d');c.width=4;c.height=3;x.fillStyle=clear(paper,on,3);x.fillRect(0,0,4,3);washes[key]=c;if(q.bare)return c;
 const i=new Image;i.onload=()=>{const g=document.createElement('canvas'),y=g.getContext('2d');g.width=g.height=60;y.drawImage(i,0,0,60,60);const d=y.getImageData(0,0,60,60).data;for(let n=0;n<12;n++){const m=[0,0,0];for(let k=0;k<300;k++)for(let v=0;v<3;v++)m[v]+=d[4*((((n>>2)*20+(k/15|0))*60)+n%4*15+k%15)+v]/300;x.fillStyle=vivid(m,on);x.fillRect(n%4,n>>2,1,1)}};i.src=url(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" width="60" height="60">${q.art}</svg>`);return c}
const url=s=>`data:image/svg+xml,${encodeURIComponent(s)}`;
/* a color moved toward black or white until it stands out against the ground by the ratio q */
const hexes=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),clear=(h,on,q)=>{const g=lum(on),to=g>.18?0:255,c=hexes(h);for(let i=0;;i+=5){const m='#'+c.map(v=>Math.round(v+(to-v)*i/100).toString(16).padStart(2,'0')).join(''),l=lum(m);if(i>=100||(Math.max(l,g)+.05)/(Math.min(l,g)+.05)>=q)return m}};
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
/* the picture on the desktop: every pixel of it as a square, the subject in sight, the colours of the panels out of it */
function paintWall(){const p=WALLS[S.scene],w=$('#wall'),src=p?p.img:url(purple);const c=p||{tint:'#120a22',acc:'#cbb4ff',strong:'#a583ff'},own=lum(c.tint)>.4;
 if(w.dataset.id!==S.scene){w.dataset.id=S.scene;w.src=src;}
 /* taskbar, cards, dock, top bar and widgets are light or dark together: as the wallpaper is, or as picked */
 S.on.dark=S.look==='auto'?!own:S.look==='dark';
 const light=!S.on.dark,look=S.scene+light+S.accent,ground=light?'#f1eff6':'#141726',mine=S.accent!=='auto',strong=clear(mine?S.accent:c.strong,ground,3);paper=c.strong;desk.dataset.dark=light?0:1;
 if(w.dataset.look!==look){w.dataset.look=look;const set=(k,v)=>desk.style.setProperty(k,v),mix=(a,n,b)=>`color-mix(in srgb,${a} ${n}%,${b})`,tint=own===light?c.tint:light?mix(c.tint,14,'#eceaf2'):mix(c.strong,10,'#141726');
  set('--tint',mix(tint,own!==light?92:light?70:74,'transparent'));set('--solid',tint);set('--sheet',light?mix(tint,55,'#fbfafd'):own?tint:mix(tint,78,'#05060c'));set('--acc',mine?clear(S.accent,ground,8):own===light?c.acc:light?mix(c.strong,25,'#1d1a2b'):mix(c.strong,45,'#fff'));set('--strong',strong);set('--onstrong',lum(strong)>.2?'#15102a':'#fff');set('--fg',light?'#17233f':'#fff');set('--rim',light?'rgba(255,255,255,.75)':'rgba(255,255,255,.16)');$('#shoji').style.setProperty('--fg','#241812');letters(clear(mine?S.accent:c.strong,'#05030a',2))}
 desk.dataset.live=LIVE[S.scene]?1:0;paintLive();if(!PICS[S.scene]){w.style.left=0;return}
 const k=desk.clientHeight/360,v=desk.clientWidth/k,x=Math.max(0,Math.min(860-v,v<=330?p.xp+(240-v)/2:p.x9+320-v/2));w.style.left=(v>=860?(desk.clientWidth-860*k)/2:-x*k)+'px'}

/* ---------- the pictures above ---------- */
function paintPic(jump){const p=PICS[S.pic],roll=$('#roll'),w=roll.clientWidth,k=w<900?1:w<2600?2:3,b=$('#big');
 if(b.dataset.id!==S.pic){b.dataset.id=S.pic;b.src=p.img;b.alt=p.alt;jump=1}
 b.width=860*k;b.height=360*k;$('#ptitle').textContent=p.town;const why=p.why;$('#pwhy').textContent=why;$('#pwhy').hidden=!why;$('#pline').textContent=p.line;$('#pnote').textContent=p.note;
 if(jump)roll.scrollTo({left:(w<900?(p.xp+120)*k:430*k)-w/2,behavior:'instant'});
 $$('#picks a').forEach(q=>q.dataset.id===S.pic?q.setAttribute('aria-current','true'):q.removeAttribute('aria-current'))}
$('#scenes').innerHTML=Object.entries(PICS).map(([k,p])=>`<button class="b" value="${k}">${p.town}</button>`).join('')+'<button class="b" value="purple">Current wallpaper</button><span>Moving, made of characters</span>'+Object.entries(LIVE).map(([k,p])=>`<button class="b" value="${k}">${p.town}</button>`).join('');
$('#picks').onclick=e=>{const b=e.target.closest('a');if(!b||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();S.pic=S.scene=b.dataset.id;paint();$('#roll').scrollIntoView({block:'nearest',behavior:still.matches?'instant':'smooth'})};

/* asanoha: a grid of equal triangles, each joined from its middle to its corners */
function asanoha(c,w,row){const s=78,h=s*Math.sqrt(3)/2,H=2*h,m=s/2;const L=[[0,0,s,0],[0,h,s,h],[0,0,m,h],[s,0,m,h],[0,H,m,h],[s,H,m,h],
 [m,h/3,0,0],[m,h/3,s,0],[m,h/3,m,h],[m,5*h/3,0,H],[m,5*h/3,s,H],[m,5*h/3,m,h],[0,2*h/3,0,0],[0,2*h/3,m,h],[s,2*h/3,s,0],[s,2*h/3,m,h],[0,4*h/3,0,H],[0,4*h/3,m,h],[s,4*h/3,s,H],[s,4*h/3,m,h],[0,h,0,2*h/3],[0,h,0,4*h/3],[s,h,s,2*h/3],[s,h,s,4*h/3]];
 return url(`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${row?34:H.toFixed(2)}" viewBox="0 0 ${s} ${row?h:H}" preserveAspectRatio="none"><path d="${L.filter(q=>!row||q[1]<=h&&q[3]<=h).map(q=>`M${q[0]} ${q[1]}L${q[2]} ${q[3]}`).join('')}" stroke="${c}" stroke-width="${w}" fill="none"/></svg>`)}
$('#asa').style.backgroundImage=`url("${asanoha('rgba(255,255,255,.34)',1.6,1)}")`;
$('#ranma').style.backgroundImage=`url("${asanoha('#5a3a27',3)}")`;
{const r=rnd(5);let o='';o+='<path d="M620 40C480 120 420 130 300 180C200 220 150 300 60 330M430 128C400 230 380 280 300 340M300 180C290 120 240 90 190 70" stroke="#8d7a66" stroke-width="13" stroke-linecap="round" fill="none"/>';
 for(let i=0;i<70;i++){const g=[[620,40,60,330],[430,128,300,340],[300,180,190,70]][i%3],t=r();o+=leaf(g[0]+(g[2]-g[0])*t+(r()-.5)*120,g[1]+(g[3]-g[1])*t+(r()-.4)*110,16+r()*22,r()*6.28,'#8d7a66')}
 $('#shoji').style.setProperty('--shadow',`url("${url(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 900" width="620" height="900" preserveAspectRatio="xMidYMin slice"><g opacity=".34">${o}</g></svg>`)}")`)}

/* ---------- the digital rain, as the start screen of Labyrinth OS draws it ---------- */
const GLYPH=[...'0123456789ABCDEFGHJKLMNPQRSTUVWXYZ<>=+*:.|'];let sheet=null,ink='',drops=[],start=0,wave=0,then=0;
/* every character in ten steps of brightness, the last one the white head; some are mirrored */
function letters(c,anew){if(c===ink&&!anew)return;ink=c;const[w,h]=desk.clientWidth<=680?[13,18]:[18,24],k=Math.min(2,devicePixelRatio||1),s=document.createElement('canvas'),x=s.getContext('2d'),[r,g,b]=hexes(c);s.width=GLYPH.length*w*k;s.height=10*h*k;x.scale(k,k);x.font=`${h*.79}px "Atkinson Hyperlegible",monospace`;x.textAlign='center';x.textBaseline='middle';
 for(let l=0;l<10;l++){const q=l/9,up=v=>v+(255-v)*q*q*.45|0;x.fillStyle=l===9?'#f0eaff':`rgba(${up(r)},${up(g)},${up(b)},${(25+225*q**1.3)/255})`;GLYPH.forEach((t,i)=>{x.save();x.translate(i*w+w/2,l*h+h/2);if(i%5<3)x.scale(-1,1);x.fillText(t,0,0);x.restore()})}
 sheet={s,k,w,h}}
const any=()=>Math.random()*GLYPH.length|0,column=(h,first)=>({c:Array.from({length:10+Math.random()*25|0},any),y:first?Math.random()*h*1.4-h*.4:-Math.random()*h*.5,v:2+(Math.random()*6|0)});
/* it falls as long as it can be seen */
function pour(){const r=$('#rain'),c=$('canvas',r);r.classList.add('on');cancelAnimationFrame(wave);letters(ink,1);const{s,k,w,h}=sheet,W=desk.clientWidth,T=desk.clientHeight,x=c.getContext('2d');c.width=W*k;c.height=T*k;drops=Array.from({length:Math.ceil(W/w)},()=>column(T,1));then=0;
 const step=t=>{const n=then?Math.min(6,Math.round((t-then)/16.6)):1;if(n){then=t;const S=sheet.s;x.fillStyle='#05030a';x.fillRect(0,0,c.width,c.height);
   drops.forEach((d,i)=>{d.y+=d.v*n;const m=d.c.length;if(d.y-m*h>T){drops[i]=column(T);return}if(Math.random()<.04)d.c[Math.random()*m|0]=any();
    d.c.forEach((g,j)=>{const y=d.y-(m-1-j)*h;if(y>-h&&y<T)x.drawImage(S,g*w*k,(j*9/(m-1)|0)*h*k,w*k,h*k,i*w*k,Math.round(y)*k,w*k,h*k)})})}
  if(!still.matches&&seen&&(r.classList.contains('on')||getComputedStyle(r).visibility==='visible'))wave=requestAnimationFrame(step)};wave=requestAnimationFrame(step)}

/* ---------- widgets ---------- */
const two=n=>String(n).padStart(2,'0');
const ring=(p,c,mid,z=52)=>`<svg class="ring" width="${z}" height="${z}" viewBox="0 0 44 44"><circle cx="22" cy="22" r="18" fill="none" stroke="color-mix(in srgb,currentColor 22%,transparent)" stroke-width="5"/><circle cx="22" cy="22" r="18" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="${p} 100" transform="rotate(-90 22 22)"/>${mid}</svg>`;
const W={
clock:['World clock',0,d=>{const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tokyo',hour:'2-digit',minute:'2-digit',weekday:'short'}).formatToParts(d),g=t=>p.find(q=>q.type===t).value;let t='';
 for(let i=0;i<60;i++){const a=i*6*Math.PI/180,x=Math.sin(a),y=-Math.cos(a),k=1/Math.max(Math.abs(x),Math.abs(y)),o=46,q=i%5?42.5:39.5;t+=`M${n1(50+x*k*o)} ${n1(50+y*k*o)}L${n1(50+x*k*q)} ${n1(50+y*k*q)}`}
 return`<svg viewBox="0 0 100 100" style="position:absolute;inset:3px"><path d="${t}" stroke="currentColor" stroke-width="1" opacity=".55"/></svg><div style="margin:auto;text-align:center"><em>Kyoto</em><div class="big acc">${g('hour')}:${g('minute')}</div><em>${g('weekday')}</em></div>`}],
weather:['Weather',0,()=>`<div class="row">Athens ${use('sunny','i')}</div><div class="big end">14°</div><em>Clear</em><span>H 16° &nbsp;L 9°</span>`],
sun:['Sunrise and sunset',0,d=>{const n=d.getHours()+d.getMinutes()/60,t=n/24,y=v=>28-Math.cos((v-.5)*2*Math.PI)*20;let q='';for(let i=0;i<=40;i++)q+=(i?'L':'M')+n1(i*2.5)+' '+n1(y(i/40));
 return`<div class="row">Sunset ${use('sunny','i')}</div><div class="big acc" style="font-size:1.75em">16:52</div><svg viewBox="-3 0 106 56" class="end" style="overflow:visible"><path d="M0 28H100" stroke="currentColor" stroke-dasharray="2 3" opacity=".5"/><path d="${q}" fill="none" stroke="var(--strong)" stroke-width="2.500"/><circle cx="${n1(t*100)}" cy="${n1(y(t))}" r="4.500" fill="currentColor"/></svg><em>Sunrise 07:21</em>`}],
batt:['Batteries',0,()=>{const g=(n)=>`<use href="#${n}" x="13" y="13" width="18" height="18" style="fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"/>`;return`<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;place-items:center;margin:auto;width:100%">${[[89,'#ffd84d','laptop'],[82,'#5fe08f','head'],[64,'#5fe08f','mouse'],[18,'#ff7d70','phone']].map(([p,c,n])=>ring(p,c,g(n),'44%').replace('width="44%" height="44%"','style="width:88%;height:auto"')).join('')}</div>`}],
month:['Month',0,d=>{const y=d.getFullYear(),m=d.getMonth(),f=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate();let s='',c=1-f;while(c<=n){s+='<tr>';for(let i=0;i<7;i++,c++)s+=`<td${c===d.getDate()?' class="now"':''}>${c>0&&c<=n?c:''}</td>`;s+='</tr>'}
 return`<span class="acc" style="line-height:1.2">${d.toLocaleDateString('en',{month:'long'})}</span><table class="end" style="--rows:${s.split('<tr>').length}"><tr>${[...'SMTWTFS'].map(q=>`<th>${q}</th>`).join('')}</tr>${s}</table>`}],
next:['Next event',1,d=>{const h=(d.getHours()+2)%24,left=120-d.getMinutes(),at=(d.getHours()*60+d.getMinutes())/14.4;return`<div><span class="big acc">${two(h)}:00</span> <em>in ${left/60|0} h ${left%60} min</em></div><span>Tea with the carpenter</span><svg class="end" viewBox="0 0 100 9" preserveAspectRatio="none" style="width:100%;height:15px"><rect width="100" height="9" rx="1.500" fill="color-mix(in srgb,currentColor 22%,transparent)"/>${[31,54].map(x=>`<rect x="${x}" width="6" height="9" fill="color-mix(in srgb,currentColor 42%,transparent)"/>`).join('')}<rect x="${n1(Math.min(94,h/.24))}" width="5" height="9" fill="var(--strong)"/><rect x="${n1(at)}" y="-1" width=".8" height="11" fill="currentColor"/></svg><em>1 more today</em>`}],
media:['Music',1,()=>`<div class="row" style="justify-content:flex-start"><svg class="cover" width="54" height="54" style="border-radius:12px"><use href="#cover"/></svg><div style="flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">${SONG().name}<br><em>${SONG().by}</em></div></div><div class="row end"><span class="keys" style="margin:0;gap:4px"><button aria-label="Previous song"><svg viewBox="0 0 24 24"><use href="#prev"/></svg></button><button class="pp" aria-label="Play or pause"><svg viewBox="0 0 24 24"><use href="#${S.play?'pause':'play'}"/></svg></button><button aria-label="Next song"><svg viewBox="0 0 24 24"><use href="#next"/></svg></button></span><canvas class="viz" data-n="20" width="200" height="56" style="width:100px;height:28px"></canvas></div>`],
system:['System',1,()=>`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:auto 0;text-align:center">${[[18,'#6fb7ff','CPU'],[50,'#c79bff','GPU'],[73,'#5fe08f','Memory'],[41,'#ffb95e','Disk']].map(([p,c,n])=>`<div>${ring(p,c,`<text x="22" y="26">${p}</text>`).replace('width="52" height="52"','style="width:min(100%,58px);margin:auto"')}<em>${n}</em></div>`).join('')}</div>`],
world:['Three cities',1,d=>`<div style="display:grid;grid-template-columns:repeat(3,1fr);margin:auto 0;text-align:center">${[['Athens','Europe/Athens'],['Reykjavík','Atlantic/Reykjavik'],['Kyoto','Asia/Tokyo']].map(([n,z])=>{const[h,m]=new Intl.DateTimeFormat('en-GB',{timeZone:z,hour:'2-digit',minute:'2-digit'}).format(d).split(':').map(Number);return`<div><svg viewBox="0 0 44 44" style="width:min(80%,56px);margin:auto"><circle cx="22" cy="22" r="20" fill="${h>6&&h<18?'#f3ecdf':'#1a2547'}" stroke="rgba(255,255,255,.4)"/><g stroke="${h>6&&h<18?'#1a2547':'#fff'}" stroke-linecap="round"><path d="M22 22V13" stroke-width="3" transform="rotate(${h*30+m/2} 22 22)"/><path d="M22 22V8" stroke-width="2" transform="rotate(${m*6} 22 22)"/></g></svg>${two(h)}:${two(m)}<br><em>${n}</em></div>`}).join('')}</div>`],
note:['Note',0,()=>`<span class="acc">Gate</span><em style="line-height:1.4">Cedar boards<br>Black hinges<br>Ask about the lattice</em>`]};
function paintWidgets(){const d=new Date(),g=$('#wg');
 g.innerHTML=S.w.map(k=>`<div class="w glass${W[k][1]?' m':''}">${W[k][2](d)}</div>`).join('');fit()}
/* only whole rows that have room above the dock or the taskbar */
function fit(){const g=$('#wg'),end=desk.clientHeight-(desk.clientWidth<=680?S.layout==='mac'?228:210:edges().b+10);
 $$('.w',g).forEach(w=>w.style.display='');$$('.w',g).forEach(w=>{if(g.offsetTop+w.offsetTop+w.offsetHeight>end)w.style.display='none'})}
/* what the bar, the dock or the taskbar take from each edge */
const side=()=>S.layout==='win'&&(S.edge==='left'||S.edge==='right'),thick=()=>side()?62:50;
const hid=()=>S[S.layout==='win'?'hide':'hide2']==='1',deep=()=>S.layout==='win'?thick():desk.clientWidth<=680?70:78;
function edges(){const e={t:0,r:0,b:0,l:0};if(S.layout==='mac'){e.t=30;if(!hid())e.b=deep()}else if(!hid())e[S.edge[0]]=thick();return e}

/* ---------- bar, dock, taskbar ---------- */
const extra=['shield','game','weather'],sys={wifi:'Network',shield:'Security',game:'Games',weather:'Weather',sound:'Sound',batt:'Battery'};
const apps=[['Minos','#2d5596','minos',1,0,'System'],['Browser','#d0502f','globe',1,0,'Internet'],['Terminal','#141b30','term',1,0,'System'],['Saga','#d79a2b','saga',1,0,'Office'],['Music','#b93a56','note',0,0,'Media'],['Agora','#7a56c8','agora',0,0,'System'],['Daedalus','#23736f','daedalus',0,0,'Design'],['Calculator','#4a5a3c','calc',1,1,'Office'],['Settings','#56617c','gear',0,0,'System'],['Trash','','trash',0,2],
 ...[['Mail','#2f74c9','mail','Internet'],['Maps','#3a8a58','pin','Internet'],['Messages','#2b8f86','chat','Internet'],['Reader','#8a5a34','book','Office'],['Calendar','#c2443c','days','Office'],['Camera','#3b4458','cam','Media'],['Photos','#a94f8c','photo','Media'],['Apollo','#5b3fa6','apollo','Media'],['Chess','#6b5140','pawn','Games'],['Cards','#2f7d4a','cards','Games'],['Blocks','#b8691b','blocks','Games'],
  ['Paint','#9a4a9e','paint','Design'],['Sarina','#3a2a63','sarina','Tools'],['Icarus','#8f3140','icarus','Tools'],['Clock','#2b3a5c','clock','Tools'],['Task Manager','#2a7580','chart','System'],['Event Viewer','#646a7c','logs','System'],['Limbo','#4a3f95','limbo','System']].map(([n,c,g,k])=>[n,c,g,0,1,k])];
const tile=([n,c,g])=>`<svg viewBox="0 0 64 64">${c?`<rect x="2" y="2" width="60" height="60" rx="17" fill="${c}"/>`:''}<use href="#${g}" x="${c?15:9}" y="${c?15:9}" width="${c?34:46}" height="${c?34:46}" style="color:${c?'#fff':'inherit'}"/></svg>`;
const dock=$('#dock'),shelf=$('.shelf'),tip=$('#tip');
/* three parts with a line between them: pinned apps, open ones that are not pinned, the Trash */
const part=a=>a[4]||0,docked=()=>apps.filter(a=>part(a)!==1||a[3]).sort((a,b)=>part(a)-part(b)||(part(a)===1?a[3]-b[3]:0));
/* an app starts: the open ones that are not pinned stand in the order they were opened in */
let starts=1,newest;const begin=a=>{newest=a;a.on=1;a[3]||=++starts};
let mine=[],spot=[],t=0,want=0,px=0,raf=0,last=0,over=-1;
const opens=['Apps','#434d70','apps9'];
function fillDock(){const spare=a=>part(a)===1||desk.clientWidth<=680&&[2,4,5,6,S.menu==='drawer'?3:2].includes(apps.indexOf(a));mine=[...S.menu==='drawer'?[opens]:[],...docked().filter(a=>part(a)||a.on||!spare(a))];/* what has no room: the app that is open the longest, then the last pinned one, never the one just started */while(mine.length*(size()+G)+2*LINE>desk.clientWidth-14){const q=mine.filter(a=>a!==opens&&a!==newest&&part(a)<2),o=q.filter(spare).sort((a,b)=>a[3]-b[3])[0]||q.at(-1);if(!o)break;mine.splice(mine.indexOf(o),1)}$$('button,i',dock).forEach(b=>b.remove());
 mine.forEach((a,i)=>{const b=document.createElement('button');b.innerHTML=tile(a);b.setAttribute('aria-label',a[0]);if(a[3])b.className='run';dock.append(b);
  b.onfocus=()=>{if(b.matches(':focus-visible')){px=rest(i);want=1;go()}};b.onblur=()=>{want=0;go()};b.onclick=()=>launch(i);if(a===opens){b.id='appsb';b.dataset.card='drawer';b.onclick=()=>{card('drawer',true);if(!S.card)$('#appsb').focus({preventScroll:true})}}if(i&&part(mine[i-1])!==part(a))b.before(document.createElement('i'))});place()}
const G=8,LINE=11,size=()=>desk.clientWidth<=680?42:48,left=()=>(dock.clientWidth-spot.at(-1)-size())/2,rest=i=>left()+spot[i]+size()/2;
function launch(i){const b=$$('button',dock)[i];if(!b)return;begin(mine[i]);b.classList.add('run','hop');setTimeout(()=>b.classList.remove('hop'),700);if(hid()){peek(true);setTimeout(leave,500)}}
/* the size of an icon falls off with the distance of the pointer as a squared cosine; the spot under the pointer stays under it */
function place(){const b=size(),n=mine.length,step=b+G;let far=0;spot=mine.map((a,i)=>i?far+=step+(part(mine[i-1])!==part(a)?LINE:0):0);const L=left(),gap=i=>i<n-1?spot[i+1]-spot[i]-b:G,max=still.matches?1:S.grow,grow=1+(max-1)*(t*t*(3-2*t)),reach=2.7*step,p=px-L;
 const w=mine.map((_,i)=>{const d=Math.abs(p-spot[i]-b/2);return b*(1+(grow-1)*(d<reach?Math.cos(d/reach*Math.PI/2)**2:0))});
 const q=Math.max(0,Math.min(p,spot[n-1]+b)),k=spot.findLastIndex(s=>s<=q),f=q-spot[k];let x=L+q-Math.min(f,b)/b*w[k]-Math.max(0,f-b);for(let i=0;i<k;i++)x-=w[i]+gap(i);
 const from=x,big=b*2.2,lines=$$('i',dock);let l=0;over=want?k:-1;
 $$('button',dock).forEach((e,i)=>{e.style.width=e.style.height=big+'px';e.style.transform=`translateX(${x.toFixed(2)}px) scale(${(w[i]/big).toFixed(4)})`;if(i===over){tip.textContent=mine[i][0];tip.style.transform=`translate(calc(${(x+w[i]/2).toFixed(1)}px - 50%),${-(26+w[i])}px)`}x+=w[i]+gap(i);if(gap(i)>G)lines[l++].style.transform=`translateX(${(x-gap(i)/2).toFixed(1)}px)`});
 tip.style.opacity=want?1:0;shelf.style.left=from-11+'px';shelf.style.width=x-G-from+22+'px'}
function go(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
function tick(now){const d=(now-last)/130;last=now;t=still.matches?want:want>t?Math.min(want,t+d):Math.max(want,t-d);place();raf=t===want?0:requestAnimationFrame(tick)}
const at=e=>{px=e.clientX-dock.getBoundingClientRect().left};
const near=e=>{const r=dock.getBoundingClientRect();return e.clientY>r.bottom-(want?92:74)&&e.clientX>r.left+left()-24&&e.clientX<r.right-left()+24};
dock.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&!want)return;if(e.pointerType!=='touch'&&!near(e)){want=0;return go()}at(e);want=1;if(t===1)place();go()});
dock.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&near(e)){at(e);want=1;go()}});
for(const n of['pointerleave','pointerup','pointercancel'])dock.addEventListener(n,e=>{if(e.pointerType==='touch'||n==='pointerleave'){want=0;go()}});
function paintBar(){const ic=(k,tag='span')=>`<${tag} class="pill" title="${sys[k]}">${use(k)}</${tag}>`,out=Object.keys(sys).filter(k=>!S.folds.includes(k)),narrow=desk.clientWidth<=680;
 $('#folded').innerHTML=S.folds.map(k=>ic(k)).join('');$('#stay').innerHTML=out.map(k=>ic(k)).join('');$('#stay2').innerHTML=extra.filter(k=>!S.folds.includes(k)).map(k=>use(k)).join('');$('#unfold2').hidden=!extra.some(k=>S.folds.includes(k));
 $('#status').innerHTML=(S.on.wifi?use('wifi'):use('plane'))+use(S.mute||!S.vol?'quiet':'sound')+use('batt');
 $('#apps').innerHTML=`<button class="a" id="startb" type="button" data-card="start" aria-label="Start menu"><svg class="i f" viewBox="0 0 24 24" style="color:var(--acc)"><use href="#logo"/></svg></button>`+docked().filter(a=>part(a)<2).map(a=>[a,apps.indexOf(a)]).map(([a,i])=>`<button class="a${a[3]?' run':''}${S.lit===i?' on':''}" type="button" value="${i}" aria-label="${a[0]}" aria-pressed="${S.lit===i}">${tile(a)}</button>`).join('');
 $$('#which button').forEach(b=>b.remove());$('#which').insertAdjacentHTML('beforeend',Object.keys(sys).map(k=>`<button class="b" value="${k}" aria-pressed="${S.folds.includes(k)}">${sys[k]}</button>`).join(''))}

/* ---------- Fylgja ---------- */
let say='',sayT,open=false,locked='',seen=true;const fy=$('#fy');
/* the bar makes room beside the island: one thing after the other gives way until the island has the width it needs */
function room(need){const wd=q=>$(q).offsetWidth,narrow=desk.clientWidth<=680,d=desk.dataset;if(!wd('.bar'))return 999;
 const free=folded=>{const L=$('.bar .sp').offsetLeft+6,R=['#unfold','#rec','#stay','.bar .now'].reduce((a,q)=>a+(wd(q)?wd(q)+6:0),6)+folded;return desk.clientWidth-2*Math.max(L,R)-(S.fy==='notch'?20:4)-circles()};
 d.narrow=narrow?'1':'0';d.few='0';d.short=d.under=narrow?'1':'0';if(!narrow&&free($('#folded').scrollWidth+6)<need)d.under='1';
 for(const k of['short','few'])if(free(0)<need)d[k]='1';return free(0)-(d.under==='0'&&S.fold==='0'?$('#folded').scrollWidth*2+12:0)}
/* what lasts stands in the island itself while nothing plays, else in a circle beside it */
const lasts=()=>S.play?'song':S.head?'buds':S.dnd?'moon':'rest',beside2=()=>{const f=say||lasts(),by={moonb:S.dnd&&f!=='moon'&&f!=='dnd',budsb:S.head&&f!=='buds'&&f!=='head',second:S.timer};let n=less;for(const k in by)if(n&&by[k]){by[k]=false;n--}return by};
/* how many of them a narrow taskbar has no room for */
let less=0;
/* the room those circles take */
const circles=()=>Object.values(beside2()).filter(Boolean).length*33;
/* the day beside the open player (macOS Style, where there is room): the island has the date and the events; the notch the week, the next event and the newest
   notifications, or, when there are none, a large date over the events */
let withSong=true;
const wideFy=()=>S.layout==='mac'&&desk.clientWidth>=640;
function agenda(){const d=new Date(),h=d.getHours(),at=(a,m)=>`${two((h+a)%24)}:${m}`,notch=S.fy==='notch',news=notch&&!S.dnd?S.notes.filter(i=>i!==1):[],DAY=d.toLocaleDateString('en-US',{weekday:'short'}).toUpperCase(),
  ev=[['Tea with the carpenter',at(2,'00'),at(3,'00'),'o'],['Walk to the shrine',at(4,'30'),at(5,'30'),'']],list=ev.map(([n,a,b,c])=>`<li class="ev ${c}"><b>${n}</b><span>${a} – ${b}</span></li>`).join('');
 if(news.length){const week=[-2,-1,0,1,2].map(n=>{const q=new Date(d);q.setDate(d.getDate()+n);return`<span class="${n?'':'now'}${n===0||n===1?' has':''}"${n?'':' aria-current="date"'}><small>${q.toLocaleDateString('en-US',{weekday:n?'narrow':'short'}).toUpperCase()}</small>${two(q.getDate())}</span>`}).join('');
  return['news',310,166,`<div class="week"><strong>${d.toLocaleDateString('en-US',{month:'short'})}</strong>${week}</div><ul><li class="nw t"><span>${ev[0][1]}</span><b>${ev[0][0]}</b></li>${news.slice(0,2).map(i=>`<li class="nw"><span>${NOTES[i][0]}</span><b>${NOTES[i][1]}</b></li>`).join('')}</ul>`]}
 if(notch)return['stack',220,192,`<p class="dated"><i>${DAY}</i><b>${d.getDate()}</b></p><ul>${list}</ul>`];
 const u=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));u.setUTCDate(u.getUTCDate()+4-(u.getUTCDay()||7));const wk=Math.ceil(((u-Date.UTC(u.getUTCFullYear(),0,1))/864e5+1)/7);
 return['isle',236,158,`<p class="dated"><i>${DAY}</i> ${d.getDate()} <small>W${wk}</small></p><ul>${list}</ul>`]}
/* Fylgja's views. The switch for them is there only while it is open: below the island, and inside the notch. Home is the player with the day; each other view has
   its width, its height and what is in it. The numbers in Stats are made up, and go up and down a little */
const line=d=>`<svg class="i" viewBox="0 0 24 24">${d}</svg>`,I={home:line('<path d="M4 11.5 12 5l8 6.500V19a1 1 0 0 1-1 1h-4.500v-5.500h-5V20H5a1 1 0 0 1-1-1Z"/>'),tray:line('<path d="M4 14.500 6.500 6h11L20 14.500V18a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 18ZM4 14.500h4.500l1 2.500h5l1-2.500H20"/>'),text:line('<path d="M5 7h14M5 12h14M5 17h8"/>'),link:line('<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>'),lock:line('<rect x="5.500" y="11" width="13" height="9" rx="2"/><path d="M8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>'),again:line('<path d="M19 12a7 7 0 1 1-2.200-5.100M19 4v4h-4"/>')};
const SWITCH=[['home','Home',I.home],['stats','Stats',use('chart')],['tray','Tray',I.tray],['grid','All sections',use('apps9')]],GRID=[['controls','Controls',use('gear')],['home','Today',use('days')],['stats','Stats',use('chart')],['news','Notifications',use('bell')],['walls','Wallpaper',use('photo')],['off','Power',use('power')]];
const METERS=[['Processor',12,9,'%'],['Graphics card',7,6,'%'],['Memory',38,1,'%'],['Disk',4,4,'%'],['Network',9,8,'']],TASK=apps.findIndex(a=>a[0]==='Task Manager');
let view='home',clip=[['text','Meet at the river gate at six'],['pic','A picture from Kurama'],['link','artifextech.sh/upcoming'],['text','Tea, rice, two lemons'],['link','artifextech.sh/labyrinth']],allClips=false,copied=false;
const VIEWS={stats:[330,218,()=>`<ul class="meters">${METERS.map(m=>`<li><span>${m[0]}</span><i><b></b></i><em></em></li>`).join('')}</ul><p class="busy"><span>Busiest: <b>Vivaldi</b>, <b>Minos</b></span><button class="fb" type="button" data-fy="task">Task Manager</button></p>`],
 tray:[330,()=>allClips?284:220,()=>`<p class="ft"><b>Clipboard</b><span role="status">${copied?'Copied':''}</span><button class="fb" type="button" data-fy="clips" title="Super+V" aria-expanded="${allClips}">${allClips?'Show less':'Show all'}</button></p><ul class="clips">${clip.slice(0,allClips?5:3).map((c,i)=>`<li><button type="button" data-fy="copy-${i}" title="Copy again">${c[0]==='pic'?`<img src="${PICS.kurama.img}" alt="">`:I[c[0]]}<span>${c[1]}</span></button></li>`).join('')}</ul><p class="droph">Files, pictures and links dropped here wait until you drag them out.</p>`],
 grid:[330,178,()=>`<div class="six">${GRID.map(g=>`<button type="button" data-fy="${g[0]}">${g[2]}<span>${g[1]}</span></button>`).join('')}</div>`],
 controls:[330,178,()=>`<div class="six">${Object.entries(TILES).map(([k,[n,i]])=>`<button type="button" data-fy="on-${k}" aria-pressed="${S.on[k]}">${use(i)}<span>${n}</span></button>`).join('')}</div>`],
 news:[330,()=>56+46*Math.max(1,S.notes.length),()=>`<p class="ft"><b>Notifications</b></p><ul class="fnews">${S.notes.map(i=>`<li><span>${NOTES[i][0]}</span><b>${NOTES[i][1]}</b></li>`).join('')||'<li><span>No new notifications</span></li>'}</ul>`],
 walls:[330,()=>24+Math.ceil(Object.keys(WALLS).length/4)*50,()=>`<div class="fwalls">${Object.entries(WALLS).map(([k,p])=>`<button type="button" data-fy="wall-${k}" aria-pressed="${S.scene===k}" aria-label="${p.town}" title="${p.town}"><img src="${p.img}" alt="" loading="lazy"></button>`).join('')}</div>`],
 off:[330,104,()=>`<div class="six">${[['lock','Lock'],['again','Restart']].map(([k,n])=>`<button type="button" data-fy="${k}">${I[k]}<span>${n}</span></button>`).join('')}</div>`]};
$('#views').innerHTML=SWITCH.map(([k,n,i])=>`<button type="button" data-fy="${k}" aria-label="${n}" title="${n}">${i}</button>`).join('');
const size0=v=>typeof v==='function'?v():v;
function meters(){if(!open||view!=='stats')return;$$('#fyview .meters li').forEach((e,i)=>{const[,at,by,u]=METERS[i],v=Math.max(1,Math.round(at+by*Math.sin(clockT*.7+i*2.1)*Math.sin(clockT*.23+i)));$('b',e).style.width=v+'%';$('em',e).textContent=u?v+u:(v/3).toFixed(1)+' MB/s'})}
/* a view inside the grid belongs to its button; the keyboard stays where it was, or goes to the view's first button */
function look2(k){view=k;copied=false;if(k!=='tray')allClips=false;paintFy();if(!fy.contains(document.activeElement)||document.activeElement===document.body)$('#fyview button,#views button',fy)?.focus({preventScroll:true})}
fy.addEventListener('click',e=>{const b=e.target.closest('button[data-fy]');if(!b)return;e.stopPropagation();const k=b.dataset.fy,key=!e.detail,again=()=>{paintFy();if(key)$(`#fyview [data-fy="${k}"]`)?.focus({preventScroll:true})};
 if(k==='home'||VIEWS[k]){look2(k);if(key&&!b.isConnected)$(`#views [aria-pressed=true]`)?.focus({preventScroll:true});return}
 if(k==='task'){const a=apps[TASK];begin(a);if(S.layout!=='mac')S.lit=TASK;shutFy();paint();if(S.layout==='mac')launch(mine.indexOf(a));return}
 if(k==='clips'){allClips=!allClips;return again()}
 if(k.startsWith('copy-')){clip.unshift(...clip.splice(+k.slice(5),1));copied=true;paintFy();if(key)$('#fyview [data-fy=copy-0]').focus({preventScroll:true});return}
 if(k.startsWith('on-')){turn2(k.slice(3));paint();return again()}
 if(k.startsWith('wall-')){S.scene=k.slice(5);paint();return again()}
 shutFy();if(k==='lock')$('#lock').click();else boot()});
function paintFy(){const win=S.layout==='win',v=side(),f=say||lasts(),narrow=desk.clientWidth<=680;let name=S.names==='1',w,h=36,tight=v;less=0;if(win&&!v)while(circles()&&place2(({rest:44,buds:36,moon:36}[f]||80)+circles())<0)less++;
 const by=beside2();for(const k in by)$('#'+k).hidden=!by[k];{const small=$$('.second',fy),shown=small.filter(e=>!e.hidden);small.forEach(e=>e.classList.toggle('last',e===shown.at(-1)));fy.classList.toggle('more',!!shown.length)}const bare=!win&&S.fy==='notch'&&f==='rest'&&S.idle==='blank'&&circles()>0;fy.classList.toggle('bare',bare);$('#dndword').textContent=S.dnd?'On':'Off';fy.dataset.idle=S.idle;$$('[data-hold]').forEach(b=>b.setAttribute('aria-pressed',S[b.dataset.hold]));$('#fyname').style.display=name&&!v?'':'none';
 if(win){if(fy.parentNode!==$('#tf'))$('#tf').append(fy);const more=circles(),full={rest:44,song:name?236:80,head:186,buds:36,dnd:186,moon:36,low:196}[f];
  if(v){w=48;h={rest:44,song:62,moon:36,buds:36}[f]||58}else w=full;
  const free=place2(v?h+more:Math.min(80,full)+more)+(v?0:Math.min(80,full));if(!v&&w>free){if(f==='song'){name=free>=150;w=name?free:80}else{tight=true;w=80}}
  const box=$('#tf').style;box.width=w+(v?0:more)+'px';box.height=h+(v?more:0)+'px';place2(0)}
 else{if(fy.parentNode!==desk)desk.insertBefore(fy,dock);fy.style.transform='';const full={rest:bare?10:S.fy==='notch'?circles()?46:92:52,song:name?352:78,head:178,buds:S.fy==='notch'?circles()?36:44:28,dnd:182,moon:S.fy==='notch'?circles()?36:44:28,low:196}[f];
  let r=room(f==='song'&&name?150:full);if(f==='song'&&name&&r<150){name=false;r=room(78)}w=f==='song'?(name?Math.min(full,r):78):full}
 let W0=Math.min(narrow?310:330,desk.clientWidth-(win&&v?thick()+16:16)),P=W0;const home=view==='home',wide=open&&home&&wideFy(),inside=open&&(win||narrow||S.fy==='notch');let H=158;fy.classList.toggle('wide',wide);fy.classList.toggle('viewed',!home);fy.classList.toggle('inside',inside);
 if(wide){const[k,aw,oh,html]=agenda(),box=$('#agenda');withSong||=S.play;P=k==='stack'?230:P;W0=(withSong?P:0)+aw;fy.classList.toggle('stack',k==='stack');fy.classList.toggle('nosong',!withSong);fy.style.setProperty('--aw',aw+'px');fy.style.setProperty('--oh',oh+'px');H=oh;if(box.innerHTML!==html)box.innerHTML=html}
 {const box=$('#fyview'),v=VIEWS[view];if(open&&v){H=size0(v[1]);W0=Math.min(v[0],W0===P?W0:v[0]);const html=v[2]();if(box.dataset.is!==html){box.dataset.is=html;box.innerHTML=html}meters()}box.inert=!open||home;fy.style.setProperty('--oh2',H+'px');if(inside)H+=44;fy.style.setProperty('--bh',H+'px');$('#views').inert=!open;$$('#views button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fy===(SWITCH.some(q=>q[0]===view)?view:'grid')))}
 fy.style.setProperty('--ow',W0+'px');fy.style.setProperty('--pw',P+'px');fy.classList.toggle('open',open);fy.classList.toggle('tight',win&&tight);$('.body',fy).style.setProperty('--w',(open?W0:w)+'px');$('.body',fy).style.setProperty('--h',h+'px');$('#fyname').style.display=name&&!v?'':'none';$('.face[data-f=song]',fy).style.justifyContent=name?'':'space-between';
 /* in the taskbar the player opens beside it, as every card does */
 if(win){const t=$('#tf'),d=desk.getBoundingClientRect(),q=t.getBoundingClientRect(),[x,y]=beside(q.left-d.left+q.width/2,q.top-d.top+q.height/2,W0,H);fy.style.transform=open?`translate(${x-(q.left-d.left)}px,${y-(q.top-d.top)}px)`:'none'}
 $$('.face',fy).forEach(e=>{const on=!open&&e.dataset.f===f;e.classList.toggle('on',on);if(e.matches('button'))e.tabIndex=on?0:-1});$$('.player :is(button,input)',fy).forEach(b=>b.tabIndex=open&&home?0:-1);
 $$('.pp use').forEach(u=>u.setAttribute('href',S.play?'#pause':'#play'));$$('.pp').forEach(b=>b.setAttribute('aria-label',S.play?'Pause':'Play'));$('#playb').textContent=S.play?'Pause the song':'Play a song';$('#timer').setAttribute('aria-pressed',S.timer);run()}
/* the taskbar's apps: as many as fit beside the far end, in the middle or at the start; need = what Fylgja takes at least; gives the room that is left */
function place2(need){const t=$('#task'),a=$('#apps'),e=$('#end'),tf=$('#tf'),v=side(),n=v?'offsetHeight':'offsetWidth',L=v?t.clientHeight:t.clientWidth,rest=e[n]-tf[n]+(need||tf[n]),list=$$('.a',a);
 if(need){list.forEach(b=>b.hidden=false);for(let i=list.length-1;i>0&&a[n]+rest+22>L;i--)if(!list[i].matches('.on'))list[i].hidden=true}
 const p=Math.max(6,S.align==='center'?Math.min((L-a[n])/2,L-rest-a[n]-16):6);if(!need)a.style.transform=v?`translateY(${p}px)`:`translateX(${p}px)`;return L-a[n]-rest-22}
/* the place of a card of w x h beside the taskbar, at the button whose middle is x, y */
function beside(x,y,w,h){const W=desk.clientWidth,H=desk.clientHeight,k=thick()+8,mid=(c,s,all)=>Math.max(8,Math.min(all-s-8,c-s/2));
 return S.edge==='left'?[k,mid(y,h,H)]:S.edge==='right'?[W-k-w,mid(y,h,H)]:[mid(x,w,W),S.edge==='top'?k:H-k-h]}

/* a made-up song: loudness bands that rise at once and fall slowly */
const lvl={};let clockT=0,loop=0;
const wob=(a)=>.5+.5*Math.sin(a)*Math.sin(a*.37+1.3);
function bars(c,tm){const n=+c.dataset.n,x=c.getContext('2d'),W=c.width,H=c.height,l=lvl[n]??=Array(n).fill(0),beat=.45+.55*Math.max(0,Math.sin(tm*6.6))**2,few=n<10,soft=wash(few?'#000000':S.on.dark?'#1b2433':'#eeecf4');x.clearRect(0,0,W,H);x.fillStyle='#fff';
 const step=W/n,bw=few?step*.56:step*.72;for(let i=0;i<n;i++){const v=S.play?wob(tm*(2.1+i%5*.7)+i*1.9)*wob(tm*1.3-i*.21)*beat*1.9*(few?1:.55+.6*wob(i*.33-tm*1.1)):0;l[i]=v>l[i]?l[i]+(v-l[i])*.6:l[i]+(v-l[i])*.16;
  const h=Math.max(few?bw:4,Math.min(1,l[i])*H);
  if(few){x.beginPath();x.roundRect(i*step+(step-bw)/2,(H-h)/2,bw,h,bw/2);x.fill()}
  else{const b=4,g=2;for(let y=0;y<Math.max(1,Math.round(h/2/(b+g)));y++){x.fillRect(i*step,H/2+1+y*(b+g),bw,b);x.fillRect(i*step,H/2-1-b-y*(b+g),bw,b)}}}
 x.globalCompositeOperation='source-in';x.imageSmoothingQuality='high';x.drawImage(soft,.5,.5,3,2,0,0,W,H);x.globalCompositeOperation='source-over'}
/* the open player's timeline: it goes on while the song plays, and can be dragged */
const song=$('#song');let songT=126;
function songAt(t){const say=n=>`${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`;songT=t;song.value=t;song.style.setProperty('--at',`calc(6px + ${t/song.max} * (100% - 12px))`);$('#sat').textContent=say(t);$('#left').textContent='-'+say(song.max-t);song.setAttribute('aria-valuetext',`${say(t)} of ${say(+song.max)}`)}
SONGS[0].art=$('#cover').innerHTML;
function change(d){nth=(nth+d+SONGS.length)%SONGS.length;const q=SONG();$('#cover').innerHTML=q.art;song.max=q.len;$('#fyname').innerHTML=`${q.name} <small>${q.by}</small>`;$('.player .track b').textContent=q.name;$('.player .track span').textContent=q.by;$('.face[data-f=song]').setAttribute('aria-label',`${q.name} by ${q.by}, playing. Open the player`);songAt(0);paintWidgets();if(S.card==='quick')paintCard();paintFy()}
song.oninput=()=>songAt(+song.value);songAt(songT);
setInterval(()=>{if(S.play&&seen&&!document.hidden)songT+1<song.max?songAt(songT+1):change(1)},1000);
function frame(){clockT+=.05;$$('canvas.viz').forEach(c=>c.offsetParent&&bars(c,clockT))}
if('IntersectionObserver'in window)new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;run();live?.wake();saver?.wake();if(seen&&!still.matches&&locked==='rain')pour()}).observe(desk);
function run(){clearInterval(loop);loop=0;if(!seen)return;if(S.play&&!still.matches&&!document.hidden)loop=setInterval(frame,50);else for(let i=0;i<(S.play?14:26);i++)frame()}
document.addEventListener('visibilitychange',()=>{run();live?.wake();saver?.wake()});/* everything moves from the start; the Animations switch turns it off */
const calm=on=>{still.matches=on;document.documentElement.classList.toggle('still',on);live?.wake();$('#move').setAttribute('aria-checked',!on);run();place()};
$('#move').onclick=()=>calm(!still.matches);
const hush=()=>{S.dnd=!S.dnd;if(!S.dnd)S.left=0;tell('dnd')};
function tell(k){say=k;open=false;view='home';paintFy();clearTimeout(sayT);sayT=setTimeout(()=>{say='';paintFy()},3400)}

/* ---------- what opens beside the taskbar ---------- */
const NOTES=[['Agora','Updates are installed','Restart to finish.'],['Calendar','Tea with the carpenter','Today'],['Weather','Rain tonight','From 21:00. Take an umbrella.']];
const TILES={wifi:['Wi-Fi','wifi'],bt:['Bluetooth','bt'],plane:['Airplane mode','plane'],save:['Energy saver','leaf'],night:['Night light','moon'],dark:['Dark mode','half']};
const x9='<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',arrow=(d,k,n)=>`<button class="ar" type="button" data-do="${k}" aria-label="${n}"><svg class="i" viewBox="0 0 24 24"><path d="${d}"/></svg></button>`;
/* Pins and drawer are two lists of one kind: an app is its number, a folder {name,apps}. */
const KINDS=[...new Set(apps.map(a=>a[5]).filter(Boolean))].sort(),label=q=>q.apps?q.name:apps[q][0],byName=(a,b)=>label(a).localeCompare(label(b)),flat=L=>L.flatMap(q=>q.apps||q),esc=s=>s.replace(/[&<>"]/g,c=>`&#${c.charCodeAt()};`);
S.order=apps.map((a,i)=>i).filter(i=>part(apps[i])<2).sort(byName);
const list=()=>S.card==='start'?S.pins:S.order,home=q=>list().includes(q)?list():list().find(f=>f.apps?.includes(q))?.apps;
let before=null;
/* puts it at place i of a list; a folder that has only one app left goes */
function put(q,to,i){const L=list(),from=home(q),n=from.indexOf(q);from.splice(n,1);to.splice(from===to&&n<i?i-1:i,0,q);L.forEach((f,j)=>{if(f.apps?.length<2){if(S.box===f)S.box=null;L.splice(j,1,...f.apps)}});if(L===S.order&&!L.some(f=>f.apps))before=null}
/* puts it into a folder, or into a new one with that app; both of one kind: the kind is its name */
function join(q,x){if(!x.apps){const L=list(),k=apps[x][5];x=L[L.indexOf(x)]={name:k===apps[q][5]?k:'Folder',apps:[x]}}put(q,x.apps,x.apps.length);return x}
const nest=L=>`<svg viewBox="0 0 64 64"><rect class="nest" x="2" y="2" width="60" height="60" rx="17"/>${L.slice(0,4).map((n,i)=>tile(apps[n]).replace('<svg',`<svg x="${9+i%2*24}" y="${9+(i>>1)*24}" width="22" height="22"`)).join('')}</svg>`;
const cell=(q,i)=>q.apps?`<button type="button" data-fo="${i}" aria-label="${esc(q.name)}, folder, ${q.apps.length} apps">${nest(q.apps)}<span>${esc(q.name)}</span></button>`:`<button type="button" data-app="${q}">${tile(apps[q])}<span>${apps[q][0]}</span></button>`;
const cells=(L,mv,o=0)=>`<div class="cells rove${mv?' mv':''}">${L.map((q,i)=>cell(q,i+o)).join('')}</div>`,none='<p style="padding:12px 9px">No app with that name.</p>';
const boxed=()=>{const b=S.box;return b?`<div class="shade"></div><div class="fo" role="group" aria-label="${esc(b.name)}"><div class="head">${b.kind?`<h3>${b.name}</h3>`:`<input class="nm" value="${esc(b.name)}" maxlength="24" aria-label="Name of the folder" autocomplete="off" spellcheck="false">`}<button class="ar" type="button" data-do="unbox" aria-label="Close the folder">${x9}</button></div>${cells(b.apps,!b.kind)}</div>`:''};
const search='<input type="search" placeholder="Search apps" aria-label="Search apps" autocomplete="off" spellcheck="false">',asks=()=>S.find.trim().toLowerCase();
const found2=()=>S.order&&flat(S.order).filter(i=>(' '+apps[i][0].toLowerCase()).includes(' '+asks())).sort(byName),small=()=>desk.clientWidth<=680;
/* the Start menu: rows of pins and of recent things in each layout, recent things, shortcuts */
const LAY={pins:[3,1],even:[2,3],recent:[1,5]},RECENT=[[18,'Chess','New app'],[13,'Cedar gate.pdf','12 minutes ago'],[3,'Shopping list','2 hours ago'],[6,'Paper lantern','Yesterday'],[16,'Himeji in April','Yesterday']];
const SHORT={net:['Network','wifi',8],files:['Minos','folder',0],gear:['Settings','cog',8],docs:['Documents','page',0],down:['Downloads','down',0],music:['Music','note',0],pics:['Pictures','photo',0]};
const allApps=()=>asks()?found2().map(i=>`<button type="button" data-app="${i}">${tile(apps[i])}${apps[i][0]}</button>`).join('')||none:`<div class="kin rove">${KINDS.map(k=>{const L=flat(S.order).filter(i=>apps[i][5]===k);return`<button type="button" data-kind="${k}">${nest(L)}<span>${k}<small>${L.length} apps</small></span></button>`}).join('')}</div>`;
/* the Start menu's second style: a narrow list of favorites, then a folder for each kind of app that opens beside it, on a phone in the list */
const BIN='<svg class="bin" viewBox="0 0 24 24"><path d="M3 6.5a1.8 1.8 0 0 1 1.8-1.8h4.1L11 7h9.2A1.8 1.8 0 0 1 22 8.8v9.4a1.8 1.8 0 0 1-1.8 1.8H4.8A1.8 1.8 0 0 1 3 18.2Z"/></svg>',row=i=>`<button type="button" data-app="${i}">${tile(apps[i])}<span>${apps[i][0]}</span></button>`,
 rows=k=>flat(S.order).filter(i=>apps[i][5]===k).sort(byName).map(row).join(''),aside=()=>S.ajar&&!asks()&&!small()?`<div class="box side" role="group" aria-label="${S.ajar}"><div class="rows rove">${rows(S.ajar)}</div></div>`:'';
const slim=()=>`<div class="box">${search}<div class="pg" data-keep>${asks()?`<div class="all" tabindex="-1">${allApps()}</div>`:`<h4>Favorites</h4><div class="rows rove">${flat(S.pins).slice(0,8).map(row).join('')}</div><h4>Folders</h4><div class="rows rove">${KINDS.map(k=>`<button type="button" data-bin="${k}" aria-expanded="${S.ajar===k}">${BIN}<span>${k}</span><svg class="i" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></button>${small()&&S.ajar===k?rows(k).replaceAll('<button','<button class="in"'):''}`).join('')}</div>`}</div>
 <div class="foot2"><b class="who" aria-hidden="true">G</b><span>Guest</span><button class="ar" type="button" data-do="power" aria-label="Power" title="Power" aria-haspopup="menu">${use('power')}</button></div></div>${aside()}`;
/* its third style, Simple: the pinned apps, two rows in sight, over a list of all apps; the name at the foot opens the power choices */
const simple=()=>`<div class="box">${search}${asks()?`<div class="pg"><div class="all" tabindex="-1">${allApps()}</div></div>`:`<h4>Pinned</h4><div class="cells pins rove" data-keep>${flat(S.pins).map(cell).join('')}</div><h4>All apps</h4><div class="rows rove" data-keep>${flat(S.order).sort(byName).map(row).join('')}</div>`}
 <div class="foot2"><button class="me" type="button" data-do="power" aria-label="Guest, Power" aria-haspopup="menu"><b class="who">G</b>Guest</button></div></div>`;
/* the drawer: how many icons fit and how large they are; in the small one a cut row shows that there is more */
let geo={};
function measure(){const W=desk.clientWidth,n=small(),D=desk.dataset,full=S.form==='full',top=36+(D.under==='1'&&S.fold==='0'?38:0),low=deep()+(full?0:8),h=desk.clientHeight-top-low,cols=n?4:Math.min(7,(W-60)/(full?104:86)|0),
  rows=full?Math.max(1,Math.min(n?4:3,(h-154)/82|0)):Math.min(Math.ceil((apps.length-1)/cols)-.5,Math.max(1.5,Math.floor((h-114)/78-.5)+.5)),ch=2*(Math.min(full?n?92:142:n?88:104,(h-(full?154:114))/rows)/2|0);
 return geo={cols,rows,ch,w:full?Math.min(W-(n?12:80),cols*ch*1.42):n?W-16:Math.min(W-16,cols*ch*1.03+26),top,low}}
const field=()=>{const L=asks()?found2():S.kind==='All'?S.order:flat(S.order).filter(i=>apps[i][5]===S.kind),mv=!asks()&&S.kind==='All',n=geo.cols*geo.rows;if(!L.length)return none;if(S.form==='small')return cells(L,mv);
 const p=Math.ceil(L.length/n);S.page=Math.min(S.page,p-1);return`<div class="sheets" style="--p:${S.page}">${Array.from({length:p},(_,i)=>cells(L.slice(i*n,i*n+n),mv,i*n).replace('>',i===S.page?'>':' inert>')).join('')}</div>${p>1?`<div class="pips">${Array.from({length:p},(_,i)=>`<button type="button" data-page="${i}" aria-label="Page ${i+1} of ${p}" aria-current="${i===S.page}"></button>`).join('')}</div>`:''}`};
const CARD={
start:['Start menu',()=>{if(S.skin!=='full')return S.skin==='folders'?slim():simple();const n=small()?4:6,[r,m]=LAY[S.lay],k=n*(r+(n===4?1:0)),q=asks();
 return`<div class="box">${search}<div class="pg" data-keep>${q?'':`<div class="head"><h4>Pinned</h4>${S.pins.length>k?`<button class="pl" type="button" data-do="all" aria-expanded="${S.all}">Show ${S.all?'less':'all'}</button>`:''}</div>${cells(S.all?S.pins:S.pins.slice(0,k),1)}
 ${S.recent==='1'?`<h4>Recent</h4><div class="rec3 rove">${RECENT.slice(0,m).map(([i,n,w])=>`<button type="button" data-app="${i}">${tile(apps[i])}<span>${n}</span><small>${w}</small></button>`).join('')}</div>`:''}`}<h4>${q?'Apps':'All apps'}</h4><div class="all" tabindex="-1">${allApps()}</div></div>
 <div class="foot2">${use('user')}<span>Guest</span>${Object.keys(SHORT).filter(k=>S.short.includes(k)).map(k=>`<button class="ar" type="button" data-app="${SHORT[k][2]}" aria-label="${SHORT[k][0]}" title="${SHORT[k][0]}">${use(SHORT[k][1])}</button>`).join('')}<button class="ar" type="button" data-do="power" aria-label="Power" title="Power" aria-haspopup="menu">${use('power')}</button></div>${boxed()}</div>`}],
drawer:['App drawer',()=>{const f=S.form==='full',n=f?'Smaller':'Full screen';return`<div class="box"><div class="top">${search}<button class="ar" type="button" data-do="form" aria-label="${n}" title="${n}"><svg class="i" viewBox="0 0 24 24"><path d="${f?'M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7':'M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7'}"/></svg></button></div>
 <div class="kinds rove" role="group" aria-label="Kinds of apps" data-keep>${['All',...KINDS].map(k=>`<button class="pl" type="button" data-kind="${k}" aria-pressed="${S.kind===k}">${k}</button>`).join('')}</div><div class="field" data-keep>${field()}</div>${boxed()}</div>`}],
quick:['Quick settings',()=>`<div class="box song2"><svg class="cover" width="58" height="58" style="border-radius:11px"><use href="#cover"/></svg><div><b>${SONG().name}</b><br><em>${SONG().by}</em><div class="keys"><button type="button" aria-label="Previous song"><svg viewBox="0 0 24 24"><use href="#prev"/></svg></button><button type="button" class="pp" aria-label="${S.play?'Pause':'Play'}"><svg viewBox="0 0 24 24"><use href="#${S.play?'pause':'play'}"/></svg></button><button type="button" aria-label="Next song"><svg viewBox="0 0 24 24"><use href="#next"/></svg></button></div></div></div>
 <div class="box"><div class="qt">${Object.entries(TILES).map(([k,[n,g]])=>`<button type="button" data-do="on-${k}" aria-pressed="${S.on[k]}"><span>${use(g)}</span>${n}</button>`).join('')}</div>
 <div class="sl" style="margin-top:12px">${use('sunny')}<input type="range" min="20" max="100" value="${S.bright}" data-slide="bright" aria-label="Brightness"></div>
 <div class="sl"><button type="button" class="ar" data-do="mute" aria-label="Mute" aria-pressed="${S.mute}" style="margin:0 -10px 0 -11px">${use(S.mute||!S.vol?'quiet':'sound')}</button><input type="range" min="0" max="100" value="${S.mute?0:S.vol}" data-slide="vol" aria-label="Volume"></div>
 <div class="foot2" style="justify-content:space-between"><span style="display:flex;gap:8px;align-items:center">${use('batt')} 89%</span>${use('gear')}</div></div>`],
notes:['Notifications and calendar',d=>{const y=d.getFullYear(),m=d.getMonth(),a=new Date(y,m+S.mo,1),f=a.getDay();let t='';
 for(let r=0;r<6;r++){if(r*7>=f+new Date(a.getFullYear(),a.getMonth()+1,0).getDate())break;t+='<tr>';for(let c=0;c<7;c++){const q=new Date(a.getFullYear(),a.getMonth(),1-f+r*7+c),far=q.getMonth()!==a.getMonth(),now=q.toDateString()===d.toDateString();t+=`<td class="${far?'far':now?'now':''}"${now?' aria-current="date"':''}><span>${q.getDate()}</span></td>`}t+='</tr>'}
 return`<div class="box"><div class="head"><h3>Notifications</h3>${S.notes.length?'<button class="pl" type="button" data-do="clear">Clear all</button>':''}<button class="pl" type="button" data-do="dnd" aria-pressed="${S.dnd}">${use('moon','i f')}Do not disturb</button></div>
 <div class="nl">${S.dnd?`<div class="nt"><div><b>Do not disturb is on</b><br><em>Only critical notifications pop up.</em></div></div>`:''}${S.notes.map(i=>`<div class="nt"><div><span class="app">${NOTES[i][0]}</span><br><b>${NOTES[i][1]}</b><br><em>${i===1?`Today at ${two((d.getHours()+2)%24)}:00`:NOTES[i][2]}</em></div><button type="button" data-do="away-${i}" aria-label="Clear: ${NOTES[i][1]}">${x9}</button></div>`).join('')||(S.dnd?'':'<div class="nt"><div><em>No new notifications</em></div></div>')}</div></div>
 <div class="box cal"><div class="head"><h3>${a.toLocaleDateString('en',{month:'long',year:'numeric'})}</h3>${arrow('m6 15 6-6 6 6','back','Previous month')}${arrow('m6 9 6 6 6-6','fore','Next month')}</div>
 <table><tr>${[...'SMTWTFS'].map(q=>`<th>${q}</th>`).join('')}</tr>${t}</table>
 <div class="min">${S.left?`<b>Focus: ${S.left} min left</b><button class="pl" type="button" data-do="focus">End focus</button>`:`${arrow('M6 12h12','less','Fewer minutes')}<output>${S.mins} min</output>${arrow('M6 12h12M12 6v12','more','More minutes')}<button class="pl go" type="button" data-do="focus">Focus</button>`}</div></div>`}],
tray:['Hidden icons',()=>`<div class="box trayc">${extra.filter(k=>S.folds.includes(k)).map(k=>`<span role="img" aria-label="${sys[k]}" title="${sys[k]}">${use(k)}</span>`).join('')}</div>`]};
const opener=()=>({start:S.layout==='mac'?'#menub':'#startb',drawer:'#appsb',quick:'#status',notes:'#when',tray:'#unfold2'})[S.card];
let shown='';
function paintCard(){const c=$('#card'),k=S.layout==='mac'?S.card===S.menu?S.card:'':S.card==='drawer'?'':S.card,full=k==='drawer'&&S.form==='full';/* a drag does not outlive the card it began in */if(drag?.card&&drag.card!==k)letgo(false);desk.dataset.full=full?1:0;covered();if(full)soften();$$('[data-card]').forEach(b=>{const on=b.dataset.card===k;b.setAttribute('aria-expanded',on);if(b.closest('.panel'))b.textContent=(on?'Close ':'Open ')+({start:'the Start menu',drawer:'the app drawer',quick:'Quick settings',notes:'Notifications'})[b.dataset.card]});
 c.hidden=!k;if(of&&of.on!==S.card)shutMini();if(!k){c.innerHTML='';shown='';return}
 const had=c.contains(document.activeElement)&&document.activeElement.dataset,[at]=Object.entries(had||{}),key=at&&`[data-${at[0]}="${at[1]}"]`,kept=$$('[data-keep]',c).map(e=>[e.scrollLeft,e.scrollTop]);if(k==='drawer')measure();
 c.className=`pane ${k} ${full?'full':''}${k==='start'?{folders:'slim',simple:'simple'}[S.skin]||'':''}${shown===k?'':' new'}`;c.setAttribute('aria-label',CARD[k][0]);c.innerHTML=CARD[k][1](new Date());/* behind an open folder nothing takes keys */if(S.box)for(const e of $('.fo',c).parentNode.children)e.inert=!e.matches('.fo,.shade');const i=$('[type=search]',c);if(i)i.value=S.find;if(k===shown)$$('[data-keep]',c).forEach((e,j)=>kept[j]&&e.scrollTo(...kept[j]));shown=k;roving(c);hang();lean();
 if(had)($(key||'input',c)||c).focus({preventScroll:true})}
/* beside its button; where the desktop is low the calendar makes room for the notifications */
function hang(){const c=$('#card'),k=S.card;if(c.hidden||!k)return;
 if(k==='drawer'){const{cols,rows,ch,w,top,low}=geo,f=S.form==='full';c.style.cssText=`--cols:${cols};--ch:${ch}px;--ic:${ch*.58}px;--w:${w}px;--fh:${rows*ch}px;`+(f?`inset:0;padding:${top}px 0 ${low}px`:`width:${w}px;left:${(desk.clientWidth-w)/2}px;top:auto;bottom:${low}px`);return}
 c.style.bottom=c.style.padding=c.style.width='';/* the style Simple shows one row of pins where it is low */const low=()=>c.classList.toggle('low',c.offsetHeight<440);/* in macOS Style under the logo, between the bar and the dock */if(S.layout==='mac'){const y=44+(desk.dataset.under==='1'&&S.fold==='0'?38:0);c.style.maxWidth=desk.clientWidth-16+'px';c.style.maxHeight=desk.clientHeight-y-deep()-8+'px';c.style.left='8px';c.style.top=y+'px';low();return}
 const d=desk.getBoundingClientRect(),q=$(opener()).getBoundingClientRect(),cal=$('.cal',c),top=desk.clientHeight-(side()?16:thick()+16);
 c.style.maxHeight=top+'px';c.style.maxWidth=desk.clientWidth-16-(side()?thick():0)+'px';if(cal){cal.hidden=false;if(c.scrollHeight>top+1&&S.notes.length)cal.hidden=true}low();
 let x=q.left-d.left+q.width/2,y=q.top-d.top+q.height/2;if(k==='start'&&S.align==='center')side()?y=desk.clientHeight/2:x=desk.clientWidth/2;
 const[l,t]=beside(x,y,c.offsetWidth,c.offsetHeight);c.style.left=l+'px';c.style.top=t+'px'}
/* the open folder stands beside its row, on the other side where there is no room, and never leaves the desktop */
function lean(){const c=$('#card'),q=$('.side',c),b=$('[data-bin][aria-expanded=true]',c);if(!q||!b)return;const d=desk.getBoundingClientRect(),r=c.getBoundingClientRect(),y=b.getBoundingClientRect().top-d.top-7,t=c.offsetTop,low=t+c.offsetHeight;q.style.maxHeight=c.offsetHeight+'px';q.classList.toggle('flip',r.right-d.left+q.offsetWidth+14>desk.clientWidth);q.style.top=Math.max(0,Math.min(y,low-q.offsetHeight)-t)+'px'}
let soon;function ajar(k){clearTimeout(soon);if(S.ajar===k)return;S.ajar=k;if(small())return paintCard();const c=$('#card');$('.side',c)?.remove();$$('[data-bin]',c).forEach(b=>b.setAttribute('aria-expanded',b.dataset.bin===k));c.insertAdjacentHTML('beforeend',aside());roving($('.side',c)||c);lean()}
/* only a pointer that moves: under one that rests the list scrolls by with the keys */let was='',on0;$('#card').addEventListener('pointermove',e=>{const at=e.clientX+' '+e.clientY;if(at===was||e.pointerType==='touch'||S.skin!=='folders'||S.card!=='start'||small()||of)return;was=at;const b=e.target.closest('.rows button');if(b===on0&&b?.isConnected)return;on0=b;clearTimeout(soon);if(b&&!b.closest('.side'))soon=setTimeout(()=>S.card==='start'&&ajar(b.dataset.bin||''),90)});
$('#card').addEventListener('pointerdown',()=>clearTimeout(soon));$('#card').addEventListener('scroll',()=>S.ajar&&lean(),true);
const fresh=()=>{S.ajar='';S.find='';S.mo=S.page=0;S.box=null;S.kind='All';S.all=false};
function card(k,focus){open=false;S.card=S.card===k?'':k;fresh();if(S.card)peek(true);else if(hid())leave();paint();if(S.card&&focus)((k==='start'||k==='drawer')&&!matchMedia('(pointer:coarse)').matches?$('#card input'):$('#card')).focus({preventScroll:true})}
const shutCard=back=>{if(!S.card)return;const o=opener();S.card='';S.box=null;paint();if(hid())leave();if(back)$(o)?.focus({preventScroll:true})};
const shutFy=()=>{const b=fy.contains(document.activeElement);open=false;paintFy();if(b)$('button.face.on',fy)?.focus({preventScroll:true})};
const act={clear:()=>S.notes=[],dnd:()=>hush(),back:()=>S.mo--,fore:()=>S.mo++,less:()=>S.mins=Math.max(5,S.mins-5),more:()=>S.mins=Math.min(240,S.mins+5),mute:()=>S.mute=!S.mute,
 form:()=>{S.form=S.form==='full'?'small':'full';S.page=0},all:()=>S.all=!S.all,unbox:()=>S.box=null,
 focus:()=>{S.left=S.left?0:S.mins;S.dnd=!!S.left;until=Date.now()+S.left*6e4;if(S.left)tell('dnd')}};let until=0;
function turn2(t){S.on[t]=!S.on[t];if(t==='dark')S.look=S.on.dark?'dark':'light';if(t==='plane')S.on.wifi=S.on.bt=!S.on.plane;else if((t==='wifi'||t==='bt')&&S.on[t])S.on.plane=false}
$('#card').addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target.matches('.shade'))unbox();else if(S.card==='drawer'&&S.form==='full'&&!e.target.closest('input,.fo'))shutCard(true);return}const k=b.dataset.do,d=b.dataset;
 /* in macOS Style the app's icon in the dock hops, in Windows Style it gets the light in the taskbar */
 if(d.app){const a=apps[d.app],mac=S.layout==='mac';begin(a);if(!mac)S.lit=+d.app;shutCard(true);if(mac)launch(mine.indexOf(a));return}
 if(d.page)return turn(+d.page);if(k==='power')return pop(b,null,[['lock','Lock'],['again','Restart']]);if(k==='unbox')return unbox();
 if(d.bin){const k=d.bin,shut=S.ajar===k&&small();ajar(shut?'':k);const q=$(`#card [data-bin="${k}"]`);(e.detail||shut?q:small()?q.nextElementSibling:$('.side button'))?.focus({preventScroll:!small()});return}
 if(d.fo||d.kind){if(d.fo)S.box=list()[d.fo];else if(S.card==='start')S.box={kind:1,name:d.kind,apps:flat(S.order).filter(i=>apps[i][5]===d.kind)};else{S.kind=d.kind;S.find='';S.page=0;$('#card .field').scrollTop=0}paint();if(S.box)$('.fo .cells button').focus({preventScroll:true});return}
 if(!k)return;if(k.startsWith('on-')){turn2(k.slice(3))}
 else if(k.startsWith('away-'))S.notes=S.notes.filter(i=>i!==+k.slice(5));else act[k]();paint();if(!$('#card').contains(document.activeElement))$('#card').focus({preventScroll:true})});
$('#card').addEventListener('input',e=>{const k=e.target.dataset.slide;if(k){S[k]=+e.target.value;if(k==='vol'){S.mute=false;const u=S.vol?'sound':'quiet';$('[data-do=mute]').innerHTML=use(u);$('[data-do=mute]').setAttribute('aria-pressed',false);$('#status svg:nth-child(2) use').setAttribute('href','#'+u)}else light();return}
 if(e.target.matches('.nm')){S.box.name=e.target.value.trim()||'Folder';return}
 S.find=e.target.value;if(S.card==='start'){paintCard();return}S.kind='All';S.page=0;$('#card .field').innerHTML=field();$('#card .field').scrollTop=0;$$('#card .kinds button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kind==='All'));roving($('#card'))});
const unbox=()=>{const q=S.box,f=$('.fo').contains(document.activeElement);S.box=null;paint();if(f)(q.kind?$(`#card [data-kind="${q.name}"]`):cellOf(q))?.focus({preventScroll:true})};

/* ---------- order and folders, without a drag: a small menu on the app, and keys ---------- */
const mini=$('#mini');let of=null;
const entry=b=>!b||b.closest('.kinds,.kin')||!b.closest('.mv,.field')?null:b.dataset.fo?list()[b.dataset.fo]:b.dataset.app?+b.dataset.app:null;
const cellOf=q=>$(`#card ${S.box?'.fo':''} .cells [data-${q.apps?`fo="${list().indexOf(q)}"`:`app="${q}"`}]`);
/* after a move: turns to its page, gives it the keyboard and says where it is */
function aim(q){if(!S.box){S.kind='All';S.find=''}const i=S.box?-1:list().indexOf(q);if(i>=0&&S.card==='start'&&!cellOf(q))S.all=true;if(i>=0&&S.form==='full')S.page=i/(geo.cols*geo.rows)|0;paint();(cellOf(q)||$('#card')).focus();const L=home(q),f=L&&L!==list()&&list().find(x=>x.apps===L);$('#told').textContent=`${label(q)}: place ${L.indexOf(q)+1} of ${L.length}${f?' in '+f.name:''}`}
function pop(b,at,rows){const d=desk.getBoundingClientRect(),r=b.getBoundingClientRect();of={b,q:entry(b),on:S.card};mini.innerHTML='<div class="box">'+rows.map(([k,n])=>`<button type="button" role="menuitem" value="${k}">${esc(n)}</button>`).join('')+'</div>';mini.hidden=false;mini.style.maxHeight=desk.clientHeight-16+'px';
 const w=mini.offsetWidth,h=mini.offsetHeight,x=at?at.x:r.left+r.width/2-w/2,y=at?at.y:r.bottom-4;mini.style.left=Math.max(8,Math.min(desk.clientWidth-w-8,x-d.left))+'px';mini.style.top=Math.max(8,y-d.top+h>desk.clientHeight-8?(at?y:r.top)-d.top-h:y-d.top)+'px';$('button',mini).focus({preventScroll:true})}
const shutMini=back=>{if(!of)return;const{b}=of;of=null;mini.hidden=true;if(back)b.focus({preventScroll:true})};
const offer=(b,at)=>{const q=entry(b);if(q!=null&&home(q))pop(b,at,q.apps?[['name','Rename'],['front','Move to the front']]:[list().includes(q)?['in','Put in a folder']:['out','Take out'],['front','Move to the front']])};
/* where it can go: every folder, or a new one with its neighbor */
const where=q=>{const L=list(),i=L.indexOf(q),n=[...L.slice(i+1),...L.slice(0,i).reverse()].find(x=>!x.apps);return[...L.map((x,j)=>x.apps&&['to'+j,x.name]).filter(Boolean),...n==null?[]:[['to'+L.indexOf(n),`New folder with ${label(n)}`]]]};
mini.addEventListener('click',e=>{const k=e.target.closest('button')?.value;if(!k)return;const{b,q}=of,L=list();if(k==='in')return pop(b,null,where(q));shutMini();
 if(k==='lock')return shut(true);if(k==='again'){shutCard(true);return boot()}if(k==='name'){S.box=q;paint();$('.nm').focus({preventScroll:true});$('.nm').select();return}
 let to=q;if(k==='front')put(q,home(q),0);else if(k==='out'){const f=L.find(x=>x.apps?.includes(q));put(q,L,L.indexOf(f)+1);S.box=null}else to=join(q,L[k.slice(2)]);aim(to)});
mini.addEventListener('keydown',e=>{const b=$$('button',mini),i=b.indexOf(document.activeElement),n={ArrowDown:i+1,ArrowUp:i-1+b.length,Home:0,End:b.length-1}[e.key];if(n!==undefined){e.preventDefault();b[n%b.length].focus({preventScroll:true})}else if(e.key==='Tab'){e.preventDefault();shutMini(true)}});
/* a press beside the small menu closes it and does nothing else */
let eat=0;addEventListener('pointerdown',e=>{eat=of&&!mini.contains(e.target)?1:0;if(eat)shutMini()},true);addEventListener('pointerup',()=>setTimeout(()=>eat=0,400),true);addEventListener('click',e=>{if(eat){eat=0;e.stopPropagation();e.preventDefault()}},true);
$('#card').addEventListener('contextmenu',e=>{const b=e.target.closest('button');if(entry(b)==null)return;e.preventDefault();if(drag?.on)return;if(drag?.finger){if(drag.still)return;drag.still=true;clearTimeout(drag.wait)}offer(b,e.clientX||e.clientY?{x:e.clientX,y:e.clientY}:null)});mini.addEventListener('contextmenu',e=>e.preventDefault());
/* one stop of the Tab key for each group of icons, the arrows go on from there */
const roving=c=>$$('.rove',c).forEach(g=>[...g.children].forEach((b,i)=>b.tabIndex=i?-1:0));
$('#card').addEventListener('focusin',e=>{const g=e.target.closest('.rove');if(g)for(const b of g.children)b.tabIndex=b===e.target?0:-1});
$('#card').addEventListener('keydown',e=>{const c=$('#card'),k=e.key,q=e.target,typing=q.matches('input'),b=q.closest('.rove>button'),full=S.card==='drawer'&&S.form==='full'&&!S.box,go=x=>{e.preventDefault();x?.focus()};
 if(k==='Enter'&&typing){if(q.matches('.nm'))go($('.fo .cells button'));else if(q.matches('[type=search]')&&asks()){e.preventDefault();$('.all button,.field button',c)?.click()}return}
 if(b&&(k==='ContextMenu'||k==='F10'&&e.shiftKey)){e.preventDefault();return offer(b)}
 if(full&&(k==='PageDown'||k==='PageUp')){e.preventDefault();return turn(S.page+(k==='PageDown'?1:-1),1)}
 if(k.length===1&&k!==' '&&!typing&&!S.box&&!e.ctrlKey&&!e.metaKey&&!e.altKey)return $('[type=search]',c)?.focus();
 if(b&&(k==='Home'||k==='End'))return go([...b.parentNode.children].at(k==='End'?-1:0));
 if(b?.closest('.rows')&&(k==='ArrowRight'||k==='ArrowLeft')){e.preventDefault();const f=S.ajar&&$(`[data-bin="${S.ajar}"]`,c);if(k==='ArrowRight'){if(b.dataset.bin){ajar(b.dataset.bin);(small()?$(`[data-bin="${S.ajar}"]`,c).nextElementSibling:$('.side button',c)).focus()}}else if(f&&(b.closest('.side')||b.matches('.in')||b===f)){f.focus({preventScroll:true});ajar('');$(`[data-bin="${f.dataset.bin}"]`,c).focus({preventScroll:true})}return}
 const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-2,ArrowDown:2}[k];if(!d||q.matches('.nm,[type=range]'))return;
 if(typing){if(d===2)go($('.rove>[tabindex="0"]',c));else if(full&&!q.value&&Math.abs(d)===1)turn(S.page+d);return}
 if(!b){if(full&&Math.abs(d)===1)turn(S.page+d);return}
 const g=[...b.parentNode.children],i=g.indexOf(b),cols=g.filter(x=>x.offsetTop===g[0].offsetTop).length,s=Math.abs(d)===1?d:d/2*cols,x=entry(b);
 if((e.ctrlKey||e.shiftKey)&&x!=null&&b.closest('.mv')){e.preventDefault();const L=home(x),n=L.indexOf(x),to=n+s;if(to>=0&&to<L.length){put(x,L,s>0?to+1:to);aim(x)}return}
 if(g[i+s])return go(g[i+s]);if(Math.abs(d)===1)return full&&!b.closest('.kinds')&&turn(S.page+d,d>0?1:-1);
 const all=$$(`${S.box?'.fo ':b.closest('.side')?'.side ':''}.rove`,c).filter(r=>!r.inert&&(b.closest('.side')||!r.closest('.side'))),n=all.indexOf(b.parentNode)+d/2;go(all[n]?$('[tabindex="0"]',all[n]):n<0&&!S.box&&!b.closest('.side')?$('[type=search]',c):b)});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(drag)letgo(false);else if(of)shutMini(true);else if(open)shutFy();else if(S.card&&S.box)unbox();else if(S.card)shutCard([$('#card'),$('#task'),$('.bar')].some(q=>q.contains(document.activeElement)))});

/* ---------- the pages of the full drawer, and its ground: the wallpaper softened, darkened or lightened as far as the names need it ---------- */
function turn(p,focus){const g=$$('#card .sheets>*');if(!g[p])return;S.page=p;$('#card .sheets').style.setProperty('--p',p);const had=g.some(e=>e.contains(document.activeElement));if(!drag?.on)g.forEach((e,i)=>e.inert=i!==p);$$('.pips button').forEach((b,i)=>b.setAttribute('aria-current',i===p));if(focus&&had)[...g[p].children].at(focus<0?-1:0).focus({preventScroll:true});if(drag?.on&&drag.redo){drag.redo();setTimeout(()=>drag?.redo?.(),340)}}
$('#card').addEventListener('scroll',()=>drag?.on&&drag.redo?.(),true);
let turned=0,rolled=0;$('#card').addEventListener('wheel',e=>{const v=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY,r=e.target.closest('.kinds'),n=e.timeStamp;if(e.ctrlKey||S.card!=='drawer')return;if(r&&r.scrollWidth>r.clientWidth){const x=r.scrollLeft;r.scrollLeft+=v;if(r.scrollLeft!==x)e.preventDefault();return}
 if(S.form!=='full'||S.box)return;const flow=n-rolled<90;rolled=n;if(n-turned<350||flow&&n-turned<1100)return e.preventDefault();if(Math.abs(v)>3&&$$('.sheets>*')[S.page+Math.sign(v)]){e.preventDefault();turned=n;turn(S.page+Math.sign(v))}},{passive:false});
function soften(){const w=$('#wall'),i=$('#soft img');i.style.cssText=w.style.cssText;i.onload=veil;if(i.dataset.id!==S.scene){i.dataset.id=S.scene;i.src=w.src}else if(i.complete)veil()}
function veil(){const c=document.createElement('canvas'),x=c.getContext('2d'),dark=S.on.dark;c.width=43;c.height=18;x.imageSmoothingQuality='high';x.drawImage($('#soft img'),0,0,43,18);const d=x.getImageData(0,0,43,18).data;let m=dark?0:255;for(let i=0;i<d.length;i+=4)m=Math[dark?'max':'min'](m,.3*d[i]+.59*d[i+1]+.11*d[i+2]);
 $('#soft').style.setProperty('--veil',Math.max(.35,dark?(m-92)/(m-24):(150-m)/(232-m)).toFixed(2))}
const light=()=>{$('#dim').style.opacity=(100-S.bright)/100*.85;desk.dataset.warm=S.on.night?1:0};

/* the taskbar: a click on an app, a drag by an empty spot to another edge, and hiding until the pointer comes to its edge */
$('#apps').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.card)return;const i=+b.value;S.lit=S.lit===i?-1:i;begin(apps[i]);S.card='';paint();$(`#apps [value="${i}"]`)?.focus({preventScroll:true})});
const task=$('#task'),drop=$('#drop');let drag=null,out=true,away=0;
const edgeAt=(x,y)=>{const u=x/desk.clientWidth,v=y/desk.clientHeight;return v>u?(v>1-u?'bottom':'left'):(v>1-u?'right':'top')};
/* one drag for everything: what is held moves after 10 pixels. A finger scrolls instead, unless it was held still for half a second first (o.held) */
function grab(e,o){if(e.button||!e.isPrimary)return;letgo(false);const finger=e.pointerType==='touch'&&!!o.held;drag={...o,x:e.clientX,y:e.clientY,id:e.pointerId,finger};if(finger)drag.wait=setTimeout(()=>{if(drag&&!drag.still){drag.still=true;o.held()}},500)}
function letgo(ok){const d=drag;drag=null;if(!d)return;clearTimeout(d.wait);/* some browsers send a click when a held finger goes */if(ok&&d.still)eat=1;if(d.on){addEventListener('click',e=>{e.stopPropagation();e.preventDefault()},{capture:true,once:true});setTimeout(()=>dispatchEvent(new Event('click')));d.end(ok)}}
addEventListener('pointermove',e=>{const d=drag;if(!d||e.pointerId!==d.id)return;if(!d.on){const x=e.clientX-d.x,y=e.clientY-d.y;if(Math.hypot(x,y)<10)return;if(d.finger&&!d.still){clearTimeout(d.wait);if(!d.slide||Math.abs(x)<Math.abs(y)){drag=null;return}Object.assign(d,d.slide)}if(!d.move)return;d.on=true;d.start?.(e)}d.move(e)});
addEventListener('pointerup',e=>drag&&e.pointerId===drag.id&&letgo(true));addEventListener('pointercancel',e=>drag&&e.pointerId===drag.id&&letgo(false));
task.addEventListener('pointerdown',e=>{let to;if(!e.target.closest('.fy.open'))grab(e,{move(e){const d=desk.getBoundingClientRect();to=drop.dataset.edge=edgeAt(e.clientX-d.left,e.clientY-d.top);drop.hidden=false},end(ok){drop.hidden=true;if(ok&&to!==S.edge)set('edge',to)}})});
/* an app or a folder: a line shows where it goes, held over another app it makes a folder; at the edge the field scrolls or the page turns */
const ghost=$('#ghost');
function lift(b){const q=entry(b),c=$('#card'),svg=$('svg',b),w=svg.getBoundingClientRect().width,full=S.card==='drawer'&&S.form==='full',mark=(e,k)=>{$$('.pre,.post,.into',c).forEach(x=>x.classList.remove('pre','post','into'));e?.classList.add(k)};let to,was,hold,roll,way=0,out,now;
 return{start(){shutMini();$$('[inert]',c).forEach(p=>p.inert=false);b.classList.add('gone');ghost.innerHTML=svg.outerHTML;ghost.style.width=w+'px';ghost.hidden=false},
 move(e){now=e;const again=()=>{was='';if(drag===this)this.move(now)},d=desk.getBoundingClientRect(),x=e.clientX,y=e.clientY,fo=$('.fo',c),f=$('.field,.pg',c),in_=r=>x>r.left&&x<r.right&&y>r.top&&y<r.bottom;ghost.style.transform=`translate(${x-d.left-w/2}px,${y-d.top-w/2}px)`;
  if(fo&&!out&&!in_(fo.getBoundingClientRect()))out=fo.hidden=$('.shade',c).hidden=true;
  const r=f.getBoundingClientRect(),n=fo&&!out||!in_(d)?0:full?(x<r.left+36?-1:x>r.right-36?1:0):y<r.top+30?-1:y>r.bottom-30?1:0;if(n!==way){way=n;clearInterval(roll);if(n)roll=setInterval(()=>{if(full){turn(S.page+n);setTimeout(again,340)}else f.scrollTop+=n*6;again()},full?700:16)}
  /* the icon under it, else the nearest one in sight */
  const u=document.elementFromPoint(x,y),P=!out&&$('.fo .mv',c)||$$('.sheets>*',c)[S.page]||$('.mv',c),far=e=>{const g=e.getBoundingClientRect();return Math.abs(x-g.left-g.width/2)+4*Math.abs(y-g.top-g.height/2)},t=!P||!c.contains(u)||!u.closest('.mv,.field')?null:P.contains(u)&&u.closest('.mv>button')||[...P.children].reduce((a,e)=>far(e)<far(a)?e:a),g=t?.getBoundingClientRect(),z=g&&(x-g.left)/g.width,mid=t?.contains(u)&&!q.apps&&!t.closest('.fo')&&z>.24&&z<.76,key=!t||t===b?'':[...t.parentNode.children].indexOf(t)+(mid?'m':z>.5);if(key===was&&key)return;was=key;clearTimeout(hold);to=null;mark();
  if(!t||t===b)return;
  const at=entry(t);to={at,past:z>.5};mark(t,z>.5?'post':'pre');if(mid)hold=setTimeout(()=>{to={into:at};mark(t,'into')},300)},
 /* what lies under a pointer that stands still is another place after a turn of the page or a scroll */
 redo(){was='';if(now)this.move(now)},
 end(ok){clearTimeout(hold);clearInterval(roll);mark();ghost.hidden=true;ghost.innerHTML='';b.classList.remove('gone');if(out)S.box=null;if(ok&&to){if(to.into!=null)join(q,to.into);else{const L=home(to.at);put(q,L,L.indexOf(to.at)+to.past)}}paint()}}}
$('#card').addEventListener('pointerdown',e=>{const b=e.target.closest('.cells button'),q=entry(b),s=S.card==='drawer'&&S.form==='full'&&!S.box&&!e.target.closest('.kinds')&&$('.sheets'),none=()=>{};
 const slide=s&&{start(){s.classList.add('hand')},move(e){const x=e.clientX-this.x;this.dx=x;s.style.setProperty('--dx',x*(s.children[S.page-Math.sign(x)]?1:.3)+'px')},end(ok){s.classList.remove('hand');s.style.removeProperty('--dx');if(ok&&Math.abs(this.dx)>45)turn(S.page-Math.sign(this.dx));else turn(S.page)}};
 if(q!=null&&home(q))grab(e,{...b.closest('.mv')?lift(b):{},card:S.card,slide,held:()=>offer(b,{x:e.clientX,y:e.clientY})});else if(slide&&e.pointerType==='touch')grab(e,{card:S.card,slide,held:none})});
/* once a finger holds an app, the page under it stays where it is */
$('#card').addEventListener('touchmove',e=>{if((drag?.still||drag?.on)&&e.cancelable)e.preventDefault()},{passive:false});
const peek=on=>{clearTimeout(away);out=on||!hid();desk.dataset.out=out?1:0};
const leave=()=>{clearTimeout(away);away=setTimeout(()=>{if(S.layout==='mac'?!want&&!S.card&&!drag:!S.card&&!open&&!drag)peek(false)},400)};
const reach=e=>{if(!hid())return;const mac=S.layout==='mac',d=desk.getBoundingClientRect(),far={bottom:d.bottom-e.clientY,top:e.clientY-d.top,left:e.clientX-d.left,right:d.right-e.clientX}[mac?'bottom':S.edge];far<(out?mac&&want?140:deep()+24:e.pointerType==='touch'?28:8)?peek(true):out&&leave()};
desk.addEventListener('pointermove',reach);desk.addEventListener('pointerdown',reach);desk.addEventListener('pointerleave',e=>e.pointerType!=='touch'&&hid()&&leave());

/* ---------- all of it ---------- */
function paint(){const e=edges(),win=S.layout==='win',tab=S.tab[S.layout],D=desk.dataset;Object.assign(D,{layout:S.layout,scene:S.scene,fy:win?'island':S.fy,glass:S.glass,fold:S.fold,wins:S.wins,tile:S.tile,edge:S.edge,side:side()?1:0});for(const k in e)desk.style.setProperty('--e'+k,e[k]+'px');if(!hid())peek(true);light();
 $$('.tabs button').forEach(b=>{const on=b.id==='t-'+tab;b.hidden=!b.dataset.in.includes(S.layout)||!win&&b.id==='t-'+(S.menu==='start'?'drawer':'start');b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;$('#p-'+b.id.slice(2)).hidden=!on});
 $$('[data-set]').forEach(g=>$$('button',g).forEach(b=>b.setAttribute('aria-pressed',S[g.dataset.set]===b.value)));
 $('#menub').hidden=S.menu!=='start';$('#p-start [data-set=menu]').hidden=win;$('.own').classList.toggle('on',S.accent!=='auto'&&!$('.dots [aria-pressed=true]'));$('#tiling').setAttribute('aria-checked',S.tile==='1');$('.bar .app').textContent=S.tile==='1'&&S.wins==='1'?'Terminal':'Desktop';covered();$('#aside').hidden=S.tile==='0';$('#aside').textContent=S.wins==='1'?'Show the desktop':'Bring the windows back';$('#shape').hidden=win;$('[data-set=names]').hidden=side();
 $('#hide').setAttribute('aria-checked',S.hide==='1');$('#hide2').setAttribute('aria-checked',S.hide2==='1');$('#atstart').textContent=side()?'Icons at the top':'Icons on the left';const back=e=>`${matchMedia('(pointer:coarse)').matches?'Tap':'Move the pointer to'} the ${e} edge to bring it back.`;$('#taskhint').textContent=S.hide==='1'?back(S.edge):'You can also drag it to another edge.';$('#dockhint').textContent=S.hide2==='1'?back('bottom'):matchMedia('(pointer:coarse)').matches?'Slide a finger along the icons.':'Move the pointer along the icons.';
 {const f=matchMedia('(pointer:coarse)').matches,m='Drag an app onto another to make a folder, or right-click it for more.',h='Hold an app for its menu, or hold it and drag it onto another to make a folder.';$('#starthint').textContent=(win?'':'The logo in the top bar opens it too. ')+(f?h:m);$('#drawerhint').textContent='Apps in the dock opens it too. '+(f?h:m)}$('#recent').setAttribute('aria-checked',S.recent==='1');$('#bykind').textContent=S.order.some(q=>q.apps)?'Take the folders apart':'Make folders by kind';$('#az').setAttribute('aria-pressed',S.order.every((q,i,L)=>!i||byName(L[i-1],q)<=0));
 {const f=S.skin!=='full',t=matchMedia('(pointer:coarse)').matches;for(const q of ['[data-set=lay]','#recent','#short'])$('#p-start '+q).hidden=f;if(f)$('#starthint').textContent=(win?'':'The logo in the top bar opens it too. ')+(S.skin==='simple'?`${t?'Tap':'Click'} the name at the bottom to lock or restart.`:t?'Tap a folder to open it.':'Point at a folder to open it.')}
 $$('#short button').forEach(b=>b.setAttribute('aria-checked',S.short.includes(b.value)));
 $('#glass').setAttribute('aria-checked',S.glass==='1');$('#foldb').textContent=S.fold==='1'?'Show the icons':'Hide the icons';$$('.recb').forEach(b=>b.textContent=S.rec?'Stop the recording':'Start a recording');$('#rec').hidden=$('#rec2').hidden=!S.rec;
 $('#grow').value=S.grow;$('#grown').textContent=S.grow>1?S.grow.toFixed(1)+' times':'Off';
 $('#pick').innerHTML=Object.entries(W).map(([k,v])=>`<button class="b" type="button" value="${k}" aria-pressed="${S.w.includes(k)}">${v[0]}</button>`).join('');
 paintPic();paintWall();paintBar();fillDock();paintWidgets();times();paintFy();paintCard();ends()}
/* widgets behind the windows take no keys */
function covered(){$('#wg').inert=!!locked||desk.dataset.full==='1'||S.tile==='1'&&S.wins==='1'}
function times(){const d=new Date(),h=two(d.getHours())+':'+two(d.getMinutes()),day=d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'}),short=d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}),n=S.notes.length;
 $('.bar .now').innerHTML=`<span class="d">${short}</span>${h}`;$$('.clock').forEach(q=>q.textContent=h);$$('.day').forEach(q=>q.textContent=day);
 const t=`<span>${h}<br>${side()?d.toLocaleDateString('en-GB',{day:'numeric',month:'short'}):desk.clientWidth<=680?'':short}</span>${n?`<b>${n}</b>`:use('bell')}`,w=$('#when');if(w.dataset.t!==t){w.dataset.t=t;w.innerHTML=t;w.setAttribute('aria-label',`${h}, ${day}. ${S.dnd?'Do not disturb is on':n===1?'1 notification':n+' notifications'}`)}
 if(S.left){const m=Math.max(0,Math.ceil((until-Date.now())/6e4));if(m!==S.left){S.left=m;if(!m)S.dnd=false;paint()}}}
const set=(k,v)=>{S[k]=v;paint()};
/* the row of tabs fades out where there is more of it */
const ends=()=>{const r=$('.tabs');r.style.setProperty('--l',r.scrollLeft>2?'40px':'0px');r.style.setProperty('--r',r.scrollLeft+r.clientWidth<r.scrollWidth-2?'40px':'0px')};$('.tabs').addEventListener('scroll',ends,{passive:true});
const tabTo=k=>{S.tab[S.layout]=k;open=false;fresh();S.card=CARD[k]?k:'';if(S.card)peek(true);paint()};
$('.tabs').onclick=e=>{const b=e.target.closest('button');if(b){tabTo(b.id.slice(2));const r=$('.tabs');r.scrollTo({left:b.offsetLeft-r.offsetLeft-(r.clientWidth-b.offsetWidth)/2,behavior:still.matches?'instant':'smooth'})}};
$('.tabs').onkeydown=e=>{const b=$$('.tabs button').filter(q=>!q.hidden),i=b.indexOf(document.activeElement),k={ArrowRight:(i+1)%b.length,ArrowLeft:(i+b.length-1)%b.length,Home:0,End:b.length-1}[e.key];if(k===undefined||i<0)return;e.preventDefault();b[k].click();b[k].focus()};
$$('[data-set]').forEach(g=>g.onclick=e=>{const b=e.target.closest('button'),k=g.dataset.set;if(b){if(k==='names'&&!S.play)S.play=true;if(k==='idle'){S.play=S.head=S.dnd=false;say=''}if(k==='layout'){S.card='';say='';setTimeout(()=>{peek(true);if(hid())leave()})}if(k==='menu'){S.tab.mac=S.card=b.value;fresh();peek(true)}if(PICS[b.value])S.pic=b.value;open=false;if(k==='lay'||k==='form'||k==='skin'){const c=k==='form'?'drawer':'start';if(S.card!==c||k!=='lay')fresh();S.card=c;peek(true);/* another style starts at the top */if(k==='skin')$$('#card [data-keep]').forEach(e=>e.scrollTop=0)}set(k,b.value);if(k==='menu')$(`#p-${b.value} [data-set=menu] [value=${b.value}]`).focus({preventScroll:true});if(k==='door')shut(true)}});
$('#own').oninput=e=>set('accent',e.target.value);
$('#tiling').onclick=()=>{S.wins='1';S.lit=S.tile==='1'?-1:2;set('tile',S.tile==='1'?'0':'1')};$('#aside').onclick=()=>set('wins',S.wins==='1'?'0':'1');
for(const k of['hide','hide2'])$('#'+k).onclick=()=>{S[k]=S[k]==='1'?'0':'1';S.card='';open=false;paint();if(hid())leave()};
/* the switches of the Start menu and the drawer show what they do: they open it */
const onto=(k,f)=>{if(S.card!==k)fresh();S.card=k;open=false;peek(true);f();paint()};
$('#recent').onclick=()=>onto('start',()=>S.recent=S.recent==='1'?'0':'1');$('#short').insertAdjacentHTML('beforeend',Object.entries(SHORT).map(([k,[n]])=>`<button class="b tog" type="button" role="switch" value="${k}"><i></i>${n}</button>`).join(''));
$('#short').onclick=e=>{const k=e.target.closest('button')?.value;if(k)onto('start',()=>S.short=S.short.includes(k)?S.short.filter(q=>q!==k):[...S.short,k])};
$('#az').onclick=()=>onto('drawer',()=>{fresh();S.order.sort(byName);before?.sort(byName);S.order.forEach(f=>f.apps?.sort(byName))});
$('#bykind').onclick=()=>onto('drawer',()=>{fresh();const L=S.order;if(L.some(q=>q.apps)){S.order=flat(L);if(before)S.order.sort((a,b)=>before.indexOf(a)-before.indexOf(b));before=null}else{before=L;S.order=KINDS.map(k=>({name:k,apps:L.filter(i=>apps[i][5]===k)}))}});
$$('[data-card]').forEach(b=>{if(b.id!=='startb')b.onclick=e=>card(b.dataset.card,!b.closest('.panel'))});$('#apps').addEventListener('click',e=>{if(e.target.closest('#startb'))card('start',true)});
let show;$('#grow').oninput=e=>{S.grow=+e.target.value;$('#grown').textContent=S.grow>1?S.grow.toFixed(1)+' times':'Off';px=rest(mine.length/2-.5|0);want=1;peek(true);go();if(t===1)place();clearTimeout(show);show=setTimeout(()=>{want=0;go();if(hid())leave()},1500)};
$('#playb').onclick=()=>set('play',!S.play);$('#timer').onclick=()=>set('timer',!S.timer);
$$('[data-say]').forEach(b=>b.onclick=()=>tell(b.dataset.say));
$$('[data-hold]').forEach(b=>b.onclick=()=>{if(b.dataset.hold==='dnd')hush();else{S.head=!S.head;if(S.head)tell('head');else say=''}paint()});
const foldNow=()=>set('fold',S.fold==='1'?'0':'1');for(const i of['#unfold','#foldb'])$(i).onclick=foldNow;
$$('.recb').forEach(b=>b.onclick=()=>set('rec',!S.rec));
$('#which').onclick=e=>{const k=e.target.value;if(k){S.folds=S.folds.includes(k)?S.folds.filter(q=>q!==k):[...S.folds,k];S.fold='0';paint();$(`#which [value=${k}]`).focus()}};
$('#pick').onclick=e=>{const k=e.target.value;if(k){S.w=S.w.includes(k)?S.w.filter(q=>q!==k):[k,...S.w];paint();$(`#pick [value=${k}]`).focus()}};
$('#glass').onclick=()=>set('glass',S.glass==='1'?'0':'1');
desk.addEventListener('click',e=>{const f=e.target.closest('.face');if(e.target.closest('.pp')){S.play=!S.play;paintFy();return}{const b=e.target.closest('.keys button');if(b){const w=b.closest('.w,#card,.player'),n=b.getAttribute('aria-label'),had=b===document.activeElement;change(n==='Next song'?1:-1);if(had&&!b.isConnected)$(`.keys [aria-label="${n}"]`,w.isConnected?w:desk)?.focus({preventScroll:true});return}}if(f){withSong=S.play||!wideFy();open=true;view='home';S.card='';paintCard();paintFy();if(!e.detail)$('.player .pp',fy).focus({preventScroll:true});return}if(open&&!e.target.closest('.fy .body,.fy .views')){open=false;paintFy()}/* the path is the one at the click: a card draws itself anew while it is told */
 if(S.card&&!e.composedPath().some(q=>q.id==='card'||q.id==='mini'||q.className==='bar'||q.dataset?.card))shutCard(false)});
/* a mouse only has to point at it; it closes a moment after the pointer has left, not while the timeline is being dragged */
let hovT=0,hov=false;
fy.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;clearTimeout(hovT);if(open||say||locked||!wideFy()||e.buttons)return;hovT=setTimeout(()=>{withSong=S.play;open=hov=true;view='home';S.card='';paintCard();paintFy()},140)});
const hovOut=()=>{clearTimeout(hovT);if(open&&hov)hovT=setTimeout(()=>{if(fy.matches(':hover'))return;hov=false;if(open)shutFy()},380)};
fy.addEventListener('pointerleave',e=>{if(!e.buttons)hovOut();else addEventListener('pointerup',hovOut,{once:true})});
/* the lock screen: the rain, or the paper doors */
const DOOR={rain:'#enter',shoji:'#unlock'};
const behind=on=>{for(const e of desk.children)if(!e.matches('.shoji,.rain'))e.inert=on;if(!on)covered()};
 const shut=on=>{if(locked){const b=$(DOOR[locked]),had=b===document.activeElement;$('#'+locked).classList.remove('shut','on');b.tabIndex=-1;locked='';live?.wake();behind(false);if(had&&!on)($('#lock').offsetParent?$('#lock'):$('.tabs [aria-selected=true]')).focus({preventScroll:true})}if(!on)return;
 const b=$(DOOR[S.door]);clearTimeout(start);$('#rain').classList.remove('on');locked=S.door;$('#'+locked).classList.add('shut');if(locked==='rain')pour();b.tabIndex=0;S.card='';open=false;paintCard();paintFy();behind(true);setTimeout(()=>locked&&b.focus({preventScroll:true}),locked==='rain'?300:900)};
$('#lock').onclick=()=>shut(true);$('#savers').onclick=e=>{const b=e.target.closest('button');if(b){desk.scrollIntoView({block:'nearest',behavior:still.matches?'instant':'smooth'});save(b.value)}};$('#unlock').onclick=()=>shut(false);
/* behind the rain the logo stands for a moment, then the desktop is there */
$('#enter').onclick=()=>{shut(false);const r=$('#rain');r.classList.add('on');start=setTimeout(()=>r.classList.remove('on'),1500)};
let wide=desk.clientWidth<=680;new ResizeObserver(()=>{shutMini();const n=desk.clientWidth<=680;paintWall();paintLive(1);wakeUp();paintPic(1);if(locked==='rain')pour();if(n!==wide){wide=n;paint()}else{place();fit();paintFy();S.card==='drawer'?paintCard():hang();ends()}}).observe(desk);document.fonts?.ready.then(()=>{paintFy();hang()});
function boot(){const r=$('#rain'),end=()=>{clearTimeout(start);if(!locked)r.classList.remove('on')};pour();start=setTimeout(end,2100);for(const k of['pointerdown','keydown'])addEventListener(k,end,{once:true})}
/* the desktop starts as it does today: the rain falls until it is ready, once, when it comes into sight; a click or a key ends it sooner */
if(!still.matches&&'IntersectionObserver'in window&&desk.getBoundingClientRect().top>innerHeight*.7){const r=$('#rain');r.classList.add('on');
 new IntersectionObserver((e,o)=>{if(e.some(q=>q.intersectionRatio>=.3)){o.disconnect();if(r.classList.contains('on'))boot()}},{threshold:[.3,.6]}).observe(desk)}
setInterval(()=>{times();if(!still.matches)meters();if(!new Date().getSeconds())paintWidgets()},1000);
paint();
/* One drawing, a whole day. A .day file holds for each point the number of a colour that has a value in twelve lights, the group of lamps that shines there, and
   how much open sky there is. For a place and a time the two nearest lights are mixed; sun and moon go behind the hills, the moon in its real phase. */
const Sky=(()=>{const R=Math.PI/180,{sin,cos,tan,asin,acos,atan2,min,max,abs,floor}=Math,mod=(a,b)=>((a%b)+b)%b;
 const hor=(ra,dec,d,lat,lon)=>{const h=mod(mod(280.46061837+360.98564736629*d+lon,360)-ra+180,360)-180;return[asin(sin(lat*R)*sin(dec*R)+cos(lat*R)*cos(dec*R)*cos(h*R))/R,h]};
 const eq=(l,b,d)=>{const e=(23.4393-3.563e-7*d)*R;l*=R;b*=R;return[atan2(sin(l)*cos(e)-tan(b)*sin(e),cos(l))/R,asin(sin(b)*cos(e)+cos(b)*sin(e)*sin(l))/R]};
 const long=d=>{const g=(357.529+.98560028*d)*R;return 280.459+.98564736*d+1.915*sin(g)+.02*sin(2*g)};
 const sun=(t,lat,lon)=>{const d=t/86400-10957.5,[ra,dec]=eq(long(d),0,d),[a,h]=hor(ra,dec,d,lat,lon);return{a,h,dec}};
 const moon=(t,lat,lon)=>{const d=t/86400-10957.5,L=218.316+13.176396*d,M=(134.963+13.064993*d)*R,F=(93.272+13.22935*d)*R,D=(297.85+12.190749*d)*R,S=(357.529+.98560028*d)*R,
  l=L+6.289*sin(M)+1.274*sin(2*D-M)+.658*sin(2*D)+.214*sin(2*M)-.186*sin(S)-.114*sin(2*F),b=5.128*sin(F)+.281*sin(M+F)+.278*sin(M-F),[ra,dec]=eq(l,b,d),[a,h]=hor(ra,dec,d,lat,lon);
  return{a:a-.95*cos(a*R),h,dec,age:mod(l-long(d),360)/360}};
 const reach=(alt,dec,lat)=>{const c=(sin(alt*R)-sin(lat*R)*sin(dec*R))/max(1e-6,cos(lat*R)*cos(dec*R));return c>=1?0:c<=-1?180:acos(c)/R};
 const weights=({a,h,dec},lat)=>{const w=new Float64Array(12),at=[-16,-9,-4,-.5,5];
  const add=(side,k)=>{const q=side<0?[0,1,2,3,4]:[0,11,10,9,8];if(a<=at[0]){w[0]+=k;return}let i=0;while(i<3&&a>=at[i+1])i++;const t=min(1,(a-at[i])/(at[i+1]-at[i]));w[q[i]]+=k*(1-t);w[q[i+1]]+=k*t};
  if(a>=5){const u=min(4-1e-9,max(0,(h/max(1e-6,reach(5,dec,lat))+1)*2)),i=floor(u);w[4+i]+=1-(u-i);w[5+i]+=u-i;const k=.5-.5*min(1,(180-abs(h))/12),x=w[4],y=w[8];w[4]=x*(1-k)+y*k;w[8]=y*(1-k)+x*k}
  else{const k=.5-.5*min(1,min(180-abs(h),reach(5,dec,lat)===0?abs(h):99)/12),s=h<0?-1:1;add(s,1-k);add(-s,k)}
  return w};
 /* unix times of sunrise and sunset in the 24 hours from t0 on; null where there is none */
 const events=(t0,lat,lon)=>{let up=null,down=null,b=sun(t0,lat,lon).a;for(let t=t0+60;t<=t0+86400;t+=60){const n=sun(t,lat,lon).a;if(b<-.833&&n>=-.833)up??=t;if(b>=-.833&&n<-.833)down??=t;b=n}return{up,down}};
 return{sun,moon,reach,weights,events}})();
/* the moon's seas, as seen from the north: middle and size in moon radii, how dark */
const SEAS=[[-.3,-.44,.36,.3,1.1],[.2,-.38,.24,.22,1],[.4,-.08,.28,.24,1.1],[.76,-.3,.12,.16,.9],[.64,.18,.17,.24,.8],[.38,.28,.15,.14,.7],[-.66,-.06,.27,.5,1],[-.44,.16,.3,.24,.8],[-.54,.48,.16,.15,.9],[-.16,.42,.28,.2,.9]];
class Day{
 constructor(buf){const v=new DataView(buf),u=new Uint8Array(buf);if(v.getUint32(0,true)!==0x31594144)throw Error('no day file');const n=v.getUint32(4,true),i=this.info=JSON.parse(new TextDecoder().decode(u.subarray(8,8+n)));
  const k=(this.w=i.w)*(this.h=i.h);let p=8+n;const take=m=>u.subarray(p,p+=m),pal=take(i.colours*36),lamps=take(i.lamps*4),lo=take(k),hi=take(k),grp=take(k),sh=take(k);this.free=take(k);
  const lin=new Float32Array(256).map((_,j)=>(j/=255)<=.04045?j/12.92:((j+.055)/1.055)**2.4);
  this.lab=new Float32Array(i.colours*36);for(let j=0;j<pal.length;j+=3){const r=lin[pal[j]],g=lin[pal[j+1]],b=lin[pal[j+2]],l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
   this.lab[j]=.2104542553*l+.793617785*m-.0040720468*s;this.lab[j+1]=1.9779984951*l-2.428592205*m+.4505937099*s;this.lab[j+2]=.0259040371*l+.7827717662*m-.808675766*s}
  this.idx=new Uint16Array(k).map((_,j)=>lo[j]|hi[j]<<8);this.gam=new Uint8ClampedArray(4097).map((_,j)=>255*((j/=4096)<=.0031308?j*12.92:1.055*j**(1/2.4)-.055));
  /* the points on which a lamp shines, group by group */
  const g=this.glow=i.groups.map(()=>[]);for(let j=0;j<k;j++)if(grp[j])g[grp[j]-1].push(j);this.shade=sh;this.lamps=lamps;this.mix=new Uint32Array(i.colours);
  const B=[0];let q=B;for(let e=1;e<8;e*=2){const z=[];for(let y=0;y<e*2;y++)for(let x=0;x<e*2;x++)z.push(4*q[(y%e)*e+x%e]+[0,2,3,1][(y>=e)*2+(x>=e)]);q=z}this.bay=q.map(x=>(x+.5)/64)}
 lit(g,a,h,clock){const late=g.off==null||(clock>=12?clock:clock+24)<g.off;return h>0?a<g.on&&late:a<(g.out??0)&&(late||g.early!=null&&g.early<=clock&&clock<12)}
 /* one colour of the picture at that time */
 colour(c,t,lat,lon){const W=Sky.weights(Sky.sun(t,lat,lon),lat);let L=0,A=0,B=0;for(let j=0;j<12;j++){const o=(c*12+j)*3;L+=this.lab[o]*W[j];A+=this.lab[o+1]*W[j];B+=this.lab[o+2]*W[j]}return`oklab(${L.toFixed(3)} ${A.toFixed(3)} ${B.toFixed(3)})`}
 /* the picture at unix time t (seconds) for a place whose clock runs tz hours before UTC, as RGBA bytes */
 frame(t,lat,lon,tz,out=new Uint8ClampedArray(this.w*this.h*4)){const{info:i,w,h,lab,idx,gam,mix}=this,s=Sky.sun(t,lat,lon),W=Sky.weights(s,lat),px=new Uint32Array(out.buffer,out.byteOffset,w*h),on=[];W.forEach((k,j)=>k>1e-6&&on.push([j*3,k]));
  const g=x=>gam[x<=0?0:x>=1?4096:Math.round(x*4096)];
  for(let c=0;c<i.colours;c++){let L=0,A=0,B=0;for(const[j,k]of on){const o=c*36+j;L+=lab[o]*k;A+=lab[o+1]*k;B+=lab[o+2]*k}
   const l=(L+.3963377774*A+.2158037573*B)**3,m=(L-.1055613458*A-.0638541728*B)**3,z=(L-.0894841775*A-1.291485548*B)**3;
   mix[c]=g(4.0767416621*l-3.3077115913*m+.2309699292*z)|g(-1.2684380046*l+2.6097574011*m-.3413193965*z)<<8|g(-.0041960863*l-.7034186147*m+1.707614701*z)<<16|0xff000000}
  for(let j=0;j<px.length;j++)px[j]=mix[idx[j]];
  const path=(b,r)=>{const u=(b.h/Math.max(1,Sky.reach(-.833,b.dec,lat))+1)/2,[x0,y0]=i.rise,[x1,y1]=i.set;return[x0+(x1-x0)*u,y0+(y1-y0)*u+r-i.degree*(b.a+.833)]};
  const disc=([x,y],r,c,k,halo,hk,hc=c,dark,seas=0)=>{hk*=Math.min(1,Math.max(0,1+y/(2*r)));const x0=Math.max(0,Math.floor(x-halo)),x1=Math.min(w,Math.ceil(x+halo)+1),y1=Math.min(h,Math.ceil(y+halo)+1);
   for(let b=Math.max(0,Math.floor(y-halo));b<y1;b++)for(let a=x0;a<x1;a++){const o=b*w+a,f=this.free[o];if(!f)continue;const X=a+.5-x,Y=b+.5-y,d=Math.hypot(X,Y);if(d>=halo)continue;const bay=this.bay[(b%8)*8+a%8];
     if(d>=r||dark&&dark(X,Y)){const m=Math.floor((1-d/halo)**2*hk*28+bay)/28*f/255;if(m>0)for(let e=0;e<3;e++)out[o*4+e]+=(hc[e]-out[o*4+e])*m;continue}
     /* the disc itself: its seas, and as long as it is day it is only light on top of the sky */
     let q=0;if(seas){let U=X/r*seas,V=Y/r*seas;[U,V]=[U+.05*Math.sin(9*V+1)+.03*Math.sin(17*V),V+.05*Math.sin(8*U+2)+.03*Math.sin(19*U)];for(const[u,v,p,w,g]of SEAS)q+=g*Math.exp(-1.15*(((U-u)/p)**2+((V-v)/w)**2));q=Math.floor(Math.min(1,Math.max(0,1.9*q-.62))*3+.5+(bay-.5)*.55)/3}
     const m=k**.6*f/255;for(let e=0;e<3;e++){const s=out[o*4+e]/255,v=c[e]/255*(1-q*[.24,.19,.14][e]),l=1-(1-s)*(1-.62*v);out[o*4+e]+=(l+(v-l)*k*k-s)*255*m}}};
  const step=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},hex=c=>[1,3,5].map(j=>parseInt(c.slice(j,j+2),16)),m=Sky.moon(t,lat,lon),mr=i.moon??11,dim=step(4,-7,s.a);
  if(m.a>-4&&dim>0){const full=1-Math.abs(2*m.age-1),side=(m.age<.5)===(lat>=0)?1:-1,e=Math.cos(2*Math.PI*m.age);disc(path(m,mr),mr,hex(i.mooncolour??'#eef3df'),.97*dim,mr*5,.42*dim*full**2,hex(i.moonhalo??i.mooncolour??'#eef3df'),(x,y)=>x*side<e*Math.sqrt(Math.max(0,mr*mr-y*y)),lat>=0?1:-1)}
  if(s.a>-3){const low=step(14,0,s.a),r=i.disc??12,a=hex('#fffbe6'),eve=Math.min(1,Math.max(0,.5+s.h/24)),e=hex(i.lowsun??'#ffb45e'),f=hex(i.lowset??i.lowsun??'#ffb45e'),b=e.map((q,j)=>q+(f[j]-q)*eve);disc(path(s,r),r,a.map((q,j)=>q+(b[j]-q)*low),1,r*(5+2*low),.55)}
  const clock=(((t/3600+tz)%24)+24)%24,{lamps,shade}=this;i.groups.forEach((q,n)=>{if(this.lit(q,s.a,s.h,clock))for(const o of this.glow[n]){const p=shade[o]*4,k=lamps[p+3]/255,z=o*4;out[z]+=(lamps[p]-out[z])*k;out[z+1]+=(lamps[p+1]-out[z+1])*k;out[z+2]+=(lamps[p+2]-out[z+2])*k}});
  return out}
}
/* The player: a day in one of the pictures, by the clock and the sun of the time zone this computer is set to. Nothing is sent anywhere. */
{const box=$('#day'),cv=$('#sky'),range=$('#dtime'),play=$('#dplay'),say=$('#dsun'),picks=$('#dpicks');
const zone=Intl.DateTimeFormat().resolvedOptions().timeZone,tzAt=t=>-new Date(t*1e3).getTimezoneOffset()/60,hm=t=>new Date(t*1e3).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
const midnight=()=>{const d=new Date;return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()/1e3};
/* nothing to press before the picture is there */
const ready=on=>{for(const q of[$('.daybar'),$('#dphase')])q.inert=!on};ready(false);
let day,place,t0,ev,mode='now',t=Date.now()/1e3,left=0,last=0,seen=false,once=still.matches,data,ctx;
function draw(){day.frame(t,...place,tzAt(t),data.data);ctx.putImageData(data,0,0);range.value=Math.round((t-t0)/60);range.setAttribute('aria-valuetext',hm(t));$('#dclock').textContent=hm(t)}
function press(){$$('#dphase button').forEach(b=>b.setAttribute('aria-pressed',b.value===mode));play.textContent=mode==='play'?'Stop':'Play the day'}
function go(m,to){mode=m;if(to!=null)t=to;press();draw()}
const phase={now:()=>Date.now()/1e3,rise:()=>(ev.up??t0+6*3600)+1100,day:()=>ev.up&&ev.down?(ev.up+ev.down)/2:t0+43200,set:()=>(ev.down??t0+18*3600)-700,night:()=>t0+(22*60+50)*60};
/* a day takes about half a minute; it goes slower while the sun comes and goes */
let turn=0;const roll=()=>{if(!turn&&mode==='play'&&seen)turn=requestAnimationFrame(tick)};
function tick(now){turn=0;if(mode!=='play'||!seen){last=0;return}roll();if(now-last<33)return;const dt=Math.min(.1,(now-last)/1e3),{a}=Sky.sun(t,...place),s=dt*(a>-11&&a<9?1700:a<=-11?5200:3900);last=now;
 left-=s;if(left<=0){go('now',phase.now());return}t+=s;if(t>=t0+86400)t-=86400;draw()}
function run(){mode='play';left=86400;last=0;press();roll()}
play.onclick=()=>mode==='play'?go('held'):run();$('#move').addEventListener('click',()=>{if(still.matches&&mode==='play')go('held')});
range.oninput=()=>go('held',t0+range.value*60);
$('#dphase').onclick=e=>{const b=e.target.closest('button');if(b)go(b.value,phase[b.value]())};
setInterval(()=>{if(mode==='now'&&day&&!document.hidden)go('now',phase.now())},20000);
const files={},read=async n=>{const r=await fetch(`/upcoming/img/${n}.day`);if(!r.ok)throw 0;return new Day(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())};
/* another picture at the same hour; the one before stays until the new one is there */
let want=$('[aria-pressed=true]',picks);const had=b=>{for(const q of picks.children){q.setAttribute('aria-pressed',q===b);q.removeAttribute('aria-busy')}};
function show(b,d){day=d;had(b);cv.setAttribute('aria-label',b.dataset.alt+', at the hour that the slider shows');cv.style.setProperty('--pos',b.dataset.pos+'%');$('#dsay').textContent=b.dataset.say;
 let o=60*d.w;for(let j=o;j<61*d.w;j++)if(d.free[j]>d.free[o])o=j;
 const c=[];for(let k=0;k<=48;k++)c.push(d.colour(d.idx[o],t0+k*1800,...place));range.style.setProperty('--sky',`linear-gradient(90deg,${c})`)}
picks.onclick=async e=>{const b=e.target.closest('button');if(!b||!day)return;const old=$('[aria-pressed=true]',picks);want=b;had(old);if(b===old)return;b.setAttribute('aria-busy',true);
 try{const d=await(files[b.value]??=read(b.value));if(want===b){show(b,d);draw()}}catch{delete files[b.value];if(want===b){want=old;had(old);$('#dsay').textContent='This picture did not load. Please try again.'}}};
async function load(){if(!('DecompressionStream' in window))throw 0;const[d,z]=await Promise.all([files[want.value]=read(want.value),fetch(box.dataset.zones)]);if(!z.ok)throw 0;
 day=d;const known=(await z.json())[zone];place=known??[40,tzAt(t)*15];
 t0=midnight();ev=Sky.events(t0,...place);cv.width=day.w;cv.height=day.h;ctx=cv.getContext('2d');data=ctx.createImageData(day.w,day.h);
 say.textContent=(ev.up&&ev.down?`Today the sun rises at ${hm(ev.up)} and sets at ${hm(ev.down)}`:'The sun does not both rise and set today')+(known?`, by the time zone this computer is set to (${zone.split('/').pop().replaceAll('_',' ')}).`:', by the clock of this computer.')+' That is worked out here in the browser; nothing is sent.';
 show(want,day);
 ready(true);go('now',phase.now());start()}
new IntersectionObserver(e=>{const on=e.at(-1).isIntersecting;if(on&&!day&&!box.dataset.asked){box.dataset.asked=1;load().catch(()=>{box.hidden=true;$('.toc a[href="#day"]').parentNode.hidden=true})}},{rootMargin:'900px'}).observe(box);
/* the first time the picture is in sight, its day goes by once by itself */
const start=()=>{if(seen&&day&&!once&&!still.matches&&mode==='now'){once=true;run()}};
new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;start();roll()},{threshold:.6}).observe(cv)}
}