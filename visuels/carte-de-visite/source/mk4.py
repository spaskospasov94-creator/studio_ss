import segno,re
q=segno.make('https://shotbys.art',error='m',micro=False);n=len(q.matrix);s=20.0;m=s/n
cells=''.join(f'M{45.5-s/2+x*m:.3f} {30.5-s/2+y*m:.3f}h{m*k:.3f}v{m:.3f}h-{m*k:.3f}z' for y,r in enumerate(q.matrix) for x,k in [(g.start(),len(g.group())) for g in re.finditer('1+',''.join('1' if c else '0' for c in r))])
open('c.html','w').write(f'''<!DOCTYPE html><meta charset=utf-8><link rel=stylesheet href=fonts/fonts.css><style>
@page{{size:91mm 61mm;margin:0}}*{{box-sizing:border-box;margin:0}}body{{font-family:Archivo;-webkit-print-color-adjust:exact}}
.c{{width:91mm;height:61mm;position:relative;overflow:hidden;background:#0d0c0b;color:#f2eee8;break-after:page}}.c:last-child{{break-after:auto}}.c>*{{position:absolute}}svg{{left:0;top:0;width:91mm;height:61mm}}
.n{{left:8.4mm;top:9mm;font-weight:800;font-stretch:125%;font-size:39pt;line-height:.93;letter-spacing:-.02em}}
.r,.k{{bottom:9mm;font-size:8pt;line-height:1.5;font-weight:500}}.r{{left:9mm;color:#ff6a3d}}.k{{left:42.6mm}}
</style>
<div class=c><svg viewBox="0 0 91 61"><circle cx="45.5" cy="30.5" r="24.2" stroke="#ff6a3d" stroke-width="0.4" fill="none"/><circle cx="45.5" cy="30.5" r="30.5" stroke="#45413e" stroke-width="0.4" fill="none"/><circle cx="45.5" cy="30.5" r="37.5" stroke="#383532" stroke-width="0.4" fill="none"/><circle cx="45.5" cy="30.5" r="45.5" stroke="#2e2b29" stroke-width="0.4" fill="none"/><circle cx="45.5" cy="30.5" r="17.2" fill="#ff6a3d"/><defs><path id="a" d="M25.6 30.5A19.9 19.9 0 0 1 65.4 30.5"/><path id="b" d="M23.9 30.5A21.6 21.6 0 0 0 67.1 30.5"/></defs><g font-family="Archivo" font-size="2.35" text-anchor="middle" fill="#f2eee8"><text font-weight="700" letter-spacing=".22" style="font-stretch:125%"><textPath href="#a" startOffset="50%">SHOTBYS.ART</textPath></text><text font-weight="500" letter-spacing=".06"><textPath href="#b" startOffset="50%">Scannez pour voir mes photos</textPath></text></g><path d="{cells}" fill="#0d0c0b" shape-rendering="crispEdges"/></svg></div>
<div class=c><div class=n>SPASKO<br>SPASOV</div><div class=r>Photographe<br>Froideville, Suisse</div><div class=k>shotbys.art<br>@shotbys7<br>spaskospasov94@gmail.com</div></div>''')
