/* Walkable street: the hero walks on the pavement (arrow keys or tap) while the passerby strolls */
(function(){
  const $=s=>document.querySelector(s);
  const FR={down:{w:[1,0,2,0],s:0},right:{w:[15,3,12,3],s:3},up:{w:[5,4,6,4],s:4},left:{w:[9,8,7,8],s:8}};
  const FRM=Object.assign({},FR,{left:{w:[9,8,10,8],s:8}});
  const KEY={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'};
  const keys=new Set(),W=450,HW=64,Y0=332,Y1=372,SPEED=120;
  let on=false,x=60,y=356,dir='down',t=0,last=0,cur='',tgt=null,nx=300,nd=-1,raf=0;
  const hero=()=>$('#st-hero'),himg=()=>$('#st-heroimg'),npc=()=>$('#st-npc');
  function frame(n){const k=HK()+n;if(k!==cur){cur=k;himg().src='assets/hero-'+HK()+'-'+n+'.png?v=6'}}
  function place(){hero().style.transform=`translate(${Math.round(x-HW/2)}px,${Math.round(y-104)}px)`;
    npc().style.transform=`translate(${Math.round(nx-HW/2)}px,${Math.round(362-104)}px)`;
    npc().firstChild.style.transform=nd>0?'scaleX(-1)':''}
  function loop(ts){
    if(!on)return;raf=requestAnimationFrame(loop);
    const dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;
    let dx=0,dy=0;
    if(keys.size){tgt=null;if(keys.has('left'))dx--;if(keys.has('right'))dx++;if(keys.has('up'))dy--;if(keys.has('down'))dy++}
    else if(tgt){const ex=tgt.x-x,ey=tgt.y-y;if(Math.hypot(ex,ey)<4)tgt=null;else{dx=ex;dy=ey}}
    const g=HK().endsWith('m')?'m':'f';
    if(dx||dy){const n=Math.hypot(dx,dy);x+=dx/n*SPEED*dt;y+=dy/n*SPEED*dt;
      dir=Math.abs(dx)>Math.abs(dy)*.8?(dx<0?'left':'right'):(dy<0?'up':'down');t+=dt}
    else t=0;
    x=Math.max(HW/2,Math.min(W-HW/2,x));y=Math.max(Y0,Math.min(Y1,y));
    const f=(g==='m'?FRM:FR)[dir];
    frame(dx||dy?f.w[Math.floor(t/.18)%f.w.length]:f.s);
    nx+=nd*22*dt;if(nx<230){nx=230;nd=1}if(nx>400){nx=400;nd=-1}
    window.streetPos={x:x,y:y};place();
  }
  window.streetOn=function(v){
    on=v;cancelAnimationFrame(raf);keys.clear();tgt=null;
    if(!v)return;
    const s=$('#street');if(!s.dataset.ready){s.dataset.ready='1';
      s.innerHTML='<div id="st-npc"><img id="st-npcimg" alt=""></div><div id="st-hero"><img id="st-heroimg" alt=""></div><div id="stkeys">← ↑ ↓ → WALK</div>';
      s.addEventListener('pointerdown',e=>{const r=s.getBoundingClientRect(),k=W/r.width;tgt={x:(e.clientX-r.left)*k,y:Math.max(Y0,Math.min(Y1,(e.clientY-r.top)*k))}})}
    $('#st-npcimg').src=$('#npcimg').getAttribute('src');
    x=60;y=356;dir='right';cur='';last=0;raf=requestAnimationFrame(loop);
  };
  addEventListener('keydown',e=>{const d=KEY[e.key];if(!d||!on||screen!=='talk')return;e.preventDefault();keys.add(d)});
  addEventListener('keyup',e=>{const d=KEY[e.key];if(d)keys.delete(d)});
  addEventListener('blur',()=>keys.clear());
})();
window.TALKBG={'인천공항':'airport','명동':'myeongdong','홍대':'hongdae','경복궁':'gyeongbok','이태원':'itaewon2','여의도 한강공원':'hangang','코엑스':'coex','강남역':'gangnam','남산':'namsan','북촌 한옥마을':'bukchon','협재해수욕장':'jeju-hyeopjae','동문시장':'jeju-dongmun'};

/* ===== Street quest: follow the directions on foot ===== */
(function(){
  const $=s=>document.querySelector(s);
  const SHOPS=[{x:41,k:'미용실',r:'miyongsil',e:'hair salon'},{x:145,k:'약국',r:'yakguk',e:'pharmacy'},{x:199,k:'편의점',r:'pyeonuijeom',e:'convenience store'},{x:260,k:'카페',r:'kape',e:'cafe'},{x:421,k:'지하철역',r:'jihacheolyeok',e:'subway station'}];
  const STEPS=[
    {x:199,mark:'편의점',npc:['편의점까지 쭉 가세요.','pyeonuijeomkkaji jjuk gaseyo.','Go straight to the convenience store.'],goal:'Walk to the convenience store (편의점).'},
    {x:420,mark:'지하철역',npc:['여기서 오른쪽으로 가세요!','yeogiseo oreunjjogeuro gaseyo!','Turn right from here!'],goal:'Turn right and walk to the subway station (지하철역).'}
  ];
  let q=null,raf=0,zone=-1;
  function say(n){const b=$('#bubble');b.querySelector('.ko').textContent=n[0];b.querySelector('.rm').textContent=n[1];b.querySelector('.en').textContent=n[2];speak(n[0])}
  function mark(st){const s=$('#street');let m=$('#stmark');if(!m){m=document.createElement('div');m.id='stmark';s.appendChild(m)}
    m.textContent='▼ '+st.mark;m.style.left=Math.max(40,Math.min(410,st.x))+'px';m.style.display='block'}
  function tip(t){let e=$('#sttip');if(!e){e=document.createElement('div');e.id='sttip';$('#street').appendChild(e)}
    if(!t){e.style.display='none';return}const p=window.streetPos||{x:0,y:356};e.textContent=t;e.style.display='block';
    e.style.left=Math.max(60,Math.min(390,p.x))+'px';e.style.top=(p.y-130)+'px'}
  function setStep(i){q.i=i;const st=STEPS[i];say(st.npc);$('#goal span').textContent=st.goal;mark(st);
    $('#talkprog').textContent=`WALK ${i+1}/${STEPS.length}`}
  function tick(){
    if(!q)return;raf=requestAnimationFrame(tick);
    const p=window.streetPos;if(!p)return;
    let z=-1;SHOPS.forEach((s,i)=>{if(Math.abs(p.x-s.x)<28)z=i});
    if(z!==zone){zone=z;if(z>=0){tip(q&&q.i===0&&SHOPS[z].x!==199?`This is the ${SHOPS[z].e}. Look for the convenience store!`:`${SHOPS[z].k} · ${SHOPS[z].r} = ${SHOPS[z].e}`);speak(SHOPS[z].k)}else tip(null)}
    const st=STEPS[q.i];
    if(Math.abs(p.x-st.x)<22&&!q.busy){
      if(q.i<STEPS.length-1){q.busy=1;$('#talkfb').textContent=`✔ ${SHOPS[2].k}!`;setTimeout(()=>{if(!q)return;$('#talkfb').textContent='';q.busy=0;setStep(q.i+1)},900)}
      else{q.busy=1;const d=q.done;$('#stmark').style.display='none';$('#goal span').textContent='You found the subway station!  감사합니다!';$('#talkfb').textContent='✔ Thank you! · gamsahamnida';speak('감사합니다');q=null;cancelAnimationFrame(raf);tip(null);setTimeout(d,1500)}
    }
  }
  window.streetQuest=function(done){
    q={i:0,done:done,busy:0};zone=-1;$('#choices').innerHTML='';$('#talknext').style.display='none';$('#talkfb').textContent='';
    setStep(0);cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);
  };
  const off=window.streetOn;window.streetOn=function(v){if(!v){q=null;cancelAnimationFrame(raf);const m=$('#stmark');if(m)m.style.display='none';tip(null)}off(v)};
})();

/* Locked region pins on the Korea map */
(function(){
  const wm=document.getElementById('s-worldmap');if(!wm)return;
  let t=0;
  wm.addEventListener('click',e=>{
    const b=e.target.closest('.lockpin');if(!b)return;
    let n=document.getElementById('wm-toast');
    if(!n){n=document.createElement('div');n.id='wm-toast';wm.appendChild(n)}
    n.textContent='🔒 This map is not open yet.';n.classList.remove('on');void n.offsetWidth;n.classList.add('on');
    clearTimeout(t);t=setTimeout(()=>n.classList.remove('on'),2200);
  });
})();
