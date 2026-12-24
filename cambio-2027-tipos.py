"""Tanda 12 del cambio a 2027: porcentaje por mes cotizado (DT 9.ª) y cotización de la parcial de la industria (DT 4.ª.6.g)."""
import json,re
s=open('faqs-source.json',encoding='utf-8').read(); F=json.loads(s); D={f['id']:f for f in F}
D['nb0073']['respuesta']='Los 15 primeros años dan el 50 %. Después, cada uno de los 248 meses siguientes suma un 0,19 % y cada uno de los 16 últimos, un 0,18 %, hasta el 100 % con 37 años (disposición transitoria 9.ª de la LGSS).'
D['nb0413']['respuesta']=D['nb0413']['respuesta'].replace('10,60% en 2026','10,60 %')
D['nb2_0309']['respuesta']=D['nb2_0309']['respuesta'].replace('En 2026, la empresa y el jubilado parcial deben cotizar por el 50% de la base de jornada completa (subiendo un 10% anual hasta el 80% en 2029)','En 2027, la empresa y el jubilado parcial cotizan por el 60 % de la base de jornada completa (el 70 % en 2028 y el 80 % en 2029)')
D['nb0223']['respuesta']=D['nb0223']['respuesta'].replace('(50% en 2026, subiendo a 80% en 2029)','(60 % en 2027, 70 % en 2028 y 80 % en 2029)')
R=[(r'- Durante los primeros 49 meses adicionales \(meses 1 al 49 tras los 15 años\) se suma un 0,21% por cada mes\.','- Durante los primeros 248 meses adicionales se suma un 0,19 % por cada mes.'),
(r'- Durante los meses posteriores se suma un 0,19% por cada mes adicional\.','- Durante los 16 meses siguientes se suma un 0,18 % por cada mes.'),
(r'\s*A partir de 2027, el requisito para obtener el 100% será haber cotizado un total de 37 años\.',''),
(r'En 2026, la cotización de la empresa y del relevado se realiza sobre el 50% de la base de jornada completa \(incrementándose un 10% anual hasta alcanzar el 80% en 2029\)','En 2027, la empresa y el relevado cotizan por el 60 % de la base de jornada completa (el 70 % en 2028 y el 80 % en 2029)')]
def ap(t):
    n=0
    for a,b in R: t,k=re.subn(a,b,t); n+=k
    return t,n
for i in('fq_00006','fq_00016'): D[i]['respuesta'],n=ap(D[i]['respuesta']); print(i,n,D[i]['respuesta'],'\n')
open('faqs-source.json','w',encoding='utf-8').write(json.dumps(F,ensure_ascii=False,indent=2)+('\n' if s.endswith('\n') else ''))
p='preguntas-frecuentes.html'; t=open(p,encoding='utf-8',newline='').read(); t,n=ap(t); open(p,'w',encoding='utf-8',newline='').write(t); print(p,n)
for i in('nb0073','nb0223','nb2_0309','nb0413'): print(i,D[i]['respuesta'])
