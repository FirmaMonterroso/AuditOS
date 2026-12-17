window.MonterrosoAudAutoeval = (() => {
  let A = null, SEQ = 0;
  const Z = { a: null, S: null, base: undefined, cola: null, tab: 'cue', ver: '', q: '', qs: '', qr: '', fr: 'pend', sel: new Set(), selR: new Set(), abre: new Set() };
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc;
  const IN = () => window.MonterrosoAudInt;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const CLASE = 'visita';
  const COMP = [['amb', 'Ambiente de control'], ['rie', 'Evaluación de riesgos'], ['act', 'Actividades de control'], ['inf', 'Información y comunicación'], ['sup', 'Supervisión']];
  const compTxt = k => (COMP.find(x => x[0] === k) || COMP[2])[1];
  const RESP = { si: ['ok', 'Sí'], parte: ['medio', 'En parte'], no: ['mal', 'No'], na: ['', 'No aplica'] };
  const DEB = new Set(['no', 'parte']);
  const GEN = {
    amb: ['¿Las funciones y responsabilidades de cada puesto del área están por escrito y el personal las conoce?', '¿El personal del área conoce y firmó el código de ética o el reglamento interno de la empresa?'],
    rie: ['¿El área tiene identificados por escrito sus riesgos principales (errores, pérdidas, fraude, multas)?', '¿Cuando cambia algo importante (personal, sistema, leyes) el área revisa si aparecen riesgos nuevos?'],
    inf: ['¿La información que produce el área llega completa y a tiempo a contabilidad y a la gerencia?', '¿El personal sabe a quién avisar si ve un error, una irregularidad o un posible fraude?'],
    sup: ['¿El jefe del área revisa el trabajo de su equipo y deja constancia de esa revisión?', '¿Ya se corrigieron las recomendaciones de auditorías anteriores para el área?']
  };
  const ACT = {
    teso: ['¿El efectivo que se recibe se deposita completo a más tardar el día hábil siguiente?', '¿Las conciliaciones bancarias se hacen cada mes y las revisa y firma otra persona?', '¿Los pagos llevan dos firmas o dos autorizaciones según el monto?', '¿Las chequeras, los tokens y las claves bancarias están bajo llave y con responsable?', '¿La caja chica se arquea sin aviso por alguien que no la maneja?'],
    ventas: ['¿Toda venta tiene su factura FEL y cada anulación tiene motivo y autorización?', '¿Los descuentos fuera de lista y las notas de crédito los autoriza alguien distinto del vendedor?', '¿Cada cliente al crédito tiene un límite aprobado y se respeta?', '¿Cada mes se revisa la antigüedad de las cuentas por cobrar y se cobra lo vencido?'],
    compras: ['¿Las compras arriba del monto fijado llevan cotizaciones y autorización?', '¿Lo recibido se compara con la orden de compra y la factura antes de pagar?', '¿Los proveedores nuevos se verifican (NIT en la SAT, cuenta a su nombre) antes del primer pago?', '¿Quien autoriza una compra es distinto de quien la recibe y de quien la paga?'],
    nomina: ['¿Cada alta, baja o cambio de salario tiene autorización por escrito antes de pagarse?', '¿Las horas extra se autorizan antes y se comparan con el control de asistencia?', '¿La planilla la revisa alguien distinto de quien la prepara antes de pagarla?', '¿Las cuotas del IGSS y las prestaciones se calculan y se pagan a tiempo?'],
    fiscal: ['¿Hay un calendario de obligaciones (SAT, IGSS, municipalidad) con un responsable para cada una?', '¿Las declaraciones y los pagos se revisan antes de presentarlos?', '¿Las retenciones se emiten y se entregan dentro del plazo?', '¿El buzón de la SAT se revisa por lo menos cada semana?'],
    inv: ['¿Toda entrada a bodega tiene un documento de recepción firmado?', '¿Toda salida de bodega tiene requisición o factura?', '¿Se hacen conteos periódicos y las diferencias se ajustan solo con autorización?', '¿La bodega tiene acceso restringido y un responsable?', '¿El producto vencido o dañado se separa y se da de baja con autorización?'],
    act: ['¿Cada activo está en un registro con su ubicación y su responsable?', '¿Las compras, ventas y bajas de activos tienen autorización por escrito?', '¿Se verifica físicamente el inventario de activos por lo menos una vez al año?', '¿Los activos importantes tienen seguro vigente?'],
    ti: ['¿Cada persona entra a los sistemas con su propio usuario y contraseña?', '¿Cuando alguien sale de la empresa se le quita el acceso el mismo día?', '¿Hay respaldo de la información y ya se probó que se puede recuperar?', '¿Los permisos de administrador los tienen solo las personas que los necesitan?'],
    gob: ['¿Las decisiones de la junta o de la gerencia quedan en actas firmadas?', '¿Cada acuerdo tiene responsable y fecha, y se le da seguimiento?', '¿Las políticas de la empresa están por escrito, aprobadas y al alcance del personal?'],
    legal: ['¿Las patentes, licencias y permisos del área están vigentes?', '¿Hay un control de contratos con su fecha de vencimiento?', '¿Los contratos los revisa un abogado antes de firmarlos?'],
    fraude: ['¿Existe un canal para denunciar irregularidades sin represalias?', '¿Ninguna persona hace sola toda una operación de principio a fin (autorizar, registrar y custodiar)?', '¿Las operaciones con socios, familiares o empresas relacionadas se autorizan y se registran aparte?'],
    fin: ['¿Las cuotas de los préstamos se pagan a tiempo y cuadran con el estado de cuenta del banco?', '¿Se revisan las condiciones que pide el banco en cada contrato de préstamo?', '¿Los préstamos nuevos los aprueba por escrito la junta o la gerencia?'],
    rel: ['¿Hay una lista al día de las partes relacionadas (socios, familiares, empresas del grupo)?', '¿Cada operación con ellas se autoriza y se hace a precios de mercado?', '¿Los saldos con partes relacionadas se concilian cada mes?'],
    don: ['¿Cada donación o fondo recibido se registra con su recibo y su fin?', '¿El dinero se usa solo para el fin para el que se recibió?', '¿Se rinde cuentas al donante en el plazo acordado?'],
    suc: ['¿Cada sucursal cuadra su caja y la deposita todos los días?', '¿El inventario de la sucursal se cuenta periódicamente?', '¿La sucursal tiene sus permisos y licencias vigentes?', '¿La oficina central revisa cada mes los resultados de la sucursal?'],
    '': ['¿El área tiene sus procedimientos por escrito y al día?', '¿Las operaciones importantes las autoriza alguien distinto de quien las hace?', '¿Los documentos del área se archivan en orden y se encuentran rápido?']
  };
  const NOTA_NO = ['Todavía no está por escrito; se hace de palabra.', 'No hay quien lo revise: lo hace la misma persona.', 'Se dejó de hacer desde que cambió el encargado.'];
  const NOTA_PARTE = ['Se hace, pero no siempre queda firmado.', 'Solo en algunos meses; en temporada alta se atrasa.', 'Está escrito, pero el personal nuevo no lo conoce.'];
  const bt = (txt, data, title, cls, extra) => `<button type="button" class="m-btn ${cls || 'm-btn-secundario'} m-btn-sm" ${data} title="${esc(title)}" ${extra || ''}>${txt}</button>`;
  const lapiz = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
  const btL = (data, title) => `<button type="button" class="m-icono-btn aud-in-lapiz" ${data} title="${esc(title)}" aria-label="${esc(title)}">${lapiz}</button>`;
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se ? se.scrollTop : 0; fn(); if (se) se.scrollTop = y; };
  const ed = () => !!(Z.a && E().puedeEditar(Z.a));
  const nid = p => p + Date.now().toString(36) + (SEQ++).toString(36) + Math.random().toString(36).slice(2, 5);
  const pad = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const dd = f => { const [y, m, d] = String(f).slice(0, 10).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
  const mas = (f, n) => { const d = dd(f); d.setDate(d.getDate() + n); return iso(d); };
  const fdl = f => /^\d{4}-\d{2}-\d{2}/.test(String(f || '')) ? String(f).slice(0, 10).split('-').reverse().join('/') : '';
  const hoy = () => A.hoyISO();
  const pl = (n, u, v) => `${n} ${n === 1 ? u : v}`;
  const yo = () => (A.S.yo && A.S.yo.usuario) || A.iniciales();
  const cerrarH = f => { const fo = f.closest('.erp-hoja-fondo'); (fo || f).remove(); };
  const perTxt = p => { const m = /^(\d{4})(?:-S([12]))?$/.exec(String(p || '')); if (!m) return 'Sin periodo'; return m[2] ? `${m[2] === '1' ? '1.er' : '2.º'} semestre de ${m[1]}` : `Año ${m[1]}`; };
  const afirma = t => { const s = String(t || '').replace(/^¿\s*/, '').replace(/\s*\?\s*$/, '').trim(); return s ? s.charAt(0).toUpperCase() + s.slice(1) + '.' : ''; };

  const AEX = S => { const x = IN().I(S), o = x.autoeval = x.autoeval || {}; o.c = Array.isArray(o.c) ? o.c : []; o.c.forEach(c => { c.q = Array.isArray(c.q) ? c.q : []; c.resp = Array.isArray(c.resp) ? c.resp : []; c.q.forEach(q => { if (!COMP.some(k => k[0] === q.comp)) q.comp = 'act'; }); }); return o; };
  const areaDe = (S, id) => IN().I(S).u.find(x => x.id === id);
  const viva = (S, c) => { const x = areaDe(S, c.aid); return !!(x && !x.q); };
  const nomArea = (S, c) => ((areaDe(S, c.aid) || {}).n || c.area || 'Área quitada');
  const cueDe = (S, aid) => AEX(S).c.find(c => c.aid === aid);
  const tipoArea = x => x.k && ACT[x.k] ? x.k : x.t === 'sucursal' ? 'suc' : x.t === 'sistema' ? 'ti' : '';
  const sugeridas = x => { const k = tipoArea(x), L = [], add = (comp, t) => L.push({ id: nid('q'), t, comp }); GEN.amb.forEach(t => add('amb', t)); GEN.rie.forEach(t => add('rie', t)); (ACT[k] || ACT['']).forEach(t => add('act', t)); GEN.inf.forEach(t => add('inf', t)); GEN.sup.forEach(t => add('sup', t)); return L; };
  const ordenadas = c => COMP.flatMap(([k]) => c.q.filter(q => q.comp === k));
  const defPer = S => String(IN().anioDe ? IN().anioDe(S, Z.a || {}) : new Date().getFullYear());
  const nuevoCue = (S, x) => ({ id: nid('ae'), aid: x.id, area: x.n, per: defPer(S), lim: mas(hoy(), 30), q: sugeridas(x), pub: null, resp: [], en: new Date().toISOString(), por: yo() });
  const ult = c => c.resp.filter(r => (r.per || c.per) === c.per).sort((x, y) => String(y.en || '').localeCompare(String(x.en || '')))[0] || null;
  const fort = R => { const n = { si: 0, parte: 0, no: 0, na: 0 }; Object.values(R || {}).forEach(x => { if (x && n[x.r] !== undefined) n[x.r]++; }); const den = n.si + n.parte + n.no; n.pct = den ? Math.round((n.si + n.parte * 0.5) * 100 / den) : null; return n; };
  const clsPct = p => p == null ? '' : p >= 80 ? 'ok' : p >= 50 ? 'medio' : 'mal';
  const halDe = (S, id) => id ? (IN().I(S).hal || []).find(h => h.id === id && !h.q) : null;
  const pubPortal = S => (S.portal && S.portal.pub && S.portal.pub.en) || '';
  const estadoC = c => { if (!c.pub) return ['Sin publicar', '']; if (ult(c)) return ['Respondido', 'ok']; if (c.lim && c.lim < hoy()) return ['Atrasado', 'mal']; return ['En el portal', 'medio']; };
  const tocar = (S, c) => { if (c.pub || c.fuePub) AEX(S).cambio = new Date().toISOString(); };

  function filasRev(S) {
    const out = [];
    AEX(S).c.filter(c => viva(S, c)).forEach(c => { const u = ult(c); if (!u) return; const Q = ordenadas(c).map(q => q.id); Object.entries(u.r || {}).filter(([, x]) => x && DEB.has(x.r)).sort((p, q) => { const a1 = Q.indexOf(p[0]), b1 = Q.indexOf(q[0]); return (a1 < 0 ? 999 : a1) - (b1 < 0 ? 999 : b1); }).forEach(([k, x]) => { const rv = (u.rev || {})[k], H = rv && rv.hal ? halDe(S, rv.hal) : null; out.push({ key: c.id + '|' + u.id + '|' + k, c, u, k, x, rv, H, est: H ? 'hal' : rv && rv.exp ? 'exp' : 'pend' }); }); });
    return out;
  }
  const filaDe = (S, key) => filasRev(S).find(f => f.key === key);

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (!Z.a || Z.a.id !== a.id) { Z.tab = 'cue'; Z.ver = ''; Z.q = ''; Z.qs = ''; Z.qr = ''; Z.fr = 'pend'; Z.sel = new Set(); Z.selR = new Set(); Z.abre = new Set(); }
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} }; AEX(Z.S);
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };
  async function hacer(cn, fn, ok) {
    const X = AEX(Z.S), I = IN().I(Z.S), a1 = JSON.stringify(X), a2 = JSON.stringify(I.hal || []);
    let r; try { r = fn(); } catch (x) { A.aviso(x.message || String(x), 8000); return false; }
    if (r === false) return false;
    if (!(await enCola())) { I.autoeval = JSON.parse(a1); I.hal = JSON.parse(a2); AEX(Z.S); quieto(cn, () => dibujar(cn)); return false; }
    quieto(cn, () => dibujar(cn)); if (ok) A.aviso(typeof ok === 'function' ? ok(r) : ok, 8000); return true;
  }

  const heroe = (eti, h2, p, extra) => `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">${eti}</span><h2>${h2}</h2><p>${p}</p></div>${extra ? `<div class="aud-heroe-b">${extra}</div>` : ''}</section>`;
  const T = 'Autoevaluación de control interno por área';
  async function pintar(cn) {
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a && a.enfoque === 'interna') await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    const ir = '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-aud-ir="aud-auditorias" title="Abre la lista de tus auditorías">Ir a Mis auditorías</button>';
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app">${heroe('M ONE Assurance', 'Abre una auditoría', 'Escoge en «Mis auditorías» la de M ONE Assurance (auditoría interna) que vas a trabajar.', ir)}</div>`; return; }
    if (a.enfoque !== 'interna') { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app">${heroe('M ONE Assurance', 'Esta auditoría es externa', 'La autoevaluación por área es de M ONE Assurance, la auditoría interna. Abre la auditoría interna del cliente en «Mis auditorías».', ir)}</div>`; return; }
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="aud-app aud-ae" data-ae></div>';
    dibujar(cn); enlazar(cn);
  }

  const kp = (l, v, s, tab, cls) => `<button type="button" class="aud-card aud-kpi aud-ae-kpi ${cls || ''}" data-ae-tab="${tab}" title="Abre ${esc(l.toLowerCase())}"><span class="aud-eti">${l}</span><b>${v}</b>${s ? `<small>${s}</small>` : ''}</button>`;
  function dibujar(cn) {
    const raiz = cn.querySelector('[data-ae]'); if (!raiz) return;
    const S = Z.S, a = Z.a, X = AEX(S), U = IN().vivos(S), C = X.c.filter(c => viva(S, c)), F = filasRev(S), pend = F.filter(f => f.est === 'pend').length;
    const R = C.map(c => ult(c)).filter(Boolean), P = R.map(u => fort(u.r).pct).filter(p => p != null), prom = P.length ? Math.round(P.reduce((s, p) => s + p, 0) / P.length) : null;
    const enP = C.filter(c => c.pub).length;
    const cab = heroe(`M ONE Assurance · ${esc(a.entidad)}`, T, 'Cada jefe de área contesta en el portal un cuestionario corto de control interno, ordenado por los cinco componentes de COSO 2013. Lo que responde «No» o «En parte» regresa aquí para revisarlo: se le anota una explicación o pasa a hallazgo.');
    const kpis = `<div class="aud-kpis">${kp('Con cuestionario', `${C.length} de ${U.length}`, U.length ? 'Áreas del universo' : 'Arma primero el universo', 'cue')}${kp('En el portal', enP, enP ? 'Marcados para el cliente' : 'Ninguno todavía', 'cue')}${kp('Respondidas', R.length, R.length ? 'Con respuesta del área' : 'Sin respuestas', 'res')}${kp('Por revisar', pend, pend ? 'Respuestas «No» y «En parte»' : 'Nada pendiente', 'rev', pend ? 'aud-ae-k-av' : '')}${kp('Fortaleza promedio', prom == null ? '—' : prom + ' %', 'Sí cuenta 1, En parte ½', 'res')}</div>`;
    const tabs = [['cue', `Cuestionarios · ${C.length}`], ['res', 'Respuestas por área'], ['rev', `Por revisar · ${pend}`]];
    const ch = `<div class="erp-chips aud-ae-tabs" role="group" aria-label="Partes de la autoevaluación">${tabs.map(([k, n]) => `<button type="button" class="m-chip" aria-pressed="${Z.tab === k}" data-ae-tab="${k}" title="Abre «${esc(n.replace(/ · \d+$/, ''))}»">${esc(n)}</button>`).join('')}</div>`;
    const cuerpo = Z.tab === 'res' ? htmlRes() : Z.tab === 'rev' ? htmlRev() : htmlCue();
    raiz.innerHTML = cab + kpis + ch + cuerpo + (ed() ? '' : '<p class="m-texto-suave">Solo ver: no eres parte del equipo o tu rol es «Solo ver».</p>');
  }

  function avisoPub() {
    const S = Z.S, X = AEX(S), pp = pubPortal(S);
    if (!X.cambio || (pp && pp >= X.cambio)) return '';
    return `<div class="aud-ae-pend"><p>Hay cambios en los cuestionarios que el cliente todavía no ve. Salen al portal cuando se toca «Publicar en el portal» en «Portal del cliente».</p>${bt('Ir a publicar', 'data-ae-irpub data-aud-ir="aud-portal"', 'Abre «Portal del cliente» para publicar los cambios')}</div>`;
  }

  function htmlCue() {
    const S = Z.S, e2 = ed(), U = IN().vivos(S), q = nrm(Z.q);
    if (!U.length) return `<section class="aud-card"><h3>Todavía no hay áreas</h3><p class="m-texto-suave">Los cuestionarios salen de las áreas del universo de auditoría. Arma primero el universo.</p><div class="aud-ae-bot">${bt('Ir al universo', 'data-aud-ir="aud-universo"', 'Abre el universo de auditoría', 'm-btn-primario')}</div></section>`;
    const sinC = U.filter(x => !cueDe(S, x.id)).length;
    const L = U.filter(x => !q || nrm(x.n + ' ' + ((cueDe(S, x.id) || {}).q || []).map(z => z.t).join(' ')).includes(q));
    const conC = L.map(x => cueDe(S, x.id)).filter(Boolean);
    const masa = e2 && conC.length ? `<div class="aud-ae-masa"><label><input type="checkbox" data-ae-todas ${conC.every(c => Z.sel.has(c.id)) ? 'checked' : ''}> Marcar todas</label>${Z.sel.size ? `<span>${pl(Z.sel.size, 'marcado', 'marcados')}</span>${bt('Publicar en el portal', 'data-ae-mpub', 'Marca los cuestionarios para el portal; el cliente los ve al publicar en «Portal del cliente»')}${bt('Quitar del portal', 'data-ae-mquitar', 'Los cuestionarios marcados dejan de verse en el portal la próxima vez que se publique')}${bt('Periodo y fecha límite', 'data-ae-mper', 'Cambia el año o semestre y la fecha límite de los cuestionarios marcados')}` : ''}</div>` : '';
    const fila = x => {
      const c = cueDe(S, x.id), abierto = c && Z.ver === c.id, [et, ek] = c ? estadoC(c) : ['Sin cuestionario', ''];
      const sub = c ? `${pl(c.q.length, 'pregunta', 'preguntas')} · ${perTxt(c.per)}${c.lim ? ' · fecha límite ' + fdl(c.lim) : ''}` : `${IN().nivel(x) ? 'Riesgo ' + IN().nivel(x).toLowerCase() + ' · ' : ''}se sugieren ${sugeridas(x).length} preguntas para su tipo de área`;
      const acc = c ? bt(abierto ? 'Cerrar' : 'Ver preguntas', `data-ae-ver="${esc(c.id)}"`, abierto ? 'Cierra las preguntas de esta área' : 'Abre las preguntas de esta área para cambiarlas') : e2 ? bt('Armar cuestionario', `data-ae-armar="${esc(x.id)}"`, 'Arma el cuestionario sugerido para esta área y lo abre', 'm-btn-primario') : '';
      return `<div class="aud-ae-fila">${e2 && c ? `<label class="aud-ae-c"><input type="checkbox" data-ae-sel="${esc(c.id)}" ${Z.sel.has(c.id) ? 'checked' : ''} aria-label="Marcar ${esc(x.n)}"></label>` : '<span class="aud-ae-c"></span>'}<div class="aud-ae-t"><b>${esc(x.n)}</b><small>${esc(sub)}</small></div><div class="aud-ae-est"><span class="aud-chip ${ek}">${esc(et)}</span></div><div class="aud-ae-acc">${acc}</div></div>${abierto ? htmlDet(c) : ''}`;
    };
    return `${avisoPub()}<section class="aud-card"><div class="aud-in-lcab"><h3>Cuestionarios por área</h3><div class="aud-ae-bot">${sinC ? bt(`Sugerir para ${pl(sinC, 'área', 'áreas')}`, 'data-ae-sugtodas', 'Arma el cuestionario sugerido en cada área que todavía no tiene', 'm-btn-primario', e2 ? '' : 'disabled') : ''}</div></div>
      <p class="m-texto-suave">Cada cuestionario trae de 8 a 15 preguntas según el tipo de área. Se contesta «Sí», «En parte», «No» o «No aplica», con comentario. Cambia, quita o agrega preguntas con el lápiz de cada una.</p>
      ${U.length > 12 ? `<label class="erp-buscar-local aud-ae-busca"><span class="sr-only">Buscar área o pregunta</span><input type="search" data-ae-q value="${esc(Z.q)}" placeholder="Buscar área o pregunta" autocomplete="off"></label>` : ''}
      ${masa}<div class="aud-ae-lista" data-ae-lista>${L.map(fila).join('') || '<p class="m-texto-suave">Ninguna área con esa búsqueda.</p>'}</div></section>`;
  }

  function htmlDet(c) {
    const e2 = ed(), Q = ordenadas(c), n = Q.length, u = ult(c);
    return `<div class="aud-ae-det">
      <p class="m-texto-suave">${pl(n, 'pregunta', 'preguntas')} · ${esc(perTxt(c.per))} · fecha límite ${esc(fdl(c.lim) || 'sin fecha')}${c.pub ? ` · marcado para el portal el ${esc(fdl(c.pub.en))} por ${esc(c.pub.por)}` : ''}${u ? ` · contestado el ${esc(fdl(u.en))}` : ''}</p>
      ${n < 8 || n > 15 ? `<p class="erp-rtu-avisos">Se recomiendan de 8 a 15 preguntas; este tiene ${n}.</p>` : ''}
      ${e2 ? `<div class="aud-ae-bot">${c.pub ? bt('Quitar del portal', `data-ae-quitar="${esc(c.id)}"`, 'Deja de verse en el portal la próxima vez que se publique') : bt('Publicar en el portal', `data-ae-pub="${esc(c.id)}"`, 'Lo marca para el portal; el jefe del área lo ve al publicar en «Portal del cliente»', 'm-btn-primario')}${bt('Periodo y fecha límite', `data-ae-per="${esc(c.id)}"`, 'Cambia el año o semestre y la fecha límite')}${bt('＋ Pregunta', `data-ae-qnueva="${esc(c.id)}"`, 'Agrega una pregunta a este cuestionario')}${bt('Volver a las sugeridas', `data-ae-resug="${esc(c.id)}"`, 'Reemplaza las preguntas por las sugeridas para el tipo de área; las respuestas recibidas se quedan')}</div>` : ''}
      ${COMP.map(([k, t]) => { const l = Q.filter(q => q.comp === k); return l.length ? `<div class="aud-ae-g"><h4>${esc(t)}</h4>${l.map(q => `<div class="aud-ae-q"><span class="aud-ae-qn">${Q.indexOf(q) + 1}</span><span class="aud-ae-qt">${esc(q.t)}</span>${btL(`data-ae-qed="${esc(c.id)}|${esc(q.id)}"`, e2 ? 'Cambia o quita esta pregunta' : 'Ve esta pregunta')}</div>`).join('')}</div>` : ''; }).join('') || '<p class="m-texto-suave">Sin preguntas. Toca «＋ Pregunta» o «Volver a las sugeridas».</p>'}</div>`;
  }

  function htmlRespuestas(c, u) {
    const Q = ordenadas(c), R = u.r || {}, ks = Object.keys(R), orden = k => { const i = Q.findIndex(q => q.id === k); return i < 0 ? 999 : i; };
    return `<div class="aud-ae-det">${COMP.map(([k, t]) => { const l = ks.filter(z => (R[z].c || (Q.find(q => q.id === z) || {}).comp || 'act') === k).sort((p, q) => orden(p) - orden(q)); return l.length ? `<div class="aud-ae-g"><h4>${esc(t)}</h4>${l.map(z => { const x = R[z], rs = RESP[x.r] || ['', '—']; return `<div class="aud-ae-tr"><span>${esc(x.t || (Q.find(q => q.id === z) || {}).t || 'Pregunta quitada')}</span><span class="aud-chip ${rs[0]}">${esc(rs[1])}</span>${x.n ? `<small>${esc(x.n)}</small>` : ''}</div>`; }).join('')}</div>` : ''; }).join('')}</div>`;
  }

  function htmlRes() {
    const S = Z.S, C = AEX(S).c.filter(c => viva(S, c) && (c.pub || c.resp.length)), q = nrm(Z.qs), F = filasRev(S);
    if (!C.length) return `<section class="aud-card"><h3>Respuestas por área</h3><p class="m-texto-suave">Todavía no hay cuestionarios en el portal. Arma y publica los cuestionarios en la pestaña «Cuestionarios»; las respuestas llegan a «Portal del cliente › Envíos recibidos» y, al traerlas, salen aquí.</p></section>`;
    const L = C.filter(c => !q || nrm(nomArea(S, c)).includes(q)).sort((x, y) => { const px = ult(x) ? fort(ult(x).r).pct : null, py = ult(y) ? fort(ult(y).r).pct : null; return (px == null ? 101 : px) - (py == null ? 101 : py); });
    const fila = c => {
      const u = ult(c), f = u ? fort(u.r) : null, ab = u && Z.abre.has(c.id), pc = F.filter(z => z.c.id === c.id && z.est === 'pend').length, ant = c.resp.length - c.resp.filter(r => (r.per || c.per) === c.per).length;
      const sub = u ? `${perTxt(c.per)} · contestó ${u.quien || u.por || 'el área'}${u.cargo ? ', ' + u.cargo : ''} el ${fdl(u.en)}` : c.pub ? `${perTxt(c.per)} · esperando respuesta${c.lim ? (c.lim < hoy() ? ' · venció el ' : ' · vence el ') + fdl(c.lim) : ''}` : `${perTxt(c.per)} · quitado del portal`;
      return `<div class="aud-ae-fila aud-ae-res"><span class="aud-ae-c">${f && f.pct != null ? `<span class="aud-chip ${clsPct(f.pct)}" title="Fortaleza del control interno según el área">${f.pct} %</span>` : '<span class="aud-chip">—</span>'}</span><div class="aud-ae-t"><b>${esc(nomArea(S, c))}</b><small>${esc(sub)}${ant ? ` · ${pl(ant, 'respuesta', 'respuestas')} de periodos anteriores` : ''}</small>${f ? `<div class="aud-barra aud-ae-barra" role="img" aria-label="Fortaleza ${f.pct == null ? 'sin calcular' : f.pct + ' %'}"><i style="width:${f.pct || 0}%"></i></div><div class="aud-ae-kv"><span class="aud-chip ok">Sí · ${f.si}</span><span class="aud-chip medio">En parte · ${f.parte}</span><span class="aud-chip mal">No · ${f.no}</span><span class="aud-chip">No aplica · ${f.na}</span></div>` : ''}</div><div class="aud-ae-est">${!u && c.pub && c.lim && c.lim < hoy() ? '<span class="aud-chip mal">Atrasado</span>' : ''}</div><div class="aud-ae-acc">${u ? bt(ab ? 'Ocultar respuestas' : 'Ver respuestas', `data-ae-abre="${esc(c.id)}"`, ab ? 'Oculta las respuestas de esta área' : 'Muestra todas las respuestas de esta área') : ''}${pc ? bt(`Por revisar · ${pc}`, `data-ae-irrev="${esc(c.id)}"`, 'Abre las respuestas «No» y «En parte» de esta área que faltan revisar', 'm-btn-primario') : ''}</div></div>${ab ? htmlRespuestas(c, u) : ''}`;
    };
    return `<section class="aud-card"><div class="aud-in-lcab"><h3>Respuestas por área</h3><div class="aud-ae-bot">${bt('Revisar el portal', 'data-aud-ir="aud-portal"', 'Abre «Portal del cliente» para traer las autoevaluaciones que llegaron')}</div></div>
      <p class="m-texto-suave">La fortaleza es el porcentaje de controles que el área dice cumplir: «Sí» cuenta 1, «En parte» cuenta la mitad, «No» cuenta 0 y «No aplica» no entra en la cuenta. Se ordenan de la más débil a la más fuerte.</p>
      ${C.length > 12 ? `<label class="erp-buscar-local aud-ae-busca"><span class="sr-only">Buscar área</span><input type="search" data-ae-qs value="${esc(Z.qs)}" placeholder="Buscar área" autocomplete="off"></label>` : ''}
      <div class="aud-ae-lista" data-ae-lista>${L.map(fila).join('') || '<p class="m-texto-suave">Ninguna área con esa búsqueda.</p>'}</div></section>`;
  }

  function htmlRev() {
    const S = Z.S, e2 = ed(), T0 = filasRev(S), FL = { pend: ['Por revisar', T0.filter(f => f.est === 'pend')], exp: ['Explicadas', T0.filter(f => f.est === 'exp')], hal: ['En hallazgo', T0.filter(f => f.est === 'hal')], todas: ['Todas', T0] };
    if (!FL[Z.fr]) Z.fr = 'pend';
    const L = FL[Z.fr][1], q = nrm(Z.qr), V = L.filter(f => !q || nrm([f.x.t, nomArea(S, f.c), f.x.n, compTxt(f.x.c)].join(' ')).includes(q));
    const ch = `<div class="erp-chips" role="group" aria-label="Filtro de respuestas">${Object.entries(FL).map(([k, [n, l]]) => `<button type="button" class="m-chip" data-ae-fr="${k}" aria-pressed="${Z.fr === k}" title="Muestra las respuestas ${esc(n.toLowerCase())}">${esc(n)} · ${l.length}</button>`).join('')}</div>`;
    const masa = e2 && V.length ? `<div class="aud-ae-masa"><label><input type="checkbox" data-ae-rtodas ${V.every(f => Z.selR.has(f.key)) ? 'checked' : ''}> Marcar todas</label>${Z.selR.size ? `<span>${pl(Z.selR.size, 'marcada', 'marcadas')}</span>${bt('Pasar a hallazgo', 'data-ae-rmhal', 'Crea un hallazgo por cada respuesta marcada que todavía no tiene uno')}${bt('Anotar explicación', 'data-ae-rmexp', 'Anota la misma explicación en todas las respuestas marcadas')}` : ''}</div>` : '';
    const fila = f => { const rs = RESP[f.x.r] || ['', '—'], rv = f.rv || {};
      return `<div class="aud-ae-fila" data-ae-row>${e2 ? `<label class="aud-ae-c"><input type="checkbox" data-ae-rsel="${esc(f.key)}" ${Z.selR.has(f.key) ? 'checked' : ''} aria-label="Marcar esta respuesta"></label>` : '<span class="aud-ae-c"></span>'}<div class="aud-ae-t"><b>${esc(f.x.t || 'Pregunta')}</b><small>${esc(nomArea(S, f.c))} · ${esc(compTxt(f.x.c))} · ${esc(f.u.quien || f.u.por || 'el área')} el ${esc(fdl(f.u.en))}</small>${f.x.n ? `<small class="aud-ae-n">Dijo el área: ${esc(f.x.n)}</small>` : ''}${rv.exp ? `<small class="aud-ae-n aud-ae-exp">Explicación: ${esc(rv.exp)} · ${esc(rv.por || '')} el ${esc(fdl(rv.en))}</small>` : ''}</div><div class="aud-ae-est"><span class="aud-chip ${rs[0]}">${esc(rs[1])}</span>${f.est === 'pend' ? '<span class="aud-chip medio">Por revisar</span>' : f.est === 'exp' ? '<span class="aud-chip ok">Explicada</span>' : ''}</div><div class="aud-ae-acc">${f.H ? bt(`Hallazgo ${esc(f.H.n)}`, 'data-aud-ir="aud-ihal"', 'Abre «Hallazgos y plan de acción»') : e2 ? bt('Pasar a hallazgo', `data-ae-hal="${esc(f.key)}"`, 'Crea el hallazgo con la condición y el criterio de esta respuesta', f.est === 'pend' ? 'm-btn-primario' : '') : ''}${btL(`data-ae-exp="${esc(f.key)}"`, e2 ? 'Anota o cambia la explicación de esta respuesta' : 'Ve la explicación de esta respuesta')}</div></div>`; };
    return `<section class="aud-card"><div class="aud-in-lcab"><h3>Respuestas por revisar</h3></div>
      <p class="m-texto-suave">Son las respuestas «No» y «En parte» de la última autoevaluación de cada área. A cada una se le anota una explicación (por ejemplo, que ya se corrigió o que se revisará en la visita) o se pasa a hallazgo.</p>
      ${ch}${L.length > 12 ? `<label class="erp-buscar-local aud-ae-busca"><span class="sr-only">Buscar respuesta</span><input type="search" data-ae-qr value="${esc(Z.qr)}" placeholder="Pregunta, área o comentario" autocomplete="off"></label>` : ''}
      ${masa}<div class="aud-ae-lista" data-ae-rlista>${V.map(fila).join('') || `<p class="m-texto-suave">${Z.fr === 'pend' ? 'No hay respuestas por revisar.' : 'Nada con ese filtro.'}</p>`}</div></section>`;
  }

  const sigN = S => (IN().I(S).hal || []).reduce((m, h) => Math.max(m, Number(h.n) || 0), 0) + 1;
  function crearHal(S, f) {
    const I = IN().I(S); I.hal = Array.isArray(I.hal) ? I.hal : [];
    const ar = areaDe(S, f.c.aid), area = nomArea(S, f.c), rs = (RESP[f.x.r] || ['', f.x.r])[1], quien = [f.u.quien || f.u.por, f.u.cargo].filter(Boolean).join(', ');
    const t = String(f.x.t || '').replace(/^¿\s*/, '').replace(/\s*\?\s*$/, '');
    const h = { id: nid('h'), n: sigN(S), aid: f.c.aid || '', areaTxt: '', titulo: `Autoevaluación de ${area}: ${t.length > 110 ? t.slice(0, 107) + '…' : t}`, cond: `En la autoevaluación de control interno (${perTxt(f.u.per || f.c.per)}), ${quien || 'el área'} respondió «${rs}» a la pregunta: «${f.x.t}».${f.x.n ? ' Comentario del área: ' + f.x.n : ''}`, crit: `Debe cumplirse: ${afirma(f.x.t)} Marco COSO 2013, componente «${compTxt(f.x.c)}».`, causa: '', efecto: '', recom: '', ev: `Autoevaluación de control interno · ${area} · enviada desde el portal el ${fdl(f.u.en)}`, imp: ar ? +ar.imp || 3 : 3, prob: ar ? +ar.prob || 3 : 3, fecha: hoy(), en: new Date().toISOString(), por: A.iniciales(), acc: [], origen: `ae:${f.c.id}:${f.k}` };
    I.hal.push(h);
    const u = f.c.resp.find(r => r.id === f.u.id); u.rev = u.rev || {}; u.rev[f.k] = Object.assign({}, u.rev[f.k] || {}, { hal: h.id, halEn: h.en, halPor: A.iniciales() });
    return h;
  }

  function hojaPer(cn, ids) {
    const S = Z.S, X = AEX(S), L = X.c.filter(c => ids.includes(c.id)); if (!L.length) return;
    const c0 = L[0], m = /^(\d{4})(?:-S([12]))?$/.exec(String(c0.per || '')) || [], y0 = m[1] || defPer(S), t0 = m[2] ? 's' + m[2] : 'anio';
    const f = A.abrirHoja(L.length > 1 ? `Periodo de ${pl(L.length, 'cuestionario', 'cuestionarios')}` : `Periodo · ${nomArea(S, c0)}`, `<div class="erp-hoja-cuerpo"><div class="erp-campos-2">
      <label class="erp-campo"><span>Periodo</span><select data-p="t">${[['anio', 'Todo el año'], ['s1', '1.er semestre'], ['s2', '2.º semestre']].map(([k, n]) => `<option value="${k}" ${t0 === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="erp-campo"><span>Año</span><input type="number" min="2000" max="2100" step="1" data-p="y" value="${esc(y0)}"></label>
      <label class="erp-campo"><span>Fecha límite para contestar</span><input type="date" data-p="lim" value="${esc(c0.lim || mas(hoy(), 30))}"></label></div>
      <p class="m-texto-suave">Al cambiar el periodo empieza una ronda nueva: las respuestas del periodo anterior se guardan y se ven como «de periodos anteriores».${L.some(c => c.pub) ? ' El cliente ve el cambio cuando se vuelve a publicar el portal.' : ''}</p></div>`,
      bt('Guardar', 'data-p-ok', 'Guarda el periodo y la fecha límite', 'm-btn-primario'));
    f.querySelector('[data-p-ok]').addEventListener('click', async ev => {
      const b = ev.currentTarget; if (b.disabled) return;
      const t = f.querySelector('[data-p="t"]').value, y = parseInt(f.querySelector('[data-p="y"]').value, 10), lim = f.querySelector('[data-p="lim"]').value;
      if (!(y >= 2000 && y <= 2100)) { A.aviso('Escribe un año válido.', 5000); return; }
      if (!lim) { A.aviso('Escoge la fecha límite.', 5000); return; }
      const per = t === 'anio' ? String(y) : `${y}-S${t.slice(1)}`; b.disabled = true;
      const ok = await hacer(cn, () => { X.c.forEach(c => { if (!ids.includes(c.id)) return; c.per = per; c.lim = lim; c.mod = new Date().toISOString(); tocar(S, c); }); });
      if (ok) { cerrarH(f); if (ids.length > 1) { Z.sel = new Set(); quieto(cn, () => dibujar(cn)); } } else b.disabled = false;
    });
  }

  function hojaPreg(cn, cid, qid) {
    const S = Z.S, X = AEX(S), c = X.c.find(z => z.id === cid); if (!c) return;
    const q0 = qid ? c.q.find(z => z.id === qid) : null, e2 = ed(), dis = e2 ? '' : 'disabled';
    const f = A.abrirHoja(q0 ? 'Pregunta' : 'Pregunta nueva', `<div class="erp-hoja-cuerpo"><p class="m-texto-suave">${esc(nomArea(S, c))}</p>
      <label class="erp-campo"><span>Pregunta</span><textarea rows="3" data-g="t" placeholder="Escríbela para que se conteste con Sí, En parte, No o No aplica" ${dis}>${esc(q0 ? q0.t : '¿')}</textarea></label>
      <label class="erp-campo"><span>Componente de COSO 2013</span><select data-g="comp" ${dis}>${COMP.map(([k, n]) => `<option value="${k}" ${(q0 ? q0.comp : 'act') === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>`,
      e2 ? `${q0 ? bt('Quitar la pregunta', 'data-g-quita', 'Quita la pregunta del cuestionario; las respuestas que ya llegaron la conservan') : ''}${bt('Guardar', 'data-g-ok', 'Guarda la pregunta', 'm-btn-primario')}` : '');
    const ta = f.querySelector('[data-g="t"]'); if (ta && e2) { ta.focus({ preventScroll: true }); ta.setSelectionRange(ta.value.length, ta.value.length); }
    const bq = f.querySelector('[data-g-quita]');
    if (bq) bq.addEventListener('click', () => A.confirmar('¿Quitar la pregunta?', `«${esc(q0.t)}» sale del cuestionario de ${esc(nomArea(S, c))}. Las respuestas que ya llegaron la conservan con su texto.`, 'Quitar', async () => { const ok = await hacer(cn, () => { c.q = c.q.filter(z => z.id !== q0.id); c.mod = new Date().toISOString(); tocar(S, c); }); if (ok) cerrarH(f); }));
    const bo = f.querySelector('[data-g-ok]');
    if (bo) bo.addEventListener('click', async () => {
      let t = ta.value.replace(/\s+/g, ' ').trim(); const comp = f.querySelector('[data-g="comp"]').value;
      if (t.replace(/[¿?]/g, '').trim().length < 8) { A.aviso('Escribe la pregunta completa.', 5000); ta.focus({ preventScroll: true }); return; }
      if (!/^¿/.test(t)) t = '¿' + t; if (!/\?$/.test(t)) t += '?';
      if (!q0 && c.q.length >= 15) { A.aviso('Este cuestionario ya tiene 15 preguntas, el máximo recomendado. Quita una antes de agregar otra.', 7000); return; }
      bo.disabled = true;
      const ok = await hacer(cn, () => { if (q0) Object.assign(q0, { t, comp }); else c.q.push({ id: nid('q'), t, comp }); c.mod = new Date().toISOString(); tocar(S, c); });
      if (ok) cerrarH(f); else bo.disabled = false;
    });
  }

  function hojaExp(cn, keys) {
    const S = Z.S, L = filasRev(S).filter(f => keys.includes(f.key)); if (!L.length) return;
    const e2 = ed(), uno = L.length === 1 ? L[0] : null, rv = uno ? uno.rv || {} : {};
    const f = A.abrirHoja(uno ? 'Explicación de la respuesta' : `Explicación de ${pl(L.length, 'respuesta', 'respuestas')}`, `<div class="erp-hoja-cuerpo">${uno ? `<p><b>${esc(uno.x.t)}</b></p><p class="m-texto-suave">${esc(nomArea(S, uno.c))} · respondió «${esc((RESP[uno.x.r] || ['', ''])[1])}»${uno.x.n ? ' · ' + esc(uno.x.n) : ''}</p>` : `<p class="m-texto-suave">La misma explicación queda en las ${L.length} respuestas marcadas.</p>`}
      <label class="erp-campo"><span>Explicación del auditor</span><textarea rows="4" data-x-exp placeholder="Por ejemplo: ya se corrigió en noviembre; se comprueba en la siguiente visita" ${e2 ? '' : 'readonly'}>${esc(rv.exp || '')}</textarea></label>
      ${rv.por ? `<p class="m-texto-suave">Anotada por ${esc(rv.por)} el ${esc(fdl(rv.en))}.</p>` : ''}</div>`,
      e2 ? `${uno && rv.exp ? bt('Quitar la explicación', 'data-x-quita', 'Regresa la respuesta a «Por revisar»') : ''}${bt('Guardar', 'data-x-ok', 'Guarda la explicación con tu nombre y la fecha de hoy', 'm-btn-primario')}` : '');
    const ta = f.querySelector('[data-x-exp]'); if (e2) ta.focus({ preventScroll: true });
    const poner = v => L.forEach(z => { const u = z.c.resp.find(r => r.id === z.u.id); u.rev = u.rev || {}; const o = u.rev[z.k] = Object.assign({}, u.rev[z.k] || {}); if (v) Object.assign(o, { exp: v, por: yo(), en: hoy() }); else { delete o.exp; delete o.por; delete o.en; } if (!Object.keys(o).length) delete u.rev[z.k]; });
    const bq = f.querySelector('[data-x-quita]'); if (bq) bq.addEventListener('click', async () => { bq.disabled = true; if (await hacer(cn, () => poner(''))) cerrarH(f); else bq.disabled = false; });
    const bo = f.querySelector('[data-x-ok]'); if (bo) bo.addEventListener('click', async () => {
      const v = ta.value.trim(); if (!v) { A.aviso('Escribe la explicación.', 5000); ta.focus({ preventScroll: true }); return; }
      bo.disabled = true; if (await hacer(cn, () => poner(v))) { cerrarH(f); Z.selR = new Set(); quieto(cn, () => dibujar(cn)); } else bo.disabled = false;
    });
  }

  function marcarPub(cn, ids, on) {
    const S = Z.S, X = AEX(S), L = X.c.filter(c => ids.includes(c.id) && !!c.pub !== on && (!on || c.q.length));
    if (!L.length) { A.aviso(on ? 'Los marcados ya están en el portal o no tienen preguntas.' : 'Los marcados ya estaban fuera del portal.', 6000); return; }
    hacer(cn, () => { L.forEach(c => { if (on) { c.pub = { en: new Date().toISOString(), por: A.iniciales() }; c.fuePub = true; } else c.pub = null; tocar(S, c); }); Z.sel = new Set(); },
      `${pl(L.length, 'cuestionario', 'cuestionarios')} ${on ? 'para el portal' : 'fuera del portal'}. El cliente lo ve cuando se toca «Publicar en el portal» en «Portal del cliente».`);
  }

  function enlazar(cn) {
    const raiz = cn.querySelector('[data-ae]'); if (!raiz) return;
    raiz.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.disabled || !raiz.contains(b)) return; const ds = b.dataset, S = Z.S, X = AEX(S);
      if (ds.aeTab) { if (Z.tab !== ds.aeTab) { Z.tab = ds.aeTab; Z.sel = new Set(); Z.selR = new Set(); } quieto(cn, () => dibujar(cn)); return; }
      if ('aeIrpub' in ds) { const P = window.MonterrosoAudPortal; if (P && P._Z) P._Z.tab = 'pub'; return; }
      if (ds.aeVer) { Z.ver = Z.ver === ds.aeVer ? '' : ds.aeVer; quieto(cn, () => dibujar(cn)); return; }
      if (ds.aeArmar) { const x = areaDe(S, ds.aeArmar); if (!x || cueDe(S, x.id)) return; let c; hacer(cn, () => { c = nuevoCue(S, x); X.c.push(c); Z.ver = c.id; }, () => `Cuestionario de ${x.n} armado con ${pl(c.q.length, 'pregunta', 'preguntas')}. Revísalo y toca «Publicar en el portal».`); return; }
      if ('aeSugtodas' in ds) { const L = IN().vivos(S).filter(x => !cueDe(S, x.id)); if (!L.length) return; A.confirmar('¿Armar los cuestionarios sugeridos?', `Se arma un cuestionario de 11 a 13 preguntas en ${pl(L.length, 'área', 'áreas')}: ${esc(L.slice(0, 6).map(x => x.n).join(', '))}${L.length > 6 ? '…' : ''}. Periodo ${esc(perTxt(defPer(S)))}, fecha límite ${esc(fdl(mas(hoy(), 30)))}. Todavía no se publican.`, 'Armar', () => hacer(cn, () => { L.forEach(x => X.c.push(nuevoCue(S, x))); }, `${pl(L.length, 'cuestionario armado', 'cuestionarios armados')}. Revísalos y márcalos para el portal.`)); return; }
      if (ds.aePub) { marcarPub(cn, [ds.aePub], true); return; }
      if (ds.aeQuitar) { marcarPub(cn, [ds.aeQuitar], false); return; }
      if ('aeMpub' in ds) { marcarPub(cn, [...Z.sel], true); return; }
      if ('aeMquitar' in ds) { marcarPub(cn, [...Z.sel], false); return; }
      if ('aeMper' in ds) { hojaPer(cn, [...Z.sel]); return; }
      if (ds.aePer) { hojaPer(cn, [ds.aePer]); return; }
      if (ds.aeQnueva) { hojaPreg(cn, ds.aeQnueva, ''); return; }
      if (ds.aeQed) { const [cid, qid] = ds.aeQed.split('|'); hojaPreg(cn, cid, qid); return; }
      if (ds.aeResug) { const c = X.c.find(z => z.id === ds.aeResug), x = c && areaDe(S, c.aid); if (!x) return; A.confirmar('¿Volver a las preguntas sugeridas?', `Las ${c.q.length} preguntas de ${esc(x.n)} se reemplazan por las ${sugeridas(x).length} sugeridas para su tipo de área. Las respuestas que ya llegaron se quedan con su texto.`, 'Reemplazar', () => hacer(cn, () => { c.q = sugeridas(x); c.mod = new Date().toISOString(); tocar(S, c); })); return; }
      if (ds.aeAbre) { if (Z.abre.has(ds.aeAbre)) Z.abre.delete(ds.aeAbre); else Z.abre.add(ds.aeAbre); quieto(cn, () => dibujar(cn)); return; }
      if (ds.aeIrrev) { const c = X.c.find(z => z.id === ds.aeIrrev); Z.tab = 'rev'; Z.fr = 'pend'; Z.qr = c ? nomArea(S, c) : ''; Z.selR = new Set(); quieto(cn, () => dibujar(cn)); return; }
      if (ds.aeFr) { Z.fr = ds.aeFr; Z.selR = new Set(); quieto(cn, () => dibujar(cn)); return; }
      if (ds.aeExp) { hojaExp(cn, [ds.aeExp]); return; }
      if ('aeRmexp' in ds) { hojaExp(cn, [...Z.selR]); return; }
      if (ds.aeHal) { const f = filaDe(S, ds.aeHal); if (!f || f.H) return; let h; hacer(cn, () => { h = crearHal(S, f); }, () => `Hallazgo ${h.n} creado en «Hallazgos y plan de acción»: complétalo ahí con la causa, el efecto y el plan de acción.`); return; }
      if ('aeRmhal' in ds) { const L = filasRev(S).filter(f => Z.selR.has(f.key) && !f.H); if (!L.length) { A.aviso('Las marcadas ya tienen hallazgo.', 5000); return; } A.confirmar(`¿Pasar ${pl(L.length, 'respuesta', 'respuestas')} a hallazgo?`, `Se crea un hallazgo por cada una, con la condición y el criterio de la respuesta. Se completan en «Hallazgos y plan de acción».`, 'Crear los hallazgos', () => { let H = []; return hacer(cn, () => { H = L.map(f => crearHal(S, f)); Z.selR = new Set(); }, () => `${pl(H.length, 'hallazgo creado', 'hallazgos creados')}: ${H.map(h => h.n).join(', ')}. Complétalos en «Hallazgos y plan de acción».`); }); return; }
    });
    raiz.addEventListener('change', e => {
      const t = e.target;
      if (t.matches('[data-ae-sel]')) { if (t.checked) Z.sel.add(t.dataset.aeSel); else Z.sel.delete(t.dataset.aeSel); quieto(cn, () => dibujar(cn)); return; }
      if (t.matches('[data-ae-todas]')) { const vis = [...raiz.querySelectorAll('[data-ae-sel]')].filter(x => !x.closest('[hidden]')).map(x => x.dataset.aeSel); vis.forEach(id => { if (t.checked) Z.sel.add(id); else Z.sel.delete(id); }); quieto(cn, () => dibujar(cn)); return; }
      if (t.matches('[data-ae-rsel]')) { if (t.checked) Z.selR.add(t.dataset.aeRsel); else Z.selR.delete(t.dataset.aeRsel); quieto(cn, () => dibujar(cn)); return; }
      if (t.matches('[data-ae-rtodas]')) { const vis = [...raiz.querySelectorAll('[data-ae-rsel]')].filter(x => !x.closest('[hidden]')).map(x => x.dataset.aeRsel); vis.forEach(id => { if (t.checked) Z.selR.add(id); else Z.selR.delete(id); }); quieto(cn, () => dibujar(cn)); }
    });
    raiz.addEventListener('input', e => {
      const t = e.target, filtra = (sel, v) => { const q = nrm(v); raiz.querySelectorAll(sel).forEach(r => { r.hidden = !!q && !nrm(r.textContent).includes(q); }); };
      if (t.matches('[data-ae-q]')) { Z.q = t.value; filtra('[data-ae-lista] > .aud-ae-fila', Z.q); return; }
      if (t.matches('[data-ae-qs]')) { Z.qs = t.value; filtra('[data-ae-lista] > .aud-ae-fila', Z.qs); return; }
      if (t.matches('[data-ae-qr]')) { Z.qr = t.value; filtra('[data-ae-rlista] > .aud-ae-fila', Z.qr); }
    });
  }

  function items(S) {
    return AEX(S).c.filter(c => c.pub && c.q.length && viva(S, c)).map(c => {
      const Q = ordenadas(c), sec = COMP.map(([k, n]) => [k, n, Q.filter(q => q.comp === k)]).filter(([, , l]) => l.length);
      return { id: 'ae:' + c.id, clase: CLASE, area_id: c.aid, datos: { tipo: 'autoeval', autoeval_id: c.id, titulo: 'Autoevaluación de control interno', area_id: c.aid, area: nomArea(S, c), per: c.per, periodo: perTxt(c.per), lim: c.lim || '', fecha: c.lim || '', estado: 'autoeval', secciones: sec.map(([, n, l]) => [n, l.map(q => q.t)]), qids: sec.map(([, , l]) => l.map(q => q.id)), comps: sec.map(([k]) => k) } };
    });
  }
  const esAE = r => !!(r && r.tipo === 'checklist' && ((r.datos && r.datos.autoeval_id) || /^ae:/.test(String(r.ref || ''))));
  const idDe = r => (r.datos && r.datos.autoeval_id) || String(r.ref || '').replace(/^ae:/, '');
  function aplicar(S, r) {
    const d = r.datos || {}, c = AEX(S).c.find(x => x.id === idDe(r));
    if (!c) throw new Error('El cuestionario de esta autoevaluación ya no está en «Autoevaluación por área».');
    if (c.resp.some(x => x.id === r.id)) return 'Ya estaba en la autoevaluación.';
    const Q = ordenadas(c), sec = COMP.map(([k]) => Q.filter(q => q.comp === k)).filter(l => l.length), R = {};
    Object.entries(d.r || {}).forEach(([k, x]) => {
      if (!x || !RESP[x.r]) return;
      let id = k; const m = /^(\d+)\.(\d+)$/.exec(k); if (m && sec[+m[1]] && sec[+m[1]][+m[2]]) id = sec[+m[1]][+m[2]].id;
      const q = c.q.find(z => z.id === id);
      R[id] = { r: x.r, n: String(x.n || '').slice(0, 2000), t: String(x.t || (q && q.t) || '').slice(0, 600), c: COMP.some(z => z[0] === x.c) ? x.c : q ? q.comp : 'act' };
    });
    if (!Object.keys(R).length) throw new Error('La autoevaluación llegó sin respuestas.');
    c.resp.push({ id: r.id, por: r.por || '', en: r.en || new Date().toISOString(), quien: String(d.quien || r.por || '').slice(0, 160), cargo: String(d.cargo || '').slice(0, 160), per: d.per || c.per, r: R, rev: {} });
    const n = Object.keys(R).length, db = Object.values(R).filter(x => DEB.has(x.r)).length, f = fort(R);
    return `Autoevaluación de ${nomArea(S, c)}: ${pl(n, 'respuesta', 'respuestas')}${f.pct != null ? `, fortaleza ${f.pct} %` : ''}; ${db ? `${pl(db, 'queda', 'quedan')} por revisar en «Autoevaluación por área»` : 'nada por revisar'}.`;
  }
  function titulo(S, r) { const d = r.datos || {}, c = AEX(S).c.find(x => x.id === idDe(r)); return `Autoevaluación de ${d.area || (c ? nomArea(S, c) : 'un área')} · ${d.periodo || perTxt(d.per || (c && c.per))}`; }
  const tipoTxt = () => 'Autoevaluación de control interno';
  function detalle(S, r) {
    const d = r.datos || {}, c = AEX(S).c.find(x => x.id === idDe(r)), R = d.r || {}, f = fort(R);
    const txt = (k, x) => x.t || (c && (c.q.find(q => q.id === k) || {}).t) || 'Pregunta ' + k;
    return `<p class="m-texto-suave">${esc(d.area || '')} · ${esc(d.periodo || perTxt(d.per))}${d.quien ? ` · contestó ${esc(d.quien)}${d.cargo ? ', ' + esc(d.cargo) : ''}` : ''}${f.pct != null ? ` · fortaleza ${f.pct} %` : ''}. Al traerla queda en «Autoevaluación por área»; las respuestas «No» y «En parte» salen como «Por revisar».</p>${c ? '' : '<p class="erp-rtu-avisos">El cuestionario ya no está: no se puede traer.</p>'}<div class="aud-po-tab">${Object.entries(R).map(([k, x]) => `<div class="aud-po-tr"><span>${esc(txt(k, x))}</span><b class="${x.r === 'no' ? 'mal' : ''}">${esc((RESP[x.r] || ['', '—'])[1])}</b>${x.n ? `<small>${esc(x.n)}</small>` : ''}</div>`).join('')}</div>`;
  }
  function demoResp(it) {
    const d = it.datos || {}, r = {}; let i = 0;
    (d.secciones || []).forEach(([, Q], si) => Q.forEach((t, qi) => { const k = ((d.qids || [])[si] || [])[qi] || si + '.' + qi, comp = (d.comps || [])[si] || '', m = i % 6; r[k] = Object.assign({ t, c: comp }, m === 2 ? { r: 'no', n: NOTA_NO[Math.floor(i / 6) % 3] } : m === 4 ? { r: 'parte', n: NOTA_PARTE[Math.floor(i / 6) % 3] } : i === 7 ? { r: 'na', n: '' } : { r: 'si', n: '' }); i++; }));
    return { autoeval_id: d.autoeval_id, area_id: d.area_id, area: d.area, per: d.per, periodo: d.periodo, quien: 'Usuario Ejemplo', cargo: 'Jefatura del área', contestadas: i, total: i, r };
  }
  function resumen(S) { const X = S && S.int && S.int.autoeval; const C = X && Array.isArray(X.c) ? X.c : []; return { cuestionarios: C.length, enPortal: C.filter(c => c.pub).length, respondidas: C.filter(c => (c.resp || []).length).length }; }

  function iniciar(api) { A = api; }
  const MOD = { iniciar, pintar };
  window.MonterrosoAudVistas = window.MonterrosoAudVistas || {};
  window.MonterrosoAudVistas['aud-autoeval'] = MOD;
  return { iniciar, pintar, items, aplicar, esAE, titulo, tipoTxt, detalle, demoResp, resumen, CLASE, _Z: Z };
})();
