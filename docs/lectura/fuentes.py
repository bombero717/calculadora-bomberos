"""fuentes.py HOJA INFORME [EXTRA.py]: rellena las fuentes de la hoja de control con las líneas FUENTE del informe del lector.
EXTRA.py puede definir EX = [(trozo de frase, fuente)] para lo que no salió del informe. Lo que quede sin fuente se lista: hay que buscarla o quitar la frase."""
import re,sys
H='(rellenar)'; n=lambda s: re.sub(r'\s+',' ',re.sub(r'\*\*|\[|\]\([^)]*\)','',s)).strip()
inf=open(sys.argv[2],encoding='utf-8').read(); P=re.findall(r'PONER: «(.*)»\s*\nFUENTE: (.*)',inf); EX=[]
if len(sys.argv)>3: exec(open(sys.argv[3],encoding='utf-8').read())
L=open(sys.argv[1],encoding='utf-8').read().split('\n'); sin=0
for i,l in enumerate(L):
    m=re.match(r'- (.*) \[[^\]]+\] → \(rellenar\)$',l)
    if not m: continue
    f=n(m[1]); s=next((b for a,b in EX if a in f),None) or next((b for a,b in P if f in n(a) or n(a) in f),None)
    if not s:
        g=[(len(set(f.split())&set(n(a).split()))/max(1,len(set(n(a).split()))),b) for a,b in P]; q,b=max(g) if g else (0,''); s=b if q>=.75 else None
    if s: L[i]=l[:-len(H)]+s
    else: sin+=1; print('SIN FUENTE |',l[2:260])
open(sys.argv[1],'w',encoding='utf-8').write('\n'.join(L)); print('sin fuente:',sin)
