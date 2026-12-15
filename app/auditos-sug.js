window.MonterrosoAudSug = (() => {
  let A = null, D = null, RUTA = null, PERS = null, LIB = null;
  const Z = { a: null, o: null, cola: null, cache: new Map(), carga: new Map(), perf: new Map(), f: 'todos', sel: new Set(), q: {} };
  const E = () => window.MonterrosoAudEnc;
  const LY = () => window.MonterrosoLeyes;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const esc = s => A ? A.esc(s) : String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const MS = 864e5;
  const hoy = () => A.hoyISO();
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const fdl = f => /^\d{4}-\d{2}-\d{2}/.test(String(f || '')) ? String(f).slice(0, 10).split('-').reverse().join('/') : '';
  const dias = f => Math.round((new Date(f + 'T00:00:00') - new Date(hoy() + 'T00:00:00')) / MS);
  const pl = (n, u, v) => `${n} ${n === 1 ? u : v}`;
  const nid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const rx = s => { try { return new RegExp(s, 'i'); } catch (x) { return /$^/; } };
  const corto = (s, n) => { const t = String(s || '').replace(/^Principal:\s*/i, '').split(/\.\s/)[0].trim(); return t.length > (n || 70) ? t.slice(0, (n || 70) - 1) + '…' : t; };
  const svg = d => `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const LAPIZ = svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>');
  const OJO = svg('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>');
  const bt = (txt, data, title, cls, extra) => `<button type="button" class="m-btn ${cls || 'm-btn-secundario'} m-btn-sm" ${data} title="${esc(title)}" ${extra || ''}>${txt}</button>`;
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop, wy = window.scrollY; fn(); se.scrollTop = y; if (Math.abs(window.scrollY - wy) > 1) window.scrollTo(0, wy); };
  const ed = () => !!(Z.o && E() && E().puedeEditar(Z.o.a));
  const interna = a => a && a.enfoque === 'interna';
  const FORMA_POR = { sociedad: 'sociedad mercantil', individual: 'comerciante individual', nolucrativa: 'entidad no lucrativa', cooperativa: 'cooperativa' };
  const ESTS = { vigente: ['Vigente', 'ok'], vence: ['Por vencer', 'medio'], vencido: ['Vencido', 'mal'], falta: ['Falta', 'mal'], sinfecha: ['Sin fecha', 'medio'], na: ['No aplica', ''] };
  const TIPO_PAP = { vista: 'Pantalla del ERP', lib: 'Biblioteca de la firma', prog: 'Programa de la biblioteca', ci: 'Cuestionario de control interno', areas: 'Entrevistas por área' };

  async function datos() {
    if (D) return;
    const j = u => fetch(u, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error('no se pudo leer ' + u.split('/').pop()); return r.json(); });
    const [d, r, p] = await Promise.all([j('/app/auditos-datos/sug.json'), j('/app/auditos-datos/ruta.json'), j('/app/auditos-datos/pers.json')]);
    D = d; RUTA = r; PERS = p;
  }
  async function libreria() { if (LIB) return LIB; try { const r = await fetch('/app/auditos-datos/lib.json'); if (r.ok) LIB = await r.json(); } catch (x) { LIB = null; } return LIB; }
  const nomGiro = k => ((RUTA && RUTA.GU_SECT || []).find(x => x[0] === k) || [, k || 'Sin giro'])[1];
  const nomRasgo = k => ((RUTA && RUTA.GU_RASGOS || []).find(x => x[0] === k) || [, k])[1];
  const nomForma = k => ((D && D.formas || []).find(x => x[0] === k) || [, k])[1];
  const nomReg = k => ((D && D.regimenes || []).find(x => x[0] === k) || [, k])[1];

  function prueba(cd, x) {
    if (!cd) return null;
    if (cd.no && prueba(cd.no, x)) return null;
    const por = []; let dud = cd.dudoso || '';
    if (cd.enfoque && cd.enfoque !== x.enfoque) return null;
    if (cd.giro) { if (!cd.giro.includes(x.giro)) return null; por.push(`Por su giro: ${nomGiro(x.giro)}`); }
    if (cd.rasgo) { const r = cd.rasgo.filter(k => x.rasgos.includes(k)); if (!r.length) return null; por.push(`Porque en la auditoría se marcó ${r.map(k => '«' + nomRasgo(k) + '»').join(' y ')}`); }
    if (cd.forma) { if (!cd.forma.includes(x.forma)) return null; por.push(`Por ser ${FORMA_POR[x.forma] || x.forma}`); }
    if (cd.regimen) { if (!cd.regimen.includes(x.regimen)) return null; por.push(`Por su régimen: ${nomReg(x.regimen)}`); }
    if (cd.emp) {
      const desde = cd.emp > 1 ? ` (se exige desde ${cd.emp})` : '';
      if (x.emp == null) {
        if (x.rasgos.includes('nomina') && cd.emp <= 10) por.push(`Porque en la auditoría se marcó «${nomRasgo('nomina')}»${desde}`);
        else { por.push(`Si tiene ${pl(cd.emp, 'trabajador', 'trabajadores')} o más: todavía no se sabe cuántos tiene`); dud = dud || 'Escribe cuántos trabajadores tiene con el lápiz de «Con qué se sugiere».'; }
      } else if (x.emp < cd.emp) return null;
      else por.push(`Porque tiene ${pl(x.emp, 'trabajador', 'trabajadores')}${desde}`);
    }
    if (cd.act) { if (!x.act || !rx(cd.act).test(nrm(x.act))) return null; por.push(`Por su actividad en el RTU: «${corto(x.act)}»`); }
    if (!por.length) por.push('Aplica a toda empresa que opera en Guatemala');
    return { por, dudoso: dud };
  }
  function aplica(si, x) {
    const por = [], dud = []; let ok = false, firme = false;
    (si && si.length ? si : [{ siempre: true }]).forEach(cd => { const r = prueba(cd, x); if (!r) return; ok = true; r.por.forEach(p => { if (!por.includes(p)) por.push(p); }); if (r.dudoso) dud.push(r.dudoso); else firme = true; });
    return ok ? { por, dudoso: firme ? '' : dud[0] || '' } : null;
  }
  function evaluar(x) {
    const sub = s => String(s || '').replace(/\{muni\}/g, x.muni || 'su municipio');
    const permisos = D.permisos.map(p => { const r = aplica(p.si, x); return r && Object.assign({}, p, { t: sub(p.t), ent: sub(p.ent), nota: sub(p.nota), pide: sub(p.pide), por: r.por, dudoso: r.dudoso, key: 'p:' + p.k }); }).filter(Boolean);
    const LM = new Map();
    D.leyes.forEach(l => { const r = aplica(l.si, x); if (r) LM.set(l.k, { k: l.k, por: r.por.slice(), dudoso: r.dudoso, nota: l.nota || '' }); });
    permisos.forEach(p => (p.leyes || []).forEach(k => { const y = LM.get(k) || { k, por: [], dudoso: p.dudoso, nota: '' }, t = `Por el permiso: ${p.t}`; if (!y.por.includes(t)) y.por.push(t); if (!p.dudoso) y.dudoso = ''; LM.set(k, y); }));
    const leyes = [...LM.values()].filter(l => D.fuentes[l.k]).map(l => Object.assign({}, D.fuentes[l.k], l, { key: 'l:' + l.k }));
    const papeles = D.papeles.filter(p => !p.en || p.en === x.enfoque).map(p => { const r = aplica(p.si, x); return r && Object.assign({}, p, { por: r.por, dudoso: r.dudoso, key: 'd:' + p.k }); }).filter(Boolean);
    const ar = ((PERS && PERS.giro) || {})[x.giro] || [];
    if (ar.length) papeles.push({ k: 'areas', key: 'd:areas', t: 'Entrevistas y recorridos de las áreas del giro', tipo: 'areas', ref: ar, por: [`Por su giro: ${nomGiro(x.giro)}`], dudoso: '', nota: ar.map(k => (PERS.areas[k] || {}).n).filter(Boolean).join(', ') });
    const riesgos = D.riesgos.map(r => { const y = aplica(r.si, x); return y && Object.assign({}, r, { por: y.por, dudoso: y.dudoso, key: 'r:' + r.k }); }).filter(Boolean);
    return { permisos, leyes, papeles, riesgos };
  }

  const SG = S => { const g = S.sug = S.sug || {}; g.p = g.p || {}; g.perfil = g.perfil || {}; g.na = g.na || {}; return g; };
  function formaAuto(a, c, P) {
    const capas = (c && c.catalogo_capas) || [], n = P && P.naturaleza;
    if (capas.some(x => /Forma · (Iglesia|Entidad no lucrativa|Asociaci|ONG|Fundaci)/i.test(x)) || ['ong', 'asociacion'].includes(n) || ['ong', 'iglesia'].includes(a.sector)) return 'nolucrativa';
    if (n === 'cooperativa' || /cooperativ/i.test(a.entidad || '')) return 'cooperativa';
    const DDC = window.MonterrosoAudDDC, dd = DDC && DDC.deCli && c ? DDC.deCli(c.id) : null;
    if (capas.some(x => /Forma · Persona individual/i.test(x)) || n === 'individual' || (c && c.tipo_contribuyente === 'individual') || (dd && dd.tipo === 'individual')) return 'individual';
    return 'sociedad';
  }
  function regimenAuto(c, forma) {
    const t = nrm(c && A.nombreReg ? A.nombreReg(c.regimen_id) : '');
    if (/peque/.test(t)) return 'pequeno';
    if (/simplific|opcional|sobre (los )?ingresos/.test(t)) return 'simplificado';
    if (/exent|no lucrativ/.test(t) || forma === 'nolucrativa') return 'exenta';
    return 'general';
  }
  function ctxDe(o) {
    const { a, c, S, P } = o, pf = SG(S).perfil, forma0 = formaAuto(a, c, P), trab = ((S.exped && S.exped.trab) || []).length;
    const auto = { forma: forma0, regimen: regimenAuto(c, forma0), emp: P && +P.empleados > 0 ? +P.empleados : trab || null, muni: String((c && c.municipio) || ((P && P.ubicacion) || '').split(',')[0] || '').trim(), act: String((P && P.actividad) || '').trim() };
    const x = { giro: a.sector || '', rasgos: Array.isArray(a.rasgos) ? a.rasgos : [], enfoque: interna(a) ? 'interna' : 'externa', auto, mano: {} };
    ['forma', 'regimen', 'muni', 'act'].forEach(k => { x[k] = pf[k] ? pf[k] : auto[k]; if (pf[k]) x.mano[k] = true; });
    x.emp = pf.emp !== undefined && pf.emp !== null && pf.emp !== '' ? +pf.emp : auto.emp; if (pf.emp !== undefined && pf.emp !== null && pf.emp !== '') x.mano.emp = true;
    return x;
  }

  async function perfil(c, a) {
    if (!c || !A.perfilAud) return null;
    const k = c.id + '|' + a.anio;
    if (!Z.perf.has(k)) Z.perf.set(k, A.perfilAud(c, a.anio).catch(() => { Z.perf.delete(k); return null; }));
    return Z.perf.get(k);
  }
  async function archivos(a, c) {
    const out = [], vistos = new Set(); let alguno = false;
    const lee = async (anio, carpeta, rel) => { try { const r = await pedir('listar', { anio, carpeta, rel }); alguno = true; (r.archivos || []).forEach(f => { const ruta = [anio, carpeta, rel, f.rel].filter(Boolean).join('/'); if (vistos.has(ruta)) return; vistos.add(ruta); out.push({ nombre: String(f.nombre || ''), rel: String(f.rel || ''), ruta, anio: String(anio) }); }); } catch (x) { } };
    let perm = null; try { perm = await E().permanenteDe(a); } catch (x) { perm = null; }
    let leg = null; if (c && A.legalDe && !(perm && perm.tipo === 'legal')) { try { leg = await A.legalDe(c); } catch (x) { leg = null; } }
    const tareas = []; if (perm) tareas.push(lee(perm.anio, perm.carpeta, perm.rel)); if (leg) tareas.push(lee(leg.anio, leg.carpeta, leg.rel));
    const b = perm && perm.tipo === 'legal' ? perm : leg;
    if (b) for (let y = +b.anio - 1; y >= Math.max(2020, +b.anio - 5); y--) tareas.push(lee(String(y), b.carpeta, b.rel));
    await Promise.all(tareas);
    return { files: out.sort((x, y) => y.anio.localeCompare(x.anio) || y.nombre.localeCompare(x.nombre)), sinCarpeta: !alguno };
  }
  function visitas(S) {
    const V = (((S.int || {}).vis || {}).v) || [], L = [];
    V.forEach(v => (v.pr || []).forEach(p => { if (p.t === 'permisos') (p.fil || []).forEach(f => { if (f && f.n) L.push(Object.assign({ f: v.f || '' }, f)); }); }));
    return L.sort((x, y) => String(y.f).localeCompare(String(x.f)));
  }

  const conFecha = (f, txtV) => { const d = dias(f); return d < 0 ? { e: 'vencido', txt: `Venció el ${fdl(f)}` } : d <= 60 ? { e: 'vence', txt: `Vence el ${fdl(f)} (en ${pl(d, 'día', 'días')})` } : { e: 'vigente', txt: `${txtV || 'Vigente'} hasta el ${fdl(f)}` }; };
  const abiertoPed = d => d && ['solicitado', 'parcial'].includes(d.estado);
  function estadoP(p, o, sinMano) {
    const { S, c, a, X } = o, m = sinMano ? {} : (SG(S).p[p.k] || {}), re = rx(p.re), quien = m.lei && m.por ? 'el ERP lo leyó del archivo que subió ' + m.por + (m.en ? ' el ' + fdl(m.en) : '') : m.por ? 'lo marcó ' + m.por + (m.en ? ' el ' + fdl(m.en) : '') : 'lo marcó el auditor';
    const arch = X.files.filter(f => re.test(nrm(f.nombre + ' ' + f.rel)));
    if (m.doc && m.doc.ruta && !arch.some(f => f.ruta === m.doc.ruta)) arch.unshift(X.files.find(f => f.ruta === m.doc.ruta) || { nombre: m.doc.nombre, rel: 'Archivo permanente/' + m.doc.nombre, ruta: m.doc.ruta, anio: '' });
    const ped = (S.docs || []).filter(d => d && (d.sug === p.key || nrm(d.nombre) === nrm(p.pide))).pop() || null;
    const vr = (X.vis || []).find(f => re.test(nrm(f.n)) || nrm(f.n) === nrm(p.t)) || null;
    let est = null;
    if (m.est === 'na') est = { e: 'na', txt: 'No aplica' + (m.nota ? ': ' + m.nota : '') + ' (' + quien + ')' };
    else if (m.vence) est = conFecha(m.vence);
    else if (m.est === 'vigente') est = { e: 'vigente', txt: `Vigente: ${quien}` };
    else if (m.est === 'vencido') est = { e: 'vencido', txt: `Vencido: ${quien}` };
    else if (m.est === 'no') est = { e: 'falta', txt: `No lo tiene: ${quien}` };
    if (!est && p.vig === 'nombramiento' && c && c.rep_legal_vence) est = conFecha(String(c.rep_legal_vence).slice(0, 10), 'Vigente (ficha del cliente)');
    if (!est && p.vig === 'rtu' && X.rtu) { const f = String(X.rtu.fecha_actualizacion || X.rtu.fecha_impresion || X.rtu.created_at || '').slice(0, 10); if (/^\d{4}-\d\d-\d\d$/.test(f)) { est = conFecha(iso(new Date(new Date(f + 'T00:00:00').getTime() + 365 * MS)), 'Al día'); if (est.e === 'vencido') est.txt = `Es del ${fdl(f)}: tiene más de un año, pide uno reciente`; } }
    if (!est && vr) {
      if (vr.vence && vr.est !== 'na' && vr.est !== 'no') est = conFecha(vr.vence);
      else if (vr.est === 'vigente') est = { e: 'vigente', txt: `Vigente en la visita del ${fdl(vr.f)}` };
      else if (vr.est === 'vencido') est = { e: 'vencido', txt: `Vencido en la visita del ${fdl(vr.f)}` };
      else if (vr.est === 'no') est = { e: 'falta', txt: `No lo tenía en la visita del ${fdl(vr.f)}` };
      else if (vr.est === 'na') est = { e: 'na', txt: `No aplica según la visita del ${fdl(vr.f)}` };
    }
    if (!est && arch.length) {
      if (p.vig === 'vida') est = { e: 'vigente', txt: arch.length === 1 ? 'Está en su carpeta' : `Está en su carpeta (${arch.length} archivos)` };
      else if (p.vig === 'anual') { const ys = [String(a.anio), hoy().slice(0, 4)], y = ys.find(z => arch.some(f => f.nombre.includes(z) || f.anio === z)); est = y ? { e: 'vigente', txt: `Está el de ${y} en su carpeta` } : { e: 'sinfecha', txt: 'Está en su carpeta: confirma que sea el de este año' }; }
      else est = { e: 'sinfecha', txt: 'Está en su carpeta, sin fecha de vencimiento: ponla con el lápiz' };
    }
    if (!est && ped && ['recibido', 'verificado'].includes(ped.estado)) est = { e: 'sinfecha', txt: 'El cliente lo entregó: revisa su vigencia' };
    if (!est) est = { e: 'falta', txt: X.sinCarpeta ? 'No hay carpeta que revisar: márcalo con el lápiz' : 'No está en su carpeta Legal ni en el archivo permanente' };
    return { est, arch, ped, vr, m, porRev: ['falta', 'vencido', 'vence', 'sinfecha'].includes(est.e) };
  }
  function resumenDe(o) {
    const L = o.R.permisos.filter(p => p.st.est.e !== 'na'), pr = L.filter(p => p.st.porRev), c = e => L.filter(p => p.st.est.e === e).length;
    return { permisos: L.length, porRevisar: pr.length, vencidos: c('vencido') + c('vence'), faltan: c('falta'), sinFecha: c('sinfecha'), vigentes: c('vigente'), txt: pr.length ? `${pl(pr.length, 'permiso', 'permisos')} por revisar` : L.length ? 'Permisos al día' : '' };
  }
  function calcular(o) { o.x = ctxDe(o); o.R = evaluar(o.x); o.R.permisos.forEach(p => { p.st = estadoP(p, o); }); o.res = resumenDe(o); return o; }

  async function contexto(a, fresco) {
    const k = a.id, ya = Z.cache.get(k);
    if (ya && !fresco && Date.now() - ya.t < 120000) return ya;
    if (Z.carga.has(k)) return Z.carga.get(k);
    const pr = (async () => {
      await datos();
      const c = A.cliDe(a.cliente_id);
      const [l, X, P, rtu] = await Promise.all([pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id }).then(r => r.data || []), archivos(a, c), perfil(c, a), c && A.rtuDe ? A.rtuDe(c).catch(() => null) : null]);
      const S = (l[0] && l[0].S) || { encargo: {}, ruta: {} };
      X.rtu = rtu; X.vis = visitas(S);
      const o = { t: Date.now(), a, c, S, base: l[0] ? l[0].actualizado_en : undefined, X, P };
      calcular(o); Z.cache.set(k, o); return o;
    })();
    Z.carga.set(k, pr);
    try { return await pr; } finally { Z.carga.delete(k); }
  }
  async function guardar(o) {
    const a = o.a;
    try {
      const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: o.S } }, o.base !== undefined ? { base: o.base } : {}));
      o.base = r.data.actualizado_en; o.t = Date.now(); o.X.vis = visitas(o.S); calcular(o);
      if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: o.S, t: Date.now() });
      if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null;
      avisarPanel(o); return true;
    } catch (x) {
      A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + (x.message || x), 10000);
      Z.cache.delete(a.id); return false;
    }
  }
  const enCola = o => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar(o)); return Z.cola; };
  const avisarPanel = o => { try { document.dispatchEvent(new CustomEvent('aud-sug-listo', { detail: { auditoria_id: o.a.id, resumen: o.res } })); } catch (x) { } };

  function resumen(a) {
    if (!a || !A) return null;
    const o = Z.cache.get(a.id);
    if ((!o || Date.now() - o.t > 300000) && !Z.carga.has(a.id) && window.MonterrosoAuditos && window.MonterrosoAuditos.puede()) contexto(a, !!o).then(avisarPanel).catch(() => { });
    return o ? o.res : null;
  }
  const resumenListo = a => contexto(a).then(o => o.res);
  function htmlAviso(a) {
    const r = resumen(a); if (!r || !r.txt) return '';
    return `<button type="button" class="aud-chip ${r.porRevisar ? 'medio' : 'ok'} aud-sg-aviso" data-aud-ir="aud-sug" title="Abre «Sugerencias del cliente»: permisos y licencias con su vigencia, leyes, papeles y riesgos de su giro">${esc(r.txt)}</button>`;
  }

  function enBib(f) {
    const L = LY(); if (!L || !L.TEMAS) return null;
    const todas = L.TEMAS.flatMap(t => t.leyes || []);
    if (f.ley) { const l = todas.find(x => x.id === f.ley); if (l) return l; }
    if (f.confirmar) return null;
    const m = nrm(f.d).match(/(decreto(?:-ley)?|acuerdo gubernativo)\s+(\d+-\d+)/); if (!m) return null;
    const re = new RegExp('(^|[^0-9])' + m[2].replace('-', '\\-') + '([^0-9]|$)');
    return todas.find(l => { const t = nrm(l.titulo + ' ' + (l.ab || []).join(' ')); return t.includes(m[1].split(' ')[0]) && re.test(t); }) || null;
  }

  function alPrograma(S, items) {
    S.secciones = S.secciones || []; S.proc = S.proc || [];
    let sec = S.secciones.find(s => s.sugSec);
    if (!sec) { sec = { id: nid('sec'), titulo: 'Leyes, permisos y riesgos del giro', kit: 'propio', sugSec: true }; S.secciones.push(sec); }
    let n = 0;
    items.forEach(it => { if ((S.proc || []).some(p => p.sugK === it.key)) return; S.proc.push({ id: nid('pr'), sec: sec.id, texto: it.texto, asev: [], refs: [], resp: '', estado: 'pendiente', hEst: '', hReal: '', respuesta: '', evid: '', obs: '', propio: true, sugK: it.key }); n++; });
    return n;
  }
  const enProg = (S, key) => (S.proc || []).some(p => p.sugK === key);
  const uni = S => ((S.int || {}).u || []).filter(u => !u.q);
  const enUni = (S, k) => uni(S).some(u => u.k === k);
  const procDe = (o, it) => {
    if (it.key.startsWith('p:')) return `Verificar que «${it.t}» (${it.ent}) exista y esté vigente: número, fecha de emisión y de vencimiento, y que sus datos coincidan con el RTU. Si falta o venció, documentarlo como hallazgo.`;
    if (it.key.startsWith('l:')) return `Verificar el cumplimiento de ${it.t} (${it.d}).${it.nota ? ' ' + it.nota : ''} Documentar lo que no se cumple.`;
    return `Responder al riesgo «${it.t}»: ${it.resp}`;
  };
  function pedirDocs(S, L) {
    S.docs = S.docs || []; let n = 0;
    L.forEach(p => { if (abiertoPed(p.st.ped)) return; S.docs.push({ id: 'dc' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), nombre: p.pide, sec: p.sec || 'legal', refs: [], estado: 'solicitado', sug: p.key, por: (A.S.yo && A.S.yo.usuario) || '' }); n++; });
    return n;
  }

  const chipE = st => { const [t, c] = ESTS[st.est.e] || ['', '']; return `<span class="aud-chip ${c}" title="${esc(st.est.txt)}">${t}</span>`; };
  const nivel = r => { const s = (+r.imp || 0) * (+r.prob || 0); return s >= 15 ? 'Alto' : s >= 8 ? 'Medio' : 'Bajo'; };
  const porHTML = (it) => `<ul class="aud-sg-por">${(it.por || []).map(p => `<li>${esc(p)}</li>`).join('')}</ul>${it.dudoso ? `<p class="aud-sg-dud">Por confirmar: ${esc(it.dudoso)}</p>` : ''}`;
  const buscador = (k, n, ph) => n > (k === 'perm' ? 12 : 10) ? `<div class="aud-es-bus aud-sg-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-sg-q="${k}" placeholder="${esc(ph)}" autocomplete="off" value="${esc(Z.q[k] || '')}"></label><small data-sg-qn="${k}"></small></div>` : '';
  const txtFila = it => esc(nrm([it.t, it.ent, it.d, it.nota, (it.por || []).join(' ')].join(' ')));

  function filaPerm(p, o, e2) {
    const S = o.S, st = p.st, ped = st.ped, pa = abiertoPed(ped), dis = e2 ? '' : 'disabled', ley = (p.leyes || []).map(k => ({ k, f: D.fuentes[k], l: enBib(D.fuentes[k] || {}) })).find(z => z.l);
    const chips = `${chipE(st)}${p.dudoso ? '<span class="aud-chip medio" title="' + esc(p.dudoso) + '">Por confirmar</span>' : ''}${ped ? `<span class="aud-chip ${pa ? 'medio' : 'ok'}" title="En 02.6 Requerimientos">${pa ? 'Pedido' + (ped.req ? ' · req. ' + esc(String(ped.req)) : ' · va en el siguiente') : 'Entregado'}</span>` : ''}${enProg(S, p.key) ? '<span class="aud-chip" title="Ya tiene su procedimiento en el programa">En el programa</span>' : ''}`;
    const acc = [
      st.arch.length ? `<button type="button" class="m-icono-btn aud-sg-ojo" data-sg-ver="${esc(p.k)}" title="Ver ${esc(st.arch[0].nombre)}" aria-label="Ver ${esc(st.arch[0].nombre)}">${OJO}</button>` : '',
      `<button type="button" class="m-icono-btn" data-sg-lapiz="${esc(p.k)}" title="${e2 ? 'Corregir el estado, el número y la fecha de vencimiento' : 'Ver de dónde sale el estado'}" aria-label="Corregir ${esc(p.t)}">${LAPIZ}</button>`,
      e2 && st.est.e !== 'na' ? bt('Subir', `data-sg-subir="${esc(p.k)}"`, 'Sube el documento de este permiso: se guarda en el archivo permanente, se lee su vencimiento y queda con su ojito') : '',
      !pa && st.est.e !== 'vigente' && st.est.e !== 'na' ? bt('Pedir al cliente', `data-sg-pedir="${esc(p.k)}"`, 'Lo agrega al siguiente requerimiento de documentos (02.6 Requerimientos)', '', dis) : '',
      !enProg(S, p.key) && st.est.e !== 'na' ? bt('Al programa', `data-sg-prog="${esc(p.key)}"`, 'Agrega su procedimiento de verificación al programa de auditoría', '', dis) : '',
      ley ? bt('Ley', `data-sg-ley="${esc(ley.k)}"`, 'Abre ' + ley.f.t + ' en la biblioteca de leyes') : '',
    ].filter(Boolean).join('');
    return `<div class="aud-sg-f${st.est.e === 'na' ? ' q' : ''}" data-sg-fila="perm" data-sg-k="${esc(p.k)}" data-sg-txt="${txtFila(p)}">${e2 && st.est.e !== 'na' && !pa ? `<label class="aud-sg-mk"><input type="checkbox" data-sg-mk="${esc(p.k)}" ${Z.sel.has(p.k) ? 'checked' : ''}><span class="sr-only">Marcar ${esc(p.t)}</span></label>` : '<span class="aud-sg-mk"></span>'}
      <div class="aud-sg-n"><b>${esc(p.t)}</b><small>${esc(p.ent)} · ${esc(D.vig[p.vig] || '')}</small>${porHTML(p)}${p.nota ? `<p class="aud-sg-nota">${esc(p.nota)}</p>` : ''}</div>
      <div class="aud-sg-est"><span class="aud-sg-chips">${chips}</span><small>${esc(st.est.txt)}${st.m.num ? ' · No. ' + esc(st.m.num) : ''}</small></div>
      <div class="aud-sg-acc">${acc}</div></div>`;
  }
  function filaLey(l, o, e2) {
    const S = o.S, b = enBib(l), dis = e2 ? '' : 'disabled';
    return `<div class="aud-sg-f" data-sg-fila="ley" data-sg-txt="${txtFila(l)}"><span class="aud-sg-mk"></span>
      <div class="aud-sg-n"><b>${esc(l.t)}</b><small>${esc(l.d)}${l.art ? ' · ' + esc(l.art) : ''}</small>${porHTML(l)}${l.nota ? `<p class="aud-sg-nota">${esc(l.nota)}</p>` : ''}</div>
      <div class="aud-sg-est"><span class="aud-sg-chips">${b ? '<span class="aud-chip ok" title="' + esc(b.titulo) + '">En la biblioteca</span>' : '<span class="aud-chip medio" title="Agrégala en Políticas de la firma › Leyes y normas › Agregar una ley">Falta en la biblioteca</span>'}${l.confirmar ? '<span class="aud-chip" title="El número del decreto o acuerdo está por confirmar">Número por confirmar</span>' : ''}${enProg(S, l.key) ? '<span class="aud-chip">En el programa</span>' : ''}</span></div>
      <div class="aud-sg-acc">${b ? bt('Ver la ley', `data-sg-ley="${esc(l.k)}"`, 'Abre ' + b.titulo + ' sin salir de esta pantalla') : ''}${!enProg(S, l.key) ? bt('Al programa', `data-sg-prog="${esc(l.key)}"`, 'Agrega al programa el procedimiento para verificar que se cumple', '', dis) : ''}${bt('No aplica', `data-sg-na="${esc(l.key)}"`, 'La pasa a «No aplican» con su motivo; se puede regresar', '', dis)}</div></div>`;
  }
  function filaPap(p, o, e2) {
    const S = o.S, a = o.a, dis = e2 ? '' : 'disabled', B = [];
    let estado = '';
    if (p.tipo === 'vista') B.push(bt('Abrir', `data-sg-ir="${esc(p.ref)}"`, 'Abre ' + p.t));
    if (p.tipo === 'ci') B.push(bt('Abrir', 'data-sg-ir="aud-ci"', 'Abre Riesgos y control interno, donde están los cuestionarios'));
    if (p.tipo === 'prog') { const ya = (S.secciones || []).some(s => s.kit === p.ref); estado = ya ? '<span class="aud-chip ok">Ya está en el programa</span>' : ''; B.push(ya ? bt('Abrir el programa', 'data-sg-ir="aud-programa"', 'Abre el programa de auditoría') : bt('Agregar al programa', `data-sg-kit="${esc(p.ref)}"`, 'Agrega este programa de la biblioteca, con todos sus procedimientos, a esta auditoría', '', dis)); }
    if (p.tipo === 'lib') { const e = LIB && LIB.lib[p.ref]; if (e) { const url = e.i ? `https://drive.google.com/file/d/${encodeURIComponent(e.i)}/view` : `https://drive.google.com/drive/search?q=${encodeURIComponent(e.t)}`; if (LIB.nat && LIB.nat[p.ref] && window.MonterrosoAudBib) B.push(bt('Crear en esta auditoría', `data-sg-lib="${esc(String(p.ref))}"`, 'Crea el papel en esta auditoría y lo abre (si ya está, lo abre)', '', dis)); B.push(`<a class="m-btn m-btn-secundario m-btn-sm" href="${esc(url)}" target="_blank" rel="noopener" title="Abre el archivo original de la biblioteca en Google Drive">Consultar</a>`); } }
    if (p.tipo === 'areas') {
      const L = p.ref.filter(k => PERS.areas[k]);
      if (interna(a)) { const ya = L.filter(k => enUni(S, 'p:' + k)).length, hay = uni(S).length > 0; estado = `<span class="aud-chip ${ya === L.length ? 'ok' : ''}">${ya} de ${L.length} en el universo</span>`; if (ya < L.length) B.push(bt(`Agregar al universo · ${L.length - ya}`, 'data-sg-areas', hay ? 'Agrega al universo de auditoría las áreas del giro que faltan' : 'Primero arma el universo en «Universo de auditoría»', '', e2 && hay ? '' : 'disabled')); B.push(bt('Abrir el universo', 'data-sg-ir="aud-universo"', 'Abre el universo de auditoría')); }
      else B.push(bt('Abrir las entrevistas', 'data-sg-ir="aud-ci"', 'Abre Riesgos y control interno › Entrevistas, que ya trae las áreas del giro'));
    }
    B.push(bt('No aplica', `data-sg-na="${esc(p.key)}"`, 'Lo pasa a «No aplican» con su motivo; se puede regresar', '', dis));
    return `<div class="aud-sg-f" data-sg-fila="pap" data-sg-txt="${txtFila(p)}"><span class="aud-sg-mk"></span>
      <div class="aud-sg-n"><b>${esc(p.t)}</b><small>${esc(TIPO_PAP[p.tipo] || '')}${p.tipo === 'lib' && LIB && LIB.lib[p.ref] && LIB.lib[p.ref].o ? ' · ' + esc(LIB.lib[p.ref].o) : ''}</small>${porHTML(p)}${p.nota ? `<p class="aud-sg-nota">${esc(p.nota)}</p>` : ''}</div>
      <div class="aud-sg-est"><span class="aud-sg-chips">${estado}</span></div>
      <div class="aud-sg-acc">${B.join('')}</div></div>`;
  }
  function filaRie(r, o, e2) {
    const S = o.S, a = o.a, dis = e2 ? '' : 'disabled', n = nivel(r), hay = uni(S).length > 0;
    const ya = interna(a) ? enUni(S, 'sug:' + r.k) : enProg(S, r.key);
    const acc = interna(a)
      ? (ya ? '' : bt('Al universo', `data-sg-uni="${esc(r.k)}"`, hay ? 'Lo agrega al universo de auditoría con su impacto y probabilidad' : 'Primero arma el universo en «Universo de auditoría»', '', e2 && hay ? '' : 'disabled'))
      : (ya ? '' : bt('Al programa', `data-sg-prog="${esc(r.key)}"`, 'Agrega al programa el procedimiento que responde a este riesgo', '', dis));
    return `<div class="aud-sg-f" data-sg-fila="rie" data-sg-txt="${txtFila(r)}"><span class="aud-sg-mk"></span>
      <div class="aud-sg-n"><b>${esc(r.t)}</b><small>Respuesta: ${esc(r.resp)}</small>${porHTML(r)}</div>
      <div class="aud-sg-est"><span class="aud-sg-chips"><span class="aud-chip ${n === 'Alto' ? 'mal' : n === 'Medio' ? 'medio' : 'ok'}" title="Impacto ${r.imp} × probabilidad ${r.prob} = ${r.imp * r.prob}">${n} · ${r.imp}×${r.prob}</span>${ya ? `<span class="aud-chip ok">${interna(a) ? 'En el universo' : 'En el programa'}</span>` : ''}</span></div>
      <div class="aud-sg-acc">${acc}${bt('No aplica', `data-sg-na="${esc(r.key)}"`, 'Lo pasa a «No aplican» con su motivo; se puede regresar', '', dis)}</div></div>`;
  }

  const heroe = (eti, h2, p, extra) => `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">${eti}</span><h2>${h2}</h2><p>${p}</p></div>${extra ? `<div class="aud-heroe-b">${extra}</div>` : ''}</section>`;
  const TIT = 'Sugerencias del cliente';
  async function pintar(cn) {
    cn.innerHTML = A.encabezado('AuditOS', TIT) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Revisando lo que pide su giro…</span></div>';
    let a, o;
    try { await E().leer(); a = E().activa(); if (a) { [o] = await Promise.all([contexto(a, true), libreria()]); } }
    catch (x) { cn.innerHTML = A.encabezado('AuditOS', TIT) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', TIT) + `<div class="aud-app">${heroe('Este cliente', 'Abre una auditoría', 'Escoge en «Mis auditorías» la auditoría del cliente: las sugerencias salen de su giro, su forma, su régimen y sus trabajadores.', '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-aud-ir="aud-auditorias" title="Va a Mis auditorías para escoger cuál trabajar">Ir a Mis auditorías</button>')}</div>`; return; }
    if (!Z.a || Z.a.id !== a.id) { Z.f = 'todos'; Z.sel = new Set(); Z.q = {}; }
    Z.a = a; Z.o = o; dibujar(cn);
  }
  function dibujar(cn) {
    const o = Z.o, a = o.a, S = o.S, R = o.R, x = o.x, e2 = ed(), na = SG(S).na;
    const PM = R.permisos, vis = PM.filter(p => p.st.est.e !== 'na'), pr = vis.filter(p => p.st.porRev);
    const porPedir = vis.filter(p => ['falta', 'vencido', 'vence'].includes(p.st.est.e) && !abiertoPed(p.st.ped) && !p.dudoso);
    const cnt = e => vis.filter(p => p.st.est.e === e).length;
    const prim = porPedir.length ? bt(`Pedir al cliente lo que falta · ${porPedir.length}`, 'data-sg-pedirtodo', 'Agrega al siguiente requerimiento (02.6 Requerimientos) los permisos que faltan o están vencidos', 'm-btn-primario', e2 ? '' : 'disabled') : '';
    const cab = heroe(`${interna(a) ? 'M ONE Assurance' : 'AuditOS'} · ${esc(a.entidad)} ${esc(a.anio || '')}`, pr.length ? esc(pl(pr.length, 'permiso', 'permisos')) + ' por revisar' : vis.length ? 'Sus permisos están al día' : 'Sugerencias del cliente',
      'Lo que pide la ley en Guatemala por su giro, su forma, su régimen, sus trabajadores y su municipio: los permisos y licencias con su vigencia, las leyes que aplican, los papeles de trabajo y los riesgos típicos. Cada sugerencia dice por qué.', prim);
    const chipP = (t, v, mano, tt) => `<span class="aud-chip${mano ? ' aud-sg-mano' : ''}" title="${esc(tt || '')}"><b>${esc(t)}:</b> ${esc(v)}${mano ? ' · corregido' : ''}</span>`;
    const perf = `<section class="aud-card aud-sg-perf"><div class="aud-in-lcab aud-sg-cab"><h3>Con qué se sugiere</h3>${e2 ? `<button type="button" class="m-icono-btn" data-sg-perfil title="Corregir el giro, lo que maneja, la forma, el régimen, los trabajadores, el municipio o la actividad" aria-label="Corregir con qué se sugiere">${LAPIZ}</button>` : ''}</div>
      <div class="aud-sg-chips">${chipP('Giro', x.giro ? nomGiro(x.giro) : 'Sin giro', false, 'Sale de la auditoría')}${chipP('Forma', nomForma(x.forma), x.mano.forma)}${chipP('Régimen', nomReg(x.regimen), x.mano.regimen)}${chipP('Trabajadores', x.emp == null ? 'Sin dato' : String(x.emp), x.mano.emp, x.mano.emp ? '' : 'Sale de Planillas del ERP o de los expedientes de personal')}${chipP('Municipio', x.muni || 'Sin dato', x.mano.muni)}${x.act ? chipP('Actividad', corto(x.act, 60), x.mano.act, x.act) : ''}</div>
      ${x.rasgos.length ? `<p class="m-texto-suave aud-sg-ras">Lo que maneja: ${x.rasgos.map(k => esc(nomRasgo(k))).join(' · ')}</p>` : '<p class="m-texto-suave aud-sg-ras">La auditoría no tiene marcado lo que maneja el cliente: con eso se afinan las sugerencias.</p>'}${!x.giro ? '<p class="aud-sg-dud">La auditoría no tiene giro: solo salen las sugerencias generales.</p>' + (e2 ? `<div class="aud-sg-ponergiro">${bt('Escoger el giro', 'data-sg-perfil', 'Escoge el giro del cliente y lo que maneja: con eso salen sus permisos, leyes, papeles y riesgos', 'm-btn-primario')}</div>` : '') : ''}</section>`;
    const kp = (l, v, s) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b>${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
    const kpis = `<div class="aud-kpis aud-sg-kpis">${kp('Permisos y licencias', vis.length, PM.length - vis.length ? pl(PM.length - vis.length, 'no aplica', 'no aplican') : 'Según su giro')}${kp('Vigentes', cnt('vigente'), 'Con su vencimiento revisado')}${kp('Vencidos o por vencer', cnt('vencido') + cnt('vence'), 'Avisa 60 días antes')}${kp('Faltan o sin fecha', cnt('falta') + cnt('sinfecha'), o.X.sinCarpeta ? 'Sin carpeta que revisar' : 'En su carpeta Legal')}</div>`;
    const F = { todos: ['Todos', vis], rev: ['Por revisar', pr], vig: ['Vigentes', vis.filter(p => p.st.est.e === 'vigente')], ped: ['Pedidos', vis.filter(p => abiertoPed(p.st.ped))], na: ['No aplican', PM.filter(p => p.st.est.e === 'na')] };
    if (!F[Z.f]) Z.f = 'todos';
    const LP = F[Z.f][1], marcables = LP.filter(p => p.st.est.e !== 'na' && !abiertoPed(p.st.ped));
    Z.sel = new Set([...Z.sel].filter(k => marcables.some(p => p.k === k)));
    const barra = e2 && marcables.length ? `<div class="aud-sg-barra" data-sg-barra>${htmlBarra(marcables.length)}</div>` : '';
    const sPerm = `<section class="aud-card" id="aud-sg-perm"><div class="aud-in-lcab aud-sg-cab"><h3>Permisos y licencias</h3>${e2 ? bt('Subir permisos', 'data-sg-subir=""', 'Sube uno o varios documentos: el ERP reconoce qué permiso es y su vencimiento, y los guarda en el archivo permanente') : ''}</div>
      ${e2 ? '<p class="m-texto-suave aud-sg-arr">También puedes arrastrarlos a esta pantalla o al renglón de su permiso: el ERP lee cuál es y cuándo vence.</p>' : ''}
      <div class="erp-chips" role="group" aria-label="Filtrar permisos">${Object.entries(F).map(([k, [n, l]]) => `<button type="button" class="m-chip" data-sg-f="${k}" aria-pressed="${Z.f === k}" title="Muestra ${esc(n.toLowerCase())}">${esc(n)} · ${l.length}</button>`).join('')}</div>
      ${buscador('perm', PM.length, 'Permiso, entidad o por qué')}${barra}
      <div class="aud-sg-lista" data-sg-lista="perm">${LP.length ? LP.map(p => filaPerm(p, o, e2)).join('') : '<p class="m-texto-suave">Nada con ese filtro.</p>'}</div>
      <p class="m-texto-suave aud-sg-pie">El estado sale del lápiz, de la ficha del cliente (nombramiento), del RTU, de las visitas de M ONE Assurance y de los archivos de su carpeta Legal y del archivo permanente. Lo que se pide entra en el siguiente requerimiento (02.6 Requerimientos).</p></section>`;
    const Lv = R.leyes.filter(l => !na[l.key]), Dv = R.papeles.filter(p => !na[p.key]), Rv = R.riesgos.filter(r => !na[r.key]);
    const sLey = `<section class="aud-card"><div class="aud-in-lcab aud-sg-cab"><h3>Leyes que aplican · ${Lv.length}</h3></div>${buscador('ley', Lv.length, 'Ley, decreto o por qué')}<div class="aud-sg-lista" data-sg-lista="ley">${Lv.map(l => filaLey(l, o, e2)).join('') || '<p class="m-texto-suave">Ninguna.</p>'}</div></section>`;
    const sPap = `<section class="aud-card"><div class="aud-in-lcab aud-sg-cab"><h3>Papeles de trabajo sugeridos · ${Dv.length}</h3></div>${buscador('pap', Dv.length, 'Papel o por qué')}<div class="aud-sg-lista" data-sg-lista="pap">${Dv.map(p => filaPap(p, o, e2)).join('') || '<p class="m-texto-suave">Ninguno.</p>'}</div></section>`;
    const sRie = `<section class="aud-card"><div class="aud-in-lcab aud-sg-cab"><h3>Riesgos típicos · ${Rv.length}</h3></div><p class="m-texto-suave">${interna(a) ? '«Al universo» lo agrega al universo de auditoría con su impacto y su probabilidad.' : '«Al programa» agrega el procedimiento que responde al riesgo en «Leyes, permisos y riesgos del giro».'}</p>${buscador('rie', Rv.length, 'Riesgo o respuesta')}<div class="aud-sg-lista" data-sg-lista="rie">${Rv.map(r => filaRie(r, o, e2)).join('') || '<p class="m-texto-suave">Ninguno.</p>'}</div></section>`;
    const todosNa = [...R.leyes, ...R.papeles, ...R.riesgos].filter(z => na[z.key]);
    const sNa = todosNa.length ? `<details class="aud-card aud-sg-nas"><summary><b>No aplican · ${todosNa.length}</b><small>Leyes, papeles y riesgos que se quitaron, con su motivo</small></summary><div class="aud-sg-lista">${todosNa.map(z => { const q = na[z.key] || {}; return `<div class="aud-sg-f q"><span class="aud-sg-mk"></span><div class="aud-sg-n"><b>${esc(z.t)}</b><small>${esc(z.key.startsWith('l:') ? 'Ley' : z.key.startsWith('d:') ? 'Papel de trabajo' : 'Riesgo')} · lo quitó ${esc(q.por || '—')}${q.en ? ' el ' + esc(fdl(q.en)) : ''}${q.motivo ? ': ' + esc(q.motivo) : ''}</small></div><div class="aud-sg-est"></div><div class="aud-sg-acc">${bt('Regresarla', `data-sg-reg="${esc(z.key)}"`, 'La regresa a su lista', '', e2 ? '' : 'disabled')}</div></div>`; }).join('')}</div></details>` : '';
    cn.innerHTML = A.encabezado('AuditOS', TIT) + `<div class="aud-app aud-in aud-sg">${cab}${perf}${kpis}${sPerm}${sLey}${sPap}${sRie}${sNa}${e2 ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
    ['perm', 'ley', 'pap', 'rie'].forEach(k => filtrar(cn, k));
  }
  const htmlBarra = n => `${n > 1 ? `<label class="erp-ficha-si"><input type="checkbox" data-sg-todas ${Z.sel.size && Z.sel.size === n ? 'checked' : ''}><span>Marcar todas · ${n}</span></label>` : ''}${Z.sel.size ? `${bt(`Pedir las marcadas · ${Z.sel.size}`, 'data-sg-pedirmk', 'Agrega las marcadas al siguiente requerimiento (02.6 Requerimientos)')}${bt(`Al programa las marcadas · ${Z.sel.size}`, 'data-sg-progmk', 'Agrega al programa el procedimiento de verificación de las marcadas')}` : ''}`;
  function barra(cn) { const b = cn.querySelector('[data-sg-barra]'); if (!b) return; b.innerHTML = htmlBarra(cn.querySelectorAll('[data-sg-mk]').length); }
  function filtrar(cn, k) {
    const inp = cn.querySelector(`[data-sg-q="${k}"]`); if (!inp) return;
    const q = nrm(inp.value); let n = 0, t = 0;
    cn.querySelectorAll(`[data-sg-lista="${k}"] [data-sg-fila]`).forEach(f => { t++; const si = !q || f.dataset.sgTxt.includes(q); f.hidden = !si; if (si) n++; });
    const c = cn.querySelector(`[data-sg-qn="${k}"]`); if (c) c.textContent = q ? `${n} de ${t}` : '';
  }
  const redib = cn => quieto(cn, () => dibujar(cn));
  async function hacer(cn, cambio, ok) {
    const o = Z.o; if (!ed()) { A.aviso('Solo ver: no puedes cambiar esta auditoría.'); return false; }
    const antes = JSON.stringify(o.S), n = cambio(o.S);
    if (n === 0) { if (ok && ok.nada) A.aviso(ok.nada, 5000); return false; }
    if (await enCola(o)) { if (ok && ok.txt) A.aviso(typeof ok.txt === 'function' ? ok.txt(n) : ok.txt, 7000); redib(cn); return true; }
    o.S = JSON.parse(antes); try { Z.o = await contexto(o.a, true); } catch (x) { } redib(cn); return false;
  }

  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-sg'); if (!raiz) return;
    soltar(cn, raiz);
    raiz.addEventListener('input', e => { const t = e.target; if (t.matches('[data-sg-q]')) { Z.q[t.dataset.sgQ] = t.value; filtrar(cn, t.dataset.sgQ); } });
    raiz.addEventListener('change', e => {
      const t = e.target;
      if (t.matches('[data-sg-mk]')) { if (t.checked) Z.sel.add(t.dataset.sgMk); else Z.sel.delete(t.dataset.sgMk); barra(cn); return; }
      if (t.matches('[data-sg-todas]')) { const on = t.checked; Z.sel = new Set(); cn.querySelectorAll('[data-sg-mk]').forEach(i => { i.checked = on; if (on) Z.sel.add(i.dataset.sgMk); }); barra(cn); }
    });
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return; const ds = b.dataset, o = Z.o, R = o.R;
      const perm = k => R.permisos.find(p => p.k === k), item = key => [...R.permisos, ...R.leyes, ...R.papeles, ...R.riesgos].find(z => z.key === key);
      if (ds.sgF) { Z.f = ds.sgF; redib(cn); return; }
      if (ds.sgIr) { A.ir(ds.sgIr); return; }
      if ('sgPerfil' in ds) { hojaPerfil(cn); return; }
      if ('sgSubir' in ds) { const k = ds.sgSubir; elegirArch(!k, l => subirPerm(cn, l, k || null)); return; }
      if (ds.sgLapiz) { const p = perm(ds.sgLapiz); if (p) hojaPerm(cn, p); return; }
      if (ds.sgVer) { const p = perm(ds.sgVer), f = p && p.st.arch[0]; if (f) verArch(f); return; }
      if (ds.sgLey) { const f = D.fuentes[ds.sgLey], l = f && enBib(f); if (l) verLey(l); return; }
      if ('sgPedirtodo' in ds) { const L = R.permisos.filter(p => p.st.est.e !== 'na' && ['falta', 'vencido', 'vence'].includes(p.st.est.e) && !abiertoPed(p.st.ped) && !p.dudoso); A.confirmar('¿Pedir al cliente lo que falta?', `Entran en el siguiente requerimiento (02.6 Requerimientos):<br>${L.map(p => '· ' + esc(p.pide)).join('<br>')}`, 'Pedir', () => hacer(cn, S => pedirDocs(S, L), { txt: n => `${pl(n, 'documento entra', 'documentos entran')} en el siguiente requerimiento (02.6 Requerimientos).` })); return; }
      if (ds.sgPedir) { const p = perm(ds.sgPedir); if (p) hacer(cn, S => pedirDocs(S, [p]), { txt: `«${p.pide}» entra en el siguiente requerimiento (02.6 Requerimientos).` }); return; }
      if ('sgPedirmk' in ds) { const L = [...Z.sel].map(perm).filter(Boolean); hacer(cn, S => pedirDocs(S, L), { txt: n => `${pl(n, 'documento entra', 'documentos entran')} en el siguiente requerimiento (02.6 Requerimientos).`, nada: 'Las marcadas ya estaban pedidas.' }).then(ok => { if (ok) { Z.sel = new Set(); redib(cn); } }); return; }
      if ('sgProgmk' in ds) { const L = [...Z.sel].map(perm).filter(Boolean); hacer(cn, S => alPrograma(S, L.map(p => ({ key: p.key, texto: procDe(o, p) }))), { txt: n => `${pl(n, 'procedimiento agregado', 'procedimientos agregados')} al programa, en «Leyes, permisos y riesgos del giro».`, nada: 'Las marcadas ya estaban en el programa.' }).then(ok => { if (ok) { Z.sel = new Set(); redib(cn); } }); return; }
      if (ds.sgProg) { const it = item(ds.sgProg); if (it) hacer(cn, S => alPrograma(S, [{ key: it.key, texto: procDe(o, it) }]), { txt: 'Agregado al programa, en «Leyes, permisos y riesgos del giro».' }); return; }
      if (ds.sgUni) { const r = R.riesgos.find(z => z.k === ds.sgUni); if (r) hacer(cn, S => { if (!uni(S).length || enUni(S, 'sug:' + r.k)) return 0; S.int.u.push({ id: nid('u'), k: 'sug:' + r.k, n: r.t, t: 'proceso', d: r.resp, imp: r.imp, prob: r.prob, sug: { imp: r.imp, prob: r.prob, por: r.por.join(', ') }, alc: true, ult: '', resp: '', nota: '' }); return 1; }, { txt: 'Agregado al universo de auditoría.' }); return; }
      if ('sgAreas' in ds) { const p = R.papeles.find(z => z.k === 'areas'); if (p) hacer(cn, S => { if (!uni(S).length) return 0; let n = 0; p.ref.forEach(k => { const ar = PERS.areas[k]; if (!ar || enUni(S, 'p:' + k)) return; S.int.u.push({ id: nid('u'), k: 'p:' + k, n: ar.n, t: 'area', d: ar.d || '', imp: 3, prob: 3, sug: { imp: 3, prob: 3, por: 'giro: ' + nomGiro(o.x.giro).toLowerCase() }, alc: true, ult: '', resp: '', nota: '' }); n++; }); return n; }, { txt: n => `${pl(n, 'área agregada', 'áreas agregadas')} al universo de auditoría.` }); return; }
      if (ds.sgKit) { const P = window.MonterrosoAudProg; if (!P || !P.agregarKit) { A.aviso('Recarga el ERP para agregar programas.'); return; } try { await P.programas(); } catch (x) { A.aviso('No se pudo leer la biblioteca de programas: ' + (x.message || x), 8000); return; } hacer(cn, S => { S.secciones = S.secciones || []; S.proc = S.proc || []; return P.agregarKit(S, ds.sgKit); }, { txt: n => `Programa agregado con ${pl(n, 'procedimiento', 'procedimientos')}.`, nada: 'No se agregó: ya está en el programa o se quitó (en el programa, «Meterla igual» lo regresa).' }); return; }
      if (ds.sgLib) { const Bb = window.MonterrosoAudBib; if (!Bb || !Bb._Z) { A.aviso('Recarga el ERP para abrir la biblioteca.'); return; } const k = +ds.sgLib; Bb._Z.pend = { k, i: 0, desde: 'aud-sug', aud: o.a.id }; A.ir('aud-libcli'); return; }
      if (ds.sgNa) { const it = item(ds.sgNa); if (it) hojaMot(`¿No aplica «${it.t}»?`, 'Pasa a «No aplican» con tu motivo, tus iniciales y la fecha. No se borra: «Regresarla» la vuelve a su lista.', 'No aplica', m => hacer(cn, S => { SG(S).na[it.key] = { motivo: m, en: hoy(), por: A.iniciales() }; return 1; })); return; }
      if (ds.sgReg) { const k = ds.sgReg; hacer(cn, S => { if (!SG(S).na[k]) return 0; delete SG(S).na[k]; return 1; }, { txt: 'Regresó a su lista.' }); }
    });
  }

  const SUB_PERM = { pce: '01.1 Legales y constitutivos', pcs: '01.1 Legales y constitutivos', esc: '01.1 Legales y constitutivos', rpj: '01.1 Legales y constitutivos', ong: '01.1 Legales y constitutivos', nom: '01.2 Accionistas y nombramientos', acc: '01.2 Accionistas y nombramientos', cgc: '01.2 Accionistas y nombramientos', act: '01.4 Gobierno corporativo', rit: '01.6 Manuales politicas y organigrama' };
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sept', 'Oct', 'Nov', 'Dic'];
  const VACIA = /^(de|del|la|las|los|el|y|e|o|u|a|en|para|por|con|su|sus|al|si|que)$/i;
  const cortoCli = a => { const c = A.cliDe(a.cliente_id), s = (c && (c.nombre_simplificado || A.nombreCli(c))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); const b = (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); return b.charAt(0).toUpperCase() + b.slice(1) + (/(s\.\s*a\.?|sociedad an[oó]nima)\s*$/i.test(s) ? 'SA' : ''); };
  const nomPerm = p => String(p.t).replace(/\([^)]*\)|\{[^}]*\}/g, ' ').replace(/[\\/:*?"<>|,.;]+/g, ' ').split(/\s+/).filter(w => w && !VACIA.test(w)).slice(0, 4).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const extDe = n => ((String(n).match(/\.([a-z0-9]+)$/i) || [])[1] || '').toLowerCase();
  const nomArch = (p, a, f) => { const d = new Date(); return `${d.getMonth() + 1} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)} Permiso ${nomPerm(p)} ${cortoCli(a)}.${extDe(f.name) || 'pdf'}`; };
  const subDe = (pm, a, p) => pm.tipo === 'legal' || !a.carpeta || a.carpeta.v !== 2 ? '' : SUB_PERM[p.k] || '01.3 Fiscales y regulatorios';

  async function pdfjs() { if (!window.pdfjsLib) { await A.cargarScript('/app/lib/pdfjs/pdf.min.js'); window.pdfjsLib.GlobalWorkerOptions.workerSrc = '/app/lib/pdfjs/pdf.worker.min.js'; } return window.pdfjsLib; }
  async function ocr(f, tipo) {
    try { const r = await fetch('/api/ocr', { method: 'POST', headers: { 'Content-Type': tipo }, body: await f.arrayBuffer() }); if (!r.ok) return []; return String((await r.json()).texto || '').split(/\r?\n/).filter(s => s.trim()); }
    catch (x) { return []; }
  }
  async function lineasDe(f) {
    const e = extDe(f.name), ES = window.MonterrosoEstados;
    if (e === 'pdf') { let ls = []; try { if (ES && ES.lineasPDF) ls = (await ES.lineasPDF(await pdfjs(), new Uint8Array(await f.arrayBuffer()))).map(l => l.t); } catch (x) { ls = []; } return ls.join('').trim().length > 20 ? ls : ocr(f, 'application/pdf'); }
    if (/^(jpe?g|png|heic|heif)$/.test(e)) return ocr(f, f.type || (e === 'png' ? 'image/png' : /^hei/.test(e) ? 'image/heic' : 'image/jpeg'));
    return [];
  }
  function cualEs(lineas, nombre, L) {
    const etapas = [nrm(String(nombre).replace(/\.[a-z0-9]+$/i, '').replace(/[_-]+/g, ' ')), nrm(lineas.slice(0, 15).join(' ')), nrm(lineas.join(' '))];
    let dudas = [];
    for (const t of etapas) { if (!t) continue; const h = L.filter(p => rx(p.re).test(t)); if (h.length === 1) return { p: h[0], h }; if (h.length > 1 && !dudas.length) dudas = h; }
    return { p: null, h: dudas };
  }
  const MESN = { ene: 1, feb: 2, mar: 3, abr: 4, may: 5, jun: 6, jul: 7, ago: 8, sep: 9, set: 9, oct: 10, nov: 11, dic: 12 };
  function fechasDe(t) {
    const out = [], pon = (i, d, m, y) => { y = +y; if (y < 100) y += 2000; d = +d; m = +m; if (y < 2015 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return; const x = new Date(y, m - 1, d); if (x.getMonth() !== m - 1) return; out.push({ i, f: iso(x) }); };
    t.replace(/\b(\d{1,2})\s*[\/.-]\s*(\d{1,2})\s*[\/.-]\s*(\d{4}|\d{2})\b/g, (z, d, m, y, i) => pon(i, d, m, y));
    t.replace(/\b(\d{4})-(\d{2})-(\d{2})\b/g, (z, y, m, d, i) => pon(i, d, m, y));
    t.replace(/\b(\d{1,2})\s*(?:de\s+)?(ene|feb|mar|abr|may|jun|jul|ago|sep|set|oct|nov|dic)[a-z]*\.?\s*(?:del?\s+)?(\d{4})\b/g, (z, d, m, y, i) => pon(i, d, MESN[m], y));
    return out.sort((x, y) => x.i - y.i);
  }
  const KV = /(vence|vencimiento|vigencia|vigente hasta|valid[oa] hasta|validez|caduc|expira|expiracion|hasta el)/;
  function venceDe(lineas) {
    const L = lineas.map(nrm), cand = [];
    L.forEach((l, i) => { const m = KV.exec(l); if (!m) return; const f = [l.slice(m.index), L[i + 1] || '', L[i + 2] || ''].map(fechasDe).find(z => z.length); if (f) f.forEach(z => cand.push(z.f)); });
    return cand.length ? cand.sort().pop() : '';
  }

  function elegirPerm(nombre, dudas, L) {
    return new Promise(listo => {
      let hecho = false, iv = null;
      const btn = p => `<button type="button" class="aud-sg-ep" data-ep="${esc(p.k)}" data-ep-txt="${esc(nrm(p.t + ' ' + p.ent))}" title="Es «${esc(p.t)}»: se guarda con ese nombre"><b>${esc(p.t)}</b><small>${esc(p.ent)}</small></button>`;
      const otros = L.filter(p => !dudas.includes(p));
      const f = A.abrirHoja('¿Qué permiso es?', `<div class="erp-hoja-cuerpo aud-sg-eph"><p>No reconocí qué permiso es <b>${esc(nombre)}</b>. Escoge cuál es: se guarda con su nombre en el archivo permanente.</p>
        ${L.length > 12 ? `<div class="aud-sg-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-ep-q placeholder="Permiso o entidad" autocomplete="off"></label><small data-ep-n></small></div>` : ''}
        ${dudas.length ? `<h4>Parece uno de estos</h4><div class="aud-sg-epl">${dudas.map(btn).join('')}</div><h4>Los demás</h4>` : ''}<div class="aud-sg-epl">${otros.map(btn).join('')}</div><p class="m-texto-suave" data-ep-nada hidden>Nada con esa búsqueda.</p></div>`, '');
      const fin = p => { if (hecho) return; hecho = true; clearInterval(iv); if (f.isConnected) f.remove(); listo(p); };
      iv = setInterval(() => { if (!f.isConnected) fin(null); }, 300);
      f.addEventListener('click', e => { const b = e.target.closest('[data-ep]'); if (b) fin(L.find(p => p.k === b.dataset.ep) || null); });
      const q = f.querySelector('[data-ep-q]');
      if (q) { q.focus({ preventScroll: true }); q.addEventListener('input', () => { const v = nrm(q.value); let n = 0; f.querySelectorAll('[data-ep]').forEach(b => { const si = !v || b.dataset.epTxt.includes(v); b.hidden = !si; if (si) n++; }); f.querySelector('[data-ep-n]').textContent = v ? pl(n, 'permiso', 'permisos') : ''; f.querySelector('[data-ep-nada]').hidden = n > 0; }); }
    });
  }
  function elegirArch(varios, alEscoger) { const i = document.createElement('input'); i.type = 'file'; i.multiple = varios; i.accept = '.pdf,.jpg,.jpeg,.png,.heic,.heif,.webp,.docx,.doc'; i.addEventListener('change', () => { if (i.files.length) alEscoger([...i.files]); }); i.click(); }
  const chipExt = n => { const e = extDe(n); return `<span class="erp-carga-ext" data-ext="${esc(e)}" aria-hidden="true">${esc(e.toUpperCase().slice(0, 4) || 'ARCH')}</span>`; };
  const enVista = cn => !!cn.querySelector('.aud-sg');

  async function subirPerm(cn, files, k0) {
    if (!ed()) { A.aviso('Solo ver: no puedes cambiar esta auditoría.'); return; }
    const a = Z.o.a; files = files.filter(Boolean); if (!files.length) return;
    let pm = null; try { pm = await E().permanenteDe(a); } catch (x) { pm = null; }
    if (!pm) { A.aviso('Este cliente no tiene archivo permanente ni carpeta Legal donde guardarlo: crea la carpeta de la auditoría en el Panel de trabajo.', 9000); return; }
    const its = files.map(f => ({ f, nombre: f.name, estado: 'espera', etiqueta: 'En espera', que: '' }));
    const h = A.abrirHoja(its.length === 1 ? 'Subir el permiso' : `Subir ${its.length} permisos`, '<div class="erp-hoja-cuerpo" data-sp></div>', '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-sp-re hidden title="Vuelve a intentar los que no se pudieron guardar">Reintentar</button>');
    const caja = h.querySelector('[data-sp]'), re = h.querySelector('[data-sp-re]');
    const pintarV = txt => { caja.innerHTML = `<section class="erp-carga"><header><b>${pl(its.length, 'archivo', 'archivos')}</b><small role="status">${esc(txt)}</small></header><ul>${its.map(x => `<li class="erp-carga-fila" data-estado="${esc(x.estado)}">${chipExt(x.nombre)}<span class="erp-carga-nom"><b>${esc(x.nombre)}</b>${x.que ? `<small>${esc(x.que)}</small>` : ''}</span><span class="erp-carga-pill">${esc(x.etiqueta)}</span></li>`).join('')}</ul></section>`; };
    let sinFecha = null;
    const uno = async (x, i, n) => {
      const o = Z.o; if (!o || o.a.id !== a.id) throw new Error('Se abrió otra auditoría: vuelve a la de este cliente');
      const L = o.R.permisos.filter(p => p.st.est.e !== 'na'), paso = t => { x.etiqueta = t; pintarV(`${t.replace('…', '')} ${i + 1} de ${n}…`); };
      Object.assign(x, { estado: 'leyendo', que: '' }); paso('Leyendo…');
      const ls = await lineasDe(x.f);
      let p = k0 ? L.find(z => z.k === k0) : null;
      if (!p) { const r = cualEs(ls, x.f.name, L); p = r.p || await elegirPerm(x.f.name, r.h, L); }
      if (!p) { Object.assign(x, { estado: 'ya', etiqueta: 'No se subió', que: 'No se escogió qué permiso es' }); return; }
      const vence = p.vig === 'vida' ? '' : venceDe(ls);
      x.que = p.t; paso('Guardando…');
      const r = await A.subirAud(pm, subDe(pm, a, p), nomArch(p, a, x.f), x.f);
      if (!r) { Object.assign(x, { estado: 'ya', etiqueta: 'No se subió', que: p.t }); return; }
      const o2 = Z.o, antes = JSON.stringify(o2.S), g = SG(o2.S).p, m = Object.assign({}, g[p.k] || {});
      delete m.est; delete m.vence;
      Object.assign(m, { doc: { ruta: r.ruta, nombre: r.nombre }, lei: true, en: hoy(), por: A.iniciales() });
      if (vence) m.vence = vence; else if (p.vig === 'vida') m.est = 'vigente';
      g[p.k] = m;
      if (!(await enCola(o2))) { o2.S = JSON.parse(antes); throw new Error(`Quedó en la carpeta como ${r.nombre}, pero no se pudo guardar en la auditoría`); }
      if (enVista(cn)) redib(cn);
      const fv = vence ? conFecha(vence) : null;
      Object.assign(x, { estado: 'ok', etiqueta: fv ? ESTS[fv.e][0] : p.vig === 'vida' ? 'Vigente' : 'Sin fecha', que: `${p.t} · ${fv ? fv.txt : p.vig === 'vida' ? 'no vence' : 'no encontré la fecha de vencimiento: ponla con el lápiz'} · guardado como ${r.nombre}`, p });
      if (!vence && p.vig !== 'vida') sinFecha = p.k;
    };
    const correr = async lista => {
      re.hidden = true;
      for (const [i, x] of lista.entries()) { if (!h.isConnected) break; try { await uno(x, i, lista.length); } catch (e) { Object.assign(x, { estado: 'error', etiqueta: 'No se pudo', que: (e && e.message) || String(e) }); } }
      if (its.some(x => x.estado === 'ok')) { try { const nv = await contexto(a, true); if (Z.o && Z.o.a.id === a.id) { Z.o = nv; if (enVista(cn)) redib(cn); } } catch (x) { } }
      if (!h.isConnected) return;
      const malos = its.filter(x => x.estado === 'error'), bien = its.filter(x => x.estado === 'ok'), nada = its.filter(x => x.estado === 'ya');
      if (!malos.length) {
        h.remove();
        if (bien.length === 1 && its.length === 1) A.aviso(`«${bien[0].p.t}» quedó en el archivo permanente: ${bien[0].que.split(' · ')[1]}.`, 8000);
        else if (bien.length) A.aviso(`${pl(bien.length, 'permiso guardado', 'permisos guardados')} en el archivo permanente${bien.filter(x => x.etiqueta === 'Sin fecha').length ? ' · ' + pl(bien.filter(x => x.etiqueta === 'Sin fecha').length, 'sin fecha: ponla con el lápiz', 'sin fecha: ponlas con el lápiz') : ''}${nada.length ? ' · ' + pl(nada.length, 'sin subir', 'sin subir') : ''}.`, 8000);
        else A.aviso('No se subió nada.', 5000);
        if (sinFecha && its.length === 1 && enVista(cn)) { const p = Z.o.R.permisos.find(z => z.k === sinFecha); if (p) hojaPerm(cn, p, 'No encontré la fecha de vencimiento en el documento: escríbela en «Vence» y guarda.'); }
        return;
      }
      pintarV(`${malos.length === 1 ? '1 no se pudo guardar' : malos.length + ' no se pudieron guardar'}${bien.length ? ' · ' + pl(bien.length, 'guardado', 'guardados') : ''}`);
      re.textContent = malos.length === 1 ? 'Reintentar' : `Reintentar los ${malos.length}`; re.hidden = false;
    };
    re.addEventListener('click', () => correr(its.filter(x => x.estado === 'error')));
    pintarV('Empezando…'); correr(its);
  }
  const conArch = e => !!(e.dataTransfer && [...(e.dataTransfer.types || [])].includes('Files'));
  function soltar(cn, raiz) {
    let ult = null;
    const marca = e => { const fila = e.target.closest && e.target.closest('[data-sg-k]'); if (fila !== ult) { if (ult) ult.classList.remove('aud-sg-sobre'); if (fila) fila.classList.add('aud-sg-sobre'); ult = fila; } raiz.classList.add('aud-sg-soltando'); const cp = document.querySelector('.erp-soltar-capa'); if (cp) cp.hidden = true; };
    const quita = () => { if (ult) ult.classList.remove('aud-sg-sobre'); ult = null; raiz.classList.remove('aud-sg-soltando'); };
    const toma = e => conArch(e) && ed();
    raiz.addEventListener('dragenter', e => { if (!toma(e)) return; e.preventDefault(); e.stopPropagation(); marca(e); });
    raiz.addEventListener('dragover', e => { if (!toma(e)) return; e.preventDefault(); e.stopPropagation(); e.dataTransfer.dropEffect = 'copy'; marca(e); });
    raiz.addEventListener('dragleave', e => { if (!e.relatedTarget || !raiz.contains(e.relatedTarget)) quita(); });
    raiz.addEventListener('drop', e => { if (!toma(e)) return; e.preventDefault(); e.stopPropagation(); const fila = e.target.closest && e.target.closest('[data-sg-k]'); quita(); const l = [...e.dataTransfer.files]; if (l.length) subirPerm(cn, l, fila ? fila.dataset.sgK : null); });
  }

  function hojaMot(titulo, texto, boton, alSi) {
    const f = A.abrirHoja(titulo, `<div class="erp-hoja-cuerpo"><p>${esc(texto)}</p><label class="erp-campo"><span>Motivo</span><textarea rows="3" data-sg-mot placeholder="Por qué no aplica a este cliente"></textarea></label></div>`, `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-sg-motok title="La pasa a «No aplican» con tu motivo">${esc(boton)}</button>`);
    const t = f.querySelector('[data-sg-mot]'); if (t) t.focus({ preventScroll: true });
    f.querySelector('[data-sg-motok]').addEventListener('click', async ev => { const b = ev.currentTarget; if (b.disabled) return; b.disabled = true; try { if (await alSi(t.value.trim()) !== false) f.remove(); } finally { if (f.isConnected) b.disabled = false; } });
  }
  function hojaPerm(cn, p, nota) {
    const o = Z.o, e2 = ed(), dis = e2 ? '' : 'disabled', m = SG(o.S).p[p.k] || {}, auto = estadoP(p, o, true), st = p.st;
    const fuentes = [
      p.vig === 'nombramiento' ? `<li>Ficha del cliente: ${o.c && o.c.rep_legal_vence ? 'el nombramiento vence el ' + esc(fdl(o.c.rep_legal_vence)) : 'sin fecha de vencimiento del nombramiento'}</li>` : '',
      p.vig === 'rtu' ? `<li>RTU en el ERP: ${o.X.rtu ? 'del ' + esc(fdl(o.X.rtu.fecha_actualizacion || o.X.rtu.fecha_impresion || o.X.rtu.created_at)) : 'no hay RTU cargado'}</li>` : '',
      st.vr ? `<li>Visita del ${esc(fdl(st.vr.f))}: ${esc(st.vr.n)}${st.vr.num ? ' · No. ' + esc(st.vr.num) : ''}${st.vr.vence ? ' · vence el ' + esc(fdl(st.vr.vence)) : ''}</li>` : '',
      ...st.arch.slice(0, 8).map((f, i) => `<li class="aud-sg-arch"><button type="button" class="m-icono-btn" data-hp-ver="${i}" title="Ver ${esc(f.nombre)}" aria-label="Ver ${esc(f.nombre)}">${OJO}</button><span>${esc(f.nombre)}<small>${esc(f.anio)} · ${esc(f.rel.split('/').slice(0, -1).join(' › ') || 'Legal')}</small></span></li>`),
      st.ped ? `<li>Requerimientos: «${esc(st.ped.nombre)}» · ${esc(st.ped.estado)}${st.ped.req ? ' · req. ' + esc(String(st.ped.req)) : ''}</li>` : '',
    ].filter(Boolean).join('');
    const opt = (v, t) => `<option value="${v}" ${(m.est || '') === v ? 'selected' : ''}>${esc(t)}</option>`;
    const f = A.abrirHoja(p.t, `<div class="erp-hoja-cuerpo aud-sg-hoja">${nota ? `<p class="aud-sg-hnota" role="status">${esc(nota)}</p>` : ''}
      <p class="m-texto-suave">${esc(p.ent)} · ${esc(D.vig[p.vig] || '')}</p>
      <div class="erp-campos-2">
        <label class="erp-campo"><span>Estado</span><select data-hp="est" ${dis}>${opt('', 'Lo que diga el ERP: ' + (ESTS[auto.est.e] || [''])[0].toLowerCase())}${opt('vigente', 'Vigente')}${opt('vencido', 'Vencido')}${opt('no', 'No lo tiene')}${opt('na', 'No aplica a este cliente')}</select></label>
        <label class="erp-campo"><span>Número o registro</span><input data-hp="num" value="${esc(m.num || '')}" ${dis}></label>
        <label class="erp-campo"><span>Vence</span><input type="date" data-hp="vence" value="${esc(m.vence || '')}" ${dis}></label>
      </div>
      <label class="erp-campo"><span>Nota</span><textarea rows="2" data-hp="nota" placeholder="Qué se vio, quién lo mostró, motivo si no aplica" ${dis}>${esc(m.nota || '')}</textarea></label>
      <p class="m-texto-suave">Sin estado ni fecha, sale solo: ${esc(auto.est.txt)}.</p>
      <h4>De dónde sale</h4><ul class="aud-sg-de">${fuentes || '<li>No hay nada en su carpeta Legal, en el archivo permanente ni en las visitas.</li>'}</ul></div>`,
      e2 ? '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-hp-ok title="Guarda el estado, el número y la fecha de vencimiento">Guardar</button>' : '');
    f.addEventListener('click', ev => { const b = ev.target.closest('[data-hp-ver]'); if (b) verArch(st.arch[+b.dataset.hpVer]); });
    const ok = f.querySelector('[data-hp-ok]'); if (!ok) return;
    ok.addEventListener('click', async () => {
      if (ok.disabled) return; const v = k => f.querySelector(`[data-hp="${k}"]`).value.trim(), n = { est: v('est'), num: v('num'), vence: v('vence'), nota: v('nota') };
      if (n.vence && !/^\d{4}-\d{2}-\d{2}$/.test(n.vence)) { A.aviso('Escribe la fecha completa.'); return; }
      ok.disabled = true;
      const hecho = await hacer(cn, S => { const g = SG(S).p; if (!n.est && !n.num && !n.vence && !n.nota) { if (!g[p.k]) return 0; if (m.doc) { if (Object.keys(g[p.k]).every(z => z === 'doc')) return 0; g[p.k] = { doc: m.doc }; return 1; } delete g[p.k]; return 1; } g[p.k] = Object.assign({}, n, { en: hoy(), por: A.iniciales() }, m.doc ? { doc: m.doc } : {}); return 1; }, { txt: 'Guardado.', nada: 'No había nada que guardar.' });
      if (hecho || f.isConnected) f.remove();
    });
  }
  function hojaPerfil(cn) {
    const o = Z.o, x = o.x, pf = SG(o.S).perfil, au = x.auto;
    const sel = (k, L, actual) => `<select data-pf="${k}"><option value="">Lo que diga el ERP: ${esc(((L.find(z => z[0] === actual) || [, actual || 'sin dato'])[1]).toLowerCase())}</option>${L.map(([v, t]) => `<option value="${v}" ${pf[k] === v ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
    const a0 = o.a, GI = RUTA.GU_SECT || [], RA = RUTA.GU_RASGOS || [], jefe = !!(window.MonterrosoAuditos && window.MonterrosoAuditos.jefe()), ras0 = Array.isArray(a0.rasgos) ? a0.rasgos : [], dj = jefe ? '' : 'disabled';
    const f = A.abrirHoja('Con qué se sugiere', `<div class="erp-hoja-cuerpo aud-sg-hoja">
      <section class="aud-sg-giro"><label class="erp-campo"><span>Giro del cliente</span><select data-pf-giro ${dj}><option value="">Sin giro</option>${GI.map(([k, n]) => `<option value="${esc(k)}" ${a0.sector === k ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>
      <div class="erp-campo"><span>Lo que maneja el cliente (al elegir el giro se marca lo habitual)</span><div class="erp-etapas-sel">${RA.map(([k, n]) => `<label><input type="checkbox" data-pf-r="${esc(k)}" ${ras0.includes(k) ? 'checked' : ''} ${dj}><span>${esc(n)}</span></label>`).join('')}</div></div>
      <p class="m-texto-suave">${jefe ? 'Se guarda en la auditoría: también lo usan las cartas, los pedidos de documentos y el control interno.' : 'El giro y lo que maneja el cliente los cambia Administración o Desarrollador.'}</p></section>
      <h4>Del ERP</h4>
      <p class="m-texto-suave">Sale del ERP; corrígelo solo si no es así. Lo vacío vuelve a lo del ERP.</p>
      <div class="erp-campos-2">
        <label class="erp-campo"><span>Forma</span>${sel('forma', D.formas, au.forma)}</label>
        <label class="erp-campo"><span>Régimen del ISR</span>${sel('regimen', D.regimenes, au.regimen)}</label>
        <label class="erp-campo"><span>Trabajadores</span><input type="number" min="0" step="1" inputmode="numeric" data-pf="emp" value="${esc(pf.emp != null ? pf.emp : '')}" placeholder="${esc(au.emp == null ? 'Sin dato en el ERP' : 'En el ERP: ' + au.emp)}"></label>
        <label class="erp-campo"><span>Municipio</span><input data-pf="muni" value="${esc(pf.muni || '')}" placeholder="${esc(au.muni ? 'En el ERP: ' + au.muni : 'Sin dato en el ERP')}"></label>
      </div>
      <label class="erp-campo"><span>Actividad (como dice el RTU)</span><input data-pf="act" value="${esc(pf.act || '')}" placeholder="${esc(au.act ? corto(au.act, 80) : 'Sin dato en el ERP')}"></label></div>`,
      '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-pf-ok title="Guarda y vuelve a calcular las sugerencias">Guardar</button>');
    const ok = f.querySelector('[data-pf-ok]'), gi = f.querySelector('[data-pf-giro]'), rasDe = () => [...f.querySelectorAll('[data-pf-r]:checked')].map(i => i.dataset.pfR);
    let auto = [];
    gi.addEventListener('change', () => { const s = GI.find(z => z[0] === gi.value), L = (s && s[2]) || []; f.querySelectorAll('[data-pf-r]').forEach(i => { const k = i.dataset.pfR; if (L.includes(k)) { if (!i.checked) { i.checked = true; if (!auto.includes(k)) auto.push(k); } } else if (auto.includes(k)) { i.checked = false; auto = auto.filter(z => z !== k); } }); });
    ok.addEventListener('click', async () => {
      if (ok.disabled) return; const v = k => f.querySelector(`[data-pf="${k}"]`).value.trim(), n = {};
      ['forma', 'regimen', 'muni', 'act'].forEach(k => { if (v(k)) n[k] = v(k); }); if (v('emp') !== '') { const e = Number(v('emp')); if (!(e >= 0) || Math.floor(e) !== e) { A.aviso('Escribe los trabajadores como número entero.'); return; } n.emp = e; }
      ok.disabled = true;
      const ras = rasDe(), cambioG = jefe && (gi.value !== (a0.sector || '') || [...ras].sort().join() !== [...ras0].sort().join());
      if (cambioG) {
        try { const g = await E().guardarAud(Object.assign({}, a0, { sector: gi.value || null, rasgos: ras }), a0.actualizado_en || undefined); o.a = g; Z.a = g; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.delete(g.id); calcular(o); avisarPanel(o); }
        catch (e) { ok.disabled = false; A.aviso(e.codigo === 409 ? 'Otra persona cambió esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla.' : 'No se pudo guardar el giro: ' + (e.message || e), 9000); return; }
        if (JSON.stringify(SG(o.S).perfil) === JSON.stringify(n)) { f.remove(); redib(cn); A.aviso('Guardado: las sugerencias se calcularon de nuevo.'); return; }
      }
      await hacer(cn, S => { const g = SG(S); if (JSON.stringify(g.perfil) === JSON.stringify(n)) return 0; g.perfil = n; return 1; }, { txt: 'Guardado: las sugerencias se calcularon de nuevo.', nada: 'No cambió nada.' });
      f.remove();
    });
  }
  function verArch(fl) {
    if (!fl) return; const L = window.MonterrosoAudLegal;
    if (L && L.verDoc) { L.verDoc({ ruta: fl.ruta, fid: fl.fid, nombre: fl.nombre }); return; }
    window.open('/api/archivo?ruta=' + encodeURIComponent(fl.ruta), '_blank', 'noopener');
  }
  async function verLey(l) {
    const L = LY(); if (!L || !L.pintar) { A.aviso('Recarga el ERP para abrir la biblioteca de leyes.'); return; }
    const f = A.abrirHoja(l.titulo, '<div class="erp-hoja-cuerpo aud-sg-ley" data-sg-leycaja></div>', '');
    f.classList.add('aud-ap-hoja');
    const caja = f.querySelector('[data-sg-leycaja]'), y = window.scrollY, fija = () => { if (Math.abs(window.scrollY - y) > 1) window.scrollTo(0, y); };
    window.addEventListener('scroll', fija); setTimeout(() => window.removeEventListener('scroll', fija), 2500);
    try { await L.pintar(caja, { volver: () => f.remove(), aviso: A.aviso, admin: false, quien: A.iniciales(), ir: v => { f.remove(); A.ir(v); } }); L.abrir(l.id); }
    catch (x) { caja.innerHTML = `<p class="m-texto-suave">No se pudo abrir la ley: ${esc(x.message || x)}</p>`; }
  }

  function iniciar(api) { A = api; }
  const MOD = { iniciar, pintar };
  window.MonterrosoAudVistas = window.MonterrosoAudVistas || {};
  window.MonterrosoAudVistas['aud-sug'] = MOD;
  return { iniciar, pintar, resumen, resumenListo, htmlAviso, motor: { prueba, aplica, evaluar, estadoP, conFecha, ponerDatos: (d, r, p) => { D = d; RUTA = r; PERS = p; }, ponerApi: api => { A = api; } }, _Z: Z };
})();
