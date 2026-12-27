import re,math
exec(open('mk2.py').read().split("cells=")[0])
X,Y=57.5,30.5;s=19.5;m=s/n
cells=''.join(f'M{X-s/2+x*m:.3f} {Y-s/2+y*m:.3f}h{m*k:.3f}v{m:.3f}h-{m*k:.3f}z' for y,r in enumerate(q.matrix) for x,k in [(g.start(),len(g.group())) for g in re.finditer('1+',''.join('1' if c else '0' for c in r))])
P=lambda r,a:(X+r*math.cos(math.radians(a)),Y+r*math.sin(math.radians(a)))
def line(r1,r2,a): (x,y),(u,v)=P(r1,a),P(r2,a);return f'M{x:.3f} {y:.3f}L{u:.3f} {v:.3f}'
C=lambda r,st,w,f='none':f'<circle cx="{X}" cy="{Y}" r="{r}" fill="{f}" stroke="{st}" stroke-width="{w}"/>'
arc=lambda i,r,sw:f'<path id="{i}" d="M{X-r} {Y}A{r} {r} 0 0 {sw} {X+r} {Y}"/>'
fine=''.join(line(26.1,27.2,a) for a in range(0,360,3)); grip=''.join(line(38.2,42.6,a*1.8) for a in range(200))
nums=''
for i,t in enumerate(['1.4','2','2.8','4','5.6','8','11']):
    a=180+(3-i)*-15;x,y=P(31.6,a);c='#ff6a3d' if t=='2.8' else '#d8d4ce'
    nums+=f'<text x="{x:.3f}" y="{y:.3f}" transform="rotate({a-180} {x:.3f} {y:.3f})" dy=".85" fill="{c}" font-weight="600">{t}</text>'
idx=line(25.9,28.4,180-15)
svg=f'''<svg viewBox="0 0 91 61"><defs>{arc('a',19.6,1)}{arc('b',21.3,0)}
<linearGradient id="e" x1=".12" y1=".08" x2=".88" y2=".92"><stop offset="0" stop-color="#a39d96"/><stop offset=".35" stop-color="#4a4643"/><stop offset=".7" stop-color="#24211f"/><stop offset="1" stop-color="#6b6661"/></linearGradient>
<linearGradient id="f" x1=".1" y1=".05" x2=".9" y2=".95"><stop offset="0" stop-color="#383432"/><stop offset=".55" stop-color="#181615"/><stop offset="1" stop-color="#23201f"/></linearGradient>
<radialGradient id="o" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="#ff8259"/><stop offset=".5" stop-color="#ff6a3d"/><stop offset="1" stop-color="#ee4f1e"/></radialGradient></defs>
{C(47,'url(#e)',.35,'url(#f)')}<path d="{grip}" stroke="#0a0909" stroke-width=".62"/>{C(43.6,'url(#e)',.3)}{C(37,'url(#e)',.4,'#121110')}
<g font-family="Archivo" font-size="2.5" text-anchor="middle">{nums}</g><path d="{fine}" stroke="#77716b" stroke-width=".18"/><path d="{idx}" stroke="#ff6a3d" stroke-width=".6"/>
{C(24.6,'url(#e)',.5,'#0d0c0b')}{C(17.6,'#000',1.2,'#000')}{C(17,'none',0,'url(#o)')}
<g font-family="Archivo" font-size="2.35" text-anchor="middle" fill="#f2eee8"><text font-weight="700" letter-spacing=".22" style="font-stretch:125%"><textPath href="#a" startOffset="50%">SHOTBYS.ART</textPath></text><text font-weight="500" letter-spacing=".06"><textPath href="#b" startOffset="50%">Scannez pour voir mes photos</textPath></text></g>
<path d="{cells}" fill="#0d0c0b" shape-rendering="crispEdges"/></svg></div>'''
exec(open('mk2.py').read().replace("cells=","_=",1))if 0 else None
h=open('c.html').read();a=h.index('<svg');b=h.index('</svg></div>')+12
open('c.html','w').write(h[:a]+svg+h[b:])
