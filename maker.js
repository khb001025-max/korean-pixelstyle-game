/* Avatar maker: recolors the pixel sprites (hair / skin / outfit) and swaps them in through the <img>.src setter */
(function(){
  const HAIR=[{n:'Brown',c:'#3b2b27'},{n:'Black',c:'#17151a',h:0,s:.04,l:.09},{n:'Chestnut',c:'#8a5230',h:22,s:.55,l:.3},{n:'Blonde',c:'#e8c35a',h:44,s:.75,l:.62},
    {n:'Red',c:'#b8412e',h:5,s:.65,l:.38},{n:'Pink',c:'#ee86b3',h:335,s:.62,l:.64},{n:'Blue',c:'#3d6fb5',h:215,s:.55,l:.4},{n:'Silver',c:'#c9ccd6',h:0,s:0,l:.78}];
  const SKIN=[{n:'Light',c:'#f4c9a0',dl:0,ds:0},{n:'Fair',c:'#e5b08a',dl:-.07,ds:0},{n:'Tan',c:'#c88a5a',dl:-.17,ds:.05},{n:'Deep',c:'#8a5a3a',dl:-.32,ds:0}];
  const OUT=[{n:'Original',c:'#e9e3d8'},{h:355,c:'#d9475a'},{h:28,c:'#f28a2e'},{h:48,c:'#f2c230'},{h:140,c:'#4fae6a'},{h:205,c:'#3f8fd8'},{h:270,c:'#8a63c9'},{h:328,c:'#ee7fb0'}];
  const SKIP=/5sl|5sr|6s0|6s1/;
  const clamp=v=>v<0?0:v>1?1:v;
  function toHsl(r,g,b){const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let h=0,s=0;
    if(d>1e-6){s=d/(1-Math.abs(2*l-1));if(mx===r)h=((g-b)/d)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360}return[h,s,l]}
  function toRgb(h,s,l){const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;let r=0,g=0,b=0;
    if(h<60)[r,g,b]=[c,x,0];else if(h<120)[r,g,b]=[x,c,0];else if(h<180)[r,g,b]=[0,c,x];else if(h<240)[r,g,b]=[0,x,c];else if(h<300)[r,g,b]=[x,0,c];else[r,g,b]=[c,0,x];
    return[(r+m)*255,(g+m)*255,(b+m)*255]}
  /* classify pixels (skin / hair / hair highlight / hair outline / outfit), then recolor each class */
  function tf(d,g,L,W,Hh){
    const H=HAIR[L.h],S=SKIN[L.s],O=OUT[L.o],N=W*Hh;
    const hh=new Float32Array(N),ss=new Float32Array(N),ll=new Float32Array(N),cls=new Uint8Array(N),op=new Uint8Array(N);
    for(let p=0;p<N;p++){const i=p*4;if(d[i+3]<8)continue;op[p]=1;const v=toHsl(d[i]/255,d[i+1]/255,d[i+2]/255);hh[p]=v[0];ss[p]=v[1];ll[p]=v[2]}
    /* 1 skin  2 hair  3 outfit  4 male neutral hair (needs check)  */
    for(let p=0;p<N;p++){if(!op[p])continue;const h=hh[p],s=ss[p],l=ll[p],y=(p/W)|0;
      if(l>.5&&l<.96&&s>.35&&(h<=42||h>=345))cls[p]=1;
      else if(l>.06&&l<.44&&s>.06&&s<.36&&(h<=48||h>=335))cls[p]=2;
      else if(g==='m'&&s<.12&&l>.115&&l<.3&&y<Hh*.5)cls[p]=4;
      else if(g==='m'&&s>=.12&&h>=190&&h<=250&&l<.55&&l>.15)cls[p]=3;
      else if(g==='f'&&l>.82&&s<.3)cls[p]=3;
      else if(g==='f'&&h>=190&&h<=245&&s>.08&&l>.45&&l<.9)cls[p]=3;
    }
    const cnt=(p,c,r)=>{const x=p%W,y=(p/W)|0;let n=0;for(let dy=-r;dy<=r;dy++){const yy=y+dy;if(yy<0||yy>=Hh)continue;for(let dx=-r;dx<=r;dx++){const xx=x+dx;if(xx<0||xx>=W)continue;if(cls[yy*W+xx]===c)n++}}return n};
    /* male neutral hair: keep only the big connected region (eyes and shoes are small separate blobs) */
    {const lab=new Int32Array(N),sizes=[0];let n=0;
      for(let p0=0;p0<N;p0++){if(cls[p0]!==4||lab[p0])continue;n++;let sz=0;const st=[p0];lab[p0]=n;
        while(st.length){const p=st.pop();sz++;const x=p%W,y=(p/W)|0;
          for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=Hh)continue;const q=yy*W+xx;if(cls[q]===4&&!lab[q]){lab[q]=n;st.push(q)}}}
        sizes[n]=sz}
      const big=Math.max(0,...sizes);
      for(let p=0;p<N;p++){if(cls[p]===4)cls[p]=sizes[lab[p]]>=big*.25?2:0}}
    /* hair highlights (lighter strands) + hair outline (dark edge next to hair) */
    const extra=new Uint8Array(N);
    if(H.h!==undefined){
      for(let p=0;p<N;p++){if(!op[p]||cls[p])continue;const l=ll[p],s=ss[p],h=hh[p],y=(p/W)|0;
        if(l>.3&&l<.78&&s<.42&&(h<=48||h>=335||s<.1)&&y<Hh*.7&&cnt(p,2,2)>=5)extra[p]=2;
        else if(l<.14){const nh=cnt(p,2,2);if(nh>=3&&nh>=cnt(p,1,2))extra[p]=5}}
    }
    for(let p=0;p<N;p++){const c=cls[p]||extra[p];if(!c)continue;const i=p*4,h=hh[p],s=ss[p],l=ll[p];let o=null;
      if(c===1){if(S.dl||S.ds)o=toRgb(h,clamp(s+(S.ds||0)),clamp(l+S.dl))}
      else if(c===2){if(H.h!==undefined)o=toRgb(H.h,H.s,clamp(H.l+(l-.2)*.75,.02,.92))}
      else if(c===5){o=toRgb(H.h,Math.min(H.s,.55),clamp(H.l*.38,.03,.3))}
      else if(c===3&&O.h!==undefined){o=g==='m'?toRgb(O.h,Math.max(s,.4),l):(l>.82&&s<.3?toRgb(O.h,.5,clamp(l*.97)):toRgb(O.h,Math.max(s,.35),l))}
      if(o){d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2]}}
  }
  const cache=new Map(),key=v=>{const m=/assets\/((?:hero|emo)-[a-z0-9-]+)\.png/.exec(String(v));return m?m[1]:null};
  const desc=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
  Object.defineProperty(HTMLImageElement.prototype,'src',{configurable:true,enumerable:desc.enumerable,get(){return desc.get.call(this)},
    set(v){this.dataset.o=v;const k=key(v);desc.set.call(this,(k&&cache.get(k))||v)}});
  const raw=desc.set;
  const loadImg=u=>new Promise(res=>{const im=new Image();raw.call(im,u);im.onload=()=>res(im);im.onerror=()=>res(null)});
  async function recolor(name,g,L){
    const im=await loadImg('assets/'+name+'.png');if(!im)return null;
    const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);
    const id=x.getImageData(0,0,c.width,c.height);tf(id.data,g,L,c.width,c.height);x.putImageData(id,0,0);
    return new Promise(r=>c.toBlob(b=>r(URL.createObjectURL(b)),'image/png'));
  }
  const names=g=>{const a=[];['','j'].forEach(j=>{const p=j+g;for(let i=0;i<16;i++)a.push('hero-'+p+'-'+i);a.push('hero-'+p+'-blink');
    ['0','1','2','3','4','5','5b'].forEach(k=>a.push(g==='m'&&!j?'emo-'+(k==='5'?'6':k==='5b'?'6b':k):'emo-'+(j?p:'f')+'-'+k))});return[...new Set(a)].filter(n=>!SKIP.test(n))};
  const def={h:0,s:0,o:0};
  let look=Object.assign({},def,(()=>{try{return JSON.parse(localStorage.getItem('kq.look'))||{}}catch(e){return{}}})());
  const isDef=L=>!L.h&&!L.s&&!L.o;
  const hero=()=>localStorage.getItem('kq.hero')==='m'?'m':'f';
  function refresh(){document.querySelectorAll('img[data-o]').forEach(i=>{i.src=i.dataset.o})}
  async function apply(){
    cache.forEach(u=>URL.revokeObjectURL(u));cache.clear();
    if(!isDef(look)){const g=hero();await Promise.all(names(g).map(async n=>{const u=await recolor(n,g,look);if(u)cache.set(n,u)}))}
    refresh();
  }
  /* ---------- screen ---------- */
  function swatches(id,arr,k){
    const box=document.getElementById(id);box.innerHTML='';
    arr.forEach((a,i)=>{const b=document.createElement('button');b.className='mk-sw'+(look[k]===i?' on':'');b.style.background=a.c;b.setAttribute('aria-label',a.n||'color '+i);
      b.onclick=()=>{look[k]=i;swatches(id,arr,k);prev()};box.appendChild(b)});
  }
  let pv=0;
  async function prev(){
    const g=hero(),n=pv=pv+1,img=document.getElementById('mk-img');
    const nm=g==='m'?'emo-0':'emo-f-0';
    if(isDef(look)){img.src='assets/'+nm+'.png?v=1';return}
    const u=await recolor(nm,g,look);if(n===pv&&u)img.src=u;
  }
  window.mkStart=function(){
    look=Object.assign({},def,look);
    swatches('mk-hair',HAIR,'h');swatches('mk-skin',SKIN,'s');swatches('mk-out',OUT,'o');prev();
  };
  window.mkDone=async function(){
    localStorage.setItem('kq.look',JSON.stringify(look));
    const b=document.getElementById('mk-done');b.textContent='...';await apply();b.textContent='DONE ▶';
    localStorage.setItem('kq.made','1');
    const back=window.mkReturn;window.mkReturn=null;
    if(back)go('home',homeEnter);else go('pro',proStart);
  };
  window.mkRandom=function(){look={h:Math.floor(Math.random()*HAIR.length),s:Math.floor(Math.random()*SKIN.length),o:Math.floor(Math.random()*OUT.length)};mkStart()};
  if(!isDef(look))apply();
  window.kqLook=()=>look;
})();
(function(){
  const gbtn=()=>{const g=localStorage.getItem('kq.hero')==='m'?'m':'f';document.getElementById('mk-gf').classList.toggle('navy',g!=='f');document.getElementById('mk-gm').classList.toggle('navy',g!=='m')};
  const mk=window.mkStart;
  window.mkStart=function(){mk();gbtn()};
  document.addEventListener('click',e=>{const b=e.target.closest('[data-act=mkg]');if(!b)return;localStorage.setItem('kq.hero',b.dataset.g);gbtn();window.mkStart()});
})();
