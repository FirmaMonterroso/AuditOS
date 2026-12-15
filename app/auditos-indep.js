window.MonterrosoAudIndep = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, deuda: null };
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc;
  const M = () => window.MonterrosoAuditos;
  const pedir = (op, x) => M().pedir(op, x);
  const hoy = () => A.hoyISO();
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(f || ''); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const SUB = '00 Pre-encargo y gestion comercial/00.3 Independencia y conflictos';
  const SERV_CONTA = [null, 'conta', 'revision', 'reconstruccion'];
  const AM_CONTA = { k: 'conta', tipo: 'Autorrevisión', t: 'La firma le lleva la contabilidad', como: 'El equipo revisaría registros que preparó la propia firma.', sal: 'El equipo de auditoría es distinto del que lleva la contabilidad; el cliente aprueba sus estados financieros y asume su responsabilidad; revisión del socio que no participó en la contabilidad.' };
  const llevaConta = a => { const c = A.cliDe(a.cliente_id); return c ? SERV_CONTA.includes(c.tipo_servicio || null) : a.origen === 'erp'; };
  const quitada = (I, k) => !!(I && I.quitadas && I.quitadas[k] && I.quitadas[k].motivo);
  const quitadasDe = (a, I) => llevaConta(a) && quitada(I, 'conta') ? [Object.assign({}, AM_CONTA, I.quitadas.conta)] : [];
  const faltasDe = r => { const resp = (r && r.resp) || {}; return { preg: PREG.flatMap(([g, l]) => l.filter(([k]) => !resp[k]).map(([k, q]) => [g, k, q])), det: PREG.some(([, l]) => l.some(([k]) => resp[k] === 'si')) && !String((r && r.detalle) || '').trim() }; };
  const btnConf = (f, hecho, heroe) => {
    const n = f.preg.length, por = PREG.map(([g, l]) => [g, l.filter(([k]) => f.preg.some(p => p[1] === k)).length]).filter(([, x]) => x).map(([g, x]) => `${g} ${x}`).join(', ');
    if (n) return { t: `Faltan ${n} por contestar`, ti: `Falta contestar ${n} ${n === 1 ? 'pregunta' : 'preguntas'} (${por}). Al tocarlo te dice cuáles`, off: true };
    if (f.det) return { t: 'Falta explicar el «Sí»', ti: 'Contestaste «Sí» en alguna: falta explicar por qué. Al tocarlo te dice dónde', off: true };
    return hecho ? { t: 'Volver a confirmar', ti: 'Guarda otra vez tus respuestas con la fecha de hoy', off: false } : { t: heroe ? 'Confirmar mi independencia' : 'Confirmo mi independencia', ti: 'Guarda tus respuestas y confirma tu independencia con la fecha de hoy', off: false };
  };
  const barraHtml = (g, l, gi) => `<div class="erp-masa-bar" data-in-bar="${gi}"><label class="erp-cv-todas" title="Marca todas las preguntas de ${esc(g)}; tócala otra vez para quitar las marcas"><input type="checkbox" class="erp-masa-mk" data-in-tb="${gi}"><span>Marcar todas · ${l.length}</span></label><button type="button" class="aud-btn" data-in-no="${gi}" title="Contesta «No» a las ${l.length} preguntas de ${esc(g)}">Todas «No» · ${l.length}</button></div>`;
  const PREG = [
    ['Interés propio', [
      ['ip1', '¿Tiene algún interés financiero directo o indirecto en el cliente o en sus subsidiarias o filiales?'],
      ['ip2', '¿Tiene algún interés financiero en la competencia principal, inversionistas o filiales del cliente?'],
      ['ip3', '¿Tiene alguna relación comercial con el cliente, sus funcionarios, directores o accionistas principales con fines de ganancia?'],
      ['ip4', '¿Le debe al cliente algún monto, fuera de lo normal de un cliente o de un préstamo en condiciones normales?'],
      ['ip5', '¿Tiene autoridad para firmar cheques del cliente?'],
    ]],
    ['Autorrevisión', [
      ['ar1', '¿Ha participado en la determinación de una política contable del cliente?'],
      ['ar2', '¿Ha participado en la elaboración de algún control del cliente?'],
      ['ar3', '¿Ha elaborado manuales o instrucciones del cliente que luego deba revisar?'],
      ['ar4', '¿Ha preparado registros contables o estados financieros del cliente en el período auditado?'],
      ['ar5', '¿Trabajó para el cliente en el pasado reciente con un papel importante en sus estados financieros?'],
    ]],
    ['Abogacía', [
      ['ab1', '¿Ha actuado en pleitos o discusiones legales con terceros a nombre del cliente?'],
      ['ab2', '¿Ha promocionado la compra de acciones del cliente?'],
      ['ab3', '¿Ha representado al cliente ante la SAT u otra autoridad en procedimientos legales o regulatorios?'],
    ]],
    ['Intimidación', [
      ['in1', '¿Ha sido amenazado con ser retirado del trabajo o presionado para cambiar conclusiones, reducir el alcance o los honorarios?'],
      ['in2', '¿Le han ofrecido incentivos inapropiados para influir en su trabajo?'],
    ]],
    ['Familiaridad', [
      ['fa1', '¿Es o fue promotor, director, funcionario o empleado del cliente?'],
      ['fa2', '¿Su cónyuge, hijos u otro familiar cercano trabaja o trabajó en un puesto administrativo o gerencial del cliente?'],
      ['fa3', '¿Recibió regalos u hospitalidad significativos del cliente?'],
    ]],
  ];
  const CONCL = [['independiente', 'Independiente'], ['salvaguardas', 'Independiente con salvaguardas'], ['no', 'No independiente: declinar o retirarse']];
  const yo = () => String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
  const miembroYo = a => (a.miembros || []).find(m => String(m.email || '').toLowerCase() === yo()) || null;
  const esPrincipal = a => M().jefe() || (miembroYo(a) || {}).rol === 'principal';
  const corto = a => { const c = A.cliDe(a.cliente_id), s = (c && (c.nombre_simplificado || A.nombreCli(c))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); const b = (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); return b.charAt(0).toUpperCase() + b.slice(1); };

  function aniosSocio(a) {
    const p = (a.miembros || []).find(m => m.rol === 'principal'); if (!p) return 0;
    const em = String(p.email || '').toLowerCase(), ys = new Set((E()._Z.auds || []).filter(x => String(x.cliente_id) === String(a.cliente_id) && (x.miembros || []).some(m => m.rol === 'principal' && String(m.email || '').toLowerCase() === em)).map(x => +x.anio));
    let n = 0, y = +a.anio; while (ys.has(y)) { n++; y--; } return n;
  }
  function pesoHon(a, c) {
    const act = (A.S.clientes || []).filter(x => x.estado !== false), tot = act.reduce((t, x) => t + (Number(x.cuota_mensual) || 0) * 12, 0) + (E()._Z.auds || []).filter(x => x.estado !== 'archivada' && !x.historica).reduce((t, x) => t + (Number(x.honorarios) || 0), 0);
    const mio = ((c && Number(c.cuota_mensual)) || 0) * 12 + (Number(a.honorarios) || 0);
    return tot > 0 ? Math.round(mio / tot * 1000) / 10 : null;
  }
  function amenazas(a, I) {
    const c = A.cliDe(a.cliente_id), out = [];
    if (llevaConta(a) && !quitada(I, 'conta')) out.push(Object.assign({ quitable: true }, AM_CONTA));
    const d = Z.deuda;
    if (d && d.total > 0.01) out.push({ k: 'deuda', tipo: 'Interés propio', t: `Honorarios vencidos en Cobros: ${A.Q(d.total)} (${d.l.length} ${d.l.length === 1 ? 'mes' : 'meses'})`, como: 'La firma podría querer cobrar antes que opinar con objetividad.', sal: 'Acordar el pago antes de emitir el informe o documentar por qué no afecta.' });
    const p = pesoHon(a, c);
    if (p != null && p >= 15) out.push({ k: 'peso', tipo: 'Interés propio', t: `Sus honorarios serían cerca del ${p} % de los ingresos de la firma (estimado con las cuotas de Cobros)`, como: 'Dependencia de los honorarios de un solo cliente.', sal: 'Revisión del encargo por un profesional externo antes de emitir la opinión.' });
    const n = aniosSocio(a);
    if (n >= 7) out.push({ k: 'socio', tipo: 'Familiaridad', t: `El socio lleva ${n} años seguidos con este cliente`, como: 'Relación larga con el cliente.', sal: 'Rotación del socio o revisión de control de calidad del encargo.' });
    Object.entries(I.m || {}).forEach(([em, r]) => PREG.forEach(([g, l]) => l.forEach(([k, q]) => { if ((r.resp || {})[k] === 'si') out.push({ k: 'm:' + em + ':' + k, tipo: g, t: `${r.nombre || em}: ${q.replace(/^¿|\?$/g, '')}`, como: r.detalle || '', sal: '' }); })));
    return out;
  }
  function estado(a, S) {
    const I = (S && S.indep) || {}, mm = (a.miembros || []).filter(m => m.rol !== 'lector'), conf = mm.filter(m => ((I.m || {})[String(m.email || '').toLowerCase()] || {}).fecha);
    return { n: mm.length, conf: conf.length, faltan: mm.filter(m => !conf.includes(m)).map(m => m.nombre || m.email), evaluada: !!(I.eval && I.eval.fecha), concl: I.eval && I.eval.concl, firmado: !!(I.doc && I.doc.ruta) };
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} }; Z.S.indep = Z.S.indep || {}; Z.S.indep.m = Z.S.indep.m || {};
    Z.deuda = null; const c = A.cliDe(a.cliente_id); if (c && A.deudaHon) { try { Z.deuda = await A.deudaHon(c); } catch (x) { Z.deuda = null; } }
  }
  async function guardar() {
    const a = Z.a;
    try {
      const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {}));
      Z.base = r.data.actualizado_en;
      if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() });
      if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null;
      return true;
    } catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir Independencia para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }

  async function wordIndep(a) {
    await A.cargarScript('/app/lib/jszip/jszip.min.js');
    const buf = await fetch('/app/auditos-datos/modelos/prop.docx').then(r => { if (!r.ok) throw new Error('No encontré la plantilla de la firma'); return r.arrayBuffer(); });
    const src = await window.JSZip.loadAsync(buf), zip = new window.JSZip(), I = Z.S.indep, X = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const F = '<w:rFonts w:ascii="Miriam Fixed" w:hAnsi="Miriam Fixed" w:cs="Miriam Fixed"/>', run = (x, b, sz) => `<w:r><w:rPr>${F}${b ? '<w:b/>' : ''}<w:sz w:val="${sz || 20}"/><w:szCs w:val="${sz || 20}"/></w:rPr><w:t xml:space="preserve">${X(x)}</w:t></w:r>`;
    const par = (inner, extra) => `<w:p><w:pPr><w:spacing w:after="80" w:line="276" w:lineRule="auto"/><w:jc w:val="both"/>${extra || ''}</w:pPr>${inner}</w:p>`;
    const tit = t => par(run(t, true, 22), '<w:spacing w:before="240" w:after="120"/>');
    const celda = (t, b, w) => `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/></w:tcPr><w:p><w:pPr><w:spacing w:after="0"/></w:pPr>${run(t, b, 16)}</w:p></w:tc>`;
    const tabla = (cab, filas, an) => `<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:tblBorders>${['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(k => `<w:${k} w:val="single" w:sz="4" w:space="0" w:color="808080"/>`).join('')}</w:tblBorders></w:tblPr><w:tblGrid>${an.map(w => `<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid><w:tr>${cab.map((c, k) => celda(c, true, an[k])).join('')}</w:tr>${filas.map(f => `<w:tr>${f.map((c, k) => celda(c, false, an[k])).join('')}</w:tr>`).join('')}</w:tbl>` + par('');
    const am = amenazas(a, I), qa = quitadasDe(a, I), ev = I.eval || {}, mm = (a.miembros || []).filter(m => m.rol !== 'lector');
    const cuerpo = [
      par(run('EVALUACIÓN DE INDEPENDENCIA Y CONFLICTOS DE INTERÉS', true, 24), '<w:jc w:val="center"/>'),
      par(run('(NIGC 1, NIA 220 y Código de Ética del IESBA)', false, 18), '<w:jc w:val="center"/><w:spacing w:after="240"/>'),
      par(run('Cliente: ', true) + run(a.entidad)), par(run('Ejercicio auditado: ', true) + run(a.anio)),
      tit('I. CONFIRMACIÓN DEL EQUIPO'),
      par(run('Cada miembro del equipo leyó la política de independencia de la firma y el Código de Ética y contestó el cuestionario de circunstancias y relaciones que pueden crear amenazas (interés propio, autorrevisión, abogacía, intimidación y familiaridad).')),
      tabla(['Nombre', 'Rol', 'Confirmó', 'Respuestas «Sí»'], mm.map(m => { const r = I.m[String(m.email || '').toLowerCase()] || {}; const si = PREG.flatMap(([, l]) => l).filter(([k]) => (r.resp || {})[k] === 'si').length; return [m.nombre || m.email, m.rol, r.fecha ? fdl(r.fecha) : 'Pendiente', r.fecha ? String(si) : '']; }), [3200, 1600, 1400, 1800]),
      tit('II. AMENAZAS IDENTIFICADAS Y SALVAGUARDAS'),
      am.length ? tabla(['Tipo', 'Descripción', 'Cómo afecta', 'Salvaguarda'], am.map(x => [x.tipo, x.t, x.como, (I.sal || {})[x.k] || x.sal]), [1300, 2600, 2000, 2600]) : par(run('No se identificaron amenazas a la independencia.')),
      qa.length ? par(run('Amenazas que el socio quitó y por qué', true), '<w:spacing w:before="160"/>') + tabla(['Tipo', 'Descripción', 'Por qué se quitó', 'Quitada por'], qa.map(x => [x.tipo, x.t, x.motivo, [x.por, x.fecha ? fdl(x.fecha) : ''].filter(Boolean).join(' · ')]), [1300, 2600, 3000, 1600]) : '',
      tit('III. CONCLUSIÓN DEL SOCIO DEL ENCARGO'),
      par(run('Conclusión: ', true) + run((CONCL.find(c => c[0] === ev.concl) || [, '__________'])[1])),
      ev.nota ? par(run(ev.nota)) : '',
      par(run('Fecha de la evaluación: ', true) + run(ev.fecha ? fdl(ev.fecha) : '__________')),
      par(run(''), '<w:spacing w:before="720"/>'), par(run('______________________________________')), par(run('Socio del encargo', true)),
      ...mm.filter(m => m.rol !== 'principal').map(m => par(run(''), '<w:spacing w:before="480"/>') + par(run('______________________________________')) + par(run(m.nombre || m.email, true))),
    ].join('');
    for (const n of Object.keys(src.files)) { const f = src.files[n]; if (f.dir) continue;
      if (n === 'word/document.xml') { const x = await f.async('string'), i = x.indexOf('<w:body>') + 8, k = x.lastIndexOf('<w:sectPr'); zip.file(n, x.slice(0, i) + cuerpo + x.slice(k)); }
      else zip.file(n, await f.async('uint8array')); }
    const blob = await zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', compression: 'DEFLATE' });
    const d = new Date(); return { blob, nombre: `00.3 Independencia ${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.docx` };
  }

  async function pintar(cn) {
    const T = 'Independencia y conflictos';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">00.3</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Va a Mis auditorías para escoger cuál trabajar">Ir a Mis auditorías</button></div></section></div>`; return; }
    dibujar(cn);
  }
  function dibujar(cn) {
    const a = Z.a, I = Z.S.indep, me = miembroYo(a), mio = me ? I.m[yo()] || {} : null, ed = E().puedeEditar(a), soc = esPrincipal(a) && a.estado !== 'archivada', st = estado(a, Z.S), am = amenazas(a, I), ev = I.eval || {};
    const conf = r => r && r.fecha;
    const sigK = !st.n ? null : me && !conf(mio) && ed ? 'conf' : !st.evaluada && soc ? (st.conf < st.n ? null : 'eval') : st.evaluada && !st.firmado && soc ? 'word' : null, qa = quitadasDe(a, I);
    const sig = sigK === 'conf' ? btnConf(faltasDe(mio), false, true) : sigK === 'eval' ? { t: 'Evaluar y concluir', ti: 'Da por evaluada la independencia con la conclusión escogida en «Evaluación del socio»; si falta escogerla, te dice dónde', off: false } : sigK === 'word' ? { t: 'Bajar el Word y subirlo firmado', ti: 'Baja a Descargas el Word de independencia para firmarlo; firmado, se sube con «Subir firmado»', off: false } : null;
    cn.innerHTML = A.encabezado('AuditOS', 'Independencia y conflictos') + `<div class="aud-app aud-in">
      <section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">00.3 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>${st.evaluada ? esc((CONCL.find(c => c[0] === st.concl) || [, 'Evaluada'])[1]) : 'Antes de aceptar el encargo'}</h2>
        <p>${st.conf} de ${st.n} del equipo confirmaron${st.faltan.length ? ' · falta: ' + esc(st.faltan.join(', ')) : ''} · ${am.length ? am.length + (am.length === 1 ? ' amenaza' : ' amenazas') : 'sin amenazas'}${st.evaluada ? ' · evaluada el ' + fdl(ev.fecha) : ''}${st.firmado ? ' · firmada' : ''}</p></div>
        <div class="aud-heroe-b aud-acc">${sig ? `<button type="button" class="aud-btn${sig.off ? '' : ' aud-oro'}" data-in-sig="${sigK}" ${sig.off ? 'aria-disabled="true"' : ''} title="${esc(sig.ti)}">${esc(sig.t)}</button>` : ''}</div></section>${window.MonterrosoAudQuien ? window.MonterrosoAudQuien.htmlIndep(a) : ''}
      ${me ? `<section class="aud-card" id="aud-in-mia"><h3>Mi confirmación</h3>${conf(mio) ? `<p><span class="aud-chip ok">Confirmada el ${fdl(mio.fecha)}</span></p>` : '<p class="m-texto-suave">Contesta cada pregunta (cuestionario AC-20). Si alguna es «Sí», explica abajo.</p>'}
        ${PREG.map(([g, l], gi) => `<details class="aud-ap-blq" data-in-sec="${gi}" ${conf(mio) ? '' : 'open'}><summary><b>${esc(g)}</b><span class="aud-chip ${l.some(([k]) => (mio.resp || {})[k] === 'si') ? 'medio' : ''}">${l.filter(([k]) => (mio.resp || {})[k]).length} de ${l.length}</span></summary>
          ${ed ? barraHtml(g, l, gi) : ''}<ol class="aud-ap-preg">${l.map(([k, q]) => `<li data-masa-fila><label style="display:flex;gap:8px;align-items:flex-start;cursor:${ed ? 'pointer' : 'default'}">${ed ? `<input type="checkbox" class="erp-masa-mk" data-in-mk="${k}" data-in-g="${gi}" aria-label="Marcar: ${esc(q)}" style="margin-top:2px">` : ''}<span>${esc(q)}</span></label><span class="aud-sn" role="radiogroup" aria-label="Respuesta">${[['no', 'No', 'Contesta «No» a esta pregunta'], ['si', 'Sí', 'Contesta «Sí»; luego explica abajo para que el socio la evalúe']].map(([v, t, ti]) => `<button type="button" role="radio" data-in-sn="${k}" data-v="${v}" aria-checked="${(mio.resp || {})[k] === v}" ${ed ? '' : 'disabled'} title="${ed ? ti : 'Solo ver: no estás en el equipo de esta auditoría'}">${t}</button>`).join('')}<input type="hidden" data-in-r="${k}" value="${esc((mio.resp || {})[k] || '')}"></span></li>`).join('')}</ol></details>`).join('')}
        <label class="erp-campo"><span>Si contestaste «Sí», explica (queda en la evaluación del socio)</span><textarea rows="2" data-in-det ${ed ? '' : 'disabled'}>${esc(mio.detalle || '')}</textarea></label>
        ${ed ? (() => { const b = btnConf(faltasDe(mio), !!conf(mio), false); return `<div class="aud-acc"><button type="button" class="m-btn m-btn-${conf(mio) || b.off ? 'secundario' : 'primario'} m-btn-sm" data-in-conf ${b.off ? 'aria-disabled="true"' : ''} title="${esc(b.ti)}">${esc(b.t)}</button></div>`; })() : ''}</section>` : ''}
      <section class="aud-card"><h3>El equipo</h3><div class="aud-cp-l">${(a.miembros || []).filter(m => m.rol !== 'lector').map(m => { const r = I.m[String(m.email || '').toLowerCase()] || {}, si = PREG.flatMap(([, l]) => l).filter(([k]) => (r.resp || {})[k] === 'si').length;
        return `<div class="aud-cp ${r.fecha ? (si ? 'curso' : 'ok') : ''}"><b>${esc((m.nombre || m.email || '?').slice(0, 2).toUpperCase())}</b><span><strong>${esc(m.nombre || m.email)}</strong><small>${esc(m.rol)} · ${r.fecha ? 'confirmó el ' + fdl(r.fecha) + (si ? ` · ${si} «Sí»` : ' · todo «No»') : 'falta confirmar'}</small></span></div>`; }).join('') || '<p class="m-texto-suave">La auditoría no tiene equipo.</p>'}</div></section>
      <section class="aud-card"><h3>Evaluación del socio</h3>
        <p class="m-texto-suave">Las amenazas salen solas de lo que ya sabe el ERP (si la firma le lleva la contabilidad según el tipo de servicio de su ficha, lo que debe en Cobros, cuánto pesan sus honorarios y los años seguidos del socio) y de los «Sí» del equipo. Cada una con su salvaguarda.</p>
        ${am.length ? am.map(x => `<div class="aud-in-am"><span class="aud-chip medio">${esc(x.tipo)}</span><b>${esc(x.t)}</b>${x.como ? `<small>${esc(x.como)}</small>` : ''}<label class="erp-campo"><span>Salvaguarda</span><textarea rows="2" data-in-sal="${esc(x.k)}" ${soc ? '' : 'disabled'}>${esc((I.sal || {})[x.k] != null ? I.sal[x.k] : x.sal)}</textarea></label>${x.quitable && soc ? `<div class="aud-acc"><button type="button" class="aud-btn" data-in-quitar="${esc(x.k)}" title="Quita esta amenaza de la evaluación; escribes por qué y el motivo queda en el Word">Quitar esta amenaza</button></div>` : ''}</div>`).join('') : '<p><span class="aud-chip ok">Sin amenazas identificadas</span></p>'}${qa.map(x => `<div class="aud-in-am"><span class="aud-chip">${esc(x.tipo)} · quitada</span><b>${esc(x.t)}</b><small>Quitada${x.por ? ' por ' + esc(x.por) : ''}${x.fecha ? ' el ' + fdl(x.fecha) : ''}: ${esc(x.motivo)}</small>${soc ? `<div class="aud-acc"><button type="button" class="aud-btn" data-in-volver="${esc(x.k)}" title="Vuelve a poner esta amenaza en la evaluación">Volver a ponerla</button></div>` : ''}</div>`).join('')}
        <div class="erp-campos-2"><label class="erp-campo"><span>Conclusión</span><select data-in-concl ${soc ? '' : 'disabled'}><option value="">—</option>${CONCL.map(([k, t]) => `<option value="${k}" ${ev.concl === k ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label><label class="erp-campo"><span>Nota</span><input data-in-nota value="${esc(ev.nota || '')}" ${soc ? '' : 'disabled'}></label></div>
        <div class="aud-acc">${soc ? `<button type="button" class="m-btn m-btn-${st.evaluada ? 'secundario' : 'primario'} m-btn-sm" data-in-eval title="${st.evaluada ? 'Guarda los cambios de la conclusión y las salvaguardas' : 'Guarda la conclusión y la da por evaluada con la fecha de hoy'}">${st.evaluada ? 'Guardar la evaluación' : 'Dar por evaluada'}</button>` : ''}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-in-word title="Baja a Descargas el Word de independencia para firmarlo">Word para firmar</button>${soc && a.carpeta ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-in-subir title="Sube el documento firmado a 00.3 de su carpeta">${st.firmado ? 'Cambiar el firmado' : 'Subir firmado'}</button>` : ''}${I.doc && I.doc.ruta ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-in-ver title="Abre el documento firmado para verlo">Ver el firmado</button>' : ''}</div>
        ${st.evaluada ? `<p class="m-texto-suave">Evaluada el ${fdl(ev.fecha)}${ev.por ? ' por ' + esc(ev.por) : ''}.</p>` : ''}</section></div>`;
    enlazar(cn);
  }
  function leerForm(cn) {
    const I = Z.S.indep, me = miembroYo(Z.a);
    if (me && cn.querySelector('[data-in-r]')) { const r = I.m[yo()] = I.m[yo()] || {}; r.resp = r.resp || {}; cn.querySelectorAll('[data-in-r]').forEach(s => { r.resp[s.dataset.inR] = s.value; }); const d = cn.querySelector('[data-in-det]'); if (d) r.detalle = d.value.trim(); }
    I.sal = I.sal || {}; cn.querySelectorAll('[data-in-sal]').forEach(t => { I.sal[t.dataset.inSal] = t.value; });
    const c = cn.querySelector('[data-in-concl]'); if (c && !c.disabled) { I.eval = I.eval || {}; I.eval.concl = c.value; I.eval.nota = cn.querySelector('[data-in-nota]').value.trim(); }
  }
  function enlazar(cn) {
    const a = Z.a, I = Z.S.indep, q = s => cn.querySelector(s);
    cn.querySelectorAll('[data-in-sn]').forEach(bt => bt.addEventListener('click', () => { const g = bt.parentElement, s = g.querySelector('[data-in-r]'); s.value = bt.dataset.v; g.querySelectorAll('[data-in-sn]').forEach(x => x.setAttribute('aria-checked', String(x === bt))); s.dispatchEvent(new Event('change')); }));
    cn.querySelectorAll('[data-in-r]').forEach(s => s.addEventListener('change', () => { leerForm(cn); const sum = s.closest('details').querySelector('summary .aud-chip'), l = PREG.find(([, x]) => x.some(([k]) => k === s.dataset.inR))[1], r = I.m[yo()].resp; sum.textContent = `${l.filter(([k]) => r[k]).length} de ${l.length}`; sum.classList.toggle('medio', l.some(([k]) => r[k] === 'si')); ponerBotones(cn); }));
    if (q('[data-in-det]')) q('[data-in-det]').addEventListener('input', () => { leerForm(cn); ponerBotones(cn); });
    enlazarMasa(cn);
    const confirmar = async b => {
      if (Z.ocupado) return; leerForm(cn); const r = I.m[yo()], f = faltasDe(r);
      if (f.preg.length || f.det) { avisoFaltas(cn, f); return; }
      const me = miembroYo(a), ant = { fecha: r.fecha, nombre: r.nombre, rol: r.rol }; Z.ocupado = true; if (b) b.disabled = true;
      Object.assign(r, { fecha: hoy(), nombre: me.nombre || me.email, rol: me.rol });
      try { if (await guardar()) { A.aviso('Independencia confirmada.'); quieto(cn); } else Object.keys(ant).forEach(k => { if (ant[k] === undefined) delete r[k]; else r[k] = ant[k]; }); }
      finally { Z.ocupado = false; if (b && b.isConnected) b.disabled = false; }
    };
    if (q('[data-in-sig]')) q('[data-in-sig]').addEventListener('click', ev => { const b = ev.currentTarget, k = b.dataset.inSig; if (k === 'conf') { confirmar(b); return; } const d = q(k === 'eval' ? '[data-in-eval]' : '[data-in-word]'); if (d) d.click(); });
    if (q('[data-in-conf]')) q('[data-in-conf]').addEventListener('click', ev => confirmar(ev.currentTarget));
    if (q('[data-in-eval]')) q('[data-in-eval]').addEventListener('click', async () => {
      leerForm(cn); const st = estado(a, Z.S);
      if (!I.eval || !I.eval.concl) { avisoIr('Falta la conclusión', '<p>Escoge la conclusión de la evaluación (independiente, con salvaguardas o no independiente) en «Evaluación del socio».</p>', 'Ir a la conclusión', 'Cierra este aviso y te lleva a la conclusión', q('[data-in-concl]')); return; }
      const hacer = async () => { I.eval.fecha = I.eval.fecha || hoy(); I.eval.por = A.iniciales(); if (await guardar()) { A.aviso('Evaluación guardada.'); quieto(cn); } };
      if (st.conf < st.n && !st.evaluada) A.confirmar('¿Darla por evaluada así?', `Falta que confirmen: ${st.faltan.join(', ')}.`, 'Darla por evaluada', hacer); else hacer();
    });
    if (q('[data-in-word]')) q('[data-in-word]').addEventListener('click', async ev => { const b = ev.currentTarget; b.disabled = true; leerForm(cn); try { const w = await wordIndep(a); A.bajarArchivo(w.blob, w.nombre); A.aviso('Word en Descargas: ' + w.nombre, 8000); } catch (x) { A.aviso('No se pudo armar el Word: ' + x.message, 8000); } b.disabled = false; });
    if (q('[data-in-subir]')) q('[data-in-subir]').addEventListener('click', () => {
      const L = window.MonterrosoAudLegal, pa = L && L.pedirArchivo ? L.pedirArchivo : fn => { const i = document.createElement('input'); i.type = 'file'; i.addEventListener('change', () => { if (i.files[0]) fn(i.files[0]); }); i.click(); };
      pa(async file => {
        const ext = (String(file.name).split('.').pop() || 'pdf').toLowerCase(), d = new Date(), nombre = `00.3 Independencia ${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)} Firmado.${ext}`;
        try { const sub = a.carpeta && a.carpeta.v === 2 ? SUB : 'Originales'; const r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return; leerForm(cn); I.doc = r; if (await guardar()) { A.aviso('Guardado en ' + (sub === SUB ? '00.3' : 'Originales') + ': ' + r.nombre, 7000); dibujar(cn); } }
        catch (x) { A.aviso('No se pudo subir: ' + (x.message || x), 9000); }
      });
    });
    if (q('[data-in-ver]')) q('[data-in-ver]').addEventListener('click', () => { if (window.MonterrosoAudLegal) window.MonterrosoAudLegal.verDoc(I.doc); });
    cn.querySelectorAll('[data-in-quitar]').forEach(b => b.addEventListener('click', () => hojaQuitar(cn, b.dataset.inQuitar)));
    cn.querySelectorAll('[data-in-volver]').forEach(b => b.addEventListener('click', async () => {
      if (Z.ocupado) return; leerForm(cn); const k = b.dataset.inVolver, ant = I.quitadas && I.quitadas[k]; if (!ant) return;
      delete I.quitadas[k]; Z.ocupado = true; b.disabled = true;
      try { if (await guardar()) { A.aviso('La amenaza volvió a la evaluación.'); quieto(cn); } else I.quitadas[k] = ant; } finally { Z.ocupado = false; if (b.isConnected) b.disabled = false; }
    }));
  }
  function quieto(cn) { const se = document.scrollingElement || document.documentElement, y = se.scrollTop; dibujar(cn); se.scrollTop = y; }
  function irA(el) { if (!el) return; const d = el.closest('details'); if (d) d.open = true; el.scrollIntoView({ block: 'center' }); if (el.focus) el.focus({ preventScroll: true }); }
  function avisoIr(tit, cuerpo, txt, ti, el) {
    const f = A.abrirHoja(tit, `<div class="erp-hoja-cuerpo">${cuerpo}</div>`, `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-in-ir title="${esc(ti)}">${esc(txt)}</button>`);
    const b = f.querySelector('[data-in-ir]'); b.focus({ preventScroll: true });
    b.addEventListener('click', () => { f.remove(); irA(el); });
  }
  function avisoFaltas(cn, f) {
    const n = f.preg.length;
    if (!n) { avisoIr('Falta explicar el «Sí»', '<p>Contestaste «Sí» en alguna pregunta: explica por qué en el cuadro de abajo del cuestionario, para que el socio la evalúe.</p>', 'Ir a la explicación', 'Cierra este aviso y te lleva al cuadro para explicar', cn.querySelector('[data-in-det]')); return; }
    const gs = PREG.map(([g, l]) => [g, l.length, l.filter(([k]) => f.preg.some(p => p[1] === k)).length]).filter(x => x[2]);
    avisoIr('Falta contestar', `<p>Para confirmar tu independencia falta contestar ${n} ${n === 1 ? 'pregunta' : 'preguntas'} del cuestionario AC-20${f.det ? ' y explicar el «Sí»' : ''}:</p><ul>${gs.map(([g, t, x]) => `<li><b>${esc(g)}</b>: ${x === t ? (t === 1 ? 'falta la pregunta' : `faltan las ${t}`) : `faltan ${x} de ${t}`}</li>`).join('')}</ul><p class="m-texto-suave">Si ninguna aplica en una sección, «Todas «No»» la contesta de una vez.</p>`, 'Ir a la primera', 'Cierra este aviso y te lleva a la primera pregunta sin contestar', cn.querySelector(`[data-in-sn="${f.preg[0][1]}"]`));
  }
  function ponerBotones(cn) {
    const r = Z.S.indep.m[yo()], f = faltasDe(r), hecho = !!(r && r.fecha), aria = (e, off) => { if (off) e.setAttribute('aria-disabled', 'true'); else e.removeAttribute('aria-disabled'); };
    const s = cn.querySelector('[data-in-sig="conf"]'); if (s) { const b = btnConf(f, false, true); s.textContent = b.t; s.title = b.ti; s.classList.toggle('aud-oro', !b.off); aria(s, b.off); }
    const c = cn.querySelector('[data-in-conf]'); if (c) { const b = btnConf(f, hecho, false); c.textContent = b.t; c.title = b.ti; c.classList.toggle('m-btn-primario', !b.off && !hecho); c.classList.toggle('m-btn-secundario', b.off || hecho); aria(c, b.off); }
  }
  function ponerResp(cn, k, v) { const s = cn.querySelector(`[data-in-r="${k}"]`); if (!s) return; s.value = v; s.parentElement.querySelectorAll('[data-in-sn]').forEach(x => x.setAttribute('aria-checked', String(x.dataset.v === v))); }
  function chipSec(cn, gi) { const d = cn.querySelector(`[data-in-sec="${gi}"]`), sum = d && d.querySelector('summary .aud-chip'); if (!sum) return; const l = PREG[gi][1], r = (Z.S.indep.m[yo()] || {}).resp || {}; sum.textContent = `${l.filter(([k]) => r[k]).length} de ${l.length}`; sum.classList.toggle('medio', l.some(([k]) => r[k] === 'si')); }
  function enlazarMasa(cn) {
    const MK = new Set(), I = Z.S.indep;
    const barra = gi => {
      const bar = cn.querySelector(`[data-in-bar="${gi}"]`); if (!bar) return; const [g, l] = PREG[gi], n = l.length, s = l.filter(([k]) => MK.has(k)).length;
      const tb = bar.querySelector('[data-in-tb]'), no = bar.querySelector('[data-in-no]');
      tb.checked = s === n; tb.indeterminate = s > 0 && s < n;
      no.textContent = s ? `«No» a marcadas · ${s}` : `Todas «No» · ${n}`; no.title = s ? `Contesta «No» a ${s === 1 ? 'la pregunta marcada' : `las ${s} preguntas marcadas`} de ${g}` : `Contesta «No» a las ${n} preguntas de ${g}`;
      l.forEach(([k]) => { const e = cn.querySelector(`[data-in-mk="${k}"]`); if (e) { e.checked = MK.has(k); const li = e.closest('li'); if (li) li.classList.toggle('erp-masa-on', e.checked); } });
    };
    cn.querySelectorAll('[data-in-mk]').forEach(e => e.addEventListener('change', () => { if (e.checked) MK.add(e.dataset.inMk); else MK.delete(e.dataset.inMk); barra(+e.dataset.inG); }));
    cn.querySelectorAll('[data-in-tb]').forEach(e => e.addEventListener('change', () => { const gi = +e.dataset.inTb; PREG[gi][1].forEach(([k]) => { if (e.checked) MK.add(k); else MK.delete(k); }); barra(gi); }));
    cn.querySelectorAll('[data-in-no]').forEach(b => b.addEventListener('click', () => {
      const gi = +b.dataset.inNo, [g, l] = PREG[gi], sel = l.filter(([k]) => MK.has(k)), ks = (sel.length ? sel : l).map(([k]) => k), r = (I.m[yo()] || {}).resp || {}, conSi = ks.filter(k => r[k] === 'si');
      const hacer = () => { ks.forEach(k => { ponerResp(cn, k, 'no'); MK.delete(k); }); leerForm(cn); barra(gi); chipSec(cn, gi); ponerBotones(cn); };
      if (conSi.length) A.confirmar('¿Cambiar los «Sí» a «No»?', `En ${esc(g)} ${conSi.length === 1 ? 'hay 1 pregunta contestada' : `hay ${conSi.length} preguntas contestadas`} «Sí»:</p><ul>${conSi.map(k => `<li>${esc(l.find(x => x[0] === k)[1])}</li>`).join('')}</ul><p>Pasan a «No» junto con las demás.`, 'Cambiar a «No»', hacer); else hacer();
    }));
  }
  function hojaQuitar(cn, k) {
    const I = Z.S.indep, x = AM_CONTA;
    const f = A.abrirHoja('Quitar la amenaza', `<div class="erp-hoja-cuerpo"><p><b>${esc(x.tipo)}:</b> ${esc(x.t)}.</p><p class="m-texto-suave">Escribe por qué no aplica a esta auditoría. Queda en «Evaluación del socio» y en el Word de independencia.</p><label class="erp-campo"><span>Por qué se quita</span><textarea rows="3" data-in-qm></textarea></label></div>`, '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-in-qok title="Quita la amenaza y guarda el motivo con tus iniciales y la fecha de hoy">Quitar la amenaza</button>');
    const t = f.querySelector('[data-in-qm]'); t.focus({ preventScroll: true });
    f.querySelector('[data-in-qok]').addEventListener('click', async ev => {
      const b = ev.currentTarget, m = t.value.trim(); if (b.disabled) return; if (!m) { A.aviso('Escribe por qué se quita la amenaza.'); t.focus({ preventScroll: true }); return; }
      b.disabled = true; leerForm(cn); I.quitadas = I.quitadas || {}; const ant = I.quitadas[k]; I.quitadas[k] = { motivo: m, por: A.iniciales(), fecha: hoy() };
      if (await guardar()) { f.remove(); A.aviso('Amenaza quitada: el motivo queda en el Word.'); quieto(cn); } else { if (ant) I.quitadas[k] = ant; else delete I.quitadas[k]; if (b.isConnected) b.disabled = false; }
    });
  }
  function iniciar(api) { A = api; }
  return { iniciar, pintar, estado, amenazas, quitadasDe, wordIndep, PREG, _Z: Z };
})();
