window.MonterrosoAudCtl = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, cola: null, tab: 'sem', sem: null, mes: null, ff: '', q: '', vq: false, sel: new Set() };
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc;
  const IN = () => window.MonterrosoAudInt;
  const VS = () => window.MonterrosoAudVis;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const MC = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const FREC = [['sem', 'Cada semana', 'Semanal'], ['qui', 'Cada 2 semanas', 'Quincenal'], ['mes', 'Cada mes', 'Mensual'], ['tri', 'Cada trimestre', 'Trimestral']];
  const RES = { ok: ['ok', 'Conforme'], exc: ['mal', 'Con excepciones'], no: ['medio', 'No se hizo'], pend: ['', 'Por hacer'], atr: ['mal', 'Atrasado'] };
  const PLANT = {
    teso: [['Arqueo de caja chica', 'sem', 'Contar el efectivo y los vales de caja chica contra el fondo autorizado, en presencia del encargado, y firmar el acta.', 'Acta de arqueo firmada', true], ['Arqueo sorpresa de caja general', 'mes', 'Contar sin aviso el efectivo y los cheques recibidos del día y compararlos con el corte del sistema.', 'Acta de arqueo y corte del sistema', true], ['Conciliación bancaria revisada', 'mes', 'Revisar que cada cuenta esté conciliada al cierre, que las partidas en tránsito tengan menos de 30 días y que la conciliación la firme otra persona.', 'Conciliación firmada y estado de cuenta', true], ['Depósitos íntegros y a tiempo', 'sem', 'Comparar los cobros de la semana con las boletas de depósito: completos y a más tardar el día hábil siguiente.', 'Boletas de depósito y reporte de cobros', false], ['Cheques anulados y en circulación', 'mes', 'Revisar que los cheques anulados estén completos y los de más de 60 días en circulación tengan explicación.', 'Talonario y listado de cheques', false]],
    ventas: [['Correlativo y anulaciones de facturas FEL', 'sem', 'Revisar en la agencia virtual que no falten números y que cada anulación tenga su motivo y autorización.', 'Reporte de facturas emitidas y anuladas', true], ['Descuentos y notas de crédito autorizados', 'mes', 'Revisar que cada descuento fuera de lista y cada nota de crédito tengan la autorización de quien corresponde.', 'Notas de crédito y autorizaciones', true], ['Antigüedad de cuentas por cobrar', 'mes', 'Revisar los saldos de más de 60 y 90 días, su gestión de cobro y si necesitan estimación.', 'Reporte de antigüedad de saldos', false], ['Límites de crédito respetados', 'mes', 'Revisar que ninguna venta al crédito haya pasado el límite aprobado del cliente sin autorización.', 'Reporte de límites y ventas al crédito', false]],
    compras: [['Compras con cotizaciones y autorización', 'mes', 'Tomar una muestra de compras del mes: requisición, cotizaciones y autorización según el monto.', 'Expedientes de compra de la muestra', true], ['Recepción contra orden de compra', 'sem', 'Comparar lo recibido en bodega con la orden de compra y la factura: cantidades, precios y firmas.', 'Órdenes, notas de recepción y facturas', false], ['Proveedores nuevos verificados', 'mes', 'Revisar que cada proveedor nuevo tenga NIT válido en la SAT, cuenta bancaria a su nombre y autorización.', 'Ficha del proveedor y constancia del RTU', false], ['Retenciones emitidas a tiempo', 'mes', 'Revisar que cada retención de IVA e ISR del mes se emitió y se entregó dentro del plazo.', 'Constancias de retención', false]],
    nomina: [['Planilla contra altas y bajas', 'mes', 'Comparar la planilla del mes con las altas, bajas y cambios de salario autorizados por recursos humanos.', 'Planilla y movimientos autorizados', true], ['Horas extra autorizadas', 'qui', 'Revisar que las horas extra pagadas tengan la autorización previa del jefe y el registro de asistencia.', 'Autorizaciones y control de asistencia', false], ['IGSS y planilla electrónica a tiempo', 'mes', 'Revisar que la planilla del IGSS se presentó y pagó dentro del plazo.', 'Recibo del IGSS', true], ['Prestaciones calculadas bien', 'tri', 'Recalcular una muestra de indemnizaciones, vacaciones, aguinaldo y Bono 14 pagados.', 'Hojas de cálculo y finiquitos', false]],
    fiscal: [['Declaraciones y pagos a tiempo', 'mes', 'Revisar que el IVA, el ISR, el ISO y las retenciones del mes se presentaron y pagaron dentro del plazo.', 'Formularios y boletas de pago', true], ['Libros al día', 'mes', 'Revisar que los libros de compras, ventas y contables estén operados al día.', 'Libros impresos o electrónicos', false], ['Buzón de la SAT revisado', 'sem', 'Revisar las notificaciones de la agencia virtual y que cada requerimiento tenga respuesta a tiempo.', 'Captura del buzón y respuestas', false]],
    inv: [['Conteo cíclico de artículos de mayor valor', 'sem', 'Contar una muestra de los artículos de mayor valor o rotación y comparar con el sistema.', 'Hoja de conteo firmada', true], ['Ajustes de inventario autorizados', 'mes', 'Revisar que cada ajuste del mes tenga su causa y la autorización de quien corresponde.', 'Reporte de ajustes y autorizaciones', true], ['Producto vencido o dañado', 'mes', 'Revisar que el producto vencido, dañado u obsoleto esté separado, registrado y con su baja autorizada.', 'Actas de baja', false]],
    act: [['Altas y bajas de activos autorizadas', 'tri', 'Revisar que cada compra, venta o baja de activo tenga autorización y esté registrada.', 'Facturas, actas y registro de activos', false], ['Inventario físico de activos', 'tri', 'Verificar una muestra de activos del registro contra su ubicación y estado.', 'Hoja de verificación', false]],
    ti: [['Respaldo probado', 'mes', 'Comprobar que el respaldo del mes existe y que se puede restaurar.', 'Bitácora y prueba de restauración', true], ['Usuarios dados de baja', 'mes', 'Revisar que las personas que salieron ya no tengan usuario activo en los sistemas.', 'Listado de usuarios y bajas de personal', true], ['Accesos con permisos altos', 'tri', 'Revisar quién tiene permisos de administrador y si todavía los necesita.', 'Listado de permisos', false]],
    gob: [['Acuerdos de la junta con seguimiento', 'mes', 'Revisar que cada acuerdo de la junta o la gerencia tenga responsable, fecha y avance.', 'Actas y control de acuerdos', false], ['Libro de actas al día', 'tri', 'Revisar que las actas de asamblea y de junta estén asentadas y firmadas.', 'Libro de actas', false]],
    legal: [['Permisos y licencias vigentes', 'tri', 'Revisar que las patentes, licencias sanitarias, municipales y ambientales estén vigentes.', 'Copias de las licencias', false], ['Contratos por vencer', 'mes', 'Revisar los contratos que vencen en los próximos 60 días y su renovación.', 'Control de contratos', false]],
    fraude: [['Denuncias revisadas', 'mes', 'Revisar las denuncias o quejas recibidas y su seguimiento.', 'Bitácora de denuncias', false], ['Operaciones con partes relacionadas', 'tri', 'Revisar las operaciones con socios, familiares o empresas relacionadas: autorización y precios de mercado.', 'Listado y autorizaciones', false]],
    fin: [['Pagos de préstamos a tiempo', 'mes', 'Revisar que las cuotas de préstamos del mes se pagaron a tiempo y cuadran con el estado del banco.', 'Estados de cuenta del préstamo', false], ['Condiciones de los préstamos cumplidas', 'tri', 'Revisar los índices y condiciones que pide el banco en cada contrato de préstamo.', 'Contratos y cálculo de índices', false]],
    '': [['Procedimiento del área cumplido', 'mes', 'Tomar una muestra de operaciones del mes y revisar que siguieron el procedimiento escrito del área.', 'Muestra revisada', false]]
  };
  const KPL = [['Faltantes de caja', 'Q', 0, 'max', 'teso'], ['Partidas de conciliación con más de 30 días', 'núm.', 0, 'max', 'teso'], ['Días de cartera', 'días', 45, 'max', 'ventas'], ['Cartera vencida a más de 90 días', '%', 10, 'max', 'ventas'], ['Notas de crédito sobre ventas', '%', 3, 'max', 'ventas'], ['Diferencias de inventario en conteos', '%', 1, 'max', 'inv'], ['Compras sin cotizaciones', 'núm.', 0, 'max', 'compras'], ['Horas extra sobre la planilla', '%', 10, 'max', 'nomina'], ['Rotación de personal', '%', 5, 'max', 'nomina'], ['Declaraciones fuera de plazo', 'núm.', 0, 'max', 'fiscal'], ['Usuarios activos de personas que ya salieron', 'núm.', 0, 'max', 'ti']];
  const bt = (txt, data, title, cls, extra) => `<button type="button" class="m-btn ${cls || 'm-btn-secundario'} m-btn-sm" ${data} title="${esc(title)}" ${extra || ''}>${txt}</button>`;
  const lapiz = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
  const btL = (data, title, dis) => `<button type="button" class="m-icono-btn aud-in-lapiz" ${data} title="${esc(title)}" aria-label="${esc(title)}" ${dis ? 'disabled' : ''}>${lapiz}</button>`;
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se ? se.scrollTop : 0; fn(); if (se) se.scrollTop = y; };
  const ed = () => !!(Z.a && E().puedeEditar(Z.a));
  const nid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const pad = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const dd = f => { const [y, m, d] = String(f).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
  const mas = (f, n) => { const d = dd(f); d.setDate(d.getDate() + n); return iso(d); };
  const fdl = f => /^\d{4}-\d{2}-\d{2}/.test(String(f || '')) ? String(f).slice(0, 10).split('-').reverse().join('/') : '';
  const hoy = () => A.hoyISO();
  const ahora = () => { const d = new Date(); return iso(d) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
  const pl = (n, u, v) => `${n} ${n === 1 ? u : v}`;
  const lunes = f => { const d = dd(f); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return iso(d); };
  const semIso = f => { const d = dd(f), t = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 3 - ((d.getDay() + 6) % 7)), y = t.getFullYear(), j = new Date(y, 0, 4); return { y, w: 1 + Math.round(((t - j) / 864e5 - 3 + ((j.getDay() + 6) % 7)) / 7), jue: iso(t) }; };
  const lunesDe = (y, w) => { const j = new Date(y, 0, 4); j.setDate(j.getDate() - ((j.getDay() + 6) % 7) + (w - 1) * 7); return iso(j); };
  const finMes = ym => { const [y, m] = ym.split('-').map(Number); return iso(new Date(y, m, 0)); };
  const mesTxt = ym => { const [y, m] = String(ym).split('-').map(Number); return `${MESES[m - 1]} ${y}`; };
  const mesMas = (ym, n) => { const [y, m] = ym.split('-').map(Number), d = new Date(y, m - 1 + n, 1); return d.getFullYear() + '-' + pad(d.getMonth() + 1); };
  const perDe = (fr, f) => { const s = semIso(f); if (fr === 'sem') return `${s.y}-S${pad(s.w)}`; if (fr === 'qui') return `${s.y}-Q${pad(Math.ceil(s.w / 2))}`; const [y, m] = String(f).split('-').map(Number); if (fr === 'tri') return `${y}-T${Math.ceil(m / 3)}`; return `${y}-${pad(m)}`; };
  const rango = k => {
    let x = /^(\d{4})-S(\d{2})$/.exec(k); if (x) { const l = lunesDe(+x[1], +x[2]); return [l, mas(l, 6)]; }
    x = /^(\d{4})-Q(\d{2})$/.exec(k); if (x) { const l = lunesDe(+x[1], +x[2] * 2 - 1); return [l, mas(l, 13)]; }
    x = /^(\d{4})-T(\d)$/.exec(k); if (x) { const m1 = (+x[2] - 1) * 3 + 1; return [`${x[1]}-${pad(m1)}-01`, finMes(`${x[1]}-${pad(m1 + 2)}`)]; }
    x = /^(\d{4})-(\d{2})$/.exec(k); if (x) return [k + '-01', finMes(k)];
    x = /^s:(.+)$/.exec(k); if (x) { const s = CT(Z.S).sorp.find(z => z.id === x[1]); return s ? [s.f, s.f] : [hoy(), hoy()]; }
    return [hoy(), hoy()];
  };
  const perTxt = k => { const [i, f] = rango(k); if (/^s:/.test(k)) return `Sorpresa del ${fdl(i)}`; if (/-S\d/.test(k)) return `Semana del ${fdl(i).slice(0, 5)} al ${fdl(f)}`; if (/-Q\d/.test(k)) return `Quincena del ${fdl(i).slice(0, 5)} al ${fdl(f)}`; if (/-T\d/.test(k)) return `${k.slice(-1)}.º trimestre de ${k.slice(0, 4)}`; return mesTxt(k); };
  const perCorto = k => { const [i] = rango(k); if (/^s:/.test(k)) return 'Sorpresa ' + fdl(i).slice(0, 5); if (/-S\d/.test(k)) return 'Sem. ' + fdl(i).slice(0, 5); if (/-Q\d/.test(k)) return 'Quinc. ' + fdl(i).slice(0, 5); if (/-T\d/.test(k)) return 'Trim. ' + k.slice(-1); return MC[+k.slice(5, 7) - 1]; };
  const mesDeKey = k => { const [i, f] = rango(k); if (/-S\d|-Q\d/.test(k)) return mas(i, 3).slice(0, 7); return (/-T\d/.test(k) ? f : i).slice(0, 7); };
  const fmt = (v, u) => { const n = Number(v); if (!isFinite(n)) return '—'; return u === 'Q' ? 'Q ' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : n.toLocaleString('en-US', { maximumFractionDigits: 2 }) + (u === '%' ? ' %' : u ? ' ' + u : ''); };
  const miembros = a => (a.miembros || []).filter(m => m && m.email && m.rol !== 'lector');
  const nomR = em => { const m = (Z.a.miembros || []).find(x => String(x.email || '').toLowerCase() === String(em || '').toLowerCase()); return m ? (m.nombre || m.email) : em || ''; };

  const CT = S => { const x = IN().I(S), c = x.ctl = x.ctl || {}; c.c = Array.isArray(c.c) ? c.c : []; c.r = c.r || {}; c.k = Array.isArray(c.k) ? c.k : []; c.kv = c.kv || {}; c.mes = c.mes || {}; c.sorp = Array.isArray(c.sorp) ? c.sorp : []; c.pend = c.pend || {}; if (c.avisar === undefined) c.avisar = true; return c; };
  const activos = S => CT(S).c.filter(c => !c.q);
  const areaDe = (S, id) => IN().I(S).u.find(x => x.id === id);
  const nomArea = (S, c) => c.aid ? ((areaDe(S, c.aid) || {}).n || c.area || 'Área quitada') : (c.area || 'Sin área');
  const frecTxt = f => (FREC.find(x => x[0] === f) || FREC[2])[2];
  const reg = (S, cid, k) => (CT(S).r[cid] || {})[k];
  const est = (S, c, k) => { const o = reg(S, c.id, k); if (o) return o.res; return rango(k)[1] < hoy() ? 'atr' : 'pend'; };
  const chipE = (e, extra) => `<span class="aud-chip ${RES[e][0]}" ${extra || ''}>${RES[e][1]}</span>`;
  const desde = c => c.desde || String(c.en || '').slice(0, 10) || '0000-00-00';
  const persMes = (S, c, ym) => {
    let out = [];
    if (c.frec === 'mes') out = [ym]; else if (c.frec === 'tri') out = +ym.slice(5) % 3 === 0 ? [`${ym.slice(0, 4)}-T${+ym.slice(5) / 3}`] : [];
    else { for (let f = ym + '-01'; f <= finMes(ym); f = mas(f, 1)) { if (dd(f).getDay() !== 4) continue; const s = semIso(f); if (c.frec === 'qui' && s.w % 2 === 0) continue; out.push(perDe(c.frec, f)); } }
    out = out.filter(k => rango(k)[1] >= desde(c));
    CT(S).sorp.filter(s => s.cid === c.id && s.f.slice(0, 7) === ym).forEach(s => out.push('s:' + s.id));
    return out;
  };
  const kriFuera = (k, v) => v !== undefined && v !== null && v !== '' && isFinite(+v) && (k.dir === 'min' ? +v < +k.lim : +v > +k.lim);
  const kv = (S, k, ym) => (CT(S).kv[k.id] || {})[ym];

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (!Z.a || Z.a.id !== a.id) { Z.tab = 'sem'; Z.sem = null; Z.mes = null; Z.ff = ''; Z.q = ''; Z.vq = false; Z.sel = new Set(); }
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} }; CT(Z.S);
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };
  const cerrarH = f => { const fo = f.closest('.erp-hoja-fondo'); (fo || f).remove(); };

  async function sincPend() {
    const S = Z.S, X = CT(S), a = Z.a; if (!A.pendAud || !ed()) return false;
    const em = new Set(miembros(a).map(m => String(m.email).toLowerCase())), h = hoy(), quiere = {};
    if (X.avisar) activos(S).forEach(c => { const r = String(c.resp || '').toLowerCase(); if (!em.has(r)) return; const k = perDe(c.frec, c.frec === 'mes' || c.frec === 'tri' ? h : h); if (rango(k)[0] > h || reg(S, c.id, k)) return; quiere[c.id + '|' + k] = { em: r, c, k }; });
    let cambio = false, err = '';
    for (const key of new Set(Object.keys(X.pend).concat(Object.keys(quiere)))) {
      const ya = X.pend[key], q = quiere[key];
      try {
        if (!q) { if (ya) { const [cid, k] = key.split('|'), hecho = !!reg(S, cid, k); await A.pendAud(hecho ? { id: ya.id, estado: 'hecho' } : { id: ya.id, borrar: true }); delete X.pend[key]; cambio = true; } continue; }
        if (ya && ya.em === q.em) continue;
        if (ya) await A.pendAud({ id: ya.id, borrar: true });
        const r = await A.pendAud({ id: null, email: q.em, titulo: `M ONE Assurance · ${a.entidad}: ${q.c.n}`, detalle: `${perTxt(q.k)}. ${q.c.proc || ''} Se registra en AuditOS › Auditoría interna › Control semanal y mensual.`, cliente_id: a.cliente_id, fecha_limite: rango(q.k)[1] });
        if (r && r.id) { X.pend[key] = { id: r.id, em: q.em }; cambio = true; }
      } catch (x) { err = x.message || String(x); }
    }
    if (err) A.aviso('No se pudo avisar en Mi día: ' + err, 8000);
    return cambio;
  }

  const heroe = (eti, h2, p, extra) => `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">${eti}</span><h2>${h2}</h2><p>${p}</p></div>${extra ? `<div class="aud-heroe-b">${extra}</div>` : ''}</section>`;
  const T = 'Control semanal y mensual';
  async function pintar(cn) {
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a && a.enfoque === 'interna') await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    const ir = '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-aud-ir="aud-auditorias" title="Abre la lista de tus auditorías">Ir a Mis auditorías</button>';
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app">${heroe('M ONE Assurance', 'Abre una auditoría', 'Escoge en «Mis auditorías» la de M ONE Assurance (auditoría interna) que vas a trabajar.', ir)}</div>`; return; }
    if (a.enfoque !== 'interna') { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app">${heroe('M ONE Assurance', 'Esta auditoría es externa', 'El control semanal y mensual es de M ONE Assurance, la auditoría interna. Abre la auditoría interna del cliente en «Mis auditorías».', ir)}</div>`; return; }
    if (!Z.sem) Z.sem = lunes(hoy()); if (!Z.mes) Z.mes = hoy().slice(0, 7);
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="aud-app aud-ct" data-ct></div>';
    dibujar(cn); enlazar(cn);
    if (await sincPend()) await enCola();
  }

  function dibujar(cn) {
    const S = Z.S, a = Z.a, X = CT(S), AC = activos(S);
    const tabs = [['sem', 'Semana'], ['ctl', `Controles (${AC.length})`], ['kri', `Indicadores (${X.k.filter(k => !k.q).length})`], ['mes', 'Cierre del mes']];
    const cab = heroe(`M ONE Assurance · ${esc(a.entidad)}`, T, 'Los controles clave del cliente que se revisan cada semana o cada mes, sus indicadores de riesgo y el cierre de cada mes con su informe a la gerencia. Lo que sale mal pasa a «Hallazgos y plan de acción».');
    const ch = `<div class="erp-chips aud-ct-tabs" role="tablist" aria-label="Partes del control">${tabs.map(([k, n]) => `<button type="button" class="m-chip" role="tab" aria-selected="${Z.tab === k}" aria-pressed="${Z.tab === k}" data-ct-tab="${k}" title="Abre «${esc(n.replace(/ \(\d+\)$/, ''))}»">${esc(n)}</button>`).join('')}</div>`;
    const cuerpo = !AC.length && Z.tab !== 'kri' ? htmlVacio() : Z.tab === 'ctl' ? htmlCtl() : Z.tab === 'kri' ? htmlKri() : Z.tab === 'mes' ? htmlMes() : htmlSem();
    cn.querySelector('[data-ct]').innerHTML = cab + ch + cuerpo + (ed() ? '' : '<p class="m-texto-suave">Solo ver: no eres parte del equipo o tu rol es «Solo ver».</p>');
  }
  function htmlVacio() {
    const e2 = ed(), u = IN().I(Z.S).u.filter(x => !x.q).length;
    return `<section class="aud-card aud-ct-vacio"><h3>Todavía no hay controles</h3><p>${u ? `Con las ${u} áreas del universo se sugieren los controles que se revisan cada semana, cada 2 semanas, cada mes o cada trimestre. Los puedes cambiar después.` : 'Primero arma el universo de auditoría con sus áreas; con eso se sugieren los controles. También puedes crear uno a mano.'}</p>
      <div class="aud-ct-bot">${u ? bt('Sugerir controles del universo', 'data-ct-sug', 'Abre la lista de controles sugeridos para las áreas del universo; escoges cuáles agregar', 'm-btn-primario', e2 ? '' : 'disabled') : bt('Ir al universo', 'data-aud-ir="aud-universo"', 'Abre el universo de auditoría', 'm-btn-primario')}${bt('＋ Control nuevo', 'data-ct-nuevo', 'Crea un control a mano', '', e2 ? '' : 'disabled')}</div></section>`;
  }
  const kp = (l, v, s, cls) => `<div class="aud-card aud-kpi ${cls || ''}"><span class="aud-eti">${l}</span><b>${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;

  function itemsSemana(S, lun) {
    const s = semIso(lun), jue = s.jue, ym = jue.slice(0, 7), dom = mas(lun, 6), out = [];
    activos(S).forEach(c => {
      if (desde(c) > dom) return;
      if (c.frec === 'sem') out.push({ c, k: perDe('sem', lun), g: 'sem' });
      else if (c.frec === 'qui') { const k = perDe('qui', lun); out.push({ c, k, g: 'sem' }); }
      else if (c.frec === 'mes') out.push({ c, k: ym, g: 'mes' });
      else if (+ym.slice(5) % 3 === 0) out.push({ c, k: perDe('tri', jue), g: 'tri' });
    });
    CT(S).sorp.filter(z => z.f >= lun && z.f <= dom).forEach(z => { const c = CT(S).c.find(x => x.id === z.cid); if (c) out.push({ c, k: 's:' + z.id, g: 'sorp', z }); });
    return out;
  }
  const filaReg = (S, it, e2, cerr) => {
    const { c, k } = it, e = est(S, c, k), o = reg(S, c.id, k), H = o && o.hal ? IN().I(S).hal.find(h => h.id === o.hal && !h.q) : null;
    const acc = !o ? (e2 && !cerr ? bt('Conforme', `data-ct-ok="${esc(c.id)}" data-ct-k="${esc(k)}"`, 'Lo registra conforme, con tu nombre y la fecha de hoy') + bt('Registrar', `data-ct-reg="${esc(c.id)}" data-ct-k="${esc(k)}"`, 'Registra el resultado con nota y evidencia: conforme, con excepciones o no se hizo') : '')
      : `${o.res === 'exc' ? (H ? bt(`Hallazgo ${esc(H.n)}`, 'data-aud-ir="aud-ihal"', 'Abre «Hallazgos y plan de acción»') : e2 ? bt('Pasar a hallazgo', `data-ct-hal="${esc(c.id)}" data-ct-k="${esc(k)}"`, 'Crea el hallazgo con la condición, el criterio y la evidencia de este control', 'm-btn-primario') : '') : ''}${btL(`data-ct-reg="${esc(c.id)}" data-ct-k="${esc(k)}"`, e2 && !cerr ? 'Cambia lo registrado' : 'Ve lo registrado', false)}`;
    return `<div class="aud-ct-fila"><span class="aud-ct-c">${chipE(e)}</span><div class="aud-ct-t"><b>${esc(c.n)}${c.clave ? ' <span class="aud-chip" title="Control clave">Clave</span>' : ''}</b><small>${esc(nomArea(S, c))} · ${esc(perTxt(k))}${c.resp || c.respTxt ? ' · lo hace ' + esc(c.resp ? nomR(c.resp) : c.respTxt) : ''}${o ? ` · ${esc(o.porN || o.por || '')} el ${esc(fdl(o.f))}` : ''}</small>${o && o.n ? `<small class="aud-ct-n">${esc(o.n)}</small>` : ''}</div><div class="aud-ct-acc">${acc}</div></div>`;
  };
  function accionesSemana(S, dom) {
    return IN().I(S).hal.filter(h => !h.q).flatMap(h => (h.acc || []).filter(c => !c.q && (c.estado === 'abierto' || c.estado === 'proceso') && c.fecha && c.fecha <= dom).map(c => ({ h, c })));
  }
  function htmlSem() {
    const S = Z.S, X = CT(S), e2 = ed(), lun = Z.sem, dom = mas(lun, 6), L = itemsSemana(S, lun), ym = semIso(lun).jue.slice(0, 7), cerr = !!(X.mes[ym] || {}).cerrado;
    const n = { hecho: 0, exc: 0, falta: 0 }; L.forEach(it => { const e = est(S, it.c, it.k); if (e === 'ok') n.hecho++; else if (e === 'exc') { n.hecho++; n.exc++; } else if (e !== 'no') n.falta++; });
    const AC = accionesSemana(S, dom), KF = X.k.filter(k => !k.q && kriFuera(k, kv(S, k, ym)));
    const nav = `<div class="aud-ct-nav">${bt('‹ Anterior', 'data-ct-sem="-7"', 'Va a la semana anterior')}<b>Semana del ${esc(fdl(lun).slice(0, 5))} al ${esc(fdl(dom))}</b>${bt('Siguiente ›', 'data-ct-sem="7"', 'Va a la semana siguiente')}${lun !== lunes(hoy()) ? bt('Esta semana', 'data-ct-sem="0"', 'Regresa a la semana de hoy') : ''}</div>`;
    const kpis = `<div class="aud-kpis">${kp('Por hacer', n.falta, n.falta ? 'Controles sin registrar esta semana' : 'Nada pendiente', n.falta ? 'aud-ct-k-av' : '')}${kp('Hechos', n.hecho, `de ${L.length} programados`)}${kp('Con excepciones', n.exc, n.exc ? 'Revisa si pasan a hallazgo' : 'Ninguna')}${kp('Acciones que vencen', AC.length, AC.length ? 'Vencidas o vencen esta semana' : 'Ninguna')}${kp('Indicadores fuera', KF.length, mesTxt(ym))}</div>`;
    const G = [['sem', 'De la semana'], ['mes', `Del mes · ${mesTxt(ym)}`], ['tri', 'Del trimestre'], ['sorp', 'Revisiones sorpresa']];
    const grupos = G.map(([g, t]) => { const l = L.filter(it => it.g === g); return l.length ? `<div class="aud-ct-g"><h4>${esc(t)}</h4>${l.map(it => filaReg(S, it, e2, cerr)).join('')}</div>` : ''; }).join('');
    const lista = `<section class="aud-card"><div class="aud-in-lcab"><h3>Controles de la semana</h3><div class="aud-ct-bot">${bt('Sortear una revisión sorpresa', 'data-ct-sorteo', 'Escoge al azar un control y un día de esta semana para revisarlo sin aviso', '', e2 && !cerr ? '' : 'disabled')}</div></div>${cerr ? `<p class="erp-rtu-avisos">${esc(mesTxt(ym))} está cerrado: para registrar, reábrelo en «Cierre del mes».</p>` : ''}${grupos || '<p class="m-texto-suave">No hay controles programados esta semana.</p>'}</section>`;
    const acc = AC.length ? `<section class="aud-card"><div class="aud-in-lcab"><h3>Plan de acción: vencidas y que vencen esta semana</h3>${bt('Abrir hallazgos', 'data-aud-ir="aud-ihal"', 'Abre «Hallazgos y plan de acción» para darles seguimiento')}</div>${AC.map(({ h, c }) => `<div class="aud-ct-fila"><span class="aud-ct-c"><span class="aud-chip ${c.fecha < hoy() ? 'mal' : 'medio'}">${c.fecha < hoy() ? 'Vencida' : 'Vence'}</span></span><div class="aud-ct-t"><b>${esc(c.accion || 'Acción sin texto')}</b><small>Hallazgo ${esc(h.n)}: ${esc(h.titulo)} · ${esc(c.resp || 'sin responsable')} · ${esc(fdl(c.fecha))}</small></div><div class="aud-ct-acc"></div></div>`).join('')}</section>` : '';
    const kri = KF.length ? `<section class="aud-card"><div class="aud-in-lcab"><h3>Indicadores fuera del límite · ${esc(mesTxt(ym))}</h3>${bt('Ver indicadores', 'data-ct-tab="kri"', 'Abre los indicadores de riesgo')}</div>${KF.map(k => `<div class="aud-ct-fila"><span class="aud-ct-c"><span class="aud-chip mal">Fuera</span></span><div class="aud-ct-t"><b>${esc(k.n)}</b><small>${esc(fmt(kv(S, k, ym), k.u))} · límite ${k.dir === 'min' ? 'mínimo' : 'máximo'} ${esc(fmt(k.lim, k.u))}</small></div><div class="aud-ct-acc"></div></div>`).join('')}</section>` : '';
    return nav + kpis + lista + acc + kri;
  }

  function htmlCtl() {
    const S = Z.S, X = CT(S), e2 = ed(), Q = X.c.filter(c => c.q), V = Z.vq ? Q : activos(S), q = nrm(Z.q);
    const F = [['', 'Todos'], ...FREC.map(f => [f[0], f[2] === 'Semanal' ? 'Semanales' : f[2] === 'Quincenal' ? 'Quincenales' : f[2] === 'Mensual' ? 'Mensuales' : 'Trimestrales'])];
    const L = V.filter(c => (!Z.ff || c.frec === Z.ff) && (!q || nrm(c.n + ' ' + nomArea(S, c) + ' ' + (c.proc || '')).includes(q)));
    const cum = c => { const ms = [0, -1, -2].map(n => mesMas(hoy().slice(0, 7), n)), ks = ms.flatMap(m => persMes(S, c, m)).filter(k => rango(k)[1] < hoy() || reg(S, c.id, k)); if (!ks.length) return ''; const h = ks.filter(k => { const o = reg(S, c.id, k); return o && o.res !== 'no'; }).length; return `${Math.round(h * 100 / ks.length)} % hecho en 3 meses`; };
    const top = `<section class="aud-card"><div class="aud-in-lcab"><h3>Controles del cliente</h3><div class="aud-ct-bot">${bt('Sugerir controles del universo', 'data-ct-sug', 'Abre la lista de controles sugeridos para las áreas del universo; escoges cuáles agregar', '', e2 ? '' : 'disabled')}${bt('＋ Control nuevo', 'data-ct-nuevo', 'Crea un control a mano', 'm-btn-primario', e2 ? '' : 'disabled')}</div></div>
      <label class="aud-ct-av"><input type="checkbox" data-ct-avisar ${X.avisar ? 'checked' : ''} ${e2 ? '' : 'disabled'}> Avisar en Mi día a cada responsable del equipo el control que le toca en el periodo</label>
      <div class="aud-ct-nav">${(V.length > 10 ? `<label class="erp-buscar-local aud-ct-q"><span class="sr-only">Buscar control o área</span><input type="search" data-ct-q value="${esc(Z.q)}" placeholder="Buscar control o área" autocomplete="off"></label>` : '')}<div class="erp-chips" role="group" aria-label="Frecuencia">${F.map(([k, n]) => `<button type="button" class="m-chip" aria-pressed="${Z.ff === k}" data-ct-ff="${k}" title="Muestra ${esc(n.toLowerCase())}">${esc(n)}</button>`).join('')}${Q.length || Z.vq ? `<button type="button" class="m-chip" aria-pressed="${Z.vq}" data-ct-vq title="${Z.vq ? 'Regresa a los controles activos' : 'Muestra los controles quitados'}">Quitados (${Q.length})</button>` : ''}</div></div>
      ${e2 && L.length ? `<div class="aud-ct-masa"><label><input type="checkbox" data-ct-todas ${L.every(c => Z.sel.has(c.id)) ? 'checked' : ''}> Marcar todas</label>${Z.sel.size ? `<span>${pl(Z.sel.size, 'marcado', 'marcados')}</span>${Z.vq ? bt('Regresarlos', 'data-ct-mregresa', 'Regresa los controles marcados a la lista activa') : bt('Cambiar frecuencia o responsable', 'data-ct-mcambia', 'Cambia la frecuencia o el responsable de los controles marcados') + bt('Quitar', 'data-ct-mquita', 'Quita los controles marcados; no se borra lo registrado')}` : ''}</div>` : ''}
      ${L.map(c => `<div class="aud-ct-fila">${e2 ? `<label class="aud-ct-c"><input type="checkbox" data-ct-sel="${esc(c.id)}" ${Z.sel.has(c.id) ? 'checked' : ''} aria-label="Marcar ${esc(c.n)}"></label>` : '<span class="aud-ct-c"></span>'}<div class="aud-ct-t"><b>${esc(c.n)}${c.clave ? ' <span class="aud-chip" title="Control clave">Clave</span>' : ''}</b><small>${esc(nomArea(S, c))} · ${esc(frecTxt(c.frec))}${c.resp || c.respTxt ? ' · lo hace ' + esc(c.resp ? nomR(c.resp) : c.respTxt) : ' · sin responsable'}${cum(c) ? ' · ' + esc(cum(c)) : ''}</small>${c.proc ? `<small class="aud-ct-n">${esc(c.proc)}</small>` : ''}</div><div class="aud-ct-acc">${btL(`data-ct-ed="${esc(c.id)}"`, e2 ? 'Cambia este control' : 'Ve este control', false)}</div></div>`).join('') || '<p class="m-texto-suave">No hay controles con ese filtro.</p>'}</section>`;
    return top;
  }

  function htmlKri() {
    const S = Z.S, X = CT(S), e2 = ed(), K = X.k.filter(k => !k.q), fin = Z.mes, ms = [-5, -4, -3, -2, -1, 0].map(n => mesMas(fin, n));
    const nav = `<div class="aud-ct-nav">${bt('‹ Anterior', 'data-ct-mes="-1"', 'Mueve los meses uno atrás')}<b>${esc(mesTxt(ms[0]))} a ${esc(mesTxt(fin))}</b>${bt('Siguiente ›', 'data-ct-mes="1"', 'Mueve los meses uno adelante')}</div>`;
    const card = k => { const vals = ms.map(m => kv(S, k, m)), ult = vals[5], ant = vals[4], tend = isFinite(+ult) && isFinite(+ant) && ult !== undefined && ant !== undefined && ult !== '' && ant !== '' ? (+ult > +ant ? '↑' : +ult < +ant ? '↓' : '=') : '';
      const fuera = kriFuera(k, ult), H = (X.kh || {})[k.id + '|' + fin], Hh = H ? IN().I(S).hal.find(h => h.id === H && !h.q) : null;
      return `<div class="aud-ct-fila"><span class="aud-ct-c">${fuera ? '<span class="aud-chip mal">Fuera</span>' : ult === undefined || ult === '' ? '<span class="aud-chip">Sin dato</span>' : '<span class="aud-chip ok">Dentro</span>'}</span><div class="aud-ct-t"><b>${esc(k.n)}${tend ? ` <span class="aud-ct-tend" title="Contra el mes anterior">${tend}</span>` : ''}</b><small>Límite ${k.dir === 'min' ? 'mínimo' : 'máximo'}: ${esc(fmt(k.lim, k.u))}${k.aid ? ' · ' + esc((areaDe(S, k.aid) || {}).n || '') : ''}</small><div class="aud-ct-kv">${ms.map((m, i) => `<span class="aud-chip ${kriFuera(k, vals[i]) ? 'mal' : ''}" title="${esc(mesTxt(m))}">${MC[+m.slice(5) - 1]} ${vals[i] === undefined || vals[i] === '' ? '—' : esc(fmt(vals[i], k.u))}</span>`).join('')}</div></div><div class="aud-ct-acc">${fuera ? (Hh ? bt(`Hallazgo ${esc(Hh.n)}`, 'data-aud-ir="aud-ihal"', 'Abre «Hallazgos y plan de acción»') : e2 ? bt('Pasar a hallazgo', `data-ct-khal="${esc(k.id)}"`, 'Crea el hallazgo porque el indicador pasó su límite este mes', 'm-btn-primario') : '') : ''}${btL(`data-ct-ked="${esc(k.id)}"`, e2 ? 'Cambia el indicador y anota sus valores' : 'Ve el indicador', false)}</div></div>`; };
    return nav + `<section class="aud-card"><div class="aud-in-lcab"><h3>Indicadores de riesgo</h3><div class="aud-ct-bot">${bt('Sugerir indicadores', 'data-ct-ksug', 'Abre la lista de indicadores sugeridos; escoges cuáles agregar', '', e2 ? '' : 'disabled')}${bt('＋ Indicador nuevo', 'data-ct-knuevo', 'Crea un indicador a mano', 'm-btn-primario', e2 ? '' : 'disabled')}</div></div><p class="m-texto-suave">Cada mes se anota el valor; si pasa el límite sale en rojo, en la semana y en el cierre del mes, y se puede pasar a hallazgo.</p>${K.map(card).join('') || '<p class="m-texto-suave">Todavía no hay indicadores. Toca «Sugerir indicadores» para empezar con los de siempre.</p>'}</section>`;
  }

  function resumenMes(S, ym) {
    const X = CT(S), filas = activos(S).map(c => ({ c, ks: persMes(S, c, ym) })).filter(x => x.ks.length), t = { prog: 0, ok: 0, exc: 0, no: 0, pend: 0 }, EXC = [];
    filas.forEach(({ c, ks }) => ks.forEach(k => { t.prog++; const e = est(S, c, k); if (e === 'ok') t.ok++; else if (e === 'exc') { t.exc++; EXC.push({ c, k, o: reg(S, c.id, k) }); } else if (e === 'no') t.no++; else t.pend++; }));
    const hechos = t.ok + t.exc, pct = t.prog ? Math.round(hechos * 100 / t.prog) : 0;
    const KR = X.k.filter(k => !k.q).map(k => ({ k, v: kv(S, k, ym) })), KF = KR.filter(x => kriFuera(x.k, x.v));
    const H = IN().I(S).hal.filter(h => !h.q && String(h.fecha || h.en || '').slice(0, 7) === ym), fm = finMes(ym);
    const VEN = IN().I(S).hal.filter(h => !h.q).flatMap(h => (h.acc || []).filter(c => !c.q && (c.estado === 'abierto' || c.estado === 'proceso') && c.fecha && c.fecha <= fm).map(c => ({ h, c })));
    return { filas, t, pct, EXC, KR, KF, H, VEN };
  }
  function textoBase(S, ym) {
    const R = resumenMes(S, ym), a = Z.a, t = R.t;
    const p = [`En ${mesTxt(ym).toLowerCase()} se programaron ${pl(t.prog, 'revisión', 'revisiones')} de ${pl(R.filas.length, 'control', 'controles')} de ${a.entidad}. Se hicieron ${t.ok + t.exc} (${R.pct} %): ${pl(t.ok, 'conforme', 'conformes')} y ${t.exc} con excepciones; ${t.no} no se hicieron y ${t.pend} quedaron pendientes.`];
    if (R.EXC.length) p.push('Excepciones encontradas:\n' + R.EXC.map(({ c, k, o }) => `• ${c.n} (${perTxt(k)}): ${(o && o.n) || 'sin nota'}`).join('\n'));
    if (R.KR.length) p.push('Indicadores de riesgo:\n' + R.KR.map(({ k, v }) => `• ${k.n}: ${v === undefined || v === '' ? 'sin dato' : fmt(v, k.u)} (límite ${k.dir === 'min' ? 'mínimo' : 'máximo'} ${fmt(k.lim, k.u)})${kriFuera(k, v) ? ', fuera del límite' : ''}`).join('\n'));
    p.push(R.H.length ? `Hallazgos nuevos del mes: ${R.H.map(h => `${h.n}. ${h.titulo}`).join('; ')}.` : 'No hubo hallazgos nuevos en el mes.');
    p.push(R.VEN.length ? `Acciones del plan vencidas al cierre: ${R.VEN.length}. ${R.VEN.slice(0, 8).map(({ h, c }) => `${c.accion} (hallazgo ${h.n}, ${c.resp || 'sin responsable'}, venció el ${fdl(c.fecha)})`).join('; ')}.` : 'No hay acciones del plan vencidas al cierre.');
    return p.join('\n\n');
  }
  function htmlMes() {
    const S = Z.S, X = CT(S), e2 = ed(), ym = Z.mes, M = X.mes[ym] || {}, R = resumenMes(S, ym), cerr = !!M.cerrado, t = R.t;
    const nav = `<div class="aud-ct-nav">${bt('‹ Anterior', 'data-ct-mes="-1"', 'Va al mes anterior')}<b>${esc(mesTxt(ym))}</b>${bt('Siguiente ›', 'data-ct-mes="1"', 'Va al mes siguiente')}${ym !== hoy().slice(0, 7) ? bt('Este mes', 'data-ct-mes="0"', 'Regresa al mes de hoy') : ''}${cerr ? `<span class="aud-chip ok">Cerrado por ${esc(M.cerrado.por)} el ${esc(fdl(M.cerrado.en))}</span>` : '<span class="aud-chip medio">Abierto</span>'}</div>`;
    const kpis = `<div class="aud-kpis">${kp('Programados', t.prog, pl(R.filas.length, 'control', 'controles'))}${kp('Conformes', t.ok, '')}${kp('Con excepciones', t.exc, R.EXC.filter(x => !(x.o && x.o.hal)).length ? 'Alguna sin hallazgo' : '')}${kp('No hechos o pendientes', t.no + t.pend, '', t.no + t.pend ? 'aud-ct-k-av' : '')}${kp('Cumplimiento', R.pct + ' %', '')}</div>`;
    const tabla = `<section class="aud-card"><div class="aud-in-lcab"><h3>Controles del mes</h3></div>${R.filas.map(({ c, ks }) => `<div class="aud-ct-fila"><span class="aud-ct-c"></span><div class="aud-ct-t"><b>${esc(c.n)}</b><small>${esc(nomArea(S, c))} · ${esc(frecTxt(c.frec))}</small><div class="aud-ct-kv">${ks.map(k => { const e = est(S, c, k); return `<button type="button" class="aud-chip ${RES[e][0]} aud-ct-per" data-ct-reg="${esc(c.id)}" data-ct-k="${esc(k)}" title="${esc(perTxt(k))}: ${esc(RES[e][1])}. Toca para ${reg(S, c.id, k) ? 'verlo' : 'registrarlo'}">${esc(perCorto(k))} · ${esc(RES[e][1])}</button>`; }).join('')}</div></div><div class="aud-ct-acc"></div></div>`).join('') || '<p class="m-texto-suave">No hay controles programados en este mes.</p>'}</section>`;
    const exc = `<section class="aud-card"><div class="aud-in-lcab"><h3>Excepciones del mes</h3>${R.EXC.length && window.MonterrosoIA ? bt('Pedir hallazgos a la Mesa de Claude', 'data-aud-ir="aud-mesa"', 'La IA lee las excepciones y los indicadores fuera de límite y propone hallazgos con su plan de acción; tú apruebas cada uno') : ''}</div>${R.EXC.map(({ c, k, o }) => filaReg(S, { c, k }, e2, cerr)).join('') || '<p class="m-texto-suave">Ninguna excepción en el mes.</p>'}</section>`;
    const kri = R.KR.length ? `<section class="aud-card"><div class="aud-in-lcab"><h3>Indicadores del mes</h3>${bt('Anotar valores', 'data-ct-tab="kri"', 'Abre los indicadores para anotar los valores del mes')}</div>${R.KR.map(({ k, v }) => `<div class="aud-ct-fila"><span class="aud-ct-c">${kriFuera(k, v) ? '<span class="aud-chip mal">Fuera</span>' : v === undefined || v === '' ? '<span class="aud-chip">Sin dato</span>' : '<span class="aud-chip ok">Dentro</span>'}</span><div class="aud-ct-t"><b>${esc(k.n)}</b><small>${v === undefined || v === '' ? 'Sin dato' : esc(fmt(v, k.u))} · límite ${k.dir === 'min' ? 'mínimo' : 'máximo'} ${esc(fmt(k.lim, k.u))}</small></div><div class="aud-ct-acc"></div></div>`).join('')}</section>` : '';
    const hal = `<section class="aud-card"><div class="aud-in-lcab"><h3>Hallazgos y plan de acción</h3>${bt('Abrir hallazgos', 'data-aud-ir="aud-ihal"', 'Abre «Hallazgos y plan de acción»')}</div><p>${R.H.length ? `Hallazgos nuevos del mes: ${R.H.map(h => `<b>${esc(h.n)}</b>. ${esc(h.titulo)}`).join(' · ')}` : 'No hubo hallazgos nuevos en el mes.'}</p><p>${R.VEN.length ? `${pl(R.VEN.length, 'acción vencida', 'acciones vencidas')} al cierre del mes.` : 'Ninguna acción vencida al cierre del mes.'}</p></section>`;
    const C = M.cert, cert = `<section class="aud-card"><div class="aud-in-lcab"><h3>Certificación de la gerencia</h3>${e2 && !cerr ? (C ? btL('data-ct-cert', 'Cambia la certificación') : bt('Registrar la certificación', 'data-ct-cert', 'Anota quién de la gerencia confirma los controles del mes')) : ''}</div>${C ? `<div class="aud-fe-f"><span>Certifica:</span><b>${esc(C.nombre)}${C.cargo ? ', ' + esc(C.cargo) : ''}</b></div><div class="aud-fe-f"><span>Fecha:</span><b>${esc(fdl(C.f))}</b></div>${C.nota ? `<p class="m-texto-suave">${esc(C.nota)}</p>` : ''}` : '<p class="m-texto-suave">La gerencia confirma cada mes que los controles se hicieron como se registraron y que no conoce otras excepciones. Todavía no se ha registrado.</p>'}</section>`;
    const I = M.inf, inf = `<section class="aud-card"><div class="aud-in-lcab"><h3>Informe del mes a la gerencia</h3><div class="aud-ct-bot">${I ? bt('Ver y cambiar', 'data-ct-inf', 'Abre el informe del mes') + bt('Guardar el PDF', 'data-ct-pdf', 'Arma el informe en PDF con el membrete de la firma y lo guarda en la carpeta de la auditoría', 'm-btn-primario', e2 ? '' : 'disabled') : `${window.MonterrosoIA ? bt('Hazme el informe (IA)', 'data-ct-iainf', 'La IA Monterroso redacta el informe con los datos del mes; tú lo revisas y lo apruebas', 'm-btn-primario', e2 && !cerr ? '' : 'disabled') : ''}${bt('Escribirlo yo', 'data-ct-inf', 'Abre el informe con un resumen armado con los datos del mes', '', e2 && !cerr ? '' : 'disabled')}`}</div></div>${I ? `<p class="m-texto-suave">Aprobado por ${esc(I.por)} el ${esc(fdl(I.en))}${I.ia ? ' · redactado con la IA' : ''}${M.pdf ? ` · PDF guardado: ${esc(M.pdf.nombre || '')}` : ''}.</p><p class="aud-ct-n">${esc(String(I.texto).slice(0, 320))}${String(I.texto).length > 320 ? '…' : ''}</p>` : '<p class="m-texto-suave">Todavía no hay informe de este mes.</p>'}</section>`;
    const cierre = e2 ? `<div class="aud-ct-bot aud-ct-fin">${cerr ? bt('Reabrir el mes', 'data-ct-reabrir', 'Permite volver a registrar y cambiar lo de este mes') : bt('Cerrar el mes', 'data-ct-cerrar', 'Deja el mes como terminado: ya no se registra nada hasta reabrirlo', 'm-btn-primario')}</div>` : '';
    return nav + kpis + tabla + exc + kri + hal + cert + inf + cierre;
  }

  function hojaReg(cn, cid, k) {
    const S = Z.S, X = CT(S), c = X.c.find(x => x.id === cid); if (!c) return;
    const o = reg(S, cid, k) || {}, cerr = !!(X.mes[mesDeKey(k)] || {}).cerrado, e2 = ed() && !cerr, dis = e2 ? '' : 'disabled';
    const f = A.abrirHoja(`${c.n} · ${perTxt(k)}`, `<div class="erp-hoja-cuerpo aud-ct-h">
      ${cerr ? `<p class="erp-rtu-avisos">${esc(mesTxt(mesDeKey(k)))} está cerrado: para cambiar algo, reábrelo en «Cierre del mes».</p>` : ''}
      ${c.proc ? `<p><b>Qué se revisa:</b> ${esc(c.proc)}</p>` : ''}${c.ev ? `<p class="m-texto-suave">Evidencia que se pide: ${esc(c.ev)}</p>` : ''}
      <fieldset class="aud-in-mchk"><legend>Resultado</legend>${['ok', 'exc', 'no'].map(r => `<label><input type="radio" name="res" value="${r}" ${(o.res || 'ok') === r ? 'checked' : ''} ${dis}><span>${RES[r][1]}</span></label>`).join('')}</fieldset>
      <div class="erp-campos-2"><label class="erp-campo"><span>Fecha en que se hizo</span><input type="date" data-r="f" value="${esc(o.f || (rango(k)[0] > hoy() ? rango(k)[0] : hoy() > rango(k)[1] ? rango(k)[1] : hoy()))}" ${dis}></label><label class="erp-campo"><span>Evidencia (documento o referencia)</span><input data-r="ev" value="${esc(o.ev || '')}" placeholder="${esc(c.ev || 'Acta, reporte o papel de trabajo')}" ${dis}></label>
      <label class="erp-campo aud-cn-ancho"><span>Qué se revisó y qué se encontró</span><textarea rows="4" data-r="n" placeholder="Muestra, alcance y resultado; si hubo excepción, qué pasó, cuánto y desde cuándo" ${dis}>${esc(o.n || '')}</textarea></label></div>
      ${e2 && !o.hal ? '<label class="aud-ct-av" data-r-halw hidden><input type="checkbox" data-r="hal" checked> Pasarla a hallazgo al guardar</label>' : ''}
      ${o.por ? `<p class="m-texto-suave">Registrado por ${esc(o.porN || o.por)} el ${esc(fdl(String(o.en || '').slice(0, 10)))}.</p>` : ''}</div>`,
      `${e2 && o.res ? bt('Quitar lo registrado', 'data-r-quitar', 'Regresa este periodo a «Por hacer»') : ''}${e2 ? bt('Guardar', 'data-r-ok', 'Guarda el resultado de este control', 'm-btn-primario') : ''}`);
    const hw = f.querySelector('[data-r-halw]'), syncH = () => { if (hw) hw.hidden = (f.querySelector('[name=res]:checked') || {}).value !== 'exc'; }; syncH();
    f.querySelectorAll('[name=res]').forEach(r => r.addEventListener('change', syncH));
    const bq = f.querySelector('[data-r-quitar]'); if (bq) bq.addEventListener('click', () => A.confirmar('¿Quitar lo registrado?', 'Este periodo regresa a «Por hacer». El hallazgo, si ya se creó, se queda.', 'Quitar', async () => { const ant = X.r[cid][k]; delete X.r[cid][k]; if (!(await enCola())) { X.r[cid][k] = ant; return; } cerrarH(f); await sincPend() && await enCola(); quieto(cn, () => dibujar(cn)); }));
    const bo = f.querySelector('[data-r-ok]'); if (bo) bo.addEventListener('click', async () => {
      const res = (f.querySelector('[name=res]:checked') || {}).value || 'ok', n = f.querySelector('[data-r="n"]').value.trim();
      if (res === 'exc' && !n) { A.aviso('Escribe qué se encontró: es la base del hallazgo.'); f.querySelector('[data-r="n"]').focus(); return; }
      const nuevo = Object.assign({}, o, { res, n, f: f.querySelector('[data-r="f"]').value || hoy(), ev: f.querySelector('[data-r="ev"]').value.trim(), por: A.iniciales(), porN: (A.S.yo && A.S.yo.usuario) || A.iniciales(), en: ahora() });
      const ant = (X.r[cid] || {})[k]; X.r[cid] = X.r[cid] || {}; X.r[cid][k] = nuevo;
      const hc = f.querySelector('[data-r="hal"]'), quiere = res === 'exc' && hc && hc.checked && !nuevo.hal;
      if (quiere) nuevo.hal = crearHal(S, c, k, nuevo);
      if (!(await enCola())) { if (ant) X.r[cid][k] = ant; else delete X.r[cid][k]; if (quiere) quitarHal(S, nuevo.hal); return; }
      cerrarH(f); if (await sincPend()) await enCola(); quieto(cn, () => dibujar(cn));
      if (quiere) A.aviso(`Hallazgo ${IN().I(S).hal.find(h => h.id === nuevo.hal).n} creado en «Hallazgos y plan de acción»: complétalo ahí con la causa, el efecto y el plan de acción.`, 9000);
    });
  }
  const sigN = S => IN().I(S).hal.reduce((m, h) => Math.max(m, Number(h.n) || 0), 0) + 1;
  function nuevoHal(S, v) { const I = IN().I(S); I.hal = Array.isArray(I.hal) ? I.hal : []; const ar = v.aid ? areaDe(S, v.aid) : null, h = Object.assign({ id: nid('h'), n: sigN(S), aid: '', areaTxt: '', causa: '', efecto: '', recom: '', imp: ar ? +ar.imp || 3 : 3, prob: ar ? +ar.prob || 3 : 3, fecha: hoy(), en: new Date().toISOString(), por: A.iniciales(), acc: [] }, v); I.hal.push(h); return h.id; }
  const quitarHal = (S, id) => { const I = IN().I(S); I.hal = I.hal.filter(h => h.id !== id); };
  function crearHal(S, c, k, o) {
    return nuevoHal(S, { aid: c.aid || '', areaTxt: c.aid ? '' : (c.area || ''), titulo: `Excepción en el control «${c.n}»`, cond: `En la revisión de «${c.n}» (${perTxt(k)}, ${fdl(o.f)}) se encontró: ${o.n}`, crit: `El control «${c.n}» debe cumplirse ${frecTxt(c.frec).toLowerCase()}${c.proc ? ': ' + c.proc : '.'} Marco COSO 2013, actividades de control y supervisión.`, ev: `Control semanal y mensual · ${perTxt(k)}${o.ev ? ' · ' + o.ev : ''}`, fecha: o.f || hoy(), origen: 'ctl:' + c.id + ':' + k });
  }

  function hojaCtl(cn, c0) {
    const S = Z.S, X = CT(S), nuevo = !c0, c = Object.assign({ id: nid('c'), n: '', aid: '', frec: 'mes', resp: '', respTxt: '', proc: '', ev: '', clave: false, desde: hoy() }, c0 || {}), e2 = ed(), dis = e2 ? '' : 'disabled';
    const U = IN().I(S).u.filter(x => !x.q), M = miembros(Z.a);
    const f = A.abrirHoja(nuevo ? 'Control nuevo' : c.n, `<div class="erp-hoja-cuerpo"><div class="erp-campos-2">
      <label class="erp-campo aud-cn-ancho"><span>Nombre del control</span><input data-c="n" value="${esc(c.n)}" placeholder="Ej.: Arqueo de caja chica" ${dis}></label>
      <label class="erp-campo"><span>Área del universo</span><select data-c="aid" ${dis}><option value="">— Sin área —</option>${U.map(u => `<option value="${esc(u.id)}" ${u.id === c.aid ? 'selected' : ''}>${esc(u.n)}</option>`).join('')}</select></label>
      <label class="erp-campo"><span>Cada cuánto</span><select data-c="frec" ${dis}>${FREC.map(([k, n]) => `<option value="${k}" ${c.frec === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="erp-campo"><span>Lo hace (equipo)</span><select data-c="resp" ${dis}><option value="">— Nadie del equipo —</option>${M.map(m => `<option value="${esc(String(m.email).toLowerCase())}" ${String(c.resp).toLowerCase() === String(m.email).toLowerCase() ? 'selected' : ''}>${esc(m.nombre || m.email)}</option>`).join('')}</select></label>
      <label class="erp-campo"><span>O persona de la entidad</span><input data-c="respTxt" value="${esc(c.respTxt || '')}" placeholder="Nombre y puesto" ${dis}></label>
      <label class="erp-campo"><span>Desde</span><input type="date" data-c="desde" value="${esc(c.desde || hoy())}" ${dis}></label>
      <label class="erp-campo aud-ct-av"><span>&nbsp;</span><span><input type="checkbox" data-c="clave" ${c.clave ? 'checked' : ''} ${dis}> Control clave</span></label>
      <label class="erp-campo aud-cn-ancho"><span>Qué se revisa (procedimiento)</span><textarea rows="3" data-c="proc" ${dis}>${esc(c.proc)}</textarea></label>
      <label class="erp-campo aud-cn-ancho"><span>Evidencia que se pide</span><input data-c="ev" value="${esc(c.ev)}" ${dis}></label></div></div>`,
      `${!nuevo && e2 ? bt(c.q ? 'Regresarlo' : 'Quitar', 'data-c-quita', c.q ? 'Regresa el control a la lista activa' : 'Quita el control; lo registrado se queda') : ''}${e2 ? bt('Guardar', 'data-c-ok', 'Guarda el control', 'm-btn-primario') : ''}`);
    const bq = f.querySelector('[data-c-quita]'); if (bq) bq.addEventListener('click', async () => { const x = X.c.find(z => z.id === c.id); if (!x) return; if (x.q) delete x.q; else x.q = true; if (!(await enCola())) { if (x.q) delete x.q; else x.q = true; return; } cerrarH(f); if (await sincPend()) await enCola(); quieto(cn, () => dibujar(cn)); });
    const bo = f.querySelector('[data-c-ok]'); if (bo) bo.addEventListener('click', async () => {
      const v = {}; f.querySelectorAll('[data-c]').forEach(i => { v[i.dataset.c] = i.type === 'checkbox' ? i.checked : i.value.trim(); });
      if (!v.n) { A.aviso('Ponle nombre al control.'); return; }
      const x = nuevo ? null : X.c.find(z => z.id === c.id), ant = x ? Object.assign({}, x) : null;
      if (x) Object.assign(x, v); else X.c.push(Object.assign({ id: c.id, en: ahora(), por: A.iniciales() }, v));
      if (!(await enCola())) { if (x) Object.assign(x, ant); else X.c = X.c.filter(z => z.id !== c.id); return; }
      cerrarH(f); if (await sincPend()) await enCola(); quieto(cn, () => dibujar(cn));
    });
  }
  function hojaSug(cn) {
    const S = Z.S, X = CT(S), U = IN().I(S).u.filter(x => !x.q && IN().enAlc(S, x)), ya = new Set(X.c.map(c => nrm(c.n) + '|' + (c.aid || '')));
    const G = U.map(u => ({ u, l: (PLANT[u.k] || PLANT['']).filter(p => !ya.has(nrm(p[0]) + '|' + u.id)) })).filter(g => g.l.length);
    if (!G.length) { A.aviso('Ya están todos los controles sugeridos para las áreas del universo.'); return; }
    const f = A.abrirHoja('Controles sugeridos', `<div class="erp-hoja-cuerpo aud-ct-h"><p class="m-texto-suave">Salen de las áreas del universo que están en el alcance. Marca los que se van a revisar; la frecuencia y el responsable se cambian después con el lápiz.</p><label class="aud-ct-av"><input type="checkbox" data-s-todas> Marcar todas</label>
      ${G.map(({ u, l }) => `<div class="aud-ct-g"><h4>${esc(u.n)}${IN().nivel(u) ? ` <span class="aud-chip ${IN().nivel(u) === 'Alto' ? 'mal' : IN().nivel(u) === 'Medio' ? 'medio' : 'ok'}">Riesgo ${esc(IN().nivel(u).toLowerCase())}</span>` : ''}</h4>${l.map((p, i) => `<label class="aud-ct-op"><input type="checkbox" data-s="${esc(u.id)}|${i}" ${p[4] || IN().nivel(u) === 'Alto' ? 'checked' : ''}><span><b>${esc(p[0])}</b> · ${esc(frecTxt(p[1]))}<small>${esc(p[2])}</small></span></label>`).join('')}</div>`).join('')}</div>`,
      bt('Agregar los marcados', 'data-s-ok', 'Agrega los controles marcados', 'm-btn-primario'));
    const todas = f.querySelector('[data-s-todas]'), cks = () => [...f.querySelectorAll('[data-s]')];
    todas.checked = cks().every(x => x.checked); todas.addEventListener('change', () => cks().forEach(x => { x.checked = todas.checked; }));
    f.addEventListener('change', e => { if (e.target.matches('[data-s]')) todas.checked = cks().every(x => x.checked); });
    f.querySelector('[data-s-ok]').addEventListener('click', async () => {
      const add = cks().filter(x => x.checked).map(x => { const [uid, i] = x.dataset.s.split('|'), g = G.find(z => z.u.id === uid), p = g.l[+i]; return { id: nid('c'), n: p[0], aid: uid, frec: p[1], proc: p[2], ev: p[3], clave: !!p[4], resp: '', respTxt: g.u.resp || '', desde: hoy(), en: ahora(), por: A.iniciales() }; });
      if (!add.length) { A.aviso('No marcaste ninguno.'); return; }
      X.c.push(...add); if (!(await enCola())) { X.c = X.c.filter(c => !add.includes(c)); return; }
      cerrarH(f); Z.tab = 'ctl'; quieto(cn, () => dibujar(cn)); A.aviso(`${pl(add.length, 'control agregado', 'controles agregados')}. Con el lápiz escoges quién lo hace.`, 6000);
    });
  }
  function hojaMasa(cn) {
    const S = Z.S, X = CT(S), M = miembros(Z.a), ids = [...Z.sel];
    const f = A.abrirHoja(`Cambiar ${pl(ids.length, 'control', 'controles')}`, `<div class="erp-hoja-cuerpo"><div class="erp-campos-2"><label class="erp-campo"><span>Cada cuánto</span><select data-m="frec"><option value="">— No cambiar —</option>${FREC.map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></label><label class="erp-campo"><span>Lo hace (equipo)</span><select data-m="resp"><option value="">— No cambiar —</option>${M.map(m => `<option value="${esc(String(m.email).toLowerCase())}">${esc(m.nombre || m.email)}</option>`).join('')}</select></label></div></div>`, bt('Cambiar', 'data-m-ok', 'Aplica el cambio a los controles marcados', 'm-btn-primario'));
    f.querySelector('[data-m-ok]').addEventListener('click', async () => {
      const fr = f.querySelector('[data-m="frec"]').value, rs = f.querySelector('[data-m="resp"]').value; if (!fr && !rs) { A.aviso('Escoge qué cambiar.'); return; }
      const ant = X.c.map(c => Object.assign({}, c)); X.c.forEach(c => { if (!Z.sel.has(c.id)) return; if (fr) c.frec = fr; if (rs) c.resp = rs; });
      if (!(await enCola())) { X.c = ant; return; } cerrarH(f); Z.sel = new Set(); if (await sincPend()) await enCola(); quieto(cn, () => dibujar(cn));
    });
  }
  function hojaKri(cn, k0) {
    const S = Z.S, X = CT(S), nuevo = !k0, k = Object.assign({ id: nid('k'), n: '', u: '', lim: 0, dir: 'max', aid: '' }, k0 || {}), e2 = ed(), dis = e2 ? '' : 'disabled', U = IN().I(S).u.filter(x => !x.q), ms = [-5, -4, -3, -2, -1, 0].map(n => mesMas(Z.mes, n));
    const f = A.abrirHoja(nuevo ? 'Indicador nuevo' : k.n, `<div class="erp-hoja-cuerpo"><div class="erp-campos-2">
      <label class="erp-campo aud-cn-ancho"><span>Indicador</span><input data-k="n" value="${esc(k.n)}" placeholder="Ej.: Faltantes de caja" ${dis}></label>
      <label class="erp-campo"><span>Unidad</span><select data-k="u" ${dis}>${[['Q', 'Quetzales (Q)'], ['%', 'Porcentaje (%)'], ['días', 'Días'], ['núm.', 'Número']].map(([v, t]) => `<option value="${v}" ${k.u === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      <label class="erp-campo"><span>El límite es</span><select data-k="dir" ${dis}><option value="max" ${k.dir !== 'min' ? 'selected' : ''}>Máximo (no debe pasarlo)</option><option value="min" ${k.dir === 'min' ? 'selected' : ''}>Mínimo (no debe bajar)</option></select></label>
      <label class="erp-campo"><span>Límite</span><input type="number" step="any" data-k="lim" value="${esc(k.lim)}" ${dis}></label>
      <label class="erp-campo"><span>Área del universo</span><select data-k="aid" ${dis}><option value="">— Sin área —</option>${U.map(u => `<option value="${esc(u.id)}" ${u.id === k.aid ? 'selected' : ''}>${esc(u.n)}</option>`).join('')}</select></label></div>
      <h4>Valores por mes</h4><div class="erp-campos-2 aud-ct-meses">${ms.map(m => `<label class="erp-campo"><span>${esc(mesTxt(m))}</span><input type="number" step="any" data-kv="${m}" value="${esc((X.kv[k.id] || {})[m] ?? '')}" ${dis}></label>`).join('')}</div></div>`,
      `${!nuevo && e2 ? bt('Quitar', 'data-k-quita', 'Quita el indicador; sus valores se quedan guardados') : ''}${e2 ? bt('Guardar', 'data-k-ok', 'Guarda el indicador y sus valores', 'm-btn-primario') : ''}`);
    const bq = f.querySelector('[data-k-quita]'); if (bq) bq.addEventListener('click', async () => { const x = X.k.find(z => z.id === k.id); x.q = true; if (!(await enCola())) { delete x.q; return; } cerrarH(f); quieto(cn, () => dibujar(cn)); });
    const bo = f.querySelector('[data-k-ok]'); if (bo) bo.addEventListener('click', async () => {
      const v = {}; f.querySelectorAll('[data-k]').forEach(i => { v[i.dataset.k] = i.value.trim(); }); v.lim = +v.lim || 0; if (!v.n) { A.aviso('Ponle nombre al indicador.'); return; }
      const x = nuevo ? null : X.k.find(z => z.id === k.id), ant = x ? Object.assign({}, x) : null, antV = Object.assign({}, X.kv[k.id] || {});
      if (x) Object.assign(x, v); else X.k.push(Object.assign({ id: k.id }, v));
      const V = X.kv[k.id] = X.kv[k.id] || {}; f.querySelectorAll('[data-kv]').forEach(i => { if (i.value === '') delete V[i.dataset.kv]; else V[i.dataset.kv] = +i.value; });
      if (!(await enCola())) { if (x) Object.assign(x, ant); else X.k = X.k.filter(z => z.id !== k.id); X.kv[k.id] = antV; return; }
      cerrarH(f); quieto(cn, () => dibujar(cn));
    });
  }
  function hojaKsug(cn) {
    const S = Z.S, X = CT(S), ya = new Set(X.k.filter(k => !k.q).map(k => nrm(k.n))), U = IN().I(S).u.filter(x => !x.q), L = KPL.filter(p => !ya.has(nrm(p[0])));
    if (!L.length) { A.aviso('Ya están todos los indicadores sugeridos.'); return; }
    const tieneK = new Set(U.map(u => u.k));
    const f = A.abrirHoja('Indicadores sugeridos', `<div class="erp-hoja-cuerpo aud-ct-h"><p class="m-texto-suave">Marca los que vas a medir. El límite se cambia después con el lápiz.</p><label class="aud-ct-av"><input type="checkbox" data-s-todas> Marcar todas</label>${L.map((p, i) => `<label class="aud-ct-op"><input type="checkbox" data-s="${i}" ${tieneK.has(p[4]) ? 'checked' : ''}><span><b>${esc(p[0])}</b><small>Límite máximo ${esc(fmt(p[2], p[1]))}</small></span></label>`).join('')}</div>`, bt('Agregar los marcados', 'data-s-ok', 'Agrega los indicadores marcados', 'm-btn-primario'));
    const todas = f.querySelector('[data-s-todas]'), cks = () => [...f.querySelectorAll('[data-s]')];
    todas.checked = cks().every(x => x.checked); todas.addEventListener('change', () => cks().forEach(x => { x.checked = todas.checked; }));
    f.addEventListener('change', e => { if (e.target.matches('[data-s]')) todas.checked = cks().every(x => x.checked); });
    f.querySelector('[data-s-ok]').addEventListener('click', async () => {
      const add = cks().filter(x => x.checked).map(x => { const p = L[+x.dataset.s], u = U.find(z => z.k === p[4]); return { id: nid('k'), n: p[0], u: p[1], lim: p[2], dir: p[3], aid: u ? u.id : '' }; });
      if (!add.length) { A.aviso('No marcaste ninguno.'); return; }
      X.k.push(...add); if (!(await enCola())) { X.k = X.k.filter(k => !add.includes(k)); return; }
      cerrarH(f); quieto(cn, () => dibujar(cn));
    });
  }
  async function halKri(cn, kid) {
    const S = Z.S, X = CT(S), k = X.k.find(z => z.id === kid), ym = Z.mes, v = kv(S, k, ym); X.kh = X.kh || {};
    const id = nuevoHal(S, { aid: k.aid || '', titulo: `${k.n} fuera del límite en ${mesTxt(ym).toLowerCase()}`, cond: `El indicador «${k.n}» dio ${fmt(v, k.u)} en ${mesTxt(ym).toLowerCase()}; el límite es ${k.dir === 'min' ? 'como mínimo' : 'como máximo'} ${fmt(k.lim, k.u)}.`, crit: `Límite de tolerancia definido para «${k.n}» en el control mensual de la entidad (COSO 2013, supervisión; Normas Globales del IIA, 9.4).`, ev: `Indicadores de riesgo · ${mesTxt(ym)}`, fecha: finMes(ym) < hoy() ? finMes(ym) : hoy(), origen: 'kri:' + kid + ':' + ym });
    X.kh[kid + '|' + ym] = id;
    if (!(await enCola())) { quitarHal(S, id); delete X.kh[kid + '|' + ym]; return; }
    quieto(cn, () => dibujar(cn)); A.aviso(`Hallazgo ${IN().I(S).hal.find(h => h.id === id).n} creado en «Hallazgos y plan de acción»: complétalo ahí.`, 8000);
  }
  function hojaCert(cn) {
    const S = Z.S, X = CT(S), ym = Z.mes, M = X.mes[ym] = X.mes[ym] || {}, C = M.cert || { nombre: '', cargo: '', f: hoy(), nota: 'La gerencia confirma que los controles del mes se hicieron como se registraron y que no conoce otras excepciones.' };
    const f = A.abrirHoja(`Certificación de la gerencia · ${mesTxt(ym)}`, `<div class="erp-hoja-cuerpo"><div class="erp-campos-2"><label class="erp-campo"><span>Nombre</span><input data-x="nombre" value="${esc(C.nombre)}"></label><label class="erp-campo"><span>Cargo</span><input data-x="cargo" value="${esc(C.cargo)}"></label><label class="erp-campo"><span>Fecha</span><input type="date" data-x="f" value="${esc(C.f)}"></label><label class="erp-campo aud-cn-ancho"><span>Lo que certifica</span><textarea rows="3" data-x="nota">${esc(C.nota)}</textarea></label></div></div>`, `${M.cert ? bt('Quitar', 'data-x-quita', 'Quita la certificación de este mes') : ''}${bt('Guardar', 'data-x-ok', 'Guarda la certificación', 'm-btn-primario')}`);
    const bq = f.querySelector('[data-x-quita]'); if (bq) bq.addEventListener('click', async () => { const ant = M.cert; delete M.cert; if (!(await enCola())) { M.cert = ant; return; } cerrarH(f); quieto(cn, () => dibujar(cn)); });
    f.querySelector('[data-x-ok]').addEventListener('click', async () => { const v = {}; f.querySelectorAll('[data-x]').forEach(i => { v[i.dataset.x] = i.value.trim(); }); if (!v.nombre) { A.aviso('Escribe quién certifica.'); return; } const ant = M.cert; M.cert = Object.assign(v, { por: A.iniciales(), en: ahora() }); if (!(await enCola())) { M.cert = ant; return; } cerrarH(f); quieto(cn, () => dibujar(cn)); });
  }
  function datosMes(S, ym) {
    const R = resumenMes(S, ym), t = (v, n) => String(v == null ? '' : v).slice(0, n || 300);
    return { mes: mesTxt(ym), programados: R.t.prog, conformes: R.t.ok, con_excepciones: R.t.exc, no_hechos: R.t.no, pendientes: R.t.pend, cumplimiento_pct: R.pct,
      controles: R.filas.slice(0, 40).map(({ c, ks }) => ({ control: t(c.n, 120), area: t(nomArea(S, c), 80), frecuencia: frecTxt(c.frec), resultados: ks.map(k => est(S, c, k)) })),
      excepciones: R.EXC.slice(0, 30).map(({ c, k, o }) => ({ control: t(c.n, 120), periodo: perTxt(k), encontrado: t(o && o.n, 400), hallazgo: o && o.hal ? (IN().I(S).hal.find(h => h.id === o.hal) || {}).n || '' : '' })),
      indicadores: R.KR.map(({ k, v }) => ({ indicador: t(k.n, 120), valor: v === undefined || v === '' ? null : +v, unidad: k.u, limite: +k.lim, tipo_limite: k.dir === 'min' ? 'mínimo' : 'máximo', fuera: kriFuera(k, v) })),
      hallazgos_nuevos: R.H.map(h => ({ n: h.n, titulo: t(h.titulo, 200) })), acciones_vencidas: R.VEN.slice(0, 20).map(({ h, c }) => ({ hallazgo: h.n, accion: t(c.accion, 200), responsable: t(c.resp, 80), vencio: fdl(c.fecha) })),
      certificacion: (CT(S).mes[ym] || {}).cert ? { nombre: CT(S).mes[ym].cert.nombre, cargo: CT(S).mes[ym].cert.cargo } : null };
  }
  async function iaInforme(cn, b) {
    const S = Z.S, a = Z.a, ym = Z.mes, c = A.cliDe ? A.cliDe(a.cliente_id) : null;
    const q = { modo: 'borrador', pedido: `Redacta el informe mensual de control interno de ${mesTxt(ym).toLowerCase()} para la gerencia de ${a.entidad}: resumen, controles revisados y su cumplimiento, excepciones, indicadores fuera de límite, hallazgos y acciones vencidas, y una conclusión con lo que la gerencia debe atender. Usa solo los datos que vienen; no inventes cifras.`,
      paso: { id: 'ctl-mes', etapa: 'Control semanal y mensual', titulo: `Informe mensual de control interno · ${mesTxt(ym)}`, desc: 'Informe mensual de la auditoría interna a la gerencia sobre los controles recurrentes, sus excepciones e indicadores de riesgo.', norma: 'Normas Globales de Auditoría Interna (IIA, 2024), principios 11 y 15; COSO 2013, componente de supervisión.', nota: '', estado: 'curso', responsable: '' },
      cliente: { nombre: c && A.nombreCli ? A.nombreCli(c) : a.entidad, nit: (c && c.nit) || '', giro: String((c && (c.giro || c.actividad_economica)) || '').slice(0, 200) },
      auditoria: { forma: IN().I(S).forma, control_del_mes: datosMes(S, ym) } };
    b.disabled = true; const t0 = b.textContent; b.textContent = 'Pensando…';
    let r; try { r = await window.MonterrosoIA.leer('ruta-int', [{ tipo: 'texto', texto: JSON.stringify(q) }]); } catch (x) { b.disabled = false; b.textContent = t0; A.aviso('La IA no respondió: ' + (x.message || x), 8000); return; }
    b.disabled = false; b.textContent = t0;
    const d = (r && r.datos) || {}, tx = (d.borrador && d.borrador.texto) || d.explica || '';
    if (!tx) { A.aviso('La IA no devolvió el informe. Prueba otra vez o usa «Escribirlo yo».', 8000); return; }
    hojaInf(cn, tx, { ia: true, faltan: d.faltan || [], usd: r && r.usd, cache: r && r.cache });
  }
  function hojaInf(cn, txt, op) {
    const S = Z.S, X = CT(S), ym = Z.mes, M = X.mes[ym] = X.mes[ym] || {}, I = M.inf, cerr = !!M.cerrado, e2 = ed() && !cerr, o = op || {};
    const texto = txt != null ? txt : I ? I.texto : textoBase(S, ym);
    const f = A.abrirHoja(`Informe del mes · ${mesTxt(ym)}`, `<div class="erp-hoja-cuerpo aud-ia-h">
      <p class="m-texto-suave">${o.ia ? 'Es un borrador de la IA: revísalo y cámbialo. Nada se guarda hasta «Aprobar y guardar».' : I ? `Aprobado por ${esc(I.por)} el ${esc(fdl(I.en))}.` : 'Viene armado con los datos del mes; cámbialo como quieras antes de aprobarlo.'}</p>
      ${o.faltan && o.faltan.length ? `<section><h4>Lo que la IA dice que falta</h4><ul>${o.faltan.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>` : ''}
      <textarea class="aud-ia-txt" rows="18" data-i-txt aria-label="Informe del mes" ${e2 ? '' : 'readonly'}>${esc(texto)}</textarea>
      ${o.ia ? `<p class="m-texto-suave">${o.cache ? 'Ya se había pedido igual: no costó nada.' : o.usd != null ? `Costó USD ${Number(o.usd).toFixed(3)} de la IA Monterroso.` : ''}</p>` : ''}</div>`,
      `${bt('Copiar', 'data-i-copiar', 'Copia el texto del informe')}${I && e2 ? bt('Quitar', 'data-i-quita', 'Quita el informe de este mes') : ''}${e2 ? bt('Aprobar y guardar', 'data-i-ok', 'Guarda el informe del mes con tu nombre y la fecha', 'm-btn-primario') : ''}`);
    f.querySelector('[data-i-copiar]').addEventListener('click', async () => { try { await navigator.clipboard.writeText(f.querySelector('[data-i-txt]').value); A.aviso('Copiado.'); } catch (x) { A.aviso('No se pudo copiar: selecciona el texto y cópialo.'); } });
    const bq = f.querySelector('[data-i-quita]'); if (bq) bq.addEventListener('click', () => A.confirmar('¿Quitar el informe de este mes?', 'Se quita el texto aprobado. El PDF guardado en la carpeta se queda.', 'Quitar', async () => { const ant = M.inf; delete M.inf; if (!(await enCola())) { M.inf = ant; return; } cerrarH(f); quieto(cn, () => dibujar(cn)); }));
    const bo = f.querySelector('[data-i-ok]'); if (bo) bo.addEventListener('click', async () => { const v = f.querySelector('[data-i-txt]').value.trim(); if (!v) { A.aviso('El informe está vacío.'); return; } const ant = M.inf; M.inf = { texto: v, por: (A.S.yo && A.S.yo.usuario) || A.iniciales(), en: ahora(), ia: !!(o.ia || (ant && ant.ia)) }; if (!(await enCola())) { M.inf = ant; return; } cerrarH(f); quieto(cn, () => dibujar(cn)); A.aviso('Informe del mes aprobado. Con «Guardar el PDF» queda en la carpeta de la auditoría.', 6000); });
  }
  const docPdf = (tit, sub, cuerpo, fir) => `<div class="m-doc aud-mt-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>${tit}</h1><p>${sub}</p></div></header>${cuerpo}<div class="aud-mt-dfi aud-vi-dfi">${fir.map(([t, n]) => `<div><small>${esc(t)}</small><b>${esc(n || ' ')}</b></div>`).join('')}</div><p class="aud-mt-pie">Auditores & Consultores MONTERROSO · M ONE Assurance</p></div>`;
  async function guardarPdf(b) {
    const S = Z.S, a = Z.a, ym = Z.mes, M = CT(S).mes[ym] || {}, R = resumenMes(S, ym); if (!M.inf) return;
    if (!a.carpeta && !A.DEMO) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    const cuerpo = `${String(M.inf.texto).split(/\n{2,}/).map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('')}
      <h2>Controles del mes</h2><table><thead><tr><th>Control</th><th>Área</th><th>Frecuencia</th><th>Resultado</th></tr></thead><tbody>${R.filas.map(({ c, ks }) => `<tr><td>${esc(c.n)}</td><td>${esc(nomArea(S, c))}</td><td>${esc(frecTxt(c.frec))}</td><td>${ks.map(k => esc(perCorto(k) + ': ' + RES[est(S, c, k)][1])).join('<br>')}</td></tr>`).join('')}</tbody></table>
      ${R.KR.length ? `<h2>Indicadores de riesgo</h2><table><thead><tr><th>Indicador</th><th>Valor</th><th>Límite</th></tr></thead><tbody>${R.KR.map(({ k, v }) => `<tr class="${kriFuera(k, v) ? 'sel' : ''}"><td>${esc(k.n)}</td><td>${v === undefined || v === '' ? 'Sin dato' : esc(fmt(v, k.u))}</td><td>${k.dir === 'min' ? 'Mínimo' : 'Máximo'} ${esc(fmt(k.lim, k.u))}</td></tr>`).join('')}</tbody></table>` : ''}`;
    const html = docPdf('INFORME MENSUAL DE CONTROL INTERNO · M ONE ASSURANCE', `${esc(a.entidad)} · ${esc(mesTxt(ym))}`, cuerpo, [['Elaboró', M.inf.por], ['Revisó', ''], ['Recibió por la gerencia', M.cert ? M.cert.nombre : '']]);
    b.disabled = true;
    try { const nombre = `Informe mensual control interno ${VS().corto(a)} ${MC[+ym.slice(5) - 1]}${ym.slice(2, 4)}.pdf`, file = new File([await VS().aPdf(html)], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); M.pdf = { nombre, en: ahora(), por: A.iniciales() }; await enCola(); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return; }
      const sub = a.carpeta.v === 2 ? '05 Informes y entregables/05.4 Carta a la gerencia' : 'Informe final', r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
      M.pdf = Object.assign({}, r, { en: ahora(), por: A.iniciales() }); if (await enCola()) A.aviso('Guardado: ' + r.nombre, 8000);
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
    finally { b.disabled = false; const cn = document.getElementById('contenido'); if (cn && cn.querySelector('[data-ct]')) quieto(cn, () => dibujar(cn)); }
  }
  async function sorteo(cn) {
    const S = Z.S, X = CT(S), L = activos(S); if (!L.length) return;
    const bolsa = L.flatMap(c => { const ar = c.aid ? areaDe(S, c.aid) : null, n = (c.clave ? 3 : 1) + (ar && IN().nivel(ar) === 'Alto' ? 2 : 0); return Array(n).fill(c); }), c = bolsa[Math.floor(Math.random() * bolsa.length)];
    const dias = [0, 1, 2, 3, 4].map(n => mas(Z.sem, n)).filter(f => f >= hoy()), f = dias.length ? dias[Math.floor(Math.random() * dias.length)] : mas(Z.sem, Math.floor(Math.random() * 5));
    const z = { id: nid('z'), cid: c.id, f, por: A.iniciales(), en: ahora() }; X.sorp.push(z);
    if (!(await enCola())) { X.sorp = X.sorp.filter(x => x !== z); return; }
    quieto(cn, () => dibujar(cn)); A.aviso(`Revisión sorpresa: «${c.n}» el ${fdl(f)}. No se avisa al área; queda en esta semana para registrarla.`, 9000);
  }

  function enlazar(cn) {
    const raiz = cn.querySelector('[data-ct]'); if (!raiz) return;
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b || b.disabled || !raiz.contains(b)) return; const ds = b.dataset, S = Z.S, X = CT(S);
      if (ds.ctTab) { Z.tab = ds.ctTab; quieto(cn, () => dibujar(cn)); return; }
      if (ds.ctSem !== undefined) { Z.sem = +ds.ctSem === 0 ? lunes(hoy()) : mas(Z.sem, +ds.ctSem); quieto(cn, () => dibujar(cn)); return; }
      if (ds.ctMes !== undefined) { Z.mes = +ds.ctMes === 0 ? hoy().slice(0, 7) : mesMas(Z.mes, +ds.ctMes); quieto(cn, () => dibujar(cn)); return; }
      if (ds.ctFf !== undefined) { Z.ff = ds.ctFf; Z.vq = false; Z.sel = new Set(); quieto(cn, () => dibujar(cn)); return; }
      if ('ctVq' in ds) { Z.vq = !Z.vq; Z.sel = new Set(); quieto(cn, () => dibujar(cn)); return; }
      if ('ctSug' in ds) { hojaSug(cn); return; }
      if ('ctNuevo' in ds) { hojaCtl(cn, null); return; }
      if (ds.ctEd) { const c = X.c.find(x => x.id === ds.ctEd); if (c) hojaCtl(cn, c); return; }
      if (ds.ctReg) { hojaReg(cn, ds.ctReg, ds.ctK); return; }
      if (ds.ctOk) { const cid = ds.ctOk, k = ds.ctK; X.r[cid] = X.r[cid] || {}; X.r[cid][k] = { res: 'ok', n: '', f: rango(k)[1] < hoy() ? rango(k)[1] : hoy() < rango(k)[0] ? rango(k)[0] : hoy(), ev: '', por: A.iniciales(), porN: (A.S.yo && A.S.yo.usuario) || A.iniciales(), en: ahora() }; quieto(cn, () => dibujar(cn)); if (!(await enCola())) { delete X.r[cid][k]; quieto(cn, () => dibujar(cn)); return; } if (await sincPend()) await enCola(); return; }
      if (ds.ctHal) { const c = X.c.find(x => x.id === ds.ctHal), o = reg(S, ds.ctHal, ds.ctK); if (!c || !o) return; o.hal = crearHal(S, c, ds.ctK, o); if (!(await enCola())) { quitarHal(S, o.hal); delete o.hal; return; } quieto(cn, () => dibujar(cn)); A.aviso(`Hallazgo ${IN().I(S).hal.find(h => h.id === o.hal).n} creado en «Hallazgos y plan de acción»: complétalo ahí con la causa, el efecto y el plan de acción.`, 9000); return; }
      if ('ctSorteo' in ds) { sorteo(cn); return; }
      if ('ctMcambia' in ds) { hojaMasa(cn); return; }
      if ('ctMquita' in ds) { const ids = [...Z.sel]; A.confirmar(`¿Quitar ${pl(ids.length, 'control', 'controles')}?`, 'Salen de la lista activa; lo registrado se queda y se pueden regresar desde «Quitados».', 'Quitar', async () => { X.c.forEach(c => { if (Z.sel.has(c.id)) c.q = true; }); if (!(await enCola())) { X.c.forEach(c => { if (ids.includes(c.id)) delete c.q; }); return; } Z.sel = new Set(); if (await sincPend()) await enCola(); quieto(cn, () => dibujar(cn)); }); return; }
      if ('ctMregresa' in ds) { const ids = [...Z.sel]; X.c.forEach(c => { if (ids.includes(c.id)) delete c.q; }); if (!(await enCola())) { X.c.forEach(c => { if (ids.includes(c.id)) c.q = true; }); return; } Z.sel = new Set(); quieto(cn, () => dibujar(cn)); return; }
      if ('ctKsug' in ds) { hojaKsug(cn); return; }
      if ('ctKnuevo' in ds) { hojaKri(cn, null); return; }
      if (ds.ctKed) { const k = X.k.find(x => x.id === ds.ctKed); if (k) hojaKri(cn, k); return; }
      if (ds.ctKhal) { halKri(cn, ds.ctKhal); return; }
      if ('ctCert' in ds) { hojaCert(cn); return; }
      if ('ctInf' in ds) { hojaInf(cn, null); return; }
      if ('ctIainf' in ds) { iaInforme(cn, b); return; }
      if ('ctPdf' in ds) { guardarPdf(b); return; }
      if ('ctCerrar' in ds) { const ym = Z.mes, R = resumenMes(S, ym), M = X.mes[ym] = X.mes[ym] || {}, falta = [R.t.pend ? pl(R.t.pend, 'revisión pendiente', 'revisiones pendientes') : '', R.EXC.some(x => !(x.o && x.o.hal)) ? 'excepciones sin hallazgo' : '', !M.inf ? 'el informe' : '', !M.cert ? 'la certificación de la gerencia' : ''].filter(Boolean);
        A.confirmar(`¿Cerrar ${mesTxt(ym).toLowerCase()}?`, (falta.length ? `Todavía falta: ${falta.join(', ')}. ` : '') + 'Al cerrarlo ya no se registra nada del mes hasta reabrirlo.', 'Cerrar el mes', async () => { M.cerrado = { por: (A.S.yo && A.S.yo.usuario) || A.iniciales(), en: hoy() }; if (!(await enCola())) { delete M.cerrado; return; } quieto(cn, () => dibujar(cn)); }); return; }
      if ('ctReabrir' in ds) { const M = X.mes[Z.mes], ant = M.cerrado; delete M.cerrado; M.reabierto = { por: A.iniciales(), en: hoy() }; if (!(await enCola())) { M.cerrado = ant; return; } quieto(cn, () => dibujar(cn)); return; }
    });
    raiz.addEventListener('change', async e => {
      const t = e.target, X = CT(Z.S);
      if (t.matches('[data-ct-avisar]')) { X.avisar = t.checked; await sincPend(); await enCola(); return; }
      if (t.matches('[data-ct-sel]')) { if (t.checked) Z.sel.add(t.dataset.ctSel); else Z.sel.delete(t.dataset.ctSel); quieto(cn, () => dibujar(cn)); return; }
      if (t.matches('[data-ct-todas]')) { const vis = [...raiz.querySelectorAll('[data-ct-sel]')].map(x => x.dataset.ctSel); vis.forEach(id => { if (t.checked) Z.sel.add(id); else Z.sel.delete(id); }); quieto(cn, () => dibujar(cn)); }
    });
    raiz.addEventListener('input', e => { if (!e.target.matches('[data-ct-q]')) return; Z.q = e.target.value; const q = nrm(Z.q); raiz.querySelectorAll('.aud-ct-fila').forEach(r => { r.hidden = !!q && !nrm(r.textContent).includes(q); }); });
  }

  function datosMesa(S) {
    if (!S || !S.int || !S.int.ctl) return null; const ym = hoy().slice(0, 7), prev = mesMas(ym, -1), d = [prev, ym].map(m => datosMes(S, m));
    return { meses: d.map(x => ({ mes: x.mes, cumplimiento_pct: x.cumplimiento_pct, excepciones: x.excepciones, indicadores_fuera: x.indicadores.filter(i => i.fuera) })) };
  }
  function estado(S) { const X = S && S.int && S.int.ctl; return { controles: !!(X && (X.c || []).some(c => !c.q)), registros: !!(X && Object.values(X.r || {}).some(o => Object.keys(o).length)), informe: !!(X && Object.values(X.mes || {}).some(m => m.inf)) }; }
  function iniciar(api) { A = api; }
  const MOD = { iniciar, pintar };
  window.MonterrosoAudVistas = window.MonterrosoAudVistas || {};
  window.MonterrosoAudVistas['aud-ctl'] = MOD;
  return { iniciar, pintar, estado, datosMesa, _Z: Z };
})();
