"""Copia al texto visible lo que ya está corregido en el JSON-LD (solo los trozos distintos, conservando enlaces y negritas)."""
import sys,re,json,html,glob,difflib
sys.path.insert(0,'/tmp/lector'); import aplica as A; from auto import conserva
W='-w' in sys.argv; E=[]
for p in sorted(glob.glob(A.R+'jubilacion-*/index.html')):
    f=p.split('/')[-2][11:]; t=open(p,encoding='utf-8',newline='').read()
    J={}
    for m in re.finditer(r'"name": "((?:[^"\\]|\\.)*)",\s*"acceptedAnswer": \{\s*"@type": "Answer",\s*"text": "((?:[^"\\]|\\.)*)"',t): J[A.n(json.loads('"'+m[1]+'"')).strip()]=A.n(json.loads('"'+m[2]+'"')).strip()
    s=re.sub(r'<script.*?</script>|<style.*?</style>|<svg.*?</svg>','',t,flags=re.S)
    for d in re.findall(r'<details.*?</details>',s,re.S):
        q=re.search(r'<summary.*?</summary>',d,re.S)
        if not q: continue
        Q=A.n(html.unescape(re.sub('<[^>]+>','',q[0]))).strip(); V=A.n(html.unescape(re.sub('<[^>]+>','',re.sub(r'</(p|li|div)>',' ',d[q.end():])))).strip()
        if Q in J:
            a=V.split(' '); b=J[Q].split(' ')
            if a==b: continue
            for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
                if op=='equal': continue
                x=' '.join(a[i1:i2]); y=' '.join(b[j1:j2]); E.append((f,V,J[Q],' '.join(a[max(0,i1-4):i2+2]),' '.join(b[max(0,j1-4):j2+2]),x,y))
L=[]
for f,V,Jt,a,b,x,y in E:
    if not re.search(r'que describe|incapacidad temporal|del Estado|no vale en|acredita[rs] |tus tareas de poda|días de alta|día de alta|del año|67 años',b) or 'Detalle en' in x or not y: print('SALTO',f,'|',a,'=>',b); continue
    L.append((f,a,b))
print(len(E),len(L))
if W:
    M=[]
    for f,a,b in L:
        y,av=conserva(f,a,b); M.append((f,a,y))
    A.aplica(M)
else:
    for l in L[::7]: print(l)
