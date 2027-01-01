const $=q=>document.querySelector(q);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rub=n=>n.toLocaleString('ru-RU')+' ₽';
const DEMOS={SNAKE,FARM,CATCH,G2048,MEMORY};
const st=()=>API.state;
const filter={pl:'',genre:'',sort:'pop'};
const NAV=[['home','🏠','Главная'],['catalog','🕹️','Игры'],['events','🏆','Турниры'],['quests','🎯','Задания'],['lib','📚','Моё'],['friends','👥','Друзья'],['shop','🛍️','Награды'],['rating','📈','Рейтинг'],['admin','🛠️','Кабинет']];
let slide=0,tab='about';

function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)}
function modal(h){$('#box').innerHTML=h;$('#modal').classList.add('open')}
const close=()=>$('#modal').classList.remove('open');
const has=g=>st().owned.includes(g.id)||(!g.price&&!g.soon);
const price=g=>g.soon?'Скоро':has(g)?(g.price?'Куплено':'Бесплатно'):(g.old?`<s>${rub(g.old)}</s> `:'')+rub(g.price);
const score=g=>{const r=st().reviews[g.id]||[],n=(g.votes||0)+r.length;return{n,v:n?((g.rate||0)*(g.votes||0)+r.reduce((a,x)=>a+x.stars,0))/n:0}};
const stars=g=>score(g).n?'★ '+score(g).v.toFixed(1):'—';
const dur=s=>s<60?s+' с':s<3600?Math.floor(s/60)+' мин':(s/3600).toFixed(1)+' ч';
const left=t=>{const s=Math.max(0,Math.floor((t-Date.now())/1000));return `${Math.floor(s/86400)}д ${String(Math.floor(s/3600)%24).padStart(2,'0')}:${String(Math.floor(s/60)%60).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`};
const equip=(type,def)=>GOODS.find(g=>g.id===st().equip[type])?.v||def;
const avatar=(cls='')=>`<span class="ava ${cls}" style="--fr:${equip('frame','#ffffff30')}">${equip('avatar',esc((st().user?.name||'Г')[0]))}</span>`;
const bg=g=>`background:linear-gradient(140deg,${esc(g.c[0])},${esc(g.c[1])})`;
const pic=g=>`<span class="pic ${g.full?'full':''}" style="${bg(g)}">${g.img?`<img src="${esc(g.img)}" alt="" loading="lazy">`:`<em>${esc(g.emoji)}</em>`}</span>`;
const bar=(v,max)=>`<div class="bar"><i style="width:${Math.min(100,v/max*100)}%"></i></div>`;
const head=(t,link,l='Все')=>`<div class="head"><h2>${t}</h2>${link?`<a href="#${link}">${l} →</a>`:''}</div>`;
const card=g=>`<a class="card" href="#game/${esc(g.id)}">${pic(g)}${g.badge?`<span class="badge">${esc(g.badge)}</span>`:''}<span class="info"><b>${esc(g.name)}</b><small>${esc(g.genre)} · ${g.platforms.map(p=>PL[p]).join(', ')}</small><span class="meta"><span class="gold">${stars(g)}</span>${g.online?`<span class="live">${g.online}</span>`:''}<span>${price(g)}</span></span></span></a>`;
const row=(g,right)=>`<div class="row">${pic(g)}<a class="grow" href="#game/${esc(g.id)}"><b>${esc(g.name)}</b><small>${right}</small></a>${g.soon?'':`<button class="btn" data-a="play" data-id="${esc(g.id)}">▶</button>`}</div>`;
const empty=t=>`<div class="empty">${t}</div>`;

const ACH=[
 ['🎮','Первый запуск','Обычное',()=>st().last.length],['📚','Коллекционер: 5 игр','Редкое',()=>st().last.length>=5],
 ['🏅','Рекордсмен: очки в 3 играх','Редкое',()=>Object.keys(st().best).length>=3],['🔥','Серия входов: 7 дней','Эпическое',()=>st().streak>=7],
 ['✍️','Критик: первый отзыв','Обычное',()=>Object.keys(st().reviews).length],['⚔️','Участник турнира','Обычное',()=>st().joined.length],
 ['💎','Меценат: пополнить баланс','Редкое',()=>st().tx.some(t=>t.sum>0)],['👑','Уровень 10','Легендарное',()=>API.level()>=10]
];
const table=t=>{const g=API.game(t.game),me=st().joined.includes(t.id)?st().best[t.game]||0:null,r=t.base.map((v,i)=>[BOTS[i],v]);if(me!==null)r.push(['Вы',me]);return r.sort((a,b)=>b[1]-a[1])};
const tourCard=t=>{const g=API.game(t.game);if(!g||g.hidden)return '';const place=table(t).findIndex(x=>x[0]==='Вы')+1;return `<div class="tour" style="${bg(g)}">${g.img?`<img src="${esc(g.img)}" alt="">`:''}<span class="timer" data-end="${API.ends(t)}">${left(API.ends(t))}</span><h3>${t.name}</h3><p>${esc(g.name)}</p><b class="prize">🪙 ${t.prize}</b><button class="btn light" data-a="tour" data-id="${t.id}">${place?`Играть · вы ${place}-й`:'Участвовать'}</button></div>`};
const questRow=q=>{const v=Math.min(q.need,q.val(st().day)),done=st().day.claimed.includes(q.id);return `<div class="row quest"><span class="qi">${q.ico}</span><div class="grow"><b>${q.name}</b>${bar(v,q.need)}<small>+${q.xp} XP · +${q.coins} 🪙</small></div>${done?'<span class="done">✓</span>':`<button class="btn" data-a="claim" data-id="${q.id}" ${v<q.need?'disabled':''}>Забрать</button>`}</div>`};
const bonusBox=()=>{const ready=API.bonusReady(),s=st().streak;return `<div class="panel"><div class="head"><h3>🔥 Серия: ${s} дн.</h3><button class="btn ${ready?'pulse':''}" data-a="bonus" ${ready?'':'disabled'}>${ready?'Забрать бонус':'До завтра'}</button></div><div class="week">${[1,2,3,4,5,6,7].map(d=>`<span class="${d<=s?'on':''}"><small>День ${d}</small>🪙<b>${d*20}</b></span>`).join('')}</div></div>`};
const feed=()=>`<div class="panel"><h3>Сейчас на платформе</h3>${[['Алиса','получила легендарный посох в','lunaris'],['Max','открыл пшеничное поле в','gfarm'],['Вика','поставила рекорд в','snake'],['Тимур','вступил в турнир по','g2048']].map(([n,t,id])=>`<a class="feed" href="#game/${id}"><span class="ava sm">${n[0]}</span><span><b>${n}</b> ${t} <u>${esc(API.game(id)?.name)}</u></span></a>`).join('')}</div>`;

const VIEWS={
 home(){
  const all=API.games().filter(g=>!g.soon),top=all.slice(0,3),h=top[slide%top.length],last=st().last.map(API.game).filter(g=>g&&!g.hidden);
  return `<section class="hero" style="${bg(h)}"><div class="art" style="background-image:url('${esc(h.img||'')}')"></div><div class="txt"><span class="tag">${esc(h.badge||h.genre)}</span><h1>${esc(h.name)}</h1><p>${esc(h.desc)}</p><p class="meta"><span class="gold">${stars(h)}</span><span class="live">${h.online||0} играют</span></p><div><button class="btn light" data-a="play" data-id="${h.id}">▶ Играть</button> <a class="btn ghost" href="#game/${h.id}">Об игре</a></div></div><div class="thumbs">${top.map((g,i)=>`<button data-a="slide" data-id="${i}" class="${g===h?'on':''}">${pic(g)}</button>`).join('')}</div></section>
  ${last.length?head('Продолжить','lib')+`<div class="strip">${last.map(card).join('')}</div>`:''}
  <div class="cols"><div>${head('🏆 Турниры недели','events')}<div class="tours">${TOURNAMENTS.map(tourCard).join('')}</div>
  ${head('Популярное сейчас','catalog')}<div class="grid">${all.slice().sort((a,b)=>b.online-a.online).slice(0,6).map(card).join('')}</div>
  ${head('Подборка: на пять минут','catalog')}<div class="strip">${all.filter(g=>['Аркада','Головоломка'].includes(g.genre)).map(card).join('')}</div></div>
  <div>${bonusBox()}<div class="panel"><div class="head"><h3>Задания дня</h3><a href="#quests">Все →</a></div>${QUESTS.slice(0,2).map(questRow).join('')}</div>${feed()}</div></div>`;
 },
 catalog(){
  const q=$('#q').value.trim().toLowerCase(),all=API.games();
  const list=all.filter(g=>(!q||[g.name,g.genre,...g.platforms.map(p=>PL[p]),...(g.tags||[])].join(' ').toLowerCase().includes(q))&&(!filter.pl||g.platforms.includes(filter.pl))&&(!filter.genre||g.genre===filter.genre))
   .sort((a,b)=>filter.sort==='rate'?score(b).v-score(a).v:filter.sort==='name'?a.name.localeCompare(b.name,'ru'):(b.online||0)-(a.online||0));
  const chip=(k,v,t)=>`<button class="chip ${filter[k]===v?'on':''}" data-a="filter" data-k="${k}" data-id="${esc(v)}">${esc(t)}</button>`;
  return head(q?'Поиск':'Все игры')+`<div class="chips">${chip('pl','','Все платформы')}${Object.entries(PL).map(([k,v])=>chip('pl',k,v)).join('')}</div><div class="chips">${chip('genre','','Все жанры')}${[...new Set(all.map(g=>g.genre))].map(x=>chip('genre',x,x)).join('')}</div><div class="chips">${chip('sort','pop','🔥 Популярные')}${chip('sort','rate','★ По рейтингу')}${chip('sort','name','А–Я')}</div><div class="grid">${list.map(card).join('')}</div>${list.length?'':empty('Ничего не найдено')}`;
 },
 game(id){
  const g=API.game(id);if(!g)return empty('Игра не найдена');
  const rv=st().reviews[id]||[],t=TOURNAMENTS.find(x=>x.game===id),tabs={about:'Об игре',top:'Рекорды',reviews:'Отзывы',news:'Новости'};
  const recs=[['DragonSlayer',900],['Алиса',640],['Max',310],['Вы',st().best[id]||0]].sort((a,b)=>b[1]-a[1]);
  const body={
   about:()=>`<p>${esc(g.desc)}</p><div class="chips">${(g.tags||[]).map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div>${g.shots?`<div class="strip shots">${g.shots.map(s=>`<img src="${esc(s)}" alt="" data-a="shot" data-id="${esc(s)}">`).join('')}</div>`:''}`,
   top:()=>g.unit?recs.map((r,i)=>`<div class="line ${r[0]==='Вы'?'me':''}"><span>${['🥇','🥈','🥉'][i]||i+1} ${r[0]}</span><b>${r[1]} ${g.unit}</b></div>`).join(''):empty('Эта игра пока не передаёт очки на платформу'),
   reviews:()=>`<div class="panel"><select id="rs">${[5,4,3,2,1].map(n=>`<option value="${n}">${'★'.repeat(n)}</option>`).join('')}</select><textarea id="rt" rows="2" maxlength="500" placeholder="Что понравилось?"></textarea><button class="btn" data-a="review" data-id="${esc(id)}">Отправить (+15 XP)</button></div>${rv.map(r=>`<div class="panel"><b>${esc(r.name)}</b> <span class="gold">${'★'.repeat(r.stars)}</span> <small>${r.d}</small><p>${esc(r.text)}</p></div>`).join('')||empty('Станьте первым, кто оставит отзыв')}`,
   news:()=>(g.news||[]).map(n=>`<div class="panel"><b>${esc(n[0])}</b><p>${esc(n[1])}</p></div>`).join('')||empty('Новостей пока нет')
  };
  return `<section class="hero game" style="${bg(g)}"><div class="art" style="background-image:url('${esc(g.img||'')}')"></div><div class="txt"><span class="tag">${esc(g.genre)}</span><h1>${esc(g.name)}</h1><p class="meta"><span class="gold">${stars(g)}</span><span>${score(g).n} оценок</span><span class="live">${g.online||0} играют</span></p><div>${g.soon?'<button class="btn light" disabled>Скоро</button>':has(g)?`<button class="btn light" data-a="play" data-id="${esc(id)}">▶ Играть</button>`:`<button class="btn light" data-a="buy" data-id="${esc(id)}">Купить за ${rub(g.price)}</button>`} <button class="btn ghost" data-a="fav" data-id="${esc(id)}">${st().fav.includes(id)?'♥':'♡'}</button> <button class="btn ghost" data-a="share" data-id="${esc(id)}">↗ Поделиться</button></div></div></section>
  <div class="tabs">${Object.entries(tabs).map(([k,v])=>`<button class="${tab===k?'on':''}" data-a="tab" data-id="${k}">${v}</button>`).join('')}</div>
  <div class="cols"><div>${body[tab]()}</div><div><div class="panel"><div class="line"><span>Платформы</span><b>${g.platforms.map(p=>PL[p]).join(', ')}</b></div><div class="line"><span>Сыграно</span><b>${dur(st().time[id]||0)}</b></div><div class="line"><span>Рекорд</span><b>${st().best[id]||'—'}</b></div><div class="line"><span>Покупки</span><b>${g.iap?'Есть':'Нет'}</b></div></div>${t?tourCard(t):''}</div></div>
  ${head('Похожее','catalog')}<div class="strip">${API.games().filter(x=>x.id!==id).sort((a,b)=>(b.genre===g.genre)-(a.genre===g.genre)).slice(0,5).map(card).join('')}</div>`;
 },
 events(){return head('Турниры')+`<p class="mut">Лучший счёт за время турнира попадает в таблицу. Приз — монеты платформы.</p><div class="tours wide">${TOURNAMENTS.map(t=>`<div>${tourCard(t)}<div class="panel">${table(t).map((r,i)=>`<div class="line ${r[0]==='Вы'?'me':''}"><span>${['🥇','🥈','🥉'][i]||i+1} ${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div></div>`).join('')}</div>`},
 quests(){
  const l=API.level();
  return head('Задания дня')+bonusBox()+QUESTS.map(questRow).join('')+head('❄️ Зимний сезон')+`<div class="season"><img src="img/pass.webp" alt=""><div><b>Уровень ${l}</b>${bar(st().xp%200,200)}<small>${st().xp%200}/200 XP до следующего</small></div></div><div class="strip pass">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<div class="${l>=n?'open':''}"><small>Ур. ${n}</small><span>${n%5===0?'👑':'🎁'}</span><b>🪙 ${n*50}</b>${st().pass.includes(n)?'<em>✓</em>':`<button class="btn" data-a="pass" data-id="${n}" ${l<n?'disabled':''}>Взять</button>`}</div>`).join('')}</div>`;
 },
 lib(){
  const all=API.games(),last=st().last.map(API.game).filter(g=>g&&!g.hidden),fav=all.filter(g=>st().fav.includes(g.id)),own=all.filter(g=>st().owned.includes(g.id));
  const info=g=>`сыграно ${dur(st().time[g.id]||0)}${st().best[g.id]?' · рекорд '+st().best[g.id]:''}`;
  return head('Недавние')+(last.map(g=>row(g,info(g))).join('')||empty('Запустите любую игру — она появится здесь'))+head('Избранное')+(fav.length?`<div class="grid">${fav.map(card).join('')}</div>`:empty('Нажмите ♡ на странице игры'))+head('Купленные')+(own.map(g=>row(g,info(g))).join('')||empty('Покупок пока нет'));
 },
 friends(){
  const ids=['lunaris','gfarm','snake','g2048'];
  return head('Друзья')+`<div class="panel invite"><input id="fn" placeholder="Ник друга" maxlength="20"><button class="btn" data-a="addfriend">Добавить</button><button class="btn ghost" data-a="share" data-id="">Пригласить по ссылке</button></div>`+st().friends.map((n,i)=>{const g=API.game(ids[i%4]),on=i%3!==2;return `<div class="row"><span class="ava">${esc(n[0])}</span><div class="grow"><b>${esc(n)}</b><small class="${on?'live':''}">${on?'играет в '+esc(g.name):'не в сети'}</small></div><button class="btn ghost" data-a="challenge" data-id="${i}">⚔️ Вызов</button></div>`}).join('')+feed();
 },
 shop(){
  const types={avatar:'Аватары',frame:'Рамки профиля',theme:'Темы оформления'};
  return head('Магазин наград')+`<p class="mut">Монеты 🪙 даются за задания, серию входов и сезон. За рубли их не купить.</p>`+Object.entries(types).map(([t,n])=>`<h3>${n}</h3><div class="goods">${GOODS.filter(g=>g.type===t).map(g=>{const own=st().goods.includes(g.id),on=st().equip[t]===g.id;return `<div class="good">${t==='avatar'?`<span class="big">${g.v}</span>`:t==='frame'?`<span class="ava lg" style="--fr:${g.v}">A</span>`:`<span class="swatch" style="background:${g.v}"></span>`}<b>${g.name}</b><button class="btn ${on?'ghost':''}" data-a="good" data-id="${g.id}">${on?'Надето ✓':own?'Надеть':'🪙 '+g.cost}</button></div>`}).join('')}</div>`).join('')+`<div class="panel invite"><input id="pc" placeholder="Промокод (попробуйте START500)"><button class="btn" data-a="promo">Применить</button></div>`;
 },
 rating(){
  const list=API.games().filter(g=>score(g).n).sort((a,b)=>score(b).v-score(a).v);
  const players=[['DragonSlayer',3120],['Алиса',2240],['Max',1870],['Вика',930],['Вы',st().xp]].sort((a,b)=>b[1]-a[1]);
  return `<div class="cols"><div>${head('Рейтинг игр')}${list.map((g,i)=>`<a class="row" href="#game/${esc(g.id)}"><b class="num">${i+1}</b>${pic(g)}<span class="grow"><b>${esc(g.name)}</b><small>${score(g).n} оценок</small></span><b class="gold">${stars(g)}</b></a>`).join('')}</div><div>${head('Лучшие игроки')}<div class="panel">${players.map((p,i)=>`<div class="line ${p[0]==='Вы'?'me':''}"><span>${['🥇','🥈','🥉'][i]||i+1} ${p[0]}</span><b>${p[1]} XP</b></div>`).join('')}</div></div></div>`;
 },
 profile(){
  const u=st().user,time=Object.values(st().time).reduce((a,b)=>a+b,0),got=ACH.filter(a=>a[3]()).length;
  return `<div class="profile">${avatar('xl')}<div class="grow"><h2>${esc(u?.name||'Гость')}</h2><small>${u?'вход через '+esc(u.via):'прогресс хранится только на этом устройстве'} · уровень ${API.level()}</small>${bar(st().xp%200,200)}</div></div>
  <div class="chips">${u?'<button class="chip" data-a="logout">Выйти</button>':['Telegram','VK'].map(v=>`<button class="btn" data-a="login" data-id="${v}">Войти через ${v}</button>`).join('')}<a class="chip" href="#wallet">💳 Кошелёк</a><a class="chip" href="#shop">🛍️ Награды</a><a class="chip" href="#friends">👥 Друзья</a><a class="chip" href="#rating">📈 Рейтинг</a><a class="chip" href="#admin">🛠️ Кабинет разработчика</a></div>
  <div class="stats"><div><b>${st().xp}</b>опыта</div><div><b>${dur(time)}</b>в играх</div><div><b>${st().streak}</b>дней подряд</div><div><b>${got}/${ACH.length}</b>достижений</div></div>
  ${head('Достижения')}<div class="goods">${ACH.map(a=>`<div class="good ${a[3]()?'':'off'} r-${a[2][0]}"><span class="big">${a[0]}</span><b>${a[1]}</b><small>${a[2]}</small></div>`).join('')}</div><div class="chips"><button class="chip" data-a="reset">Сбросить демо-данные</button></div>`;
 },
 wallet(){return head('Кошелёк')+`<div class="balance"><small>Баланс Arcadia</small><b>${rub(st().bal)}</b><button class="btn light" data-a="top">Пополнить</button></div>${head('История')}${st().tx.map(t=>`<div class="line"><span>${esc(t.t)}<br><small>${t.d}</small></span><b class="${t.sum>0?'pos':'neg'}">${t.sum>0?'+':''}${rub(t.sum)}</b></div>`).join('')||empty('Операций пока нет')}`},
 notes(){const h=head('Уведомления')+st().notes.map(n=>`<div class="panel ${n.new?'new':''}">${esc(n.t)}<br><small>${n.d}</small></div>`).join('');API.read();return h},
 admin(){
  const games=API.games(true),paid=st().tx.filter(t=>t.sum<0).reduce((a,t)=>a-t.sum,0),days=[120,180,150,240,310,280,420];
  return head('Кабинет разработчика')+`<p class="mut">В демо открыт всем. График посещений — пример.</p><div class="stats"><div><b>${games.length}</b>игр</div><div><b>${games.reduce((a,g)=>a+(g.online||0),0)}</b>онлайн (демо)</div><div><b>${rub(paid)}</b>ваши покупки</div></div><div class="panel"><b>Игроки за неделю</b><div class="chart">${days.map((v,i)=>`<span style="height:${v/4.2}%"><small>${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'][i]}</small></span>`).join('')}</div></div><div class="chips"><button class="btn" data-a="edit" data-id="">+ Добавить игру</button></div>${games.map(g=>`<div class="row ${g.hidden?'off':''}">${pic(g)}<div class="grow"><b>${esc(g.name)}</b><small>${esc(g.genre)}${g.hidden?' · скрыта':''}</small></div><button class="btn ghost" data-a="edit" data-id="${esc(g.id)}">✎</button><button class="btn ghost" data-a="hide" data-id="${esc(g.id)}">${g.hidden?'Показать':'Скрыть'}</button></div>`).join('')}`;
 }
};

const route=()=>{const [p,id]=(location.hash.slice(1)||'home').split('/');return[VIEWS[p]?p:'home',id]};
function render(){
 const [p,id]=route(),html=VIEWS[p](id);
 document.body.style.setProperty('--ac',equip('theme','#8b3dff'));
 $('#view').innerHTML=html;
 $('#coins').textContent=st().coins;$('#bal').textContent=rub(st().bal);$('#me').innerHTML=avatar();
 $('#dot').className=st().notes.some(n=>n.new)?'on':'';
 const link=([k,i,t])=>`<a href="#${k}" class="${k===p?'on':''}"><span>${i}</span>${t}</a>`;
 $('#side').innerHTML=`<a class="brand" href="#home"><b>A</b> ARCADIA</a>${NAV.map(link).join('')}<div class="lvl">${avatar()}<div><small>Уровень ${API.level()}</small>${bar(st().xp%200,200)}</div></div>`;
 $('#tabs').innerHTML=[...NAV.slice(0,5)].map(link).join('');
}

function openTop(need){modal(`<h3>Пополнение баланса</h3><select id="ts">${[100,300,500,1000,2000].map(s=>`<option value="${s}" ${s>=(need||500)&&s-(need||500)<500?'selected':''}>${rub(s)}</option>`).join('')}</select><select id="tm"><option>Карта</option><option>СБП</option><option>Telegram Stars</option><option>Голоса VK</option></select><div class="acts"><button class="btn ghost" data-a="close">Отмена</button><button class="btn" data-a="pay">Оплатить</button></div><small>Демо: деньги не списываются.</small>`)}
function edit(id){
 const g=API.game(id)||{name:'',genre:'',desc:'',url:'',img:'',emoji:'🎲',price:0,platforms:['web']};
 const f=(k,t,v)=>`<label>${t}<input id="e_${k}" value="${esc(v)}"></label>`;
 modal(`<h3>${id?'Редактирование':'Новая игра'}</h3>${f('name','Название',g.name)}${f('genre','Жанр',g.genre)}${f('emoji','Значок',g.emoji)}${f('price','Цена, ₽',g.price)}${g.demo?'':f('url','Ссылка на игру (https://…)',g.url||'')}${f('img','Обложка (https://…)',g.img||'')}<label>Описание<textarea id="e_desc" rows="3">${esc(g.desc)}</textarea></label><p>${Object.entries(PL).map(([k,v])=>`<label class="check"><input type="checkbox" name="pl" value="${k}" ${g.platforms.includes(k)?'checked':''}> ${v}</label>`).join('')}</p><div class="acts"><button class="btn ghost" data-a="close">Отмена</button><button class="btn" data-a="save" data-id="${esc(id)}">Сохранить</button></div>`);
}
function saveGame(id){
 const old=API.game(id),val=k=>($('#e_'+k)?.value||'').trim(),url=val('url'),img=val('img');
 if(!val('name'))return toast('Укажите название');
 if(url&&!/^https:\/\//.test(url))return toast('Ссылка должна начинаться с https://');
 if(img&&img!==old?.img&&!/^https:\/\//.test(img))return toast('Обложка должна быть по https://');
 const g={c:['#4b5bd4','#151a45'],online:0,...old,id:id||'g'+Date.now(),name:val('name'),genre:val('genre')||'Другое',emoji:val('emoji')||'🎲',price:Math.max(0,Math.round(+val('price'))||0),desc:val('desc'),img,full:img===old?.img?old?.full:true,platforms:[...document.querySelectorAll('[name=pl]:checked')].map(x=>x.value)};
 if(!g.demo){g.url=url;g.soon=!url}
 API.putGame(g);close();render();toast('Сохранено');
}

/* Плеер и протокол обмена с играми: {type:'score',value}, {type:'purchase',item,title,price} */
let cur=null,since=0,order=null;
function play(id){
 const g=API.game(id);if(!g||g.soon)return;if(!has(g)){location.hash='game/'+id;return}
 const f=$('#frame');cur=g;since=Date.now();API.start(id);
 /* своему домену allow-same-origin не даём, иначе игра получит доступ к данным платформы */
 const own=!g.url||new URL(g.url,location.href).origin===location.origin;
 f.setAttribute('sandbox','allow-scripts'+(own?'':' allow-same-origin allow-popups allow-forms'));
 if(g.demo){f.removeAttribute('src');f.srcdoc=DEMOS[g.demo]}else{f.removeAttribute('srcdoc');f.src=g.url}
 $('#pname').textContent=g.name;$('#pscore').textContent=st().best[id]?'Рекорд: '+st().best[id]:'';$('#player').classList.add('open');
}
function stop(){
 if(!cur)return;API.played(cur.id,Math.round((Date.now()-since)/1000));cur=null;order=null;
 const f=$('#frame');f.removeAttribute('srcdoc');f.src='about:blank';$('#player').classList.remove('open');render();
}
addEventListener('message',e=>{
 const d=e.data;if(!cur||e.source!==$('#frame').contentWindow||!d)return;
 if(d.type==='score'){const v=Math.max(0,Math.round(+d.value)||0);if(v&&API.score(cur.id,v))$('#pscore').textContent='Рекорд: '+v}
 if(d.type==='purchase'){order={item:d.item,title:String(d.title).slice(0,60),price:Math.max(0,Math.round(+d.price)||0)};
  modal(`<h3>Подтвердите покупку</h3><p><b>${esc(order.title)}</b></p><p>К оплате: ${rub(order.price)}. Баланс: ${rub(st().bal)}</p><div class="acts"><button class="btn ghost" data-a="order" data-id="0">Отмена</button><button class="btn" data-a="order" data-id="1">Оплатить</button></div>`)}
});
function finish(yes){
 if(!order||!cur)return close();
 const ok=yes&&API.money(-order.price,cur.name+': '+order.title);
 $('#frame').contentWindow.postMessage({type:'purchase_result',item:order.item,ok},'*');
 close();if(yes)toast(ok?'Оплачено':'Недостаточно средств');order=null;render();
}
function share(id){
 const url=location.origin+location.pathname+(id?'#game/'+id:'?ref='+encodeURIComponent(st().user?.name||'friend'));
 navigator.clipboard?.writeText(url).then(()=>toast('Ссылка скопирована'),()=>toast(url))??toast(url);
}

const ACT={
 play:play,exit:stop,close,top:()=>openTop(),full:()=>$('#player').requestFullscreen?.(),
 slide:i=>{slide=+i;render()},tab:t=>{tab=t;render()},
 filter:(v,el)=>{filter[el.dataset.k]=v;render()},
 random:()=>{const l=API.games().filter(g=>!g.soon&&has(g));location.hash='game/'+l[Math.random()*l.length|0].id},
 buy:id=>{const g=API.game(id);if(!API.money(-g.price,'Покупка: '+g.name)){toast('Недостаточно средств');return openTop(g.price-st().bal)}API.own(id);render();toast('Игра куплена')},
 fav:id=>{API.fav(id);render()},share,
 review:id=>{const t=$('#rt').value.trim();if(!t)return toast('Напишите пару слов');API.review(id,+$('#rs').value,t);render();toast('+15 XP')},
 shot:s=>modal(`<img class="full" src="${esc(s)}" alt=""><button class="btn ghost" data-a="close">Закрыть</button>`),
 bonus:()=>{const c=API.bonus();if(c){render();toast(`+${c} 🪙`)}},
 claim:id=>{if(API.claim(QUESTS.find(q=>q.id===id))){render();toast('Награда получена')}},
 pass:n=>{if(API.pass(+n,n*50)){render();toast(`+${n*50} 🪙`)}},
 tour:id=>{const t=TOURNAMENTS.find(x=>x.id===id);API.join(id);API.own(t.game);render();play(t.game)},
 good:id=>{if(!API.buyGood(GOODS.find(g=>g.id===id)))return toast('Не хватает монет — выполните задания');render()},
 promo:()=>{const p=API.promo($('#pc').value.trim().toUpperCase());if(!p)return toast('Код не найден или уже использован');render();toast('Промокод применён')},
 addfriend:()=>{const n=$('#fn').value.trim();if(!n)return;if(!API.friend(n))return toast('Уже в друзьях');render()},
 challenge:i=>{API.note('Вызов отправлен: '+st().friends[i]);render();toast('Вызов отправлен')},
 login:via=>{const tg=window.Telegram?.WebApp?.initDataUnsafe?.user;API.login(via==='Telegram'&&tg?tg.first_name:'Игрок',via);render()},
 logout:()=>{API.logout();render()},
 reset:()=>{if(confirm('Сбросить весь прогресс и игры?')){API.reset();render()}},
 pay:()=>{const s=+$('#ts').value;API.money(s,'Пополнение · '+$('#tm').value);close();render();toast('+'+rub(s))},
 edit:edit,save:saveGame,hide:id=>{const g=API.game(id);API.putGame({...g,hidden:!g.hidden});render()},
 order:v=>finish(v==='1')
};
document.addEventListener('click',e=>{
 if(e.target.id==='modal'){order?finish(false):close();return}
 const el=e.target.closest('[data-a]');if(el)ACT[el.dataset.a](el.dataset.id,el);
});
$('#q').oninput=()=>{if(route()[0]!=='catalog')location.hash='catalog';else render()};
addEventListener('hashchange',()=>{close();stop();tab='about';render();scrollTo(0,0)});
addEventListener('DOMContentLoaded',()=>{const t=window.Telegram?.WebApp;t?.ready();t?.expand()});
setInterval(()=>document.querySelectorAll('[data-end]').forEach(e=>e.textContent=left(+e.dataset.end)),1000);
render();
