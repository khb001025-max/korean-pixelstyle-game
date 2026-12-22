/* TRAVEL SEOUL mini games (one per station). Loaded after busan-*.js: it reuses the Busan stage screen (#s-bz) and mini game runner
   (BUSAN.miniOnly) so Seoul keeps its own dialogue + Word Rush flow in index.html and only gets the extra mini game in between.
   Add a station = add an entry to STOPS (keyed by station index in ROUTES.korea) and, if needed, a new engine in B.games. */
(function(){
'use strict';
const B=window.BUSAN;if(!B)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=B.esc;
const S=window.SEOUL={};
const KEY='kq.seoulInventory';

/* ---------- souvenirs (collectibles only, no real-world function) ---------- */
const ITEMS={
  transport_card:{ko:'교통카드',en:'Transport Card',icon:'tcard',place:'Incheon Airport',desc:'Your first Seoul souvenir. A transport card for the subway and buses.',expr:['교통카드 주세요.','gyotongkadeu juseyo.','A transport card, please.']},
  bibimbap:{ko:'비빔밥',en:'Bibimbap',icon:'bibimbap',place:'Hongdae',desc:'Food Dex: rice topped with vegetables and egg, mixed together. Ask for it not spicy if you like.',expr:['비빔밥 하나 주세요.','bibimbap hana juseyo.','One bibimbap, please.']},
  seoul_postcard:{ko:'서울 엽서',en:'Seoul Postcard',icon:'postcard',place:'Myeongdong',desc:'A postcard you bought in Myeongdong. Send it to a friend!',expr:['엽서 하나 주세요.','yeopseo hana juseyo.','One postcard, please.']},
};
S.items=ITEMS;
S.inv=()=>B.jget(KEY,{});
S.award=id=>{const inv=S.inv();if(inv[id])return false;inv[id]=Date.now();B.jset(KEY,inv);return true};

/* ---------- stations that already have a mini game ---------- */
const BG=S.BG={'인천공항':'assets/bg-airport.webp','홍대':'assets/bg-hongdae.webp','명동':'assets/bg-myeongdong.webp','경복궁':'assets/bg-gyeongbok.webp','이태원':'assets/bg-itaewon.webp'};
const STOPS={
  0:{
    title:'GET YOUR TRANSPORT CARD',type:'pickSeq',npc:'clerk',props:['tcard','passport','airticket'],
    cfg:{
      missions:[
        {en:'Choose the transport card.',ko:'교통카드 주세요.',rom:'gyotongkadeu juseyo.',tr:'A transport card, please.',ok:'card',
         options:[{id:'card',ko:'교통카드',rom:'gyotongkadeu',en:'transport card',icon:'tcard'},{id:'passport',ko:'여권',rom:'yeogwon',en:'passport',icon:'passport'},{id:'plane',ko:'비행기 표',rom:'bihaenggi pyo',en:'plane ticket',icon:'airticket'}]},
        {en:'Choose the amount to add to the card.',ko:'만 원이요.',rom:'man won iyo.',tr:'10,000 won, please.',ok:'m10',
         options:[{id:'m1',label:'1,000원',ko:'천 원',rom:'cheon won',en:'1,000 won',icon:'bill1'},{id:'m5',label:'5,000원',ko:'오천 원',rom:'ocheon won',en:'5,000 won',icon:'bill5'},{id:'m10',label:'10,000원',ko:'만 원',rom:'man won',en:'10,000 won',icon:'bill10'}]}
      ],
      final:{type:'charge',amount:10000,icon:'tcard',msg:"You're ready to explore Seoul!",reward:'transport_card'}
    }
  },
  1:{
    title:'ORDER MY MEAL',type:'pickSeq',npc:'cook',props:['bibimbap','gimbap','ramen'],
    cfg:{
      missions:[
        {en:'Touch the right dish on the menu.',ko:'비빔밥 하나 주세요.',rom:'bibimbap hana juseyo.',tr:'One bibimbap, please.',ok:'bibim',
         options:[{id:'gimbap',ko:'김밥',rom:'gimbap',en:'gimbap',icon:'gimbap'},{id:'ramen',ko:'라면',rom:'ramyeon',en:'ramyeon',icon:'ramen'},{id:'bibim',ko:'비빔밥',rom:'bibimbap',en:'bibimbap',icon:'bibimbap'},{id:'bulgogi',ko:'불고기',rom:'bulgogi',en:'bulgogi',icon:'bulgogi'}]},
        {en:'Choose your drink.',ko:'물 주세요.',rom:'mul juseyo.',tr:'Water, please.',ok:'water',
         options:[{id:'water',ko:'물',rom:'mul',en:'water',icon:'water'},{id:'coffee',ko:'커피',rom:'keopi',en:'coffee',icon:'coffee'},{id:'juice',ko:'주스',rom:'juseu',en:'juice',icon:'juice'}]}
      ],
      final:{type:'table',icons:['bibimbap','water'],msg:'Enjoy your first Korean meal!',reward:'bibimbap',word:'맛있게 드세요!'}
    }
  },
  2:{
    title:'SHOPPING BAG',type:'pickSeq',npc:'vendor',props:['keyring','postcard','doll'],
    cfg:{
      missions:[
        {en:'Pick the item you want to buy.',ko:'엽서 하나 주세요.',rom:'yeopseo hana juseyo.',tr:'One postcard, please.',ok:'post',
         options:[{id:'key',ko:'열쇠고리',sub:'3,000원',rom:'',en:'keyring',icon:'keyring'},{id:'post',ko:'엽서',sub:'5,000원',rom:'',en:'postcard',icon:'postcard'},{id:'doll',ko:'인형',sub:'10,000원',rom:'',en:'doll',icon:'doll'}]},
        {en:'Pay the right price.',ko:'오천 원이에요.',rom:'ocheon won ieyo.',tr:"It's 5,000 won.",ok:'m5',
         options:[{id:'m1',label:'1,000원',ko:'천 원',rom:'cheon won',en:'1,000 won',icon:'bill1'},{id:'m5',label:'5,000원',ko:'오천 원',rom:'ocheon won',en:'5,000 won',icon:'bill5'},{id:'m10',label:'10,000원',ko:'만 원',rom:'man won',en:'10,000 won',icon:'bill10'}]}
      ],
      final:{type:'bag',icon:'postcard',msg:'Into the bag it goes!',reward:'seoul_postcard',tip:'Tip: Bargaining is sometimes possible at markets and street stalls, but not always in fixed-price shops.',word:'감사합니다!'}
    }
  }
};
S.STOPS=STOPS;
S.has=li=>(typeof curMode==='undefined'||curMode==='real')&&!!STOPS[li];
S.bg=ko=>BG[ko]||'assets/bg-street.webp';

S.run=function(li,onFinish){
  const st=(typeof MODES!=='undefined'&&MODES.real.levels[li].station)||{ko:''},d=STOPS[li];
  const stage={id:'seoul_'+li,seoul:true,nameKo:st.ko,bg:{img:BG[st.ko]||'assets/bg-street.webp',pos:'center',tint:'rgba(0,0,0,0)'},
    npcImg:'assets/npc-'+d.npc+'.png?v=4',props:d.props||[],miniGameType:d.type,miniGameTitle:d.title,miniGameConfig:d.cfg};
  B.miniOnly(stage,(li===11&&S.hidden)?()=>S.hidden(onFinish):onFinish);
};

/* ---------- ENGINE: pickSeq = a few "pick the right picture" missions, then an animation + reward ---------- */
const hear=(ko,slow)=>B.say(ko,slow);
function fb(msg,ok){const f=$('#mg-fb');if(!f)return;f.className=ok?'ok':'bad';f.innerHTML=(ok?'✔ ':'✘ ')+esc(msg)}
B.games.pickSeq=function(ctx){
  const cfg=ctx.cfg,ms=cfg.missions;let mi=0,wrong=0,locked=false,hint=false;
  function bar(){return `<div class="mg-bar"><button class="btn navy small" data-g="listen">♪ LISTEN</button><button class="btn navy small" data-g="hint">HINT</button></div>`}
  function show(){
    const m=ms[mi];wrong=0;locked=false;hint=false;
    ctx.bar(`MISSION ${mi+1}/${ms.length}`);
    ctx.body.innerHTML=`<div class="mg-ins"><b>MISSION ${mi+1}/${ms.length}</b><div class="mg-en">Listen to the Korean, then pick the matching picture.</div>
      <div class="mg-ko">${esc(m.ko)}</div>
      <div class="mg-rom show pk-h" id="mg-rom">${esc(m.rom)}</div><div class="mg-tr pk-h" id="mg-tr">= ${esc(m.tr)}</div></div>
     <div class="pk-opts n${m.options.length}">${B.shuffle(m.options).map(o=>`<button class="pk-o" data-g="opt" data-id="${o.id}" aria-label="${esc(o.en)}"><span class="pk-ic">${B.ico(o.icon,48)}</span><b class="pk-h">${esc(o.label||o.ko)}</b>${o.sub?`<small class="pk-sub pk-h">${esc(o.sub)}</small>`:''}</button>`).join('')}</div>
     <div id="mg-fb" aria-live="polite"></div>${bar()}`;
    ctx.after(()=>hear(m.ko),400);
  }
  function pulse(on){const m=ms[mi],b=$(`.pk-o[data-id="${m.ok}"]`);if(b)b.classList.toggle('pulse',on)}
  function pick(b){
    if(locked)return;const m=ms[mi],o=m.options.find(x=>x.id===b.dataset.id);
    if(o.id===m.ok){
      locked=true;b.classList.add('ok');$$('.pk-o').forEach(x=>x.disabled=true);$$('.pk-h').forEach(x=>x.classList.remove('pk-h'));
      fb(`${o.ko}! ${o.en}.`,true);hear(o.ko);
      ctx.after(()=>{mi++;if(mi>=ms.length)final();else show()},1300);
    }else{
      wrong++;b.classList.add('bad');b.disabled=true;
      ctx.miss({ko:m.ko,rom:m.rom,en:m.tr});
      fb(`Not quite! ${o.ko} means ${o.en}. Try again!`,false);
      if(wrong>=2)pulse(true);
    }
  }
  function final(){
    const f=cfg.final,item=B.seoulItem(f.reward),isNew=S.award(f.reward);
    ctx.bar('DONE');
    if(f.type==='table'){tableEnd(f,item,isNew);return}
    if(f.type==='bag'){bagEnd(f,item,isNew);return}
    ctx.body.innerHTML=`<div class="pk-final"><div class="pk-card" id="pk-card">${B.ico(f.icon,96)}<div class="pk-amt"><span id="pk-n">0</span>원</div><div class="pk-bar"><i id="pk-fill"></i></div><small id="pk-st">Charging…</small></div>
      <div class="pk-done" id="pk-done" style="display:none"><div class="pk-msg">${esc(f.msg)}</div>
       <div class="pk-souv">${B.ico(item.icon,40)}<span><small>${isNew?'NEW SOUVENIR!':'SOUVENIR'}</small><b>${item.ko}</b><em>${esc(item.en)}</em></span></div>
       <div class="bi-btns"><button class="btn" data-g="cont">WORD RUSH ▶</button></div></div></div>`;
    const n=$('#pk-n'),fill=$('#pk-fill');let v=0;const steps=B.reduced()?1:20;
    const tick=()=>{v=Math.min(f.amount,v+f.amount/steps);n.textContent=Math.round(v).toLocaleString();fill.style.width=(v/f.amount*100)+'%';
      if(v>=f.amount){$('#pk-st').textContent='Charged!';$('#pk-card').classList.add('full');hear('충전 완료');$('#pk-done').style.display='';return}
      ctx.after(tick,B.reduced()?0:70)};
    ctx.after(tick,300);
  }
  function bagEnd(f,item,isNew){
    ctx.body.innerHTML=`<div class="pk-final"><div class="pk-bagwrap"><span class="pk-bagitem">${B.ico(f.icon,56)}</span><span class="pk-bagic">${B.ico('shopbag',96)}</span></div>
      <div class="pk-done"><div class="pk-msg">${esc(f.msg)}</div>
       <div class="pk-souv">${B.ico(item.icon,40)}<span><small>${isNew?'NEW SOUVENIR!':'SOUVENIR'}</small><b>${item.ko}</b><em>${esc(item.en)}</em></span></div>
       <div class="pk-tip">${esc(f.tip)}</div>
       <div class="bi-btns"><button class="btn" data-g="cont">WORD RUSH ▶</button></div></div></div>`;
    hear(f.word);
  }
  function tableEnd(f,item,isNew){
    ctx.body.innerHTML=`<div class="pk-final"><div class="pk-table" id="pk-table">${f.icons.map(i=>`<span class="pk-dish">${B.ico(i,64)}</span>`).join('')}</div>
      <div class="pk-done"><div class="pk-msg">${esc(f.msg)}</div>
       <div class="pk-souv">${B.ico(item.icon,40)}<span><small>${isNew?'NEW FOOD DEX ENTRY!':'FOOD DEX'}</small><b>${item.ko}</b><em>${esc(item.en)}</em></span></div>
       <div class="bi-btns"><button class="btn" data-g="cont">WORD RUSH ▶</button></div></div></div>`;
    hear(f.word);
  }
  ctx.on(ctx.body,'click',e=>{
    const b=e.target.closest('[data-g]');if(!b||b.disabled||ctx.z.miniDone)return;const g=b.dataset.g;
    if(g==='listen')hear(ms[Math.min(mi,ms.length-1)].ko);
    else if(g==='hint'){hint=!hint;['#mg-rom','#mg-tr'].forEach(s=>{const x=$(s);x&&x.classList.toggle('pk-h',!hint)});pulse(hint);b.textContent=hint?'HIDE HINT':'HINT'}
    else if(g==='opt')pick(b);
    else if(g==='cont'){ctx.fast=true;ctx.done()}
  });
  show();
};
B.seoulItem=id=>ITEMS[id];

/* ---------- bag: SEOUL BOX ---------- */
let sel=null;
S.bagHTML=function(){
  const inv=S.inv(),keys=Object.keys(ITEMS);
  let h=`<div class="bv-sum">SEOUL SOUVENIRS ${Object.keys(inv).length}/${keys.length}</div><div class="bv-grid">${keys.map(k=>{const I=ITEMS[k],has=!!inv[k];return `<button class="bv ${has?'on':''} ${sel===k?'sel':''}" data-ssv="${k}" aria-label="${has?esc(I.en):'Not collected yet'}">${has?B.ico(I.icon,34):B.ico('lock',24,'gray')}</button>`}).join('')}</div>`;
  if(sel&&inv[sel]){const I=ITEMS[sel];h+=`<div class="bv-det">${B.ico(I.icon,56)}<div><b>${I.ko}</b><em>${esc(I.en)}</em><small>From: ${esc(I.place)}</small><p>${esc(I.desc)}</p><div class="bv-ex"><b>${esc(I.expr[0])}</b><i>${esc(I.expr[1])}</i><span>${esc(I.expr[2])}</span></div></div></div>`}
  else h+='<div class="bag-empty">Tap a souvenir to see its story.</div>';
  return h;
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ssv]');if(!b||!b.classList.contains('on'))return;sel=b.dataset.ssv;const bb=document.querySelector('#bag-info .bi-b');if(bb)bb.innerHTML=S.bagHTML()});
/* ---------- grammar chunk popup (talk screen): tap an answer -> see what each piece means ---------- */
const GR=S.GR={
 '기념품 하나 주세요':[['기념품','souvenir'],['하나','one'],['주세요','please give me']],
 '기념품 얼마예요':[['기념품','souvenir'],['얼마예요','how much is it?']],
 '기념품 없어요':[['기념품','souvenir'],['없어요','there is none']],
 '좀 깎아 주세요':[['좀','a little'],['깎아 주세요','please lower (the price)']],
 '안녕히 계세요':[['안녕히','safely, in peace'],['계세요','please stay']],
 '좋아요':[['좋아요','good, okay']],
 '싫어요':[['싫어요','I dislike it']],
 '잘 모르겠어요':[['잘','well'],['모르겠어요','I do not know']],
 '안녕하세요':[['안녕','hello / peace'],['하세요','polite ending']],
 '감사합니다':[['감사','thanks'],['합니다','formal "do"']],
 '안녕히 가세요':[['안녕히','safely, in peace'],['가세요','please go']],
 '교통카드 주세요':[['교통카드','transport card'],['주세요','please give me']],
 '물 주세요':[['물','water'],['주세요','please give me']],
 '커피 주세요':[['커피','coffee'],['주세요','please give me']],
 '만 원이요':[['만','10,000'],['원','won'],['이요','it is (polite)']],
 '천 원이요':[['천','1,000'],['원','won'],['이요','it is (polite)']],
 '오천 원이요':[['오천','5,000'],['원','won'],['이요','it is (polite)']],
 '두 명이에요':[['두','two'],['명','people (counter)'],['이에요','it is / we are']],
 '세 명이에요':[['세','three'],['명','people (counter)'],['이에요','it is / we are']],
 '한 명이에요':[['한','one'],['명','people (counter)'],['이에요','it is']],
 '비빔밥 하나 주세요':[['비빔밥','bibimbap'],['하나','one'],['주세요','please give me']],
 '비빔밥 먹었어요':[['비빔밥','bibimbap'],['먹었어요','ate']],
 '비빔밥 어디예요':[['비빔밥','bibimbap'],['어디예요','where is it?']],
 '안 맵게 해 주세요':[['안','not'],['맵게','spicy'],['해 주세요','please do (for me)']],
 '맵게 해 주세요':[['맵게','spicy'],['해 주세요','please do (for me)']],
 '많이 주세요':[['많이','a lot'],['주세요','please give me']]
};
S.hear=(k,s)=>B.say(k,s);S.esc=esc;
const norm=k=>String(k).replace(/[?!.]/g,'').trim();
S.gramClose=()=>{const o=$('#gram');if(o)o.remove()};
S.gram=function(k,en,ok){
  if(typeof curMode!=='undefined'&&curMode!=='real')return;
  S.gramClose();let rows=GR[norm(k)];if(!rows)return;
  if(typeof rows==='string')rows=rows.split(';').map(x=>x.split('='));
  const d=document.createElement('div');d.id='gram';d.className=ok?'ok':'bad';
  d.innerHTML=`<b class="gt">${esc(k)}</b><small>${esc(en)}</small><div class="gr">${rows.map(r=>`<span><i>${esc(r[0])}</i> = ${esc(r[1])}</span>`).join('')}</div><button class="btn small" id="gram-x">OK</button>`;
  $('#s-talk').appendChild(d);$('#gram-x').onclick=S.gramClose;
};

})();
