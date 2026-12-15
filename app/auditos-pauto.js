window.MonterrosoAudPauto = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, cola: null, mes: null, q: '', ver: '', sel: new Set(), corriendo: false };
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc;
  const IN = () => window.MonterrosoAudInt;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const pad = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const hoy = () => A.hoyISO();
  const fdl = f => /^\d{4}-\d{2}-\d{2}/.test(String(f || '')) ? String(f).slice(0, 10).split('-').reverse().join('/') : '';
  const mesTxt = ym => { const [y, m] = String(ym).split('-').map(Number); return `${MESES[m - 1]} ${y}`; };
  const mesMas = (ym, n) => { const [y, m] = ym.split('-').map(Number), d = new Date(y, m - 1 + n, 1); return d.getFullYear() + '-' + pad(d.getMonth() + 1); };
  const q2 = v => 'Q\u00a0' + (Number(v) || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pl = (n, u, v) => `${n} ${n === 1 ? u : v}`;
  const nid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const ed = () => !!(Z.a && E().puedeEditar(Z.a));
  const bt = (txt, data, title, cls, extra) => `<button type="button" class="m-btn ${cls || 'm-btn-secundario'} m-btn-sm" ${data} title="${esc(title)}" ${extra || ''}>${txt}</button>`;
  const lapiz = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
  const btL = (data, title, dis) => `<button type="button" class="m-icono-btn aud-in-lapiz" ${data} title="${esc(title)}" aria-label="${esc(title)}" ${dis ? 'disabled' : ''}>${lapiz}</button>`;
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement || document.documentElement, y = se.scrollTop; fn(); se.scrollTop = y; requestAnimationFrame(() => { se.scrollTop = y; }); };
  const cerrarH = f => { const fo = f.closest('.erp-hoja-fondo'); (fo || f).remove(); };
  const kp = (l, v, s, cls) => `<div class="aud-card aud-kpi ${cls || ''}"><span class="aud-eti">${l}</span><b>${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  const heroe = (eti, h2, p, extra) => `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">${eti}</span><h2>${h2}</h2><p>${p}</p></div>${extra ? `<div class="aud-heroe-b">${extra}</div>` : ''}</section>`;
  const T = 'Pruebas automáticas';
  const CFG0 = { lim: 10000, nuevo: 25000, redondo: 5000, conc: 40, cf: 2500, ncre: 5 };
  const PR = [
    ['dup', 'Facturas de compra repetidas', 'La misma factura del mismo proveedor aparece más de una vez.', 'Una factura repetida puede ser un pago doble o un gasto registrado dos veces.', 'COSO 2013, actividades de control: autorización y registro único de las compras.'],
    ['dupm', 'Posibles pagos dobles', 'Dos facturas distintas del mismo proveedor con el mismo monto y la misma fecha.', 'Pueden ser compras reales, pero también una factura cobrada dos veces con otro número.', 'COSO 2013, actividades de control sobre pagos a proveedores.'],
    ['frac', 'Posible fraccionamiento de compras', 'Varias compras al mismo proveedor en la misma semana, cada una debajo del límite de autorización, que juntas lo pasan.', 'Partir una compra evita la autorización o las cotizaciones que pide la política.', 'Política de compras del cliente y COSO 2013, segregación y autorización.'],
    ['nuevo', 'Proveedores nuevos con compras grandes', 'Proveedores que no tenían compras antes en el año y que este mes pasan el monto fijado.', 'Un proveedor nuevo con montos altos se revisa: que exista, que tenga RTU y que la compra esté autorizada.', 'COSO 2013, evaluación de riesgos de fraude (principio 8).'],
    ['fds', 'Compras en fin de semana o feriado', 'Facturas de compra con fecha de sábado, domingo o feriado nacional.', 'No es un error por sí solo, pero en muchas empresas nadie compra esos días.', 'COSO 2013, evaluación de riesgos de fraude (principio 8).'],
    ['red', 'Compras por montos redondos', 'Compras de montos cerrados en miles, desde el monto fijado.', 'Los montos redondos son comunes en facturas hechas a la medida o en anticipos sin soporte.', 'Prueba de datos sugerida por el IIA para detectar fraude.'],
    ['conc', 'Concentración en un proveedor', 'Un proveedor que tiene más del porcentaje fijado de las compras del mes.', 'Depender de un solo proveedor es riesgo de precio, de abasto y de favoritismo.', 'COSO 2013, evaluación de riesgos (principio 7).'],
    ['cf', 'Ventas sin NIT desde el monto de la SAT', 'Facturas de venta a consumidor final desde el monto fijado.', 'La SAT pide identificar al comprador con NIT o CUI en las facturas desde ese monto.', 'Ley del IVA y disposiciones de la SAT sobre la identificación del comprador.'],
    ['ncre', 'Notas de crédito de venta altas', 'Notas de crédito o abono a clientes que pasan el porcentaje fijado de las ventas del mes.', 'Muchas notas de crédito pueden esconder descuentos sin autorizar o ventas reversadas.', 'COSO 2013, actividades de control sobre ventas y descuentos.']
  ];
  const PRn = Object.fromEntries(PR.map(p => [p[0], p]));
  const X0 = S => { const x = IN().I(S), p = x.pauto = x.pauto || {}; p.cfg = Object.assign({}, CFG0, p.cfg || {}); p.run = p.run || {}; p.mk = p.mk || {}; return p; };

  function pascua(y) { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1; return new Date(y, mes - 1, dia); }
  function feriados(y) {
    const F = new Map([['01-01', 'Año Nuevo'], ['05-01', 'Día del Trabajo'], ['06-30', 'Día del Ejército'], ['09-15', 'Independencia'], ['10-20', 'Revolución de 1944'], ['11-01', 'Todos los Santos'], ['12-25', 'Navidad']].map(([d, n]) => [y + '-' + d, n]));
    const p = pascua(y); [[-3, 'Jueves Santo'], [-2, 'Viernes Santo'], [-1, 'Sábado Santo']].forEach(([n, t]) => { const d = new Date(p); d.setDate(d.getDate() + n); F.set(iso(d), t); });
    return F;
  }
  const diaRaro = (f, F) => { if (!/^\d{4}-\d{2}-\d{2}$/.test(f)) return ''; if (F.has(f)) return F.get(f); const [y, m, d] = f.split('-').map(Number), w = new Date(y, m - 1, d).getDay(); return w === 0 ? 'domingo' : w === 6 ? 'sábado' : ''; };
  const semDe = f => { const [y, m, d] = f.split('-').map(Number), x = new Date(y, m - 1, d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return iso(x); };
  const docN = d => String(d.doc || '').replace(/^\S+\s+/, '');
  const esNC = d => /^(NCRE|NABN)\b/.test(String(d.doc || '')) || Number(d.m) < 0;

  function correr(com, ven, ym, cfg) {
    const ex = [], cm = com.filter(d => String(d.f).slice(0, 7) === ym && !esNC(d)), vm = ven.filter(d => String(d.f).slice(0, 7) === ym);
    const add = (p, k, t, d, m, f, extra) => ex.push(Object.assign({ p, k: p + ':' + k, t, d, m: Math.round((Number(m) || 0) * 100) / 100, f: f || '' }, extra || {}));
    const g1 = new Map(); cm.forEach(d => { const k = nrm(d.nit) + '|' + nrm(docN(d)); if (!docN(d)) return; g1.set(k, (g1.get(k) || []).concat([d])); });
    g1.forEach((l, k) => { if (l.length > 1) add('dup', k, `${l[0].nombre} · factura ${docN(l[0])}`, `Aparece ${l.length} veces, por ${q2(l.reduce((s, d) => s + Math.abs(d.m), 0))} en total.`, l[0].m, l[0].f, { nit: l[0].nit }); });
    const g2 = new Map(); cm.forEach(d => { const k = nrm(d.nit) + '|' + d.f + '|' + Math.round(Math.abs(d.m) * 100); g2.set(k, (g2.get(k) || []).concat([d])); });
    g2.forEach((l, k) => { const docs = [...new Set(l.map(docN))]; if (docs.length > 1 && Math.abs(l[0].m) > 0) add('dupm', k, `${l[0].nombre} · ${docs.length} facturas de ${q2(Math.abs(l[0].m))}`, `El ${fdl(l[0].f)}: ${docs.slice(0, 6).join(', ')}${docs.length > 6 ? '…' : ''}.`, Math.abs(l[0].m) * docs.length, l[0].f, { nit: l[0].nit }); });
    const g3 = new Map(); cm.forEach(d => { if (Math.abs(d.m) >= cfg.lim) return; const k = nrm(d.nit) + '|' + semDe(d.f); g3.set(k, (g3.get(k) || []).concat([d])); });
    g3.forEach((l, k) => { const s = l.reduce((t, d) => t + Math.abs(d.m), 0); if (l.length > 1 && s >= cfg.lim) add('frac', k, `${l[0].nombre} · ${l.length} compras en la semana del ${fdl(semDe(l[0].f))}`, `Cada una es menor de ${q2(cfg.lim)} y juntas suman ${q2(s)}.`, s, l[0].f, { nit: l[0].nit }); });
    const antes = new Set(com.filter(d => String(d.f).slice(0, 7) < ym).map(d => nrm(d.nit))), g4 = new Map();
    cm.forEach(d => { const n = nrm(d.nit); if (antes.has(n)) return; g4.set(n, (g4.get(n) || []).concat([d])); });
    g4.forEach((l, k) => { const s = l.reduce((t, d) => t + Math.abs(d.m), 0); if (s >= cfg.nuevo) add('nuevo', k, `${l[0].nombre} (NIT ${l[0].nit || 'sin NIT'})`, `Primera compra del año en ${mesTxt(ym).toLowerCase()}: ${pl(l.length, 'factura', 'facturas')} por ${q2(s)}.`, s, l[0].f, { nit: l[0].nit }); });
    const F = feriados(+ym.slice(0, 4)); cm.forEach(d => { const r = diaRaro(d.f, F); if (r) add('fds', nrm(d.nit) + '|' + docN(d) + '|' + d.f, `${d.nombre} · factura ${docN(d)}`, `Fecha ${fdl(d.f)}, ${r}.`, Math.abs(d.m), d.f, { nit: d.nit }); });
    cm.forEach(d => { const m = Math.abs(d.m); if (m >= cfg.redondo && Math.round(m * 100) % 100000 === 0) add('red', nrm(d.nit) + '|' + docN(d) + '|' + d.f, `${d.nombre} · factura ${docN(d)}`, `Monto cerrado de ${q2(m)} el ${fdl(d.f)}.`, m, d.f, { nit: d.nit }); });
    const tot = cm.reduce((t, d) => t + Math.abs(d.m), 0), g5 = new Map(); cm.forEach(d => { const n = nrm(d.nit); g5.set(n, (g5.get(n) || { s: 0, d })); g5.get(n).s += Math.abs(d.m); });
    if (tot > 0 && g5.size > 1) g5.forEach((v, k) => { const pc = v.s / tot * 100; if (pc > cfg.conc) add('conc', k, `${v.d.nombre}`, `${pc.toFixed(1)} % de las compras del mes (${q2(v.s)} de ${q2(tot)}).`, v.s, '', { nit: v.d.nit }); });
    vm.forEach(d => { if (!esNC(d) && d.nit === 'CF' && Math.abs(d.m) >= cfg.cf) add('cf', docN(d) + '|' + d.f, `Factura ${docN(d)} a consumidor final`, `${q2(Math.abs(d.m))} el ${fdl(d.f)}, sin NIT ni CUI del comprador.`, Math.abs(d.m), d.f); });
    const vb = vm.filter(d => !esNC(d)).reduce((t, d) => t + Math.abs(d.m), 0), nc = vm.filter(esNC), ns = nc.reduce((t, d) => t + Math.abs(d.m), 0);
    if (vb > 0 && ns / vb * 100 > cfg.ncre) add('ncre', ym, `${pl(nc.length, 'nota de crédito', 'notas de crédito')} en ${mesTxt(ym).toLowerCase()}`, `Suman ${q2(ns)}, el ${(ns / vb * 100).toFixed(1)} % de las ventas del mes (${q2(vb)}).`, ns, '');
    const lim = {}; return { ex: ex.filter(x => { lim[x.p] = (lim[x.p] || 0) + 1; return lim[x.p] <= 150; }), mas: Object.fromEntries(Object.entries(lim).filter(([, n]) => n > 150)), nc: cm.length, nv: vm.length, tc: Math.round(tot * 100) / 100, tv: Math.round(vb * 100) / 100 };
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (!Z.a || Z.a.id !== a.id) { Z.mes = null; Z.q = ''; Z.ver = ''; Z.sel = new Set(); }
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} }; X0(Z.S);
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };

  async function ejecutar(cn, silencio) {
    const a = Z.a, ym = Z.mes, P = X0(Z.S), c = A.cliDe(a.cliente_id);
    if (!c || !A.docsERP) { if (!silencio) A.aviso('Esta auditoría no está ligada a un cliente del ERP: no hay compras ni ventas que revisar.', 9000); return; }
    Z.corriendo = true; if (!silencio) quieto(cn, () => dibujar(cn));
    try {
      const y = ym.slice(0, 4), [com, ven] = await Promise.all([A.docsERP(c, y, 'compra'), A.docsERP(c, y, 'venta')]);
      const R = correr(com || [], ven || [], ym, P.cfg), ant = P.run[ym];
      P.run[ym] = Object.assign(R, { en: new Date().toISOString(), por: A.iniciales(), cfg: Object.assign({}, P.cfg) });
      if (await enCola()) { if (!silencio) A.aviso(R.ex.length ? `Listo: ${pl(R.ex.length, 'cosa que revisar', 'cosas que revisar')} en ${mesTxt(ym).toLowerCase()}.` : `Listo: nada raro en ${mesTxt(ym).toLowerCase()}.`, 7000); }
      else if (ant) P.run[ym] = ant; else delete P.run[ym];
    } catch (x) { if (!silencio) A.aviso('No se pudieron leer las compras y ventas del ERP: ' + (x.message || x), 9000); }
    finally { Z.corriendo = false; quieto(cn, () => dibujar(cn)); }
  }

  const sigN = S => IN().I(S).hal.reduce((m, h) => Math.max(m, Number(h.n) || 0), 0) + 1;
  function crearHal(S, x) {
    const I = IN().I(S), p = PRn[x.p]; I.hal = Array.isArray(I.hal) ? I.hal : [];
    const h = { id: nid('h'), n: sigN(S), aid: '', areaTxt: x.p === 'cf' || x.p === 'ncre' ? 'Ventas' : 'Compras', titulo: `${p[1]}: ${x.t}`, cond: `En las pruebas automáticas de ${mesTxt(x.ym).toLowerCase()} se encontró: ${x.t}. ${x.d}`, crit: p[4], causa: '', efecto: p[3], recom: '', imp: 3, prob: 3, ev: `Pruebas automáticas sobre las compras y ventas del ERP · ${mesTxt(x.ym)}`, fecha: x.f || hoy(), en: new Date().toISOString(), por: A.iniciales(), acc: [], origen: 'pauto:' + x.ym + ':' + x.k };
    I.hal.push(h); return h;
  }

  const estX = (P, ym, x) => { const m = P.mk[ym + '|' + x.k]; return m && m.hal ? 'hal' : m && m.est === 'exp' ? 'exp' : 'pend'; };
  const chipX = e => e === 'hal' ? '<span class="aud-chip">En hallazgo</span>' : e === 'exp' ? '<span class="aud-chip ok">Explicada</span>' : '<span class="aud-chip medio">Por revisar</span>';

  function dibujar(cn) {
    const S = Z.S, a = Z.a, P = X0(S), ym = Z.mes, R = P.run[ym], e2 = ed();
    const cab = heroe(`M ONE Assurance · ${esc(a.entidad)}`, T, 'Cada semana el sistema revisa solo las compras y ventas del cliente en el ERP y marca lo raro: facturas repetidas, posibles pagos dobles, compras partidas, proveedores nuevos con montos altos y más. Tú decides si tiene explicación o si pasa a hallazgo.');
    const nav = `<div class="aud-ct-nav">${bt('‹ Anterior', 'data-pa-mes="-1"', 'Va al mes anterior')}<b>${esc(mesTxt(ym))}</b>${bt('Siguiente ›', 'data-pa-mes="1"', 'Va al mes siguiente')}${ym !== hoy().slice(0, 7) ? bt('Este mes', 'data-pa-mes="0"', 'Regresa al mes de hoy') : ''}</div>`;
    const bot = `<div class="aud-ct-bot aud-pa-bot">${bt(Z.corriendo ? 'Revisando…' : R ? 'Volver a revisar' : 'Revisar el mes', 'data-pa-correr', 'Lee las compras y ventas del mes en el ERP y corre todas las pruebas', 'm-btn-primario', e2 && !Z.corriendo ? '' : 'disabled')}${bt('Montos de las pruebas', 'data-pa-cfg', 'Cambia los montos y porcentajes con que se marca algo como raro', '', e2 ? '' : 'disabled')}</div>`;
    if (!R) { cn.querySelector('[data-pa]').innerHTML = cab + nav + `<section class="aud-card aud-ct-vacio"><h3>${esc(mesTxt(ym))} todavía no se ha revisado</h3><p>Las pruebas leen las facturas de compra y venta que el ERP ya tiene de este cliente. No cambian nada en su contabilidad.</p>${bot}</section>${htmlLista()}`; return; }
    const L = R.ex.map(x => Object.assign({ ym, e: estX(P, ym, x) }, x)), pend = L.filter(x => x.e === 'pend').length, hal = L.filter(x => x.e === 'hal').length;
    const kpis = `<div class="aud-kpis">${kp('Compras revisadas', R.nc, q2(R.tc))}${kp('Ventas revisadas', R.nv, q2(R.tv))}${kp('Por revisar', pend, pend ? 'falta decidir' : 'todo decidido', pend ? 'mal' : 'ok')}${kp('En hallazgo', hal, pl(L.length - pend - hal, 'explicada', 'explicadas'))}</div>`;
    const fil = [['', 'Todas'], ['pend', 'Por revisar'], ['exp', 'Explicadas'], ['hal', 'En hallazgo']];
    const q = nrm(Z.q), V = L.filter(x => (!Z.ver || x.e === Z.ver) && (!q || nrm(x.t + ' ' + x.d + ' ' + (x.nit || '')).includes(q)));
    const marc = V.filter(x => Z.sel.has(x.k) && x.e === 'pend');
    const barra = `<div class="aud-ct-nav">${L.length > 12 ? `<label class="erp-buscar-local aud-ct-q"><span class="sr-only">Buscar proveedor, NIT o factura</span><input type="search" data-pa-q value="${esc(Z.q)}" placeholder="Buscar proveedor, NIT o factura" autocomplete="off"></label>` : ''}<div class="erp-chips" role="group" aria-label="Filtrar">${fil.map(([k, n]) => `<button type="button" class="m-chip" aria-pressed="${Z.ver === k}" data-pa-ver="${k}" title="Muestra ${esc(n.toLowerCase())}">${esc(n)}</button>`).join('')}</div>${e2 && V.some(x => x.e === 'pend') ? `<label class="aud-pa-todas"><input type="checkbox" data-pa-todas ${marc.length && marc.length === V.filter(x => x.e === 'pend').length ? 'checked' : ''}> Marcar todas</label>` : ''}${marc.length ? bt(`Explicar las ${marc.length} marcadas`, 'data-pa-expmas', 'Anota una misma explicación para todas las marcadas') : ''}</div>`;
    const grupos = PR.map(p => ({ p, l: V.filter(x => x.p === p[0]), t: L.filter(x => x.p === p[0]).length }));
    const cuerpo = grupos.map(({ p, l, t }) => `<section class="aud-card aud-pa-g"><div class="aud-in-lcab"><h3>${esc(p[1])}</h3><span class="aud-chip ${t ? 'medio' : 'ok'}">${t ? pl(t, 'caso', 'casos') : 'Sin casos'}</span></div><p class="m-texto-suave aud-pa-p">${esc(p[2])} ${esc(p[3])}</p>${R.mas && R.mas[p[0]] ? `<p class="m-texto-suave">Se muestran los primeros 150 de ${R.mas[p[0]]}.</p>` : ''}${l.map(x => fila(x, P, e2)).join('')}</section>`).filter((h, i) => grupos[i].t || !Z.ver && !q).join('');
    const pie = `<p class="m-texto-suave aud-pa-pie">Revisado el ${esc(fdl(R.en))} por ${esc(R.por || '')}. Límite de autorización ${esc(q2(R.cfg.lim))}; proveedor nuevo desde ${esc(q2(R.cfg.nuevo))}; montos redondos desde ${esc(q2(R.cfg.redondo))}; concentración más de ${esc(R.cfg.conc)} %; consumidor final desde ${esc(q2(R.cfg.cf))}; notas de crédito más de ${esc(R.cfg.ncre)} %.</p>`;
    cn.querySelector('[data-pa]').innerHTML = cab + nav + bot + kpis + barra + (V.length || !L.length ? cuerpo : '<section class="aud-card"><p class="m-texto-suave">Nada con ese filtro.</p></section>') + pie + htmlLista() + (e2 ? '' : '<p class="m-texto-suave">Solo ver: no eres parte del equipo o tu rol es «Solo ver».</p>');
  }
  function fila(x, P, e2) {
    const m = P.mk[x.ym + '|' + x.k] || {}, H = m.hal ? IN().I(Z.S).hal.find(h => h.id === m.hal && !h.q) : null;
    const chk = e2 && x.e === 'pend' ? `<label class="aud-ct-c"><input type="checkbox" data-pa-sel="${esc(x.k)}" ${Z.sel.has(x.k) ? 'checked' : ''} aria-label="Marcar"></label>` : `<span class="aud-ct-c">${chipX(x.e)}</span>`;
    const acc = (H ? bt(`Hallazgo ${esc(H.n)}`, 'data-aud-ir="aud-ihal"', 'Abre «Hallazgos y plan de acción»') : e2 && x.e === 'pend' ? bt('Pasar a hallazgo', `data-pa-hal="${esc(x.k)}"`, 'Crea el hallazgo con la condición, el criterio y la evidencia de este caso', 'm-btn-primario') : '') + btL(`data-pa-exp="${esc(x.k)}"`, e2 && !H ? 'Anota o cambia la explicación' : 'Ve la explicación', false);
    return `<div class="aud-ct-fila">${chk}<div class="aud-ct-t"><b>${esc(x.t)}</b><small>${esc(x.d)}${x.m ? ' · ' + esc(q2(x.m)) : ''}</small>${m.nota ? `<small class="aud-ct-n">${esc(m.nota)}${m.porN ? ' · ' + esc(m.porN) + ' el ' + esc(fdl(m.f)) : ''}</small>` : ''}</div><div class="aud-ct-acc">${acc}</div></div>`;
  }
  function htmlLista() {
    const P = X0(Z.S), ks = Object.keys(P.run).sort().reverse(); if (!ks.length) return '';
    return `<section class="aud-card aud-pa-meses"><div class="aud-in-lcab"><h3>Meses revisados</h3></div>${ks.map(k => { const R = P.run[k], L = R.ex.map(x => estX(P, k, x)), pe = L.filter(e => e === 'pend').length; return `<div class="aud-ct-fila"><span class="aud-ct-c"><span class="aud-chip ${pe ? 'medio' : 'ok'}">${pe ? pl(pe, 'por revisar', 'por revisar') : 'Al día'}</span></span><div class="aud-ct-t"><b>${esc(mesTxt(k))}</b><small>${pl(R.ex.length, 'caso', 'casos')} · revisado el ${esc(fdl(R.en))}</small></div><div class="aud-ct-acc">${k === Z.mes ? '' : bt('Abrir', `data-pa-ir="${k}"`, 'Abre las pruebas de ' + mesTxt(k).toLowerCase())}</div></div>`; }).join('')}</section>`;
  }

  function abrirExp(cn, keys, uno) {
    const P = X0(Z.S), ym = Z.mes, m0 = uno ? P.mk[ym + '|' + keys[0]] || {} : {}, R = P.run[ym], x0 = uno ? R.ex.find(x => x.k === keys[0]) : null, e2 = ed() && !(m0 && m0.hal);
    const f = A.abrirHoja(uno ? 'Explicación del caso' : `Explicar ${pl(keys.length, 'caso', 'casos')}`, `<div class="erp-hoja-cuerpo">${x0 ? `<p><b>${esc(x0.t)}</b><br>${esc(x0.d)}</p>` : ''}<label class="erp-campo"><span>Explicación y soporte revisado</span><textarea data-x rows="5" ${e2 ? '' : 'disabled'} placeholder="Por ejemplo: son dos compras distintas, se vieron las órdenes de compra 1234 y 1235 autorizadas por gerencia.">${esc(m0.nota || '')}</textarea></label></div><div class="erp-hoja-pie">${uno && m0.est === 'exp' && e2 ? '<button type="button" class="m-btn m-btn-secundario" data-x-quita title="Regresa el caso a «Por revisar»">Quitar la explicación</button>' : ''}<button type="button" class="m-btn m-btn-secundario" data-x-no title="Cierra sin guardar">Cancelar</button>${e2 ? '<button type="button" class="m-btn m-btn-primario" data-x-ok title="Guarda la explicación y marca el caso como explicado">Guardar</button>' : ''}</div>`);
    f.querySelector('[data-x-no]').addEventListener('click', () => cerrarH(f));
    const bq = f.querySelector('[data-x-quita]'); if (bq) bq.addEventListener('click', async () => { const k = ym + '|' + keys[0], ant = P.mk[k]; delete P.mk[k]; if (!(await enCola())) { P.mk[k] = ant; return; } cerrarH(f); quieto(cn, () => dibujar(cn)); });
    const ok = f.querySelector('[data-x-ok]'); if (ok) ok.addEventListener('click', async () => {
      const n = f.querySelector('[data-x]').value.trim(); if (!n) { A.aviso('Escribe la explicación y qué soporte se revisó.'); return; }
      const ant = {}; keys.forEach(k => { const kk = ym + '|' + k; ant[kk] = P.mk[kk]; P.mk[kk] = { est: 'exp', nota: n, f: hoy(), por: A.iniciales(), porN: (A.S.yo && A.S.yo.usuario) || A.iniciales() }; });
      if (!(await enCola())) { Object.entries(ant).forEach(([k, v]) => { if (v) P.mk[k] = v; else delete P.mk[k]; }); return; }
      keys.forEach(k => Z.sel.delete(k)); cerrarH(f); quieto(cn, () => dibujar(cn));
    });
  }

  function abrirCfg(cn) {
    const P = X0(Z.S), C = P.cfg, campos = [['lim', 'Límite de autorización de una compra (Q)', 'Para «Posible fraccionamiento»'], ['nuevo', 'Compras de un proveedor nuevo desde (Q)', 'Para «Proveedores nuevos»'], ['redondo', 'Montos redondos desde (Q)', 'Para «Compras por montos redondos»'], ['conc', 'Concentración en un proveedor, más de (%)', 'Para «Concentración en un proveedor»'], ['cf', 'Venta a consumidor final desde (Q)', 'La SAT pide NIT o CUI desde este monto'], ['ncre', 'Notas de crédito, más de (% de las ventas)', 'Para «Notas de crédito de venta altas»']];
    const f = A.abrirHoja('Montos de las pruebas', `<div class="erp-hoja-cuerpo"><p class="m-texto-suave">Ajústalos a la política de este cliente. Se usan desde la próxima revisión.</p><div class="erp-campos-2">${campos.map(([k, l, s]) => `<label class="erp-campo"><span>${esc(l)}</span><input type="number" min="0" step="any" data-c="${k}" value="${esc(C[k])}"><small class="m-texto-suave">${esc(s)}</small></label>`).join('')}</div></div><div class="erp-hoja-pie"><button type="button" class="m-btn m-btn-secundario" data-x-def title="Vuelve a poner los montos sugeridos">Montos sugeridos</button><button type="button" class="m-btn m-btn-secundario" data-x-no title="Cierra sin guardar">Cancelar</button><button type="button" class="m-btn m-btn-primario" data-x-ok title="Guarda los montos">Guardar</button></div>`);
    f.querySelector('[data-x-no]').addEventListener('click', () => cerrarH(f));
    f.querySelector('[data-x-def]').addEventListener('click', () => f.querySelectorAll('[data-c]').forEach(i => { i.value = CFG0[i.dataset.c]; }));
    f.querySelector('[data-x-ok]').addEventListener('click', async () => {
      const v = {}; let mal = ''; f.querySelectorAll('[data-c]').forEach(i => { const n = Number(i.value); if (!(n >= 0) || i.value === '') mal = 'Revisa los montos: deben ser números de 0 en adelante.'; v[i.dataset.c] = n; });
      if (mal) { A.aviso(mal); return; } const ant = P.cfg; P.cfg = v; if (!(await enCola())) { P.cfg = ant; return; } cerrarH(f); A.aviso('Guardado. Usa «Volver a revisar» para aplicar los montos nuevos.', 7000); quieto(cn, () => dibujar(cn));
    });
  }

  function enlazar(cn) {
    const raiz = cn.querySelector('[data-pa]'); if (!raiz) return;
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b || b.disabled || !raiz.contains(b)) return; const ds = b.dataset, P = X0(Z.S);
      if (ds.paMes !== undefined) { Z.mes = +ds.paMes === 0 ? hoy().slice(0, 7) : mesMas(Z.mes, +ds.paMes); Z.sel = new Set(); quieto(cn, () => dibujar(cn)); return; }
      if (ds.paIr) { Z.mes = ds.paIr; Z.sel = new Set(); quieto(cn, () => dibujar(cn)); return; }
      if (ds.paVer !== undefined) { Z.ver = ds.paVer; quieto(cn, () => dibujar(cn)); return; }
      if ('paCorrer' in ds) { await ejecutar(cn); return; }
      if ('paCfg' in ds) { abrirCfg(cn); return; }
      if (ds.paExp) { abrirExp(cn, [ds.paExp], true); return; }
      if ('paExpmas' in ds) { const R = P.run[Z.mes]; abrirExp(cn, R.ex.filter(x => Z.sel.has(x.k) && estX(P, Z.mes, x) === 'pend').map(x => x.k), false); return; }
      if (ds.paHal) { const R = P.run[Z.mes], x = R && R.ex.find(y => y.k === ds.paHal); if (!x) return; const h = crearHal(Z.S, Object.assign({ ym: Z.mes }, x)), kk = Z.mes + '|' + x.k, ant = P.mk[kk]; P.mk[kk] = { est: 'hal', hal: h.id, f: hoy(), por: A.iniciales() }; if (!(await enCola())) { IN().I(Z.S).hal = IN().I(Z.S).hal.filter(y => y.id !== h.id); if (ant) P.mk[kk] = ant; else delete P.mk[kk]; return; } Z.sel.delete(x.k); quieto(cn, () => dibujar(cn)); A.aviso(`Hallazgo ${h.n} creado. Complétalo en «Hallazgos y plan de acción».`, 7000); return; }
    });
    raiz.addEventListener('change', e => {
      const t = e.target, P = X0(Z.S);
      if (t.dataset.paSel) { if (t.checked) Z.sel.add(t.dataset.paSel); else Z.sel.delete(t.dataset.paSel); quieto(cn, () => dibujar(cn)); return; }
      if ('paTodas' in t.dataset) { const R = P.run[Z.mes], q = nrm(Z.q); R.ex.filter(x => estX(P, Z.mes, x) === 'pend' && (!Z.ver || Z.ver === 'pend') && (!q || nrm(x.t + ' ' + x.d + ' ' + (x.nit || '')).includes(q))).forEach(x => { if (t.checked) Z.sel.add(x.k); else Z.sel.delete(x.k); }); quieto(cn, () => dibujar(cn)); }
    });
    let tq = null; raiz.addEventListener('input', e => { if (!('paQ' in e.target.dataset)) return; Z.q = e.target.value; clearTimeout(tq); tq = setTimeout(() => { const pos = e.target.selectionStart; quieto(cn, () => dibujar(cn)); const i = raiz.querySelector('[data-pa-q]'); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (x) { } } }, 250); });
  }

  async function pintar(cn) {
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a && a.enfoque === 'interna') await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    const ir = '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-aud-ir="aud-auditorias" title="Abre la lista de tus auditorías">Ir a Mis auditorías</button>';
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app">${heroe('M ONE Assurance', 'Abre una auditoría', 'Escoge en «Mis auditorías» la de M ONE Assurance (auditoría interna) que vas a trabajar.', ir)}</div>`; return; }
    if (a.enfoque !== 'interna') { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app">${heroe('M ONE Assurance', 'Esta auditoría es externa', 'Las pruebas automáticas son de M ONE Assurance, la auditoría interna. Abre la auditoría interna del cliente en «Mis auditorías».', ir)}</div>`; return; }
    const P = X0(Z.S);
    if (!Z.mes) { const ul = Object.keys(P.run).sort().pop(); Z.mes = ul || mesMas(hoy().slice(0, 7), -1); }
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="aud-app aud-ct aud-pa" data-pa></div>';
    dibujar(cn); enlazar(cn);
    const sem = 7 * 864e5, act = hoy().slice(0, 7), ant = mesMas(act, -1), viejo = k => !P.run[k] || Date.now() - Date.parse(P.run[k].en) > sem;
    if (ed() && A.docsERP && A.cliDe(a.cliente_id) && [ant, act].some(viejo)) { const m0 = Z.mes; for (const k of [ant, act]) if (viejo(k)) { Z.mes = k; await ejecutar(cn, true); } Z.mes = m0; if (cn.querySelector('[data-pa]')) quieto(cn, () => dibujar(cn)); }
  }
  function datosMesa(S) {
    const P = S && S.int && S.int.pauto; if (!P || !P.run) return null;
    return Object.keys(P.run).sort().slice(-2).map(ym => ({ mes: ym, casos: P.run[ym].ex.map(x => ({ prueba: PRn[x.p] ? PRn[x.p][1] : x.p, caso: x.t, detalle: x.d, monto: x.m, estado: estX(P, ym, x) })) }));
  }
  function estado(S) { const P = S && S.int && S.int.pauto; return { revisado: !!(P && P.run && Object.keys(P.run).length), pendientes: P && P.run ? Object.keys(P.run).reduce((n, ym) => n + P.run[ym].ex.filter(x => estX(P, ym, x) === 'pend').length, 0) : 0 }; }
  function iniciar(api) { A = api; }
  const MOD = { iniciar, pintar };
  window.MonterrosoAudVistas = window.MonterrosoAudVistas || {};
  window.MonterrosoAudVistas['aud-pauto'] = MOD;
  return { iniciar, pintar, estado, datosMesa, correr, feriados, _Z: Z };
})();
