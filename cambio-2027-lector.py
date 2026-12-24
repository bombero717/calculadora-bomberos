"""Tanda 15 del cambio a 2027: fallos señalados por el lector independiente, buscados en todo el sitio (HTML, JSON-LD y chat)."""
import re,glob,json,collections
W=r'(?:\s|</?(?:strong|em|a|span)\b[^>]*>)+'
T=r'(?:</?(?:strong|em)>)*'
G=[(re.compile(a.replace('~',W).replace('@',T)),b) for a,b in [
(r'mejores~meses~de~los~últimos~304','mejores meses de los últimos 308'),
(r'\s*(?:Subirá|Se~eleva)~gradualmente~hasta~67~en~2027\.',''),
(r'65 años con 38a 3m cotizados, o 66a 10m','65 años con 38 años y 6 meses cotizados, o 67 años con menos'),
(r'(Cálculo de la base reguladora) en 2026 (\(fórmula dual\))',r'\1 en 2027 \2'),
(r'(Requisitos y Cuantía|Años de Demora) en 2026',r'\1'),
(r'(21(?:&nbsp;|\s)% aproximadamente)\s+en 2026\)',r'\1)'),
(r'(Transfronterizo de 2023) \(vigente 2026\)',r'\1'),
(r'Social Sustitoria','Social Sustitutoria'),
(r'\(\*(totalización de periodos|liquidación a prorrata temporis)\*\)',r'(\1)'),
(r'(Artículo|artículo) 280\.6\b',r'\1 280.9'),
(r'(de la pensión de jubilación) en el año 2026\?',r'\1 en 2027?'),
(r'En el año 2026 entra en vigor la fase inicial del sistema dual de cálculo introducido','Desde 2026 se aplica el sistema dual de cálculo introducido'),
(r'La Seguridad Social calculará de oficio tu base reguladora mediante dos fórmulas y aplicará','La Seguridad Social calcula de oficio tu base reguladora con dos fórmulas y aplica'),
(r'A fecha de 22 de diciembre de 2026, el tope es de 3\.359,60 euros al mes en 14 pagas y pasa a 3\.481,00 euros el 1 de enero de 2027 \(Real Decreto-ley 46/2026\)','A fecha de 1 de enero de 2027, el tope es de 3.481,00 euros al mes en 14 pagas (Real Decreto-ley 46/2026); en 2026 era de 3.359,60 euros'),
(r'(artículo 57), Real Decreto-ley 3/2026 \(artículo 1\) y Real Decreto 241/2026 \(artículo 3\.1\)',r'\1, y Real Decreto-ley 46/2026'),
(r'(calendario transitorio de aplicación gradual) que concluye en 2027',r'\1 que terminó el 1 de enero de 2027'),
(r'el detalle completo, con las tablas por\s+tramos, está','más detalle'),
(r'(Las~DT~4ª\.7~y~40ª~)permite(~elegir)',r'\1permiten\2'),(r'(las~DT~4ª\.7~y~40ª~)(?:permite|deja)(~elegir)',lambda m:m[1]+('permiten' if 'permite' in m[0] else 'dejan')+m[2]),
(r'\s*\(25 años y 8 meses\)\)',', 25 años y 8 meses)'),
(r'los técnicos de soporte informático: la edad ordinaria es de 65 años con al menos','los técnicos de soporte informático. Desde 2027 la edad ordinaria es de 65 años con al menos'),
(r'Desde 2027 (<strong>)?no existe ningún coeficiente reductor',lambda m:(m[1] or '')+'No existe ningún coeficiente reductor'),
(r'tienen otro tratamiento y no suman a la pensión por encima de ciertos límites','no cotizan dentro de ciertos límites; lo que los pasa, sí'),
(r'\s*En~el~RETA~el~MEI~lo~paga~íntegro~el~autónomo\.(?=\s*(?:</div>|"|$))',''),
(r'(solidaridad@(?:</a>)?\.)\s*En~el~RETA~el~MEI~lo~paga~íntegro~el~autónomo\.',r'\1'),
(r'Es~la~compatibilidad~de~pensión~y~trabajo~desde~el~1~de~abril~de~2025~\(RDL~11/2024\)\.~Compatibilizas~pensión~y~trabajo,~cobrando~un~porcentaje~de~la~pensión~que~crece~con~los~años~de~demora','Te deja trabajar y cobrar parte de la pensión si te jubilas al menos un año después de tu edad ordinaria. El porcentaje crece con los años de demora'),
(r'Edad(?: ordinaria)? 2026(?=\s*</)','Edad ordinaria'),(r'(Base|Pensión) máxima 2026(?=\s*</)',r'\1 máxima'),(r'Base máxima 2026\.</strong> se fija','Base máxima.</strong> Se fija'),
(r'(<meta[^>]*content="Jubilación de [^"]*?) en 2026"',r'\1"'),
(r'Exige~haberte~jubilado~a~la~edad~ordinaria,~sin~anticipo','Exige haberte jubilado al menos un año después de tu edad ordinaria'),
(r'que exige la ordinaria sin anticipo y paga','que exige jubilarse al menos un año después de la edad ordinaria y paga'),
(r'Con~la~edad~ordinaria~cumplida,~cobras~un~porcentaje~de~la~pensión~que~crece~con~los~años~aplazados@,~y~pagas','Si te jubilas al menos un año después de tu edad ordinaria, cobras un porcentaje de la pensión que crece con los años aplazados, y pagas'),
(r'(?<=con )mejoras para mujeres\)','mejoras para mujeres y hombres)'),
(r'\(RD 1299/2006\): el túnel carpiano y la epicondilitis\. Debes acreditar','(RD 1299/2006). Debes acreditar'),
(r'el expediente con el que una asociación o sindicato solicita','el expediente con el que las organizaciones sindicales y empresariales piden juntas'),
(r' Una cotización alta los últimos años pesa mucho menos que sostenerla décadas\.',''),
(r'(leading-7">|"text": "|^)(<strong>)?Un porcentaje de la pensión que (<strong>)?crece',lambda m:(m[1] or '')+(m[2] or '')+'Cobras un porcentaje de la pensión que '+(m[3] or '')+'crece'),
(r'Mientras~estás~de~alta~en~la~campaña,~cada~día~cuenta~entero@\.','Cada día de alta en la campaña cuenta como uno y medio, sin pasar de los días del año (art. 247).'),
(r'salvo que percibas prestación por desempleo, que sí suma\. Por eso las carreras discontinuas tardan más en acumular años\.','salvo que percibas prestación por desempleo, que sí suma. Con campañas cortas, los años tardan más en juntarse.'),
(r'Se pide (<strong>)?65 años',r'Se piden \g<1>65 años'),
(r'(38 años y 6 meses) en 2027(</strong>)? para los 65',r'\1\2 desde 2027 para los 65'),(r'(38 años y 6 meses para los 65) en 2027',r'\1 desde 2027'),
(r'Va hasta el 31 de diciembre de 2026 y sigue valiendo hasta que haya otro','Se firmó hasta el 31 de diciembre de 2026 y sigue valiendo mientras no haya otro'),
(r'La de despido, 33, 6 meses como demandante de empleo y la indemnización','La de despido pide 33 años, 6 meses como demandante de empleo y la indemnización'),
(r'Si en tus últimos años las guardias suben la base, entran más bases en el promedio que fija la pensión, siempre por debajo de la base máxima','Lo que cobras por ellas entra en las bases con las que se calcula la pensión, sin pasar de la base máxima'),
(r'No es solo cobrar dos años menos\.','No es solo cobrar menos durante dos años.'),
(r'Dejáis~de~pagar~la~cuota','Tu empresa y tú dejáis de pagar la cuota'),
(r'(Con (?:<strong>)?35 años cotizados(?:</strong>)? puedes |con (?:<strong>)?35 años cotizados(?:</strong>)? puedes )adelantarla hasta 2 años por tu voluntad',r'\1adelantar la jubilación hasta 2 años por tu voluntad'),
(r'¿Cuánto cuenta una obra que acaba\?','¿Qué pasa con los meses entre una obra y otra?'),
(r'(leading-7">|"text": "|^)(<strong>)?Cambia cada año(</strong>)?: está',r'\1\g<2>Sí, y cambia cada año\g<3>: está'),
(r'(leading-7">|"text": "|^)(<strong>)?Lo promueven organizaciones sindicales y empleadoras',r'\1\g<2>Sí, pero no a título individual: lo promueven organizaciones sindicales y empleadoras'),
(r'Desde el 1 de septiembre de 2027 bajan a 35 horas y, en general, a cuatro guardias de 17 horas','Desde el 1 de septiembre de 2027 la jornada baja a 35 horas y el tope de guardias, en general, a cuatro de 17 horas'),
(r'Seis meses entre el fin de la residencia y tu primer nombramiento evitan un cero en el promedio, pero no cuentan','Si pasas seis meses entre el fin de la residencia y tu primer nombramiento, el relleno evita un cero en el promedio, pero esos meses no cuentan'),
(r'¿Hay jurisprudencia o criterios sobre la subrogación de plantillas al perder una contrata\?','¿Qué pasa con mi contrato si la empresa pierde la contrata?'),
(r'¿Cuánto será la cuantía de tu jubilación\?','¿Cuál será la cuantía de tu jubilación?'),
(r'(Forestal y Medio Ambiente)\.(</a>)\.',r'\1\2.'),
(r'Mediante~el~convenio~especial~de~la~disposición~adicional~52ª~de~la~LGSS:~quienes~hicieron~prácticas~formativas~no~remuneradas~antes~de~2024~pueden~recuperar~hasta~1\.825~días@~con~un~convenio~especial~con~la~TGSS,~que~debe~solicitarse~antes~del~31~de~diciembre~de~2028@~\(DA~52ª~TRLGSS\)','Con el convenio especial de la disposición adicional 52ª de la LGSS. Quienes hicieron prácticas formativas no remuneradas antes de 2024 pueden recuperar hasta 1.825 días si lo piden a la TGSS antes del 31 de diciembre de 2028'),
]]
N=collections.Counter(); bal=lambda t:[t.count('<'+x)-t.count('</'+x) for x in('strong','em','a','span')]
CHATNO={'¿'} # las preguntas del chat no se tocan
def ap(t,p):
    for r,s in G:
        y,n=r.subn(lambda m:m.expand(s) if isinstance(s,str) else s(m),t) if not isinstance(s,str) or '\\' not in s else r.subn(lambda m:re.sub(r'\\g<(\d)>|\\(\d)',lambda q:m[int(q[1] or q[2])] or '',s),t)
        if not n: continue
        if bal(y)!=bal(t): print('ETIQUETAS',p,r.pattern[:90]); continue
        t=y; N[r.pattern.replace(W,' ')[:60]]+=n
    return t
P=sorted(set(glob.glob('*.html')+glob.glob('*/*.html'))); k=c=0
for p in P:
    o=open(p,encoding='utf-8',newline='').read(); t=ap(o,p)
    if t!=o: k+=1; open(p,'w',encoding='utf-8',newline='').write(t)
s=open('faqs-source.json',encoding='utf-8').read(); F=json.loads(s)
for f in F:
    g=ap(f['respuesta'],f['id'])
    if g!=f['respuesta']: f['respuesta']=g; c+=1
open('faqs-source.json','w',encoding='utf-8').write(json.dumps(F,ensure_ascii=False,indent=2)+('\n' if s.endswith('\n') else ''))
print('páginas',k,'chat',c)
for r,_ in G:
    q=r.pattern.replace(W,' ')[:60]; print(N[q],q)
