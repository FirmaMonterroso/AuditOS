window.MonterrosoAudDic = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, tm: null, cola: null, fir: null, firBase: undefined, firEd: null, chkAb: false };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const E = () => window.MonterrosoAudEnc, C = () => window.MonterrosoAudCifras, MT = () => window.MonterrosoAudMat;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { if (typeof v === 'number') return v; const f = C() && C().numF; const n = f ? f(v) : Number(String(v || '').replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const FIRMAS = [['elaboro', 'Elaboró'], ['reviso', 'Revisó'], ['autorizo', 'Autorizó']];
  const D52 = '05 Informes y entregables/05.2 Dictamen e informes firmados';
  const OP_N = { limpia: 'Opinión no modificada (limpia)', salvedad: 'Opinión con salvedades', adversa: 'Opinión adversa', abstencion: 'Abstención de opinión' };
  const EJE = { res: 'resultados', pat: 'patrimonio', act: 'activos', pas: 'pasivos' };
  const FIR0 = { nombre: 'Lic. Victor Antonio Monterroso Vargas', titulo: 'Contador Público y Auditor', colegiado: '', firma: 'Auditores & Consultores MONTERROSO', direccion: '', ciudad: 'Retalhuleu' };
  const firmaDe = (c, k) => { const f = c && c.firmas && c.firmas[k]; if (!f) return null; if (f.nombre) return f; return { nombre: 'Firmado en AuditOS', en: f.f || '', deAuditOS: true }; };
  const cerrada = c => !!firmaDe(c, 'autorizo');
  const yoMail = () => String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
  const fin = () => Z.a.anio + '-12-31';
  const fechaLarga = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${+m[3]} de ${MESES[+m[2] - 1]} de ${m[1]}` : ''; };
  const PH = t => `<span class="aud-fn-ph">[${esc(t)}]</span>`;
  const dicOK = S => !!(S && S.op && cerrada(S.op) && S.op.pdf);

  function hoja(S) { S.op = S.op || {}; const H = S.op; H.firmas = H.firmas || {}; return H; }
  function calc(S) {
    const H = hoja(S), m = (MT() && MT().vigente(S)) || {}, mat = Number(m.mat) || 0, t = { res: 0, pat: 0, act: 0, pas: 0 };
    (S.difs || []).forEach(x => { t.res += num(x.res); t.pat += num(x.pat); t.act += num(x.ac) + num(x.anc); t.pas += num(x.pc) + num(x.pnc); });
    Object.keys(t).forEach(k => { t[k] = r2(t[k]); });
    const eje = Object.keys(t).reduce((a, k) => Math.abs(t[k]) > Math.abs(t[a]) ? k : a, 'res'), Am = Math.abs(t[eje]), mater = mat > 0 && Am > mat, why = [], G = (S.finPost && S.finPost.marcha) || {};
    let tipo = 'limpia';
    if (!(mat > 0)) why.push('Falta aprobar la materialidad: sin ella no se puede medir si las diferencias son materiales.');
    if (H.limitacion) { if (H.limGen) { tipo = 'abstencion'; why.push('Marcaste una limitación al alcance generalizada: corresponde abstenerse de opinar (NIA 705).'); } else { tipo = 'salvedad'; why.push('Marcaste una limitación al alcance no generalizada: corresponde opinión con salvedades (NIA 705).'); } }
    if (mater) { why.push(`El efecto no corregido en ${EJE[eje]} (${Q(Am)}) supera la materialidad (${Q(mat)}).`); if (tipo !== 'abstencion') { tipo = H.generalizado ? 'adversa' : 'salvedad'; why.push(H.generalizado ? 'Marcaste el efecto como generalizado: corresponde opinión adversa.' : 'No lo marcaste como generalizado: corresponde opinión con salvedades.'); } }
    else if (mat > 0 && Am > 0) why.push(`El efecto no corregido (${Q(Am)} en ${EJE[eje]}) está por debajo de la materialidad (${Q(mat)}).`);
    if (G.concl === 'norevela' && tipo === 'limpia') { tipo = 'salvedad'; why.push('La incertidumbre de empresa en funcionamiento no está revelada: corresponde opinión con salvedades o adversa (NIA 570).'); }
    if (G.concl === 'noapropiada' && tipo !== 'abstencion') { tipo = 'adversa'; why.push('El supuesto de empresa en funcionamiento no es apropiado: corresponde opinión adversa (NIA 570).'); }
    if (!why.length) why.push('No hay diferencias no corregidas ni limitaciones registradas.');
    const final = H.manual || tipo;
    return { m, mat, t, eje, Am, mater, tipo, final, why, cambia: !!H.manual && H.manual !== tipo, marcha: G.concl === 'incierta', G };
  }
  function checks(S) {
    const a = Z.a, L = [], ok = (b, t, v) => L.push({ ok: !!b, t, v });
    ok(MT() && MT().aprobada(S), 'Materialidad aprobada', 'aud-materialidad');
    ok(!(S.partidas || []).some(p => p.estado === 'propuesta'), 'Sin ajustes propuestos pendientes', 'aud-ajustes');
    ok(window.MonterrosoAudRev && window.MonterrosoAudRev.difOK(S), 'Diferencias de auditoría autorizadas', 'aud-diferencias');
    ok(window.MonterrosoAudFin && window.MonterrosoAudFin.postOK(S), 'Hechos posteriores autorizados', 'aud-posteriores');
    ok(window.MonterrosoAudFin && window.MonterrosoAudFin.marchaOK(S), 'Empresa en funcionamiento concluida', 'aud-posteriores');
    ok(window.MonterrosoAudFin && window.MonterrosoAudFin.reprOK(S), 'Carta de representación sacada', 'aud-posteriores');
    ok(window.MonterrosoAudInf && window.MonterrosoAudInf.infOK(S), 'Estados auditados y notas autorizados', 'aud-estados');
    let al = 0; try { al = window.MonterrosoAudCal ? window.MonterrosoAudCal.alertas(a, S).filter(x => x.n === 'alto').length : 0; } catch (x) { al = 0; }
    ok(!al, al ? `Verificador: ${al} por resolver` : 'Verificador sin nada por resolver', 'aud-verificador');
    return L;
  }
  const negados = S => (S.docs || []).filter(d => d.estado === 'negado' && String(d.nombre || '').trim());
  const firmante = () => Object.assign({}, FIR0, (Z.fir && Z.fir.v) || {}, (hoja(Z.S).firmante) || {});

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} };
    try { const c = (await pedir('leer', { tabla: 'aud_config', cliente_id: 'firma' })).data || [], f = c.find(r => r.clave === 'firmante'); Z.firBase = f ? f.actualizado_en : undefined; Z.fir = { v: (f && f.valor) || null }; } catch (x) { Z.fir = { v: null }; }
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  async function firGuardar(v) {
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_config', fila: { cliente_id: 'firma', clave: 'firmante', valor: v } }, Z.firBase !== undefined ? { base: Z.firBase } : {})); Z.firBase = r.data.actualizado_en; Z.fir = { v }; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona cambió los datos del firmante: vuelve a abrir la pantalla.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };
  const despues = () => { clearTimeout(Z.tm); Z.tm = setTimeout(enCola, 700); };
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop; fn(); se.scrollTop = y; };

  async function pintar(cn) {
    const T = 'Opinión y dictamen';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">05</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Lleva a Mis auditorías para escoger la que vas a trabajar">Ir a Mis auditorías</button></div></section></div>`; return; }
    Z.firEd = null; dibujar(cn);
  }
  const kpi = (l, v, s, cls) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b class="${cls || ''}">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  const callout = (n, t) => `<p class="aud-im-c ${n === 'alto' ? 'mal' : n === 'medio' ? 'av' : n === 'ok' ? 'ok' : ''}">${String(t).replace(/Q (?=-?\d)/g, 'Q ')}</p>`;
  const campo = (ruta, v, l, o) => { o = o || {}; return `<label class="erp-campo${o.ancho ? ' aud-cn-ancho' : ''}"><span>${l}</span>${o.area ? `<textarea rows="${o.area}" data-dc-f="${ruta}" placeholder="${esc(o.ph || '')}" ${o.dis || ''}>${esc(v || '')}</textarea>` : `<input ${o.t === 'd' ? 'type="date"' : ''} data-dc-f="${ruta}" value="${esc(v == null ? '' : v)}" placeholder="${esc(o.ph || '')}" ${o.dis || ''}>`}</label>`; };
  const marca = (k, v, t, dis) => `<label class="erp-ficha-si aud-dc-ck"><input type="checkbox" data-dc-ck="${k}" ${v ? 'checked' : ''} ${dis}><span>${t}</span></label>`;

  function dibujar(cn) {
    const S = Z.S, H = hoja(S), ed = E().puedeEditar(Z.a), lk = cerrada(H), dis = !ed || lk ? 'disabled' : '', c = calc(S), K = checks(S), pend = K.filter(x => !x.ok).length, ng = negados(S), F = firmante(), jefe = window.MonterrosoAuditos.jefe();
    const top = `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">05.2 · ${esc(Z.a.entidad)} ${esc(Z.a.anio)}</span><h2>${esc(OP_N[c.final])}</h2><p>Se propone sola con las diferencias no corregidas y la materialidad; tú la confirmas.${H.pdf ? ' Último PDF: ' + esc(fdl(String(H.pdf.en).slice(0, 10))) + '.' : ''}</p></div><div class="aud-heroe-b">${ed ? `<button type="button" class="aud-btn aud-oro" data-dc-pdf title="${H.pdf ? 'Vuelve a armar' : 'Arma'} el dictamen en PDF y lo guarda en la carpeta de la auditoría">${H.pdf ? 'Volver a sacar' : 'Sacar'} el dictamen (PDF)</button>` : ''}</div></section>`;
    const faltan = K.filter(x => !x.ok).map(x => x.t), resChk = pend ? pend + ' pendiente' + (pend === 1 ? '' : 's') + ' · ' + faltan.slice(0, 3).join(', ') + (faltan.length > 3 ? '…' : '') : 'Todo en orden';
    const chk = `<details class="aud-card aud-mas aud-dc-chk" data-dc-chk ${Z.chkAb ? 'open' : ''}><summary title="Abre o cierra lo que conviene terminar antes de emitir el dictamen"><b>Antes de emitir</b><small>${esc(resChk)}</small></summary><p class="m-texto-suave">Solo avisa: el dictamen se puede sacar igual.</p><div class="aud-im-tb">${K.map(x => `<div class="aud-im-f"><span>${x.ok ? '✓' : '✗'} ${esc(x.t)}</span>${x.ok ? '<span></span>' : `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="${x.v}" title="Abre la pantalla donde se resuelve: ${esc(x.t)}">Abrir</button>`}</div>`).join('')}</div></details>`;
    const cal = `<div class="aud-kpis">${kpi('Materialidad', c.mat ? Q(c.mat) : '—', c.mat ? 'Error tolerable ' + Q(c.m.tol || 0) : 'Sin aprobar', c.mat ? '' : 'aud-ce-mal')}${kpi('Efecto no corregido', Q(c.Am), 'Mayor efecto: ' + EJE[c.eje], c.mater ? 'aud-ce-mal' : '')}${kpi('Propuesta', OP_N[c.tipo].replace(' (limpia)', ''), c.tipo === 'limpia' ? 'Sin modificar' : 'Modificada', c.tipo === 'limpia' ? 'aud-ce-ok' : 'aud-ce-mal')}</div><section class="aud-card"><h3>Por qué</h3><ul class="aud-dc-why">${c.why.map(w => `<li>${esc(w).replace(/Q (?=-?\d)/g, 'Q ')}</li>`).join('')}</ul></section>`;
    const jui = `<section class="aud-card"><h3>Tu juicio</h3>${ng.length ? callout('medio', `El cliente negó ${ng.length === 1 ? 'un documento' : ng.length + ' documentos'}: ${ng.slice(0, 4).map(d => d.nombre).join(', ')}${ng.length > 4 ? ' y más' : ''}. Evalúa si es una limitación al alcance.`) : ''}
      <div class="aud-dc-cks">${marca('generalizado', H.generalizado, 'El efecto de las diferencias no corregidas es <b>generalizado</b> (afecta de forma dominante a los estados).', dis)}${marca('limitacion', H.limitacion, 'Hubo una <b>limitación al alcance</b> (no se obtuvo evidencia suficiente).', dis)}${H.limitacion ? marca('limGen', H.limGen, 'La limitación es <b>generalizada</b>.', dis) : ''}</div>
      <div class="aud-cn-meta">${H.limitacion ? campo('op.limTexto', H.limTexto != null ? H.limTexto : (ng.length ? 'No nos fue proporcionada la siguiente documentación: ' + ng.map(d => d.nombre).join(', ') + '.' : ''), 'Describe la limitación', { area: 3, ancho: 1, dis }) : ''}${campo('op.enfasis', H.enfasis, 'Párrafo de énfasis (opcional)', { area: 3, ancho: 1, dis, ph: 'Cuestión ya revelada en los estados que quieres resaltar' })}${campo('op.otras', H.otras, 'Otras cuestiones (opcional)', { area: 3, ancho: 1, dis, ph: 'Por ejemplo, el año anterior lo auditó otro auditor' })}</div>
      ${c.marcha ? callout('medio', 'Hechos posteriores concluye incertidumbre material de empresa en funcionamiento: el dictamen lleva su sección (NIA 570).') : ''}</section>`;
    const opF = `<section class="aud-card"><h3>Opinión final</h3><div class="aud-cn-meta"><label class="erp-campo"><span>Tipo de opinión</span><select data-dc-f="op.manual" ${dis}><option value="">Usar la propuesta: ${esc(OP_N[c.tipo])}</option>${Object.entries(OP_N).map(([k, t]) => `<option value="${k}" ${H.manual === k ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>${campo('op.fecha', H.fecha || (S.finPost && S.finPost.post && S.finPost.post.fInforme) || '', 'Fecha del dictamen', { t: 'd', dis })}${campo('op.destinatario', H.destinatario, 'Dirigido a', { ancho: 1, dis, ph: 'A los accionistas y a la Junta Directiva de ' + Z.a.entidad })}${c.cambia ? campo('op.razon', H.razon, 'Razón por la que cambias la propuesta', { area: 3, ancho: 1, dis }) : ''}</div>${c.cambia && !String(H.razon || '').trim() ? callout('medio', 'Escribe la razón por la que cambias la opinión propuesta: queda en el papel de trabajo.') : ''}</section>`;
    const fr = Z.firEd ? `<section class="aud-card"><h3>Firmante de la firma</h3><p class="m-texto-suave">Se guarda una vez para todos los dictámenes.</p><div class="aud-cn-meta">${[['nombre', 'Nombre'], ['titulo', 'Título'], ['colegiado', 'Colegiado número'], ['firma', 'Firma de auditoría'], ['direccion', 'Dirección'], ['ciudad', 'Ciudad']].map(([k, t]) => `<label class="erp-campo"><span>${t}</span><input data-dc-fir="${k}" value="${esc(Z.firEd[k] || '')}"></label>`).join('')}</div><div class="aud-acc"><button type="button" class="m-btn m-btn-primario m-btn-sm" data-dc-fir-g title="Guarda los datos del firmante para todos los dictámenes">Guardar</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-dc-fir-c title="Cierra sin guardar los cambios del firmante">Cancelar</button></div></section>`
      : `<section class="aud-card"><div class="aud-if-nh"><h3>Firmante</h3>${jefe ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-dc-fir-e aria-label="Editar los datos del firmante de la firma">✎ Editar</button>' : ''}</div><p>${esc(F.nombre)}<br>${esc(F.titulo)}${F.colegiado ? ' · Colegiado ' + esc(F.colegiado) : ' · <b>falta el número de colegiado</b>'}<br>${esc(F.firma)}${F.direccion ? '<br>' + esc(F.direccion) : ''}${F.ciudad ? '<br>' + esc(F.ciudad) : ''}</p>
        <details class="aud-mas"><summary><b>Otro firmante en esta auditoría</b><small>${H.firmante && H.firmante.nombre ? esc(H.firmante.nombre) : 'Vacío: firma el de la firma'}</small></summary><div class="aud-cn-meta">${campo('op.firmante.nombre', (H.firmante || {}).nombre, 'Nombre', { dis })}${campo('op.firmante.colegiado', (H.firmante || {}).colegiado, 'Colegiado número', { dis })}</div></details></section>`;
    const prev = `<details class="aud-card aud-mas"><summary><b>Vista previa</b><small>Así sale el dictamen</small></summary><div class="aud-fn-prev">${htmlDic(true)}</div></details>`;
    cn.innerHTML = A.encabezado('AuditOS', 'Opinión y dictamen') + `<div class="aud-app aud-im aud-dc">${top}${chk}${cal}${jui}${opF}${fr}${prev}${cierre(H, ed, lk, dis)}${ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
  }
  function cierre(H, ed, lk, dis) {
    const yo = yoMail(), firmas = FIRMAS.map(([f, t]) => { const z = firmaDe(H, f); return `<div class="aud-mt-fi"><span class="aud-eti">${t}</span>${z ? `<b>${esc(z.nombre)}</b><small>${esc(fdl(String(z.en).slice(0, 10)))}</small>${ed && !z.deAuditOS && z.email === yo && (f === 'autorizo' || !lk) ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-dc-quitar="${f}" title="Quita tu firma de «${t}»">Quitar mi firma</button>` : ''}` : ed && !lk ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-dc-firmar="${f}" title="${f === 'autorizo' ? 'Autoriza la opinión y el dictamen; queda cerrada hasta que Administración la reabra' : 'Firma con tu nombre en «' + t + '»'}">Firmar</button>` : '<small>Sin firmar</small>'}</div>`; }).join('');
    return `<section class="aud-card"><div class="aud-cn-meta">${campo('op.obs', H.obs, 'Observaciones', { area: 3, ancho: 1, dis })}${campo('op.conclusion', H.conclusion, 'Conclusión', { area: 3, ancho: 1, dis })}</div></section>
      <section class="aud-card"><h3>Firmas</h3><div class="aud-mt-fs">${firmas}</div>${lk && window.MonterrosoAuditos.jefe() ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-dc-reabrir title="Reabre la opinión y quita la firma de autorización (queda en el historial)">Reabrir (quita la autorización)</button></div>' : ''}</section>
      ${H.pdf ? '<details class="aud-card aud-mas"><summary><b>Más</b><small>El PDF del dictamen</small></summary><div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-dc-ver title="Abre el PDF del dictamen que se guardó">Ver el PDF</button></div></details>' : ''}`;
  }

  function htmlDic(previa) {
    const a = Z.a, S = Z.S, H = hoja(S), c = calc(S), t = c.final, F = firmante(), ent = esc(a.entidad), cie = esc(fechaLarga(fin())), mar = esc(a.marco || 'NIIF para las PYMES');
    const tx = v => esc(String(v || '').trim()).replace(/\n+/g, '</p><p>');
    const intro = `<p>Hemos auditado los estados financieros de ${ent} (la Entidad), que comprenden el estado de situación financiera al ${cie}, el estado de resultados, el estado de cambios en el patrimonio y el estado de flujo de efectivo correspondientes al año terminado en esa fecha, así como las notas a los estados financieros, que incluyen un resumen de las políticas contables significativas.</p>`;
    const negT = negados(S).length ? 'No nos fue proporcionada la siguiente documentación: ' + negados(S).map(d => d.nombre).join(', ') + '.' : '';
    const limT = H.limitacion ? String(H.limTexto != null ? H.limTexto : negT).trim() : '';
    const lim = H.limitacion ? (limT ? `<p>${tx(limT)}</p>` : `<p>${previa ? PH('Describe la limitación al alcance') : ''}</p>`) : '';
    const difs = (S.difs || []).filter(x => num(x.res) || num(x.pat) || num(x.ac) || num(x.anc) || num(x.pc) || num(x.pnc));
    const efecto = c.mater ? `<p>Las incorrecciones no corregidas por la administración${difs.length ? ' incluyen: ' + difs.map(x => esc(x.desc || x.ref || 'partida') + ' (' + esc(Q(Math.abs(num(x.res) || num(x.pat) || (num(x.ac) + num(x.anc)) || (num(x.pc) + num(x.pnc))))) + ')').join('; ') + '.' : '.'} El efecto en ${EJE[c.eje]} es de ${esc(Q(c.Am))}, que supera la materialidad de ${esc(Q(c.mat))} fijada para esta auditoría.</p>` : '';
    const base = `<p>Hemos llevado a cabo nuestra auditoría de conformidad con las Normas Internacionales de Auditoría (NIA). Nuestras responsabilidades de acuerdo con dichas normas se describen más adelante en la sección «Responsabilidades del auditor en relación con la auditoría de los estados financieros». Somos independientes de la Entidad de conformidad con el Código de Ética para Profesionales de la Contabilidad (IESBA) y con el Código de Ética del Colegio de Contadores Públicos y Auditores de Guatemala, y hemos cumplido las demás responsabilidades de ética de conformidad con esos requerimientos.</p>`;
    const dir = String(H.destinatario || '').trim() ? esc(H.destinatario) : `A los accionistas y a la Junta Directiva de ${ent}`;
    let h = `<h1 class="aud-dc-tit">INFORME DEL AUDITOR INDEPENDIENTE</h1><p>${dir}</p>`;
    const fe = 'presentan razonablemente, en todos los aspectos materiales, la situación financiera de la Entidad al ' + cie + ', así como sus resultados y sus flujos de efectivo correspondientes al año terminado en esa fecha, de conformidad con ' + mar;
    if (t === 'limpia') h += `<h2>Opinión</h2>${intro}<p>En nuestra opinión, los estados financieros adjuntos ${fe}.</p><h2>Fundamento de la opinión</h2>${base}<p>Consideramos que la evidencia de auditoría que hemos obtenido proporciona una base suficiente y adecuada para nuestra opinión.</p>`;
    else if (t === 'salvedad') h += `<h2>Opinión con salvedades</h2>${intro}<p>En nuestra opinión, excepto por ${H.limitacion ? 'los posibles efectos de la cuestión' : 'los efectos de la cuestión'} descrita en la sección «Fundamento de la opinión con salvedades», los estados financieros adjuntos ${fe}.</p><h2>Fundamento de la opinión con salvedades</h2>${efecto}${lim}${!efecto && !lim && previa ? '<p>' + PH('Describe la cuestión que origina la salvedad') + '</p>' : ''}${base}<p>Consideramos que la evidencia de auditoría que hemos obtenido proporciona una base suficiente y adecuada para nuestra opinión con salvedades.</p>`;
    else if (t === 'adversa') h += `<h2>Opinión adversa</h2>${intro}<p>En nuestra opinión, debido a la importancia de la cuestión descrita en la sección «Fundamento de la opinión adversa», los estados financieros adjuntos no presentan razonablemente la situación financiera de la Entidad al ${cie}, ni sus resultados y sus flujos de efectivo correspondientes al año terminado en esa fecha, de conformidad con ${mar}.</p><h2>Fundamento de la opinión adversa</h2>${efecto}${lim}${!efecto && !lim && previa ? '<p>' + PH('Describe la cuestión que origina la opinión adversa') + '</p>' : ''}${base}<p>Consideramos que la evidencia de auditoría que hemos obtenido proporciona una base suficiente y adecuada para nuestra opinión adversa.</p>`;
    else h += `<h2>Abstención de opinión</h2>${intro.replace('Hemos auditado', 'Fuimos contratados para auditar')}<p>No expresamos una opinión sobre los estados financieros adjuntos de la Entidad. Debido a la importancia de la cuestión descrita en la sección «Fundamento de la abstención de opinión», no hemos podido obtener evidencia de auditoría suficiente y adecuada para proporcionar una base para expresar una opinión de auditoría sobre estos estados financieros.</p><h2>Fundamento de la abstención de opinión</h2>${lim || (previa ? '<p>' + PH('Describe la limitación al alcance') + '</p>' : '')}`;
    if (c.marcha) h += `<h2>Incertidumbre material relacionada con la empresa en funcionamiento</h2><p>Llamamos la atención sobre la nota de empresa en funcionamiento de los estados financieros, que indica ${String(c.G.nota || '').trim() ? esc(String(c.G.nota).trim()) : (previa ? PH('los hechos o condiciones') : 'los hechos o condiciones que la generan')}. Estos hechos o condiciones indican que existe una incertidumbre material que puede generar dudas significativas sobre la capacidad de la Entidad para continuar como empresa en funcionamiento. Nuestra opinión no ha sido modificada en relación con esta cuestión.</p>`;
    if (String(H.enfasis || '').trim()) h += `<h2>Párrafo de énfasis</h2><p>${tx(H.enfasis)}</p><p>Nuestra opinión no ha sido modificada en relación con esta cuestión.</p>`;
    if (String(H.otras || '').trim()) h += `<h2>Otras cuestiones</h2><p>${tx(H.otras)}</p>`;
    h += `<h2>Responsabilidades de la administración y de los responsables del gobierno de la Entidad en relación con los estados financieros</h2><p>La administración es responsable de la preparación y presentación razonable de los estados financieros adjuntos de conformidad con ${mar}, y del control interno que considere necesario para permitir la preparación de estados financieros libres de incorrección material, debida a fraude o error.</p><p>En la preparación de los estados financieros, la administración es responsable de evaluar la capacidad de la Entidad para continuar como empresa en funcionamiento, revelando, según corresponda, las cuestiones relacionadas, y de utilizar esa base contable, salvo que tenga intención de liquidar la Entidad o de cesar sus operaciones, o bien no exista otra alternativa realista. Los responsables del gobierno de la Entidad son responsables de la supervisión del proceso de información financiera.</p>`;
    h += t === 'abstencion' ? `<h2>Responsabilidades del auditor en relación con la auditoría de los estados financieros</h2><p>Nuestra responsabilidad es llevar a cabo una auditoría de los estados financieros de conformidad con las NIA y emitir un informe de auditoría. Sin embargo, debido a la cuestión descrita en la sección «Fundamento de la abstención de opinión», no hemos podido obtener evidencia de auditoría suficiente y adecuada para proporcionar una base para expresar una opinión de auditoría sobre estos estados financieros. Somos independientes de la Entidad de conformidad con los requerimientos de ética aplicables.</p>`
      : `<h2>Responsabilidades del auditor en relación con la auditoría de los estados financieros</h2><p>Nuestros objetivos son obtener una seguridad razonable de que los estados financieros en su conjunto están libres de incorrección material, debida a fraude o error, y emitir un informe de auditoría que contiene nuestra opinión. Seguridad razonable es un alto grado de seguridad, pero no garantiza que una auditoría realizada de conformidad con las NIA siempre detecte una incorrección material cuando existe. Las incorrecciones pueden deberse a fraude o error y se consideran materiales si, individualmente o de forma agregada, puede preverse razonablemente que influyan en las decisiones económicas que los usuarios toman basándose en los estados financieros.</p><p>Como parte de una auditoría de conformidad con las NIA, aplicamos nuestro juicio profesional y mantenemos una actitud de escepticismo profesional durante toda la auditoría. También:</p><ul><li>Identificamos y valoramos los riesgos de incorrección material en los estados financieros, debida a fraude o error, diseñamos y aplicamos procedimientos de auditoría para responder a dichos riesgos y obtuvimos evidencia de auditoría suficiente y adecuada para proporcionar una base para nuestra opinión.</li><li>Obtuvimos conocimiento del control interno relevante para la auditoría con el fin de diseñar procedimientos de auditoría adecuados en función de las circunstancias, y no con la finalidad de expresar una opinión sobre la eficacia del control interno de la Entidad.</li><li>Evaluamos la adecuación de las políticas contables aplicadas y la razonabilidad de las estimaciones contables y la correspondiente información revelada por la administración.</li><li>Concluimos sobre lo adecuado de la utilización, por la administración, de la base contable de empresa en funcionamiento y, basándonos en la evidencia obtenida, sobre si existe o no una incertidumbre material relacionada con hechos o condiciones que pueden generar dudas significativas sobre la capacidad de la Entidad para continuar como empresa en funcionamiento.</li><li>Evaluamos la presentación global, la estructura y el contenido de los estados financieros, incluida la información revelada, y si representan las transacciones y hechos subyacentes de un modo que logran la presentación razonable.</li></ul><p>Nos comunicamos con los responsables del gobierno de la Entidad en relación con, entre otras cuestiones, el alcance y el momento de realización de la auditoría planificados y los hallazgos significativos de la auditoría, así como cualquier deficiencia significativa del control interno que identificamos en el transcurso de la auditoría.</p>`;
    const fecha = H.fecha || (S.finPost && S.finPost.post && S.finPost.post.fInforme) || '';
    h += `<div class="aud-ev-firma aud-dc-fir">${window.MonterrosoAuditos.selloImg()}<span></span><b>${esc(F.nombre)}</b><small>${esc(F.titulo)}${F.colegiado ? ' · Colegiado No. ' + esc(F.colegiado) : (previa ? ' · ' + PH('Colegiado') : '')}</small><small>${esc(F.firma)}</small></div><p>${F.direccion ? esc(F.direccion) + '<br>' : ''}${esc(F.ciudad || 'Guatemala')}, ${fecha ? esc(fechaLarga(fecha)) : (previa ? PH('fecha del dictamen') : esc(fechaLarga(A.hoyISO())))}.</p>`;
    return `<div class="m-doc aud-mt-doc aud-ev-carta aud-dc-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>${ent}</h1><p>Dictamen sobre los estados financieros al ${cie}</p></div></header>${h}</div>`;
  }
  async function aPdf(html) {
    if (!window.html2canvas) await A.cargarScript('/app/lib/pdf-salida/html2canvas.min.js');
    if (!(window.jspdf && window.jspdf.jsPDF)) await A.cargarScript('/app/lib/pdf-salida/jspdf.umd.min.js');
    const caja = document.createElement('div'); caja.className = 'aud-mt-fuera'; caja.innerHTML = html; document.body.appendChild(caja);
    try { await Promise.all([...caja.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
      const doc = caja.firstElementChild, top0 = doc.getBoundingClientRect().top, docH = doc.offsetHeight, docW = doc.offsetWidth, marcas = [...new Set([...doc.querySelectorAll('tr, h2, p, li, .aud-mt-dfi, .aud-ev-firma')].map(x => Math.round(x.getBoundingClientRect().top - top0)))].sort((x, y) => x - y);
      const cv = await window.html2canvas(doc, { scale: 2, backgroundColor: '#ffffff', logging: false }), pdf = new window.jspdf.jsPDF({ unit: 'in', format: 'letter' }), W = 8.5, Hh = 11, M = 0.5, alto = cv.height * W / cv.width, k = cv.height / docH, p1 = docW * Hh / W, pN = docW * (Hh - 2 * M) / W;
      if (alto <= Hh) pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, W, alto);
      else { const cortes = [0], cap = () => cortes.length === 1 ? p1 - M * docW / W : pN; let ini = 0; while (docH - ini > cap()) { const lim = ini + cap(), x = marcas.filter(m => m > ini + 40 && m <= lim).pop() || Math.floor(lim); cortes.push(x); ini = x; } cortes.push(docH);
        for (let i = 0; i < cortes.length - 1; i++) { const y = Math.round(cortes[i] * k), hh = Math.round((cortes[i + 1] - cortes[i]) * k); if (hh <= 0) continue; const c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = hh; c2.getContext('2d').drawImage(cv, 0, y, cv.width, hh, 0, 0, cv.width, hh); if (i) pdf.addPage('letter'); pdf.addImage(c2.toDataURL('image/jpeg', 0.92), 'JPEG', 0, i ? M : 0, W, hh * W / cv.width); } }
      return pdf.output('blob'); }
    finally { caja.remove(); }
  }
  const corto = a => { const cl = A.cliDe(a.cliente_id), s = (cl && (cl.nombre_simplificado || A.nombreCli(cl))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); return (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); };
  async function guardarPdf(cn) {
    const a = Z.a, H = hoja(Z.S); if (!a.carpeta && !A.DEMO) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    try { const d = new Date(), nombre = `Dictamen ${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.pdf`;
      const file = new File([await aPdf(htmlDic(false))], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return; }
      const sub = a.carpeta.v === 2 ? D52 : 'Informe final', r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
      H.pdf = Object.assign({}, r, { en: new Date().toISOString(), por: A.iniciales(), tipo: calc(Z.S).final }); if (window.MonterrosoAudSub) await window.MonterrosoAudSub.versionPdf(a, Z.S, 'dictamen', file, H.pdf);
      if (await enCola()) { A.aviso('Guardado en ' + sub.split('/').pop() + ': ' + r.nombre, 8000); quieto(cn, () => dibujar(cn)); }
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
  }
  function poner(S, ruta, v) { const p = ruta.split('.'); let o = S; for (let i = 0; i < p.length - 1; i++) { if (o[p[i]] == null) o[p[i]] = {}; o = o[p[i]]; } o[p[p.length - 1]] = v; }
  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-dc'), redib = () => quieto(cn, () => dibujar(cn)), S = Z.S, H = hoja(S);
    raiz.addEventListener('input', ev => { const t = ev.target, d = t.dataset; if (d.dcF !== undefined && t.tagName !== 'SELECT') { poner(S, d.dcF, t.value); despues(); return; } if (d.dcFir !== undefined && Z.firEd) Z.firEd[d.dcFir] = t.value; });
    raiz.addEventListener('change', async ev => { const t = ev.target, d = t.dataset;
      if (d.dcCk !== undefined) { H[d.dcCk] = t.checked; if (d.dcCk === 'limitacion' && !t.checked) H.limGen = false; if (await enCola()) redib(); return; }
      if (d.dcF === undefined) return; poner(S, d.dcF, t.value); clearTimeout(Z.tm); if (await enCola() && (t.tagName === 'SELECT' || t.type === 'date')) redib(); });
    raiz.addEventListener('toggle', ev => { if (ev.target.matches && ev.target.matches('[data-dc-chk]')) Z.chkAb = ev.target.open; }, true);
    raiz.addEventListener('click', async ev => {
      const b = ev.target.closest('button'); if (!b || !raiz.contains(b)) return; const ds = b.dataset;
      if ('dcPdf' in ds) { b.disabled = true; await guardarPdf(cn); if (b.isConnected) b.disabled = false; return; }
      if ('dcVer' in ds) { if (H.pdf && window.MonterrosoAudLegal) window.MonterrosoAudLegal.verDoc(H.pdf); return; }
      if ('dcFirE' in ds) { Z.firEd = Object.assign({}, FIR0, (Z.fir && Z.fir.v) || {}); redib(); return; }
      if ('dcFirC' in ds) { Z.firEd = null; redib(); return; }
      if ('dcFirG' in ds) { b.disabled = true; const v = {}; Object.keys(FIR0).forEach(k => { v[k] = String(Z.firEd[k] || '').trim(); }); if (await firGuardar(v)) { Z.firEd = null; A.aviso('Datos del firmante guardados para todos los dictámenes.'); redib(); } else if (b.isConnected) b.disabled = false; return; }
      if (ds.dcFirmar) { const f = ds.dcFirmar, go = async () => { H.firmas[f] = { nombre: (A.S.yo && A.S.yo.usuario) || A.iniciales(), email: yoMail(), en: new Date().toISOString() }; if (await enCola()) { A.aviso(f === 'autorizo' ? 'Autorizada: queda cerrada.' : 'Firmado.'); redib(); } }; if (f === 'autorizo') A.confirmar('¿Autorizar la opinión y el dictamen?', 'Queda cerrada hasta que Administración la reabra.', 'Autorizar', go); else go(); return; }
      if (ds.dcQuitar) { delete H.firmas[ds.dcQuitar]; if (await enCola()) redib(); return; }
      if ('dcReabrir' in ds) { A.confirmar('¿Reabrir la opinión?', 'Se quita la firma de autorización. Queda en el historial.', 'Reabrir', async () => { delete H.firmas.autorizo; if (await enCola()) redib(); }); }
    });
  }
  function iniciar(api) { A = api; }
  return { iniciar, pintar, dicOK, calc, _Z: Z };
})();
