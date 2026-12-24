"""Tanda 16 del cambio a 2027: 39 años y el 100 %, pie de página 2027 y sueltos."""
import re,glob,json
A=[' Para ese 100 % se piden 37 años.',' El 100 % se alcanza con 37 años.',' Para el porcentaje completo bastan 37 años.',' Con 37 años ya se llega al 100 %.',' El tope del 100 % pide 37 años, así que lo cumples de sobra.',' Lo que se exige para el 100 % son 37 años.']
s=open('faqs-source.json',encoding='utf-8').read(); F=json.loads(s); n=c=0
Q=r'[^"<?]*39 (?:años )?cotizados[^"<?]*(?:\. ¿[^"<?]*)?\?'
for p in sorted(glob.glob('jubilacion-*/index.html')):
    t=o=open(p,encoding='utf-8',newline='').read(); a=A[n%6]
    def f1(m): return m[0] if re.search(r'\b37 años',m[2]) or '38' not in m[2] else m[1]+m[2]+a+m[3]
    t=re.sub(r'("name": "'+Q+r'".{0,200}?"text": ")([^"]*)(")',f1,t,flags=re.S)
    t=re.sub(r'(<span>'+Q+r'</span>.{0,900}?leading-7">)(.*?)(</div>)',f1,t,flags=re.S)
    if t!=o:
        n+=1; open(p,'w',encoding='utf-8',newline='').write(t); d='/'+p[:-10]
        for f in F:
            if f['url']==d and re.fullmatch(Q,f['pregunta']) and '38' in f['respuesta'] and not re.search(r'\b37 años',f['respuesta']): f['respuesta']+=a; c+=1
def r(p,*x):
    t=open(p,encoding='utf-8',newline='').read()
    for a,b in x: assert a in t,(p,a); t=t.replace(a,b)
    open(p,'w',encoding='utf-8',newline='').write(t)
V='haberte jubilado a la edad ordinaria, sin anticipo'; Y='haberte jubilado al menos un año después de tu edad ordinaria'
r('jubilacion-medicos-anestesistas/index.html',(V,Y)); r('jubilacion-vendedores-once/index.html',(V,Y)); r('jubilacion-agentes-forestales/index.html',('Forestal y Medio Ambiente</a>..','Forestal y Medio Ambiente</a>.'))
t=open('preguntas-frecuentes.html',encoding='utf-8',newline='').read(); t,k=re.subn(r'ver preguntas 12 a 14 más(\s+)abajo',r'ver preguntas 34, 36 y 37, más\1abajo',t); print('12 a 14:',k); open('preguntas-frecuentes.html','w',encoding='utf-8',newline='').write(t)
for f in F: f['respuesta']=f['respuesta'].replace('ver preguntas 12 a 14 más abajo','ver las preguntas 34, 36 y 37 de la página de preguntas frecuentes')
z=0
for p in glob.glob('**/*.html',recursive=True):
    t=open(p,encoding='utf-8',newline='').read(); y=re.sub(r'©(\s*)2026(\s+calculatujubilacion)',r'©\g<1>2027\2',t)
    if y!=t: z+=1; open(p,'w',encoding='utf-8',newline='').write(y)
open('faqs-source.json','w',encoding='utf-8').write(json.dumps(F,ensure_ascii=False,indent=2)+('\n' if s.endswith('\n') else ''))
print('39 años: fichas',n,'chat',c,'· pies',z)
