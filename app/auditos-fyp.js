window.MonterrosoAudFyp = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, tm: null, cola: null, vista: 'aud-flujo', tab: 'hoja' };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const E = () => window.MonterrosoAudEnc, C = () => window.MonterrosoAudCifras, CEN = () => window.MonterrosoAudCen;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { if (typeof v === 'number') return v; const f = C() && C().numF; const n = f ? f(v) : Number(String(v || '').replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const fmt = n => (Math.round((Number(n) || 0) * 100) / 100).toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const FIRMAS = [['elaboro', 'Elaboró'], ['reviso', 'Revisó'], ['autorizo', 'Autorizó']];
  const DIR = '03 Ejecucion y papeles de trabajo/03.0 Centralizadora y balanza';
  const HOJAS = { 'aud-flujo': { k: 'flujo', t: 'Flujo de efectivo', ref: 'FE', pdf: 'Flujo de efectivo' }, 'aud-patrimonio': { k: 'ecp', t: 'Cambios en el patrimonio', ref: 'CP', pdf: 'Cambios en el patrimonio' } };
  const FL_CLS = [['efe', 'Efectivo'], ['cli', 'Operación · clientes'], ['pro', 'Operación · proveedores'], ['otr', 'Operación · otros'], ['inv', 'Inversión'], ['fin', 'Financiación'], ['nc', 'No se clasifica'], ['util', 'Utilidad del ejercicio']];
  const RE_UTIL = /(utilidad|perdida|resultado)(es)?( \(perdida\))? del (ejercicio|periodo)|ejercicio (actual|corriente)/;
  const firmaDe = (c, k) => { const f = c && c.firmas && c.firmas[k]; if (!f) return null; if (f.nombre) return f; return { nombre: 'Firmado en AuditOS', en: f.f || '', deAuditOS: true }; };
  const cerrada = c => !!firmaDe(c, 'autorizo');
  const cli = () => Z.a && A.cliDe(Z.a.cliente_id);
  const yoMail = () => String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
  const fin = () => Z.a.anio + '-12-31';

  function hoja(S, k) {
    if (k === 'flujo') { S.flujo = S.flujo || {}; S.flujo.cls = S.flujo.cls || {}; S.flujo.ant = S.flujo.ant || {}; }
    if (k === 'ecp') { S.ecp = S.ecp || { cols: [], filas: [] }; S.ecp.filas = S.ecp.filas || []; }
    const H = S[k]; H.firmas = H.firmas || {}; return H;
  }
  function cifras(S) {
    const X = CEN() ? CEN().cuentas(S) : []; if (!X.length) return null;
    const t = (ls, f) => r2(X.filter(y => ls.includes(y.letra)).reduce((s, y) => s + y[f], 0));
    return { X, res: r2(t(['10'], 'aud') - t(['20'], 'aud') - t(['30'], 'aud')), resC: r2(t(['10'], 'conta') - t(['20'], 'conta') - t(['30'], 'conta')) };
  }
  function sug(y) {
    const n = nrm(y.nom), l = y.letra;
    if (l === 'A') return /cobrar|anticipo/.test(n) ? 'otr' : 'efe';
    if (/deprecia|amortiza/.test(n)) return 'nc';
    if (l === 'C') return /cliente|cuentas por cobrar|documentos por cobrar/.test(n) ? 'cli' : 'otr';
    if (l === 'B' || l === 'E') return 'inv';
    if (l === 'F') return /intangible|marca|licencia|software|derecho/.test(n) ? 'inv' : 'otr';
    if (l === 'AA') return /proveedor/.test(n) || /^cuentas por pagar$/.test(n.trim()) ? 'pro' : 'otr';
    if (l === 'BB') return 'fin';
    if (l === 'EE') return RE_UTIL.test(n) ? 'util' : 'fin';
    return 'otr';
  }
  function flCalc(S) {
    const K = cifras(S); if (!K) return null; const F = hoja(S, 'flujo'), R = [];
    K.X.filter(y => y.k >= 1 && y.k <= 3).forEach(y => { const sg = y.k === 1 ? 1 : -1, act = r2(sg * y.conta), adj = r2(sg * y.aj), aj = r2(sg * y.aud), ant = r2(num(F.ant[y.cod])), tipo = F.cls[y.cod] || sug(y);
      R.push({ cod: y.cod, cta: y.nom, letra: y.letra, act, d: adj > 0 ? adj : 0, h: adj < 0 ? -adj : 0, aj, ant, tipo, sug: !F.cls[y.cod] }); });
    let u = R.find(f => f.tipo === 'util');
    if (u) { const nu = r2(-K.res), df = r2(nu - u.act); u.d = df > 0 ? df : 0; u.h = df < 0 ? -df : 0; u.aj = nu; if (Math.abs(u.ant) >= 0.005) { const T = R.find(f => f.letra === 'EE' && f.tipo !== 'util' && /acumulad|anteriores|superavit|resultados de/.test(nrm(f.cta))) || R.find(f => f.letra === 'EE' && f.tipo !== 'util'); if (T) { T.ant = r2(T.ant + u.ant); T.trasp = u.ant; u.ant = 0; } } }
    else { const df = r2(K.resC - K.res); u = { cod: '', cta: 'Utilidad (pérdida) del ejercicio', letra: 'EE', act: r2(-K.resC), d: df > 0 ? df : 0, h: df < 0 ? -df : 0, aj: r2(-K.res), ant: 0, tipo: 'util', sug: false, auto: true }; R.push(u); }
    R.forEach(f => { f.ad = r2(f.aj - f.ant); f.ef = r2(-f.ad); });
    const Sm = k => r2(R.reduce((s, f) => s + f[k], 0)), col = t => r2(R.filter(f => f.tipo === t).reduce((s, f) => s + f.ef, 0)), efe = R.filter(f => f.tipo === 'efe');
    const c = { cli: col('cli'), pro: col('pro'), otr: col('otr'), util: col('util'), inv: col('inv'), fin: col('fin'), nc: col('nc') }, op = r2(c.cli + c.pro + c.otr + c.util + c.nc);
    const D = { R, sum: { act: Sm('act'), d: Sm('d'), h: Sm('h'), aj: Sm('aj'), ant: Sm('ant'), ad: Sm('ad'), ef: Sm('ef') }, c, op, neto: r2(op + c.inv + c.fin), efIni: r2(efe.reduce((s, f) => s + f.ant, 0)), efFin: r2(efe.reduce((s, f) => s + f.aj, 0)), efVar: r2(efe.reduce((s, f) => s + f.ad, 0)), sinAnt: !R.some(f => Math.abs(f.ant) >= 0.005), nSug: R.filter(f => f.sug && !f.auto).length };
    const ok = x => Math.abs(x) < 0.01;
    D.checks = [['Aumento neto contra la variación de caja y bancos', D.neto, D.efVar], ['Efectivo al final contra caja y bancos', r2(D.efIni + D.neto), D.efFin], ['Saldos auditados (el balance auditado cuadra)', D.sum.aj, 0], ['Balance anterior cuadra', D.sum.ant, 0], ['Ajustes y reclasificaciones: debe contra haber', D.sum.d, D.sum.h]].map(([n, a, b]) => ({ n, a, b, dif: r2(a - b), ok: ok(a - b) }));
    return D;
  }
  const ajEE = S => { const o = {}; (S.partidas || []).filter(p => p.estado !== 'rechazada').forEach(p => (p.lineas || []).forEach(l => { const k = String(l.cuenta || ''); if (k) o[k] = r2((o[k] || 0) + num(l.haber) - num(l.debe)); })); return o; };
  function ecpCalc(S) {
    const K = cifras(S); if (!K) return null; const H = hoja(S, 'ecp'), EE = K.X.filter(y => y.letra === 'EE'), hayU = EE.some(y => RE_UTIL.test(nrm(y.nom)));
    const uCod = hayU ? EE.find(y => RE_UTIL.test(nrm(y.nom))).cod : '_res', cols = EE.map(y => ({ id: y.cod, n: y.nom, aud: r2(y.aud + (y.cod === uCod ? K.res : 0)) })).concat(hayU ? [] : [{ id: '_res', n: 'Resultado del ejercicio', aud: K.res }]);
    const aj = ajEE(S), ajRow = { id: '_aj', n: 'Ajustes y reclasificaciones de auditoría', t: 'mov', auto: 'aj', v: {} }; cols.forEach(c => { if (aj[c.id]) ajRow.v[c.id] = aj[c.id]; });
    const uRow = { id: '_util', n: 'Utilidad (pérdida) neta del ejercicio según auditoría', t: 'mov', auto: 'util', v: { [uCod]: K.res } };
    const filas = H.filas.concat(Object.keys(ajRow.v).length ? [ajRow] : []).concat(Math.abs(num(uRow.v[uCod])) >= 0.005 ? [uRow] : []);
    const finC = {}; cols.forEach(c => { finC[c.id] = r2(filas.reduce((s, f) => s + num((f.v || {})[c.id]), 0)); });
    const tot = r2(Object.values(finC).reduce((a, b) => a + b, 0)), bal = r2(cols.reduce((s, c) => s + c.aud, 0));
    return { cols, filas, finC, tot, bal, dif: r2(tot - bal), hayU };
  }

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
    Z.vista = HOJAS[id] ? id : 'aud-flujo'; const T = HOJAS[Z.vista].t;
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">03</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre «Mis auditorías» para escoger la auditoría que vas a trabajar">Ir a Mis auditorías</button></div></section></div>`; return; }
    dibujar(cn);
  }
  const kpi = (l, v, s, cls) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b class="${cls || ''}">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  const fila = (t, v, o) => { o = o || {}; return `<div class="aud-im-f${o.b ? ' b' : ''}${o.s ? ' s' : ''}"><span>${t}</span><span class="n ${o.cls || ''}">${v == null ? '—' : fmt(v)}</span></div>`; };
  const celda = (t, v, cls) => `<span class="n ${cls || ''}" data-t="${t}">${v == null ? '—' : fmt(v)}</span>`;
  const callout = (n, t) => `<p class="aud-im-c ${n === 'alto' ? 'mal' : n === 'medio' ? 'av' : n === 'ok' ? 'ok' : ''}">${String(t).replace(/Q (?=-?\d)/g, 'Q ')}</p>`;

  function dibujar(cn) {
    const h = HOJAS[Z.vista], S = Z.S, H = hoja(S, h.k), ed = E().puedeEditar(Z.a), lk = cerrada(H), dis = !ed || lk ? 'disabled' : '', sinB = !(S.balanza && (S.balanza.rows || []).length);
    const cuerpo = sinB ? `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">03 · ${esc(Z.a.entidad)} ${esc(Z.a.anio)}</span><h2>Todavía no hay balanza</h2><p>${h.k === 'flujo' ? 'El flujo de efectivo' : 'Los cambios en el patrimonio'} salen de la centralizadora: trae o importa la balanza.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-balanza" title="Abre Balanza y estados para traer o importar la balanza">Ir a Balanza y estados</button></div></section>` : h.k === 'flujo' ? htmlFlujo(S, H, ed, lk, dis) : htmlEcp(S, H, ed, lk, dis);
    cn.innerHTML = A.encabezado('AuditOS', h.t) + `<div class="aud-app aud-im aud-fp">${cuerpo}${sinB ? '' : cierre(H, h, ed, lk, dis)}${ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
  }
  function cierre(H, h, ed, lk, dis) {
    const yo = yoMail(), firmas = FIRMAS.map(([f, t]) => { const z = firmaDe(H, f); return `<div class="aud-mt-fi"><span class="aud-eti">${t}</span>${z ? `<b>${esc(z.nombre)}</b><small>${esc(fdl(String(z.en).slice(0, 10)))}</small>${ed && !z.deAuditOS && z.email === yo && (f === 'autorizo' || !lk) ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fp-quitar="${f}" title="Quita tu firma de «${t}»">Quitar mi firma</button>` : ''}` : ed && !lk ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fp-firmar="${f}" title="${f === 'autorizo' ? 'Autoriza la hoja y la cierra; pide confirmar' : 'Firma como quien ' + t.toLowerCase() + ' esta hoja'}">Firmar</button>` : '<small>Sin firmar</small>'}</div>`; }).join('');
    return `<section class="aud-card"><div class="aud-cn-meta"><label class="erp-campo aud-cn-ancho"><span>Observaciones</span><textarea rows="3" data-fp-f="${h.k}.obs" ${dis}>${esc(H.obs || '')}</textarea></label><label class="erp-campo aud-cn-ancho"><span>Conclusión</span><textarea rows="3" data-fp-f="${h.k}.conclusion" ${dis}>${esc(H.conclusion || '')}</textarea></label></div></section>
      <section class="aud-card"><h3>Firmas</h3><div class="aud-mt-fs">${firmas}</div>${lk && window.MonterrosoAuditos.jefe() ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fp-reabrir title="Quita la firma de autorización para volver a editar la hoja; pide confirmar">Reabrir (quita la autorización)</button></div>' : ''}</section>
      <details class="aud-card aud-mas"><summary><b>Más</b><small>La hoja en PDF${H.papel ? ' (guardada el ' + esc(fdl(String(H.papel.en).slice(0, 10))) + ')' : ''}${h.k === 'flujo' ? ' · año anterior de Excel' : ''}</small></summary><div class="aud-acc">${ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fp-pdf title="${H.papel ? 'Vuelve a armar' : 'Arma'} la hoja en PDF y la guarda en la carpeta de la auditoría">${H.papel ? 'Volver a guardar' : 'Guardar'} la hoja (PDF)</button>` : ''}${H.papel ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fp-ver title="Abre el PDF de la hoja que ya se guardó">Ver el PDF</button>' : ''}${h.k === 'flujo' && ed && !lk ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fp-xls title="Lee los saldos del año anterior de un archivo de Excel, CSV o PDF">Importar el año anterior de Excel</button>' : ''}</div></details>`;
  }

  function htmlFlujo(S, F, ed, lk, dis) {
    const D = flCalc(S), malos = D.checks.filter(k => !k.ok).length, T = Z.tab, y = Z.a.anio;
    const tabs = `<div class="aud-fp-tabs" role="tablist">${[['hoja', 'Hoja de trabajo'], ['efe', 'Estado de flujo de efectivo'], ['chk', 'Comprobaciones']].map(([k, t]) => `<button type="button" role="tab" aria-selected="${T === k}" class="m-btn m-btn-sm ${T === k ? 'm-btn-primario' : 'm-btn-secundario'}" data-fp-tab="${k}" title="${k === 'hoja' ? 'Muestra la hoja de trabajo con la clasificación de cada cuenta' : k === 'efe' ? 'Muestra el estado de flujo de efectivo ya armado' : 'Muestra las comprobaciones de que el flujo cuadra'}">${t}</button>`).join('')}</div>`;
    const fuente = F.antFuente ? `Año anterior: ${F.antFuente === 'erp' ? 'apertura del ERP' + (F.antFecha ? ' del ' + esc(fdl(F.antFecha)) : '') : F.antFuente === 'archivo' ? 'archivo «' + esc(F.antNombre || '') + '»' : 'escrito a mano'}.${F.antFecha && F.antFecha.slice(5) !== '01-01' ? ' <b>La apertura no es del 1 de enero: revisa los saldos del año anterior.</b>' : ''}` : 'Sin saldos del año anterior todavía.';
    let body = '';
    if (T === 'hoja') body = `<section class="aud-card"><h3>Hoja de trabajo</h3><p class="m-texto-suave">Cifras con signo de débito: activos en positivo, pasivos y patrimonio en negativo. La clasificación sugerida sale marcada; cámbiala si no corresponde.</p><div class="aud-fp-ws"><div class="aud-fp-w aud-im-mh"><b>Cuenta</b><span class="n">Balance del cliente</span><span class="n">Ajustes</span><span class="n">Auditado</span><span>Año anterior</span><span class="n">Aumento o disminución</span><span class="n">Efecto en efectivo</span><span>Clasificación</span></div>${D.R.map(f => `<div class="aud-fp-w ${f.sug && !f.auto ? 'sug' : ''}"><b>${f.cod ? `<small>${esc(f.cod)} · ${esc(f.letra)}</small>` : ''}${esc(f.cta)}${f.trasp ? `<small>Incluye ${Q(f.trasp)} de la utilidad del año anterior</small>` : ''}</b>${celda('Balance del cliente', f.act)}${celda('Ajustes', r2(f.d - f.h))}${celda('Auditado', f.aj)}${f.auto || f.tipo === 'util' ? celda('Año anterior', f.ant) : `<label class="erp-campo"><span>Año anterior</span><input inputmode="decimal" data-fp-ant="${esc(f.cod)}" value="${F.ant[f.cod] == null || F.ant[f.cod] === '' ? '' : esc(F.ant[f.cod])}" placeholder="0.00" ${dis}></label>`}${celda('Aumento o disminución', f.ad)}${celda('Efecto en efectivo', f.ef)}${f.auto ? '<span class="m-texto-suave">Utilidad del ejercicio</span>' : `<label class="erp-campo"><span>Clasificación${f.sug ? ' (sugerida)' : ''}</span><select data-fp-cls="${esc(f.cod)}" ${dis}>${FL_CLS.map(([k, t]) => `<option value="${k}" ${f.tipo === k ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`}</div>`).join('')}<div class="aud-fp-w aud-fp-wt"><b>Sumas</b>${celda('Balance del cliente', D.sum.act)}${celda('Ajustes', r2(D.sum.d - D.sum.h))}${celda('Auditado', D.sum.aj)}${celda('Año anterior', D.sum.ant)}${celda('Aumento o disminución', D.sum.ad)}${celda('Efecto en efectivo', D.sum.ef)}<span></span></div></div>${D.nSug && ed && !lk ? `<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fp-conf title="Deja como definitivas las ${D.nSug} clasificaciones sugeridas">Confirmar las ${D.nSug} clasificaciones sugeridas</button></div>` : ''}</section>`;
    if (T === 'efe') { const L = t => D.R.filter(f => f.tipo === t), lin = f => fila(esc((f.ad > 0 ? (f.letra && ['A', 'B', 'C', 'D', 'E', 'F'].includes(f.letra) ? 'Aumento en ' : 'Disminución en ') : (['A', 'B', 'C', 'D', 'E', 'F'].includes(f.letra) ? 'Disminución en ' : 'Aumento en ')) + f.cta.toLowerCase()), f.ef, { s: 1 }), T2 = ls => r2(ls.reduce((s, f) => s + f.ef, 0)), cam = L('cli').concat(L('pro'), L('otr')).filter(f => Math.abs(f.ef) >= 0.005), dep = L('nc').filter(f => Math.abs(f.ef) >= 0.005), inv = L('inv').filter(f => Math.abs(f.ef) >= 0.005), fi = L('fin').filter(f => Math.abs(f.ef) >= 0.005);
      body = `<section class="aud-card"><h3>Estado de flujo de efectivo · método indirecto</h3><p class="m-texto-suave">${esc(Z.a.entidad)} · por el año terminado el ${esc(fdl(fin()))} · cifras en quetzales</p><div class="aud-im-tb"><h4>Actividades de operación</h4>${fila('Utilidad (pérdida) neta del ejercicio', D.c.util)}${dep.length ? dep.map(f => fila(esc(f.cta.replace(/depreciaci[oó]n acumulada/i, 'Depreciación').replace(/amortizaci[oó]n acumulada/i, 'Amortización')), f.ef, { s: 1 })).join('') : ''}${cam.map(lin).join('')}${fila('Efectivo neto en actividades de operación', D.op, { b: 1 })}<h4>Actividades de inversión</h4>${inv.map(lin).join('')}${fila('Efectivo neto en actividades de inversión', T2(L('inv')), { b: 1 })}<h4>Actividades de financiación</h4>${fi.map(lin).join('')}${fila('Efectivo neto en actividades de financiación', T2(L('fin')), { b: 1 })}${fila('Aumento (disminución) neto del efectivo', D.neto, { b: 1 })}${fila('Efectivo al inicio del año', D.efIni)}${fila('Efectivo al final del año', r2(D.efIni + D.neto), { b: 1 })}</div></section>`; }
    if (T === 'chk') body = `<section class="aud-card"><h3>Comprobaciones</h3><div class="aud-fp-ks"><div class="aud-fp-k aud-im-mh"><b>Comprobación</b><span class="n">Sumatoria</span><span class="n">Comparativa</span><span class="n">Diferencia</span></div>${D.checks.map(k => `<div class="aud-fp-k"><b>${esc(k.n)}</b>${celda('Sumatoria', k.a)}${celda('Comparativa', k.b)}<span class="n ${k.ok ? 'aud-ce-ok' : 'aud-ce-mal'}" data-t="Diferencia">${k.ok ? '✓' : fmt(k.dif)}</span></div>`).join('')}</div></section>`;
    return `<section class="aud-card"><h3>Flujo de efectivo</h3><p class="m-texto-suave">Método indirecto con la hoja de trabajo de la firma: balance del cliente, ajustes de auditoría, saldos auditados y del año anterior; cada cuenta se clasifica por actividad.</p>
        <div class="aud-acc">${ed && !lk ? `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-fp-erp title="${F.antFuente === 'erp' ? 'Vuelve a traer' : 'Trae'} los saldos del año anterior de la partida de apertura del ERP">${F.antFuente === 'erp' ? 'Actualizar' : 'Traer'} el año anterior del ERP</button>` : ''}</div><p class="m-texto-suave">${fuente}</p>
        <div class="aud-im-chs">${malos ? `<span class="aud-im-ch mal">${malos} ${malos === 1 ? 'comprobación no cuadra' : 'comprobaciones no cuadran'}</span>` : '<span class="aud-im-ch ok">Las comprobaciones cuadran</span>'}${D.nSug ? `<span class="aud-im-ch av">${D.nSug} clasificaciones sugeridas por revisar</span>` : ''}${D.sinAnt ? '<span class="aud-im-ch mal">Falta el año anterior: sin él, todo el saldo sale como aumento</span>' : ''}</div></section>
      <div class="aud-kpis">${kpi('Operación', Q(D.op), 'Clientes, proveedores, otros y no monetarias')}${kpi('Inversión', Q(D.c.inv), '')}${kpi('Financiación', Q(D.c.fin), '')}${kpi('Aumento neto del efectivo', Q(D.neto), 'Caja y bancos: ' + Q(D.efVar), Math.abs(D.neto - D.efVar) < 0.01 ? 'aud-ce-ok' : 'aud-ce-mal')}</div>
      ${tabs}${body}`;
  }

  function htmlEcp(S, H, ed, lk, dis) {
    const X = ecpCalc(S), C0 = X.cols, ok = Math.abs(X.dif) < 0.01;
    const row = f => { const tot = r2(C0.reduce((s, c) => s + num((f.v || {})[c.id]), 0)), i = H.filas.indexOf(f), mano = f.fuente === 'mano' && i >= 0 && ed && !lk;
      return `<div class="aud-fp-e ${f.t === 'ini' ? 'b' : ''}"><b>${mano ? `<label class="erp-campo"><span class="sr-only">Concepto</span><input data-fp-en="${i}" value="${esc(f.n || '')}" placeholder="Concepto del movimiento"></label>` : esc(f.n)}${f.auto === 'aj' ? '<small>De la centralizadora (propuestos y aprobados)</small>' : f.auto === 'util' ? '<small>Resultado según auditoría</small>' : f.fuente === 'erp' && f.t !== 'ini' ? '<small>De las partidas del ERP</small>' : ''}</b>${C0.map(c => mano ? `<label class="erp-campo"><span>${esc(c.n)}</span><input inputmode="decimal" data-fp-ev="${i}|${esc(c.id)}" value="${(f.v || {})[c.id] == null || (f.v || {})[c.id] === '' ? '' : esc(f.v[c.id])}" placeholder="0.00"></label>` : celda(c.n, num((f.v || {})[c.id]))).join('')}${celda('Total', tot)}${mano ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fp-edel="${i}" title="Quita este movimiento escrito a mano">Quitar</button>` : '<span></span>'}</div>`; };
    const cab = `<div class="aud-fp-e aud-im-mh"><b>Descripción</b>${C0.map(c => `<span class="n">${esc(c.n)}</span>`).join('')}<span class="n">Total</span><span></span></div>`, gc = `--fp-cols:${C0.length + 1}`;
    return `<section class="aud-card"><h3>Estado de cambios en el patrimonio</h3><p class="m-texto-suave">Columnas: las cuentas de patrimonio de la balanza. Filas: el saldo al inicio (apertura del ERP), los movimientos de las partidas del ERP en esas cuentas, los ajustes de auditoría y la utilidad del año según auditoría. El saldo final se compara con el balance auditado.</p>
        <div class="aud-acc">${ed && !lk ? `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-fp-erp title="${H.erp ? 'Vuelve a traer' : 'Trae'} del ERP los saldos de apertura y los movimientos del año en las cuentas de patrimonio">${H.erp ? 'Actualizar' : 'Traer'} del ERP</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fp-eadd title="Agrega un movimiento en blanco para escribirlo a mano">＋ Movimiento a mano</button>` : ''}</div>${H.erp ? `<p class="m-texto-suave">Del ERP el ${esc(fdl(String(H.erp.en).slice(0, 10)))}${H.erp.ap ? ' · apertura del ' + esc(fdl(H.erp.ap)) : ' · sin partida de apertura'}.</p>` : ''}
        ${H.filas.length || X.filas.length ? callout(ok ? 'ok' : 'alto', `Saldo final en esta matriz: <b>${Q(X.tot)}</b>. Patrimonio según el balance auditado (con el resultado del año): <b>${Q(X.bal)}</b>. ${ok ? 'Coinciden.' : 'Diferencia de <b>' + Q(X.dif) + '</b>: revisa el saldo inicial, la distribución de utilidades o la reserva.'}`) : ''}</section>
      <section class="aud-card"><h3>Matriz</h3><div class="aud-fp-es" style="${gc}">${cab}${X.filas.map(row).join('') || '<p class="m-texto-suave">Sin filas: tráelas del ERP o agrega movimientos a mano.</p>'}<div class="aud-fp-e b"><b>Saldos al final del año</b>${C0.map(c => celda(c.n, X.finC[c.id])).join('')}${celda('Total', X.tot)}<span></span></div><div class="aud-fp-e s"><b>Según el balance auditado</b>${C0.map(c => celda(c.n, c.aud)).join('')}${celda('Total', X.bal)}<span></span></div><div class="aud-fp-e s"><b>Diferencia</b>${C0.map(c => celda(c.n, r2(X.finC[c.id] - c.aud), Math.abs(X.finC[c.id] - c.aud) >= 0.01 ? 'aud-ce-mal' : '')).join('')}${celda('Total', X.dif, ok ? '' : 'aud-ce-mal')}<span></span></div></div></section>`;
  }

  function poner(S, ruta, v) { const p = ruta.split('.'); let o = S; for (let i = 0; i < p.length - 1; i++) { const k = /^\d+$/.test(p[i]) ? +p[i] : p[i]; if (o[k] == null) o[k] = {}; o = o[k]; } o[p[p.length - 1]] = v; }
  async function traerERP() {
    const S = Z.S, k = HOJAS[Z.vista].k, c = cli(); if (!c) throw new Error('esta auditoría no está ligada a un cliente del ERP'); if (!A.partidasERP) throw new Error('falta la conexión con la contabilidad');
    const P = await A.partidasERP(c, Z.a.anio); if (!P || !P.n) throw new Error('el ERP no tiene partidas de este año: importa el año anterior de Excel o escríbelo');
    const ap = P.partidas.filter(p => p.ap), ini = {}; ap.forEach(p => p.L.forEach(([cta, d, h]) => { ini[cta] = r2((ini[cta] || 0) + d - h); }));
    const fAp = ap.length ? ap.map(p => p.f).sort()[0] : null;
    if (k === 'flujo') { const F = hoja(S, 'flujo'); if (!ap.length) throw new Error('el ERP no tiene partida de apertura este año: importa el año anterior de Excel o escríbelo'); F.ant = {}; Object.entries(ini).forEach(([cta, v]) => { if (/^[123]/.test(cta)) F.ant[cta] = v; }); F.antFuente = 'erp'; F.antFecha = fAp; F.antNombre = ''; return; }
    const H = hoja(S, 'ecp'), K = cifras(S), EE = new Set(K.X.filter(y => y.letra === 'EE').map(y => y.cod)), mano = H.filas.filter(f => f.fuente === 'mano');
    const iniRow = { id: '_ini', n: 'Saldos al inicio del año', t: 'ini', fuente: 'erp', v: {} }; EE.forEach(cta => { if (ini[cta]) iniRow.v[cta] = r2(-ini[cta]); });
    const g = new Map(); P.partidas.filter(p => !p.ap).forEach(p => { const L = p.L.filter(([cta]) => EE.has(cta)); if (!L.length) return; const key = nrm(p.c).replace(/\d{1,2}\/\d{1,2}\/\d{2,4}|\b(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)\b|\b20\d\d\b/g, '').replace(/\s+/g, ' ').trim() || 'movimientos'; const o = g.get(key) || { id: 'e' + g.size, n: p.c || 'Movimiento', t: 'mov', fuente: 'erp', v: {} }; L.forEach(([cta, d, h]) => { o.v[cta] = r2((o.v[cta] || 0) + h - d); }); g.set(key, o); });
    H.filas = [iniRow].concat([...g.values()], mano); H.erp = { en: new Date().toISOString(), por: A.iniciales(), ap: fAp };
  }
  async function deArchivo(f) {
    const rows = await C().leerTablaArchivo(f), Hd = C().hdrMap(rows, { cod: /^cod|codigo|^no\.? de cuenta|numero de cuenta/, deb: /debe|deudor|cargo/, hab: /haber|acreedor|abono/, sal: /saldo|final|anterior|monto/ });
    if (!Hd || Hd.c.cod === undefined || (Hd.c.sal === undefined && Hd.c.deb === undefined)) throw new Error('no encontré las columnas de código y saldo');
    const F = hoja(Z.S, 'flujo'), K = cifras(Z.S), clase = cod => +String(cod).replace(/\D/g, '').charAt(0) || 0, ant = {}; let n = 0;
    rows.slice(Hd.hi + 1).forEach(r => { const cod = String(r[Hd.c.cod] == null ? '' : r[Hd.c.cod]).trim(); if (!cod || !/^[123]/.test(cod.replace(/\D/g, ''))) return; let v; if (Hd.c.deb !== undefined || Hd.c.hab !== undefined) v = r2(num(r[Hd.c.deb]) - num(r[Hd.c.hab])); else { const s = num(r[Hd.c.sal]); v = clase(cod) === 1 ? s : -s; } if (!v) return; ant[cod] = r2((ant[cod] || 0) + v); n++; });
    if (!n) throw new Error('no salió ninguna cuenta de balance con saldo');
    const conocidas = new Set(K ? K.X.map(y => y.cod) : []); F.ant = ant; F.antFuente = 'archivo'; F.antNombre = f.name; F.antFecha = null; return { n, fuera: Object.keys(ant).filter(c => !conocidas.has(c)).length };
  }
  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-fp'), redib = () => quieto(cn, () => dibujar(cn)), S = Z.S, h = HOJAS[Z.vista], H = hoja(S, h.k);
    raiz.addEventListener('input', ev => { const t = ev.target, d = t.dataset;
      if (d.fpF !== undefined) { poner(S, d.fpF, t.value); despues(); return; }
      if (d.fpAnt !== undefined) { H.ant[d.fpAnt] = t.value.trim(); if (!H.antFuente) H.antFuente = 'mano'; despues(); return; }
      if (d.fpEn !== undefined) { H.filas[+d.fpEn].n = t.value; despues(); return; }
      if (d.fpEv !== undefined) { const [i, c] = d.fpEv.split('|'); H.filas[+i].v = H.filas[+i].v || {}; H.filas[+i].v[c] = t.value.trim(); despues(); } });
    raiz.addEventListener('change', async ev => { const t = ev.target, d = t.dataset;
      if (d.fpCls !== undefined) { H.cls[d.fpCls] = t.value; if (await enCola()) redib(); return; }
      if (d.fpAnt !== undefined || d.fpEv !== undefined) { clearTimeout(Z.tm); if (await enCola()) redib(); return; }
      if (d.fpF !== undefined) { clearTimeout(Z.tm); await enCola(); } });
    raiz.addEventListener('click', async ev => {
      const b = ev.target.closest('button'); if (!b || !raiz.contains(b)) return; const ds = b.dataset;
      if (ds.fpTab) { Z.tab = ds.fpTab; redib(); return; }
      if ('fpErp' in ds) { b.disabled = true; try { await traerERP(); if (await enCola()) { A.aviso(h.k === 'flujo' ? 'Saldos del año anterior traídos de la apertura del ERP.' : 'Patrimonio traído del ERP.'); redib(); } } catch (x) { A.aviso('No se pudo traer del ERP: ' + (x.message || x), 9000); } if (b.isConnected) b.disabled = false; return; }
      if ('fpConf' in ds) { flCalc(S).R.filter(f => f.sug && !f.auto).forEach(f => { H.cls[f.cod] = f.tipo; }); if (await enCola()) { A.aviso('Clasificaciones confirmadas.'); redib(); } return; }
      if ('fpXls' in ds) { const i = document.createElement('input'); i.type = 'file'; i.accept = '.xlsx,.xls,.ods,.csv,.txt,.pdf'; i.onchange = async () => { const f = i.files[0]; if (!f) return; try { const r = await deArchivo(f); if (await enCola()) { A.aviso(`${r.n} saldos del año anterior leídos de «${f.name}»${r.fuera ? `; ${r.fuera} no están en la balanza de este año` : ''}.`, 8000); Z.tab = 'hoja'; redib(); } } catch (er) { A.aviso('No se pudo leer el archivo: ' + (er.message || er), 9000); } }; i.click(); return; }
      if ('fpEadd' in ds) { H.filas.push({ id: 'm' + Date.now().toString(36), n: '', t: 'mov', fuente: 'mano', v: {} }); if (await enCola()) redib(); return; }
      if (ds.fpEdel !== undefined) { H.filas.splice(+ds.fpEdel, 1); if (await enCola()) redib(); return; }
      if (ds.fpFirmar) { const f = ds.fpFirmar, go = async () => { H.firmas[f] = { nombre: (A.S.yo && A.S.yo.usuario) || A.iniciales(), email: yoMail(), en: new Date().toISOString() }; if (await enCola()) { A.aviso(f === 'autorizo' ? 'Autorizada: queda cerrada.' : 'Firmado.'); redib(); } }; if (f === 'autorizo') A.confirmar('¿Autorizar la hoja?', 'Queda cerrada hasta que Administración la reabra.', 'Autorizar', go); else go(); return; }
      if (ds.fpQuitar) { delete H.firmas[ds.fpQuitar]; if (await enCola()) redib(); return; }
      if ('fpReabrir' in ds) { A.confirmar('¿Reabrir la hoja?', 'Se quita la firma de autorización. Queda en el historial.', 'Reabrir', async () => { delete H.firmas.autorizo; if (await enCola()) redib(); }); return; }
      if ('fpPdf' in ds) { b.disabled = true; await guardarPapel(cn); if (b.isConnected) b.disabled = false; return; }
      if ('fpVer' in ds) { if (H.papel && window.MonterrosoAudLegal) window.MonterrosoAudLegal.verDoc(H.papel); }
    });
  }

  const corto = a => { const cl = A.cliDe(a.cliente_id), s = (cl && (cl.nombre_simplificado || A.nombreCli(cl))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); return (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); };
  function htmlPapel() {
    const a = Z.a, h = HOJAS[Z.vista], S = Z.S, H = hoja(S, h.k); let cu = '';
    if (h.k === 'flujo') { const D = flCalc(S), Cl = Object.fromEntries(FL_CLS); cu = `<h2>Hoja de trabajo</h2><table><thead><tr><th>Cuenta</th><th class="n" style="width:70px">Cliente</th><th class="n" style="width:62px">Ajustes</th><th class="n" style="width:70px">Auditado</th><th class="n" style="width:70px">Anterior</th><th class="n" style="width:70px">Efecto</th><th style="width:78px">Clasificación</th></tr></thead><tbody>${D.R.map(f => `<tr><td>${f.cod ? esc(f.cod) + ' ' : ''}${esc(f.cta)}</td><td class="n">${fmt(f.act)}</td><td class="n">${fmt(r2(f.d - f.h))}</td><td class="n">${fmt(f.aj)}</td><td class="n">${fmt(f.ant)}</td><td class="n">${fmt(f.ef)}</td><td>${esc(Cl[f.tipo] || '')}</td></tr>`).join('')}<tr><td><b>Sumas</b></td><td class="n"><b>${fmt(D.sum.act)}</b></td><td class="n"><b>${fmt(r2(D.sum.d - D.sum.h))}</b></td><td class="n"><b>${fmt(D.sum.aj)}</b></td><td class="n"><b>${fmt(D.sum.ant)}</b></td><td class="n"><b>${fmt(D.sum.ef)}</b></td><td></td></tr></tbody></table>
      <h2>Estado de flujo de efectivo</h2><table><tbody><tr><td>Utilidad (pérdida) neta</td><td class="n">${fmt(D.c.util)}</td></tr><tr><td>Partidas que no son efectivo</td><td class="n">${fmt(D.c.nc)}</td></tr><tr><td>Clientes</td><td class="n">${fmt(D.c.cli)}</td></tr><tr><td>Proveedores</td><td class="n">${fmt(D.c.pro)}</td></tr><tr><td>Otros de operación</td><td class="n">${fmt(D.c.otr)}</td></tr><tr><td><b>Actividades de operación</b></td><td class="n"><b>${fmt(D.op)}</b></td></tr><tr><td><b>Actividades de inversión</b></td><td class="n"><b>${fmt(D.c.inv)}</b></td></tr><tr><td><b>Actividades de financiación</b></td><td class="n"><b>${fmt(D.c.fin)}</b></td></tr><tr><td><b>Aumento (disminución) neto</b></td><td class="n"><b>${fmt(D.neto)}</b></td></tr><tr><td>Efectivo al inicio</td><td class="n">${fmt(D.efIni)}</td></tr><tr><td><b>Efectivo al final</b></td><td class="n"><b>${fmt(r2(D.efIni + D.neto))}</b></td></tr></tbody></table>
      <h2>Comprobaciones</h2><table><tbody>${D.checks.map(k => `<tr><td>${esc(k.n)}</td><td class="n">${fmt(k.a)}</td><td class="n">${fmt(k.b)}</td><td class="n">${k.ok ? '✓' : fmt(k.dif)}</td></tr>`).join('')}</tbody></table>`; }
    else { const X = ecpCalc(S), C0 = X.cols; cu = `<h2>Estado de cambios en el patrimonio</h2><table><thead><tr><th>Descripción</th>${C0.map(c => `<th class="n">${esc(c.n)}</th>`).join('')}<th class="n">Total</th></tr></thead><tbody>${X.filas.map(f => `<tr><td>${f.t === 'ini' ? '<b>' + esc(f.n) + '</b>' : esc(f.n)}</td>${C0.map(c => `<td class="n">${fmt(num((f.v || {})[c.id]))}</td>`).join('')}<td class="n">${fmt(r2(C0.reduce((s, c) => s + num((f.v || {})[c.id]), 0)))}</td></tr>`).join('')}<tr><td><b>Saldos al final del año</b></td>${C0.map(c => `<td class="n"><b>${fmt(X.finC[c.id])}</b></td>`).join('')}<td class="n"><b>${fmt(X.tot)}</b></td></tr><tr><td>Según el balance auditado</td>${C0.map(c => `<td class="n">${fmt(c.aud)}</td>`).join('')}<td class="n">${fmt(X.bal)}</td></tr></tbody></table>`; }
    const fir = FIRMAS.map(([f, t]) => { const z = firmaDe(H, f); return `<div><small>${t}</small><b>${z ? esc(z.nombre) : '&nbsp;'}</b><small>${z ? esc(fdl(String(z.en).slice(0, 10))) : ''}</small></div>`; }).join('');
    return `<div class="m-doc aud-mt-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>${esc(h.t.toUpperCase())}</h1><p>${esc(a.entidad)} · período terminado el ${esc(fdl(fin()))} · Referencia de P/T: ${esc(h.ref)}</p></div></header>${cu}<h2>Observaciones</h2><p>${esc(H.obs || '—')}</p><h2>Conclusión</h2><p>${esc(H.conclusion || '—')}</p><div class="aud-mt-dfi aud-cn-dfi">${fir}</div><p class="aud-mt-pie">Auditores & Consultores MONTERROSO</p></div>`;
  }
  async function guardarPapel(cn) {
    const a = Z.a, h = HOJAS[Z.vista], H = hoja(Z.S, h.k); if (!a.carpeta && !A.DEMO) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    let caja = null;
    try {
      if (!window.html2canvas) await A.cargarScript('/app/lib/pdf-salida/html2canvas.min.js');
      if (!(window.jspdf && window.jspdf.jsPDF)) await A.cargarScript('/app/lib/pdf-salida/jspdf.umd.min.js');
      caja = document.createElement('div'); caja.className = 'aud-mt-fuera'; caja.innerHTML = htmlPapel(); document.body.appendChild(caja);
      await Promise.all([...caja.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
      const doc = caja.firstElementChild, top0 = doc.getBoundingClientRect().top, docH = doc.offsetHeight, docW = doc.offsetWidth;
      const marcas = [...new Set([...doc.querySelectorAll('tr, h2, .aud-mt-dfi')].map(x => Math.round(x.getBoundingClientRect().top - top0)))].sort((x, y) => x - y);
      const cv = await window.html2canvas(doc, { scale: 2, backgroundColor: '#ffffff', logging: false });
      const pdf = new window.jspdf.jsPDF({ unit: 'in', format: 'letter' }), W = 8.5, Hh = 11, M = 0.5, alto = cv.height * W / cv.width, k = cv.height / docH, p1 = docW * Hh / W, pN = docW * (Hh - 2 * M) / W;
      if (alto <= Hh) pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, W, alto);
      else { const cortes = [0], cap = () => cortes.length === 1 ? p1 - M * docW / W : pN; let ini = 0; while (docH - ini > cap()) { const lim = ini + cap(), x = marcas.filter(m => m > ini + 40 && m <= lim).pop() || Math.floor(lim); cortes.push(x); ini = x; } cortes.push(docH);
        for (let i = 0; i < cortes.length - 1; i++) { const y = Math.round(cortes[i] * k), hh = Math.round((cortes[i + 1] - cortes[i]) * k); if (hh <= 0) continue; const c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = hh; c2.getContext('2d').drawImage(cv, 0, y, cv.width, hh, 0, 0, cv.width, hh); if (i) pdf.addPage('letter'); pdf.addImage(c2.toDataURL('image/jpeg', 0.92), 'JPEG', 0, i ? M : 0, W, hh * W / cv.width); } }
      const d = new Date(), nombre = `${h.pdf} ${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.pdf`, file = new File([pdf.output('blob')], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return; }
      const sub = a.carpeta.v === 2 ? DIR : 'Originales', r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
      H.papel = Object.assign({}, r, { en: new Date().toISOString(), por: A.iniciales() });
      if (await enCola()) { A.aviso('Guardado en ' + (sub === 'Originales' ? 'Originales' : sub.split('/').pop()) + ': ' + r.nombre, 8000); quieto(cn, () => dibujar(cn)); }
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
    finally { if (caja) caja.remove(); }
  }
  function iniciar(api) { A = api; }
  return { iniciar, pintar, flCalc, ecpCalc, _Z: Z };
})();
