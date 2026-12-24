#!/usr/bin/env python3
"""Mete en embeddings-compacto.json (lo que lee el chat) los vectores de las preguntas nuevas.

Uso:  python3 chat-integrar.py vectores-chat.json

- vectores-chat.json lo descarga el usuario en https://asistente.calculatujubilacion.es/admin/embeddings
- Los textos salen SIEMPRE de faqs-source.json: allí se corrigen preguntas, respuestas y enlaces.
- Un vector solo depende de «oficio: pregunta»: si cambia la respuesta no hay que regenerarlo.
- Las nb5_ no se cargan: plantillas antiguas sin contenido propio de la profesión (24-12-2026).
- El campo calculadora tiene que ser igual que el nombre del buscador; si no, el chat no conoce el oficio.
"""
import base64, json, os, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
faqs = json.load(open('faqs-source.json', encoding='utf-8'))
V = {e['id']: (e['pregunta'], e['q']) for e in json.load(open('embeddings-compacto.json', encoding='utf-8'))}
antes = len(V)
for p in sys.argv[1:]:
    items = json.load(open(p, encoding='utf-8'))['items']
    for e in items:
        b = base64.b64decode(e['q'])
        assert len(b) == 1024 and any(b), (p, e['id'], 'vector incorrecto')
        V[e['id']] = (e['pregunta'], e['q'])
    print(p, len(items), 'vectores')
sale, falta = [], []
for f in faqs:
    if f['id'].startswith('nb5_'): continue
    v = V.get(f['id'])
    if not v or v[0] != f['pregunta']: falta.append(f['id']); continue
    sale.append({k: f.get(k) for k in ('id', 'pregunta', 'respuesta', 'url', 'calculadora', 'calculadora_url')} | {'q': v[1]})
assert len({x['id'] for x in sale}) == len(sale), 'ids repetidos'
json.dump(sale, open('embeddings-compacto.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('antes', antes, '· ahora', len(sale), 'preguntas ·', round(os.path.getsize('embeddings-compacto.json') / 1e6, 1), 'MB · sin vector', len(falta), falta[:5])
