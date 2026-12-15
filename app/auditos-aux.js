window.MonterrosoAudAux = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, erp: null, tab: 'activos', q: '' };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const E = () => window.MonterrosoAudEnc;
  const C = () => window.MonterrosoAudCifras;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => Number(v) || 0;
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(f || ''); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const AUX_N = { activos: 'Activos fijos', prestamos: 'Préstamos', relacionadas: 'Partes relacionadas' };
  const AUX_SPEC = { activos: { cod: /^codigo/, desc: /descripcion/, cta: /cuenta/, fecha: /fecha/, costo: /^costo/, dep: /depreciacion/, tasa: /tasa/ }, prestamos: { acr: /banco|acreedor/, num: /numero/, fecha: /fecha/, monto: /monto/, tasa: /tasa/, plazo: /plazo/, saldo: /saldo/, gar: /garantia/, cta: /cuenta/ }, relacionadas: { parte: /parte|nombre/, nit: /^nit/, rel: /relacion/, conc: /concepto/, tipo: /cobrar o|por cobrar|por pagar/, saldo: /saldo/, cta: /cuenta/ } };
  const AUX_MONTO = { activos: 'costo', prestamos: 'saldo', relacionadas: 'saldo' };
  const COLS = { activos: [['cod', 'Código'], ['desc', 'Descripción'], ['cta', 'Cuenta'], ['fecha', 'Compra'], ['costo', 'Costo', 'n'], ['dep', 'Dep. acumulada', 'n'], ['tasa', 'Tasa %', 'p']], prestamos: [['acr', 'Acreedor'], ['num', 'Número'], ['fecha', 'Fecha'], ['monto', 'Monto', 'n'], ['tasa', 'Tasa %', 'p'], ['plazo', 'Plazo', 'p'], ['saldo', 'Saldo', 'n'], ['gar', 'Garantía']], relacionadas: [['parte', 'Parte'], ['nit', 'NIT'], ['rel', 'Relación'], ['conc', 'Concepto'], ['tipo', 'Tipo'], ['saldo', 'Saldo', 'n'], ['cta', 'Cuenta']] };
  const FORMATOS = {
    activos: { n: 'Activos fijos (auxiliar)', cols: [['Código', 12, 't'], ['Descripción', 38, 't'], ['Cuenta contable', 34, 'cta'], ['Fecha de compra', 14, 'd'], ['Costo', 17, 'n'], ['Depreciación acumulada', 18, 'n'], ['Tasa anual %', 12, 'p'], ['Valor en libros', 17, 'f:E-F']], inst: ['Un renglón por cada activo (o grupo de activos iguales).', 'Cuenta contable: elíjala de la lista.', 'Tasa anual: la de depreciación que se aplica (por ejemplo 20 para equipo de cómputo).', 'El valor en libros se calcula solo.'] },
    prestamos: { n: 'Préstamos', cols: [['Banco o acreedor', 30, 't'], ['Número', 16, 't'], ['Fecha', 13, 'd'], ['Monto original', 17, 'n'], ['Tasa anual %', 12, 'p'], ['Plazo (meses)', 12, 'e'], ['Saldo al cierre', 17, 'n'], ['Garantía', 24, 't'], ['Cuenta contable', 34, 'cta']], inst: ['Un renglón por préstamo vigente al cierre.', 'Saldo al cierre: capital pendiente de pago.', 'Cuenta contable: elíjala de la lista.'] },
    relacionadas: { n: 'Saldos con partes relacionadas', cols: [['Parte relacionada', 34, 't'], ['NIT', 14, 'nit'], ['Relación', 20, 't'], ['Concepto', 30, 't'], ['Por cobrar o por pagar', 18, 'lst:Por cobrar,Por pagar'], ['Saldo', 17, 'n'], ['Cuenta contable', 34, 'cta']], inst: ['Empresas o personas vinculadas (socios, accionistas, empresas del grupo, directivos).', 'Relación: socio, empresa del grupo, gerente, etc.', 'Indique si el saldo es por cobrar o por pagar y la cuenta donde está registrado.'] },
  };
  function fechaISO(v) { if (v === '' || v == null) return ''; if (typeof v === 'number' && v > 20000 && v < 80000) return new Date(Math.round((v - 25569) * 864e5)).toISOString().slice(0, 10); const t = String(v).trim(); let m = t.match(/^(\d{4})-(\d{2})-(\d{2})/); if (m) return m[1] + '-' + m[2] + '-' + m[3]; m = t.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/); if (m) { const y = m[3].length === 2 ? '20' + m[3] : m[3]; return y + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0'); } return ''; }
  const NUMK = new Set(['costo', 'dep', 'tasa', 'monto', 'saldo', 'plazo']), FECHAK = new Set(['fecha']), PROPIOS = new Set();
  const reEsc = x => String(x).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function propios(lista) {
    [...PROPIOS].forEach(k => { delete AUX_N[k]; delete AUX_SPEC[k]; delete AUX_MONTO[k]; delete COLS[k]; delete FORMATOS[k]; }); PROPIOS.clear();
    (lista || []).filter(f => f && f.id && f.n && Array.isArray(f.cols) && f.cols.length).forEach(f => {
      const k = 'p_' + String(f.id).replace(/[^\w-]/g, ''), spec = {}, cols = []; let monto = null, hayCta = false;
      f.cols.forEach((c, j) => { const t = c.t || 't', key = t === 'cta' && !hayCta ? 'cta' : 'c' + j; if (key === 'cta') hayCta = true;
        spec[key] = new RegExp('^' + reEsc(C().nrmF(c.n || ''))); if (['n', 'e', 'p'].includes(t)) NUMK.add(key + '|' + k); if (t === 'd') FECHAK.add(key + '|' + k); if (t === 'n' && !monto) monto = key;
        cols.push([key, c.n || 'Columna ' + (j + 1), t === 'n' ? 'n' : t === 'e' || t === 'p' ? 'p' : undefined]); });
      AUX_N[k] = f.n; AUX_SPEC[k] = spec; COLS[k] = cols; if (monto && hayCta) AUX_MONTO[k] = monto;
      FORMATOS[k] = { n: f.n, cols: f.cols.map(c => [c.n || '', c.w || 18, c.t === 'lst' ? 'lst:' + (c.op || '') : (c.t || 't')]), inst: (f.inst || []).filter(Boolean), propio: true };
      PROPIOS.add(k); });
  }
  const esNum = (t, k) => NUMK.has(k) && !PROPIOS.has(t) || NUMK.has(k + '|' + t), esFecha = (t, k) => FECHAK.has(k) && !PROPIOS.has(t) || FECHAK.has(k + '|' + t);
  const codDe = k => (String(k).match(/^([\d][\d.\-]*)/) || [])[1] || '';
  function cruce(t, rows) {
    const mk = AUX_MONTO[t]; if (!mk) return []; const m = new Map(); rows.forEach(o => { const k = String(o.cta || '(sin cuenta)'); const v = num(o[mk]); m.set(k, r2((m.get(k) || 0) + v)); });
    const B = Z.S.balanza ? new Map(Z.S.balanza.rows.map(x => [String(x.cod), x])) : null;
    return [...m.entries()].map(([k, v]) => { const cod = codDe(k), b = B && cod ? B.get(cod) : null, est = b ? Math.abs(b.sal) : null; return { k, v, est, dif: est === null ? null : r2(Math.abs(v) - est) }; });
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} }; Z.S.aux = Z.S.aux || {};
    try { const cf = (await pedir('leer', { tabla: 'aud_config', cliente_id: 'firma' })).data || [], fp = cf.find(x => x.clave === 'nube:formatos'); propios(fp && fp.valor && fp.valor.lista); } catch (x) { propios([]); }
    if (!AUX_N[Z.tab]) Z.tab = 'activos';
    Z.erp = null; const c = A.cliDe(a.cliente_id); if (c && A.auxERP) { try { Z.erp = await A.auxERP(c, a.anio); } catch (x) { Z.erp = null; } }
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  async function traerERP(cn, t) {
    const l = (Z.erp && Z.erp[t]) || []; if (!l.length) { A.aviso(`El ERP no tiene ${AUX_N[t].toLowerCase()} de este cliente.`); return; }
    Z.S.aux[t] = { origen: 'erp', nombre: `Del ERP (${t === 'activos' ? 'Cierres › Activos fijos' : 'Bancos › Préstamos'})`, en: A.hoyISO(), por: A.iniciales(), rows: l.map(o => Object.assign({}, o)) };
    if (await guardar()) { A.aviso(`${l.length} ${l.length === 1 ? 'renglón traído' : 'renglones traídos'} del ERP. Quedan fijos en la auditoría.`); dibujar(cn); }
  }
  async function filas(f) { if (!/\.(xlsx|xls|ods|xlsb|xlsm)$/i.test(f.name)) return C().leerTablaArchivo(f); if (!window.XLSX) await A.cargarScript('/app/lib/xlsx/xlsx.full.min.js'); const wb = window.XLSX.read(new Uint8Array(await f.arrayBuffer()), { type: 'array' }), n = wb.SheetNames.find(x => /^datos$/i.test(x)) || wb.SheetNames.find(x => !/instrucc|cuentas/i.test(x)) || wb.SheetNames[0]; return window.XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: true, defval: '' }); }
  function importar(cn, t) {
    const i = document.createElement('input'); i.type = 'file'; i.accept = '.xlsx,.xls,.ods,.csv,.txt,.tsv';
    i.onchange = async () => { const f = i.files[0]; if (!f) return; try {
      const rows = await filas(f), H = C().hdrMap(rows, AUX_SPEC[t]);
      if (!H || H.n < Math.min(3, Object.keys(AUX_SPEC[t]).length)) { A.aviso('No encontré las columnas del formato de ' + AUX_N[t].toLowerCase() + '. Usa el formato de la firma («Bajar el formato»).', 9000); return; }
      const c = H.c, out = [];
      for (let k = H.hi + 1; k < rows.length; k++) { const r = rows[k] || []; if (!r.some(x => String(x).trim() !== '')) continue; const o = {};
        Object.entries(c).forEach(([kk, j]) => { const v = r[j]; o[kk] = esFecha(t, kk) ? fechaISO(v) : esNum(t, kk) ? C().numF(v) : String(v === undefined ? '' : v).trim(); });
        if (PROPIOS.has(t) ? !Object.values(o).some(v => v !== '' && v !== 0) : (!o[AUX_MONTO[t]] && !o.desc && !o.acr && !o.parte)) continue; out.push(o); }
      if (!out.length) { A.aviso('El archivo no trae renglones.'); return; }
      Z.S.aux[t] = { origen: 'archivo', nombre: f.name, en: A.hoyISO(), por: A.iniciales(), rows: out };
      if (await guardar()) { A.aviso(out.length + ' renglones cargados.'); dibujar(cn); }
    } catch (e) { A.aviso('No se pudo leer el archivo: ' + (e.message || e), 9000); } };
    i.click();
  }
  async function logo() { try { const r = await fetch('/marca/membrete/logo-firma-hd.png'); if (!r.ok) return null; const b = await r.blob(), u = URL.createObjectURL(b), im = new Image(); await new Promise((ok, ko) => { im.onload = ok; im.onerror = ko; im.src = u; }); URL.revokeObjectURL(u); return { buf: await b.arrayBuffer(), w: im.naturalWidth, h: im.naturalHeight }; } catch (e) { return null; } }
  async function bajarFormato(t) {
    const F = FORMATOS[t], a = Z.a; if (!F) return;
    try {
      if (!window.ExcelJS) await A.cargarScript('/app/lib/exceljs/exceljs.min.js');
      const vino = 'FF7A2E3B', per = `Del 01/01/${a.anio} al 31/12/${a.anio}`, nc = F.cols.length, hr = 6, titulo = F.n.replace(/\s*\(.*\)/, '');
      const wb = new window.ExcelJS.Workbook(), ws = wb.addWorksheet('Datos'), wi = wb.addWorksheet('Instrucciones');
      const ctas = (Z.S.balanza ? Z.S.balanza.rows : []).map(x => `${x.cod} ${x.nom || ''}`.trim());
      F.cols.forEach(([, w], j) => { ws.getColumn(j + 1).width = j === 0 ? Math.max(w, 14) : w; });
      const lg = await logo(); let c0 = 1;
      if (lg) { const alto = 54, ancho = Math.round(lg.w / lg.h * alto); ws.addImage(wb.addImage({ buffer: lg.buf, extension: 'png' }), { tl: { col: 0.1, row: 0.15 }, ext: { width: ancho, height: alto } }); let px = 0; for (let j = 0; j < nc; j++) { px += ws.getColumn(j + 1).width * 7 + 5; if (px > ancho + 10) { c0 = j + 2; break; } } if (c0 > nc) c0 = nc; }
      const fin = ws.getColumn(nc).letter, ini = ws.getColumn(c0).letter;
      [1, 2, 3].forEach(r => { if (ini !== fin) ws.mergeCells(`${ini}${r}:${fin}${r}`); });
      ws.getCell(`${ini}1`).value = F.n; ws.getCell(`${ini}1`).font = { bold: true, size: 14, color: { argb: vino } };
      ws.getCell(`${ini}2`).value = `${a.entidad} · ${per}`; ws.getCell(`${ini}2`).font = { bold: true, size: 11 };
      ws.getCell(`${ini}3`).value = 'Un renglón por cada partida. No cambie los títulos de las columnas.'; ws.getCell(`${ini}3`).font = { italic: true, size: 10, color: { argb: 'FF6B6B6B' } };
      ws.getRow(1).height = 24; ws.getRow(2).height = 18; ws.getRow(3).height = 18;
      F.cols.forEach(([n, , tp], j) => { const cel = ws.getCell(hr, j + 1); cel.value = n; cel.font = { bold: true, color: { argb: 'FFFFFFFF' } }; cel.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: vino } }; cel.alignment = { vertical: 'middle', wrapText: true };
        for (let r = hr + 1; r <= hr + 300; r++) { const c2 = ws.getCell(r, j + 1);
          if (tp === 'cta' && ctas.length) c2.dataValidation = { type: 'list', allowBlank: true, showErrorMessage: false, showInputMessage: true, prompt: 'Elija la cuenta de la lista.', formulae: [`Cuentas!$A$2:$A$${ctas.length + 1}`] };
          else if (tp.startsWith('lst:')) c2.dataValidation = { type: 'list', allowBlank: true, showInputMessage: true, prompt: 'Elija una opción de la lista.', formulae: ['"' + tp.slice(4) + '"'] };
          else if (tp === 'n') c2.numFmt = '#,##0.00';
          else if (tp === 'd') c2.numFmt = 'dd/mm/yyyy';
          else if (tp === 'nit') c2.numFmt = '@';
          else if (tp.startsWith('f:')) { const [x, y] = tp.slice(2).split('-'); c2.value = { formula: `IF(AND(${x}${r}="",${y}${r}=""),"",${x}${r}-${y}${r})` }; c2.numFmt = '#,##0.00'; } } });
      ws.getRow(hr).height = 30; ws.views = [{ state: 'frozen', ySplit: hr }];
      wi.getColumn(1).width = 96;
      const L = [[F.n + ' · instrucciones', { bold: true, size: 14, color: { argb: vino } }], [`${a.entidad} · ${per}`, { bold: true }], [''], ['Para qué sirve', { bold: true, color: { argb: vino } }], [`Lo usamos en la auditoría para revisar ${titulo.toLowerCase()} contra la contabilidad. Al devolverlo, lo cargamos tal como está: no cambie los títulos de las columnas.`], [''], ['Cómo llenarlo', { bold: true, color: { argb: vino } }], ...F.inst.map((x, i) => [(i + 1) + '. ' + x]), [''], ['Dudas: Auditores & Consultores MONTERROSO']];
      L.forEach(([v, f], i) => { const c3 = wi.getCell(i + 1, 1); c3.value = v; if (f) c3.font = f; c3.alignment = { wrapText: true, vertical: 'top' }; });
      if (ctas.length) { const wc = wb.addWorksheet('Cuentas'); wc.getColumn(1).width = 50; wc.getCell(1, 1).value = 'Cuenta'; wc.getCell(1, 1).font = { bold: true }; ctas.forEach((x, i) => { wc.getCell(i + 2, 1).value = x; }); wc.state = 'hidden'; }
      const buf = await wb.xlsx.writeBuffer(), blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      const nombre = `${F.n} · ${a.entidad}`.replace(/[\\/:*?"<>|]/g, '').replace(/[.\s]+$/, '') + '.xlsx'; A.bajarArchivo(blob, nombre); A.aviso('Formato en Descargas: ' + nombre + '. Envíalo al cliente y cárgalo aquí cuando lo devuelva.', 9000);
    } catch (e) { A.aviso('No se pudo crear el formato: ' + (e.message || e), 9000); }
  }

  async function pintar(cn) {
    const T = 'Auxiliares';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">02.2</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre «Mis auditorías» para escoger la auditoría que vas a trabajar">Ir a Mis auditorías</button></div></section></div>`; return; }
    dibujar(cn);
  }
  function dibujar(cn) {
    const a = Z.a, t = Z.tab, Ax = Z.S.aux[t], ed = E().puedeEditar(a), erpL = (Z.erp && Z.erp[t]) || [], hayERP = erpL.length > 0 && t !== 'relacionadas', cols = COLS[t];
    const principal = !Ax ? (hayERP ? '<button type="button" class="aud-btn aud-oro" data-ax-erp title="Trae los datos que tiene el ERP de este cliente; quedan fijos en la auditoría">Traer del ERP</button>' : '<button type="button" class="aud-btn aud-oro" data-ax-imp title="Escoge el archivo del formato que devolvió el cliente (Excel o CSV)">Importar el formato</button>') : '';
    const cel = (o, [k, , tp]) => tp === 'n' ? Q(num(o[k])) : tp === 'p' ? (o[k] === '' || o[k] == null ? '' : esc(String(r2(o[k])))) : esFecha(t, k) ? esc(fdl(o[k]) || o[k] || '') : esc(o[k] || '');
    let cuerpo = '';
    if (Ax) {
      const X = cruce(t, Ax.rows), q = C().nrmF(Z.q), L = Ax.rows.filter(o => !q || C().nrmF(cols.map(([k]) => o[k]).join(' ')).includes(q)), tot = k => r2(Ax.rows.reduce((s, o) => s + num(o[k]), 0));
      cuerpo = `${AUX_MONTO[t] ? `<section class="aud-card"><h3>Cruce con la balanza</h3>${Z.S.balanza ? '' : '<div class="aud-sinbal"><p>Todavía no hay balanza: tráela o impórtala en «Balanza y estados» para cruzar.</p><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="aud-balanza" title="Abre Balanza y estados preliminares (02.2) para traerla del ERP o importarla">Ir a Balanza y estados</button></div>'}
        <div class="aud-ax-cr">${X.map(x => `<div class="aud-ax-crf"><span class="aud-ax-k">${esc(x.k)}</span><span class="n"><small>Según auxiliar</small>${Q(x.v)}</span><span class="n"><small>Según balanza</small>${x.est === null ? '—' : Q(x.est)}</span><span class="n"><small>Diferencia</small>${x.dif === null ? '' : Math.abs(x.dif) >= 0.01 ? '<b class="aud-lb-mal">' + Q(x.dif) + '</b>' : '✓'}</span></div>`).join('')}</div></section>` : ''}
        <section class="aud-card"><h3>${esc(AUX_N[t])}</h3><p class="m-texto-suave">${esc(Ax.nombre)} · ${Ax.rows.length} renglones · ${Ax.origen === 'erp' ? 'foto del ' + fdl(Ax.en) : 'cargado el ' + fdl(Ax.en)}</p>
          ${Ax.rows.length > 10 ? `<div class="aud-lb-filtros"><label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-ax-q placeholder="Buscar en esta tabla…" value="${esc(Z.q)}"></label><small class="m-texto-suave">${L.length} de ${Ax.rows.length}</small></div>` : ''}
          <div class="aud-ax-t ${PROPIOS.has(t) ? 'aud-ax-gen' : 'aud-ax-' + t}" ${PROPIOS.has(t) ? `style="--ax-cols: ${cols.map(c => c[2] ? '118px' : 'minmax(0, 1fr)').join(' ')}"` : ''}><div class="aud-ax-f aud-ax-cab">${cols.map(([, n, tp]) => `<span class="${tp ? 'n' : ''}">${esc(n)}</span>`).join('')}</div>
          ${L.map(o => `<div class="aud-ax-f">${cols.map(c => { const v = cel(o, c); return `<span class="${c[2] ? 'n' : ''}${v === '' ? ' aud-ax-v' : ''}"><small>${esc(c[1])}</small>${v}</span>`; }).join('')}</div>`).join('')}
          <div class="aud-ax-f aud-ax-tot">${cols.map(([k, , tp], i) => `<span class="${tp ? 'n' : ''}">${i === 0 ? '<b>Total</b>' : tp === 'n' ? '<small>' + esc(cols[i][1]) + '</small><b>' + Q(tot(k)) + '</b>' : ''}</span>`).join('')}</div></div></section>`;
    } else cuerpo = `<section class="aud-card"><p class="m-texto-suave">Sin datos de ${esc(AUX_N[t].toLowerCase())}. ${PROPIOS.has(t) ? 'Es un formato propio de la firma (de AuditOS). ' : ''}${hayERP ? `El ERP tiene ${erpL.length} ${t === 'activos' ? 'activos fijos' : 'préstamos'} de este cliente: «Traer del ERP» los deja fijos en la auditoría. ` : ''}${hayERP ? 'Si no, «Bajar' : '«Bajar'} el formato», envíalo al cliente y cárgalo aquí cuando lo devuelva.</p></section>`;
    cn.innerHTML = A.encabezado('AuditOS', 'Auxiliares') + `<div class="aud-app aud-ax">
      <section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">02.2 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>Auxiliares del cliente</h2><p>Activos fijos, préstamos y saldos con partes relacionadas, con el formato de la firma o, si el cliente está en el ERP, de Cierres y de Bancos. Se cruzan con la balanza por cuenta contable.${PROPIOS.size ? ` Además, ${PROPIOS.size === 1 ? 'el formato propio de la firma traído' : 'los ' + PROPIOS.size + ' formatos propios de la firma traídos'} de AuditOS.` : ''}</p></div>
        <div class="aud-heroe-b aud-acc">${ed ? principal : ''}</div></section>
      <div class="erp-chips" role="group" aria-label="Auxiliar">${Object.entries(AUX_N).map(([k, n]) => `<button type="button" class="m-chip" data-ax-tab="${k}" title="Muestra el auxiliar «${esc(n)}»" aria-pressed="${t === k}">${esc(n)}${Z.S.aux[k] ? ' · ' + Z.S.aux[k].rows.length : ''}</button>`).join('')}</div>
      ${cuerpo}
      <details class="aud-card aud-mas" ${Ax ? '' : 'open'}><summary><b>Más</b><small>El formato de la firma${hayERP && Ax ? ', volver a traer del ERP' : ''}${Ax ? ' y quitar' : ''}</small></summary>
        <div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ax-fmt title="Baja a Descargas el formato de Excel de la firma para enviarlo al cliente">Bajar el formato</button>${ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ax-imp title="${Ax ? 'Escoge otro archivo; pide confirmar y reemplaza lo que hay ahora' : 'Escoge el archivo del formato que devolvió el cliente (Excel o CSV)'}">${Ax ? 'Reemplazar con un archivo' : 'Importar el formato'}</button>${hayERP && Ax ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ax-erp title="Trae otra vez lo que tiene hoy el ERP; pide confirmar y reemplaza lo de ahora">Volver a traer del ERP</button>' : ''}${Ax ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ax-quitar title="Quita este auxiliar de la auditoría; pide confirmar y queda en su historial">Quitar</button>' : ''}` : ''}</div></details>
      ${ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
  }
  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-ax');
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; const ds = b.dataset;
      if (ds.axTab) { Z.tab = ds.axTab; Z.q = ''; dibujar(cn); return; }
      const ya = Z.S.aux[Z.tab], nomYa = ya ? `«${esc(ya.nombre)}» (${ya.rows.length} renglones)` : '';
      if ('axErp' in ds) { const ir = async () => { b.disabled = true; await traerERP(cn, Z.tab); if (b.isConnected) b.disabled = false; }; if (ya) A.confirmar('¿Volver a traer del ERP?', `Lo que hay ahora, ${nomYa}, se cambia por lo que tiene hoy el ERP. Queda en el historial de la auditoría.`, 'Traer del ERP', ir); else ir(); return; }
      if ('axImp' in ds) { if (ya) A.confirmar('¿Reemplazar ' + AUX_N[Z.tab].toLowerCase() + '?', `Lo que hay ahora, ${nomYa}, se cambia por el archivo que elijas. Queda en el historial de la auditoría.`, 'Elegir el archivo', () => importar(cn, Z.tab)); else importar(cn, Z.tab); return; }
      if ('axFmt' in ds) { b.disabled = true; await bajarFormato(Z.tab); b.disabled = false; return; }
      if ('axQuitar' in ds) { A.confirmar('¿Quitar ' + AUX_N[Z.tab].toLowerCase() + '?', 'Se quita de la auditoría (queda en su historial).', 'Quitar', async () => { delete Z.S.aux[Z.tab]; if (await guardar()) { A.aviso('Quitado.'); dibujar(cn); } }); return; }
    });
    const q = cn.querySelector('[data-ax-q]'); if (q) q.addEventListener('input', e => { Z.q = e.target.value; const pos = e.target.selectionStart; dibujar(cn); const n = cn.querySelector('[data-ax-q]'); if (n) { n.focus({ preventScroll: true }); n.setSelectionRange(pos, pos); } });
  }
  function iniciar(api) { A = api; }
  return { iniciar, pintar, cruce, FORMATOS, _Z: Z };
})();
