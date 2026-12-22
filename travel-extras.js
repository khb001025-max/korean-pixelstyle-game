/* TRAVEL MODE EXTRAS: 서울·제주 보너스 서브 미션 12개 + SURVIVAL KOREAN 카드 + 천천히 말해 주세요(SLOW/HELP).
   - 메인 스테이지(서울 13 / 제주 8)의 ID·순서·대화·미니게임·WORD RUSH는 그대로 두고, 기존 미니게임이 끝난 뒤 PLAY/SKIP 제안으로 끼워 넣는다.
   - 엔진은 seoul-stops.js의 seoulSeq(B.miniOnly) 재사용. 추가 미션 종류(body / stops / ride)는 B.seoulKinds에 등록.
   - 저장 키: kq.travelx.<real|jeju>.<id> = 1 완료 / 2 건너뜀, kq.tx.* (카드 복습, 표시 설정). 기존 kq.* 키와 겹치지 않는다.
   - 모든 한국어·로마자·영어는 AI가 작성한 학습용 초안이며 원어민/전문가 검수 전이다. 노선·시간·가격·번호 안내는 학습용 가상 설정이다.
   - 건강·안전 미션은 시간 제한·하트·별 차감이 없고, 실제 전화 연결이나 의료 조언을 하지 않는다. */
(function(){
'use strict';
const B=window.BUSAN,S=window.SEOUL,J=window.JEJU;if(!B||!S||!B.seoulKinds||!J)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=B.esc,hear=(k,s)=>B.say(k,s);
const K=B.seoulKinds,TX=window.TRAVELX={};
const lsg=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},lss=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

/* ---------- tiny builders ---------- */
const O=(id,ko,rom,en,icon,x)=>Object.assign({id,ko,rom,en,icon},x||{});
const Tx=(id,ko,rom,en,x)=>Object.assign({id,ko,rom,en},x||{});
/* dialogue turn: NPC line (Korean + romanization + English) -> choose your reply by reading an English goal */
const turn=(who,n,goal,a,wr,reply,board)=>({npc:n?{who,ko:n[0],rom:n[1],en:n[2]}:null,list:true,en:goal,ko:a[0],rom:a[1],tr:a[2],ok:'a',reply:reply?{ko:reply[0],rom:reply[1],en:reply[2]}:null,board,
  options:[Tx('a',a[0],a[1],a[2]),...wr.map((w,i)=>Tx('w'+i,w[0],w[1],w[2]))]});
/* listening mission: Korean audio + sentence, picture-only choices */
const hearPic=(goal,ko,rom,tr,ok,opts,x)=>Object.assign({koPrompt:true,en:goal,ko,rom,tr,ok,options:opts},x||{});
const SAFE='<b>LEARNING ONLY.</b> This game does not give medical or safety advice. In a real emergency, ask people nearby for help or call the emergency number.';

/* ---------- extra mission kinds ---------- */
/* body: touch the body part you hear */
K.body={
 html(m){return `<div class="tx-body"><div class="tx-fig"><i class="ar l"></i><i class="ar r"></i>
  <button class="bp hd" data-g="bpart" data-id="head" aria-label="body part"></button><button class="bp nk" data-g="bpart" data-id="neck" aria-label="body part"></button>
  <button class="bp tr" data-g="bpart" data-id="belly" aria-label="body part"></button><button class="bp lg l" data-g="bpart" data-id="leg" aria-label="body part"></button><button class="bp lg r" data-g="bpart" data-id="leg" aria-label="body part"></button></div></div>`},
 click(g,b,api,m){
  if(g!=='bpart'||api.locked())return;
  if(b.dataset.id===m.target){$$('.tx-fig .bp[data-id="'+m.target+'"]').forEach(x=>x.classList.add('ok'));api.ok(`${m.partKo} = ${m.partEn}. ${m.tr}`,m.sayOk||m.partKo)}
  else{b.classList.add('bad');api.miss(null,'That is a different body part. Listen again!')}
 },
 hint(m,on,api){$$('.tx-fig .bp[data-id="'+m.target+'"]').forEach(x=>x.classList.toggle('hintbp',on))}
};
/* stops: a bus with announcements; press GET OFF at the right stop */
let sp={cur:-1,t:0};
K.stops={
 html(m){sp={cur:-1,t:0};return `<div class="tx-line">${m.stops.map((s,i)=>`<span class="tx-st" id="tx-st${i}"><i></i><b>${esc(s[0])}</b><small class="pk-h">${esc(s[1])}</small></span>`).join('')}</div>
  <div class="tx-busbar"><span id="tx-bus">${B.ico('j_bus',40)}</span></div><div class="pk-bud" id="tx-ann">The bus is starting...</div>
  <div class="bi-btns"><button class="btn" data-g="getoff">🔔 GET OFF</button></div>`},
 mount(m,api){
  const n=m.stops.length,tick=()=>{if(api.locked()||window.__hbOpen)return;sp.cur=(sp.cur+1)%n;const s=m.stops[sp.cur];
    $$('.tx-st').forEach((e,i)=>e.classList.toggle('next',i===sp.cur));
    const bus=$('#tx-bus');if(bus)bus.style.left=((sp.cur+.5)/n*100)+'%';
    const a=$('#tx-ann');if(a)a.textContent='🔊 …';api.hear(`다음 정류장은 ${s[0]}입니다.`)};
  api.ctx.after(tick,700);api.ctx.every(tick,4200);
 },
 click(g,b,api,m){
  if(g!=='getoff'||api.locked())return;
  if(sp.cur<0){api.fb('Wait for the announcement first.',false);return}
  const s=m.stops[sp.cur];
  if(s[0]===m.target){b.disabled=true;api.ok(m.okMsg,m.sayOk)}
  else api.miss(null,`That was ${s[1]}. Listen for your stop: ${m.targetEn}.`);
 },
 hint(m,on,api){api.fb(on?m.hint:'',true)}
};
/* ride: coastal cycling. Pick LEFT / STRAIGHT / RIGHT in order. A wrong choice never crashes: you choose again at the same fork. */
let rd={i:0};
K.ride={
 html(m){rd={i:0};return `<div class="tx-road tx-cyc" id="tx-road">
   <span class="tx-lm">${(m.lm||[]).map(x=>`<em>${B.ico(x,38)}</em>`).join('')}</span><span class="tx-wx">${m.wx||''}</span><img class="tx-rider" id="tx-rider" alt="" src="assets/jeju-bike-sheet.webp" style="visibility:hidden"></div>
  <div class="pk-bud" id="tx-rp"></div>
  <div class="tx-dir"><button class="btn" data-g="rd" data-id="l" aria-label="left">◀</button><button class="btn" data-g="rd" data-id="s" aria-label="straight">▲</button><button class="btn" data-g="rd" data-id="r" aria-label="right">▶</button></div>`},
 mount(m){draw(m);rideAnim()},
 click(g,b,api,m){
  if(g!=='rd'||api.locked()||rd.busy)return;const id=b.dataset.id;
  if(id!==m.seq[rd.i]){api.miss(null,'Not that way. Listen again. You can choose again at this fork.');return}
  rd.i++;const r=$('#tx-rider');if(r){rideMove(id)}
  const road=$('#tx-road');if(road){road.classList.remove('mv');void road.offsetWidth;road.classList.add('mv')}
  draw(m);api.hear(id==='l'?'왼쪽':id==='r'?'오른쪽':'직진');
  if(rd.i>=m.seq.length)api.ok('Nice riding! '+m.tr,m.sayOk||m.ko);else api.fb('Good! Now the next fork.',true);
 },
 hint(m,on,api){api.fb(on?m.hint:'',true)}
};
/* 자전거 모션: 스프라이트 시트(assets/jeju-bike-sheet.webp)의 뒷모습 줄(2행) 4프레임을 흰 배경 제거 후 제자리에서 반복 재생 */
let rideFrames=null,rideTimer=0,rideSet='b';
function loadRideFrames(cb){
 if(rideFrames)return cb(rideFrames);
 const im=new Image();im.onload=()=>{
  const cw=im.width/4,ch=im.height/4,res={};
  /* 행: 뒷모습(2행)=b, 왼쪽을 보고 달림(3행)=l, 오른쪽을 보고 달림(4행)=r */
  [['b',1],['l',2],['r',3]].forEach(([key,row])=>{
   const cs=[];let bb=[1e9,1e9,-1,-1];
   for(let f=0;f<4;f++){
    const c=document.createElement('canvas');c.width=Math.round(cw);c.height=Math.round(ch);const x=c.getContext('2d');x.drawImage(im,f*cw,row*ch,cw,ch,0,0,c.width,c.height);
    const id=x.getImageData(0,0,c.width,c.height),d=id.data,W=c.width,H=c.height,seen=new Uint8Array(W*H),st=[];
    const bg=i=>d[i]>215&&d[i+1]>215&&d[i+2]>215&&Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2])<28;
    for(let k=0;k<W;k++){st.push(k,(H-1)*W+k)}for(let k=0;k<H;k++){st.push(k*W,k*W+W-1)}
    while(st.length){const p=st.pop();if(seen[p])continue;seen[p]=1;if(!bg(p*4))continue;d[p*4+3]=0;const px=p%W,py=(p/W)|0;if(px>0)st.push(p-1);if(px<W-1)st.push(p+1);if(py>0)st.push(p-W);if(py<H-1)st.push(p+W)}
    x.putImageData(id,0,0);cs.push(c);
    for(let y=0;y<H;y++)for(let xx=0;xx<W;xx++)if(d[(y*W+xx)*4+3]>0){if(xx<bb[0])bb[0]=xx;if(y<bb[1])bb[1]=y;if(xx>bb[2])bb[2]=xx;if(y>bb[3])bb[3]=y}
   }
   const w=bb[2]-bb[0]+1,h=bb[3]-bb[1]+1;
   res[key]={f:cs.map(c=>{const o=document.createElement('canvas');o.width=w;o.height=h;o.getContext('2d').drawImage(c,bb[0],bb[1],w,h,0,0,w,h);return o.toDataURL('image/png')}),ar:w/h};
  });
  rideFrames=res;cb(res)};
 im.src='assets/jeju-bike-sheet.webp';
}
/* 프레임 세트 교체(b/l/r). 옆모습은 가로로 넓어서 폭을 키운다 */
function rideLook(k){const r=$('#tx-rider');if(!r||!rideFrames)return;rideSet=k;const s=rideFrames[k];r.style.aspectRatio=s.ar;r.style.width=(k==='b'?104:150)+'px'}
function rideAnim(){
 clearInterval(rideTimer);rideSet='b';
 loadRideFrames(fr=>{const r=$('#tx-rider');if(!r)return;rideLook('b');let i=0;r.src=fr.b.f[0];r.style.visibility='visible';
  rideTimer=setInterval(()=>{const e=$('#tx-rider');if(!e){clearInterval(rideTimer);return}i=(i+1)%4;e.src=rideFrames[rideSet].f[i]},120)});
}
/* 선택 연출: 가운데 사거리까지 도로를 따라 올라간 뒤 왼쪽/오른쪽으로 사라짐, 직진은 위쪽 회색 보도에서 멈춤 */
function rideMove(id){
 const r=$('#tx-rider');if(!r||!r.animate)return;rd.busy=true;
 const T=(x,s)=>`translateX(calc(-50% + ${x}px)) scale(${s})`;
 const base={bottom:'2%',transform:T(0,1),opacity:1},jx={bottom:'46%',transform:T(0,.5),opacity:1};
 const fin=()=>{rd.busy=false;rideLook('b');const e=$('#tx-rider');if(!e)return;e.getAnimations().forEach(a=>a.cancel());e.animate([{opacity:0},{opacity:1}],{duration:350,fill:'none'})};
 r.style.transformOrigin='50% 100%';
 let a;
 if(id==='s'){a=r.animate([base,{bottom:'56%',transform:T(0,.34),opacity:1}],{duration:1500,easing:'ease-in',fill:'forwards'});a.onfinish=()=>setTimeout(fin,900)}
 else{const dx=(id==='l'?-1:1)*320;setTimeout(()=>rideLook(id),1150);a=r.animate([base,{...jx,offset:.55},{bottom:'46%',transform:T(dx,.3),opacity:0}],{duration:2200,easing:'linear',fill:'forwards'});a.onfinish=fin}
}
function draw(m){const e=$('#tx-rp');if(e)e.innerHTML=`${m.from||'RIDE'} · FORK <b>${Math.min(rd.i+1,m.seq.length)}</b> / ${m.seq.length}`}

/* ---------- the 12 extras ---------- */
const EX=[];
const add=e=>EX.push(e);
const W=(k,r,m)=>({k,r,m});

/* A-1 SEOUL BUS TRIP (after the transport-card game at Incheon Airport) */
add({id:'bus',mode:'real',at:0,title:'SEOUL BUS TRIP',npc:'driver',props:['j_bus','tcard'],bgKo:'인천공항',
 goal:'Find the bus to Hongdae, check the destination, tap your transport card and get off at the right stop.',
 words:[W('버스','beoseu','bus'),W('정류장','jeongnyujang','bus stop'),W('기사님','gisanim','driver (polite)'),W('교통카드','gyotongkadeu','transport card'),W('목적지','mokjeokji','destination'),W('다음','daeum','next'),W('타다','tada','to ride'),W('내리다','naerida','to get off'),W('찍다','jjikda','to tap / to take (a photo)'),W('출발하다','chulbalhada','to depart')],
 missions:[
  turn('DRIVER',['어디에 가세요?','eodie gaseyo?','Where are you going?'],'The driver asks where you are going. Say you are going to Hongdae.',['홍대에 가요.','hongdaee gayo.','I am going to Hongdae.'],[['커피를 마셔요.','keopireul masyeoyo.','I drink coffee.'],['지갑이에요.','jigabieyo.','It is a wallet.']]),
  {en:'Find your bus. Which bus goes to Hongdae?',ko:'홍대행 버스예요.',rom:'hongdaehaeng beoseuyeyo.',tr:'It is the bus to Hongdae.',ok:'a',board:'<b>BUS FRONT SIGNS</b> (fictional)',
   options:[Tx('a','홍대행','hongdaehaeng','Bound for Hongdae'),Tx('b','강남행','gangnamhaeng','Bound for Gangnam'),Tx('c','인천공항행','incheon gonghanghaeng','Bound for Incheon Airport')]},
  turn('YOU',null,'Before you get on, ask the driver: "Does this bus go to Hongdae?"',['이 버스 홍대에 가요?','i beoseu hongdaee gayo?','Does this bus go to Hongdae?'],[['홍대가 맛있어요?','hongdaega masisseoyo?','Is Hongdae delicious?'],['버스가 어디에 있어요?','beoseuga eodie isseoyo?','Where is the bus?']],['네, 홍대에 가요.','ne, hongdaee gayo.','Yes, it goes to Hongdae.']),
  {kind:'tap',en:'The driver is saying something. Do what he asks.',ko:'교통카드를 찍어 주세요.',rom:'gyotongkadeureul jjigeo juseyo.',tr:'Please tap your transport card.',label:'TAP YOUR CARD',icon:'tcard',anim:'bus',okMsg:'Beep! ✓ Card accepted. The bus is leaving!',sayOk:'감사합니다'},
  {kind:'stops',en:'Listen to the announcements. Press GET OFF when you hear Hongdae.',ko:'다음 정류장은 홍대입구입니다.',rom:'daeum jeongnyujangeun hongdaeipguimnida.',tr:'The next stop is Hongdae Station.',stops:[['서울역','Seoul Station'],['홍대입구','Hongdae Station'],['강남역','Gangnam Station']],target:'홍대입구',targetEn:'Hongdae Station (홍대입구)',okMsg:'여기서 내려요. We get off here!',sayOk:'여기서 내려요',hint:'Hint: 홍대입구 = Hongdae Station.'}
 ],
 final:{icons:['j_bus','tcard'],msg:'You arrived at Hongdae by bus!',word:'안녕하세요',tip:'Practice phrases: 여기서 내려요. = I get off here. 버스에서 내려요. = I get off the bus. (The route and stop names are fictional.)'}});

/* A-2 SPECIAL FOOD ORDER (after ORDER MY MEAL at Hongdae) */
add({id:'food',mode:'real',at:1,title:'SPECIAL FOOD ORDER',npc:'cook',props:['bibimbap','gimbap','ramen'],bgKo:'홍대',
 goal:'Ask for less spicy food, leave out an ingredient, explain an allergy and ask what is in a dish.',
 words:[W('고기','gogi','meat'),W('채소','chaeso','vegetables'),W('달걀','dalgyal','egg'),W('우유','uyu','milk'),W('땅콩','ttangkong','peanut'),W('재료','jaeryo','ingredient'),W('알레르기','allereugi','allergy'),W('맵다','maepda','to be spicy'),W('빼다','ppaeda','to leave out'),W('들어 있다','deureo itda','to be included')],
 missions:[
  hearPic('Listen to the cook and choose how spicy the dish should be.','안 맵게 해 주세요.','an maepge hae juseyo.','Not spicy, please.','mild',[O('mild','순한 맛','sunhan mat','Not spicy','e:😌'),O('mid','보통 맛','botong mat','Medium','e:🌶️'),O('hot','아주 매운 맛','aju maeun mat','Very spicy','e:🔥')]),
  hearPic('Your bibimbap comes with these toppings. Listen and tap the one to take OUT.','고기 빼 주세요.','gogi ppae juseyo.','No meat, please.','meat',[O('rice','밥','bap','rice','e:🍚'),O('car','당근','danggeun','carrot','e:🥕'),O('meat','고기','gogi','meat','e:🥩'),O('egg','달걀','dalgyal','egg','e:🥚'),O('veg','채소','chaeso','vegetables','e:🥬')]),
  turn('STAFF',['혹시 알레르기 있어요?','hoksi allereugi isseoyo?','Do you have any allergies?'],'You have a peanut allergy. Tell the staff.',['땅콩 알레르기가 있어요.','ttangkong allereugiga isseoyo.','I have a peanut allergy.'],[['땅콩을 좋아해요.','ttangkongeul joahaeyo.','I like peanuts.'],['땅콩 하나 주세요.','ttangkong hana juseyo.','One peanut, please.']],null,'<b>LEARNING ONLY.</b> This game cannot tell you whether real food is safe. Always check with the staff and read labels.'),
  turn('YOU',null,'The menu info says this latte has milk and sugar. Ask the staff whether this dish contains milk.',['여기에 우유가 들어 있어요?','yeogie uyuga deureo isseoyo?','Is there milk in this?'],[['여기에 우유를 마셔요?','yeogie uyureul masyeoyo?','Do I drink milk here?'],['여기에 우유가 어디예요?','yeogie uyuga eodiyeyo?','Where is milk here?']],['네, 우유가 들어 있어요.','ne, uyuga deureo isseoyo.','Yes, it has milk. (practice answer)'],'<b>MENU INFO</b> (fictional)<br>Latte — 우유 milk · 설탕 sugar<br><b>LEARNING ONLY.</b> Always check real menus and ask the staff.')
 ],
 final:{icons:['bibimbap','e:🥜'],msg:'Your special order is ready!',word:'맛있게 드세요',tip:'Useful: 알레르기가 있어요 = I have an allergy. Show the staff your allergy in writing too.'}});

/* A-3 PHARMACY QUEST (after the residential-street directions). Open from the start in the SURVIVAL KOREAN menu. */
add({id:'pharm',mode:'real',at:6,always:true,title:'PHARMACY QUEST',npc:'vendor',props:['e:💊'],bgKo:'주택가',
 goal:'Tell the pharmacist where it hurts and learn basic body parts and symptoms. No timer, no hearts.',
 words:[W('약국','yakguk','pharmacy'),W('약','yak','medicine'),W('병원','byeongwon','hospital'),W('머리','meori','head'),W('배','bae','stomach'),W('목','mok','neck / throat'),W('다리','dari','leg'),W('열','yeol','fever'),W('기침','gichim','cough'),W('아프다','apeuda','to hurt')],
 missions:[
  turn('PHARMACIST',['어디가 아프세요?','eodiga apeuseyo?','Where does it hurt?'],'Tell the pharmacist your head hurts.',['머리가 아파요.','meoriga apayo.','My head hurts.'],[['머리가 예뻐요.','meoriga yeppeoyo.','My head is pretty.'],['머리가 어디예요?','meoriga eodiyeyo?','Where is the head?']],null,SAFE),
  turn('PHARMACIST',['열도 있어요?','yeoldo isseoyo?','Do you have a fever too?'],'Say that you do not have a fever.',['아니요, 열은 없어요.','aniyo, yeoreun eopseoyo.','No, I do not have a fever.'],[['열을 주세요.','yeoreul juseyo.','Please give me a fever.'],['열이 맛있어요.','yeori masisseoyo.','The fever is delicious.']]),
  turn('PHARMACIST',['더 궁금한 게 있어요?','deo gunggeumhan ge isseoyo?','Do you have any other questions?'],'Ask when you should take this medicine.',['이 약은 언제 먹어요?','i yageun eonje meogeoyo?','When do I take this medicine?'],[['이 약은 어디에 가요?','i yageun eodie gayo?','Where does this medicine go?'],['이 약을 입어요.','i yageul ibeoyo.','I wear this medicine.']]),
  {kind:'body',koPrompt:true,from:'BODY CHECK',en:'Listen to the patient and touch the body part.',ko:'머리가 아파요.',rom:'meoriga apayo.',tr:'My head hurts.',target:'head',partKo:'머리',partEn:'head'},
  {kind:'body',koPrompt:true,from:'BODY CHECK',en:'Listen again and touch the body part.',ko:'배가 아파요.',rom:'baega apayo.',tr:'My stomach hurts.',target:'belly',partKo:'배',partEn:'stomach'},
  {kind:'body',koPrompt:true,from:'BODY CHECK',en:'Listen again and touch the body part.',ko:'목이 아파요.',rom:'mogi apayo.',tr:'My throat hurts.',target:'neck',partKo:'목',partEn:'neck / throat'},
  {kind:'body',koPrompt:true,from:'BODY CHECK',en:'Listen again and touch the body part.',ko:'다리가 아파요.',rom:'dariga apayo.',tr:'My leg hurts.',target:'leg',partKo:'다리',partEn:'leg'},
  ...[['열이 있어요.','yeori isseoyo.','I have a fever.','fe'],['기침이 나요.','gichimi nayo.','I have a cough.','co'],['콧물이 나요.','konmuri nayo.','I have a runny nose.','ru'],['어지러워요.','eojireowoyo.','I feel dizzy.','di']].map(a=>
   hearPic('Listen and pick the picture that shows the symptom.',a[0],a[1],a[2],a[3],[O('fe','열이 있어요','yeori isseoyo','fever','e:🤒'),O('co','기침이 나요','gichimi nayo','cough','e:😷'),O('ru','콧물이 나요','konmuri nayo','runny nose','e:🤧'),O('di','어지러워요','eojireowoyo','dizzy','e:😵')],{from:'MATCH THE SYMPTOM'}))
 ],
 final:{icons:['e:💊','e:🏥'],msg:'You can explain how you feel in Korean!',word:'빨리 나으세요',tip:'Learning only: this game does not choose medicine or doses. Ask a pharmacist or doctor about real health problems.'}});

/* A-4 LOST & FOUND (after MEET MY FRIEND at Gangnam Station). Items are re-mixed every time. */
const LF=[
 {id:'wbk',n:'지갑',nr:'jigabeul',ne:'wallet',c:'검은색',cr:'geomeunsaek',ce:'black',sw:'#2b2b33',em:'👛'},
 {id:'wbr',n:'지갑',nr:'jigabeul',ne:'wallet',c:'갈색',cr:'galsaek',ce:'brown',sw:'#8a5a30',em:'👛'},
 {id:'bbl',n:'가방',nr:'gabangeul',ne:'bag',c:'파란색',cr:'paransaek',ce:'blue',sw:'#3f7fd0',em:'👜'},
 {id:'bbk',n:'가방',nr:'gabangeul',ne:'bag',c:'검은색',cr:'geomeunsaek',ce:'black',sw:'#2b2b33',em:'👜'},
 {id:'pwh',n:'휴대폰',nr:'hyudaeponeul',ne:'phone',c:'흰색',cr:'huinsaek',ce:'white',sw:'#ffffff',em:'📱'},
 {id:'urd',n:'우산',nr:'usaneul',ne:'umbrella',c:'빨간색',cr:'ppalgansaek',ce:'red',sw:'#e0503c',em:'☂️'}];
const lfIcon=x=>'e:'+x.em+'|'+x.sw;
add({id:'lost',mode:'real',at:11,title:'LOST & FOUND',npc:'clerk',props:['e:👛','bag'],bgKo:'강남역',
 goal:'Report a lost wallet, describe its color and find your item on the shelf. The items change every time.',
 words:[W('분실물','bunsilmul','lost item'),W('지갑','jigap','wallet'),W('가방','gabang','bag'),W('여권','yeogwon','passport'),W('휴대폰','hyudaepon','mobile phone'),W('우산','usan','umbrella'),W('검은색','geomeunsaek','black'),W('색깔','saekkkal','color'),W('잃어버리다','ireobeorida','to lose'),W('찾다','chatda','to look for')],
 build(){
  const t=B.shuffle(LF).slice(0,3),ms=[
   turn('STAFF',['뭘 잃어버렸어요?','mwol ireobeoryeosseoyo?','What did you lose?'],'The staff asks what you lost. Say you lost your wallet.',['지갑을 잃어버렸어요.','jigabeul ireobeoryeosseoyo.','I lost my wallet.'],[['지갑을 샀어요.','jigabeul sasseoyo.','I bought a wallet.'],['가방이 예뻐요.','gabangi yeppeoyo.','The bag is pretty.']]),
   turn('STAFF',['무슨 색이에요?','museun saegieyo?','What color is it?'],'Say that your wallet is black.',['검은색이에요.','geomeunsaegieyo.','It is black.'],[['두 개예요.','du gaeyo.','There are two.'],['시장이에요.','sijangieyo.','It is a market.']]),
   turn('STAFF',['이 지갑이에요?','i jigabieyo?','Is this your wallet?'],'The staff shows you a black wallet. Say that it is yours.',['네, 제 지갑이에요.','ne, je jigabieyo.','Yes, it is my wallet.'],[['아니요, 제 지갑이 아니에요.','aniyo, je jigabi anieyo.','No, it is not my wallet.'],['네, 이 지갑이 비싸요.','ne, i jigabi bissayo.','Yes, this wallet is expensive.']],['여기 있어요.','yeogi isseoyo.','Here you are.'])];
  const pool=LF.slice();
  t.forEach((x,i)=>{const others=B.shuffle(pool.filter(y=>y.id!==x.id)),same=others.filter(y=>y.n===x.n||y.c===x.c),opts=[x,...same.slice(0,2)];
    others.forEach(y=>{if(opts.length<4&&!opts.includes(y))opts.push(y)});
    ms.push(hearPic('Listen to the staff and pick the right item on the shelf.',`${x.c} ${x.n}을 찾아 주세요.`.replace(/(을)/,/[가-힣]$/.test(x.n)&&((x.n.charCodeAt(x.n.length-1)-0xAC00)%28)===0?'를':'을'),`${x.cr} ${x.nr} chaja juseyo.`,`Please find the ${x.ce} ${x.ne}.`,x.id,
     opts.map(o=>O(o.id,`${o.c} ${o.n}`,'',`${o.ce} ${o.ne}`,lfIcon(o),{n:1})),{from:'FIND MY ITEM',add:{icon:lfIcon(x)}}))});
  ms.push(hearPic('Listen and pick your passport.','제 여권을 찾고 있어요.','je yeogwoneul chatgo isseoyo.','I am looking for my passport.','pp',[O('pp','여권','yeogwon','passport','passport'),O('pw','휴대폰','hyudaepon','phone','e:📱|#ffffff'),O('bg','가방','gabang','bag','e:👜|#3f7fd0')],{from:'FIND MY ITEM',add:{icon:'passport'}}));
  return ms},
 final:{icons:['e:👛|#2b2b33','passport'],msg:'You found your belongings!',word:'여기 있어요',tip:'Real tip: report lost items quickly to the station office or the police. This shelf is fictional.'}});

/* A-5 HELP ME! (after the Han River picnic). Open from the start in the SURVIVAL KOREAN menu. */
const SIM='<b>SIMULATION</b> · No real call is made.<br><b>112</b> police · <b>119</b> fire / ambulance / rescue · <b>1330</b> Korea Travel Hotline (tourist information and interpreting; not for emergency rescue).';
add({id:'help',mode:'real',at:12,always:true,title:'HELP ME!',npc:'guard',props:['e:🚑'],bgKo:'여의도 한강공원',
 goal:'Ask for help when a friend is hurt, and learn what the numbers 112, 119 and 1330 are for. Simulation only. No timer, no hearts.',
 words:[W('경찰','gyeongchal','police'),W('구급차','gugeupcha','ambulance'),W('병원','byeongwon','hospital'),W('응급실','eunggeupsil','emergency room'),W('도움','doum','help'),W('사고','sago','accident'),W('전화','jeonhwa','phone call'),W('위험','wiheom','danger'),W('다치다','dachida','to get hurt'),W('부르다','bureuda','to call (someone)')],
 missions:[
  turn('PASSER-BY',['무슨 일이에요?','museun irieyo?','What is wrong?'],'Tell the person that your friend is hurt.',['친구가 다쳤어요.','chinguga dachyeosseoyo.','My friend is hurt.'],[['친구가 예뻐요.','chinguga yeppeoyo.','My friend is pretty.'],['친구를 만나요.','chingureul mannayo.','I am meeting my friend.']],null,SAFE),
  turn('PASSER-BY',['지금 어디에 있어요?','jigeum eodie isseoyo?','Where are you now?'],'Say that you are at the Han River Park.',['한강공원에 있어요.','hangang gongwone isseoyo.','I am at Han River Park.'],[['한강공원이 맛있어요.','hangang gongwoni masisseoyo.','Han River Park is delicious.'],['한강공원에 먹어요.','hangang gongwone meogeoyo.','I eat to Han River Park. (wrong)']]),
  turn('PASSER-BY',['구급차가 필요해요?','gugeupchaga piryohaeyo?','Do you need an ambulance?'],'Ask them to call an ambulance.',['네, 구급차를 불러 주세요.','ne, gugeupchareul bulleo juseyo.','Yes, please call an ambulance.'],[['아니요, 괜찮아요.','aniyo, gwaenchanayo.','No, it is fine.'],['네, 구급차가 예뻐요.','ne, gugeupchaga yeppeoyo.','Yes, the ambulance is pretty.']]),
  ...[['경찰을 불러 주세요.','gyeongchareul bulleo juseyo.','Please call the police.','p'],['구급차를 불러 주세요.','gugeupchareul bulleo juseyo.','Please call an ambulance.','a'],['관광 안내가 필요해요.','gwangwang annaega piryohaeyo.','I need tourist information.','t'],['불이 났어요.','buri nasseoyo.','There is a fire.','a']].map(a=>
   hearPic('Listen. Which number do you call? (Simulation)',a[0],a[1],a[2],a[3],[Tx('p','112','','Police',{say:'일일이'}),Tx('a','119','','Fire / Ambulance / Rescue',{say:'일일구'}),Tx('t','1330','','Korea Travel Hotline',{say:'일삼삼공'})],
    {from:'EMERGENCY CALL',board:SIM,reply:['네, 도와 드릴게요.','ne, dowa deurilgeyo.','Yes, we will help you. (Simulation)']}))
 ],
 final:{icons:['e:🚑','e:📞'],msg:'You know how to ask for help in Korean!',word:'도와주세요',tip:'1330 is for tourist information and interpreting. For emergencies, use 112 or 119. This game never calls real numbers.'}});

/* B-1 JEJU TAXI RIDE (Jeju Airport) */
const JT=[['동문시장으로 가 주세요.','dongmun sijangeuro ga juseyo.','Please take me to Dongmun Market.','m'],['성산일출봉으로 가 주세요.','seongsan ilchulbongeuro ga juseyo.','Please take me to Seongsan Ilchulbong.','s'],['천지연폭포로 가 주세요.','cheonjiyeon pokporo ga juseyo.','Please take me to Cheonjiyeon Falls.','c'],['협재해수욕장으로 가 주세요.','hyeopjae haesuyokjangeuro ga juseyo.','Please take me to Hyeopjae Beach.','h']];
const JD=()=>[O('m','동문시장','dongmun sijang','Dongmun Market','j_shop'),O('s','성산일출봉','seongsan ilchulbong','Seongsan Ilchulbong','j_mount'),O('c','천지연폭포','cheonjiyeon pokpo','Cheonjiyeon Falls','j_waterfall'),O('h','협재해수욕장','hyeopjae haesuyokjang','Hyeopjae Beach','j_beach')];
add({id:'taxi',mode:'jeju',at:0,title:'JEJU TAXI RIDE',npc:'driver',props:['j_car'],
 goal:'Tell a taxi driver where to go, ask how long it takes and ask to get off. (All times are fictional.)',
 words:[W('택시','taeksi','taxi'),W('기사님','gisanim','driver (polite)'),W('목적지','mokjeokji','destination'),W('주소','juso','address'),W('시장','sijang','market'),W('도착','dochak','arrival'),W('시간','sigan','time'),W('내리다','naerida','to get off'),W('세우다','seuda','to stop (a vehicle)'),W('걸리다','geollida','to take (time)')],
 missions:[
  turn('TAXI DRIVER',['어디로 가세요?','eodiro gaseyo?','Where to?'],'Ask the driver to take you to Dongmun Market.',['동문시장으로 가 주세요.','dongmun sijangeuro ga juseyo.','Please take me to Dongmun Market.'],[['동문시장에서 만나요.','dongmun sijangeseo mannayo.','Let us meet at Dongmun Market.'],['동문시장이 맛있어요.','dongmun sijangi masisseoyo.','Dongmun Market is delicious.']]),
  turn('TAXI DRIVER',['동문시장이요?','dongmun sijangiyo?','Dongmun Market?'],'Say yes, then ask how long it takes.',['네. 얼마나 걸려요?','ne. eolmana geollyeoyo?','Yes. How long does it take?'],[['네. 얼마예요?','ne. eolmayeyo?','Yes. How much is it?'],['네. 어디에 있어요?','ne. eodie isseoyo?','Yes. Where is it?']]),
  turn('TAXI DRIVER',['여기에서 내려 드릴까요?','yeogieseo naeryeo deurilkkayo?','Shall I let you out here?'],'Ask the driver to let you out here.',['네, 여기서 내려 주세요.','ne, yeogiseo naeryeo juseyo.','Yes, please let me out here.'],[['네, 여기서 타 주세요.','ne, yeogiseo ta juseyo.','Yes, please ride here.'],['아니요, 여기서 먹어요.','aniyo, yeogiseo meogeoyo.','No, I eat here.']]),
  ...JT.map(a=>hearPic('Listen to the destination and show the driver the right card.',a[0],a[1],a[2],a[3],JD(),{from:'SHOW YOUR DESTINATION'})),
  ...[['십 분 정도 걸려요.','sip bun jeongdo geollyeoyo.','It takes about ten minutes.','a','10 min'],['이십 분 정도 걸려요.','isip bun jeongdo geollyeoyo.','It takes about twenty minutes.','b','20 min'],['삼십 분 정도 걸려요.','samsip bun jeongdo geollyeoyo.','It takes about thirty minutes.','c','30 min']].map(a=>
   hearPic('Listen to the driver and pick the time.',a[0],a[1],a[2],a[3],[Tx('a','십 분','sip bun','10 minutes',{label:'10 min'}),Tx('b','이십 분','isip bun','20 minutes',{label:'20 min'}),Tx('c','삼십 분','samsip bun','30 minutes',{label:'30 min'}),Tx('d','한 시간','han sigan','1 hour',{label:'1 hr'})],{from:'HOW LONG DOES IT TAKE?',board:'<b>PRACTICE DATA.</b> All travel times here are fictional.'})),
  {kind:'tap',en:'The taxi arrived. Do what you hear.',ko:'여기서 내려 주세요.',rom:'yeogiseo naeryeo juseyo.',tr:'Please let me out here.',label:'GET OFF HERE',icon:'j_car',anim:'taxi',okMsg:'Thank you! 감사합니다.',sayOk:'감사합니다',from:'GET OFF HERE'},
  hearPic('Listen and choose where the taxi should stop.','시장 앞에 세워 주세요.','sijang ape sewo juseyo.','Please stop in front of the market.','m',[O('m','시장 앞','sijang ap','in front of the market','j_shop'),O('c','카페 앞','kape ap','in front of the cafe','coffee'),O('b','다리 앞','dari ap','in front of the bridge','bridge')],{from:'GET OFF HERE'})
 ],
 final:{icons:['j_car','j_shop'],msg:'You reached your destination!',word:'감사합니다',tip:'All times and fares are fictional practice data, not real Jeju taxi information.'}});

/* B-2 RENTAL CAR TROUBLE */
const RP=()=>[O('fu','기름이 부족해요','gireumi bujokhaeyo','low on fuel','e:⛽'),O('wa','차에 문제가 생겼어요','chae munjega saenggyeosseoyo','a problem with the car','e:⚠️'),O('pa','주차장을 찾고 있어요','juchajangeul chatgo isseoyo','looking for parking','e:🅿️'),O('ti','반납 시간을 바꾸고 싶어요','bannap siganeul bakkugo sipeoyo','change the return time','j_clock')];
add({id:'rental',mode:'jeju',at:0,title:'RENTAL CAR TROUBLE',npc:'clerk',props:['j_car','j_key'],
 goal:'Explain a problem with the rental car and ask for help. You do not need to know how to fix a car.',
 words:[W('시동','sidong','engine start'),W('기름','gireum','fuel'),W('주유소','juyuso','gas station'),W('주차장','juchajang','parking lot'),W('문제','munje','problem'),W('자동차','jadongcha','car'),W('반납','bannap','return (a rental)'),W('시간','sigan','time'),W('고장','gojang','breakdown'),W('변경하다','byeongyeonghada','to change')],
 missions:[
  turn('STAFF',['무슨 문제가 있으세요?','museun munjega isseuseyo?','Is there a problem?'],'Tell the staff there is a problem with the car.',['차에 문제가 생겼어요.','chae munjega saenggyeosseoyo.','There is a problem with the car.'],[['차에 문제가 없어요.','chae munjega eopseoyo.','There is no problem with the car.'],['차가 예뻐요.','chaga yeppeoyo.','The car is pretty.']]),
  turn('STAFF',['어떤 문제예요?','eotteon munjeyeyo?','What kind of problem?'],'Say that the car engine will not start.',['시동이 안 걸려요.','sidongi an geollyeoyo.','The engine will not start.'],[['시동이 잘 걸려요.','sidongi jal geollyeoyo.','The engine starts well.'],['시동이 맛있어요.','sidongi masisseoyo.','The engine is delicious.']]),
  turn('STAFF',['확인해 드릴게요.','hwaginhae deurilgeyo.','I will check it for you.'],'Thank the staff for helping you.',['네, 도와주셔서 감사합니다.','ne, dowajusyeoseo gamsahamnida.','Yes, thank you for helping me.'],[['네, 도와주세요.','ne, dowajuseyo.','Yes, please help me.'],['아니요, 확인했어요.','aniyo, hwaginhaesseoyo.','No, I checked it.']]),
  ...[['기름이 부족해요.','gireumi bujokhaeyo.','I am low on fuel.','fu'],['차에 문제가 생겼어요.','chae munjega saenggyeosseoyo.','There is a problem with the car.','wa'],['주차장을 찾고 있어요.','juchajangeul chatgo isseoyo.','I am looking for a parking lot.','pa'],['반납 시간을 바꾸고 싶어요.','bannap siganeul bakkugo sipeoyo.','I want to change the return time.','ti']].map(a=>hearPic("Listen and pick the picture that shows the traveler's problem.",a[0],a[1],a[2],a[3],RP(),{from:"WHAT'S THE PROBLEM?"})),
  turn('YOU',null,'Ask where the nearest gas station is.',['가까운 주유소가 어디예요?','gakkaun juyusoga eodiyeyo?','Where is the nearest gas station?'],[['가까운 약국이 어디예요?','gakkaun yakgugi eodiyeyo?','Where is the nearest pharmacy?'],['주유소가 몇 시예요?','juyusoga myeot siyeyo?','What time is the gas station?']]),
  turn('YOU',null,'Ask if you can change the return time.',['반납 시간을 바꿀 수 있어요?','bannap siganeul bakkul su isseoyo?','Can I change the return time?'],[['반납 시간이 얼마예요?','bannap sigani eolmayeyo?','How much is the return time?'],['반납 시간을 먹을 수 있어요?','bannap siganeul meogeul su isseoyo?','Can I eat the return time?']]),
  turn('YOU',null,'Say that you want to rent the car one more day.',['차를 하루 더 빌리고 싶어요.','chareul haru deo billigo sipeoyo.','I want to rent the car one more day.'],[['차를 하루 더 반납하고 싶어요.','chareul haru deo bannapago sipeoyo.','I want to return the car one more day.'],['차를 하루만 빌렸어요.','chareul harumman billyeosseoyo.','I rented the car for only one day.']])
 ],
 final:{icons:['j_car','j_key'],msg:'You explained the problem and asked for help!',word:'감사합니다',tip:'This mission teaches how to ask for help, not how to repair a car. Call the rental company for real breakdowns.'}});

/* B-3 GUESTHOUSE LIFE (after GUESTHOUSE CHECK-IN) */
const RM=()=>({tw:O('tw','수건','sugeon','towel','towel'),bl:O('bl','이불','ibul','blanket','e:🛏️'),ky:O('ky','열쇠','yeolsoe','key','j_key'),wf:O('wf','와이파이 공유기','waipai gongyugi','Wi-Fi router','e:📶'),sc:O('sc','여행 가방','yeohaeng gabang','travel bag','suitcase'),ac:O('ac','에어컨','eeokeon','air conditioner','e:❄️'),wi:O('wi','창문','changmun','window','e:🪟')});
add({id:'guest',mode:'jeju',at:'guest',title:'GUESTHOUSE LIFE',npc:'clerk',props:['house','towel'],
 goal:'After check-in, ask for extra items, explain a problem with the room and store your bag.',
 words:[W('숙소','sukso','accommodation'),W('객실','gaeksil','guest room'),W('수건','sugeon','towel'),W('이불','ibul','blanket'),W('창문','changmun','window'),W('에어컨','eeokeon','air conditioner'),W('짐','jim','luggage'),W('맡기다','matgida','to leave in someone\'s care'),W('닫다','datda','to close'),W('묵다','mukda','to stay (overnight)')],
 build(){const r=RM(),n=a=>a.map(k=>r[k]);return [
  turn('STAFF',['방은 괜찮으세요?','bangeun gwaenchanheuseyo?','Is the room okay?'],'Tell the staff the room is a little cold.',['방이 조금 추워요.','bangi jogeum chuwoyo.','The room is a little cold.'],[['방이 조금 비싸요.','bangi jogeum bissayo.','The room is a little expensive.'],['방이 어디예요?','bangi eodiyeyo?','Where is the room?']]),
  turn('STAFF',['더 필요한 게 있으세요?','deo piryohan ge isseuseyo?','Do you need anything else?'],'Ask if you can have one more blanket.',['이불 하나 더 주실 수 있어요?','ibul hana deo jusil su isseoyo?','Could you give me one more blanket?'],[['이불을 입어요.','ibureul ibeoyo.','I wear a blanket.'],['이불이 어디예요?','iburi eodiyeyo?','Where is the blanket?']]),
  turn('STAFF',['내일 체크아웃하세요?','naeil chekeuaut haseyo?','Are you checking out tomorrow?'],'Ask if you can leave your luggage until the afternoon.',['짐을 오후까지 맡겨도 돼요?','jimeul ohukkaji matgyeodo dwaeyo?','May I leave my bags until the afternoon?'],[['짐을 오후까지 먹어도 돼요?','jimeul ohukkaji meogeodo dwaeyo?','May I eat my bags until the afternoon?'],['짐이 어디예요?','jimi eodiyeyo?','Where is the luggage?']]),
  hearPic('Listen and pick what you need.','수건 두 장 더 주세요.','sugeon du jang deo juseyo.','Two more towels, please.','t2',[O('t1','수건 한 장','sugeon han jang','one towel','towel',{n:1}),O('t2','수건 두 장','sugeon du jang','two towels','towel',{n:2}),O('t3','수건 세 장','sugeon se jang','three towels','towel',{n:3})],{from:'GET YOUR ROOM READY'}),
  hearPic('Listen and pick what you need.','이불 하나 더 주세요.','ibul hana deo juseyo.','One more blanket, please.','bl',n(['tw','bl','ky']),{from:'GET YOUR ROOM READY'}),
  hearPic('Listen and pick the thing to close.','창문을 닫아 주세요.','changmuneul dada juseyo.','Please close the window.','wi',n(['ac','wi','wf']),{from:'GET YOUR ROOM READY'}),
  hearPic('Listen and pick the thing to turn off.','에어컨을 꺼 주세요.','eeokeoneul kkeo juseyo.','Please turn off the air conditioner.','ac',n(['wi','ac','tw']),{from:'GET YOUR ROOM READY'}),
  hearPic('Listen and pick what you want to leave with the staff.','짐을 맡기고 싶어요.','jimeul matgigo sipeoyo.','I want to leave my luggage.','sc',n(['sc','ky','bl']),{from:'GET YOUR ROOM READY'})]},
 final:{icons:['towel','e:🛏️','suitcase'],msg:'Your room is comfortable now!',word:'편히 쉬세요',tip:'Ask about check-out time and luggage storage the day before you leave.'}});

/* B-4 CHANGE YOUR PLAN (Udo) */
const PL=()=>({mu:O('mu','박물관','bangmulgwan','museum','e:🏛️'),ho:O('ho','숙소','sukso','guesthouse','house'),be:O('be','해변','haebyeon','beach','j_beach'),bk:O('bk','자전거','jajeongeo','bicycle','j_bicycle'),fe:O('fe','우도 배','udo bae','ferry to Udo','j_ferry'),sh:O('sh','시장','sijang','market','j_shop'),mo:O('mo','오름 산책로','oreum sanchaengno','hill trail','j_mount')});
add({id:'plan',mode:'jeju',at:3,title:'CHANGE YOUR PLAN',npc:'clerk',props:['j_ferry','j_umbrella'],
 goal:'The ferry is cancelled because of strong wind (a made-up situation). Ask about tomorrow, cancel your ticket and choose a new plan.',
 words:[W('결항','gyeolhang','cancelled (ferry / flight)'),W('취소','chwiso','cancellation'),W('환불','hwanbul','refund'),W('일정','iljeong','schedule'),W('날씨','nalssi','weather'),W('바람','baram','wind'),W('내일','naeil','tomorrow'),W('확인하다','hwaginhada','to check'),W('변경하다','byeongyeonghada','to change'),W('출발하다','chulbalhada','to depart')],
 build(){const p=PL(),n=a=>a.map(k=>p[k]);return [
  turn('STAFF',['바람이 많이 불어서 오늘은 배가 안 떠요.','barami mani bureoseo oneureun baega an tteoyo.','Because of the strong wind, the boat is not leaving today.'],'Ask if the boat leaves tomorrow.',['내일은 배가 출발해요?','naeireun baega chulbalhaeyo?','Does the boat leave tomorrow?'],[['내일은 배가 맛있어요?','naeireun baega masisseoyo?','Is the boat delicious tomorrow?'],['어제는 배가 출발했어요?','eojeneun baega chulbalhaesseoyo?','Did the boat leave yesterday?']]),
  turn('STAFF',['내일 아침에 다시 확인해 주세요.','naeil achime dasi hwaginhae juseyo.','Please check again tomorrow morning.'],'Ask if you can cancel your ticket.',['표를 취소할 수 있어요?','pyoreul chwisohal su isseoyo?','Can I cancel my ticket?'],[['표를 예약할 수 있어요?','pyoreul yeyakhal su isseoyo?','Can I book a ticket?'],['표를 먹을 수 있어요?','pyoreul meogeul su isseoyo?','Can I eat the ticket?']]),
  turn('STAFF',['네, 취소하실 수 있어요.','ne, chwisohasil su isseoyo.','Yes, you can cancel.'],'Say that you will go somewhere else.',['그럼 다른 곳에 갈게요.','geureom dareun gose galgeyo.','Then I will go somewhere else.'],[['그럼 이 곳에 있을게요.','geureom i gose isseulgeyo.','Then I will stay in this place.'],['그럼 다른 표를 먹을게요.','geureom dareun pyoreul meogeulgeyo.','Then I will eat another ticket.']]),
  hearPic('It is raining. Pick a dry place to go (more than one is fine).','비가 와서 밖에 못 가요.','biga waseo bakke mot gayo.','It is raining, so I cannot go outside.','mu',n(['mu','ho','be','bk']),{oks:['mu','ho'],from:'REPLAN YOUR TRIP'}),
  hearPic('The ferry is cancelled by wind. Pick a good alternative (more than one is fine).','바람이 너무 많이 불어서 배가 안 떠요.','barami neomu mani bureoseo baega an tteoyo.','The wind is too strong, so the boat is not leaving.','sh',n(['fe','be','sh','mu']),{oks:['sh','mu'],from:'REPLAN YOUR TRIP'}),
  hearPic('It is sunny. Pick a place where you can walk outside (more than one is fine).','해가 났어요. 오늘은 산책할 수 있어요.','haega nasseoyo. oneureun sanchaekal su isseoyo.','The sun is out. Today we can take a walk.','be',n(['be','mo','mu','ho']),{oks:['be','mo'],from:'REPLAN YOUR TRIP'})]},
 final:{icons:['j_ferry','j_umbrella'],msg:'Plan B is ready. Flexible travelers have the best trips!',word:'다시 올게요',tip:'Useful: 비가 와서 밖에 못 가요. = Because it rains, I cannot go outside. 내일 다시 올게요. = I will come again tomorrow.'}});

/* B-5 JEJU COASTAL CYCLING ADVENTURE (Udo) */
const CY=()=>[O('he','헬멧','helmet','helmet','e:⛑️'),O('wa','물','mul','water','water'),O('we','날씨','nalssi','weather','e:🌤️'),O('bk','자전거','jajeongeo','bicycle','j_bicycle'),O('ky','열쇠','yeolsoe','key','j_key')];
const cyk=(lv,seq,ko,rom,tr,lm,x)=>Object.assign({kind:'ride',koPrompt:true,from:'LEVEL '+lv,en:['Listen and follow the direction.','Listen. Place and direction together.','Listen. Two moves in order.'][lv-1],ko,rom,tr,seq,lm,hint:'Hint: '+tr},x||{});
add({id:'cycle',mode:'jeju',at:3,title:'COASTAL CYCLING',npc:'cafe',props:['j_bike','j_lighthouse'],
 goal:'Ride along the Jeju coast: get ready, follow directions, handle weather, read signs and reach the lighthouse. No timer, no crashes.',
 words:[W('자전거','jajeongeo','bicycle'),W('해안도로','haeando-ro','coastal road'),W('왼쪽','oenjjok','left'),W('오른쪽','oreunjjok','right'),W('직진','jikjin','straight ahead'),W('등대','deungdae','lighthouse'),W('바람','baram','wind'),W('비','bi','rain'),W('헬멧','helmet','helmet'),W('쉬다','swida','to rest'),W('맑다','makda','to be clear (weather)'),W('미끄럽다','mikkeureopda','to be slippery'),W('안전하다','anjeonhada','to be safe'),W('멈추다','meomchuda','to stop'),W('출발하다','chulbalhada','to depart'),W('도착하다','dochakhada','to arrive')],
 build(){const dd=a=>a;return [
  hearPic('Get ready! Listen and pick what to put on.','헬멧을 쓰세요.','helmeseul sseuseyo.','Put on your helmet.','he',CY(),{from:'GET READY'}),
  hearPic('Get ready! Listen and pick what to bring.','물을 챙기세요.','mureul chaenggiseyo.','Bring some water.','wa',CY(),{from:'GET READY'}),
  hearPic('Get ready! Listen and pick what to check before you start.','출발하기 전에 날씨를 확인하세요.','chulbalhagi jeone nalssireul hwaginhaseyo.','Check the weather before you leave.','we',CY(),{from:'GET READY'}),
  cyk(1,['l'],'왼쪽으로 가세요.','oenjjogeuro gaseyo.','Go left.'),cyk(1,['r'],'오른쪽으로 가세요.','oreunjjogeuro gaseyo.','Go right.'),cyk(1,['s'],'직진하세요.','jikjinhaseyo.','Go straight.'),
  cyk(2,['l'],'돌담 앞에서 왼쪽으로 가세요.','doldam apeseo oenjjogeuro gaseyo.','Go left at the stone wall.',['j_wall']),
  cyk(2,['r'],'등대에서 오른쪽으로 가세요.','deungdaeeseo oreunjjogeuro gaseyo.','Go right at the lighthouse.',['j_lighthouse']),
  cyk(3,['s','l'],'먼저 직진하세요. 그다음에 왼쪽으로 가세요.','meonjeo jikjinhaseyo. geudaeume oenjjogeuro gaseyo.','First go straight. Then go left.'),
  cyk(3,['l','s'],'카페 앞에서 왼쪽으로 돈 다음에 직진하세요.','kape apeseo oenjjogeuro don daeume jikjinhaseyo.','Turn left at the cafe, then go straight.',['coffee']),
  hearPic('The weather is clear and the sun is strong. Pick good ways to take care of yourself (more than one is fine).','날씨가 맑아요. 햇빛이 강해요. 물을 마시고 쉬어요.','nalssiga makayo. haetbichi ganghaeyo. mureul masigo swieoyo.','It is clear and sunny. Drink water and rest.','wa',[O('wa','물','mul','water','water'),O('tr','그늘','geuneul','shade','tree'),O('be','휴식 장소','hyusik jangso','rest area','bench'),O('fa','더 빨리 달려요','deo ppalli dallyeoyo','ride faster','e:💨')],{oks:['wa','tr','be'],from:'WEATHER CHANGES'}),
  hearPic('Strong wind! Pick a safe place to stop (more than one is fine).','바람이 많이 불어요. 안전한 곳에서 잠깐 쉬어요.','barami mani bureoyo. anjeonhan goseseo jamkkan swieoyo.','The wind is strong. Rest for a moment in a safe place.','be',[O('be','휴식 공간','hyusik gongan','rest area','bench'),O('sh','쉼터','swimteo','shelter','e:🛖'),O('sea','바다 바로 옆','bada baro yeop','right next to the sea','j_beach'),O('ro','계속 달려요','gyesok dallyeoyo','keep riding','e:💨')],{oks:['be','sh'],from:'WEATHER CHANGES'}),
  hearPic('It is raining and the road is slippery. What do you do?','비가 와요. 길이 미끄러워요. 자전거에서 내려요.','biga wayo. giri mikkeureowoyo. jajeongeoeseo naeryeoyo.','It is raining. The road is slippery. I get off the bike.','dm',[O('dm','자전거에서 내려요','jajeongeoeseo naeryeoyo','get off the bike','e:🚶'),O('ri','계속 타요','gyesok tayo','keep riding','e:🚴'),O('fa','더 빨리 달려요','deo ppalli dallyeoyo','ride faster','e:💨')],{from:'WEATHER CHANGES'}),
  hearPic('Pick a place to wait until the rain stops (more than one is fine).','비가 그칠 때까지 기다려요.','biga geuchil ttaekkaji gidaryeoyo.','I wait until the rain stops.','sh',[O('sh','쉼터','swimteo','shelter','e:🛖'),O('ca','카페','kape','cafe','coffee'),O('be','해변','haebyeon','beach','j_beach')],{oks:['sh','ca'],from:'WEATHER CHANGES'}),
  hearPic('Read the road sign. This road is closed. Pick the allowed path.','이 길은 출입 금지예요.','i gireun churip geumjiyeyo.','This road is no entry.','bk',[O('ne','출입 금지','churip geumji','no entry','noenter'),O('bk','자전거 도로','jajeongeo doro','bicycle path','bike'),O('sl','미끄럼 주의','mikkeureom juui','slippery, be careful','e:⚠️')],{from:'READ THE SIGNS'}),
  hearPic('Read the sign. Where do you stop?','앞에 휴식 공간이 있어요.','ape hyusik gongani isseoyo.','There is a rest area ahead.','rs',[O('rs','휴식 공간','hyusik gongan','rest area','bench'),O('ne','출입 금지','churip geumji','no entry','noenter'),O('bk','자전거 도로','jajeongeo doro','bicycle path','bike')],{from:'READ THE SIGNS'}),
  hearPic('The road is slippery. Pick the safe action.','길이 미끄러워요.','giri mikkeureowoyo.','The road is slippery.','dm',[O('dm','내려서 걸어요','naeryeoseo georeoyo','get off and walk','e:🚶'),O('fa','더 빨리 달려요','deo ppalli dallyeoyo','ride faster','e:💨'),O('ri','그냥 타요','geunyang tayo','just keep riding','e:🚴')],{from:'READ THE SIGNS'}),
  hearPic('Read the sign: slow down.','천천히 가세요.','cheoncheonhi gaseyo.','Go slowly.','sl',[O('sl','천천히','cheoncheonhi','slowly','e:🐢'),O('fa','빨리','ppalli','quickly','e:💨'),O('ne','출입 금지','churip geumji','no entry','noenter')],{from:'READ THE SIGNS'}),
  {kind:'free',koPrompt:false,list:true,from:'ARRIVE AT THE LIGHTHOUSE',en:'You reached the lighthouse! Choose how you feel (no wrong answer).',ko:'바다가 정말 예뻐요.',rom:'badaga jeongmal yeppeoyo.',tr:'The sea is really pretty.',
   options:[Tx('a','바다가 정말 예뻐요.','badaga jeongmal yeppeoyo.','The sea is really pretty.'),Tx('b','바람이 많이 불어요.','barami mani bureoyo.','The wind is blowing a lot.'),Tx('c','제주에서 자전거를 타서 행복해요.','jejueseo jajeongeoreul taseo haengbokhaeyo.','I am happy because I rode a bike in Jeju.')]}]},
 final:{icons:['j_bike','j_lighthouse'],msg:'You rode all the way to the lighthouse!',word:'정말 예뻐요',tip:'Safety first: do not keep riding in dangerous weather. Wear a helmet and follow local signs.'}});

/* B-6 ISLAND SAFETY (Jungmun Jusangjeolli) */
const sc=(emo,cap,ko,rom,tr,wr)=>turn('SCENE',null,`${cap}`,[ko,rom,tr],wr,null,`<div class="tx-scene">${emo}</div>`);
add({id:'safety',mode:'jeju',at:6,always:true,title:'ISLAND SAFETY',npc:'guard',props:['noenter','j_lava'],
 goal:'Explain what happened and where you are hurt, and ask for help from the safety staff. No timer, no hearts.',
 words:[W('발목','balmok','ankle'),W('상처','sangcheo','wound'),W('사고','sago','accident'),W('안전요원','anjeonyowon','safety staff'),W('응급실','eunggeupsil','emergency room'),W('위험','wiheom','danger'),W('파도','pado','wave'),W('넘어지다','neomeojida','to fall down'),W('다치다','dachida','to get hurt'),W('조심하다','josimhada','to be careful')],
 missions:[
  turn('SAFETY STAFF',['어디를 다치셨어요?','eodireul dachisyeosseoyo?','Where did you hurt yourself?'],'Say that you hurt your ankle.',['발목을 다쳤어요.','balmogeul dachyeosseoyo.','I hurt my ankle.'],[['발목이 맛있어요.','balmogi masisseoyo.','My ankle is delicious.'],['발목을 샀어요.','balmogeul sasseoyo.','I bought an ankle.']],null,SAFE),
  turn('SAFETY STAFF',['어떻게 다치셨어요?','eotteoke dachisyeosseoyo?','How did you get hurt?'],'Say that you fell while walking.',['걷다가 넘어졌어요.','geotdaga neomeojyeosseoyo.','I fell while walking.'],[['걸어서 갔어요.','georeoseo gasseoyo.','I went on foot.'],['걷다가 쉬었어요.','geotdaga swieosseoyo.','I rested while walking.']]),
  turn('SAFETY STAFF',['도움이 필요하세요?','doumi piryohaseyo?','Do you need help?'],'Ask where the nearest hospital is.',['네, 가까운 병원이 어디예요?','ne, gakkaun byeongwoni eodiyeyo?','Yes, where is the nearest hospital?'],[['네, 가까운 시장이 어디예요?','ne, gakkaun sijangi eodiyeyo?','Yes, where is the nearest market?'],['아니요, 괜찮아요.','aniyo, gwaenchanayo.','No, I am fine.']]),
  sc('🚶💥','You were walking and fell down. Pick the sentence.','걷다가 넘어졌어요.','geotdaga neomeojyeosseoyo.','I fell while walking.',[['걷다가 쉬었어요.','geotdaga swieosseoyo.','I rested while walking.'],['걷다가 사진을 찍었어요.','geotdaga sajineul jjigeosseoyo.','I took a photo while walking.']]),
  sc('🦶🤕','Your ankle is hurt. Pick the sentence.','발목을 다쳤어요.','balmogeul dachyeosseoyo.','I hurt my ankle.',[['발목을 씻었어요.','balmogeul ssiseosseoyo.','I washed my ankle.'],['발목이 예뻐요.','balmogi yeppeoyo.','My ankle is pretty.']]),
  sc('🪨💧','The path is wet. Pick the sentence.','길이 미끄러워요.','giri mikkeureowoyo.','The path is slippery.',[['길이 멀어요.','giri meoreoyo.','The path is far.'],['길이 예뻐요.','giri yeppeoyo.','The path is pretty.']]),
  sc('🌊🌊','The waves are very high. Pick the sentence.','파도가 너무 높아요.','pado-ga neomu nopayo.','The waves are too high.',[['파도가 너무 작아요.','pado-ga neomu jagayo.','The waves are too small.'],['파도가 너무 맛있어요.','pado-ga neomu masisseoyo.','The waves are too delicious.']]),
  sc('🚫⚠️','You must not enter dangerous places. Pick the sentence.','위험한 곳에 들어가면 안 돼요.','wiheomhan gose deureogamyeon an dwaeyo.','You must not go into dangerous places.',[['위험한 곳에 들어가도 돼요.','wiheomhan gose deureogado dwaeyo.','It is okay to go into dangerous places.'],['위험한 곳에서 사진을 찍어요.','wiheomhan goseseo sajineul jjigeoyo.','I take photos in dangerous places.']]),
  sc('🙋🦺','Ask the safety staff for help. Pick the sentence.','안전요원에게 도움을 요청해요.','anjeonyowonege doumeul yocheonghaeyo.','I ask the safety staff for help.',[['안전요원에게 커피를 주문해요.','anjeonyowonege keopireul jumunhaeyo.','I order coffee from the safety staff.'],['안전요원이 도움을 안 줘요.','anjeonyowoni doumeul an jwoyo.','The safety staff does not help.']])
 ],
 final:{icons:['noenter','e:🦺'],msg:'You can explain what happened and ask for help!',word:'조심하세요',tip:'Follow the signs and the safety staff. Never enter closed or dangerous areas.'}});

/* B-7 ISLAND MEMORIES (Hyeopjae, after the haenyeo mini game). Choices follow the stops you finished. No wrong answers. */
const doneJ=i=>(+localStorage.getItem('kq.star.realjeju.'+i)||0)>0;
add({id:'memory',mode:'jeju',at:7,title:'ISLAND MEMORIES',npc:'haenyeo',props:['j_float','j_shell'],
 goal:'Say goodbye to the haenyeo and tell her about your trip. There are no wrong answers.',
 words:[W('여행','yeohaeng','trip'),W('추억','chueok','memory'),W('바다','bada','sea'),W('음식','eumsik','food'),W('사람','saram','person'),W('경험','gyeongheom','experience'),W('친절하다','chinjeolhada','to be kind'),W('재미있다','jaemiitda','to be fun'),W('배우다','baeuda','to learn'),W('다시','dasi','again')],
 build(){
  const a=[[2,'성산일출봉에 갔어요.','seongsan ilchulbonge gasseoyo.','I went to Seongsan Ilchulbong.'],[3,'우도에서 자전거를 탔어요.','udoeseo jajeongeoreul tasseoyo.','I rode a bike on Udo.'],[1,'동문시장에서 감귤을 샀어요.','dongmun sijangeseo gamgyureul sasseoyo.','I bought tangerines at Dongmun Market.']];
  let sel=a.filter(x=>doneJ(x[0]));if(sel.length<2)sel=a.slice();
  const f=(who,n,goal,list)=>({kind:'free',list:true,npc:{who,ko:n[0],rom:n[1],en:n[2]},en:goal,ko:list[0][0],rom:list[0][1],tr:list[0][2],options:list.map((x,i)=>Tx('o'+i,x[0],x[1],x[2]))});
  return [
   f('HAENYEO',['제주에서 어디를 구경했어요?','jejueseo eodireul gugyeonghaesseoyo?','Where did you visit in Jeju?'],'Tell her about a place you visited.',sel.map(x=>x.slice(1))),
   f('HAENYEO',['뭐가 제일 좋았어요?','mwoga jeil joasseoyo?','What did you like the most?'],'Tell her what you liked the most.',[['제주 바다가 제일 좋았어요.','jeju badaga jeil joasseoyo.','I liked the Jeju sea the most.'],['제주 음식이 맛있었어요.','jeju eumsigi masisseosseoyo.','The Jeju food was delicious.'],['제주 사람들이 친절했어요.','jeju saramdeuri chinjeolhaesseoyo.','The Jeju people were kind.']]),
   f('HAENYEO',['제주에 또 오고 싶어요?','jejue tto ogo sipeoyo?','Do you want to come to Jeju again?'],'Tell her how you feel about coming back.',[['네, 다음에 또 오고 싶어요.','ne, daeume tto ogo sipeoyo.','Yes, I want to come again next time.'],['친구하고 다시 오려고 해요.','chinguhago dasi oryeogo haeyo.','I plan to come again with a friend.'],['제주에서 많은 것을 배웠어요.','jejueseo manheun geoseul baeusseoyo.','I learned a lot in Jeju.']])]},
 final:{icons:['j_float','j_shell'],msg:'Thank you for visiting Jeju. Come back soon!',word:'또 오세요',tip:'Open JEJU LANGUAGE and CULTURE DEX on the map to review the Jeju words and stories you collected.'}});

/* ---------- state ---------- */
const KEY=e=>`kq.travelx.${e.mode}.${e.id}`,state=e=>+localStorage.getItem(KEY(e))||0,setState=(e,v)=>localStorage.setItem(KEY(e),String(v));
const isOpen=e=>{if(e.always)return true;const raw=+localStorage.getItem(e.mode==='jeju'?'kq.unlock.realjeju':'kq.unlock.real')||0;return e.at==='guest'?raw>=2:raw>=e.at+1||state(e)>0};
const bgOf=e=>{if(e.mode==='real')return S.bg(e.bgKo||'');const m={0:'assets/bg-jeju.webp',1:'assets/bg-jeju-dongmun.webp',2:'assets/bg-jeju-seongsan.webp',3:'assets/bg-jeju-udo.webp',6:'assets/bg-jeju.webp',7:'assets/bg-jeju-hyeopjae.webp',guest:'assets/bg-jeju-seongeup.webp'};return m[e.at]||'assets/bg-jeju.webp'};
function runExtra(e,cb){
  const cfg={shelfLabel:e.shelf||'',missions:e.build?e.build():e.missions,final:Object.assign({btn:'CONTINUE ▶'},e.final),jeju:e.mode==='jeju'};
  const stage={id:'tx_'+e.id,seoul:true,nameKo:e.title,bg:{img:bgOf(e),pos:'center',tint:'rgba(0,0,0,0)'},npcImg:'assets/npc-'+e.npc+'.png?v=4',props:(e.props||[]).filter(p=>!/^e:/.test(p)),miniGameType:'seoulSeq',miniGameTitle:e.title,miniGameConfig:cfg};
  B.miniOnly(stage,()=>{setState(e,1);cb&&cb()});
}
/* offer PLAY / SKIP after a main mini game */
function offer(e,play,skip){
  const o=document.createElement('div');o.id='tx-offer';
  o.innerHTML=`<div class="tx-box"><small>BONUS MISSION</small><b>${esc(e.title)}</b><p>${esc(e.goal)}</p><p class="tx-ft">No timer. No hearts. Your stars and unlocks will not change. You can play it later in SURVIVAL KOREAN.</p><div class="tx-btns"><button class="btn" data-tx="play">PLAY ▶</button><button class="btn navy" data-tx="skip">SKIP</button></div></div>`;
  ($('#stage')||document.body).appendChild(o);
  o.addEventListener('click',ev=>{const b=ev.target.closest('[data-tx]');if(!b)return;o.remove();(b.dataset.tx==='play'?play:skip)()});
}
const list=(mode,at)=>EX.filter(e=>e.mode===mode&&e.at===at);
TX.pending=(mode,at)=>list(mode,at).filter(e=>state(e)!==1);
TX.after=function(mode,at,fin){
  const q=TX.pending(mode,at);let i=0;
  const next=()=>{if(i>=q.length){fin&&fin();return}const e=q[i++];offer(e,()=>runExtra(e,next),()=>{if(!state(e))setState(e,2);next()})};
  next();
};
/* hook the two runners: bonus missions follow the main mini game, then the original flow (WORD RUSH / map) continues unchanged */
function relabel(){const body=$('#bz-body');if(!body)return ()=>{};const mo=new MutationObserver(()=>{const b=body.querySelector('[data-g=cont]');if(b&&/WORD RUSH/.test(b.textContent))b.textContent='BONUS MISSION ▶'});mo.observe(body,{childList:true,subtree:true});return ()=>mo.disconnect()}
function wrap(obj,mode){const orig=obj.run;obj.run=function(li,fin){
  const stop=null;
  return orig.call(obj,li,function(res){stop&&stop();TX.after(mode,li,()=>fin&&fin(res))})}}
wrap(S,'real');wrap(J,'jeju');

/* ---------- SURVIVAL KOREAN cards ---------- */
const CARDS={
 TRANSPORT:{i:'🚌',c:[['e:🚌','홍대에 가요.','hongdaee gayo.','I am going to Hongdae.'],['e:🚏','이 버스 홍대에 가요?','i beoseu hongdaee gayo?','Does this bus go to Hongdae?'],['e:🔔','여기서 내려요.','yeogiseo naeryeoyo.','I get off here.'],['e:🚕','동문시장으로 가 주세요.','dongmun sijangeuro ga juseyo.','Please take me to Dongmun Market.'],['e:⏱️','얼마나 걸려요?','eolmana geollyeoyo?','How long does it take?'],['e:🛑','여기서 내려 주세요.','yeogiseo naeryeo juseyo.','Please let me out here.']]},
 FOOD:{i:'🍚',c:[['e:😌','안 맵게 해 주세요.','an maepge hae juseyo.','Not spicy, please.'],['e:🥩','고기 빼 주세요.','gogi ppae juseyo.','No meat, please.'],['e:🥜','땅콩 알레르기가 있어요.','ttangkong allereugiga isseoyo.','I have a peanut allergy.'],['e:🥛','여기에 우유가 들어 있어요?','yeogie uyuga deureo isseoyo?','Is there milk in this?'],['e:💧','물 주세요.','mul juseyo.','Water, please.']]},
 HEALTH:{i:'💊',c:[['e:🤕','머리가 아파요.','meoriga apayo.','My head hurts.'],['e:🤒','열이 있어요.','yeori isseoyo.','I have a fever.'],['e:💊','이 약은 언제 먹어요?','i yageun eonje meogeoyo?','When do I take this medicine?'],['e:🏥','병원이 어디예요?','byeongwoni eodiyeyo?','Where is the hospital?'],['e:😷','기침이 나요.','gichimi nayo.','I have a cough.']]},
 EMERGENCY:{i:'🚨',c:[['e:🆘','도와주세요!','dowajuseyo!','Help me!'],['e:🚑','구급차를 불러 주세요.','gugeupchareul bulleo juseyo.','Please call an ambulance.'],['e:🚓','경찰을 불러 주세요.','gyeongchareul bulleo juseyo.','Please call the police.'],['e:🩹','친구가 다쳤어요.','chinguga dachyeosseoyo.','My friend is hurt.'],['e:🔥','불이 났어요.','buri nasseoyo.','There is a fire.']],note:'112 police · 119 fire / ambulance / rescue · 1330 Korea Travel Hotline (tourist information; not for rescue).'},
 'LOST ITEMS':{i:'👛',c:[['e:👛','지갑을 잃어버렸어요.','jigabeul ireobeoryeosseoyo.','I lost my wallet.'],['e:⚫','검은색이에요.','geomeunsaegieyo.','It is black.'],['passport','제 여권을 찾고 있어요.','je yeogwoneul chatgo isseoyo.','I am looking for my passport.'],['e:🔍','분실물 보관소가 어디예요?','bunsilmul bogwansoga eodiyeyo?','Where is the lost and found?']]},
 ACCOMMODATION:{i:'🏨',c:[['e:🥶','방이 조금 추워요.','bangi jogeum chuwoyo.','The room is a little cold.'],['towel','수건 두 장 더 주세요.','sugeon du jang deo juseyo.','Two more towels, please.'],['suitcase','짐을 맡기고 싶어요.','jimeul matgigo sipeoyo.','I want to leave my luggage.'],['e:🌙','이틀 묵고 싶어요.','iteul mukgo sipeoyo.','I want to stay two nights.'],['e:📶','와이파이 비밀번호가 뭐예요?','waipai bimilbeonhoga mwoyeyo?','What is the Wi-Fi password?']]},
 COMMUNICATION:{i:'💬',c:[['e:🔁','다시 말해 주세요.','dasi malhae juseyo.','Please say it again.'],['e:🐢','천천히 말해 주세요.','cheoncheonhi malhae juseyo.','Please speak slowly.'],['e:❓','잘 모르겠어요.','jal moreugesseoyo.','I do not understand.'],['e:🙏','한국어를 잘 못해요.','hangugeoreul jal motaeyo.','I cannot speak Korean well.'],['e:💭','무슨 뜻이에요?','museun tteusieyo?','What does it mean?']]}
};
const cardKey='kq.tx.cards';
let tab='CARDS';
function svHTML(){
  const got=lsg(cardKey,{}),cats=Object.keys(CARDS);
  const tabs=['CARDS','WORDS','BONUS'].map(t=>`<button class="btn small ${tab===t?'':'navy'}" data-tx="tab" data-t="${t}">${t}</button>`).join('');
  let body='';
  if(tab==='CARDS'){
    body=cats.map(c=>`<div class="tx-cat"><div class="tx-ch"><b>${CARDS[c].i} ${c}</b><button class="btn small navy" data-tx="quiz" data-c="${c}">QUIZ</button></div>${CARDS[c].note?`<div class="pk-board">${esc(CARDS[c].note)}</div>`:''}${CARDS[c].c.map((k,i)=>{const id=c+'|'+i;return `<div class="tx-card${got[id]?' got':''}"><span class="tx-ci">${B.ico?.constructor?icoOf(k[0],34):''}</span><span class="tx-ct"><b>${esc(k[1])}</b><small>${esc(k[2])}</small><em>${esc(k[3])}</em></span><span class="tx-cb"><button class="btn small navy" data-tx="say" data-s="${esc(k[1])}" aria-label="Listen">♪</button><button class="btn small navy" data-tx="slow" data-s="${esc(k[1])}" aria-label="Listen slowly">🐢</button><button class="btn small ${got[id]?'':'navy'}" data-tx="got" data-id="${id}" aria-label="Mark reviewed">${got[id]?'✓':'☐'}</button></span></div>`}).join('')}</div>`).join('');
  }else if(tab==='WORDS'){
    body=EX.map(e=>`<div class="tx-cat"><div class="tx-ch"><b>${esc(e.title)}</b><small>${state(e)===1?'DONE':'NEW'}</small></div><div class="tx-words">${e.words.map(w=>`<button class="tx-w" data-tx="say" data-s="${esc(w.k)}"><b>${esc(w.k)}</b><small>${esc(w.r)}</small><em>${esc(w.m)}</em></button>`).join('')}</div></div>`).join('');
  }else{
    body=`<p class="tx-ft">Bonus missions appear after the main mini game. Replay them here any time. Health and safety missions are open from the start.</p>`+EX.map(e=>{const op=isOpen(e),s=state(e);return `<div class="tx-bm"><span><b>${esc(e.title)}</b><small>${e.mode==='jeju'?'JEJU':'SEOUL'} · ${s===1?'DONE':s===2?'SKIPPED':'NEW'}${e.always?' · OPEN FROM START':''}</small></span><button class="btn small ${op?'':'navy'}" data-tx="play" data-id="${e.id}" data-m="${e.mode}" ${op?'':'disabled'}>${op?'PLAY ▶':'LOCK'}</button></div>`}).join('');
  }
  return `<div class="tx-sv"><div class="tx-top"><b>SURVIVAL KOREAN</b><button class="btn small" data-tx="close">✕</button></div><div class="tx-tabs">${tabs}</div><div class="tx-bd">${body}</div><p class="tx-ft">Training cards. Romanization and English are shown on every card. Have a native speaker check the Korean before real trips.</p></div>`;
}
function icoOf(n,px){return n&&n.slice(0,2)==='e:'?`<span class="bzic emo" style="font-size:${Math.round(px*.78)}px"><i>${n.slice(2).split('|')[0]}</i></span>`:B.ico(n,px)}
TX.cards=function(){let o=$('#tx-svwrap');if(!o){o=document.createElement('div');o.id='tx-svwrap';($('#stage')||document.body).appendChild(o)}o.innerHTML=svHTML();o.classList.add('on')};
function quiz(c){
  const cs=CARDS[c].c,pick=B.shuffle(cs).slice(0,Math.min(5,cs.length));
  const ms=pick.map(k=>hearPic('Listen and pick the matching picture.',k[1],k[2],k[3],'a',B.shuffle([k,...B.shuffle(cs.filter(x=>x!==k)).slice(0,2)]).map(x=>O(x===k?'a':'x'+cs.indexOf(x),x[1],x[2],x[3],x[0])),{from:c+' QUIZ'}));
  const stage={id:'tx_quiz',seoul:true,nameKo:c,bg:{img:'assets/bg-street.webp',pos:'center',tint:'rgba(0,0,0,0)'},npcImg:'assets/npc-clerk.png?v=4',props:[],miniGameType:'seoulSeq',miniGameTitle:c+' QUIZ',miniGameConfig:{missions:ms,final:{icons:[],msg:'Quiz complete!',word:'잘했어요',btn:'BACK ▶'}}};
  B.miniOnly(stage,()=>{go('map',buildMap)});
}
/* ---------- SPEAK SLOWLY (talk screen) ---------- */
const PH=[['다시 말해 주세요.','dasi malhae juseyo.','Please say it again.'],['천천히 말해 주세요.','cheoncheonhi malhae juseyo.','Please speak slowly.'],['잘 모르겠어요.','jal moreugesseoyo.','I do not understand.'],['한국어를 잘 못해요.','hangugeoreul jal motaeyo.','I cannot speak Korean well.'],['무슨 뜻이에요?','museun tteusieyo?','What does it mean?']];
function helpBox(){
  let o=$('#tx-helpwrap');if(!o){o=document.createElement('div');o.id='tx-helpwrap';($('#stage')||document.body).appendChild(o)}
  o.innerHTML=`<div class="tx-sv"><div class="tx-top"><b>IF YOU DO NOT UNDERSTAND</b><button class="btn small" data-tx="hclose">✕</button></div><div class="tx-bd">${PH.map(k=>`<div class="tx-card"><span class="tx-ct"><b>${k[0]}</b><small>${k[1]}</small><em>${k[2]}</em></span><span class="tx-cb"><button class="btn small navy" data-tx="say" data-s="${k[0]}">♪</button><button class="btn small navy" data-tx="slow" data-s="${k[0]}">🐢</button></span></div>`).join('')}</div></div>`;o.classList.add('on');lss('kq.tx.helpSeen',1);
}
function initTalk(){
  const l=$('#listen');if(!l||$('#tx-talkbar'))return;
  const bar=document.createElement('div');bar.id='tx-talkbar';
  bar.innerHTML=`<button class="btn navy small" data-tx="tslow">🐢 SLOW</button><button class="btn navy small" data-tx="thelp">HELP</button><button class="btn navy small" data-tx="trom" id="tx-trom">ROMAN ON</button><button class="btn navy small" data-tx="ten" id="tx-ten">ENGLISH ON</button>`;
  l.insertAdjacentElement('afterend',bar);applyShow();
}
function applyShow(){const t=$('#s-talk');if(!t)return;const r=lsg('kq.tx.rom',1),e=lsg('kq.tx.en',1);t.classList.toggle('tx-norom',!r);t.classList.toggle('tx-noen',!e);const a=$('#tx-trom'),b=$('#tx-ten');a&&(a.textContent='ROMAN '+(r?'ON':'OFF'));b&&(b.textContent='ENGLISH '+(e?'ON':'OFF'))}
const curNpc=()=>{try{return T.st.turns[T.i].npc.ko}catch(e){return ''}};
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-tx]');if(!b||['play','skip'].includes(b.dataset.tx)&&b.closest('#tx-offer'))return;const a=b.dataset.tx;
  if(a==='close'){const o=$('#tx-svwrap');o&&o.classList.remove('on')}
  else if(a==='tab'){tab=b.dataset.t;TX.cards()}
  else if(a==='say')hear(b.dataset.s);
  else if(a==='slow')hear(b.dataset.s,true);
  else if(a==='got'){const g=lsg(cardKey,{});if(g[b.dataset.id])delete g[b.dataset.id];else g[b.dataset.id]=1;lss(cardKey,g);const s=$('#tx-svwrap .tx-bd');const y=s?s.scrollTop:0;TX.cards();const n=$('#tx-svwrap .tx-bd');if(n)n.scrollTop=y}
  else if(a==='quiz'){const o=$('#tx-svwrap');o&&o.classList.remove('on');quiz(b.dataset.c)}
  else if(a==='play'){const x=EX.find(z=>z.id===b.dataset.id&&z.mode===b.dataset.m);if(!x||!isOpen(x))return;const o=$('#tx-svwrap');o&&o.classList.remove('on');runExtra(x,()=>go('map',buildMap))}
  else if(a==='tslow'){const k=curNpc();if(k)hear(k,true);if(!lsg('kq.tx.helpSeen',0))helpBox()}
  else if(a==='thelp')helpBox();
  else if(a==='hclose'){const o=$('#tx-helpwrap');o&&o.classList.remove('on')}
  else if(a==='trom'){lss('kq.tx.rom',lsg('kq.tx.rom',1)?0:1);applyShow()}
  else if(a==='ten'){lss('kq.tx.en',lsg('kq.tx.en',1)?0:1);applyShow()}
  else if(a==='cards')TX.cards();
});
initTalk();
TX.EX=EX;TX.CARDS=CARDS;
})();
