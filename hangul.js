/* =====================================================================
   HANGUL QUEST — beginner Hangul course (Level 0)
   Loaded after index.html's main script; uses its globals ($, $$, go, ls, lsj, MATE, startPath, ...)
   ===================================================================== */
(function(){
'use strict';

/* ---------- Hangul data & unicode composition ---------- */
const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'.split('');
const JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'.split('');
const JONG=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const sy=(c,v,j='')=>String.fromCharCode(0xAC00+(CHO.indexOf(c)*21+JUNG.indexOf(v))*28+JONG.indexOf(j));
function dc(ch){const n=ch.charCodeAt(0)-0xAC00;if(n<0||n>11171)return [ch];const j=n%28,v=((n-j)/28)%21,c=Math.floor(n/588);return j?[CHO[c],JUNG[v],JONG[j]]:[CHO[c],JUNG[v]]}
const RC={ㄱ:'g',ㄴ:'n',ㄷ:'d',ㄹ:'r',ㅁ:'m',ㅂ:'b',ㅅ:'s',ㅇ:'',ㅈ:'j',ㅊ:'ch',ㅋ:'k',ㅌ:'t',ㅍ:'p',ㅎ:'h',ㄲ:'kk',ㄸ:'tt',ㅃ:'pp',ㅆ:'ss',ㅉ:'jj'};
const RV={ㅏ:'a',ㅓ:'eo',ㅗ:'o',ㅜ:'u',ㅡ:'eu',ㅣ:'i',ㅑ:'ya',ㅕ:'yeo',ㅛ:'yo',ㅠ:'yu',ㅐ:'ae',ㅒ:'yae',ㅔ:'e',ㅖ:'ye',ㅘ:'wa',ㅙ:'wae',ㅚ:'oe',ㅝ:'wo',ㅞ:'we',ㅟ:'wi',ㅢ:'ui'};
const RJ={ㄱ:'k',ㄴ:'n',ㄷ:'t',ㄹ:'l',ㅁ:'m',ㅂ:'p',ㅇ:'ng',ㅅ:'t',ㅈ:'t',ㅊ:'t',ㅌ:'t',ㅋ:'k',ㅍ:'p'};
const RCD={ㄱ:'g / k',ㄷ:'d / t',ㅂ:'b / p',ㄹ:'r / l',ㅇ:'silent / ng'};
const CNAME={ㄱ:'기역',ㄴ:'니은',ㄷ:'디귿',ㄹ:'리을',ㅁ:'미음',ㅂ:'비읍',ㅅ:'시옷',ㅇ:'이응',ㅈ:'지읒',ㅊ:'치읓',ㅋ:'키읔',ㅌ:'티읕',ㅍ:'피읖',ㅎ:'히읗'};
const romS=ch=>{const p=dc(ch);return p.length<2?(RC[p[0]]||RV[p[0]]||p[0]):(RC[p[0]]||'')+RV[p[1]]+(p[2]?RJ[p[2]]:'')};
const romOf=t=>[...t].map(romS).join('-');
const VERT=new Set('ㅏㅐㅑㅒㅓㅔㅕㅖㅣ'.split(''));
const typ=ch=>/[ㅏ-ㅣ]/.test(ch)?'v':/[ㄱ-ㅎ]/.test(ch)?'c':'s';
const letters=t=>{const o=[];[...t].forEach(ch=>{const p=dc(ch);p.forEach((x,i)=>o.push(i===2?'_'+x:x))});return [...new Set(o)]};

const V6=['ㅏ','ㅓ','ㅗ','ㅜ','ㅡ','ㅣ'],V10=[...V6,'ㅑ','ㅕ','ㅛ','ㅠ'];
const C14=['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ','ㅂ','ㅅ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const BOOKV=['ㅏ','ㅑ','ㅓ','ㅕ','ㅗ','ㅛ','ㅜ','ㅠ','ㅡ','ㅣ'];
const BONUS=['ㄲ','ㄸ','ㅃ','ㅆ','ㅉ','ㅐ','ㅒ','ㅔ','ㅖ','ㅘ','ㅙ','ㅚ','ㅝ','ㅞ','ㅟ','ㅢ'];
const SPOT=[['ㅏ','ㅓ'],['ㅗ','ㅜ'],['ㅡ','ㅣ'],['ㅓ','ㅗ'],['ㅡ','ㅜ']];

const W={'나무':['Tree','🌳'],'누구':['Who','❓'],'오이':['Cucumber','🥒'],'아기':['Baby','👶'],'어머니':['Mother','👩'],'고구마':['Sweet potato','🍠'],'아이':['Child','🧒'],
'바다':['Sea','🌊'],'소리':['Sound','🔊'],'오리':['Duck','🦆'],'두부':['Tofu','⬜'],'바나나':['Banana','🍌'],'버스':['Bus','🚌'],'모자':['Hat','🎩'],'지도':['Map','🗺️'],'바지':['Pants','👖'],'하마':['Hippo','🦛'],'호수':['Lake','🏞️'],
'커피':['Coffee','☕'],'기차':['Train','🚆'],'치마':['Skirt','👗'],'코':['Nose','👃'],'타조':['Ostrich','🐦'],'파':['Green onion','🧅'],'포도':['Grapes','🍇'],
'야구':['Baseball','⚾'],'여자':['Woman','🚺'],'여우':['Fox','🦊'],'우유':['Milk','🥛'],'요리':['Cooking','🍳'],'휴가':['Vacation','🏖️'],'이유':['Reason','💡'],
'주스':['Juice','🧃'],'치즈':['Cheese','🧀'],'고기':['Meat','🥩'],'나라':['Country','🏳️'],'여기':['Here','📍'],'거기':['There','👉'],'저기':['Over there','👈'],'아버지':['Father','👨'],'다리':['Bridge / leg','🌉'],'토마토':['Tomato','🍅'],'소파':['Sofa','🛋️'],
'꼬리':['Tail','🦊'],'뿌리':['Root','🌱'],'아빠':['Dad','👨'],'토끼':['Rabbit','🐇'],'가게':['Shop','🏪'],'개':['Dog','🐕'],'해':['Sun','☀️'],'네':['Yes','👍'],'예':['Yes (polite)','🙆'],'사과':['Apple','🍎'],'과자':['Snack','🍪'],'의사':['Doctor','🩺'],'쥐':['Mouse','🐭'],'귀':['Ear','👂'],'회사':['Company','🏢'],'뭐':['What','❔'],'새':['Bird','🐦'],'배':['Pear / Ship','🍐'],
'안녕':['Hello','👋'],'한국':['Korea','🇰🇷'],'물':['Water','💧'],'밥':['Rice / meal','🍚'],'집':['House','🏠'],'책':['Book','📖'],'문':['Door','🚪'],'산':['Mountain','⛰️'],'강':['River','🏞️'],'꽃':['Flower','🌸'],'옷':['Clothes','👕'],'김치':['Kimchi','🥬'],'서울':['Seoul','🏙️'],'부산':['Busan','🌉'],'택시':['Taxi','🚕'],'호텔':['Hotel','🏨'],'공원':['Park','🌳'],'감자':['Potato','🥔'],'김밥':['Gimbap','🍙'],'불고기':['Bulgogi','🍖'],'비빔밥':['Bibimbap','🍲'],'지하철':['Subway','🚇'],'낮':['Daytime','☀️'],'밭':['Field','🌾']};

/* ---------- lessons ---------- */
const CB=['ㅇ','ㄴ','ㅁ','ㄱ','ㄷ'],CB2=[...CB,'ㄹ','ㅂ','ㅅ','ㅈ','ㅎ'],CB3=[...CB2,'ㅋ','ㅌ','ㅍ','ㅊ'];
const CD=['ㄲ','ㄸ','ㅃ','ㅆ','ㅉ'];
const VX=['ㅐ','ㅔ','ㅒ','ㅖ','ㅘ','ㅙ','ㅚ','ㅝ','ㅞ','ㅟ','ㅢ'];
const STG=[
 {id:'0-0',name:'Welcome to Hangul',ic:'한',L:[{id:'0-0',title:'Welcome!',tut:1}]},
 {id:'0-1',name:'Hello, Hangul!',ic:'ㅏ',L:[
  {id:'0-1A',title:'First Three Sounds',nv:['ㅏ','ㅜ','ㅣ'],kc:['ㅇ'],kv:['ㅏ','ㅜ','ㅣ']},
  {id:'0-1B',title:'Three More Sounds',nv:['ㅓ','ㅗ','ㅡ'],kc:['ㅇ'],kv:V6,spot:1},
  {id:'0-1C',title:'Vowel Challenge',kc:['ㅇ'],kv:V6,chal:12,cover:V6}]},
 {id:'0-2',name:'Letter Hunter',ic:'ㄴ',L:[
  {id:'0-2A',title:'Meet ㄴ and ㅁ',nc:['ㄴ','ㅁ'],kc:['ㅇ','ㄴ','ㅁ'],kv:V6,nw:2},
  {id:'0-2B',title:'Meet ㄱ and ㄷ',nc:['ㄱ','ㄷ'],kc:CB,kv:V6,nw:2},
  {id:'0-2C',title:'Consonant Challenge',kc:CB,kv:V6,chal:14,cover:['ㄴ','ㅁ','ㄱ','ㄷ','ㅇ'],nw:1}]},
 {id:'0-3',name:'Letter Factory',ic:'가',L:[
  {id:'0-3A',title:'Free Build',kc:CB,kv:V6,custom:'free'},
  {id:'0-3B',title:'Side-by-Side Blocks',kc:CB,kv:V6,custom:'side'},
  {id:'0-3C',title:'Top-and-Bottom Blocks',kc:CB,kv:V6,custom:'top'},
  {id:'0-3D',title:'Missing Pieces',kc:CB,kv:V6,custom:'miss'},
  {id:'0-3E',title:'Word Factory',kc:CB,kv:V6,custom:'words'},
  {id:'0-3F',title:'Factory Challenge',kc:CB,kv:V6,custom:'final',min:.8}]},
 {id:'0-4',name:'Collect Them All',ic:'24',L:[
  {id:'0-4A',title:'ㄹ ㅂ ㅅ',nc:['ㄹ','ㅂ','ㅅ'],kc:[...CB,'ㄹ','ㅂ','ㅅ'],kv:V6,nw:2,builds:2},
  {id:'0-4B',title:'ㅈ ㅎ',nc:['ㅈ','ㅎ'],kc:CB2,kv:V6,nw:2,builds:2},
  {id:'0-4C',title:'ㅋ ㅌ ㅍ ㅊ',nc:['ㅋ','ㅌ','ㅍ','ㅊ'],kc:CB3,kv:V6,rowV:['ㅏ','ㅗ','ㅜ','ㅣ'],nw:2,builds:2},
  {id:'0-4D',title:'ㅑ ㅕ',nv:['ㅑ','ㅕ'],kc:CB3,kv:[...V6,'ㅑ','ㅕ'],nw:2,exC:['ㅇ','ㄴ','ㅁ']},
  {id:'0-4E',title:'ㅛ ㅠ',nv:['ㅛ','ㅠ'],kc:CB3,kv:V10,nw:2,exC:['ㅇ','ㄱ','ㅎ']},
  {id:'0-4F',title:'Basic Hangul Review',kc:CB3,kv:V10,chal:24,cover:[...C14,...BOOKV],min:.8}]},
 {id:'0-5',name:'My First Korean Words',ic:'버스',L:[
  {id:'0-5A',title:'Food & Drinks',kc:CB3,kv:V10,words:['커피','우유','주스','치즈','바나나','두부','고기'],read:1},
  {id:'0-5B',title:'Getting Around',kc:CB3,kv:V10,words:['버스','기차','지도','여기','거기','저기','다리','호수'],read:1},
  {id:'0-5C',title:'People & Places',kc:CB3,kv:V10,words:['아기','아이','어머니','아버지','여자','나라','바다'],read:1},
  {id:'0-5D',title:'Word Reading Challenge',kc:CB3,kv:V10,chal:15,wordsOnly:1,min:.8}]},
 {id:'0-6',name:'Double Trouble',ic:'ㄲ',L:[
  {id:'0-6A',title:'ㄲ ㄸ',nc:['ㄲ','ㄸ'],kc:[...CB3,'ㄲ','ㄸ'],kv:V10,nw:2},
  {id:'0-6B',title:'ㅃ ㅆ ㅉ',nc:['ㅃ','ㅆ','ㅉ'],kc:[...CB3,...CD],kv:V10,nw:2},
  {id:'0-6C',title:'ㅐ ㅔ ㅒ ㅖ',nv:['ㅐ','ㅔ','ㅒ','ㅖ'],kc:[...CB3,...CD],kv:[...V10,'ㅐ','ㅔ','ㅒ','ㅖ'],nw:2,exC:['ㄱ','ㅎ','ㅇ']},
  {id:'0-6D',title:'ㅘ ㅙ ㅚ',nv:['ㅘ','ㅙ','ㅚ'],kc:[...CB3,...CD],kv:[...V10,'ㅐ','ㅔ','ㅒ','ㅖ','ㅘ','ㅙ','ㅚ'],nw:2,exC:['ㄱ','ㅎ','ㅇ']},
  {id:'0-6E',title:'ㅝ ㅞ ㅟ ㅢ',nv:['ㅝ','ㅞ','ㅟ','ㅢ'],kc:[...CB3,...CD],kv:[...V10,...VX],nw:2,exC:['ㄱ','ㅇ','ㅈ']},
  {id:'0-6F',title:'Double Trouble Challenge',kc:[...CB3,...CD],kv:[...V10,...VX],chal:20,cover:[...CD,...VX],min:.8}]},
 {id:'0-7',name:'Secret Bottom Block',ic:'안',L:[
  {id:'0-7A',title:'Bottom ㄴ ㅁ ㅇ',nj:['ㄴ','ㅁ','ㅇ'],kj:['ㄴ','ㅁ','ㅇ'],words:['안녕','산','문','강','공원','감자']},
  {id:'0-7B',title:'Bottom ㄱ ㅂ',nj:['ㄱ','ㅂ'],kj:['ㄴ','ㅁ','ㅇ','ㄱ','ㅂ'],words:['한국','책','밥','집','김밥']},
  {id:'0-7C',title:'Bottom ㄹ',nj:['ㄹ'],kj:['ㄴ','ㅁ','ㅇ','ㄱ','ㅂ','ㄹ'],words:['물','서울','호텔','불고기','지하철']},
  {id:'0-7D',title:'Same Sound: ㅅ ㅈ ㅊ ㅌ',nj:['ㅅ','ㅈ','ㅊ','ㅌ'],kj:['ㄴ','ㅁ','ㅇ','ㄱ','ㅂ','ㄹ','ㅅ','ㅈ','ㅊ','ㅌ'],words:['옷','낮','꽃','밭']},
  {id:'0-7E',title:'Sounds That Link',custom:'link',kj:[]},
  {id:'0-7F',title:'Final Review',chal:20,min:.8,kj:['ㄴ','ㅁ','ㅇ','ㄱ','ㅂ','ㄹ','ㅅ','ㅈ','ㅊ','ㅌ'],cover:['ㄴ','ㅁ','ㅇ','ㄱ','ㅂ','ㄹ','ㅅ'].map(x=>'_'+x),words:['한국','서울','부산','김치','비빔밥','택시','공원','꽃']}]}
];
STG.forEach(s=>s.L.forEach(l=>{l.stage=s;if(l.nj||l.chal&&l.id==='0-7F'||l.custom==='link'){l.kc=l.kc||[...CB3,...CD];l.kv=l.kv||[...V10,...VX]}}));
const ALLC=[...CB3,...CD],ALLV=[...V10,...VX];

/* ---------- storage ---------- */
let DB=lsj('kq.hq',null)||{l:{},s:{},f:{},mute:0};
const save=()=>ls('kq.hq',JSON.stringify(DB));
function rec(targets,ok){targets.forEach(t=>{const o=DB.l[t]=DB.l[t]||{seen:1,right:0,wrong:0,streak:0};o.seen=1;if(ok){o.right++;o.streak++}else{o.wrong++;o.streak=0}});save()}
function seen(t){const o=DB.l[t]=DB.l[t]||{seen:1,right:0,wrong:0,streak:0};o.seen=1;save()}
function lstate(ch){const o=DB.l[ch];if(!o||!o.seen)return 'LOCKED';const n=o.right+o.wrong,acc=n?o.right/n:1;
  if(o.wrong>=3&&acc<.6)return 'NEEDS REVIEW';if(o.right>=8&&acc>=.85&&o.streak>=3)return 'MASTERED';if(o.right>=3)return 'PRACTICED';return 'DISCOVERED'}
const lessonDone=id=>!!(DB.s[id]&&DB.s[id].done);
const stageDone=s=>s.L.every(l=>lessonDone(l.id));
const stageOpen=i=>i===0||stageDone(STG[i-1]);
const lessonOpen=(s,i)=>i===0||lessonDone(s.L[i-1].id);

/* ---------- helpers ---------- */
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pk=a=>a[Math.floor(Math.random()*a.length)];
const opts=(ans,pool,n)=>sh([ans,...sh([...new Set(pool)].filter(x=>x!==ans)).slice(0,n-1)]);
const ENC=['Almost!','Try again!',"You've got this!",'Listen one more time.',"Let's try another letter."];
const GOOD=['Great job!','Nice!','Perfect!','You got it!','Wonderful!'];

/* ---------- audio (Korean voice only, never an English fallback) ---------- */
let KOV=null;const HQ={ko:false};
function loadVoices(){return new Promise(res=>{
  if(!('speechSynthesis' in window))return res(false);
  const f=()=>{KOV=speechSynthesis.getVoices().find(v=>/^ko/i.test(v.lang))||null;return !!KOV};
  if(f())return res(true);let n=0;const t=setInterval(()=>{if(f()||++n>10){clearInterval(t);res(!!KOV)}},150);
  speechSynthesis.onvoiceschanged=()=>{if(f()){clearInterval(t);res(true)}}})}
function say(t,slow){if(!HQ.ko||DB.mute||!t)return false;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.voice=KOV;u.rate=slow?.5:.85;speechSynthesis.speak(u);LP&&(LP.heard=true);return true}catch(e){return false}}
const canHear=()=>HQ.ko&&!DB.mute;

/* ---------- step builders ---------- */
const EXC_DEF=['ㅇ','ㄴ','ㅁ','ㄱ','ㅎ','ㅈ'];
const hearV=(v,kv,n=3)=>({t:'pick',prompt:'Listen and choose the correct vowel.',audio:sy('ㅇ',v),answer:v,options:opts(v,kv,n),targets:[v],hint:`${v} = "${RV[v]}"`,expl:`${v} sounds like "${RV[v]}".`});
const hearS=(c,v,kc,kv,n=3)=>{const a=sy(c,v);const pool=[...kc.filter(x=>x!==c).map(x=>sy(x,v)),...kv.filter(x=>x!==v).map(x=>sy(c,x))];
  return {t:'pick',prompt:'Listen and find the matching syllable.',audio:a,answer:a,options:opts(a,pool.slice(0,Math.max(3,pool.length)).filter((_,i)=>i<pool.length),n),targets:[c,v],hint:`${a} = "${romS(a)}"`,expl:`${a} is read "${romS(a)}".`}};
const findC=(c,v,kc,n=3)=>({t:'pick',prompt:'Which consonant is in this syllable?',big:sy(c,v),bigCls:'s',answer:c,options:opts(c,kc,n),targets:[c],say:sy(c,v),hint:`${sy(c,v)} = "${romS(sy(c,v))}"`,expl:`${sy(c,v)} = ${c} + ${v}.`});
const findV=(c,v,kv,n=3)=>({t:'pick',prompt:'Which vowel is in this syllable?',big:sy(c,v),bigCls:'s',answer:v,options:opts(v,kv,n),targets:[v],say:sy(c,v),hint:`${sy(c,v)} = "${romS(sy(c,v))}"`,expl:`${sy(c,v)} = ${c} + ${v}.`});
const spot=(a,b)=>({t:'pick',prompt:`Which letter says "${RV[a]}"?`,answer:a,options:sh([a,b]),targets:[a,b],say:sy('ㅇ',a),hint:`${a} = "${RV[a]}", ${b} = "${RV[b]}"`,expl:`${a} says "${RV[a]}". ${b} says "${RV[b]}".`});
const hearSpot=(a,b)=>({t:'pick',prompt:'Listen and choose the correct vowel.',audio:sy('ㅇ',a),answer:a,options:sh([a,b]),targets:[a,b],hint:`${a} = "${RV[a]}"`,expl:`${a} sounds like "${RV[a]}".`});
const readS=(c,v,pool)=>{const a=sy(c,v),r=romS(a);return {t:'pick',prompt:'How do you read this?',big:a,bigCls:'s',answer:r,options:opts(r,pool.map(romS),3),optCls:'txt',targets:[c,v],say:a,audio:a,hint:'Tap LISTEN to hear it.',expl:`${a} = "${r}".`}};
const finalSnd=syl=>{const p=dc(syl),r=RJ[p[2]];return {t:'pick',prompt:'What sound does the bottom block make?',big:syl,bigCls:'s',answer:r,options:opts(r,['k','n','t','l','m','p','ng'],4),optCls:'txt',targets:['_'+p[2]],say:syl,audio:syl,hint:`${syl} = "${romS(syl)}"`,expl:`The bottom ${p[2]} in ${syl} makes the "${r}" sound.`}};
const hearF=(syl)=>{const p=dc(syl),b=sy(p[0],p[1]);return {t:'pick',prompt:'Listen. Which one did you hear?',audio:syl,answer:syl,options:sh([syl,b]),targets:['_'+p[2]],hint:`${syl} = "${romS(syl)}", ${b} = "${romS(b)}"`,expl:`${syl} has a bottom block: "${romS(syl)}".`}};
const wordB=(w,pool)=>{const parts=[...w],d=pk(pool.filter(x=>!parts.includes(x))||['아']);return {t:'word',word:w,parts,meaning:W[w][0],icon:W[w][1],chips:sh([...parts,...(d?[d]:[])]),targets:letters(w),hint:romOf(w)}};
const wordR=(w)=>({t:'pick',prompt:'What does this word mean?',big:w,bigCls:'s',answer:W[w][0],options:opts(W[w][0],Object.keys(W).filter(x=>x!==w).map(x=>W[x][0]),3),optCls:'txt',targets:letters(w),say:w,audio:w,hint:`${w} = "${romOf(w)}"`,expl:`${w} (${romOf(w)}) means "${W[w][0]}".`});
const build=(c,v,j,mode,o={})=>({t:'build',target:[c,v,j||''],mode,targets:letters(sy(c,v,j||'')),...o});
const disc=(ch,ex,cls)=>({t:'disc',ch,ex,cls});
const info=o=>({t:'info',...o});

function usable(w,kc,kv,kj){return letters(w).every(x=>x[0]==='_'?kj.includes(x.slice(1)):kc.includes(x)||kv.includes(x))}
function wordsFor(L,list){const kc=L.kc||[],kv=L.kv||[],kj=L.kj||[];return (list||Object.keys(W)).filter(w=>W[w]&&usable(w,kc,kv,kj))}
function sylPool(kc,kv){const o=[];kc.forEach(c=>kv.forEach(v=>o.push([c,v])));return o}

/* ---------- lesson generators ---------- */
function genTutorial(){
  return [
   info({prompt:'Welcome to Hangul!',lines:["You don't need to know any Korean to start.","Let's learn your first Korean letters together!"],big:'한글',btn:"LET'S BEGIN"}),
   info({prompt:'Meet a Korean Letter',lines:['This is a Korean vowel.','Tap the sound button to hear it.'],big:'ㅏ',bigCls:'v',audio:'아',needListen:1,disc:'ㅏ'}),
   {t:'pick',prompt:'Find the matching letter!',big:'ㅏ',bigCls:'v',answer:'ㅏ',options:sh(['ㅗ','ㅏ','ㅜ']),targets:[],hint:'Look at the shape: a long line with a short line on the right.',expl:'The matching letter is ㅏ.',tut:1},
   info({prompt:'Build Your First Syllable',lines:['Korean letters fit together into syllable blocks.','When ㅇ comes first, it is silent.'],eq:['ㅇ','ㅏ','아']}),
   build('ㅇ','ㅏ','','auto',{prompt:'Choose ㅏ and make 아!',trayV:sh(['ㅏ','ㅗ','ㅜ']),tut:1})
  ];
}
function genStd(L,focus){
  const S=[],kc=L.kc||['ㅇ'],kv=L.kv||V6,kj=L.kj||[];
  const nonO=kc.filter(c=>c!=='ㅇ');
  (L.nv||[]).forEach(v=>{
    const exC=(L.exC||(kc.length>1?kc.filter(c=>EXC_DEF.includes(c)).slice(0,3):['ㅇ']));
    S.push(disc(v,exC.map(c=>sy(c,v)),'v'));
  });
  (L.nc||[]).forEach(c=>{
    const rv=(L.rowV||V6).filter(v=>kv.includes(v));
    S.push(disc(c,rv.map(v=>sy(c,v)),'c'));
    if(L.nc.indexOf(c)%2===1||L.nc.length===1||(L.nc.length>2&&L.nc.indexOf(c)===L.nc.length-1)){/* grouped checks below */}
  });
  (L.nj||[]).forEach(j=>{const ex=Object.keys(W).filter(w=>[...w].some(ch=>dc(ch)[2]===j)).slice(0,3).map(w=>[...w].find(ch=>dc(ch)[2]===j));
    S.push(disc('_'+j,ex,'f'))});
  const ncv=(L.nv||[]);
  ncv.forEach(v=>{S.push(hearV(v,kv,Math.min(3,kv.length)));const c=pk((L.exC||kc).filter(x=>x!=='ㅇ').concat('ㅇ'));S.push(findV(c,v,kv,Math.min(3,kv.length)))});
  (L.nc||[]).forEach(c=>{const rv=(L.rowV||V6).filter(v=>kv.includes(v));
    S.push(findC(c,pk(rv),kc,3));S.push(hearS(c,pk(rv),kc,rv,3));S.push(findC(c,pk(rv),kc,3))});
  (L.nj||[]).forEach(j=>{const ws=Object.keys(W).filter(w=>[...w].some(ch=>dc(ch)[2]===j));
    ws.slice(0,2).forEach(w=>{const s=[...w].find(ch=>dc(ch)[2]===j);S.push(hearF(s));S.push(finalSnd(s))})});
  if(L.spot)SPOT.forEach((p,i)=>{if(i<3)S.push(i%2?spot(p[0],p[1]):hearSpot(p[0],p[1]))});
  const nv=L.nv||[],nc=L.nc||[];
  const pairs=[];nv.forEach(v=>pairs.push([v,RV[v]]));nc.forEach(c=>pairs.push([c,sy(c,pk(kv.filter(v=>V6.includes(v))))]));
  (L.nj||[]).forEach(j=>{const w=Object.keys(W).find(w=>[...w].some(ch=>dc(ch)[2]===j));pairs.push(['_'+j,[...w].find(ch=>dc(ch)[2]===j)])});
  if(pairs.length>=2)S.push({t:'memory',prompt:'Find the matching pairs!',pairs:pairs.slice(0,6).map(p=>[p[0][0]==='_'?p[0].slice(1):p[0],p[1]]),targets:[]});
  for(let i=0;i<(L.builds||0);i++){
    const cs=nonO.length?nonO:kc,c=pk((L.nc&&L.nc.length?L.nc:cs)),v=pk(kv.filter(x=>V6.includes(x)));
    S.push(i%2?build(c,v,'','missC',{prompt:`Build ${sy(c,v)}.`,trayC:opts(c,kc,3)}):build(c,v,'','missV',{prompt:`Build ${sy(c,v)}.`,trayV:opts(v,kv.filter(x=>V6.includes(x)),3)}));
  }
  if(L.nv){L.nv.slice(0,2).forEach(v=>{const c=pk((L.exC||['ㅇ']));S.push(build(c,v,'','missV',{prompt:`Build ${sy(c,v)}.`,trayV:opts(v,kv,3)}))})}
  let ws=wordsFor(L,L.words);
  if(L.nj)ws=ws.filter(w=>letters(w).some(x=>x[0]==='_'&&L.nj.includes(x.slice(1))));
  if(L.words&&!L.nj&&!L.wordsOnly)ws=wordsFor(L,L.words);
  else if(!L.words){const newL=[...nc,...nv];ws=ws.filter(w=>letters(w).some(x=>newL.includes(x)))}
  ws=sh(ws);
  const nW=L.nw||(L.words?Math.min(4,ws.length):0);
  const pool=sylPool(kc,kv).map(p=>sy(p[0],p[1]));
  ws.slice(0,nW).forEach(w=>S.push(wordB(w,pool)));
  if(L.nj||L.read)ws.slice(0,3).forEach(w=>S.push(wordR(w)));
  return S;
}
function genChal(L,focus){
  focus=focus||[];const kc=L.kc||ALLC,kv=L.kv||ALLV,kj=L.kj||[];
  const S=[info({prompt:'Challenge time!',lines:['Roman letters are hidden. Use HINT if you need it.','No timer. No hearts. Take your time!'],big:'★',btn:'START'})];
  let cover=(L.cover||[...kc,...kv]).slice();
  const base=sylPool(kc,kv.filter(v=>V10.includes(v)||true));
  const qOf=ch=>{
    if(ch[0]==='_'){const j=ch.slice(1);const ws=Object.keys(W).filter(w=>[...w].some(x=>dc(x)[2]===j));const s=[...pk(ws)].find(x=>dc(x)[2]===j);return Math.random()<.5?finalSnd(s):hearF(s)}
    if(typ(ch)==='v'){const r=Math.random();const kvv=kv.length>4?kv:V6;
      if(r<.4)return hearV(ch,kvv,4);
      if(r<.7){const c=pk(kc.filter(x=>x!=='ㅇ').concat('ㅇ'));return findV(c,ch,kvv,4)}
      const pr=SPOT.find(p=>p.includes(ch));return pr?hearSpot(ch,pr[0]===ch?pr[1]:pr[0]):hearV(ch,kvv,4)}
    const vv=(kv.filter(v=>V6.includes(v)).length?kv.filter(v=>V6.includes(v)):V6);const v=pk(vv);
    return Math.random()<.5?findC(ch,v,kc,4):hearS(ch,v,kc,vv,4);};
  const n=Math.max(L.chal||12,Math.min(cover.length,L.chal||12));
  const picks=[];cover.forEach(ch=>picks.push(ch));
  while(picks.length<n){const f=sh([...focus,...cover,...focus]);picks.push(f[0]||pk(cover))}
  sh(picks).slice(0,Math.max(n,cover.length)).forEach(ch=>S.push(qOf(ch)));
  if(L.words||L.wordsOnly){const ws=sh(wordsFor(L,L.words));const nn=L.wordsOnly?L.chal:Math.min(4,ws.length);
    if(L.wordsOnly){S.length=1;ws.slice(0,nn).forEach((w,i)=>S.push(i%3===2?wordB(w,base.map(p=>sy(p[0],p[1]))):wordR(w)));
      while(S.length<nn+1&&ws.length)S.push(wordR(pk(ws)))}
    else ws.slice(0,4).forEach(w=>S.push(wordR(w)))}
  return S;
}
function genCustom(L,focus){
  const kc=CB,kv=V6,S=[],pool=sylPool(kc,kv).map(p=>sy(p[0],p[1]));
  const C=['ㅇ','ㄱ','ㄴ','ㄷ','ㅁ'],VV=['ㅏ','ㅓ','ㅣ'],VH=['ㅗ','ㅜ','ㅡ'];
  switch(L.custom){
  case 'free':
    return [info({prompt:'LETTER FACTORY',lines:['Make your own Korean syllable!','Pick a consonant and a vowel.','Not every block is a real word - just explore!'],big:'ㄱ+ㅏ',btn:'ENTER FACTORY'}),
      {t:'free',prompt:'Make your own Korean syllable!',trayC:C,trayV:V6,need:5,targets:[]}];
  case 'side':
    VV.forEach(v=>{const c=pk(C);S.push(info({prompt:'Side-by-Side Blocks',lines:['Vertical vowels go on the RIGHT.','The consonant goes on the LEFT.'],eq:[c,v,sy(c,v)]}))});
    S.length=1;
    for(let i=0;i<6;i++){const c=C[i%5],v=VV[i%3];S.push(build(c,v,'',i<2?'auto2':'full',{prompt:`Build ${sy(c,v)}.`,trayC:C,trayV:VV}))}
    return S;
  case 'top':
    S.push(info({prompt:'Top-and-Bottom Blocks',lines:['Horizontal vowels go at the BOTTOM.','The consonant goes on TOP.'],eq:['ㄱ','ㅗ','고']}));
    for(let i=0;i<6;i++){const c=C[(i+1)%5],v=VH[i%3];S.push(build(c,v,'','full',{prompt:`Build ${sy(c,v)}.`,trayC:C,trayV:VH}))}
    return S;
  case 'miss':
    for(let i=0;i<4;i++){const c=pk(C),v=pk(V6);S.push(build(c,v,'','missV',{prompt:`Build ${sy(c,v)}.`,trayV:opts(v,V6,3)}))}
    for(let i=0;i<4;i++){const c=pk(C),v=pk(V6);S.push(build(c,v,'','missC',{prompt:`Build ${sy(c,v)}.`,trayC:opts(c,C,3)}))}
    for(let i=0;i<2;i++){const c=pk(C),v=pk(V6);S.push(build(c,v,'','full',{prompt:`Build ${sy(c,v)} from scratch.`,trayC:C,trayV:V6}))}
    return S;
  case 'words':
    return sh(wordsFor({kc,kv},null)).slice(0,5).map(w=>wordB(w,pool));
  case 'final':{
    const FS=[],used=new Set();
    for(let i=0;i<4;i++){const c=pk(C),v=pk(V6);FS.push(build(c,v,'','missV',{prompt:`Build ${sy(c,v)}.`,trayV:opts(v,V6,3)}))}
    for(let i=0;i<4;i++){const c=pk(C),v=pk(V6);FS.push(build(c,v,'','missC',{prompt:`Build ${sy(c,v)}.`,trayC:opts(c,C,3)}))}
    for(let i=0;i<4;i++){const c=pk(C),v=pk(V6);FS.push(build(c,v,'','full',{prompt:`Build ${sy(c,v)}.`,trayC:C,trayV:V6}))}
    for(let i=0;i<3;i++){const c=pk(C),v=pk(V6);FS.push(build(c,v,'','listen',{prompt:'Listen and build the syllable.',trayC:C,trayV:V6,audio:sy(c,v)}))}
    return [info({prompt:'Factory Challenge',lines:['15 questions. 12 correct on the first try to pass.','No timer. No hearts!'],big:'★',btn:'START'}),...sh(FS).slice(0,15)];}
  case 'link':
    return [info({prompt:'Sounds That Link',lines:['When a word ends with a bottom block and the next syllable starts with ㅇ, the bottom sound moves over.'],big:'밥이',eq:['밥','이','바비']}),
      {t:'pick',prompt:'How do you read 밥이?',big:'밥이',bigCls:'s',answer:'ba-bi',options:sh(['bab-i','ba-bi']),optCls:'txt',targets:[],hint:'The ㅂ moves to the empty ㅇ.',expl:'밥이 is read "ba-bi".',say:'밥이',audio:'밥이'},
      {t:'pick',prompt:'How do you read 집에?',big:'집에',bigCls:'s',answer:'ji-be',options:sh(['jib-e','ji-be']),optCls:'txt',targets:[],hint:'The ㅂ moves to the empty ㅇ.',expl:'집에 is read "ji-be".',say:'집에',audio:'집에'},
      {t:'pick',prompt:'How do you read 물을?',big:'물을',bigCls:'s',answer:'mu-reul',options:sh(['mul-eul','mu-reul']),optCls:'txt',targets:[],hint:'The ㄹ moves to the empty ㅇ.',expl:'물을 is read "mu-reul".',say:'물을',audio:'물을'},
      info({prompt:'One more rule',lines:['ㅅ ㅈ ㅊ ㅌ at the bottom all sound like "t" when they end a word: 옷, 낮, 꽃, 밭.'],big:'옷',audio:'옷'}),
      finalSnd('옷'),finalSnd('꽃'),finalSnd('낮')];
  }
  return S;
}
function genLesson(L,focus){
  if(L.tut)return genTutorial();
  if(L.custom)return genCustom(L,focus);
  if(L.chal)return genChal(L,focus);
  return genStd(L,focus);
}

/* ---------- lesson player ---------- */
let LP=null;
const body=()=>$('#hqbody');
function msg(t){$('#hqbub').textContent=t}
function lavSet(e,auto){
  const g=HK(),M=MATE[g],u=n=>`assets/${n}.png?v=1`;clearTimeout(lavSet.t);
  const el=$('#lmate');el.className=g+' '+e;void el.offsetWidth;
  el.style.setProperty('--lx',M.o[0].split(' ')[0]);el.style.setProperty('--ly',M.o[0].split(' ')[1]);el.style.setProperty('--rx',M.o[1].split(' ')[0]);el.style.setProperty('--ry',M.o[1].split(' ')[1]);
  $('#lmimg').src=u(M.img[e]);$('#lmtw').src=u(M.tw);$('#lmsl').src=u(M.sl);$('#lmsr').src=u(M.sr);
  if(e&&auto!==false)lavSet.t=setTimeout(()=>lavSet(''),e==='shine'?2800:1800);
}
const showNext=(label)=>{const b=$('#hqnext');b.style.display='';b.textContent=label||'CONTINUE ▶'};
const hideNext=()=>{$('#hqnext').style.display='none'};
function startLesson(si,li,focus,review){
  const L=review||STG[si].L[li];
  loadVoices().then(ok=>{HQ.ko=ok;
    LP={L,si,li,steps:genLesson(L,focus),i:0,scored:0,right:0,streak:0,wrongT:new Set(),heard:false,focus,review:!!review,free:0};
    go('hql',()=>{$('#hqtag').textContent=L.id;$('#hqnote').style.display=ok?'none':'';
      $('#hqsnd').textContent=DB.mute?'SOUND OFF':'SOUND ON';lavSet('',false);renderStep()})});
}
function renderStep(){
  const s=LP.steps[LP.i];if(!s){finishLesson();return}
  const total=LP.steps.length;$('#hqnum').textContent=`${Math.min(LP.i+1,total)}/${total}`;$('#hqfill').style.width=(LP.i/total*100)+'%';
  hideNext();LP.heard=false;LP.cur=s;msg(s.t==='info'?'':(LP.review?'Quick review!':'Take your time!'));
  $('#hqmsg').textContent=s.prompt||'';
  ({info:rInfo,disc:rDisc,pick:rPick,memory:rMemory,build:rBuild,free:rBuild,word:rWord})[s.t](s);
}
function next(){LP.i++;renderStep()}
function scoreStep(first,targets,tut){
  if(!LP.cur.retry&&!tut){LP.scored++;if(first)LP.right++}
  if(targets.length)rec(targets,first);
  if(first){LP.streak++}else{LP.streak=0;targets.forEach(t=>LP.wrongT.add(t))}
  if(first){if(LP.streak>=5)lavSet('shine');else lavSet('ok')}
  else lavSet('');
}
function requeue(s){LP.steps.splice(Math.min(LP.i+4,LP.steps.length),0,{...s,retry:true,options:s.options?sh(s.options):s.options,chips:s.chips?sh(s.chips):s.chips})}

function eqHTML(e){return `<div class="hqeq"><span class="t-c">${e[0]}</span><b>+</b><span class="t-v">${e[1]}</span><b>=</b><span class="t-s">${e[2]}</span></div>`}
function listenRow(text){return `<div class="hqrow"><button class="btn small navy" id="b-l">♪ LISTEN</button><button class="btn small navy" id="b-s">SLOW</button></div>`}
function wireListen(text,s){const l=$('#b-l'),sl=$('#b-s');if(!l)return;
  if(!canHear()){l.disabled=sl.disabled=true;l.textContent='NO KOREAN VOICE';sl.style.display='none';return}
  l.onclick=()=>{say(text,false);if(s&&s.needListen)showNext()};sl.onclick=()=>{say(text,true);if(s&&s.needListen)showNext()}}
function noteNoVoice(){if(!canHear())msg('Korean voice is not available on this device. Sound is not counted.')}

function rInfo(s){
  body().innerHTML=`${s.big?`<div class="hqbig ${s.bigCls||''}">${s.big}</div>`:''}${s.eq?eqHTML(s.eq):''}<div class="hqlines">${(s.lines||[]).map(l=>`<p>${l}</p>`).join('')}</div>${s.audio?listenRow():''}`;
  if(s.audio){wireListen(s.audio,s);if(s.disc)seen(s.disc)}
  if(s.audio&&s.needListen&&canHear()){hideNext()}else showNext(s.btn?s.btn+' ▶':null);
  if(s.audio&&s.needListen&&canHear())say(s.audio);
  if(s.audio&&s.needListen&&canHear())showNextAfterHear(s);
  $('#hqnext').onclick=next;
  if(s.audio&&!canHear()){noteNoVoice()}
}
function showNextAfterHear(s){/* continue becomes available after the first listen */const t=setInterval(()=>{if(LP.heard||LP.cur!==s){clearInterval(t);if(LP.cur===s)showNext()}},200)}

function basicCount(){const all=[...C14,...BOOKV];return all.filter(x=>DB.l[x]&&DB.l[x].seen).length}
function rDisc(s){
  const ch=s.ch[0]==='_'?s.ch.slice(1):s.ch,t=s.cls||typ(ch),isF=s.ch[0]==='_';
  const rom=isF?`"${RJ[ch]}" sound at the bottom`:(t==='c'?(RCD[ch]||RC[ch]):RV[ch]);
  body().innerHTML=`<div class="hqcard t-${t}"><div class="hqbig ${t}">${ch}</div><div class="hqrom">${rom}</div>${t==='c'&&CNAME[ch]?`<div class="hqname">name: ${CNAME[ch]}</div>`:''}</div>
    <div class="hqex">${s.ex.map(x=>`<button class="exb" data-t="${x}"><span>${x}</span><small>${romS(x)}</small></button>`).join('')}</div>${listenRow()}`;
  const first=s.ex[0]||sy('ㅇ','ㅏ');wireListen(first,s);
  $$('.exb').forEach(b=>b.onclick=()=>{say(b.dataset.t);LP.heard=true});
  const done=()=>{seen(s.ch);const n=basicCount();msg(n>=24?'ALL 24 BASIC LETTERS COLLECTED!':`NEW LETTER UNLOCKED! You collected ${n} / 24 basic letters!`);lavSet('ok')};
  if(canHear()){say(first);hideNext();const t=setInterval(()=>{if(LP.cur!==s){clearInterval(t);return}if(LP.heard){clearInterval(t);showNext();done()}},150)}
  else{showNext();done();noteNoVoice()}
  $('#hqnext').onclick=next;
}

function rPick(s){
  let at=0,done=false;const hasAud=!!s.audio&&canHear();
  const big=s.big!=null?s.big:(s.audio&&!hasAud?romOf(s.audio):null);
  const bt=s.bigCls||(big!=null&&typ(String(big))!=='s'&&String(big).length===1?typ(String(big)):'s');
  body().innerHTML=`${big!=null?`<div class="hqbig ${bt}">${big}</div>`:''}${hasAud?listenRow():''}<div class="hqopts n${s.options.length}" id="opts"></div><div class="hqrow"><button class="btn small navy" id="b-h">HINT</button></div><div class="hqhint" id="hint"></div>`;
  if(hasAud){wireListen(s.audio||s.say,s);say(s.audio)}
  else if(s.audio){msg('Korean voice is not available, so this is reading practice.')}
  const O=$('#opts');
  s.options.forEach(o=>{const b=document.createElement('button');const ty=s.optCls||typ(String(o));b.className='hqo t-'+ty+(String(o).length>3?' sm':'');b.textContent=o;b.dataset.v=o;b.onclick=()=>click(b,o);O.appendChild(b)});
  $('#b-h').onclick=()=>{$('#hint').textContent=s.hint||'';if(s.audio||s.say)say(s.audio||s.say)};
  function finish(first){done=true;scoreStep(first,s.targets||[],s.tut);$$('.hqo').forEach(b=>{b.disabled=true;if(b.dataset.v===String(s.answer))b.classList.add('ok')});showNext();$('#hqnext').onclick=next}
  function click(b,o){
    if(done||b.disabled)return;
    if(o===s.answer){b.classList.add('ok');msg(pk(GOOD)+(s.expl?' '+s.expl:''));if(s.say||s.audio)say(s.say||s.audio);finish(at===0)}
    else{at++;b.disabled=true;b.classList.add('no');
      if(at===1)msg(pk(ENC));
      else if(at===2){msg('Here is a hint: '+(s.hint||'Listen once more.'));$('#hint').textContent=s.hint||'';if(s.audio||s.say)say(s.audio||s.say)}
      else{msg(s.expl||'This one is '+s.answer);requeue(s);finish(false)}}
  }
}

function rMemory(s){
  const cards=sh(s.pairs.flatMap((p,i)=>[{k:p[0],i},{k:p[1],i}]));let open=[],got=0,lock=false;
  body().innerHTML=`<div class="hqmem n${cards.length}" id="mem"></div>`;
  cards.forEach(c=>{const b=document.createElement('button');b.className='mc';b.innerHTML=`<span class="mf">?</span><span class="mb t-${typ(String(c.k))}${String(c.k).length>3?' sm':''}">${c.k}</span>`;b.onclick=()=>flip(b,c);$('#mem').appendChild(b)});
  function flip(b,c){if(lock||b.classList.contains('up')||b.classList.contains('hit'))return;b.classList.add('up');open.push([b,c]);
    if(!/[a-z]/.test(String(c.k))&&typ(String(c.k))!=='s')say(sy('ㅇ',typ(String(c.k))==='v'?c.k:'ㅏ'));
    if(open.length<2)return;lock=true;const [a,d]=open;open=[];
    if(a[1].i===d[1].i){setTimeout(()=>{a[0].classList.add('hit');d[0].classList.add('hit');lock=false;got++;msg(pk(GOOD));lavSet('ok');if(got===s.pairs.length){showNext();$('#hqnext').onclick=next}},350)}
    else setTimeout(()=>{a[0].classList.remove('up');d[0].classList.remove('up');lock=false;msg(pk(ENC))},800)}
}

const TBSET=new Set('ㅗㅛㅜㅠㅡㅘㅙㅚㅝㅞㅟㅢ'.split(''));
function rBuild(s){
  const free=s.t==='free',T=s.target||[],mode=s.mode||'full';
  const useJ=!!(T[2])||(s.trayJ&&s.trayJ.length);
  const Sel={c:null,v:null,j:null},lock={};
  if(mode==='missV'){Sel.c=T[0];lock.c=1}
  if(mode==='missC'){Sel.v=T[1];lock.v=1}
  if(mode==='auto'){Sel.c='ㅇ';lock.c=1}
  if(mode==='auto2'){}
  let at=0,done=false,busy=false,discovered=0;
  const trC=s.trayC||(mode==='missV'||mode==='auto'?null:[]),trV=s.trayV||[];
  body().innerHTML=`${s.audio?listenRow():''}${s.target&&mode!=='listen'&&!/auto|full|miss/.test(mode)?'':''}
   <div class="blk lr" id="blk"><div class="bs bsc" data-s="c"></div><div class="bs bsv" data-s="v"></div><div class="bs bsj" data-s="j"></div><div class="bg"></div></div>
   <div class="hqnew" id="newtag"></div>
   <div class="tray" id="trc"></div><div class="tray" id="trv"></div><div class="tray" id="trj"></div>`;
  if(s.audio){wireListen(s.audio,s);say(s.audio)}
  const blk=$('#blk');
  function tray(id,list,ty){const el=$(id);el.innerHTML='';if(!list||!list.length){el.style.display='none';return}list.forEach(ch=>{const b=document.createElement('button');b.className='tc t-'+(ty==='j'?'f':typ(ch));b.textContent=ch;b.onclick=()=>place(ty,ch);el.appendChild(b)})}
  tray('#trc',free?s.trayC:(mode==='missV'||mode==='auto'?null:s.trayC),'c');tray('#trv',free?s.trayV:(mode==='missC'?null:s.trayV),'v');tray('#trj',s.trayJ,'j');
  function layout(){const v=Sel.v||(mode!=='listen'&&!free&&T[1]);const tb=v&&TBSET.has(v);blk.className='blk '+(tb?'tb':'lr')+(useJ?'j':'')+(done?' done':'')}
  function fill(){['c','v','j'].forEach(k=>{const el=blk.querySelector('.bs'+k);el.textContent=Sel[k]||'';el.classList.toggle('on',!!Sel[k]);el.classList.toggle('lk',!!lock[k]);el.className=el.className.replace(/\bt-\w\b/g,'').trim()+(Sel[k]?' t-'+(k==='j'?'f':typ(Sel[k])):'')});layout()}
  function place(k,ch){if(done||busy||lock[k])return;Sel[k]=ch;fill();ready()}
  blk.querySelectorAll('.bs').forEach(el=>el.onclick=()=>{const k=el.dataset.s;if(done||busy||lock[k]||!Sel[k])return;Sel[k]=null;el.classList.remove('bad');fill()});
  function ready(){if(!(Sel.c&&Sel.v&&(!useJ||Sel.j)))return;const ch=sy(Sel.c,Sel.v,Sel.j||'');
    if(free){merge(ch);return}
    const ok=Sel.c===T[0]&&Sel.v===T[1]&&(Sel.j||'')===(T[2]||'');
    if(ok){done=true;merge(ch,true);scoreStep(at===0,s.targets,s.tut);msg(pk(GOOD)+` ${Sel.c} + ${Sel.v}${Sel.j?' + '+Sel.j:''} = ${ch}`);say(ch);showNext();$('#hqnext').onclick=next;return}
    at++;blk.classList.remove('shake');void blk.offsetWidth;blk.classList.add('shake');
    if(at===1)msg(pk(ENC)+' You can change just one card.');
    else if(at===2){msg('Hint: tap the red block to change it.');['c','v','j'].forEach(k=>{if(Sel[k]&&Sel[k]!==(k==='c'?T[0]:k==='v'?T[1]:T[2]))blk.querySelector('.bs'+k).classList.add('bad')})}
    else{Sel.c=T[0];Sel.v=T[1];Sel.j=T[2]||null;fill();done=true;merge(ch,true);msg(`${T[0]} + ${T[1]}${T[2]?' + '+T[2]:''} = ${ch}`);requeue(s);scoreStep(false,s.targets,s.tut);showNext();$('#hqnext').onclick=next}
  }
  function merge(ch,keep){blk.classList.add('done');blk.querySelector('.bg').textContent=ch;blk.querySelector('.bg').className='bg pop '+(Sel.j?'':'');say(ch);if(!keep)lavSet('ok');
    if(free){busy=true;const isNew=!DB.f[ch];if(isNew){DB.f[ch]=1;save();discovered++;$('#newtag').textContent='NEW SYLLABLE DISCOVERED!'}else $('#newtag').textContent='';
      LP.free++;msg(`${Sel.c} + ${Sel.v} = ${ch}  ·  ${romS(ch)}`);seen(Sel.c);seen(Sel.v);
      if(LP.free>=s.need){showNext();$('#hqnext').onclick=next}else msg(`${msg_t(ch)}  (${LP.free}/${s.need})`);
      setTimeout(()=>{if(LP.cur!==s)return;Sel.c=Sel.v=Sel.j=null;blk.classList.remove('done');blk.querySelector('.bg').textContent='';$('#newtag').textContent='';busy=false;fill()},1500)}}
  function msg_t(ch){return `${ch} = "${romS(ch)}"`}
  if(s.prompt&&false)msg(s.prompt);
  fill();
  if(mode==='auto'&&!s.trayV)tray('#trv',V6,'v');
}

function rWord(s){
  const n=s.parts.length;let at=0,done=false;const fillv=new Array(n).fill(null);
  body().innerHTML=`<div class="hqwm">${s.icon?`<span id="wi" class="wi off">?</span>`:''}<b>${s.meaning}</b></div><div class="wslots n${n}" id="ws"></div><div class="tray" id="wc"></div><div class="hqrow"><button class="btn small navy" id="b-h">HINT</button></div><div class="hqhint" id="hint"></div>`;
  msg('Build the word: tap the syllables in order.');$('#hqmsg').textContent='Word Factory';
  const WS=$('#ws');for(let i=0;i<n;i++){const d=document.createElement('button');d.className='wsl';d.onclick=()=>{if(done||!fillv[i])return;fillv[i].btn.disabled=false;fillv[i].btn.classList.remove('used');fillv[i]=null;draw()};WS.appendChild(d)}
  s.chips.forEach(ch=>{const b=document.createElement('button');b.className='tc t-s';b.textContent=ch;b.onclick=()=>{if(done||b.disabled)return;const i=[...Array(n).keys()].find(k=>!fillv[k]);if(i===undefined)return;fillv[i]={ch,btn:b};b.disabled=true;b.classList.add('used');draw();check()};$('#wc').appendChild(b)});
  $('#b-h').onclick=()=>{$('#hint').textContent=`${s.word} = "${s.hint}"`;say(s.word)};
  function draw(){[...WS.children].forEach((d,i)=>{d.textContent=fillv[i]?fillv[i].ch:'';d.classList.toggle('on',!!fillv[i])})}
  function check(){if(fillv.some(x=>!x))return;const w=fillv.map(x=>x.ch).join('');
    if(w===s.word){done=true;$('#wi')&&($('#wi').textContent=s.icon,$('#wi').classList.remove('off'));$$('.wsl').forEach(d=>d.classList.add('ok'));msg(`${pk(GOOD)} ${s.word} = "${s.hint}" - ${s.meaning}`);say(s.word);scoreStep(at===0,s.targets,false);showNext();$('#hqnext').onclick=next}
    else{at++;WS.classList.remove('shake');void WS.offsetWidth;WS.classList.add('shake');
      if(at===1)msg(pk(ENC)+' Tap a syllable to take it out.');
      else if(at===2){msg('Here is a hint: '+s.hint);$('#hint').textContent=`${s.word} = "${s.hint}"`;say(s.word)}
      else{s.parts.forEach((p,i)=>{if(fillv[i])fillv[i].btn.classList.remove('used');fillv[i]=null});
        [...$$('#wc .tc')].forEach(b=>{b.disabled=false;b.classList.remove('used')});
        s.parts.forEach((p,i)=>{const b=[...$$('#wc .tc')].find(x=>x.textContent===p&&!x.disabled);fillv[i]={ch:p,btn:b};b.disabled=true;b.classList.add('used')});draw();
        done=true;$('#wi')&&($('#wi').textContent=s.icon,$('#wi').classList.remove('off'));msg(`${s.word} = "${s.hint}" - ${s.meaning}`);requeue(s);scoreStep(false,s.targets,false);showNext();$('#hqnext').onclick=next}}}
}

/* ---------- lesson end ---------- */
function stars(acc){return acc>=.95?3:acc>=.8?2:1}
function finishLesson(){
  hideNext();$('#hqmsg').textContent='';
  const L=LP.L,sc=LP.scored,acc=sc?LP.right/sc:1;
  const st=LP.si!=null&&!LP.review?STG[LP.si]:null;
  if(L.min&&acc<L.min&&!LP.review){
    body().innerHTML=`<div class="hqres"><b>ALMOST THERE!</b><div class="hqbig s">${LP.right}/${sc}</div><p>You need ${Math.round(L.min*100)}% on the first try.<br>Let's practice the tricky ones.</p><div class="rbs"></div></div>`;
    const fo=[...LP.wrongT].map(x=>x);
    addBtn('PRACTICE AGAIN ▶',()=>startLesson(LP.si,LP.li,fo));addBtn('ROADMAP',()=>go('hq',buildHQ),'navy');lavSet('',false);msg("You've got this! 괜찮아요!");return}
  if(LP.review){
    body().innerHTML=`<div class="hqres"><b>REVIEW DONE!</b><div class="hqbig s">${LP.right}/${sc}</div><div class="rbs"></div></div>`;
    addBtn('MY HANGUL BOOK',()=>go('hqbook',buildBook));addBtn('ROADMAP',()=>go('hq',buildHQ),'navy');lavSet('shine');return}
  const s=L.tut?1:stars(acc),prev=DB.s[L.id]&&DB.s[L.id].stars||0;
  DB.s[L.id]={done:1,stars:Math.max(prev,s)};save();
  const cleared=stageDone(st),last=STG.indexOf(st)===STG.length-1,nextL=st.L[LP.li+1],nextS=STG[STG.indexOf(st)+1];
  const title=L.tut?'YOUR FIRST KOREAN SYLLABLE!':(cleared?`STAGE ${st.id} CLEAR!`:'LESSON CLEAR!');
  const txt=L.tut?'You just made 아!<br>Get ready to learn more Hangul.':`${L.title}<br>${'★'.repeat(s)}${'☆'.repeat(3-s)}${sc?` · ${LP.right}/${sc} on the first try`:''}<br>${basicCount()} / 24 basic letters collected`;
  body().innerHTML=`<div class="hqres"><b>${title}</b><div class="hqbig s">${L.tut?'아':'★'}</div><p>${txt}</p>${cleared&&nextS?`<p class="un">STAGE ${nextS.id} UNLOCKED!</p>`:''}<div class="rbs"></div></div>`;
  if(nextL)addBtn('NEXT LESSON ▶',()=>startLesson(LP.si,LP.li+1));
  else if(nextS)addBtn(`STAGE ${nextS.id} ▶`,()=>startLesson(LP.si+1,0));
  else if(last)addBtn('TRY KOREAN QUEST ▶',()=>startPath('beginner'));
  if(L.id==='0-7F'||(last&&cleared))msg('You can read Hangul now! 정말 잘했어요!');
  addBtn('ROADMAP',()=>go('hq',buildHQ),'navy');lavSet('shine');
}
function addBtn(t,fn,cls){const b=document.createElement('button');b.className='btn'+(cls?' '+cls:'');b.textContent=t;b.onclick=fn;$('.rbs').appendChild(b)}

/* ---------- roadmap / book ---------- */
function statusOf(i){const s=STG[i];if(!stageOpen(i))return 'LOCKED';if(stageDone(s))return 'CLEARED';return s.L.some(l=>lessonDone(l.id))?'IN PROGRESS':'AVAILABLE'}
function buildHQ(){
  const M=$('#hqmap');M.innerHTML='';
  STG.forEach((s,i)=>{const st=statusOf(i),d=s.L.filter(l=>lessonDone(l.id)).length,star=s.L.reduce((a,l)=>a+(DB.s[l.id]?DB.s[l.id].stars:0),0);
    const b=document.createElement('button');b.className='hqst '+st.replace(' ','').toLowerCase();b.style.animationDelay=i*70+'ms';
    b.innerHTML=`<div class="si">${s.ic}</div><div class="sx"><b>${s.id} ${s.name.toUpperCase()}</b><em>${st}</em><div class="pg"><i style="width:${d/s.L.length*100}%"></i></div><small>${d}/${s.L.length} lessons · ★ ${star}/${s.L.length*3}</small></div>${st==='LOCKED'?'<div class="lk">LOCK</div>':st==='CLEARED'?'<div class="ck">✔</div>':'<div class="ar">▶</div>'}`;
    b.onclick=()=>{if(st==='LOCKED'){lavMsg(`Clear stage ${STG[i-1].id} first!`);b.classList.remove('shk');void b.offsetWidth;b.classList.add('shk');return}openStage(i)};
    M.appendChild(b)});
  $('#hqsum').textContent=`${basicCount()} / 24 basic letters`;
}
const lavMsg=t=>{const e=$('#hqtoast');e.textContent=t;e.classList.add('on');clearTimeout(lavMsg.t);lavMsg.t=setTimeout(()=>e.classList.remove('on'),1800)};
function openStage(i){
  const s=STG[i],m=$('#hqmodal');
  m.innerHTML=`<div class="mbox"><b>${s.id} ${s.name.toUpperCase()}</b><div class="ml"></div><button class="btn small navy" id="mclose">CLOSE</button></div>`;
  s.L.forEach((l,k)=>{const open=lessonOpen(s,k),d=DB.s[l.id];const b=document.createElement('button');b.className='ml1'+(open?'':' lock');
    b.innerHTML=`<span>${l.id}</span><em>${l.title}</em><i>${d?'★'.repeat(d.stars)+'☆'.repeat(3-d.stars):(open?'▶':'LOCK')}</i>`;
    b.onclick=()=>{if(open){m.classList.remove('on');startLesson(i,k)}};m.querySelector('.ml').appendChild(b)});
  $('#mclose').onclick=()=>m.classList.remove('on');m.classList.add('on');
}
function buildBook(){
  const mk=(list,el)=>{el.innerHTML='';list.forEach(ch=>{const st=lstate(ch),b=document.createElement('button');b.className='bk t-'+typ(ch)+' '+st.replace(' ','').toLowerCase();b.innerHTML=`<span>${st==='LOCKED'?'?':ch}</span><small>${st==='LOCKED'?'':st.split(' ')[0].slice(0,4)}</small>`;b.onclick=()=>detail(ch);el.appendChild(b)})};
  mk(C14,$('#bkc'));mk(BOOKV,$('#bkv'));mk(BONUS,$('#bkx'));$('#bkdet').classList.remove('on');
  $('#bksum').textContent=`${basicCount()} / 24`;
}
function detail(ch){
  const st=lstate(ch),o=DB.l[ch]||{right:0,wrong:0},n=o.right+o.wrong,d=$('#bkdet');
  if(st==='LOCKED'){d.innerHTML=`<b>LOCKED</b><p>Learn this letter in HANGUL QUEST to unlock it.</p>`;d.classList.add('on');return}
  const ex=typ(ch)==='c'?sy(ch,'ㅏ'):sy('ㅇ',ch);
  d.innerHTML=`<div class="dg t-${typ(ch)}">${ch}</div><div class="dx"><b>${CNAME[ch]||ch}</b><span>${typ(ch)==='c'?(RCD[ch]||RC[ch]):RV[ch]} · ${ex}</span><span>${st} · ${n?Math.round(o.right/n*100)+'% correct':'no quiz yet'}</span><div class="rbs2"><button class="btn small navy" id="bkl">♪ LISTEN</button><button class="btn small" id="bkr">REVIEW</button></div></div>`;
  d.classList.add('on');$('#bkl').onclick=()=>{if(!canHear()){lavMsg('Korean voice not available.');return}say(ex)};
  $('#bkr').onclick=()=>{const kc=ALLC.filter(c=>DB.l[c]&&DB.l[c].seen),kv=ALLV.filter(v=>DB.l[v]&&DB.l[v].seen);
    startLesson(null,null,[ch],{id:'REVIEW',title:'Review '+ch,chal:8,cover:[ch],kc:kc.length>1?kc:CB,kv:kv.length>2?kv:V6})}
}

/* ---------- wiring ---------- */
function init(){
  const on=(id,fn)=>{const e=$(id);e&&e.addEventListener('click',fn)};
  on('#hqback',()=>go('skill',buildSkill));on('#hqbookbtn',()=>go('hqbook',buildBook));on('#bkback',()=>go('hq',buildHQ));
  on('#hqlback',()=>{speechSynthesis&&speechSynthesis.cancel&&speechSynthesis.cancel();go('hq',buildHQ)});
  on('#hqsnd',()=>{DB.mute=DB.mute?0:1;save();$('#hqsnd').textContent=DB.mute?'SOUND OFF':'SOUND ON'});
}
window.buildHQ=buildHQ;window.buildBook=buildBook;window.__hq={STG,get LP(){return LP},DB:()=>DB,genLesson,startLesson,sy,dc,letters,W,rec,lstate};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
