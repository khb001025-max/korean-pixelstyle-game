/* First-visit tutorial: runs once when the player first reaches the home screen (and from SETTINGS > REPLAY TUTORIAL).
   A dimmed spotlight + pointing hand highlights each feature; the tour visits STUDY, TRAVEL MODE and BAG, and only points at SETTINGS. */
(function(){
  const stg=document.getElementById('stage');
  const css=document.createElement('style');
  css.textContent=`
#tut{position:absolute;inset:0;z-index:9000;display:none;touch-action:none}
#tut.on{display:block}
#tut .spot{position:absolute;border-radius:16px;box-shadow:0 0 0 3px #ff7a00,0 0 0 4000px rgba(11,30,74,.58);pointer-events:none;transition:all .35s}
#tut .spot.none{left:50%;top:50%;width:0;height:0;border-radius:0;box-shadow:0 0 0 4000px rgba(11,30,74,.58)}
#tut .hand{position:absolute;width:34px;height:48px;pointer-events:none;animation:tuthand .7s ease-in-out infinite alternate;transition:left .35s,top .35s}
#tut .hand img{width:100%;height:100%;display:block;image-rendering:pixelated;filter:drop-shadow(3px 3px 0 rgba(11,30,74,.45))}
@keyframes tuthand{from{transform:translateY(0)}to{transform:translateY(-12px)}}
#tut .box{position:absolute;left:29px;width:392px;background:linear-gradient(#fffdf2,#fff2cf);padding:24px 18px 14px;display:flex;flex-direction:column;gap:12px;color:#0b1e4a;border-radius:0;
  box-shadow:0 -4px 0 0 #0b1e4a,0 4px 0 0 #0b1e4a,-4px 0 0 0 #0b1e4a,4px 0 0 0 #0b1e4a,0 10px 0 0 #0b1e4a,inset 0 4px 0 0 #fff,inset 0 -5px 0 0 #ecd08c,inset 4px 0 0 0 #fffdf2,inset -4px 0 0 0 #f0d9a0}
#tut .box::after{content:"KOREAN GUIDE";position:absolute;left:14px;top:-17px;font-family:var(--f-en);font-size:9px;letter-spacing:1px;color:#fff;background:#ff7a00;padding:6px 10px 5px;text-shadow:1px 1px 0 #0b1e4a;
  box-shadow:0 -3px 0 0 #0b1e4a,0 3px 0 0 #0b1e4a,-3px 0 0 0 #0b1e4a,3px 0 0 0 #0b1e4a,inset 0 3px 0 0 #ffa347,inset 0 -3px 0 0 #c85a00}
#tut .tt{font-family:var(--f-sans);font-weight:800;font-size:18px;line-height:1.55;word-break:keep-all;text-shadow:1px 1px 0 rgba(255,255,255,.8)}
#tut .tt b{color:#d8570a}
#tut .dots{font-family:var(--f-en);font-size:9px;color:#6b7390;letter-spacing:1px}
#tut .row{border-top:3px dotted #d9bd7a;padding-top:10px}
#tut .box.top{top:84px}#tut .box.bottom{bottom:26px}
#tut .row{display:flex;align-items:center;justify-content:space-between;gap:10px}
#tut .skip{background:none;border:0;color:#6b7390;font-family:var(--f-sans);font-weight:800;font-size:14px;text-decoration:underline;cursor:pointer}
#tut .btn{font-size:12px;padding:10px 16px}
`;
  document.head.appendChild(css);
  const el=document.createElement('div');el.id='tut';
  el.innerHTML='<div class="spot none"></div><div class="hand"><img src="assets/hand.png?v=1" alt=""></div><div class="box bottom"><div class="tt"></div><div class="row"><button class="skip" type="button">SKIP</button><span class="dots"></span><button class="btn" type="button">NEXT ▶</button></div></div>';
  stg.appendChild(el);
  const spot=el.querySelector('.spot'),hand=el.querySelector('.hand'),box=el.querySelector('.box'),tt=el.querySelector('.tt'),dots=el.querySelector('.dots'),nx=el.querySelector('.btn'),sk=el.querySelector('.skip');

  const STEPS=[
    {s:'home',pos:'top',t:'Welcome! 🎉<br>Let\'s have a fun day in Korea!'},
    {s:'home',pos:'top',t:'This is the home where we\'ll stay.<br>You can swap in different interior packs to restyle your home.',target:'#home-room'},
    {s:'home',pos:'top',t:'There are lots of features at the bottom right.<br>In <b>STUDY</b> mode, you can play all kinds of Korean games.',target:'[data-act=hstudy]',hand:'left',go:()=>go('skill',buildSkill),goS:'skill'},
    {s:'skill',pos:'bottom',t:'Enjoy Korean games that fit your level!',target:'#skilllist .sk:nth-child(-n+3)',span:'#skilllist .sk:nth-child(1)|#skilllist .sk:nth-child(3)',hand:'in'},
    {s:'skill',pos:'bottom',t:'In <b>TRAVEL MODE</b>, you\'ll learn everyday travel conversation.<br>Explore the many cities of Korea!',target:'#skilllist .sk:nth-child(4)',hand:'in',go:()=>go('home',homeEnter),goS:'home'},
    {s:'home',pos:'top',t:'Let\'s open the bag at the bottom.',target:'[data-act=hbag]',hand:'left',go:()=>go('bag',buildBag),goS:'bag'},
    {s:'bag',pos:'bottom',t:'Your <b>PASSPORT</b> collects a stamp from every city you visit.',target:'.slot[data-slot=passport]',hand:'below'},
    {s:'bag',pos:'bottom',t:'The <b>REVIEW NOTE</b> keeps the words you missed, so you can practice them again.',target:'.slot[data-slot=review]',hand:'below',go:()=>go('home',homeEnter),goS:'home'},
    {s:'home',pos:'top',t:'In <b>SETTINGS</b>, you can change your character or replay the prologue.',target:'[data-act=hset]',hand:'left'},
    {s:'home',pos:'top',t:'Now let\'s have fun studying Korean! 🇰🇷',last:true}
  ];
  let i=0,running=false,busy=false;
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  async function waitScreen(id){for(let k=0;k<60;k++){if(screen===id&&!trBusy)return;await sleep(100)}await sleep(150)}
  function place(st){
    box.className='box '+st.pos;
    tt.innerHTML=st.t;dots.textContent=(i+1)+' / '+STEPS.length;
    nx.textContent=st.last?'LET\'S GO! ▶':'NEXT ▶';sk.style.visibility=st.last?'hidden':'visible';
    const k=stg.getBoundingClientRect().width/stg.offsetWidth;
    let r=null;
    if(st.target){
      const a=document.querySelector(st.target);
      if(a){
        r=a.getBoundingClientRect();
        if(st.span){const [p,q]=st.span.split('|'),b=document.querySelector(p).getBoundingClientRect(),c=document.querySelector(q).getBoundingClientRect();
          r={left:b.left,top:b.top,right:c.right,bottom:c.bottom,width:c.right-b.left,height:c.bottom-b.top}}
      }
    }
    if(r){
      const sr=stg.getBoundingClientRect(),x=(r.left-sr.left)/k,y=(r.top-sr.top)/k,w=r.width/k,h=r.height/k,pad=6;
      spot.className='spot';spot.style.cssText=`left:${x-pad}px;top:${y-pad}px;width:${w+pad*2}px;height:${h+pad*2}px`;
      hand.style.display='block';
      const im=hand.firstChild;im.style.transform='';
      if(st.hand==='left'){im.style.transform='rotate(90deg)';hand.style.left=(x-pad-30)+'px';hand.style.top=(y+h/2-24)+'px'}
      else if(st.hand==='in'){hand.style.left=(x+w-60)+'px';hand.style.top=(y+h-30)+'px'}
      else{hand.style.left=(x+w/2-14)+'px';hand.style.top=(y+h+pad)+'px'}
    }else{spot.className='spot none';spot.removeAttribute('style');hand.style.display='none'}
  }
  async function show(n){
    i=n;const st=STEPS[i];
    if(screen!==st.s||trBusy)await waitScreen(st.s);
    await sleep(250);
    el.classList.add('on');place(st);
  }
  async function next(){
    if(busy)return;busy=true;
    const st=STEPS[i];
    if(st.last){finish();busy=false;return}
    if(st.go){el.classList.remove('on');st.go();await waitScreen(st.goS);await sleep(200)}
    await show(i+1);busy=false;
  }
  async function finish(){
    el.classList.remove('on');running=false;ls('kq.tut','1');
    if(screen!=='home'){await waitScreen(screen);go('home',homeEnter)}
  }
  nx.onclick=next;
  sk.onclick=()=>{if(busy)return;finish()};
  async function start(){
    if(running)return;running=true;busy=true;
    await waitScreen('home');await sleep(500);
    await show(0);busy=false;
  }
  window.startTutorial=start;
  /* first arrival at home */
  const he=window.homeEnter;
  window.homeEnter=function(){he.apply(this,arguments);if(!ls('kq.tut')&&ls('kq.made')&&!running)start()};
  document.addEventListener('click',e=>{const b=e.target.closest('[data-act=htut]');if(b){try{localStorage.removeItem('kq.tut')}catch(_){}go('home',homeEnter)}});
})();
