"""Tanda 13 del cambio a 2027: frases en futuro y repeticiones («En 2027 el listón sube a 38 años y 6 meses…»)."""
import re,glob,json
W=r'(?:\s|</?(?:strong|em|a|span)\b[^>]*>)+'
G=[(re.compile(a.replace('~',W)),b) for a,b in [
(r',~y~en~2027~el~listón~sube~a~38~años~y~6~meses',''),
(r'(?:En~2027|El~año~próximo)~(?:el~listón~|el~límite~de~los~65~)?sube~a~38~años~y~6~meses(?:~y~el~resto~se~jubila~a~los~67)?(?:,~y~|;~)para~cobrar~pensión~(se~exigen~al~menos~15~años|hacen~falta~15~años(?:~cotizados)?)',r'Para cobrar pensión \1'),
(r'(?:En~2027|El~año~próximo)~el~listón~sube~a~38~años~y~6~meses,~y~en~cualquier~caso~(se~exigen|hacen~falta)',r'En cualquier caso \1'),
(r'En~2027~el~listón~sube~a~38~años~y~6~meses,~y~se~exigen~al~menos~15~años','Se exigen al menos 15 años'),
(r'En~2027~el~listón~sube~a~38~años~y~6~meses,~con~15~años~de~carencia~mínima','La carencia mínima es de 15 años'),
(r'En~2027~el~límite~de~los~65~sube~a~38~años~y~6~meses~y~el~resto~se~jubila~a~los~67;~la~carencia','La carencia'),
(r'Desde~2027,~con~67,~o~con~65~y~38~años~y~6~meses~cotizados\.~',''),
(r'Ese~tiempo~se~endurece~en~2027~hasta~38~años~y~6~meses\.~',''),
(r'Desde~2027~serán~38~años~y~6~meses~para~los~65,~y~67~para~el~resto\.~',''),
(r'(?:,~salvo~que~completen~antes~esos~años)?\.~El~1~de~enero~de~2027~suben~a~38~años~y~6~meses,~y~a~67~\(',' ('),
(r'Desde~2027~se~piden~38~años~y~6~meses,~y~en~todo~caso~15~años~de~carencia','En todo caso hacen falta 15 años de carencia'),
(r'36~años~y~medio~cotizados,~37~desde~2027','37 años cotizados'),
(r'en~2027~(?:se~pedirán|serán~necesarios)~38~años','desde 2027 se piden 38 años'),
(r'A~partir~de~2027~se~pedirán~38~años~y~6~meses~para~retirarse~a~los~65;~quien~no~los~reúna~(?:tendrá~que~esperar|esperará)~a~los~67','Se piden 38 años y 6 meses para retirarse a los 65; quien no los reúne espera a los 67'),
(r'Desde~2027,~retirarse~a~los~65~exigirá','Retirarse a los 65 exige'),
(r'que~exigirá~la~ley~desde~2027','que exige la ley desde 2027'),
(r'Para~jubilarte~a~los~65~harán~falta~38~años~y~6~meses;~quien~no~llegue~esperará~a~los~67','Para jubilarte a los 65 hacen falta 38 años y 6 meses; quien no llega espera a los 67'),
(r'Para~los~65~hará~falta~una~carrera~de~38~años~y~6~meses;~si~no,~la~edad~ordinaria~será~67','Para los 65 hace falta una carrera de 38 años y 6 meses; si no, la edad ordinaria es 67'),
]]
bal=lambda t:[t.count('<'+x)-t.count('</'+x) for x in('strong','a','em','span')]
N={}
def ap(t,p):
    for r,s in G:
        y,n=r.subn(s,t)
        if not n: continue
        if bal(y)!=bal(t): print('ETIQUETAS',p,r.pattern[:60]); continue
        t=y; N[r.pattern[:0]+s[:50]]=N.get(s[:50],0)+n
    return t
k=c=0
for p in sorted(glob.glob('jubilacion-*/index.html')+glob.glob('categoria-*.html')):
    o=open(p,encoding='utf-8',newline='').read(); t=ap(o,p)
    if t!=o: k+=1; open(p,'w',encoding='utf-8',newline='').write(t)
s=open('faqs-source.json',encoding='utf-8').read(); F=json.loads(s)
for f in F:
    g=ap(f['respuesta'],f['id'])
    if g!=f['respuesta']: f['respuesta']=g; c+=1
open('faqs-source.json','w',encoding='utf-8').write(json.dumps(F,ensure_ascii=False,indent=2)+('\n' if s.endswith('\n') else ''))
print('páginas',k,'chat',c)
