/* BUSAN ADVENTURE core: storage (kq.busan*), old-save migration, pixel icons, Korean TTS, modals, settings.
   Everything lives on window.BUSAN. Other files: busan-flow.js (map, stage phases, cutscene, ending), busan-games.js (10 mini games). */
(function(){
'use strict';
const B=window.BUSAN={};
const $=s=>document.querySelector(s);
B.stages=BUSAN_STAGES;
B.byId=id=>BUSAN_STAGES.find(s=>s.id===id);
B.idx=id=>BUSAN_STAGES.findIndex(s=>s.id===id);

/* ---------- storage: only kq.busan* keys, never a global clear ---------- */
const K={prog:'kq.busanProgress',stars:'kq.busanStars',stamps:'kq.busanStamps',inv:'kq.busanInventory',rev:'kq.busanReview',end:'kq.busanEndingUnlocked',last:'kq.busanLastStage',set:'kq.busanSettings',stat:'kq.busanStats',mig:'kq.busanMig'};
B.K=K;
const jget=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
B.jget=jget;B.jset=jset;
B.isDone=id=>!!jget(K.prog,{})[id];
B.starsOf=id=>+jget(K.stars,{})[id]||0;
B.starTotal=()=>BUSAN_STAGES.reduce((a,s)=>a+B.starsOf(s.id),0);
B.doneCount=()=>BUSAN_STAGES.filter(s=>B.isDone(s.id)).length;
B.stampCount=()=>Object.keys(jget(K.stamps,{})).length;
B.hasStamp=id=>!!jget(K.stamps,{})[id];
B.hasItem=id=>!!jget(K.inv,{})[id];
B.allDone=()=>B.doneCount()===BUSAN_STAGES.length;
/* stop i is open when it is the first one, already cleared (old saves keep their places) or the previous one is cleared */
B.isOpen=i=>!!window.KQ_DEMO||i===0||B.isDone(BUSAN_STAGES[i].id)||B.isDone(BUSAN_STAGES[i-1].id);
B.lastIdx=()=>{const i=B.idx(localStorage.getItem(K.last)||'');if(i>=0)return i;const n=BUSAN_STAGES.findIndex(s=>!B.isDone(s.id));return n<0?0:n};
B.titles=()=>BUSAN_TITLES.filter(t=>t.stamps?B.stampCount()>=t.stamps:B.starTotal()>=t.stars);
B.hasMarine=()=>B.hasItem('marine_blue');
B.hasPalette=()=>B.stampCount()>=7;
B.settings=()=>Object.assign({hideEn:false,hideRom:false,reduce:false,listenOrder:true,cutSeen:false},jget(K.set,{}));
B.setSetting=(k,v)=>{const s=B.settings();s[k]=v;jset(K.set,s);applyReduce()};
B.reduced=()=>B.settings().reduce||(typeof REDUCED!=='undefined'&&REDUCED);
function applyReduce(){const st=document.getElementById('stage');if(st)st.classList.toggle('bz-reduce',B.reduced())}
B.applyReduce=applyReduce;

/* ---------- migration: old 3-stop Busan route (index based) -> place ids ---------- */
function migrate(){
  if(localStorage.getItem(K.mig))return;
  const OLD=['busan_station','jagalchi','haeundae'];            // the old route order
  const unlock=+localStorage.getItem('kq.unlock.realbusan')||0;
  const old=OLD.map((id,i)=>({id,star:+localStorage.getItem('kq.star.realbusan.'+i)||0,hi:localStorage.getItem('kq.hi.realbusan.'+i),gr:localStorage.getItem('kq.grade.realbusan.'+i)}));
  const prog=jget(K.prog,{}),stars=jget(K.stars,{}),stamps=jget(K.stamps,{}),inv=jget(K.inv,{});
  old.forEach((o,i)=>{
    ['kq.star.realbusan.','kq.hi.realbusan.','kq.grade.realbusan.'].forEach(p=>localStorage.removeItem(p+i));
  });
  old.forEach((o,i)=>{
    const st=B.byId(o.id),ni=B.idx(o.id);if(!st)return;
    if(o.star)localStorage.setItem('kq.star.realbusan.'+ni,String(o.star));
    if(o.hi)localStorage.setItem('kq.hi.realbusan.'+ni,o.hi);
    if(o.gr)localStorage.setItem('kq.grade.realbusan.'+ni,o.gr);
    if(i<unlock){                                                  // cleared before: keep stage, stars, stamp and souvenirs
      prog[o.id]=1;stars[o.id]=Math.max(stars[o.id]||0,o.star||1);
      stamps[st.stampId]=stamps[st.stampId]||Date.now();
      [st.reward.item,st.reward.item2].filter(Boolean).forEach(it=>{inv[it]=inv[it]||Date.now()});
    }
  });
  jset(K.prog,prog);jset(K.stars,stars);jset(K.stamps,stamps);jset(K.inv,inv);
  localStorage.setItem(K.mig,'1');
}
migrate();

/* ---------- review notes: busanReview (+ the shared kq.review list) ---------- */
const today=()=>new Date().toISOString().slice(0,10);
B.noteResult=function(stage,item,ok){
  const rev=jget(K.rev,{}),k=item.ko;
  let e=rev[k];
  if(!ok){
    if(!e)e=rev[k]={region:'Busan',stage:stage.id,stop:stage.stop,ko:k,rom:item.romanization||item.rom||'',en:item.en,wrong:0,ok:false,last:''};
    e.wrong++;e.ok=false;e.last=today();
    try{addReview(k,e.rom,item.en)}catch(x){}
  }else if(e){e.ok=true;e.last=today()}
  jset(K.rev,rev);
};
B.reviewList=()=>Object.values(jget(K.rev,{}));
B.reviewOpen=stageId=>B.reviewList().filter(e=>!e.ok&&(!stageId||e.stage===stageId));

/* ---------- pixel icons (canvas, 16x16, auto navy outline; same technique as stationicons.js) ---------- */
const N='#0b1e4a',W='#ffffff',CR='#fff3d9',RD='#e0503c',OR='#f28c28',YL='#ffd23f',BL='#3f7fd0',LB='#9ccaf0',GN='#3a9a5a',BR='#8a5a30',GY='#9aa4b8',TL='#2f7a8a',PK='#f4a6c0',PU='#8a63c9',DK='#3a3a44',TN='#e0a040',SD='#f2d28a',LG='#b8d98a';
const ICONS={
 train:f=>{f(2,1,10,10,CR);f(3,2,8,4,LB);f(2,6,10,1,BL);f(3,8,2,2,YL);f(9,8,2,2,YL);f(3,11,3,2,GY);f(8,11,3,2,GY);f(0,13,14,1,BR)},
 hotteok:f=>{f(4,2,6,1,TN);f(2,3,10,1,TN);f(1,4,12,5,TN);f(2,9,10,1,TN);f(4,10,6,1,TN);f(4,4,2,1,CR);f(8,5,2,1,BR);f(5,7,2,1,BR);f(9,7,1,1,CR);f(3,5,1,1,BR)},
 fish:f=>{f(2,4,8,6,BL);f(1,5,10,4,BL);f(10,4,2,6,BL);f(12,3,1,8,BL);f(3,6,1,1,W);f(5,2,3,2,BL);f(3,8,6,1,LB)},
 house:f=>{f(0,6,5,7,PK);f(5,3,5,10,LB);f(10,7,4,6,YL);f(1,8,1,1,W);f(3,8,1,1,W);f(6,5,1,1,W);f(8,5,1,1,W);f(6,8,1,1,W);f(8,8,1,1,W);f(11,9,2,1,W);f(0,5,5,1,RD);f(5,2,5,1,BL);f(10,6,4,1,OR);f(6,10,3,3,BR)},
 cablecar:f=>{f(0,1,14,1,GY);f(6,2,2,2,GY);f(3,4,8,7,RD);f(4,5,6,3,LB);f(7,5,1,3,RD);f(3,11,8,1,DK);f(4,12,2,1,DK);f(8,12,2,1,DK)},
 keyring:f=>{f(6,1,4,1,GY);f(5,2,1,3,GY);f(10,2,1,3,GY);f(6,5,4,1,GY);f(7,6,2,2,GY);f(5,8,6,5,RD);f(6,9,4,3,PK);f(7,10,2,1,W)},
 doll:f=>{f(4,1,8,6,BR);f(3,1,2,2,BR);f(11,1,2,2,BR);f(5,3,2,2,N);f(9,3,2,2,N);f(7,5,2,1,DK);f(4,7,8,6,PK);f(3,8,1,3,BR);f(12,8,1,3,BR)},
 shopbag:f=>{f(2,4,12,10,RD);f(2,4,12,2,'#b83030');f(5,1,1,4,BR);f(10,1,1,4,BR);f(5,1,6,1,BR);f(6,8,4,3,W);f(7,9,2,1,RD)},
 bag:f=>{f(2,5,10,8,PK);f(4,1,1,4,BR);f(9,1,1,4,BR);f(4,1,6,1,BR);f(5,8,4,2,W);f(2,5,10,1,RD)},
 parasol:f=>{f(4,1,6,1,RD);f(2,2,10,1,RD);f(1,3,12,1,RD);f(5,1,1,3,W);f(8,1,1,3,W);f(6,4,2,8,BR);f(0,11,14,3,SD)},
 capsule:f=>{f(2,3,10,6,YL);f(3,4,3,3,LB);f(8,4,3,3,LB);f(2,9,10,1,DK);f(0,11,14,1,GY);f(0,10,1,3,GY);f(13,10,1,3,GY);f(6,0,2,3,GY)},
 lotus:f=>{f(6,2,2,8,PK);f(3,4,3,6,PK);f(8,4,3,6,PK);f(1,6,3,4,'#f7c6d9');f(10,6,3,4,'#f7c6d9');f(6,3,2,3,W);f(1,10,12,3,GN)},
 bridge:f=>{f(3,0,1,10,GY);f(10,0,1,10,GY);f(0,10,14,2,DK);f(0,5,3,1,GY);f(4,2,2,1,GY);f(5,3,2,1,GY);f(7,3,2,1,GY);f(8,2,2,1,GY);f(11,5,3,1,GY);f(1,9,1,1,YL);f(5,9,1,1,PK);f(8,9,1,1,LB);f(12,9,1,1,YL);f(0,12,14,2,BL)},
 eomuk:f=>{f(6,0,1,14,BR);f(4,1,5,3,SD);f(4,2,5,1,BR);f(4,5,5,3,SD);f(4,6,5,1,BR);f(4,9,5,3,SD);f(4,10,5,1,BR)},
 tteokbokki:f=>{f(1,7,12,6,CR);f(2,4,3,3,RD);f(6,3,3,4,RD);f(10,4,3,3,RD);f(4,6,3,2,OR);f(8,6,3,2,OR);f(2,9,10,2,RD)},
 gimbap:f=>{f(1,3,6,8,DK);f(2,4,4,6,W);f(3,5,2,1,RD);f(3,7,2,2,YL);f(8,5,5,8,DK);f(9,6,3,6,W);f(10,7,1,2,GN);f(10,10,1,1,OR)},
 bibimbap:f=>{f(2,8,12,4,W);f(3,9,10,3,'#8a8f98');f(3,5,10,4,CR);f(4,5,2,2,GN);f(6,5,2,2,OR);f(8,5,2,2,BR);f(10,5,2,2,GN);f(7,4,2,2,YL);f(7,4,1,1,W)},
 ramen:f=>{f(2,6,12,6,W);f(3,7,10,4,OR);f(4,6,8,2,YL);f(5,7,2,2,RD);f(9,7,2,2,GN);f(11,2,1,4,BR);f(12,2,1,4,BR)},
 bulgogi:f=>{f(1,8,14,4,GY);f(2,7,12,4,BR);f(4,6,3,2,DK);f(8,6,4,2,DK);f(5,8,2,1,CR);f(9,8,3,1,CR);f(7,5,2,2,GN)},
 water:f=>{f(4,2,8,1,W);f(4,3,8,9,LB);f(5,4,2,6,W);f(5,12,6,1,BL)},
 ddakji:f=>{f(1,1,14,14,RD);f(3,3,10,10,YL);f(5,5,6,6,RD);f(7,7,2,2,YL)},
 cup:f=>{f(4,4,8,9,W);f(4,4,8,1,GY);f(5,12,6,1,GY)},
 hotcup:f=>{f(4,5,8,8,W);f(4,5,8,2,BR);f(12,7,2,4,W);f(6,1,1,3,GY);f(9,2,1,3,GY)},
 icedcup:f=>{f(4,4,8,9,'#cfe6fa');f(5,6,3,3,W);f(8,9,3,3,W);f(9,0,1,6,RD)},
 togocup:f=>{f(4,3,8,2,DK);f(5,5,6,8,CR);f(5,8,6,3,BR)},
 icedcoffee:f=>{f(4,3,8,10,'#cfe6fa');f(4,6,8,7,BR);f(5,4,3,3,W);f(8,5,2,2,W);f(9,0,1,5,RD)},
 flower:f=>{f(7,8,2,6,GN);f(5,4,2,2,PK);f(9,4,2,2,PK);f(7,2,2,2,PK);f(7,6,2,2,PK);f(7,4,2,2,YL)},
 tree:f=>{f(7,9,2,5,BR);f(3,3,10,7,GN);f(5,1,6,3,GN)},
 sky:f=>{f(1,2,14,12,LB);f(3,8,10,4,W);f(5,6,5,3,W);f(11,4,2,2,YL)},
 wc:f=>{f(2,1,12,14,BL);f(4,3,2,2,W);f(4,6,3,6,W);f(10,3,2,2,W);f(9,6,4,6,W)},
 tshirt_r:f=>{f(1,3,4,4,RD);f(11,3,4,4,RD);f(4,2,8,11,RD);f(6,2,4,2,CR)},
 tshirt_b:f=>{f(1,3,4,4,BL);f(11,3,4,4,BL);f(4,2,8,11,BL);f(6,2,4,2,CR)},
 tshirt_k:f=>{f(1,3,4,4,DK);f(11,3,4,4,DK);f(4,2,8,11,DK);f(6,2,4,2,GY)},
 bench:f=>{f(1,3,14,2,SD);f(1,6,14,2,BR);f(1,9,14,2,BR);f(2,11,2,3,BR);f(12,11,2,3,BR)},
 bike:f=>{f(1,9,5,5,N);f(2,10,3,3,W);f(10,9,5,5,N);f(11,10,3,3,W);f(3,8,10,1,RD);f(7,5,1,4,RD);f(6,4,4,1,DK)},
 chicken:f=>{f(3,5,9,7,OR);f(4,4,7,1,OR);f(5,6,5,4,YL);f(11,10,3,2,W);f(13,9,1,1,W)},
 mat:f=>{f(1,6,14,8,RD);f(1,6,14,1,W);f(1,9,14,1,W);f(1,12,14,1,W)},
 card:f=>{f(1,3,14,10,BL);f(1,5,14,2,DK);f(3,9,4,1,W)},
 jeon:f=>{f(2,5,12,7,YL);f(3,6,10,5,OR);f(5,7,2,2,GN);f(9,8,2,2,RD)},
 badge:f=>{f(4,2,8,8,YL);f(5,3,6,6,OR);f(7,5,2,2,W);f(5,10,2,4,BL);f(9,10,2,4,BL)},
 bookmark:f=>{f(4,1,8,14,RD);f(7,11,2,4,CR)},
 book:f=>{f(2,3,12,10,BL);f(3,4,10,8,W);f(7,3,2,10,BL)},
 tcard:f=>{f(1,3,12,8,'#2b4a9a');f(1,4,12,2,YL);f(2,7,4,1,W);f(2,9,3,1,LB);f(9,7,3,3,OR)},
 passport:f=>{f(2,1,10,12,'#1d3f7a');f(3,2,8,10,'#2b4a9a');f(5,4,4,4,YL);f(6,5,2,2,'#1d3f7a');f(4,10,6,1,YL)},
 airticket:f=>{f(1,3,12,8,W);f(1,3,12,2,BL);f(3,6,5,1,GY);f(3,8,4,1,GY);f(9,6,3,4,LB);f(10,7,1,2,BL);f(0,6,1,2,N);f(13,6,1,2,N)},
 bill1:f=>{f(0,4,14,6,'#7fb6e8');f(1,5,12,4,'#cfe6fa');f(6,6,2,2,BL);f(2,6,1,2,BL);f(11,6,1,2,BL)},
 bill5:f=>{f(0,4,14,6,'#e8a060');f(1,5,12,4,'#fbe3b8');f(6,6,2,2,OR);f(2,6,1,2,OR);f(11,6,1,2,OR)},
 bill10:f=>{f(0,4,14,6,'#5aa86a');f(1,5,12,4,'#d4efd0');f(6,6,2,2,GN);f(2,6,1,2,GN);f(11,6,1,2,GN)},
 coffee:f=>{f(2,3,9,1,W);f(2,4,9,7,CR);f(3,5,7,4,BR);f(11,5,2,4,CR);f(3,11,7,1,GY);f(5,1,1,2,GY);f(7,0,1,3,GY)},
 latte:f=>{f(2,3,9,1,W);f(2,4,9,7,CR);f(3,5,7,4,'#d9b48a');f(5,6,3,1,CR);f(11,5,2,4,CR);f(3,11,7,1,GY)},
 juice:f=>{f(3,2,8,1,W);f(3,3,8,9,OR);f(4,4,2,6,'#ffd23f');f(10,0,1,5,GN);f(3,12,8,1,GY)},
 tea:f=>{f(2,5,9,1,W);f(2,6,9,5,GN);f(3,7,7,2,'#7fc88a');f(11,6,2,3,W);f(3,11,7,1,GY);f(5,2,1,3,GY);f(8,3,1,2,GY)},
 smoothie:f=>{f(3,1,8,1,W);f(4,2,6,10,PK);f(5,3,2,6,'#f7c6d9');f(7,0,1,3,RD);f(4,12,6,1,GY)},
 mandu:f=>{f(2,5,10,6,CR);f(3,4,8,1,CR);f(1,7,1,3,CR);f(12,7,1,3,CR);f(4,3,1,1,CR);f(6,2,1,2,CR);f(8,3,1,1,CR);f(3,6,8,1,SD)},
 squid:f=>{f(5,0,4,2,PK);f(4,2,6,6,PK);f(4,4,1,1,DK);f(9,4,1,1,DK);f(3,8,2,5,PK);f(6,8,2,6,PK);f(9,8,2,5,PK)},
 shrimp:f=>{f(4,1,6,2,OR);f(2,3,4,3,OR);f(2,6,4,4,OR);f(5,9,6,2,OR);f(10,7,3,3,OR);f(0,11,3,1,RD);f(3,4,1,1,DK);f(6,3,4,1,RD);f(7,5,3,1,RD)},
 octopus:f=>{f(3,1,8,6,PU);f(2,3,10,4,PU);f(5,4,1,1,W);f(8,4,1,1,W);f(1,7,2,6,PU);f(4,7,2,6,PU);f(8,7,2,6,PU);f(11,7,2,6,PU)},
 mackerel:f=>{f(1,5,11,5,TL);f(12,3,2,9,TL);f(3,2,5,3,TL);f(2,6,9,1,LB);f(3,7,6,1,DK);f(3,8,8,2,W);f(2,6,1,1,W)},
 crab:f=>{f(3,5,8,5,RD);f(0,2,3,4,RD);f(11,2,3,4,RD);f(1,2,1,2,N);f(12,2,1,2,N);f(4,3,1,2,W);f(9,3,1,2,W);f(2,10,2,2,RD);f(5,10,2,2,RD);f(8,10,2,2,RD);f(11,10,2,2,RD)},
 tube:f=>{f(3,1,8,1,RD);f(1,2,12,1,RD);f(0,3,3,8,RD);f(11,3,3,8,RD);f(1,11,12,1,RD);f(3,12,8,1,RD);f(3,3,1,1,W);f(2,5,1,2,W);f(11,5,1,2,W);f(10,3,1,1,W);f(5,5,4,4,LB)},
 towel:f=>{f(2,2,10,9,LB);f(2,4,10,1,W);f(2,7,10,1,W);f(2,11,10,2,CR);f(3,12,1,1,LB);f(5,12,1,1,LB);f(7,12,1,1,LB);f(9,12,1,1,LB)},
 mat:f=>{f(0,3,14,9,YL);f(0,5,14,1,RD);f(0,8,14,1,RD);f(3,3,1,9,OR);f(7,3,1,9,OR);f(11,3,1,9,OR)},
 glasses:f=>{f(0,5,6,5,DK);f(8,5,6,5,DK);f(6,6,2,1,DK);f(1,6,2,1,LB);f(9,6,2,1,LB)},
 hat:f=>{f(4,3,6,4,SD);f(0,7,14,3,SD);f(4,6,6,1,RD);f(2,9,10,1,TN)},
 shirt:(f,c)=>{c=c||BL;f(0,2,3,4,c);f(11,2,3,4,c);f(3,2,8,11,c);f(5,2,4,2,CR)},
 suitcase:f=>{f(1,4,12,9,TL);f(5,1,4,3,BR);f(1,7,12,1,DK);f(3,5,1,7,LB);f(10,5,1,7,LB)},
 sign:f=>{f(1,1,12,6,YL);f(2,2,10,4,CR);f(3,3,6,1,BL);f(3,5,8,1,BL);f(6,7,2,6,BR);f(2,12,10,1,GY)},
 ticket:f=>{f(1,3,12,8,CR);f(0,6,1,2,N);f(13,6,1,2,N);f(3,5,5,1,BL);f(3,7,7,1,GY);f(3,9,4,1,GY);f(10,4,2,6,OR)},
 ticket2:f=>{f(1,3,12,8,LB);f(0,6,1,2,N);f(13,6,1,2,N);f(3,5,5,1,BL);f(3,7,7,1,W);f(3,9,4,1,W);f(10,4,2,6,YL)},
 postcard:f=>{f(1,2,12,10,CR);f(2,3,10,5,LB);f(2,6,3,2,PK);f(5,5,3,3,YL);f(8,6,4,2,GN);f(3,9,5,1,GY);f(3,10,4,1,GY);f(10,9,2,2,RD)},
 postcard2:f=>{f(1,2,12,10,CR);f(2,3,10,5,'#7fb6e8');f(2,6,10,2,BL);f(4,4,3,2,RD);f(3,9,5,1,GY);f(3,10,4,1,GY);f(10,9,2,2,RD)},
 swatch:f=>{f(1,1,12,12,'#1d4f9c');f(2,2,10,3,'#2f6fd0');f(2,9,10,3,'#143a78')},
 card:f=>{f(1,2,12,10,LB);f(2,3,10,8,W);f(3,4,6,1,BL);f(3,6,8,1,GY);f(3,8,5,1,GY);f(9,8,2,2,OR)},
 photo:f=>{f(0,1,14,12,W);f(1,2,12,8,LB);f(9,3,2,2,YL);f(1,8,12,2,SD);f(5,5,2,3,RD);f(5,4,2,1,DK)},
 lantern:f=>{f(6,0,2,2,BR);f(3,2,8,1,RD);f(2,3,10,8,RD);f(4,4,6,6,YL);f(6,4,2,6,OR);f(3,11,8,1,RD);f(6,12,2,2,PK)},
 lighthouse:f=>{f(5,0,4,2,RD);f(4,2,6,2,YL);f(4,4,6,7,W);f(4,6,6,1,RD);f(4,9,6,1,RD);f(3,11,8,3,GY)},
 nocam:f=>{f(2,4,10,7,DK);f(5,2,4,2,DK);f(4,6,6,3,LB);for(let i=0;i<12;i++)f(1+i,1+i,2,1,RD)},
 noenter:f=>{f(3,1,8,12,RD);f(1,3,12,8,RD);f(2,2,10,10,RD);f(3,6,8,2,W)},
 shh:f=>{f(2,1,10,12,YL);f(4,5,2,2,DK);f(8,5,2,2,DK);f(5,9,4,1,DK);f(6,7,2,5,PK);f(6,7,2,1,RD)},
 shoe:f=>{f(2,4,4,3,BR);f(2,7,11,3,BR);f(1,10,13,2,DK);f(3,5,2,1,CR);f(7,7,1,1,CR);f(9,7,1,1,CR)},
 bin:f=>{f(2,2,10,1,DK);f(5,1,4,1,DK);f(3,3,8,10,GY);f(5,5,1,6,DK);f(8,5,1,6,DK)},
 arrowin:f=>{f(0,1,14,12,GN);f(2,6,7,2,W);f(8,4,1,6,W);f(9,5,1,4,W);f(10,6,1,2,W)},
 arrowout:f=>{f(0,1,14,12,RD);f(5,6,7,2,W);f(5,4,1,6,W);f(4,5,1,4,W);f(3,6,1,2,W)},
 lock:f=>{f(3,6,8,7,YL);f(4,2,1,5,GY);f(9,2,1,5,GY);f(4,2,6,1,GY);f(6,8,2,3,DK)},
 check:f=>{f(0,1,14,12,GN);f(3,7,2,2,W);f(5,8,2,2,W);f(7,6,2,2,W);f(9,4,2,2,W);f(11,3,1,2,W)},
 star:f=>{f(6,0,2,3,YL);f(5,3,4,2,YL);f(0,5,14,3,YL);f(2,8,10,2,YL);f(1,10,4,3,YL);f(9,10,4,3,YL);f(6,8,2,2,YL)},
 coin:f=>{f(3,1,8,12,YL);f(1,3,12,8,YL);f(6,3,2,8,TN);f(4,5,6,1,TN);f(4,8,6,1,TN)},
 camera:f=>{f(1,4,12,8,DK);f(4,2,4,2,DK);f(4,6,6,4,LB);f(5,7,4,2,BL);f(10,5,2,1,YL)},
 sun:f=>{f(4,2,6,10,YL);f(2,4,10,6,YL);f(6,0,2,2,OR);f(6,12,2,2,OR);f(0,6,2,2,OR);f(12,6,2,2,OR)}
};
B.icons=ICONS;
const iconCache={};
B.icon=function(name,color,size){
  const key=name+'|'+(color||'');if(iconCache[key])return iconCache[key];
  if(BUSAN_ASSETS.icons[name])return BUSAN_ASSETS.icons[name];         // replaceable art: a file path wins
  const fn=ICONS[name]||ICONS.star;
  const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
  const f=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x+1,y+1,w,h)};
  fn(f,color);
  const d=g.getImageData(0,0,16,16),a=d.data,out=g.createImageData(16,16),o=out.data;
  const op=(x,y)=>x>=0&&y>=0&&x<16&&y<16&&a[(y*16+x)*4+3]>0;
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){const i=(y*16+x)*4;
    if(a[i+3]>0){o[i]=a[i];o[i+1]=a[i+1];o[i+2]=a[i+2];o[i+3]=255}
    else if(op(x-1,y)||op(x+1,y)||op(x,y-1)||op(x,y+1)){o[i]=11;o[i+1]=30;o[i+2]=74;o[i+3]=255}}
  g.putImageData(out,0,0);return iconCache[key]=c.toDataURL();
};
B.ico=(name,px,cls,color)=>`<img class="bzic ${cls||''}" src="${B.icon(name,color)}" width="${px||40}" height="${px||40}" alt="">`;
B.stampIcon=st=>B.icon(st.stampIcon);

/* ---------- Korean TTS: ko-KR, 0.85 normal / 0.65 slow, always stops the previous voice ---------- */
let koVoice=null;
function pickVoice(){try{koVoice=speechSynthesis.getVoices().find(v=>/^ko/i.test(v.lang))||null}catch(e){}}
try{pickVoice();speechSynthesis.addEventListener('voiceschanged',pickVoice)}catch(e){}
B.hasVoice=()=>{pickVoice();return !!koVoice};
B.say=function(text,slow){
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='ko-KR';u.rate=slow?0.65:0.85;if(koVoice)u.voice=koVoice;speechSynthesis.speak(u)}catch(e){}
};
B.hush=()=>{try{speechSynthesis.cancel()}catch(e){}};

/* ---------- small DOM helpers ---------- */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
B.esc=esc;
B.stars=(n,max)=>'<span class="bz-st">'+'★'.repeat(n)+'<u>'+'★'.repeat((max||3)-n)+'</u></span>';
B.heroSrc=kind=>{const g=HK();return `assets/${MATE[g].img[kind||'']}.png?v=1`};
B.heroWalk=(dir,n)=>{const g=HK();const R={down:[1,0,2,0],right:[15,3,12,3],up:[5,4,6,4],left:g==='m'?[9,8,10,8]:[9,8,7,8]};return `assets/hero-${g}-${R[dir][n%4]}.png?v=6`};
B.heroStand=dir=>{const S={down:0,right:3,up:4,left:8};return `assets/hero-${HK()}-${S[dir||'down']}.png?v=6`};
B.shuffle=a=>shuffle(a);
B.pick=a=>a[Math.floor(Math.random()*a.length)];
B.ko=n=>{ // native Korean count words
  return ['','한','두','세','네','다섯','여섯'][n]||String(n);
};
B.koRom=n=>['','han','du','se','ne','daseot','yeoseot'][n]||String(n);
B.koNum=n=>['','하나','둘','셋','넷','다섯','여섯'][n]||String(n);
/* Sino-Korean money, e.g. 13000 -> 만 삼천 */
B.sino=function(n){
  const D=['','일','이','삼','사','오','육','칠','팔','구'],U=['','십','백','천'];
  const part=x=>{let s='';[3,2,1,0].forEach(p=>{const d=Math.floor(x/10**p)%10;if(d)s+=(d===1&&p>0?'':D[d])+U[p]});return s};
  const man=Math.floor(n/10000),rest=n%10000;let s='';
  if(man)s+=(man===1?'':part(man))+'만';
  if(rest)s+=(s?' ':'')+part(rest);
  return s||'영';
};
B.sinoRom=function(n){
  const D=['','il','i','sam','sa','o','yuk','chil','pal','gu'],U=['','sip','baek','cheon'];
  const part=x=>{const a=[];[3,2,1,0].forEach(p=>{const d=Math.floor(x/10**p)%10;if(d)a.push((d===1&&p>0?'':D[d])+U[p])});return a.join(' ')};
  const man=Math.floor(n/10000),rest=n%10000,a=[];
  if(man)a.push((man===1?'':part(man)+' ')+'man');
  if(rest)a.push(part(rest));
  return a.join(' ')||'yeong';
};

/* ---------- modal + toast (appended to #stage so they scale with it) ---------- */
function ensureModal(){
  let m=document.getElementById('bmodal');
  if(!m){m=document.createElement('div');m.id='bmodal';m.className='confirm';m.innerHTML='<div class="bm-box" role="dialog" aria-modal="true"></div>';document.getElementById('stage').insertBefore(m,document.getElementById('tr'))}
  return m;
}
B.modal=function(html,cls){const m=ensureModal();const bx=m.firstChild;bx.className='bm-box '+(cls||'');bx.innerHTML=html;bx.scrollTop=0;m.classList.add('on');return bx};
B.closeModal=()=>{const m=document.getElementById('bmodal');if(m)m.classList.remove('on')};
B.modalOpen=()=>{const m=document.getElementById('bmodal');return !!(m&&m.classList.contains('on'))};
let toastT=0;
B.toast=function(txt){
  let t=document.getElementById('bztoast');
  if(!t){t=document.createElement('div');t.id='bztoast';document.getElementById('stage').insertBefore(t,document.getElementById('tr'))}
  t.textContent=txt;t.classList.remove('on');void t.offsetWidth;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2200);
};
applyReduce();
})();
