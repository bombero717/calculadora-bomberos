"""Tanda 4 del cambio a 2027: últimas frases con los dos años (coletillas «(38 años y 6 meses desde 2027)», «camino de los 67»…)."""
import re,glob,json
src=open('cambio-2027-edades.py',encoding='utf-8').read(); ns={}; exec(src.split('def texto(')[0],ns); K,corte,base=ns['K'],ns['corte'],ns['base']
W=r'(?:\s|</?(?:strong|em|a|span)\b[^>]*>)+'
def rx(p): return re.compile(p.replace('~',W).replace('@',r'(?:</?(?:strong|em|a|span)\b[^>]*>)*'))
A='(?:desde|en|a~partir~de)~(?:el~1~de~enero~de~)?2027'; D='38~(?:años~)?y~(?:6(?:~meses)?|medio)'; V='66~años~y~10~meses'; C='(?:~cotizados|~de~cotización|~de~carrera)?'
R=[(rx(p),s) for p,s in [
(r',?~\((?:el~listón~sube~a~)?@'+D+'@(?:~exigidos)?(?:~'+A+r'|~el~año~próximo)\)',''),
(r'(,?)~(?:y|o)~(?:con~)?@'+D+'@(?:~exigidos)?~'+A,''),(r',~@'+D+'@~(?:'+A+')',''),
(r'(38~años~y~3~meses@'+C+'@)~(?:en|de)~2026',r'\1'),
(r'[Ee]n~2026,~@'+V+'@,~que~bajan~a~65~con~38~años~y~3~meses~cotizados;~de~2027~en~adelante,~@67@,','@@67 años,'),
(V+'@~en~2026,~o~65~con~38~años~y~3~meses@~cotizados;~@67@~desde~2027','67 años'),
(r'[Ee]n~2026,~@'+V+'@,~y~@67@~'+A,'@@67 años'),(r'[Ee]n~2026~a~los~'+V+';~desde~2027,~a~los~67','A los 67 años'),
(r'[Ee]n~2026~la~edad~es~de~'+V+',~y~desde~2027,~de~67','La edad es de 67 años'),
(r'[Ee]n~2026~la~edad~ordinaria~es~de~@'+V+'@,~y~de~@67@~desde~2027','La edad ordinaria es de 67 años'),
(r'[Ll]a~edad~general~en~2026~es~de~@'+V+'@,~y~pasa~a~67~en~2027','La edad general es de 67 años'),
(V+r'@(?:~en~2026)?,?~\(?(?:y~)?(?:a~los~|de~|con~)?@67@(?:~años)?~(?:'+A+r'|de~2027~en~adelante)(;~[^()]*)?\)?','67 años'),
(r'64~años~y~10~meses~en~2026~y~a~los~65~desde~2027','65 años'),(r'64~años~y~10~meses~\(65~desde~2027\)','65 años'),
(r'~\((?:camino~de~los|la~escala~sube~hasta~los)~67~años\)',''),(r',~camino~de~los~67~años',''),(r'[,;]~(?:la~escala~sigue~subiendo~hasta~los~67~años,~y~)','; '),
(r'[,;]~(?:hasta~llegar~a|sube~gradualmente~hasta|subiendo~gradualmente~hasta|y~se~acerca~gradualmente~a)(?:~los)?~67(?:~años)?(?:~en~2027)?',''),
(r',~que~la~ley~aplica~de~forma~gradual:~en~2026~son~'+V,''),(r'(205\.1\.a),~(?:para~)?2026',r'\1'),
(r'36~años~y~6~meses~\(37~desde~2027\)','37 años'),(r'~(?:en|de)~2026(?=~(?:es|depende|la~edad))',''),
(r'en~el~periodo~2023-2026~se~exige~acreditar~36~años~y~6~meses','se exige acreditar 37 años')]]
mano=[]; n=0; ej=[]
def bal(f,g): return all(g.count(f'<{t}')-g.count(f'</{t}')==f.count(f'<{t}')-f.count(f'</{t}') for t in('strong','a','em','span'))
def frase(f,d):
    global n
    if not K.search(f): return f
    if re.search(r'2025|naci|ejemplo|simula|2019|Hasta el 31',f): mano.append((d,f)); return f
    g=f
    for a,b in R: g=a.sub(b.replace('@',''),g)
    g=base(g); v=re.sub('<[^>]+>','',g)
    if not bal(f,g) or K.search(v) or len(re.findall(r'\b67\b',v))>1 or v.count('38 años y 6 meses')>1 or v.count('2027')>1 or re.search(r'\b2026\b',re.sub(r'(RDL?|Decreto(?:-ley)?|Orden|criterio|Ley)[^.]{0,25}2026','',v)): mano.append((d,f)); return f
    n+=1; ej.append(re.sub(r'\s+',' ',v).strip()); return g
exec('def texto('+src.split('def texto(')[1].replace('/tmp/mano-edades.json','/tmp/mano4.json'))
if __name__=='__main__':
    for x in sorted(set(ej)): print('·',x[:175])
