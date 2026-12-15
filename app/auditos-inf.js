window.MonterrosoAudInf = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, tm: null, cola: null, tab: 'aud', edit: null };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const E = () => window.MonterrosoAudEnc, C = () => window.MonterrosoAudCifras, CEN = () => window.MonterrosoAudCen, FYP = () => window.MonterrosoAudFyp;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { if (typeof v === 'number') return v; const f = C() && C().numF; const n = f ? f(v) : Number(String(v || '').replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const fmt = n => (Math.round((Number(n) || 0) * 100) / 100).toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const FIRMAS = [['elaboro', 'Elaboró'], ['reviso', 'Revisó'], ['autorizo', 'Autorizó']];
  const D53 = '05 Informes y entregables/05.3 Estados financieros auditados y notas';
  const LET = { A: 'Efectivo y equivalentes de efectivo', B: 'Inversiones', C: 'Cuentas por cobrar', D: 'Inventarios', E: 'Propiedad, planta y equipo', F: 'Intangibles y otros activos', AA: 'Cuentas por pagar', BB: 'Obligaciones financieras', CC: 'Obligaciones laborales y provisiones', DD: 'Impuestos por pagar', EE: 'Capital, reservas y resultados acumulados', 10: 'Ingresos de actividades ordinarias', 20: 'Costo de ventas', 30: 'Gastos de operación y financieros' };
  const ORDEN = ['A', 'B', 'C', 'D', 'E', 'F', 'AA', 'BB', 'CC', 'DD', 'EE', '10', '20', '30'];
  const TX = { A: 'El efectivo y equivalentes de efectivo se integra así:', B: 'Las inversiones se integran así:', C: 'Las cuentas por cobrar se integran así:', D: 'Los inventarios se valúan al costo o al valor neto realizable, el menor. Se integran así:', E: 'La propiedad, planta y equipo se registra al costo menos la depreciación acumulada, calculada por el método de línea recta con los porcentajes de la Ley de Actualización Tributaria (Decreto 10-2012). Se integra así:', F: 'Los intangibles y otros activos se integran así:', AA: 'Las cuentas por pagar se integran así:', BB: 'Las obligaciones financieras se integran así:', CC: 'Las obligaciones laborales y provisiones se integran así:', DD: 'Los impuestos por pagar se integran así:', EE: 'El patrimonio se integra así:', 10: 'Los ingresos de actividades ordinarias se integran así:', 20: 'El costo de ventas se integra así:', 30: 'Los gastos de operación y financieros se integran así:' };
  const firmaDe = (c, k) => { const f = c && c.firmas && c.firmas[k]; if (!f) return null; if (f.nombre) return f; return { nombre: 'Firmado en AuditOS', en: f.f || '', deAuditOS: true }; };
  const cerrada = c => !!firmaDe(c, 'autorizo');
  const yoMail = () => String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
  const cli = () => Z.a && A.cliDe(Z.a.cliente_id);
  const fin = () => Z.a.anio + '-12-31';
  const fechaLarga = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${+m[3]} de ${MESES[+m[2] - 1]} de ${m[1]}` : ''; };
  const infOK = S => !!(S && S.inf && cerrada(S.inf));

  function hoja(S) { S.inf = S.inf || {}; const H = S.inf; H.firmas = H.firmas || {}; H.notas = H.notas || {}; return H; }
  const aprobadas = S => Object.assign({}, S, { partidas: (S.partidas || []).filter(p => p.estado === 'aprobada') });
  function cifras(S) {
    const K = CEN(); if (!K || !(S.balanza && (S.balanza.rows || []).length)) return null;
    const S2 = aprobadas(S), X = K.cuentas(S2); if (!X.length) return null;
    const L = {}; X.forEach(y => { if (!y.letra) return; const o = L[y.letra] = L[y.letra] || { aud: 0, conta: 0, aj: 0, ctas: [] }; o.aud = r2(o.aud + y.aud); o.conta = r2(o.conta + y.conta); o.aj = r2(o.aj + y.aj); o.ctas.push(y); });
    const P = S.finRaz && S.finRaz.prev, prev = Object.assign({}, P ? P.letras || {} : {});
    if (P && P.fuente !== 'auditoria') ['10', '20', '30'].forEach(k => { const v = S.finRaz.prevER && S.finRaz.prevER[k]; if (v !== undefined && v !== '') prev[k] = r2(num(v)); });
    const prop = (S.partidas || []).filter(p => p.estado === 'propuesta').length;
    return { S2, X, L, prev: P ? prev : null, prevDe: P, prop };
  }
  function totales(get) {
    const g = ks => r2(ks.reduce((s, k) => s + (get(k) || 0), 0)), ac = g(['A', 'B', 'C', 'D']), anc = g(['E', 'F']), pc = g(['AA', 'CC', 'DD']), pnc = g(['BB']), ub = r2(g(['10']) - g(['20'])), res = r2(ub - g(['30'])), ee = g(['EE']);
    return { ac, anc, act: r2(ac + anc), pc, pnc, pas: r2(pc + pnc), ee, res, pat: r2(ee + res), pp: r2(pc + pnc + ee + res), ub };
  }
  function notasDe(S, K) {
    const H = hoja(S), a = Z.a, c = cli(), L = [];
    const nota = (k, t, txt, tabla) => L.push({ k, t, def: txt, txt: H.notas[k] != null ? H.notas[k] : txt, tabla, ed: H.notas[k] != null });
    nota('gen', 'Información general', `${a.entidad} (la Entidad)${c && c.nit ? ', con Número de Identificación Tributaria ' + c.nit : ''}, es una entidad constituida y domiciliada en la República de Guatemala. Los estados financieros adjuntos corresponden al año terminado el ${fechaLarga(fin())} y están expresados en quetzales (Q), moneda de curso legal en Guatemala.`);
    nota('bases', 'Bases de preparación y políticas contables significativas', `Los estados financieros han sido preparados de acuerdo con ${a.marco || 'NIIF para las PYMES'}, sobre la base del costo histórico.\n\nEfectivo y equivalentes: incluye caja y depósitos bancarios a la vista.\n\nCuentas por cobrar: se reconocen al valor de la factura, menos la estimación para cuentas incobrables cuando corresponde.\n\nPropiedad, planta y equipo: se registra al costo menos la depreciación acumulada, por el método de línea recta.\n\nImpuesto sobre la renta: se reconoce el gasto del año según la Ley de Actualización Tributaria (Decreto 10-2012).\n\nReconocimiento de ingresos: los ingresos se reconocen cuando se transfieren los bienes o se prestan los servicios.`);
    ORDEN.forEach(k => { const o = K.L[k]; if (!o || (Math.abs(o.aud) < 0.005 && !o.ctas.some(y => Math.abs(y.aud) >= 0.005))) return; nota(k, LET[k], TX[k], { ctas: o.ctas.filter(y => Math.abs(y.aud) >= 0.005), tot: o.aud, ant: K.prev && K.prev[k] != null ? r2(K.prev[k]) : null }); });
    const P = S.finPost && S.finPost.post, I = (P && P.items) || {}, rv = P && P.erp ? (P.erp.lista || []).filter(x => (I[x.k] || {}).r === 'revela') : [];
    if ((P && String(P.otros || '').trim()) || rv.length) nota('post', 'Hechos posteriores', [String((P && P.otros) || '').trim(), ...rv.map(x => `${fdl(x.f)} · ${x.tipo}${x.desc ? ' · ' + x.desc : ''} por ${Q(x.m)}${(I[x.k] || {}).nota ? '. ' + I[x.k].nota : ''}.`)].filter(Boolean).join('\n\n'));
    const G = S.finPost && S.finPost.marcha;
    if (G && ['incierta', 'norevela'].includes(G.concl)) nota('marcha', 'Empresa en funcionamiento', `Existe una incertidumbre material que puede generar dudas significativas sobre la capacidad de la Entidad para continuar como empresa en funcionamiento. ${String(G.nota || '').trim()}`.trim());
    L.forEach((n, i) => { n.n = i + 1; });
    return L;
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (!Z.a || Z.a.id !== a.id) { Z.tab = 'aud'; Z.edit = null; }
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

  async function pintar(cn) {
    const T = 'Estados auditados y notas';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">05</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre «Mis auditorías» para escoger la auditoría que vas a trabajar">Ir a Mis auditorías</button></div></section></div>`; return; }
    dibujar(cn);
  }
  const kpi = (l, v, s, cls) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b class="${cls || ''}">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  const callout = (n, t) => `<p class="aud-im-c ${n === 'alto' ? 'mal' : n === 'medio' ? 'av' : n === 'ok' ? 'ok' : ''}">${String(t).replace(/Q (?=-?\d)/g, 'Q ')}</p>`;
  const campo = (ruta, v, l, o) => { o = o || {}; return `<label class="erp-campo${o.ancho ? ' aud-cn-ancho' : ''}"><span>${l}</span><textarea rows="${o.area || 3}" data-if-f="${ruta}" ${o.dis || ''}>${esc(v || '')}</textarea></label>`; };

  function dibujar(cn) {
    const S = Z.S, H = hoja(S), ed = E().puedeEditar(Z.a), lk = cerrada(H), dis = !ed || lk ? 'disabled' : '', K = cifras(S);
    const cuerpo = !K ? `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">05 · ${esc(Z.a.entidad)} ${esc(Z.a.anio)}</span><h2>Todavía no hay balanza</h2><p>Los estados auditados salen de la centralizadora: trae o importa la balanza.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-balanza" title="Abre Balanza y estados para traer o importar la balanza">Ir a Balanza y estados</button></div></section>` : htmlCuerpo(S, H, K, ed, lk, dis);
    cn.innerHTML = A.encabezado('AuditOS', 'Estados auditados y notas') + `<div class="aud-app aud-im aud-if">${cuerpo}${K ? cierre(H, ed, lk, dis) : ''}${ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
  }
  function htmlCuerpo(S, H, K, ed, lk, dis) {
    const N = notasDe(S, K), nn = Object.fromEntries(N.map(n => [n.k, n.n])), Ta = totales(k => K.L[k] ? K.L[k].aud : 0), Tc = totales(k => K.L[k] ? K.L[k].conta : 0);
    const cuadra = Math.abs(Ta.act - Ta.pp) < 0.01;
    const tabs = `<div class="aud-fp-tabs" role="tablist">${[['aud', 'Auditados'], ['cli', 'Del cliente'], ['cmp', 'Comparativo'], ['notas', 'Notas']].map(([k, t]) => `<button type="button" role="tab" aria-selected="${Z.tab === k}" class="m-btn m-btn-sm ${Z.tab === k ? 'm-btn-primario' : 'm-btn-secundario'}" data-if-tab="${k}" title="Abre la pestaña ${t}">${t}</button>`).join('')}</div>`;
    const top = `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">05.3 · ${esc(Z.a.entidad)} ${esc(Z.a.anio)}</span><h2>Estados financieros auditados</h2><p>Con solo los ajustes aprobados; las notas salen solas y se ajustan con el lápiz.${H.pdf ? ' Último PDF: ' + esc(fdl(String(H.pdf.en).slice(0, 10))) + '.' : ''}</p></div><div class="aud-heroe-b">${ed ? `<button type="button" class="aud-btn aud-oro" data-if-pdf title="${H.pdf ? 'Vuelve a armar' : 'Arma'} los estados y las notas en PDF y los guarda en la carpeta de la auditoría">${H.pdf ? 'Volver a sacar' : 'Sacar'} los estados y notas (PDF)</button>` : ''}</div></section>`;
    const avisos = (K.prop ? callout('medio', K.prop === 1 ? 'Un ajuste propuesto no entra en los estados auditados hasta que se apruebe.' : `${K.prop} ajustes propuestos no entran en los estados auditados hasta que se aprueben.`) + '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="aud-ajustes" title="Abre Ajustes para aprobar los ajustes propuestos">Ir a Ajustes</button></div>' : '') + (cuadra ? '' : callout('alto', `El balance auditado no cuadra: activo ${Q(Ta.act)} contra pasivo y patrimonio ${Q(Ta.pp)}.`));
    let body = '';
    if (Z.tab === 'aud') body = `<section class="aud-card"><h3>Estado de situación financiera</h3>${tablaBG(k => K.L[k] ? K.L[k].aud : null, Ta, nn)}</section><section class="aud-card"><h3>Estado de resultados</h3>${tablaER(k => K.L[k] ? K.L[k].aud : null, Ta, nn)}</section>${htmlFlujoEcp(K)}`;
    if (Z.tab === 'cli') body = `<section class="aud-card"><p class="m-texto-suave">Tal como los registró el cliente, antes de los ajustes de auditoría. La diferencia en el resultado es de ${esc(Q(r2(Ta.res - Tc.res)))}.</p></section><section class="aud-card"><h3>Estado de situación financiera · del cliente</h3>${tablaBG(k => K.L[k] ? K.L[k].conta : null, Tc, {})}</section><section class="aud-card"><h3>Estado de resultados · del cliente</h3>${tablaER(k => K.L[k] ? K.L[k].conta : null, Tc, {})}</section>`;
    if (Z.tab === 'cmp') body = K.prev ? `<section class="aud-card"><p class="m-texto-suave">Año anterior: ${K.prevDe.fuente === 'auditoria' ? 'auditoría ' + esc(K.prevDe.anio) + ' de este cliente' : 'apertura del ERP' + (K.prevDe.fecha ? ' del ' + esc(fdl(K.prevDe.fecha)) : '') + ' y resultados escritos en la Analítica final'}.</p></section><section class="aud-card"><h3>Comparativo por rubro</h3>${tablaCmp(K, nn)}</section>` : `<section class="aud-card">${callout('', 'El comparativo usa el año anterior de la Analítica final: tráelo allí (de la auditoría del año pasado o de la apertura del ERP).')}<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="aud-razones" title="Abre Analítica final para traer el año anterior">Ir a Analítica final</button></div></section>`;
    if (Z.tab === 'notas') body = htmlNotas(N, ed, lk);
    return top + avisos + `<div class="aud-kpis">${kpi('Total activo', Q(Ta.act), 'Del cliente ' + Q(Tc.act))}${kpi('Resultado del año', Q(Ta.res), 'Del cliente ' + Q(Tc.res))}${kpi('Patrimonio', Q(Ta.pat), cuadra ? 'El balance cuadra' : 'No cuadra', cuadra ? 'aud-ce-ok' : 'aud-ce-mal')}</div>` + tabs + body;
  }
  const fila = (t, v, n, cls) => `<div class="aud-if-l ${cls || ''}"><span>${t}</span><span class="aud-if-nt">${n ? 'Nota ' + n : ''}</span><span class="n">${v == null ? '—' : fmt(v)}</span></div>`;
  function tablaBG(get, T, nn) {
    const r = k => get(k) == null ? '' : fila(esc(LET[k]), get(k), nn[k]);
    return `<div class="aud-if-t">${fila('<b>Activo</b>', null, '', 'cab')}${fila('Activo corriente', null, '', 'sub')}${['A', 'B', 'C', 'D'].map(r).join('')}${fila('Total activo corriente', T.ac, '', 'tot')}${['E', 'F'].some(k => get(k) != null) ? fila('Activo no corriente', null, '', 'sub') + ['E', 'F'].map(r).join('') + fila('Total activo no corriente', T.anc, '', 'tot') : ''}${fila('<b>Total activo</b>', T.act, '', 'gran')}
      ${fila('<b>Pasivo y patrimonio</b>', null, '', 'cab')}${fila('Pasivo corriente', null, '', 'sub')}${['AA', 'CC', 'DD'].map(r).join('')}${fila('Total pasivo corriente', T.pc, '', 'tot')}${get('BB') != null ? fila('Pasivo no corriente', null, '', 'sub') + r('BB') + fila('Total pasivo no corriente', T.pnc, '', 'tot') : ''}${fila('<b>Total pasivo</b>', T.pas, '', 'tot')}${fila('Patrimonio', null, '', 'sub')}${r('EE')}${fila('Resultado del ejercicio', T.res)}${fila('<b>Total patrimonio</b>', T.pat, '', 'tot')}${fila('<b>Total pasivo y patrimonio</b>', T.pp, '', 'gran')}</div>`;
  }
  function tablaER(get, T, nn) {
    return `<div class="aud-if-t">${fila(esc(LET['10']), get('10') || 0, nn['10'])}${fila('(−) ' + esc(LET['20']), get('20') || 0, nn['20'])}${fila('<b>Utilidad bruta</b>', T.ub, '', 'tot')}${fila('(−) ' + esc(LET['30']), get('30') || 0, nn['30'])}${fila(`<b>${T.res < 0 ? 'Pérdida' : 'Utilidad'} del ejercicio</b>`, T.res, '', 'gran')}</div>`;
  }
  function tablaCmp(K, nn) {
    const P = K.prev, Ta = totales(k => K.L[k] ? K.L[k].aud : 0), Tp = totales(k => P[k] || 0);
    const f = (t, a, b, n, cls) => { const v = b == null ? null : r2(a - b); return `<div class="aud-if-c ${cls || ''}"><span>${t}</span><span class="aud-if-nt">${n ? 'Nota ' + n : ''}</span><span class="n" data-t="Actual">${fmt(a)}</span><span class="n" data-t="Anterior">${b == null ? '—' : fmt(b)}</span><span class="n" data-t="Variación">${v == null ? '—' : fmt(v)}</span></div>`; };
    const r = k => (K.L[k] || P[k] != null) ? f(esc(LET[k]), K.L[k] ? K.L[k].aud : 0, P[k] == null ? null : r2(P[k]), nn[k]) : '';
    return `<div class="aud-if-cs"><div class="aud-if-c aud-im-mh"><span>Rubro</span><span></span><span class="n">${esc(Z.a.anio)}</span><span class="n">${esc(Number(Z.a.anio) - 1)}</span><span class="n">Variación</span></div>${['A', 'B', 'C', 'D', 'E', 'F'].map(r).join('')}${f('<b>Total activo</b>', Ta.act, Tp.act, '', 'tot')}${['AA', 'BB', 'CC', 'DD'].map(r).join('')}${f('<b>Total pasivo</b>', Ta.pas, Tp.pas, '', 'tot')}${r('EE')}${f('<b>Total patrimonio</b>', Ta.pat, Tp.pat, '', 'tot')}${['10', '20', '30'].map(r).join('')}${f(`<b>Resultado del ejercicio</b>`, Ta.res, Tp.res, '', 'tot')}</div>`;
  }
  function flujoEcp(K) {
    const F = FYP(); if (!F || !F.flCalc) return { fl: null, ec: null };
    let fl = null, ec = null; try { fl = K.S2.flujo ? F.flCalc(K.S2) : null; } catch (x) { fl = null; } try { ec = K.S2.ecp ? F.ecpCalc(K.S2) : null; } catch (x) { ec = null; }
    return { fl, ec };
  }
  function htmlFlujoEcp(K) {
    const { fl, ec } = flujoEcp(K);
    const f1 = fl ? `<div class="aud-if-t">${fila('Utilidad (pérdida) neta', fl.c.util)}${fila('Partidas que no son efectivo', fl.c.nc)}${fila('Clientes', fl.c.cli)}${fila('Proveedores', fl.c.pro)}${fila('Otros de operación', fl.c.otr)}${fila('<b>Actividades de operación</b>', fl.op, '', 'tot')}${fila('<b>Actividades de inversión</b>', fl.c.inv, '', 'tot')}${fila('<b>Actividades de financiación</b>', fl.c.fin, '', 'tot')}${fila('<b>Aumento (disminución) neto</b>', fl.neto, '', 'tot')}${fila('Efectivo al inicio', fl.efIni)}${fila('<b>Efectivo al final</b>', r2(fl.efIni + fl.neto), '', 'gran')}</div>${fl.sinAnt ? callout('medio', 'El flujo no tiene año anterior: tráelo en Flujo de efectivo.') : ''}` : callout('', 'Todavía no se trabaja el flujo de efectivo.');
    const e1 = ec ? `<div class="aud-if-t">${ec.cols.map(c => fila(esc(c.n), ec.finC[c.id])).join('')}${fila('<b>Total patrimonio</b>', ec.tot, '', 'gran')}</div>${Math.abs(ec.dif) >= 0.01 ? callout('medio', `El estado de cambios en el patrimonio difiere del balance auditado en ${Q(ec.dif)}.`) : ''}` : callout('', 'Todavía no se trabaja el estado de cambios en el patrimonio.');
    return `<section class="aud-card"><h3>Estado de flujo de efectivo</h3>${f1}<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="aud-flujo" title="Abre Flujo de efectivo para trabajarlo">Abrir Flujo de efectivo</button></div></section><section class="aud-card"><h3>Estado de cambios en el patrimonio</h3>${e1}<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="aud-patrimonio" title="Abre el estado de cambios en el patrimonio para trabajarlo">Abrir Patrimonio</button></div></section>`;
  }
  function tablaNota(t) {
    return `<div class="aud-if-t">${t.ctas.map(y => fila(esc(y.cod + ' ' + y.nom), y.aud)).join('')}${fila('<b>Total</b>', t.tot, '', 'tot')}${t.ant != null ? fila(`Total al 31 de diciembre de ${Number(Z.a.anio) - 1}`, t.ant) : ''}</div>`;
  }
  function htmlNotas(N, ed, lk) {
    return `<section class="aud-card"><p class="m-texto-suave">Las notas salen en el orden de los estados, solo las de los rubros con saldo. El texto se ajusta con el lápiz; las cifras salen solas de la centralizadora.</p></section>${N.map(n => { const e = Z.edit && Z.edit.k === n.k;
      return `<section class="aud-card aud-if-nota"><div class="aud-if-nh"><h3>Nota ${n.n} · ${esc(n.t)}</h3>${ed && !lk && !e ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-if-ed="${n.k}" aria-label="Editar la nota ${n.n}">✎ Editar</button>` : ''}</div>
        ${e ? `<label class="erp-campo aud-cn-ancho"><span>Texto de la nota</span><textarea rows="${Math.min(14, Math.max(4, Math.ceil(Z.edit.t.length / 90) + Z.edit.t.split('\n').length))}" data-if-ed-t>${esc(Z.edit.t)}</textarea></label><div class="aud-acc"><button type="button" class="m-btn m-btn-primario m-btn-sm" data-if-ed-g title="Guarda el texto de la nota">Guardar</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-if-ed-c title="Cierra el editor sin guardar los cambios">Cancelar</button>${n.ed ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-if-ed-s title="Quita tu texto y deja la nota con el texto sugerido">Volver al texto sugerido</button>' : ''}</div>` : `<div class="aud-if-tx">${String(n.txt).split(/\n{2,}/).map(p => `<p>${esc(p.trim()).replace(/\n/g, '<br>')}</p>`).join('')}</div>`}
        ${n.tabla ? tablaNota(n.tabla) : ''}</section>`; }).join('')}`;
  }
  function cierre(H, ed, lk, dis) {
    const yo = yoMail(), firmas = FIRMAS.map(([f, t]) => { const z = firmaDe(H, f); return `<div class="aud-mt-fi"><span class="aud-eti">${t}</span>${z ? `<b>${esc(z.nombre)}</b><small>${esc(fdl(String(z.en).slice(0, 10)))}</small>${ed && !z.deAuditOS && z.email === yo && (f === 'autorizo' || !lk) ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-if-quitar="${f}" title="Quita tu firma de «${t}»">Quitar mi firma</button>` : ''}` : ed && !lk ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-if-firmar="${f}" title="${f === 'autorizo' ? 'Autoriza los estados y notas y los cierra; pide confirmar' : 'Firma como quien ' + t.toLowerCase() + ' los estados y notas'}">Firmar</button>` : '<small>Sin firmar</small>'}</div>`; }).join('');
    return `<section class="aud-card"><h3>Revisión final de los estados</h3><div class="aud-cn-meta">${campo('inf.obs', H.obs, 'Observaciones', { ancho: 1, dis })}${campo('inf.conclusion', H.conclusion, 'Conclusión', { ancho: 1, dis })}</div></section>
      <section class="aud-card"><h3>Firmas</h3><div class="aud-mt-fs">${firmas}</div>${lk && window.MonterrosoAuditos.jefe() ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-if-reabrir title="Quita la firma de autorización para volver a editar los estados y notas; pide confirmar">Reabrir (quita la autorización)</button></div>' : ''}</section>
      ${H.pdf ? '<details class="aud-card aud-mas"><summary><b>Más</b><small>El PDF de los estados y notas</small></summary><div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-if-ver title="Abre el PDF guardado de los estados y notas">Ver el PDF</button></div></details>' : ''}`;
  }

  function htmlPdf() {
    const a = Z.a, S = Z.S, K = cifras(S), N = notasDe(S, K), nn = Object.fromEntries(N.map(n => [n.k, n.n])), Ta = totales(k => K.L[k] ? K.L[k].aud : 0), P = K.prev, Tp = P ? totales(k => P[k] || 0) : null, ya = Number(a.anio);
    const th = `<thead><tr><th></th><th style="width:44px">Nota</th><th class="n" style="width:100px">${ya}</th>${P ? `<th class="n" style="width:100px">${ya - 1}</th>` : ''}</tr></thead>`;
    const tr = (t, v, vp, n, b) => `<tr><td>${b ? '<b>' + t + '</b>' : t}</td><td>${n || ''}</td><td class="n">${v == null ? '' : b ? '<b>' + fmt(v) + '</b>' : fmt(v)}</td>${P ? `<td class="n">${vp == null ? '' : b ? '<b>' + fmt(vp) + '</b>' : fmt(vp)}</td>` : ''}</tr>`;
    const hay = k => !!(K.L[k] || (P && P[k] != null)), rr = k => hay(k) ? tr(esc(LET[k]), K.L[k] ? K.L[k].aud : 0, P ? (P[k] == null ? 0 : r2(P[k])) : null, nn[k]) : '';
    const bg = `<h2>Estado de situación financiera al ${esc(fechaLarga(fin()))}</h2><table>${th}<tbody>${tr('Activo corriente', null, null, '', 1)}${['A', 'B', 'C', 'D'].map(rr).join('')}${tr('Total activo corriente', Ta.ac, Tp && Tp.ac, '', 1)}${['E', 'F'].some(hay) ? tr('Activo no corriente', null, null, '', 1) + ['E', 'F'].map(rr).join('') + tr('Total activo no corriente', Ta.anc, Tp && Tp.anc, '', 1) : ''}${tr('TOTAL ACTIVO', Ta.act, Tp && Tp.act, '', 1)}${tr('Pasivo corriente', null, null, '', 1)}${['AA', 'CC', 'DD'].map(rr).join('')}${tr('Total pasivo corriente', Ta.pc, Tp && Tp.pc, '', 1)}${hay('BB') ? tr('Pasivo no corriente', null, null, '', 1) + rr('BB') + tr('Total pasivo no corriente', Ta.pnc, Tp && Tp.pnc, '', 1) : ''}${tr('Total pasivo', Ta.pas, Tp && Tp.pas, '', 1)}${tr('Patrimonio', null, null, '', 1)}${rr('EE')}${tr('Resultado del ejercicio', Ta.res, Tp && Tp.res)}${tr('Total patrimonio', Ta.pat, Tp && Tp.pat, '', 1)}${tr('TOTAL PASIVO Y PATRIMONIO', Ta.pp, Tp && Tp.pp, '', 1)}</tbody></table>`;
    const er = `<h2>Estado de resultados del año terminado el ${esc(fechaLarga(fin()))}</h2><table>${th}<tbody>${rr('10')}${rr('20')}${tr('Utilidad bruta', Ta.ub, Tp && Tp.ub, '', 1)}${rr('30')}${tr(`${Ta.res < 0 ? 'PÉRDIDA' : 'UTILIDAD'} DEL EJERCICIO`, Ta.res, Tp && Tp.res, '', 1)}</tbody></table>`;
    const { fl, ec } = flujoEcp(K);
    const fe = fl ? `<h2>Estado de flujo de efectivo del año terminado el ${esc(fechaLarga(fin()))}</h2><table><tbody>${[['Utilidad (pérdida) neta', fl.c.util], ['Partidas que no son efectivo', fl.c.nc], ['Clientes', fl.c.cli], ['Proveedores', fl.c.pro], ['Otros de operación', fl.c.otr]].map(([t, v]) => `<tr><td>${t}</td><td class="n">${fmt(v)}</td></tr>`).join('')}<tr><td><b>Efectivo neto de actividades de operación</b></td><td class="n"><b>${fmt(fl.op)}</b></td></tr><tr><td><b>Efectivo neto de actividades de inversión</b></td><td class="n"><b>${fmt(fl.c.inv)}</b></td></tr><tr><td><b>Efectivo neto de actividades de financiación</b></td><td class="n"><b>${fmt(fl.c.fin)}</b></td></tr><tr><td><b>Aumento (disminución) neto del efectivo</b></td><td class="n"><b>${fmt(fl.neto)}</b></td></tr><tr><td>Efectivo al inicio del año</td><td class="n">${fmt(fl.efIni)}</td></tr><tr><td><b>Efectivo al final del año</b></td><td class="n"><b>${fmt(r2(fl.efIni + fl.neto))}</b></td></tr></tbody></table>` : '';
    const cp = ec ? `<h2>Estado de cambios en el patrimonio del año terminado el ${esc(fechaLarga(fin()))}</h2><table><thead><tr><th>Descripción</th>${ec.cols.map(c => `<th class="n">${esc(c.n)}</th>`).join('')}<th class="n">Total</th></tr></thead><tbody>${ec.filas.map(f => `<tr><td>${esc(f.n)}</td>${ec.cols.map(c => `<td class="n">${fmt(num((f.v || {})[c.id]))}</td>`).join('')}<td class="n">${fmt(r2(ec.cols.reduce((s, c) => s + num((f.v || {})[c.id]), 0)))}</td></tr>`).join('')}<tr><td><b>Saldos al ${esc(fechaLarga(fin()))}</b></td>${ec.cols.map(c => `<td class="n"><b>${fmt(ec.finC[c.id])}</b></td>`).join('')}<td class="n"><b>${fmt(ec.tot)}</b></td></tr></tbody></table>` : '';
    const notas = `<h2>Notas a los estados financieros</h2>${N.map(n => `<p><b>Nota ${n.n} · ${esc(n.t)}</b></p>${String(n.txt).split(/\n{2,}/).map(p => `<p>${esc(p.trim()).replace(/\n/g, '<br>')}</p>`).join('')}${n.tabla ? `<table><tbody>${n.tabla.ctas.map(y => `<tr><td>${esc(y.cod + ' ' + y.nom)}</td><td class="n">${fmt(y.aud)}</td></tr>`).join('')}<tr><td><b>Total</b></td><td class="n"><b>${fmt(n.tabla.tot)}</b></td></tr>${n.tabla.ant != null ? `<tr><td>Total al 31 de diciembre de ${ya - 1}</td><td class="n">${fmt(n.tabla.ant)}</td></tr>` : ''}</tbody></table>` : ''}`).join('')}`;
    return `<div class="m-doc aud-mt-doc aud-if-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>${esc(String(a.entidad).toUpperCase())}</h1><p>Estados financieros auditados al ${esc(fechaLarga(fin()))} · (Expresados en quetzales)</p></div></header>${bg}${er}${fe}${cp}<p><small>Las notas adjuntas son parte integral de estos estados financieros.</small></p><div class="aud-mt-dfi aud-cn-dfi"><div><small>Representante legal</small><b>&nbsp;</b><small>&nbsp;</small></div><div><small>Contador</small><b>&nbsp;</b><small>&nbsp;</small></div></div>${notas}<p class="aud-mt-pie">Auditores & Consultores MONTERROSO</p></div>`;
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
  const corto = a => { const cl = A.cliDe(a.cliente_id), s = (cl && (cl.nombre_simplificado || A.nombreCli(cl))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); return (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); };
  async function guardarPdf(cn) {
    const a = Z.a, H = hoja(Z.S); if (!a.carpeta && !A.DEMO) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    try { const d = new Date(), nombre = `Estados financieros auditados ${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.pdf`;
      const file = new File([await aPdf(htmlPdf())], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return; }
      const sub = a.carpeta.v === 2 ? D53 : 'Informe final', r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
      H.pdf = Object.assign({}, r, { en: new Date().toISOString(), por: A.iniciales() }); if (window.MonterrosoAudSub) await window.MonterrosoAudSub.versionPdf(a, Z.S, 'estados', file, H.pdf);
      if (await enCola()) { A.aviso('Guardado en ' + sub.split('/').pop() + ': ' + r.nombre, 8000); quieto(cn, () => dibujar(cn)); }
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
  }
  function poner(S, ruta, v) { const p = ruta.split('.'); let o = S; for (let i = 0; i < p.length - 1; i++) { if (o[p[i]] == null) o[p[i]] = {}; o = o[p[i]]; } o[p[p.length - 1]] = v; }
  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-if'), redib = () => quieto(cn, () => dibujar(cn)), S = Z.S, H = hoja(S);
    raiz.addEventListener('input', ev => { const t = ev.target, d = t.dataset; if (d.ifF !== undefined) { poner(S, d.ifF, t.value); despues(); return; } if (d.ifEdT !== undefined && Z.edit) Z.edit.t = t.value; });
    raiz.addEventListener('change', ev => { if (ev.target.dataset.ifF !== undefined) { clearTimeout(Z.tm); enCola(); } });
    raiz.addEventListener('click', async ev => {
      const b = ev.target.closest('button'); if (!b || !raiz.contains(b)) return; const ds = b.dataset;
      if (ds.ifTab) { Z.tab = ds.ifTab; Z.edit = null; redib(); return; }
      if (ds.ifEd) { const K = cifras(S), n = notasDe(S, K).find(x => x.k === ds.ifEd); if (n) { Z.edit = { k: n.k, t: n.txt }; redib(); } return; }
      if ('ifEdC' in ds) { Z.edit = null; redib(); return; }
      if ('ifEdS' in ds) { b.disabled = true; delete H.notas[Z.edit.k]; if (await enCola()) { Z.edit = null; A.aviso('La nota volvió al texto sugerido.'); redib(); } else if (b.isConnected) b.disabled = false; return; }
      if ('ifEdG' in ds) { b.disabled = true; const K = cifras(S), n = notasDe(S, K).find(x => x.k === Z.edit.k), t = String(Z.edit.t || '').trim(); if (n && t === String(n.def).trim()) delete H.notas[Z.edit.k]; else H.notas[Z.edit.k] = t; if (await enCola()) { Z.edit = null; A.aviso('Nota guardada.'); redib(); } else if (b.isConnected) b.disabled = false; return; }
      if ('ifPdf' in ds) { b.disabled = true; await guardarPdf(cn); if (b.isConnected) b.disabled = false; return; }
      if ('ifVer' in ds) { if (H.pdf && window.MonterrosoAudLegal) window.MonterrosoAudLegal.verDoc(H.pdf); return; }
      if (ds.ifFirmar) { const f = ds.ifFirmar, go = async () => { H.firmas[f] = { nombre: (A.S.yo && A.S.yo.usuario) || A.iniciales(), email: yoMail(), en: new Date().toISOString() }; if (await enCola()) { A.aviso(f === 'autorizo' ? 'Autorizada: queda cerrada.' : 'Firmado.'); redib(); } }; if (f === 'autorizo') A.confirmar('¿Autorizar los estados y notas?', 'Queda cerrada hasta que Administración la reabra.', 'Autorizar', go); else go(); return; }
      if (ds.ifQuitar) { delete H.firmas[ds.ifQuitar]; if (await enCola()) redib(); return; }
      if ('ifReabrir' in ds) { A.confirmar('¿Reabrir los estados?', 'Se quita la firma de autorización. Queda en el historial.', 'Reabrir', async () => { delete H.firmas.autorizo; if (await enCola()) redib(); }); }
    });
  }
  function iniciar(api) { A = api; }
  return { iniciar, pintar, infOK, _Z: Z };
})();
