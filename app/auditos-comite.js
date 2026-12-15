window.MonterrosoAudComite = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, cola: null, per: null, celda: null };
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc;
  const IN = () => window.MonterrosoAudInt;
  const VS = () => window.MonterrosoAudVis;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const MC = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const IMP = ['', 'Muy bajo', 'Bajo', 'Moderado', 'Alto', 'Muy alto'];
  const PROB = ['', 'Rara', 'Poco probable', 'Posible', 'Probable', 'Casi segura'];
  const TRIM = [['T1', 'Primer trimestre', 1, 3], ['T2', 'Segundo trimestre', 4, 6], ['T3', 'Tercer trimestre', 7, 9], ['T4', 'Cuarto trimestre', 10, 12]];
  const EDADES = [['0–30 días', 0, 30], ['31–60 días', 31, 60], ['61–90 días', 61, 90], ['Más de 90 días', 91, Infinity]];
  const NIV = ['Alto', 'Medio', 'Bajo'];
  const T = 'Tablero del comité';
  const bt = (txt, data, title, cls, extra) => `<button type="button" class="m-btn ${cls || 'm-btn-secundario'} m-btn-sm" ${data} title="${esc(title)}" ${extra || ''}>${txt}</button>`;
  const lapiz = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
  const icPdf = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>';
  const btL = (data, title, dis) => `<button type="button" class="m-icono-btn aud-in-lapiz" ${data} title="${esc(title)}" aria-label="${esc(title)}" ${dis ? 'disabled' : ''}>${lapiz}</button>`;
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se ? se.scrollTop : 0; fn(); if (se) se.scrollTop = y; };
  const ed = () => !!(Z.a && E().puedeEditar(Z.a));
  const pad = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const dd = f => { const [y, m, d] = String(f).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
  const mas = (f, n) => { const d = dd(f); d.setDate(d.getDate() + n); return iso(d); };
  const dias = (de, a) => Math.round((dd(a) - dd(de)) / 864e5);
  const fdl = f => /^\d{4}-\d{2}-\d{2}/.test(String(f || '')) ? String(f).slice(0, 10).split('-').reverse().join('/') : '';
  const hoy = () => A.hoyISO();
  const ahora = () => { const d = new Date(); return iso(d) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
  const pl = (n, u, v) => `${n} ${n === 1 ? u : v}`;
  const pct = (n, d) => d ? Math.round(n * 100 / d) : 0;
  const finMes = ym => { const [y, m] = ym.split('-').map(Number); return iso(new Date(y, m, 0)); };
  const mesTxt = ym => { const [y, m] = String(ym).split('-').map(Number); return `${MESES[m - 1]} ${y}`; };
  const semIso = f => { const d = dd(f), t = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 3 - ((d.getDay() + 6) % 7)), y = t.getFullYear(), j = new Date(y, 0, 4); return { y, w: 1 + Math.round(((t - j) / 864e5 - 3 + ((j.getDay() + 6) % 7)) / 7), jue: iso(t) }; };
  const lunesDe = (y, w) => { const j = new Date(y, 0, 4); j.setDate(j.getDate() - ((j.getDay() + 6) % 7) + (w - 1) * 7); return iso(j); };
  const perDe = (fr, f) => { const s = semIso(f); if (fr === 'sem') return `${s.y}-S${pad(s.w)}`; if (fr === 'qui') return `${s.y}-Q${pad(Math.ceil(s.w / 2))}`; const [y, m] = String(f).split('-').map(Number); if (fr === 'tri') return `${y}-T${Math.ceil(m / 3)}`; return `${y}-${pad(m)}`; };
  const fmt = (v, u) => { const n = Number(v); if (!isFinite(n)) return '—'; return u === 'Q' ? 'Q ' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : n.toLocaleString('en-US', { maximumFractionDigits: 2 }) + (u === '%' ? ' %' : u ? ' ' + u : ''); };
  const nivCls = n => n === 'Alto' ? 'mal' : n === 'Medio' ? 'medio' : n === 'Bajo' ? 'ok' : '';

  const I = S => IN().I(S);
  const CTd = S => { const c = I(S).ctl || {}; return { c: Array.isArray(c.c) ? c.c : [], r: c.r || {}, k: Array.isArray(c.k) ? c.k : [], kv: c.kv || {}, sorp: Array.isArray(c.sorp) ? c.sorp : [] }; };
  const halV = S => (Array.isArray(I(S).hal) ? I(S).hal : []).filter(h => !h.q);
  const visV = S => ((I(S).vis || {}).v || []);
  const areaDe = (S, id) => I(S).u.find(x => x.id === id);
  const nomArea = (S, c) => c.aid ? ((areaDe(S, c.aid) || {}).n || c.area || c.areaTxt || 'Área quitada') : (c.area || c.areaTxt || 'Sin área');
  const hf = h => h.fecha || String(h.en || '').slice(0, 10);
  const abierta = c => c.estado === 'abierto' || c.estado === 'proceso';
  const halAbierto = h => { const ac = (h.acc || []).filter(c => !c.q); return !ac.length || ac.some(abierta); };
  const COM = S => { const x = I(S); x.comite = x.comite && typeof x.comite === 'object' ? x.comite : {}; return x.comite; };

  const anio = () => IN().anioDe(Z.S, Z.a);
  const periodos = () => { const y = anio(); return TRIM.map(([k, n, a, b]) => ({ k: `${y}-${k}`, c: k, n: `${n} ${y}`, m1: a, m2: b, y, desde: `${y}-${pad(a)}-01`, hasta: iso(new Date(y, b, 0)) })).concat([{ k: String(y), c: 'Año', n: `Año ${y}`, m1: 1, m2: 12, y, desde: `${y}-01-01`, hasta: `${y}-12-31` }]); };
  const perAct = () => { const P = periodos(); let p = P.find(x => x.k === Z.per); if (!p) { const h = hoy(); p = P.slice(0, 4).find(x => h >= x.desde && h <= x.hasta) || P[4]; Z.per = p.k; } const h = hoy(); return Object.assign({ corte: h < p.desde ? p.desde : h > p.hasta ? p.hasta : h }, p); };
  const mesesDe = p => { const out = []; for (let m = p.m1; m <= p.m2; m++) { const ym = `${p.y}-${pad(m)}`; if (ym + '-01' <= p.corte) out.push(ym); } return out; };

  const rango = (S, k) => {
    let x = /^(\d{4})-S(\d{2})$/.exec(k); if (x) { const l = lunesDe(+x[1], +x[2]); return [l, mas(l, 6)]; }
    x = /^(\d{4})-Q(\d{2})$/.exec(k); if (x) { const l = lunesDe(+x[1], +x[2] * 2 - 1); return [l, mas(l, 13)]; }
    x = /^(\d{4})-T(\d)$/.exec(k); if (x) { const m1 = (+x[2] - 1) * 3 + 1; return [`${x[1]}-${pad(m1)}-01`, finMes(`${x[1]}-${pad(m1 + 2)}`)]; }
    x = /^(\d{4})-(\d{2})$/.exec(k); if (x) return [k + '-01', finMes(k)];
    x = /^s:(.+)$/.exec(k); if (x) { const s = CTd(S).sorp.find(z => z.id === x[1]); return s ? [s.f, s.f] : [hoy(), hoy()]; }
    return [hoy(), hoy()];
  };
  const desdeC = c => c.desde || String(c.en || '').slice(0, 10) || '0000-00-00';
  const persMes = (S, c, ym) => {
    let out = [];
    if (c.frec === 'mes') out = [ym]; else if (c.frec === 'tri') out = +ym.slice(5) % 3 === 0 ? [`${ym.slice(0, 4)}-T${+ym.slice(5) / 3}`] : [];
    else { for (let f = ym + '-01'; f <= finMes(ym); f = mas(f, 1)) { if (dd(f).getDay() !== 4) continue; const s = semIso(f); if (c.frec === 'qui' && s.w % 2 === 0) continue; out.push(perDe(c.frec, f)); } }
    out = out.filter(k => rango(S, k)[1] >= desdeC(c));
    CTd(S).sorp.filter(s => s.cid === c.id && String(s.f).slice(0, 7) === ym).forEach(s => out.push('s:' + s.id));
    return out;
  };
  const kriFuera = (k, v) => v !== undefined && v !== null && v !== '' && isFinite(+v) && (k.dir === 'min' ? +v < +k.lim : +v > +k.lim);

  function datosCtl(S, p) {
    const X = CTd(S), AC = X.c.filter(c => !c.q), t = { prog: 0, ok: 0, exc: 0, no: 0 }, clave = [], MS = mesesDe(p);
    AC.forEach(c => {
      const fallas = [];
      MS.forEach(ym => persMes(S, c, ym).forEach(k => {
        const [i, f] = rango(S, k); if (i > p.corte) return;
        const o = (X.r[c.id] || {})[k], e = o ? o.res : f < hoy() ? 'atr' : 'pend'; if (e === 'pend') return;
        t.prog++; if (e === 'ok') t.ok++; else if (e === 'exc') { t.exc++; fallas.push({ k, e, f: o.f || f }); } else { t.no++; fallas.push({ k, e, f: (o && o.f) || f }); }
      }));
      if (c.clave && fallas.length) clave.push({ c, fallas });
    });
    const KF = X.k.filter(k => !k.q).map(k => ({ k, m: MS.filter(ym => kriFuera(k, (X.kv[k.id] || {})[ym])).map(ym => ({ ym, v: X.kv[k.id][ym] })) })).filter(x => x.m.length);
    return { hay: AC.length > 0, nK: X.k.filter(k => !k.q).length, t, clave, KF };
  }
  function datosHal(S, p) {
    const H = halV(S).filter(h => hf(h) && hf(h) <= p.corte && halAbierto(h)), M = EDADES.map(() => ({ Alto: 0, Medio: 0, Bajo: 0, '': 0, tot: 0 })), niv = { Alto: 0, Medio: 0, Bajo: 0, '': 0 };
    H.forEach(h => { const d = Math.max(0, dias(hf(h), p.corte)), i = EDADES.findIndex(([, a, b]) => d >= a && d <= b), n = IN().nivel(h) || ''; M[i][n]++; M[i].tot++; niv[n]++; });
    return { H, M, niv, total: halV(S).length };
  }
  function datosAcc(S, p) {
    const L = halV(S).flatMap(h => (h.acc || []).filter(c => !c.q).map(c => ({ h, c }))), lim = mas(p.corte, 30);
    const venc = L.filter(({ c }) => abierta(c) && c.fecha && c.fecha < p.corte).sort((x, y) => x.c.fecha.localeCompare(y.c.fecha));
    const prox = L.filter(({ c }) => abierta(c) && c.fecha && c.fecha >= p.corte && c.fecha <= lim).sort((x, y) => x.c.fecha.localeCompare(y.c.fecha));
    const cump = L.filter(({ c }) => c.estado === 'implementado' && c.impl && c.impl >= p.desde && c.impl <= p.hasta);
    return { L, venc, prox, cump };
  }
  function datosPlan(S, p) {
    const VV = visV(S).filter(v => v.f >= p.desde && v.f <= p.hasta && v.estado !== 'cancelada'), H = VV.filter(v => v.estado === 'hecha'), atr = VV.filter(v => v.estado === 'programada' && v.f < hoy());
    const P = I(S).plan.it, PA = IN().vivos(S).filter(x => ((P[x.id] || {}).m || []).some(m => m >= p.m1 && m <= p.m2)), AU = PA.filter(x => H.some(v => (v.areas || []).includes(x.id)));
    return { VV, H, atr, PA, AU, falta: PA.filter(x => !AU.includes(x)), hayPlan: Object.keys(P).length > 0 };
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (!Z.a || Z.a.id !== a.id) { Z.per = null; Z.celda = null; }
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} }; I(Z.S);
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };
  const cerrarH = f => { const fo = f.closest('.erp-hoja-fondo'); (fo || f).remove(); };

  const heroe = (eti, h2, p, extra) => `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">${eti}</span><h2>${h2}</h2><p>${p}</p></div>${extra ? `<div class="aud-heroe-b">${extra}</div>` : ''}</section>`;
  const kp = (l, v, s, cls) => `<div class="aud-card aud-kpi ${cls || ''}"><span class="aud-eti">${l}</span><b>${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  const cab = (h, extra) => `<div class="aud-cm-cab"><h3>${h}</h3>${extra ? `<div class="aud-cm-bot">${extra}</div>` : ''}</div>`;
  const vacioS = (txt, ir, btTxt, btTit) => `<div class="aud-cm-vacio"><p>${txt}</p>${ir ? bt(btTxt, `data-aud-ir="${ir}"`, btTit, 'm-btn-primario') : ''}</div>`;

  async function pintar(cn) {
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a && a.enfoque === 'interna') await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    const ir = '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-aud-ir="aud-auditorias" title="Abre la lista de tus auditorías">Ir a Mis auditorías</button>';
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app">${heroe('M ONE Assurance', 'Abre una auditoría', 'Escoge en «Mis auditorías» la de M ONE Assurance (auditoría interna) del cliente.', ir)}</div>`; return; }
    if (a.enfoque !== 'interna') { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app">${heroe('M ONE Assurance', 'Esta auditoría es externa', 'El tablero del comité es de M ONE Assurance, la auditoría interna. Abre la auditoría interna del cliente en «Mis auditorías».', ir)}</div>`; return; }
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="aud-app aud-cm" data-cm></div>';
    dibujar(cn); enlazar(cn);
  }

  function dibujar(cn) {
    const S = Z.S, a = Z.a, p = perAct(), U = IN().vivos(S), nH = halV(S).length, C = datosCtl(S, p);
    const top = heroe(`M ONE Assurance · ${esc(a.entidad)}`, T, 'La hoja para la gerencia o la junta directiva: riesgos del universo, cumplimiento de los controles, hallazgos abiertos, acciones del plan y avance del plan anual del periodo.');
    const chips = `<div class="aud-cm-per"><div class="erp-chips" role="group" aria-label="Periodo">${periodos().map(x => `<button type="button" class="m-chip" aria-pressed="${x.k === p.k}" data-cm-per="${esc(x.k)}" title="Muestra el tablero del ${esc(x.n.toLowerCase())}">${esc(x.c === 'Año' ? 'Año ' + x.y : x.c)}</button>`).join('')}</div><span class="aud-cm-corte">${esc(p.n)} · datos al ${esc(fdl(p.corte))}</span>${bt(icPdf + 'Guardar el PDF', 'data-cm-pdf', 'Arma el tablero del periodo en PDF con el membrete de la firma y lo guarda en la carpeta de la auditoría', 'm-btn-secundario m-btn-salida', U.length || nH || C.hay ? '' : 'disabled')}</div>`;
    let cuerpo;
    if (!U.length && !nH && !C.hay) cuerpo = htmlVacio();
    else cuerpo = htmlResumen(S, p, C) + `<div class="aud-cm-dos">${htmlMapa(S, U)}${htmlCtl(S, p, C)}</div><div class="aud-cm-dos">${htmlHal(S, p)}${htmlAcc(S, p)}</div>` + htmlPlan(S, p) + htmlNota(S, p);
    cn.querySelector('[data-cm]').innerHTML = top + chips + cuerpo + (ed() ? '' : '<p class="m-texto-suave">Solo ver: no eres parte del equipo o tu rol es «Solo ver».</p>');
  }
  function htmlVacio() {
    return `<section class="aud-card aud-cm-vacio aud-cm-vacio-g"><h3>Todavía no hay datos para el tablero</h3><p>El tablero se arma solo con lo que ya se trabajó en la auditoría interna. Para empezar falta:</p><ul><li><b>El universo de auditoría</b>, con cada área calificada por impacto y probabilidad.</li><li><b>Los hallazgos</b>, con su plan de acción, responsables y fechas.</li><li><b>Los controles</b> que se revisan cada semana o cada mes.</li></ul><div class="aud-cm-bot">${bt('Ir al universo', 'data-aud-ir="aud-universo"', 'Abre el universo de auditoría para cargar y calificar las áreas', 'm-btn-primario')}${bt('Ir a hallazgos', 'data-aud-ir="aud-ihal"', 'Abre «Hallazgos y plan de acción»')}${bt('Ir a control semanal y mensual', 'data-aud-ir="aud-ctl"', 'Abre «Control semanal y mensual»')}</div></section>`;
  }
  function htmlResumen(S, p, C) {
    const R = datosHal(S, p), AC = datosAcc(S, p), P = datosPlan(S, p), t = C.t;
    return `<div class="aud-kpis aud-cm-kpis">${kp('Controles conformes', t.prog ? pct(t.ok, t.prog) + ' %' : '—', t.prog ? `${t.ok} de ${pl(t.prog, 'revisión', 'revisiones')}` : 'Sin revisiones en el periodo', t.prog && pct(t.ok, t.prog) < 80 ? 'aud-cm-k-av' : '')}${kp('Hallazgos abiertos', R.H.length, R.niv.Alto ? pl(R.niv.Alto, 'de nivel alto', 'de nivel alto') : 'Ninguno de nivel alto', R.niv.Alto ? 'aud-cm-k-mal' : '')}${kp('Acciones vencidas', AC.venc.length, `${AC.prox.length} ${AC.prox.length === 1 ? 'vence' : 'vencen'} en 30 días`, AC.venc.length ? 'aud-cm-k-mal' : '')}${kp('Avance del plan', P.PA.length ? pct(P.AU.length, P.PA.length) + ' %' : '—', P.PA.length ? `${P.AU.length} de ${pl(P.PA.length, 'área auditada', 'áreas auditadas')}` : 'Sin áreas planificadas')}</div>`;
  }

  function htmlMapa(S, U) {
    if (!U.length) return `<section class="aud-card aud-cm-mapa">${cab('Mapa de calor de riesgos')}${vacioS('Falta el universo de auditoría: las áreas del cliente con su impacto y su probabilidad. Con eso se dibuja el mapa.', 'aud-universo', 'Ir al universo', 'Abre el universo de auditoría para cargar las áreas')}</section>`;
    const Q = U.filter(x => IN().nivel(x)), sin = U.length - Q.length, cnt = { Alto: 0, Medio: 0, Bajo: 0 }; Q.forEach(x => { cnt[IN().nivel(x)]++; });
    const en = (i, pr) => Q.filter(x => +x.imp === i && +x.prob === pr).sort((x, y) => String(x.n).localeCompare(String(y.n)));
    let celdas = '';
    for (let i = 5; i >= 1; i--) {
      celdas += `<div class="aud-cm-eje aud-cm-ejy" title="Impacto ${i}: ${esc(IMP[i])}"><b>${i}</b><small>${esc(IMP[i])}</small></div>`;
      for (let pr = 1; pr <= 5; pr++) {
        const L = en(i, pr), s = i * pr, n = s >= 15 ? 'Alto' : s >= 8 ? 'Medio' : 'Bajo', k = `${i}|${pr}`, sel = Z.celda === k;
        const tit = `Impacto ${i} × probabilidad ${pr} = ${s}, riesgo ${n.toLowerCase()}. ${L.length ? pl(L.length, 'área', 'áreas') + ': ' + L.map(x => x.n).join(', ') : 'Sin áreas'}`;
        celdas += L.length ? `<button type="button" class="aud-cm-celda ${nivCls(n)} con ${sel ? 'sel' : ''}" data-cm-celda="${k}" aria-pressed="${sel}" title="${esc(tit)}" aria-label="${esc(tit)}"><b>${L.length}</b></button>` : `<span class="aud-cm-celda ${nivCls(n)}" title="${esc(tit)}"></span>`;
      }
    }
    celdas += '<span class="aud-cm-eje aud-cm-esq"></span>' + [1, 2, 3, 4, 5].map(pr => `<div class="aud-cm-eje aud-cm-ejx" title="Probabilidad ${pr}: ${esc(PROB[pr])}"><b>${pr}</b><small>${esc(PROB[pr])}</small></div>`).join('');
    let det = '';
    if (Z.celda) { const [i, pr] = Z.celda.split('|').map(Number), L = en(i, pr); if (L.length) det = `<div class="aud-cm-det"><b>Impacto ${i} × probabilidad ${pr}</b><ul>${L.map(x => `<li>${esc(x.n)}${x.resp ? ` <small>· ${esc(x.resp)}</small>` : ''}</li>`).join('')}</ul></div>`; else Z.celda = null; }
    return `<section class="aud-card aud-cm-mapa">${cab('Mapa de calor de riesgos', bt('Ver el universo', 'data-aud-ir="aud-universo"', 'Abre el universo de auditoría'))}
      <p class="m-texto-suave">Cada área del universo según su impacto (de arriba abajo) y su probabilidad (de izquierda a derecha). Toca un cuadro para ver sus áreas.</p>
      <div class="aud-cm-ley"><span class="aud-chip mal">${pl(cnt.Alto, 'alta', 'altas')}</span><span class="aud-chip medio">${pl(cnt.Medio, 'media', 'medias')}</span><span class="aud-chip ok">${pl(cnt.Bajo, 'baja', 'bajas')}</span>${sin ? `<span class="aud-chip">${sin} sin calificar</span>` : ''}</div>
      <div class="aud-cm-ejes"><span class="aud-cm-ejt aud-cm-ejt-y">Impacto</span><div class="aud-cm-rej" role="group" aria-label="Mapa de calor: impacto por probabilidad">${celdas}</div><span class="aud-cm-ejt aud-cm-ejt-x">Probabilidad</span></div>${det}</section>`;
  }

  function htmlCtl(S, p, C) {
    if (!C.hay) return `<section class="aud-card">${cab('Cumplimiento de controles')}${vacioS('Todavía no hay controles del cliente. Se cargan en «Control semanal y mensual», sugeridos con las áreas del universo.', 'aud-ctl', 'Ir a control semanal y mensual', 'Abre «Control semanal y mensual»')}</section>`;
    const t = C.t, o = pct(t.ok, t.prog), x = pct(t.exc, t.prog), n = t.prog ? 100 - o - x : 0;
    const barra = t.prog ? `<div class="aud-cm-barra" role="img" aria-label="${o} % conforme, ${x} % con excepciones, ${n} % no hecho"><span class="ok" style="flex-grow:${t.ok}"></span><span class="mal" style="flex-grow:${t.exc}"></span><span class="medio" style="flex-grow:${t.no}"></span></div>
      <div class="aud-cm-leyb"><span><i class="ok"></i>Conforme <b>${o} %</b> <small>(${t.ok})</small></span><span><i class="mal"></i>Con excepciones <b>${x} %</b> <small>(${t.exc})</small></span><span><i class="medio"></i>No hecho <b>${n} %</b> <small>(${t.no})</small></span></div>` : '<p class="m-texto-suave">No hubo revisiones que vencieran en el periodo.</p>';
    const cl = C.clave.length ? `<h4>Controles clave fallidos</h4>${C.clave.map(({ c, fallas }) => `<div class="aud-cm-fila"><span class="aud-chip mal">${pl(fallas.length, 'falla', 'fallas')}</span><div class="aud-cm-t"><b>${esc(c.n)}</b><small>${esc(nomArea(S, c))} · ${pl(fallas.filter(f => f.e === 'exc').length, 'con excepciones', 'con excepciones')}, ${fallas.filter(f => f.e !== 'exc').length} no hechos · última el ${esc(fdl(fallas.map(f => f.f).sort().pop()))}</small></div></div>`).join('')}` : '<h4>Controles clave fallidos</h4><p class="m-texto-suave">Ningún control clave falló en el periodo.</p>';
    const kf = C.nK ? (C.KF.length ? `<h4>Indicadores fuera de límite</h4>${C.KF.map(({ k, m }) => `<div class="aud-cm-fila"><span class="aud-chip mal">${pl(m.length, 'mes', 'meses')}</span><div class="aud-cm-t"><b>${esc(k.n)}</b><small>Límite ${k.dir === 'min' ? 'mínimo' : 'máximo'} ${esc(fmt(k.lim, k.u))} · ${m.map(z => `${MC[+z.ym.slice(5) - 1]} ${esc(fmt(z.v, k.u))}`).join(' · ')}</small></div></div>`).join('')}` : '<h4>Indicadores fuera de límite</h4><p class="m-texto-suave">Todos los indicadores anotados están dentro de su límite.</p>') : '';
    return `<section class="aud-card">${cab('Cumplimiento de controles', bt('Ver controles', 'data-aud-ir="aud-ctl"', 'Abre «Control semanal y mensual»'))}<p class="m-texto-suave">${pl(t.prog, 'revisión que venció', 'revisiones que vencieron')} en el periodo.</p>${barra}${cl}${kf}</section>`;
  }

  function htmlHal(S, p) {
    const R = datosHal(S, p);
    if (!R.total) return `<section class="aud-card">${cab('Hallazgos abiertos')}${vacioS('Todavía no hay hallazgos. Se registran en «Hallazgos y plan de acción», con su plan, responsables y fechas.', 'aud-ihal', 'Ir a hallazgos', 'Abre «Hallazgos y plan de acción»')}</section>`;
    const sinN = R.niv[''] > 0, cols = NIV.concat(sinN ? [''] : []);
    const fila = (t, o, cls) => `<div class="aud-cm-tr ${cls || ''}" role="row"><span role="rowheader">${t}</span>${cols.map(n => `<span role="cell" class="${o[n] ? 'hay ' + nivCls(n) : ''}">${o[n] || '·'}</span>`).join('')}<span role="cell" class="tot">${o.tot}</span></div>`;
    const tot = { tot: R.H.length }; cols.forEach(n => { tot[n] = R.niv[n]; });
    const tabla = `<div class="aud-cm-tabla ${sinN ? 'c5' : ''}" role="table" aria-label="Hallazgos abiertos por antigüedad y nivel"><div class="aud-cm-tr aud-cm-th" role="row"><span role="columnheader">Antigüedad</span>${cols.map(n => `<span role="columnheader">${n || 'Sin nivel'}</span>`).join('')}<span role="columnheader">Total</span></div>${EDADES.map(([t], i) => fila(esc(t), R.M[i], i === 3 && R.M[3].tot ? 'viejo' : '')).join('')}${fila('Total', tot, 'aud-cm-tf')}</div>`;
    return `<section class="aud-card">${cab('Hallazgos abiertos', bt('Ver hallazgos', 'data-aud-ir="aud-ihal"', 'Abre «Hallazgos y plan de acción»'))}<p class="m-texto-suave">${R.H.length ? `${pl(R.H.length, 'hallazgo sigue abierto', 'hallazgos siguen abiertos')} al ${esc(fdl(p.corte))}, por días desde que se registró.` : `Ningún hallazgo abierto al ${esc(fdl(p.corte))}.`}</p>${R.H.length ? tabla : ''}</section>`;
  }

  function htmlAcc(S, p) {
    const R = datosAcc(S, p);
    if (!R.L.length) return `<section class="aud-card">${cab('Acciones del plan')}${vacioS(halV(S).length ? 'Los hallazgos todavía no tienen acciones con responsable y fecha.' : 'Las acciones salen del plan de cada hallazgo. Todavía no hay hallazgos.', 'aud-ihal', 'Ir a hallazgos', 'Abre «Hallazgos y plan de acción» para agregar el plan')}</section>`;
    const fila = ({ h, c }, cls, txt) => `<div class="aud-cm-fila"><span class="aud-chip ${cls}">${txt}</span><div class="aud-cm-t"><b>${esc(c.accion || 'Acción sin texto')}</b><small>Hallazgo ${esc(h.n)} · ${esc(c.resp || 'sin responsable')} · ${esc(fdl(c.fecha))}</small></div></div>`;
    const lista = R.venc.slice(0, 6).map(z => fila(z, 'mal', 'Vencida')).concat(R.prox.slice(0, Math.max(0, 6 - Math.min(6, R.venc.length))).map(z => fila(z, 'medio', 'Vence pronto'))).join('');
    const resto = R.venc.length + R.prox.length - Math.min(6, R.venc.length + R.prox.length);
    return `<section class="aud-card">${cab('Acciones del plan', bt('Ver el plan', 'data-aud-ir="aud-ihal"', 'Abre «Hallazgos y plan de acción»'))}<div class="aud-cm-mini">${[['Vencidas', R.venc.length, R.venc.length ? 'mal' : ''], ['Por vencer en 30 días', R.prox.length, R.prox.length ? 'medio' : ''], ['Cumplidas en el periodo', R.cump.length, R.cump.length ? 'ok' : '']].map(([l, v, c]) => `<div class="${c}"><b>${v}</b><small>${l}</small></div>`).join('')}</div>${lista || '<p class="m-texto-suave">No hay acciones vencidas ni por vencer.</p>'}${resto > 0 ? `<p class="m-texto-suave">Y ${pl(resto, 'acción más', 'acciones más')} en «Hallazgos y plan de acción».</p>` : ''}</section>`;
  }

  function htmlPlan(S, p) {
    const R = datosPlan(S, p);
    if (!R.hayPlan && !R.VV.length) return `<section class="aud-card">${cab('Avance del plan anual')}${vacioS('Todavía no hay plan anual ni visitas. El plan se arma con el universo calificado y las visitas se programan en «Visitas e inspecciones».', 'aud-planint', 'Ir al plan anual', 'Abre el plan anual')}</section>`;
    const barra = (h, t, l) => `<div class="aud-cm-av"><div class="aud-cm-avt"><span>${l}</span><b>${h} de ${t}</b></div><div class="aud-cm-pista" role="img" aria-label="${pct(h, t)} %"><span style="width:${pct(h, t)}%"></span></div></div>`;
    return `<section class="aud-card">${cab('Avance del plan anual', bt('Ver visitas', 'data-aud-ir="aud-visitas"', 'Abre «Visitas e inspecciones»') + bt('Ver el plan', 'data-aud-ir="aud-planint"', 'Abre el plan anual'))}
      <div class="aud-cm-avs">${barra(R.H.length, R.VV.length, 'Visitas hechas contra programadas')}${barra(R.AU.length, R.PA.length, 'Áreas auditadas contra planificadas')}</div>
      ${R.atr.length ? `<p class="aud-cm-nota-av">${pl(R.atr.length, 'visita programada ya pasó', 'visitas programadas ya pasaron')} sin marcarse como hecha.</p>` : ''}
      ${R.falta.length ? `<h4>Áreas planificadas sin auditar</h4><div class="aud-cm-ley">${R.falta.map(x => `<span class="aud-chip ${nivCls(IN().nivel(x))}">${esc(x.n)}</span>`).join('')}</div>` : R.PA.length ? '<p class="m-texto-suave">Todas las áreas planificadas del periodo ya se auditaron.</p>' : '<p class="m-texto-suave">El plan no tiene áreas en este periodo.</p>'}</section>`;
  }

  function htmlNota(S, p) {
    const N = COM(S)[p.k] || {}, e2 = ed();
    return `<section class="aud-card aud-cm-msj">${cab('Mensaje del auditor', btL('data-cm-nota', e2 ? 'Escribe o cambia el mensaje del auditor para este periodo' : 'Solo ver: no puedes cambiar el mensaje', !e2))}${N.nota ? `<p class="aud-cm-ntxt">${esc(N.nota)}</p><p class="m-texto-suave">Escrito por ${esc(N.porN || N.por || '')} el ${esc(fdl(String(N.en || '').slice(0, 10)))}.</p>` : `<p class="m-texto-suave">Todavía no hay mensaje para el ${esc(p.n.toLowerCase())}. ${e2 ? 'Toca el lápiz para escribir lo que la gerencia o la junta debe saber.' : ''}</p>`}${N.pdf ? `<p class="m-texto-suave">PDF guardado: ${esc(N.pdf.nombre || '')} el ${esc(fdl(String(N.pdf.en || '').slice(0, 10)))}.</p>` : ''}</section>`;
  }

  function hojaNota(cn) {
    const p = perAct(), C = COM(Z.S), N = C[p.k] || {}, e2 = ed();
    const f = A.abrirHoja(`Mensaje del auditor · ${p.n}`, `<div class="erp-hoja-cuerpo aud-cm-h"><p class="m-texto-suave">Lo que la gerencia o la junta debe saber del periodo: lo más importante, lo que preocupa y lo que se pide. Sale en el tablero y en el PDF.</p><label class="erp-campo"><span>Mensaje</span><textarea rows="9" data-cm-ntxt ${e2 ? '' : 'readonly'}>${esc(N.nota || '')}</textarea></label></div>`,
      `${e2 && N.nota ? bt('Quitar', 'data-cm-nq', 'Quita el mensaje de este periodo') : ''}${e2 ? bt('Guardar', 'data-cm-nok', 'Guarda el mensaje con tu nombre y la fecha de hoy', 'm-btn-primario') : ''}`);
    const ta = f.querySelector('[data-cm-ntxt]'); if (ta && e2) setTimeout(() => ta.focus({ preventScroll: true }), 50);
    const bq = f.querySelector('[data-cm-nq]'); if (bq) bq.addEventListener('click', () => A.confirmar('¿Quitar el mensaje?', `Se quita el mensaje del ${p.n.toLowerCase()}. El PDF ya guardado se queda.`, 'Quitar', async () => { const ant = C[p.k]; C[p.k] = Object.assign({}, ant); delete C[p.k].nota; delete C[p.k].por; delete C[p.k].porN; delete C[p.k].en; if (!(await enCola())) { C[p.k] = ant; return; } cerrarH(f); quieto(cn, () => dibujar(cn)); }));
    const bo = f.querySelector('[data-cm-nok]'); if (bo) bo.addEventListener('click', async () => {
      const v = ta.value.trim(); if (!v) { A.aviso('Escribe el mensaje o usa «Quitar».'); ta.focus(); return; }
      const ant = C[p.k]; C[p.k] = Object.assign({}, ant, { nota: v, por: A.iniciales(), porN: (A.S.yo && A.S.yo.usuario) || A.iniciales(), en: ahora() }); bo.disabled = true;
      if (!(await enCola())) { if (ant) C[p.k] = ant; else delete C[p.k]; bo.disabled = false; return; }
      cerrarH(f); quieto(cn, () => dibujar(cn)); A.aviso('Mensaje guardado. Sale en el PDF del tablero.', 5000);
    });
  }

  const docPdf = (tit, sub, cuerpo, fir) => `<div class="m-doc aud-mt-doc aud-cm-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>${tit}</h1><p>${sub}</p></div></header>${cuerpo}<div class="aud-mt-dfi aud-cn-dfi">${fir.map(([t, n]) => `<div><small>${esc(t)}</small><b>${esc(n || ' ')}</b></div>`).join('')}</div><p class="aud-mt-pie">Auditores & Consultores MONTERROSO · M ONE Assurance</p></div>`;
  function htmlPdf(S, p) {
    const U = IN().vivos(S), Q = U.filter(x => IN().nivel(x)).sort((x, y) => y.imp * y.prob - x.imp * x.prob || String(x.n).localeCompare(String(y.n))), C = datosCtl(S, p), R = datosHal(S, p), AC = datosAcc(S, p), P = datosPlan(S, p), N = COM(S)[p.k] || {}, t = C.t;
    const par = s => String(s).split(/\n{2,}/).map(x => `<p>${esc(x).replace(/\n/g, '<br>')}</p>`).join('');
    const res = `<h2>Resumen del periodo</h2><table><tbody><tr><td>Controles conformes</td><td class="n">${t.prog ? pct(t.ok, t.prog) + ' %' : '—'}</td><td>${t.prog ? `${t.ok} de ${pl(t.prog, 'revisión', 'revisiones')}` : 'Sin revisiones en el periodo'}</td></tr><tr><td>Hallazgos abiertos</td><td class="n">${R.H.length}</td><td>${pl(R.niv.Alto, 'alto', 'altos')} · ${pl(R.niv.Medio, 'medio', 'medios')} · ${pl(R.niv.Bajo, 'bajo', 'bajos')}</td></tr><tr><td>Acciones vencidas</td><td class="n">${AC.venc.length}</td><td>${AC.prox.length} ${AC.prox.length === 1 ? 'vence' : 'vencen'} en 30 días · ${pl(AC.cump.length, 'cumplida', 'cumplidas')} en el periodo</td></tr><tr><td>Visitas hechas</td><td class="n">${P.H.length} de ${P.VV.length}</td><td>Áreas auditadas: ${P.AU.length} de ${P.PA.length} planificadas</td></tr></tbody></table>`;
    const msj = N.nota ? `<h2>Mensaje del auditor</h2>${par(N.nota)}` : '';
    let mapa = '';
    if (Q.length) {
      let filas = ''; for (let i = 5; i >= 1; i--) { filas += `<tr><th>${i} · ${esc(IMP[i])}</th>`; for (let pr = 1; pr <= 5; pr++) { const s = i * pr, n = Q.filter(x => +x.imp === i && +x.prob === pr).length; filas += `<td class="n aud-cm-pc ${s >= 15 ? 'alto' : s >= 8 ? 'medio' : 'bajo'}">${n || ''}</td>`; } filas += '</tr>'; }
      mapa = `<h2>Mapa de calor de riesgos</h2><table class="aud-cm-pmapa"><thead><tr><th>Impacto / probabilidad</th>${[1, 2, 3, 4, 5].map(pr => `<th>${pr} · ${esc(PROB[pr])}</th>`).join('')}</tr></thead><tbody>${filas}</tbody></table>
        <table><thead><tr><th>Área</th><th>Impacto</th><th>Probabilidad</th><th>Nivel</th></tr></thead><tbody>${Q.map(x => `<tr class="${IN().nivel(x) === 'Alto' ? 'sel' : ''}"><td>${esc(x.n)}</td><td>${x.imp} · ${esc(IMP[x.imp] || '')}</td><td>${x.prob} · ${esc(PROB[x.prob] || '')}</td><td>${esc(IN().nivel(x))}</td></tr>`).join('')}</tbody></table>`;
    }
    const ctl = C.hay ? `<h2>Cumplimiento de controles</h2><table><thead><tr><th>Revisiones del periodo</th><th>Conforme</th><th>Con excepciones</th><th>No hecho</th></tr></thead><tbody><tr><td class="n">${t.prog}</td><td class="n">${t.ok} (${pct(t.ok, t.prog)} %)</td><td class="n">${t.exc} (${pct(t.exc, t.prog)} %)</td><td class="n">${t.no} (${t.prog ? 100 - pct(t.ok, t.prog) - pct(t.exc, t.prog) : 0} %)</td></tr></tbody></table>
      ${C.clave.length ? `<p><b>Controles clave fallidos</b></p><table><thead><tr><th>Control</th><th>Área</th><th>Fallas</th></tr></thead><tbody>${C.clave.map(({ c, fallas }) => `<tr><td>${esc(c.n)}</td><td>${esc(nomArea(S, c))}</td><td class="n">${fallas.length}</td></tr>`).join('')}</tbody></table>` : '<p>Ningún control clave falló en el periodo.</p>'}
      ${C.KF.length ? `<p><b>Indicadores fuera de límite</b></p><table><thead><tr><th>Indicador</th><th>Límite</th><th>Meses fuera</th></tr></thead><tbody>${C.KF.map(({ k, m }) => `<tr><td>${esc(k.n)}</td><td>${k.dir === 'min' ? 'Mínimo' : 'Máximo'} ${esc(fmt(k.lim, k.u))}</td><td>${m.map(z => `${MC[+z.ym.slice(5) - 1]}: ${esc(fmt(z.v, k.u))}`).join('; ')}</td></tr>`).join('')}</tbody></table>` : ''}` : '';
    const hal = R.total ? `<h2>Hallazgos abiertos por antigüedad</h2><table><thead><tr><th>Antigüedad</th>${NIV.map(n => `<th>${n}</th>`).join('')}<th>Total</th></tr></thead><tbody>${EDADES.map(([e], i) => `<tr><td>${esc(e)}</td>${NIV.map(n => `<td class="n">${R.M[i][n]}</td>`).join('')}<td class="n">${R.M[i].tot}</td></tr>`).join('')}<tr class="sel"><td>Total</td>${NIV.map(n => `<td class="n">${R.niv[n]}</td>`).join('')}<td class="n">${R.H.length}</td></tr></tbody></table>${R.niv[''] ? `<p>${pl(R.niv[''], 'hallazgo abierto no tiene', 'hallazgos abiertos no tienen')} nivel.</p>` : ''}` : '';
    const acc = AC.venc.length || AC.prox.length ? `<h2>Acciones del plan vencidas y por vencer</h2><table><thead><tr><th>Acción</th><th>Hallazgo</th><th>Responsable</th><th>Fecha</th><th>Estado</th></tr></thead><tbody>${AC.venc.map(z => ['Vencida', z]).concat(AC.prox.map(z => ['Vence en 30 días', z])).map(([e, { h, c }]) => `<tr class="${e === 'Vencida' ? 'sel' : ''}"><td>${esc(c.accion || '')}</td><td>${esc(h.n)}</td><td>${esc(c.resp || '—')}</td><td>${esc(fdl(c.fecha))}</td><td>${e}</td></tr>`).join('')}</tbody></table>` : '';
    const plan = P.falta.length ? `<h2>Áreas planificadas sin auditar</h2><p>${P.falta.map(x => esc(x.n)).join(' · ')}</p>` : '';
    return res + msj + mapa + ctl + hal + acc + plan;
  }
  async function guardarPdf(b) {
    const S = Z.S, a = Z.a, p = perAct(), C = COM(S);
    if (!a.carpeta && !A.DEMO) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    const N = C[p.k] || {}, html = docPdf('TABLERO DEL COMITÉ · M ONE ASSURANCE', `${esc(a.entidad)} · ${esc(p.n)} · datos al ${esc(fdl(p.corte))}`, htmlPdf(S, p), [['Elaboró', N.porN || N.por || (A.S.yo && A.S.yo.usuario) || A.iniciales()], ['Revisó', ''], ['Recibió por la gerencia o la junta', '']]);
    b.disabled = true;
    try {
      const nombre = `Tablero del comite ${VS().corto(a)} ${p.c === 'Año' ? p.y : p.c + '-' + String(p.y).slice(2)}.pdf`, file = new File([await VS().aPdf(html)], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); C[p.k] = Object.assign({}, C[p.k], { pdf: { nombre, en: ahora(), por: A.iniciales() } }); await enCola(); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return; }
      const sub = a.carpeta.v === 2 ? '05 Informes y entregables/05.4 Carta a la gerencia' : 'Informe final', r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
      C[p.k] = Object.assign({}, C[p.k], { pdf: Object.assign({}, r, { en: ahora(), por: A.iniciales() }) }); if (await enCola()) A.aviso('Guardado: ' + r.nombre, 8000);
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
    finally { b.disabled = false; const cn = document.getElementById('contenido'); if (cn && cn.querySelector('[data-cm]')) quieto(cn, () => dibujar(cn)); }
  }

  function enlazar(cn) {
    const raiz = cn.querySelector('[data-cm]'); if (!raiz) return;
    raiz.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.disabled || !raiz.contains(b)) return; const ds = b.dataset;
      if (ds.cmPer) { Z.per = ds.cmPer; quieto(cn, () => dibujar(cn)); return; }
      if (ds.cmCelda) { Z.celda = Z.celda === ds.cmCelda ? null : ds.cmCelda; quieto(cn, () => dibujar(cn)); return; }
      if ('cmNota' in ds) { hojaNota(cn); return; }
      if ('cmPdf' in ds) { guardarPdf(b); return; }
    });
  }

  function estado(S) { const c = S && S.int && S.int.comite; return { nota: !!(c && Object.values(c).some(x => x && x.nota)), pdf: !!(c && Object.values(c).some(x => x && x.pdf)) }; }
  function iniciar(api) { A = api; }
  const MOD = { iniciar, pintar };
  window.MonterrosoAudVistas = window.MonterrosoAudVistas || {};
  window.MonterrosoAudVistas['aud-comite'] = MOD;
  return { iniciar, pintar, estado, _Z: Z };
})();
