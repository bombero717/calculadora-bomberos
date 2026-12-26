# calculatujubilacion.es — reglas obligatorias para Claude

El usuario (Salvador Martín, bombero) lo ha pedido con mucho énfasis: **esto se lee entero al empezar, en cada conversación**. Cada conversación arranca de cero; la memoria está aquí y en `docs/`.

## LISTA CORTA (hacerla, no solo leerla)
**Paso 0 — al empezar**
1. `git config core.hooksPath .githooks` y `git fetch && git status` (¿estamos al día con origin?).
2. Leer `docs/decisiones.md` (lo ya decidido: no se replantea) y `docs/estado.md` (qué está pendiente).
   Y `docs/profesiones-pendientes.md`: la lista de fichas por hacer. Antes de decir que una profesión «ya tiene ficha» o «está por hacer», mirarla ahí y en `hub-profesiones.js`.
3. Si se va a hacer una ficha: leer `docs/procedimiento-ficha-nueva.md`.
4. Decir al usuario en una línea qué se va a hacer hoy.

**Mientras se escribe**
5. Todo dato legal: citar la línea exacta del archivo del usuario o el artículo comprobado. Si no se puede citar, no se afirma. **Sentencias: nunca de memoria.** Se buscan, se lee qué dicen de verdad y se apuntan con su enlace en `docs/sentencias.csv`; el hook (`comprobar-sentencias.py`) no deja subir ninguna que no esté.
   **Nada de mandar a consultar lo que podemos responder** (usuario, 2026-12-25): fuera «consulta tu caso con el INSS», «confírmalo con la TGSS», «habla con un profesional». Se busca el dato y se pone. Solo se manda a preguntar lo que depende de su empresa, su convenio, su ayuntamiento o un juicio.
6. Si el archivo se contradice o marca `[SIN FUENTE]`/`[PRÁCTICA]`, no escoger: diseñar la ficha para que valga con la duda.
7. Antes de decidir un destino de calculadora o cómo resolver algo, abrir la ficha hermana más parecida y copiar su solución.
8. Una ley puede estar sustituida por otra posterior: preguntarse siempre si el texto del BOE sigue mandando (caso: el «65» de artistas).

**VITAL — lo que sale en Google (orden del usuario, 2026-12-24: «es lo más importante de verdad»)**
- Es lo primero que ve la gente y lo que decide si entra. Se mira en cada ficha nueva y cada vez que se toque una, antes que ningún otro detalle.
- **Al grano: la gente quiere saber su fecha de jubilación y ya está.** Modelo aprobado: «¿Cuándo te jubilas como camarero o camarera? Pon cuándo naciste y tus años cotizados y te sale el día. Gratis.»
- **Si lleva coeficiente, se dice al final y sin alargar la pregunta:** «¿Cuándo te jubilas como bombero? Pon tus años de servicio y te sale el día, coeficiente 0,20 incluido. Gratis.» El número, solo si cabe. Si lo lleva solo en parte: «…con el coeficiente si vas embarcado».
- **Que no se corte:** descripción de 120 letras como máximo (lo que enseña el móvil).
- **Fuera frasecitas de colega del oficio** (propinas, guardias, bandejas…), listas de temas («cotización, lagunas, salud…») y relleno.
- La «Guía rápida» va dentro de `<div data-nosnippet>`, para que Google no enseñe el índice. Los párrafos no empiezan por «En lo primero», «Lo segundo» y parecidos: fuera de la página no se entienden.
- `verificar-ficha.py` da ERROR si una ficha nueva, o una que ya cumplía, se pasa de 120 letras o no lleva la guía marcada.

**CONTROL DE CALIDAD (orden del usuario, 2026-12-24): «yo no puedo estar al 100 % de las cosas que subes»**
Todo texto nuevo pasa cinco filtros antes de subirse. No los hace el usuario, los hace Claude:
- **Realidad:** cada dato tiene su fuente apuntada. Lo que no la tiene no se escribe.
- **Autenticidad:** nada contado en confianza (casos de su familia, nombres, edades), ningún ejemplo inventado.
- **Legalidad:** leer hoy el artículo, mirar si una ley posterior lo cambió y a quién se aplica y a quién no.
- **Calidad:** no mezclar casos distintos (mili, voluntario y militar profesional son tres), no chocar con otra página, no repartir una frase por muchas fichas sin enseñársela antes al usuario.
- **Empatía:** quien lo lee sabe si va con él, qué gana, qué tiene que hacer y cuándo.
**Vale para todo lo que pida, no solo para la web** (usuario, 2026-12-26: «sea para la web o para lo que sea no quiero cosas inventadas»): respuestas para Quora, redes, comentarios, correos o lo que sea. Se da pensado y comprobado a la primera, sin nada inventado, y releído como lo leería alguien de la calle antes de enseñárselo. Lo que no se sepa, se dice.
Cómo: `python3 control-calidad.py --hoja TEMA` crea la hoja en `docs/control/`; se rellena, un revisor aparte que no ha visto cómo se escribió da el veredicto, y el hook no deja subir si falta algo. La hoja es pública: nada confidencial en ella.

**Antes de terminar**
9. `python3 verificar-ficha.py <carpeta> --fuente <md> --navegador` con 0 errores y mirar los avisos.
10. Lector independiente (agente aparte, lanzado siempre con el modelo mayor disponible) que la lea como trabajador del oficio.
11. Registro completo: categoría, contadores, hub, sitemap a mano, enlaces de entrada desde fichas hermanas.

**Al entregar**
12. Aprobado = subir (push), sin retener. Abrir la URL real tras desplegar.
13. Si hay ficha nueva con preguntas: darle el enlace https://asistente.calculatujubilacion.es/admin/embeddings (pone su clave, pulsa «Generar» y pasa `vectores-chat.json`); luego `python3 chat-integrar.py vectores-chat.json`. El código del chat (worker) no se rehace: solo se toca con una razón de peso, de una en una y con pruebas.
14. Mensaje corto en español: enlace, una línea con datos añadidos y su fuente, y lo que él deba decidir. Sin tablas ni informes.
15. **Una ventana, una tarea.** Al terminarla: guardar, dejar en `estado.md` solo lo pendiente (dos páginas como máximo), pasar lo hecho a `historial.md` y decirle al usuario «cierra esta ventana y abre otra con /web». Las decisiones nuevas solo entran en `decisiones.md` con su OK.
16. **No llegar nunca a la compresión.** Si la tarea se alarga, parar en un punto seguro, guardar y avisar antes de seguir. Si aparece un resumen automático, no continuar: guardar y avisar.
17. **Un fallo que encuentra el usuario** se corrige, se busca en toda la web y, si se puede, se añade al verificador. Si afecta a muchas fichas, se le pregunta antes de cambiarlas.
18. **Modelo y esfuerzo (orden del usuario, 2026-12-26).** Al empezar cada tarea, y si cambia a mitad, decirle qué modelo y qué esfuerzo le convienen. Tiene el plan Pro: el máximo es Opus 5.6 (Fable le pide créditos aparte: no proponérselo). **Opus, Alto:** fichas nuevas, leyes, revisiones, calculadoras y normas. **Opus, Medio:** textos cortos que se publican (comentarios, redes, retoques de una ficha). **Sonnet, Medio:** lo mecánico ya decidido (integrar vectores, recortar logos, cambios iguales ya aprobados, guardar y subir). **Opus, Muy alto:** solo si algo difícil no sale con Alto. Máximo, no.

**Cuando el usuario diga «¿no era X?»**: releer la fuente y `docs/decisiones.md` antes de contestar.

---
# REFERENCIA DETALLADA (reglas completas)

## 1. NUNCA copiar texto ni colores de otra ficha
- Una ficha nueva o reescrita se escribe **desde el archivo que pasa el usuario** (sus preguntas, su orden), con redacción propia y aplicada al oficio.
- Del esqueleto de otra ficha se reutiliza **solo la estructura HTML** (cabecera, secciones, estilos). Nunca sus párrafos, sus FAQ ni sus listas.
- Los bloques legales comunes (pensión máxima, MEI, base reguladora, lagunas, anticipadas, parcial, activa, flexible, brecha, servicio militar, prácticas) **no se repiten enteros**: se dan las cifras en frases cortas propias del oficio y se enlaza a `/normativa.html` (anclas: `#...` existentes) para la explicación general.
- Colores: banda de cabecera, etiquetas, recuadros e icono llevan el color de **su** categoría (ver `categoria-*.html`), sin restos del esqueleto. Logo SVG de un solo color si el original lo es.
- Subtítulo corto (≤2 líneas en móvil), nunca dos recuadros resaltados seguidos, calculadora tras el primer párrafo + un recuadro, botón "Ir a la calculadora".

## 2. Puerta de calidad (automática)
- `python3 verificar-ficha.py <carpeta> --navegador` debe dar **0 errores**. El control de duplicado da ERROR si la ficha comparte más del **30 %** de sus frases con otra o tiene menos del **55 %** de texto propio.
- Hay un hook de pre-commit en `.githooks/pre-commit` que bloquea el commit de cualquier ficha con error. Actívalo al empezar la sesión: `git config core.hooksPath .githooks`. No lo saltes con `--no-verify`.

## 3. Estado de la campaña (2026-10-28)
- La campaña de corrección de las 331 fichas está cerrada. Ya se pueden crear fichas nuevas: el usuario trae los archivos de FAQs/investigación (Google AI Studio + NotebookLM) de las profesiones que se propongan.
- Regla de datos legales: BOE/Seguridad Social; sin "en trámite" sin fuente; cifras estándar 2026 en la memoria del usuario (`/areas/checklist-fichas.md`).

## 4. Otras reglas de proceso
- Sin cifras económicas que caducan en las fichas (pensión máxima, base máxima, complemento de brecha, MEI, importes anuales): se explica el mecanismo y se enlaza a `/normativa.html`. **NADA INVENTADO (orden del usuario, 2026-11-03; no admite excepciones).** En una ficha solo entra (1) lo que dice el archivo del usuario, (2) lo que dice la ley comprobada en BOE/Seguridad Social, con su artículo, y (3) plazos y porcentajes legales estables. Prohibidos: ejemplos con cifras, importes inventados («un ejemplo con números redondos», «si cobras X…»), casos de un trabajador ficticio y relleno. El mecanismo se explica en palabras. **Excepción (usuario, 2026-11-13):** las secciones «Ejemplos y situaciones prácticas» de las páginas de preguntas frecuentes (resultados de la calculadora con datos de prueba, fecha de simulación y nacimiento ficticia) SE DEJAN; no se cuestionan, no se proponen quitar ni se le recuerdan al usuario. **Excepción (usuario, 2026-11-03):** un importe real y verificado en BOE/Seguridad Social puede ir si lleva su fecha entre paréntesis («a fecha de 3 de noviembre de 2026») y su norma; si no se puede verificar, no se pone. El verificador da ERROR con un importe en euros sin «a fecha de» cerca.
- **Excepción puntual de importes (usuario, 2026-11-06):** si el usuario autoriza mantener una cifra concreta en euros que viene de su archivo, se anota en la propia ficha con `<!-- euros-extra: 150.000 · motivo -->` (solo esa cifra) y el verificador la admite. Primer caso: `jubilacion-directivos-ceos` (150.000). No se usa sin autorización expresa para esa cifra.
- **Si hay algo inventado, la ficha NO se sube.** Antes de dar una ficha por terminada: (a) `verificar-ficha.py <carpeta> --fuente <md> --navegador [--mostradas "cifra1,cifra2"]` con 0 errores (`--mostradas` solo con cifras comprobadas por Claude en BOE/Seguridad Social, con su artículo) (da ERROR por euros, ejemplos hipotéticos y cifras/normas que no estén en el archivo del usuario ni en el estándar del sitio); (b) cada dato que no esté en el archivo del usuario tiene artículo o fuente comprobada, y se anota para uno mismo; (c) lo que no se pueda comprobar no se pone. **El usuario no quiere informes, tablas ni resúmenes (orden del usuario, 2026-11-04):** no se le presentan. En el mensaje final solo va el enlace, una línea si se añadió algún dato que no estaba en su archivo (qué dato y su fuente), y lo que él deba hacer o decidir.
- **Sentido común, comprobable (orden del usuario, 2026-11-03).** Cada párrafo tiene que poder responder a «¿qué aprende aquí un trabajador de este oficio que no sabía?»; si vale igual para cualquier otra profesión, sobra o va a `/normativa.html`. Cada párrafo debe tener origen (número de pregunta del archivo del usuario o artículo comprobado); un párrafo sin origen se quita. La comprobación se hace por dentro y no se entrega como informe. Antes de entregar, **otro lector que no ha visto cómo se escribió** (un agente aparte, se mantiene aunque cueste créditos) la lee como un trabajador del oficio y marca lo incoherente, vacío o contradictorio; se corrige antes de dar la ficha por terminada. `verificar-ficha.py` avisa de frases de relleno y de párrafos largos sin ningún dato concreto.
- **Decisiones ya cerradas: NO se vuelven a plantear al usuario (2026-11-20).** (1) Jubilación anticipada de artistas y mozos de estoque (reducción del 8 % por año): **hasta la edad ordinaria, NUNCA hasta los 65. PARA SIEMPRE (orden del usuario, 2026-12-22)**: no se duda, no se pregunta y no se le comenta, aunque una norma antigua o el BOE digan 65. Se multiplica (no se restan puntos) y un año empezado cuenta entero (STS 145/2023). Ver `docs/decisiones.md`. (2) Incapacidad permanente que pasa a jubilación: el «67 años» y el «66 años y 10 meses (en 2026, DT 7.ª)» los corrigen las tareas programadas de enero de 2027; no tocarlos ni recordarlo antes. (3) Un «65» en una ley anterior no manda (2026-12-25): la edad es la ordinaria, salvo razones de peso. El personal sanitario público, siempre a la edad ordinaria, sin nombrar los 65 ni mandarle a confirmarlo. Clases Pasivas sigue en los 65. Ver `docs/decisiones.md`.
- **Calculadora de destino (error repetido, 2026-11-20).** Antes de escribir el bloque «Calcula tu jubilación» de una ficha nueva, abrir la ficha hermana más parecida (músicos/actores para espectáculo) y copiar su destino: si el oficio cotiza en la relación laboral especial de artistas (RD 2621/1986), el botón va a `/artistas/` y dice «Ir a la calculadora de artistas»; solo quien cotiza como autónomo va a la general. `verificar-ficha.py` avisa («Calculadora de destino») si la ficha habla del régimen de artistas y el botón no lleva a `/artistas/`. Revisadas el 2026-11-20 todas las fichas frente a las 26 calculadoras: `jubilacion-arreglistas` y `jubilacion-operadores-camara` llevan a la general y es correcto (dicen que el art. 11 no los nombra / no contempla a los técnicos); las de aviación (pilotos de pruebas, mecánicos, TCP) explican que el coeficiente de vuelo no les consta. No hay más fichas mal dirigidas.
- **Antes de afirmar o decidir un dato legal o un destino (error repetido, 2026-11-20).** (1) Citar la línea exacta del archivo del usuario en que me apoyo; si no la puedo citar, no lo afirmo. (2) Mirar si el archivo se contradice o marca algo `[SIN FUENTE]`/`[PRÁCTICA]`: en ese caso no escojo una opción, la ficha se diseña para que valga con la duda (p. ej. dos calculadoras con el mismo peso). (3) Abrir la ficha hermana más parecida y copiar cómo resolvió lo mismo. (4) Si el usuario pregunta «¿no era X?», releer la fuente antes de contestar; no darle la razón ni llevarle la contraria de memoria. Caso de origen: DJs, que tu archivo dice «artistas» en una línea y «o régimen general» en otra.
- `jubilacion-enfermeros` y `jubilacion-autonomos` ya se pueden editar (el usuario levantó la limitación el 2026-11-18). Al tocarlas se aplican las mismas mejoras que al resto del sitio (letra de recuadros, carga diferida de comentarios, cabecera y subtítulo). En enfermeros se mantienen título, H1, meta, URL, secciones que posicionan y las 28 preguntas originales salvo orden del usuario.
- **Carga de la página (2026-11-17, aprobado por el usuario).** (1) Las 125 fichas que no usan ningún icono ya NO cargan Font Awesome. Si una ficha de ese grupo necesita un icono (o una ficha nueva), hay que añadir en `<head>` `<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" rel="stylesheet">` o, mejor, un SVG suelto en la propia página; si no, el icono sale en blanco. Las fichas que ya usan un icono (249), las calculadoras y `/mi-cuenta-atras/` siguen cargándolo; `cuenta-atras-menu.js` pinta `fa-check` y `fa-clock` (solo en páginas con `data-fechas` o botones `/mi-cuenta-atras/?f=`), así que esas páginas lo necesitan. (2) Los comentarios (Waline) se cargan de forma diferida: la hoja de estilos y el script solo se piden cuando el lector se acerca a `#waline` (IntersectionObserver, margen de 2.500 px, unas tres pantallas en móvil, para que el servidor de comentarios tenga tiempo de despertar); ya no hay `<link>` de `waline.css` en `<head>`. Al crear una ficha nueva, copiar el bloque de comentarios de una ficha actual, no uno antiguo.
- Sitemap a mano (no ejecutar `generar-sitemap.py`).
- Commit/push directo, con `git fetch && git status` para confirmar; si el push es rechazado por el commit automático del hash de caché, `git pull --rebase` y repetir.
- Responder en español; lo que no se pueda hacer desde aquí se dice en el momento.
