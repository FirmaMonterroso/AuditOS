window.MonterrosoAudCI = (() => {
  let A = null, CAT = null;
  const Z = { a: null, S: null, base: undefined, tab: 'cu', area: null, mt: 'PL-48', tm: null, cola: null, q: '', ent: null, giro: undefined, paSel: {}, moTodos: false };
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc;
  const C = () => window.MonterrosoAudCifras;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); if (m) return `${m[3]}/${m[2]}/${m[1]}`; const d = new Date(f || ''); return isNaN(d) ? '' : `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`; };
  const nrm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const SUB = '02 Planificacion/02.4 Riesgos y control interno';
  const FIRMAS = [['elaboro', 'Elaboró'], ['reviso', 'Revisó'], ['autorizo', 'Autorizó']];
  const NIV = ['Alto', 'Medio', 'Bajo'], TCT = ['Preventivo', 'Detectivo'], RES_M = ['Control efectivo', 'Control deficiente', 'No se probó'];
  const OBJ_CI = 'Evaluar el diseño y la implementación del control interno relevante para la auditoría (NIA 315 y NIA 265, COSO 2013): cada pregunta declara la respuesta que indica control; con las respuestas se califica el control del área y se identifican las deficiencias.';
  const OBJ_MR = 'Papel de trabajo según NIA 315 y NIA 330: identifica los riesgos del ciclo, los controles que los mitigan y el procedimiento de auditoría que responde a cada uno. Los controles descritos son los de la plantilla de la firma: confirma con el cliente cuáles existen en realidad y borra o ajusta los que no.';

  async function catalogo() { if (CAT) return CAT; const [r, q] = await Promise.all([fetch('/app/auditos-datos/ci.json', { cache: 'no-cache' }), fetch('/app/auditos-datos/pers.json', { cache: 'no-cache' })]); if (!r.ok || !q.ok) throw new Error('no se pudo leer los modelos de control interno'); const c = await r.json(); c.p = await q.json(); c.sect = {}; try { const rj = await fetch('/app/auditos-datos/ruta.json').then(x => x.json()); (rj.GU_SECT || []).forEach(x => { c.sect[x[0]] = x[1]; }); } catch (x) { c.sect = {}; } CAT = c; return CAT; }
  const sugerir = n => { const t = nrm(n); for (const [re, k] of CAT.sug) if (new RegExp(re).test(t) && CAT.modelos[k]) return k; return 'general'; };
  const ci = S => { S.ci = S.ci || {}; const c = S.ci; if (c.alto === undefined) c.alto = 75; if (c.medio === undefined) c.medio = 50; c.preguntas = c.preguntas || []; c.modelos = c.modelos || {}; c.def = c.def || {}; return c; };
  const ceds = S => { S.cedulas = S.cedulas || {}; return S.cedulas; };
  const cedCI = (S, area) => Object.values(ceds(S)).find(c => c && c.tipo === 'cicuest' && (c.area || '') === (area || ''));
  const firmaDe = (c, k) => { const f = c && c.firmas && c.firmas[k]; if (!f) return null; if (f.nombre) return f; return { nombre: 'Firmado en AuditOS', en: f.f || '', deAuditOS: true }; };
  const cerrada = c => !!firmaDe(c, 'autorizo');
  const FX = () => window.MonterrosoAudFirma;
  function firmaMod() {
    const listo = () => { FX().iniciar(A); return FX(); };
    if (FX()) return Promise.resolve(listo());
    return new Promise((ok, mal) => {
      let s = document.querySelector('script[src="/app/auditos-firma.js"]');
      if (!s) { s = document.createElement('script'); s.src = '/app/auditos-firma.js'; document.head.appendChild(s); }
      const t = setTimeout(() => FX() ? ok(listo()) : mal(new Error('no se pudo cargar la firma electrónica')), 15000);
      s.addEventListener('load', () => { clearTimeout(t); if (FX()) ok(listo()); else mal(new Error('no se pudo cargar la firma electrónica')); });
      s.addEventListener('error', () => { clearTimeout(t); mal(new Error('no se pudo cargar la firma electrónica')); });
    });
  }
  const snR = v => v === 'SI' ? 'Sí' : v === 'NO' ? 'No' : v === 'NA' ? 'N/A' : '—';
  function textoFirma(c) {
    const a = Z.a || {}, L = [`Entidad: ${a.entidad || ''} ${a.anio || ''}`, `Referencia: ${c.ref}`, `Documento: ${c.titulo || ''}`];
    if (c.tipo === 'entrevista') { L.push(`Fecha: ${c.fecha || ''}`, `Lugar o medio: ${c.lugar || ''}`); let tema = null; (c.preguntas || []).forEach((q, i) => { if (q.tema !== tema) { tema = q.tema; L.push(`Tema: ${q.tema || 'Otras'}`); } L.push(`${i + 1}. ${q.q || ''}`, `Respuesta: ${String(q.r || '').trim() || '—'}`); }); }
    else pregs(Z.S, c.area).forEach((q, i) => L.push(`${i + 1}. ${q.q || ''}`, `Respuesta: ${snR(q.r)}`));
    return L.join('\n');
  }
  function docLeerCi(c) {
    const a = Z.a, F = FX();
    if (c.tipo === 'entrevista') { const B = []; let cur = null; c.preguntas.forEach((q, i) => { const t = q.tema || 'Otras'; if (!cur || cur.tema !== t) { cur = { tema: t, desde: i + 1, filas: [] }; B.push(cur); } cur.filas.push({ q: q.q, r: String(q.r || '').trim() }); }); return F.docLeer({ titulo: `${c.ref} · ${c.titulo}`, sub: `${a.entidad} ${a.anio}${c.fecha ? ' · ' + fdl(c.fecha) : ''}${c.lugar ? ' · ' + c.lugar : ''}`, bloques: B }); }
    return F.docLeer({ titulo: `${c.ref} · ${c.titulo}`, sub: `${a.entidad} ${a.anio}`, bloques: [{ filas: pregs(Z.S, c.area).map(q => ({ q: q.q, r: q.r ? snR(q.r) : '' })) }] });
  }
  const estFirma = c => { const x = c && c.firmaCli, F = FX(); return x && F ? F.estado(x, textoFirma(c)) : ''; };
  const chipFirma = c => !c || !c.firmaCli ? '' : estFirma(c) === 'desactualizada' ? '<span class="aud-ci-niv n-medio">Firma desactualizada</span>' : '<span class="aud-ci-ok">✓ Firmada</span>';
  function firmaCliHTML(c, ed, lk) {
    const F = FX(), x = c.firmaCli, ent = c.tipo === 'entrevista', quien = ent ? 'del entrevistado' : 'de quien respondió', puede = ed && !lk;
    if (!x) return `<section class="aud-card aud-fir-sec"><div class="aud-fir-sec-cab"><h3>Firma ${quien}</h3><span class="aud-fir-est">Sin firmar</span></div><p class="m-texto-suave">${ent ? 'Al terminar, la persona entrevistada lee sus respuestas' : 'La persona que respondió el cuestionario lee sus respuestas'} y firma con el dedo, el lápiz o el mouse en este equipo (celular, tablet o computadora). Queda la constancia con su nombre, cargo, DPI, fecha, hora y código de integridad (firma electrónica simple, Decreto 47-2008) y el PDF firmado se guarda en 02.4.</p>${puede ? `<div class="aud-acc"><button type="button" class="m-btn m-btn-primario m-btn-sm" data-ci-ffirmar title="Abre la hoja a pantalla completa para que la persona lea y firme en este equipo">Firmar en este equipo</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ci-fremota title="Manda el documento al celular de la persona para que firme desde allí; disponible cuando se conecte la nube">Enviar a su celular</button></div>` : lk ? '<p class="m-texto-suave">Está autorizada: hay que reabrirla para pedir la firma.</p>' : ''}</section>`;
    const est = F ? F.estado(x, textoFirma(c)) : '', des = est === 'desactualizada';
    return `<section class="aud-card aud-fir-sec${des ? ' aud-fir-des' : ''}" data-ci-fsec><div class="aud-fir-sec-cab"><h3>Firma ${quien}</h3><span class="aud-fir-est ${est}" data-ci-fest>${!est ? 'Firmada' : des ? 'Desactualizada' : '✓ Vigente'}</span></div>${F ? F.resumenHTML(x) : `<p>Firmó ${esc(x.nombre)} · ${esc(x.cargo)}</p>`}
      <p class="aud-fir-aviso" data-ci-fsolo-des ${des ? '' : 'hidden'}>Después de firmar cambió el contenido y el código ya no cuadra. Pide que la persona lea y firme de nuevo; la firma anterior queda en el historial.</p>
      <div class="aud-acc">${puede ? `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-ci-ffirmar data-ci-fsolo-des ${des ? '' : 'hidden'} title="Abre la hoja para que la persona lea el contenido actual y firme otra vez">Firmar de nuevo</button>` : ''}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ci-fver title="Muestra quién firmó, cuándo, con qué medio y el código de integridad, y comprueba que el contenido no cambió">Ver constancia</button>${x.pdf ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ci-fpdf title="Abre el PDF firmado que está en la carpeta de la auditoría">Ver el PDF firmado</button>' : ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ci-fguardar data-ci-fsolo-vig ${des ? 'hidden' : ''} title="Arma el PDF con el papel firmado y la constancia, y lo guarda en 02.4 Riesgos y control interno">Guardar el PDF firmado en 02.4</button>` : ''}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ci-fbajar data-ci-fsolo-vig ${des ? 'hidden' : ''} title="Arma el PDF con el papel firmado y la constancia, y lo deja en Descargas">Descargar constancia</button></div></section>`;
  }
  const firmaPapel = c => { const x = c && c.firmaCli, F = FX(); if (!x || !F || F.estado(x, textoFirma(c)) !== 'vigente') return ''; return `<h2>${c.tipo === 'entrevista' ? 'Firma del entrevistado' : 'Firma de quien respondió'}</h2><div class="aud-fir-pt"><img src="${esc(x.png)}" alt="Firma de ${esc(x.nombre)}"><div><b>${esc(x.nombre)}</b><small>${esc(x.cargo)} · DPI ${esc(F.dpiTxt(x.dpi))}</small><small>Firmó el ${esc(F.fechaTxt(x.fecha))} a las ${esc(F.horaTxt(x.fecha))} · código ${esc(String(x.hash || '').slice(0, 16).toUpperCase())}… (firma electrónica simple, Decreto 47-2008)</small></div></div>`; };

  function areas(S) {
    const out = [{ id: '', n: 'General (ambiente de control)', modelo: ci(S).modelos[''] || 'general' }], B = S.balanza, ya = new Set(['']);
    if (B && (B.rows || []).length && C()) { const EST = C().estados(B), CL = { 1: 'Activo', 2: 'Pasivo', 3: 'Patrimonio', 4: 'Ingresos', 5: 'Costos', 6: 'Gastos', 7: 'Gastos', 8: 'Otros ingresos y gastos' };
      Object.keys(EST.por).map(Number).filter(k => k >= 1 && k <= 8).sort((x, y) => x - y).forEach(k => Object.keys(EST.por[k]).sort((x, y) => x.localeCompare(y, 'es', { numeric: true })).forEach(g => { const id = 'g:' + g, n = `${CL[k]} › ${g} ${EST.nom(g) || ''}`.trim(); ya.add(id); out.push({ id, n, modelo: ci(S).modelos[id] || sugerir(EST.nom(g) || '') }); })); }
    [...new Set(ci(S).preguntas.map(q => q.area || ''))].filter(id => !ya.has(id)).forEach(id => { const c = cedCI(S, id); out.push({ id, n: (c && String(c.titulo || '').replace(/^Control interno · /, '')) || 'De AuditOS · ' + id, modelo: ci(S).modelos[id] || 'general', ajena: true }); });
    return out;
  }
  const pregs = (S, area) => ci(S).preguntas.filter(q => (q.area || '') === (area || ''));
  function res(S, area) { const L = pregs(S, area), ap = L.filter(q => q.r && q.r !== 'NA'), ok = ap.filter(q => q.r === q.esp).length, p = ap.length ? Math.round(ok / ap.length * 100) : 0, c = ci(S); return { tot: L.length, resp: L.filter(q => q.r).length, ap: ap.length, ok, no: ap.length - ok, p, nivel: !ap.length ? '—' : p >= c.alto ? 'ALTO' : p >= c.medio ? 'MEDIO' : 'BAJO' }; }
  function refDe(S, area) { const base = 'CI-' + (area ? String(area).replace(/^g:/, '').replace(/[^\w.-]/g, '') : 'GEN'); let r = base, i = 2; while (ceds(S)[r] && (ceds(S)[r].area || '') !== (area || '')) r = base + '-' + i++; return r; }
  function cedAsegurar(S, ar) { let c = cedCI(S, ar.id); if (c) return c; const ref = refDe(S, ar.id); c = ceds(S)[ref] = { ref, nivel: 'ci', tipo: 'cicuest', padre: 'GEN', area: ar.id, titulo: 'Control interno · ' + ar.n, firmas: {}, version: 1, obs: '', conclusion: '' }; return c; }
  function cargarModelo(S, area, k) { const m = CAT.modelos[k]; if (!m) return 0; const ya = new Set(pregs(S, area).map(q => nrm(q.q))); let n = 0; m.q.forEach(([q, esp], i) => { if (ya.has(nrm(q))) return; ci(S).preguntas.push({ id: 'ci' + Date.now().toString(36) + '_' + i, q, esp, r: '', obs: '', area: area || '' }); n++; }); return n; }
  const matStats = c => { const R = (c && c.filas) || []; return { tot: R.length, prob: R.filter(r => r.res).length, def: R.filter(r => r.res === 'Control deficiente').length, alto: R.filter(r => r.nivel === 'Alto').length }; };
  function deficiencias(S) {
    const out = [], AR = areas(S), nom = id => (AR.find(a => a.id === (id || '')) || { n: id }).n;
    ci(S).preguntas.forEach(q => { if (q.r && q.r !== 'NA' && q.esp && q.r !== q.esp) out.push({ k: 'q:' + q.id, de: 'Cuestionario · ' + nom(q.area), t: q.q, det: `Respuesta: ${q.r === 'SI' ? 'Sí' : 'No'} (indica control: ${q.esp === 'SI' ? 'Sí' : 'No'})`, obs: q.obs || '' }); });
    Object.keys(CAT.matrices).forEach(k => { const c = ceds(S)[k]; if (!c || c.tipo !== 'matriz') return; (c.filas || []).forEach((r, i) => { if (r.res === 'Control deficiente') out.push({ k: 'm:' + k + ':' + i, de: CAT.matrices[k].n.replace(/^\d+ · /, ''), t: r.riesgo, det: 'Control: ' + (r.control || '—'), obs: r.obs || '' }); }); });
    ents(S).forEach(c => (c.preguntas || []).forEach(q => { if (q.alerta) out.push({ k: 'e:' + c.ref + ':' + q.id, de: 'Entrevista · ' + (c.rolN || c.cargo || c.ref) + (c.nombre ? ' (' + c.nombre + ')' : ''), t: q.q, det: 'Respuesta: ' + (String(q.r || '').trim() || '—'), obs: '' }); }));
    return out;
  }
  const aprobadoCI = S => { if (!S || !S.ci) return false; const L = Object.values(S.cedulas || {}).filter(c => c && c.tipo === 'cicuest' && pregs(S, c.area).length); return L.length >= 2 && L.every(cerrada); };
  const ASE = [['eo', 'Existencia u ocurrencia'], ['in', 'Integridad'], ['va', 'Valuación y exactitud'], ['de', 'Derechos y obligaciones'], ['pr', 'Presentación y revelación']];
  const ENF = ['De controles', 'Sustantivo', 'Combinado'], NV3 = ['Alto', 'Medio', 'Bajo'];
  const MOD_MT = { ppe: 'PL-48', depreciacion: 'PL-48', compras: 'PL-49', cxp: 'PL-50', inventarios: 'PL-51', costoventas: 'PL-51', nomina: 'PL-52', provisiones: 'PL-52', honorarios: 'PL-52', caja: 'PL-53', bancos: 'PL-53', fondos: 'PL-53', inversiones: 'PL-53', prestamos: 'PL-53', cxc: 'PL-54', ventasfel: 'PL-54', ingresos: 'PL-54' };
  const OBJ_EN = 'Obtener de las personas clave el entendimiento de la entidad y sus controles e indagar lo que piden las NIA: fraude (240), cumplimiento de leyes (250), litigios (501), partes relacionadas (550), hechos posteriores (560) y empresa en funcionamiento (570). Las respuestas que revelan un riesgo o un incumplimiento se marcan como alerta.';
  const OBJ_ME = 'Resumir por cuenta significativa el riesgo inherente, el riesgo de control y el riesgo combinado, y definir la estrategia de auditoría: dónde se confía en los controles y dónde se aplica un enfoque sustantivo o combinado (NIA 315 y NIA 330).';
  function persTipo(a) { const c = A.cliDe(a.cliente_id) || {}, n = nrm(c.nombre_empresa || ''), s = a.sector || ''; if (c.es_onl || /asociaci|fundaci|patronato|iglesia|comite/.test(n) || ['ong', 'iglesia'].includes(s)) return 'asoc'; if (/cooperativa/.test(n) || s === 'financiero') return 'coop'; if (c.tipo_contribuyente === 'individual') return 'ind'; return 'sa'; }
  const TIPO_N = { asoc: 'asociación, fundación o patronato', sa: 'sociedad', coop: 'cooperativa', ind: 'empresa individual' };
  const persRoles = a => { const t = persTipo(a), s = a.sector || ''; return CAT.p.roles.filter(([, , , pp, ss]) => (pp.includes('*') || pp.includes(t)) && (!ss || ss.includes(s))).map(([id, n, g]) => ({ id, n, g: g.split(' ') })); };
  const rolInfo = id => { const r = CAT.p.roles.find(x => x[0] === id); return r ? { id, n: r[1], g: r[2].split(' ') } : { id, n: id, g: ['dir'] }; };
  function persPreguntas(rol) { const R0 = rolInfo(rol), esp = [], gen = []; CAT.p.banco.forEach(([tema, tags, q]) => { const T = tags.split(' '); if (tema === 'Rol') { if (T.includes(rol)) esp.push({ tema: 'Propias del cargo', q }); } else if (T.some(t => R0.g.includes(t))) gen.push({ tema, q }); }); return esp.concat(gen); }
  const ents = S => Object.values(ceds(S)).filter(c => c && c.tipo === 'entrevista').sort((x, y) => String(x.ref).localeCompare(String(y.ref), 'es', { numeric: true }));
  const entSigRef = S => { let n = 1; while (ceds(S)['CI-E.' + n]) n++; return 'CI-E.' + n; };
  const nuevaEnt = (S, rol, rolN, L) => { const ref = entSigRef(S), t = Date.now().toString(36); return ceds(S)[ref] = { ref, nivel: 'ci', tipo: 'entrevista', padre: 'GEN', titulo: 'Entrevista · ' + rolN, rol, rolN, nombre: '', cargo: /^area:/.test(rol) ? '' : rolN, fecha: '', lugar: '', preguntas: L.map((x, i) => ({ id: 'pq' + t + '_' + i, tema: x.tema, q: x.q, r: '', alerta: false })), firmas: {}, version: 1, obs: '', conclusion: '' }; };
  function memoFilas(S) {
    const B = S.balanza; if (!B || !(B.rows || []).length || !C()) return [];
    const EST = C().estados(B), V = window.MonterrosoAudMat ? window.MonterrosoAudMat.vigente(S) : null, mat = V && V.mat > 0 ? V.mat : 0, CL = { 1: 'Activo', 2: 'Pasivo', 3: 'Patrimonio', 4: 'Ingresos', 5: 'Costos', 6: 'Gastos', 7: 'Gastos', 8: 'Otros ingresos y gastos' };
    const out = []; Object.keys(EST.por).map(Number).filter(k => k >= 1 && k <= 8).sort((x, y) => x - y).forEach(k => Object.keys(EST.por[k]).sort((x, y) => x.localeCompare(y, 'es', { numeric: true })).forEach(g => { const v = Math.abs(Number(EST.por[k][g]) || 0); out.push({ g, n: `${CL[k]} › ${g} ${EST.nom(g) || ''}`.trim(), sal: v, sig: mat ? v >= mat : true }); }));
    return out;
  }
  const sugRC = (S, g) => { const r = res(S, 'g:' + g); return r.nivel === 'ALTO' ? 'Bajo' : r.nivel === 'MEDIO' ? 'Medio' : r.nivel === 'BAJO' ? 'Alto' : ''; };
  const sugRI = (S, g) => { const ar = areas(S).find(x => x.id === 'g:' + g), k = ar && MOD_MT[ar.modelo], c = k && ceds(S)[k]; if (!c || c.tipo !== 'matriz') return ''; const L = (c.filas || []).map(r => r.nivel); return L.includes('Alto') ? 'Alto' : L.includes('Medio') ? 'Medio' : L.includes('Bajo') ? 'Bajo' : ''; };
  const comb = (ri, rc) => { const v = { Alto: 3, Medio: 2, Bajo: 1 }; if (!v[ri] || !v[rc]) return ''; const t = v[ri] + v[rc]; return t >= 5 ? 'Alto' : t === 4 ? 'Medio' : 'Bajo'; };
  const memoDe = (S, f) => { const c = ceds(S)['PL-64'], x = (c && c.filas && c.filas[f.g]) || {}, ri = x.ri || sugRI(S, f.g), rc = x.rc || sugRC(S, f.g); return { x, ri, rc, riS: !x.ri && !!ri, rcS: !x.rc && !!rc, co: comb(ri, rc) }; };
  const memoAseg = S => { const c = ceds(S)['PL-64']; if (c) { c.filas = c.filas || {}; return c; } return ceds(S)['PL-64'] = { ref: 'PL-64', nivel: 'ci', tipo: 'memo', padre: 'GEN', titulo: 'Memorando de riesgo combinado y estrategia de auditoría', filas: {}, estrategia: '', firmas: {}, version: 1, obs: '', conclusion: '' }; };
  const aprobadaMR = S => { const L = Object.values((S && S.cedulas) || {}).filter(c => c && c.tipo === 'matriz' && /^PL-(4[89]|5[0-4])$/.test(c.ref)); return L.length >= 1 && L.every(cerrada); };

  async function cargar(a) {
    await catalogo();
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (!Z.a || Z.a.id !== a.id) { Z.area = null; Z.q = ''; Z.ent = null; Z.giro = undefined; Z.paSel = {}; }
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} }; ci(Z.S); ceds(Z.S);
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };
  const despues = () => { clearTimeout(Z.tm); Z.tm = setTimeout(enCola, 700); };
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop; fn(); se.scrollTop = y; };
  const arriba = cn => { const h = cn.querySelector('.aud-ci'); if (h) h.scrollIntoView({ block: 'start' }); };

  async function pintar(cn) {
    const T = 'Riesgos y control interno';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) { await cargar(a); await firmaMod().catch(() => null); } } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">02.4</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" title="Abre «Mis auditorías» para escoger la auditoría que vas a trabajar" class="aud-btn aud-oro" data-aud-ir="aud-auditorias">Ir a Mis auditorías</button></div></section></div>`; return; }
    dibujar(cn);
  }
  const infoTxt = r => `${r.resp} de ${r.tot} respondidas · ${r.ok} cumplen y ${r.no} no`;
  const chipNiv = r => r.nivel === '—' ? '<span class="aud-ci-niv">Sin calificar</span>' : `<span class="aud-ci-niv n-${r.nivel.toLowerCase()}">${r.nivel} · ${r.p} %</span>`;
  function firmasHTML(c, ed) {
    const lk = cerrada(c), yo = String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
    return `<section class="aud-card"><h3>Firmas</h3><div class="aud-mt-fs">${FIRMAS.map(([f, t]) => { const x = firmaDe(c, f); return `<div class="aud-mt-fi"><span class="aud-eti">${t}</span>${x ? `<b>${esc(x.nombre)}</b><small>${esc(fdl(x.en))}</small>${ed && !x.deAuditOS && x.email === yo && (f === 'autorizo' || !lk) ? `<button type="button" title="Quita tu firma de este papel; puedes volver a firmar" class="m-btn m-btn-secundario m-btn-sm" data-ci-quitar="${f}">Quitar mi firma</button>` : ''}` : ed && !lk ? `<button type="button" title="${f === 'autorizo' ? 'Autoriza el papel: queda cerrado hasta que Administración lo reabra' : 'Pone tu nombre y la fecha de hoy como «' + t + '»'}" class="m-btn m-btn-secundario m-btn-sm" data-ci-firmar="${f}">Firmar</button>` : '<small>Sin firmar</small>'}</div>`; }).join('')}</div>${lk && window.MonterrosoAuditos.jefe() ? '<div class="aud-acc"><button type="button" title="Quita la autorización para volver a hacer cambios; pide confirmar y queda en el historial" class="m-btn m-btn-secundario m-btn-sm" data-ci-reabrir>Reabrir (quita la autorización)</button></div>' : ''}</section>`;
  }
  const obsHTML = (c, dis) => `<section class="aud-card"><div class="aud-cn-meta"><label class="erp-campo aud-cn-ancho"><span>Observaciones</span><textarea rows="3" data-ci-c="obs" ${dis} placeholder="Qué hiciste, a quién preguntaste y qué queda por aclarar.">${esc(c.obs || '')}</textarea></label><label class="erp-campo aud-cn-ancho"><span>Conclusión</span><textarea rows="3" data-ci-c="conclusion" ${dis} placeholder="¿El control del área es confiable? ¿Cómo afecta la naturaleza, el momento y el alcance de las pruebas?">${esc(c.conclusion || '')}</textarea></label></div></section>`;
  const masHTML = (papel, ed, obj, extra) => `<details class="aud-card aud-mas"><summary><b>Más</b><small>El papel de trabajo en PDF${papel ? ' (guardado el ' + esc(fdl(papel.en)) + ')' : ''} y el objetivo</small></summary><div class="aud-acc">${ed ? `<button type="button" title="Arma el PDF de este papel y lo guarda en la carpeta 02.4 Riesgos y control interno" class="m-btn m-btn-secundario m-btn-sm" data-ci-pdf>${papel ? 'Volver a guardar' : 'Guardar'} el papel de trabajo (PDF a 02.4)</button>` : ''}${papel ? '<button type="button" title="Abre el PDF que ya se guardó de este papel" class="m-btn m-btn-secundario m-btn-sm" data-ci-ver>Ver el PDF</button>' : ''}${extra || ''}</div><h3>Objetivo</h3><p class="m-texto-suave">${esc(obj)}</p></details>`;

  function dibujar(cn) {
    const a = Z.a, S = Z.S, ed = E().puedeEditar(a), AR = areas(S), DF = deficiencias(S);
    const nCu = AR.filter(x => pregs(S, x.id).length).length, nMr = Object.keys(CAT.matrices).filter(k => ceds(S)[k]).length, nEn = ents(S).length;
    const heroe = `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">02.4 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>Riesgos y control interno</h2><p>${nCu} ${nCu === 1 ? 'cuestionario empezado' : 'cuestionarios empezados'}${aprobadoCI(S) ? ' · todos autorizados ✓' : ''}, ${nMr} ${nMr === 1 ? 'matriz' : 'matrices'} de riesgos${aprobadaMR(S) ? ' · autorizadas ✓' : ''}, ${nEn} ${nEn === 1 ? 'entrevista' : 'entrevistas'}${cerrada(ceds(S)['PL-64']) ? ', memorando autorizado ✓' : ''} y ${DF.length} ${DF.length === 1 ? 'deficiencia' : 'deficiencias'} de control.</p></div></section>`;
    const tabs = `<div class="erp-chips" role="group" aria-label="Riesgos y control interno">${[['cu', 'Cuestionarios'], ['mr', 'Matrices de riesgos'], ['en', 'Entrevistas'], ['me', 'Memorando'], ['de', `Deficiencias · ${DF.length}`]].map(([k, t]) => `<button type="button" title="${({ cu: 'Muestra los cuestionarios de control interno por grupo de la balanza', mr: 'Muestra las matrices de riesgos y controles', en: 'Muestra las entrevistas al personal del cliente', me: 'Muestra el memorando de riesgo combinado (64)', de: 'Muestra las deficiencias de control encontradas' })[k]}" class="m-chip" data-ci-tab="${k}" aria-pressed="${Z.tab === k}">${esc(t)}</button>`).join('')}</div>`;
    const cuerpo = Z.tab === 'mr' ? matriz(ed) : Z.tab === 'de' ? defs(ed, DF) : Z.tab === 'me' ? memo(ed) : Z.tab === 'en' ? (Z.ent && ceds(S)[Z.ent] ? entrevista(ed, ceds(S)[Z.ent]) : entrevistas(ed)) : Z.area !== null && AR.some(x => x.id === Z.area) ? cuestionario(ed, AR.find(x => x.id === Z.area)) : listaAreas(ed, AR);
    cn.innerHTML = A.encabezado('AuditOS', 'Riesgos y control interno') + `<div class="aud-app aud-ci">${heroe}${tabs}${cuerpo}${ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
  }
  function listaAreas(ed, AR) {
    const S = Z.S, c = ci(S), sinB = !(S.balanza && (S.balanza.rows || []).length), dis = ed ? '' : 'disabled';
    const filas = AR.map(x => { const r = res(S, x.id), cd = cedCI(S, x.id), est = !r.tot ? '<span class="aud-ci-niv">Sin empezar</span>' : `<span class="m-texto-suave">${r.resp} de ${r.tot} respondidas</span>${chipNiv(r)}${cerrada(cd) ? '<span class="aud-ci-ok">✓ autorizado</span>' : ''}${chipFirma(cd)}`;
      return `<div class="aud-ci-ar" data-ci-k="${esc(nrm(x.n))}"><div class="aud-ci-arn"><b>${esc(x.n)}</b><small>Modelo: ${esc((CAT.modelos[x.modelo] || {}).n || x.modelo)}</small></div><div class="aud-ci-are">${est}</div><button type="button" title="${r.tot ? 'Abre el cuestionario de ' : ed ? 'Crea el cuestionario con las preguntas del modelo para ' : 'Muestra el cuestionario de '}${esc(x.n)}" class="m-btn m-btn-secundario m-btn-sm" data-ci-area="${esc(x.id)}">${r.tot ? 'Abrir' : ed ? 'Empezar' : 'Ver'}</button></div>`; }).join('');
    return `<section class="aud-card"><h3>Cuestionarios por grupo de la balanza</h3><p class="m-texto-suave">${sinB ? 'Todavía no hay balanza en «Balanza y estados»: por ahora solo está el ambiente de control general. Al traer la balanza aparece un cuestionario por grupo.' : 'Un cuestionario por grupo de la balanza, con el modelo de AuditOS sugerido por el nombre del grupo, más el ambiente de control general.'}</p>${sinB ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-ir="aud-balanza" title="Abre Balanza y estados preliminares (02.2) para traerla del ERP o importarla">Ir a Balanza y estados</button></div>' : ''}
      ${AR.length > 12 ? '<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar grupo</span><input type="search" data-ci-q placeholder="Grupo o código" value=""></label><small data-ci-n></small></div>' : ''}<div class="aud-ci-ars">${filas}</div></section>
      <details class="aud-card aud-mas"><summary><b>Cómo se califica el control</b><small>ALTO desde ${esc(String(c.alto))} % · MEDIO desde ${esc(String(c.medio))} %</small></summary><p class="m-texto-suave">Con el porcentaje de respuestas que indican control: ALTO desde el primer límite, MEDIO desde el segundo y BAJO por debajo. «N/A» no cuenta.</p>
      <div class="aud-ci-um"><label class="erp-campo"><span>ALTO desde (%)</span><input type="text" inputmode="decimal" data-ci-um="alto" value="${esc(String(c.alto))}" ${dis}></label><label class="erp-campo"><span>MEDIO desde (%)</span><input type="text" inputmode="decimal" data-ci-um="medio" value="${esc(String(c.medio))}" ${dis}></label></div></details>`;
  }
  function cuestionario(ed, ar) {
    const S = Z.S, L = pregs(S, ar.id), cd = cedCI(S, ar.id), lk = cerrada(cd), dis = !ed || lk ? 'disabled' : '', r = res(S, ar.id), papel = cd && S.ciPapel && S.ciPapel[cd.ref];
    const ops = Object.entries(CAT.modelos).map(([k, m]) => `<option value="${esc(k)}" ${k === ar.modelo ? 'selected' : ''}>${esc(m.n)}</option>`).join('');
    const qs = L.map((q, i) => { const ap = q.r && q.r !== 'NA', ok = ap && q.r === q.esp, bt = (v, t) => `<button type="button" title="${dis ? (lk ? 'Ya está autorizado: hay que reabrirlo para cambiar la respuesta' : 'Solo ver: no puedes responder') : (v === 'NA' ? 'Marca que no aplica; no cuenta para la calificación' : 'Responde «' + t + '»') + '; tocarlo otra vez la quita'}" class="m-chip" data-ci-r="${esc(q.id)}" data-v="${v}" aria-pressed="${q.r === v}" ${dis}>${t}</button>`;
      return `<div class="aud-cn-q${ap && !ok ? ' aud-ci-mal' : ''}"><div class="aud-cn-qt"><span class="aud-cn-n">${i + 1}</span>${q.nueva && !dis ? `<input class="m-input aud-cn-qin" data-ci-qt="${esc(q.id)}" value="${esc(q.q)}" placeholder="Escribe la pregunta" aria-label="Pregunta nueva">` : `<b>${esc(q.q)}</b>`}</div>
        <div class="aud-ci-rs"><div class="erp-chips" role="group" aria-label="Respuesta ${i + 1}">${bt('SI', 'Sí')}${bt('NO', 'No')}${bt('NA', 'N/A')}</div>${dis ? '' : `<button type="button" class="m-btn m-btn-secundario m-btn-sm aud-ci-esp" data-ci-esp="${esc(q.id)}" title="Cambia qué respuesta indica control">Indica control: ${q.esp === 'NO' ? 'No' : 'Sí'}</button>`}${dis ? `<small class="m-texto-suave">Indica control: ${q.esp === 'NO' ? 'No' : 'Sí'}</small>` : ''}<span class="aud-ci-cu" data-ci-cu="${esc(q.id)}">${!ap ? '' : ok ? '✓ Cumple' : '✗ No cumple'}</span></div>
        <div class="aud-ci-ob"><label class="erp-campo"><span class="sr-only">Observación ${i + 1}</span><input data-ci-obs="${esc(q.id)}" value="${esc(q.obs || '')}" placeholder="Observación o evidencia" ${dis}></label>${dis ? '' : `<button type="button" title="Quita esta pregunta del cuestionario; pide confirmar" class="m-btn m-btn-secundario m-btn-sm" data-ci-qdel="${esc(q.id)}">Quitar</button>`}</div></div>`; }).join('');
    return `<section class="aud-card"><div class="aud-cn-cab"><button type="button" title="Regresa a la lista de todos los cuestionarios" class="m-btn m-btn-secundario m-btn-sm" data-ci-volver>‹ Todos los cuestionarios</button><span data-ci-vniv>${chipNiv(r)}</span></div><h3 class="aud-ci-h">${esc(ar.n)}</h3><p class="m-texto-suave">${cd ? esc(cd.ref) + ' · ' : ''}<span data-ci-vtxt>${infoTxt(r)}</span>${lk ? ' · <b>autorizado: queda cerrado</b>' : ''}</p>
        ${dis ? '' : `<div class="aud-ci-mod"><label class="erp-campo"><span>Modelo de AuditOS</span><select data-ci-mod>${ops}</select></label><button type="button" title="${L.length ? 'Agrega las preguntas del modelo escogido que todavía no están; no borra ni repite las tuyas' : 'Trae a este cuestionario las preguntas del modelo escogido'}" class="m-btn m-btn-secundario m-btn-sm" data-ci-cargar>${L.length ? 'Agregar las preguntas del modelo que falten' : 'Cargar las preguntas del modelo'}</button></div>`}</section>
      ${L.length ? `<section class="aud-card"><h3>Preguntas</h3><div class="aud-cn-qs">${qs}</div>${dis ? '' : '<div class="aud-acc"><button type="button" title="Agrega una pregunta en blanco al final para que la escribas" class="m-btn m-btn-secundario m-btn-sm" data-ci-qadd>＋ Agregar pregunta</button></div>'}</section>` : '<section class="aud-card"><p class="m-texto-suave">Todavía no tiene preguntas: carga las del modelo.</p></section>'}
      ${cd ? obsHTML(cd, dis) + (L.length ? firmaCliHTML(cd, ed, lk) : '') + firmasHTML(cd, ed) + masHTML(papel, ed, OBJ_CI) : ''}`;
  }
  function matriz(ed) {
    const S = Z.S, k = Z.mt, def = CAT.matrices[k], c = ceds(S)[k], lk = cerrada(c), dis = !ed || lk ? 'disabled' : '';
    const chips = `<div class="erp-chips" role="group" aria-label="Matrices">${Object.entries(CAT.matrices).map(([kk, m]) => { const x = ceds(S)[kk], s = matStats(x); return `<button type="button" title="Muestra la matriz de riesgos y controles de ${esc(m.area || m.n)}" class="m-chip" data-ci-mt="${kk}" aria-pressed="${kk === k}">${esc(m.n.replace(/^\d+ · Matriz de riesgos y controles · /, ''))}${x ? ` · ${s.prob}/${s.tot}` : ''}${cerrada(x) ? ' ✓' : ''}</button>`; }).join('')}</div>`;
    if (!c) return chips + `<section class="aud-card"><h3>${esc(def.n)}</h3><p class="m-texto-suave">${esc(def.area)} · ${def.rows.length} riesgos de la plantilla de la firma.</p><p class="m-texto-suave">${esc(OBJ_MR)}</p>${ed ? '<div class="aud-acc"><button type="button" title="Crea la matriz con los riesgos de la plantilla de la firma para que los ajustes" class="m-btn m-btn-primario m-btn-sm" data-ci-mcrear>Empezar la matriz</button></div>' : ''}</section>`;
    const st = matStats(c), sel = (i, f, L, v) => `<select data-ci-mf="${i}|${f}" ${dis}><option value="">—</option>${L.map(t => `<option ${v === t ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
    let sub = '';
    const filas = c.filas.map((r, i) => { const h = r.sub !== sub ? `<h3 class="aud-ci-sub">${esc(r.sub || 'Otros')}</h3>` : ''; sub = r.sub;
      return h + `<div class="aud-cn-ri aud-ci-mf${r.res === 'Control deficiente' ? ' aud-ci-mal' : ''}"><label class="erp-campo aud-cn-ancho"><span>Riesgo</span><textarea rows="2" data-ci-mf="${i}|riesgo" ${dis}>${esc(r.riesgo || '')}</textarea></label><label class="erp-campo aud-cn-ancho"><span>Control que lo mitiga</span><textarea rows="2" data-ci-mf="${i}|control" ${dis}>${esc(r.control || '')}</textarea></label><label class="erp-campo aud-cn-ancho"><span>Procedimiento de auditoría (NIA 330)</span><textarea rows="2" data-ci-mf="${i}|proc" ${dis}>${esc(r.proc || '')}</textarea></label>
        <label class="erp-campo"><span>Riesgo inherente</span>${sel(i, 'nivel', NIV, r.nivel)}</label><label class="erp-campo"><span>Tipo de control</span>${sel(i, 'tipo', TCT, r.tipo)}</label><label class="erp-campo"><span>Resultado</span>${sel(i, 'res', RES_M, r.res)}</label><label class="erp-campo"><span>Ref. P/T</span><input data-ci-mf="${i}|ref" value="${esc(r.ref || '')}" ${dis}></label><label class="erp-campo aud-cn-ancho"><span>Observación</span><input data-ci-mf="${i}|obs" value="${esc(r.obs || '')}" ${dis}></label>${dis ? '' : `<div class="aud-acc"><button type="button" title="Quita este riesgo de la matriz; pide confirmar" class="m-btn m-btn-secundario m-btn-sm" data-ci-mdel="${i}">Quitar este riesgo</button></div>`}</div>`; }).join('');
    const papel = S.ciPapel && S.ciPapel[k];
    return chips + `<section class="aud-card"><h3>${esc(c.titulo)}</h3><p class="m-texto-suave">${esc(def.area)} · ${st.prob} de ${st.tot} probados · ${st.alto} de riesgo alto · ${st.def} con control deficiente${lk ? ' · <b>autorizada: queda cerrada</b>' : ''}</p></section>
      <section class="aud-card aud-ci-filas">${filas}${dis ? '' : '<div class="aud-acc"><button type="button" title="Agrega un riesgo en blanco al final de la matriz" class="m-btn m-btn-secundario m-btn-sm" data-ci-madd>＋ Agregar riesgo</button></div>'}</section>${obsHTML(c, dis)}${firmasHTML(c, ed)}${masHTML(papel, ed, c.obj || OBJ_MR)}`;
  }
  function entrevistas(ed) {
    const S = Z.S, a = Z.a, L = ents(S), RS = persRoles(a), ya = new Set(L.map(c => c.rol)), giro = Z.giro !== undefined ? Z.giro : (CAT.p.giro[a.sector] ? a.sector : ''), AREAS = CAT.p.giro[giro] || [];
    const lista = L.length ? `<section class="aud-card"><h3>Entrevistas (${L.length})</h3><div class="aud-ci-ars">${L.map(c => { const rp = c.preguntas.filter(q => String(q.r || '').trim()).length, al = c.preguntas.filter(q => q.alerta).length; return `<div class="aud-ci-ar"><div class="aud-ci-arn"><b>${esc(c.ref)} · ${esc(c.rolN || c.cargo)}</b><small>${esc(c.nombre || 'Sin persona todavía')}${c.fecha ? ' · ' + esc(fdl(c.fecha)) : ''}</small></div><div class="aud-ci-are"><span class="m-texto-suave">${rp} de ${c.preguntas.length} respondidas</span>${al ? `<span class="aud-ci-niv n-bajo">${al} ${al === 1 ? 'alerta' : 'alertas'}</span>` : ''}${cerrada(c) ? '<span class="aud-ci-ok">✓ autorizada</span>' : ''}${chipFirma(c)}</div><button type="button" title="Abre la entrevista ${esc(c.ref)} para ver o anotar las respuestas" class="m-btn m-btn-secundario m-btn-sm" data-ci-ent="${esc(c.ref)}">Abrir</button></div>`; }).join('')}</div></section>` : '';
    const cargos = `<section class="aud-card"><h3>Nueva entrevista por cargo</h3><p class="m-texto-suave">Cargos sugeridos para una ${esc(TIPO_N[persTipo(a)])}${a.sector ? ' según el giro de la auditoría' : ''}, con las indagaciones de las NIA 240, 250, 501, 550, 560 y 570 y las preguntas propias del cargo.</p>
      ${RS.length > 12 ? '<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar cargo</span><input type="search" data-ci-q placeholder="Cargo" value=""></label><small data-ci-n></small></div>' : ''}
      <div class="aud-ci-ars">${RS.map(r => { const n = persPreguntas(r.id).length; return `<div class="aud-ci-ar" data-ci-k="${esc(nrm(r.n))}"><div class="aud-ci-arn"><b>${esc(r.n)}</b><small>${n} preguntas${ya.has(r.id) ? ' · ya tiene entrevista' : ''}</small></div><div class="aud-ci-are"></div>${ed ? `<div class="aud-ci-bts">${[25, 50].filter(k => k < n).map(k => `<button type="button" title="Crea una entrevista para ${esc(r.n)} con las primeras ${k} preguntas" class="m-btn m-btn-secundario m-btn-sm" data-ci-pers="${esc(r.id)}" data-n="${k}">${k}</button>`).join('')}<button type="button" title="Crea una entrevista para ${esc(r.n)} con sus ${n} preguntas" class="m-btn m-btn-secundario m-btn-sm" data-ci-pers="${esc(r.id)}" data-n="0">Todas</button></div>` : ''}</div>`; }).join('')}</div>
      ${ed ? '<div class="aud-ci-mod"><label class="erp-campo"><span>Otro cargo</span><input data-ci-otro-n placeholder="Por ejemplo: Jefe de cobros"></label><button type="button" title="Crea una entrevista para el cargo que escribiste, con las preguntas generales" class="m-btn m-btn-secundario m-btn-sm" data-ci-otro>Crear entrevista</button></div>' : ''}</section>`;
    const giros = Object.keys(CAT.p.giro).map(k => `<option value="${esc(k)}" ${k === giro ? 'selected' : ''}>${esc(CAT.sect[k] || k.charAt(0).toUpperCase() + k.slice(1))}</option>`).join('');
    const sel = Z.paSel || (Z.paSel = {});
    const areasH = AREAS.map((id, ix) => { const A0 = CAT.p.areas[id]; if (!A0) return ''; const c = L.find(e => e.rol === 'area:' + id), ya2 = new Set(c ? c.preguntas.map(q => q.q) : []), s0 = sel[id] || new Set(); let i = -1;
      return `<details class="aud-ci-pa" ${ix === 0 ? 'open' : ''}><summary><b>${esc(A0.n)}</b><small>${esc(A0.d || '')}${c ? ' · entrevista ' + esc(c.ref) : ''}</small></summary>${A0.t.map(([tema, Q]) => `<p class="aud-ci-pat">${esc(tema)}</p>${Q.map(q => { i++; const y = ya2.has(q); return `<label class="erp-ficha-si aud-ci-paq"><input type="checkbox" data-ci-pa="${esc(id)}|${i}" ${y ? 'checked disabled' : s0.has(i) ? 'checked' : ''} ${ed ? '' : 'disabled'}><span>${esc(q)}${y ? ' <small>(ya está)</small>' : ''}</span></label>`; }).join('')}`).join('')}
        ${ed ? `<div class="aud-acc"><button type="button" title="Marca todas las preguntas de esta área que todavía no están en la entrevista; no guarda nada" class="m-btn m-btn-secundario m-btn-sm" data-ci-pat="${esc(id)}">Marcar todas</button><button type="button" title="Agrega las preguntas marcadas a la entrevista de esta área; si no existe, la crea" class="m-btn m-btn-secundario m-btn-sm" data-ci-paadd="${esc(id)}">Agregar las marcadas</button></div>` : ''}</details>`; }).join('');
    const area = `<section class="aud-card"><h3>Preguntas por área</h3><p class="m-texto-suave">Las áreas que propone AuditOS para el giro. Marca las preguntas y agrégalas: cada área queda como una entrevista con firmas.</p><div class="aud-ci-mod"><label class="erp-campo"><span>Giro</span><select data-ci-giro><option value="">— Escoge el giro —</option>${giros}</select></label></div>${giro && a.sector && giro !== a.sector ? '<p class="m-texto-suave">Estás viendo otro giro; el de la auditoría se define al crearla.</p>' : ''}${AREAS.length ? areasH : '<p class="m-texto-suave">Escoge el giro para ver sus áreas.</p>'}</section>`;
    return lista + cargos + area;
  }
  function entrevista(ed, c) {
    const lk = cerrada(c), dis = !ed || lk ? 'disabled' : '', rp = c.preguntas.filter(q => String(q.r || '').trim()).length, al = c.preguntas.filter(q => q.alerta).length, papel = Z.S.ciPapel && Z.S.ciPapel[c.ref]; let tema = null;
    const qs = c.preguntas.map((q, i) => { const h = q.tema !== tema ? `<p class="aud-ci-pat">${esc(q.tema || 'Otras')}</p>` : ''; tema = q.tema;
      return h + `<div class="aud-cn-q${q.alerta ? ' aud-ci-mal' : ''}"><div class="aud-cn-qt"><span class="aud-cn-n">${i + 1}</span>${q.nueva && !dis ? `<input class="m-input aud-cn-qin" data-ci-eq="${esc(q.id)}" value="${esc(q.q)}" placeholder="Escribe la pregunta" aria-label="Pregunta nueva">` : `<b>${esc(q.q)}</b>`}</div>
        <label class="erp-campo aud-cn-rl"><span class="sr-only">Respuesta ${i + 1}</span><textarea class="aud-cn-r" rows="2" data-ci-er="${esc(q.id)}" ${dis} placeholder="Lo que respondió, con sus palabras">${esc(q.r || '')}</textarea></label>
        <div class="aud-ci-ob"><label class="erp-ficha-si"><input type="checkbox" data-ci-eal="${esc(q.id)}" ${q.alerta ? 'checked' : ''} ${dis}><span>Alerta: revela un riesgo o un incumplimiento</span></label>${dis ? '' : `<button type="button" title="Quita esta pregunta de la entrevista; pide confirmar" class="m-btn m-btn-secundario m-btn-sm" data-ci-eqdel="${esc(q.id)}">Quitar</button>`}</div></div>`; }).join('');
    return `<section class="aud-card"><div class="aud-cn-cab"><button type="button" title="Regresa a la lista de todas las entrevistas" class="m-btn m-btn-secundario m-btn-sm" data-ci-evolver>‹ Todas las entrevistas</button>${al ? `<span class="aud-ci-niv n-bajo">${al} ${al === 1 ? 'alerta' : 'alertas'}</span>` : ''}</div><h3 class="aud-ci-h">${esc(c.ref)} · ${esc(c.rolN || c.cargo)}</h3><p class="m-texto-suave">${rp} de ${c.preguntas.length} respondidas${lk ? ' · <b>autorizada: queda cerrada</b>' : ''}</p>
        <div class="aud-cn-meta"><label class="erp-campo"><span>Persona entrevistada</span><input data-ci-ef="nombre" value="${esc(c.nombre || '')}" placeholder="Nombre completo" ${dis}></label><label class="erp-campo"><span>Cargo</span><input data-ci-ef="cargo" value="${esc(c.cargo || '')}" ${dis}></label><label class="erp-campo"><span>Fecha</span><input type="date" data-ci-ef="fecha" value="${esc(c.fecha || '')}" ${dis}></label><label class="erp-campo"><span>Lugar o medio</span><input data-ci-ef="lugar" value="${esc(c.lugar || '')}" placeholder="Oficina, llamada…" ${dis}></label></div></section>
      <section class="aud-card"><h3>Preguntas</h3><div class="aud-cn-qs">${qs}</div>${dis ? '' : '<div class="aud-acc"><button type="button" title="Agrega una pregunta en blanco al final para que la escribas" class="m-btn m-btn-secundario m-btn-sm" data-ci-eqadd>＋ Agregar pregunta</button></div>'}</section>
      ${obsHTML(c, dis)}${firmaCliHTML(c, ed, lk)}${firmasHTML(c, ed)}${masHTML(papel, ed, OBJ_EN, lk || !ed ? '' : '<button type="button" title="Quita esta entrevista con sus respuestas; pide confirmar y queda en el historial" class="m-btn m-btn-secundario m-btn-sm" data-ci-edel>Quitar esta entrevista</button>')}`;
  }
  function memo(ed) {
    const S = Z.S, c = ceds(S)['PL-64'], lk = cerrada(c), dis = !ed || lk ? 'disabled' : '', F = memoFilas(S), V = window.MonterrosoAudMat ? window.MonterrosoAudMat.vigente(S) : null, mat = V && V.mat > 0 ? V.mat : 0, papel = S.ciPapel && S.ciPapel['PL-64'];
    if (!F.length) return '<section class="aud-card"><h3>Memorando de riesgo combinado (64)</h3><p class="m-texto-suave">Se llena con los grupos de la balanza: trae o importa la balanza en «Balanza y estados».</p></section>';
    const vis = F.filter(f => f.sig || Z.moTodos), sel = (g, k, L, v, s) => `<select data-ci-mo="${esc(g)}|${k}" ${dis}><option value="">—</option>${L.map(t => `<option ${v === t ? 'selected' : ''}>${t}</option>`).join('')}</select>${s ? '<small class="aud-ci-sug">sugerido</small>' : ''}`;
    const filas = vis.map(f => { const m = memoDe(S, f), x = m.x;
      return `<div class="aud-cn-ri aud-ci-mo"><div class="aud-cn-ancho aud-ci-moh"><b>${esc(f.n)}</b><span>${A.Q(f.sal)}${f.sig ? '' : ' · menor a la materialidad'}</span></div>
        <label class="erp-campo"><span>Riesgo inherente</span>${sel(f.g, 'ri', NV3, m.ri, m.riS)}</label><label class="erp-campo"><span>Riesgo de control</span>${sel(f.g, 'rc', NV3, m.rc, m.rcS)}</label><div class="erp-campo"><span>Riesgo combinado</span><b class="aud-ci-co" data-ci-co="${esc(f.g)}">${m.co || '—'}</b></div><label class="erp-campo"><span>Enfoque</span>${sel(f.g, 'enf', ENF, x.enf || '', false)}</label>
        <label class="erp-campo aud-cn-ancho"><span>Clases de transacciones</span><input data-ci-mo="${esc(f.g)}|clases" value="${esc(x.clases || '')}" placeholder="Ventas a crédito, cobros, notas de crédito…" ${dis}></label>
        <div class="erp-campo aud-cn-ancho"><span>Aseveraciones a validar</span><div class="aud-ci-ase">${ASE.map(([k, t]) => `<label class="erp-ficha-si"><input type="checkbox" data-ci-moa="${esc(f.g)}|${k}" ${(x.ase || []).includes(k) ? 'checked' : ''} ${dis}><span>${t}</span></label>`).join('')}</div></div>
        <label class="erp-campo aud-cn-ancho"><span>Pruebas principales</span><textarea rows="2" data-ci-mo="${esc(f.g)}|pruebas" ${dis} placeholder="Qué pruebas responden a este riesgo.">${esc(x.pruebas || '')}</textarea></label><label class="erp-campo"><span>Ref. P/T</span><input data-ci-mo="${esc(f.g)}|ref" value="${esc(x.ref || '')}" ${dis}></label></div>`; }).join('');
    return `<section class="aud-card"><h3>Memorando de riesgo combinado y estrategia (64)</h3><p class="m-texto-suave">${mat ? `Cuentas significativas: los grupos de la balanza de ${A.Q(mat)} o más (la materialidad vigente).` : 'Todavía no hay materialidad: se muestran todos los grupos.'} El riesgo de control sale de la calificación del cuestionario del grupo y el inherente de su matriz de riesgos; los dos dicen «sugerido» hasta que los escojas. Riesgo combinado: alto, medio y bajo valen 3, 2 y 1; si suman 5 o más es alto, 4 es medio y menos es bajo.${lk ? ' <b>Autorizado: queda cerrado.</b>' : ''}</p>
        ${mat && F.some(f => !f.sig) ? `<label class="erp-ficha-si"><input type="checkbox" data-ci-motodos ${Z.moTodos ? 'checked' : ''}><span>Mostrar también los grupos menores a la materialidad</span></label>` : ''}
        <label class="erp-campo"><span>Estrategia general</span><textarea rows="3" data-ci-c="estrategia" ${dis} placeholder="Dónde se confía en los controles, dónde se aplica un enfoque sustantivo y qué cambió respecto al año anterior.">${esc((c && c.estrategia) || '')}</textarea></label></section>
      <section class="aud-card aud-ci-filas">${filas}</section>${obsHTML(c || {}, dis)}${firmasHTML(c || { firmas: {} }, ed)}${masHTML(papel, ed, OBJ_ME)}`;
  }
  function defs(ed, DF) {
    const S = Z.S, D = ci(S).def, dis = ed ? '' : 'disabled', papel = S.ciPapel && S.ciPapel.DEF;
    if (!DF.length) return '<section class="aud-card"><h3>Deficiencias de control (NIA 265)</h3><p class="m-texto-suave">Todavía no hay: aparecen solas con cada respuesta que no indica control y con cada riesgo de las matrices marcado «Control deficiente».</p></section>';
    const nS = DF.filter(x => (D[x.k] || {}).sig).length;
    return `<section class="aud-card"><h3>Deficiencias de control (NIA 265)</h3><p class="m-texto-suave">${DF.length} en total, ${nS} ${nS === 1 ? 'significativa' : 'significativas'}. Salen solas de los cuestionarios y de las matrices; se usan después en la carta a la gerencia y en los hallazgos.</p></section>
      <section class="aud-card"><div class="aud-cn-qs">${DF.map((x, i) => { const d = D[x.k] || {}; return `<div class="aud-cn-q"><div class="aud-cn-qt"><span class="aud-cn-n">${i + 1}</span><b>${esc(x.t)}</b></div><small class="m-texto-suave">${esc(x.de)} · ${esc(x.det)}${x.obs ? ' · ' + esc(x.obs) : ''}</small>
        <label class="erp-ficha-si"><input type="checkbox" data-ci-sig="${esc(x.k)}" ${d.sig ? 'checked' : ''} ${dis}><span>Significativa: se comunica por escrito a los encargados del gobierno</span></label><label class="erp-campo"><span>Recomendación</span><textarea rows="2" data-ci-rec="${esc(x.k)}" ${dis} placeholder="Qué debe hacer la entidad para corregirla.">${esc(d.rec || '')}</textarea></label></div>`; }).join('')}</div></section>
      ${masHTML(papel, ed, 'Comunicar a la gerencia y a los encargados del gobierno las deficiencias en el control interno identificadas durante la auditoría (NIA 265); las significativas, por escrito.')}`;
  }

  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-ci'), S = Z.S, redibujar = () => quieto(cn, () => dibujar(cn)), qDe = id => ci(S).preguntas.find(q => q.id === id), cedAct = () => Z.tab === 'mr' ? ceds(S)[Z.mt] : Z.tab === 'en' ? (Z.ent ? ceds(S)[Z.ent] : null) : Z.tab === 'me' ? memoAseg(S) : Z.tab === 'cu' && Z.area !== null ? cedCI(S, Z.area) : null, eQ = id => { const c = ceds(S)[Z.ent]; return c && c.preguntas.find(q => q.id === id); };
    raiz.addEventListener('input', e => {
      const t = e.target, d = t.dataset;
      if (d.ciQ !== undefined) { const v = nrm(t.value.trim()); let n = 0; cn.querySelectorAll('[data-ci-k]').forEach(r => { const ok = !v || r.dataset.ciK.includes(v); r.hidden = !ok; if (ok) n++; }); const nn = cn.querySelector('[data-ci-n]'); if (nn) nn.textContent = v ? `${n} ${n === 1 ? 'grupo' : 'grupos'}` : ''; return; }
      if (d.ciUm) { const v = Number(String(t.value).replace(',', '.')); if (!isFinite(v)) return; ci(S)[d.ciUm] = v; const sm = t.closest('details') && t.closest('details').querySelector('summary small'); if (sm) sm.textContent = `ALTO desde ${ci(S).alto} % · MEDIO desde ${ci(S).medio} %`; }
      else if (d.ciQt) { const q = qDe(d.ciQt); if (q) q.q = t.value; }
      else if (d.ciObs) { const q = qDe(d.ciObs); if (q) q.obs = t.value; }
      else if (d.ciC) { const c = cedAct(); if (c) c[d.ciC] = t.value; }
      else if (d.ciMf && t.tagName !== 'SELECT') { const [i, f] = d.ciMf.split('|'), c = ceds(S)[Z.mt]; c.filas[+i][f] = t.value; }
      else if (d.ciEf) { const c = ceds(S)[Z.ent]; if (c) c[d.ciEf] = t.value; }
      else if (d.ciEr) { const q = eQ(d.ciEr); if (q) q.r = t.value; }
      else if (d.ciEq) { const q = eQ(d.ciEq); if (q) q.q = t.value; }
      else if (d.ciMo && t.tagName !== 'SELECT') { const [g, k] = d.ciMo.split('|'), c = memoAseg(S); c.filas[g] = Object.assign({}, c.filas[g], { [k]: t.value }); }
      else if (d.ciRec) { const D = ci(S).def; D[d.ciRec] = Object.assign({}, D[d.ciRec], { rec: t.value }); }
      else return;
      despues(); firmaVivo(cn);
    });
    raiz.addEventListener('change', async e => {
      const t = e.target, d = t.dataset;
      if (d.ciMod !== undefined) { ci(S).modelos[Z.area] = t.value; despues(); return; }
      if (d.ciMf && t.tagName === 'SELECT') { const [i, f] = d.ciMf.split('|'), c = ceds(S)[Z.mt]; c.filas[+i][f] = t.value; if (f === 'res') { t.closest('.aud-ci-mf').classList.toggle('aud-ci-mal', t.value === 'Control deficiente'); } despues(); return; }
      if (d.ciMo && t.tagName === 'SELECT') { const [g, k] = d.ciMo.split('|'), c = memoAseg(S); c.filas[g] = Object.assign({}, c.filas[g], { [k]: t.value }); if (k === 'ri' || k === 'rc') { if (await enCola()) redibujar(); } else despues(); return; }
      if (d.ciMoa) { const [g, k] = d.ciMoa.split('|'), c = memoAseg(S), x = c.filas[g] = Object.assign({}, c.filas[g]); x.ase = (x.ase || []).filter(z => z !== k).concat(t.checked ? [k] : []); despues(); return; }
      if ('ciMotodos' in d) { Z.moTodos = t.checked; redibujar(); return; }
      if (d.ciGiro !== undefined) { Z.giro = t.value; redibujar(); return; }
      if (d.ciPa) { const [id, i] = d.ciPa.split('|'); const s0 = (Z.paSel = Z.paSel || {})[id] = Z.paSel[id] || new Set(); if (t.checked) s0.add(+i); else s0.delete(+i); return; }
      if (d.ciEal) { const q = eQ(d.ciEal); if (!q) return; q.alerta = t.checked; t.closest('.aud-cn-q').classList.toggle('aud-ci-mal', t.checked); if (await enCola()) redibujar(); return; }
      if (d.ciSig) { const D = ci(S).def; D[d.ciSig] = Object.assign({}, D[d.ciSig], { sig: t.checked }); if (await enCola()) redibujar(); }
    });
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; const ds = b.dataset;
      if (ds.ciTab) { Z.tab = ds.ciTab; redibujar(); return; }
      if (ds.ciArea !== undefined) { const ar = areas(S).find(x => x.id === ds.ciArea); if (!pregs(S, ar.id).length && E().puedeEditar(Z.a)) { cedAsegurar(S, ar); ci(S).modelos[ar.id] = ar.modelo; cargarModelo(S, ar.id, ar.modelo); if (!(await enCola())) return; } Z.area = ar.id; dibujar(cn); arriba(cn); return; }
      if ('ciVolver' in ds) { Z.area = null; dibujar(cn); arriba(cn); return; }
      if ('ciCargar' in ds) { const ar = areas(S).find(x => x.id === Z.area); cedAsegurar(S, ar); const n = cargarModelo(S, Z.area, ar.modelo); if (!n) { A.aviso('Ya estaban todas las preguntas de ese modelo.'); return; } if (await enCola()) { A.aviso(`Listo: ${n} ${n === 1 ? 'pregunta agregada' : 'preguntas agregadas'}.`); redibujar(); } return; }
      if (ds.ciR) { const q = qDe(ds.ciR); if (!q) return; q.r = q.r === ds.v ? '' : ds.v; q.por = A.iniciales(); b.parentElement.querySelectorAll('[data-ci-r]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === q.r))); const ap = q.r && q.r !== 'NA', ok = ap && q.r === q.esp, cu = cn.querySelector(`[data-ci-cu="${CSS.escape(q.id)}"]`); if (cu) cu.textContent = !ap ? '' : ok ? '✓ Cumple' : '✗ No cumple'; b.closest('.aud-cn-q').classList.toggle('aud-ci-mal', !!(ap && !ok)); const rr = res(S, Z.area), vn = cn.querySelector('[data-ci-vniv]'), vt = cn.querySelector('[data-ci-vtxt]'); if (vn) vn.innerHTML = chipNiv(rr); if (vt) vt.textContent = infoTxt(rr); const tb = cn.querySelector('[data-ci-tab="de"]'); if (tb) tb.textContent = 'Deficiencias · ' + deficiencias(S).length; despues(); firmaVivo(cn); return; }
      if (ds.ciEsp) { const q = qDe(ds.ciEsp); if (!q) return; q.esp = q.esp === 'NO' ? 'SI' : 'NO'; if (await enCola()) redibujar(); return; }
      if ('ciQadd' in ds) { const id = 'ci' + Date.now().toString(36); ci(S).preguntas.push({ id, q: '', esp: 'SI', r: '', obs: '', area: Z.area, nueva: true }); if (await enCola()) { redibujar(); const i = cn.querySelector(`[data-ci-qt="${CSS.escape(id)}"]`); if (i) i.focus({ preventScroll: true }); } return; }
      if (ds.ciQdel) { const L = ci(S).preguntas, i = L.findIndex(q => q.id === ds.ciQdel); if (i < 0) return; const q = L[i]; A.confirmar('¿Quitar la pregunta?', esc(q.q || 'Pregunta sin texto'), 'Quitar', async () => { L.splice(L.indexOf(q), 1); if (await enCola()) redibujar(); }); return; }
      if (ds.ciMt) { Z.mt = ds.ciMt; redibujar(); return; }
      if (ds.ciEnt) { Z.ent = ds.ciEnt; dibujar(cn); arriba(cn); return; }
      if ('ciEvolver' in ds) { Z.ent = null; dibujar(cn); arriba(cn); return; }
      if (ds.ciPers) { const R0 = rolInfo(ds.ciPers), L = persPreguntas(ds.ciPers), n = +ds.n || L.length, c = nuevaEnt(S, R0.id, R0.n, L.slice(0, n)); if (await enCola()) { A.aviso(`${c.ref}: ${n} preguntas para ${R0.n}.`); Z.ent = c.ref; dibujar(cn); arriba(cn); } return; }
      if ('ciOtro' in ds) { const i = cn.querySelector('[data-ci-otro-n]'), nom = String(i && i.value || '').trim(); if (!nom) { A.aviso('Escribe el nombre del cargo.'); if (i) i.focus(); return; } const L = persPreguntas('otro'), c = nuevaEnt(S, 'otro:' + nrm(nom).replace(/\W+/g, '-'), nom, L); if (await enCola()) { Z.ent = c.ref; dibujar(cn); arriba(cn); } return; }
      if (ds.ciPat) { const id = ds.ciPat, s0 = (Z.paSel = Z.paSel || {})[id] = new Set(); cn.querySelectorAll(`[data-ci-pa^="${CSS.escape(id)}|"]`).forEach(x => { if (!x.disabled) { x.checked = true; s0.add(+x.dataset.ciPa.split('|')[1]); } }); return; }
      if (ds.ciPaadd) { const id = ds.ciPaadd, A0 = CAT.p.areas[id], s0 = (Z.paSel || {})[id] || new Set(), T = A0.t.flatMap(([tema, Q]) => Q.map(q => ({ tema, q }))), add = T.filter((x, i) => s0.has(i)); if (!add.length) { A.aviso('Marca al menos una pregunta.'); return; } let c = ents(S).find(e => e.rol === 'area:' + id); if (c && cerrada(c)) { A.aviso(`La entrevista ${c.ref} está autorizada: reábrela para agregarle preguntas.`); return; } if (!c) c = nuevaEnt(S, 'area:' + id, 'Área de ' + A0.n, []); const ya = new Set(c.preguntas.map(q => q.q)), t0 = Date.now().toString(36); add.filter(x => !ya.has(x.q)).forEach((x, i) => c.preguntas.push({ id: 'pq' + t0 + '_' + i, tema: x.tema, q: x.q, r: '', alerta: false })); Z.paSel[id] = new Set(); if (await enCola()) { A.aviso(`Agregadas a ${c.ref} · ${c.rolN}.`); redibujar(); } return; }
      if ('ciEqadd' in ds) { const c = ceds(S)[Z.ent], id = 'pq' + Date.now().toString(36); c.preguntas.push({ id, tema: 'Agregadas', q: '', r: '', alerta: false, nueva: true }); if (await enCola()) { redibujar(); const i = cn.querySelector(`[data-ci-eq="${CSS.escape(id)}"]`); if (i) i.focus({ preventScroll: true }); } return; }
      if (ds.ciEqdel) { const c = ceds(S)[Z.ent], q = eQ(ds.ciEqdel); if (!q) return; A.confirmar('¿Quitar la pregunta?', esc(q.q || 'Pregunta sin texto'), 'Quitar', async () => { c.preguntas.splice(c.preguntas.indexOf(q), 1); if (await enCola()) redibujar(); }); return; }
      if ('ciEdel' in ds) { const c = ceds(S)[Z.ent]; A.confirmar('¿Quitar la entrevista?', `Se quita ${esc(c.ref)} · ${esc(c.rolN || c.cargo)} con sus respuestas. Queda en el historial de la auditoría.`, 'Quitar', async () => { delete ceds(S)[c.ref]; Z.ent = null; if (await enCola()) { dibujar(cn); arriba(cn); } }); return; }
      if ('ciMcrear' in ds) { const m = CAT.matrices[Z.mt]; ceds(S)[Z.mt] = { ref: Z.mt, nivel: 'lista', tipo: 'matriz', titulo: m.n, padre: 'GEN', area: m.area, obj: OBJ_MR, filas: m.rows.map(r => Object.assign({}, r, { res: '', ref: '', obs: '' })), firmas: {}, version: 1, obs: '', conclusion: '' }; if (await enCola()) redibujar(); return; }
      if ('ciMadd' in ds) { const c = ceds(S)[Z.mt], u = c.filas[c.filas.length - 1]; c.filas.push({ sub: (u && u.sub) || 'Otros', riesgo: '', nivel: '', control: '', tipo: '', proc: '', res: '', ref: '', obs: '' }); if (await enCola()) redibujar(); return; }
      if (ds.ciMdel !== undefined) { const c = ceds(S)[Z.mt], r = c.filas[+ds.ciMdel]; A.confirmar('¿Quitar este riesgo?', esc(r.riesgo || 'Riesgo sin texto'), 'Quitar', async () => { c.filas.splice(c.filas.indexOf(r), 1); if (await enCola()) redibujar(); }); return; }
      if ('ciFfirmar' in ds) { const c = cedAct(); if (c) { b.disabled = true; try { await firmarCli(cn, c.ref); } finally { if (b.isConnected) b.disabled = false; } } return; }
      if ('ciFremota' in ds) { const F = await firmaMod().catch(() => null); if (F) F.pedirRemota(); return; }
      if ('ciFver' in ds) { const c = cedAct(); if (c) await verFirma(cn, c.ref); return; }
      if ('ciFpdf' in ds) { const c = cedAct(); if (c && c.firmaCli && c.firmaCli.pdf && window.MonterrosoAudLegal) window.MonterrosoAudLegal.verDoc(c.firmaCli.pdf); return; }
      if ('ciFguardar' in ds) { const c = cedAct(); if (c) { b.disabled = true; await guardarFirmado(cn, c.ref); if (b.isConnected) b.disabled = false; } return; }
      if ('ciFbajar' in ds) { const c = cedAct(); if (c) { b.disabled = true; await bajarFirmado(c.ref); if (b.isConnected) b.disabled = false; } return; }
      const c = cedAct();
      if (ds.ciFirmar && c) { const f = ds.ciFirmar, go = async () => { c.firmas = c.firmas || {}; c.firmas[f] = { nombre: (A.S.yo && A.S.yo.usuario) || A.iniciales(), email: String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase(), en: new Date().toISOString() }; if (await enCola()) { A.aviso(f === 'autorizo' ? 'Autorizado: queda cerrado.' : 'Firmado.'); redibujar(); } };
        if (f === 'autorizo') A.confirmar('¿Autorizar?', `Al autorizar «${esc(c.titulo)}», queda cerrado para cambios hasta que alguien de Administración lo reabra.`, 'Autorizar', go); else go(); return; }
      if (ds.ciQuitar && c) { delete c.firmas[ds.ciQuitar]; if (await enCola()) redibujar(); return; }
      if ('ciReabrir' in ds && c) { A.confirmar('¿Reabrir?', 'Se quita la firma de autorización y se puede volver a cambiar. Queda en el historial.', 'Reabrir', async () => { delete c.firmas.autorizo; c.version = (c.version || 1) + 1; if (await enCola()) redibujar(); }); return; }
      if ('ciPdf' in ds) { b.disabled = true; await guardarPapel(cn); if (b.isConnected) b.disabled = false; return; }
      if ('ciVer' in ds) { const p = S.ciPapel && S.ciPapel[claveP()]; if (p && window.MonterrosoAudLegal) window.MonterrosoAudLegal.verDoc(p); }
    });
  }

  const claveP = () => Z.tab === 'mr' ? Z.mt : Z.tab === 'de' ? 'DEF' : Z.tab === 'en' ? Z.ent : Z.tab === 'me' ? 'PL-64' : (cedCI(Z.S, Z.area) || {}).ref;
  const corto = a => { const c = A.cliDe(a.cliente_id), s = (c && (c.nombre_simplificado || A.nombreCli(c))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); return (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); };
  function htmlPapel(o) {
    const tab = (o && o.tab) || Z.tab, ent = o && o.ent !== undefined ? o.ent : Z.ent, area = o && o.area !== undefined ? o.area : Z.area;
    const a = Z.a, S = Z.S, cab = (t, ref, obj) => `<header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>${esc(t.toUpperCase())}</h1><p>${esc(a.entidad)} · período terminado el ${esc(fdl(a.anio + '-12-31'))}${ref ? ' · Referencia de P/T: ' + esc(ref) : ''}</p></div></header><h2>Objetivo</h2><p>${esc(obj)}</p>`;
    const fir = c => `<h2>Observaciones</h2><p>${esc(c.obs || '—')}</p><h2>Conclusión</h2><p>${esc(c.conclusion || '—')}</p><div class="aud-mt-dfi aud-cn-dfi">${FIRMAS.map(([f, t]) => { const x = firmaDe(c, f); return `<div><small>${t}</small><b>${x ? esc(x.nombre) : '&nbsp;'}</b><small>${x ? esc(fdl(x.en)) : ''}</small></div>`; }).join('')}</div>`;
    const sn = snR;
    let body;
    if (tab === 'de') { const DF = deficiencias(S), D = ci(S).def; body = cab('Deficiencias de control interno (NIA 265)', 'CI-DEF', 'Comunicar a la gerencia y a los encargados del gobierno las deficiencias en el control interno identificadas durante la auditoría; las significativas, por escrito.') + `<table><thead><tr><th style="width:24px">#</th><th>Deficiencia</th><th>Origen</th><th style="width:70px">Significativa</th><th>Recomendación</th></tr></thead><tbody>${DF.map((x, i) => `<tr><td>${i + 1}</td><td>${esc(x.t)}<br><small>${esc(x.det)}${x.obs ? ' · ' + esc(x.obs) : ''}</small></td><td>${esc(x.de)}</td><td>${(D[x.k] || {}).sig ? 'Sí' : 'No'}</td><td>${esc((D[x.k] || {}).rec || '—')}</td></tr>`).join('')}</tbody></table>`; }
    else if (tab === 'en') { const c = ceds(S)[ent]; let tema = null; body = cab(c.titulo, c.ref, OBJ_EN) + `<p>Persona entrevistada: <b>${esc(c.nombre || '—')}</b> · Cargo: ${esc(c.cargo || '—')} · Fecha: ${esc(fdl(c.fecha) || '—')} · Lugar o medio: ${esc(c.lugar || '—')}</p><table><thead><tr><th style="width:24px">#</th><th style="width:40%">Pregunta</th><th>Respuesta</th><th style="width:44px">Alerta</th></tr></thead><tbody>${c.preguntas.map((q, i) => { const h = q.tema !== tema ? `<tr><td colspan="4"><b>${esc(q.tema || 'Otras')}</b></td></tr>` : ''; tema = q.tema; return h + `<tr><td>${i + 1}</td><td>${esc(q.q)}</td><td>${esc(q.r || '—').replace(/\n/g, '<br>')}</td><td>${q.alerta ? 'Sí' : ''}</td></tr>`; }).join('')}</tbody></table>` + firmaPapel(c) + fir(c); }
    else if (tab === 'me') { const c = memoAseg(S), F = memoFilas(S).filter(f => f.sig || Z.moTodos), an = k => (ASE.find(x => x[0] === k) || [k, k])[1]; body = cab(c.titulo, 'PL-64', OBJ_ME) + `<h2>1. Estrategia general</h2><p>${esc(c.estrategia || '—').replace(/\n/g, '<br>')}</p><h2>2. Riesgos por cuenta significativa</h2><table><thead><tr><th>Cuenta significativa</th><th style="width:92px" class="n">Saldo</th><th>Clases de transacciones</th><th style="width:52px">Inherente</th><th style="width:52px">Control</th><th style="width:58px">Combinado</th><th style="width:64px">Enfoque</th><th style="width:40px">Ref.</th></tr></thead><tbody>${F.map(f => { const m = memoDe(S, f); return `<tr><td>${esc(f.n)}</td><td class="n" style="white-space:nowrap">${A.Q(f.sal)}</td><td>${esc(m.x.clases || '—')}</td><td>${esc(m.ri || '—')}</td><td>${esc(m.rc || '—')}</td><td>${esc(m.co || '—')}</td><td>${esc(m.x.enf || '—')}</td><td>${esc(m.x.ref || '')}</td></tr>`; }).join('')}</tbody></table><h2>3. Aseveraciones y pruebas principales</h2><table><thead><tr><th>Cuenta significativa</th><th>Aseveraciones a validar</th><th>Pruebas principales</th></tr></thead><tbody>${F.map(f => { const m = memoDe(S, f); return `<tr><td>${esc(f.n)}</td><td>${esc((m.x.ase || []).map(an).join(', ') || '—')}</td><td>${esc(m.x.pruebas || '—')}</td></tr>`; }).join('')}</tbody></table><p><small>Existencia u ocurrencia: el activo o pasivo existe y la transacción ocurrió. Integridad: no hay nada omitido. Valuación y exactitud: valor y monto correctos, en el período correcto. Derechos y obligaciones: pertenece a la entidad. Presentación y revelación: clasificado y revelado según el marco aplicable.</small></p>` + fir(c); }
    else if (tab === 'mr') { const c = ceds(S)[Z.mt]; let sub = ''; body = cab(c.titulo, c.ref, c.obj || OBJ_MR) + `<table><thead><tr><th>Riesgo</th><th style="width:44px">Nivel</th><th>Control</th><th style="width:60px">Tipo</th><th>Procedimiento</th><th style="width:70px">Resultado</th><th style="width:44px">Ref.</th></tr></thead><tbody>${c.filas.map(r => { const h = r.sub !== sub ? `<tr><td colspan="7"><b>${esc(r.sub || 'Otros')}</b></td></tr>` : ''; sub = r.sub; return h + `<tr><td>${esc(r.riesgo || '')}${r.obs ? '<br><small>' + esc(r.obs) + '</small>' : ''}</td><td>${esc(r.nivel || '')}</td><td>${esc(r.control || '')}</td><td>${esc(r.tipo || '')}</td><td>${esc(r.proc || '')}</td><td>${esc(r.res || '—')}</td><td>${esc(r.ref || '')}</td></tr>`; }).join('')}</tbody></table>` + fir(c); }
    else { const c = cedCI(S, area), L = pregs(S, area), r = res(S, area); body = cab(c.titulo, c.ref, OBJ_CI) + `<p>Calificación del control: <b>${esc(r.nivel)}${r.ap ? ' (' + r.p + ' % de ' + r.ap + ' preguntas aplicables)' : ''}</b> · ALTO desde ${esc(String(ci(S).alto))} %, MEDIO desde ${esc(String(ci(S).medio))} %.</p><table><thead><tr><th style="width:24px">#</th><th>Pregunta</th><th style="width:58px">Indica control</th><th style="width:58px">Respuesta</th><th style="width:62px">¿Cumple?</th><th>Observación</th></tr></thead><tbody>${L.map((q, i) => { const ap = q.r && q.r !== 'NA'; return `<tr><td>${i + 1}</td><td>${esc(q.q)}</td><td>${sn(q.esp)}</td><td>${sn(q.r)}</td><td>${!ap ? '—' : q.r === q.esp ? 'Sí' : 'No'}</td><td>${esc(q.obs || '')}</td></tr>`; }).join('')}</tbody></table>` + firmaPapel(c) + fir(c); }
    return `<div class="m-doc aud-mt-doc">${body}<p class="aud-mt-pie">Auditores & Consultores MONTERROSO · NIA 315 · NIA 265 · NIA 330</p></div>`;
  }
  async function guardarPapel(cn) {
    const a = Z.a; if (!a.carpeta) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    let caja = null;
    try {
      if (!window.html2canvas) await A.cargarScript('/app/lib/pdf-salida/html2canvas.min.js');
      if (!(window.jspdf && window.jspdf.jsPDF)) await A.cargarScript('/app/lib/pdf-salida/jspdf.umd.min.js');
      caja = document.createElement('div'); caja.className = 'aud-mt-fuera'; caja.innerHTML = htmlPapel(); document.body.appendChild(caja);
      await Promise.all([...caja.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
      const doc = caja.firstElementChild, top0 = doc.getBoundingClientRect().top, docH = doc.offsetHeight, docW = doc.offsetWidth;
      const marcas = [...new Set([...doc.querySelectorAll('tr, h2, .aud-mt-dfi')].map(e => Math.round(e.getBoundingClientRect().top - top0)))].sort((x, y) => x - y);
      const cv = await window.html2canvas(doc, { scale: 2, backgroundColor: '#ffffff', logging: false });
      const pdf = new window.jspdf.jsPDF({ unit: 'in', format: 'letter' }), W = 8.5, H = 11, M = 0.5, alto = cv.height * W / cv.width, k = cv.height / docH, p1 = docW * H / W, pN = docW * (H - 2 * M) / W;
      if (alto <= H) pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, W, alto);
      else {
        const cortes = [0], cap = () => cortes.length === 1 ? p1 - M * docW / W : pN; let ini = 0;
        while (docH - ini > cap()) { const lim = ini + cap(), c = marcas.filter(m => m > ini + 40 && m <= lim).pop() || Math.floor(lim); cortes.push(c); ini = c; }
        cortes.push(docH);
        for (let i = 0; i < cortes.length - 1; i++) { const y = Math.round(cortes[i] * k), h = Math.round((cortes[i + 1] - cortes[i]) * k); if (h <= 0) continue; const c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = h; c2.getContext('2d').drawImage(cv, 0, y, cv.width, h, 0, 0, cv.width, h); if (i) pdf.addPage('letter'); pdf.addImage(c2.toDataURL('image/jpeg', 0.92), 'JPEG', 0, i ? M : 0, W, h * W / cv.width); }
      }
      const d = new Date(), kp = claveP(), que = Z.tab === 'en' ? 'Entrevista ' + (ceds(Z.S)[Z.ent].rolN || '').replace(/^Área de /, 'area ') : Z.tab === 'me' ? 'Memorando riesgo combinado' : Z.tab === 'de' ? 'Deficiencias de control' : Z.tab === 'mr' ? 'Matriz ' + CAT.matrices[Z.mt].n.replace(/^\d+ · Matriz de riesgos y controles · /, '') : 'Control interno ' + (Z.area ? String(Z.area).replace(/^g:/, '') : 'general'), nombre = `02.4 ${que.replace(/[\\/:*?"<>|]/g, '')} ${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.pdf`;
      const file = new File([pdf.output('blob')], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return; }
      const sub = a.carpeta.v === 2 ? SUB : 'Originales', r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
      Z.S.ciPapel = Z.S.ciPapel || {}; Z.S.ciPapel[kp] = Object.assign({}, r, { en: new Date().toISOString(), por: A.iniciales() });
      if (await enCola()) { A.aviso('Guardado en ' + (sub === SUB ? '02.4 Riesgos y control interno' : 'Originales') + ': ' + r.nombre, 8000); quieto(cn, () => dibujar(cn)); }
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
    finally { if (caja) caja.remove(); }
  }
  const repintarCi = cn => { if (cn && cn.isConnected && cn.querySelector('.aud-ci')) quieto(cn, () => dibujar(cn)); };
  function firmaVivo(cn) {
    const F = FX(), sec = cn.querySelector('[data-ci-fsec]'); if (!F || !sec) return;
    const c = Z.tab === 'en' ? ceds(Z.S)[Z.ent] : Z.tab === 'cu' && Z.area !== null ? cedCI(Z.S, Z.area) : null; if (!c || !c.firmaCli) return;
    const des = F.estado(c.firmaCli, textoFirma(c)) === 'desactualizada', b = sec.querySelector('[data-ci-fest]');
    sec.classList.toggle('aud-fir-des', des);
    if (b) { b.className = 'aud-fir-est ' + (des ? 'desactualizada' : 'vigente'); b.textContent = des ? 'Desactualizada' : '✓ Vigente'; }
    sec.querySelectorAll('[data-ci-fsolo-des]').forEach(x => { x.hidden = !des; });
    sec.querySelectorAll('[data-ci-fsolo-vig]').forEach(x => { x.hidden = des; });
  }
  const yoNombre = () => (A.S.yo && (A.S.yo.usuario || A.S.yo.nombre)) || A.iniciales();
  function nombreFirmado(c) {
    const a = Z.a, d = new Date(), que = c.tipo === 'entrevista' ? 'Entrevista ' + String(c.rolN || c.cargo || c.ref).replace(/^Área de /, 'area ') + ' firmada' : 'Control interno ' + (c.area ? String(c.area).replace(/^g:/, '') : 'general') + ' firmado';
    return `02.4 ${que.replace(/[\\/:*?"<>|]/g, '')} ${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.pdf`;
  }
  function constanciaDoc(c) {
    const a = Z.a, x = c.firmaCli;
    return htmlPapel(c.tipo === 'entrevista' ? { tab: 'en', ent: c.ref } : { tab: 'cu', area: c.area || '' }) + FX().constanciaHTML({ titulo: `${c.ref} · ${c.titulo}`, entidad: `${a.entidad} · ${a.anio}`, ref: c.ref, firma: x, auditor: x.por || '' });
  }
  async function firmarCli(cn, ref) {
    let F; try { F = await firmaMod(); } catch (x) { A.aviso('No se pudo abrir la firma electrónica: ' + (x.message || x), 7000); return; }
    const a = Z.a, c = ceds(Z.S)[ref]; if (!c) return;
    const ent = c.tipo === 'entrevista', nr = ent ? c.preguntas.filter(q => String(q.r || '').trim()).length : res(Z.S, c.area).resp;
    if (!nr) { A.aviso(ent ? 'La entrevista todavía no tiene respuestas: anótalas antes de pedir la firma.' : 'El cuestionario todavía no tiene respuestas: respóndelo antes de pedir la firma.', 6000); return; }
    clearTimeout(Z.tm); if (!(await enCola())) return;
    const ant = c.firmaCli, texto = textoFirma(c);
    const x = await F.pedir({ titulo: `Firma · ${c.ref} · ${ent ? c.rolN || c.cargo || 'Entrevista' : String(c.titulo || '').replace(/^Control interno · /, 'Control interno de ')}`, documentoHTML: docLeerCi(c), texto, remota: true, firmante: { nombre: (ent && c.nombre) || (ant && ant.nombre) || '', cargo: (ent && c.cargo) || (ant && ant.cargo) || '', dpi: (ant && ant.dpi) || '' } });
    if (!x) return;
    const c2 = Z.a && Z.a.id === a.id && Z.S ? ceds(Z.S)[ref] : null;
    if (!c2 || textoFirma(c2) !== texto) { A.aviso('El contenido cambió mientras la persona firmaba: la firma no se guardó. Vuelve a pedirla.', 9000); return; }
    const antes = { f: c2.firmaCli, h: c2.firmaCliAnt, n: c2.nombre, c: c2.cargo };
    if (c2.firmaCli) c2.firmaCliAnt = (c2.firmaCliAnt || []).concat([Object.assign({}, c2.firmaCli, { reemplazada: x.fecha })]);
    c2.firmaCli = Object.assign(x, { por: yoNombre() });
    if (ent) { if (!String(c2.nombre || '').trim()) c2.nombre = x.nombre; if (!String(c2.cargo || '').trim()) c2.cargo = x.cargo; }
    if (!(await enCola())) { c2.firmaCli = antes.f; if (antes.h) c2.firmaCliAnt = antes.h; else delete c2.firmaCliAnt; c2.nombre = antes.n; c2.cargo = antes.c; return; }
    A.aviso(`Firmó ${x.nombre}. Guardando el PDF firmado en 02.4…`, 5000);
    repintarCi(cn);
    await guardarFirmado(cn, ref);
  }
  async function guardarFirmado(cn, ref) {
    let F; try { F = await firmaMod(); } catch (x) { A.aviso('No se pudo cargar la firma electrónica: ' + (x.message || x), 7000); return; }
    const c = ceds(Z.S)[ref], x = c && c.firmaCli; if (!x) return;
    if (F.estado(x, textoFirma(c)) !== 'vigente') { A.aviso('La firma está desactualizada: pide que la persona firme de nuevo antes de guardar el PDF.', 7000); return; }
    try {
      const r = await F.guardar({ a: Z.a, sub: SUB, nombre: nombreFirmado(c), html: constanciaDoc(c) }); if (!r) return;
      x.pdf = r;
      if (await enCola()) { if (!r.demo) A.aviso('PDF firmado guardado en ' + (r.dir === SUB ? '02.4 Riesgos y control interno' : 'Originales') + ': ' + r.nombre, 8000); repintarCi(cn); }
    } catch (e) { A.aviso('No se pudo guardar el PDF firmado: ' + (e.message || e) + '. Puedes usar «Descargar constancia».', 9000); }
  }
  async function bajarFirmado(ref) {
    let F; try { F = await firmaMod(); } catch (x) { A.aviso('No se pudo cargar la firma electrónica: ' + (x.message || x), 7000); return; }
    const c = ceds(Z.S)[ref]; if (!c || !c.firmaCli) return;
    if (F.estado(c.firmaCli, textoFirma(c)) !== 'vigente') { A.aviso('La firma está desactualizada: el contenido cambió después de firmar.', 7000); return; }
    try { await F.descargar({ nombre: nombreFirmado(c), html: constanciaDoc(c) }); } catch (e) { A.aviso('No se pudo armar la constancia: ' + (e.message || e), 9000); }
  }
  async function verFirma(cn, ref) {
    let F; try { F = await firmaMod(); } catch (x) { A.aviso('No se pudo cargar la firma electrónica: ' + (x.message || x), 7000); return; }
    const c = ceds(Z.S)[ref]; if (!c || !c.firmaCli) return;
    const x = c.firmaCli, ed = E().puedeEditar(Z.a), L = window.MonterrosoAudLegal;
    F.verConstancia({ titulo: 'Constancia de firma · ' + c.ref, firma: x, texto: textoFirma(c), alDescargar: () => bajarFirmado(ref), alVerPdf: x.pdf && L ? () => L.verDoc(x.pdf) : null, alGuardar: ed ? () => guardarFirmado(cn, ref) : null, guardarTxt: x.pdf ? 'Volver a guardar en 02.4' : 'Guardar el PDF firmado en 02.4', alFirmar: ed && !cerrada(c) ? () => firmarCli(cn, ref) : null });
  }
  function iniciar(api) { A = api; }
  const significativas = async S => { await catalogo(); const AR = areas(S); return memoFilas(S).filter(f => f.sig).map(f => ({ g: f.g, n: f.n, sal: f.sal, modelo: (AR.find(x => x.id === 'g:' + f.g) || {}).modelo || 'general' })); };
  return { iniciar, pintar, aprobadoCI, aprobadaMR, significativas, defs: async S => { await catalogo(); return deficiencias(S); }, _Z: Z };
})();
