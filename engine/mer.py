import numpy as np
from PIL import Image, ImageFilter, ImageDraw
rng=np.random.default_rng(5)
def fbm(h,w,octs=6,seed=0):
    g=np.random.default_rng(seed); out=np.zeros((h,w),np.float32); amp=1; tot=0
    for o in range(octs):
        s=2**(o+2); n=g.random((s,s)).astype(np.float32)
        out+=amp*np.asarray(Image.fromarray((n*255).astype(np.uint8)).resize((w,h),Image.BICUBIC)).astype(np.float32)/255
        tot+=amp; amp*=0.55
    return out/tot
H,W=960,1520
X,Y=np.meshgrid(np.arange(W),np.arange(H))
img=np.zeros((H,W,3),np.float32); hz=380
t=np.clip(Y/hz,0,1)[...,None]
img[:]=np.array([0.55,0.74,0.93])*(1-t)+np.array([0.99,0.88,0.74])*t
img+=np.exp(-(((X-1050)/380)**2+((Y-330)/140)**2))[...,None]*np.array([0.2,0.14,0.05])
m=fbm(1,W,6,41)[0]; ridge=(300+60*(m-0.5)*2.4-30*np.sin(np.arange(W)/W*3)).astype(int)
mn=fbm(H,W,6,42)
for x in range(W):
    r=ridge[x]; img[r:hz,x]=np.array([0.80,0.62,0.56])*(0.82+0.28*mn[r:hz,x,None])
wn=fbm(H,W,5,43); tw=np.clip((Y-hz)/(H-hz),0,1)[...,None]
water=np.array([0.47,0.82,0.83])*(1-tw)+np.array([0.10,0.52,0.60])*tw
water=water+((np.sin(Y*0.35+wn*18)*0.5+0.5)*0.04)[...,None]
img=np.where((Y>=hz)[...,None],water,img)
for x in range(W):
    r=ridge[x]; h=hz-r; img[hz:hz+h//2,x]=img[hz:hz+h//2,x]*0.75+np.array([0.75,0.62,0.6])*0.25
salt=fbm(H,W,7,44)
for _ in range(22):
    cx,cy=rng.integers(80,W-80),rng.integers(hz+30,hz+300); rx=rng.uniform(25,110)*(0.5+(cy-hz)/300); ry=rx*rng.uniform(0.12,0.2)
    mk=((X-cx)/rx)**2+((Y-cy)/ry)**2<1
    img[mk]=np.array([0.97,0.96,0.92])*(0.82+0.2*salt[mk][:,None])
    sh=(((X-cx)/rx)**2+((Y-cy-ry*0.9)/(ry*0.6))**2<1)&~mk; img[sh]*=0.8
edge=(700+60*np.sin(X/140)+80*(fbm(1,W,5,45)[0][X]-0.5)*3).astype(np.float32)
fg=Y>edge
crust=np.array([0.96,0.95,0.91])*(0.84+0.2*salt[...,None])
cr=Image.new('L',(W,H),0); d=ImageDraw.Draw(cr)
for _ in range(45):
    x0,y0=rng.integers(0,W),rng.integers(760,H); pts=[(x0,y0)]
    for k in range(5): x0+=rng.integers(-70,70); y0+=rng.integers(-15,15); pts.append((x0,y0))
    d.line(pts,fill=255,width=2)
crk=np.asarray(cr.filter(ImageFilter.GaussianBlur(0.8))).astype(np.float32)/255
crust=crust*(1-0.15*crk[...,None])
img=np.where(fg[...,None],crust,img)
sl=(Y>edge-5)&(Y<=edge); img[sl]=img[sl]*0.85
Image.fromarray((img.clip(0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.5)).save('/home/claude/assets/mer-morte-v2.jpg',quality=90)
