/* HOME: isometric room hub. The chosen character walks on the floor (walls and furniture block);
   menu bottom-right: MAP / BAG / STUDY / SETTINGS. Background follows the current region (blurred). */
(function(){
  const $=s=>document.querySelector(s);
  /* ---- floor + furniture, in the room image's own pixels (1536 x 1024) ---- */
  const IW=1536,IH=1024;
  const FLOOR=[[115,780],[785,578],[1445,780],[1100,950],[520,950]];
  const BLOCK=[
    [[585,610],[800,540],[1055,620],[1050,700],[850,785],[600,705]],      // bed
    [[438,640],[520,600],[598,640],[598,725],[520,748],[438,712]],        // night stand
    [[1075,880],[1130,866],[1196,884],[1196,926],[1135,937],[1078,920]]   // suitcase: only its footprint blocks, so you can walk behind it
  ];
  let CASE={x:1072,y:709,w:121,h:210,base:905};   // suitcase cut-out (home-suitcase.png), drawn over the hero when the hero is behind it
  function inPoly(p,pts){let c=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const a=pts[i],b=pts[j];
    if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
  const walkable=(x,y)=>inPoly([x,y],FLOOR)&&!BLOCK.some(b=>inPoly([x,y],b));
  const FR={down:{w:[1,0,2,0],s:0},right:{w:[15,3,12,3],s:3},up:{w:[5,4,6,4],s:4},left:{w:[9,8,7,8],s:8}};
  const FRM=Object.assign({},FR,{left:{w:[9,8,10,8],s:8}});
  const KEY={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'};
  const keys=new Set();
  let on=false,raf=0,last=0,x=760,y=870,dir='down',t=0,cur='',tgt=null;

  /* ---- markup ---- */
  const stg=document.getElementById('s-title');
  stg.insertAdjacentHTML('afterend',`
  <section class="screen" id="s-home">
    <div id="home-tag" aria-label="Current region">SEOUL</div>
    <div id="home-room"><img id="home-roomimg" src="assets/home-room.png?v=2" alt="Your room"><div id="home-hero"><img id="home-heroimg" alt=""></div><img id="home-case" src="assets/home-suitcase.png?v=2" alt=""></div>
    <div id="home-msg"><b>WELCOME HOME</b><span>오늘도 한국어 공부해요!</span></div>
    <nav id="home-menu" aria-label="Home menu">
      <button class="hm" data-act="hmap"><i><img src="assets/pin.png?v=2" alt=""></i><span>MAP</span></button>
      <button class="hm" data-act="hbag"><i><img src="assets/ic-bag.png?v=1" alt=""></i><span>BAG</span></button>
      <button class="hm" data-act="hstudy"><i><img src="assets/ic-study.png?v=1" alt=""></i><span>STUDY</span></button>
      <button class="hm set" data-act="hset"><i><img src="assets/ic-setting.png?v=1" alt=""></i><span>SETTINGS</span></button>
    </nav>
  </section>
  <section class="screen" id="s-bag">
    <h1 class="h1k">BAG</h1>
    <div class="h2">내 가방</div>
    <div id="bag-body"></div>
    <button class="btn back" data-act="hhome">◀ BACK</button>
  </section>
  <section class="screen" id="s-settings">
    <h1 class="h1k">SETTINGS</h1>
    <div class="h2">설정</div>
    <div id="set-body">
      <button class="hm wide" data-act="hchar"><i>🧑</i><span>CHANGE CHARACTER</span></button>
      <button class="hm wide" data-act="hpro"><i>🎬</i><span>REPLAY PROLOGUE</span></button>
      <button class="hm wide" data-act="htut"><i>📖</i><span>REPLAY TUTORIAL</span></button>
      <button class="hm wide" data-act="hbusan"><i>🚆</i><span>REPLAY BUSAN INTRO</span></button>
      <button class="hm wide" data-act="hbgm"><i>🎵</i><span id="bgm-lbl">MUSIC: ON</span></button>
    </div>
    <button class="btn back" data-act="hhome">◀ BACK</button>
  </section>`);

  const hero=()=>$('#home-hero'),himg=()=>$('#home-heroimg'),room=()=>$('#home-room');
  const scale=()=>room().clientWidth/IW;
  function frame(n){const k=HK()+n;if(k!==cur){cur=k;himg().src='assets/hero-'+HK()+'-'+n+'.png?v=6'}}
  function place(){
    const S=scale();hero().style.transform=`translate(${(x*S-hero().offsetWidth/2).toFixed(1)}px,${(y*S-hero().offsetHeight).toFixed(1)}px)`;
    const c=$('#home-case');c.style.cssText=`left:${CASE.x*S}px;top:${CASE.y*S}px;width:${CASE.w*S}px;height:${CASE.h*S}px;z-index:${y<CASE.base?3:1}`;
  }
  function move(dx,dy){
    if(walkable(x+dx,y+dy)){x+=dx;y+=dy;return}
    if(dx&&walkable(x+dx,y)){x+=dx;return}
    if(dy&&walkable(x,y+dy)){y+=dy}
  }
  function loop(ts){
    if(!on||screen!=='home'){on=false;return}raf=requestAnimationFrame(loop);
    const dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;
    let dx=0,dy=0;
    if(keys.size){tgt=null;if(keys.has('left'))dx--;if(keys.has('right'))dx++;if(keys.has('up'))dy--;if(keys.has('down'))dy++}
    else if(tgt){const ex=tgt[0]-x,ey=tgt[1]-y;if(Math.hypot(ex,ey)<14)tgt=null;else{dx=ex;dy=ey}}
    const g=HK().endsWith('m')?'m':'f',sp=430*dt;
    if(dx||dy){const n=Math.hypot(dx,dy),sx=x,sy=y;move(dx/n*sp,dy/n*sp*.8);
      if(Math.abs(x-sx)+Math.abs(y-sy)<.01)tgt=null;
      dir=Math.abs(dx)>Math.abs(dy)*.8?(dx<0?'left':'right'):(dy<0?'up':'down');t+=dt}else t=0;
    const f=(g==='m'?FRM:FR)[dir];
    frame((dx||dy)&&(x!==undefined)?f.w[Math.floor(t/.18)%f.w.length]:f.s);
    place();
  }
  window.__homePos=()=>[Math.round(x),Math.round(y),walkable(x,y)];
  window.__homeSet=(a,b)=>{if(walkable(a,b)){x=a;y=b;tgt=null;place()}return walkable(a,b)};
  window.homeEnter=function(){
    $('#home-tag').textContent={korea:'SEOUL',jeju:'JEJU',busan:'BUSAN'}[ver]||'SEOUL';
    cur='';keys.clear();tgt=null;last=0;applyRoom();
    if(!walkable(x,y)){x=760;y=870}
    frame(FR[dir].s);
    setTimeout(()=>{place()},0);
    cancelAnimationFrame(raf);on=true;raf=requestAnimationFrame(loop);
  };
  /* pointer: tap/click the floor to walk there */
  document.addEventListener('pointerdown',e=>{
    if(screen!=='home')return;const r=room().getBoundingClientRect();
    if(!(e.target.closest&&e.target.closest('#home-room')))return;
    const S=r.width/IW;tgt=[(e.clientX-r.left)/S,(e.clientY-r.top)/S]
  });
  addEventListener('keydown',e=>{const d=KEY[e.key];if(!d||screen!=='home')return;e.preventDefault();keys.add(d)});
  addEventListener('keyup',e=>{const d=KEY[e.key];if(d)keys.delete(d)});
  addEventListener('blur',()=>keys.clear());

  /* ---- interior packs: each pack swaps the room picture (assets/room-N.png) and its suitcase cut-out ---- */
  const ROOMS=[
    {n:'MODERN BLACK',ko:'모던 블랙',c:['#ece4de','#3a3a40','#8d8a94','#bcbcc4'],cs:[1062,746,134,144,890]},
    {n:'MODERN GALLERY',ko:'모던 갤러리',c:['#eee6df','#45454b','#a49ea6','#4f9a4a'],cs:[1058,744,134,148,892]},
    {n:'ROSE PRINCESS',ko:'로즈 프린세스',c:['#f6c3cf','#e3c070','#f3e3d5','#d9879b'],cs:[1062,750,134,146,896]},
    {n:'PINK BOW',ko:'핑크 리본',c:['#f7c6d2','#fbeee0','#f5e6da','#e58aa5'],cs:[1060,744,132,144,888]},
    {n:'PASTEL DREAM',ko:'파스텔 드림',c:['#cfe7d6','#f5d9b8','#e6efd8','#b9a3dc'],cs:[1062,750,134,144,894]},
    {n:'PASTEL DUCK',ko:'파스텔 덕',c:['#cfe7d6','#f5d9b8','#f2dcdc','#f3a8c3'],cs:[1074,750,134,144,894]},
    {n:'FOREST STUDY',ko:'포레스트 스터디',c:['#a9b595','#8a5a3a','#d99a63','#7d9a76'],cs:[1062,754,134,142,896]},
    {n:'COZY CABIN',ko:'코지 캐빈',c:['#aebb9b','#8a5a3a','#d79b66','#d97a55'],cs:[1066,756,132,140,896]},
    {n:'HANOK CLASSIC',ko:'한옥 클래식',c:['#efe3d0','#8a4f22','#c98a4e','#7a8a58'],cs:[1108,750,124,130,880]},
    {n:'HANOK LIGHT',ko:'한옥 라이트',c:['#f0e2cb','#7a4a2a','#e0b283','#d2bd96'],cs:[1108,750,124,130,880]}];
  const CASE0={x:1072,y:709,w:121,h:210,base:905};
  const roomIdx=()=>Math.min(ROOMS.length,Math.max(0,+localStorage.getItem('kq.room')||0));
  function applyRoom(){
    const i=roomIdx(),ri=$('#home-roomimg'),ci=$('#home-case');if(!ri)return;
    ri.src=i?`assets/room-${i}.png?v=3`:'assets/home-room.png?v=2';
    ci.src=i?`assets/case-${i}.png?v=3`:'assets/home-suitcase.png?v=2';
    if(i){const c=ROOMS[i-1].cs;CASE={x:c[0],y:c[1],w:c[2],h:c[3],base:c[4]}}else CASE=Object.assign({},CASE0);
    place();
  }
  const BW=835,BH=1247,SC=[87,261,433,607],SW=[142,141,142,141],SR=[368,543,718,894],SH=[141,142,141,143];
  const ITEMS=[{id:'passport',n:'PASSPORT',d:'여권 · Stamps from every city you visit.',img:'it-passport.png'},{id:'review',n:'REVIEW NOTE',d:'복습 노트 · Words you missed.',img:'it-review.png'},
    ...ROOMS.map((r,i)=>({id:'pack'+(i+1),n:r.n,d:r.ko+' 인테리어 팩 · Interior pack',img:'it-pack-'+(i+1)+'.png',pack:i+1})),
    {id:'busan',n:'BUSAN BOX',d:'부산 기념품 · Souvenirs and titles from Busan.',get url(){return window.BUSAN?BUSAN.icon('postcard'):''}},
    {id:'seoul',n:'SEOUL BOX',d:'서울 기념품 · Souvenirs from Seoul.',get url(){return window.BUSAN?BUSAN.icon('tcard'):''}},
    {id:'jeju',n:'JEJU BOX',d:'제주 기념품 · Souvenirs from Jeju.',get url(){return window.BUSAN?BUSAN.icon('ddakji'):''}}];
  const isrc=it=>it.url||('assets/'+it.img+'?v=2');
  let bagSel='passport';
  function bagInfo(id){
    const it=ITEMS.find(i=>i.id===id)||ITEMS[0];let h=`<div class="bi-h"><img src="${isrc(it)}" alt=""><div><b>${it.n}</b><span>${it.d}</span></div></div><div class="bi-b">`;
    if(it.id==='passport'){
      [['SEOUL · 서울','real'],['JEJU · 제주','realjeju'],['BUSAN · 부산','realbusan']].forEach(([n,m])=>{const tot=MODES[m].levels.length,got=m==='realbusan'&&window.BUSAN?BUSAN.stampCount():Math.min(tot,+ls('kq.unlock.'+m)||0);
        h+=`<div class="bag-row"><span>${n}</span><span class="stamps">${Array.from({length:tot},(_,i)=>`<i class="${i<got?'on':''}"></i>`).join('')}</span><em>${got}/${tot}</em></div>`});
    }else if(it.id==='busan'){h+=window.BUSAN?BUSAN.bagHTML():'';
    }else if(it.id==='seoul'){h+=window.SEOUL?SEOUL.bagHTML():'';
    }else if(it.id==='jeju'){h+=window.SEOUL?SEOUL.jejuBagHTML():'';
    }else if(it.pack){
      const r=ROOMS[it.pack-1],on=roomIdx()===it.pack;
      h+=`<div class="pk-row"><img class="pk-prev" src="assets/room-${it.pack}.png?v=3" alt=""><div class="pk-side"><div class="pk-chips">${r.c.map(c=>'<i style="background:'+c+'"></i>').join('')}</div>${on?'<div class="bag-empty">✔ Applied!</div><button class="btn small navy" data-act="roombasic">BASIC ROOM</button>':'<button class="btn small" data-act="roomapply" data-p="'+it.pack+'">APPLY</button>'}</div></div>`;
    }else{
      const l=lsj('kq.review',[]);
      h+=l.length?l.slice(0,40).map(x=>`<div class="rv"><span class="k">${esc(x.k)}</span> <span class="e">${esc(x.en)}</span></div>`).join(''):'<div class="bag-empty">No mistakes yet. Nice!</div>';
    }
    return h+'</div>';
  }
  window.buildBag=function(){
    let s='';
    for(let r=0;r<4;r++)for(let c=0;c<4;c++){const idx=r*4+c,it=ITEMS[idx];
      s+=`<button class="slot${it&&it.id===bagSel?' sel':''}" data-slot="${it?it.id:''}" style="left:${SC[c]/BW*100}%;top:${SR[r]/BH*100}%;width:${SW[c]/BW*100}%;height:${SH[r]/BH*100}%">${it?`<img src="${isrc(it)}" alt="${it.n}">`:''}</button>`}
    $('#bag-body').innerHTML=`<div id="bag-info"></div><div id="bag-pack"><img src="assets/bag-ui.png?v=4" alt="">${s}</div>`;
    $('#bag-info').innerHTML=bagInfo(bagSel);
  };
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.slot');if(!b||!b.dataset.slot)return;bagSel=b.dataset.slot;
    document.querySelectorAll('.slot').forEach(s=>s.classList.toggle('sel',s===b));$('#bag-info').innerHTML=bagInfo(bagSel)});
  const bgmLabel=()=>{const l=$('#bgm-lbl');if(l)l.textContent='MUSIC: '+(window.KQBGM&&!KQBGM.isOn()?'OFF':'ON')};
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
    if(a==='hmap')go('worldmap');
    else if(a==='hbag')go('bag',buildBag);
    else if(a==='hstudy')go('skill',buildSkill);
    else if(a==='hset'){go('settings');bgmLabel()}
    else if(a==='hbgm'){if(window.KQBGM)KQBGM.toggle();bgmLabel()}
    else if(a==='hhome')go('home',homeEnter);
    else if(a==='hchar'){window.mkReturn='settings';go('make',mkStart)}
    else if(a==='hpro')go('pro',proStart);
    else if(a==='hbusan'&&window.BUSAN)BUSAN.replayCut();
    else if(a==='roomapply'){localStorage.setItem('kq.room',b.dataset.p);applyRoom();go('home',homeEnter)}
    else if(a==='roombasic'){localStorage.setItem('kq.room','0');applyRoom();go('home',homeEnter)}
  });
})();
