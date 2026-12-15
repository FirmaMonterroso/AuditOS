window.MonterrosoAudVis = (() => {
  let A = null, PERS = null;
  const Z = { a: null, S: null, base: undefined, cola: null, mes: null, q: '', qh: '' };
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc;
  const IN = () => window.MonterrosoAudInt;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const MC = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const DS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const DC = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  const FREC = [['semana', 'Cada semana', 'Todas las semanas del año en los días escogidos'], ['quincena', 'Cada 2 semanas', 'Una semana sí y una no'], ['mes', 'Una semana al mes', 'Solo la primera semana de cada mes']];
  const ESTV = [['programada', 'Programada'], ['hecha', 'Hecha'], ['cancelada', 'Cancelada']];
  const PRU = [['arqueo', 'Arqueo de caja', 'Cuenta el efectivo por denominación y lo compara con el saldo del sistema'], ['conteo', 'Conteo selectivo de inventario', 'Cuenta unos productos y los compara con la existencia del sistema'], ['permisos', 'Revisión de permisos', 'Revisa que cada permiso y licencia esté vigente según el giro']];
  const DEN = [['200', 'Billete Q 200'], ['100', 'Billete Q 100'], ['50', 'Billete Q 50'], ['20', 'Billete Q 20'], ['10', 'Billete Q 10'], ['5', 'Billete Q 5'], ['1b', 'Billete Q 1'], ['1', 'Moneda Q 1'], ['0.50', 'Moneda 50 centavos'], ['0.25', 'Moneda 25 centavos'], ['0.10', 'Moneda 10 centavos'], ['0.05', 'Moneda 5 centavos'], ['0.01', 'Moneda 1 centavo']];
  const CK = {
    gob: ['¿Las actas de junta o asamblea del período están firmadas y en su libro?', '¿Las decisiones de las actas se están cumpliendo?', '¿Hay un organigrama y manual de funciones vigentes?', '¿Los poderes y firmas autorizadas están vigentes e inscritos?', '¿Las políticas escritas (compras, caja, crédito) están aprobadas y se conocen?', '¿Se dio seguimiento a las recomendaciones de la visita anterior?'],
    teso: ['¿El efectivo del día se deposita completo y a tiempo?', '¿Las conciliaciones bancarias del último mes están hechas, firmadas y revisadas?', '¿Los cheques y transferencias llevan dos firmas o dos autorizaciones según la política?', '¿La chequera y los tokens bancarios están bajo llave y con responsable?', '¿Los vales de caja chica tienen factura y autorización?', '¿Quién cobra es distinto de quien registra y de quien concilia?', '¿Hay partidas en conciliación de más de 30 días sin explicar?'],
    ventas: ['¿Toda venta del día tiene su factura FEL?', '¿Las anulaciones y notas de crédito tienen autorización y motivo escrito?', '¿Los precios y descuentos aplicados son los de la lista vigente?', '¿El cierre de caja del día cuadra con lo facturado?', '¿Los créditos a clientes tienen límite aprobado y se respetan?', '¿La cartera vencida de más de 90 días tiene gestión de cobro documentada?'],
    compras: ['¿Cada compra tiene requisición y autorización antes de comprar?', '¿Hay al menos 3 cotizaciones en compras arriba del monto de la política?', '¿Lo recibido se revisa contra la orden de compra y se firma la recepción?', '¿Cada pago a proveedor tiene factura FEL a nombre de la entidad?', '¿El listado de proveedores está aprobado y sin proveedores relacionados no declarados?', '¿Se aplican las retenciones de IVA e ISR que corresponden?'],
    nomina: ['¿Cada trabajador tiene contrato firmado y registrado en el Ministerio de Trabajo?', '¿La planilla del mes cuadra con la asistencia y las horas extra autorizadas?', '¿La planilla del IGSS se presentó y pagó a tiempo?', '¿Las altas y bajas del mes están en el IGSS y en la planilla?', '¿Bono 14, aguinaldo, vacaciones e indemnización se calculan y provisionan bien?', '¿Hay personas en planilla que nadie conoce o que no asisten?'],
    fiscal: ['¿Las declaraciones de IVA, ISR e ISO del período se presentaron a tiempo?', '¿Los pagos de impuestos coinciden con lo declarado?', '¿Las retenciones hechas se enteraron a la SAT en su plazo?', '¿Los libros de compras y ventas están al día y cuadran con la FEL?', '¿El RTU tiene los datos, establecimientos y actividades correctos?', '¿Hay requerimientos o multas de la SAT, IGSS o municipalidad sin atender?'],
    legal: ['¿La patente de comercio está a la vista y con los datos correctos?', '¿Las licencias que pide el giro están vigentes?', '¿Los contratos de arrendamiento, servicios y proveedores están firmados y vigentes?', '¿Hay demandas, denuncias o procesos abiertos sin seguimiento?', '¿Los seguros (incendio, vehículos, responsabilidad) están vigentes?'],
    ti: ['¿Cada usuario del sistema tiene su propia clave, sin claves compartidas?', '¿Los usuarios de personas que ya no trabajan están dados de baja?', '¿Se hacen respaldos y hay una prueba reciente de que se pueden recuperar?', '¿Los permisos de cada usuario van con su puesto?', '¿Las computadoras tienen antivirus y sistema actualizado?', '¿Hay licencias de software vigentes para lo que se usa?'],
    fraude: ['¿Hay un canal para denunciar y alguien que dé seguimiento?', '¿Las funciones de autorizar, registrar y custodiar están separadas?', '¿Se rotan o toman vacaciones las personas de puestos con dinero o inventario?', '¿Hay operaciones con parientes o empresas del personal sin declarar?', '¿Se revisan los gastos y reembolsos de los jefes con el mismo cuidado?'],
    inv: ['¿Las entradas a bodega tienen documento de recepción firmado?', '¿Las salidas tienen requisición o factura?', '¿La bodega tiene acceso restringido y responsable?', '¿Se hacen conteos periódicos y se ajustan con autorización?', '¿Las mermas, vencidos y dañados se registran y se autorizan?', '¿El costo del inventario en el sistema es razonable?'],
    act: ['¿Hay un listado de activos con código, ubicación y responsable?', '¿Los activos tienen su etiqueta y están donde dice el listado?', '¿Las bajas y ventas de activos tienen autorización?', '¿Los vehículos y equipo importante están asegurados?', '¿La depreciación se calcula con los porcentajes de ley?'],
    fin: ['¿Los préstamos tienen su contrato y tabla de pagos?', '¿Las cuotas se pagan a tiempo y sin moras?', '¿Las garantías dadas están documentadas?', '¿Se cumplen las condiciones (covenants) que pide el banco?'],
    rel: ['¿Hay una lista de partes relacionadas actualizada?', '¿Las operaciones con relacionadas tienen contrato y precio de mercado?', '¿Las cuentas por cobrar y pagar con relacionadas están conciliadas?', '¿La junta conoce y aprueba esas operaciones?'],
    don: ['¿Cada donación recibida tiene su recibo de donación (FEL) emitido?', '¿Los fondos con fin específico se usan solo para ese fin?', '¿Se rinden cuentas al donante en el plazo acordado?', '¿Las cuentas bancarias de proyectos están separadas?'],
    suc: ['¿La caja de la sucursal se cierra y deposita cada día?', '¿El inventario de la sucursal se cuenta y cuadra?', '¿La patente y licencias de la sucursal están a la vista y vigentes?', '¿El personal de la sucursal está en planilla y con contrato?', '¿La sucursal está inscrita como establecimiento en el RTU?'],
    rutina: ['¿La caja del día cuadra con lo vendido?', '¿Los permisos y la patente están a la vista?', '¿El lugar está ordenado, limpio y seguro?', '¿El personal presente está en planilla?', '¿Se atendieron los pendientes de la visita anterior?', '¿Hay algo fuera de lo normal que reportar?'],
    gen: ['¿Hay políticas o procedimientos escritos y vigentes para esta área?', '¿Las operaciones tienen autorización de quien corresponde?', '¿Los registros del área están al día?', '¿Las funciones de autorizar, registrar y custodiar están separadas?', '¿Se dio seguimiento a lo pendiente de la visita anterior?']
  };
  const PERM0 = [['Patente de comercio de empresa', 'Registro Mercantil'], ['Patente de comercio de sociedad (si es sociedad)', 'Registro Mercantil'], ['RTU actualizado con establecimientos y actividades', 'SAT'], ['Inscripción patronal', 'IGSS'], ['Licencia de funcionamiento o de actividad', 'Municipalidad'], ['Libros contables habilitados', 'SAT'], ['Reglamento interior de trabajo (más de 10 trabajadores)', 'Ministerio de Trabajo']];
  const PERM = {
    salud: [['Licencia sanitaria del establecimiento', 'MSPAS'], ['Licencia ambiental', 'MARN'], ['Manejo de desechos hospitalarios', 'MSPAS'], ['Licencia de equipos de rayos X', 'MEM']],
    farmacia: [['Licencia sanitaria de farmacia', 'MSPAS'], ['Químico farmacéutico regente colegiado', 'Colegio de Farmacéuticos'], ['Libro de control de psicotrópicos y estupefacientes', 'MSPAS']],
    restaurante: [['Licencia sanitaria', 'MSPAS o municipalidad'], ['Tarjetas de salud del personal', 'Centro de salud'], ['Licencia de expendio de bebidas alcohólicas', 'Municipalidad']],
    combustibles: [['Licencia de expendio de combustibles', 'MEM'], ['Licencia ambiental', 'MARN']],
    construccion: [['Licencia de construcción de cada obra', 'Municipalidad'], ['Licencia ambiental del proyecto', 'MARN'], ['Inscripción en el RGAE (si contrata con el Estado)', 'Minfin']],
    inmobiliario: [['Licencia de construcción o urbanización', 'Municipalidad'], ['Licencia ambiental del proyecto', 'MARN']],
    transporte: [['Tarjeta de circulación y placas de cada vehículo', 'SAT'], ['Licencia de transporte de pasajeros o carga', 'Dirección General de Transportes'], ['Seguro de cada vehículo', 'Aseguradora']],
    educacion: [['Autorización del centro educativo', 'MINEDUC'], ['Aprobación de cuotas de colegiatura', 'MINEDUC']],
    ong: [['Inscripción de la persona jurídica', 'MINGOB (REPEJU)'], ['Calificación de entidad no lucrativa', 'SAT']],
    iglesia: [['Inscripción de la asociación religiosa', 'MINGOB'], ['Calificación de entidad no lucrativa', 'SAT']],
    financiero: [['Autorización para operar', 'Superintendencia de Bancos'], ['Registro como persona obligada', 'IVE']],
    seguros: [['Autorización para operar', 'Superintendencia de Bancos'], ['Registro como persona obligada', 'IVE']],
    importadora: [['Registro de importador', 'SAT (Aduanas)']],
    hoteleria: [['Inscripción como empresa turística', 'INGUAT'], ['Licencia sanitaria', 'MSPAS']],
    manufactura: [['Licencia ambiental', 'MARN'], ['Licencia sanitaria (si produce alimentos)', 'MSPAS']],
    maquila: [['Calificación como exportadora (Decreto 29-89)', 'MINECO'], ['Licencia ambiental', 'MARN']],
    agro: [['Licencia ambiental', 'MARN'], ['Registros fitosanitarios o zoosanitarios (si exporta)', 'MAGA']],
    automotriz: [['Licencia ambiental del taller', 'MARN']],
    telecom: [['Títulos de usufructo de frecuencias', 'SIT']]
  };
  const DIAS_AV = 30;
  const ESTP = [['', 'Sin revisar'], ['vigente', 'Vigente'], ['vencido', 'Vencido'], ['no', 'No lo tiene'], ['na', 'No aplica']];

  const bt = (txt, data, title, cls, extra) => `<button type="button" class="m-btn ${cls || 'm-btn-secundario'} m-btn-sm" ${data} title="${esc(title)}" ${extra || ''}>${txt}</button>`;
  const lapiz = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop; fn(); se.scrollTop = y; };
  const ed = () => !!(Z.a && E().puedeEditar(Z.a));
  const nid = () => 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const dd = f => { const [y, m, d] = String(f).split('-').map(Number); return new Date(y, m - 1, d); };
  const dn = d => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const fCorta = f => { const d = dd(f); return `${DC[d.getDay()]} ${d.getDate()} ${MC[d.getMonth()].toLowerCase()}`; };
  const fLarga = f => { const d = dd(f); return `${DS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()].toLowerCase()} de ${d.getFullYear()}`; };
  const num = v => { const n = parseFloat(String(v == null ? '' : v).replace(/[^\d.-]/g, '')); return isFinite(n) ? n : 0; };
  const qq = n => (n < 0 ? '−' : '') + 'Q ' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const clon = o => JSON.parse(JSON.stringify(o));
  const miembros = a => (a.miembros || []).filter(m => m && m.email && m.rol !== 'lector');
  const nomDe = em => { const m = (Z.a.miembros || []).find(x => String(x.email || '').toLowerCase() === String(em || '').toLowerCase()); return m ? (m.nombre || m.email) : (em || ''); };

  const LEY = new Map();
  function ley(y) {
    if (LEY.has(y)) return LEY.get(y);
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
    const p = new Date(y, mes - 1, dia), mas = n => { const x = new Date(p); x.setDate(x.getDate() + n); return iso(x); };
    const j30 = new Date(y, 5, 30), dj = j30.getDay(), lun = new Date(j30); lun.setDate(30 + (dj === 1 ? 0 : dj === 2 ? -1 : dj === 3 ? -2 : dj === 0 ? 1 : 8 - dj));
    const M = new Map([[y + '-01-01', 'Año Nuevo'], [mas(-3), 'Jueves Santo'], [mas(-2), 'Viernes Santo'], [y + '-05-01', 'Día del Trabajo'], [iso(lun), 'Día del Ejército'], [y + '-09-15', 'Día de la Independencia'], [y + '-10-20', 'Día de la Revolución'], [y + '-11-01', 'Día de Todos los Santos'], [y + '-12-25', 'Navidad']]);
    LEY.set(y, M); return M;
  }
  function feriado(f) {
    const M = A.S && A.S.inhabiles, y = f.slice(0, 4);
    if (M && [...M.keys()].some(k => String(k).startsWith(y))) {
      const x = M.get(f); if (!x) return null;
      const mu = (Array.isArray(x.municipios) ? x.municipios : []).map(s => String(s || '').trim()).filter(Boolean);
      if (!mu.length) return x.descripcion || 'Día inhábil';
      const cl = A.cliDe && A.cliDe(Z.a.cliente_id);
      const ok = mu.some(m => { const p = /^(.*?)\s*\((.*)\)\s*$/.exec(m), mun = nrm(p ? p[1] : m), dep = p ? nrm(p[2]) : ''; return !!cl && nrm(cl.municipio) === mun && (!dep || nrm(cl.departamento) === dep); });
      return ok ? (x.descripcion || 'Asueto local') : null;
    }
    return ley(+y).get(f) || null;
  }

  async function datos() { if (!PERS) PERS = await fetch('/app/auditos-datos/pers.json').then(r => r.json()); }
  let CKL = null, CKP = null, BLISTO = false;
  const RCK = [['c', 'Cumple', 'si'], ['nc', 'No cumple', 'no'], ['na', 'No aplica', 'na']];
  const ckLib = () => CKL ? Promise.resolve(CKL) : (CKP || (CKP = fetch('/app/auditos-datos/lib-ck.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error('no se pudieron leer los checklists'); return r.json(); }).then(j => { CKL = j; return j; }).catch(x => { CKP = null; throw x; })));
  const prepCk = () => Promise.all([ckLib(), IN().biblio()]).then(() => { BLISTO = true; });
  const ckbDe = v => Array.isArray(v.ckb) ? v.ckb : [];
  const nPreg = k => (CKL && CKL[k] || []).reduce((s, x) => s + x[1].length, 0);
  const ordQ = (p, q) => { const a = p.split('.').map(Number), b = q.split('.').map(Number); return a[0] - b[0] || a[1] - b[1]; };
  function ckSug(S, d) {
    if (!CKL || !BLISTO) return [];
    const ya = new Set(ckbDe(d).map(x => x.k)), out = [];
    areasV(d).forEach(id => { const x = id === 'rutina' ? { id: '', k: 'gob', n: 'Inspección de rutina' } : areaDe(S, id); if (!x || !x.k) return; IN().dePara(S, { tipos: ['ck'], k: x.k }).forEach(t => { if (!CKL[t.k] || ya.has(t.k) || out.some(o => o.t.k === t.k)) return; out.push({ t, aid: x.id || '', an: x.n }); }); });
    return out;
  }
  const VI = S => { const x = IN().I(S), v = x.vis = x.vis || {}; v.v = Array.isArray(v.v) ? v.v : []; return v; };
  const enAlcance = S => IN().vivos(S).filter(x => IN().enAlc(S, x));
  const areaDe = (S, id) => IN().I(S).u.find(x => x.id === id);
  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (!Z.a || Z.a.id !== a.id) { Z.mes = null; Z.q = ''; Z.qh = ''; }
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} }; VI(Z.S);
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };

  const anioPlan = () => IN().anioDe(Z.S, Z.a);
  const desdeDef = anio => { const h = A.hoyISO(); return +h.slice(0, 4) === anio ? h : anio + '-01-01'; };
  function fechas(cfg, anio, desde) {
    const dias = new Set(cfg.dias || []), d0 = new Date(anio, 0, 1), lun0 = dn(d0) - ((d0.getDay() + 6) % 7), cand = [];
    for (let d = new Date(d0); d.getFullYear() === anio; d.setDate(d.getDate() + 1)) if (dias.has(d.getDay())) cand.push({ f: iso(d), w: Math.floor((dn(d) - lun0) / 7), m: d.getMonth(), o: (d.getDay() + 6) % 7 });
    let sel = cand;
    if (cfg.frec === 'quincena') sel = cand.filter(x => (x.w - cand[0].w) % 2 === 0);
    else if (cfg.frec === 'mes') { const pri = {}, o0 = Math.min(...cand.map(x => x.o)); cand.forEach(x => { if (pri[x.m] === undefined && x.o === o0) pri[x.m] = x.w; }); sel = cand.filter(x => x.w === pri[x.m]); }
    const usadas = new Set(sel.map(x => x.f)), out = [], salt = [];
    const vale = d => d.getDay() !== 0 && (d.getDay() !== 6 || dias.has(6));
    sel.forEach(x => {
      const fe = feriado(x.f); if (!fe) { out.push({ f: x.f }); return; }
      const d = dd(x.f); let nf = null;
      for (let i = 1; i <= 4; i++) { const n = new Date(d); n.setDate(d.getDate() + i); const f2 = iso(n); if (Math.floor((dn(n) - lun0) / 7) !== x.w || n.getMonth() !== x.m) break; if (vale(n) && !feriado(f2) && !usadas.has(f2)) { nf = f2; break; } }
      if (nf) { usadas.add(nf); out.push({ f: nf, corr: `${fCorta(x.f)} es ${fe}: se corrió` }); } else salt.push({ f: x.f, t: `${fCorta(x.f)} (${fe})` });
    });
    return { L: out.filter(x => x.f >= desde).sort((p, q) => p.f.localeCompare(q.f)), salt: salt.filter(x => x.f >= desde).map(x => x.t) };
  }
  const tieneDatos = v => Object.values(v.ck || {}).some(o => Object.keys(o || {}).length) || ckbDe(v).length > 0 || Object.values(v.ckr || {}).some(o => Object.keys(o || {}).length) || (v.pr || []).length > 0 || !!(v.acta && (v.acta.asist || v.acta.res || v.acta.papel));
  const fija = (v, desde) => v.estado !== 'programada' || v.mano || v.ma || tieneDatos(v) || v.f < desde;
  function repartir(S) {
    const V = VI(S), cfg = V.cfg, P = IN().I(S).plan, L = enAlcance(S), hv = Math.max(1, +cfg.h || 4), sin = [];
    for (let m = 1; m <= 12; m++) {
      const vm = V.v.filter(v => +v.f.slice(5, 7) === m && v.estado !== 'cancelada');
      const libres = vm.filter(v => v.estado === 'programada' && !v.ma && !tieneDatos(v));
      libres.forEach(v => { v.areas = []; });
      const cub = {}; vm.filter(v => !libres.includes(v)).forEach(v => (v.areas || []).forEach(id => { cub[id] = (cub[id] || 0) + 1; }));
      const U = [];
      L.filter(x => ((P.it[x.id] || {}).m || []).includes(m)).sort((p, q) => (q.imp * q.prob) - (p.imp * p.prob)).forEach(x => { const n = Math.max(1, Math.ceil((+(P.it[x.id] || {}).h || hv) / hv)) - (cub[x.id] || 0); for (let i = 0; i < n; i++) U.push(x.id); });
      if (U.length && !libres.length) { sin.push(MESES[m - 1]); continue; }
      U.forEach((id, i) => { const v = libres[Math.floor(i * libres.length / U.length)]; if (!v.areas.includes(id)) v.areas.push(id); });
    }
    V.sin = sin;
  }
  function programar(S, a) {
    const V = VI(S), cfg = V.cfg, anio = anioPlan(), desde = cfg.desde || desdeDef(anio);
    const quedan = V.v.filter(v => fija(v, desde)), fuera = V.v.filter(v => !quedan.includes(v)), ya = new Set(quedan.map(v => v.f));
    const r = fechas(cfg, anio, desde);
    const nuevas = r.L.filter(x => !ya.has(x.f)).map(x => ({ id: nid(), f: x.f, corr: x.corr || '', resp: cfg.resp || '', estado: 'programada', sorpresa: false, areas: [], ck: {}, pr: [], acta: {} }));
    V.v = quedan.concat(nuevas).sort((p, q) => p.f.localeCompare(q.f));
    V.salt = r.salt; V.anio = anio; V.armado = new Date().toISOString(); V.por = A.iniciales();
    repartir(S);
    return fuera.filter(v => v.pend);
  }

  function preguntas(S, id) {
    if (id === 'rutina') return [['Recorrido general', CK.rutina]];
    const x = areaDe(S, id); if (!x) return [];
    if (x.k && x.k.startsWith('p:')) { const ar = PERS.areas[x.k.slice(2)]; if (ar && ar.t) return ar.t.map(([t, q]) => [t, q]); }
    return [[x.n, CK[x.k] || CK.gen]];
  }
  const areasV = v => (v.areas && v.areas.length ? v.areas : ['rutina']);
  const nomArea = (S, id) => id === 'rutina' ? 'Inspección de rutina' : ((areaDe(S, id) || {}).n || 'Área quitada');
  function avance(S, v) {
    let tot = 0, r = 0, no = 0;
    areasV(v).forEach(id => { const o = (v.ck || {})[id] || {}; preguntas(S, id).forEach(([, q], si) => q.forEach((_, qi) => { tot++; const x = o[si + '.' + qi]; if (x && x.r) { r++; if (x.r === 'no') no++; } })); });
    ckbDe(v).forEach(e => { tot += +e.n || 0; Object.values((v.ckr || {})[e.k] || {}).forEach(x => { if (x && x.r) { r++; if (x.r === 'nc') no++; } }); });
    return { tot, r, no };
  }
  function calcPr(p, fv) {
    if (p.t === 'arqueo') { const c = p.c || {}, ef = DEN.reduce((s, [k]) => s + num(c[k]) * num(k === '1b' ? 1 : k), 0), tot = ef + num(p.cheq) + num(p.vales), dif = tot - num(p.libros); return { ef, tot, dif, mal: Math.abs(dif) >= 0.005 && (p.libros !== '' && p.libros != null) }; }
    if (p.t === 'conteo') { const F = (p.fil || []).filter(f => f.des || f.cod); let du = 0, dq = 0, con = 0; F.forEach(f => { const d = num(f.fis) - num(f.sis); if (d) { con++; du += d; dq += d * num(f.cos); } }); return { n: F.length, con, du, dq, mal: con > 0 }; }
    if (p.t === 'permisos') { const lim = new Date(dd(fv)); lim.setDate(lim.getDate() + 60); const L = (p.fil || []).filter(f => f.n); const venc = L.filter(f => f.est === 'vencido' || (f.est !== 'na' && f.est !== 'no' && f.vence && f.vence < fv)), no = L.filter(f => f.est === 'no'), pronto = L.filter(f => f.est !== 'na' && f.est !== 'no' && f.vence && f.vence >= fv && f.vence <= iso(lim)); return { n: L.length, venc, no, pronto, mal: venc.length + no.length > 0 }; }
    return {};
  }
  function posibles(S) {
    const out = [];
    VI(S).v.forEach(v => {
      areasV(v).forEach(id => { const o = (v.ck || {})[id] || {}; preguntas(S, id).forEach(([, q], si) => q.forEach((t, qi) => { const x = o[si + '.' + qi]; if (x && x.r === 'no') out.push({ k: `${v.id}|ck|${id}|${si}.${qi}`, aid: id === 'rutina' ? '' : id, tipo: 'ck', v, area: nomArea(S, id), t, n: x.n || '' }); })); });
      ckbDe(v).forEach(e => Object.entries((v.ckr || {})[e.k] || {}).sort(([p], [q]) => ordQ(p, q)).forEach(([q, x]) => { if (x && x.r === 'nc') out.push({ k: `${v.id}|ckb|${e.k}|${q}`, aid: e.aid && areaDe(S, e.aid) ? e.aid : '', tipo: 'ckb', v, area: e.t, t: x.q || 'Punto del checklist', n: x.n || '', lib: e.k }); }));
      (v.pr || []).forEach((p, pi) => { const c = calcPr(p, v.f); if (!c.mal) return; const b = { k: `${v.id}|pr|${pi}`, aid: '', tipo: p.t, v };
        if (p.t === 'arqueo') out.push({ ...b, area: 'Arqueo de caja' + (p.caja ? ' · ' + p.caja : ''), t: `Diferencia de ${qq(c.dif)} contra el saldo del sistema`, n: p.nota || '' });
        if (p.t === 'conteo') out.push({ ...b, area: 'Conteo de inventario' + (p.bod ? ' · ' + p.bod : ''), t: `${c.con} ${c.con === 1 ? 'producto no cuadra' : 'productos no cuadran'}: ${qq(c.dq)} de diferencia`, n: p.nota || '' });
        if (p.t === 'permisos') out.push({ ...b, area: 'Permisos', t: [c.venc.length ? `Vencidos: ${c.venc.map(f => f.n).join(', ')}` : '', c.no.length ? `No los tiene: ${c.no.map(f => f.n).join(', ')}` : ''].filter(Boolean).join(' · '), n: p.nota || '' });
      });
    });
    return out;
  }

  const avisar = lista => { const p = (Z.avq || Promise.resolve()).then(() => avisar0(lista)); Z.avq = p.catch(() => {}); return p; };
  async function avisar0(lista) {
    if (!A.pendAud) return { n: 0, err: '' };
    const a = Z.a, V = VI(Z.S), on = !!(V.cfg && V.cfg.avisar), hoy = A.hoyISO(), lim = (() => { const x = dd(hoy); x.setDate(x.getDate() + DIAS_AV); return iso(x); })(); let n = 0, err = '';
    for (const v of lista) {
      const quiere = on && v.estado === 'programada' && !!v.resp && !v.fuera && v.f <= lim;
      try {
        if (!quiere) { if (v.pend) { await A.pendAud(v.estado === 'hecha' ? { id: v.pend, estado: 'hecho' } : { id: v.pend, borrar: true }); delete v.pend; delete v.pk; n++; } continue; }
        if (!v.pend && v.f < hoy) continue;
        const pk = [v.f, v.resp, areasV(v).join(','), v.sorpresa ? 1 : 0].join('|'); if (v.pend && v.pk === pk) continue;
        const ar = areasV(v).map(id => nomArea(Z.S, id)).join(', ');
        const r = await A.pendAud({ id: v.pend || null, email: v.resp, titulo: `AuditOS · ${a.entidad}: visita de M ONE Assurance${v.sorpresa ? ' (sorpresa)' : ''}`, detalle: `Visita del ${fLarga(v.f)}. Áreas: ${ar}.${v.sorpresa ? ' Es visita sorpresa: no se le avisa a la entidad.' : ''} Se registra en AuditOS › M ONE Assurance › Visitas e inspecciones.`, cliente_id: a.cliente_id, fecha_limite: v.f });
        v.pend = r && r.id; v.pk = pk; n++;
      } catch (x) { err = x.message || String(x); }
    }
    return { n, err };
  }

  const heroe = (eti, h2, p, extra) => `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">${eti}</span><h2>${h2}</h2><p>${p}</p></div>${extra ? `<div class="aud-heroe-b">${extra}</div>` : ''}</section>`;
  const T = 'Visitas e inspecciones';
  async function pintar(cn) {
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); await datos(); if (a && a.enfoque === 'interna') { await cargar(a); prepCk().catch(() => {}); } } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    const ir = '<button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre la lista de tus auditorías">Ir a Mis auditorías</button>';
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app">${heroe('M ONE Assurance', 'Abre una auditoría', 'Escoge en «Mis auditorías» la de M ONE Assurance (auditoría interna) que vas a trabajar.', ir)}</div>`; return; }
    if (a.enfoque !== 'interna') { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app">${heroe('M ONE Assurance', 'Esta auditoría es externa', 'Las visitas e inspecciones son de M ONE Assurance, la auditoría interna. Para usarlas, crea en «Mis auditorías» una auditoría con enfoque «M ONE Assurance (auditoría interna)».', ir)}</div>`; return; }
    dibujar(cn);
    const V = VI(Z.S); if (ed() && V.cfg && V.cfg.avisar && A.pendAud) { const r = await avisar(V.v); if (r.n && await enCola() && cn.querySelector('.aud-vi')) quieto(cn, () => dibujar(cn)); }
  }

  function dibujar(cn) {
    const a = Z.a, S = Z.S, V = VI(S), cfg = V.cfg, e2 = ed(), anio = anioPlan(), hayPlan = Object.keys(IN().I(S).plan.it).length > 0, hoy = A.hoyISO();
    const L = V.v.filter(v => v.estado !== 'cancelada'), hechas = L.filter(v => v.estado === 'hecha'), prox = L.find(v => v.estado === 'programada' && v.f >= hoy), sorp = L.filter(v => v.sorpresa).length;
    const cab = heroe(`M ONE Assurance · ${esc(a.entidad)} ${esc(anio)}`, 'Visitas e inspecciones', 'Escoge los días fijos de visita y cada cuánto. El sistema arma el año, se salta los feriados y reparte en cada visita las áreas que el plan anual pone en ese mes. En cada visita llenas el checklist, las pruebas rápidas y el acta.',
      !hayPlan ? bt('Ir al plan anual', 'data-aud-ir="aud-planint"', 'Primero arma el plan anual: de ahí salen las áreas de cada visita', 'm-btn-primario') : !cfg ? bt('Programar las visitas', 'data-vi-cfg', 'Escoge los días, la frecuencia y quién va; el sistema arma el año', 'm-btn-primario', e2 ? '' : 'disabled') : '');
    let cuerpo = '';
    if (cfg) {
      const dias = (cfg.dias || []).slice().sort((p, q) => ((p + 6) % 7) - ((q + 6) % 7)).map(d => DS[d]), txtD = dias.length > 1 ? dias.slice(0, -1).join(', ') + ' y ' + dias[dias.length - 1] : dias[0] || 'sin días';
      const conf = `<section class="aud-card aud-vi-conf"><div class="aud-vi-ct"><b>${esc(txtD.charAt(0).toUpperCase() + txtD.slice(1))} · ${esc((FREC.find(f => f[0] === cfg.frec) || FREC[0])[1].toLowerCase())}</b><small>${esc(cfg.h || 4)} h por visita · va ${esc(nomDe(cfg.resp) || 'sin responsable')} · desde ${esc(fCorta(cfg.desde || desdeDef(anio)))} · ${cfg.avisar ? `avisa en Mi día ${DIAS_AV} días antes` : 'sin avisos en Mi día'}</small></div><div class="aud-in-acc">${bt('Cambiar días y frecuencia', 'data-vi-cfg', 'Cambia los días, la frecuencia, las horas o quién va; vuelve a programar lo que no tiene nada', '', e2 ? '' : 'disabled')}</div></section>`;
      const kp = (l, v, s) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b>${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
      const kpis = `<div class="aud-kpis">${kp('Visitas en el año', L.length, `${V.v.length - L.length ? (V.v.length - L.length) + ' canceladas' : 'sin canceladas'}`)}${kp('Hechas', hechas.length, L.length ? Math.round(hechas.length * 100 / L.length) + ' % del año' : '')}${kp('Próxima', prox ? esc(fCorta(prox.f)) : '—', prox ? esc(areasV(prox).map(id => nomArea(S, id)).join(', ')) : 'No hay visitas por venir')}${kp('Sorpresa', sorp, 'No se le muestran a la entidad')}</div>`;
      const nuevosPlan = enAlcance(S).filter(x => ((IN().I(S).plan.it[x.id] || {}).m || []).length && !V.v.some(v => (v.areas || []).includes(x.id))).length;
      const av = [(V.salt || []).length ? `${V.salt.length === 1 ? 'Se saltó 1 día' : `Se saltaron ${V.salt.length} días`} por feriado sin otro día libre en esa semana: ${V.salt.join(', ')}.` : '', (V.sin || []).length ? `En ${V.sin.join(', ')} hay áreas del plan pero ninguna visita: agrega un día o cambia la frecuencia.` : '', nuevosPlan ? `${nuevosPlan} ${nuevosPlan === 1 ? 'área del plan no tiene' : 'áreas del plan no tienen'} visita: «Cambiar días y frecuencia» › «Programar» las reparte.` : ''].filter(Boolean);
      const hay = new Set(V.v.map(v => +v.f.slice(5, 7)));
      if (!Z.mes || !hay.has(Z.mes)) Z.mes = hay.has(+hoy.slice(5, 7)) && +hoy.slice(0, 4) === anio ? +hoy.slice(5, 7) : ([...hay].sort((p, q) => p - q)[0] || 1);
      const chips = `<div class="erp-chips aud-vi-meses" role="group" aria-label="Mes">${MESES.map((m, i) => { const n = V.v.filter(v => +v.f.slice(5, 7) === i + 1).length; return `<button type="button" class="m-chip" data-vi-mes="${i + 1}" aria-pressed="${Z.mes === i + 1}" title="Muestra las visitas de ${m.toLowerCase()}" ${n ? '' : 'disabled'}>${MC[i]} · ${n}</button>`; }).join('')}</div>`;
      const VM = V.v.filter(v => +v.f.slice(5, 7) === Z.mes);
      const lista = `<section class="aud-card"><div class="aud-in-lcab"><h3>${esc(MESES[Z.mes - 1])} ${esc(anio)}</h3><div class="aud-in-acc">${bt('＋ Agregar una visita', 'data-vi-nueva', 'Agrega una visita fuera de los días fijos, por ejemplo por un evento', '', e2 ? '' : 'disabled')}</div></div>${chips}${VM.length > 12 ? `<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar visita</span><input type="search" data-vi-q placeholder="Día, área o responsable" autocomplete="off" value="${esc(Z.q)}"></label></div>` : ''}<div class="aud-in-lista" data-vi-lista>${htmlVisitas(VM)}</div></section>`;
      const SG = IN().I(S).halSug || {}, P0 = posibles(S), PH = P0.filter(x => !SG[x.k]), rev = P0.length - PH.length;
      const hall = P0.length ? `<section class="aud-card"><div class="aud-in-lcab"><h3>Posibles hallazgos · ${PH.length}</h3><div class="aud-in-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="aud-ihal" title="Abre «Hallazgos y plan de acción» para volverlos hallazgos o descartarlos">Ir a Hallazgos y plan de acción</button></div></div><p class="m-texto-suave">Salen de lo marcado «No» en los checklists y de las pruebas que no cuadran. Se vuelven hallazgos o se descartan en «Hallazgos y plan de acción».${rev ? ` Ya ${rev === 1 ? 'se revisó 1' : 'se revisaron ' + rev}.` : ''}</p>${PH.length > 12 ? `<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar posible hallazgo</span><input type="search" data-vi-qh placeholder="Área, pregunta o nota" autocomplete="off" value="${esc(Z.qh)}"></label></div>` : ''}<div class="aud-in-lista" data-vi-hl>${PH.length ? htmlHall(PH) : '<p class="m-texto-suave">Todo ya se revisó.</p>'}</div></section>` : '';
      cuerpo = conf + kpis + (av.length ? `<section class="aud-card aud-in-avisos">${av.map(t => `<p>${esc(t)}</p>`).join('')}</section>` : '') + (V.v.length ? lista : `<section class="aud-card"><p class="m-texto-suave">No salió ninguna visita con esos días desde la fecha escogida.</p></section>`) + hall;
    } else if (hayPlan) cuerpo = `<section class="aud-card"><p class="m-texto-suave">Todavía no hay visitas. Con «Programar las visitas» escoges, por ejemplo, martes y jueves cada semana; el sistema arma todo el año, se salta los feriados de la firma y reparte las áreas del plan anual en esas visitas.</p></section>`;
    cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app aud-in aud-vi">${cab}${cuerpo}${e2 ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
    IN().paso(cn, 'aud-visitas', Z.S, Z.a);
  }
  function htmlVisitas(VM) {
    const S = Z.S, q = nrm(Z.q), e2 = ed();
    const L = VM.filter(v => !q || nrm([fCorta(v.f), fLarga(v.f), nomDe(v.resp), ...areasV(v).map(id => nomArea(S, id))].join(' ')).includes(q));
    if (!L.length) return '<p class="m-texto-suave">Nada con esa búsqueda.</p>';
    return L.map(v => { const av = avance(S, v), est = ESTV.find(x => x[0] === v.estado) || ESTV[0], cls = v.estado === 'hecha' ? 'ok' : v.estado === 'cancelada' ? '' : 'medio';
      return `<div class="aud-in-fila${v.estado === 'cancelada' ? ' q' : ''}"><div class="aud-in-n"><b>${esc(fCorta(v.f).replace(/^./, c => c.toUpperCase()))}</b><small>${esc(areasV(v).map(id => nomArea(S, id)).join(' · '))}</small><small>${esc(nomDe(v.resp) || 'Sin responsable')}${v.corr ? ' · ' + esc(v.corr) : ''}${v.mano ? ' · cambiada a mano' : ''}</small></div><div class="aud-in-est"><span class="aud-chip ${cls}">${est[1]}</span>${v.sorpresa ? '<span class="aud-chip mal" title="No se le avisa a la entidad">Sorpresa</span>' : ''}<span class="aud-chip" title="Preguntas del checklist respondidas">Checklist ${av.r}/${av.tot}</span>${av.no ? `<span class="aud-chip mal" title="Respuestas en «No» o «No cumple»: posibles hallazgos">${av.no} en No</span>` : ''}${(v.pr || []).length ? `<span class="aud-chip" title="Pruebas rápidas hechas">${v.pr.length} ${v.pr.length === 1 ? 'prueba' : 'pruebas'}</span>` : ''}${v.acta && v.acta.papel ? '<span class="aud-chip ok" title="El acta está guardada en PDF en la carpeta">Acta en PDF</span>' : ''}</div><div class="aud-in-acc"><button type="button" class="m-icono-btn aud-in-lapiz" data-vi-ed="${v.id}" title="${e2 ? 'Abre la visita: checklist, pruebas rápidas y acta' : 'Abre la visita para verla'}" aria-label="Abrir la visita del ${esc(fLarga(v.f))}">${lapiz}</button></div></div>`; }).join('');
  }
  function htmlHall(PH) {
    const q = nrm(Z.qh), L = PH.filter(x => !q || nrm([x.area, x.t, x.n, fCorta(x.v.f)].join(' ')).includes(q));
    if (!L.length) return '<p class="m-texto-suave">Nada con esa búsqueda.</p>';
    return L.map(x => `<div class="aud-in-fila"><div class="aud-in-n"><b>${esc(x.t)}</b><small>${esc(x.area)} · visita del ${esc(fCorta(x.v.f))}${x.n ? ' · ' + esc(x.n) : ''}</small></div><div class="aud-in-est"><span class="aud-chip mal">Revisar</span></div><div class="aud-in-acc"><button type="button" class="m-icono-btn aud-in-lapiz" data-vi-ed="${x.v.id}" title="Abre la visita donde salió" aria-label="Abrir la visita del ${esc(fLarga(x.v.f))}">${lapiz}</button></div></div>`).join('');
  }

  function hojaCfg(cn) {
    const V = VI(Z.S), anio = anioPlan(), c = V.cfg || { dias: [2, 4], frec: 'semana', h: 4, resp: '', avisar: true, desde: desdeDef(anio) }, M = miembros(Z.a);
    const resp = c.resp || ((M.find(m => m.rol === 'principal') || M[0] || {}).email || '');
    const f = A.abrirHoja('Días de visita', `<form class="erp-hoja-cuerpo" data-vi-cform>
      <fieldset class="aud-in-mchk aud-vi-dias"><legend>Días de visita</legend>${[1, 2, 3, 4, 5, 6].map(d => `<label><input type="checkbox" name="d" value="${d}" ${(c.dias || []).includes(d) ? 'checked' : ''}><span>${DS[d].charAt(0).toUpperCase() + DS[d].slice(1)}</span></label>`).join('')}</fieldset>
      <fieldset class="aud-in-mchk aud-vi-frec"><legend>Cada cuánto</legend>${FREC.map(([k, n, d]) => `<label title="${esc(d)}"><input type="radio" name="frec" value="${k}" ${c.frec === k ? 'checked' : ''}><span>${n}</span></label>`).join('')}</fieldset>
      <div class="erp-campos-2"><label class="erp-campo"><span>Horas por visita</span><input type="number" name="h" min="1" max="12" step="1" value="${esc(c.h || 4)}"></label>
      <label class="erp-campo"><span>Desde</span><input type="date" name="desde" value="${esc(c.desde || desdeDef(anio))}" min="${anio}-01-01" max="${anio}-12-31"></label>
      <label class="erp-campo aud-cn-ancho"><span>Quién va</span><select name="resp"><option value="">Sin responsable</option>${M.map(m => `<option value="${esc(String(m.email).toLowerCase())}" ${String(resp).toLowerCase() === String(m.email).toLowerCase() ? 'selected' : ''}>${esc(m.nombre || m.email)}</option>`).join('')}</select></label></div>
      <label class="aud-in-chk"><input type="checkbox" name="avisar" ${c.avisar !== false ? 'checked' : ''}><span>Avisar cada visita en Mi día y la agenda de quien va, desde ${DIAS_AV} días antes</span></label>
      <p class="m-texto-suave">Los feriados salen de «Días inhábiles» de la firma (y los de ley si ese año no tiene ninguno). Si una visita cae en feriado se corre al siguiente día libre de esa semana. Las visitas que ya tienen algo, las hechas y las cambiadas a mano no se tocan.</p></form>`,
      '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-vi-cok title="Arma las visitas del año con estos días">Programar</button>');
    const fm = f.querySelector('[data-vi-cform]');
    f.querySelector('[data-vi-cok]').addEventListener('click', async ev => {
      const b = ev.currentTarget; if (b.disabled) return;
      const dias = [...fm.querySelectorAll('[name="d"]:checked')].map(x => +x.value); if (!dias.length) { A.aviso('Escoge al menos un día.', 4000); return; }
      const ir = async () => {
        b.disabled = true; const ant = V.cfg;
        V.cfg = { dias, frec: (fm.querySelector('[name="frec"]:checked') || {}).value || 'semana', h: Math.max(1, +fm.h.value || 4), desde: fm.desde.value || desdeDef(anio), resp: fm.resp.value, avisar: fm.avisar.checked };
        if (ant && ant.resp !== V.cfg.resp) V.v.forEach(v => { if (v.estado === 'programada' && !v.mano && (v.resp || '') === (ant.resp || '')) v.resp = V.cfg.resp; });
        const fuera = programar(Z.S, Z.a); fuera.forEach(v => { v.fuera = true; });
        if (!(await enCola())) { b.disabled = false; return; }
        f.remove(); quieto(cn, () => dibujar(cn));
        const lista = fuera.concat(V.v), cuantas = V.v.filter(v => v.estado === 'programada').length;
        A.aviso(`${cuantas} visitas programadas.${V.cfg.avisar && A.pendAud ? ` Mandando a Mi día las de los próximos ${DIAS_AV} días…` : ''}`, 6000);
        const r = await avisar(lista); if (r.n) await enCola();
        if (r.err) A.aviso('Algunos avisos no se pudieron mandar: ' + r.err, 9000); else if (r.n) A.aviso(`Listo: ${r.n} ${r.n === 1 ? 'aviso actualizado' : 'avisos actualizados'} en Mi día y la agenda.`, 6000);
      };
      if (V.v.length) A.confirmar('¿Volver a programar?', 'Se arman otra vez las visitas que no tienen nada. Las hechas, las canceladas, las cambiadas a mano y las que ya tienen checklist, pruebas o acta se quedan como están.', 'Programar', ir); else ir();
    });
  }

  function hojaVisita(cn, v0, nueva) {
    const S = Z.S, V = VI(S), e2 = ed(), d = clon(v0); d.ck = d.ck || {}; d.pr = d.pr || []; d.acta = d.acta || {}; d.areas = d.areas || [];
    let tab = 'datos', qck = '';
    const dis = e2 ? '' : 'disabled';
    const f = A.abrirHoja(nueva ? 'Visita nueva' : 'Visita del ' + fLarga(v0.f), `<div class="erp-hoja-cuerpo aud-vi-hoja"><div class="aud-fp-tabs" role="tablist" aria-label="Partes de la visita">${[['datos', 'Datos'], ['ck', 'Checklist'], ['pr', 'Pruebas rápidas'], ['acta', 'Acta']].map(([k, n]) => `<button type="button" role="tab" class="m-btn m-btn-sm" data-vh-tab="${k}" title="Muestra ${n.toLowerCase()} de la visita">${n}</button>`).join('')}</div><div data-vh-panel></div></div>`,
      `${!nueva && e2 ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-vh-pdf title="Guarda la visita y su acta en PDF en la carpeta de la auditoría">Guardar el acta en PDF</button>' : ''}${e2 ? '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-vh-ok title="Guarda la visita">Guardar</button>' : ''}`);
    const panel = f.querySelector('[data-vh-panel]'), M = miembros(Z.a);
    const pintarTabs = () => f.querySelectorAll('[data-vh-tab]').forEach(b => { const on = b.dataset.vhTab === tab; b.classList.toggle('m-btn-primario', on); b.classList.toggle('m-btn-secundario', !on); b.setAttribute('aria-selected', on); });
    const ojo = () => { if (!/^\d{4}-\d{2}-\d{2}$/.test(d.f || '')) return ''; const fe = feriado(d.f), dw = dd(d.f).getDay(); return fe || dw === 0 ? `<p class="aud-vi-ojo">${fe ? esc(fCorta(d.f)) + ' es ' + esc(fe) : 'Ese día es domingo'}: revisa si de verdad se va.</p>` : ''; };
    const datosH = () => { const L = enAlcance(S), mes = +String(d.f || '').slice(5, 7), P = IN().I(S).plan.it, del = L.filter(x => ((P[x.id] || {}).m || []).includes(mes)), otras = L.filter(x => !del.includes(x));
      const chk = x => `<label><input type="checkbox" name="ar" value="${x.id}" ${d.areas.includes(x.id) ? 'checked' : ''} ${dis}><span>${esc(x.n)}</span></label>`;
      return `<div class="erp-campos-2"><label class="erp-campo"><span>Fecha</span><input type="date" data-vh="f" value="${esc(d.f || '')}" ${dis}></label>
        <label class="erp-campo"><span>Estado</span><select data-vh="estado" ${dis}>${ESTV.map(([k, n]) => `<option value="${k}" ${d.estado === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <label class="erp-campo aud-cn-ancho"><span>Quién va</span><select data-vh="resp" ${dis}><option value="">Sin responsable</option>${M.map(m => `<option value="${esc(String(m.email).toLowerCase())}" ${String(d.resp || '').toLowerCase() === String(m.email).toLowerCase() ? 'selected' : ''}>${esc(m.nombre || m.email)}</option>`).join('')}</select></label></div>
        <div data-vh-ojo>${ojo()}</div>
        <label class="aud-in-chk"><input type="checkbox" data-vh="sorpresa" ${d.sorpresa ? 'checked' : ''} ${dis}><span>Visita sorpresa: no se le avisa a la entidad ni se le muestra en su portal</span></label>
        <fieldset class="aud-in-mchk aud-vi-areas"><legend>Áreas de esta visita</legend>${L.length > 12 ? '<input type="search" class="aud-vi-bus" data-vh-qa placeholder="Buscar área" aria-label="Buscar área" autocomplete="off">' : ''}${del.length ? `<p class="aud-vi-sub">Del plan de ${esc(MESES[mes - 1] ? MESES[mes - 1].toLowerCase() : 'ese mes')}</p>${del.map(chk).join('')}` : ''}${otras.length ? `<p class="aud-vi-sub">Otras del universo</p>${otras.map(chk).join('')}` : ''}${L.length ? '' : '<p class="m-texto-suave">El universo no tiene áreas en el alcance.</p>'}</fieldset>
        <p class="m-texto-suave">Sin áreas, la visita es una inspección de rutina con su propio checklist.</p>`; };
    const ckH = () => { let tot = 0, r = 0, no = 0;
      const bloques = areasV(d).map(id => { const o = d.ck[id] || {}; return `<details class="aud-vi-ck" open><summary><b>${esc(nomArea(S, id))}</b></summary>${preguntas(S, id).map(([t, q], si) => `<div class="aud-vi-sec">${t !== nomArea(S, id) ? `<p class="aud-vi-sub">${esc(t)}</p>` : ''}${q.map((p, qi) => { const k = si + '.' + qi, x = o[k] || {}; tot++; if (x.r) r++; if (x.r === 'no') no++; const nm = `r-${id}-${k}`;
        return `<div class="aud-vi-q" data-vq="${esc(nrm(p))}"><p>${esc(p)}</p><div class="aud-vi-r" role="radiogroup" aria-label="Respuesta">${[['si', 'Sí'], ['no', 'No'], ['na', 'No aplica']].map(([rv, rn]) => `<label class="aud-vi-op ${rv}"><input type="radio" name="${esc(nm)}" value="${rv}" data-ck="${esc(id)}|${k}" ${x.r === rv ? 'checked' : ''} ${dis}><span>${rn}</span></label>`).join('')}</div><input type="text" class="aud-vi-nota" data-ckn="${esc(id)}|${k}" value="${esc(x.n || '')}" placeholder="${x.r === 'no' ? 'Qué se encontró (va al posible hallazgo)' : 'Nota'}" aria-label="Nota" ${dis}></div>`; }).join('')}</div>`).join('')}</details>`; }).join('');
      const av = avance(S, d);
      return `${segH()}<p class="aud-vi-cont" data-vh-cont>Respondidas ${av.r} de ${av.tot}${av.no ? ` · <b>${av.no} en No</b>` : ''}</p>${av.tot > 12 ? `<input type="search" class="aud-vi-bus" data-vh-qc placeholder="Buscar pregunta" aria-label="Buscar pregunta" autocomplete="off" value="${esc(qck)}">` : ''}${bloques}${ckbH()}`; };
    const halPk = (k, q) => `${d.id}|ckb|${k}|${q}`;
    const halBtn = (k, q) => { const sg = (IN().I(S).halSug || {})[halPk(k, q)], ya = sg && sg.e === 'hallazgo'; return bt(ya ? 'Ver el hallazgo' : 'Pasar a hallazgo', `data-ckb-hal="${esc(k)}|${q}"`, ya ? 'Guarda la visita y abre el hallazgo que ya salió de este punto' : 'Guarda la visita y abre en «Hallazgos y plan de acción» el hallazgo ya llenado con este punto'); };
    const ckbH = () => {
      if (!CKL || !BLISTO) { prepCk().then(() => { if (f.isConnected && tab === 'ck') enHoja(pintarP); }).catch(() => { const el = panel.querySelector('[data-ckb-carga]'); if (el) el.textContent = 'No se pudieron leer los checklists de la biblioteca.'; }); return '<section class="aud-vi-ckb"><p class="m-texto-suave" data-ckb-carga>Cargando los checklists de la biblioteca…</p></section>'; }
      const U = ckbDe(d), usados = U.map(e => { const o = (d.ckr || {})[e.k] || {}, secs = CKL[e.k] || [];
        return `<details class="aud-vi-ck aud-vi-ckbu" open><summary><b>${esc(e.t)}</b><small>${e.aid && areaDe(S, e.aid) ? esc(nomArea(S, e.aid)) + ' · ' : ''}checklist de la biblioteca</small></summary>${e2 ? `<div class="aud-in-acc aud-vi-ckbacc">${bt('Quitar de la visita', `data-ckb-del="${esc(e.k)}"`, 'Quita este checklist y sus respuestas de la visita al guardar')}</div>` : ''}${secs.map(([t, q], si) => `<div class="aud-vi-sec">${t ? `<p class="aud-vi-sub">${esc(t)}</p>` : ''}${q.map((p, qi) => { const key = si + '.' + qi, x = o[key] || {}, nm = `b-${e.k}-${key}`;
          return `<div class="aud-vi-q" data-vq="${esc(nrm(p))}"><p>${esc(p)}</p><div class="aud-vi-r" role="radiogroup" aria-label="Resultado">${RCK.map(([rv, rn, cl]) => `<label class="aud-vi-op ${cl}"><input type="radio" name="${esc(nm)}" value="${rv}" data-cb="${esc(e.k)}|${key}" ${x.r === rv ? 'checked' : ''} ${dis}><span>${rn}</span></label>`).join('')}</div><input type="text" class="aud-vi-nota" data-cbn="${esc(e.k)}|${key}" value="${esc(x.n || '')}" placeholder="${x.r === 'nc' ? 'Qué se encontró (va al posible hallazgo)' : 'Nota'}" aria-label="Nota" ${dis}>${e2 ? `<div class="aud-vi-cbh" data-cbh="${esc(e.k)}|${key}" ${x.r === 'nc' ? '' : 'hidden'}>${halBtn(e.k, key)}</div>` : ''}</div>`; }).join('')}</div>`).join('')}</details>`; }).join('');
      if (!e2) return usados;
      const sug = ckSug(S, d), ya = new Set(U.map(x => x.k)), otros = IN().dePara(S, { tipos: ['ck'] }).filter(t => CKL[t.k] && !ya.has(t.k) && !sug.some(z => z.t.k === t.k));
      const fila = (t, aid, para) => `<div class="aud-vi-ckbf" data-ckbq="${esc(nrm(t.e.t))}"><div class="aud-vi-ckbn"><b>${esc(IN().tilde(t.e.t))}</b><small>${nPreg(t.k)} ${nPreg(t.k) === 1 ? 'punto' : 'puntos'}${para ? ' · para ' + esc(para) : ''}</small></div>${bt('Usar en esta visita', `data-ckb-add="${esc(t.k)}|${esc(aid)}"`, 'Agrega este checklist a la visita para marcar Cumple, No cumple o No aplica')}</div>`;
      const add = `<section class="aud-vi-ckb"><h4>Checklists de la biblioteca</h4><p class="m-texto-suave">Los checklists de auditoría interna de la biblioteca de la firma. Cada punto se marca Cumple, No cumple o No aplica, con nota; lo que no cumple sale en los posibles hallazgos.</p>${sug.length ? `<p class="aud-vi-sub">Para ${esc([...new Set(sug.map(z => z.an))].join(', '))}</p>${sug.map(z => fila(z.t, z.aid, z.an)).join('')}` : `<p class="m-texto-suave">${U.length ? 'Ya están en la visita los checklists de sus áreas.' : 'La biblioteca no tiene un checklist propio para las áreas de esta visita; escoge uno de los otros.'}</p>`}${otros.length ? `<details class="aud-vi-ckotros"><summary title="Todos los demás checklists de la biblioteca de auditoría interna">Otros checklists de la biblioteca · ${otros.length}</summary>${otros.length > 12 ? '<input type="search" class="aud-vi-bus" data-ckb-qo placeholder="Buscar checklist" aria-label="Buscar checklist" autocomplete="off">' : ''}<div data-ckb-otros>${otros.map(t => fila(t, '', '')).join('')}</div></details>` : ''}</section>`;
      return usados + add; };
    const segH = () => { const H = window.MonterrosoAudIHal, L = H && H.segDeVisita ? H.segDeVisita(S, d) : []; if (!L.length) return ''; d.seg = d.seg || {};
      return `<section class="aud-vi-segck"><h4>Seguimiento del plan de acción · ${L.length}</h4><p class="m-texto-suave">Acciones abiertas de los hallazgos de ${(d.areas || []).length ? 'estas áreas' : 'la entidad que ya vencieron'}. Si ya se implementó, marca «Sí» y al guardar queda como implementada.</p>${L.map(({ h, c }) => { const x = d.seg[c.id] || {}, nm = 'sg-' + c.id;
        return `<div class="aud-vi-q"><p><b>Hallazgo ${esc(h.n)}:</b> ${esc(c.accion)}<br><small class="m-texto-suave">${esc(c.resp || 'Sin responsable')}${c.fecha ? ' · ' + (c.fecha < A.hoyISO() ? 'venció' : 'vence') + ' el ' + esc(fLarga(c.fecha)) : ''}</small></p><div class="aud-vi-r" role="radiogroup" aria-label="¿Ya se implementó?">${[['si', 'Sí, implementada'], ['no', 'Todavía no']].map(([rv, rn]) => `<label class="aud-vi-op ${rv}"><input type="radio" name="${esc(nm)}" value="${rv}" data-sg="${esc(c.id)}" ${x.r === rv ? 'checked' : ''} ${dis}><span>${rn}</span></label>`).join('')}</div><input type="text" class="aud-vi-nota" data-sgn="${esc(c.id)}" value="${esc(x.n || '')}" placeholder="Qué se vio" aria-label="Nota del seguimiento" ${dis}></div>`; }).join('')}</section>`; };
    const totPr = (p, i) => { const c = calcPr(p, d.f);
      if (p.t === 'arqueo') return `Efectivo ${qq(c.ef)} · total ${qq(c.tot)}${p.libros !== '' && p.libros != null ? ` · diferencia <b class="${c.mal ? 'mal' : 'ok'}">${qq(c.dif)}</b>` : ''}`;
      if (p.t === 'conteo') return `${c.n} ${c.n === 1 ? 'producto contado' : 'productos contados'} · ${c.con ? `<b class="mal">${c.con} ${c.con === 1 ? 'no cuadra' : 'no cuadran'}: ${qq(c.dq)}</b>` : '<b class="ok">todo cuadra</b>'}`;
      if (p.t === 'permisos') return `${c.n} permisos · ${c.venc.length ? `<b class="mal">${c.venc.length} ${c.venc.length === 1 ? 'vencido' : 'vencidos'}</b>` : 'ninguno vencido'}${c.no.length ? ` · <b class="mal">${c.no.length} no ${c.no.length === 1 ? 'lo' : 'los'} tiene</b>` : ''}${c.pronto.length ? ` · <b class="medio">${c.pronto.length} ${c.pronto.length === 1 ? 'vence' : 'vencen'} en 60 días</b>` : ''}`;
      return ''; };
    const prH = () => {
      const caja = (p, i) => { const qd = (k, ph, w) => `<input data-pr="${i}" data-pk="${k}" value="${esc(p[k] == null ? '' : p[k])}" placeholder="${esc(ph)}" aria-label="${esc(ph)}" ${w ? 'inputmode="decimal"' : ''} ${dis}>`;
        let cuerpo = '';
        if (p.t === 'arqueo') cuerpo = `<div class="aud-vi-g3">${qd('caja', 'Caja o fondo')}${qd('quien', 'Responsable de la caja')}${qd('hora', 'Hora del arqueo')}</div><div class="aud-vi-tab" role="table" aria-label="Denominaciones"><div class="aud-vi-tr aud-vi-th" role="row"><span role="columnheader">Denominación</span><span role="columnheader">Cantidad</span><span role="columnheader" class="n">Subtotal</span></div>${DEN.map(([k, n]) => `<div class="aud-vi-tr" role="row"><span role="cell">${n}</span><span role="cell"><small class="aud-vi-ml">Cantidad</small><input data-pr="${i}" data-pc="${k}" value="${esc((p.c || {})[k] || '')}" inputmode="numeric" aria-label="Cantidad de ${esc(n)}" ${dis}></span><span role="cell" class="n" data-prs="${i}|${k}">${qq(num((p.c || {})[k]) * num(k === '1b' ? 1 : k))}</span></div>`).join('')}</div><div class="aud-vi-g3"><label class="erp-campo"><span>Cheques en caja</span>${qd('cheq', 'Q 0.00', 1)}</label><label class="erp-campo"><span>Vales y recibos</span>${qd('vales', 'Q 0.00', 1)}</label><label class="erp-campo"><span>Saldo según el sistema</span>${qd('libros', 'Q 0.00', 1)}</label></div>`;
        if (p.t === 'conteo') cuerpo = `${qd('bod', 'Bodega o ubicación')}<div class="aud-vi-tab aud-vi-t5" role="table" aria-label="Productos contados"><div class="aud-vi-tr aud-vi-th" role="row"><span role="columnheader">Código</span><span role="columnheader">Producto</span><span role="columnheader">Sistema</span><span role="columnheader">Físico</span><span role="columnheader">Costo unitario</span></div>${(p.fil || []).map((r, j) => `<div class="aud-vi-tr" role="row">${[['cod', 'Código'], ['des', 'Producto'], ['sis', 'Sistema'], ['fis', 'Físico'], ['cos', 'Costo unitario']].map(([k, n]) => `<span role="cell"><small class="aud-vi-ml">${n}</small><input data-pr="${i}" data-pf="${j}|${k}" value="${esc(r[k] || '')}" aria-label="${n}" ${/sis|fis|cos/.test(k) ? 'inputmode="decimal"' : ''} ${dis}></span>`).join('')}</div>`).join('')}</div>${e2 ? bt('＋ Agregar producto', `data-pr-fila="${i}"`, 'Agrega otro producto al conteo') : ''}`;
        if (p.t === 'permisos') cuerpo = `<div class="aud-vi-tab aud-vi-t4" role="table" aria-label="Permisos"><div class="aud-vi-tr aud-vi-th" role="row"><span role="columnheader">Permiso y entidad</span><span role="columnheader">Número</span><span role="columnheader">Vence</span><span role="columnheader">Estado</span></div>${(p.fil || []).map((r, j) => `<div class="aud-vi-tr" role="row"><span role="cell"><input data-pr="${i}" data-pf="${j}|n" value="${esc(r.n || '')}" aria-label="Permiso" ${dis}><small>${esc(r.ent || '')}</small></span><span role="cell"><small class="aud-vi-ml">Número</small><input data-pr="${i}" data-pf="${j}|num" value="${esc(r.num || '')}" aria-label="Número" ${dis}></span><span role="cell"><small class="aud-vi-ml">Vence</small><input type="date" data-pr="${i}" data-pf="${j}|vence" value="${esc(r.vence || '')}" aria-label="Vence" ${dis}></span><span role="cell"><small class="aud-vi-ml">Estado</small><select data-pr="${i}" data-pf="${j}|est" aria-label="Estado" ${dis}>${ESTP.map(([k, n]) => `<option value="${k}" ${(r.est || '') === k ? 'selected' : ''}>${n}</option>`).join('')}</select></span></div>`).join('')}</div>${e2 ? bt('＋ Agregar permiso', `data-pr-fila="${i}"`, 'Agrega otro permiso o licencia') : ''}`;
        return `<section class="aud-vi-pr"><div class="aud-in-lcab"><h4>${esc((PRU.find(x => x[0] === p.t) || [, 'Prueba'])[1])}</h4><div class="aud-in-acc">${e2 ? bt('Quitar', `data-pr-del="${i}"`, 'Quita esta prueba de la visita') : ''}</div></div>${cuerpo}<label class="erp-campo"><span>Nota o explicación</span><input data-pr="${i}" data-pk="nota" value="${esc(p.nota || '')}" ${dis}></label><p class="aud-vi-tot" data-prt="${i}">${totPr(p, i)}</p></section>`; };
      return `${e2 ? `<div class="aud-in-acc aud-vi-padd">${PRU.map(([k, n, t]) => bt('＋ ' + n, `data-pr-add="${k}"`, t)).join('')}</div>` : ''}${d.pr.length ? d.pr.map(caja).join('') : '<p class="m-texto-suave">Sin pruebas en esta visita. Agrega un arqueo, un conteo o la revisión de permisos.</p>'}`; };
    const actaH = () => { const x = d.acta, rev = sugRev(), res = sugRes();
      return `<div class="erp-campos-2"><label class="erp-campo"><span>Hora de inicio</span><input type="time" data-va="ini" value="${esc(x.ini || '')}" ${dis}></label><label class="erp-campo"><span>Hora de fin</span><input type="time" data-va="fin" value="${esc(x.fin || '')}" ${dis}></label></div>
        <label class="erp-campo"><span>Quiénes estuvieron (uno por línea: nombre y puesto)</span><textarea rows="3" data-va="asist" ${dis}>${esc(x.asist || '')}</textarea></label>
        <label class="erp-campo"><span>Qué se revisó</span><textarea rows="3" data-va="rev" placeholder="${esc(rev)}" ${dis}>${esc(x.rev || '')}</textarea></label>
        <label class="erp-campo"><span>Resultado</span><textarea rows="3" data-va="res" placeholder="${esc(res)}" ${dis}>${esc(x.res || '')}</textarea></label>
        <label class="erp-campo"><span>Compromisos y pendientes</span><textarea rows="2" data-va="comp" ${dis}>${esc(x.comp || '')}</textarea></label>
        <div class="erp-campos-2"><label class="erp-campo"><span>Firma por la firma auditora</span><input data-va="fa" value="${esc(x.fa || nomDe(d.resp) || '')}" ${dis}></label><label class="erp-campo"><span>Firma por la entidad (nombre y puesto)</span><input data-va="fe" value="${esc(x.fe || '')}" ${dis}></label></div>
        ${x.firma || e2 ? `<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-va-firmar title="${x.firma ? 'Muestra la firma de la entidad con su constancia y comprueba que el acta no cambió' : 'Abre la hoja a pantalla completa para que la persona de la entidad lea el acta y firme en este equipo; al firmar se guarda la visita'}">${x.firma ? 'Ver la firma de la entidad' : 'Firma de la entidad en este equipo'}</button>${x.firma ? `<small class="m-texto-suave">Firmó ${esc(x.firma.nombre)} · ${esc(x.firma.cargo)}</small>` : ''}</div>` : ''}
        <p class="m-texto-suave">Si dejas «Qué se revisó» o «Resultado» vacíos, el PDF lleva el texto sugerido que se ve en gris. ${x.papel ? 'Ya se guardó en PDF: ' + esc(x.papel.nombre || '') + '.' : 'El PDF lleva espacio para las firmas a mano.'}</p>`; };
    const sugRev = () => { const ar = areasV(d).map(id => nomArea(S, id)).concat(ckbDe(d).map(e => e.t)), pr = d.pr.map(p => (PRU.find(x => x[0] === p.t) || [, ''])[1].toLowerCase()); return `Checklist de ${ar.join(', ')}${pr.length ? '; pruebas: ' + pr.join(', ') : ''}.`; };
    const sugRes = () => { const av = avance(S, d), PH = posibles({ int: { u: IN().I(S).u, vis: { v: [d] } } }).length; return PH ? `Se encontraron ${PH} ${PH === 1 ? 'punto' : 'puntos'} por revisar; se detallan abajo.` : av.r ? 'Sin observaciones en lo revisado.' : 'Pendiente de llenar el checklist.'; };
    const pintarP = () => { pintarTabs(); panel.innerHTML = tab === 'datos' ? datosH() : tab === 'ck' ? ckH() : tab === 'pr' ? prH() : actaH(); if (tab === 'ck' && qck) filtrarCk(); };
    const filtrarCk = () => { const q = nrm(qck); panel.querySelectorAll('.aud-vi-q').forEach(el => { el.hidden = !!q && !el.dataset.vq.includes(q); }); };
    const contar = () => { const el = panel.querySelector('[data-vh-cont]'); if (!el) return; const av = avance(S, d); el.innerHTML = `Respondidas ${av.r} de ${av.tot}${av.no ? ` · <b>${av.no} en No</b>` : ''}`; };
    const enHoja = fn => { const sc = f.querySelector('.erp-hoja-cuerpo') || f, y = sc.scrollTop; fn(); sc.scrollTop = y; };
    f.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return; const ds = b.dataset;
      if (ds.vhTab) { tab = ds.vhTab; enHoja(pintarP); return; }
      if (ds.prAdd) { const p = { t: ds.prAdd, nota: '' }; if (p.t === 'arqueo') Object.assign(p, { caja: '', quien: '', hora: '', c: {}, cheq: '', vales: '', libros: '' }); if (p.t === 'conteo') Object.assign(p, { bod: '', fil: Array.from({ length: 5 }, () => ({})) }); if (p.t === 'permisos') p.fil = PERM0.concat(PERM[Z.a.sector] || []).concat((Z.a.rasgos || []).includes('regulacion') && !PERM[Z.a.sector] ? [['Licencia sanitaria o sectorial', 'MSPAS u otra']] : []).map(([n, ent]) => ({ n, ent, num: '', vence: '', est: '' })); d.pr.push(p); enHoja(pintarP); return; }
      if (ds.prFila) { const p = d.pr[+ds.prFila]; p.fil = p.fil || []; p.fil.push({}); enHoja(pintarP); return; }
      if (ds.prDel) { const i = +ds.prDel; A.confirmar('¿Quitar la prueba?', 'Se quita de esta visita al guardar.', 'Quitar', () => { d.pr.splice(i, 1); enHoja(pintarP); }); return; }
      if (ds.ckbAdd) { const [k, aid] = ds.ckbAdd.split('|'), t = IN().dePara(S, { tipos: ['ck'] }).find(z => z.k === k); if (!t || ckbDe(d).some(z => z.k === k)) return; d.ckb = ckbDe(d).concat([{ k, t: IN().tilde(t.e.t), aid: aid || '', n: nPreg(k) }]); enHoja(pintarP); A.aviso('Checklist agregado: se guarda con la visita.', 3000); return; }
      if (ds.ckbDel) { const k = ds.ckbDel, e = ckbDe(d).find(z => z.k === k); if (!e) return; const hay = Object.keys((d.ckr || {})[k] || {}).length; const quita = () => { d.ckb = ckbDe(d).filter(z => z.k !== k); if (d.ckr) delete d.ckr[k]; enHoja(pintarP); }; if (hay) A.confirmar('¿Quitar el checklist?', `Se quitan de esta visita «${esc(e.t)}» y sus ${hay} ${hay === 1 ? 'respuesta' : 'respuestas'} al guardar.`, 'Quitar', quita); else quita(); return; }
      if (ds.ckbHal) { const [k, q] = ds.ckbHal.split('|'), x = ((d.ckr || {})[k] || {})[q]; if (!x || x.r !== 'nc') { A.aviso('Marca primero «No cumple».', 4000); return; } const IH = window.MonterrosoAudIHal; if (!IH || !IH.abrirSug) { A.aviso('Abre «Hallazgos y plan de acción» para volverlo hallazgo.', 5000); return; } listo(b, false, () => IH.abrirSug(halPk(k, q))); return; }
      if ('vhOk' in ds) { listo(b, false); return; }
      if ('vhPdf' in ds) { listo(b, true); }
      if ('vaFirmar' in ds) { firmaEntidad(f, d, b); }
    });
    f.addEventListener('input', e => {
      const t = e.target, ds = t.dataset;
      if (ds.vh) { if (ds.vh === 'sorpresa') d.sorpresa = t.checked; else d[ds.vh] = t.value; if (ds.vh === 'f') { const o = panel.querySelector('[data-vh-ojo]'); if (o) o.innerHTML = ojo(); } return; }
      if ('vhQa' in ds) { const q = nrm(t.value); panel.querySelectorAll('.aud-vi-areas label').forEach(l => { l.hidden = !!q && !nrm(l.textContent).includes(q); }); return; }
      if ('vhQc' in ds) { qck = t.value; filtrarCk(); return; }
      if ('ckbQo' in ds) { const q = nrm(t.value); panel.querySelectorAll('[data-ckb-otros] [data-ckbq]').forEach(el => { el.hidden = !!q && !el.dataset.ckbq.includes(q); }); return; }
      if (ds.cb) { const [k, q] = ds.cb.split('|'), secs = (CKL || {})[k] || [], [si, qi] = q.split('.').map(Number), txt = ((secs[si] || [])[1] || [])[qi] || ''; d.ckr = d.ckr || {}; const o = d.ckr[k] = d.ckr[k] || {}; o[q] = Object.assign(o[q] || {}, { r: t.value, q: txt }); contar(); const w = t.closest('.aud-vi-q'), n = w && w.querySelector('.aud-vi-nota'), h = w && w.querySelector('[data-cbh]'); if (n) n.placeholder = t.value === 'nc' ? 'Qué se encontró (va al posible hallazgo)' : 'Nota'; if (h) h.hidden = t.value !== 'nc'; return; }
      if (ds.cbn) { const [k, q] = ds.cbn.split('|'), secs = (CKL || {})[k] || [], [si, qi] = q.split('.').map(Number); d.ckr = d.ckr || {}; const o = d.ckr[k] = d.ckr[k] || {}; o[q] = Object.assign(o[q] || {}, { n: t.value, q: ((secs[si] || [])[1] || [])[qi] || (o[q] || {}).q || '' }); return; }
      if (t.name === 'ar') { d.areas = [...panel.querySelectorAll('[name="ar"]:checked')].map(x => x.value); d.ma = true; return; }
      if (ds.ck) { const [id, k] = ds.ck.split('|'); const o = d.ck[id] = d.ck[id] || {}; o[k] = Object.assign(o[k] || {}, { r: t.value }); contar(); const n = t.closest('.aud-vi-q').querySelector('.aud-vi-nota'); if (n) n.placeholder = t.value === 'no' ? 'Qué se encontró (va al posible hallazgo)' : 'Nota'; return; }
      if (ds.sg) { d.seg = d.seg || {}; d.seg[ds.sg] = Object.assign(d.seg[ds.sg] || {}, { r: t.value }); return; }
      if (ds.sgn) { d.seg = d.seg || {}; d.seg[ds.sgn] = Object.assign(d.seg[ds.sgn] || {}, { n: t.value }); return; }
      if (ds.ckn) { const [id, k] = ds.ckn.split('|'); const o = d.ck[id] = d.ck[id] || {}; o[k] = Object.assign(o[k] || {}, { n: t.value }); return; }
      if (ds.va) { d.acta[ds.va] = t.value; return; }
      if (ds.pr !== undefined) { const i = +ds.pr, p = d.pr[i];
        if (ds.pk) p[ds.pk] = t.value;
        else if (ds.pc) { p.c = p.c || {}; p.c[ds.pc] = t.value; const s = panel.querySelector(`[data-prs="${i}|${ds.pc}"]`); if (s) s.textContent = qq(num(t.value) * num(ds.pc === '1b' ? 1 : ds.pc)); }
        else if (ds.pf) { const [j, k] = ds.pf.split('|'); p.fil[+j] = Object.assign(p.fil[+j] || {}, { [k]: t.value }); }
        const el = panel.querySelector(`[data-prt="${i}"]`); if (el) el.innerHTML = totPr(p, i); }
    });
    const listo = async (b, pdf, luego) => {
      if (b.disabled) return; if (!d.f) { A.aviso('Escribe la fecha de la visita.', 4000); tab = 'datos'; enHoja(pintarP); return; }
      b.disabled = true;
      const v = nueva ? null : V.v.find(x => x.id === v0.id);
      if (!nueva && !v) { A.aviso('Esa visita ya no está: vuelve a abrir la pantalla.', 6000); b.disabled = false; return; }
      const ant = v ? clon(v) : null, dest = v || {};
      if (v && d.f !== v0.f) d.mano = true;
      d.areas = d.areas.filter(id => areaDe(S, id));
      Object.assign(dest, d); if (nueva) { dest.mano = true; V.v.push(dest); V.v.sort((p, q) => p.f.localeCompare(q.f)); }
      const IH = window.MonterrosoAudIHal, X = IN().I(S), antH = X.hal ? clon(X.hal) : null, LS = IH && dest.seg ? IH.aplicarSeg(S, dest) : [];
      if (!(await enCola())) { if (nueva) V.v.splice(V.v.indexOf(dest), 1); else Object.keys(dest).forEach(k => delete dest[k]), Object.assign(dest, ant); if (antH) X.hal = antH; b.disabled = false; return; }
      const r = await avisar([dest]); if (r.n) await enCola(); if (r.err) A.aviso('El aviso en Mi día no se pudo actualizar: ' + r.err, 8000);
      if (LS.length) { const r2 = await IH.avisarAcc(Z.a, S, LS); if (r2.n) await enCola(); const im = LS.filter(z => z.c.estado === 'implementado').length; if (im) A.aviso(`${im} ${im === 1 ? 'acción quedó implementada' : 'acciones quedaron implementadas'} en el plan de acción.`, 6000); }
      if (pdf) await guardarPdf(dest);
      f.remove(); Z.mes = +dest.f.slice(5, 7); quieto(cn, () => dibujar(cn));
      if (luego) luego(dest);
    };
    if (nueva) tab = 'datos';
    pintarP();
  }

  async function firmaEntidad(f, d, b) {
    if (b.disabled) return; b.disabled = true;
    try { if (!window.MonterrosoAudFirma) await A.cargarScript('/app/auditos-firma.js'); } catch (x) { }
    if (b.isConnected) b.disabled = false;
    const F = window.MonterrosoAudFirma; if (!F) { A.aviso('No se pudo abrir la firma electrónica: recarga la página e intenta otra vez.', 7000); return; }
    F.iniciar(A);
    const texto = () => F.textoDe(htmlActa(Object.assign({}, d, { acta: Object.assign({}, d.acta, { fe: '', firma: null, firmasAnt: null, papel: null }) })));
    const ok = f.querySelector('[data-vh-ok]'), a = Z.a, sub = '03 Ejecucion y papeles de trabajo/03.5 Cumplimiento y confirmaciones';
    const nombre = () => { const x = dd(d.f); return `Acta de visita firmada ${corto(a)} ${String(x.getDate()).padStart(2, '0')}${MC[x.getMonth()]}${String(x.getFullYear()).slice(-2)}.pdf`; };
    const docPdf = () => htmlActa(d) + F.constanciaHTML({ titulo: 'Acta de visita del ' + fLarga(d.f), entidad: `${a.entidad} · ${a.anio}`, firma: d.acta.firma, auditor: d.acta.fa || nomDe(d.resp) || '', constancia: F.CONSTANCIA_ACTA });
    const vigente = () => d.acta.firma && F.estado(d.acta.firma, texto()) === 'vigente';
    const firmar = async () => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d.f || '')) { A.aviso('Escribe la fecha de la visita antes de pedir la firma.', 5000); return; }
      const x0 = d.acta.firma, t = texto(), x = await F.pedir({ titulo: 'Firma de la entidad · acta de visita', documentoHTML: htmlActa(d), texto: t, remota: true, constancia: F.CONSTANCIA_ACTA, firmante: { nombre: (x0 && x0.nombre) || '', cargo: (x0 && x0.cargo) || '', dpi: (x0 && x0.dpi) || '' } });
      if (!x || !f.isConnected) return;
      if (texto() !== t) { A.aviso('El acta cambió mientras la persona firmaba: la firma no se guardó. Vuelve a pedirla.', 8000); return; }
      if (x0) d.acta.firmasAnt = (d.acta.firmasAnt || []).concat([Object.assign({}, x0, { reemplazada: x.fecha })]);
      x.por = (A.S.yo && (A.S.yo.usuario || A.S.yo.nombre)) || A.iniciales(); d.acta.firma = x; if (!String(d.acta.fe || '').trim()) d.acta.fe = x.nombre + ', ' + x.cargo;
      try { const r = await F.guardar({ a, sub, nombre: nombre(), html: docPdf() }); if (r) { x.pdf = r; if (!r.demo) A.aviso('Acta firmada guardada en ' + (r.dir === sub ? '03.5 Cumplimiento y confirmaciones' : 'Originales') + ': ' + r.nombre, 8000); } }
      catch (e) { A.aviso('La firma quedó, pero no se pudo guardar el PDF firmado: ' + (e.message || e), 9000); }
      if (ok) ok.click(); else A.aviso('Firmado. Toca «Guardar» para dejar la firma en la visita.', 6000);
    };
    if (!d.acta.firma) { firmar(); return; }
    const x = d.acta.firma, L = window.MonterrosoAudLegal;
    F.verConstancia({ titulo: 'Firma de la entidad · acta de visita', firma: x, texto: texto(), constancia: F.CONSTANCIA_ACTA, alDescargar: () => vigente() ? F.descargar({ nombre: nombre(), html: docPdf() }) : A.aviso('El acta cambió después de firmar: pide que firme de nuevo.', 6000), alVerPdf: x.pdf && x.pdf.ruta && L ? () => L.verDoc(x.pdf) : null, alFirmar: ok ? firmar : null });
  }

  function htmlActa(v) {
    const a = Z.a, S = Z.S, x = v.acta || {}, av = avance(S, v), PH = posibles({ int: { u: IN().I(S).u, vis: { v: [v] } } });
    const rev = x.rev || `Checklist de ${areasV(v).map(id => nomArea(S, id)).concat(ckbDe(v).map(e => e.t)).join(', ')}${(v.pr || []).length ? '; pruebas: ' + v.pr.map(p => (PRU.find(z => z[0] === p.t) || [, ''])[1].toLowerCase()).join(', ') : ''}.`;
    const res = x.res || (PH.length ? `Se encontraron ${PH.length} ${PH.length === 1 ? 'punto' : 'puntos'} por revisar; se detallan abajo.` : av.r ? 'Sin observaciones en lo revisado.' : 'Pendiente de llenar el checklist.');
    const nl = s => esc(s).replace(/\n/g, '<br>');
    const ckT = areasV(v).map(id => { const o = (v.ck || {})[id] || {}, filas = []; preguntas(S, id).forEach(([, q], si) => q.forEach((t, qi) => { const r = o[si + '.' + qi]; if (r && r.r) filas.push(`<tr${r.r === 'no' ? ' class="sel"' : ''}><td>${esc(t)}</td><td>${r.r === 'si' ? 'Sí' : r.r === 'no' ? 'No' : 'No aplica'}</td><td>${esc(r.n || '')}</td></tr>`); })); return filas.length ? `<h2>Checklist · ${esc(nomArea(S, id))}</h2><table><thead><tr><th>Punto revisado</th><th>Respuesta</th><th>Nota</th></tr></thead><tbody>${filas.join('')}</tbody></table>` : ''; }).join('');
    const prT = (v.pr || []).map(p => { const c = calcPr(p, v.f);
      if (p.t === 'arqueo') return `<h2>Arqueo de caja${p.caja ? ' · ' + esc(p.caja) : ''}</h2><p>Responsable: ${esc(p.quien || '—')} · hora: ${esc(p.hora || '—')}</p><table><thead><tr><th>Denominación</th><th class="n">Cantidad</th><th class="n">Subtotal</th></tr></thead><tbody>${DEN.filter(([k]) => num((p.c || {})[k])).map(([k, n]) => `<tr><td>${n}</td><td class="n">${num(p.c[k])}</td><td class="n">${qq(num(p.c[k]) * num(k === '1b' ? 1 : k))}</td></tr>`).join('')}<tr><td>Cheques</td><td></td><td class="n">${qq(num(p.cheq))}</td></tr><tr><td>Vales y recibos</td><td></td><td class="n">${qq(num(p.vales))}</td></tr><tr class="sel"><td>Total contado</td><td></td><td class="n">${qq(c.tot)}</td></tr><tr><td>Saldo según el sistema</td><td></td><td class="n">${qq(num(p.libros))}</td></tr><tr class="sel"><td>Diferencia</td><td></td><td class="n">${qq(c.dif)}</td></tr></tbody></table>${p.nota ? `<p>${esc(p.nota)}</p>` : ''}`;
      if (p.t === 'conteo') return `<h2>Conteo selectivo de inventario${p.bod ? ' · ' + esc(p.bod) : ''}</h2><table><thead><tr><th>Código</th><th>Producto</th><th class="n">Sistema</th><th class="n">Físico</th><th class="n">Diferencia</th><th class="n">Diferencia Q</th></tr></thead><tbody>${(p.fil || []).filter(f => f.des || f.cod).map(f => { const df = num(f.fis) - num(f.sis); return `<tr${df ? ' class="sel"' : ''}><td>${esc(f.cod || '')}</td><td>${esc(f.des || '')}</td><td class="n">${num(f.sis)}</td><td class="n">${num(f.fis)}</td><td class="n">${df}</td><td class="n">${qq(df * num(f.cos))}</td></tr>`; }).join('')}<tr class="sel"><td colspan="5">Total de diferencias</td><td class="n">${qq(c.dq)}</td></tr></tbody></table>${p.nota ? `<p>${esc(p.nota)}</p>` : ''}`;
      if (p.t === 'permisos') return `<h2>Revisión de permisos</h2><table><thead><tr><th>Permiso</th><th>Entidad</th><th>Número</th><th>Vence</th><th>Estado</th></tr></thead><tbody>${(p.fil || []).filter(f => f.n).map(f => `<tr${f.est === 'vencido' || f.est === 'no' ? ' class="sel"' : ''}><td>${esc(f.n)}</td><td>${esc(f.ent || '')}</td><td>${esc(f.num || '')}</td><td>${f.vence ? esc(f.vence.split('-').reverse().join('/')) : ''}</td><td>${esc((ESTP.find(z => z[0] === (f.est || '')) || ESTP[0])[1])}</td></tr>`).join('')}</tbody></table>${p.nota ? `<p>${esc(p.nota)}</p>` : ''}`;
      return ''; }).join('');
    const ckbT = ckbDe(v).map(e => { const filas = Object.entries((v.ckr || {})[e.k] || {}).filter(([, z]) => z && z.r).sort(([p], [q]) => ordQ(p, q)).map(([, z]) => `<tr${z.r === 'nc' ? ' class="sel"' : ''}><td>${esc(z.q || '')}</td><td>${(RCK.find(y => y[0] === z.r) || RCK[2])[1]}</td><td>${esc(z.n || '')}</td></tr>`); return filas.length ? `<h2>Checklist · ${esc(e.t)}</h2><table><thead><tr><th>Punto revisado</th><th>Resultado</th><th>Nota</th></tr></thead><tbody>${filas.join('')}</tbody></table>` : ''; }).join('');
    const hl = PH.length ? `<h2>Puntos por revisar</h2><table><tbody>${PH.map(z => `<tr><td>${esc(z.area)}</td><td>${esc(z.t)}${z.n ? '<br><small>' + esc(z.n) + '</small>' : ''}</td></tr>`).join('')}</tbody></table>` : '';
    return `<div class="m-doc aud-mt-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>ACTA DE VISITA · M ONE ASSURANCE</h1><p>${esc(a.entidad)} · ${esc(fLarga(v.f))}${x.ini ? ' · de ' + esc(x.ini) + (x.fin ? ' a ' + esc(x.fin) : '') : ''}${v.sorpresa ? ' · visita sorpresa' : ''}</p></div></header>
      <h2>Quiénes estuvieron</h2><p>${x.asist ? nl(x.asist) : '—'}</p><h2>Qué se revisó</h2><p>${nl(rev)}</p><h2>Resultado</h2><p>${nl(res)}</p>${x.comp ? `<h2>Compromisos y pendientes</h2><p>${nl(x.comp)}</p>` : ''}${hl}${ckT}${ckbT}${prT}
      <div class="aud-mt-dfi aud-vi-dfi"><div><small>Por la firma auditora</small><b>${esc(x.fa || nomDe(v.resp) || ' ')}</b></div><div><small>Por la entidad</small><b>${esc(x.fe || ' ')}</b></div></div><p class="aud-mt-pie">Auditores & Consultores MONTERROSO · M ONE Assurance</p></div>`;
  }
  async function aPdf(html) {
    if (!window.html2canvas) await A.cargarScript('/app/lib/pdf-salida/html2canvas.min.js');
    if (!(window.jspdf && window.jspdf.jsPDF)) await A.cargarScript('/app/lib/pdf-salida/jspdf.umd.min.js');
    const caja = document.createElement('div'); caja.className = 'aud-mt-fuera'; caja.innerHTML = html; document.body.appendChild(caja);
    try { await Promise.all([...caja.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
      const doc = caja.firstElementChild, top0 = doc.getBoundingClientRect().top, docH = doc.offsetHeight, docW = doc.offsetWidth, marcas = [...new Set([...doc.querySelectorAll('tr, h2, p, .aud-mt-dfi')].map(x => Math.round(x.getBoundingClientRect().top - top0)))].sort((x, y) => x - y);
      const cv = await window.html2canvas(doc, { scale: 2, backgroundColor: '#ffffff', logging: false }), pdf = new window.jspdf.jsPDF({ unit: 'in', format: 'letter' }), W = 8.5, Hh = 11, M = 0.5, alto = cv.height * W / cv.width, k = cv.height / docH, p1 = docW * Hh / W, pN = docW * (Hh - 2 * M) / W;
      if (alto <= Hh) pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, W, alto);
      else { const cortes = [0], cap = () => cortes.length === 1 ? p1 - M * docW / W : pN; let ini = 0; while (docH - ini > cap()) { const lim = ini + cap(), x = marcas.filter(m => m > ini + 40 && m <= lim).pop() || Math.floor(lim); cortes.push(x); ini = x; } cortes.push(docH);
        for (let i = 0; i < cortes.length - 1; i++) { const y = Math.round(cortes[i] * k), hh = Math.round((cortes[i + 1] - cortes[i]) * k); if (hh <= 0) continue; const c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = hh; c2.getContext('2d').drawImage(cv, 0, y, cv.width, hh, 0, 0, cv.width, hh); if (i) pdf.addPage('letter'); pdf.addImage(c2.toDataURL('image/jpeg', 0.92), 'JPEG', 0, i ? M : 0, W, hh * W / cv.width); } }
      return pdf.output('blob'); }
    finally { caja.remove(); }
  }
  const corto = a => { const cl = A.cliDe && A.cliDe(a.cliente_id), s = (cl && (cl.nombre_simplificado || A.nombreCli(cl))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); return (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); };
  async function guardarPdf(v) {
    const a = Z.a; if (!a.carpeta && !A.DEMO) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    try { const d = dd(v.f), nombre = `Acta de visita ${corto(a)} ${String(d.getDate()).padStart(2, '0')}${MC[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.pdf`;
      const file = new File([await aPdf(htmlActa(v))], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); v.acta = Object.assign(v.acta || {}, { papel: { nombre, en: new Date().toISOString(), por: A.iniciales() } }); await enCola(); return; }
      const sub = a.carpeta.v === 2 ? '03 Ejecucion y papeles de trabajo/03.5 Cumplimiento y confirmaciones' : 'Originales', r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
      v.acta = Object.assign(v.acta || {}, { papel: Object.assign({}, r, { en: new Date().toISOString(), por: A.iniciales() }) });
      if (await enCola()) A.aviso('Acta guardada en ' + (sub === 'Originales' ? 'Originales' : '03.5 Cumplimiento y confirmaciones') + ': ' + r.nombre, 8000);
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
  }

  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-vi'); if (!raiz) return;
    raiz.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return; const ds = b.dataset;
      if ('viCfg' in ds) { hojaCfg(cn); return; }
      if (ds.viMes) { Z.mes = +ds.viMes; Z.q = ''; quieto(cn, () => dibujar(cn)); return; }
      if (ds.viEd) { const v = VI(Z.S).v.find(x => x.id === ds.viEd); if (v) hojaVisita(cn, v, false); return; }
      if ('viNueva' in ds) { const anio = anioPlan(), m = Z.mes || 1, f0 = `${anio}-${String(m).padStart(2, '0')}-${A.hoyISO().slice(0, 7) === `${anio}-${String(m).padStart(2, '0')}` ? A.hoyISO().slice(8) : '01'}`; hojaVisita(cn, { id: nid(), f: f0, resp: (VI(Z.S).cfg || {}).resp || '', estado: 'programada', sorpresa: false, areas: [], ck: {}, pr: [], acta: {} }, true); }
    });
    raiz.addEventListener('input', e => {
      if (e.target.matches('[data-vi-q]')) { Z.q = e.target.value; const box = cn.querySelector('[data-vi-lista]'); if (box) quieto(cn, () => { box.innerHTML = htmlVisitas(VI(Z.S).v.filter(v => +v.f.slice(5, 7) === Z.mes)); }); }
      if (e.target.matches('[data-vi-qh]')) { Z.qh = e.target.value; const box = cn.querySelector('[data-vi-hl]'); if (box) quieto(cn, () => { box.innerHTML = htmlHall(posibles(Z.S).filter(x => !(IN().I(Z.S).halSug || {})[x.k])); }); }
    });
  }

  function estado(S) { const V = VI(S); return { programadas: V.v.length > 0, hechas: V.v.filter(v => v.estado === 'hecha').length }; }
  function iniciar(api) { A = api; }
  const MOD = { iniciar, pintar };
  window.MonterrosoAudVistas = window.MonterrosoAudVistas || {};
  window.MonterrosoAudVistas['aud-visitas'] = MOD;
  return { iniciar, pintar, estado, posibles, aPdf, corto, datos, preguntas, _Z: Z };
})();
