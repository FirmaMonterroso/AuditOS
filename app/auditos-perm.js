window.MonterrosoAudPerm = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, perm: null, arch: [], rtu: null, sel: new Set() };
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc;
  const L = () => window.MonterrosoAudLegal;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(f || ''); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const dias = f => f ? Math.round((new Date(f + 'T00:00:00') - new Date(A.hoyISO() + 'T00:00:00')) / 864e5) : null;
  const LISTA = [
    ['01.1 Legales y constitutivos', 'Legales y constitutivos', [
      ['esc', 'Escritura de constitución y sus modificaciones', /escritura|constituci|estatut|modificaci/i, 'jur'],
      ['pce', 'Patente de comercio de empresa', /patente.*(empresa|comercio)/i],
      ['pcs', 'Patente de comercio de sociedad', /patente.*sociedad/i, 'jur'],
    ]],
    ['01.2 Accionistas y nombramientos', 'Accionistas y nombramientos', [
      ['nom', 'Nombramiento del representante legal vigente', /nombramiento|representaci[oó]n legal/i, 'jur', 'vence'],
      ['acc', 'Libro de registro de accionistas actualizado (nacionalidad, DPI, dirección y correo)', /accionista|registro de acciones|libro de acciones/i, 'jur'],
      ['tra', 'Avisos de transmisión de acciones al Registro Mercantil', /transmisi/i, 'jur', 'opc'],
    ]],
    ['01.3 Fiscales y regulatorios', 'Fiscales y regulatorios', [
      ['rtu', 'RTU actualizado', /\brtu\b/i, null, 'rtu'],
      ['lic', 'Licencias, permisos o registros sanitarios', /licencia|permiso|sanitari/i, null, 'opc'],
    ]],
    ['01.4 Gobierno corporativo', 'Gobierno corporativo', [['act', 'Actas de asamblea y de junta directiva del año', /acta/i, 'jur']]],
    ['01.5 Contratos a largo plazo', 'Contratos a largo plazo', [['con', 'Contratos de arrendamiento, préstamos y proveedores clave', /contrato|arrendamiento|pr[eé]stamo|convenio/i, null, 'opc']]],
    ['01.6 Manuales politicas y organigrama', 'Manuales, políticas y organigrama', [['org', 'Organigrama', /organigrama/i], ['man', 'Manual de políticas contables y de control interno', /manual|pol[ií]tica/i, null, 'opc']]],
    ['01.7 Informes de auditorias anteriores', 'Informes de auditorías anteriores', [['inf', 'Informe de la auditoría del año anterior', /informe/i, null, 'inf']]],
  ];
  const corto = a => { const c = A.cliDe(a.cliente_id), s = (c && (c.nombre_simplificado || A.nombreCli(c))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); const b = (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); return b.charAt(0).toUpperCase() + b.slice(1); };
  const juridica = a => { const D = window.MonterrosoAudDDC, d = D && D.deCli(a.cliente_id); if (d && d.tipo) return d.tipo !== 'individual'; return /s\.?\s*a\.?\s*$|sociedad|limitada|asociaci|fundaci|cooperativa/i.test(a.entidad || ''); };
  const nombreCorto = t => t.replace(/\s*\(.*\)\s*$/, '');
  const rutaDe = f => [Z.perm.anio, Z.perm.carpeta, Z.perm.rel, f.rel].filter(Boolean).join('/');

  function items(a) {
    const jur = juridica(a), legal = Z.perm && Z.perm.tipo === 'legal', docs = (Z.S && Z.S.docs) || [];
    const previos = (E()._Z.auds || []).filter(x => String(x.cliente_id) === String(a.cliente_id) && +x.anio < +a.anio).map(x => ({ x, inf: x.antes && x.antes.informe })).filter(y => y.inf);
    return LISTA.map(([sub, titulo, l]) => ({ sub, titulo, items: l.filter(it => it[3] !== 'jur' || jur).map(([k, t, re, , extra]) => {
      const f = Z.arch.filter(x => (legal || x.rel.startsWith(sub + '/')) && re.test(x.nombre));
      const ped = docs.find(d => d.perm === k && ['solicitado', 'parcial'].includes(d.estado));
      const erp = k === 'rtu' && Z.rtu ? Z.rtu : null, inf = k === 'inf' ? previos : [];
      const esta = f.length > 0 || !!erp || inf.length > 0;
      return { k, t, sub, f, ped, erp, inf, esta, opc: extra === 'opc', vence: extra === 'vence' };
    }) }));
  }
  function estado(a, S) {
    const nv = ((S && S.perm) || {}).nombVence, d = dias(nv);
    return { nombVence: nv || null, vencido: nv && d < 0, porVencer: nv && d >= 0 && d <= 30 };
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} }; Z.S.docs = Z.S.docs || []; Z.S.perm = Z.S.perm || {};
    Z.perm = await E().permanenteDe(a); Z.arch = [];
    if (Z.perm) { try { const r = await pedir('listar', { anio: Z.perm.anio, carpeta: Z.perm.carpeta, rel: Z.perm.rel }); Z.arch = r.archivos || []; } catch (x) { Z.arch = []; } }
    Z.rtu = null; const c = A.cliDe(a.cliente_id); if (c && A.rtuDe) { try { Z.rtu = await A.rtuDe(c); } catch (x) { Z.rtu = null; } }
  }
  async function guardar() {
    const a = Z.a;
    try {
      const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {}));
      Z.base = r.data.actualizado_en; if (L()) L()._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true;
    } catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir el archivo permanente para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }

  async function pintar(cn) {
    const T = 'Archivo permanente';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">01</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Va a Mis auditorías para escoger cuál trabajar">Ir a Mis auditorías</button></div></section></div>`; return; }
    Z.sel = new Set(); dibujar(cn);
  }
  function dibujar(cn) {
    const a = Z.a, ed = E().puedeEditar(a), legal = Z.perm && Z.perm.tipo === 'legal', sube = ed && Z.perm && !legal, G = items(a), todos = G.flatMap(g => g.items);
    const falta = todos.filter(x => !x.esta && !x.opc), porPedir = todos.filter(x => !x.esta && !x.ped), oblig = porPedir.filter(x => !x.opc), est = estado(a, Z.S);
    const chip = x => x.esta ? '<span class="aud-chip ok">Está</span>' : x.ped ? `<span class="aud-chip medio">Pedido${x.ped.req ? ' · req. ' + esc(String(x.ped.req)) : ' · va en el siguiente'}</span>` : x.opc ? '<span class="aud-chip">Si aplica</span>' : '<span class="aud-chip mal">Falta</span>';
    const fila = x => `<div class="aud-pm-f ${x.esta ? 'ok' : ''}">${!x.esta && !x.ped && ed ? `<input type="checkbox" data-pm-mk="${x.k}" ${Z.sel.has(x.k) ? 'checked' : ''} aria-label="Marcar ${esc(nombreCorto(x.t))}">` : '<span></span>'}
        <span class="aud-pm-t"><b>${esc(x.t)}</b><small>${x.f.length ? x.f.slice(0, 3).map(f => `<button type="button" class="m-chip-accion" data-pm-ver="${esc(rutaDe(f))}" data-pm-vern="${esc(f.nombre)}" title="Abre ${esc(f.nombre)} para verlo">${esc(f.nombre)}</button>`).join(' ') + (x.f.length > 3 ? ` y ${x.f.length - 3} más` : '') : ''}${x.erp ? `RTU del ERP${x.erp.fecha_actualizacion ? ', actualizado el ' + esc(fdl(x.erp.fecha_actualizacion)) : ''} <button type="button" class="m-chip-accion" data-pm-rtu title="Abre el RTU del cliente que tiene el ERP">Ver</button>` : ''}${x.inf.length ? x.inf.map(y => `<button type="button" class="m-chip-accion" data-pm-ver="${esc(y.inf.ruta)}" data-pm-vern="${esc(y.inf.nombre)}" title="Abre el informe de auditoría de ${esc(y.x.anio)}">Informe ${esc(y.x.anio)}</button>`).join(' ') : ''}${!x.f.length && !x.erp && !x.inf.length ? 'No está en la carpeta' : ''}</small>
        ${x.vence ? `<label class="erp-campo aud-pm-v"><span>Vence el nombramiento</span><input type="date" data-pm-vence value="${esc(est.nombVence || '')}" ${ed ? '' : 'disabled'}></label>` : ''}</span>
        <span class="aud-pm-acc">${chip(x)}${sube ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-pm-subir="${x.k}" title="Sube este documento a su carpeta con «PBC» delante; si estaba pedido, queda recibido">Subir</button>` : ''}</span></div>`;
    cn.innerHTML = A.encabezado('AuditOS', 'Archivo permanente') + `<div class="aud-app aud-pm">
      <section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">01 · ${esc(a.entidad)}</span><h2>${!Z.perm ? 'Todavía no tiene archivo permanente' : falta.length ? `Faltan ${falta.length} ${falta.length === 1 ? 'documento' : 'documentos'}` : 'El archivo permanente está completo'}</h2>
        <p>${legal ? 'Es la carpeta Legal del cliente en el servidor: se ve tal cual, sin copiar y sin escribir en ella.' : Z.perm ? 'Lo comparten todas sus auditorías. Lo que entrega el cliente se guarda con «PBC» delante.' : ''}${est.vencido ? ' <b>El nombramiento del representante venció el ' + esc(fdl(est.nombVence)) + '.</b>' : est.porVencer ? ' <b>El nombramiento vence el ' + esc(fdl(est.nombVence)) + '.</b>' : ''}</p></div>
        <div class="aud-heroe-b aud-acc">${!Z.perm ? (window.MonterrosoAuditos.jefe() && a.estado !== 'archivada' ? '<button type="button" class="aud-btn aud-oro" data-pm-crear title="Crea en el servidor la carpeta del archivo permanente de este cliente">Crear el archivo permanente</button>' : '') : oblig.length && ed ? `<button type="button" class="aud-btn aud-oro" data-pm-pedir-todo title="Agrega todo lo que falta al siguiente requerimiento (02 › Requerimientos)">Pedir lo que falta · ${oblig.length}</button>` : ''}${Z.perm ? '<button type="button" class="aud-btn" data-pm-abrir="" title="Abre la carpeta del archivo permanente">Abrir la carpeta</button>' : ''}</div></section>
      ${Z.perm ? `${todos.length > 12 ? `<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar documento</span><input type="search" data-pm-q placeholder="Documento o carpeta" value="${esc(Z.q || '')}"></label><small data-pm-n></small></div>` : ''}${ed && porPedir.length ? `<div class="aud-pm-bar">${htmlBar(porPedir.length)}</div>` : ''}
      ${G.map(g => `<section class="aud-card aud-pm-g"><div class="aud-pm-h"><b>${esc(g.sub.slice(0, 4))}</b><h3>${esc(g.titulo)}</h3>${legal ? '' : `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-pm-abrir="${esc(g.sub)}" title="Abre la carpeta ${esc(g.sub.slice(0, 4))}">Abrir</button>`}${sube ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-pm-otro="${esc(g.sub)}" title="Sube otro archivo a ${esc(g.sub.slice(0, 4))} con «PBC» delante">Subir otro</button>` : ''}</div>
        <div class="aud-pm-l">${g.items.map(fila).join('')}</div>
        ${(() => { const otros = legal ? [] : Z.arch.filter(f => f.rel.startsWith(g.sub + '/') && !g.items.some(x => x.f.includes(f))); return otros.length ? `<p class="m-texto-suave">También: ${otros.slice(0, 6).map(f => `<button type="button" class="m-chip-accion" data-pm-ver="${esc(rutaDe(f))}" data-pm-vern="${esc(f.nombre)}" title="Abre ${esc(f.nombre)} para verlo">${esc(f.nombre)}</button>`).join(' ')}${otros.length > 6 ? ` y ${otros.length - 6} más` : ''}</p>` : ''; })()}</section>`).join('')}
      <p class="m-texto-suave">Lo que se reconoce por el nombre del archivo sale como «Está». Lo pedido entra en el siguiente requerimiento (02 › Requerimientos); al recibirlo con «PBC» se guarda solo en su 01.x.</p>` : ''}</div>`;
    enlazar(cn);
  }
  const htmlBar = n => `${n > 1 ? `<label class="erp-ficha-si"><input type="checkbox" data-pm-todas ${Z.sel.size && Z.sel.size === n ? 'checked' : ''}><span>Marcar todas · ${n}</span></label>` : ''}${Z.sel.size ? `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-pm-pedir title="Agrega las marcadas al siguiente requerimiento (02 › Requerimientos)">Pedir las marcadas en el siguiente requerimiento · ${Z.sel.size}</button>` : ''}`;
  function barra(cn) { const b = cn.querySelector('.aud-pm-bar'); if (!b) return; const n = cn.querySelectorAll('[data-pm-mk]').length; b.innerHTML = htmlBar(n); }
  function pedirArch(fn) { const P = L() && L().pedirArchivo; if (P) P(fn); else { const i = document.createElement('input'); i.type = 'file'; i.addEventListener('change', () => { if (i.files[0]) fn(i.files[0]); }); i.click(); } }
  async function subirA(sub, base, file) {
    const ext = (String(file.name).split('.').pop() || 'pdf').toLowerCase(), nombre = base.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim() + (/\.[a-z0-9]{2,5}$/i.test(base) ? '' : '.' + ext);
    try { return await A.subirAud(Z.perm, sub, nombre, file); } catch (x) { A.aviso('No se pudo subir: ' + (x.message || x), 9000); return null; }
  }
  async function pedirItems(cn, ks) {
    const a = Z.a, todos = items(a).flatMap(g => g.items).filter(x => ks.includes(x.k) && !x.esta && !x.ped);
    if (!todos.length) return;
    todos.forEach(x => Z.S.docs.push({ id: 'dc' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), nombre: nombreCorto(x.t), sec: 'legal', refs: [], estado: 'solicitado', perm: x.k, por: (A.S.yo && A.S.yo.usuario) || '' }));
    if (await guardar()) { Z.sel = new Set(); A.aviso(`${todos.length} ${todos.length === 1 ? 'documento entra' : 'documentos entran'} en el siguiente requerimiento (02 › Requerimientos).`, 8000); dibujar(cn); }
  }
  function filtrar(cn) {
    const k = A.normal(Z.q || '').trim(), gs = [...cn.querySelectorAll('.aud-pm-g')]; let n = 0, t = 0;
    gs.forEach(g => { const tg = A.normal(g.querySelector('.aud-pm-h').textContent); let v = 0; g.querySelectorAll('.aud-pm-f').forEach(f => { t++; const ok = !k || tg.includes(k) || A.normal(f.textContent).includes(k); f.hidden = !ok; if (ok) v++; }); g.hidden = !v; n += v; });
    const c = cn.querySelector('[data-pm-n]'); if (c) c.textContent = k ? `${n} de ${t}` : '';
  }
  function enlazar(cn) {
    const a = Z.a, raiz = cn.querySelector('.aud-pm');
    const bq = raiz.querySelector('[data-pm-q]'); if (bq) { bq.addEventListener('input', () => { Z.q = bq.value; filtrar(cn); }); filtrar(cn); }
    raiz.addEventListener('change', async e => {
      const t = e.target;
      if (t.matches('[data-pm-mk]')) { if (t.checked) Z.sel.add(t.dataset.pmMk); else Z.sel.delete(t.dataset.pmMk); barra(cn); return; }
      if (t.matches('[data-pm-todas]')) { const on = t.checked; Z.sel = new Set(); cn.querySelectorAll('[data-pm-mk]').forEach(i => { i.checked = on; if (on) Z.sel.add(i.dataset.pmMk); }); barra(cn); return; }
      if (t.matches('[data-pm-vence]')) { Z.S.perm.nombVence = t.value || null; if (await guardar()) { A.aviso(t.value ? 'Vencimiento del nombramiento guardado: avisa 30 días antes.' : 'Vencimiento quitado.'); dibujar(cn); } }
    });
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; const ds = b.dataset;
      if (ds.pmVer) { if (L()) L().verDoc({ ruta: ds.pmVer, nombre: ds.pmVern }); return; }
      if ('pmRtu' in ds) { if (Z.rtu && A.verRTU) A.verRTU(Z.rtu); return; }
      if ('pmAbrir' in ds) { try { await A.abrirCarpetaRel(Z.perm.anio, Z.perm.carpeta, [Z.perm.rel, ds.pmAbrir].filter(Boolean).join('/')); } catch (x) { A.aviso('No se pudo abrir la carpeta: ' + x.message, 8000); } return; }
      if ('pmPedirTodo' in ds) { await pedirItems(cn, items(a).flatMap(g => g.items).filter(x => !x.esta && !x.ped && !x.opc).map(x => x.k)); return; }
      if ('pmPedir' in ds) { await pedirItems(cn, [...Z.sel]); return; }
      if ('pmCrear' in ds) { const c = A.cliDe(a.cliente_id); if (!c) return; try { const r = await pedir('carpeta', { soloPermanente: true, permanente: ((A.codigoFirma(c) || '') + ' ' + corto(a)).trim(), externo: a.apoyo ? 'Lic Arauz' : null }); await pedir('guardar', Object.assign({ tabla: 'aud_auditorias', fila: Object.assign({}, a, { permanente: r.permanente }) }, a.actualizado_en ? { base: a.actualizado_en } : {})); await E().leer(true); A.aviso('Archivo permanente listo: ' + r.permanente.nombre); pintar(cn); } catch (x) { A.aviso('No se pudo crear: ' + x.message, 9000); } return; }
      if (ds.pmSubir) { const x = items(a).flatMap(g => g.items).find(y => y.k === ds.pmSubir); if (!x) return; pedirArch(async file => { const r = await subirA(x.sub, `PBC ${nombreCorto(x.t)} ${corto(a)}`, file); if (!r) return; const d = Z.S.docs.find(y => y.perm === x.k && ['solicitado', 'parcial'].includes(y.estado)); if (d) { d.archivos = (d.archivos || []).concat([r]); d.estado = 'recibido'; d.recibido = A.hoyISO(); await guardar(); } A.aviso('Guardado en ' + x.sub.slice(0, 4) + ': ' + r.nombre, 7000); pintar(cn); }); return; }
      if (ds.pmOtro) { const sub = ds.pmOtro; pedirArch(async file => { const base = String(file.name).replace(/\.[^.]+$/, ''); const r = await subirA(sub, /^PBC\b/i.test(base) ? base : 'PBC ' + base, file); if (r) { A.aviso('Guardado en ' + sub.slice(0, 4) + ': ' + r.nombre, 7000); pintar(cn); } }); return; }
    });
  }
  function avisos() {
    if (!E() || !L() || !window.MonterrosoAuditos.puede()) return [];
    const out = [];
    (E()._Z.auds || []).filter(a => a.estado !== 'archivada' && !a.historica).forEach(a => {
      const c = L()._Z.cache.get(a.id); if (!c) return; const e = estado(a, c.S);
      if (e.vencido || e.porVencer) out.push({ id: 'aud:nomb:' + a.id + ':' + e.nombVence, t: `AuditOS: ${e.vencido ? 'venció' : 'vence'} el nombramiento del representante · ${a.entidad}`, s: (e.vencido ? 'Venció el ' : 'Vence el ') + fdl(e.nombVence) + ': pide el nuevo para el archivo permanente', d: e.nombVence, aud: a.id, nivel: e.vencido ? 'urgente' : 'pronto' });
    });
    return out;
  }
  function iniciar(api) { A = api; }
  return { iniciar, pintar, avisos, estado, items, LISTA, _Z: Z };
})();
