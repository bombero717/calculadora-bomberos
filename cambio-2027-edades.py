"""Tanda 2 del cambio a 2027: edad ordinaria (LGSS, DT 7.ª: 65 con 38 años y 6 meses, o 67) y 100 % con 37 años (DT 9.ª).
Solo fichas jubilacion-*, categorías y respuestas del chat. Lo dudoso no se toca: va a /tmp/mano-edades.json."""
import re,glob,json
K=re.compile(r'66 años y (?:10|diez) meses|\b66 y 10\b|38 años y (?:3|tres) meses|\b38 y 3 meses|\b6[0-4] años y (?:10|diez) meses|36 años y (?:6|seis) meses')
corte=re.compile(r'((?<!art)(?<!arts)(?<!núm)[.?!]["»)]*\s+|\n|</(?:p|li|div|td|h\d|dd|summary)>)')
AN=r'(?:en|desde|a partir de|para)(?: el 1 de enero de)? 2027'
mano=[]; n=0
def base(g):
    g=re.sub(r'(67 años?) \([^()]*66 años y (?:10|diez) meses[^()]*\)',r'\1',g)
    g=re.sub(r'66 años y (?:10|diez) meses(</strong>)?,? en 2026',r'67 años\1',g); g=re.sub(r'66 años y (?:10|diez) meses','67 años',g); g=re.sub(r'\b66 y 10( meses)?\b','67',g)
    g=re.sub(r'38 años y (?:3|tres) meses','38 años y 6 meses',g).replace('38 y 3 meses','38 y 6 meses')
    g=re.sub(r'\b(6[0-4]) años y (?:10|diez) meses',lambda m:f'{int(m[1])+1} años',g)
    if re.search(r'100 ?%|todo|entera|completa|porcentaje',g): g=re.sub(r'36 años y (?:6|seis) meses','37 años',g)
    g=re.sub(r'\bEn 2026\b','Desde 2027',g); g=re.sub(r'\ben 2026\b','desde 2027',g)
    return g
def frase(f,d):
    global n
    if not K.search(f): return f
    o=f; f=re.sub(r'36 años y 6 meses en 2026(?:,? y| \(|,|;)? ?(?:los )?37(?: años)? (?:desde|en|a partir de) 2027\)?','37 años',f)
    if '2027' in f:   # regla de 2026 completa + coletilla de 2027 al final: sobra la coletilla
        m=re.search(r'[;,:(—–-]? ?(?:y )?(?:a )?'+AN+r'.*$',f,re.S)
        q=f[:m.start()] if m else ''; r=f[m.start():] if m else ''
        fin=re.search(r'\s*\((?:arts?\.|DT|disposici)[^()]*\)["»]?\s*$',r); r2=r[:fin.start()] if fin else r
        ok=m and re.search('66 años y 10',q) and re.search('38 años y 3',q) and not K.search(re.sub('38 años y 6 meses','',r2)) and len(r2)<170 and '2027' not in q
        ok=ok and all(r2.count(f'<{t}')==r2.count(f'</{t}') for t in('strong','a','em','span')) and r2.count('(')==r2.count(')') and '"' not in r2.rstrip('"')
        if not ok: mano.append((d,o)); return o
        cola='"' if r2.endswith('"') else ''
        f=q.rstrip(' ;,:(—–')+(fin[0] if fin else '')+cola
    if re.search(r'2025|cumpl[aei][^.]{0,25}2026|naci|ejemplo|simula',f) or re.search(r'38 años y 6 meses|38 años y medio',f): mano.append((d,o)); return o
    g=base(f)
    if K.search(g) or len(re.findall(r'\b67\b',g))>1 or g.count('2027')>1 or re.search(r'(?<!del )(?<!Decreto )\b2026\b',re.sub(r'(RDL?|Decreto(?:-ley)?|Orden|criterio|Ley)[^.]{0,25}2026','',g)): mano.append((d,o)); return o
    n+=1; return g
def texto(t,d): return ''.join(x if i%2 else frase(x,d) for i,x in enumerate(corte.split(t)))
def pagina(t,d): return ''.join(x if i%2 else texto(x,d) for i,x in enumerate(re.split(r'(<script(?![^>]*ld\+json).*?</script>|<style.*?</style>)',t,flags=re.S)))
k=0
for p in sorted(glob.glob('jubilacion-*/index.html')+glob.glob('categoria-*.html')):
    if p.startswith(('jubilacion-ordinaria/','jubilacion-discapacidad/')): continue
    t=open(p,encoding='utf-8',newline='').read(); g=pagina(t,p)
    if g!=t: k+=1; open(p,'w',encoding='utf-8',newline='').write(g)
s=open('faqs-source.json',encoding='utf-8').read(); F=json.loads(s); c=0
for f in F:
    g=texto(f['respuesta'],'chat:'+f['id'])
    if g!=f['respuesta']: f['respuesta']=g; c+=1
open('faqs-source.json','w',encoding='utf-8').write(json.dumps(F,ensure_ascii=False,indent=2)+('\n' if s.endswith('\n') else ''))
json.dump(mano,open('/tmp/mano-edades.json','w'),ensure_ascii=False)
print('páginas',k,'· chat',c,'· frases',n,'· a mano',len(mano))
