"""enlaza.py N-AAAA: convierte «criterio N/AAAA» (fuera de scripts y de enlaces) en enlace al PDF. Se ejecuta en la raíz del repo."""
import re,sys,glob
n,a=sys.argv[1].split('-'); k=0
A='<a href="/documentos/criterio-gestion-inss-%s-%s.pdf" target="_blank" rel="noopener noreferrer" class="font-semibold text-blue-700 hover:text-blue-900 underline underline-offset-2">%%s</a>'%(n,a)
for f in sorted(glob.glob('**/*.html',recursive=True)):
    t=open(f,encoding='utf-8',newline='').read()
    if f'{n}/{a}' not in t: continue
    P=re.split(r'(<script.*?</script>|<a\b.*?</a>|<head>.*?</head>)',t,flags=re.S); c=0
    for i in range(0,len(P),2):
        P[i],m=re.subn(r'criterio\s+(?:de\s+gestión\s+)?(?<![\d/])%s/%s\b(?:\s+del\s+INSS)?'%(n,a),lambda m:A%re.sub(r'\s+',' ',m[0]),P[i]); c+=m
    if c: open(f,'w',encoding='utf-8',newline='').write(''.join(P)); k+=c; print(f,c)
print('enlaces',k)
