/* Слой данных. Сейчас всё лежит в localStorage; для хостинга с PHP и MySQL
   методы этого файла заменяются на запросы к серверу, интерфейс не меняется. */
const SEED_GAMES=[
 {id:'lunaris',img:'img/lunaris.webp',full:true,rate:4.8,votes:214,badge:'Популярное',name:'Lunaris Academy',genre:'RPG',platforms:['tg','web'],emoji:'🔮',c:['#5b3df0','#140a40'],price:0,url:'https://uraldeveloper.github.io/MagicSchool/',desc:'Браузерная RPG про школу магии: заклинания, зелья, сад, аукцион и свой бизнес.'},
 {id:'gfarm',img:'img/gfarm.webp',full:true,rate:4.6,votes:158,badge:'Новинка',name:'Ферма',genre:'Idle',platforms:['tg','web'],emoji:'🚜',c:['#3fae4a','#0d3b16'],price:0,url:'https://9-247-58-109.sslip.io:8443/apps/farm-idle/',desc:'Idle-кликер: поля, тележка, амбар и рынок. Менеджеры, апгрейды и офлайн-доход.'},
 {id:'farm',img:'img/farm.webp',full:true,rate:4.1,votes:37,name:'Ферма-кликер (демо)',genre:'Idle',platforms:['web'],emoji:'🌾',c:['#f6b73c','#a24d00'],price:0,demo:'FARM',iap:true,desc:'Пример покупки из игры: удобрение оплачивается с общего баланса платформы.'},
 {id:'snake',img:'img/snake.webp',rate:4.3,votes:92,name:'Neon Snake',genre:'Аркада',platforms:['web','vk'],emoji:'🐍',c:['#0f9b6c','#043d2b'],price:0,demo:'SNAKE',desc:'Классическая змейка: свайпы на телефоне, стрелки на ПК.'},
 {id:'catch',img:'img/catch.webp',rate:3.9,votes:41,name:'Star Catcher',genre:'Аркада',platforms:['web','vk'],emoji:'⭐',c:['#6a3df0','#1a0a55'],price:99,demo:'CATCH',desc:'Лови звёзды, избегай бомб. Пример платной игры.'},
 {id:'tower',img:'img/tower.webp',rate:0,votes:0,badge:'Скоро',name:'Tower Defense',genre:'Стратегия',platforms:['web'],emoji:'🏰',c:['#00a8cc','#04323d'],price:0,soon:true,desc:'Защити башню от волн врагов.'}
];
const API=(()=>{
 const KEY='arcadia_v3';
 const fresh=()=>({user:null,bal:0,owned:[],fav:[],tx:[],time:{},last:[],reviews:{},games:SEED_GAMES});
 let s;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}
 s=s||fresh();
 const save=()=>localStorage.setItem(KEY,JSON.stringify(s));
 const now=()=>new Date().toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
 return {
  get state(){return s},
  games:(all)=>s.games.filter(g=>all||!g.hidden),
  game:id=>s.games.find(g=>g.id===id),
  login(name,via){s.user={name,via};save()},
  logout(){s.user=null;save()},
  money(sum,title){if(s.bal+sum<0)return false;s.bal+=sum;s.tx.unshift({t:title,sum,d:now()});save();return true},
  own(id){if(!s.owned.includes(id))s.owned.push(id);save()},
  fav(id){const i=s.fav.indexOf(id);i<0?s.fav.push(id):s.fav.splice(i,1);save()},
  played(id,sec){s.time[id]=(s.time[id]||0)+sec;s.last=[id,...s.last.filter(x=>x!==id)].slice(0,4);save()},
  review(id,stars,text){(s.reviews[id]=s.reviews[id]||[]).unshift({name:s.user?s.user.name:'Гость',stars,text,d:now()});save()},
  putGame(g){const i=s.games.findIndex(x=>x.id===g.id);i<0?s.games.push(g):s.games[i]=g;save()},
  reset(){s=fresh();save()}
 };
})();
