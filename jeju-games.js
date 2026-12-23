/* TRAVEL JEJU (ISLAND STORIES): 8곳의 체험 미니게임 · 제주어 30장 카드 · JEJU LANGUAGE QUEST · 기념품 9종 · 엔딩.
   busan-core/flow/games(B), seoul-games(S), seoul-stops(seoulSeq 엔진 + B.seoulKinds)와 seoul-ddakji(S.jejuItems) 위에서 동작한다.
   ※ 한국어 문장·로마자·영어는 AI가 작성한 교육 콘텐츠이며 원어민/제주어 전문가 검수 전입니다. 로마자는 발음 보조용(공식 표기 아님).
   ※ 가격·일정·지도·표지판은 교육용 가상 설정입니다. 제주어 표현은 사전/미디어/블로그 출처를 카드에 표시하며 새 문장을 만들지 않았습니다. */
(function(){
'use strict';
const B=window.BUSAN,S=window.SEOUL;if(!B||!S||!B.seoulKinds)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=B.esc,hear=(k,s)=>B.say(k,s);
const J=window.JEJU={};
const jget=B.jget,jset=B.jset;

/* ---------- pixel icons (16x16, same renderer as BUSAN.icon) ---------- */
{const N='#0b1e4a',W='#fff',CR='#fff3d9',RD='#e0503c',OR='#f28c28',YL='#ffd23f',BL='#3f7fd0',LB='#9ccaf0',GN='#3a9a5a',BR='#8a5a30',GY='#9aa4b8',DK='#3a3a44',TN='#e0a040',SD='#f2d28a',LG='#b8d98a',BK='#2b2b33',PK='#f4a6c0',LV='#e8552b';
Object.assign(B.icons,{
 j_key:f=>{f(2,2,5,5,YL);f(3,3,3,3,'#fff3d9');f(6,6,7,2,YL);f(10,8,2,3,YL);f(12,8,1,2,YL)},
 j_car:f=>{f(2,4,10,4,RD);f(4,2,6,3,LB);f(1,7,12,3,RD);f(3,10,3,3,DK);f(9,10,3,3,DK)},
 j_scar:f=>{f(3,4,8,4,BL);f(4,2,5,3,LB);f(2,7,10,3,BL);f(3,10,3,3,DK);f(8,10,3,3,DK)},
 j_suv:f=>{f(1,3,12,6,GN);f(2,2,9,3,LB);f(1,8,12,2,GN);f(2,10,3,3,DK);f(9,10,3,3,DK)},
 j_bus:f=>{f(1,2,12,9,YL);f(2,3,10,3,LB);f(1,7,12,1,OR);f(2,11,3,2,DK);f(9,11,3,2,DK)},
 j_cal:f=>{f(1,2,12,11,W);f(1,2,12,3,RD);f(3,7,2,2,GY);f(6,7,2,2,GY);f(9,7,2,2,GY);f(3,10,2,2,GY);f(4,0,1,3,DK);f(9,0,1,3,DK)},
 j_tang:f=>{f(3,4,8,8,OR);f(2,5,10,6,OR);f(4,5,2,2,YL);f(6,1,3,3,GN);f(7,3,1,2,BR)},
 j_halla:f=>{f(3,5,8,7,OR);f(2,6,10,5,OR);f(5,2,4,4,OR);f(6,0,2,2,GN);f(4,6,2,2,YL)},
 j_dessert:f=>{f(3,3,8,3,PK);f(2,6,10,6,TN);f(4,2,2,2,RD);f(4,8,2,1,CR);f(8,9,2,1,CR)},
 j_clock:f=>{f(2,2,10,10,W);f(3,1,8,12,W);f(7,3,1,5,DK);f(7,7,4,1,DK)},
 j_jacket:f=>{f(3,2,8,10,BL);f(0,3,3,7,BL);f(11,3,3,7,BL);f(6,2,2,10,LB);f(5,5,1,1,W)},
 j_swim:f=>{f(3,3,3,6,RD);f(8,3,3,6,RD);f(3,3,8,2,RD);f(5,9,4,2,RD)},
 j_sandal:f=>{f(2,7,10,3,BR);f(4,4,2,3,YL);f(8,4,2,3,YL);f(2,10,10,1,DK)},
 j_canola:f=>{f(6,6,2,7,GN);f(5,2,4,4,YL);f(3,4,4,3,YL);f(8,4,4,3,YL);f(6,3,2,2,OR);f(1,9,4,3,YL);f(9,9,4,3,YL)},
 j_ferry:f=>{f(2,7,10,4,W);f(3,4,8,3,LB);f(6,1,2,3,RD);f(0,11,14,3,BL);f(1,10,12,1,DK)},
 j_bike:f=>{f(1,8,4,4,DK);f(2,9,2,2,W);f(9,8,4,4,DK);f(10,9,2,2,W);f(4,5,6,2,RD);f(6,3,2,3,GY);f(9,4,2,1,GY)},
 j_icecream:f=>{f(4,1,6,6,CR);f(3,3,8,3,PK);f(5,7,4,6,TN);f(6,8,1,1,BR);f(7,10,1,1,BR)},
 j_lighthouse:f=>{f(5,4,4,9,W);f(5,6,4,2,RD);f(5,9,4,2,RD);f(4,2,6,2,DK);f(6,0,2,2,YL)},
 j_beach:f=>{f(0,9,14,4,SD);f(0,6,14,3,BL);f(8,0,3,3,YL);f(2,2,1,5,BR);f(0,1,5,2,GN)},
 j_plane:f=>{f(6,1,2,11,W);f(1,5,12,2,W);f(4,11,6,2,W);f(6,0,2,2,GY)},
 j_shop:f=>{f(1,5,12,8,SD);f(0,3,14,3,RD);f(2,8,3,5,BR);f(7,8,5,3,LB)},
 j_mount:f=>{f(6,2,2,2,GY);f(4,4,6,3,GN);f(2,7,10,3,GN);f(0,10,14,3,BR)},
 j_wall:f=>{f(0,4,14,9,GY);f(0,4,4,3,'#7e8794');f(5,4,4,3,'#c1c8d3');f(10,4,4,3,'#7e8794');f(2,8,4,4,'#c1c8d3');f(7,8,4,4,'#7e8794');f(12,8,2,4,'#c1c8d3')},
 j_thatch:f=>{f(6,0,2,2,TN);f(4,2,6,2,TN);f(2,4,10,2,TN);f(0,6,14,3,TN);f(1,7,2,1,BR);f(6,8,2,1,BR);f(10,7,2,1,BR);f(2,9,10,4,CR)},
 j_gate:f=>{f(1,1,2,12,BR);f(11,1,2,12,BR);f(3,3,8,1,BR);f(3,6,8,1,BR);f(3,9,8,1,BR)},
 j_pillar:f=>{f(3,0,8,2,BR);f(5,2,4,11,'#a07040');f(4,12,6,1,DK)},
 j_door:f=>{f(2,1,10,12,BR);f(3,2,8,10,'#a07040');f(9,7,1,2,YL)},
 j_harubang:f=>{f(3,1,8,2,DK);f(2,3,10,8,GY);f(4,5,2,2,DK);f(8,5,2,2,DK);f(6,7,2,3,'#7e8794');f(3,11,8,2,GY)},
 j_waterfall:f=>{f(0,0,14,5,GN);f(3,3,8,1,GN);f(5,3,4,9,LB);f(6,4,2,8,W);f(2,11,10,3,BL)},
 j_lava:f=>{f(1,3,12,3,RD);f(0,6,14,4,OR);f(3,10,8,3,YL);f(4,1,2,2,RD);f(9,2,2,2,OR)},
 j_volcano:f=>{f(5,3,4,2,GY);f(3,5,8,3,BR);f(1,8,12,5,BR);f(5,0,1,3,RD);f(8,1,1,2,OR);f(6,1,2,2,YL)},
 j_basalt:f=>{f(2,6,4,6,DK);f(6,3,4,9,'#4a4a55');f(10,7,3,5,DK);f(3,5,2,1,GY);f(7,2,2,1,GY);f(11,6,1,1,GY)},
 j_float:f=>{f(2,3,10,9,OR);f(1,5,12,5,OR);f(3,5,8,1,'#ffd9a0');f(3,8,8,1,'#ffd9a0');f(6,3,1,9,'#ffd9a0');f(5,12,4,2,GN)},
 j_abalone:f=>{f(2,5,10,6,'#8a8f98');f(1,6,12,4,'#8a8f98');f(3,6,3,2,'#c1c8d3');f(8,7,3,2,'#c1c8d3');f(6,5,1,1,DK)},
 j_shell:f=>{f(4,3,6,9,TN);f(3,5,8,6,TN);f(5,1,4,3,BR);f(5,5,4,1,BR);f(4,8,6,1,BR);f(7,12,3,1,SD)},
 j_urchin:f=>{f(4,4,6,6,'#5a3a66');f(1,7,12,1,'#5a3a66');f(7,1,1,12,'#5a3a66');f(2,3,1,1,'#5a3a66');f(11,3,1,1,'#5a3a66');f(2,10,1,1,'#5a3a66');f(11,10,1,1,'#5a3a66')},
 j_octopus:f=>{f(4,2,6,6,RD);f(3,4,8,4,RD);f(5,4,1,1,W);f(8,4,1,1,W);f(2,8,2,4,RD);f(5,8,2,5,RD);f(8,8,2,5,RD);f(11,8,2,4,RD)},
 j_seaweed:f=>{f(2,2,2,10,'#2f6a45');f(5,4,2,9,GN);f(8,1,2,11,'#2f6a45');f(11,3,2,9,GN)},
 j_umbrella:f=>{f(2,2,10,3,PK);f(1,4,12,2,RD);f(6,5,2,7,BR);f(5,11,3,2,BR)},
 j_bicycle:f=>{f(1,8,4,4,DK);f(2,9,2,2,W);f(9,8,4,4,DK);f(10,9,2,2,W);f(4,5,6,2,BL);f(6,3,2,3,GY)},
 j_person:f=>{f(5,1,4,4,'#f4c9a0');f(4,0,6,2,DK);f(4,5,6,5,BL);f(4,10,2,3,DK);f(8,10,2,3,DK)},
 j_tree:f=>{f(3,1,8,6,GN);f(1,4,12,4,GN);f(6,8,2,5,BR)},
 j_sign:f=>{f(2,1,10,6,YL);f(3,2,8,4,'#fff3d9');f(6,7,2,6,BR)},
 j_gift:f=>{f(2,5,10,8,RD);f(1,3,12,3,'#b83030');f(6,3,2,10,YL);f(4,1,3,2,YL);f(7,1,3,2,YL)}
});}
const ic=(n,p)=>B.ico(n,p||48);

/* ---------- souvenirs (9 incl. the hidden Folk Village badge) ---------- */
{const old=S.jejuItems,X=(ko,en,icon,place,desc,expr,extra)=>Object.assign({ko,en,icon,place,desc,expr},extra||{});
S.jejuItems={
 jeju_car_key:X('렌터카 열쇠','Rental Car Key','j_key','Jeju Airport','You checked in at the rental counter and got the keys!',['렌터카를 예약했어요.','renteokareul yeyakhaesseoyo.','I booked a rental car.']),
 jeju_tangerine:X('감귤 바구니','Tangerine Basket','j_tang','Dongmun Market','You shopped for tangerines within your budget.',['먹어 봐도 돼요?','meogeo bwado dwaeyo?','May I try one?']),
 jeju_canola:X('유채꽃','Canola Flowers','j_canola','Seongsan Ilchulbong','You planned your climb and caught the sunrise.',['정상까지 얼마나 걸려요?','jeongsangkkaji eolmana geollyeoyo?','How long does it take to reach the top?']),
 jeju_peanut_icecream:X('땅콩 아이스크림','Peanut Ice Cream','j_icecream','Udo Island','You rode around Udo and finished your route.',['왕복 표 한 장 주세요.','wangbok pyo han jang juseyo.','One round-trip ticket, please.']),
 jeju_harubang:X('미니 돌하르방','Mini Dol Hareubang','j_harubang','Seongeup Folk Village','You built a traditional Jeju house.',['안에 들어가도 돼요?','ane deureogado dwaeyo?','May I go inside?']),
 jeju_waterfall_photo:X('천지연 폴라로이드','Cheonjiyeon Polaroid','camera','Cheonjiyeon Falls','You framed three perfect photos of the waterfall.',['폭포도 같이 나오게 찍어 주세요.','pokpodo gachi naoge jjigeo juseyo.','Please take it so the waterfall is in it too.'],{bg:'assets/bg-jeju.webp'}),
 jeju_basalt:X('현무암 모형','Basalt Model','j_basalt','Jungmun Columnar Cliffs','You learned how lava turned into stone columns.',['이 바위는 어떻게 만들어졌어요?','i bawineun eotteoke mandeureojyeosseoyo?','How was this rock made?']),
 jeju_haenyeo_float:X('해녀 테왁','Haenyeo Float (Tewak)','j_float','Hyeopjae Beach','You helped a haenyeo sort today\'s catch.',['제가 도와 드릴까요?','jega dowa deurilkkayo?','Shall I help you?']),
 jeju_guest_key:X('게스트하우스 열쇠','Guesthouse Key','house','Guesthouse (bonus)','You checked in and asked the staff for help.',['와이파이 비밀번호가 뭐예요?','waipai bimilbeonhoga mwoyeyo?','What is the Wi-Fi password?']),
 jeju_ddakji_king:old.jeju_ddakji_king};
}
const SOUV_N=Object.keys(S.jejuItems).length;

/* ---------- Jeju language collection: 30 cards (A = dictionary, B = media, C = blog) ---------- */
const SRC={A:{tag:'DICTIONARY · JEJUEOWAT',url:''},B:{tag:'CULTURAL EXPRESSION · MEDIA SOURCE',url:'https://www.harpersbazaar.co.kr/article/66891'},C:{tag:'CULTURAL EXPRESSION · BLOG SOURCE',url:'https://medium.com/noorey/jejueo-is-the-native-language-of-jeju-island-in-south-korea-and-the-language-is-full-of-localisms-8cc9645d574e'}};
// [no, jeju, rom, standard ko, english, use, register, type, stage]
const CARDS=[
 [1,'혼저 옵서','honjeo opseo','어서 오세요','Welcome (come right in)','Greeting guests warmly','polite','B',0],
 [2,'어떵','eotteong','어떻게','How','Asking how or in what way','neutral','A',0],
 [3,'마씀(마씸)','maseum (masim)','(높임 표지)','A politeness marker added at the end of a phrase','Makes a sentence polite. Both spellings are used.','polite marker','A',0],
 [4,'하영','hayeong','많이','A lot, many','Talking about amounts','neutral','A',1],
 [5,'하영 줍써','hayeong jupseo','많이 주세요','Please give me a lot','Asking a seller for more','polite','B',1],
 [6,'이거 어떵 폴암수꽈?','igeo eotteong poramsukkwa?','이거 어떻게 파는 거예요?','How do you sell this?','Asking the price of something','polite','B',1],
 [7,'속암수다','sogamsuda','고생 많으십니다','Thank you for your hard work','Thanking someone who works hard','polite','B',1],
 [8,'고맙수다','gomapsuda','고맙습니다','Thank you','Saying thanks','polite','C',1],
 [9,'게메','geme','글쎄(요)','Well… I am not sure','Answering when unsure','casual','A',2],
 [10,'게난','genan','그러니까','So, that is why','Agreeing or continuing a thought','casual','A',2],
 [11,'무사','musa','왜','Why','Asking for a reason','casual','A',2],
 [12,'놀멍','nolmeong','쉬엄쉬엄','At a leisurely pace','Taking it slowly while resting or playing','neutral','A',3],
 [13,'가 줍써','ga jupseo','가 주세요','Please go','Asking someone politely to go','polite request','B',3],
 [14,'지꺼져','jikkeojyeo','신난다','So fun! I am so happy','Showing joy','casual','B',3],
 [15,'바당','badang','바다','Sea','Talking about the ocean','neutral','A',3],
 [16,'할망','halmang','할머니','Grandmother','Calling an older woman','neutral','A',4],
 [17,'하르방','hareubang','할아버지','Grandfather','Calling an older man','neutral','A',4],
 [18,'삼춘','samchun','친삼촌, 외삼촌','Uncle','Means an uncle. Locals also call kind older neighbors this; that is a custom, not the dictionary meaning.','neutral','A',4],
 [19,'왕 방 갑서','wang bang gapseo','와서 보고 가세요','Come and see before you go','Inviting people to look around','polite imperative','B',4],
 [20,'놀멍 봅서','nolmeong bopseo','천천히 보세요','Take your time looking','Telling visitors to look slowly','polite imperative','B',4],
 [21,'조끄티 오라','jokkeuti ora','가까이 와','Come closer','Calling someone near','casual imperative','B',4],
 [22,'또시 꼭 옵서양','ttosi kkok opseoyang','다시 꼭 오세요','Please come again','Saying goodbye to a visitor','polite','B',5],
 [23,'경 하자','gyeong haja','그렇게 하자','Let us do that','Agreeing to a plan','casual','B',5],
 [24,'무사 경핸?','musa gyeonghaen?','왜 그랬어?','Why did you do that?','Asking a friend for a reason','casual','B',6],
 [25,'게난마씸','genanmasim','맞아요','That is right','Agreeing politely','polite','B',6],
 [26,'머 시키잰?','meo sikijaen?','어떤 걸로 주문하세요?','What would you like to order?','Asking an order','neutral','B',7],
 [27,'맛 조꽈?','mat jokkwa?','맛 좋아?','Does it taste good?','Asking if food tastes good','casual','B',7],
 [28,'밥 먹언?','bap meogeon?','밥 먹었어?','Have you eaten?','A caring greeting','casual','B',7],
 [29,'어떵 살아 점수꽈?','eotteong sara jeomsukkwa?','어떻게 살고 계세요?','How have you been living?','Asking how someone is doing','polite','B',7],
 [30,'똘쳐 와','ttolchyeo wa','훔쳐 와','Steal it and bring it (reference only)','Appears in sources; never used in missions or quizzes','casual imperative','B',7]
].map(a=>({id:'jeju_word_'+String(a[0]).padStart(2,'0'),no:a[0],jeju:a[1],rom:a[2],ko:a[3],en:a[4],use:a[5],reg:a[6],type:a[7],stage:a[8]}));
J.CARDS=CARDS;
const A_CARDS=CARDS.filter(c=>c.type==='A');
const STAGE_NAMES=['Jeju Airport','Dongmun Market','Seongsan Ilchulbong','Udo Island','Seongeup Folk Village','Cheonjiyeon Falls','Jungmun Columnar Cliffs','Hyeopjae Beach'];
const KW='kq.jejuWords',KR='kq.jejuLanguageReview',KB='kq.jejuLanguageBadge',KM='kq.jejuMinigames',KL='kq.jejuLearned',KE='kq.jejuEnding';
const got=()=>jget(KW,{});
const gotN=()=>Object.keys(got()).length;
function collect(id){const g=got();if(g[id])return false;g[id]=Date.now();jset(KW,g);return true}
function checkBadge(){const g=got(),all=A_CARDS.every(c=>g[c.id]);if(all&&jget(KB,{}).quiz&&!jget(KB,{}).on){const b=jget(KB,{});b.on=Date.now();jset(KB,b);B.toast&&B.toast('BADGE! JEJU LANGUAGE EXPLORER · 제주어 탐험가');return true}return false}
const NOTICE='Jejueo is the local language of Jeju Island. These expressions may differ from Standard Korean.';

function cardHTML(c,opt){
  opt=opt||{};const s=SRC[c.type];
  return `<div class="jc ${c.type==='A'?'':'media'}"><div class="jc-top"><span class="jc-no">NO.${String(c.no).padStart(2,'0')}</span><span class="jc-reg">${esc(c.reg)}</span></div>
   <div class="jc-j">${esc(c.jeju)}</div><div class="jc-r">${esc(c.rom)}</div>
   <div class="jc-row"><b>STANDARD KOREAN</b><span>${esc(c.ko)}</span></div>
   <div class="jc-row"><b>ENGLISH</b><span>${esc(c.en)}</span></div>
   <div class="jc-row"><b>USE</b><span>${esc(c.use)}</span></div>
   <div class="jc-row"><b>FOUND AT</b><span>${esc(STAGE_NAMES[c.stage])}</span></div>
   <div class="jc-src">${esc(s.tag)}${s.url?` · <a href="${s.url}" target="_blank" rel="noopener">source</a>`:''}<br>REVIEW: NEEDS NATIVE REVIEW</div>
   ${c.no===30?'<div class="jc-warn">Reference only. Do not use this expression.</div>':''}
   ${opt.btns?`<div class="jc-btns"><button class="btn small" data-jc="collect" data-id="${c.id}">COLLECT</button><button class="btn small navy" data-jc="listen" data-ko="${esc(c.ko)}">♪ STANDARD KOREAN</button><button class="btn small navy" disabled>♪ JEJU · COMING SOON</button></div>`:''}</div>`;
}

/* ---------- extra mission kinds for the seoulSeq engine ---------- */
const K=B.seoulKinds;
/* cart: budget shopping with several valid answers */
let cart={};
K.cart={
 html(m){cart={};
  return `<div class="pk-board">${m.board||''}</div><div class="jt-items">${m.items.map(o=>`<div class="jt-it" data-id="${o.id}"><span class="pk-ic">${ic(o.icon,36)}</span><b class="${m.koPrompt?'pk-h':''}">${esc(o.ko)}</b><small class="pk-h">${esc(o.en)}</small><em>${o.price.toLocaleString()}원</em><i class="jt-won">${wonKo(o.price)}</i>
    <div class="jt-q"><button data-g="csub" data-id="${o.id}" aria-label="remove one">−</button><span id="cq-${o.id}">0</span><button data-g="cadd" data-id="${o.id}" aria-label="add one">+</button></div></div>`).join('')}</div>
   <div class="pk-bud" id="ct-bud"></div><div class="bi-btns"><button class="btn small" data-g="ccheck">CHECK BASKET</button><button class="btn small navy" data-g="cclear">CLEAR</button></div>`},
 mount(m){draw(m)},
 click(g,b,api,m){
  if(api.locked())return;const id=b.dataset.id;
  if(g==='cadd'){cart[id]=Math.min(5,(cart[id]||0)+1);const it=m.items.find(x=>x.id===id);hear(it.ko);draw(m)}
  else if(g==='csub'){cart[id]=Math.max(0,(cart[id]||0)-1);draw(m)}
  else if(g==='cclear'){cart={};draw(m);api.fb('Basket cleared.',true)}
  else if(g==='ccheck')check(m,api);
 },
 hint(m,on,api){api.fb(on?m.hint:'',true)}
};
const total=m=>m.items.reduce((a,o)=>a+(cart[o.id]||0)*o.price,0);
function draw(m){
 m.items.forEach(o=>{const e=$('#cq-'+o.id);if(e)e.textContent=cart[o.id]||0;const c=$(`.jt-it[data-id="${o.id}"]`);if(c)c.classList.toggle('has',(cart[o.id]||0)>0)});
 const t=total(m),e=$('#ct-bud');if(e)e.innerHTML=`BUDGET <b>${m.budget.toLocaleString()}</b> · TOTAL <b>${t.toLocaleString()}</b> · CHANGE <b class="${t>m.budget?'neg':''}">${(m.budget-t).toLocaleString()}</b> 원`}
function check(m,api){
 const t=total(m),r=m.rule,n=id=>cart[id]||0;
 if(t===0){api.fb('Your basket is empty. Tap + to add items.',false);return}
 if(t>m.budget){api.miss(null,'Over budget! You only have '+m.budget.toLocaleString()+' won. Remove something.');return}
 if(r.exact){for(const o of m.items){if(n(o.id)!==(r.exact[o.id]||0)){api.miss(null,r.msg||'That is not what the mission asks for. Check each item again.');return}}}
 if(r.min){for(const k in r.min){if(n(k)<r.min[k]){api.miss(null,r.msg);return}}}
 if(r.max&&t>r.max){api.miss(null,r.msg);return}
 $$('.jt-q button,[data-g=ccheck],[data-g=cclear]').forEach(x=>x.disabled=true);
 api.ok(`Good! Total ${t.toLocaleString()} won, change ${(m.budget-t).toLocaleString()} won.`,m.sayOk);
}
/* frame: move a camera frame (drag, arrows, +/-) and press SHOOT */
const SC={P:22,F:55,T:85};let fr={cx:50,w:60};
K.frame={
 html(m){fr={cx:50,w:60};
  return `<div class="fr-scene" id="fr-scene"><i class="fr-sky"></i><i class="fr-fall"></i><span class="fr-p" style="left:${SC.P}%">${ic('j_person',44)}</span><span class="fr-f" style="left:${SC.F}%"></span><span class="fr-t" style="left:${SC.T}%">${ic('j_tree',48)}</span><div class="fr-frame" id="fr-frame"><u></u></div></div>
   <div class="fr-ctl"><button class="btn small navy" data-g="fmove" data-d="-5" aria-label="move frame left">◀</button><button class="btn small navy" data-g="fmove" data-d="5" aria-label="move frame right">▶</button><button class="btn small navy" data-g="fzoom" data-d="in" aria-label="zoom in">＋ CLOSER</button><button class="btn small navy" data-g="fzoom" data-d="out" aria-label="zoom out">－ FARTHER</button></div>
   <div class="bi-btns"><button class="btn" data-g="fshoot">📷 SHOOT</button></div><div class="pk-note">Drag the frame, or use the buttons.</div>`},
 mount(m,api){
  const sc=$('#fr-scene');place();
  const at=e=>{const r=sc.getBoundingClientRect();fr.cx=Math.round(Math.min(100-fr.w/2,Math.max(fr.w/2,(e.clientX-r.left)/r.width*100)));place()};
  let down=false;api.ctx.on(sc,'pointerdown',e=>{down=true;at(e)});api.ctx.on(window,'pointermove',e=>{if(down)at(e)});api.ctx.on(window,'pointerup',()=>{down=false});
 },
 click(g,b,api,m){
  if(api.locked())return;
  if(g==='fmove'){fr.cx=Math.min(100-fr.w/2,Math.max(fr.w/2,fr.cx+(+b.dataset.d)));place()}
  else if(g==='fzoom'){fr.w=b.dataset.d==='in'?40:60;fr.cx=Math.min(100-fr.w/2,Math.max(fr.w/2,fr.cx));place()}
  else if(g==='fshoot'){
   const has=x=>Math.abs(x-fr.cx)<=fr.w/2,c=fr.cx,w=fr.w;let okk=false,msg='';
   if(m.fr==='center'){okk=Math.abs(SC.F-c)<=6;msg='The waterfall should be in the middle of the frame.'}
   else if(m.fr==='left'){okk=has(SC.P)&&has(SC.F)&&SC.P<c-w/6;msg='Put the person on the left side of the photo, and keep the waterfall in it too.'}
   else{okk=w<=40&&has(SC.F)&&has(SC.T);msg='Press CLOSER, then fit both the waterfall and the tree in the frame.'}
   if(okk){$$('[data-g^=f]').forEach(x=>x.disabled=true);api.flash();api.ok(m.okMsg,m.sayOk)}else api.miss(null,msg);
  }
 },
 hint(m,on,api){api.fb(on?m.hint:'',true);const f=$('#fr-frame');f&&f.classList.toggle('hintfr',on)}
};
function place(){const f=$('#fr-frame');if(f){f.style.left=(fr.cx-fr.w/2)+'%';f.style.width=fr.w+'%'}}
/* won helper: 9000 -> 구천 원, 12000 -> 만 이천 원 */
const DG=['','일','이','삼','사','오','육','칠','팔','구'];
const wonKo=n=>{const man=Math.floor(n/10000),th=Math.floor(n%10000/1000),r=[];
  if(man)r.push((man>1?DG[man]:'')+'만');if(th)r.push((th>1?DG[th]:'')+'천');return (r.join(' ')||'영')+' 원'};
const WON_GUIDE='<b>WON GUIDE</b> · 천 원 = 1,000 · 오천 원 = 5,000 · 만 원 = 10,000';
/* pay: hear an amount in Korean, then pay it with bills (icon-only choices) */
let pay={};
const BILLS=[{v:1000,icon:'bill1'},{v:5000,icon:'bill5'},{v:10000,icon:'bill10'}];
K.pay={
 html(m){pay={};return `<div class="pk-board">${WON_GUIDE}</div><div class="jt-bills">${BILLS.map(b=>`<button class="jt-bill" data-g="padd" data-v="${b.v}" aria-label="add a bill">${ic(b.icon,52)}</button>`).join('')}</div>
   <div class="pk-bud" id="pay-tot"></div><div class="jt-paid" id="pay-in"></div><div class="bi-btns"><button class="btn small" data-g="pcheck">PAY</button><button class="btn small navy" data-g="pclear">CLEAR</button></div>`},
 mount(m){drawPay()},
 click(g,b,api,m){
  if(api.locked())return;
  if(g==='padd'){const v=+b.dataset.v,n=Object.values(pay).reduce((a,x)=>a+x,0);if(n<14){pay[v]=(pay[v]||0)+1}drawPay()}
  else if(g==='pclear'){pay={};drawPay();api.fb('Cleared.',true)}
  else if(g==='prm'){const v=+b.dataset.v;pay[v]=Math.max(0,(pay[v]||0)-1);drawPay()}
  else if(g==='pcheck'){const t=payTotal();
   if(t===m.amount){api.ok(`${t.toLocaleString()}원 = ${wonKo(t)}. ${m.tr}`,m.sayOk)}
   else api.miss(null,t>m.amount?'Too much. Listen again for the amount.':'Not enough yet. Listen again for the amount.')}
 },
 hint(m,on,api){api.fb(on?m.hint:'',true)}
};
const payTotal=()=>Object.keys(pay).reduce((a,v)=>a+(+v)*pay[v],0);
function drawPay(){
  const t=$('#pay-tot'),el=$('#pay-in');if(!t||!el)return;
  t.innerHTML=`YOU PAY <b>${payTotal().toLocaleString()}</b> 원`;
  const bills=BILLS.filter(b=>pay[b.v]>0);
  el.innerHTML=bills.length?bills.map(b=>`<button class="pk-chip" data-g="prm" data-v="${b.v}">${ic(b.icon,30)}<b>×${pay[b.v]}</b></button>`).join(''):'<em>tap bills to pay</em>';
}
/* route: hear driving directions in Korean, tap the arrows in order */
const ARR=[{id:'l',icon:'arrowout'},{id:'s',icon:'arrowin',up:1},{id:'r',icon:'arrowin'}];
let rt=[];
function drawRt(m){const s=$('#rt-st'),el=$('#rt-in');if(!s||!el)return;
  s.innerHTML=`ROUTE <b>${rt.length}</b> / ${m.seq.length}`;
  el.innerHTML=rt.length?rt.map(id=>{const a=ARR.find(x=>x.id===id);return `<span class="jt-bill${a.up?' up':''}">${ic(a.icon,30)}</span>`}).join(''):'<em>tap the arrows in order</em>'}
K.route={
 html(m){rt=[];return `<div class="jt-bills">${ARR.map(a=>`<button class="jt-bill${a.up?' up':''}" data-g="radd" data-id="${a.id}" aria-label="arrow">${ic(a.icon,52)}</button>`).join('')}</div>
   <div class="pk-bud" id="rt-st"></div><div class="jt-paid" id="rt-in"></div><div class="bi-btns"><button class="btn small navy" data-g="rclear">CLEAR</button></div>`},
 mount(m){drawRt(m)},
 click(g,b,api,m){
  if(api.locked())return;
  if(g==='radd'){rt.push(b.dataset.id);const i=rt.length-1;drawRt(m);
   if(rt[i]!==m.seq[i]){api.miss(null,'Not that way. Listen again!');rt=[];setTimeout(()=>drawRt(m),500);return}
   if(rt.length===m.seq.length)api.ok('Good driving! '+m.tr,m.sayOk)}
  else if(g==='rclear'){rt=[];drawRt(m)}
 },
 hint(m,on,api){api.fb(on?m.hint:'',true)}
};
/* order: tap the steps in the right order */
let ord=[];
K.order={
 html(m){ord=[];return `<div class="pk-opts n3">${B.shuffle(m.items).map(o=>`<button class="pk-o" data-g="oitem" data-id="${o.id}" aria-label="${esc(o.ko)}"><span class="pk-ic pk-h">${ic(o.icon,44)}</span><b>${esc(o.ko)}</b><small class="pk-sub pk-h">${esc(o.en)}</small><i class="jo-n"></i></button>`).join('')}</div>`},
 click(g,b,api,m){
  if(g!=='oitem'||api.locked())return;const id=b.dataset.id,want=m.items[ord.length];
  if(id===want.id){ord.push(id);b.classList.add('ok');b.querySelectorAll('.pk-h').forEach(x=>x.classList.remove('pk-h'));b.disabled=true;b.querySelector('.jo-n').textContent=ord.length;hear(want.ko);
   if(ord.length===m.items.length)api.ok(m.okMsg,m.sayOk);else api.fb(`Step ${ord.length} done. What happens next?`,true)}
  else api.miss(null,'Not yet. Think about what happens first: the lava comes out, then it cools, then rock forms.');
 },
 hint(m,on,api){api.fb(on?m.hint:'',true)}
};

/* ---------- 8 stage definitions (seoulSeq missions) ---------- */
const O=(id,ko,rom,en,icon,extra)=>Object.assign({id,ko,rom,en,icon},extra||{});
const SOLO=(id,ko,rom)=>({id,ko,rom,en:ko,label:ko});          // label-only option (signs / times)
const D={};
D[0]={title:'RENTAL CAR CHECK-IN',npc:'driver',props:['j_car'],cfg:{shelfLabel:'BOOKING',missions:[
  {en:'How long do you need the car? Your booking says 2 days.',ko:'이틀 동안 빌릴 거예요.',rom:'iteul dongan billil geoyeyo.',tr:'I will rent it for two days.',ok:'2',add:{icon:'j_cal'},board:'<b>RESERVATION</b><br>기간 PERIOD: 2 days · 차 CAR: small · 반납 RETURN: Jeju Airport',
   options:[O('1','하루','haru','one day','j_cal'),O('2','이틀','iteul','two days','j_cal',{n:2}),O('3','사흘','saheul','three days','j_cal',{n:3})]},
  {en:'Choose the car type from your booking: a small car.',ko:'작은 차로 빌릴게요.',rom:'jageun charo billilgeyo.',tr:'I will take the small car.',ok:'s',add:{icon:'j_scar'},
   options:[O('s','작은 차','jageun cha','small car','j_scar'),O('b','큰 차','keun cha','big car','j_suv'),O('bus','버스','beoseu','bus','j_bus')]},
  {en:'Which day do you return the car? 2 days from today is the day after tomorrow.',ko:'모레 반납할게요.',rom:'more bannapalgeyo.',tr:'I will return it the day after tomorrow.',ok:'more',add:{icon:'j_cal'},
   options:[O('today','오늘','oneul','today','j_clock'),O('tom','내일','naeil','tomorrow','j_clock'),O('more','모레','more','the day after tomorrow','j_clock')]},
  {en:'Where do you return it? Your booking says the airport.',ko:'제주공항에서 반납할게요.',rom:'jejugonghangeseo bannapalgeyo.',tr:'I will return it at Jeju Airport.',ok:'air',add:{icon:'j_plane'},
   options:[O('air','제주공항','jejugonghang','Jeju Airport','j_plane'),O('mkt','동문시장','dongmun sijang','Dongmun Market','j_shop'),O('mt','성산일출봉','seongsan ilchulbong','Seongsan Ilchulbong','j_mount')]}
  ,{koPrompt:true,en:'Listen to the navigation and pick the arrow.',ko:'우회전하세요.',rom:'uhoejeonhaseyo.',tr:'Turn right.',ok:'r',hint:'Hint: 우 = right, 좌 = left, 직진 = straight.',
   options:[O('l','좌회전','jwahoejeon','turn left','arrowout'),O('r','우회전','uhoejeon','turn right','arrowin'),O('s','직진','jikjin','go straight','arrowin',{cls:'up'})]},
  {kind:'route',koPrompt:true,en:'Listen to the navigation and tap the arrows in order.',ko:'직진하세요. 그다음에 우회전하세요.',rom:'jikjinhaseyo. geudaeume uhoejeonhaseyo.',tr:'Go straight. Then turn right.',seq:['s','r'],sayOk:'잘했어요',hint:'Hint: 직진 = straight, 우회전 = turn right.'},
  {kind:'route',koPrompt:true,en:'Listen to the navigation and tap the arrows in order.',ko:'좌회전하세요. 직진하세요. 그다음에 우회전하세요.',rom:'jwahoejeonhaseyo. jikjinhaseyo. geudaeume uhoejeonhaseyo.',tr:'Turn left. Go straight. Then turn right.',seq:['l','s','r'],sayOk:'안전 운전하세요',hint:'Hint: 좌 = left, 직진 = straight, 우 = right.'}
 ],final:{icons:['j_car','j_key'],msg:'Check-in complete! Here are your keys.',reward:'jeju_car_key',word:'안전 운전하세요',tip:'Tip: In Korea, drivers sit on the left and drive on the right side of the road.'}}};
D[1]={title:'TANGERINE SHOPPING',npc:'vendor',props:['j_tang','j_halla'],cfg:{shelfLabel:'',missions:[
  {kind:'cart',koPrompt:true,en:'Listen to the customer and fill the basket. Budget: 15,000 won.',ko:'감귤 한 봉지랑 감귤주스 한 잔 주세요.',rom:'gamgyul han bongjirang gamgyuljuseu han jan juseyo.',tr:'One bag of tangerines and one tangerine juice, please.',sayOk:'감사합니다',rule:{exact:{tang:1,juice:1},msg:'Buy exactly one bag of tangerines and one juice, nothing else.'},hint:'Hint: tangerine bag 5,000 + juice 4,000 = 9,000 won.'},
  {kind:'cart',koPrompt:true,en:'Listen to the customer and fill the basket. Budget: 15,000 won.',ko:'한라봉 하나 주세요.',rom:'hallabong hana juseyo.',tr:'One Hallabong, please.',sayOk:'감사합니다',rule:{min:{halla:1},msg:'You need at least one Hallabong.'},hint:'Hint: Hallabong costs 7,000 won. Add anything else you like, up to 15,000 won.'},
  {kind:'cart',koPrompt:true,en:'Listen to the customer and fill the basket. Keep at least 5,000 won of your 15,000 won.',ko:'디저트 하나 주세요.',rom:'dijeoteu hana juseyo.',tr:'One dessert, please.',sayOk:'감사합니다',rule:{min:{dessert:1},max:10000,msg:'You need a dessert, and the total must be 10,000 won or less so you keep 5,000 won.'},hint:'Hint: spend 10,000 won or less, and include the dessert (3,000 won).'}
  ,{kind:'pay',koPrompt:true,amount:9000,en:'Listen to the vendor and pay the exact amount with bills.',ko:'구천 원이에요.',rom:'gucheon wonieyo.',tr:'It is 9,000 won.',sayOk:'감사합니다',hint:'Hint: 구 = 9, 천 = 1,000, so 구천 원 = 9,000 won.'},
  {kind:'pay',koPrompt:true,amount:12000,en:'Listen to the vendor and pay the exact amount with bills.',ko:'만 이천 원이에요.',rom:'man icheon wonieyo.',tr:'It is 12,000 won.',sayOk:'감사합니다',hint:'Hint: 만 = 10,000 and 이천 = 2,000.'}
 ],final:{icons:['j_tang','j_halla'],msg:'Shopping done! Your basket is full.',reward:'jeju_tangerine',word:'감사합니다',tip:'Tip: Many markets let you taste first. Say "먹어 봐도 돼요?"'}}};
{const items=[{id:'tang',ko:'감귤 한 봉지',en:'tangerines (bag)',icon:'j_tang',price:5000},{id:'halla',ko:'한라봉',en:'Hallabong',icon:'j_halla',price:7000},{id:'juice',ko:'감귤주스 한 잔',en:'tangerine juice',icon:'juice',price:4000},{id:'odeng',ko:'어묵 한 개',en:'fish cake',icon:'eomuk',price:2000},{id:'dessert',ko:'감귤 디저트',en:'tangerine dessert',icon:'j_dessert',price:3000}];
 D[1].cfg.missions.forEach(m=>{m.items=items;m.budget=15000;m.board='<b>MARKET MENU</b> · prices are fictional'})}
D[2]={title:'CATCH THE SUNRISE',npc:'clerk',props:['sun','j_canola'],cfg:{shelfLabel:'YOUR PLAN',missions:[
  {en:'Sunrise is at 7:10 and the climb takes 30 minutes. When should you start?',ko:'여섯 시 삼십 분에 출발할게요.',rom:'yeoseot si samsip bune chulbalhalgeyo.',tr:'I will start at 6:30.',ok:'630',add:{icon:'j_clock'},board:'<b>SCHEDULE (fictional)</b><br>일출 7:10 · 정상까지 30분 · 바람이 많이 불어요',
   options:[SOLO('630','여섯 시 삼십 분','yeoseot si samsip bun'),SOLO('700','일곱 시','ilgop si'),SOLO('730','일곱 시 삼십 분','ilgop si samsip bun')].map(o=>Object.assign(o,{icon:'j_clock',sub:{630:'6:30',700:'7:00',730:'7:30'}[o.id]}))},
  {en:'It is windy and cold before sunrise. Choose what to wear.',ko:'따뜻한 옷을 입을게요.',rom:'ttatteutan oseul ibeulgeyo.',tr:'I will wear warm clothes.',ok:'warm',add:{icon:'j_jacket'},
   options:[O('warm','따뜻한 옷','ttatteutan ot','warm clothes','j_jacket'),O('swim','수영복','suyeongbok','swimsuit','j_swim'),O('sand','샌들','saendeul','sandals','j_sandal')]},
  {en:'Find the sign that points to the summit.',ko:'정상으로 가는 길이에요.',rom:'jeongsangeuro ganeun giriyeyo.',tr:'This is the way to the summit.',ok:'top',add:{icon:'j_mount'},
   options:[Object.assign(SOLO('park','주차장','juchajang'),{icon:'j_sign',sub:'parking lot'}),Object.assign(SOLO('top','정상','jeongsang'),{icon:'j_sign',sub:'summit'}),Object.assign(SOLO('shop','매표소','maepyoso'),{icon:'j_sign',sub:'ticket office'})]}
  ,{koPrompt:true,en:'Listen to the clerk and pick what to wear.',ko:'바람이 많이 불어요. 바람막이를 입으세요.',rom:'barami mani bureoyo. baramagireul ibeuseyo.',tr:'It is very windy. Wear a windbreaker.',ok:'jk',add:{icon:'j_jacket'},hint:'Hint: 바람 = wind, 바람막이 = windbreaker.',
   options:[O('sw','수영복','suyeongbok','swimsuit','j_swim'),O('jk','바람막이','baramagi','windbreaker','j_jacket'),O('sd','샌들','saendeul','sandals','j_sandal')]},
  {koPrompt:true,en:'Listen to the clerk and pick what to wear.',ko:'해가 쨍쨍해요. 모자를 쓰세요.',rom:'haega jjaengjjaenghaeyo. mojareul sseuseyo.',tr:'The sun is bright. Wear a hat.',ok:'hat',add:{icon:'hat'},hint:'Hint: 해 = sun, 모자 = hat.',
   options:[O('um','우산','usan','umbrella','j_umbrella'),O('hat','모자','moja','hat','hat'),O('jk','바람막이','baramagi','windbreaker','j_jacket')]},
  {en:'Which word means "wind"?',ko:'바람이 불어요.',rom:'barami bureoyo.',tr:'The wind is blowing.',ok:'wind',
   options:[SOLO('rain','비','bi'),SOLO('sun','해','hae'),SOLO('wind','바람','baram')]}
 ],final:{icons:['sun','j_canola'],msg:'You reached the summit in time for the sunrise!',reward:'jeju_canola',word:'일출이 예뻐요',tip:'Tip: Check the sunrise time before you go. It changes through the year.'}}};
{const P=[['j_ferry','선착장','seonchakjang','ferry terminal'],['j_bike','자전거 대여점','jajeongeo daeyeojeom','bike rental shop'],['j_icecream','땅콩 아이스크림 가게','ttangkong aiseukeurim gage','peanut ice cream shop'],['j_lighthouse','등대','deungdae','lighthouse'],['j_beach','해변','haebyeon','beach']];
 const opt=(i)=>O('p'+i,P[i][1],P[i][2],P[i][3],P[i][0]);
 D[3]={title:'UDO CYCLING ADVENTURE',npc:'barista',props:['j_ferry','j_lighthouse'],cfg:{shelfLabel:'YOUR ROUTE',missions:[
  {en:'Step 1. First, rent a bicycle.',ko:'먼저 자전거를 빌리세요.',rom:'meonjeo jajeongeoreul billiseyo.',tr:'First, rent a bicycle.',ok:'p1',add:{icon:'j_bike'},board:'<b>MAP (fictional)</b><br>선착장 · 자전거 대여점 · 땅콩 아이스크림 가게 · 등대 · 해변',options:[opt(1),opt(3),opt(4),opt(0)]},
  {en:'Step 2. Next, eat some peanut ice cream.',ko:'그다음에 땅콩 아이스크림을 먹어요.',rom:'geudaeume ttangkong aiseukeurimeul meogeoyo.',tr:'Then, eat peanut ice cream.',ok:'p2',add:{icon:'j_icecream'},options:[opt(2),opt(3),opt(0),opt(4)]},
  {en:'Step 3. Then, visit the lighthouse.',ko:'그다음에 등대를 구경해요.',rom:'geudaeume deungdaereul gugyeonghaeyo.',tr:'Then, look around the lighthouse.',ok:'p3',add:{icon:'j_lighthouse'},options:[opt(3),opt(4),opt(1),opt(2)]},
  {en:'Step 4. Finally, return the bicycle.',ko:'마지막으로 자전거를 반납하세요.',rom:'majimageuro jajeongeoreul bannapaseyo.',tr:'Finally, return the bicycle.',ok:'p1',add:{icon:'j_bike'},options:[opt(1),opt(0),opt(2),opt(4)]}
  ,{koPrompt:true,en:'Listen to the weather report and pick what to bring.',ko:'비가 와요. 우산을 챙기세요.',rom:'biga wayo. usaneul chaenggiseyo.',tr:'It is raining. Take an umbrella.',ok:'um',add:{icon:'j_umbrella'},hint:'Hint: 비 = rain, 우산 = umbrella.',
   options:[O('hat','모자','moja','hat','hat'),O('um','우산','usan','umbrella','j_umbrella'),O('sw','수영복','suyeongbok','swimsuit','j_swim')]},
  {en:'Which word means "rain"?',ko:'비가 와요.',rom:'biga wayo.',tr:'It is raining.',ok:'rain',
   options:[SOLO('wind','바람','baram'),SOLO('rain','비','bi'),SOLO('sun','해','hae')]}
 ],final:{icons:['j_bike','j_icecream'],msg:'Route complete! What a great island trip.',reward:'jeju_peanut_icecream',word:'수고했어요',tip:'Tip: Check the last boat time before you ride around the island.'}}}}
D[4]={title:'BUILD A JEJU HOUSE',npc:'harubang',props:['house','j_wall'],cfg:{shelfLabel:'YOUR HOUSE',missions:[
  {koPrompt:true,en:'Listen and pick the part of the house.',ko:'집 둘레에 돌을 쌓아요.',rom:'jip dulle-e doreul ssaayo.',tr:'Pile stones around the house.',ok:'wall',add:{icon:'j_wall'},options:[O('wall','돌담','doldam','stone wall','j_wall'),O('door','출입문','churimmun','entrance door','j_door'),O('pillar','나무 기둥','namu gidung','wooden pillar','j_pillar')]},
  {koPrompt:true,en:'Listen and pick the part of the house.',ko:'튼튼한 기둥을 세워요.',rom:'teunteunhan gidungeul sewoyo.',tr:'Raise strong pillars.',ok:'pillar',add:{icon:'j_pillar'},options:[O('thatch','초가지붕','chogajibung','thatched roof','j_thatch'),O('pillar','나무 기둥','namu gidung','wooden pillar','j_pillar'),O('gate','정낭','jeongnang','gate poles','j_gate')]},
  {koPrompt:true,en:'Listen and pick the part of the house.',ko:'집 위에 짚으로 지붕을 올려요.',rom:'jip wie jipeuro jibungeul ollyeoyo.',tr:'Put a straw roof on top.',ok:'thatch',add:{icon:'j_thatch'},options:[O('wall','돌담','doldam','stone wall','j_wall'),O('thatch','초가지붕','chogajibung','thatched roof','j_thatch'),O('door','출입문','churimmun','entrance door','j_door')]},
  {koPrompt:true,en:'Listen and pick the part of the house.',ko:'집 앞에 정낭을 걸어요.',rom:'jip ape jeongnangeul georeoyo.',tr:'Hang the gate poles in front of the house.',ok:'gate',add:{icon:'j_gate'},options:[O('gate','정낭','jeongnang','gate poles','j_gate'),O('pillar','나무 기둥','namu gidung','wooden pillar','j_pillar'),O('thatch','초가지붕','chogajibung','thatched roof','j_thatch')]},
  {koPrompt:true,en:'Listen and pick the part of the house.',ko:'집에 들어가는 문을 달아요.',rom:'jibe deureoganeun muneul darayo.',tr:'Attach the door to enter the house.',ok:'door',add:{icon:'j_door'},options:[O('door','출입문','churimmun','entrance door','j_door'),O('wall','돌담','doldam','stone wall','j_wall'),O('gate','정낭','jeongnang','gate poles','j_gate')]}
 ],final:{icons:['j_wall','j_thatch','j_door'],msg:'Your Jeju house is finished!',reward:'jeju_harubang',word:'잘 만들었어요',tip:'Tip: The stone walls protect houses from Jeju\'s strong winds.'}}};
D[5]={title:'PHOTO MISSION',npc:'ranger',props:['j_waterfall'],cfg:{shelfLabel:'PHOTOS',missions:[
  {kind:'frame',koPrompt:true,fr:'center',en:'Photo 1. Read the instruction and frame the photo.',ko:'폭포를 가운데에 놓아요.',rom:'pokporeul gaunde-e noayo.',tr:'Put the waterfall in the middle.',okMsg:'Click! The waterfall is right in the middle.',sayOk:'잘 찍었어요',hint:'Hint: move the frame until the waterfall (white, in the middle) is in its center.',add:{photo:true,label:'폭포'}},
  {kind:'frame',koPrompt:true,fr:'left',en:'Photo 2. Read the instruction and frame the photo.',ko:'사람을 왼쪽에 놓아요.',rom:'sarameul oenjjoge noayo.',tr:'Put the person on the left.',okMsg:'Click! The person is on the left and the waterfall is behind.',sayOk:'잘 찍었어요',hint:'Hint: move the frame left so the person is in it, but the waterfall must stay in the photo.',add:{photo:true,label:'사람'}},
  {kind:'frame',koPrompt:true,fr:'close',en:'Photo 3. Read the instruction and frame the photo.',ko:'조금 더 가까이 찍어요. 나무도 같이 나와요.',rom:'jogeum deo gakkai jjigeoyo. namudo gachi nawayo.',tr:'Take it a little closer. The tree is in the photo too.',okMsg:'Click! The waterfall and the tree are together.',sayOk:'잘 찍었어요',hint:'Hint: press CLOSER, then move the frame right to fit the waterfall and the tree.',add:{photo:true,label:'나무'}}
 ],final:{polaroids:true,msg:'Three photos printed!',reward:'jeju_waterfall_photo',word:'사진이 예뻐요',tip:'Tip: Ask a stranger, "사진 찍어 주실래요?" to take a photo of you.'}}};
D[6]={title:'VOLCANIC PUZZLE',npc:'guard',props:['j_basalt','j_volcano'],cfg:{shelfLabel:'ROCK COLLECTION',missions:[
  {pic:true,koPrompt:true,showKo:'용암',en:'Find the picture that matches this Korean word.',ko:'용암이에요.',rom:'yongamiyeyo.',tr:'It is lava.',ok:'lava',add:{icon:'j_lava'},options:[O('lava','용암','yongam','lava','j_lava',{label:' '}),O('volc','화산','hwasan','volcano','j_volcano',{label:' '}),O('bas','현무암','hyeonmuam','basalt','j_basalt',{label:' '})]},
  {pic:true,koPrompt:true,showKo:'화산',en:'Find the picture that matches this Korean word.',ko:'화산이에요.',rom:'hwasaniyeyo.',tr:'It is a volcano.',ok:'volc',add:{icon:'j_volcano'},options:[O('bas','현무암','hyeonmuam','basalt','j_basalt',{label:' '}),O('lava','용암','yongam','lava','j_lava',{label:' '}),O('volc','화산','hwasan','volcano','j_volcano',{label:' '})]},
  {pic:true,koPrompt:true,showKo:'현무암',en:'Find the picture that matches this Korean word.',ko:'현무암이에요.',rom:'hyeonmuamiyeyo.',tr:'It is basalt.',ok:'bas',add:{icon:'j_basalt'},options:[O('volc','화산','hwasan','volcano','j_volcano',{label:' '}),O('bas','현무암','hyeonmuam','basalt','j_basalt',{label:' '}),O('lava','용암','yongam','lava','j_lava',{label:' '})]},
  {kind:'order',en:'Tap the three steps in order: how the rock was made.',ko:'용암이 흘러요. 용암이 식어요. 바위가 만들어져요.',rom:'yongami heulleoyo. yongami sigeoyo. bawiga mandeureojyeoyo.',tr:'Lava flows. It cools. Rock is made.',okMsg:'Right! Lava flows, cools, and becomes rock.',sayOk:'바위가 만들어져요',hint:'Hint: lava → cools → rock.',
   items:[O('flow','용암이 흘러요','yongami heulleoyo','The lava flows.','j_lava'),O('cool','용암이 식어요','yongami sigeoyo','The lava cools.','j_basalt'),O('rock','바위가 만들어져요','bawiga mandeureojyeoyo','Rock is made.','j_basalt')]},
  {en:'Which sign means "No entry"?',ko:'출입 금지예요.',rom:'churip geumjiyeyo.',tr:'It means no entry.',ok:'no',add:{icon:'j_sign'},
   options:[Object.assign(SOLO('slip','미끄럼 주의','mikkeureom juui'),{icon:'j_sign'}),Object.assign(SOLO('no','출입 금지','churip geumji'),{icon:'j_sign'}),Object.assign(SOLO('path','지정된 길로 이동하세요','jijeongdoen gillo idonghaseyo'),{icon:'j_sign'})]}
 ],final:{icons:['j_basalt','j_volcano'],msg:'Puzzle solved! You understand the volcanic cliffs.',reward:'jeju_basalt',word:'안전하게 보세요',tip:'Tip: Obey signs near the sea. Waves can be dangerous.'}}};
D[7]={title:'HAENYEO\'S HARVEST',npc:'haenyeo',props:['j_float'],cfg:{shelfLabel:'TODAY\'S CATCH',missions:[
  {kind:'tray',koPrompt:true,reset:true,trayLabel:'BASKET · 망사리',en:'Listen to the haenyeo and fill the basket.',ko:'전복 두 개하고 소라 한 개예요.',rom:'jeonbok du gaehago sora han gaeyeyo.',tr:'Two abalone and one turban shell.',target:{ab:2,sh:1},okMsg:'Two abalone and one turban shell!',sayOk:'맞아요',add:{icon:'j_abalone'},
   foods:[O('ab','전복','jeonbok','abalone','j_abalone'),O('sh','소라','sora','turban shell','j_shell'),O('ur','성게','seongge','sea urchin','j_urchin'),O('oc','문어','muneo','octopus','j_octopus'),O('sw','미역','miyeok','seaweed','j_seaweed')]},
  {kind:'tray',koPrompt:true,reset:true,trayLabel:'BASKET · 망사리',en:'Listen again and fill the basket.',ko:'성게 세 개하고 문어 한 마리예요.',rom:'seongge se gaehago muneo han mariyeyo.',tr:'Three sea urchins and one octopus.',target:{ur:3,oc:1},okMsg:'Three sea urchins and one octopus!',sayOk:'맞아요',add:{icon:'j_urchin'},
   foods:[O('ab','전복','jeonbok','abalone','j_abalone'),O('sh','소라','sora','turban shell','j_shell'),O('ur','성게','seongge','sea urchin','j_urchin'),O('oc','문어','muneo','octopus','j_octopus'),O('sw','미역','miyeok','seaweed','j_seaweed')]},
  {en:'A haenyeo holds an orange float in the sea. What is it called?',ko:'이게 테왁이에요.',rom:'ige tewagieyo.',tr:'This is the tewak.',ok:'tw',add:{icon:'j_float'},
   options:[O('bi','자전거','jajeongeo','bicycle','j_bicycle'),O('tw','테왁','tewak','float (tewak)','j_float'),O('um','우산','usan','umbrella','j_umbrella')]}
 ],final:{icons:['j_float','j_abalone'],msg:'The catch is sorted. Thank you for helping!',reward:'jeju_haenyeo_float',word:'고마워요',tip:'Culture: Jeju haenyeo culture is on UNESCO\'s Intangible Cultural Heritage list (2016). Diving is hard, risky work for trained divers. Never try it without training.'}}};
Object.keys(D).forEach(k=>{D[k].type='seoulSeq';D[k].cfg.jeju=true});
J.D=D;
const BGS={7:'assets/bg-jeju-hyeopjae.webp',1:'assets/bg-jeju-dongmun.webp',2:'assets/bg-jeju-seongsan.webp',3:'assets/bg-jeju-udo.webp',4:'assets/bg-jeju-seongeup.webp',5:'assets/bg-jeju-cheonjiyeon.webp'};
J.has=li=>curMode==='realjeju'&&!!D[li];
J.run=function(li,onFinish){
  const st=MODES.realjeju.levels[li].station,d=D[li];
  const stage={id:'jeju_'+li,seoul:true,nameKo:st.ko,bg:{img:BGS[li]||'assets/bg-jeju.webp',pos:'center',tint:'rgba(0,0,0,0)'},npcImg:'assets/npc-'+d.npc+'.png?v=4',props:d.props||[],miniGameType:d.type,miniGameTitle:d.title,miniGameConfig:d.cfg};
  const mg=jget(KM,{});mg[li]=1;jset(KM,mg);
  B.miniOnly(stage,()=>{J.cards(li,()=>{if(li===4&&S.hiddenJeju)S.hiddenJeju(onFinish);else onFinish()})});
};

/* ---------- NEW JEJU WORD! popup after each mini game ---------- */
J.cards=function(li,done){
  const list=CARDS.filter(c=>c.stage===li);let i=0;
  const st=document.getElementById('stage')||document.body;
  const el=document.createElement('div');el.className='jq jpop';st.appendChild(el);
  const corner=[0,1,4,6].includes(li)?'<div class="jc-drama">K-DRAMA CORNER · Jeju is a popular setting in Korean dramas. This game has no connection to any drama and does not claim any filming location.</div>':'';
  const culture=li===7?'<div class="jc-drama">CULTURE · Jeju haenyeo culture is UNESCO Intangible Cultural Heritage (2016). <a href="https://ich.unesco.org/en/RL/culture-of-jeju-haenyeo-women-divers-01068" target="_blank" rel="noopener">UNESCO source</a></div>':'';
  function render(){
    const c=list[i],has=!!got()[c.id];
    el.innerHTML=`<div class="jq-box"><div class="jq-h">NEW JEJU WORD! <small>${i+1}/${list.length}</small></div><div class="jq-n">${NOTICE}</div>${cardHTML(c,{btns:true})}${corner}${culture}
     <div class="jc-btns"><button class="btn" data-jc="next">${i<list.length-1?'NEXT ▶':'CONTINUE ▶'}</button></div></div>`;
    const cb=el.querySelector('[data-jc=collect]');if(has&&cb){cb.disabled=true;cb.textContent='COLLECTED ✓'}
  }
  el.addEventListener('click',e=>{
    const b=e.target.closest('[data-jc]');if(!b||b.disabled)return;const a=b.dataset.jc;
    if(a==='collect'){if(collect(b.dataset.id)){B.toast&&B.toast('Collected! '+gotN()+'/30');checkBadge()}b.disabled=true;b.textContent='COLLECTED ✓'}
    else if(a==='listen')hear(b.dataset.ko);
    else if(a==='next'){if(i<list.length-1){i++;render()}else{el.remove();done()}}
  });
  render();
};

/* ---------- JEJU BOX: SOUVENIRS / JEJU LANGUAGE tabs ---------- */
let jtab='souv',jsel=null,jcsel=null;
S.jejuBagHTML=function(){
  const inv=S.jejuInv(),keys=Object.keys(S.jejuItems),IT=S.jejuItems;
  let h=`<div class="jt-tabs"><button class="${jtab==='souv'?'on':''}" data-jtab="souv">SOUVENIRS</button><button class="${jtab==='lang'?'on':''}" data-jtab="lang">JEJU LANGUAGE</button></div>`;
  if(jtab==='souv'){
   h+=`<div class="bv-sum">JEJU SOUVENIRS ${Object.keys(inv).length}/${keys.length}</div><div class="bv-grid">${keys.map(k=>{const I=IT[k],has=!!inv[k];return `<button class="bv ${has?'on':''} ${jsel===k?'sel':''}" data-jv="${k}" aria-label="${has?esc(I.en):'Not collected yet'}">${has?B.ico(I.icon,34):B.ico('lock',24,'gray')}</button>`}).join('')}</div>`;
   if(jsel&&inv[jsel]){const I=IT[jsel];h+=`<div class="bv-det">${B.ico(I.icon,56)}<div><b>${I.ko}</b><em>${esc(I.en)}</em><small>From: ${esc(I.place)}</small><p>${esc(I.desc)}</p><div class="bv-ex"><b>${esc(I.expr[0])}</b><i>${esc(I.expr[1])}</i><span>${esc(I.expr[2])}</span></div></div></div>`}
   else h+='<div class="bag-empty">Tap a souvenir to see its story.</div>';
  }else{
   const g=got(),aN=A_CARDS.filter(c=>g[c.id]).length,badge=jget(KB,{}).on;
   h+=`<div class="bv-sum">JEJU EXPRESSIONS ${gotN()}/30 · DICTIONARY WORDS ${aN}/11${badge?' · 🏅 EXPLORER':''}</div><div class="jc-list">${CARDS.map(c=>`<button class="jl ${g[c.id]?'on':''} ${jcsel===c.id?'sel':''}" data-jcard="${c.id}">${g[c.id]?esc(c.jeju):'?'}</button>`).join('')}</div>`;
   const c=CARDS.find(x=>x.id===jcsel);
   h+=c&&g[c.id]?cardHTML(c)+`<div class="jc-btns"><button class="btn small navy" data-jc="listen" data-ko="${esc(c.ko)}">♪ STANDARD KOREAN</button><button class="btn small navy" disabled>♪ JEJU · COMING SOON</button></div>`:'<div class="bag-empty">Tap a collected card. Find new ones at each stop!</div>';
   h+=`<div class="jq-n">${NOTICE}</div><button class="btn small" data-jc="quest">JEJU LANGUAGE QUEST ▶</button>`;
  }
  return h;
};
document.addEventListener('click',e=>{
  const bb=document.querySelector('#bag-info .bi-b');if(!bb)return;const re=()=>{bb.innerHTML=S.jejuBagHTML()};
  const t=e.target.closest('[data-jtab]');if(t){jtab=t.dataset.jtab;re();return}
  const v=e.target.closest('[data-jv]');if(v&&v.classList.contains('on')){jsel=v.dataset.jv;re();return}
  const c=e.target.closest('[data-jcard]');if(c&&c.classList.contains('on')){jcsel=c.dataset.jcard;re();return}
  const q=e.target.closest('#bag-info [data-jc]');if(!q)return;
  if(q.dataset.jc==='listen')hear(q.dataset.ko);else if(q.dataset.jc==='quest')J.quest();
});

/* ---------- JEJU LANGUAGE QUEST (optional; no hearts or stars) ---------- */
J.quest=function(onClose){
  const g=got(),pool=A_CARDS.filter(c=>g[c.id]);
  const st=document.getElementById('stage')||document.body,el=document.createElement('div');el.className='jq';st.appendChild(el);
  const close=()=>{el.remove();onClose&&onClose()};
  if(pool.length<3){el.innerHTML=`<div class="jq-box"><div class="jq-h">JEJU LANGUAGE QUEST</div><p class="jq-p">Collect at least 3 dictionary words (type A) at the stops first. You have ${pool.length}.</p><div class="jc-btns"><button class="btn" data-q="close">BACK</button></div></div>`;el.onclick=e=>{if(e.target.closest('[data-q=close]'))close()};return}
  const rv=jget(KR,{}),miss=c=>{rv[c.id]=(rv[c.id]||0)+1;jset(KR,rv)};
  let round=0,qi=0,wrong=0,done={};
  const qs=B.shuffle(pool).slice(0,5);
  const mixed=(c,key)=>{const o=B.shuffle(A_CARDS.filter(x=>x.id!==c.id&&x[key]!==c[key])).slice(0,2).map(x=>x[key]);return B.shuffle([c[key],...o])};
  function head(t){return `<div class="jq-h">JEJU LANGUAGE QUEST <small>ROUND ${round+1}/3</small></div><div class="jq-n">Discover the local language of Jeju! No hearts or stars are lost here.</div><div class="jq-t">${t}</div>`}
  function render(){
    if(round<2){
      const c=qs[qi],key=round===0?'en':'ko';
      el.innerHTML=`<div class="jq-box">${head(round===0?'What does it mean in English?':'Which is the Standard Korean?')}<div class="jc-j">${esc(c.jeju)}</div><div class="jc-r">${esc(c.rom)}</div>
       <div class="jq-ch">${mixed(c,key).map(a=>`<button class="btn navy" data-q="ans" data-a="${esc(a)}">${esc(a)}</button>`).join('')}</div><div id="jq-fb"></div>
       ${wrong>=2?`<div class="jq-hint">HINT: it is used to say "${esc(c.use)}".</div>`:''}<div class="jc-btns"><button class="btn small navy" data-q="close">EXIT</button></div></div>`;
    }else memory();
  }
  function memory(){
    const ps=B.shuffle(pool).slice(0,6),cards=B.shuffle(ps.flatMap(c=>[{k:c.id,t:c.jeju,j:1},{k:c.id,t:c.ko,j:0}]));let first=null,matched=0,lock=false;
    el.innerHTML=`<div class="jq-box">${head('Match each Jeju word with its Standard Korean meaning.')}<div class="jq-mem">${cards.map((c,i)=>`<button class="jm" data-q="flip" data-i="${i}">?</button>`).join('')}</div><div id="jq-fb"></div><div class="jc-btns"><button class="btn small navy" data-q="close">EXIT</button></div></div>`;
    el.onclick=e=>{
     if(e.target.closest('[data-q=close]'))return close();
     const b=e.target.closest('[data-q=flip]');if(!b||lock||b.classList.contains('up')||b.classList.contains('done'))return;
     const c=cards[+b.dataset.i];b.textContent=c.t;b.classList.add('up');
     if(!first){first=b;return}
     const a=cards[+first.dataset.i];
     if(a.k===c.k&&a.j!==c.j){first.classList.add('done');b.classList.add('done');first=null;matched++;if(matched===ps.length)finish()}
     else{lock=true;miss(CARDS.find(x=>x.id===c.k));$('#jq-fb').textContent='Not a pair. Try again!';setTimeout(()=>{[first,b].forEach(x=>{x.classList.remove('up');x.textContent='?'});first=null;lock=false;$('#jq-fb').textContent=''},800)}
    };
  }
  function finish(){
    const b=jget(KB,{});b.quiz=1;jset(KB,b);const earned=checkBadge();
    el.innerHTML=`<div class="jq-box"><div class="jq-h">QUEST COMPLETE!</div><p class="jq-p">Nice work! You know ${pool.length} Jeju words.</p>${earned?'<p class="jq-p">🏅 NEW BADGE: JEJU LANGUAGE EXPLORER · 제주어 탐험가</p>':A_CARDS.every(c=>g[c.id])?'':'<p class="jq-p">Collect all 11 dictionary words to earn the JEJU LANGUAGE EXPLORER badge.</p>'}<div class="jc-btns"><button class="btn" data-q="close">DONE</button></div></div>`;
  }
  el.onclick=e=>{
    if(e.target.closest('[data-q=close]'))return close();
    const b=e.target.closest('[data-q=ans]');if(!b)return;
    const c=qs[qi],key=round===0?'en':'ko';
    if(b.dataset.a===c[key]){
      $('#jq-fb').textContent='✔ Correct!';$$('.jq-ch button').forEach(x=>x.disabled=true);wrong=0;
      setTimeout(()=>{qi++;if(qi>=qs.length){qi=0;round++}render()},700);
    }else{wrong++;miss(c);b.disabled=true;$('#jq-fb').textContent='✘ Not quite. Try again!';if(wrong===2)render()}
  };
  render();
};

/* ---------- Busan-style trail map for TRAVEL JEJU ---------- */
const JIC=['j_plane','j_tang','sun','j_ferry','j_harubang','j_waterfall','j_basalt','j_float'];
J.renderMap=function(){
  const smap=$('#s-map'),host=$('#bmap');if(!host)return false;
  smap.classList.add('bz');const o=$('#jmapbar');o&&o.remove();
  const M=MODES.realjeju,n=M.levels.length,unlocked=window.KQ_DEMO?n-1:Math.min(n-1,+localStorage.getItem('kq.unlock.realjeju')||0),cleared=Math.min(n,+localStorage.getItem('kq.unlock.realjeju')||0);
  const NX=[26,70,30,72,26,68,30,72],Y0=64,STEP=104,H=Y0+n*STEP+30,pos=i=>({x:NX[i%NX.length],y:Y0+i*STEP});
  let nodes='',path='',stars=0;
  M.levels.forEach((lv,i)=>{
    const p=pos(i),dn=i<cleared,open=i<=unlocked,st=+localStorage.getItem('kq.star.realjeju.'+i)||0;stars+=st;
    path+=(i?'L':'M')+(p.x/100*390).toFixed(0)+' '+p.y+' ';
    nodes+=`<button class="bn ${dn?'done':open?'open':'lock'}" data-jm="node" data-i="${i}" style="left:${p.x}%;top:${p.y}px" aria-label="Stop ${i+1} ${esc(lv.place)} ${dn?'completed':open?'available':'locked'}">
     ${open&&!dn?'<i class="bn-arr">▼</i>':''}<span class="bn-ic">${B.ico(JIC[i],44,dn||open?'':'gray')}${!open?`<em class="bn-lk">${B.ico('lock',22)}</em>`:''}${dn?`<em class="bn-ck">${B.ico('check',22)}</em>`:''}</span>
     <span class="bn-no">${String(i+1).padStart(2,'0')}</span><span class="bn-nm">${esc(lv.place.toUpperCase())}</span><span class="bn-ko">${lv.name}</span>${dn&&st?`<span class="bn-st">${'★'.repeat(st)}<u style="opacity:.35;text-decoration:none">${'★'.repeat(3-st)}</u></span>`:''}</button>`;
  });
  const last=Math.min(n-1,unlocked),lp=pos(last),side=lp.x<50?1:-1;
  const av=`<img class="bn-av" src="${B.heroStand('down')}" alt="You are here" style="left:calc(${lp.x}% + ${side*54}px);top:${lp.y+4}px">`;
  host.innerHTML=`<div class="bm-top"><button class="btn small" data-act="back" aria-label="Back to Korea map">◀ MAP</button><b>JEJU</b><button class="btn small navy" data-jm="souv">SOUVENIRS</button></div>
   <div class="bm-sub">ISLAND STORIES<small>Meet the locals, discover island traditions, and learn the Korean spoken beyond the big city.</small></div>
   <div class="bm-prog"><span>Travel Progress: <b>${cleared}/${n}</b></span><span>★ ${stars}/${n*3}</span><span class="bm-title">SOUVENIRS ${Object.keys(S.jejuInv()).length}/${SOUV_N} · WORDS ${gotN()}/30</span></div>
   <div id="bm-scroll"><div id="bm-trail" style="height:${H}px"><svg viewBox="0 0 390 ${H}" width="390" height="${H}" aria-hidden="true"><path d="${path}" fill="none" stroke="#0b1e4a" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><path d="${path}" fill="none" stroke="#fff3d9" stroke-width="5" stroke-dasharray="10 8" stroke-linejoin="round"/></svg>${nodes}${av}</div></div>
   <div class="bm-foot"><button class="btn small navy" data-act="review">REVIEW</button><button class="btn small navy" data-jm="quest">JEJU LANGUAGE</button><button class="btn small navy" data-jm="guest">GUESTHOUSE</button><button class="btn small navy" data-jm="culture">CULTURE DEX</button><button class="btn small navy" data-tx="cards">SURVIVAL KOREAN</button></div>`;
  host.onclick=e=>{
    const b=e.target.closest('[data-jm]');if(!b)return;const a=b.dataset.jm;
    if(a==='quest')J.quest();
    else if(a==='culture')J.culture();
    else if(a==='guest'){if(cleared<2){B.toast&&B.toast('Clear 2 stops to unlock the guesthouse.');return}J.guest()}
    else if(a==='souv'){go('bag',buildBag);setTimeout(()=>{const s=document.querySelector('.slot[data-slot=jeju]');s&&s.click()},1800)}
    else if(a==='node'){const i=+b.dataset.i;if(i>unlocked){B.toast&&B.toast('Complete the previous stop first.');return}SEOUL.intro?SEOUL.intro(i):startTalk(i)}
  };
  $('#bm-scroll').scrollTop=Math.max(0,lp.y-260);return true;
};
/* ---------- Busan/Jeju-style zigzag trail map for TRAVEL SEOUL ---------- */
J.renderSeoulMap=function(){
  const smap=$('#s-map'),host=$('#bmap');if(!host||typeof curMode==='undefined'||curMode!=='real')return false;
  smap.classList.add('bz');const o=$('#jmapbar');o&&o.remove();
  const M=MODES.real,n=M.levels.length,raw=+localStorage.getItem('kq.unlock.real')||0,unlocked=window.KQ_DEMO?n-1:Math.min(n-1,raw),cleared=Math.min(n,raw);
  const NX=[26,70,30,72],Y0=64,STEP=104,H=Y0+n*STEP+30,pos=i=>({x:NX[i%NX.length],y:Y0+i*STEP});
  let nodes='',path='',stars=0;
  M.levels.forEach((lv,i)=>{
    const p=pos(i),dn=i<cleared,open=i<=unlocked,st=+localStorage.getItem('kq.star.real.'+i)||0;stars+=st;
    path+=(i?'L':'M')+(p.x/100*390).toFixed(0)+' '+p.y+' ';
    nodes+=`<button class="bn ${dn?'done':open?'open':'lock'}" data-sm="node" data-i="${i}" style="left:${p.x}%;top:${p.y}px" aria-label="Stop ${i+1} ${esc(lv.place)} ${dn?'completed':open?'available':'locked'}">
     ${open&&!dn?'<i class="bn-arr">▼</i>':''}<span class="bn-ic"><img class="bzic ${dn||open?'':'gray'}" src="${window.stationIcon?stationIcon(lv.name):''}" width="44" height="44" alt="">${!open?`<em class="bn-lk">${B.ico('lock',22)}</em>`:''}${dn?`<em class="bn-ck">${B.ico('check',22)}</em>`:''}</span>
     <span class="bn-no">${String(i+1).padStart(2,'0')}</span><span class="bn-nm">${esc(lv.place.toUpperCase())}</span><span class="bn-ko">${lv.name}</span>${dn&&st?`<span class="bn-st">${'★'.repeat(st)}<u style="opacity:.35;text-decoration:none">${'★'.repeat(3-st)}</u></span>`:''}</button>`;
  });
  const last=Math.min(n-1,unlocked),lp=pos(last),side=lp.x<50?1:-1;
  const av=`<img class="bn-av" src="${B.heroStand('down')}" alt="You are here" style="left:calc(${lp.x}% + ${side*54}px);top:${lp.y+4}px">`;
  host.innerHTML=`<div class="bm-top"><button class="btn small" data-act="back" aria-label="Back to Korea map">◀ MAP</button><b>SEOUL</b><span style="width:70px"></span></div>
   <div class="bm-sub">TRAVEL SEOUL<small>Follow the trail through the capital and learn Korean on the way.</small></div>
   <div class="bm-prog"><span>Travel Progress: <b>${cleared}/${n}</b></span><span>★ ${stars}/${n*3}</span></div>
   <div id="bm-scroll"><div id="bm-trail" style="height:${H}px"><svg viewBox="0 0 390 ${H}" width="390" height="${H}" aria-hidden="true"><path d="${path}" fill="none" stroke="#0b1e4a" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><path d="${path}" fill="none" stroke="#fff3d9" stroke-width="5" stroke-dasharray="10 8" stroke-linejoin="round"/></svg>${nodes}${av}</div></div>
   <div class="bm-foot"><button class="btn small navy" data-act="review">REVIEW</button><button class="btn small navy" data-tx="cards">SURVIVAL KOREAN</button></div>`;
  host.onclick=e=>{
    const b=e.target.closest('[data-sm=node]');if(!b)return;const i=+b.dataset.i;
    if(i>unlocked){B.toast&&B.toast('Complete the previous stop first.');return}SEOUL.intro?SEOUL.intro(i):startTalk(i)};
  const sc=$('#bm-scroll');sc.scrollTop=Math.max(0,lp.y-260);setTimeout(()=>{sc.scrollTop=Math.max(0,lp.y-260)},80);return true;
};
/* ---------- BONUS: guesthouse check-in (real-life conversation) ---------- */
const GH={title:'GUESTHOUSE CHECK-IN',npc:'clerk',props:['house','j_key'],cfg:{shelfLabel:'CHECK-IN',jeju:true,missions:[
  {koPrompt:true,en:'Listen to the staff and pick the matching picture.',ko:'여권을 보여 주세요.',rom:'yeogwoneul boyeo juseyo.',tr:'Please show your passport.',ok:'pp',add:{icon:'passport'},hint:'Hint: 여권 = passport.',
   options:[O('tc','교통카드','gyotongkadeu','transport card','tcard'),O('pp','여권','yeogwon','passport','passport'),O('at','비행기 표','bihaenggi pyo','plane ticket','airticket')]},
  {koPrompt:true,en:'Listen to the staff and pick the matching picture.',ko:'열쇠를 받으세요.',rom:'yeolsoereul badeuseyo.',tr:'Please take the key.',ok:'ky',add:{icon:'j_key'},hint:'Hint: 열쇠 = key.',
   options:[O('bg','가방','gabang','bag','bag'),O('ky','열쇠','yeolsoe','key','j_key'),O('bk','책','chaek','book','book')]},
  {en:'Ask the staff for the Wi-Fi password.',ko:'와이파이 비밀번호가 뭐예요?',rom:'waipai bimilbeonhoga mwoyeyo?',tr:'What is the Wi-Fi password?',ok:'wf',add:{icon:'sky'},
   options:[SOLO('wc','화장실이 어디예요?','hwajangsiri eodiyeyo?'),SOLO('wf','와이파이 비밀번호가 뭐예요?','waipai bimilbeonhoga mwoyeyo?'),SOLO('pr','이거 얼마예요?','igeo eolmayeyo?')]},
  {en:'Ask what time breakfast is.',ko:'아침은 몇 시예요?',rom:'achimeun myeot siyeyo?',tr:'What time is breakfast?',ok:'bf',add:{icon:'tea'},
   options:[SOLO('dn','저녁은 뭐예요?','jeonyeogeun mwoyeyo?'),SOLO('co','체크아웃은 어디예요?','chekeuauseun eodiyeyo?'),SOLO('bf','아침은 몇 시예요?','achimeun myeot siyeyo?')]},
  {en:'Say that you want to stay two nights.',ko:'이틀 묵고 싶어요.',rom:'iteul mukgo sipeoyo.',tr:'I want to stay two nights.',ok:'t2',add:{icon:'j_cal'},
   options:[SOLO('t1','하루 묵고 싶어요.','haru mukgo sipeoyo.'),SOLO('t3','사흘 묵고 싶어요.','saheul mukgo sipeoyo.'),SOLO('t2','이틀 묵고 싶어요.','iteul mukgo sipeoyo.')]}
 ],final:{icons:['house','j_key'],msg:'Check-in complete! Enjoy your stay.',reward:'jeju_guest_key',word:'편히 쉬세요',tip:'Tip: Ask the staff the day before about the check-out time.',btn:'BACK TO MAP ▶'}}};
J.guest=function(){
  const stage={id:'jeju_guest',seoul:true,nameKo:'게스트하우스',bg:{img:'assets/bg-jeju-seongeup.webp',pos:'center',tint:'rgba(0,0,0,0)'},npcImg:'assets/npc-clerk.png?v=4',props:GH.props,miniGameType:'seoulSeq',miniGameTitle:GH.title,miniGameConfig:GH.cfg};
  B.miniOnly(stage,()=>{const fin=()=>go('map',buildMap);window.TRAVELX?TRAVELX.after('jeju','guest',fin):fin()});
};

/* ---------- JEJU CULTURE DEX (stories + quiz) ---------- */
const KC='kq.jejuCulture';
const CUL=[
 {id:'gamgyul',ko:'감귤',rom:'gamgyul',en:'Tangerine',icon:'j_tang',st:1,story:'Jeju is famous for tangerines. Many are grown on the island, and markets sell them fresh, as juice, and in desserts.',clue:'Which word means "tangerine"?',wrong:['정낭','우산']},
 {id:'hallabong',ko:'한라봉',rom:'hallabong',en:'Hallabong',icon:'j_halla',st:1,story:'A sweet citrus fruit with a bump on top. The name comes from Hallasan, the mountain in the middle of Jeju.',clue:'Which word is the citrus named after Mt. Halla?',wrong:['돌담','바람']},
 {id:'seongsan',ko:'성산일출봉',rom:'seongsan ilchulbong',en:'Seongsan Ilchulbong',icon:'j_mount',st:2,story:'A volcanic crater by the sea, famous for sunrise views. It is part of the UNESCO World Heritage site "Jeju Volcanic Island and Lava Tubes".',clue:'Which place name means "Sunrise Peak" in Seongsan?',wrong:['성읍민속촌','협재']},
 {id:'udo',ko:'우도',rom:'udo',en:'Udo Island',icon:'j_ferry',st:3,story:'A small island next to Jeju, reached by ferry. The name means "cow island". Visitors ride bikes around it and eat peanut ice cream.',clue:'Which word is the small island you reach by ferry?',wrong:['한라산','중문']},
 {id:'harubang',ko:'돌하르방',rom:'dol-hareubang',en:'Dol Hareubang',icon:'j_harubang',st:4,story:'Stone statues carved from volcanic rock. "Dol" is stone, and "hareubang" is the Jeju word for grandfather. They are a symbol of Jeju.',clue:'Which word is the stone grandfather statue?',wrong:['테왁','정낭']},
 {id:'jeongnang',ko:'정낭',rom:'jeongnang',en:'Jeongnang (gate poles)',icon:'j_gate',st:4,story:'Wooden poles placed across a house gate instead of a door. How the poles are set tells visitors whether the people are at home.',clue:'Which word is the gate poles of a traditional Jeju house?',wrong:['초가집','돌담']},
 {id:'doldam',ko:'돌담',rom:'doldam',en:'Stone wall',icon:'j_wall',st:4,story:'Walls piled up from black volcanic stones. They protect fields and houses from Jeju\'s strong winds.',clue:'Which word is the stone wall that blocks the wind?',wrong:['정낭','우산']},
 {id:'chogajip',ko:'초가집',rom:'chogajip',en:'Thatched house',icon:'j_thatch',st:4,story:'A traditional house with a straw roof. The roof is tied down with ropes so strong winds cannot blow it away.',clue:'Which word is a house with a straw roof?',wrong:['돌하르방','현무암']},
 {id:'cheonjiyeon',ko:'천지연폭포',rom:'cheonjiyeon pokpo',en:'Cheonjiyeon Falls',icon:'j_waterfall',st:5,story:'A waterfall in Seogwipo that drops into a green pool. The name joins sky (천), earth (지) and pond (연).',clue:'Which word means "Cheonjiyeon Falls"?',wrong:['성산일출봉','우도']},
 {id:'hyeonmuam',ko:'현무암',rom:'hyeonmuam',en:'Basalt',icon:'j_basalt',st:6,story:'Dark rock formed when lava cools. It is full of small holes, and Jeju\'s stone walls and statues are made from it.',clue:'Which word is the dark volcanic rock full of holes?',wrong:['용암','화산']},
 {id:'jusangjeolli',ko:'주상절리',rom:'jusangjeolli',en:'Columnar cliffs',icon:'j_pillar',st:6,story:'Tall rock columns made when lava cooled and cracked. You can see them on the coast near Jungmun.',clue:'Which word means the tall rock-column cliffs?',wrong:['돌담','폭포']},
 {id:'haenyeo',ko:'해녀',rom:'haenyeo',en:'Haenyeo (women divers)',icon:'j_float',st:7,story:'Women who dive without air tanks to gather seafood. Jeju haenyeo culture is on UNESCO\'s Intangible Cultural Heritage list (2016). They are trained divers. Never try it without training.',clue:'Which word means the women divers of Jeju?',wrong:['감귤','한라봉'],link:'https://ich.unesco.org/en/RL/culture-of-jeju-haenyeo-women-divers-01068'}
];
const cget=()=>jget(KC,{}),culOpen=c=>(+localStorage.getItem('kq.unlock.realjeju')||0)>=c.st+1;
J.culture=function(){
  const st=document.getElementById('stage')||document.body,el=document.createElement('div');el.className='jq jcu';st.appendChild(el);
  let sel=null,fb='';
  const close=()=>el.remove();
  function render(){
    const g=cget(),seen=CUL.filter(c=>g[c.id]).length,solved=CUL.filter(c=>g[c.id]===2).length;
    let h=`<div class="jq-box"><div class="jq-h">JEJU CULTURE DEX <small>SEEN ${seen}/${CUL.length} · QUIZ ${solved}/${CUL.length}${solved===CUL.length?' · 🏅 CULTURE GUIDE':''}</small></div><div class="jq-n">Stories unlock as you clear stops. Facts are simplified for learners.</div>
     <div class="jcu-grid">${CUL.map(c=>{const o=culOpen(c);return `<button class="jcu-c ${o?'on':''} ${g[c.id]===2?'done':''} ${sel===c.id?'sel':''}" data-cu="${o?c.id:''}" aria-label="${o?esc(c.en):'locked'}">${o?ic(c.icon,34):ic('lock',24,'gray')}</button>`}).join('')}</div>`;
    const c=CUL.find(x=>x.id===sel);
    if(c){const opts=B.shuffle([c.ko,...c.wrong]);
      h+=`<div class="jcu-det">${ic(c.icon,56)}<div><b class="jcu-ko">${c.ko}</b> <button class="btn small navy" data-cu="say" data-ko="${esc(c.ko)}">♪</button><em>${esc(c.rom)} · ${esc(c.en)}</em><p>${esc(c.story)}</p>${c.link?`<a href="${c.link}" target="_blank" rel="noopener">UNESCO source</a>`:''}</div></div>
       <div class="jq-t">QUIZ · ${esc(c.clue)}</div><div class="jq-ch">${opts.map(o=>`<button class="btn navy" data-cu="ans" data-a="${esc(o)}"><span>${o}</span></button>`).join('')}</div><div class="jq-fb">${fb}</div>`}
    else h+='<div class="bag-empty">Tap an unlocked picture to read its story.</div>';
    h+=`<div class="jc-btns"><button class="btn small" data-cu="close">CLOSE</button></div></div>`;
    el.innerHTML=h;
  }
  el.addEventListener('click',e=>{
    const b=e.target.closest('[data-cu]');if(!b)return;const a=b.dataset.cu;
    if(a==='close')close();
    else if(a==='say')hear(b.dataset.ko);
    else if(a==='ans'){const c=CUL.find(x=>x.id===sel),g=cget();
      if(b.dataset.a===c.ko){g[c.id]=2;jset(KC,g);fb='✔ Correct! '+c.ko+' = '+c.en;hear(c.ko);render()}
      else{b.disabled=true;fb='✘ Not quite. Read the story again and try another word.';el.querySelector('.jq-fb').textContent=fb}}
    else if(a){const c=CUL.find(x=>x.id===a);if(c){sel=a;fb='';const g=cget();if(!g[c.id]){g[c.id]=1;jset(KC,g)}render()}}
  });
  render();
};

/* ---------- map bar (JEJU LANGUAGE button + counters) ---------- */
J.mapBar=function(){
  if(typeof curMode==='undefined'||curMode!=='realjeju'){const o=$('#jmapbar');o&&o.remove();return}
  let bar=$('#jmapbar');if(!bar){bar=document.createElement('div');bar.id='jmapbar';$('#stampc').after(bar)}
  const inv=Object.keys(S.jejuInv()).length;
  bar.innerHTML=`<span>SOUVENIRS ${inv}/${SOUV_N} · WORDS ${gotN()}/30</span><button class="btn small navy" data-jm="quest">JEJU LANGUAGE</button>`;
  bar.onclick=e=>{if(e.target.closest('[data-jm]'))J.quest()};
};

/* ---------- Word Rush result: learned words, ending ---------- */
J.onResult=function(g,clear){
  if(!clear)return;
  const L=jget(KL,{});MODES.realjeju.levels[g.li].words.forEach(w=>{L[w.k]=1});jset(KL,L);
  if(g.li===7)setTimeout(J.ending,900);
};
function stats(){
  const M=MODES.realjeju,stars=M.levels.reduce((a,_,i)=>a+(+localStorage.getItem('kq.star.realjeju.'+i)||0),0);
  return {stamps:Math.min(8,+localStorage.getItem('kq.unlock.realjeju')||0),stars,souv:Object.keys(S.jejuInv()).length,words:Object.keys(jget(KL,{})).length,expr:gotN()};
}
J.ending=function(){
  if((+localStorage.getItem('kq.unlock.realjeju')||0)<8)return;
  const st=document.getElementById('stage')||document.body,el=document.createElement('div');el.className='jq jend';st.appendChild(el);
  el.innerHTML=`<div class="je-bg"></div><div class="je-sun"></div><div class="jq-box je-box"></div>`;
  const box=el.querySelector('.je-box');let step=0,reply=null;
  const ans=[['정말 재미있었어요','jeongmal jaemiisseosseoyo','It was really fun.','저도 즐거웠어요.','jeodo jeulgeowosseoyo.','I enjoyed it too.'],['좋은 사람들을 많이 만났어요','joeun saramdeureul mani mannasseoyo','I met many good people.','다행이에요!','dahaengiyeyo!','I am glad!'],['다음에 또 오고 싶어요','daeume tto ogo sipeoyo','I want to come again.','언제든지 환영이에요.','eonjedeunji hwanyeongieyo.','You are always welcome.']];
  function talk(){
    const npc='<img class="je-npc" src="assets/npc-haenyeo-smile.png" alt="">';
    box.innerHTML=`${npc}<div class="jc-j">제주 여행은 어땠어요?</div><div class="jc-r">jeju yeohaengeun eottaesseoyo?</div><div class="jq-n">How was your trip to Jeju?</div>
     <div class="jq-ch">${ans.map((a,i)=>`<button class="btn navy" data-e="ans" data-i="${i}"><span>${a[0]}</span><small>${a[1]} · ${a[2]}</small></button>`).join('')}</div>`;
    setTimeout(()=>hear('제주 여행은 어땠어요?'),300);
  }
  function bye(i){
    const a=ans[i];box.innerHTML=`<img class="je-npc" src="assets/npc-haenyeo-smile.png" alt=""><div class="jc-j">${a[3]}</div><div class="jc-r">${a[4]} · ${a[5]}</div><hr>
     <div class="jc-j">여행하느라 정말 수고했어요.<br>다음에 또 만나요!</div><div class="jc-r">yeohaenghaneura jeongmal sugohaesseoyo. daeume tto mannayo!</div><div class="jq-n">You worked hard on this trip. See you again!</div>
     <div class="jq-n">OPTIONAL GREETING CARDS</div><div class="jc-list"><button class="jl on" data-e="card" data-id="jeju_word_08">고맙수다</button><button class="jl on" data-e="card" data-id="jeju_word_22">또시 꼭 옵서양</button></div><div id="je-card"></div>
     <div class="jc-btns"><button class="btn" data-e="sum">NEXT ▶</button></div>`;
    el.classList.add('sunset');hear('여행하느라 정말 수고했어요. 다음에 또 만나요!');
  }
  function summary(){
    const s=stats();box.innerHTML=`<div class="jq-h">TRAVEL JEJU COMPLETED</div><div class="jc-j">JEJU ISLAND EXPLORER</div><div class="jc-r">제주 탐험가</div>
     <div class="je-st"><div><span>PASSPORT STAMPS</span><b>${s.stamps}/8</b></div><div><span>TOTAL STARS</span><b>${s.stars}/24</b></div><div><span>SOUVENIRS</span><b>${s.souv}/${SOUV_N}</b></div><div><span>LEARNED WORDS</span><b>${s.words}/80</b></div><div><span>JEJU EXPRESSIONS</span><b>${s.expr}/30</b></div></div>
     <div class="jq-n">You do not need all 30 expressions to finish. Collect more any time!</div>
     <div class="jq-ch"><button class="btn navy small" data-e="passport">VIEW PASSPORT</button><button class="btn navy small" data-e="box">JEJU BOX</button><button class="btn navy small" data-e="replay">REPLAY</button><button class="btn small" data-e="world">BACK TO WORLD MAP</button></div>`;
    const b=jget(KE,{});b.done=Date.now();jset(KE,b);
  }
  el.addEventListener('click',e=>{
    const b=e.target.closest('[data-e]');if(!b)return;const a=b.dataset.e;
    if(a==='ans')bye(+b.dataset.i);
    else if(a==='card'){const c=CARDS.find(x=>x.id===b.dataset.id);$('#je-card').innerHTML=cardHTML(c,{btns:true});}
    else if(a==='sum')summary();
    else if(a==='passport'||a==='box'){el.remove();if(a==='box'){jtab='souv'}go('bag',buildBag);setTimeout(()=>{const s=document.querySelector('.slot[data-slot='+(a==='box'?'jeju':'passport')+']');s&&s.click()},1800)}
    else if(a==='replay'){el.remove();go('map',buildMap)}
    else if(a==='world'){el.remove();go('worldmap')}
  });
  el.addEventListener('click',e=>{const b=e.target.closest('[data-jc]');if(!b||b.disabled)return;if(b.dataset.jc==='collect'){if(collect(b.dataset.id)){B.toast&&B.toast('Collected! '+gotN()+'/30');checkBadge()}b.disabled=true;b.textContent='COLLECTED ✓'}else if(b.dataset.jc==='listen')hear(b.dataset.ko)});
  talk();
};
})();
