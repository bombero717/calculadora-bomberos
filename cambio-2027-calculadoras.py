"""Tanda 8 del cambio a 2027: textos de las calculadoras (nunca cálculo, casillas ni «Ejemplos y situaciones prácticas»)."""
import re,glob
W=r'(?:\s|</?(?:strong|em|a|span)\b[^>]*>)+'
def rx(p): return re.compile(p.replace('~',W).replace('@',r'(?:</?(?:strong|em|a|span)\b[^>]*>)*'))
R=[(rx(a),b) for a,b in [
(r'(meses|10\smeses)?\.~Desde~2027,~el~umbral~pasa~a~ser~de~38~años~y~6~meses~de~cotización~para~los~65~años;~si~no~se~alcanza,~la~edad~ordinaria~general~es~de~67~años\.',r'\1.'),
(r'Actualmente,~en~2026,~la~edad~ordinaria','La edad ordinaria'),
(r'conforme~a~la~escala~aplicable~desde~2027~\(36~años~y~6~meses~en~2026\)','(disposición transitoria 9.ª)'),
(r'~\(en~2026,~66~años~y~10~meses\)',''),(r'(38~años~y~)3(~meses@(?:~cotizados)?(?:~o~más)?(?:~de~cotización~efectiva)?@)~\(38~años~y~6~meses~desde~2027\)',r'\g<1>6\2'),
(r'66~años~y~10~meses(@,~si~cotizas~menos~de~ese~periodo)~\(67~años~desde~2027\)',r'67 años\1'),(r'66~años~y~10~meses(@)~\(67(?:~años)?~desde~2027\)',r'67 años\1'),
(r'36~años~y~6~meses(@)~\(37~desde~2027\)',r'37 años\1'),(r'36~años~y~6~meses(~en~el~cuerpo)~\(37~años~desde~2027\)',r'37 años\1'),
(r'(63~años@~si~acredita~38~años~y~)3(~meses~cotizados@,~o~@a~los~)64~años~y~10~meses',r'\g<1>6\g<2>65 años'),
(r'\(65,~66~años~y~10~meses,~o~67,','(65 o 67,'),
(r'(38~años~y~)3(~meses~de~cotización;~si~no~se~alcanza~ese~período,~es~de~)66~años~y~10~meses',r'\g<1>6\g<2>67 años'),
(r'37~años~cotizados@~desde~2027~\(36~años~y~6~meses~durante~2026\)','37 años cotizados'),
(r'38~años~y~3~meses~cotizados@~en~2026~\(38~años~y~6~meses~desde~2027\)(@~y,~si~no,~@)66~años~y~10~meses@~en~2026~y~@67@~desde~2027',r'38 años y 6 meses cotizados\1 67 años'),
(r'36~años~y~6~meses~cotizados@~en~2026~y~@37~años@~desde~2027','37 años cotizados')]]
bal=lambda t:[t.count('<'+x)-t.count('</'+x) for x in('strong','a','em','span')]
n=0
for p in sorted(p for p in glob.glob('*.html')+glob.glob('*/*.html') if not re.match(r'jubilacion-(?!autonomos|ordinaria|discapacidad)[^/]*/index|categoria-|vendor|admin',p) and p not in('normativa.html','preguntas-frecuentes.html')):
    t=open(p,encoding='utf-8',newline='').read(); i=t.find('Ejemplos y situaciones prácticas'); a,z=(t[:i],t[i:]) if i>0 and '/preguntas' in p else (t,'')
    P=re.split(r'(<script(?![^>]*ld\+json).*?</script>|<style.*?</style>)',a,flags=re.S); g=[]
    for j,x in enumerate(P):
        if j%2==0:
            for r,s in R:
                y=r.sub(s,x)
                if bal(y)==bal(x): x=y
                elif y!=x: print('ETIQUETAS',p,r.pattern[:40])
        g.append(x)
    g=''.join(g)+z
    if g!=t: n+=1; print(p); open(p,'w',encoding='utf-8',newline='').write(g)
print(n)
