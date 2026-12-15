window.MonterrosoAudSub = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, tm: null, cola: null, vista: 'aud-memo', tab: 'reg', fil: '', edit: null, min: null, cmp: [], llave: '', memAb: {} };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const E = () => window.MonterrosoAudEnc, C = () => window.MonterrosoAudCifras, CEN = () => window.MonterrosoAudCen, MT = () => window.MonterrosoAudMat, DIC = () => window.MonterrosoAudDic, LEG = () => window.MonterrosoAudLegal;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { if (typeof v === 'number') return v; const f = C() && C().numF; const n = f ? f(v) : Number(String(v || '').replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const fechaLarga = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${+m[3]} de ${MESES[+m[2] - 1]} de ${m[1]}` : ''; };
  const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const ahora = () => new Date().toISOString();
  const linea = t => String(t || '').replace(/\s+/g, ' ').trim();
  const corta = (t, n) => { const s = linea(t); return s.length > n ? s.slice(0, n - 1).trim() + '…' : s; };
  const ext = n => String(n || '').split('.').pop().toLowerCase();
  const limpio = s => String(s || '').replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, ' ').trim();
  const paraNombre = (t, n) => { const s = limpio(linea(t).replace(/\s*[·•–—…]\s*/g, ' ')); if (s.length <= n) return s; const c = s.slice(0, n), i = c.lastIndexOf(' '); return (i > n * 0.6 ? c.slice(0, i) : c).trim().replace(/(\s+(de|del|la|las|los|el|y|a|al|en|con|por|para))+$/i, ''); };
  const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const OJO = ico('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>');
  const LAPIZ = ico('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>');
  const EQUIS = ico('<path d="M18 6 6 18M6 6l12 12"/>');
  const firmaDe = (c, k) => { const f = c && c.firmas && c.firmas[k]; if (!f) return null; if (f.nombre) return f; return { nombre: 'Firmado en AuditOS', en: f.f || '', deAuditOS: true }; };
  const cerrada = c => !!firmaDe(c, 'autorizo');
  const yoMail = () => String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
  const yoNom = () => (A.S.yo && A.S.yo.usuario) || A.iniciales();
  const jefe = () => window.MonterrosoAuditos.jefe();
  const rolYo = () => { const m = ((Z.a && Z.a.miembros) || []).find(x => String(x.email || '').toLowerCase() === yoMail()); return m ? m.rol : ''; };
  const aprobMemo = () => !!(jefe() || rolYo() === 'principal');
  const aprobBorr = () => !!(jefe() || ['principal', 'encargado'].includes(rolYo()));
  const D46 = '04 Revision y conclusion/04.6 Memorando de conclusion', D51 = '05 Informes y entregables/05.1 Borradores', D61 = '06 Administracion y cierre/06.1 Correspondencia y minutas';
  const VISTAS = { 'aud-marcas': 'Marcas y atributos', 'aud-memo': 'Memorando de conclusión', 'aud-borradores': 'Borradores', 'aud-corresp': 'Correspondencia y minutas' };
  const LETN = { A: 'Efectivo y equivalentes', B: 'Inversiones', C: 'Cuentas por cobrar', D: 'Inventarios', E: 'Propiedad, planta y equipo', F: 'Intangibles y otros', AA: 'Cuentas por pagar y proveedores', BB: 'Obligaciones financieras', CC: 'Laborales y provisiones', DD: 'Impuestos por pagar', EE: 'Capital, reservas y resultados', 10: 'Ingresos y ventas', 20: 'Costos de venta', 30: 'Gastos operativos y financieros' };
  const ORDEN = ['A', 'B', 'C', 'D', 'E', 'F', 'AA', 'BB', 'CC', 'DD', 'EE', '10', '20', '30'];
  const H03 = [['teso', 'Tesorería: bancos y caja'], ['fiscal', 'ISR, ISO y reserva legal'], ['iva', 'IVA y libros de la SAT'], ['plan', 'Planilla y prestaciones'], ['exped', 'Expedientes de personal'], ['cump', 'Cumplimiento de leyes'], ['conf', 'Confirmaciones externas']];
  const PAP = [['cent', '03.0 Centralizadora', 'aud-bg'], ['flujo', '03.0 Flujo de efectivo', 'aud-flujo'], ['teso', '03.1 Tesorería: bancos y caja', 'aud-tesoreria'], ['fiscal', '03.2 ISR, ISO y reserva legal', 'aud-fiscal'], ['iva', '03.2 IVA y libros de la SAT', 'aud-iva'], ['plan', '03.2 Planilla y prestaciones', 'aud-planilla'], ['exped', '03.2 Expedientes de personal', 'aud-expedientes'], ['ecp', '03.3 Patrimonio', 'aud-patrimonio'], ['cump', '03.5 Cumplimiento de leyes', 'aud-cumplimiento'], ['conf', '03.5 Confirmaciones externas', 'aud-confirmaciones'], ['revAj', '04.1 Ajustes y reclasificaciones', 'aud-ajustes'], ['revDif', '04.1 Diferencias de auditoría', 'aud-diferencias'], ['finRaz', '04.2 Analítica final', 'aud-razones'], ['finPost', '04.3 Hechos posteriores y representación', 'aud-posteriores'], ['cal', '04.5 Control de calidad', 'aud-verificador'], ['memo', '04.6 Memorando de conclusión', 'aud-memo'], ['op', '05.2 Opinión y dictamen', 'aud-opinion'], ['inf', '05.3 Estados auditados y notas', 'aud-estados'], ['hall', '05.4 Carta a la gerencia', 'aud-hallazgos'], ['entrega', '06.3 Constancia de entrega', 'aud-entrega'], ['cierre', '06.4 Cierre y archivo final', 'aud-cierre']];
  const ATRIB = [['A', 'Firma de quien elaboró'], ['B', 'Firma de quien revisó'], ['C', 'Firma de quien autorizó'], ['D', 'La persona que elabora es distinta a la que revisa'], ['✓', 'Sí cuenta con el atributo'], ['✗', 'No cuenta con el atributo']];
  const OP_N = { limpia: 'Opinión no modificada (limpia)', salvedad: 'Opinión con salvedades', adversa: 'Opinión adversa', abstencion: 'Abstención de opinión' };
  const MARCHA_N = { ok: 'sin duda significativa sobre la capacidad de continuar', incierta: 'incertidumbre material, revelada en las notas', norevela: 'incertidumbre material que no está revelada', noapropiada: 'el supuesto de empresa en funcionamiento no es apropiado' };
  const BASES = { utilidad: 'la utilidad antes de impuestos', activos: 'el total de activos', ingresos: 'los ingresos' };
  const ROLN = { principal: 'Auditor principal', encargado: 'Encargado', auxiliar: 'Auxiliar', lector: 'Solo ver' };
  const FIRMAS_M = [['elaboro', 'Preparó'], ['reviso', 'Revisó'], ['autorizo', 'Aprobó']];
  const SECS = [['alc', '1. Alcance y materialidad'], ['areas', '2. Conclusión por área'], ['aj', '3. Ajustes y diferencias'], ['hal', '4. Hallazgos'], ['post', '5. Hechos posteriores y empresa en funcionamiento'], ['op', '6. Opinión propuesta'], ['gen', '7. Conclusión general']];
  const FUENTE = { alc: ['02.3', 'aud-materialidad'], areas: ['03', 'aud-bg'], aj: ['04.1', 'aud-ajustes'], hal: ['05.4', 'aud-hallazgos'], post: ['04.3', 'aud-posteriores'], op: ['05.2', 'aud-opinion'] };
  const DOCB = [['dictamen', 'Informe y dictamen', 'Dictamen', 'op', 'pdf', '05.2', 'aud-opinion'], ['estados', 'Estados financieros y notas', 'Estados financieros', 'inf', 'pdf', '05.3', 'aud-estados'], ['carta', 'Carta a la gerencia', 'Carta a la gerencia', 'hall', 'carta', '05.4', 'aud-hallazgos'], ['otro', 'Otro documento', 'Documento']];
  const ESTB = { borrador: ['Borrador', ''], revision: ['En revisión', 'av'], aprobado: ['Aprobado', 'ok'] };
  const TIPOC = [['carta', 'Carta'], ['correo', 'Correo'], ['llamada', 'Llamada'], ['otro', 'Otro']];
  const TIPN = { carta: 'Carta', correo: 'Correo', llamada: 'Llamada', otro: 'Otro', minuta: 'Minuta' };
  const DIRN = { enviada: 'Enviada', recibida: 'Recibida' };
  const TIPR = [['inicio', 'Reunión de inicio'], ['avance', 'Reunión de avance'], ['cierre', 'Reunión de cierre'], ['hallazgos', 'Discusión de hallazgos'], ['otra', 'Otra reunión']];
  const OTRAS = [['revAj', 'carta', 'Carta de ajustes y reclasificaciones', '04.1', 'enviada', 'aud-ajustes', () => 'Administración'], ['finPost', 'carta', 'Carta de representación', '04.4', 'recibida', 'aud-posteriores', () => 'Administración'], ['hall', 'carta', 'Carta a la gerencia', '05.4', 'enviada', 'aud-hallazgos', () => 'Gerencia'], ['disc', 'acta', 'Acta de discusión de hallazgos', '05.4', 'minuta', 'aud-discusion', () => 'Administración'], ['entrega', 'pdf', 'Constancia de entrega de informes', '06.3', 'enviada', 'aud-entrega', S => (S.entrega && S.entrega.recibe) || 'Cliente']];

  function ase(S) {
    S.memo = S.memo || {}; S.memo.txt = S.memo.txt || {}; S.memo.base = S.memo.base || {}; S.memo.firmas = S.memo.firmas || {};
    S.borr = S.borr || {}; S.borr.v = S.borr.v || [];
    S.corr = S.corr || {}; S.corr.reg = S.corr.reg || []; S.corr.min = S.corr.min || [];
    return S;
  }
  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = ase((l[0] && l[0].S) || { encargo: {}, ruta: {} });
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (LEG()) LEG()._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { clearTimeout(Z.tm); Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };
  const despues = () => { clearTimeout(Z.tm); Z.tm = setTimeout(enCola, 700); };
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop; fn(); se.scrollTop = y; };
  const corto = a => { const cl = A.cliDe(a.cliente_id), s = (cl && (cl.nombre_simplificado || A.nombreCli(cl))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); return (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); };
  const sello = a => { const d = new Date(); return `${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}`; };
  const subDe = (a, d) => a.carpeta && a.carpeta.v === 2 ? d : 'Originales';

  async function pintar(cn, id) {
    Z.vista = VISTAS[id] ? id : 'aud-memo'; const T = VISTAS[Z.vista];
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a = null;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); else { Z.a = null; Z.S = null; } } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a && Z.vista !== 'aud-marcas') { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">${esc(T)}</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Ir a Mis auditorías para escoger una">Ir a Mis auditorías</button></div></section></div>`; return; }
    const llave = (a ? a.id : '') + '|' + Z.vista;
    if (llave !== Z.llave) { Z.llave = llave; Z.edit = null; Z.min = null; Z.cmp = []; Z.fil = ''; }
    if (a && Z.vista === 'aud-borradores' && E().puedeEditar(a)) { try { await sincronizar(); } catch (x) { } }
    dibujar(cn);
  }
  const kpi = (l, v, s, cls) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b class="${cls || ''}">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  const callout = (n, t) => `<p class="aud-im-c ${n === 'alto' ? 'mal' : n === 'medio' ? 'av' : n === 'ok' ? 'ok' : ''}">${t}</p>`;
  const buscador = (n, lim, ph) => n > lim ? `<div class="aud-es-bus aud-sb-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-sb-q placeholder="${esc(ph)}" value=""></label><small data-sb-cnt></small></div>` : '';
  const btnOjo = (attr, t) => `<button type="button" class="m-icono-btn aud-sb-ojo" ${attr} aria-label="${esc(t)}" title="${esc(t)}">${OJO}</button>`;
  const selec = (attr, v, ops, dis) => `<select ${attr} ${dis || ''}>${ops.map(([k, t]) => `<option value="${esc(k)}" ${String(v) === String(k) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
  const parrafos = t => { const out = []; let ul = []; const flush = () => { if (ul.length) { out.push(`<ul>${ul.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`); ul = []; } }; String(t || '').split('\n').forEach(l => { const s = l.trim(); if (!s) { flush(); return; } if (/^[•\-]\s*/.test(s)) ul.push(s.replace(/^[•\-]\s*/, '')); else { flush(); out.push(`<p>${esc(s)}</p>`); } }); flush(); return out.join('') || '<p>—</p>'; };

  function dibujar(cn) {
    const a = Z.a, S = Z.S, ed = !!a && E().puedeEditar(a);
    const cuerpo = Z.vista === 'aud-marcas' ? htmlMarcas(S) : Z.vista === 'aud-memo' ? htmlMemo(S, ed) : Z.vista === 'aud-borradores' ? htmlBorr(S, ed) : htmlCorr(S, ed);
    const solo = a && !ed && Z.vista !== 'aud-marcas' ? `<p class="m-texto-suave">${E().vencida && E().vencida(a) ? 'Solo ver: el archivo de esta auditoría ya se cerró.' : 'Solo ver: no estás en el equipo o tu rol es «Solo ver».'}</p>` : '';
    cn.innerHTML = A.encabezado('AuditOS', VISTAS[Z.vista]) + `<div class="aud-app aud-im aud-sb">${cuerpo}${solo}</div>`;
    enlazar(cn);
  }

  const marcas = () => (CEN() && CEN().MARCAS) || [];
  function usoMarcas(S) {
    const u = {}, mas = m => { if (m) u[m] = (u[m] || 0) + 1; };
    Object.values((S.cent && S.cent.cob) || {}).forEach(x => mas(x && x.marca));
    Object.values(S.ana || {}).forEach(an => ((an && an.lineas) || []).forEach(l => mas(l && l.marca)));
    return u;
  }
  function papeles(S) {
    const L = [], tiene = o => !!(o && o.firmas && Object.keys(o.firmas).length);
    const sum = (S.cent && S.cent.sum) || {};
    PAP.forEach(([k, t, v]) => { if (tiene(S[k])) L.push({ t, v, o: S[k] }); if (k === 'cent') ORDEN.filter(x => tiene(sum[x])).forEach(x => L.push({ t: `03 Sumaria ${x} · ${LETN[x]}`, v: /^\d/.test(x) ? 'aud-er' : 'aud-bg', o: sum[x] })); if (k === 'cent') Object.keys(S.ana || {}).filter(x => tiene(S.ana[x])).sort().forEach(x => L.push({ t: `03 Analítica ${x}`, v: 'aud-bg', o: S.ana[x] })); });
    return L;
  }
  function atrib(o) {
    const a = firmaDe(o, 'elaboro'), b = firmaDe(o, 'reviso'), c = firmaDe(o, 'autorizo');
    const igual = a && b && ((a.email && b.email && String(a.email).toLowerCase() === String(b.email).toLowerCase()) || (!a.deAuditOS && !b.deAuditOS && a.nombre && a.nombre === b.nombre));
    return { a: !!a, b: !!b, c: !!c, d: !!(a && b && !igual) };
  }
  function htmlMarcas(S) {
    const a = Z.a, M = marcas(), uso = S ? usoMarcas(S) : null;
    const top = `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">03.0 · Centralizadora${a ? ' · ' + esc(a.entidad) + ' ' + esc(a.anio) : ''}</span><h2>Marcas y atributos</h2><p>Las marcas de auditoría se definen una vez y son las mismas en la centralizadora, las sumarias y las analíticas. Los atributos de firma dicen si cada hoja tiene quién la elaboró, quién la revisó y quién la autorizó, y si fueron personas distintas.</p></div></section>`;
    const tabla = M.length ? `<div class="aud-sb-mt"><div class="aud-sb-mf aud-sb-cab"><span>No.</span><span>Marca</span><span>Descripción</span>${uso ? '<span class="n">Usada</span>' : ''}</div>${M.map((m, i) => `<div class="aud-sb-mf"><span>${i + 1}</span><span class="aud-sb-marca">${esc(m[0])}</span><span>${esc(m[1])}</span>${uso ? `<span class="n" data-t="Usada">${uso[m[0]] ? uso[m[0]] + (uso[m[0]] === 1 ? ' vez' : ' veces') : '—'}</span>` : ''}</div>`).join('')}</div>` : callout('medio', 'Las marcas salen de la centralizadora y todavía no están enlazadas con esta pantalla.');
    const mc = `<section class="aud-card"><h3>Marcas de auditoría</h3>${tabla}${uso && M.length ? '<p class="m-texto-suave aud-sb-nota">«Usada» cuenta las cuentas de la centralizadora y los renglones de las analíticas de esta auditoría que llevan esa marca.</p>' : ''}</section>`;
    const at = `<section class="aud-card"><h3>Atributos de firma</h3><div class="aud-sb-ats">${ATRIB.map(([k, t]) => `<div class="aud-sb-af"><b>${esc(k)}</b><span>${esc(t)}</span></div>`).join('')}</div></section>`;
    let pap;
    if (!a) pap = '<section class="aud-card"><h3>Atributos de las hojas</h3><p class="m-texto-suave">Abre una auditoría para ver los atributos de firma de sus hojas.</p><div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="aud-auditorias" title="Ir a Mis auditorías para escoger una">Ir a Mis auditorías</button></div></section>';
    else { const P = papeles(S), nD = P.filter(p => atrib(p.o).d).length;
      pap = `<section class="aud-card"><h3>Atributos de las hojas de esta auditoría</h3>${P.length ? `<p class="m-texto-suave">${P.length} ${P.length === 1 ? 'hoja con firmas' : 'hojas con firmas'}; ${nD} con el atributo D.</p>${buscador(P.length, 10, 'Hoja o carpeta')}<div class="aud-sb-pt"><div class="aud-sb-pf aud-sb-cab"><span>Hoja</span><span>A</span><span>B</span><span>C</span><span>D</span><span></span></div>${P.map(p => { const x = atrib(p.o); return `<div class="aud-sb-pf" data-sb-row><span class="aud-sb-pn">${esc(p.t)}</span>${['a', 'b', 'c', 'd'].map((k, i) => `<span class="aud-sb-ck ${x[k] ? 'ok' : 'no'}" title="${esc(ATRIB[i][0] + ' · ' + ATRIB[i][1])}: ${x[k] ? 'sí' : 'no'}"><small>${ATRIB[i][0]}</small>${x[k] ? '✓' : '✗'}</span>`).join('')}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="${esc(p.v)}" title="Abrir ${esc(p.t)}">Abrir</button></div>`; }).join('')}</div>` : '<p class="m-texto-suave">Todavía ninguna hoja de esta auditoría tiene firmas.</p>'}</section>`; }
    return top + mc + at + pap;
  }

  const tipoOp = S => { const H = S.op || {}; try { const cx = DIC() && DIC().calc ? DIC().calc(S) : null; if (cx) return cx.final; } catch (x) { } return H.manual || (H.pdf && H.pdf.tipo) || ''; };
  const vig = S => { try { return MT() ? MT().vigente(S) : null; } catch (x) { return null; } };
  function auto(k, S) {
    const a = Z.a;
    if (k === 'alc') {
      const v = vig(S), ap = MT() ? MT().aprobada(S) : false, mm = (a.miembros || []).filter(m => m.rol !== 'lector');
      return [`Auditoría de los estados financieros de ${a.entidad} por el año terminado el 31 de diciembre de ${a.anio}, de acuerdo con las Normas Internacionales de Auditoría.`,
        v && v.mat ? `Materialidad global de ${Q(v.mat)} sobre ${BASES[v.base] || v.base || 'la base escogida'}, error tolerable de ${Q(v.tol)} y umbral de diferencias de ${Q(v.umb)}; ${ap ? 'aprobada' : 'todavía sin aprobar'}.` : 'La materialidad todavía no está calculada.',
        mm.length ? `Equipo: ${mm.map(m => `${m.nombre || m.email}${ROLN[m.rol] ? ' (' + ROLN[m.rol].toLowerCase() + ')' : ''}`).join(', ')}.` : ''].filter(Boolean).join('\n');
    }
    if (k === 'areas') {
      const sum = (S.cent && S.cent.sum) || {}, L = ORDEN.filter(x => sum[x]).map(x => { const s = sum[x], t = linea(s.conclusion) || linea(s.obs); return `• ${x} ${LETN[x]}: ${(t || 'sin conclusión escrita').replace(/\.$/, '')}${cerrada(s) ? '' : ' (sumaria sin autorizar)'}.`; });
      const H = H03.filter(([x]) => S[x] && (S[x].firmas || S[x].obs)).map(([x, t]) => `• ${t}: ${cerrada(S[x]) ? 'autorizada' : 'sin autorizar'}${linea(S[x].obs) ? '. ' + linea(S[x].obs).replace(/\.$/, '') : ''}.`);
      if (!L.length && !H.length) return 'Todavía no hay sumarias ni cédulas con conclusión en la carpeta 03.';
      return [L.length ? 'Sumarias:' : '', ...L, H.length ? 'Cédulas:' : '', ...H].filter(Boolean).join('\n');
    }
    if (k === 'aj') {
      const P = S.partidas || [], tot = p => r2((p.lineas || []).reduce((s, l) => s + num(l.d), 0)), apr = P.filter(p => p.estado === 'aprobada'), pro = P.filter(p => p.estado === 'propuesta'), rech = P.filter(p => p.estado === 'rechazada');
      const D = S.difs || [], t = { res: 0, pat: 0 }; D.forEach(x => { t.res += num(x.res); t.pat += num(x.pat); }); const v = vig(S), mat = v ? num(v.mat) : 0, mx = Math.max(Math.abs(r2(t.res)), Math.abs(r2(t.pat)));
      const out = [apr.length ? `Ajustes y reclasificaciones aprobados: ${apr.length} por ${Q(r2(apr.reduce((s, p) => s + tot(p), 0)))}; ${S.revAj && S.revAj.carta ? 'se comunicaron al cliente en la carta de ajustes' : 'la carta de ajustes al cliente todavía no se saca'}.` : 'No hay ajustes ni reclasificaciones aprobados.'];
      if (pro.length) out.push(pro.length === 1 ? 'Queda 1 ajuste propuesto sin decidir.' : `Quedan ${pro.length} ajustes propuestos sin decidir.`);
      if (rech.length) out.push(`${rech.length} ${rech.length === 1 ? 'ajuste no aprobado pasó' : 'ajustes no aprobados pasaron'} a diferencias no corregidas.`);
      out.push(D.length ? `Diferencias no corregidas: ${D.length}, con efecto de ${Q(r2(t.res))} en resultados y ${Q(r2(t.pat))} en patrimonio; ${mat ? (mx > mat ? 'superan' : 'están por debajo de') + ' la materialidad de ' + Q(mat) : 'sin materialidad para compararlas'}.` : 'No hay diferencias no corregidas.');
      if ((S.omis || []).length) out.push(`Omisiones de revelación anotadas: ${S.omis.length}.`);
      return out.join('\n');
    }
    if (k === 'hal') {
      const L = S.hallazgos || [], I = (S.disc && S.disc.items) || {}, ok = L.filter(h => h.aprob === 'aprobado' && (I[h.id] || {}).res !== 'desvanecido'), des = L.filter(h => h.aprob === 'aprobado' && (I[h.id] || {}).res === 'desvanecido').length, pend = L.filter(h => !h.aprob).length;
      const out = [ok.length ? `Hallazgos aprobados que van a la carta a la gerencia (${ok.length}):` : 'No hay hallazgos aprobados para la carta a la gerencia.', ...ok.map(h => `• ${linea(h.titulo) || 'Sin título'}${linea(h.responsable) ? ' (responsable: ' + linea(h.responsable) + ')' : ''}`)];
      if (des) out.push(`${des} ${des === 1 ? 'hallazgo se desvaneció' : 'hallazgos se desvanecieron'} en la discusión con la administración.`);
      if (pend) out.push(`${pend} ${pend === 1 ? 'hallazgo queda' : 'hallazgos quedan'} por aprobar.`);
      return out.join('\n');
    }
    if (k === 'post') {
      const P = (S.finPost && S.finPost.post) || {}, I = P.items || {}, L = (P.erp && P.erp.lista) || [], c = r => L.filter(x => (I[x.k] || {}).r === r).length, pend = L.filter(x => !(I[x.k] || {}).r).length, G = (S.finPost && S.finPost.marcha) || {};
      const out = [P.erp ? `Hechos posteriores revisados hasta el ${fdl(P.fInforme || P.erp.hasta)}: ${L.length} movimientos del ERP después del cierre; ${c('ajusta')} ${c('ajusta') === 1 ? 'ajusta' : 'ajustan'} los estados, ${c('revela')} se ${c('revela') === 1 ? 'revela' : 'revelan'}${pend ? ' y ' + pend + (pend === 1 ? ' queda' : ' quedan') + ' por revisar' : ''}.` : 'Los movimientos posteriores al cierre todavía no se revisan.'];
      if (linea(P.otros)) out.push(`Otros hechos que se revelan: ${linea(P.otros)}`);
      out.push(G.concl ? `Empresa en funcionamiento: ${MARCHA_N[G.concl] || G.concl}.` : 'Empresa en funcionamiento: todavía sin conclusión.');
      return out.join('\n');
    }
    if (k === 'op') {
      const H = S.op || {}, t = tipoOp(S); let why = [];
      try { const cx = DIC() && DIC().calc ? DIC().calc(S) : null; if (cx) why = cx.why || []; } catch (x) { }
      return [t ? `Opinión propuesta: ${OP_N[t] || t}.` : 'La opinión todavía no está propuesta.', ...why.map(w => '• ' + w), H.pdf ? `El dictamen tiene PDF del ${fdl(H.pdf.en)}.` : ''].filter(Boolean).join('\n');
    }
    if (k === 'gen') {
      const t = tipoOp(S); if (!t) return '';
      return t === 'limpia' ? `Con base en los procedimientos aplicados y la evidencia obtenida, el equipo concluye que los estados financieros de ${a.entidad} al 31 de diciembre de ${a.anio} presentan razonablemente, en todos los aspectos materiales, su situación financiera y sus resultados, y que corresponde emitir una opinión no modificada.` : `Con base en los procedimientos aplicados y la evidencia obtenida, el equipo concluye que sobre los estados financieros de ${a.entidad} al 31 de diciembre de ${a.anio} corresponde emitir ${String(OP_N[t] || t).toLowerCase()}, por lo expuesto en las partes 3 a 6 de este memorando.`;
    }
    return '';
  }
  const texto = (S, k) => { const M = S.memo; if (M.fijo && M.fijo[k] != null) return M.fijo[k]; return M.txt[k] != null ? M.txt[k] : auto(k, S); };
  function falta(S) {
    const L = [], mt = MT();
    if (mt && !mt.aprobada(S)) L.push(['La materialidad no está aprobada.', 'aud-materialidad', '02.3']);
    const sum = (S.cent && S.cent.sum) || {}, sa = Object.keys(sum).filter(k => !cerrada(sum[k])).length; if (sa) L.push([`${sa} ${sa === 1 ? 'sumaria sin autorizar' : 'sumarias sin autorizar'}.`, 'aud-bg', '03']);
    const pro = (S.partidas || []).filter(p => p.estado === 'propuesta').length; if (pro) L.push([`${pro} ${pro === 1 ? 'ajuste propuesto' : 'ajustes propuestos'} sin decidir.`, 'aud-ajustes', '04.1']);
    const hp = (S.hallazgos || []).filter(h => !h.aprob).length; if (hp) L.push([`${hp} ${hp === 1 ? 'hallazgo' : 'hallazgos'} por aprobar.`, 'aud-hallazgos', '05.4']);
    const P = (S.finPost && S.finPost.post) || {}, I = P.items || {}, pp = ((P.erp && P.erp.lista) || []).filter(x => !(I[x.k] || {}).r).length;
    if (!P.erp) L.push(['Faltan los hechos posteriores al cierre.', 'aud-posteriores', '04.3']); else if (pp) L.push([`${pp} ${pp === 1 ? 'hecho posterior' : 'hechos posteriores'} por revisar.`, 'aud-posteriores', '04.3']);
    if (!((S.finPost && S.finPost.marcha) || {}).concl) L.push(['Falta la conclusión de empresa en funcionamiento.', 'aud-posteriores', '04.3']);
    if (!tipoOp(S)) L.push(['La opinión no está propuesta.', 'aud-opinion', '05.2']);
    return L;
  }
  function htmlMemo(S, ed) {
    const a = Z.a, M = S.memo, lk = cerrada(M), dis = !ed || lk ? 'disabled' : '', F = lk ? [] : falta(S), t = tipoOp(S), nMan = SECS.filter(([k]) => M.txt[k] != null).length;
    const est = lk ? 'Aprobado' : firmaDe(M, 'reviso') ? 'Revisado' : firmaDe(M, 'elaboro') ? 'Preparado' : 'Borrador';
    const top = `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">04.6 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>Memorando de conclusión</h2><p>Se arma solo con lo que ya tiene la auditoría; cada parte se puede corregir.${M.pdf ? ' Último PDF: ' + esc(fdl(M.pdf.en)) + '.' : ''}</p></div><div class="aud-heroe-b">${M.pdf ? `<button type="button" class="aud-btn aud-oro" data-sb-mpver title="Ver el PDF del memorando aprobado">${OJO}Ver el PDF</button>` : ''}${lk && ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-mpdf title="Volver a armar el PDF del memorando aprobado y guardarlo en 04.6">Volver a sacar el PDF</button>` : ''}</div></section>`;
    const k = `<div class="aud-kpis">${kpi('Estado', est, lk ? 'Bloqueado' : 'Se puede corregir', lk ? 'aud-ce-ok' : '')}${kpi('Opinión propuesta', t ? esc((OP_N[t] || t).replace(/^Opinión /, '').replace(/^\w/, c => c.toUpperCase())) : '—', t ? 'De 05.2' : 'Sin proponer')}${kpi('Corregidas a mano', String(nMan), 'De ' + SECS.length + ' partes')}${kpi('Pendientes', String(F.length), lk ? 'Aprobado' : F.length ? 'Solo avisa' : 'Nada pendiente', F.length ? 'aud-ce-mal' : 'aud-ce-ok')}</div>`;
    const fal = F.length ? `<section class="aud-card"><h3>Antes de aprobar</h3><p class="m-texto-suave">Esto todavía no está terminado en la auditoría; el memorando se puede firmar igual, pero sale con lo que hay.</p><div class="aud-sb-fal">${F.map(([x, v, n]) => `<div class="aud-sb-fl"><span>${esc(x)}</span><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="${v}" title="Abrir ${n}">Abrir ${n}</button></div>`).join('')}</div></section>` : '';
    const secs = SECS.map(([kk, tt]) => {
      const v = texto(S, kk), man = M.txt[kk] != null, cambio = !lk && man && M.base[kk] != null && M.base[kk] !== auto(kk, S), fu = FUENTE[kk];
      const chip = lk ? '' : `<span class="aud-im-ch ${cambio ? 'av' : man ? '' : 'ok'}" data-sb-chip="${kk}">${cambio ? 'Cambió en la auditoría' : man ? 'Corregido a mano' : kk === 'gen' ? (v ? 'Sugerido' : 'Por escribir') : 'Se llena solo'}</span>`;
      const cuerpo = lk ? `<div class="aud-sb-txt">${parrafos(v)}</div>` : `<label class="erp-campo"><span class="sr-only">${esc(tt)}</span><textarea class="aud-cn-r aud-sb-ta" rows="${Math.min(14, Math.max(3, v.split('\n').length + 1))}" data-sb-memo="${kk}" ${dis} placeholder="${kk === 'gen' ? 'Escribe la conclusión general de la auditoría' : ''}">${esc(v)}</textarea></label>`;
      const acc = `${!lk && ed && man ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-rell="${kk}" title="Quitar tu corrección y volver a llenar esta parte con lo que tiene la auditoría">Volver a llenar</button>` : ''}${fu ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="${fu[1]}" title="Abrir ${fu[0]}, de donde sale esta parte">Abrir ${fu[0]}</button>` : ''}`;
      const l1 = String(v || '').split('\n').map(x => x.trim()).find(Boolean) || (kk === 'gen' ? 'Por escribir' : 'Sin texto'), ab = Z.memAb[kk] != null ? Z.memAb[kk] : (!lk && (cambio || (kk === 'gen' && !v)));
      return `<details class="aud-card aud-sb-sec" data-sb-parte="${kk}" ${ab ? 'open' : ''}><summary class="aud-sb-sh" title="Abre o cierra «${esc(tt)}»"><span class="aud-sb-st"><h3>${esc(tt)}</h3><small data-sb-l1="${kk}">${esc(l1)}</small></span>${chip}<span class="aud-sb-fl2" aria-hidden="true"></span></summary>${cuerpo}${cambio ? '<p class="m-texto-suave">Lo de la auditoría cambió después de que lo corregiste: «Volver a llenar» trae lo nuevo y quita tu corrección.</p>' : ''}${acc ? `<div class="aud-acc">${acc}</div>` : ''}</details>`;
    }).join('');
    const todas = SECS.every(([kk]) => Z.memAb[kk]);
    const cabP = `<div class="aud-sb-pcab"><h3>Las ${SECS.length} partes</h3><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-todas="${todas ? '0' : '1'}" title="${todas ? 'Cierra todas las partes del memorando' : 'Abre todas las partes del memorando para leerlas o corregirlas'}">${todas ? 'Cerrar todas' : 'Abrir todas'}</button></div>`;
    const prev = `<details class="aud-card aud-mas" data-sb-prev><summary><b>Vista previa</b><small>Así sale el memorando en PDF</small></summary><div class="aud-fn-prev" data-sb-prevc>${htmlDocMemo()}</div></details>`;
    return top + k + fal + cabP + secs + prev + firmasMemo(M, ed, lk);
  }
  function firmasMemo(M, ed, lk) {
    const yo = yoMail(), otras = f => FIRMAS_M.filter(([g]) => g !== f).map(([g]) => firmaDe(M, g)).filter(Boolean);
    const cas = FIRMAS_M.map(([f, t]) => {
      const z = firmaDe(M, f);
      if (z) return `<div class="aud-mt-fi"><span class="aud-eti">${t}</span><b>${esc(z.nombre)}</b><small>${esc(fdl(z.en))}</small>${ed && !lk && f !== 'autorizo' && !z.deAuditOS && z.email === yo ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-mquitar="${f}" title="Quitar tu firma de ${t}">Quitar mi firma</button>` : ''}</div>`;
      if (!ed || lk) return `<div class="aud-mt-fi"><span class="aud-eti">${t}</span><small>Sin firmar</small></div>`;
      const ya = !A.DEMO && otras(f).some(o => o.email && o.email === yo), noApr = f === 'autorizo' && !aprobMemo(), faltan = f === 'autorizo' && !(firmaDe(M, 'elaboro') && firmaDe(M, 'reviso')), sinPrep = f === 'reviso' && !firmaDe(M, 'elaboro');
      const why = ya ? 'Cuatro ojos: ya firmaste otra casilla; firma otra persona.' : noApr ? 'Aprueba el auditor principal o Administración.' : faltan ? 'Primero firman quien preparó y quien revisó.' : sinPrep ? 'Primero firma quien preparó.' : '';
      return `<div class="aud-mt-fi"><span class="aud-eti">${t}</span>${why ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" disabled title="${esc(why)}">${f === 'autorizo' ? 'Aprobar' : 'Firmar'}</button><small>${esc(why)}</small>` : `<button type="button" class="m-btn ${f === 'autorizo' ? 'm-btn-primario' : 'm-btn-secundario'} m-btn-sm" data-sb-mfirmar="${f}" title="${f === 'autorizo' ? 'Aprobar el memorando: queda bloqueado y el PDF se guarda en 04.6' : 'Firmar como ' + t.toLowerCase()}">${f === 'autorizo' ? 'Aprobar' : 'Firmar'}</button>`}</div>`;
    }).join('');
    return `<section class="aud-card"><h3>Firmas</h3><p class="m-texto-suave">Cuatro ojos: quien preparó no revisa ni aprueba. Aprueba el auditor principal o Administración.</p><div class="aud-mt-fs">${cas}</div>${lk && jefe() ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-mreabrir title="Quitar la aprobación para volver a corregir el memorando (queda en el historial)">Reabrir (quita la aprobación)</button></div>' : ''}</section>`;
  }
  function htmlDocMemo() {
    const a = Z.a, S = Z.S, M = S.memo, f = firmaDe(M, 'autorizo');
    return `<div class="m-doc aud-mt-doc aud-sb-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>Memorando de conclusión de la auditoría</h1><p>${esc(a.entidad)} · estados financieros al 31 de diciembre de ${esc(a.anio)} · Ref. MC</p></div></header>
      <p><b>Para:</b> archivo de la auditoría · <b>Fecha:</b> ${esc(fechaLarga((f && f.en) || A.hoyISO()))}</p>
      ${SECS.map(([k, t]) => `<h2>${esc(t)}</h2>${parrafos(texto(S, k))}`).join('')}
      <div class="aud-mt-dfi aud-cn-dfi">${FIRMAS_M.map(([k, t]) => { const z = firmaDe(M, k); return `<div><small>${t}</small><b>${z ? esc(z.nombre) : '&nbsp;'}</b><small>${z ? esc(fdl(z.en)) : 'Sin firmar'}</small></div>`; }).join('')}</div>
      <p class="aud-mt-pie">Auditores & Consultores MONTERROSO · NIA 230 · NIA 450 · NIA 700</p></div>`;
  }

  const propiaV = v => !A.DEMO && ((v.porEmail && v.porEmail === yoMail()) || (!v.porEmail && v.por && v.por === A.iniciales()));
  const sigN = (S, doc) => S.borr.v.filter(v => v.doc === doc).reduce((m, v) => Math.max(m, Number(v.n) || 0), 0) + 1;
  const llaveDe = r => r ? (r.ruta || r.nombre || '') + '|' + (r.en || '') : '';
  const nombreB = (a, doc, n, e) => `Borrador ${(DOCB.find(d => d[0] === doc) || DOCB[3])[2]} v${n} ${sello(a)}.${e || 'pdf'}`;
  const verObj = (doc, n, origen, archivo, llave, en, por, nota) => ({ id: uid('bv'), doc, n, origen, archivo: archivo || null, llave: llave || '', en: en || ahora(), por: por || yoNom(), porEmail: origen === 'mano' ? yoMail() : '', estado: 'borrador', hist: [{ e: 'borrador', en: ahora(), por: yoNom() }], nota: nota || '' });
  async function copiaA51(a, src, nombre) {
    if (A.DEMO || !a.carpeta || !src || !src.ruta) return null;
    const r = await fetch('/api/archivo?ruta=' + encodeURIComponent(src.ruta) + (src.fid ? '&fid=' + src.fid : '')); if (!r.ok) return null;
    const b = await r.blob(); return A.subirAud(a.carpeta, subDe(a, D51), nombre, new File([b], nombre, { type: b.type || 'application/pdf' }));
  }
  async function sincronizar() {
    const a = Z.a, S = Z.S, V = S.borr.v; let n = 0;
    for (const d of DOCB.slice(0, 3)) {
      const src = S[d[3]] && S[d[3]][d[4]], ll = llaveDe(src); if (!src || !ll || V.some(v => v.llave === ll)) continue;
      const k = sigN(S, d[0]); let arch = src; try { const c = await copiaA51(a, src, nombreB(a, d[0], k, ext(src.nombre) || 'pdf')); if (c) arch = c; } catch (x) { }
      V.push(verObj(d[0], k, 'auto', arch, ll, src.en, src.por)); n++;
    }
    if (n) await enCola();
  }
  async function versionPdf(a, S, doc, file, r) {
    if (!A || !a || !S) return; ase(S); const d = DOCB.find(x => x[0] === doc); if (!d) return;
    const ll = llaveDe(r); if (ll && S.borr.v.some(v => v.llave === ll)) return;
    const k = sigN(S, doc); let arch = r || null;
    try { if (!A.DEMO && a.carpeta && file) { const nom = nombreB(a, doc, k, 'pdf'), c = await A.subirAud(a.carpeta, subDe(a, D51), nom, new File([file], nom, { type: 'application/pdf' })); if (c) arch = c; } } catch (x) { }
    const v = verObj(doc, k, 'auto', arch, ll, r && r.en, yoNom()); v.porEmail = yoMail(); S.borr.v.push(v);
  }
  function htmlBorr(S, ed) {
    const a = Z.a, V = S.borr.v, cnt = e => V.filter(v => v.estado === e).length, ult = V.slice().sort((x, y) => String(y.en).localeCompare(String(x.en)))[0];
    const top = `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">05.1 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>Borradores</h2><p>Cada versión del dictamen, los estados y la carta; nadie aprueba lo suyo.</p></div></section>`;
    const k = `<div class="aud-kpis">${kpi('Versiones', String(V.length), V.length === 1 ? 'Una versión' : V.length + ' en total')}${kpi('Borradores', String(cnt('borrador')), '')}${kpi('En revisión', String(cnt('revision')), '', cnt('revision') ? 'aud-ce-mal' : '')}${kpi('Aprobadas', String(cnt('aprobado')), ult ? 'Última el ' + esc(fdl(ult.en)) : 'Sin versiones', cnt('aprobado') ? 'aud-ce-ok' : '')}</div>`;
    const cmp = Z.cmp.length ? `<section class="aud-card aud-sb-cmpb"><span>${Z.cmp.length === 1 ? 'Escoge otra versión para comparar.' : 'Las dos versiones están listas para comparar.'}</span><div class="aud-acc">${Z.cmp.length === 2 ? '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-sb-cmpir title="Abrir las dos versiones lado a lado">Comparar las dos</button>' : ''}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-cmpx title="Quitar las versiones escogidas para comparar">Quitar la selección</button></div></section>` : '';
    const sub = ed ? `<section class="aud-card"><h3>Subir un borrador</h3><div class="aud-cn-meta"><label class="erp-campo"><span>Documento</span>${selec('data-sb-bn="doc"', 'dictamen', DOCB.map(d => [d[0], d[1]]))}</label><label class="erp-campo aud-cn-ancho"><span>Nota</span><input data-sb-bn="nota" placeholder="Qué cambió en esta versión"></label></div><div class="aud-acc"><button type="button" class="m-btn m-btn-primario m-btn-sm" data-sb-bsubir title="Escoger el archivo (PDF, Word o imagen) y guardarlo en 05.1 Borradores como versión nueva">Escoger el archivo y subir a 05.1</button></div></section>` : '';
    const docs = DOCB.map(d => {
      const L = V.filter(v => v.doc === d[0]).sort((x, y) => (Number(y.n) || 0) - (Number(x.n) || 0));
      if (!L.length && d[0] === 'otro') return '';
      const vac = `<p class="m-texto-suave">Todavía no hay versiones.${d[5] ? ` Salen solas cuando se saca el PDF en ${d[5]}.` : ''}</p>${d[6] ? `<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="${d[6]}" title="Abrir ${d[5]}">Abrir ${d[5]}</button></div>` : ''}`;
      return `<section class="aud-card"><h3>${esc(d[1])}${L.length ? ` (${L.length})` : ''}</h3>${L.length ? buscador(L.length, 12, 'Versión, quién o nota') + `<div class="aud-sb-vs">${L.map(v => filaV(v, ed, d)).join('')}</div>` : vac}</section>`;
    }).join('');
    return top + k + cmp + sub + docs;
  }
  function filaV(v, ed, d) {
    const [et, cls] = ESTB[v.estado] || ESTB.borrador, sel = Z.cmp.includes(v.id), prop = propiaV(v), apr = aprobBorr();
    const b = [];
    if (ed && v.estado === 'borrador') b.push(`<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-best="${v.id}|revision" title="Pasar esta versión a revisión">Mandar a revisión</button>`);
    if (ed && v.estado === 'revision') {
      const why = !apr ? 'Aprueba el auditor principal, el encargado o Administración.' : prop ? 'Tú hiciste esta versión: la aprueba otra persona.' : '';
      b.push(why ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" disabled title="${esc(why)}">Aprobar</button>` : `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-sb-best="${v.id}|aprobado" title="Aprobar esta versión">Aprobar</button>`);
      b.push(`<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-best="${v.id}|borrador" title="Devolver esta versión a borrador">Devolver a borrador</button>`);
    }
    if (ed && v.estado === 'aprobado' && jefe()) b.push(`<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-best="${v.id}|revision" title="Quitar la aprobación (queda en el historial)">Quitar la aprobación</button>`);
    if (ed && v.estado === 'borrador' && (jefe() || prop || A.DEMO || v.por === yoNom())) b.push(`<button type="button" class="m-icono-btn" data-sb-bdel="${v.id}" aria-label="Quitar la versión ${v.n}" title="Quitar la versión ${v.n} de la lista (el archivo se queda en la carpeta)">${EQUIS}</button>`);
    const h = (v.hist || []).slice(-1)[0];
    return `<div class="aud-sb-v${sel ? ' on' : ''}" data-sb-row><span class="aud-sb-vn"><b>v${esc(v.n)} · ${esc(fdl(v.en))} · ${esc(v.por)}</b><small>${v.origen === 'auto' ? 'Sola, del PDF de ' + esc(d[5] || '') : 'Subida a mano'}${v.nota ? ' · ' + esc(v.nota) : ''}${v.aprobo ? ' · aprobó ' + esc(v.aprobo.nombre) + ' el ' + esc(fdl(v.aprobo.en)) : h && h.e !== 'borrador' && v.estado !== 'aprobado' ? ' · ' + esc(ESTB[h.e] ? ESTB[h.e][0].toLowerCase() : h.e) + ' desde el ' + esc(fdl(h.en)) + ' (' + esc(h.por) + ')' : ''}</small></span><span class="aud-im-ch ${cls}">${et}</span><span class="aud-sb-va">${btnOjo(`data-sb-bver="${v.id}"`, 'Ver la versión ' + v.n)}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-bcmp="${v.id}" aria-pressed="${sel}" title="${sel ? 'Quitar de la comparación' : 'Escoger esta versión para comparar con otra'}">${sel ? 'Escogida' : 'Comparar'}</button>${b.join('')}</span></div>`;
  }
  async function comparar() {
    const S = Z.S, L = Z.cmp.map(id => S.borr.v.find(v => v.id === id)).filter(Boolean); if (L.length < 2) return;
    const tit = v => `${(DOCB.find(d => d[0] === v.doc) || DOCB[3])[1]} · v${v.n} · ${fdl(v.en)}`;
    const f = A.abrirHoja('Comparar versiones', `<div class="erp-hoja-cuerpo aud-sb-cmp">${L.map((v, i) => `<div class="aud-sb-cmpc"><b>${esc(tit(v))}</b><small>${esc((ESTB[v.estado] || ESTB.borrador)[0])} · ${esc(v.por)}${v.nota ? ' · ' + esc(v.nota) : ''}</small><div class="aud-sb-cmpv" data-sb-cv="${i}">${A.htmlBarra('Abriendo ' + (v.archivo ? v.archivo.nombre : ''))}</div></div>`).join('')}</div>`, '');
    const h = f.querySelector('.erp-hoja'); if (h) h.classList.add('erp-dc-hoja-ver', 'aud-sb-hcmp');
    L.forEach(async (v, i) => {
      const caja = f.querySelector(`[data-sb-cv="${i}"]`);
      if (!v.archivo || !v.archivo.ruta) { caja.innerHTML = `<p class="m-texto-suave">${A.DEMO ? 'En la demo el archivo no se guarda en carpetas.' : 'Esta versión no tiene archivo.'}</p>`; return; }
      try { const r = await fetch('/api/archivo?ruta=' + encodeURIComponent(v.archivo.ruta) + (v.archivo.fid ? '&fid=' + v.archivo.fid : '')); if (!r.ok) throw new Error('No se encontró en la carpeta de la auditoría. ¿Se movió?');
        const b = await r.blob(), u = URL.createObjectURL(b), e = ext(v.archivo.nombre); setTimeout(() => URL.revokeObjectURL(u), 600000);
        caja.innerHTML = e === 'pdf' ? `<iframe class="aud-ver-pdf" src="${u}" title="${esc(tit(v))}"></iframe>` : /^(jpe?g|png|webp|gif)$/.test(e) ? `<img class="aud-ver-img" src="${u}" alt="${esc(tit(v))}">` : `<p class="m-texto-suave">Este tipo de archivo no se ve aquí.</p><a class="m-btn m-btn-secundario m-btn-sm" href="${u}" download="${esc(v.archivo.nombre)}" title="Bajar ${esc(v.archivo.nombre)}">Bajar</a>`;
      } catch (z) { caja.innerHTML = `<p class="erp-rtu-avisos">${esc(z.message)}</p>`; }
    });
  }
  const verArch = arch => { if (!arch) { A.aviso(A.DEMO ? 'En la demo el archivo no se guarda en carpetas.' : 'Este registro no tiene archivo.'); return; } if (LEG()) LEG().verDoc(arch); };
  const pedirArch = fn => { if (LEG() && LEG().pedirArchivo) { LEG().pedirArchivo(fn); return; } const i = document.createElement('input'); i.type = 'file'; i.accept = '.pdf,.jpg,.jpeg,.png,.webp,.docx,.doc,.xlsx,.xls,.eml,.msg'; i.addEventListener('change', () => { if (i.files[0]) fn(i.files[0]); }); i.click(); };
  async function subirA(dir, nombre, file) {
    const a = Z.a; if (A.DEMO) { A.aviso('En la demo no se guarda en carpetas: queda anotado sin archivo.', 8000); return null; }
    if (!a.carpeta) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return null; }
    try { return await A.subirAud(a.carpeta, subDe(a, dir), nombre, file); } catch (x) { A.aviso('No se pudo subir: ' + (x.message || x), 9000); return null; }
  }

  function registro(S) {
    const R = S.corr.reg.map(x => Object.assign({ origen: 'mano' }, x));
    S.corr.min.forEach(m => R.push({ id: m.id, f: m.f, tipo: 'minuta', dir: '', con: (m.asis || []).filter(x => x.lado === 'cliente').map(x => x.nom).filter(Boolean).join(', '), asunto: m.tema || (TIPR.find(t => t[0] === m.tipo) || TIPR[4])[1], archivo: m.pdf || null, origen: 'minuta' }));
    OTRAS.forEach(([k, f, t, de, dir, v, con]) => { const o = S[k] && S[k][f]; if (o) R.push({ id: 'o-' + k + '-' + f, f: String(o.en || '').slice(0, 10), tipo: dir === 'minuta' ? 'minuta' : 'carta', dir: dir === 'minuta' ? '' : dir, con: con(S), asunto: t, archivo: o, origen: 'otra', de, v }); });
    ((S.conf && S.conf.lista) || []).filter(x => x.status === 'Enviado' || x.status === 'Recibido').forEach((x, i) => R.push({ id: 'cf-' + (x.id || i), f: x.fecha || '', tipo: 'carta', dir: x.status === 'Recibido' ? 'recibida' : 'enviada', con: x.tercero || '', asunto: 'Confirmación externa' + (x.tipo ? ' · ' + x.tipo : ''), archivo: null, origen: 'otra', de: '03.5', v: 'aud-confirmaciones' }));
    return R.sort((x, y) => String(y.f || '').localeCompare(String(x.f || '')));
  }
  function htmlCorr(S, ed) {
    const a = Z.a, R = registro(S), pend = S.corr.min.reduce((n, m) => n + (m.acuerdos || []).filter(x => !x.hecho && linea(x.t)).length, 0);
    const top = `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">06.1 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>Correspondencia y minutas</h2><p>Cartas, correos, llamadas y minutas con su archivo en 06.1; lo de otras pantallas sale solo.</p></div>${a.carpeta ? '<div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-sb-abrir title="Abrir la carpeta 06.1 Correspondencia y minutas en el servidor">Abrir la carpeta 06.1</button></div>' : ''}</section>`;
    const k = `<div class="aud-kpis">${kpi('Registros', String(R.length), 'Con lo de otras pantallas')}${kpi('Enviadas', String(R.filter(x => x.dir === 'enviada').length), '')}${kpi('Minutas', String(S.corr.min.length), '')}${kpi('Compromisos pendientes', String(pend), pend ? 'De las minutas' : 'Ninguno', pend ? 'aud-ce-mal' : 'aud-ce-ok')}</div>`;
    const tabs = `<div class="aud-fp-tabs" role="tablist">${[['reg', 'Registro'], ['min', 'Minutas']].map(([x, t]) => `<button type="button" role="tab" aria-selected="${Z.tab === x}" class="m-btn m-btn-sm ${Z.tab === x ? 'm-btn-primario' : 'm-btn-secundario'}" data-sb-tab="${x}" title="Ver ${t.toLowerCase()}">${t}</button>`).join('')}</div>`;
    return top + k + tabs + (Z.tab === 'min' ? htmlMin(S, ed) : htmlReg(S, ed, R));
  }
  function htmlReg(S, ed, R) {
    const F = [['', 'Todas', R.length], ['enviada', 'Enviadas', R.filter(x => x.dir === 'enviada').length], ['recibida', 'Recibidas', R.filter(x => x.dir === 'recibida').length], ['minuta', 'Minutas', R.filter(x => x.tipo === 'minuta').length]];
    const V = R.filter(x => !Z.fil || (Z.fil === 'minuta' ? x.tipo === 'minuta' : x.dir === Z.fil));
    const chips = `<div class="aud-rv-fils">${F.map(([x, t, n]) => `<button type="button" class="m-btn m-btn-sm ${Z.fil === x ? 'm-btn-primario' : 'm-btn-secundario'}" aria-pressed="${Z.fil === x}" data-sb-fil="${x}" title="Mostrar ${t.toLowerCase()}">${t} (${n})</button>`).join('')}</div>`;
    const nuevo = Z.edit && Z.edit.nuevo ? filaEdit() : '';
    const fila = x => {
      if (Z.edit && !Z.edit.nuevo && Z.edit.id === x.id) return filaEdit();
      const quien = x.con ? (x.dir === 'recibida' ? 'de ' : x.dir ? 'a ' : 'con ') + x.con : '';
      const acc = x.origen === 'otra' ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="${esc(x.v)}" title="Abrir ${esc(x.de)}">Abrir ${esc(x.de)}</button>` : x.origen === 'minuta' ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-tab="min" title="Ir a las minutas">Ver la minuta</button>` : ed ? `<button type="button" class="m-icono-btn" data-sb-redit="${esc(x.id)}" aria-label="Editar ${esc(x.asunto || 'el registro')}" title="Editar este registro">${LAPIZ}</button>` : '';
      return `<div class="aud-sb-r" data-sb-row><span class="aud-sb-rf">${esc(fdl(x.f) || '—')}</span><span class="aud-sb-rn"><b>${esc(x.asunto || 'Sin asunto')}</b><small>${esc([TIPN[x.tipo] || 'Otro', x.dir ? DIRN[x.dir] : '', quien].filter(Boolean).join(' · '))}${x.nota ? ' · ' + esc(x.nota) : ''}</small></span><span class="aud-sb-ro">${x.origen === 'otra' ? `<span class="aud-im-ch">De ${esc(x.de)}</span>` : x.origen === 'minuta' ? '<span class="aud-im-ch">Minuta</span>' : ''}</span><span class="aud-sb-ra">${x.archivo ? btnOjo(`data-sb-rver="${esc(x.id)}"`, 'Ver ' + (x.asunto || 'el archivo')) : '<small class="m-texto-suave">Sin archivo</small>'}${acc}</span></div>`;
    };
    const lista = V.length ? `${buscador(V.length, 12, 'Asunto, con quién o nota')}<div class="aud-sb-rs">${V.map(fila).join('')}</div>` : '<p class="m-texto-suave">Todavía no hay nada anotado.</p>';
    return `<section class="aud-card"><div class="aud-sb-sh"><h3>Registro</h3>${ed && !Z.edit ? '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-sb-rnuevo title="Anotar una carta, correo o llamada">Anotar</button>' : ''}</div>${chips}${nuevo}${lista}</section>`;
  }
  function filaEdit() {
    const d = Z.edit.d, nv = Z.edit.nuevo;
    return `<div class="aud-sb-ed"><h4>${nv ? 'Anotar' : 'Editar el registro'}</h4><div class="aud-cn-meta"><label class="erp-campo"><span>Fecha</span><input type="date" data-sb-rd="f" value="${esc(d.f || '')}"></label><label class="erp-campo"><span>Tipo</span>${selec('data-sb-rd="tipo"', d.tipo, TIPOC)}</label><label class="erp-campo"><span>Enviada o recibida</span>${selec('data-sb-rd="dir"', d.dir, [['enviada', 'Enviada'], ['recibida', 'Recibida']])}</label><label class="erp-campo"><span>Con quién</span><input data-sb-rd="con" value="${esc(d.con || '')}" placeholder="Persona o empresa"></label><label class="erp-campo aud-cn-ancho"><span>Asunto</span><input data-sb-rd="asunto" value="${esc(d.asunto || '')}" placeholder="De qué se trata"></label><label class="erp-campo aud-cn-ancho"><span>Nota</span><input data-sb-rd="nota" value="${esc(d.nota || '')}"></label></div>${d.archivo ? `<p class="m-texto-suave">Archivo: ${esc(d.archivo.nombre || '')}</p>` : ''}<div class="aud-acc"><button type="button" class="m-btn m-btn-primario m-btn-sm" data-sb-rguardar title="Guardar el registro">Guardar</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-rguardar="subir" title="Guardar y escoger el archivo para subirlo a 06.1">${d.archivo ? 'Guardar y cambiar el archivo' : 'Guardar y subir el archivo'}</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-rcancel title="Dejar sin guardar">Cancelar</button>${nv ? '' : '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-rquitar title="Quitar este registro de la lista (el archivo se queda en la carpeta)">Quitar</button>'}</div></div>`;
  }
  function htmlMin(S, ed) {
    if (Z.min) return editorMin();
    const L = S.corr.min.slice().sort((x, y) => String(y.f || '').localeCompare(String(x.f || ''))), hoy = A.hoyISO(), P = [];
    L.forEach(m => (m.acuerdos || []).forEach((x, i) => { if (!x.hecho && linea(x.t)) P.push({ m, x, i }); }));
    const comp = P.length ? `<section class="aud-card"><h3>Compromisos pendientes (${P.length})</h3>${buscador(P.length, 12, 'Compromiso o responsable')}<div class="aud-sb-rs">${P.map(({ m, x, i }) => { const venc = x.fecha && x.fecha < hoy; return `<div class="aud-sb-cp" data-sb-row><span class="aud-sb-rn"><b>${esc(x.t)}</b><small>${esc([x.resp, x.fecha ? 'para el ' + fdl(x.fecha) : '', 'minuta del ' + fdl(m.f)].filter(Boolean).join(' · '))}</small></span>${venc ? '<span class="aud-im-ch mal">Vencido</span>' : '<span></span>'}${ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-hecho="${esc(m.id)}|${i}" title="Marcar el compromiso como cumplido">Hecho</button>` : '<span></span>'}</div>`; }).join('')}</div></section>` : '';
    const fila = m => { const nA = (m.acuerdos || []).filter(x => linea(x.t)).length, nP = (m.acuerdos || []).filter(x => linea(x.t) && !x.hecho).length, tt = (TIPR.find(t => t[0] === m.tipo) || TIPR[4])[1];
      return `<div class="aud-sb-m" data-sb-row><span class="aud-sb-rf">${esc(fdl(m.f) || '—')}</span><span class="aud-sb-rn"><b>${esc(m.tema || tt)}</b><small>${esc([tt, m.lugar, (m.asis || []).length + ' asistentes', nA + (nA === 1 ? ' acuerdo' : ' acuerdos') + (nP ? ' (' + nP + (nP === 1 ? ' pendiente)' : ' pendientes)') : '')].filter(Boolean).join(' · '))}</small></span><span class="aud-sb-ro">${m.cerrada ? '<span class="aud-im-ch ok">Cerrada</span>' : ''}</span><span class="aud-sb-ra">${m.pdf ? btnOjo(`data-sb-mver="${esc(m.id)}"`, 'Ver el PDF de la minuta') : ''}${ed && !m.cerrada ? `<button type="button" class="m-icono-btn" data-sb-meditar="${esc(m.id)}" aria-label="Editar la minuta" title="Editar la minuta">${LAPIZ}</button>` : ''}${ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-mpdfm="${esc(m.id)}" title="Armar el PDF de la minuta y guardarlo en 06.1">${m.pdf ? 'Volver a sacar el PDF' : 'Sacar el PDF'}</button>` : ''}${ed && !m.cerrada ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-mcerrar="${esc(m.id)}" title="Cerrar la minuta: ya no se edita">Cerrar</button>` : ''}${ed && m.cerrada && jefe() ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-mreab="${esc(m.id)}" title="Reabrir la minuta para corregirla">Reabrir</button>` : ''}</span></div>`; };
    return comp + `<section class="aud-card"><div class="aud-sb-sh"><h3>Minutas${L.length ? ` (${L.length})` : ''}</h3>${ed ? '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-sb-mnueva title="Escribir la minuta de una reunión">Nueva minuta</button>' : ''}</div>${L.length ? buscador(L.length, 12, 'Tema, lugar o tipo') + `<div class="aud-sb-rs">${L.map(fila).join('')}</div>` : '<p class="m-texto-suave">Todavía no hay minutas. Cada reunión con el cliente lleva sus asistentes, los temas, los acuerdos y los compromisos con responsable y fecha.</p>'}</section>`;
  }
  function editorMin() {
    const d = Z.min.d;
    return `<section class="aud-card"><h3>${Z.min.nuevo ? 'Nueva minuta' : 'Editar la minuta'}</h3><div class="aud-cn-meta"><label class="erp-campo"><span>Fecha</span><input type="date" data-sb-md="f" value="${esc(d.f || '')}"></label><label class="erp-campo"><span>Hora</span><input type="time" data-sb-md="hora" value="${esc(d.hora || '')}"></label><label class="erp-campo"><span>Tipo de reunión</span>${selec('data-sb-md="tipo"', d.tipo, TIPR)}</label><label class="erp-campo"><span>Lugar</span><input data-sb-md="lugar" value="${esc(d.lugar || '')}" placeholder="Oficinas del cliente, videollamada…"></label><label class="erp-campo aud-cn-ancho"><span>Tema</span><input data-sb-md="tema" value="${esc(d.tema || '')}" placeholder="De qué se trató la reunión"></label></div></section>
      <section class="aud-card"><h3>Asistentes</h3><div class="aud-sb-ls">${d.asis.map((x, i) => `<div class="aud-sb-as"><label class="erp-campo"><span>Nombre</span><input data-sb-ma="${i}|nom" value="${esc(x.nom || '')}"></label><label class="erp-campo"><span>Cargo</span><input data-sb-ma="${i}|cargo" value="${esc(x.cargo || '')}"></label><label class="erp-campo"><span>Por</span>${selec(`data-sb-ma="${i}|lado"`, x.lado, [['firma', 'La firma'], ['cliente', 'El cliente']])}</label><button type="button" class="m-icono-btn" data-sb-masx="${i}" aria-label="Quitar el asistente" title="Quitar este asistente">${EQUIS}</button></div>`).join('')}</div><div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-masis title="Agregar otro asistente">Agregar asistente</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-mequipo title="Agregar a los del equipo de la auditoría que no están">Traer el equipo de la auditoría</button></div></section>
      <section class="aud-card"><h3>Temas tratados</h3><label class="erp-campo"><span class="sr-only">Temas tratados</span><textarea class="aud-cn-r" rows="5" data-sb-md="temas" placeholder="Lo que se habló, un tema por línea">${esc(d.temas || '')}</textarea></label></section>
      <section class="aud-card"><h3>Acuerdos y compromisos</h3><div class="aud-sb-ls">${d.acuerdos.map((x, i) => `<div class="aud-sb-ac"><label class="erp-campo"><span>Acuerdo o compromiso</span><input data-sb-mc="${i}|t" value="${esc(x.t || '')}"></label><label class="erp-campo"><span>Responsable</span><input data-sb-mc="${i}|resp" value="${esc(x.resp || '')}"></label><label class="erp-campo"><span>Para el</span><input type="date" data-sb-mc="${i}|fecha" value="${esc(x.fecha || '')}"></label><button type="button" class="m-icono-btn" data-sb-macx="${i}" aria-label="Quitar el acuerdo" title="Quitar este acuerdo">${EQUIS}</button></div>`).join('')}</div><div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-macu title="Agregar otro acuerdo o compromiso">Agregar acuerdo</button></div></section>
      <section class="aud-card"><div class="aud-acc"><button type="button" class="m-btn m-btn-primario m-btn-sm" data-sb-mguardar title="Guardar la minuta">Guardar la minuta</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-mcancel title="Dejar sin guardar">Cancelar</button></div></section>`;
  }
  function htmlDocMin(m) {
    const a = Z.a, tt = (TIPR.find(t => t[0] === m.tipo) || TIPR[4])[1], F = (m.asis || []).filter(x => x.lado !== 'cliente'), K = (m.asis || []).filter(x => x.lado === 'cliente'), Ac = (m.acuerdos || []).filter(x => linea(x.t));
    const tabla = (L, t) => L.length ? `<h2>${t}</h2><table><thead><tr><th>Nombre</th><th>Cargo</th></tr></thead><tbody>${L.map(x => `<tr><td>${esc(x.nom || '')}</td><td>${esc(x.cargo || '')}</td></tr>`).join('')}</tbody></table>` : '';
    const firmas = [...F, ...K].filter(x => linea(x.nom)).map(x => `<div><span></span><b>${esc(x.nom)}</b><small>${esc(x.cargo || (x.lado === 'cliente' ? a.entidad : 'Auditores & Consultores MONTERROSO'))}</small></div>`).join('');
    return `<div class="m-doc aud-mt-doc aud-sb-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>Minuta de reunión · ${esc(tt)}</h1><p>${esc(a.entidad)} · auditoría del año ${esc(a.anio)}</p></div></header>
      <p><b>Fecha:</b> ${esc(fechaLarga(m.f) || '—')}${m.hora ? ' · <b>Hora:</b> ' + esc(m.hora) : ''}${m.lugar ? ' · <b>Lugar:</b> ' + esc(m.lugar) : ''}</p>${m.tema ? `<p><b>Tema:</b> ${esc(m.tema)}</p>` : ''}
      ${tabla(F, 'Por la firma')}${tabla(K, 'Por el cliente')}
      <h2>Temas tratados</h2>${parrafos(String(m.temas || '').split('\n').map(x => x.trim() ? '• ' + x.replace(/^[•\-]\s*/, '') : '').join('\n'))}
      <h2>Acuerdos y compromisos</h2>${Ac.length ? `<table><thead><tr><th>Acuerdo o compromiso</th><th>Responsable</th><th>Fecha</th></tr></thead><tbody>${Ac.map(x => `<tr><td>${esc(x.t)}</td><td>${esc(x.resp || '')}</td><td>${esc(fdl(x.fecha))}</td></tr>`).join('')}</tbody></table>` : '<p>Sin acuerdos.</p>'}
      ${firmas ? `<div class="aud-sb-dfi">${firmas}</div>` : ''}
      <p class="aud-mt-pie">Auditores & Consultores MONTERROSO · 06.1 Correspondencia y minutas</p></div>`;
  }

  async function aPdf(html) {
    if (!window.html2canvas) await A.cargarScript('/app/lib/pdf-salida/html2canvas.min.js');
    if (!(window.jspdf && window.jspdf.jsPDF)) await A.cargarScript('/app/lib/pdf-salida/jspdf.umd.min.js');
    const caja = document.createElement('div'); caja.className = 'aud-mt-fuera'; caja.innerHTML = html; document.body.appendChild(caja);
    try { await Promise.all([...caja.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
      const doc = caja.firstElementChild, top0 = doc.getBoundingClientRect().top, docH = doc.offsetHeight, docW = doc.offsetWidth, marcasY = [...new Set([...doc.querySelectorAll('tr, h2, p, li, .aud-mt-dfi, .aud-sb-dfi')].map(x => Math.round(x.getBoundingClientRect().top - top0)))].sort((x, y) => x - y);
      const cv = await window.html2canvas(doc, { scale: 2, backgroundColor: '#ffffff', logging: false }), pdf = new window.jspdf.jsPDF({ unit: 'in', format: 'letter' }), W = 8.5, Hh = 11, M = 0.5, alto = cv.height * W / cv.width, k = cv.height / docH, p1 = docW * Hh / W, pN = docW * (Hh - 2 * M) / W;
      if (alto <= Hh) pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, W, alto);
      else { const cortes = [0], cap = () => cortes.length === 1 ? p1 - M * docW / W : pN; let ini = 0; while (docH - ini > cap()) { const lim = ini + cap(), x = marcasY.filter(m => m > ini + 40 && m <= lim).pop() || Math.floor(lim); cortes.push(x); ini = x; } cortes.push(docH);
        for (let i = 0; i < cortes.length - 1; i++) { const y = Math.round(cortes[i] * k), hh = Math.round((cortes[i + 1] - cortes[i]) * k); if (hh <= 0) continue; const c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = hh; c2.getContext('2d').drawImage(cv, 0, y, cv.width, hh, 0, 0, cv.width, hh); if (i) pdf.addPage('letter'); pdf.addImage(c2.toDataURL('image/jpeg', 0.92), 'JPEG', 0, i ? M : 0, W, hh * W / cv.width); } }
      return pdf.output('blob'); }
    finally { caja.remove(); }
  }
  async function pdfMemo(cn) {
    const a = Z.a, M = Z.S.memo;
    try { const nombre = `Memorando de conclusion ${sello(a)}.pdf`, file = new File([await aPdf(htmlDocMemo())], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return; }
      if (!a.carpeta) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y saca el PDF otra vez.', 9000); return; }
      const sub = subDe(a, D46), r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
      if (M.pdf) M.pdfAnt = (M.pdfAnt || []).concat([M.pdf]).slice(-10);
      M.pdf = Object.assign({}, r, { en: ahora(), por: A.iniciales() });
      if (await enCola()) A.aviso('Guardado en ' + sub.split('/').pop() + ': ' + r.nombre, 8000);
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
  }
  async function pdfMinuta(m) {
    const a = Z.a;
    try { const nombre = `Minuta ${paraNombre(m.tema || (TIPR.find(t => t[0] === m.tipo) || TIPR[4])[1], 40)} ${fdl(m.f).replace(/\//g, '-')} ${sello(a)}.pdf`, file = new File([await aPdf(htmlDocMin(m))], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return false; }
      const r = await subirA(D61, nombre, file); if (!r) return false;
      m.pdf = Object.assign({}, r, { en: ahora(), por: A.iniciales() }); if (await enCola()) { A.aviso('Guardado en 06.1: ' + r.nombre, 8000); return true; }
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
    return false;
  }

  const nuevaMin = () => ({ f: A.hoyISO(), hora: '', lugar: '', tipo: 'avance', tema: '', asis: equipo().concat([{ nom: '', cargo: '', lado: 'cliente' }]), temas: '', acuerdos: [{ t: '', resp: '', fecha: '' }] });
  const equipo = () => (Z.a.miembros || []).filter(m => m.rol !== 'lector').map(m => ({ nom: m.nombre || m.email || '', cargo: ROLN[m.rol] || '', lado: 'firma' }));
  function dejar(sucio, fn) { if (!sucio) { fn(); return; } A.confirmar('¿Dejar sin guardar?', 'Lo que escribiste aquí no se guarda.', 'Dejar sin guardar', fn); }
  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-sb'); if (!raiz) return;
    const S = Z.S, redib = () => quieto(cn, () => dibujar(cn));
    raiz.addEventListener('toggle', ev => { const d = ev.target; if (d.dataset && d.dataset.sbParte) { Z.memAb[d.dataset.sbParte] = d.open; const tb = raiz.querySelector('[data-sb-todas]'); if (tb) { const all = [...raiz.querySelectorAll('[data-sb-parte]')].every(x => x.open); tb.dataset.sbTodas = all ? '0' : '1'; tb.textContent = all ? 'Cerrar todas' : 'Abrir todas'; tb.title = all ? 'Cierra todas las partes del memorando' : 'Abre todas las partes del memorando para leerlas o corregirlas'; } return; } if (d.matches && d.matches('[data-sb-prev]') && d.open) { const c = d.querySelector('[data-sb-prevc]'); if (c) c.innerHTML = htmlDocMemo(); } }, true);
    raiz.addEventListener('input', ev => {
      const t = ev.target, d = t.dataset;
      if (d.sbQ !== undefined) { const sc = t.closest('.aud-card') || raiz, q = nrm(t.value.trim()), R = [...sc.querySelectorAll('[data-sb-row]')]; let n = 0; R.forEach(r => { const ok = !q || nrm(r.textContent).includes(q); r.hidden = !ok; if (ok) n++; }); const c = sc.querySelector('[data-sb-cnt]'); if (c) c.textContent = q ? n + ' de ' + R.length : ''; return; }
      if (d.sbMemo) { const k = d.sbMemo, M = S.memo; if (M.base[k] == null) M.base[k] = auto(k, S); M.txt[k] = t.value; const l1 = raiz.querySelector(`[data-sb-l1="${k}"]`); if (l1) l1.textContent = String(t.value || '').split('\n').map(x => x.trim()).find(Boolean) || (k === 'gen' ? 'Por escribir' : 'Sin texto'); const ch = raiz.querySelector(`[data-sb-chip="${k}"]`); if (ch) { ch.textContent = 'Corregido a mano'; ch.className = 'aud-im-ch'; }
        const sec = t.closest('.aud-sb-sec'); if (sec && !sec.querySelector('[data-sb-rell]')) { let acc = sec.querySelector('.aud-acc'); if (!acc) { acc = document.createElement('div'); acc.className = 'aud-acc'; sec.appendChild(acc); } acc.insertAdjacentHTML('afterbegin', `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sb-rell="${k}" title="Quitar tu corrección y volver a llenar esta parte con lo que tiene la auditoría">Volver a llenar</button>`); }
        despues(); return; }
      if (d.sbRd && Z.edit) { Z.edit.d[d.sbRd] = t.value; Z.edit.sucio = true; return; }
      if (d.sbMd && Z.min) { Z.min.d[d.sbMd] = t.value; Z.min.sucio = true; return; }
      if (d.sbMa && Z.min) { const [i, k] = d.sbMa.split('|'); if (Z.min.d.asis[+i]) Z.min.d.asis[+i][k] = t.value; Z.min.sucio = true; return; }
      if (d.sbMc && Z.min) { const [i, k] = d.sbMc.split('|'); if (Z.min.d.acuerdos[+i]) Z.min.d.acuerdos[+i][k] = t.value; Z.min.sucio = true; }
    });
    raiz.addEventListener('change', ev => { const t = ev.target, d = t.dataset;
      if (t.tagName === 'SELECT' && (d.sbRd || d.sbMd || d.sbMa || d.sbMc)) t.dispatchEvent(new Event('input', { bubbles: true }));
      if (d.sbMemo) { clearTimeout(Z.tm); enCola(); } });
    raiz.addEventListener('click', async ev => {
      const b = ev.target.closest('button'); if (!b || !raiz.contains(b) || b.disabled) return; const ds = b.dataset;
      if (ds.sbTodas) { const on = ds.sbTodas === '1'; raiz.querySelectorAll('[data-sb-parte]').forEach(x => { x.open = on; Z.memAb[x.dataset.sbParte] = on; }); return; }
      if (ds.sbRell) { const k = ds.sbRell; delete S.memo.txt[k]; delete S.memo.base[k]; if (await enCola()) redib(); return; }
      if ('sbMpver' in ds) { verArch(S.memo.pdf); return; }
      if ('sbMpdf' in ds) { b.disabled = true; await pdfMemo(cn); redib(); return; }
      if (ds.sbMfirmar) { const f = ds.sbMfirmar, M = S.memo;
        const go = async () => { clearTimeout(Z.tm); M.firmas[f] = { nombre: yoNom(), email: yoMail(), en: ahora() }; if (f === 'autorizo') M.fijo = Object.fromEntries(SECS.map(([k]) => [k, texto(S, k)]));
          if (!(await enCola())) { delete M.firmas[f]; if (f === 'autorizo') delete M.fijo; return; }
          if (f === 'autorizo') { A.aviso('Aprobado: el memorando queda bloqueado. Armando el PDF…', 6000); redib(); await pdfMemo(cn); } else A.aviso('Firmado.'); redib(); };
        if (f === 'autorizo') { if (!linea(texto(S, 'gen'))) { A.aviso('Escribe la conclusión general antes de aprobar.'); return; } A.confirmar('¿Aprobar el memorando?', 'Queda bloqueado y el PDF se guarda en 04.6 Memorando de conclusión. Solo Administración lo reabre.', 'Aprobar', go); } else go(); return; }
      if (ds.sbMquitar) { delete S.memo.firmas[ds.sbMquitar]; if (await enCola()) redib(); return; }
      if ('sbMreabrir' in ds) { A.confirmar('¿Reabrir el memorando?', 'Se quita la aprobación y se vuelve a poder corregir. Queda en el historial.', 'Reabrir', async () => { const M = S.memo; M.reab = (M.reab || []).concat([{ por: yoNom(), en: ahora(), aprobo: M.firmas.autorizo || null }]).slice(-10); delete M.firmas.autorizo; delete M.fijo; if (await enCola()) redib(); }); return; }

      if (ds.sbBver) { const v = S.borr.v.find(x => x.id === ds.sbBver); if (v) verArch(v.archivo); return; }
      if (ds.sbBcmp) { const id = ds.sbBcmp, i = Z.cmp.indexOf(id); if (i >= 0) Z.cmp.splice(i, 1); else { Z.cmp.push(id); if (Z.cmp.length > 2) Z.cmp.shift(); } redib(); return; }
      if ('sbCmpx' in ds) { Z.cmp = []; redib(); return; }
      if ('sbCmpir' in ds) { comparar(); return; }
      if (ds.sbBest) { const [id, e] = ds.sbBest.split('|'), v = S.borr.v.find(x => x.id === id); if (!v) return;
        if (e === 'aprobado' && (!aprobBorr() || propiaV(v))) { A.aviso(propiaV(v) ? 'Tú hiciste esta versión: la aprueba otra persona.' : 'Aprueba el auditor principal, el encargado o Administración.'); return; }
        const go = async () => { const antes = JSON.stringify(v); v.estado = e; v.hist = (v.hist || []).concat([{ e, en: ahora(), por: yoNom() }]).slice(-20); if (e === 'aprobado') v.aprobo = { nombre: yoNom(), email: yoMail(), en: ahora() }; else delete v.aprobo; if (await enCola()) { A.aviso(e === 'aprobado' ? 'Versión aprobada.' : e === 'revision' ? 'Versión en revisión.' : 'Devuelta a borrador.'); redib(); } else Object.assign(v, JSON.parse(antes)); };
        if (e === 'aprobado') A.confirmar(`¿Aprobar la versión ${v.n}?`, 'Queda como la versión aprobada de este documento.', 'Aprobar', go); else go(); return; }
      if (ds.sbBdel) { const i = S.borr.v.findIndex(x => x.id === ds.sbBdel); if (i < 0) return; A.confirmar(`¿Quitar la versión ${S.borr.v[i].n}?`, 'Sale de la lista; el archivo se queda en la carpeta 05.1.', 'Quitar', async () => { const [x] = S.borr.v.splice(i, 1); Z.cmp = Z.cmp.filter(id => id !== x.id); if (await enCola()) redib(); else S.borr.v.splice(i, 0, x); }); return; }
      if ('sbBsubir' in ds) { const doc = (raiz.querySelector('[data-sb-bn="doc"]') || {}).value || 'otro', nota = linea((raiz.querySelector('[data-sb-bn="nota"]') || {}).value);
        pedirArch(async file => { const n = sigN(S, doc), nombre = nombreB(Z.a, doc, n, ext(file.name) || 'pdf'); const r = await subirA(D51, nombre, file); if (!r && !A.DEMO) return; S.borr.v.push(verObj(doc, n, 'mano', r, '', null, null, nota)); if (await enCola()) { A.aviso(r ? 'Guardado en 05.1: ' + r.nombre : 'Versión anotada.', 8000); redib(); } }); return; }

      if (ds.sbTab) { Z.tab = ds.sbTab; redib(); return; }
      if (ds.sbFil !== undefined) { Z.fil = ds.sbFil; redib(); return; }
      if ('sbAbrir' in ds) { const a = Z.a; try { await A.abrirCarpetaRel(a.carpeta.anio, a.carpeta.carpeta, [a.carpeta.rel, a.carpeta.v === 2 ? D61 : ''].filter(Boolean).join('/')); } catch (x) { A.aviso('No se pudo abrir la carpeta: ' + x.message, 8000); } return; }
      if ('sbRnuevo' in ds) { Z.edit = { id: uid('co'), nuevo: true, d: { f: A.hoyISO(), tipo: 'carta', dir: 'enviada', con: '', asunto: '', nota: '' } }; redib(); return; }
      if (ds.sbRedit) { const x = S.corr.reg.find(y => y.id === ds.sbRedit); if (!x) return; dejar(Z.edit && Z.edit.sucio, () => { Z.edit = { id: x.id, nuevo: false, d: JSON.parse(JSON.stringify(x)) }; redib(); }); return; }
      if ('sbRcancel' in ds) { dejar(Z.edit && Z.edit.sucio, () => { Z.edit = null; redib(); }); return; }
      if (ds.sbRguardar !== undefined) { const E0 = Z.edit; if (!E0) return; const d = E0.d; if (!linea(d.asunto) && !linea(d.con)) { A.aviso('Escribe el asunto o con quién.'); return; }
        const x = { id: E0.id, f: d.f || A.hoyISO(), tipo: d.tipo || 'carta', dir: d.dir || 'enviada', con: linea(d.con), asunto: linea(d.asunto), nota: linea(d.nota), archivo: d.archivo || null, por: d.por || yoNom(), en: d.en || ahora() };
        const guardaX = async () => { const i = S.corr.reg.findIndex(y => y.id === x.id); if (i >= 0) S.corr.reg[i] = x; else S.corr.reg.push(x); if (await enCola()) { Z.edit = null; A.aviso('Guardado.'); redib(); return true; } if (i < 0) S.corr.reg.pop(); return false; };
        if (ds.sbRguardar === 'subir') { pedirArch(async file => { const fem = x.tipo === 'carta' || x.tipo === 'llamada', nombre = `${TIPN[x.tipo] || 'Otro'} ${x.dir === 'recibida' ? (fem ? 'recibida' : 'recibido') + ' de' : (fem ? 'enviada' : 'enviado') + ' a'} ${paraNombre(x.con || x.asunto, 40)} ${sello(Z.a)}.${ext(file.name) || 'pdf'}`, r = await subirA(D61, nombre, file); if (r) x.archivo = r; await guardaX(); }); return; }
        await guardaX(); return; }
      if ('sbRquitar' in ds) { const id = Z.edit && Z.edit.id; A.confirmar('¿Quitar el registro?', 'Sale de la lista; el archivo se queda en la carpeta 06.1.', 'Quitar', async () => { const i = S.corr.reg.findIndex(y => y.id === id); if (i < 0) return; const [x] = S.corr.reg.splice(i, 1); if (await enCola()) { Z.edit = null; redib(); } else S.corr.reg.splice(i, 0, x); }); return; }
      if (ds.sbRver) { const x = registro(S).find(y => y.id === ds.sbRver); if (x) verArch(x.archivo); return; }

      if ('sbMnueva' in ds) { Z.min = { id: uid('mi'), nuevo: true, d: nuevaMin() }; redib(); return; }
      if (ds.sbMeditar) { const m = S.corr.min.find(y => y.id === ds.sbMeditar); if (!m) return; const d = JSON.parse(JSON.stringify(m)); d.asis = d.asis || []; d.acuerdos = d.acuerdos || []; Z.min = { id: m.id, nuevo: false, d }; redib(); return; }
      if ('sbMasis' in ds && Z.min) { Z.min.d.asis.push({ nom: '', cargo: '', lado: 'cliente' }); Z.min.sucio = true; redib(); return; }
      if ('sbMequipo' in ds && Z.min) { const ya = new Set(Z.min.d.asis.map(x => nrm(x.nom))), n = equipo().filter(x => x.nom && !ya.has(nrm(x.nom))); if (!n.length) { A.aviso('El equipo de la auditoría ya está en la lista.'); return; } Z.min.d.asis = n.concat(Z.min.d.asis); Z.min.sucio = true; redib(); return; }
      if (ds.sbMasx !== undefined && Z.min) { Z.min.d.asis.splice(+ds.sbMasx, 1); Z.min.sucio = true; redib(); return; }
      if ('sbMacu' in ds && Z.min) { Z.min.d.acuerdos.push({ t: '', resp: '', fecha: '' }); Z.min.sucio = true; redib(); return; }
      if (ds.sbMacx !== undefined && Z.min) { Z.min.d.acuerdos.splice(+ds.sbMacx, 1); Z.min.sucio = true; redib(); return; }
      if ('sbMcancel' in ds) { dejar(Z.min && Z.min.sucio, () => { Z.min = null; redib(); }); return; }
      if ('sbMguardar' in ds && Z.min) { const d = Z.min.d; if (!d.f) { A.aviso('Escribe la fecha de la reunión.'); return; }
        const prev = S.corr.min.find(y => y.id === Z.min.id), m = Object.assign({}, prev || { id: Z.min.id, por: yoNom(), en: ahora() }, { f: d.f, hora: d.hora || '', lugar: linea(d.lugar), tipo: d.tipo || 'avance', tema: linea(d.tema), asis: d.asis.filter(x => linea(x.nom)).map(x => ({ nom: linea(x.nom), cargo: linea(x.cargo), lado: x.lado === 'cliente' ? 'cliente' : 'firma' })), temas: String(d.temas || '').trim(), acuerdos: d.acuerdos.filter(x => linea(x.t)).map(x => Object.assign({}, x, { t: linea(x.t), resp: linea(x.resp) })) });
        const i = S.corr.min.findIndex(y => y.id === m.id); if (i >= 0) S.corr.min[i] = m; else S.corr.min.push(m);
        if (await enCola()) { Z.min = null; A.aviso('Minuta guardada.'); redib(); } else if (i < 0) S.corr.min.pop(); else S.corr.min[i] = prev; return; }
      if (ds.sbMver) { const m = S.corr.min.find(y => y.id === ds.sbMver); if (m) verArch(m.pdf); return; }
      if (ds.sbMpdfm) { const m = S.corr.min.find(y => y.id === ds.sbMpdfm); if (!m) return; b.disabled = true; if (await pdfMinuta(m)) redib(); else if (b.isConnected) b.disabled = false; return; }
      if (ds.sbMcerrar) { const m = S.corr.min.find(y => y.id === ds.sbMcerrar); if (!m) return; A.confirmar('¿Cerrar la minuta?', 'Ya no se edita; sus compromisos se siguen marcando como hechos. Administración la reabre.', 'Cerrar', async () => { m.cerrada = { por: yoNom(), en: ahora() }; if (await enCola()) redib(); else delete m.cerrada; }); return; }
      if (ds.sbMreab) { const m = S.corr.min.find(y => y.id === ds.sbMreab); if (!m) return; const c = m.cerrada; delete m.cerrada; if (await enCola()) redib(); else m.cerrada = c; return; }
      if (ds.sbHecho) { const [id, i] = ds.sbHecho.split('|'), m = S.corr.min.find(y => y.id === id), x = m && (m.acuerdos || [])[+i]; if (!x) return; x.hecho = { por: yoNom(), en: ahora() }; if (await enCola()) { A.aviso('Compromiso cumplido.'); redib(); } else delete x.hecho; }
    });
  }

  const memoOK = S => !!(S && S.memo && cerrada(S.memo));
  const borrOK = S => !!(S && S.borr && (S.borr.v || []).some(v => v.doc === 'dictamen' && v.estado === 'aprobado'));
  const corrOK = S => !!(S && S.corr && ((S.corr.reg || []).length || (S.corr.min || []).length));
  function iniciar(api) { A = api; }
  window.MonterrosoAudVistas = window.MonterrosoAudVistas || {};
  Object.keys(VISTAS).forEach(id => { window.MonterrosoAudVistas[id] = { iniciar, pintar }; });
  return { iniciar, pintar, versionPdf, memoOK, borrOK, corrOK, _Z: Z };
})();
