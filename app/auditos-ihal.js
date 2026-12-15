window.MonterrosoAudIHal = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, cola: null, vista: 'aud-ihal', f: 'todos', q: '', st: 'pend', tabI: 'area', per: null };
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc;
  const IN = () => window.MonterrosoAudInt;
  const VS = () => window.MonterrosoAudVis;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const MC = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const DS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const IMP = ['', '1 · Muy bajo', '2 · Bajo', '3 · Moderado', '4 · Alto', '5 · Muy alto'];
  const PROB = ['', '1 · Rara', '2 · Poco probable', '3 · Posible', '4 · Probable', '5 · Casi segura'];
  const EST = [['abierto', 'Abierta'], ['proceso', 'En proceso'], ['implementado', 'Implementada'], ['aceptado', 'Riesgo aceptado']];
  const CONC = [['', 'Sin conclusión'], ['sat', 'Satisfactorio'], ['mej', 'Necesita mejoras'], ['ins', 'Insatisfactorio']];
  const DIAS_AV = 30;
  const CRIT = { ckb: 'Checklist de auditoría interna de la biblioteca de la firma y buenas prácticas de control interno (COSO 2013).', ck: 'Buenas prácticas de control interno (COSO 2013) y las políticas de la entidad.', arqueo: 'Política de manejo de efectivo: el efectivo contado debe cuadrar con el saldo del sistema.', conteo: 'Política de inventarios: la existencia física debe cuadrar con el sistema.', permisos: 'Leyes y reglamentos que exigen cada permiso o licencia para operar (Código de Comercio, Código Municipal, Código de Salud y las del giro).' };
  const bt = (txt, data, title, cls, extra) => `<button type="button" class="m-btn ${cls || 'm-btn-secundario'} m-btn-sm" ${data} title="${esc(title)}" ${extra || ''}>${txt}</button>`;
  const lapiz = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop; fn(); se.scrollTop = y; };
  const ed = () => !!(Z.a && E().puedeEditar(Z.a));
  const nid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const dd = f => { const [y, m, d] = String(f).split('-').map(Number); return new Date(y, m - 1, d); };
  const fdl = f => /^\d{4}-\d{2}-\d{2}/.test(String(f || '')) ? String(f).slice(0, 10).split('-').reverse().join('/') : '';
  const fLarga = f => { const d = dd(f); return `${d.getDate()} de ${MESES[d.getMonth()].toLowerCase()} de ${d.getFullYear()}`; };
  const fCorta = f => { const d = dd(f); return `${DS[d.getDay()].slice(0, 3)} ${d.getDate()} ${MC[d.getMonth()].toLowerCase()}`; };
  const clon = o => JSON.parse(JSON.stringify(o));
  const nl = s => esc(s).replace(/\n/g, '<br>');
  const nivel = x => IN().nivel(x);
  const chipN = x => { const n = nivel(x); return n ? `<span class="aud-chip ${n === 'Alto' ? 'mal' : n === 'Medio' ? 'medio' : 'ok'}" title="Impacto ${x.imp} × probabilidad ${x.prob} = ${x.imp * x.prob}">${n}</span>` : '<span class="aud-chip">Sin clasificar</span>'; };
  const pl = (n, u, v) => `${n} ${n === 1 ? u : v}`;
  const niv3 = c => `${pl(c.Alto, 'alto', 'altos')} · ${pl(c.Medio, 'medio', 'medios')} · ${pl(c.Bajo, 'bajo', 'bajos')}`;
  const miembros = a => (a.miembros || []).filter(m => m && m.email && m.rol !== 'lector');

  const HI = S => { const x = IN().I(S); x.hal = Array.isArray(x.hal) ? x.hal : []; x.halSug = x.halSug || {}; x.inf = x.inf || {}; x.inf.area = x.inf.area || {}; x.inf.comite = x.inf.comite || {}; x.inf.anual = x.inf.anual || {}; return x; };
  const vivos = S => HI(S).hal.filter(h => !h.q);
  const areaDe = (S, id) => IN().I(S).u.find(x => x.id === id);
  const nomA = (S, h) => h.aid ? ((areaDe(S, h.aid) || {}).n || h.areaTxt || 'Área quitada') : (h.areaTxt || 'Sin área');
  const hoy = () => A.hoyISO();
  const hf = h => h.fecha || String(h.en || '').slice(0, 10);
  const vencida = c => (c.estado === 'abierto' || c.estado === 'proceso') && c.fecha && c.fecha < hoy();
  const abierta = c => c.estado === 'abierto' || c.estado === 'proceso';
  const estTxt = c => vencida(c) ? 'Vencida' : (EST.find(x => x[0] === c.estado) || EST[0])[1];
  const estCls = c => vencida(c) ? 'mal' : c.estado === 'implementado' ? 'ok' : c.estado === 'aceptado' ? '' : 'medio';
  const anioPlan = () => IN().anioDe(Z.S, Z.a);
  const CRITA = {
    '': 'Políticas y procedimientos escritos de la entidad para esta área y el marco de control interno COSO 2013.',
    gob: 'Código de Comercio de Guatemala (Decreto 2-70), la escritura social y los acuerdos de la asamblea y de la junta; principios de gobierno y de control interno COSO 2013.',
    teso: 'Política de manejo de efectivo y bancos de la entidad; separación de funciones entre quien cobra, quien registra y quien concilia (COSO 2013, actividades de control).',
    ventas: 'Ley del IVA (Decreto 27-92) y régimen FEL de la SAT: toda venta se documenta con factura electrónica; políticas de precios, descuentos y crédito de la entidad.',
    compras: 'Política de compras de la entidad (requisición, cotizaciones, autorización y recepción); Ley del IVA y Ley de Actualización Tributaria (Decreto 10-2012) para retenciones y documentos de soporte.',
    nomina: 'Código de Trabajo (Decreto 1441), Ley Orgánica del IGSS y sus reglamentos, leyes del Bono 14 y del aguinaldo, y el reglamento interior de trabajo.',
    fiscal: 'Código Tributario (Decreto 6-91), Ley de Actualización Tributaria (Decreto 10-2012), Ley del IVA (Decreto 27-92) y Ley del ISO (Decreto 73-2008): plazos de declaración y de pago.',
    legal: 'Código de Comercio, Código Municipal y las leyes y reglamentos que exigen cada permiso, licencia y contrato según el giro.',
    ti: 'Buenas prácticas de control de tecnología (COBIT e ISO/IEC 27001): usuario propio para cada persona, respaldos probados y licencias vigentes; políticas de tecnología de la entidad.',
    fraude: 'Código de ética de la entidad, Ley contra el Lavado de Dinero u Otros Activos (Decreto 67-2001) cuando aplica, y el principio 8 de COSO 2013 (riesgo de fraude).',
    inv: 'Política de inventarios de la entidad (entradas, salidas, conteos y ajustes autorizados) y NIIF para las PYMES, sección 13 (inventarios).',
    act: 'Política de activos fijos de la entidad, NIIF para las PYMES, sección 17, y porcentajes de depreciación del artículo 28 de la Ley de Actualización Tributaria.',
    fin: 'Contratos de préstamo y sus condiciones, garantías otorgadas y acuerdos de la junta que autorizan el endeudamiento.',
    rel: 'NIIF para las PYMES, sección 33 (partes relacionadas), y el régimen de precios de transferencia de la Ley de Actualización Tributaria.',
    don: 'Convenios con cada donante, Ley de Organizaciones No Gubernamentales (Decreto 2-2003) y la Ley del IVA para los recibos de donación.',
    suc: 'Las políticas de la entidad aplicadas igual en cada sucursal; inscripción de cada establecimiento en el RTU de la SAT y su licencia municipal.'
  };
  const CIMAP = { gob: ['general'], teso: ['caja', 'bancos'], ventas: ['ventasfel', 'cxc'], compras: ['compras', 'cxp'], nomina: ['nomina'], fiscal: ['impuestos'], legal: ['general'], ti: ['ti'], fraude: ['general'], inv: ['inventarios'], act: ['ppe'], fin: ['prestamos'], rel: ['general'], don: ['donaciones'], suc: ['caja', 'inventarios'] };
  let CI = null, CIP = null;
  const ciLib = () => CI ? Promise.resolve(CI) : (CIP || (CIP = fetch('/app/auditos-datos/ci.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error('no se pudo leer el control interno'); return r.json(); }).then(j => { CI = j; return j; }).catch(x => { CIP = null; throw x; })));
  const ciDe = k => { if (CIMAP[k]) return CIMAP[k]; const p = String(k || '').startsWith('p:') ? k.slice(2) : ''; if (!p) return ['general']; return /bodega|materia|terminado|repuesto|insumo|tanque|farmacia/.test(p) ? ['inventarios'] : /caja|admision/.test(p) ? ['caja'] : /credito|colegiatura|arrendamiento|suscrip|captacion/.test(p) ? ['cxc'] : /docente/.test(p) ? ['nomina'] : ['general']; };
  const afirma = q => { const t = String(q || '').trim().replace(/^¿\s*/, '').replace(/\?\s*$/, '').trim(); return t ? t.charAt(0).toUpperCase() + t.slice(1) + (/[.!:]$/.test(t) ? '' : '.') : ''; };
  const kArea = (S, d) => { const x = d.aid ? areaDe(S, d.aid) : null; return { x, k: x ? (x.k || '') : '' }; };
  function critSug(S, d) {
    const { k } = kArea(S, d), out = [], IL = IN();
    if (d.sugQ) out.push({ g: 'Del punto que no se cumplió', t: 'Debe cumplirse: ' + afirma(d.sugQ) });
    out.push({ g: 'Base legal y de control', t: CRITA[k] || CRITA[''] });
    if (CI) { let n = 0; ciDe(k).forEach(m => { const M = (CI.modelos || {})[m]; if (!M) return; M.q.filter(z => z[1] === 'SI').forEach(z => { if (n >= 6) return; n++; out.push({ g: 'Control esperado · ' + M.n, t: afirma(z[0]) }); }); }); }
    IL.dePara(S, { tipos: ['pol', 'bp'], k: k || 'gob' }).sort((p, q) => (p.tipo === 'pol' ? 0 : 1) - (q.tipo === 'pol' ? 0 : 1)).forEach(z => out.push({ g: z.tipo === 'pol' ? 'Política de la biblioteca' : 'Buenas prácticas de la biblioteca', t: `${z.tipo === 'pol' ? 'Lo que establece la' : 'Lo que recomiendan las'} «${IL.tilde(z.e.t)}» de la biblioteca de la firma.` }));
    return out;
  }
  function polOps(S, d) {
    const { k } = kArea(S, d), IL = IN(), mias = IL.dePara(S, { tipos: ['pol'], k: k || 'gob' }).concat(IL.dePara(S, { tipos: ['bp'], k: k || 'gob' })), otras = IL.dePara(S, { tipos: ['pol'] }).filter(z => !mias.some(m => m.k === z.k));
    return { mias, otras, todas: mias.concat(otras) };
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (!Z.a || Z.a.id !== a.id) { Z.f = 'todos'; Z.q = ''; Z.st = 'pend'; Z.per = null; }
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} }; HI(Z.S);
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };

  const quienAvisa = (a, S) => { const c = (IN().I(S).vis || {}).cfg; if (c && c.resp) return c.resp; const m = miembros(a); return ((m.find(x => x.rol === 'principal') || m[0] || {}).email || '').toLowerCase(); };
  const avisarAcc = (a, S, lista) => { const p = (Z.avq || Promise.resolve()).then(() => avisar0(a, S, lista)); Z.avq = p.catch(() => {}); return p; };
  async function avisar0(a, S, lista) {
    if (!A.pendAud) return { n: 0, err: '' };
    const lim = (() => { const x = dd(hoy()); x.setDate(x.getDate() + DIAS_AV); return iso(x); })(), em = quienAvisa(a, S); let n = 0, err = '';
    for (const { h, c } of lista) {
      const quiere = !!em && !h.q && !c.q && abierta(c) && !!c.fecha && c.fecha <= lim;
      try {
        if (!quiere) { if (c.pend) { await A.pendAud(c.estado === 'implementado' || c.estado === 'aceptado' ? { id: c.pend, estado: 'hecho' } : { id: c.pend, borrar: true }); delete c.pend; delete c.pk; n++; } continue; }
        const pk = [c.fecha, em, c.accion, c.resp].join('|'); if (c.pend && c.pk === pk) continue;
        const r = await A.pendAud({ id: c.pend || null, email: em, titulo: `AuditOS · ${a.entidad}: vence una acción de M ONE Assurance`, detalle: `Hallazgo ${h.n}: ${h.titulo}. Acción: ${c.accion}. Responsable en la entidad: ${c.resp || 'sin nombre'}. Vence el ${fLarga(c.fecha)}. Se revisa en la siguiente visita o en AuditOS › M ONE Assurance › Hallazgos y plan de acción.`, cliente_id: a.cliente_id, fecha_limite: c.fecha });
        c.pend = r && r.id; c.pk = pk; n++;
      } catch (x) { err = x.message || String(x); }
    }
    return { n, err };
  }
  const todasAcc = S => vivos(S).flatMap(h => (h.acc || []).map(c => ({ h, c })));
  function aplicarSeg(S, v) {
    const L = [];
    Object.entries(v.seg || {}).forEach(([cid, x]) => {
      if (!x || !x.r) return; const it = todasAcc(S).find(z => z.c.id === cid); if (!it) return; const c = it.c; c.seg = c.seg || [];
      const ya = c.seg.find(s => s.v === v.id), reg = { v: v.id, f: v.f, r: x.r, n: x.n || '', por: A.iniciales() };
      if (ya) Object.assign(ya, reg); else c.seg.push(reg);
      if (x.r === 'si' && abierta(c)) { c.estado = 'implementado'; c.impl = v.f; }
      L.push(it);
    });
    return L;
  }
  function segDeVisita(S, v) {
    const ids = new Set(v.areas || []), rut = !(v.areas || []).length;
    return todasAcc(S).filter(({ h, c }) => (abierta(c) || (v.seg || {})[c.id]) && ((h.aid && ids.has(h.aid)) || (rut && c.fecha && c.fecha <= v.f) || (v.seg || {})[c.id]));
  }

  function posPend(S) {
    const X = HI(S), P = VS() && VS().posibles ? VS().posibles(S) : [];
    return P.map(p => Object.assign(p, { st: (X.halSug[p.k] || {}).e || '' }));
  }
  function deSug(S, p) {
    const area = p.aid ? areaDe(S, p.aid) : null, t = String(p.t || '').replace(/^¿\s*/, '').replace(/\?\s*$/, '');
    if (p.tipo === 'ckb') { const tq = t.replace(/[.\s]+$/, ''); return { aid: p.aid || '', areaTxt: p.aid ? '' : p.area, titulo: `No cumple: ${tq.charAt(0).toLowerCase() + tq.slice(1)}`,
      cond: `En la visita del ${fLarga(p.v.f)} se encontró: ${p.n ? p.n : 'el punto se marcó «No cumple»'}. Checklist «${p.area}», punto revisado: ${p.t}`,
      crit: `Debe cumplirse: ${afirma(p.t)} ${CRIT.ckb}`, causa: '', efecto: '', recom: '', ev: `Visita del ${fdl(p.v.f)} · checklist «${p.area}»`,
      imp: area ? +area.imp || 3 : 3, prob: area ? +area.prob || 3 : 3, fecha: p.v.f, sug: p.k, sugQ: p.t }; }
    return { aid: p.aid || '', areaTxt: p.aid ? '' : p.area, titulo: p.tipo === 'ck' ? `No se cumple: ${t.charAt(0).toLowerCase() + t.slice(1)}` : `${p.area}: ${t}`,
      cond: `En la visita del ${fLarga(p.v.f)} se encontró: ${p.n ? p.n : (p.tipo === 'ck' ? 'la respuesta fue «No»' : t)}.${p.tipo === 'ck' ? ` Punto revisado: ${p.t}` : ''}`,
      crit: CRIT[p.tipo] || CRIT.ck, causa: '', efecto: '', recom: '', ev: `Visita del ${fdl(p.v.f)}${p.tipo === 'ck' ? ' · checklist' : ' · ' + (p.area || '')}`,
      imp: area ? +area.imp || 3 : 3, prob: area ? +area.prob || 3 : 3, fecha: p.v.f, sug: p.k, sugQ: p.tipo === 'ck' ? p.t : '' };
  }

  const heroe = (eti, h2, p, extra) => `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">${eti}</span><h2>${h2}</h2><p>${p}</p></div>${extra ? `<div class="aud-heroe-b">${extra}</div>` : ''}</section>`;
  const TIT = { 'aud-ihal': 'Hallazgos y plan de acción', 'aud-iinf': 'Informes de M ONE Assurance' };
  async function pintar(cn, id) {
    const T = TIT[id] || TIT['aud-ihal'];
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a && a.enfoque === 'interna') { await Promise.all([cargar(a), IN().biblio().catch(() => {}), ciLib().catch(() => {})]); } } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    const ir = '<button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre la lista de tus auditorías">Ir a Mis auditorías</button>';
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app">${heroe('M ONE Assurance', 'Abre una auditoría', 'Escoge en «Mis auditorías» la de M ONE Assurance (auditoría interna) que vas a trabajar.', ir)}</div>`; return; }
    if (a.enfoque !== 'interna') { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app">${heroe('M ONE Assurance', 'Esta auditoría es externa', 'Los hallazgos, el plan de acción y los informes de esta pantalla son de M ONE Assurance, la auditoría interna. En la externa se usa «05.4 Carta a la gerencia».', ir)}</div>`; return; }
    Z.vista = id; dibujar(cn);
    const sp = Z.sugPend; Z.sugPend = null;
    if (sp && id === 'aud-ihal') { const X = HI(Z.S), h = X.hal.find(z => z.sug === sp && !z.q), pp = h ? null : posPend(Z.S).find(z => z.k === sp); if (h) hojaHal(cn, h, false); else if (pp && ed()) hojaHal(cn, Object.assign({ id: nid('h'), acc: [] }, deSug(Z.S, pp)), true); else A.aviso('Ese punto ya no está en los posibles hallazgos.', 5000); }
    if (ed()) { const r = await avisarAcc(a, Z.S, todasAcc(Z.S)); if (r.n && await enCola() && cn.querySelector('.aud-ih')) quieto(cn, () => dibujar(cn)); }
  }
  function dibujar(cn) { if (Z.vista === 'aud-iinf') dibInf(cn); else dibHal(cn); enlazar(cn); IN().paso(cn, Z.vista === 'aud-iinf' ? 'aud-iinf' : 'aud-ihal', Z.S, Z.a); }

  function dibHal(cn) {
    const a = Z.a, S = Z.S, X = HI(S), e2 = ed(), V = vivos(S), Q = X.hal.filter(h => h.q), AC = todasAcc(S), PP = posPend(S), pend = PP.filter(p => !p.st), desc = PP.filter(p => p.st === 'descartado');
    const cnt = { Alto: 0, Medio: 0, Bajo: 0 }; V.forEach(h => { const n = nivel(h); if (cnt[n] !== undefined) cnt[n]++; });
    const ab = AC.filter(z => abierta(z.c)).length, ve = AC.filter(z => vencida(z.c)).length, im = AC.filter(z => z.c.estado === 'implementado').length;
    const cab = heroe(`M ONE Assurance · ${esc(a.entidad)} ${esc(anioPlan())}`, 'Hallazgos y plan de acción', 'Cada hallazgo con condición, criterio, causa, efecto y recomendación, clasificado alto, medio o bajo con impacto × probabilidad. Cada recomendación lleva su acción, responsable de la entidad y fecha; lo abierto se revisa solo en la siguiente visita del área y avisa cuando vence.',
      pend.length ? bt(`Revisar los posibles hallazgos (${pend.length})`, 'data-ih-irpos', 'Baja a los posibles hallazgos que salieron de las visitas', 'm-btn-primario') : bt('＋ Hallazgo nuevo', 'data-ih-nuevo', 'Registra un hallazgo a mano', 'm-btn-primario', e2 ? '' : 'disabled'));
    const kp = (l, v, s) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b>${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
    const kpis = `<div class="aud-kpis">${kp('Hallazgos', V.length, niv3(cnt))}${kp('Acciones abiertas', ab, AC.length ? `de ${AC.length} en el plan` : 'Sin plan de acción todavía')}${kp('Vencidas', ve, ve ? 'Pasó su fecha y siguen abiertas' : 'Ninguna vencida')}${kp('Implementadas', AC.length ? Math.round(im * 100 / AC.length) + ' %' : '—', `${im} de ${AC.length}`)}</div>`;
    const sinPlan = V.filter(h => !(h.acc || []).some(c => !c.q)).length, sinVal = V.filter(h => !h.val).length;
    const av = [sinPlan ? `${sinPlan} ${sinPlan === 1 ? 'hallazgo no tiene' : 'hallazgos no tienen'} plan de acción.` : '', sinVal && V.length ? `${pl(sinVal, 'hallazgo', 'hallazgos')} sin validar con el área auditada.` : ''].filter(Boolean);
    const LP = Z.st === 'desc' ? desc : pend;
    const pos = PP.length ? `<section class="aud-card" id="aud-ih-pos"><div class="aud-in-lcab"><h3>Posibles hallazgos de las visitas</h3></div><div class="erp-chips" role="group" aria-label="Posibles hallazgos">${[['pend', 'Por revisar', pend.length], ['desc', 'Descartados', desc.length]].map(([k, n, c]) => `<button type="button" class="m-chip" data-ih-st="${k}" aria-pressed="${Z.st === k}" title="Muestra los ${n.toLowerCase()}">${n} · ${c}</button>`).join('')}</div><div class="aud-in-lista">${LP.length ? LP.map(p => `<div class="aud-in-fila"><div class="aud-in-n"><b>${esc(p.t)}</b><small>${esc(p.area)} · visita del ${esc(fCorta(p.v.f))}${p.n ? ' · ' + esc(p.n) : ''}${p.st === 'descartado' && (X.halSug[p.k] || {}).motivo ? ' · descartado: ' + esc(X.halSug[p.k].motivo) : ''}</small></div><div class="aud-in-est"></div><div class="aud-in-acc">${p.st === 'descartado' ? bt('Regresarlo', `data-ih-reg="${esc(p.k)}"`, 'Lo vuelve a poner en «Por revisar»', '', e2 ? '' : 'disabled') : bt('Descartar', `data-ih-desc="${esc(p.k)}"`, 'No es hallazgo: queda en «Descartados» con su motivo', '', e2 ? '' : 'disabled') + bt('Volverlo hallazgo', `data-ih-sug="${esc(p.k)}"`, 'Abre el hallazgo ya llenado con lo de la visita para revisarlo', 'm-btn-primario', e2 ? '' : 'disabled')}</div></div>`).join('') : `<p class="m-texto-suave">${Z.st === 'desc' ? 'Nada descartado.' : 'Todo lo de las visitas ya se revisó.'}</p>`}</div></section>` : '';
    const F = { todos: ['Todos', V], Alto: ['Alto', V.filter(h => nivel(h) === 'Alto')], Medio: ['Medio', V.filter(h => nivel(h) === 'Medio')], Bajo: ['Bajo', V.filter(h => nivel(h) === 'Bajo')], venc: ['Con acciones vencidas', V.filter(h => (h.acc || []).some(vencida))] };
    if (Q.length) F.q = ['Quitados', Q];
    if (!F[Z.f]) Z.f = 'todos';
    const lista = X.hal.length ? `<section class="aud-card"><div class="aud-in-lcab"><h3>Hallazgos</h3><div class="aud-in-acc">${pend.length ? bt('＋ Hallazgo nuevo', 'data-ih-nuevo', 'Registra un hallazgo a mano', '', e2 ? '' : 'disabled') : ''}</div></div><div class="erp-chips" role="group" aria-label="Filtro">${Object.entries(F).map(([k, [n, l]]) => `<button type="button" class="m-chip" data-ih-f="${k}" aria-pressed="${Z.f === k}" title="Muestra ${esc(n.toLowerCase())}">${esc(n)} · ${l.length}</button>`).join('')}</div>${X.hal.length > 12 ? `<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar hallazgo</span><input type="search" data-ih-q placeholder="Título, área o responsable" autocomplete="off" value="${esc(Z.q)}"></label></div>` : ''}<div class="aud-in-lista" data-ih-lista>${htmlLista(F[Z.f][1])}</div></section>`
      : `<section class="aud-card"><p class="m-texto-suave">Todavía no hay hallazgos. Salen de los «No» de los checklists y de las pruebas rápidas que no cuadran en «Visitas e inspecciones», o los registras a mano.</p></section>`;
    cn.innerHTML = A.encabezado('AuditOS', TIT['aud-ihal']) + `<div class="aud-app aud-in aud-ih">${cab}${kpis}${av.length ? `<section class="aud-card aud-in-avisos">${av.map(t => `<p>${esc(t)}</p>`).join('')}</section>` : ''}${pos}${lista}${e2 ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
  }
  function htmlLista(L) {
    const S = Z.S, q = nrm(Z.q);
    const M = L.filter(h => !q || nrm([h.titulo, nomA(S, h), ...(h.acc || []).map(c => c.resp + ' ' + c.accion)].join(' ')).includes(q)).sort((x, y) => (+x.n || 0) - (+y.n || 0));
    if (!M.length) return '<p class="m-texto-suave">Nada con ese filtro.</p>';
    return M.map(h => { const ac = (h.acc || []).filter(c => !c.q), ab = ac.filter(abierta).length, ve = ac.filter(vencida).length, im = ac.filter(c => c.estado === 'implementado').length;
      return `<div class="aud-in-fila${h.q ? ' q' : ''}"><div class="aud-in-n"><b>${esc(h.n)}. ${esc(h.titulo || 'Sin título')}</b><small>${esc(nomA(S, h))}${h.q ? ' · quitado' + (h.q.motivo ? ': ' + esc(h.q.motivo) : '') : ''}</small></div><div class="aud-in-est">${chipN(h)}${h.val ? '<span class="aud-chip ok" title="Validado con el área auditada">Validado</span>' : '<span class="aud-chip" title="Falta validarlo con el área auditada">Sin validar</span>'}${ac.length ? `<span class="aud-chip" title="Acciones del plan">${ac.length} ${ac.length === 1 ? 'acción' : 'acciones'}${ab ? ' · ' + pl(ab, 'abierta', 'abiertas') : ''}${im ? ' · ' + pl(im, 'implementada', 'implementadas') : ''}</span>` : '<span class="aud-chip medio">Sin plan de acción</span>'}${ve ? `<span class="aud-chip mal">${ve} ${ve === 1 ? 'vencida' : 'vencidas'}</span>` : ''}</div><div class="aud-in-acc">${h.q ? bt('Meterlo igual', `data-ih-meter="${h.id}"`, 'Lo regresa a la lista tal como estaba', '', ed() ? '' : 'disabled') : `<button type="button" class="m-icono-btn aud-in-lapiz" data-ih-ed="${h.id}" title="Abre el hallazgo y su plan de acción" aria-label="Abrir el hallazgo ${esc(h.n)}">${lapiz}</button>`}</div></div>`; }).join('');
  }

  function hojaMot(titulo, texto, pie, boton, alSi) {
    const f = A.abrirHoja(titulo, `<div class="erp-hoja-cuerpo"><p>${esc(texto)}</p><label class="erp-campo"><span>Motivo (opcional)</span><textarea rows="3" data-q-mot></textarea></label><p class="m-texto-suave">${esc(pie)}</p></div>`, `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-q-ok title="${esc(boton)} y guarda el motivo con tus iniciales y la fecha de hoy">${esc(boton)}</button>`);
    const t = f.querySelector('[data-q-mot]'); if (t) t.focus({ preventScroll: true });
    f.querySelector('[data-q-ok]').addEventListener('click', async ev => { const b = ev.currentTarget; if (b.disabled) return; b.disabled = true; try { if (await alSi(t ? t.value.trim() : '') !== false) f.remove(); } finally { if (f.isConnected) b.disabled = false; } });
  }

  function hojaHal(cn, h0, nuevo) {
    const S = Z.S, X = HI(S), e2 = ed(), dis = e2 ? '' : 'disabled', d = clon(h0); d.acc = d.acc || []; let tab = 'hal';
    const L = IN().vivos(S);
    const f = A.abrirHoja(nuevo ? 'Hallazgo nuevo' : `Hallazgo ${h0.n}`, `<div class="erp-hoja-cuerpo aud-vi-hoja"><div class="aud-fp-tabs" role="tablist" aria-label="Partes del hallazgo">${[['hal', 'Hallazgo'], ['acc', 'Plan de acción']].map(([k, n]) => `<button type="button" role="tab" class="m-btn m-btn-sm" data-hh-tab="${k}" title="Muestra ${n.toLowerCase()}">${n}</button>`).join('')}</div><div data-hh-panel></div></div>`,
      `${!nuevo && e2 ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-hh-quitar title="Quita el hallazgo; queda en «Quitados» con «Meterlo igual»">Quitar el hallazgo</button>' : ''}${e2 ? '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-hh-ok title="Guarda el hallazgo y su plan de acción">Guardar</button>' : ''}`);
    const panel = f.querySelector('[data-hh-panel]');
    const tabs = () => f.querySelectorAll('[data-hh-tab]').forEach(b => { const on = b.dataset.hhTab === tab; b.classList.toggle('m-btn-primario', on); b.classList.toggle('m-btn-secundario', !on); b.setAttribute('aria-selected', on); });
    const ta = (k, lab, ph, r) => `<label class="erp-campo aud-cn-ancho"><span>${lab}</span><textarea rows="${r || 2}" data-hh="${k}" placeholder="${esc(ph || '')}" ${dis}>${esc(d[k] || '')}</textarea></label>`;
    const nivTxt = () => { const n = nivel(d); return n ? `Clasificación: <b>${n}</b> (${d.imp} × ${d.prob} = ${d.imp * d.prob})${n === 'Alto' ? ' · va al reporte del comité' : ''}` : 'Escoge impacto y probabilidad para clasificarlo.'; };
    let polAuto = d.pol === undefined;
    const ponPol = () => { const { mias } = polOps(S, d), z = mias[0]; d.pol = z ? z.k : ''; d.polT = z ? IN().tilde(z.e.t) : ''; };
    if (polAuto && e2) ponPol();
    const critL = () => critSug(S, d);
    const critH = () => { const L = critL(), { x } = kArea(S, d); if (!L.length) return '';
      return `<details class="aud-ih-sug" ${String(d.crit || '').trim() ? '' : 'open'}><summary title="Criterios que se sugieren según el área del hallazgo: base legal, controles esperados y las políticas y buenas prácticas de la biblioteca">Criterios sugeridos${x ? ' para ' + esc(x.n) : ''} · ${L.length}</summary>${L.length > 12 ? '<input type="search" class="aud-vi-bus" data-hh-qc placeholder="Buscar criterio" aria-label="Buscar criterio sugerido" autocomplete="off">' : ''}<div class="aud-ih-sugl">${L.map((z, i) => `<div class="aud-ih-sugf" data-hh-cq="${esc(nrm(z.g + ' ' + z.t))}"><div class="aud-ih-sugt"><small>${esc(z.g)}</small><p>${esc(z.t)}</p></div>${e2 ? bt('Usar', `data-hh-cu="${i}"`, 'Agrega este texto al criterio del hallazgo') : ''}</div>`).join('')}</div></details>`; };
    const polH = () => { const { mias, otras, todas } = polOps(S, d), sel = d.pol || '', e = todas.find(z => z.k === sel), op = z => `<option value="${z.k}" ${z.k === sel ? 'selected' : ''}>${esc(IN().tilde(z.e.t))}${z.tipo === 'bp' ? ' (buenas prácticas)' : ''}</option>`;
      if (!todas.length && !sel) return '';
      return `<label class="erp-campo aud-cn-ancho"><span>Política sugerida</span><select data-hh="pol" ${dis}><option value="">Ninguna</option>${mias.length ? `<optgroup label="Para esta área">${mias.map(op).join('')}</optgroup>` : ''}${otras.length ? `<optgroup label="Otras políticas de la biblioteca">${otras.map(op).join('')}</optgroup>` : ''}${sel && !e ? `<option value="${esc(sel)}" selected>${esc(d.polT || 'Política anterior')}</option>` : ''}</select></label>${sel ? `<div class="aud-ih-polx"><p class="m-texto-suave">Va con la recomendación para que la entidad la adopte o la adapte, y queda para consulta en la biblioteca de la firma.</p>${e ? `<a class="m-btn m-btn-secundario m-btn-sm" href="${esc(IN().urlDrive(e.e))}" target="_blank" rel="noopener" title="Abre la política en Google Drive para consultarla">Consultar la política</a>` : ''}</div>` : ''}`; };
    const halH = () => `<label class="erp-campo aud-cn-ancho"><span>Título</span><input data-hh="titulo" value="${esc(d.titulo || '')}" ${dis}></label>
      <div class="erp-campos-2"><label class="erp-campo aud-cn-ancho"><span>Área</span><select data-hh="aid" ${dis}><option value="">${esc(d.areaTxt || 'Sin área del universo')}</option>${L.map(x => `<option value="${x.id}" ${d.aid === x.id ? 'selected' : ''}>${esc(x.n)}</option>`).join('')}</select></label>
      <label class="erp-campo"><span>Fecha en que se encontró</span><input type="date" data-hh="fecha" value="${esc(d.fecha || '')}" ${dis}></label>
      <label class="erp-campo"><span>Impacto</span><select data-hh="imp" ${dis}>${IMP.map((t, i) => i ? `<option value="${i}" ${+d.imp === i ? 'selected' : ''}>${t}</option>` : '').join('')}</select></label>
      <label class="erp-campo"><span>Probabilidad</span><select data-hh="prob" ${dis}>${PROB.map((t, i) => i ? `<option value="${i}" ${+d.prob === i ? 'selected' : ''}>${t}</option>` : '').join('')}</select></label></div>
      <p class="aud-ih-niv" data-hh-niv>${nivTxt()}</p>
      ${ta('cond', 'Condición: qué se encontró', 'Qué pasa, desde cuándo y con qué evidencia', 3)}${ta('crit', 'Criterio: qué debería pasar', 'Ley, norma, política o contrato')}<div data-hh-critbox>${critH()}</div>${ta('causa', 'Causa: por qué pasa', 'Falta de política, de supervisión, de personal…')}${ta('efecto', 'Efecto: qué riesgo o pérdida trae', 'Pérdida, multa, error en registros…')}${ta('recom', 'Recomendación', 'Qué debe hacer la entidad', 3)}<div class="aud-ih-pol" data-hh-polbox>${polH()}</div>${ta('ev', 'Evidencia y referencia', 'Visita, papel de trabajo, documento')}
      <fieldset class="aud-in-mchk aud-ih-val"><legend>Validado con el área auditada</legend><label class="aud-in-chk"><input type="checkbox" data-hh="val" ${d.val ? 'checked' : ''} ${dis}><span>Se discutió y el área confirmó los hechos</span></label><div class="erp-campos-2"><label class="erp-campo"><span>Fecha</span><input type="date" data-hh="valF" value="${esc(d.valF || '')}" ${dis}></label><label class="erp-campo"><span>Con quién</span><input data-hh="valCon" value="${esc(d.valCon || '')}" placeholder="Nombre y puesto" ${dis}></label></div></fieldset>`;
    const accH = () => { const C = d.acc.filter(c => !c.q);
      return `<p class="m-texto-suave">Una acción por cada cosa que la entidad se compromete a hacer. Lo abierto sale solo en el checklist de la siguiente visita del área y avisa al auditor ${DIAS_AV} días antes de vencer.</p>${C.length ? C.map(c => { const i = d.acc.indexOf(c), sg = (c.seg || []).slice().sort((x, y) => String(y.f).localeCompare(String(x.f)));
        return `<section class="aud-vi-pr"><div class="aud-in-lcab"><h4>Acción ${C.indexOf(c) + 1}</h4><div class="aud-in-acc"><span class="aud-chip ${estCls(c)}">${estTxt(c)}</span>${e2 ? bt('Quitar', `data-hh-cdel="${i}"`, 'Quita esta acción del plan') : ''}</div></div>
          <label class="erp-campo"><span>Acción</span><textarea rows="2" data-hc="${i}|accion" ${dis}>${esc(c.accion || '')}</textarea></label>
          <div class="aud-vi-g3"><label class="erp-campo"><span>Responsable en la entidad</span><input data-hc="${i}|resp" value="${esc(c.resp || '')}" ${dis}></label><label class="erp-campo"><span>Puesto</span><input data-hc="${i}|cargo" value="${esc(c.cargo || '')}" ${dis}></label><label class="erp-campo"><span>Fecha comprometida</span><input type="date" data-hc="${i}|fecha" value="${esc(c.fecha || '')}" ${dis}></label></div>
          <label class="erp-campo"><span>Estado</span><select data-hc="${i}|estado" ${dis}>${EST.map(([k, n]) => `<option value="${k}" ${c.estado === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
          <div class="aud-ih-seg"><b>Seguimiento</b>${sg.length ? `<ul>${sg.map(s => `<li><span class="aud-chip ${s.r === 'si' ? 'ok' : s.r === 'no' ? 'mal' : ''}">${s.r === 'si' ? 'Implementada' : s.r === 'no' ? 'No implementada' : 'Nota'}</span> ${esc(fdl(s.f))}${s.v ? ' · en visita' : ''}${s.n ? ' · ' + esc(s.n) : ''}</li>`).join('')}</ul>` : '<p class="m-texto-suave">Sin seguimiento todavía.</p>'}${e2 ? `<div class="aud-ih-segn"><input data-hs="${i}" placeholder="Nota de seguimiento (qué se vio y cuándo)" aria-label="Nota de seguimiento">${bt('Agregar', `data-hh-seg="${i}"`, 'Anota el seguimiento con la fecha de hoy')}</div>` : ''}</div></section>`; }).join('') : '<p class="m-texto-suave">Sin acciones todavía.</p>'}${e2 ? bt('＋ Agregar acción', 'data-hh-cadd', 'Agrega una acción al plan de este hallazgo') : ''}`; };
    const pintarP = () => { tabs(); panel.innerHTML = tab === 'hal' ? halH() : accH(); };
    const enHoja = fn => { const sc = f.querySelector('.erp-hoja-cuerpo') || f, y = sc.scrollTop; fn(); sc.scrollTop = y; };
    f.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return; const ds = b.dataset;
      if (ds.hhTab) { tab = ds.hhTab; enHoja(pintarP); return; }
      if ('hhCadd' in ds) { d.acc.push({ id: nid('c'), accion: d.recom || '', resp: '', cargo: '', fecha: '', estado: 'abierto', seg: [] }); enHoja(pintarP); return; }
      if (ds.hhCdel !== undefined) { const c = d.acc[+ds.hhCdel]; A.confirmar('¿Quitar la acción?', 'Sale del plan de acción al guardar.', 'Quitar', () => { if (c.pend) c.q = { en: new Date().toISOString(), por: A.iniciales() }; else d.acc.splice(+ds.hhCdel, 1); enHoja(pintarP); }); return; }
      if (ds.hhSeg !== undefined) { const i = +ds.hhSeg, inp = panel.querySelector(`[data-hs="${i}"]`), t = inp ? inp.value.trim() : ''; if (!t) { A.aviso('Escribe la nota de seguimiento.', 4000); return; } const c = d.acc[i]; c.seg = c.seg || []; c.seg.push({ f: hoy(), r: '', n: t, por: A.iniciales() }); enHoja(pintarP); return; }
      if ('hhQuitar' in ds) { const hazlo = async m => { const h = X.hal.find(x => x.id === h0.id); if (!h) return false; h.q = { en: new Date().toISOString(), por: A.iniciales(), motivo: m || '' }; if (!(await enCola())) { delete h.q; return false; } f.remove(); const r = await avisarAcc(Z.a, S, (h.acc || []).map(c => ({ h, c }))); if (r.n) await enCola(); A.aviso('Se quitó. Sigue en «Quitados» con «Meterlo igual».', 5000); quieto(cn, () => dibujar(cn)); }; hojaMot('¿Quitar el hallazgo ' + h0.n + '?', 'Sale de la lista, de los informes y de los avisos de Mi día.', 'No se borra: queda en «Quitados» y con «Meterlo igual» regresa tal como estaba.', 'Quitar', hazlo); return; }
      if (ds.hhCu !== undefined) { const z = critL()[+ds.hhCu]; if (!z) return; const cur = String(d.crit || '').trim(); if (cur.includes(z.t)) { A.aviso('Ese texto ya está en el criterio.', 3000); return; } d.crit = cur ? cur + '\n' + z.t : z.t; const tx = panel.querySelector('[data-hh="crit"]'); if (tx) tx.value = d.crit; A.aviso('Agregado al criterio.', 2500); return; }
      if ('hhOk' in ds) listo(b);
    });
    f.addEventListener('input', e => {
      const t = e.target, ds = t.dataset;
      if ('hhQc' in ds) { const q = nrm(t.value); panel.querySelectorAll('[data-hh-cq]').forEach(el => { el.hidden = !!q && !el.dataset.hhCq.includes(q); }); return; }
      if (ds.hh === 'pol') { polAuto = false; d.pol = t.value; const z = polOps(S, d).todas.find(y => y.k === t.value); d.polT = z ? IN().tilde(z.e.t) : (t.value ? d.polT : ''); const bx = panel.querySelector('[data-hh-polbox]'); if (bx) bx.innerHTML = polH(); return; }
      if (ds.hh === 'aid') { d.aid = t.value; if (polAuto) ponPol(); const cb = panel.querySelector('[data-hh-critbox]'), pb = panel.querySelector('[data-hh-polbox]'); if (cb) cb.innerHTML = critH(); if (pb) pb.innerHTML = polH(); return; }
      if (ds.hh) { d[ds.hh] = t.type === 'checkbox' ? t.checked : (ds.hh === 'imp' || ds.hh === 'prob') ? +t.value : t.value; if (ds.hh === 'imp' || ds.hh === 'prob') { const n = panel.querySelector('[data-hh-niv]'); if (n) n.innerHTML = nivTxt(); } if (ds.hh === 'val' && t.checked && !d.valF) { d.valF = hoy(); const x = panel.querySelector('[data-hh="valF"]'); if (x) x.value = d.valF; } return; }
      if (ds.hc) { const [i, k] = ds.hc.split('|'); d.acc[+i][k] = t.value; if (k === 'estado' && (t.value === 'implementado') && !d.acc[+i].impl) d.acc[+i].impl = hoy(); }
    });
    const listo = async b => {
      if (b.disabled) return; if (!String(d.titulo || '').trim()) { A.aviso('Escribe el título del hallazgo.', 4000); tab = 'hal'; enHoja(pintarP); return; }
      b.disabled = true; const h = nuevo ? null : X.hal.find(x => x.id === h0.id), ant = h ? clon(h) : null;
      if (!nuevo && !h) { A.aviso('Ese hallazgo ya no está: vuelve a abrir la pantalla.', 6000); b.disabled = false; return; }
      d.acc = d.acc.filter(c => c.q || String(c.accion || '').trim());
      const dest = h || d; if (h) Object.assign(h, d); else { d.n = X.hal.reduce((m, x) => Math.max(m, +x.n || 0), 0) + 1; d.en = new Date().toISOString(); d.por = A.iniciales(); X.hal.push(d); if (d.sug) X.halSug[d.sug] = { e: 'hallazgo', h: d.id, en: d.en, por: d.por }; }
      if (!(await enCola())) { if (h) { Object.keys(h).forEach(k => delete h[k]); Object.assign(h, ant); } else { X.hal.splice(X.hal.indexOf(d), 1); if (d.sug) delete X.halSug[d.sug]; } b.disabled = false; return; }
      const r = await avisarAcc(Z.a, S, (dest.acc || []).map(c => ({ h: dest, c }))); dest.acc = (dest.acc || []).filter(c => !(c.q && !c.pend)); if (r.n) await enCola(); if (r.err) A.aviso('El aviso en Mi día no se pudo actualizar: ' + r.err, 8000);
      f.remove(); quieto(cn, () => dibujar(cn));
    };
    pintarP();
  }

  function datosArea(S, aid, desde, hasta) {
    const V = ((IN().I(S).vis || {}).v || []).filter(v => (!aid || (v.areas || []).includes(aid)) && v.f >= desde && v.f <= hasta && v.estado !== 'cancelada');
    const H = vivos(S).filter(h => !aid || h.aid === aid);
    return { V, hechas: V.filter(v => v.estado === 'hecha'), H };
  }
  function cobertura(S, m1, m2) {
    const P = IN().I(S).plan.it, VV = ((IN().I(S).vis || {}).v || []).filter(v => v.estado === 'hecha'); let plan = 0, hecho = 0;
    IN().vivos(S).forEach(x => ((P[x.id] || {}).m || []).forEach(m => { if (m < m1 || m > m2) return; plan++; if (VV.some(v => +v.f.slice(5, 7) === m && (v.areas || []).includes(x.id))) hecho++; }));
    return { plan, hecho, pct: plan ? Math.round(hecho * 100 / plan) : 0 };
  }
  const concSug = H => H.some(h => nivel(h) === 'Alto') ? 'ins' : H.some(h => nivel(h) === 'Medio') ? 'mej' : 'sat';
  const PER = () => { const y = anioPlan(); return [['T1', 'Primer trimestre', 1, 3], ['T2', 'Segundo trimestre', 4, 6], ['T3', 'Tercer trimestre', 7, 9], ['T4', 'Cuarto trimestre', 10, 12]].map(([k, n, a, b]) => ({ k: y + '-' + k, n: `${n} ${y}`, m1: a, m2: b, desde: `${y}-${String(a).padStart(2, '0')}-01`, hasta: iso(new Date(y, b, 0)) })); };

  function dibInf(cn) {
    const a = Z.a, S = Z.S, X = HI(S), e2 = ed(), anio = anioPlan(), Lu = IN().vivos(S).filter(x => IN().enAlc(S, x)), tabsI = [['area', 'Por área'], ['comite', 'Al comité'], ['anual', 'Anual']];
    const cab = heroe(`M ONE Assurance · ${esc(a.entidad)} ${esc(anio)}`, 'Informes', 'El informe de cada área al terminar su revisión, el reporte al comité por trimestre y el informe del año. Todo sale de las visitas, los hallazgos y el plan de acción; tú revisas y escribes lo que falta, y se guarda en PDF en la carpeta de la auditoría.', '');
    const tabs = `<div class="aud-fp-tabs" role="tablist" aria-label="Tipo de informe">${tabsI.map(([k, n]) => `<button type="button" role="tab" aria-selected="${Z.tabI === k}" class="m-btn m-btn-sm ${Z.tabI === k ? 'm-btn-primario' : 'm-btn-secundario'}" data-ii-tab="${k}" title="Muestra el informe ${n.toLowerCase()}">${n}</button>`).join('')}</div>`;
    let cuerpo = '';
    if (Z.tabI === 'area') {
      const rows = Lu.map(x => { const D = datosArea(S, x.id, anio + '-01-01', anio + '-12-31'), I = X.inf.area[x.id] || {}; return `<div class="aud-in-fila"><div class="aud-in-n"><b>${esc(x.n)}</b><small>${D.hechas.length} de ${D.V.length} visitas hechas · ${D.H.length} ${D.H.length === 1 ? 'hallazgo' : 'hallazgos'}${I.papel ? ' · PDF: ' + esc(I.papel.nombre || '') : ''}</small></div><div class="aud-in-est">${I.concl ? `<span class="aud-chip ${I.concl === 'sat' ? 'ok' : I.concl === 'ins' ? 'mal' : 'medio'}">${esc(CONC.find(c => c[0] === I.concl)[1])}</span>` : '<span class="aud-chip">Sin informe</span>'}${I.papel ? '<span class="aud-chip ok">En PDF</span>' : ''}</div><div class="aud-in-acc"><button type="button" class="m-icono-btn aud-in-lapiz" data-ii-area="${x.id}" title="Abre el informe de esta área" aria-label="Informe de ${esc(x.n)}">${lapiz}</button></div></div>`; });
      cuerpo = `<section class="aud-card"><div class="aud-in-lcab"><h3>Informe por área</h3></div>${Lu.length > 12 ? `<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar área</span><input type="search" data-ii-q placeholder="Área" autocomplete="off"></label></div>` : ''}<div class="aud-in-lista" data-ii-lista>${rows.join('') || '<p class="m-texto-suave">El universo no tiene áreas en el alcance.</p>'}</div></section>`;
    } else if (Z.tabI === 'comite') {
      const Ps = PER(); if (!Z.per || !Ps.find(p => p.k === Z.per)) { const h = hoy(); Z.per = (Ps.find(p => h >= p.desde && h <= p.hasta) || Ps[0]).k; }
      const p = Ps.find(x => x.k === Z.per), R = repComite(S, p), I = X.inf.comite[p.k] || {};
      cuerpo = `<section class="aud-card"><div class="aud-in-lcab"><h3>Reporte al comité</h3><div class="aud-in-acc">${bt('Escribir y guardar en PDF', `data-ii-com="${p.k}"`, 'Abre el reporte del trimestre para agregar comentarios y guardarlo en PDF', 'm-btn-primario', e2 ? '' : 'disabled')}${bt('Ver el tablero', 'data-aud-ir="aud-comite"', 'Abre el Tablero del comité con el mapa de riesgos y las cifras del periodo')}</div></div><div class="erp-chips" role="group" aria-label="Trimestre">${Ps.map(x => `<button type="button" class="m-chip" data-ii-per="${x.k}" aria-pressed="${x.k === Z.per}" title="${esc(x.n)}">${x.k.slice(5)}${X.inf.comite[x.k] && X.inf.comite[x.k].papel ? ' ✓' : ''}</button>`).join('')}</div>
        <div class="aud-kpis">${[['Cobertura del plan', R.cob.plan ? R.cob.pct + ' %' : '—', `${R.cob.hecho} de ${R.cob.plan} revisiones`], ['Visitas', `${R.hechas} de ${R.vis}`, 'hechas en el trimestre'], ['Hallazgos nuevos', R.H.length, niv3(R.niv)], ['Acciones vencidas', R.venc.length, `${pl(R.impl, 'implementada', 'implementadas')} en el trimestre`]].map(([l, v, s]) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b>${v}</b><small>${s}</small></div>`).join('')}</div>
        <p class="m-texto-suave">${I.papel ? 'Guardado en PDF: ' + esc(I.papel.nombre || '') + '.' : 'Todavía no se guarda en PDF.'}</p></section>`;
    } else {
      const R = repAnual(S), I = X.inf.anual;
      cuerpo = `<section class="aud-card"><div class="aud-in-lcab"><h3>Informe anual ${esc(anio)}</h3><div class="aud-in-acc">${bt('Escribir y guardar en PDF', 'data-ii-anual', 'Abre el informe del año para escribir la conclusión y guardarlo en PDF', 'm-btn-primario', e2 ? '' : 'disabled')}</div></div>
        <div class="aud-kpis">${[['Cobertura del plan', R.cob.plan ? R.cob.pct + ' %' : '—', `${R.cob.hecho} de ${R.cob.plan} revisiones`], ['Hallazgos', R.H.length, niv3(R.niv)], ['Implementación', R.AC.length ? Math.round(R.impl * 100 / R.AC.length) + ' %' : '—', `${R.impl} de ${pl(R.AC.length, 'acción', 'acciones')}`], ['Riesgos abiertos', R.altosAb.length, 'Hallazgos altos con acciones abiertas']].map(([l, v, s]) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b>${v}</b><small>${s}</small></div>`).join('')}</div>
        <p class="m-texto-suave">${I.papel ? 'Guardado en PDF: ' + esc(I.papel.nombre || '') + '.' : 'Todavía no se guarda en PDF.'}</p></section>`;
    }
    cn.innerHTML = A.encabezado('AuditOS', TIT['aud-iinf']) + `<div class="aud-app aud-in aud-ih">${cab}<section class="aud-card">${tabs}<p class="m-texto-suave aud-ih-tabtx">${Z.tabI === 'area' ? 'Objetivo, alcance, resultados, conclusión, hallazgos y plan de acción de cada área.' : Z.tabI === 'comite' ? 'Avance del plan, hallazgos por riesgo, acciones vencidas e indicadores del trimestre.' : 'Cobertura del plan, hallazgos, implementación y riesgos que quedan abiertos.'}</p></section>${cuerpo}${e2 ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
  }
  function repComite(S, p) {
    const VV = ((IN().I(S).vis || {}).v || []).filter(v => v.f >= p.desde && v.f <= p.hasta && v.estado !== 'cancelada'), H = vivos(S).filter(h => hf(h) && hf(h) >= p.desde && hf(h) <= p.hasta), AC = todasAcc(S).filter(z => !z.c.q);
    const niv = { Alto: 0, Medio: 0, Bajo: 0 }; H.forEach(h => { const n = nivel(h); if (niv[n] !== undefined) niv[n]++; });
    return { vis: VV.length, hechas: VV.filter(v => v.estado === 'hecha').length, H, niv, cob: cobertura(S, p.m1, p.m2), venc: AC.filter(z => vencida(z.c)), impl: AC.filter(z => z.c.estado === 'implementado' && z.c.impl && z.c.impl >= p.desde && z.c.impl <= p.hasta).length, altos: vivos(S).filter(h => nivel(h) === 'Alto' && (h.acc || []).some(c => !c.q && abierta(c))) };
  }
  function repAnual(S) {
    const H = vivos(S), AC = todasAcc(S).filter(z => !z.c.q), niv = { Alto: 0, Medio: 0, Bajo: 0 }; H.forEach(h => { const n = nivel(h); if (niv[n] !== undefined) niv[n]++; });
    return { H, AC, niv, cob: cobertura(S, 1, 12), impl: AC.filter(z => z.c.estado === 'implementado').length, altosAb: H.filter(h => nivel(h) === 'Alto' && (h.acc || []).some(c => !c.q && abierta(c))), venc: AC.filter(z => vencida(z.c)) };
  }

  const tablaHal = (S, H) => H.length ? H.map(h => `<h2>${esc(h.n)}. ${esc(h.titulo)} · riesgo ${esc((nivel(h) || 'sin clasificar').toLowerCase())}</h2><table><tbody>${[['Área', nomA(S, h)], ['Condición', h.cond], ['Criterio', h.crit], ['Causa', h.causa], ['Efecto', h.efecto], ['Recomendación', h.recom], ['Política sugerida', h.pol && h.polT ? h.polT + ' (biblioteca de la firma)' : '']].filter(r => String(r[1] || '').trim()).map(([k, v]) => `<tr><td class="aud-ih-k">${k}</td><td>${nl(v)}</td></tr>`).join('')}</tbody></table>${(h.acc || []).filter(c => !c.q).length ? `<table><thead><tr><th>Plan de acción</th><th>Responsable</th><th>Fecha</th><th>Estado</th></tr></thead><tbody>${h.acc.filter(c => !c.q).map(c => `<tr${vencida(c) ? ' class="sel"' : ''}><td>${nl(c.accion)}</td><td>${esc(c.resp || '')}${c.cargo ? ', ' + esc(c.cargo) : ''}</td><td>${esc(fdl(c.fecha))}</td><td>${esc(estTxt(c))}</td></tr>`).join('')}</tbody></table>` : '<p><i>Sin plan de acción.</i></p>'}`).join('') : '<p>No hay hallazgos.</p>';
  const doc = (tit, sub, cuerpo, fir) => `<div class="m-doc aud-mt-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>${tit}</h1><p>${sub}</p></div></header>${cuerpo}<div class="aud-mt-dfi aud-vi-dfi">${fir.map(([t, n]) => `<div><small>${esc(t)}</small><b>${esc(n || ' ')}</b></div>`).join('')}</div><p class="aud-mt-pie">Auditores & Consultores MONTERROSO · M ONE Assurance</p></div>`;
  const nomResp = () => { const em = quienAvisa(Z.a, Z.S), m = (Z.a.miembros || []).find(x => String(x.email || '').toLowerCase() === em); return m ? (m.nombre || m.email) : ''; };

  function htmlArea(x, I) {
    const S = Z.S, a = Z.a, anio = anioPlan(), D = datosArea(S, x.id, anio + '-01-01', anio + '-12-31'), c = CONC.find(z => z[0] === (I.concl || concSug(D.H))) || CONC[0];
    const res = I.res || `Se hicieron ${D.hechas.length} de ${D.V.length} visitas al área${D.hechas.length ? ` (${D.hechas.map(v => fdl(v.f)).join(', ')})` : ''}, con su checklist y pruebas rápidas. ${D.H.length === 1 ? 'Se registró 1 hallazgo' : `Se registraron ${D.H.length} hallazgos`}.`;
    return doc('INFORME DE AUDITORÍA INTERNA · M ONE ASSURANCE', `${esc(a.entidad)} · ${esc(x.n)} · ${esc(anio)} · emitido el ${esc(fLarga(I.fecha || hoy()))}`,
      `<h2>Objetivo</h2><p>${nl(I.obj || objDef(x))}</p><h2>Alcance</h2><p>${nl(I.alc || alcDef(x, D))}</p><h2>Criterios</h2><p>${nl(I.crit || 'Políticas y procedimientos de la entidad, leyes aplicables y el marco de control interno COSO 2013.')}</p><h2>Resultados</h2><p>${nl(res)}</p><h2>Conclusión: ${esc(c[1])}</h2><p>${nl(I.concTxt || concTxt(c[0]))}</p><h2>Hallazgos y plan de acción</h2>${tablaHal(S, D.H)}`,
      [['Elaboró · M ONE Assurance', I.firma || nomResp()], ['Recibió · ' + (I.recCargo || 'la entidad'), I.rec || '']]);
  }
  const objDef = x => `Evaluar si los controles de ${x.n.toLowerCase()} están bien diseñados y funcionan, y si se cumplen las políticas de la entidad y las leyes aplicables.`;
  const alcDef = (x, D) => `Operaciones de ${x.n.toLowerCase()} del año ${anioPlan()}, revisadas en ${D.hechas.length} ${D.hechas.length === 1 ? 'visita' : 'visitas'}: entrevistas, checklist del área, inspección y pruebas rápidas.`;
  const concTxt = k => k === 'sat' ? 'Los controles del área están bien diseñados y funcionan; no se encontraron excepciones importantes.' : k === 'mej' ? 'Los controles del área funcionan en general, pero hay debilidades que deben corregirse según el plan de acción.' : k === 'ins' ? 'Los controles del área no son suficientes: hay riesgos altos que deben atenderse de inmediato según el plan de acción.' : '';
  function htmlComite(p, I) {
    const S = Z.S, a = Z.a, R = repComite(S, p);
    return doc('REPORTE AL COMITÉ DE AUDITORÍA · M ONE ASSURANCE', `${esc(a.entidad)} · ${esc(p.n)} · ${esc(fLarga(I.fecha || hoy()))}`,
      `<h2>Resumen</h2><p>${nl(I.res || `En el trimestre se hicieron ${R.hechas} de ${R.vis} visitas y se cubrió el ${R.cob.pct} % del plan (${R.cob.hecho} de ${R.cob.plan} revisiones). Hubo ${pl(R.H.length, 'hallazgo nuevo', 'hallazgos nuevos')} y ${pl(R.venc.length, 'acción vencida', 'acciones vencidas')}.`)}</p>
      <h2>Indicadores</h2><table><tbody>${[['Cobertura del plan', `${R.cob.pct} % (${R.cob.hecho} de ${R.cob.plan})`], ['Visitas hechas', `${R.hechas} de ${R.vis}`], ['Hallazgos nuevos', `${R.H.length}: ${niv3(R.niv)}`], ['Acciones implementadas en el trimestre', R.impl], ['Acciones vencidas', R.venc.length]].map(([k, v]) => `<tr><td class="aud-ih-k">${k}</td><td>${esc(String(v))}</td></tr>`).join('')}</tbody></table>
      <h2>Hallazgos de riesgo alto con acciones abiertas</h2>${R.altos.length ? `<table><thead><tr><th>Hallazgo</th><th>Área</th><th>Acciones abiertas</th></tr></thead><tbody>${R.altos.map(h => `<tr><td>${esc(h.n)}. ${esc(h.titulo)}</td><td>${esc(nomA(S, h))}</td><td>${h.acc.filter(c => !c.q && abierta(c)).map(c => esc(c.accion) + ' (' + esc(fdl(c.fecha) || 'sin fecha') + ')').join('<br>')}</td></tr>`).join('')}</tbody></table>` : '<p>Ninguno.</p>'}
      <h2>Acciones vencidas</h2>${R.venc.length ? `<table><thead><tr><th>Hallazgo</th><th>Acción</th><th>Responsable</th><th>Venció</th></tr></thead><tbody>${R.venc.map(({ h, c }) => `<tr class="sel"><td>${esc(h.n)}. ${esc(h.titulo)}</td><td>${esc(c.accion)}</td><td>${esc(c.resp || '')}</td><td>${esc(fdl(c.fecha))}</td></tr>`).join('')}</tbody></table>` : '<p>Ninguna.</p>'}
      <h2>Hallazgos nuevos del trimestre</h2>${R.H.length ? `<table><thead><tr><th>Hallazgo</th><th>Área</th><th>Riesgo</th></tr></thead><tbody>${R.H.map(h => `<tr><td>${esc(h.n)}. ${esc(h.titulo)}</td><td>${esc(nomA(S, h))}</td><td>${esc(nivel(h) || '—')}</td></tr>`).join('')}</tbody></table>` : '<p>Ninguno.</p>'}${I.nota ? `<h2>Comentarios</h2><p>${nl(I.nota)}</p>` : ''}`,
      [['M ONE Assurance', I.firma || nomResp()], ['Comité de auditoría', I.rec || '']]);
  }
  function htmlAnual(I) {
    const S = Z.S, a = Z.a, R = repAnual(S), anio = anioPlan(), porA = {};
    R.H.forEach(h => { const k = nomA(S, h); porA[k] = porA[k] || { Alto: 0, Medio: 0, Bajo: 0, n: 0 }; porA[k].n++; const n = nivel(h); if (porA[k][n] !== undefined) porA[k][n]++; });
    return doc('INFORME ANUAL DE AUDITORÍA INTERNA · M ONE ASSURANCE', `${esc(a.entidad)} · año ${esc(anio)} · ${esc(fLarga(I.fecha || hoy()))}`,
      `<h2>Resumen del año</h2><p>${nl(I.res || `Se cubrió el ${R.cob.pct} % del plan anual (${R.cob.hecho} de ${R.cob.plan} revisiones). ${R.H.length === 1 ? 'Se registró 1 hallazgo' : `Se registraron ${R.H.length} hallazgos`} y se implementaron ${R.impl} de ${pl(R.AC.length, 'acción', 'acciones')} del plan.`)}</p>
      <h2>Cobertura del plan</h2><table><thead><tr><th>Área</th><th class="n">Revisiones planeadas</th><th class="n">Hechas</th></tr></thead><tbody>${IN().vivos(S).filter(x => IN().enAlc(S, x)).map(x => { const m = ((IN().I(S).plan.it[x.id] || {}).m || []), VV = ((IN().I(S).vis || {}).v || []).filter(v => v.estado === 'hecha' && (v.areas || []).includes(x.id)), h = m.filter(k => VV.some(v => +v.f.slice(5, 7) === k)).length; return m.length ? `<tr><td>${esc(x.n)}</td><td class="n">${m.length}</td><td class="n">${h}</td></tr>` : ''; }).join('')}</tbody></table>
      <h2>Hallazgos por área</h2>${Object.keys(porA).length ? `<table><thead><tr><th>Área</th><th class="n">Altos</th><th class="n">Medios</th><th class="n">Bajos</th><th class="n">Total</th></tr></thead><tbody>${Object.entries(porA).map(([k, v]) => `<tr><td>${esc(k)}</td><td class="n">${v.Alto}</td><td class="n">${v.Medio}</td><td class="n">${v.Bajo}</td><td class="n">${v.n}</td></tr>`).join('')}</tbody></table>` : '<p>No hay hallazgos.</p>'}
      <h2>Implementación del plan de acción</h2><table><tbody>${[['Acciones en el plan', R.AC.length], ['Implementadas', R.impl], ['Abiertas', R.AC.filter(z => abierta(z.c)).length], ['Vencidas', R.venc.length], ['Riesgo aceptado', R.AC.filter(z => z.c.estado === 'aceptado').length]].map(([k, v]) => `<tr><td class="aud-ih-k">${k}</td><td>${v}</td></tr>`).join('')}</tbody></table>
      <h2>Riesgos que quedan abiertos</h2>${R.altosAb.length ? `<table><tbody>${R.altosAb.map(h => `<tr class="sel"><td>${esc(h.n)}. ${esc(h.titulo)}</td><td>${esc(nomA(S, h))}</td></tr>`).join('')}</tbody></table>` : '<p>No quedan hallazgos de riesgo alto abiertos.</p>'}
      <h2>Conclusión</h2><p>${nl(I.concTxt || (R.altosAb.length ? 'Quedan riesgos altos abiertos que la administración debe atender con prioridad.' : 'El control interno de la entidad funciona en lo general; las acciones pendientes se siguen en el plan de acción.'))}</p>${I.nota ? `<h2>Recomendaciones</h2><p>${nl(I.nota)}</p>` : ''}`,
      [['M ONE Assurance', I.firma || nomResp()], ['Junta Directiva o comité', I.rec || '']]);
  }

  function hojaInf(cn, tipo, key) {
    const S = Z.S, X = HI(S), e2 = ed(), dis = e2 ? '' : 'disabled', x = tipo === 'area' ? areaDe(S, key) : null, p = tipo === 'comite' ? PER().find(z => z.k === key) : null;
    const base = tipo === 'area' ? (X.inf.area[key] || {}) : tipo === 'comite' ? (X.inf.comite[key] || {}) : X.inf.anual, d = clon(base);
    const anio = anioPlan(), D = x ? datosArea(S, x.id, anio + '-01-01', anio + '-12-31') : null;
    const ta = (k, lab, ph, r, def) => { if (d[k] == null && def) d[k] = def; return `<label class="erp-campo aud-cn-ancho"><span>${lab}</span><textarea rows="${r || 3}" data-hi="${k}" placeholder="${esc(ph || '')}" ${dis}>${esc(d[k] || '')}</textarea></label>`; };
    const tit = tipo === 'area' ? 'Informe · ' + x.n : tipo === 'comite' ? 'Reporte al comité · ' + p.n : 'Informe anual ' + anio;
    const body = tipo === 'area' ? `${ta('obj', 'Objetivo', '', 3, objDef(x))}${ta('alc', 'Alcance', '', 3, alcDef(x, D))}${ta('crit', 'Criterios', '', 2, 'Políticas y procedimientos de la entidad, leyes aplicables y el marco de control interno COSO 2013.')}${ta('res', 'Resultados', 'Si lo dejas vacío, el PDF lleva el resumen de visitas y hallazgos.')}
        <label class="erp-campo"><span>Conclusión</span><select data-hi="concl" ${dis}>${CONC.map(([k, n]) => `<option value="${k}" ${(d.concl || '') === k ? 'selected' : ''}>${n}${k && k === concSug(D.H) ? ' (sugerida)' : ''}</option>`).join('')}</select></label>${ta('concTxt', 'Texto de la conclusión', concTxt(d.concl || concSug(D.H)), 2)}
        <p class="m-texto-suave">Lleva ${D.H.length} ${D.H.length === 1 ? 'hallazgo' : 'hallazgos'} del área con su plan de acción.</p>`
      : tipo === 'comite' ? `${ta('res', 'Resumen', 'Si lo dejas vacío, el PDF lleva el resumen con los indicadores del trimestre.')}${ta('nota', 'Comentarios para el comité', 'Lo que quieras destacar, pedir o recomendar')}`
      : `${ta('res', 'Resumen del año', 'Si lo dejas vacío, el PDF lleva el resumen con la cobertura y la implementación.')}${ta('concTxt', 'Conclusión', 'Si la dejas vacía, se sugiere según los riesgos que quedan abiertos.')}${ta('nota', 'Recomendaciones', 'Para el próximo año')}`;
    const f = A.abrirHoja(tit, `<div class="erp-hoja-cuerpo aud-vi-hoja">${body}<div class="erp-campos-2"><label class="erp-campo"><span>Fecha del informe</span><input type="date" data-hi="fecha" value="${esc(d.fecha || hoy())}" ${dis}></label><label class="erp-campo"><span>Firma por M ONE Assurance</span><input data-hi="firma" value="${esc(d.firma || nomResp())}" ${dis}></label><label class="erp-campo"><span>${tipo === 'area' ? 'Recibió (nombre)' : tipo === 'comite' ? 'Por el comité (nombre)' : 'Por la Junta o comité (nombre)'}</span><input data-hi="rec" value="${esc(d.rec || '')}" ${dis}></label>${tipo === 'area' ? `<label class="erp-campo"><span>Puesto de quien recibe</span><input data-hi="recCargo" value="${esc(d.recCargo || '')}" ${dis}></label>` : ''}</div>${d.papel ? `<p class="m-texto-suave">Ya se guardó en PDF: ${esc(d.papel.nombre || '')}. Si lo guardas otra vez, se pregunta si reemplazar.</p>` : ''}</div>`,
      e2 ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-hi-ok title="Guarda lo escrito sin armar el PDF">Guardar</button><button type="button" class="m-btn m-btn-primario m-btn-sm" data-hi-pdf title="Guarda y arma el PDF en la carpeta de la auditoría">Guardar en PDF</button>' : '');
    f.addEventListener('input', e => { const ds = e.target.dataset; if (ds.hi) d[ds.hi] = e.target.value; });
    const fin = async (b, pdf) => {
      if (b.disabled) return; b.disabled = true;
      const dest = tipo === 'area' ? (X.inf.area[key] = X.inf.area[key] || {}) : tipo === 'comite' ? (X.inf.comite[key] = X.inf.comite[key] || {}) : X.inf.anual, ant = clon(dest);
      Object.assign(dest, d, { en: new Date().toISOString(), por: A.iniciales() });
      if (!(await enCola())) { Object.keys(dest).forEach(k => delete dest[k]); Object.assign(dest, ant); b.disabled = false; return; }
      if (pdf) await guardarPdf(dest, tipo === 'area' ? htmlArea(x, dest) : tipo === 'comite' ? htmlComite(p, dest) : htmlAnual(dest), tipo === 'area' ? `Informe auditoria interna ${x.n}` : tipo === 'comite' ? `Reporte al comite ${p.k.slice(5)}` : 'Informe anual auditoria interna');
      f.remove(); quieto(cn, () => dibujar(cn));
    };
    const ok = f.querySelector('[data-hi-ok]'); if (ok) ok.addEventListener('click', ev => fin(ev.currentTarget, false));
    const pd = f.querySelector('[data-hi-pdf]'); if (pd) pd.addEventListener('click', ev => fin(ev.currentTarget, true));
  }
  async function guardarPdf(dest, html, base) {
    const a = Z.a; if (!a.carpeta && !A.DEMO) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    try { const d = new Date(), limpio = String(base).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w ]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60), nombre = `${limpio} ${VS().corto(a)} ${MC[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.pdf`;
      const file = new File([await VS().aPdf(html)], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); dest.papel = { nombre, en: new Date().toISOString(), por: A.iniciales() }; await enCola(); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return; }
      const sub = a.carpeta.v === 2 ? '05 Informes y entregables/05.4 Carta a la gerencia' : 'Informe final', r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
      dest.papel = Object.assign({}, r, { en: new Date().toISOString(), por: A.iniciales() });
      if (await enCola()) A.aviso('Guardado en ' + (sub === 'Informe final' ? 'Informe final' : '05.4') + ': ' + r.nombre, 8000);
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
  }

  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-ih'); if (!raiz) return;
    raiz.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return; const ds = b.dataset, S = Z.S, X = HI(S);
      if ('ihIrpos' in ds) { const el = cn.querySelector('#aud-ih-pos'); if (el) el.scrollIntoView({ block: 'start' }); return; }
      if ('ihNuevo' in ds) { hojaHal(cn, { id: nid('h'), titulo: '', aid: '', imp: 3, prob: 3, fecha: hoy(), acc: [] }, true); return; }
      if (ds.ihSt) { Z.st = ds.ihSt; quieto(cn, () => dibujar(cn)); return; }
      if (ds.ihF) { Z.f = ds.ihF; quieto(cn, () => dibujar(cn)); return; }
      if (ds.ihEd) { const h = X.hal.find(x => x.id === ds.ihEd); if (h) hojaHal(cn, h, false); return; }
      if (ds.ihSug) { const p = posPend(S).find(x => x.k === ds.ihSug); if (p) hojaHal(cn, Object.assign({ id: nid('h'), acc: [] }, deSug(S, p)), true); return; }
      if (ds.ihDesc) { const k = ds.ihDesc, hazlo = async m => { X.halSug[k] = { e: 'descartado', motivo: m || '', en: new Date().toISOString(), por: A.iniciales() }; if (!(await enCola())) { delete X.halSug[k]; return false; } quieto(cn, () => dibujar(cn)); }; hojaMot('¿Descartar este punto?', 'No se vuelve hallazgo.', 'No se borra: queda en «Descartados» y con «Regresarlo» vuelve a «Por revisar».', 'Descartar', hazlo); return; }
      if (ds.ihReg) { const k = ds.ihReg, ant = X.halSug[k]; delete X.halSug[k]; enCola().then(ok => { if (ok) quieto(cn, () => dibujar(cn)); else X.halSug[k] = ant; }); return; }
      if (ds.ihMeter) { const h = X.hal.find(x => x.id === ds.ihMeter); if (!h) return; const q = h.q; delete h.q; enCola().then(async ok => { if (!ok) { h.q = q; return; } const r = await avisarAcc(Z.a, S, (h.acc || []).map(c => ({ h, c }))); if (r.n) await enCola(); quieto(cn, () => dibujar(cn)); }); return; }
      if (ds.iiTab) { Z.tabI = ds.iiTab; quieto(cn, () => dibujar(cn)); return; }
      if (ds.iiPer) { Z.per = ds.iiPer; quieto(cn, () => dibujar(cn)); return; }
      if (ds.iiArea) { hojaInf(cn, 'area', ds.iiArea); return; }
      if (ds.iiCom) { hojaInf(cn, 'comite', ds.iiCom); return; }
      if ('iiAnual' in ds) hojaInf(cn, 'anual', '');
    });
    raiz.addEventListener('input', e => {
      if (e.target.matches('[data-ih-q]')) { Z.q = e.target.value; const box = cn.querySelector('[data-ih-lista]'); if (!box) return; const V = vivos(Z.S), Q = HI(Z.S).hal.filter(h => h.q), F = { todos: V, Alto: V.filter(h => nivel(h) === 'Alto'), Medio: V.filter(h => nivel(h) === 'Medio'), Bajo: V.filter(h => nivel(h) === 'Bajo'), venc: V.filter(h => (h.acc || []).some(vencida)), q: Q }; quieto(cn, () => { box.innerHTML = htmlLista(F[Z.f] || V); }); }
      if (e.target.matches('[data-ii-q]')) { const q = nrm(e.target.value); cn.querySelectorAll('[data-ii-lista] .aud-in-fila').forEach(r => { r.hidden = !!q && !nrm(r.textContent).includes(q); }); }
    });
  }

  function estado(S) { const X = HI(S), V = vivos(S), AC = todasAcc(S).filter(z => !z.c.q); return { hallazgos: V.length > 0, validados: V.length > 0 && V.every(h => h.val), clasificados: V.length > 0 && V.every(h => nivel(h)), informe: Object.values(X.inf.area).some(i => i && i.papel), plan: V.length > 0 && V.every(h => (h.acc || []).some(c => !c.q && c.resp && c.fecha)), comite: Object.values(X.inf.comite).some(i => i && i.papel), seguimiento: AC.some(z => (z.c.seg || []).length) }; }
  function iniciar(api) { A = api; }
  const MOD = { iniciar, pintar };
  window.MonterrosoAudVistas = window.MonterrosoAudVistas || {};
  window.MonterrosoAudVistas['aud-ihal'] = MOD;
  window.MonterrosoAudVistas['aud-iinf'] = MOD;
  function abrirSug(k) { Z.sugPend = k; A.ir('aud-ihal'); }
  return { iniciar, pintar, estado, segDeVisita, aplicarSeg, avisarAcc, abrirSug, _Z: Z };
})();
