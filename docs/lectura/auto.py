"""auto(informe, omitir): lee los pares BUSCAR/PONER del informe del lector y conserva enlaces y negritas del original. Devuelve la lista para aplica()."""
import re,sys,html
sys.path.insert(0,'/tmp/lector'); import aplica as A
def pares(inf):
    L=open(inf,encoding='utf-8').read(); L=L.split('# C. DUDAS')[0]; f=None; out=[]; b=None
    for x in L.split('\n'):
        x=x.strip()
        m=re.match(r'## ([a-z0-9-]+)$',x) or re.match(r'\*\*([a-z0-9-]+)\*\*',x)
        if m: f=m[1]
        m=re.match(r'BUSCAR: «(.*)»$',x)
        if m: b=m[1]; continue
        m=re.match(r'PONER: (?:«(.*)»|\(nada\).*)$',x)
        if m and b is not None: out.append((f,b,m[1] or '')); b=None
    return out
def conserva(f,v,nu):
    t=open(A.R+f'jubilacion-{f}/index.html',encoding='utf-8',newline='').read(); P=re.sub(r'<script.*?</script>|<style.*?</style>|<svg.*?</svg>',lambda m:' '*0,t,flags=re.S)
    pl,pos=A.mapa(P); v=A.n(v); av=[]; i=pl.find(v)
    while i>=0:
        tr=P[pos[i]:pos[i+len(v)-1]+1]
        for h,x in re.findall(r'<a [^>]*href="([^"]+)"[^>]*>(.*?)</a>',tr+'</a>' if tr.count('<a ')>tr.count('</a>') else tr,re.S):
            x=A.n(html.unescape(re.sub('<[^>]+>','',x))).strip()
            if f']({h})' in nu: continue
            if x and x in nu and nu.count(x)>=1: k=nu.rfind(x); nu=nu[:k]+f'[{x}]({h})'+nu[k+len(x):]
            else: av.append(('ENLACE',x,h))
        for x in re.findall(r'<strong[^>]*>(.*?)</strong>',tr,re.S):
            x=A.n(html.unescape(re.sub('<[^>]+>','',x))).strip()
            if '**'+x+'**' in nu or not x: continue
            if x in nu and '[' not in x: nu=nu.replace(x,'**'+x+'**',1)
            else: av.append(('NEGRITA',x,''))
        i=pl.find(v,i+1)
    return nu,sorted(set(av))
if __name__=='__main__':
    E=pares(sys.argv[1]); print(len(E)); 
    for k,(f,v,nu) in enumerate(E):
        y,av=conserva(f,v,nu)
        if av: print(k,f,'|',v[:60],'|',av)
