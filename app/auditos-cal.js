window.MonterrosoAudCal = (() => {
  let A = null, MOD = null;
  const Z = { a: null, S: null, base: undefined, por: '', en: '', tm: null, cola: null, vista: 'aud-verificador', fil: null, aid: null, pcc: null, pccBase: undefined, edit: null, ver: {}, car: null, ruta: null };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const E = () => window.MonterrosoAudEnc, C = () => window.MonterrosoAudCifras, CEN = () => window.MonterrosoAudCen, MT = () => window.MonterrosoAudMat;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { if (typeof v === 'number') return v; const f = C() && C().numF; const n = f ? f(v) : Number(String(v || '').replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const fh = t => { const d = new Date(t); return isNaN(d) ? '' : d.toLocaleString('es-GT', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }); };
  const fmt = n => (Math.round((Number(n) || 0) * 100) / 100).toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const FIRMAS = [['elaboro', 'Elaboró'], ['reviso', 'Revisó'], ['autorizo', 'Autorizó']];
  const D45 = '04 Revision y conclusion/04.5 Revision y control de calidad';
  const VISTAS = { 'aud-verificador': 'Verificador de reglas', 'aud-revisor': 'Cambios desde la revisión', 'aud-pcc': 'Políticas de control de calidad' };
  const NIV = [['alto', 'Hay que resolver'], ['medio', 'Conviene revisar'], ['info', 'Informativo']], NIVT = Object.fromEntries(NIV);
  const EST = { propuesta: 'propuesta', aprobada: 'aprobada', rechazada: 'rechazada' };
  const LETN = { A: 'Efectivo y equivalentes', B: 'Inversiones', C: 'Cuentas por cobrar', D: 'Inventarios', E: 'Propiedad, planta y equipo', F: 'Intangibles y otros', AA: 'Cuentas por pagar y proveedores', BB: 'Obligaciones financieras', CC: 'Laborales y provisiones', DD: 'Impuestos por pagar', EE: 'Capital, reservas y resultados', 10: 'Ingresos y ventas', 20: 'Costos de venta', 30: 'Gastos operativos y financieros' };
  const LETA = ['A', 'B', 'C', 'D', 'E', 'F'], LETP = ['AA', 'BB', 'CC', 'DD'];
  const FIJAS = [['fiscal', 'ISR, ISO y reserva legal', 'aud-fiscal'], ['iva', 'IVA y libros de la SAT', 'aud-iva'], ['plan', 'Planilla y prestaciones', 'aud-planilla'], ['teso', 'Tesorería: bancos y caja', 'aud-tesoreria'], ['conf', 'Confirmaciones externas', 'aud-confirmaciones'], ['exped', 'Expedientes de personal', 'aud-expedientes'], ['cump', 'Cumplimiento de leyes', 'aud-cumplimiento'], ['flujo', 'Flujo de efectivo', 'aud-flujo'], ['ecp', 'Cambios en el patrimonio', 'aud-patrimonio'], ['revAj', 'Ajustes y reclasificaciones', 'aud-ajustes'], ['revDif', 'Diferencias de auditoría', 'aud-diferencias'], ['finRaz', 'Analítica final', 'aud-razones'], ['finPost', 'Hechos posteriores y representación', 'aud-posteriores']];
  const OTRAS = [['mat', 'Materialidad', 'aud-materialidad'], ['legal', 'Carpeta legal', 'aud-legal'], ['docs', 'Requerimientos', 'aud-docinicio'], ['indep', 'Independencia', 'aud-indep'], ['balanza', 'Balanza', 'aud-balanza']];
  const firmaDe = (c, k) => { const f = c && c.firmas && c.firmas[k]; if (!f) return null; if (f.nombre) return f; return { nombre: 'Firmado en AuditOS', en: f.f || '', deAuditOS: true }; };
  const cerrada = c => !!firmaDe(c, 'autorizo');
  const yoMail = () => String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
  const yoNom = () => (A.S.yo && A.S.yo.usuario) || A.iniciales();
  const hoy = () => A.hoyISO();
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const sinF = o => JSON.stringify(o, (k, v) => (k === 'firmas' || k === 'papel') ? undefined : v) || '';
  const junta = L => L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' y ' + L[L.length - 1];
  const varios = (L, n) => { n = n || 3; const x = L.filter(Boolean); return x.length <= n ? junta(x) : x.slice(0, n).join(', ') + ' y ' + (x.length - n) + ' más'; };
  const nb = t => String(t).replace(/Q (?=-?\d)/g, 'Q\u00a0');
  const masDias = (f, d) => { const x = new Date(String(f).slice(0, 10) + 'T12:00:00'); x.setDate(x.getDate() + d); return x.toISOString().slice(0, 10); };
  const cedV = c => c.tipo === 'lista' ? 'aud-generales' : c.tipo === 'muestreo' ? 'aud-muestreo' : c.tipo === 'cuest' ? 'aud-cliente' : (c.nivel === 'ci' || ['cicuest', 'entrevista', 'memo', 'matriz'].includes(c.tipo)) ? 'aud-ci' : c.padre === 'GEN' ? 'aud-generales' : 'aud-bg';

  function hojasDe(S) {
    const L = [];
    FIJAS.forEach(([k, t, v]) => { if (S[k] && typeof S[k] === 'object') L.push({ id: k, t, v, h: S[k], f: true }); });
    Object.values(S.cedulas || {}).forEach(c => { if (c && c.ref) L.push({ id: 'c:' + c.ref, t: c.ref + (c.titulo ? ' · ' + c.titulo : ''), v: cedV(c), h: c, f: true, ref: c.tipo === 'lista' ? c.ref : null }); });
    const sm = (S.cent && S.cent.sum) || {}; Object.keys(sm).forEach(k => { if (sm[k]) L.push({ id: 's:' + k, t: 'Sumaria ' + k + (LETN[k] ? ' · ' + LETN[k] : ''), v: 'aud-bg', h: sm[k], f: true, letra: k }); });
    Object.keys(S.ana || {}).forEach(k => { const x = S.ana[k]; if (x) L.push({ id: 'a:' + k, t: 'Analítica de la cuenta ' + k, v: 'aud-bg', h: x, f: true }); });
    if (S.cal) L.push({ id: 'cal', t: 'Verificador de reglas', v: 'aud-verificador', h: S.cal, f: true });
    OTRAS.forEach(([k, t, v]) => { if (S[k]) L.push({ id: k, t, v, h: S[k] }); });
    if ((S.proc || []).length || (S.hitos || []).length) L.push({ id: 'prog', t: 'Programa, plazos y horas', v: 'aud-programa', h: { s: S.secciones, p: S.proc, h: S.hitos, a: S.asig } });
    return L;
  }
  const irDe = x => x.ref ? { v: 'aud-generales', ref: x.ref } : x.letra ? { v: 'aud-bg', letra: x.letra } : { v: x.v };
  function cuadre(S) {
    const X = CEN() ? CEN().cuentas(S) : []; if (!X.length) return null;
    const t = (ks, f) => r2(X.filter(x => ks.includes(x.letra)).reduce((s, x) => s + (Number(x[f]) || 0), 0)), o = {};
    ['conta', 'aud'].forEach(f => { const act = t(LETA, f), pp = r2(t(LETP, f) + t(['EE'], f) + t(['10'], f) - t(['20'], f) - t(['30'], f)); o[f] = { act, pp, d: r2(act - pp) }; });
    o.letras = [...new Set(X.map(x => x.letra).filter(Boolean))]; o.X = X; return o;
  }

  function pccEstado(P) {
    if (!MOD) return [];
    const pol = (P && P.pol) || {}, h = hoy();
    return MOD.map(m => { const g = pol[m.c] || null, s = g && g.s ? g.s : m.s, ph = s.reduce((n, z) => n + (String(z.t || '').match(/_{3,}/g) || []).length, 0), ap = g && g.aprob, ve = ap ? masDias(ap.en, 365) : null;
      const st = !g || !g.s ? (ap ? (ve < h ? 'vencida' : 'ok') : 'modelo') : ap ? (ve < h ? 'vencida' : 'ok') : 'porAprobar';
      return { c: m.c, t: m.t, s, g, st, ph, ve }; });
  }

  function alertas(a, S, X) {
    X = X || {}; const L = [], p = (n, t, d, go) => L.push({ n, t, d: d || '', go: go || null }), y = Number(a.anio), hy = hoy(), m = (MT() && MT().vigente(S)) || {}, hayB = !!(S.balanza && (S.balanza.rows || []).length);
    const cu = hayB ? cuadre(S) : null;
    if (cu) {
      if (Math.abs(cu.conta.d) >= 0.01) p('alto', `La centralizadora no cuadra con los saldos del cliente: activo ${Q(cu.conta.act)} contra pasivo, patrimonio y resultado ${Q(cu.conta.pp)} (diferencia ${Q(cu.conta.d)}).`, 'Centralizadora', { v: 'aud-bg' });
      if (Math.abs(cu.aud.d) >= 0.01) p('alto', `La centralizadora no cuadra según auditoría: diferencia de ${Q(cu.aud.d)}.`, 'Centralizadora', { v: 'aud-bg' });
    }
    if (hayB && MT() && !MT().aprobada(S)) p('alto', 'La materialidad no está definida y aprobada.', 'Materialidad', { v: 'aud-materialidad' });
    const P = S.partidas || [];
    P.filter(x => x.estado !== 'rechazada').forEach(x => { const d = r2((x.lineas || []).reduce((s, l) => s + num(l.debe), 0)), h = r2((x.lineas || []).reduce((s, l) => s + num(l.haber), 0)); if (Math.abs(d - h) >= 0.01) p('alto', `La partida ${x.n} no cuadra: debe ${Q(d)} y haber ${Q(h)}.`, 'Ajustes y reclasificaciones', { v: 'aud-ajustes' }); });
    const res = r2((S.difs || []).reduce((s, x) => s + num(x.res), 0)), ab = Math.abs(res);
    if (m.tol && ab > m.tol) p('alto', `Las diferencias no corregidas (${Q(res)} en resultados) superan el error tolerable de ${Q(m.tol)}.`, 'Diferencias de auditoría', { v: 'aud-diferencias' });
    else if (m.umb && ab > m.umb) p('medio', `Las diferencias no corregidas (${Q(res)} en resultados) superan el umbral de acumulación de ${Q(m.umb)}.`, 'Diferencias de auditoría', { v: 'aud-diferencias' });
    const dv = (S.docs || []).filter(d => ['solicitado', 'parcial'].includes(d.estado) && d.limite && d.limite < hy);
    if (dv.length) p('alto', `${dv.length === 1 ? 'Un documento pedido al cliente venció' : dv.length + ' documentos pedidos al cliente vencieron'} sin recibirse: ${varios(dv.map(d => d.nombre))}.`, 'Requerimientos', { v: 'aud-docinicio' });
    if (a.plazo && /^\d{4}-\d{2}-\d{2}$/.test(a.plazo) && a.plazo < hy && !['firmado', 'archivada'].includes(a.estado)) p('alto', `La entrega del informe venció el ${fdl(a.plazo)}.`, 'Panel de la auditoría', { v: 'aud-inicio' });
    const mm = a.miembros || [];
    if (!mm.some(x => x.rol === 'principal')) p('alto', 'El equipo no tiene auditor principal.', 'Equipo y áreas', { v: 'aud-equipo' });
    if (false) { const e = window.MonterrosoAudIndep.estado(a, S); if (!e.evaluada) p('alto', e.conf < e.n ? `Falta confirmar la independencia (${e.conf} de ${e.n}) y evaluarla.` : 'Falta evaluar la independencia del equipo.', 'Independencia', { v: 'aud-indep' }); else if (e.concl === 'no') p('alto', 'La evaluación concluye que el equipo no es independiente.', 'Independencia', { v: 'aud-indep' }); }
    const T = S.teso && S.teso.erp;
    if (T) (T.cuentas || []).forEach(k => { const ms = k.meses || [], df = ms.map((x, i) => x && x.dif != null && Math.abs(x.dif) >= 0.01 ? MES3[i] + ' ' + Q(x.dif) : null).filter(Boolean); if (df.length) p('alto', `${k.t}: los libros no cuadran con el banco ajustado en ${varios(df, 4)}.`, 'Tesorería', { v: 'aud-tesoreria' });
      const u = ms[k.ult] || {}, vj = (u.circL || []).filter(x => x.f && x.f < y + '-06-30'); if (vj.length) p('medio', `${k.t}: ${vj.length === 1 ? 'un cheque sigue' : vj.length + ' cheques siguen'} en circulación con más de seis meses (${Q(r2(vj.reduce((s, x) => s + num(x.m), 0)))}).`, 'Tesorería', { v: 'aud-tesoreria' }); });
    const pr = P.filter(x => x.estado === 'propuesta');
    if (pr.length) p('medio', `${pr.length === 1 ? 'Una partida propuesta espera' : pr.length + ' partidas propuestas esperan'} la aprobación del auditor principal, del encargado o de Administración.`, 'Ajustes y reclasificaciones', { v: 'aud-ajustes' });
    const team = mm.filter(x => x.rol !== 'lector').length;
    hojasDe(S).filter(x => x.f && x.id !== 'cal').forEach(x => { const fz = FIRMAS.filter(([k]) => !firmaDe(x.h, k)).map(([, t]) => '«' + t + '»'); if (fz.length) p('medio', `${x.t}: falta ${junta(fz)}.`, 'Firmas de la hoja', irDe(x));
      const e = firmaDe(x.h, 'elaboro'), r = firmaDe(x.h, 'reviso'); if (team > 1 && e && r && !e.deAuditOS && e.email && e.email === r.email) p('medio', `${x.t}: la misma persona elaboró y revisó.`, 'Firmas de la hoja', irDe(x)); });
    if (cu) { const sm = (S.cent && S.cent.sum) || {}; cu.letras.filter(k => !sm[k]).forEach(k => p('medio', `Sumaria ${k}${LETN[k] ? ' · ' + LETN[k] : ''}: falta «Elaboró», «Revisó» y «Autorizó».`, 'Firmas de la hoja', { v: 'aud-bg', letra: k })); }
    Object.values(S.cedulas || {}).forEach(c => { if (!c || !c.secciones) return; const n = c.secciones.flatMap(s => s.items || []).filter(i => !i.l && String(i.r || '').trim() === 'No' && !String(i.obs || '').trim()).length; if (n) p('medio', `${c.ref}${c.titulo ? ' · ' + c.titulo : ''}: ${n === 1 ? 'una respuesta «No» sin comentario' : n + ' respuestas «No» sin comentario'}.`, 'Papeles de trabajo', c.tipo === 'lista' ? { v: 'aud-generales', ref: c.ref } : { v: cedV(c) }); });
    const CF = (S.conf && S.conf.lista) || [], sr = CF.filter(x => x.status !== 'Recibido');
    if (sr.length) p('medio', `${sr.length} de ${CF.length} confirmaciones sin respuesta: ${varios(sr.map(x => x.tercero || 'sin nombre'))}.`, 'Confirmaciones externas', { v: 'aud-confirmaciones' });
    const PO = S.finPost && S.finPost.post;
    if (PO && PO.erp) { const I = PO.items || {}, n = (PO.erp.lista || []).filter(x => !(I[x.k] || {}).r).length; if (n) p('medio', `${n === 1 ? 'Un movimiento posterior al cierre' : n + ' movimientos posteriores al cierre'} sin revisar.`, 'Hechos posteriores', { v: 'aud-posteriores', tab: 'post' }); }
    const PR = S.proc || [], sinR = PR.filter(x => ['hecho', 'revisado'].includes(x.estado) && !String(x.respuesta || '').trim()).length;
    if (sinR) p('medio', `${sinR === 1 ? 'Un procedimiento hecho' : sinR + ' procedimientos hechos'} sin respuesta de auditoría.`, 'Programa de auditoría', { v: 'aud-programa' });
    (S.hitos || []).filter(h => !h.hecho && h.f && h.f < hy).forEach(h => p('medio', `Plazo vencido: ${h.n} (${fdl(h.f)}).`, 'Plazos y horas', { v: 'aud-plazos' }));
    if (X.pcc) { const pe = pccEstado(X.pcc), mal = pe.filter(x => x.st !== 'ok'); if (mal.length) p('medio', `Políticas de control de calidad de la firma sin aprobar o vencidas: ${varios(mal.map(x => x.c), 4)}.`, 'Políticas de la firma', { v: 'aud-pcc' }); const ph = pe.filter(x => x.ph).length; if (ph) p('info', `${ph === 1 ? 'Una política de la firma tiene' : ph + ' políticas de la firma tienen'} espacios por llenar.`, 'Políticas de la firma', { v: 'aud-pcc' }); }
    const pend = PR.filter(x => !['hecho', 'revisado'].includes(x.estado)).length;
    if (pend) p('info', `${pend} de ${PR.length} procedimientos del programa sin terminar.`, 'Programa de auditoría', { v: 'aud-programa' });
    const hx = PR.filter(x => num(x.hEst) > 0 && num(x.hReal) > num(x.hEst)).length;
    if (hx) p('info', `${hx === 1 ? 'Un procedimiento pasa' : hx + ' procedimientos pasan'} las horas estimadas.`, 'Plazos y horas', { v: 'aud-plazos' });
    (X.car || []).filter(c => ['02', '03', '04'].includes(c.k) && !c.listo).forEach(c => { const f = c.falta.filter(z => !['e28', 'e34'].includes(z.paso)); if (f.length) p('info', `Carpeta ${c.k} · ${c.t}: falta ${varios(f.map(z => /^[A-ZÁÉÍÓÚ][a-záéíóúñ]/.test(z.t) ? z.t.charAt(0).toLowerCase() + z.t.slice(1) : z.t))}.`, 'Ruta de la auditoría', { v: f[0].v || 'aud-ruta' }); });
    return L;
  }
  const sinAltos = (a, S) => { try { return !alertas(a, S).some(x => x.n === 'alto'); } catch (x) { return false; } };
  const revOK = (a, S) => !!(S && S.cal && firmaDe(S.cal, 'reviso') && sinAltos(a, S));
  const socioOK = (a, S) => !!(S && S.cal && cerrada(S.cal) && sinAltos(a, S));

  const firStr = h => FIRMAS.map(([k]) => { const z = firmaDe(h, k); return k + '=' + (z ? z.nombre || '' : ''); }).join('|');
  const firPar = (s, k) => { const m = new RegExp('(?:^|\\|)' + k + '=([^|]*)').exec(s || ''); return m ? m[1] : ''; };
  function snap(S) {
    const o = { h: {}, f: {}, p: {}, r: {}, ru: {} };
    hojasDe(S).forEach(x => { o.h[x.id] = hash(sinF(x.h)); if (x.f) o.f[x.id] = firStr(x.h); });
    (S.partidas || []).forEach(p => { if (p.id) o.p[p.id] = p.estado; });
    const cu = S.balanza && (S.balanza.rows || []).length ? cuadre(S) : null; if (cu) cu.X.forEach(x => { if (x.letra) o.r[x.letra] = r2((o.r[x.letra] || 0) + x.aud); });
    Object.entries(S.ruta || {}).forEach(([k, v]) => { if (v && v.e === 'hecho') o.ru[k] = 1; });
    return o;
  }
  function cambios(o, S) {
    const n = snap(S), H = hojasDe(S), por = Object.fromEntries(H.map(x => [x.id, x])), oh = o.h || {}, of = o.f || {}, op = o.p || {}, or = o.r || {}, oru = o.ru || {};
    const hojas = []; H.forEach(x => { const id = x.id, nueva = !(id in oh), cam = !nueva && oh[id] !== n.h[id], fir = []; if (x.f && (of[id] || '') !== (n.f[id] || '')) FIRMAS.forEach(([k, t]) => { const a0 = firPar(of[id], k), b0 = firPar(n.f[id], k); if (a0 !== b0) fir.push(b0 ? `firmó «${t}» ${b0}` : `se quitó «${t}»`); }); if (nueva || cam || fir.length) hojas.push({ x, nueva, cam, fir }); });
    const quit = Object.keys(oh).filter(id => !por[id]).length;
    const part = []; (S.partidas || []).forEach(p => { if (!p.id) return; const e0 = op[p.id], tx = `Partida ${p.n}${p.concepto ? ' · ' + p.concepto : ''}`; if (e0 === undefined) part.push(`${tx}: nueva (${EST[p.estado] || p.estado || ''})`); else if (e0 !== p.estado) part.push(`${tx}: ${EST[e0] || e0} → ${EST[p.estado] || p.estado}`); });
    const pq = Object.keys(op).filter(id => !(S.partidas || []).some(p => p.id === id)).length; if (pq) part.push(pq === 1 ? 'Se quitó una partida.' : `Se quitaron ${pq} partidas.`);
    const rub = [...new Set([...Object.keys(or), ...Object.keys(n.r)])].filter(k => Math.abs((n.r[k] || 0) - (or[k] || 0)) >= 0.01).map(k => ({ k, a: or[k] || 0, b: n.r[k] || 0 }));
    const nom = id => { const R = Z.ruta, L = R ? [...(R.RUTA_EXT || []), ...(R.RUTA_INT || [])] : [], p = L.find(z => z[0] === id); return p ? p[2] : id; };
    const ruta = Object.keys(n.ru).filter(k => !oru[k]).map(k => '✓ ' + nom(k)).concat(Object.keys(oru).filter(k => !n.ru[k]).map(k => 'Se desmarcó: ' + nom(k)));
    return { hojas, quit, part, rub, ruta, n: hojas.length + part.length + rub.length + ruta.length + quit };
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (Z.aid !== a.id) { Z.fil = null; Z.aid = a.id; }
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.por = l[0] ? l[0].actualizado_por || '' : ''; Z.en = l[0] ? l[0].actualizado_en || '' : ''; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} };
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; Z.por = r.data.actualizado_por || Z.por; Z.en = r.data.actualizado_en || Z.en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };
  const despues = () => { clearTimeout(Z.tm); Z.tm = setTimeout(enCola, 700); };
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop; fn(); se.scrollTop = y; };
  async function modelo() { if (!MOD) MOD = await fetch('/app/auditos-datos/pcc.json', { cache: 'force-cache' }).then(r => r.json()); return MOD; }
  async function pccCargar() {
    await modelo();
    const l = (await pedir('leer', { tabla: 'aud_config', cliente_id: 'firma' })).data || [], f = l.find(r => r.clave === 'pcc');
    Z.pccBase = f ? f.actualizado_en : undefined; Z.pcc = (f && f.valor && typeof f.valor === 'object') ? f.valor : { pol: {} }; Z.pcc.pol = Z.pcc.pol || {};
  }
  async function pccGuardar() {
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_config', fila: { cliente_id: 'firma', clave: 'pcc', valor: Z.pcc } }, Z.pccBase !== undefined ? { base: Z.pccBase } : {})); Z.pccBase = r.data.actualizado_en; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona cambió las políticas mientras las tenías abiertas: vuelve a abrir la pantalla; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }

  const sinAud = () => `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">04</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre «Mis auditorías» para escoger la auditoría que vas a trabajar">Ir a Mis auditorías</button></div></section></div>`;
  async function pintar(cn, id) {
    Z.vista = VISTAS[id] ? id : 'aud-verificador'; const T = VISTAS[Z.vista];
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    if (Z.vista === 'aud-pcc') { try { await pccCargar(); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; } Z.edit = null; dibujar(cn); return; }
    let a;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + sinAud(); return; }
    try { Z.ruta = await E().ruta(); } catch (x) { Z.ruta = null; }
    if (Z.vista === 'aud-verificador') { try { await pccCargar(); } catch (x) { Z.pcc = null; } try { Z.car = Z.ruta ? E().carpetasDe(a, Z.S, null) : null; } catch (x) { Z.car = null; } }
    dibujar(cn);
  }
  const kpi = (l, v, s, cls) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b class="${cls || ''}">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  const campo = (ruta, v, l, o) => { o = o || {}; return `<label class="erp-campo${o.ancho ? ' aud-cn-ancho' : ''}"><span>${l}</span><textarea rows="${o.area || 3}" data-cl-f="${ruta}" placeholder="${esc(o.ph || '')}" ${o.dis || ''}>${esc(v || '')}</textarea></label>`; };
  function dibujar(cn) {
    let cuerpo;
    if (Z.vista === 'aud-pcc') cuerpo = htmlPcc();
    else { const ed = E().puedeEditar(Z.a); cuerpo = (Z.vista === 'aud-revisor' ? htmlRev(ed) : htmlVer(ed)) + (ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'); }
    cn.innerHTML = A.encabezado('AuditOS', VISTAS[Z.vista]) + `<div class="aud-app aud-im aud-cl">${cuerpo}</div>`;
    enlazar(cn);
  }

  function hojaCal(S) { S.cal = S.cal || {}; S.cal.firmas = S.cal.firmas || {}; return S.cal; }
  function htmlVer(ed) {
    const a = Z.a, S = Z.S, H = S.cal || { firmas: {} }, lk = cerrada(H), dis = !ed || lk ? 'disabled' : '', L = alertas(a, S, { pcc: Z.pcc, car: Z.car }), cnt = k => L.filter(x => x.n === k).length;
    Z.lista = L;
    if (Z.fil === null) Z.fil = NIV.map(([k]) => k).find(k => cnt(k)) || '';
    const V = Z.fil ? L.filter(x => x.n === Z.fil) : L;
    const chip = (k, t, n) => `<button type="button" class="m-btn m-btn-sm ${Z.fil === k ? 'm-btn-primario' : 'm-btn-secundario'}" data-cl-fil="${k}" title="${k ? 'Muestra solo lo de «' + t + '»' : 'Muestra todos los puntos'}" aria-pressed="${Z.fil === k}">${t} (${n})</button>`;
    const fila = x => `<div class="aud-cl-p ${x.n}" data-cl-row><span class="aud-cl-n">${NIVT[x.n]}</span><span><b>${nb(esc(x.t))}</b>${x.d ? `<small>${esc(x.d)}</small>` : ''}</span>${x.go ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cl-ir="${L.indexOf(x)}" title="Abre la pantalla donde se resuelve este punto">Abrir</button>` : '<span></span>'}</div>`;
    const al = cnt('alto');
    return `<section class="aud-card"><h3>Verificador de reglas</h3><p class="m-texto-suave">Revisa solo la auditoría con reglas fijas; no cambia nada y cada punto lleva a su pantalla.</p></section>
      <div class="aud-kpis">${kpi('Hay que resolver', String(al), al ? 'Antes de pasar a Informes' : 'Nada pendiente', al ? 'aud-ce-mal' : 'aud-ce-ok')}${kpi('Conviene revisar', String(cnt('medio')), '')}${kpi('Informativo', String(cnt('info')), '')}</div>
      <section class="aud-card">${L.length ? `<div class="aud-rv-fils">${NIV.map(([k, t]) => chip(k, t, cnt(k))).join('')}${chip('', 'Todos', L.length)}</div>${V.length > 12 ? '<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-cl-q placeholder="Hoja, cuenta, tercero o regla" value=""></label><small data-cl-cnt></small></div>' : ''}<div class="aud-cl-ps">${V.map(fila).join('') || '<p class="m-texto-suave">Nada en este grupo.</p>'}</div>` : '<p class="aud-im-c ok">Las reglas no encuentran nada pendiente en esta auditoría.</p>'}</section>
      ${cierre(H, ed, lk, dis, al)}`;
  }
  function cierre(H, ed, lk, dis, al) {
    const yo = yoMail(), firmas = FIRMAS.map(([f, t]) => { const z = firmaDe(H, f); return `<div class="aud-mt-fi"><span class="aud-eti">${t}</span>${z ? `<b>${esc(z.nombre)}</b><small>${esc(fdl(String(z.en).slice(0, 10)))}</small>${ed && !z.deAuditOS && z.email === yo && (f === 'autorizo' || !lk) ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cl-quitar="${f}" title="Quita tu firma de «${t}»">Quitar mi firma</button>` : ''}` : ed && !lk ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cl-firmar="${f}" title="${f === 'autorizo' ? 'Autoriza la revisión y la cierra; pide confirmar' : 'Firma como quien ' + t.toLowerCase() + ' esta revisión'}">Firmar</button>` : '<small>Sin firmar</small>'}</div>`; }).join('');
    return `<section class="aud-card"><h3>Revisión de los papeles</h3>${al ? '<p class="m-texto-suave">Quedan ' + al + ' por resolver: la ruta no se marca hasta resolverlos.</p>' : ''}<div class="aud-cn-meta">${campo('cal.obs', H.obs, 'Observaciones de la revisión', { ancho: 1, dis })}${campo('cal.conclusion', H.conclusion, 'Conclusión', { ancho: 1, dis })}</div></section>
      <section class="aud-card"><h3>Firmas</h3><div class="aud-mt-fs">${firmas}</div>${lk && window.MonterrosoAuditos.jefe() ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cl-reabrir title="Quita la firma de autorización para volver a editar esta revisión; pide confirmar">Reabrir (quita la autorización)</button></div>' : ''}</section>
      <details class="aud-card aud-mas"><summary><b>Más</b><small>El informe del verificador en PDF${H.papel ? ' (guardado el ' + esc(fdl(String(H.papel.en).slice(0, 10))) + ')' : ''}</small></summary><div class="aud-acc">${ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cl-pdf title="${H.papel ? 'Vuelve a armar' : 'Arma'} el informe del verificador en PDF y lo guarda en la carpeta de la auditoría">${H.papel ? 'Volver a guardar' : 'Guardar'} el informe (PDF)</button>` : ''}${H.papel ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cl-verpdf title="Abre el PDF guardado del informe del verificador">Ver el PDF</button>' : ''}</div></details>`;
  }

  function htmlRev(ed) {
    const a = Z.a, S = Z.S, R = S.calRev || {}, yo = yoMail(), m = R[yo];
    const top = `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">04 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>Cambios desde tu última revisión</h2><p>${m ? 'Tu última revisión: ' + esc(fh(m.ts)) : 'Todavía no has marcado una revisión. Márcala cuando termines de revisar y la próxima vez verás solo lo nuevo'}${Z.en ? ' · Último guardado de la auditoría: ' + esc(fh(Z.en)) + (Z.por ? ' por ' + esc(Z.por) : '') : ''}</p></div><div class="aud-heroe-b">${ed ? '<button type="button" class="aud-btn aud-oro" data-cl-marcar title="Anota tu revisión ahora: la próxima vez solo verás lo que cambió después">Marcar como revisado ahora</button>' : ''}</div></section>`;
    const otros = Object.entries(R).filter(([k]) => k !== yo), ot = otros.length ? `<details class="aud-card aud-mas"><summary><b>Revisiones de los demás</b><small>${otros.length === 1 ? 'Una persona' : otros.length + ' personas'}</small></summary><div class="aud-im-tb">${otros.map(([k, v]) => `<div class="aud-im-f"><span>${esc(v.nombre || k)}<small>${esc(k)}</small></span><span>${esc(fh(v.ts))}</span></div>`).join('')}</div></details>` : '';
    if (!m) return top + ot;
    const X = cambios(m.snap || {}, S);
    if (!X.n) return top + '<section class="aud-card"><p class="aud-im-c ok">Nada cambió desde tu última revisión.</p></section>' + ot;
    const hj = X.hojas.length || X.quit ? `<section class="aud-card"><h3>Hojas (${X.hojas.length})</h3>${X.hojas.length > 12 ? '<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-cl-q placeholder="Hoja o referencia" value=""></label><small data-cl-cnt></small></div>' : ''}<div class="aud-cl-ps">${X.hojas.map((z, i) => `<div class="aud-cl-p cam" data-cl-row><span class="aud-cl-n">${z.nueva ? 'Nueva' : z.cam ? 'Cambió' : 'Firmas'}</span><span><b>${esc(z.x.t)}</b>${z.fir.length ? `<small>${esc(z.fir.join(' · '))}</small>` : ''}</span><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cl-hoja="${i}" title="Abre esta hoja para ver qué cambió">Abrir</button></div>`).join('')}</div>${X.quit ? `<p class="m-texto-suave">${X.quit === 1 ? 'Una hoja ya no está.' : X.quit + ' hojas ya no están.'}</p>` : ''}</section>` : '';
    Z.camb = X;
    const pt = X.part.length ? `<section class="aud-card"><h3>Partidas de ajuste (${X.part.length})</h3><div class="aud-im-tb">${X.part.map(t => `<div class="aud-im-f"><span>${esc(t)}</span></div>`).join('')}</div><div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="aud-ajustes" title="Abre Ajustes para ver las partidas de ajuste">Ir a Ajustes</button></div></section>` : '';
    const rb = X.rub.length ? `<section class="aud-card"><h3>Rubros cuyo saldo según auditoría cambió (${X.rub.length})</h3><div class="aud-cl-rs"><div class="aud-cl-r aud-im-mh"><b>Rubro</b><span class="n">Antes</span><span class="n">Ahora</span><span class="n">Cambio</span></div>${X.rub.map(r => `<div class="aud-cl-r"><b>${esc(r.k)}${LETN[r.k] ? ' · ' + esc(LETN[r.k]) : ''}</b><span class="n" data-t="Antes">${fmt(r.a)}</span><span class="n" data-t="Ahora">${fmt(r.b)}</span><span class="n" data-t="Cambio">${fmt(r2(r.b - r.a))}</span></div>`).join('')}</div></section>` : '';
    const ru = X.ruta.length ? `<section class="aud-card"><h3>Ruta de la auditoría (${X.ruta.length})</h3><div class="aud-im-tb">${X.ruta.map(t => `<div class="aud-im-f"><span>${esc(t)}</span></div>`).join('')}</div></section>` : '';
    return top + `<div class="aud-kpis">${kpi('Hojas', String(X.hojas.length), 'nuevas, cambiadas o con firmas')}${kpi('Partidas', String(X.part.length), '')}${kpi('Rubros', String(X.rub.length), 'con otro saldo')}</div>` + hj + pt + rb + ru + ot;
  }

  function htmlPcc() {
    const jefe = false, P = pccEstado(Z.pcc), ok = P.filter(x => x.st === 'ok').length;
    const est = x => { const g = x.g || {}, ap = g.aprob, ed = g.edit; const t = x.st === 'ok' ? `Aprobada el ${fdl(ap.en)} por ${ap.nombre}; revisarla antes del ${fdl(x.ve)}` : x.st === 'vencida' ? `Aprobada el ${fdl(ap.en)}: ya pasó un año, toca revisarla y aprobarla otra vez` : x.st === 'porAprobar' ? `Adaptada el ${fdl(ed && ed.en)}${ed && ed.nombre ? ' por ' + ed.nombre : ''}: falta aprobarla` : 'Texto de ejemplo de AuditOS: falta adaptarla a la firma y aprobarla'; return t + (x.ph ? ` · ${x.ph === 1 ? 'un espacio' : x.ph + ' espacios'} por llenar` : ''); };
    const fila = x => { const ab = !!Z.ver[x.c], edi = Z.edit && Z.edit.c === x.c;
      const bt = edi ? '' : `<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cl-pver="${x.c}" aria-expanded="${ab}" title="${ab ? 'Oculta' : 'Muestra'} el texto de la política">${ab ? 'Ocultar' : 'Ver'}</button>${jefe ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cl-ped="${x.c}" aria-label="Editar ${esc(x.t)}">✎ Editar</button>${x.st !== 'ok' ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cl-pap="${x.c}" title="${x.st === 'vencida' ? 'Aprueba otra vez la política ya revisada' : 'Aprueba la política'}: queda vigente un año para toda la firma; pide confirmar">${x.st === 'vencida' ? 'Revisada: aprobar' : 'Aprobar'}</button>` : ''}` : ''}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cl-ppdf="${x.c}" title="Baja la política en PDF a Descargas">PDF</button></div>`;
      const fm = edi ? `<div class="aud-cl-ed"><p class="m-texto-suave">Al guardar un cambio la política queda por aprobar otra vez.</p><div class="aud-cn-meta">${Z.edit.s.map((z, i) => `<label class="erp-campo aud-cn-ancho"><span>${esc(z.h || 'Texto')}</span><textarea rows="${Math.min(14, Math.max(3, Math.ceil(String(z.t || '').length / 90) + String(z.t || '').split('\n').length))}" data-cl-ed="${i}">${esc(z.t || '')}</textarea></label>`).join('')}</div><div class="aud-acc"><button type="button" class="m-btn m-btn-primario m-btn-sm" data-cl-pguardar title="Guarda el texto cambiado; la política queda por aprobar otra vez">Guardar</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cl-pcancelar title="Deja la política como estaba, sin guardar los cambios">Cancelar</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cl-pmodelo title="Pone otra vez el texto de ejemplo de AuditOS en el editor; se guarda al tocar Guardar">Volver al texto de ejemplo</button></div></div>` : '';
      return `<div class="aud-cl-pol ${x.st === 'ok' ? 'ok' : ''}"><b>${esc(x.c)}</b><span><strong>${esc(x.t)}</strong><small>${esc(est(x))}</small></span>${bt}${fm}${ab && !edi ? `<div class="aud-fn-prev">${htmlPol(x)}</div>` : ''}</div>`; };
    return `<section class="aud-card"><h3>Políticas de control de calidad</h3><p class="m-texto-suave">Las cuatro de la firma (NIGC 1): las aprueba Administración y se revisan cada año.</p><div class="aud-im-chs"><span class="aud-im-ch ${ok === P.length ? 'ok' : 'av'}">${ok} de ${P.length} aprobadas y al día</span></div>${jefe ? '' : '<p class="m-texto-suave">Solo Administración y Desarrollador las cambian y aprueban.</p>'}</section>
      <div class="aud-cl-pols">${P.map(fila).join('')}</div>`;
  }
  function htmlPol(x) {
    const ap = x.g && x.g.aprob;
    return `<div class="m-doc aud-mt-doc aud-cl-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>${esc(x.t.toUpperCase())}</h1><p>Auditores & Consultores MONTERROSO · ${esc(x.c)} · ${ap ? 'Aprobada el ' + esc(fdl(ap.en)) + ' por ' + esc(ap.nombre) : 'Sin aprobar'}</p></div></header>${x.s.map(z => `${z.h ? `<h2>${esc(z.h)}</h2>` : ''}${String(z.t || '').split(/\n{2,}/).map(pp => pp.trim() ? `<p>${esc(pp.trim()).replace(/\n/g, '<br>')}</p>` : '').join('')}`).join('')}<p class="aud-mt-pie">Auditores & Consultores MONTERROSO</p></div>`;
  }

  function htmlPapel() {
    const a = Z.a, S = Z.S, H = hojaCal(S), L = Z.lista || alertas(a, S, { pcc: Z.pcc, car: Z.car });
    const grupo = ([k, t]) => { const G = L.filter(x => x.n === k); return G.length ? `<h2>${esc(t)} (${G.length})</h2><table><tbody>${G.map(x => `<tr><td>${nb(esc(x.t))}${x.d ? '<br><small>' + esc(x.d) + '</small>' : ''}</td></tr>`).join('')}</tbody></table>` : ''; };
    const fir = FIRMAS.map(([f, t]) => { const z = firmaDe(H, f); return `<div><small>${t}</small><b>${z ? esc(z.nombre) : '&nbsp;'}</b><small>${z ? esc(fdl(String(z.en).slice(0, 10))) : ''}</small></div>`; }).join('');
    return `<div class="m-doc aud-mt-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>VERIFICADOR DE REGLAS</h1><p>${esc(a.entidad)} · período terminado el ${esc(fdl(a.anio + '-12-31'))} · revisado el ${esc(fdl(hoy()))} · Referencia de P/T: CC-VR</p></div></header>${L.length ? NIV.map(grupo).join('') : '<p>Las reglas no encontraron nada pendiente.</p>'}<h2>Observaciones</h2><p>${esc(H.obs || '—')}</p><h2>Conclusión</h2><p>${esc(H.conclusion || '—')}</p><div class="aud-mt-dfi aud-cn-dfi">${fir}</div><p class="aud-mt-pie">Auditores & Consultores MONTERROSO</p></div>`;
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
    const a = Z.a, H = hojaCal(Z.S); if (!a.carpeta && !A.DEMO) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    try { const d = new Date(), nombre = `Verificador de reglas ${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.pdf`;
      const file = new File([await aPdf(htmlPapel())], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return; }
      const sub = a.carpeta.v === 2 ? D45 : 'Originales', r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
      H.papel = Object.assign({}, r, { en: new Date().toISOString(), por: A.iniciales() });
      if (await enCola()) { A.aviso('Guardado en ' + (sub === 'Originales' ? 'Originales' : sub.split('/').pop()) + ': ' + r.nombre, 8000); quieto(cn, () => dibujar(cn)); }
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
  }
  async function polPdf(c) {
    const x = pccEstado(Z.pcc).find(z => z.c === c); if (!x) return;
    try { const nombre = `${x.c} ${nrm(x.t).replace(/[^a-z0-9 ]/g, '').replace(/\b\w/, l => l.toUpperCase())} Monterroso.pdf`, file = new File([await aPdf(htmlPol(x))], nombre, { type: 'application/pdf' }); A.bajarArchivo(file, nombre); A.aviso('La política quedó en Descargas: ' + nombre, 7000); }
    catch (e) { A.aviso('No se pudo armar el PDF: ' + (e.message || e), 9000); }
  }

  function irA(g) {
    if (!g) return;
    if (g.ref) { const G = window.MonterrosoAudGen; if (G && G._Z) { G._Z.a = Z.a; G._Z.ref = g.ref; } }
    if (g.letra) { const K = CEN(); if (K && K._Z) { K._Z.a = Z.a; K._Z.letra = g.letra; K._Z.cta = null; } }
    if (g.tab) { const F = window.MonterrosoAudFin; if (F && F._Z) F._Z.tab = g.tab; }
    A.ir(g.v);
  }
  function poner(S, ruta, v) { const p = ruta.split('.'); let o = S; for (let i = 0; i < p.length - 1; i++) { if (o[p[i]] == null) o[p[i]] = {}; o = o[p[i]]; } o[p[p.length - 1]] = v; }
  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-cl'), redib = () => quieto(cn, () => dibujar(cn));
    raiz.addEventListener('input', ev => { const t = ev.target, d = t.dataset;
      if (d.clF !== undefined) { hojaCal(Z.S); poner(Z.S, d.clF, t.value); despues(); return; }
      if (d.clEd !== undefined && Z.edit) { Z.edit.s[+d.clEd].t = t.value; return; }
      if (d.clQ !== undefined) { const q = nrm(t.value.trim()), R = [...raiz.querySelectorAll('[data-cl-row]')]; let n = 0; R.forEach(r => { const ok = !q || nrm(r.textContent).includes(q); r.hidden = !ok; if (ok) n++; }); const c = raiz.querySelector('[data-cl-cnt]'); if (c) c.textContent = q ? n + ' de ' + R.length : ''; } });
    raiz.addEventListener('change', ev => { if (ev.target.dataset.clF !== undefined) { clearTimeout(Z.tm); enCola(); } });
    raiz.addEventListener('click', async ev => {
      const b = ev.target.closest('button'); if (!b || !raiz.contains(b)) return; const ds = b.dataset;
      if (ds.clFil !== undefined) { Z.fil = ds.clFil; redib(); return; }
      if (ds.clIr !== undefined) { irA((Z.lista[+ds.clIr] || {}).go); return; }
      if (ds.clHoja !== undefined) { const z = Z.camb && Z.camb.hojas[+ds.clHoja]; if (z) irA(irDe(z.x)); return; }
      if ('clMarcar' in ds) { b.disabled = true; const S = Z.S; S.calRev = S.calRev || {}; S.calRev[yoMail()] = { ts: new Date().toISOString(), nombre: yoNom(), snap: snap(S) }; if (await enCola()) { A.aviso('Revisión marcada: la próxima vez verás solo lo nuevo.'); redib(); } else if (b.isConnected) b.disabled = false; return; }
      if (ds.clFirmar) { const H = hojaCal(Z.S), f = ds.clFirmar, al = (Z.lista || []).filter(x => x.n === 'alto').length, go = async () => { H.firmas[f] = { nombre: yoNom(), email: yoMail(), en: new Date().toISOString() }; if (await enCola()) { A.aviso(f === 'autorizo' ? 'Autorizada: queda cerrada.' : 'Firmado.'); redib(); } }; if (f === 'autorizo') A.confirmar(al ? `¿Autorizar con ${al} por resolver?` : '¿Autorizar la revisión?', al ? 'Queda cerrada, pero la ruta no marca la revisión del auditor principal mientras quede algo por resolver.' : 'Queda cerrada hasta que Administración la reabra.', 'Autorizar', go); else go(); return; }
      if (ds.clQuitar) { delete hojaCal(Z.S).firmas[ds.clQuitar]; if (await enCola()) redib(); return; }
      if ('clReabrir' in ds) { A.confirmar('¿Reabrir la revisión?', 'Se quita la firma de autorización. Queda en el historial.', 'Reabrir', async () => { delete hojaCal(Z.S).firmas.autorizo; if (await enCola()) redib(); }); return; }
      if ('clPdf' in ds) { b.disabled = true; await guardarPdf(cn); if (b.isConnected) b.disabled = false; return; }
      if ('clVerpdf' in ds) { const x = Z.S.cal && Z.S.cal.papel; if (x && window.MonterrosoAudLegal) window.MonterrosoAudLegal.verDoc(x); return; }
      if (ds.clPver) { Z.ver[ds.clPver] = !Z.ver[ds.clPver]; redib(); return; }
      if (ds.clPed) { const x = pccEstado(Z.pcc).find(z => z.c === ds.clPed); if (x) { Z.edit = { c: x.c, s: JSON.parse(JSON.stringify(x.s)) }; Z.ver[x.c] = false; redib(); } return; }
      if ('clPcancelar' in ds) { Z.edit = null; redib(); return; }
      if ('clPmodelo' in ds) { const m = MOD.find(z => z.c === Z.edit.c); Z.edit.s = JSON.parse(JSON.stringify(m.s)); redib(); return; }
      if ('clPguardar' in ds) { const c = Z.edit.c, x = pccEstado(Z.pcc).find(z => z.c === c), s = Z.edit.s.map(z => ({ h: z.h, t: String(z.t || '').trim() })); if (JSON.stringify(s) === JSON.stringify(x.s)) { Z.edit = null; redib(); return; }
        b.disabled = true; const g0 = Z.pcc.pol[c] || {}, g = Object.assign({}, g0, { s, edit: { nombre: yoNom(), email: yoMail(), en: new Date().toISOString() }, aprob: null }); if (g0.aprob) g.antes = (g0.antes || []).concat([g0.aprob]).slice(-10); Z.pcc.pol[c] = g;
        if (await pccGuardar()) { Z.edit = null; A.aviso('Política guardada: falta aprobarla.'); redib(); } else { Z.pcc.pol[c] = g0; if (b.isConnected) b.disabled = false; } return; }
      if (ds.clPap) { const c = ds.clPap; A.confirmar('¿Aprobar la política?', 'Queda vigente un año para toda la firma; después el Verificador avisa que toca revisarla.', 'Aprobar', async () => { const x = pccEstado(Z.pcc).find(z => z.c === c), g0 = Z.pcc.pol[c] || null, g = Object.assign({}, g0 || {}, { s: x.s, aprob: { nombre: yoNom(), email: yoMail(), en: new Date().toISOString() } }); if (g0 && g0.aprob) g.antes = (g0.antes || []).concat([g0.aprob]).slice(-10); Z.pcc.pol[c] = g; if (await pccGuardar()) { A.aviso('Política aprobada.'); redib(); } else { if (g0) Z.pcc.pol[c] = g0; else delete Z.pcc.pol[c]; } }); return; }
      if (ds.clPpdf) { b.disabled = true; await polPdf(ds.clPpdf); if (b.isConnected) b.disabled = false; }
    });
  }
  function iniciar(api) { A = api; }
  return { iniciar, pintar, alertas, revOK, socioOK, _Z: Z };
})();
