# Procedimiento para una ficha nueva (o reescrita)

Antes de nada: leer `CLAUDE.md` y `docs/decisiones.md`; `git config core.hooksPath .githooks`.

## 1. Preparar
1. Leer el archivo del usuario entero, línea a línea. Anotar las líneas `[SIN FUENTE]`, `[PRÁCTICA]` y las contradicciones.
2. Decidir el oficio de referencia: abrir la ficha hermana más parecida y la de su categoría (`categoria-*.html`) para estructura, colores y destino de la calculadora.
3. Comprobar en BOE/Seguridad Social cada dato legal que no esté en su archivo (con su artículo). Lo que no se pueda comprobar, no se pone.

## 2. Escribir
- Desde sus preguntas y su orden, con redacción propia. Primera sección = un párrafo + un recuadro; después, la calculadora; botón «Ir a la calculadora» (o «…de artistas» si cotiza en artistas).
- **VITAL, lo que sale en Google:** descripción de 120 letras como máximo, al grano y sin frasecitas del oficio: «¿Cuándo te jubilas como X? Pon cuándo naciste y tus años cotizados y te sale el día. Gratis.» Si el oficio tiene calculadora con coeficiente, decir que ya va incluido. Guía rápida dentro de `<div data-nosnippet>`. Ver el bloque VITAL de `CLAUDE.md`.
- Subtítulo ≤ 2 líneas en móvil; H1 y miga de pan con el nombre popular; colores de su categoría; SVG de un solo color si el original lo es.
- Logo: si el dibujo es apaisado (ancho/alto mayor de 1,25), la caja del logo se ensancha según su forma: hasta 220 px en escritorio y 130 px en móvil, con 140 y 95 px de alto. Se aplica con `python3 logo-ancho.py <carpeta>`. Después se mira la cabecera en móvil, para que el título no ocupe más líneas. Si el SVG pesa más de 30 KB, después de `logo-ancho.py` se pasa `python3 logo-a-archivo.py`: lo deja en `<carpeta>/logo.svg` y la página lo carga con `<img>` (más rápida en móvil; decisión del 2026-12-09).
- Logo, colocación en escritorio (orden del usuario, 2026-12-13): caja apoyada sobre el texto con `bottom:-8px!important;top:auto!important;transform:none!important`, lo más grande posible sin cambiar la altura de la cabecera ni las líneas de título y subtítulo, y dejando al menos 24 px sobre la línea inferior y 20 px bajo el borde superior. Se mide con Playwright en 768, 1024 y 1280 px, no a ojo. Las ilustraciones con cara van en WebP sin fondo y recortadas al mínimo.
- Font Awesome y bloque de comentarios Waline: copiar de una ficha actual (no una antigua).
- Cada párrafo, con origen (pregunta del archivo o artículo) y que enseñe algo propio del oficio.

## 3. Registrar
Tarjeta en su `categoria-*.html` y contador de categoría y de la home (también el número del párrafo «Cómo se jubilan…» de la categoría y el enlace en la lista desplegable de su tarjeta en `index.html`); entrada en `hub-profesiones.js` (alias, también de 2 letras: la búsqueda ya los admite); `sitemap.xml` a mano; enlaces de entrada desde 2-4 fichas hermanas; `?v=` del hub (lo actualiza `build-css.yml` al subir; comprobar que cambia, hash con `sha256sum hub-profesiones.js | cut -c1-8`); `faqs-source.json` (ids `nbNN_xxxx`; mirar en el archivo cuál es el siguiente). Quitar la profesión de `docs/profesiones-pendientes.md` (y añadir allí cualquier oficio sin ficha que haya salido al revisar el archivo). Después, `python3 ordenar-categorias.py` (pone las tarjetas de las categorías y las listas de la portada por orden alfabético) y `python3 generar-profesiones-a-z.py` (antes, poner la ficha nueva la primera en `RECIENTES` y quitar la última) para regenerar `/profesiones-a-z.html`.

Si la profesión ya aparecía en otra ficha (alias del buscador, título, meta, H1 o subtítulo), quitar allí esa mención y dejar solo el enlace a la nueva en «Profesiones relacionadas» (`decisiones.md`, 2026-12-05).

## 4. Verificar
```
python3 verificar-ficha.py <carpeta> --palabras "nombre popular,…" --fuente <archivo.md> --navegador [--mostradas "cifra1;cifra2"]
```
0 errores. `--mostradas` solo con cifras comprobadas en BOE (separadas por `;` si llevan coma). Mirar los avisos. Después, un agente aparte que no haya visto cómo se escribió la lee como trabajador del oficio y marca lo incoherente o vacío; se corrige.

## 5. Entregar
1. `git fetch && git status`; commit (el hook corre solo); push (si lo rechaza el commit automático de caché, `git pull --rebase` y repetir). Abrir la URL real tras el despliegue.
2. **Preguntas nuevas en el chat (siempre, al entregar).** Pasos:
   - Añadir a `faqs-source.json` TODAS las preguntas de la ficha (id, pregunta, respuesta, url, calculadora, calculadora_url). El campo `calculadora` tiene que ser **igual que el nombre del buscador** (`hub-profesiones.js`); si no, el chat contesta que no conoce el oficio.
   - Publicar y darle al usuario el enlace `https://asistente.calculatujubilacion.es/admin/embeddings`: escribe su clave, pulsa «Generar» y descarga un solo archivo, `vectores-chat.json`, con todo lo que falte. Él lo pasa aquí.
   - `python3 chat-integrar.py vectores-chat.json` (rehace `embeddings-compacto.json`, que es lo que lee el chat) y subirlo.
   - Si solo cambia una respuesta, no hace falta el usuario: corregir `faqs-source.json`, `python3 chat-integrar.py` y subir.
   - Ninguna respuesta debe dar por bueno el número de la pregunta («como 40 años superan los 38…»): la IA que redacta puede cambiarlo por el del usuario y decir algo falso (pasó el 24-12-2026). Se escribe la regla: «si tienes 38 años y 3 meses cotizados o más».
3. Mensaje final corto: enlace, una línea con cualquier dato añadido que no estuviera en su archivo (y su fuente), y lo que él deba hacer o decidir. Sin informes ni tablas.

## Si cambia una URL
Decirle la redirección 301 que debe crear en Cloudflare.

## Control de calidad (2026-12-24)
Antes del commit: `python3 control-calidad.py --hoja TEMA`, rellenar la hoja y pasar el revisor aparte. Ver el apartado «CONTROL DE CALIDAD» de `CLAUDE.md`.
