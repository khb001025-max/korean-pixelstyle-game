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
  function tf(d,g,L,W,Hh){
    const isSkin=(x,y)=>{if(x<0||y<0||x>=W||y>=Hh)return false;const j=(y*W+x)*4;if(d0[j+3]<8)return false;const [h,s,l]=toHsl(d0[j]/255,d0[j+1]/255,d0[j+2]/255);return l>.62&&s>.3&&(h<=42||h>=345)};
    const d0=g==='m'?Uint8ClampedArray.from(d):d;
    const H=HAIR[L.h],S=SKIN[L.s],O=OUT[L.o];
    const feat=(x,y)=>{let n=0;[[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2]].forEach(([a,b])=>{if(isSkin(x+a,y+b))n++});return n>=3};
    for(let i=0;i<d.length;i+=4){
      if(d[i+3]<8)continue;
      const [h,s,l]=toHsl(d[i]/255,d[i+1]/255,d[i+2]/255);let out=null;
      if(l>.62&&l<.96&&s>.35&&(h<=42||h>=345)){ if(S.dl||S.ds)out=toRgb(h,clamp(s+(S.ds||0)),clamp(l+S.dl)) }
      else if(g==='m'&&H.h!==undefined&&s<.12&&l>.115&&l<.3&&((i/4/W)|0)<Hh*.5&&!feat((i/4)%W|0,(i/4/W)|0)){ out=toRgb(H.h,H.s,clamp(H.l+(l-.2)*.9)) }
      else if(H.h!==undefined&&l>.06&&l<.44&&s>.06&&s<.36&&(h<=48||h>=335)){ out=toRgb(H.h,H.s,clamp(H.l+(l-.2)*.9)) }
      else if(O.h!==undefined){
        if(g==='m'&&s>=.12&&h>=190&&h<=250&&l<.55&&l>.15)out=toRgb(O.h,Math.max(s,.4),l);
        else if(g==='f'&&l>.82&&s<.3)out=toRgb(O.h,.5,clamp(l*.97));
        else if(g==='f'&&h>=190&&h<=245&&s>.08&&l>.45&&l<.9)out=toRgb(O.h,Math.max(s,.35),l);
      }
      if(out){d[i]=out[0];d[i+1]=out[1];d[i+2]=out[2]}
    }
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
    go('pro',proStart);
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
