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
    place();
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
window.TALKBG={'인천공항':'airport','명동':'myeongdong','홍대':'hongdae','경복궁':'gyeongbok','이태원':'itaewon'};
