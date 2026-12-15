window.MonterrosoAudCifras = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, erp: null, q: '', perfiles: null, perfBase: undefined };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const E = () => window.MonterrosoAudEnc;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(f || ''); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  const BAL_SIS = [['starconta', 'StarConta', 'Código · Cuenta · Debe · Haber. Quita los «VAN», «TOTALES» y los encabezados de cada página. Excel (.xls) o PDF.'], ['auto', 'Otro sistema · detectar solo', 'Busca los encabezados (código, cuenta, debe, haber o saldo).'], ['asist', 'Otro sistema · elegir columnas', 'Tú indicas qué columna es cada cosa y se guarda para la próxima vez.']];
  const BAL_SPEC = { cod: /codigo|^cod$|no cuenta|numero de cuenta|num cuenta/, nom: /nombre|descripcion|concepto|^cuenta$/, deb: /debe|debito|cargos/, hab: /haber|credito|abonos/, sal: /saldo( final| actual| a la fecha)?$/ };
  const COLHDR = /^(debe|haber|saldo|cargos?|abonos?|debitos?|creditos?|saldo final|saldo actual)$/;
  const nrmF = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  const esMonto = s => /^\(?-?[\d,]*\d\.\d{2}\)?$/.test(String(s).replace(/\s/g, ''));
  function numF(v) { if (typeof v === 'number') return isFinite(v) ? v : 0; let t = String(v == null ? '' : v).trim(); if (!t) return 0; const neg = /^\(.*\)$/.test(t) || /^[-–−]/.test(t); t = t.replace(/[Qq$\s()\-–−]/g, '').replace(/,/g, ''); const n = parseFloat(t); return isFinite(n) ? (neg ? -n : n) : 0; }
  function hdrMap(rows, spec) { let best = null; for (let i = 0; i < Math.min(rows.length, 25); i++) { const c = {}, used = new Set(); (rows[i] || []).forEach((cel, j) => { const t = nrmF(cel); if (!t) return; for (const k of Object.keys(spec)) { if (c[k] === undefined && !used.has(j) && spec[k].test(t)) { c[k] = j; used.add(j); break; } } }); const n = Object.keys(c).length; if (n >= 2 && (!best || n > best.n)) best = { hi: i, c, n }; } return best; }
  function balFiltrar(L) { const tot = {}; const out = L.filter(x => { const k = nrmF(x.cod + ' ' + x.nom).trim(); if (/^(van|vienen|totales?|sumas?( iguales)?|total general)\b/.test(k)) { if (/^total/.test(k)) { tot.deb = x.deb; tot.hab = x.hab; } return false; } if (x.cod && !/\d/.test(x.cod)) return false; if (/^(codigo|cuenta|nit|periodo)\b/.test(k)) return false; return true; }); return out.length ? { rows: out, tot: tot.deb !== undefined ? tot : null } : { err: 'La balanza no trae cuentas con saldo.' }; }
  function balParse0(rows) {
    const H = hdrMap(rows, BAL_SPEC); if (!H || H.c.nom === undefined && H.c.cod === undefined || H.c.deb === undefined && H.c.sal === undefined) return { err: 'No encontré las columnas de la balanza (código o nombre de cuenta y debe/haber o saldo).' };
    const c = H.c, L = []; for (let i = H.hi + 1; i < rows.length; i++) { const r = rows[i] || []; if (!r.some(x => String(x).trim() !== '')) continue;
      let cod = c.cod !== undefined ? String(r[c.cod]).trim() : '', nom = c.nom !== undefined ? String(r[c.nom]).trim() : ''; if (!cod) { const m = nom.match(/^([\d][\d.\-]*)\s+(.*)$/); if (m) { cod = m[1]; nom = m[2]; } }
      if (!cod && !nom) continue; if (/^total|^suma/.test(nrmF(nom || cod)) && !cod) continue;
      const deb = c.deb !== undefined ? numF(r[c.deb]) : 0, hab = c.hab !== undefined ? numF(r[c.hab]) : 0, sal = c.sal !== undefined ? numF(r[c.sal]) : r2(deb - hab);
      if (!deb && !hab && !sal) continue; L.push({ cod: cod.replace(/\s/g, ''), nom, deb: r2(deb), hab: r2(hab), sal: r2(sal) }); }
    return L.length ? { rows: L } : { err: 'La balanza no trae cuentas con saldo.' };
  }
  function balParse(rows) { const P = balParse0(rows); if (P.err) return P; const Q2 = balFiltrar(P.rows); if (Q2.rows && !Q2.tot) { const t = rows.find(r => (r || []).some(c => /^totales?$/.test(nrmF(c)))); if (t) { const n = t.filter(c => c !== '' && esMonto(String(c).replace(/[^\d.,()\-]/g, ''))).map(numF); if (n.length >= 2) Q2.tot = { deb: n[0], hab: n[1] }; } } return Q2; }
  function balParseMap(rows, c) { const L = []; for (const r0 of rows) { const r = r0 || []; let cod = c.cod !== undefined ? String(r[c.cod] === undefined ? '' : r[c.cod]).trim() : '', nom = c.nom !== undefined ? String(r[c.nom] === undefined ? '' : r[c.nom]).trim() : '';
      if (!cod) { const m = nom.match(/^(\d[\d.\-]*)\s+(.*)$/); if (m) { cod = m[1]; nom = m[2]; } } if (!cod && !nom) continue;
      const deb = c.deb !== undefined ? numF(r[c.deb]) : 0, hab = c.hab !== undefined ? numF(r[c.hab]) : 0, sal = c.sal !== undefined ? numF(r[c.sal]) : r2(deb - hab); if (!deb && !hab && !sal) continue;
      L.push({ cod: cod.replace(/\s/g, ''), nom, deb: r2(deb), hab: r2(hab), sal: r2(sal) }); }
    return L.length ? balFiltrar(L) : { err: 'Con esas columnas no salen cuentas con saldo.' }; }
  function csvRows(t) { const rows = []; const tabs = /\t/.test(t); for (const ln of String(t).split(/\r?\n/)) { if (!ln.trim()) continue; if (tabs) { rows.push(ln.split('\t')); continue; }
    const sep = ln.includes(';') ? ';' : ',', cells = []; let cur = '', q = false; for (let i = 0; i < ln.length; i++) { const ch = ln[i]; if (ch === '"') { if (q && ln[i + 1] === '"') { cur += '"'; i++; } else q = !q; } else if (ch === sep && !q) { cells.push(cur); cur = ''; } else cur += ch; } cells.push(cur); rows.push(cells); } return rows; }
  async function xlsRows(buf) { if (!window.XLSX) await A.cargarScript('/app/lib/xlsx/xlsx.full.min.js'); const wb = window.XLSX.read(new Uint8Array(buf), { type: 'array' }), out = []; wb.SheetNames.forEach(n => out.push(...window.XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: true, defval: '' }))); return out; }
  async function pdfLib() { if (!window.pdfjsLib) { await A.cargarScript('/app/lib/pdfjs/pdf.min.js'); window.pdfjsLib.GlobalWorkerOptions.workerSrc = '/app/lib/pdfjs/pdf.worker.min.js'; } return window.pdfjsLib; }
  async function pdfLineasDoc(buf) { const lib = await pdfLib(), doc = await lib.getDocument({ data: new Uint8Array(buf) }).promise, L = [];
    for (let p = 1; p <= doc.numPages; p++) { const pg = await doc.getPage(p), tc = await pg.getTextContent();
      const it = tc.items.filter(i => String(i.str).trim()).map(i => ({ s: String(i.str).trim(), x: Math.round(i.transform[4]), y: Math.round(i.transform[5]), r: Math.round(i.transform[4] + (i.width || 0)) })).sort((a, b) => b.y - a.y || a.x - b.x);
      const P = []; it.forEach(t => { const l = P[P.length - 1]; if (l && Math.abs(l.y - t.y) <= 2) l.t.push(t); else P.push({ y: t.y, p, t: [t] }); }); P.forEach(l => l.t.sort((a, b) => a.x - b.x)); L.push(...P); }
    if (!L.length) throw new Error('Este PDF no tiene texto (parece escaneado). Usa el PDF digital o el Excel.'); return L; }
  function pdfTablaFilas(L) { let cols = null; const out = [];
    for (const l of L) { const h = l.t.filter(t => COLHDR.test(nrmF(t.s))); if (h.length >= 2) { cols = h.map(t => ({ n: t.s, r: t.r })); out.push(['Código', 'Cuenta', ...cols.map(c => c.n)]); continue; }
      if (!cols) continue; const am = l.t.filter(t => esMonto(t.s)), tx = l.t.filter(t => !esMonto(t.s)); let cod = ''; if (tx.length && /^\d{3,}$/.test(tx[0].s)) { cod = tx[0].s; tx.shift(); }
      const row = [cod, tx.map(t => t.s).join(' '), ...cols.map(() => '')]; am.forEach(t => { let bi = 0, bd = 1e9; cols.forEach((c, i) => { const d = Math.abs(c.r - t.r); if (d < bd) { bd = d; bi = i; } }); row[2 + bi] = t.s; }); out.push(row); }
    return out; }
  async function leerTablaArchivo(f) { const n = f.name; if (/\.(xlsx|xls|ods|xlsb|xlsm)$/i.test(n)) return xlsRows(await f.arrayBuffer()); if (/\.pdf$/i.test(n)) return pdfTablaFilas(await pdfLineasDoc(await f.arrayBuffer())); return csvRows(await f.text()); }
  function tablaDeArchivo(cb) { const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.xlsx,.xls,.ods,.csv,.txt,.tsv,.pdf'; inp.onchange = async () => { const f = inp.files[0]; if (!f) return; try { cb(await leerTablaArchivo(f), f.name, f); } catch (e) { A.aviso('No se pudo leer el archivo: ' + (e.message || e), 9000); } }; inp.click(); }

  async function perfiles() {
    if (Z.perfiles) return Z.perfiles;
    try { const l = (await pedir('leer', { tabla: 'aud_config', cliente_id: 'firma' })).data || []; const f = l.find(r => r.clave === 'balperfiles'); Z.perfBase = f ? f.actualizado_en : undefined; Z.perfiles = (f && f.valor && f.valor.lista) || []; } catch (x) { Z.perfiles = []; }
    return Z.perfiles;
  }
  async function perfilGuardar(p) {
    if (!window.MonterrosoAuditos.jefe()) return;
    const l = (await perfiles()).filter(x => x.n !== p.n).concat([p]);
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_config', fila: { cliente_id: 'firma', clave: 'balperfiles', valor: { lista: l } } }, Z.perfBase !== undefined ? { base: Z.perfBase } : {})); Z.perfBase = r.data.actualizado_en; Z.perfiles = l; } catch (x) { }
  }
  function elegirSistema(cn) {
    perfiles().then(pf => {
      const ops = BAL_SIS.map(([k, n, d]) => ({ k, n, d })).concat(pf.map(p => ({ k: 'p:' + p.n, n: p.n, d: 'Sistema guardado · columnas ya elegidas', p })));
      const h = A.abrirHoja('¿De qué sistema contable viene la balanza?', `<div class="erp-hoja-cuerpo"><p class="m-texto-suave">Puede ser Excel (.xls o .xlsx), CSV o PDF digital.</p><div class="aud-cf-sis">${ops.map((o, i) => `<button type="button" class="aud-cf-op" data-cf-sis="${i}" title="${o.k === 'asist' ? 'Escoge el archivo y luego indicas tú qué es cada columna' : o.k === 'auto' ? 'Escoge el archivo y busca solo los encabezados de código, cuenta, debe y haber' : 'Escoge el archivo y lo lee con las columnas de ' + esc(o.n)}"><b>${esc(o.n)}</b><small>${esc(o.d)}</small></button>`).join('')}</div></div>`, '');
      h.querySelectorAll('[data-cf-sis]').forEach(b => b.addEventListener('click', () => { const o = ops[+b.dataset.cfSis]; h.remove(); importar(cn, o.k, o.p); }));
    });
  }
  function importar(cn, sis, perfil) {
    tablaDeArchivo((rows, nombre) => {
      if (perfil) { const P = balParseMap(rows, perfil.c); if (P.err) { A.aviso(P.err + ' Revisa las columnas.'); return asistente(cn, rows, nombre); } return guardarBal(cn, P, nombre, perfil.n); }
      if (sis === 'asist') return asistente(cn, rows, nombre);
      const P = balParse(rows); if (P.err) { A.aviso('No reconocí las columnas: elígelas tú.'); return asistente(cn, rows, nombre); }
      guardarBal(cn, P, nombre, (BAL_SIS.find(x => x[0] === sis) || [0, 'Detectado'])[1]);
    });
  }
  function asistente(cn, rows, nombre) {
    const R = rows.filter(r => r && r.some(c => String(c).trim() !== '')), nc = Math.max(1, ...R.slice(0, 80).map(r => r.length)), H = hdrMap(rows, BAL_SPEC);
    const letra = j => { let s = '', n = j + 1; while (n) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
    const ej = j => R.slice(0, 40).map(r => r[j]).filter(v => String(v == null ? '' : v).trim() !== '').slice(0, 3).map(v => String(v).slice(0, 24)).join(' · ');
    const cols = Array.from({ length: nc }, (_, j) => [String(j), `Columna ${letra(j)}${ej(j) ? ': ' + ej(j) : ''}`]);
    const ROL = [['cod', 'Código'], ['nom', 'Cuenta'], ['deb', 'Debe'], ['hab', 'Haber'], ['sal', 'Saldo']];
    const h = A.abrirHoja('Elige qué es cada columna', `<div class="erp-hoja-cuerpo"><p class="m-texto-suave">«${esc(nombre)}». Indica la columna del código o de la cuenta, y la del debe y el haber (o la del saldo). Las filas sin código ni montos se ignoran.</p>
      ${ROL.map(([k, t]) => `<label class="erp-campo"><span>${t}</span><select data-cf-rol="${k}"><option value="">No viene</option>${cols.map(([v, l]) => `<option value="${v}" ${H && H.c[k] === +v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`).join('')}
      ${window.MonterrosoAuditos.jefe() ? '<label class="erp-campo"><span>Guardar como sistema para la próxima vez (opcional)</span><input data-cf-pn placeholder="Ej.: sistema contable de la ferretería"></label>' : ''}</div>`, '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-cf-ok title="Carga la balanza con estas columnas; reemplaza la que tenía la auditoría">Importar</button>');
    h.querySelector('[data-cf-ok]').addEventListener('click', () => {
      const c = {}; h.querySelectorAll('[data-cf-rol]').forEach(s => { if (s.value !== '') c[s.dataset.cfRol] = +s.value; });
      if (c.cod === undefined && c.nom === undefined || c.deb === undefined && c.hab === undefined && c.sal === undefined) { A.aviso('Falta la columna del código o de la cuenta, y la del debe/haber o saldo.'); return; }
      const P = balParseMap(rows, c); if (P.err) { A.aviso(P.err); return; }
      const pn = h.querySelector('[data-cf-pn]'), n = pn ? pn.value.trim() : ''; if (n) perfilGuardar({ n, c });
      h.remove(); guardarBal(cn, P, nombre, n || 'Columnas elegidas');
    });
  }
  async function guardarBal(cn, P, nombre, sistema) {
    Z.S.balanza = { origen: 'archivo', nombre, sistema, ts: Date.now(), en: A.hoyISO(), por: A.iniciales(), rows: P.rows, tot: P.tot || null };
    if (await guardar()) { A.aviso(P.rows.length + ' cuentas cargadas de la balanza.'); dibujar(cn); }
  }
  async function traerERP(cn) {
    const a = Z.a, c = A.cliDe(a.cliente_id); if (!c || !A.balanzaERP) return;
    let b; try { b = await A.balanzaERP(c, a.anio); } catch (x) { A.aviso('No se pudo leer la contabilidad del ERP: ' + x.message, 9000); return; }
    if (!b || !b.n) { A.aviso(`El ERP no tiene partidas de ${a.anio} de este cliente.`); return; }
    Z.S.balanza = { origen: 'erp', nombre: `Contabilidad del ERP · ${A.nombreCli(c)} · ${a.anio}`, sistema: 'ERP MONTERROSO', ts: Date.now(), en: A.hoyISO(), por: A.iniciales(), hasta: b.hasta, partidas: b.n, hash: b.hash,
      rows: b.filas.filter(f => f.ini || f.d || f.h || f.fin).map(f => ({ cod: f.cod, nom: f.nom, deb: r2(f.d + Math.max(f.ini, 0)), hab: r2(f.h + Math.max(-f.ini, 0)), sal: r2(f.fin), nat: f.nat })), grupos: b.grupos, tot: null };
    Z.erp = b;
    if (await guardar()) { A.aviso(`Balanza de ${a.anio} traída del ERP (${Z.S.balanza.rows.length} cuentas, hasta ${A.nombreMes ? A.nombreMes(b.hasta) : b.hasta}). Queda fija en la auditoría.`, 8000); dibujar(cn); }
  }

  const CLASE = { 1: 'Activo', 2: 'Pasivo', 3: 'Patrimonio', 4: 'Ingresos', 5: 'Costos', 6: 'Gastos', 7: 'Gastos', 8: 'Otros ingresos y gastos', 9: 'Cuentas de orden' };
  const clase = cod => +String(cod).replace(/\D/g, '').charAt(0) || 0;
  const grupoDe = cod => { const s = String(cod); return s.includes('.') ? s.split('.').slice(0, 2).join('.') : s.replace(/\D/g, '').slice(0, 2); };
  function hojas(rows) { const cods = rows.map(r => String(r.cod)); return rows.filter(r => { const c = String(r.cod); if (!c) return true; return !cods.some(o => o !== c && o.startsWith(c) && (c.includes('.') ? o.charAt(c.length) === '.' : true)); }); }
  function estados(B, cf) {
    const H = hojas(B.rows), nom = cod => { const g = (B.grupos || []).find(x => x.cod === cod) || B.rows.find(r => String(r.cod) === cod); return g ? (g.nom || g.nombre) : ''; };
    const por = {}; H.forEach(r => { const k = (cf || clase)(r.cod); if (!k || k === 9) return; const g = grupoDe(r.cod); por[k] = por[k] || {}; por[k][g] = r2((por[k][g] || 0) + r.sal); });
    const tot = k => r2(Object.values(por[k] || {}).reduce((a, v) => a + v, 0));
    const activo = tot(1), pasivo = -tot(2), patri = -tot(3), ing = -tot(4), cos = tot(5), gas = r2(tot(6) + tot(7)), otros = -tot(8), res = r2(ing - cos - gas + otros);
    return { por, nom, activo, pasivo, patri, ing, cos, gas, otros, res, dif: r2(activo - pasivo - patri - res) };
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} };
    Z.erp = null; const c = A.cliDe(a.cliente_id); if (c && A.balanzaERP) { try { Z.erp = await A.balanzaERP(c, a.anio); } catch (x) { Z.erp = null; } }
  }
  async function guardarQuieto() {
    const a = Z.a; try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; } catch (x) { return false; } return true;
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }

  async function pintar(cn) {
    const T = 'Balanza y estados preliminares';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">02.2</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre «Mis auditorías» para escoger la auditoría que vas a trabajar">Ir a Mis auditorías</button></div></section></div>`; return; }
    dibujar(cn);
  }
  function dibujar(cn) {
    const a = Z.a, B = Z.S.balanza, ed = E().puedeEditar(a), hayERP = !!(Z.erp && Z.erp.n), cambio = B && B.origen === 'erp' && hayERP && Z.erp.hash !== B.hash;
    const sd = B ? r2(B.rows.reduce((s, r) => s + r.deb, 0)) : 0, sh = B ? r2(B.rows.reduce((s, r) => s + r.hab, 0)) : 0, H = B ? hojas(B.rows) : [], hd = r2(H.reduce((s, r) => s + r.deb, 0)), hh = r2(H.reduce((s, r) => s + r.hab, 0)), cuadra = B && Math.abs(hd - hh) < 0.05;
    const principal = !B ? (hayERP ? '<button type="button" class="aud-btn aud-oro" data-cf-erp title="Trae la balanza de la contabilidad del ERP al cierre del año; queda fija en la auditoría">Traer la balanza del ERP</button>' : '<button type="button" class="aud-btn aud-oro" data-cf-imp title="Pregunta de qué sistema viene y te deja escoger el archivo de la balanza">Importar balanza (Excel, CSV o PDF)</button>') : cambio ? '<button type="button" class="aud-btn aud-oro" data-cf-erp title="Trae otra vez la balanza de la contabilidad del ERP; reemplaza la foto anterior">Volver a traer del ERP</button>' : '';
    const EST = B ? estados(B) : null, q = A.normal ? A.normal(Z.q) : Z.q.toLowerCase();
    const filas = B ? B.rows.filter(r => !q || (A.normal ? A.normal(r.cod + ' ' + r.nom + ' ' + r.sal) : (r.cod + ' ' + r.nom).toLowerCase()).includes(q)) : [];
    const lin = (t, v, fuerte) => `<div class="aud-cf-l ${fuerte ? 'fuerte' : ''}"><span>${esc(t)}</span><b>${Q(v)}</b></div>`;
    const grupoL = (k, signo) => Object.entries((EST.por[k] || {})).sort((x, y) => x[0].localeCompare(y[0], 'es', { numeric: true })).map(([g, v]) => lin(`${g} ${EST.nom(g) || ''}`.trim(), signo * v)).join('');
    cn.innerHTML = A.encabezado('AuditOS', 'Balanza y estados preliminares') + `<div class="aud-app aud-cf">
      <section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">02.2 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>${B ? 'Balanza de comprobación al 31 de diciembre de ' + esc(a.anio) : 'Sin balanza todavía'}</h2>
        <p>${B ? `${esc(B.nombre)} · ${B.rows.length} cuentas · ${B.origen === 'erp' ? 'foto del ' + fdl(B.en) + (B.hasta ? ', con partidas hasta ' + esc(MESES[+B.hasta.slice(5, 7) - 1] || '') : '') : 'importada el ' + fdl(B.en) + ' · ' + esc(B.sistema || '')}` : hayERP ? `El cliente lleva su contabilidad en el ERP (${Z.erp.n} partidas de ${esc(a.anio)}): se trae la balanza al cierre y queda fija en la auditoría.` : 'Importa la balanza que entregó el cliente: Excel, CSV o PDF digital, con código, cuenta, debe, haber o saldo.'}</p>
        ${cambio ? '<p class="erp-rtu-avisos">La contabilidad del ERP cambió desde que se trajo esta balanza. «Volver a traer» la reemplaza con la de hoy.</p>' : ''}</div>
        <div class="aud-heroe-b aud-acc">${ed ? principal : ''}</div></section>
      ${B ? `<div class="aud-kpis">
        <div class="aud-card aud-kpi"><span class="aud-eti">Debe contra haber</span><b>${cuadra ? 'Cuadra' : 'No cuadra'}</b><small>${Q(hd)} · ${Q(hh)}</small></div>
        <div class="aud-card aud-kpi"><span class="aud-eti">Totales del documento</span><b>${B.tot ? ((Math.abs(B.tot.deb - hd) < 0.05 && Math.abs(B.tot.hab - hh) < 0.05) || (Math.abs(B.tot.deb - sd) < 0.05 && Math.abs(B.tot.hab - sh) < 0.05) ? 'Coinciden' : 'No coinciden') : '—'}</b><small>${B.tot ? Q(B.tot.deb) + ' · ' + Q(B.tot.hab) : B.origen === 'erp' ? 'del ERP' : 'el documento no trae totales'}</small></div>
        <div class="aud-card aud-kpi"><span class="aud-eti">Balance</span><b>${Math.abs(EST.dif) < 0.05 ? 'Cuadra' : 'Diferencia ' + Q(EST.dif)}</b><small>Activo = pasivo + patrimonio + resultado</small></div></div>
      <section class="aud-card"><h3>Estados preliminares</h3><div class="aud-cf-est">
        <div><h4>Balance general</h4>${lin('Activo', EST.activo, true)}${grupoL(1, 1)}${lin('Pasivo', EST.pasivo, true)}${grupoL(2, -1)}${lin('Patrimonio', EST.patri, true)}${grupoL(3, -1)}${lin('Resultado del ejercicio', EST.res)}${lin('Pasivo, patrimonio y resultado', r2(EST.pasivo + EST.patri + EST.res), true)}</div>
        <div><h4>Estado de resultados</h4>${lin('Ingresos', EST.ing, true)}${grupoL(4, -1)}${lin('Costos', EST.cos, true)}${grupoL(5, 1)}${lin('Utilidad bruta', r2(EST.ing - EST.cos), true)}${lin('Gastos', EST.gas, true)}${grupoL(6, 1)}${grupoL(7, 1)}${EST.otros ? lin('Otros ingresos y gastos', EST.otros, true) : ''}${lin('Resultado del ejercicio', EST.res, true)}</div></div>
        <p class="m-texto-suave">Agrupados por la clase y el grupo del código de cada cuenta (1 activo, 2 pasivo, 3 patrimonio, 4 ingresos, 5 costos, 6 y 7 gastos, 8 otros; 9 cuentas de orden no entran). La centralizadora con sus rubros va en 03 Ejecución.</p></section>
      <section class="aud-card"><h3>Cuentas de la balanza</h3>
        ${B.rows.length > 10 ? `<label class="erp-buscar-local"><span class="sr-only">Buscar en la balanza</span><input type="search" data-cf-q placeholder="Buscar en esta tabla…" value="${esc(Z.q)}"></label><small class="m-texto-suave">${filas.length} de ${B.rows.length}</small>` : ''}
        <div class="aud-cf-tabla" role="table" aria-label="Balanza"><div class="aud-cf-f aud-cf-cab" role="row"><span role="columnheader">Código</span><span role="columnheader">Cuenta</span><span role="columnheader">Debe</span><span role="columnheader">Haber</span><span role="columnheader">Saldo</span></div>
          ${filas.slice(0, 600).map(r => `<div class="aud-cf-f" role="row"><span role="cell" class="aud-cf-c">${esc(r.cod)}</span><span role="cell">${esc(r.nom)}</span><span role="cell" class="n"><small>Debe</small>${Q(r.deb)}</span><span role="cell" class="n"><small>Haber</small>${Q(r.hab)}</span><span role="cell" class="n"><small>Saldo</small>${Q(r.sal)}</span></div>`).join('')}
          <div class="aud-cf-f aud-cf-tot" role="row"><span role="cell"></span><b role="cell">Totales (cuentas de detalle)</b><b role="cell" class="n">${Q(hd)}</b><b role="cell" class="n">${Q(hh)}</b><b role="cell" class="n">${Q(r2(hd - hh))}</b></div></div></section>
      <details class="aud-card aud-mas"><summary><b>Más</b><small>Reemplazar o quitar la balanza${hayERP ? ', y los libros del cliente en el ERP' : ''}</small></summary>
        <div class="aud-acc">${ed ? `${hayERP ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cf-erp title="Trae otra vez la balanza de la contabilidad del ERP; reemplaza la foto anterior">Volver a traer del ERP</button>' : ''}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cf-imp title="Escoge otro archivo de balanza; reemplaza la que está ahora en la auditoría">${B.origen === 'archivo' ? 'Reemplazar con otro archivo' : 'Importar un archivo en su lugar'}</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cf-quitar title="Quita la balanza de la auditoría; pide confirmar y queda en su historial">Quitar la balanza</button>` : ''}${hayERP ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cf-libros title="Abre el libro diario del cliente en el ERP, en diciembre de ${esc(a.anio)}">Ver sus libros contables en el ERP (diciembre ${esc(a.anio)})</button>` : ''}</div></details>` : `${hayERP ? `<section class="aud-card"><p class="m-texto-suave">Si el cliente entregó otra balanza, también se puede importar.</p><div class="aud-acc">${ed ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cf-imp title="Pregunta de qué sistema viene y te deja escoger el archivo de la balanza">Importar balanza (Excel, CSV o PDF)</button>' : ''}</div></section>` : ''}`}
      ${ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
  }
  function enlazar(cn) {
    const a = Z.a, raiz = cn.querySelector('.aud-cf');
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; const ds = b.dataset;
      if ('cfErp' in ds) { b.disabled = true; await traerERP(cn); if (b.isConnected) b.disabled = false; return; }
      if ('cfImp' in ds) { elegirSistema(cn); return; }
      if ('cfQuitar' in ds) { A.confirmar('¿Quitar la balanza?', 'Se quita de la auditoría (queda en su historial). Luego puedes traerla o importarla otra vez.', 'Quitar', async () => { Z.S.balanza = null; if (await guardar()) { A.aviso('Balanza quitada.'); dibujar(cn); } }); return; }
      if ('cfLibros' in ds) { const c = A.cliDe(a.cliente_id); if (c && A.irConta) A.irConta(c, a.anio + '-12', 'diario'); return; }
    });
    const q = cn.querySelector('[data-cf-q]'); if (q) q.addEventListener('input', e => { Z.q = e.target.value; const pos = e.target.selectionStart; dibujar(cn); const n = cn.querySelector('[data-cf-q]'); if (n) { n.focus({ preventScroll: true }); n.setSelectionRange(pos, pos); } });
  }
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const yoMail = () => String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
  const acreedora = (cod, cf) => [2, 3, 4].includes((cf || clase)(cod));
  const ckCod = c => String(c || '').replace(/[\s.\-]/g, '');
  function firmado(B, cf) {
    const H = hojas(B.rows), L = H.filter(r => acreedora(r.cod, cf) && r.sal), pos = L.filter(r => r.sal > 0).length, sinSigno = L.length > 0 && pos > L.length / 2;
    return { sinSigno, rows: B.rows.map(r => Object.assign({}, r, { sal: sinSigno && acreedora(r.cod, cf) ? -r.sal : r.sal })) };
  }
  const natural = (r, cf) => acreedora(r.cod, cf) ? -r.sal : r.sal;
  function balERP() { const b = Z.erp; if (!b || !b.n) return null; return { rows: b.filas.filter(f => f.ini || f.d || f.h || f.fin).map(f => ({ cod: String(f.cod), nom: f.nom, sal: r2(f.fin) })), grupos: b.grupos }; }
  function nivel(d) { const a = Math.abs(d), V = Z.mat; if (a < 0.01) return 'igual'; if (V && V.tol > 0 && a >= V.tol) return 'mat'; if (V && V.umb > 0) return a >= V.umb ? 'rev' : 'triv'; return 'rev'; }
  const NIV = { igual: ['Igual', 'ok'], triv: ['Pequeña', 'triv'], rev: ['Revisar', 'rev'], mat: ['Pasa de la materialidad', 'mat'] };
  function cruzar(CB, EB, map, cf) {
    const C = hojas(CB.rows), R = hojas(EB.rows), byCod = new Map(), byNom = new Map(), usados = new Set(), out = [];
    R.forEach(r => { if (!byCod.has(ckCod(r.cod))) byCod.set(ckCod(r.cod), r); const n = nrmF(r.nom); if (n && !byNom.has(n)) byNom.set(n, r); });
    C.forEach(c => {
      let e = null, como = '';
      if (map[c.cod]) { e = R.find(r => r.cod === map[c.cod]) || null; if (e) como = 'mano'; }
      if (!e) { const x = byCod.get(ckCod(c.cod)); if (x && !usados.has(x.cod)) { e = x; como = 'código'; } }
      if (!e) { const x = byNom.get(nrmF(c.nom)); if (x && !usados.has(x.cod)) { e = x; como = 'nombre'; } }
      if (e) usados.add(e.cod);
      const cli = natural(c, cf), erp = e ? natural(e) : 0;
      out.push({ k: 'c:' + c.cod, cod: c.cod, nom: c.nom, ecod: e ? e.cod : '', enom: e ? e.nom : '', cli, erp, dif: r2(cli - erp), solo: e ? '' : 'cli', como, cl: (cf || clase)(c.cod) });
    });
    R.filter(r => !usados.has(r.cod)).forEach(r => { const erp = natural(r); out.push({ k: 'e:' + r.cod, cod: '', nom: '', ecod: r.cod, enom: r.nom, cli: 0, erp, dif: r2(-erp), solo: 'erp', como: '', cl: clase(r.cod) }); });
    out.forEach(x => { x.niv = nivel(x.dif); });
    return out.sort((x, y) => String(x.cod || x.ecod).localeCompare(String(y.cod || y.ecod), 'es', { numeric: true }));
  }
  function rubros(CB, EB, cf) {
    const c = estados(CB, cf), e = estados(EB), f = (t, k, fuerte) => ({ t, cli: c[k], erp: e[k], dif: r2(c[k] - e[k]), fuerte });
    return [f('Activo', 'activo', true), f('Pasivo', 'pasivo', true), f('Patrimonio', 'patri', true), f('Ingresos', 'ing', true), f('Costos', 'cos'), f('Gastos', 'gas'), f('Otros ingresos y gastos', 'otros'), f('Resultado del ejercicio', 'res', true)].map(x => Object.assign(x, { niv: nivel(x.dif) }));
  }
  const cmpS = () => { Z.S.cmpErp = Z.S.cmpErp || { map: {}, dec: {} }; Z.S.cmpErp.map = Z.S.cmpErp.map || {}; Z.S.cmpErp.dec = Z.S.cmpErp.dec || {}; return Z.S.cmpErp; };
  const STOP = new Set(['de', 'la', 'el', 'del', 'los', 'las', 'y', 'e', 'en', 'por', 'a', 'al', 'otros', 'otras', 'cuenta', 'cuentas', 'varios', 'varias']);
  const toks = s => [...new Set(nrmF(s).split(' ').filter(w => w.length > 2 && !STOP.has(w)).map(w => w.slice(0, 5)))];
  const cmpCod = (x, y) => String(x.cod).localeCompare(String(y.cod), 'es', { numeric: true });
  const RUB = [[1, 'Activo'], [2, 'Pasivo'], [3, 'Patrimonio'], [4, 'Ingresos'], [5, 'Costos'], [6, 'Gastos'], [8, 'Otros ingresos y gastos'], [9, 'Cuentas de orden']];
  function claseNom(n) { const t = nrmF(n); return /orden/.test(t) ? 9 : /^otros|otros ingresos|otros gastos|no operac/.test(t) ? 8 : /pasivo/.test(t) ? 2 : /activo/.test(t) ? 1 : /capital|patrimonio/.test(t) ? 3 : /costo/.test(t) ? 5 : /gasto/.test(t) ? 6 : /ingreso|venta|producto/.test(t) ? 4 : 0; }
  function parseCat(rows) {
    const H = hdrMap(rows, { cod: BAL_SPEC.cod, nom: BAL_SPEC.nom }), L = [], vis = new Set();
    const add = (cod, nom) => { cod = String(cod == null ? '' : cod).trim().replace(/\s/g, '').replace(/[.\-]+$/, ''); nom = String(nom == null ? '' : nom).trim(); if (!/^\d[\d.\-]*$/.test(cod) || !nom || esMonto(nom) || /^(total|suma)/.test(nrmF(nom))) return; const k = ckCod(cod); if (vis.has(k)) return; vis.add(k); L.push({ cod, nom }); };
    if (H && H.c.cod !== undefined && H.c.nom !== undefined) for (let i = H.hi + 1; i < rows.length; i++) { const r = rows[i] || []; add(r[H.c.cod], r[H.c.nom]); }
    if (L.length < 5) { L.length = 0; vis.clear(); rows.forEach(r0 => { const r = (r0 || []).map(x => String(x == null ? '' : x).trim()).filter(Boolean); if (!r.length) return; const j = r.findIndex(x => /^\d[\d.\-]*$/.test(x)); if (j >= 0 && r[j + 1] && !esMonto(r[j + 1])) return add(r[j], r[j + 1]); const m = r.join(' ').match(/^(\d[\d.\-]*)\s+(.+?)(\s+\(?-?[\d,]*\d\.\d{2}\)?)*$/); if (m) add(m[1], m[2]); }); }
    return L.length >= 5 ? { rows: L } : { err: 'No encontré un catálogo en ese archivo: hace falta el código y el nombre de cada cuenta.' };
  }
  function arbol(rows, extra) {
    const N = new Map();
    rows.forEach(r => { const k = ckCod(r.cod); if (k && !N.has(k)) N.set(k, { cod: String(r.cod), nom: r.nom, k, hijos: [] }); });
    (extra || []).forEach(r => { const k = ckCod(r.cod); if (k && !N.has(k)) N.set(k, { cod: String(r.cod), nom: r.nom, k, hijos: [], fuera: true }); });
    const L = [...N.values()].sort((x, y) => x.k.length - y.k.length || cmpCod(x, y));
    L.forEach(n => { let p = null; const seg = n.cod.split(/[.\-]/);
      for (let i = seg.length - 1; i > 0 && !p; i--) p = N.get(ckCod(seg.slice(0, i).join(''))) || null;
      for (let i = n.k.length - 1; i > 0 && !p; i--) p = N.get(n.k.slice(0, i)) || null;
      n.p = p; n.niv = p ? p.niv + 1 : 1; n.raiz = p ? p.raiz : n; if (p) p.hijos.push(n); });
    const orden = [], ver = n => { orden.push(n); n.hijos.sort(cmpCod).forEach(ver); };
    L.filter(n => !n.p).sort(cmpCod).forEach(ver);
    return { N, orden, raices: orden.filter(n => !n.p), max: Math.max(1, ...L.map(n => n.niv)), propias: L.filter(n => !n.fuera).length };
  }
  function arbolDe(cat, cli) {
    const key = [cat.en, cat.rows.length, cli ? cli.ts || cli.en : ''].join('|');
    if (!Z.catT || Z.catT.key !== key) Z.catT = { key, T: arbol(cat.rows, cli ? cli.rows : []) };
    return Z.catT.T;
  }
  const dig = n => n.k.charAt(0);
  function clasesCat(T) {
    const D = new Map(); T.orden.forEach(n => { const d = dig(n); if (!D.has(d)) D.set(d, { d, raiz: null, n: [] }); const x = D.get(d); x.n.push(n); if (!n.p && n.hijos.length && !x.raiz) x.raiz = n; });
    return [...D.values()].sort((x, y) => x.d.localeCompare(y.d));
  }
  function claseDig(T, cat, x) {
    const o = cat.cls || {}; if (o['d:' + x.d] != null) return +o['d:' + x.d];
    if (x.raiz) { const v = claseNom(x.raiz.nom); if (v) return v; }
    const cu = {}; x.n.forEach(n => { let v = claseNom(n.nom); if (v === 5) v = 6; if (v) cu[v] = (cu[v] || 0) + 1; });
    const best = Object.entries(cu).sort((a, b) => b[1] - a[1])[0]; return best ? +best[0] : +x.d;
  }
  const claseCat = (T, cat) => { const C = new Map(clasesCat(T).map(x => [x.d, claseDig(T, cat, x)]));
    return cod => { const n = T.N.get(ckCod(cod)); if (!n) return clase(cod); const o = cat.cls || {};
      for (let m = n; m; m = m.p) if (o[m.k] != null) return +o[m.k];
      const r = C.has(dig(n)) ? C.get(dig(n)) : clase(cod); if (r !== 5 && r !== 6) return r;
      for (let m = n; m; m = m.p) { const t = nrmF(m.nom); if (/costo/.test(t)) return 5; if (/gasto/.test(t)) return 6; } return r; }; };
  const RESU = new Set([4, 5, 6, 7, 8]), GAS = new Set([5, 6, 7]);
  const compat = (x, y) => x === y || (GAS.has(x) && GAS.has(y)) || ((x === 8 || y === 8) && RESU.has(x) && RESU.has(y));
  function emparejar(R, T, K, cf) {
    const porNom = new Map(), cand = [], inv = {};
    Object.entries(K.map || {}).forEach(([c, e]) => { inv[e] = c; });
    T.orden.forEach(n => { const t = nrmF(n.nom); if (t && (!porNom.has(t) || !n.hijos.length)) porNom.set(t, n); if (!n.hijos.length) cand.push({ n, t: toks(n.nom), cl: cf(n.cod) }); });
    const out = new Map();
    R.forEach(r => {
      const m = (K.eq || {})[r.cod], cl = clase(r.cod), tr = toks(r.nom);
      if (m === '-') { out.set(r.cod, { n: null, como: 'sin' }); return; }
      const man = m || inv[r.cod]; if (man && T.N.get(ckCod(man))) { out.set(r.cod, { n: T.N.get(ckCod(man)), como: 'mano' }); return; }
      const c = T.N.get(ckCod(r.cod)); if (c && compat(cf(c.cod), cl) && (nrmF(c.nom) === nrmF(r.nom) || toks(c.nom).some(w => tr.includes(w)))) { out.set(r.cod, { n: c, como: 'código' }); return; }
      const nn = porNom.get(nrmF(r.nom)); if (nn && compat(cf(nn.cod), cl)) { out.set(r.cod, { n: nn, como: 'nombre' }); return; }
      let best = null, bs = 0; if (tr.length) cand.forEach(x => { if (!compat(x.cl, cl) || !x.t.length) return; const i = x.t.filter(w => tr.includes(w)).length, s = i / (x.t.length + tr.length - i); if (s > bs) { bs = s; best = x.n; } });
      out.set(r.cod, bs >= 0.5 ? { n: best, como: 'parecido' } : { n: null, como: '' });
    });
    return out;
  }
  function cruzarCat(CB, EB, T, K, cf, P0) {
    const C = hojas(CB.rows), R = hojas(EB.rows), P = P0 || emparejar(R, T, K, cf), fil = new Map(), out = [];
    const fila = (cod, nom) => { const k = ckCod(cod); if (!fil.has(k)) { const n = T.N.get(k); fil.set(k, { k: 'c:' + cod, cod: String(cod), nom: n ? n.nom : nom, ers: [], cli: 0, erp: 0, cl: cf(cod) }); } return fil.get(k); };
    C.forEach(c => { const f = fila(c.cod, c.nom); f.cli = r2(f.cli + natural(c, cf)); });
    R.forEach(r => { const p = P.get(r.cod), v = natural(r); if (p && p.n) { const f = fila(p.n.cod, p.n.nom); f.erp = r2(f.erp + v); f.ers.push({ cod: r.cod, nom: r.nom, como: p.como, v }); } else out.push({ k: 'e:' + r.cod, cod: '', nom: '', ecod: r.cod, enom: r.nom, ers: [], cli: 0, erp: v, dif: r2(-v), solo: 'erp', como: p ? p.como : '', cl: clase(r.cod) }); });
    fil.forEach(f => { const n = f.ers.length; f.ecod = n === 1 ? f.ers[0].cod : n ? n + ' cuentas' : ''; f.enom = n === 1 ? f.ers[0].nom : f.ers.map(e => e.cod).join(', '); f.como = n === 1 ? f.ers[0].como : n ? 'varias' : ''; f.solo = n ? '' : 'cli'; f.dif = r2(f.cli - f.erp); out.push(f); });
    out.forEach(x => { x.niv = nivel(x.dif); });
    const ix = new Map(T.orden.map((n, i) => [n.k, i])), pos = x => x.cod ? (ix.has(ckCod(x.cod)) ? ix.get(ckCod(x.cod)) : 1e6) : 2e6;
    return { X: out.sort((x, y) => pos(x) - pos(y) || String(x.cod || x.ecod).localeCompare(String(y.cod || y.ecod), 'es', { numeric: true })), P, R };
  }
  function gruposCat(X, T) {
    const G = new Map();
    X.forEach(x => { if (!x.cod) return; for (let n = T.N.get(ckCod(x.cod)); n; n = n.p) { if (!n.hijos.length) continue; if (!G.has(n.k)) G.set(n.k, { n, cli: 0, erp: 0, c: 0 }); const g = G.get(n.k); g.cli = r2(g.cli + x.cli); g.erp = r2(g.erp + x.erp); g.c++; } });
    return T.orden.filter(n => G.has(n.k)).map(n => { const g = G.get(n.k); return Object.assign(g, { dif: r2(g.cli - g.erp), niv: nivel(r2(g.cli - g.erp)) }); });
  }
  const COMO = { mano: 'a mano', 'código': 'por código', nombre: 'por nombre', parecido: 'por parecido', sin: 'sin pareja', varias: 'varias del ERP' };
  async function ponerCat(cn, o) {
    const K = cmpS(); K.cat = Object.assign(o, { en: new Date().toISOString(), por: A.iniciales(), cls: (K.cat && K.cat.cls) || {} }); K.eq = K.eq || {};
    Z.catT = null; Z.catVer = true; Z.catR = ''; Z.catQ = ''; Z.catN = 0;
    if (await guardar()) { A.aviso(`Su catálogo quedó en la auditoría: ${o.rows.length} cuentas. Las del ERP se emparejaron solas; revisa las que digan «por parecido» y las que quedaron sin pareja.`, 9000); quietoCmp(cn); }
  }
  function subirCat(cn) {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.xlsx,.xls,.ods,.csv,.txt,.tsv,.pdf';
    inp.onchange = async () => { const f = inp.files[0]; if (!f) return;
      try { const rows = /\.pdf$/i.test(f.name) ? (await pdfLineasDoc(await f.arrayBuffer())).map(l => l.t.map(t => t.s)) : await leerTablaArchivo(f); const P = parseCat(rows); if (P.err) { A.aviso(P.err, 9000); return; } await ponerCat(cn, { origen: 'archivo', nombre: f.name, rows: P.rows }); }
      catch (e) { A.aviso('No se pudo leer el archivo: ' + (e.message || e), 9000); } };
    inp.click();
  }
  function htmlCat(cn, T, cat, P, R, ed) {
    const inv = new Map(); R.forEach(r => { const p = P.get(r.cod); if (p && p.n) { if (!inv.has(p.n.k)) inv.set(p.n.k, []); inv.get(p.n.k).push(r); } });
    const nivTop = Z.catN || Math.min(T.max, 3), q = nrmF(Z.catQ), raiz = Z.catR;
    const vis = T.orden.filter(n => (!raiz || dig(n) === raiz) && (q ? nrmF(n.cod + ' ' + n.nom).includes(q) : n.niv <= nivTop));
    const rub = `<div class="aud-ce-rubs"><p class="m-texto-suave">Qué es cada clase de su catálogo: así se arman sus estados y se lee el signo de cada saldo.</p>${clasesCat(T).map(x => `<label class="erp-campo aud-ce-rubc"><span>${x.raiz ? `<b>${esc(x.raiz.cod)}</b> ${esc(x.raiz.nom)}` : `Las que empiezan con <b>${esc(x.d)}</b> <small class="m-texto-suave">(${x.n.slice(0, 2).map(n => esc(n.nom)).join(', ')}${x.n.length > 2 ? '…' : ''})</small>`}</span><select data-ce-cls="d:${esc(x.d)}" ${ed ? '' : 'disabled'} title="Escoge qué rubro es esta clase de su catálogo">${RUB.map(([v, t]) => `<option value="${v}" ${claseDig(T, cat, x) === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`).join('')}</div>`;
    const chips = `<div class="erp-chips" role="group" aria-label="Clase"><button type="button" class="m-chip" data-ce-catr="" aria-pressed="${!raiz}" title="Ver todas las clases">Todas</button>${clasesCat(T).map(x => `<button type="button" class="m-chip" data-ce-catr="${esc(x.d)}" aria-pressed="${raiz === x.d}" title="Ver solo la clase ${esc(x.d)}">${esc(x.raiz ? x.raiz.nom : 'Clase ' + x.d)}</button>`).join('')}</div>
      <div class="erp-chips" role="group" aria-label="Hasta qué nivel">${Array.from({ length: T.max }, (_, i) => i + 1).map(v => `<button type="button" class="m-chip" data-ce-catn="${v}" aria-pressed="${!q && nivTop === v}" title="Ver hasta el nivel ${v}">Nivel ${v}</button>`).join('')}</div>
      ${T.orden.length > 12 ? `<label class="erp-buscar-local"><span class="sr-only">Buscar en su catálogo</span><input type="search" data-ce-catq placeholder="Código o nombre de su cuenta" value="${esc(Z.catQ || '')}" autocomplete="off"></label>` : ''}`;
    const fila = n => { const e = inv.get(n.k) || []; return `<div class="aud-ce-nodo${n.hijos.length ? ' grupo' : ''}" style="--niv:${n.niv}"><span class="aud-ce-nc"><b>${esc(n.cod)}</b><span class="${n.niv <= 3 ? 'may' : ''}">${esc(n.nom)}</span></span><span class="aud-ce-nb"><span class="aud-ce-niv triv">Nivel ${n.niv}</span>${n.fuera ? '<span class="aud-ce-niv rev" title="Viene en su balanza pero no en su catálogo">No está en su catálogo</span>' : ''}</span>${e.length ? `<small class="aud-ce-ne">ERP: ${e.map(r => `${esc(r.cod)} ${esc(r.nom)} <i>(${esc(COMO[P.get(r.cod).como] || '')})</i>`).join(' · ')}</small>` : ''}</div>`; };
    return `<div class="aud-ce-cat">${rub}${chips}<div class="aud-ce-arbol" role="list" aria-label="Su catálogo de cuentas">${vis.slice(0, 400).map(n => `<div role="listitem">${fila(n)}</div>`).join('') || '<p class="m-texto-suave">Ninguna cuenta con ese filtro.</p>'}</div>${vis.length > 400 ? `<p class="m-texto-suave">Se ven las primeras 400 de ${vis.length}: busca para ver las demás.</p>` : ''}</div>`;
  }
  function htmlPar(T, P, R, ed) {
    const F = Z.parF || 'sin', cnt = k => R.filter(r => { const c = (P.get(r.cod) || {}).como || ''; return k === 'todas' || (k === 'sin' ? !c || c === 'sin' : c === k); }).length;
    const q = nrmF(Z.parQ), L = R.filter(r => { const p = P.get(r.cod) || {}, c = p.como || ''; return (F === 'todas' || (F === 'sin' ? !c || c === 'sin' : c === F)) && (!q || nrmF([r.cod, r.nom, p.n ? p.n.cod + ' ' + p.n.nom : ''].join(' ')).includes(q)); });
    const FIL = [['sin', 'Sin pareja'], ['parecido', 'Por parecido'], ['nombre', 'Por nombre'], ['código', 'Por código'], ['mano', 'A mano'], ['todas', 'Todas']];
    return `<div class="aud-ce-pars"><p class="m-texto-suave">Cada cuenta del ERP (catálogo de la firma) va a una cuenta de su catálogo. Varias del ERP pueden ir a la misma. Lo que cambies queda guardado: si después la firma le lleva la contabilidad, estas parejas sirven para pasar su catálogo al de la firma.</p>
      <div class="erp-chips" role="group" aria-label="Qué parejas ver">${FIL.map(([k, t]) => `<button type="button" class="m-chip" data-ce-parf="${esc(k)}" aria-pressed="${F === k}" title="Ver las cuentas del ERP ${esc(t.toLowerCase())}">${esc(t)} (${cnt(k)})</button>`).join('')}</div>
      ${R.length > 10 ? `<label class="erp-buscar-local"><span class="sr-only">Buscar cuenta del ERP</span><input type="search" data-ce-parq placeholder="Código o nombre" value="${esc(Z.parQ || '')}" autocomplete="off"></label>` : ''}
      <datalist id="aud-ce-dl">${T.orden.map(n => `<option value="${esc(n.cod + ' · ' + n.nom)}"></option>`).join('')}</datalist>
      <div class="aud-ce-t" role="table" aria-label="Cuentas del ERP y su pareja en el catálogo del cliente"><div class="aud-ce-pf aud-ce-cab" role="row"><span role="columnheader">Cuenta del ERP</span><span role="columnheader" class="n">Saldo</span><span role="columnheader">Su cuenta</span><span role="columnheader">Cómo</span></div>
      ${L.slice(0, 300).map(r => { const p = P.get(r.cod) || {}, man = p.como === 'mano' || p.como === 'sin'; return `<div class="aud-ce-pf" role="row"><span role="cell"><b>${esc(r.cod)}</b> ${esc(r.nom)}</span><span role="cell" class="n">${Q(natural(r))}</span><span role="cell">${ed ? `<label class="aud-ce-eq"><span class="sr-only">Su cuenta para ${esc(r.cod)}</span><input data-ce-eq="${esc(r.cod)}" list="aud-ce-dl" value="${p.n ? esc(p.n.cod + ' · ' + p.n.nom) : ''}" placeholder="Escribe el código o el nombre" autocomplete="off" title="Escribe y escoge de la lista su cuenta del catálogo del cliente"></label>` : p.n ? `<b>${esc(p.n.cod)}</b> ${esc(p.n.nom)}` : '<i>Sin pareja</i>'}</span><span role="cell" class="aud-ce-pc"><span class="aud-ce-niv ${!p.n ? 'rev' : p.como === 'parecido' ? 'rev' : 'triv'}">${esc(p.n ? COMO[p.como] || '' : 'Sin pareja')}</span>${ed && p.n && p.como === 'parecido' ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-okpar="${esc(r.cod)}" data-ce-cli="${esc(p.n.cod)}" title="Confirma esta pareja; queda como hecha a mano">Está bien</button>` : ''}${ed && p.n && p.como !== 'sin' ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-sinpar="${esc(r.cod)}" title="Deja esta cuenta del ERP sin pareja en su catálogo">Sin pareja</button>` : ''}${ed && man ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-auto="${esc(r.cod)}" title="Vuelve a la pareja que se busca sola">Automática</button>` : ''}</span></div>`; }).join('') || '<p class="m-texto-suave">Ninguna cuenta con ese filtro.</p>'}</div>
      ${L.length > 300 ? `<p class="m-texto-suave">Se ven las primeras 300 de ${L.length}: busca para ver las demás.</p>` : ''}</div>`;
  }

  async function cargarCmp(a) {
    await cargar(a); const c = A.cliDe(a.cliente_id);
    Z.mat = null; try { const M = window.MonterrosoAudMat; if (M && M.vigente) { const v = M.vigente(Z.S); if (v && v.mat > 0) Z.mat = v; } } catch (x) { Z.mat = null; }
    Z.xml = null; if (c && A.impERP) { try { const X = await A.impERP(c, a.anio), n = {}; (X && X.docs || []).forEach(d => { n[d.mes] = (n[d.mes] || 0) + 1; }); Z.xml = n; } catch (x) { Z.xml = null; } }
  }
  async function pintarCmp(cn) {
    const T = 'Cliente contra ERP';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a; try { await E().leer(); a = E().activa(); if (a) await cargarCmp(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) return;
    Z.cmpTab = Z.cmpTab || 'est'; Z.cmpF = Z.cmpF || 'dif'; Z.cmpQ = Z.cmpQ || '';
    dibujarCmp(cn);
  }
  function htmlMeses(a) {
    const y = String(a.anio), hoy = (d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'))(new Date()), M = Array.from({ length: 12 }, (_, i) => y + '-' + String(i + 1).padStart(2, '0')).filter(m => m <= hoy);
    if (!Z.xml) return '';
    const sin = M.filter(m => !Z.xml[m] && m < hoy);
    return `<div class="aud-ce-meses" role="list" aria-label="XML de la SAT por mes">${M.map(m => `<span role="listitem" class="aud-ce-mes${Z.xml[m] ? '' : ' sin'}" title="${Z.xml[m] ? Z.xml[m] + ' facturas de la SAT en ' + MESES[+m.slice(5) - 1] : 'Sin facturas de la SAT en ' + MESES[+m.slice(5) - 1]}">${MES3[+m.slice(5) - 1]}<b>${Z.xml[m] || 0}</b></span>`).join('')}</div>${sin.length ? `<p class="m-texto-suave">Sin facturas de la SAT en ${sin.map(m => MESES[+m.slice(5) - 1]).join(', ')}. Bájalas con el robot o súbelas en Compras y ventas del cliente antes de armar, o esos meses quedan vacíos.</p>` : ''}`;
  }
  function dibujarCmp(cn) {
    const a = Z.a, c = A.cliDe(a.cliente_id), ed = E().puedeEditar(a), B = Z.S.balanza, cli = B && B.origen === 'archivo' ? B : null, EB = balERP(), K = cmpS();
    const cat = K.cat && K.cat.rows && K.cat.rows.length ? K.cat : null, T = cat ? arbolDe(cat, cli) : null, cf = T ? claseCat(T, cat) : clase;
    const R0 = T && EB ? hojas(EB.rows) : [], P0 = T && EB ? emparejar(R0, T, K, cf) : new Map(), sinP = R0.filter(r => !(P0.get(r.cod) || {}).n).length, parc = R0.filter(r => (P0.get(r.cod) || {}).como === 'parecido').length;
    const marcada = !!(c && A.contaAud && A.contaAud(c).some(x => String(x.anio) === String(a.anio)));
    const nP = Z.erp && Z.erp.n ? Z.erp.n : 0, hasta = Z.erp && Z.erp.hasta ? MESES[+String(Z.erp.hasta).slice(5, 7) - 1] : '';
    const lleva = !!c && (!c.tipo_servicio || ['conta', 'reconstruccion'].includes(c.tipo_servicio)) && !marcada && nP > 0;
    const paso1 = `<section class="aud-card aud-ce-paso"><span class="aud-ce-num" aria-hidden="true">1</span><div><h3>La contabilidad del ERP</h3>
      <p>${nP ? `El ERP tiene <b>${nP} partidas</b> de ${esc(a.anio)}${hasta ? ', hasta ' + esc(hasta) : ''}.` : `El ERP todavía no tiene partidas de ${esc(a.anio)} de este cliente.`} ${lleva ? 'Es la contabilidad que el ERP ya le lleva: se compara con la de siempre.' : marcada ? 'Es <b>contabilidad de auditoría</b>: se ve aquí y en la ficha del cliente; sus meses en Finance no cambian.' : 'Al armarla, el ERP hace el diario de cada mes con los XML de la SAT, las declaraciones, los bancos y la planilla que ya tiene. Se ve aquí y en la ficha del cliente; sus meses en Finance no cambian.'}</p>
      ${lleva ? '' : htmlMeses(a)}
      <div class="aud-acc">${ed && c && !lleva ? `<button type="button" class="${nP ? 'm-btn m-btn-secundario m-btn-sm' : 'aud-btn aud-oro'}" data-ce-armar title="${nP ? 'Vuelve a armar el diario de cada mes con lo que hoy tiene el ERP; los meses cerrados no se tocan' : 'Arma en el ERP la contabilidad del año con lo de la SAT y la marca como contabilidad de auditoría'}">${nP ? 'Volver a armar con lo de hoy' : 'Armar la contabilidad del año en el ERP'}</button>` : ''}${nP && lleva ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-ver title="Abre el diario de diciembre de este cliente en el ERP">Verla en el ERP</button>' : ''}${nP && !lleva ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="aud-libros" title="Abre el mayor y el diario de la auditoría">Ver el mayor y el diario</button>' : ''}</div></div></section>`;
    const paso2 = `<section class="aud-card aud-ce-paso"><span class="aud-ce-num" aria-hidden="true">2</span><div><h3>Lo que entregó el cliente</h3>
      <p>${cli ? `<b>${esc(cli.nombre)}</b> · ${cli.rows.length} cuentas · importada el ${fdl(cli.en)}${cli.sistema ? ' · ' + esc(cli.sistema) : ''}.` : B && B.origen === 'erp' ? 'La balanza de la auditoría es la del ERP. Para comparar, importa en «Balanza y estados» la que entregó el cliente: queda como la balanza de la auditoría.' : 'Importa en «Balanza y estados» la balanza que entregó el cliente: Excel, CSV o PDF.'}</p>
      <div class="aud-acc"><button type="button" class="${cli ? 'm-btn m-btn-secundario m-btn-sm' : nP ? 'aud-btn aud-oro' : 'm-btn m-btn-secundario m-btn-sm'}" data-aud-ir="aud-balanza" title="Abre Balanza y estados para importar o cambiar la balanza que entregó el cliente">${cli ? 'Cambiar su balanza' : 'Importar su balanza'}</button></div></div></section>`;
    const b2 = (attr, t, tit, pr) => `<button type="button" class="m-btn m-btn-secundario m-btn-sm" ${attr}${pr === undefined ? '' : ` aria-pressed="${!!pr}"`} title="${esc(tit)}">${t}</button>`;
    const paso3 = `<section class="aud-card aud-ce-paso"><span class="aud-ce-num" aria-hidden="true">3</span><div><h3>Su catálogo de cuentas</h3>
      <p>${cat ? `<b>${esc(cat.nombre)}</b> · ${T.propias} cuentas · ${T.max} ${T.max === 1 ? 'nivel' : 'niveles'} · ${cat.origen === 'balanza' ? 'tomado de su balanza' : 'subido'} el ${fdl(cat.en)}${cat.por ? ' · ' + esc(cat.por) : ''}.${EB ? ` Cuentas del ERP con pareja en su catálogo: <b>${R0.length - sinP} de ${R0.length}</b>${parc ? ` · ${parc} por parecido, revísalas` : ''}.` : ''}` : 'La comparación se hace en las cuentas del cliente, no en las de la firma. Sube su catálogo de cuentas (Excel, CSV o PDF) para comparar también por sus grupos y juntar varias cuentas del ERP en una suya. Si no lo tienes, tómalo de su balanza.'}</p>
      <div class="aud-acc">${cat ? `${b2('data-ce-catver', Z.catVer ? 'Ocultar su catálogo' : 'Ver su catálogo', Z.catVer ? 'Oculta su catálogo' : 'Muestra su catálogo por niveles, como el panel Catálogo de cuentas', Z.catVer)}${EB ? b2('data-ce-parver', Z.parVer ? 'Ocultar las parejas' : `Emparejar con el ERP${sinP ? ' (' + sinP + ' sin pareja)' : ''}`, 'Muestra a qué cuenta de su catálogo va cada cuenta del ERP', Z.parVer) : ''}${ed ? b2('data-ce-catsub', 'Cambiar su catálogo', 'Sube otro archivo con su catálogo; las parejas hechas a mano se quedan') + b2('data-ce-catdel', 'Quitar', 'Quita su catálogo de esta auditoría') : ''}` : ed ? b2('data-ce-catsub', 'Subir su catálogo', 'Sube su catálogo de cuentas en Excel, CSV o PDF') + (cli ? b2('data-ce-catbal', 'Tomarlo de su balanza', 'Arma su catálogo con las cuentas de la balanza que entregó') : '') : ''}</div>
      ${cat && Z.catVer ? htmlCat(cn, T, cat, P0, R0, ed) : ''}${cat && EB && Z.parVer ? htmlPar(T, P0, R0, ed) : ''}</div></section>`;
    let cuerpo = '';
    if (cli && EB) {
      const F = firmado(cli, cf), CB = { rows: F.rows, grupos: cli.grupos }, X = T ? cruzarCat(CB, EB, T, K, cf, P0).X : cruzar(CB, EB, K.map, cf), RB = rubros(CB, EB, cf);
      Z.ult = X;
      const res = { n: nP, cli: RB[7].cli, erp: RB[7].erp, dif: RB[7].dif, difs: X.filter(x => x.niv !== 'igual').length, mat: Z.mat ? X.filter(x => x.niv === 'mat').length : null };
      if (ed && JSON.stringify(Object.assign({}, K.res, { en: 0 })) !== JSON.stringify(Object.assign({}, res, { en: 0 }))) { K.res = Object.assign(res, { en: new Date().toISOString() }); guardarQuieto(); }
      const cnt = k => X.filter(x => k === 'dif' ? x.niv !== 'igual' : k === 'mat' ? x.niv === 'mat' : k === 'cli' ? x.solo === 'cli' : k === 'erp' ? x.solo === 'erp' : true).length;
      const V = Z.mat, matTxt = V ? `Materialidad de ejecución ${Q(V.tol)} · errores pequeños debajo de ${Q(V.umb)} (02.3).` : 'Sin materialidad en 02.3: toda diferencia sale como «Revisar».';
      const chip = x => { const n = NIV[x.niv]; return `<span class="aud-ce-niv ${n[1]}">${n[0]}</span>`; };
      const pct = (d, b) => b ? Math.round(Math.abs(d) / Math.abs(b) * 1000) / 10 + ' %' : '—';
      const decH = x => { const d = K.dec[x.k]; if (!d) return ''; return `<span class="aud-ce-dec">${d.e === 'aj' ? 'Ajuste propuesto (04.1)' : d.e === 'hal' ? 'Hallazgo H-' + esc(d.n || '') : 'Explicada'}${d.nota ? ': ' + esc(d.nota) : ''}</span>`; };
      const sinPar = lado => X.filter(y => y.solo === lado);
      const acc = x => { if (!ed) return ''; const d = K.dec[x.k];
        if (d) return `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-desm="${esc(x.k)}" title="Quita la marca de esta diferencia; lo que ya se llevó a 04.1 o a hallazgos se queda allá">Quitar marca</button>`;
        if (x.niv === 'igual') return '';
        const par = x.solo === 'erp' && T ? `<label class="aud-ce-eq"><span class="sr-only">Su cuenta para ${esc(x.ecod)}</span><input data-ce-eq="${esc(x.ecod)}" list="aud-ce-dl" placeholder="Emparejar con su cuenta…" autocomplete="off" title="Escribe y escoge de la lista su cuenta del catálogo del cliente"></label>` : x.solo ? `<label class="aud-ce-par"><span class="sr-only">Emparejar con una cuenta ${x.solo === 'cli' ? 'del ERP' : 'del cliente'}</span><select data-ce-par="${esc(x.k)}" title="Si es la misma cuenta con otro código, escoge su pareja"><option value="">Emparejar con…</option>${sinPar(x.solo === 'cli' ? 'erp' : 'cli').map(y => `<option value="${esc(y.k)}">${esc(x.solo === 'cli' ? y.ecod + ' ' + y.enom : y.cod + ' ' + y.nom)}</option>`).join('')}</select></label>` : '';
        const ex = `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-exp="${esc(x.k)}" title="Escribe por qué esta diferencia está bien">Explicar</button>`;
        if (x.niv === 'triv') return par + ex;
        return `${par}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-aj="${esc(x.k)}" title="La anota en 04.1 Diferencias de auditoría como ajuste propuesto, para completarla allá">Proponer ajuste</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-hal="${esc(x.k)}" title="La lleva a Hallazgos para la carta a la gerencia">Hallazgo</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-exp="${esc(x.k)}" title="Escribe por qué esta diferencia está bien">Explicar</button>`; };
      const enG = x => { if (!Z.cmpG || !T) return true; for (let n = x.cod ? T.N.get(ckCod(x.cod)) : null; n; n = n.p) if (n.k === Z.cmpG) return true; return false; };
      const q = nrmF(Z.cmpQ), fl = X.filter(x => enG(x) && (Z.cmpF === 'todas' || (Z.cmpF === 'dif' && x.niv !== 'igual') || (Z.cmpF === 'mat' && x.niv === 'mat') || (Z.cmpF === 'cli' && x.solo === 'cli') || (Z.cmpF === 'erp' && x.solo === 'erp')) && (!q || nrmF([x.cod, x.nom, x.ecod, x.enom].join(' ')).includes(q)));
      const FIL = [['dif', 'Con diferencia'], ['mat', 'Pasan de la materialidad'], ['cli', 'Solo en el cliente'], ['erp', 'Solo en el ERP'], ['todas', 'Todas']];
      const ercell = x => x.ers && x.ers.length > 1 ? `<b>${x.ers.length} cuentas</b><small class="aud-ce-ers">${x.ers.map(e => `${esc(e.cod)} ${esc(e.nom)} · ${Q(e.v)}`).join('<br>')}</small>` : x.ecod ? `<b>${esc(x.ecod)}</b> ${esc(x.enom)}${x.como && x.como !== 'código' ? ` <small class="m-texto-suave">· ${esc(COMO[x.como] || x.como)}</small>` : ''}` : '<i>No está</i>';
      if (Z.cmpTab === 'gru' && !T) Z.cmpTab = 'est';
      const GR = T ? gruposCat(X, T) : [], gMax = Math.max(1, ...GR.map(g => g.n.niv)), gTop = Math.min(Z.cmpNiv || 2, gMax), sinG = X.filter(x => x.solo === 'erp');
      const grTab = `<div class="erp-chips aud-ce-fil" role="group" aria-label="Hasta qué nivel">${Array.from({ length: gMax }, (_, i) => i + 1).map(v => `<button type="button" class="m-chip" data-ce-niv="${v}" aria-pressed="${gTop === v}" title="Ver sus grupos hasta el nivel ${v}">Nivel ${v}</button>`).join('')}</div>
        <div class="aud-ce-t aud-ce-rub aud-ce-gru" role="table" aria-label="Sus grupos: cliente contra ERP"><div class="aud-ce-f aud-ce-cab" role="row"><span role="columnheader">Su grupo</span><span role="columnheader" class="n">Cliente</span><span role="columnheader" class="n">ERP</span><span role="columnheader" class="n">Diferencia</span><span role="columnheader" class="n">%</span><span role="columnheader">Nivel</span></div>
        ${GR.filter(g => g.n.niv <= gTop).map(g => `<div class="aud-ce-f${g.n.niv === 1 ? ' fuerte' : ''}" role="row"><span role="cell"><button type="button" class="aud-ce-gb" data-ce-grp="${esc(g.n.k)}" style="--niv:${g.n.niv}" title="Ver las cuentas de este grupo"><b>${esc(g.n.cod)}</b> <span class="${g.n.niv <= 3 ? 'may' : ''}">${esc(g.n.nom)}</span></button></span><span role="cell" class="n"><small>Cliente</small>${Q(g.cli)}</span><span role="cell" class="n"><small>ERP</small>${Q(g.erp)}</span><span role="cell" class="n"><small>Diferencia</small>${Q(g.dif)}</span><span role="cell" class="n"><small>%</small>${pct(g.dif, g.erp)}</span><span role="cell">${chip(g)}</span></div>`).join('') || '<p class="m-texto-suave">Su catálogo no tiene grupos con saldo.</p>'}
        ${sinG.length ? `<div class="aud-ce-f" role="row"><span role="cell"><i>Del ERP sin pareja en su catálogo (${sinG.length})</i></span><span role="cell" class="n"><small>Cliente</small>${Q(0)}</span><span role="cell" class="n"><small>ERP</small>${Q(r2(sinG.reduce((m, x) => m + x.erp, 0)))}</span><span role="cell" class="n"><small>Diferencia</small>${Q(r2(-sinG.reduce((m, x) => m + x.erp, 0)))}</span><span role="cell" class="n"><small>%</small>—</span><span role="cell"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-parver title="Muestra las cuentas del ERP sin pareja para emparejarlas">Emparejar</button></span></div>` : ''}</div>`;
      const gNom = Z.cmpG && T && T.N.get(Z.cmpG) ? T.N.get(Z.cmpG) : null;
      const tabla = Z.cmpTab === 'gru' ? grTab : Z.cmpTab === 'est' ? `<div class="aud-ce-t aud-ce-rub" role="table" aria-label="Estados: cliente contra ERP"><div class="aud-ce-f aud-ce-cab" role="row"><span role="columnheader">Rubro</span><span role="columnheader" class="n">Cliente</span><span role="columnheader" class="n">ERP</span><span role="columnheader" class="n">Diferencia</span><span role="columnheader" class="n">%</span><span role="columnheader">Nivel</span></div>
          ${RB.map(x => `<div class="aud-ce-f${x.fuerte ? ' fuerte' : ''}" role="row"><span role="cell">${esc(x.t)}</span><span role="cell" class="n"><small>Cliente</small>${Q(x.cli)}</span><span role="cell" class="n"><small>ERP</small>${Q(x.erp)}</span><span role="cell" class="n"><small>Diferencia</small>${Q(x.dif)}</span><span role="cell" class="n"><small>%</small>${pct(x.dif, x.erp)}</span><span role="cell">${chip(x)}</span></div>`).join('')}</div>`
        : `<div class="erp-chips aud-ce-fil" role="group" aria-label="Qué cuentas ver">${FIL.map(([k, t]) => `<button type="button" class="m-chip" data-ce-f="${k}" aria-pressed="${Z.cmpF === k}" title="Ver ${esc(t.toLowerCase())}">${esc(t)} (${cnt(k)})</button>`).join('')}</div>
          ${gNom ? `<div class="erp-chips aud-ce-fil"><button type="button" class="m-chip" data-ce-grp="" aria-pressed="true" title="Quita el filtro del grupo">Grupo ${esc(gNom.cod)} ${esc(gNom.nom)} ✕</button></div>` : ''}
          ${X.length > 10 ? `<label class="erp-buscar-local"><span class="sr-only">Buscar cuenta</span><input type="search" data-ce-q placeholder="Código o nombre de la cuenta" value="${esc(Z.cmpQ)}" autocomplete="off"></label>` : ''}
          <div class="aud-ce-t" role="table" aria-label="Cuentas: cliente contra ERP"><div class="aud-ce-f aud-ce-cab aud-ce-cta" role="row"><span role="columnheader">Cuenta del cliente</span><span role="columnheader">Cuenta del ERP</span><span role="columnheader" class="n">Cliente</span><span role="columnheader" class="n">ERP</span><span role="columnheader" class="n">Diferencia</span><span role="columnheader">Nivel</span></div>
          ${fl.slice(0, 400).map(x => `<div class="aud-ce-f aud-ce-cta" role="row" data-ce-fila="${esc(x.k)}"><span role="cell"><small class="aud-ce-et">Cuenta del cliente</small>${x.cod ? `<b>${esc(x.cod)}</b> ${esc(x.nom)}` : '<i>No está</i>'}</span><span role="cell"><small class="aud-ce-et">Cuenta del ERP</small>${ercell(x)}</span><span role="cell" class="n"><small>Cliente</small>${Q(x.cli)}</span><span role="cell" class="n"><small>ERP</small>${Q(x.erp)}</span><span role="cell" class="n"><small>Diferencia</small>${Q(x.dif)}</span><span role="cell">${chip(x)}</span><div class="aud-ce-acc" role="cell">${decH(x)}<div class="aud-acc">${acc(x)}</div>${Z.cmpExp === x.k ? `<label class="erp-campo aud-ce-nota"><span>Por qué está bien</span><textarea rows="2" data-ce-nota="${esc(x.k)}" placeholder="Por ejemplo: el cliente lo registró en enero del año siguiente."></textarea></label><div class="aud-acc"><button type="button" class="m-btn m-btn-primario m-btn-sm" data-ce-gexp="${esc(x.k)}" title="Guarda la explicación en esta diferencia">Guardar</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-cexp title="Cierra sin guardar">Cancelar</button></div>` : ''}</div></div>`).join('') || '<p class="m-texto-suave">Ninguna cuenta con ese filtro.</p>'}</div>
          ${fl.length > 400 ? `<p class="m-texto-suave">Se ven las primeras 400 de ${fl.length}: busca para ver las demás.</p>` : ''}`;
      cuerpo = `<div class="aud-kpis">
          <div class="aud-card aud-kpi"><span class="aud-eti">Resultado del ejercicio</span><b>${Q(RB[7].dif)}</b><small>Cliente ${Q(RB[7].cli)} · ERP ${Q(RB[7].erp)}</small></div>
          <div class="aud-card aud-kpi"><span class="aud-eti">Cuentas con diferencia</span><b>${cnt('dif')}</b><small>de ${X.length} cuentas</small></div>
          <div class="aud-card aud-kpi"><span class="aud-eti">Pasan de la materialidad</span><b>${V ? cnt('mat') : '—'}</b><small>${V ? 'ejecución ' + Q(V.tol) : 'define la materialidad en 02.3'}</small></div>
          <div class="aud-card aud-kpi"><span class="aud-eti">Sin pareja</span><b>${cnt('cli') + cnt('erp')}</b><small>${cnt('cli')} del cliente · ${cnt('erp')} del ERP</small></div></div>
        <section class="aud-card aud-ce-paso"><span class="aud-ce-num" aria-hidden="true">4</span><div><h3>La comparación${T ? ' en sus cuentas' : ''}</h3><p class="m-texto-suave">${esc(matTxt)}${F.sinSigno ? ' Los saldos del cliente venían sin signo: se leyeron según la naturaleza de cada cuenta.' : ''}</p>
          <nav class="erp-procesos aud-ce-tabs" role="tablist" aria-label="Ver"><button type="button" role="tab" data-ce-tab="est" aria-selected="${Z.cmpTab === 'est'}" aria-pressed="${Z.cmpTab === 'est'}" title="Rubro por rubro del balance y de resultados">Estados</button><button type="button" role="tab" data-ce-tab="cta" aria-selected="${Z.cmpTab === 'cta'}" aria-pressed="${Z.cmpTab === 'cta'}" title="Cuenta por cuenta de la balanza">Cuentas</button>${T ? `<button type="button" role="tab" data-ce-tab="gru" aria-selected="${Z.cmpTab === 'gru'}" aria-pressed="${Z.cmpTab === 'gru'}" title="Grupo por grupo de su catálogo">Grupos</button>` : ''}</nav>
          <div data-ce-cuerpo>${tabla}</div></div></section>`;
    }
    cn.innerHTML = A.encabezado('AuditOS', 'Cliente contra ERP') + `<div class="aud-app aud-cf aud-ce">
      <section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">02.2 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>Cliente contra ERP</h2><p>La contabilidad que el ERP arma con lo de la SAT, comparada con la que entregó el cliente: cuenta por cuenta y rubro por rubro. Cada diferencia se vuelve ajuste propuesto, hallazgo o se explica.</p></div></section>
      ${paso1}${paso2}${paso3}${cuerpo}
      ${ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazarCmp(cn);
  }
  function filaDe(k) { return (Z.ult || []).find(x => x.k === k); }
  async function llevar(cn, k, e) {
    const x = filaDe(k), S = Z.S, K = cmpS(); if (!x) return;
    const quien = x.cod ? x.cod + ' ' + x.nom : x.ecod + ' ' + x.enom, txt = `${quien}: cliente ${Q(x.cli)}, ERP ${Q(x.erp)}, diferencia ${Q(x.dif)}`;
    if (e === 'aj') {
      const aj = r2(x.erp - x.cli), cl = x.cl, col = { ac: 0, anc: 0, pc: 0, pnc: 0, pat: 0, res: 0 };
      if (cl === 1) col.ac = aj; else if (cl === 2) col.pc = aj; else if (cl === 3) col.pat = aj; else if (cl === 4 || cl === 8) col.res = aj; else col.res = r2(-aj);
      S.difs = S.difs || []; S.difs.push(Object.assign({ ref: 'A-CE', desc: 'Cliente contra ERP · ' + txt, tipo: 'KD', per: 'actual' }, col));
      K.dec[k] = { e: 'aj', por: A.iniciales(), en: new Date().toISOString() };
      if (await guardar()) { A.aviso('Anotada en 04.1 Diferencias de auditoría. Se completa allá.', 6000); quietoCmp(cn); }
      return;
    }
    S.hallazgos = S.hallazgos || []; const n = S.hallazgos.reduce((m, z) => Math.max(m, Number(z.n) || 0), 0) + 1;
    S.hallazgos.push({ id: 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), n, titulo: 'Diferencia con la contabilidad del ERP en ' + (x.nom || x.enom), hallazgo: 'La balanza que entregó el cliente no coincide con la contabilidad armada con la información de la SAT. ' + txt + '.', criterio: '', implicacion: '', riesgo: '', recom: '', responsable: '', comentarios: '', prioridad: x.niv === 'mat' ? 'Alta' : 'Media', ref: 'A-CE', aprob: '', origen: 'clierp:' + k, autor: yoMail(), creado: new Date().toISOString() });
    K.dec[k] = { e: 'hal', n, por: A.iniciales(), en: new Date().toISOString() };
    if (await guardar()) { A.aviso('Llevada a Hallazgos (H-' + n + '). Complétalo en la 05.4.', 6000); quietoCmp(cn); }
  }
  function quietoCmp(cn) { const y = window.scrollY; dibujarCmp(cn); window.scrollTo(0, y); }
  function enlazarCmp(cn) {
    const a = Z.a, raiz = cn.querySelector('.aud-ce'); if (!raiz) return;
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; const ds = b.dataset, K = cmpS();
      if ('ceTab' in ds) { Z.cmpTab = ds.ceTab; quietoCmp(cn); return; }
      if ('ceCatver' in ds) { Z.catVer = !Z.catVer; quietoCmp(cn); return; }
      if ('ceParver' in ds) { Z.parVer = !Z.parVer || !!b.closest('[data-ce-cuerpo]'); quietoCmp(cn); if (Z.parVer) { const t = cn.querySelector('.aud-ce-pars'); if (t && b.closest('[data-ce-cuerpo]')) t.scrollIntoView({ block: 'nearest' }); } return; }
      if ('ceCatsub' in ds) { subirCat(cn); return; }
      if ('ceCatbal' in ds) { const B2 = Z.S.balanza; if (B2 && B2.rows) await ponerCat(cn, { origen: 'balanza', nombre: 'De su balanza · ' + (B2.nombre || ''), rows: B2.rows.map(r => ({ cod: r.cod, nom: r.nom })) }); return; }
      if ('ceCatdel' in ds) { A.confirmar('¿Quitar su catálogo?', 'La comparación vuelve a hacerse con las cuentas de su balanza, una por una. Las parejas hechas a mano se quedan guardadas por si lo vuelves a subir.', 'Quitar', async () => { delete K.cat; Z.catT = null; Z.catVer = false; Z.parVer = false; if (Z.cmpTab === 'gru') Z.cmpTab = 'est'; Z.cmpG = ''; if (await guardar()) quietoCmp(cn); }); return; }
      if ('ceCatr' in ds) { Z.catR = ds.ceCatr; quietoCmp(cn); return; }
      if ('ceCatn' in ds) { Z.catN = +ds.ceCatn; Z.catQ = ''; quietoCmp(cn); return; }
      if ('ceParf' in ds) { Z.parF = ds.ceParf; quietoCmp(cn); return; }
      if ('ceNiv' in ds) { Z.cmpNiv = +ds.ceNiv; quietoCmp(cn); return; }
      if ('ceGrp' in ds) { Z.cmpG = ds.ceGrp; if (ds.ceGrp) { Z.cmpTab = 'cta'; Z.cmpF = 'todas'; Z.cmpQ = ''; } quietoCmp(cn); return; }
      if (ds.ceOkpar) { K.eq = K.eq || {}; K.eq[ds.ceOkpar] = ds.ceCli; if (await guardar()) quietoCmp(cn); return; }
      if (ds.ceSinpar) { K.eq = K.eq || {}; K.eq[ds.ceSinpar] = '-'; Object.keys(K.map).forEach(k => { if (K.map[k] === ds.ceSinpar) delete K.map[k]; }); if (await guardar()) quietoCmp(cn); return; }
      if (ds.ceAuto) { K.eq = K.eq || {}; delete K.eq[ds.ceAuto]; Object.keys(K.map).forEach(k => { if (K.map[k] === ds.ceAuto) delete K.map[k]; }); if (await guardar()) quietoCmp(cn); return; }
      if ('ceF' in ds) { Z.cmpF = ds.ceF; quietoCmp(cn); return; }
      if ('ceVer' in ds) { const c = A.cliDe(a.cliente_id); if (c && A.irConta) A.irConta(c, a.anio + '-12', 'diario'); return; }
      if ('ceArmar' in ds) { const c = A.cliDe(a.cliente_id); if (!c || !A.armarContaAud) return;
        A.confirmar(`¿Armar la contabilidad de ${esc(a.anio)} en el ERP?`, `Se marca el ejercicio ${esc(a.anio)} de ${esc(A.nombreCli(c))} como <b>contabilidad de auditoría</b>. El ERP hace el diario de cada mes con los XML de la SAT, las declaraciones, los bancos y la planilla que ya tiene. Se ve aquí y en la ficha del cliente; sus meses en Finance y el trabajo del mes de la firma no cambian. No se presenta nada a la SAT y los meses cerrados no se tocan.`, 'Armar', async () => {
          b.disabled = true; b.textContent = 'Armando…';
          try { if (!(await A.ponerContaAud(c, a.anio, true))) throw new Error('no se pudo marcar el ejercicio'); const n = await A.armarContaAud(c, a.anio); Z.erp = await A.balanzaERP(c, a.anio); A.aviso(`Contabilidad de ${a.anio} armada en el ERP: ${n} meses revisados, ${Z.erp && Z.erp.n ? Z.erp.n : 0} partidas.${Z.erp && Z.erp.n ? '' : ' Faltan las facturas de la SAT de ese año.'}`, 8000); }
          catch (x) { A.aviso('No se pudo armar: ' + (x.message || x), 9000); }
          if (cn.isConnected) quietoCmp(cn); });
        return; }
      if (ds.ceAj) { b.disabled = true; await llevar(cn, ds.ceAj, 'aj'); return; }
      if (ds.ceHal) { b.disabled = true; await llevar(cn, ds.ceHal, 'hal'); return; }
      if (ds.ceExp) { Z.cmpExp = ds.ceExp; quietoCmp(cn); const t = cn.querySelector(`[data-ce-nota="${CSS.escape(ds.ceExp)}"]`); if (t) t.focus({ preventScroll: true }); return; }
      if ('ceCexp' in ds) { Z.cmpExp = null; quietoCmp(cn); return; }
      if (ds.ceGexp) { const t = cn.querySelector(`[data-ce-nota="${CSS.escape(ds.ceGexp)}"]`), nota = t ? t.value.trim() : ''; if (!nota) { A.aviso('Escribe por qué está bien.'); return; } K.dec[ds.ceGexp] = { e: 'exp', nota, por: A.iniciales(), en: new Date().toISOString() }; Z.cmpExp = null; if (await guardar()) { A.aviso('Explicación guardada.'); quietoCmp(cn); } return; }
      if (ds.ceDesm) { delete K.dec[ds.ceDesm]; if (await guardar()) quietoCmp(cn); return; }
    });
    raiz.addEventListener('change', async e => {
      const K0 = cmpS(), cs = e.target.closest('[data-ce-cls]');
      if (cs && K0.cat) { K0.cat.cls = K0.cat.cls || {}; K0.cat.cls[cs.dataset.ceCls] = +cs.value; if (await guardar()) { A.aviso('Clase guardada: sus estados se arman con eso.'); quietoCmp(cn); } return; }
      const qi = e.target.closest('[data-ce-eq]');
      if (qi) { const v = qi.value.trim(), T2 = Z.catT && Z.catT.T; if (!v || !T2) return; const n = T2.N.get(ckCod(v.split(' · ')[0])); if (!n) { A.aviso('Escoge una cuenta de su catálogo de la lista.'); return; }
        K0.eq = K0.eq || {}; K0.eq[qi.dataset.ceEq] = n.cod; Object.keys(K0.map).forEach(k => { if (K0.map[k] === qi.dataset.ceEq) delete K0.map[k]; }); if (await guardar()) { A.aviso(`${qi.dataset.ceEq} va a ${n.cod} ${n.nom}.`); quietoCmp(cn); } return; }
      const s = e.target.closest('[data-ce-par]'); if (!s || !s.value) return; const K = cmpS(), x = filaDe(s.dataset.cePar), y = filaDe(s.value); if (!x || !y) return;
      const cod = x.solo === 'cli' ? x.cod : y.cod, ecod = x.solo === 'cli' ? y.ecod : x.ecod; if (K.cat) { K.eq = K.eq || {}; K.eq[ecod] = cod; } else K.map[cod] = ecod;
      if (await guardar()) { A.aviso('Cuentas emparejadas.'); quietoCmp(cn); }
    });
    [['ce-q', 'cmpQ'], ['ce-catq', 'catQ'], ['ce-parq', 'parQ']].forEach(([at, zk]) => { const q = cn.querySelector(`[data-${at}]`); if (q) q.addEventListener('input', e => { Z[zk] = e.target.value; const pos = e.target.selectionStart; quietoCmp(cn); const n = cn.querySelector(`[data-${at}]`); if (n) { n.focus({ preventScroll: true }); n.setSelectionRange(pos, pos); } }); });
  }
  function htmlFicha(c) {
    const l = A && A.contaAud ? A.contaAud(c) : []; if (!l.length) return '';
    setTimeout(llenarFicha, 0);
    return l.map(x => `<p class="m-texto-suave erp-mas">Ejercicio ${esc(x.anio)}: el ERP armó su contabilidad con lo de la SAT para compararla con la que entregó el cliente${x.en ? ' · desde el ' + fdl(x.en) : ''}${x.por ? ' · ' + esc(x.por) : ''}. Sus meses en Finance no cambian.</p><div class="aud-ce-fres" data-audce-res="${esc(c.id)}|${esc(x.anio)}"></div><div class="erp-chips"><button type="button" class="m-chip-accion" data-audce-ir="${esc(c.id)}|${esc(x.anio)}" title="Abre en AuditOS la comparación de ${esc(x.anio)}">Ver Cliente contra ERP ${esc(x.anio)}</button></div>`).join('');
  }
  async function llenarFicha() {
    const L = [...document.querySelectorAll('[data-audce-res]:not([data-lleno])')]; if (!L.length || !E()) return;
    try { await E().leer(); } catch (x) { return; }
    for (const d of L) {
      d.dataset.lleno = '1'; const [cid, anio] = d.dataset.audceRes.split('|'), au = (E().audsDe(cid) || []).find(x => String(x.anio) === String(anio)); if (!au) continue;
      let r = null; try { const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: au.cliente_id, auditoria_id: au.id })).data || []; r = l[0] && l[0].S && l[0].S.cmpErp && l[0].S.cmpErp.res; } catch (x) { r = null; }
      d.innerHTML = r ? `<dl class="aud-ce-fdl"><div><dt>Partidas del ERP</dt><dd>${esc(String(r.n || 0))}</dd></div><div><dt>Resultado del cliente</dt><dd>${Q(r.cli)}</dd></div><div><dt>Resultado del ERP</dt><dd>${Q(r.erp)}</dd></div><div><dt>Diferencia</dt><dd>${Q(r.dif)}</dd></div><div><dt>Cuentas con diferencia</dt><dd>${esc(String(r.difs || 0))}</dd></div><div><dt>Pasan de la materialidad</dt><dd>${r.mat == null ? 'Sin materialidad' : esc(String(r.mat))}</dd></div></dl><p class="m-texto-suave">Comparado el ${fdl(r.en)}.</p>` : '<p class="m-texto-suave">Todavía no se ha comparado con la balanza del cliente.</p>';
    }
  }
  document.addEventListener('click', async e => {
    const b = e.target.closest && e.target.closest('[data-audce-ir]'); if (!b || !A) return;
    const [cid, anio] = b.dataset.audceIr.split('|'), Ec = E(); if (!Ec) return; const fondo = b.closest('.erp-hoja-fondo'); if (fondo) fondo.remove();
    try { await Ec.leer(); const au = (Ec.audsDe(cid) || []).find(x => String(x.anio) === String(anio)); if (au) await Ec.ponerActiva(au.id); else await Ec.ponerCliente(cid); A.ir('aud-clierp'); } catch (x) { A.aviso('No se pudo abrir: ' + (x.message || x)); }
  });
  function iniciar(api) { A = api; }
  return { iniciar, pintar, pintarCmp, htmlFicha, estados, hojas, parseCat, arbol, balParse, balParseMap, csvRows, pdfLineasDoc, numF, esMonto, nrmF, hdrMap, leerTablaArchivo, _Z: Z };
})();
