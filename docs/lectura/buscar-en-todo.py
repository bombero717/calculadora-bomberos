import re,glob,json,html,sys
def vis(t): return re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>','',re.sub(r'</(?:p|li|h\d|div|summary|td|button|span)>',' ¶ ',re.sub(r'<script.*?</script>|<style.*?</style>','',t,flags=re.S)))))
P=[(p.replace('jubilacion-','').replace('/index.html','')[:34],vis(open(p,encoding='utf-8').read())) for p in sorted(glob.glob('jubilacion-*/index.html')+glob.glob('*.html')+glob.glob('*/normativa.html')+glob.glob('*/preguntas-frecuentes.html')+glob.glob('*/como-funciona.html')+[x for x in glob.glob('*/index.html') if not x.startswith('jubilacion-')])]
P+=[('CHAT '+f['id'],f['pregunta']+' ¶ '+f['respuesta']) for f in json.load(open('faqs-source.json'))]
K=dict(x.split('=',1) for x in open(sys.argv[1]).read().strip().split('\n')); mx=int(sys.argv[2]) if len(sys.argv)>2 else 12
for k,r in K.items():
    H=[(n,v[max(0,m.start()-90):m.end()+110]) for n,v in P for m in re.finditer(r,v)]
    print(f'\n## {k}: {len(H)} ({sum(n.startswith("CHAT") for n,_ in H)} chat)')
    for n,x in H[:mx]: print('  -',n,'|',x)
