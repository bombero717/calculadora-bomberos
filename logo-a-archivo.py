"""Saca a un archivo aparte (carpeta/logo.svg) los logos SVG de más de 30 KB metidos en la cabecera de las páginas.
La página queda con <img src="/carpeta/logo.svg">: pesa mucho menos y el navegador guarda el logo para las subpáginas.
No toca los que usan currentColor (en <img> no heredarían el color). Uso: python3 logo-a-archivo.py [--dry]. Aprobado por el usuario el 2026-12-09."""
import glob,re,hashlib,os,collections,sys
DRY='--dry' in sys.argv
pages=sorted(glob.glob('*/index.html'))+sorted(glob.glob('*/*.html'))
found=[]
for f in sorted(set(pages)):
    s=open(f,encoding='utf-8').read()
    h=s.find('<header'); e=s.find('</header>',h)
    if h<0: continue
    for m in re.finditer(r'<svg\b[\s\S]*?</svg>',s[h:e]):
        svg=m.group(0)
        if len(svg.encode())<=30000 or 'currentColor' in svg: continue
        found.append((f,h+m.start(),h+m.end(),svg))
byfolder=collections.defaultdict(set)
for f,a,b,svg in found: byfolder[f.split('/')[0]].add(hashlib.sha1(svg.encode()).hexdigest()[:8])
done=collections.defaultdict(list); written={}
for f,a,b,svg in sorted(found,key=lambda x:(x[0],-x[1])):
    folder=f.split('/')[0]; hh=hashlib.sha1(svg.encode()).hexdigest()[:8]
    name='logo.svg' if len(byfolder[folder])==1 else f'logo-{hh}.svg'
    path=f'{folder}/{name}'
    open_tag=re.match(r'<svg\b[^>]*>',svg).group(0)
    cls=re.search(r'\bclass="([^"]*)"',open_tag); sty=re.search(r'\bstyle="([^"]*)"',open_tag)
    vb=re.search(r'viewBox="([^"]*)"',open_tag).group(1).replace(',',' ').split()
    w,hgt=float(vb[2]),float(vb[3]); k=200/max(w,hgt)
    t=open_tag
    for at in ['class','style','aria-hidden','role','focusable','width','height']: t=re.sub(r'\s'+at+r'="[^"]*"','',t)
    if 'xmlns=' not in t: t=t.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"',1)
    if 'xlink:' in svg and 'xmlns:xlink' not in t: t=t.replace('<svg','<svg xmlns:xlink="http://www.w3.org/1999/xlink"',1)
    filesvg=t+svg[len(open_tag):]
    if path in written: assert written[path]==filesvg
    else:
        written[path]=filesvg
        if not DRY: open(path,'w',encoding='utf-8').write(filesvg)
    img=f'<img src="/{path}" alt="" width="{round(w*k)}" height="{round(hgt*k)}" decoding="async"'
    img+=f' class="{cls.group(1)}"' if cls else ''
    st=(sty.group(1).rstrip(';')+';' if sty else '')+'object-fit:contain'
    img+=f' style="{st}">'
    done[f].append((a,b,img))
tot=0
for f,reps in done.items():
    s=open(f,encoding='utf-8').read(); n0=len(s.encode())
    for a,b,img in sorted(reps,reverse=True): s=s[:a]+img+s[b:]
    tot+=n0-len(s.encode())
    if not DRY: open(f,'w',encoding='utf-8').write(s)
print(len(done),'páginas',len(written),'archivos de logo; ahorro en HTML',round(tot/1e6,1),'MB')
