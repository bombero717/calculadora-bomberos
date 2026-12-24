#!/usr/bin/env python3
"""Control de calidad de lo que se escribe en la web (pedido por el usuario el 2026-12-24).

Compara lo que se va a subir con lo que ya hay publicado (HEAD) y saca solo lo NUEVO:
  - frases con datos (años, edades, %, artículos, leyes, plazos): cada una necesita su fuente;
  - nombres propios que la web no había usado nunca: pueden venir de algo contado en confianza;
  - frases que van a 5 páginas o más: necesitan el OK del usuario.
Si hay algo de eso, pide una hoja en docs/control/ con las cinco preguntas contestadas.

  python3 control-calidad.py                enseña lo nuevo
  python3 control-calidad.py --hoja TEMA    crea docs/control/FECHA-TEMA.md para rellenar
  python3 control-calidad.py --comprobar    lo usa el hook de pre-commit: bloquea si falta la hoja
"""
import collections, datetime, glob, html, os, re, subprocess, sys

MUCHAS = 5
HUECO = '(rellenar)'
PREGUNTAS = [
    ('REALIDAD', '¿De dónde sale cada dato? ¿Algo es solo suposición mía o de una persona?'),
    ('AUTENTICIDAD', '¿Hay algún detalle contado en confianza, un nombre, un caso o un ejemplo inventado?'),
    ('LEGALIDAD', '¿He leído hoy el artículo? ¿Lo ha cambiado una ley posterior? ¿A quién se aplica y a quién no?'),
    ('CALIDAD', '¿Mezcla casos distintos? ¿Choca con otra página de la web? ¿Sobra algo?'),
    ('EMPATÍA', 'Quien lo lee, ¿sabe si va con él, qué gana, qué tiene que hacer y cuándo?'),
]
DATO = re.compile(r'\d|\bart(?:s|ículos?)?\b|\bley\b|real decreto|sentencia|convenio|nunca|siempre|obligatori|incompatible|compatible|derecho a', re.I)
NOMBRE = re.compile(r'(?<![.?!:«¿¡] )(?<!^)\b[A-ZÁÉÍÓÚÑ][\wáéíóúñü]+(?:(?: (?:de|del|la|las|los|y|e))* [A-ZÁÉÍÓÚÑ][\wáéíóúñü]+)*')


def git(*a):
    return subprocess.run(['git', *a], capture_output=True, text=True, encoding='utf-8').stdout


def visible(t):
    t = re.sub(r'<script.*?</script>|<style.*?</style>|<svg.*?</svg>|<!--.*?-->', '', t, flags=re.S)
    t = re.sub(r'</(?:p|li|h\d|div|summary|td|th|button|span|title)>|<br ?/?>', ' ¶ ', t)
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', t)))


def frases(t):
    r = set()
    for trozo in visible(t).split('¶'):
        for f in re.split(r'(?<=[.?!]) (?=[A-ZÁÉÍÓÚ¿¡«(])', trozo.strip()):
            f = f.strip()
            if len(f) > 24 and ' ' in f: r.add(f)
    return r


def nuevo():
    """{frase nueva en toda la web: [páginas]} y los nombres propios que la web no había usado."""
    cambiadas = [p for p in git('diff', 'HEAD', '--name-only', '--diff-filter=AMR').split('\n') if p.endswith('.html')]
    cambiadas += [p for p in git('ls-files', '--others', '--exclude-standard').split('\n') if p.endswith('.html')]
    suma = collections.defaultdict(list)
    for p in cambiadas:
        antes = frases(git('show', 'HEAD:' + p))
        for f in frases(open(p, encoding='utf-8').read()) - antes: suma[f].append(p)
    if not suma: return {}, {}
    web = []
    for p in git('ls-tree', '-r', '--name-only', 'HEAD').split('\n'):
        if p.endswith('.html'): web.append(visible(git('show', 'HEAD:' + p) if p in cambiadas else open(p, encoding='utf-8').read()))
    todo = '\n'.join(web)
    # Una frase que ya estaba en otra página de la web no es nueva, salvo que ahora se reparta por muchas.
    suma = {f: ps for f, ps in suma.items() if f not in todo or len(ps) >= MUCHAS}
    nombres = collections.defaultdict(set)
    for f in suma:
        for n in NOMBRE.findall(f):
            if n not in todo: nombres[n].add(f)
    return suma, nombres


def corto(p): return p.replace('/index.html', '').replace('.html', '')


def pendientes():
    suma, nombres = nuevo()
    datos = {f: ps for f, ps in suma.items() if DATO.search(f)}
    reparto = {f: ps for f, ps in suma.items() if len(ps) >= MUCHAS}
    return suma, datos, reparto, nombres


def hoja(tema):
    suma, datos, reparto, nombres = pendientes()
    os.makedirs('docs/control', exist_ok=True)
    p = f'docs/control/{datetime.date.today()}-{tema}.md'
    L = [f'# Control de calidad: {tema}', '', 'La web y esta hoja son públicas: aquí no se escribe nada contado en confianza.', '']
    L += [f'- **{a}.** {b} → {HUECO}' for a, b in PREGUNTAS]
    L += ['', f'- **REVISOR APARTE** (no ha visto cómo se escribió; veredicto y fecha) → {HUECO}']
    if reparto: L += [f'- **OK DEL USUARIO** (va a {max(map(len, reparto.values()))} páginas; sus palabras y la fecha) → {HUECO}']
    if nombres: L += ['', '## Nombres que la web no había usado nunca'] + [f'- {n} → {HUECO}' for n in sorted(nombres)]
    L += ['', '## Frases nuevas con datos y su fuente', 'Vale una línea por página («PÁGINA: carpeta → fuente») si todas salen del mismo sitio.']
    for f, ps in sorted(datos.items(), key=lambda x: (x[1][0], x[0])):
        L += [f'- {f} [{corto(ps[0])}{f" y {len(ps) - 1} más" if len(ps) > 1 else ""}] → {HUECO}']
    open(p, 'w', encoding='utf-8').write('\n'.join(L) + '\n'); print(p, '·', len(datos), 'frases con datos')


def comprobar():
    suma, datos, reparto, nombres = pendientes()
    if not (datos or reparto or nombres): return 0
    hojas = [p for p in git('diff', '--cached', '--name-only', '--diff-filter=AM').split('\n') if p.startswith('docs/control/') and p.endswith('.md')]
    t = '\n'.join(open(p, encoding='utf-8').read() for p in hojas); fallos = []
    if not hojas: fallos.append('no hay hoja de control: python3 control-calidad.py --hoja TEMA')
    else:
        if HUECO in t: fallos.append(f'quedan {t.count(HUECO)} huecos «{HUECO}» en la hoja')
        for a, _ in PREGUNTAS + [('REVISOR APARTE', '')] + ([('OK DEL USUARIO', '')] if reparto else []):
            if not re.search(r'\*\*' + a + r'\b.*→ \S.{7,}', t): fallos.append('falta contestar ' + a)
        if re.search(r'REVISOR APARTE.*→.*NO SE PUEDE', t): fallos.append('el revisor aparte dice que no se puede subir')
        pag = set(re.findall(r'PÁGINA: (\S+) → \S', t))
        sin = [f for f, ps in datos.items() if f not in t and not all(corto(p) in pag for p in ps)]
        if sin: fallos.append(f'{len(sin)} frases con datos sin fuente, p. ej.: «{sin[0][:110]}»')
        falta = [n for n in nombres if n not in t]
        if falta: fallos.append('nombres nuevos sin justificar: ' + ', '.join(falta[:6]))
    if fallos:
        print('✘ CONTROL DE CALIDAD: no se sube.'); [print('   -', f) for f in fallos]; return 1
    print('✔ Control de calidad:', ', '.join(hojas)); return 0


if __name__ == '__main__':
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    if '--comprobar' in sys.argv: sys.exit(comprobar())
    if '--hoja' in sys.argv: hoja(sys.argv[sys.argv.index('--hoja') + 1]); sys.exit(0)
    suma, datos, reparto, nombres = pendientes()
    print(len(suma), 'frases nuevas ·', len(datos), 'con datos ·', len(reparto), f'en {MUCHAS} páginas o más')
    for n, fs in sorted(nombres.items()): print('NOMBRE NUEVO:', n, '|', next(iter(fs))[:160])
    for f, ps in sorted(datos.items(), key=lambda x: -len(x[1])): print(f'[{len(ps)}]', corto(ps[0]), '|', f[:260])
