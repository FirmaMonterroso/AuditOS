window.MonterrosoAudNube = (() => {
  let A = null;
  const Z = { sb: null, user: null, lista: [], filas: [], q: '', demo: null, rev: new Map() };
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const norm = s => A.normal(String(s || '')).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(f || '')); if (m) return `${m[3]}/${m[2]}/${m[1]}`; const d = new Date(f || ''); return isNaN(d) ? '' : `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`; };

  function demoNube() {
    if (Z.demo) return Z.demo;
    const y = new Date().getFullYear() - 1, enc = (ent, nit, en, v, extra) => ({ entidad: ent, nombre: ent + ' ' + y, version: v, actualizado_en: en, data: Object.assign({ encargo: { entidad: ent, ini: y + '-01-01', fin: y + '-12-31', marco: 'NIIF para las PYMES', modalidad: 'duo', tipo: 'financiera', enfoque: 'externa' }, cliente: { nombre: ent, nit }, usuarios: [] }, extra || {}) });
    const L = [enc('Empresa Ejemplo Uno, S. A.', '', new Date(Date.now() - 864e5).toISOString(), 12, { usuarios: [{ id: 'u1', nombre: 'Socia de ejemplo', email: 'socia@ejemplo.com', rol: 'socio' }, { id: 'u2', nombre: 'Auxiliar de ejemplo', email: 'auxiliar@ejemplo.com', rol: 'auxiliar' }, { id: 'ia', nombre: 'Claude', rol: 'asistente' }], ruta: { e01: { e: 'hecho', f: y + 1 + '-01-15' }, e02: { e: 'curso', n: 'Falta la carta firmada' } }, balanza: { nombre: 'Balanza dic.xlsx', ts: Date.now(), rows: [{ cod: '1.1.1.01', nom: 'Caja general', deb: 5000, hab: 1000, sal: 4000 }, { cod: '1.1.4.01', nom: 'Inventario de mercaderías', deb: 3000, hab: 0, sal: 3000 }, { cod: '3.1.1', nom: 'Capital', deb: 0, hab: 7000, sal: -7000 }] }, inv2: { nombre: 'Inventario dic.xlsx', ts: Date.now(), hdr: ['Producto', 'Existencia', 'Costo'], rol: { prod: 0, stock: 1, costo: 2 }, otros: [], rows: [['Arroz', 10, 200], ['Azúcar', 5, 200]], totDoc: null, corte: y + '-12-31', conteo: { 0: 9 }, muestra: [0], dias: 180 } }), enc('Comercial Nube Demo, S. A.', '', new Date(Date.now() - 5 * 864e5).toISOString(), 4), enc('Servicios de Prueba Nube, S. A.', '9876543', new Date(Date.now() - 20 * 864e5).toISOString(), 31, { aux: { activos: { nombre: 'Activos.xlsx', ts: Date.now(), rows: [{ cod: 'A1', desc: 'Vehículo', costo: 100000 }] } } })]
      .map((x, i) => Object.assign({ id: 'nube-demo-' + (i + 1) }, x));
    const filtra = (sel, q) => q.map(r => { const o = { id: r.id, nombre: r.nombre, entidad: r.entidad, version: r.version, actualizado_en: r.actualizado_en }; if (/nit:/.test(sel)) o.nit = r.data.cliente.nit; if (/fin:/.test(sel)) o.fin = r.data.encargo.fin; if (/\bdata\b/.test(sel.replace(/data->[\w>-]+/g, ''))) o.data = JSON.parse(JSON.stringify(r.data)); return o; });
    Z.demo = { auth: { signInWithPassword: async ({ email, password }) => email && password ? { data: { user: { email } }, error: null } : { data: null, error: { message: 'Escribe el correo y la contraseña.' } }, signOut: async () => ({}) },
      from: t => { let sel = '', id = null, rg = null; const extra = () => FIRMA_DEMO[t] ? FIRMA_DEMO[t] : t === 'auditos_honorarios' ? (HON[id] ? [{ datos: HON[id], actualizado_en: new Date(Date.now() - 2 * 864e5).toISOString() }] : []) : (BIT[id] || []).slice(rg ? rg[0] : 0, rg ? rg[1] + 1 : undefined);
        const q = { select(s) { sel = s; return q; }, order() { return q; }, range(a, b) { rg = [a, b]; return q; }, eq(k, v) { id = v; return q; }, async maybeSingle() { if (t !== 'auditos_encargos') return { data: extra()[0] || null, error: null }; return { data: filtra(sel, L.filter(r => r.id === id))[0] || null, error: null }; }, then(ok, ko) { return Promise.resolve({ data: t === 'auditos_encargos' ? filtra(sel, L) : extra(), error: null }).then(ok, ko); } }; return q; } };
    return Z.demo;
  }
  const FIRMA_DEMO = {
    auditos_biblioteca_hallazgos: [{ datos: { E01: { titulo: 'Partidas de conciliación con más de 90 días' }, I03: { prioridad: 'A' }, nuevo1: { titulo: 'Facturas sin respaldo en el archivo' } }, updated_at: new Date(Date.now() - 3 * 864e5).toISOString() }],
    auditos_formatos: [{ clave: 'cxc', datos: { n: 'Antigüedad de cuentas por cobrar', area: 'Formato de la firma', cols: [{ n: 'Cliente', t: 't', w: 30 }, { n: 'NIT', t: 'nit', w: 14 }, { n: 'Fecha de factura', t: 'd', w: 14 }, { n: 'Saldo', t: 'n', w: 16 }, { n: 'Cuenta contable', t: 'cta', w: 34 }], inst: ['Un renglón por factura pendiente de cobro al cierre.'] }, updated_at: new Date(Date.now() - 5 * 864e5).toISOString() }],
    auditos_glosario: [{ data: { on: true, m: { 'bg|nombre': 'Balance general', 'er|nombre': 'Estado de resultados', 'bg|gn|caja': 'Efectivo y equivalentes' } }, actualizado: new Date(Date.now() - 864e5).toISOString() }] };
  const HON = { 'nube-demo-1': { monto: 24000, iva: 'mas', isr: 'simplificado', ivaRetPct: 15, cuotas: [{ id: 'c1', concepto: 'Anticipo', fecha: '2026-01-15', monto: 12000 }, { id: 'c2', concepto: 'Entrega del informe', fecha: '2026-03-31', monto: 12000 }], cobros: [{ id: 'k1', fecha: '2026-01-20', factura: 'FEL A-1023', forma: 'transferencia', total: 13440, isr: 1200, ivaRet: 216, nota: '' }] } };
  const BIT = { 'nube-demo-1': (() => { const l = []; let h = ''; ['crear encargo', 'importar balanza', 'ruta · paso', 'importar inventario', 'muestra de inventario'].forEach((ac, i) => { const nh = 'h' + (i + 1); l.push({ id: i + 1, email: i % 2 ? 'auxiliar@ejemplo.com' : 'socia@ejemplo.com', accion: ac, detalle: i === 1 ? 'Balanza dic.xlsx' : '', t: new Date(Date.now() - (10 - i) * 864e5).toISOString(), hash_prev: h || null, hash: nh }); h = nh; }); return l; })() };
  async function conectar() {
    if (Z.sb) return Z.sb;
    if (A.DEMO) { Z.sb = demoNube(); return Z.sb; }
    const cfg = await pedir('nubecfg');
    if (!cfg || !cfg.url || !cfg.key) throw new Error('No encuentro la conexión de AuditOS (AudiOS/config.json).');
    Z.sb = window.supabase.createClient(cfg.url, cfg.key, { auth: { persistSession: false, autoRefreshToken: false, storageKey: 'aud-nube' } });
    return Z.sb;
  }
  async function listar() {
    const { data, error } = await Z.sb.from('auditos_encargos').select('id,nombre,entidad,version,actualizado_en,nit:data->cliente->>nit,fin:data->encargo->>fin').order('actualizado_en', { ascending: false });
    if (error) throw new Error(error.message);
    return data || [];
  }
  async function traerUno(id) {
    const { data, error } = await Z.sb.from('auditos_encargos').select('id,nombre,entidad,version,actualizado_en,data').eq('id', id).maybeSingle();
    if (error) throw new Error(error.message); if (!data) throw new Error('ya no está en la nube o no tienes acceso');
    return data;
  }
  function clienteDe(nombre, nit) {
    const cl = A.S.clientes || [], n = A.limpiaNit(nit);
    if (n) { const c = cl.find(x => A.limpiaNit(x.nit) === n); if (c) return c; }
    const k = norm(nombre).replace(/\b(s ?a|sociedad anonima|ltda|limitada)\b/g, '').trim(); if (k.length < 4) return null;
    return cl.find(x => { const a = norm(A.nombreCli(x)).replace(/\b(s ?a|sociedad anonima|ltda|limitada)\b/g, '').trim(); return a && (a === k || (k.length > 8 && (a.includes(k) || k.includes(a)))); }) || null;
  }
  function proponer(lista, auds) {
    return lista.map(r => { const ya = auds.find(a => a.nube && a.nube.id === r.id) || null, ent = r.entidad || r.nombre || '', c = ya ? A.cliDe(ya.cliente_id) : clienteDe(ent, r.nit);
      return { r, ya, cli: c ? String(c.id) : '', nuevo: { nombre: ent, nit: r.nit || '' }, marcar: false, faltaNit: false }; });
  }

  const ROL_N = { socio: 'principal', principal: 'principal', gerente: 'encargado', supervisor: 'encargado', encargado: 'encargado', senior: 'encargado', auxiliar: 'auxiliar', asistente_humano: 'auxiliar', lector: 'lector' };
  const AUX_T = { activos: 'Activos fijos', prestamos: 'Préstamos', relacionadas: 'Partes relacionadas' };
  const cuenta = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  function partesDe(d, S, a) {
    const P = [], hoy = A.hoyISO(), por = A.iniciales();
    const ru = Object.entries(d.ruta || {}).filter(([, o]) => o && (o.e || o.n)), ruE = Object.entries(S.ruta || {}).filter(([, o]) => o && (o.e || o.n));
    if (ru.length) P.push({ k: 'ruta', t: 'Ruta de la auditoría', nube: `${cuenta(ru.filter(([, o]) => o.e === 'hecho').length, 'paso hecho', 'pasos hechos')}, ${cuenta(ru.filter(([, o]) => o.e === 'curso').length, 'en curso', 'en curso')}`, erp: ruE.length ? cuenta(ruE.length, 'paso marcado', 'pasos marcados') : '',
      aplicar: () => { S.ruta = S.ruta || {}; ru.forEach(([id, o]) => { S.ruta[id] = Object.assign({}, { e: o.e || '', n: o.n || '' }, o.f ? { f: o.f } : {}, { manual: true }); }); } });
    const B = d.balanza; if (B && (B.rows || []).length) P.push({ k: 'balanza', t: 'Balanza de comprobación', nube: `${cuenta(B.rows.length, 'cuenta', 'cuentas')} · «${B.nombre || 'balanza'}»`, erp: S.balanza ? `${cuenta(S.balanza.rows.length, 'cuenta', 'cuentas')} · ${S.balanza.origen === 'erp' ? 'del ERP' : S.balanza.origen === 'nube' ? 'de la nube' : '«' + (S.balanza.nombre || 'archivo') + '»'}` : '',
      aplicar: () => { S.balanza = Object.assign({}, B, { origen: 'nube', sistema: B.sistema || 'AuditOS', en: hoy, por }); } });
    const L = d.libros; if (L && (L.mayor || L.diario)) P.push({ k: 'libros', t: 'Mayor y diario', nube: [L.mayor && cuenta((L.mayor.cuentas || []).length, 'cuenta del mayor', 'cuentas del mayor'), L.diario && cuenta((L.diario.partidas || []).length, 'partida del diario', 'partidas del diario'), Object.keys(L.muestra || {}).length && `muestra de ${Object.keys(L.muestra).length}`].filter(Boolean).join(', '),
      erp: S.libros && (S.libros.erpP || S.libros.mayor || S.libros.diario) ? (S.libros.erpP ? 'foto del ERP' : [S.libros.mayor && 'mayor', S.libros.diario && 'diario'].filter(Boolean).join(' y ') + (S.libros.nube ? ' de la nube' : ' del PDF')) : '',
      aplicar: () => { S.libros = { mayor: L.mayor ? Object.assign({ en: hoy }, L.mayor) : null, diario: L.diario ? Object.assign({ en: hoy }, L.diario) : null, muestra: Object.assign({}, L.muestra || {}), nube: true }; } });
    Object.entries(AUX_T).forEach(([t, n]) => { const X = d.aux && d.aux[t]; if (!X || !(X.rows || []).length) return; const Y = S.aux && S.aux[t];
      P.push({ k: 'aux-' + t, t: 'Auxiliar · ' + n, nube: `${cuenta(X.rows.length, 'renglón', 'renglones')} · «${X.nombre || 'archivo'}»`, erp: Y ? `${cuenta(Y.rows.length, 'renglón', 'renglones')} · ${Y.origen === 'erp' ? 'del ERP' : Y.origen === 'nube' ? 'de la nube' : '«' + (Y.nombre || 'archivo') + '»'}` : '',
        aplicar: () => { S.aux = S.aux || {}; S.aux[t] = { origen: 'nube', nombre: X.nombre || 'De AuditOS', en: hoy, por, rows: X.rows.map(o => Object.assign({}, o)) }; } }); });
    const I = d.inv2; if (I && (I.rows || []).length) P.push({ k: 'inv', t: 'Inventario', nube: `${cuenta(I.rows.length, 'producto', 'productos')} · «${I.nombre || 'inventario'}»${Object.keys(I.conteo || {}).length ? ' · con conteo' : ''}`, erp: S.inv ? `${cuenta(S.inv.rows.length, 'producto', 'productos')} · ${S.inv.origen === 'erp' ? 'del kárdex' : S.inv.origen === 'nube' ? 'de la nube' : '«' + (S.inv.nombre || 'archivo') + '»'}` : '',
      aplicar: () => { S.inv = { origen: 'nube', nombre: I.nombre || 'De AuditOS', en: hoy, por, hdr: I.hdr || [], rol: I.rol || {}, otros: I.otros || [], rows: I.rows, totDoc: I.totDoc == null ? null : I.totDoc, corte: I.corte || `${a.anio}-12-31`, dias: I.dias || 180, conteo: Object.assign({}, I.conteo || {}), muestra: (I.muestra || []).slice() }; } });
    const MT = d.mat; if (MT && (MT.fm || MT.base)) { const sv = S.mat && S.mat.fm ? Object.values(S.mat.fm).some(m => Object.values(m.valor || {}).some(v => Number(v) > 0) || m.concl || m.justif || Object.keys(m.firmas || {}).length) : false;
      P.push({ k: 'mat', t: 'Materialidad', nube: MT.fm ? `vigente ${({ BA1: 'planificación', BA2: 'cierre', CMT: 'C-MT 03' })[MT.vigente] || 'planificación'}` : 'formato anterior', erp: sv ? 'ya hay materialidad' : '', aplicar: () => { const o = JSON.parse(JSON.stringify(MT)); S.mat = o; if (window.MonterrosoAudMat) window.MonterrosoAudMat.asegurar(S); } }); }
    { const CE = Object.values(d.cedulas || {}).filter(c => c && (c.tipo === 'cicuest' || c.tipo === 'entrevista' || c.tipo === 'muestreo' || (c.tipo === 'lista' && /^(N|F)-\d+$/.test(c.ref)) || (c.tipo === 'matriz' && /^PL-(4[89]|5[0-4])$/.test(c.ref)))), NQ = ((d.ci || {}).preguntas || []).length; if (NQ || CE.length) P.push({ k: 'ci', t: 'Control interno y matrices de riesgos', nube: [NQ ? cuenta(NQ, 'pregunta', 'preguntas') : '', CE.filter(c => c.tipo === 'matriz').length ? cuenta(CE.filter(c => c.tipo === 'matriz').length, 'matriz', 'matrices') : ''].filter(Boolean).join(', '), erp: ((S.ci || {}).preguntas || []).length || Object.values(S.cedulas || {}).some(c => c && c.tipo === 'matriz') ? 'ya hay control interno' : '', aplicar: () => { if (d.ci) S.ci = JSON.parse(JSON.stringify(d.ci)); S.cedulas = S.cedulas || {}; Object.values(S.cedulas).filter(c => c && c.tipo === 'cicuest').forEach(c => { delete S.cedulas[c.ref]; }); CE.forEach(c => { S.cedulas[c.ref] = JSON.parse(JSON.stringify(c)); }); } }); }
    { const KS = window.MonterrosoAudCon ? window.MonterrosoAudCon.claves().filter(k => d.cedulas && d.cedulas[k]) : [], hay = k => !!(S.cedulas && S.cedulas[k] && (S.cedulas[k].secciones || []).some(s => (s.items || []).some(i => String(i.r || '').trim()))); if (KS.length) P.push({ k: 'con', t: 'Ficha 42 y agendas con la gerencia', nube: cuenta(KS.length, 'cédula', 'cédulas'), erp: KS.some(hay) ? 'ya hay respuestas' : '', aplicar: () => { S.cedulas = S.cedulas || {}; KS.forEach(k => { S.cedulas[k] = JSON.parse(JSON.stringify(d.cedulas[k])); }); } }); }
    { const IM = [['fiscal', 'ISR, ISO y reserva legal'], ['iva', 'IVA'], ['plan', 'Planilla y prestaciones']].filter(([k]) => d[k] && typeof d[k] === 'object'); if (IM.length) P.push({ k: 'imp', t: 'ISR, IVA y planilla', nube: IM.map(x => x[1]).join(', '), erp: IM.filter(([k]) => S[k]).map(x => x[1]).join(', '), aplicar: () => { IM.forEach(([k]) => { S[k] = Object.assign(JSON.parse(JSON.stringify(d[k])), { firmas: {}, nube: { en: hoy, por } }); }); } }); }
    const ya = new Set((a.miembros || []).map(m => String(m.email || '').toLowerCase())), eq = (d.usuarios || []).filter(u => u && u.email && u.rol !== 'asistente' && ROL_N[u.rol]).map(u => ({ email: String(u.email).trim().toLowerCase(), nombre: u.nombre || u.email, rol: ROL_N[u.rol] })).filter(m => /^[^\s@]+@[^\s@]+$/.test(m.email) && !ya.has(m.email));
    if (eq.length) P.push({ k: 'equipo', t: 'Equipo', nube: eq.map(m => `${m.nombre} (${m.rol === 'principal' ? 'auditor principal' : m.rol})`).join(', '), erp: '', equipo: eq });
    { const BB = window.MonterrosoAudBib, pb = BB && BB.parteNube ? BB.parteNube(d, S) : null; if (pb) P.push(pb); }
    { const NT = window.MonterrosoAudNubeTodo; if (NT && NT.partes) { try { NT.partes(d, S, a).forEach(p => P.push(p)); } catch (x) { } } }
    { const TS = window.MonterrosoAudTes; if (TS && TS.partes) { try { TS.partes(d, S, a).forEach(p => P.push(p)); } catch (x) { } } }
    return P;
  }
  async function pasar(a, op) {
    op = op || {};
    let copia, est;
    try { [copia, est] = await Promise.all([pedir('leer', { tabla: 'aud_nube', cliente_id: a.cliente_id, auditoria_id: a.id }), pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })]); }
    catch (x) { A.aviso('No se pudo leer la copia de la nube: ' + (x.message || x), 9000); return null; }
    const cp = (copia.data || [])[0]; if (!cp || !cp.data) { if (!op.auto) A.aviso('Esta auditoría no tiene copia de la nube.'); return null; }
    const e0 = (est.data || [])[0], base = e0 ? e0.actualizado_en : undefined, S = (e0 && e0.S) || { encargo: {}, ruta: {} }, d = cp.data;
    S.encargo = S.encargo || {}; const en = d.encargo || {}; ['ini', 'fin', 'titulo', 'firma'].forEach(k => { if (en[k] && !S.encargo[k]) S.encargo[k] = en[k]; });
    if (window.MonterrosoAudBib && window.MonterrosoAudBib.prepararNube) { try { await window.MonterrosoAudBib.prepararNube(d); } catch (x) { } }
    const P = partesDe(d, S, a);
    if (!P.length) { if (!op.auto) A.aviso('La copia de la nube no trae nada que ya tenga pantalla en el ERP; queda guardada completa para las siguientes fases.', 9000); return { n: 0 }; }
    const aplicar = async sel => {
      for (const p of sel.filter(p => p.aplicar)) await p.aplicar();
      S.nubePasado = { en: new Date().toISOString(), por: A.iniciales(), version: cp.version || 0, partes: sel.map(p => p.k) };
      await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S } }, base !== undefined ? { base } : {}));
      const eq = (sel.find(p => p.k === 'equipo') || {}).equipo || [];
      let sinPermiso = [];
      if (eq.length) {
        const a1 = (E()._Z.auds || []).find(x => x.id === a.id) || a;
        await pedir('guardar', Object.assign({ tabla: 'aud_auditorias', fila: Object.assign({}, a1, { miembros: (a1.miembros || []).concat(eq) }) }, a1.actualizado_en ? { base: a1.actualizado_en } : {}));
        try { const pm = await pedir('permisos', {}); const u = (pm && pm.usuarios) || {}; sinPermiso = eq.filter(m => !u[m.email]).map(m => m.nombre || m.email); } catch (x) { sinPermiso = []; }
      }
      if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.delete(a.id);
      if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null;
      await E().leer(true);
      return { n: sel.length, sinPermiso };
    };
    const choque = P.filter(p => p.erp);
    if (op.auto) { if (choque.length) return null; try { return await aplicar(P); } catch (x) { A.aviso('No se pudo pasar lo de la nube a las pantallas: ' + (x.message || x), 9000); return null; } }
    return new Promise(listo => {
      const h = A.abrirHoja('Pasar lo de la nube a las pantallas', `<div class="erp-hoja-cuerpo"><p class="m-texto-suave">«${esc(a.nombre)}». Marca lo que se pasa de la copia de AuditOS. Lo que ya está en el ERP solo se reemplaza si lo marcas, y lo anterior queda en el historial de la auditoría.</p>
        <div class="aud-nb-partes">${P.map((p, i) => `<label class="aud-an-f ${p.erp ? '' : 'on'}"><span class="erp-ficha-si"><input type="checkbox" data-nb-p="${i}" ${p.erp ? '' : 'checked'}><span><b>${esc(p.t)}</b></span></span><small>De la nube: ${esc(p.nube)}</small>${p.erp ? `<small class="aud-nb-ya">En el ERP ya hay: ${esc(p.erp)} · se reemplaza si lo marcas</small>` : '<small>En el ERP: vacío</small>'}</label>`).join('')}</div></div>`,
        '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-nb-pasar>Pasar las marcadas</button>');
      const b = h.querySelector('[data-nb-pasar]');
      h.addEventListener('change', e => { const c = e.target.closest('[data-nb-p]'); if (c) c.closest('.aud-an-f').classList.toggle('on', c.checked); });
      b.addEventListener('click', async () => {
        const sel = [...h.querySelectorAll('[data-nb-p]:checked')].map(c => P[+c.dataset.nbP]); if (!sel.length) { A.aviso('Marca al menos una.'); return; }
        b.disabled = true; b.textContent = 'Pasando…';
        try { const r = await aplicar(sel); h.remove(); avisar(r, a); listo(r); } catch (x) { b.disabled = false; b.textContent = 'Pasar las marcadas'; A.aviso('No se pudo pasar: ' + (x.message || x), 9000); }
      });
      const obs = new MutationObserver(() => { if (!h.isConnected) { obs.disconnect(); listo(null); } }); obs.observe(document.body, { childList: true, subtree: true });
    });
  }
  function avisar(r, a) {
    if (!r) return;
    A.aviso(`«${a.nombre}»: ${cuenta(r.n, 'parte pasada', 'partes pasadas')} de la nube a las pantallas.${r.sinPermiso && r.sinPermiso.length ? ` Dale el permiso «AuditOS» a ${r.sinPermiso.join(', ')} en Configuración › Usuarios y permisos para que entren.` : ''}`, r.sinPermiso && r.sinPermiso.length ? 12000 : 7000);
  }

  const htmlLogin = msg => `<form class="aud-nb-login" data-nb-login autocomplete="on"><label class="erp-campo"><span>Correo de AuditOS</span><input type="email" name="email" autocomplete="username" required value="${esc((A.S.yo && A.S.yo.email) || '')}"></label>
        <label class="erp-campo"><span>Contraseña de AuditOS</span><input type="password" name="pass" autocomplete="current-password" required></label>
        ${msg ? `<p class="erp-rojo">${esc(msg)}</p>` : ''}<p class="m-texto-suave">La contraseña la escribes tú y no se guarda: la sesión dura mientras el ERP esté abierto.</p>
        <div class="aud-acc"><button type="submit" class="m-btn m-btn-primario m-btn-sm">Entrar a la nube</button></div></form>`;
  function enlazarLogin(caja, alEntrar, otraVez) {
    const fm = caja.querySelector('[data-nb-login]');
    fm.addEventListener('submit', async ev => { ev.preventDefault(); const b = fm.querySelector('[type=submit]'); b.disabled = true; b.textContent = 'Entrando…';
      const em = fm.email.value.trim(), pw = fm.pass.value; fm.pass.value = '';
      const { data, error } = await Z.sb.auth.signInWithPassword({ email: em, password: pw });
      if (error) { otraVez('No se pudo entrar: ' + error.message); return; }
      Z.user = (data && (data.user || (data.session && data.session.user))) || { email: em }; Z.rev.clear(); alEntrar(); });
    setTimeout(() => { const p = fm.querySelector(fm.email.value ? '[name=pass]' : '[name=email]'); if (p) p.focus({ preventScroll: true }); }, 50);
  }
  function pedirSesion() {
    return new Promise(async listo => {
      try { await conectar(); } catch (x) { A.aviso(x.message || String(x), 9000); listo(false); return; }
      if (Z.user) { listo(true); return; }
      let hecho = false; const fin = v => { if (hecho) return; hecho = true; listo(v); };
      const h = A.abrirHoja('Entrar a la nube de AuditOS', '<div class="erp-hoja-cuerpo"><p class="m-texto-suave">Solo lee: nada se cambia ni se borra en la nube de AuditOS.</p><div data-nb-caja></div></div>', '');
      const caja = h.querySelector('[data-nb-caja]'), pon = msg => { caja.innerHTML = htmlLogin(msg); enlazarLogin(caja, () => { fin(true); h.remove(); }, pon); };
      pon('');
      const obs = new MutationObserver(() => { if (!h.isConnected) { obs.disconnect(); fin(false); } }); obs.observe(document.body, { childList: true, subtree: true });
    });
  }
  async function revisar(a) {
    const c = Z.rev.get(a.id); if (c && Date.now() - c.t < 60000) return c.r;
    await conectar();
    const { data, error } = await Z.sb.from('auditos_encargos').select('id,version,actualizado_en').eq('id', a.nube.id).maybeSingle();
    if (error) throw new Error(error.message);
    const r = data ? { version: data.version || 0, actualizado_en: data.actualizado_en || null, cambio: (data.version || 0) !== (a.nube.version || 0) } : { falta: true };
    Z.rev.set(a.id, { t: Date.now(), r }); return r;
  }
  async function extras(id) {
    const out = { honorarios: null, bitacora: null, extras_en: new Date().toISOString() };
    try { const { data, error } = await Z.sb.from('auditos_honorarios').select('datos,actualizado_en').eq('encargo_id', id).maybeSingle(); if (!error && data) out.honorarios = Object.assign({}, data.datos || {}, { actualizado_en: data.actualizado_en || null }); } catch (e) { out.honorarios = null; }
    try {
      let L = [], k = 0;
      for (;;) { const { data, error } = await Z.sb.from('auditos_bitacora').select('id,email,accion,detalle,t,hash_prev,hash').eq('encargo_id', id).order('id', { ascending: true }).range(k, k + 999); if (error) throw new Error(error.message); L = L.concat(data || []); if (!data || data.length < 1000 || L.length >= 20000) break; k += 1000; }
      let rota = null; L.forEach((x, i) => { if (i && rota === null && (x.hash_prev || '') !== (L[i - 1].hash || '')) rota = i; });
      out.bitacora = { n: L.length, completa: rota === null, rota_en: rota === null ? null : L[rota].t, filas: L.map(x => [x.t, x.email || '', x.accion || '', x.detalle || '']) };
    } catch (e) { out.bitacora = null; }
    return out;
  }
  const resHon = h => { if (!h) return null; const cu = (h.cuotas || []).reduce((s, x) => s + (Number(x.monto) || 0), 0), co = (h.cobros || []).reduce((s, x) => s + (Number(x.total) || 0), 0); return { monto: Number(h.monto) || 0, cuotas: Math.round(cu * 100) / 100, cobrado: Math.round(co * 100) / 100 }; };
  const resBit = b => b ? { n: b.n, completa: b.completa, rota_en: b.rota_en } : null;
  function volverATraer(a, alFin) {
    A.confirmar('¿Volver a traer de la nube?', `«${esc(a.nombre)}» cambió en la nube de AuditOS. Se guarda la copia nueva (la de ahora queda en el historial de la auditoría) y luego escoges qué pantallas se actualizan. En la nube no se cambia nada.`, 'Volver a traer', async () => {
      try {
        const full = await traerUno(a.nube.id), xt = await extras(a.nube.id);
        const ex = (await pedir('leer', { tabla: 'aud_nube', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [], base = ex[0] ? ex[0].actualizado_en : undefined;
        const nube = Object.assign({}, a.nube, { version: full.version || 0, actualizado_en: full.actualizado_en || null, traida_en: new Date().toISOString(), por: A.iniciales(), quien: (Z.user && Z.user.email) || '', extras_en: xt.extras_en, bit: resBit(xt.bitacora), hon: !!xt.honorarios });
        await pedir('guardar', Object.assign({ tabla: 'aud_nube', fila: { cliente_id: String(a.cliente_id), auditoria_id: String(a.id), nube_id: full.id, nombre: full.nombre || '', entidad: full.entidad || '', version: nube.version, actualizado_en_nube: nube.actualizado_en, traida_en: nube.traida_en, por: nube.por, data: full.data || {}, honorarios: xt.honorarios, bitacora: xt.bitacora, extras_en: xt.extras_en } }, base !== undefined ? { base } : {}));
        const g = await pedir('guardar', Object.assign({ tabla: 'aud_auditorias', fila: Object.assign({}, a, { nube }, !a.honorarios && xt.honorarios && Number(xt.honorarios.monto) ? { honorarios: Number(xt.honorarios.monto) } : {}) }, a.actualizado_en ? { base: a.actualizado_en } : {}));
        await E().leer(true); Z.rev.delete(a.id);
        A.aviso(`Copia nueva de «${a.nombre}» guardada (versión ${nube.version}). Escoge qué pantallas se actualizan.`, 7000);
        setTimeout(async () => { const r = await pasar(g.data); if (alFin) alFin(r); }, 0);
      } catch (x) { A.aviso('No se pudo volver a traer: ' + (x.codigo === 409 ? 'otra persona la cambió mientras tanto; vuelve a abrirla.' : (x.message || x)), 10000); }
    });
  }
  const htmlPanel = a => { if (!a || !a.nube) return ''; const n = a.nube, jefe = window.MonterrosoAuditos.jefe(), b = n.bit;
    const lin = n.extras_en ? `${b ? `<p class="m-texto-suave">Bitácora de AuditOS: ${esc(String(b.n))} ${b.n === 1 ? 'registro' : 'registros'} · ${b.completa ? 'cadena completa ✓ (nadie la alteró)' : '<span class="erp-rojo">la cadena se corta el ' + esc(fdl(b.rota_en)) + '</span>'}</p>` : '<p class="m-texto-suave">Bitácora de AuditOS: no se pudo leer.</p>'}
      <div class="aud-acc">${b && b.n ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-nb-bit>Ver la bitácora</button>' : ''}${jefe && n.hon ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-nb-hon>Ver los honorarios</button>' : ''}</div>`
      : (jefe ? '<p class="m-texto-suave">Se trajo antes de que el ERP leyera los honorarios y la bitácora.</p><div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-nb-ext>Traer honorarios y bitácora</button></div>' : '');
    return `<section class="aud-card aud-nb-res"><h3>De la nube de AuditOS</h3><p class="m-texto-suave">Traída el ${esc(fdl(n.traida_en))} · versión ${esc(String(n.version || 0))}${n.quien ? ' · con ' + esc(n.quien) : ''}.</p><div data-nb-est></div>${lin}${window.MonterrosoAudNubeTodo ? window.MonterrosoAudNubeTodo.boton(a) : ''}</section>`; };
  async function copiaDe(a) { const r = await pedir('leer', { tabla: 'aud_nube', cliente_id: a.cliente_id, auditoria_id: a.id }); return (r.data || [])[0] || null; }
  const fh = t => { const d = new Date(t || ''); return isNaN(d) ? '' : `${fdl(t)} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  async function verBitacora(a) {
    let cp; try { cp = await copiaDe(a); } catch (x) { A.aviso('No se pudo leer la copia: ' + (x.message || x), 8000); return; }
    const b = cp && cp.bitacora; if (!b || !b.filas) { A.aviso('Esta copia no trae la bitácora.'); return; }
    const L = b.filas.slice().reverse(); let q = '', n = 200;
    const h = A.abrirHoja('Bitácora de AuditOS', '<div class="erp-hoja-cuerpo aud-nb-bit"></div>', '');
    const caja = h.querySelector('.aud-nb-bit');
    const pinta = () => { const k = norm(q), V = L.filter(f => !k || norm(f.join(' ')).includes(k));
      caja.innerHTML = `<p class="m-texto-suave">«${esc(a.nombre)}» · ${esc(String(b.n))} ${b.n === 1 ? 'registro' : 'registros'}, de la más nueva a la más vieja · ${b.completa ? 'cadena completa ✓: cada registro apunta al anterior, nadie la alteró' : '<span class="erp-rojo">la cadena se corta el ' + esc(fdl(b.rota_en)) + '</span>'}. Solo lectura.</p>
        ${L.length > 12 ? `<label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-nb-bq placeholder="Buscar persona, acción o detalle" value="${esc(q)}"></label>` : ''}
        <div class="aud-nb-bl">${V.slice(0, n).map(f => `<div class="aud-nb-bf"><span class="aud-nb-bt">${esc(fh(f[0]))}</span><span><b>${esc(f[2])}</b>${f[3] ? ' · ' + esc(f[3]) : ''}<small>${esc(f[1])}</small></span></div>`).join('') || '<p class="m-texto-suave">Nada con esa búsqueda.</p>'}</div>
        ${V.length > n ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-nb-bm>Ver ${Math.min(300, V.length - n)} más</button>` : ''}`;
      const i = caja.querySelector('[data-nb-bq]'); if (i) i.addEventListener('input', e => { q = e.target.value; n = 200; const pos = e.target.selectionStart; pinta(); const m = caja.querySelector('[data-nb-bq]'); m.focus({ preventScroll: true }); m.setSelectionRange(pos, pos); });
      const m = caja.querySelector('[data-nb-bm]'); if (m) m.addEventListener('click', () => { n += 300; pinta(); }); };
    pinta();
  }
  async function verHonorarios(a) {
    let cp; try { cp = await copiaDe(a); } catch (x) { A.aviso('No se pudo leer la copia: ' + (x.message || x), 8000); return; }
    const hn = cp && cp.honorarios; if (!hn) { A.aviso('Esta copia no trae honorarios.'); return; }
    const R = resHon(hn), IVA = { mas: 'más IVA', incluido: 'IVA incluido', no: 'sin IVA' }, ISR = { no: 'sin retención de ISR', simplificado: 'con retención de ISR (simplificado)' };
    A.abrirHoja('Honorarios de AuditOS', `<div class="erp-hoja-cuerpo aud-nb-hn"><p class="m-texto-suave">«${esc(a.nombre)}» · como estaban en AuditOS${hn.actualizado_en ? ' el ' + esc(fdl(hn.actualizado_en)) : ''}. Solo lectura: pasan a Cobros del ERP en la fase de honorarios.</p>
      <div class="aud-nb-kp"><div class="aud-nb-k"><span class="aud-eti">Honorarios</span><b>${A.Q(R.monto)}</b><small>${esc(IVA[hn.iva] || '')}${hn.isr ? ' · ' + esc(ISR[hn.isr] || hn.isr) : ''}${hn.ivaRetPct ? ' · retención de IVA ' + esc(String(hn.ivaRetPct)) + ' %' : ''}</small></div>
        <div class="aud-nb-k"><span class="aud-eti">Cobrado</span><b>${A.Q(R.cobrado)}</b><small>${(hn.cobros || []).length} ${(hn.cobros || []).length === 1 ? 'cobro' : 'cobros'}</small></div>
        <div class="aud-nb-k"><span class="aud-eti">Cuotas</span><b>${A.Q(R.cuotas)}</b><small>${(hn.cuotas || []).length} ${(hn.cuotas || []).length === 1 ? 'cuota' : 'cuotas'}</small></div></div>
      <h3>Cuotas</h3>${(hn.cuotas || []).map(c => `<div class="aud-nb-bf"><span class="aud-nb-bt">${esc(fdl(c.fecha))}</span><span><b>${esc(c.concepto || 'Cuota')}</b><small>${A.Q(Number(c.monto) || 0)}</small></span></div>`).join('') || '<p class="m-texto-suave">Sin cuotas.</p>'}
      <h3>Cobros</h3>${(hn.cobros || []).map(c => `<div class="aud-nb-bf"><span class="aud-nb-bt">${esc(fdl(c.fecha))}</span><span><b>${A.Q(Number(c.total) || 0)}</b>${c.factura ? ' · ' + esc(c.factura) : ''}${c.forma ? ' · ' + esc(c.forma) : ''}<small>${[Number(c.isr) ? 'ISR retenido ' + A.Q(Number(c.isr)) : '', Number(c.ivaRet) ? 'IVA retenido ' + A.Q(Number(c.ivaRet)) : '', c.nota || ''].filter(Boolean).map(esc).join(' · ')}</small></span></div>`).join('') || '<p class="m-texto-suave">Sin cobros.</p>'}</div>`, '');
  }
  async function traerExtras(a, repintar) {
    if (!(await pedirSesion())) return;
    try {
      const xt = await extras(a.nube.id), cp = await copiaDe(a); if (!cp) { A.aviso('Esta auditoría no tiene copia de la nube.'); return; }
      await pedir('guardar', Object.assign({ tabla: 'aud_nube', fila: Object.assign({}, cp, { honorarios: xt.honorarios, bitacora: xt.bitacora, extras_en: xt.extras_en }) }, cp.actualizado_en ? { base: cp.actualizado_en } : {}));
      const a1 = (E()._Z.auds || []).find(x => x.id === a.id) || a;
      await pedir('guardar', Object.assign({ tabla: 'aud_auditorias', fila: Object.assign({}, a1, { nube: Object.assign({}, a1.nube, { extras_en: xt.extras_en, bit: resBit(xt.bitacora), hon: !!xt.honorarios }) }, !a1.honorarios && xt.honorarios && Number(xt.honorarios.monto) ? { honorarios: Number(xt.honorarios.monto) } : {}) }, a1.actualizado_en ? { base: a1.actualizado_en } : {}));
      await E().leer(true);
      A.aviso(`Traídos: ${xt.bitacora ? xt.bitacora.n + ' registros de la bitácora' : 'la bitácora no se pudo leer'}${xt.honorarios ? ' y los honorarios' : ' (sin honorarios en la nube)'}.`, 7000);
      if (repintar) repintar();
    } catch (x) { A.aviso('No se pudo traer: ' + (x.codigo === 409 ? 'otra persona la cambió mientras tanto; vuelve a abrirla.' : (x.message || x)), 9000); }
  }
  function enlazarPanel(cn, a, repintar) {
    const box = cn.querySelector('[data-nb-est]'), arriba = cn.querySelector('[data-nb-aviso]'), sec = cn.querySelector('.aud-nb-res'); if (!box || !a || !a.nube) return;
    const jefe = window.MonterrosoAuditos.jefe();
    const pinta = async () => {
      if (arriba) arriba.innerHTML = '';
      if (!Z.user) { box.innerHTML = jefe ? '<p class="m-texto-suave">Para saber si cambió en la nube, entra con tu correo de AuditOS.</p><div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-nb-revisar>Revisar la nube</button></div>' : ''; return; }
      box.innerHTML = '<p class="m-texto-suave">Revisando la nube…</p>';
      let r; try { r = await revisar(a); } catch (x) { box.innerHTML = `<p class="erp-rojo">No se pudo revisar la nube: ${esc(x.message || x)}</p>`; return; }
      if (!box.isConnected) return;
      if (r.falta) { box.innerHTML = '<p class="m-texto-suave">Ya no está en la nube o tu usuario no la ve: la copia del ERP se queda como está.</p>'; return; }
      if (!r.cambio) { box.innerHTML = '<p class="m-texto-suave">Igual que en la nube ✓</p>'; return; }
      const txt = `Cambió en la nube de AuditOS: versión ${esc(String(a.nube.version || 0))} → ${esc(String(r.version))}, guardada el ${esc(fdl(r.actualizado_en))}.`, bt = jefe ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-nb-vt>Volver a traer</button></div>' : '';
      box.innerHTML = `<p class="aud-nb-ya">${txt}</p>${bt}`;
      if (arriba) arriba.innerHTML = `<section class="aud-card aud-nb-cambio"><p class="aud-nb-ya">${txt}</p>${bt}</section>`;
    };
    const alClic = async e => {
      if (e.target.closest('[data-nb-revisar]')) { if (await pedirSesion()) pinta(); return; }
      if (e.target.closest('[data-nb-vt]')) { volverATraer(a, r => { if (repintar && r && r.n !== undefined) repintar(); }); return; }
      if (e.target.closest('[data-nb-bit]')) { verBitacora(a); return; }
      if (e.target.closest('[data-nb-hon]')) { verHonorarios(a); return; }
      if (e.target.closest('[data-nb-ext]')) { const b = e.target.closest('[data-nb-ext]'); b.disabled = true; await traerExtras(a, repintar); if (b.isConnected) b.disabled = false; }
    };
    if (sec) sec.addEventListener('click', alClic); else box.addEventListener('click', alClic); if (arriba) arriba.addEventListener('click', alClic);
    pinta();
  }

  async function cfgFirma() { try { return (await pedir('leer', { tabla: 'aud_config', cliente_id: 'firma' })).data || []; } catch (e) { return []; } }
  const claveGlos = () => 'nube:glosario:' + String((Z.user && Z.user.email) || '').toLowerCase().replace(/[^\w:@.-]/g, '');
  async function traerFirma() {
    const yo = { en: new Date().toISOString(), por: A.iniciales(), quien: (Z.user && Z.user.email) || '' };
    const [b, f, g] = await Promise.all([
      Z.sb.from('auditos_biblioteca_hallazgos').select('datos,updated_at').eq('clave', 'global').maybeSingle(),
      Z.sb.from('auditos_formatos').select('clave,datos,updated_at'),
      Z.sb.from('auditos_glosario').select('data,actualizado').eq('user_id', (Z.user && Z.user.id) || '').maybeSingle()]);
    const cf = await cfgFirma(), base = k => { const x = cf.find(y => y.clave === k); return x && x.actualizado_en ? { base: x.actualizado_en } : {}; }, hecho = [];
    if (!b.error && b.data) { const d = b.data.datos || {}; await pedir('guardar', Object.assign({ tabla: 'aud_config', fila: { cliente_id: 'firma', clave: 'nube:biblioteca', valor: Object.assign({ datos: d, n: Object.keys(d).length, nube_en: b.data.updated_at || null }, yo) } }, base('nube:biblioteca'))); hecho.push(`${Object.keys(d).length} cambios de la biblioteca de hallazgos`); }
    if (!f.error && Array.isArray(f.data)) { const L = f.data.filter(x => x && x.clave && x.datos && Array.isArray(x.datos.cols)).map(x => Object.assign({}, x.datos, { id: x.clave })); await pedir('guardar', Object.assign({ tabla: 'aud_config', fila: { cliente_id: 'firma', clave: 'nube:formatos', valor: Object.assign({ lista: L, n: L.length }, yo) } }, base('nube:formatos'))); hecho.push(`${L.length} ${L.length === 1 ? 'formato propio' : 'formatos propios'}`); }
    if (!g.error && g.data) { const d = g.data.data || {}, n = Object.keys(d.m || {}).length; await pedir('guardar', Object.assign({ tabla: 'aud_config', fila: { cliente_id: 'firma', clave: claveGlos(), valor: Object.assign({ data: d, n, nube_en: g.data.actualizado || null }, yo) } }, base(claveGlos()))); hecho.push(`tu glosario (${n} ${n === 1 ? 'palabra' : 'palabras'})`); }
    return hecho;
  }
  async function htmlFirma() {
    const cf = await cfgFirma(), v = k => (cf.find(x => x.clave === k) || {}).valor || null, bi = v('nube:biblioteca'), fo = v('nube:formatos'), gl = v(claveGlos());
    const lin = (t, x, txt) => `<li><b>${t}</b>: ${x ? esc(txt(x)) + ` · traída el ${esc(fdl(x.en))}` : 'todavía no'}</li>`;
    return `<section class="aud-card aud-nb-firma"><h3>Biblioteca, glosario y formatos</h3><ul class="aud-nb-ul">${lin('Biblioteca de hallazgos', bi, x => `${x.n} ${x.n === 1 ? 'cambio' : 'cambios'} de la firma`)}${lin('Formatos propios', fo, x => `${x.n} ${x.n === 1 ? 'formato' : 'formatos'}${x.n ? ' (salen en Auxiliares)' : ''}`)}${lin('Tu glosario', gl, x => `${x.n} ${x.n === 1 ? 'palabra' : 'palabras'}`)}</ul>
      <p class="m-texto-suave">La biblioteca y el glosario se usan cuando se construyan Hallazgos y la redacción. El glosario es de cada persona: se trae el de quien entra.</p>
      <div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-nb-firma>${bi || fo || gl ? 'Volver a traer' : 'Traer'} biblioteca, glosario y formatos</button></div></section>`;
  }

  async function abrir(cn) {
    const f = A.abrirHoja('Traer de la nube de AuditOS', '<div class="erp-hoja-cuerpo aud-nb"></div>', '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-nb-ok disabled>Traer las marcadas</button>');
    const cuerpo = f.querySelector('.aud-nb'), ok = f.querySelector('[data-nb-ok]');
    try { await conectar(); } catch (x) { cuerpo.innerHTML = `<p class="erp-rtu-avisos">${esc(x.message || x)}</p>`; ok.remove(); return f; }
    const aviso = '<p class="m-texto-suave">Solo lee: nada se cambia ni se borra en la nube de AuditOS, y AuditOS sigue funcionando igual. De cada auditoría se guarda la copia completa en el ERP.</p>';
    const login = msg => { ok.hidden = true; cuerpo.innerHTML = aviso + htmlLogin(msg); enlazarLogin(cuerpo, () => cargarLista(), login); };
    const leer = () => cuerpo.querySelectorAll('[data-nb-i]').forEach(d => {
      const x = Z.filas[+d.dataset.nbI], q = s => d.querySelector(s); if (!x || x.ya) return;
      x.marcar = q('[data-nb-mk]').checked; x.cli = (q('[name=cliente_id]') || {}).value || '';
      if (q('[data-nb-nn]')) { x.nuevo.nombre = q('[data-nb-nn]').value.trim(); x.nuevo.nit = q('[data-nb-nit]').value.trim(); if (A.limpiaNit(x.nuevo.nit)) x.faltaNit = false; }
    });
    const fila = (x, i) => {
      const r = x.r, c = x.cli ? A.cliDe(x.cli) : null, anio = String(r.fin || '').slice(0, 4);
      if (x.ya) return `<div class="aud-an-f ya"><b>${esc(r.nombre || r.entidad)}</b><small>Ya está en el ERP como «${esc(x.ya.nombre)}» · traída el ${esc(fdl(x.ya.nube.traida_en))}${r.version !== x.ya.nube.version ? ' · <span class="aud-nb-ya">cambió en la nube (versión ' + esc(String(x.ya.nube.version || 0)) + ' → ' + esc(String(r.version || 0)) + ')</span>' : ''}</small>${r.version !== x.ya.nube.version && x.ya.actualizado_en ? `<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-nb-vt="${i}">Volver a traer</button></div>` : ''}</div>`;
      return `<div class="aud-an-f ${x.marcar ? 'on' : ''}" data-nb-i="${i}">
        <label class="erp-ficha-si aud-an-t"><input type="checkbox" data-nb-mk ${x.marcar ? 'checked' : ''}><span><b>${esc(r.nombre || r.entidad)}</b>${anio ? ' · ejercicio ' + esc(anio) : ''}<small>${esc(r.entidad || '')}${r.nit ? ' · NIT ' + esc(r.nit) : ''} · guardada en la nube el ${esc(fdl(r.actualizado_en))} · versión ${esc(String(r.version || 0))}</small></span></label>
        <div data-nb-cli>${A.campoBuscaCliente(x.cli)}</div>
        ${c ? '' : `<div class="erp-campos-2"><label class="erp-campo"><span>Si no es cliente: nombre para el alta en borrador</span><input data-nb-nn value="${esc(x.nuevo.nombre)}"></label><label class="erp-campo ${x.faltaNit ? 'aud-an-falta' : ''}"><span>NIT${x.faltaNit ? '<small>Escríbelo para traerla: el cliente nuevo necesita NIT.</small>' : ''}</span><input data-nb-nit value="${esc(x.nuevo.nit)}" ${x.faltaNit ? 'aria-invalid="true"' : ''}></label></div>`}</div>`;
    };
    const pintar = prog => {
      const pend = Z.filas.filter(x => !x.ya), sel = pend.filter(x => x.marcar).length, q = norm(Z.q);
      const vis = Z.filas.map((x, i) => [x, i]).filter(([x]) => !q || norm([x.r.nombre, x.r.entidad, x.r.nit].join(' ')).includes(q));
      cuerpo.innerHTML = `${aviso}${Z.firmaHtml || ''}<p class="m-texto-suave">Entraste como ${esc((Z.user && Z.user.email) || '')}. ${Z.filas.length} ${Z.filas.length === 1 ? 'auditoría' : 'auditorías'} en la nube, ${Z.filas.length - pend.length} ya en el ERP.${prog ? ' <b>' + esc(prog) + '</b>' : ''}</p>
        <div class="aud-an-bar"><label class="erp-ficha-si"><input type="checkbox" data-nb-todas ${sel && sel === pend.length ? 'checked' : ''}><span>Marcar todas · ${sel} de ${pend.length}</span></label>${Z.filas.length > 12 ? `<label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-nb-q placeholder="Buscar auditoría, entidad o NIT" value="${esc(Z.q)}"></label>` : ''}</div>
        ${Z.filas.length ? vis.map(([x, i]) => fila(x, i)).join('') || '<p class="m-texto-suave">Ninguna con esa búsqueda.</p>' : A.vacio('Nada en la nube', 'Tu usuario no ve auditorías en la nube de AuditOS.')}`;
      cuerpo.querySelectorAll('[data-nb-cli]').forEach(caja => A.enlazarBuscaCliente(caja));
      ok.hidden = false; ok.disabled = !sel; ok.textContent = sel ? `Traer las marcadas · ${sel}` : 'Traer las marcadas';
      const bq = cuerpo.querySelector('[data-nb-q]'); if (bq) bq.addEventListener('input', e => { leer(); Z.q = e.target.value; const pos = e.target.selectionStart; pintar(); const n = cuerpo.querySelector('[data-nb-q]'); if (n) { n.focus({ preventScroll: true }); n.setSelectionRange(pos, pos); } });
    };
    const cargarLista = async () => {
      cuerpo.innerHTML = aviso + A.htmlBarra('Leyendo la lista de la nube…');
      try { const [l, , fh] = await Promise.all([listar(), E().leer(true), htmlFirma()]); Z.lista = l; Z.firmaHtml = fh; Z.filas = proponer(l, E()._Z.auds || []); pintar(); }
      catch (x) { cuerpo.innerHTML = `${aviso}<p class="erp-rtu-avisos">No se pudo leer la nube: ${esc(x.message || x)}</p>`; }
    };
    cuerpo.addEventListener('change', e => {
      if (e.target.matches('[data-nb-todas]')) { leer(); Z.filas.forEach(x => { if (!x.ya) x.marcar = e.target.checked; }); pintar(); return; }
      if (e.target.matches('[data-nb-mk]')) { leer(); pintar(); }
    });
    cuerpo.addEventListener('click', e => { if (e.target.closest('.erp-busca-cli-lista button')) setTimeout(() => { leer(); pintar(); }, 0); const vt = e.target.closest('[data-nb-vt]'); if (vt) { leer(); const x = Z.filas[+vt.dataset.nbVt]; if (x && x.ya) volverATraer(x.ya, () => cargarLista()); }
      const bf = e.target.closest('[data-nb-firma]'); if (bf) { leer(); bf.disabled = true; bf.textContent = 'Trayendo…'; traerFirma().then(async h => { A.aviso(h.length ? 'Traído de la nube: ' + h.join(', ') + '.' : 'La nube no tiene biblioteca, glosario ni formatos para tu usuario.', 8000); Z.firmaHtml = await htmlFirma(); pintar(); }).catch(x => { A.aviso('No se pudo traer: ' + (x.codigo === 409 ? 'otra persona lo trajo mientras tanto; vuelve a intentar.' : (x.message || x)), 9000); bf.disabled = false; }); } });
    ok.addEventListener('click', async () => {
      leer(); const l = Z.filas.filter(x => x.marcar && !x.ya); if (!l.length) return;
      l.forEach(x => { x.faltaNit = !x.cli && !A.limpiaNit(x.nuevo.nit); });
      const sinNom = l.filter(x => !x.cli && !x.nuevo.nombre); if (sinNom.length) { A.aviso('Falta el cliente o el nombre para el alta en: ' + sinNom.map(x => x.r.nombre).join(', '), 9000); return; }
      const sinNit = l.filter(x => x.faltaNit), va = l.filter(x => !x.faltaNit);
      ok.disabled = true; let n = 0, nuevos = 0, pasadas = 0; const err = [], creados = new Map(), sinP = new Set();
      for (let k = 0; k < va.length; k++) {
        const x = va[k]; pintar(`Trayendo ${k + 1} de ${va.length}…`); ok.disabled = true;
        try {
          const full = await traerUno(x.r.id), xt = await extras(x.r.id), d = full.data || {}, e0 = d.encargo || {};
          let c = x.cli ? A.cliDe(x.cli) : null;
          if (!c) { const kk = norm(x.nuevo.nombre) + '|' + A.limpiaNit(x.nuevo.nit); c = creados.get(kk) || null; if (!c) { const reg = (A.S.regimenes || []).find(r => /auditor/i.test(String(r.nombre || ''))); c = await A.crearClienteAud({ nombre: x.nuevo.nombre, nit: x.nuevo.nit || null, regimen_id: reg ? reg.id : null }); creados.set(kk, c); nuevos++; } }
          const yo = String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase(), anio = String(e0.fin || '').slice(0, 4) || String(new Date().getFullYear() - 1), apoyo = e0.enfoque === 'apoyo' || e0.tipo === 'apoyo';
          const a = { cliente_id: String(c.id), entidad: A.nombreCli(c), nit: c.nit || null, nombre: full.nombre || (A.nombreCli(c) + ' ' + anio), anio, enfoque: apoyo ? 'externa' : (e0.enfoque || 'externa'), tipo: e0.tipo || 'financiera', norma: e0.norma || 'nia700', marco: e0.marco || 'NIIF para las PYMES', origen: 'nube', apoyo, auditorExterno: null, sector: (e0.perfil && e0.perfil.sector) || null, rasgos: (e0.perfil && e0.perfil.rasgos) || [], modalidad: e0.modalidad || 'duo', historica: !!e0.historica,
            miembros: [{ email: yo, nombre: (A.S.yo && A.S.yo.usuario) || yo, rol: 'principal' }], prospecto_id: null, honorarios: xt.honorarios && Number(xt.honorarios.monto) ? Number(xt.honorarios.monto) : null, horas: null, plazo: null, carpeta: null, permanente: null, estado: 'activa',
            nube: { id: full.id, version: full.version || 0, actualizado_en: full.actualizado_en || null, traida_en: new Date().toISOString(), por: A.iniciales(), quien: (Z.user && Z.user.email) || '', extras_en: xt.extras_en, bit: resBit(xt.bitacora), hon: !!xt.honorarios }, creada_en: new Date().toISOString(), creada_por: (A.S.yo && A.S.yo.usuario) || yo };
          const g = await pedir('guardar', { tabla: 'aud_auditorias', fila: a }), aid = g && g.data && g.data.id; if (!aid) throw new Error('no se pudo crear la auditoría');
          await pedir('guardar', { tabla: 'aud_nube', fila: { cliente_id: String(c.id), auditoria_id: String(aid), nube_id: full.id, nombre: full.nombre || '', entidad: full.entidad || '', version: full.version || 0, actualizado_en_nube: full.actualizado_en || null, traida_en: a.nube.traida_en, por: a.nube.por, data: d, honorarios: xt.honorarios, bitacora: xt.bitacora, extras_en: xt.extras_en } });
          x.ya = Object.assign({ id: aid }, a); n++;
          if (A.marcarAuditoria) await A.marcarAuditoria(c).catch(() => {});
          try { const rp = await pasar(g.data, { auto: true }); if (rp && rp.n) { pasadas++; (rp.sinPermiso || []).forEach(s => sinP.add(s)); } } catch (e) { }
        } catch (e) { err.push((x.r.nombre || x.r.entidad) + ': ' + (e.message || e)); }
      }
      await E().leer(true);
      A.aviso(`${n} ${n === 1 ? 'auditoría traída' : 'auditorías traídas'} de la nube${nuevos ? ` (${nuevos} ${nuevos === 1 ? 'cliente nuevo' : 'clientes nuevos'} en borrador)` : ''}${pasadas ? `; ${pasadas === n ? 'todas pasadas' : pasadas + ' pasadas'} a sus pantallas` : ''}.${sinP.size ? ` Dale el permiso «AuditOS» a ${[...sinP].join(', ')} en Configuración › Usuarios y permisos.` : ''}${sinNit.length ? ` Falta el NIT de ${sinNit.map(x => x.r.nombre || x.r.entidad).join(', ')}: escríbelo en su fila (en rojo) y vuelve a traer.` : ''}${err.length ? ' No se pudo: ' + err.join(' · ') : ''}`, err.length || sinNit.length ? 12000 : 7000);
      pintar(); if (cn && cn.isConnected) E().pintarLista(cn);
    });
    if (Z.user) await cargarLista(); else login('');
    return f;
  }
  function iniciar(api) { A = api; }
  return { iniciar, abrir, pasar: async (a, op) => { const r = await pasar(a, op); return r; }, avisar, htmlPanel, enlazarPanel, revisar, pedirSesion, _Z: Z };
})();
