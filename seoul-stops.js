/* TRAVEL SEOUL STOP 4~13: 장소별 체험형 미니게임 데이터 + 공통 엔진 'seoulSeq'.
   seoul-games.js(SEOUL, STOPS, GR, 기념품)와 busan-flow.js(B.miniOnly 러너) 위에서 동작한다.
   미션 종류(kind): pick(기본, 하나 고르기) · free(자유 표현, 정답 없음) · tap(버튼 한 번) · tray(음식 접시 담기) · tryon(아바타 미리보기)
   ※ 모든 한국어 문장·로마자는 AI가 작성한 교육 콘텐츠이며 한국어 교육 전문가 검수 전입니다. 가격·시설 배치 등은 교육용 가상 설정입니다. */
(function(){
'use strict';
const B=window.BUSAN,S=window.SEOUL;if(!B||!S)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=B.esc;
const hear=(k,s)=>B.say(k,s);

/* ---------- 기념품 (STOP 4~13) ---------- */
Object.assign(S.items,{
  palace_ticket:{ko:'경복궁 입장권',en:'Palace Ticket',icon:'ticket2',place:'Gyeongbokgung Palace',desc:'A ticket to the old royal palace. (Training item: not a real ticket.)',expr:['두 장 주세요.','du jang juseyo.','Two tickets, please.']},
  iced_americano:{ko:'아이스 아메리카노',en:'Iced Americano',icon:'icedcoffee',place:'Itaewon',desc:'Food Dex: espresso with cold water and ice. Say "aiseuro" for iced.',expr:['아이스로 주세요.','aiseuro juseyo.','Iced, please.']},
  hanok_photo:{ko:'한옥마을 여행 사진',en:'Hanok Village Photo',icon:'photo',place:'Bukchon Hanok Village',desc:'Your photo of a hanok in Bukchon.',bg:'assets/bg-bukchon.webp',expr:['한옥 사진을 찍어요.','hanok sajineul jjigeoyo.','Take a photo of a hanok.']},
  explorer_badge:{ko:'동네 탐험가 배지',en:'Neighborhood Explorer Badge',icon:'badge',place:'Residential Street',desc:'You asked for directions and found the subway station.',expr:['지하철역이 어디예요?','jihacheolyeogi eodiyeyo?','Where is the subway station?']},
  street_food:{ko:'길거리 음식 세트',en:'Street Food Set',icon:'tteokbokki',place:'Gwangjang Market',desc:'Food Dex: gimbap and fish cake from a market stall.',expr:['김밥 두 줄 주세요.','gimbap du jul juseyo.','Two rolls of gimbap, please.']},
  outfit:{ko:'의류 컬렉션',en:'Outfit Collection',icon:'tshirt_b',place:'Dongdaemun',desc:'A blue T-shirt from the fashion district.',expr:['파란색 티셔츠 주세요.','paransaek tisyeocheu juseyo.','A blue T-shirt, please.']},
  tower_photo:{ko:'서울타워 여행 사진',en:'Seoul Tower Photo',icon:'photo',place:'Namsan',desc:'The view of Seoul from the cable car.',bg:'assets/bg-namsan.webp',expr:['정말 예뻐요.','jeongmal yeppeoyo.','It is really pretty.']},
  bookmark:{ko:'책갈피',en:'Bookmark',icon:'bookmark',place:'COEX Mall',desc:'A bookmark from the library you found.',expr:['도서관이 어디예요?','doseogwani eodiyeyo?','Where is the library?']},
  friend_photo:{ko:'친구와 찍은 여행 사진',en:'Photo with a Friend',icon:'photo',place:'Gangnam Station',desc:'A photo with your new friend.',bg:'assets/bg-gangnam.webp',expr:['10번 출구에서 만나요.','sip beon chulgueseo mannayo.',"Let's meet at exit 10."]},
  picnic_photo:{ko:'한강 피크닉 여행 사진',en:'Han River Picnic Photo',icon:'photo',place:'Yeouido Han River Park',desc:'A sunset picnic with chicken.',bg:'assets/bg-hangang.webp',expr:['또 오고 싶어요!','tto ogo sipeoyo!','I want to come again!']}
});

/* ---------- 문법 덩어리 팝업 (선택지 한국어 → 'ko=뜻;ko=뜻') ---------- */
Object.assign(S.GR,{
 '두 장 주세요':'두=two;장=sheet (ticket counter);주세요=please give me','한 장 주세요':'한=one;장=sheet (ticket counter);주세요=please give me','세 장 주세요':'세=three;장=sheet (ticket counter);주세요=please give me',
 '안녕하세요':'안녕=hello / peace;하세요=polite ending','잘 모르겠어요':'잘=well;모르겠어요=I do not know',
 '화장실이 어디예요':'화장실=restroom;이=subject marker;어디예요=where is it?','출구가 어디예요':'출구=exit;가=subject marker;어디예요=where is it?','카페가 어디예요':'카페=cafe;가=subject marker;어디예요=where is it?',
 '아메리카노 한 잔 주세요':'아메리카노=Americano;한 잔=one cup;주세요=please give me','주스 한 잔 주세요':'주스=juice;한 잔=one cup;주세요=please give me','아메리카노 두 잔 주세요':'아메리카노=Americano;두 잔=two cups;주세요=please give me',
 '아이스로 주세요':'아이스=iced;로=as / with;주세요=please give me','따뜻하게 주세요':'따뜻하게=warm (adverb);주세요=please give me',
 '가져갈게요':'가져가다=to take away;ㄹ게요=I will (promise)','여기서 마실게요':'여기서=here (at this place);마실게요=I will drink','한 잔 더 주세요':'한 잔=one cup;더=more;주세요=please give me',
 '네, 처음이에요':'네=yes;처음=first time;이에요=it is','아니요, 두 번째예요':'아니요=no;두 번째=second time;예요=it is',
 '정말 예뻐요':'정말=really;예뻐요=pretty / beautiful','정말 추워요':'정말=really;추워요=cold','정말 비싸요':'정말=really;비싸요=expensive',
 '사진 찍어도 돼요':'사진=photo;찍어도=even if I take;돼요?=is it okay?','여기 앉아도 돼요':'여기=here;앉아도=even if I sit;돼요?=is it okay?','물 마셔도 돼요':'물=water;마셔도=even if I drink;돼요?=is it okay?',
 '지하철역이 어디예요':'지하철역=subway station;이=subject marker;어디예요=where is it?','약국이 어디예요':'약국=pharmacy;이=subject marker;어디예요=where is it?',
 '멀어요':'멀어요=it is far','비싸요':'비싸요=it is expensive','추워요':'추워요=it is cold',
 '김밥 두 줄 주세요':'김밥=gimbap;두 줄=two rolls;주세요=please give me','김밥 한 줄 주세요':'김밥=gimbap;한 줄=one roll;주세요=please give me','떡볶이 주세요':'떡볶이=tteokbokki;주세요=please give me',
 '아니요, 괜찮아요':'아니요=no;괜찮아요=it is fine / no thanks','네, 주세요':'네=yes;주세요=please give me','두 개 주세요':'두 개=two (items);주세요=please give me',
 '카드 돼요':'카드=card;돼요?=is it okay?','물 주세요':'물=water;주세요=please give me',
 '티셔츠 있어요':'티셔츠=T-shirt;있어요?=do you have it?','모자 있어요':'모자=hat;있어요?=do you have it?','가방 있어요':'가방=bag;있어요?=do you have it?',
 '더 큰 사이즈 있어요':'더=more;큰=big;사이즈=size;있어요?=do you have it?','더 작은 사이즈 있어요':'더=more;작은=small;사이즈=size;있어요?=do you have it?','다른 색 있어요':'다른=other;색=color;있어요?=do you have it?',
 '이걸로 할게요':'이걸로=with this one;할게요=I will do','다른 색 보여 주세요':'다른 색=another color;보여 주세요=please show me','그냥 구경할게요':'그냥=just;구경할게요=I will look around',
 '왕복 한 장 주세요':'왕복=round-trip;한 장=one ticket;주세요=please give me','편도 한 장 주세요':'편도=one-way;한 장=one ticket;주세요=please give me','왕복 두 장 주세요':'왕복=round-trip;두 장=two tickets;주세요=please give me',
 '네, 알겠어요':'네=yes;알겠어요=I understand','몇 시예요':'몇 시=what time;예요?=is it?','표 두 장 주세요':'표=ticket;두 장=two tickets;주세요=please give me','정말 배고파요':'정말=really;배고파요=hungry',
 '도서관이 어디예요':'도서관=library;이=subject marker;어디예요=where is it?','식당이 어디예요':'식당=restaurant;이=subject marker;어디예요=where is it?',
 '몇 층이에요':'몇=which / how many;층=floor;이에요?=is it?','얼마예요':'얼마=how much;예요?=is it?','감사합니다':'감사=thanks;합니다=formal "do"','괜찮아요':'괜찮아요=it is fine',
 '10번 출구에서 만나요':'10번=exit number 10;출구=exit;에서=at;만나요=let us meet','8번 출구에서 만나요':'8번=exit number 8;출구=exit;에서=at;만나요=let us meet','9번 출구에서 만나요':'9번=exit number 9;출구=exit;에서=at;만나요=let us meet',
 '일곱 시에 만나요':'일곱 시=7 o\'clock;에=at;만나요=let us meet','여섯 시에 만나요':'여섯 시=6 o\'clock;에=at;만나요=let us meet','여덟 시에 만나요':'여덟 시=8 o\'clock;에=at;만나요=let us meet',
 '커피 마셔요':'커피=coffee;마셔요=let us drink','쇼핑해요':'쇼핑=shopping;해요=let us do','밥 먹어요':'밥=rice / a meal;먹어요=let us eat',
 '벤치 옆에 있어요':'벤치=bench;옆=next to;에=at;있어요=I am (there)','나무 옆에 있어요':'나무=tree;옆=next to;에=at;있어요=I am (there)','다리 옆에 있어요':'다리=bridge;옆=next to;에=at;있어요=I am (there)',
 '네, 맞아요':'네=yes;맞아요=that is right','아니요, 여기 아니에요':'아니요=no;여기=here;아니에요=it is not','얼마예요?':'얼마=how much;예요?=is it?','어디예요':'어디=where;예요?=is it?'
});

/* ---------- 공통 엔진: seoulSeq ---------- */
function ic(name,px){px=px||48;if(typeof name==='string'&&name.slice(0,2)==='e:'){const p=name.slice(2).split('|');return `<span class="bzic emo" style="font-size:${Math.round(px*.78)}px"><i>${p[0]}</i>${p[1]?'<u style="background:'+p[1]+'"></u>':''}</span>`}return B.ico(name,px)}
const KINDS=B.seoulKinds=B.seoulKinds||{};   // extra mission kinds registered by other regions (jeju-games.js): {html(m,api),mount(m,api),click(g,b,api),hint(m,on,api)}
B.games.seoulSeq=function(ctx){
  const cfg=ctx.cfg,ms=cfg.missions,total=cfg.total||ms.length;
  let mi=0,wrong=0,locked=false,hint=false,sel=null,shelf=[],shots=[],tray={},bgNow=null;
  const reduce=B.reduced&&B.reduced();
  const fb=(msg,ok)=>{const f=$('#mg-fb');if(f){f.className=ok?'ok':'bad';f.innerHTML=(ok?'✓ ':'✘ ')+esc(msg)}};
  const say=m=>hear(m.say||m.ko);
  const stageBg=u=>{const el=$('#bz-bg');if(el&&u&&u!==bgNow){bgNow=u;el.style.backgroundImage=`url(${u})`}};
  function shelfHTML(){
    if(!shelf.length)return '';
    return `<div class="pk-shelf"><small>${esc(cfg.shelfLabel||'')}</small>${shelf.map(s=>`<span>${s.photo?'<i class="pk-pol"></i>':Array(s.n||1).fill(ic(s.icon,32)).join('')}</span>`).join('')}</div>`;
  }
  function cards(m){
    return `<div class="pk-opts n${m.options.length}${m.list?" list":""}">${B.shuffle(m.options).map(o=>`<button class="pk-o${o.cls?' '+o.cls:''}" data-g="opt" data-id="${o.id}" aria-label="${esc(o.ko)}">${o.icon?`<span class="pk-ic${m.pic||m.koPrompt?'':' pk-h'}">${o.n>1?Array(o.n).fill(ic(o.icon,28)).join(''):ic(o.icon,o.sz||48)}</span>`:''}<b class="${o.icon&&(m.pic||m.koPrompt)?'pk-h':'big'}">${esc(o.label||o.ko)}</b>${o.sub?`<small class="pk-sub pk-h">${esc(o.sub)}</small>`:''}</button>`).join('')}</div>`;
  }
  function trayView(m){
    const foods=m.foods;
    return (m.board?`<div class="pk-board">${m.board}</div>`:'')+`<div class="pk-opts n3 foods">${foods.map(o=>`<button class="pk-o" data-g="food" data-id="${o.id}" aria-label="${esc(o.ko)}"><span class="pk-ic">${ic(o.icon,40)}</span><b class="${m.koPrompt?'pk-h':''}">${esc(o.ko)}</b>${o.sub?`<small class="pk-sub">${esc(o.sub)}</small>`:''}</button>`).join('')}</div>
      <div class="pk-tray"><small>${esc(m.trayLabel||'YOUR TRAY')} · tap an item here to remove it</small>${m.budget?'<div class="pk-bud" id="tr-bud"></div>':''}<div id="tr-in"></div></div>`;
  }
  function trayDraw(m){
    const el=$('#tr-in');if(!el)return;
    const ids=Object.keys(tray).filter(k=>tray[k]>0);
    const bud=$('#tr-bud');if(bud&&m.budget){const tot=ids.reduce((a,k)=>a+tray[k]*((m.foods.find(f=>f.id===k)||{}).price||0),0);bud.innerHTML=`BUDGET <b>${m.budget.toLocaleString()}</b> · TOTAL <b>${tot.toLocaleString()}</b> · LEFT <b class="${tot>m.budget?'neg':''}">${(m.budget-tot).toLocaleString()}</b> 원`}
    el.innerHTML=ids.length?ids.map(k=>{const o=m.foods.find(f=>f.id===k);return `<button class="pk-chip" data-g="rm" data-id="${k}">${ic(o.icon,28)}<b>×${tray[k]}</b></button>`}).join(''):'<em>empty plate</em>';
  }
  function trayOK(m){const t=m.target,ks=new Set([...Object.keys(t),...Object.keys(tray)]);for(const k of ks){if((tray[k]||0)!==(t[k]||0))return false}return true}
  function show(){
    const m=ms[mi];wrong=0;locked=false;hint=false;sel=null;
    if(m.bg)stageBg(m.bg);
    if(m.kind==='tray'&&(m.reset||(!m.keep&&mi===0)))tray={};
    ctx.bar(`MISSION ${m.num||mi+1}/${total}`);
    let mid='';
    if(m.kind==='tray')mid=trayView(m);
    else if(m.kind==='tap')mid=`<div class="pk-tapw"><button class="pk-tap" data-g="tap">${m.icon?ic(m.icon,56):''}<b>${esc(m.label)}</b></button></div>`;
    else if(m.kind==='tryon')mid=`<div class="pk-try"><div class="pk-av"><img id="pk-avimg" alt="" /></div><p>Preview only. Your real avatar will not change unless you choose APPLY OUTFIT.</p><div class="bi-btns"><button class="btn" data-g="keep">KEEP MY OUTFIT</button><button class="btn navy" data-g="apply">APPLY OUTFIT</button></div></div>`;
    else if(KINDS[m.kind])mid=KINDS[m.kind].html(m,api);
    else mid=(m.board?`<div class="pk-board">${m.board}</div>`:'')+cards(m);
    if(m.npc)mid=`<div class="tx-npc"><b>${esc(m.npc.who||'NPC')}</b><span class="tx-k">${esc(m.npc.ko)}</span><small>${esc(m.npc.rom)}</small><small>${esc(m.npc.en)}</small><span class="tx-bt"><button class="btn navy small" data-g="npcsay">♪ REPEAT</button><button class="btn navy small" data-g="npcslow">🐢 SLOW</button></span></div>`+mid;
    const noBar=m.kind==='tryon';
    ctx.body.innerHTML=`<div class="mg-ins"><b>${m.from?esc(m.from)+' · ':''}MISSION ${m.num||mi+1}/${total}</b><div class="mg-en">${esc(m.en)}</div>
      ${m.koPrompt?`<div class="mg-ko">${esc(m.showKo||m.ko)}</div>`:''}
      ${m.noask?'':`<div class="mg-rom show pk-h" id="mg-rom">${esc(m.rom)}</div><div class="mg-tr pk-h" id="mg-tr">= ${esc(m.tr)}</div>`}</div>${mid}
      <div id="mg-fb" aria-live="polite"></div>
      ${m.camera?`<div class="bi-btns"><button class="btn navy small" data-g="shoot" id="pk-shoot">📷 CAMERA</button></div>`:''}
      ${noBar?'':`<div class="mg-bar"><button class="btn navy small${m.koPrompt||m.kind==='tap'||m.kind==='free'?'':' pk-h'}" data-g="listen">♪ LISTEN</button><button class="btn navy small" data-g="hint">HINT</button></div>`}${shelfHTML()}`;
    if(m.kind==='tray')trayDraw(m);
    if(m.kind==='tryon')preview();
    if(KINDS[m.kind]&&KINDS[m.kind].mount)KINDS[m.kind].mount(m,api);
    if(m.npc)ctx.after(()=>hear(m.npc.ko),400);
    else if(!m.noask&&(m.koPrompt||m.kind==='tap'))ctx.after(()=>say(m),400);
  }
  async function preview(){
    const img=$('#pk-avimg');if(!img)return;
    const g=localStorage.getItem('kq.hero')==='m'?'m':'f',nm=g==='m'?'emo-0':'emo-f-0';
    img.src='assets/'+nm+'.png?v=1';
    try{const L=window.kqLook?kqLook():{h:0,s:0,o:0},u=await kqRecolor(nm,g,Object.assign({},L,{o:5}));if(u&&$('#pk-avimg'))$('#pk-avimg').src=u}catch(e){}
  }
  const pulse=(ids,on)=>ids.forEach(id=>{const b=$(`[data-id="${id}"]`);b&&b.classList.toggle('pulse',on)});
  function next(){mi++;if(mi>=ms.length)final();else show()}
  /* small API handed to extra mission kinds (see KINDS) */
  const api={ctx,fb:(msg,ok)=>fb(msg,ok),hear,ic,
    ok:(msg,speakKo)=>{const m=ms[mi];if(!locked)ok(m,msg,speakKo)},
    miss:(item,extra)=>{const m=ms[mi];wrong++;ctx.miss({ko:(item&&item.ko)||m.ko,rom:(item&&item.rom)||m.rom,en:(item&&item.en)||m.tr});if(extra)fb(extra,false);return wrong},
    wrong:()=>wrong,locked:()=>locked,flash:()=>flash()};
  function ok(m,msg,speakKo){
    locked=true;fb(msg,true);if(speakKo)hear(speakKo);
    $$('.pk-h').forEach(x=>x.classList.remove('pk-h'));   /* reveal the answer sentence, icons and glosses only after solving */
    if(m.add){if(m.add.replace)shelf=[];shelf.push(m.add);if(m.add.photo)shots.push(m.add);const sh=$('.pk-shelf');if(sh)sh.outerHTML=shelfHTML();else $('#mg-fb').insertAdjacentHTML('afterend',shelfHTML())}
    ctx.after(next,m.anim?2600:1300);
  }
  function miss(m,o,msgExtra){
    wrong++;ctx.miss({ko:m.ko,rom:m.rom,en:m.tr});
    fb(`Not quite! ${o.ko} means ${o.en}. Try again!${msgExtra||''}`,false);
    if(wrong>=2)pulse(m.kind==='tray'?Object.keys(m.target):(m.oks||[m.ok]),true);
  }
  function pick(b){
    const m=ms[mi];if(locked)return;const o=m.options.find(x=>x.id===b.dataset.id);
    if(m.kind==='free'){$$('.pk-o').forEach(x=>x.disabled=true);b.classList.add('ok');ok(m,`${o.ko} — ${o.en}`,o.say||o.ko);return}
    if(m.camera){sel=o.id;$$('.pk-o').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');hear(o.ko);fb(`${o.ko} selected. Press CAMERA!`,true);return}
    resolve(m,o,b);
  }
  function resolve(m,o,b){
    if(m.oks?m.oks.includes(o.id):o.id===m.ok){b&&b.classList.add('ok');$$('.pk-o').forEach(x=>x.disabled=true);
      ok(m,`${o.ko}! ${o.en}.`+(m.reply?` NPC: ${m.reply.ko} (${m.reply.rom}) = ${m.reply.en}`:''),o.say||o.ko);
      if(m.reply)ctx.after(()=>hear(m.reply.ko),1100)}
    else{if(b){b.classList.add('bad');b.disabled=true}miss(m,o)}
  }
  function shoot(){
    const m=ms[mi];if(locked)return;if(!sel){fb('Pick something to photograph first.',false);return}
    const o=m.options.find(x=>x.id===sel);
    if(sel!==m.ok){const b=$(`[data-id="${sel}"]`);b&&(b.classList.add('bad'),b.classList.remove('sel'),b.disabled=true);sel=null;miss(m,o);return}
    flash();$$('.pk-o').forEach(x=>x.disabled=true);ok(m,`Click! A photo of ${o.en}.`,o.ko);
  }
  function flash(){if(reduce)return;const f=document.createElement('div');f.className='pk-flash';ctx.body.appendChild(f);ctx.after(()=>f.remove(),450)}
  function tap(b){
    const m=ms[mi];if(locked)return;b.disabled=true;
    if(m.anim==='cable'||m.anim==='bus'||m.anim==='taxi'){const c=document.createElement('div');c.className='pk-cable';c.innerHTML=ic(m.anim==='bus'?'j_bus':m.anim==='taxi'?'j_car':'cablecar',72);ctx.body.appendChild(c);ctx.after(()=>{stageBg(m.bgAfter)},1800)}
    ok(m,m.okMsg||'Great!',m.sayOk||m.ko);
  }
  function food(b){
    const m=ms[mi];if(locked)return;const id=b.dataset.id,o=m.foods.find(f=>f.id===id);
    tray[id]=(tray[id]||0)+1;trayDraw(m);hear(o.ko);
    if(!(id in m.target)||tray[id]>m.target[id]){miss(m,o,' Tap it in your tray to remove it.');return}
    if(trayOK(m)){$$('.pk-o').forEach(x=>x.disabled=true);ok(m,'Good! '+m.okMsg,m.sayOk||m.ko)}
  }
  async function keepApply(apply){
    if(locked)return;locked=true;
    if(apply&&window.kqSetLook){try{await kqSetLook({o:5});B.toast&&B.toast('Outfit applied!')}catch(e){}}
    ms[mi].add&&shelf.push(ms[mi].add);next();
  }
  /* 마지막 화면: 아이콘/폴라로이드 + 완료 메시지 + 기념품 + (팁) */
  function final(){
    const f=cfg.final,item=f.reward?(cfg.jeju?S.jejuItems:S.items)[f.reward]:null,isNew=f.reward?(cfg.jeju?S.jejuAward:S.award)(f.reward):false;
    ctx.bar('DONE');
    const thumb=item?(item.bg?`<span class="pk-pol big" style="background-image:url(${item.bg})"></span>`:ic(item.icon,40)):'';
    const pol=f.polaroids?shots.map(s=>`<span class="pk-pol big" style="background-image:url(${item.bg||''})"><em>${esc(s.label)}</em></span>`).join(''):'';
    ctx.body.innerHTML=`<div class="pk-final"><div class="pk-show">${pol||(f.icons||[]).map(i=>`<span class="pk-dish">${ic(i,64)}</span>`).join('')}</div>
      <div class="pk-done"><div class="pk-msg">${esc(f.msg)}</div>
       ${item?`<div class="pk-souv">${thumb}<span><small>${isNew?"NEW SOUVENIR!":"SOUVENIR"}</small><b>${esc(item.ko)}</b><em>${esc(item.en)}</em></span></div>`:`<div class="pk-souv tx-wd"><span><small>BONUS COMPLETE</small><b>${esc(f.word||"잘했어요!")}</b><em>New words saved to SURVIVAL KOREAN</em></span></div>`}
       ${f.tip?`<div class="pk-tip">${esc(f.tip)}</div>`:''}
       <div class="pk-note">Training simulation. Prices, signs and layouts are fictional.</div>
       <div class="bi-btns"><button class="btn" data-g="cont">${esc(f.btn||'WORD RUSH ▶')}</button></div></div></div>`;
    hear(f.word||'잘했어요!');
  }
  ctx.on(ctx.body,'click',e=>{
    const b=e.target.closest('[data-g]');if(!b||ctx.z.miniDone)return;const g=b.dataset.g;
    if(b.disabled&&g!=='rm')return;
    if(g==='listen')say(ms[Math.min(mi,ms.length-1)]);
    else if(g==='hint'){hint=!hint;const m=ms[mi];['#mg-rom','#mg-tr'].forEach(s=>{const x=$(s);x&&x.classList.toggle('pk-h',!hint)});if(KINDS[m.kind]&&KINDS[m.kind].hint)KINDS[m.kind].hint(m,hint,api);else pulse(m.kind==='tray'?Object.keys(m.target):m.kind==='free'?[]:[m.ok],hint);b.textContent=hint?'HIDE HINT':'HINT'}
    else if(g==='opt')pick(b);
    else if(g==='shoot')shoot();
    else if(g==='tap')tap(b);
    else if(g==='food')food(b);
    else if(g==='rm'){if(locked)return;const id=b.dataset.id;tray[id]=Math.max(0,(tray[id]||0)-1);trayDraw(ms[mi]);fb('Removed.',true)}
    else if(g==='keep')keepApply(false);
    else if(g==='apply')keepApply(true);
    else if(g==='npcsay'){hear(ms[mi].npc.ko)}
    else if(g==='npcslow'){hear(ms[mi].npc.ko,true)}
    else if(g==='cont'){ctx.fast=true;ctx.done()}
    else if(KINDS[ms[mi].kind]&&KINDS[ms[mi].kind].click)KINDS[ms[mi].kind].click(g,b,api,ms[mi]);
  });
  show();
};

/* ---------- STOP 4~13 데이터 ---------- */
const O=(id,ko,rom,en,icon,extra)=>Object.assign({id,ko,rom,en,icon},extra||{});
const reg=(li,d)=>{S.STOPS[li]=d};
Object.assign(S.BG,{'이태원':'assets/bg-itaewon.webp','북촌 한옥마을':'assets/bg-bukchon.webp','주택가':'assets/bg-street.webp','광장시장':'assets/bg-street.webp','동대문':'assets/bg-street.webp','남산':'assets/bg-namsan.webp','코엑스':'assets/bg-coex.webp','강남역':'assets/bg-gangnam.webp','여의도 한강공원':'assets/bg-hangang.webp'});

/* STOP 4 경복궁 */
reg(3,{title:'TICKET PLEASE',type:'seoulSeq',npc:'guard',props:['ticket2'],cfg:{shelfLabel:'TICKET HOLDER',missions:[
  {en:'Choose how many tickets to buy.',ko:'두 장 주세요.',rom:'du jang juseyo.',tr:'Two tickets, please.',ok:'2',add:{icon:'ticket2',n:2},
   options:[O('1','한 장','han jang','one ticket','ticket2',{n:1}),O('2','두 장','du jang','two tickets','ticket2',{n:2}),O('3','세 장','se jang','three tickets','ticket2',{n:3})]},
  {en:'Find the sign for the restroom.',ko:'화장실이 어디예요?',rom:'hwajangsiri eodiyeyo?',tr:'Where is the restroom?',ok:'wc',
   options:[O('wc','화장실','hwajangsil','restroom','wc'),O('in','입구','ipgu','entrance','arrowin'),O('out','출구','chulgu','exit','arrowout')]}
],final:{icons:['ticket2'],msg:'Enjoy your visit to the palace!',reward:'palace_ticket',word:'감사합니다'}}});

/* STOP 5 이태원 */
reg(4,{title:'MY COFFEE ORDER',type:'seoulSeq',npc:'cafe',props:['coffee','juice','tea'],cfg:{shelfLabel:'YOUR CUP',missions:[
  {en:'Step 1: choose your drink.',ko:'커피 주세요.',rom:'keopi juseyo.',tr:'Coffee, please.',ok:'coffee',add:{icon:'cup',replace:true},
   options:[O('coffee','커피','keopi','coffee','coffee'),O('juice','주스','juseu','juice','juice'),O('tea','차','cha','tea','tea')]},
  {en:'Step 2: hot or iced?',ko:'아이스로 주세요.',rom:'aiseuro juseyo.',tr:'Iced, please.',ok:'ice',add:{icon:'icedcup',replace:true},
   options:[O('hot','따뜻한 음료','ttatteutan eumnyo','hot drink','hotcup'),O('ice','차가운 음료','chagaun eumnyo','iced drink','icedcup')]},
  {en:'Step 3: for here or to go?',ko:'가져갈게요.',rom:'gajyeogalgeyo.',tr:'To go, please.',ok:'go',add:{icon:'icedcoffee',replace:true},
   options:[O('here','매장용 컵','maejangyong keop','cup for here','coffee'),O('go','포장용 컵','pojangyong keop','to-go cup','togocup')]}
],final:{icons:['icedcoffee'],msg:'Your coffee is ready!',reward:'iced_americano',word:'맛있게 드세요'}}});

/* STOP 6 북촌 */
reg(5,{title:'PHOTO WALK',type:'seoulSeq',npc:'bukchon',props:['house','flower','tree'],cfg:{shelfLabel:'PHOTO COLLECTION',missions:[
  {en:'Pick a hanok, then press the camera.',ko:'한옥 사진을 찍어요.',rom:'hanok sajineul jjigeoyo.',tr:'Take a photo of a hanok.',ok:'hanok',camera:true,add:{photo:true,label:'한옥'},
   options:[O('hanok','한옥','hanok','traditional house','house'),O('flower','꽃','kkot','flowers','flower'),O('tree','나무','namu','tree','tree'),O('sky','하늘','haneul','sky','sky')]},
  {en:'Pick the flowers, then press the camera.',ko:'꽃 사진을 찍어요.',rom:'kkot sajineul jjigeoyo.',tr:'Take a photo of flowers.',ok:'flower',camera:true,add:{photo:true,label:'꽃'},
   options:[O('hanok','한옥','hanok','traditional house','house'),O('flower','꽃','kkot','flowers','flower'),O('tree','나무','namu','tree','tree'),O('sky','하늘','haneul','sky','sky')]}
],final:{polaroids:true,msg:'A beautiful memory of Seoul!',reward:'hanok_photo',word:'예뻐요',tip:'TRAVEL TIP: People live here. Please keep your voice down and respect private homes.'}}});

/* STOP 8 광장시장 */
const FOODS=[O('gimbap','김밥','gimbap','gimbap','gimbap'),O('tteok','떡볶이','tteokbokki','tteokbokki','tteokbokki'),O('eomuk','어묵','eomuk','fish cake','eomuk'),O('mandu','만두','mandu','dumplings','mandu'),O('jeon','빈대떡','bindaetteok','mung bean pancake','jeon')];
reg(7,{title:'STREET FOOD TRAY',type:'seoulSeq',npc:'cook',props:['gimbap','tteokbokki','eomuk'],cfg:{missions:[
  {kind:'tray',koPrompt:true,en:'Listen to the cook and put the food on your tray.',ko:'김밥 두 줄 주세요.',rom:'gimbap du jul juseyo.',tr:'Two rolls of gimbap, please.',foods:FOODS,target:{gimbap:2},okMsg:'Two rolls of gimbap!',sayOk:'김밥 두 줄'},
  {kind:'tray',koPrompt:true,keep:true,en:'Listen again and add one more item.',ko:'어묵 하나 주세요.',rom:'eomuk hana juseyo.',tr:'One fish cake, please.',foods:FOODS,target:{gimbap:2,eomuk:1},okMsg:'One fish cake added!',sayOk:'어묵 하나'},
  {en:'Choose how to pay.',ko:'카드로 계산할게요.',rom:'kadeuro gyesanhalgeyo.',tr:"I'll pay by card.",ok:'card',
   options:[O('card','카드','kadeu','card','card'),O('cash','현금','hyeongeum','cash','coin')]}
],final:{icons:['gimbap','gimbap','eomuk'],msg:'Time to enjoy Korean street food!',reward:'street_food',word:'맛있게 드세요'}}});

/* STOP 9 동대문 */
reg(8,{title:'FIND MY OUTFIT',type:'seoulSeq',npc:'vendor',props:['tshirt_r','tshirt_b','tshirt_k','hat','bag'],cfg:{shelfLabel:'YOUR CHOICE',missions:[
  {en:'Choose the color.',ko:'파란색 티셔츠 주세요.',rom:'paransaek tisyeocheu juseyo.',tr:'A blue T-shirt, please.',ok:'b',add:{icon:'tshirt_b'},
   options:[O('r','빨간색','ppalgansaek','red','tshirt_r'),O('b','파란색','paransaek','blue','tshirt_b'),O('k','검은색','geomeunsaek','black','tshirt_k')]},
  {en:'Choose the size.',ko:'더 큰 사이즈 주세요.',rom:'deo keun saijeu juseyo.',tr:'A larger size, please.',ok:'big',
   options:[O('small','작은 사이즈','jageun saijeu','small size','tshirt_b',{sz:30}),O('big','큰 사이즈','keun saijeu','large size','tshirt_b',{sz:64})]},
  {kind:'tryon',noask:true,en:'Try it on! This is only a preview.',ko:'어때요?',rom:'eottaeyo?',tr:'How is it?'}
],final:{icons:['tshirt_b'],msg:'Looking good!',reward:'outfit',word:'멋있어요'}}});

/* STOP 10 남산 */
reg(9,{title:'CABLE CAR RIDE',type:'seoulSeq',npc:'ranger',props:['cablecar'],cfg:{missions:[
  {en:'Choose your ticket. (One-way = one direction. Round-trip = there and back.)',ko:'왕복 한 장 주세요.',rom:'wangbok han jang juseyo.',tr:'One round-trip ticket, please.',ok:'round',
   board:'<b>One-way:</b> travel in one direction.<br><b>Round-trip:</b> travel there and back.',
   options:[O('one','편도','pyeondo','one-way','ticket2'),O('round','왕복','wangbok','round-trip','ticket2')]},
  {kind:'tap',en:'Press the button to get on.',ko:'타세요.',rom:'taseyo.',tr:'Please get on.',label:'BOARD · 타요',icon:'cablecar',anim:'cable',okMsg:'Up we go!',sayOk:'타세요',bgAfter:'assets/bg.webp'},
  {kind:'free',bg:'assets/bg-namsan.webp',en:'Enjoy the view! Choose how you feel (no wrong answer).',ko:'서울 전망이 어때요?',rom:'seoul jeonmangi eottaeyo?',tr:'How do you like the view of Seoul?',
   options:[O('pretty','정말 예뻐요','jeongmal yeppeoyo',"It's really pretty.",'sun',{sz:36}),O('nice','정말 좋아요','jeongmal joayo',"It's really nice.",'sun',{sz:36}),O('cool','멋있어요','meosisseoyo',"It's cool.",'sun',{sz:36})]}
],final:{icons:['cablecar'],msg:'Seoul looks beautiful from here!',reward:'tower_photo',word:'정말 예뻐요'}}});

/* STOP 11 코엑스 */
const DIR='<b>DIRECTORY</b> (practice mall, fictional)<br>B1 — 식당 restaurant<br>1F — 카페 cafe<br>2F — 도서관 library';
reg(10,{title:'FIND THE LIBRARY',type:'seoulSeq',npc:'barista',props:['book'],cfg:{missions:[
  {en:'Find the library on the directory.',ko:'도서관을 찾으세요.',rom:'doseogwaneul chajeuseyo.',tr:'Find the library.',ok:'lib',board:DIR,
   options:[O('lib','도서관','doseogwan','library','book'),O('food','식당','sikdang','restaurant','bibimbap'),O('wc','화장실','hwajangsil','restroom','wc'),O('cafe','카페','kape','cafe','coffee')]},
  {en:'Which floor? Choose the elevator button.',ko:'도서관은 몇 층이에요?',rom:'doseogwaneun myeot cheungieyo?',tr:'Which floor is the library on?',ok:'f2',board:DIR,
   options:[O('b1','지하 1층','jiha il cheung','basement 1 (B1)'),O('f1','1층','il cheung','1st floor'),O('f2','2층','i cheung','2nd floor')]},
  {kind:'tap',en:'You arrived! Press to look around.',ko:'여기예요!',rom:'yeogiyeyo!',tr:'Here it is!',label:'ENTER THE LIBRARY',icon:'book',okMsg:'여기예요! Here it is!',sayOk:'여기예요'}
],final:{icons:['bookmark'],msg:'You found the library!',reward:'bookmark',word:'감사합니다'}}});

/* STOP 12 강남역 */
reg(11,{title:'MEET MY FRIEND',type:'seoulSeq',npc:'gangnam',props:['arrowout','coffee'],cfg:{missions:[
  {from:'FRIEND',en:'Your friend sent a message. Choose the exit.',ko:'10번 출구에서 만나요!',say:'십 번 출구에서 만나요!',rom:'sip beon chulgueseo mannayo!',tr:"Let's meet at exit 10!",ok:'e10',
   options:[O('e8','8번 출구','pal beon chulgu','exit 8','arrowout',{say:'팔 번 출구'}),O('e9','9번 출구','gu beon chulgu','exit 9','arrowout',{say:'구 번 출구'}),O('e10','10번 출구','sip beon chulgu','exit 10','arrowout',{say:'십 번 출구'})]},
  {from:'FRIEND',en:'Another message. Choose the time.',ko:'일곱 시에 만나요!',rom:'ilgop sie mannayo!',tr:"Let's meet at seven!",ok:'t7',
   options:[O('t6','여섯 시','yeoseot si','6:00',null,{label:'6:00',say:'여섯 시'}),O('t7','일곱 시','ilgop si','7:00',null,{label:'7:00',say:'일곱 시'}),O('t8','여덟 시','yeodeol si','8:00',null,{label:'8:00',say:'여덟 시'})]},
  {kind:'tap',en:'Your friend is here! Say hello.',ko:'반가워요!',rom:'bangawoyo!',tr:'Nice to see you!',label:'안녕하세요! · Say hello',icon:'coffee',okMsg:'반가워요! Nice to see you!',sayOk:'반가워요'}
],final:{icons:['coffee','coffee'],msg:'You made a friend in Seoul!',reward:'friend_photo',word:'반가워요'}}});

/* STOP 13 여의도 한강공원 */
reg(12,{title:'HAN RIVER PICNIC',type:'seoulSeq',npc:'friend',props:['bench','tree','bridge'],cfg:{total:4,shelfLabel:'PICNIC',missions:[
  {num:1,en:'Find the meeting point.',ko:'벤치 옆에 있어요.',rom:'benchi yeope isseoyo.',tr:"I'm next to the bench.",ok:'bench',
   options:[O('tree','나무','namu','tree','tree'),O('bench','벤치','benchi','bench','bench'),O('bike','자전거','jajeongeo','bicycle','bike'),O('bridge','다리','dari','bridge','bridge')]},
  {num:2,kind:'tap',en:'Your delivery is here! Open the bag.',ko:'치킨 왔어요!',rom:'chikin wasseoyo!',tr:'Your chicken is here!',label:'OPEN THE BAG',icon:'bag',okMsg:'치킨 왔어요! Your chicken is here!',sayOk:'치킨 왔어요'},
  {num:3,en:'Set up your picnic: spread the mat.',ko:'돗자리를 펴요.',rom:'dotjarireul pyeoyo.',tr:'Spread out the picnic mat.',ok:'mat',add:{icon:'mat'},
   options:[O('mat','돗자리','dotjari','picnic mat','mat'),O('chicken','치킨','chikin','chicken','chicken'),O('drink','음료','eumnyo','drink','juice')]},
  {num:3,en:'Set up your picnic: put the chicken down.',ko:'치킨을 놓아요.',rom:'chikineul noayo.',tr:'Put the chicken down.',ok:'chicken',add:{icon:'chicken'},
   options:[O('mat','돗자리','dotjari','picnic mat','mat'),O('chicken','치킨','chikin','chicken','chicken'),O('drink','음료','eumnyo','drink','juice')]},
  {num:3,en:'Set up your picnic: put the drinks down.',ko:'음료를 놓아요.',rom:'eumnyoreul noayo.',tr:'Put the drinks down.',ok:'drink',add:{icon:'juice'},
   options:[O('mat','돗자리','dotjari','picnic mat','mat'),O('chicken','치킨','chikin','chicken','chicken'),O('drink','음료','eumnyo','drink','juice')]},
  {num:4,kind:'free',en:'Enjoy the Han River! Choose how you feel (no wrong answer).',ko:'한강이 어때요?',rom:'hangangi eottaeyo?',tr:'How do you like the Han River?',
   options:[O('happy','행복해요','haengbokhaeyo',"I'm happy.",'sun',{sz:36}),O('good','정말 좋아요','jeongmal joayo',"It's really nice.",'sun',{sz:36}),O('again','또 오고 싶어요','tto ogo sipeoyo','I want to come again.','sun',{sz:36})]}
],final:{icons:['mat','chicken','juice'],msg:'A perfect evening by the Han River!',reward:'picnic_photo',word:'또 오고 싶어요'}}});

/* NPC 'friend'(여의도): 말할 때(대화 줄 표시·LISTEN) 앞으로 걸어오는 모션 */
let wt=0;
function walkTalk(){
  const im=$('#npcimg');if(!im||typeof T==='undefined'||!T||!/^(friend|gangnam|bukchon)$/.test(T.st.npc)||screen!=='talk')return;
  clearInterval(wt);const nk=T.st.npc,base='assets/npc-'+nk+'.png?v=4',F=['assets/npc-'+nk+'-w1.png?v=4',base,'assets/npc-'+nk+'-w2.png?v=4',base];let n=0,t0=Date.now();
  wt=setInterval(()=>{if(T.answered||screen!=='talk'||Date.now()-t0>2400){clearInterval(wt);if(!T.answered)im.src=base;return}im.src=F[n++%4]},170);
}
const rt0=window.renderTurn;if(typeof rt0==='function')window.renderTurn=function(){rt0.apply(this,arguments);walkTalk()};
const sp0=window.speak;if(typeof sp0==='function')window.speak=function(k){const r=sp0.apply(this,arguments);try{if(T&&T.st&&/^(friend|gangnam|bukchon)$/.test(T.st.npc)&&k===T.st.turns[T.i].npc.ko)walkTalk()}catch(e){}return r};
})();
