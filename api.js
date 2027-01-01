/* Слой данных. Сейчас всё лежит в localStorage; для хостинга с PHP и MySQL
   методы этого файла заменяются на запросы к серверу. */
const API=(()=>{
 const KEY='arcadia_v4';
 const today=(shift=0)=>new Date(Date.now()+shift*864e5).toLocaleDateString('sv');
 const now=()=>new Date().toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
 const day=()=>({date:today(),games:[],sec:0,scores:0,reviews:0,claimed:[]});
 const fresh=()=>({user:null,bal:0,coins:100,xp:0,owned:[],fav:[],tx:[],time:{},last:[],best:{},reviews:{},games:SEED_GAMES,day:day(),streak:0,bonusDate:'',goods:[],equip:{},joined:[],friends:['Алиса','Max'],pass:[],promo:[],notes:[{t:'Добро пожаловать в Arcadia! Заберите ежедневный бонус.',d:now(),new:true}],ends:{}});
 let s;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}
 s=s||fresh();
 const save=()=>localStorage.setItem(KEY,JSON.stringify(s));
 const note=t=>{s.notes.unshift({t,d:now(),new:true});s.notes.length=Math.min(s.notes.length,30)};
 const level=()=>1+Math.floor(s.xp/200);
 const gain=(xp,coins=0)=>{const l=level();s.xp+=xp;s.coins+=coins;if(level()>l)note('Новый уровень: '+level())};
 const roll=()=>{if(s.day.date!==today())s.day=day()};
 return {
  get state(){roll();return s},
  level,note(t){note(t);save()},read(){s.notes.forEach(n=>n.new=false);save()},
  games:all=>s.games.filter(g=>all||!g.hidden),
  game:id=>s.games.find(g=>g.id===id),
  login(name,via){s.user={name,via};save()},logout(){s.user=null;save()},
  money(sum,title){if(s.bal+sum<0)return false;s.bal+=sum;s.tx.unshift({t:title,sum,d:now()});save();return true},
  own(id){if(!s.owned.includes(id)){s.owned.push(id);gain(20)}save()},
  fav(id){const i=s.fav.indexOf(id);i<0?s.fav.push(id):s.fav.splice(i,1);save()},
  start(id){roll();if(!s.day.games.includes(id))s.day.games.push(id);s.last=[id,...s.last.filter(x=>x!==id)].slice(0,6);save()},
  played(id,sec){roll();s.time[id]=(s.time[id]||0)+sec;s.day.sec+=sec;gain(Math.floor(sec/15));save()},
  score(id,v){roll();s.day.scores=1;const rec=v>(s.best[id]||0);if(rec)s.best[id]=v;save();return rec},
  review(id,stars,text){roll();(s.reviews[id]=s.reviews[id]||[]).unshift({name:s.user?s.user.name:'Гость',stars,text,d:now()});s.day.reviews++;gain(15);save()},
  bonusReady:()=>s.bonusDate!==today(),
  bonus(){if(s.bonusDate===today())return 0;s.streak=s.bonusDate===today(-1)?s.streak%7+1:1;s.bonusDate=today();const c=s.streak*20;gain(10,c);save();return c},
  claim(q){roll();if(s.day.claimed.includes(q.id)||q.val(s.day)<q.need)return false;s.day.claimed.push(q.id);gain(q.xp,q.coins);note('Задание выполнено: '+q.name);save();return true},
  pass(n,coins){if(s.pass.includes(n)||level()<n)return false;s.pass.push(n);s.coins+=coins;save();return true},
  buyGood(g){if(!s.goods.includes(g.id)){if(s.coins<g.cost)return false;s.coins-=g.cost;s.goods.push(g.id)}s.equip[g.type]=g.id;save();return true},
  ends(t){if(!s.ends[t.id]||s.ends[t.id]<Date.now()){s.ends[t.id]=Date.now()+t.hours*36e5;save()}return s.ends[t.id]},
  join(id){if(!s.joined.includes(id)){s.joined.push(id);note('Вы участвуете в турнире');save()}},
  friend(n){if(s.friends.includes(n))return false;s.friends.push(n);save();return true},
  promo(code){const p=PROMO[code];if(!p||s.promo.includes(code))return null;s.promo.push(code);s.coins+=p.coins||0;if(p.bal){s.bal+=p.bal;s.tx.unshift({t:'Промокод '+code,sum:p.bal,d:now()})}save();return p},
  putGame(g){const i=s.games.findIndex(x=>x.id===g.id);i<0?s.games.push(g):s.games[i]=g;save()},
  reset(){s=fresh();save()}
 };
})();
