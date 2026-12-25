"""Candado de sentencias (OK del usuario, 25-12-2026).
Ninguna sentencia puede ir en la web ni en el chat si no está en docs/sentencias.csv con su fuente.
El 22-12-2026 se subió un número de sentencia que nadie había comprobado; por eso existe este control.
Uso: python3 comprobar-sentencias.py            → mira toda la web y el chat
     python3 comprobar-sentencias.py --lista    → además, dónde sale cada una
Si avisa: buscar la sentencia (nunca de memoria), leer qué dice y añadir su línea al CSV. Si no aparece, no se pone."""
import re,glob,html,json,sys,csv
MES={m:i+1 for i,m in enumerate('enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split())}
AB={m[:3]:n for m,n in MES.items()}
TRIB=r'Supremo|\bS?STS\b|\bSTC\b|\bSSTC\b|\bS?STSJ\b|\bTSJ\b|TJUE|[Ss]entencias?\b|Tribunal (?:Superior|Constitucional|de Justicia)|Audiencia Nacional|\b[Rr]ec(?:urso|\.)|\b[Aa]uto (?:posterior|del)|ECLI|\bROJ\b|\bRoj\b'
LEY=r'\bR\.?D\.?(?:L|Leg)?\b|Real Decreto|\bLey(?:es)?\b|\bOrden\b|\bDecreto|Reglamento|[Cc]riterios?|Directiva|\bLO\b|\bLOPJ\b|\bPJC\b|\bISM\b|\bBOE\b|[Cc]onvenio|[Rr]esoluci|\bexp\.|\bBOCG\b|[Aa]cuerdo|desde el|hasta el|a partir del?|vigente'
def ids(txt):
    out=[]
    for fr in re.split(r'(?<=[.;])\s+(?=[A-ZÁÉÍÓÚ«¿"])|\n',txt):
        if not re.search(TRIB,fr): continue
        def court(i):
            ult=None
            for m in re.finditer(f'(?P<t>{TRIB})|(?P<l>{LEY})',fr[:i]): ult=m
            return bool(ult and ult['t']) and i-ult.end()<140
        for m in re.finditer(r'\bC[-‑](\d+/\d\d)\b',fr): out.append(('C-'+m[1],fr))
        for m in re.finditer(r'(?<![\d/.])(\d{2,5}/(?:19|20)\d\d)(?![\d/])',fr):
            if court(m.start()): out.append((m[1],fr))
        for m in re.finditer(r'\b(\d{1,2}) de ([a-z]+) de ((?:19|20)\d\d)\b',fr):
            if m[2] in MES and court(m.start()): out.append((f'{m[3]}-{MES[m[2]]:02d}-{int(m[1]):02d}',fr))
        for m in re.finditer(r'\b(\d{1,2})-(\d{1,2}|[a-z]{3})-((?:19|20)\d\d)\b',fr):
            n=int(m[2]) if m[2].isdigit() else AB.get(m[2],0)
            if n and court(m.start()): out.append((f'{m[3]}-{n:02d}-{int(m[1]):02d}',fr))
    return out
def texto(p):
    t=open(p,encoding='utf-8').read(); t=re.sub(r'<script.*?</script>|<style.*?</style>|<svg.*?</svg>','',t,flags=re.S)
    t=re.sub(r'\s+',' ',t); t=re.sub(r'</(?:p|li|h\d|div|summary|td|button|tr)>','\n',t); return html.unescape(re.sub(r'<[^>]+>','',t))
def registro():
    R={}
    for i,x in enumerate(csv.DictReader(open('docs/sentencias.csv',encoding='utf-8'),delimiter=';')):
        if not (x['fuente'] or '').strip(): print('✘ Sin fuente en docs/sentencias.csv:',x['claves']); sys.exit(1)
        for k in x['claves'].split(): R.setdefault(k,set()).add(i)
    return R
def parejas(txt,R):
    """«1347/2024, de 17 de diciembre»: el número y el día tienen que ser de la misma sentencia de la lista."""
    for m in re.finditer(r'(?<![\d/.])(\d{2,5}/((?:19|20)\d\d)),? de (\d{1,2}) de ([a-z]+)',txt):
        if m[1] in R and m[4] in MES:
            f=f'{m[2]}-{MES[m[4]]:02d}-{int(m[3]):02d}'
            if not R[m[1]]&R.get(f,set()): yield m[1]+' con fecha '+f,m[0]
def main():
    R=registro(); mal={}; usa={}
    P=[(p,texto(p)) for p in glob.glob('*.html')+glob.glob('*/*.html') if not p.startswith('chat')]
    P+=[('chat '+x['id'],x['pregunta']+'\n'+x['respuesta']) for x in json.load(open('faqs-source.json',encoding='utf-8'))]
    for p,t in P:
        for k,fr in ids(t):
            usa.setdefault(k,set()).add(p)
            if k not in R: mal.setdefault(k,[]).append((p,fr.strip()[:220]))
        for k,fr in parejas(t,R): mal.setdefault(k,[]).append((p,fr))
    if '--lista' in sys.argv:
        for k in sorted(usa): print(k,len(usa[k]),sorted(usa[k])[:3])
    if mal:
        print('✘ Sentencias que no están comprobadas en docs/sentencias.csv:')
        for k,L in sorted(mal.items()): print(f'  {k} · {len(L)} sitio(s) · {L[0][0]} · «{L[0][1]}»')
        return 1
    print(f'✔ Sentencias: {len(usa)} números y fechas citados, todos en docs/sentencias.csv'); return 0
if __name__=='__main__': sys.exit(main())
