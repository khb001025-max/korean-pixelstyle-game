import glob,os,sys
import numpy as np, cv2
from PIL import Image
T=r'C:\Users\khb00\AppData\Local\Temp\claude\s\241012737525\scratchpad'
exec(open(T+r'\normalize_hair.py',encoding='utf-8-sig').read().split('def hairlike')[0])   # reuse hls()
SRC=T+r'\hair_final'; DST=r'C:\Users\khb00\Desktop\한국어 공부 게임\assets\hair'
def hairmask(a,k):
    """True where a pixel is hair (strands, highlights, hair outline). Eyes, body/leg/shoe outlines, accessories stay False."""
    op=a[...,3]>=128; h,s,l=hls(a); hue=(h<=48)|(h>=335)
    dark=op&hue&(l>.06)&(l<.44)&(s>.06)&(s<.36)
    hi=op&hue&(l>=.44)&(l<=.68)&(s>=.10)&(s<.36)
    cand=dark|hi
    inner=(cand&(l>=.24)).astype(np.uint8)
    ok=max(5,int(round(5*k))|1)                      # opening cuts the thin outline bridges that join the eyes to the hair mass
    inner=cv2.morphologyEx(inner,cv2.MORPH_OPEN,np.ones((ok,ok),np.uint8))
    n,lab,st,_=cv2.connectedComponentsWithStats(inner,connectivity=8)
    big=[i for i in range(1,n) if st[i,4]>=700*k*k]
    H=np.isin(lab,big); small=(inner>0)&~H
    d3=cv2.dilate(H.astype(np.uint8),np.ones((3,3),np.uint8),iterations=max(1,int(round(3*k))))>0
    d2=cv2.dilate(H.astype(np.uint8),np.ones((3,3),np.uint8),iterations=max(1,int(round(2*k))))>0
    d5=cv2.dilate(H.astype(np.uint8),np.ones((3,3),np.uint8),iterations=max(1,int(round(5*k))))>0
    M=(d3&cand&~small)|(d5&cand&(l<.24)&~small)|(d2&op&(l<.2)&~small)   # dark hair shadows next to the face / neck count as hair too
    # eyes = small dark blobs inside the face (the highest big skin region); small blobs elsewhere (hair ties, hair shadows behind the body) are hair
    skin=(op&(l>.8)&(s>.15)&((h<=42)|(h>=345))).astype(np.uint8)
    ns,sl,sst,sc=cv2.connectedComponentsWithStats(skin,connectivity=8)
    face=[i for i in range(1,ns) if sst[i,4]>=200*k*k]
    eyes=np.zeros(l.shape,bool); hairy=np.zeros(l.shape,bool)
    if face:
        fi=min(face,key=lambda i:sc[i][1]); fx,fy,fw,fh=sst[fi][:4]; m3=int(3*k)
        n2,l2,st2,c2=cv2.connectedComponentsWithStats(small.astype(np.uint8),connectivity=8)
        for j in range(1,n2):
            cx,cy=c2[j]
            if fx-m3<=cx<=fx+fw+m3 and fy-m3<=cy<=fy+fh+m3: eyes|=(l2==j)
            elif l[l2==j].mean()<.44: hairy|=(l2==j)
    else:
        n2,l2,st2,c2=cv2.connectedComponentsWithStats(small.astype(np.uint8),connectivity=8)
        for j in range(1,n2):
            if l[l2==j].mean()<.44: hairy|=(l2==j)
    eye=cv2.dilate(eyes.astype(np.uint8),np.ones((3,3),np.uint8),iterations=max(2,int(round(3*k))))>0   # eyes and their rims stay untouched
    M=M|(cv2.dilate(hairy.astype(np.uint8),np.ones((3,3),np.uint8),iterations=max(1,int(round(2*k))))>0)&op&(l<.5)&hue
    # thick dark blobs (hair shadows behind the body, hair ties) are hair too; thin outlines are removed by the opening
    dk=(cand&(l<.24)).astype(np.uint8)
    dk=cv2.morphologyEx(dk,cv2.MORPH_OPEN,np.ones((ok,ok),np.uint8))
    nd,ld,_,_=cv2.connectedComponentsWithStats(dk,connectivity=8)      # keep only blobs that sit next to the hair mass (not shoe soles / leg outlines)
    near=cv2.dilate(H.astype(np.uint8),np.ones((3,3),np.uint8),iterations=max(2,int(round(10*k))))>0
    keep=[j for j in range(1,nd) if near[ld==j].any()]
    dk=cv2.dilate(np.isin(ld,keep).astype(np.uint8),np.ones((3,3),np.uint8),iterations=max(2,int(round(2*k))))>0
    M=M|(dk&op&(l<.3)&hue)
    return (M&~eye)|(M&H)
only=sys.argv[1:]; tot=0; worst=0; hp=0
for f in sorted(glob.glob(SRC+'\\*.png')):
    nm=os.path.basename(f)
    if only and not any(nm.startswith('f%02d-'%int(o)) for o in only): continue
    im=Image.open(f).convert('RGBA'); k=1.245 if '-e' in nm else 1.0
    for ncol in (150,120,96,72):
        q=im.quantize(colors=ncol,method=Image.FASTOCTREE,dither=Image.NONE).convert('RGBA')
        a=np.array(q); a[a[...,3]<128]=0
        M=hairmask(a,k); op=a[...,3]>=128
        a[...,2]=(a[...,2]&254)|(M&op).astype(np.uint8)       # blue LSB = 1 -> hair (read by maker.js); invisible (+-1/255)
        cols,inv=np.unique(a[op][:,:3],axis=0,return_inverse=True)
        if len(cols)<=255: break
    else: raise SystemExit('too many colors '+nm)
    worst=max(worst,len(cols)+1); hp+=int(M.sum())
    idx=np.zeros(a.shape[:2],np.uint8); idx[op]=(inv.reshape(-1)+1).astype(np.uint8)
    pal=np.zeros((256,3),np.uint8); pal[1:len(cols)+1]=cols
    p=Image.fromarray(idx); p=p.convert('P'); p.putpalette(pal.reshape(-1).tolist())
    out=DST+'\\'+nm; p.save(out,optimize=True,transparency=0); tot+=os.path.getsize(out)
print('MB',round(tot/1e6,1),'max palette',worst,'hair px',hp)

