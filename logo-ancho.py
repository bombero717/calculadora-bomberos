import re,sys
"""Ensancha la caja del logo de la cabecera si el SVG es apaisado (ancho/alto > 1,25).
Uso: python3 logo-ancho.py jubilacion-xxx [jubilacion-yyy ...]
Caja: alto 140 px escritorio / 95 px móvil; ancho según la forma, máx. 220 / 130 px."""
L="vendedores-once policia-portuaria practicos-puerto trabajadores-matadero escritores inspectores-buques amarradores-puerto funcionarios-union-europea medicos-psiquiatras tecnicos-proteccion-radiologica interventores bomberos-aeropuerto examinadores-trafico auxiliares-conversacion maestros-educacion-especial pas-universitario operarios-industria-ceramica acuicultores soladores funcionarios-gestion-procesal compositores ingenieros-electronica-automatica tropa-marineria operarios-linea-montaje-automocion".split()
sel=[a.strip("/").removeprefix("jubilacion-") for a in sys.argv[1:]]
if not sel: sys.exit(__doc__)
for n in sel:
    p=f"jubilacion-{n}/index.html"
    s=open(p,encoding='utf-8').read()
    if 'logo-ancho' in s: print(n,'ya');continue
    m=re.search(r'(<div class=")(shrink-0 md:absolute[^"]*?)(w-\[\d+px\] h-\[95px\] md:w-\[\d+px\] md:h-\[140px\])([^"]*"[^>]*><svg[^>]*viewBox=")([\d.\- ]+)"',s)
    if not m: print(n,'SIN');continue
    v=list(map(float,m.group(5).split()));r=v[2]/v[3]
    if r<=1.25: print(n,'no es apaisado',round(r,2));continue
    mw=min(130,round(95*r)); dw=min(220,round(140*r))
    css=f'<style>.logo-caja{{width:{mw}px!important}}@media (min-width:768px){{.logo-ancho{{padding-right:{dw+20}px!important}}.logo-caja{{width:{dw}px!important}}}}</style>\n            '
    s=s.replace(m.group(0),m.group(1)+'logo-caja '+m.group(2)+m.group(3)+m.group(4)+m.group(5)+'"',1)
    s,k=re.subn(r'<div class="md:relative md:pr-40">',css+'<div class="md:relative md:pr-40 logo-ancho">',s,count=1)
    open(p,'w',encoding='utf-8').write(s);print(n,round(r,2),mw,dw,k)
