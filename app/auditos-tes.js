window.MonterrosoAudTes = (() => {
  let A = null;
  const Z = { nube: new Map(), rec: new Map(), ab: new Map(), colas: new WeakMap(), calc: new WeakMap(), ini: false, lf: 'prin', pf: 'abiertos', sel: new Set() };
  const TIPOS = ['tescaja', 'tesconc', 'tesventa', 'tescompra', 'tesmes', 'tesdia', 'arqueo', 'fondo', 'conciliacion', 'invcot'];
  const PRIN = ['tescaja', 'tesconc', 'tesventa', 'tescompra', 'arqueo', 'fondo', 'conciliacion', 'invcot'];
  const TIPO_N = { tescaja: 'Caja, depósitos y SAT', tesconc: 'Conciliación bancaria automática', tesventa: 'Cotejo de ingresos', tescompra: 'Cotejo de compras', tesmes: 'Desglose del mes', tesdia: 'Desglose del día', arqueo: 'Arqueo de caja', fondo: 'Liquidaciones de fondo', conciliacion: 'Conciliación bancaria', invcot: 'Cotejo del inventario' };
  const FIRMAS = [['elaboro', 'Elaboró'], ['reviso', 'Revisó'], ['autorizo', 'Autorizó']];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const CD_K = ['ce_consulta', 'ce_medicina', 'ce_laborat', 'ce_rx', 'ce_otro', 'em_consulta', 'em_medicina', 'em_laborat', 'em_rx', 'em_otros', 'ho_hospi', 'ho_medicina', 'ho_laborat', 'ho_rx', 'ho_otros', 'preop_grupos', 'donacion', 'otros'];
  const CD_LB = { ce_consulta: 'Consulta', ce_medicina: 'Medicina', ce_laborat: 'Laboratorio', ce_rx: 'RX y USG', ce_otro: 'Otro', em_consulta: 'Consulta', em_medicina: 'Medicina', em_laborat: 'Laboratorio', em_rx: 'RX y USG', em_otros: 'Otros', ho_hospi: 'Hospitalización', ho_medicina: 'Medicina', ho_laborat: 'Laboratorio', ho_rx: 'RX y USG', ho_otros: 'Otros', preop_grupos: 'Preop y grupos', donacion: 'Donación', otros: 'Otros' };
  const COMPRA_DEF = { iva: '612001', exenta: '612002' };
  const RE_MED = /farmac|droguer|laborator|pharma|medic|quirurg|hospitalar|insumos? med|biomed|diagnost|ortoped|oxigeno|reactiv/i, RE_NOMED = /electric|energ|telefon|comunicac|agua potable|combustib|gasolin|seguros?\b|banco/i;
  const RE_CIERRE = /cierre|utilidad del (presente )?ejercicio|p[eé]rdida del (presente )?ejercicio|liquidaci[oó]n de (las )?(cuentas|resultados)/i;
  const BUCKETS = ['Hasta 30 días', '31 a 90 días', '91 a 180 días', 'Más de 180 días'];
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { if (typeof v === 'number') return Number.isFinite(v) ? v : 0; const n = Number(String(v == null ? '' : v).replace(/[Q\s,]/g, '')); return Number.isFinite(n) ? n : 0; };
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const ymTxt = ym => { const [y, m] = String(ym || '').split('-'), n = MESES[+m - 1]; return n ? n.charAt(0).toUpperCase() + n.slice(1) + ' ' + y : String(ym || ''); };
  const dd = (a, b) => Math.round((new Date(String(b).slice(0, 10) + 'T00:00:00') - new Date(String(a).slice(0, 10) + 'T00:00:00')) / 864e5);
  const nrm = s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const ent = n => (Number(n) || 0).toLocaleString('es-GT');
  const cuenta = (n, uno, varios) => `${ent(n)} ${n === 1 ? uno : varios}`;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const E = () => window.MonterrosoAudEnc;
  const activa = () => E() && E().activa ? E().activa() : null;
  const yo = () => String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
  const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const OJO = ico('<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>');
  const LAPIZ = ico('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>');
  const limpioNom = s => String(s || '').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120);

  const ceds = d => (d && d.cedulas) || {};
  const TS = d => (d && d.tes) || {};
  const cheques = d => TS(d).cheques || [];
  const encIni = (V) => ((V.H.S().encargo || {}).ini) || ((V.d.encargo || {}).ini) || (V.a.anio + '-01-01');
  const encFin = (V) => ((V.H.S().encargo || {}).fin) || ((V.d.encargo || {}).fin) || (V.a.anio + '-12-31');
  const lista = d => Object.values(ceds(d)).filter(c => c && c.ref && TIPOS.includes(c.tipo)).sort((x, y) => String(x.ref).localeCompare(String(y.ref), 'es', { numeric: true }));
  const keyDe = c => c.tipo === 'tescaja' ? 'CAJA' : c.tipo === 'tesventa' ? 'V:' + c.cod : c.tipo === 'tescompra' ? 'C:' + c.cod : c.k || '';
  const mesRef = (d, k, ym) => { const r = (TS(d).mesRefs || {})[k + '|' + ym]; return r && ceds(d)[r] ? r : ''; };
  const diaRef = (d, k, f) => { const r = (TS(d).diaRefs || {})[k + '|' + f]; if (r && ceds(d)[r]) return r; const pm = mesRef(d, k, String(f).slice(0, 7)); return pm ? pm + '.' + (+String(f).slice(8, 10)) : ''; };
  function papel(d, ref) {
    const C = ceds(d); if (C[ref] && TIPOS.includes(C[ref].tipo)) return C[ref];
    const i = String(ref || '').lastIndexOf('.'); if (i < 0) return null;
    const pm = ref.slice(0, i), dia = ref.slice(i + 1), m = C[pm]; if (!m || m.tipo !== 'tesmes' || !/^\d{1,2}$/.test(dia) || !m.ym) return null;
    const f = m.ym + '-' + String(+dia).padStart(2, '0'), k = m.k || '';
    return { ref, tipo: 'tesdia', nivel: 'sub', padre: pm, k, f, virtual: true, titulo: (k === 'CAJA' ? 'Caja' : k.startsWith('V:') ? 'Recibos' : 'Facturas') + ' del ' + fdl(f) + ' · ' + String(m.titulo || '').replace(/^.*·\s*/, ''), firmas: {}, obs: '', conclusion: '' };
  }

  const usr = (d, u) => ((d && d.usuarios) || []).find(x => x && x.id === u) || null;
  function firmaNube(d, f) {
    if (!f || typeof f !== 'object') return null;
    if (f.nombre) return Object.assign({}, f, { nube: true });
    const x = usr(d, f.u);
    return { nombre: x ? (x.nombre || x.ini || x.email || 'Firmado en AuditOS') : 'Firmado en AuditOS', email: x && x.email ? String(x.email).trim().toLowerCase() : '', en: f.f || f.en || '', nube: true };
  }
  const firmasNube = (d, F) => { const o = {}; Object.entries(F || {}).forEach(([k, f]) => { if (!FIRMAS.some(z => z[0] === k)) return; const z = firmaNube(d, f); if (z) o[k] = z; }); return o; };
  const deNube = (d, c) => ({ obs: String(c.obs || ''), conclusion: String(c.conclusion || ''), firmas: firmasNube(d, c.firmas), nombres: !!c.nombres });
  const hayAlgo = t => !!(t && (String(t.obs || '').trim() || String(t.conclusion || '').trim() || Object.keys(t.firmas || {}).length || t.nombres));
  const cerradaERP = t => !!(t && t.firmas && t.firmas.autorizo && !t.firmas.autorizo.nube);
  const cerrada = t => !!(t && t.firmas && t.firmas.autorizo);
  const trabajo = (S, d, c) => (S.tesp && S.tesp[c.ref]) || deNube(d, c);
  const asegurar = (S, d, c) => { S.tesp = S.tesp || {}; if (!S.tesp[c.ref]) S.tesp[c.ref] = Object.assign(deNube(d, c), { en: new Date().toISOString(), por: A.iniciales() }); return S.tesp[c.ref]; };
  const estadoTxt = t => { const f = (t && t.firmas) || {}; return f.autorizo ? ['Autorizado', 'n-alto'] : f.reviso ? ['Revisado', 'n-medio'] : f.elaboro ? ['Elaborado', 'n-medio'] : ['Sin firmas', '']; };

  async function nubeDe(a, fresco) {
    const c = Z.nube.get(a.id); if (c && !fresco && Date.now() - c.t < 600000) return c.d;
    const r = await pedir('leer', { tabla: 'aud_nube', cliente_id: a.cliente_id, auditoria_id: a.id }), f = (r.data || [])[0];
    const d = (f && f.data) || null; Z.nube.set(a.id, { d, t: Date.now() }); return d;
  }
  async function estadoDe(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    return { S: (l[0] && l[0].S) || { encargo: {}, ruta: {} }, base: l[0] ? l[0].actualizado_en : undefined };
  }
  function anfitrion(a, X) {
    const v = A.S.vista, ok = z => z && z.a && z.a.id === a.id && z.S;
    const cen = window.MonterrosoAudCen && window.MonterrosoAudCen._Z, evi = window.MonterrosoAudEvi && window.MonterrosoAudEvi._Z, en = E() && E()._Z;
    if ((v === 'aud-bg' || v === 'aud-er') && ok(cen)) return { S: () => cen.S, base: () => cen.base, poner: b => { cen.base = b; }, z: cen, tipo: 'cen' };
    if (v === 'aud-tesoreria' && ok(evi)) return { S: () => evi.S, base: () => evi.base, poner: b => { evi.base = b; }, z: evi, tipo: 'evi' };
    if (en && en.estado && en.estado.auditoria_id === a.id && en.estado.S && (v === 'aud-inicio' || !X)) return { S: () => en.estado.S, base: () => en.estadoBase, poner: b => { en.estadoBase = b; en.estado.actualizado_en = b; }, z: en, tipo: 'enc' };
    if (!X) return null;
    return { S: () => X.S, base: () => X.base, poner: b => { X.base = b; }, z: X, tipo: 'propio' };
  }
  function guardarH(a, H) {
    const run = async () => {
      const S = H.S(), b = H.base();
      try {
        const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S } }, b !== undefined ? { base: b } : {}));
        H.poner(r.data.actualizado_en);
        if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S, t: Date.now() });
        const en = E() && E()._Z; if (H.tipo !== 'enc' && en && en.estado && en.estado.auditoria_id === a.id) en.estado = null;
        return true;
      } catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: cierra y vuelve a abrir para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + (x.message || x), 10000); return false; }
    };
    if ('cola' in H.z) { H.z.cola = (H.z.cola || Promise.resolve()).then(run); return H.z.cola; }
    const p = (Z.colas.get(H.z) || Promise.resolve()).then(run); Z.colas.set(H.z, p); return p;
  }

  const felDocs = d => { const C = Z.calc.get(d) || {}; if (C.fel) return C.fel; const F = (d.fel && d.fel.docs) || {}, nit = String((d.cliente || {}).nit || '').replace(/[\s-]/g, '').toUpperCase(), neg = t => /^NCRE|^NABN/.test(t || '');
    C.fel = Object.entries(F).map(([aut, x]) => { const s = neg(x[1]) ? -1 : 1; return { aut, f: x[0], tipo: x[1], serie: x[2], num: x[3], nitE: x[4], nomE: x[5], idR: x[6], nomR: x[7], anul: x[8] === 'A', tot: s * num(x[10]), iva: s * num(x[11]), lado: nit && x[4] === nit ? 'v' : nit && x[6] === nit ? 'c' : '?' }; }); Z.calc.set(d, C); return C.fel; };
  const movs = d => { const C = Z.calc.get(d) || {}; if (C.movs) return C.movs; const L = [];
    Object.entries(((d.bancos || {}).cuentas) || {}).forEach(([cta, c]) => Object.entries(c.meses || {}).forEach(([ym, m]) => (m.movs || []).forEach((x, i) => L.push({ num: cta, ym, f: ym + '-' + String(x.d).padStart(2, '0'), deb: num(x.deb), cre: num(x.cre), desc: String(x.desc || ''), doc: String(x.doc || ''), k: cta + '|' + ym + '|' + i }))));
    C.movs = L; Z.calc.set(d, C); return L; };
  function clase(x) {
    const t = x.desc.toUpperCase();
    if (x.cre > 0) { if (/INTERES/.test(t)) return 'interes'; if (/DEPOSITO|AKI DEP|DEP\.? EFECT/.test(t)) return 'deposito'; if (/LQ|POS|TARJETA|VISANET|CREDOMATIC/.test(t)) return 'tarjeta'; if (/TIF|ACH|TRANSF|I0\d\d/.test(t)) return 'transfer'; return 'otro_cre'; }
    if (/CHEQ|CHEQUE/.test(t) && !/DEVUELTO|RECHAZADO/.test(t)) return 'cheque'; if (/DECLARAGUATE|SAT|IMPUESTO/.test(t)) return 'impuesto'; if (/IGSS/.test(t)) return 'igss'; if (/PLANILLA/.test(t)) return 'planilla'; if (/ISR|RETENCION/.test(t)) return 'retencion'; if (/COMISION|CARGO|DEVUELTO|RECHAZADO/.test(t)) return 'cargo'; if (/TRANSF|ACH|TIF|INTERBANKING/.test(t)) return 'transfer'; return 'otro_deb';
  }
  const cuentaPrincipal = d => { let best = null, n = -1; Object.entries(((d.bancos || {}).cuentas) || {}).forEach(([cta, c]) => { const k = Object.values(c.meses || {}).reduce((s, m) => s + (m.movs || []).filter(x => num(x.cre) > 0).length, 0); if (k > n) { n = k; best = cta; } }); return best; };
  const enCuenta = (d, q, cta) => { const def = TS(d).chequesCta || cuentaPrincipal(d); return q.cta ? q.cta === cta : def === cta; };
  function pagados(d) {
    const C = Z.calc.get(d) || {}; if (C.pag) return C.pag;
    const M = movs(d), L = cheques(d), chE = {}; L.forEach(c => { chE[String(+c.no)] = c; });
    const numDe = x => String(+x.doc || +((x.desc.match(/0*(\d{3,9})\s*$/) || [])[1] || 0));
    const pag = M.filter(x => x.deb > 0).map(x => ({ x, no: numDe(x) })).filter(o => +o.no && (clase(o.x) === 'cheque' || chE[o.no]));
    const usP = new Set(pag.map(o => o.x.k)), conNo = new Set(pag.map(o => o.no));
    L.forEach(c => { const no = String(+c.no); if (c.anul || !(num(c.m) > 0) || conNo.has(no)) return; const f0 = c.f || '';
      const K = M.filter(x => x.deb > 0 && !usP.has(x.k) && Math.abs(x.deb - num(c.m)) < 0.005 && enCuenta(d, c, x.num) && (!f0 || (dd(f0, x.f) >= -5 && dd(f0, x.f) <= 120))).sort((p, q) => Math.abs(dd(f0 || p.f, p.f)) - Math.abs(dd(f0 || q.f, q.f)));
      if (K.length) { usP.add(K[0].k); conNo.add(no); pag.push({ x: K[0], no }); } });
    const P = new Map(); pag.forEach(o => { const p = P.get(o.no); if (!p || o.x.f < p.f) P.set(o.no, o.x); });
    C.pag = P; Z.calc.set(d, C); return P;
  }
  const rubroDe = (d, cta) => cta ? (((d.bg || {}).rubros) || []).find(r => String(r.concepto || '').replace(/\D/g, '').includes(cta) || String(r.concepto || '').includes(cta)) || null : null;
  function libros(d, cta, ym) {
    const r = rubroDe(d, cta), M = d.libros && d.libros.mayor; if (!r || !M) return null;
    const c = (M.cuentas || []).find(x => x.cod === r.cod); if (!c) return null;
    const fin = ym + '-31'; let s = c.ant; (c.movs || []).forEach(m => { if (m.f && m.f <= fin && !RE_CIERRE.test(m.d || '') && m.sal !== null) s = m.sal; }); return s;
  }
  function concManual(d, cta) {
    const C = ceds(d), L = Object.values(C).filter(c => c && c.tipo === 'conciliacion' && Array.isArray(c.cheques)), r = rubroDe(d, cta), sum = r && r.fuente;
    const bajo = c => { let p = c.padre, n = 0; while (p && n++ < 8) { if (p === sum) return true; p = (C[p] || {}).padre; } return false; };
    return L.find(c => String(c.titulo || '').includes(cta)) || (sum ? L.find(bajo) : null) || null;
  }
  const subConc = c => { const s = k => (c[k] || []).reduce((a, x) => a + num(x.monto), 0), tr = s('transito'), ch = s('cheques'), nd = s('nd'), nc = s('nc'), banco = r2(num(c.extracto) + tr - ch), libAj = r2(num(c.libros) - nd + nc); return { libros: num(c.libros), aud: banco, banco, libAj, dne: r2(banco - libAj), tr: r2(tr), ch: r2(ch), nd: r2(nd), nc: r2(nc) }; };
  function subRes(c) {
    if (c.tipo === 'arqueo') { const bil = (c.billetes || []).reduce((a, x) => a + num(x.d) * num(x.c), 0), mon = (c.monedas || []).reduce((a, x) => a + num(x.d) * num(x.c), 0), dc = (c.docs || []).reduce((a, x) => a + num(x.m), 0); return { libros: num(c.libros), aud: r2(bil + mon + dc), bil: r2(bil), mon: r2(mon), dc: r2(dc) }; }
    if (c.tipo === 'conciliacion') return subConc(c);
    if (c.tipo === 'fondo') { const dif = r2((c.meses || []).reduce((a, m) => a + num(m.aud) - num(m.liq), 0)); return { libros: num(c.libros), aud: r2(num(c.libros) + dif), dif }; }
    return { libros: 0, aud: 0 };
  }
  function compara(V, cta) {
    const d = V.d, m = concManual(d, cta); if (!m) return null;
    const corte = m.corte || encFin(V), ym = corte.slice(0, 7), ini = encIni(V), P = pagados(d), chE = {}; cheques(d).forEach(q => { chE[String(+q.no)] = q; });
    const AC = cheques(d).filter(q => !q.anul && q.f && q.f <= corte && q.f >= ini && !(P.has(String(+q.no)) && P.get(String(+q.no)).f <= corte) && enCuenta(d, q, cta));
    const mA = new Map(AC.map(q => [String(+q.no), q])), mM = new Map((m.cheques || []).map(q => [String(+q.no), q]));
    const soloMan = (m.cheques || []).filter(q => !mA.has(String(+q.no))).map(q => { const no = String(+q.no), c = chE[no], p = P.get(no); let mot;
      if (!c) mot = 'No está en los listados de cheques del cliente'; else if (c.anul) mot = 'Anulado en el listado del cliente'; else if (p && p.f <= corte) mot = 'El banco lo pagó el ' + fdl(p.f) + (p.desc ? ' (' + p.desc + ')' : ''); else if (!c.f) mot = 'Sin fecha en el listado'; else if (c.f > corte) mot = 'La fecha del listado (' + fdl(c.f) + ') es posterior al corte'; else if (c.f < ini) mot = 'Emitido antes del período (' + fdl(c.f) + ')'; else if (!enCuenta(d, c, cta)) mot = 'El listado lo asigna a otra cuenta'; else mot = 'Revisar';
      return { no: q.no, benef: q.benef || '', monto: num(q.monto), mot }; });
    const soloApp = AC.filter(q => !mM.has(String(+q.no))).map(q => { const p = P.get(String(+q.no)); return { no: q.no, benef: q.benef || '', monto: num(q.m), mot: p ? 'No está en tu conciliación; el banco lo pagó el ' + fdl(p.f) + ' (después del corte)' : 'No está en tu conciliación y no aparece cobrado en los estados cargados' }; });
    const difs = (m.cheques || []).filter(q => mA.has(String(+q.no)) && Math.abs(num(mA.get(String(+q.no)).m) - num(q.monto)) >= 0.01).map(q => ({ no: q.no, benef: q.benef || '', man: num(q.monto), app: num(mA.get(String(+q.no)).m) }));
    const x = ((((d.bancos || {}).cuentas || {})[cta] || {}).meses || {})[ym] || {}, lib = libros(d, cta, ym), tm = r2((m.transito || []).reduce((s, t) => s + num(t.monto), 0));
    const man = { n: (m.cheques || []).length, tot: r2((m.cheques || []).reduce((s, q) => s + num(q.monto), 0)), banco: num(m.extracto), libros: num(m.libros), tran: tm }, app = { n: AC.length, tot: r2(AC.reduce((s, q) => s + num(q.m), 0)), banco: num(x.fin), libros: lib === null ? null : r2(lib) };
    man.sinExp = r2(subConc(m).dne); app.sinExp = app.libros === null ? null : r2(app.banco - app.tot - app.libros);
    return { ref: m.ref, corte, man, app, soloMan, soloApp, difs, igual: !soloMan.length && !soloApp.length && !difs.length };
  }
  const esMed = (d, nit, nom) => { const k = String(nit || '').replace(/\W/g, '').toUpperCase(), P = TS(d).provMed; if (P && P[k] !== undefined) return !!P[k]; const n = nrm(nom); return RE_MED.test(n) && !RE_NOMED.test(n); };
  const mapCompra = d => Object.assign({}, COMPRA_DEF, TS(d).mapCompra || {});

  const fuenteId = d => { const F = TS(d).fuente; return F && F.path ? 'tes-fuente:' + F.path : ''; };
  function adjFuente(d) {
    const F = TS(d).fuente; if (!F || !F.path) return [];
    const f = String(F.copiado || '').slice(0, 10);
    return [{ id: 'tes-fuente:' + F.path, path: F.path, n: `Recibos y depositos de caja AuditOS${f ? ' ' + f : ''}.txt`, tipo: 'text/plain', por: 'AuditOS', tam: 0 }];
  }
  async function cargarRec(V) {
    const id = fuenteId(V.d); if (!id) return { sin: 'La copia de AuditOS no tiene archivo de recibos de caja.' };
    if (Z.rec.has(id)) return Z.rec.get(id);
    const h = (V.H.S().nubeAdj || {})[id];
    if (!h) return { falta: true };
    if (!h.ruta) return { sin: A.DEMO ? 'En la demo el archivo de recibos no se guarda en carpetas.' : 'El archivo de recibos no tiene ruta en la carpeta de la auditoría.' };
    const r = await fetch('/api/archivo?ruta=' + encodeURIComponent(h.ruta) + (h.fid ? '&fid=' + h.fid : '')); if (!r.ok) return { sin: 'No se encontró el archivo de recibos en «Originales». ¿Se movió?', falta: true };
    const J = JSON.parse(await r.text()), ob = (cols, x) => Object.fromEntries((cols || []).map((c, i) => [c, x[i]]));
    const REC = { R: (J.R || []).map(x => ob(J.rc, x)), D: (J.D || []).map(x => ob(J.dc, x)), rub: J.rub || null, fuente: J.fuente || '', copiado: J.copiado || '', nombre: h.nombre };
    Z.rec.set(id, REC); return REC;
  }
  function filasDia(V, c, REC) {
    const y = encFin(V).slice(0, 4), enY = x => !y || String(x.periodo || x.fecha || '').slice(0, 4) === y, k = c.k || '', m = ceds(V.d)[c.padre] || {}, sk = k.startsWith('V:') ? (m.sk || []) : [];
    const R = REC.R.filter(x => enY(x) && String(x.fecha || '').slice(0, 10) === c.f).map(x => Object.assign({}, x, { pac: x.paciente || x.cliente || '', total: num(x.total) })).sort((p, q) => String(p.hoja).localeCompare(String(q.hoja)) || (num(p.fila) - num(q.fila)));
    const L = R.map(r => ({ r, v: r.anulado ? 0 : (k === 'CAJA' ? r.total : r2(sk.reduce((s, x) => s + num(r[x]), 0))) })).filter(o => k === 'CAJA' || o.v || (o.r.anulado && sk.some(x => num(o.r[x]))));
    const dep = k === 'CAJA' ? REC.D.filter(x => String(x.fecha_corte || '').slice(0, 10) === c.f) : [];
    return { L, sk, dep };
  }
  const lab = (x, REC) => { const p = x.startsWith('ce_') ? 'CE · ' : x.startsWith('em_') ? 'EM · ' : x.startsWith('ho_') ? 'HO · ' : '', R = REC && (REC.rub || []).find(z => z[0] === x); return p + (CD_LB[x] || (R && R[1]) || x); };

  const TH = (t, n, cls) => `<th${n || cls ? ` class="${[n ? 'n' : '', cls || ''].filter(Boolean).join(' ')}"` : ''}>${t}</th>`;
  const TM = (v, b) => v === null || v === undefined ? '<td class="n">—</td>' : `<td class="n" data-v="${r2(num(v))}" data-q="1">${b ? '<b>' + Q(r2(num(v))) + '</b>' : Q(r2(num(v)))}</td>`;
  const TN = (v, b) => { const t = typeof v === 'number' || /^-?\d+(\.\d+)?$/.test(String(v == null ? 0 : v)) ? ent(num(v)) : String(v); return `<td class="n" data-v="${num(v)}">${b ? '<b>' + esc(t) + '</b>' : esc(t)}</td>`; };
  const TD = (t, cls) => `<td${cls ? ` class="${cls}"` : ''}>${t == null || t === '' ? '' : t}</td>`;
  const TSEM = (v, ok, w) => { const x = Math.abs(num(v)), k = x < ok ? 'ok' : x < w ? 'av' : 'mal'; return `<td class="n" data-v="${r2(num(v))}" data-q="1"><span class="aud-tp-sem ${k}">${Q(r2(num(v)))}</span></td>`; };
  const bus = () => '<div class="aud-es-bus aud-tp-bus aud-tp-solo"><label class="erp-buscar-local"><span class="sr-only">Buscar en esta tabla</span><input type="search" data-tp-q placeholder="Buscar en esta tabla" autocomplete="off"></label><small data-tp-cnt></small></div>';
  const tabla = (cab, filas, pie) => `${filas.length > 12 ? bus() : ''}<div class="aud-tp-tw"><table class="aud-tp-t"><thead><tr>${cab}</tr></thead><tbody>${filas.join('')}</tbody>${pie ? `<tfoot>${pie}</tfoot>` : ''}</table></div>${filas.length ? '' : '<p class="m-texto-suave aud-tp-vacio">Sin renglones.</p>'}`;
  const kpis = L => `<div class="aud-kpis aud-tp-kpis">${L.map(([l, v, s, cls]) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b class="${cls || ''}">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`).join('')}</div>`;
  const nota = t => `<p class="m-texto-suave aud-tp-p">${t}</p>`;
  const callout = (ok, t) => `<p class="aud-im-c ${ok ? 'ok' : 'mal'}">${t}</p>`;
  function sec(V, k, titulo, html, abierta) { const key = V.ref + '|' + k, ab = Z.ab.has(key) ? Z.ab.get(key) : !!abierta; return `<details class="aud-card aud-tp-sec" data-tp-sec="${esc(key)}" ${ab ? 'open' : ''}><summary><b>${titulo}</b></summary><div class="aud-tp-sc">${html}</div></details>`; }
  const irBtn = (r, txt, t) => `<button type="button" class="m-btn m-btn-secundario m-btn-sm aud-tp-ref aud-tp-solo" data-tp-ir="${esc(r)}" title="${esc(t || 'Abre el papel ' + r)}">${esc(txt || r)}</button>`;
  const mesCel = (V, c, ym) => { const r = mesRef(V.d, keyDe(c), ym); return `<span class="aud-tp-nw">${esc(ymTxt(ym))}</span>${r ? ' ' + irBtn(r, r, 'Abre el desglose de ' + ymTxt(ym) + ' (' + r + ')') : ''}`; };
  const errs = c => [...(c.errores || []), ...((c.gen2 || {}).errores || []), ...((c.cta || {}).errores || [])];
  const ojoCaso = i => `<button type="button" class="aud-tp-ojo aud-tp-solo" data-tp-caso="${i}" title="Ver los registros de este caso" aria-label="Ver los registros de este caso">${OJO}</button>`;
  const grupos = L => { const G = {}; L.forEach(e => { (G[e.tipo] = G[e.tipo] || []).push(e); }); return G; };
  const sumAbs = L => r2(L.reduce((s, e) => s + Math.abs(num(e.monto)), 0));
  function anexo(V, c, L, k) {
    if (!(L || []).length) return ''; const T = errs(c);
    return sec(V, k || 'anexo', `Anexo · detalle de los casos del cotejo (${L.length})`, Object.entries(grupos(L)).sort((p, q) => q[1].length - p[1].length).map(([t, X]) => `<h4 class="aud-tp-h4">${esc(t)} · ${cuenta(X.length, 'caso', 'casos')} · ${Q(sumAbs(X))}</h4>${tabla(TH('', 0, 'aud-tp-solo') + TH('Fecha') + TH('Detalle') + TH('Monto', 1), X.map(e => `<tr>${TD(ojoCaso(T.indexOf(e)), 'aud-tp-solo aud-tp-oj')}${TD(esc(fdl(e.f)), 'aud-tp-nw')}${TD(esc(e.desc))}${e.monto ? TM(e.monto) : TD('', 'n')}</tr>`))}`).join(''), false);
  }

  function hCaja(V, c) {
    const s = c.resumen || {}, k = c.corte, t = trabajo(V.H.S(), V.d, c);
    let h = nota(`Generado en AuditOS el ${esc(fdl(c.gen))}.${c.fuente ? ` Fuente de caja: ${esc(c.fuente.nombre || '')}, copiada el ${esc(fdl(c.fuente.copiado))}.` : ''}`);
    h += kpis([['Días de caja', s.dias == null ? '—' : ent(s.dias)], ['Recibos', Q(s.recibos || 0)], ['Depósitos de caja', Q(s.depCaja || 0)], ['Hallados en el banco', `${ent(s.depEmp)} de ${ent((s.depEmp || 0) + (s.depNo || 0))}`], ['Depósitos tardíos', ent(s.tardios)], ['Banco sin recibos', ent(s.bancoSinCaja), Q(s.bancoSinCajaM || 0)], ['Hallazgos del cotejo', ent(s.errores)]]);
    h += sec(V, 'mes', 'Por mes', tabla(TH('Mes') + TH('Recibos de caja', 1) + TH('Depósitos en el banco', 1) + TH('Diferencia', 1), (c.meses || []).map(m => `<tr>${TD(mesCel(V, c, m.ym))}${TM(m.rec)}${TM(m.dep)}${TM(r2(num(m.rec) - num(m.dep)))}</tr>`)), true);
    if (k) {
      const hayN = (k.anulados || []).some(r => r.pac && !/^anul/i.test(r.pac));
      h += sec(V, 'rd', 'Recibos y depósitos de caja por mes', tabla(TH('Mes') + TH('Recibos', 1) + TH('Anulados', 1) + TH('Sin cliente', 1) + TH('Cobrado', 1) + TH('Depositado', 1) + TH('Diferencia', 1), (k.meses || []).map(m => `<tr>${TD(mesCel(V, c, m.ym))}${TN(m.n)}${TN(m.an)}${TN(m.sc)}${TM(m.total)}${TM(m.dep)}${TM(r2(num(m.total) - num(m.dep)))}</tr>`), `<tr>${TD('<b>Año</b>')}${TN((k.tot || {}).n, 1)}${TN(k.nAn, 1)}${TN((k.sinCli || []).length, 1)}${TM((k.tot || {}).total, 1)}${TM(k.dep, 1)}${TM(r2(num((k.tot || {}).total) - num(k.dep)), 1)}</tr>`), false);
      if ((k.sinCli || []).length) h += sec(V, 'sc', `Recibos sin cliente (${k.sinCli.length})`, tabla(TH('Fecha') + TH('Hoja · Fila') + TH('Recibo') + TH('Total', 1), k.sinCli.map(r => `<tr>${TD(esc(fdl(r.f)), 'aud-tp-nw')}${TD(esc(r.hoja || '') + ' · ' + esc(String(r.fila == null ? '' : r.fila)))}${TD(esc(r.recibo || ''))}${TM(r.total)}</tr>`)), false);
      if ((k.anulados || []).length) h += sec(V, 'an', `Recibos anulados (${k.anulados.length})`, (hayN ? nombresChk(V, t) : '') + tabla(TH('Fecha') + TH('Hoja · Fila') + TH('Recibo') + (hayN ? TH('Paciente', 0, 'aud-tp-pac') : '') + TH('Total', 1), k.anulados.map(r => `<tr>${TD(esc(fdl(r.f)), 'aud-tp-nw')}${TD(esc(r.hoja || '') + ' · ' + esc(String(r.fila == null ? '' : r.fila)))}${TD(esc(r.recibo || ''))}${hayN ? TD(esc(r.pac || ''), 'aud-tp-pac') : ''}${TM(r.total)}</tr>`)), false);
      const vs = Object.values(TS(V.d).refs || {}).filter(r => (ceds(V.d)[r] || {}).tipo === 'tesventa');
      h += nota(`Lo cobrado por rubro contra las cuentas de ingresos está en los papeles de ventas${vs.length ? ': ' + vs.map(r => irBtn(r)).join(' ') : '.'}`);
    }
    const G = grupos(c.errores || []);
    if (Object.keys(G).length) h += sec(V, 'hal', 'Hallazgos del cotejo', tabla(TH('', 0, 'aud-tp-solo') + TH('Tipo') + TH('Casos', 1) + TH('Monto', 1), Object.entries(G).map(([tp, L]) => `<tr>${TD(`<button type="button" class="aud-tp-ojo aud-tp-solo" data-tp-tipo="${esc(tp)}" title="Ver los casos de este tipo" aria-label="Ver los casos: ${esc(tp)}">${OJO}</button>`, 'aud-tp-solo aud-tp-oj')}${TD(esc(tp))}${TN(L.length)}${TM(sumAbs(L))}</tr>`)), true);
    return h + anexo(V, c, c.errores);
  }
  function hConc(V, c) {
    const to = c.tol || {};
    let h = nota(`Generada en AuditOS el ${esc(fdl(c.gen))} con los estados de cuenta, los libros${cheques(V.d).length ? ', los cheques emitidos' : ''} y los depósitos de caja.${c.tol ? ` Tolerancias: ${esc(String(to.dias))} días, ${Q(num(to.monto))} o ${esc(String(to.pct))} %.` : ''}`);
    h += sec(V, 'mes', 'Conciliación por mes', tabla(TH('Mes') + TH('Saldo según banco', 1) + TH('(+) Depósitos en tránsito', 1) + TH('(−) Cheques en circulación', 1) + TH('Banco ajustado', 1) + TH('Saldo según libros', 1) + TH('Diferencia', 1) + TH('Intereses netos y cargos', 1) + TH('Sin explicar', 1), (c.meses || []).map(z => `<tr>${TD(esc(ymTxt(z.ym)), 'aud-tp-nw')}${TM(z.banco)}${TM(z.tran)}${TM(z.circ)}${TM(z.bAj)}${TM(z.libros)}${TM(z.sinExp)}${TM(r2(num(z.intN) - num(z.carg)))}${z.sinExp2 === null || z.sinExp2 === undefined ? TM(null) : TSEM(z.sinExp2, 0.01, 100)}</tr>`)), true);
    h += hCompara(V, c);
    return h + anexo(V, c, c.errores);
  }
  function hCompara(V, c) {
    if (!c.num) return ''; let K; try { K = compara(V, c.num); } catch (x) { return ''; }
    if (!K) return sec(V, 'cmp', 'Comparación con tu conciliación', nota(`No hay una cédula de conciliación manual para la cuenta ${esc(c.num)}. Si la hay, aquí sale la comparación cheque por cheque.`), false);
    const f = v => v === null || v === undefined ? TM(null) : TM(v), df = (p, q) => p === null || q === null ? TM(null) : TSEM(r2(p - q), 0.01, 100), s = L => r2(L.reduce((p, q) => p + q.monto, 0));
    const tb = (t, L) => L.length ? `<h4 class="aud-tp-h4">${t} (${L.length}) · ${Q(s(L))}</h4>${tabla(TH('Cheque') + TH('Beneficiario') + TH('Monto', 1) + TH('Por qué'), L.map(q => `<tr>${TD(esc(q.no))}${TD(esc(q.benef))}${TM(q.monto)}${TD(esc(q.mot))}</tr>`))}` : '';
    return sec(V, 'cmp', `Comparación con tu conciliación ${esc(K.ref)}`, nota(`Al ${esc(fdl(K.corte))}. ${K.igual ? '<b>Los cheques en circulación coinciden uno por uno.</b>' : 'Hay diferencias; abajo se explica cada una.'} ${irBtn(K.ref, 'Abrir ' + K.ref, 'Abre tu conciliación ' + K.ref)}`)
      + tabla(TH('Concepto') + TH('Tu conciliación', 1) + TH('Automática', 1) + TH('Diferencia', 1), [`<tr>${TD('Saldo según banco')}${f(K.man.banco)}${f(K.app.banco)}${df(K.man.banco, K.app.banco)}</tr>`, `<tr>${TD(`Cheques en circulación (${K.man.n} y ${K.app.n})`)}${f(K.man.tot)}${f(K.app.tot)}${df(K.man.tot, K.app.tot)}</tr>`, `<tr>${TD('Saldo según libros')}${f(K.man.libros)}${f(K.app.libros)}${df(K.man.libros, K.app.libros)}</tr>`, `<tr>${TD('<b>Diferencia sin explicar</b>')}${f(K.man.sinExp)}${f(K.app.sinExp)}${df(K.man.sinExp, K.app.sinExp)}</tr>`])
      + tb('En tu conciliación y no en la automática', K.soloMan) + tb('En la automática y no en tu conciliación', K.soloApp)
      + (K.difs.length ? `<h4 class="aud-tp-h4">Mismo cheque, distinto monto (${K.difs.length})</h4>${tabla(TH('Cheque') + TH('Beneficiario') + TH('Tu conciliación', 1) + TH('Automática', 1), K.difs.map(q => `<tr>${TD(esc(q.no))}${TD(esc(q.benef))}${TM(q.man)}${TM(q.app)}</tr>`))}` : ''), true);
  }
  function hVenta(V, c) {
    const k = c.cta || { meses: [] }, s = f => r2((k.meses || []).reduce((p, z) => p + num(z[f]), 0)), G = c.gen2;
    let h = nota(`Generado en AuditOS el ${esc(fdl(c.gen))}. Lo cobrado según el corte diario de caja (${esc((k.rubros || []).join(', '))}) contra lo registrado en la cuenta ${esc(k.cod || c.cod || '')}.${k.sinLibros ? ' <b>Esta cuenta no tiene registro en el libro mayor.</b>' : ''}`);
    h += sec(V, 'mes', 'Corte diario contra libros, por mes', tabla(TH('Mes') + TH('Corte diario', 1) + TH('Libros', 1) + TH('Diferencia (libros − corte)', 1), (k.meses || []).map(z => `<tr>${TD(mesCel(V, c, z.ym))}${TM(z.corte)}${TM(z.libros)}${TSEM(z.dif, 1, 500)}</tr>`), `<tr>${TD('<b>Año</b>')}${TM(s('corte'), 1)}${TM(s('libros'), 1)}${TM(s('dif'), 1)}</tr>`), true);
    if (G) h += sec(V, 'gen', 'Total de ingresos: corte diario, libros, SAT y banco', nota(`Todas las cuentas de servicios juntas.${(G.noAsig || []).length ? ' Rubros del corte sin cuenta asignada: ' + esc(G.noAsig.join(', ')) + '.' : ''}`) + tabla(TH('Mes') + TH('Corte diario', 1) + TH('Sin cuenta asignada', 1) + TH('Libros', 1) + TH('Ventas FEL (SAT)', 1) + TH('Depósitos en banco', 1), (G.meses || []).map(z => `<tr>${TD(esc(ymTxt(z.ym)), 'aud-tp-nw')}${TM(z.corte)}${TM(z.noAsig)}${TM(z.libros)}${TM(z.fel)}${TM(z.banco)}</tr>`), `<tr>${TD('<b>Año</b>')}${['corte', 'noAsig', 'libros', 'fel', 'banco'].map(f => TM(r2((G.meses || []).reduce((p, z) => p + num(z[f]), 0)), 1)).join('')}</tr>`), false) + anexo(V, c, G.errores, 'anexo2');
    return h;
  }
  function hCompra(V, c) {
    const k = c.cta || { meses: [], pend: [] }, s = f => r2((k.meses || []).reduce((p, z) => p + num(z[f]), 0));
    let h = nota(`Generado en AuditOS el ${esc(fdl(c.gen))}. Compras ${k.clase === 'iva' ? 'con IVA' : 'exentas'} de proveedores de medicamentos e insumos según la SAT (FEL, ${esc(String(k.nFel || 0))} documentos de ${esc(String(k.nProv || '—'))} proveedores) contra lo registrado en la cuenta ${esc(k.cod || c.cod || '')}.${k.sinLibros ? ' <b>Esta cuenta no tiene registro en el libro mayor.</b>' : ''}`);
    h += sec(V, 'mes', 'Compras de la SAT contra libros, por mes', tabla(TH('Mes') + TH('Compras SAT', 1) + TH('Libros', 1) + TH('Diferencia (libros − SAT)', 1), (k.meses || []).map(z => `<tr>${TD(mesCel(V, c, z.ym))}${TM(z.sat)}${TM(z.libros)}${TSEM(z.dif, 1, 500)}</tr>`), `<tr>${TD('<b>Año</b>')}${TM(s('sat'), 1)}${TM(s('libros'), 1)}${TM(s('dif'), 1)}</tr>`), true);
    if ((k.pend || []).length) h += sec(V, 'pend', `Compras en la SAT sin cheque que las pague (${k.pend.length}) · ${Q(r2(k.pend.reduce((p, x) => p + num(x.tot), 0)))}`, nota('Pueden estar pagadas por transferencia, en efectivo, después del cierre o seguir pendientes; se verifican contra cuentas por pagar.') + tabla(TH('Fecha') + TH('Factura') + TH('Proveedor') + TH('Monto', 1), k.pend.map(x => `<tr>${TD(esc(fdl(x.f)), 'aud-tp-nw')}${TD(esc(x.doc))}${TD(esc(x.prov))}${TM(x.tot)}</tr>`)), false);
    return h + anexo(V, c, k.errores);
  }
  function hMes(V, c) {
    const k = c.k || '', D = c.dias || [], sk = c.sk || [], cmp = k.startsWith('C:'), cj = k === 'CAJA', s = f => r2(D.reduce((p, z) => p + num(z[f]), 0));
    const dia = z => { const r = diaRef(V.d, k, z.f); return `<span class="aud-tp-nw">${esc(fdl(z.f))}</span>${r ? ' ' + irBtn(r, 'Abrir', `Abre los ${cmp ? 'documentos' : 'recibos'} del ${fdl(z.f)} (${r})`) : ''}`; };
    const cab = TH('Día') + TH(cmp ? 'Facturas' : 'Recibos', 1) + (cj ? TH('Anulados', 1) : '') + sk.map(x => TH(esc(lab(x)), 1)).join('') + (cmp ? TH('IVA', 1) : '') + TH('Total', 1) + (cj ? TH('Depositado', 1) + TH('Diferencia', 1) : '');
    const filas = D.map(z => `<tr>${TD(dia(z))}${TN(z.n)}${cj ? TN(z.an) : ''}${sk.map(x => TM((z.ks || {})[x] || 0)).join('')}${cmp ? TM(z.iva || 0) : ''}${TM(z.tot, 1)}${cj ? TM(z.dep) + TSEM(r2(num(z.tot) - num(z.dep)), 0.01, 100) : ''}</tr>`);
    const pie = `<tr>${TD('<b>Mes</b>')}${TN(s('n'), 1)}${cj ? TN(s('an'), 1) : ''}${sk.map(x => TM(r2(D.reduce((p, z) => p + num((z.ks || {})[x]), 0)), 1)).join('')}${cmp ? TM(s('iva'), 1) : ''}${TM(s('tot'), 1)}${cj ? TM(s('dep'), 1) + TM(r2(s('tot') - s('dep')), 1) : ''}</tr>`;
    return nota(`Desglose por día de ${esc(ymTxt(c.ym || ''))}. Cada fecha abre su papel del día con ${cmp ? 'las facturas de la SAT' : 'todos los recibos'} de ese día.`) + sec(V, 'dias', 'Por día', tabla(cab, filas, pie), true);
  }
  function hDia(V, c, REC) {
    const k = c.k || '', cmp = k.startsWith('C:');
    if (cmp) {
      const mp = mapCompra(V.d), cod = k.slice(2), cl = Object.keys(mp).find(x => mp[x] === cod), fk = (n, x) => String(n || '').replace(/\W/g, '').toUpperCase() + '|' + String(x || '').replace(/^0+/, ''), ch = {};
      cheques(V.d).forEach(q => (q.facts || []).forEach(fa => { ch[fk(fa.nit, fa.num)] = q.no; ch[fk(fa.nit, fa.serie)] = q.no; }));
      const L = felDocs(V.d).filter(x => x.lado === 'c' && !x.anul && String(x.f).slice(0, 10) === c.f && esMed(V.d, x.nitE, x.nomE) && (cl === 'iva' ? num(x.iva) > 0 : !(num(x.iva) > 0)));
      return nota(`Facturas de compra de la SAT del ${esc(fdl(c.f))}.`) + sec(V, 'fac', `Facturas del día (${L.length})`, tabla(TH('Factura') + TH('Proveedor') + TH('NIT') + TH('IVA', 1) + TH('Total', 1) + TH('Pagada con cheque'), L.map(x => `<tr>${TD(esc((x.tipo ? x.tipo + ' ' : '') + (x.serie ? x.serie + '-' : '') + x.num))}${TD(esc(x.nomE || ''))}${TD(esc(x.nitE || ''))}${TM(x.iva)}${TM(x.tot)}${TD(esc(ch[fk(x.nitE, x.num)] || ch[fk(x.nitE, x.serie)] || '—'))}</tr>`), `<tr>${TD(`<b>${cuenta(L.length, 'factura', 'facturas')}</b>`)}${TD('')}${TD('')}${TM(r2(L.reduce((p, o) => p + num(o.iva), 0)), 1)}${TM(r2(L.reduce((p, o) => p + num(o.tot), 0)), 1)}${TD('')}</tr>`), true);
    }
    const intro = nota(`Recibos del corte diario del ${esc(fdl(c.f))}. Se leen del archivo de recibos de caja de AuditOS guardado en «Originales» de la carpeta de la auditoría.`);
    if (!REC) return intro + `<div data-tp-rec>${A.htmlBarra('Leyendo los recibos de caja')}</div>`;
    return intro + `<div data-tp-rec>${htmlRec(V, c, REC)}</div>`;
  }
  function htmlRec(V, c, REC) {
    if (REC.sin || REC.falta) return `<section class="aud-card aud-tp-falta"><p>${esc(REC.sin || 'El archivo de recibos de caja de AuditOS todavía no está en «Originales» de la carpeta de la auditoría.')}</p>${REC.falta && E().puedeEditar(V.a) ? `<div class="aud-acc"><button type="button" class="m-btn m-btn-primario m-btn-sm" data-tp-traer title="Entra a la nube de AuditOS, baja el archivo de recibos y lo guarda en «Originales» de la carpeta de la auditoría">Traer el archivo de recibos</button></div>` : ''}</section>`;
    const t = trabajo(V.H.S(), V.d, c), { L, sk, dep } = filasDia(V, c, REC), cj = c.k === 'CAJA', ok = L.filter(o => !o.r.anulado);
    const cab = TH('Hoja · Fila') + TH('Recibo') + TH('Paciente', 0, 'aud-tp-pac') + sk.map(x => TH(esc(lab(x, REC)), 1)).join('') + TH(cj ? 'Total del recibo' : 'Total de la cuenta', 1);
    const filas = L.map(o => `<tr class="${o.r.sin_cliente ? 'aud-tp-sc' : o.r.anulado ? 'aud-tp-anu' : ''}">${TD(esc(o.r.hoja || '') + ' · ' + esc(String(o.r.fila == null ? '' : o.r.fila)), 'aud-tp-nw')}${TD(esc(o.r.recibo || '') + (o.r.anulado ? ' <span class="aud-ci-niv">anulado</span>' : ''))}${TD(o.r.sin_cliente ? '<b>SIN CLIENTE</b>' : esc(o.r.pac || ''), 'aud-tp-pac')}${sk.map(x => TM(num(o.r[x]))).join('')}${TM(o.v, 1)}</tr>`);
    const pie = `<tr>${TD(`<b>${cuenta(ok.length, 'recibo', 'recibos')}${L.length > ok.length ? ' · ' + cuenta(L.length - ok.length, 'anulado', 'anulados') : ''}</b>`)}${TD('')}${TD('', 'aud-tp-pac')}${sk.map(x => TM(r2(ok.reduce((p, o) => p + num(o.r[x]), 0)), 1)).join('')}${TM(r2(ok.reduce((p, o) => p + o.v, 0)), 1)}</tr>`;
    let h = sec(V, 'rec', `Recibos del día (${L.length})`, nombresChk(V, t) + tabla(cab, filas, pie), true);
    if (cj) h += sec(V, 'dep', `Depósitos del corte (${dep.length})`, dep.length ? tabla(TH('Hoja · Fila') + TH('Fecha de depósito') + TH('Monto', 1), dep.map(x => `<tr>${TD(esc(x.hoja || '') + ' · ' + esc(String(x.fila == null ? '' : x.fila)))}${TD(x.fecha_deposito ? esc(fdl(x.fecha_deposito)) : '<b>sin fecha</b>')}${TM(x.monto)}</tr>`), `<tr>${TD('<b>Depositado</b>')}${TD('')}${TM(r2(dep.reduce((p, x) => p + num(x.monto), 0)), 1)}</tr>`) : nota('Sin depósitos registrados para este corte.'), true);
    return h;
  }
  function nombresChk(V, t) {
    const ed = E().puedeEditar(V.a) && !cerrada(t);
    return `<label class="erp-ficha-si aud-tp-nom aud-tp-solo" title="Los nombres de los pacientes se ven en pantalla; al bajar en PDF o Excel solo salen si marcas esta casilla"><input type="checkbox" data-tp-nom ${t.nombres ? 'checked' : ''} ${ed ? '' : 'disabled'}><span>Incluir nombres de pacientes al bajar (PDF y Excel)</span></label>`;
  }
  function cobertura(V, c, r) {
    let dd0 = 0, hh = 0; (V.H.S().partidas || []).filter(p => p && p.estado === 'aprobada').forEach(p => (p.lineas || []).forEach(l => { if (String(l.ref || '') === c.ref) { dd0 += num(l.debe); hh += num(l.haber); } }));
    const need = r2(r.aud - r.libros), net = r2(dd0 - hh), pend = r2(need - net), ok = Math.abs(pend) < 0.005;
    return sec(V, 'cob', 'Cuadre y ajuste', tabla(TH('Concepto') + TH('Monto', 1), [`<tr>${TD('Saldo según contabilidad')}${TM(r.libros)}</tr>`, `<tr>${TD('Saldo comprobado en esta cédula')}${TM(r.aud)}</tr>`, `<tr>${TD('Diferencia a ajustar')}${TM(need)}</tr>`, `<tr>${TD(`Ajustes aprobados ligados a ${esc(c.ref)}`)}${TM(net)}</tr>`], `<tr>${TD('<b>Pendiente de ajustar</b>')}${TM(pend, 1)}</tr>`) + callout(ok, ok ? 'La cédula está cubierta: lo comprobado coincide con contabilidad más los ajustes aprobados.' : 'Hay una diferencia sin ajuste aprobado: propónla en Ajustes y reclasificaciones con la referencia ' + esc(c.ref) + '.'), true);
  }
  function hArqueo(V, c) {
    const r = subRes(c), den = (L, t) => tabla(TH('Cantidad', 1) + TH('Denominación', 1) + TH('Subtotal', 1), (L || []).map(x => `<tr>${TN(num(x.c))}${TM(num(x.d))}${TM(r2(num(x.c) * num(x.d)))}</tr>`), `<tr>${TD(`<b>Total ${t}</b>`)}${TD('')}${TM(t === 'billetes' ? r.bil : r.mon, 1)}</tr>`);
    return kpis([['Fecha del arqueo', esc(fdl(c.fecha) || '—')], ['Hora de inicio y fin', `${esc(c.horaIni || '—')} a ${esc(c.horaFin || '—')}`], ['Encargado', esc(c.encargado || '—')], ['Saldo según libros', Q(num(c.libros))]])
      + sec(V, 'bil', 'Billetes', den(c.billetes, 'billetes'), true) + sec(V, 'mon', 'Monedas', den(c.monedas, 'monedas'), true)
      + sec(V, 'docs', 'Documentos de abono encontrados', tabla(TH('Documento') + TH('Monto', 1), (c.docs || []).map(x => `<tr>${TD(esc(x.n || ''))}${TM(x.m)}</tr>`), `<tr>${TD('<b>Total documentos</b>')}${TM(r.dc, 1)}</tr>`), true)
      + sec(V, 'res', 'Resultado del arqueo', tabla(TH('Concepto') + TH('Monto', 1), [`<tr>${TD('Total arqueo (billetes, monedas y documentos)')}${TM(r.aud, 1)}</tr>`, `<tr>${TD('Saldo según libros')}${TM(r.libros)}</tr>`], `<tr>${TD('<b>Diferencia (faltante) o sobrante</b>')}${TSEM(r2(r.aud - r.libros), 0.01, 100)}</tr>`), true) + cobertura(V, c, r);
  }
  function hFondo(V, c) {
    const r = subRes(c); let saldo = num(c.monto);
    const filas = (c.meses || []).map(m => { saldo = r2(saldo - num(m.liq) + num(m.aud)); return `<tr>${TD(esc(String(m.mes || '').replace(/^./, x => x.toUpperCase())))}${TN(num(m.docs))}${TM(m.liq)}${TM(m.aud)}${TM(r2(num(m.aud) - num(m.liq)))}${TM(saldo)}${TD(esc(m.elabora || ''))}${TD(esc(m.revisa || ''))}</tr>`; });
    const s = k => r2((c.meses || []).reduce((p, m) => p + num(m[k]), 0));
    return kpis([['Encargado', esc(c.encargado || '—')], ['Monto del fondo', Q(num(c.monto))], ['Saldo según libros', Q(num(c.libros))], ['Diferencia del año', Q(r.dif)]])
      + sec(V, 'mes', 'Liquidaciones por mes', tabla(TH('Mes') + TH('Documentos', 1) + TH('Monto liquidado', 1) + TH('Monto auditado', 1) + TH('Diferencia', 1) + TH('Saldo del mes siguiente', 1) + TH('Elaboró') + TH('Revisó'), filas, `<tr>${TD('<b>Total</b>')}${TN(s('docs'), 1)}${TM(s('liq'), 1)}${TM(s('aud'), 1)}${TM(r.dif, 1)}${TM(saldo, 1)}${TD('')}${TD('')}</tr>`) + nota('El saldo comprobado es el saldo según libros más las diferencias entre lo liquidado y lo auditado.'), true) + cobertura(V, c, r);
  }
  function hConcMan(V, c) {
    const r = subRes(c), ant = f => f && c.corte ? dd(f, c.corte) : 0, bk = x => x <= 30 ? 0 : x <= 90 ? 1 : x <= 180 ? 2 : 3, ag = [0, 0, 0, 0];
    (c.cheques || []).forEach(x => { ag[bk(ant(x.fecha))] += num(x.monto); });
    const mov = (L, cols) => tabla(cols.map(([, t, n]) => TH(t, n)).join(''), (L || []).map(x => `<tr>${cols.map(([k, , n, f]) => f === 'd' ? TD(esc(fdl(x[k])), 'aud-tp-nw') : n ? TM(x[k]) : f === 'a' ? TD(`<span class="aud-ci-niv ${bk(ant(x.fecha)) < 2 ? '' : 'n-bajo'}">${ant(x.fecha)} días · ${BUCKETS[bk(ant(x.fecha))]}</span>`) : TD(esc(x[k] == null ? '' : String(x[k])))).join('')}</tr>`), `<tr>${TD('<b>Total</b>')}${cols.slice(1).map(([k, , n]) => n ? TM(r2((L || []).reduce((p, x) => p + num(x[k]), 0)), 1) : TD('')).join('')}</tr>`);
    const T = TS(V.d), cta = Object.keys(T.refs || {}).find(k => /^\d+$/.test(k) && concManual(V.d, k) === c); let av = '';
    if (cta) { try { const K = compara(V, cta), n = K ? K.soloMan.length + K.soloApp.length + K.difs.length : 0, rf = T.refs[cta]; if (K) av = `<section class="aud-card aud-tp-av"><span class="aud-ci-niv ${n ? 'n-medio' : 'n-alto'}">${n ? cuenta(n, 'diferencia', 'diferencias') : 'Coincide'}</span><p>Comparada con la conciliación automática <b>${esc(rf)}</b>: aquí ${cuenta(K.man.n, 'cheque', 'cheques')} por ${Q(K.man.tot)}; la automática ${K.app.n} por ${Q(K.app.tot)}.</p><div class="aud-acc">${irBtn(rf, 'Abrir ' + rf, 'Abre la conciliación automática ' + rf)}</div></section>`; } catch (x) { av = ''; } }
    return av + kpis([['Fecha de corte', esc(fdl(c.corte) || '—')], ['Saldo según estado de cuenta', Q(num(c.extracto))], ['Saldo según libros', Q(num(c.libros))], ['Diferencia no explicada', Q(r.dne), '', Math.abs(r.dne) > 0.005 ? 'aud-ce-mal' : 'aud-ce-ok']])
      + sec(V, 'tr', '(+) Depósitos en tránsito', mov(c.transito, [['fecha', 'Fecha', 0, 'd'], ['doc', 'Documento'], ['monto', 'Monto', 1]]), true)
      + sec(V, 'ch', '(−) Cheques en circulación', mov(c.cheques, [['fecha', 'Fecha', 0, 'd'], ['no', 'Cheque'], ['benef', 'Beneficiario'], ['monto', 'Monto', 1], ['ant', 'Antigüedad', 0, 'a']]), true)
      + sec(V, 'nd', '(−) Notas de débito no registradas', mov(c.nd, [['fecha', 'Fecha', 0, 'd'], ['doc', 'Documento'], ['concepto', 'Concepto'], ['monto', 'Monto', 1]]), false)
      + sec(V, 'nc', '(+) Notas de crédito no registradas', mov(c.nc, [['fecha', 'Fecha', 0, 'd'], ['doc', 'Documento'], ['concepto', 'Concepto'], ['monto', 'Monto', 1]]), false)
      + sec(V, 'res', 'Resultado de la conciliación', tabla(TH('Concepto') + TH('Monto', 1), [`<tr>${TD('Saldo conciliado del banco')}${TM(r.banco)}</tr>`, `<tr>${TD('Saldo de libros ajustado')}${TM(r.libAj)}</tr>`], `<tr>${TD('<b>Diferencia no explicada (banco conciliado − libros ajustado)</b>')}${TSEM(r.dne, 0.005, 100)}</tr>`) + `<h4 class="aud-tp-h4">Antigüedad de cheques en circulación</h4>` + tabla(TH('Antigüedad') + TH('Monto', 1), BUCKETS.map((b, i) => `<tr>${TD(b)}${TM(r2(ag[i]))}</tr>`)), true) + cobertura(V, c, r);
  }
  function hInv(V, c) {
    const d = c.d || {};
    const tb = L => L && L.length ? tabla(TH('Producto') + TH('Presentación') + TH('Vence') + TH('Existencia', 1) + TH('Costo', 1) + TH('Total', 1), L.map(x => `<tr>${TD(esc(x.prod))}${TD(esc(x.pres || ''))}${TD(x.ve ? esc(fdl(x.ve)) : '<b>sin fecha</b>', 'aud-tp-nw')}${TN(x.st)}${TM(x.co)}${TM(x.tt)}</tr>`), `<tr>${TD('<b>Total</b>')}${TD('')}${TD('')}${TD('')}${TD('')}${TM(r2(L.reduce((p, x) => p + num(x.tt), 0)), 1)}</tr>`) : nota('Ninguno.');
    const dif = d.libros === null || d.libros === undefined ? null : r2(num(d.tot) - num(d.libros)), crec = d.ant ? r2((num(d.tot) / num(d.ant) - 1) * 100) : null;
    let h = nota(`Inventario del cliente «${esc(d.nombre || '')}» al ${esc(fdl(d.corte || ''))}: ${ent(d.n)} productos. Generado en AuditOS el ${esc(fdl(d.gen))}.`);
    h += sec(V, 'res', 'Resumen del cotejo', tabla(TH('Concepto') + TH('Monto', 1), [`<tr>${TD('Total del inventario del cliente (suma de productos)')}${TM(d.tot, 1)}</tr>`, `<tr>${TD('Total que indica el archivo')}${TM(d.totDoc)}</tr>`, `<tr>${TD('Saldo en libros al cierre')}${TM(d.libros)}</tr>`, `<tr>${TD('<b>Diferencia (inventario − libros)</b>')}${dif === null ? TM(null) : TSEM(dif, 0.01, 100)}</tr>`, `<tr>${TD('Saldo al inicio del ejercicio (libros)' + (crec !== null ? ` <small>(${crec > 0 ? '+' : ''}${esc(crec.toFixed(2))} %)</small>` : ''))}${TM(d.ant)}</tr>`, `<tr>${TD('Productos con existencia × costo distinto del total')}${TN((d.calc || []).length)}</tr>`]), true);
    [['venc', `Vencidos al cierre (${(d.vencidos || []).length}) · ${Q(d.vencT || 0)}`, d.vencidos], ['v1', `Vencen en el primer semestre siguiente (${(d.v1 || []).length}) · ${Q(d.v1T || 0)}`, d.v1], ['v2', `Vencen en el segundo semestre siguiente (${(d.v2 || []).length}) · ${Q(d.v2T || 0)}`, d.v2], ['sinf', `Sin fecha de vencimiento (${(d.sinF || []).length}) · ${Q(d.sinFT || 0)}`, d.sinF], ['nomed', `Artículos que no son medicamento (${(d.nomed || []).length}) · ${Q(d.nomedT || 0)}`, d.nomed], ['bajo', `Costos unitarios sospechosos (${(d.bajo || []).length})`, d.bajo], ['top', `Los 10 productos de mayor valor · ${Q(d.topT || 0)}${d.tot ? ' (' + r2(num(d.topT) / num(d.tot) * 100).toFixed(2) + ' %)' : ''}`, d.top], ['calc', `Existencia × costo distinto del total (${(d.calc || []).length})`, d.calc]].forEach(([k, t, L]) => { if (k === 'calc' && !(L || []).length) return; h += sec(V, k, t, tb(L), false); });
    const ap = d.ap; if (ap) h += sec(V, 'ap', `Contra el inventario de apoyo «${esc(ap.nombre || '')}» (${esc(String(ap.n || 0))} productos · ${Q(ap.tot)})`, nota(`${esc(String(ap.comun || 0))} productos están en ambos; ${(ap.solo || []).length} solo en el inventario del cierre (${Q(ap.soloT || 0)}); ${esc(String(ap.soloB || 0))} solo en el de apoyo.`) + `<h4 class="aud-tp-h4">Solo en el inventario del cierre (${(ap.solo || []).length})</h4>` + tabla(TH('Producto') + TH('Existencia', 1) + TH('Total', 1), (ap.solo || []).map(x => `<tr>${TD(esc(x.prod))}${TN(x.st)}${TM(x.tt)}</tr>`)) + `<h4 class="aud-tp-h4">Mismo producto con costo distinto (${(ap.dco || []).length})</h4>` + tabla(TH('Producto') + TH('Costo al cierre', 1) + TH('Costo en el de apoyo', 1), (ap.dco || []).map(x => `<tr>${TD(esc(x.prod))}${TM(x.co)}${TM(x.coB)}</tr>`)), false);
    return h;
  }
  function cuerpo(V, c, REC) {
    const t = c.tipo;
    if (t === 'tescaja') return hCaja(V, c); if (t === 'tesconc') return hConc(V, c); if (t === 'tesventa') return hVenta(V, c); if (t === 'tescompra') return hCompra(V, c);
    if (t === 'tesmes') return hMes(V, c); if (t === 'tesdia') return hDia(V, c, REC); if (t === 'arqueo') return hArqueo(V, c); if (t === 'fondo') return hFondo(V, c);
    if (t === 'conciliacion') return hConcMan(V, c); if (t === 'invcot') return hInv(V, c); return '';
  }

  function htmlFirmas(V, t) {
    const ed = E().puedeEditar(V.a), lk = cerrada(t), jefe = window.MonterrosoAuditos.jefe(), modo = ((V.H.S().equipo || {}).modo) || 'equipo', el = (t.firmas || {}).elaboro;
    const f = FIRMAS.map(([k, tt]) => { const x = (t.firmas || {})[k], mismo = k !== 'elaboro' && modo !== 'individual' && el && el.email && el.email === yo();
      return `<div class="aud-mt-fi"><span class="aud-eti">${tt}</span>${x ? `<b>${esc(x.nombre)}</b><small>${esc(fdl(x.en))}${x.nube ? ' · en AuditOS' : ''}</small>${ed && !x.nube && x.email === yo() && (k === 'autorizo' || !lk) ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-tp-quitar="${k}" title="Quita tu firma de «${tt}»">Quitar mi firma</button>` : ''}` : ed && !lk ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-tp-firmar="${k}" ${mismo ? 'disabled title="Tú elaboraste este papel: lo revisa o autoriza otra persona del equipo"' : `title="${k === 'autorizo' ? 'Autoriza el papel y lo cierra; pide confirmar' : 'Firma como quien ' + tt.toLowerCase() + ' este papel'}"`}>Firmar</button>` : '<small>Sin firmar</small>'}</div>`; }).join('');
    return `<section class="aud-card"><h3>Firmas</h3><div class="aud-mt-fs">${f}</div>${lk && jefe && ed ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-tp-reabrir title="Quita la autorización para poder cambiarlo; pide confirmar">Reabrir (quita la autorización)</button></div>' : ''}</section>`;
  }
  function htmlVista(V, c) {
    const t = trabajo(V.H.S(), V.d, c), ed = E().puedeEditar(V.a), lk = cerrada(t), dis = !ed || lk ? 'disabled' : '', [et, cls] = estadoTxt(t), C = ceds(V.d), pd = C[c.padre];
    const atras = V.pila.length ? V.pila[V.pila.length - 1].ref : '', sube = !atras && pd && TIPOS.includes(pd.tipo) ? pd.ref : '';
    const cab = `<section class="aud-card aud-tp-cab"><div class="aud-cn-cab"><div class="aud-acc">${atras ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-tp-volver title="Regresa a ${esc(atras)}">‹ ${esc(atras)}</button>` : ''}${sube ? irBtn(sube, '‹ ' + sube, 'Sube al papel ' + sube) : ''}</div><span class="aud-ci-niv ${cls}">${esc(et)}</span></div><span class="aud-eti">${esc(TIPO_N[c.tipo] || c.tipo)} · de AuditOS</span><h3 class="aud-ci-h">${esc(c.ref)} · ${esc(c.titulo || '')}</h3>${pd ? `<p class="m-texto-suave aud-tp-p">Está en ${esc(pd.ref)} · ${esc(pd.titulo || '')}${lk ? ' · <b>autorizado: queda cerrado</b>' : ''}</p>` : ''}</section>`;
    const obs = `<section class="aud-card"><div class="aud-cn-meta"><label class="erp-campo aud-cn-ancho"><span>Observaciones</span><textarea rows="3" data-tp-c="obs" ${dis}>${esc(t.obs || '')}</textarea></label><label class="erp-campo aud-cn-ancho"><span>Conclusión</span><textarea rows="3" data-tp-c="conclusion" ${dis} placeholder="¿Qué concluyes de este papel? ¿Qué queda pendiente?">${esc(t.conclusion || '')}</textarea></label></div></section>`;
    const REC = c.tipo === 'tesdia' && !String(c.k || '').startsWith('C:') ? Z.rec.get(fuenteId(V.d)) || null : null;
    return cab + cuerpo(V, c, REC) + obs + htmlFirmas(V, t) + (ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>');
  }
  const quieto = (V, fn) => { const y = V.cu.scrollTop; fn(); V.cu.scrollTop = y; };
  function pintar(V) {
    const c = papel(V.d, V.ref);
    if (!c) { V.raiz.innerHTML = `<section class="aud-card"><p>No encuentro el papel ${esc(V.ref)} en la copia de la nube de AuditOS.</p></section>`; return; }
    V.c = c; V.raiz.innerHTML = htmlVista(V, c);
    const cab = V.h.querySelector('.erp-hoja-cabeza h2'); if (cab) cab.textContent = 'Papel ' + c.ref;
    V.h.querySelectorAll('[data-tp-pdf],[data-tp-xlsx]').forEach(b => { b.disabled = false; });
    if (c.tipo === 'tesdia' && !String(c.k || '').startsWith('C:') && !Z.rec.has(fuenteId(V.d))) {
      const ref = c.ref; cargarRec(V).then(REC => { if (V.ref !== ref || !V.h.isConnected) return; const box = V.raiz.querySelector('[data-tp-rec]'); if (box) box.innerHTML = htmlRec(V, c, REC); }).catch(x => { const box = V.raiz.querySelector('[data-tp-rec]'); if (box) box.innerHTML = `<p class="erp-rojo">No se pudo leer el archivo de recibos: ${esc(x.message || x)}</p>`; });
    }
  }
  function ir(V, ref, apilar) {
    if (!ref) return;
    if (apilar && V.ref) V.pila.push({ ref: V.ref, y: V.cu.scrollTop });
    V.ref = ref; pintar(V); V.cu.scrollTop = 0;
  }
  function volver(V) { const p = V.pila.pop(); if (!p) return; V.ref = p.ref; pintar(V); V.cu.scrollTop = p.y; }

  async function abrir(a, ref) {
    if (!a) { A.aviso('Abre primero la auditoría.'); return; }
    const pie = '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-tp-xlsx disabled title="Baja este papel en Excel (.xlsx) a Descargas">Bajar en Excel</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-tp-pdf disabled title="Baja este papel en PDF a Descargas">Bajar en PDF</button>';
    const h = A.abrirHoja('Papel de tesorería', `<div class="erp-hoja-cuerpo aud-tp-cu"><div class="aud-app aud-tp" data-tp-raiz>${A.htmlBarra('Abriendo el papel')}</div></div>`, pie);
    h.classList.add('aud-tp-hoja');
    const V = { a, h, raiz: h.querySelector('[data-tp-raiz]'), cu: h.querySelector('.aud-tp-cu'), pila: [], ref: null, d: null, H: null, tm: null };
    try { const [d, X] = await Promise.all([nubeDe(a), estadoDe(a)]); V.d = d; V.H = anfitrion(a, X); }
    catch (x) { V.raiz.innerHTML = `<p class="erp-rojo">No se pudo leer la auditoría: ${esc(x.message || x)}</p>`; return; }
    if (!V.d) { V.raiz.innerHTML = '<p class="m-texto-suave">Esta auditoría no tiene copia de la nube de AuditOS.</p>'; return; }
    enlazarHoja(V); ir(V, ref, false);
    const ob = new MutationObserver(() => { if (!h.isConnected) { ob.disconnect(); clearTimeout(V.tm); if (V.pendiente) guardarH(V.a, V.H); llenarListas(); } }); ob.observe(document.body, { childList: true });
  }
  function enlazarHoja(V) {
    const h = V.h;
    h.addEventListener('toggle', e => { const el = e.target; if (el && el.dataset && el.dataset.tpSec) Z.ab.set(el.dataset.tpSec, el.open); }, true);
    h.addEventListener('input', e => {
      const t = e.target;
      if (t.matches('[data-tp-q]')) { filtrar(t); return; }
      if (t.matches('[data-tp-c]')) { const w = asegurar(V.H.S(), V.d, V.c); w[t.dataset.tpC] = t.value; w.en = new Date().toISOString(); w.por = A.iniciales(); V.pendiente = true; clearTimeout(V.tm); V.tm = setTimeout(() => { V.pendiente = false; guardarH(V.a, V.H); }, 700); }
    });
    h.addEventListener('change', async e => { const t = e.target; if (!t.matches('[data-tp-nom]')) return; const w = asegurar(V.H.S(), V.d, V.c); w.nombres = t.checked; if (!(await guardarH(V.a, V.H))) t.checked = !t.checked; });
    h.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b || b.disabled || !h.contains(b)) return; const ds = b.dataset;
      if ('tpVolver' in ds) { volver(V); return; }
      if (ds.tpIr) { ir(V, ds.tpIr, true); return; }
      if (ds.tpCaso !== undefined) { verCaso(V, V.c, errs(V.c)[+ds.tpCaso]); return; }
      if (ds.tpTipo) { verTipo(V, V.c, ds.tpTipo); return; }
      if ('tpTraer' in ds) { traerFuente(V, b); return; }
      if ('tpPdf' in ds) { exportar(V, 'pdf', b); return; }
      if ('tpXlsx' in ds) { exportar(V, 'xlsx', b); return; }
      if (ds.tpFirmar) { const k = ds.tpFirmar, go = async () => { const w = asegurar(V.H.S(), V.d, V.c); w.firmas = w.firmas || {}; w.firmas[k] = { nombre: (A.S.yo && A.S.yo.usuario) || A.iniciales(), email: yo(), en: new Date().toISOString() }; if (await guardarH(V.a, V.H)) { A.aviso(k === 'autorizo' ? 'Autorizado: el papel queda cerrado.' : 'Firmado.'); quieto(V, () => pintar(V)); } else { delete w.firmas[k]; } };
        if (k === 'autorizo') A.confirmar('¿Autorizar el papel?', `«${esc(V.c.ref)}» queda cerrado hasta que Administración lo reabra.`, 'Autorizar', go); else go(); return; }
      if (ds.tpQuitar) { const w = asegurar(V.H.S(), V.d, V.c), k = ds.tpQuitar, ant = (w.firmas || {})[k]; delete w.firmas[k]; if (await guardarH(V.a, V.H)) quieto(V, () => pintar(V)); else if (ant) w.firmas[k] = ant; return; }
      if ('tpReabrir' in ds) { A.confirmar('¿Reabrir el papel?', 'Se quita la firma de autorización y se puede volver a trabajar. Queda en el historial.', 'Reabrir', async () => { const w = asegurar(V.H.S(), V.d, V.c), ant = w.firmas.autorizo; delete w.firmas.autorizo; if (await guardarH(V.a, V.H)) quieto(V, () => pintar(V)); else w.firmas.autorizo = ant; }); }
    });
  }
  function filtrar(inp) {
    const box = inp.closest('.aud-tp-bus'), tw = box && box.nextElementSibling; if (!tw) return;
    const q = A.normal ? A.normal(inp.value.trim()) : nrm(inp.value); let n = 0;
    tw.querySelectorAll('tbody tr').forEach(tr => { const si = !q || (A.normal ? A.normal(tr.textContent) : nrm(tr.textContent)).includes(q); tr.hidden = !si; if (si) n++; });
    const c = box.querySelector('[data-tp-cnt]'); if (c) c.textContent = q ? cuenta(n, 'fila', 'filas') : '';
  }
  async function traerFuente(V, b) {
    const NT = window.MonterrosoAudNubeTodo; if (!NT || !NT.traerAdjuntos) { A.aviso('En este equipo falta «Ver todo lo de AuditOS»: actualiza el MONTERROSO.', 8000); return; }
    b.disabled = true; b.textContent = 'Trayendo…';
    let r; try { r = await NT.traerAdjuntos(V.d, V.H.S(), V.a); } catch (x) { r = { ok: 0, mal: [String(x.message || x)], sin: '' }; }
    if (r.sin) A.aviso(`El archivo de recibos no se trajo: ${r.sin}.`, 9000);
    else if (r.ok) { if (await guardarH(V.a, V.H)) { A.aviso(`${cuenta(r.ok, 'archivo traído', 'archivos traídos')} de AuditOS a «Originales».`, 7000); quieto(V, () => pintar(V)); return; } }
    else if (r.mal && r.mal.length) A.aviso('No se pudo traer: ' + r.mal.slice(0, 3).join('; '), 10000);
    else A.aviso('No había nada que traer.');
    if (b.isConnected) { b.disabled = false; b.textContent = 'Traer el archivo de recibos'; }
  }

  function hoja2(titulo, html) { const h = A.abrirHoja(titulo, `<div class="erp-hoja-cuerpo aud-tp-cu"><div class="aud-app aud-tp" data-tp-w>${html}</div></div>`, ''); h.classList.add('aud-tp-hoja', 'aud-tp-hoja2'); return h; }
  const tbW = (cab, filas) => filas.length ? `<div class="aud-tp-tw"><table class="aud-tp-t"><thead><tr>${cab.map(([t, n]) => TH(esc(t), n)).join('')}</tr></thead><tbody>${filas.join('')}</tbody></table></div>` : nota('No se encontraron registros.');
  function verTipo(V, c, tipo) {
    const T = errs(c), L = T.map((e, i) => ({ e, i })).filter(o => o.e.tipo === tipo), alta = L.some(o => o.e.sev === 'alta');
    const html = `<p class="aud-tp-chips"><span class="aud-ci-niv">${cuenta(L.length, 'caso', 'casos')}</span><span class="aud-ci-niv">${Q(sumAbs(L.map(o => o.e)))}</span><span class="aud-ci-niv ${alta ? 'n-bajo' : 'n-medio'}">${alta ? 'Prioridad alta' : 'Prioridad media'}</span></p>${L.length > 12 ? bus() : ''}<div class="aud-tp-tw"><table class="aud-tp-t"><thead><tr>${TH('')}${TH('Fecha')}${TH('Detalle')}${TH('Monto', 1)}</tr></thead><tbody>${L.map(o => `<tr>${TD(ojoCaso(o.i), 'aud-tp-oj')}${TD(esc(fdl(o.e.f)) || '—', 'aud-tp-nw')}${TD(esc(o.e.desc))}${o.e.monto ? TM(o.e.monto) : TD('', 'n')}</tr>`).join('')}</tbody></table></div>${nota('Toca el ojito de un caso para ver los recibos, facturas, cheques o movimientos del banco que lo forman.')}`;
    const h = hoja2(tipo, html);
    h.addEventListener('input', e => { if (e.target.matches('[data-tp-q]')) filtrar(e.target); });
    h.addEventListener('click', e => { const b = e.target.closest('[data-tp-caso]'); if (b) verCaso(V, c, T[+b.dataset.tpCaso]); });
  }
  async function verCaso(V, c, e) {
    if (!e) return;
    const h = hoja2(e.tipo, A.htmlBarra('Buscando los registros del caso')), w = h.querySelector('[data-tp-w]');
    let REC = Z.rec.get(fuenteId(V.d)) || null; if (!REC && fuenteId(V.d)) { try { REC = await cargarRec(V); } catch (x) { REC = { sin: 'No se pudo leer el archivo de recibos.' }; } }
    const sinR = !REC || REC.sin || REC.falta, R = sinR ? [] : REC.R, D = sinR ? [] : REC.D, M = movs(V.d), doc = String(e.doc == null ? '' : e.doc).trim(), f = String(e.f || '').slice(0, 10), tipo = e.tipo || '', desc = e.desc || '';
    const dia = (k, x) => { const r = x ? diaRef(V.d, k, String(x).slice(0, 10)) : ''; return r ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-tp-dia="${esc(r)}" title="Abre el papel del día ${esc(fdl(x))}">Abrir el día ›</button>` : ''; };
    const rec = r => `<tr class="${r.anulado ? 'aud-tp-anu' : ''}">${TD(esc(fdl(r.fecha)), 'aud-tp-nw')}${TD(esc(r.hoja || '') + ' · ' + esc(String(r.fila == null ? '' : r.fila)))}${TD('<b>' + esc(r.recibo || '') + '</b>' + (r.anulado ? ' <span class="aud-ci-niv">anulado</span>' : ''))}${TD(r.sin_cliente ? '<b>SIN CLIENTE</b>' : esc(r.paciente || r.cliente || ''))}${TM(r.total)}${TD(dia('CAJA', r.fecha))}</tr>`;
    const mov = m => `<tr>${TD(esc(fdl(m.f)), 'aud-tp-nw')}${TD(esc(m.num))}${TD(esc(m.desc))}${TD(esc(m.doc || ''))}${m.deb ? TM(m.deb) : TD('', 'n')}${m.cre ? TM(m.cre) : TD('', 'n')}</tr>`;
    const cR = [['Fecha'], ['Hoja · Fila'], ['Recibo'], ['Paciente'], ['Total', 1], ['']], cM = [['Fecha'], ['Cuenta'], ['Descripción'], ['Documento'], ['Débito', 1], ['Crédito', 1]];
    const avR = sinR && /recib|dep[oó]sit|cobrad|caja|ventas fel/i.test(tipo) ? `<p class="aud-im-c">${esc((REC && REC.sin) || 'Los recibos de caja están en el archivo de AuditOS, que todavía no está en «Originales».')}</p>` : '';
    let html = '';
    if (/^Recibo repetido|^Recibo con fecha fuera/.test(tipo)) html = nota(`Recibos con el número <b>${esc(doc)}</b>:`) + tbW(cR, R.filter(r => String(r.recibo || '').trim() === doc).map(rec));
    else if (/^Recibos faltantes/.test(tipo)) { const m = desc.match(/(\d+)(?:\s+al\s+(\d+))?/), p = m ? +m[1] : +doc, q = m && m[2] ? +m[2] : p, L = R.filter(r => /^\d+$/.test(String(r.recibo || '').trim()) && +r.recibo >= p - 3 && +r.recibo <= q + 3).sort((x, y) => +x.recibo - +y.recibo); html = nota(`Faltan del <b>${p}</b> al <b>${q}</b>. Recibos alrededor del hueco:`) + tbW(cR, L.map(rec)); }
    else if (/^Depósito en el banco sin recibos/.test(tipo)) { const Lm = M.filter(m => m.f === f && m.cre > 0 && (!e.num || m.num === e.num)), G = {}; R.filter(r => r.fecha && Math.abs(dd(r.fecha, f)) <= 3).forEach(r => { const z = G[r.fecha] = G[r.fecha] || { n: 0, t: 0 }; if (!r.anulado) { z.n++; z.t += num(r.total); } });
      html = '<h4 class="aud-tp-h4">Créditos del banco ese día</h4>' + tbW(cM, Lm.map(mov)) + '<h4 class="aud-tp-h4">Cortes de caja cercanos (±3 días)</h4>' + tbW([['Fecha'], ['Recibos', 1], ['Total', 1], ['']], Object.entries(G).sort().map(([x, z]) => `<tr>${TD(esc(fdl(x)))}${TN(z.n)}${TM(r2(z.t))}${TD(dia('CAJA', x))}</tr>`)); }
    else if (/^Depósito|^Cobrado sin depositar|^Depositado más|^Efectivo cobrado/.test(tipo)) { const Lr = R.filter(r => r.fecha === f && !r.anulado), Ld = D.filter(x => String(x.fecha_corte || '').slice(0, 10) === f), Lm = M.filter(m => m.cre > 0 && dd(f, m.f) >= 0 && dd(f, m.f) <= 15 && clase(m) === 'deposito');
      html = nota(`Corte del ${esc(fdl(f))}: ${cuenta(Lr.length, 'recibo', 'recibos')} por ${Q(r2(Lr.reduce((p, r) => p + num(r.total), 0)))}. ${dia('CAJA', f)}`) + '<h4 class="aud-tp-h4">Depósitos anotados en el corte</h4>' + tbW([['Hoja · Fila'], ['Fecha de depósito'], ['Monto', 1]], Ld.map(x => `<tr>${TD(esc(x.hoja || '') + ' · ' + esc(String(x.fila == null ? '' : x.fila)))}${TD(x.fecha_deposito ? esc(fdl(x.fecha_deposito)) : '<b>sin fecha</b>')}${TM(x.monto)}</tr>`)) + '<h4 class="aud-tp-h4">Depósitos en el banco de ese día a 15 días después</h4>' + tbW(cM, Lm.map(mov)); }
    else if (/^Ventas FEL sin recibo|^Recibos de caja sin factura/.test(tipo)) { const Vv = felDocs(V.d).filter(x => x.lado === 'v' && !x.anul && String(x.f).slice(0, 10) === f), Lr = R.filter(r => r.fecha === f && !r.anulado);
      html = nota(`${esc(fdl(f))}: recibos ${Q(r2(Lr.reduce((p, r) => p + num(r.total), 0)))} (${Lr.length}) contra FEL ${Q(r2(Vv.reduce((p, x) => p + num(x.tot), 0)))} (${Vv.length}). ${dia('CAJA', f)}`) + '<h4 class="aud-tp-h4">Facturas y recibos FEL de ese día</h4>' + tbW([['Documento'], ['Receptor'], ['Total', 1]], Vv.map(x => `<tr>${TD(esc((x.tipo || '') + ' ' + (x.serie ? x.serie + '-' : '') + x.num))}${TD(esc(x.nomR || x.idR || ''))}${TM(x.tot)}</tr>`)); }
    else if (/^Factura/.test(tipo)) { const m = desc.match(/[Ff]actura\s+(\S+?)(?:\s+de|\s+\(|$)/), fs = m ? m[1] : '', sn = fs.split('-'), nu = sn[sn.length - 1], F = felDocs(V.d).filter(x => x.lado === 'c' && (String(x.num) === nu || String(x.serie) === nu)), Cq = cheques(V.d).filter(q => (q.facts || []).some(fa => String(fa.num) === nu || String(fa.serie) === nu)), mp = mapCompra(V.d);
      html = '<h4 class="aud-tp-h4">Factura en la SAT</h4>' + tbW([['Fecha'], ['Factura'], ['Proveedor'], ['IVA', 1], ['Total', 1], ['']], F.map(x => `<tr>${TD(esc(fdl(x.f)), 'aud-tp-nw')}${TD(esc((x.serie ? x.serie + '-' : '') + x.num))}${TD(esc(x.nomE || x.nitE))}${TM(x.iva)}${TM(x.tot)}${TD(esMed(V.d, x.nitE, x.nomE) ? dia('C:' + (num(x.iva) > 0 ? mp.iva : mp.exenta), x.f) : '')}</tr>`))
        + '<h4 class="aud-tp-h4">Cheques que la pagan</h4>' + tbW([['Cheque'], ['Fecha'], ['Beneficiario'], ['Pagado por esta factura', 1], ['Total del cheque', 1]], Cq.map(q => { const fa = (q.facts || []).filter(x => String(x.num) === nu || String(x.serie) === nu); return `<tr>${TD('<b>' + esc(q.no) + '</b>' + (q.anul ? ' <span class="aud-ci-niv">anulado</span>' : ''))}${TD(q.f ? esc(fdl(q.f)) : 'sin fecha')}${TD(esc(q.benef || ''))}${TM(r2(fa.reduce((p, x) => p + num(x.m), 0)))}${TM(q.m)}</tr>`; })); }
    else if (/^Cheque|^Fecha de cheque/.test(tipo)) { const no = doc || (desc.match(/Cheque\s+(\d+)/) || [])[1] || '', q = cheques(V.d).find(x => String(+x.no) === String(+no)), Lm = M.filter(m => m.deb > 0 && (String(+m.doc) === String(+no) || new RegExp('0*' + no + '\\s*$').test(m.desc)));
      html = `<h4 class="aud-tp-h4">Cheque ${esc(no)} en el listado del cliente</h4>` + (q ? tbW([['Fecha'], ['Beneficiario'], ['Monto', 1], ['Estado'], ['Listado']], [`<tr>${TD((q.f ? esc(fdl(q.f)) : 'sin fecha') + (q.fOrig !== undefined && q.fOrig !== q.f ? ' <small>(listado: ' + (q.fOrig ? esc(fdl(q.fOrig)) : 'sin fecha') + ')</small>' : ''))}${TD(esc(q.benef || ''))}${TM(q.m)}${TD(q.anul ? 'Anulado' : 'Emitido')}${TD(esc(q.arch || ''))}</tr>`]) + ((q.facts || []).length ? '<h4 class="aud-tp-h4">Facturas que paga</h4>' + tbW([['Factura'], ['NIT'], ['Monto', 1]], q.facts.map(fa => `<tr>${TD(esc((fa.serie ? fa.serie + '-' : '') + fa.num))}${TD(esc(fa.nit))}${TM(fa.m)}</tr>`)) : '') : nota('No está en los listados de cheques del cliente.')) + '<h4 class="aud-tp-h4">Movimientos del banco</h4>' + tbW(cM, Lm.map(mov)); }
    else if (/^Diferencia sin explicar/.test(tipo)) { const n0 = (desc.match(/Cuenta\s+(\d+)/) || [])[1], r = n0 && (TS(V.d).refs || {})[n0]; html = nota(esc(desc)) + (r && ceds(V.d)[r] ? `<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-tp-dia="${esc(r)}" title="Abre la conciliación ${esc(r)}">Abrir la conciliación ${esc(r)}</button></div>` : ''); }
    else html = nota(esc(desc)) + nota('Este tipo de caso no tiene registros adicionales que mostrar.');
    const ch = [e.f ? esc(fdl(e.f)) : '', e.monto ? Q(e.monto) : '', e.sev ? (e.sev === 'alta' ? 'Prioridad alta' : 'Prioridad ' + esc(e.sev)) : ''].filter(Boolean);
    w.innerHTML = `${ch.length ? `<p class="aud-tp-chips">${ch.map((x, i) => `<span class="aud-ci-niv ${i === 2 && e.sev === 'alta' ? 'n-bajo' : ''}">${x}</span>`).join('')}</p>` : ''}<p class="aud-tp-desc">${esc(desc)}</p>${avR}${html}`;
    h.addEventListener('click', ev => { const b = ev.target.closest('[data-tp-dia]'); if (!b) return; document.querySelectorAll('.aud-tp-hoja2').forEach(x => x.remove()); ir(V, b.dataset.tpDia, true); });
  }

  function limpio(V, c, REC) {
    const t = trabajo(V.H.S(), V.d, c), box = document.createElement('div'); box.innerHTML = cuerpo(V, c, REC);
    box.querySelectorAll('[data-tp-rec]').forEach(x => { x.innerHTML = REC ? htmlRec(V, c, REC) : ''; });
    box.querySelectorAll('.aud-tp-solo, button, input, select, .aud-tp-falta').forEach(x => x.remove());
    if (!t.nombres) box.querySelectorAll('.aud-tp-pac').forEach(x => x.remove());
    box.querySelectorAll('.aud-tp-kpis').forEach(k => { const tb = document.createElement('div'); tb.innerHTML = `<table class="aud-tp-t"><tbody>${[...k.querySelectorAll('.aud-kpi')].map(x => `<tr><td>${x.querySelector('.aud-eti') ? x.querySelector('.aud-eti').innerHTML : ''}</td><td class="n">${x.querySelector('b') ? x.querySelector('b').innerHTML : ''}${x.querySelector('small') ? ' · ' + x.querySelector('small').innerHTML : ''}</td></tr>`).join('')}</tbody></table>`; k.replaceWith(tb.firstElementChild); });
    box.querySelectorAll('details').forEach(x => { const s = x.querySelector(':scope > summary'), div = document.createElement('div'), h2 = document.createElement('h2'); h2.innerHTML = s ? s.innerHTML : ''; div.appendChild(h2); const sc = x.querySelector(':scope > .aud-tp-sc'); if (sc) while (sc.firstChild) div.appendChild(sc.firstChild); x.replaceWith(div); });
    box.querySelectorAll('.aud-tp-sem').forEach(x => x.replaceWith(document.createTextNode(x.textContent)));
    return { box, t };
  }
  function bloques(V, c, box, t) {
    const a = V.a, fin = encFin(V), out = [], fir = FIRMAS.map(([k, tt]) => { const z = (t.firmas || {})[k]; return `<div><small>${tt}</small><b>${z ? esc(z.nombre) : '&nbsp;'}</b><small>${z ? esc(fdl(z.en)) : ''}</small></div>`; }).join('');
    out.push(`<header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>${esc(String(c.titulo || '').toUpperCase())}</h1><p>${esc(a.entidad)} · período terminado el ${esc(fdl(fin))} · Referencia de P/T: ${esc(c.ref)}</p></div></header>`);
    const visita = el => {
      if (el.nodeType !== 1) return;
      if (el.tagName === 'TABLE') { const head = el.querySelector('thead') ? el.querySelector('thead').outerHTML : '', foot = el.querySelector('tfoot') ? el.querySelector('tfoot').outerHTML : '', F = [...el.querySelectorAll('tbody > tr')]; if (!F.length) { out.push(`<table>${head}${foot}</table>`); return; } for (let i = 0; i < F.length; i += 28) { const last = i + 28 >= F.length; out.push(`<table>${head}<tbody>${F.slice(i, i + 28).map(r => r.outerHTML).join('')}</tbody>${last ? foot : ''}</table>`); } return; }
      if (/^(H2|H3|H4|P)$/.test(el.tagName)) { out.push(`<${el.tagName.toLowerCase()}>${el.innerHTML}</${el.tagName.toLowerCase()}>`); return; }
      [...el.childNodes].forEach(visita);
    };
    [...box.childNodes].forEach(visita);
    out.push(`<h2>Observaciones</h2><p>${esc(t.obs || '—')}</p>`, `<h2>Conclusión</h2><p>${esc(t.conclusion || '—')}</p>`, `<div class="aud-mt-dfi aud-cn-dfi">${fir}</div><p class="aud-mt-pie">Auditores &amp; Consultores MONTERROSO</p>`);
    return out;
  }
  async function aPdf(B, alAvance) {
    if (!window.html2canvas) await A.cargarScript('/app/lib/pdf-salida/html2canvas.min.js');
    if (!(window.jspdf && window.jspdf.jsPDF)) await A.cargarScript('/app/lib/pdf-salida/jspdf.umd.min.js');
    const pdf = new window.jspdf.jsPDF({ unit: 'in', format: 'letter' }), W = 8.5, H = 11, M = 0.5; let y = M;
    for (let i = 0; i < B.length; i++) {
      const caja = document.createElement('div'); caja.className = 'aud-mt-fuera'; caja.innerHTML = `<div class="m-doc aud-mt-doc aud-tp-blq">${B[i]}</div>`; document.body.appendChild(caja);
      try {
        await Promise.all([...caja.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
        const doc = caja.firstElementChild, cv = await window.html2canvas(doc, { scale: 2, backgroundColor: '#ffffff', logging: false }), h = cv.height * W / cv.width;
        if (y + h > H - M && y > M) { pdf.addPage('letter'); y = M; }
        pdf.addImage(cv.toDataURL('image/jpeg', 0.9), 'JPEG', 0, y, W, Math.min(h, H - 2 * M)); y += h;
      } finally { caja.remove(); }
      if (alAvance) alAvance(i + 1, B.length);
    }
    return pdf.output('blob');
  }
  async function aXlsx(V, c, box, t) {
    await A.cargarScript('/app/lib/exceljs/exceljs.min.js');
    const wb = new window.ExcelJS.Workbook(), ws = wb.addWorksheet(String(c.ref).slice(0, 31).replace(/[\\/?*[\]:]/g, '-')), anch = [];
    const fila = (vals, o) => { const r = ws.addRow(vals.map(x => x.v)); vals.forEach((x, i) => { const cl = r.getCell(i + 1); if (x.q) cl.numFmt = '"Q" #,##0.00;"Q" -#,##0.00'; if (o && o.b) cl.font = { bold: true }; if (o && o.h) { cl.font = { bold: true, color: { argb: 'FFFFFFFF' } }; cl.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF7A2E3B' } }; } if (x.n) cl.alignment = { horizontal: 'right' }; anch[i] = Math.min(60, Math.max(anch[i] || 8, String(x.q ? Q(x.v) : x.v == null ? '' : x.v).length + 2)); }); return r; };
    const celdas = tr => [...tr.children].map(td => { const dv = td.getAttribute('data-v'); return dv !== null ? { v: Number(dv), q: td.getAttribute('data-q') === '1', n: true } : { v: td.textContent.replace(/\s+/g, ' ').trim(), n: td.classList.contains('n') }; });
    fila([{ v: String(c.titulo || '') }], { b: true }); fila([{ v: `${V.a.entidad} · período terminado el ${fdl(encFin(V))} · Referencia de P/T: ${c.ref}` }]); ws.addRow([]);
    const visita = el => {
      if (el.nodeType !== 1) return;
      if (el.tagName === 'TABLE') { el.querySelectorAll('thead tr').forEach(tr => fila([...tr.children].map(th => ({ v: th.textContent.trim(), n: th.classList.contains('n') })), { h: true })); el.querySelectorAll('tbody tr').forEach(tr => fila(celdas(tr))); el.querySelectorAll('tfoot tr').forEach(tr => fila(celdas(tr), { b: true })); ws.addRow([]); return; }
      if (/^(H2|H3|H4)$/.test(el.tagName)) { fila([{ v: el.textContent.replace(/\s+/g, ' ').trim() }], { b: true }); return; }
      if (el.tagName === 'P') { fila([{ v: el.textContent.replace(/\s+/g, ' ').trim() }]); return; }
      [...el.childNodes].forEach(visita);
    };
    [...box.childNodes].forEach(visita);
    fila([{ v: 'Observaciones' }], { b: true }); fila([{ v: t.obs || '—' }]); fila([{ v: 'Conclusión' }], { b: true }); fila([{ v: t.conclusion || '—' }]); ws.addRow([]);
    FIRMAS.forEach(([k, tt]) => { const z = (t.firmas || {})[k]; fila([{ v: tt }, { v: z ? z.nombre : '' }, { v: z ? fdl(z.en) : '' }]); });
    ws.columns.forEach((col, i) => { col.width = i === 0 ? Math.max(14, Math.min(46, anch[0] || 14)) : Math.max(10, anch[i] || 10); });
    const buf = await wb.xlsx.writeBuffer(); return new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }
  async function exportar(V, tipo, b) {
    const c = V.c; if (!c) return; const txt = b.textContent; b.disabled = true; b.textContent = tipo === 'pdf' ? 'Armando el PDF…' : 'Armando el Excel…';
    try {
      let REC = null; if (c.tipo === 'tesdia' && !String(c.k || '').startsWith('C:')) { REC = await cargarRec(V); if (REC && (REC.sin || REC.falta)) REC = null; }
      const { box, t } = limpio(V, c, REC), nombre = limpioNom(`${c.ref} ${c.titulo || ''}`) + (tipo === 'pdf' ? '.pdf' : '.xlsx');
      const blob = tipo === 'pdf' ? await aPdf(bloques(V, c, box, t), (i, n) => { b.textContent = `Armando el PDF… ${i} de ${n}`; }) : await aXlsx(V, c, box, t);
      A.bajarArchivo(blob, nombre); A.aviso(`«${nombre}» quedó en Descargas${t.nombres ? ', con los nombres de pacientes' : ''}.`, 6000);
    } catch (x) { A.aviso(`No se pudo armar el ${tipo === 'pdf' ? 'PDF' : 'Excel'}: ${x.message || x}`, 9000); }
    if (b.isConnected) { b.disabled = false; b.textContent = txt; }
  }

  function seccion() { setTimeout(llenarListas, 0); return `<section class="aud-card aud-tp-lista" data-tp-lista><h3>Papeles de tesorería de AuditOS</h3>${A.htmlBarra('Leyendo la copia de la nube')}</section>`; }
  async function llenarListas() {
    const L = [...document.querySelectorAll('[data-tp-lista]')]; if (!L.length) return; const a = activa(); if (!a) return;
    let d, S; try { const evi = window.MonterrosoAudEvi && window.MonterrosoAudEvi._Z; d = await nubeDe(a); S = evi && evi.a && evi.a.id === a.id && evi.S ? evi.S : (await estadoDe(a)).S; }
    catch (x) { L.forEach(el => { el.innerHTML = `<h3>Papeles de tesorería de AuditOS</h3><p class="erp-rojo">No se pudo leer la copia de la nube: ${esc(x.message || x)}</p>`; }); return; }
    L.forEach(el => { if (el.isConnected) { el.innerHTML = htmlLista(a, d, S); el.dataset.tpAud = a.id; } });
  }
  function htmlLista(a, d, S) {
    const T = '<h3>Papeles de tesorería de AuditOS</h3>';
    if (!d) return T + nota('Esta auditoría no tiene copia de la nube de AuditOS: sus papeles de tesorería se trabajan aquí cuando se trae de la nube.');
    const L = lista(d), extra = Object.keys(S.tesp || {}).filter(r => !ceds(d)[r]).map(r => papel(d, r)).filter(Boolean), todo = L.concat(extra);
    if (!todo.length) return T + nota('La copia de la nube no trae papeles de tesorería.');
    const nP = todo.filter(c => PRIN.includes(c.tipo)).length, nM = todo.length - nP, f = Z.lf, ve = c => f === 'todos' || (f === 'prin') === PRIN.includes(c.tipo), nv = todo.filter(ve).length;
    const fid = fuenteId(d), fu = TS(d).fuente, hf = fid ? (S.nubeAdj || {})[fid] : null;
    const filas = todo.map(c => { const t = trabajo(S, d, c), [et, cls] = estadoTxt(t), pd = ceds(d)[c.padre];
      return `<div class="aud-tp-li" data-tp-li="${PRIN.includes(c.tipo) ? 'prin' : 'md'}" data-tp-txt="${esc(nrm([c.ref, c.titulo, TIPO_N[c.tipo], pd && pd.titulo].join(' ')))}" ${ve(c) ? '' : 'hidden'}><div class="aud-tp-lin"><b>${esc(c.ref)} · ${esc(c.titulo || '')}</b><small>${esc(TIPO_N[c.tipo] || c.tipo)}${pd ? ' · en ' + esc(pd.ref) + ' ' + esc(pd.titulo || '') : ''}${hayAlgo(t) && (t.obs || t.conclusion) ? ' · con observaciones' : ''}</small></div><span class="aud-ci-niv ${cls}">${esc(et)}</span><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-tp-abrir="${esc(c.ref)}" title="Abre el papel ${esc(c.ref)} con su información de AuditOS, observaciones y firmas">Abrir</button></div>`; }).join('');
    return T + nota(`Lo que se trabajó en AuditOS: caja, conciliaciones, ventas, compras, desglose por mes y por día, arqueos, fondos y el cotejo del inventario. Cada papel se abre con su información, sus observaciones, su conclusión y sus firmas.${fu ? ` Recibos de caja: ${hf ? 'el archivo está en «Originales»' : 'el archivo todavía no está en «Originales»; se trae al abrir un día o con «Pasar lo de la nube»'} (${ent(fu.nR)} recibos y ${ent(fu.nD)} depósitos).` : ''}`)
      + `<div class="erp-chips aud-tp-chips" role="group" aria-label="Qué papeles se ven"><button type="button" class="m-chip" aria-pressed="${f === 'prin'}" data-tp-lf="prin" title="Los papeles principales">Papeles (${nP})</button><button type="button" class="m-chip" aria-pressed="${f === 'md'}" data-tp-lf="md" title="Los desgloses por mes y por día">Meses y días (${nM})</button><button type="button" class="m-chip" aria-pressed="${f === 'todos'}" data-tp-lf="todos" title="Todos los papeles de tesorería">Todos (${todo.length})</button></div>`
      + `<div class="aud-es-bus aud-tp-lbus" ${todo.length > 12 ? '' : 'hidden'}><label class="erp-buscar-local"><span class="sr-only">Buscar papel</span><input type="search" data-tp-lq placeholder="Referencia, cuenta o mes" autocomplete="off"></label><small data-tp-lcnt>${nv} de ${todo.length}</small></div><div class="aud-tp-ls">${filas}</div><p class="m-texto-suave aud-tp-lnada" hidden>Ningún papel coincide.</p>`;
  }
  function filtrarLista(box) {
    const q = nrm((box.querySelector('[data-tp-lq]') || {}).value || ''), f = Z.lf; let n = 0, tot = 0;
    box.querySelectorAll('[data-tp-li]').forEach(el => { tot++; const si = (f === 'todos' || el.dataset.tpLi === f) && (!q || el.dataset.tpTxt.includes(q)); el.hidden = !si; if (si) n++; });
    const c = box.querySelector('[data-tp-lcnt]'); if (c) c.textContent = `${n} de ${tot}`; const z = box.querySelector('.aud-tp-lnada'); if (z) z.hidden = n > 0;
  }

  const vencido = p => p.estado !== 'hecho' && p.vence && p.vence < A.hoyISO();
  function htmlPend(a, S) { return `<section class="aud-card aud-tp-pend" data-tp-pend="${esc(a.id)}">${cuerpoPend(a, S)}</section>`; }
  function cuerpoPend(a, S) {
    const L = S.pend || [], ed = E().puedeEditar(a), ab = L.filter(p => p.estado !== 'hecho'), ve = ab.filter(vencido), hechos = L.length - ab.length, f = Z.pf;
    const vis = L.map((p, i) => ({ p, i })).filter(o => f === 'todos' || (f === 'hechos') === (o.p.estado === 'hecho'));
    const nSel = vis.filter(o => Z.sel.has(o.p.id)).length;
    const fila = ({ p }) => `<div class="aud-tp-pr ${p.estado === 'hecho' ? 'hecho' : vencido(p) ? 'venc' : ''}" data-tp-pr="${esc(p.id)}" data-tp-txt="${esc(nrm([p.t, p.resp, p.ref].join(' ')))}">${ed ? `<label class="erp-ficha-si" title="Marca este pendiente para cambiarlo junto con otros"><input type="checkbox" data-tp-psel="${esc(p.id)}" ${Z.sel.has(p.id) ? 'checked' : ''}><span class="sr-only">Marcar</span></label>` : ''}<div class="aud-tp-prt"><b>${esc(p.t)}</b><small>${[p.quien === 'equipo' ? 'Del equipo' : 'Del cliente', p.resp ? 'Responsable: ' + esc(p.resp) : '', p.pide ? 'Pedido el ' + esc(fdl(p.pide)) : '', p.vence ? (vencido(p) ? '<b class="aud-ce-mal">Venció el ' + esc(fdl(p.vence)) + '</b>' : 'Para el ' + esc(fdl(p.vence))) : 'Sin fecha límite', p.ref ? 'Ref. ' + esc(p.ref) : '', p.estado === 'hecho' && p.hecho ? 'Hecho el ' + esc(fdl(p.hecho.en)) + (p.hecho.por ? ' · ' + esc(p.hecho.por) : '') : ''].filter(Boolean).join(' · ')}</small></div>${ed ? `<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-tp-phecho="${esc(p.id)}" title="${p.estado === 'hecho' ? 'Lo vuelve a dejar abierto' : 'Lo marca como hecho'}">${p.estado === 'hecho' ? 'Reabrir' : 'Hecho'}</button><button type="button" class="m-icono-btn aud-tp-lap" data-tp-pedit="${esc(p.id)}" title="Edita este pendiente: qué falta, de quién, responsable y fechas" aria-label="Editar pendiente">${LAPIZ}</button></div>` : `<span class="aud-ci-niv ${p.estado === 'hecho' ? 'n-alto' : ''}">${p.estado === 'hecho' ? 'Hecho' : 'Abierto'}</span>`}</div>`;
    return `<div class="aud-cn-cab"><h3>Pendientes con el cliente</h3><small class="m-texto-suave">${cuenta(ab.length, 'abierto', 'abiertos')}${ve.length ? ` · <b class="aud-ce-mal">${cuenta(ve.length, 'vencido', 'vencidos')}</b>` : ''}</small></div>
      ${L.length ? `<div class="erp-chips aud-tp-chips" role="group" aria-label="Qué pendientes se ven"><button type="button" class="m-chip" aria-pressed="${f === 'abiertos'}" data-tp-pf="abiertos" title="Los que faltan">Abiertos (${ab.length})</button><button type="button" class="m-chip" aria-pressed="${f === 'hechos'}" data-tp-pf="hechos" title="Los que ya se hicieron">Hechos (${hechos})</button><button type="button" class="m-chip" aria-pressed="${f === 'todos'}" data-tp-pf="todos" title="Todos los pendientes">Todos (${L.length})</button></div>` : ''}
      ${vis.length > 12 ? '<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar pendiente</span><input type="search" data-tp-pq placeholder="Qué falta, responsable o referencia" autocomplete="off"></label><small data-tp-pcnt></small></div>' : ''}
      ${ed && vis.length > 1 ? `<div class="aud-tp-pm"><label class="erp-ficha-si" title="Marca o desmarca todos los que se ven"><input type="checkbox" data-tp-ptodas ${nSel && nSel === vis.length ? 'checked' : ''}><span>Marcar todas</span></label><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-tp-pmasa="hecho" ${nSel ? `title="Marca como hechos los ${nSel} marcados"` : 'disabled title="Marca primero uno o más pendientes"'}>Marcar hechos${nSel ? ' (' + nSel + ')' : ''}</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-tp-pmasa="abierto" ${nSel ? `title="Vuelve a abrir los ${nSel} marcados"` : 'disabled title="Marca primero uno o más pendientes"'}>Reabrir${nSel ? ' (' + nSel + ')' : ''}</button></div>` : ''}
      <div class="aud-tp-ps">${vis.map(fila).join('') || `<p class="m-texto-suave">${L.length ? 'Nada en esta vista.' : 'Sin pendientes con el cliente. Anota aquí lo que el cliente debe entregar y lo que el equipo debe responder, con fecha límite.'}</p>`}</div>
      ${ed ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-tp-padd title="Agrega un pendiente: qué falta, de quién, responsable y para cuándo">＋ Agregar pendiente</button></div>' : ''}`;
  }
  function enlazarPend(cn, a) {
    const box = cn.querySelector(`[data-tp-pend="${CSS.escape(a.id)}"]`); if (!box) return;
    const H = () => anfitrion(a, null);
    const repinta = () => { const h = H(); if (!h) return; const se = document.scrollingElement, y = se.scrollTop; box.innerHTML = cuerpoPend(a, h.S()); se.scrollTop = y; };
    const guardarP = async () => { const h = H(); if (!h) { A.aviso('Vuelve a abrir el Panel de trabajo para guardar el pendiente.', 7000); return false; } const ok = await guardarH(a, h); repinta(); return ok; };
    box.addEventListener('input', e => { if (!e.target.matches('[data-tp-pq]')) return; const q = nrm(e.target.value); let n = 0; box.querySelectorAll('[data-tp-pr]').forEach(r => { const si = !q || r.dataset.tpTxt.includes(q); r.hidden = !si; if (si) n++; }); const c = box.querySelector('[data-tp-pcnt]'); if (c) c.textContent = q ? cuenta(n, 'pendiente', 'pendientes') : ''; });
    box.addEventListener('change', e => { const t = e.target;
      if (t.matches('[data-tp-psel]')) { if (t.checked) Z.sel.add(t.dataset.tpPsel); else Z.sel.delete(t.dataset.tpPsel); repinta(); return; }
      if (t.matches('[data-tp-ptodas]')) { box.querySelectorAll('[data-tp-psel]').forEach(x => { if (x.closest('[data-tp-pr]').hidden) return; if (t.checked) Z.sel.add(x.dataset.tpPsel); else Z.sel.delete(x.dataset.tpPsel); }); repinta(); } });
    box.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return; const ds = b.dataset, h0 = H(); if (!h0) { A.aviso('Vuelve a abrir el Panel de trabajo.', 6000); return; } const S = h0.S(); S.pend = S.pend || [];
      if (ds.tpPf) { Z.pf = ds.tpPf; repinta(); return; }
      if (ds.tpPhecho) { const p = S.pend.find(x => x.id === ds.tpPhecho); if (!p) return; const ant = JSON.stringify(p); if (p.estado === 'hecho') { p.estado = 'abierto'; delete p.hecho; } else { p.estado = 'hecho'; p.hecho = { en: A.hoyISO(), por: A.iniciales() }; } b.disabled = true; if (await guardarP()) A.aviso(p.estado === 'hecho' ? 'Pendiente hecho.' : 'Pendiente reabierto.'); else Object.assign(p, JSON.parse(ant)); return; }
      if (ds.tpPmasa) { const L = S.pend.filter(p => Z.sel.has(p.id) && p.estado !== ds.tpPmasa); if (!L.length) { A.aviso('Los marcados ya están así.'); return; } L.forEach(p => { p.estado = ds.tpPmasa; if (p.estado === 'hecho') p.hecho = { en: A.hoyISO(), por: A.iniciales() }; else delete p.hecho; }); Z.sel.clear(); if (await guardarP()) A.aviso(`${cuenta(L.length, 'pendiente', 'pendientes')} ${ds.tpPmasa === 'hecho' ? (L.length === 1 ? 'hecho' : 'hechos') : (L.length === 1 ? 'reabierto' : 'reabiertos')}.`); return; }
      if ('tpPadd' in ds) { formPend(a, null, async p => { const S2 = (H() || h0).S(); S2.pend = S2.pend || []; S2.pend.unshift(p); if (Z.pf === 'hechos' && p.estado !== 'hecho') Z.pf = 'abiertos'; return guardarP(); }); return; }
      if (ds.tpPedit) { const p = S.pend.find(x => x.id === ds.tpPedit); if (!p) return; formPend(a, p, async n => { const S2 = (H() || h0).S(), i = (S2.pend || []).findIndex(x => x.id === p.id); if (i < 0) return false; S2.pend[i] = n; return guardarP(); }); }
    });
  }
  function formPend(a, p, alGuardar) {
    const x = Object.assign({ t: '', quien: 'cliente', resp: '', pide: A.hoyISO(), vence: '', estado: 'abierto', ref: '' }, p || {});
    const h = A.abrirHoja(p ? 'Editar pendiente' : 'Nuevo pendiente', `<form class="erp-hoja-cuerpo aud-tp-pf" data-tp-pform novalidate>
      <label class="erp-campo"><span>Qué falta</span><textarea rows="3" name="t" required placeholder="Qué se espera y para qué">${esc(x.t)}</textarea></label>
      <div class="erp-campos-2"><label class="erp-campo"><span>De quién</span><select name="quien"><option value="cliente" ${x.quien !== 'equipo' ? 'selected' : ''}>Del cliente</option><option value="equipo" ${x.quien === 'equipo' ? 'selected' : ''}>Del equipo</option></select></label><label class="erp-campo"><span>Responsable</span><input name="resp" value="${esc(x.resp)}" placeholder="Quién lo entrega o lo hace"></label></div>
      <div class="erp-campos-2"><label class="erp-campo"><span>Pedido el</span><input type="date" name="pide" value="${esc(x.pide || '')}"></label><label class="erp-campo"><span>Para cuándo</span><input type="date" name="vence" value="${esc(x.vence || '')}"></label></div>
      <div class="erp-campos-2"><label class="erp-campo"><span>Referencia de P/T</span><input name="ref" value="${esc(x.ref || '')}" placeholder="Opcional"></label><label class="erp-campo"><span>Estado</span><select name="estado"><option value="abierto" ${x.estado !== 'hecho' ? 'selected' : ''}>Abierto</option><option value="hecho" ${x.estado === 'hecho' ? 'selected' : ''}>Hecho</option></select></label></div>
      <p class="erp-rojo" data-tp-perr hidden>Escribe qué falta.</p></form>`, `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-tp-pguardar title="Guarda el pendiente en la auditoría">Guardar</button>`);
    const fm = h.querySelector('[data-tp-pform]'), b = h.querySelector('[data-tp-pguardar]');
    const go = async () => { const t = fm.t.value.trim(); if (!t) { fm.querySelector('[data-tp-perr]').hidden = false; fm.t.focus({ preventScroll: true }); return; }
      const n = Object.assign({}, p || {}, { id: (p && p.id) || 'pe' + Date.now().toString(36), t, quien: fm.quien.value, resp: fm.resp.value.trim(), pide: fm.pide.value, vence: fm.vence.value, ref: fm.ref.value.trim(), estado: fm.estado.value, en: new Date().toISOString(), por: A.iniciales() });
      if (n.estado === 'hecho' && !n.hecho) n.hecho = { en: A.hoyISO(), por: A.iniciales() }; if (n.estado !== 'hecho') delete n.hecho;
      b.disabled = true; if (await alGuardar(n)) { h.remove(); A.aviso(p ? 'Pendiente guardado.' : 'Pendiente agregado.'); } else b.disabled = false; };
    b.addEventListener('click', go); fm.addEventListener('submit', e => { e.preventDefault(); go(); });
    setTimeout(() => fm.t.focus({ preventScroll: true }), 30);
  }

  function enlaces(d, S) {
    const C = ceds(d), fu = {}; let n = 0;
    Object.entries(S.ana || {}).forEach(([cod, v]) => String((v && v.fuente) || '').replace(/^AuditOS · /, '').split(' · ').forEach(p => { const r = p.split(' ')[0]; if (r) (fu[r] = fu[r] || []).push(cod); }));
    Object.values(C).filter(an => an && an.nivel === 'analitica').forEach(an => (an.lineas || []).forEach(l => {
      const h = l.hijo && C[l.hijo]; if (!h || !(TIPOS.includes(h.tipo) || h.tipo === 'hoja')) return; const k = h.tipo === 'hoja' ? 'hoja' : 'tp';
      (fu[an.ref] || []).forEach(cod => { const v = S.ana[cod]; if (!v || !Array.isArray(v.lineas)) return; if (v.lineas.some(x => x.tp === h.ref || x.hoja === h.ref)) return;
        const y = v.lineas.find(x => !x.tp && !x.hoja && nrm(x.c) === nrm(l.concepto));
        if (y) { y[k] = h.ref; n++; return; }
        if (cerrada(v)) return; v.lineas.push({ id: 'an' + Date.now().toString(36) + n, f: '', doc: '', c: String(l.concepto || h.titulo || h.ref), m: 0, marca: '', ref: '', nota: '', [k]: h.ref }); n++; });
    }));
    return n;
  }
  function cuentaEnlaces(d, S) { let n = 0; Object.values(S.ana || {}).forEach(v => (v && v.lineas || []).forEach(l => { if (l.tp || l.hoja) n++; })); return n; }
  const pendNube = d => ((d && d.pend) || []).filter(p => p && String(p.t || '').trim());
  function partes(d, S, a) {
    if (a && a.id) Z.nube.set(a.id, { d, t: Date.now() });
    const P = [], L = lista(d), x = { hoy: A.hoyISO(), por: A.iniciales() };
    if (L.length) {
      const nP = L.filter(c => PRIN.includes(c.tipo)).length, conA = L.filter(c => hayAlgo(deNube(d, c))).length, nE = Object.values(S.tesp || {}).filter(hayAlgo).length, nL = cuentaEnlaces(d, S);
      P.push({ k: 'tes-papeles', t: 'Papeles de tesorería (observaciones, conclusiones, firmas y su enlace en las analíticas)', nube: `${cuenta(nP, 'papel', 'papeles')} y ${cuenta(L.length - nP, 'desglose de mes o día', 'desgloses de mes y día')}${conA ? ', ' + cuenta(conA, 'con observación o firma', 'con observación o firma') : ''} · solo se llena lo que en el ERP está vacío; los datos se leen de la copia de la nube`, erp: nE || nL ? [nE ? cuenta(nE, 'papel trabajado (no se toca)', 'papeles trabajados (no se tocan)') : '', nL ? cuenta(nL, 'línea de analítica ya enlazada', 'líneas de analítica ya enlazadas') : ''].filter(Boolean).join(', ') : '',
        aplicar: () => { S.tesp = S.tesp || {}; L.forEach(c => { const y = S.tesp[c.ref]; if (y && (hayAlgo(y) || cerradaERP(y))) return; const z = deNube(d, c); if (!hayAlgo(z)) return; S.tesp[c.ref] = Object.assign(z, { en: x.hoy, por: x.por, deNube: true }); }); enlaces(d, S); } });
    }
    const PN = pendNube(d);
    if (PN.length) {
      const ya = (S.pend || []).length, ab = PN.filter(p => p.estado !== 'cerrado' && p.estado !== 'recibido').length;
      P.push({ k: 'tes-pend', t: 'Pendientes con el cliente (al Panel de trabajo)', nube: `${cuenta(PN.length, 'pendiente', 'pendientes')}, ${cuenta(ab, 'abierto', 'abiertos')} · no se repiten los que ya están`, erp: ya ? cuenta(ya, 'pendiente', 'pendientes') : '',
        aplicar: () => { S.pend = S.pend || []; const vis = new Set(S.pend.map(p => nrm(p.t))); PN.forEach((p, i) => { const k = nrm(p.t); if (vis.has(k)) return; vis.add(k); S.pend.push({ id: 'pe-nube-' + i + '-' + Date.now().toString(36), t: String(p.t).trim(), quien: p.quien === 'equipo' ? 'equipo' : 'cliente', resp: String(p.resp || ''), pide: /^\d{4}-\d{2}-\d{2}/.test(String(p.pide || '')) ? String(p.pide).slice(0, 10) : '', vence: /^\d{4}-\d{2}-\d{2}/.test(String(p.vence || '')) ? String(p.vence).slice(0, 10) : '', ref: String(p.ref || ''), estado: p.estado === 'cerrado' || p.estado === 'recibido' ? 'hecho' : 'abierto', nube: true, en: x.hoy, por: x.por }); }); } });
    }
    return P;
  }
  const chip = l => { if (!l || !(l.tp || l.hoja)) return ''; const r = l.tp || l.hoja; return `<button type="button" class="m-btn m-btn-secundario m-btn-sm aud-tp-chip" ${l.tp ? `data-tp-abrir="${esc(r)}"` : `data-tp-hoja="${esc(r)}"`} title="Abre el papel ${esc(r)} de AuditOS${l.hoja ? ' en la Biblioteca' : ''}">${OJO}<span>Papel ${esc(r)}</span></button>`; };

  function iniciar(api) {
    A = api; if (Z.ini) return; Z.ini = true;
    document.addEventListener('click', e => {
      const t = e.target && e.target.closest ? e.target : null; if (!t) return;
      const b = t.closest('[data-tp-abrir],[data-tp-hoja]'); if (b) { e.preventDefault(); if (b.dataset.tpHoja) { if (window.MonterrosoAudBib) window.MonterrosoAudBib.abrir(b.dataset.tpHoja); return; } abrir(activa(), b.dataset.tpAbrir); return; }
      const f = t.closest('[data-tp-lf]'); if (f) { const box = f.closest('[data-tp-lista]'); Z.lf = f.dataset.tpLf; box.querySelectorAll('[data-tp-lf]').forEach(x => x.setAttribute('aria-pressed', String(x === f))); filtrarLista(box); }
    });
    document.addEventListener('input', e => { const t = e.target; if (t && t.matches && t.matches('[data-tp-lq]')) filtrarLista(t.closest('[data-tp-lista]')); });
  }
  (window.MonterrosoAudVistas = window.MonterrosoAudVistas || {})._tes = { iniciar };
  return { iniciar, TIPOS, abrir, partes, adjFuente, seccion, htmlPend, enlazarPend, chip, enlaces, _Z: Z };
})();
