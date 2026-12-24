import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import RecordingPen

class Font:
    def __init__(self, path):
        self.path=path
        self.tt=TTFont(path)
        self.gs=self.tt.getGlyphSet()
        self.upem=self.tt['head'].unitsPerEm
        blob=hb.Blob.from_file_path(path)
        self.hbfont=hb.Font(hb.Face(blob))
        self.order=self.tt.getGlyphOrder()

def shape(font, text, size, x, y, tracking=0):
    """Return (svg d, bounds(xmin,ymin,xmax,ymax) in svg coords, list of per-glyph d)"""
    buf=hb.Buffer(); buf.add_str(text); buf.guess_segment_properties()
    hb.shape(font.hbfont, buf, {"kern":True,"liga":True,"calt":True})
    s=size/font.upem
    pen=SVGPathPen(font.gs); bp=BoundsPen(font.gs)
    cx=0; glyphs=[]
    for info,pos in zip(buf.glyph_infos, buf.glyph_positions):
        name=font.order[info.codepoint]
        t=(s,0,0,-s, x+(cx+pos.x_offset)*s, y-pos.y_offset*s)
        gp=SVGPathPen(font.gs)
        font.gs[name].draw(TransformPen(gp,t))
        font.gs[name].draw(TransformPen(pen,t))
        font.gs[name].draw(TransformPen(bp,t))
        glyphs.append((name, gp.getCommands(), t))
        cx+=pos.x_advance+tracking/s if s else 0
    return pen.getCommands(), bp.bounds, glyphs, cx*s

def width(font,text,size,tracking=0):
    return shape(font,text,size,0,0,tracking)[3]
