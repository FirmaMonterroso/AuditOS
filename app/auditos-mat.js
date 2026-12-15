window.MonterrosoAudMat = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, tab: null, tm: null, cola: null };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const E = () => window.MonterrosoAudEnc;
  const C = () => window.MonterrosoAudCifras;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { const n = typeof v === 'number' ? v : C().numF(v); return Number.isFinite(n) ? n : 0; };
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); if (m) return `${m[3]}/${m[2]}/${m[1]}`; const d = new Date(f || ''); return isNaN(d) ? '' : `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`; };
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const SUB = '02 Planificacion/02.3 Materialidad';
  const MATB = { utilidad: 'Utilidad antes de impuestos', activos: 'Activos totales', ingresos: 'Ingresos totales' };
  const MAT_USUALES = [['Utilidad antes de impuestos', '5 a 10 %'], ['Utilidades normales antes de impuestos', '5 a 10 %'], ['Ventas totales', '0.5 a 1 %'], ['Activos totales', '0.5 a 1 %'], ['Capital', '1 a 5 %'], ['Activos netos', '0.5 a 1 %']];
  const META = {
    BA1: { tab: 'Planificación', ref: 'BA-04-1', t: 'Materialidad pre-planificación y planificación', obj: 'Determinar la materialidad en la etapa de planificación y al momento de evaluar el efecto de los errores identificados en la auditoría, a través del juicio profesional y la influencia de la percepción de las necesidades de información financiera de los usuarios de los estados financieros como guía para el alcance de los procedimientos de auditoría a realizar.', proy: ' (proyectada al cierre)' },
    BA2: { tab: 'Cierre', ref: 'BA-04-2', t: 'Materialidad cierre', obj: 'Determinar la materialidad en la etapa de cierre y al momento de evaluar el efecto de los errores identificados en la auditoría, a través del juicio profesional y la influencia de la percepción de las necesidades de información financiera de los usuarios de los estados financieros como guía para el alcance de los procedimientos de auditoría a realizar.', nota: 'Se debe realizar el cálculo de la importancia relativa o material al final de la auditoría para determinar si hay algún impacto en los papeles de auditoría debido a un cambio significativo en los resultados del negocio o en factores cualitativos.', proy: '' },
    CMT: { tab: 'C-MT 03', ref: 'C-MT 03', t: 'Materialidad · planeación', obj: '', proy: '' } };
  const FIRMAS = [['prep', 'Preparado por'], ['rev', 'Revisado por'], ['sup', 'Supervisado por'], ['apr', 'Aprobado por']];
  const DEF = () => ({ base: 'utilidad', auto: true, valor: { utilidad: 0, activos: 0, ingresos: 0 }, pct: { utilidad: 5, activos: 1, ingresos: 1 }, tol: { utilidad: 75, activos: 70, ingresos: 70 }, umb: { utilidad: 5, activos: 3, ingresos: 3 }, justif: '', concl: '', obsf: '', firmas: {} });
  function asegurar(S) {
    if (!S.mat || !S.mat.fm) { const o = S.mat || {}, a = DEF(); if (o.base && Object.values(o.valor || {}).some(v => num(v) > 0)) Object.assign(a, { base: o.base, valor: o.valor, pct: o.pct || a.pct, tol: o.tol || a.tol, umb: o.umb || a.umb, justif: o.nota || '' });
      const c = DEF(), m = DEF(); m.pct = { utilidad: 5, activos: 0.5, ingresos: 0.5 }; Object.assign(m, { normat: 'estable', version: '1', ini: '', fin: '' });
      S.mat = { vigente: 'BA1', fm: { BA1: a, BA2: c, CMT: m }, difConclusion: o.difConclusion || '' }; }
    Object.values(S.mat.fm).forEach(m => { m.firmas = m.firmas || {}; if (m.auto === undefined) m.auto = true; ['valor', 'pct', 'tol', 'umb'].forEach(k => { m[k] = m[k] || {}; }); });
    return S.mat;
  }
  const calc = m => Object.keys(MATB).map(b => { const v = num(m.valor[b]), mat = r2(v * num(m.pct[b]) / 100), tol = r2(mat * num(m.tol[b]) / 100), umb = r2(tol * num(m.umb[b]) / 100); return { b, v, mat, tol, umb }; });
  const vigente = S => { const M = asegurar(S), m = M.fm[M.vigente] || M.fm.BA1, x = calc(m).find(y => y.b === m.base) || { mat: 0, tol: 0, umb: 0, v: 0 }; return Object.assign({ base: m.base, clave: M.vigente }, x); };
  const firmaDe = (m, k) => { const f = (m.firmas || {})[k]; if (f && f.nombre) return f; const nm = m[k], fe = m[k === 'prep' ? 'fprep' : k === 'rev' ? 'frev' : 'fapr']; return nm ? { nombre: nm, en: fe || '', deAuditOS: true } : null; };
  const aprobada = S => { if (!S || !S.mat || !S.mat.fm) return false; const m = S.mat.fm[S.mat.vigente || 'BA1']; return !!(m && firmaDe(m, 'apr')); };
  function deBalanza(S) {
    const B = S.balanza; if (!B || !(B.rows || []).length) return null;
    const EST = C().estados(B), isr = r2(C().hojas(B.rows).filter(x => /^[5-8]/.test(String(x.cod)) && /impuesto sobre la renta|\bisr\b/.test(C().nrmF(x.nom || '')) && !/retenc|por pagar|retenido/.test(C().nrmF(x.nom || ''))).reduce((s, x) => s + (Number(x.sal) || 0), 0));
    return { utilidad: r2(EST.res + isr), activos: r2(EST.activo), ingresos: r2(EST.ing) };
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} }; asegurar(Z.S);
    const vb = deBalanza(Z.S); if (vb) Object.values(Z.S.mat.fm).forEach(m => { if (m.auto) Object.assign(m.valor, vb); });
    if (!Z.tab || !Z.S.mat.fm[Z.tab]) Z.tab = Z.S.mat.vigente || 'BA1';
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };
  const despues = () => { clearTimeout(Z.tm); Z.tm = setTimeout(enCola, 700); };

  async function pintar(cn) {
    const T = 'Materialidad';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">02.3</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" title="Abre «Mis auditorías» para escoger la auditoría que vas a trabajar" class="aud-btn aud-oro" data-aud-ir="aud-auditorias">Ir a Mis auditorías</button></div></section></div>`; return; }
    dibujar(cn);
  }
  function dibujar(cn) {
    const a = Z.a, M = Z.S.mat, k = Z.tab, m = M.fm[k], me = META[k], cmt = k === 'CMT', ed = E().puedeEditar(a), vb = deBalanza(Z.S), lk = !!firmaDe(m, 'apr'), dis = !ed || lk ? 'disabled' : '', V = vigente(Z.S), X = calc(m), yo = String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
    const n = cmt ? ['2.1', '2.2', '2.3', '2.4', '2.5'] : ['1.1', '2.1', '3.1', '4.1', '5.1'];
    const firmas = FIRMAS.filter(([f]) => !(cmt && f === 'sup')).map(([f, t]) => { const x = firmaDe(m, f); return `<div class="aud-mt-fi"><span class="aud-eti">${t}</span>${x ? `<b>${esc(x.nombre)}</b><small>${esc(fdl(x.en))}${x.deAuditOS ? ' · en AuditOS' : ''}</small>${ed && !x.deAuditOS && x.email === yo && (f === 'apr' || !lk) ? `<button type="button" title="Quita tu firma de este papel; puedes volver a firmar" class="m-btn m-btn-secundario m-btn-sm" data-mt-quitar="${f}">Quitar mi firma</button>` : ''}` : ed && !lk ? `<button type="button" title="${f === 'apr' ? 'Aprueba la materialidad: queda cerrada hasta que Administración la reabra' : 'Pone tu nombre y la fecha de hoy como «' + t + '»'}" class="m-btn m-btn-secundario m-btn-sm" data-mt-firmar="${f}">Firmar</button>` : '<small>Sin firmar</small>'}</div>`; }).join('');
    const kpis = `${vb ? '' : `<div class="aud-sinbal"><p>Sin balanza todavía: las cifras salen de ella y por eso están en cero.</p><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="aud-balanza" title="Abre Balanza y estados preliminares (02.2) para traerla del ERP o importarla">Ir a Balanza y estados</button></div>`}<div class="aud-kpis aud-kpis-3"><div class="aud-card aud-kpi"><span class="aud-eti">Materialidad${k === M.vigente ? '' : ' de esta pestaña'}</span><b data-mt-k="mat">${Q((X.find(x => x.b === m.base) || {}).mat)}</b><small>${esc(MATB[m.base])} × ${esc(String(num(m.pct[m.base])))} %</small></div>
      <div class="aud-card aud-kpi"><span class="aud-eti">Error tolerable</span><b data-mt-k="tol">${Q((X.find(x => x.b === m.base) || {}).tol)}</b><small>${esc(String(num(m.tol[m.base])))} % de la materialidad</small></div>
      <div class="aud-card aud-kpi"><span class="aud-eti">Umbral para acumular diferencias</span><b data-mt-k="umb">${Q((X.find(x => x.b === m.base) || {}).umb)}</b><small>${esc(String(num(m.umb[m.base])))} % del error tolerable</small></div></div>`;
    const filas = X.map(x => `<div class="aud-mt-f ${m.base === x.b ? 'on' : ''}" data-mt-b="${x.b}"><span class="aud-mt-n"><b>${esc(MATB[x.b])}</b><small>${esc(me.proy || '')}</small></span>
      <span class="n"><small>Valor</small><input type="text" inputmode="decimal" class="m-input aud-mt-in" data-mt-campo="valor|${x.b}" value="${esc(String(num(m.valor[x.b])))}" ${dis} ${m.auto && vb ? 'disabled' : ''} aria-label="Valor de ${esc(MATB[x.b])}"></span>
      <span class="n"><small>% materialidad</small><input type="text" inputmode="decimal" class="m-input aud-mt-in aud-mt-p" data-mt-campo="pct|${x.b}" value="${esc(String(num(m.pct[x.b])))}" ${dis} aria-label="Porcentaje de materialidad"></span><span class="n"><small>Materialidad</small><b data-mt-c="mat|${x.b}">${Q(x.mat)}</b></span>
      <span class="n"><small>% tolerable</small><input type="text" inputmode="decimal" class="m-input aud-mt-in aud-mt-p" data-mt-campo="tol|${x.b}" value="${esc(String(num(m.tol[x.b])))}" ${dis} aria-label="Porcentaje de error tolerable"></span><span class="n"><small>Error tolerable</small><b data-mt-c="tol|${x.b}">${Q(x.tol)}</b></span>
      <span class="n"><small>% umbral</small><input type="text" inputmode="decimal" class="m-input aud-mt-in aud-mt-p" data-mt-campo="umb|${x.b}" value="${esc(String(num(m.umb[x.b])))}" ${dis} aria-label="Porcentaje del umbral"></span><span class="n"><small>Umbral</small><b data-mt-c="umb|${x.b}">${Q(x.umb)}</b></span></div>`).join('');
    const papel = M.papel && M.papel[k];
    cn.innerHTML = A.encabezado('AuditOS', 'Materialidad') + `<div class="aud-app aud-mt">
      <section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">02.3 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>Materialidad (NIA 320)</h2><p>La vigente es la de <b>${esc(META[M.vigente].tab)}</b>: materialidad ${Q(V.mat)}, error tolerable ${Q(V.tol)} y umbral ${Q(V.umb)}${aprobada(Z.S) ? ' · aprobada ✓' : ' · falta aprobarla'}.</p></div>
        <div class="aud-heroe-b aud-acc">${ed && k !== M.vigente ? `<button type="button" title="Hace que esta materialidad sea la que usan los demás papeles de la auditoría" class="aud-btn aud-oro" data-mt-vig>Usar ${esc(me.tab.toLowerCase())} como vigente</button>` : ''}</div></section>
      <div class="erp-chips" role="group" aria-label="Formato">${Object.entries(META).map(([kk, x]) => `<button type="button" title="Muestra la materialidad de ${esc(x.tab)}" class="m-chip" data-mt-tab="${kk}" aria-pressed="${kk === k}">${esc(x.tab)}${kk === M.vigente ? ' · vigente' : ''}${firmaDe(M.fm[kk], 'apr') ? ' ✓' : ''}</button>`).join('')}</div>
      <section class="aud-card"><p class="m-texto-suave">${esc(me.ref)} · ${esc(me.t)} · período terminado el ${esc(fdl(a.anio + '-12-31'))}${lk ? ' · <b>aprobada: queda cerrada</b>' : ''}</p>${kpis}</section>
      ${cmt ? `<section class="aud-card"><div class="erp-campos-2"><label class="erp-campo"><span>Normatividad</span><select data-mt-campo="normat" ${dis}><option value="estable" ${m.normat !== 'cambiante' ? 'selected' : ''}>Estable</option><option value="cambiante" ${m.normat === 'cambiante' ? 'selected' : ''}>Cambiante</option></select></label><label class="erp-campo"><span>Versión</span><input data-mt-campo="version" value="${esc(m.version || '1')}" ${dis}></label></div>
        <div class="erp-campos-2"><label class="erp-campo"><span>Auditoría comprendida entre</span><input type="date" data-mt-campo="ini" value="${esc(m.ini || '')}" ${dis}></label><label class="erp-campo"><span>Al</span><input type="date" data-mt-campo="fin" value="${esc(m.fin || '')}" ${dis}></label></div></section>` : ''}
      <section class="aud-card"><h3>${n[0]} La base</h3><div class="erp-chips" role="radiogroup" aria-label="Base">${Object.entries(MATB).map(([b, t]) => `<button type="button" title="${lk ? 'Ya está aprobada: para cambiar la base hay que reabrirla' : !ed ? 'Solo ver: no puedes cambiar la base' : 'Calcula la materialidad sobre ' + esc(t.toLowerCase()) + '; se guarda al tocarlo'}" class="m-chip" role="radio" data-mt-base="${b}" aria-checked="${m.base === b}" aria-pressed="${m.base === b}" ${dis}>${esc(t)}${esc(me.proy || '')}</button>`).join('')}</div>
        <label class="erp-campo"><span>Por qué esta base${m.base !== 'utilidad' ? ' (se usa una distinta a la utilidad antes de impuestos)' : ''}</span><textarea rows="2" data-mt-campo="justif" ${dis} placeholder="Por ejemplo: la utilidad es volátil, la entidad no persigue lucro, los usuarios miran los activos.">${esc(m.justif || '')}</textarea></label></section>
      <section class="aud-card"><h3>${n[1]}–${n[4]} Valores y porcentajes</h3>
        <div class="aud-mt-sync"><label class="erp-ficha-si"><input type="checkbox" data-mt-auto ${m.auto ? 'checked' : ''} ${dis}><span>Mantener sincronizado con la balanza${vb ? '' : ' (todavía no hay balanza en «Balanza y estados»)'}</span></label>${vb && !m.auto && !dis ? '<button type="button" title="Copia de la balanza la utilidad, los activos y los ingresos; reemplaza los valores escritos a mano" class="m-btn m-btn-secundario m-btn-sm" data-mt-jalar>Jalar de la balanza</button>' : ''}</div>
        <p class="m-texto-suave">Utilidad antes de impuestos = resultado de la balanza más el ISR del año. Materialidad = valor × %; error tolerable = materialidad × %; umbral = error tolerable × %.</p>
        <div class="aud-mt-t"><div class="aud-mt-f aud-mt-cab"><span>Base</span><span class="n">Valor</span><span class="n">%</span><span class="n">Materialidad</span><span class="n">%</span><span class="n">Error tolerable</span><span class="n">%</span><span class="n">Umbral</span></div>${filas}</div></section>
      <section class="aud-card"><h3>Conclusión</h3><label class="erp-campo"><span class="sr-only">Conclusión</span><textarea rows="3" data-mt-campo="concl" ${dis} placeholder="Materialidad adoptada, error tolerable y umbral; por qué son razonables y qué usuarios de los estados financieros tomaste en cuenta.">${esc(m.concl || '')}</textarea></label>
        <label class="erp-campo"><span>Comentarios y observaciones finales</span><textarea rows="2" data-mt-campo="obsf" ${dis} placeholder="Qué debe hacer el equipo con estas cifras; cuándo se vuelve a revisar.">${esc(m.obsf || '')}</textarea></label></section>
      <section class="aud-card"><h3>Firmas</h3><div class="aud-mt-fs">${firmas}</div>${lk && window.MonterrosoAuditos.jefe() ? '<div class="aud-acc"><button type="button" title="Quita la aprobación para volver a hacer cambios; pide confirmar y queda en el historial" class="m-btn m-btn-secundario m-btn-sm" data-mt-reabrir>Reabrir (quita la aprobación)</button></div>' : ''}</section>
      <details class="aud-card aud-mas"><summary><b>Más</b><small>El papel de trabajo en PDF${papel ? ' (guardado el ' + esc(fdl(papel.en)) + ')' : ''}, el objetivo y los porcentajes usuales</small></summary>
        <div class="aud-acc">${ed ? `<button type="button" title="Arma el PDF de esta pestaña y lo guarda en la carpeta 02.3 Materialidad de la auditoría" class="m-btn m-btn-secundario m-btn-sm" data-mt-pdf>${papel ? 'Volver a guardar' : 'Guardar'} el papel de trabajo (PDF a 02.3)</button>` : ''}${papel ? '<button type="button" title="Abre el PDF que ya se guardó de esta pestaña" class="m-btn m-btn-secundario m-btn-sm" data-mt-ver>Ver el PDF</button>' : ''}</div>
        ${me.obj ? `<h3>Objetivo</h3><p class="m-texto-suave">${esc(me.obj)}</p>` : ''}${me.nota ? `<p class="m-texto-suave"><b>Nota.</b> ${esc(me.nota)}</p>` : ''}
        <h3>Porcentajes usuales</h3><div class="aud-mt-us">${MAT_USUALES.map(([c, p]) => `<div><span>${esc(c)}</span><b>${esc(p)}</b></div>`).join('')}</div></details>
      ${ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
  }
  function recalc(cn) {
    const m = Z.S.mat.fm[Z.tab], X = calc(m);
    X.forEach(x => ['mat', 'tol', 'umb'].forEach(c => { const el = cn.querySelector(`[data-mt-c="${c}|${x.b}"]`); if (el) el.textContent = Q(x[c]); }));
    const s = X.find(x => x.b === m.base) || {}; ['mat', 'tol', 'umb'].forEach(c => { const el = cn.querySelector(`[data-mt-k="${c}"]`); if (el) el.textContent = Q(s[c]); });
  }
  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-mt'), m = () => Z.S.mat.fm[Z.tab];
    raiz.addEventListener('input', e => {
      const t = e.target, c = t.dataset.mtCampo; if (!c) return;
      if (c.includes('|')) { const [g, b] = c.split('|'); m()[g][b] = t.value.trim() === '' ? 0 : num(t.value); recalc(cn); } else m()[c] = t.value;
      despues();
    });
    raiz.addEventListener('change', async e => {
      const t = e.target;
      if (t.matches('[data-mt-auto]')) { m().auto = t.checked; if (t.checked) { const vb = deBalanza(Z.S); if (vb) Object.assign(m().valor, vb); } if (await enCola()) dibujar(cn); return; }
      if (t.matches('select[data-mt-campo], input[type=date][data-mt-campo]')) { m()[t.dataset.mtCampo] = t.value; despues(); }
    });
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; const ds = b.dataset;
      if (ds.mtTab) { Z.tab = ds.mtTab; dibujar(cn); return; }
      if (ds.mtBase) { m().base = ds.mtBase; if (await enCola()) dibujar(cn); return; }
      if ('mtVig' in ds) { Z.S.mat.vigente = Z.tab; if (await enCola()) { A.aviso(`La vigente ahora es la de ${META[Z.tab].tab.toLowerCase()}.`); dibujar(cn); } return; }
      if ('mtJalar' in ds) { const vb = deBalanza(Z.S); if (vb) { Object.assign(m().valor, vb); if (await enCola()) dibujar(cn); } return; }
      if (ds.mtFirmar) { const f = ds.mtFirmar, go = async () => { m().firmas[f] = { nombre: (A.S.yo && A.S.yo.usuario) || A.iniciales(), email: String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase(), en: new Date().toISOString() }; if (await enCola()) { A.aviso(f === 'apr' ? 'Aprobada: queda cerrada.' : 'Firmado.'); dibujar(cn); } };
        if (f === 'apr') A.confirmar('¿Aprobar la materialidad?', `Al aprobar ${esc(META[Z.tab].tab.toLowerCase())}, la pantalla queda cerrada para cambios hasta que alguien de Administración la reabra.`, 'Aprobar', go); else go(); return; }
      if (ds.mtQuitar) { delete m().firmas[ds.mtQuitar]; if (await enCola()) dibujar(cn); return; }
      if ('mtReabrir' in ds) { A.confirmar('¿Reabrir la materialidad?', 'Se quita la firma de aprobación y se puede volver a cambiar. Queda en el historial.', 'Reabrir', async () => { delete m().firmas.apr; delete m().apr; delete m().fapr; if (await enCola()) dibujar(cn); }); return; }
      if ('mtPdf' in ds) { b.disabled = true; await guardarPapel(cn); if (b.isConnected) b.disabled = false; return; }
      if ('mtVer' in ds) { const p = Z.S.mat.papel && Z.S.mat.papel[Z.tab]; if (p && window.MonterrosoAudLegal) window.MonterrosoAudLegal.verDoc(p); return; }
    });
  }
  const corto = a => { const c = A.cliDe(a.cliente_id), s = (c && (c.nombre_simplificado || A.nombreCli(c))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); return (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); };
  function htmlPapel() {
    const a = Z.a, k = Z.tab, m = Z.S.mat.fm[k], me = META[k], X = calc(m), cmt = k === 'CMT', n = cmt ? ['2.1', '2.2', '2.3', '2.4', '2.5'] : ['1.1', '2.1', '3.1', '4.1', '5.1'];
    const fila = x => `<tr class="${m.base === x.b ? 'sel' : ''}"><td>${esc(MATB[x.b])}${m.base === x.b ? ' <b>(X)</b>' : ''}</td><td class="n">${Q(x.v)}</td><td class="n">${esc(String(num(m.pct[x.b])))} %</td><td class="n">${Q(x.mat)}</td><td class="n">${esc(String(num(m.tol[x.b])))} %</td><td class="n">${Q(x.tol)}</td><td class="n">${esc(String(num(m.umb[x.b])))} %</td><td class="n">${Q(x.umb)}</td></tr>`;
    const fir = FIRMAS.filter(([f]) => !(cmt && f === 'sup')).map(([f, t]) => { const x = firmaDe(m, f); return `<div><small>${t}</small><b>${x ? esc(x.nombre) : '&nbsp;'}</b><small>${x ? esc(fdl(x.en)) : ''}</small></div>`; }).join('');
    return `<div class="m-doc aud-mt-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>${esc(me.t.toUpperCase())}</h1><p>${esc(a.entidad)} · período terminado el ${esc(fdl(a.anio + '-12-31'))} · Referencia de P/T: ${esc(me.ref)}</p></div></header>
      ${me.obj ? `<h2>Objetivo</h2><p>${esc(me.obj)}</p>` : ''}${me.nota ? `<p><b>Nota.</b> ${esc(me.nota)}</p>` : ''}
      ${cmt ? `<p>Normatividad: ${m.normat === 'cambiante' ? 'cambiante' : 'estable'} · Auditoría comprendida entre ${esc(fdl(m.ini) || '—')} y ${esc(fdl(m.fin) || '—')} · Versión ${esc(m.version || '1')}</p>` : ''}
      <h2>${n[0]} Base seleccionada</h2><p><b>${esc(MATB[m.base])}${esc(me.proy || '')}</b>${m.justif ? ' — ' + esc(m.justif) : ''}</p>
      <h2>${n[1]}–${n[4]} Valores, materialidad, error tolerable y umbral</h2><table><thead><tr><th>Base</th><th class="n">Valor</th><th class="n">%</th><th class="n">Materialidad</th><th class="n">%</th><th class="n">Error tolerable</th><th class="n">%</th><th class="n">Umbral</th></tr></thead><tbody>${X.map(fila).join('')}</tbody></table>
      <h2>Conclusión</h2><p>${esc(m.concl || '—')}</p><h2>Comentarios y observaciones finales</h2><p>${esc(m.obsf || '—')}</p>
      <div class="aud-mt-dfi">${fir}</div><p class="aud-mt-pie">Auditores & Consultores MONTERROSO · NIA 320</p></div>`;
  }
  async function guardarPapel(cn) {
    const a = Z.a; if (!a.carpeta) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    let caja = null;
    try {
      if (!window.html2canvas) await A.cargarScript('/app/lib/pdf-salida/html2canvas.min.js');
      if (!(window.jspdf && window.jspdf.jsPDF)) await A.cargarScript('/app/lib/pdf-salida/jspdf.umd.min.js');
      caja = document.createElement('div'); caja.className = 'aud-mt-fuera'; caja.innerHTML = htmlPapel(); document.body.appendChild(caja);
      await Promise.all([...caja.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
      const cv = await window.html2canvas(caja.firstElementChild, { scale: 2, backgroundColor: '#ffffff', logging: false });
      const pdf = new window.jspdf.jsPDF({ unit: 'in', format: 'letter' }), W = 8.5, H = 11, alto = cv.height * W / cv.width;
      if (alto <= H) pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, W, alto);
      else { const pxH = Math.floor(cv.width * H / W); for (let y = 0, i = 0; y < cv.height; y += pxH, i++) { const c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = Math.min(pxH, cv.height - y); c2.getContext('2d').drawImage(cv, 0, y, cv.width, c2.height, 0, 0, cv.width, c2.height); if (i) pdf.addPage('letter'); pdf.addImage(c2.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, W, c2.height * W / cv.width); } }
      const d = new Date(), nombre = `02.3 Materialidad ${META[Z.tab].tab.replace(/\s+/g, '')} ${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.pdf`;
      const file = new File([pdf.output('blob')], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return; }
      const sub = a.carpeta.v === 2 ? SUB : 'Originales', r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
      Z.S.mat.papel = Z.S.mat.papel || {}; Z.S.mat.papel[Z.tab] = Object.assign({}, r, { en: new Date().toISOString(), por: A.iniciales() });
      if (await enCola()) { A.aviso('Guardado en ' + (sub === SUB ? '02.3 Materialidad' : 'Originales') + ': ' + r.nombre, 8000); dibujar(cn); }
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
    finally { if (caja) caja.remove(); }
  }
  function iniciar(api) { A = api; }
  return { iniciar, pintar, aprobada, vigente, asegurar, _Z: Z };
})();
