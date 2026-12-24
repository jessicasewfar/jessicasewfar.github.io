"""JSF spool icon concepts: JSF on the top of the spool, tagline on the spool."""
import math, os
import svgpathtools as sp
from textpath import Font, shape, width
import build as B
P=B.P
LATO=B.F; SERIF=Font(os.path.join(B.FONTS,'Gelasio-Bold.ttf'))
DARK,SAGE,TAG,BG='#1E2A18','#818D6D','#515449','#F7F3EE'
LINES=['One Stitch,','One Mile,','One Adventure','at a Time']
TAGLINE='One Stitch, One Mile, One Adventure at a Time'

def spool_d():
    tr,d=P['spool']; subs=sp.parse_path(d).continuous_subpaths()
    keep=[s for s in subs if not (s.bbox()[0]*0.1/6>105 and s.bbox()[1]*0.1/6<165 and (6144-0.1*s.bbox()[3])/6>428)]  # drop the hole in the top
    return tr,' '.join(s.d() for s in keep)

def glyphs_on(font,text,size,fx,y_of,cx=133,tracking=0.6,color=DARK):
    """place glyphs upright-to-curve along y=y_of(x), centred at cx"""
    W=width(font,text,size,tracking=tracking); _,_,gl,_=shape(font,text,size,0,0,tracking=tracking)
    out=[]
    for name,cmds,t in gl:
        adv=font.hbfont.get_glyph_h_advance(font.order.index(name))*size/font.upem
        gx=t[4]; mid=cx-W/2+gx+adv/2; y=y_of(mid); a=math.degrees(math.atan2(y_of(mid+0.5)-y_of(mid-0.5),1))
        # re-shape this glyph at origin then move its centre-bottom to (mid,y)
        d,_,_,_=shape(font,name and text[0] if False else '',size,0,0)
        out.append((name,mid,y,a,adv))
    return W,out

def text_on_curve(font,text,size,y_of,cx=133,tracking=0.6,color=DARK):
    W=width(font,text,size,tracking=tracking); _,_,gl,_=shape(font,text,size,0,0,tracking=tracking)
    parts=[]; xs=[g[2][4] for g in gl]+[W]
    for i,(name,cmds,t) in enumerate(gl):
        x0=xs[i]; x1=xs[i+1]; mid=(x0+x1)/2; X=cx-W/2+mid; Y=y_of(X)
        a=math.degrees(math.atan2(y_of(X+0.5)-y_of(X-0.5),1))
        parts.append(f'<path transform="translate({X:.2f},{Y:.2f}) rotate({a:.2f}) translate({-mid:.2f},0)" d="{cmds}"/>')
    return f'<g fill="{color}">'+''.join(parts)+'</g>'

def text_on_circle(font,text,size,cx,cy,r,start_deg=-90,tracking=0.6,color=DARK,inward=False):
    """glyphs around a circle clockwise, centred at start_deg (deg, -90 = top)"""
    W=width(font,text,size,tracking=tracking); _,_,gl,_=shape(font,text,size,0,0,tracking=tracking)
    xs=[g[2][4] for g in gl]+[W]; parts=[]
    for i,(name,cmds,t) in enumerate(gl):
        mid=(xs[i]+xs[i+1])/2; th=math.radians(start_deg)+(mid-W/2)/r*(-1 if inward else 1)
        X=cx+r*math.cos(th); Y=cy+r*math.sin(th); a=math.degrees(th)+(90 if not inward else -90)
        parts.append(f'<path transform="translate({X:.2f},{Y:.2f}) rotate({a:.2f}) translate({-mid:.2f},0)" d="{cmds}"/>')
    return f'<g fill="{color}">'+''.join(parts)+'</g>', W

def sag(y0,k=1.0):  # same curve as the thread wraps: dips ~10.5 at the centre of the barrel
    return lambda x: y0+k*10.5*(1-min(1,((x-133)/54)**2))

def jsf(color=DARK,size=19,y=446.5):
    W=width(SERIF,'JSF',size,tracking=1.5); d,_,_,_=shape(SERIF,'JSF',size,133-W/2,y,tracking=1.5)
    return f'<path d="{d}" fill="{color}"/>'

def base(dark,sage,bg,wraps=True,stub=238,vb=(27.6,408.1,238.9,238.9),skip=()):
    x,y,w,h=vb; o=[]
    if bg: o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{bg}"/>')
    o.append('<clipPath id="barrel"><path d="M81,471 L183,471 L185,598 L160,604 L133,606 L106,604 L81,598 Z"/></clipPath>')
    if wraps: o.append(f'<path d="{wraps_d(skip)}" fill="{sage}" clip-path="url(#barrel)"/>')
    tr,d=spool_d(); o.append(f'<g transform="scale({P["scale"]}) {tr}"><path d="{d}" fill="{dark}" fill-rule="evenodd"/></g>')
    o.append(f'<path d="{B.thread_path(upto=stub,tail=True)}" fill="{sage}"/>')
    return o

def wraps_d(skip=()):
    out=[]
    for part in B.wraps_path().split(' Z')[:-1]: out.append(part+' Z')
    idx=[i for i in range(8) if i!=6]
    return ' '.join(p for i,p in zip(idx,out) if i not in skip)

def svg(o,vb):
    x,y,w,h=vb
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}" width="{w*4:.0f}" height="{h*4:.0f}">\n'+'\n'.join(o)+'\n</svg>'

VB=(27.6,408.1,238.9,238.9)
def A(dark=DARK,sage=SAGE,tag=DARK,bg=BG,label=BG):
    """label band on the barrel: tagline in four lines, curved like the thread"""
    o=base(dark,sage,bg,skip=(1,2,3,4,5))
    top=sag(493); bot=sag(565)
    xs=[86+i for i in range(0,97)]
    pts=[(x,top(x)) for x in xs]+[(x,bot(x)) for x in xs[::-1]]
    o.insert(3 if bg else 2,f'<path d="M'+' L'.join(f'{x:.1f},{y:.1f}' for x,y in pts)+f' Z" fill="{label}" clip-path="url(#barrel)"/>')
    for x in (86,180):
        pass
    o.append(f'<path d="M'+' L'.join(f'{x:.1f},{top(x):.1f}' for x in xs)+f'" fill="none" stroke="{sage}" stroke-width="1.4" clip-path="url(#barrel)"/>')
    o.append(f'<path d="M'+' L'.join(f'{x:.1f},{bot(x):.1f}' for x in xs)+f'" fill="none" stroke="{sage}" stroke-width="1.4" clip-path="url(#barrel)"/>')
    for i,t in enumerate(LINES):
        o.append(text_on_curve(LATO,t,11.6 if i!=2 else 11.0,sag(506+i*15.0,0.85),color=tag))
    o.append(jsf(dark)); return svg(o,VB)

def Bw(dark=DARK,sage=SAGE,tag=DARK,bg=BG):
    """words wound on the spool: each tagline line takes the place of a wrap of thread"""
    o=base(dark,sage,bg,skip=(1,3,5,7))
    # wraps left at i=0,2,4 (y 481,511.4,541.8) and the loose thread; words on 1,3,5,7 positions
    for i,t in zip((1,3,5,7),LINES):
        o.append(text_on_curve(LATO,t,12.0 if i!=5 else 11.3,sag(481+i*15.2+4.2,0.95),color=tag))
    o.append(jsf(dark)); return svg(o,VB)

def C(dark=DARK,sage=SAGE,tag=TAG,bg=BG,ring=SAGE):
    """round badge: tagline around the spool, JSF on top of the spool"""
    cx,cy=135,515; R=118; vb=(cx-R-6,cy-R-6,2*R+12,2*R+12)
    o=base(dark,sage,None,stub=222,vb=vb)
    k=0.64; sx,sy=133,528
    o=[f'<g transform="translate({cx},{cy}) scale({k}) translate({-sx},{-sy})">']+o+[jsf(dark,size=19),'</g>']
    if bg: o.insert(0,f'<circle cx="{cx}" cy="{cy}" r="{R+6}" fill="{bg}"/>')
    o.append(f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="{ring}" stroke-width="2.2"/>')
    o.append(f'<circle cx="{cx}" cy="{cy}" r="{R-30}" fill="none" stroke="{ring}" stroke-width="1.2"/>')
    t1,_=text_on_circle(LATO,'One Stitch, One Mile,',15,cx,cy,R-19.5,start_deg=-90,tracking=1.2,color=tag)
    t2,_=text_on_circle(LATO,'One Adventure at a Time',15,cx,cy,R-9.5,start_deg=90,tracking=1.2,color=tag,inward=True)
    o+= [t1,t2]
    for deg in (180,0):
        th=math.radians(deg); o.append(f'<circle cx="{cx+(R-15)*math.cos(th):.1f}" cy="{cy+(R-15)*math.sin(th):.1f}" r="2.4" fill="{sage}"/>')
    return svg(o,vb)
