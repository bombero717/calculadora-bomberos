#!/usr/bin/env python3
"""pagina-criterios.py: rehace la lista de /criterios-inss-jubilacion.html (y su lista para Google).
Para añadir un criterio: una entrada más en su grupo (el más nuevo, arriba) y ejecutar esto.
Entrada: (número, fecha, título corto, qué dice, ha cambiado o '', dónde lo explicamos, texto de ese enlace, palabras para el buscador)
Las sentencias llevan 's' delante del número y el nombre del PDF en SENT."""
import html, json, os, re, sys
RAIZ = os.path.dirname(os.path.abspath(__file__)); PAG = os.path.join(RAIZ, 'criterios-inss-jubilacion.html')
SENT = {'s304/2024': 'sentencia-ts-304-2024-ineptitud-jubilacion-anticipada.pdf', 's1347/2024': 'sentencia-ts-1347-2024-jubilacion-bomberos-sin-alta.pdf', 's145/2023': 'sentencia-ts-145-2023-jubilacion-anticipada-artistas.pdf'}
G = [
('edad', 'Edad y meses sin cotizar', [
 ('1/2026', '22 de enero de 2026', 'Lagunas de cotización, igual para hombres y mujeres', 'A los asalariados, los meses sin cotizar se les rellenan mejor al calcular la pensión: con el 100 % de la base mínima hasta el mes 60 y con el 80 % del 61 al 84. El INSS lo aplica igual a hombres y a mujeres.', '', '/normativa.html#lagunas', 'Lagunas de cotización', 'huecos paro base reguladora'),
 ('12/2024', '4 de julio de 2024', 'Jubilarse con la ley anterior a 2013', 'Si te quedaste sin trabajo antes del 1 de abril de 2013, puedes jubilarte con la ley anterior, a los 65 años, aunque después hayas trabajado, si entre todo no pasas de 12 meses.', '', '/normativa.html#antes-de-2013', 'Quién puede y qué gana', 'trabajos irrelevantes despido desempleo ere 2022'),
 ('27/2023', '26 de diciembre de 2023', 'Empleadas de hogar: los meses sin cotizar se rellenan', 'En las pensiones que empiezan desde 2024, los meses sin cotizar de las empleadas de hogar se rellenan como a cualquier asalariado. Antes no se hacía.', '', '/jubilacion-empleadas-hogar/#paro-lagunas-y-anos-anteriores-a-2012', 'Empleadas de hogar', 'lagunas limpiadora domestica casa'),
]),
('anticipada', 'Jubilación anticipada', [
 ('9/2026', '24 de marzo de 2026', 'Más de 545 días de baja', 'Si has pasado de los 545 días de baja y el INSS aún no ha decidido si te da una incapacidad, puedes pedir la jubilación anticipada sin volver antes al trabajo.', '', '/normativa.html#baja-545-dias', 'Baja de más de 545 días', 'baja medica enfermedad incapacidad temporal asimilada alta'),
 ('15/2025', '23 de octubre de 2025', 'Despido: los seis meses apuntado al paro', 'Los seis meses como demandante de empleo se cuentan hasta la fecha en la que te jubilas, que puedes fijar hasta tres meses antes o después de presentar la solicitud.', '', '/normativa.html#anticipada', 'Jubilación anticipada', 'demandante de empleo involuntaria sepe'),
 ('23/2023', '11 de septiembre de 2023', 'La empresa cierra sin despedirte', 'Si la empresa cierra de hecho y te deja sin un despido en regla, también puedes pedir la anticipada involuntaria. Tendrás que acreditar que cobraste la indemnización o que demandaste.', '', '/normativa.html#anticipada', 'Jubilación anticipada', 'despido tacito cierre indemnizacion involuntaria'),
 ('6/2020', '6 de marzo de 2020', 'Socios trabajadores de cooperativas', 'El INSS solo admite la anticipada involuntaria del socio de una cooperativa si hubo concurso de acreedores y el juez extinguió los contratos.', 'el Tribunal Supremo fue más allá en 2023 (sentencia 974/2023). Si cotizas en el Régimen General, vale con que la Asamblea General acuerde el cese por la mala situación económica.', '/normativa.html#cooperativas', 'Socios de cooperativas', 'cooperativista socio trabajo asociado involuntaria'),
 ('3/2020', '18 de febrero de 2020', 'El Servicio Social de la Mujer', 'Cuenta igual que la mili: hasta un año para llegar a los 35 cotizados de la anticipada voluntaria, o a los 33 de la involuntaria y de la parcial.', '', '/normativa.html#servicio-militar', 'Mili y Servicio Social', 'mili servicio militar femenino obligatorio prestacion social'),
 ('s304/2024', '21 de febrero de 2024', 'Despido por ineptitud', 'El Tribunal Supremo dijo que no abría la puerta a la anticipada involuntaria, pero juzgaba un caso de la ley anterior.', 'desde el 1 de enero de 2022 vale cualquier despido objetivo, también por ineptitud (Ley 21/2021).', '/normativa.html#anticipada', 'Jubilación anticipada', 'no apto despido objetivo involuntaria'),
]),
('cuerpos', 'Bomberos, policías y otros cuerpos con coeficiente', [
 ('24/2026', '10 de diciembre de 2026', 'Los años con contrato', 'Los años con contrato administrativo o laboral indefinido cuentan para el coeficiente si hacías el trabajo de un funcionario de carrera, después conseguiste la plaza y esos años llevan la cotización adicional. Los bomberos y bomberos forestales con contrato laboral no dependen de esto: su norma ya los incluye.', '', '/normativa.html#contrato-laboral-coeficiente', 'Contratados y coeficiente', 'laboral administrativo policia local bombero 0,20'),
 ('23/2026', '19 de noviembre de 2026', 'Los años de interino y las prácticas', 'Los años de interino cuentan para adelantar la jubilación si después sacaste la plaza y tu cuerpo admite interinos. De las prácticas, solo cuenta el tiempo en el que ya trabajabas en un puesto, como uno más.', '', '/normativa.html#interinos-practicas-coeficiente', 'Interinos y prácticas', 'interinidad academia curso formacion policia local mossos bombero 0,20'),
 ('20/2026', '30 de septiembre de 2026', 'Jubilarte con el coeficiente desde otro trabajo', 'Bomberos, bomberos forestales, agentes forestales y policías locales pueden usar su coeficiente aunque ya trabajen en otra cosa, si están de alta o en situación asimilada. No vale para la Ertzaintza, los Mossos ni la Policía Foral.', '', '/normativa.html#alta-actividad-penosa', 'El requisito de estar de alta', 'dejar el cuerpo alta hecho causante'),
 ('10/2026', '29 de abril de 2026', 'Bomberos forestales: segunda actividad', 'El tiempo de segunda actividad cuenta para el coeficiente si sigues adscrito a un operativo de extinción de incendios forestales.', '', '/bomberos-forestales/normativa.html#criterio-10-2026', 'Segunda actividad', 'bombero forestal operativo extincion'),
 ('2/2026', '29 de enero de 2026', 'Bomberos forestales: contratos de campaña', 'Cuentan todos los periodos trabajados como bombero forestal, aunque sean contratos temporales con parones en medio. Los meses sin contrato no suman, pero no borran lo anterior.', 'ya no hace falta seguir de bombero forestal el día que te jubilas. Basta con estar de alta en cualquier trabajo o en situación asimilada, por ejemplo apuntado al paro (criterio 20/2026).', '/bomberos-forestales/normativa.html#criterio-2-2026', 'Contratos de campaña', 'temporal temporada bombero forestal'),
 ('21/2025', '27 de noviembre de 2025', 'Bomberos forestales: años en el antiguo régimen agrario', 'Los años de bombero forestal que se cotizaron en el antiguo Régimen Especial Agrario cuentan para el coeficiente, si trabajabas para una administración u organismo público.', '', '/bomberos-forestales/normativa.html#criterio-2-2026', 'Bomberos forestales', 'reass agrario'),
 ('10/2025', '10 de junio de 2025', 'Reducción de jornada y tiempo parcial', 'No te restan para el coeficiente: cada día cuenta como trabajado entero, sea cual sea tu jornada. Vale para todos los oficios que lo tienen y para la jubilación por discapacidad.', '', '/bomberos/preguntas-frecuentes.html', 'Preguntas de bomberos', 'media jornada cuidado hijos discapacidad mineria ferroviarios vuelo'),
 ('21/2022', '29 de noviembre de 2022', 'Policía Foral de Navarra', 'Las bajas médicas (hasta los 18 meses), los permisos retribuidos y la representación sindical cuentan para el coeficiente. La excedencia y el curso de ingreso, no.', 'lo que decía de los interinos y los contratados lo cambian en general los criterios 23/2026 y 24/2026.', '/policia-foral-navarra/normativa.html#criterio-21-2022', 'Policía Foral', 'navarra segunda actividad practicas excedencia'),
 ('15/2022', '29 de abril de 2022', 'Mossos d’Esquadra', 'Cómo se aplica el coeficiente a los Mossos y cómo se le suma la rebaja de un cuerpo anterior, por ejemplo la Guardia Urbana.', '', '/mossos-desquadra/normativa.html#varios-cuerpos', 'Mossos: varios cuerpos', 'mosso cataluña guardia urbana segunda actividad'),
 ('7/2019', '3 de abril de 2019', 'Policía local: servicios especiales y auxiliares', 'No cuentan los años de auxiliar de policía local ni los servicios especiales, por ejemplo por un cargo político. La representación sindical sí cuenta.', '', '/policia-local/normativa.html#criterio-7-2019', 'Policía local', 'contrato administrativo liberado sindical auxiliar'),
 ('4/2019', '1 de febrero de 2019', 'Policía local y varios cuerpos', 'Cómo se aplica el coeficiente 0,20 de la policía local (Real Decreto 1449/2018) y cómo se le suma la rebaja de otro cuerpo.', 'ya no hace falta seguir de policía local el día que te jubilas. Basta con estar de alta en cualquier trabajo o en situación asimilada (criterio 20/2026). En el PDF, lo de los años de interino sale como derogado, pero desde 2026 vuelven a contar (criterio 23/2026).', '/policia-local/normativa.html#varios-cuerpos', 'Policía local: varios cuerpos', 'guardia municipal'),
 ('s1347/2024', '17 de diciembre de 2024', 'Bomberos que ya no trabajan de bombero', 'Un bombero puede jubilarse con su coeficiente aunque el día de jubilarse ya no esté de alta como bombero. De esta sentencia del Tribunal Supremo salió el criterio 20/2026.', '', '/bomberos/normativa.html#criterio-alta', 'Bomberos: el alta', 'alta hecho causante'),
]),
('seguir', 'Parcial, activa y retrasar la jubilación', [
 ('22/2026', '19 de octubre de 2026', 'Jubilación activa con dos trabajos', 'Si trabajas como empleado y como autónomo y cumples los requisitos en los dos regímenes, puedes cobrar las dos pensiones en jubilación activa. No cabe cobrar la activa en uno y la ordinaria en el otro.', '', '/normativa.html#activa-pluriactividad', 'Activa con dos trabajos', 'pluriactividad autonomo reta compatibilidad'),
 ('16/2025', '3 de noviembre de 2025', 'Parcial con años de Clases Pasivas', 'Si también cotizaste en Clases Pasivas, esos años cuentan para fijar tu edad ordinaria, pero no para los 33 años que pide la parcial ni para su cuantía.', '', '/normativa.html#parcial', 'Jubilación parcial', 'computo reciproco militar funcionario relevo'),
 ('5/2025', '12 de marzo de 2025', 'Activa y parcial desde abril de 2025', 'Qué pasa si ya estabas en jubilación activa, cuándo suben los 5 puntos y cuándo se pierden, y cuándo puedes cambiar la reducción de jornada de la parcial.', 'lo que dice de la opción mixta al retrasar la jubilación ya no vale. Hoy la regula el Real Decreto 416/2026.', '/normativa.html#activa-desde-2025', 'Lo que aclara de la activa', 'compatibilidad trabajar jubilado demora relevo fijo discontinuo'),
 ('16/2024', '8 de agosto de 2024', 'Retrasar la jubilación a tiempo parcial', 'Si trabajas a tiempo parcial después de tu edad ordinaria, cada día de alta cuenta entero para cobrar más por haber esperado.', '', '/normativa.html#flexible', 'Jubilación demorada', 'demora complemento 4 % media jornada'),
 ('19/2020', '4 de noviembre de 2020', 'Fijos discontinuos y la parcial', 'Si pasas a jornada completa, tus años de fijo discontinuo cuentan enteros para los seis de antigüedad que pide la parcial, también los meses entre campañas.', '', '/normativa.html#parcial-fijos-discontinuos', 'Fijos discontinuos', 'relevo antiguedad campaña'),
]),
('brecha', 'Complemento por hijos y pensión mínima', [
 ('19/2026', '22 de septiembre de 2026', 'La madre no devuelve lo cobrado', 'Si el INSS le reconoce al padre el complemento por hijos con atrasos, la madre no tiene que devolver lo que ya cobró.', '', '/normativa.html#brecha-genero-progenitor', 'Quién lo cobra', 'brecha de genero reintegro'),
 ('17/2026', '28 de mayo de 2026', 'Qué pensiones se comparan', 'Si los dos progenitores pueden cobrar el complemento por hijos, es para quien tenga la pensión más baja. Se compara la inicial con sus subidas anuales, sin contar los complementos.', '', '/normativa.html#brecha-genero-progenitor', 'Quién lo cobra', 'brecha de genero padre madre'),
 ('13/2026', '11 de mayo de 2026', 'Pensión mínima con incapacidad total antes de los 60', 'El INSS solo te completa la pensión hasta la mínima si la incapacidad permanente total viene de una enfermedad común, no de un accidente no laboral.', 'el Tribunal Supremo dijo lo contrario en su sentencia 1007/2024. Si te lo niegan, puedes reclamar y citarla.', '/normativa.html#minimos-incapacidad-total', 'Mínimos con incapacidad total', 'complemento por minimos ipt accidente'),
 ('12/2025', '2 de julio de 2025', 'Los hombres también lo cobran', 'Los hombres cobran el complemento por hijos en las mismas condiciones que las mujeres. Quien ya está jubilado puede pedirlo si su pensión empezó el 4 de febrero de 2021 o después.', '', '/normativa.html#brecha-genero-progenitor', 'Quién lo cobra', 'brecha de genero padre atrasos'),
 ('7/2025', '27 de marzo de 2025', 'Recuperar el antiguo complemento por maternidad', 'Si te lo rebajaron porque el otro progenitor cobra el complemento de brecha de género, puedes recuperarlo cuando él o ella deje de tenerlo.', '', '/normativa.html#complemento-maternidad-antiguo', 'Complemento por maternidad', 'maternidad 2016 2021'),
]),
('artistas', 'Artistas y autores', [
 ('15/2023', '10 de julio de 2023', 'Cobrar la pensión y seguir creando', 'Artistas y autores pueden cobrar el 100 % de la pensión y seguir con su actividad, con los derechos de autor y de imagen que salgan de ella. Dar clases de forma habitual y cobrando no entra, si obliga a un alta.', '', '/normativa.html#actividad-artistica', 'Pensión y actividad artística', 'escritor musico actor derechos propiedad intelectual'),
 ('s145/2023', '21 de febrero de 2023', 'Artistas que se adelantan: el 8 % por año', 'Muestra cómo hizo el INSS la cuenta a una artista que se jubiló antes de su edad: un 8 % por año, y el año empezado contó entero.', '', '/artistas/normativa.html#como-se-aplica', 'Cómo se aplica el 8 %', 'reduccion anticipada actriz'),
]),
]
PDF = '<span class="pdf-marca" aria-hidden="true">PDF</span>'
HOJA = '<svg class="pdf-hoja" width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14.5 1H6a2.5 2.5 0 0 0-2.5 2.5v17A2.5 2.5 0 0 0 6 23h12a2.5 2.5 0 0 0 2.5-2.5V7z" fill="#d9141c"/><path d="M14.5 1v4.5A1.5 1.5 0 0 0 16 7h4.5z" fill="#ffb3b3"/><path d="M12 10.5v7.5M8.7 14.9l3.3 3.3 3.3-3.3" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def nb(s): return html.escape(s, quote=False).replace(' %', '&nbsp;%')
def datos(n):
    s = n[0] == 's'; num = n[1:] if s else n
    return s, num, ('sentencia-' if s else 'criterio-') + num.replace('/', '-'), '/documentos/' + (SENT[n] if s else f"criterio-gestion-inss-{num.replace('/', '-')}.pdf")
sal, lista, malos = [], [], []
for gid, gt, C in G:
    sal.append(f'''        <section id="{gid}" class="grupo scroll-mt-6 bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-6">
            <h2 class="text-2xl font-bold text-slate-900">{gt}</h2>''')
    for n, fecha, tit, dice, ojo, url, enl, pal in C:
        s, num, id_, pdf = datos(n); nom = ('Sentencia del Tribunal Supremo ' if s else 'Criterio ') + num
        if not os.path.exists(RAIZ + pdf): malos.append(pdf)
        pag, _, anc = url.partition('#'); f = RAIZ + (pag + 'index.html' if pag.endswith('/') else pag)
        if not os.path.exists(f) or (anc and f'id="{anc}"' not in open(f, encoding='utf-8').read()): malos.append(url)
        lista.append({'@type': 'ListItem', 'position': len(lista) + 1, 'item': {'@type': 'DigitalDocument', 'name': f"{'Sentencia del Tribunal Supremo' if s else 'Criterio de gestión del INSS'} {num}: {tit}", 'description': dice, 'url': f'https://calculatujubilacion.es/criterios-inss-jubilacion.html#{id_}', 'encoding': {'@type': 'MediaObject', 'encodingFormat': 'application/pdf', 'contentUrl': 'https://calculatujubilacion.es' + pdf}}})
        sal.append(f'''            <article id="{id_}" class="criterio scroll-mt-6 mt-5 border border-slate-200 rounded-xl p-5" data-b="{html.escape(pal)}">
                <h3 class="text-xl font-bold text-slate-900"><span class="block text-lg text-sky-700">{nom}</span> {nb(tit)}</h3>
                <p class="text-base text-slate-500 mt-1">{fecha}</p>
                <p class="text-lg text-slate-600 leading-7 mt-3">{nb(dice)}</p>''' + (f'''
                <p class="text-lg text-slate-600 leading-7 mt-3"><strong class="text-amber-800">Ojo:</strong> {nb(ojo)}</p>''' if ojo else '') + f'''
                <div class="mt-4 flex flex-wrap gap-3">
                    <a href="{pdf}" target="_blank" rel="noopener noreferrer" class="btn-pdf inline-flex items-center gap-2 px-4 py-2 rounded-lg text-white text-lg font-semibold" aria-label="{'Sentencia' if s else 'Criterio'} {num} (PDF)">{PDF}<span>{f'Sentencia<span class="solo-ancho"> {num}</span>' if s else f'Criterio {num}'}</span>{HOJA}</a>
                    <a href="{url}" class="inline-flex items-center px-4 py-2 rounded-lg bg-white text-slate-900 border border-slate-300 hover:bg-slate-100 text-lg font-semibold" aria-label="Ver la explicación: {html.escape(enl)}">Ver la explicación</a>
                </div>
            </article>''')
    sal.append('        </section>\n')
if malos: sys.exit('No existe: ' + ', '.join(malos))
en_disco = {'/documentos/' + x for x in os.listdir(RAIZ + '/documentos') if x.endswith('.pdf')}; puestos = {datos(c[0])[3] for g in G for c in g[2]}
if en_disco - puestos: print('AVISO, PDF sin entrada en la página:', sorted(en_disco - puestos))
try:
    import pikepdf
    for x in sorted(en_disco):
        with pikepdf.open(RAIZ + x) as p:
            i, m = p.docinfo, p.open_metadata(); w = 'https://calculatujubilacion.es'
            if not (str(i.get('/Title', '')).strip() and str(i.get('/Author', '')).strip() and str(i.get('/Subject', '')) == w and 'calculatujubilacion.es' in str(i.get('/Keywords', '')) and m.get('dc:title') and m.get('dc:description') == w):
                print('AVISO, PDF con propiedades sin completar:', x)
except ImportError: print('AVISO: sin pikepdf no se comprueban las propiedades de los PDF (pip install pikepdf)')
t = open(PAG, encoding='utf-8').read()
def cambia(t, a, b, x): i = t.index(a) + len(a); return t[:i] + x + t[t.index(b, i):]
t = cambia(t, '<!-- CRITERIOS:inicio -->', '<!-- CRITERIOS:fin -->', '\n' + '\n'.join(sal) + '        ')
t = cambia(t, '<script type="application/ld+json" id="lista-criterios">', '</script>', '\n' + json.dumps({'@context': 'https://schema.org', '@type': 'ItemList', 'name': 'Criterios del INSS y sentencias sobre jubilación', 'numberOfItems': len(lista), 'itemListElement': lista}, ensure_ascii=False, indent=1) + '\n    ')
nc = sum(1 for g in G for c in g[2] if c[0][0] != 's'); t = re.sub(r'(<strong id="cuantos">)[^<]*', rf'\g<1>{nc} criterios y {len(lista) - nc} sentencias', t)
open(PAG, 'w', encoding='utf-8').write(t); print(nc, 'criterios y', len(lista) - nc, 'sentencias')
