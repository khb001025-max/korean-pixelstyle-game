/* TRAVEL SEOUL 히든 미션(강남역): 단어 딱지치기. 약속 미션 완료 후 후드 캐릭터가 제안 → 놀이 문화 팝업 → 딱지 게임 → 딱지왕 배지.
   사용 단어: 서울 STOP 1~12에서 배운 단어 전체에서 무작위. 한국어·로마자는 AI 작성(전문가 검수 전). */
(function(){
'use strict';
const B=window.BUSAN,S=window.SEOUL;if(!B||!S)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=B.esc;
S.items.ddakji_king={ko:'딱지왕 배지',en:'Ddakji King Badge',icon:'ddakji',place:'Gangnam Station (hidden mission)',desc:'You flipped every tile in a game of ddakji!',expr:['딱지 한 판 할래요?','ddakji han pan hallaeyo?','Want to play a round of ddakji?']};

const pool=()=>{const seen=new Set(),a=[];(typeof MODES!=='undefined'?MODES.real.levels.slice(0,12):[]).forEach(l=>(l.words||[]).forEach(w=>{const k=String(w.m).toLowerCase();if(!seen.has(k)){seen.add(k);a.push(w)}}));return a};
const tile=cls=>`<span class="dd-tile ${cls||''}">${B.ico('ddakji',40)}<i>✓</i></span>`;

/* ---------- 제안 + 놀이 문화 팝업 ---------- */
let wt=0;
S.hidden=function(onFinish){
  const prev=$('#dd-pop');if(prev)prev.parentNode.removeChild(prev);
  const d=document.createElement('div');d.id='dd-pop';
  d.innerHTML=`<div class="dd-box"><small class="dd-tag">HIDDEN MISSION!</small>
    <div class="dd-npc"><img id="dd-npcimg" src="assets/npc-hood.png?v=1" alt=""></div>
    <div class="dd-say"><div class="en">Want to play one round of ddakji?</div><div class="ko">딱지 한 판 할래요?</div><div class="rm">ddakji han pan hallaeyo?</div><button class="btn navy small" data-d="listen">♪ LISTEN</button></div>
    <div class="dd-cult"><b>WHAT IS DDAKJI?</b>Ddakji is a traditional Korean children's game. Players fold paper into thick square tiles. You throw your tile down so that the wind flips the other player's tile over. Flip it and you win!</div>
    <div class="dd-how"><b>HOW TO PLAY HERE:</b> Answer each word question to power up your throw. Flip all 3 tiles to win the <b>Ddakji King badge</b>. No hearts, no time limit!</div>
    <div class="bi-btns"><button class="btn" data-d="play">PLAY! ▶</button><button class="btn navy" data-d="no">NO THANKS</button></div></div>`;
  $('#stage').appendChild(d);
  const walk=()=>{clearInterval(wt);const im=$('#dd-npcimg'),F=['assets/npc-hood-w1.png?v=1','assets/npc-hood.png?v=1','assets/npc-hood-w2.png?v=1','assets/npc-hood.png?v=1'];let n=0,t0=Date.now();
    wt=setInterval(()=>{if(!im||!im.isConnected||Date.now()-t0>2400){clearInterval(wt);if(im&&im.isConnected)im.src=F[1];return}im.src=F[n++%4]},170)};
  const say=()=>{B.say('딱지 한 판 할래요?');walk()};
  setTimeout(say,500);
  d.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;const g=b.dataset.d;
    if(g==='listen')say();
    else{clearInterval(wt);d.parentNode.removeChild(d);if(g==='play')S.playDdakji(onFinish);else onFinish()}});
};
S.playDdakji=function(onFinish){
  const stage={id:'seoul_ddakji',seoul:true,nameKo:'강남역',bg:{img:S.BG['강남역']||'assets/bg-street.webp',pos:'center',tint:'rgba(0,0,0,0)'},
    npcImg:'assets/npc-hood.png?v=1',props:[],miniGameType:'ddakji',miniGameTitle:'DDAKJI BATTLE',miniGameConfig:{need:3}};
  B.miniOnly(stage,onFinish);
};

/* ---------- 엔진: ddakji (단어 뜻 맞히기 = 던질 힘) ---------- */
B.games.ddakji=function(ctx){
  const need=ctx.cfg.need||3,reduce=B.reduced&&B.reduced();
  let flips=0,streak=0,wrong=0,locked=false,cur=null,hint=false,deck=B.shuffle(pool());
  const fb=(m,ok)=>{const f=$('#mg-fb');if(f){f.className=ok?'ok':'bad';f.innerHTML=(ok?'✓ ':'✘ ')+esc(m)}};
  function nextWord(){
    if(!deck.length)deck=B.shuffle(pool());
    cur=deck.pop();wrong=0;locked=false;hint=false;
    const others=B.shuffle(pool().filter(w=>String(w.m).toLowerCase()!==String(cur.m).toLowerCase())).slice(0,2);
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
    const isNew=S.award('ddakji_king'),it=S.items.ddakji_king;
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
})();
