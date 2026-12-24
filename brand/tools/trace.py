"""Trace Jessica's Designer draft into two clean vector layers (dark green, sage).
Each pixel is unmixed into background + dark + sage coverage, so anti-aliased dark edges
don't leak into the sage layer; coverage maps are upscaled, smoothed and traced with potrace."""
import numpy as np, os, subprocess, re, json, sys, tempfile
from PIL import Image, ImageFilter
S=6
if len(sys.argv)!=3: sys.exit('usage: python trace.py <1024x1024 source PNG> <output paths.json>')
W=tempfile.mkdtemp()
a=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(np.float32)
bg=np.array([246,243,238],np.float32); dk=np.array([30,42,24],np.float32); sg=np.array([129,141,109],np.float32)
M=np.stack([dk-bg,sg-bg],1)                      # 3x2
pinv=np.linalg.pinv(M)                            # 2x3
cov=(a-bg)@pinv.T                                 # HxWx2
cov=np.clip(cov,0,1.2)
# the old tagline is grey; drop it (it unmixes mostly as dark+sage)
cov[640:700,280:720]=0
# the needle is redrawn cleanly in build.py; remove the traced one
TIP=np.array([865.,675.]); TOP=np.array([965.,484.])
yy,xx=np.mgrid[0:1024,0:1024]; P=np.stack([xx,yy],-1).astype(np.float32)
u=(TOP-TIP)/np.linalg.norm(TOP-TIP); t=(P-TIP)@u; d=np.abs((P-TIP)@np.array([-u[1],u[0]]))
cov[(t>-6)&(t<np.linalg.norm(TOP-TIP)+8)&(d<10),0]=0
def up(c,sigma):
    im=Image.fromarray((np.clip(c,0,1)*255).astype(np.uint8)).resize((1024*S,1024*S),Image.BICUBIC)
    return np.asarray(im.filter(ImageFilter.GaussianBlur(S*sigma)))
dark=up(cov[...,0],0.9)>100
# the free thread is smoothed more than the sketchy wraps on the spool, so its edges read clean
sg_soft=up(cov[...,1],0.9); sg_smooth=up(cov[...,1],1.6)
xx=np.arange(1024*S)[None,:]/S
w=np.clip((xx-222)/14,0,1)                        # blend from spool (x<222) to free thread
sage=up(cov[...,1],1.25)>100
sage[:,int(200*S):]=False; sage[int(616*S):,:]=False   # keep only the wraps on the spool; the free thread is redrawn in build.py
def trace(mask,name):
    Image.fromarray(((~mask)*255).astype(np.uint8)).save(f'{W}/{name}.pbm')
    subprocess.run(['potrace','-s','--flat','-t',str(12*S*S),'-a','1.3','-O','1.0','-o',f'{W}/{name}.svg',f'{W}/{name}.pbm'],check=True)
    s=open(f'{W}/{name}.svg').read()
    g=re.search(r'<g transform="([^"]+)"[^>]*>(.*?)</g>',s,re.S)
    return g.group(1),' '.join(re.findall(r' d="([^"]+)"',g.group(2)))
import scipy.ndimage as nd
lab,_=nd.label(dark)
spool=np.zeros_like(dark)
for i,(ys,xs) in enumerate(nd.find_objects(lab)):      # the spool on its own (for the icon): shapes left of the name
    if xs.stop<222*S and ys.start>400*S: spool|=lab==i+1
out={n:trace(m,n) for n,m in (('dark',dark),('sage',sage),('spool',spool))}
out['scale']=1/S
json.dump(out,open(sys.argv[2],'w'))
print({k:len(v[1]) for k,v in out.items() if k!='scale'})
