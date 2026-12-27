import segno,re
q=segno.make('https://shotbys.art',error='m',micro=False);n=len(q.matrix);s=24.0;m=s/n
cells=''.join(f'M{45.5-s/2+x*m:.3f} {34-s/2+y*m:.3f}h{m*k:.3f}v{m:.3f}h-{m*k:.3f}z' for y,r in enumerate(q.matrix) for x,k in [(g.start(),len(g.group())) for g in re.finditer('1+',''.join('1' if c else '0' for c in r))])
open('c.html','w').write(f'''<!DOCTYPE html><meta charset=utf-8><link rel=stylesheet href=fonts/fonts.css><style>
@page{{size:91mm 61mm;margin:0}}*{{box-sizing:border-box;margin:0}}body{{font-family:Archivo;-webkit-print-color-adjust:exact}}
.c{{width:91mm;height:61mm;position:relative;overflow:hidden;background:#0d0c0b;color:#f2eee8;break-after:page}}.c:last-child{{break-after:auto}}.c>*{{position:absolute}}svg{{left:0;top:0;width:91mm;height:61mm}}
.n{{left:8.4mm;top:9mm;font-weight:800;font-stretch:125%;font-size:39pt;line-height:.93;letter-spacing:-.02em}}
.r,.k{{bottom:9mm;font-size:8pt;line-height:1.5;font-weight:500}}.r{{left:9mm;color:#ff6a3d}}.k{{left:42.6mm}}
</style>
<div class=c style="background:#ff6a3d"><svg viewBox="0 0 91 61"><path d="M12 16H31L34.5 9.6H56.5L60 16H79A3 3 0 0 1 82 19V49A3 3 0 0 1 79 52H12A3 3 0 0 1 9 49V19A3 3 0 0 1 12 16Z" fill="none" stroke="#0d0c0b" stroke-width="2.2" stroke-linejoin="round"/><path d="M15 11.6h9v4.4h-9zM69 22h7v3.4h-7z" fill="#0d0c0b"/><path d="{cells}" fill="#0d0c0b" shape-rendering="crispEdges"/></svg></div>
<div class=c><div class=n>SPASKO<br>SPASOV</div><div class=r>Photographe<br>Froideville, Suisse</div><div class=k>shotbys.art<br>@shotbys7<br>spaskospasov94@gmail.com</div></div>''')
