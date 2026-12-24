"""Compara cada respuesta del FAQPage con la visible. --visible: copia lo visible al JSON-LD en las que se indiquen (o todas)."""
import re,html,glob,json,sys
N=lambda x:re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>','',x))).strip(); C=lambda x:re.sub(r'[^a-záéíóúñ0-9%€]','',x.lower())
todas='--visible' in sys.argv; solo=[a for a in sys.argv[1:] if not a.startswith('--')]
for p in sorted(glob.glob('jubilacion-*/index.html')):
    if solo and p[11:-11] not in solo: continue
    t=o=open(p,encoding='utf-8',newline='').read()
    V={}
    for m in re.finditer(r'<details.*?</details>',re.sub(r'<script.*?</script>','',t,flags=re.S),re.S):
        q=re.search(r'<summary.*?</summary>',m[0],re.S); 
        if q: V[C(N(q[0]))]=N(m[0][q.end():])
    for m in list(re.finditer(r'"name": "((?:[^"\\]|\\.)*\?)",(.*?)"text": "((?:[^"\\]|\\.)*)"',t,re.S)):
        q,a=json.loads('"'+m[1]+'"'),json.loads('"'+m[3]+'"'); v=V.get(C(q))
        if v and C(v)!=C(a) and not C(v).startswith(C(a)) :
            if todas: t=t.replace(m[0],m[0][:m.start(3)-m.start()]+json.dumps(v,ensure_ascii=False)[1:-1]+'"')
            else:
                k=next((i for i in range(min(len(v),len(a))) if v[i]!=a[i]),0); print(p[11:-11],'|',q[:50],'\n  J',a[max(0,k-50):k+130],'\n  V',v[max(0,k-50):k+130])
    if t!=o: open(p,'w',encoding='utf-8',newline='').write(t); print('igualada',p[11:-11])
