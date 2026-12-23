// ============================================================
// asistente-ia.js — icono + panel de chat + conexión real al Worker
// calculatujubilacion.es
// ============================================================
// Se carga con <script src="/asistente-ia.js?v=1"></script> en las páginas
// que quieras que tengan el asistente. No depende de hub-profesiones.js.

(function () {
    // Cambia esto si alguna vez mueves el Worker a otra URL.
    const WORKER_URL = 'https://asistente.calculatujubilacion.es/';

    // En el home no queremos el chat: es para buscar tu profesión, no para
    // resolver dudas concretas. Tampoco en la página de contacto: ahí ya
    // hay un formulario para hablar con una persona, y tener las dos vías
    // a la vez resulta confuso.
    const path = window.location.pathname;
    if (path === '/' || path === '/index.html' || path === '/contacto.html') return;

    // Si la URL corresponde a la ficha de una profesión concreta, la
    // detectamos comparándola contra el catálogo ya cargado
    // (hub-profesiones.js) — mismo cálculo de carpeta que usa el propio
    // buscador del home. Si la reconocemos, se manda SIEMPRE automáticamente
    // en cada pregunta, sin necesidad de preguntarla nunca.
    function detectarProfesionActual() {
        if (typeof HUB_PROFESIONES === 'undefined') return null;
        const actual = path.replace(/\/index\.html$/, '').replace(/\/$/, '');
        for (const p of HUB_PROFESIONES) {
            const carpeta = p.slug.startsWith('jubilacion-') ? p.slug : (p.propia ? p.slug : `jubilacion-${p.slug}`);
            // También en sus subpáginas (preguntas frecuentes, normativa, cómo funciona...).
            if (actual === `/${carpeta}` || actual.startsWith(`/${carpeta}/`)) return p.nombre;
        }
        return null;
    }
    const profesionFija = detectarProfesionActual();

    // --- HTML del icono + panel, inyectado dentro del <header> ---
    // Guarda de seguridad: si este script se cargara más de una vez en la
    // misma página (puede pasar en páginas con más de un <script> de
    // hub-profesiones.js), no duplicamos el icono ni el panel.
    if (document.getElementById('chatBtn')) return;

    const header = document.querySelector('header');
    if (!header) return; // si la página no tiene <header>, no hacemos nada

    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
        <button id="chatBtn" aria-label="Abrir asistente" aria-expanded="false" aria-controls="chatPanel"
            class="absolute bottom-2 right-2 z-30 w-11 h-11 flex items-center justify-center rounded-lg hover:bg-slate-800 transition-colors">
            <svg class="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8-1.17 0-2.29-.196-3.32-.554L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
        </button>

        <div id="chatPanel" class="hidden fixed top-0 right-0 w-full sm:w-96 bg-white text-slate-800 shadow-2xl z-50 flex flex-col transition-transform translate-x-full" style="height: 100vh; height: 100dvh;">
            <div class="bg-slate-900 text-white px-4 py-3 flex items-center justify-between flex-shrink-0">
                <div class="flex items-center gap-2">
                    <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8-1.17 0-2.29-.196-3.32-.554L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span class="font-bold text-base">Asistente de jubilación</span>
                </div>
                <button id="chatCloseBtn" aria-label="Cerrar asistente" class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-800 transition-colors">
                    <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <div id="chatMessages" class="flex-1 overflow-y-auto px-4 py-4 space-y-3 text-base">
                <div class="bg-slate-100 rounded-xl rounded-tl-sm px-3 py-2 max-w-[85%]">
                    ${profesionFija
                        ? `Hola. Veo que estás en la ficha de <strong>${profesionFija}</strong> — pregúntame lo que quieras sobre tu jubilación y te responderé con lo ya verificado para tu profesión.`
                        : 'Hola. Pregúntame sobre tu jubilación y te responderé con lo que ya tenemos verificado en la web.'}
                    <p class="mt-3 pt-3 border-t border-slate-300 text-base text-slate-600">Soy un asistente de IA que busca en las respuestas ya verificadas de esta web, sin inventar datos — pero no sustituye a la calculadora o información faq y normativa específica de tu profesión, consulta directamente para evitar errores.</p>
                </div>
            </div>

            <form id="chatForm" class="border-t border-slate-200 p-3 flex gap-2 flex-shrink-0">
                <input id="chatInput" type="text" placeholder="Escribe tu pregunta…"
                    class="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-slate-900"
                    autocomplete="off">
                <button type="submit" aria-label="Enviar"
                    class="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-900 hover:bg-slate-800 text-white transition-colors flex-shrink-0">
                    <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19V5m0 0l-7 7m7-7l7 7" />
                    </svg>
                </button>
            </form>
        </div>
    `;
    // Insertamos los hijos del wrapper directamente en el header
    // (no el propio wrapper, para no añadir un <div> extra al layout).
    while (wrapper.firstChild) {
        header.appendChild(wrapper.firstChild);
    }

    const btn = document.getElementById('chatBtn');
    const panel = document.getElementById('chatPanel');
    const closeBtn = document.getElementById('chatCloseBtn');
    const messages = document.getElementById('chatMessages');
    const form = document.getElementById('chatForm');
    const input = document.getElementById('chatInput');

    // iOS Safari no siempre respeta "100dvh" en elementos de posición fija
    // cuando aparece el teclado: el visor real se encoge pero el panel se
    // queda calculado con la altura de antes, dejando hueco en blanco. La
    // API "visualViewport" da la altura real visible en cada momento
    // (teclado incluido) y se la aplicamos directamente al panel.
    function ajustarAlturaReal() {
        if (!window.visualViewport) return;
        panel.style.height = window.visualViewport.height + 'px';
        panel.style.top = window.visualViewport.offsetTop + 'px';
    }
    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', ajustarAlturaReal);
        window.visualViewport.addEventListener('scroll', ajustarAlturaReal);
    }

    function openPanel() {
        panel.classList.remove('hidden');
        requestAnimationFrame(() => panel.classList.remove('translate-x-full'));
        btn.setAttribute('aria-expanded', 'true');
        ajustarAlturaReal();
        // Se mantiene el foco automático (para poder escribir al instante)
        // en todos los dispositivos. En iOS, enfocar un campo dentro de un
        // elemento de posición fija hace que el propio navegador intente
        // desplazar la página para mostrarlo — ese desplazamiento nativo
        // choca con nuestro propio ajuste de altura y puede tapar la
        // cabecera. "preventScroll" evita ese desplazamiento del
        // navegador, dejando que sea nuestro ajuste (arriba y en el
        // listener de resize) quien controle la posición correctamente.
        input.focus({ preventScroll: true });
        // Por si el teclado tarda un instante en abrirse del todo,
        // reforzamos el ajuste una vez más justo después.
        setTimeout(ajustarAlturaReal, 300);
    }
    function closePanel() {
        panel.classList.add('translate-x-full');
        btn.setAttribute('aria-expanded', 'false');
        setTimeout(() => panel.classList.add('hidden'), 300);
    }
    btn.addEventListener('click', () => {
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        isOpen ? closePanel() : openPanel();
    });
    closeBtn.addEventListener('click', closePanel);

    // extra (solo en respuestas del asistente):
    //   aviso        «No es exactamente lo que preguntas, pero…»
    //   pregunta     la pregunta de la web a la que contesta la respuesta
    //   sugerencias  otras preguntas parecidas, que se pueden pulsar
    function anadirMensaje(texto, esUsuario, url, calculadoraUrl, extra) {
        const div = document.createElement('div');
        div.className = esUsuario
            ? 'bg-slate-900 text-white rounded-xl rounded-tr-sm px-3 py-2 max-w-[85%] ml-auto'
            : 'bg-slate-100 rounded-xl rounded-tl-sm px-3 py-2 max-w-[85%]';
        if (extra && (extra.aviso || extra.pregunta)) {
            const linea = (t, clase) => {
                const p = document.createElement('p');
                p.className = clase;
                p.textContent = t;
                div.appendChild(p);
            };
            if (extra.aviso) linea(extra.aviso, 'mb-2');
            if (extra.pregunta) linea(extra.pregunta, 'font-bold mb-2');
            linea(texto, '');
        } else {
            div.textContent = texto;
        }
        // Otras preguntas de la web: al pulsar una, se pregunta tal cual.
        const ponerSugerencias = () => {
            if (!extra || !extra.sugerencias || !extra.sugerencias.length) return;
            if (extra.pregunta) {
                const p = document.createElement('p');
                p.className = 'mt-3 pt-3 border-t border-slate-300';
                p.textContent = 'También te puedo contestar a:';
                div.appendChild(p);
            }
            for (const pregunta of extra.sugerencias) {
                const boton = document.createElement('button');
                boton.type = 'button';
                boton.className = 'block w-full text-left bg-white border border-slate-300 rounded-lg px-3 py-3 mt-2 text-base font-semibold text-slate-900 hover:bg-slate-50';
                boton.textContent = pregunta;
                boton.addEventListener('click', () => { if (!input.disabled) preguntar(pregunta); });
                div.appendChild(boton);
            }
        };
        // Si no hay respuesta, lo primero son las preguntas; si la hay, van al final.
        if (!esUsuario && !(extra && extra.pregunta)) ponerSugerencias();
        if (url) {
            const link = document.createElement('a');
            link.href = url;
            // [MEJORA BOTÓN CONTACTO]: Detecta si la URL es la de contacto para cambiar el texto del botón
            if (url.includes('contacto.html')) {
                link.innerHTML = 'Dejar consulta personalizada <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;width:1em;height:1em;vertical-align:-0.15em"><path d="M9 4l8 8-8 8"/></svg>';
            } else {
                link.innerHTML = 'Ver la ficha completa <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;width:1em;height:1em;vertical-align:-0.15em"><path d="M9 4l8 8-8 8"/></svg>';
            }
            link.className = 'block mt-2 text-blue-700 font-semibold underline underline-offset-2 text-base';
            div.appendChild(link);
        }
        // Enlace a la calculadora en sí, solo si es una URL distinta de la
        // ficha (evita duplicar el mismo enlace dos veces).
        if (calculadoraUrl && calculadoraUrl !== url) {
            const linkCalc = document.createElement('a');
            linkCalc.href = calculadoraUrl;
            linkCalc.innerHTML = 'Ir a la calculadora <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;width:1em;height:1em;vertical-align:-0.15em"><path d="M9 4l8 8-8 8"/></svg>';
            linkCalc.className = 'block mt-2 text-blue-700 font-semibold underline underline-offset-2 text-base';
            div.appendChild(linkCalc);
        }
        if (extra && extra.pregunta) ponerSugerencias();
        messages.appendChild(div);
        // Una respuesta larga se empieza a leer por arriba, no por el final.
        if (!esUsuario && div.offsetHeight > messages.clientHeight - 60) {
            messages.scrollTop = div.offsetTop - messages.offsetTop - 12;
        } else {
            messages.scrollTop = messages.scrollHeight;
        }
        return div;
    }

    // Si la última respuesta pidió la profesión, la siguiente pregunta del
    // usuario se combina con la original en vez de tratarse como nueva.
    let esperandoProfesion = false;
    let preguntaPendiente = '';

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const escrito = input.value.trim();
        if (!escrito) return;
        input.value = '';
        preguntar(escrito);
    });

    async function preguntar(escrito) {
        anadirMensaje(escrito, true);
        input.disabled = true;

        // Si la propia página ya nos dice la profesión (estamos en su
        // ficha), la mandamos siempre, sin necesidad de preguntarla nunca.
        // Si no (páginas de categoría o generales), seguimos dependiendo
        // del flujo de "aclarar profesión" ya existente.
        const preguntaAEnviar = (!profesionFija && esperandoProfesion) ? preguntaPendiente : escrito;
        const profesionAEnviar = profesionFija || (esperandoProfesion ? escrito : '');
        esperandoProfesion = false;

        const cargando = anadirMensaje('Pensando…', false);

        try {
            const resp = await fetch(WORKER_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                // v: 2 → esta página sabe pintar el aviso y las preguntas sugeridas
                body: JSON.stringify({ question: preguntaAEnviar, profesion: profesionAEnviar, v: 2 }),
            });
            const data = await resp.json();
            cargando.remove();

            if (data.error) {
                anadirMensaje('Ha habido un problema técnico. Prueba de nuevo en un momento.', false);
            } else {
                // Si la pregunta de la web es la misma que ha escrito (o pulsado), no se repite.
                const igual = (a, b) => a.replace(/\W+/g, '').toLowerCase() === b.replace(/\W+/g, '').toLowerCase();
                const extra = { aviso: data.aviso, sugerencias: data.sugerencias, pregunta: data.pregunta && !igual(data.pregunta, escrito) ? data.pregunta : '' };
                anadirMensaje(data.respuesta, false, data.url, data.calculadora_url, extra);
                // Si la página ya fija la profesión, nunca entramos en el
                // flujo de "pedir profesión" (no debería hacer falta, pero
                // por seguridad no lo activamos en ese caso).
                if (data.tipo === 'pedir_profesion' && !profesionFija) {
                    esperandoProfesion = true;
                    preguntaPendiente = escrito;
                }
            }
        } catch (err) {
            cargando.remove();
            anadirMensaje('No he podido conectar. Comprueba tu conexión e inténtalo de nuevo.', false);
        } finally {
            input.disabled = false;
            // En el móvil no se vuelve a abrir el teclado: taparía la respuesta.
            if (!window.matchMedia('(pointer: coarse)').matches) input.focus({ preventScroll: true });
        }
    }
})();
