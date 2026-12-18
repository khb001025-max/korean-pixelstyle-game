
/* ---------- multiple choice (3 look-alike options for the lowest falling card) ---------- */
let ALLW=null;
function allWords(){
  if(ALLW)return ALLW;const seen=new Set();ALLW=[];
  Object.values(MODES).forEach(m=>m.levels.forEach(l=>(l.words||[]).forEach(w=>{if(w&&w.m&&!seen.has(w.k+'|'+w.m)){seen.add(w.k+'|'+w.m);ALLW.push(w)}})));
  return ALLW;
}
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
/* hand-made "easy to confuse" groups: words in the same group get a big similarity bonus */
const GROUPS=[
 'hello|thank you|thanks|sorry|goodbye|welcome|please|excuse me|good morning|good night|nice to meet you|congratulations|cheers|bon appetit|good luck|i am sorry|i m sorry|see you|bye|pardon',
 'yes|no|maybe|ok|okay|sure|of course|i do not know|i dont know|really|right|wrong|good|bad',
 'mother|father|mom|dad|sister|brother|older sister|older brother|younger sister|younger brother|grandmother|grandfather|aunt|uncle|son|daughter|baby|husband|wife|parents|family|cousin',
 'friend|person|people|teacher|student|doctor|nurse|driver|boss|neighbor|boy|girl|man|woman|child|adult|guest|customer|staff|police|police officer|chef|owner',
 'school|hospital|bank|shop|store|market|restaurant|cafe|hotel|library|park|station|airport|post office|pharmacy|company|office|church|museum|theater|supermarket|convenience store|salon',
 'bus|subway|train|taxi|plane|airplane|car|bicycle|bike|ship|boat|ferry|ticket|road|bridge|station|stop|bus stop|parking lot',
 'rice|bread|noodles|soup|meat|beef|pork|chicken|fish|egg|kimchi|salad|vegetable|fruit|apple|banana|grape|orange|tangerine|strawberry|watermelon|pear|peach|snack|dessert|cake|ice cream|cookie',
 'water|tea|coffee|juice|milk|beer|wine|soju|soda|cola|alcohol|americano|latte|iced americano|tangerine juice',
 'today|tomorrow|yesterday|now|later|morning|afternoon|evening|night|day|week|month|year|time|hour|minute|always|sometimes|never|often|soon|early|late|weekend',
 'one|two|three|four|five|six|seven|eight|nine|ten|hundred|thousand|ten thousand|zero|first|second|third|half|many|few|all|some',
 'red|blue|yellow|green|white|black|pink|purple|orange|brown|gray|grey|color',
 'head|face|eye|eyes|nose|mouth|ear|ears|hand|hands|foot|feet|arm|leg|body|hair|teeth|tooth|stomach|back|heart',
 'big|small|long|short|tall|high|low|many|few|heavy|light|fast|slow|new|old|young|hot|cold|warm|cool|cheap|expensive|near|far|wide|narrow',
 'eat|drink|cook|taste|bite|swallow|be full|be hungry',
 'go|come|walk|run|arrive|leave|return|enter|exit|go in|go out|go up|go down|climb|get off|get on|ride|pass',
 'see|look|watch|listen|hear|look at|show|find|search',
 'speak|say|talk|tell|ask|answer|call|shout|explain|reply|greet',
 'buy|sell|pay|give|take|receive|borrow|lend|rent|order|bring|send',
 'open|close|turn on|turn off|push|pull|put|hold|carry|throw|cut|wash|clean',
 'sit|stand|sleep|wake up|rest|lie down|stay|wait|live',
 'study|learn|teach|read|write|draw|remember|forget|know|understand|think',
 'work|play|do|make|use|meet|start|finish|begin|end|try|like to|want|need|can',
 'love|like|hate|happy|sad|angry|tired|sleepy|hungry|full|thirsty|sick|fun|funny|boring|scared|lonely|excited|surprised|worried',
 'sun|moon|star|sky|cloud|rain|snow|wind|fog|weather|spring|summer|autumn|fall|winter|sea|ocean|mountain|river|lake|beach|island|tree|flower|forest',
 'dog|cat|puppy|kitten|bird|fish|horse|cow|pig|rabbit|tiger|bear|mouse|animal|seagull|dolphin|wolf|fox',
 'phone|computer|tv|television|camera|radio|bag|umbrella|key|watch|glasses|hat|shoes|clothes|shirt|pants|skirt|dress|jacket|socks|coat|money|card|passport|wallet',
 'left|right|front|back|up|down|inside|outside|straight|next to|east|west|south|north',
 'here|there|over there|where|nearby|around',
 'what|who|when|where|why|how|which|how much|how many|what time',
 'beach|sunset|sunrise|wave|waves|sand|sea|sail|port|harbor|lighthouse|pier'
].map(g=>new Set(g.split('|')));
const gOf=m=>{const n=norm(m).replace(/^to /,'');return GROUPS.map((g,i)=>g.has(n)?i:-1).filter(i=>i>=0)};
function simW(a,b){
  const x=norm(a.m),y=norm(b.m);let s=2*(1-lev(x,y)/Math.max(x.length,y.length,1));
  const tx=new Set(x.split(' ')),ty=y.split(' ');s+=1.5*ty.filter(t=>t.length>2&&tx.has(t)).length;
  const kx=new Set([...a.k.replace(/[^가-힣]/g,'')]),ky=[...b.k.replace(/[^가-힣]/g,'')];s+=1.2*ky.filter(ch=>kx.has(ch)).length;
  if(a.k[0]===b.k[0])s+=.6;if(Math.abs(a.k.length-b.k.length)<=1)s+=.5;if(x[0]===y[0])s+=.4;
  const ga=gOf(a.m),gb=gOf(b.m);if(ga.some(i=>gb.includes(i)))s+=3.5;
  const va=/다$/.test(a.k.trim()),vb=/다$/.test(b.k.trim());s+=(va===vb)?1.6:-1.2;          // same word type (verb/adjective vs noun)
  if(/^to /.test(a.m)===/^to /.test(b.m))s+=.4;
  const wa=x.split(' ').length,wb=y.split(' ').length;if(wa===wb)s+=.5;
  return s;
}
const SYNS=[['thank you','thanks'],['mother','mom'],['father','dad'],['tv','television'],['okay','ok'],['bike','bicycle'],['fall','autumn'],['grey','gray'],['police','police officer'],['goodbye','bye'],['i am sorry','i m sorry','sorry'],['car','automobile'],['plane','airplane'],['cafe','coffee shop'],['store','shop'],['sea','ocean'],['mom','mother'],['pants','trousers'],['fruit','fruits']];
function synKey(n){const r=SYNS.find(s=>s.includes(n));return r?r[0]:n}
/* same-meaning-group options first (e.g. 감사합니다 → sorry / thank you / hello, 개 → cat / dog / puppy) */
function groupOpts(w){
  const ga=gOf(w.m);if(!ga.length)return null;
  const okN=new Set([w.m,...(w.a||[])].map(n=>synKey(norm(n))));
  const toks=new Set(norm(w.m).split(' ').filter(t=>t.length>2));
  const valid=m=>{const n=norm(m);if(!n||okN.has(synKey(n)))return false;if(n.split(' ').some(t=>t.length>2&&toks.has(t)))return false;return true};
  const isV=/다$/.test(w.k.trim());
  const fromWords=allWords().filter(c=>c.k!==w.k&&/다$/.test(c.k.trim())===isV&&gOf(c.m).some(i=>ga.includes(i))&&valid(c.m)&&![c.m,...(c.a||[])].some(a=>okN.has(synKey(norm(a))))).map(c=>c.m);
  const fromGroup=ga.flatMap(i=>[...GROUPS[i]]).filter(valid);
  const seen=new Set(),all=[];
  [...fromWords,...fromGroup].forEach(m=>{const k=synKey(norm(m));if(!seen.has(k)){seen.add(k);all.push(m)}});
  if(all.length<2)return null;
  return shuffle(all).slice(0,2).map(m=>({m:m.charAt(0)===m.charAt(0).toLowerCase()&&fromWords.indexOf(m)<0?m:m,ok:false}));
}
function makeOpts(w,levelWords){
  const gp=groupOpts(w);if(gp)return shuffle([{m:w.m,ok:true},...gp]);
  const ok=new Set([w.m,...(w.a||[])].map(norm)),inLvl=new Set(levelWords.map(x=>x.k));
  const cand=allWords().filter(c=>c.k!==w.k&&![c.m,...(c.a||[])].map(norm).some(v=>ok.has(v)))
    .map(c=>({c,s:simW(w,c)+(inLvl.has(c.k)?1.2:0)})).sort((p,q)=>q.s-p.s);
  const top=[],used=new Set([norm(w.m)]);
  for(const {c} of cand){if(top.length>=3)break;const n=norm(c.m);if(used.has(n))continue;used.add(n);top.push(c)}
  const picks=shuffle(top).slice(0,2);
  return shuffle([{m:w.m,ok:true},...picks.map(c=>({m:c.m,ok:false}))]);
}
function curTarget(){const l=G.live();return l.length?l.reduce((a,b)=>b.y>a.y?b:a):null}
function refreshOpts(){
  if(!G)return;const t=curTarget();G.tgt=t;
  G.cards.forEach(c=>c.el&&c.el.classList.toggle('tgt',c===t));
  const box=$('#opts');if(!t){box.innerHTML='';return}
  if(!t.opts)t.opts=makeOpts(t.w,G.lv.words);
  box.innerHTML='';
  t.opts.forEach((o,i)=>{const b=document.createElement('button');b.className='opt'+(o.off?' off bad':'');b.innerHTML=`<i>${i+1}</i><span>${esc(o.m)}</span>`;
    b.onclick=()=>pickOpt(i);box.appendChild(b)});
}
function pickOpt(i){
  if(!G||G.over)return;const t=G.tgt;if(!t||t.state!=='live')return;const o=t.opts[i];if(!o||o.off)return;
  const b=$$('#opts .opt')[i];
  if(o.ok){correct(t,t.hurt?.5:1)}
  else{
    o.off=true;t.hurt=true;G.combo=0;$('#combo').className='';addReview(t.w.k,t.w.r,t.w.m);mateSet('bad');
    if(b)b.classList.add('off','bad');
    field.classList.remove('shake');void field.offsetWidth;field.classList.add('shake');
  }
}
document.addEventListener('keydown',e=>{if(screen==='play'&&G&&!G.over&&/^[1-3]$/.test(e.key))pickOpt(+e.key-1)});

