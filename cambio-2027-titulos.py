"""Tanda 10 del cambio a 2027: quita «en 2026» de preguntas, títulos, guía y enlaces de fichas y categorías (así no caduca cada año).
No toca <title>, metas ni H1. Las preguntas del chat no se cambian: obligaría a generar vectores."""
import re,glob,collections
X=r'\s+en(?:\s+el\s+año)?\s+2026\b(?!\s*/)'
def q(m): return re.sub(X,'',m[0])
C=collections.Counter(); k=0
for p in sorted(glob.glob('jubilacion-*/index.html')+glob.glob('categoria-*.html')):
    if p.startswith(('jubilacion-ordinaria/','jubilacion-discapacidad/')): continue
    t=o=open(p,encoding='utf-8',newline='').read(); i=t.find('</h1>'); i=max(i,0)
    ld=lambda s: re.sub(r'¿(?:(?!</(?:p|li|div|h\d|summary|button|span)>)[^?"]){3,260}\?',q,s)
    a,b=t[:i],t[i:]
    a=re.sub(r'<script[^>]*ld\+json.*?</script>',lambda m:ld(m[0]),a,flags=re.S)
    P=re.split(r'(<script(?![^>]*ld\+json).*?</script>|<style.*?</style>)',b,flags=re.S)
    for j in range(0,len(P),2):
        P[j]=ld(P[j]); P[j]=re.sub(r'<(h[23]|a|button)\b[^>]*>(?:(?!</\1>).){0,400}?</\1>',lambda m:re.sub(r'(?<=>)[^<>]+',q,m[0]),P[j],flags=re.S)
    t=a+''.join(P)
    if t!=o: k+=1; open(p,'w',encoding='utf-8',newline='').write(t)
    v=re.sub(r'\s+',' ',re.sub('<[^>]+>','',re.sub(r'<script.*?</script>|<style.*?</style>','',t,flags=re.S)))
    for m in re.finditer(r'\b(?:en|de|para|desde|durante) 2026\b|\(2026\)|este año',v,re.I):
        c=v[max(0,m.start()-60):m.end()+60]
        if not re.search(r'(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|RD|Decreto|Orden|a fecha)[^.]{0,30}de 2026',c): C[p[11:34]+' | '+c]+=1
print('páginas',k,'· quedan',len(C))
import random; random.seed(1)
for x in random.sample(sorted(C),min(40,len(C))): print(x)
