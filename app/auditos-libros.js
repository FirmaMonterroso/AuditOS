window.MonterrosoAudLibros = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, erp: null, tab: 'mayor', q: '', solo: false, f: 'todas', ab: null, n: 300 };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const E = () => window.MonterrosoAudEnc;
  const C = () => window.MonterrosoAudCifras;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(f || ''); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const nrmF = s => C().nrmF(s), numF = v => C().numF(v), esMonto = s => C().esMonto(s);
  const RE_CIERRE = /cierre|utilidad del (presente )?ejercicio|p[eé]rdida del (presente )?ejercicio|liquidaci[oó]n de (las )?(cuentas|resultados)/i;
  const MESES_N = { enero: 1, febrero: 2, marzo: 3, abril: 4, mayo: 5, junio: 6, julio: 7, agosto: 8, septiembre: 9, setiembre: 9, octubre: 10, noviembre: 11, diciembre: 12, ene: 1, feb: 2, mar: 3, abr: 4, may: 5, jun: 6, jul: 7, ago: 8, sep: 9, set: 9, oct: 10, nov: 11, dic: 12 };
  function fechaEs(d, m, y) { const mm = MESES_N[nrmF(m)]; return mm ? y + '-' + String(mm).padStart(2, '0') + '-' + String(d).padStart(2, '0') : ''; }
  const esCierre = p => RE_CIERRE.test(p.c || ''), esAjuste = p => /ajuste|reclasific|correcci|provisi|depreciaci/i.test(p.c || ''), finMes = f => { if (!f) return false; const d = new Date(f + 'T12:00:00'), n = new Date(d); n.setDate(d.getDate() + 1); return n.getMonth() !== d.getMonth(); };

  function mayorParse(L) {
    const Cc = []; let cur = null, hdr = null;
    for (const l of L) { const t = l.t, txt = t.map(x => x.s).join(' '), nt = nrmF(txt), hd = t.filter(x => /^(debe|haber|saldo)$/.test(nrmF(x.s)));
      if (hd.length === 3) { hdr = { deb: hd[0].r, hab: hd[1].r, sal: hd[2].r }; const c = t.find(x => /^\d{3,}$/.test(x.s) && x.x < hd[0].x); if (c && (!cur || cur.cod !== c.s)) { cur = { cod: c.s, nom: t.filter(x => x.x > c.x && x.x < hd[0].x).map(x => x.s).join(' '), ant: 0, movs: [], deb: 0, hab: 0 }; Cc.push(cur); } continue; }
      if (!cur || !hdr) continue;
      if (/^saldo anterior/.test(nt)) { const a = t.filter(x => esMonto(x.s)).pop(); if (a) cur.ant = numF(a.s); continue; }
      if (/^suma total/.test(nt)) { const a = t.filter(x => esMonto(x.s)); if (a.length >= 2) { cur.tdeb = numF(a[0].s); cur.thab = numF(a[1].s); } continue; }
      const f = t.find(x => /^\d{1,2}-[a-zA-Z]{3,}-\d{4}$/.test(x.s)); if (!f) continue; const fp = f.s.split('-'), pn = t.find(x => x.x < f.x && /^\d+$/.test(x.s));
      const m = { p: pn ? +pn.s : null, f: fechaEs(fp[0], fp[1], fp[2]), d: t.filter(x => x.x > f.x && !esMonto(x.s)).map(x => x.s).join(' '), deb: 0, hab: 0, sal: null };
      t.filter(x => esMonto(x.s) && x.x > f.x).forEach(a => { const k = ['deb', 'hab', 'sal'].reduce((b, k) => Math.abs(hdr[k] - a.r) < Math.abs(hdr[b] - a.r) ? k : b, 'deb'); if (k === 'sal') m.sal = numF(a.s); else m[k] = numF(a.s); });
      cur.movs.push(m); cur.deb = r2(cur.deb + m.deb); cur.hab = r2(cur.hab + m.hab); }
    Cc.forEach(c => { const nc = c.movs.filter(m => !RE_CIERRE.test(m.d)), u = nc[nc.length - 1]; c.fin = u && u.sal !== null ? u.sal : c.ant; c.cierre = c.movs.length > nc.length; });
    return Cc;
  }
  function diarioParse(L) {
    const P = []; let cur = null, hdr = null, pp = 0, enc = true;
    for (const l of L) { if (l.p !== pp) { pp = l.p; enc = true; } const t = l.t, txt = t.map(x => x.s).join(' '), nt = nrmF(txt), hd = t.filter(x => /^(debe|haber)$/.test(nrmF(x.s)));
      if (hd.length === 2) { hdr = { deb: hd[0].r, hab: hd[1].r }; enc = false; continue; } if (enc || !hdr) continue;
      const mp = txt.match(/PARTIDA\s*No\.?\s*(\d+)/i); if (mp) { const fm = txt.match(/(\d{1,2})\s+DE\s+([A-Za-zÁÉÍÓÚáéíóú]+)\s+DE\s+(\d{4})/i); cur = { n: +mp[1], f: fm ? fechaEs(fm[1], fm[2], fm[3]) : '', c: '', L: [], deb: 0, hab: 0, tdeb: null, thab: null }; P.push(cur); continue; }
      if (!cur || /^(vienen|van)\b/.test(nt)) continue;
      const am = t.filter(x => esMonto(x.s)), tx = t.filter(x => !esMonto(x.s)), lado = a => Math.abs(hdr.deb - a.r) <= Math.abs(hdr.hab - a.r) ? 'deb' : 'hab';
      if (tx.length && /^\d{3,}$/.test(tx[0].s) && am.length) { const ln = { cod: tx[0].s, nom: tx.slice(1).map(x => x.s).join(' '), deb: 0, hab: 0 }; am.forEach(a => { ln[lado(a)] = numF(a.s); }); cur.L.push(ln); cur.deb = r2(cur.deb + ln.deb); cur.hab = r2(cur.hab + ln.hab); continue; }
      if (!tx.length && am.length >= 2) { cur.tdeb = numF(am[0].s); cur.thab = numF(am[1].s); continue; }
      if (tx.length && !am.length) cur.c = (cur.c ? cur.c + ' ' : '') + txt; }
    return P;
  }

  const lib = () => { Z.S.libros = Z.S.libros || { muestra: {} }; Z.S.libros.muestra = Z.S.libros.muestra || {}; return Z.S.libros; };
  function diario() {
    const B = lib();
    if (B.erpP) { const nom = B.erpP.nombres || {}; return B.erpP.partidas.map(p => { const L = p.L.map(([cod, d, h]) => ({ cod, nom: nom[cod] || '', deb: d, hab: h })); return { n: p.n, f: p.f, c: p.c, ap: !!p.ap, L, deb: r2(L.reduce((s, x) => s + x.deb, 0)), hab: r2(L.reduce((s, x) => s + x.hab, 0)), tdeb: null }; }); }
    return (B.diario && B.diario.partidas) || null;
  }
  function mayor() {
    const B = lib();
    if (B.erpP) {
      const P = diario(), m = new Map(), nom = B.erpP.nombres || {};
      P.forEach(p => p.L.forEach(l => { const c = m.get(l.cod) || { cod: l.cod, nom: nom[l.cod] || l.nom || '', ant: 0, movs: [], deb: 0, hab: 0 }; if (p.ap) c.ant = r2(c.ant + l.deb - l.hab); else { c.movs.push({ p: p.n, f: p.f, d: p.c, deb: l.deb, hab: l.hab, sal: null }); c.deb = r2(c.deb + l.deb); c.hab = r2(c.hab + l.hab); } m.set(l.cod, c); }));
      return [...m.values()].sort((a, b) => a.cod.localeCompare(b.cod, 'es', { numeric: true })).map(c => { let s = c.ant; c.movs.forEach(x => { s = r2(s + x.deb - x.hab); x.sal = s; }); const nc = c.movs.filter(x => !RE_CIERRE.test(x.d || '')), u = nc[nc.length - 1]; c.fin = u ? u.sal : c.ant; c.cierre = c.movs.length > nc.length; return c; });
    }
    return (B.mayor && B.mayor.cuentas) || null;
  }
  function cruce(M) {
    const Bz = Z.S.balanza ? new Map(Z.S.balanza.rows.map(x => [String(x.cod), x])) : null;
    return M.map(c => { const mov = r2(c.ant + c.deb - c.hab), movA = r2(c.ant - c.deb + c.hab), aritm = Math.abs(Math.abs(c.fin) - Math.abs(mov)) < 0.05 || Math.abs(Math.abs(c.fin) - Math.abs(movA)) < 0.05 || c.cierre;
      const b = Bz && Bz.get(String(c.cod)), bal = b ? Math.abs(b.sal) : null, fin = Math.abs(c.fin); return { c, fin: c.fin, bal, dB: bal === null ? null : r2(fin - bal), aritm }; });
  }
  function analisis(P) {
    const desc = P.filter(p => Math.abs(p.deb - p.hab) >= 0.01 || (p.tdeb !== null && Math.abs(p.tdeb - p.deb) >= 0.01));
    const tot = r2(P.reduce((s, p) => s + p.deb, 0)), totH = r2(P.reduce((s, p) => s + p.hab, 0)), top = P.slice().sort((a, b) => b.deb - a.deb).slice(0, 10).map(p => p.n);
    return { n: P.length, desc, tot, totH, aj: P.filter(esAjuste), ci: P.filter(esCierre), fm: P.filter(p => finMes(p.f)), top, lineas: P.reduce((s, p) => s + p.L.length, 0) };
  }
  async function elegirMuestra(cn, n) {
    const P = diario(); if (!P) return; const An = analisis(P), sel = new Set([...An.aj, ...An.ci, ...An.desc].map(p => p.n)); An.top.forEach(x => sel.add(x));
    const resto = P.filter(p => !sel.has(p.n)); for (let i = resto.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [resto[i], resto[j]] = [resto[j], resto[i]]; }
    resto.slice(0, Math.max(0, n - sel.size)).forEach(p => sel.add(p.n));
    lib().muestra = {}; sel.forEach(x => { lib().muestra[x] = true; });
    if (await guardar()) { A.aviso(sel.size + ' partidas en la muestra (ajustes, cierre, descuadradas, las 10 más grandes y al azar).', 7000); Z.f = 'muestra'; dibujar(cn); }
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} };
    Z.erp = null; const c = A.cliDe(a.cliente_id); if (c && A.partidasERP) { try { Z.erp = await A.partidasERP(c, a.anio); } catch (x) { Z.erp = null; } }
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  async function traerERP(cn) {
    if (!Z.erp || !Z.erp.n) { A.aviso(`El ERP no tiene partidas de ${Z.a.anio} de este cliente.`); return; }
    const B = lib(); B.erpP = { partidas: Z.erp.partidas, nombres: Z.erp.nombres, hash: Z.erp.hash, hasta: Z.erp.hasta, en: A.hoyISO(), por: A.iniciales() }; B.mayor = null; B.diario = null;
    if (await guardar()) { A.aviso(`Mayor y diario de ${Z.a.anio} traídos del ERP (${Z.erp.n} partidas). Quedan fijos en la auditoría.`, 8000); dibujar(cn); }
  }
  function subirPDF(cn, k) {
    const i = document.createElement('input'); i.type = 'file'; i.accept = '.pdf';
    i.onchange = async () => { const f = i.files[0]; if (!f) return; try {
      const L = await C().pdfLineasDoc(await f.arrayBuffer()), B = lib();
      if (k === 'mayor') { const Cc = mayorParse(L); if (!Cc.length) { A.aviso('No encontré cuentas del libro mayor (encabezado con Debe, Haber y Saldo).', 8000); return; } B.mayor = { nombre: f.name, ts: Date.now(), en: A.hoyISO(), cuentas: Cc }; }
      else { const P = diarioParse(L); if (!P.length) { A.aviso('No encontré partidas del libro diario («PARTIDA No.» con Debe y Haber).', 8000); return; } B.diario = { nombre: f.name, ts: Date.now(), en: A.hoyISO(), partidas: P }; }
      if (B.erpP) { B.erpP = null; }
      if (await guardar()) { A.aviso(k === 'mayor' ? `${B.mayor.cuentas.length} cuentas del mayor cargadas.` : `${B.diario.partidas.length} partidas del diario cargadas.`); dibujar(cn); }
    } catch (e) { A.aviso('No se pudo leer el PDF: ' + (e.message || e), 9000); } };
    i.click();
  }

  async function pintar(cn) {
    const T = 'Mayor y diario';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">02.2</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre «Mis auditorías» para escoger la auditoría que vas a trabajar">Ir a Mis auditorías</button></div></section></div>`; return; }
    Z.ab = null; Z.n = 300; dibujar(cn);
  }
  const fila = (cols, extra) => `<span class="aud-lb-f ${extra || ''}">${cols.map(([v, cls, lab]) => `<span class="${cls || ''}">${lab ? `<small>${esc(lab)}</small>` : ''}${v}</span>`).join('')}</span>`;
  function dibujar(cn) {
    const a = Z.a, B = lib(), ed = E().puedeEditar(a), hayERP = !!(Z.erp && Z.erp.n), deERP = !!B.erpP, cambio = deERP && hayERP && Z.erp.hash !== B.erpP.hash;
    const M = mayor(), P = diario(), T = Z.tab;
    const principal = hayERP && !deERP ? '<button type="button" class="aud-btn aud-oro" data-lb-erp title="Trae el mayor y el diario de la contabilidad del ERP; quedan fijos en la auditoría">Traer del ERP</button>' : cambio ? '<button type="button" class="aud-btn aud-oro" data-lb-erp title="Trae otra vez el mayor y el diario del ERP; reemplaza los anteriores y la muestra se conserva">Volver a traer del ERP</button>' : !hayERP && !(T === 'mayor' ? M : P) ? `<button type="button" class="aud-btn aud-oro" data-lb-pdf="${T}" title="${T === 'mayor' ? 'Escoge el PDF del libro mayor que sale del sistema contable' : 'Escoge el PDF del libro diario que sale del sistema contable'}">${T === 'mayor' ? 'Subir libro mayor (PDF)' : 'Subir libro diario (PDF)'}</button>` : '';
    const origen = deERP ? `Contabilidad del ERP · foto del ${fdl(B.erpP.en)} · ${B.erpP.partidas.length} partidas` : [B.mayor && `Mayor: ${esc(B.mayor.nombre)}`, B.diario && `Diario: ${esc(B.diario.nombre)}`].filter(Boolean).join(' · ') || (hayERP ? `El cliente lleva su contabilidad en el ERP (${Z.erp.n} partidas de ${esc(a.anio)}).` : 'Sube el PDF que sale del sistema contable (StarConta u otro con columnas Debe y Haber).');
    let cuerpo = '';
    if (T === 'mayor') {
      if (!M) cuerpo = `<section class="aud-card"><p class="m-texto-suave">Sin libro mayor.</p></section>`;
      else {
        const X = cruce(M), dB = X.filter(x => x.dB !== null && Math.abs(x.dB) >= 1), ar = X.filter(x => !x.aritm), sd = r2(M.reduce((s, c) => s + c.deb, 0)), sh = r2(M.reduce((s, c) => s + c.hab, 0)), q = nrmF(Z.q);
        let Lx = X; if (q) Lx = Lx.filter(x => nrmF(x.c.cod + ' ' + x.c.nom).includes(q)); if (Z.solo) Lx = Lx.filter(x => (x.dB !== null && Math.abs(x.dB) >= 1) || !x.aritm);
        cuerpo = `<div class="aud-kpis"><div class="aud-card aud-kpi"><span class="aud-eti">Libro mayor</span><b>${M.length} cuentas</b><small>${M.reduce((s, c) => s + c.movs.length, 0)} movimientos</small></div>
          <div class="aud-card aud-kpi"><span class="aud-eti">Debe contra haber</span><b>${Math.abs(sd - sh) < 1 ? 'Cuadra' : 'No cuadra'}</b><small>${Q(sd)} · ${Q(sh)}</small></div>
          <div class="aud-card aud-kpi"><span class="aud-eti">Cruces</span><b>${Z.S.balanza ? dB.length + ' con la balanza' : 'Sin balanza'}</b><small>${ar.length} con saldo que no sale de sus movimientos</small></div></div>
          <section class="aud-card"><div class="aud-lb-filtros"><label class="erp-buscar-local"><span class="sr-only">Buscar cuenta</span><input type="search" data-lb-q placeholder="Buscar código o cuenta" value="${esc(Z.q)}"></label><button type="button" class="m-chip" data-lb-solo title="${Z.solo ? 'Vuelve a mostrar todas las cuentas' : 'Muestra solo las cuentas que no cuadran con la balanza o con sus propios movimientos'}" aria-pressed="${Z.solo}">Solo con diferencias</button><small class="m-texto-suave">${Lx.length} de ${X.length}</small></div>
          <div class="aud-lb-tabla aud-lb-m" aria-label="Libro mayor">${fila([['Código'], ['Cuenta'], ['Saldo anterior', 'n'], ['Debe', 'n'], ['Haber', 'n'], ['Saldo final', 'n'], ['vs balanza', 'n']], 'aud-lb-cab')}
          ${Lx.slice(0, Z.n).map(x => { const ab = Z.ab === 'c' + x.c.cod; return `<div class="aud-lb-g ${ab ? 'on' : ''}"><button type="button" class="aud-lb-ab" data-lb-ab="c${esc(x.c.cod)}" title="${ab ? 'Cierra los movimientos de esta cuenta' : 'Muestra los movimientos de esta cuenta'}" aria-expanded="${ab}">${fila([[esc(x.c.cod), 'aud-lb-c'], [esc(x.c.nom)], [Q(x.c.ant), 'n', 'Saldo anterior'], [Q(x.c.deb), 'n', 'Debe'], [Q(x.c.hab), 'n', 'Haber'], ['<b>' + Q(x.fin) + '</b>' + (x.aritm ? '' : ' <span class="aud-chip medio">revisar</span>'), 'n', 'Saldo final'], [x.bal === null ? '—' : Math.abs(x.dB) >= 1 ? '<span class="aud-lb-mal">' + Q(x.dB) + '</span>' : '✓', 'n', 'vs balanza']])}</button>
            ${ab ? `<div class="aud-lb-mov">${fila([[''], ['<b>Saldo anterior</b>'], [''], [''], [''], ['<b>' + Q(x.c.ant) + '</b>', 'n']], 'aud-lb-sub')}${x.c.movs.map(m => fila([[m.p === null ? '' : esc(String(m.p))], [`${esc(fdl(m.f) || m.f || '')} · ${esc(m.d || '')}`], [''], [m.deb ? Q(m.deb) : '', 'n', 'Debe'], [m.hab ? Q(m.hab) : '', 'n', 'Haber'], [m.sal === null ? '' : Q(m.sal), 'n', 'Saldo']], 'aud-lb-sub')).join('')}</div>` : ''}</div>`; }).join('') || '<p class="m-texto-suave">Sin cuentas con ese filtro.</p>'}</div>
          ${Lx.length > Z.n ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-lb-mas title="Muestra las siguientes 300 de la lista">Ver más</button>' : ''}</section>`;
      }
    } else {
      if (!P) cuerpo = `<section class="aud-card"><p class="m-texto-suave">Sin libro diario.</p></section>`;
      else {
        const An = analisis(P), mu = lib().muestra, nm = Object.keys(mu).length, q = nrmF(Z.q);
        const FIL = { todas: ['Todas', P], muestra: [`En la muestra · ${nm}`, P.filter(p => mu[p.n])], aj: [`Ajustes · ${An.aj.length}`, An.aj], ci: [`Cierre · ${An.ci.length}`, An.ci], desc: [`Descuadradas · ${An.desc.length}`, An.desc], top: ['Las 10 más grandes', P.filter(p => An.top.includes(p.n))], fm: [`Fin de mes · ${An.fm.length}`, An.fm] };
        let Lx = (FIL[Z.f] || FIL.todas)[1]; if (q) Lx = Lx.filter(p => nrmF(p.n + ' ' + p.c + ' ' + p.L.map(x => x.cod + ' ' + x.nom).join(' ')).includes(q));
        cuerpo = `<div class="aud-kpis"><div class="aud-card aud-kpi"><span class="aud-eti">Libro diario</span><b>${An.n} partidas</b><small>${An.lineas} líneas</small></div>
          <div class="aud-card aud-kpi"><span class="aud-eti">Debe contra haber</span><b>${Math.abs(An.tot - An.totH) < 1 ? 'Cuadra' : 'No cuadra'}</b><small>${Q(An.tot)} · ${Q(An.totH)} · ${An.desc.length} descuadradas</small></div>
          <div class="aud-card aud-kpi"><span class="aud-eti">Para revisar</span><b>${An.aj.length} ajustes · ${An.ci.length} de cierre</b><small>${nm} en la muestra</small></div></div>
          <section class="aud-card"><div class="aud-lb-filtros"><div class="erp-chips" role="group" aria-label="Filtrar partidas">${Object.entries(FIL).map(([k, v]) => `<button type="button" class="m-chip" data-lb-f="${k}" title="Muestra ${({ todas: 'todas las partidas', muestra: 'solo las partidas de la muestra', aj: 'solo las partidas de ajuste, reclasificación, corrección, provisión o depreciación', ci: 'solo las partidas de cierre', desc: 'solo las partidas en que el debe no cuadra con el haber', top: 'las 10 partidas de mayor monto', fm: 'solo las partidas del último día de cada mes' })[k]}" aria-pressed="${Z.f === k}">${esc(v[0])}</button>`).join('')}</div>
            <label class="erp-buscar-local"><span class="sr-only">Buscar partida</span><input type="search" data-lb-q placeholder="Buscar número, concepto o cuenta" value="${esc(Z.q)}"></label><small class="m-texto-suave">${Lx.length} de ${P.length}</small>${ed ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-lb-muestra title="Marca 25 partidas: ajustes, cierre, descuadradas, las 10 más grandes y el resto al azar; reemplaza la muestra anterior">Elegir muestra (25)</button>' : ''}</div>
          <div class="aud-lb-tabla aud-lb-d" aria-label="Libro diario">${fila([['Partida'], ['Fecha y concepto'], ['Líneas', 'n'], ['Monto', 'n'], ['Cuadre', 'n'], ['Muestra', 'n']], 'aud-lb-cab')}
          ${Lx.slice(0, Z.n).map(p => { const ab = Z.ab === 'p' + p.n, d = Math.abs(p.deb - p.hab) >= 0.01; return `<div class="aud-lb-g ${ab ? 'on' : ''}"><div class="aud-lb-pf"><button type="button" class="aud-lb-ab" data-lb-ab="p${p.n}" title="${ab ? 'Cierra las líneas de esta partida' : 'Muestra las líneas de esta partida'}" aria-expanded="${ab}">${fila([['<b>' + esc(String(p.n)) + '</b>'], [`${esc(fdl(p.f) || p.f || '')} · ${esc(p.c || '')}${esCierre(p) ? ' <span class="aud-chip">cierre</span>' : esAjuste(p) ? ' <span class="aud-chip medio">ajuste</span>' : ''}`], [String(p.L.length), 'n', 'Líneas'], [Q(p.deb), 'n', 'Monto'], [d ? '<span class="aud-lb-mal">' + Q(r2(p.deb - p.hab)) + '</span>' : '✓', 'n', 'Cuadre']])}</button><label class="aud-lb-mu"><input type="checkbox" data-lb-mu="${esc(String(p.n))}" ${mu[p.n] ? 'checked' : ''} ${ed ? '' : 'disabled'}><span class="sr-only">En la muestra</span></label></div>
            ${ab ? `<div class="aud-lb-mov">${p.L.map(x => fila([[esc(x.cod), 'aud-lb-c'], [esc(x.nom)], [''], [x.deb ? Q(x.deb) : '', 'n', 'Debe'], [x.hab ? Q(x.hab) : '', 'n', 'Haber']], 'aud-lb-sub')).join('')}</div>` : ''}</div>`; }).join('') || '<p class="m-texto-suave">Sin partidas con ese filtro.</p>'}</div>
          ${Lx.length > Z.n ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-lb-mas title="Muestra las siguientes 300 de la lista">Ver más</button>' : ''}</section>`;
      }
    }
    cn.innerHTML = A.encabezado('AuditOS', 'Mayor y diario') + `<div class="aud-app aud-lb">
      <section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">02.2 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>Libro mayor y diario</h2><p>${origen}</p>${cambio ? '<p class="erp-rtu-avisos">La contabilidad del ERP cambió desde que se trajeron. «Volver a traer» los reemplaza con los de hoy (la muestra se conserva por número de partida).</p>' : ''}</div>
        <div class="aud-heroe-b aud-acc">${ed ? principal : ''}</div></section>
      <div class="erp-chips" role="group" aria-label="Libro"><button type="button" class="m-chip" data-lb-tab="mayor" title="Muestra el libro mayor, cuenta por cuenta, cruzado con la balanza" aria-pressed="${T === 'mayor'}">Libro mayor${M ? ' · ' + M.length : ''}</button><button type="button" class="m-chip" data-lb-tab="diario" title="Muestra el libro diario, partida por partida" aria-pressed="${T === 'diario'}">Libro diario${P ? ' · ' + P.length : ''}</button></div>
      ${cuerpo}
      <details class="aud-card aud-mas"><summary><b>Más</b><small>Subir o reemplazar los PDF${hayERP ? ', volver a traer del ERP y ver sus libros en el ERP' : ''}</small></summary>
        <div class="aud-acc">${ed ? `${hayERP ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-lb-erp title="Trae otra vez el mayor y el diario del ERP; reemplaza los anteriores y la muestra se conserva">Volver a traer del ERP</button>' : ''}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-lb-pdf="mayor" title="${B.mayor ? 'Escoge otro PDF del libro mayor; reemplaza el que está' : 'Escoge el PDF del libro mayor que sale del sistema contable'}${deERP ? '; deja de usar lo traído del ERP' : ''}">${B.mayor ? 'Reemplazar' : 'Subir'} libro mayor (PDF)</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-lb-pdf="diario" title="${B.diario ? 'Escoge otro PDF del libro diario; reemplaza el que está' : 'Escoge el PDF del libro diario que sale del sistema contable'}${deERP ? '; deja de usar lo traído del ERP' : ''}">${B.diario ? 'Reemplazar' : 'Subir'} libro diario (PDF)</button>${M || P ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-lb-quitar title="Quita el mayor, el diario y la muestra de la auditoría; pide confirmar y quedan en su historial">Quitar mayor y diario</button>' : ''}` : ''}${hayERP ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-lb-libros title="Abre el libro diario del cliente en el ERP, en diciembre de ${esc(a.anio)}">Ver sus libros contables en el ERP (diciembre ${esc(a.anio)})</button>` : ''}</div>
        <p class="m-texto-suave">El saldo final es el de antes de la partida de cierre. El mayor se cruza con la balanza de «Balanza y estados» por código de cuenta.</p></details>
      ${ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
  }
  function enlazar(cn) {
    const a = Z.a, raiz = cn.querySelector('.aud-lb');
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; const ds = b.dataset;
      if ('lbErp' in ds) { b.disabled = true; await traerERP(cn); if (b.isConnected) b.disabled = false; return; }
      if (ds.lbPdf) { subirPDF(cn, ds.lbPdf); return; }
      if (ds.lbTab) { Z.tab = ds.lbTab; Z.q = ''; Z.ab = null; Z.n = 300; dibujar(cn); return; }
      if (ds.lbF) { Z.f = ds.lbF; Z.ab = null; Z.n = 300; dibujar(cn); return; }
      if ('lbSolo' in ds) { Z.solo = !Z.solo; dibujar(cn); return; }
      if (ds.lbAb) { Z.ab = Z.ab === ds.lbAb ? null : ds.lbAb; dibujar(cn); return; }
      if ('lbMas' in ds) { Z.n += 300; dibujar(cn); return; }
      if ('lbMuestra' in ds) { await elegirMuestra(cn, 25); return; }
      if ('lbQuitar' in ds) { A.confirmar('¿Quitar el mayor y el diario?', 'Se quitan de la auditoría (quedan en su historial), con la muestra.', 'Quitar', async () => { Z.S.libros = { muestra: {} }; if (await guardar()) { A.aviso('Mayor y diario quitados.'); dibujar(cn); } }); return; }
      if ('lbLibros' in ds) { const c = A.cliDe(a.cliente_id); if (c && A.irConta) A.irConta(c, a.anio + '-12', 'diario'); return; }
    });
    raiz.addEventListener('change', async e => {
      const t = e.target; if (!t.matches('[data-lb-mu]')) return;
      const k = t.dataset.lbMu, mu = lib().muestra; if (t.checked) mu[k] = true; else delete mu[k];
      if (!await guardar()) { t.checked = !t.checked; if (t.checked) mu[k] = true; else delete mu[k]; }
    });
    const q = cn.querySelector('[data-lb-q]'); if (q) q.addEventListener('input', e => { Z.q = e.target.value; const pos = e.target.selectionStart; dibujar(cn); const n = cn.querySelector('[data-lb-q]'); if (n) { n.focus({ preventScroll: true }); n.setSelectionRange(pos, pos); } });
  }
  function iniciar(api) { A = api; }
  return { iniciar, pintar, mayor, diario, analisis, mayorParse, diarioParse, _Z: Z };
})();
