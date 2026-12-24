"""Tanda 6 del cambio a 2027: quita la frase «En 2027 el listón sube a 38 años y 6 meses» cuando la de delante ya da la regla nueva."""
import re,glob,json
P=r'(?:arts?\. |\.(?=[\w])|[^.<"])'; F=r'\.(?=\s|<|"|$)'
S1=re.compile(r'\.((?:</strong>)?)\s+(?:(?:En|A partir de|Desde)(?: el 1 de)?(?: enero de)? 2027|Si te jubilas ya en 2027|Quien lo haga en 2027),? '+P+r'*?(?:38 años y 6 meses|\b67\b)'+P+r'*'+F)
S2=re.compile(r'\.((?:</strong>)?)\s+(?:La edad|Se incrementa|Se irá|Sube|Después sube)\b'+P+r'*?67'+P+r'*?2027'+P+r'*'+F)
n=0; ej=[]; no=[]
def par(t):
    global n
    for S in(S1,S2):
        i=0
        while True:
            m=S.search(t,i)
            if not m: break
            antes=re.sub('<[^>]+>','',t[:m.start()]); f=m[0]
            if not re.search('38 años y 6 meses',antes) or not re.search(r'\b67\b|\b65\b',antes) or re.search(r'15 años|pensión|coeficiente|convenio|anticipada|fijos',f) or len(f)>210: no.append(f); i=m.end()-1; continue
            ref=re.search(r' \((?:arts?\.|DT|disposici)[^()]*\)',f); r=ref[0] if ref and not antes.rstrip().endswith(')') else ''
            t=t[:m.start()]+(r+'.'+m[1] if not m[1] else '.'+m[1])+t[m.end():]; i=m.start()+1; n+=1; ej.append(f)
    return t
corte=re.compile(r'(\n|</(?:p|li|div|td|dd)>)')
def pagina(t): return ''.join(x if i%2 else ''.join(y if j%2 else par(y) for j,y in enumerate(corte.split(x))) for i,x in enumerate(re.split(r'(<script(?![^>]*ld\+json).*?</script>|<style.*?</style>)',t,flags=re.S)))
k=0
for p in sorted(glob.glob('jubilacion-*/index.html')+glob.glob('categoria-*.html')):
    if p.startswith(('jubilacion-ordinaria/','jubilacion-discapacidad/')): continue
    t=open(p,encoding='utf-8',newline='').read(); g=pagina(t)
    if g!=t: k+=1; open(p,'w',encoding='utf-8',newline='').write(g)
s=open('faqs-source.json',encoding='utf-8').read(); F=json.loads(s); c=0
for f in F:
    g=par(f['respuesta'])
    if g!=f['respuesta']: f['respuesta']=g; c+=1
open('faqs-source.json','w',encoding='utf-8').write(json.dumps(F,ensure_ascii=False,indent=2)+('\n' if s.endswith('\n') else ''))
print('páginas',k,'· chat',c,'· quitadas',n,'· no tocadas',len(set(no)))
