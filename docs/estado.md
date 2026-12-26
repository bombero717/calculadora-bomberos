# Estado del proyecto: solo lo pendiente

Actualizado: 26-12-2026. Máximo dos páginas (el control de subida avisa). Lo hecho va a `historial.md`; allí se busca, no se lee entero. Reglas, en `CLAUDE.md` y `decisiones.md`.

## Qué toca
1. **Repaso de toldos, persianistas y parquetistas: hecho y SIN publicar**, en la rama `repaso-tres-fichas` (verificador con 0 errores; faltan revisor aparte y hoja de control). Corrige edad y salidas al principio, art. 174.5 (la pensión se para si sigues en tu puesto adaptado), art. 214.2 (activa con contrato) y discapacidad con el paro agotado (RD 84/1996, art. 36). Cambia también `faqs-source.json`.
2. **Siguiente ficha: Pulidores de Suelos**, cuando el usuario pase el archivo. Quiere que salga bien sin que él encuentre los fallos: inicio que cuente también la anticipada y la parcial, sin repetir un tema en varios apartados y con los códigos explicados.
3. **Lectura de fichas por tandas de 15** (método en `docs/lectura/README.md`; leídas, en `leidas.txt`): 13 tandas publicadas, quedan 256 fichas. Parada por el usuario hasta que se renueve la cuota (martes 29-12); lo de esta semana, para fichas nuevas y logos.

## Espera respuesta del usuario
- **«Jefe»:** programa que lleve los pasos de cada ficha y no deje subir sin dos revisores distintos (uno, los datos en la ley; otro, el examen). Se probaría con Pulidores de Suelos y, si no evita que él encuentre fallos, se quita.
- **Examen:** un lector que solo recibe el texto de la página contesta seis preguntas como un trabajador de 58 años (están en `historial.md`, «Prueba del examen»). Probado en cuatro fichas: útil para calidad y empatía, no ve errores legales.
- **Fallos que encontró el examen, sin corregir:** ventanas, envasadores y frigoristas no dicen al principio que se puede salir antes ni cuánto se pierde. Detalle, en el mismo sitio.
- **Recuadro de la calculadora:** 187 fichas dicen aún «entre los 65 y los 67». Preguntarle antes de cambiarlas.
- **Search Console:** falta que exporte la lista de las 121 páginas «rastreadas, sin indexar».
- **Logos:** a 30-11, 52 fichas con icono genérico (lista en `historial.md`); se cambian cuando él traiga el dibujo. Pendientes también siete dibujos de cabecera (23-12).
- **Idea sin decidir:** apuntar en Cloudflare cada pregunta del chat y la respuesta que dio.

## Con fecha
- **CAMBIO A 2027: PUBLICADO el 24-12-2026.** Queda para la tarea programada del 4-1-2027 (partir de main; la rama `enero-2027` es vieja):
  - Médicos de familia y pediatras (75 %): si hay prórroga en el BOE, `python3 cambio-2027-medicos.py con "31 de diciembre de 2027"`; si no, `python3 cambio-2027-medicos.py sin`. Después, borrar el script y `python3 chat-integrar.py`.
  - Base máxima de 2027, cuando salga en el BOE: `normativa.html` y `jubilacion-autonomos/normativa.html`.
  - Incapacidad que pasa a jubilación: además del «67 años», mirar «la edad de la tabla gradual de la disposición transitoria 7.ª» (operarios de vía, peones de perforación, pirotécnicos) y «al alcanzar la edad ordinaria» (operarios de fábrica y preguntas frecuentes).
  - Sacerdotes y religiosos, a presente (RD 737/2026 y RD 1005/2026).
- **Enero:** convenios que vencían el 31-12-2026 (gestorías en administrativos, contact center, control de accesos, construcción, madera de Madrid). Brave: ver si «jubilacion bomberos» sigue dando GitHub antes que la web.
- **Primeros de enero:** borrar `embeddings-compacto.json` (el chat ya lee `/chat/`) y quitarlo de `procedimiento-ficha-nueva.md`, que aún lo nombra.
- **15 de enero:** AdSense (hasta entonces no se toca nada por ello) y ver si mejoran los clics de agricultores, docentes y policía nacional; si mejoran, llevar el título a deportistas, vigilantes, sacerdotes, prisiones, ganaderos, cuidadores de mayores y árbitros.
- **Finales de enero:** ver si Google enseña ya la descripción y no la guía rápida.
- **Febrero:** Search Console de las 151 fichas con título nuevo (no tocar esos títulos hasta entonces) y clics frente a diciembre.
- **Cada pocos meses:** exportar los comentarios desde el panel de Waline (última vez, 19-12-2026).
- **Cuando salga el reglamento de la Ley 2/2026 (mutualidades):** revisar las fichas que la nombran. **Conductores profesionales:** la comisión del coeficiente se reunió el 15-12-2026 sin decidir. **1-9-2027:** guardias de residentes (RD 951/2026).

## Dudas legales abiertas
- Registradores de Clases Pasivas: si les vale la voluntaria a los 60 con 30 años.
- Universidad pública: si se sigue pagando cuota tras la edad ordinaria.
- Barrenderos (convenio en ayuntamientos), encofradores (porcentajes del convenio), directivos (consejero sin funciones ejecutivas), analistas financieros (CNMV y Banco de España), tramitadores de siniestros (teletrabajo).
- `docs/notas-revision-negritas.md`: notas de noviembre; mirar las de cada ficha al leerla en su tanda.

## Ideas vivas
Trámites para pedir un coeficiente nuevo; «Análisis de mejora» por profesión (empezó en bomberos); Deportista Profesional; portada de Marina Mercante; más criterios del INSS en PDF (lista en `criterios-seguridad-social.csv`).
