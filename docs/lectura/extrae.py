import re,html,sys
d=sys.argv[1]; n=0
for x in sys.argv[2:]:
    t=open(f'/home/claude/calculadora-bomberos/jubilacion-{x}/index.html',encoding='utf-8').read(); i=t.find('<h1'); j=t.find('id="waline"'); t=t[i:j if j>0 else None]
    t=re.sub(r'<script.*?</script>|<style.*?</style>|<svg.*?</svg>','',t,flags=re.S); t=re.sub(r'</(?:p|li|h\d|div|summary|td|button|tr)>','\n',t); t=html.unescape(re.sub('<[^>]+>','',t))
    s='\n'.join(y for y in (re.sub(r'\s+',' ',l).strip() for l in t.split('\n')) if y); n+=len(s.split()); open(f'{d}/{x}.txt','w').write(s); print(x,len(s.split()))
print(n)
