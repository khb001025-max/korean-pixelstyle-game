/* BUSAN ADVENTURE flow: map, stage phases (intro / conversation / mini game / word rush / complete), cutscene, ending, passport, photo. */
(function(){
'use strict';
const B=window.BUSAN,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=B.esc;
const ST=B.stages;
let Z=null;                                   // the running stage session
const stageEl=document.getElementById('stage'),trEl=document.getElementById('tr');

/* =================================================== screens =================================================== */
trEl.insertAdjacentHTML('beforebegin',`
<section class="screen" id="s-bz">
  <div id="bz-bg"></div><div id="bz-tint"></div>
  <div id="bz-top"><button class="btn small" data-bz="exit" aria-label="Back to the Busan map">◀ MAP</button><b id="bz-ttl"></b><span id="bz-prog"></span></div>
  <div id="bz-scene"><div id="bz-props"></div><div id="bz-npc"><img alt=""><i id="bz-q">?</i></div><div id="bz-hero"><img alt=""><i id="bz-fx"></i></div><div id="bz-react"></div></div>
  <div id="bz-body"></div>
</section>
<section class="screen" id="s-bcut">
  <div id="bc-bg"></div><div id="bc-art"></div>
  <div id="bc-box"><p id="bc-txt"></p><div id="bc-dots"></div></div>
  <div id="bc-btns"></div>
</section>
<section class="screen" id="s-bend">
  <canvas id="be-cv" width="150" height="300" aria-hidden="true"></canvas><div id="be-hero"><img alt=""></div>
  <div id="be-txt"></div><div id="be-body"></div>
</section>`);
const smap=$('#s-map');
smap.insertAdjacentHTML('beforeend','<div id="bmap"></div>');

/* =================================================== MAP =================================================== */
const NX=[26,70,30,72,26,68,30,72,28,70],NY0=64,NSTEP=104;
function nodePos(i){return {x:NX[i],y:NY0+i*NSTEP}}
B.renderMap=function(){
  smap.classList.add('bz');
  const done=B.doneCount(),last=B.lastIdx(),H=NY0+ST.length*NSTEP+30;
  let nodes='',path='';
  ST.forEach((s,i)=>{
    const p=nodePos(i),open=B.isOpen(i),dn=B.isDone(s.id),st=B.starsOf(s.id);
    path+=(i?'L':'M')+(p.x/100*390).toFixed(0)+' '+p.y+' ';
    const cls=dn?'done':open?'open':'lock';
    nodes+=`<button class="bn ${cls}" data-bz="node" data-i="${i}" style="left:${p.x}%;top:${p.y}px" aria-label="Stop ${s.stop} ${esc(s.nameEn)} ${dn?'completed':open?'available':'locked'}">
      ${open&&!dn?'<i class="bn-arr">▼</i>':''}<span class="bn-ic">${B.ico(s.stampIcon,44,dn||open?'':'gray')}${!open?`<em class="bn-lk">${B.ico('lock',22)}</em>`:''}${dn?`<em class="bn-ck">${B.ico('check',22)}</em>`:''}</span>
      <span class="bn-no">${String(s.stop).padStart(2,'0')}</span><span class="bn-nm">${esc(s.nameEn.toUpperCase())}</span><span class="bn-ko">${s.nameKo}</span>
      ${dn?`<span class="bn-st">${B.stars(st)}</span>`:''}</button>`;
  });
  const lp=nodePos(last),side=lp.x<50?1:-1;
  const avatar=`<img class="bn-av" src="${B.heroStand('down')}" alt="You are here" style="left:calc(${lp.x}% + ${side*54}px);top:${lp.y+4}px">`;
  const titles=B.titles(),tl=titles.length?titles[titles.length-1].name:'No title yet';
  $('#bmap').innerHTML=`
   <div class="bm-top"><button class="btn small" data-act="back" aria-label="Back to Korea map">◀ MAP</button><b>BUSAN</b><button class="btn small navy" data-bz="passport">PASSPORT</button></div>
   <div class="bm-sub">BUSAN ADVENTURE<small>Explore Busan. Speak Korean. Make memories.</small></div>
   <div class="bm-prog"><span>Travel Progress: <b>${done}/${ST.length}</b></span><span>★ ${B.starTotal()}/${ST.length*3}</span><span class="bm-title">${esc(tl)}</span></div>
   <div id="bm-scroll"><div id="bm-trail" style="height:${H}px"><svg viewBox="0 0 390 ${H}" width="390" height="${H}" aria-hidden="true"><path d="${path}" fill="none" stroke="#0b1e4a" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><path d="${path}" fill="none" stroke="#fff3d9" stroke-width="5" stroke-dasharray="10 8" stroke-linejoin="round"/></svg>${nodes}${avatar}</div></div>
   <div class="bm-foot"><button class="btn small navy" data-act="review">REVIEW</button><button class="btn small navy" data-bz="settings">SETTINGS</button>${B.get('kq.busanEndingUnlocked')?'<button class="btn small" data-bz="ending">ENDING</button>':'<button class="btn small navy" data-bz="introbtn">INTRO</button>'}</div>`;
  const sc=$('#bm-scroll');sc.scrollTop=Math.max(0,lp.y-260);
  B.starting=false;
};
B.get=k=>localStorage.getItem(k);
B.needIntro=()=>!B.settings().cutSeen;

function stageInfo(i){
  const s=ST[i],open=B.isOpen(i),it=B.byId(s.id);
  const best=B.starsOf(s.id),prev=ST[i-1];
  const items=[s.reward.item,s.reward.item2].filter(Boolean);
  const got=items.every(x=>B.hasItem(x));
  const body=open?`<div class="bi-line"><span>DIFFICULTY</span><b>${B.stars(s.difficulty)}</b></div>
    <div class="bi-line"><span>WORDS</span><b>${s.vocabulary.length}</b></div>
    <div class="bi-line"><span>REWARD</span><b>${esc(s.reward.label)}${got?' ✔':''}</b></div>
    ${best?`<div class="bi-line"><span>BEST</span><b>${B.stars(best)}</b></div>`:''}
    <div class="bi-btns"><button class="btn" data-bz="start" data-i="${i}">START MISSION</button><button class="btn navy" data-bz="mclose">BACK</button></div>`
   :`<p class="bi-lock">${B.ico('lock',28)} LOCKED<br><small>Complete STOP ${String(prev.stop).padStart(2,'0')} · ${esc(prev.nameEn)} first.</small></p><div class="bi-btns"><button class="btn navy" data-bz="mclose">BACK</button></div>`;
  B.modal(`<div class="bi-stop">STOP ${String(s.stop).padStart(2,'0')}</div><h3>${esc(s.nameEn.toUpperCase())}</h3><div class="bi-ko">${s.nameKo}</div><p class="bi-desc">${esc(s.blurb)}</p>${body}`,'info');
}

/* ---- passport ---- */
B.passport=function(newId){
  const stamps=ST.map(s=>{const has=B.hasStamp(s.stampId);
    return `<div class="pp-slot ${has?'on':''} ${newId===s.id?'new':''}">${has?`<span class="pp-ic">${B.ico(s.stampIcon,44)}</span>`:`<span class="pp-no">${String(s.stop).padStart(2,'0')}</span>`}<small>${has?esc(s.nameKo):'???'}</small><em>${has?esc(s.nameEn):'Not yet'}</em></div>`}).join('');
  const tl=BUSAN_TITLES.map(t=>`<li class="${B.titles().includes(t)?'on':''}">${B.titles().includes(t)?'✔':'🔒'} ${esc(t.name)} <small>${t.stamps?t.stamps+' stamps':t.stars+' stars'}</small></li>`).join('');
  B.modal(`<h3>BUSAN PASSPORT</h3><div class="pp-sum">${B.stampCount()}/${ST.length} STAMPS · ★ ${B.starTotal()}/${ST.length*3}</div><div class="pp-grid">${stamps}</div><ul class="pp-titles">${tl}</ul><div class="bi-btns"><button class="btn navy" data-bz="mclose">CLOSE</button></div>`,'pass');
};

/* ---- settings ---- */
B.settingsModal=function(){
  const s=B.settings(),row=(k,t,sub)=>`<button class="set-row" data-bz="toggle" data-k="${k}" role="switch" aria-checked="${!!s[k]}"><span><b>${t}</b><small>${sub}</small></span><em class="${s[k]?'on':''}">${s[k]?'ON':'OFF'}</em></button>`;
  B.modal(`<h3>BUSAN SETTINGS</h3>
    ${row('hideEn','HIDE ENGLISH','Hide English meanings until you press HINT.')}
    ${row('hideRom','HIDE ROMANIZATION','Hide romanization until you press HINT.')}
    ${row('listenOrder','LISTEN-ONLY ORDERS','Shop games: hear the order, no written sheet or pictures. Needs a Korean voice.')}
    ${row('reduce','REDUCE MOTION','Fewer animations and no screen shake.')}
    <button class="set-row" data-bz="introbtn"><span><b>REPLAY INTRO</b><small>Watch the train cutscene again.</small></span><em>▶</em></button>
    <div class="bi-btns"><button class="btn navy" data-bz="mclose">CLOSE</button></div>`,'set');
};

/* =================================================== STAGE SESSION =================================================== */
function newZ(i,stageObj){
  const z={idx:i,stage:stageObj||ST[i],token:0,timers:[],ints:[],offs:[],raf:0,phase:'',npcFirst:[],miniMiss:0,review:[],rushFirst:null,rushPass:0,rushPool:null,turnN:0,hint:0,photo:null};
  z.after=(fn,ms)=>{const tk=z.token;const id=setTimeout(()=>{if(Z===z&&z.token===tk)fn()},ms);z.timers.push(id);return id};
  z.every=(fn,ms)=>{const tk=z.token;const id=setInterval(()=>{if(Z===z&&z.token===tk){if(!window.__hbOpen)fn()}else clearInterval(id)},ms);z.ints.push(id);return id};
  z.on=(t,ev,fn,o)=>{t.addEventListener(ev,fn,o);z.offs.push(()=>t.removeEventListener(ev,fn,o))};
  z.loop=fn=>{const tk=z.token;const step=ts=>{if(Z!==z||z.token!==tk)return;fn(ts);z.raf=requestAnimationFrame(step)};z.raf=requestAnimationFrame(step)};
  return z;
}
function clearPhase(){
  if(!Z)return;
  Z.timers.forEach(clearTimeout);Z.ints.forEach(clearInterval);Z.offs.forEach(f=>f());cancelAnimationFrame(Z.raf);
  Z.timers=[];Z.ints=[];Z.offs=[];Z.raf=0;B.hush();
}
function phase(p){if(!Z)return;clearPhase();Z.token++;Z.phase=p}
B.stopStage=function(){if(Z){clearPhase();Z.token++}};
/* Seoul (or any other region) reuses the mini game engines: run one game on the stage screen, then call onFinish */
B.miniOnly=function(stage,onFinish){
  B.stopStage();Z=newZ(0,stage);Z.onMiniDone=onFinish;window.RUSH_ONLY=null;
  go('bz',()=>{buildBz();phaseMini()});
};
B.leave=function(){B.stopStage();Z=null;go('map',buildMap)};

B.start=function(i){
  if(B.starting||!B.isOpen(i))return;B.starting=true;setTimeout(()=>{B.starting=false},1600);B.closeModal();
  B.stopStage();Z=newZ(i);localStorage.setItem(B.K.last,ST[i].id);
  window.RUSH_ONLY=null;
  go('bz',()=>{B.starting=false;buildBz();phaseIntro()});
};
function buildBz(){
  const s=Z.stage,bg=s.bg||BUSAN_ASSETS.backgrounds[s.backgroundKey]||BUSAN_ASSETS.backgrounds.cheongsapo;
  const bgEl=$('#bz-bg');bgEl.style.backgroundImage=`url(${bg.img})`;bgEl.style.backgroundPosition=bg.pos;$('#bz-tint').style.background=bg.tint;
  $('#bz-props').innerHTML=(s.props||[]).map(p=>`<img src="${B.icon(p)}" alt="" class="pp">`).join('');
  $('#bz-npc img').src=s.npcImg||('assets/npc-'+BUSAN_ASSETS.npcs[s.npcKey]+'.png?v=4');
  $('#s-bz').classList.remove('mini','noscene','big');
  $('#bz-react').textContent='';$('#bz-q').classList.remove('on');
  setHero('');
}
function setTop(t,p){$('#bz-ttl').textContent=t;$('#bz-prog').textContent=p||''}
function setHero(kind,ms){
  const im=$('#bz-hero img');if(!im)return;im.src=B.heroSrc(kind);
  clearTimeout(setHero.t);if(kind&&ms)setHero.t=setTimeout(()=>{if(Z)im.src=B.heroSrc('')},ms);
  const fx=$('#bz-fx');fx.className=kind==='ok'||kind==='shine'?'ok':kind==='bad'?'bad':'';
}
function hop(el){if(B.reduced())return;el.classList.remove('hop');void el.offsetWidth;el.classList.add('hop')}

/* ---------- PHASE 1: INTRO ---------- */
function phaseIntro(){
  phase('intro');const z=Z,s=z.stage;
  $('#s-bz').classList.add('big');$('#s-bz').classList.remove('mini','noscene');
  setTop('STOP '+String(s.stop).padStart(2,'0'),'1/5');
  const h=$('#bz-hero'),im=h.firstChild;
  const reduced=B.reduced();
  h.style.transition='none';h.style.left=reduced?'20px':'-140px';void h.offsetWidth;
  if(!reduced){
    im.src=B.heroSrc('');let n=0;setTimeout(()=>{h.style.transition='left 1s linear 1s';h.style.left='20px'},80);
    z.after(()=>{im.src=B.heroWalk('right',0);z.every(()=>{n++;im.src=B.heroWalk('right',n)},150)},1000);
    z.after(()=>{clearPhaseInts();setHero('');hop(h)},2000);
  }else setHero('');
  $('#bz-body').innerHTML=`<div class="bz-intro"><div class="in-stop">STOP ${String(s.stop).padStart(2,'0')} · ${s.nameEn.toUpperCase()}</div>
    <div class="in-ko">${s.nameKo}</div><div class="in-rom">${esc(s.romanization)}</div>
    <p class="in-sit">${esc(s.intro)}</p>
    <div class="bz-goal"><b>YOUR MISSION</b><span>${esc(s.mission)}</span></div>
    <button class="btn" data-bz="intro-go">START ▶</button></div>`;
}
function clearPhaseInts(){if(Z){Z.ints.forEach(clearInterval);Z.ints=[]}}

/* ---------- PHASE 2: NPC CONVERSATION (3 turns) ---------- */
const REACT_BAD={ko:'네? 다시 말씀해 주세요.',rom:'ne? dasi malsseumhae juseyo.',en:'Pardon? Please say that again.'};
function phaseTalk(n){
  phase('talk');const z=Z,s=z.stage,t=s.dialogue[n];
  z.turnN=n;z.turn=t;z.answered=false;z.wrong=new Set();z.turnWrong=0;z.hintOn=false;
  $('#s-bz').classList.remove('big','mini','noscene');
  setTop('STOP '+String(s.stop).padStart(2,'0'),`${n+1}/${s.dialogue.length}`);
  const set=B.settings(),npcEl=$('#bz-npc');
  $('#bz-react').textContent='';$('#bz-q').classList.remove('on');npcEl.classList.remove('happy','shake');
  setHero('');
  const hideEn=set.hideEn,hideRom=set.hideRom;
  const choices=B.shuffle(t.choices);
  $('#bz-body').innerHTML=`<div class="bz-bub"><div class="en ${hideEn?'hid':''}">${esc(t.en)}</div><div class="ko">${esc(t.ko)}</div><div class="rom ${hideRom?'hid':''}">${esc(t.romanization)}</div></div>
   <div class="bz-row"><button class="btn navy small" data-bz="listen">♪ LISTEN</button><button class="btn navy small" data-bz="slow">♪ SLOW</button><button class="btn navy small" data-bz="hint" id="bz-hintb">HINT</button></div>
   <div class="bz-goal"><b>YOUR GOAL</b><span>${esc(t.intent)}</span></div>
   <div id="bz-ch">${choices.map(c=>`<div class="bz-c" data-id="${c.id}"><button class="bz-cm" data-bz="choose" data-id="${c.id}"><span class="mk"></span><span class="txt"><span class="k">${esc(c.ko)}</span><span class="r ${hideRom?'hid':''}">${esc(c.romanization)}</span><span class="e">= ${esc(c.en)}</span></span></button><button class="bz-cs" data-bz="csnd" data-id="${c.id}" aria-label="Listen to this answer">♪</button></div>`).join('')}</div>
   <div id="bz-fb" aria-live="polite"></div>
   <div class="bz-nx"><button class="btn" data-bz="next" id="bz-next" disabled>${n===s.dialogue.length-1?'MINI GAME ▶':'NEXT ▶'}</button></div>`;
  z.pos=choices.findIndex(c=>c.id===t.correctId);
  z.posLog=(z.posLog||[]);z.posLog.push(z.pos);
  z.after(()=>B.say(t.ko),350);
}
function choose(id){
  const z=Z;if(!z||z.phase!=='talk'||z.answered||z.wrong.has(id))return;
  const t=z.turn,c=t.choices.find(x=>x.id===id),btn=$(`.bz-c[data-id="${id}"]`);if(!c||!btn)return;
  const fb=$('#bz-fb');btn.classList.add('seen');
  if(id===t.correctId){
    z.answered=true;z.npcFirst[z.turnN]=z.turnWrong===0;
    $$('#bz-ch .bz-c').forEach(x=>x.classList.add('locked'));
    btn.classList.add('ok');btn.querySelector('.mk').textContent='✔';
    B.noteResult(z.stage,c,true);
    fb.className='ok';fb.innerHTML=`<b>✔ ${esc(t.feedback.correct)}</b><br>${esc(c.en)}`;
    setHero('ok',1600);hop($('#bz-hero'));$('#bz-npc').classList.add('happy');$('#bz-q').classList.remove('on');
    $('#bz-react').textContent=B.pick(['좋아요!','잘했어요!','네, 맞아요!']);
    B.say(c.ko);
    const nx=$('#bz-next');nx.disabled=false;z.after(()=>nx.scrollIntoView({block:'nearest'}),50);
  }else{
    z.wrong.add(id);z.turnWrong++;
    btn.classList.add('bad');btn.querySelector('.mk').textContent='✘';btn.querySelector('.cm,button')&&0;
    btn.querySelector('.bz-cm').disabled=true;
    const good=t.choices.find(x=>x.id===t.correctId);
    B.noteResult(z.stage,good,false);if(!z.review.find(r=>r.ko===good.ko))z.review.push({ko:good.ko,rom:good.romanization,en:good.en});
    fb.className='bad';fb.innerHTML=`<b>✘ That means: "${esc(c.en)}"</b><br>${esc(c.feedback||'That does not answer the question.')}`;
    $('#bz-react').textContent=REACT_BAD.ko+'  ·  '+REACT_BAD.en;$('#bz-q').classList.add('on');
    const npc=$('#bz-npc');if(!B.reduced()){npc.classList.remove('shake');void npc.offsetWidth;npc.classList.add('shake')}
    setHero('bad',2200);
    B.say(REACT_BAD.ko);
    B.noteWrongTurn&&B.noteWrongTurn();
  }
}
function toggleHint(){
  const z=Z;if(!z)return;z.hintOn=!z.hintOn;z.hint++;
  $('#bz-body').classList.toggle('hint',z.hintOn);
  $$('.hid').forEach(e=>e.classList.toggle('show',z.hintOn));
  $('#bz-hintb').textContent=z.hintOn?'HIDE HINT':'HINT';
}

/* ---------- PHASE 3: MINI GAME ---------- */
function phaseMini(){
  phase('mini');const z=Z,s=z.stage;
  $('#s-bz').classList.add('mini');$('#s-bz').classList.remove('big','noscene');
  setTop('MISSION',s.miniGameTitle);
  const body=$('#bz-body');body.innerHTML='';body.classList.remove('hint');
  z.miniDone=false;
  const ctx={stage:s,cfg:s.miniGameConfig,body,z,
    bar:t=>{$('#bz-prog').textContent=t},
    after:(fn,ms)=>z.after(fn,ms),every:(fn,ms)=>z.every(fn,ms),on:(t,e,f,o)=>z.on(t,e,f,o),loop:f=>z.loop(f),
    say:(ko,slow)=>B.say(ko,slow),
    miss:(item)=>{z.miniMiss++;if(item&&item.ko&&s.seoul){addReview(item.ko,item.rom||item.romanization||'',item.en)}else if(item&&item.ko){B.noteResult(s,item,false);if(!z.review.find(r=>r.ko===item.ko))z.review.push({ko:item.ko,rom:item.rom||item.romanization||'',en:item.en})}},
    done:()=>{if(z.miniDone)return;z.miniDone=true;ctx.after(()=>{if(z.onMiniDone){const f=z.onMiniDone;B.stopStage();Z=null;f({miss:z.miniMiss})}else phaseWords()},ctx.fast?400:1500)}};
  const g=B.games[s.miniGameType];
  if(!g){body.innerHTML='<p class="bz-err">Mini game missing.</p>';return}
  g(ctx);
}

/* ---------- PHASE 4a: study the 8 words, then WORD RUSH ---------- */
function phaseWords(){
  phase('words');const z=Z,s=z.stage;
  $('#s-bz').classList.add('mini');setTop('WORD RUSH','4/5');
  $('#bz-body').innerHTML=`<div class="bz-wtitle">WORD RUSH<small>Learn the 8 words, then type or tap their meanings before they fall!</small></div>
   <div class="bz-wgrid">${s.vocabulary.map((w,i)=>`<button class="bz-w" data-bz="wsnd" data-i="${i}"><b>${esc(w.k)}</b><i>${esc(w.r)}</i><span>${esc(w.m)}</span><em>♪</em></button>`).join('')}</div>
   <div class="bi-btns"><button class="btn" data-bz="rushgo">START RUSH ▶</button></div>`;
}
function startRush(only){
  const z=Z;if(!z||z.rushStarting)return;z.rushStarting=true;
  z.rushPass++;z.rushPool=only||z.stage.vocabulary;
  window.RUSH_ONLY=only||null;
  curMode='realbusan';
  clearPhase();z.token++;z.phase='rush';
  startGame(z.idx);
  setTimeout(()=>{if(Z===z)z.rushStarting=false},1200);
}
/* called from index.html showResult / skip hooks */
B.rushEnd=function(g,clear){
  const z=Z;
  if(!z||z.phase!=='rush'){go('map',buildMap);return}
  const pool=z.rushPool,okK=(g.okW||[]).map(w=>w.k),ok=pool.filter(w=>okK.includes(w.k)),miss=pool.filter(w=>!okK.includes(w.k));
  const stats=B.jget('kq.busanStats',{});stats.bestCombo=Math.max(stats.bestCombo||0,g.maxCombo||0);B.jset('kq.busanStats',stats);
  if(z.rushPass===1)z.rushFirst={ok:ok.length,total:pool.length,miss:miss.map(w=>w.k)};
  z.rushLast={ok:ok.length,total:pool.length,miss};
  miss.forEach(w=>{if(!z.review.find(r=>r.ko===w.k))z.review.push({ko:w.k,rom:w.r,en:w.m})});
  go('bz',()=>{buildBz();showRushResult()});
};
B.rushSkip=function(){
  const z=Z;if(G){G.over=true;G.finishing=false;cancelAnimationFrame(G.raf)}
  if(!z){go('map',buildMap);return}
  if(!z.rushFirst)z.rushFirst={ok:0,total:z.stage.vocabulary.length,miss:z.stage.vocabulary.map(w=>w.k),skipped:true};
  go('bz',()=>{buildBz();phaseDone()});
};
function showRushResult(){
  phase('rushres');const z=Z,r=z.rushLast;
  $('#s-bz').classList.add('mini');setTop('WORD RUSH','4/5');
  const row=(w,ok)=>`<div class="rr ${ok?'ok':'bad'}"><span>${ok?'✔':'✘'}</span><b>${esc(w.k)}</b><i>${esc(w.r)}</i><em>${esc(w.m)}</em></div>`;
  const okList=z.rushPool.filter(w=>!r.miss.includes(w));
  $('#bz-body').innerHTML=`<div class="bz-wtitle">WORD RUSH RESULT<small>${r.ok}/${r.total} words${z.rushPass>1?' (retry)':''}</small></div>
   <div class="bz-rr">${r.miss.map(w=>row(w,false)).join('')}${okList.map(w=>row(w,true)).join('')}</div>
   <div class="bi-btns col">${r.miss.length?`<button class="btn" data-bz="rushretry">RETRY HARD WORDS (${r.miss.length})</button>`:''}<button class="btn ${r.miss.length?'navy':''}" data-bz="rushcont">${r.miss.length?'CONTINUE ▶':'MISSION COMPLETE ▶'}</button></div>`;
}

/* ---------- PHASE 5: MISSION COMPLETE ---------- */
function calcStars(z){
  const npc=z.npcFirst.filter(Boolean).length,rush=z.rushFirst?z.rushFirst.ok:0,tot=z.rushFirst?z.rushFirst.total:8;
  let st=1;
  if(npc>=2&&rush>=Math.min(6,tot))st=2;
  if(npc===3&&z.miniMiss===0&&rush>=tot&&!z.rushFirst.skipped)st=3;
  return st;
}
function phaseDone(){
  phase('done');const z=Z,s=z.stage;
  $('#s-bz').classList.add('mini');$('#s-bz').classList.remove('big');setTop('MISSION COMPLETE','5/5');
  const before=B.titles().map(t=>t.id),first=!B.isDone(s.id),stars=calcStars(z);
  const prog=B.jget(B.K.prog,{}),sts=B.jget(B.K.stars,{}),stamps=B.jget(B.K.stamps,{}),inv=B.jget(B.K.inv,{});
  const nextWasOpen=z.idx<ST.length-1?B.isOpen(z.idx+1):true;
  prog[s.id]=1;sts[s.id]=Math.max(sts[s.id]||0,stars);
  const newStamp=!stamps[s.stampId];if(newStamp)stamps[s.stampId]=Date.now();
  const newItems=[];
  if(first){[s.reward.item,s.reward.item2].filter(Boolean).forEach(it=>{if(!inv[it]){inv[it]=Date.now();newItems.push(it)}})}
  B.jset(B.K.prog,prog);B.jset(B.K.stars,sts);B.jset(B.K.stamps,stamps);B.jset(B.K.inv,inv);
  const newTitles=B.titles().filter(t=>!before.includes(t.id));
  const nextUnlocked=!nextWasOpen&&z.idx<ST.length-1;
  const allNow=B.allDone(),firstEnding=allNow&&!B.get(B.K.end);
  if(firstEnding)localStorage.setItem(B.K.end,'1');
  z.endNow=firstEnding;
  const reviewList=z.review;
  const itemHtml=newItems.length?newItems.map(it=>{const I=BUSAN_ITEMS[it];return `<div class="cd-item new">${B.ico(I.icon,48)}<span><b>${I.ko}</b><small>${esc(I.en)}</small></span><em>NEW</em></div>`}).join(''):`<div class="cd-item">${B.ico(BUSAN_ITEMS[s.reward.item].icon,40)}<span><b>Souvenir already collected</b><small>${esc(BUSAN_ITEMS[s.reward.item].en)}</small></span></div>`;
  const nxt=z.idx<ST.length-1?ST[z.idx+1]:null;
  const nextBtn=firstEnding?`<button class="btn" data-bz="ending">BUSAN ENDING ▶</button>`:nxt&&B.isOpen(z.idx+1)?`<button class="btn" data-bz="nextstop">NEXT STOP ▶</button>`:'';
  const extra=[];
  if(false&&s.id==='centum')extra.push(`<div class="cd-equip"><b>Marine Blue unlocked!</b><div class="bi-btns"><button class="btn small" data-bz="equip">EQUIP</button><button class="btn small navy" data-bz="keep">KEEP CURRENT OUTFIT</button></div></div>`);
  if(s.dialectBonus)extra.push(`<button class="btn small navy" data-bz="dialect">BUSAN DIALECT BONUS</button>`);
  if(s.id==='gwangalli'&&z.photo)extra.push(`<button class="btn small navy" data-bz="savephoto">SAVE PHOTO</button>`);
  $('#bz-body').innerHTML=`<div class="cd">
    <div class="cd-title">MISSION COMPLETE!</div>
    <div class="cd-stars" id="cd-stars">${[1,2,3].map(i=>`<i class="${i<=stars?'on':''}" style="animation-delay:${i*.25}s">★</i>`).join('')}</div>
    <div class="cd-stamp ${newStamp?'new':''}"><span class="cd-ring">${B.ico(s.stampIcon,56)}</span><b>${s.nameKo}</b><small>${newStamp?'NEW STAMP!':'STAMP COLLECTED'}</small></div>
    ${itemHtml}
    ${newTitles.map(t=>`<div class="cd-title2">NEW TITLE: ${esc(t.name)}<small>${esc(t.ko)}${t.note?' · '+esc(t.note):''}</small></div>`).join('')}
    ${nextUnlocked?`<div class="cd-unlock">NEXT STOP UNLOCKED: ${esc(nxt.nameEn)}</div>`:''}
    <div class="cd-h">WORDS YOU LEARNED</div><div class="cd-words">${s.vocabulary.map(w=>`<span><b>${esc(w.k)}</b> ${esc(w.m)}</span>`).join('')}</div>
    <div class="cd-h">TO REVIEW</div>
    <div class="cd-rev">${reviewList.length?reviewList.map(r=>`<div><b>${esc(r.ko)}</b> <small>${esc(r.rom)}</small> = ${esc(r.en)}</div>`).join(''):'<div>Nothing! Great job.</div>'}</div>
    ${extra.join('')}
    <div class="bi-btns col">${nextBtn}<button class="btn navy" data-bz="again">PLAY AGAIN</button><button class="btn navy" data-bz="tomap">BUSAN MAP</button></div></div>`;
  z.stars=stars;
  if(!B.reduced())z.after(()=>$('.cd-stamp')&&$('.cd-stamp').classList.add('press'),600);else $('.cd-stamp')&&$('.cd-stamp').classList.add('press');
  z.after(()=>B.say('잘했어요!'),500);
}

/* =================================================== CUTSCENE =================================================== */
let C=null;
const CUT=[
  {t:'After exploring Seoul, you take a train to Busan.',bg:'assets/bg-busan-station.webp?v=2',art:'train'},
  {t:'Beautiful beaches, delicious food, and a whole new way of speaking Korean!',bg:'assets/bg-busan-main.webp',art:'food'},
  {t:'Can you explore Busan using Korean?',bg:'assets/bg-busan.webp',art:'hero'}];
B.startCut=function(){
  if(C)clearInterval(C.iv);
  const s=B.settings();s.cutSeen=true;B.jset(B.K.set,s);
  C={i:-1,typing:null,full:'',done:false};
  cutNext();
};
function cutNext(){
  if(!C)return;
  if(C.typing){clearInterval(C.typing);C.typing=null;$('#bc-txt').textContent=C.full;return}
  C.i++;if(C.i>=CUT.length){cutEnd();return}
  const sc=CUT[C.i];
  $('#bc-bg').style.backgroundImage=`url(${sc.bg})`;
  const art=$('#bc-art');art.className='art-'+sc.art;
  art.innerHTML=sc.art==='train'?`<img class="tr" src="${B.icon('train')}" alt=""><img class="tr t2" src="${B.icon('train')}" alt="">`
   :sc.art==='food'?['hotteok','fish','parasol','bridge','crab'].map((n,k)=>`<img class="fd" style="left:${12+k*18}%;animation-delay:${-k*.5}s" src="${B.icon(n)}" alt="">`).join('')
   :`<img class="hr" src="${B.heroSrc('')}" alt=""><i class="qm">?</i>`;
  $('#bc-dots').innerHTML=CUT.map((_,k)=>`<i class="${k===C.i?'on':''}"></i>`).join('');
  $('#bc-btns').innerHTML=C.i===CUT.length-1?`<button class="btn" data-bz="cutgo">LET'S GO!</button><button class="btn navy small" data-bz="cutskip">SKIP</button>`:`<button class="btn navy small" data-bz="cutskip">SKIP</button>`;
  const txt=C.full=sc.t,el=$('#bc-txt');el.textContent='';let n=0;
  if(B.reduced()){el.textContent=txt;return}
  C.typing=setInterval(()=>{n++;el.textContent=txt.slice(0,n);if(n>=txt.length){clearInterval(C.typing);C.typing=null}},28);
}
function cutEnd(){
  if(!C)return;clearInterval(C.typing);C=null;
  B.starting=false;go('map',buildMap);
}

/* =================================================== ENDING =================================================== */
let E=null;
const LIGHTS=['#ff5d8f','#ffd23f','#5ee0ff','#8dff6a','#c07bff','#ffffff'];
function drawNight(cv,t){
  const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
  const sky=['#0b1e4a','#12296a','#1a3480','#26408f','#3a4f9a','#55609f'];
  sky.forEach((c,i)=>{g.fillStyle=c;g.fillRect(0,i*24,150,24)});
  g.fillStyle='#fff';[[12,10],[40,22],[70,8],[100,30],[128,14],[20,50],[90,56],[140,60],[58,40],[118,44]].forEach(([x,y],i)=>{if(((t*2|0)+i)%4)g.fillRect(x,y,1,1)});
  g.fillStyle='#ffe9a8';g.fillRect(126,24,6,6);g.fillStyle='#fff7d0';g.fillRect(127,25,3,3);
  g.fillStyle='#1c2f6e';g.fillRect(0,146,150,64);g.fillStyle='#16275c';for(let y=150;y<210;y+=6)g.fillRect(0,y,150,2);
  // bridge: towers, cables, deck
  g.fillStyle='#7d86a8';g.fillRect(36,92,3,54);g.fillRect(112,92,3,54);g.fillRect(0,146,150,0);
  g.fillStyle='#5a6388';g.fillRect(0,130,150,4);g.fillRect(34,146,7,4);g.fillRect(110,146,7,4);
  g.fillStyle='#aeb6d8';
  for(let x=0;x<=75;x++){const sag=Math.pow((x-37)/37,2);g.fillRect(x<37?x:x,Math.round(92+sag*34*(x<37?0.9:1)),1,1)}
  for(let x=37;x<=113;x++){const u=(x-37)/76,y=92+Math.pow((u-.5)*2,2)*30;g.fillRect(x,Math.round(y),1,1)}
  for(let x=113;x<=150;x++){const u=(x-113)/37,y=92+u*u*30;g.fillRect(x,Math.round(y),1,1)}
  for(let x=2;x<150;x+=4){const i=((x/4)|0);g.fillStyle=LIGHTS[(i+((t*3)|0))%LIGHTS.length];g.fillRect(x,129,2,2);g.fillRect(x,133,2,1)
    g.globalAlpha=.45;g.fillRect(x,150+((i*7)%9)*3,2,3);g.fillRect(x,156+((i*5)%8)*3,1,2);g.globalAlpha=1}
  g.fillStyle='#46506f';g.fillRect(0,210,150,90);g.fillStyle='#3a4360';for(let y=214;y<300;y+=8)for(let x=((y/8)|0)%2*6;x<150;x+=12)g.fillRect(x,y,5,2);
}
const ENDTXT=[['You made it!',''],['You explored Busan, met new people, and used Korean in real-life situations.',''],['부산에서 좋은 추억을 만들었어요.','Busan-eseo joeun chueogeul mandeureosseoyo.|I made wonderful memories in Busan.']];
B.startEnding=function(){
  E={i:0};
  $('#be-hero img').src=B.heroStand('up');$('#be-hero').className='';
  $('#be-body').innerHTML='';
  const cv=$('#be-cv');let t0=performance.now();
  if(E.raf)cancelAnimationFrame(E.raf);
  const loop=ts=>{if(screen!=='bend'||!E)return;drawNight(cv,(ts-t0)/1000);E.raf=requestAnimationFrame(loop)};
  drawNight(cv,0);E.raf=requestAnimationFrame(loop);
  endScene();
};
function endScene(){
  if(!E)return;const i=E.i,box=$('#be-txt'),body=$('#be-body');
  if(i<3){
    const [a,b]=ENDTXT[i],rom=b?b.split('|'):null;
    box.className='on';box.innerHTML=`<p>${esc(a)}</p>${rom?`<small>${esc(rom[0])}</small><em>${esc(rom[1])}</em>`:''}<span class="nx">TAP ▶</span>`;
    body.innerHTML='';
    $('#be-hero').className=i===2?'happy':'';
    if(i===2&&!B.reduced())hop($('#be-hero'));
    if(i===2)B.say('부산에서 좋은 추억을 만들었어요.');
  }else{
    box.className='';box.innerHTML='';
    const stats=BUSAN_STAGES.filter(s=>B.isDone(s.id));
    const words=new Set();stats.forEach(s=>s.vocabulary.forEach(w=>words.add(w.k)));
    const st=B.jget('kq.busanStats',{}),inv=Object.keys(B.jget(B.K.inv,{})).length;
    body.innerHTML=`<div class="en-card"><div class="en-t">BUSAN TRIP COMPLETE!</div><div class="en-s">${B.stampCount()}/${ST.length} STAMPS</div>
     <div class="en-stamps">${ST.map(s=>`<span class="${B.hasStamp(s.stampId)?'on':''}">${B.hasStamp(s.stampId)?B.ico(s.stampIcon,28):''}</span>`).join('')}</div>
     <div class="en-rows"><div><span>Places Visited</span><b>${stats.length}/${ST.length}</b></div><div><span>Words Practiced</span><b>${words.size}</b></div><div><span>Stars Earned</span><b>★ ${B.starTotal()}/${ST.length*3}</b></div>
     <div><span>Souvenirs Collected</span><b>${inv}/${Object.keys(BUSAN_ITEMS).length}</b></div><div><span>Best Combo</span><b>${st.bestCombo||0}</b></div><div><span>Expressions to Review</span><b>${B.reviewOpen().length}</b></div></div>
     ${B.titles().filter(t=>t.id==='explorer'||t.id==='master').map(t=>`<div class="en-title">${esc(t.name)}</div>`).join('')}</div>
     <div class="bi-btns col"><button class="btn small" data-bz="endpass">MY PASSPORT</button><button class="btn small" data-bz="endphoto">SAVE MEMORY PHOTO</button><button class="btn small" data-bz="endreview">REVIEW KOREAN</button><button class="btn small navy" data-bz="endcity">EXPLORE ANOTHER CITY</button><button class="btn small navy" data-bz="endmap">BUSAN MAP</button></div>`;
  }
}
function endNext(){if(!E)return;if(E.i<3){E.i++;endScene()}}
B.stopEnding=()=>{if(E){cancelAnimationFrame(E.raf);E=null}};

/* =================================================== PHOTO (canvas, same-origin assets only) =================================================== */
function loadImg(src){return new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=src})}
B.makePhoto=async function(o){
  o=o||{};const W=450,H=600,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
  const bg=await loadImg('assets/bg-busan-main.webp?v=1');
  g.fillStyle='#5a4a9a';g.fillRect(0,0,W,H);
  if(bg){const sh=bg.naturalWidth*(H-70)/W,sy=Math.max(0,(bg.naturalHeight-sh)*.7);g.drawImage(bg,0,sy,bg.naturalWidth,Math.min(sh,bg.naturalHeight),0,0,W,H-70)}
  // sparkle lights on the bridge + pixel stars
  const sp=(x,y,s,c)=>{g.fillStyle=c;g.fillRect(x-s,y,s*2+1,1);g.fillRect(x,y-s,1,s*2+1)};
  [[60,300,5],[150,290,4],[240,300,5],[340,296,4],[95,60,3],[300,80,3],[410,140,4],[200,120,2]].forEach(([x,y,s],i)=>sp(x,y,s,i%2?'#fff7c0':'#ffd35c'));
  const hx=(o.hx==null?.6:o.hx)*W,hy=(o.hy==null?.88:o.hy)*(H-70);
  const him=await loadImg(B.heroSrc(o.smile===false?'':'ok'));
  if(him){const hh=230,hw=him.naturalWidth*hh/him.naturalHeight;g.fillStyle='rgba(0,0,0,.25)';g.fillRect(hx-hw*.3,hy-6,hw*.6,8);g.drawImage(him,hx-hw/2,hy-hh,hw,hh)}
  // frame + caption
  g.fillStyle='#0b1e4a';g.fillRect(0,0,W,10);g.fillRect(0,0,10,H);g.fillRect(W-10,0,10,H);g.fillRect(0,H-72,W,72);
  g.fillStyle='#fff7e0';g.fillRect(10,H-70,W-20,60);
  g.fillStyle='#0b1e4a';g.textAlign='center';
  g.font='16px "Press Start 2P",monospace';g.fillText('MY TRIP TO BUSAN',W/2,H-42);
  g.font='bold 17px "Galmuri11","Malgun Gothic",sans-serif';g.fillText('부산에서의 추억',W/2,H-18);
  g.font='9px "Press Start 2P",monospace';g.textAlign='right';g.fillStyle='#fff7e0';g.fillText(new Date().toISOString().slice(0,10),W-20,32);
  return cv;
};
B.savePhoto=function(cv){
  return new Promise(res=>{try{cv.toBlob(b=>{if(!b){res(false);return}
    const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='busan-memory-photo.png';document.body.appendChild(a);a.click();
    setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);B.lastSaved={size:b.size,type:b.type};res(true)},'image/png')}catch(e){res(false)}});
};

/* =================================================== ACTIONS =================================================== */
let lastClk={a:'',t:0};
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-bz]');if(!b||b.disabled)return;
  const a=b.dataset.bz,now=Date.now();
  if(a===lastClk.a&&now-lastClk.t<260&&!/^(csnd|wsnd|listen|slow)$/.test(a))return;      // ignore rapid double taps
  lastClk={a,t:now};
  const z=Z,i=+b.dataset.i;
  switch(a){
   case 'node':stageInfo(i);break;
   case 'start':B.start(i);break;
   case 'mclose':B.closeModal();break;
   case 'passport':B.passport();break;
   case 'settings':B.settingsModal();break;
   case 'toggle':{const k=b.dataset.k,v=!B.settings()[k];B.setSetting(k,v);B.settingsModal();break}
   case 'introbtn':B.closeModal();B.replayCut();break;
   case 'ending':B.closeModal();B.playEnding();break;
   case 'exit':B.leave();break;
   case 'intro-go':if(z&&z.phase==='intro')phaseTalk(0);break;
   case 'listen':if(z&&z.turn)B.say(z.turn.ko);break;
   case 'slow':if(z&&z.turn)B.say(z.turn.ko,true);break;
   case 'hint':toggleHint();break;
   case 'choose':choose(b.dataset.id);break;
   case 'csnd':{const c=z&&z.turn&&z.turn.choices.find(x=>x.id===b.dataset.id);if(c)B.say(c.ko)}break;
   case 'next':if(z&&z.phase==='talk'&&z.answered){const nx=z.turnN+1;nx<z.stage.dialogue.length?phaseTalk(nx):phaseMini()}break;
   case 'wsnd':if(z)B.say(z.stage.vocabulary[i].k);break;
   case 'rushgo':if(z&&z.phase==='words')startRush(null);break;
   case 'rushretry':if(z&&z.phase==='rushres'){z.rushStarting=false;startRush(z.rushLast.miss)}break;
   case 'rushcont':if(z&&z.phase==='rushres')phaseDone();break;
   case 'nextstop':if(z&&z.phase==='done')B.start(z.idx+1);break;
   case 'again':if(z&&z.phase==='done')B.start(z.idx);break;
   case 'tomap':B.leave();break;
   case 'equip':if(window.kqSetLook){kqSetLook({o:B.marineIndex()}).then(()=>B.toast('Marine Blue equipped!'))}b.parentNode.parentNode.innerHTML='<b>Marine Blue equipped!</b>';break;
   case 'keep':b.parentNode.parentNode.innerHTML='<b>Outfit kept. You can pick Marine Blue in the avatar maker anytime.</b>';break;
   case 'dialect':dialectModal();break;
   case 'savephoto':if(z&&z.photo)B.savePhoto(z.photo).then(ok=>B.toast(ok?'Photo saved!':'Could not save the photo.'));break;
   case 'cutnext':cutNext();break;
   case 'cutgo':case 'cutskip':cutEnd();break;
   case 'endpass':B.passport();break;
   case 'endphoto':B.makePhoto({hx:.58,hy:.9}).then(cv=>B.savePhoto(cv)).then(ok=>B.toast(ok?'Photo saved!':'Could not save the photo.'));break;
   case 'endreview':showReview();break;
   case 'endcity':B.stopEnding();go('worldmap');break;
   case 'endmap':B.stopEnding();go('map',buildMap);break;
  }
});
B.marineIndex=()=>window.kqOutfitIndex?kqOutfitIndex('marine'):8;
document.addEventListener('click',e=>{
  if(e.target.closest('#bmodal .bm-box'))return;
  if(e.target.id==='bmodal')B.closeModal();
  if(screen==='bcut'&&e.target.closest('#bc-box'))cutNext();
  if(screen==='bend'&&e.target.closest('#be-txt'))endNext();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(B.modalOpen()){B.closeModal();e.stopPropagation();return}
    if(screen==='bz'){B.leave();e.stopPropagation()}
    else if(screen==='bcut')cutEnd();
    else if(screen==='bend'){B.stopEnding();go('map',buildMap)}
  }else if((e.key==='Enter'||e.key===' ')&&screen==='bcut'){e.preventDefault();cutNext()}
},true);

function dialectModal(){
  const d=Z&&Z.stage.dialectBonus;if(!d)return;
  B.modal(`<h3>BUSAN DIALECT BONUS</h3><p class="bi-desc">Busan people speak with a lively accent. Standard Korean is what you should use with strangers. Standard TTS does not copy a Busan accent.</p>
   ${d.map(x=>`<div class="dl"><div class="dl-a"><b>${x.dialect}</b><i>${x.dRom}</i></div><div class="dl-ar">→</div><div class="dl-a"><b>${x.std}</b><i>${x.sRom}</i></div><div class="dl-e">${esc(x.en)} <em>${esc(x.reg)}</em>${x.warn?`<small>${esc(x.warn)}</small>`:''}</div><button class="bz-cs" data-bz="dsnd" data-s="${esc(x.std)}">♪</button></div>`).join('')}
   <div class="bi-btns"><button class="btn navy" data-bz="mclose">CLOSE</button></div>`,'dial');
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-bz=dsnd]');if(b)B.say(b.dataset.s)});

/* =================================================== BAG: souvenirs + titles (used by home.js) =================================================== */
B.bagSel=null;
B.bagHTML=function(){
  const inv=B.jget(B.K.inv,{}),keys=Object.keys(BUSAN_ITEMS),sel=B.bagSel&&inv[B.bagSel]?B.bagSel:null;
  let h=`<div class="bv-sum">SOUVENIRS ${Object.keys(inv).length}/${keys.length} · STAMPS ${B.stampCount()}/${BUSAN_STAGES.length} · ★ ${B.starTotal()}/${ST.length*3}</div>
   <div class="bv-grid">${keys.map(k=>{const I=BUSAN_ITEMS[k],has=!!inv[k];return `<button class="bv ${has?'on':''} ${sel===k?'sel':''}" data-bsv="${k}" aria-label="${has?esc(I.en):'Not collected yet'}">${has?B.ico(I.icon,34):B.ico('lock',24,'gray')}</button>`}).join('')}</div>`;
  if(sel){const I=BUSAN_ITEMS[sel];
    h+=`<div class="bv-det">${B.ico(I.icon,56)}<div><b>${I.ko}</b><em>${esc(I.en)}</em><small>From: ${esc(I.place)}</small><p>${esc(I.desc)}</p><div class="bv-ex"><b>${esc(I.expr[0])}</b><i>${esc(I.expr[1])}</i><span>${esc(I.expr[2])}</span></div></div></div>`}
  else h+='<div class="bag-empty">Tap a souvenir to see its story.</div>';
  const t=B.titles();
  h+=`<div class="bv-tt">${t.length?t.map(x=>`<span>★ ${esc(x.name)}</span>`).join(''):'<span class="no">No Busan title yet</span>'}</div>`;
  return h;
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-bsv]');if(!b||b.classList.contains('on')===false)return;
  B.bagSel=b.dataset.bsv;const bb=document.querySelector('#bag-info .bi-b');if(bb)bb.innerHTML=B.bagHTML()});

/* =================================================== ENTRY POINTS used by index.html / home.js =================================================== */
B.playEnding=function(){go('bend',B.startEnding)};
B.replayCut=function(){curMode='realbusan';window.mapFromWorld=false;go('bcut',B.startCut)};
B.openStage=function(i){curMode='realbusan';B.start(i)};
B.state=()=>Z;                                     // for tests
B.ctxEnv={setHero,hop};
/* hero is repainted when avatar colors change: refresh scene art on re-entry */
window.BUSAN_READY=true;
})();
