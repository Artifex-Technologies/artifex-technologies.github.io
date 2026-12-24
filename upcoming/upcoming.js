/* The page /upcoming/: the pictures and the mock-up of the desktop. It stores nothing and loads nothing but the page's own pictures. */
{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const less=matchMedia('(prefers-reduced-motion: reduce)'),still={matches:less.matches};document.documentElement.classList.toggle('still',still.matches);
let S={tab:'layout',layout:'mac',scene:'yakushima',pic:'yakushima',fy:'island',names:'0',play:true,grow:1.7,fold:'1',glass:'1',wins:'1',rec:false,timer:false,
 folds:['shield','game','weather','sound'],w:['clock','weather','sun','next','batt','media','month','system']};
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
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
/* the picture on the desktop: every pixel of it as a square, the subject in sight, the colours of the panels out of it */
function paintWall(){const p=PICS[S.scene],w=$('#wall'),src=p?p.img:url(purple);if(w.dataset.id!==S.scene){w.dataset.id=S.scene;w.src=src;const c=p||{tint:'#120a22',acc:'#cbb4ff',strong:'#a583ff'},light=lum(c.tint)>.4,set=(k,v)=>desk.style.setProperty(k,v);
  set('--tint',`color-mix(in srgb,${c.tint} ${light?70:64}%,transparent)`);set('--solid',c.tint);set('--acc',c.acc);set('--strong',c.strong);set('--onstrong',lum(c.strong)>.2?'#15102a':'#fff');set('--fg',light?'#17233f':'#fff');set('--rim',light?'rgba(255,255,255,.75)':'rgba(255,255,255,.16)');$('#shoji').style.setProperty('--fg','#241812')}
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
$('#scenes').innerHTML=Object.entries(PICS).map(([k,p])=>`<button class="b" value="${k}">${p.town}</button>`).join('')+'<button class="b" value="purple">Today\'s wallpaper</button>';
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
month:['Month',0,d=>{const y=d.getFullYear(),m=d.getMonth(),f=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate();let s='',c=1-f;while(c<=n){s+='<tr>';for(let i=0;i<7;i++,c++)s+=`<td${c===d.getDate()?' class="now"':''}>${c>0&&c<=n?c:''}</td>`;s+='</tr>'}
 return`<span class="acc" style="line-height:1.2">${d.toLocaleDateString('en',{month:'long'})}</span><table class="end"><tr>${[...'MTWTFSS'].map(q=>`<th>${q}</th>`).join('')}</tr>${s}</table>`}],
next:['Next event',1,d=>{const h=(d.getHours()+2)%24,left=120-d.getMinutes(),at=(d.getHours()*60+d.getMinutes())/14.4;return`<div><span class="big acc">${two(h)}:00</span> <em>in ${left/60|0} h ${left%60} min</em></div><span>Tea with the carpenter</span><svg class="end" viewBox="0 0 100 9" preserveAspectRatio="none" style="width:100%;height:15px"><rect width="100" height="9" rx="1.500" fill="color-mix(in srgb,currentColor 22%,transparent)"/>${[31,54].map(x=>`<rect x="${x}" width="6" height="9" fill="color-mix(in srgb,currentColor 42%,transparent)"/>`).join('')}<rect x="${n1(Math.min(94,h/.24))}" width="5" height="9" fill="var(--strong)"/><rect x="${n1(at)}" y="-1" width=".8" height="11" fill="currentColor"/></svg><em>1 more today</em>`}],
media:['Music',1,()=>`<div class="row" style="justify-content:flex-start"><svg class="cover" width="54" height="54" style="border-radius:12px"><use href="#cover"/></svg><div style="flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">Lanterns on the Water<br><em>The Night Ferry</em></div></div><div class="row end"><span class="keys" style="margin:0;gap:4px"><button aria-label="Previous song"><svg viewBox="0 0 24 24"><use href="#prev"/></svg></button><button class="pp" aria-label="Play or pause"><svg viewBox="0 0 24 24"><use href="#${S.play?'pause':'play'}"/></svg></button><button aria-label="Next song"><svg viewBox="0 0 24 24"><use href="#next"/></svg></button></span><canvas class="viz" data-n="20" width="200" height="56" style="width:100px;height:28px"></canvas></div>`],
system:['System',1,()=>`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:auto 0;text-align:center">${[[18,'#6fb7ff','CPU'],[50,'#c79bff','GPU'],[73,'#5fe08f','Memory'],[41,'#ffb95e','Disk']].map(([p,c,n])=>`<div>${ring(p,c,`<text x="22" y="26">${p}</text>`).replace('width="52" height="52"','style="width:min(100%,58px);margin:auto"')}<em>${n}</em></div>`).join('')}</div>`],
world:['Three cities',1,d=>`<div style="display:grid;grid-template-columns:repeat(3,1fr);margin:auto 0;text-align:center">${[['Athens','Europe/Athens'],['Reykjavík','Atlantic/Reykjavik'],['Kyoto','Asia/Tokyo']].map(([n,z])=>{const[h,m]=new Intl.DateTimeFormat('en-GB',{timeZone:z,hour:'2-digit',minute:'2-digit'}).format(d).split(':').map(Number);return`<div><svg viewBox="0 0 44 44" style="width:min(80%,56px);margin:auto"><circle cx="22" cy="22" r="20" fill="${h>6&&h<18?'#f3ecdf':'#1a2547'}" stroke="rgba(255,255,255,.4)"/><g stroke="${h>6&&h<18?'#1a2547':'#fff'}" stroke-linecap="round"><path d="M22 22V13" stroke-width="3" transform="rotate(${h*30+m/2} 22 22)"/><path d="M22 22V8" stroke-width="2" transform="rotate(${m*6} 22 22)"/></g></svg>${two(h)}:${two(m)}<br><em>${n}</em></div>`}).join('')}</div>`],
note:['Note',0,()=>`<span class="acc">Gate</span><em style="line-height:1.4">Cedar boards<br>Black hinges<br>Ask about the lattice</em>`]};
function paintWidgets(){const d=new Date(),g=$('#wg'),tall=desk.clientWidth<=680;let list=S.w;
 g.innerHTML=list.map(k=>`<div class="w glass${W[k][1]?' m':''}">${W[k][2](d)}</div>`).join('');fit()}
/* only whole rows that have room above the dock */
function fit(){const g=$('#wg'),c=parseFloat(getComputedStyle(g).gridAutoRows)||110,room=desk.clientHeight-(S.layout==='mac'?(desk.clientWidth<=680?290:150):S.layout==='win'?80:60);
 $$('.w',g).forEach(w=>w.hidden=false);$$('.w',g).forEach(w=>{if(w.offsetTop+w.offsetHeight>room+20)w.style.display='none'})}

/* ---------- bar, dock, taskbar ---------- */
const sys={wifi:'Network',shield:'Security',game:'Games',weather:'Weather',sound:'Sound',batt:'Battery'};
const apps=[['Minos','#2d5596','minos',1],['Browser','#d0502f','globe',1],['Terminal','#141b30','term',0],['Saga','#d79a2b','saga',1],['Music','#b93a56','note',0],['Agora','#7a56c8','agora',0],['Daedalus','#23736f','daedalus',0],['Calculator','#4a5a3c','calc',0],['Settings','#56617c','gear',0],['Trash','','trash',0]];
const tile=([n,c,g])=>`<svg viewBox="0 0 64 64">${c?`<rect x="2" y="2" width="60" height="60" rx="17" fill="${c}"/><path d="M19 2h26a17 17 0 0 1 17 17v13H2V19A17 17 0 0 1 19 2Z" fill="#fff" opacity=".1"/>`:''}<use href="#${g}" x="${c?15:9}" y="${c?15:9}" width="${c?34:46}" height="${c?34:46}" style="color:${c?'#fff':'inherit'}"/></svg>`;
const dock=$('#dock'),shelf=$('.shelf'),tip=$('#tip');
let mine=[],t=0,want=0,px=0,raf=0,last=0,over=-1;
function fillDock(){const narrow=desk.clientWidth<=680;mine=apps.filter((a,i)=>!narrow||![2,5,6,7].includes(i));$$('button',dock).forEach(b=>b.remove());
 mine.forEach((a,i)=>{const b=document.createElement('button');b.innerHTML=tile(a);b.setAttribute('aria-label',a[0]);if(a[3])b.className='run';dock.append(b);
  b.onfocus=()=>{if(b.matches(':focus-visible')){px=rest(i);want=1;go()}};b.onblur=()=>{want=0;go()};b.onclick=()=>launch(i)});place()}
const G=8,size=()=>desk.clientWidth<=680?42:48,left=()=>(dock.clientWidth-mine.length*(size()+G)+G)/2,rest=i=>left()+i*(size()+G)+size()/2;
function launch(i){const b=$$('button',dock)[i];if(!b)return;b.classList.add('run','hop');setTimeout(()=>b.classList.remove('hop'),700)}
/* the size of an icon falls off with the distance of the pointer as a squared cosine; the spot under the pointer stays under it */
function place(){const b=size(),n=mine.length,step=b+G,L=left(),max=still.matches?1:S.grow,grow=1+(max-1)*(t*t*(3-2*t)),reach=2.7*step,p=px-L;
 const w=mine.map((_,i)=>{const d=Math.abs(p-i*step-b/2);return b*(1+(grow-1)*(d<reach?Math.cos(d/reach*Math.PI/2)**2:0))});
 const q=Math.max(0,Math.min(p,n*step-G)),k=Math.min(n-1,q/step|0),f=q-k*step;let x=L+q-Math.min(f,b)/b*w[k]-Math.max(0,f-b);for(let i=0;i<k;i++)x-=w[i]+G;
 const from=x,big=b*2.2;over=want?k:-1;
 $$('button',dock).forEach((e,i)=>{e.style.width=e.style.height=big+'px';e.style.transform=`translateX(${x.toFixed(2)}px) scale(${(w[i]/big).toFixed(4)})`;if(i===over){tip.textContent=mine[i][0];tip.style.transform=`translate(calc(${(x+w[i]/2).toFixed(1)}px - 50%),${-(26+w[i])}px)`}x+=w[i]+G});
 tip.style.opacity=want?1:0;shelf.style.left=from-11+'px';shelf.style.width=x-G-from+22+'px'}
function go(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
function tick(now){const d=(now-last)/130;last=now;t=still.matches?want:want>t?Math.min(want,t+d):Math.max(want,t-d);place();raf=t===want?0:requestAnimationFrame(tick)}
const at=e=>{px=e.clientX-dock.getBoundingClientRect().left};
const near=e=>{const r=dock.getBoundingClientRect();return e.clientY>r.bottom-(want?92:74)&&e.clientX>r.left+left()-24&&e.clientX<r.right-left()+24};
dock.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&!want)return;if(e.pointerType!=='touch'&&!near(e)){want=0;return go()}at(e);want=1;if(t===1)place();go()});
dock.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&near(e)){at(e);want=1;go()}});
for(const n of['pointerleave','pointerup','pointercancel'])dock.addEventListener(n,e=>{if(e.pointerType==='touch'||n==='pointerleave'){want=0;go()}});
function paintBar(){const ic=(k,tag='span')=>`<${tag} class="pill" title="${sys[k]}">${use(k)}</${tag}>`,out=Object.keys(sys).filter(k=>!S.folds.includes(k)),narrow=desk.clientWidth<=680;
 $('#folded').innerHTML=S.folds.map(k=>ic(k)).join('');$('#stay').innerHTML=out.map(k=>ic(k)).join('');$('#stay2').innerHTML=out.map(k=>use(k)).join('');$('#fly').innerHTML=S.folds.map(k=>`<span title="${sys[k]}">${use(k)}</span>`).join('');
 $('#apps').innerHTML=`<button class="a" aria-label="Start"><svg class="i f" style="color:var(--acc)"><use href="#logo"/></svg></button>`+apps.slice(0,narrow?4:9).map(a=>`<button class="a${a[3]?' run':''}" aria-label="${a[0]}">${tile(a)}</button>`).join('');
 $$('#which button').forEach(b=>b.remove());$('#which').insertAdjacentHTML('beforeend',Object.keys(sys).map(k=>`<button class="b" value="${k}" aria-pressed="${S.folds.includes(k)}">${sys[k]}</button>`).join(''))}

/* ---------- Fylgja ---------- */
let say='',sayT,open=false;const fy=$('#fy');
/* the bar makes room beside the island: one thing after the other gives way until the island has the width it needs */
function room(need){const wd=q=>$(q).offsetWidth,narrow=desk.clientWidth<=680,d=desk.dataset;if(!wd('.bar'))return 999;
 const free=folded=>{const L=$('.bar .sp').offsetLeft+6,R=['#unfold','#rec','#stay','.bar .now'].reduce((a,q)=>a+(wd(q)?wd(q)+6:0),6)+folded;return desk.clientWidth-2*Math.max(L,R)-4-(S.timer?33:0)};
 d.narrow=narrow?'1':'0';d.few='0';d.short=d.under=narrow?'1':'0';if(!narrow&&free($('#folded').scrollWidth+6)<need)d.under='1';
 for(const k of['short','few'])if(free(0)<need)d[k]='1';return free(0)-(d.under==='0'&&S.fold==='0'?$('#folded').scrollWidth*2+12:0)}
function paintFy(){const f=say||(S.play?'song':'rest'),narrow=desk.clientWidth<=680;let name=S.names==='1';
 const full={rest:S.fy==='notch'?92:52,song:name?352:78,head:narrow?186:204,dnd:182,low:196}[f];
 let r=room(f==='song'&&name?150:full);if(f==='song'&&name&&r<150){name=false;r=room(78)}
 const w=open?(narrow?310:330):f==='song'?(name?Math.min(full,r):78):full;
 fy.classList.toggle('open',open);$('.body',fy).style.setProperty('--w',w+'px');$('#fyname').style.display=name?'':'none';$('.face[data-f=song]',fy).style.justifyContent=name?'':'space-between';
 $$('.face',fy).forEach(e=>e.classList.toggle('on',!open&&e.dataset.f===f));$$('.keys button',fy).forEach(b=>b.tabIndex=open?0:-1);
 $('#second').hidden=!S.timer;$$('.pp use').forEach(u=>u.setAttribute('href',S.play?'#pause':'#play'));$('#playb').textContent=S.play?'Pause the song':'Play a song';$('#timer').setAttribute('aria-pressed',S.timer);$('#now2').style.visibility=S.play?'':'hidden';run()}
/* a made-up song: loudness bands that rise at once and fall slowly */
const lvl={};let clockT=0,loop=0;
const wob=(a)=>.5+.5*Math.sin(a)*Math.sin(a*.37+1.3);
function bars(c,tm){const n=+c.dataset.n,x=c.getContext('2d'),W=c.width,H=c.height,l=lvl[n]??=Array(n).fill(0),beat=.45+.55*Math.max(0,Math.sin(tm*6.6))**2,few=n<10;x.clearRect(0,0,W,H);
 const step=W/n,bw=few?step*.56:step*.72;for(let i=0;i<n;i++){const v=S.play?wob(tm*(2.1+i%5*.7)+i*1.9)*wob(tm*1.3-i*.21)*beat*1.9*(few?1:.55+.6*wob(i*.33-tm*1.1)):0;l[i]=v>l[i]?l[i]+(v-l[i])*.6:l[i]+(v-l[i])*.16;
  const h=Math.max(few?bw:4,Math.min(1,l[i])*H);
  if(few){x.fillStyle=['#ffd9a0','#ffc285','#ff9f72','#f47a5c','#ff9f72','#ffc285'][i];x.beginPath();x.roundRect(i*step+(step-bw)/2,(H-h)/2,bw,h,bw/2);x.fill()}
  else{x.fillStyle='#35e6d8';const b=4,g=2;for(let y=0;y<Math.max(1,Math.round(h/2/(b+g)));y++){x.fillRect(i*step,H/2+1+y*(b+g),bw,b);x.fillRect(i*step,H/2-1-b-y*(b+g),bw,b)}}}}
function frame(){clockT+=.05;$$('canvas.viz').forEach(c=>c.offsetParent&&bars(c,clockT))}
function run(){clearInterval(loop);loop=0;if(S.play&&!still.matches&&!document.hidden)loop=setInterval(frame,50);else for(let i=0;i<(S.play?14:26);i++)frame()}
document.addEventListener('visibilitychange',run);/* a browser that asks for less motion gets a still page and a button that moves it all the same */
const calm=on=>{still.matches=on;document.documentElement.classList.toggle('still',on);$('#move').textContent=on?'Show the movement':'Stop the movement';$('#calm span').textContent=on?'This browser asks for less motion, so the dock, the lock screen and the music bars stand still here.':'The dock, the lock screen and the music bars move now.';run();place()};
$('#calm').hidden=!less.matches;less.addEventListener('change',()=>{$('#calm').hidden=!less.matches;calm(less.matches)});$('#move').onclick=()=>calm(!still.matches);
function tell(k){say=k;open=false;paintFy();clearTimeout(sayT);sayT=setTimeout(()=>{say='';paintFy()},3400)}

/* ---------- all of it ---------- */
function paint(){desk.dataset.layout=S.layout;desk.dataset.scene=S.scene;desk.dataset.fy=S.fy;desk.dataset.glass=S.glass;desk.dataset.fold=S.fold;desk.dataset.wins=S.wins;
 $$('.tabs button').forEach(b=>{const on=b.id==='t-'+S.tab;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;$('#p-'+b.id.slice(2)).hidden=!on});
 $$('[data-set]').forEach(g=>$$('button',g).forEach(b=>b.setAttribute('aria-pressed',S[g.dataset.set]===b.value)));
 $('#tiling').style.display=S.layout==='tile'?'':'none';
 $('#glass').setAttribute('aria-pressed',S.glass==='1');$('#foldb').textContent=S.fold==='1'?'Unfold the icons':'Fold the icons';$('#recb').textContent=S.rec?'Stop the recording':'Start a recording';$('#rec').hidden=!S.rec;
 $('#grow').value=S.grow;$('#grown').textContent=S.grow>1?S.grow.toFixed(1)+' times':'Off';
 $('#pick').innerHTML=Object.entries(W).map(([k,v])=>`<button class="b" value="${k}" aria-pressed="${S.w.includes(k)}">${v[0]}</button>`).join('');
 paintPic();paintWall();paintBar();fillDock();paintWidgets();times();paintFy()}
function times(){const d=new Date(),h=two(d.getHours())+':'+two(d.getMinutes()),day=d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'}),short=d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
 $('.bar .now').innerHTML=`<span class="d">${short}</span>${h}`;$('.task .date').innerHTML=h+'<br>'+short;$('.clock').textContent=h;$('.day').textContent=day}
const set=(k,v)=>{S[k]=v;paint()};
$('.tabs').onclick=e=>{const b=e.target.closest('button');if(b){set('tab',b.id.slice(2));if(S.tab!=='layout'&&S.layout!=='mac'&&S.tab!=='wg'&&S.tab!=='look')set('layout','mac')}};
$('.tabs').onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const b=$$('.tabs button'),i=(b.findIndex(q=>q.id==='t-'+S.tab)+d+b.length)%b.length;b[i].click();b[i].focus()};
$$('[data-set]').forEach(g=>g.onclick=e=>{const b=e.target.closest('button');if(b){if(g.dataset.set==='names'&&!S.play)S.play=true;if(PICS[b.value])S.pic=b.value;open=false;set(g.dataset.set,b.value)}});
let show;$('#grow').oninput=e=>{S.grow=+e.target.value;$('#grown').textContent=S.grow>1?S.grow.toFixed(1)+' times':'Off';px=rest(mine.length/2-.5|0);want=1;go();if(t===1)place();clearTimeout(show);show=setTimeout(()=>{want=0;go()},1500)};
$('#playb').onclick=()=>set('play',!S.play);$('#timer').onclick=()=>set('timer',!S.timer);
$$('[data-say]').forEach(b=>b.onclick=()=>tell(b.dataset.say));
const foldNow=()=>set('fold',S.fold==='1'?'0':'1');for(const i of['#unfold','#unfold2','#foldb'])$(i).onclick=foldNow;
$('#recb').onclick=()=>set('rec',!S.rec);
$('#which').onclick=e=>{const k=e.target.value;if(k){S.folds=S.folds.includes(k)?S.folds.filter(q=>q!==k):[...S.folds,k];S.fold='0';paint()}};
$('#pick').onclick=e=>{const k=e.target.value;if(k){S.w=S.w.includes(k)?S.w.filter(q=>q!==k):[k,...S.w];paint();$(`#pick [value=${k}]`).focus()}};
$('#glass').onclick=()=>set('glass',S.glass==='1'?'0':'1');
desk.addEventListener('click',e=>{const f=e.target.closest('.face');if(e.target.closest('.pp')){S.play=!S.play;paintFy();return}if(f){open=true;return paintFy()}if(open&&!e.target.closest('.player')){open=false;paintFy()}});
const shut=on=>{$('#shoji').classList.toggle('shut',on);$('#unlock').tabIndex=on?0:-1;if(on)setTimeout(()=>$('#unlock').focus({preventScroll:true}),900)};
$('#lock').onclick=()=>shut(true);$('#unlock').onclick=()=>shut(false);
let wide=desk.clientWidth<=680;new ResizeObserver(()=>{const n=desk.clientWidth<=680;paintWall();paintPic(1);if(n!==wide){wide=n;paint()}else{place();fit();paintFy()}}).observe(desk);document.fonts?.ready.then(()=>paintFy());
/* the paper screens stand before the desktop until it comes into sight; then they slide open, once */
if(!still.matches&&'IntersectionObserver'in window&&desk.getBoundingClientRect().top>innerHeight*.7){const s=$('#shoji');s.classList.add('wait');new IntersectionObserver((e,o)=>{if(e.some(q=>q.intersectionRatio>=.3)){o.disconnect();setTimeout(()=>s.classList.remove('wait'),400)}},{threshold:[.3,.6]}).observe(desk)}
setInterval(()=>{times();if(!new Date().getSeconds())paintWidgets()},1000);
paint();
}
