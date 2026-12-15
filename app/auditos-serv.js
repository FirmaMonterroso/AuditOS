window.MonterrosoAudServ = (() => {
  let A = null;
  const Z = { cfg: null, base: {}, cargando: null, t: 0 };
  const E = () => window.MonterrosoAudEnc, M = () => window.MonterrosoAuditos;
  const esc = s => A ? A.esc(s) : String(s == null ? '' : s);
  const SERV = [['ext', 'Auditoría externa'], ['int', 'Auditoría interna'], ['rec', 'Reconstrucción'], ['conta', 'Contabilidad en el ERP']];
  const CORTO = { ext: 'Externa', int: 'Interna', rec: 'Reconstrucción', conta: 'Contabilidad' };
  const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const LAPIZ = '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>';
  const hoy = () => A.hoyISO();
  const anioHoy = () => Number(hoy().slice(0, 4));

  async function cargar(fresco) {
    if (Z.cfg && !fresco && Date.now() - Z.t < 60000) return Z.cfg;
    if (Z.cargando) return Z.cargando;
    Z.cargando = (async () => {
      try { const l = (await M().pedir('leer', { tabla: 'aud_config', cliente_id: 'serv' })).data || []; const m = {}; l.forEach(r => { const k = String(r.clave || '').replace(/^serv:/, ''); m[k] = r.valor || {}; Z.base[k] = r.actualizado_en; }); Z.cfg = m; Z.t = Date.now(); }
      catch (x) { Z.cfg = Z.cfg || {}; }
      Z.cargando = null; return Z.cfg;
    })();
    return Z.cargando;
  }
  const cfgDe = c => (Z.cfg && Z.cfg[String(c.id)]) || {};
  const contadores = () => (A.S.contadores || []).filter(k => k && k.nombre);
  const nomCont = id => { const k = contadores().find(x => String(x.id) === String(id)); return k ? k.nombre : ''; };
  const corto = n => String(n || '').trim().split(/\s+/).slice(0, 2).join(' ');

  function rangos(c) {
    const l = [];
    if (c.reconstruccion_desde && c.reconstruccion_hasta) l.push({ desde: c.reconstruccion_desde, hasta: c.reconstruccion_hasta, abierta: true });
    ((c.campos_extra_regimen || {})._rec_hechas || []).forEach(x => { if (x && x.desde && x.hasta) l.push({ desde: x.desde, hasta: x.hasta }); });
    return l;
  }
  const txtMes = m => MES[Number(String(m).slice(5, 7)) - 1] + ' ' + String(m).slice(0, 4);
  const aniosDe = (d, h) => { const a = []; for (let y = Number(String(d).slice(0, 4)); y <= Number(String(h).slice(0, 4)); y++) a.push(String(y)); return a; };
  function contaAuto(c) {
    const y1 = anioHoy(), y0 = Math.max(y1 - 8, Number(String(c.fecha_nombramiento_contador || c.created_at || hoy()).slice(0, 4)) || y1), l = [];
    for (let y = y0; y <= y1; y++) { const mes = y === y1 ? hoy().slice(0, 7) : y + '-12'; let solo = true; try { solo = A.soloImpuestos(c, mes); } catch (x) { } if (!solo) l.push(String(y)); }
    return l;
  }
  function quienDef(c, y) {
    const f = String(c.fecha_nombramiento_contador || '').slice(0, 4);
    if (!c.contador_id || (f && Number(y) < Number(f))) return { id: '', nombre: '' };
    return { id: String(c.contador_id), nombre: nomCont(c.contador_id) || 'el contador de la ficha' };
  }
  function datos(c) {
    const auds = ((E() && E()._Z.auds) || []).filter(a => String(a.cliente_id) === String(c.id)), cf = cfgDe(c), mas = cf.mas || {}, quita = cf.quita || {}, quien = cf.quien || {};
    const R = {};
    ['ext', 'int'].forEach(s => {
      const en = auds.filter(a => (a.enfoque === 'interna') === (s === 'int')), m = new Map();
      en.forEach(a => { const y = String(a.anio); const ya = m.get(y); if (!ya || (ya.estado === 'archivada' && a.estado !== 'archivada')) m.set(y, a); });
      (mas[s] || []).forEach(y => { if (!m.has(String(y))) m.set(String(y), null); });
      R[s] = [...m.entries()].sort((x, y) => x[0].localeCompare(y[0])).map(([anio, a]) => ({ anio, a, fuera: !a }));
    });
    const rg = rangos(c), ry = new Set(rg.flatMap(r => aniosDe(r.desde, r.hasta)));
    R.rec = { rangos: rg, anios: [...new Set([...ry, ...(mas.rec || []).map(String)])].filter(y => !(quita.rec || []).includes(y)).sort(), fuera: (mas.rec || []).map(String).filter(y => !ry.has(y)) };
    const ca = contaAuto(c), cy = [...new Set([...ca, ...(mas.conta || []).map(String)])].filter(y => !(quita.conta || []).includes(y)).sort();
    R.conta = cy.map(y => { const q = quien[y], d = quienDef(c, y); return { anio: y, fuera: !ca.includes(y), quien: q ? q : d, propio: !!q }; });
    R.auto = { conta: ca, rec: [...ry] };
    return R;
  }
  const nomQuien = q => !q || (!q.id && !q.nombre) ? 'sin dato' : q.id === 'cliente' ? 'el cliente' : q.id === 'otro' ? (q.nombre || 'otro contador') : (nomCont(q.id) || q.nombre || 'contador');
  const tramos = l => { const n = [...new Set(l.map(Number))].sort((a, b) => a - b), out = []; n.forEach(y => { const t = out[out.length - 1]; if (t && y === t[1] + 1) t[1] = y; else out.push([y, y]); }); return out.map(([a, b]) => a === b ? String(a) : a + '–' + b).join(', '); };

  function chipAud(s, x) {
    if (x.a) return `<button type="button" class="aud-sv-y${x.a.estado === 'archivada' ? ' arch' : ''}" data-sv-aud="${esc(x.a.id)}" title="Abre ${s === 'int' ? 'la auditoría interna' : 'la auditoría externa'} ${esc(x.anio)} en ${s === 'int' ? 'M ONE Assurance' : 'AuditOS'}${x.a.estado === 'archivada' ? ' (archivada: solo ver)' : ''}">${esc(x.anio)}</button>`;
    return `<button type="button" class="aud-sv-y fuera" data-sv-nueva="${s}:${esc(x.anio)}" title="${esc(x.anio)} se hizo fuera del ERP. Toca para crearla en ${s === 'int' ? 'M ONE Assurance' : 'AuditOS'}">${esc(x.anio)}<small>fuera del ERP</small></button>`;
  }
  function html(c, op) {
    op = op || {};
    if (!A || !c || !M() || !M().puede()) return '';
    if (!Z.cfg) { cargar().then(() => llenar()); return `<div class="aud-sv" data-sv-cli="${esc(c.id)}" data-sv-op="${esc(JSON.stringify(op))}"><p class="m-texto-suave">Cargando sus servicios…</p></div>`; }
    const R = datos(c), jefe = false && !op.soloVer, nada = '<span class="aud-sv-nada">Ninguna</span>';
    const fila = (s, cuerpo) => `<div class="aud-sv-f"><span class="aud-sv-n">${esc((SERV.find(x => x[0] === s) || [])[1])}</span><span class="aud-sv-a">${cuerpo}</span></div>`;
    const rec = R.rec.rangos.map(r => `<button type="button" class="aud-sv-y" data-rec-ir="${esc(c.id)}" title="Abre su reconstrucción${r.abierta ? ' abierta' : ' terminada'}">${esc(txtMes(r.desde))} a ${esc(txtMes(r.hasta))}${r.abierta ? '' : '<small>terminada</small>'}</button>`).concat(R.rec.fuera.map(y => `<span class="aud-sv-y fuera" title="Reconstrucción de ${esc(y)} hecha fuera del ERP">${esc(y)}<small>fuera del ERP</small></span>`)).join('');
    const conta = R.conta.map(x => x.fuera ? `<span class="aud-sv-y fuera" title="Contabilidad de ${esc(x.anio)} fuera del ERP · la llevó ${esc(nomQuien(x.quien))}">${esc(x.anio)}<small>${esc(corto(nomQuien(x.quien)))} · fuera del ERP</small></span>` : `<button type="button" class="aud-sv-y" data-sv-conta="${esc(x.anio)}" title="Abre la contabilidad ${esc(x.anio)} de este cliente · la llevó ${esc(nomQuien(x.quien))}">${esc(x.anio)}<small>${esc(corto(nomQuien(x.quien)))}</small></button>`).join('');
    return `<section class="aud-sv${op.panel ? ' aud-card aud-sv-panel' : ''}" data-sv-cli="${esc(c.id)}" data-sv-op="${esc(JSON.stringify(op))}" aria-label="Servicios del cliente">
      <div class="aud-sv-cab"><span class="aud-eti">Servicios del cliente</span>${jefe ? `<button type="button" class="m-icono-btn aud-sv-lapiz" data-sv-lapiz="${esc(c.id)}" title="Corregir los servicios: años hechos fuera del ERP y quién llevó la contabilidad cada año" aria-label="Corregir los servicios del cliente">${ico(LAPIZ)}</button>` : ''}</div>
      <div class="aud-sv-l">${fila('ext', R.ext.map(x => chipAud('ext', x)).join('') || nada)}${fila('int', R.int.map(x => chipAud('int', x)).join('') || nada)}${fila('rec', rec || nada)}${fila('conta', conta || nada)}</div></section>`;
  }
  function chips(c) {
    if (!A || !c || !Z.cfg) return '';
    const R = datos(c), l = [];
    if (R.ext.length) l.push(['Externa', tramos(R.ext.map(x => x.anio))]);
    if (R.int.length) l.push(['Interna', tramos(R.int.map(x => x.anio))]);
    if (R.rec.anios.length) l.push(['Reconstrucción', tramos(R.rec.anios)]);
    if (R.conta.length) l.push(['Contabilidad', tramos(R.conta.map(x => x.anio))]);
    return l.length ? `<span class="aud-sv-chips">${l.map(([t, y]) => `<span class="aud-chip" title="${esc(t)}: ${esc(y)}">${esc(t)} ${esc(y)}</span>`).join('')}</span>` : '';
  }
  function llenar(raiz) {
    (raiz || document).querySelectorAll('[data-sv-cli]').forEach(el => {
      const c = A.cliDe(el.dataset.svCli); if (!c) return; let op = {}; try { op = JSON.parse(el.dataset.svOp || '{}'); } catch (x) { }
      const t = document.createElement('div'); t.innerHTML = html(c, op); const n = t.firstElementChild; if (n && el.outerHTML !== n.outerHTML) el.replaceWith(n);
    });
  }

  function hoja(c) {
    if (!false) { A.aviso('Solo Administración y Desarrollador corrigen los servicios.'); return; }
    const R = datos(c), cf = cfgDe(c), y1 = anioHoy(), mas = cf.mas || {};
    const todos = s => { const base = s === 'conta' ? R.conta.map(x => x.anio).concat(R.auto.conta) : s === 'rec' ? R.rec.anios.concat(R.auto.rec) : R[s].map(x => x.anio); const l = new Set(base.concat((mas[s] || []).map(String))); for (let y = y1 - 6; y <= y1 + 1; y++) l.add(String(y)); return [...l].sort(); };
    const enERP = (s, y) => s === 'ext' || s === 'int' ? R[s].some(x => x.anio === y && x.a) : false;
    const marcado = (s, y) => s === 'conta' ? R.conta.some(x => x.anio === y) : s === 'rec' ? R.rec.anios.includes(y) : R[s].some(x => x.anio === y);
    const auto = (s, y) => s === 'conta' ? R.auto.conta.includes(y) : s === 'rec' ? R.auto.rec.includes(y) : enERP(s, y);
    const ks = contadores();
    const sel = y => { const x = R.conta.find(z => z.anio === y), q = x ? x.quien : quienDef(c, y), v = q.id === 'cliente' || q.id === 'otro' ? q.id : q.id || ''; return `<div class="aud-sv-q" data-sv-qy="${y}" ${marcado('conta', y) ? '' : 'hidden'}><span>${y}</span><select data-sv-q="${y}" aria-label="Quién llevó la contabilidad ${y}"><option value="">Sin dato</option>${ks.map(k => `<option value="${esc(k.id)}" ${String(v) === String(k.id) ? 'selected' : ''}>${esc(k.nombre)}</option>`).join('')}${v && v !== 'cliente' && v !== 'otro' && !ks.some(k => String(k.id) === String(v)) ? `<option value="${esc(v)}" selected>${esc(nomQuien(q))}</option>` : ''}<option value="cliente" ${v === 'cliente' ? 'selected' : ''}>El cliente (su propio contador)</option><option value="otro" ${v === 'otro' ? 'selected' : ''}>Otro contador</option></select><input type="text" data-sv-qn="${y}" placeholder="Nombre del contador" value="${esc(v === 'otro' ? q.nombre || '' : '')}" ${v === 'otro' ? '' : 'hidden'} aria-label="Nombre del otro contador ${y}"></div>`; };
    const sec = (s, t, nota) => `<div class="aud-ap-sec"><h4>${esc(t)}</h4>${nota ? `<p class="m-texto-suave">${nota}</p>` : ''}<div class="aud-sv-ck">${todos(s).map(y => { const ae = enERP(s, y); return `<label class="erp-ficha-si${ae ? ' aud-sv-fijo' : ''}" title="${ae ? 'Está en el ERP: se quita archivándola en Mis auditorías' : auto(s, y) ? 'Sale del ERP; desmárcalo si no aplica' : 'Márcalo si se hizo fuera del ERP'}"><input type="checkbox" data-sv-ck="${s}:${y}" ${marcado(s, y) ? 'checked' : ''} ${ae ? 'disabled' : ''}><span>${y}${ae ? ' · en el ERP' : auto(s, y) ? ' · del ERP' : ''}</span></label>`; }).join('')}</div>${s === 'conta' ? `<div class="aud-sv-qs"><p class="m-texto-suave">Quién llevó la contabilidad cada año. Sale del Contador responsable de la ficha y su fecha de nombramiento; con eso se decide quién audita.</p>${todos('conta').map(sel).join('')}</div>` : ''}<div class="aud-sv-otro"><label class="erp-campo"><span>Otro año</span><input type="text" inputmode="numeric" maxlength="4" data-sv-otro="${s}" placeholder="Ej. ${y1 - 8}"></label><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-sv-otro-add="${s}" title="Agrega ese año a ${esc(t.toLowerCase())}">Agregar</button></div></div>`;
    const f = A.abrirHoja('Servicios de ' + A.nombreCli(c), `<div class="erp-hoja-cuerpo aud-ap aud-sv-hoja">
      <p class="m-texto-suave">Lo que ya está en el ERP sale solo. Marca los años que se hicieron fuera del ERP y corrige quién llevó la contabilidad.</p>
      ${sec('ext', 'Auditoría externa', 'Las que ya están en el ERP no se desmarcan aquí: se archivan en Mis auditorías.')}${sec('int', 'Auditoría interna')}${sec('rec', 'Reconstrucción', 'Los meses de la reconstrucción del ERP se cambian en la ficha del cliente.')}${sec('conta', 'Contabilidad en el ERP')}</div>`,
      '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-sv-guardar title="Guarda los servicios de este cliente">Guardar</button>');
    f.addEventListener('change', e => {
      const k = e.target.dataset.svCk; if (k && k.startsWith('conta:')) { const y = k.slice(6), q = f.querySelector(`[data-sv-qy="${y}"]`); if (q) q.hidden = !e.target.checked; }
      const q = e.target.dataset.svQ; if (q) { const n = f.querySelector(`[data-sv-qn="${q}"]`); n.hidden = e.target.value !== 'otro'; if (!n.hidden) n.focus({ preventScroll: true }); }
    });
    f.addEventListener('click', e => {
      const b = e.target.closest('[data-sv-otro-add]'); if (!b) return; const s = b.dataset.svOtroAdd, inp = f.querySelector(`[data-sv-otro="${s}"]`), y = String(inp.value || '').trim();
      if (!/^\d{4}$/.test(y) || +y < 1990 || +y > y1 + 1) { A.aviso('Escribe un año de cuatro cifras.'); return; }
      let ck = f.querySelector(`[data-sv-ck="${s}:${y}"]`);
      if (!ck) { const caja = b.closest('.aud-ap-sec').querySelector('.aud-sv-ck'); caja.insertAdjacentHTML('afterbegin', `<label class="erp-ficha-si" title="Márcalo si se hizo fuera del ERP"><input type="checkbox" data-sv-ck="${s}:${y}"><span>${y}</span></label>`); ck = f.querySelector(`[data-sv-ck="${s}:${y}"]`); if (s === 'conta') { const qs = f.querySelector('.aud-sv-qs'); qs.insertAdjacentHTML('beforeend', sel(y)); } }
      if (!ck.checked && !ck.disabled) { ck.checked = true; ck.dispatchEvent(new Event('change', { bubbles: true })); }
      inp.value = '';
    });
    f.querySelector('[data-sv-guardar]').addEventListener('click', async ev => {
      const b = ev.currentTarget; if (b.disabled) return;
      const v = { mas: {}, quita: {}, quien: {}, en: hoy(), por: A.iniciales() };
      f.querySelectorAll('[data-sv-ck]').forEach(i => { if (i.disabled) return; const [s, y] = i.dataset.svCk.split(':'), au = auto(s, y); if (i.checked && !au) (v.mas[s] = v.mas[s] || []).push(y); if (!i.checked && au && (s === 'conta' || s === 'rec')) (v.quita[s] = v.quita[s] || []).push(y); });
      f.querySelectorAll('[data-sv-q]').forEach(s => { const y = s.dataset.svQ; if (s.closest('[data-sv-qy]').hidden) return; const d = quienDef(c, y), val = s.value, nom = val === 'otro' ? f.querySelector(`[data-sv-qn="${y}"]`).value.trim() : val && val !== 'cliente' ? nomCont(val) : ''; if (val === 'otro' && !nom) return; if (String(val) === String(d.id || '') && val !== 'otro') return; v.quien[y] = { id: val, nombre: nom }; });
      if (Object.values(v.quien).some(q => q.id === 'otro' && !q.nombre)) { A.aviso('Escribe el nombre del otro contador.'); return; }
      b.disabled = true; b.textContent = 'Guardando…';
      try {
        const r = await M().pedir('guardar', Object.assign({ tabla: 'aud_config', fila: { cliente_id: 'serv', clave: 'serv:' + c.id, valor: v } }, Z.base[String(c.id)] !== undefined ? { base: Z.base[String(c.id)] } : {}));
        Z.cfg[String(c.id)] = v; Z.base[String(c.id)] = r.data.actualizado_en;
        f.remove(); A.aviso('Servicios guardados.'); llenar();
      } catch (x) { b.disabled = false; b.textContent = 'Guardar'; A.aviso('No se pudo guardar: ' + (x.message || x), 8000); if (x.codigo === 409) cargar(true).then(() => llenar()); }
    });
    return f;
  }

  function alClic(e) {
    if (!A) return; const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    const raiz = t.closest('[data-sv-cli]'); if (!raiz) return; const c = A.cliDe(raiz.dataset.svCli); if (!c) return;
    const fondo = raiz.closest('.erp-hoja-fondo');
    let b;
    if ((b = t.closest('[data-sv-lapiz]'))) { hoja(c); return; }
    if ((b = t.closest('[data-sv-aud]'))) { const id = b.dataset.svAud, a = E()._Z.auds.find(x => x.id === id); if (!a) return; if (fondo) fondo.remove(); E().ponerActiva(id).then(() => E().irMod(a)); return; }
    if ((b = t.closest('[data-sv-nueva]'))) {
      const [s, y] = b.dataset.svNueva.split(':'), int = s === 'int';
      if (!false) { A.aviso(`${y} se hizo fuera del ERP.`); return; }
      A.confirmar(`¿Crear la ${int ? 'auditoría interna' : 'auditoría externa'} ${y}?`, `${esc(A.nombreCli(c))} tiene ${int ? 'auditoría interna' : 'auditoría externa'} ${esc(y)} hecha fuera del ERP. Se abre la ventana para crearla en ${int ? 'M ONE Assurance' : 'AuditOS'} con su carpeta.`, 'Crear', () => { if (fondo) fondo.remove(); E().hojaNueva({ cliente_id: c.id, anio: y, enfoque: int ? 'interna' : 'externa', historica: Number(y) < anioHoy() - 1 }); });
      return;
    }
    if ((b = t.closest('[data-sv-conta]'))) { const y = b.dataset.svConta, mes = Number(y) === anioHoy() ? hoy().slice(0, 7) : y + '-12'; if (fondo) fondo.remove(); A.irConta(c, mes); }
  }

  function iniciar(api) { A = api; if (!Z.ini) { Z.ini = true; document.addEventListener('click', alClic); } cargar().then(() => llenar()).catch(() => {}); }
  (window.MonterrosoAudVistas || (window.MonterrosoAudVistas = {}))._serv = { iniciar };
  function quienDe(c, y) { const q = (cfgDe(c).quien || {})[String(y)]; if (q) return q; const d = quienDef(c, y); return d.id || d.nombre ? d : null; }
  return { iniciar, cargar, html, chips, llenar, hoja, datos, quienDe, _Z: Z };
})();
