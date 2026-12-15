window.MonterrosoAudRef = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, cola: null, q: '', arr: {} };
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc, CEN = () => window.MonterrosoAudCen;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const D64 = '06 Administracion y cierre/06.4 Archivo final';
  const CARP = [['02', 'Planificación'], ['03', 'Ejecución'], ['04', 'Revisión y conclusión'], ['05', 'Informes'], ['06', 'Cierre']];
  const FIJAS = [['mat', 'BA-04-1', 'Materialidad', '02', 'aud-materialidad'], ['fiscal', 'DD-ISR', 'ISR, ISO y reserva legal', '03', 'aud-fiscal'], ['iva', 'DD-IVA', 'IVA y libros de la SAT', '03', 'aud-iva'], ['plan', 'CC-PL', 'Planilla y prestaciones', '03', 'aud-planilla'], ['teso', 'A-TES', 'Tesorería: bancos y caja', '03', 'aud-tesoreria'], ['conf', 'CF', 'Confirmaciones externas', '03', 'aud-confirmaciones'], ['exped', 'CC-EXP', 'Expedientes de personal', '03', 'aud-expedientes'], ['cump', 'CU', 'Cumplimiento de leyes', '03', 'aud-cumplimiento'], ['flujo', 'FE', 'Flujo de efectivo', '03', 'aud-flujo'], ['ecp', 'CP', 'Cambios en el patrimonio', '03', 'aud-patrimonio'], ['revAj', 'AJ', 'Ajustes y reclasificaciones', '04', 'aud-ajustes'], ['revDif', 'FIN-05', 'Diferencias de auditoría', '04', 'aud-diferencias'], ['finRaz', 'AF', 'Analítica final', '04', 'aud-razones'], ['finPost', 'HP', 'Hechos posteriores y representación', '04', 'aud-posteriores'], ['cal', 'CC-VR', 'Verificador de reglas', '04', 'aud-verificador'], ['inf', 'EF', 'Estados auditados y notas', '05', 'aud-estados'], ['op', 'DIC', 'Opinión y dictamen', '05', 'aud-opinion'], ['hall', 'CG', 'Hallazgos y carta a la gerencia', '05', 'aud-hallazgos'], ['disc', 'DH', 'Discusión de hallazgos', '05', 'aud-discusion'], ['entrega', 'ENT', 'Constancia de entrega', '06', 'aud-entrega'], ['cierre', 'ARCH', 'Cierre y archivo final', '06', 'aud-cierre']];
  const RESERVADAS = { BG: 'Centralizadora del balance', ER: 'Estado de resultados', PA: 'Programa de auditoría', EQ: 'Equipo y áreas', CI: 'Control interno', HA: 'Hallazgos', MT: 'Materialidad', DF: 'Diferencias', BI: 'Biblioteca', RD: 'Redacción' };
  const LETN = { A: 'Efectivo y equivalentes', B: 'Inversiones', C: 'Cuentas por cobrar', D: 'Inventarios', E: 'Propiedad, planta y equipo', F: 'Intangibles y otros', AA: 'Cuentas por pagar y proveedores', BB: 'Obligaciones financieras', CC: 'Laborales y provisiones', DD: 'Impuestos por pagar', EE: 'Capital, reservas y resultados', 10: 'Ingresos y ventas', 20: 'Costos de venta', 30: 'Gastos operativos y financieros' };
  const firmaDe = (c, k) => { const f = c && c.firmas && c.firmas[k]; if (!f) return null; if (f.nombre) return f; return { nombre: 'Firmado en AuditOS', en: f.f || '', deAuditOS: true }; };
  const estado = h => !h || !h.firmas ? '' : firmaDe(h, 'autorizo') ? 'Autorizada' : firmaDe(h, 'reviso') ? 'Revisada' : firmaDe(h, 'elaboro') ? 'Elaborada' : 'Sin firmas';
  const cedV = c => c.tipo === 'lista' ? ['02', 'aud-generales'] : c.tipo === 'muestreo' ? ['03', 'aud-muestreo'] : c.tipo === 'cuest' ? ['02', 'aud-cliente'] : (c.nivel === 'ci' || ['cicuest', 'entrevista', 'memo', 'matriz'].includes(c.tipo)) ? ['02', 'aud-ci'] : c.padre === 'GEN' ? ['02', 'aud-generales'] : ['03', 'aud-bg'];
  const partes = v => String(v || '').split(/[,;]/).map(x => x.trim()).filter(Boolean);

  function indice(S) {
    const L = [], ya = new Set(), add = o => { if (!o.ref || ya.has(o.ref)) return; ya.add(o.ref); L.push(o); };
    FIJAS.forEach(([k, ref, t, c, v]) => { if (S[k] && typeof S[k] === 'object' && (k !== 'disc' || Object.keys(S[k].items || {}).length)) add({ ref, t, c, go: { v }, est: k === 'mat' ? (window.MonterrosoAudMat && window.MonterrosoAudMat.aprobada(S) ? 'Aprobada' : 'Sin aprobar') : estado(S[k]) }); });
    let X = []; try { X = CEN() && S.balanza && (S.balanza.rows || []).length ? CEN().cuentas(S) : []; } catch (x) { X = []; }
    [...new Set(X.map(x => x.letra).filter(Boolean))].forEach(k => add({ ref: k, t: 'Sumaria ' + k + (LETN[k] ? ' · ' + LETN[k] : ''), c: '03', go: { v: 'aud-bg', letra: k }, est: estado(((S.cent && S.cent.sum) || {})[k] || { firmas: {} }) }));
    Object.keys(S.ana || {}).forEach(k => { const x = S.ana[k]; if (x) add({ ref: k, t: 'Analítica de la cuenta ' + k, c: '03', go: { v: 'aud-bg' }, est: estado(x) }); });
    Object.values(S.cedulas || {}).forEach(c => { if (!c || !c.ref) return; const [cp, v] = cedV(c); add({ ref: c.ref, t: c.titulo || c.ref, c: cp, go: c.tipo === 'lista' ? { v, ref: c.ref } : { v }, est: estado(c) }); });
    const OL = ['A', 'B', 'C', 'D', 'E', 'F', 'AA', 'BB', 'CC', 'DD', 'EE', '10', '20', '30'], rk = r => { const i = OL.indexOf(String(r)); return i < 0 ? 99 : i; };
    return L.sort((x, y) => x.c.localeCompare(y.c) || rk(x.ref) - rk(y.ref) || String(x.ref).localeCompare(String(y.ref), 'es', { numeric: true }));
  }
  function usos(S) {
    const U = {}, add = (r, donde) => { (U[r] = U[r] || []).push(donde); };
    (S.proc || []).forEach(p => (p.refs || []).forEach(r => { const x = String(r).trim(); if (x) add(x, 'Programa · ' + String(p.texto || '').slice(0, 60)); }));
    (S.docs || []).forEach(d => (d.refs || []).forEach(r => { const x = String(r).trim(); if (x) add(x, 'Requerimientos · ' + (d.nombre || '')); }));
    Object.values(S.cedulas || {}).forEach(c => (c.secciones || []).forEach(s => (s.items || []).forEach(it => partes(it.ref).forEach(r => add(r, (c.ref || '') + ' · ' + String(it.t || '').slice(0, 50))))));
    (S.hallazgos || []).forEach(h => partes(h.ref).forEach(r => add(r, 'Hallazgo ' + (h.n || '') + ' · ' + String(h.titulo || '').slice(0, 50))));
    return U;
  }
  function reemplazar(S, viejo, nuevo) {
    let n = 0; const cambia = arr => arr.map(x => String(x).trim()).flatMap(x => x === viejo ? (n++, nuevo ? [nuevo] : []) : [x]);
    (S.proc || []).forEach(p => { if (p.refs) p.refs = [...new Set(cambia(p.refs))]; });
    (S.docs || []).forEach(d => { if (d.refs) d.refs = [...new Set(cambia(d.refs))]; });
    Object.values(S.cedulas || {}).forEach(c => (c.secciones || []).forEach(s => (s.items || []).forEach(it => { if (it.ref && partes(it.ref).includes(viejo)) it.ref = [...new Set(cambia(partes(it.ref)))].join(', '); })));
    (S.hallazgos || []).forEach(h => { if (h.ref && partes(h.ref).includes(viejo)) h.ref = [...new Set(cambia(partes(h.ref)))].join(', '); });
    return n;
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (!Z.a || Z.a.id !== a.id) { Z.q = ''; Z.arr = {}; }
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} };
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop; fn(); se.scrollTop = y; };

  async function pintar(cn) {
    const T = 'Referencias';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">05</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre Mis auditorías para escoger la que vas a trabajar">Ir a Mis auditorías</button></div></section></div>`; return; }
    dibujar(cn);
  }
  const kpi = (l, v, s, cls) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b class="${cls || ''}">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  function dibujar(cn) {
    const S = Z.S, ed = E().puedeEditar(Z.a), I = indice(S), U = usos(S), val = new Set(I.map(x => x.ref).concat(Object.keys(RESERVADAS))), rotas = Object.keys(U).filter(r => !val.has(r)).sort();
    Z.I = I; Z.rotas = rotas; Z.U = U;
    const top = `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">P/T · ${esc(Z.a.entidad)} ${esc(Z.a.anio)}</span><h2>Referencias de los papeles de trabajo</h2><p>El índice de papeles por carpeta y las referencias que no existen.</p></div><div class="aud-heroe-b">${ed ? '<button type="button" class="aud-btn aud-oro" data-rf-pdf title="Saca el índice de papeles en PDF y lo guarda en 06.4 Archivo final">Sacar el índice (PDF)</button>' : ''}</div></section>`;
    const kp = `<div class="aud-kpis">${kpi('Papeles', String(I.length), (n => n === 1 ? 'Uno autorizado' : n + ' autorizados')(I.filter(x => x.est === 'Autorizada' || x.est === 'Aprobada').length))}${kpi('Referencias usadas', String(Object.keys(U).length), Object.values(U).reduce((s, x) => s + x.length, 0) + ' veces')}${kpi('Rotas', String(rotas.length), rotas.length ? 'Apuntan a algo que no existe' : 'Ninguna', rotas.length ? 'aud-ce-mal' : 'aud-ce-ok')}</div>`;
    const opts = I.map(x => `<option value="${esc(x.ref)}">${esc(x.ref)} · ${esc(x.t.slice(0, 50))}</option>`).join('');
    const rot = rotas.length ? `<section class="aud-card"><h3>Apuntan a algo que no existe (${rotas.length})</h3><div class="aud-rf-rs">${rotas.map(r => `<div class="aud-rf-r"><span><b>${esc(r)}</b><small>${esc(U[r].slice(0, 3).join(' · '))}${U[r].length > 3 ? ' y ' + (U[r].length - 3) + ' más' : ''}</small></span>${ed ? `<div class="aud-rf-acc"><label class="erp-campo"><span>Cambiar por</span><select data-rf-sel="${esc(r)}"><option value="">— escoge —</option>${opts}</select></label><div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-rf-camb="${esc(r)}" title="Cambia ${esc(r)} por la referencia escogida en todos los lugares donde se usa">Cambiar</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-rf-quit="${esc(r)}" title="Quita ${esc(r)} de todos los lugares donde se usa">Quitar de todos lados</button></div></div>` : ''}</div>`).join('')}</div></section>` : '';
    const V = I.filter(x => !Z.q || nrm(x.ref + ' ' + x.t).includes(nrm(Z.q)));
    const grupo = ([c, t]) => { const G = V.filter(x => x.c === c); return G.length ? `<h4 class="aud-rf-h">${c} · ${esc(t)}</h4>${G.map(x => `<div class="aud-rf-i"><span class="aud-rf-ref">${esc(x.ref)}</span><span><b>${esc(x.t)}</b><small>${esc(x.est || '—')}${U[x.ref] ? ' · usada ' + U[x.ref].length + (U[x.ref].length === 1 ? ' vez' : ' veces') : ''}</small></span><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-rf-ir="${esc(x.ref)}" title="Abre el papel ${esc(x.ref)}">Abrir</button></div>`).join('')}` : ''; };
    const idx = `<section class="aud-card"><h3>Índice de papeles (${I.length})</h3>${I.length > 12 ? `<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-rf-q placeholder="Referencia o nombre" value="${esc(Z.q)}"></label><small>${Z.q ? V.length + ' de ' + I.length : ''}</small></div>` : ''}<div class="aud-rf-is">${CARP.map(grupo).join('') || '<p class="m-texto-suave">Todavía no hay papeles en esta auditoría.</p>'}</div></section>`;
    cn.innerHTML = A.encabezado('AuditOS', 'Referencias') + `<div class="aud-app aud-im aud-rf">${top}${kp}${rot}${idx}${ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
  }
  function irA(g) {
    if (g.ref) { const G = window.MonterrosoAudGen; if (G && G._Z) { G._Z.a = Z.a; G._Z.ref = g.ref; } }
    if (g.letra) { const K = CEN(); if (K && K._Z) { K._Z.a = Z.a; K._Z.letra = g.letra; K._Z.cta = null; } }
    A.ir(g.v);
  }
  function htmlPdf() {
    const a = Z.a, I = Z.I || indice(Z.S);
    return `<div class="m-doc aud-mt-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>ÍNDICE DE PAPELES DE TRABAJO</h1><p>${esc(a.entidad)} · auditoría del año ${esc(a.anio)} · al ${esc(fdl(A.hoyISO()))}</p></div></header>${CARP.map(([c, t]) => { const G = I.filter(x => x.c === c); return G.length ? `<h2>${c} · ${esc(t)}</h2><table><tbody>${G.map(x => `<tr><td style="width:90px"><b>${esc(x.ref)}</b></td><td>${esc(x.t)}</td><td style="width:90px">${esc(x.est || '')}</td></tr>`).join('')}</tbody></table>` : ''; }).join('')}<p class="aud-mt-pie">Auditores & Consultores MONTERROSO</p></div>`;
  }
  async function aPdf(html) {
    if (!window.html2canvas) await A.cargarScript('/app/lib/pdf-salida/html2canvas.min.js');
    if (!(window.jspdf && window.jspdf.jsPDF)) await A.cargarScript('/app/lib/pdf-salida/jspdf.umd.min.js');
    const caja = document.createElement('div'); caja.className = 'aud-mt-fuera'; caja.innerHTML = html; document.body.appendChild(caja);
    try { await Promise.all([...caja.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
      const doc = caja.firstElementChild, top0 = doc.getBoundingClientRect().top, docH = doc.offsetHeight, docW = doc.offsetWidth, marcas = [...new Set([...doc.querySelectorAll('tr, h2, p')].map(x => Math.round(x.getBoundingClientRect().top - top0)))].sort((x, y) => x - y);
      const cv = await window.html2canvas(doc, { scale: 2, backgroundColor: '#ffffff', logging: false }), pdf = new window.jspdf.jsPDF({ unit: 'in', format: 'letter' }), W = 8.5, Hh = 11, M = 0.5, alto = cv.height * W / cv.width, k = cv.height / docH, p1 = docW * Hh / W, pN = docW * (Hh - 2 * M) / W;
      if (alto <= Hh) pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, W, alto);
      else { const cortes = [0], cap = () => cortes.length === 1 ? p1 - M * docW / W : pN; let ini = 0; while (docH - ini > cap()) { const lim = ini + cap(), x = marcas.filter(m => m > ini + 40 && m <= lim).pop() || Math.floor(lim); cortes.push(x); ini = x; } cortes.push(docH);
        for (let i = 0; i < cortes.length - 1; i++) { const y = Math.round(cortes[i] * k), hh = Math.round((cortes[i + 1] - cortes[i]) * k); if (hh <= 0) continue; const c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = hh; c2.getContext('2d').drawImage(cv, 0, y, cv.width, hh, 0, 0, cv.width, hh); if (i) pdf.addPage('letter'); pdf.addImage(c2.toDataURL('image/jpeg', 0.92), 'JPEG', 0, i ? M : 0, W, hh * W / cv.width); } }
      return pdf.output('blob'); }
    finally { caja.remove(); }
  }
  const corto = a => { const cl = A.cliDe(a.cliente_id), s = (cl && (cl.nombre_simplificado || A.nombreCli(cl))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); return (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); };
  async function guardarPdf() {
    const a = Z.a; if (!a.carpeta && !A.DEMO) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    try { const d = new Date(), nombre = `Indice de papeles ${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.pdf`, file = new File([await aPdf(htmlPdf())], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return; }
      const sub = a.carpeta.v === 2 ? D64 : 'Papeles de trabajo', r = await A.subirAud(a.carpeta, sub, nombre, file); if (r) A.aviso('Guardado en ' + sub.split('/').pop() + ': ' + r.nombre, 8000);
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
  }
  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-rf'), redib = () => quieto(cn, () => dibujar(cn));
    raiz.addEventListener('input', ev => { if ('rfQ' in ev.target.dataset) { Z.q = ev.target.value; const p = ev.target.selectionStart; redib(); const n = cn.querySelector('[data-rf-q]'); if (n) { n.focus(); n.setSelectionRange(p, p); } } });
    raiz.addEventListener('click', async ev => {
      const b = ev.target.closest('button'); if (!b || !raiz.contains(b)) return; const ds = b.dataset;
      if (ds.rfIr) { const x = (Z.I || []).find(z => z.ref === ds.rfIr); if (x) irA(x.go); return; }
      if ('rfPdf' in ds) { b.disabled = true; await guardarPdf(); if (b.isConnected) b.disabled = false; return; }
      if (ds.rfCamb) { const r = ds.rfCamb, s = raiz.querySelector(`[data-rf-sel="${CSS.escape(r)}"]`), nuevo = s && s.value; if (!nuevo) { A.aviso('Escoge por cuál referencia se cambia.'); return; } const n = (Z.U[r] || []).length; A.confirmar(`¿Cambiar ${r} por ${nuevo}?`, `Se cambia en ${n === 1 ? 'un lugar' : n + ' lugares'}: ${(Z.U[r] || []).slice(0, 3).join(' · ')}${n > 3 ? ' y más' : ''}.`, 'Cambiar', async () => { const k = reemplazar(Z.S, r, nuevo); if (await enCola()) { A.aviso(`${r} cambiada por ${nuevo} en ${k === 1 ? 'un lugar' : k + ' lugares'}.`); redib(); } }); return; }
      if (ds.rfQuit) { const r = ds.rfQuit, n = (Z.U[r] || []).length; A.confirmar(`¿Quitar ${r} de todos lados?`, `Se quita en ${n === 1 ? 'un lugar' : n + ' lugares'}: ${(Z.U[r] || []).slice(0, 3).join(' · ')}${n > 3 ? ' y más' : ''}.`, 'Quitar', async () => { const k = reemplazar(Z.S, r, ''); if (await enCola()) { A.aviso(`${r} quitada de ${k === 1 ? 'un lugar' : k + ' lugares'}.`); redib(); } }); }
    });
  }
  function iniciar(api) { A = api; }
  return { iniciar, pintar, _Z: Z };
})();
