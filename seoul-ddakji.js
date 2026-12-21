/* TRAVEL SEOUL 히든 미션(강남역): 단어 딱지치기. 약속 미션 완료 후 후드 캐릭터가 제안 → 놀이 문화 팝업 → 딱지 게임 → 딱지왕 배지.
   사용 단어: 서울 STOP 1~12에서 배운 단어 전체에서 무작위. 한국어·로마자는 AI 작성(전문가 검수 전). */
(function(){
'use strict';
const B=window.BUSAN,S=window.SEOUL;if(!B||!S)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=B.esc;
S.items.ddakji_king={ko:'딱지왕 배지',en:'Ddakji King Badge',icon:'ddakji',place:'Gangnam Station (hidden mission)',desc:'You flipped every tile in a game of ddakji!',expr:['딱지 한 판 할래요?','ddakji han pan hallaeyo?','Want to play a round of ddakji?']};
S.jejuItems={jeju_ddakji_king:{ko:'제주 딱지왕 배지',en:'Jeju Ddakji King Badge',icon:'ddakji',place:'Seongeup Folk Village (hidden mission)',desc:'You flipped every tile with Jeju words!',expr:['딱지 한 판 할래요?','ddakji han pan hallaeyo?','Want to play a round of ddakji?']}};
const JKEY='kq.jejuInventory';
S.jejuInv=()=>B.jget(JKEY,{});
S.jejuAward=id=>{const inv=S.jejuInv();if(inv[id])return false;inv[id]=Date.now();B.jset(JKEY,inv);return true};
const itemOf=id=>S.items[id]||S.jejuItems[id];
let jsel=null;
S.jejuBagHTML=function(){
  const inv=S.jejuInv(),keys=Object.keys(S.jejuItems),IT=S.jejuItems;
  let h=`<div class="bv-sum">JEJU SOUVENIRS ${Object.keys(inv).length}/${keys.length}</div><div class="bv-grid">${keys.map(k=>{const I=IT[k],has=!!inv[k];return `<button class="bv ${has?'on':''} ${jsel===k?'sel':''}" data-jsv="${k}" aria-label="${has?esc(I.en):'Not collected yet'}">${has?B.ico(I.icon,34):B.ico('lock',24,'gray')}</button>`}).join('')}</div>`;
  if(jsel&&inv[jsel]){const I=IT[jsel];h+=`<div class="bv-det">${B.ico(I.icon,56)}<div><b>${I.ko}</b><em>${esc(I.en)}</em><small>From: ${esc(I.place)}</small><p>${esc(I.desc)}</p><div class="bv-ex"><b>${esc(I.expr[0])}</b><i>${esc(I.expr[1])}</i><span>${esc(I.expr[2])}</span></div></div></div>`}
  else h+='<div class="bag-empty">Tap a souvenir to see its story.</div>';
  return h;
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-jsv]');if(!b||!b.classList.contains('on'))return;jsel=b.dataset.jsv;const bb=document.querySelector('#bag-info .bi-b');if(bb)bb.innerHTML=S.jejuBagHTML()});
const SEOUL_OPT={npc:'hood',key:'real',n:12,badge:'ddakji_king',bg:null,where:'Seoul'};

const poolOf=(key,n)=>{const seen=new Set(),a=[];(typeof MODES!=='undefined'?MODES[key].levels.slice(0,n):[]).forEach(l=>(l.words||[]).forEach(w=>{const k=String(w.m).toLowerCase();if(!seen.has(k)){seen.add(k);a.push(w)}}));return a};
const tile=cls=>`<span class="dd-tile ${cls||''}"><img src="assets/ddakji-${cls==='mine'?'blue':'red'}.png?v=1" alt=""><i>✓</i></span>`;

/* ---------- 제안 + 놀이 문화 팝업 ---------- */
let wt=0;
S.hidden=function(onFinish,o){
  o=Object.assign({},SEOUL_OPT,o||{});const NP='assets/npc-'+o.npc,badge=itemOf(o.badge);
  const prev=$('#dd-pop');if(prev)prev.parentNode.removeChild(prev);
  const d=document.createElement('div');d.id='dd-pop';
  d.innerHTML=`<div class="dd-box"><small class="dd-tag">HIDDEN MISSION!</small>
    <div class="dd-npc"><img id="dd-npcimg" src="${NP}.png?v=1" alt=""></div>
    <div class="dd-say"><div class="en">Want to play one round of ddakji?</div><div class="ko">딱지 한 판 할래요?</div><div class="rm">ddakji han pan hallaeyo?</div><button class="btn navy small" data-d="listen">♪ LISTEN</button></div>
    <div class="dd-cult"><b>WHAT IS DDAKJI?</b>Ddakji is a traditional Korean children's game. Players fold paper into thick square tiles. You throw your tile down so that the wind flips the other player's tile over. Flip it and you win!</div>
    <div class="dd-how"><b>HOW TO PLAY HERE:</b> Answer each word question to power up your throw. Flip all 3 tiles to win the <b>${badge.en}</b>.${o.key==='realjeju'?' The words come from Jeju!':''} No hearts, no time limit!</div>
    <div class="bi-btns"><button class="btn" data-d="play">PLAY! ▶</button><button class="btn navy" data-d="no">NO THANKS</button></div></div>`;
  $('#stage').appendChild(d);
  const walk=()=>{clearInterval(wt);const im=$('#dd-npcimg'),F=[NP+'-w1.png?v=1',NP+'.png?v=1',NP+'-w2.png?v=1',NP+'.png?v=1'];let n=0,t0=Date.now();
    wt=setInterval(()=>{if(!im||!im.isConnected||Date.now()-t0>2400){clearInterval(wt);if(im&&im.isConnected)im.src=F[1];return}im.src=F[n++%4]},170)};
  const say=()=>{B.say('딱지 한 판 할래요?');walk()};
  setTimeout(say,500);
  d.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;const g=b.dataset.d;
    if(g==='listen')say();
    else{clearInterval(wt);d.parentNode.removeChild(d);if(g==='play')S.playDdakji(onFinish,o);else onFinish()}});
};
S.playDdakji=function(onFinish,o){
  o=Object.assign({},SEOUL_OPT,o||{});
  const stage={id:'seoul_ddakji',seoul:true,nameKo:'강남역',bg:{img:o.bg||S.BG['강남역']||'assets/bg-street.webp',pos:'center',tint:'rgba(0,0,0,0)'},
    npcImg:'assets/npc-'+o.npc+'.png?v=1',props:[],miniGameType:'ddakji',miniGameTitle:'DDAKJI BATTLE',miniGameConfig:{need:3,pool:poolOf(o.key,o.n),badge:o.badge}};
  B.miniOnly(stage,onFinish);
};

/* ---------- 엔진: ddakji (단어 뜻 맞히기 = 던질 힘) ---------- */
B.games.ddakji=function(ctx){
  const need=ctx.cfg.need||3,reduce=B.reduced&&B.reduced();
  let flips=0,streak=0,wrong=0,locked=false,cur=null,hint=false,POOL=ctx.cfg.pool||[],deck=B.shuffle(POOL.slice());
  const fb=(m,ok)=>{const f=$('#mg-fb');if(f){f.className=ok?'ok':'bad';f.innerHTML=(ok?'✓ ':'✘ ')+esc(m)}};
  function nextWord(){
    if(!deck.length)deck=B.shuffle(POOL.slice());
    cur=deck.pop();wrong=0;locked=false;hint=false;
    const others=B.shuffle(POOL.filter(w=>String(w.m).toLowerCase()!==String(cur.m).toLowerCase())).slice(0,2);
    const opts=B.shuffle([cur,...others]);
    ctx.bar(`FLIP ${flips}/${need}`);
    ctx.body.innerHTML=`<div class="mg-ins"><b>HIDDEN MISSION · FLIP ${flips}/${need}</b><div class="mg-en">Pick the meaning to power up your throw!</div></div>
      <div class="dd-field"><div class="dd-opp">${Array.from({length:need},(_,i)=>`<span id="dd-o${i}" class="dd-slot${i<flips?' flip':''}">${tile()}</span>`).join('')}</div><div class="dd-me" id="dd-me">${tile('mine')}</div></div>
      <div class="dd-card"><div class="dd-ko">${esc(cur.k)}</div><div class="dd-rom">${esc(cur.r)}</div></div>
      <div class="pk-opts n3">${opts.map(w=>`<button class="pk-o" data-g="opt" data-m="${esc(w.m)}"><b class="big dd-opt">${esc(w.m)}</b></button>`).join('')}</div>
      <div id="mg-fb" aria-live="polite">${streak>=2?`<span class="dd-combo">COMBO ×${streak}!</span>`:''}</div>
      <div class="mg-bar"><button class="btn navy small" data-g="listen">♪ LISTEN</button><button class="btn navy small" data-g="hint">HINT</button></div>`;
    ctx.after(()=>B.say(cur.k),350);
  }
  function correct(b){
    locked=true;b.classList.add('ok');$$('.pk-o').forEach(x=>x.disabled=true);streak++;
    fb(`${cur.k} = ${cur.m}. Throw!`,true);
    const me=$('#dd-me');if(me)me.classList.add('throw');
    ctx.after(()=>{const t=$(`#dd-o${flips}`);if(t)t.classList.add('flip');flips++;
      ctx.after(()=>{if(flips>=need)win();else nextWord()},reduce?300:1100)},reduce?100:600);
  }
  function win(){
    const bk=ctx.cfg.badge||'ddakji_king',jj=!!S.jejuItems[bk],isNew=(jj?S.jejuAward:S.award)(bk),it=itemOf(bk);
    ctx.bar('WIN!');
    ctx.body.innerHTML=`<div class="pk-final"><div class="dd-opp done">${Array.from({length:need},()=>`<span class="dd-slot flip">${tile()}</span>`).join('')}</div>
      <div class="pk-done"><div class="pk-msg">You flipped them all! 딱지왕!</div>
      <div class="pk-souv">${B.ico(it.icon,40)}<span><small>${isNew?'NEW BADGE!':'BADGE'}</small><b>${it.ko}</b><em>${it.en}</em></span></div>
      <div class="bi-btns"><button class="btn" data-g="cont">WORD RUSH ▶</button></div></div></div>`;
    B.say('딱지왕');
  }
  ctx.on(ctx.body,'click',e=>{
    const b=e.target.closest('[data-g]');if(!b||b.disabled||ctx.z.miniDone)return;const g=b.dataset.g;
    if(g==='listen'){if(cur)B.say(cur.k)}
    else if(g==='hint'){hint=!hint;const c=$$('.pk-o').find(x=>x.dataset.m===cur.m);if(c)c.classList.toggle('pulse',hint);b.textContent=hint?'HIDE HINT':'HINT'}
    else if(g==='opt'){if(locked)return;
      if(b.dataset.m===cur.m)correct(b);
      else{streak=0;wrong++;b.classList.add('bad');b.disabled=true;ctx.miss({ko:cur.k,rom:cur.r,en:cur.m});fb(`Not quite! ${cur.k} means ${cur.m}. Try again!`,false);
        if(wrong>=2){const c=$$('.pk-o').find(x=>x.dataset.m===cur.m);if(c)c.classList.add('pulse')}}}
    else if(g==='cont'){ctx.fast=true;ctx.done()}
  });
  nextWord();
};
S.hiddenJeju=function(onFinish){S.hidden(onFinish,{npc:'harubang',key:'realjeju',n:5,badge:'jeju_ddakji_king',bg:'assets/bg-jeju.webp'})};
})();
