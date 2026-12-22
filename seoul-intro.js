/* TRAVEL SEOUL — stage intro screen (same composition as the Busan stage intro):
   background + my avatar (walks in) + NPC + card (STOP no., name, romanization, situation, mission, START). */
(function(){
'use strict';
const S=window.SEOUL,B=window.BUSAN;if(!S||!B)return;
const esc=B.esc;
const INFO=[
 {rom:'Incheon-gonghang',sit:'You just landed in Korea. Before you head into the city, you need a transport card for the subway and buses.'},
 {rom:'Hongdae',sit:'Hongdae is full of young people, music and restaurants. You are hungry, so you stop at a Korean restaurant.'},
 {rom:'Myeong-dong',sit:'Myeongdong is a busy shopping street with food stalls and souvenir shops. Find a gift to bring home.'},
 {rom:'Gyeongbokgung',sit:'You are at the grand royal palace of Seoul. Buy a ticket at the gate, and find the restroom before you go in.'},
 {rom:'Itaewon',sit:'Itaewon has cafes from all over the world. It is a warm day, so you step into a cafe for a drink.'},
 {rom:'Bukchon Hanok-maeul',sit:'Narrow lanes, tiled roofs and traditional hanok houses. A local is nearby, so ask about the village and take photos.'},
 {rom:'Jutaekga',sit:'You walked into a quiet residential street and lost your way. Ask for directions to find the subway station.'},
 {rom:'Gwangjang Sijang',sit:'Gwangjang Market is famous for its street food. Everything smells delicious, so pick your favorites.'},
 {rom:'Dongdaemun',sit:'Dongdaemun is a giant fashion district that never sleeps. Ask the shop owner to help you find an outfit.'},
 {rom:'Namsan',sit:'Namsan Seoul Tower stands on top of the mountain. Buy a cable car ticket and ride up for the view.'},
 {rom:'Koekseu',sit:'COEX is a huge mall with a famous library inside. You do not know the way, so ask someone for help.'},
 {rom:'Gangnam-yeok',sit:'It is evening at Gangnam Station. Your friend is coming, so decide where and when to meet.'},
 {rom:'Yeouido Hangang Gongwon',sit:'Han River Park is perfect for a picnic. Your chicken delivery is on its way, so meet your friend by the river.'}
];
const INFO_JEJU=[
 {rom:'Jeju-gonghang',sit:'You just landed on Jeju Island. To explore the island by car, check in at the rental car counter.'},
 {rom:'Dongmun Sijang',sit:'Dongmun Market is full of tangerines and snacks. Taste, ask about prices, and shop within your budget.'},
 {rom:'Seongsan Ilchulbong',sit:'This giant crater rises from the sea and is famous for its sunrise. Plan your climb to catch the sunrise.'},
 {rom:'Udo',sit:'Udo is a small island a short ferry ride away. Buy a ferry ticket, then ride around the island by bicycle.'},
 {rom:'Seongeup Minsokchon',sit:'In this folk village, people still live in traditional Jeju houses. Learn why the houses have stone walls, then build one.'},
 {rom:'Cheonjiyeon Pokpo',sit:'A beautiful waterfall hides in a green valley. Take the perfect photo with the waterfall.'},
 {rom:'Jungmun Jusangjeolli',sit:'Tall stone columns line the coast, shaped by lava long ago. Learn how the volcanic cliffs were made.'},
 {rom:'Hyeopjae Haesuyokjang',sit:'Clear blue water and soft white sand. Meet a haenyeo, a Jeju sea woman, and help sort her catch.'}
];
const JBG={'협재해수욕장':'assets/bg-jeju-hyeopjae.webp','동문시장':'assets/bg-jeju-dongmun.webp','성산일출봉':'assets/bg-jeju-seongsan.webp','우도':'assets/bg-jeju-udo.webp','성읍민속촌':'assets/bg-jeju-seongeup.webp','천지연폭포':'assets/bg-jeju-cheonjiyeon.webp'};
trBefore();
function trBefore(){
  const tr=document.getElementById('tr');
  tr.insertAdjacentHTML('beforebegin',`
<section class="screen" id="s-sintro">
  <div id="si-bg"></div><div id="si-tint"></div>
  <div id="si-top"><button class="btn small" data-si="exit" aria-label="Back to the Seoul map">◀ MAP</button><b id="si-ttl"></b><span id="si-prog"></span></div>
  <div id="si-scene"><div id="si-props"></div><div id="si-npc"><img alt=""></div><div id="si-hero"><img alt=""></div></div>
  <div id="si-body"></div>
</section>`);
}
let iv=null,tm=null,tm2=null;
function stopAnim(){clearInterval(iv);clearTimeout(tm);clearTimeout(tm2);iv=tm=tm2=null}
S.intro=function(li){
  const jeju=curMode==='realjeju',M=MODES[curMode],lv=M.levels[li],st=lv.station,inf=(jeju?INFO_JEJU:INFO)[li]||{rom:'',sit:''};
  stopAnim();
  go('sintro',()=>{
    const q=s=>document.querySelector(s);
    const sc=q('#s-sintro');sc.classList.remove('enter');void sc.offsetWidth;sc.classList.add('enter');
    q('#si-bg').style.backgroundImage=`url(${jeju?(JBG[st.ko]||'assets/bg-jeju.webp'):S.bg(st.ko)})`;
    q('#si-props').innerHTML=((!jeju&&S.STOPS[li]&&S.STOPS[li].props)||[]).map(p=>`<img src="${B.icon(p)}" alt="" class="pp">`).join('');
    q('#si-npc img').src='assets/npc-'+st.npc+'.png?v=4';
    q('#si-ttl').textContent='STOP '+String(li+1).padStart(2,'0');
    q('#si-prog').textContent=(li+1)+'/'+M.levels.length;
    const h=q('#si-hero'),im=h.firstChild;
    const red=B.reduced();
    h.style.transition='none';h.style.left=red?'20px':'-140px';void h.offsetWidth;
    if(!red){
      im.src=B.heroSrc('');
      let n=0;setTimeout(()=>{h.style.transition='left 1s linear 1s';h.style.left='20px'},80);
      tm=setTimeout(()=>{im.src=B.heroWalk('right',0);iv=setInterval(()=>{n++;im.src=B.heroWalk('right',n)},150)},1000);
      tm2=setTimeout(()=>{clearInterval(iv);iv=null;im.src=B.heroSrc('')},2000);
    }else im.src=B.heroSrc('');
    q('#si-body').innerHTML=`<div class="bz-intro"><div class="in-stop">STOP ${String(li+1).padStart(2,'0')} · ${esc(st.en.toUpperCase())}</div>
      <div class="in-ko">${esc(st.ko)}</div><div class="in-rom">${esc(inf.rom)}</div>
      <p class="in-sit">${esc(inf.sit)}</p>
      <div class="bz-goal"><b>YOUR MISSION</b><span>${esc(st.mission)}</span></div>
      <button class="btn" data-si="go">START ▶</button>
      <button class="btn small navy" data-si="read" style="margin-top:8px">📖 READ THE WORDS FIRST</button></div>`;
    S._introLi=li;
  });
};
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-si]');if(!b)return;
  if(b.dataset.si==='go'){stopAnim();startTalk(S._introLi)}
  else if(b.dataset.si==='read'){stopAnim();if(window.__hqTravel)window.__hqTravel(curMode==='realjeju'?'jeju':'real',S._introLi)}
  else if(b.dataset.si==='exit'){stopAnim();go('map',buildMap)}
});
})();
