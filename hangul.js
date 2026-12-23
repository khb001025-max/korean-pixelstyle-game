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
const RJ={ㄱ:'k',ㄴ:'n',ㄷ:'t',ㄹ:'l',ㅁ:'m',ㅂ:'p',ㅇ:'ng',ㅅ:'t',ㅈ:'t',ㅊ:'t',ㅌ:'t',ㅋ:'k',ㅍ:'p',ㄲ:'k',ㅆ:'t',ㅎ:'t',ㄳ:'k',ㄵ:'n',ㄶ:'n',ㄺ:'k',ㄻ:'m',ㄼ:'l',ㄽ:'l',ㄾ:'l',ㄿ:'p',ㅀ:'l',ㅄ:'p'};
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

/* extra words for the final-consonant stage (meanings checked against the basic Korean dictionary) */
Object.assign(W,{'밤':['Night / chestnut','🌙'],'방':['Room','🛏️'],'눈':['Eye / snow','👁️'],'공':['Ball','⚽'],'국':['Soup','🍲'],'달':['Moon','🌕'],'밖':['Outside','🚪'],'빛':['Light','💡'],'앞':['Front','⬆️'],'부엌':['Kitchen','🍳'],'닭':['Chicken','🐔']});

/* ---------- lessons ---------- */
const CB=['ㅇ','ㄴ','ㅁ','ㄱ','ㄷ'],CB2=[...CB,'ㄹ','ㅂ','ㅅ','ㅈ','ㅎ'],CB3=[...CB2,'ㅋ','ㅌ','ㅍ','ㅊ'];
const CD=['ㄲ','ㄸ','ㅃ','ㅆ','ㅉ'];
const VX=['ㅐ','ㅔ','ㅒ','ㅖ','ㅘ','ㅙ','ㅚ','ㅝ','ㅞ','ㅟ','ㅢ'];
let CS=null;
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
 {id:'0-L',name:'Sound Lab',ic:'👂',L:[
  {id:'0-LA',title:'Vowel Mouth Shapes',lab:'vowels'},
  {id:'0-LB',title:'ㄱ ㅋ ㄲ: Soft, Breath, Tight',lab:'kk'},
  {id:'0-LC',title:'ㄷ ㅌ ㄸ: Soft, Breath, Tight',lab:'tt'},
  {id:'0-LD',title:'ㅂ ㅍ ㅃ: Soft, Breath, Tight',lab:'pp'},
  {id:'0-LE',title:'ㅈ ㅊ ㅉ and ㅅ ㅆ',lab:'jj'},
  {id:'0-LF',title:'Sound Lab Challenge',lab:'chal',min:.8}]},
 {id:'0-7',name:'Secret Bottom Block',ic:'안',L:[
  {id:'0-7A',title:'Meet the Bottom Block',nj:['ㄴ','ㅁ','ㅇ'],kj:['ㄴ','ㅁ','ㅇ'],words:['안녕','산','문','강','공','밤','방','눈','공원','감자']},
  {id:'0-7B',title:'More Bottom Sounds',nj:['ㄱ','ㅂ','ㄹ'],kj:['ㄴ','ㅁ','ㅇ','ㄱ','ㅂ','ㄹ'],words:['한국','책','밥','집','김밥','국','물','달','서울']},
  {id:'0-7C',title:'The Seven Final Sounds',custom2:'seven'},
  {id:'0-7D',title:'Same Sound, Different Letters',custom2:'same'},
  {id:'0-7E',title:'Double Bottom Blocks 1',custom2:'dbl1'},
  {id:'0-7F',title:'Double Bottom Blocks 2',custom2:'dbl2'},
  {id:'0-7G',title:'Sounds That Link',custom2:'link'},
  {id:'0-7H',title:'Sounds That Change Together',custom2:'nasal'},
  {id:'0-7I',title:'Air and Sound Changes',custom2:'asp'},
  {id:'0-7J',title:'Stronger Connected Sounds',custom2:'tense'},
  {id:'0-7K',title:'Read Korea',custom2:'read'},
  {id:'0-7L',title:'The Hangul Master Challenge',custom2:'master',master:1}]},
 {id:'0-R',name:'Street Reader',ic:'🪧',L:[
  {id:'0-RA',title:'Signs You Need',sign:'dir'},
  {id:'0-RB',title:'Shop Signs',sign:'shop'},
  {id:'0-RC',title:'Subway Stations',sign:'sub'},
  {id:'0-RD',title:'Menu Board',sign:'menu'},
  {id:'0-RE',title:'Street Reader Challenge',sign:'chal',min:.8}]},
 {id:'0-T',name:'Travel Reader',ic:'🧳',L:[
  {id:'0-TA',title:'Seoul 1: Airport to Palace',travel:1,mode:'real',range:[0,1,2,3]},
  {id:'0-TB',title:'Seoul 2: Cafe to Market',travel:1,mode:'real',range:[4,5,6,7]},
  {id:'0-TC',title:'Seoul 3: Fashion to Han River',travel:1,mode:'real',range:[8,9,10,11,12]},
  {id:'0-TD',title:'Jeju 1: Airport to Udo',travel:1,mode:'jeju',range:[0,1,2,3]},
  {id:'0-TE',title:'Jeju 2: Village to Haenyeo',travel:1,mode:'jeju',range:[4,5,6,7]},
  {id:'0-TF',title:'Travel Reader Challenge',travel:1,range:'chal',min:.8}]}
];
CS=STG;
STG.forEach(s=>s.L.forEach(l=>{l.stage=s;if(l.custom2){l.kc=[...CB3,...CD];l.kv=[...V10,...VX];l.kj=[...JONG.filter(Boolean)]}if(l.nj){l.kc=l.kc||[...CB3,...CD];l.kv=l.kv||[...V10,...VX]}}));
const ALLC=[...CB3,...CD],ALLV=[...V10,...VX];
const AMB=new Set(['ㅐ','ㅔ','ㅒ','ㅖ','ㅙ','ㅚ','ㅞ','ㅟ','ㅢ']); /* vowels whose sound is not a reliable single listening target */

/* ---------- storage ---------- */
let DB=lsj('kq.hq',null)||{l:{},s:{},f:{},mute:0};
if(!DB.v2){['0-7C','0-7D','0-7E','0-7F'].forEach(k=>{if(DB.s&&DB.s[k])delete DB.s[k]});DB.v2=1;ls('kq.hq',JSON.stringify(DB))} /* stage 0-7 was rebuilt: old C-F progress is cleared, letter stats are kept */
const save=()=>ls('kq.hq',JSON.stringify(DB));
const DAY=864e5,GAP=[0,1,3,7,14];
function rec(targets,ok){const now=Date.now();targets.forEach(t=>{const o=DB.l[t]=DB.l[t]||{seen:1,right:0,wrong:0,streak:0};o.seen=1;o.box=o.box||0;if(ok){o.right++;o.streak++;if(o.due==null||o.due<=now){o.box=Math.min(o.box+1,GAP.length-1);o.due=now+GAP[o.box]*DAY}}else{o.wrong++;o.streak=0;o.box=0;o.due=now}});save()}
function seen(t){const o=DB.l[t]=DB.l[t]||{seen:1,right:0,wrong:0,streak:0};o.seen=1;if(o.due==null){o.box=0;o.due=Date.now()}save()}
/* ---------- review schedule & confusion log ---------- */
function noteConf(s,o){try{
  const a=String(s.answer),b=String(o);if(a===b||a.length>4||b.length>4)return;
  const kind=(s.audio||(s.say&&s.big==null))?'sound':'shape';
  DB.cf=DB.cf||{};const k=kind+':'+a+'|'+b;DB.cf[k]=(DB.cf[k]||0)+1;save()}catch(e){}}
const isJamo=x=>x&&x.length===1&&/[ㄱ-ㅣ]/.test(x);
function learnedJamo(){return Object.keys(DB.l).filter(k=>isJamo(k)&&DB.l[k].seen)}
function dueJamo(){const now=Date.now();return learnedJamo().filter(k=>DB.l[k].due!=null&&DB.l[k].due<=now).sort((a,b)=>(DB.l[b].wrong-DB.l[a].wrong))}
function confTop(n){const c=DB.cf||{};return Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,n||3)}
function confOf(ch){const out=[];Object.entries(DB.cf||{}).forEach(([k,n])=>{const m=k.split(':'),p=m[1].split('|');
  const has=x=>[...x].some(c=>c===ch||(dc(c)||[]).includes(ch));if(has(p[0])||has(p[1]))out.push([m[0],p[0],p[1],n])});return out.sort((a,b)=>b[3]-a[3]).slice(0,3)}
function startReview(){
  const due=dueJamo(),lj=learnedJamo();
  if(!lj.length){lavMsg('Learn some letters first!');return}
  const cf=confTop(3).flatMap(([k])=>k.split(':')[1].split('|').flatMap(x=>[...x].flatMap(c=>dc(c)||[]))).filter(isJamo);
  const focus=[...new Set([...cf,...due])].filter(c=>lj.includes(c));
  const rest=sh(lj.filter(c=>!focus.includes(c)));
  const cover=[...focus,...rest].slice(0,12);
  if(!due.length&&!cf.length){lavMsg('Nothing is due today. Come back tomorrow!');return}
  const kc=ALLC.filter(c=>lj.includes(c)),kv=ALLV.filter(v=>lj.includes(v));
  startLesson(null,null,focus,{id:'REVIEW',title:'Daily Review',chal:Math.max(8,Math.min(cover.length,12)),cover,kc:kc.length>1?kc:CB,kv:kv.length>2?kv:V6});
}
const dueLabel=ch=>{const o=DB.l[ch];if(!o||o.due==null)return '';const d=Math.ceil((o.due-Date.now())/DAY);return d<=0?'Review: due today':`Next review: in ${d} day${d>1?'s':''}`};

function lstate(ch){const o=DB.l[ch];if(!o||!o.seen)return 'LOCKED';const n=o.right+o.wrong,acc=n?o.right/n:1;
  if(o.wrong>=3&&acc<.6)return 'NEEDS REVIEW';if(o.right>=8&&acc>=.85&&o.streak>=3)return 'MASTERED';if(o.right>=3)return 'PRACTICED';return 'DISCOVERED'}
const lessonDone=id=>!!(DB.s[id]&&DB.s[id].done);
const stageDone=s=>s.L.every(l=>lessonDone(l.id));
/* window.KQ_DEMO (index.html ?demo=study, used by the presentation) opens every stage and lesson without touching saved progress */
const stageOpen=i=>!!window.KQ_DEMO||i===0||stageDone(CS[i-1]);
const lessonOpen=(s,i)=>!!window.KQ_DEMO||i===0||lessonDone(s.L[i-1].id);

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
   info({prompt:'The silent circle',lines:['ㅇ at the start of a block is silent.','It just fills the first spot, so the vowel can stand alone.'],big:'ㅇ',bigCls:'c',audio:'아',disc:'ㅇ'}),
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
  ncv.forEach(v=>{if(!AMB.has(v))S.push(hearV(v,kv,Math.min(3,kv.length)));const c=pk((L.exC||kc).filter(x=>x!=='ㅇ').concat('ㅇ'));S.push(findV(c,v,kv,Math.min(3,kv.length)))});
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
function genLesson(L,focus){return withExtras(L,genLesson0(L,focus))}
function genLesson0(L,focus){
  if(L.tut)return genTutorial();
  if(L.lab)return genLab(L);
  if(L.sign)return genSigns(L);
  if(L.travel)return genTravel(L);
  if(L.prac)return genPractice(L);
  if(L.name)return genNameLesson(L);
  if(L.el)return genElem(L);
  if(L.custom2)return genStage7(L);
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
  const L=review||CS[si].L[li];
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
  ({info:rInfo,disc:rDisc,pick:rPick,memory:rMemory,build:rBuild,free:rBuild,word:rWord,rule:rRule,sort:rSort,scene:rScene,reveal:rReveal,trace:rTrace,split:rSplit,fuse:rFuse,air:rAir,sent:rSent})[s.t](s);
}
function next(){LP.i++;renderStep()}
function scoreStep(first,targets,tut){
  if(!LP.cur.retry&&!tut){LP.scored++;if(first)LP.right++;const k=LP.cur.cat;if(k){const o=LP.cats=LP.cats||{};o[k]=o[k]||[0,0];o[k][1]++;if(first)o[k][0]++}}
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
  body().innerHTML=`${s.big?`<div class="hqbig ${s.bigCls||''}${CS===ES?' elb':''}">${elW(s.big)}</div>`:''}${s.eq?eqHTML(s.eq):''}<div class="hqlines">${(s.lines||[]).map(l=>`<p>${l}</p>`).join('')}</div>${s.audio?listenRow():''}`;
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
  body().innerHTML=`<div class="hqcard t-${t}"><div class="hqbig ${t}">${ch}</div><div class="hqrom">${rom}</div>${t==='c'&&CNAME[ch]?`<div class="hqname">name: ${CNAME[ch]}</div>`:''}${!isF&&SND[ch]?`<div class="hqlike">≈ ${SND[ch][0]}</div><div class="hqtip">👄 ${SND[ch][1]}</div>`:''}</div>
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
  body().innerHTML=`${big!=null?`<div class="hqbig ${bt}${CS===ES?' elb':''}${s.board?' sgn '+s.board:''}${String(big).length>3&&CS!==ES?' long':''}">${elW(big)}</div>`:''}${hasAud?listenRow():''}<div class="hqopts n${s.options.length}${s.cols1?" c1":""}" id="opts"></div><div class="hqrow"><button class="btn small navy" id="b-h">HINT</button></div><div class="hqhint" id="hint"></div>`;
  if(hasAud){wireListen(s.audio||s.say,s);say(s.audio)}
  else if(s.audio){msg('Korean voice is not available, so this is reading practice.')}
  const O=$('#opts');
  s.options.forEach(o=>{const b=document.createElement('button');const ty=s.optCls||typ(String(o));b.className='hqo t-'+ty+(String(o).length>3?' sm':'');b.textContent=o;b.dataset.v=o;b.onclick=()=>click(b,o);O.appendChild(b)});
  $('#b-h').onclick=()=>{$('#hint').textContent=s.hint||'';if(s.audio||s.say)say(s.audio||s.say)};
  function finish(first){done=true;scoreStep(first,s.targets||[],s.tut);$$('.hqo').forEach(b=>{b.disabled=true;if(b.dataset.v===String(s.answer))b.classList.add('ok')});showNext();$('#hqnext').onclick=next}
  function click(b,o){
    if(done||b.disabled)return;
    if(o===s.answer){b.classList.add('ok');msg(pk(GOOD)+(s.expl?' '+s.expl:''));if(s.say||s.audio)say(s.say||s.audio);finish(at===0)}
    else{at++;b.disabled=true;b.classList.add('no');noteConf(s,o);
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

/* =====================================================================
   STAGE 0-7: bottom blocks, spelling vs. sound, sound rules, reading practice
   Pronunciations below follow the Standard Pronunciation Rules (표준 발음법); rare words are for recognition only.
   ===================================================================== */
const SAME=[['밖','박','ㄱ'],['부엌','부억','ㄱ'],['옷','옫','ㄷ'],['빛','빋','ㄷ'],['꽃','꼳','ㄷ'],['낮','낟','ㄷ'],['앞','압','ㅂ'],['숲','숩','ㅂ']];
const DBL1=[['넋','넉'],['앉다','안따'],['여덟','여덜'],['핥다','할따'],['값','갑'],['외곬','외골']];
const DBL2=[['닭','닥'],['삶','삼'],['읊다','읍따'],['많다','만타'],['싫다','실타']];
const LINK=[['밥을','바블','The bottom ㅂ moves to the empty ㅇ spot.'],['먹어요','머거요','The bottom ㄱ moves to the empty ㅇ spot.'],['옷이','오시','The bottom ㅅ moves over and sounds like "s" again.'],['꽃을','꼬츨','The bottom ㅊ moves to the empty ㅇ spot.'],['닭을','달글','Both bottom letters show up: ㄹ stays, ㄱ moves.']];
const NAS=[['국물','궁물','ㄱ turns into ㅇ before ㅁ.'],['먹는','멍는','ㄱ turns into ㅇ before ㄴ.'],['앞문','암문','ㅍ ends up sounding like ㅁ before ㅁ.'],['신라','실라','ㄴ turns into ㄹ before ㄹ.']];
const ASP=[['놓다','노타','ㅎ + ㄷ blend into ㅌ.'],['입학','이팍','ㅂ + ㅎ blend into ㅍ.'],['같이','가치','ㅌ + 이 sounds like ㅊ.'],['굳이','구지','ㄷ + 이 sounds like ㅈ.']];
const TEN=[['학교','학꾜','ㄱ after a ㄱ sound gets stronger: ㄲ.'],['국밥','국빱','ㅂ after a ㄱ sound gets stronger: ㅃ.'],['입구','입꾸','ㄱ after a ㅂ sound gets stronger: ㄲ.']];
const RULE_POOLS={link:LINK,nasal:NAS,asp:ASP,tense:TEN,dbl1:DBL1,dbl2:DBL2};
/* reading-practice words: [meaning, emoji, sound-if-different] */
const KW={'입구':['Entrance','🚪','입꾸'],'출구':['Exit','🚶'],'화장실':['Restroom','🚻'],'공항':['Airport','✈️'],'지하철':['Subway','🚇'],'버스':['Bus','🚌'],'약국':['Pharmacy','💊','약꾹'],'한국':['Korea','🇰🇷'],'서울':['Seoul','🏙️'],'부산':['Busan','🌉'],'제주':['Jeju','🌴'],'물':['Water','💧'],'식당':['Restaurant','🍽️','식땅']};
const SCENES=[
 {place:'Seoul subway station',npc:'Find the exit!',answer:'출구',opts:['입구','출구','화장실']},
 {place:'Subway station',npc:'I need the restroom!',answer:'화장실',opts:['출구','화장실','지하철']},
 {place:'Subway station',npc:'Which sign is the entrance?',answer:'입구',opts:['입구','출구','약국']},
 {place:'Airport',npc:'I need to find the airport!',answer:'공항',opts:['공항','약국','식당']},
 {place:'Street',npc:'I feel sick. I need medicine.',answer:'약국',opts:['식당','약국','버스']},
 {place:'Street',npc:'I am hungry. Where can I eat?',answer:'식당',opts:['식당','공항','약국']},
 {place:'Convenience store',npc:'I want water.',answer:'물',opts:['물','문','불']},
 {place:'Bus stop',npc:'Which sign says bus?',answer:'버스',opts:['버스','지하철','출구']},
 {place:'Train map',npc:'Which sign says Busan?',answer:'부산',opts:['서울','제주','부산']},
 {place:'Ferry port',npc:'Which sign says Jeju?',answer:'제주',opts:['부산','제주','서울']}
];
const brk=p=>'['+p+']';
function ruleStep(rid,sp,pr,note){return {t:'rule',rid,spell:sp,pron:pr,note:note||'',audio:null,say:sp,targets:[]}}
function rulePick(rid,sp,pr,pool){
  const ans=brk(pr),others=pool.filter(x=>x[0]!==sp).map(x=>x[1]);
  return {t:'pick',prompt:'How is this word pronounced?',big:sp,bigCls:'s',answer:ans,options:opts(ans,[brk(sp),...others.map(brk)],3),optCls:'txt',targets:['rule:'+rid],say:sp,hint:`The spelling is ${sp}. The sound is ${ans}.`,expl:`${sp} is pronounced ${ans}. The spelling stays ${sp}.`};
}
function readF(c,v,j){
  const a=sy(c,v,j),r=romS(a),oj=['ㄴ','ㅁ','ㅇ','ㄱ','ㅂ','ㄹ'].filter(x=>x!==j),ov=V6.filter(x=>x!==v),oc=CB.filter(x=>x!==c);
  return {t:'pick',prompt:'How do you read this?',big:a,bigCls:'s',answer:r,options:opts(r,[romS(sy(c,pk(ov),j)),romS(sy(pk(oc),v,j)),romS(sy(c,v,pk(oj)))],3),optCls:'txt',targets:[c,v,'_'+j],say:a,audio:a,hint:'Tap LISTEN to hear it.',expl:`${a} = "${r}".`};
}
function scenePick(sc){
  return {t:'scene',place:sc.place,npc:sc.npc,answer:sc.answer,options:sh(sc.opts),targets:letters(sc.answer),hint:`Read each sign slowly: ${sc.opts.map(x=>x+' = '+romOf(x)).join(', ')}.`,expl:`${sc.answer} (${romOf(sc.answer)}) means "${KW[sc.answer][0]}".`};
}
function sortStep(prompt,items,buckets,note){return {t:'sort',prompt,items,buckets,note:note||'',targets:items.map(x=>'_'+x.to)}}
function genStage7(L){
  const S=[],id=L.custom2;
  const rules=(key,arr,noteFirst)=>{
    arr.forEach(r=>S.push(ruleStep(key,r[0],r[1],r[2])));
    sh(arr).slice(0,Math.min(arr.length,4)).forEach(r=>S.push(rulePick(key,r[0],r[1],arr)));
  };
  switch(id){
  case 'seven':
    S.push(info({prompt:'The Seven Final Sounds',lines:['At the bottom of a block, Korean has only seven different sounds.','Many different letters share them.'],big:'7',bigCls:'f',btn:'NEXT'}));
    S.push(info({prompt:'The seven sounds',lines:['ㄱ [k]   ㄴ [n]   ㄷ [t]   ㄹ [l]','ㅁ [m]   ㅂ [p]   ㅇ [ng]','You already know six. Let us meet ㄷ.'],big:'ㄱㄴㄷㄹㅁㅂㅇ',bigCls:'f',btn:'NEXT'}));
    S.push(disc('_ㄷ',['곧','닫','듣'],'f'));
    ['산','국','밥','곧','물','밤','방','닫'].forEach(s=>S.push(finalSnd(s)));
    S.push(hearF('곧'));S.push(hearF('밥'));
    S.push(sortStep('Sort each word by its last sound.',[{w:'국',to:'ㄱ'},{w:'책',to:'ㄱ'},{w:'곧',to:'ㄷ'},{w:'닫',to:'ㄷ'},{w:'밥',to:'ㅂ'},{w:'집',to:'ㅂ'}],[{id:'ㄱ',sub:'k'},{id:'ㄷ',sub:'t'},{id:'ㅂ',sub:'p'}]));
    return S;
  case 'same':
    S.push(info({prompt:'Same Sound, Different Letters',lines:['More letters can sit at the bottom, but they still make only seven sounds.','Spelling and sound can be different.'],big:'옷',bigCls:'s',btn:'NEXT'}));
    S.push(info({prompt:'Bottom letter families',lines:['ㄱ ㄲ ㅋ → sound like [k]','ㄷ ㅅ ㅆ ㅈ ㅊ ㅌ → sound like [t]','ㅂ ㅍ → sound like [p]','ㄴ ㄹ ㅁ ㅇ keep their own sound','ㅎ is special: see the "Air and Sound Changes" lesson.'],big:'받침',bigCls:'f',btn:'NEXT'}));
    [['밖','박'],['옷','옫'],['빛','빋'],['꽃','꼳'],['앞','압']].forEach(r=>S.push(ruleStep('same',r[0],r[1])));
    S.push(ruleStep('same','있다','읻따','ㅆ at the bottom sounds like [t].'));
    S.push(sortStep('Which sound family does the bottom letter belong to?',SAME.filter((_,i)=>[0,2,3,6,1,7].includes(i)).map(x=>({w:x[0],to:x[2]})),[{id:'ㄱ',sub:'k'},{id:'ㄷ',sub:'t'},{id:'ㅂ',sub:'p'}]));
    sh(SAME).slice(0,4).forEach(r=>S.push(rulePick('same',r[0],r[1],SAME.map(x=>[x[0],x[1]]))));
    return S;
  case 'dbl1':
    S.push(info({prompt:'Double Bottom Blocks',lines:['Sometimes the bottom block holds TWO letters.','Usually only one of them is pronounced at the end of a word.','Which one depends on the word, so we learn them by recognizing them.'],big:'값',bigCls:'s',btn:'NEXT'}));
    S.push(build('ㄱ','ㅏ','ㅄ','full',{prompt:'Build 값. The bottom block has two letters.',trayC:['ㄱ','ㄴ','ㅁ'],trayV:['ㅏ','ㅓ','ㅗ'],trayJ:['ㅄ','ㅂ','ㅅ'],targets:letters('값')}));
    rules('dbl1',DBL1);
    S.push(build('ㅇ','ㅏ','ㄵ','full',{prompt:'Build 앉. Two letters at the bottom.',trayC:['ㅇ','ㄴ','ㅁ'],trayV:['ㅏ','ㅓ','ㅗ'],trayJ:['ㄵ','ㄴ','ㅈ'],targets:letters('앉')}));
    S.push(info({prompt:'Remember',lines:['외곬 is a rare word. Just recognize it.','Do not try to memorize every double bottom.'],big:'ㄳ ㄵ ㄼ ㄽ ㄾ ㅄ',bigCls:'f',btn:'NEXT'}));
    return S;
  case 'dbl2':
    S.push(info({prompt:'More Double Bottom Blocks',lines:['ㄺ ㄻ ㄿ ㄶ ㅀ','Do not assume the first or the second letter always wins.','Check the word.'],big:'닭',bigCls:'s',btn:'NEXT'}));
    S.push(build('ㄷ','ㅏ','ㄺ','full',{prompt:'Build 닭.',trayC:['ㄷ','ㄱ','ㅁ'],trayV:['ㅏ','ㅓ','ㅗ'],trayJ:['ㄺ','ㄱ','ㄹ'],targets:letters('닭')}));
    rules('dbl2',DBL2);
    S.push(ruleStep('dbl2','닭을','달글','With a vowel after it, both letters are heard: ㄹ stays, ㄱ moves. (More in the next lessons.)'));
    return S;
  case 'link':
    S.push(info({prompt:'Sounds That Link',lines:['When a bottom letter is followed by a vowel (an empty ㅇ), the bottom sound moves over to start the next block.','The spelling does NOT change.'],big:'밥을',bigCls:'s',eq:['밥','을','바블'],btn:'NEXT'}));
    LINK.forEach(r=>S.push(ruleStep('link',r[0],r[1],r[2])));
    sh(LINK).slice(0,4).forEach(r=>S.push(rulePick('link',r[0],r[1],LINK)));
    S.push(info({prompt:'Not always the same',lines:['ㅎ at the bottom is usually silent before a vowel: 좋아요 [조아요].','ㅇ at the bottom does not move: 영어 [영어].','These are the exceptions to remember.'],big:'좋아요',bigCls:'s',btn:'NEXT'}));
    S.push(rulePick('link','좋아요','조아요',[['좋아요','조아요'],['영어','영어'],['밥을','바블']]));
    return S;
  case 'nasal':
    S.push(info({prompt:'Sounds That Change Together',lines:['Some sounds change so that the word is easier to say.','The spelling stays the same. Only the sound changes.'],big:'국물',bigCls:'s',eq:['국','물','궁물'],btn:'NEXT'}));
    rules('nasal',NAS);
    return S;
  case 'asp':
    S.push(info({prompt:'Air and Sound Changes',lines:['ㅎ can blend with the sound next to it and make a strong "puff" sound.','Some sounds also change before 이.'],big:'놓다',bigCls:'s',eq:['놓','다','노타'],btn:'NEXT'}));
    rules('asp',ASP);
    S.push(info({prompt:'Good to know',lines:['These rules depend on the word.','Use them as patterns, not as laws for every letter pair.'],big:'ㅎ',bigCls:'f',btn:'NEXT'}));
    return S;
  case 'tense':
    S.push(info({prompt:'Stronger Connected Sounds',lines:['After certain bottom sounds, the next ㄱ ㄷ ㅂ ㅅ ㅈ gets stronger, like ㄲ ㄸ ㅃ ㅆ ㅉ.','You already know those double letters!'],big:'학교',bigCls:'s',eq:['학','교','학꾜'],btn:'NEXT'}));
    rules('tense',TEN);
    S.push(info({prompt:'OPTIONAL RULE BOOK',lines:['More rules exist. Read them later, when you are curious.','ㄴ added: 색연필 [생년필]','의 can sound like [이] in the middle of a word or [에] as "of".','Some double bottoms and compound words have special sounds.'],big:'📖',btn:'NEXT'}));
    return S;
  case 'read':{
    S.push(info({prompt:'Read Korea',lines:['Read the sign first. Then tap to check the meaning.','No pictures first, so you really read.'],big:'입구',bigCls:'s',btn:'START'}));
    ['출구','입구','화장실','공항','약국','식당','지하철'].forEach(w=>S.push({t:'reveal',word:w,meaning:KW[w][0],icon:KW[w][1],spoken:KW[w][2]||w,targets:[]}));
    sh(SCENES).slice(0,6).forEach(sc=>S.push(scenePick(sc)));
    return S;}
  case 'master':
    return genMaster();
  }
  return S;
}
function genMaster(){
  const S=[info({prompt:'Hangul Master Challenge',lines:['Show what you can read. No timer. No hearts.','Romanization is hidden. Use HINT if you need it.','You will meet syllables you have never seen before.'],big:'★',btn:'START'})];
  const add=(cat,arr)=>arr.forEach(x=>{x.cat=cat;S.push(x)});
  const NOA=[...ALLV].filter(v=>!AMB.has(v));
  /* 1. letters and sounds */
  const jamo=[];
  sh(ALLC).slice(0,4).forEach(c=>{const v=pk(V6);jamo.push(Math.random()<.5?findC(c,v,ALLC,4):hearS(c,v,ALLC,V6,4))});
  sh(ALLV).slice(0,4).forEach(v=>{jamo.push(AMB.has(v)?findV(pk(['ㅇ','ㄱ','ㅎ']),v,ALLV,4):hearV(v,NOA.filter(x=>V10.includes(x)||x===v),4))});
  add('jamo',jamo);
  /* 2. building */
  const bld=[],C=CB3.filter(x=>x!=='ㅇ');
  for(let i=0;i<2;i++){const c=pk(C),v=pk(V6);bld.push(build(c,v,'','missV',{prompt:`Build ${sy(c,v)}.`,trayV:opts(v,V6,3)}))}
  for(let i=0;i<2;i++){const c=pk(C),v=pk(V6);bld.push(build(c,v,'','full',{prompt:`Build ${sy(c,v)}.`,trayC:opts(c,CB3,5),trayV:V6}))}
  for(let i=0;i<2;i++){const c=pk(C),v=pk(V6),j=pk(['ㄴ','ㅁ','ㅇ','ㄱ','ㅂ','ㄹ']);bld.push(build(c,v,j,'full',{prompt:`Build ${sy(c,v,j)}.`,trayC:opts(c,CB3,4),trayV:opts(v,V6,3),trayJ:opts(j,['ㄴ','ㅁ','ㅇ','ㄱ','ㅂ','ㄹ'],3)}))}
  add('build',bld);
  /* 3. final consonants */
  const fin=[],J6=['ㄴ','ㅁ','ㅇ','ㄱ','ㅂ','ㄹ'];
  sh(J6).slice(0,3).forEach(j=>fin.push(finalSnd(sy(pk(CB),pk(V6),j))));
  fin.push(hearF(sy(pk(C),pk(V6),pk(J6))));
  fin.push(sortStep('Sort each word by its last sound.',sh(SAME).slice(0,6).map(x=>({w:x[0],to:x[2]})),[{id:'ㄱ',sub:'k'},{id:'ㄷ',sub:'t'},{id:'ㅂ',sub:'p'}]));
  fin.push(rulePick('dbl',...pk([['값','갑'],['닭','닥'],['삶','삼']]),[['값','갑'],['닭','닥'],['삶','삼'],['넋','넉']]));
  add('final',fin);
  /* 4. sound rules */
  const rl=[];
  [LINK,NAS,ASP,TEN].forEach((P,i)=>{const r=pk(P);rl.push(rulePick(['link','nasal','asp','tense'][i],r[0],r[1],P))});
  const r2=pk(LINK.filter(x=>x!==rl[0]));rl.push(rulePick('link',r2[0],r2[1],LINK));
  add('rule',rl);
  /* 5. unseen syllables and real-world reading */
  const rd=[];
  for(let i=0;i<3;i++)rd.push(readF(pk(CB3.filter(x=>x!=='ㅇ'&&!['ㅋ','ㅌ','ㅍ','ㅊ'].includes(x))),pk(V6),pk(J6)));
  sh(SCENES).slice(0,3).forEach(sc=>rd.push(scenePick(sc)));
  add('read',rd);
  return S;
}

/* ---------- new activity renderers ---------- */
function rRule(s){
  const A=[...s.spell],B=[...s.pron];
  const spH=A.map(c=>`<i>${c}</i>`).join('').replace(/<i>/g,'<i>').replace(/<\/i>/g,'</i>');
  const prH=B.map((c,i)=>`<i class="${A[i]!==c?'chg':''}">${c}</i>`).join('');
  body().innerHTML=`<div class="hqrule"><div class="rl">SPELLING (what you write)</div><div class="rw sp">${spH}</div><div class="rar">▼</div><div class="rl">SOUND (what you say)</div><div class="rw pr">[${prH}]</div>${s.note?`<div class="rn">${s.note}</div>`:''}<div class="rn sm">The spelling does not change. Only the sound does.</div></div>${listenRow()}`;
  wireListen(s.say,s);
  if(canHear())say(s.say);
  seen('rule:'+s.rid);showNext();$('#hqnext').onclick=next;
}
function rSort(s){
  const items=sh(s.items.slice());let sel=null,mist=0,left=items.length,at=0;
  body().innerHTML=`<div class="hqsortbar" id="si"></div><div class="hqbuckets n${s.buckets.length}" id="sb"></div><div class="hqrow"><button class="btn small navy" id="b-h">HINT</button></div><div class="hqhint" id="hint"></div>`;
  const SI=$('#si'),SB=$('#sb');
  msg('Tap a word, then tap the sound family it belongs to.');
  s.buckets.forEach(b=>{const d=document.createElement('button');d.className='hqbk';d.dataset.id=b.id;d.innerHTML=`<b>${b.id}</b><small>[${b.sub}]</small><span class="in"></span>`;d.onclick=()=>put(d,b);SB.appendChild(d)});
  items.forEach(it=>{const c=document.createElement('button');c.className='hqchip';c.textContent=it.w;c.onclick=()=>{$$('.hqchip').forEach(x=>x.classList.remove('sel'));sel={it,c};c.classList.add('sel');say(it.w)};SI.appendChild(c)});
  $('#b-h').onclick=()=>{$('#hint').textContent='Think about the sound of the LAST block. Tap a word to hear it.'};
  function put(d,b){
    if(!sel){msg('Tap a word first.');return}
    if(sel.it.to===b.id){const t=document.createElement('em');t.textContent=sel.it.w;d.querySelector('.in').appendChild(t);sel.c.remove();sel=null;left--;msg(pk(GOOD));lavSet('ok',true);
      if(!left){scoreStep(mist===0,s.targets,false);msg('All sorted! '+(s.note||''));showNext();$('#hqnext').onclick=next}}
    else{mist++;d.classList.remove('shk');void d.offsetWidth;d.classList.add('shk');msg(mist===1?pk(ENC):'Say the word out loud. Which ending sound do you hear?');
      if(mist>=2)$('#hint').textContent='Hint: '+sel.it.w+' ends with the sound ['+(s.buckets.find(x=>x.id===sel.it.to).sub)+'].'}
  }
}
function rScene(s){
  let at=0,done=false;
  body().innerHTML=`<div class="hqscene"><div class="hqplace">📍 ${s.place}</div><div class="hqnpc">${s.npc}</div><div class="hqsigns n${s.options.length}" id="sg"></div></div><div class="hqrow"><button class="btn small navy" id="b-h">HINT</button></div><div class="hqhint" id="hint"></div>`;
  msg('Read the signs. Which one is right?');
  const SG=$('#sg');
  s.options.forEach(o=>{const b=document.createElement('button');b.className='hqsign';b.dataset.v=o;b.innerHTML=`<b>${o}</b><small></small>`;b.onclick=()=>click(b,o);SG.appendChild(b)});
  $('#b-h').onclick=()=>{$('#hint').textContent=s.hint};
  function finish(first){done=true;scoreStep(first,s.targets,false);$$('.hqsign').forEach(b=>{b.disabled=true;const k=meaningOf(b.dataset.v);if(k)b.querySelector('small').textContent=k;if(b.dataset.v===s.answer)b.classList.add('ok')});showNext();$('#hqnext').onclick=next}
  function click(b,o){
    if(done||b.disabled)return;
    if(o===s.answer){b.classList.add('ok');msg(pk(GOOD)+' '+s.expl);say(o);finish(at===0)}
    else{at++;b.disabled=true;b.classList.add('no');noteConf(s,o);
      if(at===1)msg(pk(ENC));
      else if(at===2){msg('Hint: '+s.hint);$('#hint').textContent=s.hint}
      else{msg(s.expl);requeue(s);finish(false)}}
  }
}
function rReveal(s){
  body().innerHTML=`<div class="hqbig s${s.board?' sgn '+s.board:''}${s.word.length>3?' long':''}">${s.word}</div><div class="hqrevbox" id="rv"><p>Read it in your head first.</p></div><div class="hqrow"><button class="btn small" id="b-rv">TAP TO CHECK</button></div>`;
  msg('Try to read this sign.');
  $('#b-rv').onclick=()=>{
    $('#rv').innerHTML=`<div class="rvi">${s.icon}</div><b>${s.meaning}</b><span>${s.word} = ${romOf(s.word)}${s.spoken!==s.word?'  ·  sounds like ['+s.spoken+']':''}</span>`;
    $('#b-rv').outerHTML=listenRow();wireListen(s.spoken,s);say(s.spoken);
    rec(letters(s.word),true);lavSet('ok');showNext();$('#hqnext').onclick=next;
  };
}

/* =====================================================================
   New activities for stages 0-0..0-6: trace, split (X-ray), fuse, air, market scene
   ===================================================================== */
/* Stroke guides on a 100x100 box. Only letters whose order is standard are included; each stroke is a polyline, start to end. */
const STROKES={
 'ㅏ':[[[40,12],[40,88]],[[40,50],[72,50]]],
 'ㅓ':[[[60,12],[60,88]],[[28,50],[60,50]]],
 'ㅗ':[[[50,25],[50,58]],[[18,62],[82,62]]],
 'ㅜ':[[[18,40],[82,40]],[[50,40],[50,78]]],
 'ㅡ':[[[15,50],[85,50]]],
 'ㅣ':[[[50,12],[50,88]]],
 'ㄱ':[[[22,25],[78,25],[78,80]]],
 'ㄴ':[[[25,15],[25,75],[80,75]]],
 'ㅇ':[[[50,18],[80,32],[84,58],[66,80],[40,82],[18,62],[18,36],[34,20],[50,18]]],
 'ㅁ':[[[25,25],[25,75]],[[25,25],[75,25],[75,75]],[[25,75],[75,75]]]
};
const traceStep=ch=>({t:'trace',ch,prompt:'Trace the letter in order',targets:[],strokes:STROKES[ch]});
function rTrace(s){
  const SZ=260,K=SZ/100;let at=0,drawing=null,pts=[];
  body().innerHTML=`<div class="hqtrace"><canvas id="tc" width="${SZ}" height="${SZ}"></canvas></div><div class="hqrow"><button class="btn small navy" id="b-show">SHOW ME</button><button class="btn small navy" id="b-skip">SKIP</button></div><div class="hqhint">Start at the big dot and follow the arrow. Writing practice only: it is not graded.</div>`;
  const cv=$('#tc'),g=cv.getContext('2d');cv.style.touchAction='none';
  const P=p=>[p[0]*K,p[1]*K];
  function draw(anim){
    g.clearRect(0,0,SZ,SZ);g.lineCap='round';g.lineJoin='round';
    s.strokes.forEach((st,i)=>{g.beginPath();st.forEach((p,j)=>{const q=P(p);j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});
      g.setLineDash(i<at?[]:[2,12]);g.lineWidth=i<at?16:8;g.strokeStyle=i<at?'#1d3a6a':(i===at?'#e8892a':'#b9c3d8');g.stroke()});
    g.setLineDash([]);
    if(at<s.strokes.length){const st=s.strokes[at],a=P(st[0]),b=P(st[st.length-1]);
      g.fillStyle='#e8892a';g.beginPath();g.arc(a[0],a[1],13,0,7);g.fill();g.fillStyle='#fff';g.font='bold 16px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(String(at+1),a[0],a[1]);
      g.fillStyle='#33406a';g.font='bold 20px sans-serif';g.fillText('➤',b[0],b[1])}
    if(drawing&&pts.length>1){g.beginPath();pts.forEach((p,j)=>j?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle='#2f7ad0';g.lineWidth=12;g.stroke()}
  }
  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*SZ/r.width,(e.clientY-r.top)*SZ/r.height]};
  const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  function ok(){const st=s.strokes[at],a=P(st[0]),b=P(st[st.length-1]);
    return pts.length>2&&dist(pts[0],a)<46&&dist(pts[pts.length-1],b)<56}
  cv.onpointerdown=e=>{if(at>=s.strokes.length)return;drawing=true;pts=[pos(e)];cv.setPointerCapture(e.pointerId);draw()};
  cv.onpointermove=e=>{if(!drawing)return;pts.push(pos(e));draw()};
  cv.onpointerup=()=>{if(!drawing)return;drawing=false;
    if(ok()){at++;msg(at>=s.strokes.length?pk(GOOD):'Good! Next stroke.');pts=[];draw();
      if(at>=s.strokes.length){seen(s.ch);lavSet('ok');showNext();$('#hqnext').onclick=next}}
    else{pts=[];msg('Start at the big dot and follow the arrow.');draw()}};
  $('#b-show').onclick=()=>{if(at>=s.strokes.length)return;const st=s.strokes[at];let t=0;const iv=setInterval(()=>{t+=.06;draw();
      const n=st.length-1,f=Math.min(t,1)*n,i=Math.min(Math.floor(f),n-1),a=P(st[i]),b=P(st[i+1]),r=f-i,x=a[0]+(b[0]-a[0])*r,y=a[1]+(b[1]-a[1])*r;
      g.fillStyle='#2f7ad0';g.beginPath();g.arc(x,y,10,0,7);g.fill();if(t>1.15){clearInterval(iv);draw()}},30)};
  $('#b-skip').onclick=()=>{at=s.strokes.length;draw();showNext();$('#hqnext').onclick=next};
  draw();showNext();hideNext();
}
function splitStep(c,v,j){const a=sy(c,v,j||'');return {t:'split',syl:a,c,v,prompt:'Letter X-Ray',optC:opts(c,[...CB3.filter(x=>x!==c)],3),optV:opts(v,V6.filter(x=>x!==v),3),targets:[c,v],hint:`Look at the left or top part for the consonant. ${a} = ${romS(a)}.`}}
function rSplit(s){
  body().innerHTML=`<div class="hqbig s">${s.syl}</div><div class="hqrule" style="gap:8px;padding:10px"><div class="rl">FIRST LETTER (consonant)</div><div class="hqopts n3" id="oc"></div><div class="rl">SECOND LETTER (vowel)</div><div class="hqopts n3" id="ov"></div></div><div class="hqrow"><button class="btn small navy" id="b-h">HINT</button></div><div class="hqhint" id="hint"></div>`;
  msg('Split the block into its letters.');
  let mist=0,gotC=false,gotV=false;
  const mk=(el,list,ans,isC)=>list.forEach(o=>{const b=document.createElement('button');b.className='hqo t-'+(isC?'c':'v');b.textContent=o;
    b.onclick=()=>{if(b.disabled)return;if(o===ans){b.classList.add('ok');[...el.children].forEach(x=>x.disabled=true);isC?gotC=true:gotV=true;say(s.syl);
        if(gotC&&gotV){scoreStep(mist===0,s.targets,false);msg(pk(GOOD)+` ${s.syl} = ${s.c} + ${s.v}`);showNext();$('#hqnext').onclick=next}}
      else{mist++;b.disabled=true;b.classList.add('no');msg(mist===1?pk(ENC):'Hint: '+s.hint);if(mist>1)$('#hint').textContent=s.hint}};el.appendChild(b)});
  mk($('#oc'),s.optC,s.c,true);mk($('#ov'),s.optV,s.v,false);
  $('#b-h').onclick=()=>{$('#hint').textContent=s.hint;say(s.syl)};
}
function fuseStep(parts,result,tray,after,note){return {t:'fuse',parts,result,tray:sh(tray),after:after||[],note:note||'',prompt:'Fusion Lab',targets:[result]}}
function rFuse(s){
  body().innerHTML=`<div class="hqeq" id="fq"><span class="t-c" id="f0">?</span><b>+</b><span class="t-c" id="f1">?</span><b>=</b><span id="fr">?</span></div><div class="hqopts n4" id="ft"></div><div class="hqlines"><p>${s.note}</p></div><div id="fa"></div>`;
  msg(`Make ${s.result}. Tap two letters.`);
  let sel=[],mist=0,done=false;
  s.tray.forEach(o=>{const b=document.createElement('button');b.className='hqo sm t-'+typ(o);b.style.fontSize='34px';b.textContent=o;
    b.onclick=()=>{if(done)return;sel.push(o);$('#f'+(sel.length-1)).textContent=o;
      if(sel.length===2){
        if(sel[0]===s.parts[0]&&sel[1]===s.parts[1]){done=true;$('#fr').textContent=s.result;$('#fr').style.background='#cfe8c2';scoreStep(mist===0,s.targets,false);seen(s.result);
          msg(pk(GOOD)+` ${s.parts[0]} + ${s.parts[1]} = ${s.result}`);
          $('#fa').innerHTML=`<div class="hqex">${s.after.map(x=>`<button class="exb" data-t="${x}"><span>${x}</span><small>${romS(x)}</small></button>`).join('')}</div>`;
          $$('.exb').forEach(e=>e.onclick=()=>say(e.dataset.t));lavSet('shine');showNext();$('#hqnext').onclick=next}
        else{mist++;msg(mist===1?'Not quite. Try again!':`Hint: it is ${s.parts[0]} and ${s.parts[1]}.`);setTimeout(()=>{sel=[];$('#f0').textContent='?';$('#f1').textContent='?'},600)}}};
    $('#ft').appendChild(b)});
}
function airStep(pairs){return {t:'air',pairs,prompt:'Air Power',targets:[]}}
function rAir(s){
  body().innerHTML=`<div class="hqair"><div class="hqpaper" id="pp"></div><div class="hqmouth">👄</div></div><div class="hqopts n4" id="ao"></div><div class="hqlines"><p>Some Korean sounds push out a strong puff of air. Tap to compare. This is a visual demo only, not a pronunciation test.</p></div>`;
  msg('Watch the paper move!');let n=0;const seenB=new Set();
  s.pairs.forEach(p=>p.forEach((o,k)=>{const b=document.createElement('button');b.className='hqo t-s';b.style.fontSize='34px';b.textContent=o;
    b.onclick=()=>{const pp=$('#pp');pp.style.transform=`rotate(${k?-62:-12}deg)`;setTimeout(()=>pp.style.transform='rotate(0)',700);say(o);seenB.add(o);
      msg(k?`${o}: a big puff of air!`:`${o}: only a little air.`);
      if(seenB.size>=s.pairs.length*2){showNext();$('#hqnext').onclick=next}};$('#ao').appendChild(b)}));
  hideNext();
}
function marketScene(word,pool){
  const o=sh([word,...sh(pool.filter(x=>x!==word)).slice(0,2)]);
  return {t:'scene',place:'Korean market',npc:`Can you find ${word}?`,answer:word,options:o,targets:letters(word),hint:`Read each sign slowly: ${o.map(x=>x+' = '+romOf(x)).join(', ')}.`,expl:`${word} (${romOf(word)}) means "${W[word][0]}".`}}
const meaningOf=w=>(KW[w]||W[w]||[''])[0];
function revealW(w){return {t:'reveal',word:w,meaning:W[w][0],icon:W[w][1],spoken:w,targets:letters(w)}}
Object.entries({'가수':['Singer','🎤'],'구두':['Dress shoes','👞'],'도로':['Road','🛣️']}).forEach(([k,v])=>{if(!W[k])W[k]=v});

/* extra steps per lesson: [position, steps]. 'early' goes after the discovery cards, 'end' goes last. */
function extrasFor(L){
  const E=[],id=L.id,tr=a=>a.filter(c=>STROKES[c]).map(traceStep);
  const sp=(arr)=>arr.map(a=>splitStep(...a));
  switch(id){
  case '0-1A':E.push(['early',tr(['ㅏ','ㅜ','ㅣ'])]);break;
  case '0-1B':E.push(['early',tr(['ㅓ','ㅗ','ㅡ'])]);break;
  case '0-2A':E.push(['early',tr(['ㄴ','ㅁ'])]);E.push(['end',sp([['ㄴ','ㅏ'],['ㅁ','ㅜ']])]);break;
  case '0-2B':E.push(['early',tr(['ㄱ'])]);E.push(['end',sp([['ㄱ','ㅜ'],['ㄷ','ㅗ']])]);break;
  case '0-2C':E.push(['end',sp([['ㄴ','ㅗ'],['ㅁ','ㅏ'],['ㄱ','ㅣ']])]);break;
  case '0-3D':E.push(['end',sp([['ㄱ','ㅏ'],['ㄴ','ㅜ'],['ㅁ','ㅓ']])]);break;
  case '0-3F':E.push(['end',sp([['ㄷ','ㅏ'],['ㅁ','ㅗ']])]);break;
  case '0-4C':E.push(['early',[airStep([['가','카'],['다','타'],['바','파'],['자','차']])]]);break;
  case '0-4D':E.push(['end',[info({prompt:'Letter Puzzle',lines:['ㅏ plus one more short line = ㅑ.','ㅓ plus one more short line = ㅕ.'],big:'ㅑ',bigCls:'v',eq:['ㅏ','+ line','ㅑ']})]]);break;
  case '0-4E':E.push(['end',[info({prompt:'Letter Puzzle',lines:['ㅗ plus one more short line = ㅛ.','ㅜ plus one more short line = ㅠ.','Not every Hangul letter follows a pattern like this.'],big:'ㅛ',bigCls:'v',eq:['ㅗ','+ line','ㅛ']})]]);break;
  case '0-5A':E.push(['early',[marketScene('우유',['우유','두부','치즈','고기','커피'])]]);E.push(['end',['커피','바나나','두부'].filter(w=>W[w]).map(revealW)]);break;
  case '0-5B':E.push(['early',['버스','기차','지도'].filter(w=>W[w]).slice(0,2).map(revealW)]);break;
  case '0-5C':E.push(['early',['아기','아이','나라'].filter(w=>W[w]).slice(0,2).map(revealW)]);break;
  case '0-6A':E.push(['early',[info({prompt:'Strong consonants',lines:['ㄲ ㄸ are not "double" sounds. They are tight, strong sounds with no puff of air.','Compare: 가 / 까 / 카'],big:'ㄲ',bigCls:'c'}),fuseStep(['ㄱ','ㄱ'],'ㄲ',['ㄱ','ㄷ','ㄴ'],['까','끼','꼬'],'Two ㄱ make ㄲ.'),fuseStep(['ㄷ','ㄷ'],'ㄸ',['ㄱ','ㄷ','ㅂ'],['따','띠','또'],'Two ㄷ make ㄸ.')]]);break;
  case '0-6B':E.push(['early',[fuseStep(['ㅂ','ㅂ'],'ㅃ',['ㅂ','ㅅ','ㅈ'],['빠','뼈','뿌'],'Two ㅂ make ㅃ.'),fuseStep(['ㅅ','ㅅ'],'ㅆ',['ㅅ','ㅈ','ㅂ'],['싸','씨','쏘'],'Two ㅅ make ㅆ.'),fuseStep(['ㅈ','ㅈ'],'ㅉ',['ㅈ','ㅊ','ㅅ'],['짜','찌','쪼'],'Two ㅈ make ㅉ.')]]);break;
  case '0-6D':E.push(['early',[fuseStep(['ㅗ','ㅏ'],'ㅘ',['ㅗ','ㅏ','ㅜ','ㅓ'],['와','과','화'],'ㅗ + ㅏ glide together.'),fuseStep(['ㅗ','ㅐ'],'ㅙ',['ㅗ','ㅐ','ㅏ','ㅜ'],['왜','괘'],'ㅗ + ㅐ.'),fuseStep(['ㅗ','ㅣ'],'ㅚ',['ㅗ','ㅣ','ㅏ','ㅡ'],['외','괴'],'ㅗ + ㅣ.')]]);break;
  case '0-6E':E.push(['early',[fuseStep(['ㅜ','ㅓ'],'ㅝ',['ㅜ','ㅓ','ㅗ','ㅏ'],['워','뭐'],'ㅜ + ㅓ.'),fuseStep(['ㅜ','ㅔ'],'ㅞ',['ㅜ','ㅔ','ㅗ','ㅓ'],['웨','궤'],'ㅜ + ㅔ.'),fuseStep(['ㅜ','ㅣ'],'ㅟ',['ㅜ','ㅣ','ㅡ','ㅗ'],['위','귀'],'ㅜ + ㅣ.'),fuseStep(['ㅡ','ㅣ'],'ㅢ',['ㅡ','ㅣ','ㅜ','ㅗ'],['의','희'],'ㅡ + ㅣ. Its sound changes with position, so we only learn to recognize it here.')]]);break;
  }
  return E;
}
function withExtras(L,S){
  if(L.chal||L.tut)return S;
  extrasFor(L).forEach(([pos,list])=>{if(!list.length)return;
    if(pos==='early'){let i=0;while(i<S.length&&(S[i].t==='disc'||S[i].t==='info'))i++;S.splice(i,0,...list)}else S.push(...list)});
  return S;
}

/* =====================================================================
   ELEMENTARY (A1-A2): sentence building, particles, listening
   Data lives in elem-data.js. Uses the same lesson player as Hangul Quest.
   ===================================================================== */
const ES=(window.ELEM||[]).map(s=>{const o={...s};o.L=s.L.map(l=>({...l,stage:o}));return o});
const elW=t=>CS===ES&&typeof t==="string"&&!t.includes("<")?t.split(" ").filter(Boolean).map(w=>`<span class="elw">${w.replace(/＿＿/g,"<i class=\"elbk\"></i>")}</span>`).join(" "):t;
const eChips=ko=>ko.replace(/[.?!]$/,'').split(' ');
const eHint=L=>(L.note&&(L.note.lines[1]||L.note.lines[0]))||'';
function eMeaning(ko,en,pool,L,listen){
  const o=opts(en,pool.filter(x=>x!==en),3);
  return {t:'pick',prompt:listen?'Listen. What does it mean?':'What does this mean?',big:listen&&canHear()?null:ko,bigCls:'s',audio:ko,say:ko,answer:en,options:o,optCls:'txt',cols1:1,targets:[],hint:eHint(L),expl:`${ko} = ${en}`};
}
function eVocab(w,pool,L,rev){
  if(rev){const o=opts(w[0],pool.filter(x=>x!==w[0]),3);return {t:'pick',prompt:`Which word means "${w[1]}"?`,answer:w[0],options:o,optCls:'s',cols1:o.some(x=>x.length>3)?1:0,say:w[0],targets:[],hint:`${w[1]} = ${w[0]}`,expl:`${w[0]} = ${w[1]}`}}
  const o=opts(w[1],pool.filter(x=>x!==w[1]),3);
  return {t:'pick',prompt:'What does this word mean?',big:w[0],bigCls:'s',audio:w[0],say:w[0],answer:w[1],options:o,optCls:'txt',cols1:1,targets:[],hint:`Tap LISTEN and say it out loud.`,expl:`${w[0]} = ${w[1]}`};
}
function eCloze(c,L){
  const o=opts(c[2],c[4],3);
  return {t:'pick',prompt:c[0],big:c[1]+'＿＿'+c[3],bigCls:'s',say:c[1]+c[2]+c[3],answer:c[2],options:o,optCls:'s',cols1:o.some(x=>x.length>3)?1:0,targets:[],hint:eHint(L),expl:c[1]+c[2]+c[3]};
}
function eSent(s,L,allChips){
  const chips=eChips(s[0]);const dec=sh((allChips||[]).filter(x=>!chips.includes(x)))[0];
  return {t:'sent',ko:s[0],en:s[1],chips:sh(dec?[...chips,dec]:chips),n:chips.length,prompt:'Build the sentence',targets:[],hint:`It starts with ${chips[0]}.`};
}
function genElem(L){
  if(L.chal)return genElemChal(L);
  const S=[],V=L.V,N=L.note;
  S.push(info({prompt:N.title,lines:N.lines,big:N.big,bigCls:'s',btn:'NEXT'}));
  const vl=[];for(let i=0;i<V.length;i+=2)vl.push(V.slice(i,i+2).map(w=>`${w[0]} = ${w[1]}`).join('   ·   '));
  S.push(info({prompt:'New words',lines:vl,big:'📘',btn:'NEXT'}));
  const eng=ES.flatMap(s=>s.L).flatMap(l=>l.V||[]).map(w=>w[1]),kor=ES.flatMap(s=>s.L).flatMap(l=>l.V||[]).map(w=>w[0]);
  sh(V).slice(0,3).forEach((w,i)=>S.push(eVocab(w,i===2?kor:eng,L,i===2)));
  const sEn=L.S.map(x=>x[1]),allChips=L.S.flatMap(x=>eChips(x[0]));
  L.S.forEach((s,i)=>{if(i<2)S.push(eMeaning(s[0],s[1],sEn,L,false));S.push(eSent(s,L,allChips));if(i===2||i===4)S.push(eMeaning(s[0],s[1],sEn,L,true))});
  L.C.forEach(c=>S.push(eCloze(c,L)));
  return S;
}
function genElemChal(L){
  const done=ES.flatMap(s=>s.L).filter(l=>l.S&&l.id!==L.id);
  const all=done.flatMap(l=>l.S.map(s=>({s,l}))),allC=done.flatMap(l=>l.C.map(c=>({c,l}))),en=all.map(x=>x.s[1]);
  const S=[info({prompt:'Elementary Challenge',lines:['Build, listen, and fill the gaps.','No timer. No hearts.'],big:'★',btn:'START'})];
  const pick=(a,n)=>sh(a).slice(0,n),chips=all.flatMap(x=>eChips(x.s[0]));
  pick(all,8).forEach(x=>S.push(eSent(x.s,x.l,chips)));
  pick(all,4).forEach(x=>S.push(eMeaning(x.s[0],x.s[1],en,x.l,false)));
  pick(all,4).forEach(x=>S.push(eMeaning(x.s[0],x.s[1],en,x.l,true)));
  pick(allC,4).forEach(x=>S.push(eCloze(x.c,x.l)));
  return sh(S.slice(1)).reduce((a,x)=>(a.push(x),a),[S[0]]);
}
function rSent(s){
  const line=[];let done=false,mist=0;
  body().innerHTML=`<div class="hqsen">${s.en}</div>${listenRow()}<div class="hqline" id="sl"></div><div class="hqtray" id="st"></div><div class="hqrow"><button class="btn small navy" id="b-h">HINT</button></div><div class="hqhint" id="hint"></div>`;
  wireListen(s.ko,s);msg('Tap the words in order.');
  const SL=$('#sl'),ST=$('#st');
  const chipEls=s.chips.map((c,i)=>{const b=document.createElement('button');b.className='hqchip k';b.textContent=c;b.dataset.i=i;b.onclick=()=>toggle(i);return b});
  function render(){SL.innerHTML='';ST.innerHTML='';
    line.forEach(i=>{SL.appendChild(chipEls[i])});
    chipEls.forEach((b,i)=>{if(!line.includes(i))ST.appendChild(b)});
    if(!line.length)SL.innerHTML='<span class="hqph">Your sentence</span>'}
  function toggle(i){if(done)return;const k=line.indexOf(i);k>=0?line.splice(k,1):line.push(i);render();if(line.length===s.n)check()}
  function check(){
    const got=line.map(i=>s.chips[i]).join(' '),ok=got===eChips(s.ko).join(' ');
    if(ok){done=true;chipEls.forEach(b=>{b.disabled=true;b.classList.remove('bad')});line.forEach(i=>chipEls[i].classList.add('good'));
      scoreStep(mist===0,[],false);msg(pk(GOOD)+' '+s.ko);say(s.ko);lavSet('ok');showNext();$('#hqnext').onclick=next}
    else{mist++;line.forEach(i=>chipEls[i].classList.add('bad'));
      if(mist===1)msg(pk(ENC));else if(mist===2){msg('Hint: '+s.hint);$('#hint').textContent=s.hint}
      if(mist>=3){done=true;requeue(s);scoreStep(false,[],false);msg('The answer is: '+s.ko);line.length=0;eChips(s.ko).forEach(w=>{const i=s.chips.findIndex((c,j)=>c===w&&!line.includes(j));line.push(i)});render();line.forEach(i=>chipEls[i].classList.add('good'));showNext();$('#hqnext').onclick=next;return}
      setTimeout(()=>{if(done)return;line.forEach(i=>chipEls[i].classList.remove('bad'));line.length=0;render()},700)}
  }
  $('#b-h').onclick=()=>{$('#hint').textContent=s.hint;say(s.ko)};
  render();
}

/* =====================================================================
   SOUND CARDS · SOUND LAB · STREET READER · TRAVEL READER · NAME CARD · PRACTICE ROOM
   Added after the first release to teach sounds more carefully and to give lots of replayable practice.
   ===================================================================== */
const SND={
 'ㅏ':['"a" in "father"','Open your mouth wide. Your tongue stays low.'],
 'ㅓ':['"u" in "up" (say "uh")','Mouth half open. Lips relaxed, NOT round.'],
 'ㅗ':['"o" in "go" (hold it steady)','Lips round and pushed forward a little.'],
 'ㅜ':['"oo" in "moon"','Lips small, round and pushed forward.'],
 'ㅡ':['"oo" in "good", but with FLAT lips','Smile with flat lips, teeth close together, say "oo".'],
 'ㅣ':['"ee" in "see"','Smile wide. Tongue high and forward.'],
 'ㅑ':['"ya" in "yacht"','Say ㅣ then ㅏ quickly: ee-ah.'],
 'ㅕ':['"yu" in "yuck"','Say ㅣ then ㅓ quickly.'],
 'ㅛ':['"yo" in "yo-yo"','Say ㅣ then ㅗ quickly.'],
 'ㅠ':['"you"','Say ㅣ then ㅜ quickly.'],
 'ㅐ':['"e" in "bed"','Mouth a little open. Today ㅐ and ㅔ sound almost the same.'],
 'ㅔ':['"e" in "bed"','Same sound as ㅐ in everyday Korean.'],
 'ㅒ':['"ye" in "yes"','Say ㅣ then ㅐ.'],'ㅖ':['"ye" in "yes"','Say ㅣ then ㅔ.'],
 'ㅘ':['"wa" in "wander"','Say ㅗ then ㅏ, gliding.'],'ㅙ':['"we" in "wet"','Say ㅗ then ㅐ.'],'ㅚ':['"we" in "wet"','It is written with ㅗ + ㅣ but often sounds like "we".'],
 'ㅝ':['"wo" in "won"','Say ㅜ then ㅓ.'],'ㅞ':['"we" in "wet"','Say ㅜ then ㅔ.'],'ㅟ':['"wee" in "weed"','Say ㅜ then ㅣ.'],'ㅢ':['"ui": say ㅡ then ㅣ quickly','Start with flat lips (ㅡ), finish with a smile (ㅣ).'],
 'ㄱ':['"g" in "go", a bit softer (between g and k)','The back of your tongue lifts. Very little air.'],
 'ㄴ':['"n" in "no"','Your tongue tip touches behind the top teeth.'],
 'ㄷ':['"d" in "dog", a bit softer (between d and t)','Your tongue tip taps behind the top teeth. Little air.'],
 'ㄹ':['a quick tap, like the "tt" in "butter"','Tongue tip flicks once behind the top teeth. At the bottom of a block it is closer to "l".'],
 'ㅁ':['"m" in "mom"','Close both lips and hum.'],
 'ㅂ':['"b" in "boy", a bit softer (between b and p)','Your lips open gently. Little air.'],
 'ㅅ':['"s" in "sun" ("sh" before ㅣ, like "she")','Air slides over your tongue. Very light.'],
 'ㅇ':['silent at the start; "ng" in "sing" at the bottom','At the start of a block it only fills the space. Say nothing.'],
 'ㅈ':['"j" in "jam", a bit softer','Your tongue touches the roof of the mouth gently. Little air.'],
 'ㅊ':['"ch" in "cheese", with a BIG puff of air','Hold a paper in front of your mouth. It should move.'],
 'ㅋ':['"k" in "kite", with a BIG puff of air','Hold a paper in front of your mouth. It should move.'],
 'ㅌ':['"t" in "top", with a BIG puff of air','Hold a paper in front of your mouth. It should move.'],
 'ㅍ':['"p" in "pie", with a BIG puff of air','Hold a paper in front of your mouth. It should move.'],
 'ㅎ':['"h" in "hat"','Breathe out softly from your throat.'],
 'ㄲ':['"k" in "sky": TIGHT, no air','Squeeze your throat. A paper in front of your mouth should NOT move.'],
 'ㄸ':['"t" in "sty": TIGHT, no air','Squeeze your throat. No puff of air.'],
 'ㅃ':['"p" in "spy": TIGHT, no air','Squeeze your throat. No puff of air.'],
 'ㅆ':['a tight, strong "ss" as in "hiss"','Say "s" a little longer and harder.'],
 'ㅉ':['a tight "ts", like the end of "cats"','Squeeze your throat. No puff of air.']
};
const xSeen=x=>!!(DB.l[x]&&DB.l[x].seen);
const xSer={kk:['ㄱ','ㅋ','ㄲ'],tt:['ㄷ','ㅌ','ㄸ'],pp:['ㅂ','ㅍ','ㅃ'],jj:['ㅈ','ㅊ','ㅉ']};
const xKind=['Soft (little air)','Breath (big puff of air)','Tight (no air)'];
const xKindHint=['Soft: relaxed throat, only a little air.','Breath: a big puff of air. A paper would move.','Tight: squeezed throat, no air at all.'];
const xV6=['ㅏ','ㅓ','ㅗ','ㅜ','ㅡ','ㅣ'];
const xSyl=(ser,v)=>ser.map(c=>sy(c,v));
function xCard(ch){const v=typ(ch)==='v';return info({prompt:'Sound Card',big:ch,bigCls:v?'v':'c',lines:[`≈ ${SND[ch][0]}`,`👄 ${SND[ch][1]}`],audio:v?sy('ㅇ',ch):sy(ch,'ㅏ'),btn:'NEXT',disc:ch})}
function xHear(set,i,prompt){const a=set[i];return {t:'pick',prompt:prompt||'Listen. Which sound did you hear?',audio:a,say:a,answer:a,options:sh(set),optCls:'s',targets:letters(a),hint:set.length===3?`${xKindHint[i]}  ${a} = ${romOf(a)}`:`${a} = ${romOf(a)}`,expl:`${a} = ${romOf(a)}`}}
function xKindQ(set,i){const a=set[i];return {t:'pick',prompt:'What kind of sound is this?',big:a,bigCls:'s',audio:a,say:a,answer:xKind[i],options:sh(xKind),optCls:'txt',cols1:1,targets:letters(a),hint:xKindHint[i],expl:`${a} = ${romOf(a)}. ${xKindHint[i]}`}}
function xKnow(prompt,ans,opt,hint){return {t:'pick',prompt,answer:ans,options:sh(opt),targets:[ans],hint,expl:hint}}
function xVowelPairs(n){const C=['ㅇ','ㄱ','ㄴ','ㄷ','ㅁ','ㅅ','ㅈ','ㅂ'],P=[['ㅓ','ㅗ'],['ㅡ','ㅜ']],o=[];
  for(let i=0;i<n;i++){const p=P[i%2],c=pk(C),set=p.map(v=>sy(c,v)),k=Math.random()<.5?0:1;o.push(xHear(set,k,'Listen. Which one did you hear?'))}return o}
function xSerHear(ser,n){const o=[],vs=sh(xV6);for(let i=0;i<n;i++){const set=xSyl(ser,vs[i%6]);o.push(xHear(set,i%3===0?pk([0,1,2]):[1,2,0][i%3]))}return o}
function genLab(L){
  const S=[],k=L.lab;
  if(k==='vowels'){
    S.push(info({prompt:'Vowel Mouth Shapes',lines:['Some Korean vowels look and sound close to each other.','Round lips or flat lips? That is the secret.'],big:'ㅓ ㅗ',bigCls:'v',btn:'START'}));
    xV6.forEach(v=>S.push(xCard(v)));
    S.push(xKnow('Which vowel needs ROUND lips?','ㅗ',['ㅓ','ㅗ','ㅏ'],'ㅗ: lips round. ㅓ: lips relaxed, not round.'));
    S.push(xKnow('Which vowel has FLAT, smiling lips?','ㅡ',['ㅡ','ㅜ','ㅗ'],'ㅡ: flat lips. ㅜ: small round lips.'));
    S.push(xKnow('Which vowel sounds like "ee" in "see"?','ㅣ',['ㅣ','ㅡ','ㅏ'],'ㅣ: a big smile.'));
    S.push(xKnow('Which vowel sounds like "a" in "father"?','ㅏ',['ㅏ','ㅓ','ㅗ'],'ㅏ: mouth wide open.'));
    xVowelPairs(10).forEach(x=>S.push(x));
    return S}
  if(k==='chal'){
    S.push(info({prompt:'Sound Lab Challenge',lines:['Listen carefully: soft, breath or tight?','Roman letters are hidden. No timer. No hearts!'],big:'★',btn:'START'}));
    const all=[];
    Object.values(xSer).forEach(ser=>{xSerHear(ser,2).forEach(x=>all.push(x));all.push(xKindQ(xSyl(ser,pk(xV6)),pk([0,1,2])))});
    xVowelPairs(4).forEach(x=>all.push(x));
    [['사','싸'],['소','쏘'],['시','씨']].forEach(p=>all.push(xHear(p,Math.random()<.5?0:1)));
    return S.concat(sh(all));}
  const ser=xSer[k];
  const nm={kk:'ㄱ · ㅋ · ㄲ',tt:'ㄷ · ㅌ · ㄸ',pp:'ㅂ · ㅍ · ㅃ',jj:'ㅈ · ㅊ · ㅉ'}[k];
  S.push(info({prompt:'Soft · Breath · Tight',lines:[`${ser[0]} is SOFT: little air.`,`${ser[1]} is BREATH: a big puff of air.`,`${ser[2]} is TIGHT: squeezed throat, no air.`,'English speakers often hear them as the same sound. Your ears can learn the difference!'],big:ser.join(' '),bigCls:'c',btn:'NEXT'}));
  ser.forEach(c=>S.push(xCard(c)));
  S.push(airStep([[sy(ser[0],'ㅏ'),sy(ser[1],'ㅏ')],[sy(ser[0],'ㅗ'),sy(ser[1],'ㅗ')],[sy(ser[0],'ㅜ'),sy(ser[1],'ㅜ')]]));
  S.push(info({prompt:'English helper',lines:k==='kk'?['"sky" has a TIGHT k (like ㄲ).','"kite" has a BREATH K (like ㅋ).']:k==='tt'?['"sty" has a TIGHT t (like ㄸ).','"top" has a BREATH T (like ㅌ).']:k==='pp'?['"spy" has a TIGHT p (like ㅃ).','"pie" has a BREATH P (like ㅍ).']:['"cheese" has a BREATH ch (like ㅊ).','Say it tight and short for ㅉ.'],big:nm,bigCls:'c',btn:'NEXT'}));
  xSerHear(ser,8).forEach(x=>S.push(x));
  [0,1,2].forEach(i=>S.push(xKindQ(xSyl(ser,pk(xV6)),i)));
  if(k==='jj'){[['사','싸'],['소','쏘'],['시','씨'],['수','쑤']].forEach(p=>S.push(xHear(p,Math.random()<.5?0:1)));
    S.push(xCard('ㅅ'),xCard('ㅆ'))}
  return S;
}

/* ---------- Street Reader: real signs, shops, stations and menus ---------- */
const XSG={
 dir:{board:'dir',place:'Station and street',words:[['출구','Exit','🚶'],['입구','Entrance','🚪','입꾸'],['화장실','Restroom','🚻'],['주차장','Parking lot','🅿️'],['안내','Information','ℹ️'],['비상구','Emergency exit','🆘'],['엘리베이터','Elevator','🛗'],['계단','Stairs','🪜'],['매표소','Ticket office','🎫'],['버스','Bus','🚌'],['지하철','Subway','🚇'],['공항','Airport','✈️']]},
 shop:{board:'shop',place:'Shopping street',words:[['약국','Pharmacy','💊','약꾹'],['편의점','Convenience store','🏪'],['카페','Cafe','☕'],['식당','Restaurant','🍽️','식땅'],['은행','Bank','🏦'],['병원','Hospital','🏥'],['시장','Market','🧺'],['서점','Bookstore','📚'],['미용실','Hair salon','💇'],['빵집','Bakery','🥐','빵찝'],['우체국','Post office','📮'],['호텔','Hotel','🏨']]},
 sub:{board:'sub',place:'Subway map',words:[['서울역','Seoul Station','🚉','서울력'],['홍대입구','Hongdae Station','🎸','홍대입꾸'],['강남','Gangnam','🏙️'],['시청','City Hall','🏛️'],['명동','Myeongdong','🛍️'],['신촌','Sinchon','🎓'],['이태원','Itaewon','🌍'],['잠실','Jamsil','🎡'],['종로','Jongno','🔔','종노'],['동대문','Dongdaemun','👗'],['남산','Namsan','🗼'],['광화문','Gwanghwamun','🏯']]},
 menu:{board:'menu',place:'Restaurant menu board',words:[['김밥','Gimbap','🍙','김빱'],['비빔밥','Bibimbap','🍚','비빔빱'],['라면','Ramyeon','🍜'],['떡볶이','Tteokbokki','🌶️','떡뽀끼'],['불고기','Bulgogi','🥩'],['냉면','Cold noodles','🍜'],['김치찌개','Kimchi stew','🍲'],['삼겹살','Pork belly','🥓','삼겹쌀'],['치킨','Fried chicken','🍗'],['커피','Coffee','☕'],['만두','Dumplings','🥟'],['주스','Juice','🧃']]}
};
Object.values(XSG).forEach(g=>g.words.forEach(w=>{if(!KW[w[0]])KW[w[0]]=[w[1],w[2],w[3]||w[0]]}));
const xSpoken=w=>(KW[w]&&KW[w][2])||w;
function xReveal(w,board){const m=KW[w];return {t:'reveal',word:w,meaning:m[0],icon:m[1],spoken:xSpoken(w),board,targets:letters(w)}}
function xScene(g,w){const pool=g.words.map(x=>x[0]).filter(x=>x!==w),o=sh([w,...sh(pool).slice(0,2)]);
  return {t:'scene',place:g.place,npc:`Find the sign for "${KW[w][0]}".`,answer:w,options:o,board:g.board,targets:letters(w),hint:`Read each sign slowly: ${o.map(x=>x+' = '+romOf(x)).join(', ')}.`,expl:`${w} (${romOf(w)}) means "${KW[w][0]}".`}}
function xMean(g,w,listen){const pool=g.words.map(x=>KW[x[0]][0]).filter(x=>x!==KW[w][0]);
  return {t:'pick',prompt:listen?'Listen and read. What does it mean?':'What does this sign mean?',big:w,bigCls:'s',board:g.board,audio:xSpoken(w),say:xSpoken(w),answer:KW[w][0],options:opts(KW[w][0],pool,3),optCls:'txt',cols1:1,targets:letters(w),hint:`${w} = ${romOf(w)}`,expl:`${w} (${romOf(w)}) = ${KW[w][0]}`}}
function xRev(g,w){const pool=g.words.map(x=>x[0]).filter(x=>x!==w);
  return {t:'pick',prompt:`Which word means "${KW[w][0]}"?`,answer:w,options:opts(w,pool,3),optCls:'s',cols1:w.length>3?1:0,say:xSpoken(w),targets:letters(w),hint:`${KW[w][0]} = ${w} (${romOf(w)})`,expl:`${w} (${romOf(w)}) = ${KW[w][0]}`}}
function genSigns(L){
  const S=[],k=L.sign;
  if(k==='chal'){
    S.push(info({prompt:'Street Reader Challenge',lines:['Signs, shops, stations and menus all mixed up.','No timer. No hearts. Take your time!'],big:'★',btn:'START'}));
    Object.values(XSG).forEach(g=>{const ws=sh(g.words.map(x=>x[0]));S.push(xScene(g,ws[0]),xMean(g,ws[1],1),xRev(g,ws[2]),xScene(g,ws[3]))});
    return S}
  const g=XSG[k],ws=sh(g.words.map(x=>x[0]));
  const intro={dir:['Signs in stations and buildings use short words.','Read the sign first. Then tap to check.'],shop:['Shop signs tell you what is inside.','Many end with 점, 집, 국 or 원 (store, house, office).'],sub:['Station names are written on every platform.','Some are read a little differently than they are written.'],menu:['A menu board is full of food words.','Some sound different when you say them: 김밥 [김빱].']}[k];
  S.push(info({prompt:{dir:'Signs You Need',shop:'Shop Signs',sub:'Subway Stations',menu:'Menu Board'}[k],lines:intro,big:ws[0],bigCls:'s',board:g.board,btn:'START'}));
  ws.slice(0,4).forEach(w=>S.push(xReveal(w,g.board)));
  ws.slice(4,8).forEach(w=>S.push(xScene(g,w)));
  ws.slice(0,3).forEach(w=>S.push(xMean(g,w,1)));
  ws.slice(8,10).forEach(w=>S.push(xRev(g,w)));
  return S;
}

/* ---------- Travel Reader: read the words of Seoul and Jeju before you go ---------- */
const xPure=w=>/^[가-힣]+$/.test(w);
const xTravelLv=m=>{try{return (m==='jeju'?MODES.realjeju:MODES.real).levels}catch(e){return []}};
function xTravelWords(m,idx){const lv=xTravelLv(m),o=[];idx.forEach(i=>{const st=lv[i];if(!st)return;st.words.filter(w=>xPure(w.k)).forEach(w=>o.push({k:w.k,m:w.m,st:st.name}))});return o}
const xTIcon=m=>m==='jeju'?'🌴':'🏙️';
function xTReveal(w,m){return {t:'reveal',word:w.k,meaning:w.m,icon:xTIcon(m),spoken:w.k,targets:letters(w.k)}}
function xTMean(w,pool){return {t:'pick',prompt:'Listen and read. What does it mean?',big:w.k,bigCls:'s',audio:w.k,say:w.k,answer:w.m,options:opts(w.m,pool.filter(x=>x!==w.m),3),optCls:'txt',cols1:1,targets:letters(w.k),hint:`${w.k} = ${romOf(w.k)}`,expl:`${w.k} (${romOf(w.k)}) = ${w.m}`}}
function xTRev(w,pool){return {t:'pick',prompt:`Which word means "${w.m}"?`,answer:w.k,options:opts(w.k,pool.filter(x=>x!==w.k),3),optCls:'s',cols1:w.k.length>3?1:0,say:w.k,targets:letters(w.k),hint:`${w.m} = ${w.k} (${romOf(w.k)})`,expl:`${w.k} (${romOf(w.k)}) = ${w.m}`}}
function genTravel(L){
  const S=[];
  if(L.range==='chal'){
    const a=xTravelWords('real',[...Array(13).keys()]),b=xTravelWords('jeju',[...Array(8).keys()]);
    S.push(info({prompt:'Travel Reader Challenge',lines:['Words from Seoul and Jeju, all mixed.','No timer. No hearts!'],big:'★',btn:'START'}));
    const pa=a.map(x=>x.m),pb=b.map(x=>x.m),ka=a.map(x=>x.k),kb=b.map(x=>x.k);
    sh(a).slice(0,3).forEach(w=>S.push(xTReveal(w,'real')));sh(b).slice(0,3).forEach(w=>S.push(xTReveal(w,'jeju')));
    sh(a).slice(0,4).forEach(w=>S.push(xTMean(w,pa)));sh(b).slice(0,4).forEach(w=>S.push(xTMean(w,pb)));
    sh(a).slice(0,2).forEach(w=>S.push(xTRev(w,a.map(x=>x.k))));sh(b).slice(0,2).forEach(w=>S.push(xTRev(w,b.map(x=>x.k))));
    return S}
  const lv=xTravelLv(L.mode),stops=L.range.map(i=>lv[i]).filter(Boolean);
  S.push(info({prompt:L.mode==='jeju'?'Read before you go: Jeju':'Read before you go: Seoul',lines:stops.map(s=>`${s.name} · ${s.en||s.place||''}`),big:xTIcon(L.mode),btn:'START'}));
  const pool=xTravelWords(L.mode,L.range),pm=pool.map(x=>x.m),pk2=pool.map(x=>x.k);
  stops.forEach(st=>{const ws=sh(st.words.filter(w=>xPure(w.k)).map(w=>({k:w.k,m:w.m})));
    S.push(info({prompt:`${st.name}`,lines:[`Words from this stop.`],big:st.name,bigCls:'s',btn:'NEXT'}));
    ws.slice(0,2).forEach(w=>S.push(xTReveal(w,L.mode)));ws.slice(2,4).forEach(w=>S.push(xTMean(w,pm)))});
  sh(pool).slice(0,4).forEach(w=>S.push(xTRev(w,pk2)));
  return S;
}

/* ---------- My Name in Hangul ---------- */
const XNAMES={james:'제임스',john:'존',michael:'마이클',david:'데이비드',daniel:'대니얼',chris:'크리스',mark:'마크',paul:'폴',peter:'피터',tom:'톰',ben:'벤',sam:'샘',max:'맥스',jack:'잭',jake:'제이크',alex:'알렉스',andrew:'앤드루',anthony:'앤서니',kevin:'케빈',brian:'브라이언',eric:'에릭',ryan:'라이언',jason:'제이슨',justin:'저스틴',adam:'애덤',luke:'루크',matt:'맷',nick:'닉',joe:'조',josh:'조시',henry:'헨리',harry:'해리',oliver:'올리버',noah:'노아',ethan:'이든',liam:'리암',lucas:'루카스',leo:'레오',robert:'로버트',william:'윌리엄',steve:'스티브',tim:'팀',george:'조지',charlie:'찰리',mary:'메리',anna:'안나',emma:'엠마',emily:'에밀리',sarah:'세라',sara:'사라',sophia:'소피아',sophie:'소피',olivia:'올리비아',mia:'미아',amy:'에이미',lisa:'리사',laura:'로라',julia:'줄리아',julie:'줄리',jessica:'제시카',jennifer:'제니퍼',jenny:'제니',lucy:'루시',kate:'케이트',katie:'케이티',rachel:'레이철',rebecca:'레베카',hannah:'해나',grace:'그레이스',chloe:'클로이',lily:'릴리',ella:'엘라',alice:'앨리스',maria:'마리아',nina:'니나',tina:'티나',susan:'수전',linda:'린다',karen:'카렌',nancy:'낸시',helen:'헬렌',jane:'제인',anne:'앤',zoe:'조이',maya:'마야',eva:'에바',ashley:'애슐리',megan:'메건',mike:'마이크',dan:'댄',ian:'이언',kim:'킴',lee:'리',smith:'스미스',brown:'브라운',johnson:'존슨',wilson:'윌슨',taylor:'테일러',davis:'데이비스',miller:'밀러',anderson:'앤더슨',thomas:'토머스',moore:'무어'};
function xRule(name){
  const V='aeiouy',pat=[['eigh','ㅔㅣ'],['igh','ㅏㅣ'],['yeo','ㅕ'],['eo','ㅓ'],['eu','ㅡ'],['ae','ㅐ'],['oo','ㅜ'],['ee','ㅣ'],['ea','ㅣ'],['ie','ㅣ'],['ai','ㅔㅣ'],['ay','ㅔㅣ'],['ou','ㅏㅜ'],['ow','ㅏㅜ'],['oa','ㅗ'],['au','ㅗ'],['aw','ㅗ'],['oi','ㅗㅣ'],['oy','ㅗㅣ'],['ei','ㅔㅣ'],['ey','ㅣ'],['ya','ㅑ'],['yu','ㅠ'],['yo','ㅛ'],['ye','ㅖ'],['wa','ㅘ'],['wo','ㅝ'],['wi','ㅟ'],['we','ㅞ'],['sh',['ㅅ','sh']],['ch','ㅊ'],['th','ㅅ'],['ph','ㅍ'],['ck','˙ㄱ'],['ng','ㅇ'],['gh','']];
  const sing={b:'ㅂ',c:'ㅋ',d:'ㄷ',f:'ㅍ',g:'ㄱ',h:'ㅎ',j:'ㅈ',k:'ㅋ',l:'ㄹ',m:'ㅁ',n:'ㄴ',p:'ㅍ',q:'ㅋ',r:'ㄹ',s:'ㅅ',t:'ㅌ',v:'ㅂ',w:'ㅜ',x:['˙ㄱ','ㅅ'],z:'ㅈ'};
  const out=[];
  name=name.toLowerCase().replace(/[^a-z]/g,'');
  name=name.replace(/([aiou])([bcdfghjklmnpqrstvwxz])e$/,(m,a,c)=>({a:'ay',i:'igh',o:'oa',u:'oo'}[a])+c).replace(/e([bcdfghjklmnpqrstvwxz])e$/,'ee$1');
  const isV=c=>c&&V.includes(c);
  let i=0,glide=false;
  while(i<name.length){
    const rest=name.slice(i);let hit=null;
    for(const [p,r] of pat){if(rest.startsWith(p)){hit=[p,r];break}}
    if(hit){i+=hit[0].length;const r=hit[1];if(Array.isArray(r)){out.push(r[0]);glide=true}else if(r){if(r[0]==='˙')out.push(r);else out.push(...r)}continue}
    const c=rest[0],n=rest[1],n2=rest[2];
    if(/[aeiou]/.test(c)){
      const closed=n&&!isV(n)&&(!n2||!isV(n2));
      let v;
      if(/^[aeiou]r/.test(rest)&&!isV(n2)){out.push({a:'ㅏ',e:'ㅓ',i:'ㅓ',o:'ㅗ',u:'ㅓ'}[c]);i+=2;glide=false;continue}
      if(glide){v={a:'ㅑ',e:'ㅖ',i:'ㅣ',o:'ㅛ',u:'ㅠ'}[c]}
      else v={a:closed?'ㅐ':'ㅏ',e:'ㅔ',i:'ㅣ',o:'ㅗ',u:closed?'ㅓ':'ㅜ'}[c];
      glide=false;out.push(v);i++;continue}
    if(c==='y'){out.push('ㅣ');i++;continue}
    glide=false;
    if(n===c&&'tpdbgfsckvzjhrx'.includes(c)){i++;continue}
    if(c==='c'&&'eiy'.includes(n||'')){out.push('ㅅ');i++;continue}
    const m=sing[c];if(m!==undefined){Array.isArray(m)?out.push(...m):out.push(m)}
    i++;
  }
  /* assemble jamo into syllables */
  const isVo=x=>/[ㅏ-ㅣ]/.test(x),sl=[];
  for(let k=0;k<out.length;k++){
    let c=out[k],pref=false;if(c==='sh')continue;if(c[0]==='˙'){c=c[1];pref=true}
    if(isVo(c)){sl.push({c:'ㅇ',v:c,j:''});continue}
    const nx=out[k+1];
    if(nx&&isVo(nx)){sl.push({c,v:nx,j:''});k++;continue}
    const prev=sl[sl.length-1];
    if(prev&&!prev.j&&('ㄴㄹㅁㅇ'.includes(c)||(pref&&prev.v)||((c==='ㄱ'||c==='ㅂ')&&nx==='ㅅ'))){prev.j=c;continue}
    sl.push({c,v:'ㅡ',j:''});
  }
  return sl.map(s=>sy(s.c,s.v,s.j)).join('');
}
function xToKo(en){
  const t=en.trim();if(!t)return '';
  if(/[ㄱ-ㅣ가-힣]/.test(t))return t.replace(/[^ㄱ-ㅣ가-힣\s]/g,'');
  return t.split(/\s+/).map(w=>{const k=w.toLowerCase().replace(/[^a-z]/g,'');return XNAMES[k]||xRule(k)}).join(' ');
}
function genNameLesson(L){
  const S=[],syls=[...L.ko].filter(ch=>dc(ch).length>1);
  S.push(info({prompt:'Write My Name',lines:['Your name is made of syllable blocks.','Listen, then build each block.'],big:L.ko,bigCls:'s',audio:L.ko.replace(/\s/g,''),btn:'START'}));
  syls.forEach(ch=>{const p=dc(ch),c=p[0],v=p[1],j=p[2]||'';
    S.push(info({prompt:`Block ${ch}`,lines:[`${ch} = ${p.join(' + ')}`,`It sounds like "${romS(ch)}".`],big:ch,bigCls:'s',audio:ch,btn:'NEXT'}));
    const o={prompt:`Listen and build ${ch}.`,audio:ch,trayC:opts(c,ALLC,5),trayV:opts(v,ALLV,5)};
    if(j)o.trayJ=opts(j,JONG.filter(Boolean),5);
    S.push(build(c,v,j,'listen',o))});
  S.push(info({prompt:'You wrote your name!',lines:['잘했어요! You can read and write it now.'],big:L.ko,bigCls:'s',btn:'FINISH'}));
  return S;
}
const xEsc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function nameModal(html){const m=$('#hqmodal');m.innerHTML=`<div class="mbox">${html}</div>`;m.classList.add('on');return m}
function openName(){
  const cur=DB.name;
  nameModal(`<b>MY NAME IN HANGUL</b><p class="nmp">Type your name in English. The game suggests a Hangul spelling.</p><input id="nmin" class="nmin" maxlength="24" placeholder="e.g. Sarah"><button class="btn small" id="nmgo">MAKE MY NAME</button><div id="nmres"></div><button class="btn small navy" id="mclose">CLOSE</button>`);
  $('#mclose').onclick=()=>$('#hqmodal').classList.remove('on');
  $('#nmin').value=cur?cur.en:'';
  const show=ko=>{const r=$('#nmres');if(!ko){r.innerHTML='';return}
    r.innerHTML=`<div class="nmko">${ko}</div><small class="nmsm">${[...ko].map(c=>romS(c)).join(' · ')}</small><p class="nmp">This is a common spelling. Other spellings exist. You can edit it:</p><input id="nmed" class="nmin" maxlength="12" value="${ko}"><div class="nmbt"><button class="btn small navy" id="nml">♪ LISTEN</button><button class="btn small" id="nmw">WRITE IT ▶</button><button class="btn small" id="nmc">STAMP CARD</button></div>`;
    const get=()=>{const v=$('#nmed').value.replace(/[^가-힣\s]/g,'').trim();DB.name={en:$('#nmin').value.trim(),ko:v||ko};save();return DB.name.ko};
    $('#nml').onclick=()=>{loadVoices().then(ok=>{HQ.ko=ok;if(!say(get().replace(/\s/g,'')))lavMsg('Korean voice not available.')})};
    $('#nmw').onclick=()=>{const k=get();if(![...k].some(c=>dc(c).length>1)){lavMsg('Use complete Hangul blocks.');return}$('#hqmodal').classList.remove('on');startLesson(null,null,[],{id:'NAME',title:'Write my name',name:1,ko:k})};
    $('#nmc').onclick=()=>nameCard(get());
  };
  $('#nmgo').onclick=()=>{const v=xToKo($('#nmin').value);if(!v){lavMsg('Type a name first.');return}show(v)};
  if(cur)show(cur.ko);
}
function nameCard(ko){
  const en=(DB.name&&DB.name.en)||'',d=new Date(),ds=`${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`;
  const chars=[...ko.replace(/\s/g,'')],seal=chars.length<=2?chars:chars.slice(0,4);
  nameModal(`<div class="hqstamp"><div class="stt">MY HANGUL NAME</div><div class="stseal n${seal.length}">${seal.map(c=>`<i>${c}</i>`).join('')}</div><div class="stko">${ko}</div><div class="strm">${[...ko].filter(c=>dc(c).length>1).map(romS).join(' · ')}</div>${en?`<div class="stsm">${xEsc(en)}</div>`:""}<div class="stsm">${ds}</div></div><div class="nmbt"><button class="btn small navy" id="stsave">SAVE IMAGE</button><button class="btn small navy" id="stl">♪ LISTEN</button><button class="btn small" id="mclose">CLOSE</button></div>`);
  $('#mclose').onclick=()=>$('#hqmodal').classList.remove('on');
  $('#stl').onclick=()=>{loadVoices().then(ok=>{HQ.ko=ok;if(!say(ko.replace(/\s/g,'')))lavMsg('Korean voice not available.')})};
  $('#stsave').onclick=()=>{
    const W2=720,H2=900,cv=document.createElement('canvas');cv.width=W2;cv.height=H2;const g=cv.getContext('2d');
    const ff=getComputedStyle($('.hqstamp .stko')).fontFamily;
    g.fillStyle='#fff3d9';g.fillRect(0,0,W2,H2);g.strokeStyle='#1d3a6a';g.lineWidth=12;g.strokeRect(18,18,W2-36,H2-36);
    g.fillStyle='#1d3a6a';g.textAlign='center';g.font=`bold 36px ${ff}`;g.fillText('MY HANGUL NAME',W2/2,100);
    g.fillStyle='#c8302e';const S=300,x0=(W2-S)/2,y0=150;g.fillRect(x0,y0,S,S);g.fillStyle='#fff3d9';g.font=`bold ${seal.length>2?120:170}px ${ff}`;g.textBaseline='middle';
    if(seal.length<=2)seal.forEach((c,i)=>g.fillText(c,x0+S*(i+.5)/seal.length,y0+S/2+6));
    else seal.forEach((c,i)=>g.fillText(c,x0+S*((i%2)+.5)/2,y0+S*(Math.floor(i/2)+.5)/2+6));
    g.fillStyle='#1d3a6a';g.textBaseline='alphabetic';g.font=`bold 120px ${ff}`;g.fillText(ko,W2/2,680);
    g.font=`bold 40px ${ff}`;g.fillText([...ko].filter(c=>dc(c).length>1).map(romS).join(' · '),W2/2,750);
    g.font=`28px ${ff}`;g.fillText(`${en}  ${ds}`,W2/2,820);
    cv.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='my-hangul-name.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)})};
}

/* ---------- Practice Room: endless, replayable practice from what you already know ---------- */
function xKnownJamo(){return {c:ALLC.filter(xSeen),v:ALLV.filter(xSeen)}}
function xKnownWords(){return Object.keys(W).filter(w=>letters(w).every(xSeen))}
function xKnownSigns(){const o=[];Object.values(XSG).forEach(g=>g.words.forEach(w=>{if(letters(w[0]).every(xSeen))o.push({g,w:w[0]})}));return o}
function xSeries(){return Object.values(xSer).filter(s=>s.every(xSeen))}
function pSound(){const ss=xSeries(),S=[];if(!ss.length)return S;
  for(let i=0;i<12;i++){const ser=pk(ss),v=pk(xV6.filter(x=>xSeen(x)).length?xV6.filter(x=>xSeen(x)):xV6),set=xSyl(ser,v);S.push(i%4===3?xKindQ(set,pk([0,1,2])):xHear(set,pk([0,1,2])))}return S}
function pVowel(){if(!['ㅓ','ㅗ','ㅜ','ㅡ'].every(xSeen))return [];return xVowelPairs(12)}
function pWord(){const ws=sh(xKnownWords());if(ws.length<6)return [];const kj=xKnownJamo(),pool=sylPool(kj.c.length>1?kj.c:CB,kj.v.filter(v=>V6.includes(v))).map(p=>sy(p[0],p[1])),S=[];
  ws.slice(0,3).forEach(w=>S.push(revealW(w)));ws.slice(3,9).forEach(w=>S.push(wordR(w)));ws.slice(9,12).forEach(w=>S.push(wordB(w,pool)));return S}
function pSign(){const a=sh(xKnownSigns());if(a.length<5)return [];const S=[];
  a.slice(0,4).forEach(x=>S.push(xReveal(x.w,x.g.board)));a.slice(4,8).forEach(x=>S.push(xScene(x.g,x.w)));a.slice(0,4).forEach(x=>S.push(xMean(x.g,x.w,1)));return S}
function pBuild(){const kj=xKnownJamo(),C=kj.c.filter(c=>c!=='ㅇ'),V=kj.v.filter(v=>V6.includes(v)||['ㅑ','ㅕ','ㅛ','ㅠ'].includes(v));if(C.length<3||V.length<3)return [];
  const S=[];for(let i=0;i<12;i++){const c=pk(C),v=pk(V),m=i%4;
    if(m===0)S.push(build(c,v,'','listen',{prompt:'Listen and build the syllable.',audio:sy(c,v),trayC:opts(c,C,5),trayV:opts(v,V,5)}));
    else if(m===1)S.push(build(c,v,'','missV',{prompt:`Build ${sy(c,v)}.`,trayV:opts(v,V,3)}));
    else if(m===2)S.push(build(c,v,'','missC',{prompt:`Build ${sy(c,v)}.`,trayC:opts(c,C,3)}));
    else S.push(build(c,v,'','full',{prompt:`Build ${sy(c,v)}.`,trayC:opts(c,C,6),trayV:opts(v,V,6)}))}
  return S}
function pTravel(){const a=xTravelWords('real',[...Array(13).keys()]),b=xTravelWords('jeju',[...Array(8).keys()]);if(!a.length&&!b.length)return [];
  const all=a.concat(b),pm=all.map(x=>x.m),pkk=all.map(x=>x.k),S=[],w=sh(all);
  w.slice(0,3).forEach(x=>S.push(xTReveal(x,b.includes(x)?'jeju':'real')));w.slice(3,9).forEach(x=>S.push(xTMean(x,pm)));w.slice(9,13).forEach(x=>S.push(xTRev(x,pkk)));return S}
const XPRAC={
 sound:{t:'Sound Match',d:'Soft, breath or tight? Train your ears.',g:pSound,need:'Learn ㄲ ㄸ ㅃ ㅆ ㅉ (Double Trouble) first.'},
 vowel:{t:'Vowel Shapes',d:'ㅓ vs ㅗ and ㅡ vs ㅜ.',g:pVowel,need:'Learn ㅓ ㅗ ㅜ ㅡ first.'},
 word:{t:'Word Reader',d:'Read real words you can already decode.',g:pWord,need:'Learn a few more letters first.'},
 sign:{t:'Sign Reader',d:'Signs, shops, stations and menus.',g:pSign,need:'Learn more letters and bottom blocks first.'},
 build:{t:'Syllable Builder',d:'Build blocks from letters.',g:pBuild,need:'Learn a few more letters first.'},
 travel:{t:'Travel Words',d:'Seoul and Jeju words, read in Hangul.',g:pTravel,need:'Travel data is not ready.'}
};
function genPractice(L){
  if(L.prac==='mix'){const S=[];
    [pSound,pVowel,pWord,pSign,pBuild,pTravel].forEach(f=>{const a=f();if(a.length)S.push(...sh(a).slice(0,4))});return sh(S).slice(0,20)}
  return XPRAC[L.prac].g();
}
function openPractice(){
  const m=$('#hqmodal');m.innerHTML=`<div class="mbox"><b>PRACTICE ROOM</b><div class="ml"></div><button class="btn small navy" id="mclose">CLOSE</button></div>`;
  const list=m.querySelector('.ml'),add=(key,title,desc,n)=>{const ok=n>0,b=document.createElement('button');b.className='ml1'+(ok?'':' lock');
    b.innerHTML=`<span>♪</span><em>${title}<small class="pd">${ok?desc:XPRAC[key]?XPRAC[key].need:'Learn more letters first.'}</small></em><i>${ok?'▶':'LOCK'}</i>`;
    b.onclick=()=>{if(!ok){lavMsg('Not unlocked yet.');return}m.classList.remove('on');startLesson(null,null,[],{id:'PRACTICE',title,prac:key})};list.appendChild(b)};
  Object.keys(XPRAC).forEach(k=>add(k,XPRAC[k].t,XPRAC[k].d,XPRAC[k].g().length));
  add('mix','Mixed Marathon','20 mixed questions from everything above.',['sound','vowel','word','sign','build','travel'].reduce((a,k)=>a+XPRAC[k].g().length,0));
  $('#mclose').onclick=()=>m.classList.remove('on');m.classList.add('on');
}
window.__hqTravel=(mode,i)=>{CS=STG;startLesson(null,null,[],{id:'TRAVEL',title:'Read before you go',prac:null,travel:1,mode,range:[i]})};

/* ---------- lesson end ---------- */
function stars(acc){return acc>=.95?3:acc>=.8?2:1}
function finishLesson(){
  hideNext();$('#hqmsg').textContent='';
  const L=LP.L,sc=LP.scored,acc=sc?LP.right/sc:1;
  const st=LP.si!=null&&!LP.review?CS[LP.si]:null;
  if(L.master&&!LP.review){
    const WT={jamo:.25,build:.2,final:.2,rule:.15,read:.2},NM={jamo:'Letters & sounds',build:'Syllable building',final:'Final consonants',rule:'Sound rules',read:'Reading real words'};
    const C=LP.cats||{};let tw=0,sw=0;const rows=[],weak=[];
    Object.keys(WT).forEach(k=>{const c=C[k];if(!c||!c[1]){return}const p=c[0]/c[1];tw+=WT[k];sw+=WT[k]*p;rows.push(`<p>${NM[k]}: ${Math.round(p*100)}%</p>`);if(p<.7)weak.push(NM[k])});
    const w=tw?sw/tw:1,pass=w>=.8&&!weak.length;
    const heard=canHear()?'':'<p>Listening: Not Assessed (no Korean voice on this device)</p>';
    if(!pass){
      body().innerHTML=`<div class="hqres"><b>ALMOST A MASTER!</b><div class="hqbig s">${Math.round(w*100)}%</div>${rows.join('')}${heard}<p>You need 80% overall and 70% in every area.${weak.length?'<br>Review: '+weak.join(', '):''}</p><div class="rbs"></div></div>`;
      addBtn('TRY AGAIN ▶',()=>startLesson(LP.si,LP.li));addBtn('REVIEW WEAK LETTERS',()=>go('hqbook',buildBook),'navy');addBtn('ROADMAP',()=>go('hq',buildHQ),'navy');lavSet('',false);msg('Practice a little more. 괜찮아요!');return}
    DB.s[L.id]={done:1,stars:stars(w),master:{pct:Math.round(w*100),at:Date.now()}};save();
    body().innerHTML=`<div class="hqres"><b>YOU COMPLETED HANGUL QUEST!</b><div class="hqbig s">${Math.round(w*100)}%</div><p>Letters discovered: ${Object.keys(DB.l).filter(k=>DB.l[k].seen).length}</p>${rows.join('')}${heard}<p>This course trains reading. It does not test your speaking or pronunciation.</p><div class="rbs"></div></div>`;
    addBtn('BONUS: STREET READER ▶',()=>startLesson(CS.findIndex(x=>x.id==='0-R'),0));addBtn('REVIEW WEAK LETTERS',()=>go('hqbook',buildBook),'navy');addBtn('TRY KOREAN QUEST ▶',()=>startPath('beginner'));addBtn('ROADMAP',()=>go('hq',buildHQ),'navy');lavSet('shine');msg('You can read Hangul now! 정말 잘했어요!');return}
  if(L.min&&acc<L.min&&!LP.review){
    body().innerHTML=`<div class="hqres"><b>ALMOST THERE!</b><div class="hqbig s">${LP.right}/${sc}</div><p>You need ${Math.round(L.min*100)}% on the first try.<br>Let's practice the tricky ones.</p><div class="rbs"></div></div>`;
    const fo=[...LP.wrongT].map(x=>x);
    addBtn('PRACTICE AGAIN ▶',()=>startLesson(LP.si,LP.li,fo));addBtn('ROADMAP',()=>go('hq',buildHQ),'navy');lavSet('',false);msg("You've got this! 괜찮아요!");return}
  if(LP.review){
    if(L.prac){DB.pc=(DB.pc||0)+1;save()}
    body().innerHTML=`<div class="hqres"><b>${L.name?'NAME WRITTEN!':L.id==='TRAVEL'?'READY TO GO!':L.prac?'PRACTICE DONE!':'REVIEW DONE!'}</b><div class="hqbig s">${L.name?L.ko:LP.right+'/'+sc}</div>${L.prac?`<p>Practice rounds finished: ${DB.pc}</p>`:''}<div class="rbs"></div></div>`;
    if(L.name)addBtn('SEE MY NAME CARD ▶',()=>go('hq',()=>{buildHQ();nameCard(L.ko)}));
    if(L.id==='TRAVEL')addBtn('BACK TO TRAVEL ▶',()=>go('map',()=>buildMap()));
    if(L.prac)addBtn('ONE MORE ROUND ▶',()=>startLesson(null,null,[],L));
    if(L.prac)addBtn('PRACTICE ROOM',()=>go('hq',()=>{buildHQ();openPractice()}),'navy');
    addBtn('MY HANGUL BOOK',()=>go('hqbook',buildBook));addBtn('ROADMAP',()=>go('hq',buildHQ),'navy');lavSet('shine');return}
  const s=L.tut?1:stars(acc),prev=DB.s[L.id]&&DB.s[L.id].stars||0;
  DB.s[L.id]={done:1,stars:Math.max(prev,s)};save();
  const cleared=stageDone(st),last=CS.indexOf(st)===CS.length-1,nextL=st.L[LP.li+1],nextS=CS[CS.indexOf(st)+1];
  const title=L.tut?'YOUR FIRST KOREAN SYLLABLE!':(cleared?`STAGE ${st.id} CLEAR!`:'LESSON CLEAR!');
  const txt=L.tut?'You just made 아!<br>Get ready to learn more Hangul.':`${L.title}<br>${'★'.repeat(s)}${'☆'.repeat(3-s)}${sc?` · ${LP.right}/${sc} on the first try`:''}<br>${CS===ES?'Sentences you can build are growing!':basicCount()+' / 24 basic letters collected'}`;
  body().innerHTML=`<div class="hqres"><b>${title}</b><div class="hqbig s">${L.tut?'아':'★'}</div><p>${txt}</p>${cleared&&nextS?`<p class="un">STAGE ${nextS.id} UNLOCKED!</p>`:''}<div class="rbs"></div></div>`;
  if(nextL)addBtn('NEXT LESSON ▶',()=>startLesson(LP.si,LP.li+1));
  else if(nextS)addBtn(`STAGE ${nextS.id} ▶`,()=>startLesson(LP.si+1,0));
  else if(last)CS===ES?addBtn('TRY TRAVEL MODE ▶',()=>startPath('travel')):addBtn('TRY KOREAN QUEST ▶',()=>startPath('beginner'));
  if(CS===ES&&last&&cleared)msg('You finished ELEMENTARY! 정말 잘했어요!');else if(L.master||(last&&cleared))msg('You can read Hangul now! 정말 잘했어요!');
  addBtn('ROADMAP',()=>go('hq',buildHQ),'navy');lavSet('shine');
}
function addBtn(t,fn,cls){const b=document.createElement('button');b.className='btn'+(cls?' '+cls:'');b.textContent=t;b.onclick=fn;$('.rbs').appendChild(b)}

/* ---------- roadmap / book ---------- */
function statusOf(i){const s=CS[i];if(!stageOpen(i))return 'LOCKED';if(stageDone(s))return 'CLEARED';return s.L.some(l=>lessonDone(l.id))?'IN PROGRESS':'AVAILABLE'}
function buildHQ(){
  const M=$('#hqmap');M.innerHTML='';
  CS.forEach((s,i)=>{const st=statusOf(i),d=s.L.filter(l=>lessonDone(l.id)).length,star=s.L.reduce((a,l)=>a+(DB.s[l.id]?DB.s[l.id].stars:0),0);
    const b=document.createElement('button');b.className='hqst '+st.replace(' ','').toLowerCase();b.style.animationDelay=i*70+'ms';
    b.innerHTML=`<div class="si">${s.ic}</div><div class="sx"><b>${s.id} ${s.name.toUpperCase()}</b><em>${st}</em><div class="pg"><i style="width:${d/s.L.length*100}%"></i></div><small>${d}/${s.L.length} lessons · ★ ${star}/${s.L.length*3}</small></div>${st==='LOCKED'?'<div class="lk">LOCK</div>':st==='CLEARED'?'<div class="ck">✔</div>':'<div class="ar">▶</div>'}`;
    b.onclick=()=>{if(st==='LOCKED'){lavMsg(`Clear stage ${CS[i-1].id} first!`);b.classList.remove('shk');void b.offsetWidth;b.classList.add('shk');return}openStage(i)};
    M.appendChild(b)});
  const E=CS===ES;M.classList.toggle('el',E);const hh=$('#s-hq .hqhead');hh.querySelector('h1').textContent=E?'ELEMENTARY':'HANGUL QUEST';hh.querySelector('.h2').textContent=E?'초급 · A1 · words, phrases & sentences':'한글 퀘스트 · learn to read Korean';$('#hqbookbtn').style.display=E?'none':'';
  if(E){const wp=document.createElement('button');wp.className='hqst';wp.innerHTML='<div class="si">단어</div><div class="sx"><b>WORDS & PHRASES</b><em>START HERE</em><small>Useful words and travel phrases (the former BEGINNER)</small></div>';wp.onclick=()=>window.__startWords&&window.__startWords();M.prepend(wp);$('#hqsum').textContent=`${ES.reduce((a,s)=>a+s.L.filter(l=>lessonDone(l.id)).length,0)} / ${ES.reduce((a,s)=>a+s.L.length,0)} lessons`;return}
  const nd=dueJamo().length,rb=document.createElement('button');rb.className='hqst';rb.innerHTML='<div class="si">↻</div><div class="sx"><b>DAILY REVIEW</b><em>'+(nd?nd+' LETTERS DUE':'ALL CAUGHT UP')+'</em><small>Weak letters first, then everything you learned</small></div><div class="ar">▶</div>';rb.onclick=startReview;M.appendChild(rb);
  [['🎧','PRACTICE ROOM','Endless sounds, words, signs and travel words',openPractice],['名','MY NAME CARD',DB.name?`Your name: ${DB.name.ko}`:'Write your name in Hangul and make a stamp card',openName]].forEach(([ic,t,d,fn])=>{const b=document.createElement('button');b.className='hqst';b.innerHTML=`<div class="si">${ic}</div><div class="sx"><b>${t}</b><small>${d}</small></div><div class="ar">▶</div>`;b.onclick=fn;M.appendChild(b)});
  $('#hqsum').textContent=`${basicCount()} / 24 basic letters`;
}
const lavMsg=t=>{const e=$('#hqtoast');e.textContent=t;e.classList.add('on');clearTimeout(lavMsg.t);lavMsg.t=setTimeout(()=>e.classList.remove('on'),1800)};
function openStage(i){
  const s=CS[i],m=$('#hqmodal');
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
  d.innerHTML=`<div class="dg t-${typ(ch)}">${ch}</div><div class="dx"><b>${CNAME[ch]||ch}</b><span>${typ(ch)==='c'?(RCD[ch]||RC[ch]):RV[ch]} · ${ex}</span>${SND[ch]?`<span>≈ ${SND[ch][0]}</span><span>👄 ${SND[ch][1]}</span>`:''}<span>${st} · ${n?Math.round(o.right/n*100)+'% correct':'no quiz yet'}</span><span>${dueLabel(ch)}</span>${confOf(ch).map(c=>'<span>Often mixed up: '+(c[0]==='sound'?'(sound) ':'(shape) ')+c[1]+' / '+c[2]+'</span>').join('')}<div class="rbs2"><button class="btn small navy" id="bkl">♪ LISTEN</button><button class="btn small" id="bkr">REVIEW</button></div></div>`;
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
window.buildHQ=()=>{CS=STG;buildHQ()};window.buildEL=()=>{CS=ES;buildHQ()};window.buildBook=buildBook;window.__hq={ES,setCS:x=>{CS=x},startReview,dueJamo,confTop,STG,get LP(){return LP},DB:()=>DB,genLesson,startLesson,sy,dc,letters,W,rec,lstate};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
