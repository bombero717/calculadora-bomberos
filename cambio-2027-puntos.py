"""Tanda 19 del cambio a 2027: punto final en párrafos y respuestas que se quedaron sin él."""
import re,glob,json,html
c=0; V=[]
def fin(m,cierre=''):
    global c
    v=re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>','',m[2]))).strip()
    if len(v)>45 and re.search(r'[a-záéíóúñ0-9%)]$',v) and re.search(r'[a-z]{3,}.*(?:años|meses)',v) and '<p' not in m[2] and '<li' not in m[2]:
        c+=1; V.append(v[-60:]); return m[1]+m[2].rstrip()+'.'+m[3]
    return m[0]
for p in sorted(glob.glob('jubilacion-*/index.html')+glob.glob('categoria-*.html')):
    t=o=open(p,encoding='utf-8',newline='').read()
    t=re.sub(r'(<p class="text-lg[^>]*>)((?:(?!</p>).)*)(</p>)',fin,t,flags=re.S)
    t=re.sub(r'(<div class="px-5 pb-5[^>]*>)((?:(?!</div>).)*)(</div>)',fin,t,flags=re.S)
    t=re.sub(r'(<div class="mt-5[^"]*border-l-4[^>]*>)((?:(?!</div>).)*)(</div>)',fin,t,flags=re.S)
    t=re.sub(r'("text": ")([^"]*)(")',fin,t)
    if t!=o: open(p,'w',encoding='utf-8',newline='').write(t); print(p[11:-11],end=' ')
s=open('faqs-source.json',encoding='utf-8').read(); F=json.loads(s); k=0
for f in F:
    r=f['respuesta'].rstrip()
    if f.get('url','').startswith('/jubilacion-') and len(r)>45 and re.search(r'(?:menos|cotizados|67 años|llegas|más corta|si no|carrera|últimos 15|años)$',r): f['respuesta']=r+'.'; k+=1
open('faqs-source.json','w',encoding='utf-8').write(json.dumps(F,ensure_ascii=False,indent=2)+('\n' if s.endswith('\n') else ''))
print('\nbloques',c,'chat',k); import random; random.seed(2)
for x in random.sample(V,min(18,len(V))): print('  …',x)
