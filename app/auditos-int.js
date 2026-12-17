window.MonterrosoAudInt = (() => {
  let A = null, PERS = null, RUTA = null;
  const Z = { a: null, S: null, base: undefined, tm: null, cola: null, f: 'todas', q: '', tabP: 'mes' };
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const MCORTO = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const FORMAS = [['completa', 'Interna completa', 'Todas las áreas del universo, plan anual, comité e informe anual.'], ['parcial', 'Interna parcial', 'Solo las áreas que el cliente escogió.'], ['inspecciones', 'Inspecciones', 'Visitas cortas y recurrentes con checklist y acta; el plan reparte las áreas en las visitas.'], ['evento', 'Por evento', 'Una revisión especial (fraude, faltante, investigación); el universo sirve para ubicar el caso.']];
  const TIPOS = [['area', 'Área'], ['proceso', 'Proceso'], ['sucursal', 'Sucursal'], ['sistema', 'Sistema'], ['proyecto', 'Proyecto']];
  const IMP = ['', 'Muy bajo: casi no afecta', 'Bajo: afecta poco y se corrige rápido', 'Moderado: afecta resultados o a un área', 'Alto: afecta a la empresa, multas o pérdidas importantes', 'Muy alto: pone en riesgo la empresa o su permiso para operar'];
  const PROB = ['', 'Rara: casi nunca pasa', 'Poco probable: ha pasado alguna vez', 'Posible: puede pasar este año', 'Probable: pasa con frecuencia', 'Casi segura: ya está pasando'];
  const HORAS = { Alto: 24, Medio: 16, Bajo: 8 };
  const BASE = [
    ['gob', 'Gobierno corporativo y cumplimiento', 'proceso', 'Actas, órganos de gobierno, políticas y su cumplimiento.', 4, 2],
    ['teso', 'Tesorería: caja y bancos', 'proceso', 'Cobros, depósitos, pagos, conciliaciones y firmas autorizadas.', 4, 3],
    ['ventas', 'Ventas y facturación (FEL)', 'proceso', 'Precios, descuentos, notas de crédito, anulaciones y facturación.', 4, 3],
    ['compras', 'Compras y proveedores', 'proceso', 'Requisición, cotización, autorización, recepción y pago.', 3, 3],
    ['nomina', 'Nómina y recursos humanos', 'proceso', 'Altas y bajas, asistencia, horas extra, planilla, IGSS y prestaciones.', 3, 3],
    ['fiscal', 'Impuestos y obligaciones (SAT, IGSS, municipio)', 'proceso', 'Declaraciones, retenciones, libros, IGSS y pagos al día.', 4, 2],
    ['legal', 'Permisos, licencias y contratos', 'proceso', 'Patente, licencias por giro, contratos y su vigencia.', 3, 3],
    ['ti', 'Tecnología de información', 'sistema', 'Accesos, respaldos, usuarios, sistema contable y FEL.', 3, 3],
    ['fraude', 'Prevención de fraude', 'proceso', 'Señales de alerta, denuncias, segregación de funciones.', 4, 2],
  ];
  const RASGO = {
    inventarios: [['inv', 'Inventarios', 'proceso', 'Ingresos, salidas, conteos, mermas y valuación.', 4, 3]],
    activos: [['act', 'Activos fijos', 'proceso', 'Altas, bajas, resguardo, depreciación y seguros.', 3, 2]],
    prestamos: [['fin', 'Financiamiento y préstamos', 'proceso', 'Contratos, pagos, garantías y covenants.', 3, 2]],
    relacionadas: [['rel', 'Partes relacionadas', 'proceso', 'Operaciones con socios y empresas del grupo.', 4, 3]],
    donaciones: [['don', 'Donaciones y fondos recibidos', 'proceso', 'Recepción, uso según su fin y rendición de cuentas.', 4, 3]],
    sucursales: [['suc', 'Sucursales', 'sucursal', 'Cada sucursal: caja, inventario, personal y permisos.', 4, 3]],
  };
  const AJUSTE = { efectivo: [['teso', 0, 1, 'cobra en efectivo']], nomina: [['nomina', 1, 0, 'nómina numerosa']], ti: [['ti', 1, 0, 'sistemas propios']], regulacion: [['legal', 1, 1, 'regulación sanitaria o sectorial']], fel: [['ventas', 0, 0, 'factura con FEL']], cxc: [['ventas', 0, 1, 'vende a crédito']], compras: [['compras', 1, 0, 'compras relevantes']], importaciones: [['fiscal', 0, 1, 'importaciones']] };

  const nivel = x => { const s = (+x.imp || 0) * (+x.prob || 0); return !s ? '' : s >= 15 ? 'Alto' : s >= 8 ? 'Medio' : 'Bajo'; };
  const chipN = x => { const n = nivel(x); return n ? `<span class="aud-chip ${n === 'Alto' ? 'mal' : n === 'Medio' ? 'medio' : 'ok'}" title="Impacto ${x.imp} × probabilidad ${x.prob} = ${x.imp * x.prob}">${n} · ${x.imp}×${x.prob}</span>` : '<span class="aud-chip">Sin calificar</span>'; };
  const bt = (txt, data, title, cls, extra) => `<button type="button" class="m-btn ${cls || 'm-btn-secundario'} m-btn-sm" ${data} title="${esc(title)}" ${extra || ''}>${txt}</button>`;
  const lapiz = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop; fn(); se.scrollTop = y; };
  const ed = () => !!(Z.a && E().puedeEditar(Z.a));
  const nid = () => 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const mesTx = m => { const x = /^(\d{4})-(\d{2})/.exec(String(m || '')); return x ? `${MCORTO[+x[2] - 1]} ${x[1]}` : ''; };

  async function datos() {
    if (!PERS) PERS = await fetch('/app/auditos-datos/pers.json').then(r => r.json());
    if (!RUTA) RUTA = await fetch('/app/auditos-datos/ruta.json').then(r => r.json());
  }
  const anioDe = (S, a) => +(I(S).anio || I(S).plan.anio || a.anio) || new Date().getFullYear();
  const I = S => { const x = S.int = S.int || {}; x.u = Array.isArray(x.u) ? x.u : []; x.plan = x.plan || {}; x.plan.it = x.plan.it || {}; x.forma = x.forma || 'completa'; return x; };
  const vivos = S => I(S).u.filter(x => !x.q);
  const acota = S => { const X = I(S); return X.acota == null ? X.forma === 'parcial' : !!X.acota; };
  const enAlc = (S, x) => !acota(S) || !!x.alc;

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (!Z.a || Z.a.id !== a.id) { Z.f = 'todas'; Z.q = ''; }
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} }; I(Z.S);
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { clearTimeout(Z.tm); Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };

  function sugeridos(a) {
    const rs = new Set(a.rasgos || []), sec = a.sector || '', out = new Map();
    const pon = (k, n, t, d, imp, prob, por) => { if (!out.has(k)) out.set(k, { k, n, t, d, imp, prob, por: [por] }); };
    BASE.forEach(b => pon(b[0], b[1], b[2], b[3], b[4], b[5], 'aplica a toda empresa'));
    Object.entries(RASGO).forEach(([r, l]) => { if (rs.has(r)) l.forEach(b => pon(b[0], b[1], b[2], b[3], b[4], b[5], (RUTA.GU_RASGOS.find(x => x[0] === r) || [, r])[1].toLowerCase())); });
    const sn = (RUTA.GU_SECT.find(x => x[0] === sec) || [, ''])[1];
    ((PERS.giro || {})[sec] || []).forEach(k => { const ar = PERS.areas[k]; if (ar) pon('p:' + k, ar.n, 'area', ar.d || '', 3, 3, 'giro: ' + sn.replace(/\s*\(.*\)\s*$/, '').toLowerCase()); });
    Object.entries(AJUSTE).forEach(([r, l]) => { if (!rs.has(r)) return; l.forEach(([k, di, dp, por]) => { const o = out.get(k); if (!o) return; o.imp = Math.min(5, o.imp + di); o.prob = Math.min(5, o.prob + dp); o.por.push(por); }); });
    return [...out.values()];
  }
  function agregarSug(S, a) {
    const U = I(S).u, ya = new Set(U.map(x => x.k).filter(Boolean)); let n = 0;
    sugeridos(a).forEach(s => { if (ya.has(s.k)) return; U.push({ id: nid(), k: s.k, n: s.n, t: s.t, d: s.d, imp: s.imp, prob: s.prob, sug: { imp: s.imp, prob: s.prob, por: s.por.join(', ') }, alc: true, ult: '', resp: '', nota: '' }); n++; });
    return n;
  }

  function veces(x, anio) {
    const n = nivel(x); if (n === 'Alto') return 2; if (n === 'Medio') return 1; if (n !== 'Bajo') return 0;
    const m = /^(\d{4})/.exec(x.ult || ''); return m && +anio - +m[1] < 2 ? 0 : 1;
  }
  function armarPlan(S, a, todo) {
    const P = I(S).plan, anio = anioDe(S, a), carga = Array(12).fill(0);
    const L = vivos(S).filter(x => enAlc(S, x)).sort((p, q) => (q.imp * q.prob) - (p.imp * p.prob)), G = P.guard = P.guard || {};
    L.forEach(x => { if (G[x.id] && !P.it[x.id]) P.it[x.id] = G[x.id]; delete G[x.id]; });
    if (!todo) L.forEach(x => { const it = P.it[x.id]; if (it && it.mano) (it.m || []).forEach(m => { carga[m - 1] += +it.h || 0; }); });
    const hueco = (de, a2) => { let b = de; for (let m = de; m <= a2; m++) if (carga[m - 1] < carga[b - 1]) b = m; return b; };
    L.forEach(x => {
      const it = P.it[x.id]; if (!todo && it && it.mano) return;
      const v = veces(x, anio), h = HORAS[nivel(x)] || 8, m = v === 2 ? [hueco(1, 6), hueco(7, 12)] : v === 1 ? [hueco(1, 12)] : [];
      m.forEach(k => { carga[k - 1] += h; }); P.it[x.id] = { m, h: m.length ? h : 0, mano: false };
    });
    Object.keys(P.it).forEach(id => { if (L.find(x => x.id === id)) return; if (P.it[id].mano && vivos(S).some(x => x.id === id)) G[id] = P.it[id]; delete P.it[id]; });
    P.anio = anio; P.armado = new Date().toISOString(); P.por = A.iniciales();
  }

  const heroe = (eti, h2, p, extra) => `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">${eti}</span><h2>${h2}</h2><p>${p}</p></div>${extra ? `<div class="aud-heroe-b">${extra}</div>` : ''}</section>`;
  const sinAud = T => A.encabezado('AuditOS', T) + `<div class="aud-app">${heroe('M ONE Assurance', 'Abre una auditoría', 'Escoge en «Mis auditorías» la de M ONE Assurance (auditoría interna) que vas a trabajar.', '<button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre la lista de tus auditorías">Ir a Mis auditorías</button>')}</div>`;
  const noInt = T => A.encabezado('AuditOS', T) + `<div class="aud-app">${heroe('M ONE Assurance', 'Esta auditoría es externa', 'El universo y el plan anual son de M ONE Assurance, la auditoría interna. Para usarlos, crea en «Mis auditorías» una auditoría con enfoque «M ONE Assurance (auditoría interna)».', '<button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre la lista de tus auditorías">Ir a Mis auditorías</button>')}</div>`;

  async function pintar(cn, id) {
    const T = id === 'aud-planint' ? 'Plan anual' : 'Universo de auditoría';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); await datos(); if (a && a.enfoque === 'interna') await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = sinAud(T); return; }
    if (a.enfoque !== 'interna') { cn.innerHTML = noInt(T); return; }
    Z.vista = id; dibujar(cn);
  }
  function dibujar(cn) { if (Z.vista === 'aud-planint') dibPlan(cn); else dibUni(cn); paso(cn, Z.vista === 'aud-planint' ? 'aud-planint' : 'aud-universo', Z.S, Z.a); }

  function htmlForma(S) {
    const F = FORMAS.find(x => x[0] === I(S).forma) || FORMAS[0], V = vivos(S), d = V.filter(x => enAlc(S, x)).length, f = V.length - d;
    return `<section class="aud-card aud-in-forma"><p title="${esc(F[2])}"><span>Forma del servicio</span> <b>${esc(F[1])}</b>${acota(S) && V.length ? ` <small>${d} ${d === 1 ? 'área' : 'áreas'} en el alcance${f ? ` · ${f} fuera` : ''}</small>` : ''}</p>${ed() ? bt('Cambiar', 'data-in-cforma', 'Cambia la forma del servicio y, si quieres, adapta el universo') : ''}</section>`;
  }

  const VISITA = new Set(['teso', 'inv', 'act', 'suc', 'legal', 'nomina']);
  const unas = (n, a, b) => `${n} ${n === 1 ? a : b}`;
  const nombres = l => l.length ? l.slice(0, 8).map(x => esc(x.n)).join(', ') + (l.length > 8 ? ` y ${l.length - 8} más` : '') : 'ninguna';
  function marcaIni(S, f) {
    const mismo = I(S).forma === f && acota(S);
    return new Set(vivos(S).filter(x => f === 'parcial' || mismo ? !!x.alc : f === 'inspecciones' ? VISITA.has(x.k) || x.t === 'sucursal' : f === 'evento' ? x.k === 'fraude' : true).map(x => x.id));
  }
  function hojaForma(cn) {
    const S = Z.S, X = I(S), V = vivos(S).slice().sort((p, q) => q.imp * q.prob - p.imp * p.prob), hayPlan = Object.keys(X.plan.it).length > 0, ap = X.plan.aprob, marcas = {};
    const faltan = X.u.length ? sugeridos(Z.a).filter(s => !X.u.some(x => x.k === s.k)) : [];
    const VS = ((X.vis || {}).v || []).filter(v => v.estado !== 'cancelada'), HS = (X.hal || []).filter(h => !h.q);
    const hoja = A.abrirHoja('Forma del servicio', `<form class="erp-hoja-cuerpo aud-in-cf" data-in-cf novalidate>
      <div class="aud-in-ops" role="radiogroup" aria-label="Forma del servicio">${FORMAS.map(([k, n, d]) => `<label class="aud-in-op"><input type="radio" name="forma" value="${k}" ${X.forma === k ? 'checked' : ''}><span><b>${esc(n)}</b><small>${esc(d)}</small></span>${X.forma === k ? '<span class="aud-chip">Actual</span>' : ''}</label>`).join('')}</div>
      <div class="aud-in-prev" data-cf-prev></div></form>`,
      '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cf-dejar title="Cambia solo la forma del servicio; las áreas y el plan siguen como están">Dejar el universo como está</button><button type="button" class="m-btn m-btn-primario m-btn-sm" data-cf-ok title="Cambia la forma y guarda las áreas que quedan en el alcance">Adaptar el universo</button>');
    const fm = hoja.querySelector('[data-in-cf]'), prev = hoja.querySelector('[data-cf-prev]'), bD = hoja.querySelector('[data-cf-dejar]'), bO = hoja.querySelector('[data-cf-ok]'), bC = hoja.querySelector('.erp-hoja-pie [data-cerrar]');
    if (bC) { bC.textContent = 'Cancelar'; bC.title = 'Cierra sin cambiar nada'; }
    const cual = () => fm.forma.value, sel = () => marcas[cual()] || (marcas[cual()] = marcaIni(S, cual()));
    const tiene = x => [VS.filter(v => (v.areas || []).includes(x.id)).length, HS.filter(h => h.aid === x.id).length];
    function cuenta() {
      const f = cual(), M = sel(), box = prev.querySelector('[data-cf-res]'), n = prev.querySelector('[data-cf-n]'), to = prev.querySelector('[data-cf-todas]'), vis = [...prev.querySelectorAll('[data-cf-a]')].filter(c => !c.closest('label').hidden);
      const den = x => f === 'completa' || M.has(x.id), ent = V.filter(x => den(x) && !enAlc(S, x)), sal = V.filter(x => !den(x) && enAlc(S, x)), su = prev.querySelector('[data-cf-sug]'), ms = su && su.checked ? faltan : [];
      if (n) n.textContent = `${M.size} en el alcance · ${V.length - M.size} fuera`;
      if (to) { const k = vis.filter(c => c.checked).length; to.checked = !!vis.length && k === vis.length; to.indeterminate = k > 0 && k < vis.length; }
      if (box) box.innerHTML = `<p><b>Entran:</b> ${nombres(ent.concat(ms))}</p><p><b>Salen:</b> ${nombres(sal)}</p>`;
    }
    function dib() {
      const f = cual(), igual = f === X.forma, nada = !V.length, ya = igual && f === 'completa' && !acota(S) && !faltan.length;
      bD.hidden = igual || nada; bO.textContent = nada ? 'Cambiar la forma' : 'Adaptar el universo'; bO.disabled = ya || (igual && nada);
      const plan = hayPlan && !nada ? `<label class="aud-in-chk aud-in-cplan"><input type="checkbox" name="plan" ${ap ? '' : 'checked'}><span><b>Actualizar también el plan anual</b><small>Lo que cambiaste a mano se conserva. Las áreas que salen dejan de tener meses; si regresan, vuelven con lo que les habías puesto a mano.</small>${ap ? `<small class="aud-in-cap">El plan se aprobó el ${fdl(ap.f)}. Si lo actualizas, la aprobación se queda con esa fecha: revisa si toca aprobarlo otra vez.</small>` : ''}</span></label>` : '';
      const pie = `<div class="aud-in-camb" data-cf-res aria-live="polite"></div><p class="m-texto-suave">No se borra nada: las áreas que quedan fuera siguen en el universo con su riesgo, sus visitas, sus hallazgos y sus papeles.</p>`;
      if (nada) prev.innerHTML = '<p class="m-texto-suave">Todavía no hay áreas en el universo: solo cambia la forma del servicio.</p>';
      else if (ya) prev.innerHTML = '<p class="m-texto-suave">Así está hoy. Escoge otra forma para ver qué cambia.</p>';
      else if (f === 'completa') prev.innerHTML = `<h3>Qué cambia en el universo</h3><p>${V.length === 1 ? 'La única área del universo queda' : `Las ${V.length} áreas del universo quedan`} en el alcance.</p>${faltan.length ? `<label class="aud-in-chk"><input type="checkbox" data-cf-sug checked><span><b>Agregar también ${unas(faltan.length, 'sugerida que falta', 'sugeridas que faltan')}</b><small>Por el giro y los rasgos, con su riesgo sugerido. Las que quitaste no regresan.</small></span></label>` : ''}${plan}${pie}`;
      else prev.innerHTML = `<h3>${f === 'evento' ? 'Dónde ocurrió el caso' : f === 'inspecciones' ? 'Qué áreas se visitan' : 'Qué áreas escogió el cliente'}</h3>${plan}
        <div class="aud-in-cbar"><label class="aud-in-chk"><input type="checkbox" data-cf-todas><span>Marcar todas</span></label><small data-cf-n aria-live="polite"></small></div>
        ${V.length > 12 ? '<label class="erp-buscar-local"><span class="sr-only">Buscar un área</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input type="search" data-cf-q placeholder="Buscar un área" autocomplete="off"></label>' : ''}
        <div class="aud-in-cl">${V.map(x => { const [v, h] = tiene(x); return `<label class="aud-in-ca" data-n="${esc(nrm(x.n))}"><input type="checkbox" data-cf-a="${x.id}" ${sel().has(x.id) ? 'checked' : ''}><span><b>${esc(x.n)}</b><small>${[(TIPOS.find(t => t[0] === x.t) || TIPOS[0])[1], x.sug ? '' : 'Agregada a mano', v ? unas(v, 'visita', 'visitas') : '', h ? unas(h, 'hallazgo', 'hallazgos') : ''].filter(Boolean).join(' · ')}</small></span>${chipN(x)}</label>`; }).join('')}</div>
        <p class="m-texto-suave" data-cf-sin hidden>Ningún área con ese nombre.</p>${pie}`;
      cuenta();
    }
    fm.addEventListener('submit', e => e.preventDefault());
    fm.addEventListener('change', e => {
      const c = e.target;
      if (c.name === 'forma') { dib(); return; }
      if (c.dataset.cfA) { if (c.checked) sel().add(c.dataset.cfA); else sel().delete(c.dataset.cfA); }
      if ('cfTodas' in c.dataset) prev.querySelectorAll('[data-cf-a]').forEach(k => { if (k.closest('label').hidden) return; k.checked = c.checked; if (c.checked) sel().add(k.dataset.cfA); else sel().delete(k.dataset.cfA); });
      cuenta();
    });
    fm.addEventListener('input', e => { if (!('cfQ' in e.target.dataset)) return; const q = nrm(e.target.value); let n = 0; prev.querySelectorAll('.aud-in-ca').forEach(r => { r.hidden = !!q && !r.dataset.n.includes(q); if (!r.hidden) n++; }); prev.querySelector('[data-cf-sin]').hidden = n > 0; cuenta(); });
    const guarda = async (fn, txt) => {
      if (bO.disabled && bD.disabled) return; const foto = JSON.stringify(X), antes = [bD.disabled, bO.disabled]; bD.disabled = bO.disabled = true; fn();
      if (await enCola()) { hoja.remove(); A.aviso(txt(), 7000); quieto(cn, () => dibujar(cn)); } else { S.int = JSON.parse(foto); hoja.remove(); quieto(cn, () => dibujar(cn)); }
    };
    const nom = f => (FORMAS.find(x => x[0] === f) || FORMAS[0])[1];
    bD.addEventListener('click', () => { const f = cual(); guarda(() => { const era = acota(S); if (f === 'parcial' && !era) vivos(S).forEach(x => { x.alc = true; }); X.forma = f; X.acota = f === 'parcial' || era; }, () => `Forma del servicio: ${nom(f)}. El universo y el plan quedaron como estaban.`); });
    bO.addEventListener('click', () => {
      const f = cual(), M = sel(), su = prev.querySelector('[data-cf-sug]'), conP = !!(fm.plan && fm.plan.checked);
      if (V.length && f !== 'completa' && !M.size) { A.aviso('Marca al menos un área.', 4000); return; }
      guarda(() => {
        if (f === 'completa') { X.forma = f; X.acota = false; if (su && su.checked) agregarSug(S, Z.a); }
        else { vivos(S).forEach(x => { x.alc = M.has(x.id); }); X.forma = f; X.acota = V.length > 0 || f === 'parcial'; }
        if (conP) armarPlan(S, Z.a, false);
      }, () => !V.length ? `Forma del servicio: ${nom(f)}.` : `Forma del servicio: ${nom(f)}. ${unas(vivos(S).filter(x => enAlc(S, x)).length, 'área queda', 'áreas quedan')} en el alcance${conP ? ' y el plan se actualizó' : hayPlan ? '; el plan quedó como estaba' : ''}.`);
    });
    dib(); const r = fm.querySelector('[name="forma"]:checked'); if (r) r.focus({ preventScroll: true });
  }

  function dibUni(cn) {
    const a = Z.a, S = Z.S, X = I(S), V = vivos(S), Q = X.u.filter(x => x.q), e2 = ed();
    const cnt = { Alto: 0, Medio: 0, Bajo: 0, '': 0 }; V.forEach(x => { cnt[nivel(x)]++; });
    const alc = V.filter(x => enAlc(S, x)).length, sn = (RUTA.GU_SECT.find(x => x[0] === a.sector) || [, ''])[1];
    const faltan = sugeridos(a).filter(s => !X.u.find(x => x.k === s.k)).length;
    const vacio = !X.u.length;
    const cab = heroe(`M ONE Assurance · ${esc(a.entidad)} ${a.inicio ? 'desde ' + esc(E().txtMes(a.inicio)) : esc(a.anio)}`, 'Universo de auditoría', `Todo lo que se puede auditar en la empresa: áreas, procesos, sucursales y sistemas, cada uno con su riesgo (impacto × probabilidad, del 1 al 5). ${sn ? 'Se sugiere por su giro (' + esc(sn) + ') y sus rasgos.' : 'Para que sugiera por giro, escoge el giro de la auditoría en «Mis auditorías».'}`,
      vacio ? bt('Armar el universo sugerido', 'data-in-armar', 'Agrega las áreas y procesos que se sugieren por el giro y los rasgos, ya calificados; luego los ajustas', 'm-btn-primario', e2 ? '' : 'disabled') : bt('Ir al plan anual', 'data-aud-ir="aud-planint"', 'Abre el plan anual armado con este universo', 'm-btn-primario'));
    const kp = (l, v, s) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b>${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
    const kpis = vacio ? '' : `<div class="aud-kpis">${kp('En el universo', V.length, Q.length ? `${Q.length} ${Q.length === 1 ? 'quitada' : 'quitadas'}` : 'áreas y procesos')}${kp('Riesgo alto', cnt.Alto, 'Se revisan 2 veces al año')}${kp('Riesgo medio', cnt.Medio, 'Una vez al año')}${kp('Riesgo bajo', cnt.Bajo, cnt[''] ? cnt[''] + ' sin calificar' : 'Cada 2 años')}</div>`;
    const F = { todas: ['Todas', V], Alto: ['Alto', V.filter(x => nivel(x) === 'Alto')], Medio: ['Medio', V.filter(x => nivel(x) === 'Medio')], Bajo: ['Bajo', V.filter(x => nivel(x) === 'Bajo')] };
    if (acota(S)) F.fuera = ['Fuera del alcance', V.filter(x => !x.alc)];
    if (Q.length) F.q = ['Quitadas', Q];
    if (!F[Z.f]) Z.f = 'todas';
    const lista = vacio ? '' : `<section class="aud-card"><div class="aud-in-lcab"><h3>Áreas y procesos</h3><div class="aud-in-acc">${faltan && e2 ? bt(`Sugerir lo que falta (${faltan})`, 'data-in-armar', 'Agrega solo las sugeridas que todavía no están; no regresa las quitadas') : ''}${bt('＋ Agregar', 'data-in-nuevo', 'Agrega un área, proceso, sucursal o sistema', '', e2 ? '' : 'disabled')}</div></div>
      <div class="erp-chips" role="group" aria-label="Filtro">${Object.entries(F).map(([k, [n, l]]) => `<button type="button" class="m-chip" data-in-f="${k}" aria-pressed="${Z.f === k}" title="Muestra ${esc(n.toLowerCase())}">${esc(n)} · ${l.length}</button>`).join('')}</div>
      ${X.u.length > 12 ? `<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar en el universo</span><input type="search" data-in-q placeholder="Nombre, responsable o motivo" autocomplete="off" value="${esc(Z.q)}"></label></div>` : ''}
      <div class="aud-in-lista" data-in-lista>${htmlLista(F[Z.f][1])}</div></section>`;
    cn.innerHTML = A.encabezado('AuditOS', 'Universo de auditoría') + `<div class="aud-app aud-in">${cab}${htmlForma(S)}${kpis}${lista}${vacio ? `<section class="aud-card"><p class="m-texto-suave">Todavía no hay nada en el universo. «Armar el universo sugerido» agrega ${sugeridos(a).length} áreas y procesos ya calificados; luego quitas lo que no aplica, ajustas el riesgo con el lápiz o agregas lo propio.</p>${bt('＋ Agregar a mano', 'data-in-nuevo', 'Agrega un área, proceso, sucursal o sistema', '', e2 ? '' : 'disabled')}</section>` : ''}${e2 ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
  }
  function htmlLista(L) {
    const S = Z.S, q = nrm(Z.q), e2 = ed();
    const M = q ? L.filter(x => nrm([x.n, x.resp, x.sug && x.sug.por, x.d].join(' ')).includes(q)) : L;
    if (!M.length) return `<p class="m-texto-suave">${q ? 'Nada coincide con la búsqueda.' : 'No hay nada en este filtro.'}</p>`;
    return M.slice().sort((p, r) => (r.imp * r.prob) - (p.imp * p.prob) || String(p.n).localeCompare(String(r.n))).map(x => {
      const tipo = (TIPOS.find(t => t[0] === x.t) || TIPOS[0])[1];
      const sub = x.q ? `Quitada el ${fdl(x.q.en)} por ${esc(x.q.por)}${x.q.motivo ? ' · ' + esc(x.q.motivo) : ''}` : [tipo, x.sug && x.sug.por ? 'Sugerida: ' + esc(x.sug.por) : 'Agregada a mano', x.ult ? 'Última revisión ' + mesTx(x.ult) : 'Sin revisión anterior', x.resp ? 'Responsable: ' + esc(x.resp) : ''].filter(Boolean).join(' · ');
      const est = x.q ? '<span class="aud-chip">Quitada</span>' : chipN(x) + (acota(S) ? (x.alc ? '<span class="aud-chip ok">En el alcance</span>' : '<span class="aud-chip">Fuera del alcance</span>') : '');
      const acc = x.q ? bt('Meterla igual', `data-in-meter="${x.id}"`, 'La regresa al universo tal como estaba', '', e2 ? '' : 'disabled') : `<button type="button" class="m-icono-btn aud-in-lapiz" data-in-ed="${x.id}" title="Cambia el nombre, el riesgo, la última revisión o el responsable" aria-label="Editar ${esc(x.n)}" ${e2 ? '' : 'disabled'}>${lapiz}</button>${bt('Quitar', `data-in-quitar="${x.id}"`, 'La saca del universo y del plan; queda en «Quitadas» con «Meterla igual»', '', e2 ? '' : 'disabled')}`;
      return `<div class="aud-in-fila${x.q ? ' q' : ''}"><div class="aud-in-n"><b>${esc(x.n)}</b><small>${sub}</small></div><div class="aud-in-est">${est}</div><div class="aud-in-acc">${acc}</div></div>`;
    }).join('');
  }

  function hojaArea(cn, x) {
    const nuevo = !x, o = x || { n: '', t: 'area', d: '', imp: 3, prob: 3, ult: '', resp: '', nota: '', alc: true }, sg = o.sug;
    const opt = (L, v) => L.map((t, i) => i ? `<option value="${i}" ${+v === i ? 'selected' : ''}>${i} · ${esc(t)}</option>` : '').join('');
    const f = A.abrirHoja(nuevo ? 'Agregar al universo' : o.n, `<form class="erp-hoja-cuerpo" data-in-form><div class="erp-campos-2">
      <label class="erp-campo aud-cn-ancho"><span>Nombre</span><input name="n" required value="${esc(o.n)}" placeholder="Por ejemplo: Caja de la sucursal Centro"></label>
      <label class="erp-campo"><span>Tipo</span><select name="t">${TIPOS.map(([k, n]) => `<option value="${k}" ${o.t === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="erp-campo"><span>Responsable en la empresa</span><input name="resp" value="${esc(o.resp)}" placeholder="Nombre o puesto"></label>
      <label class="erp-campo"><span>Impacto</span><select name="imp">${opt(IMP, o.imp)}</select></label>
      <label class="erp-campo"><span>Probabilidad</span><select name="prob">${opt(PROB, o.prob)}</select></label>
      <label class="erp-campo"><span>Última revisión</span><input type="month" name="ult" value="${esc(o.ult)}"></label>
      ${acota(Z.S) ? `<label class="erp-campo aud-in-chk"><input type="checkbox" name="alc" ${o.alc ? 'checked' : ''}><span>En el alcance del servicio</span></label>` : ''}
      <label class="erp-campo aud-cn-ancho"><span>Qué se revisa</span><textarea name="d" rows="2">${esc(o.d)}</textarea></label>
      <label class="erp-campo aud-cn-ancho"><span>Notas</span><textarea name="nota" rows="2" placeholder="Por qué cambiaste el riesgo, cambios recientes, denuncias…">${esc(o.nota)}</textarea></label>
      </div><p class="m-texto-suave" data-in-niv></p>${sg ? `<p class="m-texto-suave">Sugerido: impacto ${sg.imp} × probabilidad ${sg.prob} (${esc(sg.por)}).</p>` : ''}</form>`,
      `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-in-ok title="Guarda los cambios en el universo">${nuevo ? 'Agregar' : 'Guardar'}</button>`);
    const fm = f.querySelector('[data-in-form]'), nv = f.querySelector('[data-in-niv]');
    const ver = () => { const t = { imp: +fm.imp.value, prob: +fm.prob.value }, n = nivel(t); nv.textContent = `Riesgo ${n.toLowerCase()}: ${t.imp} × ${t.prob} = ${t.imp * t.prob}. ${n === 'Alto' ? 'Se revisa 2 veces al año.' : n === 'Medio' ? 'Se revisa una vez al año.' : 'Se revisa cada 2 años.'}`; };
    fm.addEventListener('change', ver); ver();
    f.querySelector('[data-in-ok]').addEventListener('click', async ev => {
      const b = ev.currentTarget; if (b.disabled) return; const n = fm.n.value.trim(); if (!n) { A.aviso('Escribe el nombre.', 4000); fm.n.focus(); return; }
      b.disabled = true;
      const v = { n, t: fm.t.value, resp: fm.resp.value.trim(), imp: +fm.imp.value, prob: +fm.prob.value, ult: fm.ult.value, d: fm.d.value.trim(), nota: fm.nota.value.trim() }; if (fm.alc) v.alc = fm.alc.checked;
      const antes = x ? nivel(x) : '';
      if (nuevo) I(Z.S).u.push(Object.assign({ id: nid(), k: '', sug: null, alc: true }, v)); else Object.assign(x, v);
      if (x && antes !== nivel(x)) { const it = I(Z.S).plan.it[x.id]; if (it && !it.mano) delete I(Z.S).plan.it[x.id]; }
      if (await enCola()) { f.remove(); A.aviso(nuevo ? 'Agregado al universo.' : 'Guardado.', 3000); quieto(cn, () => dibujar(cn)); } else b.disabled = false;
    });
  }

  function dibPlan(cn) {
    const a = Z.a, S = Z.S, X = I(S), P = X.plan, e2 = ed(), anio = anioDe(S, a);
    const L = vivos(S).filter(x => enAlc(S, x)), hay = Object.keys(P.it).length > 0, FA = vivos(S).filter(x => !enAlc(S, x) && ((P.it[x.id] || {}).m || []).length), LP = L.concat(FA), ch = x => chipN(x) + (FA.includes(x) ? '<span class="aud-chip">Fuera del alcance</span>' : '');
    const sinCal = L.filter(x => !nivel(x)).length, nuevos = L.filter(x => !P.it[x.id]).length;
    const ap = P.aprob;
    const cab = heroe(`M ONE Assurance · ${esc(a.entidad)} ${esc(anio)}`, 'Plan anual basado en riesgos', 'Qué se audita y en qué mes, con sus horas. Lo alto se revisa 2 veces al año (una en cada semestre), lo medio una vez y lo bajo cada 2 años según su última revisión. Los meses se reparten para que la carga quede pareja; lo puedes cambiar con el lápiz.',
      !L.length ? bt('Ir al universo', 'data-aud-ir="aud-universo"', 'Primero arma el universo de auditoría', 'm-btn-primario') : !hay ? bt('Armar el plan sugerido', 'data-in-plan', 'Reparte las áreas del universo en los meses según su riesgo', 'm-btn-primario', e2 ? '' : 'disabled') : '');
    const tot = LP.reduce((s, x) => s + ((P.it[x.id] || {}).m || []).length * (+(P.it[x.id] || {}).h || 0), 0), rev = LP.reduce((s, x) => s + ((P.it[x.id] || {}).m || []).length, 0);
    const mesH = Array(12).fill(0), mesL = Array.from({ length: 12 }, () => []);
    LP.forEach(x => { const it = P.it[x.id]; if (!it) return; (it.m || []).forEach(m => { mesH[m - 1] += +it.h || 0; mesL[m - 1].push(x); }); });
    const tri = [0, 1, 2, 3].map(t => mesH.slice(t * 3, t * 3 + 3).reduce((s, v) => s + v, 0));
    const kp = (l, v, s) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b>${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
    const kpis = hay ? `<div class="aud-kpis">${kp('Revisiones en el año', rev, `${L.length} áreas en el alcance`)}${kp('Horas planeadas', tot, 'Suma de todas las revisiones')}${kp('Por trimestre', tri.join(' · '), 'Horas de T1 a T4')}${kp('Aprobación', ap ? 'Aprobado' : 'Sin aprobar', ap ? `${fdl(ap.f)} · ${esc(ap.quien || '')}` : 'La aprueba el comité o la gerencia')}</div>` : '';
    const avisos = [sinCal ? `${sinCal} ${sinCal === 1 ? 'área no tiene' : 'áreas no tienen'} riesgo: califícalas en el universo para que entren.` : '', nuevos && hay ? `${nuevos} ${nuevos === 1 ? 'área nueva del universo no está' : 'áreas nuevas del universo no están'} en el plan.` : '', FA.length ? `${FA.length} ${FA.length === 1 ? 'área del plan quedó' : 'áreas del plan quedaron'} fuera del alcance: toca «Volver a sugerir» para actualizar el plan.` : '', X.forma === 'evento' ? 'Es un servicio «Por evento»: el plan anual es opcional.' : ''].filter(Boolean);
    const tabs = `<div class="aud-fp-tabs" role="tablist" aria-label="Vista del plan">${[['mes', 'Por mes'], ['area', 'Por área']].map(([k, n]) => `<button type="button" role="tab" aria-selected="${Z.tabP === k}" class="m-btn m-btn-sm ${Z.tabP === k ? 'm-btn-primario' : 'm-btn-secundario'}" data-in-tab="${k}" title="Muestra el plan ${n.toLowerCase()}">${n}</button>`).join('')}</div>`;
    const porMes = `<div class="aud-in-meses">${MESES.map((m, i) => `<div class="aud-card aud-in-mes${mesL[i].length ? '' : ' vacio'}"><div class="aud-in-mcab"><b>${m}</b><small>${mesH[i] ? mesH[i] + ' h' : 'Libre'}</small></div>${mesL[i].length ? `<ul>${mesL[i].map(x => `<li>${ch(x)}<span>${esc(x.n)}</span></li>`).join('')}</ul>` : ''}</div>`).join('')}</div>`;
    const porArea = `<div class="aud-in-lista">${LP.slice().sort((p, r) => (r.imp * r.prob) - (p.imp * p.prob)).map(x => { const it = P.it[x.id] || { m: [], h: 0 }; return `<div class="aud-in-fila"><div class="aud-in-n"><b>${esc(x.n)}</b><small>${(it.m || []).length ? (it.m || []).map(m => MESES[m - 1]).join(' y ') + ' · ' + it.h + ' h cada vez' : nivel(x) ? 'No toca este año' : 'Sin calificar'}${it.mano ? ' · cambiado a mano' : ''}</small></div><div class="aud-in-est">${ch(x)}</div><div class="aud-in-acc"><button type="button" class="m-icono-btn aud-in-lapiz" data-in-pl="${x.id}" title="Cambia los meses y las horas de esta área" aria-label="Editar el plan de ${esc(x.n)}" ${e2 ? '' : 'disabled'}>${lapiz}</button></div></div>`; }).join('')}</div>`;
    const acc = hay ? `<div class="aud-in-acc">${bt(ap ? 'Cambiar la aprobación' : 'Registrar la aprobación', 'data-in-aprob', 'Anota quién aprobó el plan, cuándo y en qué acta', ap ? '' : 'm-btn-primario', e2 ? '' : 'disabled')}${bt('Volver a sugerir', 'data-in-plan', 'Vuelve a repartir lo que no cambiaste a mano; lo cambiado a mano se queda', '', e2 ? '' : 'disabled')}</div>` : '';
    cn.innerHTML = A.encabezado('AuditOS', 'Plan anual') + `<div class="aud-app aud-in">${cab}${htmlForma(S)}${kpis}${avisos.length ? `<section class="aud-card aud-in-avisos">${avisos.map(t => `<p>${esc(t)}</p>`).join('')}</section>` : ''}${hay ? `<section class="aud-card"><div class="aud-in-lcab"><h3>Plan ${esc(anio)}</h3>${acc}</div>${tabs}${Z.tabP === 'area' ? porArea : porMes}</section>` : ''}${e2 ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
  }
  function hojaPlan(cn, x) {
    const P = I(Z.S).plan, it = P.it[x.id] || { m: [], h: HORAS[nivel(x)] || 8 };
    const f = A.abrirHoja('Plan · ' + x.n, `<form class="erp-hoja-cuerpo" data-in-pform><p class="m-texto-suave">Riesgo ${esc(nivel(x).toLowerCase() || 'sin calificar')}. Se sugiere ${veces(x, P.anio || Z.a.anio) === 2 ? '2 revisiones al año' : veces(x, P.anio || Z.a.anio) === 1 ? '1 revisión este año' : 'no revisarla este año'}.</p>
      <fieldset class="aud-in-mchk"><legend>Meses en que se revisa</legend>${MESES.map((m, i) => `<label><input type="checkbox" name="m" value="${i + 1}" ${(it.m || []).includes(i + 1) ? 'checked' : ''}><span>${m}</span></label>`).join('')}</fieldset>
      <label class="erp-campo"><span>Horas por revisión</span><input type="number" name="h" min="0" step="1" value="${esc(it.h || 0)}"></label></form>`,
      `${it.mano ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-in-pauto title="Deja que el sistema vuelva a sugerir los meses de esta área">Volver a lo sugerido</button>' : ''}<button type="button" class="m-btn m-btn-primario m-btn-sm" data-in-pok title="Guarda los meses y las horas">Guardar</button>`);
    const fm = f.querySelector('[data-in-pform]');
    const fin = async (b, fn) => { if (b.disabled) return; b.disabled = true; fn(); if (await enCola()) { f.remove(); quieto(cn, () => dibujar(cn)); } else b.disabled = false; };
    f.querySelector('[data-in-pok]').addEventListener('click', ev => fin(ev.currentTarget, () => { P.it[x.id] = { m: [...fm.querySelectorAll('[name="m"]:checked')].map(c => +c.value), h: Math.max(0, +fm.h.value || 0), mano: true }; }));
    const au = f.querySelector('[data-in-pauto]'); if (au) au.addEventListener('click', ev => fin(ev.currentTarget, () => { P.it[x.id].mano = false; armarPlan(Z.S, Z.a, false); }));
  }
  function hojaAprob(cn) {
    const P = I(Z.S).plan, o = P.aprob || { f: A.hoyISO(), quien: '', acta: '' };
    const f = A.abrirHoja('Aprobación del plan anual', `<form class="erp-hoja-cuerpo" data-in-aform><div class="erp-campos-2">
      <label class="erp-campo"><span>Fecha</span><input type="date" name="f" value="${esc(o.f)}" required></label>
      <label class="erp-campo"><span>Quién lo aprobó</span><input name="quien" value="${esc(o.quien)}" placeholder="Comité de auditoría, Junta Directiva, Gerencia"></label>
      <label class="erp-campo aud-cn-ancho"><span>Acta o referencia</span><input name="acta" value="${esc(o.acta)}" placeholder="Acta 12-2026, punto 4"></label></div></form>`,
      `${P.aprob ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-in-adel title="Deja el plan como «Sin aprobar»">Quitar la aprobación</button>' : ''}<button type="button" class="m-btn m-btn-primario m-btn-sm" data-in-aok title="Guarda la aprobación del plan">Guardar</button>`);
    const fm = f.querySelector('[data-in-aform]');
    const fin = async (b, fn) => { if (b.disabled) return; b.disabled = true; fn(); if (await enCola()) { f.remove(); quieto(cn, () => dibujar(cn)); } else b.disabled = false; };
    f.querySelector('[data-in-aok]').addEventListener('click', ev => { if (!fm.f.value) { A.aviso('Escribe la fecha.', 4000); return; } fin(ev.currentTarget, () => { P.aprob = { f: fm.f.value, quien: fm.quien.value.trim(), acta: fm.acta.value.trim(), por: A.iniciales(), en: new Date().toISOString() }; }); });
    const d = f.querySelector('[data-in-adel]'); if (d) d.addEventListener('click', ev => fin(ev.currentTarget, () => { delete P.aprob; }));
  }

  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-in'); if (!raiz) return;
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return; const ds = b.dataset, S = Z.S, X = I(S);
      if ('inCforma' in ds) { hojaForma(cn); return; }
      if (ds.inF) { Z.f = ds.inF; quieto(cn, () => dibujar(cn)); return; }
      if (ds.inTab) { Z.tabP = ds.inTab; quieto(cn, () => dibujar(cn)); return; }
      if ('inArmar' in ds) { b.disabled = true; const n = agregarSug(S, Z.a); if (await enCola()) { A.aviso(n ? `${n} ${n === 1 ? 'área agregada' : 'áreas agregadas'} al universo, ya calificadas. Revisa y ajusta con el lápiz.` : 'Ya estaba todo lo sugerido.', 6000); quieto(cn, () => dibujar(cn)); } else b.disabled = false; return; }
      if ('inNuevo' in ds) { hojaArea(cn, null); return; }
      if (ds.inEd) { const x = X.u.find(y => y.id === ds.inEd); if (x) hojaArea(cn, x); return; }
      if (ds.inQuitar) {
        const x = X.u.find(y => y.id === ds.inQuitar), PG = window.MonterrosoAudProg; if (!x) return;
        const hazlo = async m => { x.q = { en: new Date().toISOString(), por: A.iniciales(), motivo: m || '' }; delete X.plan.it[x.id]; if (!(await enCola())) { delete x.q; return false; } A.aviso('Se quitó del universo. Sigue en «Quitadas» con «Meterla igual».', 5000); quieto(cn, () => dibujar(cn)); };
        if (PG && PG.hojaQuitar) PG.hojaQuitar('¿Quitar ' + x.n + '?', 'Sale del universo y del plan anual de esta auditoría.', 'Quitar', hazlo); else A.confirmar('¿Quitar ' + x.n + '?', 'Sale del universo y del plan anual; queda en «Quitadas».', 'Quitar', () => hazlo(''));
        return;
      }
      if (ds.inMeter) { const x = X.u.find(y => y.id === ds.inMeter); if (!x) return; const q = x.q; delete x.q; if (await enCola()) { A.aviso('Regresó al universo tal como estaba.', 4000); quieto(cn, () => dibujar(cn)); } else x.q = q; return; }
      if ('inPlan' in ds) {
        const hay = Object.keys(X.plan.it).length > 0, ir = async () => { armarPlan(S, Z.a, false); if (await enCola()) { A.aviso('Plan armado: revisa los meses y ajusta con el lápiz.', 5000); quieto(cn, () => dibujar(cn)); } };
        if (hay) A.confirmar('¿Volver a sugerir el plan?', 'Se vuelven a repartir los meses de las áreas que no cambiaste a mano. Lo que cambiaste a mano se queda.', 'Volver a sugerir', ir); else ir();
        return;
      }
      if (ds.inPl) { const x = X.u.find(y => y.id === ds.inPl); if (x) hojaPlan(cn, x); return; }
      if ('inAprob' in ds) { hojaAprob(cn); return; }
    });
    raiz.addEventListener('input', e => { if (!e.target.matches('[data-in-q]')) return; Z.q = e.target.value; const L = I(Z.S).u, F = { todas: vivos(Z.S), Alto: vivos(Z.S).filter(x => nivel(x) === 'Alto'), Medio: vivos(Z.S).filter(x => nivel(x) === 'Medio'), Bajo: vivos(Z.S).filter(x => nivel(x) === 'Bajo'), fuera: vivos(Z.S).filter(x => !x.alc), q: L.filter(x => x.q) }; const box = cn.querySelector('[data-in-lista]'); if (box) quieto(cn, () => { box.innerHTML = htmlLista(F[Z.f] || F.todas); }); });
  }

  let LIB = null, PAS = null, BIBP = null;
  const PASO = { ab: {}, area: {}, corre: new WeakSet() };
  const TIPO_P = { pol: 'Política', bp: 'Buenas prácticas', ck: 'Checklist', rec: 'Recomendaciones', otro: 'Formato' };
  const EXT_P = { xlsx: 'Excel', xls: 'Excel', docx: 'Word', doc: 'Word', pdf: 'PDF', zip: 'ZIP', ppt: 'PowerPoint', pptx: 'PowerPoint' };
  const NOM_P = { 'aud-universo': 'el universo de auditoría', 'aud-planint': 'el plan anual', 'aud-visitas': 'las visitas e inspecciones', 'aud-ihal': 'los hallazgos y el plan de acción', 'aud-iinf': 'los informes' };
  function biblio() {
    if (LIB && PAS) return Promise.resolve({ L: LIB, P: PAS });
    if (!BIBP) BIBP = Promise.all([fetch('/app/auditos-datos/lib.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error('no se pudo leer la biblioteca'); return r.json(); }), fetch('/app/auditos-datos/lib-pasos.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error('no se pudo leer la biblioteca'); return r.json(); })]).then(([l, p]) => { LIB = l; PAS = p; return { L: l, P: p }; }).catch(x => { BIBP = null; throw x; });
    return BIBP;
  }
  const tilde = t => String(t || '').replace(/cion\b/g, 'ción').replace(/\b([Pp])olitica/g, '$1olítica').replace(/\b([Pp])racticas\b/g, '$1rácticas').replace(/\bCredito\b/g, 'Crédito').replace(/\bEtica\b/g, 'Ética').replace(/\bCodigo\b/g, 'Código').replace(/\bLogistica\b/g, 'Logística').replace(/\bPerdidas\b/g, 'Pérdidas').replace(/\bMercancia\b/g, 'Mercancía').replace(/\bInformacion\b/g, 'Información').replace(/\bTecnologia\b/g, 'Tecnología').replace(/\bNomina\b/g, 'Nómina').replace(/\bCiclicos\b/g, 'Cíclicos').replace(/\bTransito\b/g, 'Tránsito').replace(/sion\b/g, 'sión').replace(/\bComite\b/g, 'Comité').replace(/\s*\.+$/, '').replace(/\s{2,}/g, ' ').trim();
  const urlDrive = e => e.i ? `https://drive.google.com/file/d/${encodeURIComponent(e.i)}/view` : `https://drive.google.com/drive/search?q=${encodeURIComponent(String(e.t || '').replace(/^\d+\.\s*/, ''))}`;
  const deLibP = (S, k) => {
    const nat = LIB && LIB.nat[k]; if (!S || !nat) return []; const can = nat[0], out = [];
    Object.values(S.cedulas || {}).forEach(c => { const b = c && c.bib; if (b && (String(b.lib) === String(k) || b.k === can)) out.push({ tipo: 'ced', ref: c.ref, i: b.i || 0, ok: !!(c.firmas && c.firmas.autorizo) }); });
    (S.redaccion || []).forEach(d => { const b = d && d.lib; if (b && (String(b.from) === String(k) || b.k === can)) out.push({ tipo: 'doc', ref: d.id, i: b.i || 0, ok: !!(d.firmas && d.firmas.autorizo) }); });
    return out;
  };
  function dePara(S, opc) {
    const o = opc || {}, tipos = o.tipos, ks = o.k || '', out = [];
    if (!LIB || !PAS) return out;
    Object.keys(PAS.it || {}).forEach(k => { if (tipos && !tipos.includes(PAS.it[k])) return; if (ks && !((PAS.ia || {})[k] || []).includes(ks)) return; const e = LIB.lib[+k]; if (e) out.push({ k, e, tipo: PAS.it[k], areas: (PAS.ia || {})[k] || [] }); });
    return out;
  }
  function crearPlant(k, i, vista, a0) {
    const BB = window.MonterrosoAudBib, a = a0 || (E() && E().activa()); if (!BB || !BB._Z || !a) { A.aviso('La biblioteca todavía no está lista: vuelve a intentar en un momento.', 5000); return; }
    BB._Z.pend = { k: +k, i: +i, desde: vista, aud: a.id }; A.ir('aud-libcli');
  }
  function filaP(S, x, vista, e2, extra) {
    const e = x.e, nat = LIB.nat[x.k], ya = deLibP(S, x.k), d0 = e2 ? '' : 'disabled title="No puedes cambiar esta auditoría"';
    const idx = nat ? ((PAS.u || {})[x.k] || nat[1].map((p, j) => j)) : [], rep = nat ? new Set(idx.map(j => nat[1][j][0])).size < idx.length : false;
    const nom = (j, n) => idx.length === 1 ? '' : rep ? `parte ${n + 1}` : String(nat[1][j][0]).slice(0, 28);
    const bts = idx.map((j, n) => { const p = nat[1][j], h = ya.find(z => z.i === j && (z.tipo === 'ced') === (p[1] === 'xl')), t = nom(j, n);
      return h ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ip-ab="${h.tipo}|${esc(h.ref)}" title="Abre el papel que ya está en esta auditoría${h.tipo === 'ced' ? ' (' + esc(h.ref) + ')' : ''}">Abrir${t ? ' ' + esc(t) : ''}</button>`
        : `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ip-crea="${x.k}|${j}" title="${p[1] === 'xl' ? 'Crea el libro de trabajo en esta auditoría y lo abre' : 'Crea el documento en esta auditoría y lo abre'}" ${d0}>${t ? 'Crear ' + esc(t) : 'Crear en esta auditoría'}</button>`; }).join('');
    const drive = `<a class="m-btn m-btn-secundario m-btn-sm" href="${esc(urlDrive(e))}" target="_blank" rel="noopener" title="${nat ? 'Abre el archivo original en Google Drive' : 'Material de consulta: abre el archivo en Google Drive'}">${nat ? 'Original en Drive' : 'Consultar en Drive'}</a>`;
    const hechos = idx.filter(j => ya.some(z => z.i === j)), todos = ya.length && ya.every(z => z.ok);
    const est = hechos.length ? `<span class="aud-ci-ok">✓ ${todos ? 'Autorizado' : idx.length > 1 && hechos.length < idx.length ? `${hechos.length} de ${idx.length} en la auditoría` : 'En esta auditoría'}</span>` : nat ? '' : '<span class="aud-ci-niv">Consulta</span>';
    return `<div class="aud-ci-ar aud-bb-r" data-ip-k="${esc(nrm((e.c || '') + ' ' + e.t + ' ' + (TIPO_P[x.tipo] || '')))}"><div class="aud-ci-arn"><b>${e.c ? esc(String(e.c).slice(0, 14)) + ' · ' : ''}${esc(tilde(e.t))}</b><small>${esc(TIPO_P[x.tipo] || 'Formato')} · ${esc(EXT_P[e.e] || e.e || 'Archivo')}${extra ? ' · ' + esc(extra) : ''}</small></div><div class="aud-ci-are">${est}</div><div class="aud-bb-acc">${bts}${drive}</div></div>`;
  }
  function cuerpoPaso(S, vista, ks, e2) {
    const U = vivos(S).filter(x => enAlc(S, x)).sort((p, q) => (q.imp * q.prob) - (p.imp * p.prob)), sel = PASO.area[vista] || 'todas', grupos = new Map(), gen = [];
    U.forEach(x => grupos.set(x.id, { x, l: [] }));
    ks.forEach(t => { const m = U.filter(x => x.k && t.areas.includes(x.k)); if (!m.length) { gen.push(t); return; } grupos.get(m[0].id).l.push({ t, otras: m.slice(1).map(z => z.n) }); });
    const G = [...grupos.values()].filter(g => g.l.length);
    const fil = (lista, x) => lista.map(z => filaP(S, z.t || z, vista, e2, z.otras && z.otras.length ? 'también ' + z.otras.join(', ') : '')).join('');
    const bloques = G.filter(g => sel === 'todas' || sel === g.x.id).map(g => `<div class="aud-ip-g" data-ip-g><p class="aud-ip-gt">${esc(g.x.n)} · ${g.l.length}</p><div class="aud-ci-ars">${fil(g.l)}</div></div>`).join('')
      + (gen.length && (sel === 'todas' || sel === 'gen') ? `<div class="aud-ip-g" data-ip-g><p class="aud-ip-gt">${G.length ? 'Generales y de otras áreas' : 'Generales'} · ${gen.length}</p><div class="aud-ci-ars">${fil(gen)}</div></div>` : '');
    const opt = `<option value="todas" ${sel === 'todas' ? 'selected' : ''}>Todas las áreas · ${ks.length}</option>${G.map(g => `<option value="${g.x.id}" ${sel === g.x.id ? 'selected' : ''}>${esc(g.x.n)} · ${g.l.length}</option>`).join('')}${gen.length ? `<option value="gen" ${sel === 'gen' ? 'selected' : ''}>${G.length ? 'Generales y de otras áreas' : 'Generales'} · ${gen.length}</option>` : ''}`;
    return { opt, bloques, nG: G.length };
  }
  async function paso(cn, vista, S, a) {
    if (!NOM_P[vista] || !cn || !S || !a) return;
    const app = cn.querySelector('.aud-app'); if (!app || PASO.corre.has(app) || app.querySelector(':scope > .aud-ip-paso')) return;
    PASO.corre.add(app);
    try { await biblio(); } catch (x) { PASO.corre.delete(app); return; }
    PASO.corre.delete(app); if (!app.isConnected || app.querySelector(':scope > .aud-ip-paso')) return;
    const ks = Object.keys(PAS.i || {}).filter(k => PAS.i[k].includes(vista)).map(k => ({ k, e: LIB.lib[+k], tipo: (PAS.it || {})[k] || 'otro', areas: (PAS.ia || {})[k] || [] })).filter(t => t.e);
    if (!ks.length) return;
    const e2 = !!(E() && E().puedeEditar(a)), n = ks.filter(t => deLibP(S, t.k).length).length, C = cuerpoPaso(S, vista, ks, e2);
    if (PASO.area[vista] && PASO.area[vista] !== 'todas' && !C.opt.includes(`value="${PASO.area[vista]}"`)) PASO.area[vista] = 'todas';
    const sec = document.createElement('details'); sec.className = 'aud-card aud-bb-paso aud-ip-paso'; sec.open = !!PASO.ab[vista];
    const pinta = () => { const c = cuerpoPaso(S, vista, ks, e2), box = sec.querySelector('[data-ip-cuerpo]'), q = sec.querySelector('[data-ip-q]'); if (box) box.innerHTML = c.bloques || '<p class="m-texto-suave">No hay plantillas para esa área.</p>'; if (q && q.value) filtra(q.value); };
    const filtra = v => { const q = nrm(v); let k = 0; sec.querySelectorAll('[data-ip-k]').forEach(r => { const si = !q || r.dataset.ipK.includes(q); r.hidden = !si; if (si) k++; }); sec.querySelectorAll('[data-ip-g]').forEach(g => { g.hidden = !g.querySelector('[data-ip-k]:not([hidden])'); }); const z = sec.querySelector('[data-ip-qn]'); if (z) z.hidden = k > 0; };
    sec.innerHTML = `<summary title="Las plantillas de la biblioteca de auditoría interna que se usan en esta pantalla"><b>De la Biblioteca para este paso</b><small>${ks.length} ${ks.length === 1 ? 'plantilla' : 'plantillas'}${n ? ` · ${n} ya en esta auditoría` : ''}${C.nG ? ' · por área del universo' : ''}</small></summary><p class="m-texto-suave">Las plantillas de auditoría interna para ${esc(NOM_P[vista])}, con las de cada área del universo. Lo que crees aquí queda en esta auditoría y en «En esta auditoría» de la Biblioteca.</p><div class="aud-ip-fil">${C.nG ? `<label class="erp-campo aud-ip-area"><span>Área</span><select data-ip-area title="Muestra solo las plantillas de esa área">${C.opt}</select></label>` : ''}${ks.length > 12 ? `<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar plantilla</span><input type="search" data-ip-q placeholder="Código, nombre o tipo" autocomplete="off"></label></div>` : ''}</div><div data-ip-cuerpo>${sec.open ? (C.bloques || '<p class="m-texto-suave">No hay plantillas para esa área.</p>') : ''}</div><p class="m-texto-suave" data-ip-qn hidden>Ninguna coincide.</p>`;
    sec.addEventListener('toggle', () => { PASO.ab[vista] = sec.open; const box = sec.querySelector('[data-ip-cuerpo]'); if (sec.open && box && !box.firstElementChild) pinta(); });
    sec.addEventListener('input', ev => { const t = ev.target; if ('ipQ' in t.dataset) filtra(t.value); });
    sec.addEventListener('change', ev => { const t = ev.target; if (!('ipArea' in t.dataset)) return; PASO.area[vista] = t.value; quieto(cn, pinta); });
    sec.addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b || b.disabled) return; const ds = b.dataset;
      if (ds.ipCrea) { const [k, j] = ds.ipCrea.split('|'); crearPlant(k, j, vista, a); return; }
      if (ds.ipAb) { const [t, r] = ds.ipAb.split('|'), BB = window.MonterrosoAudBib; if (BB && BB.abrir) BB.abrir(r, t, vista); } });
    app.appendChild(sec);
  }

  function estado(S) { const X = I(S), V = vivos(S); return { universo: V.length > 0, calificado: V.length > 0 && V.every(x => nivel(x)), plan: Object.keys(X.plan.it).length > 0, aprobado: !!X.plan.aprob }; }
  function iniciar(api) { A = api; }
  const MOD = { iniciar, pintar };
  window.MonterrosoAudVistas = window.MonterrosoAudVistas || {};
  window.MonterrosoAudVistas['aud-universo'] = MOD;
  window.MonterrosoAudVistas['aud-planint'] = MOD;
  return { iniciar, pintar, estado, sugeridos, nivel, I, vivos, enAlc, anioDe, biblio, dePara, deLibP, urlDrive, tilde, crearPlant, paso, TIPO_P, _Z: Z };
})();
