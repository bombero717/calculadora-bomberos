"""Tanda 3 del cambio a 2027: frases que nombraban 2026 y 2027 a la vez. Usa los cortes de cambio-2027-edades.py."""
import re,glob,json,importlib.util,sys,io,contextlib
src=open('cambio-2027-edades.py',encoding='utf-8').read().split('def texto(')[0]; ns={}; exec(src,ns); K,corte,base=ns['K'],ns['corte'],ns['base']
T=r'(?:</?(?:strong|em|a|span)\b[^>]*>)*'; A=r'(?:desde|en|a partir de) (?:el 1 de enero de )?2027'
R=[(r'(67(?: años?)?'+T+r') ?\([^()]*66 años y 10 meses[^()]*\)',r'\1'),
(r'En 2026, 66 años y 10 meses, que bajan a 65 con 38 años y 3 meses cotizados; de 2027 en adelante, 67','67 años'),
(r'[Ee]n 2026, 38 años y 3 meses; desde 2027, (?=38 años y 6)',''),
(r'38 años y 3 meses en 2026[,;] (?:y )?(?=38 años y 6 meses)',''),(r'(38 años y 6 meses) '+A,r'\1'),
(r'(6[0-4]) años y 10 meses \(6\d(?: años)? '+A+r'\)',lambda m:f'{int(m[1])+1} años'),
(r'\ben 2026 son '+'66 años y 10 meses','son 67 años en total'),
(r'[Ee]n 2026,? (a los |con )?66 años y 10 meses[,;]? ?(?:y )?(?:a los |de |con )?67(?: años)? '+A,lambda m:(m[1] or '')+'67 años'),
(r'[Ee]n 2026,? a los 66 años y 10 meses; '+A+', a los 67','A los 67 años'),
(r'66 años y 10 meses en 2026,? ?(?:\(|y )?(?:a los |de |con |los )?67(?: años)? (?:'+A+r'|de 2027 en adelante)\)?','67 años'),
(r'66 años y 10 meses o 67','67 años'),
(r'(38 años y 3 meses(?: cotizados| de cotización| de carrera)?'+T+r')(?: (?:en|de) 2026)?,? ?[(,;]? ?(?:o |y )?(?:serán |son )?38 (?:años )?y (?:6(?: meses)?|medio) '+A+r'\)?',r'\1'),
(r'(38 años y 3 meses(?: cotizados| de cotización| de carrera)?) (?:de|en) 2026',r'\1'),
(r' \([^()]{0,30}38 (?:años )?y (?:6(?: meses)?|medio)[^()]{0,12} '+A+r'\)',''),
(r',? con (?:subida gradual hasta|tope final en) (?:los )?67(?: años)?(?: en 2027)?',''),
(r'([Ll]a regla general|[Ll]a regla|[Ll]a ordinaria|[Ll]a edad ordinaria|[Ll]a edad) de 2026',r'\1'),(r', cifras de 2026',''),(r' \(2026\)',''),
(r'[Ee]n el (?:ejercicio|año) 2026','Desde 2027'),(r'Durante 2026','Desde 2027')]
mano=[]; n=0
def frase(f,d):
    global n
    if not K.search(f) : return f
    if re.search(r'2025|naci|ejemplo|simula',f): mano.append((d,f)); return f
    g=f
    for a,b in R: g=re.sub(a,b,g)
    g=base(g).replace('desde 2027 desde','desde').replace('en total','')
    g=re.sub(r'^(\s*(?:"text": ")?'+T+r')([a-z])',lambda m:m[1]+m[2].upper(),g) if re.match(r'\s*(?:"text": ")?'+T+'[A-Z0-9]',f) else g
    v=re.sub('<[^>]+>','',g)
    if K.search(v) or len(re.findall(r'\b67\b',v))>1 or v.count('38 años y 6 meses')>1 or v.count('2027')>1 or re.search(r'\b2026\b',re.sub(r'(RDL?|Decreto(?:-ley)?|Orden|criterio|Ley)[^.]{0,25}2026','',v)) or '  ' in v.strip() and '  ' not in f: mano.append((d,f)); return f
    n+=1; ej.append(re.sub(r'\s+',' ',v).strip()); return g
ej=[]
exec('def texto('+open('cambio-2027-edades.py',encoding='utf-8').read().split('def texto(')[1].replace('/tmp/mano-edades.json','/tmp/mano3.json'))


