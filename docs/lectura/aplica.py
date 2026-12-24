"""aplica(ed): lista de (ficha, texto viejo tal como se lee, texto nuevo con **negrita** y [enlace](url)). Cambia lo visible, el JSON-LD y el chat."""
import re,json,html,sys
R='/home/claude/calculadora-bomberos/'; A='<a href="%s" class="font-semibold text-blue-700 hover:text-blue-900 underline underline-offset-2">%s</a>'
def n(s): return re.sub(r'\s+',' ',s)
def mapa(h):
    """texto plano con espacios colapsados + posición html de cada carácter"""
    t=[];pos=[];i=0
    while i<len(h):
        if h[i]=='<':
            j=h.find('>',i)+1; tag=h[i:j]
            if re.match(r'</?(?:p|li|h\d|div|summary|td|button|tr|ul|section|details|br)\b',tag) and t and t[-1]!='\n': t.append('\n'); pos.append(i)
            i=j; continue
        if h[i]=='&':
            j=h.find(';',i); c=html.unescape(h[i:j+1]) if 0<j-i<9 else None
            if c and len(c)==1:
                if c.isspace() : c=' '
                if not(c==' ' and t and t[-1] in ' \n'): t.append(c); pos.append(i)
                i=j+1; continue
        c=h[i]
        if c.isspace():
            if t and t[-1] not in ' \n': t.append(' '); pos.append(i)
        else: t.append(c); pos.append(i)
        i+=1
    pos.append(len(h)); return ''.join(t),pos
def aht(s): return re.sub(r'\*\*(.*?)\*\*',r'<strong>\1</strong>',re.sub(r'\[([^\]]+)\]\(([^)]+)\)',lambda m:A%(m[2],m[1]),s))
def apl(s): return re.sub(r'\*\*(.*?)\*\*',r'\1',re.sub(r'\[([^\]]+)\]\([^)]+\)',r'\1',s))
def visible(t,v,nu):
    k=0; P=re.split(r'(<script.*?</script>|<style.*?</style>|<svg.*?</svg>)',t,flags=re.S); perd=[]
    base=0
    for q in range(0,len(P),2):
        while True:
            pl,pos=mapa(P[q]); i=pl.find(v,0)
            if i<0 or k>12: break
            a=pos[i]; b=pos[i+len(v)-1]+1
            if P[q][pos[i+len(v)-1]]=='&': b=P[q].find(';',pos[i+len(v)-1])+1
            tr=P[q][a:b]; pila=[];cier=[]
            for m in re.finditer(r'<(/?)(\w+)[^>]*>',tr):
                if m[2] in('br','img'): continue
                if m[1]: 
                    if pila and pila[-1][0]==m[2]: pila.pop()
                    else: cier.append(m[0])
                else: pila.append((m[2],m[0]))
            perd+=re.findall(r'<a [^>]*href="([^"]+)"',tr)
            marca='\x00'
            P[q]=P[q][:a]+''.join(cier)+marca+''.join(x[1] for x in pila)+P[q][b:]; k+=1
            P[q]=P[q].replace(marca,aht(nu).replace(v,'\x01') if v in apl(nu) else aht(nu))
            if '\x01' in P[q]: break
    return ''.join(P).replace('\x01',v),k,perd
def aplica(ed):
    s=open(R+'faqs-source.json',encoding='utf-8').read(); F=json.loads(s); tocadas=set(); mal=0
    for f,v,nu in ed:
        p=R+(f if f.endswith('.html') else f'jubilacion-{f}/index.html'); t=open(p,encoding='utf-8',newline='').read(); v=n(v)
        if apl(nu).startswith(v) and False: pass
        y,k,perd=visible(t,v,nu); j=0
        def fj(m):
            nonlocal j
            q=json.loads('"'+m[2]+'"')
            if v in q: j+=1; q=n(q.replace(v,apl(nu))); return m[1]+json.dumps(q.strip(),ensure_ascii=False)
            return m[0]
        y=re.sub(r'("(?:text|name)": )"((?:[^"\\]|\\.)*)"',fj,y)
        y=re.sub(r'<strong>(\s*)</strong>',r'\1',y); c=0
        for x in F:
            if x.get('url','').rstrip('/')=='/'+(f'jubilacion-{f}' if not f.endswith('.html') else f).replace('/index.html','') and v in n(x['respuesta']): x['respuesta']=n(x['respuesta']).replace(v,apl(nu)).strip(); c+=1
        for tg in('strong','a','p','div','li','span'):
            if t.count('<'+tg)-t.count('</'+tg)!=y.count('<'+tg)-y.count('</'+tg): print('!! ETIQUETAS',f,tg,v[:50])
        l=[x for x in perd if x not in nu]
        if not(k or j or c): mal+=1; print('NO ESTÁ:',f,'|',v[:110])
        else: print(f'{f}: vis {k} json {j} chat {c}'+(' · ENLACE PERDIDO '+' '.join(l) if l else ''),'|',v[:46])
        open(p,'w',encoding='utf-8',newline='').write(y); tocadas.add(f)
    open(R+'faqs-source.json','w',encoding='utf-8').write(json.dumps(F,ensure_ascii=False,indent=2)+('\n' if s.endswith('\n') else ''))
    print('sin encontrar',mal,'· fichas',len(tocadas))
