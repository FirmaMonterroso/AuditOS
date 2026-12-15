window.MonterrosoAudAntes = (() => {
  let A = null;
  const Z = { filas: [], cn: null };
  const esc = s => A.esc(s);
  const M = () => window.MonterrosoAuditos;
  const E = () => window.MonterrosoAudEnc;
  const pedir = (op, x) => M().pedir(op, x);
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const MES = 'Ene|Feb|Mar|Abr|May|Jun|Jul|Ago|Sep|Set|Oct|Nov|Dic';
  const OPINION = [['limpia', 'Limpia (sin salvedades)'], ['salvedades', 'Con salvedades'], ['adversa', 'Adversa'], ['abstencion', 'Abstención'], ['', 'Sin leer']];
  const base = f => String(f.r).split('/').pop();

  function anioDe(f) {
    const n = base(f), r = f.r;
    let m = /EFANDI[_-]?\d+[_-](20\d\d)/i.exec(n); if (m) return { y: +m[1], fuerte: true };
    if (/informe/i.test(n) && (m = /Audit(\d\d)/i.exec(n))) return { y: 2000 + (+m[1]) - 1, fuerte: true };
    if (/informe/i.test(n) && (m = /\b\d{1,2}-(20\d\d)\b/.exec(n))) return { y: +m[1] - 1, fuerte: true };
    if ((m = new RegExp('Audit(\\d\\d)\\s+(?:' + MES + ')\\d\\d', 'i').exec(n))) return { y: 2000 + (+m[1]), fuerte: /propuesta|contrato|carta|requer/i.test(n) };
    if (/\brtu\b|dpi|pago|whatsapp|comprobante|imagen/i.test(n)) return null;
    if ((m = /(?:^|[^\d])(20[12]\d)(?:[^\d]|$)/.exec(n))) return { y: +m[1], fuerte: /eeff|estado|balance|informe|notas|cierre/i.test(n) };
    if ((m = new RegExp('[A-Za-zÁÉÍÓÚÑáéíóúñ]{3,}?(?<!' + MES.split('|').join(')(?<!') + ')(?<!Audit)(2\\d)(?=[\\s._-]|$)').exec(n))) return { y: 2000 + (+m[1]), fuerte: /eeff|informe|notas|plantilla|cierre|comparativo/i.test(n) };
    if ((m = /(?:^|\/)[^/]*?(2\d)(?:\/|$)/.exec(r.split('/').slice(0, -1).join('/') + '/')) && /audit|informe|final/i.test(r)) return { y: 2000 + (+m[1]), fuerte: false };
    return null;
  }
  const anioCarpeta = c => { const m = /(20\d\d)\s*$/.exec(c.nombre) || /(\d\d)\s*$/.exec(c.nombre); return m ? (m[1].length === 4 ? +m[1] : 2000 + (+m[1])) : null; };
  const nombreCarpeta = c => String(c.nombre).replace(/^\d+\s+/, '').replace(/^auditor[ií]a\s+/i, '').replace(/\s*(20)?\d\d\s*$/, '').split(/\s+/).map(w => w.replace(/(?<=[A-Za-z]{3})(SA|sa)$/, '')).join(' ').replace(/HG$/, ' HG').trim();
  const fichas = s => norm(s).split(/[^a-z]+/).map(w => w.replace(/(?<=[a-z]{3})sa$/, '')).filter(w => w.length >= 4 && !/^(auditoria|final|informe|audit|original|copia|plantilla|comparativos|notas|anual)$/.test(w));
  function clienteDe(nombre, nit) {
    const cl = (A.S.clientes || []);
    if (nit) { const c = cl.find(x => A.limpiaNit(x.nit) === A.limpiaNit(nit)); if (c) return c; }
    const t = norm(nombre).split(/[^a-z0-9]+/).filter(w => w.length >= 3 && !/^(auditoria|final|sa)$/.test(w)); if (!t.length) return null;
    return cl.find(x => { const s = norm(A.textoCli(x)); return t.every(w => s.includes(w)); }) || null;
  }
  function proponer(c, auds, todas) {
    const mias = new Set(fichas(nombreCarpeta(c))), ajenas = new Set((todas || []).filter(o => o !== c).flatMap(o => fichas(nombreCarpeta(o))).filter(w => !mias.has(w)));
    const deOtro = f => { const t = fichas(base(f)); return t.some(w => ajenas.has(w)) && !t.some(w => mias.has(w)); };
    const otroAnio = f => /(^|\/)Año \d{4}(\/|$)/.test(f.r);
    const files = c.archivos || [], tag = files.map(f => Object.assign({ f }, anioDe(f) || {})), b = anioCarpeta(c);
    const ys = new Set(tag.filter(x => x.fuerte && x.y).map(x => x.y)); if (b) ys.add(b);
    const nits = files.map(f => (/EFANDI[_-]?(\d{6,})/i.exec(base(f)) || [])[1]).filter(Boolean);
    const nom = nombreCarpeta(c), cli = clienteDe(nom, nits[0]);
    const ruta = f => [c.anio, c.carpeta, c.rel, f.r].filter(Boolean).join('/');
    return [...ys].sort().map(y => {
      const mios = tag.filter(x => x.y === y), sinAnio = tag.filter(x => !x.y);
      const inf = mios.filter(x => /informe/i.test(base(x.f)) && /\.docx$/i.test(base(x.f)) && !deOtro(x.f)).map(x => x.f).sort((p, q) => (/final/i.test(q.r) - /final/i.test(p.r)) || String(q.m).localeCompare(String(p.m)))[0] || null;
      const est = mios.filter(x => /EFANDI|EEFF|estados? financ|balance general/i.test(base(x.f)) && /\.(pdf|xlsx?)$/i.test(base(x.f)) && !deOtro(x.f)).map(x => x.f).slice(0, 6);
      const ultimo = y === Math.max(...ys), deFinal = inf && (/final/i.test(inf.r) || !inf.r.includes('/')), viejo = (mios.length > 0 && mios.every(x => otroAnio(x.f))) || y < Math.max(...ys) - 2;
      const clave = [c.anio, c.carpeta, c.rel || '', y].join('|');
      const ya = auds.some(a => a.antes && a.antes.clave === clave);
      const n = mios.length + (y === (b || Math.max(...ys)) ? sinAnio.length : 0);
      return { clave, ya, c, y, cli: cli ? String(cli.id) : '', nuevo: { nombre: nom, nit: nits[0] || '' }, apoyo: !!c.externo, estado: ultimo && !deFinal && !c.externo ? 'activa' : 'archivada',
        informe: inf ? { ruta: ruta(inf), nombre: base(inf) } : null, estados: est.map(f => ({ ruta: ruta(f), nombre: base(f) })), n, opinion: '', parrafos: '', marcar: !ya && !viejo && (!!inf || (n >= 3 && (est.length > 0 || mios.some(x => /propuesta|contrato/i.test(base(x.f)))))) };
    });
  }

  const titulo = q => { const l = q.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g, ''); return (l.length > 8 && l.replace(/[^A-ZÁÉÍÓÚÑ]/g, '').length / l.length > 0.7) || (q.length < 90 && !/[.:]$/.test(q.trim())); };
  function opinionDe(pars) {
    const cab = pars.filter(titulo).map(norm), op1 = pars.map(norm).find(q => /^(en nuestra opinion|en mi opinion)/.test(q)) || '';
    const op = cab.some(q => /(abstencion|denegacion) de opinion/.test(q)) ? 'abstencion' : cab.some(q => /opinion adversa/.test(q)) ? 'adversa' : cab.some(q => /opinion con salvedad/.test(q)) || /excepto por/.test(op1) ? 'salvedades' : op1 ? (/no presentan razonablemente/.test(op1) ? 'adversa' : 'limpia') : '';
    const out = [];
    pars.forEach((p, i) => {
      if (!/fundamento de (la|nuestra) opinion con salvedad|base para (la|nuestra) opinion con salvedad|parrafo de enfasis|asuntos? de enfasis|incertidumbre material|otras? cuestion/.test(norm(p)) || p.length > 140) return;
      let k = i + 1, n = 0; while (k < pars.length && n < 3) { const q = pars[k]; if (titulo(q)) break; if (q.length > 40) { out.push(p.trim().replace(/[.:]+$/, '') + ': ' + q.trim()); n++; } k++; }
    });
    return { op, parrafos: out.slice(0, 6).join('\n\n') };
  }
  async function leerInforme(ruta) {
    const r = await fetch('/api/archivo?ruta=' + encodeURIComponent(ruta)); if (!r.ok) throw new Error('no se encontró');
    await A.cargarScript('/app/lib/jszip/jszip.min.js');
    const z = await window.JSZip.loadAsync(await r.arrayBuffer()), x = await z.file('word/document.xml').async('string');
    const pars = x.split(/<\/w:p>/).map(p => (p.match(/<w:t[^>]*>[^<]*<\/w:t>/g) || []).map(t => t.replace(/<[^>]+>/g, '')).join('').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").trim()).filter(Boolean);
    return opinionDe(pars);
  }

  async function abrir(cn) {
    if (!M().jefe()) { A.aviso('Solo Administración y Desarrollador traen las auditorías de antes.'); return; }
    Z.cn = cn || null;
    const f = A.abrirHoja('Auditorías de antes', `<div class="erp-hoja-cuerpo aud-ap aud-an">${A.htmlBarra('Buscando en «09 MONTERROSO - AUDITORIAS» y en AuditX…')}</div>`, '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-an-ok disabled>Registrar las marcadas</button>');
    f.classList.add('aud-ap-hoja');
    const cuerpo = f.querySelector('.aud-an'), ok = f.querySelector('[data-an-ok]');
    let carpetas;
    try { const [r] = await Promise.all([pedir('antes'), E().leer(true)]); carpetas = r.carpetas || []; }
    catch (x) { cuerpo.innerHTML = `<p class="erp-rtu-avisos">${esc(x.message)}</p>`; return f; }
    Z.filas = carpetas.flatMap(c => proponer(c, E()._Z.auds || [], carpetas));
    const pend = Z.filas.filter(x => !x.ya);
    const pintar = (prog) => {
      const sel = Z.filas.filter(x => x.marcar && !x.ya).length;
      cuerpo.innerHTML = `<p class="m-texto-suave">Cada carpeta de antes, un renglón por año. Nada se mueve ni se renombra: la auditoría queda ligada a su carpeta tal cual. Revisa el cliente, el año, el estado y la opinión antes de registrar.${prog ? ' <b>' + esc(prog) + '</b>' : ''}</p>
        <div class="aud-an-bar"><label class="erp-ficha-si"><input type="checkbox" data-an-todas ${sel && sel === pend.length ? 'checked' : ''}><span>Marcar todas · ${sel} de ${pend.length}</span></label></div>
        ${Z.filas.length ? Z.filas.map((x, i) => fila(x, i)).join('') : A.vacio('Nada que traer', 'No hay carpetas de auditorías de antes sin registrar.')}`;
      cuerpo.querySelectorAll('[data-an-cli]').forEach(caja => A.enlazarBuscaCliente(caja));
      ok.disabled = !sel; ok.textContent = sel ? `Registrar las marcadas · ${sel}` : 'Registrar las marcadas';
    };
    const fila = (x, i) => {
      const c = x.cli ? A.cliDe(x.cli) : null;
      if (x.ya) return `<div class="aud-an-f ya"><b>${esc(x.c.nombre)} · ${x.y}</b><small>Ya está registrada.</small></div>`;
      return `<div class="aud-an-f ${x.marcar ? 'on' : ''}" data-an-i="${i}">
        <label class="erp-ficha-si aud-an-t"><input type="checkbox" data-an-mk ${x.marcar ? 'checked' : ''}><span><b>${esc(x.c.nombre)}</b> · ejercicio ${x.y}<small>${esc(x.c.carpeta.split('/')[0])}${x.c.externo ? ' › ' + esc(x.c.externo) : ''} · Año ${esc(x.c.anio)} · ${x.n} ${x.n === 1 ? 'archivo' : 'archivos'}${x.n ? '' : ' · no parece una auditoría'}</small></span></label>
        <div class="erp-campos-2"><div data-an-cli>${A.campoBuscaCliente(x.cli)}</div><label class="erp-campo"><span>Ejercicio</span><input type="number" min="2000" max="2100" data-an-y value="${x.y}"></label></div>
        ${c ? '' : `<div class="erp-campos-2"><label class="erp-campo"><span>Si no es cliente: nombre para el alta en borrador</span><input data-an-nn value="${esc(x.nuevo.nombre)}"></label><label class="erp-campo ${x.faltaNit ? 'aud-an-falta' : ''}"><span>NIT${x.faltaNit ? '<small>Escríbelo para registrarla: el cliente nuevo necesita NIT.</small>' : ''}</span><input data-an-nit value="${esc(x.nuevo.nit)}" ${x.faltaNit ? 'aria-invalid="true"' : ''}></label></div>`}
        <div class="erp-campos-2"><label class="erp-campo"><span>Tipo</span><select data-an-tipo><option value="externa" ${x.apoyo ? '' : 'selected'}>Externa de estados financieros</option><option value="apoyo" ${x.apoyo ? 'selected' : ''}>Apoyo a auditor externo${x.c.externo ? ' (' + esc(x.c.externo) + ')' : ''}</option></select></label>
          <label class="erp-campo"><span>Cómo entra</span><select data-an-est><option value="archivada" ${x.estado === 'archivada' ? 'selected' : ''}>Terminada (archivada, solo ver)</option><option value="activa" ${x.estado === 'activa' ? 'selected' : ''}>En curso (activa)</option></select></label></div>
        <div class="erp-campos-2"><label class="erp-campo"><span>Opinión${x.informe ? '' : ' (sin informe en Word)'}</span><select data-an-op>${OPINION.map(([k, t]) => `<option value="${k}" ${x.opinion === k ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>
          <div class="aud-an-docs">${x.informe ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-an-ver="${esc(x.informe.ruta)}" data-an-vern="${esc(x.informe.nombre)}">Informe</button>` : ''}${x.estados.map(e => `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-an-ver="${esc(e.ruta)}" data-an-vern="${esc(e.nombre)}" title="${esc(e.nombre)}">${esc(/EFANDI/i.test(e.nombre) ? 'Estados SAT' : 'EEFF')}</button>`).join('')}</div></div>
        <label class="erp-campo"><span>Salvedades, énfasis y hallazgos (del informe)</span><textarea rows="2" data-an-par>${esc(x.parrafos)}</textarea></label></div>`;
    };
    const leer = () => cuerpo.querySelectorAll('[data-an-i]').forEach(d => {
      const x = Z.filas[+d.dataset.anI], q = s => d.querySelector(s);
      x.marcar = q('[data-an-mk]').checked; x.y = +q('[data-an-y]').value || x.y; x.cli = q('[name=cliente_id]').value || '';
      if (q('[data-an-nn]')) { x.nuevo.nombre = q('[data-an-nn]').value.trim(); x.nuevo.nit = q('[data-an-nit]').value.trim(); if (A.limpiaNit(x.nuevo.nit)) x.faltaNit = false; }
      x.apoyo = q('[data-an-tipo]').value === 'apoyo'; x.estado = q('[data-an-est]').value; x.opinion = q('[data-an-op]').value; x.parrafos = q('[data-an-par]').value;
    });
    pintar();
    const conInf = pend.filter(x => x.informe);
    for (let k = 0; k < conInf.length; k++) {
      if (!f.isConnected) return f;
      leer(); pintar(`Leyendo los informes: ${k + 1} de ${conInf.length}…`);
      try { const o = await leerInforme(conInf[k].informe.ruta); if (!conInf[k].opinion) conInf[k].opinion = o.op; if (!conInf[k].parrafos) conInf[k].parrafos = o.parrafos; } catch (e) { }
    }
    leer(); pintar();
    cuerpo.addEventListener('change', e => {
      if (e.target.matches('[data-an-todas]')) { leer(); pend.forEach(x => { x.marcar = e.target.checked; }); pintar(); return; }
      if (e.target.matches('[data-an-mk]')) { leer(); pintar(); }
    });
    cuerpo.addEventListener('click', e => {
      const b = e.target.closest('[data-an-ver]'); if (b && window.MonterrosoAudLegal) window.MonterrosoAudLegal.verDoc({ ruta: b.dataset.anVer, nombre: b.dataset.anVern });
      if (e.target.closest('.erp-busca-cli-lista button')) setTimeout(() => { leer(); pintar(); }, 0);
    });
    ok.addEventListener('click', async () => {
      leer(); const l = Z.filas.filter(x => x.marcar && !x.ya); if (!l.length) return;
      const sinCli = l.filter(x => !x.cli && !x.nuevo.nombre); if (sinCli.length) { A.aviso('Falta el cliente o el nombre para el alta en: ' + sinCli.map(x => x.c.nombre + ' ' + x.y).join(', '), 9000); return; }
      l.forEach(x => { x.faltaNit = !x.cli && !A.limpiaNit(x.nuevo.nit); }); const sinNit = l.filter(x => x.faltaNit), va = l.filter(x => !x.faltaNit);
      ok.disabled = true; let n = 0, nuevos = 0; const err = [], creados = new Map();
      for (const x of va) {
        try {
          let c = x.cli ? A.cliDe(x.cli) : null;
          if (!c) { const k = norm(x.nuevo.nombre) + '|' + A.limpiaNit(x.nuevo.nit); c = creados.get(k) || null; if (!c) { const reg = (A.S.regimenes || []).find(r => /auditor/i.test(String(r.nombre || ''))); c = await A.crearClienteAud({ nombre: x.nuevo.nombre, nit: x.nuevo.nit || null, regimen_id: reg ? reg.id : null }); creados.set(k, c); nuevos++; } }
          const yo = String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
          const a = { cliente_id: String(c.id), entidad: A.nombreCli(c), nit: c.nit || null, nombre: A.nombreCli(c) + ' ' + x.y, anio: String(x.y), enfoque: 'externa', tipo: 'financiera', norma: 'nia700', marco: 'NIIF para las PYMES', origen: 'cliente', apoyo: x.apoyo, auditorExterno: x.apoyo ? (x.c.externo || null) : null, sector: null, rasgos: [], modalidad: 'duo', historica: true,
            miembros: [{ email: yo, nombre: (A.S.yo && A.S.yo.usuario) || yo, rol: 'principal' }], prospecto_id: null, honorarios: null, horas: null, plazo: null,
            carpeta: { anio: x.c.anio, carpeta: x.c.carpeta, rel: x.c.rel || '', nombre: x.c.nombre }, permanente: null, estado: x.estado,
            antes: { clave: x.clave, informe: x.informe, estados: x.estados, opinion: x.opinion || null, parrafos: x.parrafos || '' }, creada_en: new Date().toISOString(), creada_por: (A.S.yo && A.S.yo.usuario) || yo };
          await pedir('guardar', { tabla: 'aud_auditorias', fila: a }); x.ya = true; n++;
        } catch (e) { err.push(x.c.nombre + ' ' + x.y + ': ' + (e.message || e)); }
      }
      await E().leer(true);
      A.aviso(`${n} ${n === 1 ? 'auditoría de antes registrada' : 'auditorías de antes registradas'}${nuevos ? ` (${nuevos} ${nuevos === 1 ? 'cliente nuevo' : 'clientes nuevos'} en borrador)` : ''}.${sinNit.length ? ` Falta el NIT de ${sinNit.map(x => x.c.nombre + ' ' + x.y).join(', ')}: escríbelo en su fila (en rojo) y vuelve a registrar.` : ''}${err.length ? ' No se pudo: ' + err.join(' · ') : ''}`, err.length || sinNit.length ? 12000 : 7000);
      pintar(); if (Z.cn && Z.cn.isConnected) E().pintarLista(Z.cn);
    });
    return f;
  }
  function htmlPanel(a) {
    const x = a && a.antes; if (!x) return '';
    const t = (OPINION.find(o => o[0] === x.opinion) || [, 'Sin leer'])[1];
    return `<section class="aud-card aud-an-res"><h3>Informe de antes</h3><p><span class="aud-chip ${x.opinion === 'limpia' ? 'ok' : x.opinion ? 'medio' : ''}">Opinión: ${esc(t)}</span></p>${x.parrafos ? `<p class="aud-an-par">${esc(x.parrafos)}</p>` : ''}
      <div class="aud-acc">${x.informe ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-an-ver="${esc(x.informe.ruta)}" data-an-vern="${esc(x.informe.nombre)}">Ver el informe</button>` : ''}${(x.estados || []).map(e => `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-an-ver="${esc(e.ruta)}" data-an-vern="${esc(e.nombre)}" title="${esc(e.nombre)}">${esc(/EFANDI/i.test(e.nombre) ? 'Estados SAT' : 'EEFF')}</button>`).join('')}</div></section>`;
  }
  function alClic(e) { const b = e.target && e.target.closest ? e.target.closest('.aud-an-res [data-an-ver]') : null; if (b && window.MonterrosoAudLegal) window.MonterrosoAudLegal.verDoc({ ruta: b.dataset.anVer, nombre: b.dataset.anVern }); }
  function iniciar(api) { A = api; if (!Z.ini) { Z.ini = true; document.addEventListener('click', alClic); } }
  return { iniciar, abrir, htmlPanel, proponer, opinionDe, anioDe, _Z: Z };
})();
