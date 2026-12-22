/* 녹음 음성 클립 (클로바 TTS 여성 음성). 서울 트래블의 여성 NPC 대사 61줄(assets/voice/f)과 남성 NPC 대사 37줄(assets/voice/m)만 있고, 나머지는 기존 브라우저 TTS로 재생한다.
   - 매칭: 문장부호·공백을 뺀 텍스트가 같을 때. 대화 화면에서는 "현재 NPC 대사"일 때만 쓰고(내 선택지는 TTS),
     미니게임에서는 NPC가 여성(clerk/vendor/cafe/bukchon/ranger/gangnam/friend)일 때만 쓴다.
   - 파일: assets/voice/f/NNN.mp3 (docs/서울_여성NPC_TTS_대사.md의 ID와 같음). 클립이 없거나 재생 실패하면 TTS로 되돌아간다. */
(function(){
'use strict';
const B=window.BUSAN;if(!B||!B.say)return;
const L=['어서 오세요!','뭐 필요하세요?','얼마 충전해 드릴까요?','교통카드 주세요.','만 원이요.','뭐 찾으세요?','만 원이에요.','팔천 원에 드릴게요.','엽서 하나 주세요.','오천 원이에요.','뭐 드릴까요?','따뜻한 걸로 드릴까요?','드시고 가세요?','커피 주세요.','아이스로 주세요.','가져갈게요.','한국은 처음이에요?','한옥이 어때요?','사진 찍으려고요?','한옥 사진을 찍어요.','꽃 사진을 찍어요.','편의점 쪽으로 쭉 가세요.','아니요. 가까워요.','이건 어떠세요?','파란색 티셔츠 주세요.','더 큰 사이즈 주세요.','편도예요, 왕복이에요?','여기서 기다려 주세요.','서울 전망이 어때요?','왕복 한 장 주세요.','어디서 만날까요?','몇 시에 만날까요?','뭐 할까요?','10번 출구에서 만나요!','일곱 시에 만나요!','어디에 계세요?','여기 맞아요?','맛있게 드세요!','벤치 옆에 있어요.','돗자리를 펴요.','치킨을 놓아요.','음료를 놓아요.','어디가 아프세요?','열도 있어요?','더 궁금한 게 있어요?','머리가 아파요.','배가 아파요.','목이 아파요.','다리가 아파요.','열이 있어요.','기침이 나요.','콧물이 나요.','어지러워요.','뭘 잃어버렸어요?','무슨 색이에요?','이 지갑이에요?','여기 있어요.','흰색 휴대폰을 찾아 주세요.','갈색 지갑을 찾아 주세요.','검은색 지갑을 찾아 주세요.','제 여권을 찾고 있어요.'];
const LM=['몇 분이세요?','뭐 드시겠어요?','맵게 해 드릴까요?','비빔밥 하나 주세요.','물 주세요.','몇 장 드릴까요?','표 여기 있습니다.','뭐 찾으세요?','두 장 주세요.','화장실이 어디예요?','뭐 드릴까요?','떡볶이도 드릴까요?','계산해 드릴게요.','김밥 두 줄 주세요.','어묵 하나 주세요.','카드로 계산할게요.','어디 찾으세요?','안내판을 보세요.','여기 안내판에 있어요.','도서관을 찾으세요.','도서관은 몇 층이에요?','어디에 가세요?','홍대행 버스예요.','네, 홍대에 가요.','이 버스 홍대에 가요?','안 맵게 해 주세요.','고기 빼 주세요.','혹시 알레르기 있어요?','네, 우유가 들어 있어요.','여기에 우유가 들어 있어요?','무슨 일이에요?','지금 어디에 있어요?','구급차가 필요해요?','경찰을 불러 주세요.','구급차를 불러 주세요.','관광 안내가 필요해요.','불이 났어요.'];
const norm=s=>String(s||'').replace(/[\s.,!?~]/g,'');
const CLIP={},CLIPM={};L.forEach((t,i)=>{CLIP[norm(t)]='assets/voice/f/'+String(i+1).padStart(3,'0')+'.mp3'});LM.forEach((t,i)=>{CLIPM[norm(t)]='assets/voice/m/'+String(i+1).padStart(3,'0')+'.mp3'});
const FEMALE=new Set(['clerk','vendor','cafe','bukchon','ranger','gangnam','friend']),MALE=new Set(['cook','guard','barista','driver']);
let miniNpc=null,au=null;
const origMini=B.miniOnly;
if(origMini)B.miniOnly=function(stage,cb){const m=/npc-(\w+)/.exec((stage&&stage.npcImg)||'');miniNpc=m?m[1]:null;return origMini.apply(this,arguments)};
function ctxNpc(){
  if(typeof curMode==='undefined'||curMode!=='real')return null; // 서울 트래블만
  if(screen==='talk'&&typeof T!=='undefined'&&T&&T.st)return{npc:T.st.npc,cur:(T.st.turns[T.i]||{npc:{}}).npc.ko};
  if(screen==='bz')return{npc:miniNpc,cur:null};
  return null;
}
function play(text,slow){
  const c=ctxNpc();if(!c)return false;const map=FEMALE.has(c.npc)?CLIP:MALE.has(c.npc)?CLIPM:null;if(!map)return false;
  const k=norm(text),f=map[k];if(!f)return false;
  if(c.cur!=null&&norm(c.cur)!==k)return false; // 대화 화면에서 플레이어 선택지는 TTS
  try{
    if(au){au.pause();au=null}
    try{speechSynthesis.cancel()}catch(e){}
    const a=new Audio(f);a.playbackRate=slow?0.75:1;a.onerror=()=>{if(au===a){au=null;origSay.call(B,text,slow,true)}};au=a;
    const p=a.play();if(p&&p.catch)p.catch(()=>{if(au===a){au=null;origSay.call(B,text,slow,true)}});
    return true;
  }catch(e){return false}
}
const origSay=B.say;
B.say=function(text,slow,raw){if(!raw&&play(text,slow))return;return origSay.apply(this,arguments)};
const origHush=B.hush;B.hush=function(){if(au){au.pause();au=null}return origHush&&origHush.apply(this,arguments)};
if(typeof window.speak==='function'){const os=window.speak;window.speak=function(t){if(play(t,false))return;return os.apply(this,arguments)}}
window.VOICECLIPS={CLIP,CLIPM,norm,play};
})();
