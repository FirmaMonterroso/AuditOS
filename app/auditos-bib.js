window.MonterrosoAudBib = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, tm: null, cola: null, cat: null, lib: null, ix: null, vista: 'aud-biblioteca', tab: 'prog', ab: null, L: null, Lk: '', filas: 250, lq: '', lf: { m: '', f: '', a: '', o: '', t: '', uso: false }, ln: 60, tpl: new Map(), sub: {}, pend: null, pasoAb: {} };
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc;
  const XL = () => window.MonterrosoAudXL;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); if (m) return `${m[3]}/${m[2]}/${m[1]}`; const d = new Date(f || ''); return isNaN(d) ? '' : `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`; };
  const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const largo = d => `${d.getDate()} de ${MES[d.getMonth()]} de ${d.getFullYear()}`;
  const FIRMAS = [['elaboro', 'Elaboró'], ['reviso', 'Revisó'], ['autorizo', 'Autorizó']];
  const FIRMA = 'Auditores & Consultores MONTERROSO';
  const TAB_C = { prog: 'Programas', cuest: 'Fichas', riesgo: 'Riesgos', ti: 'TI', hojas: 'Hojas', word: 'Redacción' };
  const TABS = [['prog', 'Programas por rubro'], ['listas', 'Listas NIA'], ['cuest', 'Fichas y agendas'], ['riesgo', 'Riesgos y evaluación'], ['ti', 'Auditoría de TI'], ['hojas', 'Hojas de cálculo'], ['word', 'Plantillas de redacción']];
  const TIT = { 'aud-biblioteca': 'Programas y papeles', 'aud-libd': 'Formatos y plantillas', 'aud-bibcli': 'Programas y papeles', 'aud-libcli': 'Formatos y plantillas' };
  const dentro = () => Z.vista === 'aud-bibcli' || Z.vista === 'aud-libcli';
  const esForm = () => Z.vista === 'aud-libd' || Z.vista === 'aud-libcli';
  const EXT = { xlsx: 'Excel', xls: 'Excel', docx: 'Word', doc: 'Word', pdf: 'PDF', zip: 'ZIP', gdoc: 'Doc', gsheet: 'Hoja', ppt: 'PowerPoint', pptx: 'PowerPoint' };
  const SUBS = ['02 Planificacion/02.1 Conocimiento de la entidad', '02 Planificacion/02.4 Riesgos y control interno', '02 Planificacion/02.5 Estrategia y plan de auditoria', '02 Planificacion/02.6 Cronograma horas y requerimientos', '03 Ejecucion y papeles de trabajo/03.0 Centralizadora y balanza', '03 Ejecucion y papeles de trabajo/03.1 Activo', '03 Ejecucion y papeles de trabajo/03.2 Pasivo', '03 Ejecucion y papeles de trabajo/03.3 Patrimonio', '03 Ejecucion y papeles de trabajo/03.4 Estado de resultados', '03 Ejecucion y papeles de trabajo/03.5 Cumplimiento y confirmaciones', '04 Revision y conclusion/04.3 Hechos posteriores y negocio en marcha', '04 Revision y conclusion/04.4 Carta de representacion', '04 Revision y conclusion/04.5 Revision y control de calidad', '05 Informes y entregables/05.1 Borradores', '05 Informes y entregables/05.4 Carta a la gerencia', '06 Administracion y cierre/06.1 Correspondencia y minutas'];
  const subTxt = s => s.split('/').pop().replace('auditoria', 'auditoría').replace('Planificacion', 'Planificación').replace('Revision', 'Revisión').replace('representacion', 'representación');

  const yo = () => String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
  const ed = () => !!(Z.a && E().puedeEditar(Z.a));
  const ceds = S => { S.cedulas = S.cedulas || {}; return S.cedulas; };
  const reds = S => { S.redaccion = S.redaccion || []; return S.redaccion; };
  const PG = () => window.MonterrosoAudProg;
  const QQ = S => { const q = S.quitados = S.quitados || {}; q.prog = q.prog || {}; q.proc = q.proc || []; q.ced = q.ced || {}; q.red = q.red || []; return q; };
  const marcaQ = m => ({ en: new Date().toISOString(), por: A.iniciales(), motivo: String(m || '').trim() });
  const txtQ = x => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(x && x.en || '')); return x ? `Quitado${m ? ` el ${m[3]}/${m[2]}/${m[1]}` : ''}${x.por ? ' por ' + x.por : ''}${x.motivo ? ' · ' + x.motivo : ' · sin motivo'}` : ''; };
  const qCed = ref => Z.S ? QQ(Z.S).ced[ref] : null;
  function meterCedS(S, ref) { const q = QQ(S), x = q.ced[ref]; if (!x) return false; if (ceds(S)[ref]) { A.aviso(`Ya hay otro papel ${ref} en la auditoría: quítalo primero para meter el que estaba.`, 8000); return false; } ceds(S)[ref] = x.c; delete q.ced[ref]; return true; }
  function meterDocS(S, id) { const q = QQ(S), j = q.red.findIndex(x => x.d && x.d.id === id); if (j < 0) return false; reds(S).push(q.red.splice(j, 1)[0].d); return true; }
  const meterCed = ref => meterCedS(Z.S, ref), meterDoc = id => meterDocS(Z.S, id);
  const firmaDe = (c, k) => { const f = c && c.firmas && c.firmas[k]; if (!f) return null; if (f.nombre) return f; return { nombre: 'Firmado en AuditOS', en: f.f || '', deAuditOS: true }; };
  const cerrada = c => !!firmaDe(c, 'autorizo');
  const CAMPOS = [['entidad', 'Entidad'], ['nit', 'NIT'], ['direccion', 'Dirección'], ['representante', 'Representante legal'], ['cierre', 'Fecha de cierre'], ['cierrel', 'Cierre en letras'],['periodo', 'Período'], ['ejercicio', 'Año'], ['socio', 'Socio a cargo'], ['encargado', 'Encargado del trabajo'], ['destinatario', 'Destinatario'], ['ciudad', 'Ciudad'], ['hoy', 'Fecha de hoy'], ['marco', 'Marco contable'], ['firma', 'Firma de auditoría']];
  const BLOQUES = [['@hall', 'Hallazgos'], ['@tablahall', 'Tabla de hallazgos'], ['@docs', 'Documentos solicitados'], ['@ajustes', 'Ajustes aprobados'], ['@saldos', 'Saldos'], ['@ci', 'Control interno']];
  const SELLA = new Set(['gerencia', 'recom', 'requerimiento', 'informe', 'informe800', 'propuesta', 'ti_carta_inicio', 'ti_carta_cierre']);
  const SELLO_AQ = '<span class="aud-sello-aq" data-f="sello"></span>', MAXV = 30;
  const selloSrc = () => { const M = window.MonterrosoAuditos, h = M && M.selloImg ? M.selloImg() : '', m = /src="([^"]+)"/.exec(h || ''); return m ? m[1] : ''; };
  const campoHtml = (k, V) => k[0] === '@' ? `<div class="aud-f" data-f="${k}">${V[k]}</div>` : `<span class="aud-f" data-f="${k}">${V[k]}</span>`;
  function versionar(d, motivo, nombre) { d.vers = d.vers || []; const n = (d.vers[0] ? d.vers[0].n : 0) + 1; d.vers.unshift({ n, en: new Date().toISOString(), por: A.iniciales(), motivo, nombre: nombre || '', titulo: d.titulo, html: d.html }); if (d.vers.length > MAXV) d.vers.length = MAXV; }
  function refrescar(d) {
    if (!d || d.html == null || cerrada(d)) return false;
    const V = valores(), t = document.createElement('template'); t.innerHTML = d.html; let cambio = false;
    t.content.querySelectorAll('.aud-f[data-f]').forEach(el => { const k = el.dataset.f; if (V[k] == null) return; const tmp = el.cloneNode(false); tmp.innerHTML = V[k]; if (tmp.innerHTML !== el.innerHTML) { el.innerHTML = tmp.innerHTML; cambio = true; } });
    if (cambio) d.html = limpiar(t.innerHTML);
    return cambio;
  }
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop; fn(); se.scrollTop = y; };
  const arriba = cn => { const h = cn.querySelector('.aud-bb'); if (h) h.scrollIntoView({ block: 'start' }); };
  const dis = (on, t) => on ? '' : `disabled title="${esc(t || 'Abre una auditoría en «Mis auditorías» para agregarlo')}"`;

  async function json(u) { const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) throw new Error('no se pudo leer ' + u.split('/').pop()); return r.json(); }
  async function catalogo() {
    if (Z.cat) return Z.cat;
    const P = window.MonterrosoAudProg, G = window.MonterrosoAudGen;
    const [bib, prog, lis, ci, ev] = await Promise.all([json('/app/auditos-datos/bib.json'), P && P.programas ? P.programas() : json('/app/auditos-datos/prog.json'), G && G.listas ? G.listas() : json('/app/auditos-datos/listas.json'), json('/app/auditos-datos/ci.json'), json('/app/auditos-datos/eval.json')]);
    Z.cat = Object.assign({ prog, lis, mat: ci.matrices || {}, ev }, bib); return Z.cat;
  }
  async function libreria() {
    if (Z.lib) return Z.lib;
    const L = await json('/app/auditos-datos/lib.json');
    Z.ix = L.lib.map(e => { const f = (e.f >= 0 ? L.fe[e.f] : '') + ' ' + (e.fi >= 0 && e.m.includes('I') ? L.fi[e.fi] : ''); return { e, s: nrm([e.c, e.t, L.area[e.a] || e.a, f, e.n, e.o, e.e, e.m.split('').map(x => L.mod[x]).join(' ')].join(' ')), t: nrm(e.t), c: nrm(e.c) }; });
    Z.lib = L; return L;
  }
  async function motor() { if (!XL()) await A.cargarScript('/app/auditos-datos/bib-motor.js'); }
  async function plantilla(k) {
    if (Z.tpl.has(k)) return Z.tpl.get(k);
    const r = await fetch(`/app/auditos-datos/plantillas/${encodeURIComponent(k)}.json.gz`); if (!r.ok) throw new Error('esa plantilla no está en este equipo');
    let t; try { t = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).text(); } catch (x) { throw new Error('este navegador no abre las plantillas: actualízalo'); }
    const P = JSON.parse(t); if (Z.tpl.size > 4) Z.tpl.delete(Z.tpl.keys().next().value); Z.tpl.set(k, P); return P;
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (!Z.a || Z.a.id !== a.id) { Z.L = null; Z.Lk = ''; }
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} }; ceds(Z.S); reds(Z.S);
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { clearTimeout(Z.tm); Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };
  const despues = () => { clearTimeout(Z.tm); Z.tm = setTimeout(enCola, 700); };

  async function pintar(cn, id) {
    Z.vista = id; const T = TIT[id] || 'Biblioteca';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = dentro() ? E().activa() : null; await Promise.all([esForm() ? libreria() : catalogo(), a ? cargar(a) : null]); if (!a) { Z.a = null; Z.S = null; } }
    catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (abierto() && abierto().tipo === 'ced') { try { await Promise.all([catalogo(), motor()]); } catch (x) { } }
    dibujar(cn);
    const pd = Z.pend; Z.pend = null;
    if (pd && a && Z.a && Z.a.id === pd.aud && ed()) { if (pd.hoja) { try { await Promise.all([catalogo(), motor()]); await crearHoja(cn, pd.hoja); } catch (x) { A.aviso('No se pudo crear la hoja: ' + (x.message || x), 8000); } if (Z.ab) { Z.ab.desde = pd.desde; dibujar(cn); } } else { if (!Z.lib) await libreria(); await abrirNativa(cn, pd.k, pd.i, pd.desde); } }
  }
  const abierto = () => { const x = Z.ab; if (!x || x.vista !== Z.vista || !Z.a || x.aud !== Z.a.id) return null; if (x.tipo === 'ced' && !ceds(Z.S)[x.ref]) return null; if (x.tipo === 'doc' && !reds(Z.S).find(d => d.id === x.ref)) return null; return x; };
  function dibujar(cn) {
    const ab = abierto(), c = ab && ab.tipo === 'ced' ? ceds(Z.S)[ab.ref] : null, d = ab && ab.tipo === 'doc' ? reds(Z.S).find(x => x.id === ab.ref) : null;
    if (d) { const sv = selloSrc(); if (sv) document.documentElement.style.setProperty('--aud-sello-img', `url("${sv}")`); if (ed() && refrescar(d)) { d.mod = new Date().toISOString(); despues(); } }
    const h = c ? (c.tipo === 'form' ? htmlForm(c) : htmlLibro(c)) : d ? htmlDoc(d) : esForm() ? htmlFormatos() : htmlProgramas();
    cn.innerHTML = A.encabezado('AuditOS', TIT[Z.vista]) + `<div class="aud-app aud-bb">${h}${Z.a && !ed() ? '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>' : ''}</div>`;
    enlazar(cn);
    if (c && c.tipo === 'libro') llenarLibro(cn, c);
  }
  function abrirEn(cn, tipo, ref, desde) { Z.ab = { vista: Z.vista, tipo, ref, aud: Z.a.id, desde }; Z.filas = 250; dibujar(cn); arriba(cn); }

  const heroe = (eti, t, p) => `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">${eti}</span><h2>${t}</h2><p>${p}</p></div>${Z.a ? '' : '<div class="aud-heroe-b"><button type="button" class="m-btn m-btn-secundario" data-aud-ir="aud-clientes" title="Va a Clientes: entra al cliente y abre «Biblioteca» en su menú para agregarle lo que vas a usar">Ir a Clientes</button></div>'}</section>`;
  const etiAud = () => Z.a ? `Biblioteca · ${esc(Z.a.entidad)} · Ejercicio ${esc(Z.a.anio)}` : 'Biblioteca de la firma · solo consulta';
  const SOLO_VER = ' Aquí solo se consulta. Para agregar algo a una auditoría, entra al cliente y abre «Biblioteca» en su menú.';
  const aQuien = () => Z.a ? ` Lo que agregues aquí va solo a ${esc(Z.a.entidad)}, ejercicio ${esc(Z.a.anio)}.` : SOLO_VER;
  const buscador = (k, ph, n) => n > 12 ? `<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-bb-q="${k}" placeholder="${esc(ph)}" value="" autocomplete="off"></label><small data-bb-qn="${k}"></small></div>` : '';
  const fila = (k, nom, sub, est, btns, mas) => `<div class="aud-ci-ar aud-bb-r" data-bb-k="${esc(nrm(k))}"><div class="aud-ci-arn"><b>${nom}</b><small>${sub}</small>${mas || ''}</div><div class="aud-ci-are">${est || ''}</div><div class="aud-bb-acc">${Z.a ? btns : ''}</div></div>`;
  const verProg = p => `<details class="aud-bb-ver"><summary title="Muestra sus secciones y procedimientos, sin agregarlo a nada">Ver sus procedimientos</summary>${p.s.map(x => `<div class="aud-bb-vs"><b>${esc(x.t)}</b><ol>${x.p.map(q => `<li>${esc(q[0])}</li>`).join('')}</ol></div>`).join('')}</details>`;
  const ok = t => `<span class="aud-ci-ok">✓ ${t}</span>`, niv = t => `<span class="aud-ci-niv">${t}</span>`;
  const bt = (attr, t, tip, extra) => `<button type="button" class="m-btn m-btn-secundario m-btn-sm" ${attr} title="${esc(tip)}" ${extra || ''}>${t}</button>`;

  function misPapeles() {
    if (!Z.a) return [];
    const S = Z.S, out = [];
    Object.values(ceds(S)).forEach(c => { if (c && (c.tipo === 'libro' || c.tipo === 'form')) out.push({ tipo: 'ced', ref: c.ref, t: c.titulo || c.ref, cl: c.tipo === 'form' ? 'Formato de TI' : c.bib && c.bib.hoja ? 'Hoja de cálculo' : 'Libro de trabajo', ok: cerrada(c), ord: c.ref }); });
    reds(S).forEach(d => out.push({ tipo: 'doc', ref: d.id, t: d.titulo || 'Documento', cl: 'Documento', ok: cerrada(d), ord: 'zz' + (d.creado || '') }));
    return out.sort((x, y) => String(x.ord).localeCompare(String(y.ord), 'es', { numeric: true }));
  }
  function papQuitados() {
    if (!Z.a) return [];
    const q = QQ(Z.S), out = [];
    Object.entries(q.ced).forEach(([ref, x]) => { const c = x.c || {}; out.push({ tipo: 'ced', ref, t: c.titulo || ref, cl: c.tipo === 'form' ? 'Formato de TI' : c.bib && c.bib.hoja ? 'Hoja de cálculo' : 'Libro de trabajo', q: x, ord: ref }); });
    q.red.forEach(x => { const d = x.d || {}; out.push({ tipo: 'doc', ref: d.id, t: d.titulo || 'Documento', cl: 'Documento', q: x, ord: 'zz' + (d.creado || '') }); });
    return out.sort((x, y) => String(x.ord).localeCompare(String(y.ord), 'es', { numeric: true }));
  }
  function htmlMios() {
    const M = misPapeles(), Q = papQuitados(); if (!M.length && !Q.length) return '';
    const d0 = dis(ed(), 'No puedes cambiar esta auditoría'), n = M.length + Q.length;
    const filas = M.map(x => fila(x.ref + ' ' + x.t + ' ' + x.cl, `${x.tipo === 'ced' ? esc(x.ref) + ' · ' : ''}${esc(x.t)}`, esc(x.cl), x.ok ? ok('autorizado') : niv('En proceso'), bt(`data-bb-ab="${x.tipo}|${esc(x.ref)}"`, 'Abrir', 'Abre este papel para trabajarlo')))
      .concat(Q.map(x => fila(x.ref + ' ' + x.t + ' ' + x.cl + ' quitado', `${x.tipo === 'ced' ? esc(x.ref) + ' · ' : ''}${esc(x.t)}`, esc(x.cl), niv('Quitado'), bt(`data-bb-qin="${x.tipo}|${esc(x.ref)}"`, 'Meterla igual', 'Lo regresa a la auditoría tal como estaba, con lo que ya se había trabajado', d0), `<small class="aud-bb-qm">${esc(txtQ(x.q))}</small>`)));
    return `<section class="aud-card"><h3>En esta auditoría · ${M.length}${Q.length ? ` <small class="aud-bb-qn">· ${Q.length} ${Q.length === 1 ? 'quitado' : 'quitados'}</small>` : ''}</h3>${buscador('mios', 'Referencia, nombre o tipo', n)}<div class="aud-ci-ars" data-bb-lista="mios">${filas.join('')}</div></section>`;
  }
  function htmlProgramas() {
    const C = Z.cat, np = Object.values(C.prog).reduce((t, p) => t + p.s.reduce((x, s) => x + s.p.length, 0), 0);
    const p = `${Object.keys(C.prog).length} programas por rubro (${np} procedimientos), ${Object.keys(C.lis).length} listas NIA, ${Object.keys(C.cuest).length} fichas y agendas, ${Object.keys(C.mat).length} matrices de riesgo, ${Object.keys(C.ti).length} formatos de TI, ${Object.keys(C.hojas).length} hojas de cálculo y ${Object.keys(C.plant).length} plantillas de redacción.`;
    return heroe(etiAud(), 'Programas y papeles', p + aQuien())
      + htmlMios()
      + `<section class="aud-card"><nav class="erp-procesos aud-bb-tabs" role="tablist" aria-label="Tipo de papel">${TABS.map(([k, t]) => `<button type="button" role="tab" data-bb-tab="${k}" aria-pressed="${Z.tab === k}" aria-selected="${Z.tab === k}" title="Ver ${esc(t.toLowerCase())}">${TAB_C[k] || t}</button>`).join('')}</nav><div data-bb-cuerpo>${htmlTab()}</div></section>`;
  }
  function htmlTab() {
    const C = Z.cat, S = Z.S, hay = !!Z.a, e = ed(), d0 = dis(hay && e, hay ? 'No puedes cambiar esta auditoría' : '');
    const c = k => hay && ceds(S)[k];
    const nHojas = key => hay ? Object.values(ceds(S)).filter(x => x && x.tipo === 'libro' && x.bib && x.bib.hoja === key).length : 0;
    const nDocs = key => hay ? reds(S).filter(x => x.plantilla === key).length : 0;
    let L = [], k0 = Z.tab, ph = 'Código o nombre';
    if (k0 === 'prog') {
      L = Object.entries(C.prog).map(([k, p]) => { const n = p.s.reduce((t, s) => t + s.p.length, 0), ya = hay && (S.secciones || []).some(s => s.kit === k), qx = hay && !ya && QQ(S).prog[k];
        if (qx) return fila(k + ' ' + p.n + ' quitado ' + (p.x || []).join(' '), `${esc(k)} · ${esc(p.n)}`, `${p.s.length} secciones · ${n} procedimientos${(p.x || []).length ? ' · Apoyo: ' + esc(p.x.join(' · ')) : ''}`, niv('Quitado'), bt(`data-bb-kin="${esc(k)}"`, 'Meterla igual', `Lo regresa a la auditoría tal como estaba: ${qx.proc.length} procedimientos con lo que ya se trabajó`, d0), `<small class="aud-bb-qm">${esc(txtQ(qx))}</small>` + verProg(p));
        return fila(k + ' ' + p.n + ' ' + (p.x || []).join(' '), `${esc(k)} · ${esc(p.n)}`, `${p.s.length} secciones · ${n} procedimientos${(p.x || []).length ? ' · Apoyo: ' + esc(p.x.join(' · ')) : ''}`, ya ? ok('Ya está') : '', ya ? bt('data-aud-ir="aud-programa"', 'Abrir', 'Abre 02.5 Programa de auditoría') + bt(`data-bb-pdel="${esc(k)}"`, 'Quitar', 'Quita este programa de la auditoría de ' + (Z.a ? Z.a.entidad : '') + ' sin borrarlo; queda como «Quitado» y regresa con «Meterla igual»', d0) : bt(`data-bb-prog="${esc(k)}"`, 'Agregar', 'Agrega sus procedimientos al programa de la auditoría de ' + (Z.a ? Z.a.entidad + ' ' + Z.a.anio : '') + ', sin responder y con sus aseveraciones', d0), verProg(p)); });
    } else if (k0 === 'listas') {
      L = Object.entries(C.lis).map(([k, l]) => { const n = l.s.reduce((t, s) => t + s.r.filter(r => r[1] >= 0).length, 0), x = c(k);
        return fila(k + ' ' + l.n, `${esc(k)} · ${esc(l.n.replace(/^(NIA \d+|FIN-\d+) · /, ''))}`, `${n} requisitos`, x ? (cerrada(x) ? ok('autorizada') : niv('creada')) : '', x ? bt(`data-bb-lista="${esc(k)}"`, 'Abrir', 'Abre la lista en Papeles generales') : bt(`data-bb-lista="${esc(k)}"`, 'Crear', 'Crea la lista en esta auditoría y la abre en Papeles generales', d0)); });
    } else if (k0 === 'cuest') {
      L = Object.entries(C.cuest).map(([k, q]) => { const x = c(k); return fila(k + ' ' + q.n, esc(q.n), `${q.nq} preguntas · ${q.f ? 'Ficha' : 'Agenda'}`, x ? (cerrada(x) ? ok('autorizada') : niv('creada')) : '', bt(`data-bb-cuest="${esc(k)}"`, x ? 'Abrir' : 'Crear', x ? 'Abre la ficha en 02.1 Conocimiento del cliente' : 'La crea al abrirla en 02.1 Conocimiento del cliente', x ? '' : d0)); });
    } else if (k0 === 'riesgo') {
      const ev = C.ev['PL-39'];
      L = [fila('PL-39 ' + ev.n, esc(ev.n), `${ev.bloques.reduce((t, b) => t + b.q.length, 0)} preguntas en ${ev.bloques.length} bloques · se trabaja antes de aceptar el cliente`, '', bt('data-aud-ir="aud-propuestas"', 'Ir a Propuestas', 'La evaluación del riesgo de aceptar se llena en 00.1 Propuesta'))]
        .concat(Object.entries(C.mat).map(([k, m]) => { const x = c(k); return fila(k + ' ' + m.n + ' ' + (m.area || ''), `${esc(k)} · ${esc(m.n.replace(/^\d+\s*·\s*/, ''))}`, `${(m.rows || []).length} riesgos con su control y su procedimiento${m.area ? ' · ' + esc(m.area) : ''}`, x ? (cerrada(x) ? ok('aprobada') : niv('creada')) : '', bt(`data-bb-matriz="${esc(k)}"`, x ? 'Abrir' : 'Crear', 'Abre la matriz en 02.4 Riesgos y control interno', x ? '' : d0)); }));
    } else if (k0 === 'ti') {
      const H = Object.entries(C.hojas).filter(([, h]) => /^T-12/.test(h.kit)), P = Object.entries(C.plant).filter(([k]) => /^ti_/.test(k));
      const qm = r => { const q = !c(r) && qCed(r); return q ? `<small class="aud-bb-qm">${esc(txtQ(q))}</small>` : ''; }, qb = r => bt(`data-bb-qin="ced|${esc(r)}"`, 'Meterla igual', 'Lo regresa a la auditoría tal como estaba, con lo que ya se había trabajado', d0);
      L = Object.entries(C.ti).map(([k, f]) => { const x = c(k), q = !x && qCed(k); return fila(k + ' ' + f.n, `${esc(k)} · ${esc(f.n)}`, esc(String(f.obj || '').slice(0, 140)) + (String(f.obj || '').length > 140 ? '…' : ''), x ? (cerrada(x) ? ok('autorizado') : niv('creado')) : q ? niv('Quitado') : '', x ? bt(`data-bb-ab="ced|${esc(k)}"`, 'Abrir', 'Abre este formato') : q ? qb(k) : bt(`data-bb-form="${esc(k)}"`, 'Crear papel', 'Crea este formato de TI en la auditoría', d0), qm(k)); })
        .concat(H.map(([k, h]) => { const x = c(h.kit), q = !x && qCed(h.kit); return fila(h.kit + ' ' + h.n, esc(h.n), 'Hoja de cálculo con fórmulas', x ? niv('creada') : q ? niv('Quitado') : '', x ? bt(`data-bb-ab="ced|${esc(h.kit)}"`, 'Abrir', 'Abre esta hoja') : q ? qb(h.kit) : bt(`data-bb-hoja="${esc(k)}"`, 'Crear hoja', 'Crea la hoja de cálculo en la auditoría', d0), qm(h.kit)); }))
        .concat(P.map(([k, p]) => fila(p.n, esc(p.n), esc(p.d || ''), nDocs(k) ? niv(nDocs(k) === 1 ? '1 creado' : nDocs(k) + ' creados') : '', bt(`data-bb-plant="${esc(k)}"`, 'Crear documento', 'Crea el documento con los datos de esta auditoría', d0))));
      ph = 'T-12, nombre o tema';
    } else if (k0 === 'hojas') {
      L = Object.entries(C.hojas).filter(([, h]) => !/^T-12/.test(h.kit)).map(([k, h]) => { const n = nHojas(k); return fila((h.kit || '') + ' ' + h.n + ' ' + h.d, `${h.kit ? esc(h.kit) + ' · ' : ''}${esc(h.n)}`, esc(h.d), n ? niv(n === 1 ? '1 creada' : n + ' creadas') : '', bt(`data-bb-hoja="${esc(k)}"`, n ? 'Crear otra' : 'Crear hoja', 'Crea la hoja de cálculo con sus fórmulas en la auditoría', d0)); });
      ph = 'Rubro, nombre o qué calcula';
    } else {
      L = Object.entries(C.plant).filter(([k]) => !/^ti_/.test(k)).map(([k, p]) => { const n = nDocs(k); return fila(p.n + ' ' + (p.d || ''), esc(p.n), esc(p.d || ''), n ? niv(n === 1 ? '1 creado' : n + ' creados') : '', bt(`data-bb-plant="${esc(k)}"`, n ? 'Crear otro' : 'Crear documento', 'Crea el documento con los datos de esta auditoría', d0)); });
      ph = 'Carta, informe, confirmación…';
    }
    return `${buscador('tab', ph, L.length)}<div class="aud-ci-ars" data-bb-lista="tab">${L.join('')}</div>`;
  }

  function buscarLib() {
    const q = Z.lq, F = Z.lf, tk = nrm(q).split(/[^a-z0-9\-\.]+/).filter(Boolean); let r = Z.ix;
    if (F.m) r = r.filter(x => x.e.m.includes(F.m));
    if (F.f !== '' && F.f != null) { const k = +F.f; r = r.filter(x => F.m === 'I' ? x.e.fi === k : x.e.f === k); }
    if (F.a) r = r.filter(x => x.e.a === F.a); if (F.o) r = r.filter(x => x.e.o === F.o); if (F.t) r = r.filter(x => x.e.e === F.t);
    if (F.uso) { const u = new Set(usos().map(x => x.k)); r = r.filter(x => u.has(x.e.k)); }
    if (tk.length) { r = r.filter(x => tk.every(t => x.s.includes(t))); const sc = x => { let p = 0; for (const t of tk) { if (x.c === t) p += 50; else if (x.c.startsWith(t)) p += 20; if (x.t.startsWith(t)) p += 10; else if (x.t.includes(t)) p += 4; } return p; }; r = r.map(x => ({ x, p: sc(x) })).sort((a, b) => b.p - a.p || a.x.e.k - b.x.e.k).map(o => o.x); }
    return r.map(x => x.e);
  }
  const usos = () => Z.a ? (Z.S.biblioUso || []) : [];
  const enUso = k => usos().some(x => x.k === k);
  const urlDrive = e => e.i ? `https://drive.google.com/file/d/${encodeURIComponent(e.i)}/view` : `https://drive.google.com/drive/search?q=${encodeURIComponent(e.t.replace(/^\d+\.\s*/, ''))}`;
  function htmlFormatos() {
    const L = Z.lib;
    return heroe(etiAud(), 'Formatos y plantillas', `${L.lib.length} plantillas del Drive de la firma: auditoría externa, auditoría interna, gestión del despacho, contabilidad e impuestos. Busca por código, nombre, NIA, rubro o fase.${aQuien()}`)
      + `<section class="aud-card aud-bb-lcab"><label class="erp-buscar-local aud-bb-lq"><span class="sr-only">Buscar plantilla</span><input type="search" data-bb-lq placeholder="Conciliación bancaria, BA-04, NIA 315, inventarios, nómina…" value="${esc(Z.lq)}" autocomplete="off"></label><div data-bb-lfil>${htmlFiltrosLib()}</div></section>
      <section class="aud-card" data-bb-lres>${htmlResLib()}</section>`;
  }
  function htmlFiltrosLib() {
    const L = Z.lib, F = Z.lf, fl = F.m === 'I' ? L.fi : L.fe, cnt = m => L.lib.filter(e => e.m.includes(m)).length;
    const sel = (k, lab, opts, v) => `<label class="erp-campo"><span>${lab}</span><select data-bb-lsel="${k}" title="Filtra por ${esc(lab.toLowerCase())}">${opts.map(([o, t]) => `<option value="${esc(o)}" ${String(v) === String(o) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
    const orig = [...new Set(L.lib.map(e => e.o))].sort(), tipos = [...new Set(L.lib.map(e => e.e).filter(Boolean))].sort(), nf = ['f', 'a', 'o', 't'].filter(k => F[k] !== '').length + (F.uso ? 1 : 0) + (F.m ? 1 : 0);
    return `<div class="erp-chips aud-bb-mods" role="group" aria-label="Módulo"><button type="button" class="m-chip" data-bb-lm="" aria-pressed="${F.m === ''}" title="Todas las plantillas">Todo (${L.lib.length})</button>${Object.entries(L.mod).map(([k, t]) => `<button type="button" class="m-chip" data-bb-lm="${k}" aria-pressed="${F.m === k}" title="Solo ${esc(t.toLowerCase())}">${esc(t)} (${cnt(k)})</button>`).join('')}</div>
      <div class="aud-bb-lsels">${sel('f', 'Fase', [['', 'Todas las fases'], ...fl.map((n, i) => [i, (i + 1) + '. ' + n])], F.f)}${sel('a', 'Rubro o área', [['', 'Todos'], ...Object.entries(L.area)], F.a)}${sel('o', 'Origen', [['', 'Todos'], ...orig.map(o => [o, o])], F.o)}${sel('t', 'Tipo de archivo', [['', 'Todos'], ...tipos.map(t => [t, EXT[t] ? EXT[t] + ' (' + t + ')' : t])], F.t)}</div>
      <div class="aud-acc">${Z.a ? `<button type="button" class="m-chip" data-bb-luso aria-pressed="${F.uso}" title="Solo las que marcaste «Usar en mi auditoría»">Las que uso (${usos().length})</button>` : ''}${nf ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-lquitar title="Quita el módulo, la fase, el rubro, el origen, el tipo y «Las que uso»">Quitar filtros</button>' : ''}</div>`;
  }
  function htmlResLib() {
    const r = buscarLib(), lim = Z.ln;
    return `<p class="m-texto-suave aud-bb-lcnt"><b>${r.length}</b> ${r.length === 1 ? 'plantilla' : 'plantillas'}${Z.lq.trim() ? ` para «${esc(Z.lq.trim())}»` : ''}</p>${r.length ? `<div class="aud-bb-ls">${r.slice(0, lim).map(filaLib).join('')}</div>` : '<p class="m-texto-suave">No hay plantillas con esos filtros: quita alguno o prueba con otra palabra.</p>'}${r.length > lim ? `<div class="aud-acc aud-bb-mas"><button type="button" class="m-btn m-btn-secundario" data-bb-lmas title="Muestra 60 plantillas más">Mostrar más (${r.length - lim} restantes)</button></div>` : ''}`;
  }
  function filaLib(e) {
    const L = Z.lib, nat = L.nat[e.k], hj = L.hoja[e.k], u = enUso(e.k), hay = !!Z.a, e2 = ed(), ex = EXT[e.e] || e.e;
    const fs = []; if (e.f >= 0 && e.m.includes('E')) fs.push(L.fe[e.f]); if (e.fi >= 0 && e.m.includes('I') && !e.m.includes('E')) fs.push(L.fi[e.fi]);
    const chips = [...e.m.split('').map(x => `<span class="aud-bb-ch m${x}">${esc(L.mod[x])}</span>`), ...fs.map(f => `<span class="aud-bb-ch">${esc(f)}</span>`), e.a && e.a !== 'general' ? `<span class="aud-bb-ch">${esc(L.area[e.a] || e.a)}</span>` : '', e.n && !fs.includes(e.n) ? `<span class="aud-bb-ch">${esc(e.n)}</span>` : '', ex ? `<span class="aud-bb-ch">${esc(ex)}</span>` : '', nat || hj ? '<span class="aud-bb-ch ok">Dentro de AuditOS · editable</span>' : e.nat === 1 || (e.c && Z.cat && (Z.cat.prog[e.c] || Z.cat.lis[e.c])) ? '<span class="aud-bb-ch ok">Integrada en AuditOS</span>' : e.nat === 0 ? '<span class="aud-bb-ch med">Integrada en parte</span>' : ''].join('');
    const d0 = dis(hay && e2, hay ? 'No puedes cambiar esta auditoría' : '');
    const rep = nat ? new Set(nat[1].map(p => p[0])).size < nat[1].length : false;
    const abrir = nat ? nat[1].map((p, i) => bt(`data-bb-nat="${e.k}|${i}"`, nat[1].length > 1 ? (rep ? `Abrir parte ${i + 1}` : 'Abrir: ' + esc(String(p[0]).slice(0, 30))) : '<span class="aud-bb-lg">Abrir en AuditOS</span><span class="aud-bb-sh">AuditOS</span>', p[1] === 'xl' ? 'Lo copia a esta auditoría como libro de trabajo con sus fórmulas y los datos del cliente; antes ves lo que se cambia' : 'Lo copia a esta auditoría como documento con los datos del cliente; antes ves lo que se cambia', d0)).join('') : hj ? bt(`data-bb-hoja="${esc(hj)}"`, '<span class="aud-bb-lg">Crear hoja en AuditOS</span><span class="aud-bb-sh">Crear hoja</span>', 'Crea la hoja de cálculo equivalente, con fórmulas', d0) : '';
    return `<div class="aud-bb-lf${u ? ' uso' : ''}"><span class="aud-bb-cod">${e.c ? esc(String(e.c).slice(0, 12)) : '—'}</span><div class="aud-bb-lm"><b>${esc(e.t)}</b><div class="aud-bb-chs">${chips}</div></div><div class="aud-bb-acc"><a class="m-btn m-btn-secundario m-btn-sm" href="${esc(urlDrive(e))}" target="_blank" rel="noopener" title="${e.i ? 'Abre el archivo original en Google Drive' : 'Busca el archivo por su nombre en Google Drive'}"><span class="aud-bb-lg">Abrir en Drive</span><span class="aud-bb-sh">Drive</span></a>${hay ? abrir : ''}${hay ? `<button type="button" class="m-btn m-btn-sm ${u ? 'm-btn-primario' : 'm-btn-secundario'}" data-bb-uso="${e.k}" aria-pressed="${u}" title="${u ? 'Quitarla de las que usas en esta auditoría' : 'Marcarla como usada en esta auditoría'}" ${hay && e2 ? '' : d0}>${u ? '<span class="aud-bb-lg">✓ En mi auditoría</span><span class="aud-bb-sh">✓ En uso</span>' : '<span class="aud-bb-lg">＋ Usar en mi auditoría</span><span class="aud-bb-sh">＋ Usar</span>'}</button>` : ''}</div></div>`;
  }

  const serial = (y, m, d) => Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(1899, 11, 30)) / 86400000);
  function hojaLibro(T, anio) {
    const st = [{ b: 1, d: 'trbl', h: 'c', v: 'c', w: 1 }, { b: 1 }, { d: 'trbl' }, { d: 'trbl', n: '#,##0.00' }, { d: 'trbl', n: '0' }, { d: 'trbl', n: '0.00' }, { d: 'trbl', n: 'dd/mm/yyyy' }, { d: 'trbl' }, { b: 1, d: 'trbl', n: '#,##0.00' }, { b: 1, d: 'trbl' }];
    const fS = t => ({ t: 2, n: 3, i: 4, p: 5, d: 6, g: 7 })[t] || 2, c = {}, w = {}, put = (r, q, o) => { c[r + ',' + q] = o; }; let r = 1;
    (T.params || []).forEach(([l, v]) => { put(r, 1, { v: l, s: 1 }); put(r, 2, v === '@fin' ? { v: serial(+anio || new Date().getFullYear(), 12, 31), s: 6 } : { v: isNaN(+v) ? v : +v, s: 7 }); r++; });
    if (T.params) r++;
    const h = r; T.cols.forEach((col, j) => { put(h, j + 1, { v: col[0], s: 0 }); w[j + 1] = Math.max(6, Math.round(((col[2] || 110) - 5) / 7)); }); r++;
    if (T.fixed) T.fixed.forEach(([l, f, raw]) => { put(r, 1, { v: l, s: 2 }); put(r, 2, raw ? { f: String(raw).replace(/^=/, ''), s: fS(f) } : { s: fS(f) }); r++; });
    else {
      const first = r;
      for (let i = 0; i < T.rows; i++, r++) T.cols.forEach((col, j) => { const o = { s: fS(col[1]) }; if (j === 0 && T.pre && T.pre[i]) o.v = T.pre[i]; else if (col[3]) o.f = col[3].replace(/\{r\}/g, r); put(r, j + 1, o); });
      const last = r - 1;
      if (!T.blank && T.sum) { put(r, 1, { v: 'Totales', s: 9 }); T.cols.forEach((col, j) => { if (!j) return; const L = XL().cl(j + 1); put(r, j + 1, T.sum.includes(L) || col[4] ? { f: `SUMA(${L}${first}:${L}${last})`, s: 8 } : { s: 9 }); }); r++; }
    }
    return { st, sh: [{ n: String(T.n).slice(0, 31), R: r - 1, C: T.cols.length, c, w, m: [] }] };
  }
  async function armarLibro(c) {
    const k = Z.a.id + '|' + c.ref + '|' + (c.version || 1); if (Z.L && Z.Lk === k) return Z.L;
    await motor(); let L;
    if (c.libro) L = c.libro;
    else if (c.bib && c.bib.hoja) { await catalogo(); const T = Z.cat.hojas[c.bib.hoja]; if (!T) throw new Error('esa hoja ya no está en la biblioteca'); L = hojaLibro(T, c.bib.anio); }
    else { const P = await plantilla(c.bib.k), p = P[c.bib.i]; if (!p || p.ty !== 'xl') throw new Error('esa plantilla ya no está en la biblioteca'); L = JSON.parse(JSON.stringify(p.d)); }
    if (!c.libro) Object.entries(c.ed || {}).forEach(([si, m]) => { const sh = L.sh[+si]; if (!sh) return; Object.entries(m).forEach(([key, v]) => { if (v === null) delete sh.c[key]; else sh.c[key] = Object.assign({}, v); }); const dm = (c.dim || {})[si]; if (dm) { sh.R = Math.max(sh.R, dm[0]); sh.C = Math.max(sh.C, dm[1]); } });
    L.st = L.st || []; L.act = Math.min(c.act || 0, L.sh.length - 1); delete L._ctx;
    Z.L = L; Z.Lk = k; return L;
  }

  const hojaRef = T => { const S = Z.S, ya = r => ceds(S)[r] || QQ(S).ced[r], base = /^(PL-|T-12)/.test(T.kit || '') ? T.kit : null; if (base && !ya(base)) return base; if (base) { let i = 2; while (ya(base + '.' + i)) i++; return base + '.' + i; } let i = 1; while (ya('HC-' + i)) i++; return 'HC-' + i; };
  const nuevoCed = (ref, titulo, obj, x) => Object.assign({ ref, nivel: 'lista', tipo: 'libro', titulo, padre: 'GEN', obj, firmas: {}, version: 1, obs: '', conclusion: '', creado: new Date().toISOString(), por: A.iniciales() }, x);
  async function crearHoja(cn, key) {
    const T = Z.cat.hojas[key]; if (!T) return;
    if (/^T-12/.test(T.kit) && qCed(T.kit) && !ceds(Z.S)[T.kit]) { if (meterCed(T.kit) && await enCola()) { A.aviso(`${T.kit} estaba quitado: regresó tal como estaba.`, 6000); abrirEn(cn, 'ced', T.kit); } return; }
    if (/^T-12/.test(T.kit) && ceds(Z.S)[T.kit]) { abrirEn(cn, 'ced', T.kit); return; }
    const ref = hojaRef(T); ceds(Z.S)[ref] = nuevoCed(ref, T.n, T.d, { bib: { hoja: key, anio: Z.a.anio }, ed: {}, dim: {}, act: 0 });
    if (await enCola()) { A.aviso(`Hoja ${ref} creada: escribe en las celdas y las fórmulas se recalculan solas.`, 6000); abrirEn(cn, 'ced', ref); }
  }
  async function abrirNativa(cn, k, i, desde) {
    const L = Z.lib, nat = L.nat[k]; if (!nat) return; const can = nat[0], part = nat[1][i]; if (!part) return;
    const hecho = deLibS(Z.S, k).find(x => x.i === i && (x.tipo === 'ced') === (part[1] === 'xl'));
    if (hecho) { if (hecho.tipo === 'ced') await motor(); abrirEn(cn, hecho.tipo, hecho.ref, desde); return; }
    const q = quitadoDe(Z.S, can, i, part[1]);
    if (q) { if (q.tipo === 'ced') await motor(); if ((q.tipo === 'ced' ? meterCed(q.ref) : meterDoc(q.ref)) && await enCola()) { A.aviso(`${q.tipo === 'ced' ? q.ref : 'El documento'} estaba quitado: regresó tal como estaba.`, 6000); abrirEn(cn, q.tipo, q.ref, desde); } return; }
    if (!ed()) return;
    await usarConDatos({ a: Z.a, S: Z.S, ed: true, guardar: enCola, desde, listo: async (t, r) => { if (t === 'ced') await motor(); abrirEn(cn, t, r, desde); } }, k, i);
  }
  function nuevoDoc(titulo, plantilla, html, x) { const d = Object.assign({ id: 'rd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), titulo, plantilla, html, version: 1, firmas: {}, creado: new Date().toISOString(), mod: new Date().toISOString(), autor: A.iniciales() }, x || {}); reds(Z.S).unshift(d); return d; }
  function limpiar(html) {
    const t = document.createElement('template'); t.innerHTML = String(html || '');
    t.content.querySelectorAll('script,style,iframe,object,embed,link,meta,form,input,button,textarea,select').forEach(n => n.remove());
    t.content.querySelectorAll('*').forEach(n => [...n.attributes].forEach(at => { const k = at.name.toLowerCase(); if (k.startsWith('on') || k === 'contenteditable' || ((k === 'href' || k === 'src') && /^\s*(javascript|data):/i.test(at.value))) n.removeAttribute(at.name); }));
    return t.innerHTML;
  }
  function valores() {
    const a = Z.a, S = Z.S, e = S.encargo || {}, y = a.anio, pri = (a.miembros || []).find(m => m.rol === 'principal'), ph = t => `<span class="ph">[${esc(t)}]</span>`;
    const hall = (S.hallazgos || []).filter(h => h && (h.titulo || h.hallazgo)), docs = (S.docs || []).filter(d => d && d.nombre), D = datosDe(a, S);
    return {
      firma: esc(FIRMA), entidad: esc(a.entidad || ''), ejercicio: esc(y), cierre: esc(e.fin ? fdl(e.fin) : `31/12/${y}`), periodo: esc(`del ${e.ini ? fdl(e.ini) : '01/01/' + y} al ${e.fin ? fdl(e.fin) : '31/12/' + y}`), hoy: esc(largo(new Date())),
      nit: D.nit ? esc(D.nit) : ph('NIT'), direccion: D.dir ? esc(D.dir) : ph('dirección'), representante: D.rep ? esc(D.rep) : ph('representante legal'), cierrel: D.cie ? esc(D.cie) : ph('fecha de cierre'),
      ciudad: esc(e.ciudad || 'Guatemala'), destinatario: e.destinatario ? esc(e.destinatario) : ph('destinatario (cargo)'), marco: e.marco ? esc(e.marco) : ph('marco contable'), socio: pri ? esc(pri.nombre || pri.email) : ph('socio responsable'), encargado: D.enc ? esc(D.enc) : ph('encargado del trabajo'),
      '@hall': hall.length ? hall.map((h, i) => `<h3>${i + 1}. ${esc(h.titulo || 'Hallazgo')}</h3>${h.hallazgo ? `<p><b>Condición.</b> ${esc(h.hallazgo)}</p>` : ''}${h.criterio ? `<p><b>Criterio.</b> ${esc(h.criterio)}</p>` : ''}${h.implicacion ? `<p><b>Efecto.</b> ${esc(h.implicacion)}</p>` : ''}${h.recom ? `<p><b>Recomendación.</b> ${esc(h.recom)}</p>` : ''}`).join('') : `<p>${ph('Los hallazgos se escriben en 05.4 Hallazgos')}</p>`,
      '@tablahall': hall.length ? `<table><tr><th>#</th><th>Hallazgo</th><th>Recomendación</th></tr>${hall.map((h, i) => `<tr><td>${i + 1}</td><td>${esc(h.titulo || h.hallazgo || '')}</td><td>${esc(h.recom || '')}</td></tr>`).join('')}</table>` : `<p>${ph('Sin hallazgos todavía')}</p>`,
      '@docs': docs.length ? `<ol>${docs.map(d => `<li>${esc(d.nombre)}${d.limite ? ' — fecha límite ' + esc(fdl(d.limite)) : ''}</li>`).join('')}</ol>` : `<p>${ph('Sin documentos solicitados')}</p>`,
      '@ajustes': `<p>${ph('Ajustes aprobados: ver 04.1')}</p>`, '@saldos': `<p>${ph('Saldos: ver la centralizadora')}</p>`, '@ci': `<p>${ph('Resultado del control interno: ver 02.4')}</p>`,
    };
  }
  async function crearPlant(cn, k) {
    const p = Z.cat.plant[k]; if (!p) return; const V = valores(); let src = String(p.h);
    if (SELLA.has(k)) { const at = /((?:Atentamente|Cordialmente),<\/p><p>)/; src = at.test(src) ? src.replace(at, '$1' + SELLO_AQ) : src.replace('<span class="ph">[Firma]</span>', SELLO_AQ + '<span class="ph">[Firma]</span>'); }
    const html = src.replace(/\{\{(@?[a-z_]+)\}\}/g, (m, x) => V[x] != null ? campoHtml(x, V) : `<span class="ph">[${esc(x)}]</span>`);
    const d = nuevoDoc(p.n + ' · ' + Z.a.entidad, k, limpiar(html)); versionar(d, 'Al crearlo de la plantilla');
    if (await enCola()) { A.aviso('Documento creado: llena lo que está entre corchetes.', 6000); abrirEn(cn, 'doc', d.id); }
  }
  async function crearForm(cn, k) {
    const f = Z.cat.ti[k]; if (!f) return; if (ceds(Z.S)[k]) { abrirEn(cn, 'ced', k); return; }
    if (qCed(k)) { if (meterCed(k) && await enCola()) { A.aviso(`${k} estaba quitado: regresó tal como estaba.`, 6000); abrirEn(cn, 'ced', k); } return; }
    ceds(Z.S)[k] = { ref: k, nivel: 'lista', tipo: 'form', titulo: f.n, padre: 'GEN', obj: f.obj, desc: f.desc, cont: f.cont || [], spec: k, vals: {}, tablas: Object.fromEntries(f.bl.filter(b => b.t === 'tabla').map(b => [b.k, (b.pre || []).map(r => Object.fromEntries(b.cols.map((c, i) => [c[0], r[i] || ''])))])), marcas: Object.fromEntries(f.bl.filter(b => b.t === 'marcas').map(b => [b.k, b.items.map(() => ({ x: '', det: '' }))])), firmas: {}, version: 1, obs: '', conclusion: '', creado: new Date().toISOString(), por: A.iniciales() };
    if (await enCola()) { A.aviso(`Formato ${k} creado.`, 5000); abrirEn(cn, 'ced', k); }
  }

  const cab = (titulo, sub, extra) => `<section class="aud-card"><div class="aud-cn-cab"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-volver title="Regresa a ${esc(TIT[Z.vista])}">‹ ${esc(TIT[Z.vista])}</button>${Z.ab && Z.ab.desde && NOMV[Z.ab.desde] ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="${esc(Z.ab.desde)}" title="Regresa a la pantalla de la auditoría desde donde lo abriste">‹ ${esc(NOMV[Z.ab.desde])}</button>` : ''}${extra || ''}</div><h3 class="aud-ci-h">${titulo}</h3><p class="m-texto-suave">${sub}</p></section>`;
  function htmlFirmas(c) {
    const e = ed(), lk = cerrada(c), jefe = window.MonterrosoAuditos.jefe(), modo = ((Z.S.equipo || {}).modo) || 'equipo', el = firmaDe(c, 'elaboro');
    const f = FIRMAS.map(([k, t]) => { const x = firmaDe(c, k), mismo = k !== 'elaboro' && modo !== 'individual' && el && el.email && el.email === yo();
      return `<div class="aud-mt-fi"><span class="aud-eti">${t}</span>${x ? `<b>${esc(x.nombre)}</b><small>${esc(fdl(x.en))}</small>${e && !x.deAuditOS && x.email === yo() && (k === 'autorizo' || !lk) ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-quitar="${k}" title="Quita tu firma de «${t}»">Quitar mi firma</button>` : ''}` : e && !lk ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-firmar="${k}" ${mismo ? 'disabled title="Tú elaboraste este papel: lo revisa o autoriza otra persona del equipo"' : `title="Firma como «${t}»"`}>Firmar</button>` : '<small>Sin firmar</small>'}</div>`; }).join('');
    return `<section class="aud-card"><h3>Firmas</h3><div class="aud-mt-fs">${f}</div>${lk && jefe ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-reabrir title="Quita la autorización para poder cambiarlo; queda en el historial">Reabrir (quita la autorización)</button></div>' : ''}</section>`;
  }
  const htmlObs = (c, dsb) => `<section class="aud-card"><div class="aud-cn-meta"><label class="erp-campo aud-cn-ancho"><span>Observaciones</span><textarea rows="3" data-bb-c="obs" ${dsb}>${esc(c.obs || '')}</textarea></label><label class="erp-campo aud-cn-ancho"><span>Conclusión</span><textarea rows="3" data-bb-c="conclusion" ${dsb} placeholder="¿Qué concluyes de este papel? ¿Qué queda pendiente?">${esc(c.conclusion || '')}</textarea></label></div></section>`;
  const selSub = k => `<label class="erp-campo"><span>Carpeta</span><select data-bb-sub title="Subcarpeta de la auditoría donde se guarda">${SUBS.map(s => `<option value="${esc(s)}" ${s === (Z.sub[k] || SUBS[2]) ? 'selected' : ''}>${esc(subTxt(s))}</option>`).join('')}</select></label>`;
  const guardadoTxt = p => p ? `<p class="m-texto-suave">Guardado el ${esc(fdl(p.en))}: ${esc(p.nombre)}</p>` : '';

  function htmlLibro(c) {
    const lk = cerrada(c), e = ed() && !lk, dsb = e ? '' : 'disabled';
    return cab(`${esc(c.ref)} · ${esc(c.titulo)}`, `${c.bib && c.bib.hoja ? 'Hoja de cálculo' : 'Libro de trabajo de la biblioteca'}${lk ? ' · <b>autorizado: queda cerrado</b>' : ''}`)
      + `<section class="aud-card aud-bb-libro"><p class="m-texto-suave aud-bb-ayuda">${e ? 'Toca una celda para escribir; Enter baja, Tab pasa a la derecha y Esc cancela. Las fórmulas se recalculan solas; para quitar una, escribe encima. Pasa el mouse sobre una celda calculada para ver su fórmula.' : 'Solo ver.'}</p><div class="aud-bb-xlbar"><div data-bb-pest></div><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-grande aria-pressed="false" title="Abre el libro en toda la pantalla para ver todas sus columnas; Esc lo regresa">Ver en grande</button></div><div class="aud-bb-xlc" data-bb-xl><div class="m-cargando"><div class="m-cargando-linea"></div><span>Abriendo el libro…</span></div></div><div class="aud-acc" data-bb-xlmas></div></section>`
      + htmlObs(c, dsb) + htmlFirmas(c)
      + `<details class="aud-card aud-mas"><summary><b>Más</b><small>Bajar en Excel, guardarlo en la carpeta${c.obj ? ' y el objetivo' : ''}</small></summary><div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-xlsx title="Baja el libro en Excel (.xlsx) con sus fórmulas">Bajar en Excel</button></div>${ed() ? `<div class="aud-bb-guardar">${selSub(c.ref)}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-xlcar title="Guarda el Excel en la subcarpeta escogida de la auditoría">Guardar en la carpeta</button></div>` : ''}${guardadoTxt(c.papel)}${ed() && !lk ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-borrar title="Quita este papel de la auditoría sin borrarlo; queda como «Quitado» y regresa con «Meterla igual»">Quitar este papel</button></div>' : ''}${c.obj ? `<h3>Objetivo</h3><p class="m-texto-suave">${esc(c.obj)}</p>` : ''}</details>`;
  }
  async function llenarLibro(cn, c) {
    const caja = cn.querySelector('[data-bb-xl]'); if (!caja) return;
    let L; try { L = await armarLibro(c); } catch (x) { caja.innerHTML = `<p class="m-texto-suave">No se pudo abrir el libro: ${esc(x.message || x)}</p>`; return; }
    if (!caja.isConnected) return; pintarHoja(cn, c, L);
    if (window.ResizeObserver && !caja._ro) { let w0 = caja.clientWidth; caja._ro = new ResizeObserver(() => { if (!caja.isConnected) { caja._ro.disconnect(); return; } const w = caja.clientWidth; if (Math.abs(w - w0) < 40 || caja.classList.contains('lee') || caja.querySelector('.aud-bb-xin')) return; w0 = w; const x = actual(); if (x && Z.L) pintarHoja(cn, x, Z.L); }); caja._ro.observe(caja); }
  }
  const RX_LEE = /INSTRUC|GU[IÍ]A|BIENVENIDA|C[ÓO]MO (SE )?USA|L[ÉE]AME|LEEME/i;
  function esLectura(sh) {
    const v = Object.values(sh.c || {}); if (v.some(x => x && x.f != null)) return false;
    const tx = v.filter(x => x && typeof x.v === 'string' && x.v.trim()).length, nu = v.filter(x => x && typeof x.v === 'number').length;
    return tx >= 3 && nu <= 2 && (sh.C <= 3 || RX_LEE.test(sh.n || ''));
  }
  function htmlLectura(L, sh) {
    const X = XL(), out = []; let ul = [];
    const cerrar = () => { if (ul.length) { out.push(`<ul>${ul.join('')}</ul>`); ul = []; } };
    for (let r = 1; r <= sh.R; r++) {
      const cs = []; for (let q = 1; q <= sh.C; q++) { const x = sh.c[r + ',' + q]; if (x && x.v != null && String(x.v).trim()) cs.push(x); }
      if (!cs.length) { cerrar(); continue; }
      const st = cs[0].s != null ? (L.st[cs[0].s] || {}) : {}, t = cs.map(x => String(X.fmt(x.v, (L.st[x.s] || {}).n)).trim()).join(' · ');
      const vi = /^\s*[-•·▪●]\s+/.test(t);
      if (vi) { ul.push(`<li>${esc(t.replace(/^\s*[-•·▪●]\s+/, ''))}</li>`); continue; }
      cerrar();
      out.push(!out.length && (st.b || st.g || st.z > 12) ? `<h3>${esc(t)}</h3>` : st.b || (st.c && !/^0{6}$/.test(st.c)) ? `<h4>${esc(t)}</h4>` : `<p>${esc(t)}</p>`);
    }
    cerrar();
    return `<article class="aud-bb-lee">${out.join('') || '<p class="m-texto-suave">Esta hoja está vacía.</p>'}</article>`;
  }
  function anchos(sh, disp, cov) {
    const W0 = q => Math.max(28, Math.min(420, Math.round((sh.w && sh.w[q] ? sh.w[q] : 8.43) * 7 + 5)));
    const pal = Array(sh.C + 1).fill(0), lim = Math.min(sh.R, 400);
    for (let r = 1; r <= lim; r++) for (let q = 1; q <= sh.C; q++) { const y = sh.c[r + ',' + q]; if (!y || y.v == null || cov.has(r + ',' + q)) continue; const t = typeof y.v === 'number' ? Math.ceil(String(Math.round(Math.abs(y.v))).length * 4 / 3) + 4 : Math.max(...String(y.v).split(/\s+/).map(x => x.length)); if (t > pal[q]) pal[q] = t; }
    const ws = Array.from({ length: sh.C }, (_, i) => W0(i + 1)), mn = ws.map((w, i) => Math.max(Math.min(w, Math.max(40, Math.min(150, Math.round(pal[i + 1] * 7.4 + 14)))), Math.min(130, Math.round(pal[i + 1] * 7.4 + 14)))), tot = ws.reduce((a, b) => a + b, 0); if (tot <= disp) return ws;
    const fijo = new Set(); let f = disp / tot;
    for (let k = 0; k < 6; k++) { let usado = 0, libre = 0; ws.forEach((w, i) => { if (fijo.has(i) || w * f < mn[i]) { fijo.add(i); usado += mn[i]; } else libre += w; }); if (!libre) break; const nf = Math.max(0, disp - usado) / libre; if (Math.abs(nf - f) < 0.001) break; f = nf; }
    const out = ws.map((w, i) => fijo.has(i) ? mn[i] : Math.max(mn[i], Math.floor(w * f))), t2 = out.reduce((a, b) => a + b, 0);
    return t2 <= disp || t2 > disp * 1.15 ? out : out.map(w => Math.max(40, Math.floor(w * disp / t2)));
  }
  function pintarHoja(cn, c, L) {
    const X = XL(), si = L.act || 0, sh = L.sh[si], caja = cn.querySelector('[data-bb-xl]'), pe = cn.querySelector('[data-bb-pest]'), mas = cn.querySelector('[data-bb-xlmas]'); if (!caja || !sh) return;
    const lee = esLectura(sh);
    if (pe) pe.innerHTML = L.sh.length > 1 ? `<div class="erp-chips aud-bb-hojas" role="tablist" aria-label="Hojas del libro">${L.sh.map((s, i) => `<button type="button" class="m-chip" role="tab" data-bb-sh="${i}" aria-pressed="${i === si}" title="${esLectura(s) ? 'Leer' : 'Ver'} la hoja «${esc(s.n)}»">${esc(s.n)}</button>`).join('')}</div>` : '';
    if (!L._ctx) X.calc(L);
    caja.classList.toggle('lee', lee);
    if (lee) { caja.innerHTML = htmlLectura(L, sh); caja.scrollTop = 0; if (mas) mas.innerHTML = ''; return; }
    const lim = Math.min(sh.R, Z.filas), span = {}, cov = new Set(), lk = cerrada(c) || !ed();
    (sh.m || []).forEach(m => { const [a, b] = m.split(':'), P = X.ref(a), Q = X.ref(b || a); if (!P || !Q) return; span[P[0] + ',' + P[1]] = [Q[0] - P[0] + 1, Q[1] - P[1] + 1]; for (let r = P[0]; r <= Q[0]; r++) for (let q = P[1]; q <= Q[1]; q++) if (r !== P[0] || q !== P[1]) cov.add(r + ',' + q); });
    const ws = anchos(sh, Math.max(240, (caja.clientWidth || 900) - 58), cov), W = q => ws[q - 1], vacia = (r, q) => { const k = r + ',' + q, y = sh.c[k], sy = y && y.s != null ? L.st[y.s] || {} : {}; return !cov.has(k) && !span[k] && (!y || ((y.v == null || y.v === '') && y.f == null && !sy.d && !sy.g)); };
    const derrama = (r, q, txt, st) => { if (!txt || (st && st.w) || (st && st.h && st.h !== 'l')) return false; let ancho = W(q) - 12; const need = String(txt).length * 6.6; if (need <= ancho) return false; for (let k = q + 1; k <= sh.C && ancho < need; k++) { if (!vacia(r, k)) break; ancho += W(k); } return ancho > W(q) - 12; };
    let h = `<table class="aud-bb-xl${lk ? ' lk' : ''}" style="width:${38 + ws.reduce((a, b) => a + b, 0)}px"><colgroup><col style="width:38px">${Array.from({ length: sh.C }, (_, i) => `<col style="width:${W(i + 1)}px">`).join('')}</colgroup><thead><tr><th></th>${Array.from({ length: sh.C }, (_, i) => `<th scope="col">${X.cl(i + 1)}</th>`).join('')}</tr></thead><tbody>`;
    for (let r = 1; r <= lim; r++) {
      const ht = sh.h && sh.h[r] ? ` style="height:${Math.min(120, Math.round(sh.h[r] * 1.33))}px"` : ''; h += `<tr${ht}><th scope="row">${r}</th>`;
      for (let q = 1; q <= sh.C; q++) {
        const key = r + ',' + q; if (cov.has(key)) continue; const cell = sh.c[key], sp = span[key], v = cell ? X.val(L, si, r, q) : null, st = cell && cell.s != null ? L.st[cell.s] : null, txt = X.fmt(v, st && st.n), num = typeof v === 'number', isf = cell && cell.f != null;
        const sp2 = !num && !sp && typeof v === 'string' && derrama(r, q, txt, st);
        h += `<td class="xc${num ? (st && st.h ? ' xm' : ' xn') : ''}${sp2 ? ' xs' : ''}${X.isE(v) ? ' xe' : ''}${isf ? ' xf' : ''}" data-r="${r}" data-c="${q}" ${lk ? '' : 'tabindex="0"'}${sp ? ` rowspan="${sp[0]}" colspan="${sp[1]}"` : ''} style="${cell && cell.s != null ? X.css(L, cell.s) : ''}"${isf ? ` title="=${esc(String(cell.f).slice(0, 160))}"` : ''}>${esc(txt)}</td>`;
      }
      h += '</tr>';
    }
    h += '</tbody></table>';
    const sx = caja.scrollLeft, sy = caja.scrollTop; caja.innerHTML = h; caja.scrollLeft = sx; caja.scrollTop = sy;
    if (mas) mas.innerHTML = sh.R > lim ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-xlfilas title="Muestra 250 filas más de esta hoja">Mostrar más filas (${sh.R - lim} restantes)</button>` : '';
  }
  function entradaXL(s) {
    const m = /^\s*(\d{1,2})\/(\d{1,2})\/(\d{4})\s*$/.exec(String(s)); if (m) return { v: serial(+m[3], +m[2], +m[1]) };
    return XL().entrada(s);
  }
  function editarCelda(cn, c, td) {
    if (!td || td.querySelector('input,select') || cerrada(c) || !ed()) return;
    const L = Z.L, si = L.act || 0, sh = L.sh[si], r = +td.dataset.r, q = +td.dataset.c, key = r + ',' + q, cell = sh.c[key];
    const raw = cell ? (cell.f != null ? '=' + cell.f : (cell.v === null || cell.v === undefined ? '' : String(cell.v))) : '';
    const dv = (sh.dv || []).find(d => { const m = /^([A-Z]+\d+)(?::([A-Z]+\d+))?/.exec(String(d.r || '').split(' ')[0]); if (!m) return false; const P = XL().ref(m[1]), Q = XL().ref(m[2] || m[1]); return r >= P[0] && r <= Q[0] && q >= P[1] && q <= Q[1]; });
    let el; if (dv) { el = document.createElement('select'); ['', ...(dv.l || [])].forEach(o => { const op = document.createElement('option'); op.value = o; op.textContent = o || '—'; if (o === raw) op.selected = true; el.appendChild(op); }); }
    else { el = document.createElement('input'); el.value = raw; el.setAttribute('autocomplete', 'off'); }
    el.className = 'aud-bb-xin'; el.setAttribute('aria-label', `Celda ${XL().cl(q)}${r}`); td.textContent = ''; td.appendChild(el); el.focus({ preventScroll: true }); if (el.select) try { el.select(); } catch (x) { }
    let fin = false;
    const cerrar = (guardar, mv) => {
      if (fin) return; fin = true;
      if (guardar && el.value !== raw) {
        const p = entradaXL(el.value), cc = Object.assign({}, sh.c[key] || {});
        if (p.f !== undefined) { cc.f = p.f; delete cc.v; delete cc.o; } else { delete cc.f; delete cc.o; if (p.v === null) delete cc.v; else cc.v = p.v; }
        const vacia = !Object.keys(cc).length; if (vacia) delete sh.c[key]; else sh.c[key] = cc;
        if (r > sh.R) sh.R = r; if (q > sh.C) sh.C = q; delete L._ctx;
        if (!c.libro) { c.ed = c.ed || {}; c.ed[si] = c.ed[si] || {}; c.ed[si][key] = vacia ? null : Object.assign({}, cc); c.dim = c.dim || {}; c.dim[si] = [sh.R, sh.C]; }
        c.mod = new Date().toISOString(); despues();
      }
      pintarHoja(cn, c, L);
      if (mv) { const nr = r + (mv === 'd' ? 1 : 0), nc = q + (mv === 'r' ? 1 : 0), nt = cn.querySelector(`[data-bb-xl] td[data-r="${nr}"][data-c="${nc}"]`); if (nt) nt.focus({ preventScroll: true }); }
    };
    el.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); cerrar(true, 'd'); } else if (ev.key === 'Tab' && !ev.shiftKey) { ev.preventDefault(); cerrar(true, 'r'); } else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); cerrar(false); } });
    el.addEventListener('blur', () => setTimeout(() => cerrar(true), 0));
    if (dv) el.addEventListener('change', () => cerrar(true));
  }

  function htmlForm(c) {
    const f = Z.cat.ti[c.spec] || { bl: [] }, lk = cerrada(c), e = ed() && !lk, dsb = e ? '' : 'disabled', a = Z.a;
    const bl = f.bl.map(b => {
      if (b.t === 'campos') return `<section class="aud-card"><div class="aud-cn-meta">${b.items.map(([k, l, t]) => `<label class="erp-campo${t === 'area' ? ' aud-cn-ancho' : ''}"><span>${esc(l)}</span>${t === 'area' ? `<textarea rows="3" data-bb-v="vals|${esc(k)}" ${dsb}>${esc((c.vals || {})[k] || '')}</textarea>` : `<input type="${t === 'date' ? 'date' : 'text'}" data-bb-v="vals|${esc(k)}" value="${esc((c.vals || {})[k] || '')}" ${dsb}>`}</label>`).join('')}</div></section>`;
      if (b.t === 'tabla') { const rows = (c.tablas || {})[b.k] || []; return `<section class="aud-card"><h3>${esc(b.l)}</h3><div class="aud-bb-ft">${rows.map((r, i) => `<div class="aud-bb-ftr">${b.cols.map(x => `<label class="erp-campo"><span>${esc(x[1])}</span><input data-bb-v="tablas|${esc(b.k)}|${i}|${esc(x[0])}" value="${esc(r[x[0]] || '')}" ${dsb}></label>`).join('')}${e ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm aud-bb-fdel" data-bb-fdel="${esc(b.k)}|${i}" title="Quita esta fila" aria-label="Quitar fila ${i + 1}">Quitar</button>` : ''}</div>`).join('') || '<p class="m-texto-suave">Sin filas.</p>'}</div>${e ? `<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-fadd="${esc(b.k)}" title="Agrega una fila a esta tabla">＋ Agregar fila</button></div>` : ''}</section>`; }
      if (b.t === 'marcas') { const ms = (c.marcas || {})[b.k] || []; return `<section class="aud-card"><h3>${esc(b.l)}</h3><div class="aud-bb-mk">${b.items.map((it, i) => `<div class="aud-bb-mkr${(ms[i] || {}).x ? ' on' : ''}"><label class="erp-ficha-si" title="Marca con X si corresponde"><input type="checkbox" data-bb-mx="${esc(b.k)}|${i}" ${(ms[i] || {}).x ? 'checked' : ''} ${dsb}><span class="sr-only">Marcar</span></label><div class="aud-bb-mkt"><b>${esc(it[0])}</b><small>${esc(it[1] || '')}${it[2] ? ' · ' + esc(it[2]) : ''}</small></div><label class="erp-campo"><span class="sr-only">Detalle</span><input data-bb-v="marcas|${esc(b.k)}|${i}|det" value="${esc((ms[i] || {}).det || '')}" placeholder="Qué se documentó y en qué papel" ${dsb}></label></div>`).join('')}</div></section>`; }
      return '';
    }).join('');
    return cab(`${esc(c.ref)} · ${esc(c.titulo)}`, `Auditoría de TI · ${esc(a.entidad)} · año fiscal ${esc(a.anio)}${lk ? ' · <b>autorizado: queda cerrado</b>' : ''}`)
      + `<section class="aud-card"><h3>Objetivo</h3><p>${esc(c.obj || '')}</p>${c.desc ? `<p class="m-texto-suave">${esc(c.desc)}</p>` : ''}${(c.cont || []).length ? `<details class="aud-bb-cont"><summary>Cómo se completa</summary><ul>${c.cont.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}</section>`
      + bl + htmlObs(c, dsb) + htmlFirmas(c)
      + `<details class="aud-card aud-mas"><summary><b>Más</b><small>Guardarlo en PDF en la carpeta</small></summary>${ed() ? `<div class="aud-bb-guardar">${selSub(c.ref)}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-pdf title="Arma el PDF del formato y lo guarda en la subcarpeta escogida">Guardar en PDF</button></div>` : ''}${guardadoTxt(c.papel)}${ed() && !lk ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-borrar title="Quita este formato de la auditoría sin borrarlo; queda como «Quitado» y regresa con «Meterla igual»">Quitar este papel</button></div>' : ''}</details>`;
  }

  const faltan = d => (String(d.html || '').match(/class="ph"/g) || []).length;
  const papelHtml = (d, e) => limpiar(d.html || '').replace(/<span class="aud-sello-aq" data-f="sello"><\/span>/g, `<span class="aud-sello-aq" data-f="sello"${e ? ' contenteditable="false"' : ''} title="Sello de la firma" role="img" aria-label="Sello de la firma"></span>`);
  const fhv = iso => { const d = new Date(iso); if (isNaN(d)) return ''; const l = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString(); return `${fdl(l.slice(0, 10))} ${l.slice(11, 16)}`; };
  const txtDe = h => { const t = document.createElement('template'); t.innerHTML = h || ''; return (t.content.textContent || '').replace(/\s+/g, ' ').trim(); };
  function htmlPC(d) {
    const t = document.createElement('template'); t.innerHTML = d.html || ''; const L = [...t.content.querySelectorAll('.ph')].map(x => x.textContent.replace(/^\s*\[|\]\s*$/g, '').trim());
    if (!L.length) return '<h4>Por completar</h4><p class="m-texto-suave">Nada pendiente.</p>';
    return `<h4>Por completar <small>${L.length}</small></h4><ol class="aud-bb-pcl">${L.slice(0, 12).map((x, i) => `<li><button type="button" class="aud-bb-pci" data-bb-ph="${i}" title="Lleva a este dato en el texto">${esc(x.length > 60 ? x.slice(0, 58) + '…' : x)}</button></li>`).join('')}</ol>${L.length > 12 ? `<p class="m-texto-suave">Y ${L.length - 12} más.</p>` : ''}${ed() && !cerrada(d) ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-primario m-btn-sm" data-bb-phsig title="Lleva al siguiente dato entre corchetes">Ir al siguiente</button></div>' : ''}`;
  }
  function htmlCampos(d, e) {
    const V = valores(), fila = ([k, l]) => { const v = V[k] == null ? '' : txtDe(V[k]); return `<div class="aud-bb-cf"><span>${esc(l)}</span><b title="${esc(v)}">${esc(v.length > 40 ? v.slice(0, 38) + '…' : v || '—')}</b>${e ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-campo="${esc(k)}" title="Pone «${esc(l)}» donde está el cursor; se actualiza solo">Poner</button>` : ''}</div>`; };
    return `<h4>Campos de la auditoría <small>se actualizan solos</small></h4>${CAMPOS.map(fila).join('')}<details class="aud-bb-cfb"><summary>Bloques</summary>${BLOQUES.map(fila).join('')}</details><p class="m-texto-suave">Si cambia la auditoría o la ficha, el texto cambia solo. Lo que escribas encima de un campo queda como lo escribiste. Al autorizar se congelan.</p>`;
  }
  function htmlVers(d, e) {
    const V = d.vers || [], fil = Z.vq ? V.filter(v => nrm(`v${v.n} ${v.nombre} ${v.motivo} ${v.por}`).includes(nrm(Z.vq))) : V;
    const row = v => `<div class="aud-bb-vr" data-bb-vk><b>v${v.n}</b><span>${esc(fhv(v.en))} · ${esc(v.por || '')}</span><small>${esc(v.nombre || v.motivo || '')}</small><div class="aud-bb-vacc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-vcmp="${v.n}" title="Muestra qué cambió de la v${v.n} a lo que está ahora">Comparar</button>${e ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-vres="${v.n}" title="Vuelve el texto a la v${v.n}; lo de ahora queda guardado como versión">Volver a esta</button>` : ''}</div></div>`;
    return `<h4>Versiones <small>${V.length}</small></h4>${V.length > 12 ? `<label class="erp-buscar-local"><span class="sr-only">Buscar versión</span><input type="search" data-bb-vq value="${esc(Z.vq || '')}" placeholder="Buscar versión" autocomplete="off"></label>` : ''}<div class="aud-bb-vl">${fil.map(row).join('') || '<p class="m-texto-suave">Todavía no hay versiones.</p>'}</div>${e ? `<div class="aud-bb-vg"><label class="erp-campo"><span>Nombre de la versión</span><input data-bb-vn placeholder="Opcional" maxlength="60"></label><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-vsave title="Guarda cómo está el documento ahora">Guardar versión</button></div>` : ''}<p class="m-texto-suave">También se guarda sola al crearlo, al firmar «Elaboró» y al autorizarlo.</p>`;
  }
  function htmlDoc(d) {
    const lk = cerrada(d), e = ed() && !lk, n = faltan(d);
    const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const B = (k, t, h, x) => `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-fx="${k}" title="${t}" aria-label="${t.replace(/ \(.*\)$/, '')}"${x || ''}>${h}</button>`, Bi = (k, t, d) => B(k, t, ic(d), ' data-bb-ico'), sep = '<span class="aud-bb-tbs" aria-hidden="true"></span>';
    const tb = e ? `<div class="aud-bb-tb" role="toolbar" aria-label="Formato">${Bi('undo', 'Deshacer (⌘Z)', '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>')}${Bi('redo', 'Rehacer (⇧⌘Z)', '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>')}${sep}${B('h2', 'Título', 'Título')}${B('p', 'Párrafo', 'Párrafo')}${sep}${Bi('bold', 'Negrita (⌘B)', '<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>')}${Bi('italic', 'Cursiva (⌘I)', '<line x1="19" x2="10" y1="4" y2="4"/><line x1="14" x2="5" y1="20" y2="20"/><line x1="15" x2="9" y1="4" y2="20"/>')}${Bi('underline', 'Subrayado (⌘U)', '<path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" x2="20" y1="20" y2="20"/>')}${sep}${Bi('justifyLeft', 'Alinear a la izquierda', '<path d="M15 12H3"/><path d="M17 18H3"/><path d="M21 6H3"/>')}${Bi('justifyCenter', 'Centrar', '<path d="M17 12H7"/><path d="M19 18H5"/><path d="M21 6H3"/>')}${Bi('justifyFull', 'Justificar', '<path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/>')}${sep}${Bi('insertUnorderedList', 'Lista con viñetas', '<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>')}${Bi('insertOrderedList', 'Lista numerada', '<path d="M10 12h11"/><path d="M10 18h11"/><path d="M10 6h11"/><path d="M4 10h2"/><path d="M4 6h1v4"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>')}${Bi('tabla', 'Tabla de 3 columnas y 3 filas', '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/>')}${sep}${B('ph', 'Marca lo escogido como dato por completar, entre corchetes', '[ ] Por completar')}${B('sello', 'Pone el sello de la firma donde está el cursor', 'Sello')}${Bi('removeFormat', 'Quitar formato', '<path d="M4 7V4h16v3"/><path d="M5 20h6"/><path d="M13 4 8 20"/><path d="m15 15 5 5"/><path d="m20 15-5 5"/>')}</div>` : '';
    return cab(esc(d.titulo), `Documento${d.plantilla && Z.cat && Z.cat.plant[d.plantilla] ? ' · ' + esc(Z.cat.plant[d.plantilla].n) : d.plantilla === 'drive' ? ' · formato de la biblioteca' : ''}${lk ? ' · <b>autorizado: queda cerrado</b>' : ''}`, `<span class="aud-ci-niv${n ? ' n-medio' : ''}" data-bb-falta>${n ? `Faltan ${n} ${n === 1 ? 'dato' : 'datos'} entre corchetes` : 'Sin datos pendientes'}</span>`)
      + `<section class="aud-card aud-bb-docc">${e ? `<label class="erp-campo"><span>Título</span><input data-bb-dt value="${esc(d.titulo)}"></label>` : ''}${tb}<div class="aud-bb-ed"><div class="aud-bb-hoja"><div class="aud-bb-memb" aria-hidden="true"><img src="/marca/membrete/logo-firma-hd.png" alt=""></div><div class="aud-bb-papel" data-bb-papel ${e ? 'contenteditable="true"' : ''} role="textbox" aria-multiline="true" aria-label="Texto del documento" spellcheck="true">${papelHtml(d, e)}</div></div><aside class="aud-bb-lado"><section class="aud-bb-lc" data-bb-pc>${htmlPC(d)}</section><section class="aud-bb-lc">${htmlCampos(d, e)}</section><section class="aud-bb-lc" data-bb-vers>${htmlVers(d, e)}</section></aside></div>${e ? '<p class="m-texto-suave">Toca un dato entre corchetes para escribir encima. Se guarda solo.</p>' : ''}</section>`
      + htmlFirmas(d)
      + `<details class="aud-card aud-mas"><summary><b>Más</b><small>Bajar en Word y guardarlo en PDF en la carpeta</small></summary><div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-word title="Baja el documento para abrirlo en Word">Bajar en Word</button></div>${ed() ? `<div class="aud-bb-guardar">${selSub(d.id)}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-pdf title="Arma el PDF con el membrete de la firma y lo guarda en la subcarpeta escogida">Guardar en PDF</button></div>` : ''}${guardadoTxt(d.papel)}${ed() && !lk ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bb-borrar title="Quita este documento de la auditoría sin borrarlo; queda como «Quitado» y regresa con «Meterla igual»">Quitar este documento</button></div>' : ''}</details>`;
  }

  const corto = a => { const c = A.cliDe(a.cliente_id), s = (c && (c.nombre_simplificado || A.nombreCli(c))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); return (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); };
  const nombreArch = (t, ext) => { const a = Z.a, d = new Date(); return `${String(t).replace(/[\\/:*?"<>|·]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 70)} ${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.${ext}`; };
  function htmlPapelPDF(x) {
    const a = Z.a, fir = FIRMAS.map(([f, t]) => { const y = firmaDe(x, f); return `<div><small>${t}</small><b>${y ? esc(y.nombre) : '&nbsp;'}</b><small>${y ? esc(fdl(y.en)) : ''}</small></div>`; }).join('');
    let cuerpo = '';
    if (x.tipo === 'form') {
      const f = Z.cat.ti[x.spec] || { bl: [] };
      cuerpo = `<h2>Objetivo</h2><p>${esc(x.obj || '')}</p>` + f.bl.map(b => {
        if (b.t === 'campos') return `<table><tbody>${b.items.map(([k, l]) => `<tr><th style="width:38%">${esc(l)}</th><td>${esc((x.vals || {})[k] || '')}</td></tr>`).join('')}</tbody></table>`;
        if (b.t === 'tabla') return `<h2>${esc(b.l)}</h2><table><thead><tr>${b.cols.map(c => `<th>${esc(c[1])}</th>`).join('')}</tr></thead><tbody>${((x.tablas || {})[b.k] || []).map(r => `<tr>${b.cols.map(c => `<td>${esc(r[c[0]] || '')}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
        if (b.t === 'marcas') { const ms = (x.marcas || {})[b.k] || []; return `<h2>${esc(b.l)}</h2><table><thead><tr><th style="width:40px">Marca</th><th>Concepto</th><th>Ref.</th><th>Detalle</th></tr></thead><tbody>${b.items.map((it, i) => `<tr><td>${(ms[i] || {}).x ? 'X' : ''}</td><td>${esc(it[0])}</td><td>${esc(it[1] || '')}</td><td>${esc((ms[i] || {}).det || '')}</td></tr>`).join('')}</tbody></table>`; }
        return '';
      }).join('') + `<h2>Observaciones</h2><p>${esc(x.obs || '—')}</p><h2>Conclusión</h2><p>${esc(x.conclusion || '—')}</p>`;
    } else { const sv = selloSrc(); cuerpo = `<div class="aud-bb-pdoc">${limpiar(x.html || '').replace(/<span class="aud-sello-aq" data-f="sello"><\/span>/g, sv ? `<img class="aud-bb-psello" src="${sv}" alt="Sello de la firma">` : '')}</div>`; }
    return `<div class="m-doc aud-mt-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>${esc(String(x.titulo || '').toUpperCase())}</h1><p>${esc(a.entidad)} · período terminado el ${esc(fdl(a.anio + '-12-31'))}${x.ref ? ' · Referencia de P/T: ' + esc(x.ref) : ''}</p></div></header>${cuerpo}<div class="aud-mt-dfi aud-cn-dfi">${fir}</div><p class="aud-mt-pie">${esc(FIRMA)}</p></div>`;
  }
  async function pdfDe(html) {
    if (!window.html2canvas) await A.cargarScript('/app/lib/pdf-salida/html2canvas.min.js');
    if (!(window.jspdf && window.jspdf.jsPDF)) await A.cargarScript('/app/lib/pdf-salida/jspdf.umd.min.js');
    const caja = document.createElement('div'); caja.className = 'aud-mt-fuera'; caja.innerHTML = html; document.body.appendChild(caja);
    try {
      await Promise.all([...caja.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
      const doc = caja.firstElementChild, top0 = doc.getBoundingClientRect().top, docH = doc.offsetHeight, docW = doc.offsetWidth;
      const marcas = [...new Set([...doc.querySelectorAll('tr, h2, h3, p, li, .aud-mt-dfi')].map(e => Math.round(e.getBoundingClientRect().top - top0)))].sort((x, y) => x - y);
      const fz = [...doc.querySelectorAll('hr.pgbreak')].map(e => Math.round(e.getBoundingClientRect().top - top0)).filter(v => v > 40 && v < docH - 20);
      const cv = await window.html2canvas(doc, { scale: 2, backgroundColor: '#ffffff', logging: false });
      const pdf = new window.jspdf.jsPDF({ unit: 'in', format: 'letter' }), W = 8.5, H = 11, M = 0.5, alto = cv.height * W / cv.width, k = cv.height / docH, p1 = docW * H / W, pN = docW * (H - 2 * M) / W;
      if (alto <= H && !fz.length) pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, W, alto);
      else {
        const cortes = [0], cap = () => cortes.length === 1 ? p1 - M * docW / W : pN; let ini = 0;
        for (;;) { const lim = ini + cap(), fv = fz.find(v => v > ini + 40 && v <= lim); if (fv) { cortes.push(fv); ini = fv; continue; } if (docH - ini <= cap()) break; const x = marcas.filter(m => m > ini + 40 && m <= lim).pop() || Math.floor(lim); cortes.push(x); ini = x; }
        cortes.push(docH);
        for (let i = 0; i < cortes.length - 1; i++) { const y = Math.round(cortes[i] * k), h = Math.round((cortes[i + 1] - cortes[i]) * k); if (h <= 0) continue; const c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = h; c2.getContext('2d').drawImage(cv, 0, y, cv.width, h, 0, 0, cv.width, h); if (i) pdf.addPage('letter'); pdf.addImage(c2.toDataURL('image/jpeg', 0.92), 'JPEG', 0, i ? M : 0, W, h * W / cv.width); }
      }
      return pdf.output('blob');
    } finally { caja.remove(); }
  }
  async function aCarpeta(cn, x, file, nombre) {
    const a = Z.a;
    if (A.DEMO) { A.bajarArchivo(file, nombre); A.aviso('En la demo no se guarda en carpetas: el archivo quedó en Descargas.', 8000); return; }
    if (!a.carpeta) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    const k = x.ref || x.id, sub = a.carpeta.v === 2 ? (Z.sub[k] || SUBS[2]) : 'Originales', r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
    x.papel = Object.assign({}, r, { en: new Date().toISOString(), por: A.iniciales() });
    if (await enCola()) { A.aviso('Guardado en ' + (sub === 'Originales' ? 'Originales' : subTxt(sub)) + ': ' + r.nombre, 8000); quieto(cn, () => dibujar(cn)); }
  }
  async function bajarXlsx(c) { await A.cargarScript('/app/lib/jszip/jszip.min.js'); const L = await armarLibro(c), nombre = nombreArch(c.ref + ' ' + c.titulo, 'xlsx'); return [await XL().xlsx(L, nombre), nombre]; }
  const pngChico = (src, maxW, jpg) => new Promise(ok => { const i = new Image(); i.onload = () => { const w = i.naturalWidth || 1, h = i.naturalHeight || 1, k = Math.min(1, maxW / w), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k)); const g = c.getContext('2d'); if (jpg) { g.fillStyle = '#ffffff'; g.fillRect(0, 0, c.width, c.height); } g.drawImage(i, 0, 0, c.width, c.height); ok({ b64: c.toDataURL(jpg ? 'image/jpeg' : 'image/png', 0.9).split(',')[1] || '', w, h }); }; i.onerror = () => ok({ b64: '', w: 1, h: 1 }); i.src = src; });
  function b64Txt(t) { const u = new TextEncoder().encode(t); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); }
  async function bajarWord(d) {
    const a = Z.a, M1 = await pngChico('/marca/membrete/logo-firma-hd.png', 600, true), memb = M1.b64, mw = M1.w, mh = M1.h, sv = selloSrc(), selB = sv ? (await pngChico(sv, 240)).b64 : '';
    const cuerpo = limpiar(d.html || '').replace(/<span class="aud-sello-aq" data-f="sello"><\/span>/g, selB ? '<img src="sello.png" width="101" height="101" alt="Sello de la firma">' : '').replace(/<hr class="pgbreak">/g, '<br clear="all" style="page-break-before:always">');
    const fir = FIRMAS.map(([f, t]) => { const y = firmaDe(d, f); return `<td style="width:33%;border:0;border-top:1px solid #555;padding:4pt 6pt 0 0;vertical-align:top"><span style="font-size:8.5pt;color:#6b5b58">${t}</span><br><b>${y ? esc(y.nombre) : '&nbsp;'}</b><br><span style="font-size:8.5pt;color:#6b5b58">${y ? esc(fdl(String(y.en).slice(0, 10))) : ''}</span></td>`; }).join('');
    const W = 200, H = Math.round(W * mh / mw);
    const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta http-equiv="Content-Type" content="text/html; charset=utf-8"><title>${esc(d.titulo)}</title><!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom></w:WordDocument></xml><![endif]--><style>@page Section1{size:8.5in 11.0in;margin:0.75in 0.9in 0.8in 0.9in}div.Section1{page:Section1}body{font-family:Calibri,Arial,sans-serif;font-size:11pt;color:#2b201e}p{margin:0 0 8pt;line-height:1.35}h1{font-size:15pt;color:#7a2e3b}h2{font-size:12.5pt;color:#2b201e}h3{font-size:11.5pt;color:#7a2e3b}table{border-collapse:collapse}td,th{border:1px solid #999;padding:3pt 5pt;vertical-align:top}.ph{background:#fff3c4}.memb{border-bottom:1.5pt solid #7a2e3b;padding-bottom:6pt;margin-bottom:14pt}.pie{font-size:8.5pt;color:#8a7a76;text-align:center}</style></head><body><div class="Section1">${memb ? `<p class="memb"><img src="membrete.jpg" width="${W}" height="${H}" alt="Firma de Auditoría Monterroso"></p>` : ''}${cuerpo}<p>&nbsp;</p><table style="width:100%;border:0"><tr>${fir}</tr></table><p class="pie">${esc(FIRMA)} · ${esc(a.entidad)} ${esc(a.anio)}</p></div></body></html>`;
    const BD = '----=_AuditOS_' + Date.now().toString(36), lin = b => b.replace(/.{76}/g, '$&\r\n');
    const partes = [['text/html; charset="utf-8"', 'documento.htm', b64Txt(html)], ['image/jpeg', 'membrete.jpg', memb], ['image/png', 'sello.png', selB]].filter(x => x[2]);
    const mht = `MIME-Version: 1.0\r\nContent-Type: multipart/related; boundary="${BD}"; type="text/html"\r\n\r\n` + partes.map(([t, n, b]) => `--${BD}\r\nContent-Type: ${t}\r\nContent-Transfer-Encoding: base64\r\nContent-Location: file:///C:/AuditOS/${n}\r\n\r\n${lin(b)}\r\n`).join('') + `--${BD}--\r\n`;
    const nombre = nombreArch(d.titulo, 'doc'), f = new File([mht], nombre, { type: 'application/msword' }); A.bajarArchivo(f, nombre); return nombre;
  }

  function filtrar(cn, k, v) { const q = nrm(v.trim()); let n = 0; cn.querySelectorAll(`[data-bb-lista="${k}"] [data-bb-k]`).forEach(r => { const si = !q || r.dataset.bbK.includes(q); r.hidden = !si; if (si) n++; }); const s = cn.querySelector(`[data-bb-qn="${k}"]`); if (s) s.textContent = q ? `${n} de ${cn.querySelectorAll(`[data-bb-lista="${k}"] [data-bb-k]`).length}` : ''; }
  const actual = () => { const ab = abierto(); if (!ab) return null; return ab.tipo === 'ced' ? ceds(Z.S)[ab.ref] : reds(Z.S).find(d => d.id === ab.ref); };
  const setRuta = (o, ruta, v) => { const p = ruta.split('|'); let x = o; for (let i = 0; i < p.length - 1; i++) { const k = /^\d+$/.test(p[i]) ? +p[i] : p[i]; if (x[k] == null) x[k] = /^\d+$/.test(p[i + 1]) ? [] : {}; x = x[k]; } x[p[p.length - 1]] = v; };
  function repLib(cn) { const r = cn.querySelector('[data-bb-lres]'); if (r) r.innerHTML = htmlResLib(); }
  function repFil(cn) { const f = cn.querySelector('[data-bb-lfil]'); if (f) f.innerHTML = htmlFiltrosLib(); repLib(cn); }

  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-bb'); if (!raiz) return;
    raiz.addEventListener('input', ev => {
      const t = ev.target, d = t.dataset;
      if (d.bbQ !== undefined) { filtrar(cn, d.bbQ === 'tab' ? 'tab' : d.bbQ, t.value); return; }
      if (d.bbLq !== undefined) { Z.lq = t.value; Z.ln = 60; clearTimeout(Z.tq); Z.tq = setTimeout(() => repLib(cn), 160); return; }
      const x = actual(); if (!x) return;
      if (d.bbC) { x[d.bbC] = t.value; despues(); return; }
      if (d.bbV) { setRuta(x, d.bbV, t.value); despues(); return; }
      if (d.bbDt !== undefined) { x.titulo = t.value; x.mod = new Date().toISOString(); despues(); return; }
      if (d.bbVq !== undefined) { Z.vq = t.value; const v = cn.querySelector('[data-bb-vers]'); if (v) { const pos = t.selectionStart; v.innerHTML = htmlVers(x, ed() && !cerrada(x)); const q = v.querySelector('[data-bb-vq]'); if (q) { q.focus({ preventScroll: true }); try { q.setSelectionRange(pos, pos); } catch (y) { } } } return; }
      if (d.bbVn !== undefined) return;
      if (d.bbPapel !== undefined) { const sl = window.getSelection(), an = sl && sl.anchorNode, el = an && (an.nodeType === 1 ? an : an.parentElement), f = el && el.closest && el.closest('[data-bb-papel] .aud-f'); if (f) { const r = sl.rangeCount ? sl.getRangeAt(0).cloneRange() : null; f.replaceWith(...f.childNodes); if (r) { sl.removeAllRanges(); sl.addRange(r); } } docCambio(cn, x, t); }
    });
    const guardaRango = () => { const p = cn.querySelector('[data-bb-papel]'), sl = window.getSelection(); if (p && sl.rangeCount && p.contains(sl.anchorNode)) Z.rango = sl.getRangeAt(0).cloneRange(); };
    raiz.addEventListener('keyup', guardaRango); raiz.addEventListener('mouseup', guardaRango);
    raiz.addEventListener('change', ev => {
      const t = ev.target, d = t.dataset;
      if (d.bbLsel) { Z.lf[d.bbLsel] = t.value; Z.ln = 60; repLib(cn); return; }
      if (d.bbSub !== undefined) { const x = actual(); if (x) Z.sub[x.ref || x.id] = t.value; return; }
      if (d.bbMx) { const x = actual(); if (!x) return; const [k, i] = d.bbMx.split('|'); x.marcas = x.marcas || {}; x.marcas[k] = x.marcas[k] || []; x.marcas[k][+i] = Object.assign({ x: '', det: '' }, x.marcas[k][+i], { x: t.checked ? 'X' : '' }); t.closest('.aud-bb-mkr').classList.toggle('on', t.checked); despues(); }
    });
    raiz.addEventListener('mousedown', ev => {
      const td = ev.target.closest && ev.target.closest('[data-bb-xl] td.xc'); if (!td || ev.button !== 0) return;
      const c = actual(); if (!c || c.tipo !== 'libro' || !Z.L) return; if (td.querySelector('input,select')) return; ev.preventDefault(); editarCelda(cn, c, td);
    });
    raiz.addEventListener('focusin', ev => {
      const td = ev.target.closest && ev.target.closest('[data-bb-xl] td.xc'); if (!td || ev.target !== td) return;
      const c = actual(); if (c && c.tipo === 'libro' && Z.L) editarCelda(cn, c, td);
    });
    raiz.addEventListener('click', async ev => {
      const ph = ev.target.closest && ev.target.closest('[data-bb-papel] .ph');
      if (ph && ph.closest('[contenteditable="true"]')) { Z.phPadre = ph.parentElement; const s = window.getSelection(), r = document.createRange(); r.selectNodeContents(ph); s.removeAllRanges(); s.addRange(r); return; }
      const b = ev.target.closest('button'); if (!b || b.disabled) return; const ds = b.dataset;
      if (ds.bbTab) { Z.tab = ds.bbTab; raiz.querySelectorAll('[data-bb-tab]').forEach(y => { const s = y.dataset.bbTab === Z.tab; y.setAttribute('aria-pressed', String(s)); y.setAttribute('aria-selected', String(s)); }); const cu = raiz.querySelector('[data-bb-cuerpo]'); if (cu) quieto(cn, () => { cu.innerHTML = htmlTab(); }); return; }
      if (ds.bbLm !== undefined) { Z.lf.m = ds.bbLm; Z.lf.f = ''; Z.ln = 60; quieto(cn, () => repFil(cn)); return; }
      if ('bbLuso' in ds) { Z.lf.uso = !Z.lf.uso; Z.ln = 60; quieto(cn, () => repFil(cn)); return; }
      if ('bbLquitar' in ds) { Z.lf = { m: '', f: '', a: '', o: '', t: '', uso: false }; Z.ln = 60; quieto(cn, () => repFil(cn)); return; }
      if ('bbLmas' in ds) { Z.ln += 60; quieto(cn, () => repLib(cn)); return; }
      if (ds.bbUso) { if (!Z.a || !ed()) return; const k = +ds.bbUso, e = Z.lib.lib[k]; Z.S.biblioUso = Z.S.biblioUso || []; const i = Z.S.biblioUso.findIndex(x => x.k === k); if (i >= 0) Z.S.biblioUso.splice(i, 1); else Z.S.biblioUso.push({ k, t: e.t, f: A.hoyISO() }); b.disabled = true; if (await enCola()) quieto(cn, () => (Z.lf.uso ? repFil(cn) : (() => { const u = enUso(k); b.setAttribute('aria-pressed', String(u)); b.className = 'm-btn m-btn-sm ' + (u ? 'm-btn-primario' : 'm-btn-secundario'); b.innerHTML = u ? '<span class="aud-bb-lg">✓ En mi auditoría</span><span class="aud-bb-sh">✓ En uso</span>' : '<span class="aud-bb-lg">＋ Usar en mi auditoría</span><span class="aud-bb-sh">＋ Usar</span>'; b.title = u ? 'Quitarla de las que usas en esta auditoría' : 'Marcarla como usada en esta auditoría'; b.closest('.aud-bb-lf').classList.toggle('uso', u); const ch = cn.querySelector('[data-bb-luso]'); if (ch) ch.textContent = `Las que uso (${usos().length})`; })())); if (b.isConnected) b.disabled = false; return; }
      if (ds.bbAb) { const [t, r] = ds.bbAb.split('|'); if (t === 'ced') { b.disabled = true; try { await Promise.all([catalogo(), motor()]); } catch (x) { } } abrirEn(cn, t, r); return; }
      if (ds.bbProg) { const P = window.MonterrosoAudProg; if (!P || !P.agregarKit) { A.aviso('Agrégalo desde 02.5 Programa de auditoría.'); A.ir('aud-programa'); return; } b.disabled = true; await P.programas(); Z.S.secciones = Z.S.secciones || []; Z.S.proc = Z.S.proc || []; Z.S.hitos = Z.S.hitos || []; Z.S.asig = Z.S.asig || {}; Z.S.equipo = Z.S.equipo || {}; const n = P.agregarKit(Z.S, ds.bbProg); if (!n) { A.aviso('Ese programa ya está en el programa de la auditoría.'); b.disabled = false; return; } if (await enCola()) { A.aviso(`Se agregaron ${n} procedimientos de ${ds.bbProg} al programa de la auditoría.`, 6000); quieto(cn, () => { const cu = raiz.querySelector('[data-bb-cuerpo]'); if (cu) cu.innerHTML = htmlTab(); }); } else b.disabled = false; return; }
      if (ds.bbPdel) { if (!Z.a || !ed()) return; const P = PG(), k = ds.bbPdel, S = Z.S, secs = (S.secciones || []).filter(s => s.kit === k).map(s => s.id), L = (S.proc || []).filter(p => secs.includes(p.sec)), n = L.filter(p => p.respuesta || p.estado !== 'pendiente').length, nom = (Z.cat.prog[k] || {}).n || k, rep = () => quieto(cn, () => { const cu = raiz.querySelector('[data-bb-cuerpo]'); if (cu) cu.innerHTML = htmlTab(); });
        if (!P || !P.quitarKit) { A.aviso('Quítalo desde 02.5 Programa de auditoría.'); A.ir('aud-programa'); return; }
        P.hojaQuitar('¿Quitar ' + k + ' · ' + nom + '?', `Se quita de la auditoría de ${esc(Z.a.entidad)} ${esc(Z.a.anio)} con sus ${L.length} procedimientos${n ? `, <b>${n === 1 ? 'uno de ellos ya trabajado' : n + ' de ellos ya trabajados'}</b>` : ''}.`, 'Quitar', async m => { P.quitarKit(S, k, m); if (!(await enCola())) return false; A.aviso(`Se quitó ${k}. Sigue en la lista como «Quitado».`); rep(); }); return; }
      if (ds.bbKin) { if (!Z.a || !ed()) return; const P = PG(); if (!P || !P.meterKit) return; b.disabled = true; if (!P.meterKit(Z.S, ds.bbKin)) { b.disabled = false; return; } if (await enCola()) { A.aviso(`${ds.bbKin} regresó tal como estaba.`); quieto(cn, () => { const cu = raiz.querySelector('[data-bb-cuerpo]'); if (cu) cu.innerHTML = htmlTab(); }); } else b.disabled = false; return; }
      if (ds.bbQin) { if (!Z.a || !ed()) return; const [t, r] = ds.bbQin.split('|'); b.disabled = true; if (!(t === 'ced' ? meterCed(r) : meterDoc(r))) { b.disabled = false; return; } if (await enCola()) { A.aviso('Regresó a la auditoría tal como estaba.'); quieto(cn, () => dibujar(cn)); } else b.disabled = false; return; }
      if (ds.bbLista) { const G = window.MonterrosoAudGen, k = ds.bbLista; if (!ceds(Z.S)[k]) { if (!G || !G.nuevaLista) { A.aviso('Créala en Papeles generales.'); A.ir('aud-generales'); return; } b.disabled = true; await G.listas(); ceds(Z.S)[k] = G.nuevaLista(k); if (!(await enCola())) { b.disabled = false; return; } } if (G) Object.assign(G._Z, { a: Z.a, ref: k }); A.ir('aud-generales'); return; }
      if (ds.bbCuest) { if (window.MonterrosoAudCon) window.MonterrosoAudCon._Z.tab = ds.bbCuest; A.ir('aud-cliente'); return; }
      if (ds.bbMatriz) { const CI = window.MonterrosoAudCI && window.MonterrosoAudCI._Z; if (CI) Object.assign(CI, { a: Z.a, tab: 'mr', mt: ds.bbMatriz }); A.ir('aud-ci'); return; }
      if (ds.bbHoja) { b.disabled = true; try { await Promise.all([catalogo(), motor()]); await crearHoja(cn, ds.bbHoja); } catch (x) { A.aviso('No se pudo crear la hoja: ' + (x.message || x), 8000); } if (b.isConnected) b.disabled = false; return; }
      if (ds.bbNat) { const [k, i] = ds.bbNat.split('|').map(Number); b.disabled = true; const t0 = b.textContent; b.textContent = 'Abriendo…'; await abrirNativa(cn, k, i); if (b.isConnected) { b.disabled = false; b.textContent = t0; } return; }
      if (ds.bbPlant) { b.disabled = true; await crearPlant(cn, ds.bbPlant); if (b.isConnected) b.disabled = false; return; }
      if (ds.bbForm) { b.disabled = true; await crearForm(cn, ds.bbForm); if (b.isConnected) b.disabled = false; return; }
      if ('bbGrande' in ds) { const sec = b.closest('.aud-bb-libro'), on = !sec.classList.contains('grande'), poner = v => { sec.classList.toggle('grande', v); b.setAttribute('aria-pressed', String(v)); b.textContent = v ? 'Volver al tamaño normal' : 'Ver en grande'; b.title = v ? 'Regresa el libro a su lugar (Esc)' : 'Abre el libro en toda la pantalla para ver todas sus columnas; Esc lo regresa'; };
        poner(on); if (on) { const esc2 = e => { if (e.key === 'Escape' && sec.classList.contains('grande')) { poner(false); document.removeEventListener('keydown', esc2); } }; document.addEventListener('keydown', esc2); } return; }
      if ('bbVolver' in ds) { Z.ab = null; dibujar(cn); arriba(cn); return; }
      const x = actual(); if (!x) return;
      if (ds.bbSh !== undefined) { x.act = +ds.bbSh; Z.L.act = x.act; Z.filas = 250; quieto(cn, () => pintarHoja(cn, x, Z.L)); despues(); return; }
      if ('bbXlfilas' in ds) { Z.filas += 250; quieto(cn, () => pintarHoja(cn, x, Z.L)); return; }
      if (ds.bbFadd) { x.tablas = x.tablas || {}; (x.tablas[ds.bbFadd] = x.tablas[ds.bbFadd] || []).push({}); if (await enCola()) quieto(cn, () => dibujar(cn)); return; }
      if (ds.bbFdel) { const [k, i] = ds.bbFdel.split('|'); A.confirmar('¿Quitar esta fila?', 'Se quita la fila con lo que tenga escrito.', 'Quitar', async () => { x.tablas[k].splice(+i, 1); if (await enCola()) quieto(cn, () => dibujar(cn)); }); return; }
      if (ds.bbFx) { const p = cn.querySelector('[data-bb-papel]'); if (!p) return; p.focus({ preventScroll: true }); const sl = window.getSelection(); if (Z.rango && p.contains(Z.rango.startContainer) && !(sl.rangeCount && p.contains(sl.anchorNode))) { sl.removeAllRanges(); sl.addRange(Z.rango); }
        const k = ds.bbFx, tx = sl.rangeCount ? sl.toString() : '';
        if (k === 'h2' || k === 'p') document.execCommand('formatBlock', false, k);
        else if (k === 'tabla') document.execCommand('insertHTML', false, `<table><tbody>${'<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>'.repeat(3)}</tbody></table><p><br></p>`);
        else if (k === 'ph') document.execCommand('insertHTML', false, `<span class="ph">[${esc(tx.replace(/^\[|\]$/g, '').trim() || 'dato')}]</span>&nbsp;`);
        else if (k === 'sello') document.execCommand('insertHTML', false, '<span class="aud-sello-aq" data-f="sello" contenteditable="false" title="Sello de la firma" role="img" aria-label="Sello de la firma"></span>&nbsp;');
        else document.execCommand(k, false, null);
        docCambio(cn, x, p); guardaRango(); return; }
      if (ds.bbCampo) { const p = cn.querySelector('[data-bb-papel]'); if (!p) return; const V = valores(), k = ds.bbCampo; if (V[k] == null) return; p.focus({ preventScroll: true }); const sl = window.getSelection(); if (Z.rango && p.contains(Z.rango.startContainer)) { sl.removeAllRanges(); sl.addRange(Z.rango); } else { const r = document.createRange(); r.selectNodeContents(p); r.collapse(false); sl.removeAllRanges(); sl.addRange(r); } document.execCommand('insertHTML', false, campoHtml(k, V) + (k[0] === '@' ? '' : '&nbsp;')); docCambio(cn, x, p); guardaRango(); return; }
      if (ds.bbPh !== undefined || 'bbPhsig' in ds) { const p = cn.querySelector('[data-bb-papel]'); if (!p) return; const L = [...p.querySelectorAll('.ph')]; if (!L.length) return; let i = 0; if (ds.bbPh !== undefined) i = +ds.bbPh; else { const sl = window.getSelection(), an = sl.rangeCount && p.contains(sl.anchorNode) ? sl.anchorNode : Z.rango && p.contains(Z.rango.startContainer) ? Z.rango.startContainer : null; if (an) { const des = L.findIndex(y => !y.contains(an) && (an.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING)); i = des >= 0 ? des : 0; } } const ph = L[i] || L[0]; if (ed() && !cerrada(x)) { p.focus({ preventScroll: true }); Z.phPadre = ph.parentElement; const sl = window.getSelection(), r = document.createRange(); r.selectNodeContents(ph); sl.removeAllRanges(); sl.addRange(r); Z.rango = r.cloneRange(); } ph.scrollIntoView({ block: 'center', behavior: 'smooth' }); ph.classList.add('aud-bb-phon'); setTimeout(() => ph.classList.remove('aud-bb-phon'), 1200); return; }
      if ('bbVsave' in ds) { const n = cn.querySelector('[data-bb-vn]'), nom = n ? n.value.trim() : ''; versionar(x, 'Guardada a mano', nom); if (await enCola()) { A.aviso(`Versión v${x.vers[0].n} guardada.`, 4000); quieto(cn, () => { const v = cn.querySelector('[data-bb-vers]'); if (v) v.innerHTML = htmlVers(x, ed() && !cerrada(x)); }); } return; }
      if (ds.bbVcmp) { const v = (x.vers || []).find(y => y.n === +ds.bbVcmp); if (v) compararVer(v, x); return; }
      if (ds.bbVres) { const v = (x.vers || []).find(y => y.n === +ds.bbVres); if (!v) return; A.confirmar(`¿Volver a la v${v.n}?`, 'El texto vuelve a como estaba en esa versión. Lo de ahora queda guardado como otra versión.', 'Volver a esta', async () => { versionar(x, `Antes de volver a la v${v.n}`); x.html = v.html; x.titulo = v.titulo || x.titulo; x.mod = new Date().toISOString(); refrescar(x); if (await enCola()) { A.aviso(`El documento quedó como la v${v.n}.`, 5000); quieto(cn, () => dibujar(cn)); } }); return; }
      if (ds.bbFirmar) { const f = ds.bbFirmar, go = async () => { if (x.html != null && (f === 'elaboro' || f === 'autorizo')) { refrescar(x); versionar(x, f === 'autorizo' ? 'Al autorizarlo' : 'Al firmar «Elaboró»'); } x.firmas = x.firmas || {}; x.firmas[f] = { nombre: (A.S.yo && A.S.yo.usuario) || A.iniciales(), email: yo(), en: new Date().toISOString() }; if (await enCola()) { A.aviso(f === 'autorizo' ? 'Autorizado: queda cerrado.' : 'Firmado.'); quieto(cn, () => dibujar(cn)); } };
        if (f === 'autorizo') { const n = x.html != null ? faltan(x) : 0; A.confirmar('¿Autorizar?', `Al autorizar «${esc(x.ref || x.titulo)}», queda cerrado para cambios hasta que alguien de Administración lo reabra.${n ? ` Todavía hay ${n} ${n === 1 ? 'dato' : 'datos'} entre corchetes.` : ''}`, 'Autorizar', go); } else go(); return; }
      if (ds.bbQuitar) { delete x.firmas[ds.bbQuitar]; if (await enCola()) quieto(cn, () => dibujar(cn)); return; }
      if ('bbReabrir' in ds) { A.confirmar('¿Reabrir?', 'Se quita la firma de autorización y se puede volver a cambiar. Queda en el historial.', 'Reabrir', async () => { delete x.firmas.autorizo; x.version = (x.version || 1) + 1; if (await enCola()) quieto(cn, () => dibujar(cn)); }); return; }
      if ('bbBorrar' in ds) { const P = PG(), doc = x.html != null, go = async m => { const q = QQ(Z.S); if (doc) { Z.S.redaccion = reds(Z.S).filter(d => d !== x); q.red.push(Object.assign(marcaQ(m), { d: x })); } else { delete ceds(Z.S)[x.ref]; q.ced[x.ref] = Object.assign(marcaQ(m), { c: x }); } Z.ab = null; Z.L = null; if (!(await enCola())) return false; A.aviso('Quitado. Sigue en «En esta auditoría» como «Quitado».'); dibujar(cn); arriba(cn); };
        if (P && P.hojaQuitar) P.hojaQuitar(doc ? '¿Quitar este documento?' : '¿Quitar este papel?', `Se quita «${esc(x.ref || x.titulo)}» de la auditoría con lo que ya tiene escrito.`, 'Quitar', go); else A.confirmar(doc ? '¿Quitar este documento?' : '¿Quitar este papel?', `Se quita «${esc(x.ref || x.titulo)}» de la auditoría. Sigue en la lista como «Quitado».`, 'Quitar', () => go('')); return; }
      if ('bbXlsx' in ds) { b.disabled = true; try { const [f, n] = await bajarXlsx(x); A.bajarArchivo(f, n); A.aviso('Excel descargado: ' + n, 6000); } catch (y) { A.aviso('No se pudo armar el Excel: ' + (y.message || y), 9000); } if (b.isConnected) b.disabled = false; return; }
      if ('bbXlcar' in ds) { b.disabled = true; try { const [f, n] = await bajarXlsx(x); await aCarpeta(cn, x, f, n); } catch (y) { A.aviso('No se pudo guardar: ' + (y.message || y), 9000); } if (b.isConnected) b.disabled = false; return; }
      if ('bbWord' in ds) { b.disabled = true; try { if (ed() && refrescar(x)) despues(); const n = await bajarWord(x); A.aviso('Word en Descargas: ' + n, 6000); } catch (y) { A.aviso('No se pudo armar el Word: ' + (y.message || y), 9000); } if (b.isConnected) b.disabled = false; return; }
      if ('bbPdf' in ds) { b.disabled = true; if (x.html != null && ed() && refrescar(x)) despues(); try { const n = nombreArch((x.ref ? x.ref + ' ' : '') + x.titulo, 'pdf'), bl = await pdfDe(htmlPapelPDF(x)); await aCarpeta(cn, x, new File([bl], n, { type: 'application/pdf' }), n); } catch (y) { A.aviso('No se pudo armar el PDF: ' + (y.message || y), 9000); } if (b.isConnected) b.disabled = false; }
    });
  }
  function difPal(a, b) {
    const A1 = a.split(/(\s+)/).filter(Boolean), B1 = b.split(/(\s+)/).filter(Boolean), n = A1.length, m = B1.length;
    if (n * m > 4e6) return `<p class="m-texto-suave">El documento es muy largo para marcar los cambios palabra por palabra.</p><p>${esc(b)}</p>`;
    const T = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) T[i][j] = A1[i] === B1[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
    let i = 0, j = 0, o = '';
    while (i < n && j < m) { if (A1[i] === B1[j]) { o += esc(A1[i]); i++; j++; } else if (T[i + 1][j] >= T[i][j + 1]) { o += `<del>${esc(A1[i])}</del>`; i++; } else { o += `<ins>${esc(B1[j])}</ins>`; j++; } }
    while (i < n) o += `<del>${esc(A1[i++])}</del>`; while (j < m) o += `<ins>${esc(B1[j++])}</ins>`;
    return o.replace(/<\/del><del>/g, '').replace(/<\/ins><ins>/g, '');
  }
  function compararVer(v, d) {
    const bloques = h => { const t = document.createElement('template'); t.innerHTML = h || ''; t.content.querySelectorAll('br').forEach(x => x.replaceWith(' ')); return [...t.content.querySelectorAll('h1,h2,h3,p,li,td,th')].filter(e => !e.querySelector('p,li,td,th')).map(e => e.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n'); };
    const a = bloques(v.html), b = bloques(d.html), cuerpo = a === b ? '<p>No hay cambios en el texto.</p>' : difPal(a, b).split('\n').map(l => `<p>${l}</p>`).join('');
    A.abrirHoja(`Cambios de la v${v.n} a lo de ahora`, `<div class="erp-hoja-cuerpo aud-bb-dif"><p class="m-texto-suave">v${v.n} · ${esc(fhv(v.en))} · ${esc(v.por || '')}${v.nombre || v.motivo ? ' · ' + esc(v.nombre || v.motivo) : ''}. <del>Tachado</del>: lo que se quitó. <ins>Subrayado</ins>: lo que se agregó.</p><div class="aud-bb-difc">${cuerpo}</div></div>`);
  }
  function docCambio(cn, d, p) {
    p.querySelectorAll('.ph').forEach(s => { if (!/^\s*\[/.test(s.textContent)) s.replaceWith(document.createTextNode(s.textContent)); });
    if (Z.phPadre && Z.phPadre.isConnected && p.contains(Z.phPadre)) Z.phPadre.querySelectorAll('span:not([class])').forEach(s => { const st = String(s.getAttribute('style') || '').trim().replace(/;\s*$/, ''); if (/^background(-color)?\s*:[^;]+$/i.test(st)) { const sel = window.getSelection(), en = sel.rangeCount && s.contains(sel.anchorNode), t = document.createTextNode(s.textContent); s.replaceWith(t); if (en) { const r = document.createRange(); r.setStart(t, t.length); r.collapse(true); sel.removeAllRanges(); sel.addRange(r); } } });
    d.html = limpiar(p.innerHTML); d.mod = new Date().toISOString(); despues();
    const pc = cn.querySelector('[data-bb-pc]'); if (pc) pc.innerHTML = htmlPC(d);
    const n = faltan(d), f = cn.querySelector('[data-bb-falta]'); if (f) { f.textContent = n ? `Faltan ${n} ${n === 1 ? 'dato' : 'datos'} entre corchetes` : 'Sin datos pendientes'; f.classList.toggle('n-medio', !!n); }
  }

  const celIgual = (x, y) => (x ? (x.f != null ? '=' + x.f : x.v == null ? '' : String(x.v)) : '') === (y ? (y.f != null ? '=' + y.f : y.v == null ? '' : String(y.v)) : '');
  function diferencias(base, L) {
    const ed = {}, dim = {};
    L.sh.forEach((sh, si) => {
      const b = base.sh[si] || { c: {}, R: 0, C: 0 }, m = {};
      Object.entries(sh.c || {}).forEach(([k, v]) => { if (!celIgual(b.c[k], v) || !!v.o !== !!(b.c[k] && b.c[k].o)) { const o = Object.assign({}, v); if (b.c[k] && b.c[k].s != null && o.s == null) o.s = b.c[k].s; m[k] = o; } });
      Object.keys(b.c || {}).forEach(k => { if (!(sh.c || {})[k] && (b.c[k].v != null || b.c[k].f != null)) m[k] = null; });
      if (Object.keys(m).length) ed[si] = m;
      if (sh.R > b.R || sh.C > b.C) dim[si] = [Math.max(sh.R, b.R), Math.max(sh.C, b.C)];
    });
    return { ed, dim };
  }
  function valorViejo(raw) {
    if (raw == null) return null; if (typeof raw === 'number' || typeof raw === 'boolean') return { v: raw };
    const s = String(raw); if (s[0] === '=') return { f: s.slice(1) };
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s.trim()); if (m) return { v: serial(+m[1], +m[2], +m[3]) };
    const p = entradaXL(s); return p.f !== undefined ? { f: p.f } : p.v === null ? null : { v: p.v };
  }
  function libroDeHoja(c, T) {
    const fS = t => ({ t: 2, n: 3, i: 4, p: 5, d: 6, g: 7 })[t] || 2, X = XL(), hdr = c.hdr || [], tot = c.tot || [], lab = c.lab || [];
    const sh = { n: String((T && T.n) || c.titulo || 'Hoja').slice(0, 31), R: c.nr || 1, C: c.nc || 1, c: {}, w: {}, m: [] };
    Object.entries(c.cells || {}).forEach(([ref, raw]) => {
      const p = X.ref(String(ref)); if (!p) return; const o = valorViejo(raw); if (!o) return; const L = X.cl(p[1]);
      o.s = hdr.includes(p[0]) ? 0 : tot.includes(p[0]) ? (o.f != null ? 8 : 9) : lab.includes(p[0]) && p[1] === 1 ? 1 : fS((c.cf || {})[ref] || (c.fmt || {})[L]);
      sh.c[p[0] + ',' + p[1]] = o; if (p[0] > sh.R) sh.R = p[0]; if (p[1] > sh.C) sh.C = p[1];
    });
    Object.entries(c.wid || {}).forEach(([L, px]) => { const q = X.ref(L + '1'); if (q) sh.w[q[1]] = Math.max(6, Math.round(((+px || 110) - 5) / 7)); });
    return { st: hojaLibro({ n: 'x', cols: [['', 't']], rows: 0 }, 2000).st, sh: [sh] };
  }
  const base0 = c => { const o = JSON.parse(JSON.stringify(c)); ['libro', 'cells', 'nc', 'nr', 'fmt', 'cf', 'wid', 'hdr', 'tot', 'lab', 'hoja', 'nivel', 'rubro'].forEach(k => delete o[k]); return Object.assign(o, { nivel: 'lista', tipo: 'libro', padre: 'GEN', padreAuditOS: c.padre && c.padre !== 'GEN' ? c.padre : undefined, ed: {}, dim: {}, act: 0 }); };
  async function convertir(c, anio) {
    if (c.tipo === 'form') return Object.assign(JSON.parse(JSON.stringify(c)), { padre: 'GEN', padreAuditOS: c.padre && c.padre !== 'GEN' ? c.padre : undefined });
    if (c.tipo === 'hoja') {
      const T = Z.cat.hojas[c.hoja], L = libroDeHoja(c, T), o = base0(c);
      if (!T) return Object.assign(o, { libro: L });
      const r = diferencias(hojaLibro(T, anio), L); return Object.assign(o, { bib: { hoja: c.hoja, anio }, ed: r.ed, dim: r.dim });
    }
    const L = c.libro, o = base0(c); if (!L || !L.sh) return null; delete L._ctx;
    const nat = L.lib != null && !L.doc ? Z.lib.nat[L.lib] : null;
    if (nat) {
      const can = nat[0], m = /\.(\d+)$/.exec(String(c.ref)), i = nat[1].length > 1 && m ? +m[1] - 1 : 0;
      try { const P = await plantilla(can), p = P[i]; if (p && p.ty === 'xl' && p.d.sh.length === L.sh.length) { const r = diferencias(p.d, L); return Object.assign(o, { bib: { k: can, i, lib: L.lib }, ed: r.ed, dim: r.dim, act: L.act || 0 }); } } catch (x) { }
    }
    return Object.assign(o, { libro: L, act: L.act || 0 });
  }
  async function prepararNube(d) {
    Z.nube = null; if (!d) return;
    const ce = Object.values(d.cedulas || {}).filter(c => c && c.ref && ['libro', 'hoja', 'form'].includes(c.tipo)), rd = (d.redaccion || []).filter(x => x && x.id), uso = (d.biblioUso || []).filter(x => x && x.k != null);
    if (!ce.length && !rd.length && !uso.length) return;
    await Promise.all([catalogo(), libreria(), motor()]);
    const anio = String((d.encargo || {}).fin || '').slice(0, 4) || String(new Date().getFullYear() - 1), ced = [];
    for (const c of ce) { try { const x = await convertir(c, anio); if (x) ced.push(x); } catch (e) { } }
    Z.nube = { d, ced, red: rd.map(x => { const o = JSON.parse(JSON.stringify(x)); delete o.versiones; return o; }), uso };
  }
  function parteNube(d, S) {
    const N = Z.nube; if (!N || N.d !== d) return null;
    const C = S.cedulas || {}, R = S.redaccion || [], U = new Set((S.biblioUso || []).map(x => x.k));
    const nc = N.ced.filter(c => !C[c.ref]), nr = N.red.filter(x => !R.some(y => y.id === x.id)), nu = N.uso.filter(x => !U.has(x.k));
    if (!nc.length && !nr.length && !nu.length) return null;
    const sal = (N.ced.length - nc.length) + (N.red.length - nr.length), cnt = (n, a, b) => `${n} ${n === 1 ? a : b}`;
    const nube = [nc.filter(c => c.tipo === 'libro').length && cnt(nc.filter(c => c.tipo === 'libro').length, 'libro u hoja de cálculo', 'libros y hojas de cálculo'), nc.filter(c => c.tipo === 'form').length && cnt(nc.filter(c => c.tipo === 'form').length, 'formato de TI', 'formatos de TI'), nr.length && cnt(nr.length, 'documento', 'documentos'), nu.length && cnt(nu.length, 'plantilla en «Las que uso»', 'plantillas en «Las que uso»')].filter(Boolean).join(', ') + (sal ? ` · ${cnt(sal, 'ya está en el ERP y no se toca', 'ya están en el ERP y no se tocan')}` : '');
    return { k: 'biblioteca', t: 'Biblioteca (libros, hojas, formatos de TI y documentos)', nube, erp: '', aplicar: () => {
      S.cedulas = S.cedulas || {}; nc.forEach(c => { if (!S.cedulas[c.ref]) S.cedulas[c.ref] = c; });
      S.redaccion = (S.redaccion || []).concat(nr.filter(x => !(S.redaccion || []).some(y => y.id === x.id)));
      S.biblioUso = (S.biblioUso || []).concat(nu.filter(x => !(S.biblioUso || []).some(y => y.k === x.k)));
      Z.L = null; Z.Lk = '';
    } };
  }

  async function abrir(ref, tipo, desde) {
    const a = E() && E().activa(); if (!a) { A.ir('aud-auditorias'); return; }
    Z.ab = { vista: 'aud-bibcli', tipo: tipo || 'ced', ref, aud: a.id, desde }; A.ir('aud-bibcli');
  }
  const NOMV = { 'aud-universo': 'Universo de auditoría', 'aud-planint': 'Plan anual', 'aud-visitas': 'Visitas e inspecciones', 'aud-ihal': 'Hallazgos y plan de acción', 'aud-iinf': 'Informes', 'aud-propcli': 'Propuestas', 'aud-legal': 'Encargo', 'aud-indep': 'Independencia', 'aud-cliente': '02.1 Conocimiento del cliente', 'aud-balanza': 'Balanza y estados', 'aud-materialidad': 'Materialidad', 'aud-ci': '02.4 Riesgos y control interno', 'aud-programa': '02.5 Programa de auditoría', 'aud-plazos': 'Plazos y horas', 'aud-bg': 'Centralizadora del balance', 'aud-er': 'Estado de resultados', 'aud-flujo': 'Flujo de efectivo', 'aud-tesoreria': 'Tesorería', 'aud-antig': 'Antigüedad e inventario', 'aud-fiscal': 'Impuesto sobre la renta', 'aud-iva': 'IVA', 'aud-planilla': 'Planilla y prestaciones', 'aud-patrimonio': 'Patrimonio', 'aud-confirmaciones': 'Confirmaciones', 'aud-cumplimiento': 'Cumplimiento de leyes', 'aud-muestreo': 'Muestreo', 'aud-ajustes': 'Ajustes', 'aud-razones': 'Analítica final', 'aud-posteriores': 'Hechos posteriores', 'aud-memo': 'Memorando de conclusión', 'aud-hallazgos': 'Carta a la gerencia', 'aud-estados': 'Estados y notas', 'aud-opinion': 'Opinión', 'aud-corresp': 'Correspondencia', 'aud-cierre': 'Cierre' };
  let PASOS = null;
  async function pasos() { if (!PASOS) PASOS = await json('/app/auditos-datos/lib-pasos.json'); return PASOS; }
  const deLib = k => deLibS(Z.S, k);
  function deLibS(S, k) {
    const nat = Z.lib && Z.lib.nat[k]; if (!S || !nat) return [];
    const can = nat[0], out = [];
    Object.values(ceds(S)).forEach(c => { const b = c && c.bib; if (b && (b.lib === k || b.k === can)) out.push({ tipo: 'ced', ref: c.ref, i: b.i || 0, t: c.titulo || c.ref, ok: cerrada(c) }); });
    reds(S).forEach(d => { const b = d.lib; if (b && (b.from === k || b.k === can)) out.push({ tipo: 'doc', ref: d.id, i: b.i || 0, t: d.titulo, ok: cerrada(d) }); });
    return out;
  }
  function filaPaso(e, vista) {
    const L = Z.lib, nat = L.nat[e.k], ex = EXT[e.e] || e.e || 'Archivo', ya = deLib(e.k), e2 = ed(), d0 = dis(e2, 'No puedes cambiar esta auditoría');
    const idx = nat ? ((PASOS.u || {})[e.k] || nat[1].map((p, i) => i)) : [], rep = nat ? new Set(idx.map(i => nat[1][i][0])).size < idx.length : false;
    const nom = (i, j) => idx.length === 1 ? '' : rep ? `parte ${j + 1}` : String(nat[1][i][0]).slice(0, 28);
    const drive = `<a class="m-btn m-btn-secundario m-btn-sm" href="${esc(urlDrive(e))}" target="_blank" rel="noopener" title="${nat ? 'Abre el archivo original en Google Drive' : 'Material de consulta: abre el archivo en Google Drive'}">${nat ? 'Original en Drive' : 'Consultar en Drive'}</a>`;
    const bts = idx.map((i, j) => { const p = nat[1][i], hecho = ya.find(x => x.i === i && (x.tipo === 'ced') === (p[1] === 'xl')), n = nom(i, j);
      return hecho ? bt(`data-bb-pab="${hecho.tipo}|${esc(hecho.ref)}|${esc(vista)}"`, 'Abrir' + (n ? ' ' + esc(n) : ''), 'Abre el papel que ya está en esta auditoría' + (hecho.tipo === 'ced' ? ' (' + hecho.ref + ')' : ''))
        : bt(`data-bb-pcrea="${e.k}|${i}|${esc(vista)}"`, n ? 'Crear ' + esc(n) : 'Crear en esta auditoría', p[1] === 'xl' ? 'Crea el libro de trabajo en esta auditoría y lo abre' : 'Crea el documento en esta auditoría y lo abre', d0); }).join('');
    const hechos = idx.filter(i => ya.some(x => x.i === i)), todos = ya.length && ya.every(x => x.ok);
    const est = hechos.length ? `<span class="aud-ci-ok">✓ ${todos ? 'Autorizado' : idx.length > 1 && hechos.length < idx.length ? `${hechos.length} de ${idx.length} en la auditoría` : 'En esta auditoría'}</span>` : nat ? '' : '<span class="aud-ci-niv">Consulta</span>';
    return `<div class="aud-ci-ar aud-bb-r" data-bb-k="${esc(nrm((e.c || '') + ' ' + e.t))}"><div class="aud-ci-arn"><b>${e.c ? esc(String(e.c).slice(0, 14)) + ' · ' : ''}${esc(e.t)}</b><small>${esc(ex)}${e.m.includes('E') ? '' : ' · ' + esc(L.mod[e.m[0]] || '')}${nat ? '' : ' · se consulta en Drive'}</small></div><div class="aud-ci-are">${est}</div><div class="aud-bb-acc">${bts}${drive}</div></div>`;
  }
  async function enPaso(cn, vista) {
    if (!NOMV[vista] || !Z || !E()) return; const a = E().activa(); if (!a) return;
    const app = cn.querySelector('.aud-app'); if (!app || app._bbCorre || app.querySelector(':scope > .aud-bb-paso')) return; app._bbCorre = true;
    let P; try { [P] = await Promise.all([pasos(), libreria()]); if (!Z.a || Z.a.id !== a.id || !Z.S) await cargar(a); } catch (x) { app._bbCorre = false; return; }
    app._bbCorre = false; if (!app.isConnected || app.querySelector(':scope > .aud-bb-paso')) return;
    const L = Z.lib, ks = Object.entries(P.v).filter(([k, v]) => v.includes(vista) && !(vista === 'aud-programa' && P.p[k])).map(([k]) => L.lib[+k]).filter(Boolean); if (!ks.length) return;
    const n = ks.filter(e => deLib(e.k).length).length, abierto0 = !!Z.pasoAb[vista];
    const sec = document.createElement('details'); sec.className = 'aud-card aud-bb-paso'; sec.open = abierto0;
    sec.innerHTML = `<summary title="Las plantillas de la Biblioteca que se usan en este paso"><b>De la Biblioteca para este paso</b><small>${ks.length} ${ks.length === 1 ? 'plantilla' : 'plantillas'}${n ? ` · ${n} ya en esta auditoría` : ''}</small></summary><p class="m-texto-suave">Lo que crees aquí queda en esta auditoría, en «En esta auditoría» de la Biblioteca y en Papeles generales.</p>${ks.length > 12 ? `<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar plantilla</span><input type="search" data-bb-pq placeholder="Código o nombre" autocomplete="off"></label></div>` : ''}<div class="aud-ci-ars">${ks.map(e => filaPaso(e, vista)).join('')}</div><p class="m-texto-suave" data-bb-pqn hidden>Ninguna coincide.</p>`;
    sec.addEventListener('toggle', () => { Z.pasoAb[vista] = sec.open; });
    sec.addEventListener('input', ev => { const t = ev.target; if (!('bbPq' in t.dataset)) return; const q = nrm(t.value).trim(); let k = 0; sec.querySelectorAll('[data-bb-k]').forEach(r => { const si = !q || r.dataset.bbK.includes(q); r.hidden = !si; if (si) k++; }); const z = sec.querySelector('[data-bb-pqn]'); if (z) z.hidden = k > 0; });
    sec.addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b || b.disabled) return; const ds = b.dataset;
      if (ds.bbPcrea) { const [k, i, v] = ds.bbPcrea.split('|'); Z.pend = { k: +k, i: +i, desde: v, aud: a.id }; A.ir('aud-libcli'); return; }
      if (ds.bbPab) { const [t, r, v] = ds.bbPab.split('|'); abrir(r, t, v); } });
    app.appendChild(sec);
  }
  const hoyIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const serialIso = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? serial(+m[1], +m[2], +m[3]) : null; };
  function datosDe(a, S) {
    S = S || {}; const c = (A && A.cliDe && A.cliDe(a.cliente_id)) || {}, mw = S.mw || {}, e = S.encargo || {}, y = String(a.anio || ''), M = a.miembros || [];
    const nom = r => { const m = M.find(x => x && x.rol === r); return m ? String(m.nombre || m.email || '').trim() : ''; };
    const iso = v => /^\d{4}-\d{2}-\d{2}/.test(String(v || '')) ? String(v).slice(0, 10) : '';
    const fin = iso(e.fin) || (y ? y + '-12-31' : ''), ini = iso(e.ini) || (y ? y + '-01-01' : ''), hoy = hoyIso();
    const rep = String(mw.REP || (c.tipo_contribuyente !== 'individual' && c.nombre_empresa && c.nombre_individual ? c.nombre_individual : '') || '').trim();
    return { ent: String(a.entidad || mw.ENTIDAD || c.nombre_empresa || c.nombre_individual || '').trim(), nit: String(mw.NIT || a.nit || c.nit || '').trim(), dir: String(mw.domicilio || [c.direccion, c.municipio, c.departamento].filter(Boolean).join(', ') || '').trim(), rep,
      cie: fin ? largo(new Date(fin + 'T00:00:00')) : '', fin, per: ini && fin ? `del ${fdl(ini)} al ${fdl(fin)}` : '', hoy: largo(new Date(hoy + 'T00:00:00')), hoyC: fdl(hoy), hoyF: hoy, pri: nom('principal'), enc: nom('encargado'), fir: FIRMA, ciu: String(e.ciudad || 'Guatemala').trim() };
  }
  const DAT = [['ent', 'Nombre o razón social'], ['nit', 'NIT'], ['dir', 'Dirección'], ['rep', 'Representante legal'], ['cie', 'Ejercicio (cierre)'], ['per', 'Período'], ['hoy', 'Fecha de hoy'], ['pri', 'Auditor principal'], ['enc', 'Encargado'], ['fir', 'Firma de auditoría']];
  const GT = Object.assign(Object.fromEntries(DAT), { gen: 'Textos generales: «la Compañía», «la entidad», «la empresa»' });
  const GORD = DAT.map(x => x[0]).concat('gen');
  const DF = { ent: 'entidad', nit: 'nit', dir: 'direccion', rep: 'representante', cie: 'cierrel', per: 'periodo', hoy: 'hoy', pri: 'socio', enc: 'encargado', fir: 'firma', ciu: 'ciudad', gen: 'entidad' };
  const ETQ = [
    ['ent', /^(nombre del cliente|nombre de la entidad|nombre de la empresa|nombre de la compania|cliente|entidad|entidad auditada|empresa|compania|contribuyente|razon social|sociedad)$/],
    ['nit', /^(nit|nit del cliente|numero de identificacion tributaria)$/],
    ['dir', /^(direccion|direccion fiscal|domicilio|domicilio fiscal)$/],
    ['rep', /^(representante legal|representante)$/],
    ['cie', /^(periodo terminado|periodo terminado al|periodo auditado|periodo examinado|ejercicio|ejercicio auditado|ejercicio terminado|ano auditado|fecha de cierre|cierre)$/],
    ['per', /^(periodo|periodo de auditoria|periodo revisado)$/],
    ['hoy', /^(fecha|fecha de elaboracion|fecha de preparacion)$/],
    ['enc', /^(preparado por|elaborado por|hecho por|realizado por|elaboro|formulo|preparo|encargado|encargado del trabajo|auditor encargado)$/],
    ['pri', /^(revisado|revisado por|reviso|aprobado por|aprobo|supervisado por|superviso|socio|socio a cargo|socio responsable|auditor principal|auditor responsable)$/],
  ];
  const UNA = /^[a-z]+$/;
  const nlab = s => nrm(s).replace(/\s+/g, ' ').replace(/\s*:\s*$/, '').trim();
  function etq(txt, dos) { const t = String(txt || '').trim(); if (!t || t.length > 42) return null; const dp = /:\s*$/.test(t), n = nlab(t); if (dos && !dp) return null; for (const [g, rx] of ETQ) if (rx.test(n)) return dp || !UNA.test(n) ? g : null; return null; }
  const pareceEtq = t => { t = String(t || '').trim(); if (!t || t.length > 42) return false; if (/:\s*$/.test(t) || etq(t) || etqVal(t)) return true; const n = nlab(t); return ETQ.some(([, rx]) => rx.test(n)); };
  function etqVal(txt) { const m = /^\s*([^:\n]{2,40}?)\s*:\s*(\S[^\n]*?)\s*$/.exec(String(txt || '')); if (!m) return null; const g = etq(m[1] + ':'); return g ? { g, lab: m[1], val: m[2] } : null; }
  const EJ_ENT = /compa[ñn][ií]a\s+(?:xx+|ejemplo|xyz)(?:\s*,?\s*(?:s\.?\s*a\.?(?:\s*s\b)?|sas\b|ltda\.?))?|distribuidora guatemalteca,?\s*s\.?\s*a\.?|empresa ejemplo(?:\s*,?\s*s\.?\s*a\.?)?/gi;
  const EJ_FIR = /auditores\s*(?:&amp;|&|y)\s*asesores guatemalteca,?\s*s\.?\s*c\.?|logo\s*\/\s*nombre firma de contadores|\bxxx\s+ltda\.?/gi;
  const ancla = rx => new RegExp('^\\s*(?:' + rx.source + ')\\s*\\.?\\s*$', 'i');
  const EJ_ENTa = ancla(EJ_ENT), EJ_FIRa = ancla(EJ_FIR);
  const AUD_AL = /^(auditor[ií]a al\s+)(\d{1,2})([.\/-])(\d{1,2})\3(\d{4})\s*$/i;
  const VACIO = /^(x{2,}|\.{3,}|_{3,}|-{3,}|\(.*\)|\[.*\]|xx\/xx\/xxxx|dd[-\/]mm[-\/]aaaa|31 de diciembre de 20xx)$/i;
  const A1 = s => { const m = /^([A-Z]+)(\d+)$/.exec(String(s || '').toUpperCase()); if (!m) return null; let c = 0; for (const ch of m[1]) c = c * 26 + ch.charCodeAt(0) - 64; return [+m[2], c]; };
  const colL = n => { let s = ''; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
  const CODIGO = /^[A-Z]{1,5}[-\s.]?\d/;
  function acepta(g, v) {
    if (v == null || String(v).trim() === '') return true;
    if (typeof v === 'boolean') return false;
    if (typeof v === 'number') return (g === 'hoy' || g === 'cie') && v > 30000 && v < 70000;
    const t = String(v).trim(); if (t.length > 80 || pareceEtq(t)) return false; if (VACIO.test(t)) return true;
    if (g === 'hoy') return /\d{1,2}\s*[\/.-]\s*\d{1,2}\s*[\/.-]\s*\d{2,4}|\bde\s+\d{4}\b|x{2,}/i.test(t);
    if (g === 'cie' || g === 'per') return /\b(19|20)(\d{2}|xx)\b/i.test(t);
    if (g === 'nit') return t.length <= 20;
    if (g === 'enc' || g === 'pri') return t.length <= 40 && !CODIGO.test(t) && valOk(g, t);
    return !CODIGO.test(t);
  }
  const CARGO = /\b(auditor|auditores|socio|gerente|encargado|contador|supervisor|asistente|senior|junior|cargo|jefe)\b/i;
  const valOk = (g, v) => !((g === 'enc' || g === 'pri') && CARGO.test(nrm(v)));
  function procXL(L, D) {
    const occ = [], ya = new Set(), hoyS = serialIso(D.hoyF), finS = serialIso(D.fin);
    (L.sh || []).forEach((sh, si) => {
      const C = sh.c || {}, fin = {}, nC = sh.C || 0, R = Math.min(sh.R || 0, 12);
      (sh.m || []).forEach(x => { const [a, b] = String(x).split(':'), p = A1(a), z = A1(b || a); if (p && z) fin[p[0] + ',' + p[1]] = z[1]; });
      const vacia = (r, q) => { const x = C[r + ',' + q]; return !x || (x.f == null && (x.v == null || String(x.v).trim() === '')); };
      const esEtq = v => typeof v === 'string' && pareceEtq(v);
      const add = (g, r, q, antes, nv, s) => { const key = r + ',' + q, id = si + '|' + key; if (ya.has(id) || nv == null || nv === '') return; ya.add(id); occ.push({ g, si, key, donde: `Hoja «${sh.n}», celda ${colL(q)}${r}`, antes: antes == null ? '' : String(antes), despues: typeof nv === 'number' ? (g === 'hoy' ? D.hoyC : fdl(D.fin)) : String(nv), nv, s }); };
      for (let r = 1; r <= R; r++) for (let q = 1; q <= nC; q++) {
        const x = C[r + ',' + q]; if (!x || x.f != null || typeof x.v !== 'string') continue; const t = x.v.trim(); if (!t || ya.has(si + '|' + r + ',' + q)) continue;
        const g = etq(t, true);
        if (g) {
          if (!D[g]) continue;
          const q0 = (fin[r + ',' + q] || q) + 1; let tq = null, tr = r, alto = false;
          for (let j = q0; j <= Math.min(nC, q0 + 5); j++) { if (vacia(r, j)) continue; const w = C[r + ',' + j]; if (w.f != null) { alto = true; break; } if (esEtq(w.v)) break; tq = j; break; }
          if (alto) continue;
          if (tq == null) { const b = C[(r + 1) + ',' + q]; if (b && b.f == null && typeof b.v === 'string' && b.v.trim() && !esEtq(b.v) && (EJ_ENTa.test(b.v) || VACIO.test(b.v.trim()))) { tr = r + 1; tq = q; } else if (q0 <= nC && vacia(r, q0)) tq = q0; else continue; }
          const w = C[tr + ',' + tq] || {}, v0 = w.v;
          if (!acepta(g, v0)) continue;
          let nv;
          if (g === 'hoy') nv = typeof v0 === 'number' ? hoyS : D.hoyC;
          else if (g === 'cie') nv = typeof v0 === 'number' ? finS : D.cie;
          else nv = D[g];
          add(g, tr, tq, v0, nv, w.s);
          continue;
        }
        const lv = etqVal(t);
        if (lv) { if (!D[lv.g] || lv.val.length > 60 || !valOk(lv.g, lv.val)) continue; add(lv.g, r, q, t, `${lv.lab}: ${lv.g === 'hoy' ? D.hoyC : D[lv.g]}`, x.s); continue; }
        if (D.ent && EJ_ENTa.test(t)) { add('ent', r, q, t, D.ent, x.s); continue; }
        if (EJ_FIRa.test(t)) { add('fir', r, q, t, D.fir, x.s); continue; }
        const m = AUD_AL.exec(t); if (m && D.fin) { const [yy, mm, dd] = D.fin.split('-'); add('cie', r, q, t, m[1] + dd + m[3] + mm + m[3] + yy, x.s); }
      }
    });
    return occ;
  }
  const deEnt = s => String(s).replace(/&nbsp;|&#160;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  const txtH = h => deEnt(String(h).replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
  const RX_BLK = /<(p|li|h[1-6]|td|th)(\s[^>]*)?>((?:(?!<\/?(?:p|li|h[1-6]|td|th|table|tbody|thead|tr|div|ul|ol)\b)[\s\S])*?)<\/\1\s*>/gi;
  const FECHA_L = /^([A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÑáéíóúñ. ]{1,30}),\s*((?:\d{1,2}\s+de\s+)?[A-Za-záéíóú]+\s+(?:\d{1,2}\s+)?de\s+\d{4})\.?$/;
  const INL = [['ent', /\((?:nombre de la (?:compa[ñn][ií]a|entidad|empresa)|nombre del cliente|raz[oó]n social)\)/gi], ['ent', /\[(?:nombre de la (?:compa[ñn][ií]a|entidad|empresa)|nombre del cliente|cliente|entidad|raz[oó]n social)\]/gi], ['ent', EJ_ENT], ['fir', EJ_FIR], ['cie', /31 de diciembre de 20xx/gi], ['gen', /\b[Ll]a (?:[Cc]ompa[ñn][ií]a|[Ee]ntidad|[Ee]mpresa)(?![\wáéíóúñ])/g]];
  const valG = (D, g) => D[g === 'gen' ? 'ent' : g];
  const spanF = (g, v) => `<span class="aud-f" data-f="${DF[g]}">${esc(v)}</span>`;
  function procDoc(html, D, on) {
    const occ = [], ok = g => !!(on && on.has(g)), sin = t => t.replace(/\s*:?\s*$/, '');
    let h = String(html || '').replace(RX_BLK, (m0, tag, at, inner) => {
      const t = txtH(inner), ab = `<${tag}${at || ''}>`, ci = `</${tag}>`; if (!t || t.length > 120) return m0;
      const g = etq(t);
      if (g) { if (!D[g]) return m0; occ.push({ g, antes: t, despues: sin(t) + ': ' + D[g] }); return ok(g) ? `${ab}${esc(sin(t))}: ${spanF(g, D[g])}${ci}` : m0; }
      const lv = etqVal(t);
      if (lv && lv.val.length <= 60 && t.length <= 90 && valOk(lv.g, lv.val)) { if (!D[lv.g]) return m0; occ.push({ g: lv.g, antes: t, despues: lv.lab + ': ' + D[lv.g] }); return ok(lv.g) ? `${ab}${esc(lv.lab)}: ${spanF(lv.g, D[lv.g])}${ci}` : m0; }
      if (/^(dd[-\/]mm[-\/]aaaa|xx\/xx\/xxxx)$/i.test(t)) { occ.push({ g: 'hoy', antes: t, despues: D.hoy }); return ok('hoy') ? `${ab}${spanF('hoy', D.hoy)}${ci}` : m0; }
      if (t.length <= 60 && FECHA_L.test(t)) { occ.push({ g: 'hoy', antes: t, despues: D.ciu + ', ' + D.hoy }); return ok('hoy') ? `${ab}${spanF('ciu', D.ciu)}, ${spanF('hoy', D.hoy)}${ci}` : m0; }
      return m0;
    });
    let dentro = false;
    h = h.replace(/(<[^>]*>)|([^<]+)/g, (m0, tg, tx) => {
      if (tg) { if (/^<span\b[^>]*class="aud-f"/i.test(tg)) dentro = true; else if (dentro && /^<\/span/i.test(tg)) dentro = false; return tg; }
      if (dentro) return tx;
      const partes = []; let s = tx;
      INL.forEach(([g, rx]) => { rx.lastIndex = 0; s = s.replace(rx, m => { const v = valG(D, g); if (!v) return m; occ.push({ g, antes: deEnt(m), despues: v }); if (!ok(g)) return m; partes.push(spanF(g, v)); return '\u0001' + (partes.length - 1) + '\u0002'; }); });
      return partes.length ? s.replace(/\u0001(\d+)\u0002/g, (m, i) => partes[+i]) : s;
    });
    return { html: h, occ };
  }
  function agrupar(occ) {
    const M = new Map();
    occ.forEach(o => { const x = M.get(o.g) || { g: o.g, n: 0, ej: [], vis: new Set() }; x.n++; const k = o.antes + '→' + o.despues; if (!x.vis.has(k) && x.ej.length < 3) { x.vis.add(k); x.ej.push(o); } M.set(o.g, x); });
    return GORD.filter(g => M.has(g)).map(g => M.get(g));
  }
  function quitadoDe(S, can, i, ty) {
    const q = QQ(S);
    if (ty === 'xl') { const r = Object.keys(q.ced).find(k => { const b = (q.ced[k].c || {}).bib; return b && b.k === can && (b.i || 0) === i; }); return r ? { tipo: 'ced', ref: r } : null; }
    const d = q.red.find(x => x.d && x.d.lib && x.d.lib.k === can && (x.d.lib.i || 0) === i); return d ? { tipo: 'doc', ref: d.d.id } : null;
  }
  function crearUso(S, k, i, p, D, on) {
    const L = Z.lib, nat = L.nat[k], can = nat[0], part = nat[1][i], e = L.lib[k] || {}, usados = GORD.filter(g => on.has(g)), uso = { en: new Date().toISOString(), por: A.iniciales(), datos: usados };
    if (p.ty === 'xl') {
      const ed = {}; procXL(p.d, D).filter(o => on.has(o.g)).forEach(o => { const c = { v: o.nv }; if (o.s != null) c.s = o.s; (ed[o.si] = ed[o.si] || {})[o.key] = c; });
      const sh = (p.d && p.d.sh) || [], j = sh.findIndex(x => /VAC[IÍ]A|EN BLANCO|PAPEL DE TRABAJO/i.test(x.n || '')), act = j >= 0 ? j : Math.max(0, sh.findIndex(x => !RX_LEE.test(x.n || '') && !/EJEMPLO/i.test(x.n || '')));
      const base = 'P-' + (e.c ? String(e.c).replace(/\s+/g, '') : k) + (nat[1].length > 1 ? '.' + (i + 1) : ''), libre = r => !ceds(S)[r] && !QQ(S).ced[r]; let ref = base, n = 2; while (!libre(ref)) ref = base + '-' + n++;
      ceds(S)[ref] = nuevoCed(ref, part[0], `Formato de la biblioteca (${e.o || 'Drive de la firma'}) llenado con los datos de ${sinPunto(D.ent) || 'la auditoría'}. Si quedan datos o textos de ejemplo, reemplázalos con los de tu auditoría. Escribe en las celdas; las fórmulas se recalculan solas.`, { bib: { k: can, i, lib: k }, ed, dim: {}, act, uso });
      return { tipo: 'ced', ref };
    }
    const html = '<p class="aud-bb-nota"><i>Formato de la biblioteca llenado con los datos de ' + esc(sinPunto(D.ent) || 'la auditoría') + '. Revisa el texto de ejemplo que quede, reemplázalo con los datos reales y borra esta nota.</i></p>' + limpiar(procDoc(p.d, D, on).html);
    const d = { id: 'rd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), titulo: p.t + ' · ' + (D.ent || ''), plantilla: 'drive', html, version: 1, firmas: {}, creado: new Date().toISOString(), mod: new Date().toISOString(), autor: A.iniciales(), lib: { k: can, i, from: k }, uso };
    reds(S).unshift(d); versionar(d, 'Al crearlo de la biblioteca con los datos del cliente');
    return { tipo: 'doc', ref: d.id };
  }
  function deshacerUso(S, r) { if (!r) return; if (r.tipo === 'ced') delete ceds(S)[r.ref]; else S.redaccion = reds(S).filter(d => d.id !== r.ref); }
  const sinPunto = s => String(s || '').replace(/\.\s*$/, '');
  const corta = (s, n) => { s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
  async function usarConDatos(ctx, k, i) {
    const L = Z.lib, nat = L && L.nat[k]; if (!nat) return; const can = nat[0], part = nat[1][i]; if (!part) return;
    let P; try { P = await plantilla(can); } catch (x) { A.aviso('No se pudo abrir la plantilla: ' + (x.message || x), 8000); return; }
    const p = P[i]; if (!p) { A.aviso('Esa parte de la plantilla no está en este equipo.', 6000); return; }
    const D = datosDe(ctx.a, ctx.S), xl = p.ty === 'xl', T = Object.assign({}, D); DAT.forEach(([g]) => { if (!T[g]) T[g] = '—'; });
    const todo = new Set(GORD), occ = xl ? procXL(p.d, T) : procDoc(p.d, T, todo).occ, G = agrupar(occ), faltan = G.filter(x => !valG(D, x.g)), hay = G.filter(x => valG(D, x.g));
    const on = new Set(hay.filter(x => x.g !== 'gen').map(x => x.g));
    const lin = o => `<small>${o.donde ? esc(o.donde) + ': ' : ''}«${esc(corta(o.antes, 70))}» → «${esc(corta(o.despues, 70))}»</small>`;
    const dat = `<dl class="aud-bk-dat">${DAT.map(([g, t]) => `<div><dt>${esc(t)}</dt><dd>${D[g] ? esc(g === 'hoy' ? D.hoy : D[g]) : '<span class="m-texto-suave">No está en la ficha</span>'}</dd></div>`).join('')}</dl>`;
    const cs = hay.length ? `<div class="aud-bk-cs">${hay.map(x => `<label class="aud-bk-c"><input type="checkbox" data-bk-g="${x.g}" ${on.has(x.g) ? 'checked' : ''}><span><b>${esc(GT[x.g])}</b> · ${x.n} ${x.n === 1 ? 'lugar' : 'lugares'}${x.g === 'gen' ? '<em>Revísalo antes de marcarlo: a veces es texto general de la guía.</em>' : ''}${x.ej.map(lin).join('')}${x.n > x.ej.length ? `<small>Y ${x.n - x.ej.length} más.</small>` : ''}</span></label>`).join('')}</div>` : '<p class="m-texto-suave">Esta plantilla no trae lugares claros para los datos del cliente: se crea la copia tal como viene y los escribes al abrirla.</p>';
    const fal = faltan.length ? `<p class="m-texto-suave aud-bk-fal">Sin dato en la ficha: ${faltan.map(x => esc(GT[x.g])).join(', ')}. Esos lugares se quedan como en el modelo.</p>` : '';
    const f = A.abrirHoja(`Usar «${corta(part[0], 60)}»`, `<div class="erp-hoja-cuerpo aud-bk"><p class="m-texto-suave">Se crea una copia en la auditoría de <b>${esc(ctx.a.entidad)} · Ejercicio ${esc(ctx.a.anio)}</b> con los datos del cliente. Revisa lo que se va a cambiar: lo que desmarques se queda como en el modelo.</p><h4>Datos del cliente y de la auditoría</h4>${dat}<h4>Cambios en la plantilla</h4>${cs}${fal}${xl ? '' : '<details class="aud-bk-pv" open><summary title="Muestra cómo queda el documento con los cambios marcados">Vista previa</summary><div class="aud-bk-doc" data-bk-prev></div></details>'}</div>`, `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-bk-ok title="Crea la copia en la auditoría de ${esc(ctx.a.entidad)} con los cambios marcados">Guardar en la auditoría</button>`);
    const prev = () => { const v = f.querySelector('[data-bk-prev]'); if (v) v.innerHTML = limpiar(procDoc(p.d, D, on).html); };
    prev();
    f.addEventListener('change', ev => { const t = ev.target; if (!t.dataset || !t.dataset.bkG) return; if (t.checked) on.add(t.dataset.bkG); else on.delete(t.dataset.bkG); prev(); });
    f.querySelector('[data-bk-ok]').addEventListener('click', async ev => {
      const b = ev.currentTarget; if (b.disabled) return; b.disabled = true;
      let r = null; try { r = crearUso(ctx.S, k, i, p, D, on); } catch (x) { A.aviso('No se pudo crear la copia: ' + (x.message || x), 8000); b.disabled = false; return; }
      if (await ctx.guardar()) { f.remove(); A.aviso(r.tipo === 'ced' ? `Libro de trabajo ${r.ref} creado con los datos de ${sinPunto(D.ent)}.` : `Documento creado con los datos de ${sinPunto(D.ent)}.`, 6000); if (ctx.listo) await ctx.listo(r.tipo, r.ref); }
      else { deshacerUso(ctx.S, r); if (b.isConnected) b.disabled = false; }
    });
  }
  function lineasHoja(sh) {
    const out = []; for (let r = 1; r <= (sh.R || 0) && out.length < 30; r++) { const cs = []; for (let q = 1; q <= (sh.C || 0); q++) { const x = (sh.c || {})[r + ',' + q]; if (x && x.v != null && String(x.v).trim() && typeof x.v !== 'boolean') cs.push(typeof x.v === 'number' ? (Math.round(x.v * 100) / 100).toLocaleString('es-GT') : String(x.v).trim()); } if (cs.length) out.push(`<p>${esc(corta(cs.join(' · '), 240))}</p>`); }
    return out.join('') || '<p class="m-texto-suave">Hoja vacía.</p>';
  }
  async function verPlantilla(ctx, k, i) {
    const L = Z.lib, nat = L && L.nat[k], e = L && L.lib[k]; if (!nat || !e) return; const can = nat[0], part = nat[1][i]; if (!part) return;
    let P; try { P = await plantilla(can); } catch (x) { A.aviso('No se pudo abrir la plantilla: ' + (x.message || x), 8000); return; }
    const p = P[i]; if (!p) { A.aviso('Esa parte de la plantilla no está en este equipo.', 6000); return; }
    const sh = p.ty === 'xl' ? ((p.d && p.d.sh) || []) : [];
    const cuerpo = p.ty === 'xl' ? `<p class="m-texto-suave">Libro de Excel con ${sh.length} ${sh.length === 1 ? 'hoja' : 'hojas'}. Aquí se ve el texto de cada hoja; al usarlo se copia con sus fórmulas.</p>${sh.slice(0, 15).map((x, j) => `<details class="aud-bk-pv" ${j ? '' : 'open'}><summary>Hoja «${esc(x.n)}»</summary><div class="aud-bk-doc">${lineasHoja(x)}</div></details>`).join('')}` : `<div class="aud-bk-doc">${limpiar(p.d)}</div>`;
    const usa = ctx.ed && !deLibS(ctx.S, k).some(x => x.i === i);
    const f = A.abrirHoja(corta(part[0], 70), `<div class="erp-hoja-cuerpo aud-bk"><p class="m-texto-suave">Plantilla de la Biblioteca, solo para ver. No se agrega nada a la auditoría hasta que toques «Usar».</p>${cuerpo}</div>`, `<a class="m-btn m-btn-secundario m-btn-sm" href="${esc(urlDrive(e))}" target="_blank" rel="noopener" title="Abre el archivo original en Google Drive">Original en Drive</a>${usa ? `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-bk-usar title="Crea una copia en esta auditoría con los datos de ${esc(ctx.a.entidad)}; antes ves lo que se cambia">Usar con los datos del cliente</button>` : ''}`);
    const u = f.querySelector('[data-bk-usar]'); if (u) u.addEventListener('click', () => { f.remove(); usarConDatos(ctx, k, i); });
  }
  const listoKits = () => !!(A && Z.lib && PASOS);
  async function cargarKits() { await Promise.all([libreria(), pasos()]); return true; }
  function gruposKit(kit) {
    const L = Z.lib, P = PASOS, M = new Map(), cod = e => String(e.c || '');
    Object.entries(P.p || {}).filter(([, v]) => v === kit).map(([k]) => L.lib[+k]).filter(Boolean).sort((a, b) => (cod(a) ? 0 : 1) - (cod(b) ? 0 : 1) || cod(a).localeCompare(cod(b), 'es', { numeric: true }) || a.k - b.k).forEach(e => {
      const nat = L.nat[e.k], key = nat ? 'n' + nat[0] : L.hoja[e.k] ? 'h' + L.hoja[e.k] : 'k' + e.k;
      if (!M.has(key)) M.set(key, { k: nat && L.lib[nat[0]] && L.nat[nat[0]] ? nat[0] : e.k, nat, hoja: !nat && L.hoja[e.k], es: [] });
      M.get(key).es.push(e);
    });
    return [...M.values()];
  }
  function partesKit(g) { if (!g.nat) return []; const u = g.es.map(e => (PASOS.u || {})[e.k]).find(Boolean) || (PASOS.u || {})[g.k]; return (u || g.nat[1].map((p, i) => i)).filter(i => g.nat[1][i]); }
  function cuantosKit(kit, S) {
    if (!listoKits()) return null; let t = 0, ya = 0;
    gruposKit(kit).forEach(g => { if (g.nat) { const L = deLibS(S, g.k); partesKit(g).forEach(i => { t++; if (L.some(x => x.i === i)) ya++; }); } else { t++; if (g.hoja && Object.values(ceds(S)).some(c => c && c.bib && c.bib.hoja === g.hoja)) ya++; } });
    return { t, ya };
  }
  function htmlKit(kit, ctx) {
    if (!listoKits()) return '<p class="m-texto-suave">Cargando las plantillas…</p>';
    const L = Z.lib, S = ctx.S, G = gruposKit(kit), filas = [], btE = (at, t, tip) => bt(at, t, ctx.ed ? tip : 'No puedes cambiar esta auditoría: tu rol es «Solo ver» o no estás en el equipo', ctx.ed ? '' : 'disabled');
    const ext = e => EXT[e.e] || e.e || 'Archivo';
    const drive = (e, t) => `<a class="m-btn m-btn-secundario m-btn-sm" href="${esc(urlDrive(e))}" target="_blank" rel="noopener" title="${e.i ? 'Abre el archivo original en Google Drive' : 'Busca el archivo por su nombre en Google Drive'}">${t}</a>`;
    G.forEach(g => {
      const e0 = L.lib[g.k] || g.es[0], incl = g.es.length > 1 ? 'Incluye: ' + g.es.map(e => (e.c ? e.c + ' ' : '') + e.t).join(' · ') : '';
      if (!g.nat) {
        const hc = g.hoja && Object.values(ceds(S)).find(c => c && c.bib && c.bib.hoja === g.hoja);
        const bts = g.hoja ? (hc ? bt(`data-bk-pab="ced|${esc(hc.ref)}"`, 'Abrir', 'Abre la hoja de cálculo que ya está en esta auditoría') : btE(`data-bk-hoja="${esc(g.hoja)}"`, 'Usar', 'Crea la hoja de cálculo con sus fórmulas en esta auditoría')) : '';
        filas.push(`<div class="aud-ci-ar aud-bk-r"><div class="aud-ci-arn"><b>${e0.c ? esc(String(e0.c).slice(0, 14)) + ' · ' : ''}${esc(e0.t)}</b><small>${g.hoja ? 'Hoja de cálculo con fórmulas' : esc(ext(e0)) + ' · se consulta en Drive'}</small></div><div class="aud-ci-are">${hc ? ok('En esta auditoría') : g.hoja ? '' : niv('Consulta')}</div><div class="aud-bb-acc">${bts}${drive(e0, g.hoja ? 'Original en Drive' : 'Consultar en Drive')}</div></div>`);
        return;
      }
      const idx = partesKit(g), rep = new Set(idx.map(i => g.nat[1][i][0])).size < idx.length, ya = deLibS(S, g.k);
      idx.forEach((i, j) => {
        const part = g.nat[1][i], xl = part[1] === 'xl', h = ya.find(x => x.i === i && (x.tipo === 'ced') === xl), q = !h && quitadoDe(S, g.nat[0], i, part[1]);
        const nom = idx.length === 1 && g.es.length === 1 ? (e0.c ? String(e0.c).slice(0, 14) + ' · ' : '') + e0.t : String(part[0]) + (rep ? ` (parte ${j + 1})` : '');
        const sub = [xl ? 'Excel' : 'Word', idx.length > 1 && g.es.length === 1 ? 'de «' + e0.t + '»' : '', incl].filter(Boolean).join(' · ');
        const est = h ? (h.ok ? ok('Autorizado') : ok('En esta auditoría')) : q ? niv('Quitado') : '';
        const bts = h ? bt(`data-bk-pab="${h.tipo}|${esc(h.ref)}"`, 'Abrir', 'Abre el papel que ya está en esta auditoría' + (h.tipo === 'ced' ? ' (' + h.ref + ')' : ''))
          : q ? btE(`data-bk-in="${q.tipo}|${esc(q.ref)}"`, 'Meterla igual', 'Lo regresa a la auditoría tal como estaba, con lo que ya se había trabajado')
          : bt(`data-bk-ver="${g.k}|${i}"`, 'Abrir', 'Muestra la plantilla para verla, sin agregarla a la auditoría') + btE(`data-bk-us="${g.k}|${i}"`, 'Usar', `Crea una copia en esta auditoría con los datos de ${sinPunto(ctx.a.entidad)}; antes ves lo que se cambia`);
        filas.push(`<div class="aud-ci-ar aud-bk-r"><div class="aud-ci-arn"><b>${esc(nom)}</b><small>${esc(sub)}</small></div><div class="aud-ci-are">${est}</div><div class="aud-bb-acc">${bts}${h || q ? '' : drive(e0, 'Drive')}</div></div>`);
      });
    });
    return filas.length ? `<div class="aud-ci-ars aud-bk-l">${filas.join('')}</div>` : '<p class="m-texto-suave">Este programa no tiene plantillas en la Biblioteca.</p>';
  }
  async function accionKit(b, ctx) {
    const ds = b.dataset; try { await cargarKits(); } catch (x) { A.aviso('No se pudo leer la Biblioteca: ' + (x.message || x), 8000); return; }
    if (ds.bkPab) { const [t, r] = ds.bkPab.split('|'); if (ctx.guardar && ctx.ed) await ctx.guardar(); abrir(r, t, ctx.desde); return; }
    if (ds.bkVer || ds.bkUs) { const [k, i] = String(ds.bkVer || ds.bkUs).split('|').map(Number); if (ds.bkUs && !ctx.ed) return; b.disabled = true; try { await (ds.bkVer ? verPlantilla(ctx, k, i) : usarConDatos(ctx, k, i)); } finally { if (b.isConnected) b.disabled = false; } return; }
    if (ds.bkIn) { if (!ctx.ed) return; const [t, r] = ds.bkIn.split('|'); b.disabled = true; if (!(t === 'ced' ? meterCedS(ctx.S, r) : meterDocS(ctx.S, r))) { b.disabled = false; return; } if (await ctx.guardar()) { A.aviso('Regresó a la auditoría tal como estaba.'); if (ctx.listo) await ctx.listo(t, r, true); } else if (b.isConnected) b.disabled = false; return; }
    if (ds.bkHoja) {
      if (!ctx.ed) return; b.disabled = true;
      try { await catalogo(); const T = Z.cat.hojas[ds.bkHoja]; if (!T) throw new Error('esa hoja ya no está en la biblioteca'); const S = ctx.S, ya = r => ceds(S)[r] || QQ(S).ced[r]; let ref; const base = /^(PL-|T-12)/.test(T.kit || '') ? T.kit : null; if (base) { ref = base; let n = 2; while (ya(ref)) ref = base + '.' + n++; } else { let n = 1; while (ya('HC-' + n)) n++; ref = 'HC-' + n; }
        ceds(S)[ref] = nuevoCed(ref, T.n, T.d, { bib: { hoja: ds.bkHoja, anio: ctx.a.anio }, ed: {}, dim: {}, act: 0 });
        if (await ctx.guardar()) { A.aviso(`Hoja ${ref} creada en la auditoría.`, 6000); if (ctx.listo) await ctx.listo('ced', ref); } else delete ceds(S)[ref]; }
      catch (x) { A.aviso('No se pudo crear la hoja: ' + (x.message || x), 8000); }
      if (b.isConnected) b.disabled = false;
    }
  }
  function iniciar(api) { A = api; }
  window.MonterrosoAudVistas = window.MonterrosoAudVistas || {};
  window.MonterrosoAudVistas['aud-biblioteca'] = { iniciar, pintar };
  window.MonterrosoAudVistas['aud-libd'] = { iniciar, pintar };
  window.MonterrosoAudVistas['aud-bibcli'] = { iniciar, pintar };
  window.MonterrosoAudVistas['aud-libcli'] = { iniciar, pintar };
  return { iniciar, pintar, abrir, enPaso, prepararNube, parteNube, activo: () => !!A, listoKits, cargarKits, cuantosKit, htmlKit, accionKit, datosDe, procXL, procDoc, _Z: Z };
})();
