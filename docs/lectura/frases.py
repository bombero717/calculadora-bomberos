import re,glob,html,sys
def vis(t): return re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>','',re.sub(r'</(?:p|li|h\d|div|summary|td|button)>',' ¶ ',re.sub(r'<script.*?</script>|<style.*?</style>','',t,flags=re.S)))))
def frases(rx,no=None,extra=(),mx=999,ctx=0):
    out=[]
    for p in sorted(glob.glob('jubilacion-*/index.html')+list(extra)):
        for s in vis(open(p,encoding='utf-8').read()).split('¶'):
            z=re.split(r'(?<=[.?!]) (?=[A-ZÁÉÍÓÚ¿«(])',s.strip())
            for i,x in enumerate(z):
                if re.search(rx,x) and not (no and re.search(no,' '.join(z[max(0,i-ctx):i+1+ctx]) if ctx else x)): out.append((p.replace('jubilacion-','').replace('/index.html',''),x))
    return out
if __name__=='__main__':
    R=frases(sys.argv[1],sys.argv[2] if len(sys.argv)>2 and sys.argv[2] else None,ctx=int(sys.argv[3]) if len(sys.argv)>3 else 0)
    print(len(R)); [print(a,'|',b[:600]) for a,b in R]
