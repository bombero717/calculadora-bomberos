# Decisiones cerradas (no se vuelven a plantear al usuario)

Cada línea es algo que el usuario (Salvador Martín) ya decidió o dijo. Si una conversación quiere cambiar una, primero se lee aquí y se le pregunta solo si hay un hecho nuevo. Fecha entre paréntesis.

## Reglas de fondo
- **Nada inventado y todo pensado, también fuera de la web (2026-12-26, orden del usuario):** «cada vez que te pido algo, dámelo pensando, no me lo des inventándote, sea para la web o para lo que sea». Quora, redes, comentarios o correos se comprueban y se releen antes de dárselos, igual que una ficha. Lo que no se sepa, se dice.
- **Nada inventado** (2026-11-03). En una ficha solo entra: lo que dice el archivo del usuario, lo que dice la ley comprobada en BOE/Seguridad Social con su artículo, y plazos y porcentajes legales estables. Nunca ejemplos con cifras, casos de un trabajador ficticio ni relleno.
- **Nunca inventar normas por mucha lógica que parezcan** (2026-11-17): ir a la literalidad de la ley. Pero un BOE desfasado no manda sobre la edad ordinaria vigente: hay que saber si otra norma lo ha sustituido.
- **Sin cifras que caducan** (pensión máxima, base máxima, MEI, importes anuales): se explica el mecanismo y se enlaza a `/normativa.html`. Un importe verificado puede ir con «a fecha de …» y su norma. Excepción autorizada: 150.000 € en `jubilacion-directivos-ceos`.
- **Las secciones «Ejemplos y situaciones prácticas» de las páginas de preguntas frecuentes se dejan** (2026-11-13). No se cuestionan ni se le recuerdan.
- **No copiar texto ni colores de otra ficha** (2026-10-12). De otra ficha solo la estructura HTML.
- **Mensajes finales cortos** (2026-11-04): sin informes, tablas ni resúmenes. Enlace, una línea si se añadió un dato que no estaba en su archivo (qué dato y fuente), y lo que él deba hacer o decidir.
- **Aprobación = subir** (push directo). No retener cambios ya aprobados.
- **Sitemap a mano.** No ejecutar `generar-sitemap.py`.
- **Nunca `--no-verify`.**
- **No tocar las calculadoras ni sus casillas**: solo textos explicativos.
- **Letra grande** (presbicia): recuadros con la letra del texto; el botón «Aa» está descartado (2026-11-17).
- **Nunca dos recuadros resaltados seguidos.**
- **Decisiones importantes, en MAYÚSCULAS** (2026-11-21): cuando el usuario tenga que decidir algo delicado (tocar varias calculadoras, cambios masivos, algo difícil de deshacer), la pregunta va en mayúsculas, aparte y con el riesgo dicho claramente, para que no la conteste con un «sí» despistado.
- **Nunca proponer cambios que toquen varias calculadoras a la vez como una opción más** (2026-11-21). Lo uniforme es adaptar la que se cambia a las demás, no al revés. Si alguna vez hiciera falta tocar más de una, se avisa del riesgo (en mayúsculas) y se recomienda no hacerlo.
- **Logos SVG** (2026-11-21): si el SVG trae fondo blanco, se quita siempre; los demás colores y trazos, tal cual.
- **Logos sobre la cabecera oscura** (2026-11-24): antes de subir, mirar en la captura cómo se ve el logo sobre el fondo oscuro de la cabecera. Si alguna parte importante se pierde, avisarle y proponerle cómo arreglarla. No hay norma de cambiar el negro: dentro del dibujo puede quedar bien. Caso de origen: PAS universitario (el negro se pasó a índigo claro con su OK).
- **Logos con escena (2026-12-05):** además del fondo blanco, se quita cualquier zona blanca o casi blanca del decorado (cielo, suelo, vallas, manchas entre las figuras). Solo se dejan las partes blancas de las personas y su equipo (cascos, emblemas, bandas reflectantes). Antes de subir, mirar en la captura sobre la cabecera oscura que no quede ninguna mancha clara. Casos de origen: pirotécnicos y operarios de vía.
- **Ficha nueva que antes estaba dentro de otra (2026-12-05):** si la profesión ya aparecía en otra ficha (alias del buscador, título, meta, H1 o subtítulo), al publicar la nueva se quita esa mención de la otra para que no compitan en Google ni en el buscador; en su cuerpo queda solo un enlace a la nueva en «Profesiones relacionadas». Caso de origen: ferrallistas y encofradores.
- **Fichas con dos calculadoras (2026-12-05, sustituye a las dos tarjetas grandes):** bloque `calc-sino` (hoja compartida `/calc-sino.css`): «Calcula tu jubilación», una pregunta de sí o no en blanco y dos botones blancos iguales con «Sí»/«No», el nombre de la calculadora en negrita y lo demás entre paréntesis, y un círculo azul claro (#7dd3fc) con «›» negro; nota corta debajo para el caso dudoso. Si una respuesta lleva a una calculadora con categorías, «Sí» despliega la lista de puestos (coeficiente en etiqueta azul) y cada puesto abre la calculadora con el coeficiente ya elegido. Rechazados: tarjetas grandes con botones de color, selector con paneles y opción marcada en marrón, flechas. Primer caso: sondistas.
- **Calculadora de minería, `?coef=` (2026-12-05, autorizado por el usuario):** `/mineria/?coef=0.30` deja elegido ese coeficiente en el primer periodo; sin parámetro o con uno que no existe, sale como siempre. Probado con 8 casos y comparando el resultado con la elección a mano. Antes de tocar otra calculadora, probarla igual. **Ferroviarios** igual desde el 2026-12-05 (autorizado): `/ferroviarios/?coef=0.10` (lo usa operarios de vía); sin parámetro sigue abriendo con 0,15. **Marina mercante** igual desde el 2026-12-05 (autorizado): `?coef=0.35` (salvamento, plataformas), `0.25`/`0.20` (crucero); sin parámetro abre con 0,40.
- **Botón de la calculadora del Régimen del Mar en fichas de otras categorías** (2026-11-21): con el azul de marina mercante (`bg-marina-600 hover:bg-marina-700`), no con el color de la categoría.

## Decisiones de contenido
- **Artistas y mozos de estoque, 8 % por año (2026-12-22, PARA SIEMPRE; sustituye a lo de noviembre):**
  - **Se cuenta hasta la EDAD ORDINARIA, nunca hasta los 65.** Orden del usuario: es definitivo y no se vuelve a dudar, preguntar ni comentar, aunque lo ponga el BOE (art. 11 y 18 del RD 2621/1986) o cualquier norma antigua. No hay que pararse en leyes antiguas.
  - **Se multiplica, no se restan puntos:** porcentaje × (1 − 0,08 × años).
  - **Un año empezado cuenta entero** (antes: solo los completos). Fuente de las dos cosas: caso de la STS 145/2023, donde el INSS contó 6 años por 5 años y 7 meses y pasó de un 89,55 % a un 46,46 %.
  - `verificar-ficha.py` (fichas) y `auditar-sitio.py` (páginas y chat) dan ERROR si aparece el 65, los puntos o los «años completos».
- **Un «65» en una ley anterior no manda: edad ordinaria (2026-12-25, orden del usuario).** «Salvo razones de peso, esas leyes anteriores están actualizadas con las de 67 o 65 según años».
  - **Personal sanitario público (estatutario): la jubilación forzosa es siempre a la edad ordinaria**, 65 años con 38 años y 6 meses cotizados o 67 con menos (Estatuto Básico, arts. 2.4 y 67.4). No se nombran los 65 del Estatuto Marco (2003) ni de leyes autonómicas anteriores a julio de 2012, ni se manda al trabajador a confirmarlo.
  - Es norma del Estado: no se hacen listas por comunidades.
  - Los 65 siguen bien donde la ley vigente los pone: Clases Pasivas (art. 28.2.a del RDLeg 670/1987).
  - Lo que hay en contra está en `docs/control/2026-12-25-estatutarios-edad-ordinaria.md`; solo se vuelve a hablar si aparece un hecho nuevo, como una sentencia que lo decida.
  - `verificar-ficha.py` da ERROR si vuelve a aparecer.
- **Incapacidad permanente que pasa a jubilación:** el «67 años» y el «66 años y 10 meses (en 2026, DT 7.ª)» los corrigen las tareas programadas de enero de 2027 (4 de enero). No tocarlos ni recordarlo antes. Los cambios van a una rama aparte y él los aprueba.
- **Banda «Normativa reciente» (2026-11-21):** cada entrada lleva al apartado concreto (ancla) donde se explica esa norma en la normativa de esa profesión, no a la página en general ni al buscador `normativa-por-profesion.html`. En la revisión semanal del BOE, antes de proponer una entrada, mirar si la web ya la tiene.
- **Banda «Normativa reciente»: solo los últimos 12 meses (2026-11-28).** Al añadir entradas nuevas se retiran las de hace más de un año, para que la vuelta completa no pase de un minuto y poco. Al tocarla, la última línea oculta debe copiar la primera entrada y la animación debe tener un paso por entrada (ver `historial.md`, «Cómo se trabaja»).
- **Calculadora de destino:** si el oficio cotiza en la relación laboral especial de artistas (RD 2621/1986) va a `/artistas/` («Ir a la calculadora de artistas»); si cotiza como autónomo, a la general («Ir a la calculadora»). Si el archivo dice las dos cosas (DJs), la ficha lleva dos calculadoras con el mismo peso. `arreglistas` y `operadores-camara` van a la general y es correcto.
- **Una profesión con el mismo coeficiente que una ficha o calculadora existente va como alias, no como ficha nueva** (2026-10-31). Marina Mercante: capitanes, oficiales, marineros, etc. son alias (2026-11-13), pendiente aclarar cómo reforzar su portada.
- **Las calculadoras son las generales** (ordinaria, común a todas): no sugerir un simulador por ficha. En fichas deportivas, enlazar a otros deportes sin dar a entender que hay otra calculadora.
- **«Unas 3 semanas» de tramitación del INSS** es cifra decidida por él, sin fuente oficial: se mantiene (trámites, FAQ 56).
- **Trámites:** no hay página de trámite por profesión; va como sección dentro de `/como-tramitar-tu-jubilacion.html` (2026-11-18).
- **Descartado:** páginas por tema generales (anticipada, parcial, demorada, lagunas, glosario): «no queremos competir en esos términos» (2026-11-17); tabla «a qué edad me jubilo según tu año de nacimiento» (2026-11-17).
- **Demorada:** su calculadora va dentro de las preguntas frecuentes, al principio de `#demorada-activa`.
- **Bomberos forestales:** amarillo fuerte como color de profesión.
- **Comentarios (Waline):** él aprueba cada mensaje; sin avatar, sin imágenes, sin GIF; nombre sin enlace.
- **Embeddings:** una ficha, una descarga (2026-11-01).
- **AdSense:** rechazado el 2026-11-12 por «contenido de poco valor»; se vuelve a pedir en un par de meses (hacia mediados de enero). No poner código de anuncios hasta que aprueben.

## Antes de afirmar o decidir un dato legal o un destino
1. Citar la línea exacta del archivo del usuario en que me apoyo. Si no puedo citarla, no lo afirmo.
2. Mirar si el archivo se contradice o marca algo `[SIN FUENTE]` / `[PRÁCTICA]`: no escojo una opción; la ficha se diseña para que valga con la duda.
3. Abrir la ficha hermana más parecida y ver cómo resolvió lo mismo.
4. Si el usuario pregunta «¿no era X?», releer la fuente (y esta página) antes de contestar; ni darle la razón ni llevarle la contraria de memoria.
5. Si una ley parece decir algo, preguntarse si otra posterior la ha sustituido (caso de origen: el 65 de artistas).

## Aprobadas el 2026-11-22
- **Negritas en las respuestas de preguntas frecuentes:** se siguen las reglas de `docs/negritas-regla-v2.md`. Son la prueba de la diagonal, qué se marca según el tipo de pregunta y las formas fijas. Se aplicaron así en las 379 fichas.
- **Tareas grandes con agentes:** lo mecánico se hace con scripts. El lector independiente revisa una muestra aleatoria y los casos de riesgo, no todo. Agentes: ninguno o uno a la vez (2026-12-24; antes, tres como máximo). Un lote cortado no se relanza sin mirar antes lo que dejó guardado.
- **Subtítulos de cabecera de las calculadoras específicas:** se dejan cortos, sin «y el porcentaje de pensión (estimado)», para que no choquen el logo y el chatbot.

## Aprobadas el 2026-11-30
- **Logos apaisados:** caja del logo ensanchada según la forma del dibujo (hasta 220 px escritorio / 130 px móvil). Aplicado a las 24 fichas con logo apaisado; en fichas nuevas, `logo-ancho.py`.

## Aprobadas el 2026-12-08
- **NUNCA cambiar el color de fondo de las cabeceras** (`bg-slate-900`, #0f172a) en ninguna página. Muchos logos están preparados para ese fondo oscuro (se les ha quitado el fondo o tienen piezas casi del mismo azul), y con otro color se estropearían.
- **«Todas las profesiones»:** signo `<` grueso en el rojo del logo (#f5262e) en lugar de la flecha fina, en todas las páginas (también «Inicio (todas las profesiones)» del menú, 2026-12-09).
- **Flechas hacia delante (2026-12-09, pedido por el usuario):** donde había flecha (→ de texto o flecha dibujada) en enlaces y botones va un signo `>` grueso (SVG, trazo 3,6, `M9 4l8 8-8 8`) que conserva el color que tenía la flecha. Las flechas dentro de frases (A → B) se dejan. Los círculos azules de los bloques de dos calculadoras llevan el mismo signo grueso, en negro (OK del usuario). También los enlaces del chat (`asistente-ia.js`).
- **Profesiones A-Z:** número de profesiones en el título y el subtítulo, contador en rojo del logo; etiqueta «Coeficiente según puesto» (incluida en el filtro) para las fichas que llevan a una calculadora con coeficiente.

- (2026-12-08) Calculadora de varios cuerpos: policía local suma su rebaja sin exigir haber cumplido su edad rebajada antes de dejar el cuerpo; agentes forestales llegan a sus 15 años sumando el tiempo en otros cuerpos con coeficiente (RD 919/2025, art. 2.4). Si el INSS dijera lo contrario, se cambia. (OK del usuario.)
- **Logos pesados como archivo aparte (2026-12-09, OK del usuario: «todo lo que mejore la velocidad y el SEO, adelante»):** los SVG de más de 30 KB de la cabecera van en `carpeta/logo.svg` y la página los carga con `<img>`; los que usan `currentColor` se quedan dentro. Aplicado a 58 páginas (43 archivos, 13 MB menos de HTML). Script: `logo-a-archivo.py`.
- **Índice de las fichas (2026-12-09, OK del usuario):** «Guía rápida» + «Pulsa un apartado para ir directo.» (probados antes «En esta página» y «Lo que te contamos en esta ficha»), tras el bloque de la calculadora y el círculo del número va en el color de la categoría de la ficha. Muestra en operadores de central eléctrica, con botón «¿Lo calculamos con tus datos?» al final de las preguntas frecuentes.

## Aprobadas el 2026-12-10
- **Amarillo legible:** el amarillo no se oscurece (se vuelve marrón). Etiqueta amarilla (`bg-yellow-400`) con letra negra; enlace en negro con la flecha amarilla (`text-yellow-500` en el SVG). El resto de colores de etiquetas y enlaces, en tono -700 si el -600 no da contraste suficiente; grises de texto, `slate-600`.
- **Font Awesome solo si se usa:** una ficha nueva no carga la hoja de iconos si no usa ningún icono (`fa-…`) ni lleva cuenta atrás (`data-fechas` o botones `/mi-cuenta-atras/?f=`).
- **Buscador y asistente con `defer`:** `hub-profesiones.js` y `asistente-ia.js` llevan `defer` en todas las páginas, salvo las nueve que usan la lista de profesiones al cargar (index, normativa, normativa-por-profesion, preguntas-frecuentes, preguntas-frecuentes-por-profesion, como-funciona, como-funciona-por-profesion, como-tramitar-tu-jubilacion y 404). Una ficha nueva se copia ya con `defer`.

## Aprobadas el 2026-12-11
- **Fondo de la portada:** degradado suave de #e3f0f4 a #eef6f8 (el tono de la vista previa de Google) y al gris #f1f5f9 de siempre, con un `<style>` en el `<head>` de `index.html`. Solo en la portada: fichas, calculadoras y demás páginas siguen con el gris. No se tiñen las tarjetas de categoría ni los títulos de bloque (probado y descartado).
- **Portada y contacto sin chat:** no cargan `asistente-ia.js` (el script no hace nada en esas dos páginas).
- **Portada en bloques:** las categorías van en bloques de 3, ordenados por clics de Search Console, bajo una línea «RESTO DE PROFESIONES». Las tarjetas de categoría no llevan etiqueta (el número va en «Ver las N profesiones →») y tienen la misma altura por fila. Al final, dos tarjetas: Profesiones de la A a la Z (con enlace a las últimas incorporadas) y un buscador propio. Las etiquetas de la portada van a 12 px. Si se crea una categoría nueva, se recoloca para que todos los bloques sigan de 3 en 3.
- **Economía y Finanzas:** categoría propia (emerald-700) con banca, economistas, contables, auditores, asesores fiscales, analistas financieros, actuarios, inspectores de Hacienda e interventores. Peritos de seguros y tramitadores de siniestros se quedan en Administración.

## Aprobadas el 2026-12-12
- **Ilustraciones con caras o con el logo de la web, en WebP (OK del usuario):** el logo de cabecera que sea una ilustración con personas o con el logo de calculatujubilacion.es (p. ej. el del surtidor de gasolineras) va como WebP con transparencia, no como SVG: el calco a SVG desfigura las caras y rompe el texto del logo, y pesa mucho más (gasolineras: WebP 83 KB frente a 480-650 KB comprimido en SVG). Se carga con `<img>` como los logos pesados. Iconos y dibujos sencillos siguen en SVG. El usuario pasa la imagen original (PNG o JPG), sin Illustrator; aquí se quita el fondo azul conectado al borde y los huecos grandes de fondo encerrados, se recorta al dibujo y se guarda a 880 px de ancho, calidad 85.

## Aprobadas el 2026-12-25
- **Candado de sentencias (OK del usuario: «vale»):** ninguna sentencia va en la web ni en el chat si no está en `docs/sentencias.csv` con su enlace, después de buscarla y leer qué dice. Lo comprueba `comprobar-sentencias.py` antes de cada subida. Origen: un número de sentencia sin comprobar en la ficha de administradores de fincas.
- **Sentencias a favor (OK del usuario: «si»; lo pidió él: «lo que le ayuda a conseguir derechos es cualquier conquista»):** se nombran las que reconocen derechos al trabajador y no las contrarias. Si el derecho no está asegurado, se avisa sin nombrar la contraria. Si el Supremo ya lo ha cerrado en contra, se dice, para que nadie cuente con algo que no tiene. Para comprobarlas valen los resúmenes publicados.
- **Media jornada en Clases Pasivas (OK del usuario):** no quita años (15 mínimos, 30 de la voluntaria y porcentaje); un año o más de jornada reducida baja el haber regulador de ese tiempo como bajó el sueldo (RDLeg 670/1987, art. 30.4). Las sentencias 91/2019 y 155/2021 son de la Seguridad Social: no citarlas para Clases Pasivas.
- **Menos avisos de «consulta», «comprueba» o «confírmalo» (orden del usuario: «somos nosotros los que buscamos y damos información, que la gente no sienta que está incompleto»):** la respuesta se busca y se pone. Si ya está completa, el aviso se quita. Se queda solo cuando de verdad depende de algo suyo: su empresa, su convenio, su nómina, su vida laboral, una ordenanza de su ayuntamiento o ir a juicio (abogado o sindicato). Si algo no está asegurado, se dice como dato («no siempre se gana»), no como «consulta».

## Aprobadas el 2026-12-26 (OK del usuario: «ok pásalas»)
- **Recuadro de la calculadora:** lleva solo «Introduce tu fecha de nacimiento y tu cotización real acreditada.», sin inventar frases.
- **Ilustraciones de cabecera** (sustituye a lo del 2026-12-12 sobre quitar el fondo): no se les quita el fondo, solo se recortan. Antes de tocarlas, mirar si el fondo es exactamente #0f172a y, si no, decirle qué color trae. Si la IA escribe mal el nombre de la web, avisarle para que la regenere.
- **Militares:** mili, voluntario y militar profesional van por separado. La pregunta de la mili repetida en las fichas y «Pregunta al INSS por las dos opciones» se dejan. La pensión aparte se cobra «desde la edad de jubilación», sin nombrar 65 ni 60.
- **Guía de cómputo recíproco:** no se añaden las reglas de los arts. 4.3.b y 5.1 del RD 691/1991 («liaría»).
- **El nombre del autor no va en las fichas.**
- **Femenino** («cajeros y cajeras»): solo en plural y en oficios con muchas mujeres; sin barras; en el H1, solo si cabe en tres líneas en móvil.
- **PDF nuevos en `/documentos/`:** con sus propiedades y su entrada en la lista de `pagina-criterios.py`. Sentencias bajadas del CENDOJ (no permite uso comercial): no subir más sin hablarlo.
- **Informe PDF de las calculadoras:** dos hojas llenas, cabecera blanca, sin enlaces ni nada añadido. Si cambia el logo de una calculadora, mirar cómo queda en el informe.
- **Imágenes con licencia que pida crédito:** en `/aviso-legal.html#creditos` y «Créditos» al pie de su página.
- **«Última revisión» visible:** solo se cambia si se ha revisado de verdad contra el BOE.
- **No tocar:** certificado de GitHub Pages y Cloudflare (nunca nube gris), los tres 404 de plantillas de Search Console (`/${folder}/`, `/${base}/`, `/jubilacion-`), los avisos ya aceptados de la auditoría semanal (redirecciones de varios cuerpos, alt vacío de los logos, títulos «Guía rápida» repetidos) y `bombero-escalera.webp`.
