window.MonterrosoAudPag = (() => {
  let A = null;
  const Z = { B: new Map(), cargando: new Set(), cols: null, colsBase: undefined, giros: null, fil: 'todos', q: '', redib: null };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const C = () => window.MonterrosoAudCifras;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { if (typeof v === 'number') return isFinite(v) ? v : 0; let t = String(v == null ? '' : v).replace(/[^\d.,()-]/g, ''); const neg = /^\(.*\)$/.test(t) || /^-/.test(t); t = t.replace(/[()-]/g, ''); const c = t.lastIndexOf(','), p = t.lastIndexOf('.'); if (c >= 0 && p >= 0) t = c > p ? t.replace(/\./g, '').replace(',', '.') : t.replace(/,/g, ''); else if (c >= 0) t = /,\d{1,2}$/.test(t) && t.split(',').length === 2 ? t.replace(',', '.') : t.replace(/,/g, ''); else if (p >= 0 && t.split('.').length > 2) t = t.replace(/\./g, ''); const n = parseFloat(t); return isFinite(n) ? (neg ? -n : n) : 0; };
  const nrm = s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const dias = (a, b) => Math.round((new Date(String(b).slice(0, 10) + 'T00:00:00') - new Date(String(a).slice(0, 10) + 'T00:00:00')) / 864e5);
  const masMes = (f, n) => { const d = new Date(f + 'T00:00:00'); d.setMonth(d.getMonth() + n); return d.toISOString().slice(0, 10); };
  const uid = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const ent = n => Number(n || 0).toLocaleString('es-GT');
  const cuenta = (n, a, b) => `${ent(n)} ${n === 1 ? a : b}`;
  const noK = s => { const d = (String(s == null ? '' : s).match(/\d+/g) || []).join('').replace(/^0+/, ''); return d.length > 9 ? d.slice(-9) : d; };
  const yoMail = () => String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
  const TIPO_T = { cheque: 'Cheque', transferencia: 'Transferencia', ach: 'ACH', efectivo: 'Efectivo' };
  const CAMPOS = [['no', 'Número de cheque o referencia', 0], ['m', 'Monto pagado', 1], ['f', 'Fecha del pago', 0], ['benef', 'Beneficiario', 0], ['tipo', 'Tipo de pago (cheque, transferencia, ACH o efectivo)', 0], ['anul', 'Anulado o rechazado', 0], ['nit', 'NIT del proveedor', 0], ['serie', 'Serie de la factura', 0], ['numf', 'Número de factura', 0], ['vf', 'Valor de la factura', 0], ['ff', 'Fecha de la factura', 0]];
  const ADIV = { no: /no\.?\s*(de\s*)?(cheque|cheq|ch|doc|documento|transf|referencia|ref|boleta)|^(cheque|n[uú]mero|no\.?|referencia|ref\.?|documento|correlativo|boleta)$/i, m: /total\s*cheque|monto|valor\s*(del\s*)?(cheque|pago)|importe|total\s*pagado|^total$|^valor(\s*(q\.?|gtq|quetzales|pagado))?$|^monto\s*q\.?$|^pagado$|^cantidad$|^d[eé]bito|^cargo/i, f: /fecha\s*(de\s*)?(cheque|pago|emisi[oó]n|transf|operaci[oó]n)|^fecha$/i, benef: /beneficiario|proveedor|nombre|a\s*favor|p[aá]guese|^recibi[oó]$|^recibe$|recibido\s*por|pagado\s*a|destinatario|acreedor/i, tipo: /^tipo|forma\s*de\s*pago|medio/i, anul: /anulad|estado|status|rechaz/i, nit: /^nit/i, serie: /^serie/i, numf: /no\.?\s*factura|n[uú]mero\s*(de\s*)?factura|^factura$|^dte$|^n[uú]mero$/i, vf: /valor\s*factura|monto\s*factura|total\s*factura|^cantidad$/i, ff: /fecha\s*(de\s*)?factura/i };

  function fISO(v) {
    if (v == null || v === '') return '';
    if (Object.prototype.toString.call(v) === '[object Date]') return isNaN(v) ? '' : new Date(Math.round((v.getTime() - v.getTimezoneOffset() * 6e4) / 864e5) * 864e5).toISOString().slice(0, 10);
    if (typeof v === 'number' && v > 20000 && v < 80000) return new Date(Math.round((v - 25569) * 864e5)).toISOString().slice(0, 10);
    const t = String(v).trim(), m = t.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})/);
    if (m) { const y = m[3].length === 2 ? '20' + m[3] : m[3]; return y + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0'); }
    return (t.match(/^\d{4}-\d{2}-\d{2}/) || [''])[0];
  }
  const puntos = H => CAMPOS.filter(([k]) => H.some(h => ADIV[k].test(String(h).trim()))).length;
  function encabezado(A0) {
    let best = -1, bp = 1; A0.slice(0, 40).forEach((r, i) => { const p = puntos(r); if (p > bp) { bp = p; best = i; } });
    if (best >= 0) return best;
    let bn = 0; A0.slice(0, 30).forEach((r, i) => { const n = r.filter(x => { const t = String(x).trim(); return t && isNaN(+t.replace(/[,Q\s]/g, '')) && Object.prototype.toString.call(x) !== '[object Date]'; }).length; if (n > bn) { bn = n; best = i; } });
    return bn >= 2 ? best : -1;
  }
  function adivina(H) { const ix = {}, us = new Set(); CAMPOS.forEach(([k]) => { const i = H.findIndex((h, j) => !us.has(j) && ADIV[k].test(String(h).trim())); ix[k] = i; if (i >= 0) us.add(i); }); return ix; }
  const firmaDe = H => H.map(h => nrm(h)).join('|');
  const letra = i => String.fromCharCode(65 + (i % 26)) + (i >= 26 ? String(Math.floor(i / 26)) : '');

  async function deExcel(f) {
    if (!window.XLSX) await A.cargarScript('/app/lib/xlsx/xlsx.full.min.js');
    const wb = window.XLSX.read(new Uint8Array(await f.arrayBuffer()), { type: 'array', cellDates: true });
    const hs = wb.SheetNames.filter(n => !/\(2\)/.test(n)).map(n => { const A0 = window.XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: true, defval: '' }), hi = encabezado(A0); return { n, A0, hi, fi: hi < 0 ? '' : firmaDe(A0[hi]), p: hi < 0 ? 0 : puntos(A0[hi]) }; }).filter(h => h.hi >= 0);
    if (!hs.length) return { A: [], hojas: 0 };
    const gr = new Map(); hs.forEach(h => { const g = gr.get(h.fi) || { p: h.p, L: [] }; g.L.push(h); gr.set(h.fi, g); });
    const g = [...gr.values()].sort((a, b) => b.p - a.p || b.L.reduce((s, h) => s + h.A0.length, 0) - a.L.reduce((s, h) => s + h.A0.length, 0))[0];
    const out = [g.L[0].A0[g.L[0].hi]]; g.L.forEach(h => out.push(...h.A0.slice(h.hi + 1)));
    return { A: out, hojas: g.L.length };
  }
  async function pdfjs() { if (!window.pdfjsLib) { await A.cargarScript('/app/lib/pdfjs/pdf.min.js'); window.pdfjsLib.GlobalWorkerOptions.workerSrc = '/app/lib/pdfjs/pdf.worker.min.js'; } return window.pdfjsLib; }
  function deLineas(ls) {
    let hi = -1, bp = 1; ls.slice(0, 80).forEach((l, i) => { const p = puntos(l.it.map(t => t.s)); if (p > bp && l.it.length >= 3) { bp = p; hi = i; } });
    if (hi < 0) return [];
    const H = ls[hi].it.map(t => ({ s: t.s, x: t.x, r: t.r, c: t.c })), fi = H.map(h => nrm(h.s)).join('|'), out = [H.map(h => h.s)];
    ls.slice(hi + 1).forEach(l => {
      if (l.it.map(t => nrm(t.s)).join('|') === fi) return;
      const row = H.map(() => '');
      l.it.forEach(t => { let bi = 0, bd = Infinity; H.forEach((h, i) => { const ov = Math.min(t.r, h.r) - Math.max(t.x, h.x), d = ov > 0 ? -ov : Math.min(Math.abs(t.c - h.c), Math.abs(t.r - h.r), Math.abs(t.x - h.x)); if (d < bd) { bd = d; bi = i; } }); row[bi] = row[bi] ? row[bi] + ' ' + t.s : t.s; });
      out.push(row);
    });
    return out;
  }
  async function dePDF(f) {
    const E = window.MonterrosoEstados; if (!E || !E.lineasPDF) throw new Error('recarga el ERP (F5) para leer PDF');
    const buf = await f.arrayBuffer(); let ls = await E.lineasPDF(await pdfjs(), new Uint8Array(buf.slice(0))), ocr = false;
    if (!ls.length) {
      let r; try { r = await fetch('/api/ocr?cajas=1', { method: 'POST', headers: { 'Content-Type': f.type || 'application/pdf' }, body: buf }); } catch (x) { r = null; }
      if (!r || !r.ok) throw new Error('es un PDF escaneado y el lector de escaneados de la Mac no respondió');
      ls = E.lineasOCR((await r.json()).paginas || []); ocr = true;
    }
    if (!ls.length) throw new Error('no se encontró texto en el PDF');
    return { A: deLineas(ls), ocr };
  }
  async function filas(f) {
    const n = f.name;
    if (/\.(xlsx|xls|ods|xlsb|xlsm)$/i.test(n)) { const r = await deExcel(f); return { A: r.A, hi: r.A.length ? 0 : -1, tipo: 'Excel', hojas: r.hojas }; }
    if (/\.pdf$/i.test(n)) { const r = await dePDF(f); return { A: r.A, hi: r.A.length ? 0 : -1, tipo: r.ocr ? 'PDF escaneado' : 'PDF', ocr: r.ocr }; }
    const A0 = C().csvRows(await f.text()); return { A: A0, hi: encabezado(A0), tipo: 'CSV' };
  }

  function leer(A0, hi, ix, tipoDef, arch) {
    const g = (r, k) => ix[k] >= 0 ? r[ix[k]] : '', out = [], M = new Map(); let prev = null;
    A0.slice(hi + 1).forEach(r => {
      if (!r.some(x => String(x).trim())) return;
      const t = r.map(x => String(x)).join(' '), m = Math.abs(num(g(r, 'm'))), an = ix.anul >= 0 ? /anulad|rechazad|reversad|devuelt/i.test(String(g(r, 'anul'))) : /anulad/i.test(t);
      const ref = String(g(r, 'no')).trim().replace(/\.0+$/, ''), no = noK(ref), nf = String(g(r, 'numf')).trim().replace(/\.0+$/, '');
      if (!no && /^(sub)?total(es)?\b|^suma\b|^gran total/i.test(nrm(r.find(x => String(x).trim()) || ''))) return;
      const nit = String(g(r, 'nit')).replace(/\W/g, '').toUpperCase(), fac = nf ? { nit, serie: String(g(r, 'serie')).trim(), num: nf, m: r2(Math.abs(num(g(r, 'vf')))), f: fISO(g(r, 'ff')) } : null;
      if (!no && !(m > 0) && !an) { if (fac && prev && !prev.facts.some(z => z.num === fac.num && z.serie === fac.serie)) prev.facts.push(fac); return; }
      const tt = nrm(g(r, 'tipo')), tipo = /transf|tif|interbank|banca/.test(tt) ? 'transferencia' : /\bach\b/.test(tt) ? 'ach' : /efect|cash|caja/.test(tt) ? 'efectivo' : /cheq/.test(tt) ? 'cheque' : tipoDef;
      const k = no ? tipo + '|' + no : ''; let p = k ? M.get(k) : null;
      const bf = String(g(r, 'benef')).trim();
      if (!p) { p = { id: uid(), no, ref, f: fISO(g(r, 'f')), m: r2(m), benef: /anulad/i.test(bf) ? '' : bf, tipo, anul: an, arch, nit, facts: [] }; if (k) M.set(k, p); out.push(p); }
      else { if (m > p.m) p.m = r2(m); if (!p.f) p.f = fISO(g(r, 'f')); if (!p.benef && bf && !/anulad/i.test(bf)) p.benef = bf; if (!p.nit && nit) p.nit = nit; if (an) p.anul = true; }
      if (fac && !p.facts.some(z => z.num === fac.num && z.serie === fac.serie)) p.facts.push(fac);
      prev = p;
    });
    return out.filter(p => p.m > 0 || p.anul);
  }

  async function colsLeer() {
    try { const l = (await pedir('leer', { tabla: 'aud_config', cliente_id: 'firma' })).data || [], f = l.find(r => r.clave === 'tes:colsCh'); Z.colsBase = f ? f.actualizado_en : undefined; Z.cols = (f && f.valor && f.valor.lista) || []; } catch (x) { Z.cols = Z.cols || []; }
    return Z.cols;
  }
  async function colsGuardar(g, d) {
    await colsLeer(); const L = Z.cols.filter(x => !(x.g === g && x.firma === d.firma)).concat(Object.assign({ g, por: A.iniciales(), en: new Date().toISOString() }, d));
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_config', fila: { cliente_id: 'firma', clave: 'tes:colsCh', valor: { lista: L } } }, Z.colsBase !== undefined ? { base: Z.colsBase } : {})); Z.colsBase = r.data.actualizado_en; Z.cols = L; return true; } catch (x) { return false; }
  }
  async function giroDe(a) {
    const g = (a && a.sector) || 'otro';
    if (!Z.giros) { try { Z.giros = (await fetch('/app/auditos-datos/ruta.json').then(r => r.json())).GU_SECT || []; } catch (x) { Z.giros = []; } }
    const s = Z.giros.find(x => x[0] === g); return { k: g, t: s ? s[1] : 'Otro' };
  }

  function preguntar(nombre, A0, hi, ix0, tipo0, giro, n0) {
    return new Promise(res => {
      const H = A0[hi], ej = A0.slice(hi + 1).filter(r => r.some(x => String(x).trim())).slice(0, 3), cel = v => esc(Object.prototype.toString.call(v) === '[object Date]' ? fdl(fISO(v)) : String(v == null ? '' : v).trim());
      const op = [['-1', '— No viene en el archivo —'], ...H.map((h, i) => [String(i), letra(i) + ' · ' + (String(h).trim() || '(sin encabezado)')])];
      const sel = (k, l, ob) => { const v = String(ix0[k] == null ? -1 : ix0[k]), adv = v !== '-1'; return `<label class="erp-campo aud-pg-col${adv ? ' adv' : ''}"><span>${esc(l)}${ob ? ' *' : ''}</span><select data-pg-c="${k}">${op.map(([o, t]) => `<option value="${o}" ${o === v ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>${adv ? '<small>Adiviné por el encabezado</small>' : ''}</label>`; };
      const lista = `<ul class="aud-pg-prevm" aria-label="Primeras filas del archivo">${H.map((h, i) => `<li><b>${esc(letra(i) + ' · ' + (String(h).trim() || '(sin encabezado)'))}</b><small>${ej.map(r => cel(r[i]) || '(vacío)').join(' · ')}</small></li>`).join('')}</ul>`;
      const cuerpo = `<div class="erp-hoja-cuerpo aud-app aud-pg-ven"><p class="m-texto-suave">Archivo «${esc(nombre)}». No reconocí el formato: revisa lo que adiviné (marcado en dorado) y corrige lo que haga falta.</p><h4 class="aud-pg-h4">Lo que trae cada columna (primeras filas)</h4>${lista}<h4 class="aud-pg-h4">Qué es cada dato</h4><div class="aud-pg-cols">${CAMPOS.map(([k, l, ob]) => sel(k, l, ob)).join('')}<label class="erp-campo aud-pg-col"><span>Si no dice el tipo, los pagos son</span><select data-pg-c="__tipo">${[['cheque', 'Cheques'], ['transferencia', 'Transferencias'], ['ach', 'ACH'], ['efectivo', 'Efectivo']].map(([o, t]) => `<option value="${o}" ${o === (tipo0 || 'cheque') ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div><label class="erp-ficha-si aud-pg-rec"><input type="checkbox" data-pg-rec checked><span>Recordar estas columnas para los archivos del giro ${esc(giro.t)}</span></label><p class="aud-pg-nota">Los pagos sin número se buscan en el banco por monto y fecha.</p><p class="aud-pg-err" data-pg-err hidden></p></div>`;
      const h = A.abrirHoja('¿Qué trae cada columna?', cuerpo, `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-pg-ok title="Lee el archivo con estas columnas">Subir ${cuenta(n0, 'pago', 'pagos')}</button>`);
      h.classList.add('aud-pg-hoja'); let listo = false;
      const ob = new MutationObserver(() => { if (!h.isConnected) { ob.disconnect(); if (!listo) res(null); } }); ob.observe(document.body, { childList: true });
      const leerIx = () => { const ix = {}; CAMPOS.forEach(([k]) => { ix[k] = +h.querySelector(`[data-pg-c="${k}"]`).value; }); return ix; };
      const contar = () => { const ix = leerIx(), b = h.querySelector('[data-pg-ok]'); if (ix.m < 0) { b.textContent = 'Subir'; return; } b.textContent = 'Subir ' + cuenta(leer(A0, hi, ix, h.querySelector('[data-pg-c="__tipo"]').value, '').length, 'pago', 'pagos'); };
      h.addEventListener('change', e => { const s = e.target.closest('[data-pg-c]'); if (!s) return; const l = s.closest('.aud-pg-col'); if (l) { l.classList.remove('adv'); const sm = l.querySelector('small'); if (sm) sm.remove(); } contar(); });
      contar();
      h.querySelector('[data-pg-ok]').addEventListener('click', () => {
        const ix = leerIx(), er = h.querySelector('[data-pg-err]');
        if (ix.m < 0) { er.hidden = false; er.textContent = 'Elige la columna del monto pagado.'; return; }
        listo = true; res({ ix, tipo: h.querySelector('[data-pg-c="__tipo"]').value, rec: h.querySelector('[data-pg-rec]').checked }); h.remove();
      });
    });
  }

  async function subir(ctx, files) {
    const a = ctx.a, S = ctx.S, P = ase(S), giro = await giroDe(a), cols = await colsLeer(); let n = 0, sin = 0, rep = 0, rec = false; const mal = [], ocr = [], can = [];
    for (const f of Array.from(files)) {
      let R; try { R = await filas(f); } catch (x) { mal.push(`«${f.name}»: ${x.message || x}`); continue; }
      if (!R.A.length || R.hi < 0) { mal.push(`«${f.name}»: no encontré una fila de encabezados`); continue; }
      const H = R.A[R.hi], fi = firmaDe(H), ad = adivina(H), conocido = ad.m >= 0 && ad.no >= 0 && /cheque/i.test(String(H[ad.no])) && ADIV.m.test(String(H[ad.m]));
      const pl = cols.find(x => x.g === giro.k && x.firma === fi) || cols.find(x => x.firma === fi);
      let d = null, origen = '';
      if (pl) { d = { ix: pl.ix, tipo: pl.tipo }; origen = pl.g === giro.k ? 'giro' : 'otro'; }
      else if (conocido) { d = { ix: ad, tipo: 'cheque' }; origen = 'conocido'; }
      else { const tn = /transf/i.test(f.name) ? 'transferencia' : /(^|[^a-z])ach([^a-z]|$)/i.test(f.name) ? 'ach' : /efectivo|caja chica/i.test(f.name) ? 'efectivo' : 'cheque'; d = await preguntar(f.name, R.A, R.hi, ad, tn, giro, leer(R.A, R.hi, ad, tn, '').length); if (!d) { can.push(`«${f.name}»`); continue; } origen = 'mano'; if (d.rec) { await colsGuardar(giro.k, { firma: fi, ix: d.ix, tipo: d.tipo, enc: H.map(h => String(h).trim()) }); rec = true; } }
      const id = uid(), L = leer(R.A, R.hi, d.ix, d.tipo, id), ya = new Map(P.lista.filter(p => p.no).map(p => [p.tipo + '|' + p.no, p])), nuevos = [], reps = [];
      L.forEach(p => { const o = p.no && ya.get(p.tipo + '|' + p.no); if (o) { reps.push({ no: p.no, tipo: p.tipo, m: p.m, mOtro: o.m, otro: o.arch }); return; } nuevos.push(p); });
      if (!L.length) { mal.push(`«${f.name}»: no traía pagos con monto`); continue; }
      P.lista.push(...nuevos); n += nuevos.length; rep += reps.length; const s0 = nuevos.filter(p => !p.no && p.tipo !== 'efectivo').length; sin += s0; if (R.ocr) ocr.push(f.name);
      P.arch.push({ id, nombre: f.name, tipo: R.tipo, hojas: R.hojas || 0, n: nuevos.length, sin: s0, rep: reps, cols: { firma: fi, ix: d.ix, tipo: d.tipo, enc: H.map(h => String(h).trim()), origen, giro: giro.t }, por: A.iniciales(), en: new Date().toISOString() });
    }
    if (n || rep) { if (!(await ctx.guardar())) return; }
    const t = [n ? cuenta(n, 'pago agregado', 'pagos agregados') : 'Ningún pago agregado', sin ? cuenta(sin, 'sin número: se buscan en el banco por monto y fecha', 'sin número: se buscan en el banco por monto y fecha') : '', rep ? cuenta(rep, 'número repetido que ya estaba en otro archivo (no se agregó)', 'números repetidos que ya estaban en otro archivo (no se agregaron)') : '', rec ? `columnas recordadas para el giro ${giro.t}` : '', ocr.length ? `revisa ${ocr.join(', ')}: era escaneado y se leyó con el OCR` : '', mal.length ? 'no se pudo: ' + mal.join('; ') : '', can.length ? `${can.join(', ')} no se ${can.length === 1 ? 'subió' : 'subieron'} porque cerraste la ventana de columnas` : ''].filter(Boolean).join(' · ');
    A.aviso(t + '.', mal.length || ocr.length ? 12000 : 7000); ctx.redib();
  }

  const ase = S => { S.teso = S.teso || {}; const P = S.teso.pagos = S.teso.pagos || {}; P.arch = P.arch || []; P.lista = P.lista || []; P.hl = P.hl || {}; return P; };

  async function cargarB(a, c) {
    if (!c || !A.pagosERP || Z.B.has(a.id) || Z.cargando.has(a.id)) return;
    Z.cargando.add(a.id);
    try { Z.B.set(a.id, await A.pagosERP(c, Number(a.anio))); } catch (x) { Z.B.set(a.id, { error: x.message || String(x) }); }
    Z.cargando.delete(a.id); if (Z.redib) Z.redib();
  }

  function deERP(B) {
    if (!B || B.error) return [];
    const apl = B.apl || [], ap = (k, v) => apl.filter(x => String(x[k] || '') === String(v)), cta = new Map((B.cuentas || []).map(k => [String(k.id), k])), out = [], movCh = new Set();
    (B.docs || []).forEach(d => { if (d.mov_id) movCh.add(String(d.mov_id)); const k = cta.get(String(d.cuenta_id)); out.push({ id: 'e' + d.id, src: 'erp', no: noK(d.numero), ref: String(d.numero || d.referencia || ''), f: String(d.fecha || '').slice(0, 10), m: r2(Math.abs(Number(d.monto) || 0)), benef: d.beneficiario || '', tipo: d.medio === 'transferencia' ? 'transferencia' : 'cheque', anul: d.estado === 'anulado', cta: k ? k.t : '', ctaId: String(d.cuenta_id || ''), cobroE: d.fecha_banco ? { f: String(d.fecha_banco).slice(0, 10), mb: r2(Math.abs(Number(d.monto) || 0)), por: 'erp' } : null, aplD: ap('origen_id', d.id).map(x => String(x.documento_id)) }); });
    (B.movs || []).forEach(m => { if (movCh.has(String(m.id))) return; const L = ap('mov_id', m.id); if (!L.length) return; const k = cta.get(String(m.cuenta_id)); out.push({ id: 'm' + m.id, src: 'erp', no: noK(m.ref), ref: m.ref || '', f: m.f, m: m.m, benef: m.desc || '', tipo: 'transferencia', anul: false, cta: k ? k.t : '', ctaId: String(m.cuenta_id || ''), cobroE: { f: m.f, mb: m.m, por: 'erp' }, movId: String(m.id), aplD: L.map(x => String(x.documento_id)) }); });
    return out;
  }

  function cruzar(L, B, y) {
    const fin = y + '-12-31', movs = (B && !B.error && B.movs) || [], docs = (B && !B.error && B.docs) || [], hayBanco = movs.length > 0 || docs.some(d => d.fecha_banco), usados = new Set(), idx = new Map();
    L.forEach(p => { if (p.movId) usados.add(p.movId); });
    movs.forEach(m => { const ks = new Set([noK(m.ref)].concat((String(m.desc || '').match(/\d{3,}/g) || []).map(noK))); ks.forEach(k => { if (k && k.length >= 3) { const l = idx.get(k) || []; l.push(m); idx.set(k, l); } }); });
    const docNo = new Map(); docs.forEach(d => { const k = noK(d.numero); if (k) docNo.set(k + '|' + r2(Math.abs(Number(d.monto) || 0)), d); });
    const R = new Map();
    L.forEach(p => {
      const o = { cobro: p.cobroE || null };
      if (!p.anul && !o.cobro) {
        const d = p.no && p.src !== 'erp' && docNo.get(p.no + '|' + p.m);
        if (d && d.fecha_banco) o.cobro = { f: String(d.fecha_banco).slice(0, 10), mb: r2(Math.abs(Number(d.monto) || 0)), por: 'erp' };
        if (!o.cobro && p.no && p.no.length >= 3) { const c = (idx.get(p.no) || []).filter(m => !usados.has(String(m.id)) && (!p.f || dias(p.f, m.f) >= -5)).sort((a, b) => Math.abs(a.m - p.m) - Math.abs(b.m - p.m) || String(a.f).localeCompare(String(b.f)))[0]; if (c && Math.abs(c.m - p.m) <= Math.max(1, p.m * 0.5)) { usados.add(String(c.id)); o.cobro = { f: c.f, mb: c.m, por: 'numero' }; } }
        if (!o.cobro && p.m > 0) { const lo = -3, hi = p.tipo === 'cheque' ? 60 : 10, c = movs.filter(m => !usados.has(String(m.id)) && Math.abs(m.m - p.m) < 0.005 && (!p.f || (dias(p.f, m.f) >= lo && dias(p.f, m.f) <= hi))).sort((a, b) => Math.abs(dias(p.f || a.f, a.f)) - Math.abs(dias(p.f || b.f, b.f)))[0]; if (c) { usados.add(String(c.id)); o.cobro = { f: c.f, mb: c.m, por: 'monto' }; } }
      }
      o.e = p.anul ? 'anulado' : p.f && p.f > fin ? 'posterior' : o.cobro && o.cobro.f <= fin ? 'cobrado' : p.tipo === 'efectivo' && !o.cobro ? 'efectivo' : !hayBanco && !o.cobro ? 'sinbanco' : p.tipo === 'cheque' || o.cobro ? 'circ' : 'nob';
      o.dif = o.cobro && Math.abs(o.cobro.mb - p.m) >= 0.01 ? r2(o.cobro.mb - p.m) : 0;
      R.set(p.id, o);
    });
    return { R, hayBanco };
  }

  function facturas(L, B, y, R) {
    const cp = (B && !B.error && B.compras) || [], usados = new Set(), porId = new Map(cp.map(x => [String(x.id), x])), k1 = new Map(), k2 = new Map(), k3 = new Map();
    cp.forEach(x => { const n = noK(x.num); if (x.nit) k1.set(x.nit + '|' + n, x); if (x.serie) k2.set(nrm(x.serie) + '|' + n, x); const l = k3.get(n) || []; l.push(x); k3.set(n, l); });
    const tok = s => new Set(nrm(s).split(/[^a-z0-9]+/).filter(w => w.length >= 4 && !/^(sociedad|anonima|limitada|empresa|comercial|distribuidora|servicios|guatemala)$/.test(w)));
    const parece = (a, b) => { const A1 = tok(a), B1 = tok(b); for (const w of A1) if (B1.has(w)) return true; return false; };
    L.forEach(p => {
      const o = R.get(p.id); o.fx = [];
      if (p.anul) return;
      if (p.aplD && p.aplD.length) { p.aplD.forEach(id => { const x = porId.get(id); if (x) { usados.add(x.id); o.fx.push({ t: x.doc, ok: 1 }); } }); if (o.fx.length) return; }
      if (p.facts && p.facts.length) { p.facts.forEach(fa => { const n = noK(fa.num), x = (fa.nit && k1.get(fa.nit + '|' + n)) || (fa.serie && k2.get(nrm(fa.serie) + '|' + n)) || ((k3.get(n) || []).length === 1 ? k3.get(n)[0] : (k3.get(n) || []).find(z => Math.abs(z.m - fa.m) < 0.01)); if (x) { usados.add(x.id); o.fx.push({ t: x.doc, ok: 1 }); } else o.fx.push({ t: [fa.serie, fa.num].filter(Boolean).join('-'), ok: 0 }); }); return; }
      if (!cp.length) return;
      const ret = t => r2(t / 1.12 * 0.05), c = cp.filter(x => !usados.has(x.id) && (Math.abs(x.m - p.m) < 0.01 || Math.abs(x.m - ret(x.m) - p.m) < 0.05) && (!p.f || (dias(x.f, p.f) >= -5 && dias(x.f, p.f) <= 180)) && ((p.nit && x.nit === p.nit) || parece(p.benef, x.nombre)));
      if (c.length) { const x = c.sort((a, b) => Math.abs(dias(a.f, p.f || a.f)) - Math.abs(dias(b.f, p.f || b.f)))[0]; usados.add(x.id); o.fx.push({ t: x.doc, ok: 1, auto: 1 }); }
    });
    const banc = new Set(); L.forEach(p => { if (p.tipo !== 'efectivo' && !p.anul) (R.get(p.id).fx || []).forEach(z => { if (z.ok) banc.add(z.t); }); });
    return { sinPago: cp.filter(x => !usados.has(x.id)), banc: cp.filter(x => x.m >= 30000 && !banc.has(x.doc)), hay: cp.length > 0 };
  }

  function huecos(L) {
    const g = new Map(); L.filter(p => p.tipo === 'cheque' && p.no && p.no.length <= 8).forEach(p => { const k = p.ctaId || p.arch || ''; const s = g.get(k) || new Set(); s.add(+p.no); g.set(k, s); });
    const out = []; g.forEach(s => { const v = [...s].sort((a, b) => a - b); for (let i = 1; i < v.length; i++) { const d = v[i] - v[i - 1]; if (d > 1 && d <= 50) for (let n = v[i - 1] + 1; n < v[i]; n++) out.push(n); } });
    return out;
  }

  function calcular(ctx) {
    const P = ase(ctx.S), y = Number(ctx.a.anio), B = Z.B.get(ctx.a.id) || null, ini = y + '-01-01', E = deERP(B).filter(p => (p.f >= ini && p.f <= y + '-12-31') || (p.f && p.f < ini && !p.anul && !(p.cobroE && p.cobroE.f < ini))), principal = E.length ? E : P.lista, fin = y + '-12-31';
    const { R, hayBanco } = cruzar(principal, B, y), F = facturas(principal, B, y, R), vivos = principal.filter(p => !p.anul);
    const circ = principal.filter(p => R.get(p.id).e === 'circ'), viejos = circ.filter(p => p.f && p.f < masMes(fin, -6)), difs = principal.filter(p => R.get(p.id).dif), sinFac = F.hay ? vivos.filter(p => !(R.get(p.id).fx || []).some(z => z.ok)) : [], noSat = vivos.filter(p => (R.get(p.id).fx || []).some(z => !z.ok));
    const enL = new Set(E.length ? P.lista.filter(p => p.tipo === 'cheque' && p.no).map(p => +p.no) : []), hue = huecos(principal).filter(n => !enL.has(n)), reps = P.arch.reduce((a, x) => a.concat((x.rep || []).map(r => Object.assign({ arch: x.nombre }, r))), []), efec = vivos.filter(p => p.tipo === 'efectivo' && p.m >= 30000);
    let cmp = null;
    if (E.length && P.lista.length) { const kE = new Map(E.filter(p => p.no).map(p => [p.tipo + '|' + p.no, p])), kL = new Map(P.lista.filter(p => p.no).map(p => [p.tipo + '|' + p.no, p])); cmp = { soloL: P.lista.filter(p => p.no && !p.anul && !kE.has(p.tipo + '|' + p.no)), soloE: E.filter(p => p.no && !p.anul && !kL.has(p.tipo + '|' + p.no)), dif: P.lista.filter(p => p.no && kE.has(p.tipo + '|' + p.no) && Math.abs(kE.get(p.tipo + '|' + p.no).m - p.m) >= 0.01).map(p => ({ p, e: kE.get(p.tipo + '|' + p.no) })) }; }
    const H = [];
    const ncmp = cmp ? cmp.soloL.length + cmp.soloE.length + cmp.dif.length : 0;
    if (hue.length) H.push({ k: 'hue', c: 'Numeración', n: 'av', t: `Faltan ${hue.length === 1 ? 'el cheque' : 'los cheques'} ${lst(hue)}`, d: E.length ? 'No están en el ERP ni en el listado del cliente. Pedir las colillas o la constancia de anulación.' : 'No están en la lista ni en el banco. Pedir al cliente las colillas o la constancia de anulación.', tit: 'Cheques faltantes en la numeración', hal: `En la revisión de la secuencia de cheques emitidos no se encontraron los números ${lst(hue, 60)}.` });
    if (reps.length) H.push({ k: 'rep', c: 'Repetidos', n: 'av', t: `${cuenta(reps.length, 'número viene', 'números vienen')} en dos archivos`, d: reps.slice(0, 6).map(r => `${TIPO_T[r.tipo] || 'Pago'} ${r.no} (${Q(r.m)} en «${r.arch}»${Math.abs(r.m - r.mOtro) >= 0.01 ? ', ' + Q(r.mOtro) + ' en el otro' : ''})`).join(' · ') + (reps.length > 6 ? ` y ${reps.length - 6} más` : '') + '. Se dejó el primero.', tit: 'Pagos con el mismo número en dos listados', hal: 'Los listados de pagos entregados por la entidad tienen números de pago repetidos.' });
    difs.slice(0, 20).forEach(p => { const o = R.get(p.id); H.push({ k: 'dif:' + p.id, c: 'Monto distinto', n: 'mal', t: `${TIPO_T[p.tipo] || 'Pago'} ${p.no || p.ref || 's/n'}${p.benef ? ' · ' + p.benef : ''}: la lista dice ${Q(p.m)} y el banco pagó ${Q(o.cobro.mb)}`, d: `Diferencia de ${Q(Math.abs(o.dif))}, pagada el ${fdl(o.cobro.f)}.`, dif: o.dif, desc: `Pago ${p.no || p.ref || 's/n'} ${p.benef || ''}: banco ${Q(o.cobro.mb)} contra ${Q(p.m)}`.trim() }); });
    if (viejos.length) H.push({ k: 'ant', c: 'Antigüedad', n: 'av', t: `${cuenta(viejos.length, 'cheque', 'cheques')} en circulación con más de 6 meses · ${Q(r2(viejos.reduce((a, p) => a + p.m, 0)))}`, d: `Emitidos antes del ${fdl(masMes(fin, -6))} y sin cobrar al cierre: ${viejos.slice(0, 5).map(p => (p.no || 's/n') + ' (' + fdl(p.f) + ')').join(', ')}${viejos.length > 5 ? ' y ' + (viejos.length - 5) + ' más' : ''}. Evaluar si se reversan contra el pasivo.`, tit: 'Cheques en circulación con más de seis meses', hal: `Al ${fdl(fin)} hay ${viejos.length} cheques en circulación emitidos hace más de seis meses por ${Q(r2(viejos.reduce((a, p) => a + p.m, 0)))}.` });
    if (ncmp) H.push({ k: 'cmp', c: 'Listado contra ERP', n: 'av', t: `El listado del cliente no cuadra con el ERP en ${cuenta(ncmp, 'pago', 'pagos')}`, d: [cmp.soloL.length ? `${cmp.soloL.length} solo en el listado` : '', cmp.soloE.length ? `${cmp.soloE.length} solo en el ERP` : '', cmp.dif.length ? `${cmp.dif.length} con otro monto` : ''].filter(Boolean).join(' · ') + '. El detalle está en «Listado del cliente contra el ERP».', tit: 'Pagos del listado del cliente que no cuadran con el ERP', hal: `Al comparar el listado de pagos entregado por la entidad con los pagos registrados en el sistema, ${ncmp} pagos no coinciden: ${[cmp.soloL.length ? cmp.soloL.length + ' no están registrados' : '', cmp.soloE.length ? cmp.soloE.length + ' no están en el listado' : '', cmp.dif.length ? cmp.dif.length + ' tienen otro monto' : ''].filter(Boolean).join(', ')}.` });
    const nob = principal.filter(p => R.get(p.id).e === 'nob');
    if (nob.length) H.push({ k: 'nob', c: 'Banco', n: 'av', t: `${cuenta(nob.length, 'transferencia o ACH no sale', 'transferencias o ACH no salen')} en el estado de cuenta · ${Q(r2(nob.reduce((a, p) => a + p.m, 0)))}`, d: nob.slice(0, 6).map(p => `${p.no || 's/n'} · ${p.benef || 's/n'} · ${Q(p.m)} · ${fdl(p.f)}`).join(' · ') + (nob.length > 6 ? ` y ${nob.length - 6} más` : '') + '. Pedir la constancia del banco: puede ser de otra cuenta o no haberse hecho.', tit: 'Transferencias del listado que no salen en el banco', hal: `${nob.length} transferencias o pagos ACH del listado por ${Q(r2(nob.reduce((a, p) => a + p.m, 0)))} no aparecen debitados en los estados de cuenta.` });
    if (sinFac.length) H.push({ k: 'sinf', c: 'Sin factura', n: '', t: `${cuenta(sinFac.length, 'pago', 'pagos')} sin factura de compra en la SAT · ${Q(r2(sinFac.reduce((a, p) => a + p.m, 0)))}`, d: 'Pueden ser anticipos, préstamos, planilla o impuestos. Se revisan uno por uno con el filtro «Sin factura».', fil: 'sinf', tit: 'Pagos sin factura de compra', hal: `Se identificaron ${sinFac.length} pagos por ${Q(r2(sinFac.reduce((a, p) => a + p.m, 0)))} sin factura de compra que los respalde.` });
    if (noSat.length) H.push({ k: 'nosat', c: 'Factura', n: 'av', t: `${cuenta(noSat.length, 'pago trae', 'pagos traen')} una factura que no está en la SAT`, d: noSat.slice(0, 6).map(p => (p.no || 's/n') + ': ' + R.get(p.id).fx.filter(z => !z.ok).map(z => z.t).join(', ')).join(' · ') + '.', tit: 'Facturas del listado de pagos que no están en la SAT', hal: 'Algunos pagos refieren facturas que no aparecen en las compras registradas en la SAT.' });
    if (F.banc.length) H.push({ k: 'banc', c: 'Bancarización', n: 'mal', t: `${cuenta(F.banc.length, 'factura', 'facturas')} de Q 30,000 o más sin pago por banco · ${Q(r2(F.banc.reduce((a, x) => a + x.m, 0)))}`, d: F.banc.slice(0, 6).map(x => `${x.doc} · ${x.nombre} · ${Q(x.m)}`).join(' · ') + (F.banc.length > 6 ? ` y ${F.banc.length - 6} más` : '') + '. Ley de Bancarización (Decreto 20-2006): sin pago por el sistema bancario no se acepta el costo ni el crédito fiscal.', tit: 'Pagos de Q 30,000 o más sin pasar por el banco', hal: `${F.banc.length} facturas de compra de Q 30,000 o más no tienen un pago por cheque o transferencia que las respalde.` });
    if (efec.length) H.push({ k: 'efec', c: 'Bancarización', n: 'mal', t: `${cuenta(efec.length, 'pago', 'pagos')} en efectivo de Q 30,000 o más`, d: efec.slice(0, 6).map(p => `${p.benef || 's/n'} · ${Q(p.m)} · ${fdl(p.f)}`).join(' · ') + '.', tit: 'Pagos en efectivo de Q 30,000 o más', hal: `Se hicieron ${efec.length} pagos en efectivo de Q 30,000 o más.` });
    if (F.hay && principal.length && F.sinPago.length) H.push({ k: 'sinp', c: 'Facturas sin pago', n: '', t: `${cuenta(F.sinPago.length, 'factura', 'facturas')} de compra sin pago ${E.length ? 'en el ERP' : 'en la lista'} · ${Q(r2(F.sinPago.reduce((a, x) => a + x.m, 0)))}`, d: 'Pueden pagarse en efectivo, por caja, después del cierre o seguir pendientes: se verifican contra cuentas por pagar.', ver: 'sinp' });
    return { P, E, principal, R, hayBanco, F, circ, viejos, difs, sinFac, H, cmp, B, fin };
  }
  const lst = (v, max) => { const m = max || 12, t = v.slice(0, m); return t.join(', ') + (v.length > m ? ` y ${v.length - m} más` : ''); };

  const kpi = (l, v, s, cls) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b class="${cls || ''}">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  const chip = (t, k) => `<span class="aud-ci-niv ${k || ''}">${esc(t)}</span>`;
  function html(ctx) {
    const P = ase(ctx.S), c = ctx.c, a = ctx.a, ed = ctx.ed && !ctx.lk;
    if (c && A.pagosERP && !Z.B.has(a.id)) cargarB(a, c);
    const B = Z.B.get(a.id), cargando = c && A.pagosERP && !B;
    const X = cargando ? null : calcular(ctx);
    const E = X ? X.E : [];
    const arch = P.arch.map(x => { const o = x.cols || {}, ori = o.origen === 'giro' ? `Formato recordado del giro ${o.giro || ''}` : o.origen === 'otro' ? 'Formato recordado de otro giro' : o.origen === 'conocido' ? 'Formato reconocido («No. cheque»)' : 'Columnas elegidas a mano'; return `<div class="aud-pg-ar"><span><b>${esc(x.nombre)}</b><small>${esc(x.tipo || '')}${x.hojas > 1 ? ' · ' + x.hojas + ' hojas' : ''} · ${esc(ori)} · ${cuenta(x.n, 'pago', 'pagos')}${x.sin ? ' · ' + x.sin + ' sin número' : ''}${(x.rep || []).length ? ' · ' + x.rep.length + ' repetidos' : ''} · ${esc(x.por || '')} el ${esc(fdl(String(x.en || '').slice(0, 10)))}</small></span><span class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-pg-vc="${esc(x.id)}" title="Muestra qué columna del archivo se usó para cada dato">Ver columnas</button>${ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-pg-qa="${esc(x.id)}" title="Quita este archivo y sus pagos de la hoja; pide confirmar">Quitar</button>` : ''}</span></div>`; }).join('');
    const fuente = !c ? '<p class="m-texto-suave">Esta auditoría no está ligada a un cliente del ERP: los pagos salen solo del listado que subas.</p>' : cargando ? A.htmlBarra('Cruzando con el banco y la SAT del ERP') : B && B.error ? `<p class="aud-im-c av">No se pudo leer el banco del ERP: ${esc(B.error)}</p>` : E.length ? `<p class="aud-pg-src">Del ERP (pantalla Cheques): ${cuenta(E.length, 'pago', 'pagos')} con sus facturas, tomados solos.${P.lista.length ? ' El listado del cliente se compara contra el ERP abajo.' : ' Si subes el listado del cliente, se compara contra el ERP.'}</p>` : `<p class="m-texto-suave">El cliente no tiene cheques en el ERP: los pagos salen del listado que subas${X && X.hayBanco ? ' y se cruzan con el banco del ERP' : ''}.</p>`;
    let h = `<section class="aud-card aud-pg"><h3>Cheques y pagos del cliente</h3><p class="m-texto-suave">Sube el listado de cheques, transferencias, ACH o pagos en efectivo como lo entregue el cliente: Excel, CSV o PDF, con cualquier orden de columnas. Cada pago se busca en el estado de cuenta del banco y en las facturas de compra de la SAT.</p>${fuente}${arch ? `<div class="aud-pg-ars">${arch}</div>` : ''}${ed ? `<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-pg-subir title="Elige uno o varios archivos de Excel, CSV o PDF con cheques, transferencias o ACH">Subir listado de pagos</button>${c && B ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-pg-otra title="Vuelve a leer del ERP el banco, los cheques y las compras de la SAT">Volver a cruzar</button>' : ''}</div>` : ''}</section>`;
    if (!X || !X.principal.length) return h;
    const L = X.principal, R = X.R, vivos = L.filter(p => !p.anul), an = L.length - vivos.length, cob = vivos.filter(p => R.get(p.id).e === 'cobrado'), circ = X.circ, s = l => r2(l.reduce((a0, p) => a0 + p.m, 0)), nH = X.H.filter(x => x.n).length;
    h += `<div class="aud-kpis">${kpi(E.length ? 'Pagos en el ERP' : 'Pagos en los listados', ent(vivos.length), Q(s(vivos)) + (an ? ` · ${an} ${an === 1 ? 'anulado' : 'anulados'}` : ''))}${kpi('Cobrados en el banco', X.hayBanco ? ent(cob.length) : '—', X.hayBanco ? Q(s(cob)) : 'Sin estados de cuenta en el ERP', X.hayBanco && cob.length === vivos.length ? 'aud-ce-ok' : '')}${kpi('En circulación al ' + fdl(X.fin), X.hayBanco ? ent(circ.length) : '—', X.hayBanco ? Q(s(circ)) + (X.viejos.length ? ` · ${X.viejos.length} con más de 6 meses` : '') : 'Sin estados de cuenta en el ERP', X.viejos.length ? 'aud-ce-mal' : '')}${kpi('Hallazgos', ent(nH), nH ? 'Abajo el detalle' : 'Sin hallazgos', nH ? 'aud-ce-mal' : 'aud-ce-ok')}</div>`;
    const hl = x => { const ya = P.hl[x.k]; return `<div class="aud-pg-hl"><span>${chip(x.c, x.n === 'mal' ? 'n-bajo' : x.n === 'av' ? 'n-medio' : '')} <b>${esc(x.t)}</b><small>${esc(x.d)}</small></span><span class="aud-acc">${x.dif && ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-pg-dif="${esc(x.k)}" ${ya ? 'disabled' : ''} title="${ya ? 'Ya se anotó en Diferencias de auditoría' : 'Anota la diferencia en Diferencias de auditoría; se completa en la 04'}">${ya ? 'Anotada' : 'Anotar ' + Q(Math.abs(x.dif)) + ' en Diferencias'}</button>` : ''}${x.hal && ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-pg-hal="${esc(x.k)}" ${ya ? 'disabled' : ''} title="${ya ? 'Ya está en Hallazgos de la auditoría' : 'Lleva este punto a Hallazgos de la auditoría para la carta a la gerencia'}">${ya ? 'En hallazgos' : 'Llevar a hallazgos'}</button>` : ''}${x.fil ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-pg-vfil="${x.fil}" title="Filtra la tabla de pagos para ver solo estos">Ver en la tabla</button>` : ''}${x.ver ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-pg-ver="${x.ver}" title="Abre la lista de facturas de compra sin pago">Ver las facturas</button>` : ''}</span></div>`; };
    h += `<section class="aud-card"><h3>Hallazgos de los pagos</h3>${X.H.length ? X.H.map(hl).join('') : '<p class="aud-im-c ok">Sin hallazgos: los pagos cuadran con el banco y la SAT.</p>'}</section>`;
    if (X.cmp) { const K = X.cmp, fila = (p, x) => `<div class="aud-pg-hl"><span><b>${esc((TIPO_T[p.tipo] || 'Pago') + ' ' + (p.no || p.ref || 's/n'))}${p.benef ? ' · ' + esc(p.benef) : ''}</b><small>${esc(fdl(p.f))}${x ? ' · ' + esc(x) : ''}</small></span><span class="n">${Q(p.m)}</span></div>`; h += `<section class="aud-card"><h3>Listado del cliente contra el ERP</h3>${!K.soloL.length && !K.soloE.length && !K.dif.length ? '<p class="aud-im-c ok">El listado del cliente y los cheques del ERP coinciden uno por uno.</p>' : ''}${K.soloL.length ? `<h4 class="aud-pg-h4">En el listado y no en el ERP (${K.soloL.length})</h4>${K.soloL.slice(0, 40).map(p => fila(p)).join('')}` : ''}${K.soloE.length ? `<h4 class="aud-pg-h4">En el ERP y no en el listado (${K.soloE.length})</h4>${K.soloE.slice(0, 40).map(p => fila(p)).join('')}` : ''}${K.dif.length ? `<h4 class="aud-pg-h4">Mismo número, distinto monto (${K.dif.length})</h4>${K.dif.slice(0, 40).map(z => fila(z.p, 'en el ERP ' + Q(z.e.m))).join('')}` : ''}</section>`; }
    const est = p => { const o = R.get(p.id); if (o.e === 'anulado') return chip('Anulado'); if (o.e === 'sinbanco') return chip('Sin estado de cuenta'); if (o.e === 'nob') return chip('No sale en el banco', 'n-bajo'); if (o.e === 'efectivo') return chip('Efectivo'); if (o.e === 'posterior') return chip('Después del cierre'); if (o.dif) return chip('Pagó ' + Q(o.cobro.mb), 'n-bajo'); if (o.e === 'cobrado') return chip((p.tipo === 'cheque' ? 'Cobrado ' : 'Débito ') + fdl(o.cobro.f).slice(0, 5), 'n-alto'); return chip(o.cobro ? 'En circulación · cobrado el ' + fdl(o.cobro.f) : 'En circulación', 'n-medio'); };
    const fac = p => { const o = R.get(p.id); if (p.anul) return '—'; if (!(o.fx || []).length) return X.F.hay ? chip('Sin factura') : '<span class="m-texto-suave">—</span>'; return o.fx.map(z => z.ok ? esc(z.t) + (z.auto ? ' <small>por monto</small>' : '') : chip(z.t + ' no está en la SAT', 'n-medio')).join('<br>'); };
    const filas = L.slice().sort((a0, b) => String(a0.f).localeCompare(String(b.f)) || (+a0.no || 0) - (+b.no || 0)).map(p => { const o = R.get(p.id), e = [o.e, o.dif ? 'dif' : '', X.F.hay && !p.anul && !(o.fx || []).some(z => z.ok) ? 'sinf' : ''].filter(Boolean).join(' '); return `<tr data-pg-e="${e}"><td data-t="Número">${esc(p.no || p.ref || 's/n')}${p.cta ? `<small>${esc(p.cta)}</small>` : ''}</td><td data-t="Fecha">${esc(fdl(p.f)) || '—'}</td><td data-t="Beneficiario">${esc(p.benef || '—')}</td><td data-t="Tipo">${esc(TIPO_T[p.tipo] || 'Pago')}</td><td class="n" data-t="Monto">${Q(p.m)}</td><td data-t="En el banco">${est(p)}</td><td data-t="Factura">${fac(p)}</td></tr>`; });
    const fb = (k, t, tt) => `<button type="button" class="m-btn m-btn-secundario m-btn-sm aud-pg-f" data-pg-fil="${k}" aria-pressed="${Z.fil === k}" title="${tt}">${t}</button>`;
    h += `<section class="aud-card"><h3>Pagos (${ent(L.length)})</h3><div class="aud-es-bus aud-pg-bus">${L.length > 10 ? '<label class="erp-buscar-local"><span class="sr-only">Buscar en los pagos</span><input type="search" data-pg-q placeholder="Número, beneficiario, monto o factura" autocomplete="off"></label>' : ''}<span class="aud-acc">${fb('todos', 'Todos', 'Muestra todos los pagos')}${X.hayBanco ? fb('circ', 'En circulación', 'Muestra solo los que no se habían cobrado en el banco al cierre') : ''}${X.F.hay ? fb('sinf', 'Sin factura', 'Muestra solo los pagos sin factura de compra en la SAT') : ''}${X.difs.length ? fb('dif', 'Monto distinto', 'Muestra solo los que el banco pagó por otro monto') : ''}</span><small data-pg-cnt>${ent(L.length)} de ${ent(L.length)}</small></div><div class="aud-pg-tw"><table class="aud-pg-t"><thead><tr><th>Número</th><th>Fecha</th><th>Beneficiario</th><th>Tipo</th><th class="n">Monto</th><th>En el banco</th><th>Factura</th></tr></thead><tbody>${filas.join('')}</tbody></table></div></section>`;
    Z.ult = { X, a: a.id };
    return h;
  }

  function filtrar(raiz) {
    const q = nrm(Z.q), R = [...raiz.querySelectorAll('.aud-pg-t tbody tr')]; let n = 0;
    R.forEach(r => { const e = (r.dataset.pgE || '').split(' '), okF = Z.fil === 'todos' || e.includes(Z.fil), ok = okF && (!q || nrm(r.textContent).includes(q)); r.hidden = !ok; if (ok) n++; });
    const c = raiz.querySelector('[data-pg-cnt]'); if (c) c.textContent = ent(n) + ' de ' + ent(R.length);
    raiz.querySelectorAll('[data-pg-fil]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.pgFil === Z.fil)));
  }

  function verColumnas(x) {
    const o = x.cols || {}, ix = o.ix || {}, enc = o.enc || [];
    A.abrirHoja('Columnas de «' + x.nombre + '»', `<div class="erp-hoja-cuerpo aud-app aud-pg-ven"><ul class="aud-pg-vcl">${CAMPOS.map(([k, l]) => `<li><span>${esc(l)}</span><b>${ix[k] >= 0 ? esc(letra(ix[k]) + ' · ' + (enc[ix[k]] || '(sin encabezado)')) : '— No viene en el archivo —'}</b></li>`).join('')}<li><span>Si no dice el tipo</span><b>${esc(TIPO_T[o.tipo] || 'Cheque')}</b></li></ul><p class="aud-pg-nota">Para cambiarlas, quita el archivo y súbelo otra vez: el sistema vuelve a preguntar si las columnas no estaban recordadas.</p></div>`, '');
  }
  function verSinPago(X) {
    const L = X.F.sinPago.slice().sort((a, b) => String(a.f).localeCompare(String(b.f)));
    const h = A.abrirHoja(`Facturas de compra sin pago (${L.length})`, `<div class="erp-hoja-cuerpo aud-app aud-pg-ven">${L.length > 10 ? '<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-pg-sq placeholder="Factura, proveedor o monto" autocomplete="off"></label><small data-pg-scnt></small></div>' : ''}<div class="aud-pg-tw"><table class="aud-pg-t"><thead><tr><th>Fecha</th><th>Factura</th><th>Proveedor</th><th class="n">Total</th></tr></thead><tbody>${L.map(x => `<tr><td data-t="Fecha">${esc(fdl(x.f))}</td><td data-t="Factura">${esc(x.doc)}</td><td data-t="Proveedor">${esc(x.nombre)}${x.nit ? `<small>NIT ${esc(x.nit)}</small>` : ''}</td><td class="n" data-t="Total">${Q(x.m)}</td></tr>`).join('')}</tbody></table></div></div>`, '');
    const i = h.querySelector('[data-pg-sq]'); if (i) i.addEventListener('input', () => { const q = nrm(i.value); let n = 0; const T = [...h.querySelectorAll('tbody tr')]; T.forEach(r => { r.hidden = !!q && !nrm(r.textContent).includes(q); if (!r.hidden) n++; }); h.querySelector('[data-pg-scnt]').textContent = q ? n + ' de ' + T.length : ''; });
  }

  function enlazar(raiz, ctx) {
    Z.redib = ctx.redib; const P = ase(ctx.S);
    filtrar(raiz);
    const q = raiz.querySelector('[data-pg-q]'); if (q) { q.value = Z.q; q.addEventListener('input', () => { Z.q = q.value; filtrar(raiz); }); }
    raiz.addEventListener('click', async ev => {
      const b = ev.target.closest('button'); if (!b || !raiz.contains(b)) return; const ds = b.dataset;
      if ('pgSubir' in ds) { const inp = document.createElement('input'); inp.type = 'file'; inp.multiple = true; inp.accept = '.xlsx,.xls,.ods,.xlsm,.csv,.txt,.tsv,.pdf'; inp.onchange = async () => { if (!inp.files.length) return; b.disabled = true; b.textContent = 'Leyendo…'; try { await subir(ctx, inp.files); } catch (x) { A.aviso('No se pudo leer: ' + (x.message || x), 10000); } if (b.isConnected) { b.disabled = false; b.textContent = 'Subir listado de pagos'; } }; inp.click(); return; }
      if ('pgOtra' in ds) { Z.B.delete(ctx.a.id); ctx.redib(); return; }
      if (ds.pgFil) { Z.fil = ds.pgFil; filtrar(raiz); return; }
      if (ds.pgVfil) { Z.fil = ds.pgVfil; filtrar(raiz); const t = raiz.querySelector('.aud-pg-t'); if (t) t.closest('.aud-card').scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
      if (ds.pgVc) { const x = P.arch.find(z => z.id === ds.pgVc); if (x) verColumnas(x); return; }
      if (ds.pgVer === 'sinp') { if (Z.ult && Z.ult.a === ctx.a.id) verSinPago(Z.ult.X); return; }
      if (ds.pgQa) { const x = P.arch.find(z => z.id === ds.pgQa); if (!x) return; A.confirmar('¿Quitar este archivo?', `Se quitan «${esc(x.nombre)}» y sus ${cuenta(x.n, 'pago', 'pagos')} de la hoja de Tesorería. Lo puedes volver a subir.`, 'Quitar', async () => { P.arch = P.arch.filter(z => z.id !== x.id); P.lista = P.lista.filter(p => p.arch !== x.id); if (await ctx.guardar()) { A.aviso('Archivo quitado.'); ctx.redib(); } }); return; }
      if (ds.pgHal || ds.pgDif) { const X = Z.ult && Z.ult.a === ctx.a.id ? Z.ult.X : null, k = ds.pgHal || ds.pgDif, x = X && X.H.find(z => z.k === k); if (!x || P.hl[k]) return;
        if (ds.pgDif) { ctx.S.difs = ctx.S.difs || []; ctx.S.difs.push({ ref: 'A-TES', desc: x.desc, tipo: 'KD', per: 'actual', res: 0, pat: 0, ac: r2(x.dif), anc: 0, pc: 0, pnc: 0 }); P.hl[k] = { e: 'dif', por: A.iniciales(), en: new Date().toISOString() }; if (await ctx.guardar()) { A.aviso('Anotada en Diferencias de auditoría: ' + Q(Math.abs(x.dif)) + '. Se completa en la 04.'); ctx.redib(); } return; }
        const S = ctx.S; S.hallazgos = S.hallazgos || []; const n = S.hallazgos.reduce((m, z) => Math.max(m, Number(z.n) || 0), 0) + 1;
        S.hallazgos.push({ id: 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), n, titulo: x.tit, hallazgo: x.hal, criterio: x.k === 'banc' || x.k === 'efec' ? 'Ley de Bancarización (Decreto 20-2006).' : '', implicacion: '', riesgo: '', recom: '', responsable: '', comentarios: '', prioridad: x.n === 'mal' ? 'Alta' : 'Media', ref: 'A-TES', aprob: '', origen: 'teso-pagos:' + k, autor: yoMail(), creado: new Date().toISOString() });
        P.hl[k] = { e: 'hal', por: A.iniciales(), en: new Date().toISOString() }; if (await ctx.guardar()) { A.aviso('Llevado a Hallazgos de la auditoría (H-' + n + '). Complétalo en la 04.'); ctx.redib(); } return; }
    });
  }

  return { ponerApi: api => { A = api; }, html, enlazar };
})();
