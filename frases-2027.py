import re,glob,json,html,collections,sys
K=re.compile(r'66 años y (?:10|diez) meses|66 y 10|66a ?10m|38 años y (?:3|tres) meses|38 y 3 meses|38,25|\d\d años y (?:10|diez) meses|36 años y (?:6|seis) meses|36 años y medio|36,5|36 y 6|\b302\b|\b304\b|25 años y (?:4|cuatro) meses')
def visible(t):
    t=re.sub(r'<script(?![^>]*ld\+json).*?</script>|<style.*?</style>|<!--.*?-->','',t,flags=re.S)
    return t
def frases(t):
    t=visible(t); t=re.sub(r'</?(strong|b|em|a|span|i|abbr)\b[^>]*>','',t); t=re.sub(r'<[^>]+>','\n',t); t=html.unescape(t)
    for l in t.split('\n'):
        for f in re.split(r'(?<=[.;?!"])\s+(?=[A-ZÁÉÍÓÚ¿"])',l):
            if K.search(f): yield re.sub(r'\s+',' ',f).strip(' "')
if __name__=='__main__':
    C=collections.Counter(); D=collections.defaultdict(set)
    for p in glob.glob('**/*.html',recursive=True):
        if p.startswith(('node_modules','vendor')): continue
        for f in frases(open(p,encoding='utf-8').read()): C[f]+=1; D[f].add(p)
    en={e['id'] for x in json.load(open('chat/indice.json')) for e in json.load(open('chat/'+x['archivo']))}
    n=0
    for q in json.load(open('faqs-source.json')):
        for f in frases(q['respuesta']+'\n'+q['pregunta']):
            if f not in C: n+=1
            C[f]+=1; D[f].add('chat:'+q['id'])
    print('frases distintas',len(C),'· solo del chat',n,'· apariciones',sum(C.values()))
    json.dump([(f,C[f],sorted(D[f])[:6]) for f in C],open('/tmp/frases27.json','w'),ensure_ascii=False)
