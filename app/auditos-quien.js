window.MonterrosoAudQuien = (() => {
  let A = null;
  const Z = { env: {}, base: {}, leido: {} };
  const ANTONIO = 'Lic. Antonio Monterroso', ARAUZ = 'Lic. Fidel Arauz';
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc;
  const M = () => window.MonterrosoAuditos;
  const SV = () => window.MonterrosoAudServ;
  const pedir = (op, x) => M().pedir(op, x);
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const yo = () => String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
  const conts = () => (A.S.contadores || []).filter(k => k && k.nombre);
  const contPorId = id => conts().find(k => String(k.id) === String(id)) || null;
  const primer = n => { const w = String(n || '').trim().split(/\s+/).find(x => !/^lic\.?$|^licda\.?$/i.test(x)) || ''; return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); };
  const esAntonio = q => { const n = norm(q && q.nombre); return /antonio/.test(n) && /monterroso/.test(n); };

  function contDe(c, y) {
    if (!c) return null;
    const q = SV() && SV().quienDe ? SV().quienDe(c, String(y)) : (c.contador_id ? { id: String(c.contador_id), nombre: (contPorId(c.contador_id) || {}).nombre || '' } : null);
    if (!q || (!q.id && !q.nombre)) return null;
    if (q.id === 'cliente') return { id: 'cliente', nombre: 'el propio cliente', correo: '' };
    const k = q.id && q.id !== 'otro' ? contPorId(q.id) : null;
    return { id: q.id || 'otro', nombre: (k && k.nombre) || q.nombre || 'otro contador', correo: String((k && k.correo) || '').toLowerCase(), fuera: !!q.fuera };
  }
  function sugerir(c, y) {
    const k = contDe(c, y);
    if (!k) return { caso: 'sindato', k: null, firma: ANTONIO, nota: '' };
    if (k.id === 'cliente') return { caso: 'cliente', k, firma: ANTONIO, nota: `La contabilidad de ${y} la lleva el propio cliente.` };
    if (esAntonio(k)) return { caso: 'propia', k, firma: ARAUZ, nota: `La contabilidad de ${y} la llevó ${k.nombre}: la firma tiene una amenaza de autorrevisión.` };
    return { caso: 'tercero', k, firma: ANTONIO, nota: `Contabilidad de ${y} llevada por ${k.nombre}, tercero que no participa en la auditoría.` };
  }

  function htmlNueva(c, ys, pre) {
    ys = (Array.isArray(ys) ? ys : [ys]).map(String).filter(y => /^\d{4}$/.test(y));
    if (!c || !ys.length) return '';
    const p = (pre && pre.firma) || {}, L = ys.map(y => [y, sugerir(c, y)]), hay = L.some(([, s]) => s.caso === 'propia');
    const linea = ([y, s]) => s.caso === 'sindato' ? `<li><b>${esc(y)}</b>: no hay dato de quién llevó la contabilidad. Firma ${ANTONIO}; si fue otro, ponlo en «Servicios del cliente».</li>`
      : s.caso === 'cliente' ? `<li><b>${esc(y)}</b>: la contabilidad la lleva el propio cliente. Firma ${ANTONIO}.</li>`
      : s.caso === 'tercero' ? `<li><b>${esc(y)}</b>: la llevó <b>${esc(s.k.nombre)}</b>. Firma ${ANTONIO} y la independencia anota que el contador es un tercero.</li>`
      : `<li><b>${esc(y)}</b>: la llevó <b>${esc(s.k.nombre)}</b>. Escoge abajo quién firma.</li>`;
    const op = hay ? `<div class="aud-qa-op" role="radiogroup" aria-label="Quién firma cuando la contabilidad la llevó ${esc(ANTONIO)}">
        <label class="erp-ficha-si"><input type="radio" name="qa-f" value="arauz" ${p.quien !== 'salvaguarda' ? 'checked' : ''}><span><b>${ARAUZ}</b> (recomendado): firma él; la carpeta va dentro de la suya.</span></label>
        <label class="erp-ficha-si"><input type="radio" name="qa-f" value="salvaguarda" ${p.quien === 'salvaguarda' ? 'checked' : ''}><span><b>${ANTONIO}</b> con salvaguarda escrita.</span></label>
        <label class="erp-campo aud-cn-ancho" data-qa-sal ${p.quien === 'salvaguarda' ? '' : 'hidden'}><span>Salvaguarda escrita</span><textarea rows="3" data-qa-salt placeholder="Por ejemplo: la auditoría la hace un equipo distinto del que llevó la contabilidad; el cliente aprueba sus estados financieros; revisión de un socio que no participó.">${esc(p.salvaguarda || '')}</textarea></label></div>` : '';
    return `<div class="aud-qa" data-qa-caja><span class="aud-eti">Quién firma · según quién llevó la contabilidad</span><ul>${L.map(linea).join('')}</ul>${op}</div>`;
  }
  function enlazarNueva(f) {
    f.addEventListener('change', e => {
      const r = e.target.closest('input[name="qa-f"]'); if (!r) return;
      const z = f.querySelector('[data-qa-sal]'); if (z) z.hidden = r.value !== 'salvaguarda';
    });
  }
  function leerNueva(f, c, y) {
    const box = f.querySelector('[data-qa-caja]'); if (!box || !c) return { firma: null };
    const s = sugerir(c, y), k = s.k ? { id: s.k.id, nombre: s.k.nombre } : null;
    if (s.caso !== 'propia') return { firma: { quien: 'antonio', nombre: ANTONIO, contador: k, caso: s.caso, nota: s.nota, en: A.hoyISO() } };
    const v = (f.querySelector('input[name="qa-f"]:checked') || {}).value || 'arauz';
    if (v === 'arauz') return { firma: { quien: 'arauz', nombre: ARAUZ, contador: k, caso: s.caso, nota: s.nota, en: A.hoyISO() }, apoyo: true, auditorExterno: ARAUZ };
    const sal = String((f.querySelector('[data-qa-salt]') || {}).value || '').trim();
    if (!sal) return { error: 'Escribe la salvaguarda con la que firma ' + ANTONIO + '.' };
    return { firma: { quien: 'salvaguarda', nombre: ANTONIO, contador: k, caso: s.caso, nota: s.nota, salvaguarda: sal, en: A.hoyISO() } };
  }
  function contadorEnEquipo(c, y, emails) {
    const k = contDe(c, y); if (!k || !k.correo || esAntonio(k)) return null;
    return emails.map(e => String(e).toLowerCase()).includes(k.correo) ? k : null;
  }

  function oculta(a) {
    if (!a || a.enfoque === 'interna' || !A || M().jefe()) return false;
    const c = A.cliDe(a.cliente_id), k = contDe(c, a.anio);
    return !!(k && k.correo && k.correo === yo());
  }

  function htmlFirma(a) {
    const F = a && a.firma; if (!F) return '';
    return `<p class="m-texto-suave aud-qa-l">Firma: <b>${esc(F.nombre)}</b>${F.quien === 'salvaguarda' ? ' con salvaguarda escrita' : ''}${F.contador ? ` · contabilidad de ${esc(a.anio)} llevada por ${esc(F.contador.nombre)}${F.caso === 'tercero' ? ' (tercero)' : ''}` : ''}.</p>`;
  }
  function htmlIndep(a) {
    const F = a && a.firma; if (!F || !F.nota) return '';
    return `<section class="aud-card aud-qa-ind"><h3>Quién llevó la contabilidad</h3><p>${esc(F.nota)}</p><p class="m-texto-suave">Firma ${esc(F.nombre)}${F.quien === 'salvaguarda' ? '. Salvaguarda: ' + esc(String(F.salvaguarda || '').replace(/[.\s]+$/, '')) : ''}.</p></section>`;
  }

  const claveEnv = a => 'mandar:' + a.id;
  async function cargarEnv(a) {
    if (!a || Z.leido[a.id]) return Z.env[a.id] || {};
    try { const l = (await pedir('leer', { tabla: 'aud_config', cliente_id: a.cliente_id })).data || []; const r = l.find(x => x.clave === claveEnv(a)); Z.env[a.id] = (r && r.valor) || {}; Z.base[a.id] = r ? r.actualizado_en : undefined; }
    catch (x) { Z.env[a.id] = Z.env[a.id] || {}; }
    Z.leido[a.id] = true; return Z.env[a.id];
  }
  const ITEMS = {};
  function boton(a, d) {
    if (!a || a.enfoque === 'interna' || !A) return '';
    const c = A.cliDe(a.cliente_id), k = contDe(c, a.anio);
    if (!k || k.id === 'cliente' || !E().puedeEditar(a)) return '';
    const llave = a.id + '|' + d.k; ITEMS[llave] = Object.assign({ aid: a.id }, d);
    const ya = (Z.env[a.id] || {})[d.k];
    if (!Z.leido[a.id]) cargarEnv(a).then(() => document.querySelectorAll(`[data-qa-m="${CSS.escape(llave)}"]`).forEach(b => { b.outerHTML = boton(a, d); }));
    return ya ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-qa-m="${esc(llave)}" title="Ya se le mandó a ${esc(k.nombre)} el ${esc(String(ya.en || '').slice(0, 10))}. Tocar lo manda otra vez a su Mi día">Mandado a ${esc(primer(k.nombre))} ✓</button>`
      : `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-qa-m="${esc(llave)}" title="Le manda esto a ${esc(k.nombre)}, quien llevó la contabilidad, como tarea en su Mi día. Solo esto: no ve la auditoría">Mandar a ${esc(primer(k.nombre))}</button>`;
  }
  async function mandar(llave, b) {
    const d = ITEMS[llave]; if (!d) return;
    const a = E()._Z.auds.find(x => x.id === d.aid); if (!a) return;
    const c = A.cliDe(a.cliente_id), k = contDe(c, a.anio);
    if (!k || !k.correo) { A.aviso('El contador no tiene correo en Configuración › Contadores: sin correo no se le puede mandar a su Mi día.', 7000); return; }
    if (!A.pendAud) { A.aviso('Esta versión del ERP no puede crear tareas en Mi día.'); return; }
    A.confirmar('¿Mandar al contador?', `Le llega a <b>${esc(k.nombre)}</b> como tarea en su Mi día: <b>${esc(d.titulo)}</b>. Solo ve esto, no la auditoría.`, 'Mandar', async () => {
      b.disabled = true;
      try {
        const r = await A.pendAud({ email: k.correo, cliente_id: a.cliente_id, titulo: `Auditoría ${a.anio} · ${a.entidad}: ${d.titulo}`, detalle: d.detalle || '', fecha_limite: null });
        await cargarEnv(a); const v = Object.assign({}, Z.env[a.id], { [d.k]: { en: new Date().toISOString(), por: A.S.yo.usuario || yo(), pend: r && r.id, a: k.nombre } });
        const g = await pedir('guardar', Object.assign({ tabla: 'aud_config', fila: { cliente_id: a.cliente_id, clave: claveEnv(a), valor: v } }, Z.base[a.id] !== undefined ? { base: Z.base[a.id] } : {}));
        Z.env[a.id] = v; Z.base[a.id] = g && g.data ? g.data.actualizado_en : undefined;
        b.outerHTML = boton(a, d); A.aviso('Listo: le llegó a ' + k.nombre + ' en su Mi día.', 5000);
      } catch (x) { b.disabled = false; A.aviso('No se pudo mandar: ' + (x.message || x), 8000); }
    });
  }

  function iniciar(api) {
    if (A) return; A = api;
    document.addEventListener('click', e => { const b = e.target.closest('[data-qa-m]'); if (b) { e.preventDefault(); e.stopPropagation(); mandar(b.dataset.qaM, b); } }, true);
  }
  (window.MonterrosoAudVistas || (window.MonterrosoAudVistas = {}))._quien = { iniciar };
  return { iniciar, ANTONIO, ARAUZ, contDe, sugerir, htmlNueva, enlazarNueva, leerNueva, contadorEnEquipo, oculta, htmlFirma, htmlIndep, boton, cargarEnv, _Z: Z };
})();
