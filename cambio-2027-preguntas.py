"""Tanda 14 del cambio a 2027: «¿Qué cambia desde 2027?» repetía la edad; ahora dice qué ha cambiado respecto a 2026 (DT 7.ª y 9.ª LGSS)."""
import re,glob,json
V=['Dos cosas. Para jubilarte a los 65 se piden **38 años y 6 meses**, tres meses más que en 2026, y para cobrar el 100 % hacen falta **37 años**, medio año más. Quien no llega a los 38 y medio se jubila a los 67.',
'La carrera que se pide a los 65 ha pasado de 38 años y 3 meses a **38 años y 6 meses**. Con menos, la edad es de **67 años**. Y el 100 % de la pensión pide ahora 37 años cotizados.',
'En 2027 se termina el calendario que subía la edad poco a poco: queda fija en **67 años**, o en **65 con 38 años y 6 meses** cotizados. También se fija en 37 años lo que hay que cotizar para el 100 %.',
'Se piden **tres meses más** de cotización para irte a los 65 (38 años y 6 meses) y **seis más** para cobrar el 100 % (37 años). Sin esa carrera, tu edad es la de 67 años.',
'Antes te bastaban 38 años y 3 meses para los 65; ahora son **38 años y 6 meses**. Si te faltan, esperas a completarlos o a cumplir **67 años**, lo que llegue antes. El 100 % se alcanza con 37 años.',
'La edad de quien tiene una carrera más corta sube dos meses, de 66 años y 10 meses a **67 años**. Para los 65 hacen falta **38 años y 6 meses**, y para el porcentaje completo, 37 años.',
'Ya no habrá más subidas de edad previstas en la ley: **65 años** con 38 años y 6 meses cotizados y **67** con menos. Para que la pensión sea del 100 % se piden 37 años, seis meses más que en 2026.',
'Tres datos: **38 años y 6 meses** cotizados para jubilarte a los 65 (eran 38 y 3 meses), **67 años** si no los tienes (eran 66 y 10 meses) y 37 años para el 100 % (eran 36 y medio).',
'Cambia lo que tienes que haber cotizado: **38 años y 6 meses** para los 65 y **37 años** para el 100 % de la base reguladora. Los 15 años mínimos para tener pensión siguen igual.',
'El último escalón de la reforma de 2011: la edad general llega a los **67 años** y solo se jubila a los 65 quien reúne **38 años y 6 meses**. El mínimo de 15 años cotizados no se ha tocado.',
'Que hay que haber cotizado un poco más: **38 años y 6 meses** para retirarte a los 65 y **37 años** para el porcentaje completo. Si no llegas a lo primero, te toca a los 67.',
'Quien no reúne **38 años y 6 meses** se jubila a los **67**, dos meses más tarde que en 2026. La pensión completa pide 37 años cotizados y la mínima carencia sigue en 15.']
V[11]=V[11].replace('la mínima carencia','la carencia mínima')
pl=lambda x:x.replace('**',''); ht=lambda x:re.sub(r'\*\*(.*?)\*\*',r'<strong>\1</strong>',x)
s=open('faqs-source.json',encoding='utf-8').read(); F=json.loads(s); k=c=0
R=r'¿(?:Y en|Qué cambia (?:desde|en)|Y desde) 2027\?'
for p in sorted(glob.glob('jubilacion-*/index.html')):
    t=open(p,encoding='utf-8',newline='').read()
    if not re.search(R+'</span>',t): continue
    v=V[k%12]; k+=1
    t,a=re.subn(r'("name": ")'+R+r'(".*?"text": ")[^"]*"',lambda m:m[1]+'¿Qué ha cambiado en 2027?'+m[2]+pl(v)+'"',t,count=1,flags=re.S)
    t,b=re.subn(R+r'(</span>.*?leading-7">).*?(</div>)',lambda m:'¿Qué ha cambiado en 2027?'+m[1]+ht(v)+m[2],t,count=1,flags=re.S)
    assert a==b==1,(p,a,b)
    open(p,'w',encoding='utf-8',newline='').write(t); d='/'+p[:-10]
    for f in F:
        if f['url']==d and re.fullmatch(R,f['pregunta']): f['respuesta']=pl(v); c+=1
open('faqs-source.json','w',encoding='utf-8').write(json.dumps(F,ensure_ascii=False,indent=2)+('\n' if s.endswith('\n') else ''))
print('fichas',k,'chat',c,[ (f['id'],f['url']) for f in F if re.fullmatch(R,f['pregunta']) and f['respuesta'] not in map(pl,V)])
def r(p,*x):
    p=f'jubilacion-{p}/index.html'; t=open(p,encoding='utf-8',newline='').read()
    for a,b in x: assert a in t,(p,a); t=t.replace(a,b)
    open(p,'w',encoding='utf-8',newline='').write(t)
r('animadores-turisticos',('en 2027 se pedirán','desde 2027 se piden')); r('camareros',('en 2027 se pedirán','desde 2027 se piden')); r('tecnicos-mantenimiento',('en 2027 se pedirán','desde 2027 se piden')); r('tecnicos-alarmas',('en 2027 serán necesarios','desde 2027 son necesarios'))
r('fresadores',('En 2027 el listón sube a 38 años y 6 meses, y se exigen','Se exigen')); r('secretarias',('En 2027 el listón sube a <strong>38 años y 6 meses</strong>, con 15 años de carencia mínima.','La carencia mínima es de 15 años.'))
