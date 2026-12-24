"""Tanda 17 del cambio a 2027: preguntas de autónomos con «en 2026» y tres frases sueltas."""
import re,json
def r(p,*x):
    t=open(p,encoding='utf-8',newline='').read()
    for a,b in x: t,n=re.subn(a,b,t); print(p[:40],n,a[:60])
    open(p,'w',encoding='utf-8',newline='').write(t)
r('jubilacion-autonomos/preguntas-frecuentes.html',(r'(¿[^?"<]*?) en 2026(\?| y cómo afecta)',r'\1\2'))
r('jubilacion-agricultores/index.html',(r'En el año 2026 se aplica','Se aplica'))
r('jubilacion-sacerdotes-religiosos/index.html',(r'Durante el año 2026, la cotización por','La cotización por'),(r'la norma de revalorización para el año 2026, cuyo','la norma de revalorización de cada año, cuyo'))
r('jubilacion-tecnicos-nominas-seguros-sociales/index.html',(r'((?:<strong>)?No existen(?:</strong>)?) en 2026',r'\1 hoy'),(r'No existen en <strong>2026</strong>','No existen hoy'))
r('jubilacion-creadores-contenido/index.html',(r'por lo que en 2026 la mayoría','por lo que la mayoría'))
s=open('faqs-source.json',encoding='utf-8').read(); F=json.loads(s); c=0
for f in F:
    g=f['respuesta'].replace('En el año 2026 se aplica','Se aplica').replace('Durante el año 2026, la cotización por','La cotización por').replace('la norma de revalorización para el año 2026, cuyo','la norma de revalorización de cada año, cuyo').replace('por lo que en 2026 la mayoría','por lo que la mayoría')
    if g!=f['respuesta']: f['respuesta']=g; c+=1
open('faqs-source.json','w',encoding='utf-8').write(json.dumps(F,ensure_ascii=False,indent=2)+('\n' if s.endswith('\n') else '')); print('chat',c)
