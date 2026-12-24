"""militar.py ficha1 ficha2 …: añade a cada ficha, detrás de su pregunta de la mili, «Fui militar profesional y luego cambié de trabajo. ¿Puedo cobrar más pensión?».
El texto es el aprobado el 24-12-2026 (docs/control/2026-12-24-ex-militares.md) y se copia tal cual de jubilacion-escoltas. Si la ficha no tiene pregunta de la mili, lo dice y no la toca."""
import re,sys
R='/home/claude/calculadora-bomberos/'; Q='Fui militar profesional y luego cambié de trabajo. ¿Puedo cobrar más pensión?'
def lee(f): return open(R+f'jubilacion-{f}/index.html',encoding='utf-8',newline='').read()
def tarjeta(t,rx):
    m=re.search(r'<span>([^<]*(?:'+rx+r')[^<]*)</span>',t)
    if not m: return None
    i=t.rindex('<details',0,m.start()); j=t.index('</details>',m.end())+10; return i,j,m[1]
M=lee('escoltas'); i,j,_=tarjeta(M,'Fui militar profesional'); b=M[i:j]; CV=b[b.index('leading-7">')+11:b.rindex('</div>')]
CJ=re.search(r'"name": "'+re.escape(Q)+r'".*?"text": ("(?:[^"\\]|\\.)*")',M,flags=re.S)[1]
for f in sys.argv[1:]:
    t=lee(f)
    if Q in t: print(f,'ya la tiene'); continue
    c=tarjeta(t,'(?i:la mili|servicio militar)')
    if not c: print(f,'SIN PREGUNTA DE LA MILI'); continue
    i,j,q=c; d=t[i:j]; ind=re.search(r'[ \t]*$',t[:i])[0]; k=re.search(r'<div class="[^"]*">',d[d.index('</summary>'):]); k=d.index('</summary>')+k.end()
    n=d[:k].replace(q,Q)+CV+d[d.rindex('</div>'):]
    t=t[:j]+'\n'+ind+n+t[j:]
    m=re.search(r'\{\s*"@type": "Question",\s*"name": "'+re.escape(q)+r'".*?"text": "(?:[^"\\]|\\.)*"\s*\}\s*\}',t,flags=re.S)
    if m:
        x=m[0].replace('"'+q+'"','"'+Q+'"'); x=re.sub(r'"text": "(?:[^"\\]|\\.)*"',lambda _:'"text": '+CJ,x); s=re.search(r'\n[ \t]*$',t[:m.start()]); t=t[:m.end()]+','+(s[0] if s else ' ')+x+t[m.end():]
    open(R+f'jubilacion-{f}/index.html','w',encoding='utf-8',newline='').write(t); print(f,'añadida tras «'+q+'»','con datos para Google' if m else 'OJO: sin datos para Google')
