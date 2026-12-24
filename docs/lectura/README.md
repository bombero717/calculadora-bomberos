# Lectura de fichas (en marcha desde el 24-12-2026)
Cómo se hace cada tanda de 15 fichas:
1. `git clone --filter=blob:none https://github.com/legalize-dev/legalize-es` y copiar a `/tmp/ley/` las leyes que se citan (LGSS, Estatuto de los Trabajadores, RD 1299/2006, RDLeg 670/1987, Ley 20/2007, RD 416/2026). **OJO: en esa copia, los artículos del desempleo de la LGSS (269, 274 a 280, 282 a 284, 286, 287 y 295) llevan la redacción del RDL 7/2023, que el Congreso derogó el 10-1-2024.** Para ellos manda el RDL 2/2024 o la web del SEPE. Ejemplo: el subsidio de mayores de 52 años cotiza al 125 % de la base mínima, aunque la copia diga 100 %. También es vieja la redacción del art. 248: le falta el apartado 3 (RDL 11/2024, art. 1.7), que da el porcentaje de la pensión a tiempo parcial y el 1,5 de los fijos discontinuos.
2. Copiar esta carpeta a `/tmp/lector/`. `python3 /tmp/lector/extrae.py /tmp/lector/tN ficha1 ficha2 …` saca el texto plano de cada ficha.
3. Lanzar UN lector (agente aparte, el modelo mayor disponible sin coste añadido) con «Lee primero /tmp/lector/brief.md…» y la lista de archivos.
4. Comprobar en la ley cada fallo grave antes de tocar nada. Aplicar con `aplica.py` (lista de ficha, frase vieja, frase nueva): cambia lo visible, los datos para Google y el chat. No tocar título, H1, meta ni casillas.
5. Buscar cada fallo en el resto del sitio (`buscar-en-todo.py`) y corregirlo donde se repita.
6. `python3 control-calidad.py --hoja tanda-N` y rellenarla (fuente de cada frase con datos; el lector de la tanda no vale como revisor de lo que propuso él: comprobarlo en la ley). Después, `iguala.py` (lo visible y los datos para Google dicen lo mismo), `python3 chat-integrar.py`, commit (el hook verifica cada ficha) y push. Añadir a `brief.md` la regla nueva que haya salido.
7. Apuntar las fichas leídas en `docs/estado.md`.

La copia de las leyes trae también las autonómicas (`es-md`, `es-ct`…; `git sparse-checkout set es-an es-ar …`). Una ley suelta: `docs/lectura/trae-ley.sh BOE-A-2012-9364 es` (la subcarpeta son las dos primeras letras del sha1 del identificador).
