window.MonterrosoAudCie = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, tm: null, cola: null, vista: 'aud-horas', tab: 'horas', perm: null, car: null, motivo: '' };
  const esc = s => A.esc(s), Q = n => String(A.Q(n)).replace(/^Q /, 'Q ');
  const E = () => window.MonterrosoAudEnc, C = () => window.MonterrosoAudCifras;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { if (typeof v === 'number') return v; const f = C() && C().numF; const n = f ? f(v) : Number(String(v || '').replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const fmt = n => (Math.round((Number(n) || 0) * 100) / 100).toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const FIRMAS = [['elaboro', 'Elaboró'], ['reviso', 'Revisó'], ['autorizo', 'Autorizó']];
  const D63 = '06 Administracion y cierre/06.3 Constancia de entrega de informes', D64 = '06 Administracion y cierre/06.4 Archivo final';
  const VISTAS = { 'aud-horas': 'Horas y cobro', 'aud-entrega': 'Constancia de entrega', 'aud-cierre': 'Cierre y archivo final' };
  const firmaDe = (c, k) => { const f = c && c.firmas && c.firmas[k]; if (!f) return null; if (f.nombre) return f; return { nombre: 'Firmado en AuditOS', en: f.f || '', deAuditOS: true }; };
  const cerrada = c => !!firmaDe(c, 'autorizo');
  const yoMail = () => String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
  const yoNom = () => (A.S.yo && A.S.yo.usuario) || A.iniciales();
  const jefe = () => window.MonterrosoAuditos.jefe();
  const fechaLarga = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${+m[3]} de ${MESES[+m[2] - 1]} de ${m[1]}` : ''; };
  const masDias = (f, d) => { const x = new Date(String(f).slice(0, 10) + 'T12:00:00'); x.setDate(x.getDate() + d); return x.toISOString().slice(0, 10); };
  const diasA = f => Math.round((new Date(String(f).slice(0, 10) + 'T12:00:00') - new Date(A.hoyISO() + 'T12:00:00')) / 864e5);
  const informeDe = S => (S && S.op && S.op.fecha) || (S && S.finPost && S.finPost.post && S.finPost.post.fInforme) || '';
  const cob = a => (window.MonterrosoServPag && a && a.id ? window.MonterrosoServPag(a.id) : null);
  const saldo = a => { const c = cob(a), p = ((a.cobro && a.cobro.pagos) || []).reduce((s, x) => s + num(x.monto), 0) + (c ? num(c.monto) : 0); return { hon: r2(num(a.honorarios)), pag: r2(p), sal: r2(num(a.honorarios) - p) }; };
  const entOK = (a, S) => !!(S && S.entrega && S.entrega.pdf && (!num(a.honorarios) || saldo(a).sal <= 0.004));
  const archOK = S => !!(S && S.cierre && cerrada(S.cierre));
  const leccOK = S => !!(S && S.cierre && cerrada(S.cierre) && String(S.cierre.lecciones || '').trim());

  function ase(S) { S.horas = S.horas || {}; S.horas.log = S.horas.log || []; S.entrega = S.entrega || {}; S.entrega.docs = S.entrega.docs || {}; S.entrega.firmas = S.entrega.firmas || {}; S.cierre = S.cierre || {}; S.cierre.firmas = S.cierre.firmas || {}; return S; }
  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = ase((l[0] && l[0].S) || { encargo: {}, ruta: {} });
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  async function guardarA(cambios) {
    try { const n = await E().guardarAud(Object.assign({}, Z.a, cambios), Z.a.actualizado_en || undefined); Z.a = n; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona cambió esta auditoría: vuelve a abrir la pantalla.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };
  const despues = () => { clearTimeout(Z.tm); Z.tm = setTimeout(enCola, 700); };
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop; fn(); se.scrollTop = y; };

  async function pintar(cn, id) {
    Z.vista = VISTAS[id] ? id : 'aud-horas'; const T = VISTAS[Z.vista];
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">06</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Lleva a Mis auditorías para escoger la que vas a trabajar">Ir a Mis auditorías</button></div></section></div>`; return; }
    if (Z.vista === 'aud-cierre') { try { await E().ruta(); Z.perm = await E().permanenteDe(a); Z.car = E().carpetasDe(a, Z.S, Z.perm); } catch (x) { Z.car = null; } }
    if (Z.vista === 'aud-horas' && Z.tab === 'cobro' && !jefe()) Z.tab = 'horas';
    Z.ch = null; if (Z.vista === 'aud-horas' && jefe() && window.MonterrosoAudProp && window.MonterrosoAudProp.costoHora) { try { Z.ch = await window.MonterrosoAudProp.costoHora(); } catch (x) { Z.ch = null; } }
    dibujar(cn);
  }
  const kpi = (l, v, s, cls) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b class="${cls || ''}">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  const callout = (n, t) => `<p class="aud-im-c ${n === 'alto' ? 'mal' : n === 'medio' ? 'av' : n === 'ok' ? 'ok' : ''}">${t}</p>`;
  const campo = (ruta, v, l, o) => { o = o || {}; return `<label class="erp-campo${o.ancho ? ' aud-cn-ancho' : ''}"><span>${l}</span>${o.area ? `<textarea rows="${o.area}" data-ci-f="${ruta}" placeholder="${esc(o.ph || '')}" ${o.dis || ''}>${esc(v || '')}</textarea>` : `<input ${o.t === 'd' ? 'type="date"' : ''} data-ci-f="${ruta}" value="${esc(v == null ? '' : v)}" placeholder="${esc(o.ph || '')}" ${o.dis || ''}>`}</label>`; };
  const buscador = (n, ph) => n > 12 ? `<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-ci-q placeholder="${esc(ph)}" value=""></label><small data-ci-cnt></small></div>` : '';
  function dibujar(cn) {
    const ed = E().puedeEditar(Z.a), S = Z.S;
    const cuerpo = Z.vista === 'aud-entrega' ? htmlEntrega(S, ed) : Z.vista === 'aud-cierre' ? htmlCierre(S, ed) : htmlHoras(S, ed);
    cn.innerHTML = A.encabezado('AuditOS', VISTAS[Z.vista]) + `<div class="aud-app aud-im aud-ci2">${cuerpo}${ed ? '' : `<p class="m-texto-suave">${E().vencida && E().vencida(Z.a) ? 'Solo ver: el archivo de esta auditoría ya se cerró.' : 'Solo ver: no estás en el equipo o tu rol es «Solo ver».'}</p>`}</div>`;
    enlazar(cn);
  }

  function htmlHoras(S, ed) {
    const a = Z.a, L = S.horas.log, P = S.proc || [], SEC = S.secciones || [], est = r2(P.reduce((s, p) => s + num(p.hEst), 0)), reg = r2(L.reduce((s, x) => s + num(x.h), 0)), prop = a.horas && typeof a.horas === 'object' ? r2(Object.values(a.horas).reduce((s, h) => s + num(h), 0)) : num(a.horas), mm = a.miembros || [], yo = yoMail();
    const tabs = jefe() ? `<div class="aud-fp-tabs" role="tablist">${[['horas', 'Horas'], ['cobro', 'Cobro de honorarios']].map(([k, t]) => `<button type="button" role="tab" aria-selected="${Z.tab === k}" class="m-btn m-btn-sm ${Z.tab === k ? 'm-btn-primario' : 'm-btn-secundario'}" data-ci-tab="${k}" title="Muestra ${k === 'horas' ? 'las horas registradas de la auditoría' : 'el cobro de honorarios de la auditoría'}">${t}</button>`).join('')}</div>` : '';
    if (Z.tab === 'cobro' && jefe()) return tabs + htmlCobro(ed);
    const base = est || prop, dif = r2(reg - base);
    const nom = e => { const m = mm.find(x => String(x.email || '').toLowerCase() === e); return m ? (m.nombre || m.email) : e; };
    const porP = {}; L.forEach(x => { porP[x.email] = r2((porP[x.email] || 0) + num(x.h)); });
    const procDe = id => P.find(p => p.id === id), secDe = id => { const p = procDe(id); return p ? p.sec : ''; };
    const porS = SEC.map(s => { const ps = P.filter(p => p.sec === s.id); return { t: s.titulo, e: r2(ps.reduce((t, p) => t + num(p.hEst), 0)), r: r2(L.filter(x => secDe(x.proc) === s.id).reduce((t, x) => t + num(x.h), 0)) }; }).filter(x => x.e || x.r);
    const otras = r2(L.filter(x => !secDe(x.proc)).reduce((t, x) => t + num(x.h), 0));
    const opts = `<option value="">Otra actividad</option>${SEC.map(s => { const ps = P.filter(p => p.sec === s.id); return ps.length ? `<optgroup label="${esc(s.titulo)}">${ps.map(p => `<option value="${esc(p.id)}">${esc(String(p.texto || '').slice(0, 90))}</option>`).join('')}</optgroup>` : ''; }).join('')}`;
    const form = ed ? `<section class="aud-card aud-ci2-fc"><h3>Registrar horas</h3><div class="aud-cn-meta aud-ci2-f aud-ci2-fh${jefe() ? '' : ' sinp'}"><label class="erp-campo"><span>Fecha</span><input type="date" data-ci-n="f" value="${A.hoyISO()}"></label>${jefe() ? `<label class="erp-campo"><span>Persona</span><select data-ci-n="email">${mm.map(m => `<option value="${esc(String(m.email || '').toLowerCase())}" ${String(m.email || '').toLowerCase() === yo ? 'selected' : ''}>${esc(m.nombre || m.email)}</option>`).join('')}${mm.some(m => String(m.email || '').toLowerCase() === yo) ? '' : `<option value="${esc(yo)}" selected>${esc(yoNom())}</option>`}</select></label>` : ''}<label class="erp-campo"><span>Horas</span><input inputmode="decimal" data-ci-n="h" placeholder="0.0"></label><label class="erp-campo aud-ci2-pr"><span>Procedimiento</span><select data-ci-n="proc">${opts}</select></label><label class="erp-campo aud-ci2-nt"><span>Nota</span><input data-ci-n="nota" placeholder="Qué se hizo"></label><div class="aud-ci2-fb"><button type="button" class="m-btn m-btn-primario m-btn-sm" data-ci-hadd title="Registra estas horas en la auditoría">Agregar</button></div></div></section>` : '';
    const tabla = (cab, filas) => `<div class="aud-ci2-ts"><div class="aud-ci2-t aud-im-mh">${cab.map((c, i) => `<span${i ? ' class="n"' : ''}>${c}</span>`).join('')}</div>${filas}</div>`;
    const pers = Object.keys(porP).length ? tabla(['Persona', 'Horas', '% del total'], Object.entries(porP).sort((x, y) => y[1] - x[1]).map(([e, h]) => `<div class="aud-ci2-t"><span>${esc(nom(e))}</span><span class="n" data-t="Horas">${fmt(h)}</span><span class="n" data-t="% del total">${reg ? fmt(h / reg * 100) + ' %' : '—'}</span></div>`).join('')) : '<p class="m-texto-suave">Todavía no hay horas registradas.</p>';
    const secs = porS.length || otras ? tabla(['Sección del programa', 'Estimadas', 'Registradas', 'Diferencia'], porS.map(x => `<div class="aud-ci2-t ${x.e && x.r > x.e ? 'mal' : ''}"><span>${esc(x.t)}</span><span class="n" data-t="Estimadas">${fmt(x.e)}</span><span class="n" data-t="Registradas">${fmt(x.r)}</span><span class="n" data-t="Diferencia">${fmt(r2(x.r - x.e))}</span></div>`).join('') + (otras ? `<div class="aud-ci2-t"><span>Otras actividades</span><span class="n" data-t="Estimadas">—</span><span class="n" data-t="Registradas">${fmt(otras)}</span><span class="n" data-t="Diferencia">—</span></div>` : '')) : '<p class="m-texto-suave">El programa todavía no tiene horas estimadas.</p>';
    const R = L.slice().sort((x, y) => String(y.f).localeCompare(String(x.f)));
    const reg1 = R.length ? `${buscador(R.length, 'Persona, procedimiento o nota')}<div class="aud-ci2-ls">${R.map(x => { const p = procDe(x.proc), puede = ed && (jefe() || x.email === yo); return `<div class="aud-ci2-l" data-ci-row><span><b>${esc(fdl(x.f))} · ${esc(nom(x.email))} · ${fmt(x.h)} h</b><small>${esc(p ? String(p.texto || '').slice(0, 120) : 'Otra actividad')}${x.nota ? ' · ' + esc(x.nota) : ''}</small></span>${puede ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ci-hdel="${esc(x.id)}" title="Quita este registro de horas">Quitar</button>` : '<span></span>'}</div>`; }).join('')}</div>` : '';
    return tabs + `<div class="aud-kpis">${kpi('Estimadas', fmt(base), est ? 'Del programa' : prop ? 'De la propuesta' : 'Sin estimar')}${kpi('Registradas', fmt(reg), L.length === 1 ? 'Un registro' : L.length + ' registros')}${kpi('Diferencia', fmt(dif), base ? (dif > 0 ? 'Sobre lo estimado' : 'Dentro de lo estimado') : '', base && dif > 0 ? 'aud-ce-mal' : 'aud-ce-ok')}</div>
      ${form}<section class="aud-card"><h3>Por persona</h3>${pers}</section>${jefe() ? htmlRend(a, L, nom, tabla) : ''}<section class="aud-card"><h3>Por sección del programa</h3>${secs}</section>${R.length ? `<section class="aud-card"><h3>Registro (${R.length})</h3>${reg1}</section>` : ''}`;
  }
  function htmlRend(a, L, nom, tabla) {
    const CH = Z.ch, PU = [['socio', 'Socio', 'principal'], ['encargado', 'Encargado', 'encargado'], ['auxiliar', 'Auxiliar', 'auxiliar']];
    if (!CH || !PU.some(([k]) => num(CH[k]) > 0)) return `<section class="aud-card"><h3>Rendimiento</h3>${callout('medio', 'Para ver el rendimiento, pon el costo por hora de cada puesto en Configuración › Tarifario › Auditoría.')}</section>`;
    const rol = {}; (a.miembros || []).forEach(m => { rol[String(m.email || '').toLowerCase()] = m.rol; });
    const ps = a.horas && typeof a.horas === 'object' ? a.horas : {}, fil = PU.map(([k, n, r]) => { const gente = {}; L.forEach(x => { if (rol[String(x.email || '').toLowerCase()] === r) gente[x.email] = 1; }); const h = r2(L.filter(x => rol[String(x.email || '').toLowerCase()] === r).reduce((t, x) => t + num(x.h), 0)), p = num(ps[k]); return { k, n, h, p, ch: num(CH[k]), co: r2(h * num(CH[k])), cp: r2(p * num(CH[k])), quien: Object.keys(gente).map(nom) }; });
    const sinP = {}; L.forEach(x => { const r = rol[String(x.email || '').toLowerCase()]; if (!PU.some(z => z[2] === r)) sinP[x.email] = r2((sinP[x.email] || 0) + num(x.h)); });
    const hR = r2(fil.reduce((t, f) => t + f.h, 0)), hP = r2(fil.reduce((t, f) => t + f.p, 0)), co = r2(fil.reduce((t, f) => t + f.co, 0)), cp = r2(fil.reduce((t, f) => t + f.cp, 0)), hon = num(a.honorarios), sin = r2(hon / 1.12), m = r2(sin - co), mp = r2(sin - cp), pct = x => sin > 0 ? fmt(x / sin * 100) + ' %' : '—';
    const filas = fil.map(f => `<div class="aud-ci2-t aud-ci2-t6"><span><b>${esc(f.n)}</b>${f.quien.length ? `<small class="aud-ci2-q">${esc(f.quien.join(', '))}</small>` : ''}</span><span class="n" data-t="Presupuestadas">${f.p ? fmt(f.p) : '—'}</span><span class="n" data-t="Reales">${fmt(f.h)}</span><span class="n" data-t="Diferencia">${f.p ? (f.h - f.p > 0 ? '+' : '') + fmt(r2(f.h - f.p)) : '—'}</span><span class="n" data-t="Costo por hora">${Q(f.ch)}</span><span class="n" data-t="Costo real">${Q(f.co)}</span></div>`).join('')
      + `<div class="aud-ci2-t aud-ci2-t6 aud-ci2-tt"><span><b>Total</b></span><span class="n" data-t="Presupuestadas">${hP ? fmt(hP) : '—'}</span><span class="n" data-t="Reales">${fmt(hR)}</span><span class="n" data-t="Diferencia">${hP ? (hR - hP > 0 ? '+' : '') + fmt(r2(hR - hP)) : '—'}</span><span class="n" data-t="Costo por hora">${hR ? 'Prom. ' + Q(r2(co / hR)) : '—'}</span><span class="n" data-t="Costo real">${Q(co)}</span></div>`;
    const sp = Object.keys(sinP);
    return `<section class="aud-card"><h3>Rendimiento</h3><p class="m-texto-suave">Horas registradas por el costo por hora de cada puesto (Configuración › Tarifario › Auditoría). El puesto sale del rol en el equipo: principal = socio. Solo lo ve Administración.</p>
      <div class="aud-kpis">${kpi('Honorario sin IVA', hon ? Q(sin) : '—', hon ? Q(hon) + ' con IVA' : 'Sin honorario en «Cobro de honorarios»')}${kpi('Costo real', Q(co), fmt(hR) + ' horas' + (hP ? ` · ${hR - hP > 0 ? fmt(r2(hR - hP)) + ' más' : fmt(r2(hP - hR)) + ' menos'} que lo presupuestado` : ''))}${kpi('Margen', hon ? Q(m) : '—', hon ? pct(m) + (hP ? ' · presupuestado ' + pct(mp) : '') : '', hon ? (m < 0 ? 'aud-ce-mal' : 'aud-ce-ok') : '')}</div>
      ${tabla(['Puesto', 'Presupuestadas', 'Reales', 'Diferencia', 'Costo por hora', 'Costo real'], filas).replace('class="aud-ci2-t aud-im-mh"', 'class="aud-ci2-t aud-ci2-t6 aud-im-mh"')}
      ${sp.length ? callout('medio', `${fmt(r2(sp.reduce((t, e) => t + sinP[e], 0)))} horas de ${esc(sp.map(nom).join(', '))} no se cuentan: no tienen rol de socio, encargado o auxiliar en el equipo.`) : ''}${hon && m < 0 ? callout('alto', `El costo de las horas pasa el honorario por ${Q(-m)}.`) : ''}</section>`;
  }
  function htmlCobro(ed) {
    const a = Z.a, K = saldo(a), P = (a.cobro && a.cobro.pagos) || [], C = cob(a), PC = (C && C.pagos) || [], nP = P.length + PC.length, S = Z.S;
    return `<section class="aud-card"><h3>Cobro de honorarios</h3><p class="m-texto-suave">Solo Administración y Desarrollador. Se cobra en Cobros › Servicios: el pago entra a Reportes y a la factura del contador.</p><div class="aud-cn-meta"><label class="erp-campo"><span>Honorarios (IVA incluido)</span><input inputmode="decimal" data-ci-hon value="${K.hon ? esc(fmt(K.hon)) : ''}" placeholder="0.00" ${ed ? '' : 'disabled'}></label></div></section>
      <div class="aud-kpis">${kpi('Honorarios', Q(K.hon), '')}${kpi('Cobrado', Q(K.pag), nP === 1 ? 'Un pago' : nP + ' pagos')}${kpi('Saldo', Q(K.sal), K.sal > 0.004 ? 'Por cobrar' : 'Pagado', K.sal > 0.004 ? 'aud-ce-mal' : 'aud-ce-ok')}</div>
      ${K.sal > 0.004 && S.entrega && S.entrega.pdf ? callout('medio', 'Los informes ya se entregaron y queda saldo por cobrar.') : ''}
      ${ed ? `<section class="aud-card aud-ci2-fc"><h3>Cobrar</h3><p class="m-texto-suave">${!window.MonterrosoServPag ? 'Para cobrar se necesita el permiso de Cobros.' : !C ? 'Leyendo los pagos de Cobros…' : K.sal > 0.004 ? 'El pago se anota en Cobros › Servicios, con quién cobra, la forma de pago y la factura.' : 'Los honorarios ya están pagados.'}</p><div class="aud-ci2-fb">${window.MonterrosoServPag && K.sal > 0.004 && K.hon > 0.004 ? `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-ci-cobrar title="Abre la ventana de Cobros para anotar un pago de estos honorarios">Cobrar</button>` : ''}${window.MonterrosoServPag ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ci-vercob title="Abre Cobros › Servicios con los cobros de este cliente">Ver en Cobros</button>` : ''}</div></section>` : ''}
      ${PC.length ? `<section class="aud-card"><h3>Pagos en Cobros (${PC.length})</h3><div class="aud-ci2-ls">${PC.slice().sort((x, y) => String(y.f).localeCompare(String(x.f))).map(x => `<div class="aud-ci2-l"><span><b>${esc(fdl(x.f))} · ${Q(num(x.monto))}</b><small>${esc(x.doc || 'Sin factura')} · cobró ${esc(x.quien || '')}</small></span><span></span></div>`).join('')}</div></section>` : ''}
      ${P.length ? `<section class="aud-card"><h3>Pagos anotados en AuditOS (${P.length})</h3><div class="aud-ci2-ls">${P.slice().sort((x, y) => String(y.f).localeCompare(String(x.f))).map(x => `<div class="aud-ci2-l"><span><b>${esc(fdl(x.f))} · ${esc(x.tipo || 'Pago')} · ${Q(num(x.monto))}</b><small>${esc(x.doc || 'Sin documento')}${x.nota ? ' · ' + esc(x.nota) : ''} · anotó ${esc(x.por || '')}</small></span>${ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ci-pdel="${esc(x.id)}" title="Quita este pago de la lista de pagos de esta auditoría">Quitar</button>` : '<span></span>'}</div>`).join('')}</div></section>` : ''}`;
  }

  const DOCS = [['dictamen', 'Dictamen del auditor independiente', S => !!(S.op && S.op.pdf)], ['estados', 'Estados financieros auditados y notas', S => !!(S.inf && S.inf.pdf)], ['carta', 'Carta a la gerencia', S => !!(S.hall && S.hall.carta)]];
  function htmlEntrega(S, ed) {
    const a = Z.a, En = S.entrega, lk = cerrada(En), dis = !ed || lk ? 'disabled' : '', K = saldo(a), marc = k => En.docs[k] != null ? !!En.docs[k] : DOCS.find(d => d[0] === k)[2](S);
    const top = `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">06.3 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>Constancia de entrega de informes</h2><p>Lo que se entrega al cliente y quién lo recibe.${En.pdf ? ' Última constancia: ' + esc(fdl(String(En.pdf.en).slice(0, 10))) + '.' : ''}</p></div><div class="aud-heroe-b">${ed ? `<button type="button" class="aud-btn aud-oro" data-ci-epdf title="${En.pdf ? 'Vuelve a armar' : 'Arma'} la constancia de entrega en PDF y la guarda en la carpeta de la auditoría">${En.pdf ? 'Volver a sacar' : 'Sacar'} la constancia (PDF)</button>` : ''}</div></section>`;
    const docs = `<section class="aud-card"><h3>Documentos que se entregan</h3><div class="aud-dc-cks">${DOCS.map(([k, t, f]) => `<label class="erp-ficha-si aud-dc-ck"><input type="checkbox" data-ci-doc="${k}" ${marc(k) ? 'checked' : ''} ${dis}><span>${esc(t)}${f(S) ? '' : ' <small>(todavía sin PDF)</small>'}</span></label>`).join('')}</div><div class="aud-cn-meta">${campo('entrega.otros', En.otros, 'Otros documentos (uno por línea)', { area: 2, ancho: 1, dis })}${campo('entrega.copias', En.copias, 'Número de ejemplares', { dis, ph: '2 originales' })}</div></section>`;
    const rec = `<section class="aud-card"><h3>Entrega</h3><div class="aud-cn-meta">${campo('entrega.fecha', En.fecha || A.hoyISO(), 'Fecha de entrega', { t: 'd', dis })}${campo('entrega.recibe', En.recibe, 'Recibe (nombre)', { dis })}${campo('entrega.cargo', En.cargo, 'Cargo', { dis, ph: 'Representante legal' })}${campo('entrega.entrega', En.entrega || yoNom(), 'Entrega (por la firma)', { dis })}</div>${jefe() && num(a.honorarios) && K.sal > 0.004 ? callout('medio', `Queda saldo por cobrar de ${Q(K.sal)}: el paso «Entrega, firma y cobro» de la ruta se marca cuando esté pagado.`) : ''}</section>`;
    const prev = `<details class="aud-card aud-mas"><summary><b>Vista previa</b><small>Así sale la constancia</small></summary><div class="aud-fn-prev">${htmlConst(true)}</div></details>`;
    return top + docs + rec + prev + firmasH(En, ed, lk, 'entrega');
  }
  function htmlConst(previa) {
    const a = Z.a, S = Z.S, En = S.entrega, marc = k => En.docs[k] != null ? !!En.docs[k] : DOCS.find(d => d[0] === k)[2](S), PH = t => `<span class="aud-fn-ph">[${esc(t)}]</span>`;
    const L = DOCS.filter(([k]) => marc(k)).map(d => d[1]).concat(String(En.otros || '').split('\n').map(x => x.trim()).filter(Boolean));
    return `<div class="m-doc aud-mt-doc aud-ev-carta aud-dc-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>Constancia de entrega de informes</h1><p>${esc(a.entidad)} · auditoría del año ${esc(a.anio)}</p></div></header>
      <p>En la fecha ${esc(fechaLarga(En.fecha || A.hoyISO()))}, Auditores & Consultores MONTERROSO entrega a ${esc(a.entidad)} los siguientes documentos de la auditoría de los estados financieros al 31 de diciembre de ${esc(a.anio)}${String(En.copias || '').trim() ? ', en ' + esc(En.copias) : ''}:</p>
      <ul>${L.map(t => `<li>${esc(t)}</li>`).join('') || `<li>${previa ? PH('marca los documentos que se entregan') : ''}</li>`}</ul>
      <p>Quien recibe declara haberlos recibido completos.</p>
      <div class="aud-mt-dfi aud-cn-dfi"><div><small>Recibe</small><b>${String(En.recibe || '').trim() ? esc(En.recibe) : (previa ? PH('nombre') : '&nbsp;')}</b><small>${esc(En.cargo || 'Representante legal')} · ${esc(a.entidad)}</small></div><div class="aud-con-sello">${window.MonterrosoAuditos.selloImg()}<small>Entrega</small><b>${esc(En.entrega || yoNom())}</b><small>Auditores & Consultores MONTERROSO</small></div></div></div>`;
  }

  function htmlCierre(S, ed) {
    const a = Z.a, Ci = S.cierre, c = a.cierre || {}, inf = c.informe || informeDe(S), lim = c.limite || (inf ? masDias(inf, 60) : ''), d = lim ? diasA(lim) : null, venc = !!(c.limite && d < 0 && !c.reabierta), lk = cerrada(Ci), dis = !E().puedeEditar(a) || lk ? 'disabled' : '';
    const est = !c.limite ? 'Todavía no se fija la fecha del informe para el cierre.' : c.reabierta ? `Reabierta el ${fdl(String(c.reabierta.en).slice(0, 10))} por ${c.reabierta.por}: ${c.reabierta.motivo}` : venc ? `El archivo se cerró el ${fdl(lim)}: la auditoría queda en solo ver.` : d <= 15 ? `El archivo se cierra el ${fdl(lim)}: faltan ${d} días.` : `El archivo se cierra el ${fdl(lim)} (60 días después del informe).`;
    const top = `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">06.4 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>Cierre y archivo final</h2><p>Se completa dentro de los 60 días del informe (NIA 230); al vencer queda en solo ver.</p></div><div class="aud-heroe-b">${a.carpeta ? '<button type="button" class="aud-btn aud-oro" data-ci-abrir title="Abre la carpeta del archivo final de esta auditoría">Abrir la carpeta del archivo final</button>' : ''}</div></section>`;
    const alerta = c.limite && !c.reabierta && d != null && d <= 15;
    const notaC = !c.limite ? (inf ? 'Sin fijar: sería el ' + fdl(lim) : 'Sin fijar') : c.reabierta ? 'Reabierta' : d < 0 ? 'Venció' : d === 0 ? 'Vence hoy' : d === 1 ? 'Falta 1 día' : d <= 15 ? 'Faltan ' + d + ' días' : '60 días después del informe';
    const celda = (l, v, n, cls) => `<div class="aud-ci2-fd${cls ? ' ' + cls : ''}"><span class="aud-eti">${l}</span><b>${v}</b><small>${n}</small></div>`;
    const ctl = jefe() ? `<div class="aud-ci2-fi"><label class="erp-campo"><span>Fecha del informe</span><input type="date" data-ci-inf value="${esc(inf)}"></label><div class="aud-ci2-fb"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ci-fijar title="${c.limite ? 'Cambia la fecha del informe y vuelve a calcular el cierre a 60 días' : 'Fija el cierre del archivo a 60 días de la fecha del informe'}">${c.limite ? 'Cambiar la fecha' : 'Fijar el cierre'}</button>${c.reabierta ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ci-recerrar title="Vuelve a cerrar el archivo: la auditoría queda otra vez en solo ver">Volver a cerrar</button>' : ''}</div></div>` : '<p class="m-texto-suave aud-ci2-fi" title="Solo Administración fija la fecha del informe y reabre la auditoría">Solo Administración fija la fecha y reabre.</p>';
    const linea = venc || c.reabierta ? callout(venc ? 'alto' : '', esc(est)) : '';
    const fecha = `<section class="aud-card aud-ci2-fc"><h3>Fecha del informe y cierre</h3><div class="aud-ci2-fx">${celda('Fecha del informe', inf ? fdl(inf) : '—', c.informe ? 'Fijada' : 'Del dictamen o de hechos posteriores')}${celda('Cierre del archivo', c.limite ? fdl(lim) : '—', esc(notaC), venc || alerta ? 'mal' : c.limite ? 'ok' : '')}${ctl}</div>${linea}
      ${jefe() && venc ? `<div class="aud-cn-meta"><label class="erp-campo aud-cn-ancho"><span>Motivo para reabrir</span><input data-ci-motivo value="${esc(Z.motivo)}" placeholder="Por qué se reabre"></label></div><div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ci-reabrir2 title="Reabre la auditoría con el motivo escrito arriba">Reabrir con este motivo</button></div>` : ''}</section>`;
    const nOk = Z.car ? Z.car.filter(x => x.listo).length : 0;
    const car = Z.car ? `<section class="aud-card"><h3>Expediente completo <small class="aud-ci2-xn">${nOk} de ${Z.car.length} completas</small></h3><div class="aud-ci2-xs">${Z.car.map(x => { const todo = x.falta.map(f => f.t).join(' · '); return `<div class="aud-ci2-xr${x.listo ? ' ok' : ''}"${x.listo ? '' : ` title="${esc('Falta: ' + todo)}"`}><span class="aud-im-ch ${x.listo ? 'ok' : 'mal'}">${x.listo ? 'Completa' : x.falta.length === 1 ? 'Falta 1' : 'Faltan ' + x.falta.length}</span><b>${esc(x.k)} · ${esc(x.t)}</b><small>${x.listo ? '' : esc(todo)}</small>${x.listo ? '<span></span>' : `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="${esc(x.v)}" title="Abre ${esc(x.k)} · ${esc(x.t)} para completar lo que falta">Abrir</button>`}</div>`; }).join('')}</div></section>` : '';
    const lec = `<section class="aud-card"><h3>Lecciones aprendidas y control de calidad</h3><div class="aud-cn-meta">${campo('cierre.lecciones', Ci.lecciones, 'Qué salió bien, qué mejorar para el próximo año', { area: 4, ancho: 1, dis })}${campo('cierre.proximo', Ci.proximo, 'Para la auditoría del próximo año', { area: 3, ancho: 1, dis, ph: 'Áreas de riesgo, documentos que pedir antes, cambios del cliente' })}</div></section>`;
    return top + fecha + car + lec + firmasH(Ci, ed, lk, 'cierre');
  }
  function firmasH(H, ed, lk, k) {
    const yo = yoMail(), dis = !ed || lk ? 'disabled' : '', firmas = FIRMAS.map(([f, t]) => { const z = firmaDe(H, f); return `<div class="aud-mt-fi"><span class="aud-eti">${t}</span>${z ? `<b>${esc(z.nombre)}</b><small>${esc(fdl(String(z.en).slice(0, 10)))}</small>${ed && !z.deAuditOS && z.email === yo && (f === 'autorizo' || !lk) ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ci-quitar="${f}" data-ci-h="${k}" title="Quita tu firma de «${t}»">Quitar mi firma</button>` : ''}` : ed && !lk ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ci-firmar="${f}" data-ci-h="${k}" title="${f === 'autorizo' ? 'Autoriza la hoja; queda cerrada hasta que Administración la reabra' : 'Firma con tu nombre en «' + t + '»'}">Firmar</button>` : '<small>Sin firmar</small>'}</div>`; }).join('');
    return `<section class="aud-card"><div class="aud-cn-meta">${campo(k + '.obs', H.obs, 'Observaciones', { area: 3, ancho: 1, dis })}</div></section><section class="aud-card"><h3>Firmas</h3><div class="aud-mt-fs">${firmas}</div>${lk && jefe() ? `<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ci-reabrir="${k}" title="Reabre la hoja y quita la firma de autorización (queda en el historial)">Reabrir (quita la autorización)</button></div>` : ''}</section>`;
  }

  async function aPdf(html) {
    if (!window.html2canvas) await A.cargarScript('/app/lib/pdf-salida/html2canvas.min.js');
    if (!(window.jspdf && window.jspdf.jsPDF)) await A.cargarScript('/app/lib/pdf-salida/jspdf.umd.min.js');
    const caja = document.createElement('div'); caja.className = 'aud-mt-fuera'; caja.innerHTML = html; document.body.appendChild(caja);
    try { await Promise.all([...caja.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
      const doc = caja.firstElementChild, cv = await window.html2canvas(doc, { scale: 2, backgroundColor: '#ffffff', logging: false }), pdf = new window.jspdf.jsPDF({ unit: 'in', format: 'letter' }), W = 8.5, alto = cv.height * W / cv.width;
      pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, W, Math.min(alto, 11)); return pdf.output('blob'); }
    finally { caja.remove(); }
  }
  const corto = a => { const cl = A.cliDe(a.cliente_id), s = (cl && (cl.nombre_simplificado || A.nombreCli(cl))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); return (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); };
  async function guardarPdf(cn) {
    const a = Z.a, En = Z.S.entrega; if (!a.carpeta && !A.DEMO) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    try { const d = new Date(), nombre = `Constancia de entrega ${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.pdf`;
      const file = new File([await aPdf(htmlConst(false))], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return; }
      const sub = a.carpeta.v === 2 ? D63 : 'Informe final', r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
      En.pdf = Object.assign({}, r, { en: new Date().toISOString(), por: A.iniciales() }); if (!En.fecha) En.fecha = A.hoyISO();
      if (await enCola()) { A.aviso('Guardado en ' + sub.split('/').pop() + ': ' + r.nombre, 8000); quieto(cn, () => dibujar(cn)); }
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
  }
  function poner(S, ruta, v) { const p = ruta.split('.'); let o = S; for (let i = 0; i < p.length - 1; i++) { if (o[p[i]] == null) o[p[i]] = {}; o = o[p[i]]; } o[p[p.length - 1]] = v; }
  const val = (raiz, attr, k) => { const e = raiz.querySelector(`[data-ci-${attr}="${k}"]`); return e ? e.value : ''; };
  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-ci2'), redib = () => quieto(cn, () => dibujar(cn)), S = Z.S, ahora = () => new Date().toISOString();
    if (cn._svListo) window.removeEventListener('monterroso-servicios-listo', cn._svListo);
    cn._svListo = () => { if (cn.isConnected && cn.querySelector('.aud-ci2') && Z.tab === 'cobro') redib(); };
    window.addEventListener('monterroso-servicios-listo', cn._svListo);
    raiz.addEventListener('input', ev => { const t = ev.target, d = t.dataset;
      if (d.ciF !== undefined) { poner(S, d.ciF, t.value); despues(); return; }
      if ('ciMotivo' in d) { Z.motivo = t.value; return; }
      if (d.ciQ !== undefined) { const q = nrm(t.value.trim()), R = [...raiz.querySelectorAll('[data-ci-row]')]; let n = 0; R.forEach(r => { const ok = !q || nrm(r.textContent).includes(q); r.hidden = !ok; if (ok) n++; }); const c = raiz.querySelector('[data-ci-cnt]'); if (c) c.textContent = q ? n + ' de ' + R.length : ''; } });
    raiz.addEventListener('change', async ev => { const t = ev.target, d = t.dataset;
      if (d.ciDoc) { S.entrega.docs[d.ciDoc] = t.checked; if (await enCola()) redib(); return; }
      if ('ciHon' in d) { const v = r2(num(t.value)); if (v === r2(num(Z.a.honorarios))) return; if (await guardarA({ honorarios: v || null })) { A.aviso('Honorarios guardados.'); redib(); } return; }
      if (d.ciF !== undefined) { clearTimeout(Z.tm); if (await enCola() && (t.type === 'date' || Z.vista === 'aud-entrega')) redib(); } });
    raiz.addEventListener('click', async ev => {
      const b = ev.target.closest('button'); if (!b || !raiz.contains(b)) return; const ds = b.dataset;
      if (ds.ciTab) { Z.tab = ds.ciTab; redib(); return; }
      if ('ciHadd' in ds) { const h = r2(num(val(raiz, 'n', 'h'))); if (!(h > 0)) { A.aviso('Escribe las horas.'); return; } b.disabled = true; S.horas.log.push({ id: 'hh' + Date.now().toString(36), f: val(raiz, 'n', 'f') || A.hoyISO(), email: (jefe() && val(raiz, 'n', 'email')) || yoMail(), h, proc: val(raiz, 'n', 'proc'), nota: val(raiz, 'n', 'nota').trim(), por: yoNom(), en: ahora() }); if (await enCola()) { A.aviso('Horas registradas.'); redib(); } else if (b.isConnected) b.disabled = false; return; }
      if (ds.ciHdel) { const i = S.horas.log.findIndex(x => x.id === ds.ciHdel); if (i >= 0) { S.horas.log.splice(i, 1); if (await enCola()) redib(); } return; }
      if ('ciCobrar' in ds) { window.dispatchEvent(new CustomEvent('monterroso-cobrar-servicio', { detail: { aud: Z.a.id } })); return; }
      if ('ciVercob' in ds) { window.dispatchEvent(new CustomEvent('monterroso-ver-servicio', { detail: { aud: Z.a.id } })); return; }
      if ('ciPadd' in ds) { const m = r2(num(val(raiz, 'p', 'monto'))); if (!(m > 0)) { A.aviso('Escribe el monto del pago.'); return; } b.disabled = true; const pagos = ((Z.a.cobro && Z.a.cobro.pagos) || []).concat([{ id: 'pg' + Date.now().toString(36), f: val(raiz, 'p', 'f') || A.hoyISO(), monto: m, doc: val(raiz, 'p', 'doc').trim(), tipo: val(raiz, 'p', 'tipo'), nota: val(raiz, 'p', 'nota').trim(), por: yoNom(), en: ahora() }]); if (await guardarA({ cobro: Object.assign({}, Z.a.cobro, { pagos }) })) { A.aviso('Pago anotado.'); redib(); } else if (b.isConnected) b.disabled = false; return; }
      if (ds.ciPdel) { const pagos = ((Z.a.cobro && Z.a.cobro.pagos) || []).filter(x => x.id !== ds.ciPdel); A.confirmar('¿Quitar el pago?', 'Se quita de la lista de pagos de esta auditoría.', 'Quitar', async () => { if (await guardarA({ cobro: Object.assign({}, Z.a.cobro, { pagos }) })) redib(); }); return; }
      if ('ciEpdf' in ds) { b.disabled = true; await guardarPdf(cn); if (b.isConnected) b.disabled = false; return; }
      if ('ciAbrir' in ds) { try { await A.abrirCarpetaRel(Z.a.carpeta.anio, Z.a.carpeta.carpeta, [Z.a.carpeta.rel, Z.a.carpeta.v === 2 ? D64 : ''].filter(Boolean).join('/')); } catch (x) { A.aviso('No se pudo abrir la carpeta: ' + x.message, 8000); } return; }
      if ('ciFijar' in ds) { const inf = val(raiz, 'inf', '') || (raiz.querySelector('[data-ci-inf]') || {}).value; if (!/^\d{4}-\d{2}-\d{2}$/.test(String(inf || ''))) { A.aviso('Escribe la fecha del informe.'); return; } const c = Object.assign({}, Z.a.cierre, { informe: inf, limite: masDias(inf, 60), por: yoNom(), en: ahora() }); if (await guardarA({ cierre: c })) { A.aviso('Cierre fijado para el ' + fdl(c.limite) + '.'); redib(); } return; }
      if ('ciReabrir2' in ds) { const m = String(Z.motivo || '').trim(); if (!m) { A.aviso('Escribe el motivo para reabrir.'); return; } const c = Object.assign({}, Z.a.cierre, { reabierta: { motivo: m, por: yoNom(), en: ahora() } }); if (await guardarA({ cierre: c })) { Z.motivo = ''; A.aviso('Auditoría reabierta.'); redib(); } return; }
      if ('ciRecerrar' in ds) { const c = Object.assign({}, Z.a.cierre); c.antes = (c.antes || []).concat([c.reabierta]).slice(-10); delete c.reabierta; if (await guardarA({ cierre: c })) { A.aviso('El archivo quedó cerrado otra vez.'); redib(); } return; }
      if (ds.ciFirmar) { const H = S[ds.ciH], f = ds.ciFirmar, go = async () => { H.firmas[f] = { nombre: yoNom(), email: yoMail(), en: ahora() }; if (await enCola()) { A.aviso(f === 'autorizo' ? 'Autorizada: queda cerrada.' : 'Firmado.'); redib(); } }; if (f === 'autorizo') A.confirmar('¿Autorizar la hoja?', 'Queda cerrada hasta que Administración la reabra.', 'Autorizar', go); else go(); return; }
      if (ds.ciQuitar) { delete S[ds.ciH].firmas[ds.ciQuitar]; if (await enCola()) redib(); return; }
      if (ds.ciReabrir) { const H = S[ds.ciReabrir]; A.confirmar('¿Reabrir la hoja?', 'Se quita la firma de autorización. Queda en el historial.', 'Reabrir', async () => { delete H.firmas.autorizo; if (await enCola()) redib(); }); }
    });
  }
  function iniciar(api) { A = api; }
  return { iniciar, pintar, entOK, archOK, leccOK, _Z: Z };
})();
