/* BUSAN mini games: 10 types on 4 shared engines.
   cart engine   : streetFood, seafoodMarket
   walk engine   : alleyWalk, photoMission
   select engine : subway, ticketMachine, skyCapsule (condition choice + ticket check), signQuiz
   item engine   : dressUp, beachRental
   Every game gets ctx from busan-flow.js (ctx.after / ctx.on / ctx.miss / ctx.done clean up when the phase ends). */
(function(){
'use strict';
const B=window.BUSAN,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=B.esc;
const G=B.games={};
const runs={};                                   // how many times each mini game was started (retries change the order)
const nextRun=id=>(runs[id]=(runs[id]||0)+1)-1;
const hear=(ko,slow)=>B.say(ko,slow);
const insBox=(en,ko,rom,id)=>`<div class="mg-ins"><b>YOUR MISSION</b><div class="mg-en">${esc(en)}</div>${ko?`<div class="mg-ko">${esc(ko)}</div><div class="mg-rom hid" ${id?`id="${id}"`:''}>${esc(rom||'')}</div>`:''}</div>`;
const bar=(extra)=>`<div class="mg-bar"><button class="btn navy small" data-g="listen">♪ LISTEN</button><button class="btn navy small" data-g="hint">HINT</button>${extra||''}</div>`;
function fb(msg,ok){const f=$('#mg-fb');if(!f)return;f.className=ok?'ok':'bad';f.innerHTML=(ok?'✔ ':'✘ ')+esc(msg)}
function fbClear(){const f=$('#mg-fb');if(f){f.className='';f.innerHTML=''}}
function setHeroFx(kind){const im=$('#mg-hero');if(im)im.src=B.heroSrc(kind)}
/* one delegated click handler per game; removed with the phase */
function wireClicks(ctx,root,fn){ctx.on(root,'click',e=>{const b=e.target.closest('[data-g]');if(b&&!b.disabled)fn(b.dataset.g,b,e)})}
function hintToggle(ctx){const on=ctx.body.classList.toggle('hint');$$('#bz-body .hid').forEach(e=>e.classList.toggle('show',on));const hb=$('[data-g=hint]');if(hb)hb.textContent=on?'HIDE HINT':'HINT';return on}

/* ---------- movement helper shared by both walking games ---------- */
function mover(ctx,area,onMove,opts){
  const KEY={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right',W:'up',S:'down',A:'left',D:'right'};
  let last=0,rep=0,heldDir=null;
  const go=d=>{const n=performance.now();if(n-last<110)return;last=n;onMove(d)};
  const stop=()=>{clearInterval(rep);rep=0;heldDir=null};
  const hold=getDir=>{stop();const d=getDir();if(d)go(d);rep=setInterval(()=>{const d2=getDir();if(d2)go(d2)},150);ctx.z.ints.push(rep)};
  ctx.on(window,'keydown',e=>{const d=KEY[e.key];if(!d||ctx.z.phase!=='mini'||B.modalOpen())return;e.preventDefault();go(d)});
  $$('.dp button').forEach(b=>{
    const d=b.dataset.d;
    ctx.on(b,'pointerdown',e=>{e.preventDefault();hold(()=>d)});
    ['pointerup','pointerleave','pointercancel'].forEach(ev=>ctx.on(b,ev,stop));
  });
  if(opts&&opts.tap){ctx.on(area,'pointerdown',e=>{if(e.target.closest('button'))return;hold(()=>opts.tap(e))});['pointerup','pointercancel'].forEach(ev=>ctx.on(area,ev,stop))}
  ctx.on(window,'blur',stop);
  return {stop};
}
const DPAD='<div class="dp" aria-label="Move"><button data-d="up" aria-label="Up">▲</button><button data-d="left" aria-label="Left">◀</button><button data-d="down" aria-label="Down">▼</button><button data-d="right" aria-label="Right">▶</button></div>';

/* =============================== CART ENGINE: streetFood + seafoodMarket =============================== */
function cartGame(ctx,market){
  const listen=!!B.settings().listenOrder&&B.hasVoice();
  const cfg=ctx.cfg,items=listen?B.shuffle(cfg.items):cfg.items,byId=Object.fromEntries(items.map(i=>[i.id,i]));
  const n=nextRun(ctx.stage.id),order=n===0?cfg.orders[0]:B.pick(cfg.orders.filter((_,i)=>i!==(runs[ctx.stage.id+'o']||0)));
  runs[ctx.stage.id+'o']=cfg.orders.indexOf(order);
  const need=order,cart={};
  const known=new Set(),rev=id=>!listen||known.has(id);
  const line=(id,q)=>{const it=byId[id];return {ko:`${it.ko} ${B.ko(q)} ${cfg.counter.ko}`,rom:`${it.rom} ${B.koRom(q)} ${cfg.counter.rom}`,en:`${q} × ${it.en}`}};
  const lines=Object.keys(need).map(id=>line(id,need[id]));
  const sayKo=lines.map(l=>l.ko).join(', ')+' 주세요.';
  const total=()=>Object.keys(cart).reduce((a,id)=>a+(cart[id]||0)*(byId[id].price||0),0);
  const sum=Object.keys(need).reduce((a,id)=>a+need[id]*(byId[id].price||0),0);
  ctx.body.innerHTML=`${listen?insBox(market?'Listen to the order. Put exactly that in the cart. Stay within your budget.':'Listen to the order. Put exactly that in the cart.','','')+`<div class="cs-sheet ls"><b>주문 듣기 · LISTEN TO THE ORDER</b><div class="cs-lbtns"><button class="btn navy" data-g="listen">♪ LISTEN</button><button class="btn navy" data-g="slow">♪ SLOW</button></div><div class="hid cs-hintlines">${lines.map(l=>`<div>${esc(l.ko)} <small>${esc(l.rom)}</small> <em>${esc(l.en)}</em></div>`).join('')}</div></div>`:insBox(market?'Buy the seafood on the order sheet. Stay within your budget.':'Buy exactly what the order sheet says.',sayKo,'')+`<div class="cs-sheet"><b>주문서 · ORDER</b>${lines.map(l=>`<div class="cs-l"><span class="k">${esc(l.ko)}</span><i class="hid">${esc(l.rom)}</i><em class="hid">${esc(l.en)}</em></div>`).join('')}</div>`}
   ${market?`<div class="cs-bud"><span>BUDGET <b>${cfg.budget.toLocaleString()}</b></span><span>TOTAL <b id="cs-tot">0</b></span><span>REMAINING <b id="cs-rem">${cfg.budget.toLocaleString()}</b></span></div>`:''}
   <div class="cs-shelf">${items.map(it=>listen?`<div class="cs-it lc" id="card-${it.id}"><button class="cs-play" data-g="play" data-id="${it.id}" aria-label="Listen to this item">♪</button><span class="cs-ph">?</span><span class="cs-ic">${B.ico(it.id,44)}</span><b>${it.ko}</b><i>${it.rom}</i>${market?`<em>${it.price.toLocaleString()}원</em>`:''}<button class="cs-add" data-g="add" data-id="${it.id}" aria-label="Add to cart">+ ADD</button><span class="cs-q" id="q-${it.id}"></span></div>`:`<button class="cs-it" data-g="add" data-id="${it.id}" aria-label="Add ${esc(it.en)}">${listen?`<span class="cs-ph">?</span><span class="cs-ic hid">${B.ico(it.id,44)}</span>`:B.ico(it.id,44)}<b>${it.ko}</b><i${listen?' class="hid"':''}>${it.rom}</i>${listen?`<small class="hid cs-en">${esc(it.en)}</small>`:''}${market?`<em>${it.price.toLocaleString()}원</em>`:''}<span class="cs-q" id="q-${it.id}"></span></button>`).join('')}</div>
   <div class="cs-cart"><b>장바구니 · CART</b><div id="cs-rows"><span class="cs-empty">Tap items to add them.</span></div></div>
   <div id="mg-fb" aria-live="polite"></div>
   ${bar('<button class="btn small" data-g="check" id="cs-check">CHECK ORDER</button>')}
   <p class="mg-note">${market?esc(cfg.note):'Tap an item to add it. Use − (or tap it in the cart) to remove.'}</p>`;
  function paint(){
    if(listen)Object.keys(need).forEach(id=>{if((cart[id]||0)===need[id])known.add(id)});
    if(listen)items.forEach(it=>{const cd=$('#card-'+it.id);if(cd)cd.classList.toggle('rev',known.has(it.id))});
    items.forEach(it=>{const q=cart[it.id]||0,e=$('#q-'+it.id);if(e){e.textContent=q?'×'+q:'';e.parentNode.classList.toggle('has',!!q)}});
    const ids=Object.keys(cart).filter(k=>cart[k]>0);
    $('#cs-rows').innerHTML=ids.length?ids.map(id=>{const it=byId[id];return `<div class="cs-r"><button class="cs-name" data-g="rem" data-id="${id}">${rev(id)?B.ico(id,28)+' '+it.ko:'? ? ?'}</button><span class="cs-qty">${cart[id]}</span><button class="cs-m" data-g="rem" data-id="${id}" aria-label="Remove one ${esc(it.en)}">−</button><button class="cs-m" data-g="add" data-id="${id}" aria-label="Add one ${esc(it.en)}">+</button></div>`}).join(''):'<span class="cs-empty">Tap items to add them.</span>';
    if(market){const t=total();$('#cs-tot').textContent=t.toLocaleString();const r=cfg.budget-t,re=$('#cs-rem');re.textContent=r.toLocaleString();re.parentNode.classList.toggle('over',r<0);$('#cs-tot').parentNode.classList.toggle('over',r<0)}
  }
  wireClicks(ctx,ctx.body,(g,b)=>{
    if(ctx.z.miniDone)return;
    if(g==='listen')hear(sayKo);
    else if(g==='slow')hear(sayKo,true);
    else if(g==='play')hear(byId[b.dataset.id].ko);
    else if(g==='hint')hintToggle(ctx);
    else if(g==='add'){cart[b.dataset.id]=Math.min(9,(cart[b.dataset.id]||0)+1);fbClear();paint();hear(byId[b.dataset.id].ko)}
    else if(g==='rem'){const id=b.dataset.id;cart[id]=Math.max(0,(cart[id]||0)-1);fbClear();paint()}
    else if(g==='check')check();
  });
  function check(){
    const probs=[];
    items.forEach(it=>{const h=cart[it.id]||0,w=need[it.id]||0;
      if(w&&h<w)probs.push(h?`You need ${w} × ${it.en} (${line(it.id,w).ko}) but have ${h}.`:`${it.en} (${it.ko}) is missing.`);
      else if(h>w)probs.push(w?`You have ${h} × ${it.en} but the order was ${w}.`:`${it.en} (${it.ko}) is not in the order you heard.`)});
    if(market&&total()>cfg.budget)probs.unshift(`Over budget! ${total().toLocaleString()} > ${cfg.budget.toLocaleString()} won.`);
    if(probs.length){ctx.miss(lines[0]&&{ko:lines[0].ko+' 주세요.',rom:lines[0].rom+' juseyo.',en:lines[0].en});fb(probs[0],false);setHeroFx('bad');ctx.after(()=>setHeroFx(''),1500);return}
    if(!market){fb('Perfect order! 맛있겠다!',true);hear('맛있겠다');ctx.done();return}
    priceStep();
  }
  function priceStep(){
    const t=sum,opts=B.shuffle([t,t+2000,Math.max(1000,t-3000)].filter((v,i,a)=>a.indexOf(v)===i));
    while(opts.length<3)opts.push(t+1000*(opts.length+3));
    const ko=B.sino(t)+' 원',rom=B.sinoRom(t)+' won';
    ctx.body.innerHTML=`${insBox('Order complete! Now listen to the total and pick the right amount.','','')}
     <div class="cs-sheet pr"><button class="btn navy" data-g="amt-listen">♪ LISTEN TO THE TOTAL</button>${B.hasVoice()?'':`<div class="cs-novoice">No Korean voice on this device: ${esc(ko)} (${esc(rom)})</div>`}<div class="hid cs-ansko">${esc(ko)} <small>${esc(rom)}</small></div></div>
     <div class="cs-amts">${opts.map(v=>`<button class="btn" data-g="amt" data-v="${v}">${v.toLocaleString()}원</button>`).join('')}</div>
     <div id="mg-fb" aria-live="polite"></div>${bar('')}`;
    hear(ko);
    wireClicks(ctx,ctx.body,(g,b)=>{
      if(ctx.z.miniDone)return;
      if(g==='amt-listen'||g==='listen')hear(ko);
      else if(g==='hint')hintToggle(ctx);
      else if(g==='amt'){
        if(+b.dataset.v===t){fb(`Correct! ${t.toLocaleString()} won (${ko}).`,true);setHeroFx('ok');$$('.cs-amts .btn').forEach(x=>x.disabled=true);ctx.done()}
        else{ctx.miss({ko:ko,rom:rom,en:t.toLocaleString()+' won'});fb(`That was ${(+b.dataset.v).toLocaleString()}. Listen again: ${ko} = ${t.toLocaleString()} won.`,false);b.disabled=true}
      }
    });
  }
  if(listen)ctx.body.classList.add('listen');
  ctx.body.insertAdjacentHTML('afterbegin',`<div class="mg-hero"><img id="mg-hero" src="${B.heroSrc('')}" alt=""></div>`);
  paint();ctx.bar('ORDER');setTimeout(()=>hear(sayKo),400);
}
G.streetFood=ctx=>cartGame(ctx,false);
G.seafoodMarket=ctx=>cartGame(ctx,true);

/* =============================== WALK ENGINE: alleyWalk =============================== */
G.alleyWalk=function(ctx){
  const cfg=ctx.cfg,map=cfg.map,R=map.length,Cc=map[0].length,CS=36,steps=cfg.steps;
  const walk=ch=>'.STV'.includes(ch);
  const at=(c,r)=>(map[r]||'')[c];
  const key=(c,r)=>c+','+r;
  /* allowed tiles per leg = the straight segment between two checkpoints (and nothing else) */
  const legs=steps.map((s,i)=>{const a=i?steps[i-1].at:cfg.start,b=s.at,set=new Set();
    const dx=Math.sign(b[0]-a[0]),dy=Math.sign(b[1]-a[1]);let x=a[0],y=a[1];set.add(key(x,y));
    while(x!==b[0]||y!==b[1]){x+=dx;y+=dy;set.add(key(x,y))}return set});
  let st={i:0,pos:cfg.start.slice(),cp:cfg.start.slice(),lock:false,n:0,dir:'up'};
  ctx.body.innerHTML=`<div class="aw-ins"><div class="aw-no" id="aw-no">1/${steps.length}</div><div class="aw-k" id="aw-k"></div><div class="aw-r hid" id="aw-r"></div><div class="aw-e hid" id="aw-e"></div></div>
   <div class="aw-map" id="aw-map" style="width:${Cc*CS}px;height:${R*CS}px"><canvas id="aw-cv" width="${Cc*12}" height="${R*12}"></canvas><div id="aw-lbl"></div><img id="aw-hero" alt="You"><div id="aw-oops">Oops! Try listening again.</div><div id="aw-flash"></div></div>
   <div class="aw-ctl">${bar('<button class="btn navy small" data-g="restart">RESTART STEP</button>')}${DPAD}</div><div id="mg-fb"></div>`;
  /* draw tiles */
  const cv=$('#aw-cv'),g=cv.getContext('2d'),HC=['#f08cb0','#7fd0c0','#f2c230','#8fb8f0','#f0a070','#b9a3dc'];
  const near=(c,r)=>[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]].some(([a,b])=>walk(at(c+a,r+b)||'#'));
  const lbl=[];
  for(let r=0;r<R;r++)for(let c=0;c<Cc;c++){
    const ch=at(c,r),x=c*12,y=r*12;
    if(walk(ch)){g.fillStyle=ch==='T'?'#c9b48a':ch==='V'?'#c88a52':'#e3d2a8';g.fillRect(x,y,12,12);g.fillStyle=ch==='V'?'#a86a3a':'#d3bf92';g.fillRect(x+1,y+1,4,3);g.fillRect(x+7,y+7,4,3);
      if(ch==='T'){g.fillStyle='#a8946a';for(let k=0;k<12;k+=3)g.fillRect(x,y+k,12,1)}
      if(ch==='V'){g.fillStyle='#fff';g.fillRect(x,y,12,2);g.fillRect(x,y,2,12);g.fillRect(x+10,y,2,12);g.fillStyle='#e0503c';g.fillRect(x+5,y+3,1,6);g.fillRect(x+6,y+3,4,3)}}
    else if(ch==='H'||ch==='F'||ch==='K'||(ch==='#'&&near(c,r))){
      const col=ch==='H'?'#3f7fd0':ch==='F'?'#e8a060':ch==='K'?'#9a63c9':HC[(c*3+r*5)%HC.length];
      g.fillStyle='#3a2a1a';g.fillRect(x,y,12,12);g.fillStyle=col;g.fillRect(x+1,y+3,10,8);g.fillStyle='#fff';g.fillRect(x+2,y+5,2,2);g.fillRect(x+7,y+5,2,2);g.fillStyle='#e0503c';g.fillRect(x,y+1,12,3);
      if(ch!=='#'){g.fillStyle='#fff7e0';g.fillRect(x+4,y+7,4,5);g.fillStyle='#8a5a30';g.fillRect(x+5,y+8,2,4)}}
    else{g.fillStyle=((c+r)%2)?'#4c9a3a':'#3f8a35';g.fillRect(x,y,12,12);if((c*7+r*3)%5===0){g.fillStyle='#2f6b3a';g.fillRect(x+3,y+3,6,6);g.fillStyle='#4fae4a';g.fillRect(x+4,y+3,3,2)}}
    if(ch==='H')lbl.push([c,r,'파란 집','BLUE HOUSE']);if(ch==='F')lbl.push([c,r,'카페','CAFE']);if(ch==='K')lbl.push([c,r,'기념품','SHOP']);if(ch==='V')lbl.push([c,r,'전망대','VIEW']);
    if(ch==='T'&&at(c,r-1)==='T'||ch==='T'&&at(c,r+1)!=='T')0;
  }
  lbl.push([6,4,'계단','STAIRS'],[3,12,'출발','START']);
  $('#aw-lbl').innerHTML=lbl.map(([c,r,k,e])=>`<span style="left:${c*CS}px;top:${r*CS+CS-13}px;width:${CS}px"><b>${k}</b></span>`).join('');
  const hero=$('#aw-hero');
  function place(anim){
    hero.style.transition=anim&&!B.reduced()?'left .12s linear,top .12s linear':'none';
    hero.style.left=(st.pos[0]*CS+CS/2-17)+'px';hero.style.top=(st.pos[1]*CS+CS-52)+'px';
    hero.src=anim?B.heroWalk(st.dir,st.n):B.heroStand(st.dir);
  }
  function show(){
    const s=steps[st.i];$('#aw-no').textContent=`${st.i+1}/${steps.length}`;$('#aw-k').textContent=s.ko;$('#aw-r').textContent=s.rom;$('#aw-e').textContent=s.en;ctx.bar(`STEP ${st.i+1}/${steps.length}`);
  }
  function oops(){
    st.lock=true;const o=$('#aw-oops');o.classList.add('on');ctx.miss({ko:steps[st.i].ko,rom:steps[st.i].rom,en:steps[st.i].en});
    setHeroFx('bad');hear(steps[st.i].ko);fb(`${cfg.failMsg} The instruction was: ${steps[st.i].en}`,false);
    ctx.after(()=>{o.classList.remove('on');st.pos=st.cp.slice();st.dir='up';place(false);st.lock=false},1300);
  }
  function move(d){
    if(st.lock||ctx.z.miniDone)return;
    const v={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[d],nc=st.pos[0]+v[0],nr=st.pos[1]+v[1];
    st.dir=d;
    if(nc<0||nr<0||nc>=Cc||nr>=R||!walk(at(nc,nr))){place(false);hero.classList.remove('bump');void hero.offsetWidth;hero.classList.add('bump');return}
    st.n++;st.pos=[nc,nr];place(true);fbClear();
    if(!legs[st.i].has(key(nc,nr))){oops();return}
    const s=steps[st.i];
    if(nc===s.at[0]&&nr===s.at[1]){
      if(st.i===steps.length-1){arrive();return}
      st.cp=s.at.slice();st.i++;st.lock=true;fb(`${s.label}! Next instruction.`,true);setHeroFx('ok');
      ctx.after(()=>{st.lock=false;setHeroFx('');show();hear(steps[st.i].ko)},900);
    }
  }
  function arrive(){
    st.lock=true;fb('You reached the viewpoint! 사진 찍어요!',true);
    ctx.after(()=>{const f=$('#aw-flash');f.classList.add('on');setHeroFx('ok');hero.src=B.heroSrc('ok');hero.style.height='62px';hero.style.top=(st.pos[1]*CS+CS-62)+'px';
      hear('찰칵');ctx.after(()=>f.classList.remove('on'),500);ctx.done()},700);
  }
  mover(ctx,$('#aw-map'),move,{tap:e=>{const r=$('#aw-map').getBoundingClientRect(),k=(Cc*CS)/r.width,tx=(e.clientX-r.left)*k,ty=(e.clientY-r.top)*k,hx=st.pos[0]*CS+CS/2,hy=st.pos[1]*CS+CS/2,dx=tx-hx,dy=ty-hy;
    if(Math.abs(dx)<CS*.4&&Math.abs(dy)<CS*.4)return null;return Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down')}});
  wireClicks(ctx,ctx.body,(gg)=>{
    if(gg==='listen')hear(steps[st.i].ko);else if(gg==='hint')hintToggle(ctx);
    else if(gg==='restart'&&!st.lock){st.pos=st.cp.slice();st.dir='up';place(false);fbClear()}
  });
  ctx.body.insertAdjacentHTML('afterbegin','<img id="mg-hero" class="hidimg" alt="">');
  place(false);show();ctx.after(()=>hear(steps[0].ko),500);
};

/* =============================== WALK ENGINE: photoMission =============================== */
G.photoMission=function(ctx){
  const cfg=ctx.cfg,C=cfg.cols,Rr=cfg.rows,CS=36;
  const route=cfg.routes[nextRun(ctx.stage.id)%cfg.routes.length];
  let pos=route.start.slice(),dir='up',nStep=0,seq=[];
  let cur=pos.slice();route.moves.forEach(m=>{const tg=[cur[0]+m.dx,cur[1]+m.dy];seq.push({ko:m.ko,rom:m.rom,en:m.en,from:cur.slice(),to:tg});cur=tg});
  seq.push({ko:cfg.stopLine.ko,rom:cfg.stopLine.rom,en:cfg.stopLine.en,from:cur.slice(),to:cur.slice(),stop:true});
  seq.push({ko:cfg.smileLine.ko,rom:cfg.smileLine.rom,en:cfg.smileLine.en,smile:true});
  const final=cur.slice();let si=0,stillT=0,smiled=false,locked=false,still=0;
  ctx.body.innerHTML=`<div class="aw-ins"><div class="aw-no" id="pm-no"></div><div class="aw-k" id="pm-k"></div><div class="aw-r hid" id="pm-r"></div><div class="aw-e hid" id="pm-e"></div></div>
   <div class="pm-scene" id="pm-scene" style="width:${C*CS}px;height:${Rr*CS+70}px"><div class="pm-sky"></div><div class="pm-lights"></div>
    <div class="pm-grid" style="width:${C*CS}px;height:${Rr*CS}px"><img id="pm-hero" alt="You"><i id="pm-star"></i></div>
    <div class="pm-frame"></div><div class="pm-npc"><img src="assets/npc-${BUSAN_ASSETS.npcs.walker}.png?v=4" alt="Photographer"></div><div id="pm-cd"></div><div id="aw-flash"></div></div>
   <div class="aw-ctl">${bar('<button class="btn small" data-g="smile" id="pm-smile" disabled>SMILE</button><button class="btn small" data-g="shot" id="pm-shot" disabled>TAKE PHOTO</button>')}${DPAD}</div><div id="mg-fb"></div>`;
  const hero=$('#pm-hero');
  function place(anim){hero.style.transition=anim&&!B.reduced()?'left .14s linear,top .14s linear':'none';hero.style.left=(pos[0]*CS+CS/2-20)+'px';hero.style.top=(pos[1]*CS+CS-60)+'px';hero.src=smiled?B.heroSrc('ok'):(anim?B.heroWalk(dir,nStep):B.heroStand(dir))}
  function show(){const s=seq[si];$('#pm-no').textContent=s.smile?'SMILE!':`${Math.min(si+1,seq.length-1)}/${seq.length-1}`;$('#pm-k').textContent=s.ko;$('#pm-r').textContent=s.rom;$('#pm-e').textContent=s.en;ctx.bar(s.smile?'SMILE!':`STEP ${si+1}/${seq.length-1}`);
    $('#pm-smile').disabled=!s.smile;ctx.body.classList.toggle('canshot',smiled)}
  const dist=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]);
  function adv(){si++;still=0;show();hear(seq[si].ko)}
  function move(d){
    if(locked||ctx.z.miniDone)return;const v={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[d],nc=pos[0]+v[0],nr=pos[1]+v[1];dir=d;
    if(nc<0||nr<0||nc>=C||nr>=Rr){place(false);return}
    const s=seq[si],before=s.to?dist(pos,s.to):0;
    nStep++;pos=[nc,nr];place(true);still=0;fbClear();
    if(s.to&&!s.smile&&!s.stop&&dist(pos,s.to)>=before){ctx.miss({ko:s.ko,rom:s.rom,en:s.en});fb('Not that way! Listen again: '+s.en,false);setHeroFx('');}
    if(s.to&&!s.stop&&!s.smile&&pos[0]===s.to[0]&&pos[1]===s.to[1]){fb('Good!',true);adv()}
    else if(s.stop&&(pos[0]!==final[0]||pos[1]!==final[1])){/* moved off the spot: wait for them to come back */}
  }
  /* "stop" step: stand still on the spot for a moment */
  ctx.every(()=>{const s=seq[si];if(!s||!s.stop||locked)return;if(pos[0]===final[0]&&pos[1]===final[1]){still+=200;if(still>=1200){fb('Perfect spot!',true);adv()}}else still=0},200);
  mover(ctx,$('#pm-scene'),move,{});
  wireClicks(ctx,ctx.body,(g,b)=>{
    if(g==='listen')hear(seq[si].ko);else if(g==='hint')hintToggle(ctx);
    else if(g==='smile'&&seq[si].smile&&!smiled){smiled=true;place(false);$('#pm-smile').disabled=true;$('#pm-shot').disabled=false;fb('Smile! Now press TAKE PHOTO.',true)}
    else if(g==='shot'&&smiled&&!locked)shoot();
  });
  async function shoot(){
    locked=true;$('#pm-shot').disabled=true;const cd=$('#pm-cd');
    for(const n of ['3','2','1']){cd.textContent=n;cd.classList.remove('pop');void cd.offsetWidth;cd.classList.add('pop');await new Promise(r=>ctx.after(r,B.reduced()?250:650))}
    cd.textContent='찰칵!';hear('찰칵');const f=$('#aw-flash');f.classList.add('on');
    const st=$('#pm-star');st.classList.add('on');
    const hx=(pos[0]*CS+CS/2)/(C*CS),cv=await B.makePhoto({hx:Math.min(.85,Math.max(.25,hx*.8+.15)),hy:.9});
    ctx.after(()=>{f.classList.remove('on');cd.textContent='';st.classList.remove('on');showPhoto(cv)},500);
  }
  function showPhoto(cv){
    const url=cv.toDataURL('image/png');
    const bx=B.modal(`<h3>MY TRIP TO BUSAN</h3><img class="ph-img" src="${url}" alt="Your Busan memory photo"><div class="bi-btns col"><button class="btn small" data-bp="save">SAVE PHOTO</button><button class="btn small navy" data-bp="retake">RETAKE</button><button class="btn" data-bp="go">CONTINUE ▶</button></div>`,'photo');
    ctx.z.photo=cv;
    const h=e=>{const b=e.target.closest('[data-bp]');if(!b)return;
      if(b.dataset.bp==='save')B.savePhoto(cv).then(ok=>B.toast(ok?'Photo saved!':'Could not save the photo.'));
      else if(b.dataset.bp==='retake'){B.closeModal();bx.removeEventListener('click',h);G.photoMission(ctx)}
      else{B.closeModal();bx.removeEventListener('click',h);ctx.done()}};
    bx.addEventListener('click',h);
  }
  ctx.body.insertAdjacentHTML('afterbegin','<img id="mg-hero" class="hidimg" alt="">');
  place(false);show();ctx.after(()=>hear(seq[0].ko),500);
};

/* =============================== SELECT ENGINE: subway =============================== */
G.subway=function(ctx){
  const cfg=ctx.cfg;let step=1,busy=false;
  const rec=cfg.recap;
  function render(){
    let main='';
    if(step===1)main=`<div class="sw-h">STEP 1 · Which line?<small>어느 호선이에요?</small></div><div class="sw-opts">${cfg.lines.map(l=>`<button class="sw-line" data-g="pick" data-id="${l.id}" style="--lc:${l.color}"><i>${l.id}</i><b>${l.ko}</b><small>${l.rom}</small></button>`).join('')}</div>`;
    if(step===2)main=`<div class="sw-h">STEP 2 · Which direction?<small>어느 방면이에요?</small></div><div class="sw-opts col">${B.shuffle(cfg.dirs).map(d=>`<button class="sw-dir" data-g="pick" data-id="${d.id}"><b>${d.ko}</b><small>${d.rom}</small><em class="hid">${d.en}</em></button>`).join('')}</div>`;
    if(step===3)main=`<div class="sw-h">STEP 3 · Tap Nampo Station on the line map<small>노선도에서 남포역을 찾으세요.</small></div>
      <div class="sw-map"><div class="sw-dirlab">→ ${cfg.dirs[0].ko}</div><div class="sw-rail">${cfg.stations.map(s=>`<button class="sw-st ${s.here?'here':''}" data-g="pick" data-id="${s.id}"><i></i><b>${s.ko}</b><small>${s.rom}</small>${s.here?'<em>YOU ARE HERE</em>':''}</button>`).join('')}</div></div>`;
    $('#sw-main').innerHTML=main;$('#sw-no').textContent=`STEP ${step}/3`;ctx.bar(`STEP ${step}/3`);
    $$('#sw-main .hid').forEach(e=>e.classList.toggle('show',ctx.body.classList.contains('hint')));
  }
  ctx.body.innerHTML=`${insBox('Find the subway to Nampo Station. Use what the staff told you.','','')}
   <div class="sw-recall"><button class="sw-snd" data-g="listen">♪</button><div><b>${rec.ko}</b><i class="hid">${rec.rom}</i><em class="hid">${rec.en}</em></div></div>
   <div class="sw-board"><div class="sw-top"><span>지하철 SUBWAY</span><b id="sw-no"></b></div><div id="sw-main"></div></div>
   <div class="sw-track"><div class="sw-tr" id="sw-tr"><img src="${B.icon('train')}" alt=""><img src="${B.icon('train')}" alt=""><img src="${B.icon('train')}" alt=""></div></div>
   <div id="mg-fb" aria-live="polite"></div>${bar('')}`;
  wireClicks(ctx,ctx.body,(g,b)=>{
    if(g==='listen')hear(rec.ko);else if(g==='hint')hintToggle(ctx);
    else if(g==='pick'&&!busy&&!ctx.z.miniDone){
      const id=b.dataset.id;
      if(step===1){if(id===cfg.correctLine){fb('Line 1 (1호선)! Now the direction.',true);step=2;render()}else{ctx.miss({ko:rec.ko,rom:rec.rom,en:rec.en});fb(`The staff said Line 1 (1호선), not ${id==='2'?'Line 2':'Line 3'}.`,false);b.disabled=true}}
      else if(step===2){if(id===cfg.correctDir){fb('Toward Dadaepo Beach (다대포해수욕장 방면)! Now find Nampo on the map.',true);step=3;render()}else{ctx.miss({ko:rec.ko,rom:rec.rom,en:rec.en});fb('The staff said toward Dadaepo Beach (다대포해수욕장 방면), not Nopo.',false);b.disabled=true}}
      else if(step===3){
        if(id===cfg.target){busy=true;fb('Nampo Station (남포역)! All aboard!',true);setHeroFx('ok');hear('남포역');
          const tr=$('#sw-tr');tr.classList.add('go');ctx.done()}
        else{const s=cfg.stations.find(x=>x.id===id);ctx.miss({ko:'남포역에 가고 싶어요.',rom:'nampoyeoge gago sipeoyo.',en:'I want to go to Nampo Station.'});
          fb(id==='choryang'?'Choryang Station is the other way (toward Nopo).':id==='busan'?'You are already at Busan Station (부산역). Go toward Dadaepo: 중앙역 → 남포역.':id==='jungang'?'Jungang (중앙역) is the next stop. Nampo (남포역) is one stop further.':'Jagalchi (자갈치역) is after Nampo. Stop one station earlier: 남포역.',false);b.disabled=true}
      }
    }
  });
  render();ctx.after(()=>hear(rec.ko),500);
};

/* =============================== SELECT ENGINE: ticketMachine =============================== */
G.ticketMachine=function(ctx){
  const cfg=ctx.cfg,n=nextRun(ctx.stage.id),goal=n===0?cfg.goal:B.pick(cfg.variants.filter(v=>JSON.stringify(v)!==JSON.stringify(cfg.goal)));
  const tripI=Object.fromEntries(cfg.trips.map(t=>[t.id,t])),typeI=Object.fromEntries(cfg.types.map(t=>[t.id,t]));
  const sel={trip:null,type:null,people:1};
  const goalEn=`Buy ${goal.people} ${typeI[goal.type].en.toLowerCase()} ${tripI[goal.trip].en.toLowerCase()} ticket${goal.people>1?'s':''}.`;
  const goalKo=`${tripI[goal.trip].ko}, ${typeI[goal.type].ko} ${B.ko(goal.people)} 명 주세요.`.replace(' 명','명');
  ctx.body.innerHTML=`${insBox(goalEn,goalKo,'')}
   <div class="tm"><div class="tm-top"><b>무인 발권기</b><small>TICKET MACHINE</small></div>
    <div class="tm-step"><span>STEP 1 · 편도 / 왕복</span><div class="tm-opts">${cfg.trips.map(t=>`<button class="tm-o" data-g="trip" data-id="${t.id}"><b>${t.ko}</b><small>${t.rom}</small><em class="hid">${t.en}</em></button>`).join('')}</div></div>
    <div class="tm-step"><span>STEP 2 · 성인 / 어린이</span><div class="tm-opts">${cfg.types.map(t=>`<button class="tm-o" data-g="type" data-id="${t.id}"><b>${t.ko}</b><small>${t.rom}</small><em class="hid">${t.en}</em></button>`).join('')}</div></div>
    <div class="tm-step"><span>STEP 3 · 인원</span><div class="tm-cnt"><button class="tm-m" data-g="minus" aria-label="Fewer people">−</button><b id="tm-n">1</b><button class="tm-m" data-g="plus" aria-label="More people">+</button><i>명</i></div></div>
    <button class="btn" data-g="pay" id="tm-pay">STEP 4 · 결제하기 (PAY)</button></div>
   <div class="tm-out"><div class="tm-ticket" id="tm-ticket"></div></div>
   <div class="tm-cable"><img src="${B.icon('cablecar')}" alt="" id="tm-car"></div>
   <div id="mg-fb" aria-live="polite"></div>${bar('')}`;
  const paint=()=>{$$('.tm-o').forEach(b=>{const k=b.dataset.g;b.classList.toggle('on',sel[k]===b.dataset.id)});$('#tm-n').textContent=sel.people};
  wireClicks(ctx,ctx.body,(g,b)=>{
    if(ctx.z.miniDone)return;
    if(g==='listen')hear(goalKo);else if(g==='hint')hintToggle(ctx);
    else if(g==='trip'||g==='type'){sel[g]=b.dataset.id;hear((g==='trip'?tripI:typeI)[b.dataset.id].ko);fbClear();paint()}
    else if(g==='minus'){sel.people=Math.max(1,sel.people-1);paint()}
    else if(g==='plus'){sel.people=Math.min(cfg.max,sel.people+1);paint()}
    else if(g==='pay'){
      const p=[];
      if(!sel.trip)p.push('Step 1 is empty: choose one-way (편도) or round trip (왕복).');else if(sel.trip!==goal.trip)p.push(`You chose ${tripI[sel.trip].en} (${tripI[sel.trip].ko}) but need ${tripI[goal.trip].en} (${tripI[goal.trip].ko}).`);
      if(!sel.type)p.push('Step 2 is empty: choose adult (성인) or child (어린이).');else if(sel.type!==goal.type)p.push(`You chose ${typeI[sel.type].en} (${typeI[sel.type].ko}) but need ${typeI[goal.type].en} (${typeI[goal.type].ko}).`);
      if(sel.people!==goal.people)p.push(`The number of people is ${sel.people} but should be ${goal.people}.`);
      if(p.length){ctx.miss({ko:`${tripI[goal.trip].ko} ${B.ko(goal.people)} 장 주세요.`,rom:`${tripI[goal.trip].ko==='왕복'?'wangbok':'pyeondo'} ${B.koRom(goal.people)} jang juseyo.`,en:goalEn});fb(p[0]+' You can still fix it before paying.',false);setHeroFx('bad');ctx.after(()=>setHeroFx(''),1200);return}
      fb('Payment complete! Printing your tickets…',true);hear('결제되었습니다');
      $('#tm-ticket').innerHTML=`<div class="tk"><b>${tripI[goal.trip].ko} · ${typeI[goal.type].ko}</b><small>${goal.people}명</small></div>`;$('#tm-ticket').classList.add('print');
      $('#tm-car').classList.add('go');$('#tm-pay').disabled=true;ctx.done();
    }
  });
  ctx.body.insertAdjacentHTML('afterbegin','<img id="mg-hero" class="hidimg" alt="">');
  paint();ctx.bar('BUY TICKETS');
};

/* =============================== SELECT ENGINE: skyCapsule =============================== */
G.skyCapsule=function(ctx){
  const cfg=ctx.cfg;let ri=0,locked=false,stage='pick';
  const cap=id=>cfg.capsules.find(c=>c.id===id);
  function round(){
    stage='pick';locked=false;const r=cfg.rounds[ri];
    ctx.body.innerHTML=`${insBox('Check your reservation ticket and tap the capsule that matches.','','')}
     <div class="sc-ticket"><b>예약 티켓 · RESERVATION</b><div class="sc-grid"><span>출발<small>FROM</small><b>${r.from}</b></span><span>도착<small>TO</small><b>${r.to}</b></span><span>시간<small>TIME</small><b>${r.time}</b></span><span>인원<small>PEOPLE</small><b>${r.people}명</b></span></div>
      <i class="hid">Departure ${r.from} → Arrival ${r.to}, ${r.timeEn}, ${r.people} people</i></div>
     <div class="sc-sea" id="sc-sea"><div class="sc-rail"></div>
      ${cfg.capsules.map((c,i)=>`<button class="sc-cap" data-g="cap" data-id="${c.id}" style="--d:${-i*3.6}s;--c:${c.color}" aria-label="Capsule ${c.id}: ${c.timeEn} to ${c.toEn}"><img src="${B.icon('capsule')}" alt=""><b>${c.id}</b><span>${c.time}<br>→ ${c.to}</span></button>`).join('')}</div>
     <div id="sc-gate"></div><div id="mg-fb" aria-live="polite"></div>${bar('')}<p class="mg-note">${esc(cfg.note)}</p>`;
    ctx.bar(`ROUND ${ri+1}/${cfg.rounds.length}`);
    if(ctx.body.classList.contains('hint'))$$('#bz-body .hid').forEach(e=>e.classList.add('show'));
  }
  function gate(){
    stage='gate';const r=cfg.rounds[ri];let n=1;
    $('#sc-gate').innerHTML=`<div class="sc-gate"><b>몇 분이세요?</b><small>How many people?</small><div class="tm-cnt"><button class="tm-m" data-g="gm">−</button><b id="sg-n">1</b><button class="tm-m" data-g="gp">+</button><i>명</i></div><button class="btn small" data-g="board">BOARD ▶</button></div>`;
    $('#sc-gate').dataset.n=1;ctx.z.gateN=1;
    hear('몇 분이세요?');
  }
  wireClicks(ctx,ctx.body,(g,b)=>{
    if(ctx.z.miniDone)return;
    const r=cfg.rounds[ri];
    if(g==='listen')hear(`${r.from}에서 ${r.to}까지, ${r.time}, ${B.ko(r.people)} 명`.replace(' 명','명'));
    else if(g==='hint')hintToggle(ctx);
    else if(g==='cap'&&stage==='pick'&&!locked){
      const c=cap(b.dataset.id);
      if(c.id===r.answer){stage='gate';fb(`Capsule ${c.id} matches: ${c.timeEn}, to ${c.toEn}!`,true);hear('네, 맞아요');b.classList.add('picked');gate()}
      else{const why=c.time!==r.time?`Capsule ${c.id} leaves at ${c.timeEn} (${c.time}). Your ticket says ${r.timeEn} (${r.time}).`:`Capsule ${c.id} goes to ${c.toEn} (${c.to}). Your ticket says ${r.toEn || '미포'} (${r.to}).`;
        ctx.miss({ko:`${r.time}에 예약했어요.`,rom:'',en:`I reserved for ${r.timeEn}.`});fb(why+' Try again — there is no time limit.',false);setHeroFx('bad');ctx.after(()=>setHeroFx(''),1200)}
    }
    else if(g==='gm'){ctx.z.gateN=Math.max(1,(ctx.z.gateN||1)-1);$('#sg-n').textContent=ctx.z.gateN}
    else if(g==='gp'){ctx.z.gateN=Math.min(6,(ctx.z.gateN||1)+1);$('#sg-n').textContent=ctx.z.gateN}
    else if(g==='board'&&stage==='gate'&&!locked){
      if(ctx.z.gateN!==r.people){ctx.miss({ko:`${B.ko(r.people)} 명이에요.`.replace(' 명','명'),rom:'',en:`There are ${r.people} of us.`});fb(`Your ticket says ${r.people} people (${r.people}명), not ${ctx.z.gateN}.`,false);return}
      locked=true;fb('Boarding! 즐거운 여행 되세요!',true);hear('즐거운 여행 되세요');setHeroFx('ok');
      const sea=$('#sc-sea');sea.classList.add('ride');$$('.sc-cap').forEach(x=>{if(x.dataset.id!==r.answer)x.style.visibility='hidden'});
      ctx.after(()=>{ri++;if(ri>=cfg.rounds.length)ctx.done();else{sea.classList.remove('ride');round()}},B.reduced()?600:2200);
    }
  });
  ctx.body.insertAdjacentHTML('afterbegin','<div class="mg-hero"><img id="mg-hero" src="'+B.heroSrc('')+'" alt=""></div>');
  round();
};

/* =============================== SELECT ENGINE: signQuiz =============================== */
G.signQuiz=function(ctx){
  const cfg=ctx.cfg,qs=B.shuffle(cfg.signs).slice(0,cfg.total);let qi=0,fixed=false;
  function show(){
    const s=qs[qi];fixed=false;
    ctx.body.innerHTML=`${insBox('Read the Korean sign and choose the right action.','','')}
     <div class="sq-wrap"><div class="sq-hero"><img id="mg-hero" src="${B.heroSrc('')}" alt=""><span id="sq-act"></span></div>
      <div class="sq-sign"><div class="sq-ic">${B.ico(s.icon,52)}</div><b>${s.ko}</b><small class="hid">${s.rom}</small><em class="hid">${s.en}</em></div></div>
     <div class="sq-q">${s.q} <small>(${qi+1}/${qs.length})</small></div>
     <div class="sq-opts">${B.shuffle(s.opts).map(o=>`<button class="sq-o" data-g="opt" data-v="${esc(o)}"><span class="mk"></span>${esc(o)}</button>`).join('')}</div>
     <div id="mg-fb" aria-live="polite"></div>${bar('')}<p class="mg-note">${esc(cfg.note)}</p>`;
    ctx.bar(`SIGN ${qi+1}/${qs.length}`);
    if(ctx.body.classList.contains('hint'))$$('#bz-body .hid').forEach(e=>e.classList.add('show'));
    hear(s.ko);
  }
  wireClicks(ctx,ctx.body,(g,b)=>{
    if(ctx.z.miniDone||fixed)return;const s=qs[qi];
    if(g==='listen')hear(s.ko);else if(g==='hint')hintToggle(ctx);
    else if(g==='opt'){
      if(b.dataset.v===s.act){
        fixed=true;b.classList.add('ok');b.querySelector('.mk').textContent='✔';$$('.sq-o').forEach(x=>x.disabled=true);
        fb(s.why,true);setHeroFx('ok');$('#sq-act').innerHTML=B.ico(s.icon==='nocam'?'camera':s.icon,34);hear(s.ko);
        ctx.after(()=>{qi++;if(qi>=qs.length)ctx.done();else show()},B.reduced()?900:1800);
      }else{
        b.classList.add('bad');b.querySelector('.mk').textContent='✘';b.disabled=true;
        ctx.miss({ko:s.ko,rom:s.rom,en:s.en});fb(`Not quite. ${s.why}`,false);setHeroFx('bad');ctx.after(()=>setHeroFx(''),1200);
      }
    }
  });
  show();
};

/* =============================== ITEM ENGINE: dressUp =============================== */
G.dressUp=function(ctx){
  const cfg=ctx.cfg,rounds=cfg.rounds;let ri=0,sel={color:null,size:null},locked=false;
  const col=id=>cfg.colors.find(c=>c.id===id);
  const imgCache=window.__bzDress||(window.__bzDress={});
  const g=HK(),look=window.kqLook?kqLook():{h:0,s:0,o:0};
  async function avatarFor(c){
    const k=g+JSON.stringify([look.h,look.s])+(c?c.id:'orig');
    if(imgCache[k])return imgCache[k];
    if(!c||!window.kqRecolor)return B.heroStand('down');
    const spec=c.k?{k:c.k}:{h:c.h};
    const u=await kqRecolor('hero-'+g+'-0',g,{h:look.h,s:look.s,o:0,oc:spec});
    return imgCache[k]=u||B.heroStand('down');
  }
  const sentence=r=>{const c=col(r.color);return {ko:`${c.ko} 티셔츠, ${r.size} 사이즈를 입어 보세요.`,rom:`${c.rom} tisyeocheu, ${r.size==='S'?'es':r.size==='M'?'em':'el'} saijeureul ibeo boseyo.`,en:`Try on the ${c.en.toLowerCase()} T-shirt in size ${r.size}.`}};
  function round(){
    const r=rounds[ri],s=sentence(r);sel={color:null,size:null};locked=false;
    ctx.body.innerHTML=`${insBox(`Round ${ri+1}/${rounds.length}: listen and dress your avatar.`,s.ko,s.rom)}
     <div class="du-en hid">${esc(s.en)}</div>
     <div class="du-stage"><img id="du-av" src="${B.heroStand('down')}" alt="Your avatar"><div class="du-tag" id="du-tag">Pick a color and a size</div></div>
     <div class="du-cols">${cfg.colors.map(c=>`<button class="du-c" data-g="color" data-id="${c.id}" aria-label="${c.en}"><i style="background:${c.hex}"></i><b>${c.ko}</b></button>`).join('')}</div>
     <div class="du-sizes">${cfg.sizes.map(z=>`<button class="du-s" data-g="size" data-id="${z}" aria-label="Size ${z}">${z}</button>`).join('')}<button class="btn small" data-g="confirm">TRY IT ON ✓</button></div>
     <div id="mg-fb" aria-live="polite"></div>${bar('')}`;
    ctx.bar(`ROUND ${ri+1}/${rounds.length}`);
    if(ctx.body.classList.contains('hint'))$$('#bz-body .hid').forEach(e=>e.classList.add('show'));
    hear(s.ko);
  }
  wireClicks(ctx,ctx.body,async(gg,b)=>{
    if(ctx.z.miniDone||locked)return;const r=rounds[ri],s=sentence(r);
    if(gg==='listen')hear(s.ko);else if(gg==='hint')hintToggle(ctx);
    else if(gg==='color'){sel.color=b.dataset.id;$$('.du-c').forEach(x=>x.classList.toggle('on',x===b));const c=col(sel.color),u=await avatarFor(c);if(sel.color===c.id){const im=$('#du-av');if(im)im.src=u}hear(c.ko);upd()}
    else if(gg==='size'){sel.size=b.dataset.id;$$('.du-s').forEach(x=>x.classList.toggle('on',x===b));upd()}
    else if(gg==='confirm'){
      if(!sel.color||!sel.size){fb('Choose a color AND a size first.',false);return}
      const p=[];
      if(sel.color!==r.color)p.push(`You chose ${col(sel.color).en} (${col(sel.color).ko}) but the clerk asked for ${col(r.color).en} (${col(r.color).ko}).`);
      if(sel.size!==r.size)p.push(`You chose size ${sel.size} but the clerk asked for size ${r.size}.`);
      if(p.length){ctx.miss({ko:s.ko,rom:s.rom,en:s.en});fb(p.join(' '),false);return}
      locked=true;fb(`Perfect! ${col(r.color).en} T-shirt, size ${r.size}.`,true);hear('잘 어울려요');
      const im=$('#du-av');im.classList.add('hop');ri++;
      ctx.after(()=>{if(ri>=rounds.length){fb('You tried on everything!',true);ctx.done()}else round()},B.reduced()?800:1500);
    }
  });
  function upd(){const t=$('#du-tag');if(t)t.textContent=`${sel.color?col(sel.color).ko:'?'} · ${sel.size||'?'}`}
  round();
};

/* =============================== ITEM ENGINE: beachRental =============================== */
G.beachRental=function(ctx){
  const cfg=ctx.cfg,n=nextRun(ctx.stage.id),steps=cfg.variants[n%cfg.variants.length],items=Object.fromEntries(cfg.items.map(i=>[i.id,i]));
  let si=0,sel=null,locked=false,placed=[];
  const matPre=!steps.some(s=>s.item==='mat');
  ctx.body.innerHTML=`<div class="aw-ins"><div class="aw-no" id="br-no"></div><div class="aw-k" id="br-k"></div><div class="aw-r hid" id="br-r"></div><div class="aw-e hid" id="br-e"></div></div>
   <div class="br-scene" id="br-scene"><div class="br-bg"></div>
    <div class="br-zone sand" data-zone="sand"><span>모래 · SAND</span></div>
    <div class="br-zone mat ${matPre?'on':''}" data-zone="mat" id="br-matz"><span>돗자리</span>${matPre?`<img src="${B.icon('mat')}" alt="">`:''}</div>
    <div class="br-hero" data-zone="hero" id="br-hero"><img src="${B.heroSrc('')}" alt="You"><span class="br-held" id="br-held"></span></div>
    <div id="br-placed"></div></div>
   <div class="br-shelf">${cfg.items.map(it=>`<button class="br-it" data-g="item" data-id="${it.id}" aria-label="${esc(it.en)}">${B.ico(it.id,44)}<b>${it.ko}</b><i class="hid">${it.en}</i></button>`).join('')}</div>
   <div id="mg-fb" aria-live="polite"></div>${bar('')}<p class="mg-note">Tap an item, then tap where it goes — or drag it there.</p>`;
  function show(){const s=steps[si];$('#br-no').textContent=`${si+1}/${steps.length}`;$('#br-k').textContent=s.ko;$('#br-r').textContent=s.rom;$('#br-e').textContent=s.en;ctx.bar(`STEP ${si+1}/${steps.length}`);
    if(ctx.body.classList.contains('hint'))$$('#bz-body .hid').forEach(e=>e.classList.add('show'))}
  function select(id){sel=id;$$('.br-it').forEach(b=>b.classList.toggle('on',b.dataset.id===id));$('#br-scene').classList.toggle('arm',!!id)}
  function tryPlace(item,zone){
    if(locked||ctx.z.miniDone)return;const s=steps[si],zn=cfg.zones;
    if(item!==s.item){ctx.miss({ko:s.ko,rom:s.rom,en:s.en});fb(`That is the ${items[item].en.toLowerCase()} (${items[item].ko}). The staff asked for the ${items[s.item].en.toLowerCase()} (${items[s.item].ko}).`,false);setHeroFx('bad');ctx.after(()=>setHeroFx(''),1200);select(null);return}
    if(zone!==s.zone){ctx.miss({ko:s.ko,rom:s.rom,en:s.en});fb(`Right item, wrong place. It goes on ${zn[s.zone].en} (${zn[s.zone].ko}).`,false);return}
    locked=true;placed.push(item);select(null);fb(`${items[item].ko}! ${s.en}`,true);hear(items[item].ko);
    const pl=$('#br-placed');
    if(zone==='sand'){pl.insertAdjacentHTML('beforeend',`<img class="pl sand-${item}" src="${B.icon(item)}" alt="">`)}
    else if(zone==='mat'){if(!matPre&&!$('#br-matz img')){}pl.insertAdjacentHTML('beforeend',`<img class="pl on-mat" style="left:${190+placed.length*8}px" src="${B.icon(item)}" alt="">`)}
    else{$('#br-held').innerHTML=`<img src="${B.icon(item)}" alt="">`}
    if(item==='mat'){const mz=$('#br-matz');mz.classList.add('on');mz.insertAdjacentHTML('beforeend',`<img src="${B.icon('mat')}" alt="">`);$$('#br-placed .sand-mat').forEach(e=>e.remove())}
    ctx.after(()=>{locked=false;si++;if(si>=steps.length){finish()}else show()},900);
  }
  function finish(){
    const h=$('#br-hero');
    locked=true;setHeroFx('ok');hop();fb('Beach day ready! 즐거운 시간 보내세요!',true);hear('즐거운 시간 보내세요');
    h.classList.add('happy');
    if(!placed.includes('parasol'))$('#br-placed').insertAdjacentHTML('beforeend',`<img class="pl sand-parasol" src="${B.icon('parasol')}" alt="">`);
    ctx.done();
    function hop(){const im=h.firstChild;if(im&&!B.reduced())im.classList.add('hop')}
  }
  wireClicks(ctx,ctx.body,(g,b)=>{
    if(g==='listen')hear(steps[si].ko);else if(g==='hint')hintToggle(ctx);
  });
  /* tap-select + tap-place, and drag & drop with pointer events */
  const scene=$('#br-scene');let drag=null;
  ctx.on(ctx.body,'pointerdown',e=>{
    const it=e.target.closest('.br-it');if(!it||locked)return;
    drag={id:it.dataset.id,x:e.clientX,y:e.clientY,moved:false,ghost:null};
  });
  ctx.on(window,'pointermove',e=>{
    if(!drag)return;
    if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>10){drag.moved=true;const gh=document.createElement('img');gh.className='br-ghost';gh.src=B.icon(drag.id);document.getElementById('stage').appendChild(gh);drag.ghost=gh;select(drag.id)}
    if(drag.ghost){const st=document.getElementById('stage').getBoundingClientRect(),k=450/st.width;drag.ghost.style.left=((e.clientX-st.left)*k-24)+'px';drag.ghost.style.top=((e.clientY-st.top)*k-24)+'px'}
  });
  const up=e=>{
    if(!drag)return;const d=drag;drag=null;if(d.ghost)d.ghost.remove();
    if(d.moved){const el=document.elementFromPoint(e.clientX,e.clientY),z=el&&el.closest('[data-zone]');if(z)tryPlace(d.id,z.dataset.zone);else select(null)}
    else{select(sel===d.id?null:d.id);hear(items[d.id].ko)}
  };
  ctx.on(window,'pointerup',up);ctx.on(window,'pointercancel',()=>{if(drag&&drag.ghost)drag.ghost.remove();drag=null});
  ctx.on(scene,'click',e=>{const z=e.target.closest('[data-zone]');if(z&&sel)tryPlace(sel,z.dataset.zone)});
  show();ctx.after(()=>hear(steps[0].ko),500);
};
})();
