window.MonterrosoAudCalidad = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, cola: null, anio: null, tab: 'cue', dom: '', fe: '', q: '', fm: 'pend', qm: '', sel: new Set() };
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc;
  const IN = () => window.MonterrosoAudInt;
  const VS = () => window.MonterrosoAudVis;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const T = 'Calidad del área de auditoría interna';
  const DOM = [['I', 'Propósito de la auditoría interna'], ['II', 'Ética y profesionalismo'], ['III', 'Gobierno de la auditoría interna'], ['IV', 'Gestión de la auditoría interna'], ['V', 'Desempeño de los servicios de auditoría']];
  const PREG = [
    ['p1', 'I', 'Dominio I · Propósito', 'El propósito de la auditoría interna está escrito en el estatuto y lo conocen el comité y la gerencia.'],
    ['p2', 'I', 'Dominio I · Propósito', 'La gerencia ve la auditoría interna como apoyo para crear, proteger y mantener el valor de la entidad, no solo como revisión.'],
    ['p3', 'I', 'Dominio I · Propósito', 'El trabajo del año dio aseguramiento y consejo independientes y objetivos, basados en los riesgos de la entidad.'],
    ['n1.1', 'II', 'Principio 1 · Norma 1.1', 'El equipo actúa con honestidad y comunica lo que encontró aunque sea incómodo para la gerencia.'],
    ['n1.2', 'II', 'Principio 1 · Norma 1.2', 'El equipo conoce y cumple el código de ética y las políticas de conducta de la entidad.'],
    ['n2.1', 'II', 'Principio 2 · Norma 2.1', 'Cada auditor firmó su declaración de independencia y objetividad del año.'],
    ['n2.2', 'II', 'Principio 2 · Norma 2.2', 'Nadie revisó un área que manejó o de la que fue responsable en los últimos 12 meses.'],
    ['n2.3', 'II', 'Principio 2 · Norma 2.3', 'Los conflictos o limitaciones a la objetividad se informaron por escrito a quien corresponde.'],
    ['n3.1', 'II', 'Principio 3 · Norma 3.1', 'El equipo tiene los conocimientos que piden las áreas del plan, o se buscó apoyo cuando faltaron.'],
    ['n3.2', 'II', 'Principio 3 · Norma 3.2', 'Cada auditor cumplió sus horas de formación profesional continua del año.'],
    ['n4.2', 'II', 'Principio 4 · Norma 4.2', 'Cada revisión tomó en cuenta el riesgo, la importancia y la complejidad del área, con el cuidado debido.'],
    ['n4.3', 'II', 'Principio 4 · Norma 4.3', 'Se aplicó escepticismo profesional: se pidió evidencia y no solo explicaciones.'],
    ['n5.1', 'II', 'Principio 5 · Norma 5.1', 'La información de la entidad se usa solo para el trabajo de auditoría.'],
    ['n5.2', 'II', 'Principio 5 · Norma 5.2', 'Los papeles de trabajo y la información confidencial están protegidos y con acceso restringido.'],
    ['n6.1', 'III', 'Principio 6 · Norma 6.1', 'El mandato de la auditoría interna (qué puede revisar y con qué autoridad) está definido y aprobado.'],
    ['n6.2', 'III', 'Principio 6 · Norma 6.2', 'El estatuto de auditoría interna está aprobado por el comité o la junta y se revisó este año.'],
    ['n6.3', 'III', 'Principio 6 · Norma 6.3', 'La junta y la gerencia dan acceso libre a registros, personas y lugares.'],
    ['n7.1', 'III', 'Principio 7 · Norma 7.1', 'El responsable de auditoría interna reporta al comité o a la junta y no depende de las áreas que revisa.'],
    ['n7.2', 'III', 'Principio 7 · Norma 7.2', 'El responsable de auditoría interna tiene la preparación y la experiencia que pide el puesto.'],
    ['n8.1', 'III', 'Principio 8 · Norma 8.1', 'Hubo reuniones con el comité o la junta en el año, con acta o constancia.'],
    ['n8.2', 'III', 'Principio 8 · Norma 8.2', 'Se informó al comité si las personas, las horas y el presupuesto alcanzan para el plan.'],
    ['n8.3', 'III', 'Principio 8 · Norma 8.3', 'Existe un programa de aseguramiento y mejora de la calidad y sus resultados se informan al comité cada año.'],
    ['n8.4', 'III', 'Principio 8 · Norma 8.4', 'La evaluación externa de calidad se hizo en los últimos 5 años, por alguien independiente y calificado.'],
    ['n9.1', 'IV', 'Principio 9 · Norma 9.1', 'El equipo conoce cómo se gobierna la entidad, cómo maneja sus riesgos y qué controles tiene.'],
    ['n9.2', 'IV', 'Principio 9 · Norma 9.2', 'Hay una estrategia de auditoría interna escrita y alineada con los objetivos de la entidad.'],
    ['n9.3', 'IV', 'Principio 9 · Norma 9.3', 'Hay una forma de trabajo escrita (programas, papeles e informes) y el equipo la usa.'],
    ['n9.4', 'IV', 'Principio 9 · Norma 9.4', 'El plan anual sale de una evaluación de riesgos documentada y lo aprobó el comité.'],
    ['n9.5', 'IV', 'Principio 9 · Norma 9.5', 'Se coordina con quienes también revisan (auditoría externa, cumplimiento, riesgos) para no repetir trabajo.'],
    ['n10.2', 'IV', 'Principio 10 · Norma 10.2', 'Las horas y las personas se asignan según el riesgo de cada área.'],
    ['n10.3', 'IV', 'Principio 10 · Norma 10.3', 'Se usan herramientas tecnológicas adecuadas para el trabajo y el análisis de datos.'],
    ['n11.1', 'IV', 'Principio 11 · Norma 11.1', 'Se informa a la gerencia y a las áreas con regularidad sobre el avance y los riesgos.'],
    ['n11.5', 'IV', 'Principio 11 · Norma 11.5', 'Cuando la gerencia aceptó un riesgo mayor de lo tolerable, se habló con ella y se informó al comité.'],
    ['n12.1', 'IV', 'Principio 12 · Norma 12.1', 'Se hace esta autoevaluación cada año y se supervisa cada revisión mientras se hace.'],
    ['n12.2', 'IV', 'Principio 12 · Norma 12.2', 'Hay indicadores de desempeño de la auditoría interna y se miden.'],
    ['n12.3', 'IV', 'Principio 12 · Norma 12.3', 'El responsable revisa y aprueba los papeles de trabajo de cada revisión.'],
    ['n13.1', 'V', 'Principio 13 · Norma 13.1', 'Cada revisión se avisó al área con su objetivo, alcance y fechas (salvo las sorpresa).'],
    ['n13.2', 'V', 'Principio 13 · Norma 13.2', 'Cada revisión empezó con una evaluación de los riesgos del área.'],
    ['n13.3', 'V', 'Principio 13 · Norma 13.3', 'El objetivo, el alcance y los criterios de cada revisión están escritos antes de empezar.'],
    ['n13.6', 'V', 'Principio 13 · Norma 13.6', 'Cada revisión tiene su programa de trabajo aprobado.'],
    ['n14.1', 'V', 'Principio 14 · Norma 14.1', 'La evidencia obtenida es suficiente, confiable y tiene que ver con lo que se revisa.'],
    ['n14.3', 'V', 'Principio 14 · Norma 14.3', 'Cada hallazgo tiene condición, criterio, causa y efecto, y se calificó su importancia.'],
    ['n14.4', 'V', 'Principio 14 · Norma 14.4', 'Cada hallazgo tiene recomendación y un plan de acción acordado con responsable y fecha.'],
    ['n14.6', 'V', 'Principio 14 · Norma 14.6', 'Los papeles de trabajo están completos, ordenados y respaldan las conclusiones.'],
    ['n15.1', 'V', 'Principio 15 · Norma 15.1', 'Los informes salieron a tiempo, con una conclusión clara y a quien corresponde.'],
    ['n15.2', 'V', 'Principio 15 · Norma 15.2', 'Se da seguimiento a los planes de acción hasta confirmar que se cumplieron.']
  ];
  const IDS = PREG.map(p => p[0]);
  const RES = { c: ['ok', 'Cumple'], p: ['medio', 'Cumple en parte'], n: ['mal', 'No cumple'], na: ['', 'No aplica'] };
  const EACC = [['abierta', 'Abierta'], ['proceso', 'En proceso'], ['hecha', 'Cumplida']];
  const IR = { 'aud-planint': 'Plan anual', 'aud-visitas': 'Visitas e inspecciones', 'aud-ihal': 'Hallazgos y plan de acción', 'aud-iinf': 'Informes', 'aud-ctl': 'Control semanal y mensual' };
  const bt = (txt, data, title, cls, extra) => `<button type="button" class="m-btn ${cls || 'm-btn-secundario'} m-btn-sm" ${data} title="${esc(title)}" ${extra || ''}>${txt}</button>`;
  const lapiz = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
  const icPdf = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>';
  const icBus = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  const btL = (data, title) => `<button type="button" class="m-icono-btn aud-qa-lapiz" ${data} title="${esc(title)}" aria-label="${esc(title)}">${lapiz}</button>`;
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se ? se.scrollTop : 0; fn(); if (se) se.scrollTop = y; };
  const ed = () => !!(Z.a && E().puedeEditar(Z.a));
  const pad = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const fdl = f => /^\d{4}-\d{2}-\d{2}/.test(String(f || '')) ? String(f).slice(0, 10).split('-').reverse().join('/') : '';
  const hoy = () => A.hoyISO();
  const ahora = () => { const d = new Date(); return iso(d) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
  const pl = (n, u, v) => `${n} ${n === 1 ? u : v}`;
  const pc = (a, b) => b ? Math.round(a * 100 / b) : null;
  const nl = s => esc(s).replace(/\n/g, '<br>');
  const clon = o => JSON.parse(JSON.stringify(o));
  const quien = () => (A.S.yo && A.S.yo.usuario) || A.iniciales();
  const miembros = a => (a.miembros || []).filter(m => m && m.email && m.rol !== 'lector');
  const masAnios = (f, n) => { const [y, m, d] = String(f).slice(0, 10).split('-').map(Number), x = new Date(y + n, m - 1, d); return iso(x); };
  const domTxt = d => (DOM.find(x => x[0] === d) || [d, ''])[1];

  const QA = (S, y) => { const x = IN().I(S), c = x.calidad = x.calidad || {}, k = String(y), q = c[k] = c[k] || {}; q.r = q.r || {}; q.reab = Array.isArray(q.reab) ? q.reab : []; return q; };
  const extDe = (S, y) => { const c = IN().I(S).calidad || {}, ks = Object.keys(c).filter(k => /^\d{4}$/.test(k) && +k <= y && c[k] && c[k].ext && c[k].ext.f).sort(); return ks.length ? c[ks[ks.length - 1]].ext : null; };
  const cuenta = (X, ids) => { const t = { c: 0, p: 0, n: 0, na: 0, sin: 0 }; ids.forEach(id => { const v = (X.r[id] || {}).v; if (RES[v]) t[v]++; else t.sin++; }); const ap = t.c + t.p + t.n; t.pct = ap ? Math.round((t.c + t.p / 2) * 100 / ap) : null; return t; };
  const conc = pct => pct == null ? null : pct >= 85 ? ['ok', 'Se ajusta en general'] : pct >= 60 ? ['medio', 'Se ajusta parcialmente'] : ['mal', 'No se ajusta'];
  const lvlC = pct => pct == null ? '' : pct >= 85 ? 'ok' : pct >= 60 ? 'medio' : 'mal';
  const lvlI = pct => pct == null ? ['', 'Sin datos'] : pct >= 90 ? ['ok', 'Bien'] : pct >= 70 ? ['medio', 'Atender'] : ['mal', 'Bajo'];
  const accEst = a => a.est === 'hecha' ? ['ok', 'Cumplida'] : a.f && a.f < hoy() ? ['mal', 'Vencida'] : a.est === 'proceso' ? ['medio', 'En proceso'] : ['medio', 'Abierta'];
  const acciones = X => PREG.filter(p => X.r[p[0]] && X.r[p[0]].acc && X.r[p[0]].acc.t).map(p => ({ p, o: X.r[p[0]], a: X.r[p[0]].acc }));

  function indic(S, y) {
    const X = IN().I(S), h = hoy(), yh = +h.slice(0, 4), mh = +h.slice(5, 7), ys = String(y), corte = y < yh ? 12 : y === yh ? mh - 1 : 0, out = [];
    const VV = ((X.vis || {}).v || []), P = X.plan || { it: {} }, py = IN().anioDe(S, Z.a);
    if (py === y) {
      const VH = VV.filter(v => v.estado === 'hecha' && String(v.f).slice(0, 4) === ys); let tot = 0, toca = 0, hecho = 0;
      IN().vivos(S).forEach(u => ((P.it[u.id] || {}).m || []).forEach(m => { tot++; if (m > corte) return; toca++; if (VH.some(v => +String(v.f).slice(5, 7) === m && (v.areas || []).includes(u.id))) hecho++; }));
      out.push({ n: 'Plan anual cumplido', pct: pc(hecho, toca), val: toca ? pc(hecho, toca) + ' %' : '—', det: !tot ? 'No hay plan anual armado' : toca ? `${hecho} de ${pl(toca, 'revisión que ya tocaba', 'revisiones que ya tocaban')} · ${tot} en el año` : `${pl(tot, 'revisión', 'revisiones')} en el año; todavía no toca ninguna`, ir: 'aud-planint' });
    } else out.push({ n: 'Plan anual cumplido', pct: null, val: '—', det: `El plan anual de esta auditoría es de ${py}`, ir: 'aud-planint' });
    const VA = VV.filter(v => v.estado !== 'cancelada' && String(v.f).slice(0, 4) === ys), VT = VA.filter(v => v.f < h), VD = VT.filter(v => v.estado === 'hecha');
    out.push({ n: 'Visitas hechas a tiempo', pct: pc(VD.length, VT.length), val: VT.length ? pc(VD.length, VT.length) + ' %' : '—', det: !VA.length ? 'No hay visitas programadas en el año' : VT.length ? `${VD.length} de ${pl(VT.length, 'visita que ya tocaba', 'visitas que ya tocaban')}${VT.length - VD.length ? ` · ${VT.length - VD.length} sin hacer` : ''}` : 'Todavía no toca ninguna visita', ir: 'aud-visitas' });
    const HV = (X.hal || []).filter(x => !x.q), HY = HV.filter(x => String(x.fecha || x.en || '').slice(0, 4) === ys), HP = HY.filter(x => (x.acc || []).some(c => !c.q && c.accion && c.resp && c.fecha));
    out.push({ n: 'Hallazgos con plan de acción', pct: pc(HP.length, HY.length), val: HY.length ? pc(HP.length, HY.length) + ' %' : '—', det: HY.length ? `${HP.length} de ${pl(HY.length, 'hallazgo', 'hallazgos')} del año con acción, responsable y fecha` : 'No hay hallazgos en el año', ir: 'aud-ihal' });
    const AC = HV.flatMap(x => (x.acc || []).filter(c => !c.q && c.estado !== 'aceptado' && c.fecha && String(c.fecha).slice(0, 4) === ys && c.fecha < h)), AT = AC.filter(c => c.estado === 'implementado' && (!c.impl || c.impl <= c.fecha));
    out.push({ n: 'Acciones cumplidas a tiempo', pct: pc(AT.length, AC.length), val: AC.length ? pc(AT.length, AC.length) + ' %' : '—', det: AC.length ? `${AT.length} de ${pl(AC.length, 'acción que ya vencía', 'acciones que ya vencían')}` : 'Ninguna acción vencía todavía en el año', ir: 'aud-ihal' });
    const II = X.inf || {}, enY = p => !!p && String(p.en || '').slice(0, 4) === ys, trim = y < yh ? 4 : y === yh ? Math.floor((mh - 1) / 3) : 0;
    const nA = Object.values(II.area || {}).filter(i => i && enY(i.papel)).length, nC = Object.keys(II.comite || {}).filter(k => k.startsWith(ys + '-') && II.comite[k] && II.comite[k].papel).length, nAn = II.anual && enY(II.anual.papel) ? 1 : 0, nM = Object.entries((X.ctl || {}).mes || {}).filter(([k, m]) => k.startsWith(ys + '-') && m && m.pdf).length;
    out.push({ n: 'Informes emitidos', pct: trim ? pc(Math.min(nC, trim), trim) : null, val: String(nA + nC + nAn + nM), det: `${nA} por área · ${nC} al comité${trim ? ` de ${pl(trim, 'trimestre cerrado', 'trimestres cerrados')}` : ''} · ${pl(nM, 'mensual', 'mensuales')} · anual: ${nAn ? 'sí' : 'no'}`, ir: 'aud-iinf' });
    const CT = X.ctl || {}, CA = (CT.c || []).filter(c => !c.q);
    if (!CA.length) out.push({ n: 'Meses de control cerrados', pct: null, val: '—', det: 'No hay controles semanales o mensuales', ir: 'aud-ctl' });
    else {
      const d0 = CA.map(c => c.desde || String(c.en || '').slice(0, 10)).filter(Boolean).sort()[0] || ys + '-01-01', m0 = +d0.slice(0, 4) < y ? 1 : +d0.slice(0, 4) > y ? 13 : +d0.slice(5, 7); let toca = 0, cer = 0;
      for (let m = m0; m <= corte; m++) { toca++; if (((CT.mes || {})[`${ys}-${pad(m)}`] || {}).cerrado) cer++; }
      out.push({ n: 'Meses de control cerrados', pct: pc(cer, toca), val: toca ? `${cer} de ${toca}` : '—', det: toca ? `${pl(cer, 'mes cerrado', 'meses cerrados')} de los que ya terminaron` : 'Todavía no termina ningún mes con controles', ir: 'aud-ctl' });
    }
    return out;
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    const otra = !Z.a || Z.a.id !== a.id;
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} }; IN().I(Z.S);
    if (otra) { Z.tab = 'cue'; Z.dom = ''; Z.fe = ''; Z.q = ''; Z.fm = 'pend'; Z.qm = ''; Z.sel = new Set(); Z.anio = IN().anioDe(Z.S, a); }
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };
  const cerrarH = f => { const fo = f.closest('.erp-hoja-fondo'); (fo || f).remove(); };

  const heroe = (eti, h2, p, extra) => `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">${eti}</span><h2>${h2}</h2><p>${p}</p></div>${extra ? `<div class="aud-heroe-b">${extra}</div>` : ''}</section>`;
  async function pintar(cn) {
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a && a.enfoque === 'interna') await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    const ir = '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-aud-ir="aud-auditorias" title="Abre la lista de tus auditorías">Ir a Mis auditorías</button>';
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app">${heroe('M ONE Assurance', 'Abre una auditoría', 'Escoge en «Mis auditorías» la de M ONE Assurance (auditoría interna) que vas a trabajar.', ir)}</div>`; return; }
    if (a.enfoque !== 'interna') { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app">${heroe('M ONE Assurance', 'Esta auditoría es externa', 'La autoevaluación de calidad es de M ONE Assurance, la auditoría interna. Abre la auditoría interna del cliente en «Mis auditorías».', ir)}</div>`; return; }
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="aud-app aud-qa" data-qa></div>';
    dibujar(cn); enlazar(cn);
  }

  const kp = (l, v, s, cls) => `<div class="aud-card aud-kpi ${cls || ''}"><span class="aud-eti">${l}</span><b>${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  function dibujar(cn) {
    const S = Z.S, a = Z.a, y = Z.anio, X = QA(S, y), e2 = ed(), ab = e2 && !X.apr, R = cuenta(X, IDS), C = conc(R.pct), AC = acciones(X), pend = AC.filter(z => z.a.est !== 'hecha'), venc = pend.filter(z => z.a.f && z.a.f < hoy());
    const cab = heroe(`M ONE Assurance · ${esc(a.entidad)}`, T, 'La autoevaluación anual del propio trabajo de auditoría interna con las Normas Globales de Auditoría Interna del IIA (2024). Es la parte interna del programa de aseguramiento y mejora de la calidad (normas 8.3 y 12.1): se contesta el cuestionario, se revisan los indicadores de la propia auditoría, se arma el plan de mejora y se lleva al comité.');
    const nav = `<div class="aud-qa-nav">${bt('‹ Anterior', 'data-qa-anio="-1"', 'Va al año anterior')}<b>Año ${esc(y)}</b>${bt('Siguiente ›', 'data-qa-anio="1"', 'Va al año siguiente')}${X.apr ? `<span class="aud-chip ok">Aprobada por ${esc(X.apr.por)} el ${esc(fdl(X.apr.en))}</span>` : '<span class="aud-chip medio">Sin aprobar</span>'}</div>`;
    const kpis = `<div class="aud-kpis">${kp('Conformidad general', R.pct == null ? '—' : R.pct + ' %', R.sin ? `Faltan ${pl(R.sin, 'pregunta', 'preguntas')}` : 'Cuestionario completo', R.sin ? 'aud-qa-k-av' : '')}${kp('Conclusión', C ? `<span class="aud-chip ${C[0]} aud-qa-concl">${esc(C[1])}</span>` : '—', C && R.sin ? 'Provisional: falta contestar' : 'Escala del IIA')}${kp('Contestadas', `${IDS.length - R.sin} de ${IDS.length}`, `${R.c} cumple · ${R.p} en parte · ${R.n} no cumple · ${R.na} no aplica`)}${kp('Plan de mejora', pl(pend.length, 'abierta', 'abiertas'), venc.length ? pl(venc.length, 'vencida', 'vencidas') : AC.length ? `${AC.length - pend.length} cumplidas` : 'Sin acciones', venc.length ? 'aud-qa-k-av' : '')}</div>`;
    const tabs = [['cue', `Cuestionario (${IDS.length})`], ['ind', 'Indicadores'], ['res', 'Resultado y firma'], ['mej', `Plan de mejora (${AC.length})`]];
    const ch = `<div class="erp-chips aud-qa-tabs" role="tablist" aria-label="Partes de la autoevaluación">${tabs.map(([k, n]) => `<button type="button" class="m-chip" role="tab" aria-selected="${Z.tab === k}" aria-pressed="${Z.tab === k}" data-qa-tab="${k}" title="Abre «${esc(n.replace(/ \(\d+\)$/, ''))}»">${esc(n)}</button>`).join('')}</div>`;
    const cuerpo = Z.tab === 'ind' ? htmlInd(S, y) : Z.tab === 'res' ? htmlRes(S, y, X, e2) : Z.tab === 'mej' ? htmlMej(X, ab) : htmlCue(X, ab);
    cn.querySelector('[data-qa]').innerHTML = cab + nav + kpis + htmlExt(S, y, e2) + ch + cuerpo + (e2 ? '' : '<p class="m-texto-suave">Solo ver: no eres parte del equipo o tu rol es «Solo ver».</p>');
    filtrar(cn);
  }

  function htmlExt(S, y, e2) {
    const x = extDe(S, y), h = hoy(); let cls, txt;
    if (!x) { cls = 'mal'; txt = 'No hay evaluación externa registrada'; }
    else { const v = masAnios(x.f, 5); if (v < h) { cls = 'mal'; txt = `Venció el ${fdl(v)}: hay que hacerla`; } else if (v <= masAnios(h, 1)) { cls = 'medio'; txt = `Vence el ${fdl(v)}: hay que programarla`; } else { cls = 'ok'; txt = `Vigente hasta el ${fdl(v)}`; } }
    return `<section class="aud-card aud-qa-ext"><div class="aud-qa-cab"><h3>Evaluación externa de calidad</h3>${e2 ? (x ? btL('data-qa-ext', 'Cambia la fecha y quién hizo la última evaluación externa') : bt('Anotar la última', 'data-qa-ext', 'Anota la fecha y quién hizo la última evaluación externa', 'm-btn-primario')) : ''}</div><p class="m-texto-suave">La norma 8.4 pide una evaluación externa al menos cada 5 años, hecha por alguien independiente y calificado. Esta autoevaluación no la reemplaza.</p><div class="aud-qa-ext-f"><span class="aud-chip ${cls}">${esc(txt)}</span>${x ? `<small>Última: ${esc(fdl(x.f))}${x.quien ? ' · ' + esc(x.quien) : ''}${x.res ? ' · ' + esc(x.res) : ''}</small>` : ''}</div></section>`;
  }

  function htmlCue(X, ab) {
    const FD = [['', 'Todos'], ...DOM.map(([d]) => [d, 'Dominio ' + d])], FE = [['', 'Todas'], ['sin', 'Sin contestar'], ['mal', 'No cumple o en parte']];
    const L = PREG.filter(p => { const v = (X.r[p[0]] || {}).v; return (!Z.dom || p[1] === Z.dom) && (!Z.fe || (Z.fe === 'sin' ? !RES[v] : v === 'p' || v === 'n')); });
    const filtros = `<div class="aud-qa-filtros"><label class="erp-buscar-local aud-qa-q">${icBus}<span class="sr-only">Buscar pregunta o norma</span><input type="search" data-qa-q value="${esc(Z.q)}" placeholder="Buscar pregunta o norma" autocomplete="off"></label><div class="erp-chips" role="group" aria-label="Dominio">${FD.map(([k, n]) => `<button type="button" class="m-chip" aria-pressed="${Z.dom === k}" data-qa-dom="${k}" title="${k ? 'Muestra solo el dominio ' + k + ': ' + esc(domTxt(k)) : 'Muestra todos los dominios'}">${esc(n)}</button>`).join('')}</div><div class="erp-chips" role="group" aria-label="Respuesta">${FE.map(([k, n]) => `<button type="button" class="m-chip" aria-pressed="${Z.fe === k}" data-qa-fe="${k}" title="Muestra ${esc(n.toLowerCase())}">${esc(n)}</button>`).join('')}</div></div>`;
    const masa = ab && L.length ? `<div class="aud-qa-masa"><label><input type="checkbox" data-qa-todas> Marcar todas</label>${Z.sel.size ? `<span>${pl(Z.sel.size, 'marcada', 'marcadas')}</span>${bt('Marcar como Cumple', 'data-qa-mv="c"', 'Contesta «Cumple» en las preguntas marcadas')}${bt('Marcar como No aplica', 'data-qa-mv="na"', 'Contesta «No aplica» en las preguntas marcadas')}${bt('Quitar la respuesta', 'data-qa-mq', 'Deja sin contestar las preguntas marcadas; las acciones de mejora se quedan')}` : ''}</div>` : '';
    const grupos = DOM.map(([d, n]) => { const l = L.filter(p => p[1] === d); if (!l.length) return ''; const t = cuenta(X, PREG.filter(p => p[1] === d).map(p => p[0])); return `<div class="aud-qa-g" data-qa-g><h4>Dominio ${d} · ${esc(n)} <span class="aud-chip ${lvlC(t.pct)}">${t.pct == null ? 'Sin contestar' : t.pct + ' %'}</span></h4>${l.map(p => filaP(p, X, ab)).join('')}</div>`; }).join('');
    return `<section class="aud-card"><div class="aud-qa-cab"><h3>Cuestionario por dominio</h3></div><p class="m-texto-suave">Cada pregunta lleva su principio o norma. «No cumple» y «Cumple en parte» piden un comentario y una acción de mejora con responsable y fecha.</p>${filtros}${masa}${grupos || '<p class="m-texto-suave">No hay preguntas con ese filtro.</p>'}<p class="m-texto-suave" data-qa-nada hidden>No hay preguntas con esa búsqueda.</p></section>`;
  }
  function filaP(p, X, ab) {
    const [id, , ref, tx] = p, o = X.r[id] || {}, r = RES[o.v], ac = o.acc && o.acc.t && (o.v === 'p' || o.v === 'n') ? o.acc : null;
    return `<div class="aud-qa-fila" data-qa-fila>${ab ? `<label class="aud-qa-c"><input type="checkbox" data-qa-sel="${esc(id)}" ${Z.sel.has(id) ? 'checked' : ''} aria-label="Marcar: ${esc(tx)}"></label>` : '<span class="aud-qa-c"></span>'}<div class="aud-qa-t"><b>${esc(tx)}</b><small>${esc(ref)}${o.resp ? ' · responsable: ' + esc(o.resp) : ''}${o.por ? ` · ${esc(o.porN || o.por)} el ${esc(fdl(o.en))}` : ''}</small>${o.ev ? `<small class="aud-qa-n">${esc(o.ev)}</small>` : ''}${ac ? `<small class="aud-qa-n">Acción de mejora: ${esc(ac.t)} · ${esc(ac.resp || 'sin responsable')} · ${esc(fdl(ac.f) || 'sin fecha')}</small>` : ''}</div><div class="aud-qa-acc">${r ? `<span class="aud-chip ${r[0]}">${r[1]}</span>` : '<span class="aud-chip">Sin contestar</span>'}${btL(`data-qa-ed="${esc(id)}"`, ab ? 'Contesta o cambia esta pregunta' : 'Ve la respuesta de esta pregunta')}</div></div>`;
  }

  function htmlInd(S, y) {
    const L = indic(S, y);
    return `<section class="aud-card"><div class="aud-qa-cab"><h3>Indicadores de la propia auditoría · ${esc(y)}</h3></div><p class="m-texto-suave">Salen solos de lo registrado en el plan anual, las visitas, el control semanal y mensual, los hallazgos y los informes. Solo cuenta lo que ya tocaba a la fecha. Bien: 90 % o más · Atender: de 70 % a 89 % · Bajo: menos de 70 %.</p>${L.map(i => { const lv = lvlI(i.pct); return `<div class="aud-qa-fila"><span class="aud-qa-c"><span class="aud-chip ${lv[0]}">${lv[1]}</span></span><div class="aud-qa-t"><b>${esc(i.n)}</b><small>${esc(i.det)}</small></div><div class="aud-qa-acc"><b class="aud-qa-val">${esc(i.val)}</b>${bt('Abrir', `data-aud-ir="${i.ir}"`, `Abre «${IR[i.ir]}»`)}</div></div>`; }).join('')}</section>`;
  }

  function htmlRes(S, y, X, e2) {
    const R = cuenta(X, IDS), C = conc(R.pct);
    const barra = pct => `<span class="aud-qa-barra ${lvlC(pct)}" aria-hidden="true"><i style="width:${pct == null ? 0 : pct}%"></i></span>`;
    const filaD = (n, t, gen) => `<div class="aud-qa-fila aud-qa-dom${gen ? ' aud-qa-gen' : ''}"><span class="aud-qa-c"></span><div class="aud-qa-t"><b>${esc(n)}</b><small>${t.c} cumple · ${t.p} en parte · ${t.n} no cumple · ${t.na} no aplica${t.sin ? ` · ${t.sin} sin contestar` : ''}</small>${barra(t.pct)}</div><div class="aud-qa-acc"><b class="aud-qa-val">${t.pct == null ? '—' : t.pct + ' %'}</b>${conc(t.pct) ? `<span class="aud-chip ${conc(t.pct)[0]}">${conc(t.pct)[1]}</span>` : '<span class="aud-chip">Sin contestar</span>'}</div></div>`;
    const dom = `<section class="aud-card"><div class="aud-qa-cab"><h3>Conformidad por dominio</h3></div>${DOM.map(([d, n]) => filaD(`Dominio ${d} · ${n}`, cuenta(X, PREG.filter(p => p[1] === d).map(p => p[0])))).join('')}${filaD('General', R, true)}<p class="m-texto-suave">«Cumple» vale 1, «Cumple en parte» vale la mitad y «No aplica» no cuenta. Se ajusta en general: 85 % o más · Se ajusta parcialmente: de 60 % a 84 % · No se ajusta: menos de 60 %.</p></section>`;
    const con = `<section class="aud-card"><div class="aud-qa-cab"><h3>Conclusión del año</h3>${e2 && !X.apr ? (X.com ? btL('data-qa-com', 'Cambia el comentario general') : bt('Escribir el comentario', 'data-qa-com', 'Escribe el comentario general de la autoevaluación para el comité')) : ''}</div><div class="aud-qa-ext-f">${C ? `<span class="aud-chip ${C[0]} aud-qa-concl">${esc(C[1])}</span>` : '<span class="aud-chip">Sin contestar</span>'}${C && R.sin ? `<small>Provisional: faltan ${pl(R.sin, 'pregunta', 'preguntas')}</small>` : ''}</div>${X.com ? `<p class="aud-qa-n">${esc(X.com)}</p>` : '<p class="m-texto-suave">Sin comentario general.</p>'}</section>`;
    const re = X.reab.length ? `<p class="m-texto-suave">Reabierta ${X.reab.map(r => `por ${esc(r.por)} el ${esc(fdl(r.en))}`).join('; ')}.</p>` : '';
    const fir = `<section class="aud-card"><div class="aud-qa-cab"><h3>Firma</h3><div class="aud-qa-bot">${e2 ? (X.apr ? bt('Reabrir', 'data-qa-reabrir', 'Quita la aprobación para poder cambiar las respuestas') : bt('Aprobar', 'data-qa-aprobar', 'Aprueba la autoevaluación del año con tu nombre y la fecha de hoy', 'm-btn-primario')) : ''}</div></div>${X.apr ? `<div class="aud-qa-ext-f"><span class="aud-chip ok">Aprobada</span><small>Por ${esc(X.apr.por)} el ${esc(fdl(X.apr.en))}${X.apr.pct != null ? ` · conformidad ${esc(X.apr.pct)} %` : ''}</small></div>` : '<p class="m-texto-suave">Al aprobarla quedan tu nombre y la fecha, y ya no se cambian las respuestas hasta reabrirla.</p>'}${re}</section>`;
    const pdf = `<section class="aud-card"><div class="aud-qa-cab"><h3>Informe para el comité</h3><div class="aud-qa-bot"><button type="button" class="m-btn m-btn-salida m-btn-sm" data-qa-pdf data-salida="pdf" title="Arma el informe de autoevaluación en PDF con el membrete de la firma y lo guarda en la carpeta de la auditoría (05.4)">${icPdf}Guardar el PDF</button></div></div><p class="m-texto-suave">${X.pdf ? `PDF guardado: ${esc(X.pdf.nombre || '')} · ${esc(X.pdf.porN || X.pdf.por || '')} el ${esc(fdl(X.pdf.en))}.` : 'Lleva el resultado por dominio, la conclusión, los indicadores, el plan de mejora, la evaluación externa y el cuestionario completo.'}${X.apr ? '' : ' Todavía no está aprobada: sale como borrador.'}</p></section>`;
    return dom + con + fir + pdf;
  }

  function htmlMej(X, ab) {
    const AC = acciones(X), F = [['pend', 'Pendientes'], ['hecha', 'Cumplidas'], ['', 'Todas']], q = nrm(Z.qm);
    const L = AC.filter(z => (!Z.fm || (Z.fm === 'hecha' ? z.a.est === 'hecha' : z.a.est !== 'hecha')) && (!q || nrm([z.a.t, z.a.resp, z.p[2], z.p[3]].join(' ')).includes(q)));
    return `<section class="aud-card"><div class="aud-qa-cab"><h3>Plan de mejora</h3></div><p class="m-texto-suave">Las acciones salen de las preguntas que no cumplen o cumplen en parte. Se cambian con el lápiz de cada una.</p><div class="aud-qa-filtros">${AC.length > 12 ? `<label class="erp-buscar-local aud-qa-q">${icBus}<span class="sr-only">Buscar acción o responsable</span><input type="search" data-qa-qm value="${esc(Z.qm)}" placeholder="Buscar acción o responsable" autocomplete="off"></label>` : ''}<div class="erp-chips" role="group" aria-label="Estado">${F.map(([k, n]) => `<button type="button" class="m-chip" aria-pressed="${Z.fm === k}" data-qa-fm="${k}" title="Muestra las acciones ${esc(n.toLowerCase())}">${esc(n)}</button>`).join('')}</div></div>${L.map(z => { const e = accEst(z.a); return `<div class="aud-qa-fila"><span class="aud-qa-c"><span class="aud-chip ${e[0]}">${e[1]}</span></span><div class="aud-qa-t"><b>${esc(z.a.t)}</b><small>${esc(z.p[2])} · ${esc(z.p[3])}</small><small>${esc(z.a.resp || 'Sin responsable')} · ${z.a.f ? 'fecha límite ' + esc(fdl(z.a.f)) : 'sin fecha'}${z.a.est === 'hecha' && z.a.hecha ? ' · cumplida el ' + esc(fdl(z.a.hecha)) : ''}</small></div><div class="aud-qa-acc">${btL(`data-qa-ed="${esc(z.p[0])}"`, ab ? 'Cambia esta acción de mejora' : 'Ve esta acción de mejora')}</div></div>`; }).join('') || `<p class="m-texto-suave">${AC.length ? 'No hay acciones con ese filtro.' : 'Todavía no hay acciones de mejora.'}</p>`}</section>`;
  }

  function filtrar(cn) {
    const raiz = cn.querySelector('[data-qa]'); if (!raiz) return;
    const q = nrm(Z.q); let vis = 0;
    raiz.querySelectorAll('[data-qa-g]').forEach(g => { let n = 0; g.querySelectorAll('[data-qa-fila]').forEach(r => { r.hidden = !!q && !nrm(r.textContent).includes(q); if (!r.hidden) n++; }); g.hidden = !n; vis += n; });
    const nada = raiz.querySelector('[data-qa-nada]'); if (nada) nada.hidden = !(q && !vis && raiz.querySelector('[data-qa-g]'));
    const td = raiz.querySelector('[data-qa-todas]'); if (td) { const ids = visibles(raiz); td.checked = !!ids.length && ids.every(id => Z.sel.has(id)); }
  }
  const visibles = raiz => [...raiz.querySelectorAll('[data-qa-sel]')].filter(x => !x.closest('[data-qa-fila]').hidden && !x.closest('[data-qa-g]').hidden).map(x => x.dataset.qaSel);

  function hojaPreg(cn, id) {
    const S = Z.S, y = Z.anio, X = QA(S, y), p = PREG.find(x => x[0] === id); if (!p) return;
    const o = X.r[id] || {}, ac = o.acc || {}, ab = ed() && !X.apr, dis = ab ? '' : 'disabled', M = miembros(Z.a).map(m => m.nombre || m.email);
    const opc = v => `<option value="${esc(v)}">`;
    const f = A.abrirHoja(`${p[2]} · ${y}`, `<div class="erp-hoja-cuerpo aud-qa-h">
      ${X.apr ? `<p class="erp-rtu-avisos">La autoevaluación de ${esc(y)} está aprobada: para cambiarla, reábrela en «Resultado y firma».</p>` : ''}
      <p><b>${esc(p[3])}</b></p><p class="m-texto-suave">Dominio ${esc(p[1])} · ${esc(domTxt(p[1]))}</p>
      <fieldset class="aud-qa-res"><legend>Resultado</legend>${['c', 'p', 'n', 'na'].map(k => `<label><input type="radio" name="qa-v" value="${k}" ${o.v === k ? 'checked' : ''} ${dis}><span>${RES[k][1]}</span></label>`).join('')}</fieldset>
      <div class="erp-campos-2"><label class="erp-campo aud-qa-ancho"><span>Evidencia o comentario</span><textarea rows="3" data-q="ev" placeholder="Qué se revisó, qué documento lo respalda o por qué no se cumple" ${dis}>${esc(o.ev || '')}</textarea></label>
      <label class="erp-campo"><span>Responsable</span><input data-q="resp" list="aud-qa-dl" value="${esc(o.resp || '')}" placeholder="Quién responde por esta norma" ${dis}></label></div>
      <div class="aud-qa-accw" data-qa-accw><h4>Acción de mejora</h4><div class="erp-campos-2">
      <label class="erp-campo aud-qa-ancho"><span>Qué se va a hacer</span><textarea rows="2" data-q="at" ${dis}>${esc(ac.t || '')}</textarea></label>
      <label class="erp-campo"><span>Responsable de la acción</span><input data-q="ar" list="aud-qa-dl" value="${esc(ac.resp || '')}" ${dis}></label>
      <label class="erp-campo"><span>Fecha límite</span><input type="date" data-q="af" value="${esc(ac.f || '')}" ${dis}></label>
      <label class="erp-campo"><span>Estado</span><select data-q="ae" ${dis}>${EACC.map(([k, n]) => `<option value="${k}" ${(ac.est || 'abierta') === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div></div>
      <datalist id="aud-qa-dl">${M.map(opc).join('')}</datalist>
      ${o.por ? `<p class="m-texto-suave">Contestó ${esc(o.porN || o.por)} el ${esc(fdl(o.en))}.</p>` : ''}</div>`,
      `${ab && (o.v || ac.t) ? bt('Quitar la respuesta', 'data-h-quitar', 'Deja esta pregunta sin contestar y quita su acción de mejora') : ''}${ab ? bt('Guardar y seguir', 'data-h-sig', 'Guarda y abre la siguiente pregunta sin contestar') + bt('Guardar', 'data-h-ok', 'Guarda la respuesta de esta pregunta', 'm-btn-primario') : ''}`);
    const w = f.querySelector('[data-qa-accw]'), vSel = () => (f.querySelector('[name="qa-v"]:checked') || {}).value || '';
    const sync = () => { w.hidden = !(vSel() === 'p' || vSel() === 'n' || ac.t); }; sync();
    f.querySelectorAll('[name="qa-v"]').forEach(r => r.addEventListener('change', sync));
    const val = k => f.querySelector(`[data-q="${k}"]`).value.trim();
    const bq = f.querySelector('[data-h-quitar]'); if (bq) bq.addEventListener('click', () => A.confirmar('¿Quitar la respuesta?', 'La pregunta queda sin contestar y su acción de mejora se quita del plan.', 'Quitar', async () => { const ant = X.r[id]; delete X.r[id]; if (!(await enCola())) { X.r[id] = ant; return; } cerrarH(f); quieto(cn, () => dibujar(cn)); }));
    const guardarP = async b => {
      const v = vSel(), ev = val('ev'), at = val('at'), ar = val('ar'), af = val('af'), ae = f.querySelector('[data-q="ae"]').value;
      if (!v) { A.aviso('Escoge el resultado: Cumple, Cumple en parte, No cumple o No aplica.'); return false; }
      if ((v === 'p' || v === 'n') && !ev) { A.aviso('Escribe el comentario: por qué no se cumple del todo.'); f.querySelector('[data-q="ev"]').focus(); return false; }
      if ((v === 'p' || v === 'n') && (!at || !ar || !af)) { A.aviso('Completa la acción de mejora: qué se va a hacer, quién y para cuándo.'); (f.querySelector(`[data-q="${!at ? 'at' : !ar ? 'ar' : 'af'}"]`)).focus(); return false; }
      b.disabled = true;
      const ant = X.r[id] ? clon(X.r[id]) : null, nuevo = { v, ev, resp: val('resp'), por: A.iniciales(), porN: quien(), en: ahora() };
      if (at) nuevo.acc = { t: at, resp: ar, f: af, est: ae, hecha: ae === 'hecha' ? (ac.est === 'hecha' && ac.hecha ? ac.hecha : hoy()) : '', en: ac.en || ahora() };
      X.r[id] = nuevo;
      if (!(await enCola())) { if (ant) X.r[id] = ant; else delete X.r[id]; b.disabled = false; return false; }
      cerrarH(f); quieto(cn, () => dibujar(cn)); return true;
    };
    const bo = f.querySelector('[data-h-ok]'); if (bo) bo.addEventListener('click', () => guardarP(bo));
    const bs = f.querySelector('[data-h-sig]'); if (bs) bs.addEventListener('click', async () => {
      if (!(await guardarP(bs))) return;
      const i = IDS.indexOf(id), sig = IDS.slice(i + 1).concat(IDS.slice(0, i)).find(k => !RES[(X.r[k] || {}).v]);
      if (sig) hojaPreg(cn, sig); else A.aviso('Ya están contestadas todas las preguntas.', 5000);
    });
  }

  function hojaExt(cn) {
    const S = Z.S, y = Z.anio, X = QA(S, y), x = extDe(S, y) || { f: '', quien: '', res: '', nota: '' };
    const f = A.abrirHoja('Última evaluación externa de calidad', `<div class="erp-hoja-cuerpo"><p class="m-texto-suave">La hace una persona o firma independiente y calificada, al menos cada 5 años (norma 8.4).</p><div class="erp-campos-2">
      <label class="erp-campo"><span>Fecha del informe</span><input type="date" data-x="f" value="${esc(x.f || '')}"></label>
      <label class="erp-campo"><span>Quién la hizo</span><input data-x="quien" value="${esc(x.quien || '')}" placeholder="Firma o persona"></label>
      <label class="erp-campo"><span>Resultado</span><select data-x="res">${[['', '— Sin anotar —'], ['Se ajusta en general', 'Se ajusta en general'], ['Se ajusta parcialmente', 'Se ajusta parcialmente'], ['No se ajusta', 'No se ajusta']].map(([k, n]) => `<option value="${esc(k)}" ${x.res === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="erp-campo aud-qa-ancho"><span>Nota</span><textarea rows="2" data-x="nota">${esc(x.nota || '')}</textarea></label></div></div>`,
      bt('Guardar', 'data-x-ok', 'Guarda la evaluación externa', 'm-btn-primario'));
    f.querySelector('[data-x-ok]').addEventListener('click', async ev => {
      const b = ev.currentTarget, v = {}; f.querySelectorAll('[data-x]').forEach(i => { v[i.dataset.x] = i.value.trim(); });
      if (!v.f) { A.aviso('Escribe la fecha de la evaluación externa.'); return; }
      if (v.f > hoy()) { A.aviso('La fecha no puede ser después de hoy.'); return; }
      b.disabled = true; const ant = X.ext; X.ext = Object.assign(v, { por: A.iniciales(), en: ahora() });
      if (!(await enCola())) { if (ant) X.ext = ant; else delete X.ext; b.disabled = false; return; }
      cerrarH(f); quieto(cn, () => dibujar(cn));
    });
  }
  function hojaCom(cn) {
    const X = QA(Z.S, Z.anio), R = cuenta(X, IDS), C = conc(R.pct);
    const base = X.com || (C ? `La autoevaluación de ${Z.anio} da una conformidad general de ${R.pct} %: ${C[1].toLowerCase()} a las Normas Globales de Auditoría Interna.` : '');
    const f = A.abrirHoja(`Comentario general · ${Z.anio}`, `<div class="erp-hoja-cuerpo"><label class="erp-campo"><span>Lo que el comité debe saber de la autoevaluación</span><textarea rows="8" data-c-txt>${esc(base)}</textarea></label></div>`, `${X.com ? bt('Quitar', 'data-c-quita', 'Quita el comentario general') : ''}${bt('Guardar', 'data-c-ok', 'Guarda el comentario general', 'm-btn-primario')}`);
    const bq = f.querySelector('[data-c-quita]'); if (bq) bq.addEventListener('click', async () => { const ant = X.com; delete X.com; if (!(await enCola())) { X.com = ant; return; } cerrarH(f); quieto(cn, () => dibujar(cn)); });
    f.querySelector('[data-c-ok]').addEventListener('click', async ev => { const b = ev.currentTarget, v = f.querySelector('[data-c-txt]').value.trim(); if (!v) { A.aviso('El comentario está vacío.'); return; } b.disabled = true; const ant = X.com; X.com = v; if (!(await enCola())) { if (ant) X.com = ant; else delete X.com; b.disabled = false; return; } cerrarH(f); quieto(cn, () => dibujar(cn)); });
  }

  const docPdf = (tit, sub, cuerpo, fir) => `<div class="m-doc aud-mt-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>${tit}</h1><p>${sub}</p></div></header>${cuerpo}<div class="aud-mt-dfi aud-vi-dfi">${fir.map(([t, n]) => `<div><small>${esc(t)}</small><b>${esc(n || ' ')}</b></div>`).join('')}</div><p class="aud-mt-pie">Auditores & Consultores MONTERROSO · M ONE Assurance</p></div>`;
  async function guardarPdf(b) {
    const S = Z.S, a = Z.a, y = Z.anio, X = QA(S, y), R = cuenta(X, IDS), C = conc(R.pct), I = indic(S, y), AC = acciones(X), x = extDe(S, y);
    if (!a.carpeta && !A.DEMO) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    const tr = cs => `<tr>${cs.map(c => `<td>${c}</td>`).join('')}</tr>`;
    const extTx = x ? `La última evaluación externa fue el ${fdl(x.f)}${x.quien ? ', hecha por ' + esc(x.quien) : ''}${x.res ? ', con resultado «' + esc(x.res) + '»' : ''}. La siguiente vence el ${fdl(masAnios(x.f, 5))}.` : 'No hay evaluación externa registrada. La norma 8.4 pide una al menos cada 5 años.';
    const cuerpo = `<h2>Datos</h2><table><tbody>${tr(['Entidad', esc(a.entidad)])}${tr(['Año evaluado', esc(y)])}${tr(['Marco', 'Normas Globales de Auditoría Interna (IIA, 2024), normas 8.3, 8.4 y 12.1'])}${tr(['Estado', X.apr ? `Aprobada por ${esc(X.apr.por)} el ${esc(fdl(X.apr.en))}` : 'Sin aprobar (borrador)'])}</tbody></table>
      <h2>Conclusión</h2><p><b>${C ? esc(C[1]) : 'Sin contestar'}</b>${R.pct != null ? ` · conformidad general ${R.pct} %` : ''}${R.sin ? ` · provisional: faltan ${pl(R.sin, 'pregunta', 'preguntas')}` : ''}.</p>${X.com ? `<p>${nl(X.com)}</p>` : ''}<p>Escala: se ajusta en general con 85 % o más; se ajusta parcialmente de 60 % a 84 %; no se ajusta con menos de 60 %. «Cumple en parte» vale la mitad y «No aplica» no cuenta.</p>
      <h2>Conformidad por dominio</h2><table><thead><tr><th>Dominio</th><th>Cumple</th><th>En parte</th><th>No cumple</th><th>No aplica</th><th>Sin contestar</th><th>Conformidad</th></tr></thead><tbody>${DOM.map(([d, n]) => { const t = cuenta(X, PREG.filter(p => p[1] === d).map(p => p[0])); return tr([`${d} · ${esc(n)}`, t.c, t.p, t.n, t.na, t.sin, t.pct == null ? '—' : t.pct + ' %']); }).join('')}${tr(['<b>General</b>', R.c, R.p, R.n, R.na, R.sin, R.pct == null ? '—' : '<b>' + R.pct + ' %</b>'])}</tbody></table>
      <h2>Indicadores de la auditoría interna</h2><table><thead><tr><th>Indicador</th><th>Valor</th><th>Nivel</th><th>Detalle</th></tr></thead><tbody>${I.map(i => tr([esc(i.n), esc(i.val), lvlI(i.pct)[1], esc(i.det)])).join('')}</tbody></table>
      <h2>Plan de mejora</h2>${AC.length ? `<table><thead><tr><th>Norma</th><th>Acción</th><th>Responsable</th><th>Fecha límite</th><th>Estado</th></tr></thead><tbody>${AC.map(z => tr([esc(z.p[2]), esc(z.a.t), esc(z.a.resp || ''), esc(fdl(z.a.f)), accEst(z.a)[1]])).join('')}</tbody></table>` : '<p>No hay acciones de mejora.</p>'}
      <h2>Evaluación externa</h2><p>${extTx}</p>
      <h2>Cuestionario</h2><table><thead><tr><th>Norma</th><th>Pregunta</th><th>Resultado</th><th>Evidencia o comentario</th></tr></thead><tbody>${PREG.map(p => { const o = X.r[p[0]] || {}; return tr([esc(p[2]), esc(p[3]), RES[o.v] ? RES[o.v][1] : 'Sin contestar', esc(o.ev || '')]); }).join('')}</tbody></table>`;
    const html = docPdf('AUTOEVALUACIÓN DE CALIDAD DE LA AUDITORÍA INTERNA · M ONE ASSURANCE', `${esc(a.entidad)} · ${esc(y)}`, cuerpo, [['Elaboró', quien()], ['Aprobó', X.apr ? X.apr.por : ''], ['Recibió por el comité', '']]);
    b.disabled = true;
    try {
      const nombre = `Autoevaluación de calidad de auditoría interna ${VS().corto(a)} ${y}.pdf`, file = new File([await VS().aPdf(html)], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); X.pdf = { nombre, en: ahora(), por: A.iniciales(), porN: quien() }; await enCola(); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return; }
      const sub = a.carpeta.v === 2 ? '05 Informes y entregables/05.4 Carta a la gerencia' : 'Informe final', r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
      X.pdf = Object.assign({}, r, { en: ahora(), por: A.iniciales(), porN: quien() }); if (await enCola()) A.aviso('Guardado: ' + r.nombre, 8000);
    } catch (x2) { A.aviso('No se pudo armar el PDF: ' + (x2.message || x2), 9000); }
    finally { b.disabled = false; const cn = document.getElementById('contenido'); if (cn && cn.querySelector('[data-qa]')) quieto(cn, () => dibujar(cn)); }
  }

  async function masa(cn, v) {
    const X = QA(Z.S, Z.anio), ids = [...Z.sel], ant = {}; ids.forEach(id => { ant[id] = X.r[id] ? clon(X.r[id]) : null; });
    ids.forEach(id => { X.r[id] = Object.assign({}, X.r[id] || {}, { v, por: A.iniciales(), porN: quien(), en: ahora() }); });
    if (!(await enCola())) { ids.forEach(id => { if (ant[id]) X.r[id] = ant[id]; else delete X.r[id]; }); return; }
    Z.sel = new Set(); quieto(cn, () => dibujar(cn)); A.aviso(`${pl(ids.length, 'pregunta quedó', 'preguntas quedaron')} como «${RES[v][1]}».`, 5000);
  }

  function enlazar(cn) {
    const raiz = cn.querySelector('[data-qa]'); if (!raiz) return;
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b || b.disabled || !raiz.contains(b)) return; const ds = b.dataset, X = QA(Z.S, Z.anio);
      if (ds.qaTab) { Z.tab = ds.qaTab; quieto(cn, () => dibujar(cn)); return; }
      if (ds.qaAnio) { Z.anio += +ds.qaAnio; Z.sel = new Set(); quieto(cn, () => dibujar(cn)); return; }
      if (ds.qaDom !== undefined) { Z.dom = ds.qaDom; Z.sel = new Set(); quieto(cn, () => dibujar(cn)); return; }
      if (ds.qaFe !== undefined) { Z.fe = ds.qaFe; Z.sel = new Set(); quieto(cn, () => dibujar(cn)); return; }
      if (ds.qaFm !== undefined) { Z.fm = ds.qaFm; quieto(cn, () => dibujar(cn)); return; }
      if (ds.qaEd) { hojaPreg(cn, ds.qaEd); return; }
      if ('qaExt' in ds) { hojaExt(cn); return; }
      if ('qaCom' in ds) { hojaCom(cn); return; }
      if (ds.qaMv) { masa(cn, ds.qaMv); return; }
      if ('qaMq' in ds) { const ids = [...Z.sel]; A.confirmar(`¿Quitar la respuesta de ${pl(ids.length, 'pregunta', 'preguntas')}?`, 'Quedan sin contestar. Las acciones de mejora que tengan se quedan en el plan.', 'Quitar', async () => { const ant = {}; ids.forEach(id => { ant[id] = X.r[id] ? clon(X.r[id]) : null; const o = X.r[id]; if (!o) return; if (o.acc && o.acc.t) X.r[id] = { acc: o.acc }; else delete X.r[id]; }); if (!(await enCola())) { ids.forEach(id => { if (ant[id]) X.r[id] = ant[id]; else delete X.r[id]; }); return; } Z.sel = new Set(); quieto(cn, () => dibujar(cn)); }); return; }
      if ('qaAprobar' in ds) { const R = cuenta(X, IDS), C = conc(R.pct), sinAcc = PREG.filter(p => { const o = X.r[p[0]] || {}; return (o.v === 'p' || o.v === 'n') && !(o.acc && o.acc.t); }).length, falta = [R.sin ? pl(R.sin, 'pregunta sin contestar', 'preguntas sin contestar') : '', sinAcc ? pl(sinAcc, 'pregunta sin acción de mejora', 'preguntas sin acción de mejora') : ''].filter(Boolean);
        A.confirmar(`¿Aprobar la autoevaluación de ${Z.anio}?`, (falta.length ? `Todavía falta: ${falta.join(' y ')}. ` : '') + `${C ? `Resultado: ${C[1].toLowerCase()} (${R.pct} %). ` : ''}Queda con tu nombre y la fecha de hoy, y ya no se cambian las respuestas hasta reabrirla.`, 'Aprobar', async () => { X.apr = { por: quien(), ini: A.iniciales(), en: hoy(), pct: R.pct, concl: C ? C[1] : '' }; if (!(await enCola())) { delete X.apr; return; } Z.sel = new Set(); quieto(cn, () => dibujar(cn)); }); return; }
      if ('qaReabrir' in ds) { const ap = X.apr; A.confirmar(`¿Reabrir la autoevaluación de ${Z.anio}?`, `Se quita la aprobación de ${ap.por} del ${fdl(ap.en)} y se pueden cambiar las respuestas. Hay que aprobarla otra vez.`, 'Reabrir', async () => { delete X.apr; X.reab.push({ por: quien(), en: hoy(), antes: ap }); if (!(await enCola())) { X.apr = ap; X.reab.pop(); return; } quieto(cn, () => dibujar(cn)); }); return; }
      if ('qaPdf' in ds) { guardarPdf(b); return; }
    });
    raiz.addEventListener('change', e => {
      const t = e.target;
      if (t.matches('[data-qa-sel]')) { if (t.checked) Z.sel.add(t.dataset.qaSel); else Z.sel.delete(t.dataset.qaSel); quieto(cn, () => dibujar(cn)); return; }
      if (t.matches('[data-qa-todas]')) { visibles(raiz).forEach(id => { if (t.checked) Z.sel.add(id); else Z.sel.delete(id); }); quieto(cn, () => dibujar(cn)); }
    });
    raiz.addEventListener('input', e => {
      if (e.target.matches('[data-qa-q]')) { Z.q = e.target.value; filtrar(cn); return; }
      if (e.target.matches('[data-qa-qm]')) { Z.qm = e.target.value; const q = nrm(Z.qm); raiz.querySelectorAll('.aud-qa-fila').forEach(r => { r.hidden = !!q && !nrm(r.textContent).includes(q); }); }
    });
  }

  function estado(S) { const c = (S && S.int && S.int.calidad) || {}, L = Object.keys(c).filter(k => /^\d{4}$/.test(k)).map(k => c[k] || {}); return { autoevaluacion: L.some(q => Object.values(q.r || {}).some(o => o && o.v)), aprobada: L.some(q => !!q.apr), externa: L.some(q => !!(q.ext && q.ext.f)) }; }
  function iniciar(api) { A = api; }
  const MOD = { iniciar, pintar };
  window.MonterrosoAudVistas = window.MonterrosoAudVistas || {};
  window.MonterrosoAudVistas['aud-calidad'] = MOD;
  return { iniciar, pintar, estado, preguntas: () => PREG.map(p => ({ id: p[0], dominio: p[1], norma: p[2], texto: p[3] })), _Z: Z };
})();
