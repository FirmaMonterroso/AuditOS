window.MonterrosoAudAna = (() => {
  let A = null;
  const Z = { fuenteAb: false };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const C = () => window.MonterrosoAudCifras;
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { if (typeof v === 'number') return v; const f = C() && C().numF; const n = f ? f(v) : Number(String(v || '').replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const MARCAS = [['≤', 'Sumado horizontal'], ['^', 'Sumado vertical'], ['Ə', 'Operación verificada'], ['√', 'Cantidad verificada'], ['≈', 'Cheques pendientes de entrega a proveedores'], ['©', 'Cheques pendientes de depósito'], ['┐', 'Vales pendientes de comprobar'], ['±', 'Dato verificado con existencia física'], ['Ï', 'Pendiente de verificar'], ['¥', 'Documento verificado']];
  const FIRMAS = [['elaboro', 'Elaboró'], ['reviso', 'Revisó'], ['autorizo', 'Autorizó']];
  const clase = cod => +String(cod).replace(/\D/g, '').charAt(0) || 0;
  const sg = k => [2, 3, 4, 8].includes(k) ? -1 : 1;
  const firmaDe = (c, k) => { const f = c && c.firmas && c.firmas[k]; if (!f) return null; if (f.nombre) return f; return { nombre: 'Firmado en AuditOS', en: f.f || '', deAuditOS: true }; };
  const cerrada = c => !!firmaDe(c, 'autorizo');
  const ase = S => { S.ana = S.ana || {}; return S.ana; };
  const de = (S, cod) => ase(S)[cod] || null;
  const tot = an => r2((an && an.lineas || []).reduce((s, l) => s + num(l.m), 0));
  const resumen = (S, y) => { const an = de(S, y.cod); if (!an || !an.lineas.length) return null; const t = tot(an); return { n: an.lineas.length, tot: t, dif: r2(y.aud - t), ok: cerrada(an) }; };

  function fuentes(S, y, D) {
    const out = [], k = clase(y.cod), s = sg(k), cod = String(y.cod), L = S.libros || {};
    if (L.erpP && (L.erpP.partidas || []).length) { const n = L.erpP.partidas.reduce((t, p) => t + p.L.filter(l => String(l[0]) === cod).length, 0); if (n) out.push({ k: 'mov', t: `Movimientos de la cuenta en el ERP (${n})`, d: 'Las partidas del año que tocan esta cuenta, con la apertura.' }); }
    else if (L.mayor && (L.mayor.cuentas || []).some(c => String(c.cod) === cod)) out.push({ k: 'may', t: 'Movimientos de la cuenta en el mayor', d: 'El saldo anterior y los movimientos del mayor que se cargó en «Mayor y diario».' });
    const X = S.aux || {};
    Object.entries(X).forEach(([t, x]) => { const R = (x.rows || []).filter(r => String(r.cta || '').replace(/\s.*$/, '').startsWith(cod)); if (R.length) out.push({ k: 'aux:' + t, t: `Auxiliar de ${({ activos: 'activos fijos', prestamos: 'préstamos', relacionadas: 'partes relacionadas' })[t] || t} (${R.length})`, d: 'Los renglones del auxiliar que llevan esta cuenta.' }); });
    if (D && k === 4) out.push({ k: 'ven', t: 'Ventas del año por cliente (facturas del ERP)', d: 'El total facturado a cada cliente, neto de notas de crédito.' });
    if (D && (k === 5 || k === 6 || k === 2)) out.push({ k: 'com', t: 'Compras del año por proveedor (facturas del ERP)', d: 'El total facturado por cada proveedor.' });
    out.push({ k: 'pegar', t: 'Pegar desde Excel', d: 'Documento, concepto y monto, una fila por línea.' }, { k: 'archivo', t: 'Subir Excel, CSV o PDF', d: 'Toma de cada fila el último número como monto.' });
    return out;
  }
  async function traer(S, y, k, a) {
    const cod = String(y.cod), s = sg(clase(y.cod)), out = [];
    if (k === 'mov') { const P = S.libros.erpP; P.partidas.forEach(p => p.L.forEach(l => { if (String(l[0]) !== cod) return; out.push({ f: p.f, doc: 'P' + p.n, c: p.ap ? 'Saldo inicial' : p.c, m: r2(s * (num(l[1]) - num(l[2]))) }); })); return out; }
    if (k === 'may') { const c = S.libros.mayor.cuentas.find(x => String(x.cod) === cod); if (num(c.ant)) out.push({ f: '', doc: '', c: 'Saldo anterior', m: r2(s * num(c.ant)) }); (c.movs || []).forEach(m => out.push({ f: m.f || '', doc: m.p ? 'P' + m.p : '', c: m.d || '', m: r2(s * (num(m.deb) - num(m.hab))) })); return out; }
    if (k.startsWith('aux:')) { const t = k.slice(4), R = (S.aux[t].rows || []).filter(r => String(r.cta || '').replace(/\s.*$/, '').startsWith(cod)), dep = /depreciaci/i.test(y.nom); R.forEach(r => out.push({ f: r.fecha || '', doc: r.cod || r.num || r.nit || '', c: r.desc || r.acr || r.parte || '', m: r2(num(t === 'activos' ? (dep ? r.dep : r.costo) : r.saldo)) })); return out; }
    if (k === 'ven' || k === 'com') { const cl = A.cliDe(a.cliente_id); if (!cl || !A.docsERP) throw new Error('esta auditoría no está ligada a un cliente del ERP'); const L = await A.docsERP(cl, a.anio, k === 'ven' ? 'venta' : 'compra'), g = new Map(); L.forEach(d => { const key = d.nit || d.nombre; const z = g.get(key) || { doc: d.nit, c: d.nombre, m: 0, n: 0 }; z.m += d.m; z.n++; g.set(key, z); }); return [...g.values()].map(z => ({ f: '', doc: z.doc === 'CF' ? '' : z.doc, c: `${z.c} (${z.n} ${z.n === 1 ? 'factura' : 'facturas'})`, m: r2(z.m) })).sort((x, y2) => y2.m - x.m); }
    return out;
  }
  const deFilas = R => R.map(r => (Array.isArray(r) ? r : []).map(x => x == null ? '' : String(x).trim())).map(r => { let i = r.length - 1; while (i >= 0 && !(C() && C().esMonto ? C().esMonto(r[i]) : /^-?[\d,]+(\.\d+)?$/.test(r[i]))) i--; if (i < 0) return null; const tx = r.slice(0, i).filter(Boolean); return { f: '', doc: tx.length > 1 ? tx[0] : '', c: tx.length > 1 ? tx.slice(1).join(' ') : (tx[0] || ''), m: r2(num(r[i])) }; }).filter(x => x && x.m);

  function dibujar(cn, X) {
    const H = window.MonterrosoAudHoja; if (H && H.abierta(X)) { H.dibujar(cn, X); return; }
    const S = X.S, y = X.y, an = de(S, y.cod), ed = X.ed, lk = cerrada(an), dis = !ed || lk ? 'disabled' : '', yo = String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase(), F = fuentes(S, y, !!A.docsERP);
    const t = tot(an), dif = r2(y.aud - t);
    const fuenteH = `<details class="aud-card aud-mas" ${!an || !an.lineas.length || Z.fuenteAb ? 'open' : ''}><summary><b>${an && an.lineas.length ? 'Cambiar el detalle' : 'De dónde sale el detalle'}</b><small>${an && an.fuente ? 'Ahora: ' + esc(an.fuente) : 'Escoge una fuente'}</small></summary><div class="aud-ci-ars">${F.map(f => `<div class="aud-ci-ar"><div class="aud-ci-arn"><b>${esc(f.t)}</b><small>${esc(f.d)}</small></div><div class="aud-ci-are"></div>${dis ? '' : `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-an-f="${esc(f.k)}">Usar</button>`}</div>`).join('')}</div><div data-an-pega hidden><label class="erp-campo"><span>Pega aquí (documento, concepto y monto)</span><textarea rows="5" data-an-txt placeholder="FAC-001&#9;Cliente uno&#9;1,250.00"></textarea></label><div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-an-leer>Leer lo pegado</button></div></div></details>`;
    const filas = an && an.lineas.length ? an.lineas.map((l, i) => `<div class="aud-an-l"><div class="aud-an-ln"><b>${esc(l.c || '—')}</b><small>${[fdl(l.f), l.doc].filter(Boolean).map(esc).join(' · ')}</small>${window.MonterrosoAudTes ? window.MonterrosoAudTes.chip(l) : ''}</div><span class="n">${Q(l.m)}</span><label class="erp-campo"><span class="sr-only">Marca</span><select data-an-m="${i}" ${dis}><option value="">Marca</option>${MARCAS.map(m => `<option value="${esc(m[0])}" ${l.marca === m[0] ? 'selected' : ''}>${esc(m[0] + ' ' + m[1])}</option>`).join('')}</select></label><label class="erp-campo"><span class="sr-only">Referencia</span><input data-an-r="${i}" value="${esc(l.ref || '')}" placeholder="Ref. P/T" ${dis}></label><label class="erp-campo aud-an-nota"><span class="sr-only">Comentario</span><input data-an-n="${i}" value="${esc(l.nota || '')}" placeholder="Comentario" ${dis}></label></div>`).join('') : '';
    const firmas = an ? FIRMAS.map(([f, tt]) => { const z = firmaDe(an, f); return `<div class="aud-mt-fi"><span class="aud-eti">${tt}</span>${z ? `<b>${esc(z.nombre)}</b><small>${esc(fdl(String(z.en).slice(0, 10)))}</small>${ed && !z.deAuditOS && z.email === yo && (f === 'autorizo' || !lk) ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-an-quitar="${f}">Quitar mi firma</button>` : ''}` : ed && !lk ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-an-firmar="${f}">Firmar</button>` : '<small>Sin firmar</small>'}</div>`; }).join('') : '';
    cn.innerHTML = A.encabezado('AuditOS', 'Analítica ' + y.cod) + `<div class="aud-app aud-an">
      <section class="aud-card"><div class="aud-cn-cab"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-an-volver>‹ Sumaria ${esc(y.letra)}</button>${an && an.lineas.length ? `<span class="aud-ci-niv ${Math.abs(dif) < 0.01 ? 'n-alto' : 'n-bajo'}">${Math.abs(dif) < 0.01 ? 'Cuadra con la cuenta' : 'Diferencia ' + Q(dif)}</span>` : ''}${H && H.difSubs(S, y.cod) ? `<span class="aud-ci-niv n-bajo" title="Suma de las diferencias de sus subanalíticas y hojas">Subanalíticas ${Q(H.difSubs(S, y.cod))}</span>` : ''}</div><h3 class="aud-ci-h">Analítica · ${esc(y.cod)} ${esc(y.nom)}</h3>
        <div class="aud-kpis"><div class="aud-card aud-kpi"><span class="aud-eti">Saldo según auditoría</span><b>${Q(y.aud)}</b><small>Contabilidad ${Q(y.conta)}</small></div><div class="aud-card aud-kpi"><span class="aud-eti">Total del detalle</span><b>${Q(t)}</b><small>${an ? an.lineas.length + ' líneas' : 'Sin detalle todavía'}</small></div><div class="aud-card aud-kpi"><span class="aud-eti">Diferencia</span><b class="${Math.abs(dif) < 0.01 ? 'aud-ce-ok' : 'aud-ce-mal'}">${Q(dif)}</b><small>${lk ? 'Autorizada: queda cerrada' : 'Saldo menos el detalle'}</small></div></div>
        ${an && an.lineas.length && !dis ? `<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-an-mue>Muestrear este detalle</button>${an.lineas.length > 1 ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-an-todo>Marcar todo «¥ Documento verificado»</button>' : ''}</div>` : ''}</section>
      ${fuenteH}
      ${filas ? `<section class="aud-card"><h3>Detalle</h3>${an.lineas.length > 12 ? '<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar en el detalle</span><input type="search" data-an-q placeholder="Concepto o documento" value=""></label><small data-an-cnt></small></div>' : ''}<div class="aud-an-ls">${filas}</div></section>` : ''}
      ${H ? H.htmlSubs(X) : ''}
      ${an ? `<section class="aud-card"><div class="aud-cn-meta"><label class="erp-campo aud-cn-ancho"><span>Observaciones</span><textarea rows="3" data-an-c="obs" ${dis}>${esc(an.obs || '')}</textarea></label><label class="erp-campo aud-cn-ancho"><span>Conclusión</span><textarea rows="3" data-an-c="conclusion" ${dis} placeholder="¿El detalle respalda el saldo? ¿Qué se aclaró?">${esc(an.conclusion || '')}</textarea></label></div></section>
      <section class="aud-card"><h3>Firmas</h3><div class="aud-mt-fs">${firmas}</div>${lk && window.MonterrosoAuditos.jefe() ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-an-reabrir>Reabrir (quita la autorización)</button></div>' : ''}</section>` : ''}</div>`;
    enlazar(cn, X);
    if (H) H.enlazarSubs(cn, X);
  }
  function enlazar(cn, X) {
    const S = X.S, y = X.y, raiz = cn.querySelector('.aud-an'), an = () => de(S, y.cod), redib = () => X.redibujar();
    const poner = async (L, fuente) => { if (!L.length) { A.aviso('No salió ningún renglón con monto.'); return; } const v = an(); const firmado = v && Object.keys(v.firmas || {}).length; const go = async () => { ase(S)[y.cod] = Object.assign({ firmas: {}, obs: '', conclusion: '' }, v || {}, { fuente, en: A.hoyISO(), por: A.iniciales(), lineas: L.map((l, i) => Object.assign({ id: 'an' + Date.now().toString(36) + i, marca: '', ref: '', nota: '' }, l)) }); Z.fuenteAb = false; if (await X.guardar()) { A.aviso(`Detalle de ${y.cod}: ${L.length} ${L.length === 1 ? 'línea' : 'líneas'}.`); redib(); } }; if (v && v.lineas && v.lineas.length) A.confirmar('¿Cambiar el detalle?', `Se reemplazan las ${v.lineas.length} líneas de ahora con sus marcas y comentarios${firmado ? ' y se quitan las firmas' : ''}. Queda en el historial.`, 'Cambiar', () => { if (v) v.firmas = {}; go(); }); else go(); };
    raiz.addEventListener('input', e => { const t = e.target, d = t.dataset, v = an();
      if (d.anQ !== undefined) { const q = t.value.trim().toLowerCase(); let n = 0; cn.querySelectorAll('.aud-an-l').forEach(r => { const ok = !q || r.textContent.toLowerCase().includes(q); r.hidden = !ok; if (ok) n++; }); const c = cn.querySelector('[data-an-cnt]'); if (c) c.textContent = q ? `${n} ${n === 1 ? 'línea' : 'líneas'}` : ''; return; }
      if (!v) return; if (d.anR !== undefined) v.lineas[+d.anR].ref = t.value; else if (d.anN !== undefined) v.lineas[+d.anN].nota = t.value; else if (d.anC) v[d.anC] = t.value; else return; X.despues(); });
    raiz.addEventListener('change', e => { const t = e.target, d = t.dataset, v = an(); if (v && d.anM !== undefined) { v.lineas[+d.anM].marca = t.value; X.despues(); } });
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; const ds = b.dataset;
      if ('anVolver' in ds) { X.volver(); return; }
      if (ds.anF) { const k = ds.anF;
        if (k === 'pegar') { const p = cn.querySelector('[data-an-pega]'); p.hidden = false; p.querySelector('textarea').focus({ preventScroll: true }); return; }
        if (k === 'archivo') { const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.xlsx,.xls,.ods,.csv,.txt,.tsv,.pdf'; inp.onchange = async () => { const f = inp.files[0]; if (!f) return; try { await poner(deFilas(await C().leerTablaArchivo(f)), 'Archivo · ' + f.name); } catch (er) { A.aviso('No se pudo leer el archivo: ' + (er.message || er), 9000); } }; inp.click(); return; }
        b.disabled = true; try { const nom = (fuentes(S, y, true).find(f => f.k === k) || {}).t || k; await poner(await traer(S, y, k, X.a), nom.replace(/\s*\(\d+\)$/, '')); } catch (er) { A.aviso('No se pudo traer el detalle: ' + (er.message || er), 9000); } if (b.isConnected) b.disabled = false; return; }
      if ('anLeer' in ds) { const txt = cn.querySelector('[data-an-txt]').value; await poner(deFilas(txt.split(/\r?\n/).map(l => l.split('\t'))), 'Pegado'); return; }
      if ('anTodo' in ds) { const v = an(); v.lineas.forEach(l => { if (!l.marca) l.marca = '¥'; }); if (await X.guardar()) redib(); return; }
      if ('anMue' in ds) { const v = an(); if (window.MonterrosoAudMue) window.MonterrosoAudMue.desdeAnalitica(X.a, S, y, v.lineas.map(l => ({ d: l.doc || '', t: l.c || '', m: l.m }))); return; }
      const v = an(); if (!v) return;
      if (ds.anFirmar) { const f = ds.anFirmar, go = async () => { v.firmas = v.firmas || {}; v.firmas[f] = { nombre: (A.S.yo && A.S.yo.usuario) || A.iniciales(), email: String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase(), en: new Date().toISOString() }; if (await X.guardar()) { A.aviso(f === 'autorizo' ? 'Autorizada: queda cerrada.' : 'Firmado.'); redib(); } };
        if (f === 'autorizo') { const d = r2(y.aud - tot(v)); A.confirmar('¿Autorizar la analítica?', `Queda cerrada hasta que Administración la reabra.${Math.abs(d) >= 0.01 ? ' El detalle no cuadra con la cuenta por ' + esc(Q(d)) + '.' : ''}`, 'Autorizar', go); } else go(); return; }
      if (ds.anQuitar) { delete v.firmas[ds.anQuitar]; if (await X.guardar()) redib(); return; }
      if ('anReabrir' in ds) { A.confirmar('¿Reabrir la analítica?', 'Se quita la firma de autorización. Queda en el historial.', 'Reabrir', async () => { delete v.firmas.autorizo; if (await X.guardar()) redib(); }); }
    });
  }
  function htmlPapel(a, S, y) {
    const an = de(S, y.cod), t = tot(an), fir = FIRMAS.map(([f, tt]) => { const z = firmaDe(an, f); return `<div><small>${tt}</small><b>${z ? esc(z.nombre) : '&nbsp;'}</b><small>${z ? esc(fdl(String(z.en).slice(0, 10))) : ''}</small></div>`; }).join('');
    return `<h2>Analítica ${esc(y.cod)} · ${esc(y.nom)}</h2><p>Fuente: ${esc(an.fuente || '—')} · Saldo según auditoría ${Q(y.aud)} · Total del detalle ${Q(t)} · Diferencia ${Q(r2(y.aud - t))}</p>${(an.lineas || []).length ? `<table><thead><tr><th style="width:60px">Fecha</th><th style="width:70px">Documento</th><th>Concepto</th><th class="n" style="width:86px">Monto</th><th style="width:30px">Marca</th><th style="width:56px">Ref.</th></tr></thead><tbody>${an.lineas.map(l => `<tr><td>${esc(fdl(l.f))}</td><td>${esc(l.doc || '')}</td><td>${esc(l.c || '')}${l.nota ? '<br><small>' + esc(l.nota) + '</small>' : ''}</td><td class="n">${Q(l.m)}</td><td>${esc(l.marca || '')}</td><td>${esc(l.ref || '')}</td></tr>`).join('')}</tbody></table>` : ''}<p>${esc(an.conclusion || '')}</p>${window.MonterrosoAudHoja ? window.MonterrosoAudHoja.htmlPapelSubs(S, y) : ''}<div class="aud-mt-dfi aud-cn-dfi">${fir}</div>`;
  }
  function iniciar(api) { A = api; }
  return { iniciar, dibujar, resumen, de, htmlPapel, _Z: Z };
})();
