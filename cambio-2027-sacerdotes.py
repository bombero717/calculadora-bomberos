"""Tanda 18 del cambio a 2027: ministros de culto en presente (RD 737/2026, en vigor el 25-12-2026; RD 1005/2026, en vigor el 1-1-2027)."""
import re,json
G=[(r'La edad que se exige cambia el 25 de diciembre de 2026: hasta entonces, 65 años \(RD 487/1998, art\. 1\.a\); desde esa fecha, la edad ordinaria de jubilación \(RD 737/2026, disposición final 3\.ª\)','La edad que se exige es la edad ordinaria de jubilación desde el 25 de diciembre de 2026 (RD 737/2026, disposición final 3.ª); antes eran 65 años'),
(r'El RD 737/2026, que entra en vigor el 25 de diciembre de 2026, permite','El RD 737/2026, en vigor desde el 25 de diciembre de 2026, permite'),
(r'entran en el Régimen General el (<strong>)?1 de enero de 2027(</strong>)? \(RD 1005/2026\)',r'están en el Régimen General desde el \g<1>1 de enero de 2027\2 (RD 1005/2026)'),
(r'Sí, en cuanto entren en vigor las normas nuevas y pagando su capital coste(</strong>)?\.',r'Sí, pagando su capital coste\1.'),
(r'se podrán reconocer como cotizados para la jubilación desde que entre en vigor el RD 737/2026, el (<strong>)?25 de diciembre de 2026(</strong>)?\.',r'se reconocen como cotizados para la jubilación desde el \g<1>25 de diciembre de 2026\2 (RD 737/2026).'),
(r'Los de la Iglesia Ortodoxa Rumana, desde que entre en vigor el RD 1005/2026, el (<strong>)?1 de enero de 2027(</strong>)?\.',r'Los de la Iglesia Ortodoxa Rumana, desde el \g<1>1 de enero de 2027\2 (RD 1005/2026).'),
(r'A partir del 25 de diciembre de 2026, la edad exigida es la ordinaria de jubilación y cambia','Desde el 25 de diciembre de 2026, la edad exigida es la ordinaria de jubilación y ha cambiado')]
def ap(t,q=''):
    for a,b in G:
        t,n=re.subn(a,lambda m:re.sub(r'\\g<(\d)>|\\(\d)',lambda x:m[int(x[1] or x[2])] or '',b),t); print(q,n,a[:60])
    return t
p='jubilacion-sacerdotes-religiosos/index.html'; t=open(p,encoding='utf-8',newline='').read(); open(p,'w',encoding='utf-8',newline='').write(ap(t))
t=open('index.html',encoding='utf-8',newline='').read(); t=t.replace('pastores evangélicos y adventistas podrán sumar años anteriores a su alta','pastores evangélicos y adventistas ya pueden sumar años anteriores a su alta').replace('los ministros ortodoxos rumanos entran en el Régimen General en 2027','los ministros ortodoxos rumanos, en el Régimen General desde 2027'); open('index.html','w',encoding='utf-8',newline='').write(t)
s=open('faqs-source.json',encoding='utf-8').read(); F=json.loads(s)
for f in F:
    if f['id']=='nb53_0001': f['respuesta']=ap(f['respuesta'],'chat')
open('faqs-source.json','w',encoding='utf-8').write(json.dumps(F,ensure_ascii=False,indent=2)+('\n' if s.endswith('\n') else ''))
