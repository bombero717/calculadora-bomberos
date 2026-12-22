#!/usr/bin/env python3
"""Pone por orden alfabético las tarjetas de cada categoria-*.html y las listas de la portada.
Solo cambia el orden: no toca textos, colores ni enlaces. Ejecutar al añadir una ficha a su categoría."""
import glob, html, os, re, unicodedata

ROOT = os.path.dirname(os.path.abspath(__file__))
TARJETA = re.compile(r'<a href="/[^"]*" class="profession-card.*?</a>', re.S)


def clave(nombre):
    t = html.unescape(re.sub(r'<[^>]+>', ' ', nombre)).lower().replace('ñ', 'n\uffff')
    t = ''.join(c for c in unicodedata.normalize('NFD', t) if not unicodedata.combining(c))
    return re.sub(r'[^a-z0-9\uffff]+', ' ', t).strip()


def ordenar(texto, patron, nombre):
    """Reparte los mismos bloques en los mismos huecos, ya ordenados."""
    ms = list(patron.finditer(texto))
    orden = sorted((m[0] for m in ms), key=lambda b: clave(nombre(b)))
    for m, b in zip(reversed(ms), reversed(orden)):
        texto = texto[:m.start()] + b + texto[m.end():]
    return texto


def main():
    n = 0
    for f in sorted(glob.glob(os.path.join(ROOT, 'categoria-*.html'))):
        s = open(f, encoding='utf-8').read()
        a, b = s.index('<main'), s.index('</main>')
        t = s[:a] + ordenar(s[a:b], TARJETA, lambda c: re.search(r'<h3[^>]*>(.*?)</h3>', c, re.S)[1]) + s[b:]
        if t != s:
            open(f, 'w', encoding='utf-8').write(t); n += 1
    f = os.path.join(ROOT, 'index.html')
    s = open(f, encoding='utf-8').read()
    t = re.sub(r'(<div class="cat-menu".*?)(<ul.*?</ul>)', lambda m: m[1] + ordenar(m[2], re.compile(r'<li\b.*?</li>', re.S), lambda c: c), s, flags=re.S)
    if t != s:
        open(f, 'w', encoding='utf-8').write(t); n += 1
    print('páginas reordenadas:', n)


if __name__ == '__main__':
    main()
