from pypdf import PdfReader,PdfWriter
from pypdf.generic import RectangleObject as R
r=PdfReader('raw.pdf');w=PdfWriter();print(len(r.pages),r.pages[0].mediabox);m=72/25.4
for p in r.pages:
    W,H=map(float,p.mediabox[2:]);p.trimbox=R([3*m,3*m,W-3*m,H-3*m]);p.bleedbox=R([0,0,W,H]);w.add_page(p)
w.write('../carte-de-visite-shotbys.pdf')
