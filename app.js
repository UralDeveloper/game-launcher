const $=q=>document.querySelector(q);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rub=n=>n.toLocaleString('ru-RU')+' ₽';
const PL={tg:'Telegram',vk:'VK',web:'Браузер'};
const DEMOS={SNAKE,FARM,CATCH};
const st=()=>API.state;
let filter={pl:'',genre:'',min:0,sort:'pop'};

function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2400)}
function modal(html){$('#box').innerHTML=html;$('#modal').classList.add('open')}
const close=()=>$('#modal').classList.remove('open');
const bg=g=>`background:linear-gradient(135deg,${esc(g.c[0])},${esc(g.c[1])})`;
const art=(g,cls='art')=>`<div class="${cls} ${g.full?'full':''}" style="${bg(g)}">${g.img?`<img src="${esc(g.img)}" alt="">`:esc(g.emoji)}</div>`;
const has=g=>st().owned.includes(g.id);
const price=g=>g.soon?'Скоро':has(g)?'✓ В библиотеке':g.price?rub(g.price):'Бесплатно';
/* рейтинг: стартовые демо-оценки плюс отзывы из этого браузера */
const score=g=>{const r=st().reviews[g.id]||[],n=(g.votes||0)+r.length;return{n,v:n?((g.rate||0)*(g.votes||0)+r.reduce((a,x)=>a+x.stars,0))/n:0}};
const rating=g=>{const s=score(g);return s.n?'★ '+s.v.toFixed(1):''};
const dur=s=>s<60?s+' сек':s<3600?Math.floor(s/60)+' мин':(s/3600).toFixed(1)+' ч';
const pic=g=>g.img?`<img src="${esc(g.img)}" alt="" loading="lazy">`:`<span class="em">${esc(g.emoji)}</span>`;
const card=g=>`<a class="tile ${g.full?'full':''}" href="#game/${esc(g.id)}" style="${bg(g)}">${pic(g)}${g.badge?`<span class="badge">${esc(g.badge)}</span>`:''}${rating(g)?`<span class="rate">${rating(g)}</span>`:''}<span class="name"><b>${esc(g.name)}</b><small>${g.platforms.map(p=>PL[p]).join(' · ')} · ${price(g)}</small></span></a>`;
const rows=list=>list.map(g=>`<div class="row">${art(g)}<div class="grow"><a href="#game/${esc(g.id)}" style="color:inherit"><b>${esc(g.name)}</b></a><br><small class="mut">${esc(g.genre)} · сыграно ${dur(st().time[g.id]||0)}</small></div><button class="btn" data-play="${esc(g.id)}">▶</button></div>`).join('');

const ACH=[
 ['👋','Знакомство','Войти в аккаунт',()=>st().user],
 ['🎮','Первый запуск','Запустить любую игру',()=>st().last.length],
 ['📚','Коллекционер','3 игры в библиотеке',()=>st().owned.length>=3],
 ['💳','Спонсор','Пополнить баланс',()=>st().tx.some(t=>t.sum>0)],
 ['✍️','Критик','Оставить отзыв',()=>Object.keys(st().reviews).length],
 ['⏱️','Марафонец','Сыграть 5 минут',()=>Object.values(st().time).reduce((a,b)=>a+b,0)>=300]
];

const VIEWS={
 store(){
  const q=$('#q').value.trim().toLowerCase(),all=API.games();
  const list=all.filter(g=>(!q||(g.name+' '+g.genre+' '+g.platforms.map(p=>PL[p]).join(' ')).toLowerCase().includes(q))&&(!filter.pl||g.platforms.includes(filter.pl))&&(!filter.genre||g.genre===filter.genre)&&score(g).v>=filter.min)
   .sort((a,b)=>filter.sort==='rate'?score(b).v-score(a).v:filter.sort==='name'?a.name.localeCompare(b.name,'ru'):score(b).n-score(a).n);
  const chip=(k,v,t)=>`<button class="chip ${filter[k]===v?'on':''}" data-f="${k}" data-v="${esc(v)}">${esc(t)}</button>`;
  const opt=(k,v,t)=>`<option value="${esc(v)}" ${filter[k]==v?'selected':''}>${esc(t)}</option>`;
  return (q?'':`<div class="hero"><span class="pill light">✺ Arcadia</span><h1>ВСЕ ИГРЫ. ОДИН АККАУНТ.</h1><p>Браузерные, Telegram и VK игры на одной платформе.</p><div class="pills"><span class="pill">Игр: ${all.length}</span><span class="pill">Платформ: 3</span><span class="pill">Общий баланс</span></div></div>`)+
  `<div class="filters">${chip('pl','','Все платформы')}${Object.entries(PL).map(([k,v])=>chip('pl',k,v)).join('')}<span class="sp"></span>
   <select data-sel="genre">${opt('genre','','Все жанры')}${[...new Set(all.map(g=>g.genre))].map(x=>opt('genre',x,x)).join('')}</select>
   <select data-sel="min">${opt('min',0,'Любой рейтинг')}${opt('min',4,'★ от 4.0')}${opt('min',4.5,'★ от 4.5')}</select>
   <select data-sel="sort">${opt('sort','pop','Популярные')}${opt('sort','rate','По рейтингу')}${opt('sort','name','По названию')}</select></div>
   <div class="tiles">${list.map(card).join('')}</div>${list.length?'':'<div class="empty">Ничего не найдено</div>'}`;
 },
 rating(){
  const list=API.games().filter(g=>score(g).n).sort((a,b)=>score(b).v-score(a).v);
  return `<h2>Рейтинг игр</h2>${list.map((g,i)=>`<a class="row rank" href="#game/${esc(g.id)}"><b class="num">${i+1}</b>${art(g)}<div class="grow"><b>${esc(g.name)}</b><br><small class="mut">${g.platforms.map(p=>PL[p]).join(', ')}</small></div><div class="sc"><b>${rating(g)}</b><small class="mut">${score(g).n} оценок</small></div></a>`).join('')}`;
 },
 game(id){
  const g=API.game(id);if(!g)return '<div class="empty">Игра не найдена</div>';
  const rv=st().reviews[id]||[],fav=st().fav.includes(id);
  return `${art(g,'banner')}<h2>${esc(g.name)} <small class="mut">${rating(g)}</small></h2>
  <div class="cols"><div><p>${esc(g.desc)}</p>
   <div class="acts">${g.soon?'<button class="btn sec" disabled>Скоро</button>':has(g)?`<button class="btn ok" data-play="${esc(id)}">▶ Играть</button>`:`<button class="btn" data-buy="${esc(id)}">${g.price?'Купить за '+rub(g.price):'Добавить в библиотеку'}</button>`}<button class="btn sec" data-fav="${esc(id)}">${fav?'♥ В избранном':'♡ В избранное'}</button></div>
   <h2>Отзывы</h2>
   <div class="panel"><label class="field">Оценка<select id="rs">${[5,4,3,2,1].map(n=>`<option value="${n}">${'★'.repeat(n)}</option>`).join('')}</select></label><label class="field">Отзыв<textarea id="rt" rows="2" maxlength="500"></textarea></label><button class="btn" data-review="${esc(id)}">Отправить</button></div>
   ${rv.map(r=>`<div class="panel"><b>${esc(r.name)}</b> <span style="color:var(--warn)">${'★'.repeat(r.stars)}</span> <small class="mut">${r.d}</small><p>${esc(r.text)}</p></div>`).join('')||'<p class="mut">Отзывов пока нет</p>'}</div>
  <div class="panel"><p class="mut">Жанр</p><p>${esc(g.genre)}</p><p class="mut">Где доступна</p><p>${g.platforms.map(p=>PL[p]).join(', ')}</p><p class="mut">Покупки внутри</p><p>${g.iap?'Есть':'Нет'}</p><p class="mut">Сыграно</p><p>${dur(st().time[id]||0)}</p></div></div>`;
 },
 lib(){
  const mine=API.games().filter(has),last=st().last.map(API.game).filter(g=>g&&!g.hidden),fav=API.games().filter(g=>st().fav.includes(g.id));
  return (last.length?`<h2>Продолжить играть</h2><div class="grid">${last.map(card).join('')}</div>`:'')+
  (fav.length?`<h2>Избранное</h2><div class="grid">${fav.map(card).join('')}</div>`:'')+
  `<h2>Моя библиотека</h2>${rows(mine)||'<div class="empty">Пока пусто — загляните в магазин</div>'}`;
 },
 wallet(){
  return `<h2>Кошелёк</h2><div class="row"><div class="grow"><small class="mut">Баланс Arcadia</small><div style="font-size:30px;font-weight:800">${rub(st().bal)}</div></div><button class="btn" data-top>Пополнить</button></div><h2>История операций</h2>${st().tx.map(t=>`<div class="tx"><span>${esc(t.t)}<br><small class="mut">${t.d}</small></span><b class="${t.sum>0?'pos':'neg'}">${t.sum>0?'+':''}${rub(t.sum)}</b></div>`).join('')||'<div class="empty">Операций пока нет</div>'}`;
 },
 profile(){
  const u=st().user,time=Object.values(st().time).reduce((a,b)=>a+b,0),got=ACH.filter(a=>a[3]()).length,xp=got*100+Math.floor(time/60)*5+st().owned.length*20,lv=1+Math.floor(xp/200);
  const top=[['Алиса',1240],['Max',870],['Кирилл',430],[u?u.name+' (вы)':'Вы',xp]].sort((a,b)=>b[1]-a[1]);
  return `<h2>Профиль</h2>${u?`<div class="row"><div class="grow"><b style="font-size:20px">${esc(u.name)}</b><br><small class="mut">вход через ${esc(u.via)} · уровень ${lv}</small><div class="bar"><i style="width:${xp%200/2}%"></i></div></div><button class="btn sec" data-logout>Выйти</button></div>`:
  `<div class="panel"><p>Войдите, чтобы прогресс и покупки были общими для всех игр.</p><div class="acts"><button class="btn" data-login="Telegram">Войти через Telegram</button><button class="btn" data-login="VK">Войти через VK</button><button class="btn sec" data-login="гостевой режим">Гостем</button></div></div>`}
  <div class="stats"><div class="stat"><b>${st().owned.length}</b>игр</div><div class="stat"><b>${dur(time)}</b>в играх</div><div class="stat"><b>${got}/${ACH.length}</b>достижений</div></div>
  <h2>Достижения</h2>${ACH.map(a=>`<div class="row ${a[3]()?'':'off'}"><span style="font-size:28px">${a[0]}</span><div class="grow"><b>${a[1]}</b><br><small class="mut">${a[2]}</small></div></div>`).join('')}
  <h2>Рейтинг игроков</h2>${top.map((p,i)=>`<div class="tx"><span>${i+1}. ${esc(p[0])}</span><b>${p[1]} XP</b></div>`).join('')}
  <p class="acts"><button class="btn sec" data-reset>Сбросить демо-данные</button></p>`;
 },
 admin(){
  const games=API.games(true),paid=st().tx.filter(t=>t.sum<0).reduce((a,t)=>a-t.sum,0);
  return `<h2>Админка</h2><p class="mut">В демо открыта всем и меняет данные только в вашем браузере.</p>
  <div class="stats"><div class="stat"><b>${games.length}</b>игр</div><div class="stat"><b>${rub(paid)}</b>продажи</div><div class="stat"><b>${dur(Object.values(st().time).reduce((a,b)=>a+b,0))}</b>время в играх</div></div>
  <div class="acts"><button class="btn" data-edit="">+ Добавить игру</button></div>
  ${games.map(g=>`<div class="row ${g.hidden?'off':''}">${art(g)}<div class="grow"><b>${esc(g.name)}</b><br><small class="mut">${price({...g,id:'-'})}${g.hidden?' · скрыта':''}</small></div><button class="btn sec" data-edit="${esc(g.id)}">✎</button><button class="btn sec" data-hide="${esc(g.id)}">${g.hidden?'Показать':'Скрыть'}</button></div>`).join('')}`;
 }
};

function menu(){
 $('#menu').innerHTML=API.games().map(g=>`<a href="#game/${esc(g.id)}">${art(g)}<span>${esc(g.name)}</span></a>`).join('');
}
function render(){
 const [p,id]=(location.hash.slice(1)||'store').split('/'),page=VIEWS[p]?p:'store';
 $('#bal').textContent=rub(st().bal);
 $('#view').innerHTML=VIEWS[page](id);
 menu();
 document.querySelectorAll('.nav').forEach(a=>a.classList.toggle('on',a.hash==='#'+(page==='game'?'store':page)));
}

/* Пополнение */
function openTop(need){
 const sums=[100,300,500,1000,2000];
 modal(`<h3>Пополнение баланса</h3><label class="field">Сумма<select id="ts">${sums.map(s=>`<option value="${s}" ${s>=(need||500)&&s-(need||500)<500?'selected':''}>${rub(s)}</option>`).join('')}</select></label><label class="field">Способ<select id="tm"><option>Карта</option><option>СБП</option><option>Telegram Stars</option><option>Голоса VK</option></select></label><div class="acts"><button class="btn sec" data-close>Отмена</button><button class="btn ok" data-pay>Оплатить</button></div><small class="mut">Демо: деньги не списываются.</small>`);
}

/* Редактор игры */
function edit(id){
 const g=API.game(id)||{name:'',genre:'',desc:'',url:'',emoji:'🎲',price:0,platforms:['web']};
 const f=(k,t,v)=>`<label class="field">${t}<input id="e_${k}" value="${esc(v)}"></label>`;
 modal(`<h3>${id?'Редактирование':'Новая игра'}</h3>${f('name','Название',g.name)}${f('genre','Жанр',g.genre)}${f('emoji','Значок',g.emoji)}${f('price','Цена, ₽',g.price)}${f('img','Обложка (ссылка https://…)',g.img||'')}${g.demo?'':f('url','Ссылка на игру (https://…)',g.url||'')}<label class="field">Описание<textarea id="e_desc" rows="3">${esc(g.desc)}</textarea></label><p>${Object.entries(PL).map(([k,v])=>`<label style="margin-right:12px"><input type="checkbox" name="pl" value="${k}" ${g.platforms.includes(k)?'checked':''}> ${v}</label>`).join('')}</p><div class="acts"><button class="btn sec" data-close>Отмена</button><button class="btn ok" data-save="${esc(id)}">Сохранить</button></div>`);
}
function saveGame(id){
 const old=API.game(id),val=k=>($('#e_'+k)?.value||'').trim(),url=val('url');
 if(!val('name'))return toast('Укажите название');
 if(url&&!/^https:\/\//.test(url))return toast('Ссылка должна начинаться с https://');
 const img=val('img');
 if(img&&img!==old?.img&&!/^https:\/\//.test(img))return toast('Обложка должна быть по https://');
 const g={c:['#4b5bd4','#151a45'],...old,id:id||'g'+Date.now(),name:val('name'),genre:val('genre')||'Другое',emoji:val('emoji')||'🎲',price:Math.max(0,Math.round(+val('price'))||0),desc:val('desc'),img,full:img===old?.img?old?.full:true,platforms:[...document.querySelectorAll('[name=pl]:checked')].map(x=>x.value)};
 if(!g.demo){g.url=url;g.soon=!url}
 API.putGame(g);close();render();toast('Сохранено');
}

/* Запуск игры */
let cur=null,since=0;
function play(id){
 const g=API.game(id);if(!g||!has(g))return;
 const f=$('#frame');cur=g;since=Date.now();
 /* своему домену allow-same-origin не даём, иначе игра получит доступ к данным платформы */
 const own=!g.url||new URL(g.url,location.href).origin===location.origin;
 f.setAttribute('sandbox','allow-scripts'+(own?'':' allow-same-origin allow-popups allow-forms'));
 if(g.demo){f.removeAttribute('src');f.srcdoc=DEMOS[g.demo]}else{f.removeAttribute('srcdoc');f.src=g.url}
 $('#ext').style.display=g.url?'':'none';$('#ext').href=g.url||'#';
 $('#pname').textContent=g.name;$('#player').classList.add('open');
}
function stop(){
 if(!cur)return;API.played(cur.id,Math.round((Date.now()-since)/1000));cur=null;
 const f=$('#frame');f.removeAttribute('srcdoc');f.src='about:blank';$('#player').classList.remove('open');render();
}

/* Покупка из игры: postMessage({type:'purchase',item,title,price}) */
let order=null;
addEventListener('message',e=>{
 const d=e.data;if(!cur||e.source!==$('#frame').contentWindow||!d||d.type!=='purchase')return;
 order={item:d.item,title:String(d.title).slice(0,60),price:Math.max(0,Math.round(+d.price)||0)};
 modal(`<h3>Подтвердите покупку</h3><p><b>${esc(order.title)}</b></p><p>К оплате: ${rub(order.price)}. Баланс: ${rub(st().bal)}</p><div class="acts"><button class="btn sec" data-order="0">Отмена</button><button class="btn ok" data-order="1">Оплатить</button></div>`);
 $('#modal').style.zIndex=60;
});
function finish(yes){
 if(!order||!cur)return close();
 const ok=yes&&API.money(-order.price,cur.name+': '+order.title);
 $('#frame').contentWindow.postMessage({type:'purchase_result',item:order.item,ok},'*');
 close();if(yes&&!ok)toast('Недостаточно средств');else if(ok)toast('Оплачено');order=null;render();
}

document.addEventListener('change',e=>{const k=e.target.dataset.sel;if(k){filter[k]=k==='min'?+e.target.value:e.target.value;render()}});
document.addEventListener('click',e=>{
 if(e.target.closest('#ddb'))return $('#menu').classList.toggle('open');
 $('#menu').classList.remove('open');
 if(e.target.id==='modal'){order?finish(false):close();return}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.id==='top'||'top'in d)openTop();
 else if(b.id==='exit')stop();
 else if('close'in d)close();
 else if('pay'in d){const s=+$('#ts').value;API.money(s,'Пополнение · '+$('#tm').value);close();render();toast('Баланс пополнен на '+rub(s))}
 else if('f'in d){filter[d.f]=d.v;render()}
 else if('play'in d)play(d.play);
 else if('buy'in d){const g=API.game(d.buy);if(g.price&&!API.money(-g.price,'Покупка: '+g.name)){toast('Недостаточно средств');return openTop(g.price-st().bal)}API.own(g.id);render();toast('Игра в библиотеке')}
 else if('fav'in d){API.fav(d.fav);render()}
 else if('review'in d){const t=$('#rt').value.trim();if(!t)return toast('Напишите пару слов');API.review(d.review,+$('#rs').value,t);render()}
 else if('login'in d){const tg=window.Telegram?.WebApp?.initDataUnsafe?.user;API.login(d.login==='Telegram'&&tg?tg.first_name:'Игрок',d.login);render()}
 else if('logout'in d){API.logout();render()}
 else if('reset'in d){if(confirm('Сбросить баланс, библиотеку и игры?')){API.reset();render()}}
 else if('edit'in d)edit(d.edit);
 else if('save'in d)saveGame(d.save);
 else if('hide'in d){const g=API.game(d.hide);API.putGame({...g,hidden:!g.hidden});render()}
 else if('order'in d)finish(d.order==='1');
});
$('#q').oninput=()=>{if(location.hash&&location.hash!=='#store')location.hash='store';else render()};
addEventListener('hashchange',()=>{close();stop();render();scrollTo(0,0)});
addEventListener('DOMContentLoaded',()=>{const t=window.Telegram?.WebApp;t?.ready();t?.expand()});
render();
