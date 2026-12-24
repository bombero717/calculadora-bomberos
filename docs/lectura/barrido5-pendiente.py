import sys,re; sys.path.insert(0,'/tmp/lector'); from aplica import aplica; from auto import conserva; from frases import frases
L=[]
# 1. fijos discontinuos: la ley multiplica los días de ALTA (art. 247.2)
for f,x in frases(r'(?i)días trabajados[^.]{0,60}1,5|1,5[^.]{0,60}días trabajados'): L.append((f,x,x.replace('días trabajados','días de alta')))
# 2. art. 213.4: solo por cuenta propia
C='Si tus ingresos netos del año no '
S={'canteros':[('Con piezas ocasionales por debajo del SMI no hace falta alta (art. 213.4).','Con piezas ocasionales que vendas por tu cuenta, si no pasas del SMI en el año no hace falta alta (art. 213.4).')],
'chapistas-automocion':[(C+'pasan','Si trabajas por tu cuenta y tus ingresos netos del año no pasan')],
'barrenderos':[('Si sus ingresos netos del año no pasan','Si trabaja por su cuenta y sus ingresos netos del año no pasan')],
'soladores':[('Si sus ingresos netos del año no pasan','Si trabaja por su cuenta y sus ingresos netos del año no pasan')],
'detectives-privados':[(C+'superan el SMI, no necesitas alta','Si trabajas por tu cuenta y tus ingresos netos del año no superan el SMI, no necesitas alta')],
'jardineros':[('o con rentas netas por debajo del salario mínimo, el art. 213.4.','o, si trabajas por tu cuenta con rentas netas por debajo del salario mínimo, el art. 213.4.'),('o el art. 213.4 si tus rentas netas bajan','o el art. 213.4 si trabajas por tu cuenta, tus rentas netas bajan')],
'pastores':[('o con rentas netas por debajo del salario mínimo, el art. 213.4.','o, si trabajas por tu cuenta con rentas netas por debajo del salario mínimo, el art. 213.4.')],
'tcae':[('o el art. 213.4 si tus rentas netas bajan','o el art. 213.4 si trabajas por tu cuenta, tus rentas netas bajan')],
'operadores-grua-torre':[('Y si tus ingresos netos del año no pasan','Y si trabajas por tu cuenta y tus ingresos netos del año no pasan')],
'operadores-refineria':[('Con ingresos netos anuales por debajo del SMI no hace falta alta','Si trabajas por tu cuenta, con ingresos netos anuales por debajo del SMI no hace falta alta')],
'periodistas':[('Con ingresos anuales netos por debajo del salario mínimo','Si trabajas por tu cuenta con ingresos anuales netos por debajo del salario mínimo')],
# 3. pluriactividad: sin fecha fija ni reclamación (art. 313)
'graduados-sociales':[('te devuelve de oficio, antes del 1 de mayo del año siguiente, el 50 % del exceso','te devuelve de oficio el 50 % del exceso'),('el 50 % del exceso antes del 1 de mayo del año siguiente, con tope','el 50 % del exceso, con tope')],
'procuradores':[('devuelve de oficio el 50 % del exceso antes del 1 de mayo.','devuelve de oficio el 50 % del exceso.')],
'reparadores-electrodomesticos':[('te devuelve de oficio, antes del 1 de mayo del año siguiente, el 50 % del exceso','te devuelve de oficio el 50 % del exceso')],
'tecnicos-electronicos':[('te devuelve de oficio, antes del 1 de mayo del año siguiente, el 50 % del exceso','te devuelve de oficio el 50 % del exceso')],
'torneros':[('Si cotizas más del tope anual conjunto, antes del 1 de mayo del año siguiente te devuelve de oficio','Si cotizas más del tope anual conjunto, te devuelve de oficio')],
'ceramistas':[('Del exceso cotizado en el RETA se puede reclamar la devolución, con un límite del 50 % de las cuotas pagadas en ese régimen.','Si entre los dos regímenes pagas más de un límite anual de cuotas, la Tesorería te devuelve sola la mitad del exceso, con el tope del 50 % de lo pagado en el RETA (art. 313).')],
'ingenieros-caminos':[('Si el RETA te lleva a superar el tope, puedes reclamar el exceso, hasta el 50 % de las cuotas del RETA.','Si entre los dos regímenes pagas más de un límite anual de cuotas, la Tesorería te devuelve sola la mitad del exceso, con el tope del 50 % de lo pagado en el RETA (art. 313).')],
'ingenieros-telecomunicaciones':[('El exceso cotizado en el RETA puede reclamarse hasta el 50 % de las cuotas de ese régimen.','Si entre los dos regímenes pagas más de un límite anual de cuotas, la Tesorería te devuelve sola la mitad del exceso, con el tope del 50 % de lo pagado en el RETA (art. 313).'),
 ('Si el RETA te lleva a superar el tope, puedes reclamar el exceso, hasta el 50 % de las cuotas de ese régimen.','Si entre los dos regímenes pagas más de un límite anual de cuotas, la Tesorería te devuelve sola la mitad del exceso, con el tope del 50 % de lo pagado en el RETA (art. 313).')],
'interpretes-lengua-signos':[('y puedes reclamar la devolución de parte del exceso cotizado en el RETA.','y si entre los dos regímenes pagas más de un límite anual de cuotas, la Tesorería te devuelve sola la mitad del exceso (art. 313).')],
# 4. el MEI es una cotización, no se suma a la pensión (art. 127 bis.1)
'administradores-sistemas':[('Se suman el MEI y, con hijos, la brecha de género.','Con hijos, se suma la brecha de género.')],
'agentes-de-viajes':[('Se suman el MEI y, con hijos, la brecha de género;','Con hijos, se suma la brecha de género;')],
'dentistas':[('Se añaden el MEI y, con hijos, la brecha de género.','Con hijos, se añade la brecha de género.')],
'electricistas-automocion':[('Se suman el MEI y, si tuviste hijos, la brecha de género.','Si tuviste hijos, se suma la brecha de género.')],
'escenografos':[('Se añade el MEI y, con hijos, la brecha de género;','Con hijos, se añade la brecha de género;')],
'montadores-industriales':[('Se suman el MEI y, con hijos, la brecha de género.','Con hijos, se suma la brecha de género.')],
'pediatras':[('Se suman el MEI y, con hijos, la brecha de género.','Con hijos, se suma la brecha de género.')],
'electricistas':[('Los complementos (MEI y, con hijos, brecha de género) se explican en base reguladora y brecha de género.','La base se explica en base reguladora, y el complemento que se suma si tuviste hijos, en brecha de género.')],
'encargados-obra':[('Los complementos (MEI y, con hijos, brecha de género) están en la guía de cifras.','El complemento que se suma si tuviste hijos está en la guía de cifras.')],
'tatuadores':[('Los complementos (MEI y, con hijos, brecha de género) están explicados en la guía de cifras.','El complemento que se suma si tuviste hijos está explicado en la guía de cifras.')],
'encargados-tienda':[('Sobre esa base se suman los complementos (MEI y, con hijos, brecha de género): brecha de género.','Si tuviste hijos, se suma además un complemento: brecha de género.')],
'terapeutas-ocupacionales':[('Sobre ella se aplican los complementos (MEI y, con hijos, brecha de género), que explica la guía de cifras.','Si tuviste hijos, se suma además un complemento, que explica la guía de cifras.')],
'asesores-fiscales':[('Los complementos están en MEI y brecha de género;','El complemento que se suma si tuviste hijos está en brecha de género;')],
'tecnicos-emergencias-sanitarias':[('Los complementos están en base reguladora, MEI y brecha de género;','La base está en base reguladora, y el complemento que se suma si tuviste hijos, en brecha de género;')],
}
for f,xs in S.items():
    for v,nu in xs:
        y,av=conserva(f,v,nu)
        if [a for a in av if a[0]=='NEGRITA' or '#mei' not in a[2]]: print('?',f,'|',v[:60],av)
        L.append((f,v,y))
print(len(L),'cambios')
if '-w' in sys.argv: aplica(L)
