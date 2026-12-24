"""Para el 1 de enero de 2027: médicos de familia y pediatras (75 %, disposición transitoria 35.ª LGSS).
Uso: python3 cambio-2027-medicos.py sin                          -> no hay prórroga: «se pudo pedir hasta…»
     python3 cambio-2027-medicos.py con "31 de diciembre de 2027"  -> prórroga publicada en el BOE hasta esa fecha
A 24-12-2026 no consta prórroga (el Real Decreto-ley 46/2026 no la trae): comprobarlo otra vez en el BOE antes de ejecutar."""
import re,json,sys
modo=sys.argv[1]; D=r'((?:<strong>)?(?:31 de diciembre de 2026|31-12-2026|31/12/2026))'
S=r'((?:</?strong>)*)'
def ap(t):
    if modo=='con':
        return re.sub(r'(puede pedir hasta el |prevista hasta el |abiert[oa] hasta el |para (?:pedirlo|acogerse) (?:termina el|acaba el|llega hasta el) |antes del |prorrogado hasta el |más allá del |la pida hasta el )((?:<strong>)?)(?:31 de diciembre de 2026|31-12-2026|31/12/2026)',lambda m:m[1]+m[2]+sys.argv[2],t)
    for a,b in [(r'(solo )?(S|s)e puede pedir hasta el '+D,r'\1\2e pudo pedir hasta el \3'),(r'Está prevista hasta el '+D,r'Se pudo pedir hasta el \1'),(r'abierto hasta el '+D,r'que se pudo pedir hasta el \1'),(r'abierta hasta el '+D,r'que se pudo pedir hasta el \1'),
      (r'El plazo para (pedirlo|acogerse) (?:termina el|acaba el|llega hasta el) '+D,r'El plazo para \1 acabó el \2'),(r'si lo piden antes del 31 de diciembre de 2026; después lo conservan','si ya lo tenían el 31 de diciembre de 2026'),
      (r'para quien la pida hasta el '+D+', que la conserva',r'para quien la tenía el \1, que la conserva'),(r'prorrogado hasta el '+D,r'que se pudo pedir hasta el \1'),
      (r'quien (ya )?l(o|a) tenga(?: ya)?( ese día)?'+S+' l[oa] conserva',r'quien ya l\2 tenía\3\4 l\2 conserva'),(r'quien la esté aplicando a esa fecha puede mantenerla','quien ya la aplicaba en esa fecha puede mantenerla'),(r'quien esté compatibilizando en esa fecha puede','quien ya compatibilizaba en esa fecha puede'),
      (r'tiene fecha límite\.((?:</strong>)?) Si estás a punto de acogerte, confirma en el BOE y en tu servicio de personal si se renueva más allá del '+D+r'((?:</strong>)?), y pídela con tiempo\.',r'ya no admite solicitudes nuevas.\1 El plazo acabó el \2\3. Pregunta en tu servicio de personal si se ha aprobado otra prórroga.'),
      (r' ?(?:Mira|Confirma) en el BOE si se (?:prorroga|renueva)\.',''),(r'; confirma en el BOE si se (?:prorroga|renueva)\.','.')]:
        t=re.sub(a,b,t)
    return t
for p in ('jubilacion-medicos','jubilacion-pediatras','jubilacion-personal-estatutario-sanidad-publica'):
    f=p+'/index.html'; o=open(f,encoding='utf-8',newline='').read(); t=ap(o); print(f,'cambia' if t!=o else 'IGUAL: MIRAR'); open(f,'w',encoding='utf-8',newline='').write(t)
s=open('faqs-source.json',encoding='utf-8').read(); F=json.loads(s); c=0
for x in F:
    if re.search(r'(?:75 ?%|activa sanitaria)',x['respuesta']) and re.search(D,x['respuesta']):
        g=ap(x['respuesta']); c+=g!=x['respuesta']; x['respuesta']=g
open('faqs-source.json','w',encoding='utf-8').write(json.dumps(F,ensure_ascii=False,indent=2)+('\n' if s.endswith('\n') else '')); print('chat',c)
