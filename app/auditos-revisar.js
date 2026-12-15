(() => {
  let A = null; const Z = { n: 0, en: null, id: null, sucio: false, nuevo: false };
  const M = () => window.MonterrosoAuditos, E = () => window.MonterrosoAudEnc, J = () => window.MonterrosoJunta, esc = t => A.esc(String(t == null ? '' : t));
  const PARTE = { encargo: 'Encargo', ruta: 'Ruta', docs: 'Requerimientos', reqs: 'Requerimientos', balanza: 'Balanza', mat: 'Materialidad', ci: 'Control interno', cedulas: 'Papeles y cédulas', secciones: 'Programa', proc: 'Programa', hitos: 'Plazos', asig: 'Equipo y áreas', equipo: 'Equipo y áreas', cent: 'Centralizadora y sumarias', ana: 'Analíticas', partidas: 'Ajustes y reclasificaciones', difs: 'Diferencias', omis: 'Diferencias', fiscal: 'ISR', iva: 'IVA', ivaLib: 'IVA', teso: 'Tesorería', tesp: 'Tesorería', conf: 'Confirmaciones', cump: 'Leyes', flujo: 'Flujo de efectivo', ecp: 'Patrimonio', finRaz: 'Analítica final', finPost: 'Hechos posteriores', cal: 'Verificador', calRev: 'Revisiones', inf: 'Estados y notas', op: 'Dictamen', hallazgos: 'Hallazgos', hall: 'Carta a la gerencia', hallSug: 'Hallazgos sugeridos', disc: 'Discusión', entrega: 'Entrega', cierre: 'Cierre', memo: 'Memorando', mandato: 'Mandato', redaccion: 'Redacción', libros: 'Mayor y diario', inv: 'Inventario', antig: 'Antigüedad de saldos', aux: 'Auxiliares', perm: 'Archivo permanente', int: 'Auditoría interna', corr: 'Correspondencia', pend: 'Pendientes' };
  const parte = k => PARTE[k] || J().bonito(k);
  const hora = t => { const d = new Date(t); if (!t || isNaN(d)) return ''; const p = n => String(n).padStart(2, '0'); return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`; };
  const fecha = v => /^\d{4}-\d{2}-\d{2}T/.test(v) ? hora(v) : /^\d{4}-\d{2}-\d{2}$/.test(v) ? v.slice(8) + '/' + v.slice(5, 7) + '/' + v.slice(0, 4) : v;
  function valor(x) {
    if (!x || !('v' in x) || x.v === '' || x.v === null) return '<p class="aud-rv-nada">Vacío o quitado</p>'; const v = x.v;
    if (typeof v === 'boolean') return `<p>${v ? 'Sí' : 'No'}</p>`; if (typeof v !== 'object') return `<p>${esc(fecha(String(v)))}</p>`;
    const L = []; const anda = (y, r) => { if (L.length > 60) return; if (y == null || y === '') return; if (typeof y !== 'object') { L.push([r.join(' › '), y === true ? 'Sí' : y === false ? 'No' : fecha(String(y))]); return; } Object.keys(y).forEach(k => { if (k !== 'id' || typeof y[k] === 'object') anda(y[k], r.concat(Array.isArray(y) ? 'Renglón ' + (+k + 1) : J().bonito(k))); }); };
    anda(v, []); if (!L.length) return '<p class="aud-rv-nada">Vacío o quitado</p>';
    return `<dl>${L.slice(0, 12).map(([k, t]) => `<div><dt>${esc(k)}</dt><dd>${esc(t.length > 220 ? t.slice(0, 219) + '…' : t)}</dd></div>`).join('')}</dl>${L.length > 12 ? `<p class="aud-rv-nada">y ${L.length > 60 ? 'más de 48' : L.length - 12} datos más</p>` : ''}`;
  }
  const tarjeta = (x, varias) => `<article class="aud-rv-x" data-rv="${esc(x.id)}"><header>${varias ? `<label class="aud-rv-m"><input type="checkbox" data-rv-m="${esc(x.id)}" aria-label="Marcar ${esc(parte(x.parte))}"></label>` : ''}<div><b>${esc(parte(x.parte))}</b>${x.donde ? `<span>${esc(x.donde)}</span>` : ''}${x.motivo ? `<small>${esc(x.motivo)}</small>` : ''}</div></header>
    <div class="aud-rv-dos"><section><span class="aud-eti">Lo que está ahora${x.queda_de ? ' · ' + esc(x.queda_de) : ''}</span>${valor(x.queda)}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-rv-si="queda" title="Deja lo que está; la otra versión queda en la historia">Dejar esta</button></section>
    <section><span class="aud-eti">La otra versión${x.otra_de ? ' · ' + esc(x.otra_de) : ''} · ${esc(hora(x.en))}</span>${valor(x.otra)}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-rv-si="otra" title="Pone esta versión; la que está queda en la historia">Poner esta</button></section></div></article>`;
  async function abrir(a) {
    a = a || E().activa(); if (!a) return; let L;
    try { L = (await M().pedir('web', { accion: 'revisar', auditoria_id: a.id })).lista || []; } catch (x) { A.aviso('No se pudo abrir lo que falta revisar: ' + x.message, 8000); return; }
    if (!L.length) { Z.n = 0; franja(); A.aviso('No hay nada por revisar.'); return; }
    const f = A.abrirHoja('Cambios por revisar', `<div class="erp-hoja-cuerpo aud-rv"><p class="m-texto-suave">Dos personas cambiaron lo mismo a la vez. Escoge cuál queda; la otra se guarda en la historia.</p><div data-rv-cab></div><div data-rv-l></div></div>`, '');
    let q = ''; const cab = f.querySelector('[data-rv-cab]'), caja = f.querySelector('[data-rv-l]');
    const ve = () => { const n = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); return !q ? L : L.filter(x => n(parte(x.parte) + ' ' + x.donde + ' ' + x.queda_de + ' ' + x.otra_de).includes(n(q))); };
    const lista = () => { caja.innerHTML = ve().map(x => tarjeta(x, L.length > 1)).join('') || '<p class="m-texto-suave">Nada con ese texto.</p>'; barra(); };
    const marc = () => [...caja.querySelectorAll('[data-rv-m]:checked')].map(x => x.dataset.rvM);
    const barra = () => { const n = marc().length, b = cab.querySelector('[data-rv-bar]'); if (!b) return; b.querySelector('[data-rv-n]').textContent = n ? n + (n === 1 ? ' marcado' : ' marcados') : ve().length + ' por revisar'; b.querySelectorAll('[data-rv-v]').forEach(x => { x.disabled = !n; }); const t = b.querySelector('[data-rv-t]'); t.checked = n > 0 && n === caja.querySelectorAll('[data-rv-m]').length; };
    const cabeza = () => { cab.innerHTML = (L.length > 12 ? '<label class="erp-buscar-local"><span class="sr-only">Buscar</span><input type="search" data-rv-q placeholder="Hoja, dato o persona"></label>' : '') + (L.length > 1 ? '<div class="aud-rv-bar" data-rv-bar><label><input type="checkbox" data-rv-t> Marcar todos</label><span data-rv-n></span><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-rv-v="queda">Dejar lo que está</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-rv-v="otra">Poner la otra versión</button></div>' : ''); const i = cab.querySelector('[data-rv-q]'); if (i) { i.value = q; i.addEventListener('input', () => { q = i.value; lista(); }); } };
    async function va(ids, escogio) {
      f.querySelectorAll('button[data-rv-si], button[data-rv-v]').forEach(b => { b.disabled = true; }); let bien = 0, mal = '';
      for (const id of ids) { try { await M().pedir('web', { accion: 'resolver', auditoria_id: a.id, id, escogio }); L = L.filter(x => x.id !== id); bien++; } catch (x) { mal = x.message; if (x.codigo === 409 && /ya se revisó/.test(x.message)) L = L.filter(y => y.id !== id); } }
      if (L.length && bien) { try { L = (await M().pedir('web', { accion: 'revisar', auditoria_id: a.id })).lista || []; } catch (x) { void x; } }
      Z.n = L.length; if (E()._Z) E()._Z.estado = null; if (mal) A.aviso(mal, 9000); else A.aviso(escogio === 'otra' ? (bien === 1 ? 'Listo: quedó la otra versión.' : `Listo: ${bien} cambiados por la otra versión.`) : (bien === 1 ? 'Listo: se quedó como está.' : `Listo: ${bien} se quedaron como están.`));
      if (!L.length) { f.remove(); repinta(true); return; } cabeza(); lista(); f.dataset.cambio = '1';
    }
    f.addEventListener('click', ev => { const b = ev.target.closest('[data-rv-si]'), v = ev.target.closest('[data-rv-v]'); if (b) va([b.closest('[data-rv]').dataset.rv], b.dataset.rvSi); else if (v) va(marc(), v.dataset.rvV); });
    f.addEventListener('change', ev => { if (ev.target.matches('[data-rv-t]')) { caja.querySelectorAll('[data-rv-m]').forEach(x => { x.checked = ev.target.checked; }); barra(); } else if (ev.target.matches('[data-rv-m]')) barra(); });
    const ob = new MutationObserver(() => { if (!f.isConnected) { ob.disconnect(); if (f.dataset.cambio && L.length) repinta(true); } }); ob.observe(document.body, { childList: true });
    cabeza(); lista();
  }
  const htmlFranja = () => !Z.n && !Z.nuevo ? '' : `<div class="aud-rv-av" role="status"><span>${Z.n ? `${Z.n === 1 ? 'Hay 1 cambio' : 'Hay ' + Z.n + ' cambios'} por revisar: dos personas tocaron lo mismo.` : 'Otra persona cambió esta auditoría.'}</span><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-rv-${Z.n ? 'abre' : 've'}>${Z.n ? 'Revisar' : 'Ver lo nuevo'}</button></div>`;
  function franja() { document.querySelectorAll('[data-rv-lugar]').forEach(x => { x.innerHTML = htmlFranja(); }); }
  const enAud = () => /^aud-/.test(String(A.S.vista || ''));
  const quieta = () => !Z.sucio && !document.querySelector('.erp-hoja-fondo:not(.en-plano)') && !(document.activeElement && (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable));
  function repinta(ya) {
    if (!enAud()) return; if (E()._Z) E()._Z.estado = null;
    if (!ya && !quieta()) { Z.nuevo = true; franja(); return; }
    Z.nuevo = false; Z.sucio = false; A.ir(A.S.vista, { quieto: true, sinHistorial: true });
  }
  async function mira() {
    if (document.hidden || !A || !enAud() || !E() || A.DEMO) return; const a = E().activa && E().activa(); if (!a) return;
    let r; try { r = await M().pedir('web', { accion: 'novedad', auditoria_id: a.id }); } catch (x) { return; }
    const nuevo = r.web_en && (Z.id === a.id ? r.web_en !== Z.en : r.web_en > String(M().vistoEn(a) || r.web_en)); if (Z.id !== a.id) { Z.nuevo = false; Z.sucio = false; } Z.id = a.id; Z.en = r.web_en || null;
    if ((r.revisar || 0) !== Z.n) { Z.n = r.revisar || 0; franja(); } if (nuevo) repinta();
  }
  function iniciar(api) {
    A = api; if (Z.ya) return; Z.ya = true;
    const enc = api.encabezado; api.encabezado = (k, ...r) => enc(k, ...r) + (/AuditOS|Assurance/.test(String(k)) ? `<div data-rv-lugar>${htmlFranja()}</div>` : '');
    document.addEventListener('click', ev => { if (ev.target.closest && ev.target.closest('[data-rv-abre]')) abrir(); else if (ev.target.closest && ev.target.closest('[data-rv-ve]')) repinta(true); });
    document.addEventListener('input', ev => { if (ev.isTrusted !== false && enAud() && ev.target.closest && ev.target.closest('#contenido') && ev.target.type !== 'search') Z.sucio = true; });
    window.addEventListener('auditos-guardado', () => { Z.sucio = false; });
    window.addEventListener('auditos-otras', () => setTimeout(() => repinta(), 50));
    window.addEventListener('auditos-mira', mira); window.addEventListener('focus', mira); window.addEventListener('hashchange', () => { Z.sucio = false; }); setInterval(mira, 20000); setTimeout(mira, 1500);
  }
  window.MonterrosoAudRevisar = { iniciar, abrir, mira, _Z: Z };
})();
