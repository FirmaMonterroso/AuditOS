window.MonterrosoAudMandato = (() => {
  let A = null;
  const esc = s => A.esc(s);
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const SUB = '00 Pre-encargo y gestion comercial/00.5 Carta de encargo y contrato';
  const CAMPOS = [
    ['proposito', 'Propósito', a => `La auditoría interna de ${a.entidad} da aseguramiento y consejo independientes y objetivos para proteger y agregar valor a la organización. Evalúa la gestión de riesgos, el control interno y el gobierno, y propone mejoras.`],
    ['autoridad', 'Autoridad', () => 'Acceso completo, libre y sin restricciones a registros, bienes, sistemas y personal de todas las áreas, con la debida confidencialidad. Ninguna área puede limitar el alcance del trabajo ni ocultar información.'],
    ['resp', 'Responsabilidades', () => 'Preparar cada año el plan basado en riesgos y presentarlo para su aprobación; ejecutar los trabajos del plan; comunicar los resultados con sus recomendaciones; dar seguimiento a los planes de acción de la gerencia, y cumplir las Normas Globales de Auditoría Interna del IIA.'],
    ['indep', 'Independencia y objetividad', () => 'Los auditores no tienen funciones operativas en las áreas que auditan, no auditan un área en los 12 meses siguientes a haber tenido responsabilidad en ella y declaran por escrito cualquier conflicto de interés.']
  ];
  const corto = a => { const c = A.cliDe(a.cliente_id), s = (c && (c.nombre_simplificado || A.nombreCli(c))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); return (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); };
  const principal = a => { const m = (a.miembros || []).find(x => x.rol === 'principal'); return m ? (m.nombre || m.email) : ''; };
  const base = a => Object.assign({ funcional: 'Comité de auditoría', administrativo: 'Gerencia General', aprueba: 'Junta Directiva', f: A.hoyISO() }, Object.fromEntries(CAMPOS.map(([k, , d]) => [k, d(a)])));

  function htmlDoc(a, M) {
    return `<div class="m-doc aud-mt-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>MANDATO DE AUDITORÍA INTERNA</h1><p>${esc(a.entidad)} · Estatuto de la función de auditoría interna</p></div></header>
      ${CAMPOS.map(([k, t]) => `<h2>${esc(t)}</h2><p>${esc(M[k] || '')}</p>`).join('')}
      <h2>Reporte</h2><p>La auditoría interna reporta en lo funcional a: ${esc(M.funcional || '—')}. En lo administrativo, a: ${esc(M.administrativo || '—')}.</p>
      <h2>Aprobación</h2><p>Aprobado por ${esc(M.aprueba || '—')} el ${esc(fdl(M.f) || '—')}${M.acta ? ', ' + esc(M.acta) : ''}.</p>
      <div style="display:flex;gap:48px;margin:72px 0 24px"><div style="flex:1;border-top:1px solid #333;padding-top:6px;text-align:center">Por ${esc(M.aprueba || 'la entidad')}<br>${esc(a.entidad)}</div><div style="flex:1;border-top:1px solid #333;padding-top:6px;text-align:center">${esc(principal(a) || 'Auditor principal')}<br>Auditores &amp; Consultores MONTERROSO</div></div>
      <p class="aud-mt-pie">Auditores &amp; Consultores MONTERROSO · M ONE Assurance · Normas Globales de Auditoría Interna (IIA, 2024), Dominio II</p></div>`;
  }

  async function pdf(a, M) {
    if (!window.html2canvas) await A.cargarScript('/app/lib/pdf-salida/html2canvas.min.js');
    if (!(window.jspdf && window.jspdf.jsPDF)) await A.cargarScript('/app/lib/pdf-salida/jspdf.umd.min.js');
    const caja = document.createElement('div'); caja.className = 'aud-mt-fuera'; caja.innerHTML = htmlDoc(a, M); document.body.appendChild(caja);
    try {
      await Promise.all([...caja.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
      const cv = await window.html2canvas(caja.firstElementChild, { scale: 2, backgroundColor: '#ffffff', logging: false });
      const doc = new window.jspdf.jsPDF({ unit: 'in', format: 'letter' }), W = 8.5, H = 11, pxH = Math.floor(cv.width * H / W);
      for (let y = 0, i = 0; y < cv.height; y += pxH, i++) { const h = Math.min(pxH, cv.height - y), c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = h; c2.getContext('2d').drawImage(cv, 0, y, cv.width, h, 0, 0, cv.width, h); if (i) doc.addPage('letter'); doc.addImage(c2.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, W, h * W / cv.width); }
      const d = new Date();
      return new File([doc.output('blob')], `Mandato auditoria interna ${corto(a)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.pdf`, { type: 'application/pdf' });
    } finally { caja.remove(); }
  }

  async function subir(a, file, nombre) {
    if (A.DEMO) return { nombre, demo: true };
    if (!a.carpeta) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return null; }
    try { const r = await A.subirAud(a.carpeta, a.carpeta.v === 2 ? SUB : 'Originales', nombre, file); return r || null; } catch (x) { A.aviso('No se pudo subir: ' + (x.message || x), 9000); return null; }
  }

  function abrir(ctx) {
    if (ctx.A) A = ctx.A;
    const { a, S, ed } = ctx, M0 = S.mandato || {}, PR = ctx.propuesta ? Object.fromEntries(Object.entries(ctx.propuesta).filter(([, v]) => String(v || '').trim())) : {}, M = Object.assign(base(a), M0, PR), dis = ed ? '' : 'disabled';
    const campo = (k, t, v, tipo) => tipo === 'area' ? `<label class="erp-campo aud-cn-ancho"><span>${esc(t)}</span><textarea rows="5" data-md="${k}" ${dis}>${esc(v || '')}</textarea></label>` : `<label class="erp-campo"><span>${esc(t)}</span><input ${tipo === 'date' ? 'type="date"' : ''} data-md="${k}" value="${esc(v || '')}" ${dis}></label>`;
    const est = () => { const m = S.mandato || {}; return m.firmado ? `Firmado y subido${m.firmado.nombre ? ': ' + esc(m.firmado.nombre) : ''}${m.firmado.en ? ' · ' + esc(fdl(String(m.firmado.en).slice(0, 10))) : ''}.` : m.pdf ? `PDF guardado el ${esc(fdl(String(m.pdf.en || '').slice(0, 10)))}. Falta subirlo firmado.` : 'Todavía no se ha guardado.'; };
    const f = A.abrirHoja('Mandato de auditoría interna', `<div class="erp-hoja-cuerpo aud-md">
      ${Object.keys(PR).length ? '<p class="erp-rtu-avisos">Vienen puestos los textos de la IA. Revísalos y cámbialos; nada se guarda hasta «Guardar el PDF».</p>' : ''}<p class="m-texto-suave">El mandato dice para qué existe la auditoría interna en ${esc(a.entidad)}, qué puede revisar y a quién le reporta. Se llena aquí, se guarda en PDF, lo firman y se sube firmado; con eso el paso 1.1 queda hecho.</p>
      <ol class="aud-md-pasos"><li>Revisa o cambia los datos.</li><li>«Guardar el PDF» lo deja en la carpeta 00.5.</li><li>Cuando esté firmado, «Subir el firmado».</li></ol>
      <div class="erp-campos-2">${CAMPOS.map(([k, t]) => campo(k, t, M[k], 'area')).join('')}${campo('funcional', 'Reporta en lo funcional a', M.funcional)}${campo('administrativo', 'Reporta en lo administrativo a', M.administrativo)}${campo('aprueba', 'Quién lo aprueba', M.aprueba)}${campo('f', 'Fecha de aprobación', M.f, 'date')}${campo('acta', 'Acta o referencia (opcional)', M.acta)}</div>
      <p class="m-texto-suave" data-md-est>${est()}</p></div>`,
      `${S.mandato && (S.mandato.firmado || S.mandato.pdf) && window.MonterrosoAudLegal ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-md-ver title="Abre el último documento guardado del mandato">Ver lo guardado</button>' : ''}${ed ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-md-pdf title="Arma el mandato en PDF y lo guarda en la carpeta 00.5 de esta auditoría">Guardar el PDF</button><button type="button" class="m-btn m-btn-primario m-btn-sm" data-md-sub title="Sube el mandato ya firmado; el paso 1.1 queda hecho">Subir el firmado</button>' : ''}`);
    const leer = () => { const m = S.mandato = Object.assign({}, S.mandato || {}); f.querySelectorAll('[data-md]').forEach(i => { m[i.dataset.md] = i.value.trim(); }); return m; };
    const fin = async msg => { if (!(await ctx.guardar())) return; const e = f.querySelector('[data-md-est]'); if (e) e.innerHTML = est(); if (msg) A.aviso(msg, 8000); ctx.listo(); };
    const v = f.querySelector('[data-md-ver]'); if (v) v.addEventListener('click', () => { const m = S.mandato || {}, d = m.firmado || m.pdf; if (d && !d.demo) window.MonterrosoAudLegal.verDoc(d); else A.aviso('En la demo no se guardan archivos.'); });
    const bp = f.querySelector('[data-md-pdf]'); if (bp) bp.addEventListener('click', async () => {
      if (bp.disabled) return; bp.disabled = true;
      try { const m = leer(), file = await pdf(a, m); if (A.DEMO) { A.bajarArchivo(file, file.name); m.pdf = { nombre: file.name, demo: true, en: new Date().toISOString() }; await fin('En la demo no se guarda en carpetas: el PDF quedó en Descargas.'); return; } const r = await subir(a, file, file.name); if (!r) return; m.pdf = Object.assign({}, r, { en: new Date().toISOString(), por: A.iniciales() }); await fin('Mandato guardado en 00.5: ' + (r.nombre || file.name)); }
      catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); } finally { if (bp.isConnected) bp.disabled = false; }
    });
    const bs = f.querySelector('[data-md-sub]'); if (bs) bs.addEventListener('click', () => {
      const pedir = window.MonterrosoAudLegal && window.MonterrosoAudLegal.pedirArchivo; if (!pedir) { A.aviso('No se pudo abrir la subida; vuelve a intentar.'); return; }
      pedir(async file => {
        const m = leer(), ext = (String(file.name).match(/\.[a-z0-9]+$/i) || ['.pdf'])[0], d = new Date(), nombre = `Mandato auditoria interna ${corto(a)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)} Firmado${ext}`;
        const r = await subir(a, file, nombre); if (!r) return;
        m.firmado = Object.assign({}, r, { en: new Date().toISOString(), por: A.iniciales() });
        const o = S.ruta.i01 = S.ruta.i01 || {}; o.e = 'hecho'; o.f = A.hoyISO(); o.por = String((A.S.yo && A.S.yo.email) || '').toLowerCase(); o.porN = (A.S.yo && A.S.yo.usuario) || o.por; o.auto = true; delete o.manual;
        await fin(A.DEMO ? 'Mandato firmado registrado (en la demo no se guardan archivos). El paso 1.1 quedó hecho.' : 'Mandato firmado guardado en 00.5. El paso 1.1 quedó hecho.');
      });
    });
  }
  return { iniciar: api => { A = api; }, abrir, _htmlDoc: (a, M) => htmlDoc(a, Object.assign(base(a), M || {})) };
})();
