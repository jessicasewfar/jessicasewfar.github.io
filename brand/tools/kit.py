"""Final Jessica Sew Far logo kit (v4 artwork): every logo version, icon, favicon and social sizes."""
import sys,os,io
import cairosvg
from PIL import Image
from build import build, BG
import icons
if len(sys.argv)!=2: sys.exit('usage: python kit.py <output folder>')
OUT=sys.argv[1]
LIGHT=dict(dark='#F3F0EB',sage='#C9D8C3',tag='#E6E1D8')
for d in ('svg','png','social','web'): os.makedirs(f'{OUT}/{d}',exist_ok=True)

def bbox(tagline):
    png=cairosvg.svg2png(bytestring=build(bg=None,tagline=tagline).encode(),output_width=1024)
    return Image.open(io.BytesIO(png)).getbbox()
def frame(s,x,y,w,h,rx=0):
    s=s.replace('viewBox="0 0 1024 1024" width="1024" height="1024"',f'viewBox="{x:.1f} {y:.1f} {w:.1f} {h:.1f}" width="{w:.0f}" height="{h:.0f}"')
    return s.replace('<rect width="1024" height="1024"',f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx:.1f}"')
def fit(b,W,H,fill=0.8):
    """viewBox of aspect W:H that holds bbox b, the art taking `fill` of the limiting side"""
    x0,y0,x1,y1=b; bw,bh=x1-x0,y1-y0; cx,cy=(x0+x1)/2,(y0+y1)/2
    s=max(bw/(W*fill),bh/(H*fill)); w,h=W*s,H*s
    return (cx-w/2,cy-h/2,w,h)
def save(s,path,pw=None,ph=None):
    if path.endswith('.svg'): open(path,'w').write(s); return
    cairosvg.svg2png(bytestring=s.encode(),write_to=path,output_width=pw,output_height=ph)

B_tag=bbox(True); B_plain=bbox(False)
ICON=(54,420,240,635)                      # the spool, with the start of the thread leaving it
m=36
logos={'logo':(True,B_tag),'logo_no-tagline':(False,B_plain)}
for name,(tl,b) in logos.items():
    wide=(b[0]-m,b[1]-m,b[2]-b[0]+2*m,b[3]-b[1]+2*m)
    sq=fit(b,1,1,0.88)
    for suf,kw in (('',dict(bg=None)),('_light',dict(bg=None,**LIGHT)),('_cream',dict()),):
        s=build(tagline=tl,**kw)
        save(frame(s,*wide),f'{OUT}/svg/{name}{suf}.svg'); save(frame(s,*wide),f'{OUT}/png/{name}{suf}.png',2400)
        save(frame(s,*sq),f'{OUT}/svg/{name}_square{suf}.svg'); save(frame(s,*sq),f'{OUT}/png/{name}_square{suf}.png',1080)
# icon: the spool on its own
ic=fit(ICON,1,1,0.9)
for suf,kw in (('',dict(bg=None)),('_light',dict(bg=None,**LIGHT)),('_cream',dict())):
    s=build(icon=True,**kw)
    save(frame(s,*ic),f'{OUT}/svg/icon{suf}.svg'); save(frame(s,*ic),f'{OUT}/png/icon{suf}.png',1024)
# round JSF badge
for suf,kw in (('',dict(bg=None)),('_light',dict(bg=None,**LIGHT)),('_cream',dict())):
    s=icons.C(**kw,ring=kw.get('sage',icons.SAGE)); save(s,f'{OUT}/svg/badge{suf}.svg'); save(s,f'{OUT}/png/badge{suf}.png',1024)
# favicon / app icon: spool on a cream rounded square
fv=fit(ICON,1,1,0.78); fav=frame(build(icon=True),*fv,rx=fv[2]*0.2)
save(fav,f'{OUT}/web/favicon.svg'); save(fav,f'{OUT}/web/favicon-32.png',32); save(fav,f'{OUT}/web/favicon-192.png',192); save(fav,f'{OUT}/web/favicon-512.png',512)
ap=frame(build(icon=True),*fit(ICON,1,1,0.72))      # iOS rounds the corners itself
save(ap,f'{OUT}/web/apple-touch-icon.png',180)
# social
save(frame(build(icon=True),*fit(ICON,1,1,0.62)),f'{OUT}/social/profile-picture_1080.png',1080)      # circle-safe
save(frame(build(tagline=True),*fit(B_tag,1080,1080,0.86)),f'{OUT}/social/profile-picture_full-logo_1080.png',1080)
# YouTube banner: art inside the 1546x423 safe area that shows on every device
x0,y0,x1,y1=B_tag; bw,bh=x1-x0,y1-y0; s=max(bw/1400,bh/380); W,H=2560*s,1440*s; cx,cy=(x0+x1)/2,(y0+y1)/2
save(frame(build(tagline=True),cx-W/2,cy-H/2,W,H),f'{OUT}/social/youtube-banner_2560x1440.png',2560,1440)
save(frame(build(tagline=True),*fit(B_tag,1200,630,0.84)),f'{OUT}/social/link-preview_1200x630.png',1200,630)
save(frame(build(tagline=True),*fit(B_tag,1920,1080,0.7)),f'{OUT}/social/video-end-card_1920x1080.png',1920,1080)
for suf,kw in (('_green',dict(bg=None)),('_light',dict(bg=None,**LIGHT))):
    b=B_plain; save(frame(build(tagline=False,**kw),b[0]-m,b[1]-m,b[2]-b[0]+2*m,b[3]-b[1]+2*m),f'{OUT}/social/watermark{suf}_1200.png',1200)
print(sum(len(f) for _,_,f in os.walk(OUT)),'files')
