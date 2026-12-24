/* The page /upcoming/: the pictures and the mock-up of the desktop. It stores nothing and loads nothing but the page's own pictures. */
{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const still={matches:false};
let S={layout:'mac',tab:{mac:'dock',win:'task'},tile:'0',edge:'bottom',align:'center',hide:'0',hide2:'0',card:'',find:'',lit:-1,look:'auto',accent:'auto',door:'rain',head:false,bright:100,vol:60,mute:false,dnd:false,left:0,mins:30,mo:0,
 on:{wifi:true,bt:true,plane:false,save:false,night:false,dark:true},notes:[0,1,2],scene:'yakushima',pic:'yakushima',fy:'island',names:'0',idle:'blank',play:true,grow:1.5,fold:'1',glass:'1',wins:'1',rec:false,timer:false,
 folds:['wifi','shield','game','weather','sound','batt'],w:['clock','weather','sun','next','batt','media','month','system']};
const PICS=JSON.parse($('#pics').textContent);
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
const url=s=>`data:image/svg+xml,${encodeURIComponent(s)}`;
/* a color moved toward black or white until it stands out against the ground by the ratio q */
const hexes=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),clear=(h,on,q)=>{const g=lum(on),to=g>.18?0:255,c=hexes(h);for(let i=0;;i+=5){const m='#'+c.map(v=>Math.round(v+(to-v)*i/100).toString(16).padStart(2,'0')).join(''),l=lum(m);if(i>=100||(Math.max(l,g)+.05)/(Math.min(l,g)+.05)>=q)return m}};
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
/* the picture on the desktop: every pixel of it as a square, the subject in sight, the colours of the panels out of it */
function paintWall(){const p=PICS[S.scene],w=$('#wall'),src=p?p.img:url(purple);const c=p||{tint:'#120a22',acc:'#cbb4ff',strong:'#a583ff'},own=lum(c.tint)>.4;
 if(w.dataset.id!==S.scene){w.dataset.id=S.scene;w.src=src;}
 /* taskbar, cards, dock, top bar and widgets are light or dark together: as the wallpaper is, or as picked */
 S.on.dark=S.look==='auto'?!own:S.look==='dark';
 const light=!S.on.dark,look=S.scene+light+S.accent,ground=light?'#f1eff6':'#141726',mine=S.accent!=='auto',strong=clear(mine?S.accent:c.strong,ground,3);desk.dataset.dark=light?0:1;
 if(w.dataset.look!==look){w.dataset.look=look;const set=(k,v)=>desk.style.setProperty(k,v),mix=(a,n,b)=>`color-mix(in srgb,${a} ${n}%,${b})`,tint=own===light?c.tint:light?mix(c.tint,14,'#eceaf2'):mix(c.strong,10,'#141726');
  set('--tint',mix(tint,own!==light?92:light?70:74,'transparent'));set('--solid',tint);set('--sheet',light?mix(tint,55,'#fbfafd'):own?tint:mix(tint,78,'#05060c'));set('--acc',mine?clear(S.accent,ground,8):own===light?c.acc:light?mix(c.strong,25,'#1d1a2b'):mix(c.strong,45,'#fff'));set('--strong',strong);set('--onstrong',lum(strong)>.2?'#15102a':'#fff');set('--fg',light?'#17233f':'#fff');set('--rim',light?'rgba(255,255,255,.75)':'rgba(255,255,255,.16)');$('#shoji').style.setProperty('--fg','#241812');letters(clear(mine?S.accent:c.strong,'#05030a',2))}
 if(!p){w.style.left=0;return}
 const k=desk.clientHeight/360,v=desk.clientWidth/k,x=Math.max(0,Math.min(860-v,v<=330?p.xp+(240-v)/2:p.x9+320-v/2));w.style.left=(v>=860?(desk.clientWidth-860*k)/2:-x*k)+'px'}

/* ---------- the pictures above ---------- */
let found=false;
function paintPic(jump){const p=PICS[S.pic],roll=$('#roll'),w=roll.clientWidth,k=w<900?1:w<2600?2:3,b=$('#big');
 if(b.dataset.id!==S.pic){b.dataset.id=S.pic;b.src=p.img;b.alt=p.alt;found=false;jump=1}
 b.width=860*k;b.height=360*k;$('#ptitle').textContent=p.town;const why=p.why;$('#pwhy').textContent=why;$('#pwhy').hidden=!why;$('#pline').textContent=p.line;$('#pnote').textContent=p.note;
 const f=$('#find'),r=$('#ring'),d=34*k;f.textContent=found?'Hide the ring':p.find;f.setAttribute('aria-pressed',found);r.hidden=!found;r.style.cssText=`width:${d}px;height:${d}px;left:${p.where[0]*k-d/2}px;top:${p.where[1]*k-d/2}px`;
 if(jump){const x=(found?p.where[0]*k:w<900?(p.xp+120)*k:430*k)-w/2;roll.scrollTo({left:x,behavior:found&&!still.matches?'smooth':'instant'})}
 $$('#picks a').forEach(q=>q.dataset.id===S.pic?q.setAttribute('aria-current','true'):q.removeAttribute('aria-current'))}
$('#scenes').innerHTML=Object.entries(PICS).map(([k,p])=>`<button class="b" value="${k}">${p.town}</button>`).join('')+'<button class="b" value="purple">Current wallpaper</button>';
$('#picks').onclick=e=>{const b=e.target.closest('a');if(!b||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();S.pic=S.scene=b.dataset.id;paint();$('#roll').scrollIntoView({block:'nearest',behavior:still.matches?'instant':'smooth'})};
$('#find').onclick=()=>{found=!found;paintPic(found)};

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
media:['Music',1,()=>`<div class="row" style="justify-content:flex-start"><svg class="cover" width="54" height="54" style="border-radius:12px"><use href="#cover"/></svg><div style="flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">Lanterns on the Water<br><em>The Night Ferry</em></div></div><div class="row end"><span class="keys" style="margin:0;gap:4px"><button aria-label="Previous song"><svg viewBox="0 0 24 24"><use href="#prev"/></svg></button><button class="pp" aria-label="Play or pause"><svg viewBox="0 0 24 24"><use href="#${S.play?'pause':'play'}"/></svg></button><button aria-label="Next song"><svg viewBox="0 0 24 24"><use href="#next"/></svg></button></span><canvas class="viz" data-n="20" width="200" height="56" style="width:100px;height:28px"></canvas></div>`],
system:['System',1,()=>`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:auto 0;text-align:center">${[[18,'#6fb7ff','CPU'],[50,'#c79bff','GPU'],[73,'#5fe08f','Memory'],[41,'#ffb95e','Disk']].map(([p,c,n])=>`<div>${ring(p,c,`<text x="22" y="26">${p}</text>`).replace('width="52" height="52"','style="width:min(100%,58px);margin:auto"')}<em>${n}</em></div>`).join('')}</div>`],
world:['Three cities',1,d=>`<div style="display:grid;grid-template-columns:repeat(3,1fr);margin:auto 0;text-align:center">${[['Athens','Europe/Athens'],['Reykjavík','Atlantic/Reykjavik'],['Kyoto','Asia/Tokyo']].map(([n,z])=>{const[h,m]=new Intl.DateTimeFormat('en-GB',{timeZone:z,hour:'2-digit',minute:'2-digit'}).format(d).split(':').map(Number);return`<div><svg viewBox="0 0 44 44" style="width:min(80%,56px);margin:auto"><circle cx="22" cy="22" r="20" fill="${h>6&&h<18?'#f3ecdf':'#1a2547'}" stroke="rgba(255,255,255,.4)"/><g stroke="${h>6&&h<18?'#1a2547':'#fff'}" stroke-linecap="round"><path d="M22 22V13" stroke-width="3" transform="rotate(${h*30+m/2} 22 22)"/><path d="M22 22V8" stroke-width="2" transform="rotate(${m*6} 22 22)"/></g></svg>${two(h)}:${two(m)}<br><em>${n}</em></div>`}).join('')}</div>`],
note:['Note',0,()=>`<span class="acc">Gate</span><em style="line-height:1.4">Cedar boards<br>Black hinges<br>Ask about the lattice</em>`]};
function paintWidgets(){const d=new Date(),g=$('#wg'),tall=desk.clientWidth<=680;let list=S.w;
 g.innerHTML=list.map(k=>`<div class="w glass${W[k][1]?' m':''}">${W[k][2](d)}</div>`).join('');fit()}
/* only whole rows that have room above the dock or the taskbar */
function fit(){const g=$('#wg'),end=desk.clientHeight-(desk.clientWidth<=680?S.layout==='mac'?228:210:edges().b+10);
 $$('.w',g).forEach(w=>w.style.display='');$$('.w',g).forEach(w=>{if(g.offsetTop+w.offsetTop+w.offsetHeight>end)w.style.display='none'})}
/* what the bar, the dock or the taskbar take from each edge */
const side=()=>S.layout==='win'&&(S.edge==='left'||S.edge==='right'),thick=()=>side()?62:50;
const hid=()=>S[S.layout==='win'?'hide':'hide2']==='1',deep=()=>S.layout==='win'?thick():desk.clientWidth<=680?70:78;
function edges(){const e={t:0,r:0,b:0,l:0};if(S.layout==='mac'){e.t=30;if(!hid())e.b=deep()}else if(!hid())e[S.edge[0]]=thick();return e}

/* ---------- bar, dock, taskbar ---------- */
const extra=['shield','game','weather'],sys={wifi:'Network',shield:'Security',game:'Games',weather:'Weather',sound:'Sound',batt:'Battery'};
const apps=[['Minos','#2d5596','minos',1],['Browser','#d0502f','globe',1],['Terminal','#141b30','term',1],['Saga','#d79a2b','saga',1],['Music','#b93a56','note',0],['Agora','#7a56c8','agora',0],['Daedalus','#23736f','daedalus',0],['Calculator','#4a5a3c','calc',1,1],['Settings','#56617c','gear',0],['Trash','','trash',0,2]];
const tile=([n,c,g])=>`<svg viewBox="0 0 64 64">${c?`<rect x="2" y="2" width="60" height="60" rx="17" fill="${c}"/><path d="M19 2h26a17 17 0 0 1 17 17v13H2V19A17 17 0 0 1 19 2Z" fill="#fff" opacity=".1"/>`:''}<use href="#${g}" x="${c?15:9}" y="${c?15:9}" width="${c?34:46}" height="${c?34:46}" style="color:${c?'#fff':'inherit'}"/></svg>`;
const dock=$('#dock'),shelf=$('.shelf'),tip=$('#tip');
/* three parts with a line between them: pinned apps, open ones that are not pinned, the Trash */
const part=a=>a[4]||0,docked=()=>apps.filter(a=>part(a)!==1||a[3]).sort((a,b)=>part(a)-part(b));
let mine=[],spot=[],t=0,want=0,px=0,raf=0,last=0,over=-1;
function fillDock(){const narrow=desk.clientWidth<=680;mine=docked().filter(a=>!narrow||![2,4,5,6].includes(apps.indexOf(a)));$$('button,i',dock).forEach(b=>b.remove());
 mine.forEach((a,i)=>{const b=document.createElement('button');b.innerHTML=tile(a);b.setAttribute('aria-label',a[0]);if(a[3])b.className='run';dock.append(b);
  b.onfocus=()=>{if(b.matches(':focus-visible')){px=rest(i);want=1;go()}};b.onblur=()=>{want=0;go()};b.onclick=()=>launch(i);if(i&&part(mine[i-1])!==part(a))b.before(document.createElement('i'))});place()}
const G=8,LINE=11,size=()=>desk.clientWidth<=680?42:48,left=()=>(dock.clientWidth-spot.at(-1)-size())/2,rest=i=>left()+spot[i]+size()/2;
function launch(i){const b=$$('button',dock)[i];if(!b)return;mine[i][3]=1;b.classList.add('run','hop');setTimeout(()=>b.classList.remove('hop'),700)}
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
const lasts=()=>S.play?'song':S.head?'buds':S.dnd?'moon':'rest',beside2=()=>{const f=say||lasts();return{second:S.timer,budsb:S.head&&f!=='buds'&&f!=='head',moonb:S.dnd&&f!=='moon'&&f!=='dnd'}};
/* the room those circles take */
const circles=()=>Object.values(beside2()).filter(Boolean).length*33;
function paintFy(){const win=S.layout==='win',v=side(),f=say||lasts(),narrow=desk.clientWidth<=680;let name=S.names==='1',w,h=36,tight=v;
 const by=beside2();for(const k in by)$('#'+k).hidden=!by[k];{const small=$$('.second',fy),shown=small.filter(e=>!e.hidden);small.forEach(e=>e.classList.toggle('last',e===shown.at(-1)));fy.classList.toggle('more',!!shown.length)}const bare=!win&&S.fy==='notch'&&f==='rest'&&S.idle==='blank'&&circles()>0;fy.classList.toggle('bare',bare);$('#dndword').textContent=S.dnd?'On':'Off';fy.dataset.idle=S.idle;$$('[data-hold]').forEach(b=>b.setAttribute('aria-pressed',S[b.dataset.hold]));$('#fyname').style.display=name&&!v?'':'none';
 if(win){if(fy.parentNode!==$('#tf'))$('#tf').append(fy);const more=circles(),full={rest:44,song:name?236:80,head:186,buds:36,dnd:186,moon:36,low:196}[f];
  if(v){w=48;h={rest:44,song:62,moon:36,buds:36}[f]||58}else w=full;
  const free=place2(v?h+more:Math.min(80,full)+more)+(v?0:Math.min(80,full));if(!v&&w>free){if(f==='song'){name=free>=150;w=name?free:80}else{tight=true;w=80}}
  const box=$('#tf').style;box.width=w+(v?0:more)+'px';box.height=h+(v?more:0)+'px';place2(0)}
 else{if(fy.parentNode!==desk)desk.insertBefore(fy,dock);fy.style.transform='';const full={rest:bare?10:S.fy==='notch'?circles()?46:92:52,song:name?352:78,head:178,buds:S.fy==='notch'?circles()?36:44:28,dnd:182,moon:S.fy==='notch'?circles()?36:44:28,low:196}[f];
  let r=room(f==='song'&&name?150:full);if(f==='song'&&name&&r<150){name=false;r=room(78)}w=f==='song'?(name?Math.min(full,r):78):full}
 const W0=Math.min(narrow?310:330,desk.clientWidth-(win&&v?thick()+16:16));fy.style.setProperty('--pw',W0+'px');fy.classList.toggle('open',open);fy.classList.toggle('tight',win&&tight);$('.body',fy).style.setProperty('--w',(open?W0:w)+'px');$('.body',fy).style.setProperty('--h',h+'px');$('#fyname').style.display=name&&!v?'':'none';$('.face[data-f=song]',fy).style.justifyContent=name?'':'space-between';
 /* in the taskbar the player opens beside it, as every card does */
 if(win){const t=$('#tf'),d=desk.getBoundingClientRect(),q=t.getBoundingClientRect(),[x,y]=beside(q.left-d.left+q.width/2,q.top-d.top+q.height/2,W0,158);fy.style.transform=open?`translate(${x-(q.left-d.left)}px,${y-(q.top-d.top)}px)`:'none'}
 $$('.face',fy).forEach(e=>{const on=!open&&e.dataset.f===f;e.classList.toggle('on',on);if(e.matches('button'))e.tabIndex=on?0:-1});$$('.player button',fy).forEach(b=>b.tabIndex=open?0:-1);
 $$('.pp use').forEach(u=>u.setAttribute('href',S.play?'#pause':'#play'));$$('.pp').forEach(b=>b.setAttribute('aria-label',S.play?'Pause':'Play'));$('#playb').textContent=S.play?'Pause the song':'Play a song';$('#timer').setAttribute('aria-pressed',S.timer);run()}
/* the taskbar's apps: as many as fit beside the far end, in the middle or at the start; need = what Fylgja takes at least; gives the room that is left */
function place2(need){const t=$('#task'),a=$('#apps'),e=$('#end'),tf=$('#tf'),v=side(),n=v?'offsetHeight':'offsetWidth',L=v?t.clientHeight:t.clientWidth,rest=e[n]-tf[n]+(need||tf[n]),list=$$('.a',a);
 if(need){list.forEach(b=>b.hidden=false);for(let i=list.length-1;i>0&&a[n]+rest+22>L;i--)list[i].hidden=true}
 const p=Math.max(6,S.align==='center'?Math.min((L-a[n])/2,L-rest-a[n]-16):6);if(!need)a.style.transform=v?`translateY(${p}px)`:`translateX(${p}px)`;return L-a[n]-rest-22}
/* the place of a card of w x h beside the taskbar, at the button whose middle is x, y */
function beside(x,y,w,h){const W=desk.clientWidth,H=desk.clientHeight,k=thick()+8,mid=(c,s,all)=>Math.max(8,Math.min(all-s-8,c-s/2));
 return S.edge==='left'?[k,mid(y,h,H)]:S.edge==='right'?[W-k-w,mid(y,h,H)]:[mid(x,w,W),S.edge==='top'?k:H-k-h]}

/* a made-up song: loudness bands that rise at once and fall slowly */
const lvl={};let clockT=0,loop=0;
const wob=(a)=>.5+.5*Math.sin(a)*Math.sin(a*.37+1.3);
function bars(c,tm){const n=+c.dataset.n,x=c.getContext('2d'),W=c.width,H=c.height,l=lvl[n]??=Array(n).fill(0),beat=.45+.55*Math.max(0,Math.sin(tm*6.6))**2,few=n<10;x.clearRect(0,0,W,H);
 const step=W/n,bw=few?step*.56:step*.72;for(let i=0;i<n;i++){const v=S.play?wob(tm*(2.1+i%5*.7)+i*1.9)*wob(tm*1.3-i*.21)*beat*1.9*(few?1:.55+.6*wob(i*.33-tm*1.1)):0;l[i]=v>l[i]?l[i]+(v-l[i])*.6:l[i]+(v-l[i])*.16;
  const h=Math.max(few?bw:4,Math.min(1,l[i])*H);
  if(few){x.fillStyle=['#ffd9a0','#ffc285','#ff9f72','#f47a5c','#ff9f72','#ffc285'][i];x.beginPath();x.roundRect(i*step+(step-bw)/2,(H-h)/2,bw,h,bw/2);x.fill()}
  else{x.fillStyle=S.on.dark?'#35e6d8':'#0b8279';const b=4,g=2;for(let y=0;y<Math.max(1,Math.round(h/2/(b+g)));y++){x.fillRect(i*step,H/2+1+y*(b+g),bw,b);x.fillRect(i*step,H/2-1-b-y*(b+g),bw,b)}}}}
function frame(){clockT+=.05;$$('canvas.viz').forEach(c=>c.offsetParent&&bars(c,clockT))}
if('IntersectionObserver'in window)new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;run();if(seen&&!still.matches&&locked==='rain')pour()}).observe(desk);
function run(){clearInterval(loop);loop=0;if(!seen)return;if(S.play&&!still.matches&&!document.hidden)loop=setInterval(frame,50);else for(let i=0;i<(S.play?14:26);i++)frame()}
document.addEventListener('visibilitychange',run);/* everything moves from the start; the Animations switch turns it off */
const calm=on=>{still.matches=on;document.documentElement.classList.toggle('still',on);$('#move').setAttribute('aria-checked',!on);run();place()};
$('#move').onclick=()=>calm(!still.matches);
const hush=()=>{S.dnd=!S.dnd;if(!S.dnd)S.left=0;tell('dnd')};
function tell(k){say=k;open=false;paintFy();clearTimeout(sayT);sayT=setTimeout(()=>{say='';paintFy()},3400)}

/* ---------- what opens beside the taskbar ---------- */
const NOTES=[['Agora','Updates are installed','Restart to finish.'],['Calendar','Tea with the carpenter','Today'],['Weather','Rain tonight','From 21:00. Take an umbrella.']];
const TILES={wifi:['Wi-Fi','wifi'],bt:['Bluetooth','bt'],plane:['Airplane mode','plane'],save:['Energy saver','leaf'],night:['Night light','moon'],dark:['Dark mode','half']};
const x9='<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',arrow=(d,k,n)=>`<button class="ar" type="button" data-do="${k}" aria-label="${n}"><svg class="i" viewBox="0 0 24 24"><path d="${d}"/></svg></button>`;
const found2=()=>{const q=S.find.trim().toLowerCase();return apps.map((a,i)=>[a,i]).filter(([a])=>a[4]!==2&&a[0].toLowerCase().includes(q)).sort((a,b)=>a[0][0].localeCompare(b[0][0]))};
const appList=()=>found2().map(([a,i])=>`<button type="button" data-app="${i}">${tile(a)}${a[0]}</button>`).join('')||'<p style="padding:12px 9px">No app with that name.</p>';
const CARD={
start:['Start menu',()=>`<div class="box"><input type="search" placeholder="Search apps" aria-label="Search apps" autocomplete="off" spellcheck="false"><div class="pinned"${S.find.trim()?' hidden':''}><h4>Pinned</h4><div class="pins">${[0,1,2,3,4,5].map(i=>`<button type="button" data-app="${i}">${tile(apps[i])}${apps[i][0]}</button>`).join('')}</div></div><h4>All apps</h4><div class="all" tabindex="-1">${appList()}</div><div class="foot2">${use('user')} Guest</div></div>`],
quick:['Quick settings',()=>`<div class="box song2"><svg class="cover" width="58" height="58" style="border-radius:11px"><use href="#cover"/></svg><div><b>Lanterns on the Water</b><br><em>The Night Ferry</em><div class="keys"><button type="button" aria-label="Previous song"><svg viewBox="0 0 24 24"><use href="#prev"/></svg></button><button type="button" class="pp" aria-label="${S.play?'Pause':'Play'}"><svg viewBox="0 0 24 24"><use href="#${S.play?'pause':'play'}"/></svg></button><button type="button" aria-label="Next song"><svg viewBox="0 0 24 24"><use href="#next"/></svg></button></div></div></div>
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
const opener=()=>({start:'#startb',quick:'#status',notes:'#when',tray:'#unfold2'})[S.card];
let shown='';
function paintCard(){const c=$('#card'),k=S.layout==='win'?S.card:'';$$('[data-card]').forEach(b=>{const on=b.dataset.card===k;b.setAttribute('aria-expanded',on);if(b.closest('.panel'))b.textContent=(on?'Close ':'Open ')+({start:'the Start menu',quick:'Quick settings',notes:'Notifications'})[b.dataset.card]});
 c.hidden=!k;if(!k){c.innerHTML='';shown='';return}
 const had=c.contains(document.activeElement)&&document.activeElement.dataset,key=had&&(had.do?`[data-do="${had.do}"]`:had.app?`[data-app="${had.app}"]`:had.slide?`[data-slide="${had.slide}"]`:'');
 c.className='pane '+k+(shown===k?'':' new');c.setAttribute('aria-label',CARD[k][0]);c.innerHTML=CARD[k][1](new Date());if(k==='start')$('input',c).value=S.find;shown=k;hang();
 if(had)($(key||'input',c)||c).focus({preventScroll:true})}
/* beside its button; where the desktop is low the calendar makes room for the notifications */
function hang(){const c=$('#card'),k=S.card;if(c.hidden||!k)return;const d=desk.getBoundingClientRect(),q=$(opener()).getBoundingClientRect(),cal=$('.cal',c),top=desk.clientHeight-(side()?16:thick()+16);
 c.style.maxHeight=top+'px';c.style.maxWidth=desk.clientWidth-16-(side()?thick():0)+'px';if(cal){cal.hidden=false;if(c.scrollHeight>top+1&&S.notes.length)cal.hidden=true}
 let x=q.left-d.left+q.width/2,y=q.top-d.top+q.height/2;if(k==='start'&&S.align==='center')side()?y=desk.clientHeight/2:x=desk.clientWidth/2;
 const[l,t]=beside(x,y,c.offsetWidth,c.offsetHeight);c.style.left=l+'px';c.style.top=t+'px'}
function card(k,focus){open=false;S.card=S.card===k?'':k;S.find='';S.mo=0;if(S.card)peek(true);paint();if(S.card&&focus)(k==='start'&&!matchMedia('(pointer:coarse)').matches?$('#card input'):$('#card')).focus({preventScroll:true})}
const shutCard=back=>{if(!S.card)return;const o=opener();S.card='';paint();if(back)$(o)?.focus({preventScroll:true})};
const shutFy=()=>{const b=fy.contains(document.activeElement);open=false;paintFy();if(b)$('button.face.on',fy)?.focus({preventScroll:true})};
const act={clear:()=>S.notes=[],dnd:()=>hush(),back:()=>S.mo--,fore:()=>S.mo++,less:()=>S.mins=Math.max(5,S.mins-5),more:()=>S.mins=Math.min(240,S.mins+5),mute:()=>S.mute=!S.mute,
 focus:()=>{S.left=S.left?0:S.mins;S.dnd=!!S.left;until=Date.now()+S.left*6e4;if(S.left)tell('dnd')}};let until=0;
$('#card').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.do;
 if(b.dataset.app){S.lit=+b.dataset.app;apps[S.lit][3]=1;return shutCard(true)}
 if(!k)return;if(k.startsWith('on-')){const t=k.slice(3);S.on[t]=!S.on[t];if(t==='dark')S.look=S.on.dark?'dark':'light';if(t==='plane')S.on.wifi=S.on.bt=!S.on.plane;else if((t==='wifi'||t==='bt')&&S.on[t])S.on.plane=false}
 else if(k.startsWith('away-'))S.notes=S.notes.filter(i=>i!==+k.slice(5));else act[k]();paint();if(!$('#card').contains(document.activeElement))$('#card').focus({preventScroll:true})});
$('#card').addEventListener('input',e=>{const k=e.target.dataset.slide;if(k){S[k]=+e.target.value;if(k==='vol'){S.mute=false;const u=S.vol?'sound':'quiet';$('[data-do=mute]').innerHTML=use(u);$('[data-do=mute]').setAttribute('aria-pressed',false);$('#status svg:nth-child(2) use').setAttribute('href','#'+u)}else light();return}
 S.find=e.target.value;$('#card .all').innerHTML=appList();$('#card .pinned').hidden=!!S.find.trim();hang()});
$('#card').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input[type=search]')&&S.find.trim()){e.preventDefault();$('#card .all button')?.click()}});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(drag){drag=null;drop.hidden=true}else if(open)shutFy();else if(S.card)shutCard($('#card').contains(document.activeElement)||$('#task').contains(document.activeElement))});
const light=()=>{$('#dim').style.opacity=(100-S.bright)/100*.85;desk.dataset.warm=S.on.night?1:0};

/* the taskbar: a click on an app, a drag by an empty spot to another edge, and hiding until the pointer comes to its edge */
$('#apps').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.card)return;const i=+b.value;S.lit=S.lit===i?-1:i;apps[i][3]=1;S.card='';paint();$(`#apps [value="${i}"]`)?.focus({preventScroll:true})});
const task=$('#task'),drop=$('#drop');let drag=null,out=true,away=0;
const edgeAt=(x,y)=>{const u=x/desk.clientWidth,v=y/desk.clientHeight;return v>u?(v>1-u?'bottom':'left'):(v>1-u?'right':'top')};
const drop0=ok=>{const to=drag?.to;drag=null;drop.hidden=true;if(to)addEventListener('click',e=>{e.stopPropagation();e.preventDefault()},{capture:true,once:true}),setTimeout(()=>dispatchEvent(new Event('click')));if(ok&&to&&to!==S.edge)set('edge',to)};
task.addEventListener('pointerdown',e=>{if(!e.button&&e.isPrimary&&!e.target.closest('.fy.open'))drag={x:e.clientX,y:e.clientY,id:e.pointerId}});
addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id||!drag.to&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<10)return;const d=desk.getBoundingClientRect();drag.to=drop.dataset.edge=edgeAt(e.clientX-d.left,e.clientY-d.top);drop.hidden=false});
addEventListener('pointerup',e=>drag&&e.pointerId===drag.id&&drop0(true));addEventListener('pointercancel',e=>drag&&e.pointerId===drag.id&&drop0(false));
const peek=on=>{clearTimeout(away);out=on||!hid();desk.dataset.out=out?1:0};
const leave=()=>{clearTimeout(away);away=setTimeout(()=>{if(S.layout==='mac'?!want:!S.card&&!open&&!drag)peek(false)},400)};
const reach=e=>{if(!hid())return;const mac=S.layout==='mac',d=desk.getBoundingClientRect(),far={bottom:d.bottom-e.clientY,top:e.clientY-d.top,left:e.clientX-d.left,right:d.right-e.clientX}[mac?'bottom':S.edge];far<(out?mac&&want?140:deep()+24:e.pointerType==='touch'?28:8)?peek(true):out&&leave()};
desk.addEventListener('pointermove',reach);desk.addEventListener('pointerdown',reach);desk.addEventListener('pointerleave',e=>e.pointerType!=='touch'&&hid()&&leave());

/* ---------- all of it ---------- */
function paint(){const e=edges(),win=S.layout==='win',tab=S.tab[S.layout],D=desk.dataset;Object.assign(D,{layout:S.layout,scene:S.scene,fy:win?'island':S.fy,glass:S.glass,fold:S.fold,wins:S.wins,tile:S.tile,edge:S.edge,side:side()?1:0});for(const k in e)desk.style.setProperty('--e'+k,e[k]+'px');if(!hid())peek(true);light();
 $$('.tabs button').forEach(b=>{const on=b.id==='t-'+tab;b.hidden=!b.dataset.in.includes(S.layout);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;$('#p-'+b.id.slice(2)).hidden=!on});
 $$('[data-set]').forEach(g=>$$('button',g).forEach(b=>b.setAttribute('aria-pressed',S[g.dataset.set]===b.value)));
 $('.own').classList.toggle('on',S.accent!=='auto'&&!$('.dots [aria-pressed=true]'));$('#tiling').setAttribute('aria-checked',S.tile==='1');$('.bar .app').textContent=S.tile==='1'&&S.wins==='1'?'Terminal':'Desktop';covered();$('#aside').hidden=S.tile==='0';$('#aside').textContent=S.wins==='1'?'Show the desktop':'Bring the windows back';$('#shape').hidden=win;$('[data-set=names]').hidden=side();
 $('#hide').setAttribute('aria-checked',S.hide==='1');$('#hide2').setAttribute('aria-checked',S.hide2==='1');$('#atstart').textContent=side()?'Icons at the top':'Icons on the left';const back=e=>`${matchMedia('(pointer:coarse)').matches?'Tap':'Move the pointer to'} the ${e} edge to bring it back.`;$('#taskhint').textContent=S.hide==='1'?back(S.edge):'You can also drag it to another edge.';$('#dockhint').textContent=S.hide2==='1'?back('bottom'):matchMedia('(pointer:coarse)').matches?'Slide a finger along the icons.':'Move the pointer along the icons.';
 $('#glass').setAttribute('aria-checked',S.glass==='1');$('#foldb').textContent=S.fold==='1'?'Show the icons':'Hide the icons';$$('.recb').forEach(b=>b.textContent=S.rec?'Stop the recording':'Start a recording');$('#rec').hidden=$('#rec2').hidden=!S.rec;
 $('#grow').value=S.grow;$('#grown').textContent=S.grow>1?S.grow.toFixed(1)+' times':'Off';
 $('#pick').innerHTML=Object.entries(W).map(([k,v])=>`<button class="b" type="button" value="${k}" aria-pressed="${S.w.includes(k)}">${v[0]}</button>`).join('');
 paintPic();paintWall();paintBar();fillDock();paintWidgets();times();paintFy();paintCard();ends()}
/* widgets behind the windows take no keys */
function covered(){$('#wg').inert=!!locked||S.tile==='1'&&S.wins==='1'}
function times(){const d=new Date(),h=two(d.getHours())+':'+two(d.getMinutes()),day=d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'}),short=d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}),n=S.notes.length;
 $('.bar .now').innerHTML=`<span class="d">${short}</span>${h}`;$$('.clock').forEach(q=>q.textContent=h);$$('.day').forEach(q=>q.textContent=day);
 const t=`<span>${h}<br>${side()?d.toLocaleDateString('en-GB',{day:'numeric',month:'short'}):desk.clientWidth<=680?'':short}</span>${n?`<b>${n}</b>`:use('bell')}`,w=$('#when');if(w.dataset.t!==t){w.dataset.t=t;w.innerHTML=t;w.setAttribute('aria-label',`${h}, ${day}. ${S.dnd?'Do not disturb is on':n===1?'1 notification':n+' notifications'}`)}
 if(S.left){const m=Math.max(0,Math.ceil((until-Date.now())/6e4));if(m!==S.left){S.left=m;if(!m)S.dnd=false;paint()}}}
const set=(k,v)=>{S[k]=v;paint()};
/* the row of tabs fades out where there is more of it */
const ends=()=>{const r=$('.tabs');r.style.setProperty('--l',r.scrollLeft>2?'40px':'0px');r.style.setProperty('--r',r.scrollLeft+r.clientWidth<r.scrollWidth-2?'40px':'0px')};$('.tabs').addEventListener('scroll',ends,{passive:true});
const tabTo=k=>{S.tab[S.layout]=k;open=false;S.find='';S.mo=0;S.card=CARD[k]?k:'';if(S.card)peek(true);paint()};
$('.tabs').onclick=e=>{const b=e.target.closest('button');if(b){tabTo(b.id.slice(2));const r=$('.tabs');r.scrollTo({left:b.offsetLeft-r.offsetLeft-(r.clientWidth-b.offsetWidth)/2,behavior:still.matches?'instant':'smooth'})}};
$('.tabs').onkeydown=e=>{const b=$$('.tabs button').filter(q=>!q.hidden),i=b.indexOf(document.activeElement),k={ArrowRight:(i+1)%b.length,ArrowLeft:(i+b.length-1)%b.length,Home:0,End:b.length-1}[e.key];if(k===undefined||i<0)return;e.preventDefault();b[k].click();b[k].focus()};
$$('[data-set]').forEach(g=>g.onclick=e=>{const b=e.target.closest('button'),k=g.dataset.set;if(b){if(k==='names'&&!S.play)S.play=true;if(k==='idle'){S.play=S.head=S.dnd=false;say=''}if(k==='layout'){S.card='';say='';setTimeout(()=>{peek(true);if(hid())leave()})}if(PICS[b.value])S.pic=b.value;open=false;set(k,b.value);if(k==='door')shut(true)}});
$('#own').oninput=e=>set('accent',e.target.value);
$('#tiling').onclick=()=>{S.wins='1';S.lit=S.tile==='1'?-1:2;set('tile',S.tile==='1'?'0':'1')};$('#aside').onclick=()=>set('wins',S.wins==='1'?'0':'1');
for(const k of['hide','hide2'])$('#'+k).onclick=()=>{S[k]=S[k]==='1'?'0':'1';S.card='';open=false;paint();if(hid())leave()};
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
desk.addEventListener('click',e=>{const f=e.target.closest('.face');if(e.target.closest('.pp')){S.play=!S.play;paintFy();return}if(f){open=true;S.card='';paintCard();paintFy();if(!e.detail)$('.player .pp',fy).focus({preventScroll:true});return}if(open&&!e.target.closest('.player')){open=false;paintFy()}/* the path is the one at the click: a card draws itself anew while it is told */
 if(S.card&&!e.composedPath().some(q=>q.id==='card'||q.dataset?.card))shutCard(false)});
/* the lock screen: the rain, or the paper doors */
const DOOR={rain:'#enter',shoji:'#unlock'};
const behind=on=>{for(const e of desk.children)if(!e.matches('.shoji,.rain'))e.inert=on;if(!on)covered()};
 const shut=on=>{if(locked){const b=$(DOOR[locked]),had=b===document.activeElement;$('#'+locked).classList.remove('shut','on');b.tabIndex=-1;locked='';behind(false);if(had&&!on)($('#lock').offsetParent?$('#lock'):$('.tabs [aria-selected=true]')).focus({preventScroll:true})}if(!on)return;
 const b=$(DOOR[S.door]);clearTimeout(start);$('#rain').classList.remove('on');locked=S.door;$('#'+locked).classList.add('shut');if(locked==='rain')pour();b.tabIndex=0;S.card='';open=false;paintCard();paintFy();behind(true);setTimeout(()=>locked&&b.focus({preventScroll:true}),locked==='rain'?300:900)};
$('#lock').onclick=()=>shut(true);$('#unlock').onclick=()=>shut(false);
/* behind the rain the logo stands for a moment, then the desktop is there */
$('#enter').onclick=()=>{shut(false);const r=$('#rain');r.classList.add('on');start=setTimeout(()=>r.classList.remove('on'),1500)};
let wide=desk.clientWidth<=680;new ResizeObserver(()=>{const n=desk.clientWidth<=680;paintWall();paintPic(1);if(locked==='rain')pour();if(n!==wide){wide=n;paint()}else{place();fit();paintFy();hang();ends()}}).observe(desk);document.fonts?.ready.then(()=>{paintFy();hang()});
/* the desktop starts as it does today: the rain falls until it is ready, once, when it comes into sight; a click or a key ends it sooner */
if(!still.matches&&'IntersectionObserver'in window&&desk.getBoundingClientRect().top>innerHeight*.7){const r=$('#rain'),end=()=>{clearTimeout(start);if(!locked)r.classList.remove('on')};r.classList.add('on');
 new IntersectionObserver((e,o)=>{if(e.some(q=>q.intersectionRatio>=.3)){o.disconnect();if(!r.classList.contains('on'))return;pour();start=setTimeout(end,2100);for(const k of['pointerdown','keydown'])addEventListener(k,end,{once:true})}},{threshold:[.3,.6]}).observe(desk)}
setInterval(()=>{times();if(!new Date().getSeconds())paintWidgets()},1000);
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
     if(d>=r||dark&&dark(X,Y)){const m=Math.floor((1-d/halo)**2*hk*14+bay)/14*f/255;if(m>0)for(let e=0;e<3;e++)out[o*4+e]+=(hc[e]-out[o*4+e])*m;continue}
     /* the disc itself: its seas, and as long as it is day it is only light on top of the sky */
     let q=0;if(seas){let U=X/r*seas,V=Y/r*seas;[U,V]=[U+.05*Math.sin(9*V+1)+.03*Math.sin(17*V),V+.05*Math.sin(8*U+2)+.03*Math.sin(19*U)];for(const[u,v,p,w,g]of SEAS)q+=g*Math.exp(-1.15*(((U-u)/p)**2+((V-v)/w)**2));q=Math.floor(Math.min(1,Math.max(0,1.9*q-.62))*3+.5+(bay-.5)*.55)/3}
     const m=k**.6*(1-.5*q*(1-k))*f/255;for(let e=0;e<3;e++){const s=out[o*4+e]/255,v=c[e]/255,l=1-(1-s)*(1-.62*v);out[o*4+e]+=((l+(v-l)*k*k)*(1-q*[.24,.19,.14][e])-s)*255*m}}};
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