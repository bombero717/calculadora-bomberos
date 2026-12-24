"""inserta(lista de (ficha, ancla, texto)): añade el texto justo detrás del ancla (tal como se lee), sin tocar etiquetas. Visible, JSON-LD y chat."""
import re,json,html,sys
sys.path.insert(0,'/tmp/lector'); import aplica as A
def inserta(L,sep=' '):
    s=open(A.R+'faqs-source.json',encoding='utf-8').read(); F=json.loads(s); mal=0; tot=[0,0,0]
    for f,a,x in L:
        p=A.R+f'jubilacion-{f}/index.html'; t=open(p,encoding='utf-8',newline='').read(); a=A.n(a).strip(); k=j=c=0
        P=re.split(r'(<script.*?</script>|<style.*?</style>|<svg.*?</svg>)',t,flags=re.S)
        for q in range(0,len(P),2):
            d=0
            while True:
                pl,pos=A.mapa(P[q]); i=pl.find(a,d)
                if i<0: break
                e=pos[i+len(a)-1]; e=P[q].find(';',e)+1 if P[q][e]=='&' else e+1
                m=re.match(r'(?:</(?:strong|em|a|span)>)+',P[q][e:]); e+=m.end() if m else 0
                P[q]=P[q][:e]+sep+x+P[q][e:]; k+=1; d=i+len(a)+len(x)
        y=''.join(P)
        def fj(m):
            nonlocal j
            q=json.loads('"'+m[2]+'"')
            if a in q: j+=1; return m[1]+json.dumps(q.replace(a,a+sep+x),ensure_ascii=False)
            return m[0]
        y=re.sub(r'("(?:text|name)": )"((?:[^"\\]|\\.)*)"',fj,y)
        for z in F:
            if z.get('url','').rstrip('/')=='/jubilacion-'+f and a in z['respuesta']: z['respuesta']=z['respuesta'].replace(a,a+sep+x); c+=1
        if k!=1 or (j!=c): print('OJO',f,k,j,c,'|',a[-50:])
        if not k: mal+=1; continue
        tot[0]+=k; tot[1]+=j; tot[2]+=c; open(p,'w',encoding='utf-8',newline='').write(y)
    open(A.R+'faqs-source.json','w',encoding='utf-8').write(json.dumps(F,ensure_ascii=False,indent=2)+('\n' if s.endswith('\n') else ''))
    print('insertados',tot,'mal',mal)
if __name__=='__main__': inserta(json.load(open(sys.argv[1])),sys.argv[2] if len(sys.argv)>2 else ' ')
