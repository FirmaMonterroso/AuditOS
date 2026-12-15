window.MonterrosoAudPortal = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, cola: null, tab: '', fe: 'pend', q: '', qr: '', marc: new Set(), nube: null, acc: null, demo: null, guardandoFir: false };
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc;
  const IN = () => window.MonterrosoAudInt;
  const VS = () => window.MonterrosoAudVis;
  const AE = () => window.MonterrosoAudAutoeval;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const MC = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const DEN = [['200', 'Billete Q 200', 200], ['100', 'Billete Q 100', 100], ['50', 'Billete Q 50', 50], ['20', 'Billete Q 20', 20], ['10', 'Billete Q 10', 10], ['5', 'Billete Q 5', 5], ['1b', 'Billete Q 1', 1], ['1', 'Moneda Q 1', 1], ['0.50', 'Moneda 50 centavos', 0.5], ['0.25', 'Moneda 25 centavos', 0.25], ['0.10', 'Moneda 10 centavos', 0.1], ['0.05', 'Moneda 5 centavos', 0.05], ['0.01', 'Moneda 1 centavo', 0.01]];
  const TIPO = { checklist: 'Checklist de la visita', plan: 'Avance del plan de acción', requerimiento: 'Respuesta a requerimiento', arqueo: 'Arqueo de caja', conteo: 'Conteo de inventario' };
  const ROL = { admin: 'Administrador de la empresa', area: 'Encargado de área' };
  const SUB_CI = '02 Planificacion/02.4 Riesgos y control interno';
  const CONSTANCIA = 'Firmo electrónicamente este documento conforme al Decreto 47-2008 del Congreso de la República de Guatemala, Ley para el Reconocimiento de las Comunicaciones y Firmas Electrónicas. Declaro que leí su contenido, que lo que respondí es cierto, que los datos que escribo son míos y verdaderos, y que acepto que esta firma tenga para mí el mismo valor que mi firma manuscrita.';
  const bt = (txt, data, title, cls, extra) => `<button type="button" class="m-btn ${cls || 'm-btn-secundario'} m-btn-sm" ${data} title="${esc(title)}" ${extra || ''}>${txt}</button>`;
  const lapiz = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop; fn(); se.scrollTop = y; };
  const ed = () => !!(Z.a && E().puedeEditar(Z.a));
  const nid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const dd = f => { const [y, m, d] = String(f).slice(0, 10).split('-').map(Number); return new Date(y, m - 1, d); };
  const fdl = f => /^\d{4}-\d{2}-\d{2}/.test(String(f || '')) ? String(f).slice(0, 10).split('-').reverse().join('/') : '';
  const fLarga = f => { const d = dd(f); return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`; };
  const fHora = t => { const d = new Date(t); return isNaN(d) ? '' : d.toLocaleString('es-GT', { timeZone: 'America/Guatemala', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }); };
  const hoy = () => A.hoyISO();
  const num = v => { const n = parseFloat(String(v == null ? '' : v).replace(/[^\d.-]/g, '')); return isFinite(n) ? n : 0; };
  const qq = n => (n < 0 ? '−' : '') + 'Q ' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pl = (n, u, v) => `${n} ${n === 1 ? u : v}`;
  const nl = s => esc(s).replace(/\n/g, '<br>');
  const corto = h => String(h || '').slice(0, 12);
  const imgSegura = s => /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(String(s || '')) ? String(s) : '';
  async function sha(t) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(t))); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
  const azar = n => { const b = new Uint8Array(n); crypto.getRandomValues(b); return btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };

  const P = S => { const x = S.portal = S.portal || {}; x.req = Array.isArray(x.req) ? x.req : []; x.rec = Array.isArray(x.rec) ? x.rec : []; x.fir = x.fir || {}; x.forms = x.forms || { arqueo: true, conteo: true }; return x; };
  const visitas = S => { const x = IN().I(S); x.vis = x.vis || {}; x.vis.v = Array.isArray(x.vis.v) ? x.vis.v : []; return x.vis.v; };
  const hals = S => { const x = IN().I(S); x.hal = Array.isArray(x.hal) ? x.hal : []; return x.hal; };
  const areas = S => IN().I(S).u.filter(x => !x.q);
  const areaDe = (S, id) => IN().I(S).u.find(x => x.id === id);
  const nomArea = (S, id) => !id || id === 'rutina' ? 'Inspección de rutina' : ((areaDe(S, id) || {}).n || 'Área quitada');
  const nomA = (S, h) => h.aid ? ((areaDe(S, h.aid) || {}).n || h.areaTxt || 'Área quitada') : (h.areaTxt || '');
  const nomDe = (a, em) => { const m = (a.miembros || []).find(x => String(x.email || '').toLowerCase() === String(em || '').toLowerCase()); return m ? (m.nombre || m.email) : (em || ''); };
  const quienFirma = a => { const m = (a.miembros || []).filter(x => x && x.email && x.rol !== 'lector'); return ((m.find(x => x.rol === 'principal') || m[0] || {}).nombre) || ''; };
  const ents = S => Object.values(S.cedulas || {}).filter(c => c && c.tipo === 'entrevista').sort((x, y) => String(x.ref).localeCompare(String(y.ref), 'es', { numeric: true }));
  const interna = () => !!(Z.a && Z.a.enfoque === 'interna');
  const porTraer = S => P(S).rec.filter(r => !r.ap && !r.desc);

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (!Z.a || Z.a.id !== a.id) { Z.tab = ''; Z.fe = 'pend'; Z.q = ''; Z.qr = ''; Z.marc = new Set(); Z.acc = null; }
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} }; P(Z.S);
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };

  async function nube(op, x) {
    if (A.DEMO) return demoNube(op, x || {});
    const token = await A.token();
    let r; try { r = await fetch('/api/portal', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ op, token }, x || {})) }); }
    catch (e) { const er = new Error('No hay conexión con el servidor de la firma.'); er.codigo = 0; throw er; }
    const j = await r.json().catch(() => null);
    if (!r.ok || !j) { const e = new Error((j && j.error) || (r.status === 404 ? 'El servidor de la firma todavía no tiene el portal del cliente.' : 'Error ' + r.status)); e.codigo = r.status; throw e; }
    return j;
  }
  async function estadoNube() {
    try { const r = await nube('estado'); Z.nube = { ok: !!r.conectado, publica: r.publica || '', ult: r.ultima || null, err: r.conectado ? '' : 'Falta conectar la nube del portal: el proyecto de Supabase y su llave en el servidor de la firma.' }; }
    catch (x) { Z.nube = { ok: false, publica: '', ult: null, err: x.codigo === 404 ? 'Falta el cambio del servidor de la firma para el portal del cliente.' : x.message }; }
    return Z.nube;
  }

  function demoFirmaImg() {
    const c = document.createElement('canvas'); c.width = 600; c.height = 200; const x = c.getContext('2d');
    x.strokeStyle = '#1f1a1b'; x.lineWidth = 4; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(40, 130);
    for (let i = 0; i <= 60; i++) { const t = i / 60; x.lineTo(40 + t * 500, 120 - Math.sin(t * 9) * 40 * (1 - t * 0.6) + Math.cos(t * 23) * 8); }
    x.stroke(); x.beginPath(); x.moveTo(60, 160); x.lineTo(520, 150); x.lineWidth = 2; x.stroke();
    return c.toDataURL('image/png');
  }
  async function demoNube(op, x) {
    const D = Z.demo || (Z.demo = { buzon: [], fir: [], acc: { miembros: [{ usuario_id: 'du1', nombre: 'María José Pérez López', correo: 'gerencia@ejemplo.com', rol: 'admin', area: '', activo: true, desde: new Date(Date.now() - 20 * 864e5).toISOString() }], invitaciones: [] }, pub: null, ult: null });
    const ahora = new Date().toISOString();
    if (op === 'estado') return { conectado: true, publica: 'https://su-portal.ejemplo/', ultima: D.ult, demo: true };
    if (op === 'accesos') return JSON.parse(JSON.stringify(D.acc));
    if (op === 'invitar') { const codigo = azar(9).replace(/[-_0O1Il]/g, '').toUpperCase().slice(0, 8); D.acc.invitaciones.push({ id: nid('di'), correo: x.correo, nombre: x.nombre, rol: x.rol, area: x.area || '', creado: ahora, vence: new Date(Date.now() + 14 * 864e5).toISOString(), por: A.iniciales() }); return { codigo }; }
    if (op === 'quitar') { if (x.usuario_id) D.acc.miembros.forEach(m => { if (m.usuario_id === x.usuario_id) m.activo = false; }); if (x.invitacion_id) D.acc.invitaciones = D.acc.invitaciones.filter(i => i.id !== x.invitacion_id); return { ok: true }; }
    if (op === 'publicar') {
      D.pub = x.items;
      const v = x.items.find(i => i.clase === 'visita' && i.datos.tipo !== 'autoeval' && (i.datos.secciones || []).length), h = x.items.find(i => i.clase === 'recomendacion'), r = x.items.find(i => i.clase === 'requerimiento'), vis = x.items.filter(i => i.clase === 'visita' && i.datos.tipo !== 'autoeval'), ae = x.items.find(i => i.datos && i.datos.tipo === 'autoeval');
      const meter = (tipo, ref, datos, area_id) => D.buzon.push({ id: nid('db'), empresa_id: x.cliente_id, auditoria_id: x.auditoria_id, tipo, ref, area_id: area_id || null, datos, hash: '', enviado_nombre: 'María José Pérez López', enviado: ahora });
      if (v && !D.buzon.some(b => b.ref === v.id)) { const rr = {}; (v.datos.secciones || []).forEach(([, Q], si) => Q.forEach((q, qi) => { if (qi < 3) rr[si + '.' + qi] = qi === 1 ? { r: 'no', n: 'Se atrasó por vacaciones de la contadora; se pone al día este mes.' } : { r: 'si' }; })); meter('checklist', v.id, { visita_id: v.datos.visita_id, area_id: v.datos.area_id, area: v.datos.area, fecha: v.datos.fecha, r: rr }, v.area_id); }
      if (ae && AE() && !D.buzon.some(b => b.ref === ae.id)) meter('checklist', ae.id, AE().demoResp(ae), ae.area_id);
      if (h && !D.buzon.some(b => b.ref === h.id)) meter('plan', h.id, { hallazgo_id: h.datos.hallazgo_id, n: h.datos.n, titulo: h.datos.titulo, resp_h: 'Estamos de acuerdo. Ya se nombró a la persona responsable.', acciones: (h.datos.acciones || []).map((c, i) => ({ accion_id: c.id, avance: i ? 0 : 50, estado: i ? c.estado : 'proceso', texto: i ? '' : 'Ya se hizo la mitad. Falta la firma de la gerencia.', fecha: '' })) }, h.area_id);
      if (r && !D.buzon.some(b => b.ref === r.id)) meter('requerimiento', r.id, { req_id: r.datos.req_id, pregunta: r.datos.texto, texto: 'Lo pedido va en esta respuesta: cuenta monetaria Q 85,420.10 y ahorro Q 12,300.00 al cierre del mes. Firman la gerencia y el contador.' }, r.area_id);
      if (vis.length && !D.buzon.some(b => b.tipo === 'arqueo')) meter('arqueo', '', { caja: 'Caja general', quien: 'Ana Lucía Ramírez', fecha: hoy(), hora: '17:30', c: { '100': '12', '50': '6', '20': '9', '5': '4', '1': '7' }, cheq: '450.00', vales: '125.50', libros: '2,302.50', nota: 'Arqueo del cierre del día.' });
      for (const b of D.buzon) if (!b.hash) b.hash = await sha(JSON.stringify(b.datos));
      return { n: x.items.length, demo: true };
    }
    if (op === 'pedir-firma') { D.fir = D.fir.filter(f => !(f.ref === x.ref && f.estado === 'pendiente')); const doc_hash = await sha(x.documento); D.fir.push({ id: nid('df'), ref: x.ref, documento: x.documento, doc_hash, estado: 'pendiente', creado: ahora }); return { token: 'demo', url: '', vence: new Date(Date.now() + 15 * 864e5).toISOString(), doc_hash, demo: true }; }
    if (op === 'anular-firma') { const n0 = D.fir.length; D.fir = D.fir.filter(f => !(f.ref === x.ref && f.estado === 'pendiente')); return { n: n0 - D.fir.length }; }
    if (op === 'bajar') {
      for (const f of D.fir.filter(y => y.estado === 'pendiente')) {
        let doc = {}; try { doc = JSON.parse(f.documento); } catch (e) { doc = {}; }
        const e0 = doc.entrevistado || {}, nombre = e0.nombre && e0.nombre.includes(' ') ? e0.nombre : 'María José Pérez López', cargo = e0.cargo || 'Gerente general', dpi = '2546781230101', imagen = demoFirmaImg(), firmado = new Date().toISOString().slice(0, 19) + 'Z';
        f.firma = { nombre, cargo, dpi, imagen, firmado, ip: '', equipo: 'Demostración', zona: 'America/Guatemala', constancia: CONSTANCIA };
        f.firma_hash = await sha([f.doc_hash, nombre, cargo, dpi, firmado, await sha(imagen)].join('|')); f.estado = 'firmada';
      }
      const B = D.buzon.filter(b => String(b.empresa_id) === String(Z.a.cliente_id) && b.auditoria_id === Z.a.id), F = D.fir.filter(f => f.estado === 'firmada');
      const n = meter(Z.S, B, F); if (n && !(await enCola())) return { n: 0, err: 'No se pudo guardar lo bajado.' };
      D.buzon = D.buzon.filter(b => !B.includes(b)); D.fir = D.fir.filter(f => !F.includes(f));
      D.ult = { en: new Date().toISOString(), n, err: '' }; return { n, demo: true };
    }
    return {};
  }

  function meter(S, B, F) {
    const X = P(S), en = new Date().toISOString(); let n = 0;
    (B || []).forEach(b => { if (X.rec.some(r => r.id === b.id)) return; X.rec.push({ id: b.id, tipo: b.tipo, ref: b.ref || '', area_id: b.area_id || '', datos: b.datos || {}, hash: b.hash || '', por: b.enviado_nombre || '', en: b.enviado, bajado: en }); n++; });
    (F || []).forEach(f => { const y = X.fir[f.ref] = X.fir[f.ref] || {}; if (y.llego && y.llego.id === f.id) return; y.llego = { id: f.id, doc: f.documento, doc_hash: f.doc_hash, firma: f.firma, firma_hash: f.firma_hash, bajado: en }; n++; });
    return n;
  }

  function tituloRec(S, r) {
    const d = r.datos || {};
    if (AE() && AE().esAE(r)) return AE().titulo(S, r);
    if (r.tipo === 'checklist') return `Checklist de ${d.area || nomArea(S, d.area_id)} · visita del ${fdl(d.fecha)}`;
    if (r.tipo === 'plan') return `Avance del hallazgo ${d.n || ''}: ${d.titulo || ''}`;
    if (r.tipo === 'requerimiento') return 'Respuesta: ' + String(d.pregunta || '').slice(0, 90);
    if (r.tipo === 'arqueo') return `Arqueo de ${d.caja || 'caja'} · ${fdl(d.fecha)}`;
    if (r.tipo === 'conteo') return `Conteo de ${d.bod || 'inventario'} · ${fdl(d.fecha)}`;
    return TIPO[r.tipo] || r.tipo;
  }
  function visitaSug(S, r) {
    const d = r.datos || {}, f = d.fecha || String(r.en || '').slice(0, 10), V = visitas(S).filter(v => v.estado !== 'cancelada').sort((x, y) => x.f.localeCompare(y.f));
    return V.find(v => v.f >= f && v.estado === 'programada') || V.filter(v => v.f <= f).pop() || V[0] || null;
  }

  function aplicar(S, r, vid) {
    const d = r.datos || {}, quien = r.por || 'la entidad', en = r.en, sello = { por: quien, en, id: r.id };
    if (r.tipo === 'checklist' && (d.autoeval_id || /^ae:/.test(String(r.ref || '')))) { if (!AE()) throw new Error('Falta el módulo «Autoevaluación por área» para traer esta autoevaluación.'); return AE().aplicar(S, r); }
    if (r.tipo === 'checklist') {
      const v = visitas(S).find(x => x.id === d.visita_id); if (!v) throw new Error('La visita de este checklist ya no está en el calendario.');
      const aid = d.area_id || 'rutina'; v.ck = v.ck || {}; const o = v.ck[aid] = v.ck[aid] || {}; let nuevas = 0, tot = 0;
      Object.entries(d.r || {}).forEach(([k, x]) => { if (!x || !/^\d+\.\d+$/.test(k)) return; tot++; const y = o[k] = o[k] || {}; y.cli = Object.assign({ r: x.r || '', n: x.n || '' }, sello); if (!y.r && x.r) { y.r = x.r; nuevas++; } if (!y.n && x.n) y.n = x.n; });
      return `Checklist de la visita del ${fdl(v.f)}: ${pl(tot, 'respuesta', 'respuestas')} de la entidad, ${pl(nuevas, 'casilla vacía se llenó', 'casillas vacías se llenaron')}.`;
    }
    if (r.tipo === 'plan') {
      const h = hals(S).find(x => x.id === d.hallazgo_id && !x.q); if (!h) throw new Error('El hallazgo ya no está o se quitó.');
      let n = 0;
      if (d.resp_h) { h.respEnt = Object.assign({ t: d.resp_h }, sello); n++; }
      (d.acciones || []).forEach(x => {
        const c = (h.acc || []).find(z => z.id === x.accion_id && !z.q); if (!c) return;
        if (!(x.texto || x.fecha || +x.avance > 0 || (x.estado && x.estado !== c.estado))) return;
        c.cli = Array.isArray(c.cli) ? c.cli : []; if (c.cli.some(z => z.id === r.id)) return;
        c.cli.push(Object.assign({ avance: +x.avance || 0, estado: x.estado || '', t: x.texto || '', fecha: x.fecha || '' }, sello)); n++;
        if (c.estado === 'abierto' && (+x.avance > 0 || x.estado === 'proceso' || x.estado === 'implementado')) c.estado = 'proceso';
      });
      return `Hallazgo ${h.n}: ${pl(n, 'avance anotado', 'avances anotados')}. Lo que la entidad da por hecho se cierra con evidencia en la siguiente visita.`;
    }
    if (r.tipo === 'requerimiento') {
      const q = P(S).req.find(x => x.id === d.req_id); if (!q) throw new Error('El requerimiento ya no está.');
      q.resp = Array.isArray(q.resp) ? q.resp : []; if (!q.resp.some(z => z.id === r.id)) q.resp.push(Object.assign({ t: d.texto || '' }, sello));
      if (!q.estado || q.estado === 'abierto') q.estado = 'respondido';
      return 'Requerimiento respondido.';
    }
    if (r.tipo === 'arqueo' || r.tipo === 'conteo') {
      const v = visitas(S).find(x => x.id === vid); if (!v) throw new Error('Escoge la visita donde se revisa.');
      v.pr = Array.isArray(v.pr) ? v.pr : []; if (v.pr.some(p => p.cli && p.cli.id === r.id)) return 'Ya estaba en la visita.';
      const nota = [d.nota, `Lo envió ${quien} desde el portal el ${fdl(en)}.`].filter(Boolean).join(' ');
      if (r.tipo === 'arqueo') v.pr.push({ t: 'arqueo', caja: d.caja || '', quien: d.quien || '', hora: d.hora || '', c: Object.assign({}, d.c || {}), cheq: d.cheq || '', vales: d.vales || '', libros: d.libros || '', nota, cli: sello });
      else v.pr.push({ t: 'conteo', bod: d.bod || '', fil: (d.fil || []).map(f => ({ cod: f.cod || '', des: f.des || '', sis: f.sis || '', fis: f.fis || '', cos: f.cos || '' })), nota, cli: sello });
      return `${TIPO[r.tipo]} en la visita del ${fdl(v.f)}.`;
    }
    throw new Error('No sé qué hacer con ese formulario.');
  }

  async function armarPub(S, a) {
    const L = [], X = P(S), h0 = hoy(), desde = iso(new Date(dd(h0).getTime() - 31 * 864e5));
    if (a.enfoque === 'interna') {
      let pre = null;
      if (VS() && VS().preguntas) { try { if (VS().datos) await VS().datos(); pre = id => VS().preguntas(S, id); } catch (x) { pre = null; } }
      visitas(S).filter(v => v.estado !== 'cancelada' && !v.sorpresa && v.f >= desde).forEach(v => {
        const ids = v.areas && v.areas.length ? v.areas : ['rutina'];
        ids.forEach(id => {
          const ar = id === 'rutina' ? null : areaDe(S, id); if (id !== 'rutina' && (!ar || ar.q)) return;
          let sec = []; if (v.estado === 'programada' && v.f >= h0 && pre) { try { sec = pre(id) || []; } catch (x) { sec = []; } }
          L.push({ id: `v:${v.id}:${id}`, clase: 'visita', area_id: id === 'rutina' ? null : id, datos: { visita_id: v.id, fecha: v.f, estado: v.estado === 'hecha' ? 'hecha' : 'programada', area_id: id, area: nomArea(S, id), quien: nomDe(a, v.resp), secciones: sec.map(([t, q]) => [t, q.slice()]) } });
        });
      });
      hals(S).filter(h => !h.q).forEach(h => {
        const ac = (h.acc || []).filter(c => !c.q); if (!ac.some(c => c.estado === 'abierto' || c.estado === 'proceso')) return;
        L.push({ id: 'h:' + h.id, clase: 'recomendacion', area_id: h.aid || null, datos: { hallazgo_id: h.id, n: h.n, titulo: h.titulo || '', area: nomA(S, h), nivel: IN().nivel(h) || '', cond: h.cond || '', recom: h.recom || '', acciones: ac.map(c => ({ id: c.id, accion: c.accion || '', resp: c.resp || '', cargo: c.cargo || '', fecha: c.fecha || '', estado: c.estado || 'abierto', vencida: (c.estado === 'abierto' || c.estado === 'proceso') && !!c.fecha && c.fecha < h0 })) } });
      });
      if (X.forms.arqueo) L.push({ id: 'f:arqueo', clase: 'formulario', area_id: null, datos: { tipo: 'arqueo', titulo: 'Arqueo de caja' } });
      if (X.forms.conteo) L.push({ id: 'f:conteo', clase: 'formulario', area_id: null, datos: { tipo: 'conteo', titulo: 'Conteo de inventario' } });
      if (AE()) L.push(...AE().items(S));
    }
    X.req.filter(r => !r.q && r.estado !== 'cerrado').forEach(r => L.push({ id: 'r:' + r.id, clase: 'requerimiento', area_id: r.aid || null, datos: { req_id: r.id, texto: r.t || '', area: r.aid ? nomArea(S, r.aid) : '', lim: r.lim || '' } }));
    return L;
  }

  const heroe = (eti, h2, p, extra) => `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">${eti}</span><h2>${h2}</h2><p>${p}</p></div>${extra ? `<div class="aud-heroe-b">${extra}</div>` : ''}</section>`;
  const T = 'Portal del cliente';

  async function pintar(cn) {
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try {
      await E().leer(); a = E().activa();
      if (a) {
        await estadoNube();
        if (Z.nube.ok && !A.DEMO) { try { const r = await nube('bajar', { cliente_id: a.cliente_id, auditoria_id: a.id }); Z.nube.ult = r.ultima || Z.nube.ult; } catch (x) { Z.nube.errBajar = x.message; } }
        await cargar(a);
        if (Z.nube.ok && A.DEMO) await nube('bajar', {});
        if (a.enfoque === 'interna' && VS() && VS().datos) { try { await VS().datos(); } catch (x) { void x; } }
      }
    } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    const ir = '<button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre la lista de tus auditorías">Ir a Mis auditorías</button>';
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app">${heroe('M ONE Assurance', 'Abre una auditoría', 'Escoge en «Mis auditorías» el trabajo del cliente para ver su portal: lo que se le publica, quién entra y lo que manda.', ir)}</div>`; return; }
    if (!Z.tab) Z.tab = interna() ? (porTraer(Z.S).length ? 'env' : 'pub') : 'fir';
    if (!interna() && !['fir', 'acc'].includes(Z.tab)) Z.tab = 'fir';
    dibujar(cn);
    guardarFirmas(cn);
  }

  function dibujar(cn) {
    const a = Z.a, S = Z.S, X = P(S), e2 = ed(), N = Z.nube || { ok: false }, PT = porTraer(S);
    const pendF = Object.values(X.fir).filter(f => f.pend && !f.llego).length, llegF = Object.values(X.fir).filter(f => f.llego && !f.papel).length;
    const estado = N.ok ? `<span class="aud-chip ok" title="La nube del portal responde">Nube conectada${A.DEMO ? ' · demostración' : ''}</span>` : '<span class="aud-chip mal" title="El portal todavía no está conectado">Sin conectar</span>';
    const prim = !interna() ? '' : PT.length ? bt(`Traer a la auditoría (${PT.length})`, 'data-po-traer-todo', 'Pasa a la auditoría todos los envíos que llegaron del cliente', 'm-btn-primario', e2 ? '' : 'disabled') : bt('Publicar en el portal', 'data-po-publicar', 'Reemplaza en el portal el calendario, las recomendaciones abiertas y los requerimientos', 'm-btn-primario', e2 && N.ok ? '' : 'disabled');
    const cab = heroe(`M ONE Assurance · ${esc(a.entidad)} ${esc(a.anio || '')}`, T, interna() ? 'El cliente no sube documentos: llena formularios. Aquí se publica lo que ve (calendario de visitas, recomendaciones abiertas y requerimientos), se le da acceso con un código y se traen a la auditoría los checklists, avances, respuestas, arqueos y conteos que manda. También se piden las firmas de las entrevistas.' : 'En las auditorías externas el portal sirve para pedir la firma de las entrevistas desde el celular del entrevistado. El calendario y el buzón son de M ONE Assurance.', `<div class="aud-po-est">${estado}${N.ult && N.ult.en ? `<small>Última revisión de la nube: ${esc(fHora(N.ult.en))}</small>` : ''}</div>${prim}`);
    const sinNube = N.ok ? '' : `<section class="aud-card aud-in-avisos"><p><b>${esc(N.err || 'Sin conectar.')}</b></p><p>Mientras tanto se pueden preparar los requerimientos, ver qué se publicaría y traer lo que ya bajó el servidor. Los pasos para conectarla están en el documento «PORTAL-LEEME» de la carpeta del portal.</p></section>`;
    const errB = N.errBajar ? `<section class="aud-card aud-in-avisos"><p>No se pudo revisar la nube: ${esc(N.errBajar)}</p></section>` : '';
    const kp = (l, v, s, tab) => `<button type="button" class="aud-card aud-kpi aud-po-kpi" data-po-tab="${tab}" title="Abre ${esc(l.toLowerCase())}"><span class="aud-eti">${l}</span><b>${v}</b>${s ? `<small>${s}</small>` : ''}</button>`;
    const kpis = interna() ? `<div class="aud-kpis">${kp('Envíos por traer', PT.length, PT.length ? 'Llegaron del cliente' : 'Nada pendiente', 'env')}${kp('Requerimientos', X.req.filter(r => !r.q && r.estado !== 'cerrado').length, pl(X.req.filter(r => !r.q && r.estado === 'respondido').length, 'respondido', 'respondidos'), 'req')}${kp('Firmas', pendF, llegF ? pl(llegF, 'firmada por guardar', 'firmadas por guardar') : 'Pendientes de firmar', 'fir')}${kp('Publicado', X.pub && X.pub.en ? fdl(X.pub.en) : '—', X.pub && X.pub.en ? pl(X.pub.n || 0, 'cosa', 'cosas') : 'Todavía no', 'pub')}</div>` : '';
    const TABS = interna() ? [['env', `Envíos recibidos · ${PT.length}`], ['pub', 'Publicar'], ['req', 'Requerimientos'], ['acc', 'Accesos'], ['fir', 'Firmas de entrevistas']] : [['fir', 'Firmas de entrevistas'], ['acc', 'Accesos']];
    const chips = `<div class="erp-chips" role="group" aria-label="Partes del portal">${TABS.map(([k, t]) => `<button type="button" class="m-chip" data-po-tab="${k}" aria-pressed="${Z.tab === k}" title="Muestra ${esc(t.toLowerCase())}">${esc(t)}</button>`).join('')}</div>`;
    const cuerpo = Z.tab === 'pub' ? tabPub() : Z.tab === 'req' ? tabReq() : Z.tab === 'acc' ? tabAcc() : Z.tab === 'fir' ? tabFir() : tabEnv();
    cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app aud-in aud-po">${cab}${sinNube}${errB}${kpis}${chips}<div data-po-cuerpo>${cuerpo}</div>${e2 ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
    if (Z.tab === 'acc' && !Z.acc && N.ok) cargarAccesos(cn);
  }

  function tabEnv() {
    const S = Z.S, X = P(S), e2 = ed(), N = Z.nube || {};
    const F = { pend: ['Por traer', X.rec.filter(r => !r.ap && !r.desc)], ap: ['Traídos', X.rec.filter(r => r.ap)], desc: ['Descartados', X.rec.filter(r => r.desc)] };
    if (!F[Z.fe]) Z.fe = 'pend';
    const L = F[Z.fe][1].slice().sort((x, y) => String(y.en || '').localeCompare(String(x.en || '')));
    const sel = Z.fe === 'pend' && e2 && L.length > 1;
    return `<section class="aud-card"><div class="aud-in-lcab"><h3>Envíos del cliente</h3><div class="aud-in-acc">${bt('Revisar la nube ahora', 'data-po-bajar', 'Pregunta a la nube si el cliente mandó algo nuevo y lo baja a la auditoría', '', N.ok ? '' : 'disabled')}${sel ? bt('Traer las marcadas', 'data-po-traer-marc', 'Pasa a la auditoría los envíos marcados', '', Z.marc.size ? '' : 'disabled') : ''}</div></div>
      <p class="m-texto-suave">El servidor de la firma baja lo nuevo una vez al día y cada vez que se abre esta pantalla: lo guarda aquí, confirma y lo borra de la nube. Al cliente le queda solo el recibo por 30 días. «Traer a la auditoría» lo pasa a su lugar: el checklist a la visita, el avance al plan de acción, la respuesta al requerimiento y el arqueo o conteo a la visita que escojas.</p>
      <div class="erp-chips" role="group" aria-label="Filtro de envíos">${Object.entries(F).map(([k, [n, l]]) => `<button type="button" class="m-chip" data-po-fe="${k}" aria-pressed="${Z.fe === k}" title="Muestra los ${esc(n.toLowerCase())}">${esc(n)} · ${l.length}</button>`).join('')}</div>
      ${L.length > 10 ? `<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar envío</span><input type="search" data-po-q value="${esc(Z.q)}" placeholder="Tipo, área, quién lo mandó…"></label></div>` : ''}
      ${sel ? `<label class="erp-ficha-si aud-po-todas"><input type="checkbox" data-po-todas ${L.every(r => Z.marc.has(r.id)) ? 'checked' : ''}><span>Marcar todas</span></label>` : ''}
      <div class="aud-in-lista" data-po-lista>${htmlEnv(L, sel)}</div></section>`;
  }
  function htmlEnv(L, sel) {
    const S = Z.S, q = nrm(Z.q), M = L.filter(r => !q || nrm([tituloRec(S, r), r.por, TIPO[r.tipo]].join(' ')).includes(q));
    if (!M.length) return `<p class="m-texto-suave">${Z.fe === 'pend' ? 'No hay envíos por traer.' : 'Nada con ese filtro.'}</p>`;
    return M.map(r => `<div class="aud-in-fila aud-po-fila${sel ? ' sel' : ''}">${sel ? `<label class="aud-po-marca"><input type="checkbox" data-po-marc="${esc(r.id)}" ${Z.marc.has(r.id) ? 'checked' : ''}><span class="sr-only">Marcar</span></label>` : ''}<div class="aud-in-n"><b>${esc(tituloRec(S, r))}</b><small>${esc(r.por || 'Sin nombre')} · enviado el ${esc(fHora(r.en))}${r.ap ? ' · traído el ' + esc(fdl(r.ap.en)) + ' por ' + esc(r.ap.por) : ''}${r.desc ? ' · descartado' + (r.desc.motivo ? ': ' + esc(r.desc.motivo) : '') : ''}</small><small class="aud-po-hash" title="Código de integridad del envío (SHA-256)">${esc(corto(r.hash))}…</small></div><div class="aud-in-est"><span class="aud-chip">${esc(AE() && AE().esAE(r) ? AE().tipoTxt() : TIPO[r.tipo] || r.tipo)}</span>${r.ap ? '<span class="aud-chip ok">Traído</span>' : r.desc ? '<span class="aud-chip">Descartado</span>' : '<span class="aud-chip medio">Por traer</span>'}</div><div class="aud-in-acc">${bt('Revisar', `data-po-ver="${esc(r.id)}"`, 'Abre lo que mandó el cliente para revisarlo y traerlo')}</div></div>`).join('');
  }

  function detalleRec(S, r) {
    const d = r.datos || {};
    if (AE() && AE().esAE(r)) return AE().detalle(S, r);
    if (r.tipo === 'checklist') {
      let pre = null; try { pre = VS() && VS().preguntas ? VS().preguntas(S, d.area_id || 'rutina') : null; } catch (x) { pre = null; }
      const txt = k => { const [si, qi] = k.split('.').map(Number); return pre && pre[si] && pre[si][1][qi] ? pre[si][1][qi] : 'Pregunta ' + (qi + 1) + ' de la sección ' + (si + 1); };
      const R = Object.entries(d.r || {}).sort((x, y) => x[0].localeCompare(y[0], 'es', { numeric: true }));
      return `<p class="m-texto-suave">${esc(d.area || '')} · visita del ${esc(fLarga(d.fecha))}. Las respuestas del cliente se guardan aparte («dijo la entidad»); solo llenan las casillas que el auditor dejó vacías.</p><div class="aud-po-tab">${R.map(([k, x]) => `<div class="aud-po-tr"><span>${esc(txt(k))}</span><b class="${x.r === 'no' ? 'mal' : ''}">${x.r === 'si' ? 'Sí' : x.r === 'no' ? 'No' : x.r === 'na' ? 'No aplica' : '—'}</b>${x.n ? `<small>${esc(x.n)}</small>` : ''}</div>`).join('')}</div>`;
    }
    if (r.tipo === 'plan') return `${d.resp_h ? `<p><b>Respuesta de la administración:</b> ${nl(d.resp_h)}</p>` : ''}<div class="aud-po-tab">${(d.acciones || []).map(x => { const h = hals(S).find(z => z.id === d.hallazgo_id), c = h && (h.acc || []).find(z => z.id === x.accion_id); return `<div class="aud-po-tr"><span>${esc(c ? c.accion : 'Acción')}</span><b>${esc(x.avance || 0)} % · ${esc({ abierto: 'Sin empezar', proceso: 'En proceso', implementado: 'Dice que ya está hecha' }[x.estado] || x.estado || '')}</b>${x.texto ? `<small>${esc(x.texto)}</small>` : ''}${x.fecha ? `<small>Pide nueva fecha: ${esc(fdl(x.fecha))}</small>` : ''}</div>`; }).join('')}</div><p class="m-texto-suave">Se anota en cada acción como avance de la entidad. Si estaba «Abierta» pasa a «En proceso»; la firma la cierra con evidencia en la visita y decide si cambia la fecha.</p>`;
    if (r.tipo === 'requerimiento') return `<p class="m-texto-suave">${esc(d.pregunta || '')}</p><p>${nl(d.texto || '')}</p>`;
    if (r.tipo === 'arqueo') { const c = d.c || {}, ef = DEN.reduce((s, [k, , v]) => s + num(c[k]) * v, 0), tot = ef + num(d.cheq) + num(d.vales), dif = tot - num(d.libros); return `<p>${esc(d.caja || '')} · responsable ${esc(d.quien || '—')} · ${esc(fdl(d.fecha))} ${esc(d.hora || '')}</p><div class="aud-po-tab">${DEN.filter(([k]) => num(c[k])).map(([k, n, v]) => `<div class="aud-po-tr"><span>${esc(n)} × ${esc(num(c[k]))}</span><b>${qq(num(c[k]) * v)}</b></div>`).join('')}<div class="aud-po-tr"><span>Cheques</span><b>${qq(num(d.cheq))}</b></div><div class="aud-po-tr"><span>Vales y comprobantes</span><b>${qq(num(d.vales))}</b></div><div class="aud-po-tr"><span>Total contado</span><b>${qq(tot)}</b></div><div class="aud-po-tr"><span>Saldo según el sistema</span><b>${qq(num(d.libros))}</b></div><div class="aud-po-tr"><span>Diferencia</span><b class="${Math.abs(dif) >= 0.005 ? 'mal' : 'ok'}">${qq(dif)}</b></div></div>${d.nota ? `<p>${nl(d.nota)}</p>` : ''}`; }
    if (r.tipo === 'conteo') return `<p>${esc(d.bod || '')} · ${esc(fdl(d.fecha))}</p><div class="aud-po-tab">${(d.fil || []).map(f => { const df = num(f.fis) - num(f.sis); return `<div class="aud-po-tr"><span>${esc([f.cod, f.des].filter(Boolean).join(' · '))}</span><b class="${df ? 'mal' : 'ok'}">Sistema ${esc(f.sis || '0')} · contado ${esc(f.fis || '0')}</b>${df ? `<small>Diferencia ${esc(df)}${num(f.cos) ? ' · ' + qq(df * num(f.cos)) : ''}</small>` : ''}</div>`; }).join('')}</div>${d.nota ? `<p>${nl(d.nota)}</p>` : ''}`;
    return '';
  }
  function hojaRec(cn, id) {
    const S = Z.S, r = P(S).rec.find(x => x.id === id); if (!r) return;
    const e2 = ed() && !r.ap && !r.desc, vSug = visitaSug(S, r), conV = r.tipo === 'arqueo' || r.tipo === 'conteo';
    const V = visitas(S).filter(v => v.estado !== 'cancelada').sort((x, y) => x.f.localeCompare(y.f));
    const selV = conV && e2 ? (V.length ? `<label class="erp-campo"><span>Visita donde se revisa</span><select data-po-vis>${V.map(v => `<option value="${esc(v.id)}" ${vSug && vSug.id === v.id ? 'selected' : ''}>${esc(fdl(v.f))} · ${esc((v.areas && v.areas.length ? v.areas : ['rutina']).map(x => nomArea(S, x)).join(', '))}</option>`).join('')}</select></label>` : '<p class="m-texto-suave">No hay visitas en el calendario: arma primero las visitas para traer este formulario.</p>') : '';
    const f = A.abrirHoja(tituloRec(S, r), `<div class="erp-hoja-cuerpo aud-po-hoja"><p class="m-texto-suave">${esc(AE() && AE().esAE(r) ? AE().tipoTxt() : TIPO[r.tipo] || '')} · lo mandó ${esc(r.por || 'sin nombre')} el ${esc(fHora(r.en))} · bajado el ${esc(fHora(r.bajado))}</p>${detalleRec(S, r)}${selV}<p class="m-texto-suave aud-po-hash">Código de integridad: ${esc(r.hash || '—')}</p>${r.ap ? `<p class="m-texto-suave">Traído el ${esc(fHora(r.ap.en))} por ${esc(r.ap.por)}: ${esc(r.ap.txt || '')}</p>` : ''}</div>`,
      e2 ? `${bt('Descartar', 'data-po-desc', 'No lo trae a la auditoría; pide el motivo y queda en «Descartados»')}${bt('Traer a la auditoría', 'data-po-ok', 'Lo pasa a su lugar en la auditoría', 'm-btn-primario', conV && !V.length ? 'disabled' : '')}` : (r.desc ? bt('Regresarlo a «Por traer»', 'data-po-reg', 'Lo vuelve a poner en la lista de envíos por traer') : ''));
    const ok = f.querySelector('[data-po-ok]');
    if (ok) ok.addEventListener('click', async () => {
      if (ok.disabled) return; ok.disabled = true; const sv = f.querySelector('[data-po-vis]'), ant = JSON.stringify(S);
      try { const txt = aplicar(S, r, sv ? sv.value : ''); r.ap = { en: new Date().toISOString(), por: A.iniciales(), txt }; if (!(await enCola())) { Z.S = JSON.parse(ant); ok.disabled = false; return; } f.remove(); Z.marc.delete(r.id); A.aviso('Traído a la auditoría. ' + txt, 7000); quieto(cn, () => dibujar(cn)); }
      catch (x) { Z.S = JSON.parse(ant); A.aviso(x.message, 8000); ok.disabled = false; }
    });
    const de = f.querySelector('[data-po-desc]');
    if (de) de.addEventListener('click', () => { f.remove(); hojaMot('¿Descartar este envío?', 'No se trae a la auditoría.', 'No se borra: queda en «Descartados» y se puede regresar.', 'Descartar', async m => { r.desc = { motivo: m || '', en: new Date().toISOString(), por: A.iniciales() }; if (!(await enCola())) { delete r.desc; return false; } Z.marc.delete(r.id); quieto(cn, () => dibujar(cn)); }); });
    const rg = f.querySelector('[data-po-reg]');
    if (rg) rg.addEventListener('click', async () => { const ant = r.desc; delete r.desc; if (!(await enCola())) { r.desc = ant; return; } f.remove(); quieto(cn, () => dibujar(cn)); });
  }
  function hojaMot(titulo, texto, pie, boton, alSi) {
    const f = A.abrirHoja(titulo, `<div class="erp-hoja-cuerpo"><p>${esc(texto)}</p><label class="erp-campo"><span>Motivo (opcional)</span><textarea rows="3" data-q-mot></textarea></label><p class="m-texto-suave">${esc(pie)}</p></div>`, `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-q-ok title="${esc(boton)} y guarda el motivo con tus iniciales y la fecha de hoy">${esc(boton)}</button>`);
    const t = f.querySelector('[data-q-mot]'); if (t) t.focus({ preventScroll: true });
    f.querySelector('[data-q-ok]').addEventListener('click', async ev => { const b = ev.currentTarget; if (b.disabled) return; b.disabled = true; const r = await alSi(t ? t.value.trim() : ''); if (r === false) { b.disabled = false; return; } f.remove(); });
  }
  async function traerVarios(cn, ids) {
    const S = Z.S, ant = JSON.stringify(S), L = P(S).rec.filter(r => ids.includes(r.id) && !r.ap && !r.desc), mal = [];
    let n = 0;
    L.forEach(r => { try { const v = r.tipo === 'arqueo' || r.tipo === 'conteo' ? visitaSug(S, r) : null; const txt = aplicar(S, r, v ? v.id : ''); r.ap = { en: new Date().toISOString(), por: A.iniciales(), txt }; n++; } catch (x) { mal.push(tituloRec(S, r) + ': ' + x.message); } });
    if (!n) { A.aviso(mal.length ? 'No se pudo traer: ' + mal.join(' · ') : 'No hay envíos por traer.', 9000); return; }
    if (!(await enCola())) { Z.S = JSON.parse(ant); return; }
    Z.marc = new Set(); A.aviso(`${pl(n, 'envío traído', 'envíos traídos')} a la auditoría.${mal.length ? ' No se pudo: ' + mal.join(' · ') : ''} Los arqueos y conteos van a la siguiente visita del calendario.`, 9000);
    quieto(cn, () => dibujar(cn));
  }

  function tabPub() {
    const S = Z.S, X = P(S), e2 = ed(), N = Z.nube || {}, a = Z.a;
    const h0 = hoy(), desde = iso(new Date(dd(h0).getTime() - 31 * 864e5));
    const V = visitas(S).filter(v => v.estado !== 'cancelada' && v.f >= desde), Vp = V.filter(v => !v.sorpresa), Vs = V.length - Vp.length;
    const H = hals(S).filter(h => !h.q && (h.acc || []).some(c => !c.q && (c.estado === 'abierto' || c.estado === 'proceso'))), Hsin = hals(S).filter(h => !h.q && !(h.acc || []).some(c => !c.q)).length;
    const R = X.req.filter(r => !r.q && r.estado !== 'cerrado');
    const fila = (t, s, ch) => `<div class="aud-in-fila"><div class="aud-in-n"><b>${t}</b><small>${s}</small></div><div class="aud-in-est">${ch || ''}</div></div>`;
    return `<section class="aud-card"><div class="aud-in-lcab"><h3>Lo que verá el cliente</h3><div class="aud-in-acc">${bt('Publicar en el portal', 'data-po-publicar', 'Reemplaza en el portal el calendario, las recomendaciones abiertas y los requerimientos', '', e2 && N.ok ? '' : 'disabled')}</div></div>
      <p class="m-texto-suave">Al publicar se reemplaza todo lo que el cliente veía antes; no se acumula. Las visitas sorpresa y las canceladas nunca se publican. El encargado de un área ve solo lo de su área y lo general; el administrador de la empresa ve todo.${X.pub && X.pub.en ? ` Última publicación: ${esc(fHora(X.pub.en))} por ${esc(X.pub.por)} (${pl(X.pub.n || 0, 'cosa', 'cosas')}).` : ' Todavía no se ha publicado.'}</p>
      <div class="aud-in-lista">
        ${fila(`Calendario: ${pl(Vp.length, 'visita', 'visitas')}`, Vp.length ? Vp.slice(0, 4).map(v => fdl(v.f)).join(', ') + (Vp.length > 4 ? '…' : '') + ' · las próximas llevan su checklist para llenarlo antes' : 'No hay visitas en el calendario; se arman en «Visitas e inspecciones».', Vs ? `<span class="aud-chip" title="No se publican">${pl(Vs, 'sorpresa', 'sorpresas')} fuera</span>` : '')}
        ${fila(`Recomendaciones abiertas: ${H.length}`, H.length ? H.slice(0, 3).map(h => `${h.n}. ${h.titulo || ''}`).join(' · ') : 'Ningún hallazgo con acciones abiertas.', Hsin ? `<span class="aud-chip medio" title="Sin plan de acción no se publican">${pl(Hsin, 'sin plan', 'sin plan')}</span>` : '')}
        ${AE() ? (n => fila(`Autoevaluaciones por área: ${n}`, n ? 'Cada encargado de área ve solo la de su área; el administrador las ve todas.' : 'Ninguna marcada para el portal; se arman en «Autoevaluación por área».', ''))(AE().items(S).length) : ''}
        ${fila(`Requerimientos abiertos: ${R.length}`, R.length ? 'Se escriben en la pestaña «Requerimientos».' : 'Ninguno abierto.', '')}
      </div>
      <fieldset class="aud-po-forms"><legend>Formularios que el cliente puede llenar entre visitas</legend>
        <label class="erp-ficha-si"><input type="checkbox" data-po-form="arqueo" ${X.forms.arqueo ? 'checked' : ''} ${e2 ? '' : 'disabled'}><span>Arqueo de caja</span></label>
        <label class="erp-ficha-si"><input type="checkbox" data-po-form="conteo" ${X.forms.conteo ? 'checked' : ''} ${e2 ? '' : 'disabled'}><span>Conteo de inventario</span></label></fieldset>
      ${a.enfoque === 'interna' && !(VS() && VS().preguntas) ? '<p class="m-texto-suave">Falta que «Visitas e inspecciones» comparta sus preguntas: las visitas se publican sin checklist.</p>' : ''}</section>`;
  }
  async function publicar(cn) {
    const a = Z.a, S = Z.S, X = P(S);
    let items; try { items = await armarPub(S, a); } catch (x) { A.aviso('No se pudo armar lo que se publica: ' + x.message, 9000); return; }
    A.confirmar('¿Publicar en el portal?', `Se reemplaza lo que el cliente ve de <b>${esc(a.entidad)}</b> con ${pl(items.length, 'cosa', 'cosas')}: el calendario, las recomendaciones abiertas, los requerimientos, los formularios y las autoevaluaciones por área. Lo anterior deja de verse.`, 'Publicar', async () => {
      try {
        const r = await nube('publicar', { cliente_id: a.cliente_id, empresa: a.entidad, auditoria_id: a.id, items });
        X.pub = { en: new Date().toISOString(), por: A.iniciales(), n: r.n != null ? r.n : items.length };
        await enCola();
        A.aviso(`Publicado en el portal: ${pl(X.pub.n, 'cosa', 'cosas')}.${A.DEMO ? ' En la demostración el cliente «contesta» solo: toca «Revisar la nube ahora».' : ''}`, 8000);
        quieto(cn, () => dibujar(cn));
      } catch (x) { A.aviso('No se pudo publicar: ' + x.message, 10000); }
    });
  }

  function tabReq() {
    const S = Z.S, X = P(S), e2 = ed(), q = nrm(Z.qr);
    const V = X.req.filter(r => !r.q), M = V.filter(r => !q || nrm([r.t, nomArea(S, r.aid)].join(' ')).includes(q)).sort((x, y) => String(x.lim || '9').localeCompare(String(y.lim || '9')));
    const ch = r => r.estado === 'cerrado' ? '<span class="aud-chip ok">Cerrado</span>' : r.estado === 'respondido' ? `<span class="aud-chip ok">Respondido · ${(r.resp || []).length}</span>` : r.lim && r.lim < hoy() ? '<span class="aud-chip mal">Atrasado</span>' : '<span class="aud-chip medio">Abierto</span>';
    return `<section class="aud-card"><div class="aud-in-lcab"><h3>Requerimientos al cliente</h3><div class="aud-in-acc">${bt('＋ Requerimiento', 'data-po-rnuevo', 'Escribe un requerimiento nuevo para el cliente', '', e2 ? '' : 'disabled')}</div></div>
      <p class="m-texto-suave">Lo que se le pide al cliente que conteste con datos, sin subir documentos. Se publica con «Publicar en el portal»; la respuesta llega a «Envíos recibidos».</p>
      ${V.length > 10 ? `<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar requerimiento</span><input type="search" data-po-qr value="${esc(Z.qr)}" placeholder="Texto o área"></label></div>` : ''}
      <div class="aud-in-lista" data-po-rlista>${M.length ? M.map(r => `<div class="aud-in-fila"><div class="aud-in-n"><b>${esc(r.t)}</b><small>${esc(r.aid ? nomArea(S, r.aid) : 'General')}${r.lim ? ' · para el ' + esc(fdl(r.lim)) : ''}${(r.resp || []).length ? ' · última respuesta: ' + esc(String(r.resp[r.resp.length - 1].t).slice(0, 80)) : ''}</small></div><div class="aud-in-est">${ch(r)}</div><div class="aud-in-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm aud-in-lapiz" data-po-red="${esc(r.id)}" title="Abre el requerimiento para cambiarlo, ver las respuestas o cerrarlo" aria-label="Editar requerimiento">${lapiz}</button></div></div>`).join('') : '<p class="m-texto-suave">Todavía no hay requerimientos.</p>'}</div></section>`;
  }
  function hojaReq(cn, r0, nuevo) {
    const S = Z.S, X = P(S), e2 = ed(), d = JSON.parse(JSON.stringify(r0)), dis = e2 ? '' : 'disabled';
    const f = A.abrirHoja(nuevo ? 'Requerimiento nuevo' : 'Requerimiento', `<div class="erp-hoja-cuerpo"><label class="erp-campo"><span>Qué se le pide</span><textarea rows="4" data-pr="t" ${dis}>${esc(d.t || '')}</textarea></label>
      <div class="erp-campos-2"><label class="erp-campo"><span>Área</span><select data-pr="aid" ${dis}><option value="">General (lo ve el administrador y todos los encargados)</option>${areas(S).map(x => `<option value="${esc(x.id)}" ${d.aid === x.id ? 'selected' : ''}>${esc(x.n)}</option>`).join('')}</select></label>
      <label class="erp-campo"><span>Para cuándo</span><input type="date" data-pr="lim" value="${esc(d.lim || '')}" ${dis}></label>
      <label class="erp-campo"><span>Estado</span><select data-pr="estado" ${dis}>${[['abierto', 'Abierto'], ['respondido', 'Respondido'], ['cerrado', 'Cerrado']].map(([k, t]) => `<option value="${k}" ${(d.estado || 'abierto') === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
      ${(d.resp || []).length ? `<div class="aud-po-resp"><b>Respuestas del cliente</b>${d.resp.map(x => `<p>${nl(x.t)}<small>${esc(x.por || '')} · ${esc(fHora(x.en))}</small></p>`).join('')}</div>` : ''}</div>`,
      e2 ? `${nuevo ? '' : bt('Quitar', 'data-pr-q', 'Quita el requerimiento; pide el motivo y no se publica más')}${bt('Guardar', 'data-pr-ok', 'Guarda el requerimiento; se publica la próxima vez que toques «Publicar en el portal»', 'm-btn-primario')}` : '');
    f.addEventListener('input', e => { const k = e.target.dataset.pr; if (k) d[k] = e.target.value; });
    f.addEventListener('change', e => { const k = e.target.dataset.pr; if (k) d[k] = e.target.value; });
    const ok = f.querySelector('[data-pr-ok]');
    if (ok) ok.addEventListener('click', async () => {
      if (!String(d.t || '').trim()) { A.aviso('Escribe qué se le pide al cliente.', 5000); return; }
      ok.disabled = true; const i = X.req.findIndex(x => x.id === d.id), ant = i >= 0 ? X.req[i] : null;
      d.t = String(d.t).trim(); d.estado = d.estado || 'abierto'; d.mod = { en: new Date().toISOString(), por: A.iniciales() }; if (!d.en) { d.en = d.mod.en; d.por = d.mod.por; }
      if (i >= 0) X.req[i] = d; else X.req.push(d);
      if (!(await enCola())) { if (i >= 0) X.req[i] = ant; else X.req.pop(); ok.disabled = false; return; }
      f.remove(); quieto(cn, () => dibujar(cn));
    });
    const qb = f.querySelector('[data-pr-q]');
    if (qb) qb.addEventListener('click', () => { f.remove(); hojaMot('¿Quitar este requerimiento?', 'Deja de publicarse.', 'No se borra: queda guardado en la auditoría con el motivo.', 'Quitar', async m => { const x = X.req.find(z => z.id === d.id); if (!x) return; x.q = { motivo: m || '', en: new Date().toISOString(), por: A.iniciales() }; if (!(await enCola())) { delete x.q; return false; } quieto(cn, () => dibujar(cn)); }); });
  }

  async function cargarAccesos(cn) {
    try { Z.acc = await nube('accesos', { cliente_id: Z.a.cliente_id, auditoria_id: Z.a.id }); } catch (x) { Z.acc = { err: x.message, miembros: [], invitaciones: [] }; }
    if (Z.tab === 'acc' && cn.querySelector('.aud-po')) { const b = cn.querySelector('[data-po-cuerpo]'); if (b) quieto(cn, () => { b.innerHTML = tabAcc(); }); }
  }
  function tabAcc() {
    const e2 = ed(), N = Z.nube || {}, C = Z.acc;
    const Mi = C && C.miembros ? C.miembros.filter(m => m.activo !== false) : [], In = C && C.invitaciones ? C.invitaciones : [];
    const cuerpo = !N.ok ? '<p class="m-texto-suave">Sin la nube no se pueden ver ni dar accesos.</p>' : !C ? '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Preguntando a la nube…</span></div>' : C.err ? `<p class="m-texto-suave">No se pudo leer: ${esc(C.err)}</p>` :
      `${Mi.length ? `<h4>Con acceso</h4><div class="aud-in-lista">${Mi.map(m => `<div class="aud-in-fila"><div class="aud-in-n"><b>${esc(m.nombre || m.correo)}</b><small>${esc(m.correo || '')} · desde ${esc(fdl(m.desde))}</small></div><div class="aud-in-est"><span class="aud-chip">${esc(ROL[m.rol] || m.rol)}${m.area ? ' · ' + esc(m.area) : ''}</span></div><div class="aud-in-acc">${bt('Quitar el acceso', `data-po-qu="${esc(m.usuario_id)}"`, 'Deja de entrar al portal de esta empresa; pide confirmar', '', e2 ? '' : 'disabled')}</div></div>`).join('')}</div>` : '<p class="m-texto-suave">Nadie de la empresa tiene acceso todavía.</p>'}
       ${In.length ? `<h4>Invitaciones sin usar</h4><div class="aud-in-lista">${In.map(i => `<div class="aud-in-fila"><div class="aud-in-n"><b>${esc(i.nombre || i.correo)}</b><small>${esc(i.correo)} · vence el ${esc(fdl(i.vence))}</small></div><div class="aud-in-est"><span class="aud-chip medio">${esc(ROL[i.rol] || i.rol)}${i.area ? ' · ' + esc(i.area) : ''}</span></div><div class="aud-in-acc">${bt('Cancelar', `data-po-qi="${esc(i.id)}"`, 'El código deja de servir; pide confirmar', '', e2 ? '' : 'disabled')}</div></div>`).join('')}</div>` : ''}`;
    return `<section class="aud-card"><div class="aud-in-lcab"><h3>Quién entra al portal de ${esc(Z.a.entidad)}</h3><div class="aud-in-acc">${bt('＋ Invitar a una persona', 'data-po-inv', 'Genera un código de invitación para que la persona cree su acceso', '', e2 && N.ok ? '' : 'disabled')}${N.ok ? bt('Actualizar', 'data-po-accr', 'Vuelve a leer los accesos de la nube') : ''}</div></div>
      <p class="m-texto-suave">Cada persona entra con su correo y una contraseña que crea con el código de invitación (vence en 14 días). El administrador de la empresa ve todo lo publicado; el encargado de un área ve solo lo de su área y lo general.</p>${cuerpo}</section>`;
  }
  function hojaInv(cn) {
    const S = Z.S, a = Z.a, AR = areas(S), d = { rol: 'admin' };
    const f = A.abrirHoja('Invitar a una persona', `<div class="erp-hoja-cuerpo"><div class="erp-campos-2"><label class="erp-campo"><span>Nombre</span><input data-pi="nombre" autocomplete="off"></label><label class="erp-campo"><span>Correo</span><input type="email" data-pi="correo" autocomplete="off"></label></div>
      <fieldset class="aud-in-mchk aud-po-rol"><legend>Rol</legend><label class="aud-in-chk"><input type="radio" name="po-rol" value="admin" checked><span>Administrador de la empresa: ve todo</span></label><label class="aud-in-chk"><input type="radio" name="po-rol" value="area"><span>Encargado de área: solo su área</span></label></fieldset>
      <label class="erp-campo" data-po-area hidden><span>Área</span><select data-pi="area_id">${AR.length ? AR.map(x => `<option value="${esc(x.id)}">${esc(x.n)}</option>`).join('') : '<option value="">Arma primero el universo de auditoría</option>'}</select></label>
      <p class="m-texto-suave">Sale un código para entregárselo por WhatsApp o en persona. No se manda ningún correo.</p></div>`,
      bt('Generar el código', 'data-pi-ok', 'Crea la invitación y muestra el código', 'm-btn-primario'));
    const ar = f.querySelector('[data-po-area]');
    f.addEventListener('change', e => { if (e.target.name === 'po-rol') { d.rol = e.target.value; ar.hidden = d.rol !== 'area'; } });
    f.querySelector('[data-pi-ok]').addEventListener('click', async ev => {
      const b = ev.currentTarget; if (b.disabled) return;
      const nombre = f.querySelector('[data-pi="nombre"]').value.trim(), correo = f.querySelector('[data-pi="correo"]').value.trim().toLowerCase(), aid = f.querySelector('[data-pi="area_id"]').value;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) { A.aviso('Escribe un correo válido.', 5000); return; }
      if (d.rol === 'area' && !aid) { A.aviso('Escoge el área del encargado.', 5000); return; }
      b.disabled = true;
      try { const r = await nube('invitar', { cliente_id: a.cliente_id, auditoria_id: a.id, empresa: a.entidad, correo, nombre, rol: d.rol, area_id: d.rol === 'area' ? aid : '', area: d.rol === 'area' ? nomArea(S, aid) : '' }); f.remove(); Z.acc = null; mostrarCodigo(nombre, correo, r.codigo); quieto(cn, () => dibujar(cn)); }
      catch (x) { A.aviso('No se pudo invitar: ' + x.message, 9000); b.disabled = false; }
    });
  }
  function compartir(f, texto) {
    const c = f.querySelector('[data-po-copiar]'); if (c) c.addEventListener('click', async () => { try { await navigator.clipboard.writeText(texto); A.aviso('Copiado.', 2500); } catch (x) { A.aviso('No se pudo copiar: anótalo a mano.', 5000); } });
    const w = f.querySelector('[data-po-wa]'); if (w) w.addEventListener('click', () => window.open('https://wa.me/?text=' + encodeURIComponent(texto), '_blank', 'noopener'));
  }
  function mostrarCodigo(nombre, correo, codigo) {
    const url = (Z.nube && Z.nube.publica) || 'la dirección del portal';
    const texto = `Hola${nombre ? ' ' + nombre.split(' ')[0] : ''}. Le damos acceso al portal de ONE Control de ${Z.a.entidad}. Entre a ${url}, toque «Tengo un código de invitación» y escriba su correo (${correo}), su nombre y este código: ${codigo}. Ahí crea su contraseña. El código vence en 14 días.`;
    const f = A.abrirHoja('Código de invitación', `<div class="erp-hoja-cuerpo"><div class="aud-po-codigo"><b>${esc(codigo)}</b><small>Para ${esc(correo)} · vence en 14 días</small></div><p class="m-texto-suave">Entrégueselo: no se vuelve a mostrar. Si se pierde, se invita otra vez y el código anterior deja de servir.</p>${A.DEMO ? '<p class="m-texto-suave">Demostración: el código no sirve en un portal real.</p>' : ''}</div>`,
      `${bt('WhatsApp', 'data-po-wa', 'Abre WhatsApp con las instrucciones y el código para que tú lo mandes')}${bt('Copiar', 'data-po-copiar', 'Copia las instrucciones con el código', 'm-btn-primario')}`);
    compartir(f, texto);
  }

  function tabFir() {
    const S = Z.S, X = P(S), e2 = ed(), N = Z.nube || {}, L = ents(S);
    const est = c => { const f = X.fir[c.ref] || {}; if (f.papel) return ['Firmada · PDF guardado', 'ok']; if (f.llego) return ['Firmada · falta guardar el PDF', 'medio']; if (f.pend) return [f.pend.vence && f.pend.vence < new Date().toISOString() ? 'Enlace vencido' : 'Esperando la firma', f.pend.vence && f.pend.vence < new Date().toISOString() ? 'mal' : 'medio']; return ['Sin pedir', '']; };
    const resp = c => (c.preguntas || []).filter(q => String(q.r || '').trim()).length;
    return `<section class="aud-card"><div class="aud-in-lcab"><h3>Firma web de las entrevistas</h3><div class="aud-in-acc">${bt('Revisar la nube ahora', 'data-po-bajar', 'Pregunta si ya firmaron y guarda los PDF firmados', '', N.ok ? '' : 'disabled')}</div></div>
      <p class="m-texto-suave">El entrevistado firma en su celular desde una página web: ve sus respuestas, escribe su nombre, cargo y DPI, firma con el dedo y acepta la constancia del Decreto 47-2008. Al llegar aquí, el PDF firmado se guarda en «02.4 Riesgos y control interno» y se borra de la nube.</p>
      <div class="aud-in-lista">${L.length ? L.map(c => { const [t, k] = est(c), f = X.fir[c.ref] || {}, r = resp(c); return `<div class="aud-in-fila"><div class="aud-in-n"><b>${esc(c.ref)} · ${esc(c.rolN || c.cargo || 'Entrevista')}</b><small>${esc(c.nombre || 'Sin nombre del entrevistado')} · ${pl(r, 'respuesta', 'respuestas')}${f.pend ? ' · pedida el ' + esc(fdl(f.pend.en)) + (f.pend.vence ? ', vence el ' + esc(fdl(f.pend.vence)) : '') : ''}${f.papel ? ' · ' + esc(f.papel.nombre || '') : ''}${f.firma ? ' · firmó ' + esc(f.firma.nombre) + ' el ' + esc(fHora(f.firma.firmado)) : ''}</small></div><div class="aud-in-est"><span class="aud-chip ${k}">${esc(t)}</span></div><div class="aud-in-acc">${f.llego && !f.papel ? bt('Guardar el PDF', `data-po-fpdf="${esc(c.ref)}"`, 'Arma el PDF firmado y lo guarda en la carpeta de la auditoría', '', e2 ? '' : 'disabled') : ''}${!f.llego && !f.papel ? bt(f.pend ? 'Pedir otro enlace' : 'Pedir la firma', `data-po-fpedir="${esc(c.ref)}"`, f.pend ? 'Genera un enlace nuevo; el anterior deja de servir' : 'Genera el enlace para que el entrevistado firme en su celular', '', e2 && N.ok && r ? '' : 'disabled') : ''}${f.pend && !f.llego ? bt('Anular el enlace', `data-po-fanular="${esc(c.ref)}"`, 'El enlace deja de servir; pide confirmar', '', e2 && N.ok ? '' : 'disabled') : ''}</div></div>`; }).join('') : '<p class="m-texto-suave">Esta auditoría no tiene entrevistas. Se hacen en «02.4 Riesgos y control interno › Entrevistas».</p>'}</div></section>`;
  }
  function documentoDe(c) {
    const a = Z.a;
    return JSON.stringify({ v: 1, tipo: 'entrevista', ref: c.ref, titulo: c.titulo || ('Entrevista · ' + (c.rolN || c.cargo || '')), entidad: a.entidad, periodo: String(a.anio || ''), trabajo: a.enfoque === 'interna' ? 'M ONE Assurance · Auditoría interna' : 'Auditoría externa', firma: 'Auditores & Consultores MONTERROSO', entrevistado: { nombre: c.nombre || '', cargo: c.cargo || '' }, entrevistador: quienFirma(a), fecha: c.fecha || '', lugar: c.lugar || '', preguntas: (c.preguntas || []).filter(q => String(q.r || '').trim()).map(q => ({ tema: q.tema || '', q: q.q || '', r: String(q.r || '').trim() })), obs: c.obs || '', creado: new Date().toISOString() });
  }
  async function pedirFirma(cn, ref) {
    const a = Z.a, S = Z.S, X = P(S), c = (S.cedulas || {})[ref]; if (!c) return;
    const documento = documentoDe(c);
    try {
      const r = await nube('pedir-firma', { cliente_id: a.cliente_id, empresa: a.entidad, auditoria_id: a.id, ref, tipo: 'entrevista', documento, dias: 15 });
      X.fir[ref] = Object.assign({}, X.fir[ref] || {}, { pend: { en: new Date().toISOString(), por: A.iniciales(), vence: r.vence || '', doc_hash: r.doc_hash || await sha(documento) } });
      if (!(await enCola())) return;
      quieto(cn, () => dibujar(cn));
      const url = r.url || '';
      const texto = `Hola${c.nombre ? ' ' + String(c.nombre).split(' ')[0] : ''}. Le compartimos su entrevista con Auditores & Consultores MONTERROSO para que la revise y la firme desde su celular: ${url}. El enlace vence en 15 días.`;
      const f = A.abrirHoja('Enlace para firmar', `<div class="erp-hoja-cuerpo">${url ? `<div class="aud-po-codigo"><b class="aud-po-url">${esc(url)}</b><small>${esc(c.ref)} · vence el ${esc(fdl(r.vence))}</small></div><p class="m-texto-suave">Mándeselo solo al entrevistado: quien tenga el enlace puede firmar. No se vuelve a mostrar; si se pierde, se pide otro.</p>` : '<p class="m-texto-suave">Demostración: no se genera un enlace real. Toca «Revisar la nube ahora» y la firma llega sola, como si el entrevistado ya hubiera firmado.</p>'}<p class="m-texto-suave">Código de integridad del documento: ${esc(X.fir[ref].pend.doc_hash)}</p></div>`,
        url ? `${bt('WhatsApp', 'data-po-wa', 'Abre WhatsApp con el enlace para que tú lo mandes')}${bt('Copiar', 'data-po-copiar', 'Copia el mensaje con el enlace', 'm-btn-primario')}` : '');
      compartir(f, texto);
    } catch (x) { A.aviso('No se pudo pedir la firma: ' + x.message, 9000); }
  }

  function htmlFirmado(c, f) {
    const a = Z.a, L = f.llego, fi = L.firma || {};
    let doc = {}; try { doc = JSON.parse(L.doc); } catch (x) { doc = {}; }
    const filas = (doc.preguntas || []).map((q, i) => `<tr><td>${i + 1}</td><td>${esc(q.q)}</td><td>${esc(q.r)}</td></tr>`).join('');
    return `<div class="m-doc aud-mt-doc aud-po-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>${esc(String(doc.titulo || 'Entrevista').toUpperCase())}</h1><p>${esc(doc.entidad || a.entidad)} · ${esc(doc.trabajo || '')} ${esc(doc.periodo || '')} · Referencia de P/T: ${esc(c.ref)}</p></div></header>
      <h2>Datos de la entrevista</h2><table><tbody><tr><td class="aud-po-k">Entrevistado</td><td>${esc(fi.nombre)} · ${esc(fi.cargo)}</td></tr><tr><td class="aud-po-k">Fecha y lugar</td><td>${esc(doc.fecha ? fLarga(doc.fecha) : '—')}${doc.lugar ? ' · ' + esc(doc.lugar) : ''}</td></tr><tr><td class="aud-po-k">Entrevistó</td><td>${esc(doc.entrevistador || '—')} · ${esc(doc.firma || '')}</td></tr></tbody></table>
      <h2>Preguntas y respuestas</h2><table><thead><tr><th>No.</th><th>Pregunta</th><th>Respuesta</th></tr></thead><tbody>${filas}</tbody></table>
      ${doc.obs ? `<h2>Observaciones</h2><p>${nl(doc.obs)}</p>` : ''}
      <h2>Firma electrónica del entrevistado</h2><div class="aud-po-dfirma">${imgSegura(fi.imagen) ? `<img src="${imgSegura(fi.imagen)}" alt="Firma del entrevistado">` : '<p>La imagen de la firma no llegó bien.</p>'}<div><p><b>${esc(fi.nombre)}</b></p><p>${esc(fi.cargo)}</p><p>DPI (CUI): ${esc(fi.dpi)}</p><p>Firmó el ${esc(fHora(fi.firmado))} (hora de Guatemala) desde la página web del portal de ONE Control.</p></div></div>
      <p class="aud-po-const">${esc(fi.constancia || CONSTANCIA)}</p>
      <table><tbody><tr><td class="aud-po-k">Código de integridad del documento (SHA-256)</td><td class="aud-po-mono">${esc(L.doc_hash)}</td></tr><tr><td class="aud-po-k">Código de la firma (SHA-256)</td><td class="aud-po-mono">${esc(L.firma_hash)}</td></tr><tr><td class="aud-po-k">Comprobación</td><td>${f.verif ? 'Los dos códigos se volvieron a calcular en la firma y coinciden.' : 'Los códigos no coinciden al volver a calcularlos: revisar antes de usar este documento.'}${f.cambio ? ' La entrevista cambió en AuditOS después de pedir la firma; este PDF lleva lo que se firmó.' : ''}</td></tr><tr><td class="aud-po-k">Equipo</td><td>${esc([fi.ip, fi.zona, String(fi.equipo || '').slice(0, 140)].filter(Boolean).join(' · ') || '—')}</td></tr></tbody></table>
      <p class="aud-mt-pie">Auditores & Consultores MONTERROSO · M ONE Assurance · Firma electrónica simple conforme al Decreto 47-2008</p></div>`;
  }
  async function guardarFirma(ref) {
    const a = Z.a, S = Z.S, X = P(S), f = X.fir[ref], c = (S.cedulas || {})[ref] || { ref, titulo: 'Entrevista' }; if (!f || !f.llego || f.papel) return false;
    const L = f.llego, fi = L.firma || {};
    f.verif = (await sha(L.doc)) === L.doc_hash && (await sha([L.doc_hash, fi.nombre, fi.cargo, fi.dpi, fi.firmado, await sha(fi.imagen || '')].join('|'))) === L.firma_hash;
    f.cambio = !!(f.pend && f.pend.doc_hash && (S.cedulas || {})[ref] && (await sha(documentoDe(c).replace(/"creado":"[^"]*"/, ''))) !== (await sha(String(L.doc).replace(/"creado":"[^"]*"/, ''))));
    if (!a.carpeta && !A.DEMO) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» para guardar las entrevistas firmadas.', 9000); return false; }
    if (!VS() || !VS().aPdf) { A.aviso('Falta el módulo de visitas para armar el PDF.', 8000); return false; }
    const d = new Date(), nombre = `Entrevista firmada ${String(ref).replace(/[^\w.-]+/g, ' ')} ${VS().corto(a)} ${MC[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.pdf`;
    const file = new File([await VS().aPdf(htmlFirmado(c, f))], nombre, { type: 'application/pdf' });
    let papel;
    if (A.DEMO) { A.bajarArchivo(file, nombre); papel = { nombre }; }
    else { const r = await A.subirAud(a.carpeta, a.carpeta.v === 2 ? SUB_CI : 'Originales', nombre, file); if (!r) return false; papel = r; }
    f.papel = Object.assign({}, papel, { en: new Date().toISOString(), por: A.iniciales() });
    f.firma = { nombre: fi.nombre, cargo: fi.cargo, dpi: fi.dpi, firmado: fi.firmado, firma_hash: L.firma_hash, doc_hash: L.doc_hash, img_hash: await sha(fi.imagen || ''), verif: f.verif };
    delete f.llego; delete f.pend;
    if ((S.cedulas || {})[ref]) S.cedulas[ref].firmaEnt = Object.assign({}, f.firma, { papel: f.papel.nombre });
    return true;
  }
  async function guardarFirmas(cn) {
    if (Z.guardandoFir || !ed()) return; const X = P(Z.S), L = Object.keys(X.fir).filter(k => X.fir[k].llego && !X.fir[k].papel); if (!L.length) return;
    Z.guardandoFir = true; let n = 0;
    try { for (const k of L) { try { if (await guardarFirma(k)) n++; } catch (x) { A.aviso('No se pudo guardar el PDF de ' + k + ': ' + (x.message || x), 9000); } } if (n && await enCola()) { A.aviso(`${pl(n, 'entrevista firmada guardada', 'entrevistas firmadas guardadas')} en ${A.DEMO ? 'Descargas (demostración)' : '02.4 Riesgos y control interno'}.`, 8000); if (cn.querySelector('.aud-po')) quieto(cn, () => dibujar(cn)); } }
    finally { Z.guardandoFir = false; }
  }

  async function bajarAhora(cn, b) {
    if (b) b.disabled = true;
    try {
      if (A.DEMO) { const r = await nube('bajar', {}); A.aviso(r.n ? `Llegaron ${pl(r.n, 'cosa nueva', 'cosas nuevas')} del portal.` : 'No hay nada nuevo en la nube.', 6000); }
      else { const r = await nube('bajar', { cliente_id: Z.a.cliente_id, auditoria_id: Z.a.id }); await cargar(Z.a); A.aviso(r.n ? `Llegaron ${pl(r.n, 'cosa nueva', 'cosas nuevas')} del portal.` : 'No hay nada nuevo en la nube.', 6000); if (Z.nube) { Z.nube.ult = r.ultima || { en: new Date().toISOString(), n: r.n }; delete Z.nube.errBajar; } }
      quieto(cn, () => dibujar(cn)); guardarFirmas(cn);
    } catch (x) { A.aviso('No se pudo revisar la nube: ' + x.message, 9000); if (b) b.disabled = false; }
  }

  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-po'); if (!raiz) return;
    raiz.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return; const ds = b.dataset, S = Z.S, X = P(S);
      if (ds.poTab) { Z.tab = ds.poTab; quieto(cn, () => dibujar(cn)); return; }
      if (ds.poFe) { Z.fe = ds.poFe; Z.marc = new Set(); quieto(cn, () => dibujar(cn)); return; }
      if (ds.poVer) { hojaRec(cn, ds.poVer); return; }
      if ('poTraerTodo' in ds) { const L = porTraer(S); A.confirmar('¿Traer todo a la auditoría?', `Se pasan ${pl(L.length, 'envío', 'envíos')} a su lugar. Los arqueos y conteos van a la siguiente visita del calendario; para escoger otra, ábrelos uno por uno con «Revisar».`, 'Traer', () => traerVarios(cn, L.map(r => r.id))); return; }
      if ('poTraerMarc' in ds) { traerVarios(cn, [...Z.marc]); return; }
      if ('poBajar' in ds) { bajarAhora(cn, b); return; }
      if ('poPublicar' in ds) { publicar(cn); return; }
      if ('poRnuevo' in ds) { hojaReq(cn, { id: nid('r'), t: '', aid: '', lim: '', estado: 'abierto', resp: [] }, true); return; }
      if (ds.poRed) { const r = X.req.find(x => x.id === ds.poRed); if (r) hojaReq(cn, r, false); return; }
      if ('poInv' in ds) { hojaInv(cn); return; }
      if ('poAccr' in ds) { Z.acc = null; quieto(cn, () => dibujar(cn)); return; }
      if (ds.poQu) { A.confirmar('¿Quitar el acceso?', 'La persona ya no entra al portal de esta empresa. Para volver a darle acceso se le invita otra vez.', 'Quitar el acceso', async () => { try { await nube('quitar', { cliente_id: Z.a.cliente_id, auditoria_id: Z.a.id, usuario_id: ds.poQu }); Z.acc = null; quieto(cn, () => dibujar(cn)); } catch (x) { A.aviso('No se pudo: ' + x.message, 8000); } }); return; }
      if (ds.poQi) { A.confirmar('¿Cancelar la invitación?', 'El código deja de servir.', 'Cancelar la invitación', async () => { try { await nube('quitar', { cliente_id: Z.a.cliente_id, auditoria_id: Z.a.id, invitacion_id: ds.poQi }); Z.acc = null; quieto(cn, () => dibujar(cn)); } catch (x) { A.aviso('No se pudo: ' + x.message, 8000); } }); return; }
      if (ds.poFpedir) { const ref = ds.poFpedir; if ((X.fir[ref] || {}).pend) A.confirmar('¿Pedir otro enlace?', 'El enlace anterior deja de servir y se genera uno nuevo con lo que hoy dice la entrevista.', 'Pedir otro', () => pedirFirma(cn, ref)); else pedirFirma(cn, ref); return; }
      if (ds.poFanular) { const ref = ds.poFanular; A.confirmar('¿Anular el enlace?', 'El entrevistado ya no podrá firmar con ese enlace.', 'Anular', async () => { try { await nube('anular-firma', { cliente_id: Z.a.cliente_id, auditoria_id: Z.a.id, ref }); const f = X.fir[ref]; const ant = f && f.pend; if (f) delete f.pend; if (!(await enCola())) { if (f) f.pend = ant; return; } quieto(cn, () => dibujar(cn)); } catch (x) { A.aviso('No se pudo: ' + x.message, 8000); } }); return; }
      if (ds.poFpdf) { b.disabled = true; guardarFirmas(cn).finally(() => { b.disabled = false; }); }
    });
    raiz.addEventListener('change', async e => {
      const t = e.target, ds = t.dataset;
      if (ds.poMarc) { if (t.checked) Z.marc.add(ds.poMarc); else Z.marc.delete(ds.poMarc); const bm = raiz.querySelector('[data-po-traer-marc]'); if (bm) bm.disabled = !Z.marc.size; return; }
      if ('poTodas' in ds) { const L = P(Z.S).rec.filter(r => !r.ap && !r.desc); Z.marc = t.checked ? new Set(L.map(r => r.id)) : new Set(); quieto(cn, () => dibujar(cn)); return; }
      if (ds.poForm) { const X = P(Z.S), k = ds.poForm, ant = X.forms[k]; X.forms[k] = t.checked; if (!(await enCola())) { X.forms[k] = ant; t.checked = !!ant; } }
    });
    raiz.addEventListener('input', e => {
      if (e.target.matches('[data-po-q]')) { Z.q = e.target.value; const box = cn.querySelector('[data-po-lista]'); if (!box) return; const X = P(Z.S), L = (Z.fe === 'ap' ? X.rec.filter(r => r.ap) : Z.fe === 'desc' ? X.rec.filter(r => r.desc) : porTraer(Z.S)).slice().sort((x, y) => String(y.en || '').localeCompare(String(x.en || ''))); quieto(cn, () => { box.innerHTML = htmlEnv(L, Z.fe === 'pend' && ed() && L.length > 1); }); }
      if (e.target.matches('[data-po-qr]')) { Z.qr = e.target.value; const q = nrm(Z.qr); cn.querySelectorAll('[data-po-rlista] .aud-in-fila').forEach(r => { r.hidden = !!q && !nrm(r.textContent).includes(q); }); }
    });
  }

  function estado(S) { const X = P(S); return { publicado: !!(X.pub && X.pub.en), porTraer: porTraer(S).length, firmas: Object.values(X.fir).filter(f => f.papel).length }; }
  function iniciar(api) { A = api; }
  const MOD = { iniciar, pintar };
  window.MonterrosoAudVistas = window.MonterrosoAudVistas || {};
  window.MonterrosoAudVistas['aud-portal'] = MOD;
  return { iniciar, pintar, estado, meter, aplicar, armarPub, documentoDe, _Z: Z };
})();
