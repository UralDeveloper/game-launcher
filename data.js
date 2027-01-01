/* Демонстрационные данные платформы */
const PL={tg:'Telegram',vk:'VK',web:'Браузер'};
const SEED_GAMES=[
 {id:'lunaris',name:'Lunaris Academy',genre:'RPG',platforms:['tg','web'],emoji:'🔮',c:['#5b3df0','#140a40'],img:'img/lunaris.webp',full:true,price:0,rate:4.8,votes:214,online:342,badge:'Выбор редакции',url:'https://uraldeveloper.github.io/MagicSchool/',shots:['img/shot-lunaris.png','img/shot-lunaris2.webp','img/hero.webp'],tags:['Магия','Крафт','Аукцион'],desc:'RPG про школу магии: заклинания, зелья, сад, аукцион и свой бизнес.',news:[['Зимнее событие','Новые боссы, задания и праздничный магазин.'],['Общий аукцион','Торгуйте лотами с другими игроками.']]},
 {id:'gfarm',name:'Ферма',genre:'Idle',platforms:['tg','web'],emoji:'🚜',c:['#3fae4a','#0d3b16'],img:'img/gfarm.webp',full:true,price:0,rate:4.6,votes:158,online:207,badge:'Новинка',url:'https://9-247-58-109.sslip.io:8443/apps/farm-idle/',shots:['img/shot-gfarm.png','img/farm.webp','img/pass.webp'],tags:['Кликер','Офлайн-доход','Апгрейды'],desc:'Поля, тележка, амбар и рынок. Менеджеры работают, пока вы не в игре.',news:[['Новогодний бонус','Доход увеличен на время праздников.']]},
 {id:'g2048',name:'2048 Ледяной король',genre:'Головоломка',platforms:['web','tg','vk'],emoji:'❄️',c:['#2a6fdb','#0a1a44'],img:'img/g2048.webp',price:0,rate:4.5,votes:121,online:88,demo:'G2048',unit:'очков',tags:['Головоломка','Рекорды'],desc:'Сдвигайте плитки и соберите как можно больше.'},
 {id:'memory',name:'Память Лича',genre:'Головоломка',platforms:['web','vk'],emoji:'🧠',c:['#1f7a6d','#062522'],img:'img/memory.webp',price:0,rate:4.2,votes:64,online:31,demo:'MEMORY',unit:'очков',tags:['Память','На 2 минуты'],desc:'Найдите все пары за минимальное число ходов.'},
 {id:'snake',name:'Neon Snake',genre:'Аркада',platforms:['web','vk'],emoji:'🐍',c:['#0f9b6c','#043d2b'],img:'img/snake.webp',price:0,rate:4.3,votes:92,online:54,demo:'SNAKE',unit:'очков',tags:['Классика','Рекорды'],desc:'Классическая змейка: свайпы на телефоне, стрелки на ПК.'},
 {id:'catch',name:'Star Catcher',genre:'Аркада',platforms:['web','vk'],emoji:'⭐',c:['#8a3df0','#1a0a55'],img:'img/catch.webp',price:99,old:149,rate:3.9,votes:41,online:12,demo:'CATCH',unit:'очков',tags:['Реакция'],desc:'Лови звёзды и уворачивайся от бомб.'},
 {id:'farm',name:'Ферма-кликер (демо)',genre:'Idle',platforms:['web'],emoji:'🌾',c:['#f6b73c','#a24d00'],img:'img/farm.webp',full:true,price:0,rate:4.1,votes:37,online:9,demo:'FARM',iap:true,tags:['Покупки в игре'],desc:'Пример оплаты покупки из игры общим балансом платформы.'},
 {id:'tower',name:'Tower Defense',genre:'Стратегия',platforms:['web'],emoji:'🏰',c:['#00a8cc','#04323d'],img:'img/tower.webp',price:0,rate:0,votes:0,online:0,soon:true,badge:'Скоро',tags:['Стратегия'],desc:'Защити башню от волн врагов.'}
];
const BOTS=['Алиса','Max','Кирилл','Вика','DragonSlayer','Тимур'];
const TOURNAMENTS=[
 {id:'t1',game:'g2048',name:'Ледяной кубок',prize:1500,hours:52,base:[2380,1740,1210,860,420]},
 {id:'t2',game:'snake',name:'Неоновый спринт',prize:700,hours:20,base:[31,24,17,11,6]},
 {id:'t3',game:'memory',name:'Битва умов',prize:500,hours:96,base:[420,390,340,300,250]}
];
const QUESTS=[
 {id:'q1',ico:'🎮',name:'Сыграть в 2 разные игры',need:2,xp:60,coins:30,val:d=>d.games.length},
 {id:'q2',ico:'⏱️',name:'Провести в играх 3 минуты',need:180,xp:80,coins:40,val:d=>d.sec},
 {id:'q3',ico:'🏅',name:'Набрать очки в любой игре',need:1,xp:50,coins:25,val:d=>d.scores},
 {id:'q4',ico:'✍️',name:'Оставить отзыв',need:1,xp:40,coins:50,val:d=>d.reviews}
];
const GOODS=[
 {id:'f_gold',type:'frame',name:'Золотая рамка',cost:200,v:'#ffc53d'},
 {id:'f_neon',type:'frame',name:'Неоновая рамка',cost:350,v:'#3df5c4'},
 {id:'f_fire',type:'frame',name:'Огненная рамка',cost:500,v:'#ff5c3d'},
 {id:'th_lime',type:'theme',name:'Тема «Лайм»',cost:300,v:'#7fb800'},
 {id:'th_rose',type:'theme',name:'Тема «Малина»',cost:300,v:'#e0336f'},
 {id:'th_sea',type:'theme',name:'Тема «Океан»',cost:300,v:'#1683e8'},
 {id:'av_dragon',type:'avatar',name:'Аватар «Дракон»',cost:250,v:'🐉'},
 {id:'av_fox',type:'avatar',name:'Аватар «Лис»',cost:150,v:'🦊'},
 {id:'av_robot',type:'avatar',name:'Аватар «Робот»',cost:150,v:'🤖'}
];
const PROMO={START500:{coins:500},ARCADIA:{bal:100}};
