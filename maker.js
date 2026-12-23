/* Avatar maker: recolors the pixel sprites (hair / skin / outfit) and swaps them in through the <img>.src setter */
(function(){
  /* palettes calibrated against the character sheets (8 hair colors, 5 skin tones); the same recolor is used for the preview and every walking / talking frame */
  const HAIR=[{n:'Dark brown',c:'#4a3530'},{n:'Black',c:'#222026',h:300,s:.045,l:.15},{n:'Brown',c:'#8a5535',h:19,s:.35,l:.30},{n:'Blonde',c:'#d9a84e',h:35,s:.55,l:.53},
    {n:'Red',c:'#a84030',h:9,s:.48,l:.31},{n:'Pink',c:'#e58ca8',h:348,s:.43,l:.60},{n:'Blue',c:'#3a60a0',h:216,s:.40,l:.32},{n:'Silver',c:'#b4b6c0',h:252,s:.056,l:.60}];
  const SKIN=[{n:'Pale',c:'#f7dccf',dh:0,sm:1,k:1},{n:'Light',c:'#f3d0b8',dh:3,sm:1.16,k:.983},{n:'Tan',c:'#e2b08a',dh:8,sm:1.03,k:.855},{n:'Brown',c:'#c98f6a',dh:5,sm:.81,k:.74},{n:'Deep',c:'#8f5a40',dh:-3,sm:.46,k:.555}];
  const OUT=[{n:'Original',c:'#e9e3d8'},{h:355,c:'#d9475a'},{h:28,c:'#f28a2e'},{h:48,c:'#f2c230'},{h:140,c:'#4fae6a'},{h:205,c:'#3f8fd8'},{h:270,c:'#8a63c9'},{h:328,c:'#ee7fb0'},
    {n:'Marine Blue',h:214,s:.62,lk:.78,c:'#1d4f9c',b:'marine'},{n:'Sea Teal',h:176,s:.5,lk:.9,c:'#2fb5a8',b:'palette'},{n:'Sand',h:38,s:.45,lk:1.1,c:'#e0c690',b:'palette'}];
  const SKIP=/5sl|5sr|6s0|6s1/;
  const clamp=v=>v<0?0:v>1?1:v;
  function toHsl(r,g,b){const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let h=0,s=0;
    if(d>1e-6){s=d/(1-Math.abs(2*l-1));if(mx===r)h=((g-b)/d)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360}return[h,s,l]}
  function toRgb(h,s,l){const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;let r=0,g=0,b=0;
    if(h<60)[r,g,b]=[c,x,0];else if(h<120)[r,g,b]=[x,c,0];else if(h<180)[r,g,b]=[0,c,x];else if(h<240)[r,g,b]=[0,x,c];else if(h<300)[r,g,b]=[x,0,c];else[r,g,b]=[c,0,x];
    return[(r+m)*255,(g+m)*255,(b+m)*255]}
  /* classify pixels (skin / hair / hair highlight / hair outline / outfit), then recolor each class */
  /* sty = hairstyle sprite (assets/hair/*): its hair pixels are marked offline with blue-channel LSB = 1 (hair strands, highlights and hair outline),
     so eyes, body / leg / shoe outlines and accessories are never recolored with the hair */
  function tf(d,g,L,W,Hh,sty){
    const H=HAIR[L.h],S=SKIN[L.s],O=L.oc||OUT[L.o],N=W*Hh;
    const hh=new Float32Array(N),ss=new Float32Array(N),ll=new Float32Array(N),cls=new Uint8Array(N),op=new Uint8Array(N);
    for(let p=0;p<N;p++){const i=p*4;if(d[i+3]<8)continue;op[p]=1;const v=toHsl(d[i]/255,d[i+1]/255,d[i+2]/255);hh[p]=v[0];ss[p]=v[1];ll[p]=v[2]}
    /* 1 skin  2 hair  3 outfit  4 male neutral hair (needs check)  */
    for(let p=0;p<N;p++){if(!op[p])continue;const h=hh[p],s=ss[p],l=ll[p],y=(p/W)|0;
      if(sty&&(d[p*4+2]&1)){cls[p]=2;continue}
      if(l>.5&&l<.96&&s>.35&&(h<=42||h>=345))cls[p]=1;
      else if(!sty&&l>.06&&l<.44&&s>.06&&s<.36&&(h<=48||h>=335))cls[p]=2;
      else if(g==='m'&&s<.12&&l>.115&&l<.66&&y<Hh*.5)cls[p]=4;
      else if(g==='m'&&s>=.12&&h>=190&&h<=250&&l<.55&&l>.15)cls[p]=3;
      else if(g==='f'&&l>.82&&s<.3)cls[p]=3;
      else if(g==='f'&&h>=190&&h<=245&&s>.08&&l>.45&&l<.9)cls[p]=3;
    }
    const cnt=(p,c,r)=>{const x=p%W,y=(p/W)|0;let n=0;for(let dy=-r;dy<=r;dy++){const yy=y+dy;if(yy<0||yy>=Hh)continue;for(let dx=-r;dx<=r;dx++){const xx=x+dx;if(xx<0||xx>=W)continue;if(cls[yy*W+xx]===c)n++}}return n};
    /* male neutral hair: keep only the big connected region (eyes and shoes are small separate blobs) */
    if(!sty){const lab=new Int32Array(N),sizes=[0];let n=0;
      for(let p0=0;p0<N;p0++){if(!(cls[p0]===4||cls[p0]===2)||lab[p0])continue;n++;let sz=0;const st=[p0];lab[p0]=n;
        while(st.length){const p=st.pop();sz++;const x=p%W,y=(p/W)|0;
          for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=Hh)continue;const q=yy*W+xx;if((cls[q]===4||cls[q]===2)&&!lab[q]){lab[q]=n;st.push(q)}}}
        sizes[n]=sz}
      const big=Math.max(0,...sizes);
      for(let p=0;p<N;p++){if(cls[p]===4||cls[p]===2)cls[p]=sizes[lab[p]]>=big*.25?2:0}
      if(g==='m'){const rm=[];for(let p=0;p<N;p++)if(cls[p]===2&&cnt(p,1,1)>=5)rm.push(p);rm.forEach(p=>cls[p]=0)}}
    /* hair highlights (lighter strands) + hair outline (dark edge next to hair) */
    const extra=new Uint8Array(N);
    if(H.h!==undefined&&!sty){
      for(let p=0;p<N;p++){if(!op[p]||cls[p])continue;const l=ll[p],s=ss[p],h=hh[p],y=(p/W)|0;
        if(l>.3&&l<.93&&s<.42&&(h<=48||h>=335||s<.1)&&y<Hh*.7&&cnt(p,2,2)>=5&&cnt(p,1,1)<3)extra[p]=2;
        else if(l<.14){const nh=cnt(p,2,2);if(nh>=3&&nh>=cnt(p,1,2)&&!(g==='m'&&cnt(p,1,1)>=3))extra[p]=5}}
    }
    /* male: dark blobs enclosed by skin on both sides are eyes, not hair */
    if(g==='m'){const skinSide=(p,dx)=>{const y=(p/W)|0;let x=p%W;for(let k=0;k<24;k++){x+=dx;if(x<0||x>=W)return false;const q=y*W+x;if(cls[q]===1)return true;if(!op[q])return false}return false};
      const pr=[];for(let p=0;p<N;p++)if((cls[p]===2||extra[p])&&skinSide(p,-1)&&skinSide(p,1))pr.push(p);pr.forEach(p=>{cls[p]=0;extra[p]=0})}
    for(let p=0;p<N;p++){const c=cls[p]||extra[p];if(!c)continue;const i=p*4,h=hh[p],s=ss[p],l=ll[p];let o=null;
      if(c===1){if(S.k!==1)o=toRgb((h+(S.dh||0)+360)%360,clamp(s*(S.sm||1)),clamp(l*(S.k||1),0,.97))}
      else if(c===2){if(H.h!==undefined)o=sty&&l<.19?toRgb(H.h,Math.min(H.s,.55),clamp(H.l*.38,.03,.3)):toRgb(H.h,H.s,clamp(H.l+(l-.2)*.75,.02,.92))}
      else if(c===5){o=toRgb(H.h,Math.min(H.s,.55),clamp(H.l*.38,.03,.3))}
      else if(c===3&&O.k==='black')o=toRgb(0,.04,clamp(l*.3,.03,.32));
      else if(c===3&&O.k==='white')o=toRgb(0,0,clamp(.72+l*.28,.78,.98));
      else if(c===3&&O.h!==undefined){const lk=O.lk||1;o=g==='m'?toRgb(O.h,Math.max(s,O.s||.4),clamp(l*lk)):(l>.82&&s<.3?toRgb(O.h,O.s||.5,clamp(l*.97*lk)):toRgb(O.h,Math.max(s,O.s||.35),clamp(l*lk)))}
      if(o){d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2]}}
  }
  /* hairstyles (female only): assets/hair/fNN-*.png = 16 walk frames, blink, and 5 reaction portraits per style (NN = 01..20; 0 = the original long wavy hair) */
  const STY=['Original','Low bun','High ponytail','Braided ponytail','Messy bun','Half up half down','Claw clip updo','Double space buns','Long loose waves','Side braid','Straight blunt bangs','Feathered long layers','V-cut layers','Wispy bang waves','Soft ringlet curls','Wolf cut','Side-part lob','Blunt bob','Short pixie','Twin pigtails','Long side-part straight'];
  const pad=n=>(n<10?'0':'')+n;
  /* sprite name -> hairstyle file name for style s (female hero only); other names pass through unchanged */
  function styName(n,s){if(!s)return n;let m=/^hero-f-(\d+|blink)$/.exec(n);if(m)return 'hair/f'+pad(s)+'-'+m[1];
    m=/^emo-f-(5b|[0-2]|[45])$/.exec(n);return m?'hair/f'+pad(s)+'-e'+m[1]:n}
  let curSt=0;  /* hairstyle that is saved and applied to the game (the maker preview uses look.st until DONE) */
  const HV=9;  /* bump when assets/hair is regenerated (cache buster) */
  const sty=v=>curSt?String(v).replace(/assets\/((?:hero-f-(?:\d+|blink))|(?:emo-f-(?:5b|[0-2]|[45])))\.png(?:\?[^"')\s]*)?/,(m,n)=>'assets/'+styName(n,curSt)+'.png?hv='+HV):v;
  const cache=new Map(),key=v=>{const m=/assets\/((?:hair\/f\d\d-[a-z0-9]+)|(?:(?:hero|emo)-[a-z0-9-]+))\.png/.exec(String(v));return m?m[1]:null};
  const desc=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
  Object.defineProperty(HTMLImageElement.prototype,'src',{configurable:true,enumerable:desc.enumerable,get(){return desc.get.call(this)},
    set(v){this.dataset.o=v;const s=sty(v),k=key(s);desc.set.call(this,(k&&cache.get(k))||s)}});
  const raw=desc.set;
  const loadImg=u=>new Promise(res=>{const im=new Image();raw.call(im,u);im.onload=()=>res(im);im.onerror=()=>res(null)});
  async function recolor(name,g,L,st){
    const sn=styName(name,st===undefined?curSt:st),im=await loadImg('assets/'+sn+'.png'+(sn!==name?'?hv='+HV:''));if(!im)return null;
    const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);
    const id=x.getImageData(0,0,c.width,c.height);tf(id.data,g,L,c.width,c.height,sn.indexOf('hair/')===0);x.putImageData(id,0,0);
    return new Promise(r=>c.toBlob(b=>r(URL.createObjectURL(b)),'image/png'));
  }
  const names=g=>{const a=[];['','j'].forEach(j=>{const p=j+g;for(let i=0;i<16;i++)a.push('hero-'+p+'-'+i);a.push('hero-'+p+'-blink');
    ['0','1','2','3','4','5','5b'].forEach(k=>a.push(g==='m'&&!j?'emo-'+(k==='5'?'6':k==='5b'?'6b':k):'emo-'+(j?p:'f')+'-'+k))});return[...new Set(a)].filter(n=>!SKIP.test(n))};
  const def={h:0,s:0,o:0,st:0};
  let look=Object.assign({},def,(()=>{try{return JSON.parse(localStorage.getItem('kq.look'))||{}}catch(e){return{}}})());
  if(!(look.st>=0&&look.st<STY.length))look.st=0;
  curSt=+look.st||0;
  const colorDef=L=>!L.h&&!L.s&&!L.o;
  const isDef=L=>colorDef(L)&&!(+L.st);
  const hero=()=>localStorage.getItem('kq.hero')==='m'?'m':'f';
  function refresh(){document.querySelectorAll('img[data-o]').forEach(i=>{i.src=i.dataset.o})}
  async function apply(){
    curSt=+look.st||0;
    cache.forEach(u=>URL.revokeObjectURL(u));cache.clear();
    if(!colorDef(look)){const g=hero();await Promise.all(names(g).map(async n=>{const u=await recolor(n,g,look);if(u)cache.set(key('assets/'+styName(n,curSt)+'.png'),u)}))}
    refresh();
  }
  /* ---------- screen ---------- */
  function swatches(id,arr,k){
    const box=document.getElementById(id);box.innerHTML='';
    arr.forEach((a,i)=>{if(a.b&&!(window.BUSAN&&((a.b==='marine'&&BUSAN.hasMarine())||(a.b==='palette'&&BUSAN.hasPalette()))))return;const b=document.createElement('button');b.className='mk-sw'+(look[k]===i?' on':'');b.style.background=a.c;b.setAttribute('aria-label',a.n||'color '+i);
      b.onclick=()=>{look[k]=i;swatches(id,arr,k);prev()};box.appendChild(b)});
  }
  let pv=0;
  async function prev(){
    const g=hero(),n=pv=pv+1,img=document.getElementById('mk-img');
    const nm=g==='m'?'emo-0':'emo-f-0',st=g==='f'?(+look.st||0):0;  /* the preview shows the hairstyle being picked, not the saved one */
    if(colorDef(look)){raw.call(img,'assets/'+styName(nm,st)+'.png?'+(st?'hv='+HV:'v=1'));return}
    const u=await recolor(nm,g,look,st);if(n===pv&&u)raw.call(img,u);
  }
  /* hairstyle picker (female only): one thumbnail per style from assets/hair/thumbs.png */
  function styles(){
    const row=document.getElementById('mk-stylerow'),box=document.getElementById('mk-style'),nameEl=document.getElementById('mk-stname');
    if(!row)return;row.style.display=hero()==='f'?'':'none';box.innerHTML='';
    STY.forEach((n,i)=>{const b=document.createElement('button');b.className='mk-st'+((+look.st||0)===i?' on':'');b.style.backgroundPosition=(-i*44)+'px 0';
      b.title=n;b.setAttribute('aria-label','Hairstyle: '+n);b.setAttribute('aria-pressed',(+look.st||0)===i?'true':'false');
      b.onclick=()=>{look.st=i;styles();prev()};box.appendChild(b)});
    if(nameEl)nameEl.textContent=STY[+look.st||0];
  }
  window.mkStart=function(){
    look=Object.assign({},def,look);
    swatches('mk-hair',HAIR,'h');swatches('mk-skin',SKIN,'s');swatches('mk-out',OUT,'o');styles();prev();
  };
  window.mkDone=async function(){
    localStorage.setItem('kq.look',JSON.stringify(look));
    const b=document.getElementById('mk-done');b.textContent='...';await apply();b.textContent='DONE ▶';
    localStorage.setItem('kq.made','1');
    const back=window.mkReturn;window.mkReturn=null;
    if(back)go('home',homeEnter);else go('pro',proStart);
  };
  window.mkRandom=function(){look={st:hero()==='f'?Math.floor(Math.random()*STY.length):(+look.st||0),h:Math.floor(Math.random()*HAIR.length),s:Math.floor(Math.random()*SKIN.length),o:(()=>{const ok=OUT.map((a,i)=>i).filter(i=>!OUT[i].b);return ok[Math.floor(Math.random()*ok.length)]})()};mkStart()};
  if(!isDef(look))apply();
  window.kqLook=()=>look;
  window.kqRecolor=recolor;window.kqOutfitIndex=k=>OUT.findIndex(o=>o.b===k);
  window.kqSetLook=async p=>{look=Object.assign({},look,p);localStorage.setItem('kq.look',JSON.stringify(look));await apply()};
})();
(function(){
  const gbtn=()=>{const g=localStorage.getItem('kq.hero')==='m'?'m':'f';document.getElementById('mk-gf').classList.toggle('navy',g!=='f');document.getElementById('mk-gm').classList.toggle('navy',g!=='m')};
  const mk=window.mkStart;
  window.mkStart=function(){mk();gbtn()};
  document.addEventListener('click',e=>{const b=e.target.closest('[data-act=mkg]');if(!b)return;localStorage.setItem('kq.hero',b.dataset.g);gbtn();window.mkStart()});
})();
