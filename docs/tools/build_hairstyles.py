import glob,os,sys
import numpy as np, cv2
from PIL import Image
A=r'C:\Users\khb00\Desktop\한국어 공부 게임\assets'
T=r'C:\Users\khb00\AppData\Local\Temp\claude\s\241012737525\scratchpad'
Z=T+r'\hair_zip'; OUT=T+r'\hair_final'; os.makedirs(OUT,exist_ok=True)
CW,CH=250,340; EW,EH=360,430; ES=1.245
def lum(rgb): 
    r,g,b=[rgb[...,i].astype(np.float32)/255 for i in range(3)]
    return (np.maximum(np.maximum(r,g),b)+np.minimum(np.minimum(r,g),b))/2
def bright(a): return (a[...,3]>128)&(lum(a[...,:3])>.5)
def load(p): return np.array(Image.open(p).convert('RGBA'))
ex=[load(f'{A}\\hero-f-{i}.png') for i in range(16)]
exb=[]
for e in ex:
    ys,xs=np.where(bright(e)); exb.append((xs.mean(),ys.max()))
def place(crop,cx,by,W,H):
    """paste crop so bright mean-x==cx and bright bottom==by; clamp inside canvas when it fits"""
    ys,xs=np.where(bright(crop)); left=int(round(cx-xs.mean())); top=int(round(by-ys.max()))
    h,w=crop.shape[:2]
    if w<=W: left=min(max(left,0),W-w) if (left<0 and left>-14) or (left+w>W and left+w<W+14) else left
    if h<=H: top=max(top,0) if (top<0 and top>-10) else top
    out=np.zeros((H,W,4),np.uint8)
    dy0=max(0,top); dx0=max(0,left); sy0=max(0,-top); sx0=max(0,-left)
    hh=min(H-dy0,h-sy0); ww=min(W-dx0,w-sx0)
    if hh>0 and ww>0: out[dy0:dy0+hh,dx0:dx0+ww]=crop[sy0:sy0+hh,sx0:sx0+ww]
    return out
def sheet_frames(path):
    im=load(path); a=(im[...,3]>=128).astype(np.uint8)
    r,g,b=[im[...,k].astype(int) for k in range(3)]
    a[(r>140)&(g<110)&(b<110)&(r-g>80)]=0
    dil=cv2.dilate(a,np.ones((15,15),np.uint8))
    n,lab,st,cen=cv2.connectedComponentsWithStats(dil,connectivity=8)
    comps=[i for i in range(1,n) if st[i,4]>12000]; assert len(comps)==16,(path,len(comps))
    comps.sort(key=lambda i:cen[i][1])
    order=[c for k in range(4) for c in sorted(comps[k*4:(k+1)*4],key=lambda i:cen[i][0])]
    frames=[]
    for fi,c in enumerate(order):
        m=(lab==c)&(a>0); ys,xs=np.where(m)
        fr=np.zeros_like(im); fr[m]=im[m]; fr[m,3]=255
        crop=fr[ys.min():ys.max()+1,xs.min():xs.max()+1]
        frames.append(place(crop,exb[fi][0],exb[fi][1],CW,CH))
    return frames
def match_offset(old_n,new_n,band,search=14):
    x0,y0,x1,y1=band
    tpl=cv2.cvtColor(old_n[y0:y1,x0:x1,:3],cv2.COLOR_RGB2GRAY)
    big=cv2.copyMakeBorder(cv2.cvtColor(new_n[:,:,:3],cv2.COLOR_RGB2GRAY),search,search,search,search,cv2.BORDER_REPLICATE)
    res=cv2.matchTemplate(big[y0:y1+2*search,x0:x1+2*search],tpl,cv2.TM_CCOEFF_NORMED)
    _,mx,_,loc=cv2.minMaxLoc(res)
    return loc[0]-search,loc[1]-search,mx   # new = old shifted by (dx,dy)
def transplant(base,old_n,old_v,band,margin=2):
    """copy only what changed between old_n and old_v onto base (face edit + effect marks)"""
    dx,dy,score=match_offset(old_n,base,band)
    diff=(np.abs(old_n[...,:3].astype(int)-old_v[...,:3].astype(int)).max(axis=2)>40)|(old_n[...,3]!=old_v[...,3])
    x0,y0,x1,y1=band
    inband=np.zeros(diff.shape,bool); inband[y0:y1,x0:x1]=True
    d=diff.astype(np.uint8)
    dface=cv2.dilate(d&inband.astype(np.uint8),np.ones((2*margin+1,2*margin+1),np.uint8))>0
    mx=old_v[...,:3].astype(int).max(axis=2); mn=old_v[...,:3].astype(int).min(axis=2); sat=((mx-mn)>110)&(mx>170)&(old_v[...,3]>128)
    satd=cv2.dilate((diff&~inband&sat).astype(np.uint8),np.ones((5,5),np.uint8))>0
    dall=(diff&~inband&satd&(old_v[...,3]>128))|dface
    out=base.copy(); H,W=base.shape[:2]
    ys,xs=np.where(dall)
    ty=ys+dy; tx=xs+dx; ok=(ty>=0)&(ty<H)&(tx>=0)&(tx<W)
    out[ty[ok],tx[ok]]=old_v[ys[ok],xs[ok]]
    return out,score
def scale_neutral(f0):
    ys,xs=np.where(f0[...,3]>128); crop=f0[ys.min():ys.max()+1,xs.min():xs.max()+1]
    h,w=crop.shape[:2]; big=cv2.resize(crop,(int(round(w*ES)),int(round(h*ES))),interpolation=cv2.INTER_CUBIC)
    big[...,3]=np.where(big[...,3]>=128,255,0)
    return big
emo={k:load(f'{A}\\emo-f-{k}.png') for k in ('0','1','2','4','5','5b')}
eb=bright(emo['0']); ey,ex_=np.where(eb); ecx,ebot=ex_.mean(),ey.max()
HB=(88,98,188,178); EB=tuple(int(round(v*ES)) for v in HB)
blink_old=load(A+'\\hero-f-blink.png')
files=sorted(glob.glob(Z+'\\*.png')); only=[int(a) for a in sys.argv[1:]]
for si,f in enumerate(files,1):
    if only and si not in only: continue
    fr=sheet_frames(f); tag=f'f{si:02d}'
    scores=[]
    for i,im in enumerate(fr): Image.fromarray(im).save(f'{OUT}\\{tag}-{i}.png')
    bl,sc=transplant(fr[0],ex[0],blink_old,HB); scores.append(round(sc,2)); Image.fromarray(bl).save(f'{OUT}\\{tag}-blink.png')
    big=scale_neutral(fr[0]); en=place(big,ecx,ebot,EW,EH)
    Image.fromarray(en).save(f'{OUT}\\{tag}-e0.png')
    for k in ('1','2','4','5','5b'):
        e,sc=transplant(en,emo['0'],emo[k],EB); scores.append(round(sc,2)); Image.fromarray(e).save(f'{OUT}\\{tag}-e{k}.png')
    print(tag,'match scores',scores)



