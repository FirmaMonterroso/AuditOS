window.MonterrosoAudGen = (() => {
  let A = null, LIS = null;
  const Z = { a: null, S: null, base: undefined, tm: null, cola: null, ref: null };
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); if (m) return `${m[3]}/${m[2]}/${m[1]}`; const d = new Date(f || ''); return isNaN(d) ? '' : `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`; };
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const PLAN = ['N-300', 'N-320', 'N-330', 'N-240', 'N-550', 'N-570', 'N-402', 'N-620', 'N-610', 'N-260', 'N-500', 'N-505', 'N-520', 'N-530'];
  const CIERRE = ['N-560', 'N-580', 'N-700', 'N-710', 'N-720', 'N-800', 'N-805', 'N-810', 'F-01', 'F-03', 'F-04', 'F-08'];
  const FIRMAS = [['elaboro', 'Elaboró'], ['reviso', 'Revisó'], ['autorizo', 'Autorizó']];
  const SUB_P = '02 Planificacion/02.5 Estrategia y plan de auditoria', SUB_C = '04 Revision y conclusion/04.5 Revision y control de calidad';
  const TIPO = { cuest: 'Ficha o agenda', cicuest: 'Cuestionario de control interno', matriz: 'Matriz de riesgos', entrevista: 'Entrevista', memo: 'Memorando', lista: 'Lista de verificación NIA', eval: 'Evaluación', form: 'Formato de TI', libro: 'Libro de trabajo' };

  async function listas() { if (LIS) return LIS; const r = await fetch('/app/auditos-datos/listas.json', { cache: 'no-cache' }); if (!r.ok) throw new Error('no se pudieron leer las listas de las NIA'); LIS = await r.json(); return LIS; }
  const ceds = S => { S.cedulas = S.cedulas || {}; return S.cedulas; };
  const firmaDe = (c, k) => { const f = c && c.firmas && c.firmas[k]; if (!f) return null; if (f.nombre) return f; return { nombre: 'Firmado en AuditOS', en: f.f || '', deAuditOS: true }; };
  const cerrada = c => !!firmaDe(c, 'autorizo');
  const stLista = c => { let tot = 0, res = 0, no = 0, nosc = 0; (c.secciones || []).forEach(s => (s.items || []).forEach(i => { if (i.l < 0) return; tot++; if (i.r) { res++; if (i.r === 'NO') { no++; if (!String(i.obs || '').trim()) nosc++; } } })); return { tot, res, no, nosc, p: tot ? Math.round(res / tot * 100) : 0 }; };
  function avance(S, c) {
    if (c.tipo === 'lista' || c.tipo === 'cuest') { const s = stLista(c); return `${s.res} de ${s.tot}`; }
    if (c.tipo === 'cicuest') { const L = ((S.ci || {}).preguntas || []).filter(q => (q.area || '') === (c.area || '')); return `${L.filter(q => q.r).length} de ${L.length}`; }
    if (c.tipo === 'matriz') { const L = c.filas || []; return `${L.filter(r => r.res).length} de ${L.length}`; }
    if (c.tipo === 'entrevista') { const L = c.preguntas || []; return `${L.filter(q => String(q.r || '').trim()).length} de ${L.length}`; }
    if (c.tipo === 'memo') return `${Object.keys(c.filas || {}).length} cuentas trabajadas`;
    return '';
  }
  function indice(S) {
    const out = Object.values(ceds(S)).filter(c => c && c.ref && (c.padre === 'GEN' || ['cuest', 'cicuest', 'matriz', 'entrevista', 'memo', 'lista'].includes(c.tipo))).map(c => ({ ref: c.ref, t: c.titulo || c.ref, tipo: TIPO[c.tipo] || 'Cédula', av: avance(S, c), ok: cerrada(c), c }));
    if (S.mat && S.mat.fm) { const m = S.mat.fm[S.mat.vigente || 'BA1'] || {}; out.push({ ref: ({ BA1: 'BA-04-1', BA2: 'BA-04-2', CMT: 'C-MT 03' })[S.mat.vigente || 'BA1'] || 'BA-04-1', t: 'Materialidad (NIA 320)', tipo: 'Materialidad', av: '', ok: !!(m.firmas && m.firmas.apr), mat: true }); }
    return out.sort((x, y) => String(x.ref).localeCompare(String(y.ref), 'es', { numeric: true }));
  }
  function ir(x) {
    const c = x.c;
    if (x.mat) { A.ir('aud-materialidad'); return; }
    if (c.tipo === 'lista') { Z.ref = c.ref; return 'aqui'; }
    if (c.tipo === 'cuest' && window.MonterrosoAudCon) { window.MonterrosoAudCon._Z.tab = c.ref; A.ir('aud-cliente'); return; }
    const CI = window.MonterrosoAudCI && window.MonterrosoAudCI._Z;
    if (CI && c.tipo === 'cicuest') { Object.assign(CI, { a: Z.a, tab: 'cu', area: c.area || '' }); A.ir('aud-ci'); return; }
    if (CI && c.tipo === 'matriz') { Object.assign(CI, { a: Z.a, tab: 'mr', mt: c.ref }); A.ir('aud-ci'); return; }
    if (CI && c.tipo === 'entrevista') { Object.assign(CI, { a: Z.a, tab: 'en', ent: c.ref }); A.ir('aud-ci'); return; }
    if (CI && c.tipo === 'memo') { Object.assign(CI, { a: Z.a, tab: 'me' }); A.ir('aud-ci'); return; }
    if ((c.tipo === 'libro' || c.tipo === 'form') && window.MonterrosoAudBib) { window.MonterrosoAudBib.abrir(c.ref, 'ced'); return; }
    A.aviso('Ese papel se abre en AuditOS.');
  }

  async function cargar(a) {
    await listas();
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (!Z.a || Z.a.id !== a.id) Z.ref = null;
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} }; ceds(Z.S);
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };
  const despues = () => { clearTimeout(Z.tm); Z.tm = setTimeout(enCola, 700); };
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop; fn(); se.scrollTop = y; };
  const arriba = cn => { const h = cn.querySelector('.aud-gn'); if (h) h.scrollIntoView({ block: 'start' }); };

  async function pintar(cn) {
    const T = 'Papeles generales';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">02</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" title="Abre «Mis auditorías» para escoger la auditoría que vas a trabajar" class="aud-btn aud-oro" data-aud-ir="aud-auditorias">Ir a Mis auditorías</button></div></section></div>`; return; }
    dibujar(cn);
  }
  function dibujar(cn) {
    const c = Z.ref && ceds(Z.S)[Z.ref];
    cn.innerHTML = A.encabezado('AuditOS', 'Papeles generales') + `<div class="aud-app aud-gn">${c ? lista(c) : inicio()}${E().puedeEditar(Z.a) ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
  }
  function inicio() {
    const a = Z.a, S = Z.S, ed = E().puedeEditar(a), I = indice(S), nOk = I.filter(x => x.ok).length;
    const fila = x => `<div class="aud-ci-ar" data-gn-k="${esc(nrm(x.ref + ' ' + x.t + ' ' + x.tipo))}"><div class="aud-ci-arn"><b>${esc(x.ref)} · ${esc(x.t)}</b><small>${esc(x.tipo)}${x.av ? ' · ' + esc(x.av) : ''}</small></div><div class="aud-ci-are">${x.ok ? '<span class="aud-ci-ok">✓ autorizado</span>' : '<span class="aud-ci-niv">En proceso</span>'}</div><button type="button" title="Abre ${esc(x.ref)} en la pantalla donde se trabaja" class="m-btn m-btn-secundario m-btn-sm" data-gn-ir="${esc(x.ref)}">Abrir</button></div>`;
    const tarjeta = k => { const L = LIS[k], c = ceds(S)[k], n = L.s.reduce((t, s) => t + s.r.filter(r => r[1] >= 0).length, 0), st = c ? stLista(c) : null;
      return `<div class="aud-ci-ar"><div class="aud-ci-arn"><b>${esc(k)} · ${esc(L.n.replace(/^(NIA \d+|FIN-\d+) · /, ''))}</b><small>${esc(L.n.match(/^(NIA \d+|FIN-\d+)/) ? L.n.match(/^(NIA \d+|FIN-\d+)/)[0] : '')} · ${n} requisitos${st ? ` · ${st.res} de ${st.tot} respondidos` : ''}</small></div><div class="aud-ci-are">${c ? (cerrada(c) ? '<span class="aud-ci-ok">✓ autorizada</span>' : `<span class="aud-ci-niv">${st.p} %</span>`) : ''}</div>${c ? `<button type="button" title="Abre la lista de verificación ${esc(k)}" class="m-btn m-btn-secundario m-btn-sm" data-gn-ab="${esc(k)}">Abrir</button>` : ed ? `<button type="button" title="Crea la lista de verificación ${esc(k)} para empezar a responderla" class="m-btn m-btn-secundario m-btn-sm" data-gn-crear="${esc(k)}">Crear</button>` : ''}</div>`; };
    return `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">02 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>Papeles generales</h2><p>${I.length} ${I.length === 1 ? 'papel' : 'papeles'} en el índice, ${nOk} ${nOk === 1 ? 'autorizado' : 'autorizados'}. Las listas de verificación de las NIA se crean cuando toca.</p></div></section>
      <section class="aud-card"><h3>Índice de papeles generales</h3>${I.length ? `${I.length > 12 ? '<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar papel</span><input type="search" data-gn-q placeholder="Referencia, nombre o tipo" value=""></label><small data-gn-n></small></div>' : ''}<div class="aud-ci-ars">${I.map(fila).join('')}</div>` : '<p class="m-texto-suave">Todavía no hay papeles generales: se crean al trabajar la ficha, los cuestionarios, las matrices y lo demás de la 02.</p>'}</section>
      <section class="aud-card"><h3>Listas de verificación · planificación y ejecución</h3><p class="m-texto-suave">Las que se trabajan ahora: planificación, riesgos, fraude, partes vinculadas, empresa en funcionamiento, evidencia y muestreo.</p><div class="aud-ci-ars">${PLAN.filter(k => LIS[k]).map(tarjeta).join('')}</div></section>
      <section class="aud-card"><h3>Listas de verificación · cierre e informe</h3><p class="m-texto-suave">Para la 04 y la 05: hechos posteriores, manifestaciones escritas, opinión, comparativos, otra información, informes especiales y los formatos FIN de conclusión.</p><div class="aud-ci-ars">${CIERRE.filter(k => LIS[k]).map(tarjeta).join('')}</div></section>`;
  }
  function lista(c) {
    const ed = E().puedeEditar(Z.a), lk = cerrada(c), dis = !ed || lk ? 'disabled' : '', st = stLista(c), yo = String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase(), papel = Z.S.genPapel && Z.S.genPapel[c.ref]; let n = 0;
    const secs = c.secciones.map((s, i) => `<section class="aud-card"><h3>${esc(s.t)}</h3><div class="aud-cn-qs">${s.items.map((it, j) => { if (it.l < 0) return `<p class="aud-cn-sub">${esc(it.t)}</p>`; if (it.l === 0) n++; const k = `${i}|${j}`, bt = (v, t) => `<button type="button" title="${dis ? (lk ? 'Ya está autorizada: hay que reabrirla para cambiar la respuesta' : 'Solo ver: no puedes responder') : (v === 'NA' ? 'Marca que no aplica' : v === 'NO' ? 'Marca que no se cumple; pide explicarlo en el comentario' : 'Marca que se cumple') + '; tocarlo otra vez la quita'}" class="m-chip" data-gn-r="${k}" data-v="${v}" aria-pressed="${it.r === v}" ${dis}>${t}</button>`;
      return `<div class="aud-cn-q${it.r === 'NO' ? ' aud-ci-mal' : ''}${it.l === 1 ? ' aud-gn-sub' : ''}"><div class="aud-cn-qt"><span class="aud-cn-n">${it.l === 0 ? n : '·'}</span>${it.nuevo && !dis ? `<input class="m-input aud-cn-qin" data-gn-t="${k}" value="${esc(it.t)}" placeholder="Escribe el requisito" aria-label="Requisito nuevo">` : `<span>${esc(it.t)}</span>`}</div>
        <div class="aud-ci-rs"><div class="erp-chips" role="group" aria-label="Cumplimiento">${bt('SI', 'Sí')}${bt('NO', 'No')}${bt('NA', 'N/A')}</div>${it.por ? `<small class="m-texto-suave">${esc(it.por)}</small>` : ''}</div>
        <div class="aud-ci-ob"><label class="erp-campo aud-gn-ref"><span class="sr-only">Referencia</span><input data-gn-ref="${k}" value="${esc(it.ref || '')}" placeholder="Ref. P/T" ${dis}></label><label class="erp-campo"><span class="sr-only">Comentario</span><input data-gn-obs="${k}" value="${esc(it.obs || '')}" placeholder="${it.r === 'NO' ? 'Explica qué no se cumple y qué se hará (obligatorio)' : 'Qué revisaste y en qué papel quedó'}" ${dis}></label></div></div>`; }).join('')}</div>${dis ? '' : `<div class="aud-acc"><button type="button" title="Agrega un requisito en blanco al final de esta sección" class="m-btn m-btn-secundario m-btn-sm" data-gn-add="${i}">＋ Agregar requisito</button></div>`}</section>`).join('');
    const firmas = FIRMAS.map(([f, t]) => { const x = firmaDe(c, f); return `<div class="aud-mt-fi"><span class="aud-eti">${t}</span>${x ? `<b>${esc(x.nombre)}</b><small>${esc(fdl(x.en))}</small>${ed && !x.deAuditOS && x.email === yo && (f === 'autorizo' || !lk) ? `<button type="button" title="Quita tu firma de este papel; puedes volver a firmar" class="m-btn m-btn-secundario m-btn-sm" data-gn-quitar="${f}">Quitar mi firma</button>` : ''}` : ed && !lk ? `<button type="button" title="${f === 'autorizo' ? 'Autoriza la lista: queda cerrada hasta que Administración la reabra; antes explica cada «No»' : 'Pone tu nombre y la fecha de hoy como «' + t + '»'}" class="m-btn m-btn-secundario m-btn-sm" data-gn-firmar="${f}">Firmar</button>` : '<small>Sin firmar</small>'}</div>`; }).join('');
    return `<section class="aud-card"><div class="aud-cn-cab"><button type="button" title="Regresa al índice de papeles generales" class="m-btn m-btn-secundario m-btn-sm" data-gn-volver>‹ Papeles generales</button>${st.no ? `<span class="aud-ci-niv n-bajo">${st.no} «No»${st.nosc ? ` · ${st.nosc} sin comentario` : ''}</span>` : ''}</div><h3 class="aud-ci-h">${esc(c.ref)} · ${esc(c.titulo)}</h3><p class="m-texto-suave">Lista de verificación${lk ? ' · <b>autorizada: queda cerrada</b>' : ''}</p>
        <div class="aud-cn-av"><span data-gn-av>${st.res} de ${st.tot} respondidos · ${st.p} %</span><div class="aud-cn-bar"><i style="width:${st.p}%"></i></div></div>
        ${dis ? '' : `<div class="aud-acc"><button type="button" title="Marca como «Sí» los requisitos sin respuesta; lo ya respondido no cambia y pide confirmar" class="m-btn m-btn-secundario m-btn-sm" data-gn-todo>Marcar lo pendiente como «Sí»</button></div>`}</section>
      ${secs}
      <section class="aud-card"><div class="aud-cn-meta"><label class="erp-campo aud-cn-ancho"><span>Observaciones</span><textarea rows="3" data-gn-c="obs" ${dis}>${esc(c.obs || '')}</textarea></label><label class="erp-campo aud-cn-ancho"><span>Conclusión</span><textarea rows="3" data-gn-c="conclusion" ${dis} placeholder="¿Se cumplió la norma? ¿Qué queda pendiente?">${esc(c.conclusion || '')}</textarea></label></div></section>
      <section class="aud-card"><h3>Firmas</h3><div class="aud-mt-fs">${firmas}</div>${lk && window.MonterrosoAuditos.jefe() ? '<div class="aud-acc"><button type="button" title="Quita la autorización para volver a hacer cambios; pide confirmar y queda en el historial" class="m-btn m-btn-secundario m-btn-sm" data-gn-reabrir>Reabrir (quita la autorización)</button></div>' : ''}</section>
      <details class="aud-card aud-mas"><summary><b>Más</b><small>La lista en PDF${papel ? ' (guardada el ' + esc(fdl(papel.en)) + ')' : ''} y el objetivo</small></summary><div class="aud-acc">${ed ? `<button type="button" title="Arma el PDF de la lista y lo guarda en la carpeta ${CIERRE.includes(c.ref) ? '04.5 Revisión y control de calidad' : '02.5 Estrategia y plan de auditoría'}" class="m-btn m-btn-secundario m-btn-sm" data-gn-pdf>${papel ? 'Volver a guardar' : 'Guardar'} la lista (PDF)</button>` : ''}${papel ? '<button type="button" title="Abre el PDF de la lista que ya se guardó" class="m-btn m-btn-secundario m-btn-sm" data-gn-ver>Ver el PDF</button>' : ''}${ed && !lk ? '<button type="button" title="Quita esta lista con sus respuestas; pide confirmar y queda en el historial" class="m-btn m-btn-secundario m-btn-sm" data-gn-borrar>Quitar esta lista</button>' : ''}</div><h3>Objetivo</h3><p class="m-texto-suave">${esc(c.obj || '')}</p></details>`;
  }
  function nuevaLista(k) { const L = LIS[k]; return { ref: k, nivel: 'lista', tipo: 'lista', titulo: L.n, padre: 'GEN', obj: L.o || '', secciones: L.s.map(s => ({ t: s.t, items: s.r.map(r => ({ t: r[0], l: r[1], r: '', por: '', ref: '', obs: '' })) })), firmas: {}, version: 1, obs: '', conclusion: '' }; }

  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-gn'), S = Z.S, c = () => Z.ref && ceds(S)[Z.ref], it = k => { const [i, j] = k.split('|').map(Number); return c().secciones[i].items[j]; }, redibujar = () => quieto(cn, () => dibujar(cn));
    const vivo = () => { const x = c(), st = stLista(x), b = cn.querySelector('[data-gn-av]'); if (b) { b.textContent = `${st.res} de ${st.tot} respondidos · ${st.p} %`; b.parentElement.querySelector('i').style.width = st.p + '%'; } };
    raiz.addEventListener('input', e => {
      const t = e.target, d = t.dataset;
      if (d.gnQ !== undefined) { const v = nrm(t.value.trim()); let n = 0; cn.querySelectorAll('[data-gn-k]').forEach(r => { const ok = !v || r.dataset.gnK.includes(v); r.hidden = !ok; if (ok) n++; }); const nn = cn.querySelector('[data-gn-n]'); if (nn) nn.textContent = v ? `${n} ${n === 1 ? 'papel' : 'papeles'}` : ''; return; }
      if (d.gnRef) it(d.gnRef).ref = t.value;
      else if (d.gnObs) { it(d.gnObs).obs = t.value; }
      else if (d.gnT) it(d.gnT).t = t.value;
      else if (d.gnC) c()[d.gnC] = t.value;
      else return;
      despues();
    });
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; const ds = b.dataset;
      if (ds.gnIr) { const x = indice(S).find(y => y.ref === ds.gnIr); if (x && ir(x) === 'aqui') { dibujar(cn); arriba(cn); } return; }
      if (ds.gnAb) { Z.ref = ds.gnAb; dibujar(cn); arriba(cn); return; }
      if (ds.gnCrear) { ceds(S)[ds.gnCrear] = nuevaLista(ds.gnCrear); if (await enCola()) { Z.ref = ds.gnCrear; dibujar(cn); arriba(cn); } return; }
      if ('gnVolver' in ds) { Z.ref = null; dibujar(cn); arriba(cn); return; }
      if (ds.gnR) { const x = it(ds.gnR); x.r = x.r === ds.v ? '' : ds.v; x.por = A.iniciales(); b.parentElement.querySelectorAll('[data-gn-r]').forEach(y => y.setAttribute('aria-pressed', String(y.dataset.v === x.r))); const q = b.closest('.aud-cn-q'); q.classList.toggle('aud-ci-mal', x.r === 'NO'); const o = q.querySelector('[data-gn-obs]'); if (o) o.placeholder = x.r === 'NO' ? 'Explica qué no se cumple y qué se hará (obligatorio)' : 'Qué revisaste y en qué papel quedó'; vivo(); despues(); if (x.r === 'NO' && o && !String(x.obs || '').trim()) o.focus({ preventScroll: true }); return; }
      if ('gnTodo' in ds) { const x = c(); let n = 0; x.secciones.forEach(s => s.items.forEach(i => { if (i.l >= 0 && !i.r) n++; })); if (!n) { A.aviso('No hay requisitos pendientes.'); return; } A.confirmar('¿Marcar lo pendiente como «Sí»?', `Se marcan ${n} ${n === 1 ? 'requisito' : 'requisitos'} sin respuesta como cumplidos. Lo que ya respondiste no cambia.`, 'Marcar', async () => { const ini = A.iniciales(); x.secciones.forEach(s => s.items.forEach(i => { if (i.l >= 0 && !i.r) { i.r = 'SI'; i.por = ini; } })); if (await enCola()) redibujar(); }); return; }
      if (ds.gnAdd !== undefined) { const s = c().secciones[+ds.gnAdd]; s.items.push({ t: '', l: 0, r: '', por: '', ref: '', obs: '', nuevo: true }); if (await enCola()) { redibujar(); const L = cn.querySelectorAll(`[data-gn-t^="${ds.gnAdd}|"]`); if (L.length) L[L.length - 1].focus({ preventScroll: true }); } return; }
      if (ds.gnFirmar) { const x = c(), f = ds.gnFirmar, go = async () => { x.firmas = x.firmas || {}; x.firmas[f] = { nombre: (A.S.yo && A.S.yo.usuario) || A.iniciales(), email: String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase(), en: new Date().toISOString() }; if (await enCola()) { A.aviso(f === 'autorizo' ? 'Autorizada: queda cerrada.' : 'Firmado.'); redibujar(); } };
        if (f === 'autorizo') { const st = stLista(x); if (st.nosc) { A.aviso(`Hay ${st.nosc} «No» sin comentario: explícalos antes de autorizar.`, 7000); return; } A.confirmar('¿Autorizar la lista?', `Al autorizar «${esc(x.ref)}», queda cerrada para cambios hasta que alguien de Administración la reabra.${st.res < st.tot ? ` Quedan ${st.tot - st.res} requisitos sin responder.` : ''}`, 'Autorizar', go); } else go(); return; }
      if (ds.gnQuitar) { delete c().firmas[ds.gnQuitar]; if (await enCola()) redibujar(); return; }
      if ('gnReabrir' in ds) { const x = c(); A.confirmar('¿Reabrir la lista?', 'Se quita la firma de autorización y se puede volver a cambiar. Queda en el historial.', 'Reabrir', async () => { delete x.firmas.autorizo; x.version = (x.version || 1) + 1; if (await enCola()) redibujar(); }); return; }
      if ('gnBorrar' in ds) { const x = c(), st = stLista(x); A.confirmar('¿Quitar esta lista?', `Se quita ${esc(x.ref)}${st.res ? ` con ${st.res} requisitos respondidos` : ''}. Queda en el historial de la auditoría.`, 'Quitar', async () => { delete ceds(S)[x.ref]; Z.ref = null; if (await enCola()) { dibujar(cn); arriba(cn); } }); return; }
      if ('gnPdf' in ds) { b.disabled = true; await guardarPapel(cn); if (b.isConnected) b.disabled = false; return; }
      if ('gnVer' in ds) { const p = S.genPapel && S.genPapel[Z.ref]; if (p && window.MonterrosoAudLegal) window.MonterrosoAudLegal.verDoc(p); }
    });
  }

  const corto = a => { const c = A.cliDe(a.cliente_id), s = (c && (c.nombre_simplificado || A.nombreCli(c))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); return (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); };
  function htmlPapel(c) {
    const a = Z.a, sn = v => v === 'SI' ? 'Sí' : v === 'NO' ? 'No' : v === 'NA' ? 'N/A' : '—'; let n = 0;
    const secs = c.secciones.map(s => `<h2>${esc(s.t)}</h2><table><thead><tr><th style="width:24px">#</th><th>Requisito</th><th style="width:52px">Cumple</th><th style="width:52px">Ref. P/T</th><th style="width:30%">Comentario</th></tr></thead><tbody>${s.items.map(it => it.l < 0 ? `<tr><td colspan="5"><b>${esc(it.t)}</b></td></tr>` : `<tr><td>${it.l === 0 ? ++n : ''}</td><td${it.l === 1 ? ' style="padding-left:14px"' : ''}>${esc(it.t)}</td><td>${sn(it.r)}</td><td>${esc(it.ref || '')}</td><td>${esc(it.obs || '')}</td></tr>`).join('')}</tbody></table>`).join('');
    const fir = FIRMAS.map(([f, t]) => { const x = firmaDe(c, f); return `<div><small>${t}</small><b>${x ? esc(x.nombre) : '&nbsp;'}</b><small>${x ? esc(fdl(x.en)) : ''}</small></div>`; }).join('');
    return `<div class="m-doc aud-mt-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>${esc(String(c.titulo).toUpperCase())}</h1><p>${esc(a.entidad)} · período terminado el ${esc(fdl(a.anio + '-12-31'))} · Referencia de P/T: ${esc(c.ref)}</p></div></header><h2>Objetivo</h2><p>${esc(c.obj || '—')}</p>${secs}<h2>Observaciones</h2><p>${esc(c.obs || '—')}</p><h2>Conclusión</h2><p>${esc(c.conclusion || '—')}</p><div class="aud-mt-dfi aud-cn-dfi">${fir}</div><p class="aud-mt-pie">Auditores & Consultores MONTERROSO · Lista de verificación de las NIA</p></div>`;
  }
  async function guardarPapel(cn) {
    const a = Z.a, c = ceds(Z.S)[Z.ref]; if (!a.carpeta) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    let caja = null;
    try {
      if (!window.html2canvas) await A.cargarScript('/app/lib/pdf-salida/html2canvas.min.js');
      if (!(window.jspdf && window.jspdf.jsPDF)) await A.cargarScript('/app/lib/pdf-salida/jspdf.umd.min.js');
      caja = document.createElement('div'); caja.className = 'aud-mt-fuera'; caja.innerHTML = htmlPapel(c); document.body.appendChild(caja);
      await Promise.all([...caja.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
      const doc = caja.firstElementChild, top0 = doc.getBoundingClientRect().top, docH = doc.offsetHeight, docW = doc.offsetWidth;
      const marcas = [...new Set([...doc.querySelectorAll('tr, h2, .aud-mt-dfi')].map(e => Math.round(e.getBoundingClientRect().top - top0)))].sort((x, y) => x - y);
      const cv = await window.html2canvas(doc, { scale: 2, backgroundColor: '#ffffff', logging: false });
      const pdf = new window.jspdf.jsPDF({ unit: 'in', format: 'letter' }), W = 8.5, H = 11, M = 0.5, alto = cv.height * W / cv.width, k = cv.height / docH, p1 = docW * H / W, pN = docW * (H - 2 * M) / W;
      if (alto <= H) pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, W, alto);
      else {
        const cortes = [0], cap = () => cortes.length === 1 ? p1 - M * docW / W : pN; let ini = 0;
        while (docH - ini > cap()) { const lim = ini + cap(), x = marcas.filter(m => m > ini + 40 && m <= lim).pop() || Math.floor(lim); cortes.push(x); ini = x; }
        cortes.push(docH);
        for (let i = 0; i < cortes.length - 1; i++) { const y = Math.round(cortes[i] * k), h = Math.round((cortes[i + 1] - cortes[i]) * k); if (h <= 0) continue; const c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = h; c2.getContext('2d').drawImage(cv, 0, y, cv.width, h, 0, 0, cv.width, h); if (i) pdf.addPage('letter'); pdf.addImage(c2.toDataURL('image/jpeg', 0.92), 'JPEG', 0, i ? M : 0, W, h * W / cv.width); }
      }
      const cierre = CIERRE.includes(c.ref), d = new Date(), nombre = `${cierre ? '04.5' : '02.5'} Lista ${c.ref} ${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.pdf`;
      const file = new File([pdf.output('blob')], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return; }
      const sub = a.carpeta.v === 2 ? (cierre ? SUB_C : SUB_P) : 'Originales', r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
      Z.S.genPapel = Z.S.genPapel || {}; Z.S.genPapel[c.ref] = Object.assign({}, r, { en: new Date().toISOString(), por: A.iniciales() });
      if (await enCola()) { A.aviso('Guardado en ' + (sub === 'Originales' ? 'Originales' : sub.split('/')[1]) + ': ' + r.nombre, 8000); quieto(cn, () => dibujar(cn)); }
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
    finally { if (caja) caja.remove(); }
  }
  function iniciar(api) { A = api; }
  return { iniciar, pintar, nuevaLista, listas, _Z: Z };
})();
