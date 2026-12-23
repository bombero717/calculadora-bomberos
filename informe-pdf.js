/* Informe PDF de las calculadoras: una o dos hojas A4 llenas, con cabecera, datos utilizados, resultado, notas y franja final.
   Copia lo que ya se ve en #resultsWrapper (no calcula nada) y solo aparece al imprimir.
   Cada página define window.INFORME = { titulo, subtitulo, de, datos() }.
   La letra se ajusta sola (de 18 a 13 px) para que cada hoja quede llena sin pasarse; hoja del iPhone: 644 × 881 px. */
(function () {
    var ANCHO = 644, ALTO = 855, TOPE = 862;
    // Safari (y todo navegador del iPhone) imprime a 644 px de ancho; Chrome y Firefox, a 718: allí todo va un 11,5 % mayor.
    var UA = navigator.userAgent, U = /AppleWebKit/.test(UA) && !/Chrome\/|Chromium/.test(UA) ? 1 : 1.115;
    var CSS = `
.ipdf{display:none;--u:${U}px}
.ipdf.midiendo{--u:1px!important;display:block;position:absolute;left:-9999px;top:0;width:${ANCHO}px;visibility:hidden}
.ipdf,.ipdf *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
.ipdf{color:#1e293b;font-family:system-ui,-apple-system,sans-serif}
.ipdf .hoja{overflow:hidden;max-height:calc(var(--u)*874)}
.ipdf .hoja.natural{max-height:none}.ipdf .hoja.natural .dentro{min-height:0}
.ipdf .hoja+.hoja{break-before:page;page-break-before:always}
.ipdf .dentro{min-height:calc(var(--u)*${ALTO});--f:calc(var(--u)*16);--l:1.45;--g:calc(var(--u)*14);font-size:var(--f);line-height:var(--l);display:flex;flex-direction:column;justify-content:space-between;gap:var(--g)}
.ipdf.suelto .hoja,.ipdf.suelto .dentro{display:block;max-height:none;min-height:0;overflow:visible}
.ipdf.suelto .tarjetas{display:block}
.ipdf.suelto .dentro>*,.ipdf.suelto .tarjetas>*{margin-bottom:var(--g)!important}
.ipdf.suelto .dentro>*:not(.tarjetas),.ipdf.suelto .tarjetas>*{break-inside:avoid;page-break-inside:avoid}
.ipdf .cab{color:#0f172a;border-bottom:3px solid #0f172a;padding:0 0 calc(var(--u)*8);display:flex;align-items:center;justify-content:space-between;gap:calc(var(--u)*16)}
.ipdf .cab img{height:calc(var(--u)*78);width:auto}
.ipdf .cab .web{color:#475569;font-weight:700;font-size:calc(var(--u)*14);letter-spacing:.03em}
.ipdf .cab .tit{font-weight:900;font-size:calc(var(--u)*27);line-height:1.15;margin:2px 0}
.ipdf .cab .sub{color:#334155;font-size:calc(var(--u)*15);line-height:1.3}
.ipdf .cab2{display:flex;justify-content:space-between;gap:calc(var(--u)*16);border-bottom:2px solid #0f172a;padding-bottom:calc(var(--u)*6);font-size:calc(var(--u)*14);font-weight:700;color:#334155}
.ipdf .datos{border:1px solid #cbd5e1;border-radius:calc(var(--u)*14);overflow:hidden}
.ipdf .datos h2{background:#f1f5f9;font-weight:800;font-size:var(--f);padding:calc(var(--u)*5) calc(var(--u)*16);color:#0f172a}
.ipdf .datos dl{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*4) calc(var(--u)*20);padding:calc(var(--u)*8) calc(var(--u)*16);margin:0}
.ipdf .datos dt{display:inline;color:#475569}
.ipdf .datos dd{display:inline;margin:0;font-weight:700;color:#0f172a}
.ipdf .datos .ancho{grid-column:1/-1}
.ipdf .tarjetas{display:flex;flex-direction:column;justify-content:space-between;gap:var(--g);flex:1 1 auto}
.ipdf .tarjetas>*{margin:0!important}
.ipdf .tarjetas .shadow-sm{box-shadow:none}
.ipdf .tarjetas .justify-between{column-gap:calc(var(--u)*18)}
.ipdf .border-y{border-top-color:#cbd5e1;border-bottom-color:#cbd5e1}.ipdf .border-r{border-right-color:#cbd5e1}
.ipdf .border-l-4{border-left-width:calc(var(--u)*6)}
.ipdf .text-base,.ipdf .text-sm,.ipdf .text-xs{font-size:var(--f);line-height:var(--l)}
.ipdf h3.text-base,.ipdf h3{font-size:calc(var(--f) + var(--u)*2);line-height:1.25}
.ipdf .text-slate-500,.ipdf .text-slate-600{color:#334155}
.ipdf .text-3xl,.ipdf .text-2xl{font-size:calc(var(--f)*2);line-height:1.1}
.ipdf .frase{font-size:calc(var(--f)*1.15);line-height:1.25;max-width:calc(var(--u)*230)}
.ipdf table th,.ipdf table td{padding-top:calc(var(--g)*.28);padding-bottom:calc(var(--g)*.28)}
.ipdf .p-5,.ipdf .p-4{padding:calc(var(--g)*.85) calc(var(--u)*18)}
.ipdf .p-3{padding:calc(var(--g)*.6) calc(var(--u)*14)}
.ipdf .mb-2{margin-bottom:calc(var(--g)*.45)}.ipdf .mb-3{margin-bottom:calc(var(--g)*.6)}
.ipdf .sm\\:flex-row{flex-direction:row;justify-content:space-between;align-items:flex-start;gap:calc(var(--u)*12)}
.ipdf .sm\\:text-right{text-align:right;flex-shrink:0}
.ipdf .tarjetas span.inline-block{font-size:calc(var(--u)*13)}
.ipdf .grid-cols-2{display:flex;flex-wrap:wrap;gap:calc(var(--u)*4) calc(var(--u)*28)}
.ipdf .grid-cols-2>.col-span-2{flex:1 0 100%}
.ipdf .junta .grid-cols-2>.col-span-2{flex:0 1 auto;border-top:0;padding-top:0;margin-top:0}
.ipdf .junta .grid-cols-2>:nth-child(2){order:2;flex:1 0 100%}
.ipdf #ipdf-ant{border:0;padding:0;margin:0}
.ipdf .sigue{border-top:2px solid #0f172a;padding-top:calc(var(--u)*6);display:flex;justify-content:space-between;gap:calc(var(--u)*16);font-size:calc(var(--u)*14);font-weight:700;color:#334155}
.ipdf .fin{color:#334155;border-top:3px solid #0f172a;padding:calc(var(--u)*8) 0 0;display:flex;justify-content:space-between;align-items:center;gap:calc(var(--u)*16);font-size:calc(var(--u)*14);line-height:1.35}
.ipdf .fin b{display:block;color:#0f172a;font-size:calc(var(--u)*20);font-weight:900}
@media print{
 body.con-informe{background:#fff!important;min-height:0!important;padding:0!important}
 body.con-informe>*:not(.ipdf){display:none!important}
 body.con-informe>.ipdf{display:block;position:static;visibility:visible;width:auto}
}`;
    function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }
    function esc(v) { return String(v).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

    // «60 años, 0 meses y 0 días» se lee mejor como «60 años»
    function limpiaEdad(n) {
        n.childNodes.forEach(function (h) {
            if (h.nodeType !== 3) { limpiaEdad(h); return; }
            h.nodeValue = h.nodeValue.replace(/(\d+ años?) y 0 meses/g, '$1').replace(/(\d+ años?), (\d+ mes(?:es)?) y (\d+ días?)/g, function (t, a, m, d) {
                var p = [a]; if (!/^0 /.test(m)) p.push(m); if (!/^0 /.test(d)) p.push(d);
                return p.length > 1 ? p.slice(0, -1).join(', ') + ' y ' + p[p.length - 1] : a;
            });
        });
    }

    var hecho = '';
    function montar() {
        var R = document.getElementById('resultsWrapper'), I = window.INFORME, viejo = document.querySelector('body>.ipdf');
        var hay = I && R && !R.classList.contains('hidden'), sello = hay ? JSON.stringify(I.datos()) + R.innerHTML : '';
        // Si no ha cambiado nada no se toca: el iPhone cuenta las hojas al abrir la impresión, y si el informe se rehace en ese momento añade una en blanco
        if (hay && viejo && sello === hecho) return;
        if (viejo) viejo.remove();
        document.body.classList.remove('con-informe');
        if (!hay) return;
        if (!document.getElementById('ipdf-css')) { var st = document.createElement('style'); st.id = 'ipdf-css'; st.textContent = CSS; document.head.appendChild(st); }

        // Copias de lo que se ve en pantalla, sin identificadores repetidos
        var a = [], b = [], notas = [], ant = false;
        Array.prototype.forEach.call(R.children, function (c) {
            if (c.classList.contains('no-print') || c.classList.contains('hidden')) return;
            var esAnt = c.id === 'antHeaderWrap', esNota = /bg-slate-100/.test(c.className) && !c.id;
            var k = c.cloneNode(true);
            k.querySelectorAll('.no-print,.hidden').forEach(function (x) { x.remove(); });
            k.querySelectorAll('[id]').forEach(function (x) { x.removeAttribute('id'); });
            limpiaEdad(k);
            k.querySelectorAll('.text-3xl,.text-2xl').forEach(function (x) { if (x.textContent.trim().length > 21) x.classList.add('frase'); });
            k.removeAttribute('id'); if (esAnt) { k.id = 'ipdf-ant'; ant = true; }
            (esNota ? notas : ant ? b : a).push(k);
        });
        var hoy = formatDate(new Date()), raiz = el('<div class="ipdf midiendo" aria-hidden="true"></div>');
        document.body.appendChild(raiz);

        // El dibujo es siempre el de la cabecera de la página (imagen, SVG dentro del HTML o icono): si se cambia allí, cambia aquí solo.
        // Los de un solo color van en el color de la fecha principal, más oscuro que el de la cabecera.
        var orig = document.querySelector('header .pointer-events-none img,header .pointer-events-none svg,header .pointer-events-none i'), logo = '';
        var fechaGrande = R.querySelector('.text-3xl'), tono = fechaGrande ? getComputedStyle(fechaGrande).color : '#0f172a';
        if (orig && orig.tagName === 'IMG') logo = '<img src="' + esc(orig.getAttribute('src')) + '" alt="">';
        else if (orig && orig.tagName === 'I') logo = '<i class="' + orig.className.split(/\s+/).filter(function (c) { return /^fa-/.test(c); }).join(' ') + '" style="color:' + tono + ';font-size:calc(var(--u)*62)"></i>';
        else if (orig) {
            var dib = orig.cloneNode(true), vb = (dib.getAttribute('viewBox') || '0 0 100 100').trim().split(/[ ,]+/);
            dib.removeAttribute('class'); dib.style.color = tono; dib.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
            // Recortado al dibujo, para que no salga pequeño si el lienzo trae margen
            try { var bb = orig.getBBox(), mg = Math.max(bb.width, bb.height) * .03; if (bb.width && !orig.getAttribute('transform')) { vb = [bb.x - mg, bb.y - mg, bb.width + 2 * mg, bb.height + 2 * mg]; dib.setAttribute('viewBox', vb.join(' ')); } } catch (e) { }
            dib.setAttribute('width', vb[2] * 10); dib.setAttribute('height', vb[3] * 10);
            logo = '<img src="data:image/svg+xml,' + encodeURIComponent(dib.outerHTML) + '" alt="">';
        }

        function hoja(num, de, tarjetas) {
            var h = el('<section class="hoja"><div class="dentro"></div></section>'), d = h.firstChild, t = el('<div class="tarjetas"></div>');
            if (num === 1) {
                d.appendChild(el('<div class="cab"><div><div class="web">CALCULATUJUBILACION.ES</div><div class="tit"' + (I.titulo.length > 36 ? ' style="font-size:calc(var(--u)*' + (I.titulo.length > 48 ? 20 : I.titulo.length > 44 ? 22 : 24) + ')"' : '') + '>' + esc(I.titulo) + '</div><div class="sub">' + esc(I.subtitulo) + '</div></div>' + logo + '</div>'));
                d.appendChild(el('<div class="datos"><h2>Datos utilizados</h2><dl>' + I.datos().filter(function (x) { return x[1]; }).map(function (x) { return '<div' + (x[2] ? ' class="ancho"' : '') + '><dt>' + esc(x[0]) + ': </dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl></div>'));
            } else {
                d.appendChild(el('<div class="cab2"><span>' + esc(I.titulo) + '</span><span>' + hoy + '</span></div>'));
            }
            tarjetas.forEach(function (k) { t.appendChild(k.cloneNode(true)); });
            d.appendChild(t);
            d.appendChild(num === de
                ? el('<div class="fin"><span><b>calculatujubilacion.es</b>Informe hecho con la calculadora gratuita ' + esc(I.de) + '</span><span style="text-align:right;white-space:nowrap">' + hoy + '<br>Página ' + num + ' de ' + de + '</span></div>')
                : el('<div class="sigue"><span>Sigue en la página 2' + (ant ? ': jubilación anticipada y criterio legal' : '') + '</span><span>Página 1 de 2</span></div>'));
            raiz.appendChild(h); return h;
        }

        // La letra más grande con la que cabe la hoja (de 18 a 13, 12,4 como último recurso, o hasta 20 si hay poco texto); false si no cabe ni con la pequeña
        function ajusta(h, minimo, maximo) {
            var d = h.firstChild, bien = false;
            h.classList.add('natural');
            for (var f = maximo || 18; f >= minimo - .01; f -= .2) {
                var p = (f - 13) / 5;
                d.style.setProperty('--f', 'calc(var(--u)*' + f.toFixed(1) + ')'); d.style.setProperty('--l', (1.3 + .22 * p).toFixed(3)); d.style.setProperty('--g', 'calc(var(--u)*' + (8 + 10 * p).toFixed(1) + ')');
                h.dataset.nivel = f.toFixed(1); if (h.offsetHeight <= TOPE) { bien = true; break; }
            }
            h.classList.remove('natural'); return bien;
        }
        function sinSiCabe(h) { h.querySelectorAll('.si-cabe').forEach(function (x) { x.remove(); }); }
        // Cuánto llena la hoja su propio contenido, de 0 a 1
        function lleno(h) { h.classList.add('natural'); var v = h.offsetHeight / ALTO; h.classList.remove('natural'); return Math.min(1, v); }

        var h1, h2, bien;
        if (ant) {
            h1 = hoja(1, 2, a); h2 = hoja(2, 2, b.concat(notas));
            bien = ajusta(h1, 14); if (!bien) { sinSiCabe(h1); bien = ajusta(h1, 12.4); }
            // Si la segunda no cabe: primero se juntan filas y después se quita lo marcado «si-cabe»
            var bien2 = ajusta(h2, 14);
            if (!bien2) { h2.classList.add('junta'); bien2 = ajusta(h2, 14); }
            if (!bien2) { sinSiCabe(h2); bien2 = ajusta(h2, 12.4); }
            bien = bien && bien2;
            // Si alguna queda corta, letra algo mayor en lugar de un hueco
            [h1, h2].forEach(function (h) { if (lleno(h) < .92) ajusta(h, 14, 20); });
        } else {
            // Sin vía alternativa: una sola hoja si cabe con letra cómoda; si no, el corte que deje las dos más llenas
            var todo = a.concat(notas); h1 = hoja(1, 1, todo); bien = ajusta(h1, 14);
            if (!bien) {
                var reparte = function () {
                    var mejor = null;
                    for (var k = 1; k < todo.length; k++) {
                        raiz.innerHTML = ''; h1 = hoja(1, 2, todo.slice(0, k)); h2 = hoja(2, 2, todo.slice(k));
                        if (!ajusta(h1, 13) || !ajusta(h2, 13)) continue;
                        var nota = Math.min(lleno(h1), lleno(h2)); if (!mejor || nota > mejor[0]) mejor = [nota, k];
                    }
                    if (!mejor) return false;
                    raiz.innerHTML = ''; h1 = hoja(1, 2, todo.slice(0, mejor[1])); h2 = hoja(2, 2, todo.slice(mejor[1]));
                    [h1, h2].forEach(function (h) { ajusta(h, 13); if (lleno(h) < .92) ajusta(h, 13, 20); });
                    return true;
                };
                bien = reparte();
                if (!bien) { todo.forEach(sinSiCabe); bien = reparte(); }
            }
        }
        if (!bien) raiz.classList.add('suelto');
        raiz.classList.remove('midiendo'); document.body.classList.add('con-informe'); hecho = sello;
    }
    window.montarInforme = montar;
    window.addEventListener('beforeprint', montar);
})();
