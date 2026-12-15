window.MonterrosoAudBit = (() => {
  let A = null;
  const Z = { a: null, vista: 'aud-log', hist: null, total: 0, nube: null, fp: '', fd: '', fh: '', ld: null, ldBase: undefined, puede: null, edit: null, nueva: false };
  const esc = s => A.esc(s), Q = n => String(A.Q(n)).replace(/^Q /, 'Q ');
  const E = () => window.MonterrosoAudEnc, C = () => window.MonterrosoAudCifras;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { if (typeof v === 'number') return v; const f = C() && C().numF; const n = f ? f(v) : Number(String(v || '').replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const fh = t => { const d = new Date(t); return isNaN(d) ? String(t || '') : d.toLocaleString('es-GT', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }); };
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const yoNom = () => (A.S.yo && A.S.yo.usuario) || A.iniciales();
  const VISTAS = { 'aud-log': 'Bitácora de la auditoría', 'aud-confidencial': 'Confidencial (99)' };
  const HOJA = { encargo: 'Encargo', ruta: 'Ruta', legal: 'Carpeta legal', docs: 'Requerimientos', reqs: 'Requerimientos', indep: 'Independencia', balanza: 'Balanza', mat: 'Materialidad', ci: 'Control interno', cedulas: 'Papeles y cédulas', secciones: 'Programa', proc: 'Programa', hitos: 'Plazos', asig: 'Equipo y áreas', equipo: 'Equipo y áreas', cent: 'Centralizadora y sumarias', ana: 'Analíticas', partidas: 'Ajustes y reclasificaciones', difs: 'Diferencias', omis: 'Diferencias', fiscal: 'ISR', iva: 'IVA', ivaLib: 'IVA', plan: 'Planilla', teso: 'Tesorería', conf: 'Confirmaciones', exped: 'Expedientes', cump: 'Leyes', flujo: 'Flujo de efectivo', ecp: 'Patrimonio', revAj: 'Ajustes y reclasificaciones', revDif: 'Diferencias', finRaz: 'Analítica final', finPost: 'Hechos posteriores', cal: 'Verificador', calRev: 'Revisiones', inf: 'Estados y notas', op: 'Dictamen', hallazgos: 'Hallazgos', hall: 'Carta a la gerencia', hallSug: 'Sugeridos', disc: 'Discusión', horas: 'Horas', entrega: 'Entrega', cierre: 'Cierre', mw: 'Carpeta legal', antes: 'Auditorías de antes' };
  const ORIG = ['Tesorería', 'Hechos posteriores', 'Confirmaciones', 'Muestreo', 'IVA e ISR', 'Planilla', 'Indagación', 'Otra'];
  const DEC = [['', 'Por analizar'], ['descartada', 'Descartada con fundamento'], ['sospechosa', 'Sospechosa: RTS por el oficial']];
  const DECN = Object.fromEntries(DEC);
  const nomH = k => HOJA[k] || k;

  async function ldPedir(op, x) {
    if (A.DEMO) { const D = A.S.demoAud99 || (A.S.demoAud99 = { t: [] }); if (op === 'yo') return { yo: { puede: true, jefe: true } }; if (op === 'leer') return { data: D.t.filter(r => r.auditoria_id === x.auditoria_id).map(r => JSON.parse(JSON.stringify(r))) }; if (op === 'guardar') { const i = D.t.findIndex(r => r.auditoria_id === x.auditoria_id), ya = i >= 0 ? D.t[i] : null; if (ya && x.base !== undefined && (x.base || null) !== (ya.actualizado_en || null)) { const e = new Error('Otra persona cambió esto mientras lo tenías abierto.'); e.codigo = 409; throw e; } const f = { cliente_id: x.cliente_id, auditoria_id: x.auditoria_id, valor: x.valor, actualizado_en: new Date().toISOString(), actualizado_por: yoNom() }; if (i >= 0) D.t[i] = f; else D.t.push(f); return { data: JSON.parse(JSON.stringify(f)) }; } return {}; }
    const token = await A.token();
    const r = await fetch('/api/antilavado', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ op, token }, x || {})) });
    const j = await r.json().catch(() => null);
    if (!r.ok || !j) { const e = new Error((j && j.error) || (r.status === 404 ? 'Este equipo tiene un M ONE viejo: ciérralo y ábrelo otra vez desde el Escritorio.' : 'Error ' + r.status)); e.codigo = r.status; throw e; }
    return j;
  }
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop; fn(); se.scrollTop = y; };

  async function pintar(cn, id) {
    Z.vista = VISTAS[id] ? id : 'aud-log'; const T = VISTAS[Z.vista];
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">${Z.vista === 'aud-log' ? '06' : '99'}</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias">Ir a Mis auditorías</button></div></section></div>`; return; }
    if (!Z.a || Z.a.id !== a.id) { Z.fp = ''; Z.fd = ''; Z.fh = ''; Z.edit = null; Z.nueva = false; }
    Z.a = a;
    try {
      if (Z.vista === 'aud-log') {
        const r = await pedir('historia', { cliente_id: a.cliente_id, auditoria_id: a.id }); Z.hist = (r && r.data) || []; Z.total = (r && r.total) || Z.hist.length;
        Z.nube = null; if (a.nube) { try { const l = (await pedir('leer', { tabla: 'aud_nube', cliente_id: a.cliente_id, auditoria_id: a.id })).data || []; Z.nube = l[0] && l[0].bitacora ? l[0].bitacora : null; } catch (x) { Z.nube = null; } }
      } else {
        const y = await ldPedir('yo', {}); Z.puede = !!(y && y.yo && y.yo.puede);
        if (Z.puede) { const l = (await ldPedir('leer', { tabla: 'ld_aud', cliente_id: a.cliente_id, auditoria_id: a.id })).data || []; const f = l.find(r => String(r.auditoria_id) === String(a.id)); Z.ldBase = f ? f.actualizado_en : undefined; Z.ld = (f && f.valor) || { ops: [] }; Z.ld.ops = Z.ld.ops || []; }
      }
    } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    dibujar(cn);
  }
  const kpi = (l, v, s, cls) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b class="${cls || ''}">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  function dibujar(cn) {
    const cuerpo = Z.vista === 'aud-confidencial' ? htmlConf() : htmlLog();
    cn.innerHTML = A.encabezado('AuditOS', VISTAS[Z.vista]) + `<div class="aud-app aud-im aud-bt">${cuerpo}</div>`;
    enlazar(cn);
  }

  function htmlLog() {
    const L = Z.hist || [], pers = [...new Set(L.map(x => x.por).filter(Boolean))].sort(), V = L.filter(x => (!Z.fp || x.por === Z.fp) && (!Z.fd || String(x.en).slice(0, 10) >= Z.fd) && (!Z.fh || String(x.en).slice(0, 10) <= Z.fh));
    const fila = x => { const H = [...new Set((x.claves || []).map(nomH))]; return `<div class="aud-bt-l" data-bt-row><span><b>${esc(fh(x.en))} · ${esc(x.por || 'Sin nombre')}</b><small>${x.primera ? 'Primera versión guardada' : H.length ? esc(H.slice(0, 6).join(' · ')) + (H.length > 6 ? ' y ' + (H.length - 6) + ' más' : '') : 'Sin cambios en las hojas'}</small></span></div>`; };
    const nb = Z.nube, NF = nb && nb.filas ? nb.filas.slice().reverse() : [];
    return `<p class="m-texto-suave aud-bt-int">Quién guardó, cuándo y qué hojas cambiaron. Solo lectura.</p>
      <div class="aud-kpis">${kpi('Guardados', String(Z.total), L.length < Z.total ? 'Se muestran los últimos ' + L.length : '')}${kpi('Personas', String(pers.length), esc(pers.slice(0, 3).join(', ')))}${kpi('Último', L[0] ? esc(fh(L[0].en)) : '—', L[0] ? esc(L[0].por || '') : '')}</div>
      <section class="aud-card"><div class="aud-cn-meta"><label class="erp-campo"><span>Persona</span><select data-bt-fp><option value="">Todas</option>${pers.map(p => `<option ${Z.fp === p ? 'selected' : ''}>${esc(p)}</option>`).join('')}</select></label><label class="erp-campo"><span>Desde</span><input type="date" data-bt-fd value="${esc(Z.fd)}"></label><label class="erp-campo"><span>Hasta</span><input type="date" data-bt-fh value="${esc(Z.fh)}"></label></div>
        ${V.length > 12 ? '<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-bt-q placeholder="Persona u hoja" value=""></label><small data-bt-cnt></small></div>' : ''}<div class="aud-bt-ls">${V.map(fila).join('') || '<p class="m-texto-suave">No hay guardados con estos filtros.</p>'}</div></section>
      ${nb ? `<details class="aud-card aud-mas"><summary><b>Bitácora traída de AuditOS</b><small>${nb.n || NF.length} registros${nb.completa === false ? ' · la cadena de huellas no está completa' : ''}</small></summary>${NF.length > 12 ? '<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-bt-q2 placeholder="Correo, acción o detalle" value=""></label><small data-bt-cnt2></small></div>' : ''}<div class="aud-bt-ls">${NF.slice(0, 300).map(f => `<div class="aud-bt-l" data-bt-row2><span><b>${esc(fh(f[0]))} · ${esc(f[1] || '')}</b><small>${esc(f[2] || '')}${f[3] ? ' · ' + esc(String(f[3]).slice(0, 160)) : ''}</small></span></div>`).join('')}</div></details>` : ''}`;
  }

  function htmlConf() {
    const a = Z.a;
    const top = `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">99 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>Confidencial</h2><p>Solo lo ven Administración, Desarrollador y quien tenga el permiso «Antilavado»; nunca va a la carpeta de la auditoría.</p></div></section>`;
    if (!Z.puede) return top + '<section class="aud-card"><p class="aud-im-c av">No tienes el permiso «Antilavado». Pídeselo a administración.</p></section>';
    const L = Z.ld.ops, n = k => L.filter(x => (x.decision || '') === k).length, sinR = L.filter(x => x.decision === 'sospechosa' && !(x.rts && x.rts.fecha)).length;
    const form = o => `<div class="aud-cn-meta"><label class="erp-campo"><span>Fecha</span><input type="date" data-bt-e="f" value="${esc(o.f || '')}"></label><label class="erp-campo"><span>Monto</span><input inputmode="decimal" data-bt-e="monto" value="${o.monto ? esc(String(o.monto)) : ''}" placeholder="0.00"></label><label class="erp-campo"><span>De dónde salió</span><select data-bt-e="origen">${ORIG.map(t => `<option ${o.origen === t ? 'selected' : ''}>${t}</option>`).join('')}</select></label><label class="erp-campo"><span>Persona o tercero</span><input data-bt-e="tercero" value="${esc(o.tercero || '')}"></label><label class="erp-campo aud-cn-ancho"><span>Qué se observó</span><textarea rows="3" data-bt-e="desc">${esc(o.desc || '')}</textarea></label><label class="erp-campo aud-cn-ancho"><span>Análisis</span><textarea rows="3" data-bt-e="analisis">${esc(o.analisis || '')}</textarea></label><div class="erp-campo aud-cn-ancho aud-bt-dec"><span>Decisión</span><span class="aud-sn aud-sn-r" role="radiogroup" aria-label="Decisión">${[['', 'Por analizar', 'Todavía se está analizando'], ['descartada', 'Descartada', 'No es sospechosa; escribe el fundamento abajo'], ['sospechosa', 'Sospechosa', 'Va al oficial de cumplimiento para el RTS a la IVE; sin avisarle al cliente']].map(([k, tx, ti]) => `<button type="button" role="radio" data-bt-dec="${k}" data-v="${k || 'pend'}" aria-checked="${(o.decision || '') === k}" title="${ti}">${tx}</button>`).join('')}<input type="hidden" data-bt-e="decision" value="${esc(o.decision || '')}"></span></div><label class="erp-campo aud-cn-ancho"><span>Fundamento de la decisión</span><textarea rows="2" data-bt-e="fundamento">${esc(o.fundamento || '')}</textarea></label><label class="erp-campo" data-bt-rts ${o.decision === 'sospechosa' ? '' : 'hidden'}><span>Fecha del RTS</span><input type="date" data-bt-e="rtsFecha" value="${esc((o.rts || {}).fecha || '')}"></label><label class="erp-campo" data-bt-rts ${o.decision === 'sospechosa' ? '' : 'hidden'}><span>Número del RTS</span><input data-bt-e="rtsNum" value="${esc((o.rts || {}).numero || '')}"></label></div><div class="aud-acc"><button type="button" class="m-btn m-btn-primario m-btn-sm" data-bt-g title="Guarda la operación en lo confidencial">Guardar</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bt-c title="Cierra sin guardar lo que cambiaste">Cancelar</button></div>`;
    const card = o => { if (Z.edit && Z.edit.id === o.id) return `<div class="aud-hl-h edit">${form(Z.edit)}</div>`;
      return `<div class="aud-hl-h" data-bt-row><div class="aud-hl-hh"><span class="aud-hl-n">${esc(fdl(o.f).slice(0, 5) || '—')}</span><span><b>${esc(o.tercero || 'Sin tercero')} · ${o.monto ? Q(num(o.monto)) : 'sin monto'}</b><small>${esc(o.origen || '')} · <span class="aud-hl-ap ${o.decision === 'descartada' ? 'aprobado' : o.decision === 'sospechosa' ? 'rechazado' : 'pend'}">${esc(DECN[o.decision || ''])}</span>${o.rts && o.rts.fecha ? ' · RTS ' + esc(o.rts.numero || '') + ' del ' + esc(fdl(o.rts.fecha)) : o.decision === 'sospechosa' ? ' · <b>falta el RTS</b>' : ''} · anotó ${esc(o.por || '')}</small></span></div><p class="aud-hl-tx">${esc(o.desc || '')}</p>${o.analisis ? `<p class="aud-hl-tx"><b>Análisis:</b> ${esc(o.analisis)}</p>` : ''}<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bt-ed="${esc(o.id)}" aria-label="Editar la operación">✎ Editar</button></div></div>`; };
    return top + `<div class="aud-kpis">${kpi('Inusuales', String(L.length), n('') ? n('') + ' por analizar' : '', n('') ? 'aud-ce-mal' : '')}${kpi('Sospechosas', String(n('sospechosa')), sinR ? sinR + ' sin RTS' : 'Con su RTS', sinR ? 'aud-ce-mal' : '')}${kpi('Descartadas', String(n('descartada')), 'Con fundamento')}</div>
      ${sinR ? '<p class="aud-im-c mal">Hay operaciones sospechosas sin RTS: el oficial de cumplimiento las reporta a la IVE con prontitud, en los plazos del reglamento, y sin avisarle al cliente.</p>' : ''}
      <section class="aud-card"><h3>Operaciones inusuales</h3>${L.length > 12 ? '<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-bt-q placeholder="Tercero, origen o texto" value=""></label><small data-bt-cnt></small></div>' : ''}<div class="aud-hl-hs">${Z.edit && Z.nueva ? `<div class="aud-hl-h edit">${form(Z.edit)}</div>` : ''}${L.slice().sort((x, y) => String(y.f).localeCompare(String(x.f))).map(card).join('') || (Z.nueva ? '' : '<p class="m-texto-suave">No hay operaciones inusuales anotadas en esta auditoría.</p>')}</div>${Z.edit ? '' : '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-bt-nueva title="Anota una operación inusual que se vio en la auditoría">＋ Operación inusual</button></div>'}</section>`;
  }

  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-bt'), redib = () => quieto(cn, () => dibujar(cn));
    const filtrar = (qs, rs, cs) => { const t = raiz.querySelector(qs); if (!t) return; const q = nrm(t.value.trim()), R = [...raiz.querySelectorAll(rs)]; let n = 0; R.forEach(r => { const ok = !q || nrm(r.textContent).includes(q); r.hidden = !ok; if (ok) n++; }); const c = raiz.querySelector(cs); if (c) c.textContent = q ? n + ' de ' + R.length : ''; };
    raiz.addEventListener('input', ev => { const d = ev.target.dataset; if ('btQ' in d) filtrar('[data-bt-q]', '[data-bt-row]', '[data-bt-cnt]'); if ('btQ2' in d) filtrar('[data-bt-q2]', '[data-bt-row2]', '[data-bt-cnt2]'); if (d.btE && Z.edit) Z.edit[d.btE] = ev.target.value; });
    raiz.addEventListener('change', ev => { const t = ev.target, d = t.dataset; if ('btFp' in d) { Z.fp = t.value; redib(); } if ('btFd' in d) { Z.fd = t.value; redib(); } if ('btFh' in d) { Z.fh = t.value; redib(); } if (d.btE && Z.edit) Z.edit[d.btE] = t.value; });
    raiz.addEventListener('click', async ev => {
      const b = ev.target.closest('button'); if (!b || !raiz.contains(b)) return; const ds = b.dataset;
      if ('btNueva' in ds) { Z.nueva = true; Z.edit = { id: 'op' + Date.now().toString(36), f: A.hoyISO(), origen: 'Tesorería', decision: '' }; redib(); return; }
      if (ds.btEd) { const o = Z.ld.ops.find(x => x.id === ds.btEd); Z.nueva = false; Z.edit = Object.assign({}, o, { rtsFecha: (o.rts || {}).fecha || '', rtsNum: (o.rts || {}).numero || '' }); redib(); return; }
      if ('btDec' in ds) { const g = b.parentElement, v = ds.btDec, s = g.querySelector('[data-bt-e]'); s.value = v; if (Z.edit) Z.edit.decision = v; g.querySelectorAll('[data-bt-dec]').forEach(x => x.setAttribute('aria-checked', String(x === b))); raiz.querySelectorAll('[data-bt-rts]').forEach(x => { x.hidden = v !== 'sospechosa'; }); return; }
      if ('btC' in ds) { Z.edit = null; Z.nueva = false; redib(); return; }
      if ('btG' in ds) { const e = Z.edit; if (!String(e.desc || '').trim()) { A.aviso('Escribe qué se observó.'); return; } if (e.decision && !String(e.fundamento || '').trim()) { A.aviso('Escribe el fundamento de la decisión.'); return; } b.disabled = true;
        const o = { id: e.id, f: e.f || A.hoyISO(), monto: r2(num(e.monto)), origen: e.origen || 'Otra', tercero: String(e.tercero || '').trim(), desc: String(e.desc || '').trim(), analisis: String(e.analisis || '').trim(), decision: e.decision || '', fundamento: String(e.fundamento || '').trim(), rts: e.decision === 'sospechosa' && (e.rtsFecha || e.rtsNum) ? { fecha: e.rtsFecha || '', numero: String(e.rtsNum || '').trim() } : null, por: e.por || yoNom(), en: e.en || new Date().toISOString(), cambio: new Date().toISOString() };
        const ops0 = Z.ld.ops.slice(), i = Z.ld.ops.findIndex(x => x.id === o.id); if (i >= 0) Z.ld.ops[i] = o; else Z.ld.ops.push(o);
        try { const r = await ldPedir('guardar', Object.assign({ tabla: 'ld_aud', cliente_id: Z.a.cliente_id, auditoria_id: Z.a.id, valor: Z.ld }, Z.ldBase !== undefined ? { base: Z.ldBase } : {})); Z.ldBase = r.data.actualizado_en; Z.edit = null; Z.nueva = false; A.aviso('Guardado en lo confidencial.'); redib(); }
        catch (x) { Z.ld.ops = ops0; A.aviso(x.codigo === 409 ? 'Otra persona cambió esto mientras lo tenías abierto: vuelve a abrir la pantalla.' : 'No se pudo guardar: ' + x.message, 10000); if (b.isConnected) b.disabled = false; } }
    });
  }
  function iniciar(api) { A = api; }
  return { iniciar, pintar, _Z: Z };
})();
