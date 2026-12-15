(() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, tab: 'cxc', f: 'todos', q: '', n: 200, erp: null, erpLeido: false, tm: null, cola: null };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const E = () => window.MonterrosoAudEnc, C = () => window.MonterrosoAudCifras, IV = () => window.MonterrosoAudInv, MT = () => window.MonterrosoAudMat;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { if (typeof v === 'number') return Number.isFinite(v) ? v : 0; const c = C(); return c ? c.numF(v) : (Number(String(v || '').replace(/,/g, '')) || 0); };
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const mesTx = m => { const x = /^(\d{4})-(\d{2})/.exec(String(m || '')); return x ? `${MESES[+x[2] - 1]} de ${x[1]}` : String(m || ''); };
  const pct = (a, b) => b ? (a / b * 100).toFixed(1) + '%' : '—';
  const ANT_B = [[0, 30, '0 a 30'], [31, 60, '31 a 60'], [61, 90, '61 a 90'], [91, 180, '91 a 180'], [181, 365, '181 a 365'], [366, 99999, 'Más de 365']];
  const TASAS0 = [0, 1, 3, 10, 30, 60];
  const TABS = [['cxc', 'Cuentas por cobrar'], ['cxp', 'Cuentas por pagar'], ['inv', 'Inventario (conteo físico)']];
  const QUIEN = { cxc: ['Cliente', 'clientes', 'cliente'], cxp: ['Proveedor', 'proveedores', 'proveedor'] };
  const ANT_SPEC = { nom: /nombre|cliente|proveedor|razon/, nit: /nit/, doc: /documento|factura|numero|serie|referencia/, fecha: /fecha|vencimiento|emision/, monto: /saldo|monto|total|importe|pendiente/ };
  const MAYOR = { cxc: [/cuentas por cobrar|clientes|deudores|documentos por cobrar/, /estimaci|incobrable|relacionad|empleado|socio/, '1'], cxp: [/proveedor|cuentas por pagar|acreedores comerciales/, /relacionad|socio|prestam/, '2'], inv: [/inventario|existencias|mercader/, /deterioro|obsolescen|estimaci/, '1'] };
  const EST = { cxc: /estimaci|incobrable/, inv: /deterioro|obsolescen|estimaci.*inventario/ };
  const AREA = { C: 'cxc', A: 'cxp', I: 'inv' };

  function fechaISO(v) { if (v === '' || v == null) return ''; if (typeof v === 'number' && v > 20000 && v < 80000) return new Date(Math.round((v - 25569) * 864e5)).toISOString().slice(0, 10); const t = String(v).trim(); let m = t.match(/^(\d{4})-(\d{2})-(\d{2})/); if (m) return m[1] + '-' + m[2] + '-' + m[3]; m = t.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/); if (m) { const y = m[3].length === 2 ? '20' + m[3] : m[3]; return y + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0'); } return ''; }
  const dias = (f, fin) => { if (!f) return 0; const d = Math.round((new Date(fin + 'T12:00:00') - new Date(f + 'T12:00:00')) / 864e5); return Number.isFinite(d) && d > 0 ? d : 0; };
  const tramo = d => { const i = ANT_B.findIndex(b => d >= b[0] && d <= b[1]); return i < 0 ? 0 : i; };
  const finDe = (S, a) => (S.encargo && /^\d{4}-\d{2}-\d{2}$/.test(S.encargo.fin || '') ? S.encargo.fin : a.anio + '-12-31');

  function ase(S) {
    const G = S.antig = S.antig || {};
    ['cxc', 'cxp', 'inv'].forEach(k => { if (!Array.isArray(G[k])) G[k] = []; });
    if (!Array.isArray(G.tasas) || G.tasas.length !== 6) G.tasas = TASAS0.slice();
    if (G.tolPct === undefined) G.tolPct = 2;
    G.de = G.de || {};
    return G;
  }

  function calc(G, t, fin) {
    const L = (G && G[t]) || [], B = ANT_B.map(() => 0), pc = new Map(); let tot = 0, neg = 0, negN = 0;
    L.forEach(x => { const m = num(x.monto); tot += m; if (m < 0) { neg += m; negN++; } B[tramo(x.fecha ? dias(x.fecha, fin) : 0)] += m; const k = nrm(x.nit) || nrm(x.nom) || '(sin nombre)', o = pc.get(k) || { n: x.nom || x.nit || '(sin nombre)', m: 0 }; o.m += m; pc.set(k, o); });
    const tasas = (G && G.tasas) || TASAS0, est = r2(B.reduce((s, v, i) => s + Math.max(0, v) * num(tasas[i]) / 100, 0)), top = [...pc.values()].sort((a, b) => b.m - a.m)[0] || null;
    return { tot: r2(tot), B: B.map(r2), neg: r2(neg), negN, est, top, topPct: tot > 0 && top ? top.m / tot * 100 : 0, viejo: r2(B[3] + B[4] + B[5]), mas365: r2(B[5]), n: L.length, nTer: pc.size, sinFecha: L.filter(x => !x.fecha).length };
  }

  function hojasBal(S) { const B = S.balanza; return B && (B.rows || []).length && C() ? C().hojas(B.rows) : null; }
  function mayor(S, t) {
    const H = hojasBal(S); if (!H) return null;
    const de = (S.antig && S.antig.de && S.antig.de[t]) || {}, ctas = (de.ctas || []).map(String).filter(Boolean), sg = t === 'cxp' ? -1 : 1;
    let usa = [], como = 'nombre';
    if (ctas.length) { ctas.forEach(k => { const ex = H.filter(h => String(h.cod) === k), hi = ex.length ? ex : H.filter(h => String(h.cod).startsWith(k)); hi.forEach(h => { if (!usa.includes(h)) usa.push(h); }); }); if (usa.length) como = 'erp'; }
    if (!usa.length) { const [re, no, cl] = MAYOR[t]; usa = H.filter(h => (!h.cod || String(h.cod).startsWith(cl)) && re.test(nrm(h.nom)) && !no.test(nrm(h.nom))); }
    return { v: r2(usa.reduce((s, h) => s + sg * (Number(h.sal) || 0), 0)), ctas: usa.map(h => ({ cod: String(h.cod || ''), nom: h.nom || '', v: r2(sg * (Number(h.sal) || 0)) })), como, pedidas: ctas };
  }
  function estReg(S, t) { const H = hojasBal(S); if (!H) return 0; return Math.abs(r2(H.filter(h => EST[t].test(nrm(h.nom))).reduce((s, h) => s + (Number(h.sal) || 0), 0))); }

  function invCalc(S, fin) {
    const I = IV(), V = S.inv; if (!I || !I.analisis || !V || !(V.rows || []).length) return null;
    const keep = I._Z.S; let An; I._Z.S = S; try { An = I.analisis(); } finally { I._Z.S = keep; }
    if (!An) return null;
    const cont = An.cont || [], vlC = r2(cont.reduce((s, f) => s + f.st * f.co, 0)), vf = r2(cont.reduce((s, f) => s + f.fis * f.co, 0));
    let falt = 0, sobr = 0; const difs = [];
    cont.forEach(f => { const d = r2((f.fis - f.st) * f.co); if (d < 0) falt -= d; else sobr += d; if (Math.abs(f.fis - f.st) > 0.0001) difs.push({ f, d }); });
    const K = V.kardex || null, kc = K && K.conteo, deK = !cont.length && !!kc;
    const ju = (V.otros || []).find(j => /ultim|movimiento/.test(nrm((V.hdr || [])[j]))), obsL = [];
    if (ju !== undefined) An.F.forEach(f => { const u = fechaISO((V.rows[f.i] || [])[ju]), q = f.fis === null ? f.st : f.fis; if (u && dias(u, fin) > 365 && q > 0) obsL.push({ f, u, v: r2(q * f.co) }); });
    const negN = An.F.filter(f => f.st < 0).length || (K ? K.negativos || 0 : 0);
    const r = { An, n: An.F.length, vl: r2(An.tot), cont, vlC, vf, falt: r2(falt), sobr: r2(sobr), dif: r2(vf - vlC), base: vlC, negN, conUlt: ju !== undefined, obs: r2(obsL.reduce((s, x) => s + x.v, 0)), obsN: obsL.length, difs: difs.sort((a, b) => Math.abs(b.d) - Math.abs(a.d)).slice(0, 15), deK, K };
    if (deK) Object.assign(r, { falt: r2(kc.faltante), sobr: r2(kc.sobrante), dif: r2((Number(kc.sobrante) || 0) - (Number(kc.faltante) || 0)), base: r2(An.tot) });
    r.pct = r.base > 0 ? Math.abs(r.dif) / r.base * 100 : 0;
    return r;
  }

  function sugerencias(S, a) {
    if (!S || !a) return [];
    const out = [], fin = finDe(S, a), G = S.antig, V = MT() && S.mat && S.mat.fm ? MT().vigente(S) : null, mat = V && V.mat > 0 ? V.mat : 0;
    const matTx = d => mat ? ` (${pct(Math.abs(d), mat)} de la materialidad de ${Q(mat)})` : '';
    const add = (id, p, titulo, hallazgo, criterio, implicacion, riesgo, recom) => out.push({ id, area: id[0], titulo, hallazgo, criterio, implicacion, riesgo, recom, prioridad: p === 'A' ? 'Alta' : 'Media', ref: '03.1' });
    const hay = t => !!(G && (G[t] || []).length);
    if (hay('cxc')) {
      const X = calc(G, 'cxc', fin), r = estReg(S, 'cxc'), M = mayor(S, 'cxc');
      if (X.viejo > 0 && X.viejo > Math.max(1, mat * 0.25)) add('C01', 'A', 'Cartera vencida de más de 90 días', `El auxiliar de clientes muestra ${Q(X.viejo)} con más de 90 días al ${fdl(fin)} (${pct(X.viejo, X.tot)} de la cartera) y ${Q(r)} de estimación registrada.`, 'La cartera vencida debe gestionarse y evaluarse para determinar su recuperabilidad.', 'Cuentas por cobrar sobrevaluadas.', 'Saldos que no se van a cobrar presentados como activo.', 'Gestionar el cobro, documentar la evaluación y ajustar la estimación.');
      if (X.est - r >= 1) add('C02', 'A', 'Estimación de incobrables menor a la que indica la antigüedad', `La estimación de cuentas de cobro dudoso registrada es ${Q(r)}, y la antigüedad de la cartera sugiere ${Q(X.est)}. Faltan ${Q(r2(X.est - r))}${matTx(X.est - r)}.`, 'Las cuentas por cobrar se presentan a su valor recuperable.', 'Activos y resultados sobrevaluados.', 'Pérdidas por incobrables que no se reconocen en el año.', 'Ajustar la estimación con base en antigüedad y experiencia de cobro.');
      if (X.negN) add('C03', 'M', 'Clientes con saldo acreedor', `El auxiliar de clientes tiene ${X.negN} ${X.negN === 1 ? 'saldo contrario' : 'saldos contrarios'} por ${Q(Math.abs(X.neg))}.`, 'Los saldos acreedores de clientes son anticipos o errores y deben presentarse como pasivo.', 'Activo y pasivo subvaluados.', 'Anticipos o cobros duplicados sin registrar correctamente.', 'Analizar cada saldo y reclasificarlo.');
      if (X.top && X.topPct > 20) add('C04', 'M', 'Concentración de la cartera en un cliente', `El cliente «${X.top.n}» concentra el ${X.topPct.toFixed(1)}% de la cartera (${Q(X.top.m)}) al ${fdl(fin)}.`, 'La concentración de crédito debe monitorearse y garantizarse.', 'Riesgo de incobrabilidad concentrado.', 'Si ese cliente no paga, la pérdida es grande para la entidad.', 'Evaluar la solvencia del cliente y fijar un límite de crédito.');
      if (M && Math.abs(M.v - X.tot) >= 1) add('C16', 'A', 'Auxiliar de clientes distinto del mayor', M.ctas.length ? `El auxiliar de clientes suma ${Q(X.tot)} y el mayor registra ${Q(M.v)}. Diferencia de ${Q(Math.abs(r2(M.v - X.tot)))}.` : `El auxiliar de clientes suma ${Q(X.tot)}, pero la balanza no tiene una cuenta de clientes o cuentas por cobrar${M.pedidas.length ? ` (el ERP usa la ${M.pedidas.join(', ')})` : ''}: ese saldo no está registrado en el mayor.`, 'El auxiliar debe conciliar con el mayor.', 'Saldos no confiables.', 'Errores de registro que no se detectan.', 'Conciliar el auxiliar con el mayor cada mes.');
    }
    if (hay('cxp')) {
      const X = calc(G, 'cxp', fin), M = mayor(S, 'cxp');
      if (X.negN) add('A02', 'M', 'Proveedores con saldo deudor', `El auxiliar de proveedores tiene ${X.negN} ${X.negN === 1 ? 'saldo contrario' : 'saldos contrarios'} por ${Q(Math.abs(X.neg))}.`, 'Los saldos deudores de proveedores son anticipos o pagos duplicados.', 'Pasivos subvaluados y activos mal presentados.', 'Pagos duplicados que no se recuperan.', 'Analizar y reclasificar los saldos o recuperar los pagos duplicados.');
      if (X.mas365 > 0) add('A03', 'M', 'Proveedores con saldos de más de un año', `El auxiliar de proveedores tiene ${Q(X.mas365)} con más de 365 días al ${fdl(fin)}.`, 'Los saldos antiguos deben conciliarse con el proveedor y depurarse.', 'Pasivos mal medidos.', 'Deudas que ya no existen o reclamos del proveedor.', 'Conciliar con los proveedores y regularizar.');
      if (M && Math.abs(M.v - X.tot) >= 1) add('A20', 'A', 'Auxiliar de proveedores distinto del mayor', M.ctas.length ? `El auxiliar de proveedores suma ${Q(X.tot)} y el mayor registra ${Q(M.v)}. Diferencia de ${Q(Math.abs(r2(M.v - X.tot)))}.` : `El auxiliar de proveedores suma ${Q(X.tot)}, pero la balanza no tiene una cuenta de proveedores o cuentas por pagar${M.pedidas.length ? ` (el ERP usa la ${M.pedidas.join(', ')})` : ''}: ese saldo no está registrado en el mayor.`, 'El auxiliar debe conciliar con el mayor.', 'Pasivos no confiables.', 'Errores de registro que no se detectan.', 'Conciliar el auxiliar con el mayor cada mes.');
    }
    const I = invCalc(S, fin);
    if (I) {
      const M = mayor(S, 'inv'), r = estReg(S, 'inv'), hayC = I.cont.length || I.deK;
      if (hayC && Math.abs(I.dif) >= 1) add('I01', 'A', 'Diferencia entre el conteo físico y los libros', I.deK ? `El conteo físico del kárdex da faltantes por ${Q(I.falt)} y sobrantes por ${Q(I.sobr)}: diferencia neta de ${Q(Math.abs(I.dif))}${matTx(I.dif)}.` : `El conteo físico valora lo contado en ${Q(I.vf)} y los libros en ${Q(I.vlC)}. Diferencia de ${Q(Math.abs(I.dif))}${matTx(I.dif)}.`, 'El inventario en libros debe coincidir con el conteo físico.', 'Inventario y costo de ventas mal medidos.', 'Pérdidas de inventario sin registrar.', 'Investigar las diferencias, ajustar y reforzar el control de bodega.');
      if (hayC && I.base > 0 && I.falt / I.base * 100 > 2) add('I02', 'A', 'Faltantes de inventario superiores al 2%', `Los faltantes del conteo suman ${Q(I.falt)}, el ${(I.falt / I.base * 100).toFixed(2)}% del inventario en libros contado.`, 'Los faltantes deben investigarse y ajustarse.', 'Pérdidas por robo, merma o error.', 'Que los faltantes sigan sin control.', 'Investigar y reforzar controles.');
      if (I.negN) add('I10', 'A', 'Existencias negativas en el kárdex', `${I.negN} ${I.negN === 1 ? 'artículo tiene' : 'artículos tienen'} existencia negativa en los libros.`, 'No puede haber existencias negativas.', 'Costo de ventas mal calculado.', 'Ventas sin existencia o compras sin registrar.', 'Corregir registros y bloquear ventas sin existencia.');
      if (I.obs > 0 && r < I.obs * 0.5) add('I12', 'A', 'Inventario sin movimiento por más de un año sin estimación', `Hay ${I.obsN} ${I.obsN === 1 ? 'artículo' : 'artículos'} sin movimiento hace más de un año, por ${Q(I.obs)}, y la estimación por obsolescencia registrada es ${Q(r)}.`, 'El inventario se mide al menor entre el costo y el valor neto realizable.', 'Inventario sobrevaluado.', 'Mercadería que ya no se puede vender a su costo.', 'Estimar el deterioro de los artículos de lento movimiento.');
      if (M && Math.abs(M.v - I.vl) >= 1) add('I13', 'A', 'Inventario valorizado distinto del mayor de inventarios', `El inventario valorizado en libros suma ${Q(I.vl)} y el mayor registra ${Q(M.v)}. Diferencia de ${Q(Math.abs(r2(M.v - I.vl)))}.`, 'El auxiliar debe conciliar con el mayor.', 'Inventario no confiable.', 'Errores de costo o de registro que no se detectan.', 'Conciliar el kárdex con el mayor.');
    }
    return out;
  }

  function pendientes(R, fin) {
    const out = [], mesF = fin.slice(0, 7), hasta = e => (e.f ? e.f <= fin : e.m ? e.m <= mesF : true);
    (R.terceros || []).forEach(t => {
      const ev = (t.ev || []).filter(hasta), cargos = ev.filter(e => e.c > 0).map(e => ({ f: e.f || '', x: e.x || '', d: e.d || '', s: e.c })).sort((a, b) => (a.f || '').localeCompare(b.f || ''));
      let resto = 0, ultA = '';
      ev.filter(e => e.a > 0).forEach(e => { let v = e.a; if (e.f && e.f > ultA) ultA = e.f; if (e.d) cargos.filter(k => k.d === e.d).forEach(k => { const u = Math.min(k.s, v); k.s -= u; v -= u; }); resto += v; });
      ev.filter(e => e.c < 0).forEach(e => { resto += -e.c; });
      cargos.forEach(k => { if (resto <= 0) return; const u = Math.min(k.s, resto); k.s -= u; resto -= u; });
      cargos.filter(k => k.s >= 0.005).forEach(k => out.push({ nom: t.nombre || '', nit: t.nit || '', doc: k.x, fecha: k.f, monto: r2(k.s) }));
      if (resto >= 0.005) out.push({ nom: t.nombre || '', nit: t.nit || '', doc: 'Saldo a favor (anticipo o pago de más)', fecha: ultA, monto: r2(-resto) });
    });
    return out.sort((a, b) => nrm(a.nom).localeCompare(nrm(b.nom)) || (a.fecha || '').localeCompare(b.fecha || ''));
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (!Z.a || Z.a.id !== a.id) { Z.erp = null; Z.erpLeido = false; Z.f = 'todos'; Z.q = ''; Z.n = 200; }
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

  async function leerERP(forzar) {
    if (Z.erpLeido && !forzar) return Z.erp;
    Z.erpLeido = true; Z.erp = null;
    const c = A.cliDe(Z.a.cliente_id); if (!c || !A.antigERP) return null;
    try { Z.erp = await A.antigERP(c, Z.a.anio); } catch (x) { Z.erp = null; }
    return Z.erp;
  }
  const hayERP = t => !!(Z.erp && Z.erp[t] && (Z.erp[t].terceros || []).length);
  function ponerERP(t) {
    const G = ase(Z.S), R = Z.erp[t], fin = finDe(Z.S, Z.a), L = pendientes(R, fin);
    G[t] = L; G.de[t] = { origen: 'erp', nombre: t === 'cxc' ? 'Del ERP (Consultas › Clientes)' : 'Del ERP (Consultas › Proveedores)', en: A.hoyISO(), por: A.iniciales(), mes: Z.erp.mes || '', ctas: (R.ctas || []).map(String), n: L.length };
    return L.length;
  }
  async function invDelKardex() {
    const a = Z.a, c = A.cliDe(a.cliente_id), G = Z.S.antig;
    if (Z.S.inv || G.de.inv || !c || !A.invERP || !A.llevaKardex || !A.llevaKardex(c)) return false;
    let r; try { r = await A.invERP(c, a.anio); } catch (x) { return false; }
    if (!r || !(r.productos || []).length) return false;
    const k = r.conteo;
    Z.S.inv = { origen: 'erp', nombre: 'Del ERP (Su contabilidad › Inventario, kárdex)', en: A.hoyISO(), por: A.iniciales(), hdr: ['Producto', 'Unidad', 'Existencia', 'Costo promedio', 'Total'], rol: { prod: 0, pres: 1, stock: 2, costo: 3, total: 4 }, otros: [], totDoc: null, corte: `${a.anio}-12-31`, dias: 180, conteo: {}, muestra: [],
      rows: r.productos.map(p => [p.nombre || '', p.unidad || '', Math.round((Number(p.cantidad) || 0) * 10000) / 10000, Math.round((Number(p.costo) || 0) * 10000) / 10000, r2(p.valor)]),
      kardex: { total: r2(r.total), sinInicial: !!r.sinInicial, negativos: r.negativos || 0, porRevisar: r.porRevisar || 0, conteo: k ? { total: r2(k.total), faltante: r2(k.faltante), sobrante: r2(k.sobrante), contados: k.contados || 0, sinContar: k.sinContar || 0, quien: k.quien || '' } : null } };
    G.de.inv = { origen: 'erp', en: A.hoyISO(), por: A.iniciales() };
    return true;
  }
  async function llenarSolo() {
    if (!E().puedeEditar(Z.a)) return;
    const G = ase(Z.S), vacia = t => !G[t].length && !(G.de[t] && G.de[t].origen);
    if (!['erp', 'rehacer'].includes(Z.a.origen) || (!vacia('cxc') && !vacia('cxp') && (Z.S.inv || G.de.inv))) { await leerERP(); return; }
    await leerERP(); const n = [];
    ['cxc', 'cxp'].forEach(t => { if (vacia(t) && hayERP(t)) { ponerERP(t); n.push(t === 'cxc' ? 'clientes' : 'proveedores'); } });
    if (await invDelKardex()) n.push('inventario del kárdex');
    if (n.length && await guardar()) A.aviso(`Se llenó con la contabilidad del ERP (${n.join(', ')}): lo pendiente al ${fdl(finDe(Z.S, Z.a))}. Queda fijo en la auditoría.`, 7000);
  }

  async function pintar(cn) {
    const T = 'Antigüedad e inventario';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) { await cargar(a); await llenarSolo(); } } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">03.1</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre la lista de tus auditorías">Ir a Mis auditorías</button></div></section></div>`; return; }
    dibujar(cn);
  }

  const kpi = (l, v, s, cls) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b class="${cls || ''}">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  const bt = (txt, data, title, cls) => `<button type="button" class="m-btn ${cls || 'm-btn-secundario'} m-btn-sm" ${data} title="${esc(title)}">${txt}</button>`;
  const difTx = (M, v) => { if (!M) return 'Sin balanza'; if (!M.ctas.length) return 'Sin cuenta'; return Q(M.v); };
  const difSub = (M, v) => { if (!M) return 'Tráela o impórtala en «Balanza y estados».'; if (!M.ctas.length) return 'La balanza no tiene una cuenta que se reconozca.'; const d = r2(v - M.v); return Math.abs(d) < 1 ? 'Coincide con el auxiliar' : `<span class="aud-lb-mal">Diferencia ${Q(d)}</span>`; };

  function htmlCtas(M, t) {
    if (!M) return `<section class="aud-card"><h3>Cruce con el mayor</h3><p class="m-texto-suave">Sin balanza en la auditoría. Tráela del ERP o impórtala para ver el saldo del mayor y la diferencia.</p><div class="aud-acc">${bt('Ir a Balanza y estados', 'data-aud-ir="aud-balanza"', 'Abre Balanza y estados preliminares (02.2)')}</div></section>`;
    const como = M.como === 'erp' ? `Las cuentas que el ERP usa para ${t === 'cxc' ? 'Clientes' : 'Proveedores'}.` : t === 'inv' ? 'Las cuentas de la balanza de inventarios, existencias o mercaderías (sin estimaciones).' : `Las cuentas de la balanza que por su nombre son de ${t === 'cxc' ? 'clientes o cuentas por cobrar (sin estimaciones ni relacionadas)' : 'proveedores o cuentas por pagar (sin relacionadas ni préstamos)'}.${M.pedidas.length ? ' Las cuentas del ERP no están en esta balanza.' : ''}`;
    return `<section class="aud-card"><h3>Cruce con el mayor</h3><p class="m-texto-suave">${como}</p>${M.ctas.length ? `<div class="aud-ag-ctas">${M.ctas.map(k => `<div class="aud-ag-cta"><span>${esc(k.cod)}</span><span>${esc(k.nom)}</span><span class="n">${Q(k.v)}</span></div>`).join('')}<div class="aud-ag-cta aud-ag-tot"><span></span><span>Total del mayor</span><span class="n">${Q(M.v)}</span></div></div>` : '<p class="m-texto-suave">Ninguna cuenta de la balanza coincide.</p>'}</section>`;
  }

  function htmlHal(S, t) {
    const L = sugerencias(S, Z.a).filter(x => AREA[x.area] === t), st = x => ((S.hallSug || {})['ant:' + x.id] || {}).e || '';
    return `<section class="aud-card"><h3>Hallazgos que salen</h3>${L.length ? `<div class="aud-ag-hls">${L.map(x => `<div class="aud-ag-hl"><span class="aud-ag-hid">${esc(x.id)}</span><span><b>${esc(x.titulo)}</b><small>${esc(x.hallazgo)}</small></span><span class="aud-chip ${st(x) === 'agregado' ? 'ok' : st(x) === 'descartado' ? '' : 'medio'}">${st(x) === 'agregado' ? 'Agregado' : st(x) === 'descartado' ? 'Descartado' : 'Prioridad ' + esc(x.prioridad)}</span></div>`).join('')}</div><div class="aud-acc">${bt('Ver en Hallazgos sugeridos', 'data-aud-ir="aud-halsug"', 'Abre Hallazgos sugeridos (05.4) para agregarlos o descartarlos')}</div>` : '<p class="m-texto-suave">Con lo de esta pestaña no sale ningún hallazgo.</p>'}</section>`;
  }

  function filasAux(t, X, fin) {
    const G = Z.S.antig, L = G[t].map((x, i) => ({ x, i, d: x.fecha ? dias(x.fecha, fin) : null }));
    const F = { todos: ['Todos', L], m90: ['Más de 90 días', L.filter(z => z.d !== null && z.d > 90)], m365: ['Más de 365 días', L.filter(z => z.d !== null && z.d > 365)], neg: ['Saldos contrarios', L.filter(z => num(z.x.monto) < 0)], sinf: ['Sin fecha', L.filter(z => !z.x.fecha)] };
    Object.keys(F).forEach(k => { if (k !== 'todos' && !F[k][1].length) delete F[k]; });
    if (!F[Z.f]) Z.f = 'todos';
    const q = nrm(Z.q); let V = F[Z.f][1]; if (q) V = V.filter(z => nrm([z.x.nom, z.x.nit, z.x.doc].join(' ')).includes(q));
    return { F, V, L };
  }
  function htmlLista(t) {
    const G = Z.S.antig, fin = finDe(Z.S, Z.a), de = G.de[t] || {}, ed = E().puedeEditar(Z.a), lapiz = ed && de.origen !== 'erp', { V, L } = filasAux(t, null, fin), q = QUIEN[t];
    const fila = z => `<div class="aud-ag-f${z.d !== null && z.d > 90 ? ' aud-ag-viejo' : ''}"><span class="aud-ag-p"><small>${q[0]}</small>${esc(z.x.nom || '(sin nombre)')}</span><span><small>NIT</small>${esc(z.x.nit || '—')}</span><span><small>Documento</small>${esc(z.x.doc || '—')}</span><span><small>Fecha</small>${z.x.fecha ? esc(fdl(z.x.fecha)) : '—'}</span><span class="n${num(z.x.monto) < 0 ? ' aud-lb-mal' : ''}"><small>Saldo</small>${Q(num(z.x.monto))}</span><span class="n${z.d !== null && z.d > 90 ? ' aud-lb-mal' : ''}"><small>Días</small>${z.d === null ? '—' : z.d}</span><span class="aud-ag-ed">${lapiz ? `<button type="button" class="m-icono-btn" data-ag-e="${z.i}" aria-label="Editar la línea de ${esc(z.x.nom || 'sin nombre')}" title="Editar o quitar esta línea">✎</button>` : ''}</span></div>`;
    return `<small class="m-texto-suave" data-ag-cnt>${V.length} de ${L.length}</small><div class="aud-ag-t"><div class="aud-ag-f aud-ag-cab"><span>${q[0]}</span><span>NIT</span><span>Documento</span><span>Fecha</span><span class="n">Saldo</span><span class="n">Días</span><span></span></div>${V.slice(0, Z.n).map(fila).join('') || '<p class="m-texto-suave">Nada con ese filtro.</p>'}</div>${V.length > Z.n ? `<div class="aud-acc">${bt(`Ver ${Math.min(300, V.length - Z.n)} más`, 'data-ag-mas', 'Muestra más líneas del auxiliar')}</div>` : ''}`;
  }

  function htmlCxx(t) {
    const S = Z.S, G = S.antig, fin = finDe(S, Z.a), de = G.de[t] || {}, X = calc(G, t, fin), M = mayor(S, t), ed = E().puedeEditar(Z.a), q = QUIEN[t], reg = t === 'cxc' ? estReg(S, 'cxc') : 0, erp = hayERP(t);
    const origen = de.origen === 'erp' ? `${esc(de.nombre)} · foto del ${esc(fdl(de.en))}${de.por ? ' (' + esc(de.por) + ')' : ''} · lo pendiente al ${esc(fdl(fin))} por documento${de.mes && de.mes < fin.slice(0, 7) ? ` · <b>el ERP tenía datos hasta ${esc(mesTx(de.mes))}</b>` : ''}` : de.origen === 'archivo' ? `«${esc(de.nombre)}» · cargado el ${esc(fdl(de.en))}${de.por ? ' (' + esc(de.por) + ')' : ''}` : de.origen === 'mano' ? `Escrito a mano · ${esc(fdl(de.en))}` : '';
    if (!X.n && de.origen !== 'erp') {
      return `<section class="aud-card"><h3>Auxiliar de ${q[1]}</h3><p class="m-texto-suave">Sin auxiliar. ${erp ? `El ERP tiene los ${q[1]} de este cliente: «Traer del ERP» toma lo pendiente al ${esc(fdl(fin))} por documento. ` : de.origen === 'quitado' ? '' : Z.a.origen === 'erp' ? `El ERP no tiene ${q[1]} a crédito de este cliente: ` : ''}«Importar Excel o CSV» con el auxiliar que da el cliente (nombre, NIT, documento, fecha y saldo).</p>
        ${ed ? `<div class="aud-acc">${erp ? bt('Traer del ERP', 'data-ag-erp', `Toma del ERP lo pendiente al ${fdl(fin)} por documento`, 'm-btn-primario') : ''}${bt('Importar Excel o CSV', 'data-ag-imp', 'Carga el auxiliar desde un archivo del cliente', erp ? '' : 'm-btn-primario')}${bt('＋ Agregar línea', 'data-ag-add', 'Escribe una línea a mano')}</div>` : ''}</section>`;
    }
    const tasas = G.tasas, ests = X.B.map((v, i) => r2(Math.max(0, v) * num(tasas[i]) / 100));
    const tr = `<div class="aud-ag-tr">${ANT_B.map((b, i) => `<div class="aud-ag-tb${i >= 3 && X.B[i] ? ' aud-ag-tbv' : ''}"><span class="aud-eti">${b[2]} días</span><b>${Q(X.B[i])}</b><small>${pct(X.B[i], X.tot)}</small>${t === 'cxc' ? `<label class="aud-ag-tasa"><span>Tasa %</span><input type="text" inputmode="decimal" data-ag-tasa="${i}" value="${esc(String(tasas[i]))}" aria-label="Tasa de estimación de ${b[2]} días" ${ed ? '' : 'disabled'}></label><small data-ag-est="${i}">Estimación ${Q(ests[i])}</small>` : ''}</div>`).join('')}</div>`;
    const { F } = filasAux(t, X, fin);
    return `<div class="aud-kpis">${kpi('Total del auxiliar', Q(X.tot), `${X.n} ${X.n === 1 ? 'documento' : 'documentos'} de ${X.nTer} ${X.nTer === 1 ? q[2] : q[1]}`)}${kpi('Contra el mayor', difTx(M, X.tot), difSub(M, X.tot))}${kpi('Con más de 90 días', Q(X.viejo), X.tot > 0 ? pct(X.viejo, X.tot) + ' del total' : '', X.viejo > 0 ? 'aud-lb-mal' : '')}${t === 'cxc' ? `<div class="aud-card aud-kpi"><span class="aud-eti">Estimación sugerida</span><b data-ag-estT>${Q(X.est)}</b><small data-ag-estS>Registrada ${Q(reg)}${X.est - reg >= 1 ? ' · faltan ' + Q(r2(X.est - reg)) : ''}</small></div>` : kpi('Más de 365 días', Q(X.mas365), X.top ? `Más grande: ${esc(X.top.n)} (${X.topPct.toFixed(1)}%)` : '')}</div>
      <section class="aud-card"><h3>Antigüedad al ${esc(fdl(fin))}</h3>${tr}${X.negN ? `<p class="aud-ag-av">${X.negN} ${X.negN === 1 ? 'saldo contrario' : 'saldos contrarios'} por ${Q(X.neg)}.</p>` : ''}${X.sinFecha ? `<p class="m-texto-suave">${X.sinFecha} ${X.sinFecha === 1 ? 'línea sin fecha se cuenta' : 'líneas sin fecha se cuentan'} como corriente.</p>` : ''}${t === 'cxc' && X.top ? `<p class="m-texto-suave">Cliente más grande: ${esc(X.top.n)}, ${Q(X.top.m)} (${X.topPct.toFixed(1)}% de la cartera).</p>` : ''}${t === 'cxc' ? '<p class="m-texto-suave">La estimación sugerida aplica la tasa de cada tramo a su saldo; se guarda sola al escribir.</p>' : ''}</section>
      ${htmlCtas(M, t)}
      <section class="aud-card"><h3>Auxiliar de ${q[1]}</h3><p class="m-texto-suave">${origen}</p>
        <div class="erp-chips" role="group" aria-label="Filtro">${Object.entries(F).map(([k, [n, l]]) => `<button type="button" class="m-chip" data-ag-f="${k}" aria-pressed="${Z.f === k}" title="Muestra ${esc(n.toLowerCase())}">${esc(n)} · ${l.length}</button>`).join('')}</div>
        ${X.n > 10 ? `<div class="aud-lb-filtros"><label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-ag-q placeholder="Buscar ${q[2]}, NIT o documento" value="${esc(Z.q)}"></label></div>` : ''}
        <div data-ag-lista>${htmlLista(t)}</div>
        ${ed && de.origen !== 'erp' ? `<div class="aud-acc">${bt('＋ Agregar línea', 'data-ag-add', 'Escribe una línea a mano')}</div>` : ''}</section>
      ${htmlHal(S, t)}
      <details class="aud-card aud-mas"><summary><b>Más</b><small>${erp ? 'Volver a traer del ERP, ' : ''}reemplazar con un archivo y quitar</small></summary><div class="aud-acc">${ed ? `${erp ? bt(de.origen === 'erp' ? 'Volver a traer del ERP' : 'Traer del ERP', 'data-ag-erp', 'Cambia el auxiliar por lo pendiente que tiene hoy el ERP') : ''}${bt('Reemplazar con Excel o CSV', 'data-ag-imp', 'Cambia el auxiliar por el de un archivo')}${bt('Quitar', 'data-ag-quitar', 'Quita el auxiliar de esta pestaña (queda en el historial)')}` : '<span class="m-texto-suave">Solo ver.</span>'}</div></details>`;
  }

  function htmlInv() {
    const S = Z.S, fin = finDe(S, Z.a), I = invCalc(S, fin), ed = E().puedeEditar(Z.a);
    if (!I) return `<section class="aud-card"><h3>Inventario y conteo físico</h3><p class="m-texto-suave">El inventario y su conteo se trabajan en «Inventario (02.2)»: del kárdex del ERP o del archivo del cliente, con la muestra para el conteo. Aquí sale el cruce de lo contado contra los libros y contra el mayor.</p><div class="aud-acc">${bt('Ir a Inventario (02.2)', 'data-aud-ir="aud-inventario"', 'Abre Inventario (02.2) para traer o subir el inventario', 'm-btn-primario')}</div></section>`;
    const M = mayor(S, 'inv'), V = S.inv, K = I.K, cont = I.cont, q = nrm(Z.q);
    let L = cont.slice().sort((a, b) => Math.abs((b.fis - b.st) * b.co) - Math.abs((a.fis - a.st) * a.co)); if (q) L = L.filter(f => nrm(f.cod + ' ' + f.prod).includes(q));
    const fila = f => { const d = r2((f.fis - f.st) * f.co); return `<div class="aud-ag-f aud-ag-fi"><span><small>Código</small>${esc(f.cod || '—')}</span><span class="aud-ag-p"><small>Producto</small>${esc(f.prod || '')}</span><span class="n"><small>Libros</small>${esc(String(Math.round(f.st * 10000) / 10000))}</span><span class="n"><small>Físico</small>${esc(String(Math.round(f.fis * 10000) / 10000))}</span><span class="n"><small>Costo</small>${Q(f.co)}</span><span class="n${Math.abs(d) >= 0.01 ? ' aud-lb-mal' : ''}"><small>Diferencia</small>${Math.abs(d) >= 0.01 ? Q(d) : '✓'}</span></div>`; };
    const conteo = cont.length ? `<section class="aud-card"><h3>Conteo de inventario</h3><p class="m-texto-suave">${cont.length} de ${I.n} productos contados en «Inventario (02.2)», ordenados por la diferencia más grande.</p>${cont.length > 10 ? `<div class="aud-lb-filtros"><label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-ag-q placeholder="Buscar producto o código" value="${esc(Z.q)}"></label></div>` : ''}<div data-ag-lista>${htmlListaInv(L, fila)}</div><div class="aud-acc">${bt('Contar en Inventario (02.2)', 'data-aud-ir="aud-inventario"', 'Abre Inventario (02.2) para escribir lo contado')}</div></section>`
      : `<section class="aud-card"><h3>Conteo de inventario</h3><p class="m-texto-suave">${I.deK ? `Sin conteo en «Inventario (02.2)». Se usa el conteo físico del kárdex del ERP al cierre (${K.conteo.contados} contados${K.conteo.quien ? ', contó ' + esc(K.conteo.quien) : ''}).` : 'Todavía no hay conteo. En «Inventario (02.2)» se elige la muestra y se escribe lo contado; aquí sale el cruce.'}</p><div class="aud-acc">${bt(ed ? 'Elegir muestra y contar en 02.2' : 'Ver Inventario (02.2)', 'data-aud-ir="aud-inventario"', 'Abre Inventario (02.2)', I.deK ? '' : 'm-btn-primario')}</div></section>`;
    const kc = I.deK ? 'Conteo del kárdex' : cont.length ? Q(I.vf) : 'Sin conteo';
    return `<div class="aud-kpis">${kpi('Valor según libros', Q(I.vl), `${I.n} productos · ${esc(V.nombre || '')}`)}${kpi('Contra el mayor', difTx(M, I.vl), difSub(M, I.vl))}${kpi('Valor contado', kc, cont.length ? `Libros de lo contado ${Q(I.vlC)} · diferencia ${Q(I.dif)} (${I.pct.toFixed(2)}%)` : I.deK ? `Diferencia neta ${Q(I.dif)} (${I.pct.toFixed(2)}%)` : 'Se cuenta en Inventario (02.2)', Math.abs(I.dif) >= 1 ? 'aud-lb-mal' : '')}${kpi('Faltantes · sobrantes', `${Q(I.falt)} · ${Q(I.sobr)}`, `${I.negN} con existencia negativa · ${I.conUlt ? `${I.obsN} sin movimiento hace más de un año (${Q(I.obs)})` : 'sin la fecha del último movimiento'}`)}</div>
      ${conteo}
      ${I.difs.length ? `<section class="aud-card"><h3>Mayores diferencias</h3><div class="aud-ag-ctas">${I.difs.map(o => `<div class="aud-ag-cta"><span>${esc(o.f.cod || '—')}</span><span>${esc(o.f.prod || '')}</span><span class="n${o.d ? ' aud-lb-mal' : ''}">${Q(o.d)}</span></div>`).join('')}</div></section>` : ''}
      ${htmlCtas(M, 'inv')}
      ${htmlHal(S, 'inv')}`;
  }
  function htmlListaInv(L, fila) { return `<div class="aud-ag-t aud-ag-ti"><div class="aud-ag-f aud-ag-fi aud-ag-cab"><span>Código</span><span>Producto</span><span class="n">Libros</span><span class="n">Físico</span><span class="n">Costo</span><span class="n">Diferencia</span></div>${L.slice(0, Z.n).map(fila).join('') || '<p class="m-texto-suave">Nada con esa búsqueda.</p>'}</div>${L.length > Z.n ? `<div class="aud-acc">${bt(`Ver ${Math.min(300, L.length - Z.n)} más`, 'data-ag-mas', 'Muestra más productos')}</div>` : ''}`; }

  function dibujar(cn) {
    const a = Z.a, ed = E().puedeEditar(a); ase(Z.S);
    if (!TABS.some(x => x[0] === Z.tab)) Z.tab = 'cxc';
    const t = Z.tab, n = k => k === 'inv' ? ((Z.S.inv && (Z.S.inv.rows || []).length) || 0) : Z.S.antig[k].length;
    const tabs = `<div class="aud-fp-tabs" role="tablist" aria-label="Pestañas">${TABS.map(([k, x]) => `<button type="button" role="tab" aria-selected="${t === k}" class="m-btn m-btn-sm ${t === k ? 'm-btn-primario' : 'm-btn-secundario'}" data-ag-tab="${k}" title="Abre ${esc(x.toLowerCase())}">${esc(x)}${n(k) ? ` (${n(k)})` : ''}</button>`).join('')}</div>`;
    cn.innerHTML = A.encabezado('AuditOS', 'Antigüedad e inventario') + `<div class="aud-app aud-ag">
      <section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">03.1 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>Antigüedad de saldos e inventario</h2><p>El auxiliar de clientes y de proveedores, de la contabilidad del ERP o del archivo del cliente, y el conteo físico de «Inventario (02.2)». Calcula la antigüedad, la estimación sugerida, los saldos contrarios, la concentración y las diferencias contra el mayor, y sugiere los hallazgos.</p></div></section>
      ${tabs}${t === 'inv' ? htmlInv() : htmlCxx(t)}
      ${ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
  }
  function repintarLista(cn) {
    const box = cn.querySelector('[data-ag-lista]'); if (!box) return;
    if (Z.tab === 'inv') { const I = invCalc(Z.S, finDe(Z.S, Z.a)), q = nrm(Z.q); if (!I) return; let L = I.cont.slice().sort((a, b) => Math.abs((b.fis - b.st) * b.co) - Math.abs((a.fis - a.st) * a.co)); if (q) L = L.filter(f => nrm(f.cod + ' ' + f.prod).includes(q)); quieto(cn, () => { box.innerHTML = htmlListaInv(L, f => { const d = r2((f.fis - f.st) * f.co); return `<div class="aud-ag-f aud-ag-fi"><span><small>Código</small>${esc(f.cod || '—')}</span><span class="aud-ag-p"><small>Producto</small>${esc(f.prod || '')}</span><span class="n"><small>Libros</small>${esc(String(Math.round(f.st * 10000) / 10000))}</span><span class="n"><small>Físico</small>${esc(String(Math.round(f.fis * 10000) / 10000))}</span><span class="n"><small>Costo</small>${Q(f.co)}</span><span class="n${Math.abs(d) >= 0.01 ? ' aud-lb-mal' : ''}"><small>Diferencia</small>${Math.abs(d) >= 0.01 ? Q(d) : '✓'}</span></div>`; }); }); return; }
    quieto(cn, () => { box.innerHTML = htmlLista(Z.tab); });
  }
  function refrescarTasas(cn) {
    const G = Z.S.antig, X = calc(G, 'cxc', finDe(Z.S, Z.a)), reg = estReg(Z.S, 'cxc');
    X.B.forEach((v, i) => { const s = cn.querySelector(`[data-ag-est="${i}"]`); if (s) s.textContent = 'Estimación ' + Q(r2(Math.max(0, v) * num(G.tasas[i]) / 100)); });
    const b = cn.querySelector('[data-ag-estT]'), s = cn.querySelector('[data-ag-estS]'); if (b) b.textContent = Q(X.est); if (s) s.textContent = `Registrada ${Q(reg)}${X.est - reg >= 1 ? ' · faltan ' + Q(r2(X.est - reg)) : ''}`;
  }

  function importar(cn, t) {
    const i = document.createElement('input'); i.type = 'file'; i.accept = '.xlsx,.xls,.ods,.csv,.txt,.tsv';
    i.onchange = async () => {
      const f = i.files[0]; if (!f) return; let rows;
      try { rows = await C().leerTablaArchivo(f); } catch (e) { A.aviso('No se pudo leer el archivo: ' + (e.message || e), 9000); return; }
      const H = C().hdrMap(rows, ANT_SPEC); if (!H || H.n < 2 || H.c.monto === undefined) { A.aviso('No encontré los encabezados esperados (nombre, fecha y saldo).', 8000); return; }
      const c = H.c, out = [], s = (r, k) => c[k] !== undefined ? String(r[c[k]] == null ? '' : r[c[k]]).trim() : '';
      for (let j = H.hi + 1; j < rows.length; j++) { const r = rows[j] || []; if (!r.some(x => String(x == null ? '' : x).trim() !== '')) continue; const m = num(r[c.monto]); if (!m) continue; if (/^total(es)?\b/.test(nrm(s(r, 'nom')))) continue; out.push({ nom: s(r, 'nom'), nit: s(r, 'nit'), doc: s(r, 'doc'), fecha: c.fecha !== undefined ? fechaISO(r[c.fecha]) : '', monto: r2(m) }); }
      if (!out.length) { A.aviso('El archivo no trae líneas con saldo debajo de los encabezados.'); return; }
      if (out.length > 8000) { A.aviso('El archivo tiene más de 8,000 líneas. Divídelo.', 8000); return; }
      const G = ase(Z.S); G[t] = out; G.de[t] = { origen: 'archivo', nombre: f.name, en: A.hoyISO(), por: A.iniciales(), n: out.length }; Z.f = 'todos'; Z.q = ''; Z.n = 200;
      if (await guardar()) { A.aviso(out.length + ' líneas cargadas.'); quieto(cn, () => dibujar(cn)); }
    };
    i.click();
  }
  function hojaLinea(cn, t, idx) {
    const G = ase(Z.S), nueva = idx === null, x = nueva ? { nom: '', nit: '', doc: '', fecha: '', monto: '' } : G[t][idx], q = QUIEN[t];
    const h = A.abrirHoja(nueva ? 'Agregar línea' : 'Editar línea', `<div class="erp-hoja-cuerpo"><div class="aud-ag-hoja">
      <label class="erp-campo aud-ag-ancho"><span>${q[0]}</span><input data-ag-l="nom" value="${esc(x.nom || '')}"></label>
      <label class="erp-campo"><span>NIT</span><input data-ag-l="nit" value="${esc(x.nit || '')}"></label>
      <label class="erp-campo"><span>Documento</span><input data-ag-l="doc" value="${esc(x.doc || '')}"></label>
      <label class="erp-campo"><span>Fecha</span><input type="date" data-ag-l="fecha" value="${esc(x.fecha || '')}"></label>
      <label class="erp-campo"><span>Saldo</span><input type="text" inputmode="decimal" data-ag-l="monto" value="${esc(x.monto === '' ? '' : String(x.monto))}"></label></div></div>`,
      `${nueva ? '' : '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ag-lq title="Quita esta línea del auxiliar">Quitar línea</button>'}<button type="button" class="m-btn m-btn-primario m-btn-sm" data-ag-lok title="Guarda la línea">Guardar</button>`);
    const val = k => h.querySelector(`[data-ag-l="${k}"]`).value.trim();
    h.querySelector('[data-ag-lok]').addEventListener('click', async ev => {
      const b = ev.currentTarget; if (b.disabled) return; const m = num(val('monto'));
      if (!val('nom') && !val('nit')) { A.aviso(`Escribe el ${q[2]} o su NIT.`); return; } if (!m) { A.aviso('Escribe el saldo.'); return; }
      const y = { nom: val('nom'), nit: val('nit'), doc: val('doc'), fecha: /^\d{4}-\d{2}-\d{2}$/.test(val('fecha')) ? val('fecha') : '', monto: r2(m) };
      b.disabled = true; if (nueva) { G[t].push(y); if (!G.de[t] || !G.de[t].origen || G.de[t].origen === 'quitado') G.de[t] = { origen: 'mano', nombre: 'Escrito a mano', en: A.hoyISO(), por: A.iniciales() }; } else G[t][idx] = y;
      if (await guardar()) { h.remove(); quieto(cn, () => dibujar(cn)); } else b.disabled = false;
    });
    const bq = h.querySelector('[data-ag-lq]'); if (bq) bq.addEventListener('click', async () => { G[t].splice(idx, 1); if (await guardar()) { h.remove(); quieto(cn, () => dibujar(cn)); } });
  }

  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-ag');
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return; const ds = b.dataset, t = Z.tab, G = ase(Z.S), q = QUIEN[t] || [];
      if (ds.agTab) { if (Z.tab !== ds.agTab) { Z.tab = ds.agTab; Z.f = 'todos'; Z.q = ''; Z.n = 200; quieto(cn, () => dibujar(cn)); } return; }
      if (ds.agF) { Z.f = ds.agF; Z.n = 200; raiz.querySelectorAll('[data-ag-f]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); repintarLista(cn); return; }
      if ('agMas' in ds) { Z.n += 300; repintarLista(cn); return; }
      if (ds.agE !== undefined) { hojaLinea(cn, t, +ds.agE); return; }
      if ('agAdd' in ds) { hojaLinea(cn, t, null); return; }
      const ya = G[t] && G[t].length ? `${G[t].length} ${G[t].length === 1 ? 'línea' : 'líneas'}${G.de[t] && G.de[t].nombre ? ' de «' + esc(G.de[t].nombre) + '»' : ''}` : '';
      if ('agImp' in ds) { if (ya) A.confirmar('¿Reemplazar el auxiliar?', `Lo que hay ahora (${ya}) se cambia por el archivo que elijas. Queda en el historial de la auditoría.`, 'Elegir el archivo', () => importar(cn, t)); else importar(cn, t); return; }
      if ('agErp' in ds) {
        const ir = async () => { await leerERP(true); if (!hayERP(t)) { A.aviso(`El ERP no tiene ${q[1]} con saldo de este cliente.`, 8000); return; } const n = ponerERP(t); Z.f = 'todos'; Z.q = ''; Z.n = 200; if (await guardar()) { A.aviso(`${n} ${n === 1 ? 'documento pendiente traído' : 'documentos pendientes traídos'} del ERP al ${fdl(finDe(Z.S, Z.a))}. Quedan fijos en la auditoría.`, 8000); quieto(cn, () => dibujar(cn)); } };
        if (ya) A.confirmar('¿Volver a traer del ERP?', `Lo que hay ahora (${ya}) se cambia por lo pendiente que tiene hoy el ERP al ${esc(fdl(finDe(Z.S, Z.a)))}. Queda en el historial de la auditoría.`, 'Traer del ERP', ir); else ir();
        return;
      }
      if ('agQuitar' in ds) { A.confirmar('¿Quitar el auxiliar?', `${!ya ? 'Se quita el auxiliar' : G[t].length === 1 ? 'Se quita la ' + ya : 'Se quitan las ' + ya} de esta pestaña; ya no se llena solo con el ERP (queda en el historial).`, 'Quitar', async () => { G[t] = []; G.de[t] = { origen: 'quitado', en: A.hoyISO(), por: A.iniciales() }; if (await guardar()) { A.aviso('Auxiliar quitado.'); quieto(cn, () => dibujar(cn)); } }); return; }
    });
    raiz.addEventListener('input', e => {
      const el = e.target;
      if (el.matches('[data-ag-tasa]')) { const i = +el.dataset.agTasa, v = el.value.trim(); Z.S.antig.tasas[i] = v === '' ? 0 : num(v); refrescarTasas(cn); despues(); return; }
      if (el.matches('[data-ag-q]')) { Z.q = el.value; Z.n = 200; repintarLista(cn); const c = cn.querySelector('[data-ag-cnt]'); void c; }
    });
  }

  function iniciar(api) { A = api; }
  const MOD = { iniciar, pintar, sugerencias, pendientes, _Z: Z };
  window.MonterrosoAudVistas = window.MonterrosoAudVistas || {};
  window.MonterrosoAudVistas['aud-antig'] = MOD;
})();
