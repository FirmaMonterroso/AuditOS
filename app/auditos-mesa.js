window.MonterrosoAudMesa = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, f: 'pend', t: '', marc: {}, tm: null, cola: null, ab: {} };
  const esc = s => A.esc(s), Q = n => String(A.Q(n)).replace(/^Q /, 'Q ');
  const E = () => window.MonterrosoAudEnc, C = () => window.MonterrosoAudCifras, M = () => window.MonterrosoAuditos;
  const pedir = (op, x) => M().pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { if (typeof v === 'number') return Number.isFinite(v) ? v : 0; const f = C() && C().numF; const n = f ? f(v) : Number(String(v == null ? '' : v).replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
  const tx = (v, n) => String(v == null ? '' : v).trim().slice(0, n || 4000);
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const fh = f => { const d = new Date(f || ''); return isNaN(d) ? '' : d.toLocaleString('es-GT', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }); };
  const TIPOS = { hallazgo: 'Hallazgo', partida: 'Partida de ajuste' };
  const EST = { nueva: ['', 'Por decidir'], espera_dato: ['medio', 'Espera dato'], agregada: ['ok', 'Agregada'], descartada: ['', 'Descartada'] };
  const CERT = { alta: ['ok', 'Certeza alta'], media: ['', 'Certeza media'], baja: ['medio', 'Certeza baja'] };
  const FILTROS = [['pend', 'Por decidir', 'Las que esperan «Agregar» o «Descartar»'], ['esp', 'Esperan dato', 'Las que la IA marcó con algo que falta para afirmarlas'], ['dec', 'Decididas', 'Las agregadas y las descartadas'], ['todas', 'Todas', 'Todas las propuestas de esta auditoría']];
  const CAMPOS = [['titulo', 'Título', 0], ['hallazgo', 'Condición: qué se encontró, desde cuándo y con qué evidencia', 3], ['criterio', 'Criterio: ley, norma o política que debe cumplirse', 2], ['implicacion', 'Efecto: qué consecuencia tiene para la entidad', 2], ['riesgo', 'Riesgo: qué podría salir mal', 2], ['recom', 'Recomendación', 3], ['responsable', 'Responsable', 0], ['ref', 'Referencia P/T', 0]];
  const yoMail = () => String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
  const yoNom = () => (A.S.yo && A.S.yo.usuario) || A.iniciales();
  const rolYo = () => { const m = ((Z.a && Z.a.miembros) || []).find(x => String(x.email || '').toLowerCase() === yoMail()); return m ? m.rol : ''; };
  const puedePedir = () => !!(Z.a && E().puedeEditar(Z.a));
  const decide = () => puedePedir() && !!(M().jefe() || ['principal', 'encargado'].includes(rolYo()));
  const firmada = h => !!(h && h.firmas && h.firmas.autorizo);
  const pend = it => it.estado === 'nueva' || it.estado === 'espera_dato';
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop; fn(); se.scrollTop = y; };

  function ase(S) { S.mesa = Array.isArray(S.mesa) ? S.mesa : []; S.mesaPed = Array.isArray(S.mesaPed) ? S.mesaPed : []; return S; }
  const hojasBal = S => { const B = S.balanza; if (!B || !(B.rows || []).length || !C()) return []; return C().hojas(B.rows).filter(r => String(r.cod || '')); };
  const nomCta = (S, cod) => { const y = hojasBal(S).find(r => String(r.cod) === String(cod)); return y ? String(y.nom || '') : ''; };
  const sum = (L, k) => r2((L || []).reduce((s, l) => s + num(l[k]), 0));
  const salDe = (S, cod) => { const y = hojasBal(S).find(r => String(r.cod) === String(cod)); return y ? r2(num(y.sal)) : null; };
  const natDe = (S, cod) => { const c = String(cod || ''), nm = nomCta(S, c), n = /^1/.test(c) ? 1 : /^[234]/.test(c) ? -1 : /^[5-8]/.test(c) ? 1 : 0; return (/^1/.test(c) && /deprec|amortiz|estimaci|reserva/i.test(nm)) || (/^4/.test(c) && /devoluc|descuento|rebaja/i.test(nm)) ? -n : n; };
  const movDe = (L, k) => r2((L || []).filter(l => String(l.cuenta || '') === k).reduce((s, l) => s + num(l.debe) - num(l.haber), 0));
  const salQ = v => Math.abs(v) < 0.005 ? 'Q 0.00' : Q(Math.abs(v)) + (v > 0 ? ' deudor' : ' acreedor');
  function salLin(S, L, l) {
    const k = String(l.cuenta || ''), a = salDe(S, k); if (a === null) return { t: '', mal: false };
    const d = r2(a + movDe(L, k)), n = natDe(S, k), c = v => Math.max(0, -n * v), mal = !!n && c(d) > c(a) + 0.005;
    return { t: `Saldo ${salQ(a)} → ${salQ(d)}${mal ? ' · contrario a su naturaleza' : ''}`, mal };
  }
  const contrarias = (S, L) => [...new Set((L || []).filter(l => salLin(S, L, l).mal).map(l => String(l.cuenta)))];

  function norm(o, ped) {
    if (!o || typeof o !== 'object' || !TIPOS[o.tipo]) return null;
    const arr = v => Array.isArray(v) ? v.slice(0, 20) : [], par = v => arr(v).map(e => ({ fuente: tx(e && e.fuente, 200), detalle: tx(e && e.detalle, 600), texto: tx(e && e.texto, 800), doc: tx(e && e.doc, 200) })).filter(e => e.fuente || e.detalle);
    const it = { id: 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), tipo: o.tipo, titulo: tx(o.titulo, 200) || TIPOS[o.tipo], resumen: tx(o.resumen, 1500), certeza: CERT[o.certeza] ? o.certeza : '', estado: 'nueva', evidencia: par(o.evidencia), criterio: par(o.criterio), faltan: arr(o.faltan).map(x => tx(x, 300)).filter(Boolean), creado: new Date().toISOString(), por: 'ia', pedido: ped.id, pidio: ped.por };
    if (it.faltan.length) it.estado = 'espera_dato';
    if (it.tipo === 'hallazgo') { const h = o.hallazgo || {}; it.ed = { titulo: it.titulo, hallazgo: tx(h.condicion), criterio: tx(h.criterio), implicacion: tx(h.efecto), riesgo: tx(h.riesgo), recom: tx(h.recomendacion), prioridad: ['Alta', 'Media', 'Baja'].includes(h.prioridad) ? h.prioridad : 'Media', responsable: '', ref: tx(h.ref, 40) }; if (!it.ed.hallazgo && !it.resumen) return null; }
    else { const p = o.partida || {}, L = arr(p.lineas).map(l => ({ cuenta: tx(l && l.cuenta, 40), debe: r2(Math.abs(num(l && l.debe))), haber: r2(Math.abs(num(l && l.haber))) })).filter(l => l.cuenta && (l.debe || l.haber)); if (L.length < 2) return null; it.ed = { tipo: p.tipo === 'reclasificacion' ? 'reclasificacion' : 'ajuste', concepto: tx(p.concepto, 300) || it.titulo, origen: tx(p.origen, 40), lineas: L }; }
    return it;
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (!Z.a || Z.a.id !== a.id) { Z.marc = {}; Z.ab = {}; Z.f = 'pend'; Z.t = ''; }
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = ase((l[0] && l[0].S) || { encargo: {}, ruta: {} });
  }
  async function guardar(callado) {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { if (callado && x.codigo === 409) return 409; A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };
  const despues = () => { clearTimeout(Z.tm); Z.tm = setTimeout(enCola, 700); };
  async function hacer(fn) {
    clearTimeout(Z.tm); await (Z.cola || Promise.resolve());
    const r0 = fn(Z.S); if (r0 && r0.err) return r0;
    const g = await guardar(true); if (g === true) return r0 || {};
    if (g !== 409) return { err: 'No se guardó.', callado: true };
    try { await cargar(Z.a); } catch (x) { return { err: 'No se pudo volver a leer la auditoría: ' + (x.message || x) }; }
    const r1 = fn(Z.S); if (r1 && r1.err) return r1;
    return (await guardar()) === true ? (r1 || {}) : { err: '', callado: true };
  }

  function datosInt(S) {
    const I = S.int || {}, R = S.ruta || {}, md = S.mandato || {};
    return { forma: I.forma || 'completa', mandato: md.proposito ? { proposito: tx(md.proposito, 600), autoridad: tx(md.autoridad, 400), responsabilidades: tx(md.resp, 600), firmado: !!md.firmado } : null,
      universo: (I.u || []).filter(x => !x.q).slice(0, 60).map(x => ({ n: tx(x.n, 120), tipo: x.t || '', responsable: tx(x.resp, 80), impacto: +x.imp || 0, probabilidad: +x.prob || 0, en_alcance: I.forma !== 'parcial' || !!x.alc })),
      hallazgos: (I.hal || []).filter(h => !h.q).slice(0, 60).map(h => ({ n: h.n, titulo: tx(h.titulo, 200), acciones: (h.acc || []).filter(c => !c.q).map(c => ({ accion: tx(c.accion, 200), estado: c.estado || '' })) })),
      notas_ruta: Object.keys(R).filter(k => R[k] && R[k].n).slice(0, 30).map(k => ({ paso: k, nota: tx(R[k].n, 300) })),
      control_continuo: window.MonterrosoAudCtl && window.MonterrosoAudCtl.datosMesa ? window.MonterrosoAudCtl.datosMesa(S) : null };
  }
  async function datos(S, quiere, pedido) {
    const a = Z.a, c = A.cliDe ? A.cliDe(a.cliente_id) : null;
    let bal = hojasBal(S).filter(r => Math.abs(num(r.sal)) >= 0.005).map(r => [String(r.cod), tx(r.nom, 80), r2(num(r.sal))]);
    let mat = null; if (S.mat && S.mat.fm && window.MonterrosoAudMat) { try { const v = window.MonterrosoAudMat.vigente(S); mat = { base: v.base, materialidad: v.mat, error_tolerable: v.tol, umbral: v.umb }; } catch (x) { mat = null; } }
    let ci = []; try { const CI = window.MonterrosoAudCI; ci = CI && CI.defs ? (await CI.defs(S)) || [] : []; } catch (x) { ci = []; }
    const EV = window.MonterrosoAudEvi, CU = (S.cump && S.cump.items) || {}, leyes = ((EV && EV.LEYES) || []).filter(l => (CU[l.k] || {}).r === 'no').map(l => ({ t: l.t, q: l.q, ley: l.ley, nota: tx((CU[l.k] || {}).nota, 300) }));
    const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'], T = S.teso && S.teso.erp;
    const conc = T ? (T.cuentas || []).map(k => ({ cuenta: k.t, diferencias: (k.meses || []).map((x, i) => x && x.dif != null && Math.abs(x.dif) >= 0.01 ? MES3[i] + ' ' + Q(x.dif) : null).filter(Boolean) })).filter(x => x.diferencias.length) : [];
    const conf = ((S.conf && S.conf.lista) || []).filter(r => r.resp === 'Con diferencia').map(r => ({ tercero: r.tercero || '', libros: r2(num(r.libros)), confirmado: r2(num(r.confirmado)), diferencia: r2(num(r.libros) - num(r.confirmado)) }));
    const o = {
      enfoque: a.enfoque === 'interna' ? 'interna' : 'externa', interna: a.enfoque === 'interna' ? datosInt(S) : null,
      entidad: a.entidad || '', anio: a.anio, giro: tx(c && (c.giro || c.actividad_economica || c.actividad), 200), materialidad: mat, quiere, pedido: tx(pedido, 1200),
      balanza: bal,
      deficiencias_ci: ci.slice(0, 40).map(d => ({ de: d.de, t: tx(d.t, 300), det: tx(d.det, 200), obs: tx(d.obs, 300) })),
      leyes_no: leyes.slice(0, 30), conciliaciones: conc.slice(0, 20), confirmaciones: conf.slice(0, 30),
      diferencias: (S.difs || []).slice(0, 40).map(x => ({ ref: x.ref || '', desc: tx(x.desc, 300), tipo: x.tipo || '', res: r2(num(x.res)), pat: r2(num(x.pat)), activo: r2(num(x.ac) + num(x.anc)), pasivo: r2(num(x.pc) + num(x.pnc)) })),
      omisiones: (S.omis || []).slice(0, 30).map(x => ({ ref: x.ref || '', desc: tx(x.desc, 300) })),
      partidas: (S.partidas || []).filter(p => p.estado !== 'rechazada').slice(0, 60).map(p => ({ n: p.n, concepto: tx(p.concepto, 200), estado: p.estado, monto: sum(p.lineas, 'debe') })),
      hallazgos: (S.hallazgos || []).slice(0, 60).map(h => ({ n: h.n, titulo: tx(h.titulo, 200) })),
      descartadas: S.mesa.filter(x => x.estado === 'descartada').slice(-40).map(x => ({ tipo: x.tipo, titulo: x.titulo })),
      en_mesa: S.mesa.filter(pend).map(x => ({ tipo: x.tipo, titulo: x.titulo }))
    };
    let s = JSON.stringify(o);
    while (s.length > 58000 && o.balanza.length > 40) { o.balanza = o.balanza.slice().sort((x, y) => Math.abs(y[2]) - Math.abs(x[2])).slice(0, Math.floor(o.balanza.length * 0.7)).sort((x, y) => x[0].localeCompare(y[0], 'es', { numeric: true })); s = JSON.stringify(o); }
    return { s, o, bal: bal.length };
  }

  async function pintar(cn) {
    const T = 'Mesa de Claude';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">De la firma › Biblioteca</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre la lista de tus auditorías">Ir a Mis auditorías</button></div></section></div>`; return; }
    dibujar(cn);
  }

  const chip = (c, t, ti) => `<span class="aud-chip ${c}"${ti ? ` title="${esc(ti)}"` : ''}>${esc(t)}</span>`;
  function htmlHal(it, ed, dis) {
    const e = it.ed || {}, pri = `<span class="aud-ms-pri">Prioridad <b>${esc(e.prioridad || 'Media')}</b></span>`;
    if (!ed) return `<div class="aud-ms-cuerpo">${pri}${e.hallazgo ? `<p class="aud-ms-tx">${esc(e.hallazgo)}</p>` : ''}${e.recom ? `<p class="aud-ms-tx"><b>Recomendación.</b> ${esc(e.recom)}</p>` : ''}</div>`;
    const f = ([k, l, ta]) => `<label class="erp-campo"><span>${esc(l)}</span>${ta ? `<textarea rows="${ta}" data-ms-ed="${esc(it.id)}|${k}" ${dis}>${esc(e[k] || '')}</textarea>` : `<input data-ms-ed="${esc(it.id)}|${k}" value="${esc(e[k] || '')}" ${dis}>`}</label>`;
    return `<div class="aud-ms-cuerpo">${pri}${e.hallazgo ? `<p class="aud-ms-tx">${esc(e.hallazgo.length > 320 ? e.hallazgo.slice(0, 319) + '…' : e.hallazgo)}</p>` : ''}
      <details class="aud-ms-det" data-ms-ab="${esc(it.id)}" ${Z.ab[it.id] ? 'open' : ''}><summary title="Abre la redacción para cambiarla antes de agregarla">Revisar y cambiar antes de agregar</summary><div class="aud-ms-form">${CAMPOS.slice(0, 6).map(f).join('')}
        <div class="aud-ms-tres"><label class="erp-campo"><span>Prioridad</span><select data-ms-ed="${esc(it.id)}|prioridad" ${dis}>${['Alta', 'Media', 'Baja'].map(p => `<option ${e.prioridad === p ? 'selected' : ''}>${p}</option>`).join('')}</select></label>${CAMPOS.slice(6).map(f).join('')}</div></div></details></div>`;
  }
  function cuadreTxt(L) { const d = sum(L, 'debe'), h = sum(L, 'haber'), df = r2(d - h); return Math.abs(df) < 0.005 && d > 0 ? `<span class="aud-chip ok">Cuadra · ${Q(d)}</span>` : `<span class="aud-chip mal">No cuadra: debe ${Q(d)}, haber ${Q(h)}</span>`; }
  function htmlPar(S, it, ed, dis) {
    const e = it.ed || {}, L = e.lineas || [], hay = hojasBal(S).length;
    const fila = (l, i) => { const nm = nomCta(S, l.cuenta), fuera = hay && !nm, sl = salLin(S, L, l); return `<div class="aud-ms-l${fuera ? ' fuera' : ''}${sl.mal ? ' contra' : ''}" data-ms-li="${i}"><span class="aud-ms-cta">${ed ? `<input data-ms-lin="${esc(it.id)}|${i}|cuenta" value="${esc(l.cuenta)}" list="aud-ms-ctas" ${dis} aria-label="Cuenta de la línea ${i + 1}">` : `<b>${esc(l.cuenta)}</b>`}<small data-ms-nom>${esc(nm || (hay ? 'No está en la balanza' : ''))}</small><small data-ms-sal title="Saldo de la cuenta en la balanza y cómo queda con esta partida">${esc(sl.t)}</small></span>
      <span class="n"><small>Debe</small>${ed ? `<input inputmode="decimal" data-ms-lin="${esc(it.id)}|${i}|debe" value="${l.debe ? esc(l.debe.toFixed(2)) : ''}" ${dis} aria-label="Debe de la línea ${i + 1}">` : `<b>${l.debe ? Q(l.debe) : ''}</b>`}</span>
      <span class="n"><small>Haber</small>${ed ? `<input inputmode="decimal" data-ms-lin="${esc(it.id)}|${i}|haber" value="${l.haber ? esc(l.haber.toFixed(2)) : ''}" ${dis} aria-label="Haber de la línea ${i + 1}">` : `<b>${l.haber ? Q(l.haber) : ''}</b>`}</span></div>`; };
    return `<div class="aud-ms-cuerpo"><span class="aud-ms-pri">${e.tipo === 'reclasificacion' ? 'Reclasificación' : 'Ajuste'}${e.origen ? ' · origen ' + esc(e.origen) : ''}</span>
      ${ed ? `<label class="erp-campo"><span>Concepto</span><input data-ms-ed="${esc(it.id)}|concepto" value="${esc(e.concepto || '')}" ${dis}></label>` : `<p class="aud-ms-tx">${esc(e.concepto || '')}</p>`}
      <div class="aud-ms-ls" data-ms-ls="${esc(it.id)}"><div class="aud-ms-l aud-ms-lcab" aria-hidden="true"><span>Cuenta</span><span class="n">Debe</span><span class="n">Haber</span></div>${L.map(fila).join('')}</div><div class="aud-ms-cu" data-ms-cu="${esc(it.id)}">${cuadreTxt(L)}</div>
      ${ed ? '<small class="aud-ms-nota">Entra a «Ajustes y reclasificaciones» como propuesta: otra persona del equipo la aprueba ahí.</small>' : ''}</div>`;
  }
  function htmlCard(S, it) {
    const p = pend(it), dc = decide(), ed = p && dc, dis = '', est = EST[it.estado] || EST.nueva, ce = CERT[it.certeza];
    const ev = it.evidencia.length ? `<details class="aud-ms-det"><summary title="Muestra de qué datos de la auditoría sale">Evidencia (${it.evidencia.length})</summary><ul>${it.evidencia.map(x => `<li><b>${esc(x.fuente)}</b>${x.detalle ? ' · ' + esc(x.detalle) : ''}</li>`).join('')}</ul></details>` : '';
    const cr = it.criterio.length ? `<details class="aud-ms-det"><summary title="Muestra la norma o ley que aplica">Criterio (${it.criterio.length})</summary><ul>${it.criterio.map(x => `<li><b>${esc(x.fuente)}</b>${x.detalle ? ' · ' + esc(x.detalle) : ''}${x.texto ? `<small class="aud-ia-cita">«${esc(x.texto)}»${x.doc ? ' · ' + esc(String(x.doc).replace(/\.md$/i, '')) : ''}</small>` : ''}${x.doc ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm aud-ia-ver" data-ms-ley="${esc(x.doc)}" data-ms-fte="${esc(x.fuente || '')}" title="Abre este documento en Leyes y normas de la firma">Ver</button>` : ''}</li>`).join('')}</ul></details>` : '';
    const fa = it.faltan.length ? `<div class="aud-ms-falta"><b>Falta para afirmarlo</b><ul>${it.faltan.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
    const quien = it.estado === 'agregada' || it.estado === 'descartada' ? `${it.estado === 'agregada' ? 'Agregada' : 'Descartada'} por ${esc(it.resuelto_por || '')} el ${esc(fh(it.resuelto))}${it.aplicado ? ' · ' + esc(it.aplicado) : ''}` : '';
    const ir = it.estado === 'agregada' && it.ir ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ms-ir="${esc(it.ir)}" title="${it.tipo === 'hallazgo' ? 'Abre 05.4 Hallazgos, donde se aprueba' : 'Abre 04.1 Ajustes y reclasificaciones, donde se aprueba'}">${it.tipo === 'hallazgo' ? 'Ver en Hallazgos' : 'Ver en Ajustes'}</button>` : '';
    const acc = p ? (dc ? `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-ms-ok="${esc(it.id)}" title="${it.tipo === 'hallazgo' ? 'Lo pasa a 05.4 Hallazgos, por aprobar, con esta redacción' : 'La pasa a 04.1 Ajustes como propuesta, por aprobar'}">Agregar</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ms-no="${esc(it.id)}" title="La quita de por decidir; la IA no la vuelve a proponer">Descartar</button>` : '<small class="aud-ms-nota">Decide el auditor principal, el encargado o Administración.</small>')
      : `${ir}${it.estado === 'descartada' && dc ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ms-vol="${esc(it.id)}" title="La regresa a por decidir">Volver a por decidir</button>` : ''}`;
    const k = nrm([it.titulo, it.resumen, TIPOS[it.tipo], it.ed && (it.ed.hallazgo || it.ed.concepto)].join(' '));
    return `<article class="aud-card aud-ms-c${p ? '' : ' hecha'}" data-ms-row data-ms-k="${esc(k)}">
      <div class="aud-ms-cab">${p && dc ? `<label class="aud-ms-ck" title="Marcar para agregar o descartar varias"><input type="checkbox" data-ms-m="${esc(it.id)}" ${Z.marc[it.id] ? 'checked' : ''} aria-label="Marcar ${esc(it.titulo)}"></label>` : ''}
        <div class="aud-ms-tit"><div class="aud-ms-chips">${chip('', TIPOS[it.tipo])}${ce ? chip(ce[0], ce[1], 'Qué tan segura está la IA con los datos que vio') : ''}${chip(est[0], est[1])}</div><h3>${esc(it.titulo)}</h3><small>Propuesta por la IA el ${esc(fh(it.creado))}${it.pidio ? ' · la pidió ' + esc(it.pidio) : ''}</small></div></div>
      ${it.resumen ? `<p class="aud-ms-res">${esc(it.resumen)}</p>` : ''}${fa}
      ${it.tipo === 'hallazgo' ? htmlHal(it, ed, dis) : htmlPar(S, it, ed, dis)}
      ${ev || cr ? `<div class="aud-ms-dets">${ev}${cr}</div>` : ''}
      ${quien ? `<small class="aud-ms-quien">${quien}</small>` : ''}
      ${acc ? `<div class="aud-acc">${acc}</div>` : ''}</article>`;
  }
  function vista(S) {
    const L = S.mesa, P = L.filter(pend), G = { pend: P, esp: L.filter(x => x.estado === 'espera_dato'), dec: L.filter(x => !pend(x)), todas: L };
    let V = G[Z.f] || P; if (Z.t) V = V.filter(x => x.tipo === Z.t);
    return { G, V: V.slice().reverse() };
  }
  function dibujar(cn) {
    const a = Z.a, S = Z.S, pp = puedePedir(), dc = decide(), { G, V } = vista(S), ult = S.mesaPed[S.mesaPed.length - 1];
    const marc = V.filter(x => pend(x) && Z.marc[x.id]), mp = V.filter(pend);
    const ctas = hojasBal(S);
    const sinIA = !window.MonterrosoIA;
    const tipos = `<label class="erp-campo aud-ms-tsel"><span class="sr-only">Tipo de propuesta</span><select data-ms-ts title="Escoge si ves hallazgos, partidas o los dos">${[['', 'Hallazgos y partidas'], ['hallazgo', 'Solo hallazgos'], ['partida', 'Solo partidas']].map(([k, t]) => `<option value="${k}" ${Z.t === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
    cn.innerHTML = A.encabezado('AuditOS', 'Mesa de Claude') + `<div class="aud-app aud-ms">
      <section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">De la firma › Biblioteca · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>Mesa de Claude</h2>${a.enfoque === 'interna' ? '<p>La IA de la firma propone hallazgos de auditoría interna, con su plan de acción, a partir del mandato, el universo, la Ruta y lo que ya tiene esta auditoría. Nada entra sin «Agregar»; lo agregado va a «Hallazgos y plan de acción».</p>' : `<p>La IA de la firma propone hallazgos y partidas de ajuste con lo que ya tiene esta auditoría. Nada entra sin «Agregar».</p>`}${ult ? `<small>Último pedido: ${esc(fh(ult.en))} · ${esc(ult.por)} · ${ult.n === 1 ? '1 propuesta' : ult.n + ' propuestas'}</small>` : ''}</div>
        <div class="aud-heroe-b">${pp ? `<button type="button" class="aud-btn aud-oro" data-ms-pedir ${sinIA ? 'disabled' : ''} title="${sinIA ? 'La IA de la firma no está disponible en este equipo' : 'Abre la ventana para pedirle a la IA hallazgos y partidas; gasta de la IA Monterroso'}">Pedir propuestas a la IA</button>` : ''}</div></section>
      <div class="aud-ms-bar"><div class="erp-chips" role="group" aria-label="Estado">${FILTROS.map(([k, t, ti]) => `<button type="button" class="m-chip" data-ms-f="${k}" aria-pressed="${Z.f === k}" title="${esc(ti)}">${t} (${G[k].length})</button>`).join('')}</div>${tipos}</div>
      ${dc && mp.length ? `<div class="aud-acc aud-ms-masa"><label class="erp-ficha-si" title="Marca o desmarca todas las de esta lista"><input type="checkbox" data-ms-mt ${marc.length && marc.length === mp.length ? 'checked' : ''}><span>Marcar todas</span></label>${marc.length ? `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-ms-mok title="Agrega a la auditoría las marcadas">Agregar las marcadas (${marc.length})</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ms-mno title="Descarta las marcadas">Descartar las marcadas (${marc.length})</button>` : ''}</div>` : ''}
      ${V.length > 12 ? `<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-ms-q placeholder="Título, tipo o texto" value=""></label><small data-ms-cnt></small></div>` : ''}
      <div class="aud-ms-lista">${V.map(it => htmlCard(S, it)).join('') || `<section class="aud-card"><b>${L0(S)}</b><p class="m-texto-suave">${pp ? 'Toca «Pedir propuestas a la IA»: lee la balanza, la materialidad, el control interno, las leyes, las conciliaciones, las confirmaciones y las diferencias de esta auditoría.' : 'Cuando alguien del equipo pida propuestas, aparecen aquí.'}</p></section>`}</div>
      ${S.mesaPed.length ? `<details class="aud-card aud-mas"><summary title="Muestra cada vez que se le pidió a la IA"><b>Más</b><small>Los pedidos a la IA (${S.mesaPed.length})</small></summary><div class="aud-ms-peds">${S.mesaPed.slice().reverse().slice(0, 30).map(x => `<div class="aud-ms-ped"><b>${esc(fh(x.en))} · ${esc(x.por)}</b><small>${esc((x.quiere || []).map(k => TIPOS[k]).join(' y '))} · ${x.n === 1 ? '1 propuesta' : x.n + ' propuestas'}${x.usd != null ? ' · USD ' + Number(x.usd).toFixed(3) : ''}${x.cache ? ' · sin gastar (ya leído)' : ''}</small>${x.pedido ? `<span>«${esc(x.pedido)}»</span>` : ''}${x.nota ? `<span>${esc(x.nota)}</span>` : ''}</div>`).join('')}</div></details>` : ''}
      ${pp ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}
      ${ctas.length ? `<datalist id="aud-ms-ctas">${ctas.slice(0, 1500).map(r => `<option value="${esc(String(r.cod))}">${esc(String(r.nom || ''))}</option>`).join('')}</datalist>` : ''}</div>`;
    enlazar(cn);
  }
  const L0 = S => S.mesa.length ? 'No hay propuestas en este filtro.' : 'La Mesa está vacía.';

  function agregarUna(S, it) {
    const e = it.ed || {};
    if (it.tipo === 'hallazgo' && Z.a && Z.a.enfoque === 'interna') {
      if (!tx(e.titulo) && !tx(e.hallazgo)) return { err: 'El hallazgo necesita al menos título o condición.' };
      const I = S.int = S.int || {}; I.hal = Array.isArray(I.hal) ? I.hal : [];
      const n = I.hal.reduce((m, h) => Math.max(m, Number(h.n) || 0), 0) + 1, sid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 5), id = 'h' + sid(), en = new Date().toISOString();
      I.hal.push({ id, n, aid: '', areaTxt: '', titulo: tx(e.titulo, 200), cond: tx(e.hallazgo), crit: tx(e.criterio), causa: '', efecto: tx(e.implicacion), recom: tx(e.recom), imp: 3, prob: 3, fecha: en.slice(0, 10), ev: 'Mesa de Claude', en, por: A.iniciales ? A.iniciales() : yoMail(), ia: true, origen: 'mesa:' + it.id, acc: tx(e.recom) ? [{ id: 'c' + sid(), accion: tx(e.recom), resp: tx(e.responsable, 150), cargo: '', fecha: '', estado: 'abierto', seg: [] }] : [] });
      return { ok: `Hallazgo ${n} agregado a «Hallazgos y plan de acción», por revisar.`, ir: 'aud-ihal', ref: id };
    }
    if (it.tipo === 'hallazgo') {
      if (!tx(e.titulo) && !tx(e.hallazgo)) return { err: 'El hallazgo necesita al menos título o condición.' };
      if (firmada(S.hall)) return { err: 'La hoja de hallazgos (05.4) ya está autorizada: reábrela para agregar más.' };
      S.hallazgos = S.hallazgos || [];
      const n = S.hallazgos.reduce((m, h) => Math.max(m, Number(h.n) || 0), 0) + 1, id = 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
      S.hallazgos.push({ id, n, titulo: tx(e.titulo, 200), hallazgo: tx(e.hallazgo), criterio: tx(e.criterio), implicacion: tx(e.implicacion), riesgo: tx(e.riesgo), recom: tx(e.recom), responsable: tx(e.responsable, 150), comentarios: '', prioridad: e.prioridad || 'Media', ref: tx(e.ref, 40), aprob: '', origen: 'mesa:' + it.id, autor: yoMail(), creado: new Date().toISOString(), ia: true });
      return { ok: `Hallazgo ${n} agregado, por aprobar.`, ir: 'aud-hallazgos', ref: id };
    }
    const L = (e.lineas || []).map(l => ({ cuenta: tx(l.cuenta, 40), debe: r2(num(l.debe)), haber: r2(num(l.haber)) })).filter(l => l.cuenta && (l.debe || l.haber));
    if (L.length < 2) return { err: 'La partida necesita al menos dos líneas con cuenta y monto.' };
    const d = sum(L, 'debe'), h = sum(L, 'haber'); if (Math.abs(d - h) > 0.005) return { err: `La partida no cuadra: debe ${Q(d)} y haber ${Q(h)}.` };
    const hb = hojasBal(S); if (hb.length) { const no = L.filter(l => !hb.some(r => String(r.cod) === l.cuenta)).map(l => l.cuenta); if (no.length) return { err: `La cuenta ${no.join(', ')} no está en la balanza: cámbiala antes de agregar.` }; }
    if (firmada(S.revAj)) return { err: 'La hoja de ajustes (04.1) ya está autorizada: reábrela para agregar más.' };
    S.partidas = S.partidas || [];
    const n = S.partidas.reduce((m, x) => Math.max(m, Number(x.n) || 0), 0) + 1, id = 'pa' + Date.now().toString(36) + Math.random().toString(36).slice(2, 4), org = tx(e.origen, 40);
    S.partidas.push({ id, n, fecha: new Date().toISOString().slice(0, 10), tipo: e.tipo === 'reclasificacion' ? 'reclasificacion' : 'ajuste', concepto: tx(e.concepto, 300) || it.titulo, estado: 'propuesta', autor: yoMail(), aprobo: '', origen: org, lineas: L.map(l => Object.assign({ ref: org }, l)), ia: true });
    return { ok: `Partida ${n} propuesta en Ajustes; otra persona del equipo la aprueba.`, ir: 'aud-ajustes', ref: id };
  }
  async function decidir(cn, ids, estado) {
    const ahora = new Date().toISOString(), msgs = [], errs = [];
    const r = await hacer(S => {
      msgs.length = 0; errs.length = 0;
      ids.forEach(id => {
        const it = S.mesa.find(x => x.id === id); if (!it || !pend(it)) return;
        if (estado === 'agregada') { const z = agregarUna(S, it); if (z.err) { errs.push(it.titulo + ': ' + z.err); return; } Object.assign(it, { aplicado: z.ok, ir: z.ir, ref: z.ref }); if (it.tipo === 'hallazgo' && tx(it.ed.titulo)) it.titulo = tx(it.ed.titulo, 200); msgs.push(z.ok); }
        Object.assign(it, { estado, resuelto_por: yoNom(), resuelto_mail: yoMail(), resuelto: ahora }); delete Z.marc[id];
      });
      if (!msgs.length && estado === 'agregada') return { err: errs.join(' ') || 'Esta propuesta ya fue resuelta.' };
    });
    if (r.err !== undefined) { if (!r.callado) A.aviso(r.err, 10000); quieto(cn, () => dibujar(cn)); return; }
    quieto(cn, () => dibujar(cn));
    if (estado === 'agregada') A.aviso((msgs.length === 1 ? msgs[0] : `Se agregaron ${msgs.length}.`) + (errs.length ? ' No se agregaron: ' + errs.join(' ') : ''), errs.length ? 12000 : 7000);
    else A.aviso(ids.length === 1 ? 'Descartada.' : `Se descartaron ${ids.length}.`);
  }
  function preguntarYAgregar(cn, ids) {
    const S = Z.S, L = ids.map(id => S.mesa.find(x => x.id === id)).filter(x => x && pend(x)), fal = L.filter(x => x.faltan.length);
    const con = L.filter(x => x.tipo === 'partida').map(x => ({ x, c: contrarias(S, (x.ed || {}).lineas) })).filter(y => y.c.length);
    if (!fal.length && !con.length) { decidir(cn, ids, 'agregada'); return; }
    const tFal = fal.length ? `${fal.length === 1 ? 'En «' + esc(fal[0].titulo) + '» falta:' : fal.length + ' propuestas tienen algo que falta para afirmarlas:'}<ul>${fal.slice(0, 6).flatMap(x => x.faltan.map(f => `<li>${fal.length > 1 ? esc(x.titulo) + ': ' : ''}${esc(f)}</li>`)).slice(0, 10).join('')}</ul>` : '';
    const tCon = con.length ? `Con ${con.length === 1 ? 'esta partida' : 'estas partidas'}, la cuenta queda con saldo contrario a su naturaleza; revisa el sentido del debe y el haber:<ul>${con.slice(0, 6).flatMap(y => y.c.map(k => `<li>${con.length > 1 ? esc(y.x.titulo) + ': ' : ''}${esc(k)} ${esc(nomCta(S, k))}</li>`)).slice(0, 10).join('')}</ul>` : '';
    A.confirmar(fal.length && con.length ? 'Antes de agregar' : con.length ? 'Revisa el sentido de la partida' : 'La IA marcó que falta algo', `${tFal}${tCon}Entran por aprobar; ${fal.length ? 'consigue lo que falta' : 'corrígela'} antes de aprobarlas.`, 'Agregar de todos modos', () => decidir(cn, ids, 'agregada'));
  }

  async function hojaPedir(cn) {
    const S = Z.S, ya = { hallazgo: true, partida: true };
    let est = null; try { est = await window.MonterrosoIA.estado(); } catch (x) { est = null; }
    const ag = est && est.agotado && (est.agotado.monterroso || est.agotado.total), us = est && est.uso && est.uso.monterroso;
    const cnt = (n, u, p) => n === 1 ? '1 ' + u : n + ' ' + p;
    let ci = 0; try { const CI = window.MonterrosoAudCI; ci = CI && CI.defs ? ((await CI.defs(S)) || []).length : 0; } catch (x) { ci = 0; }
    const bal = hojasBal(S).length;
    const va = [bal ? cnt(bal, 'cuenta de la balanza', 'cuentas de la balanza') : 'Sin balanza todavía (en «Balanza y estados»)', S.mat && S.mat.fm ? 'La materialidad vigente' : '', ci ? cnt(ci, 'deficiencia de control interno', 'deficiencias de control interno') : '', (S.difs || []).length ? cnt(S.difs.length, 'diferencia no corregida', 'diferencias no corregidas') : '', (S.partidas || []).length ? cnt(S.partidas.length, 'partida que ya existe', 'partidas que ya existen') : '', (S.hallazgos || []).length ? cnt(S.hallazgos.length, 'hallazgo que ya existe', 'hallazgos que ya existen') : '', 'Leyes, conciliaciones y confirmaciones con diferencia, si las hay'].filter(Boolean);
    if (Z.a && Z.a.enfoque === 'interna') { const I = S.int || {}, nu = (I.u || []).filter(x => !x.q).length, nh = (I.hal || []).filter(x => !x.q).length, nr = Object.keys(S.ruta || {}).filter(k => S.ruta[k] && S.ruta[k].n).length; va.length = 0; va.push((S.mandato && S.mandato.proposito) ? 'El mandato' : 'Sin mandato todavía (paso 1.1 de la Ruta)', nu ? cnt(nu, 'proceso del universo', 'procesos del universo') : 'Sin universo todavía', nh ? cnt(nh, 'hallazgo ya registrado', 'hallazgos ya registrados') : '', nr ? cnt(nr, 'nota de la Ruta', 'notas de la Ruta') : '', I.ctl && (I.ctl.c || []).some(c => !c.q) ? 'Las excepciones de los controles y los indicadores fuera de límite de este mes y el anterior' : ''); for (let k = va.length - 1; k >= 0; k--) if (!va[k]) va.splice(k, 1); }
    const h = A.abrirHoja('Pedir propuestas a la IA', `<div class="erp-hoja-cuerpo aud-ms-hoja">
      <p class="m-texto-suave">La IA de la firma lee lo trabajado en esta auditoría y deja propuestas en la Mesa. Nada entra sin «Agregar».</p>
      <div class="erp-campo"><span>Qué propone</span><div class="aud-ms-qu"><label class="erp-ficha-si"><input type="checkbox" data-ms-qh checked><span>Hallazgos</span></label>${Z.a && Z.a.enfoque === 'interna' ? '' : '<label class="erp-ficha-si"><input type="checkbox" data-ms-qp checked><span>Partidas de ajuste</span></label>'}</div></div>
      <label class="erp-campo"><span>Algo en especial (opcional)</span><textarea rows="3" data-ms-ped maxlength="1200" placeholder="Por ejemplo: revisa bancos y cuentas por cobrar."></textarea></label>
      <div class="aud-ms-va"><b>Lo que lee</b><ul>${va.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <p class="m-texto-suave" data-ms-costo>${ag ? '<b>Se acabó lo de la IA Monterroso de este mes.</b> El mes que viene se puede seguir.' : `Usa la IA Monterroso (Claude Sonnet), cada pedido unos centavos de dólar${us ? `; este mes van USD ${Number(us.usd || 0).toFixed(2)} de ${est.topes ? est.topes.monterroso : 120}` : ''}. Si nada cambió, la misma lectura sale sin gastar.`}</p></div>`,
      `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-ms-ya ${ag ? 'disabled' : ''} title="Le manda a la IA lo de esta auditoría y deja sus propuestas en la Mesa">Pedir propuestas</button>`);
    const b = h.querySelector('[data-ms-ya]');
    b.addEventListener('click', async () => {
      const quiere = [h.querySelector('[data-ms-qh]').checked && 'hallazgo', h.querySelector('[data-ms-qp]') && h.querySelector('[data-ms-qp]').checked && 'partida'].filter(Boolean);
      if (!quiere.length) { A.aviso('Marca hallazgos, partidas o los dos.'); return; }
      const pedido = h.querySelector('[data-ms-ped]').value.trim();
      b.disabled = true; b.textContent = 'La IA está leyendo…'; h.querySelector('[data-ms-costo]').innerHTML = '<span class="m-cargando-linea"></span> Puede tardar hasta un minuto; no cierres esta ventana.';
      let res, d;
      try { d = await datos(Z.S, quiere, pedido); res = await window.MonterrosoIA.leer('mesa', [{ tipo: 'texto', texto: d.s }]); }
      catch (x) { b.disabled = false; b.textContent = 'Pedir propuestas'; h.querySelector('[data-ms-costo]').textContent = x.message || String(x); A.aviso(x.message || String(x), 10000); return; }
      const P = (res && res.datos && Array.isArray(res.datos.propuestas)) ? res.datos.propuestas : [], nota = tx(res && res.datos && res.datos.nota, 600);
      const ped = { id: 'p' + Date.now().toString(36), en: new Date().toISOString(), por: yoNom(), mail: yoMail(), quiere, pedido: tx(pedido, 300), usd: res && res.usd != null ? Number(res.usd) : null, cache: !!(res && res.cache), nota, bal: d.bal };
      let n = 0;
      const r = await hacer(S => {
        ase(S); n = 0; if (S.mesaPed.some(x => x.id === ped.id)) return;
        const visto = new Set(S.mesa.map(x => x.tipo + '|' + nrm(x.titulo)));
        P.forEach(o => { if (!quiere.includes(o && o.tipo)) return; const it = norm(o, ped); if (!it || visto.has(it.tipo + '|' + nrm(it.titulo))) return; visto.add(it.tipo + '|' + nrm(it.titulo)); S.mesa.push(it); n++; });
        S.mesaPed.push(Object.assign(ped, { n })); if (S.mesaPed.length > 60) S.mesaPed = S.mesaPed.slice(-60);
      });
      h.querySelector('[data-cerrar]').click();
      if (r.err !== undefined) { if (!r.callado) A.aviso(r.err || 'No se guardó lo que propuso la IA.', 10000); return; }
      Z.f = 'pend'; Z.t = ''; quieto(cn, () => dibujar(cn));
      A.aviso((n ? (n === 1 ? 'La IA dejó 1 propuesta en la Mesa.' : `La IA dejó ${n} propuestas en la Mesa.`) : 'La IA no encontró nada nuevo que proponer.') + (nota ? ' ' + nota : ''), 9000);
    });
  }

  function filtrar(cn, q) {
    const s = nrm(q), rows = [...cn.querySelectorAll('[data-ms-row]')]; let v = 0;
    rows.forEach(r => { const ok = !s || r.dataset.msK.includes(s); r.hidden = !ok; if (ok) v++; });
    const c = cn.querySelector('[data-ms-cnt]'); if (c) c.textContent = s ? `${v} de ${rows.length}` : '';
  }
  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-ms'), itDe = id => Z.S.mesa.find(x => x.id === id);
    raiz.addEventListener('input', e => {
      const t = e.target;
      if (t.matches('[data-ms-q]')) { filtrar(cn, t.value); return; }
      if (t.dataset.msEd) { const [id, k] = t.dataset.msEd.split('|'), it = itDe(id); if (!it || !pend(it) || !decide()) return; it.ed[k] = t.value; if (k === 'titulo' && it.tipo === 'hallazgo') { const h3 = t.closest('[data-ms-row]').querySelector('h3'); if (h3) h3.textContent = t.value || it.titulo; } despues(); return; }
      if (t.dataset.msLin) {
        const [id, i, k] = t.dataset.msLin.split('|'), it = itDe(id); if (!it || !pend(it) || !decide()) return; const l = it.ed.lineas[+i]; if (!l) return;
        if (k === 'cuenta') { l.cuenta = t.value.trim(); const nm = nomCta(Z.S, l.cuenta), hay = hojasBal(Z.S).length, fi = t.closest('[data-ms-li]'); fi.querySelector('[data-ms-nom]').textContent = nm || (hay ? 'No está en la balanza' : ''); fi.classList.toggle('fuera', !!(hay && !nm)); }
        else l[k] = t.value.trim() === '' ? 0 : r2(Math.abs(num(t.value)));
        const cu = raiz.querySelector(`[data-ms-cu="${CSS.escape(id)}"]`); if (cu) cu.innerHTML = cuadreTxt(it.ed.lineas);
        const ls = raiz.querySelector(`[data-ms-ls="${CSS.escape(id)}"]`); if (ls) ls.querySelectorAll('[data-ms-li]').forEach(fi => { const ln = it.ed.lineas[+fi.dataset.msLi], el = fi.querySelector('[data-ms-sal]'); if (!ln || !el) return; const sl = salLin(Z.S, it.ed.lineas, ln); el.textContent = sl.t; fi.classList.toggle('contra', sl.mal); });
        despues();
      }
    });
    raiz.addEventListener('change', e => {
      if (e.target.matches('[data-ms-ts]')) { Z.t = e.target.value; quieto(cn, () => dibujar(cn)); return; }
      const t = e.target;
      if (t.matches('select[data-ms-ed]')) { const [id, k] = t.dataset.msEd.split('|'), it = itDe(id); if (it && pend(it) && decide()) { it.ed[k] = t.value; despues(); } return; }
      if (t.dataset.msM) { if (t.checked) Z.marc[t.dataset.msM] = true; else delete Z.marc[t.dataset.msM]; quieto(cn, () => dibujar(cn)); return; }
      if (t.matches('[data-ms-mt]')) { const { V } = vista(Z.S); V.filter(pend).forEach(x => { if (t.checked) Z.marc[x.id] = true; else delete Z.marc[x.id]; }); quieto(cn, () => dibujar(cn)); }
    });
    raiz.addEventListener('toggle', e => { const d = e.target; if (d.dataset && d.dataset.msAb) Z.ab[d.dataset.msAb] = d.open; }, true);
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b || !raiz.contains(b) || b.disabled) return; const ds = b.dataset;
      if (ds.msF) { Z.f = ds.msF; quieto(cn, () => dibujar(cn)); return; }
      if (ds.msLey) { verLey(ds.msLey, ds.msFte); return; }
      if (ds.msT !== undefined) { Z.t = ds.msT; quieto(cn, () => dibujar(cn)); return; }
      if ('msPedir' in ds) { if (!puedePedir()) return; b.disabled = true; try { await hojaPedir(cn); } finally { if (b.isConnected) b.disabled = false; } return; }
      if (ds.msOk) { if (!decide()) return; b.disabled = true; preguntarYAgregar(cn, [ds.msOk]); if (b.isConnected) b.disabled = false; return; }
      if (ds.msNo) { if (!decide()) return; b.disabled = true; await decidir(cn, [ds.msNo], 'descartada'); return; }
      if ('msMok' in ds) { const { V } = vista(Z.S), ids = V.filter(x => pend(x) && Z.marc[x.id]).map(x => x.id); if (ids.length) preguntarYAgregar(cn, ids); return; }
      if ('msMno' in ds) { const { V } = vista(Z.S), ids = V.filter(x => pend(x) && Z.marc[x.id]).map(x => x.id); if (ids.length) A.confirmar('¿Descartar las marcadas?', `Se descartan ${ids.length === 1 ? '1 propuesta' : ids.length + ' propuestas'}; quedan en «Decididas» y se pueden volver a por decidir.`, 'Descartar', () => decidir(cn, ids, 'descartada')); return; }
      if (ds.msVol) { if (!decide()) return; const r = await hacer(S => { const it = S.mesa.find(x => x.id === ds.msVol); if (!it || it.estado !== 'descartada') return; it.estado = it.faltan.length ? 'espera_dato' : 'nueva'; ['resuelto_por', 'resuelto_mail', 'resuelto'].forEach(k => delete it[k]); }); if (r.err === undefined) { quieto(cn, () => dibujar(cn)); A.aviso('De vuelta a por decidir.'); } else if (!r.callado) A.aviso(r.err, 9000); return; }
      if (ds.msIr) { A.ir(ds.msIr); return; }
    });
  }
  const pendientes = S => ase(S || {}).mesa.filter(pend).length;
  const verLey = (doc, fuente) => { const L = window.MonterrosoLeyes, l = L && (L.TEMAS || []).flatMap(t => t.leyes || []).find(x => x.archivo === doc || (x.otras || []).some(o => o[1] === doc)), m = /(?:art[íi]culo|art\.|p[áa]rrafo|par\.)\s*(\d+[a-z]?(?:\.\d+)*)/i.exec(String(fuente || '')); if (l && A.abrirLey) A.abrirLey(l.id, m ? m[1] : null); else if (A.buscarLey) A.buscarLey(String(doc || '').replace(/\.md$/i, '')); else A.aviso('Recarga el ERP para abrir la biblioteca de leyes.'); };
  const MOD = { iniciar(api) { A = api; }, pintar(cn) { return pintar(cn); }, pendientes, _Z: Z };
  window.MonterrosoAudVistas = window.MonterrosoAudVistas || {};
  window.MonterrosoAudVistas['aud-mesa'] = MOD;
  return MOD;
})();
