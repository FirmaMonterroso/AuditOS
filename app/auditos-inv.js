window.MonterrosoAudInv = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, lleva: false, f: 'todos', q: '', n: 200, tm: null };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const E = () => window.MonterrosoAudEnc;
  const C = () => window.MonterrosoAudCifras;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const nrmF = s => C().nrmF(s), numF = v => C().numF(v), esMonto = s => C().esMonto(s);
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(f || ''); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const fq = v => (Math.round((Number(v) || 0) * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 });
  const INV_ROL = [['', 'No usar'], ['cod', 'Código'], ['prod', 'Producto'], ['pres', 'Presentación'], ['casa', 'Casa o proveedor'], ['lote', 'Lote'], ['venc', 'Vencimiento'], ['stock', 'Existencia'], ['costo', 'Costo unitario'], ['total', 'Total'], ['fisico', 'Conteo físico'], ['otro', 'Otro dato (mostrar)']];
  const INV_RE = { cod: /^(codigo|cod|sku|clave)/, prod: /producto|descripcion|articulo|^nombre|^item/, pres: /presentacion|unidad|empaque/, casa: /^casa|laboratorio|marca|proveedor|fabricante/, lote: /lote/, venc: /venc|caducidad|expira/, stock: /stock|existencia|cantidad|unidades|saldo/, costo: /costo|precio/, total: /total|valor|importe/, fisico: /fisico|conteo|contado/ };
  const RE_MAY = /inventario|existencias|mercader/, NO_MAY = /deterioro|obsolescen|estimaci/;
  function fechaISO(v) { if (v === '' || v == null) return ''; if (typeof v === 'number' && v > 20000 && v < 80000) return new Date(Math.round((v - 25569) * 864e5)).toISOString().slice(0, 10); const t = String(v).trim(); let m = t.match(/^(\d{4})-(\d{2})-(\d{2})/); if (m) return m[1] + '-' + m[2] + '-' + m[3]; m = t.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/); if (m) { const y = m[3].length === 2 ? '20' + m[3] : m[3]; return y + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0'); } m = t.match(/^(\d{1,2})[\/\-.](\d{4})$/); if (m) return m[2] + '-' + m[1].padStart(2, '0') + '-01'; return ''; }
  function invHdr(rows) { let best = -1, bn = 0; for (let i = 0; i < Math.min(rows.length, 30); i++) { const n = (rows[i] || []).filter(c => typeof c === 'string' && c.trim() && !esMonto(c) && isNaN(+c)).length; if (n > bn) { bn = n; best = i; } } return best; }
  function invRolesAuto(rows, hi) {
    const H = rows[hi] || [], sel = {}, used = new Set();
    H.forEach((h, j) => { const t = nrmF(h); if (!t || /^unnamed/.test(t)) return; for (const [k, re] of Object.entries(INV_RE)) { if (!used.has(k) && re.test(t)) { sel[j] = k; used.add(k); break; } } if (sel[j] === undefined) sel[j] = 'otro'; });
    const s = Object.keys(sel).find(j => sel[j] === 'stock'), c = Object.keys(sel).find(j => sel[j] === 'costo');
    if (s !== undefined && c !== undefined && !used.has('total')) { const D = rows.slice(hi + 1, hi + 60); for (let j = 0; j < Math.max(...D.map(r => (r || []).length), 0); j++) { if (sel[j] !== undefined && sel[j] !== 'otro') continue; let ok = 0, n = 0; D.forEach(r => { const st = numF(r[s]), co = numF(r[c]), v = numF(r[j]); if (st && co) { n++; if (Math.abs(st * co - v) < 0.05) ok++; } }); if (n >= 3 && ok / n >= 0.8) { sel[j] = 'total'; break; } } }
    return sel;
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} };
    const c = A.cliDe(a.cliente_id); Z.lleva = !!(c && A.llevaKardex && A.llevaKardex(c));
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const base = (o, a) => Object.assign({ en: A.hoyISO(), por: A.iniciales(), otros: [], totDoc: null, corte: `${a.anio}-12-31`, dias: 180, conteo: {}, muestra: [] }, o);

  async function traerERP(cn) {
    const a = Z.a, c = A.cliDe(a.cliente_id); if (!c || !A.invERP) return;
    let r; try { r = await A.invERP(c, a.anio); } catch (x) { A.aviso('No se pudo leer el kárdex del ERP: ' + (x.message || x), 9000); return; }
    if (!r || !(r.productos || []).length) { A.aviso(`El kárdex del ERP no tiene inventario al 31/12/${a.anio} de este cliente.`, 8000); return; }
    const k = r.conteo;
    Z.S.inv = base({ origen: 'erp', nombre: 'Del ERP (Su contabilidad › Inventario, kárdex)', hdr: ['Producto', 'Unidad', 'Existencia', 'Costo promedio', 'Total'], rol: { prod: 0, pres: 1, stock: 2, costo: 3, total: 4 },
      rows: r.productos.map(p => [p.nombre || '', p.unidad || '', Math.round((Number(p.cantidad) || 0) * 10000) / 10000, Math.round((Number(p.costo) || 0) * 10000) / 10000, r2(p.valor)]),
      kardex: { total: r2(r.total), sinInicial: !!r.sinInicial, negativos: r.negativos || 0, porRevisar: r.porRevisar || 0, conteo: k ? { total: r2(k.total), faltante: r2(k.faltante), sobrante: r2(k.sobrante), contados: k.contados || 0, sinContar: k.sinContar || 0, quien: k.quien || '' } : null } }, a);
    if (await guardar()) { A.aviso(`${r.productos.length} productos traídos del kárdex del ERP al 31/12/${a.anio}. Quedan fijos en la auditoría.`, 8000); dibujar(cn); }
  }
  function importar(cn) {
    const i = document.createElement('input'); i.type = 'file'; i.accept = '.xlsx,.xls,.ods,.csv,.txt,.tsv,.pdf';
    i.onchange = async () => { const f = i.files[0]; if (!f) return; let rows; try { rows = await C().leerTablaArchivo(f); } catch (e) { A.aviso('No se pudo leer el archivo: ' + (e.message || e), 9000); return; }
      const hi = invHdr(rows); if (hi < 0) { A.aviso('No encontré la fila de encabezados del inventario.'); return; } hojaRoles(cn, rows, f.name, hi); };
    i.click();
  }
  function hojaRoles(cn, rows, nombre, hi) {
    const nc = Math.max(1, ...rows.slice(hi, hi + 80).map(r => (r || []).length));
    const hdr = Array.from({ length: nc }, (_, j) => { const h = String((rows[hi] || [])[j] == null ? '' : rows[hi][j]).trim(); return h && !/^unnamed/i.test(h) ? h : 'Columna ' + (j + 1); });
    const sel = invRolesAuto(rows, hi), ej = j => rows.slice(hi + 1, hi + 40).map(r => (r || [])[j]).filter(v => String(v == null ? '' : v).trim() !== '').slice(0, 3).map(v => String(v).slice(0, 24)).join(' · ');
    const h = A.abrirHoja('Confirma las columnas del inventario', `<div class="erp-hoja-cuerpo"><p class="m-texto-suave">«${esc(nombre)}». El ERP propuso qué es cada columna; cámbialo si hace falta. Las marcadas «Otro dato» se guardan y se muestran tal cual.</p>
      <div class="aud-iv-roles">${hdr.map((t, j) => `<label class="erp-campo"><span>${esc(t)}${ej(j) ? `<small>${esc(ej(j))}</small>` : ''}</span><select data-iv-rol="${j}">${INV_ROL.map(([v, l]) => `<option value="${v}" ${(sel[j] || '') === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`).join('')}</div></div>`,
      '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-iv-ok title="Carga los productos con estas columnas; reemplaza el inventario que había">Cargar inventario</button>');
    h.querySelector('[data-iv-ok]').addEventListener('click', async () => {
      const c = {}; h.querySelectorAll('[data-iv-rol]').forEach(s => { if (s.value && s.value !== 'otro') { if (c[s.value] === undefined) c[s.value] = +s.dataset.ivRol; } });
      const otros = [...h.querySelectorAll('[data-iv-rol]')].filter(s => s.value === 'otro' && !/^Columna \d+$/.test(hdr[+s.dataset.ivRol])).map(s => +s.dataset.ivRol);
      if (c.prod === undefined && c.cod === undefined) { A.aviso('Marca la columna del producto o la del código.'); return; }
      if (c.stock === undefined && c.total === undefined) { A.aviso('Marca la columna de existencia o la del total.'); return; }
      const filas = []; let totDoc = null;
      for (let i = hi + 1; i < rows.length; i++) { const r = rows[i] || []; if (!r.some(x => String(x == null ? '' : x).trim() !== '')) continue; const p = String(r[c.prod] == null ? '' : r[c.prod]).trim(), cd = String(r[c.cod] == null ? '' : r[c.cod]).trim();
        if (!p && !cd) { const t = c.total !== undefined ? numF(r[c.total]) : 0; if (t) totDoc = t; continue; } if (/^total(es)?\b/i.test(p || cd)) { const t = c.total !== undefined ? numF(r[c.total]) : 0; if (t) totDoc = t; continue; }
        filas.push(Array.from({ length: nc }, (_, j) => r[j] == null ? '' : r[j])); }
      if (!filas.length) { A.aviso('No hay productos debajo de los encabezados.'); return; }
      const conteo = {}; if (c.fisico !== undefined) filas.forEach((r, i) => { if (String(r[c.fisico]).trim() !== '') conteo[i] = numF(r[c.fisico]); });
      Z.S.inv = base({ origen: 'archivo', nombre, hdr, rol: c, otros, rows: filas, totDoc, conteo }, Z.a); Z.f = 'todos'; Z.q = ''; Z.n = 200;
      if (await guardar()) { h.remove(); A.aviso(filas.length + ' productos cargados.'); dibujar(cn); }
    });
  }

  function fila(r, i) {
    const I2 = Z.S.inv, R = I2.rol, g = k => R[k] === undefined ? '' : r[R[k]], st = numF(g('stock')), co = numF(g('costo')), tt = R.total !== undefined ? numF(g('total')) : r2(st * co), fis = I2.conteo[i];
    return { i, cod: String(g('cod')), prod: String(g('prod') || g('cod')), pres: String(g('pres')), casa: String(g('casa')), lote: String(g('lote')), st, co, tt, calc: r2(st * co), ve: fechaISO(g('venc')), fis: fis === undefined || fis === '' || fis === null ? null : numF(fis) };
  }
  function contab() {
    const B = Z.S.balanza; if (!B) return null;
    const H = C().hojas(B.rows).filter(x => /^1/.test(String(x.cod)) && RE_MAY.test(nrmF(x.nom || '')) && !NO_MAY.test(nrmF(x.nom || '')));
    return { v: r2(H.reduce((s, x) => s + (Number(x.sal) || 0), 0)), ctas: H };
  }
  function analisis() {
    const I2 = Z.S.inv; if (!I2) return null;
    const F = I2.rows.map(fila), corte = I2.corte || '', lim = corte ? new Date(new Date(corte + 'T12:00:00').getTime() + (+I2.dias || 180) * 864e5).toISOString().slice(0, 10) : '';
    const venc = F.filter(f => f.ve && corte && f.ve <= corte), porV = F.filter(f => f.ve && corte && f.ve > corte && f.ve <= lim), sinF = F.filter(f => !f.ve), sinSt = F.filter(f => f.st <= 0), sinCo = F.filter(f => f.st > 0 && f.co <= 0), calc = I2.rol.total !== undefined && I2.rol.stock !== undefined && I2.rol.costo !== undefined ? F.filter(f => f.st && f.co && Math.abs(f.calc - f.tt) >= 0.05) : [];
    const k = new Map(); F.forEach(f => { const x = nrmF(f.prod + '|' + f.pres + '|' + f.lote); k.set(x, (k.get(x) || 0) + 1); }); const dup = F.filter(f => k.get(nrmF(f.prod + '|' + f.pres + '|' + f.lote)) > 1);
    const tot = r2(F.reduce((s, f) => s + f.tt, 0)), may = contab(), cont = F.filter(f => f.fis !== null), dCont = r2(cont.reduce((s, f) => s + (f.fis - f.st) * f.co, 0));
    return { F, tot, may, venc, porV, sinF, sinSt, sinCo, calc, dup, cont, dCont, vVenc: r2(venc.reduce((s, f) => s + f.tt, 0)), vPorV: r2(porV.reduce((s, f) => s + f.tt, 0)), lim };
  }
  function elegirMuestra(n) {
    const An = analisis(); if (!An) return 0;
    const F = An.F.slice().sort((a, b) => b.tt - a.tt), tot = An.tot || 1, sel = new Set(); let acc = 0;
    for (const f of F) { if (acc / tot >= 0.6 || sel.size >= Math.ceil(n * 0.6)) break; sel.add(f.i); acc += f.tt; }
    An.venc.slice(0, 5).forEach(f => sel.add(f.i));
    const resto = F.filter(f => !sel.has(f.i)); for (let i = resto.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [resto[i], resto[j]] = [resto[j], resto[i]]; }
    resto.slice(0, Math.max(0, n - sel.size)).forEach(f => sel.add(f.i));
    Z.S.inv.muestra = [...sel]; return sel.size;
  }

  async function pintar(cn) {
    const T = 'Inventario';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">02.2</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre «Mis auditorías» para escoger la auditoría que vas a trabajar">Ir a Mis auditorías</button></div></section></div>`; return; }
    dibujar(cn);
  }
  function dibujar(cn) {
    const a = Z.a, I2 = Z.S.inv, ed = E().puedeEditar(a), hayVe = !!(I2 && I2.rol.venc !== undefined);
    const principal = !I2 ? (Z.lleva ? '<button type="button" class="aud-btn aud-oro" data-iv-erp title="Trae del kárdex del ERP el inventario valorado al 31 de diciembre; queda fijo en la auditoría">Traer del kárdex del ERP</button>' : '<button type="button" class="aud-btn aud-oro" data-iv-imp title="Escoge el Excel, CSV o PDF del inventario que dio el cliente">Subir inventario</button>') : '';
    let cuerpo = '';
    if (!I2) cuerpo = `<section class="aud-card"><p class="m-texto-suave">Sin inventario. ${Z.lleva ? 'El cliente lleva kárdex en el ERP: «Traer del kárdex del ERP» toma el inventario valorado al 31 de diciembre y lo deja fijo en la auditoría. Si no, ' : ''}«Subir inventario» con el Excel, CSV o PDF que da el cliente: puede traer cualquier columna (producto, presentación, casa, lote, vencimiento, existencia, costo y total).</p></section>`;
    else {
      const An = analisis(), M = An.may, dM = M ? r2(An.tot - M.v) : 0, mu = new Set(I2.muestra || []), K = I2.kardex;
      const filt = Object.fromEntries([['todos', 'Todos', An.F], hayVe && ['venc', 'Vencidos', An.venc], hayVe && ['porv', 'Por vencer', An.porV], ['sinst', 'Sin existencia', An.sinSt], ['sinco', 'Sin costo', An.sinCo], An.calc.length && ['calc', 'Total mal calculado', An.calc], ['dup', 'Repetidos', An.dup], hayVe && ['sinf', 'Sin vencimiento', An.sinF], ['mu', 'Muestra', An.F.filter(f => mu.has(f.i))]].filter(Boolean).map(x => [x[0], [x[1], x[2]]]));
      if (!filt[Z.f]) Z.f = 'todos';
      const q = nrmF(Z.q); let L = filt[Z.f][1]; if (q) L = L.filter(f => nrmF(f.cod + ' ' + f.prod + ' ' + f.pres + ' ' + f.casa + ' ' + f.lote).includes(q));
      const ot = I2.otros || [], R = I2.rol;
      const cols = [R.cod !== undefined && ['cod', 'Código', '76px'], ['prod', 'Producto', 'minmax(0, 1.6fr)'], R.pres !== undefined && ['pres', I2.origen === 'erp' ? 'Unidad' : 'Presentación', 'minmax(0, .8fr)'], ...ot.map(j => ['o' + j, I2.hdr[j], 'minmax(0, .8fr)']), R.casa !== undefined && ['casa', 'Casa', 'minmax(0, .8fr)'], R.lote !== undefined && ['lote', 'Lote', '72px'], hayVe && ['ve', 'Vence', '86px'], ['st', 'Existencia', '82px', 'n'], ['co', 'Costo', '100px', 'n'], ['tt', 'Total', '112px', 'n'], ['fis', 'Conteo', '92px', 'n'], ['dif', 'Diferencia', '104px', 'n']].filter(Boolean);
      const gt = cols.map(c => c[2]).join(' ');
      const celda = (f, [k, n, , tp]) => { const r = I2.rows[f.i]; let v = '', cl = tp || '';
        if (k === 've') { const ve = f.ve && f.ve <= I2.corte, pv = f.ve && !ve && f.ve <= An.lim; v = f.ve ? fdl(f.ve) : '—'; cl += ve ? ' aud-lb-mal' : pv ? ' aud-iv-pv' : ''; }
        else if (k === 'st') v = fq(f.st); else if (k === 'co') v = Q(f.co); else if (k === 'tt') { v = Q(f.tt); if (An.calc.includes(f)) cl += ' aud-lb-mal'; }
        else if (k === 'fis') v = mu.has(f.i) ? `<input type="text" inputmode="decimal" class="m-input aud-iv-in" data-iv-c="${f.i}" value="${f.fis === null ? '' : esc(String(I2.conteo[f.i]))}" aria-label="Conteo de ${esc(f.prod)}" ${ed ? '' : 'disabled'}>` : '';
        else if (k === 'dif') { const d = f.fis === null ? null : r2((f.fis - f.st) * f.co); v = d === null ? '' : Math.abs(d) >= 0.01 ? Q(d) : '✓'; cl += d ? ' aud-lb-mal' : ''; }
        else if (k[0] === 'o' && k !== 'otro') v = esc(String(r[+k.slice(1)] == null ? '' : r[+k.slice(1)]));
        else { v = esc(f[k] || ''); if (k === 'prod') cl += ' aud-iv-p'; }
        return `<span class="${cl}${v === '' ? ' aud-ax-v' : ''}" ${k === 'dif' ? `data-iv-d="${f.i}"` : ''}><small>${esc(n)}</small>${v}</span>`; };
      const ve0 = hayVe ? `<div class="aud-card aud-kpi"><span class="aud-eti">Vencimientos al ${esc(fdl(I2.corte))}</span><b>${Q(An.vVenc)} vencido</b><small>${An.venc.length} ${An.venc.length === 1 ? 'producto vencido' : 'productos vencidos'} · ${An.porV.length} vencen en ${esc(String(I2.dias || 180))} días (${Q(An.vPorV)})</small></div>` : '';
      const kx = K ? `<div class="aud-card aud-kpi"><span class="aud-eti">Kárdex del ERP</span><b>${K.conteo ? 'Conteo: ' + K.conteo.contados + ' contados' : 'Sin conteo al cierre'}</b><small>${[K.conteo ? `faltante ${Q(K.conteo.faltante)} · sobrante ${Q(K.conteo.sobrante)}` : '', K.sinInicial ? 'sin existencia inicial' : '', K.negativos ? K.negativos + ' con existencia negativa' : '', K.porRevisar ? K.porRevisar + ' equivalencias por revisar' : ''].filter(Boolean).join(' · ') || 'Promedio ponderado con las facturas del año'}</small></div>` : '';
      cuerpo = `<div class="aud-kpis"><div class="aud-card aud-kpi"><span class="aud-eti">Valor del inventario</span><b>${Q(An.tot)}</b><small>${An.F.length} productos${I2.totDoc !== null && Math.abs(I2.totDoc - An.tot) >= 0.05 ? ' · el total del archivo dice ' + Q(I2.totDoc) : ''}</small></div>
        <div class="aud-card aud-kpi"><span class="aud-eti">Contra la contabilidad</span><b>${!M ? 'Sin balanza' : M.ctas.length ? Q(M.v) : 'Sin cuenta'}</b><small>${!M ? 'Tráela o impórtala en «Balanza y estados».' : !M.ctas.length ? 'La balanza no tiene una cuenta de inventarios o mercaderías.' : Math.abs(dM) < 1 ? 'Coincide' : `<span class="aud-lb-mal">Diferencia ${Q(dM)}</span> (${M.v ? (dM / M.v * 100).toFixed(2) : 0} %)`}</small></div>${ve0}${kx}</div>
        <section class="aud-card"><div class="aud-lb-filtros aud-iv-ctl">${hayVe ? `<label class="erp-campo aud-iv-campo"><span>Fecha de corte</span><input type="date" data-iv-corte value="${esc(I2.corte)}" ${ed ? '' : 'disabled'}></label><label class="erp-campo aud-iv-campo"><span>Por vencer en (días)</span><input type="number" min="1" step="1" data-iv-dias value="${esc(String(I2.dias || 180))}" ${ed ? '' : 'disabled'}></label>` : ''}
          ${ed ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-iv-mu title="Marca 30 productos para contar: los de mayor valor, los vencidos y otros al azar; lo ya contado se conserva">Elegir muestra para el conteo (30)</button>' : ''}<span class="m-chip aud-iv-cont" data-iv-cont>${An.cont.length ? `Conteo: ${An.cont.length} contados · diferencia ${Q(An.dCont)}` : 'Sin conteo todavía'}</span></div>
          <div class="erp-chips" role="group" aria-label="Filtro">${Object.entries(filt).map(([k, [n, l]]) => `<button type="button" class="m-chip" data-iv-f="${k}" title="Muestra ${({ todos: 'todos los productos', venc: 'solo los productos vencidos a la fecha de corte', porv: 'solo los productos que vencen dentro de los días indicados', sinst: 'solo los productos sin existencia', sinco: 'solo los productos con existencia pero sin costo', calc: 'solo los productos cuyo total no es existencia por costo', dup: 'solo los productos repetidos (mismo producto, presentación y lote)', sinf: 'solo los productos sin fecha de vencimiento', mu: 'solo los productos de la muestra para el conteo' })[k]}" aria-pressed="${Z.f === k}">${esc(n)} · ${l.length}</button>`).join('')}</div>
          <div class="aud-lb-filtros"><label class="erp-buscar-local"><span class="sr-only">Buscar producto</span><input type="search" data-iv-q placeholder="Buscar producto, código o casa" value="${esc(Z.q)}"></label><small class="m-texto-suave">${L.length} de ${An.F.length}</small></div>
          <div class="aud-iv-t ${cols.length > 9 ? 'aud-iv-muchas' : ''}" style="--iv-cols: ${gt}"><div class="aud-iv-f aud-iv-cab">${cols.map(c => `<span class="${c[3] || ''}">${esc(c[1])}</span>`).join('')}</div>
          ${L.slice(0, Z.n).map(f => `<div class="aud-iv-f ${mu.has(f.i) ? 'aud-iv-mu' : ''}">${cols.map(c => celda(f, c)).join('')}</div>`).join('') || '<p class="m-texto-suave">Sin productos con ese filtro.</p>'}</div>
          ${L.length > Z.n ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-iv-mas title="Muestra ${Math.min(300, L.length - Z.n)} productos más de la lista">Ver ${Math.min(300, L.length - Z.n)} más</button>` : ''}
          <p class="m-texto-suave">${esc(I2.nombre)} · ${I2.origen === 'erp' ? 'foto del ' + fdl(I2.en) : 'cargado el ' + fdl(I2.en)}. La muestra son los de mayor valor, los vencidos y otros al azar; escribe lo contado en «Conteo» y la diferencia sale al costo.</p></section>`;
    }
    cn.innerHTML = A.encabezado('AuditOS', 'Inventario') + `<div class="aud-app aud-iv">
      <section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">02.2 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>Inventario del cliente</h2><p>El inventario al cierre, del kárdex del ERP o tal como lo da el cliente. Se cruza con la contabilidad, revisa vencimientos y arma la muestra para el conteo físico.</p></div>
        <div class="aud-heroe-b aud-acc">${ed ? principal : ''}</div></section>
      ${cuerpo}
      <details class="aud-card aud-mas" ${I2 ? '' : 'open'}><summary><b>Más</b><small>${Z.lleva ? 'Traer del kárdex, ' : ''}subir${I2 ? ', reemplazar y quitar' : ''}</small></summary>
        <div class="aud-acc">${ed ? `${Z.lleva && I2 ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-iv-erp title="Trae otra vez el inventario del kárdex; pide confirmar, reemplaza lo de ahora y la muestra y el conteo empiezan de nuevo">Volver a traer del kárdex del ERP</button>' : ''}${Z.lleva && !I2 ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-iv-imp title="Escoge el Excel, CSV o PDF del inventario que dio el cliente, en lugar del kárdex">Subir inventario (Excel, CSV o PDF)</button>' : ''}${I2 ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-iv-imp title="Escoge otro archivo; pide confirmar, reemplaza lo de ahora y la muestra y el conteo empiezan de nuevo">Reemplazar con un archivo</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-iv-quitar title="Quita el inventario con su muestra y su conteo; pide confirmar y queda en su historial">Quitar</button>' : ''}${!Z.lleva && !I2 ? '<span class="m-texto-suave">Este cliente no lleva kárdex en el ERP.</span>' : ''}` : ''}${I2 ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-iv-ver title="Abre el inventario del cliente en el ERP, en diciembre">Ver su inventario en el ERP</button>' : ''}</div></details>
      ${ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    if (!(I2 && I2.origen === 'erp' && Z.lleva)) { const v = cn.querySelector('[data-iv-ver]'); if (v) v.remove(); }
    enlazar(cn);
  }
  function refrescarConteo(cn, i) {
    const I2 = Z.S.inv, An = analisis(), f = An.F[i], d = cn.querySelector(`[data-iv-d="${i}"]`);
    if (d && f) { const x = f.fis === null ? null : r2((f.fis - f.st) * f.co); d.innerHTML = `<small>Diferencia</small>${x === null ? '' : Math.abs(x) >= 0.01 ? Q(x) : '✓'}`; d.classList.toggle('aud-lb-mal', !!x); d.classList.toggle('aud-ax-v', x === null); }
    const k = cn.querySelector('[data-iv-cont]'); if (k) k.textContent = An.cont.length ? `Conteo: ${An.cont.length} contados · diferencia ${Q(An.dCont)}` : 'Sin conteo todavía';
    clearTimeout(Z.tm); Z.tm = setTimeout(() => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); }, 700); void I2;
  }
  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-iv');
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; const ds = b.dataset, ya = Z.S.inv, nomYa = ya ? `«${esc(ya.nombre)}» (${ya.rows.length} productos${Object.keys(ya.conteo || {}).length ? ', con su conteo' : ''})` : '';
      if (ds.ivF) { Z.f = ds.ivF; Z.n = 200; dibujar(cn); return; }
      if ('ivMas' in ds) { Z.n += 300; dibujar(cn); return; }
      if ('ivErp' in ds) { const ir = async () => { b.disabled = true; await traerERP(cn); if (b.isConnected) b.disabled = false; }; if (ya) A.confirmar('¿Volver a traer del kárdex del ERP?', `Lo que hay ahora, ${nomYa}, se cambia por el inventario que tiene hoy el kárdex al 31 de diciembre; la muestra y el conteo empiezan de nuevo. Queda en el historial de la auditoría.`, 'Traer del ERP', ir); else ir(); return; }
      if ('ivImp' in ds) { if (ya) A.confirmar('¿Reemplazar el inventario?', `Lo que hay ahora, ${nomYa}, se cambia por el archivo que elijas; la muestra y el conteo empiezan de nuevo. Queda en el historial de la auditoría.`, 'Elegir el archivo', () => importar(cn)); else importar(cn); return; }
      if ('ivQuitar' in ds) { A.confirmar('¿Quitar el inventario?', 'Se quita de la auditoría con su muestra y su conteo (queda en su historial).', 'Quitar', async () => { Z.S.inv = null; if (await guardar()) { A.aviso('Inventario quitado.'); dibujar(cn); } }); return; }
      if ('ivVer' in ds) { const c = A.cliDe(Z.a.cliente_id); if (c && A.irConta) A.irConta(c, Z.a.anio + '-12', 'inventario'); return; }
      if ('ivMu' in ds) { const go = async () => { const n = elegirMuestra(30); Z.f = 'mu'; if (await guardar()) { A.aviso(n + ' productos para el conteo: los de mayor valor, los vencidos y otros al azar.'); dibujar(cn); } }; if ((Z.S.inv.muestra || []).length) A.confirmar('¿Elegir otra muestra?', 'La muestra de ahora se cambia por otra; lo ya contado se conserva.', 'Elegir otra', go); else go(); return; }
    });
    raiz.addEventListener('input', e => {
      const t = e.target;
      if (t.matches('[data-iv-c]')) { const i = +t.dataset.ivC, v = t.value.trim(); if (v === '') delete Z.S.inv.conteo[i]; else Z.S.inv.conteo[i] = numF(v); refrescarConteo(cn, i); }
    });
    raiz.addEventListener('change', async e => {
      const t = e.target;
      if (t.matches('[data-iv-corte]') && /^\d{4}-\d{2}-\d{2}$/.test(t.value)) { Z.S.inv.corte = t.value; if (await guardar()) dibujar(cn); }
      if (t.matches('[data-iv-dias]') && Number(t.value) > 0) { Z.S.inv.dias = Math.round(Number(t.value)); if (await guardar()) dibujar(cn); }
    });
    const q = cn.querySelector('[data-iv-q]'); if (q) q.addEventListener('input', e => { Z.q = e.target.value; Z.n = 200; const pos = e.target.selectionStart; dibujar(cn); const n = cn.querySelector('[data-iv-q]'); if (n) { n.focus({ preventScroll: true }); n.setSelectionRange(pos, pos); } });
  }
  function iniciar(api) { A = api; }
  return { iniciar, pintar, analisis, _Z: Z };
})();
