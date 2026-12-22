/* Informe PDF de las calculadoras: dos hojas A4 llenas, con cabecera, datos utilizados, resultado, notas y franja final.
   Copia lo que ya se ve en #resultsWrapper (no calcula nada) y solo aparece al imprimir.
   Cada página define window.INFORME = { titulo, subtitulo, imagen, datos(), pasos() }.
   La letra se ajusta sola (de 17 a 13 px) para que cada hoja quede llena sin pasarse; medidas del iPhone: 644 × 881 px. */
(function () {
    var ANCHO = 644, MINIMO = 1.34, MAXIMO = 1.36;
    var CSS = `
.ipdf{display:none}
.ipdf.midiendo{display:block;position:absolute;left:-9999px;top:0;width:${ANCHO}px;visibility:hidden}
.ipdf,.ipdf *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
.ipdf{color:#1e293b;font-family:system-ui,-apple-system,sans-serif}
.ipdf .hoja{display:grid;container-type:inline-size}
.ipdf .hoja::before{content:'';grid-area:1/1;padding-top:${MINIMO * 100}%}
.ipdf .hoja+.hoja{break-before:page;page-break-before:always}
.ipdf .dentro{--u:calc(100cqw/${ANCHO});--f:calc(var(--u)*16);--l:1.45;--g:calc(var(--u)*14);font-size:var(--f);line-height:var(--l);grid-area:1/1;min-width:0;display:flex;flex-direction:column;justify-content:space-between;gap:var(--g)}
.ipdf.suelto .hoja,.ipdf.suelto .dentro{display:block}
.ipdf.suelto .hoja::before{display:none}
.ipdf.suelto .hoja{container-type:normal}.ipdf.suelto .dentro{--u:1px}
.ipdf.suelto .dentro>*{margin-bottom:var(--g);break-inside:avoid;page-break-inside:avoid}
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
.ipdf .pasos{border:1px solid #cbd5e1;border-radius:calc(var(--u)*14);overflow:hidden}
.ipdf .pasos h2{background:#f1f5f9;font-weight:800;padding:calc(var(--u)*5) calc(var(--u)*16);color:#0f172a}
.ipdf .pasos ul{list-style:none;margin:0;padding:calc(var(--u)*8) calc(var(--u)*16)}
.ipdf .pasos li+li{margin-top:calc(var(--u)*6)}
.ipdf .pasos a{color:#1d4ed8;font-weight:600;text-decoration:underline;overflow-wrap:anywhere}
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
            h.nodeValue = h.nodeValue.replace(/(\d+ años?), (\d+ mes(?:es)?) y (\d+ días?)/g, function (t, a, m, d) {
                var p = [a]; if (!/^0 /.test(m)) p.push(m); if (!/^0 /.test(d)) p.push(d);
                return p.length > 1 ? p.slice(0, -1).join(', ') + ' y ' + p[p.length - 1] : a;
            });
        });
    }

    function montar() {
        var viejo = document.querySelector('body>.ipdf'); if (viejo) viejo.remove();
        document.body.classList.remove('con-informe');
        var R = document.getElementById('resultsWrapper'), I = window.INFORME;
        if (!I || !R || R.classList.contains('hidden')) return;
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
            k.removeAttribute('id'); if (esAnt) { k.id = 'ipdf-ant'; ant = true; }
            (esNota ? notas : ant ? b : a).push(k);
        });
        var hoy = formatDate(new Date()), datos = I.datos(), pasos = I.pasos ? I.pasos() : [];
        var raiz = el('<div class="ipdf midiendo" aria-hidden="true"></div>');
        var h1 = el('<section class="hoja"><div class="dentro"></div></section>'), h2 = el('<section class="hoja"><div class="dentro"></div></section>');
        var d1 = h1.firstChild, d2 = h2.firstChild;
        d1.appendChild(el('<div class="cab"><div><div class="web">CALCULATUJUBILACION.ES</div><div class="tit">' + esc(I.titulo) + '</div><div class="sub">' + esc(I.subtitulo) + '</div></div>' + (I.imagen ? '<img src="' + I.imagen + '" alt="">' : '') + '</div>'));
        d1.appendChild(el('<div class="datos"><h2>Datos utilizados</h2><dl>' + datos.filter(function (x) { return x[1]; }).map(function (x) { return '<div' + (x[2] ? ' class="ancho"' : '') + '><dt>' + esc(x[0]) + ': </dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl></div>'));
        var t1 = el('<div class="tarjetas"></div>'); a.forEach(function (k) { t1.appendChild(k); }); d1.appendChild(t1);
        d1.appendChild(el('<div class="sigue"><span>Sigue en la página 2: ' + (ant ? 'vía alternativa y ' : '') + 'criterio legal</span><span>Página 1 de 2</span></div>'));
        d2.appendChild(el('<div class="cab2"><span>' + esc(I.titulo) + '</span><span>' + hoy + '</span></div>'));
        var t2 = el('<div class="tarjetas"></div>'); b.concat(notas).forEach(function (k) { t2.appendChild(k); });
        if (pasos.length) t2.appendChild(el('<div class="pasos"><h2>Qué puedes hacer ahora</h2><ul>' + pasos.map(function (x) { return '<li>' + esc(x[0]) + '<br><a href="' + esc(x[1]) + '">' + esc(x[2]) + '</a></li>'; }).join('') + '</ul></div>'));
        d2.appendChild(t2);
        d2.appendChild(el('<div class="fin"><span><b>calculatujubilacion.es</b>Informe hecho con la calculadora gratuita ' + esc(I.de) + '</span><span style="text-align:right">' + hoy + '<br>Página 2 de 2</span></div>'));
        raiz.appendChild(h1); raiz.appendChild(h2); document.body.appendChild(raiz);

        // La letra más grande con la que cabe cada hoja
        var NIVEL = [[17, 1.5, 16], [16.5, 1.48, 15], [16, 1.46, 14], [15.5, 1.44, 13], [15, 1.42, 12], [14.5, 1.4, 11], [14, 1.36, 10], [13.5, 1.33, 9], [13, 1.3, 8]];
        function ajusta(h, minimo) {
            var d = h.firstChild;
            for (var i = 0; i < NIVEL.length && NIVEL[i][0] >= minimo; i++) {
                d.style.setProperty('--f', 'calc(var(--u)*' + NIVEL[i][0] + ')'); d.style.setProperty('--l', NIVEL[i][1]); d.style.setProperty('--g', 'calc(var(--u)*' + NIVEL[i][2] + ')');
                h.dataset.nivel = NIVEL[i][0]; if (h.offsetHeight <= ANCHO * MAXIMO) return true;
            }
            return false;
        }
        var cabe1 = ajusta(h1, 13);
        // Solo si la segunda hoja no cabe: primero se juntan filas, después se quitan los enlaces del final y al final lo marcado «si-cabe»
        var cabe2 = ajusta(h2, 14);
        if (!cabe2) { h2.classList.add('junta'); cabe2 = ajusta(h2, 14); }
        if (!cabe2) { var ps = h2.querySelector('.pasos'); if (ps) ps.remove(); cabe2 = ajusta(h2, 14); }
        if (!cabe2) { h2.querySelectorAll('.si-cabe').forEach(function (x) { x.remove(); }); cabe2 = ajusta(h2, 13); }
        if (!cabe1 || !cabe2) raiz.classList.add('suelto');
        raiz.classList.remove('midiendo'); document.body.classList.add('con-informe');
    }
    window.montarInforme = montar;
    window.addEventListener('beforeprint', montar);
})();
