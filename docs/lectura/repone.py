"""repone.py VIEJA NUEVA: copia a la hoja nueva las respuestas y fuentes que ya estaban en la vieja."""
import re,sys
v=open(sys.argv[1],encoding='utf-8').read().split('\n'); n=open(sys.argv[2],encoding='utf-8').read().split('\n'); D={}
for l in v:
    if ' → ' in l:
        a,b=l.split(' → ',1) if l.startswith('- **') or '] → ' not in l else re.split(r'(?<=\]) → ',l,maxsplit=1)
        if '(rellenar)' not in b: D[a]=b
k=0
for i,l in enumerate(n):
    if l.endswith('→ (rellenar)'):
        a=l[:-len(' → (rellenar)')]
        if a in D: n[i]=a+' → '+D[a]; k+=1
open(sys.argv[2],'w',encoding='utf-8').write('\n'.join(n)); print('repuestas',k,'quedan',sum('(rellenar)' in l for l in n))
