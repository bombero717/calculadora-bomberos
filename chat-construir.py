#!/usr/bin/env python3
"""Construye chat-datos.bin, el archivo que lee el asistente (worker de Cloudflare).

Uso:  python3 chat-construir.py [embeddings-nuevos.json ...] [--estado]

- Los textos salen SIEMPRE de faqs-source.json (allí se corrigen preguntas y respuestas).
- Los vectores se toman del chat-datos.bin que ya existe (o, la primera vez, de embeddings-compacto.json)
  y de los archivos nuevos que se pasen: los que descarga la página /admin/embeddings del worker
  ({"items":[{"id","q"}]}) o los antiguos embeddings-N.json (con "embedding").
- Un vector solo depende de «oficio: pregunta»: si cambia la respuesta no hay que regenerarlo.

Formato (little endian): 'CJ01' · uint32 N · uint32 largo cabecera · uint32 largo textos · cabecera JSON (relleno a 4)
· uint32[N+1] posiciones · float32[N] normas · int8[N*1024] vectores · textos ['id','pregunta','respuesta',url?]
"""
import base64, collections, json, math, os, re, struct, subprocess, sys, unicodedata
os.chdir(os.path.dirname(os.path.abspath(__file__)))
DIM = 1024
GENERICAS = ('general', 'ordinaria')
PARA_TODOS = ('Jubilación por Discapacidad', 'Autónomos (RETA general)')
# nb5_: plantillas antiguas sin contenido propio; no se cargan. nb6_: plantillas correctas; van detrás de las propias.
FUERA, PLANTILLA = re.compile(r'nb5_'), re.compile(r'nb6_')

def leer_bin(p='chat-datos.bin'):
    b = open(p, 'rb').read()
    assert b[:4] == b'CJ01'
    n, lc, lt = struct.unpack('<III', b[4:16]); i = 16 + lc
    cab = json.loads(b[16:i]); pos = struct.unpack(f'<{n+1}I', b[i:i+4*(n+1)]); i += 4*(n+1) + 4*n
    vec = i; txt = i + n*DIM
    r = {}
    for k in range(n):
        t = json.loads(b[txt+pos[k]:txt+pos[k+1]]); r[t[0]] = (t[1], b[vec+k*DIM:vec+(k+1)*DIM])
    return cab, r

def cuantizar(v):
    m = max(abs(x) for x in v) or 1
    return struct.pack(f'{len(v)}b', *[int(round(x/m*127)) for x in v])

faqs = json.load(open('faqs-source.json', encoding='utf-8'))
V = {}
if os.path.exists('chat-datos.bin'):
    V = {i: x for i, x in leer_bin()[1].items()}
elif os.path.exists('embeddings-compacto.json'):
    V = {e['id']: (e['pregunta'], base64.b64decode(e['q'])) for e in json.load(open('embeddings-compacto.json', encoding='utf-8'))}
preg = {f['id']: f['pregunta'] for f in faqs}
for p in [a for a in sys.argv[1:] if a.endswith('.json')]:
    d = json.load(open(p, encoding='utf-8')); d = d.get('items', d) if isinstance(d, dict) else d
    for e in d:
        q = base64.b64decode(e['q']) if e.get('q') else cuantizar(e['embedding'])
        assert len(q) == DIM, (p, e['id']); V[e['id']] = (e.get('pregunta') or preg.get(e['id'], ''), q)
    print(p, len(d), 'vectores')

falta = [f['id'] for f in faqs if not FUERA.match(f['id']) and (f['id'] not in V or V[f['id']][0] != f['pregunta'])]
print('preguntas', len(faqs), '· con vector', len(faqs)-len(falta), '· sin vector', len(falta), falta[:3])
if '--estado' in sys.argv: sys.exit()

def limpia(t):
    t = re.sub(r'\s+([.,;:])', r'\1', re.sub(r'\s+', ' ', t)).strip()
    # restos de enlaces de la ficha («Más en lagunas.»): en el chat no llevan a ningún sitio
    c = re.sub(r'(?<=[.?!:]) (?:Más(?: detalles?| información)? en|Detalles? en|Detalle:|El detalle|Ver|Mira|Explicación(?: general)? en) [^.?!]{2,70}\.$', '', t)
    return (c[:-1] + '.' if c.endswith(':') else c) if len(c) > 60 else t

hub = json.loads(subprocess.run(['node', '-e', "const fs=require('fs');const H=new Function(fs.readFileSync('hub-profesiones.js','utf8')+';return HUB_PROFESIONES')();console.log(JSON.stringify(H))"], capture_output=True, text=True, check=True).stdout)
carpeta = lambda u: u.strip('/').split('/')[0]
G = collections.OrderedDict([('', [])])
for f in faqs:
    if FUERA.match(f['id']) or f['id'] not in V or V[f['id']][0] != f['pregunta']: continue
    G.setdefault('' if f['calculadora'].lower() in GENERICAS else f['calculadora'], []).append(f)
    # discapacidad y autónomos sirven a cualquiera: van también con las generales
    if f['calculadora'] in PARA_TODOS: G[''].append(f)
porc = collections.defaultdict(list)
for h in hub:
    for c in {h['slug'], 'jubilacion-' + h['slug']}: porc[c].append(h)
# nombres que la gente usa y el buscador no tiene
MAS = {'Minería': ['minero'], 'Pesca': ['pescador', 'marinero de pesca'], 'Militares de Tropa y Marinería (RED)': ['soldado', 'cabo de tropa'], 'Bomberos': ['bombero'], 'Jubilación por Discapacidad': []}
duenas = {}
for n, L in G.items():
    if n: 
        c, k = collections.Counter(carpeta(f['url']) for f in L).most_common(1)[0]
        if k > duenas.get(c, ('', 0))[1]: duenas[c] = (n, k)
cab = {'v': 1, 'g': []}; orden = []
DE_OFICIO = re.compile(r'\b(?:[Uu]n|[Uu]na|al|del|como|los|las|de) (?:trabajador[a]? )?(?:Administrativ|Electricista|Fontaner|Camarer|Autónom|Pesca\b|Comercial|Docente|Diseñador|Miner|Peluquer|Cociner|Enfermer|Bomber|Guardias? Civil|Repartidor|Conductor|Programador|Traductor|Agricultor|Abogad|Arquitect|Médic|Policía|Militar|Taxista|Artista)')
for n, L in G.items():
    atras = (lambda f: bool(PLANTILLA.match(f['id']))) if n else (lambda f: bool(DE_OFICIO.search(f['pregunta'])) or bool(PLANTILLA.match(f['id'])) or f['pregunta'].lower().startswith('caso práctico'))
    L.sort(key=atras)
    u = collections.Counter(f['url'] for f in L).most_common(1)[0][0] if L else ''
    cu = collections.Counter(f.get('calculadora_url') or '' for f in L).most_common(1)[0][0] if L else ''
    al = [n] if n else []
    if n:
        c = carpeta(u)
        if duenas.get(c, ('',))[0] == n:
            for h in porc.get(c, []): al += [h['nombre']] + [a.strip() for a in (h.get('alias') or '').split(',')]
            if os.path.exists(c + '/index.html'): u = f'/{c}/'
    al = list(dict.fromkeys(a for a in al + MAS.get(n, []) if a))
    ini = len(orden); orden += [(f, u) for f in L]
    cab['g'].append({'n': n, 'a': al, 'u': u, 'c': cu, 'i': ini, 'p': ini + sum(not atras(f) for f in L), 'f': len(orden)})
tx = []; pos = [0]; nor = []; vec = []
for f, u in orden:
    t = [f['id'], f['pregunta'], limpia(f['respuesta'])] + ([f['url']] if f['url'] != u else [])
    b = json.dumps(t, ensure_ascii=False, separators=(',', ':')).encode(); tx.append(b); pos.append(pos[-1] + len(b))
    q = V[f['id']][1]; vec.append(q); nor.append(math.sqrt(sum(x*x for x in struct.unpack(f'{DIM}b', q))))
c = json.dumps(cab, ensure_ascii=False, separators=(',', ':')).encode(); c += b' ' * (-len(c) % 4)
N = len(orden); t = b''.join(tx)
open('chat-datos.bin', 'wb').write(b'CJ01' + struct.pack('<III', N, len(c), len(t)) + c + struct.pack(f'<{N+1}I', *pos) + struct.pack(f'<{N}f', *nor) + b''.join(vec) + t)
print('chat-datos.bin:', N, 'preguntas,', len(cab['g'])-1, 'oficios,', round(os.path.getsize('chat-datos.bin')/1e6, 1), 'MB')
nom = collections.Counter(re.sub(r'[\u0300-\u036f]', '', unicodedata.normalize('NFD', a)).lower() for g in cab['g'] for a in g['a'])
rep = [k for k, v in nom.items() if v > 1]
if rep: print('AVISO, nombres en más de un oficio:', rep[:20])
sin = [h['nombre'] for h in hub if not any(h['nombre'] in g['a'] for g in cab['g'])]
if sin: print('AVISO, oficios del buscador sin preguntas en el chat:', sin)
