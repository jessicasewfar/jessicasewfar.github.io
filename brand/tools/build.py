"""Draw the final Jessica Sew Far logo (v4) as SVG. See README.md."""
import json, math, os
from textpath import Font, shape, width
HERE=os.path.dirname(os.path.abspath(__file__))
FONTS=os.environ.get('BRAND_FONTS',os.path.join(HERE,'fonts'))
P=json.load(open(os.path.join(HERE,'paths.json')))
DARK='#1E2A18'; SAGE='#818D6D'; TAG='#515449'; BG='#F7F3EE'
TAGLINE='One Stitch, One Mile, One Adventure at a Time'
F=Font(os.path.join(FONTS,'Lato-Italic.ttf'))
# The free thread, from the spool through the loop to the needle's eye and the tail, follows the
# centreline of Jessica's drawing, redrawn as one smooth stroke so it stays crisp at any size.
THREAD=[(82,573.4),(105,579.7),(133,582.7),(160,579.7),(187,571.2),(208,566),(232,565),(252,566),(272,570),(292,575.5),(312,582),(332,590),(352,597),(372,603),
        (392,607.5),(412,610),(430,610),(450,604),(470,597),(483,591),(495,580),(505,567),(510,553),(505,541),
        (492,535),(475,536),(460,543),(452,555),(452,568),(458,580),(470,589),(488,592),(510,590),(530,585.5),
        (550,578.5),(570,573),(590,569),(610,568.5),(630,571),(650,576.5),(670,584),(690,592),(710,598.5),
        (730,602.5),(750,603),(770,601),(790,596.5),(810,588),(830,575),(850,560),(870,543.5),(890,527),
        (905,516),(922,507.5),(940,502.5),(956,501.5),(968,510),(975,528),(979,545),(977,558),(973,567)]
def _cr(P):
    P=[P[0]]+P+[P[-1]]; out=[]
    for i in range(1,len(P)-2):
        p0,p1,p2,p3=P[i-1],P[i],P[i+1],P[i+2]; n=max(2,int(math.dist(p1,p2)/0.6))
        for k in range(n):
            t=k/n; t2=t*t; t3=t2*t
            out.append(tuple(0.5*((2*p1[j])+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3) for j in (0,1)))
    out.append(P[-2]); return out
def thread_path(w=6.2, upto=None, tail=False):
    pts=_cr(THREAD)
    if upto: pts=[p for p in pts if p[0]<=upto]
    L=[0]
    for p,q in zip(pts,pts[1:]): L.append(L[-1]+math.dist(p,q))
    tot=L[-1]; left=[]; right=[]
    for i,(x,y) in enumerate(pts):
        a=pts[max(i-1,0)]; b=pts[min(i+1,len(pts)-1)]; dx,dy=b[0]-a[0],b[1]-a[1]; d=math.hypot(dx,dy) or 1
        nx,ny=-dy/d,dx/d; s=L[i]
        f=min(1,0.35+0.65*(tot-s)/40) if (tot-s<40 and (tail or not upto)) else 1   # the tail end tapers like a cut thread
        f*=min(1,max(4.6/w,4.6/w+(1-4.6/w)*(x-185)/30))   # same weight as the wraps while on the spool
        hw=w*f/2; left.append((x+nx*hw,y+ny*hw)); right.append((x-nx*hw,y-ny*hw))
    poly=left+right[::-1]
    return 'M'+' L'.join(f'{x:.2f},{y:.2f}' for x,y in poly)+' Z'
def needle_path():
    """slender needle, tip down-left, with an open eye at the top that the thread shows through"""
    tip=(865,675); top=(965,484); L=math.dist(tip,top); ux,uy=(top[0]-tip[0])/L,(top[1]-tip[1])/L; px,py=-uy,ux
    P=lambda a,b:(tip[0]+ux*a+px*b, tip[1]+uy*a+py*b)
    R=3.7; outer=[]
    for i in range(0,61):                      # one side, tip to top: tapers over the lower 70%
        a=(L-R)*i/60; w=R*min(1,(a/(0.7*L))**0.75) if a<0.7*L else R
        outer.append(P(a,w))
    for k in range(1,24):                      # round top
        th=math.pi*k/24; outer.append(P(L-R+R*math.sin(th),R*math.cos(th)))
    for i in range(60,-1,-1):
        a=(L-R)*i/60; w=R*min(1,(a/(0.7*L))**0.75) if a<0.7*L else R
        outer.append(P(a,-w))
    r=1.7; c0=L-28; c1=L-10; eye=[]
    for k in range(0,25): th=math.pi*k/24; eye.append(P(c1+r*math.sin(th),r*math.cos(th)))
    for k in range(0,25): th=math.pi+math.pi*k/24; eye.append(P(c0+r*math.sin(th),r*math.cos(th)))
    f=lambda pts:'M'+' L'.join(f'{x:.2f},{y:.2f}' for x,y in pts)+' Z'
    return f(outer)+' '+f(eye)
def wraps_path(w=4.6):
    """thread wound on the spool: soft, evenly spaced arcs; the ends tuck under the spool outline"""
    out=[]
    for i in range(8):
        if i==6: continue          # this wrap is the start of the loose thread
        y=481+i*15.2
        pts=_cr([(79,y),(105,y+7.5),(133,y+10.5),(160,y+7.5),(187,y-1)])
        left=[];right=[]
        for j,(x,yy) in enumerate(pts):
            a=pts[max(j-1,0)]; c=pts[min(j+1,len(pts)-1)]; dx,dy=c[0]-a[0],c[1]-a[1]; d=math.hypot(dx,dy) or 1
            nx,ny=-dy/d,dx/d; left.append((x+nx*w/2,yy+ny*w/2)); right.append((x-nx*w/2,yy-ny*w/2))
        out.append('M'+' L'.join(f'{x:.2f},{y:.2f}' for x,y in left+right[::-1])+' Z')
    return ' '.join(out)
def build(dark=DARK,sage=SAGE,tag=TAG,bg=BG,tagline=True,icon=False,size=27,cx=540,y=676):
    o=[]
    if bg: o.append(f'<rect width="1024" height="1024" fill="{bg}"/>')
    o.append('<clipPath id="barrel"><path d="M81,471 L183,471 L185,598 L160,604 L133,606 L106,604 L81,598 Z"/></clipPath>')
    o.append(f'<path d="{wraps_path()}" fill="{sage}" clip-path="url(#barrel)"/>')
    if icon: tagline=False
    for k,c in ((('spool' if icon else 'dark'),dark),):
        tr,d=P[k]; o.append(f'<g transform="scale({P['scale']}) {tr}"><path d="{d}" fill="{c}" fill-rule="evenodd"/></g>')
    if not icon: o.insert(2 if bg else 1, f'<path d="{thread_path()}" fill="{sage}"/>')
    if not icon: o.append(f'<path d="{needle_path()}" fill="{dark}" fill-rule="evenodd"/>')
    o.append(f'<path d="{thread_path(upto=238 if icon else 956.5, tail=icon)}" fill="{sage}"/>')   # thread in front of the needle up to the eye
    if tagline:
        w=width(F,TAGLINE,size,tracking=1)
        d,b,_,_=shape(F,TAGLINE,size,cx-w/2,y,tracking=1)
        o.append(f'<path d="{d}" fill="{tag}"/>')
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">\n'+'\n'.join(o)+'\n</svg>'
if __name__=='__main__':
    print(build())
