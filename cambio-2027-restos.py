"""Tanda 11 del cambio a 2027: últimos «en 2026» y «de 2026» de fichas y respuestas del chat."""
import re,glob,json
W=r'(?:\s|</?(?:strong|em|a|span)\b[^>]*>)+'
G=[(re.compile(a.replace('~',W).replace('@',r'(?:</?(?:strong|em|a|span)\b[^>]*>)*')),b) for a,b in [
(r'(39~(?:años~)?cotizados(?:~y~65~de~edad)?@)~en~2026',r'\1'),(r'(Cuánto~cobrarás)~en~2026',r'\1'),
(r'((?:edad~ordinaria|edad~de~jubilación|y~edad|tu~pensión|te~saldrá|[Ee]dad~ordinaria)@)\s+en~2026(?=\s*(?:<|y~el~hueco))',r'\1'),
(r'(los~topes|los~límites|[Ii]mportes|[Cc]uantías~y~límites|tipos~de~cotización)~de~2026',r'\1 de cada año'),(r'(el~tope|Techos|base~reguladora|sistema~dual|Solidaridad|pensión~máxima|la~nómina)~(?:en|de)~2026',r'\1'),
(r'(mínima~legal|máxima~pública|pensión~mínima|mínimo~garantizado|base~reguladora)~en~2026',r'\1'),
(r'\ben~2026~(cotizas~en)',r'\1'),(r'(TRLGSS:|General:)~en~2026,?',r'\1'),(r'En~2026,~(@)edad~ordinaria',r'\1edad ordinaria'),(r'En~2026~se~aplica','Se aplica'),(r'En~2026~el~INSS~calcula','El INSS calcula'),
(r'No~existen~en~2026','No existen hoy'),(r'vigente~en~2026~mejora','vigente mejora'),(r'dos~en~2026,~(cuatro~en~2027)',r'\1'),(r'(calendario)~de~2026',r'\1 de cada año'),
(r'(coeficientes~que~en~|poco~a~poco:~en~)2026(~son~más~bajos)',r'\g<1>2027\2'),
(r'En~2026,~(@)65~años',r'\g<1>65 años'),(r'(38~años~y~)3(~meses)',r'\g<1>6\2'),(r'66~años~y~10~meses','67 años'),(r'(67~años~en~otro~caso@)~en~2026',r'\1')]]
bal=lambda t:[t.count('<'+x)-t.count('</'+x) for x in('strong','a','em','span')]
def ap(t):
    for r,s in G:
        y=r.sub(s,t)
        if bal(y)==bal(t): t=y
        elif y!=t: print('etiquetas',r.pattern[:50])
    return t
k=c=0
for p in sorted(glob.glob('jubilacion-*/index.html')+glob.glob('categoria-*.html')):
    if p.startswith(('jubilacion-ordinaria/','jubilacion-discapacidad/','jubilacion-autonomos/')): continue
    o=open(p,encoding='utf-8',newline='').read(); P=re.split(r'(<script(?![^>]*ld\+json).*?</script>|<style.*?</style>)',o,flags=re.S); t=''.join(x if j%2 else ap(x) for j,x in enumerate(P))
    if t!=o: k+=1; open(p,'w',encoding='utf-8',newline='').write(t)
s=open('faqs-source.json',encoding='utf-8').read(); F=json.loads(s)
for f in F:
    if f['id']=='faq0322': continue
    g=ap(f['respuesta'])
    if g!=f['respuesta']: f['respuesta']=g; c+=1
open('faqs-source.json','w',encoding='utf-8').write(json.dumps(F,ensure_ascii=False,indent=2)+('\n' if s.endswith('\n') else ''))
print('páginas',k,'chat',c)
