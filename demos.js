/* Встроенные демо-игры */
const SNAKE=`<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><body style="margin:0;background:#0b1a12;display:grid;place-items:center;height:100vh;color:#cfe;font-family:sans-serif;touch-action:none"><div style="text-align:center"><div id=s>Счёт: 0</div><canvas id=c width=320 height=320 style="background:#06100a;border:2px solid #1f6;border-radius:8px;max-width:92vw"></canvas><div style="color:#7a9">Стрелки / свайп</div></div><script>
const c=document.getElementById('c'),x=c.getContext('2d'),N=16,S=20;let sn,d,f,sc,t;
function init(){sn=[{x:8,y:8}];d={x:1,y:0};sc=0;nf();clearInterval(t);t=setInterval(step,120)}
function nf(){f={x:Math.random()*N|0,y:Math.random()*N|0}}
function step(){const h={x:(sn[0].x+d.x+N)%N,y:(sn[0].y+d.y+N)%N};if(sn.some(p=>p.x==h.x&&p.y==h.y)){parent.postMessage({type:'score',value:sc},'*');return init()}sn.unshift(h);if(h.x==f.x&&h.y==f.y){sc++;nf();parent.postMessage({type:'score',value:sc},'*');document.getElementById('s').textContent='Счёт: '+sc}else sn.pop();
x.fillStyle='#06100a';x.fillRect(0,0,320,320);x.fillStyle='#f55';x.fillRect(f.x*S+2,f.y*S+2,S-4,S-4);sn.forEach((p,i)=>{x.fillStyle=i?'#2e8':'#9fb';x.fillRect(p.x*S+1,p.y*S+1,S-2,S-2)})}
function go(a,b){if(d.x!=-a&&d.y!=-b||sn.length<2)d={x:a,y:b}}
onkeydown=e=>({ArrowUp:()=>go(0,-1),ArrowDown:()=>go(0,1),ArrowLeft:()=>go(-1,0),ArrowRight:()=>go(1,0)}[e.key]||(()=>0))();
let sx,sy;ontouchstart=e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY};ontouchend=e=>{const a=e.changedTouches[0].clientX-sx,b=e.changedTouches[0].clientY-sy;Math.abs(a)>Math.abs(b)?go(a>0?1:-1,0):go(0,b>0?1:-1)};
init()<\/script>`;

const FARM=`<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><body style="margin:0;background:linear-gradient(#7ad0ff,#b8f0a0);height:100vh;display:grid;place-items:center;font-family:sans-serif;user-select:none"><div style="text-align:center">
<div style="font-size:22px;font-weight:700">🌾 Урожай: <span id=n>0</span></div><div style="color:#345">за клик: <span id=p>1</span> · авто: <span id=a>0</span>/с</div>
<div id=f style="font-size:120px;cursor:pointer;margin:10px;transition:transform .08s">🌱</div>
<button id=up style="padding:10px 16px;border-radius:10px;border:0;background:#fff;margin:4px">⬆ Лопата (50 🌾)</button>
<button id=au style="padding:10px 16px;border-radius:10px;border:0;background:#fff;margin:4px">🤖 Помощник (200 🌾)</button><br>
<button id=don style="padding:12px 18px;border-radius:12px;border:0;background:#7c5cff;color:#fff;font-weight:700;margin-top:14px">💎 Золотое удобрение ×10 урожая — 49 ₽</button>
<div id=m style="margin-top:8px;color:#234;min-height:20px"></div></div><script>
let n=0,p=1,a=0;const $=i=>document.getElementById(i);function r(){$('n').textContent=n|0;$('p').textContent=p;$('a').textContent=a}
$('f').onclick=()=>{n+=p;$('f').style.transform='scale(1.15)';setTimeout(()=>$('f').style.transform='',80);r()};
$('up').onclick=()=>{if(n>=50){n-=50;p++;r()}};$('au').onclick=()=>{if(n>=200){n-=200;a++;r()}};
setInterval(()=>{n+=a;r()},1000);
$('don').onclick=()=>parent.postMessage({type:'purchase',item:'golden_fert',title:'Золотое удобрение',price:49},'*');
onmessage=e=>{if(e.data&&e.data.type=='purchase_result'){if(e.data.ok){n*=10;$('m').textContent='✨ Удобрение применено!';r()}else $('m').textContent='Покупка отменена'}};r()<\/script>`;

const CATCH=`<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><body style="margin:0;background:#0a0620;overflow:hidden;touch-action:none;color:#fff;font-family:sans-serif"><canvas id=c style="width:100vw;height:100vh;display:block"></canvas><script>
const c=document.getElementById('c'),x=c.getContext('2d');let W,H;function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();onresize=rs;
let px=W/2,it=[],sc=0,lv=3,tk=0;onmousemove=e=>px=e.clientX;ontouchmove=e=>px=e.touches[0].clientX;
function loop(){x.fillStyle='#0a0620';x.fillRect(0,0,W,H);tk++;if(tk%35==0)it.push({x:Math.random()*W,y:-20,b:Math.random()<.25});
x.font='28px serif';it.forEach(o=>{o.y+=3+sc/15;x.fillText(o.b?'💣':'⭐',o.x-14,o.y)});
it=it.filter(o=>{if(o.y>H-50&&Math.abs(o.x-px)<40){o.b?lv--:sc++;if(!o.b)parent.postMessage({type:'score',value:sc},'*');return false}if(o.y>H){if(!o.b)lv--;return false}return true});
x.font='40px serif';x.fillText('🚀',px-20,H-20);x.font='18px sans-serif';x.fillText('Очки '+sc+'   ❤'+lv,14,26);
if(lv<=0){lv=3;sc=0;it=[]}requestAnimationFrame(loop)}loop()<\/script>`;


const G2048=`<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><body style="margin:0;background:#14101f;color:#fff;display:grid;place-items:center;height:100vh;font-family:sans-serif;touch-action:none"><div style="text-align:center"><h3 id=s>Счёт: 0</h3><div id=b style="display:grid;grid-template-columns:repeat(4,70px);gap:8px;background:#241b3a;padding:8px;border-radius:12px"></div><p style="color:#998">Свайпы или стрелки</p></div><script>
let a,sc;const N=4;function add(){const f=a.map((v,i)=>v?-1:i).filter(i=>i>=0);if(f.length)a[f[Math.random()*f.length|0]]=Math.random()<.9?2:4}
function draw(){document.getElementById('b').innerHTML=a.map(v=>'<div style="height:70px;display:grid;place-items:center;border-radius:8px;font-weight:700;font-size:22px;background:'+(v?'hsl('+(270-Math.log2(v)*24)+' 70% 48%)':'#33284f')+'">'+(v||'')+'</div>').join('');document.getElementById('s').textContent='Счёт: '+sc}
function move(d){let ch=0;for(let l=0;l<N;l++){const id=[0,1,2,3].map(k=>d=='L'?l*4+k:d=='R'?l*4+3-k:d=='U'?k*4+l:(3-k)*4+l);let v=id.map(i=>a[i]).filter(x=>x);for(let i=0;i<v.length-1;i++)if(v[i]==v[i+1]){v[i]*=2;sc+=v[i];v.splice(i+1,1)}id.forEach((i,k)=>{if(a[i]!=(v[k]||0))ch=1;a[i]=v[k]||0})}if(ch){add();draw();parent.postMessage({type:'score',value:sc},'*')}}
function init(){a=Array(16).fill(0);sc=0;add();add();draw()}
onkeydown=e=>{const d={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D'}[e.key];d&&move(d)};
let x,y;ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};ontouchend=e=>{const p=e.changedTouches[0].clientX-x,q=e.changedTouches[0].clientY-y;if(Math.abs(p)+Math.abs(q)>30)move(Math.abs(p)>Math.abs(q)?p>0?'R':'L':q>0?'D':'U')};init()<\/script>`;

const MEMORY=`<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><body style="margin:0;background:#101a2b;color:#fff;display:grid;place-items:center;height:100vh;font-family:sans-serif"><div style="text-align:center"><h3 id=s>Ходы: 0</h3><div id=b style="display:grid;grid-template-columns:repeat(4,68px);gap:8px"></div></div><script>
let c,o,m,done;function init(){const e=['🐉','🔮','🧪','🌿','⚡','🍄','🦉','🗝️'];c=e.concat(e).sort(()=>Math.random()-.5);o=[];m=0;done=new Set();draw()}
function draw(){document.getElementById('s').textContent=done.size==16?'Победа! Ходы: '+m:'Ходы: '+m;document.getElementById('b').innerHTML=c.map((v,i)=>{const u=done.has(i)||o.includes(i);return '<button data-i='+i+' style="height:68px;font-size:32px;border:0;border-radius:10px;background:'+(u?'#3b82f6':'#243452')+'">'+(u?v:'')+'</button>'}).join('')}
document.getElementById('b').onclick=e=>{const i=+e.target.dataset.i;if(isNaN(i)||o.length>1||o.includes(i)||done.has(i))return;o.push(i);if(o.length==2){m++;if(c[o[0]]==c[o[1]]){o.forEach(k=>done.add(k));o=[];if(done.size==16){parent.postMessage({type:'score',value:Math.max(10,500-m*10)},'*');setTimeout(init,2500)}}else setTimeout(()=>{o=[];draw()},700)}draw()};init()<\/script>`;
