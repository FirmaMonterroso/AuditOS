window.MonterrosoAudEnc = (() => {
  let A = null, RUTA = null;
  const Z = { auds: [], leido: false, activa: null, cli: null, activaBase: undefined, estado: null, estadoBase: undefined, lista: { q: '', f: 'activas' }, ruta: { abiertas: null }, mod: 'e', cfg: false, slot: {}, cliOtro: null };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const M = () => window.MonterrosoAuditos, SV = () => window.MonterrosoAudServ;
  const pedir = (op, x) => M().pedir(op, x);
  const ENFOQUES = [['externa', 'Auditoría externa (firma independiente)'], ['interna', 'M ONE Assurance (auditoría interna)']];
  const TIPOS_ENC = [['financiera', 'Auditoría financiera (estados financieros)'], ['ti', 'Auditoría de TI (tecnología de información)'], ['fiscal', 'Auditoría fiscal (tributaria)'], ['revision', 'Revisión limitada de estados financieros'], ['convenidos', 'Procedimientos convenidos']];
  const NORMAS = [['nia700', 'Propósito general (NIA 700): NIIF para las PYMES o NIIF completas'], ['nia800', 'Fines específicos (NIA 800): base fiscal, contractual o de la Contraloría']];
  const MARCOS = [['NIIF para las PYMES', 'NIIF para las PYMES'], ['NIIF completas', 'NIIF completas'], ['Con fines específicos', 'Con fines específicos']];
  const MODALIDADES = [['duo', 'Auditor + auxiliar (lo normal)'], ['individual', 'Solo yo (un auditor)'], ['equipo', 'Equipo (3 o más)']];
  const ORIGENES = [['erp', 'Contabilidad del ERP tal cual (solo ver)'], ['rehacer', 'Rehacerla aquí, aparte, y compararla'], ['cliente', 'Lo que entrega el cliente (Excel o PDF)']];
  const ORIG_TXT = { erp: 'contabilidad del ERP tal cual (solo ver)', rehacer: 'rehecha aquí, aparte de la del ERP, y comparada', cliente: 'lo que entrega el cliente' };
  const QA = () => window.MonterrosoAudQuien;
  const ROLES = [['principal', 'Auditor principal (firma)'], ['encargado', 'Encargado'], ['auxiliar', 'Auxiliar'], ['lector', 'Solo ver']];
  const VISTA = { universo: 'aud-universo', planint: 'aud-planint', ihal: 'aud-ihal', iinf: 'aud-iinf', equipo: 'aud-equipo', biblioteca: 'aud-bibcli', redaccion: 'aud-opinion', docs: 'aud-docinicio', materialidad: 'aud-materialidad', plazos: 'aud-plazos', programa: 'aud-programa', ci: 'aud-ci', bg: 'aud-bg', ajustes: 'aud-ajustes', hallazgos: 'aud-hallazgos', verificador: 'aud-verificador', diferencias: 'aud-diferencias', log: 'aud-log', mesa: 'aud-mesa' };
  const MODELO = { prop: 'aud-propuestas', cont: 'aud-legal', req: 'aud-legal' };
  const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = { carpeta: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>', ruta: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/>' };

  async function ruta() { if (RUTA) return RUTA; RUTA = await fetch('/app/auditos-datos/ruta.json').then(r => r.json()); return RUTA; }
  const yo = () => String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
  const miRol = a => { const m = (a.miembros || []).find(x => String(x.email || '').toLowerCase() === yo()); return m ? m.rol : (M().jefe() ? 'principal' : null); };
  const vencida = a => !!(a && a.cierre && a.cierre.limite && a.cierre.limite < A.hoyISO() && !a.cierre.reabierta);
  const MES3 = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const txtMes = m => /^\d{4}-\d{2}/.test(String(m || '')) ? MES3[+String(m).slice(5, 7) - 1] + ' ' + String(m).slice(0, 4) : String(m || '');
  const txtFecha = f => /^\d{4}-\d{2}-\d{2}/.test(String(f || '')) ? +String(f).slice(8, 10) + ' ' + txtMes(f) : String(f || '');
  const esCont = a => !!(a && a.enfoque === 'interna' && a.inicio);
  const etiqAno = a => esCont(a) ? 'Desde ' + txtMes(a.inicio) + (a.fin ? ' · terminó ' + txtFecha(a.fin.fecha) : '') : 'Ejercicio ' + a.anio;
  const anioAct = (a, S) => { const X = (S && S.int) || {}; return String(X.anio || (X.plan && X.plan.anio) || a.anio); };
  const aniosEnc = (a, S) => { const l = Object.keys(((S && S.int) || {}).hist || {}).concat(anioAct(a, S)); if (esCont(a)) { const y1 = Math.max(+anioAct(a, S), +String(a.fin ? a.fin.fecha : A.hoyISO()).slice(0, 4)); for (let y = +a.inicio.slice(0, 4); y <= y1; y++) l.push(String(y)); } return [...new Set(l)].sort(); };
  function cambiarAnio(a, S, y) {
    y = String(y); const X = S.int = S.int || {}, cur = anioAct(a, S); if (cur === y) return false;
    X.hist = X.hist || {}; X.hist[cur] = { plan: X.plan || {}, vis: X.vis || {}, inf: X.inf || {} };
    const h = X.hist[y] || {}; X.plan = h.plan || { it: {} }; X.plan.it = X.plan.it || {}; X.plan.anio = +y; X.vis = h.vis || {}; X.inf = h.inf || {}; delete X.hist[y]; X.anio = y; return true;
  }
  const puedeEditar = a => !!a && a.estado !== 'archivada' && !vencida(a) && miRol(a) && miRol(a) !== 'lector';
  const nombreTipo = a => a.apoyo ? 'Apoyo a auditor externo' : a.enfoque === 'interna' ? 'M ONE Assurance' : ((TIPOS_ENC.find(x => x[0] === a.tipo) || [, 'Auditoría'])[1]);

  const modoAct = () => A && A.S && A.S.modo === 'assurance' ? 'i' : A && A.S && A.S.modo === 'auditos' ? 'e' : null;
  function sincMod(m) {
    m = m || modoAct(); if (!m || m === Z.mod) return;
    Z.slot[Z.mod] = { activa: Z.activa, cli: Z.cli, activaBase: Z.activaBase, estado: Z.estado, estadoBase: Z.estadoBase, car: Z.car, cfg: Z.cfg };
    const s = Z.slot[m], otro = Z.cli; Z.mod = m;
    Object.assign(Z, s || { activa: null, cli: null, activaBase: undefined, estado: null, estadoBase: undefined, car: null, cfg: false }); Z.cliOtro = s ? null : otro;
  }
  const enMod = a => !!a && (a.enfoque === 'interna') === (Z.mod === 'i') && !(QA() && QA().oculta(a));
  const claveAct = () => (Z.mod === 'i' ? 'activa-i:' : 'activa:') + yo();
  const esAssur = () => Z.mod === 'i';
  async function leer(fresco) {
    sincMod();
    if (Z.leido && !fresco && Z.cfg) return Z.auds;
    if (!Z.leido || fresco) { Z.auds = ((await pedir('leer', { tabla: 'aud_auditorias' })).data || []).sort((a, b) => String(b.anio || '').localeCompare(String(a.anio || '')) || String(a.entidad || '').localeCompare(String(b.entidad || ''))); Z.leido = true; }
    if (!Z.cfg) { Z.cfg = true; if (!Z.activa && !Z.cli) { try { const l = (await pedir('leer', { tabla: 'aud_config', cliente_id: 'firma' })).data || []; const f = l.find(r => r.clave === claveAct()); Z.activaBase = f ? f.actualizado_en : undefined; Z.activa = f && f.valor ? f.valor.id || null : null; Z.cli = f && f.valor && f.valor.cli ? String(f.valor.cli) : null; } catch (x) { Z.activa = null; } } }
    if (Z.activa && !Z.auds.some(a => a.id === Z.activa && enMod(a))) Z.activa = null;
    if (!Z.activa && !Z.cli && Z.cliOtro) { const l = audsDe(Z.cliOtro); if (l.length) { Z.cli = String(Z.cliOtro); Z.activa = l[0].id; } Z.cliOtro = null; }
    { const a = activa(); if (a) Z.cli = String(a.cliente_id); }
    return Z.auds;
  }
  async function ponerActiva(id, cli) {
    const a = id ? Z.auds.find(x => x.id === id) : null;
    sincMod(a ? (a.enfoque === 'interna' ? 'i' : 'e') : null); Z.cfg = true;
    Z.activa = id; Z.cli = a ? String(a.cliente_id) : cli !== undefined ? (cli ? String(cli) : null) : Z.cli; Z.estado = null; Z.estadoBase = undefined; Z.car = null;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_config', fila: { cliente_id: 'firma', clave: claveAct(), valor: { id, cli: Z.cli } } }, Z.activaBase !== undefined ? { base: Z.activaBase } : {})); Z.activaBase = r.data.actualizado_en; }
    catch (x) { Z.activaBase = undefined; }
  }
  const activa = () => { sincMod(); return Z.auds.find(a => a.id === Z.activa && enMod(a)) || null; };
  const cliente = () => { sincMod(); return Z.cli ? A.cliDe(Z.cli) || null : null; };
  const irMod = (a, v) => M().abrirModulo(a && a.enfoque === 'interna' ? 'assurance' : 'auditos', v || 'aud-inicio');
  const audsDe = cid => Z.auds.filter(a => enMod(a) && String(a.cliente_id) === String(cid)).sort((x, y) => (x.estado === 'archivada') - (y.estado === 'archivada') || String(y.anio || '').localeCompare(String(x.anio || '')));
  async function ponerCliente(cid) { const l = audsDe(cid); await ponerActiva(l.length ? l[0].id : null, cid); }
  async function estadoDe(a) {
    if (Z.estado && Z.estado.auditoria_id === a.id) return Z.estado;
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    Z.estado = l[0] || { cliente_id: a.cliente_id, auditoria_id: a.id, S: { encargo: {}, ruta: {} } };
    Z.estado.S = Z.estado.S || {}; Z.estado.S.ruta = Z.estado.S.ruta || {};
    Z.estadoBase = l[0] ? l[0].actualizado_en : undefined; return Z.estado;
  }
  async function guardarEstado(a) {
    const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.estado.S } }, Z.estadoBase !== undefined ? { base: Z.estadoBase } : {}));
    Z.estadoBase = r.data.actualizado_en; Object.assign(Z.estado, { id: r.data.id, actualizado_en: r.data.actualizado_en, actualizado_por: r.data.actualizado_por }); return r.data;
  }
  async function guardarAud(a, base) {
    const r = await pedir('guardar', Object.assign({ tabla: 'aud_auditorias', fila: a }, base !== undefined ? { base } : {}));
    const i = Z.auds.findIndex(x => x.id === r.data.id); if (i >= 0) Z.auds[i] = r.data; else Z.auds.unshift(r.data);
    return r.data;
  }
  const corto = c => { const s = (c && (c.nombre_simplificado || A.nombreCli(c))) || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); const b = (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); return b.charAt(0).toUpperCase() + b.slice(1); };
  const regAuditorias = () => (A.S.regimenes || []).find(r => /auditor/i.test(String(r.nombre || '')));

  const EXP = [['00', 'Pre-encargo y gestión comercial', '00 Pre-encargo y gestion comercial', 'Primera reunión, debida diligencia, independencia, propuesta y contrato'], ['01', 'Archivo permanente', null, ''], ['02', 'Planificación', '02 Planificacion', 'Entidad, materialidad, riesgos, plan, horas y requerimientos'], ['03', 'Ejecución y papeles de trabajo', '03 Ejecucion y papeles de trabajo', 'Centralizadora, activo (A–F), pasivo (AA–DD), patrimonio (EE), resultados (10–30) y confirmaciones'], ['04', 'Revisión y conclusión', '04 Revision y conclusion', 'Ajustes, analítica final, hechos posteriores, carta de representación y memorando'], ['05', 'Informes y entregables', '05 Informes y entregables', 'Borradores, dictamen firmado, estados auditados y carta a la gerencia'], ['06', 'Administración y cierre', '06 Administracion y cierre', 'Correspondencia, tiempos y facturación, constancia de entrega y archivo final']];
  const nombrePerm = c => ((A.codigoFirma(c) || '') + ' ' + corto(c)).trim();
  const permPrevio = cid => { const p = Z.auds.find(x => x.cliente_id === String(cid) && x.permanente); return p ? p.permanente : null; };
  async function permanenteDe(a) { if (a.permanente) return a.permanente; const p = permPrevio(a.cliente_id); if (p) return p; const c = A.cliDe(a.cliente_id); return c ? A.legalDe(c) : null; }
  async function pedirCarpeta(c, nombre, externo) {
    const prev = permPrevio(c.id), leg = prev ? null : await A.legalDe(c);
    const r = await pedir('carpeta', { nombre, externo, permanente: prev || leg ? null : nombrePerm(c) });
    return { carpeta: r.carpeta, permanente: prev || r.permanente || null };
  }
  async function crear(d) {
    let c = d.cliente_id ? A.cliDe(d.cliente_id) : null;
    if (!c && d.nuevo) c = await A.crearClienteAud({ nombre: d.nuevo.nombre, nit: d.nuevo.nit, telefono: d.nuevo.telefono, regimen_id: d.soloAuditoria && regAuditorias() ? regAuditorias().id : null });
    if (!c) throw new Error('Falta el cliente');
    if (A.marcarAuditoria) A.marcarAuditoria(c).catch(() => {});
    const anio = String(d.anio || new Date().getFullYear() - 1), cont = d.enfoque === 'interna' && /^\d{4}-\d{2}$/.test(String(d.inicio || ''));
    let carpeta = null, permanente = null;
    try { ({ carpeta, permanente } = await pedirCarpeta(c, (d.enfoque === 'interna' ? 'Auditoria interna ' : 'Auditoria ') + (d.corto || corto(c)) + (cont ? '' : anio.slice(-2)), d.apoyo ? (d.externoCarpeta || 'Lic Arauz') : null)); }
    catch (x) { A.aviso('La auditoría se crea, pero su carpeta no: ' + x.message + '. Se puede crear después desde el Panel.', 9000); }
    const a = { cliente_id: String(c.id), entidad: A.nombreCli(c), nit: c.nit || null, nombre: d.nombre || (A.nombreCli(c) + (cont ? ' · auditoría interna' : ' ' + anio)), anio, inicio: cont ? d.inicio : null, fin: null, enfoque: d.enfoque || 'externa', tipo: d.tipo || 'financiera', norma: d.norma || 'nia700', marco: d.marco || 'NIIF para las PYMES',
      origen: d.origen || 'cliente', firma: d.firma || null, apoyo: !!d.apoyo, auditorExterno: d.auditorExterno || null, sector: d.sector || null, rasgos: d.rasgos || [], modalidad: d.modalidad || 'duo', historica: !!d.historica,
      miembros: d.miembros && d.miembros.length ? d.miembros : [{ email: yo(), nombre: A.S.yo.usuario || yo(), rol: 'principal' }], prospecto_id: d.prospecto_id || null, honorarios: d.honorarios || null, horas: d.horas || null,
      plazo: d.plazo || null, carpeta, permanente, estado: 'activa', creada_en: new Date().toISOString(), creada_por: A.S.yo.usuario || yo() };
    const g = await guardarAud(a);
    await ponerActiva(g.id);
    Z.estado = { cliente_id: g.cliente_id, auditoria_id: g.id, S: { encargo: { entidad: g.entidad, anio: g.anio, enfoque: g.enfoque, tipo: g.tipo, norma: g.norma, marco: g.marco }, ruta: d.ruta || {} } }; Z.estadoBase = undefined;
    try { await guardarEstado(g); } catch (x) { }
    return g;
  }

  const PARE_FUERA = new Set(['sociedad', 'anonima', 'sa', 's', 'a', 'cia', 'compania', 'ltda', 'limitada', 'de', 'del', 'la', 'el', 'los', 'las', 'y', 'e', 'en', 'comandita', 'empresa', 'individual', 'grupo', 'corporacion']);
  const pareTok = t => norm(t).replace(/[^a-z0-9ñ ]+/g, ' ').split(/\s+/).filter(w => w && !PARE_FUERA.has(w));
  const pareInact = c => typeof c.estado === 'boolean' ? !c.estado : /inactiv|baja|suspend/i.test(String(c.estado || ''));
  function parecidos(nombre, nit) {
    const q = pareTok(nombre), qj = q.join(' '), n0 = A.limpiaNit(nit || ''), n = n0.length >= 4 && !/^c\/?f$/i.test(n0) ? n0 : '';
    if (!qj && !n) return [];
    return (A.S.clientes || []).map(c => {
      if (n && A.limpiaNit(c.nit || '') === n) return { c, por: 'nit', s: 3 };
      if (!qj) return null;
      let s = 0;
      [c.nombre_empresa, c.nombre_individual, c.nombre_comercial].filter(Boolean).forEach(x => {
        const t = pareTok(x), tj = t.join(' ');
        if (!tj) return;
        if (tj === qj) { s = Math.max(s, 2); return; }
        if (Math.min(qj.length, tj.length) >= 4 && ((' ' + tj + ' ').includes(' ' + qj + ' ') || (' ' + qj + ' ').includes(' ' + tj + ' '))) s = Math.max(s, 1.5);
        const qs = new Set(q.filter(w => w.length >= 3)), ts = new Set(t.filter(w => w.length >= 3)), comun = [...qs].filter(w => ts.has(w)).length, base = Math.min(qs.size, ts.size);
        if (comun && base && comun / base >= 0.6) s = Math.max(s, comun / base);
      });
      return s ? { c, por: 'nombre', s } : null;
    }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 5);
  }

  function hojaNueva(pre) {
    if (!false) { A.aviso('Solo Administración y Desarrollador crean auditorías.'); return; }
    pre = pre || {};
    const INT = (pre.enfoque || (esAssur() ? 'interna' : 'externa')) === 'interna';
    const R = RUTA, usrs = (A.S.usuarios || []).filter(u => u.email && (['admin', 'desarrollador'].includes(u.rol) || M().permiso(u.email)));
    if (yo() && !usrs.some(u => String(u.email).toLowerCase() === yo())) usrs.unshift({ email: yo(), usuario: A.S.yo.usuario || yo(), rol: A.S.yo.rol });
    const sel = (k, t, l, v) => `<label class="erp-campo"><span>${esc(t)}</span><select data-an="${k}">${l.map(([x, n]) => `<option value="${esc(x)}" ${String(v || '') === String(x) ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>`;
    const inp = (k, t, v, extra) => `<label class="erp-campo"><span>${esc(t)}</span><input data-an="${k}" value="${esc(v == null ? '' : v)}" ${extra || ''}></label>`;
    const f = A.abrirHoja(INT ? 'Nueva auditoría interna' : 'Nueva auditoría', `<div class="erp-hoja-cuerpo aud-ap">
      <p class="m-texto-suave">${INT ? 'Es un trabajo de M ONE Assurance: universo, plan anual, visitas, hallazgos e informes. Se crea con su carpeta en «09 MONTERROSO - AUDITORIAS» y quedas como su auditor principal. Todo se puede cambiar.' : 'Se crea con su carpeta en «09 MONTERROSO - AUDITORIAS» y quedas como su auditor principal. El tipo, el marco y el giro definen lo que se propone después: documentos a pedir, cartas y programas. Todo se puede cambiar.'}</p>
      <div class="aud-ap-sec"><h4>Cliente</h4>${A.campoBuscaCliente(pre.cliente_id || '')}<div class="aud-sv-caja" data-sv-caja></div>
        <details class="aud-an-nuevo" ${pre.nuevo ? 'open' : ''}><summary title="Muestra los campos para crear al cliente nuevo junto con la auditoría">No es cliente del ERP: crearlo</summary><div class="erp-campos-2">${inp('n.nombre', 'Nombre o empresa', pre.nuevo && pre.nuevo.nombre)}${inp('n.nit', 'NIT', pre.nuevo && pre.nuevo.nit)}${inp('n.telefono', 'Teléfono', pre.nuevo && pre.nuevo.telefono)}</div><div class="aud-an-pare" data-an-pare hidden></div>
        <label class="erp-ficha-si"><input type="checkbox" data-an-solo ${pre.soloAuditoria !== false ? 'checked' : ''}><span>Solo se audita (régimen «Auditorías», no cuenta en el avance)</span></label><small class="m-texto-suave">Queda en borrador con estos datos; su RTU se sube después, como cualquier cliente nuevo.</small></details></div>
      <div class="aud-ap-sec"><h4>${INT ? 'El trabajo' : 'La auditoría'}</h4><input type="hidden" data-an="enfoque" value="${INT ? 'interna' : 'externa'}"><div class="erp-campos-2">${INT ? `<input type="hidden" data-an="anio" value="">${inp('inicio', 'Inicio de la relación', pre.inicio || A.hoyISO().slice(0, 7), 'type="month"')}` : inp('anio', 'Ejercicio auditado (año)', pre.anio || new Date().getFullYear() - 1, 'inputmode="numeric"')}${INT ? '' : sel('tipo', 'Tipo de auditoría', TIPOS_ENC, pre.tipo || 'financiera') + sel('norma', 'Marco del dictamen', NORMAS, pre.norma || 'nia700') + sel('marco', 'Marco contable', MARCOS, pre.marco || 'NIIF para las PYMES')}${sel('origen', 'De dónde salen las cifras', ORIGENES, pre.origen || 'cliente')}${sel('modalidad', '¿Cuántos auditores la hacen?', MODALIDADES, pre.modalidad || 'duo')}${sel('sector', 'Giro del cliente', [['', '— elige —']].concat(R.GU_SECT.map(x => [x[0], x[1]])), pre.sector)}</div>
        <div class="erp-campo"><span>Lo que maneja el cliente (al elegir el giro se marca lo habitual)</span><div class="erp-etapas-sel">${R.GU_RASGOS.map(([k, n]) => `<label><input type="checkbox" data-an-r="${k}" ${(pre.rasgos || []).includes(k) ? 'checked' : ''}><span>${esc(n)}</span></label>`).join('')}</div></div>
        ${INT ? '<p class="m-texto-suave">Es un solo encargo que sigue abierto mientras dure la relación: adentro, cada año tiene su plan, sus visitas y sus informes, y el año nuevo se abre solo. Termina con «Terminar la relación» en su Panel.</p>' : ''}<div ${INT ? 'hidden' : ''}><label class="erp-ficha-si"><input type="checkbox" data-an-varios><span>Varios años: se crea una ${INT ? 'auditoría interna' : 'auditoría'} por cada año, cada una con su carpeta</span></label>
        <div class="erp-campos-2" data-an-varios-c hidden>${inp('hasta', 'Hasta el año', '', 'inputmode="numeric"')}</div></div>
        <div ${INT ? 'hidden' : ''}><label class="erp-ficha-si"><input type="checkbox" data-an-apoyo ${pre.apoyo && !INT ? 'checked' : ''}><span>Apoyo a auditor externo (firma otro auditor; la carpeta va dentro de la suya)</span></label>
        <div class="erp-campos-2" data-an-ext ${pre.apoyo ? '' : 'hidden'}>${inp('auditorExterno', 'Auditor que firma', pre.auditorExterno || 'Lic. Fidel Arauz')}${inp('externoCarpeta', 'Su carpeta en 09 AUDITORIAS', pre.externoCarpeta || 'Lic Arauz')}</div></div>
        <label class="erp-ficha-si" ${INT ? 'hidden' : ''}><input type="checkbox" data-an-hist ${pre.historica && !INT ? 'checked' : ''}><span>Es de un período anterior (se registra como histórica, sin bloqueos)</span></label>${INT ? '' : '<div data-qa-wrap></div>'}</div>
      <div class="aud-ap-sec"><h4>Equipo</h4><p class="m-texto-suave">Solo los miembros ven esta auditoría. Aquí salen quienes tienen el permiso «AuditOS».</p>
        <div class="aud-an-eq">${usrs.map(u => { const em = String(u.email).toLowerCase(), m = (pre.miembros || []).find(x => x.email === em), soy = em === yo(); return `<div class="aud-an-u"><label class="erp-ficha-si"><input type="checkbox" data-an-u="${esc(em)}" data-an-un="${esc(u.usuario || em)}" ${m || (soy && !pre.miembros) ? 'checked' : ''}><span><b>${esc(u.usuario || em)}</b><small>${esc(em)}${M().externo(em) ? ' · auditor externo' : ''}</small></span></label><select data-an-ur="${esc(em)}" aria-label="Rol de ${esc(u.usuario || em)}">${ROLES.map(([k, n]) => `<option value="${k}" ${(m ? m.rol : soy ? 'principal' : 'auxiliar') === k ? 'selected' : ''}>${n}</option>`).join('')}</select></div>`; }).join('') || '<p class="m-texto-suave">Nadie más tiene el permiso «AuditOS» todavía.</p>'}</div></div></div>`,
      `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-an-crear title="Crea ${INT ? 'la auditoría interna' : 'la auditoría'} con su carpeta y va a su Panel de trabajo">${INT ? 'Crear auditoría interna' : 'Crear auditoría'}</button>`);
    f.classList.add('aud-ap-hoja');
    A.enlazarBuscaCliente(f);
    const v = k => (f.querySelector(`[data-an="${k}"]`) || {}).value || '';
    f.querySelector('[data-an="sector"]').addEventListener('change', e => { const s = R.GU_SECT.find(x => x[0] === e.target.value); if (!s) return; f.querySelectorAll('[data-an-r]').forEach(i => { if (s[2].includes(i.dataset.anR)) i.checked = true; }); });
    f.querySelector('[data-an="enfoque"]').addEventListener('change', e => { if (e.target.value === 'interna') f.querySelector('[data-an="origen"]').value = 'erp'; });
    f.querySelector('[data-an-varios]').addEventListener('change', e => { const z = f.querySelector('[data-an-varios-c]'); z.hidden = !e.target.checked; const h = f.querySelector('[data-an="hasta"]'); if (e.target.checked && !h.value) { const a0 = parseInt(v('anio'), 10); if (a0) h.value = a0 + 1; } if (e.target.checked) h.focus({ preventScroll: true }); });
    f.querySelector('[data-an-apoyo]').addEventListener('change', e => { f.querySelector('[data-an-ext]').hidden = !e.target.checked; if (e.target.checked) f.querySelector('[data-an="origen"]').value = 'erp'; });
    const qaCaja = () => { const z = f.querySelector('[data-qa-wrap]'); if (!z || !QA()) return; const id = f.querySelector('[name=cliente_id]').value, c = id && A.cliDe(id), y0 = parseInt(v('anio'), 10), y1 = f.querySelector('[data-an-varios]').checked ? parseInt(v('hasta'), 10) : y0; const ys = y0 && y1 >= y0 && y1 - y0 <= 9 ? Array.from({ length: y1 - y0 + 1 }, (_, k) => String(y0 + k)) : y0 ? [String(y0)] : []; const rd = f.querySelector('input[name="qa-f"]:checked'), tx = f.querySelector('[data-qa-salt]'); const ya = { firma: Object.assign({}, pre.firma || {}, rd ? { quien: rd.value } : {}, tx ? { salvaguarda: tx.value } : {}) }; z.innerHTML = c ? QA().htmlNueva(c, ys, ya) : ''; };
    if (!INT) { ['anio', 'hasta'].forEach(k => f.querySelector(`[data-an="${k}"]`).addEventListener('input', qaCaja)); f.querySelector('[data-an-varios]').addEventListener('change', qaCaja); if (QA()) QA().enlazarNueva(f); }
    f.querySelector('.erp-busca-cli-lista').addEventListener('click', () => setTimeout(() => { const id = f.querySelector('[name=cliente_id]').value, c = id && A.cliDe(id); if (c && !A.soloImpuestos(c) && v('enfoque') === 'externa') f.querySelector('[data-an="origen"]').value = 'erp'; svCaja(); }, 0));
    const svCaja = () => { const z = f.querySelector('[data-sv-caja]'), id = f.querySelector('[name=cliente_id]').value, c = id && A.cliDe(id); z.innerHTML = c && SV() ? SV().html(c, { soloVer: true }) : ''; if (!INT) qaCaja(); };
    if (SV()) SV().cargar().then(svCaja); 
    const pareCaja = f.querySelector('[data-an-pare]');
    const pareRev = () => {
      const l = parecidos(v('n.nombre'), v('n.nit')), clave = l.map(x => x.c.id).join(',');
      f.dataset.anPare = clave;
      if (!l.length) { pareCaja.hidden = true; pareCaja.innerHTML = ''; return l; }
      const conNit = l.some(x => x.por === 'nit');
      pareCaja.hidden = false;
      pareCaja.innerHTML = `<p><b>${conNit ? 'Ese NIT ya es de un cliente del ERP' : l.length === 1 ? 'Ya hay un cliente con un nombre parecido' : 'Ya hay ' + l.length + ' clientes con un nombre parecido'}</b>. Si es el mismo, úsalo en vez de crear otro.</p>
        <ul>${l.map(({ c, por }) => `<li><span><b>${esc(A.codigoFirma(c) || '')}</b> ${esc(A.nombreCli(c))}<small>NIT ${esc(c.nit || '—')}${por === 'nit' ? ' · mismo NIT' : ''}${pareInact(c) ? ' · inactivo' : ''}${c.alta_borrador === true ? ' · en borrador' : ''}</small></span><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-an-usar="${esc(c.id)}" title="Hace la auditoría con este cliente del ERP en vez de crear uno nuevo">Usar este cliente</button></li>`).join('')}</ul>
        ${conNit ? '' : `<label class="erp-ficha-si"><input type="checkbox" data-an-pare-ok ${f.dataset.anOk === clave ? 'checked' : ''}><span>No es ninguno de estos: crear uno nuevo</span></label>`}`;
      return l;
    };
    ['n.nombre', 'n.nit'].forEach(k => f.querySelector(`[data-an="${k}"]`).addEventListener('input', pareRev));
    pareCaja.addEventListener('change', e => { if (e.target.matches('[data-an-pare-ok]')) f.dataset.anOk = e.target.checked ? f.dataset.anPare : ''; });
    pareCaja.addEventListener('click', e => {
      const b = e.target.closest('[data-an-usar]'); if (!b) return;
      const c = A.cliDe(b.dataset.anUsar); if (!c) return;
      f.querySelector('[name=cliente_id]').value = c.id;
      f.querySelector('[data-busca-cli]').value = (A.codigoFirma(c) || '') + ' · ' + A.nombreCli(c);
      f.querySelector('.aud-an-nuevo').open = false;
      if (!A.soloImpuestos(c) && v('enfoque') === 'externa') f.querySelector('[data-an="origen"]').value = 'erp';
      A.aviso('La auditoría se hará con ' + A.nombreCli(c) + ', que ya está en el ERP.', 6000);
    });
    if (pre.nuevo && !pre.cliente_id) pareRev();
    f.querySelector('[data-an-crear]').addEventListener('click', async ev => {
      const b = ev.currentTarget; if (b.disabled) return;
      const cid = f.querySelector('[name=cliente_id]').value, nuevo = { nombre: v('n.nombre').trim(), nit: A.limpiaNit(v('n.nit')), telefono: v('n.telefono').trim() };
      if (!cid && !nuevo.nombre) { A.aviso('Escoge el cliente o escribe el nombre del nuevo.'); return; }
      if (!cid) {
        const l = pareRev(), conNit = l.find(x => x.por === 'nit');
        if (l.length && (conNit || f.dataset.anOk !== f.dataset.anPare)) {
          f.querySelector('.aud-an-nuevo').open = true;
          pareCaja.scrollIntoView({ block: 'nearest' });
          A.aviso(conNit ? `Ese NIT ya es de ${A.nombreCli(conNit.c)}: toca «Usar este cliente».` : 'Ya hay un cliente parecido en el ERP: toca «Usar este cliente» o marca «No es ninguno de estos».', 8000);
          return;
        }
      }
      const miembros = [...f.querySelectorAll('[data-an-u]:checked')].map(i => ({ email: i.dataset.anU, nombre: i.dataset.anUn, rol: f.querySelector(`[data-an-ur="${CSS.escape(i.dataset.anU)}"]`).value }));
      if (!miembros.some(m => m.rol === 'principal')) { A.aviso('Marca a un auditor principal en el equipo.'); return; }
      const ini = INT ? String(v('inicio') || '') : '';
      if (INT && !/^\d{4}-\d{2}$/.test(ini)) { A.aviso('Pon el mes y año de inicio de la relación.'); return; }
      if (INT) { const abierta = cid && Z.auds.find(x => x.enfoque === 'interna' && String(x.cliente_id) === String(cid) && x.inicio && !x.fin && x.estado !== 'archivada'); if (abierta) { A.aviso(`Este cliente ya tiene su auditoría interna abierta desde ${txtMes(abierta.inicio)}. Ábrela en Mis auditorías.`, 8000); return; } }
      const a0 = INT ? Math.max(+ini.slice(0, 4), Math.min(+A.hoyISO().slice(0, 4), +ini.slice(0, 4) + 50)) : parseInt(v('anio'), 10), varios = !INT && f.querySelector('[data-an-varios]').checked, a1 = varios ? parseInt(v('hasta'), 10) : a0;
      if (!a0 || a0 < 1990 || a0 > 2100) { A.aviso('Escribe el año.'); return; }
      if (varios && (!a1 || a1 < a0 || a1 - a0 > 9)) { A.aviso('En «Hasta el año» pon un año mayor que ' + a0 + ', hasta 10 años.'); return; }
      const ya = new Set(cid && !INT ? Z.auds.filter(x => x.enfoque !== 'interna' && String(x.cliente_id) === String(cid)).map(x => String(x.anio)) : []);
      const anios = Array.from({ length: a1 - a0 + 1 }, (_, k) => String(a0 + k)), nuevos = anios.filter(x => !ya.has(x)), repetidos = anios.filter(x => ya.has(x));
      if (!nuevos.length) { A.aviso(`Este cliente ya tiene ${INT ? 'auditoría interna' : 'auditoría'} de ${anios.join(', ')}. Ábrela en Mis auditorías.`, 8000); return; }
      const cQ = cid && A.cliDe(cid), fQ = {};
      if (!INT && cQ && QA()) {
        const k = QA().contadorEnEquipo(cQ, nuevos[0], miembros.map(m => m.email)) || nuevos.map(y => QA().contadorEnEquipo(cQ, y, miembros.map(m => m.email))).find(Boolean);
        if (k) { A.aviso(`${k.nombre} llevó la contabilidad que se audita: no puede estar en el equipo. Quítalo del equipo.`, 8000); return; }
        for (const y of nuevos) { const q = QA().leerNueva(f, cQ, y); if (q.error) { A.aviso(q.error); return; } fQ[y] = q; }
      }
      b.disabled = true; b.textContent = 'Creando…';
      const hechas = [];
      try {
        let cidX = cid || null;
        for (const [k, an] of nuevos.entries()) {
        const g = await crear({ cliente_id: cidX, nuevo: cidX ? null : nuevo, soloAuditoria: f.querySelector('[data-an-solo]').checked, anio: an, inicio: INT ? ini : null, enfoque: v('enfoque'), tipo: v('tipo'), norma: v('norma'), marco: v('marco'), origen: v('origen'), modalidad: v('modalidad'), sector: v('sector') || null,
          rasgos: [...f.querySelectorAll('[data-an-r]:checked')].map(i => i.dataset.anR), firma: (fQ[an] || {}).firma || null, apoyo: f.querySelector('[data-an-apoyo]').checked || !!(fQ[an] || {}).apoyo, auditorExterno: (fQ[an] || {}).apoyo && !f.querySelector('[data-an-apoyo]').checked ? QA().ARAUZ : v('auditorExterno').trim() || null, externoCarpeta: (fQ[an] || {}).apoyo && !f.querySelector('[data-an-apoyo]').checked ? 'Lic Arauz' : v('externoCarpeta').trim() || null, historica: !INT && f.querySelector('[data-an-hist]').checked, miembros,
          prospecto_id: k ? null : pre.prospecto_id || null, honorarios: k ? null : pre.honorarios || null, horas: k ? null : pre.horas || null, plazo: k ? null : pre.plazo || null });
        hechas.push(g); cidX = g.cliente_id;
        }
        const g = hechas[hechas.length - 1], rep = repetidos.length ? ` ${repetidos.join(', ')} ya existía${repetidos.length > 1 ? 'n' : ''}: no se repitió.` : '';
        f.remove(); A.aviso((hechas.length > 1 ? `Se crearon ${hechas.length} ${INT ? 'auditorías internas' : 'auditorías'}: ${hechas.map(x => x.anio).join(', ')}.` : 'Auditoría creada: ' + g.nombre + (g.carpeta ? ' · carpeta ' + g.carpeta.nombre : '') + '.') + rep, 9000);
        if (pre.alCrear) await pre.alCrear(hechas[0]);
        irMod(g);
      } catch (x) { b.disabled = false; b.textContent = INT ? 'Crear auditoría interna' : 'Crear auditoría'; A.aviso((hechas.length ? `Se crearon ${hechas.map(z => z.anio).join(', ')}, pero no el resto: ` : 'No se pudo crear: ') + (x.message || x), 9000); if (hechas.length) { f.remove(); irMod(hechas[hechas.length - 1]); } }
    });
    return f;
  }

  async function copiar(a) {
    const n = Number(a.anio) + 1;
    A.confirmar('¿Copiar para ' + n + '?', `Se crea «${esc(a.entidad)} ${n}» con el mismo cliente, tipo, marco, giro y equipo, y su propia carpeta. Lo trabajado no se copia: solo la estructura.`, 'Copiar', async () => {
      const g = await crear(Object.assign({}, a, { anio: String(n), nombre: null, historica: false, prospecto_id: null, honorarios: null, horas: null, plazo: null }));
      A.aviso('Auditoría copiada: ' + g.nombre); pintarLista(document.getElementById('contenido'));
    });
  }
  async function archivar(a) {
    const sale = a.estado !== 'archivada';
    A.confirmar(sale ? '¿Archivar esta auditoría?' : '¿Restaurarla?', sale ? 'Sale de la lista de activas y queda en «Archivadas», con todo lo suyo. No se borra nada.' : 'Vuelve a la lista de activas.', sale ? 'Archivar' : 'Restaurar', async () => {
      const g = await guardarAud(Object.assign({}, a, { estado: sale ? 'archivada' : 'activa' }, sale ? {} : { fin: null }), a.actualizado_en || undefined);
      if (sale && Z.activa === g.id) await ponerActiva(null);
      pintarLista(document.getElementById('contenido'));
    });
  }
  async function abrirCarpeta(a) {
    if (!a.carpeta) { A.aviso('Esta auditoría no tiene carpeta todavía.'); return; }
    try { await A.abrirCarpetaRel(a.carpeta.anio, a.carpeta.carpeta, a.carpeta.rel); } catch (x) { A.aviso('No se pudo abrir la carpeta: ' + x.message, 8000); }
  }
  async function crearCarpeta(a) {
    try { const c = A.cliDe(a.cliente_id), r = await pedirCarpeta(c, 'Auditoria ' + corto(c) + String(a.anio).slice(-2), a.apoyo ? 'Lic Arauz' : null); const g = await guardarAud(Object.assign({}, a, { carpeta: r.carpeta }, a.permanente ? {} : { permanente: r.permanente }), a.actualizado_en || undefined); A.aviso('Carpeta creada: ' + r.carpeta.nombre); return g; }
    catch (x) { A.aviso('No se pudo crear la carpeta: ' + x.message, 9000); return null; }
  }

  const masAcc = l => { l = l.filter(Boolean); return l.length ? `<details class="erp-acc-mas"><summary class="m-btn m-btn-secundario m-btn-sm" title="Más acciones">Más<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="erp-acc-mas-l">${l.join('')}</div></details>` : ''; };
  const WEB = { l: [], conectado: false };
  async function leerWeb() { if (A.DEMO || !false) return; try { const r = await M().pedir('web', { accion: 'estado' }); WEB.l = r.lista || []; WEB.conectado = !!r.conectado; } catch (x) { WEB.l = []; WEB.conectado = false; } }
  const enWeb = a => WEB.l.find(x => x.auditoria_id === a.id);
  const chipWeb = a => { const w = enWeb(a); return !w ? '' : w.error ? `<span class="aud-chip" title="${esc('No se pudo subir lo último: ' + w.error)}">En la web · falta subir</span>` : '<span class="aud-chip ok" title="Su equipo la trabaja también fuera de la oficina">En la web</span>' + (w.revisar ? `<span class="aud-chip" title="Dos personas cambiaron lo mismo: ábrela y toca «Revisar»">${w.revisar} por revisar</span>` : ''); };
  const arWeb = a => { const r = (enWeb(a) || {}).archivos; return !r ? '' : r.espacio ? `<span class="aud-chip" title="La web ya no tiene espacio: esos archivos siguen bien en la oficina">Sin espacio en la web para ${r.espacio} ${r.espacio === 1 ? 'archivo' : 'archivos'}</span>` : r.pend ? `<span class="aud-chip" title="${esc(r.error || 'Suben solos, uno por uno')}">Subiendo ${r.pend} ${r.pend === 1 ? 'archivo' : 'archivos'}</span>` : r.total ? `<span class="aud-chip" title="${r.oficina ? r.oficina + ' solo en la oficina: documentos de personal o muy pesados' : 'Todos los permitidos ya se abren desde la web'}">${r.total - r.oficina} ${r.total - r.oficina === 1 ? 'archivo' : 'archivos'} en la web</span>` : ''; };
  const accWeb = a => enWeb(a) ? `<button type="button" data-ae-web="${esc(a.id)}" title="Sube ahora lo último a la web">Subir a la web ahora</button><button type="button" data-ae-webno="${esc(a.id)}" title="Borra la copia de la web; en la oficina no cambia nada">Quitar de la web</button>` : WEB.conectado && a.estado !== 'archivada' && a.enfoque !== 'interna' ? `<button type="button" data-ae-web="${esc(a.id)}" title="Para trabajarla también fuera de la oficina">Llevar a la web</button>` : '';
  function llevarWeb(a) {
    const ya = enWeb(a), c = A.cliDe(a.cliente_id);
    const va = async () => {
      try {
        const r = await M().pedir('web', { accion: 'llevar', auditoria_id: a.id, cliente: c ? { nombre: A.nombreCli(c), simplificado: c.nombre_simplificado || '', nit: c.nit || '', codigo: c.codigo_interno || '', regimen: (A.nombreReg && A.nombreReg(c.regimen_id)) || '' } : {} });
        A.aviso(`Ya está en la web: ${r.partes} ${r.partes === 1 ? 'parte' : 'partes'}.${r.nuevas.length ? ` Hay datos nuevos que todavía no suben (${r.nuevas.join(', ')}).` : ''}`, 8000);
      } catch (x) { A.aviso('No se pudo llevar a la web: ' + x.message, 9000); }
      pintarLista(document.getElementById('contenido'));
    };
    if (ya) { va(); return; }
    A.confirmar('¿Llevar esta auditoría a la web?', `Su equipo y Administración la podrán trabajar desde cualquier lugar. Lo que cambien baja solo a la oficina. No suben: honorarios y cobros, horas, contrato, independencia, planilla con sueldos, expedientes de personal, debida diligencia ni lo confidencial. Los archivos de su carpeta suben solos, menos los documentos de personal: planillas, sueldos, IGSS, prestaciones, vacaciones, finiquitos, contratos de trabajo y DPI.`, 'Llevar a la web', va);
  }
  function quitarWeb(a) {
    A.confirmar('¿Quitarla de la web?', 'Se borra la copia de la web, con sus archivos, y ya no se podrá ver fuera de la oficina. Primero baja lo que falte. Aquí no cambia ni se borra nada.', 'Quitar de la web', async () => {
      try { await M().pedir('web', { accion: 'quitar', auditoria_id: a.id }); A.aviso('Ya no está en la web.'); } catch (x) { A.aviso('No se pudo quitar de la web: ' + x.message, 9000); }
      pintarLista(document.getElementById('contenido'));
    });
  }
  const tarjeta = a => { const on = a.id === Z.activa, c = A.cliDe(a.cliente_id), jefe = false;
    return `<article class="aud-apl-tar aud-enc ${on ? 'on' : ''}"><div class="aud-apl-t"><b>${esc(a.nombre || a.entidad)}</b><small>${c ? esc(A.codigoFirma(c)) + ' · ' : ''}${esc(nombreTipo(a))} · ${esCont(a) ? esc(etiqAno(a).toLowerCase()) : 'ejercicio ' + esc(a.anio || '—')}${a.carpeta ? ' · ' + esc(a.carpeta.nombre) : ''}</small></div>
      <div class="aud-apl-d">${on ? '<span class="aud-chip ok">Abierta</span>' : ''}${a.origen === 'erp' ? '<span class="aud-chip">Contabilidad auditada</span>' : a.origen === 'rehacer' ? '<span class="aud-chip">Rehecha aparte</span>' : ''}${a.historica ? '<span class="aud-chip">Histórica</span>' : ''}${chipWeb(a)}${arWeb(a)}${a.estado === 'archivada' ? '<span class="aud-chip">Archivada</span>' : ''}<span class="aud-chip">${(a.miembros || []).length} en el equipo · ${esc((ROLES.find(r => r[0] === miRol(a)) || [, 'sin rol'])[1].toLowerCase())}</span></div>
      <div class="aud-enc-acc">${a.estado === 'archivada' ? '' : on ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ae-ir="aud-inicio" title="Va al Panel de trabajo de esta auditoría">Ir al panel</button>' : `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-ae-abrir="${esc(a.id)}" title="La deja como tu auditoría abierta y va a su Panel de trabajo">Abrir</button>`}${a.carpeta ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ae-carpeta="${esc(a.id)}" title="Abre la carpeta de esta auditoría">Carpeta</button>` : ''}${masAcc([jefe ? accWeb(a) : '', jefe && a.estado !== 'archivada' ? `<button type="button" data-ae-copiar="${esc(a.id)}" title="Crea una auditoría nueva con los mismos datos y equipo, para otro año">Copiar</button>` : '', jefe ? `<button type="button" data-ae-arch="${esc(a.id)}" title="${a.estado === 'archivada' ? 'La regresa a las activas' : 'La pasa a las archivadas; no se borra nada'}">${a.estado === 'archivada' ? 'Restaurar' : 'Archivar'}</button>` : ''])}</div></article>`; };

  async function pintarLista(cn) {
    sincMod(); const INT = esAssur(), mias = () => Z.auds.filter(enMod);
    const boton = false ? '<div class="aud-enc-cab"><button type="button" class="m-btn m-btn-primario m-btn-sm" data-ae-nueva title="Crea una ' + (INT ? 'auditoría interna' : 'auditoría') + ' con su carpeta y quedas como su auditor principal">' + (INT ? 'Nueva auditoría interna' : 'Nueva auditoría') + '</button>' + (INT ? '' : masAcc(['<button type="button" data-ae-antes title="Trae las auditorías que se llevaban antes del ERP, con sus carpetas">Traer las de antes</button>', '<button type="button" data-ae-nube title="Trae las auditorías de la nube de AuditOS; entras con tu correo">Traer de la nube</button>'])) + '</div>' : '';
    cn.innerHTML = A.encabezado('AuditOS', 'Mis auditorías', boton) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    try { await Promise.all([leer(true), ruta(), leerWeb()]); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', 'Mis auditorías') + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    const FIL = [['activas', 'Activas'], ['archivadas', 'Archivadas'], ['todas', 'Todas']], n = k => mias().filter(a => k === 'todas' || (k === 'archivadas') === (a.estado === 'archivada')).length;
    cn.innerHTML = A.encabezado('AuditOS', 'Mis auditorías', boton) + `<div class="aud-app aud-apl"><div class="erp-dir-filtros"><div class="erp-chips" role="group" aria-label="Filtrar">${FIL.map(([k, t]) => `<button type="button" class="m-chip" data-ae-f="${k}" aria-pressed="${Z.lista.f === k}" title="${({ activas: 'Muestra solo las auditorías activas', archivadas: 'Muestra solo las auditorías archivadas', todas: 'Muestra todas las auditorías' })[k]}">${t} · ${n(k)}</button>`).join('')}</div>
      <label class="erp-buscar-local"><span class="sr-only">Buscar auditoría</span><input type="search" data-ae-q placeholder="Cliente, NIT o año" value="${esc(Z.lista.q)}"></label></div>
      <p class="m-texto-suave">${false ? 'Eres Administración: ves todas las auditorías y asignas a cada equipo.' : 'Ves las auditorías donde estás en el equipo.'}</p><div class="aud-apl-lista" data-ae-lista></div></div>`;
    const dibujar = () => { const q = norm(Z.lista.q), l = mias().filter(a => (Z.lista.f === 'todas' || (Z.lista.f === 'archivadas') === (a.estado === 'archivada')) && (!q || norm([a.nombre, a.entidad, a.nit, a.anio].join(' ')).includes(q)));
      cn.querySelector('[data-ae-lista]').innerHTML = l.length ? l.map(tarjeta).join('') : A.vacio(mias().length ? 'Nada coincide' : INT ? 'Sin auditorías internas todavía' : 'Sin auditorías todavía', mias().length ? 'Cambia el filtro o lo que buscas.' : (false ? (INT ? 'Toca «Nueva auditoría interna».' : 'Toca «Nueva auditoría» o gana una propuesta.') : 'Cuando te agreguen al equipo de una, aparece aquí.')); };
    dibujar();
    cn.querySelector('[data-ae-q]').addEventListener('input', e => { Z.lista.q = e.target.value; dibujar(); });
    cn.querySelectorAll('[data-ae-f]').forEach(b => b.addEventListener('click', () => { Z.lista.f = b.dataset.aeF; cn.querySelectorAll('[data-ae-f]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); dibujar(); }));
    const nv = cn.querySelector('[data-ae-nueva]'); if (nv) nv.addEventListener('click', () => hojaNueva());
    const an = cn.querySelector('[data-ae-antes]'); if (an && window.MonterrosoAudAntes) an.addEventListener('click', () => window.MonterrosoAudAntes.abrir(cn));
    const nb = cn.querySelector('[data-ae-nube]'); if (nb && window.MonterrosoAudNube) nb.addEventListener('click', () => window.MonterrosoAudNube.abrir(cn));
    cn.querySelector('[data-ae-lista]').addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; const de = k => Z.auds.find(a => a.id === b.dataset[k]);
      if (b.dataset.aeAbrir) { await ponerActiva(b.dataset.aeAbrir); A.ir('aud-inicio'); }
      else if (b.dataset.aeIr) A.ir(b.dataset.aeIr);
      else if (b.dataset.aeCarpeta) abrirCarpeta(de('aeCarpeta'));
      else if (b.dataset.aeCopiar) copiar(de('aeCopiar'));
      else if (b.dataset.aeArch) archivar(de('aeArch'));
      else if (b.dataset.aeWeb) llevarWeb(de('aeWeb'));
      else if (b.dataset.aeWebno) quitarWeb(de('aeWebno'));
    });
  }

  const rutaPasos = a => a.enfoque === 'interna' ? RUTA.RUTA_INT : RUTA.RUTA_EXT;
  const rutaFases = a => a.enfoque === 'interna' ? [RUTA.FASES_INT, RUTA.FASES_RES_INT] : [RUTA.FASES_EXT, RUTA.FASES_RES_EXT];
  const rutaProg = (a, S) => { const P = rutaPasos(a), h = P.filter(p => ((S.ruta || {})[p[0]] || {}).e === 'hecho').length; return { h, n: P.length, pc: Math.round(h / P.length * 100), sig: P.find(p => ((S.ruta || {})[p[0]] || {}).e !== 'hecho') }; };

  function htmlSinActiva() {
    return `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">Panel de trabajo</span><h2>Escoge el cliente</h2><p>${Z.auds.length ? 'Entra al cliente que vas a trabajar: aquí sale el panel de su auditoría.' : false ? 'Todavía no hay auditorías: crea una o gana una propuesta.' : 'Cuando te agreguen al equipo de una auditoría, aparece aquí.'}</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-clientes" title="Va a Clientes para escoger con cuál vas a trabajar">Ir a Clientes</button></div></section>`;
  }
  function htmlExp(a, perm) {
    if (!a.carpeta) return '';
    if (a.carpeta.v !== 2) return `<section class="aud-card aud-exp"><h3>Expediente</h3><p class="m-texto-suave">Esta auditoría tiene la carpeta de antes (Originales, Papeles de trabajo, Informe final y Otros): se queda así.</p></section>`;
    const fila = ([k, t, , d]) => {
      if (k !== '01') return `<div class="aud-exp-f"><b>${k}</b><span><strong>${esc(t)}</strong><small>${esc(d)}</small></span><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ae-exp="${k}" title="Abre la carpeta ${k} · ${esc(t)} de esta auditoría">Abrir</button></div>`;
      const txt = !perm ? (false ? 'Todavía no tiene: créalo para guardar escritura, nombramientos, actas y contratos.' : 'Todavía no tiene.') : perm.tipo === 'legal' ? 'Es su carpeta Legal del ERP, sin copiar (' + esc(perm.nombre) + ' › Legal).' : 'Lo comparten todas sus auditorías: Archivo permanente › ' + esc(perm.nombre) + '.';
      return `<div class="aud-exp-f"><b>01</b><span><strong>${esc(t)}</strong><small>${txt}</small></span>${perm ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ae-exp="01" title="Abre la carpeta del archivo permanente de este cliente">Abrir</button>' : false ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ae-perm title="Crea el archivo permanente de este cliente; lo comparten todas sus auditorías">Crear</button>' : ''}</div>`;
    };
    return `<section class="aud-card aud-exp"><h3>Expediente</h3><div class="aud-exp-l">${EXP.map(fila).join('')}</div><p class="m-texto-suave">Lo confidencial de antilavado (operaciones inusuales y reportes a la IVE) no va aquí: se guarda aparte en el servidor, solo para Administración.</p></section>`;
  }
  const CARP_EXP = [['00', 'Pre-encargo', 'aud-propuestas'], ['01', 'Archivo permanente', 'aud-permanente'], ['02', 'Planificación', 'aud-cliente'], ['03', 'Ejecución', 'aud-bg'], ['04', 'Revisión y conclusión', 'aud-ajustes'], ['05', 'Informes', 'aud-estados'], ['06', 'Cierre', 'aud-cierre']];
  const CAR_EXT = { e01: '00', e02: '00', e04: '00', e05: '00', e06: '00', e03: '01', e15: '03', e27: '05' };
  const carDe = (a, p) => a.enfoque === 'interna' ? ['00', '02', '02', '02', '03', '04', '05', '06'][p[1]] : CAR_EXT[p[0]] || (n => n <= 19 ? '02' : n <= 25 ? '03' : n <= 34 ? '04' : n <= 37 ? '05' : '06')(+String(p[0]).slice(1));
  const FASE_INT_V = ['aud-ruta', 'aud-universo', 'aud-planint', 'aud-visitas', 'aud-visitas', 'aud-ihal', 'aud-iinf', 'aud-ihal'];
  function carpetasDe(a, S, perm) {
    const P = rutaPasos(a), est = id => ((S.ruta || {})[id] || {}).e || '', DD = window.MonterrosoAudDDC, LG = window.MonterrosoAudLegal;
    if (a.enfoque === 'interna') return RUTA.FASES_INT.map((t, i) => {
      const pasos = P.filter(p => p[1] === i), h = pasos.filter(p => est(p[0]) === 'hecho').length, falta = pasos.filter(p => est(p[0]) !== 'hecho').map(p => ({ t: p[2], v: VISTA[p[5]] || FASE_INT_V[i], paso: p[0] }));
      const listo = !falta.length, curso = !listo && (h > 0 || pasos.some(p => est(p[0]) === 'curso'));
      return { k: String(i + 1), t, v: FASE_INT_V[i], n: pasos.length, h, falta, listo, curso, fase: true, hechos: pasos.filter(p => est(p[0]) === 'hecho').map(p => p[2]) };
    });
    return CARP_EXP.map(([k, t, v]) => {
      const pasos = P.filter(p => carDe(a, p) === k), h = pasos.filter(p => est(p[0]) === 'hecho').length, falta = [];
      if (false && !a.historica) { const e = DD.estado(DD.deCli(a.cliente_id)); if (!e.nv) falta.push({ t: 'la debida diligencia', v: 'aud-legal' }); else if (e.falta.length || e.vencida) falta.push({ t: 'poner al día la debida diligencia', v: 'aud-legal' }); }
      if (false && LG.resumen && !a.historica) { const r = LG.resumen(S); if (r.firm < 4) falta.push({ t: `documentos del encargo firmados (${r.firm} de 4)`, v: 'aud-legal' }); }
      if (false && !a.historica) { const e = window.MonterrosoAudIndep.estado(a, S); if (!e.evaluada) falta.push({ t: e.conf < e.n ? `confirmar la independencia (${e.conf} de ${e.n})` : 'evaluar la independencia', v: 'aud-indep' }); }
      if (k === '01' && !perm && !a.historica) falta.push({ t: 'crear el archivo permanente', v: 'aud-permanente' });
      if (k === '02' && !a.historica && !S.balanza) falta.push({ t: 'traer o importar la balanza', v: 'aud-balanza' });
      if (k === '02' && !a.historica && window.MonterrosoAudMat && !window.MonterrosoAudMat.aprobada(S)) falta.push({ t: 'definir y aprobar la materialidad', v: 'aud-materialidad' });
      if (k === '04' && !a.historica && window.MonterrosoAudSub && !window.MonterrosoAudSub.memoOK(S)) falta.push({ t: 'aprobar el memorando de conclusión', v: 'aud-memo' });
      if (k === '05' && !a.historica && window.MonterrosoAudSub && !window.MonterrosoAudSub.borrOK(S)) falta.push({ t: 'aprobar el borrador del dictamen', v: 'aud-borradores' });
      pasos.filter(p => est(p[0]) !== 'hecho').forEach(p => falta.push({ t: p[2], v: (({ e08: 'aud-cliente', e16: 'aud-ci' })[p[0]] || VISTA[p[5]]) || MODELO[p[7]] || v, paso: p[0] }));
      const listo = !falta.length, curso = !listo && (h > 0 || pasos.some(p => est(p[0]) === 'curso'));
      return { k, t, v, n: pasos.length, h, falta, listo, curso, hechos: pasos.filter(p => est(p[0]) === 'hecho').map(p => p[2]) };
    });
  }
  async function marcarSolos(a, S) {
    return false;
    let prop = null; if (a.prospecto_id) { try { const l = (await pedir('leer', { tabla: 'aud_propuestas', cliente_id: 'firma' })).data || []; prop = l.find(x => String(x.prospecto_id) === String(a.prospecto_id)) || null; } catch (x) { } }
    const DD = window.MonterrosoAudDDC; if (DD) { try { await DD.cargar(); } catch (x) { } }
    const dd = DD ? DD.deCli(a.cliente_id) : null, ddE = DD ? DD.estado(dd) : null, ie = window.MonterrosoAudIndep ? window.MonterrosoAudIndep.estado(a, S) : null, L = S.legal || {}, fir = k => (L[k] || {}).estado === 'firmado';
    const bl = prop && prop.eval && prop.eval.bloques ? prop.eval.bloques.filter(b => b && b.riesgo).length : 0;
    const indep = !!(ie && ie.evaluada && ie.concl !== 'no');
    const IN = a.enfoque === 'interna' && window.MonterrosoAudInt ? window.MonterrosoAudInt.estado(S) : null;
    const IH = a.enfoque === 'interna' && window.MonterrosoAudIHal ? window.MonterrosoAudIHal.estado(S) : null;
    const C = a.enfoque === 'interna' ? Object.assign({ i02: indep }, IN ? { i04: IN.universo, i05: IN.calificado, i06: IN.aprobado } : {}, IH ? { i19: IH.hallazgos, i20: IH.validados, i21: IH.clasificados, i22: IH.informe, i23: IH.plan, i24: IH.comite, i25: IH.seguimiento } : {}) : {
      e01: !!(dd && dd.revisada && ddE.nv && ddE.nv.nivel !== 'Inaceptable') && (!a.prospecto_id || bl >= 4),
      e02: indep,
      e04: !!(prop && prop.enviada_en) || ['enviado', 'firmado'].includes((L.prop || {}).estado),
      e05: fir('cont') && fir('carta'),
      e06: (a.miembros || []).length > 0,
      e08: !!(window.MonterrosoAudCon && window.MonterrosoAudCon.aprobada(S)),
      e13: !!(window.MonterrosoAudCI && window.MonterrosoAudCI.aprobadoCI(S)),
      e16: !!(window.MonterrosoAudCI && window.MonterrosoAudCI.aprobadaMR(S)),
      e10: !!(window.MonterrosoAudProg && window.MonterrosoAudProg.planOK(S)),
      e11: !!(window.MonterrosoAudProg && window.MonterrosoAudProg.estrOK(S)),
      e19: !!(window.MonterrosoAudProg && window.MonterrosoAudProg.progOK(S)),
      e20: !!(window.MonterrosoAudCen && window.MonterrosoAudCen.sumOK(S)),
      e15: !!(window.MonterrosoAudEvi && window.MonterrosoAudEvi.cumpOK(S)),
      e21: !!(window.MonterrosoAudEvi && window.MonterrosoAudEvi.confOK(S)),
      e26: !!(window.MonterrosoAudRev && window.MonterrosoAudRev.ajOK(S)),
      e31: !!(window.MonterrosoAudRev && window.MonterrosoAudRev.difOK(S)),
      e23: !!(window.MonterrosoAudFin && window.MonterrosoAudFin.razOK(S)),
      e29: !!(window.MonterrosoAudFin && window.MonterrosoAudFin.postOK(S)),
      e30: !!(window.MonterrosoAudFin && window.MonterrosoAudFin.marchaOK(S)),
      e32: !!(window.MonterrosoAudFin && window.MonterrosoAudFin.reprOK(S)),
      e28: !!(window.MonterrosoAudCal && window.MonterrosoAudCal.revOK(a, S)),
      e34: !!(window.MonterrosoAudCal && window.MonterrosoAudCal.socioOK(a, S)),
      e33: !!(window.MonterrosoAudInf && window.MonterrosoAudInf.infOK(S)),
      e36: !!(window.MonterrosoAudDic && window.MonterrosoAudDic.dicOK(S)),
      e27: !!(window.MonterrosoAudHal && window.MonterrosoAudHal.hallOK(S)),
      e35: !!(window.MonterrosoAudHal && window.MonterrosoAudHal.discOK(S)),
      e37: !!(window.MonterrosoAudHal && window.MonterrosoAudHal.cartaOK(S)),
      e38: !!(window.MonterrosoAudCie && window.MonterrosoAudCie.entOK(a, S)),
      e39: !!(window.MonterrosoAudCie && window.MonterrosoAudCie.archOK(S)),
      e40: !!(window.MonterrosoAudCie && window.MonterrosoAudCie.leccOK(S)),
      e09: !!(window.MonterrosoAudMat && window.MonterrosoAudMat.aprobada(S)),
    };
    let cambio = false;
    Object.entries(C).forEach(([id, si]) => { const o = S.ruta[id] || {}; if (o.manual) return; if (si && o.e !== 'hecho' || !si && o.auto && o.e === 'hecho') S.ruta[id] = o;
      if (si && o.e !== 'hecho') { o.e = 'hecho'; o.f = A.hoyISO(); o.auto = true; cambio = true; }
      else if (!si && o.auto && o.e === 'hecho') { o.e = ''; delete o.auto; cambio = true; } });
    return cambio;
  }
  const IC_OK = '<path d="m5 12 5 5 9-10"/>';
  const may = s => { const t = String(s || ''); return t.charAt(0).toUpperCase() + t.slice(1); };
  const cuentaCar = x => x.listo ? 'Completa' : x.n ? x.h + '/' + x.n : 'Falta ' + x.falta.length;
  function htmlDetCar(x, act) {
    const lst = x.falta.map(f => `<li><button type="button" class="aud-pz-f" data-aud-ir="${esc(f.v)}" title="Ir a: ${esc(may(f.t))}"><i class="aud-pz-o" aria-hidden="true"></i><span>${esc(may(f.t))}</span><b class="aud-pz-ir">Ir${ico('<path d="m9 6 6 6-6 6"/>')}</b></button></li>`).join('')
      + x.hechos.map(t => `<li class="ok"><span class="aud-pz-f"><i class="aud-pz-o" aria-hidden="true">${ico(IC_OK)}</i><span>${esc(may(t))}</span><span class="aud-pz-hecho">Hecho</span></span></li>`).join('');
    return `<div class="aud-pz-cab"><div><span class="aud-eti">${x.fase ? 'Fase' : 'Carpeta'} ${x.k}${act && act.k === x.k ? ' · vas aquí' : ''}</span><h4>${esc(x.t)}</h4><small>${x.listo ? 'Completa' : x.n ? `${x.h} de ${x.n} ${x.n === 1 ? 'paso' : 'pasos'}` : ''}${x.falta.length ? `${x.n ? ' · ' : ''}faltan ${x.falta.length}` : ''}</small></div><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="${esc(x.v)}" title="Abrir ${x.fase ? 'la fase' : 'la carpeta'} ${x.k} · ${esc(x.t)}">Abrir ${x.k}</button></div>
      ${lst ? `<ul class="aud-pz-l">${lst}</ul>` : `<p class="m-texto-suave">Nada pendiente en esta ${x.fase ? 'fase' : 'carpeta'}.</p>`}`;
  }
  function htmlPasosCar(car, act) {
    const sel = car.find(x => x.k === Z.selCar) || car[0];
    const paso = x => `<li><button type="button" role="tab" id="audPz${x.k}" class="aud-pz-b${x.listo ? ' ok' : x.curso ? ' curso' : ''}${act && act.k === x.k ? ' aqui' : ''}" data-aud-car="${x.k}" aria-selected="${x === sel}" aria-controls="audPzDet" tabindex="${x === sel ? 0 : -1}" title="Ver lo que falta en ${x.k} · ${esc(x.t)}"><span class="aud-pz-c">${x.listo ? ico(IC_OK) : x.k}</span><span class="aud-pz-t"><small class="aud-pz-nom">${esc(x.t)}</small><small class="aud-pz-n">${cuentaCar(x)}</small></span></button></li>`;
    return `<section class="aud-card aud-pz" data-aud-pasos><h3>${sel.fase ? 'Fases del trabajo' : 'Carpetas del expediente'}</h3><ol class="aud-pz-lin" role="tablist" aria-label="${sel.fase ? 'Fases del trabajo' : 'Carpetas del expediente'}">${car.map(paso).join('')}</ol>
      <div class="aud-pz-det" id="audPzDet" role="tabpanel" aria-labelledby="audPz${sel.k}">${htmlDetCar(sel, act)}</div></section>`;
  }
  function enlazarPasosCar(cn) {
    const caja = cn.querySelector('[data-aud-pasos]'); if (!caja) return;
    const elegir = (b, foco) => {
      const r = Z.car, x = r && r.car.find(y => y.k === b.dataset.audCar); if (!x) return;
      Z.selCar = x.k; const act = r.car.find(y => !y.listo);
      caja.querySelectorAll('[data-aud-car]').forEach(y => { const si = y === b; y.setAttribute('aria-selected', String(si)); y.tabIndex = si ? 0 : -1; });
      const det = caja.querySelector('#audPzDet'); det.setAttribute('aria-labelledby', b.id); det.innerHTML = htmlDetCar(x, act);
      if (foco) b.focus({ preventScroll: true });
    };
    caja.addEventListener('click', e => { const b = e.target.closest('[data-aud-car]'); if (b) elegir(b); });
    caja.addEventListener('keydown', e => {
      const b = e.target.closest('[data-aud-car]'); if (!b) return;
      const l = [...caja.querySelectorAll('[data-aud-car]')], i = l.indexOf(b);
      const j = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? i + 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? l.length - 1 : null;
      if (j == null) return; e.preventDefault(); elegir(l[(j + l.length) % l.length], true);
    });
  }
  async function calcAvance() {
    await Promise.all([leer(), ruta()]); const a = activa(); if (!a) return null;
    if (Z.car && Z.car.id === a.id) return Z.car.car;
    const S = (await estadoDe(a)).S, perm = await permanenteDe(a);
    Z.car = { id: a.id, car: carpetasDe(a, S, perm) }; return Z.car.car;
  }
  const avance = () => { const a = activa(); return a && Z.car && Z.car.id === a.id ? Z.car.car : null; };
  function htmlAnios(a, S) {
    const cur = anioAct(a, S), l = aniosEnc(a, S), ed = puedeEditar(a), jf = false && !a.fin && a.estado !== 'archivada';
    return `<div class="aud-enc-anios"><span class="aud-eti">Años del encargo</span><div class="aud-enc-anios-l">${l.map(y => y === cur ? `<span class="aud-chip ok" aria-current="true" title="El año que estás trabajando: plan, visitas e informes de ${esc(y)}">${esc(y)}${a.fin || y !== A.hoyISO().slice(0, 4) ? ' · abierto' : ' · en curso'}</span>` : `<button type="button" class="aud-chip aud-enc-anio" data-ae-anio="${esc(y)}" ${ed ? '' : 'disabled'} title="${ed ? 'Cambia al año ' + esc(y) + ': su plan, sus visitas y sus informes. El universo y los hallazgos son del encargo completo' : 'Solo ver'}">${esc(y)}</button>`).join('')}</div>${jf ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ae-terminar title="Cierra la relación con este cliente: pide la fecha y el motivo y deja la auditoría interna archivada con todo lo suyo">Terminar la relación</button>' : ''}</div>`;
  }
  function terminar(a) {
    const f = A.abrirHoja('Terminar la relación', `<div class="erp-hoja-cuerpo aud-ap"><p class="m-texto-suave">La auditoría interna de <b>${esc(a.entidad)}</b> (desde ${esc(txtMes(a.inicio))}) queda archivada con todo lo suyo: universo, planes, visitas, hallazgos e informes. No se borra nada y se puede restaurar desde Mis auditorías.</p>
      <div class="erp-campos-2"><label class="erp-campo"><span>Fecha en que termina</span><input type="date" data-tr-fecha value="${esc(A.hoyISO())}"></label></div>
      <label class="erp-campo"><span>Motivo</span><textarea data-tr-motivo rows="3" placeholder="Ej. el cliente terminó el contrato de servicios"></textarea></label></div>`,
      '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-tr-ok title="Archiva la auditoría interna con la fecha y el motivo">Terminar la relación</button>');
    f.querySelector('[data-tr-ok]').addEventListener('click', async ev => {
      const b = ev.currentTarget, fecha = f.querySelector('[data-tr-fecha]').value, motivo = f.querySelector('[data-tr-motivo]').value.trim();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) { A.aviso('Pon la fecha en que termina.'); return; }
      if (fecha.slice(0, 7) < a.inicio) { A.aviso('La fecha no puede ser antes del inicio (' + txtMes(a.inicio) + ').'); return; }
      if (!motivo) { A.aviso('Escribe el motivo.'); return; }
      b.disabled = true; b.textContent = 'Guardando…';
      try { await guardarAud(Object.assign({}, a, { fin: { fecha, motivo, por: A.S.yo.usuario || yo(), en: new Date().toISOString() }, estado: 'archivada' }), a.actualizado_en || undefined); f.remove(); A.aviso('Relación terminada el ' + txtFecha(fecha) + '. La auditoría interna quedó archivada.', 7000); await ponerActiva(null); A.ir('aud-clientes'); }
      catch (x) { b.disabled = false; b.textContent = 'Terminar la relación'; A.aviso('No se pudo guardar: ' + (x.message || x), 8000); }
    });
  }
  function htmlPanel(a, S, perm) {
    const c = A.cliDe(a.cliente_id), pr = rutaProg(a, S), car = carpetasDe(a, S, perm), act = car.find(x => !x.listo), sig = act && act.falta[0];
    const dias = a.plazo && /^\d{4}-\d{2}-\d{2}$/.test(a.plazo) ? Math.round((new Date(a.plazo + 'T00:00:00') - new Date(A.hoyISO() + 'T00:00:00')) / 864e5) : null;
    const soloVer = a.estado === 'archivada';
    Z.car = { id: a.id, car };
    if (!car.some(x => x.k === Z.selCar)) Z.selCar = act ? act.k : car[car.length - 1].k;
    return `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">${esc(nombreTipo(a))}${a.historica ? ' · histórica' : ''}${soloVer ? ' · solo ver' : ''}</span><h2>${esc(a.entidad)}</h2><p>${esCont(a) ? 'Desde ' + esc(txtMes(a.inicio)) + (a.fin ? ' · terminó el ' + esc(txtFecha(a.fin.fecha)) : (anioAct(a, S) === A.hoyISO().slice(0, 4) ? ' · año en curso ' : ' · trabajando el año ') + esc(anioAct(a, S))) + ' · auditoría interna' : a.enfoque === 'interna' ? 'Año ' + esc(a.anio) + ' · auditoría interna' : 'Ejercicio ' + esc(a.anio) + ' · ' + esc(a.marco || '')}${a.apoyo && a.auditorExterno ? ' · firma ' + esc(a.auditorExterno) : ''}</p>
        <div class="aud-barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pr.pc}" aria-label="Avance"><i style="width:${pr.pc}%"></i></div><small>${act ? `Vas en la ${act.fase ? 'fase' : 'carpeta'} <b>${act.k} · ${esc(act.t)}</b>` : car[0] && car[0].fase ? 'Todas las fases completas' : 'Todas las carpetas completas'} · ${pr.pc} % de la ruta${dias == null ? '' : dias < 0 ? ' · <b>la entrega venció</b>' : ' · entrega en ' + dias + ' días'}${(c0 => { if (!c0 || !c0.limite) return ''; const d0 = Math.round((new Date(c0.limite + 'T00:00:00') - new Date(A.hoyISO() + 'T00:00:00')) / 864e5); return c0.reabierta ? ' · <b>reabierta</b>' : d0 < 0 ? ' · <b>archivo cerrado: solo ver</b>' : d0 <= 15 ? ` · <b>el archivo se cierra en ${d0} días</b>` : ''; })(a.cierre)}</small></div>
        <div class="aud-heroe-b aud-acc">${sig && !soloVer ? `<button type="button" class="aud-btn aud-oro" data-aud-ir="${sig.v}" title="Va a la pantalla de lo primero que falta: ${esc(may(sig.t))}">${ico(IC.ruta)}Seguir con: ${esc(sig.t.length > 48 ? sig.t.slice(0, 46) + '…' : sig.t)}</button>` : ''}<span data-sug-chip="${esc(a.id)}">${(window.MonterrosoAudSug && window.MonterrosoAudSug.htmlAviso(a)) || ''}</span></div>${esCont(a) ? htmlAnios(a, S) : ''}</section>
      ${htmlPasosCar(car, act)}
      ${window.MonterrosoAudTes ? window.MonterrosoAudTes.htmlPend(a, S) : ''}
      ${a.nube ? '<div data-nb-aviso></div>' : ''}<details class="aud-card aud-mas"><summary title="Abre o cierra lo demás de esta auditoría: su carpeta, el equipo, la carpeta legal, el cliente y la ruta completa"><b>Más</b><small>Su carpeta en el disco, el equipo, la carpeta legal, el cliente${a.antes ? ', el informe de antes' : ''}${a.nube ? ', lo de la nube de AuditOS' : ''} y la ruta completa</small></summary>
        <div class="aud-kpis">
          <div class="aud-card aud-kpi"><span class="aud-eti">Avance de la ruta</span><b>${pr.pc} %</b><small>${pr.h} de ${pr.n} pasos</small></div>
          <div class="aud-card aud-kpi"><span class="aud-eti">Entrega del informe</span><b>${dias == null ? '—' : dias < 0 ? 'Venció' : dias + ' días'}</b><small>${a.plazo ? esc(a.plazo) : 'sin fecha'}</small></div>
          <div class="aud-card aud-kpi"><span class="aud-eti">Equipo</span><b>${(a.miembros || []).length}</b><small>${esc((a.miembros || []).map(m => m.nombre || m.email).join(', ') || '—')}</small></div>
        </div>
        <div class="aud-acc">${a.carpeta ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ae-carpeta-act title="Abre la carpeta de esta auditoría">Su carpeta</button>` : false ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ae-carpeta-crear title="Crea la carpeta de esta auditoría en «09 MONTERROSO - AUDITORIAS»">Crear su carpeta</button>' : ''}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="aud-ruta" title="Va a la Ruta de la auditoría con todos sus pasos">Ver la ruta completa</button>${a.nube && false && window.MonterrosoAudNube ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ae-nube-pasar title="Trae a esta auditoría lo que tiene en la nube de AuditOS">Pasar lo de la nube</button>' : ''}</div>
        ${window.MonterrosoAudAntes ? window.MonterrosoAudAntes.htmlPanel(a) : ''}${window.MonterrosoAudNube ? window.MonterrosoAudNube.htmlPanel(a) : ''}${htmlExp(a, perm)}
        ${(r => r ? `<section class="aud-card aud-al-res"><h3>Carpeta legal</h3><p>${esc(r)}</p><div class="aud-acc"><button type="button" class="aud-btn" data-aud-ir="aud-legal" title="Va a la Carpeta legal de esta auditoría">Abrir la carpeta legal</button></div></section>` : '')(window.MonterrosoAudLegal ? window.MonterrosoAudLegal.htmlResumen(a) : '')}
        <section class="aud-card"><h3>El cliente</h3>${c ? `<p><b>${esc(A.codigoFirma(c))} · ${esc(A.nombreCli(c))}</b><br>NIT ${esc(c.nit || '—')} · ${esc(A.nombreReg(c.regimen_id) || 'sin régimen')}${c.alta_borrador ? ' · en borrador' : ''}</p>` : '<p>—</p>'}
          <p class="m-texto-suave">Cifras: <b>${esc(ORIG_TXT[a.origen] || ORIG_TXT.cliente)}</b>${a.origen === 'rehacer' ? ' · <button type="button" class="m-chip-accion" data-aud-ir="aud-clierp" title="Va a Cliente contra ERP: arma la contabilidad aparte y la compara">Rehacer y comparar</button>' : ''}${false && c ? ' · <button type="button" class="m-chip-accion" data-ae-ficha title="Abre la ficha de este cliente">Ver su ficha</button>' : ''}${a.honorarios ? ' · honorarios ' + Q(a.honorarios) : ''}</p>${QA() ? QA().htmlFirma(a) : ''}</section>
      </details>`;
  }
  async function pintarPermanente(cn) {
    const T = 'Archivo permanente';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a = null, perm = null;
    try { await leer(); a = activa(); if (a) perm = await permanenteDe(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app">${htmlSinActiva()}</div>`; return; }
    const SUBS = ['01.1 Legales y constitutivos', '01.2 Accionistas y nombramientos', '01.3 Fiscales y regulatorios', '01.4 Gobierno corporativo', '01.5 Contratos a largo plazo', '01.6 Manuales politicas y organigrama', '01.7 Informes de auditorias anteriores'];
    const TXT = ['Escritura, estatutos, poderes y patentes', 'Libro de accionistas, avisos de transmisión y nombramientos (reforma al Código de Comercio)', 'RTU, inscripciones y licencias', 'Actas de asamblea y de junta directiva', 'Arrendamientos, préstamos y proveedores clave', 'Manuales, políticas contables, organigrama y manual de prevención', 'Informes de auditorías de años anteriores'];
    const legal = perm && perm.tipo === 'legal';
    cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">01 · ${esc(a.entidad)}</span><h2>Lo que no cambia cada año</h2><p>${legal ? 'Es la carpeta Legal del cliente en el servidor: se usa tal cual, sin copiar.' : perm ? 'Lo comparten todas sus auditorías. Lo legal que entrega el cliente se guarda aquí con «PBC» delante.' : 'Todavía no tiene archivo permanente.'}</p></div>
      <div class="aud-heroe-b aud-acc">${perm ? '<button type="button" class="aud-btn aud-oro" data-ap-abrir="" title="Abre la carpeta del archivo permanente de este cliente">Abrir la carpeta</button>' : false && a.estado !== 'archivada' ? '<button type="button" class="aud-btn aud-oro" data-ap-crear title="Crea el archivo permanente de este cliente; lo comparten todas sus auditorías">Crear el archivo permanente</button>' : ''}</div></section>
      ${perm && !legal ? `<section class="aud-card aud-cps"><div class="aud-cp-l">${SUBS.map((x, k) => `<div class="aud-cp"><b>${x.slice(0, 4)}</b><span><strong>${esc(x.slice(5).replace('politicas', 'políticas').replace('auditorias', 'auditorías'))}</strong><small>${esc(TXT[k])}</small></span><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ap-abrir="${esc(x)}" title="Abre la carpeta ${x.slice(0, 4)} · ${esc(x.slice(5).replace('politicas', 'políticas').replace('auditorias', 'auditorías'))}">Abrir</button></div>`).join('')}</div></section>` : ''}</div>`;
    cn.querySelectorAll('[data-ap-abrir]').forEach(b => b.addEventListener('click', async () => { try { await A.abrirCarpetaRel(perm.anio, perm.carpeta, [perm.rel, b.dataset.apAbrir].filter(Boolean).join('/')); } catch (x) { A.aviso('No se pudo abrir la carpeta: ' + x.message, 8000); } }));
    const cr = cn.querySelector('[data-ap-crear]'); if (cr) cr.addEventListener('click', async () => {
      const c = A.cliDe(a.cliente_id); if (!c) return;
      try { const r = await pedir('carpeta', { soloPermanente: true, permanente: nombrePerm(c), externo: a.apoyo ? 'Lic Arauz' : null }); await guardarAud(Object.assign({}, a, { permanente: r.permanente }), a.actualizado_en || undefined); A.aviso('Archivo permanente listo: ' + r.permanente.nombre); pintarPermanente(cn); }
      catch (x) { A.aviso('No se pudo crear: ' + x.message, 9000); }
    });
  }
  async function pintarPanel(cn) {
    cn.innerHTML = A.encabezado('AuditOS', 'Panel de trabajo') + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a = null, S = null, perm = null;
    try { await Promise.all([leer(true), ruta()]); a = activa(); if (a) { perm = await permanenteDe(a); S = (await estadoDe(a)).S; if (await marcarSolos(a, S)) { try { await guardarEstado(a); } catch (x) { } } const yh = A.hoyISO().slice(0, 4); if (esCont(a) && !a.fin && puedeEditar(a) && +yh > Math.max(+anioAct(a, S), ...Object.keys((S.int || {}).hist || {}).map(Number))) { const ant = anioAct(a, S); cambiarAnio(a, S, yh); try { await guardarEstado(a); A.aviso(`Se abrió el año ${yh} del encargo. Lo de ${ant} queda en «Años del encargo».`, 8000); } catch (x) { } } if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S, t: Date.now() }); } }
    catch (x) { cn.innerHTML = A.encabezado('AuditOS', 'Panel de trabajo') + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!cliente()) { if (A.S.vista === 'aud-inicio') A.ir('aud-clientes'); return; }
    cn.innerHTML = A.encabezado('AuditOS', 'Panel de trabajo') + `<div class="aud-app">${a ? htmlPanel(a, S, perm) : htmlSinAud()}${(() => { const c = a ? A.cliDe(a.cliente_id) : cliente(); return c && SV() ? SV().html(c, { panel: true }) : ''; })()}${M().htmlFases()}</div>`;
    enlazarPasosCar(cn); if (M().decorar) M().decorar();
    if (a && window.MonterrosoAudTes) window.MonterrosoAudTes.enlazarPend(cn, a);
    const q = s => cn.querySelector(s);
    if (q('[data-ae-carpeta-act]')) q('[data-ae-carpeta-act]').addEventListener('click', () => abrirCarpeta(a));
    if (q('[data-ae-carpeta-crear]')) q('[data-ae-carpeta-crear]').addEventListener('click', async () => { if (await crearCarpeta(a)) pintarPanel(cn); });
    if (a && a.nube && window.MonterrosoAudNube) window.MonterrosoAudNube.enlazarPanel(cn, a, () => pintarPanel(cn));
    if (q('[data-ae-nube-pasar]')) q('[data-ae-nube-pasar]').addEventListener('click', async ev => { const b = ev.currentTarget; b.disabled = true; const r = await window.MonterrosoAudNube.pasar(a); if (b.isConnected) b.disabled = false; if (r && r.n) pintarPanel(cn); });
    if (q('[data-ae-ficha]')) q('[data-ae-ficha]').addEventListener('click', () => A.verFicha(a.cliente_id));
    cn.querySelectorAll('[data-ae-exp]').forEach(b => b.addEventListener('click', async () => {
      const k = b.dataset.aeExp, e = EXP.find(x => x[0] === k);
      try { if (k === '01') await A.abrirCarpetaRel(perm.anio, perm.carpeta, perm.rel); else await A.abrirCarpetaRel(a.carpeta.anio, a.carpeta.carpeta, [a.carpeta.rel, e[2]].filter(Boolean).join('/')); }
      catch (x) { A.aviso('No se pudo abrir la carpeta: ' + x.message, 8000); }
    }));
    if (q('[data-ae-perm]')) q('[data-ae-perm]').addEventListener('click', async () => {
      const c = A.cliDe(a.cliente_id); if (!c) return;
      try { const r = await pedir('carpeta', { soloPermanente: true, permanente: nombrePerm(c), externo: a.apoyo ? 'Lic Arauz' : null }); await guardarAud(Object.assign({}, a, { permanente: r.permanente }), a.actualizado_en || undefined); A.aviso('Archivo permanente listo: ' + r.permanente.nombre); pintarPanel(cn); }
      catch (x) { A.aviso('No se pudo crear: ' + x.message, 9000); }
    });
  }

  async function pintarRuta(cn) {
    cn.innerHTML = A.encabezado('AuditOS', 'Ruta de la auditoría') + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a, S;
    try { await Promise.all([leer(), ruta()]); a = activa(); if (a) { S = (await estadoDe(a)).S; if (await marcarSolos(a, S)) { try { await guardarEstado(a); } catch (x) { } } } } catch (x) { cn.innerHTML = A.encabezado('AuditOS', 'Ruta de la auditoría') + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', 'Ruta de la auditoría') + `<div class="aud-app">${htmlSinActiva()}</div>`; return; }
    const ed = puedeEditar(a), INT = a.enfoque === 'interna', rep = INT && ed && (false || miRol(a) === 'principal');
    S.ruta = S.ruta || {}; if (INT) { S.rutaResp = S.rutaResp || {}; S.rutaPend = S.rutaPend || {}; }
    const MM = () => (a.miembros || []).filter(m => m && m.email && m.rol !== 'lector'), nomR = em => { const m = (a.miembros || []).find(x => String(x.email || '').toLowerCase() === String(em || '').toLowerCase()); return m ? (m.nombre || m.email) : em || ''; };
    const opsR = (v, vacio) => `<option value="">${esc(vacio)}</option>` + MM().map(m => { const em = String(m.email).toLowerCase(); return `<option value="${esc(em)}" ${String(v || '').toLowerCase() === em ? 'selected' : ''}>${esc(m.nombre || m.email)}</option>`; }).join('');
    const respPaso = p => ((S.ruta[p[0]] || {}).resp) || S.rutaResp[p[1]] || '';
    const fdlR = f => { const x = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return x ? `${x[3]}/${x[2]}/${x[1]}` : ''; };
    const sincPend = async () => {
      if (!INT || !A.pendAud) return; const P = rutaPasos(a), [FA] = rutaFases(a), hecho = id => (S.ruta[id] || {}).e === 'hecho', quiere = {};
      FA.forEach((fn, fi) => { const em = S.rutaResp[fi]; if (!em) return; const ps = P.filter(p => p[1] === fi && !((S.ruta[p[0]] || {}).resp && (S.ruta[p[0]] || {}).resp !== em)); quiere['f' + fi] = { em, fin: ps.every(p => hecho(p[0])), t: `M ONE Assurance · ${a.entidad}: etapa ${fi + 1}, ${fn}`, d: `Eres responsable de la etapa ${fi + 1} (${fn}) de la Ruta de M ONE Assurance de ${a.entidad}: ${ps.map(p => p[2]).join(', ')}. Se marca en AuditOS › Panel de trabajo › Ruta completa.` }; });
      P.forEach(p => { const r = (S.ruta[p[0]] || {}).resp; if (!r || r === S.rutaResp[p[1]]) return; quiere['p' + p[0]] = { em: r, fin: hecho(p[0]), t: `M ONE Assurance · ${a.entidad}: ${p[2]}`, d: `Paso ${p[1] + 1} de la Ruta de M ONE Assurance de ${a.entidad}. Se marca en AuditOS › Panel de trabajo › Ruta completa.` }; });
      let err = '';
      for (const k of new Set(Object.keys(S.rutaPend).concat(Object.keys(quiere)))) {
        const ya = S.rutaPend[k], q = quiere[k];
        try {
          if (!q) { if (ya) { await A.pendAud({ id: ya.id, borrar: true }); delete S.rutaPend[k]; } continue; }
          if (q.fin) { if (ya && !ya.fin) { await A.pendAud({ id: ya.id, estado: 'hecho' }); ya.fin = true; } continue; }
          if (ya && ya.em === q.em && !ya.fin) continue;
          if (ya && ya.em !== q.em) await A.pendAud({ id: ya.id, borrar: true });
          const r = await A.pendAud({ id: ya && ya.em === q.em ? ya.id : null, email: q.em, titulo: q.t, detalle: q.d, cliente_id: a.cliente_id, fecha_limite: null });
          if (r && r.id) S.rutaPend[k] = { id: r.id, em: q.em, fin: false };
        } catch (x) { err = x.message || String(x); }
      }
      if (err) A.aviso('Quedó guardado, pero no se pudo avisar en Mi día: ' + err, 8000);
    };
    const dibujar = () => {
      const P = rutaPasos(a), [FA, FR] = rutaFases(a), pr = rutaProg(a, S), est = id => ((S.ruta || {})[id] || {}).e || '';
      if (!Z.ruta.abiertas) Z.ruta.abiertas = new Set([pr.sig ? pr.sig[1] : 0]);
      const paso = (p, fi, k) => { const e = est(p[0]), o = (S.ruta || {})[p[0]] || {}, nota = o.n || '', v = ({ e08: 'aud-cliente', e16: 'aud-ci' })[p[0]] || VISTA[p[5]], mo = MODELO[p[7]], rp = INT ? respPaso(p) : '', mdt = INT && p[0] === 'i01', md = S.mandato || {};
        const ab = Z.ruta.det && Z.ruta.det.has(p[0]);
        return `<div class="aud-rp ${e}"><button type="button" class="aud-rp-chk ${e}" data-ar-set="${esc(p[0])}" ${ed ? '' : 'disabled'} aria-label="Cambiar estado: pendiente, en curso, hecho" title="${ed ? (e === 'hecho' ? 'Lo regresa a pendiente' : e === 'curso' ? 'Lo marca como hecho' : 'Lo marca en curso') : 'Solo ver: no puedes cambiar la ruta'}">${e === 'hecho' ? '✓' : e === 'curso' ? '◐' : ''}</button>
          <div class="aud-rp-b"><div class="aud-rp-l"><button type="button" class="aud-rp-t" data-ar-det="${esc(p[0])}" aria-expanded="${!!ab}" title="${ab ? 'Cierra la explicación y la nota' : 'Ve la explicación, la base normativa y la nota de este paso'}"><span>${fi + 1}.${k}</span> <b>${esc(p[2])}</b> <span class="aud-chip ${e === 'hecho' ? 'ok' : e === 'curso' ? 'medio' : ''}">${e === 'hecho' ? 'Hecho' : e === 'curso' ? 'En curso' : 'Pendiente'}</span>${nota ? '<small class="aud-rp-nn">Con nota</small>' : ''}${mdt && md.firmado ? '<span class="aud-chip ok">Firmado</span>' : ''}<svg class="aud-rp-fl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
          ${INT ? `<small class="aud-rp-quien">${rp ? 'Lo hace: ' + esc(nomR(rp)) + (o.resp ? '' : ' (responsable de la etapa)') : 'Sin responsable: escógelo arriba, en «Responsable de la etapa»'}${e === 'hecho' && (o.porN || o.por) ? ' · hecho por ' + esc(o.porN || nomR(o.por)) + (o.f ? ' el ' + esc(fdlR(o.f)) : '') : e === 'curso' && (o.porN || o.por) ? ' · lo empezó ' + esc(o.porN || nomR(o.por)) : ''}${rep ? ` <button type="button" class="m-icono-btn aud-in-lapiz aud-rp-lap" data-ar-lapiz="${esc(p[0])}" title="Da este paso a otra persona, distinta del responsable de la etapa" aria-expanded="${Z.ruta.lap === p[0]}" aria-label="Cambiar quién está a cargo de ${esc(p[2])}"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></button>` : ''}</small>` : ''}
          <div class="aud-acc">${mdt ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ar-mandato title="${md.firmado ? 'Abre el mandato: verlo, cambiarlo o subir otro firmado' : 'Arma el mandato con los datos del cliente, lo guarda en PDF y después se sube firmado'}">${md.firmado ? 'Ver el mandato' : md.pdf ? 'Subir el firmado' : 'Hacer el mandato'}</button>` : ''}${v ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="${v}" title="Va a la pantalla de este paso">Abrir</button>` : ''}${mo ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="${mo}" title="${mo === 'aud-propuestas' ? 'Va a la propuesta de la firma para este cliente' : 'Va al contrato y al requerimiento de información'}">${mo === 'aud-propuestas' ? 'Propuesta Monterroso' : 'Contrato y requerimiento'}</button>` : ''}</div></div>
          <div class="aud-rp-det" ${ab ? '' : 'hidden'}><p>${esc(p[3])}</p><small class="aud-rp-ley">${esc(p[4])}</small>
          <input class="aud-rp-nota" data-ar-nota="${esc(p[0])}" value="${esc(nota)}" placeholder="Nota de este paso (qué hiciste, qué falta)" ${ed ? '' : 'disabled'} aria-label="Nota del paso">${INT && window.MonterrosoIA ? `<div class="aud-rp-ia"><span class="aud-rp-ia-t">IA Monterroso</span><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ar-ia="explicar" data-ar-iap="${esc(p[0])}" title="La IA te explica qué es este paso, qué norma lo pide y cómo hacerlo en esta auditoría">Explícame este paso</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ar-ia="borrador" data-ar-iap="${esc(p[0])}" title="La IA arma un borrador con los datos del cliente; tú lo revisas antes de usarlo">Hazme un borrador</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ar-ia="revisar" data-ar-iap="${esc(p[0])}" title="La IA revisa lo que ya tiene la auditoría contra lo que pide la norma para este paso">Revisa lo que hice</button></div>${o.ia ? `<button type="button" class="aud-chip ok aud-rp-iab" data-ar-iaver="${esc(p[0])}" title="Abre el borrador que aprobaste para este paso">Borrador aprobado · ${esc(fdlR(o.ia.en))}</button>` : ''}` : ''}${rep && Z.ruta.lap === p[0] ? `<label class="erp-campo aud-rp-resp"><span>A cargo de este paso</span><select data-ar-presp="${esc(p[0])}">${opsR(o.resp, S.rutaResp[p[1]] ? 'El de la etapa · ' + nomR(S.rutaResp[p[1]]) : '— El de la etapa (sin asignar) —')}</select></label>` : ''}</div></div></div>`; };
      cn.querySelector('[data-ar-cuerpo]').innerHTML = `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">${a.enfoque === 'interna' ? 'Ruta de M ONE Assurance' : 'Ruta de la auditoría externa'} · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>${a.enfoque === 'interna' ? 'Del mandato al seguimiento' : 'De la aceptación al archivo final'}</h2>
        <div class="aud-barra"><i style="width:${pr.pc}%"></i></div><small>${pr.h} de ${pr.n} pasos hechos · ${pr.pc} %</small></div></section>
        ${INT ? `<section class="aud-card aud-rt-ayuda"><h3>Cómo se usa</h3><ol><li><b>Qué es.</b> Lo que piden las Normas Globales del IIA, en orden: 8 etapas con sus pasos.</li><li><b>Quién.</b> Cada etapa tiene un responsable del equipo; le aparece en Mi día hasta que sus pasos estén hechos. Con el lápiz se le da un paso suelto a otra persona.</li><li><b>Cómo.</b> Toca el círculo: la primera vez queda «En curso» y la segunda «Hecho»; se guarda quién lo marcó y cuándo. «Abrir» lleva a la pantalla donde se hace y la nota es para lo que hiciste o lo que falta.</li></ol>${rep ? '' : '<p class="m-texto-suave">Solo el auditor principal o Administración reparten las etapas.</p>'}</section>` : ''}
        ${FA.map((fn, fi) => { const ps = P.filter(p => p[1] === fi); if (!ps.length) return ''; const h = ps.filter(p => est(p[0]) === 'hecho').length, ab = Z.ruta.abiertas.has(fi);
          return `<section class="aud-card aud-rf ${h === ps.length ? 'ok' : ''}"><button type="button" class="aud-rf-h" data-ar-fase="${fi}" aria-expanded="${ab}" title="${ab ? 'Cierra los pasos de esta etapa' : 'Abre los pasos de esta etapa'}"><span class="aud-fk">${fi + 1}</span><span class="aud-ft"><b>${esc(fn)}</b><small>${esc(FR[fi])}${INT ? ' · ' + (S.rutaResp[fi] ? 'a cargo de ' + esc(nomR(S.rutaResp[fi])) : 'sin responsable') : ''}</small></span><span class="aud-chip">${h}/${ps.length}</span></button>${ab ? `<div class="aud-rf-pasos">${INT && rep ? `<div class="aud-rf-resp"><label class="erp-campo"><span>Responsable de la etapa</span><select data-ar-eresp="${fi}">${opsR(S.rutaResp[fi], '— Sin responsable —')}</select></label><small class="m-texto-suave">Le aparece en Mi día hasta que los pasos de la etapa estén hechos.</small></div>` : ''}${ps.map((p, k) => paso(p, fi, k + 1)).join('')}</div>` : ''}</section>`; }).join('')}
        <p class="m-texto-suave">La base normativa se cita como referencia: verifica la vigencia y el texto vigente antes de citarla en un documento al cliente.${ed ? '' : ' Solo ver: no eres parte del equipo o tu rol es «Solo ver».'}</p>`;
    };
    cn.innerHTML = A.encabezado('AuditOS', 'Ruta de la auditoría') + '<div class="aud-app" data-ar-cuerpo></div>';
    dibujar();
    const guardar = async () => { try { await guardarEstado(a); } catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona cambió la ruta mientras la tenías abierta: vuelve a abrirla para ver lo suyo.' : 'No se pudo guardar: ' + x.message, 9000); } };
    const caja = cn.querySelector('[data-ar-cuerpo]');
    caja.addEventListener('click', async e => {
      const dt = e.target.closest('[data-ar-det]'); if (dt) { Z.ruta.det = Z.ruta.det || new Set(); const id = dt.dataset.arDet, ab = !Z.ruta.det.has(id); if (ab) Z.ruta.det.add(id); else Z.ruta.det.delete(id); dt.setAttribute('aria-expanded', String(ab)); dt.title = ab ? 'Cierra la explicación y la nota' : 'Ve la explicación, la base normativa y la nota de este paso'; const d = dt.closest('.aud-rp').querySelector('.aud-rp-det'); if (d) d.hidden = !ab; return; }
      const f = e.target.closest('[data-ar-fase]'); if (f) { const n = +f.dataset.arFase; if (Z.ruta.abiertas.has(n)) Z.ruta.abiertas.delete(n); else Z.ruta.abiertas.add(n); dibujar(); return; }
      const s = e.target.closest('[data-ar-set]'); if (s && ed) { const o = S.ruta[s.dataset.arSet] = S.ruta[s.dataset.arSet] || {}; o.e = !o.e ? 'curso' : o.e === 'curso' ? 'hecho' : ''; o.manual = true; delete o.auto; if (o.e) { o.por = yo(); o.porN = (A.S.yo && A.S.yo.usuario) || yo(); } else { delete o.por; delete o.porN; } if (o.e === 'hecho') o.f = A.hoyISO(); else delete o.f; dibujar(); await sincPend(); await guardar(); return; }
      const lp = e.target.closest('[data-ar-lapiz]'); if (lp) { const id = lp.dataset.arLapiz; Z.ruta.det = Z.ruta.det || new Set(); if (Z.ruta.lap === id) { Z.ruta.lap = null; dibujar(); return; } Z.ruta.lap = id; Z.ruta.det.add(id); dibujar(); const sl = caja.querySelector(`[data-ar-presp="${CSS.escape(id)}"]`); if (sl) sl.focus({ preventScroll: true }); return; }
      const iab = e.target.closest('[data-ar-ia]'); if (iab) { pedirIA(iab, iab.dataset.arIa, iab.dataset.arIap); return; }
      const iav = e.target.closest('[data-ar-iaver]'); if (iav) { const o = S.ruta[iav.dataset.arIaver] || {}; if (o.ia) verBorrador(iav.dataset.arIaver, o.ia); return; }
      if (e.target.closest('[data-ar-mandato]') && window.MonterrosoAudMandato) { window.MonterrosoAudMandato.abrir({ A, a, S, ed, guardar: async () => { await sincPend(); await guardar(); return true; }, listo: dibujar }); return; }
    });
    const ctxIA = (id, modo, pedido) => {
      const P = rutaPasos(a), [FA] = rutaFases(a), p = P.find(x => x[0] === id), o = S.ruta[id] || {}, c = A.cliDe(a.cliente_id), I = S.int || {}, md = S.mandato || {}, t = (v, n) => String(v == null ? '' : v).slice(0, n || 400);
      return { modo, pedido: t(pedido, 800), paso: { id, etapa: `${p[1] + 1}. ${FA[p[1]]}`, titulo: p[2], desc: p[3], norma: p[4], nota: t(o.n), estado: o.e || 'pendiente', responsable: nomR(respPaso(p)) },
        cliente: { nombre: c ? A.nombreCli(c) : a.entidad || '', nit: (c && c.nit) || '', giro: t(c && (c.giro || c.actividad_economica || c.actividad), 200) },
        auditoria: { forma: I.forma || 'completa', desde: a.inicio || a.anio || '', equipo: (a.miembros || []).map(m => ({ nombre: m.nombre || m.email, rol: m.rol })),
          mandato: md.proposito || md.autoridad ? { proposito: t(md.proposito, 800), autoridad: t(md.autoridad, 600), responsabilidades: t(md.resp, 800), independencia: t(md.indep, 600), reporta_funcional: t(md.funcional, 120), reporta_administrativo: t(md.administrativo, 120), aprobado_por: t(md.aprueba, 120), firmado: !!md.firmado } : null,
          universo: (I.u || []).filter(x => !x.q).slice(0, 50).map(x => ({ n: t(x.n, 120), tipo: x.t || '', responsable: t(x.resp, 80), impacto: +x.imp || 0, probabilidad: +x.prob || 0 })),
          hallazgos: (I.hal || []).filter(h => !h.q).slice(0, 40).map(h => ({ n: h.n, titulo: t(h.titulo, 200), acciones: (h.acc || []).filter(z => !z.q).length })),
          pasos: P.map(x => ({ id: x[0], titulo: x[2], estado: (S.ruta[x[0]] || {}).e || 'pendiente', nota: t((S.ruta[x[0]] || {}).n, 200) })).filter(x => x.estado !== 'pendiente' || x.nota) } };
    };
    const verLey = (doc, fuente) => { const L = window.MonterrosoLeyes, l = L && (L.TEMAS || []).flatMap(t => t.leyes || []).find(x => x.archivo === doc || (x.otras || []).some(o => o[1] === doc)), m = /(?:art[íi]culo|art\.|p[áa]rrafo|par\.)\s*(\d+[a-z]?(?:\.\d+)*)/i.exec(String(fuente || '')); if (l && A.abrirLey) A.abrirLey(l.id, m ? m[1] : null); else if (A.buscarLey) A.buscarLey(String(doc || '').replace(/\.md$/i, '')); else A.aviso('Recarga el ERP para abrir la biblioteca de leyes.'); };
    const TIT_IA = { explicar: 'Te lo explica la IA', borrador: 'Borrador de la IA', revisar: 'Revisión de la IA' };
    async function pedirIA(b, modo, id) {
      const p = rutaPasos(a).find(x => x[0] === id); if (!p || b.disabled) return;
      const pedido = '';
      b.disabled = true; const tx0 = b.textContent; b.textContent = 'Pensando…';
      let r; try { r = await window.MonterrosoIA.leer('ruta-int', [{ tipo: 'texto', texto: JSON.stringify(ctxIA(id, modo, pedido)) }]); } catch (x) { b.disabled = false; b.textContent = tx0; A.aviso('La IA no respondió: ' + (x.message || x), 8000); return; }
      b.disabled = false; b.textContent = tx0;
      hojaIA(p, modo, (r && r.datos) || {}, r);
    }
    const lista = l => l && l.length ? `<ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
    const parrafos = t => String(t || '').split(/\n{2,}/).map(x => `<p>${esc(x).replace(/\n/g, '<br>')}</p>`).join('');
    function hojaIA(p, modo, d, r) {
      const EST = { ok: ['ok', 'Ya está'], falta: ['mal', 'Falta'], mejorar: ['medio', 'Mejorar'] }, md = d.mandato || {}, hayMd = p[0] === 'i01' && (md.proposito || md.autoridad);
      const cuerpo = `<div class="erp-hoja-cuerpo aud-ia-h">
        <p class="m-texto-suave">${esc(p[2])} · ${modo === 'borrador' ? 'Es un borrador: revísalo y cámbialo antes de usarlo. Nada se guarda si no lo apruebas.' : 'Es una ayuda de la IA: verifica lo que cita antes de usarlo con el cliente.'}</p>
        ${d.explica ? `<section><h4>Qué es</h4>${parrafos(d.explica)}</section>` : ''}
        ${d.como && d.como.length ? `<section><h4>Cómo hacerlo aquí</h4><ol>${d.como.map(x => `<li>${esc(x)}</li>`).join('')}</ol></section>` : ''}
        ${d.borrador && d.borrador.texto ? `<section><h4>${esc(d.borrador.titulo || 'Borrador')}</h4><textarea class="aud-ia-txt" rows="14" data-ia-txt aria-label="Borrador para revisar" ${ed ? '' : 'readonly'}>${esc(d.borrador.texto)}</textarea></section>` : ''}
        ${hayMd ? `<section><h4>Para el mandato</h4><div class="aud-fe-f"><span>Propósito:</span><b>${esc(md.proposito)}</b></div><div class="aud-fe-f"><span>Autoridad:</span><b>${esc(md.autoridad)}</b></div><div class="aud-fe-f"><span>Responsabilidades:</span><b>${esc(md.responsabilidades)}</b></div><div class="aud-fe-f"><span>Independencia:</span><b>${esc(md.independencia)}</b></div></section>` : ''}
        ${d.revision && d.revision.length ? `<section><h4>Lo que pide la norma</h4><ul class="aud-ia-rev">${d.revision.map(x => { const e2 = EST[x.estado] || EST.falta; return `<li><span class="aud-chip ${e2[0]}">${e2[1]}</span> <b>${esc(x.punto)}</b>${x.detalle ? `<small>${esc(x.detalle)}</small>` : ''}</li>`; }).join('')}</ul></section>` : ''}
        ${d.faltan && d.faltan.length ? `<section><h4>Lo que falta conseguir</h4>${lista(d.faltan)}</section>` : ''}
        ${d.citas && d.citas.length ? `<section><h4>Normas que usó</h4><ul>${d.citas.map(x => `<li><b>${esc(x.fuente)}</b>${x.detalle ? ': ' + esc(x.detalle) : ''}${x.texto ? `<small class="aud-ia-cita">«${esc(x.texto)}»${x.doc ? ' · ' + esc(String(x.doc).replace(/\.md$/i, '')) : ''}</small>` : ''}${x.doc ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm aud-ia-ver" data-ia-ley="${esc(x.doc)}" data-ia-fte="${esc(x.fuente || '')}" title="Abre este documento en Leyes y normas de la firma">Ver</button>` : ''}</li>`).join('')}</ul></section>` : ''}
        ${d.nota ? `<p class="m-texto-suave">${esc(d.nota)}</p>` : ''}
        <p class="m-texto-suave aud-ia-costo">${r && r.cache ? 'Ya se había pedido igual: no costó nada.' : r && r.usd != null ? `Costó USD ${Number(r.usd).toFixed(3)} de la IA Monterroso.` : ''}</p></div>`;
      const pie = `${d.borrador && d.borrador.texto ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ia-copiar title="Copia el borrador para pegarlo donde lo necesites">Copiar</button>` : ''}${hayMd && ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ia-md title="Abre el mandato con estos textos puestos; nada se guarda hasta que tú le des Guardar ahí">Pasar al mandato</button>` : ''}${d.borrador && d.borrador.texto && ed ? `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-ia-ok title="Guarda el borrador, como lo dejaste, en este paso de la Ruta; queda con tu nombre y la fecha">Aprobar y guardar en el paso</button>` : ''}`;
      const f = A.abrirHoja(`${TIT_IA[modo]} · ${p[2]}`, cuerpo, pie);
      const cerrar = () => { const fo = f.closest('.erp-hoja-fondo'); (fo || f).remove(); };
      f.querySelectorAll('[data-ia-ley]').forEach(b => b.addEventListener('click', () => { cerrar(); verLey(b.dataset.iaLey, b.dataset.iaFte); }));
      const bc = f.querySelector('[data-ia-copiar]'); if (bc) bc.addEventListener('click', async () => { try { await navigator.clipboard.writeText(f.querySelector('[data-ia-txt]').value); A.aviso('Borrador copiado.'); } catch (x) { A.aviso('No se pudo copiar: selecciona el texto y cópialo.'); } });
      const bm = f.querySelector('[data-ia-md]'); if (bm) bm.addEventListener('click', () => { cerrar(); window.MonterrosoAudMandato.abrir({ A, a, S, ed, propuesta: { proposito: md.proposito || '', autoridad: md.autoridad || '', resp: md.responsabilidades || '', indep: md.independencia || '' }, guardar: async () => { await sincPend(); await guardar(); return true; }, listo: dibujar }); });
      const bo = f.querySelector('[data-ia-ok]'); if (bo) bo.addEventListener('click', async () => { const tx = f.querySelector('[data-ia-txt]').value.trim(); if (!tx) { A.aviso('El borrador está vacío.'); return; } const o = S.ruta[p[0]] = S.ruta[p[0]] || {}; o.ia = { titulo: (d.borrador && d.borrador.titulo) || p[2], texto: tx, en: A.hoyISO(), por: (A.S.yo && A.S.yo.usuario) || yo() }; if (!o.e) { o.e = 'curso'; o.por = yo(); o.porN = (A.S.yo && A.S.yo.usuario) || yo(); } cerrar(); dibujar(); await sincPend(); await guardar(); A.aviso('Borrador guardado en el paso. Márcalo «Hecho» cuando esté revisado.', 5000); });
    }
    function verBorrador(id, b) {
      const p = rutaPasos(a).find(x => x[0] === id);
      const f = A.abrirHoja(`${esc(b.titulo || 'Borrador')} · aprobado`, `<div class="erp-hoja-cuerpo aud-ia-h"><p class="m-texto-suave">Aprobado por ${esc(b.por || '')} el ${esc(fdlR(b.en))}. Paso: ${esc(p ? p[2] : id)}.</p><textarea class="aud-ia-txt" rows="16" data-ia-txt aria-label="Borrador aprobado" ${ed ? '' : 'readonly'}>${esc(b.texto)}</textarea></div>`,
        `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ia-copiar title="Copia el texto">Copiar</button>${ed ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ia-quitar title="Quita este borrador del paso">Quitar</button><button type="button" class="m-btn m-btn-primario m-btn-sm" data-ia-ok title="Guarda los cambios del texto">Guardar</button>' : ''}`);
      const cerrar = () => { const fo = f.closest('.erp-hoja-fondo'); (fo || f).remove(); };
      f.querySelector('[data-ia-copiar]').addEventListener('click', async () => { try { await navigator.clipboard.writeText(f.querySelector('[data-ia-txt]').value); A.aviso('Copiado.'); } catch (x) { A.aviso('No se pudo copiar: selecciona el texto y cópialo.'); } });
      const bq = f.querySelector('[data-ia-quitar]'); if (bq) bq.addEventListener('click', () => A.confirmar('¿Quitar el borrador de este paso?', 'Se quita el texto aprobado; el paso y su nota se quedan.', 'Quitar', async () => { delete (S.ruta[id] || {}).ia; cerrar(); dibujar(); await guardar(); }));
      const bo = f.querySelector('[data-ia-ok]'); if (bo) bo.addEventListener('click', async () => { const o = S.ruta[id] || {}; if (o.ia) o.ia.texto = f.querySelector('[data-ia-txt]').value; cerrar(); await guardar(); A.aviso('Guardado.'); });
    }
    caja.addEventListener('change', async e => {
      const er = e.target.closest('[data-ar-eresp]'); if (er && rep) { const fi = +er.dataset.arEresp; if (er.value) S.rutaResp[fi] = er.value; else delete S.rutaResp[fi]; dibujar(); await sincPend(); await guardar(); if (er.value) A.aviso(`${nomR(er.value)} queda a cargo de la etapa ${fi + 1}; le aparece en Mi día.`); return; }
      const pr2 = e.target.closest('[data-ar-presp]'); if (pr2 && rep) { const o = S.ruta[pr2.dataset.arPresp] = S.ruta[pr2.dataset.arPresp] || {}; if (pr2.value) o.resp = pr2.value; else delete o.resp; Z.ruta.lap = null; dibujar(); await sincPend(); await guardar(); return; }
      const i = e.target.closest('[data-ar-nota]'); if (!i || !ed) return; const o = S.ruta[i.dataset.arNota] = S.ruta[i.dataset.arNota] || {}; o.n = i.value; await guardar(); });
  }

  function clientesAud() {
    sincMod(); const por = new Map(); Z.auds.filter(enMod).forEach(a => { const l = por.get(String(a.cliente_id)) || []; l.push(a); por.set(String(a.cliente_id), l); });
    const reg = regAuditorias(), extra = esAssur() ? [] : (A.S.clientes || []).filter(c => !por.has(String(c.id)) && (A.tieneAuditoria ? A.tieneAuditoria(c) : !!reg && String(c.regimen_id) === String(reg.id)));
    return [...por.keys()].map(id => ({ c: A.cliDe(id), l: audsDe(id) })).concat(extra.map(c => ({ c, l: [] }))).filter(x => x.c).sort((x, y) => MonterrosoOrden.cli(x.c, y.c));
  }
  async function pintarEscoger(cn) {
    sincMod(); const INT = esAssur(), T = 'Clientes', jf = false, nueva = jf ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-esc-nueva title="Crea una ${INT ? 'auditoría interna' : 'auditoría'} con su carpeta; al crearla entras a su cliente">${INT ? 'Nueva auditoría interna' : 'Nueva auditoría'}</button>` : '';
    cn.innerHTML = A.encabezado('AuditOS', T, nueva) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    try { await Promise.all([leer(true), ruta(), SV() ? SV().cargar() : null]); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    const ult = Z.cli, todas = clientesAud(), filas = todas.filter(x => String(x.c.id) === ult).concat(todas.filter(x => String(x.c.id) !== ult));
    const resumen = l => { const ac = l.filter(a => a.estado !== 'archivada'), ar = l.length - ac.length; return l.length ? `${ac.length ? ac.map(a => esCont(a) ? 'interna desde ' + esc(txtMes(a.inicio)) : esc(a.anio)).join(', ') : 'Sin activas'}${ar ? ` · ${ar} archivada${ar > 1 ? 's' : ''}` : ''}` : 'Sin auditorías'; };
    cn.innerHTML = A.encabezado('AuditOS', T, nueva) + `<div class="aud-app aud-esc"><section class="aud-card aud-esc-cab"><span class="aud-eti">Todos los clientes</span><h2>¿Con qué cliente vas a trabajar?</h2>
      <label class="erp-buscar-local aud-esc-q"><span class="sr-only">Buscar cliente</span><input type="search" data-esc-q placeholder="NIT, nombre o teléfono"></label></section>
      <div class="aud-apl-lista aud-esc-l" data-esc-lista></div></div>`;
    const tar = x => { const on = String(x.c.id) === ult, nom = A.nombreCli(x.c);
      return `<article class="aud-apl-tar aud-esc-tar${on ? ' on' : ''}"><div class="aud-apl-t"><b>${esc(A.codigoFirma(x.c))} · ${esc(nom)}</b><small>NIT ${esc(x.c.nit || '—')} · ${esc(A.nombreReg(x.c.regimen_id) || 'sin régimen')} · ${resumen(x.l)}</small>${SV() ? SV().chips(x.c) : ''}</div>
        <div class="aud-apl-d">${on ? '<span class="aud-chip ok">El último que trabajaste</span>' : ''}</div>
        <div class="aud-enc-acc">${jf ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-esc-ficha="${esc(x.c.id)}" title="Abre la ficha de ${esc(nom)} en el ERP">Ficha</button>` : ''}<button type="button" class="m-btn ${on ? 'm-btn-primario' : 'm-btn-secundario'} m-btn-sm" data-esc-entrar="${esc(x.c.id)}" title="Entra a ${esc(nom)}: su Panel de trabajo y sus carpetas 00 a 06">Entrar</button></div></article>`; };
    const dibujar = q => { q = norm(q); const l = filas.filter(x => !q || norm(A.textoCli(x.c)).includes(q));
      cn.querySelector('[data-esc-lista]').innerHTML = l.length ? l.map(tar).join('') : A.vacio(filas.length ? 'Nada coincide' : INT ? 'Sin clientes de auditoría interna' : 'Sin clientes de auditoría', filas.length ? 'Busca por NIT, nombre, nombre comercial o teléfono.' : jf ? (INT ? 'Toca «Nueva auditoría interna».' : 'Toca «Nueva auditoría» o gana una propuesta.') : 'Cuando te agreguen al equipo de una auditoría, su cliente aparece aquí.'); };
    dibujar('');
    cn.querySelector('[data-esc-q]').addEventListener('input', e => dibujar(e.target.value));
    cn.querySelector('[data-esc-lista]').addEventListener('click', async e => { const fi = e.target.closest('[data-esc-ficha]'); if (fi) { A.verFicha(fi.dataset.escFicha); return; } const b = e.target.closest('[data-esc-entrar]'); if (!b || b.disabled) return; b.disabled = true; await ponerCliente(b.dataset.escEntrar); A.ir('aud-inicio'); });
    const nv = cn.querySelector('[data-esc-nueva]'); if (nv) nv.addEventListener('click', () => hojaNueva());
  }
  function htmlSinAud() {
    const c = cliente(), l = c ? audsDe(c.id) : [];
    return `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">${c ? esc(A.codigoFirma(c)) + ' · NIT ' + esc(c.nit || '—') : 'Este cliente'}</span><h2>${c ? esc(A.nombreCli(c)) : 'Cliente'}</h2><p>${l.length ? 'Escoge el ejercicio que vas a trabajar. También se cambia arriba, en «Ejercicio».' : false ? 'Todavía no tiene auditoría. Créala aquí o arma primero su propuesta.' : 'Todavía no tiene auditoría.'}</p></div>
      <div class="aud-heroe-b aud-acc">${l.slice(0, 3).map((a, k) => `<button type="button" class="${k ? 'm-btn m-btn-secundario m-btn-sm' : 'aud-btn aud-oro'}" data-ae-abrir2="${esc(a.id)}" title="Abre la auditoría ${esc(etiqAno(a).toLowerCase())}${a.estado === 'archivada' ? ' (archivada: solo ver)' : ''}">${esc(etiqAno(a))}</button>`).join('')}${!l.length && false && c ? `<button type="button" class="aud-btn aud-oro" data-ae-nueva-cli="${esc(c.id)}" title="Abre la ventana para crear la auditoría de este cliente">Nueva auditoría</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="aud-propcli" title="Va a la propuesta de este cliente">Su propuesta</button>` : ''}</div></section>`;
  }


  const honTxt = a => { const h = Math.round((Number(a.honorarios) || 0) * 100) / 100, p = ((a.cobro && a.cobro.pagos) || []).reduce((t, x) => t + (Number(x.monto) || 0), 0) + (Number(((window.MonterrosoServPag && window.MonterrosoServPag(a.id)) || {}).monto) || 0), s = Math.round((h - p) * 100) / 100; return 'honorarios ' + A.Q(h).replace(' ', '\u00a0') + (s > 0.004 ? ' · saldo ' + A.Q(s).replace(' ', '\u00a0') : ' · pagados'); };
  function htmlFicha(c, dash) { const b = htmlFicha0(c, dash); return !dash && b !== '' && SV() ? SV().html(c) + b : !dash && c && Z.leido && SV() && M() && M().puede() ? SV().html(c) : b; }
  function htmlFicha0(c, dash) {
    if (!c || !M() || !M().puede() || !Z.leido) return '';
    const l = Z.auds.filter(a => String(a.cliente_id) === String(c.id));
    if (!l.length) return !dash && false ? `<p class="m-texto-suave">${A.tieneAuditoria && A.tieneAuditoria(c) ? 'Lleva el servicio de auditoría; todavía sin auditorías.' : 'Sin auditorías.'}</p><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ae-nueva-cli="${esc(c.id)}" title="Abre la ventana para crear una auditoría de este cliente">Nueva auditoría</button>` : '';
    return `<div class="aud-fi">${l.map(a => { const S = Z.estado && Z.estado.auditoria_id === a.id ? Z.estado.S : null, pr = S && RUTA ? rutaProg(a, S) : null;
      const lg = window.MonterrosoAudLegal ? window.MonterrosoAudLegal.htmlResumen(a) : '';
      return `<div class="aud-fi-a"><span><b>${esc(a.anio)} · ${esc(nombreTipo(a))}</b><small>${a.estado === 'archivada' ? 'Archivada' : 'Activa'}${pr ? ' · ruta ' + pr.pc + ' %' : ''}${a.carpeta ? ' · ' + esc(a.carpeta.nombre) : ''}${lg ? ' · carpeta legal: ' + esc(lg) : ''}${false && Number(a.honorarios) && A.Q ? ' · ' + honTxt(a) : ''}</small></span>${a.estado === 'archivada' ? '' : `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ae-abrir2="${esc(a.id)}" title="La deja como tu auditoría abierta y va a su Panel de trabajo">Abrir</button>`}</div>`; }).join('')}</div>`;
  }
  const COB_T = [['completa', 'Completa', 'Precio por encargo'], ['parcial', 'Parcial (algunas áreas)', 'Precio por encargo'], ['inspecciones', 'Inspecciones', 'Cuota por mes'], ['evento', 'Por evento', 'Precio fijo']];
  const cobTxt = k => (COB_T.find(t => t[0] === k) || COB_T[0])[1];
  const masMes = (f, n) => { const [y, m, d] = String(f).split('-').map(Number), t = new Date(Date.UTC(y, m - 1 + n, 1)), u = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate(); return `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, '0')}-${String(Math.min(d, u)).padStart(2, '0')}`; };
  function cobCalc(o) {
    const r2 = n => Math.round((Number(n) || 0) * 100) / 100, ins = o.tipo === 'inspecciones';
    const cuota = ins ? r2((Number(o.visitas) || 0) * (Number(o.horas) || 0) * (Number(o.tarifa) || 0)) : 0;
    const n = Math.max(1, Math.min(60, Math.round(Number(ins ? o.meses : o.pagos) || 1)));
    const total = ins ? r2(cuota * n) : r2(o.monto), una = ins ? cuota : r2(Math.floor(total / n * 100) / 100);
    const partes = Array.from({ length: n }, (_, i) => ({ n: i + 1, fecha: o.desde ? masMes(o.desde, i) : null, monto: i === n - 1 && !ins ? r2(total - una * (n - 1)) : una }));
    return { cuota, n, total, partes, plan: n > 1 ? 'varios' : 'uno' };
  }
  function htmlCobro(a, ed) {
    const o = a.cobro_int, Qx = v => esc(A.Q(Math.round((Number(v) || 0) * 100) / 100)), fila = (t, v) => v ? `<div class="aud-fe-f"><span>${esc(t)}:</span><b>${v}</b></div>` : '';
    const lap = ed ? `<button type="button" class="aud-in-lapiz" data-fe-cob title="Cambia el tipo de servicio, el monto y los pagos de este encargo; pasa solo a Cobros por servicios" aria-label="Cambiar el cobro">${LAPIZ_FE}</button>` : '';
    if (!o) return `<section class="aud-fe-s aud-fe-cob"><h4>Cobro</h4><p class="m-texto-suave">Sin monto todavía.${ed ? '' : ' Lo pone Administración.'}</p>${ed ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fe-cob title="Pon el tipo de servicio, el monto y los pagos; pasa solo a Cobros por servicios">Poner el cobro</button>' : ''}</section>`;
    const k = cobCalc(o), ins = o.tipo === 'inspecciones', d1 = o.desde ? String(o.desde).split('-').reverse().join('/') : '';
    return `<section class="aud-fe-s aud-fe-cob"><h4>Cobro ${lap}</h4>${fila('Servicio', esc('Auditoría interna · ' + cobTxt(o.tipo).toLowerCase()))}${ins ? fila('Cuota por mes', `${Qx(k.cuota)} <small class="m-texto-suave">(${esc(o.visitas)} visita${Number(o.visitas) === 1 ? '' : 's'} × ${esc(o.horas)} h × ${Qx(o.tarifa)})</small>`) : ''}${fila('Total', Qx(k.total))}${fila('Pagos', esc(k.n === 1 ? 'Un pago' + (d1 ? ' el ' + d1 : '') : `${k.n} ${ins ? 'cuotas mensuales' : 'pagos'}${d1 ? ', desde el ' + d1 : ''}`))}${Number(a.honorarios) > 0 ? fila('Estado', esc(honTxt(a).replace(/^honorarios [^·]+· ?/, '').replace(/^./, x => x.toUpperCase()) || 'Sin pagos')) : ''}</section>`;
  }
  function editarCobro(f, a, tar) {
    const o = Object.assign({ tipo: 'completa', monto: a.honorarios || '', pagos: 1, visitas: 1, horas: 8, tarifa: tar || '', meses: 12, desde: A.hoyISO() }, a.cobro_int || {});
    const sec = f.querySelector('.aud-fe-cob'); if (!sec) return;
    const num = (n, l, v, t, x) => `<label class="erp-campo"><span>${esc(l)}</span><input type="number" min="${x || 0}" step="${n === 'monto' || n === 'tarifa' ? '0.01' : '1'}" data-fc="${n}" value="${esc(v)}" title="${esc(t)}"></label>`;
    sec.innerHTML = `<h4>Cobro</h4><div class="aud-fe-ed">
      <label class="erp-campo"><span>Tipo de servicio</span><select data-fc="tipo" title="Completa, parcial y por evento llevan un precio; inspecciones, una cuota por mes">${COB_T.map(([k, t, d]) => `<option value="${k}"${o.tipo === k ? ' selected' : ''}>${esc(t)} · ${esc(d)}</option>`).join('')}</select></label>
      <div class="aud-fe-g" data-fc-g="fijo">${num('monto', 'Monto total (Q)', o.monto, 'Honorario total del encargo')}${num('pagos', 'Número de pagos', o.pagos, 'En cuántos pagos iguales se cobra; uno cada mes', 1)}</div>
      <div class="aud-fe-g" data-fc-g="ins">${num('visitas', 'Visitas por mes', o.visitas, 'Cuántas visitas al mes', 1)}${num('horas', 'Horas por visita', o.horas, 'Horas de cada visita', 1)}${num('tarifa', 'Tarifa por hora (Q)', o.tarifa, 'Sale del tarifario de AuditOS (encargado); se puede cambiar aquí')}${num('meses', 'Meses', o.meses, 'Cuántos meses dura el servicio', 1)}</div>
      <label class="erp-campo"><span data-fc-l>Primer pago</span><input type="date" data-fc="desde" value="${esc(o.desde || '')}" title="Fecha del primer cobro; los demás caen cada mes"></label>
      <p class="aud-fe-tot" data-fc-tot aria-live="polite"></p>
      <div class="aud-fe-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fc-no title="Deja el cobro como estaba">Cancelar</button><button type="button" class="m-btn m-btn-primario m-btn-sm" data-fc-ok title="Guarda el cobro; aparece solo en Cobros por servicios">Guardar</button></div></div>`;
    const v = () => { const x = {}; sec.querySelectorAll('[data-fc]').forEach(i => { x[i.dataset.fc] = i.type === 'number' ? (i.value === '' ? '' : Number(i.value)) : i.value; }); return x; };
    const pinta = () => { const x = v(), ins = x.tipo === 'inspecciones', k = cobCalc(x); sec.querySelector('[data-fc-g="fijo"]').hidden = ins; sec.querySelector('[data-fc-g="ins"]').hidden = !ins; sec.querySelector('[data-fc-l]').textContent = ins ? 'Primera cuota' : 'Primer pago'; sec.querySelector('[data-fc-tot]').innerHTML = ins ? `Cuota por mes <b>${esc(A.Q(k.cuota))}</b> · total <b>${esc(A.Q(k.total))}</b> en ${k.n} mes${k.n === 1 ? '' : 'es'}` : `Total <b>${esc(A.Q(k.total))}</b>${k.n > 1 ? ` en ${k.n} pagos de ${esc(A.Q(k.partes[0].monto))}` : ' en un pago'}`; };
    sec.addEventListener('input', pinta); sec.addEventListener('change', pinta); pinta();
    sec.querySelector('[data-fc-no]').addEventListener('click', () => { sec.outerHTML = htmlCobro(activa() || a, true); ligarCobro(f); });
    sec.querySelector('[data-fc-ok]').addEventListener('click', async e => {
      const x = v(), ins = x.tipo === 'inspecciones', k = cobCalc(x);
      if (!(k.total > 0)) { A.aviso(ins ? 'Pon visitas, horas y tarifa para calcular la cuota.' : 'Escribe el monto total.'); return; }
      if (!x.desde) { A.aviso('Pon la fecha del primer pago.'); return; }
      const o2 = ins ? { tipo: x.tipo, visitas: x.visitas, horas: x.horas, tarifa: x.tarifa, meses: k.n, desde: x.desde } : { tipo: x.tipo, monto: k.total, pagos: k.n, desde: x.desde };
      Object.assign(o2, { servicio: 'Auditoría interna · ' + cobTxt(x.tipo).toLowerCase(), plan: k.plan, partes: k.partes, cuota: k.cuota || null });
      const b = e.currentTarget; b.disabled = true;
      let g; try { const a0 = activa() || a; g = await guardarAud(Object.assign({}, a0, { honorarios: k.total, cobro_int: o2 }), a0.actualizado_en || undefined); }
      catch (x2) { b.disabled = false; A.aviso(/409|Otra persona/.test(String(x2.message || x2)) ? 'Otra persona cambió esta auditoría mientras la tenías abierta. Cierra la ficha y vuelve a abrirla.' : 'No se pudo guardar: ' + (x2.message || x2), 8000);  return; }
      A.aviso('Cobro guardado. Ya aparece en Cobros por servicios.', 4000); sec.outerHTML = htmlCobro(g, true); ligarCobro(f);
    });
  }
  let TAR_FE = null;
  function ligarCobro(f) { const b = f.querySelector('[data-fe-cob]'); if (b) b.addEventListener('click', async () => { if (TAR_FE == null) { try { const l = (await pedir('leer', { tabla: 'aud_config', cliente_id: 'firma' })).data || [], t = l.find(r => r.clave === 'tarifario'); TAR_FE = Number(t && t.valor && t.valor.tarifas && t.valor.tarifas.encargado) || ''; } catch (x) { TAR_FE = ''; } } editarCobro(f, activa(), TAR_FE); }); }
  const LAPIZ_FE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m14 6 4 4"/></svg>';
  function fichaEncargo() {
    const a = activa(); if (!a || !A) return false;
    if (document.querySelector('.aud-fe')) return true;
    const c = A.cliDe(a.cliente_id), INT = a.enfoque === 'interna', ROLT = Object.fromEntries(ROLES.concat([['auditor', 'Auditor']]));
    const fila = (t, v) => v ? `<div class="aud-fe-f"><span>${esc(t)}:</span><b>${v}</b></div>` : '';
    const cuerpo = (S) => { const pr = S && RUTA ? rutaProg(a, S) : null, [FA] = RUTA ? rutaFases(a) : [[]], RR = (S && S.rutaResp) || {}, nom = em => { const m = (a.miembros || []).find(x => String(x.email || '').toLowerCase() === String(em || '').toLowerCase()); return m ? (m.nombre || m.email) : em; };
      return `<div class="erp-hoja-cuerpo aud-fe">
        <section class="aud-fe-s"><h4>Cliente</h4>${fila('Código', esc((c && A.codigoFirma && A.codigoFirma(c)) || ''))}${fila('Nombre', esc(c ? A.nombreCli(c) : a.entidad || ''))}${fila('NIT', esc((c && c.nit) || a.nit || ''))}</section>
        <section class="aud-fe-s"><h4>Encargo</h4>${fila('Tipo', esc(nombreTipo(a)))}${fila(INT ? 'Relación' : 'Ejercicio', esc(etiqAno(a)))}${fila('Estado', a.estado === 'archivada' ? 'Archivada' : 'Activa')}${fila('Cifras', esc((t => t.charAt(0).toUpperCase() + t.slice(1))(ORIG_TXT[a.origen] || ORIG_TXT.cliente)))}${fila('Carpeta', esc((a.carpeta && a.carpeta.nombre) || 'Sin carpeta todavía'))}</section>
        <section class="aud-fe-s"><h4>Avance</h4>${pr ? fila('Ruta', `${pr.h} de ${pr.n} pasos · ${pr.pc} %`) + (pr.sig ? fila('Etapa en curso', esc(`${pr.sig[1] + 1}. ${FA[pr.sig[1]] || ''}`)) + fila('Sigue', esc(pr.sig[2])) : fila('Etapa en curso', 'Todas las etapas hechas')) : '<p class="m-texto-suave">Cargando el avance…</p>'}</section>
        <section class="aud-fe-s"><h4>Equipo</h4>${(a.miembros || []).map(m => fila(ROLT[m.rol] || m.rol || 'Miembro', esc(m.nombre || m.email))).join('') || '<p class="m-texto-suave">Sin personas.</p>'}</section>
        ${INT && Object.keys(RR).length ? `<section class="aud-fe-s"><h4>Responsables de las etapas</h4>${FA.map((t, i) => RR[i] ? fila(`${i + 1}. ${t}`, esc(nom(RR[i]))) : '').join('')}</section>` : ''}${INT && false ? htmlCobro(activa() || a, a.estado !== 'archivada') : ''}</div>`; };
    const f = A.abrirHoja(`Ficha del encargo · ${a.entidad || (c ? A.nombreCli(c) : '')}`, cuerpo(Z.estado && Z.estado.auditoria_id === a.id ? Z.estado.S : null),
      `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fe-ir="aud-equipo" title="Va a Equipo y áreas de este encargo">Equipo y áreas</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fe-ir="aud-inicio" title="Va al Panel de trabajo de este encargo">Panel de trabajo</button>${c ? '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-fe-fin title="Abre la ficha de Finance de este mismo cliente: datos generales, régimen e impuestos">Ver su ficha de Finance</button>' : ''}`);
    const cerrar = () => { const fo = f.closest('.erp-hoja-fondo'); (fo || f).remove(); };
    f.querySelectorAll('[data-fe-ir]').forEach(b => b.addEventListener('click', () => { cerrar(); A.ir(b.dataset.feIr); }));
    const bf = f.querySelector('[data-fe-fin]'); if (bf) bf.addEventListener('click', () => { cerrar(); A.verFicha(a.cliente_id); });
    ligarCobro(f);
    Promise.all([ruta(), estadoDe(a)]).then(([, E0]) => { const x = f.querySelector('.aud-fe'); if (x && x.isConnected && !x.querySelector('.aud-fe-ed')) { x.outerHTML = cuerpo(E0.S); ligarCobro(f); } }).catch(() => {});
    return true;
  }
  function alClicDoc(e) {
    if (!A) return; const b = e.target && e.target.closest ? e.target.closest('[data-ae-abrir2], [data-ae-nueva-cli], [data-ae-anio], [data-ae-terminar]') : null; if (!b || b.closest('[data-acl-lista]')) return;
    const fondo = b.closest('.erp-hoja-fondo');
    if (b.dataset.aeAbrir2) { if (fondo) fondo.remove(); const id = b.dataset.aeAbrir2; ponerActiva(id).then(() => irMod(Z.auds.find(a => a.id === id))); }
    else if (b.dataset.aeNuevaCli) { ruta().then(() => hojaNueva({ cliente_id: b.dataset.aeNuevaCli })); }
    else if ('aeTerminar' in b.dataset) { const a = activa(); if (a) terminar(a); }
    else if (b.dataset.aeAnio && !b.disabled) { const a = activa(); if (!a || !puedeEditar(a)) return; b.disabled = true; estadoDe(a).then(async E0 => { const ant = anioAct(a, E0.S); cambiarAnio(a, E0.S, b.dataset.aeAnio); try { await guardarEstado(a); A.aviso(`Ahora trabajas el año ${b.dataset.aeAnio}. Lo de ${ant} queda guardado.`, 5000); } catch (x) { A.aviso('No se pudo cambiar: ' + (x.message || x), 8000); } pintarPanel(document.getElementById('contenido')); }); }
  }

  function alSugListo(e) { const id = e.detail && e.detail.auditoria_id, z = id && document.querySelector(`[data-sug-chip="${CSS.escape(id)}"]`), a = z && Z.auds.find(x => x.id === id); if (z && a && window.MonterrosoAudSug) z.innerHTML = window.MonterrosoAudSug.htmlAviso(a) || ''; }
  async function iniciar(api) {
    A = api;
    if (!Z.ini) { Z.ini = true; document.addEventListener('click', alClicDoc); document.addEventListener('aud-sug-listo', alSugListo); }
    try { await Promise.all([leer(true), ruta()]); } catch (x) { }
    if (window.MonterrosoAudLegal) window.MonterrosoAudLegal.precargar().catch(() => {});
  }
  function alSalir() { Z.auds = []; Z.leido = false; Z.activa = null; Z.cli = null; Z.activaBase = undefined; Z.estado = null; Z.estadoBase = undefined; Z.mod = 'e'; Z.cfg = false; Z.slot = {}; Z.cliOtro = null; }
  return { fichaEncargo, txtMes, txtFecha, esCont, etiqAno, anioAct, permanenteDe, pintarPermanente, carpetasDe, calcAvance, avance, puedeEditar, ponerActiva, iniciar, ponerApi: api => { A = api; if (!Z.ini) { Z.ini = true; document.addEventListener('click', alClicDoc); document.addEventListener('aud-sug-listo', alSugListo); } }, alSalir, leer, pintarLista, pintarPanel, pintarRuta, pintarEscoger, htmlSinAud, cliente, audsDe, clientesAud, ponerCliente, ruta, guardarAud, vencida, hojaNueva: async pre => { await ruta(); return hojaNueva(pre); }, crear, htmlFicha, activa, leidoMod: () => { sincMod(); return Z.leido && Z.cfg; }, sincMod, enMod, irMod, _Z: Z };
})();
