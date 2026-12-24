"""Tanda 1 del cambio a 2027: base reguladora (LGSS, DT 40.ª): 304 mejores bases de los últimos 308 meses.
No toca scripts, normativa.html, preguntas-frecuentes.html de la raíz ni frases con 2027 (van a mano)."""
import re,glob,json
B=re.compile(r'\b30[24]\b(?!/)(?=[^.]{0,60}(?:bases|meses|mejores))|25 años y (?:4|cuatro) meses|352,33')
corte=re.compile(r'((?<!art)(?<!arts)(?<!núm)[.?!]["»)]*\s+|\n|</(?:p|li|div|td|h\d|dd|summary)>)')
mano=[]; n=0
def frase(f,d):
    global n
    if not B.search(f): return f
    if '2027' in f or '2037' in f and '2026' in f and 'En 2026' not in f and 'en 2026' not in f: mano.append((d,f)); return f
    g=f.replace('304 meses','308 meses').replace('304 últimos meses','308 últimos meses').replace('304 anteriores','308 anteriores')
    g=re.sub(r'\b302\b(?!/)','304',g); g=re.sub(r'25 años y (4|cuatro) meses','25 años y 8 meses',g).replace('352,33','354,67')
    g=re.sub(r'\b2 (peores|más bajas|de menor)',r'4 \1',g); g=re.sub(r'\bdos (peores|más bajas)',r'cuatro \1',g)
    g=re.sub(r'\b([Ee]n|[Pp]ara|[Dd]urante|regla transitoria de|base reguladora de) 2026\b',r'\1 2027',g)
    if g==f or re.search(r'2026',g) and not re.search(r'(RDL?|Decreto|Orden|criterio)[^.]{0,25}2026',g): mano.append((d,f)); return f
    n+=1; return g
def texto(t,d): return ''.join(x if i%2 else frase(x,d) for i,x in enumerate(corte.split(t)))
def pagina(t,d):
    P=re.split(r'(<script(?![^>]*ld\+json).*?</script>|<style.*?</style>)',t,flags=re.S)
    return ''.join(x if i%2 else texto(x,d) for i,x in enumerate(P))
tocadas=0
for p in sorted(glob.glob('**/*.html',recursive=True)):
    if p.startswith(('node_modules','vendor')) or p in('normativa.html','preguntas-frecuentes.html'): continue
    t=open(p,encoding='utf-8',newline='').read(); g=pagina(t,p)
    if g!=t: tocadas+=1; open(p,'w',encoding='utf-8',newline='').write(g)
s=open('faqs-source.json',encoding='utf-8').read(); F=json.loads(s); c=0
for f in F:
    g=texto(f['respuesta'],'chat:'+f['id'])
    if g!=f['respuesta']: f['respuesta']=g; c+=1
open('faqs-source.json','w',encoding='utf-8').write(json.dumps(F,ensure_ascii=False,indent=2)+('\n' if s.endswith('\n') else ''))
print('páginas',tocadas,'· respuestas del chat',c,'· frases',n,'· a mano',len(mano))
json.dump(mano,open('/tmp/mano-bases.json','w'),ensure_ascii=False)
