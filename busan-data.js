/* BUSAN ADVENTURE data: 10 stages, vocabulary, souvenirs, stamps, titles.
   Everything the stage engines need is data-driven (BUSAN_STAGES). Replaceable art lives in BUSAN_ASSETS.
   Loaded BEFORE the main inline script because MODES.realbusan is built from it. */
'use strict';

/* ---------- replaceable art: swap a path here and the game uses it everywhere ---------- */
const BUSAN_ASSETS={
  /* backgrounds: only bg-busan.webp exists for Busan, so every stop re-uses it with another crop + a flat tint + a pixel prop strip.
     To add a real background, put the file in assets/ and set img/pos here (e.g. busanStation:{img:'assets/bg-busan-station.webp?v=2'}). */
  backgrounds:{
    busanStation:{img:'assets/bg-busan-station.webp?v=2',pos:'center',tint:'rgba(0,0,0,0)'},
    nampo:{img:'assets/bg-busan-nampo.webp',pos:'center',tint:'rgba(0,0,0,0)'},
    jagalchi:{img:'assets/bg-busan-jagalchi.webp',pos:'center',tint:'rgba(0,0,0,0)'},
    gamcheon:{img:'assets/bg-busan-gamcheon.webp',pos:'center',tint:'rgba(0,0,0,0)'},
    huinnyeoul:{img:'assets/bg-busan-huinnyeoul.webp',pos:'center',tint:'rgba(0,0,0,0)'},
    haeundae:{img:'assets/bg-busan-haeundae.webp',pos:'center',tint:'rgba(0,0,0,0)'},
    cheongsapo:{img:'assets/bg-busan-cheongsapo.webp',pos:'center',tint:'rgba(0,0,0,0)'},
    yonggungsa:{img:'assets/bg-busan.webp',pos:'100% 0%',tint:'rgba(40,100,60,.2)'},
    gwangalli:{img:'assets/bg-busan-main.webp',pos:'center',tint:'rgba(0,0,0,0)'}
  },
  /* NPC portraits: existing files in assets/ (npc-<name>.png). Replace the value with a new file name when real art exists. */
  npcs:{stationStaff:'clerk',streetVendor:'vendor',marketVendor:'cook',villager:'cafe',ticketStaff:'clerk',shopStaff:'barista',rentalStaff:'driver',capsuleStaff:'clerk',guide:'ranger',walker:'cafe'},
  /* mini game objects are drawn as canvas pixel icons (busan.js ICONS). A real image can replace any of them: icons.hotteok='assets/busan/hotteok.png' */
  icons:{passport:'assets/icons-j/passport.png?v=4',photo:'assets/icons-j/photo.png?v=4',postcard:'assets/icons-j/postcard.png?v=4',ramen:'assets/icons-j/ramen.png?v=4',sky:'assets/icons-j/sky.png?v=4',tcard:'assets/icons-j/tcard.png?v=4',tea:'assets/icons-j/tea.png?v=4',ticket2:'assets/icons-j/ticket2.png?v=4',togocup:'assets/icons-j/togocup.png?v=4',tree:'assets/icons-j/tree.png?v=4',tshirt_b:'assets/icons-j/tshirt_b.png?v=4',tshirt_k:'assets/icons-j/tshirt_k.png?v=4',tshirt_r:'assets/icons-j/tshirt_r.png?v=4',tteokbokki:'assets/icons-j/tteokbokki.png?v=4',water:'assets/icons-j/water.png?v=4',wc:'assets/icons-j/wc.png?v=4',bulgogi:'assets/icons-j/bulgogi.png?v=3',cablecar:'assets/icons-j/cablecar.png?v=3',card:'assets/icons-j/card.png?v=3',chicken:'assets/icons-j/chicken.png?v=3',coffee:'assets/icons-j/coffee.png?v=3',coin:'assets/icons-j/coin.png?v=3',cup:'assets/icons-j/cup.png?v=3',doll:'assets/icons-j/doll.png?v=3',flower:'assets/icons-j/flower.png?v=3',gimbap:'assets/icons-j/gimbap.png?v=3',hat:'assets/icons-j/hat.png?v=3',hotcup:'assets/icons-j/hotcup.png?v=3',icedcoffee:'assets/icons-j/icedcoffee.png?v=3',icedcup:'assets/icons-j/icedcup.png?v=3',jeon:'assets/icons-j/jeon.png?v=3',keyring:'assets/icons-j/keyring.png?v=3',mandu:'assets/icons-j/mandu.png?v=3',mat:'assets/icons-j/mat.png?v=3',airticket:'assets/icons-j/airticket.png?v=1',arrowin:'assets/icons-j/arrowin.png?v=1',arrowout:'assets/icons-j/arrowout.png?v=1',badge:'assets/icons-j/badge.png?v=1',bag:'assets/icons-j/bag.png?v=1',bench:'assets/icons-j/bench.png?v=1',bibimbap:'assets/icons-j/bibimbap.png?v=1',bike:'assets/icons-j/bike.png?v=1',bill1:'assets/icons-j/bill1.png?v=1',bill10:'assets/icons-j/bill10.png?v=1',bill5:'assets/icons-j/bill5.png?v=1',book:'assets/icons-j/book.png?v=1',bookmark:'assets/icons-j/bookmark.png?v=1',bridge:'assets/icons-j/bridge.png?v=1',j_swim:'assets/icons-j/j_swim.png?v=2',j_tang:'assets/icons-j/j_tang.png?v=2',j_thatch:'assets/icons-j/j_thatch.png?v=2',j_umbrella:'assets/icons-j/j_umbrella.png?v=2',j_urchin:'assets/icons-j/j_urchin.png?v=2',j_volcano:'assets/icons-j/j_volcano.png?v=2',j_wall:'assets/icons-j/j_wall.png?v=2',j_waterfall:'assets/icons-j/j_waterfall.png?v=2',juice:'assets/icons-j/juice.png?v=3',lock:'assets/icons-j/lock.png?v=2',sun:'assets/icons-j/sun.png?v=4',j_float:'assets/icons-j/j_float.png?v=2',j_gate:'assets/icons-j/j_gate.png?v=2',j_halla:'assets/icons-j/j_halla.png?v=2',j_harubang:'assets/icons-j/j_harubang.png?v=2',j_icecream:'assets/icons-j/j_icecream.png?v=2',j_jacket:'assets/icons-j/j_jacket.png?v=2',j_key:'assets/icons-j/j_key.png?v=2',j_lava:'assets/icons-j/j_lava.png?v=2',j_lighthouse:'assets/icons-j/j_lighthouse.png?v=2',j_mount:'assets/icons-j/j_mount.png?v=2',j_octopus:'assets/icons-j/j_octopus.png?v=2',j_pillar:'assets/icons-j/j_pillar.png?v=2',j_plane:'assets/icons-j/j_plane.png?v=2',j_sandal:'assets/icons-j/j_sandal.png?v=2',j_scar:'assets/icons-j/j_scar.png?v=2',j_seaweed:'assets/icons-j/j_seaweed.png?v=2',j_shell:'assets/icons-j/j_shell.png?v=2',j_shop:'assets/icons-j/j_shop.png?v=2',j_sign:'assets/icons-j/j_sign.png?v=2',j_suv:'assets/icons-j/j_suv.png?v=2',camera:'assets/icons-j/camera.png?v=2',check:'assets/icons-j/check.png?v=2',ddakji:'assets/icons-j/ddakji.png?v=3',eomuk:'assets/icons-j/eomuk.png?v=3',house:'assets/icons-j/house.png?v=3',j_abalone:'assets/icons-j/j_abalone.png?v=2',j_basalt:'assets/icons-j/j_basalt.png?v=2',j_beach:'assets/icons-j/j_beach.png?v=2',j_bicycle:'assets/icons-j/j_bicycle.png?v=2',j_bike:'assets/icons-j/j_bike.png?v=2',j_bus:'assets/icons-j/j_bus.png?v=2',j_cal:'assets/icons-j/j_cal.png?v=2',j_canola:'assets/icons-j/j_canola.png?v=2',j_car:'assets/icons-j/j_car.png?v=2',j_clock:'assets/icons-j/j_clock.png?v=2',j_dessert:'assets/icons-j/j_dessert.png?v=2',j_door:'assets/icons-j/j_door.png?v=2',j_ferry:'assets/icons-j/j_ferry.png?v=2',}
};

/* ---------- helpers for the vocabulary (Word Rush format: k, r, m, a = accepted English answers) ---------- */
const BW=(k,r,m,a)=>({k,r,m,a:a||[]});

/* ---------- titles / thresholds ---------- */
const BUSAN_TITLES=[
  {id:'beginner',stamps:3,name:'Busan Beginner',ko:'부산 초보 여행자'},
  {id:'traveler',stamps:5,name:'Busan Traveler',ko:'부산 여행자'},
  {id:'marine',stamps:7,name:'Marine Style Palette',ko:'마린 스타일 팔레트',note:'Unlocks Sea Teal and Sand colors in the avatar maker.'},
  {id:'explorer',stamps:9,name:'BUSAN EXPLORER',ko:'부산 탐험가'},
  {id:'master',stars:27,name:'BUSAN MASTER',ko:'부산 마스터',note:'27 stars collected.'}
];

/* ---------- souvenirs (one per stop; stop 3 gives two) ---------- */
const BUSAN_ITEMS={
  ktx_ticket:{ko:'KTX 승차권',en:'KTX Ticket',icon:'ticket',place:'Busan Station',desc:'Your train ticket from Seoul to Busan. The trip begins here!',expr:['부산행 표 한 장 주세요.','busanhaeng pyo han jang juseyo.','One ticket to Busan, please.']},
  seed_hotteok:{ko:'씨앗호떡',en:'Seed Hotteok',icon:'hotteok',place:'Nampo-dong',desc:'A sweet pancake filled with sunflower seeds and nuts. A Busan street food classic.',expr:['씨앗호떡 두 개 주세요.','ssiat hotteok du gae juseyo.','Two seed hotteok, please.']},
  seafood_badge:{ko:'해산물 배지',en:'Seafood Badge',icon:'fish',place:'Jagalchi Market',desc:'A badge for shopping like a local at Korea\'s biggest seafood market.',expr:['이거 얼마예요?','igeo eolmayeyo?','How much is this?']},
  dialect_card:{ko:'부산 사투리 카드',en:'Busan Dialect Card',icon:'card',place:'Jagalchi Market',desc:'Busan speaks with a lively accent. 어서 오이소 means Welcome! Learn it, but use polite Korean with strangers.',expr:['어서 오이소 = 어서 오세요','eoseo oiso = eoseo oseyo','Welcome! (dialect = standard)']},
  postcard_house:{ko:'알록달록 집 엽서',en:'Colorful House Postcard',icon:'postcard',place:'Gamcheon Culture Village',desc:'A postcard of the pastel houses stacked up the hillside.',expr:['파란 집에서 오른쪽으로 가세요.','paran jibeseo oreunjjogeuro gaseyo.','Go right from the blue house.']},
  cafe_coupon:{ko:'바다 카페 쿠폰',en:'Seaside Cafe Coupon',icon:'coffee',place:'Huinnyeoul Culture Village',desc:'A coupon for a drink with an ocean view.',expr:['아메리카노 두 잔 주세요.','amerikano du jan juseyo.','Two americanos, please.']},
  summer_hat:{ko:'여름 모자',en:'Summer Hat Collectible',icon:'hat',place:'Haeundae Beach',desc:'A straw hat for sunny days at the beach.',expr:['파라솔을 빌리고 싶어요.','parasoreul billigo sipeoyo.','I want to rent a parasol.']},
  postcard_capsule:{ko:'스카이캡슐 엽서',en:'Sky Capsule Postcard',icon:'postcard2',place:'Cheongsapo',desc:'A postcard of colorful capsules rolling along the coast.',expr:['오후 세 시에 예약했어요.','ohu se sie yeyakhaesseoyo.','I reserved for 3 PM.']},
  lotus_lantern:{ko:'연꽃 등',en:'Lotus Lantern Collectible',icon:'lantern',place:'Haedong Yonggungsa Temple',desc:'A glowing lotus lantern from the seaside temple.',expr:['사진을 찍어도 돼요?','sajineul jjigeodo dwaeyo?','May I take a photo?']},
  memory_photo:{ko:'부산 추억 사진',en:'Busan Memory Photo',icon:'photo',place:'Gwangalli Beach',desc:'A photo of you with Gwangandaegyo Bridge. Save it from the ending or the photo game!',expr:['사진 좀 찍어 주실 수 있어요?','sajin jom jjigeo jusil su isseoyo?','Could you take a photo of me?']}
};

/* ---------- the 10 stages ---------- */
/* turn(): choices[0] is always the correct one in the data; the game shuffles them for every turn.
   Each choice: [ko, romanization, en, feedback shown when it is picked wrongly] */
function BTURN(ko,rom,en,intent,ch,okFb){
  return {ko,romanization:rom,en,intent,correctId:'a',feedback:{correct:okFb||'Great! That fits the situation.'},
    choices:ch.map((c,i)=>({id:'abc'[i],ko:c[0],romanization:c[1],en:c[2],feedback:c[3]||''}))};
}

const BUSAN_STAGES=[
{id:'busan_station',stop:1,nameKo:'부산역',nameEn:'Busan Station',romanization:'Busan-yeok',backgroundKey:'busanStation',npcKey:'stationStaff',difficulty:1,
 blurb:'Find the subway and get to Nampo Station.',mission:'Find the subway and get to Nampo Station.',
 intro:'Your KTX just arrived. Busan Station is busy with travelers and suitcases. Ask the staff how to reach Nampo Station.',
 props:['train','suitcase','sign','train'],
 dialogue:[
  BTURN('안녕하세요. 어디 가세요?','annyeonghaseyo. eodi gaseyo?','Hello. Where are you going?','Say you want to go to Nampo Station.',[
   ['남포역에 가고 싶어요.','nampoyeoge gago sipeoyo.','I want to go to Nampo Station.'],
   ['커피 한 잔 주세요.','keopi han jan juseyo.','One coffee, please.','That is a café order. The staff asked where you are going, so name a place.'],
   ['사진 좀 찍어 주세요.','sajin jom jjigeo juseyo.','Please take a photo for me.','That asks for a photo. Say where you want to go instead.']]),
  BTURN('지하철을 타시면 돼요.','jihacheoreul tasimyeon dwaeyo.','You can take the subway.','Ask where the subway station is.',[
   ['지하철역이 어디예요?','jihacheolyeogi eodiyeyo?','Where is the subway station?'],
   ['얼마예요?','eolmayeyo?','How much is it?','That asks for a price. You want to know where the station is (어디).'],
   ['몇 명이에요?','myeot myeongieyo?','How many people are there?','That asks about a number of people, not a place.']]),
  BTURN('1호선 다대포해수욕장 방면을 타세요.','il-hoseon dadaepohaesuyokjang bangmyeoneul taseyo.','Take Line 1 toward Dadaepo Beach.','Confirm the subway line.',[
   ['1호선이요?','il-hoseoniyo?','Line 1?'],
   ['2호선이요?','i-hoseoniyo?','Line 2?','You heard Line 1 (1호선), not Line 2 (2호선).'],
   ['3호선이요?','sam-hoseoniyo?','Line 3?','The staff said Line 1. Line 3 is a different line.']])],
 vocabulary:[BW('지하철','jihacheol','subway',['metro','underground','subway train']),BW('기차','gicha','train',['ktx']),BW('역','yeok','station',['train station']),BW('표','pyo','ticket'),
  BW('출구','chulgu','exit',['way out']),BW('입구','ipgu','entrance',['entry']),BW('타다','tada','to board',['board','ride','to ride','get on','to get on','take']),BW('내리다','naerida','to get off',['get off','get out','to alight'])],
 miniGameType:'subway',miniGameTitle:'FIND YOUR TRAIN',
 miniGameConfig:{
  lines:[{id:'1',ko:'1호선',rom:'il-hoseon',color:'#e8761a'},{id:'2',ko:'2호선',rom:'i-hoseon',color:'#3aa54a'},{id:'3',ko:'3호선',rom:'sam-hoseon',color:'#a8803a'}],correctLine:'1',
  dirs:[{id:'dadaepo',ko:'다대포해수욕장 방면',rom:'dadaepohaesuyokjang bangmyeon',en:'Toward Dadaepo Beach'},{id:'nopo',ko:'노포 방면',rom:'nopo bangmyeon',en:'Toward Nopo'}],correctDir:'dadaepo',
  stations:[{id:'choryang',ko:'초량역',rom:'choryangyeok'},{id:'busan',ko:'부산역',rom:'busanyeok',here:true},{id:'jungang',ko:'중앙역',rom:'jungangyeok'},{id:'nampo',ko:'남포역',rom:'nampoyeok'},{id:'jagalchi',ko:'자갈치역',rom:'jagalchiyeok'}],target:'nampo',
  recap:{ko:'1호선 다대포해수욕장 방면을 타세요.',rom:'il-hoseon dadaepohaesuyokjang bangmyeoneul taseyo.',en:'Take Line 1 toward Dadaepo Beach.'}},
 reward:{item:'ktx_ticket',label:'KTX Ticket'},stampId:'busan_01',stampIcon:'train'},

{id:'nampo',stop:2,nameKo:'남포동',nameEn:'Nampo-dong',romanization:'Nampo-dong',backgroundKey:'nampo',npcKey:'streetVendor',difficulty:1,
 blurb:'Order seed hotteok and fish cake at a BIFF Square street stall.',mission:'Buy two seed hotteok and one fish cake.',
 intro:'BIFF Square smells amazing! Street stalls line the road. Order a snack the Korean way.',
 props:['hotteok','eomuk','tteokbokki','gimbap'],
 dialogue:[
  BTURN('어서 오세요. 뭐 드릴까요?','eoseo oseyo. mwo deurilkkayo?','Welcome! What can I get you?','Order two seed hotteok.',[
   ['씨앗호떡 두 개 주세요.','ssiat hotteok du gae juseyo.','Two seed hotteok, please.'],
   ['씨앗호떡 한 개 주세요.','ssiat hotteok han gae juseyo.','One seed hotteok, please.','That orders ONE (한 개). Your mission is two (두 개).'],
   ['떡볶이 세 개 주세요.','tteokbokki se gae juseyo.','Three tteokbokki, please.','Wrong food and wrong number. You want two seed hotteok.']]),
  BTURN('다른 것도 드릴까요?','dareun geotdo deurilkkayo?','Would you like anything else?','Add one fish cake.',[
   ['어묵도 하나 주세요.','eomukdo hana juseyo.','One fish cake too, please.'],
   ['물 세 병 주세요.','mul se byeong juseyo.','Three bottles of water, please.','That orders water. You want fish cake (어묵).'],
   ['커피 두 잔 주세요.','keopi du jan juseyo.','Two coffees, please.','That orders coffee. Ask for the fish cake (어묵).']]),
  BTURN('여기서 드실 거예요?','yeogiseo deusil geoyeyo?','Will you eat here?','Ask for takeaway.',[
   ['아니요, 포장해 주세요.','aniyo, pojanghae juseyo.','No, takeaway please.'],
   ['네, 여기서 먹을게요.','ne, yeogiseo meogeulgeyo.','Yes, I will eat here.','You said you will eat here. You want it to go (포장).'],
   ['취소해 주세요.','chwisohae juseyo.','Please cancel it.','That cancels your whole order.']])],
 vocabulary:[BW('호떡','hotteok','sweet pancake',['hotteok','pancake','sweet pancakes','hotteok pancake']),BW('어묵','eomuk','fish cake',['fishcake','fish cakes']),BW('떡볶이','tteokbokki','spicy rice cakes',['rice cakes','tteokbokki']),
  BW('김밥','gimbap','gimbap',['kimbap','korean sushi roll','seaweed rice roll']),BW('만두','mandu','dumpling',['dumplings','mandu']),BW('하나','hana','one',['1']),BW('둘','dul','two',['2']),
  BW('포장','pojang','takeaway',['takeout','to go','take out','take away','packaging','takeout order'])],
 miniGameType:'streetFood',miniGameTitle:'STREET FOOD SHOP',
 miniGameConfig:{
  items:[{id:'hotteok',ko:'씨앗호떡',rom:'ssiat hotteok',en:'Seed hotteok'},{id:'eomuk',ko:'어묵',rom:'eomuk',en:'Fish cake'},{id:'tteokbokki',ko:'떡볶이',rom:'tteokbokki',en:'Spicy rice cakes'},{id:'gimbap',ko:'김밥',rom:'gimbap',en:'Gimbap'},{id:'mandu',ko:'만두',rom:'mandu',en:'Dumplings'}],
  counter:{ko:'개',rom:'gae'},
  orders:[{hotteok:2,eomuk:1},{tteokbokki:1,gimbap:2},{mandu:3,eomuk:1},{hotteok:1,gimbap:1,mandu:2}]},
 reward:{item:'seed_hotteok',label:'Seed Hotteok'},stampId:'busan_02',stampIcon:'hotteok'},

{id:'jagalchi',stop:3,nameKo:'자갈치시장',nameEn:'Jagalchi Market',romanization:'Jagalchi Sijang',backgroundKey:'jagalchi',npcKey:'marketVendor',difficulty:2,
 blurb:'Learn how to ask about prices and buy fresh seafood.',mission:'Buy seafood within your budget.',
 intro:'Korea\'s biggest seafood market! Fresh fish swim in tanks and vendors call out in a lively Busan accent. You have 20,000 won to spend.',
 props:['squid','fish','crab','shrimp'],
 dialogue:[
  BTURN('어서 오이소!','eoseo oiso!','Welcome! (Busan dialect for 어서 오세요)','Ask the price.',[
   ['이거 얼마예요?','igeo eolmayeyo?','How much is this?'],
   ['화장실이 어디예요?','hwajangsiri eodiyeyo?','Where is the restroom?','That asks about a restroom. To ask the price, use 얼마예요?'],
   ['몇 시예요?','myeot siyeyo?','What time is it?','That asks the time. You want the price (얼마).']],'Nice! 얼마예요? works everywhere in Korea.'),
  BTURN('오징어 한 마리에 오천 원이에요.','ojingeo han mari-e ocheon wonieyo.','One squid is 5,000 won.','Say you want two squid.',[
   ['두 마리 주세요.','du mari juseyo.','Two, please.'],
   ['한 마리 주세요.','han mari juseyo.','One, please.','That is ONE (한 마리). You want two (두 마리).'],
   ['세 마리 주세요.','se mari juseyo.','Three, please.','That is THREE (세 마리). You want two (두 마리).']]),
  BTURN('만 원입니다.','man wonimnida.','That will be 10,000 won.','Ask if you can pay by card.',[
   ['카드로 결제할 수 있어요?','kadeuro gyeoljehal su isseoyo?','Can I pay by card?'],
   ['어디에서 타요?','eodieseo tayo?','Where do I get on?','That asks where to board something. You want to ask about paying by card (카드).'],
   ['사진 찍어도 돼요?','sajin jjigeodo dwaeyo?','May I take a photo?','That asks about photos, not payment.']])],
 vocabulary:[BW('생선','saengseon','fish'),BW('오징어','ojingeo','squid'),BW('새우','saeu','shrimp',['prawn']),BW('문어','muneo','octopus'),BW('시장','sijang','market',['marketplace']),
  BW('가격','gagyeok','price',['cost']),BW('현금','hyeongeum','cash'),BW('카드','kadeu','card',['credit card','debit card'])],
 miniGameType:'seafoodMarket',miniGameTitle:'SEAFOOD MARKET',
 miniGameConfig:{
  budget:20000,
  items:[{id:'squid',ko:'오징어',rom:'ojingeo',en:'Squid',price:5000},{id:'shrimp',ko:'새우',rom:'saeu',en:'Shrimp',price:3000},{id:'octopus',ko:'문어',rom:'muneo',en:'Octopus',price:12000},{id:'mackerel',ko:'고등어',rom:'godeungeo',en:'Mackerel',price:4000},{id:'crab',ko:'게',rom:'ge',en:'Crab',price:8000}],
  counter:{ko:'마리',rom:'mari'},
  orders:[{squid:2,shrimp:1},{mackerel:2,crab:1},{squid:1,octopus:1},{shrimp:3,mackerel:2}],
  note:'Practice prices only. Real prices change.'},
 dialectBonus:[
  {dialect:'어서 오이소',dRom:'eoseo oiso',std:'어서 오세요',sRom:'eoseo oseyo',en:'Welcome.',reg:'polite'},
  {dialect:'얼마고?',dRom:'eolmago?',std:'얼마야?',sRom:'eolmaya?',en:'How much is it?',reg:'casual (반말)',warn:'Casual speech. To a shopkeeper you just met, say 얼마예요? instead.'},
  {dialect:'마이 묵어라',dRom:'mai mugeora',std:'많이 먹어라',sRom:'mani meogeora',en:'Eat plenty.',reg:'casual (반말)',warn:'Casual speech, used with friends or family.'}],
 reward:{item:'seafood_badge',item2:'dialect_card',label:'Seafood Badge + Busan Dialect Card'},stampId:'busan_03',stampIcon:'fish'},

{id:'gamcheon',stop:4,nameKo:'감천문화마을',nameEn:'Gamcheon Culture Village',romanization:'Gamcheon Munhwa Maeul',backgroundKey:'gamcheon',npcKey:'villager',difficulty:2,
 blurb:'Follow Korean directions through colorful alleys to the viewpoint.',mission:'Follow Korean directions and find the viewpoint.',
 intro:'Colorful houses are stacked up the hill like building blocks. A local resident will point you toward the viewpoint, but you have to follow the directions on foot.',
 props:['house','house','postcard','house'],
 dialogue:[
  BTURN('어디를 찾으세요?','eodireul chajeuseyo?','What are you looking for?','Say you are looking for the viewpoint.',[
   ['전망대를 찾고 있어요.','jeonmangdaereul chatgo isseoyo.','I am looking for the viewpoint.'],
   ['김밥 주세요.','gimbap juseyo.','Gimbap, please.','That orders food. Say what place you are looking for.'],
   ['서울에 가고 싶어요.','seoure gago sipeoyo.','I want to go to Seoul.','You are already in Busan! Say you want the viewpoint (전망대).']]),
  BTURN('저기 파란 집이 보이세요?','jeogi paran jibi boiseyo?','Can you see the blue house over there?','Say yes, you can see it.',[
   ['네, 보여요.','ne, boyeoyo.','Yes, I can see it.'],
   ['두 명이에요.','du myeongieyo.','There are two of us.','That answers "how many people". The question was about seeing the house.'],
   ['카드로 할게요.','kadeuro halgeyo.','I will pay by card.','That is about payment. Say you can see the house (보여요).']]),
  BTURN('파란 집에서 오른쪽으로 가세요.','paran jibeseo oreunjjogeuro gaseyo.','Go right from the blue house.','Confirm the direction.',[
   ['오른쪽이요?','oreunjjogiyo?','To the right?'],
   ['왼쪽이요?','oenjjogiyo?','To the left?','The villager said right (오른쪽), not left (왼쪽).'],
   ['뒤쪽이요?','dwijjogiyo?','Behind?','The villager said right (오른쪽), not behind (뒤쪽).']])],
 vocabulary:[BW('왼쪽','oenjjok','left',['the left','left side']),BW('오른쪽','oreunjjok','right',['the right','right side']),BW('직진','jikjin','straight ahead',['straight','go straight','straight on']),
  BW('앞','ap','front',['in front']),BW('뒤','dwi','back',['behind','rear']),BW('계단','gyedan','stairs',['steps','staircase']),BW('골목','golmok','alley',['lane','alleyway','narrow street']),
  BW('전망대','jeonmangdae','viewpoint',['observatory','lookout','observation deck','viewing platform'])],
 miniGameType:'alleyWalk',miniGameTitle:'ALLEY ADVENTURE',
 miniGameConfig:{
  /* # wall, . path, S start, H blue house, F cafe, K souvenir shop, T stairs, V viewpoint; row 0 is the top (north) */
  map:['#########','######V##','######.##','######T##','######T##','###.##.##','###.##...','##H....F#','###.##.##','###.##.##','###.....##','###.##.##','###S#####'],
  /* checkpoints: reaching [c,r] advances to the next instruction. leg = tiles that count as "on the right way" for that instruction */
  steps:[
   {ko:'파란 집까지 직진하세요.',rom:'paran jipkkaji jikjinhaseyo.',en:'Go straight to the blue house.',at:[3,7],label:'BLUE HOUSE'},
   {ko:'파란 집에서 오른쪽으로 가세요.',rom:'paran jibeseo oreunjjogeuro gaseyo.',en:'Go right from the blue house.',at:[6,7],label:'CAFE'},
   {ko:'카페 앞에서 왼쪽으로 가세요.',rom:'kape apeseo oenjjogeuro gaseyo.',en:'Turn left at the front of the cafe.',at:[6,5],label:'STAIRS'},
   {ko:'계단을 올라가세요.',rom:'gyedaneul ollagaseyo.',en:'Go up the stairs.',at:[6,3],label:'TOP OF STAIRS'},
   {ko:'전망대에 도착하세요.',rom:'jeonmangdaee dochakhaseyo.',en:'Arrive at the viewpoint.',at:[6,1],label:'VIEWPOINT'}],
  start:[3,12],failMsg:'Oops! Try listening again.'},
 reward:{item:'postcard_house',label:'Colorful House Postcard'},stampId:'busan_04',stampIcon:'house'},

{id:'huinnyeoul',stop:5,nameKo:'흰여울문화마을',nameEn:'Huinnyeoul Culture Village',romanization:'Huinnyeoul Munhwa Maeul',backgroundKey:'huinnyeoul',npcKey:'shopStaff',difficulty:2,
 blurb:'Order drinks at a cafe with a view of the sea.',mission:'Order drinks at the seaside cafe.',
 intro:'White houses, a winding path and the blue sea right beside you. A small cafe on the cliff path serves drinks with a view. Order in Korean!',
 props:['coffee','tea','coffee','juice'],
 dialogue:[
  BTURN('어서 오세요. 뭐 드릴까요?','eoseo oseyo. mwo deurilkkayo?','Welcome! What can I get you?','Order two americanos.',[
   ['아메리카노 두 잔 주세요.','amerikano du jan juseyo.','Two americanos, please.'],
   ['아메리카노 한 잔 주세요.','amerikano han jan juseyo.','One americano, please.','That orders ONE cup (한 잔). Your goal is two (두 잔).'],
   ['오렌지 주스 두 잔 주세요.','orenji juseu du jan juseyo.','Two orange juices, please.','That is the wrong drink. You want americano (아메리카노).']]),
  BTURN('여기서 드실 거예요?','yeogiseo deusil geoyeyo?','Will you drink it here?','Say you will drink it here.',[
   ['네, 여기서 마실게요.','ne, yeogiseo masilgeyo.','Yes, I will drink it here.'],
   ['아니요, 포장해 주세요.','aniyo, pojanghae juseyo.','No, to go please.','That asks for takeaway (포장). You want to stay here.'],
   ['취소해 주세요.','chwisohae juseyo.','Please cancel it.','That cancels your order.']]),
  BTURN('바다가 보이는 자리가 좋으세요?','badaga boineun jariga joeuseyo?','Would you like a seat with a sea view?','Say yes, a sea-side seat please.',[
   ['네, 바다 쪽으로 주세요.','ne, bada jjogeuro juseyo.','Yes, the sea side please.'],
   ['아니요, 괜찮아요.','aniyo, gwaenchanayo.','No, it is okay.','That refuses the sea view. You want the sea-side seat (바다 쪽).'],
   ['카드로 할게요.','kadeuro halgeyo.','I will pay by card.','That is about payment. Say yes to the sea view.']])],
 vocabulary:[BW('커피','keopi','coffee',['americano','a coffee']),BW('주스','juseu','juice',['a juice']),BW('차','cha','tea',['green tea']),BW('잔','jan','cup (counter for drinks)',['cup','glass','a cup','counter for drinks']),
  BW('바다','bada','sea',['ocean','the sea']),BW('산책','sanchaek','walk',['stroll','a walk','take a walk']),BW('시원하다','siwonhada','cool and refreshing',['cool','refreshing','cold','refreshing and cool']),BW('따뜻하다','ttatteuthada','warm',['warm and cozy','hot','cozy'])],
 miniGameType:'streetFood',miniGameTitle:'SEASIDE CAFE',
 miniGameConfig:{
  items:[{id:'coffee',ko:'아메리카노',rom:'amerikano',en:'Americano'},{id:'latte',ko:'카페라테',rom:'kape rate',en:'Cafe latte'},{id:'juice',ko:'오렌지 주스',rom:'orenji juseu',en:'Orange juice'},{id:'tea',ko:'녹차',rom:'nokcha',en:'Green tea'},{id:'smoothie',ko:'딸기 스무디',rom:'ttalgi seumudi',en:'Strawberry smoothie'}],
  counter:{ko:'잔',rom:'jan'},
  orders:[{coffee:2,tea:1},{latte:1,juice:2},{smoothie:2,coffee:1},{tea:2,latte:1}]},
 reward:{item:'cafe_coupon',label:'Seaside Cafe Coupon'},stampId:'busan_05',stampIcon:'coffee'},

{id:'haeundae',stop:6,nameKo:'해운대해수욕장',nameEn:'Haeundae Beach',romanization:'Haeundae Haesuyokjang',backgroundKey:'haeundae',npcKey:'rentalStaff',difficulty:1,
 blurb:'Rent a parasol and a swimming tube at Korea\'s most famous beach.',mission:'Rent a parasol and a swimming tube.',
 intro:'Blue sea, white sand and tall buildings behind the beach. Seagulls fly overhead. Visit the rental shop and get ready for a beach day!',
 props:['parasol','tube','towel','hat'],
 dialogue:[
  BTURN('무엇을 빌리시겠어요?','mueoseul billisigesseoyo?','What would you like to rent?','Say you want to rent a parasol.',[
   ['파라솔을 빌리고 싶어요.','parasoreul billigo sipeoyo.','I want to rent a parasol.'],
   ['기차표를 사고 싶어요.','gichapyoreul sago sipeoyo.','I want to buy a train ticket.','That buys a train ticket. This is a beach rental shop.'],
   ['커피를 마시고 싶어요.','keopireul masigo sipeoyo.','I want to drink coffee.','That is about coffee. You want to rent a parasol (파라솔).']]),
  BTURN('튜브도 필요하세요?','tyubeudo piryohaseyo?','Do you need a swimming tube too?','Say yes, you want one.',[
   ['네, 하나 주세요.','ne, hana juseyo.','Yes, one please.'],
   ['아니요, 괜찮아요.','aniyo, gwaenchanayo.','No, it is okay.','That says no thanks. Your mission includes a swimming tube.'],
   ['세 개 주세요.','se gae juseyo.','Three, please.','That asks for THREE. You need one tube.']]),
  BTURN('몇 시간 동안 빌리실 거예요?','myeot sigan dongan billisil geoyeyo?','For how many hours will you rent them?','Rent the items for two hours.',[
   ['두 시간이요.','du siganiyo.','Two hours.'],
   ['한 시간이요.','han siganiyo.','One hour.','That is ONE hour (한 시간). You want two (두 시간).'],
   ['세 시간이요.','se siganiyo.','Three hours.','That is THREE hours (세 시간). You want two (두 시간).']])],
 vocabulary:[BW('바다','bada','sea',['ocean']),BW('해변','haebyeon','beach',['seashore','shore']),BW('파라솔','parasol','beach umbrella',['parasol','umbrella','sun umbrella']),
  BW('튜브','tyubeu','swimming tube',['tube','swim ring','float','inner tube','swimming ring']),BW('수건','sugeon','towel'),BW('모자','moja','hat',['cap']),
  BW('빌리다','billida','to rent',['rent','borrow','hire']),BW('필요하다','piryohada','to need',['need','necessary'])],
 miniGameType:'beachRental',miniGameTitle:'BEACH DAY',
 miniGameConfig:{
  items:[{id:'parasol',ko:'파라솔',rom:'parasol',en:'Beach umbrella'},{id:'tube',ko:'튜브',rom:'tyubeu',en:'Swimming tube'},{id:'towel',ko:'수건',rom:'sugeon',en:'Towel'},{id:'mat',ko:'돗자리',rom:'dotjari',en:'Beach mat'},{id:'glasses',ko:'선글라스',rom:'seongeullaseu',en:'Sunglasses'},{id:'hat',ko:'모자',rom:'moja',en:'Hat'}],
  zones:{sand:{ko:'모래',en:'the sand'},hero:{ko:'나',en:'you'},mat:{ko:'돗자리',en:'the mat'}},
  variants:[
   [{item:'parasol',zone:'sand',ko:'파라솔을 놓아 주세요.',rom:'parasoreul noa juseyo.',en:'Please set up the parasol.'},
    {item:'tube',zone:'hero',ko:'튜브를 가져오세요.',rom:'tyubeureul gajyeooseyo.',en:'Please bring the swimming tube.'},
    {item:'towel',zone:'mat',ko:'수건을 돗자리 위에 놓아 주세요.',rom:'sugeoneul dotjari wie noa juseyo.',en:'Please put the towel on the mat.'}],
   [{item:'mat',zone:'sand',ko:'돗자리를 놓아 주세요.',rom:'dotjarireul noa juseyo.',en:'Please lay down the mat.'},
    {item:'hat',zone:'hero',ko:'모자를 가져오세요.',rom:'mojareul gajyeooseyo.',en:'Please bring the hat.'},
    {item:'glasses',zone:'mat',ko:'선글라스를 돗자리 위에 놓아 주세요.',rom:'seongeullaseureul dotjari wie noa juseyo.',en:'Please put the sunglasses on the mat.'}]]},
 reward:{item:'summer_hat',label:'Summer Hat Collectible'},stampId:'busan_07',stampIcon:'parasol'},

{id:'cheongsapo',stop:7,nameKo:'청사포',nameEn:'Cheongsapo Sky Capsule',romanization:'Cheongsapo',backgroundKey:'cheongsapo',npcKey:'capsuleStaff',difficulty:2,
 blurb:'Check your reservation and board the right sky capsule.',mission:'Find your reservation and board the correct capsule.',
 intro:'Colorful sky capsules roll along the coast above the sea and the old railway. Check your reservation ticket and board the right one.',
 props:['capsule','lighthouse','capsule','sign'],
 dialogue:[
  BTURN('예약하셨어요?','yeyakhasyeosseoyo?','Did you make a reservation?','Confirm your reservation.',[
   ['네, 예약했어요.','ne, yeyakhaesseoyo.','Yes, I made a reservation.'],
   ['아니요, 안 했어요.','aniyo, an haesseoyo.','No, I did not.','That says you have no reservation. Your mission is to confirm that you do.'],
   ['취소하고 싶어요.','chwisohago sipeoyo.','I want to cancel.','That cancels a reservation. You want to confirm it.']]),
  BTURN('몇 시에 예약하셨어요?','myeot sie yeyakhasyeosseoyo?','What time did you reserve?','Your reservation is at 3 PM.',[
   ['오후 세 시요.','ohu se siyo.','3 PM.'],
   ['오후 두 시요.','ohu du siyo.','2 PM.','That is 2 PM (두 시). Your reservation is at three (세 시).'],
   ['오전 세 시요.','ojeon se siyo.','3 AM.','오전 means AM. Your reservation is 3 PM (오후).']]),
  BTURN('미포까지 가시나요?','mipokkaji gasinayo?','Are you going to Mipo?','Say yes, you are going to Mipo.',[
   ['네, 미포까지 가요.','ne, mipokkaji gayo.','Yes, I am going to Mipo.'],
   ['아니요, 서울까지 가요.','aniyo, seoulkkaji gayo.','No, I am going to Seoul.','Seoul is far away! Your ride goes to Mipo.'],
   ['아니요, 부산역까지 가요.','aniyo, busanyeokkkaji gayo.','No, I am going to Busan Station.','That says Busan Station. Your ride goes to Mipo.']])],
 vocabulary:[BW('예약','yeyak','reservation',['booking','reserve']),BW('시간','sigan','time'),BW('오전','ojeon','AM',['morning','a.m.','am']),BW('오후','ohu','PM',['afternoon','p.m.','pm']),
  BW('출발','chulbal','departure',['depart','leaving','leave']),BW('도착','dochak','arrival',['arrive']),BW('기다리다','gidarida','to wait',['wait']),BW('타다','tada','to ride',['ride','board','to board','get on','take'])],
 miniGameType:'skyCapsule',miniGameTitle:'CATCH YOUR CAPSULE',
 miniGameConfig:{
  capsules:[{id:'A',time:'오후 2시',timeEn:'2 PM',to:'미포',toEn:'Mipo',color:'#e8552b'},{id:'B',time:'오후 3시',timeEn:'3 PM',to:'미포',toEn:'Mipo',color:'#3fa9f5'},{id:'C',time:'오후 3시',timeEn:'3 PM',to:'청사포',toEn:'Cheongsapo',color:'#ffd35c'},{id:'D',time:'오후 4시',timeEn:'4 PM',to:'미포',toEn:'Mipo',color:'#4fae6a'}],
  rounds:[{from:'청사포',to:'미포',time:'오후 3시',timeEn:'3 PM',people:2,answer:'B'},{from:'청사포',to:'미포',time:'오후 4시',timeEn:'4 PM',people:3,answer:'D'}],
  note:'Practice timetable for learning. It is not the real schedule.'},
 reward:{item:'postcard_capsule',label:'Sky Capsule Postcard'},stampId:'busan_08',stampIcon:'capsule'},

{id:'yonggungsa',stop:8,nameKo:'해동용궁사',nameEn:'Haedong Yonggungsa Temple',romanization:'Haedong Yonggungsa',backgroundKey:'yonggungsa',npcKey:'guide',difficulty:2,
 blurb:'Read Korean signs and explore a seaside temple respectfully.',mission:'Understand Korean signs and explore respectfully.',
 intro:'A temple on the rocks above the sea, with tiled roofs, stone steps and lanterns. Read the signs and behave kindly while you explore.',
 props:['lantern','lotus','lantern','sign'],
 dialogue:[
  BTURN('무엇을 도와드릴까요?','mueoseul dowadeurilkkayo?','How can I help you?','Ask where the entrance is.',[
   ['입구가 어디예요?','ipguga eodiyeyo?','Where is the entrance?'],
   ['얼마예요?','eolmayeyo?','How much is it?','That asks for a price. You want to know where the entrance is.'],
   ['포장해 주세요.','pojanghae juseyo.','Takeaway, please.','That is a food order. Ask where the entrance (입구) is.']]),
  BTURN('이곳에서는 조용히 해 주세요.','igoseseoneun joyonghi hae juseyo.','Please be quiet here.','Respond politely.',[
   ['네, 알겠습니다.','ne, algesseumnida.','Yes, I understand.'],
   ['더 크게 말할게요.','deo keuge malhalgeyo.','I will speak louder.','That would be louder, not quieter. Agree politely instead.'],
   ['노래를 부를게요.','noraereul bureulgeyo.','I will sing a song.','Singing is not quiet! Respond politely with 알겠습니다.']]),
  BTURN('궁금한 게 있으세요?','gunggeumhan ge isseuseyo?','Do you have any questions?','Ask whether taking photos is allowed.',[
   ['사진을 찍어도 돼요?','sajineul jjigeodo dwaeyo?','May I take photos?'],
   ['담배를 피워도 돼요?','dambaereul piwodo dwaeyo?','May I smoke?','That asks about smoking. You want to ask about photos (사진).'],
   ['표 두 장 주세요.','pyo du jang juseyo.','Two tickets, please.','That buys tickets. Ask about photos (사진) instead.']])],
 vocabulary:[BW('입구','ipgu','entrance',['entry']),BW('출구','chulgu','exit',['way out']),BW('금지','geumji','prohibited',['forbidden','banned','prohibition','not allowed','ban','no']),
  BW('사진','sajin','photo',['picture','photograph']),BW('신발','sinbal','shoes'),BW('조용히','joyonghi','quietly',['silently','quiet','softly']),BW('벗다','beotda','to take off',['take off','remove','to remove']),
  BW('들어가다','deureogada','to enter',['enter','go in','to go in','come in'])],
 miniGameType:'signQuiz',miniGameTitle:'READ THE SIGNS',
 miniGameConfig:{
  total:5,
  signs:[
   {id:'nophoto',ko:'사진 촬영 금지',rom:'sajin chwaryeong geumji',en:'No photography',icon:'nocam',q:'What should you do?',opts:['Put your camera away.','Take a photo.','Buy a ticket.'],act:'Put your camera away.',why:'사진 촬영 금지 means "No photography". Take a photo would break the rule.'},
   {id:'noenter',ko:'출입 금지',rom:'churip geumji',en:'No entry',icon:'noenter',q:'What should you do?',opts:['Do not go in.','Walk in.','Take off your shoes.'],act:'Do not go in.',why:'출입 금지 means "No entry".'},
   {id:'quiet',ko:'조용히 해 주세요',rom:'joyonghi hae juseyo',en:'Please be quiet',icon:'shh',q:'What should you do?',opts:['Speak quietly.','Sing loudly.','Take photos.'],act:'Speak quietly.',why:'조용히 해 주세요 means "Please be quiet".'},
   {id:'shoes',ko:'신발을 벗어 주세요',rom:'sinbareul beoseo juseyo',en:'Please take off your shoes',icon:'shoe',q:'What should you do?',opts:['Take off your shoes.','Put on your shoes.','Throw away trash.'],act:'Take off your shoes.',why:'신발을 벗어 주세요 means "Please take off your shoes".'},
   {id:'trash',ko:'쓰레기를 버리지 마세요',rom:'sseuregireul beoriji maseyo',en:'Do not litter',icon:'bin',q:'What should you do?',opts:['Take your trash with you.','Drop it on the ground.','Leave it here.'],act:'Take your trash with you.',why:'쓰레기를 버리지 마세요 means "Do not throw away trash (here)".'},
   {id:'in',ko:'입구',rom:'ipgu',en:'Entrance',icon:'arrowin',q:'What does this sign show?',opts:['Where to go in.','Where to leave.','Where to buy tickets.'],act:'Where to go in.',why:'입구 means "Entrance".'},
   {id:'out',ko:'출구',rom:'chulgu',en:'Exit',icon:'arrowout',q:'What does this sign show?',opts:['Where to leave.','Where to go in.','Where to take photos.'],act:'Where to leave.',why:'출구 means "Exit".'}],
  note:'Practice signs for learning. Real rules can differ at each place, so always follow the signs you see.'},
 reward:{item:'lotus_lantern',label:'Lotus Lantern Collectible'},stampId:'busan_09',stampIcon:'lotus'},

{id:'gwangalli',stop:9,nameKo:'광안리해수욕장',nameEn:'Gwangalli Beach',romanization:'Gwangalli Haesuyokjang',backgroundKey:'gwangalli',npcKey:'walker',difficulty:3,
 blurb:'Ask a stranger politely to take your photo with Gwangandaegyo Bridge.',mission:'Ask someone to take a photo of you.',
 intro:'The sun is setting over Gwangalli Beach and the bridge lights are coming on. Ask a stranger to take a memory photo of you!',
 props:['bridge','lantern','bridge','sign'],
 dialogue:[
  BTURN('네?','ne?','Yes? (The stranger turns around.)','Politely get someone\'s attention.',[
   ['저기요, 잠시만요.','jeogiyo, jamsimanyo.','Excuse me, just a moment.'],
   ['얼마예요?','eolmayeyo?','How much is it?','That asks for a price. To get attention, say 저기요.'],
   ['계산해 주세요.','gyesanhae juseyo.','Check, please.','That asks for a bill at a restaurant. Say 저기요 to get attention.']]),
  BTURN('네, 무슨 일이세요?','ne, museun irisaeyo?','Yes, what is it?','Ask for a photo.',[
   ['사진 좀 찍어 주실 수 있어요?','sajin jom jjigeo jusil su isseoyo?','Could you take a photo of me?'],
   ['메뉴판 주세요.','menyupan juseyo.','Menu, please.','That asks for a menu. Ask for a photo (사진).'],
   ['지하철역이 어디예요?','jihacheolyeogi eodiyeyo?','Where is the subway station?','That asks for directions. Ask for a photo (사진).']]),
  BTURN('네! 어디에서 찍어 드릴까요?','ne! eodieseo jjigeo deurilkkayo?','Sure! Where should I take it?','Ask for the bridge to appear in the background.',[
   ['다리가 보이게 찍어 주세요.','dariga boige jjigeo juseyo.','Please take it so the bridge shows.'],
   ['바닥만 찍어 주세요.','badakman jjigeo juseyo.','Please take only the ground.','That asks for a photo of the ground. You want the bridge in the background.'],
   ['다리를 가려 주세요.','darireul garyeo juseyo.','Please hide the bridge.','That asks to hide the bridge. You want the bridge to show (보이게).']])],
 vocabulary:[BW('사진','sajin','photo',['picture','photograph']),BW('찍다','jjikda','to take a photo',['take a photo','take a picture','to take a picture','shoot','take','to take']),BW('웃다','utda','to smile',['smile','laugh','to laugh']),
  BW('다리','dari','bridge',['leg']),BW('바다','bada','sea',['ocean']),BW('조금','jogeum','a little',['little','a bit','slightly','bit','a little bit']),
  BW('잠시만요','jamsimanyo','excuse me',['just a moment','one moment','wait a moment','hold on','just a minute']),BW('감사합니다','gamsahamnida','thank you',['thanks'])],
 miniGameType:'photoMission',miniGameTitle:'PERFECT PHOTO',
 miniGameConfig:{
  cols:11,rows:7,
  routes:[
   {start:[6,4],moves:[{dx:-1,dy:0,ko:'조금 왼쪽으로 가세요.',rom:'jogeum oenjjogeuro gaseyo.',en:'Go a little to the left.'},{dx:2,dy:0,ko:'오른쪽으로 두 걸음 가세요.',rom:'oreunjjogeuro du georeum gaseyo.',en:'Go two steps to the right.'},{dx:0,dy:-1,ko:'조금 뒤로 가세요.',rom:'jogeum dwiro gaseyo.',en:'Step back a little (away from the camera).'}]},
   {start:[4,4],moves:[{dx:2,dy:0,ko:'오른쪽으로 두 걸음 가세요.',rom:'oreunjjogeuro du georeum gaseyo.',en:'Go two steps to the right.'},{dx:-1,dy:0,ko:'조금 왼쪽으로 가세요.',rom:'jogeum oenjjogeuro gaseyo.',en:'Go a little to the left.'},{dx:0,dy:-1,ko:'조금 뒤로 가세요.',rom:'jogeum dwiro gaseyo.',en:'Step back a little (away from the camera).'}]}],
  stopLine:{ko:'거기서 멈추세요.',rom:'geogiseo meomchuseyo.',en:'Stop right there.'},
  smileLine:{ko:'웃어 주세요!',rom:'useo juseyo!',en:'Please smile!'}},
 reward:{item:'memory_photo',label:'Busan Memory Photo + BUSAN EXPLORER title'},stampId:'busan_10',stampIcon:'bridge'}
];

/* ---------- build the Word Rush / MODES entry (old 3-stop Busan route is replaced, not duplicated) ---------- */
function busanMode(){
  const COL=['#4caf50','#3fa9f5','#9b59d0','#ff7a00','#e53935'];
  return {id:'realbusan',travel:true,region:'busan',name:'BUSAN ADVENTURE',sub:'TRAVEL BUSAN',en:'Explore Busan. Speak Korean. Make memories.',
    desc:'부산의 10곳을 여행하며 한국어로 말해 보세요.',icon:{spr:'bag'},routeTitle:'BUSAN · 부산',
    levels:BUSAN_STAGES.map((s,i)=>({name:s.nameKo,en:s.mission,place:s.nameEn,stars:s.difficulty,fall:11-(i>3?1:0)-(i>7?1:0),color:COL[i%5],
      words:s.vocabulary,badge:['STOP',s.stop],busanId:s.id,station:null}))};
}
