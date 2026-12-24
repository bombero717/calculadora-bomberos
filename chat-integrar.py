#!/usr/bin/env python3
"""Prepara lo que lee el chat: la carpeta /chat/ (una parte por oficio, la general y los vectores).

Uso:  python3 chat-integrar.py [vectores-chat.json]

- vectores-chat.json lo descarga el usuario en https://asistente.calculatujubilacion.es/admin/embeddings
- Los textos salen SIEMPRE de faqs-source.json: allí se corrigen preguntas, respuestas y enlaces.
  Si solo cambia una respuesta: corregirla allí, ejecutar esto sin nada más y subirlo.
- Un vector solo depende de «oficio: pregunta»: si cambia la respuesta no hay que regenerarlo.
- Si cambia una PREGUNTA hay que pulsar «Generar» otra vez. Mientras tanto sigue en el chat con su vector
  de antes (provisional), para que no haya un rato sin ella; hechas.json no la lleva y la página la pide.
- Si una pregunta cambia de oficio, borrar su id de chat/hechas.json antes de ejecutar esto, para que se
  genere con el nombre nuevo (el vector lleva el oficio delante).
- El campo calculadora tiene que ser igual que el nombre del buscador; si no, el chat no conoce el oficio.
- Por qué en partes (24-12-2026): el archivo único pesaba 25-36 MB y Cloudflare cortaba respuestas
  (error 1102). El chat lee solo la parte del oficio y la general.

Fuera del chat: nb5_ y nb6_ de cada oficio (plantillas sin contenido propio) y las respuestas repetidas
dentro del mismo oficio (se queda una). Confundían más que respondían.

/chat/: general.json y 001.json… (formato de siempre: id, pregunta, respuesta, url, calculadora,
calculadora_url, q) · indice.json (calculadora, archivo, desde, total) · vectores.bin (uint32 n ·
float32[n] normas · int8[n*1024], en el orden del índice) · hechas.json (id → pregunta: lo que ya no
hay que generar; lo lee la página /admin/embeddings).
"""
import base64, collections, glob, json, math, os, re, struct, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
os.makedirs('chat', exist_ok=True)
generica = lambda c: c.lower() in ('general', 'ordinaria')
limpia = lambda s: re.sub(r'\W+', ' ', s.lower()).strip()
prioridad = lambda i: 0 if i.startswith(('gen_', 'faq')) else 2 if i.startswith(('fq_', 'nb4_', 'nb6_')) else 1

faqs = json.load(open('faqs-source.json', encoding='utf-8'))
assert len({f['id'] for f in faqs}) == len(faqs), 'ids repetidos en faqs-source.json'
V = {}
hechas = json.load(open('chat/hechas.json', encoding='utf-8')) if os.path.exists('chat/hechas.json') else {}
for p in glob.glob('chat/*.json'):
    if os.path.basename(p) not in ('indice.json', 'hechas.json'):
        for e in json.load(open(p, encoding='utf-8')): V[e['id']] = (hechas.get(e['id']), e['q'])
antes = len(V)
for p in sys.argv[1:]:
    d = json.load(open(p, encoding='utf-8')); items = d['items'] if isinstance(d, dict) else d
    for e in items:
        b = base64.b64decode(e['q'])
        assert len(b) == 1024 and any(b), (p, e['id'], 'vector incorrecto')
        V[e['id']] = (e['pregunta'], e['q'])
    print(p, len(items), 'vectores')

fuera, falta, vistas = {}, [], set()
for f in sorted(faqs, key=lambda f: prioridad(f['id'])):
    grupo = 'general' if generica(f['calculadora']) else f['calculadora']
    k = (grupo, limpia(f['respuesta']))
    if f['id'].startswith('nb5_') or (f['id'].startswith('nb6_') and grupo != 'general'): fuera[f['id']] = 'plantilla'
    elif k in vistas: fuera[f['id']] = 'repetida'
    else:
        vistas.add(k)
        if f['id'] not in V or V[f['id']][0] != f['pregunta']: falta.append(f['id'])
faltan = set(falta)
G = collections.OrderedDict([('general', [])])
for f in faqs:
    if f['id'] in fuera or f['id'] not in V: continue
    G.setdefault('general' if generica(f['calculadora']) else f['calculadora'], []).append(
        {k: f.get(k) for k in ('id', 'pregunta', 'respuesta', 'url', 'calculadora', 'calculadora_url')} | {'q': V[f['id']][1]})

viejo = {x['calculadora']: x['archivo'] for x in json.load(open('chat/indice.json', encoding='utf-8'))} if os.path.exists('chat/indice.json') else {}
num = max([int(a[:-5]) for a in viejo.values() if a[:-5].isdigit()] + [0])
indice, normas, vec, fila = [], [], [], 0
escribe = lambda p, o: open(p, 'w', encoding='utf-8').write(json.dumps(o, ensure_ascii=False, separators=(',', ':')))
for n, L in G.items():
    if n in viejo: a = viejo[n]
    elif n == 'general': a = 'general.json'
    else: num += 1; a = f'{num:03d}.json'
    indice.append({'calculadora': n, 'archivo': a, 'desde': fila, 'total': len(L)}); fila += len(L)
    escribe('chat/' + a, L)
    for e in L:
        b = base64.b64decode(e['q']); vec.append(b); normas.append(math.sqrt(sum(x * x for x in struct.unpack('1024b', b))))
escribe('chat/indice.json', indice)
escribe('chat/hechas.json', {f['id']: f['pregunta'] for f in faqs if f['id'] not in faltan})
open('chat/vectores.bin', 'wb').write(struct.pack('<I', fila) + struct.pack(f'<{fila}f', *normas) + b''.join(vec))
usados = {x['archivo'] for x in indice} | {'indice.json', 'hechas.json', 'vectores.bin'}
for p in glob.glob('chat/*'):
    if os.path.basename(p) not in usados: os.remove(p)

hub = re.findall(r'nombre:\s*[\'"]([^\'"]+)', open('hub-profesiones.js', encoding='utf-8').read())
print(f'antes {antes} · ahora {fila} preguntas en {len(indice)} partes · fuera {dict(collections.Counter(fuera.values()))} · por generar {len(falta)} (con vector provisional {len(faltan & set(V))}) {falta[:5]}')
print('general.json', os.path.getsize('chat/general.json') // 1024, 'KB · oficios con menos de 15 preguntas', [(x['calculadora'], x['total']) for x in indice if x['total'] < 15])
