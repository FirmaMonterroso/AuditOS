window.MonterrosoAudFin = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, tm: null, cola: null, vista: 'aud-razones', tab: 'post' };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const E = () => window.MonterrosoAudEnc, C = () => window.MonterrosoAudCifras, CEN = () => window.MonterrosoAudCen;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { if (typeof v === 'number') return v; const f = C() && C().numF; const n = f ? f(v) : Number(String(v || '').replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const fmt = n => (Math.round((Number(n) || 0) * 100) / 100).toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const FIRMAS = [['elaboro', 'Elaboró'], ['reviso', 'Revisó'], ['autorizo', 'Autorizó']];
  const R4 = '04 Revision y conclusion/';
  const HOJAS = { 'aud-razones': { k: 'finRaz', t: 'Analítica final', ref: 'AF', dir: R4 + '04.2 Revision analitica final', pdf: 'Analitica final' }, 'aud-posteriores': { k: 'finPost', t: 'Hechos posteriores y representación', ref: 'HP', dir: R4 + '04.3 Hechos posteriores y negocio en marcha', pdf: 'Hechos posteriores y negocio en marcha' } };
  const LET = [['A', 'Efectivo y equivalentes', 1], ['B', 'Inversiones', 1], ['C', 'Cuentas por cobrar', 1], ['D', 'Inventarios', 1], ['E', 'Propiedad, planta y equipo', 1], ['F', 'Intangibles y otros', 1], ['AA', 'Cuentas por pagar y proveedores', 2], ['BB', 'Obligaciones financieras', 2], ['CC', 'Laborales y provisiones', 2], ['DD', 'Impuestos por pagar', 2], ['EE', 'Capital, reservas y resultados', 3], ['10', 'Ingresos y ventas', 4], ['20', 'Costos de venta', 5], ['30', 'Gastos operativos y financieros', 6]];
  const RZ = [['liq', 'Razón corriente (veces)', 2], ['acida', 'Prueba ácida (veces)', 2], ['ct', 'Capital de trabajo (Q)', 0], ['endeud', 'Endeudamiento (% del activo)', 1], ['apal', 'Pasivo / patrimonio (veces)', 2], ['mb', 'Margen bruto %', 1], ['mn', 'Margen neto %', 1], ['roa', 'Rendimiento sobre activos %', 1], ['roe', 'Rendimiento sobre patrimonio %', 1], ['dcob', 'Días de cobro', 0], ['dinv', 'Días de inventario', 0], ['dpag', 'Días de pago', 0]];
  const POST_R = [['', 'Por revisar'], ['na', 'Sin efecto'], ['ajusta', 'Ajusta los estados (tipo 1)'], ['revela', 'Se revela (tipo 2)']];
  const MARCHA = [['', 'Por concluir'], ['ok', 'Sin duda significativa'], ['incierta', 'Incertidumbre material, revelada'], ['norevela', 'Incertidumbre material, no revelada'], ['noapropiada', 'No es apropiado el supuesto']];
  const firmaDe = (c, k) => { const f = c && c.firmas && c.firmas[k]; if (!f) return null; if (f.nombre) return f; return { nombre: 'Firmado en AuditOS', en: f.f || '', deAuditOS: true }; };
  const cerrada = c => !!firmaDe(c, 'autorizo');
  const cli = () => Z.a && A.cliDe(Z.a.cliente_id);
  const yoMail = () => String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
  const fin = () => Z.a.anio + '-12-31';
  const clase = cod => +String(cod).replace(/\D/g, '').charAt(0) || 0;
  const matV = S => { const V = window.MonterrosoAudMat && window.MonterrosoAudMat.vigente(S); return V || { mat: 0, tol: 0, umb: 0 }; };
  const fechaLarga = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${+m[3]} de ${MESES[+m[2] - 1]} de ${m[1]}` : ''; };

  function hoja(S, k) { S[k] = S[k] || {}; const H = S[k]; H.firmas = H.firmas || {}; if (k === 'finRaz') { H.expl = H.expl || {}; H.prevER = H.prevER || {}; } if (k === 'finPost') { H.post = H.post || {}; H.marcha = H.marcha || {}; H.repr = H.repr || {}; } return H; }
  function porLetra(X) { const o = {}; X.forEach(y => { if (!y.letra) return; o[y.letra] = r2((o[y.letra] || 0) + y.aud); }); return o; }
  function totales(L) { const g = ks => r2(ks.reduce((s, k) => s + num(L[k]), 0)), res = r2(g(['10']) - g(['20']) - g(['30'])); return { ac: g(['A', 'B', 'C', 'D']), anc: g(['E', 'F']), pc: g(['AA', 'CC', 'DD']), pnc: g(['BB']), pat: r2(g(['EE']) + res), inv: g(['D']), cxc: g(['C']), cxp: g(['AA']), ven: g(['10']), cos: g(['20']), net: res, hayBG: ['A', 'B', 'C', 'D', 'E', 'F', 'AA', 'BB', 'CC', 'DD', 'EE'].some(k => L[k] != null), hayER: ['10', '20', '30'].some(k => L[k] != null) }; }
  function ratios(o) { const d = (a, b) => b ? a / b : null, act = o.ac + o.anc, pas = o.pc + o.pnc; return { liq: d(o.ac, o.pc), acida: d(o.ac - o.inv, o.pc), ct: o.ac - o.pc, endeud: act ? pas / act * 100 : null, apal: d(pas, o.pat), mb: o.ven ? (o.ven - o.cos) / o.ven * 100 : null, mn: o.ven ? o.net / o.ven * 100 : null, roa: act ? o.net / act * 100 : null, roe: o.pat ? o.net / o.pat * 100 : null, dcob: o.ven ? o.cxc / o.ven * 365 : null, dinv: o.cos ? o.inv / o.cos * 365 : null, dpag: o.cos ? o.cxp / o.cos * 365 : null }; }
  function anal(S) {
    const X = CEN() ? CEN().cuentas(S) : []; if (!X.length) return null; const H = hoja(S, 'finRaz'), cur = porLetra(X), P = H.prev || null, prev = Object.assign({}, P ? P.letras : {});
    if (!P || P.fuente !== 'auditoria') ['10', '20', '30'].forEach(k => { if (H.prevER[k] !== undefined && H.prevER[k] !== '') prev[k] = r2(num(H.prevER[k])); });
    const m = matV(S), um = m.tol || 0;
    const filas = LET.filter(([k]) => cur[k] != null || prev[k] != null).map(([k, n, cl]) => { const a = r2(cur[k] || 0), b = prev[k] == null ? null : r2(prev[k]), v = b == null ? null : r2(a - b), pct = b ? v / Math.abs(b) * 100 : null, flag = v != null && (um ? Math.abs(v) >= um : pct != null && Math.abs(pct) >= 20); return { k, n, cl, a, b, v, pct, flag }; });
    const Tc = totales(cur), Tp = totales(prev);
    return { filas, Tc, Tp, rc: ratios(Tc), rp: Tp.hayBG ? ratios(Tp) : null, um, nFlag: filas.filter(f => f.flag).length, sinExpl: filas.filter(f => f.flag && !String(H.expl[f.k] || '').trim()).length };
  }
  function marcha(S) {
    const X = CEN() ? CEN().cuentas(S) : []; if (!X.length) return null; const T = totales(porLetra(X)), R = S.finRaz && S.finRaz.prev ? totales(S.finRaz.prev.letras || {}) : null, act = T.ac + T.anc, pas = T.pc + T.pnc;
    return [['Pérdida en el año', T.net < 0, Q(T.net)], ['Pérdidas en dos años seguidos', T.net < 0 && R && R.hayER && R.net < 0, R && R.hayER ? 'Año anterior ' + Q(R.net) : 'Sin resultados del año anterior'], ['Capital de trabajo negativo', T.ac - T.pc < 0, Q(r2(T.ac - T.pc))], ['Patrimonio negativo', T.pat < 0, Q(T.pat)], ['Endeudamiento mayor al 80 % del activo', act > 0 && pas / act > 0.8, act ? fmt(pas / act * 100) + ' %' : '—'], ['Razón corriente menor a 1', T.pc > 0 && T.ac / T.pc < 1, T.pc ? fmt(T.ac / T.pc) + ' veces' : '—']].map(([t, si, d]) => ({ t, si: !!si, d }));
  }
  const listaEst = (S, ref) => { const c = S.cedulas && S.cedulas[ref]; if (!c) return 'Sin empezar'; const it = (c.secciones || []).flatMap(s => s.items || []).filter(i => !i.l); const r = it.filter(i => String(i.r || '').trim()).length; return cerrada(c) ? 'Autorizada' : `${r} de ${it.length} respondidas`; };
  const razOK = S => !!(S.finRaz && cerrada(S.finRaz));
  const postOK = S => !!(S.finPost && cerrada(S.finPost));
  const marchaOK = S => !!(S.finPost && cerrada(S.finPost) && S.finPost.marcha && S.finPost.marcha.concl);
  const reprOK = S => !!(S.finPost && S.finPost.carta);

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} };
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };
  const despues = () => { clearTimeout(Z.tm); Z.tm = setTimeout(enCola, 700); };
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop; fn(); se.scrollTop = y; };

  async function pintar(cn, id) {
    Z.vista = HOJAS[id] ? id : 'aud-razones'; const T = HOJAS[Z.vista].t;
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) { await cargar(a); await firmaMod().catch(() => null); } } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">04</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre «Mis auditorías» para escoger la auditoría que vas a trabajar">Ir a Mis auditorías</button></div></section></div>`; return; }
    dibujar(cn);
  }
  const kpi = (l, v, s, cls) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b class="${cls || ''}">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  const celda = (t, v, cls, txt) => `<span class="n ${cls || ''}" data-t="${t}">${txt != null ? txt : v == null ? '—' : fmt(v)}</span>`;
  const callout = (n, t) => `<p class="aud-im-c ${n === 'alto' ? 'mal' : n === 'medio' ? 'av' : n === 'ok' ? 'ok' : ''}">${String(t).replace(/Q (?=-?\d)/g, 'Q ')}</p>`;
  const campo = (ruta, v, l, o) => { o = o || {}; return `<label class="erp-campo${o.ancho ? ' aud-cn-ancho' : ''}"><span>${l}</span>${o.area ? `<textarea rows="${o.area}" data-fn-f="${ruta}" placeholder="${esc(o.ph || '')}" ${o.dis || ''}>${esc(v || '')}</textarea>` : `<input ${o.t === 'd' ? 'type="date"' : o.n ? 'inputmode="decimal" data-fn-n' : ''} data-fn-f="${ruta}" value="${esc(v == null ? '' : v)}" placeholder="${esc(o.ph || '')}" ${o.dis || ''}>`}</label>`; };
  const selecc = (ruta, v, ops, l, dis) => `<label class="erp-campo"><span>${l}</span><select data-fn-f="${ruta}" ${dis || ''}>${ops.map(([k, t]) => `<option value="${esc(k)}" ${String(v || '') === k ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;

  function dibujar(cn) {
    const h = HOJAS[Z.vista], S = Z.S, H = hoja(S, h.k), ed = E().puedeEditar(Z.a), lk = cerrada(H), dis = !ed || lk ? 'disabled' : '', sinB = !(S.balanza && (S.balanza.rows || []).length);
    const cuerpo = sinB ? `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">04 · ${esc(Z.a.entidad)} ${esc(Z.a.anio)}</span><h2>Todavía no hay balanza</h2><p>La revisión final parte de la centralizadora: trae o importa la balanza.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-balanza" title="Abre Balanza y estados para traer o importar la balanza">Ir a Balanza y estados</button></div></section>` : h.k === 'finRaz' ? htmlRaz(S, H, ed, lk, dis) : htmlPost(S, H, ed, lk, dis);
    cn.innerHTML = A.encabezado('AuditOS', h.t) + `<div class="aud-app aud-im aud-fn">${cuerpo}${sinB ? '' : cierre(H, h, ed, lk, dis)}${ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
  }
  function cierre(H, h, ed, lk, dis) {
    const yo = yoMail(), firmas = FIRMAS.map(([f, t]) => { const z = firmaDe(H, f); return `<div class="aud-mt-fi"><span class="aud-eti">${t}</span>${z ? `<b>${esc(z.nombre)}</b><small>${esc(fdl(String(z.en).slice(0, 10)))}</small>${ed && !z.deAuditOS && z.email === yo && (f === 'autorizo' || !lk) ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fn-quitar="${f}" title="Quita tu firma de «${t}»">Quitar mi firma</button>` : ''}` : ed && !lk ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fn-firmar="${f}" title="${f === 'autorizo' ? 'Autoriza la hoja y la cierra; pide confirmar' : 'Firma como quien ' + t.toLowerCase() + ' esta hoja'}">Firmar</button>` : '<small>Sin firmar</small>'}</div>`; }).join('');
    return `<section class="aud-card"><div class="aud-cn-meta">${campo(h.k + '.obs', H.obs, 'Observaciones', { area: 3, ancho: 1, dis })}${campo(h.k + '.conclusion', H.conclusion, 'Conclusión', { area: 3, ancho: 1, dis })}</div></section>
      <section class="aud-card"><h3>Firmas</h3><div class="aud-mt-fs">${firmas}</div>${lk && window.MonterrosoAuditos.jefe() ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fn-reabrir title="Quita la firma de autorización para volver a editar esta hoja; pide confirmar">Reabrir (quita la autorización)</button></div>' : ''}</section>
      <details class="aud-card aud-mas"><summary><b>Más</b><small>La hoja en PDF${H.papel ? ' (guardada el ' + esc(fdl(String(H.papel.en).slice(0, 10))) + ')' : ''}</small></summary><div class="aud-acc">${ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fn-pdf title="${H.papel ? 'Vuelve a armar' : 'Arma'} la hoja en PDF y la guarda en la carpeta de la auditoría">${H.papel ? 'Volver a guardar' : 'Guardar'} la hoja (PDF)</button>` : ''}${H.papel ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fn-ver="papel" title="Abre el PDF guardado de esta hoja">Ver el PDF</button>' : ''}</div></details>`;
  }

  function htmlRaz(S, H, ed, lk, dis) {
    const X = anal(S), P = H.prev, manER = !P || P.fuente !== 'auditoria';
    const fuente = P ? (P.fuente === 'auditoria' ? `Año anterior: auditoría ${esc(P.anio)} de este cliente en el ERP.` : `Año anterior: balance de la apertura del ERP${P.fecha ? ' del ' + esc(fdl(P.fecha)) : ''}; los resultados del año anterior se escriben en las filas 10, 20 y 30.`) : 'Trae el año anterior: de la auditoría del año pasado si existe; si no, de la apertura del ERP.';
    const fila = f => `<div class="aud-fn-c ${f.flag ? 'flag' : ''}"><b>${esc(f.k)} · ${esc(f.n)}</b>${celda('Año actual', f.a)}${manER && f.cl >= 4 && ed && !lk ? `<label class="erp-campo aud-fn-in"><span>Año anterior</span><input inputmode="decimal" data-fn-n data-fn-f="finRaz.prevER.${f.k}" value="${H.prevER[f.k] == null ? '' : esc(H.prevER[f.k])}" placeholder="0.00"></label>` : celda('Año anterior', f.b)}${celda('Variación', f.v, f.flag ? 'aud-ce-mal' : '')}${celda('%', f.pct, '', f.pct == null ? '—' : fmt(f.pct) + ' %')}${f.flag ? campo('finRaz.expl.' + f.k, H.expl[f.k], 'Explicación de la variación', { area: 2, ancho: 1, dis, ph: 'Por qué cambió y con qué evidencia' }) : ''}</div>`;
    const rz = RZ.map(([k, t, d]) => { const a = X.rc[k], b = X.rp ? X.rp[k] : null, f = v => v == null ? '—' : k === 'ct' ? Q(v) : (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('es-GT', { minimumFractionDigits: d, maximumFractionDigits: d }); return `<div class="aud-fn-r"><b>${esc(t)}</b><span class="n" data-t="Año actual">${f(a)}</span><span class="n" data-t="Año anterior">${f(b)}</span></div>`; }).join('');
    const al = [], rc = X.rc; if (rc.liq != null && rc.liq < 1) al.push('La razón corriente es menor a 1: el activo circulante no cubre el pasivo circulante.'); if (X.Tc.pat < 0) al.push('El patrimonio es negativo.'); if (rc.endeud != null && rc.endeud > 80) al.push('El endeudamiento pasa del 80 % del activo.'); if (X.Tc.net < 0) al.push('El año cerró con pérdida.');
    return `<section class="aud-card"><h3>Analítica final (NIA 520)</h3><p class="m-texto-suave">Se explican las variaciones que pasan ${X.um ? 'el error tolerable (' + Q(X.um) + ')' : 'el 20 % (sin materialidad)'}.</p>
        <div class="aud-acc">${ed && !lk ? `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-fn-prev title="${P ? 'Vuelve a traer' : 'Trae'} los saldos del año anterior: de la auditoría del año pasado o, si no hay, de la apertura del ERP">${P ? 'Actualizar' : 'Traer'} el año anterior</button>` : ''}</div><p class="m-texto-suave">${fuente}</p></section>
      <div class="aud-kpis">${kpi('Variaciones importantes', String(X.nFlag), X.sinExpl ? X.sinExpl + ' sin explicar' : 'Todas explicadas', X.sinExpl ? 'aud-ce-mal' : 'aud-ce-ok')}${kpi('Resultado del año', Q(X.Tc.net), X.Tp.hayER ? 'Año anterior ' + Q(X.Tp.net) : 'Sin año anterior')}${kpi('Patrimonio', Q(X.Tc.pat), X.Tp.hayBG ? 'Año anterior ' + Q(X.Tp.pat) : '')}</div>
      <section class="aud-card"><h3>Comparativo por rubro</h3><div class="aud-fn-cs"><div class="aud-fn-c aud-im-mh"><b>Rubro</b><span class="n">Año actual</span><span class="n">Año anterior</span><span class="n">Variación</span><span class="n">%</span></div>${X.filas.map(fila).join('')}</div></section>
      <section class="aud-card"><h3>Razones financieras</h3><div class="aud-fn-rs"><div class="aud-fn-r aud-im-mh"><b>Razón</b><span class="n">Año actual</span><span class="n">Año anterior</span></div>${rz}</div>${al.map(t => callout('medio', esc(t))).join('')}</section>`;
  }

  function htmlPost(S, H, ed, lk, dis) {
    const T = Z.tab, tabs = `<div class="aud-fp-tabs" role="tablist">${[['post', 'Hechos posteriores'], ['marcha', 'Empresa en funcionamiento'], ['repr', 'Carta de representación']].map(([k, t]) => `<button type="button" role="tab" aria-selected="${T === k}" class="m-btn m-btn-sm ${T === k ? 'm-btn-primario' : 'm-btn-secundario'}" data-fn-tab="${k}" title="Abre la pestaña ${t}">${t}</button>`).join('')}</div>`;
    const lst = (ref, t) => `<div class="aud-im-f"><span>${esc(t)}<small>${esc(listaEst(S, ref))}</small></span><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fn-lista="${ref}" title="Abre ${esc(t)}; si todavía no está en la auditoría, la agrega">Abrir</button></div>`;
    let body = '';
    if (T === 'post') { const P = H.post, L = (P.erp && P.erp.lista) || [], I = P.items || {}, pend = L.filter(x => !(I[x.k] || {}).r).length;
      body = `<section class="aud-card"><h3>Hechos posteriores al cierre (NIA 560)</h3><p class="m-texto-suave">Lo que pasó entre el ${esc(fdl(fin()))} y la fecha del informe: ¿ajusta o se revela?</p>
          <div class="aud-cn-meta">${campo('finPost.post.fInforme', P.fInforme || new Date().toISOString().slice(0, 10), 'Fecha del informe (hasta dónde se revisa)', { t: 'd', dis })}</div>
          <div class="aud-acc">${ed && !lk ? `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-fn-post title="${P.erp ? 'Vuelve a traer' : 'Trae'} del ERP las facturas, cheques, depósitos y partidas después del cierre, hasta la fecha del informe">${P.erp ? 'Actualizar' : 'Traer'} lo posterior del ERP</button>` : ''}</div>${P.erp ? `<p class="m-texto-suave">Del ERP el ${esc(fdl(String(P.erp.en).slice(0, 10)))}: ${L.length} movimientos desde el ${esc(fdl(fin()))} hasta el ${esc(fdl(P.erp.hasta))}${P.erp.umb ? ' por ' + Q(P.erp.umb) + ' o más' : ' (los más grandes)'}${pend ? ' · <b>' + pend + ' por revisar</b>' : ''}.</p>` : ''}</section>
        ${L.length ? `<section class="aud-card"><h3>Movimientos después del cierre</h3>${L.length > 12 ? '<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-fn-q placeholder="Documento, tercero o concepto" value=""></label><small data-fn-cnt></small></div>' : ''}<div class="aud-fn-ps">${L.map(x => `<div class="aud-fn-p" data-fn-row><span><b>${esc(x.tipo)}${x.desc ? ' · ' + esc(x.desc) : ''}</b><small>${esc(fdl(x.f))}</small></span><span class="n">${fmt(x.m)}</span>${selecc('finPost.post.items.' + x.k + '.r', (I[x.k] || {}).r, POST_R, 'Resultado', dis)}${campo('finPost.post.items.' + x.k + '.nota', (I[x.k] || {}).nota, 'Comentario', { dis })}</div>`).join('')}</div></section>` : ''}
        <section class="aud-card"><h3>Indagación y otros hechos</h3><div class="aud-cn-meta">${campo('finPost.post.otros', P.otros, 'Hechos posteriores que se revelan (para la carta de representación y las notas)', { area: 3, ancho: 1, dis, ph: 'Indagación con la gerencia, actas, litigios, cambios importantes…' })}</div><div class="aud-im-tb">${lst('N-560', 'Lista NIA 560 · Hechos posteriores al cierre')}${lst('F-03', 'FIN-03 · Memorando de hechos posteriores')}</div></section>`; }
    if (T === 'marcha') { const M = marcha(S), n = M.filter(x => x.si).length, G = H.marcha;
      body = `<section class="aud-card"><h3>Empresa en funcionamiento (NIA 570)</h3><p class="m-texto-suave">Indicadores que se calculan solos con la centralizadora y el año anterior. Si alguno se cumple, evalúa los planes de la gerencia y documenta la conclusión.</p><div class="aud-im-tb">${M.map(x => `<div class="aud-im-f"><span>${esc(x.t)}<small>${esc(x.d)}</small></span><span class="aud-im-ch ${x.si ? 'mal' : 'ok'}">${x.si ? 'Sí' : 'No'}</span></div>`).join('')}</div>${callout(n ? 'medio' : 'ok', n ? `${n} ${n === 1 ? 'indicador se cumple' : 'indicadores se cumplen'}: evalúa los planes de la gerencia.` : 'Ningún indicador financiero se cumple.')}</section>
        <section class="aud-card"><h3>Conclusión</h3><div class="aud-cn-meta">${selecc('finPost.marcha.concl', G.concl, MARCHA, 'Conclusión sobre la empresa en funcionamiento', dis)}${campo('finPost.marcha.nota', G.nota, 'Planes de la gerencia y evidencia', { area: 3, ancho: 1, dis })}</div><div class="aud-im-tb">${lst('N-570', 'Lista NIA 570 · Empresa en funcionamiento')}${lst('F-04', 'FIN-04 · Análisis de empresa en funcionamiento')}</div></section>`; }
    if (T === 'repr') { const R = H.repr, L = S.legal && S.legal.carta;
      body = `<section class="aud-card"><h3>Carta de representación (NIA 580)</h3><p class="m-texto-suave">Se arma sola con los ajustes aprobados, las diferencias no corregidas, los hechos posteriores y la conclusión de empresa en funcionamiento. La firma el cliente, dirigida a la firma, con la misma fecha del informe.</p>
          <div class="aud-cn-meta">${campo('finPost.repr.fecha', R.fecha || H.post.fInforme || new Date().toISOString().slice(0, 10), 'Fecha de la carta', { t: 'd', dis })}${campo('finPost.repr.compromiso', R.compromiso || (L && L.fecha_firma) || '', 'Fecha de la carta compromiso', { t: 'd', dis })}${campo('finPost.repr.repNombre', R.repNombre, 'Representante legal', { dis })}${campo('finPost.repr.repCargo', R.repCargo, 'Cargo', { dis, ph: 'Representante legal' })}${campo('finPost.repr.dirFirma', R.dirFirma, 'Dirección de la firma', { dis, ancho: 1 })}${campo('finPost.repr.partes', R.partes, 'Partes relacionadas', { area: 2, ancho: 1, dis, ph: 'Vacío: el texto general' })}${campo('finPost.repr.litigios', R.litigios, 'Litigios, reclamos y contingencias', { area: 2, ancho: 1, dis, ph: 'Vacío: no hay' })}${campo('finPost.repr.otras', R.otras, 'Otras manifestaciones', { area: 2, ancho: 1, dis })}</div>
          <div class="aud-acc">${ed ? `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-fn-carta title="${H.carta ? 'Vuelve a armar' : 'Arma'} la carta de representación en PDF y la guarda en la carpeta de la auditoría">${H.carta ? 'Volver a sacar' : 'Sacar'} la carta (PDF)</button>` : ''}${H.carta ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fn-ver="carta" title="Abre la carta de representación guardada">Ver la carta</button>' : ''}</div></section>
        ${firmaReprHTML(H, ed, lk)}<details class="aud-card aud-mas"><summary><b>Vista previa</b><small>Así sale la carta</small></summary><div class="aud-fn-prev">${htmlCarta(true)}</div></details><div class="aud-im-tb">${lst('N-580', 'Lista NIA 580 · Manifestaciones escritas')}</div>`; }
    return tabs + body;
  }

  function htmlCarta(previa, o) {
    o = o || {};
    const a = Z.a, S = Z.S, H = hoja(S, 'finPost'), R = H.repr, P = H.post, G = H.marcha, L = S.legal && S.legal.carta, m = matV(S), apr = (S.partidas || []).filter(p => p.estado === 'aprobada'), difs = S.difs || [], resNC = r2(difs.reduce((s, x) => s + num(x.res), 0)), mater = m.mat && Math.abs(resNC) > m.mat;
    const tx = v => esc(String(v || '').trim()).replace(/\n+/g, '<br>'), PH = t => `<span class="aud-fn-ph">[${esc(t)}]</span>`;
    const marco = a.marco || 'NIIF para las PYMES', comp = R.compromiso || (L && L.fecha_firma) || '';
    const items = [`Hemos cumplido con nuestras responsabilidades, expuestas en los términos del trabajo de auditoría fechado ${comp ? esc(fechaLarga(comp)) : PH('fecha de la carta de compromiso')}, para la preparación de los estados financieros de acuerdo con ${esc(marco)}; en particular, los estados financieros están presentados razonablemente de acuerdo con las mismas.`, 'Los supuestos importantes que utilizamos para realizar las estimaciones contables, incluso las medidas a valor razonable, son razonables (NIA 540).',
      String(R.partes || '').trim() ? `Las partes relacionadas de la entidad son: ${tx(R.partes)}. Las relaciones y transacciones con ellas han sido contabilizadas y reveladas correctamente, de acuerdo con el marco de información aplicable (NIA 550).` : 'Las relaciones y transacciones entre partes relacionadas han sido contabilizadas y reveladas correctamente, de acuerdo con los requisitos del marco de información aplicable (NIA 550).',
      String(P.otros || '').trim() ? `Hechos posteriores a la fecha de los estados financieros: ${tx(P.otros)} Todos los hechos posteriores para los cuales el marco aplicable prevea ajustes o revelaciones han sido ajustados o revelados (NIA 560).` : 'Todos los hechos posteriores a la fecha de los estados financieros, y para los cuales el marco aplicable prevea ajustes o revelaciones, han sido ajustados o revelados (NIA 560).',
      difs.length ? (mater ? `Las representaciones erróneas no corregidas se detallan en el anexo de esta carta y ascienden a ${esc(Q(resNC))} en resultados, monto que supera la materialidad de ${esc(Q(m.mat))} fijada por los auditores. ${PH('Razón por la que la gerencia no las corrigió')} (NIA 450).` : 'Los efectos de las representaciones erróneas no corregidas carecen de importancia relativa, ni de manera individual ni en forma colectiva, para los estados financieros en conjunto. Se adjunta una lista de las representaciones erróneas no corregidas (NIA 450).') : 'No existen representaciones erróneas no corregidas.',
      apr.length ? `Hemos revisado y aceptamos ${apr.length === 1 ? 'el ajuste o reclasificación propuesto' : 'los ' + apr.length + ' ajustes y reclasificaciones propuestos'} por los auditores, que se resumen en el anexo de esta carta y que están reflejados en los estados financieros.` : '',
      G.concl && G.concl !== 'ok' ? 'Les hemos comunicado los planes de la gerencia para continuar como empresa en funcionamiento y las condiciones que generan incertidumbre sobre ello; consideramos que están adecuadamente revelados.' : 'La gerencia no tiene intención de liquidar la entidad ni de cesar sus operaciones, ni existe otra alternativa realista, por lo que los estados financieros se preparan bajo la hipótesis de empresa en funcionamiento.'].filter(Boolean);
    const info = ['Les hemos proporcionado acceso a toda la información de la que tenemos conocimiento y que es importante para la preparación de los estados financieros, como registros, documentación y otros asuntos; la documentación adicional que nos solicitaron con fines de la auditoría; y acceso sin restricciones a personas en la entidad que ustedes consideraron necesarias para obtener evidencia de auditoría.', 'Todas las transacciones han sido asentadas en los registros contables y están reflejadas en los estados financieros.', 'Les hemos revelado los resultados de nuestra evaluación de los riesgos de que los estados financieros puedan contener representaciones erróneas de importancia relativa como resultado de fraude (NIA 240).', 'Les hemos revelado toda la información relacionada con fraude o sospecha de fraude de la que tenemos conocimiento y que afecta a la entidad (NIA 240).', 'Les hemos revelado todos los casos conocidos de incumplimiento o sospecha de incumplimiento con las leyes y reglamentos cuyos efectos deben ser considerados al preparar los estados financieros (NIA 250).',
      String(R.litigios || '').trim() ? `Les hemos revelado los siguientes litigios, reclamos y contingencias, y su efecto ha sido considerado en los estados financieros: ${tx(R.litigios)}.` : 'No existen litigios, reclamos ni contingencias, pendientes o inminentes, cuyos efectos deban ser considerados al preparar los estados financieros, distintos de los que les hemos revelado.', 'Les hemos revelado la identidad de las partes relacionadas de la entidad y todas las relaciones y transacciones entre las partes relacionadas de las que tenemos conocimiento (NIA 550).', String(R.otras || '').trim() ? tx(R.otras) : ''].filter(Boolean);
    const anexo = (apr.length || difs.length) ? `<h2>Anexo</h2>${apr.length ? `<p><b>Ajustes y reclasificaciones aceptados</b></p><table><tbody>${apr.map(p => `<tr><td>Partida ${esc(String(p.n || ''))} · ${esc(p.concepto || '')}</td><td class="n">${fmt((p.lineas || []).reduce((s, l) => s + num(l.debe), 0))}</td></tr>`).join('')}</tbody></table>` : ''}${difs.length ? `<p><b>Representaciones erróneas no corregidas</b></p><table><tbody>${difs.map(x => `<tr><td>${esc(x.ref || '')} · ${esc(x.desc || '')}</td><td class="n">${fmt(num(x.res))}</td></tr>`).join('')}<tr><td><b>Efecto en resultados</b></td><td class="n"><b>${fmt(resNC)}</b></td></tr></tbody></table>` : ''}` : '';
    return `<div class="m-doc aud-mt-doc aud-ev-carta"><p class="aud-ev-cab"><b>${esc(a.entidad)}</b></p><p>${esc(fechaLarga(R.fecha || P.fInforme || new Date().toISOString().slice(0, 10)))}</p><p>Señores<br><b>Auditores & Consultores MONTERROSO</b><br>${String(R.dirFirma || '').trim() ? esc(R.dirFirma) : PH('Dirección de la firma de auditoría')}</p><p>Estimados señores:</p>
      <p>Esta carta de representación se proporciona en conexión con su auditoría de los estados financieros de ${esc(a.entidad)}, por el año que terminó el ${esc(fechaLarga(fin()))}, con el fin de expresar una opinión sobre si los estados financieros están presentados razonablemente, en todos los aspectos materiales, de acuerdo con ${esc(marco)}.</p><p>Confirmamos que (de acuerdo con nuestro mejor saber y entender, habiendo realizado las investigaciones que consideramos necesarias con el fin de informarnos apropiadamente):</p>
      <h2>Estados financieros</h2><ul>${items.map(x => `<li>${x}</li>`).join('')}</ul><h2>Información proporcionada</h2><ul>${info.map(x => `<li>${x}</li>`).join('')}</ul>
      <div class="aud-ev-firma">${o.firma ? `<img class="aud-fir-img-carta" src="${esc(o.firma.png)}" alt="Firma de ${esc(o.firma.nombre)}">` : ''}<span></span><b>${o.sinRep ? '' : String(R.repNombre || '').trim() ? esc(R.repNombre) : (previa ? PH('Nombre') : '')}</b><small>${o.sinRep ? '' : esc(R.repCargo || 'Representante legal') + ' · '}${esc(a.entidad)}</small></div>${anexo}</div>`;
  }

  async function prevERP() {
    const S = Z.S, H = hoja(S, 'finRaz'), a = Z.a, ant = (E()._Z.auds || []).find(x => String(x.cliente_id) === String(a.cliente_id) && Number(x.anio) === Number(a.anio) - 1 && x.id !== a.id);
    if (ant) { const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: ant.cliente_id, auditoria_id: ant.id })).data || [], S2 = l[0] && l[0].S; if (S2 && S2.balanza && (S2.balanza.rows || []).length && CEN()) { H.prev = { fuente: 'auditoria', anio: ant.anio, en: new Date().toISOString(), letras: porLetra(CEN().cuentas(JSON.parse(JSON.stringify(S2)))) }; return 'auditoria'; } }
    const c = cli(); if (!c || !A.partidasERP) throw new Error('no hay auditoría del año pasado ni conexión con la contabilidad');
    const P = await A.partidasERP(c, a.anio), ap = P ? P.partidas.filter(p => p.ap) : []; if (!ap.length) throw new Error('no hay auditoría del año pasado ni partida de apertura en el ERP; escribe los resultados del año anterior a mano');
    const X = CEN().cuentas(S), ini = {}; ap.forEach(p => p.L.forEach(([cta, d, h]) => { ini[cta] = r2((ini[cta] || 0) + d - h); }));
    const letras = {}; Object.entries(ini).forEach(([cta, v]) => { const k = clase(cta); if (k < 1 || k > 3) return; const y = X.find(z => z.cod === cta), L = y ? y.letra : k === 1 ? 'F' : k === 2 ? 'AA' : 'EE'; letras[L] = r2((letras[L] || 0) + (k === 1 ? v : -v)); });
    H.prev = { fuente: 'erp', fecha: ap.map(p => p.f).sort()[0], en: new Date().toISOString(), letras }; return 'erp';
  }
  async function postERP() {
    const S = Z.S, H = hoja(S, 'finPost'), P = H.post, a = Z.a, c = cli(); if (!c) throw new Error('esta auditoría no está ligada a un cliente del ERP');
    const y = Number(a.anio), f0 = fin(), hasta = P.fInforme || new Date().toISOString().slice(0, 10), umb = matV(S).umb || 0, L = [];
    const [ve, co, te, pa] = await Promise.all([A.docsERP ? A.docsERP(c, y + 1, 'venta').catch(() => []) : [], A.docsERP ? A.docsERP(c, y + 1, 'compra').catch(() => []) : [], A.tesoERP ? A.tesoERP(c, y + 1, []).catch(() => null) : null, A.partidasERP ? A.partidasERP(c, y + 1).catch(() => null) : null]);
    ve.forEach(d => L.push({ k: 'v:' + d.doc, tipo: 'Venta', desc: d.doc + ' · ' + d.nombre, f: d.f, m: d.m })); co.forEach(d => L.push({ k: 'c:' + d.doc + ':' + d.nit, tipo: 'Compra', desc: d.doc + ' · ' + d.nombre, f: d.f, m: d.m }));
    ((te && te.docs) || []).filter(x => (x.tipo === 'cheque' || x.tipo === 'deposito') && x.estado !== 'anulado').forEach(x => L.push({ k: 'b:' + x.id, tipo: x.medio === 'transferencia' ? 'Transferencia' : x.tipo === 'cheque' ? 'Cheque' : 'Depósito', desc: x.tipo === 'cheque' ? (x.medio === 'transferencia' ? x.referencia || '' : '#' + (x.numero || '')) + ' · ' + (x.beneficiario || '') : '', f: String(x.fecha || '').slice(0, 10), m: r2(x.monto) }));
    ((pa && pa.partidas) || []).filter(p => !p.ap).forEach(p => { const mx = r2(Math.max(0, ...p.L.map(l => Math.max(l[1], l[2])))); L.push({ k: 'p:' + p.n + ':' + p.f, tipo: 'Partida', desc: '#' + p.n + ' · ' + (p.c || ''), f: p.f, m: mx }); });
    let F = L.filter(x => x.f > f0 && x.f <= hasta); F = umb ? F.filter(x => Math.abs(x.m) >= umb) : F.sort((a2, b) => Math.abs(b.m) - Math.abs(a2.m)).slice(0, 30); F.sort((a2, b) => a2.f.localeCompare(b.f));
    P.erp = { en: new Date().toISOString(), hasta, umb, lista: F.slice(0, 200) };
  }
  async function abrirLista(ref) {
    const S = Z.S; S.cedulas = S.cedulas || {};
    if (!S.cedulas[ref]) { const L = await fetch('/app/auditos-datos/listas.json', { cache: 'force-cache' }).then(r => r.json()), x = L[ref]; if (!x) { A.aviso('No encontré la lista ' + ref + '.'); return; } S.cedulas[ref] = { ref, nivel: 'lista', tipo: 'lista', titulo: x.n, padre: 'GEN', obj: x.o || '', secciones: x.s.map(s => ({ t: s.t, items: s.r.map(r => ({ t: r[0], l: r[1], r: '', por: '', ref: '', obs: '' })) })), firmas: {}, version: 1, obs: '', conclusion: '' }; if (!(await enCola())) return; }
    const G = window.MonterrosoAudGen; if (G && G._Z) { G._Z.a = Z.a; G._Z.ref = ref; } A.ir('aud-generales');
  }
  function poner(S, ruta, v) { const p = ruta.split('.'); let o = S; for (let i = 0; i < p.length - 1; i++) { if (o[p[i]] == null) o[p[i]] = {}; o = o[p[i]]; } o[p[p.length - 1]] = v; }
  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-fn'), redib = () => quieto(cn, () => dibujar(cn)), S = Z.S, h = HOJAS[Z.vista], H = hoja(S, h.k);
    raiz.addEventListener('input', ev => { const t = ev.target, d = t.dataset;
      if (d.fnF !== undefined && t.tagName !== 'SELECT') { poner(S, d.fnF, d.fnN !== undefined ? t.value.trim() : t.value); despues(); vivoRepr(cn); return; }
      if (d.fnQ !== undefined) { const q = nrm(t.value.trim()), R = [...raiz.querySelectorAll('[data-fn-row]')]; let n = 0; R.forEach(r => { const ok = !q || nrm(r.querySelector('span').textContent).includes(q); r.hidden = !ok; if (ok) n++; }); const c = raiz.querySelector('[data-fn-cnt]'); if (c) c.textContent = q ? n + ' de ' + R.length : ''; } });
    raiz.addEventListener('change', async ev => { const t = ev.target, d = t.dataset; if (d.fnF === undefined) return; poner(S, d.fnF, d.fnN !== undefined ? t.value.trim() : t.value); clearTimeout(Z.tm); if (await enCola() && (t.tagName === 'SELECT' || d.fnN !== undefined || t.type === 'date')) redib(); });
    raiz.addEventListener('click', async ev => {
      const b = ev.target.closest('button'); if (!b || !raiz.contains(b)) return; const ds = b.dataset;
      if (ds.fnTab) { Z.tab = ds.fnTab; redib(); return; }
      if (ds.firAcc) { await accRepr(cn, ds.firAcc, b); return; }
      if ('fnPrev' in ds) { b.disabled = true; try { const f = await prevERP(); if (await enCola()) { A.aviso(f === 'auditoria' ? 'Año anterior traído de la auditoría pasada.' : 'Balance del año anterior traído de la apertura del ERP; escribe sus resultados.', 7000); redib(); } } catch (x) { A.aviso('No se pudo traer el año anterior: ' + (x.message || x), 9000); } if (b.isConnected) b.disabled = false; return; }
      if ('fnPost' in ds) { b.disabled = true; try { await postERP(); if (await enCola()) { A.aviso('Movimientos posteriores traídos del ERP.'); redib(); } } catch (x) { A.aviso('No se pudo traer del ERP: ' + (x.message || x), 9000); } if (b.isConnected) b.disabled = false; return; }
      if (ds.fnLista) { b.disabled = true; await abrirLista(ds.fnLista); if (b.isConnected) b.disabled = false; return; }
      if ('fnCarta' in ds) { b.disabled = true; await guardarPdf(cn, 'carta'); if (b.isConnected) b.disabled = false; return; }
      if (ds.fnFirmar) { const f = ds.fnFirmar, go = async () => { H.firmas[f] = { nombre: (A.S.yo && A.S.yo.usuario) || A.iniciales(), email: yoMail(), en: new Date().toISOString() }; if (await enCola()) { A.aviso(f === 'autorizo' ? 'Autorizada: queda cerrada.' : 'Firmado.'); redib(); } }; if (f === 'autorizo') A.confirmar('¿Autorizar la hoja?', 'Queda cerrada hasta que Administración la reabra.', 'Autorizar', go); else go(); return; }
      if (ds.fnQuitar) { delete H.firmas[ds.fnQuitar]; if (await enCola()) redib(); return; }
      if ('fnReabrir' in ds) { A.confirmar('¿Reabrir la hoja?', 'Se quita la firma de autorización. Queda en el historial.', 'Reabrir', async () => { delete H.firmas.autorizo; if (await enCola()) redib(); }); return; }
      if ('fnPdf' in ds) { b.disabled = true; await guardarPdf(cn, 'papel'); if (b.isConnected) b.disabled = false; return; }
      if (ds.fnVer) { const x = H[ds.fnVer]; if (x && window.MonterrosoAudLegal) window.MonterrosoAudLegal.verDoc(x); }
    });
  }

  const corto = a => { const cl = A.cliDe(a.cliente_id), s = (cl && (cl.nombre_simplificado || A.nombreCli(cl))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); return (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); };
  function htmlPapel(k) {
    const a = Z.a, h = Object.values(HOJAS).find(x => x.k === k), S = Z.S, H = hoja(S, k); let cu = '';
    if (k === 'finRaz') { const X = anal(S); cu = `<h2>Comparativo por rubro</h2><table><thead><tr><th>Rubro</th><th class="n" style="width:80px">Actual</th><th class="n" style="width:80px">Anterior</th><th class="n" style="width:80px">Variación</th><th class="n" style="width:46px">%</th></tr></thead><tbody>${X.filas.map(f => `<tr><td>${esc(f.k)} · ${esc(f.n)}${f.flag ? '<br><small>' + esc(H.expl[f.k] || 'Sin explicar') + '</small>' : ''}</td><td class="n">${fmt(f.a)}</td><td class="n">${f.b == null ? '—' : fmt(f.b)}</td><td class="n">${f.v == null ? '—' : fmt(f.v)}</td><td class="n">${f.pct == null ? '—' : fmt(f.pct)}</td></tr>`).join('')}</tbody></table><h2>Razones financieras</h2><table><tbody>${RZ.map(([r, t, d]) => { const g = v => v == null ? '—' : r === 'ct' ? Q(v) : (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('es-GT'); return `<tr><td>${esc(t)}</td><td class="n">${g(X.rc[r])}</td><td class="n">${g(X.rp ? X.rp[r] : null)}</td></tr>`; }).join('')}</tbody></table>`; }
    else { const P = H.post, I = P.items || {}, R = Object.fromEntries(POST_R), Mc = Object.fromEntries(MARCHA), M = marcha(S); cu = `<h2>Hechos posteriores (hasta el ${esc(fdl(P.fInforme || ''))})</h2><table><tbody>${((P.erp && P.erp.lista) || []).map(x => `<tr><td>${esc(fdl(x.f))} · ${esc(x.tipo)}${x.desc ? ' · ' + esc(x.desc) : ''}${(I[x.k] || {}).nota ? '<br><small>' + esc(I[x.k].nota) + '</small>' : ''}</td><td class="n">${fmt(x.m)}</td><td style="width:110px">${esc(R[(I[x.k] || {}).r || ''])}</td></tr>`).join('') || '<tr><td>Sin movimientos posteriores revisados del ERP.</td></tr>'}</tbody></table><p>${esc(P.otros || '')}</p><h2>Empresa en funcionamiento</h2><table><tbody>${M.map(x => `<tr><td>${esc(x.t)}</td><td>${esc(x.d)}</td><td>${x.si ? 'Sí' : 'No'}</td></tr>`).join('')}</tbody></table><p>Conclusión: ${esc(Mc[H.marcha.concl || ''])}${H.marcha.nota ? ' · ' + esc(H.marcha.nota) : ''}</p>`; }
    const fir = FIRMAS.map(([f, t]) => { const z = firmaDe(H, f); return `<div><small>${t}</small><b>${z ? esc(z.nombre) : '&nbsp;'}</b><small>${z ? esc(fdl(String(z.en).slice(0, 10))) : ''}</small></div>`; }).join('');
    return `<div class="m-doc aud-mt-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>${esc(h.t.toUpperCase())}</h1><p>${esc(a.entidad)} · período terminado el ${esc(fdl(fin()))} · Referencia de P/T: ${esc(h.ref)}</p></div></header>${cu}<h2>Observaciones</h2><p>${esc(H.obs || '—')}</p><h2>Conclusión</h2><p>${esc(H.conclusion || '—')}</p><div class="aud-mt-dfi aud-cn-dfi">${fir}</div><p class="aud-mt-pie">Auditores & Consultores MONTERROSO</p></div>`;
  }
  async function aPdf(html) {
    if (!window.html2canvas) await A.cargarScript('/app/lib/pdf-salida/html2canvas.min.js');
    if (!(window.jspdf && window.jspdf.jsPDF)) await A.cargarScript('/app/lib/pdf-salida/jspdf.umd.min.js');
    const caja = document.createElement('div'); caja.className = 'aud-mt-fuera'; caja.innerHTML = html; document.body.appendChild(caja);
    try { await Promise.all([...caja.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
      const doc = caja.firstElementChild, top0 = doc.getBoundingClientRect().top, docH = doc.offsetHeight, docW = doc.offsetWidth, marcas = [...new Set([...doc.querySelectorAll('tr, h2, p, li, .aud-mt-dfi')].map(x => Math.round(x.getBoundingClientRect().top - top0)))].sort((x, y) => x - y);
      const cv = await window.html2canvas(doc, { scale: 2, backgroundColor: '#ffffff', logging: false }), pdf = new window.jspdf.jsPDF({ unit: 'in', format: 'letter' }), W = 8.5, Hh = 11, M = 0.5, alto = cv.height * W / cv.width, k = cv.height / docH, p1 = docW * Hh / W, pN = docW * (Hh - 2 * M) / W;
      if (alto <= Hh) pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, W, alto);
      else { const cortes = [0], cap = () => cortes.length === 1 ? p1 - M * docW / W : pN; let ini = 0; while (docH - ini > cap()) { const lim = ini + cap(), x = marcas.filter(m => m > ini + 40 && m <= lim).pop() || Math.floor(lim); cortes.push(x); ini = x; } cortes.push(docH);
        for (let i = 0; i < cortes.length - 1; i++) { const y = Math.round(cortes[i] * k), hh = Math.round((cortes[i + 1] - cortes[i]) * k); if (hh <= 0) continue; const c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = hh; c2.getContext('2d').drawImage(cv, 0, y, cv.width, hh, 0, 0, cv.width, hh); if (i) pdf.addPage('letter'); pdf.addImage(c2.toDataURL('image/jpeg', 0.92), 'JPEG', 0, i ? M : 0, W, hh * W / cv.width); } }
      return pdf.output('blob'); }
    finally { caja.remove(); }
  }
  async function guardarPdf(cn, que) {
    const a = Z.a, h = HOJAS[Z.vista], H = hoja(Z.S, h.k); if (!a.carpeta && !A.DEMO) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    try { const d = new Date(), sello = `${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}`, nombre = que === 'carta' ? `Carta de representacion ${sello}.pdf` : `${h.pdf} ${sello}.pdf`, dir = que === 'carta' ? R4 + '04.4 Carta de representacion' : h.dir;
      const file = new File([await aPdf(que === 'carta' ? htmlCarta(false) : htmlPapel(h.k))], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return; }
      const sub = a.carpeta.v === 2 ? dir : 'Originales', r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
      H[que] = Object.assign({}, r, { en: new Date().toISOString(), por: A.iniciales() });
      if (await enCola()) { A.aviso('Guardado en ' + (sub === 'Originales' ? 'Originales' : sub.split('/').pop()) + ': ' + r.nombre, 8000); quieto(cn, () => dibujar(cn)); }
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
  }
  const FX = () => window.MonterrosoAudFirma;
  async function firmaMod() {
    if (!FX()) { try { await A.cargarScript('/app/auditos-firma.js'); } catch (x) { } for (let i = 0; i < 50 && !FX(); i++) await new Promise(r => setTimeout(r, 100)); }
    if (!FX()) throw new Error('no se pudo cargar la firma electrónica');
    FX().iniciar(A); return FX();
  }
  const textoCarta = () => FX().textoDe(htmlCarta(false, { sinRep: true }));
  const redibFin = cn => { if (cn && cn.isConnected && cn.querySelector('.aud-fn')) quieto(cn, () => dibujar(cn)); };
  function firmaReprHTML(H, ed, lk) {
    const F = FX(), x = H.cartaFirma; if (!F) return '';
    return `<section class="aud-card">${F.seccionHTML({ k: 'repr', titulo: 'Firma del representante legal', quien: 'el representante legal', desc: 'El representante legal lee la carta y la firma con el dedo, el lápiz o el mouse en este equipo (celular, tablet o computadora). Queda la constancia con su nombre, cargo, DPI, fecha, hora y código de integridad (firma electrónica simple, Decreto 47-2008) y el PDF firmado se guarda en 04.4.', firma: x, estado: x ? F.estado(x, textoCarta()) : '', puede: ed && !lk, ed, carpeta: '04.4', nota: lk ? 'La hoja está autorizada: hay que reabrirla para pedir la firma.' : '' })}</section>`;
  }
  function vivoRepr(cn) {
    const F = FX(), sec = cn.querySelector('[data-fir-sec][data-fir-k="repr"]'), H = Z.S && Z.S.finPost; if (!F || !sec || !H || !H.cartaFirma) return;
    F.marcar(sec, F.estado(H.cartaFirma, textoCarta()));
  }
  const selloFin = a => { const d = new Date(); return `${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}`; };
  const pdfRepr = x => htmlCarta(false, { firma: x }) + FX().constanciaHTML({ titulo: 'Carta de representación', entidad: `${Z.a.entidad} · ${Z.a.anio}`, firma: x, auditor: x.por || '', constancia: FX().CONSTANCIA_CARTA });
  async function firmarRepr(cn) {
    const F = await firmaMod(), a = Z.a, H = hoja(Z.S, 'finPost'), R = H.repr, ant = H.cartaFirma;
    if (!R.fecha) R.fecha = H.post.fInforme || new Date().toISOString().slice(0, 10);
    if (htmlCarta(false).includes('aud-fn-ph')) { A.aviso('A la carta le faltan datos (los que salen entre corchetes en la vista previa): llénalos antes de pedir la firma.', 8000); return; }
    clearTimeout(Z.tm); if (!(await enCola())) return;
    const t = textoCarta(), cl = A.cliDe(a.cliente_id) || {};
    const x = await F.pedir({ titulo: 'Firma · carta de representación', documentoHTML: htmlCarta(false), texto: t, remota: true, constancia: F.CONSTANCIA_CARTA, firmante: { nombre: R.repNombre || (ant && ant.nombre) || '', cargo: R.repCargo || (ant && ant.cargo) || 'Representante legal', dpi: (ant && ant.dpi) || cl.representante_dpi || '' } });
    if (!x) return;
    if (!Z.a || Z.a.id !== a.id || textoCarta() !== t) { A.aviso('La carta cambió mientras la persona firmaba: la firma no se guardó. Vuelve a pedirla.', 9000); return; }
    const H2 = hoja(Z.S, 'finPost'), R2 = H2.repr, antes = { f: H2.cartaFirma, h: H2.cartaFirmaAnt, n: R2.repNombre, c: R2.repCargo };
    if (H2.cartaFirma) H2.cartaFirmaAnt = (H2.cartaFirmaAnt || []).concat([Object.assign({}, H2.cartaFirma, { reemplazada: x.fecha })]);
    x.por = (A.S.yo && (A.S.yo.usuario || A.S.yo.nombre)) || A.iniciales(); H2.cartaFirma = x;
    if (!String(R2.repNombre || '').trim()) R2.repNombre = x.nombre; if (!String(R2.repCargo || '').trim()) R2.repCargo = x.cargo;
    if (!(await enCola())) { H2.cartaFirma = antes.f; if (antes.h) H2.cartaFirmaAnt = antes.h; else delete H2.cartaFirmaAnt; R2.repNombre = antes.n; R2.repCargo = antes.c; return; }
    A.aviso(`Firmó ${x.nombre}. Guardando la carta firmada en 04.4…`, 5000);
    redibFin(cn);
    await guardarRepr(cn);
  }
  async function guardarRepr(cn) {
    const F = await firmaMod(), H = hoja(Z.S, 'finPost'), x = H.cartaFirma; if (!x) return;
    if (F.estado(x, textoCarta()) !== 'vigente') { A.aviso('La firma está desactualizada: pide que firme de nuevo antes de guardar el PDF.', 7000); return; }
    try {
      const sub = R4 + '04.4 Carta de representacion', r = await F.guardar({ a: Z.a, sub, nombre: `Carta de representacion firmada ${selloFin(Z.a)}.pdf`, html: pdfRepr(x) }); if (!r) return;
      x.pdf = r;
      if (await enCola()) { if (!r.demo) A.aviso('Carta firmada guardada en ' + (r.dir === sub ? '04.4 Carta de representacion' : 'Originales') + ': ' + r.nombre, 8000); redibFin(cn); }
    } catch (e) { A.aviso('No se pudo guardar la carta firmada: ' + (e.message || e) + '. Puedes usar «Descargar constancia».', 9000); }
  }
  async function bajarRepr() {
    const F = await firmaMod(), x = hoja(Z.S, 'finPost').cartaFirma; if (!x) return;
    if (F.estado(x, textoCarta()) !== 'vigente') { A.aviso('La carta cambió después de firmar: pide que firme de nuevo.', 7000); return; }
    await F.descargar({ nombre: `Carta de representacion firmada ${selloFin(Z.a)}.pdf`, html: pdfRepr(x) });
  }
  async function accRepr(cn, acc, b) {
    if (b.disabled) return; b.disabled = true;
    try {
      const F = await firmaMod(), H = hoja(Z.S, 'finPost'), x = H.cartaFirma, ed = E().puedeEditar(Z.a), L = window.MonterrosoAudLegal;
      if (acc === 'firmar') await firmarRepr(cn);
      else if (acc === 'remota') F.pedirRemota();
      else if (acc === 'guardar') await guardarRepr(cn);
      else if (acc === 'bajar') await bajarRepr();
      else if (acc === 'pdf') { if (x && x.pdf && L) L.verDoc(x.pdf); }
      else if (acc === 'ver' && x) F.verConstancia({ titulo: 'Constancia de firma · carta de representación', firma: x, texto: textoCarta(), constancia: F.CONSTANCIA_CARTA, alDescargar: () => bajarRepr(), alVerPdf: x.pdf && L ? () => L.verDoc(x.pdf) : null, alGuardar: ed ? () => guardarRepr(cn) : null, guardarTxt: x.pdf ? 'Volver a guardar en 04.4' : 'Guardar el PDF firmado en 04.4', alFirmar: ed && !cerrada(H) ? () => firmarRepr(cn) : null });
    } catch (e) { A.aviso('No se pudo: ' + (e.message || e), 8000); }
    finally { if (b.isConnected) b.disabled = false; }
  }
  function iniciar(api) { A = api; }
  return { iniciar, pintar, razOK, postOK, marchaOK, reprOK, _Z: Z };
})();
