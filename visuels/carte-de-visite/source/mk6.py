import math
h=open('c.html').read()
X,Y=-15.6,30.5
P=lambda r,a:(X+r*math.cos(math.radians(a)),Y+r*math.sin(math.radians(a)))
def line(r1,r2,a): (x,y),(u,v)=P(r1,a),P(r2,a);return f'M{x:.3f} {y:.3f}L{u:.3f} {v:.3f}'
grip=''.join(line(101,104.6,a*.72) for a in range(-28,29))
C=lambda r,st,w,f='none':f'<circle cx="{X}" cy="{Y}" r="{r}" fill="{f}" stroke="{st}" stroke-width="{w}"/>'
x0,x1,N=9.1,80.2,60
t=''.join(f'M{x0+(x1-x0)*i/N:.3f} 38.2v{1.7 if i%5==0 else 1.0}' for i in range(N+1) if i!=28)
xm=x0+(x1-x0)*28/N
bg=f'''<svg viewBox="0 0 91 61"><defs><linearGradient id="h" x1=".2" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#2c2927"/><stop offset=".5" stop-color="#171514"/><stop offset="1" stop-color="#262322"/></linearGradient><linearGradient id="i" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5d5853"/><stop offset="1" stop-color="#2b2826"/></linearGradient></defs>
{C(110,'url(#i)',.35,'url(#h)')}<path d="{grip}" stroke="#0a0909" stroke-width=".68"/>{C(105.5,'url(#i)',.3)}{C(100,'url(#i)',.35,'#0d0c0b')}
<path d="{t}" stroke="#77716b" stroke-width=".18"/><path d="M{xm:.3f} 37.6v2.9" stroke="#ff6a3d" stroke-width=".6"/></svg>'''
k=h.index('<div class=c><div class=n>')+len('<div class=c>')
h=h[:k]+bg+h[k:]
h=h.replace('.r,.k{bottom:9mm;','.r,.k{top:42.2mm;').replace('line-height:1.5;','line-height:1.35;').replace('left:42.6mm','left:42.3mm').replace('.n{left:8.4mm;top:9mm','.n{left:8.4mm;top:8mm')
h=h.replace('font-size:39pt','font-size:32pt').replace('left:8.4mm;top:8mm','left:8.55mm;top:10mm')
open('c.html','w').write(h)
