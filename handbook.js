/* KOREAN HANDBOOK: 상시 열람형 한국어 참고서.
   - 데이터: handbook-data.js (HBDATA). 로마자와 동사·형용사 활용형은 여기서 규칙으로 자동 생성한다.
   - 저장 키: kq.hb.fav(즐겨찾기), kq.hb.set(표시 설정). 기존 kq.* 데이터와 겹치지 않는다.
   - 화면: 스킬 선택의 4번째 카드(#s-hb) + 게임 중 책 아이콘으로 여는 오버레이(#hb-ov). 오버레이는 이전 화면 DOM을 그대로 둔다. */
(function(){
'use strict';
const D=window.HBDATA;if(!D)return;
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lsg=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},lss=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

/* ---------- Hangul helpers ---------- */
const IJ=['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const FJ=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const VW=['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'];
const IR={'ㄱ':'g','ㄲ':'kk','ㄴ':'n','ㄷ':'d','ㄸ':'tt','ㄹ':'r','ㅁ':'m','ㅂ':'b','ㅃ':'pp','ㅅ':'s','ㅆ':'ss','ㅇ':'','ㅈ':'j','ㅉ':'jj','ㅊ':'ch','ㅋ':'k','ㅌ':'t','ㅍ':'p','ㅎ':'h','L':'l'};
const FR={'ㄱ':'k','ㄴ':'n','ㄷ':'t','ㄹ':'l','ㅁ':'m','ㅂ':'p','ㅇ':'ng'};
const CL={'ㄳ':['ㄱ','ㅅ'],'ㄵ':['ㄴ','ㅈ'],'ㄶ':['ㄴ','ㅎ'],'ㄺ':['ㄹ','ㄱ'],'ㄻ':['ㄹ','ㅁ'],'ㄼ':['ㄹ','ㅂ'],'ㄽ':['ㄹ','ㅅ'],'ㄾ':['ㄹ','ㅌ'],'ㄿ':['ㄹ','ㅍ'],'ㅀ':['ㄹ','ㅎ'],'ㅄ':['ㅂ','ㅅ']};
const NEU={'ㄱ':'ㄱ','ㄲ':'ㄱ','ㅋ':'ㄱ','ㄳ':'ㄱ','ㄺ':'ㄱ','ㄴ':'ㄴ','ㄵ':'ㄴ','ㄶ':'ㄴ','ㄷ':'ㄷ','ㅅ':'ㄷ','ㅆ':'ㄷ','ㅈ':'ㄷ','ㅊ':'ㄷ','ㅌ':'ㄷ','ㅎ':'ㄷ','ㄹ':'ㄹ','ㄼ':'ㄹ','ㄽ':'ㄹ','ㄾ':'ㄹ','ㅀ':'ㄹ','ㅁ':'ㅁ','ㄻ':'ㅁ','ㅂ':'ㅂ','ㅍ':'ㅂ','ㄿ':'ㅂ','ㅄ':'ㅂ','ㅇ':'ㅇ','':''};
const isH=ch=>{const c=ch.charCodeAt(0);return c>=0xAC00&&c<=0xD7A3};
const dec=ch=>{const n=ch.charCodeAt(0)-0xAC00;return{c:Math.floor(n/588),v:Math.floor(n%588/28),f:n%28}};
const comp=(c,v,f)=>String.fromCharCode(0xAC00+(c*21+v)*28+f);
const OVR={'맛없다':'madeopda','맛없어요':'madeopseoyo','맛없었어요':'madeopseosseoyo'};
function romWord(w){
  if(OVR[w])return OVR[w];
  const sy=[...w].map(ch=>{if(!isH(ch))return{raw:ch};const d=dec(ch);return{h:1,c:IJ[d.c],v:d.v,f:FJ[d.f]}});
  let out='';
  for(let i=0;i<sy.length;i++){
    const s=sy[i],nx=sy[i+1];if(!s.h){out+=s.raw;continue}
    let fin=s.f;
    if(fin&&nx&&nx.h){
      if(nx.c==='ㅇ'){
        if(fin==='ㅇ'){}
        else if(fin==='ㅎ')fin='';
        else if(CL[fin]){const p=CL[fin];fin=p[0];nx.c=p[1]==='ㅎ'?'ㅇ':p[1]}
        else{if((fin==='ㄷ'||fin==='ㅌ')&&nx.v===20)nx.c=fin==='ㄷ'?'ㅈ':'ㅊ';else nx.c=fin;fin=''}
      }else{
        const asp={'ㄱ':'ㅋ','ㄷ':'ㅌ','ㅈ':'ㅊ'};
        if(fin.includes('ㅎ')&&asp[nx.c]){nx.c=asp[nx.c];fin=fin==='ㄶ'?'ㄴ':fin==='ㅀ'?'ㄹ':''}
        else if(nx.c==='ㅎ'&&['ㄱ','ㄷ','ㅂ'].includes(NEU[fin])){nx.c={'ㄱ':'ㅋ','ㄷ':'ㅌ','ㅂ':'ㅍ'}[NEU[fin]];fin=''}
        let n=NEU[fin];
        const NA={'ㄱ':'ㅇ','ㄷ':'ㄴ','ㅂ':'ㅁ'};
        if(NA[n]&&(nx.c==='ㄴ'||nx.c==='ㅁ'))n=NA[n];
        else if(NA[n]&&nx.c==='ㄹ'){n=NA[n];nx.c='ㄴ'}
        else if((n==='ㅁ'||n==='ㅇ')&&nx.c==='ㄹ')nx.c='ㄴ';
        else if(n==='ㄴ'&&nx.c==='ㄹ'){n='ㄹ';nx.c='L'}
        else if(n==='ㄹ'&&(nx.c==='ㄴ'||nx.c==='ㄹ'))nx.c='L';
        fin=n;
      }
    }else fin=NEU[fin]||'';
    out+=IR[s.c]+VW[s.v]+(FR[fin]||'');
  }
  return out;
}
const rom=t=>String(t).split(/(\s+)/).map(p=>/\S/.test(p)?romWord(p):p).join('');

/* ---------- verb / adjective conjugation (해요체) ---------- */
const DIRR=['듣','걷','묻','깨닫'],BREG=['입','잡','좁','씹','뽑','접','집'],HIRR={'빨갛':'빨개','노랗':'노래','파랗':'파래','하얗':'하얘','까맣':'까매','그렇':'그래'};
const lastC=s=>s[s.length-1];
const addF=(ch,f)=>{const d=dec(ch);return comp(d.c,d.v,FJ.indexOf(f))};
const setV=(ch,v)=>{const d=dec(ch);return comp(d.c,v,d.f)};
const brightV=ch=>{const v=dec(ch).v;return v===0||v===8};
function conj(base){
  if(!/다$/.test(base))return null;
  let stem=base.slice(0,-1),pres,fstem=stem,fkind='';
  if(/하$/.test(stem)&&stem.length>=1){pres=stem.slice(0,-1)+'해';}
  else if(HIRR[stem]){pres=HIRR[stem];fstem=stem;fkind='h'}
  else{
    const lc=lastC(stem),d=dec(lc),pre=stem.slice(0,-1);
    if(DIRR.includes(stem)||(DIRR.includes(lc)&&stem.length===1)){const t=addF(lc,'ㄹ');pres=pre+t+(brightV(lc)?'아':'어');fstem=pre+t;fkind='d'}
    else if(FJ[d.f]==='ㅂ'&&!BREG.includes(lc)){
      const nf=comp(d.c,d.v,0);const wa=(base==='돕다'||base==='곱다');pres=pre+nf+(wa?'와':'워');fstem=pre+nf+'우';fkind='b'}
    else if(d.f===0&&lc==='르'&&stem.length>=2){const pv=stem[stem.length-2],pd=dec(pv);const t=addF(pv,'ㄹ');pres=stem.slice(0,-2)+t+(brightV(pv)?'라':'러');fstem=stem}
    else if(d.f===0&&d.v===18){ // ㅡ 탈락
      if(stem.length===1)pres=setV(lc,4);
      else{const pv=stem[stem.length-2];pres=pre+setV(lc,brightV(pv)?0:4)}
    }
    else if(d.f===0){ // vowel stems
      const v=d.v;
      if(v===0||v===4||v===1||v===5||v===6)pres=stem; // ㅏ ㅓ ㅐ ㅔ ㅕ
      else if(v===8)pres=pre+setV(lc,9);
      else if(v===13)pres=pre+setV(lc,14);
      else if(v===20)pres=pre+setV(lc,6);
      else if(v===11)pres=pre+setV(lc,10);
      else pres=stem+'어';
    }
    else pres=stem+(brightV(lc)?'아':'어');
  }
  const pb=pres,pl=lastC(pb),past=pb.slice(0,-1)+addF(pl,'ㅆ')+'어요';
  let fut;
  {
    const fl=lastC(fstem),fd=dec(fl);
    if(fd.f===0)fut=fstem.slice(0,-1)+addF(fl,'ㄹ')+' 거예요';
    else if(fkind==='d')fut=fstem+'을 거예요';
    else if(FJ[fd.f]==='ㄹ')fut=fstem+' 거예요';
    else fut=fstem+'을 거예요';
  }
  return{inf:base,pres:pb+'요',past,fut,stem};
}

/* ---------- database ---------- */
const LV=['A1','A1+','A2 BRIDGE'],LVN=[0,1,2];
const POSN={n:'NOUN',v:'VERB',a:'ADJECTIVE',adv:'ADVERB',x:'EXPRESSION',num:'NUMBER',cl:'COUNTER',q:'QUESTION WORD',c:'CONNECTOR',p:'PARTICLE'};
const U=D.U.map(u=>({id:u[0],ch:u[1],t:u[2],ko:u[3],v:u[4],p:u[5],x:u[6],xl:u[7],g:(u[8]||'').split(',').filter(Boolean)}));
const UB=Object.fromEntries(U.map(u=>[u.id,u]));
const vocab=new Map(),phr=new Map(),gram=[],gramById={};
function addVocab(ko,en,pos,lvl,unit){
  let o=vocab.get(ko);
  if(!o){o={id:'v:'+ko,ko,en,pos,lvl,units:[]};vocab.set(ko,o)}
  else{if(en&&!o.en.split(' / ').includes(en)&&!o.en.includes(en))o.en+=' / '+en;lvl<o.lvl&&(o.lvl=lvl)}
  if(unit&&!o.units.includes(unit))o.units.push(unit);
  return o;
}
U.forEach(u=>{
  u.vw=[];u.pw=[];
  u.v.split('|').filter(Boolean).forEach(s=>{
    let lvl=0;const m=s.match(/@(\d)$/);if(m){lvl=+m[1];s=s.slice(0,-2)}
    let pos=null;const pm=s.match(/:([a-z]+)$/);if(pm){pos=pm[1];s=s.slice(0,pm.index)}
    const i=s.indexOf('='),ko=s.slice(0,i),en=s.slice(i+1);
    if(!pos)pos=/다$/.test(ko)?'v':'n';
    u.vw.push(addVocab(ko,en,pos,lvl,u.id).id);
  });
  const addP=(str,dl)=>str.split('|').filter(Boolean).forEach(s=>{
    let reg='polite';const rm=s.match(/#([cf])$/);if(rm){reg=rm[1]==='c'?'casual':'formal';s=s.slice(0,-2)}
    let lvl=dl;const m=s.match(/@(\d)$/);if(m){lvl=+m[1];s=s.slice(0,-2)}
    const i=s.indexOf('='),ko=s.slice(0,i),en=s.slice(i+1);
    if(/(니다|습니까|십시오)[.?]?$/.test(ko)&&reg==='polite')reg='formal';
    let o=phr.get(ko);if(!o){o={id:'p:'+ko,ko,en,reg,lvl,units:[]};phr.set(ko,o)}else lvl<o.lvl&&(o.lvl=lvl);
    if(!o.units.includes(u.id))o.units.push(u.id);
    if(!u.pw.includes(o.id))u.pw.push(o.id);
  });
  addP(u.p,0);addP(u.x,u.xl);
});
const vlist=D.V.split('|'),alist=D.A.split('|');
vlist.forEach(k=>addVocab(k,D.VEN[k]||'','v',0,0));alist.forEach(k=>addVocab(k,D.VEN[k]||'','a',0,0));
/* 동사/형용사 표시 영어 보정: "to be ~" 형용사 */
vocab.forEach(o=>{if(o.pos==='v'||o.pos==='a'){const c=conj(o.ko);if(c){o.f=c;o.fk=[c.inf,c.pres,c.past,c.fut,c.stem].map(x=>x.replace(/\s/g,''))}}});
D.G.forEach(g=>{const o={id:'g:'+g[0],key:g[0],name:g[1],type:g[2],lvl:g[3],en:g[4],rule:g[5],ex:g[6].split('|').map(e=>{const i=e.indexOf('=');return[e.slice(0,i),e.slice(i+1)]}),err:g[7],units:(g[8]||'').split(',').filter(Boolean).map(Number)};gram.push(o);gramById[o.key]=o});
const vAll=[...vocab.values()],pAll=[...phr.values()];
const NOW=s=>String(s).toLowerCase();
const normK=s=>String(s).replace(/[\s.?!,~]/g,'');

/* ---------- state ---------- */
const getFav=()=>new Set(lsg('kq.hb.fav',[]));
const setFav=s=>lss('kq.hb.fav',[...s]);
/* ---------- 배운 표현 (LEARNED) ----------
   자동: 클리어한 스테이지(kq.star/kq.unlock)의 대화·미니게임·완료한 보너스 미션, 단어 복습 목록(kq.review)에 나온 한국어를 핸드북 표현과 대조.
   수동: 카드의 ✓ 버튼. 자동으로 잡힌 것도 ✓로 해제 가능(kq.hb.unl). 저장 키: kq.hb.lrn(수동), kq.hb.unl(해제). */
/* ---------- DIALECT (사투리): 부산(경상도)·제주 ----------
   항목: [사투리, 표준어, English, 메모]. 학습용 초안이며 지역·세대마다 다르다. 음성은 표준 발음 기준이라 실제 억양과 다르다. */
const DIA_X={
 busan:{name:'BUSAN',sub:'부산 사투리 (Gyeongsang dialect)',intro:'Busan speech is part of the Gyeongsang dialect. It sounds strong and direct, with a rising and falling melody. People are friendly even when it sounds blunt.',
  sec:[
   ['GREETINGS',[['안녕하이소','안녕하세요','Hello (polite)','~하이소 is the polite "please do" ending.'],['어서 오이소','어서 오세요','Welcome','Often heard in shops and restaurants.'],['고맙심데이','고맙습니다','Thank you','~데이 adds a warm, firm tone.'],['밥 무따나?','밥 먹었어?','Did you eat?','A common way to say hello to friends.']]],
   ['EVERYDAY',[['뭐하노?','뭐 해?','What are you doing?','~노 is a question ending for questions with a question word (뭐, 어디, 와).'],['어디 가노?','어디 가?','Where are you going?',''],['와?','왜?','Why? / What?','Also used to ask "what do you want?".'],['와 그라노?','왜 그래?','Why are you like that?',''],['괜찮나?','괜찮아?','Are you okay?','~나 is the question ending for yes/no questions.'],['맞나?','맞아?','Is that right?',''],['보소','저기요 / 여보세요','Excuse me (to get attention)','From 보세요.']]],
   ['USEFUL WORDS',[['억수로','엄청 / 아주','very, a lot','억수로 맛있다 = very delicious.'],['마','그냥 / 그만','just, come on','A very common filler. 마 됐다 = Forget it.'],['퍼뜩','빨리','quickly','퍼뜩 와라 = Come quickly.'],['단디','단단히 / 잘','carefully, properly','단디 해라 = Do it properly.'],['머스마','남자아이','boy','Informal.'],['가스나','여자아이','girl','Informal. Can sound rude with strangers.']]],
   ['SHOPPING',[['이거 얼마입니꺼?','이거 얼마예요?','How much is this?','~입니꺼 = ~입니까 (polite question).'],['이거 주이소.','이거 주세요.','Please give me this.',''],['깎아 주이소.','깎아 주세요.','Please give me a discount.','Common at traditional markets.']]]
  ]},
 jeju:{name:'JEJU',sub:'제주어 (Jeju language)',intro:'Jeju speech differs a lot from standard Korean. Many older people use it every day, and some words are not understood on the mainland (육지). The polite ending ~수다 and the tag 마씀 are very typical.',
  sec:[
   ['GREETINGS',[['혼저 옵서예','어서 오세요','Welcome','The most famous Jeju phrase. 혼저 = quickly, 옵서예 = please come.'],['잘 갑서','안녕히 가세요','Goodbye (to someone leaving)',''],['고맙수다','고맙습니다','Thank you','~수다 is the polite statement ending.'],['미안허우다','미안합니다','I am sorry',''],['폭삭 속았수다','정말 수고하셨습니다','You worked very hard','Said to someone who has gone through a lot.']]],
   ['EVERYDAY',[['어디 감수광?','어디 가세요?','Where are you going?','~수광 is the polite question ending.'],['밥 먹었수광?','밥 먹었어요?','Did you eat?',''],['뭐 햄수광?','뭐 하세요?','What are you doing?','~암수광 / ~햄수광 is the "are doing" form.'],['괜찮수다','괜찮습니다','It is fine / I am okay',''],['경 헙서','그렇게 하세요','Please do it that way','경 = like that.'],['얼마우꽈?','얼마예요?','How much is it?','~우꽈 is another polite question ending.']]],
   ['USEFUL WORDS',[['삼춘','삼촌 / 어르신','uncle, aunt (any older neighbor)','Locals call any elder 삼춘. It is friendly, not just for relatives.'],['하르방','할아버지','grandfather','돌하르방 = the stone grandfather statue.'],['할망','할머니','grandmother',''],['바당','바다','sea','바당 = 바다.'],['오름','작은 화산','small volcanic hill','A standard Jeju landscape word you will see on signs.'],['육지','육지 (한반도 본토)','the mainland','How Jeju people refer to the rest of Korea.'],['몸국','몸국','pork and seaweed soup','A Jeju dish. 몸 = a kind of seaweed (모자반).']]]
  ]}
};
/* 게임 속 사투리 표현(퀘스트 단어·TRAVEL 카드·보너스)과 위 DIA_X를 합쳐 섹션 목록을 만든다. 게임 데이터가 바뀌면 자동 반영. */
let DIA_C=null;
function diaBuild(){
  if(DIA_C)return DIA_C;
  const seen={busan:new Set(),jeju:new Set()},out={busan:[],jeju:[]};
  const add=(dk,sec,e)=>{const key=normK(e.d);if(!e.d||seen[dk].has(key))return;seen[dk].add(key);let s=out[dk].find(x=>x.t===sec);if(!s){s={t:sec,items:[]};out[dk].push(s)}s.items.push(e)};
  const LQ=['LEVEL 1 · FIRST WORDS','LEVEL 2 · EVERYDAY','LEVEL 3 · CULTURE & PLACES'];
  try{BUSAN.stages.forEach(s=>{(s.dialectBonus||[]).forEach(x=>add('busan','TRAVEL BUSAN · JAGALCHI BONUS',{d:x.dialect,std:x.std,r:x.dRom,en:x.en,note:x.warn||'',reg:x.reg||'',tag:'TRAVEL BUSAN'}))})}catch(e){}
  try{BUSAN_WORDS.forEach((lv,i)=>lv.forEach(w=>add('busan','BUSAN DIALECT QUEST · '+LQ[i],{d:w.k,std:w.s,r:w.r,en:w.m,note:w.n||'',tag:'DIALECT QUEST',alt:w.a})))}catch(e){}
  try{(window.JEJU&&JEJU.CARDS||[]).forEach(c=>add('jeju','TRAVEL JEJU · LANGUAGE CARDS',{d:c.jeju,std:c.ko,r:c.rom,en:c.en,note:c.use||'',reg:c.reg||'',tag:'TRAVEL JEJU CARD '+c.no}))}catch(e){}
  try{JEJU_WORDS.forEach((lv,i)=>lv.forEach(w=>add('jeju','JEJU DIALECT QUEST · '+LQ[i],{d:w.k,std:w.s,r:w.r,en:w.m,note:w.n||'',tag:'DIALECT QUEST',alt:w.a})))}catch(e){}
  ['busan','jeju'].forEach(dk=>DIA_X[dk].sec.forEach(s=>s[1].forEach(x=>add(dk,'MORE · '+s[0],{d:x[0],std:x[1],r:rom(x[0]),en:x[2],note:x[3]||'',tag:'EXTRA'}))));
  return DIA_C=out;
}
/* ---------- 아이콘 시트 (assets/hb-icons.webp, 2열×5행): 흰 배경을 가장자리 flood-fill로 투명 처리하고 칸별로 잘라 정사각 PNG로 캐시 ---------- */
function mkSheet(src,C,R){const HBIC=[];let hbIcLoading=false;const hbIcWait=[];
function hbIconLoad(cb){
  if(HBIC.length===C*R)return cb&&cb();cb&&hbIcWait.push(cb);if(hbIcLoading)return;hbIcLoading=true;
  const im=new Image();im.onload=()=>{
    const cw=im.width/C,ch=im.height/R;
    for(let n=0;n<C*R;n++){
      const c=document.createElement('canvas');c.width=Math.round(cw);c.height=Math.round(ch);const x=c.getContext('2d');x.drawImage(im,(n%C)*cw,Math.floor(n/C)*ch,cw,ch,0,0,c.width,c.height);
      const id=x.getImageData(0,0,c.width,c.height),d=id.data,W=c.width,H=c.height,seen=new Uint8Array(W*H),st=[];
      const bg=i=>d[i]>205&&d[i+1]>205&&d[i+2]>205&&Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2])<40;
      for(let k=0;k<W;k++){st.push(k,(H-1)*W+k)}for(let k=0;k<H;k++){st.push(k*W,k*W+W-1)}
      while(st.length){const p=st.pop();if(seen[p])continue;seen[p]=1;if(!bg(p*4))continue;d[p*4+3]=0;const px=p%W,py=(p/W)|0;if(px>0)st.push(p-1);if(px<W-1)st.push(p+1);if(py>0)st.push(p-W);if(py<H-1)st.push(p+W)}
      x.putImageData(id,0,0);
      {/* 가장 큰 덩어리의 5% 미만인 잔점(시트 가장자리 잡티)은 지운다 */
        const lab=new Int32Array(W*H),sizes=[0];let nl=0;
        for(let p=0;p<W*H;p++){if(lab[p]||d[p*4+3]<=40)continue;nl++;let cnt=0;const q=[p];lab[p]=nl;while(q.length){const t=q.pop();cnt++;const tx=t%W,ty=(t/W)|0;for(const u of [tx>0?t-1:-1,tx<W-1?t+1:-1,ty>0?t-W:-1,ty<H-1?t+W:-1]){if(u>=0&&!lab[u]&&d[u*4+3]>40){lab[u]=nl;q.push(u)}}}sizes[nl]=cnt}
        const mx=Math.max(...sizes);for(let p=0;p<W*H;p++){if(d[p*4+3]>0&&(!lab[p]||sizes[lab[p]]<mx*.05))d[p*4+3]=0}
        x.putImageData(id,0,0)}
      let b=[1e9,1e9,-1,-1];
      for(let y=0;y<H;y++)for(let xx=0;xx<W;xx++)if(d[(y*W+xx)*4+3]>40){if(xx<b[0])b[0]=xx;if(y<b[1])b[1]=y;if(xx>b[2])b[2]=xx;if(y>b[3])b[3]=y}
      const w=b[2]-b[0]+1,h=b[3]-b[1]+1,s=Math.max(w,h),pad=Math.round(s*.1),S=s+pad*2,o=document.createElement('canvas');o.width=o.height=S;
      o.getContext('2d').drawImage(c,b[0],b[1],w,h,pad+(s-w)/2,pad+(s-h)/2,w,h);HBIC[n]=o.toDataURL('image/png');
    }
    hbIcWait.splice(0).forEach(f=>f());
  };
  im.src=src;
}
  return{HBIC,load:hbIconLoad};
}
const HB_SHEET=mkSheet("assets/hb-icons.webp",2,5),HBIC=HB_SHEET.HBIC,hbIconLoad=HB_SHEET.load;
const SK_SHEET=mkSheet("assets/skill-icons.webp",2,2);
const B_shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const getLrn=()=>new Set(lsg('kq.hb.lrn',[])),getUnl=()=>new Set(lsg('kq.hb.unl',[]));
function gameStrings(){
  const out=[],H=/[가-힣]/;
  const walk=(o,d)=>{if(d>9||o==null)return;if(typeof o==='string'){if(H.test(o)&&o.length<80)out.push(o);return}if(typeof o!=='object')return;
    if(Array.isArray(o)){o.forEach(x=>walk(x,d+1));return}for(const k in o){if(k==='npcImg'||k==='bg'||k==='img')continue;walk(o[k],d+1)}};
  const lsn=k=>{try{return +localStorage.getItem(k)||0}catch(e){return 0}};
  try{if(typeof MODES!=='undefined')Object.keys(MODES).forEach(m=>{const lv=MODES[m]&&MODES[m].levels;if(!lv)return;const un=lsn('kq.unlock.'+m);
    lv.forEach((l,i)=>{if(i<un||lsn('kq.star.'+m+'.'+i)>0){walk(l.station&&l.station.turns,0);if(m==='real'&&window.SEOUL&&SEOUL.STOPS&&SEOUL.STOPS[i])walk(SEOUL.STOPS[i].cfg,0)}})})}catch(e){}
  try{if(window.TRAVELX&&TRAVELX.EX)TRAVELX.EX.forEach(e=>{if(lsn('kq.travelx.'+e.mode+'.'+e.id)===1){let m=null;try{m=e.build?e.build():e.missions}catch(x){}walk(m,0)}})}catch(e){}
  try{JSON.parse(localStorage.getItem('kq.review')||'[]').forEach(x=>x&&x.k&&out.push(x.k))}catch(e){}
  return out;
}
let AUTO=null;
function autoLearned(){
  const strs=gameStrings(),whole=new Set(),toks=new Set(),big=[];
  strs.forEach(s=>{const n=normK(s);whole.add(n);big.push(n);s.split(/[\s,.?!~]+/).filter(Boolean).forEach(t=>toks.add(t))});
  const blob=big.join('|'),res=new Set();
  const PT=['은','는','이','가','을','를','도','에','에서','의','와','과','로','으로','만','이에요','예요','이요','요','입니다','이에요?','예요?','이에요.','예요.'];
  const tl=[...toks];
  vAll.forEach(o=>{
    if(whole.has(normK(o.ko))||toks.has(o.ko)){res.add(o.id);return}
    if(o.f&&o.f.stem.length>=2){const s=o.f.stem;if(tl.some(t=>t.length>s.length&&t.startsWith(s)))res.add(o.id);return}
    if(!o.f&&o.ko.length>=2&&tl.some(t=>t.startsWith(o.ko)&&PT.includes(t.slice(o.ko.length))))res.add(o.id);
  });
  pAll.forEach(p=>{if(whole.has(normK(p.ko)))res.add(p.id)});
  return res;
}
const refreshAuto=()=>{AUTO=autoLearned()};
const isLrn=id=>{if(!AUTO)refreshAuto();const u=getUnl();return getLrn().has(id)||(AUTO.has(id)&&!u.has(id))};
function toggleLrn(id){const l=getLrn(),u=getUnl();if(isLrn(id)){l.delete(id);if(AUTO.has(id))u.add(id)}else{u.delete(id);l.add(id)}lss('kq.hb.lrn',[...l]);lss('kq.hb.unl',[...u])}
const SET=Object.assign({rom:1,en:1},lsg('kq.hb.set',{}));
const koVoice=()=>{try{return speechSynthesis.getVoices().some(v=>/^ko/i.test(v.lang))}catch(e){return false}};
const speak=(t,slow)=>{if(window.BUSAN&&BUSAN.say)BUSAN.say(t,slow);else try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.rate=slow?.65:.85;speechSynthesis.speak(u)}catch(e){}};

/* ---------- stage -> handbook unit mapping ---------- */
const STAGE_U={real:[[9,25,26],[17,18],[21,22,24],[9,6,28],[20],[5,6,34,36],[27,30],[18,24],[7,23],[26,28],[6,9],[11,12,33],[6,17,16]],
 realjeju:[[28,9,25],[21,22,19],[15,12],[26,27],[5,39,36],[27,6,28],[37,32],[10,17,16]]};
const irr=base=>{const st=base.slice(0,-1),lc=lastC(st),d=dec(lc);
  if(DIRR.includes(st))return'ㄷ irregular: ㄷ becomes ㄹ before a vowel (듣다 → 들어요). Not every ㄷ verb does this: 받다 → 받아요.';
  if(FJ[d.f]==='ㅂ'&&!BREG.includes(lc))return'ㅂ irregular: ㅂ becomes 우 + 어/아 (덥다 → 더워요). Regular ㅂ verbs exist: 입다 → 입어요.';
  if(d.f===0&&lc==='르'&&st.length>=2)return'르 irregular: 르 becomes ㄹ라/ㄹ러 (모르다 → 몰라요, 빠르다 → 빨라요).';
  if(d.f===0&&d.v===18)return'ㅡ drops before 아/어 (쓰다 → 써요, 바쁘다 → 바빠요). The vowel before decides 아 or 어.';
  if(HIRR[st])return'ㅎ irregular (colors): 노랗다 → 노래요.';
  return'';};
const SIT={'괜찮아요':[['Reply to an apology','It is okay.'],['When asked how you are','I am fine.'],['Declining an offer of food','No, thank you.'],['Judging an item or a choice','It is fine.']]};
const TOK=[['주세요','jusey'],['아 주세요','ajuse'],['어 주세요','ajuse'],['해 주세요','ajuse'],['싶어요','go-sip'],['도 돼요','ado'],['돼요?','ado'],['안 ','an'],['았어요','ass'],['었어요','ass'],['쳤어요','ass'],['거예요','geoye'],['세요','seyo'],['까요','lkka'],['할게요','lge'],['을게요','lge'],['수 있어요','lsu'],['고 있어요','goiss'],['안 돼요','myeonan']];
const CHS=['BASIC','PEOPLE','NUMBERS','DAILY','FOOD','SHOP','TRAVEL','SURVIVAL','EXTRA'];
const PG=o=>o.pos==='cl'?'num':o.pos==='c'?'q':o.pos;
const chOfUnits=us=>us.map(u=>UB[u]?UB[u].ch:-1);
const lvBadge=l=>`<i class="hb-lv l${l}">${LV[l]}</i>`;
const sayBtns=k=>`<button class="hb-b" data-hb="say" data-s="${esc(k)}" aria-label="Listen">♪</button><button class="hb-b" data-hb="slow" data-s="${esc(k)}" aria-label="Listen slowly">🐢</button>`;
const gramFor=(p)=>{const ids=new Set();p.units.forEach(u=>UB[u]&&UB[u].g.forEach(g=>ids.add(g)));TOK.forEach(t=>{if(p.ko.includes(t[0]))ids.add(t[1])});gram.forEach(g=>{if(g.ex.some(e=>e[0]===p.ko))ids.add(g.key)});return[...ids].filter(k=>gramById[k]).slice(0,5)};

function mount(root,opts){
  opts=opts||{};
  const st={view:'home',hist:[],q:'',topic:0,pos:'all',lvl:'all',unit:null,ctx:opts.units||[],expand:new Set(),chOpen:new Set([0]),more:{},vt:'v',gk:'all',ln:'all',rv:null,rt:'all',dk:'busan',dTog:new Set()};
  let fav=getFav();
  const g$=s=>root.querySelector(s);
  /* ----- cards ----- */
  const exRow=(ko,en)=>`<div class="hb-ex"><div class="hb-xt"><b>${esc(ko)}</b><span class="hb-r">${esc(rom(ko))}</span><span class="hb-e">${esc(en)}</span></div>${sayBtns(ko)}</div>`;
  const chipU=ids=>ids.filter(u=>UB[u]).map(u=>`<button class="hb-chip" data-hb="unit" data-id="${u}">${String(u).padStart(2,'0')} ${esc(UB[u].t)}</button>`).join('');
  const chipG=ids=>ids.filter(k=>gramById[k]).map(k=>`<button class="hb-chip g" data-hb="gram" data-id="${k}">${esc(gramById[k].name)}</button>`).join('');
  function favB(id){const on=fav.has(id);return`<button class="hb-b hb-fv${on?' on':''}" data-hb="fav" data-id="${esc(id)}" aria-label="Bookmark">${on?'★':'☆'}</button>`}
  function lrnB(id){const on=isLrn(id);return`<button class="hb-b hb-ln${on?' on':''}" data-hb="lrn" data-id="${esc(id)}" aria-label="${on?'Learned. Tap to unmark':'Mark as learned'}">✓</button>`}
  function vCard(o){
    const open=st.expand.has(o.id);let det='';
    if(open){
      const key=o.f?o.f.stem:o.ko;
      let ex=pAll.filter(p=>p.ko.replace(/\s/g,'').includes(key.replace(/\s/g,''))).sort((a,b)=>(b.units.some(u=>o.units.includes(u))?1:0)-(a.units.some(u=>o.units.includes(u))?1:0)).slice(0,2);
      const rel=o.units[0]&&UB[o.units[0]]?UB[o.units[0]].vw.filter(i=>i!==o.id).slice(0,5):[];
      const gks=o.f?['ayo','ass','geoye']:(o.units[0]&&UB[o.units[0]]?UB[o.units[0]].g.slice(0,3):[]);
      det=`<div class="hb-dt">
       ${o.f?`<table class="hb-tb"><tr><th>Dictionary</th><th>Present</th><th>Past</th><th>Future</th></tr><tr><td>${o.f.inf}</td><td>${o.f.pres}</td><td>${o.f.past}</td><td>${o.f.fut}</td></tr><tr class="hb-r"><td>${esc(rom(o.f.inf))}</td><td>${esc(rom(o.f.pres))}</td><td>${esc(rom(o.f.past))}</td><td>${esc(rom(o.f.fut))}</td></tr></table>${irr(o.ko)?`<p class="hb-nt">${esc(irr(o.ko))}</p>`:''}`:''}
       ${SIT[o.ko]?`<table class="hb-tb"><tr><th>Situation</th><th>Meaning</th></tr>${SIT[o.ko].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>`:''}
       ${ex.length?`<div class="hb-sec">EXAMPLES</div>${ex.map(p=>exRow(p.ko,p.en)).join('')}`:''}
       ${rel.length?`<div class="hb-sec">RELATED WORDS</div><div class="hb-chips">${rel.map(i=>{const v=vocab.get(i.slice(2));return v?`<button class="hb-chip" data-hb="vq" data-s="${esc(v.ko)}">${esc(v.ko)} <small class="hb-e">${esc(v.en.split(' / ')[0])}</small></button>`:''}).join('')}</div>`:''}
       ${gks.length?`<div class="hb-sec">RELATED GRAMMAR</div><div class="hb-chips">${chipG(gks)}</div>`:''}
       ${o.units.length?`<div class="hb-sec">UNITS</div><div class="hb-chips">${chipU(o.units)}</div>`:''}</div>`;
    }
    return`<div class="hb-c${open?' open':''}${isLrn(o.id)?' lrnd':''}"><div class="hb-ch" data-hb="tog" data-id="${esc(o.id)}"><div class="hb-ct"><b class="hb-k">${esc(o.ko)}</b><span class="hb-r">${esc(rom(o.ko))}</span><span class="hb-e">${esc(o.en)}</span><span class="hb-bd"><i class="hb-pos">${POSN[o.pos]||o.pos}</i>${lvBadge(o.lvl)}</span></div><div class="hb-cb">${sayBtns(o.ko)}${lrnB(o.id)}${favB(o.id)}</div></div>${det}</div>`;
  }
  function pCard(p){
    const open=st.expand.has(p.id);let det='';
    if(open){const gs=gramFor(p),sit=p.units.filter(u=>UB[u]);
      det=`<div class="hb-dt"><p class="hb-nt"><b>Situation:</b> ${sit.map(u=>esc(UB[u].t)).join(' · ')||'Everyday'}<br><b>Register:</b> ${p.reg==='casual'?'Casual (반말). Use only with close friends or younger people.':p.reg==='formal'?'Formal polite (합쇼체). Used in announcements, service, and respectful speech.':'Polite (해요체). Safe for everyday talk with strangers and elders.'}</p>
      ${gs.length?`<div class="hb-sec">RELATED GRAMMAR</div><div class="hb-chips">${chipG(gs)}</div>`:''}
      ${sit.length?`<div class="hb-sec">UNITS</div><div class="hb-chips">${chipU(p.units)}</div>`:''}</div>`}
    return`<div class="hb-c${open?' open':''}${isLrn(p.id)?' lrnd':''}"><div class="hb-ch" data-hb="tog" data-id="${esc(p.id)}"><div class="hb-ct"><b class="hb-k">${esc(p.ko)}</b><span class="hb-r">${esc(rom(p.ko))}</span><span class="hb-e">${esc(p.en)}</span><span class="hb-bd"><i class="hb-pos">${p.reg==='polite'?'POLITE':p.reg==='formal'?'FORMAL':'CASUAL'}</i>${lvBadge(p.lvl)}</span></div><div class="hb-cb">${sayBtns(p.ko)}${lrnB(p.id)}${favB(p.id)}</div></div>${det}</div>`;
  }
  function gCard(g){
    const open=st.expand.has(g.id);let det='';
    if(open)det=`<div class="hb-dt"><div class="hb-rule">${esc(g.rule)}</div>${g.ex.map(e=>exRow(e[0],e[1])).join('')}${g.err?`<p class="hb-nt"><b>Common mistake:</b> ${esc(g.err)}</p>`:''}${g.units.length?`<div class="hb-sec">UNITS</div><div class="hb-chips">${chipU(g.units)}</div>`:''}</div>`;
    return`<div class="hb-c${open?' open':''}"><div class="hb-ch" data-hb="tog" data-id="${esc(g.id)}"><div class="hb-ct"><b class="hb-k">${esc(g.name)}</b><span class="hb-e">${esc(g.en)}</span><span class="hb-bd"><i class="hb-pos">${g.type==='P'?'PARTICLE':'PATTERN'}</i>${lvBadge(g.lvl)}</span></div><div class="hb-cb">${favB(g.id)}</div></div>${det}</div>`;
  }
  const more=(k,total,shown)=>total>shown?`<button class="btn small navy hb-more" data-hb="more" data-k="${k}">SHOW MORE (${total-shown})</button>`:'';
  const list=(k,items,fn,n)=>{if(!items.length)return'<p class="hb-nt">Nothing found. Try another word or filter.</p>';const m=st.more[k]||n||50;return items.slice(0,m).map(fn).join('')+more(k,items.length,Math.min(m,items.length))};
  /* ----- filters ----- */
  const chips=(k,opt,cur)=>`<div class="hb-fl">${opt.map(o=>`<button class="hb-fc${String(cur)===String(o[0])?' on':''}" data-hb="flt" data-k="${k}" data-val="${o[0]}">${o[1]}</button>`).join('')}</div>`;
  const fTopic=()=>chips('topic',[[0,'ALL TOPICS'],...CHS.map((c,i)=>[i+1,c])],st.topic);
  const fPos=()=>chips('pos',[['all','ALL'],['n','NOUN'],['v','VERB'],['a','ADJ'],['adv','ADV'],['x','PHRASE'],['num','NUMBER'],['q','Q & LINK']],st.pos);
  const fLvl=()=>chips('lvl',[['all','ALL LEVELS'],[0,'A1'],[1,'A1+'],[2,'A2 BRIDGE']],st.lvl);
  const okLvl=l=>st.lvl==='all'||+st.lvl===l;
  const fLrn=()=>chips('ln',[['all','ALL'],['done','✓ LEARNED'],['new','NOT YET']],st.ln);
  const okLrn=id=>st.ln==='all'||(st.ln==='done')===isLrn(id);
  const okTopic=us=>!st.topic||chOfUnits(us).includes(st.topic-1);
  const vFiltered=()=>vAll.filter(o=>okLvl(o.lvl)&&okLrn(o.id)&&(st.pos==='all'||PG(o)===st.pos)&&okTopic(o.units)).sort((a,b)=>(a.units[0]||99)-(b.units[0]||99)||a.ko.localeCompare(b.ko,'ko'));
  const pFiltered=()=>pAll.filter(p=>okLvl(p.lvl)&&okLrn(p.id)&&okTopic(p.units));
  /* ----- search ----- */
  function search(q){
    const raw=q.trim();if(!raw)return null;
    const hang=/[가-힣ㄱ-ㅎ]/.test(raw),kq=normK(raw),lq=NOW(raw).trim();
    const re=new RegExp('\\b'+lq.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
    const rank=(ko)=>{const k=normK(ko);return k===kq?0:k.startsWith(kq)?1:2};
    const V=vAll.filter(o=>okLvl(o.lvl)&&(st.pos==='all'||PG(o)===st.pos)&&okTopic(o.units)&&(hang?(normK(o.ko).includes(kq)||(o.fk&&o.fk.some(f=>f.includes(kq)))):(re.test(NOW(o.en))||NOW(rom(o.ko)).replace(/\s/g,'').includes(lq.replace(/\s/g,''))))).sort((a,b)=>hang?rank(a.ko)-rank(b.ko):0);
    const stemT=[];if(hang)V.forEach(o=>{if(o.f){const f=o.f;if(f.stem.length>=2)stemT.push(f.stem);else stemT.push(f.stem+'고',f.pres.slice(0,-1),f.past.slice(0,-1),f.inf)}});
    const P=pAll.filter(p=>okLvl(p.lvl)&&okTopic(p.units)&&(hang?(normK(p.ko).includes(kq)||stemT.some(t=>normK(p.ko).includes(t))):(re.test(NOW(p.en))||NOW(rom(p.ko)).includes(lq)))).sort((a,b)=>hang?rank(a.ko)-rank(b.ko):0);
    const G=gram.filter(g=>okLvl(g.lvl)&&(hang?(g.name.replace(/[()\s]/g,'').includes(kq)||g.ex.some(e=>normK(e[0]).includes(kq))):(re.test(NOW(g.en))||NOW(g.name).includes(lq)||g.ex.some(e=>re.test(NOW(e[1]))))));
    return{V,P,G};
  }
  function viewSearch(){
    const r=search(st.q);
    return `${fTopic()}${fPos()}${fLvl()}<div class="hb-cnt">${r.V.length} words · ${r.P.length} phrases · ${r.G.length} grammar</div>
    <div class="hb-sec big">VOCABULARY (${r.V.length})</div>${r.V.length?list('sv',r.V,vCard,12):'<p class="hb-nt">No words.</p>'}
    <div class="hb-sec big">CONVERSATION (${r.P.length})</div>${r.P.length?list('sp',r.P,pCard,12):'<p class="hb-nt">No sentences.</p>'}
    <div class="hb-sec big">GRAMMAR (${r.G.length})</div>${r.G.length?r.G.map(gCard).join(''):'<p class="hb-nt">No grammar entries.</p>'}`;
  }
  /* ----- views ----- */
  /* [view, icon index, label, corner color] */
  const TILES=[['topics',0,'TOPICS','coral'],['vocab',1,'VOCABULARY','mint'],['phrases',2,'USEFUL PHRASES','mint'],['grammar',3,'GRAMMAR','blue'],['verbs',4,'VERBS & ADJECTIVES','blue'],['numbers',5,'NUMBERS & TIME','yellow'],['survival',6,'SURVIVAL KOREAN','coral'],['dialect',7,'DIALECT','lav']];
  const PERS=[['review',8,'MY LEARNED','mint'],['fav',9,'MY FAVORITES','coral']];
  const icImg=n=>HBIC[n]?`<img class="hb-ic" src="${HBIC[n]}" alt="">`:'<i class="hb-ic ph"></i>';
  function viewHome(){
    const ctx=st.ctx.length?`<div class="hb-ctx"><b>RELATED TO WHERE YOU ARE</b><div class="hb-chips">${chipU(st.ctx)}</div></div>`:'';
    return`${ctx}<div class="hb-tiles">${TILES.map(t=>`<button class="hb-tile c-${t[3]}" data-hb="view" data-v="${t[0]}">${icImg(t[1])}<b>${t[2]}</b></button>`).join('')}</div>
    <div class="hb-tiles hb-pers">${PERS.map(t=>`<button class="hb-tile hb-pt p-${t[3]}" data-hb="view" data-v="${t[0]}">${icImg(t[1])}<b>${t[2].replace(' ','<br>')}</b></button>`).join('')}</div>`;
  }
  function viewInfo(){
    return`<div class="hb-sec big">ABOUT THIS HANDBOOK</div><p class="hb-nt">Everything you need for everyday life in Korea. Levels: <span class="hb-lv l0">A1</span> basic, <span class="hb-lv l1">A1+</span> deeper, <span class="hb-lv l2">A2 BRIDGE</span> next step (A1 – A2).</p>
    <p class="hb-nt">All units are open from the start. Levels are a study guide, not an official certification. Korean and English text is a study draft and should be checked by a native speaker.</p>
    <div class="hb-sec">EDUCATIONAL REFERENCES</div>
    <p class="hb-nt">The educational curriculum of K-ADVENTURE is independently designed with reference to publicly available Korean language learning resources and international language proficiency frameworks.</p>
    <ul class="hb-ref"><li>King Sejong Institute Foundation: Sejong Korean 1A &amp; 1B</li><li>King Sejong Institute Foundation: Korean Language for Travelers</li><li>King Sejong Institute Foundation: Practical Korean 1</li><li>National Institute of Korean Language: Practical Korean Expressions for Foreigners</li><li>National Institute of Korean Language: Standard Curriculum for Korean Language Education (2020)</li><li>National Institute of Korean Language: International Standard Curriculum for Korean Language Education</li><li>National Institute of Korean Language: Korean Learners' Dictionary</li><li>Ministry of Justice, Republic of Korea: Korean Language and Culture, Beginner Levels 1 &amp; 2 (KIIP)</li><li>Council of Europe: Common European Framework of Reference for Languages (CEFR)</li><li>Council of Europe: CEFR Companion Volume (2020)</li></ul>
    <div class="hb-sec">CULTURAL &amp; REGIONAL REFERENCES</div>
    <ul class="hb-ref"><li>Jeju Tourism Organization: VISIT JEJU</li><li>Korea Tourism Organization: VISITKOREA</li><li>제주어왓 (Jeju Language Dictionary)</li></ul>
    <div class="hb-sec">DISCLAIMER</div>
    <p class="hb-nt">K-ADVENTURE is an independent educational game and is not affiliated with or officially endorsed by the institutions listed above. The curriculum, dialogues, game scenarios, and illustrations are independently developed. CEFR level labels are approximate learning guides and do not constitute official language proficiency certification.</p>
    <p class="hb-nt">Tap ♪ to listen, 🐢 for slow speed, ☆ to save a favorite, ✓ to mark an expression as learned.</p>`;
  }
  function viewTopics(){
    return`<div class="hb-leg">${lvBadge(0)} basic ${lvBadge(1)} deeper ${lvBadge(2)} next step</div>`+D.CH.map((c,ci)=>{
      const us=U.filter(u=>u.ch===ci),open=st.chOpen.has(ci);
      return`<div class="hb-chp"><button class="hb-chh${open?' open':''}" data-hb="chap" data-id="${ci}"><span>${ci<8?'CHAPTER '+String(ci+1).padStart(2,'0'):'APPENDIX'}</span><b>${esc(c[0])}</b><small>${esc(c[1])}</small></button>${open?us.map(u=>`<button class="hb-un" data-hb="unit" data-id="${u.id}"><i>${String(u.id).padStart(2,'0')}</i><b>${esc(u.t)}</b><span>${esc(u.ko)}</span><small>${u.vw.length}w · ${u.pw.length}p</small></button>`).join(''):''}</div>`}).join('');
  }
  function viewUnit(){
    const u=UB[st.unit];if(!u)return viewTopics();
    const ctx=st.ctx.length?`<div class="hb-ctx"><b>RELATED TO WHERE YOU ARE</b><div class="hb-chips">${chipU(st.ctx)}</div></div>`:'';
    const core=u.pw.map(i=>phr.get(i.slice(2))).filter(p=>p&&p.lvl===0),ext=u.pw.map(i=>phr.get(i.slice(2))).filter(p=>p&&p.lvl>0);
    let extra='';
    if(u.id===1)extra=`<div class="hb-sec">괜찮아요 · SITUATIONS</div><table class="hb-tb"><tr><th>Situation</th><th>Meaning</th></tr>${SIT['괜찮아요'].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>`;
    if([9,10,11,12].includes(u.id))extra=`<button class="btn small navy" data-hb="view" data-v="numbers">OPEN NUMBER & TIME TABLES ▶</button>`;
    if(u.id===40)extra=`<div class="hb-sec">SENTENCE EXPANSION</div><table class="hb-tb"><tr><th>Basic</th><th>Expanded</th></tr>${[['커피를 마셔요.','저는 아침마다 커피를 마셔요.'],['운동해요.','주말에 친구하고 같이 운동해요.'],['한국어를 공부해요.','매일 한국어를 조금씩 공부해요.'],['비가 와요.','비가 많이 와서 집에 있어요.'],['맛있어요.','조금 맵지만 정말 맛있어요.'],['제주도에 갈 거예요.','다음 주에 친구하고 제주도에 갈 거예요.']].map(r=>`<tr><td>${r[0]} <button class="hb-b" data-hb="say" data-s="${r[0]}">♪</button></td><td>${r[1]} <button class="hb-b" data-hb="say" data-s="${r[1]}">♪</button><br><small class="hb-r">${esc(rom(r[1]))}</small></td></tr>`).join('')}</table>`;
    if(u.id===37)extra=`<p class="hb-nt">Tap each sign word to hear it. Signs are usually short nouns without a verb.</p>`;
    const prev=UB[u.id-1],next=UB[u.id+1];
    return`${ctx}<div class="hb-uh"><i>${u.ch<8?'CHAPTER '+String(u.ch+1).padStart(2,'0'):'APPENDIX'}</i><h2>${String(u.id).padStart(2,'0')}. ${esc(u.t)}</h2><span>${esc(u.ko)}</span></div>
    <div class="hb-sec">KEY WORDS</div>${u.vw.map(i=>vCard(vocab.get(i.slice(2)))).join('')}
    ${core.length?`<div class="hb-sec">USEFUL PHRASES</div>${core.map(pCard).join('')}`:''}
    ${ext.length?`<div class="hb-sec">${u.xl===2?'A2 BRIDGE':'A1+'} EXTENSION</div>${ext.map(pCard).join('')}`:''}
    ${extra}
    ${u.g.length?`<div class="hb-sec">GRAMMAR IN THIS UNIT</div><div class="hb-chips">${chipG(u.g)}</div>`:''}
    <div class="hb-pn">${prev?`<button class="btn small navy" data-hb="unit" data-id="${prev.id}">◀ ${esc(prev.t)}</button>`:'<span></span>'}${next?`<button class="btn small navy" data-hb="unit" data-id="${next.id}">${esc(next.t)} ▶</button>`:''}</div>`;
  }
  const viewVocab=()=>{const a=vFiltered();return`${fTopic()}${fPos()}${fLvl()}${fLrn()}<div class="hb-cnt">${a.length} words</div>${list('vocab',a,vCard)}`};
  const viewPhr=()=>{const a=pFiltered();return`${fTopic()}${fLvl()}${fLrn()}<div class="hb-cnt">${a.length} sentences</div>${list('phrases',a,pCard)}`};
  function viewGrammar(){
    const gs=gram.filter(g=>okLvl(g.lvl)&&(st.gk==='all'||g.type===st.gk));
    return`<div class="hb-sec big">SENTENCE STRUCTURE</div><div class="hb-st"><div><b>English</b><span class="s">I</span><span class="v">eat</span><span class="o">rice.</span></div><small>Subject + Verb + Object</small>
     <div><b>Korean</b><span class="s">저는<small>topic</small></span><span class="o">밥을<small>object</small></span><span class="v">먹어요.<small>verb</small></span></div><small>Subject + Object + Verb. The verb always comes last. In real talk, subjects and objects are often dropped.</small></div>
     ${chips('gk',[['all','ALL'],['P','PARTICLES'],['F','PATTERNS']],st.gk)}${fLvl()}<div class="hb-cnt">${gs.length} entries</div>${gs.map(gCard).join('')}
     <p class="hb-nt">Level labels are a recommended study order for this game, not the official CEFR grammar list.</p>`;
  }
  function verbTable(list,type){
    return`<table class="hb-tb hb-vt"><tr><th></th><th>Dictionary</th><th>Present</th><th>Past</th>${type==='v'?'<th>Future</th>':''}</tr>${list.map(k=>{const o=vocab.get(k),f=o&&o.f;if(!f)return'';return`<tr><td>${favB(o.id)}</td><td data-hb="say" data-s="${k}"><b>${k}</b><small class="hb-e">${esc(o.en)}</small><small class="hb-r">${esc(rom(k))}</small></td><td data-hb="say" data-s="${f.pres}">${f.pres}<small class="hb-r">${esc(rom(f.pres))}</small></td><td data-hb="say" data-s="${f.past}">${f.past}<small class="hb-r">${esc(rom(f.past))}</small></td>${type==='v'?`<td data-hb="say" data-s="${f.fut}">${f.fut}<small class="hb-r">${esc(rom(f.fut))}</small></td>`:''}</tr>`}).join('')}</table>`;
  }
  function viewVerbs(){
    const tabs=chips('vt',[['v','VERBS'],['a','ADJECTIVES'],['irr','IRREGULARS']],st.vt);
    if(st.vt==='irr')return`${tabs}<table class="hb-tb"><tr><th>Type</th><th>Dictionary</th><th>Polite</th></tr>${[['ㄷ','듣다'],['ㄷ','걷다'],['ㅂ','덥다'],['ㅂ','맵다'],['ㅂ','어렵다'],['르','모르다'],['르','빠르다'],['ㅡ 탈락','쓰다'],['ㅡ 탈락','바쁘다'],['ㅡ 탈락','예쁘다']].map(r=>{const f=conj(r[1]);return`<tr><td>${r[0]}</td><td data-hb="say" data-s="${r[1]}">${r[1]}</td><td data-hb="say" data-s="${f.pres}">${f.pres}<small class="hb-r">${esc(rom(f.pres))}</small></td></tr>`}).join('')}</table>
      <p class="hb-nt"><b>Not every verb with the same final consonant is irregular.</b> 듣다 → 들어요 but 받다 → 받아요. 덥다 → 더워요 but 입다 → 입어요. Learn each verb with its polite form.</p>`;
    return tabs+verbTable(st.vt==='v'?vlist:alist,st.vt==='v'?'v':'a')+`<p class="hb-nt">Forms are generated by rules and checked against the common patterns. Tap a cell to listen.</p>`;
  }
  function viewNumbers(){
    const cell=(k,sub)=>`<td data-hb="say" data-s="${esc(k)}"><b>${esc(k)}</b>${sub?`<small class="hb-r">${esc(sub)}</small>`:`<small class="hb-r">${esc(rom(k))}</small>`}</td>`;
    const S=[[0,'영 / 공'],[1,'일'],[2,'이'],[3,'삼'],[4,'사'],[5,'오'],[6,'육'],[7,'칠'],[8,'팔'],[9,'구'],[10,'십'],[11,'십일'],[12,'십이'],[20,'이십'],[30,'삼십'],[40,'사십'],[50,'오십'],[60,'육십'],[70,'칠십'],[80,'팔십'],[90,'구십'],[100,'백']];
    const N=[[1,'하나','한 개'],[2,'둘','두 개'],[3,'셋','세 개'],[4,'넷','네 개'],[5,'다섯','다섯 개'],[6,'여섯','여섯 개'],[7,'일곱','일곱 개'],[8,'여덟','여덟 개'],[9,'아홉','아홉 개'],[10,'열','열 개'],[20,'스물','스무 개'],[30,'서른','서른 개'],[40,'마흔','마흔 개'],[50,'쉰','쉰 개'],[60,'예순','예순 개'],[70,'일흔','일흔 개'],[80,'여든','여든 개'],[90,'아흔','아흔 개']];
    const C=[['개','Things','사과 두 개'],['명','People','세 명'],['잔','Drinks','커피 한 잔'],['병','Bottles','물 두 병'],['장','Paper, tickets','입장권 두 장'],['마리','Animals','고양이 한 마리'],['권','Books','책 세 권'],['대','Cars, machines','자동차 한 대'],['벌','Clothes (sets)','옷 한 벌'],['켤레','Shoes, socks','신발 두 켤레'],['살','Age','스무 살'],['시','Hours','일곱 시'],['번','Times','두 번'],['봉지','Bags','감귤 한 봉지']];
    const T=[['일월','이월','삼월','사월','오월','유월'],['칠월','팔월','구월','시월','십일월','십이월']],DW=['월요일','화요일','수요일','목요일','금요일','토요일','일요일'];
    const TM=[['어제','yesterday'],['오늘','today'],['내일','tomorrow'],['모레','day after tomorrow'],['지난주','last week'],['이번 주','this week'],['다음 주','next week'],['작년','last year'],['올해','this year'],['내년','next year'],['오전','a.m.'],['오후','p.m.'],['아침','morning'],['점심','noon'],['저녁','evening'],['밤','night'],['새벽','dawn'],['반','half'],['하루','1 day'],['이틀','2 days'],['사흘','3 days'],['나흘','4 days'],['닷새','5 days']];
    return`<div class="hb-sec big">SINO-KOREAN (한자어 수사)</div><p class="hb-nt">Used for dates, money, phone numbers, floors, minutes. Also: 천 (1,000), 만 (10,000), 십만, 백만.</p><table class="hb-tb hb-nm"><tr><th>#</th><th>Korean</th><th>#</th><th>Korean</th></tr>${S.reduce((a,r,i)=>{if(i%2===0)a.push([r,S[i+1]]);return a},[]).map(p=>`<tr><td>${p[0][0]}</td>${cell(p[0][1].split(' / ')[0],p[0][1].includes('/')?'영 / 공':'')}${p[1]?`<td>${p[1][0]}</td>${cell(p[1][1])}`:'<td></td><td></td>'}</tr>`).join('')}</table>
    <p class="hb-nt">Examples: 3층 삼 층 · 15분 십오 분 · 7,000원 칠천 원 · 12,000원 만 이천 원 · 010 공일공</p>
    <div class="hb-sec big">NATIVE KOREAN (고유어 수사)</div><p class="hb-nt">Used for counting things and people, age, and hours (1 to 99).</p><table class="hb-tb hb-nm"><tr><th>#</th><th>Number</th><th>With counter</th></tr>${N.map(r=>`<tr><td>${r[0]}</td>${cell(r[1])}${cell(r[2])}</tr>`).join('')}</table>
    <div class="hb-sec big">COUNTERS (단위)</div><table class="hb-tb"><tr><th>Unit</th><th>Used for</th><th>Example</th></tr>${C.map(r=>`<tr><td data-hb="say" data-s="${r[0]}"><b>${r[0]}</b></td><td>${r[1]}</td><td data-hb="say" data-s="${r[2]}">${r[2]}<small class="hb-r">${esc(rom(r[2]))}</small></td></tr>`).join('')}</table>
    <div class="hb-sec big">MONTHS & DAYS</div><table class="hb-tb hb-nm">${T.map(r=>`<tr>${r.map(k=>cell(k)).join('')}</tr>`).join('')}</table><table class="hb-tb hb-nm">${[DW.slice(0,4),DW.slice(4)].map(r=>`<tr>${r.map(k=>cell(k)).join('')}</tr>`).join('')}</table>
    <div class="hb-sec big">TIME WORDS</div><table class="hb-tb hb-nm">${TM.map(r=>`<tr>${cell(r[0])}<td><span class="hb-e">${r[1]}</span></td></tr>`).join('')}</table>
    <div class="hb-pn"><button class="btn small navy" data-hb="unit" data-id="9">UNIT 09 ▶</button><button class="btn small navy" data-hb="unit" data-id="10">UNIT 10 ▶</button><button class="btn small navy" data-hb="unit" data-id="11">UNIT 11 ▶</button><button class="btn small navy" data-hb="unit" data-id="12">UNIT 12 ▶</button></div>`;
  }
  function viewSurvival(){
    return`<div class="hb-alert"><b>LEARNING ONLY</b> · This handbook does not give medical or safety advice and never makes a call.<br><b>112</b> police · <b>119</b> fire / ambulance / rescue · <b>1330</b> Korea Travel Hotline (tourist information and interpreting. It does not replace the emergency numbers.)</div>`+[29,30,31,32].map(id=>{const u=UB[id];return`<div class="hb-sec big">${String(id).padStart(2,'0')}. ${esc(u.t)} · ${esc(u.ko)}</div>${u.pw.map(i=>pCard(phr.get(i.slice(2)))).join('')}`}).join('');
  }
  function viewFav(){
    const f=fav,V=vAll.filter(o=>f.has(o.id)),P=pAll.filter(o=>f.has(o.id)),G=gram.filter(o=>f.has(o.id));
    if(!V.length&&!P.length&&!G.length)return'<p class="hb-nt big">No favorites yet. Tap ☆ on any word, sentence or grammar entry to save it here.</p>';
    return`<div class="hb-sec big">WORDS (${V.length})</div>${V.map(vCard).join('')||'<p class="hb-nt">None.</p>'}<div class="hb-sec big">PHRASES (${P.length})</div>${P.map(pCard).join('')||'<p class="hb-nt">None.</p>'}<div class="hb-sec big">GRAMMAR (${G.length})</div>${G.map(gCard).join('')||'<p class="hb-nt">None.</p>'}`;
  }
  /* ----- 배운 표현 복습 ----- */
  const lrnItems=()=>{const V=vAll.filter(o=>isLrn(o.id)),P=pAll.filter(p=>isLrn(p.id));return{V,P}};
  function viewReview(){
    const{V,P}=lrnItems(),tot=vAll.length+pAll.length,n=V.length+P.length,pct=tot?Math.round(n/tot*100):0;
    const R=st.rv;
    if(R){
      if(R.i>=R.deck.length)return`<div class="hb-fin"><h2>Review complete!</h2><p>${R.got} cards marked as known${R.again?`, ${R.again} to try again`:''}.</p><button class="btn small" data-hb="rvstart">REVIEW AGAIN ▶</button> <button class="btn small navy" data-hb="rvend">BACK TO LIST</button></div>`;
      const it=R.deck[R.i],o=it.startsWith('v:')?vocab.get(it.slice(2)):phr.get(it.slice(2));
      return`<div class="hb-fcw"><div class="hb-cnt">${R.i+1} / ${R.deck.length}</div><div class="hb-fcard"><b class="hb-fk">${esc(o.ko)}</b>${R.show?`<span class="hb-r">${esc(rom(o.ko))}</span><span class="hb-e hb-fe">${esc(o.en)}</span>`:'<small class="hb-nt">Say it out loud, then check the meaning.</small>'}</div>
       <div class="hb-fbt">${sayBtns(o.ko)}</div>
       ${R.show?`<div class="hb-fbt"><button class="btn small navy" data-hb="rvagain">TRY AGAIN LATER</button><button class="btn small" data-hb="rvgot">I KNOW IT ✓</button></div>`:`<div class="hb-fbt"><button class="btn small" data-hb="rvshow">SHOW MEANING</button></div>`}
       <div class="hb-fbt"><button class="hb-fc" data-hb="rvend">STOP</button></div></div>`;
    }
    const f=st.rt,showV=f!=='p'?V:[],showP=f!=='w'?P:[];
    return`<div class="hb-hero hb-lh"><h2>My Learned Expressions</h2><p>Words and sentences you have studied in the game, plus the ones you marked with ✓.</p>
     <div class="hb-pbar"><i style="width:${pct}%"></i></div><small><b>${n}</b> of ${tot} expressions learned (${pct}%) · ${V.length} words · ${P.length} sentences</small></div>
     <button class="btn small hb-startfc" data-hb="rvstart" ${n?'':'disabled'}>START FLASHCARD REVIEW ▶</button>
     ${chips('rt',[['all','ALL'],['w','WORDS'],['p','SENTENCES']],st.rt)}
     ${n?`${showV.length?`<div class="hb-sec big">WORDS (${showV.length})</div>${list('rvv',showV,vCard,30)}`:''}${showP.length?`<div class="hb-sec big">SENTENCES (${showP.length})</div>${list('rvp',showP,pCard,30)}`:''}`:'<p class="hb-nt big">Nothing yet. Clear a travel stop in the game, or tap ✓ on any card to mark it as learned.</p>'}
     <p class="hb-nt">Learned expressions are found automatically from the stages you cleared. Tap ✓ again to unmark one.</p>`;
  }
  function rvStart(){const{V,P}=lrnItems(),d=B_shuffle([...V.map(o=>o.id),...P.map(o=>o.id)]).slice(0,30);st.rv={deck:d,i:0,show:false,got:0,again:0};render()}
  /* ----- DIALECT ----- */
  function viewDialect(){
    const D=diaBuild(),dk=st.dk,X=DIA_X[dk],secs=D[dk];
    const tabs=chips('dk',[['busan','BUSAN 부산'],['jeju','JEJU 제주']],dk);
    const regB=r=>r?`<i class="hb-pos">${esc(String(r).replace(/\s*\(.*$/,'').toUpperCase())}</i>`:'';
    const item=e=>`<div class="hb-dl"><div class="hb-dh"><div class="hb-dt1"><b class="hb-k">${esc(e.d)}</b><span class="hb-r">${esc(e.r||rom(e.d))}</span></div><div class="hb-cb">${sayBtns(e.d)}</div></div>
      <div class="hb-dstd"><span>STANDARD</span> <b>${esc(e.std)}</b> <span class="hb-e">${esc(e.en)}</span></div>
      ${e.note?`<p class="hb-dn">${esc(e.note)}</p>`:''}<div class="hb-bd">${regB(e.reg)}<i class="hb-src">${esc(e.tag)}</i></div></div>`;
    const total=secs.reduce((a,s)=>a+s.items.length,0);
    return`${tabs}<div class="hb-hero hb-dhero"><h2>${esc(X.sub)}</h2><p>${esc(X.intro)}</p></div>
     <div class="hb-alert">Dialect is for <b>understanding and having fun</b>. With people you do not know, standard polite Korean (해요체) is always safe. Spelling and meanings vary by region and age. This is a study draft that should be checked by a native speaker. The voice reads standard Korean, so the real accent and melody will sound different.</div>
     <div class="hb-cnt">${total} expressions</div>
     ${secs.map((s,i)=>{const k=dk+'|'+s.t,open=st.dTog.has(k)?i!==0:i===0;return`<button class="hb-chh${open?' open':''}" data-hb="dsec" data-id="${esc(k)}"><span>${s.items.length}</span><b>${esc(s.t)}</b></button>${open?s.items.map(item).join(''):''}`}).join('')}`;
  }
  const VIEWS={info:viewInfo,dialect:viewDialect,review:viewReview,home:viewHome,topics:viewTopics,unit:viewUnit,vocab:viewVocab,phrases:viewPhr,grammar:viewGrammar,verbs:viewVerbs,numbers:viewNumbers,survival:viewSurvival,fav:viewFav};
  const TITLES={info:'ABOUT',dialect:'DIALECT',review:'MY LEARNED',home:'KOREAN HANDBOOK',topics:'TOPICS',unit:'TOPICS',vocab:'VOCABULARY',phrases:'USEFUL PHRASES',grammar:'GRAMMAR',verbs:'VERBS & ADJECTIVES',numbers:'NUMBERS & TIME',survival:'SURVIVAL KOREAN',fav:'MY FAVORITES'};
  function render(keep){
    const m=g$('.hb-main');if(!m)return;const y=keep?m.scrollTop:0;
    fav=getFav();refreshAuto();
    m.innerHTML=st.q.trim()?viewSearch():VIEWS[st.view]();
    m.scrollTop=y;
    const t=g$('.hb-tt b');t&&(t.textContent=st.q.trim()?'SEARCH':TITLES[st.view]);
    const w=g$('.hb-wrap');w.classList.toggle('hb-norom',!SET.rom);w.classList.toggle('hb-noen',!SET.en);
    g$('[data-k=rom]').textContent='ROMAN '+(SET.rom?'ON':'OFF');g$('[data-k=en]').textContent='ENGLISH '+(SET.en?'ON':'OFF');g$('[data-k=rom]').classList.toggle('on',!!SET.rom);g$('[data-k=en]').classList.toggle('on',!!SET.en);
    const vs=g$('.hb-vs');if(vs)vs.textContent=koVoice()?'':'Korean voice not available on this device. Text only.';
  }
  function nav(view,x){st.hist.push({view:st.view,unit:st.unit,topic:st.topic,pos:st.pos,lvl:st.lvl});if(st.hist.length>30)st.hist.shift();
    st.view=view;st.rv=null;if(x)Object.assign(st,x);st.q='';const q=g$('#hb-q');if(q)q.value='';render()}
  function back(){
    if(st.q.trim()){st.q='';g$('#hb-q').value='';render();return}
    if(st.hist.length){const h=st.hist.pop();Object.assign(st,h);render();return}
    if(st.view!=='home'){st.view='home';render();return}
    opts.onExit&&opts.onExit();
  }
  root.innerHTML=`<div class="hb-wrap"><div class="hb-top"><button class="hb-bk" data-hb="back" aria-label="Back"><i class="hb-arw"></i></button><div class="hb-tt"><b>KOREAN HANDBOOK</b></div><button class="hb-bk hb-inf" data-hb="view" data-v="info" aria-label="About this handbook">i</button>${opts.overlay?'<button class="hb-bk" data-hb="close" aria-label="Close handbook">✕</button>':''}</div>
   <div class="hb-panel"><div class="hb-sr"><input id="hb-q" type="search" autocomplete="off" placeholder="Search Korean or English" aria-label="Search"><button class="hb-qx" data-hb="qclear" aria-label="Clear search">✕</button></div>
   <div class="hb-set"><button class="hb-fc" data-hb="set" data-k="rom">ROMAN ON</button><button class="hb-fc" data-hb="set" data-k="en">ENGLISH ON</button></div><span class="hb-vs"></span><div class="hb-main"></div></div></div>`;
  hbIconLoad(()=>{if(st.view==='home'&&!st.q.trim())render(true)});
  let tmr;g$('#hb-q').addEventListener('input',e=>{clearTimeout(tmr);tmr=setTimeout(()=>{st.q=e.target.value;st.more={};render()},120)});
  root.addEventListener('click',e=>{
    const b=e.target.closest('[data-hb]');if(!b||!root.contains(b))return;const a=b.dataset.hb;
    if(a==='say')speak(b.dataset.s);
    else if(a==='slow')speak(b.dataset.s,true);
    else if(a==='fav'){const s=getFav(),id=b.dataset.id;s.has(id)?s.delete(id):s.add(id);setFav(s);fav=s;if(st.view==='fav'&&!st.q)render(true);else root.querySelectorAll(`[data-hb=fav][data-id="${CSS.escape(id)}"]`).forEach(x=>{x.classList.toggle('on',s.has(id));x.textContent=s.has(id)?'★':'☆'})}
    else if(a==='tog'){const id=b.dataset.id;st.expand.has(id)?st.expand.delete(id):st.expand.add(id);render(true)}
    else if(a==='view')nav(b.dataset.v,{pos:'all',lvl:'all',topic:0,more:{}});
    else if(a==='unit'){nav('unit',{unit:+b.dataset.id})}
    else if(a==='gram'){st.expand.add('g:'+b.dataset.id);nav('grammar',{gk:'all',lvl:'all'});const c=[...root.querySelectorAll('.hb-c')].find(x=>x.querySelector('[data-id="g:'+b.dataset.id+'"]'));c&&c.scrollIntoView&&c.scrollIntoView({block:'start'})}
    else if(a==='chap'){const i=+b.dataset.id;st.chOpen.has(i)?st.chOpen.delete(i):st.chOpen.add(i);render(true)}
    else if(a==='rvstart')rvStart();
    else if(a==='rvshow'){st.rv.show=true;render(true)}
    else if(a==='rvgot'){st.rv.got++;st.rv.i++;st.rv.show=false;render()}
    else if(a==='rvagain'){st.rv.again++;st.rv.deck.push(st.rv.deck[st.rv.i]);st.rv.i++;st.rv.show=false;render()}
    else if(a==='rvend'){st.rv=null;render()}
    else if(a==='dsec'){const k=b.dataset.id;st.dTog.has(k)?st.dTog.delete(k):st.dTog.add(k);render(true)}
    else if(a==='lrn'){toggleLrn(b.dataset.id);render(true)}
    else if(a==='flt'){const k=b.dataset.k;st[k]=(k==='topic')?+b.dataset.val:b.dataset.val;st.more={};render(true)}
    else if(a==='more'){const k=b.dataset.k;st.more[k]=(st.more[k]||50)+50;render(true)}
    else if(a==='vq'){st.q=b.dataset.s;g$('#hb-q').value=st.q;render()}
    else if(a==='set'){SET[b.dataset.k]=SET[b.dataset.k]?0:1;lss('kq.hb.set',SET);render(true)}
    else if(a==='qclear'){st.q='';g$('#hb-q').value='';render()}
    else if(a==='back')back();
    else if(a==='close')opts.onClose&&opts.onClose();
  });
  if(window.speechSynthesis&&speechSynthesis.addEventListener)speechSynthesis.addEventListener('voiceschanged',()=>{const vs=g$('.hb-vs');if(vs)vs.textContent=koVoice()?'':'Korean voice not available on this device. Text only.'});
  if(opts.units&&opts.units.length){st.view='unit';st.unit=opts.units[0]}
  render();
  return{st,render,go:(view,x)=>nav(view,x)};
}

/* ---------- screen + in-game overlay ---------- */
let scr=null,ov=null,fab=null,last=null;
function ensureScreen(){
  if($('#s-hb'))return;const sec=document.createElement('section');sec.className='screen';sec.id='s-hb';sec.innerHTML='<div id="hb-root"></div>';
  const sk=$('#s-skill');sk.parentNode.appendChild(sec);
}
window.HBICONS={load:hbIconLoad,get:n=>HBIC[n],loadSk:SK_SHEET.load,getSk:n=>SK_SHEET.HBIC[n]};
window.buildHB=()=>{ensureScreen();if(!scr)scr=mount($('#hb-root'),{onExit:()=>go('skill',buildSkill)});else scr.render(true)};
function ctxUnits(){
  const mode=(typeof curMode!=='undefined')?curMode:'',list=STAGE_U[mode];if(!list)return[];
  let li=null;
  if(screen==='talk'&&typeof T!=='undefined'&&T)li=T.li;
  else if(last&&last.mode===mode)li=last.li;
  return li!=null&&list[li]?list[li]:[];
}
function openOv(units){
  if(ov)return;
  ov=document.createElement('div');ov.id='hb-ov';($('#stage')||document.body).appendChild(ov);
  window.__hbOpen=true;try{speechSynthesis.cancel()}catch(e){}
  mount(ov,{overlay:1,units,onClose:closeOv,onExit:closeOv});
}
function closeOv(){if(!ov)return;ov.remove();ov=null;window.__hbOpen=false;try{speechSynthesis.cancel()}catch(e){}}
window.HANDBOOK={open:units=>openOv(units||ctxUnits()),close:closeOv,conj,rom,units:U,vocab:vAll,phrases:pAll,grammar:gram,STAGE_U};
/* 게임 화면에 작은 핸드북 아이콘 */
function ensureFab(){
  if(fab)return;fab=document.createElement('button');fab.id='hb-fab';fab.setAttribute('aria-label','Open Korean Handbook');fab.innerHTML='📖';fab.style.display='none';
  fab.addEventListener('click',e=>{e.stopPropagation();openOv(ctxUnits())});($('#stage')||document.body).appendChild(fab);
}
function fabCheck(){
  ensureFab();let show=false;
  if(!ov){
    const mode=typeof curMode!=='undefined'?curMode:'';
    if(screen==='talk'||screen==='bz')show=1;
    else if(screen==='map'&&(mode==='real'||mode==='realjeju'))show=1;
    else if(screen==='hq'){const m=$('#hqmap');show=m&&m.classList.contains('el')}
    else if(screen==='hql'){const t=$('#hqtag');show=t&&!/^0-/.test(t.textContent||'')}
  }
  fab.style.display=show?'flex':'none';
}
setInterval(fabCheck,400);
/* 서울·제주 스테이지 미니게임이 열릴 때 마지막 스테이지를 기억 */
['SEOUL','JEJU'].forEach(n=>{const o=window[n];if(!o||!o.run)return;const mode=n==='SEOUL'?'real':'realjeju',orig=o.run;o.run=function(li,fin){last={mode,li};return orig.apply(this,arguments)}});
})();
