"""pdfprop.py ORIGEN DESTINO TITULO PALABRAS: pone título, asunto y palabras clave sin tocar las páginas."""
import sys,pikepdf,subprocess
o,d,ti,kw=sys.argv[1:5]
p=pikepdf.open(o)
with p.open_metadata() as m:
    m['dc:title']=ti; m['dc:description']='https://calculatujubilacion.es'; m['pdf:Keywords']=kw
p.docinfo['/Title']=ti; p.docinfo['/Subject']='https://calculatujubilacion.es'; p.docinfo['/Keywords']=kw
p.save(d)
a,b=[subprocess.run(['pdftotext','-layout',x,'-'],capture_output=True).stdout for x in (o,d)]
print('texto igual' if a==b else 'OJO: texto distinto')
