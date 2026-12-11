#!/usr/bin/env python3
"""Genera /profesiones-a-z.html a partir de hub-profesiones.js.

Ejecutar al crear o quitar una ficha (y actualizar RECIENTES con las 6 últimas):
    python3 generar-profesiones-a-z.py
La página se escribe en HTML estático para que Google vea los enlaces.
Toma la cabecera, el menú y el pie de como-tramitar-tu-jubilacion.html.
"""
import json, re, html, unicodedata, os

ROOT = os.path.dirname(os.path.abspath(__file__))
# Las 6 fichas más recientes, de la más nueva a la más antigua (slug del buscador).
RECIENTES = ['empleados-comida-rapida', 'directores-seguridad', 'guardas-coto-caza',
             'guardapescas-maritimos', 'guardas-rurales', 'operadores-central-electrica']
FECHA_ACTUALIZACION = '11 de diciembre de 2026'  # cambiar al añadir o quitar profesiones
EXCLUIR = set()  # se incluyen todas, para que el total coincida con el de la portada
HEX = {"green": "#16a34a", "orange": "#ea580c", "sky": "#0284c7", "red": "#dc2626", "pink": "#db2777", "violet": "#7c3aed",
       "slate": "#475569", "blue": "#2563eb", "cyan": "#0891b2", "zinc": "#52525b", "amber": "#d97706", "yellow": "#ca8a04",
       "lime": "#65a30d", "rose": "#e11d48", "indigo": "#4f46e5", "fuchsia": "#c026d3", "stone": "#57534e", "teal": "#0d9488",
       "purple": "#9333ea", "emerald": "#059669"}
# Color de cada calculadora propia, el de su tarjeta en la portada (se lee de index.html).
TW = {'slate-600': '#475569', 'slate-700': '#334155', 'teal-600': '#0d9488', 'red-600': '#dc2626', 'yellow-400': '#facc15',
      'blue-700': '#1d4ed8', 'blue-900': '#1e3a8a', 'emerald-700': '#047857', 'rose-600': '#e11d48', 'rose-900': '#881337',
      'amber-600': '#d97706', 'violet-600': '#7c3aed', 'neutral-900': '#171717', 'cyan-600': '#0891b2', 'cyan-800': '#155e75',
      'indigo-600': '#4f46e5', 'green-700': '#15803d', 'sky-700': '#0369a1', 'zinc-600': '#52525b'}
COLOR_PORTADA = {}
for _m in re.finditer(r'<a href="(/[^"$]+/)"[^>]*class="(profession-card[^"]*)"', open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()):
    _c = re.search(r'border-t-([a-z]+-\d+)', _m.group(2))
    if 'category-tile' not in _m.group(2) and _c:
        COLOR_PORTADA[_m.group(1)] = TW[_c.group(1)]
COTIZ = {"Autónomo": "bg-sky-600", "Empleado": "bg-orange-600", "Mixto": "bg-violet-600"}
URL = 'https://calculatujubilacion.es/profesiones-a-z.html'


def sin_tildes(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn')


def url_de(p):
    s = p['slug']
    base = s if s.startswith('jubilacion-') else (s if p.get('propia') else 'jubilacion-' + s)
    return '/' + base + '/'


GENERALES = {'jubilacion-ordinaria', 'jubilacion-autonomos'}  # calculadoras generales, no de un oficio
CLASES_PASIVAS = {'policia-nacional', 'guardia-civil', 'funcionarios-docentes', 'administracion-general-estado',
                  'carrera-judicial-fiscal', 'fuerzas-armadas'}


# Fichas sin calculadora propia que llevan a una calculadora con coeficiente: se detectan solas
# mirando a qué calculadoras enlaza el bloque «Calcula tu jubilación» de la ficha.
CALC_COEF = ['/mineria/', '/ferroviarios/', '/marina-mercante/', '/pesca/', '/estiba-portuaria/', '/marisqueo/', '/buzos/',
             '/personal-de-vuelo/', '/bomberos/', '/bomberos-forestales/', '/policia-local/', '/artistas/', '/toreros/',
             '/ertzaintza/', '/mossos-desquadra/', '/policia-foral-navarra/']
COEF_TODO_EL_OFICIO = {'bomberos-aeropuerto'}  # el coeficiente alcanza a todo el oficio, no solo a algunos puestos


def coef_ficha(p):
    """'' si no lleva a ninguna calculadora con coeficiente; 'todo' o 'puesto' si lleva."""
    if p.get('propia'):
        return ''
    s = open(os.path.join(ROOT, url_de(p).strip('/'), 'index.html'), encoding='utf-8').read()
    m = re.search(r'id="calcula".*?</section>', s, re.S)
    if m:
        bloque = m.group(0)
    else:
        i = s.find('Ir a la calculadora')
        bloque = s[max(0, i - 600):i] if i >= 0 else ''
    if not any(f'href="{c}' in bloque for c in CALC_COEF):
        return ''
    return 'todo' if p['slug'] in COEF_TODO_EL_OFICIO else 'puesto'


def coeficiente(p):
    b = p.get('badge') or ''
    return bool(p.get('propia')) and (b.startswith('Coef.') or b in ('Edad reducida', 'Jubilación anticipada')
                                      or p['slug'] == 'jubilacion-discapacidad')


t = open(os.path.join(ROOT, 'hub-profesiones.js'), encoding='utf-8').read()
datos = [p for p in json.loads(t[t.find('['):t.rfind(']') + 1]) if p['nombre'] not in EXCLUIR]
for p in datos:
    assert os.path.exists(os.path.join(ROOT, url_de(p).strip('/'), 'index.html')), url_de(p)
datos.sort(key=lambda p: sin_tildes(p['nombre']).lower())
total = len(datos)


def item(p):
    color = COLOR_PORTADA.get(url_de(p)) or HEX.get(p.get('color', ''), '#0f172a')
    # Texto gris: la categoría en las fichas; en las calculadoras, si es propia del colectivo o general.
    if p['slug'] in GENERALES:
        cat = 'Calculadora general'
    elif p.get('propia'):
        cat = 'Calculadora propia'
    else:
        cat = p.get('categoria') or ''
    etiquetas = ''
    if coeficiente(p):
        etiquetas += '<span class="text-xs font-bold uppercase tracking-wide whitespace-nowrap bg-emerald-600 text-white px-2 py-1 rounded-full">Coeficiente reductor</span>'
    elif coef_ficha(p) == 'todo':
        etiquetas += '<span class="text-xs font-bold uppercase tracking-wide whitespace-nowrap bg-emerald-600 text-white px-2 py-1 rounded-full">Coeficiente reductor</span>'
    elif coef_ficha(p) == 'puesto':
        etiquetas += '<span class="text-xs font-bold uppercase tracking-wide whitespace-nowrap bg-emerald-600 text-white px-2 py-1 rounded-full">Coeficiente según puesto</span>'
    elif p['slug'] in CLASES_PASIVAS:
        etiquetas += '<span class="text-xs font-bold uppercase tracking-wide whitespace-nowrap bg-cyan-700 text-white px-2 py-1 rounded-full">Clases Pasivas</span>'
    if p.get('cotizacion'):
        etiquetas += f'<span class="text-xs font-bold uppercase tracking-wide whitespace-nowrap {COTIZ[p["cotizacion"]]} text-white px-2 py-1 rounded-full">{p["cotizacion"]}</span>'
    tipo = 'coef' if coeficiente(p) or coef_ficha(p) else ''
    return (f'<li data-cotiz="{p.get("cotizacion", "")}" data-tipo="{tipo}">'
            f'<a href="{url_de(p)}" class="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-3 rounded-xl hover:bg-slate-50">'
            f'<span class="w-3 h-3 rounded-full flex-shrink-0" style="background:{color}" aria-hidden="true"></span>'
            f'<span class="text-lg font-semibold text-slate-900">{html.escape(p["nombre"])}</span>'
            f'<span class="text-base text-slate-500">{html.escape(cat)}</span>'
            f'<span class="flex flex-wrap gap-2 ml-auto">{etiquetas}</span></a></li>')


# Letras
grupos = {}
for p in datos:
    l = sin_tildes(p['nombre'][0]).upper()
    grupos.setdefault(l, []).append(p)
letras = sorted(grupos)
barra = ''.join(f'<a href="#letra-{l}" class="w-11 h-11 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-lg font-bold text-slate-900 hover:border-sky-500 hover:text-sky-700">{l}</a>' for l in letras)
lista = ''
for l in letras:
    lista += (f'\n        <section id="letra-{l}" class="letra bg-white rounded-2xl shadow-sm p-4 md:p-6 mb-4 scroll-mt-4">'
              f'\n            <h2 class="text-2xl font-bold text-sky-700 px-4 mb-2">{l}</h2>'
              f'\n            <ul class="divide-y divide-slate-100">' + ''.join(item(p) for p in grupos[l]) + '</ul>\n        </section>')

por_slug = {p['slug']: p for p in datos}
rec = ''.join(
    f'<li><a href="{url_de(por_slug[s])}" class="flex items-center justify-between gap-3 h-full rounded-xl border-2 border-sky-200 bg-sky-50 px-4 py-3 text-lg font-semibold text-slate-900 hover:border-sky-500 transition-colors"><span>{html.escape(por_slug[s]["nombre"])}</span>'
    '<svg class="w-6 h-6 flex-shrink-0 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3.6" d="M9 4l8 8-8 8"/></svg></a></li>'
    for s in RECIENTES)

filtros = ''.join(
    f'<button type="button" data-filtro="{f}" class="filtro px-4 py-2 rounded-full border-2 border-slate-300 bg-white text-base font-semibold text-slate-800 hover:border-sky-500" aria-pressed="false">{n}</button>'
    for f, n in (('todas', 'Todas'), ('coef', 'Con coeficiente reductor'), ('Empleado', 'Empleado'), ('Autónomo', 'Autónomo'), ('Mixto', 'Mixto')))

main = f'''    <main class="max-w-5xl mx-auto px-6 py-10">

        <section class="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-6">
            <h2 class="text-xl font-bold text-slate-900 mb-4">Últimas incorporadas</h2>
            <ul class="grid sm:grid-cols-2 gap-3">{rec}</ul>
        </section>

        <section class="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-6">
            <p class="text-lg leading-7 text-slate-600 mb-4"><strong id="contador"><span id="contadorNum" class="text-2xl md:text-3xl font-black leading-none" style="color:#f5262e">{total}</span> <span id="contadorTxt">profesiones</span></strong> por orden alfabético. Las que tienen <strong>coeficiente reductor</strong> se jubilan antes por su propia norma; si pone <strong>«según puesto»</strong>, solo lo tienen algunos puestos del oficio y en su ficha eliges la calculadora que te toca. El resto sigue la jubilación ordinaria. La otra etiqueta indica cómo se suele cotizar en cada oficio.</p>
            <div class="flex flex-wrap gap-2 mb-5" role="group" aria-label="Filtrar profesiones">{filtros}</div>
            <nav class="flex flex-wrap gap-2" aria-label="Ir a una letra">{barra}</nav>
        </section>
{lista}

        <p id="sinResultados" class="hidden text-center text-lg text-slate-500 py-8">Ninguna profesión con ese filtro.</p>

        <p class="text-lg text-slate-600 leading-7 mt-8">
            Última actualización de esta página: <strong>{FECHA_ACTUALIZACION}</strong>.
        </p>
    </main>
'''

js = '''    <script>
        (function () {
            var botones = document.querySelectorAll('.filtro');
            var items = document.querySelectorAll('.letra li');
            var contador = document.getElementById('contador');
            function aplicar(f) {
                var n = 0;
                items.forEach(function (li) {
                    var ok = f === 'todas' || (f === 'coef' ? li.dataset.tipo === 'coef' : li.dataset.cotiz === f);
                    li.classList.toggle('hidden', !ok);
                    if (ok) n++;
                });
                document.querySelectorAll('.letra').forEach(function (s) {
                    s.classList.toggle('hidden', !s.querySelector('li:not(.hidden)'));
                });
                document.querySelectorAll('nav[aria-label="Ir a una letra"] a').forEach(function (a) {
                    var s = document.querySelector(a.getAttribute('href'));
                    a.classList.toggle('hidden', s.classList.contains('hidden'));
                });
                botones.forEach(function (b) {
                    var on = b.dataset.filtro === f;
                    b.setAttribute('aria-pressed', on);
                    b.classList.toggle('bg-sky-600', on); b.classList.toggle('text-white', on); b.classList.toggle('border-sky-600', on);
                    b.classList.toggle('bg-white', !on); b.classList.toggle('text-slate-800', !on);
                });
                document.getElementById('contadorNum').textContent = n; document.getElementById('contadorTxt').textContent = n === 1 ? 'profesión' : 'profesiones';
                document.getElementById('sinResultados').classList.toggle('hidden', n > 0);
            }
            botones.forEach(function (b) { b.addEventListener('click', function () { aplicar(b.dataset.filtro); }); });
            aplicar('todas');
        })();
    </script>
'''

base = open(os.path.join(ROOT, 'como-tramitar-tu-jubilacion.html'), encoding='utf-8').read()
cab = base[:base.find('    <main')]
pie = base[base.find('    <nav class="max-w-5xl mx-auto px-4 mt-8'):]
titulo = f'{total} Profesiones de la A a la Z - Calculadora de Jubilación'
desc = f'Las {total} profesiones de calculatujubilacion.es por orden alfabético: con o sin coeficiente reductor, cómo cotiza cada oficio y enlace a su calculadora.'
old_t = re.search(r'<title>([^<]+)</title>', cab).group(1)
old_d = re.search(r'<meta name="description" content="([^"]+)"', cab).group(1)
cab = cab.replace(old_t, titulo).replace(old_d, desc).replace('https://calculatujubilacion.es/como-tramitar-tu-jubilacion.html', URL)
cab = cab.replace('"name": "Cómo Tramitar tu Jubilación"', '"name": "Profesiones de la A a la Z"')
cab = cab.replace('<li class="text-slate-300" aria-current="page">Cómo Tramitar tu Jubilación</li>', '<li class="text-slate-300" aria-current="page">Profesiones de la A a la Z</li>')
cab = cab.replace('<h1 class="text-3xl md:text-4xl font-bold">Cómo Tramitar tu Jubilación</h1>', '<h1 class="text-3xl md:text-4xl font-bold">Profesiones de la A a la Z</h1>')
cab = re.sub(r'(<p class="mt-3 text-base md:text-lg text-slate-300 max-w-3xl">)[^<]*(</p>)', r'\g<1>Las '+str(total)+r' profesiones de la web: busca la tuya por letra o filtra por coeficiente reductor o por cómo se cotiza.\2', cab, count=1)
assert 'Profesiones de la A a la Z</h1>' in cab and URL in cab
pie = pie.replace('</body>', js + '</body>')
# Comentarios (Waline): mismo bloque que las páginas de categoría, con el texto de esta página
_cat = open(os.path.join(ROOT, 'categoria-sanidad.html'), encoding='utf-8').read()
_i = _cat.find('id="waline"'); _a = _cat.rfind('<section', 0, _i); _b = _cat.find('</section>', _i) + 10
_com = _cat[_a:_b].replace('en esta categoría?', 'en esta lista?')
assert 'en esta lista?' in _com
pie = '    ' + _com + '\n\n' + pie
open(os.path.join(ROOT, 'profesiones-a-z.html'), 'w', encoding='utf-8').write(cab + main + '\n' + pie)
print('profesiones-a-z.html:', total, 'profesiones,', len(letras), 'letras')

# Tarjeta «Profesiones de la A a la Z» de la portada: número de profesiones y última incorporada
_reciente = next(p for p in datos if p['slug'] == RECIENTES[0])
_idx = os.path.join(ROOT, 'index.html')
_h = open(_idx, encoding='utf-8').read()
_nuevo = (f'<!-- az:inicio --><span class="block text-lg text-slate-700">Las <strong class="text-slate-900">{total} profesiones</strong> por orden alfabético, con filtros.</span>'
          f'<span class="mt-3 mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-lg text-slate-700"><span class="text-[12px] leading-none font-bold uppercase tracking-wide bg-emerald-600 text-white px-2 py-1.5 rounded-full">Nueva</span>'
          f'<span>{html.escape(_reciente["nombre"])}</span></span><!-- az:fin -->')
_h2 = re.sub(r'<!-- az:inicio -->.*?<!-- az:fin -->', lambda m: _nuevo, _h, count=1, flags=re.S)
if _h2 != _h:
    open(_idx, 'w', encoding='utf-8').write(_h2)
    print('index.html: tarjeta A-Z actualizada')
