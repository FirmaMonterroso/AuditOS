(() => {
  const CFG = window.AUDITOS_WEB || {}, URL_N = String(CFG.url || '').replace(/\/+$/, ''), LLAVE = CFG.llave || '';
  const DEMO = false;
  const $ = id => document.getElementById(id);
  const S = { yo: null, clientes: [], regimenes: [], usuarios: [], contadores: [], vista: 'aud-clientes', modo: 'auditos', cliente: null };

  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const svg = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  const FLECHA = '<svg class="m-flecha" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const ICONOS = {
    reconstruir: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',
    facturar: '<path d="M12 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8l6 6v3"/><path d="M14 3v6h6"/><path d="M8 13h5M8 17h3"/><path d="m18 13.5 2.5 2.5-5.5 5.5H12.5V19z"/>',
    nuevomes: '<rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M12 12.5v5M9.5 15h5"/>',
    subir: '<path d="M12 15V3M7 8l5-5 5 5"/><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
    libro: '<path d="M2 4.5h6a4 4 0 0 1 4 4V21a3 3 0 0 0-3-3H2z"/><path d="M22 4.5h-6a4 4 0 0 0-4 4V21a3 3 0 0 1 3-3h7z"/>',
    impuestos: '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    cierremes: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><path d="M12 15v2"/>',
    cheque: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 14c1.5-2 2.5-2 3.5 0s2 2 3.5 0M15.5 14h3M6 9.5h5"/>',
    edificio: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>',
    inventario: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    cobrar: '<path d="M12 2v6M9 5l3 3 3-3"/><circle cx="12" cy="15" r="6"/><path d="M12 12.5v5"/>',
    comparar: '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
    tabla: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',
    pulso: '<path d="M22 12h-4l-3 8L9 4l-3 8H2"/>',
    revdiario: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="m9 10 2 2 4-4"/>',
    proyectos: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 7v7M12 7v4M16 7v10"/>',
    paleta: '<path d="M12 2a10 10 0 0 0 0 20c1 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.5-.7-.5-1.1a1.7 1.7 0 0 1 1.7-1.7h2A5.5 5.5 0 0 0 22 11c0-5-4.5-9-10-9z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="17.5" cy="11" r="1"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    luna: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    agente: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>',
    chat: '<path d="M4 5h16v11H9l-5 4Z"/><path d="M8 9.5h8M8 12.5h5"/>',
    preguntas: '<path d="M3 4.5h11v7.5H8l-3 2.5V12H3Z"/><path d="M14 8.5h7V16h-2v2.5L16 16h-5v-4"/>',
    errores: '<path d="M8 6.5a4 4 0 0 1 8 0"/><rect x="7" y="8" width="10" height="11" rx="5"/><path d="M12 12v7M3.5 13H7M17 13h3.5M4.5 8.5 7.3 10M19.5 8.5 16.7 10M4.5 18.5l2.9-1.6M19.5 18.5l-2.9-1.6"/>',
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    politicas: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6Z"/>',
    sistemas: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    presentaciones: '<rect x="3" y="3" width="18" height="12" rx="2"/><path d="M12 15v3M8 21l4-3 4 3M7 8h6M7 11h10"/>',
    config: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    resumen: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>',
    control: '<rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M8 2.5v4M16 2.5v4M3 9.5h18"/><path d="m9 15 2 2 4-4"/>',
    documentos: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    compras: '<path d="M6 2.5h12v19l-3-2-3 2-3-2-3 2Z"/><path d="M9 7.5h6M9 11.5h6M9 15.5h4"/>',
    proveedores: '<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    bancos: '<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>',
    planillas: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    cierres: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5Z"/><path d="M4 21.5V4.5"/><path d="M9 7h7"/>',
    eeff: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    sat: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    calendario: '<rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M8 2.5v4M16 2.5v4M3 9.5h18M8 14h2M14 14h2M8 17.5h2"/>',
    catalogos: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z"/><path d="M8 7.5h8M8 11h5"/>',
    vision: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    revision: '<path d="M9 3h6v3H9z"/><path d="M9 4.5H6.5A1.5 1.5 0 0 0 5 6v13.5A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H15"/><path d="m9 13.5 2 2 4-4"/>',
    envios: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    reportes: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6M8 17v-3M12 17v-6M16 17v-2"/>',
    nuevos: '<circle cx="10" cy="8" r="4"/><path d="M3 20c0-3.9 3.1-6.5 7-6.5 1.5 0 2.9.4 4 1.1M18 14v6M15 17h6"/>',
    contratos: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    pagos: '<rect x="2.5" y="6" width="19" height="13" rx="2.5"/><path d="M2.5 10.5h19M6.5 15h3"/>',
    pendientes: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8 12 3 3 5-6"/>',
    bandeja: '<path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5.5 5h13L21 13v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6Z"/>',
    agenda: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    directorio: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M7.5 17c.8-2 2.5-3 4.5-3s3.7 1 4.5 3"/>',
    igss: '<path d="M12 21s-7-4.4-7-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 16.6 12 21 12 21Z"/><path d="M12 10v5M9.5 12.5h5"/>',
    resumenmes: '<path d="M3 3v18h18"/><rect x="7" y="11" width="3" height="6"/><rect x="12" y="7" width="3" height="10"/><rect x="17" y="13" width="3" height="4"/>',
    usuarios: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14.5c2.2.6 3.5 2.6 3.5 5.5"/>',
    prompts: '<path d="M4 5h16v11H8l-4 4Z"/><path d="M8 9h8M8 12h5"/>',
    auditos: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8 11l2 2 4-4"/>',
    externo: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  };
  const BTN_PLANO = '<button type="button" class="m-btn m-btn-fantasma m-btn-sm erp-hoja-plano" data-plano title="Esconde esta ventana y la carga sigue: su barra queda abajo a la derecha">Segundo plano</button>';
  const nombreCli = c => c.nombre_empresa || c.nombre_individual || 'Sin nombre';
  const nombreReg = id => (S.regimenes.find(r => r.id === id) || {}).nombre || 'Sin régimen';
  const codigoFirma = c => { const b = String(c.nombre_simplificado || c.nombre_empresa || c.nombre_individual || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/^(LA|EL|LOS|LAS|GRUPO|CORPORACION|EMPRESA)\s+/, '').replace(/[^A-Z]/g, '').slice(0, 3); const n = String(c.codigo_interno || '').replace(/\D/g, ''); return (b || 'CLI') + '-' + (n ? n.padStart(3, '0') : '???'); };
  const nombreMes = m => { const [y, n] = m.split('-').map(Number); return MESES[n - 1] + ' ' + y; };
  const vacio = (t, s) => `<div class="m-vacio"><span class="m-logo" aria-hidden="true"></span><b>${esc(t)}</b><span>${esc(s)}</span></div>`;
  const normal = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function textoCli(c) { return normal([codigoFirma(c), c.codigo_interno, c.nit, String(c.nit || '').replace(/\D/g, ''), nombreCli(c), c.nombre_empresa, c.nombre_individual, c.nombre_simplificado, c.razon_social, c.telefono, c.email].filter(Boolean).join(' ')); }
  const cliDe = id => id == null ? null : S.clientes.find(c => String(c.id) === String(id));
  const limpiaNit = n => String(n || '').toUpperCase().replace(/[^0-9K]/g, '');
  const cargarScript = src => new Promise((ok, mal) => { if (document.querySelector(`script[src="${src}"]`)) return ok(); const sc = document.createElement('script'); sc.src = src; sc.onload = ok; sc.onerror = () => mal(new Error('No se pudo cargar ' + src)); document.head.appendChild(sc); });
  const hoyISO = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const iniciales = n => String(n || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(x => x[0]).join('').toUpperCase();
  const oficinaDe = c => (c && c.campos_extra_regimen && c.campos_extra_regimen._oficina === 'santander' ? 'santander' : 'centrales');
  const numCli = c => { const n = String((c && c.codigo_interno) || '').replace(/\D/g, ''); return n ? Number(n) : 1e9; };
  const nomOrd = c => String((c && (c.nombre_empresa || c.nombre_individual)) || '');
  const ordenCli = (a, b) => ((oficinaDe(a) === 'santander') - (oficinaDe(b) === 'santander')) || (numCli(a) - numCli(b)) || nomOrd(a).localeCompare(nomOrd(b), 'es');
  function campoBuscaCliente(idSel) {
    const c = cliDe(idSel);
    return `<div class="erp-campo erp-busca-cli"><span>Cliente</span><input type="hidden" name="cliente_id" value="${esc(c ? c.id : '')}">
      <input type="search" data-busca-cli placeholder="Código, NIT, nombre o teléfono" value="${esc(c ? codigoFirma(c) + ' · ' + nombreCli(c) : '')}" autocomplete="off"><ul class="erp-busca-cli-lista" hidden></ul></div>`;
  }
  function enlazarBuscaCliente(raiz) {
    const inp = raiz.querySelector('[data-busca-cli]'), ul = raiz.querySelector('.erp-busca-cli-lista'), oculto = raiz.querySelector('[name=cliente_id]');
    inp.addEventListener('input', () => {
      oculto.value = ''; const q = normal(inp.value).trim(), qd = q.replace(/\D/g, '');
      const res = !q ? [] : S.clientes.filter(activo).filter(c => { const t = textoCli(c); return t.includes(q) || (qd.length >= 3 && t.replace(/\D/g, '').includes(qd)); }).slice(0, 8);
      ul.innerHTML = res.map(c => `<li><button type="button" data-elige="${esc(c.id)}"><b>${esc(codigoFirma(c))}</b> ${esc(nombreCli(c))}<small>NIT ${esc(c.nit || '—')}</small></button></li>`).join(''); ul.hidden = !res.length;
      ul.querySelectorAll('[data-elige]').forEach(b => b.addEventListener('click', () => { const c = cliDe(b.dataset.elige); oculto.value = c.id; inp.value = codigoFirma(c) + ' · ' + nombreCli(c); ul.hidden = true; }));
    });
  }
  function confirmarERP(titulo, texto, si, alSi) {
    const f = abrirHoja(titulo, `<div class="erp-hoja-cuerpo"><p>${texto}</p></div>`, `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-si>${esc(si)}</button>`);
    f.querySelector('[data-si]').addEventListener('click', async ev => { const b = ev.currentTarget; if (b.disabled) return; b.disabled = true; try { await alSi(); f.remove(); } finally { if (f.isConnected) b.disabled = false; } });
  }
  const htmlBarra = (txt, pct) => `<div class="erp-barra-carga"><div class="erp-barra-carga-txt"><span>${esc(txt)}</span>${pct == null ? '' : `<b>${Math.round(pct)}%</b>`}<button type="button" class="erp-otra-pest" title="Abrir otra pestaña del ERP y seguir trabajando mientras esto carga" aria-label="Abrir otra pestaña del ERP y seguir trabajando mientras esto carga">${svg('<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/>')}<small>Otra pestaña</small></button></div><div class="erp-barra-carga-pista ${pct == null ? 'indet' : ''}" role="progressbar" aria-label="${esc(txt)}" ${pct == null ? '' : `aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}"`}><span style="${pct == null ? '' : `transform:scaleX(${(pct / 100).toFixed(3)})`}"></span></div></div>`;
  function bajarArchivo(blob, nombre) { const u = URL.createObjectURL(blob), x = document.createElement('a'); x.href = u; x.download = nombre; document.body.appendChild(x); x.click(); x.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }
  function selloSVG(color, T, id) {
    const fT = (getComputedStyle(document.documentElement).getPropertyValue('--fuente-texto').trim() || 'sans-serif').replace(/"/g, "'"), fH = (getComputedStyle(document.documentElement).getPropertyValue('--fuente-titulos').trim() || 'serif').replace(/"/g, "'");
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"${T ? ` width="${T}" height="${T}"` : ''}><defs><path id="${id}a" d="M15,60 A45,45 0 0,1 105,60"/><path id="${id}b" d="M8.5,60 A51.5,51.5 0 0,0 111.5,60"/></defs><g fill="none" stroke="${color}"><circle cx="60" cy="60" r="57" stroke-width="2"/><circle cx="60" cy="60" r="54" stroke-width="0.6"/><circle cx="60" cy="60" r="38.5" stroke-width="0.8"/></g><circle cx="12" cy="60" r="1.6" fill="${color}"/><circle cx="108" cy="60" r="1.6" fill="${color}"/><text text-anchor="middle" fill="${color}" style="font:600 8px ${fT}"><textPath href="#${id}a" startOffset="50%" textLength="116" lengthAdjust="spacingAndGlyphs">AUDITORES &amp; CONSULTORES</textPath></text><text text-anchor="middle" fill="${color}" style="font:600 9.5px ${fH}"><textPath href="#${id}b" startOffset="50%" textLength="84" lengthAdjust="spacing">MONTERROSO</textPath></text></svg>`;
  }
  function abrirHoja(titulo, cuerpo, botones) {
    const previo = document.activeElement, fondo = document.createElement('div');
    fondo.className = 'erp-hoja-fondo';
    fondo.innerHTML = `<aside class="erp-hoja editando" role="dialog" aria-modal="true" aria-label="${esc(titulo)}"><div class="erp-hoja-cabeza"><h2 class="m-seccion-titulo" style="margin:0">${esc(titulo)}</h2>${BTN_PLANO}<button type="button" class="m-icono-btn" data-cerrar aria-label="Cerrar">${svg('<path d="M6 6l12 12M18 6 6 18"/>')}</button></div>${cuerpo}<div class="erp-hoja-pie"><span></span><div class="erp-chips"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-cerrar>Cerrar</button>${botones || ''}</div></div></aside>`;
    document.body.appendChild(fondo);
    const cerrar = () => { fondo.remove(); document.removeEventListener('keydown', tecla); if (previo && previo.focus && previo.isConnected) previo.focus({ preventScroll: true }); };
    const tecla = e => { const todos = document.querySelectorAll('.erp-hoja-fondo:not(.en-plano)'); if (e.key === 'Escape' && todos[todos.length - 1] === fondo) cerrar(); };
    document.addEventListener('keydown', tecla);
    fondo.addEventListener('click', e => { if (e.target === fondo) cerrar(); });
    fondo.querySelectorAll('[data-cerrar]').forEach(b => b.addEventListener('click', cerrar));
    const p = fondo.querySelector('input, select'); if (p) p.focus();
    return fondo;
  }
  const MAS = {
    candado: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>', reloj: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
    alerta: '<path d="M12 3 2 20h20Z"/><path d="M12 10v4M12 17h.01"/>', usuarios: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14.5c2.2.6 3.5 2.6 3.5 5.5"/>',
    archivo: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6"/>', atras: '<path d="m15 6-6 6 6 6"/>', adelante: '<path d="m9 6 6 6-6 6"/>',
    lupa: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    copiar: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>', carpeta: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    mover: '<path d="M5 12h14M13 6l6 6-6 6"/>', quitar: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', etiqueta: '<path d="M3 12V4h8l10 10-8 8Z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
    nube: '<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18Z"/>', traer: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', enviar: '<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
    urgente: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16h.01"/>', pronto: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', revisar: '<circle cx="12" cy="12" r="9"/><path d="M9 12h6"/>',
  };
  const ic = k => svg(MAS[k] || ICONOS[k]);
  function chipArch(nombre) { const e = ((String(nombre).match(/\.([a-z0-9]+)$/i) || [])[1] || '').toLowerCase(); return `<span class="erp-carga-ext" data-ext="${esc(/^xls/.test(e) ? 'xls' : e)}" aria-hidden="true">${esc(e.toUpperCase().slice(0, 4) || 'ARCH')}</span>`; }
  const pesoArch = b => b >= 1048576 ? (b / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';
  const extDe = n => ((String(n).match(/\.([a-z0-9]+)$/i) || [])[1] || '').toLowerCase();
  const fechaCortaISO = s => { if (!s) return '—'; const [y, m, d] = String(s).slice(0, 10).split('-'); return d ? `${d}/${m}/${y}` : String(s); };
  function preguntarRepetido(j, archivo, ctx) {
    return new Promise(listo => {
      const f = abrirHoja('Ya existe este documento', `<div class="erp-hoja-cuerpo"><p class="erp-dz-ahora">${chipArch(j.como)}<span><small>Ya hay otro con este nombre en la carpeta, con distinto contenido</small><b>${esc(j.como)}</b></span></p>
        <div class="erp-carga-cifras"><div><small>El que está</small><b class="m-cifra">${pesoArch(j.tam)}</b><small>${j.fecha ? 'del ' + esc(fechaCortaISO(j.fecha)) : ''}</small></div><div><small>El nuevo</small><b class="m-cifra">${pesoArch(archivo.size)}</b><small>${archivo.lastModified ? 'del ' + esc(fechaCortaISO(new Date(archivo.lastModified).toISOString())) : ''}</small></div></div>
        ${j.ruta ? '<p><button type="button" class="m-chip-accion" data-rp-ver>Ver el que está</button></p>' : ''}
        <p class="m-texto-suave"><b>Reemplazar:</b> queda solo el nuevo y el anterior sale de la carpeta (pasa a «_Quitados por el ERP», por si fue un error). Si son dos documentos distintos, usa <b>Guardar los dos</b>.</p>
        ${ctx.quedan ? `<label class="erp-ficha-si"><input type="checkbox" data-rp-todos><span>Hacer lo mismo con los demás repetidos de esta carga (${ctx.quedan} ${ctx.quedan === 1 ? 'archivo más' : 'archivos más'})</span></label>` : ''}</div>`,
        '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-rp="no">No subir</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-rp="dos">Guardar los dos</button><button type="button" class="m-btn m-btn-primario m-btn-sm" data-rp="reemplazar">Reemplazar</button>');
      const ver = f.querySelector('[data-rp-ver]'); if (ver) ver.addEventListener('click', () => window.open('/api/archivo?ruta=' + encodeURIComponent(j.ruta), '_blank', 'noopener'));
      const iv = setInterval(() => { if (!f.isConnected) { clearInterval(iv); listo('no'); } }, 300);
      f.querySelectorAll('[data-rp]').forEach(b => b.addEventListener('click', () => { const t = f.querySelector('[data-rp-todos]'); if (t && t.checked) ctx.todos = b.dataset.rp; clearInterval(iv); f.remove(); listo(b.dataset.rp); }));
    });
  }
  const BSEL_MIN = 12;
  let bselDedo = false;
  const sinAcento = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  function cerrarBsel(volver) { const p = document.querySelector('.erp-bsel'); if (!p) return; const s = p._sel; p.remove(); document.removeEventListener('pointerdown', cerrarBsel.fuera, true); window.removeEventListener('resize', cerrarBsel.fuera2); document.removeEventListener('scroll', cerrarBsel.rueda, true); if (volver && s && !bselDedo) s.focus({ preventScroll: true }); }
  function abrirBsel(sel) {
    const delCli = new Map((S.clientes || []).map(c => [String(c.id), [c.nit, String(c.nit || '').replace(/\D/g, ''), c.nombre_simplificado, c.nombre_empresa, c.nombre_individual, c.telefono].filter(Boolean).join(' ')]));
    cerrarBsel(); const ops = [...sel.options].map((o, i) => ({ i, v: o.value, t: o.textContent.trim(), g: o.parentElement && o.parentElement.tagName === 'OPTGROUP' ? o.parentElement.label : '', dis: o.disabled, k: sinAcento(o.textContent + ' ' + o.value + ' ' + (delCli.get(o.value) || '')) }));
    const p = document.createElement('div'); p.className = 'erp-bsel'; p._sel = sel; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Buscar en la lista');
    const firma = sel.hasAttribute('data-lista-firma'), corta = !sel.hasAttribute('data-con-buscador') && (ops.length <= BSEL_MIN || !!sel.closest('[data-sin-buscador]')); if (corta) { p.classList.add('corta'); p.setAttribute('aria-label', sel.getAttribute('aria-label') || (sel.labels && sel.labels[0] && (sel.labels[0].querySelector('span') || {}).textContent) || 'Escoger de la lista'); }
    p.innerHTML = `${corta ? '' : `<input type="search" class="erp-bsel-q" placeholder="Escribe para buscar (${ops.length} opciones)" aria-label="Buscar" autocomplete="off">`}<ul class="erp-bsel-l" role="listbox"${corta ? ' tabindex="-1"' : ''}></ul>`;
    document.body.appendChild(p);
    const r = sel.getBoundingClientRect(), w = Math.min(innerWidth - 16, Math.max(r.width, corta ? (firma ? 290 : 160) : 300)), abajo = innerHeight - r.bottom, alto = Math.min(360, Math.max(abajo, r.top) - 16);
    p.style.width = w + 'px'; p.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + 'px';
    if (abajo >= 220 || abajo >= r.top) { p.style.top = (r.bottom + 4) + 'px'; } else { p.style.bottom = (innerHeight - r.top + 4) + 'px'; }
    p.style.maxHeight = Math.max(200, alto) + 'px';
    const q = p.querySelector('input') || p.querySelector('ul'), ul = p.querySelector('ul'), lgs = ops.map(o => logoBc(bancoDeOpBc(sel, o), { alt: '' })), conLg = lgs.some(Boolean), lgo = o => conLg ? lgs[o.i] || '<span class="erp-lgb nada" aria-hidden="true"></span>' : ''; if (conLg) p.classList.add('bancos'); let vis = [], act = 0, tocada = false;
    const cortaH = o => { const g = firma && /^(.*\S)\s+\(([^()]+)\)$/.exec(o.t); return `<span class="erp-bsel-v" aria-hidden="true">${o.i === sel.selectedIndex ? ic('check') : ''}</span><span class="erp-bsel-t">${lgo(o)}<span>${esc(g ? g[1] : o.t || '—')}</span>${g ? `<small>${esc(g[2])}</small>` : ''}</span>`; };
    const pintar = () => {
      const pals = sinAcento(q.value).split(/\s+/).filter(Boolean);
      vis = ops.filter(o => pals.every(w2 => o.k.includes(w2)));
      act = Math.max(0, vis.findIndex(o => o.i === sel.selectedIndex && !pals.length)); if (act < 0) act = 0;
      let g = null;
      ul.innerHTML = vis.length ? vis.map((o, n) => { const cab = o.g && o.g !== g ? `<li class="erp-bsel-g" role="presentation">${esc(o.g)}</li>` : ''; g = o.g; return cab + `<li role="option" data-n="${n}" aria-selected="${o.i === sel.selectedIndex}" ${o.dis ? 'aria-disabled="true"' : ''} class="${n === act ? 'act' : ''}">${corta ? cortaH(o) : lgo(o) + esc(o.t || '—')}</li>`; }).join('') : '<li class="erp-bsel-nada">Nada parecido</li>';
      const a = ul.querySelector('.act'); if (a) a.scrollIntoView({ block: 'nearest' });
    };
    const elegir = n => { const o = vis[n]; if (!o || o.dis) return; cerrarBsel(true); const x = sel.options[o.i], igual = x && x.value === o.v; if (igual ? sel.selectedIndex !== o.i : sel.value !== o.v) { if (igual) sel.selectedIndex = o.i; else sel.value = o.v; sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); } };
    const mover = d => { if (!vis.length) return; tocada = true; act = (act + d + vis.length) % vis.length; ul.querySelectorAll('li[data-n]').forEach(li => li.classList.toggle('act', Number(li.dataset.n) === act)); const a = ul.querySelector('.act'); if (a) a.scrollIntoView({ block: 'nearest' }); };
    q.addEventListener('input', () => { tocada = false; pintar(); });
    q.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); mover(1); } else if (e.key === 'ArrowUp') { e.preventDefault(); mover(-1); } else if (e.key === 'Enter') { e.preventDefault(); elegir(act); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cerrarBsel(true); } else if (e.key === 'Tab') { bselDedo = false; const una = !corta && q.value.trim() && vis.length === 1; if ((tocada || una) && vis[act] && !vis[act].dis) elegir(act); else cerrarBsel(true); } else if (corta && e.key === ' ') { e.preventDefault(); elegir(act); } else if (corta && e.key.length === 1 && !e.ctrlKey && !e.metaKey) { const k = sinAcento(e.key), j = vis.findIndex((o, n) => n > act && o.k.startsWith(k)), n = j >= 0 ? j : vis.findIndex(o => o.k.startsWith(k)); if (n >= 0) mover(n - act); } });
    ul.addEventListener('pointerdown', e => e.preventDefault());
    ul.addEventListener('click', e => { const li = e.target.closest('li[data-n]'); if (li) elegir(Number(li.dataset.n)); });
    cerrarBsel.fuera = e => { if (!p.contains(e.target) && e.target !== sel) cerrarBsel(); }; cerrarBsel.fuera2 = () => cerrarBsel(p.contains(document.activeElement));
    document.addEventListener('pointerdown', cerrarBsel.fuera, true); window.addEventListener('resize', cerrarBsel.fuera2);
    pintar();
    if (corta) {
      if (!firma) { p.style.width = 'max-content'; p.style.minWidth = w + 'px'; p.style.maxWidth = Math.min(innerWidth - 16, Math.max(r.width, 420)) + 'px'; }
      p.style.top = p.style.bottom = ''; p.style.maxHeight = 'none';
      const h = p.offsetHeight, an = p.offsetWidth, sube = abajo < h + 12 && r.top > abajo, cabe = (sube ? r.top : abajo) - 12;
      p.style.left = Math.max(8, Math.min(r.left, innerWidth - an - 8)) + 'px'; p.style.maxHeight = Math.max(120, Math.min(cabe, 460)) + 'px';
      if (sube) { p.style.bottom = (innerHeight - r.top + 4) + 'px'; p.classList.add('arriba'); } else p.style.top = (r.bottom + 4) + 'px';
      const a = ul.querySelector('.act'); if (a) a.scrollIntoView({ block: 'nearest' });
    }
    if (corta || !bselDedo) {
      cerrarBsel.rueda = e => { if (!p.contains(e.target)) { const n = sel.getBoundingClientRect(); if (!sel.isConnected || Math.abs(n.top - r.top) > 2 || Math.abs(n.left - r.left) > 2) cerrarBsel(p.contains(document.activeElement)); } };
      document.addEventListener('scroll', cerrarBsel.rueda, true);
    }
    if (corta || !bselDedo) q.focus({ preventScroll: true });
    const vv = window.visualViewport;
    if (vv && !corta) { const ajusta = () => { if (!p.isConnected) { vv.removeEventListener('resize', ajusta); return; } const b = p.getBoundingClientRect(), libre = vv.offsetTop + vv.height - 8; if (b.bottom > libre) p.style.maxHeight = Math.max(150, libre - b.top) + 'px'; }; vv.addEventListener('resize', ajusta); }
  }
  const esLarga = s => s && s.tagName === 'SELECT' && !s.multiple && !(s.size > 1) && !s.disabled && !s._msl && s.options.length > 0 && !s.closest('[data-lista-navegador]');
  function iniciarBsel() {
    if (iniciarBsel.listo) return; iniciarBsel.listo = true;
    document.addEventListener('pointerdown', e => { bselDedo = e.pointerType === 'touch'; }, true);
    window.addEventListener('keydown', e => { if (e.key !== 'Escape' || !document.querySelector('.erp-bsel')) return; e.preventDefault(); e.stopImmediatePropagation(); cerrarBsel(true); }, true);
    document.addEventListener('mousedown', e => { const s = e.target.closest && e.target.closest('select'); if (!esLarga(s) || e.button !== 0) return; e.preventDefault(); if (!bselDedo) s.focus({ preventScroll: true }); if (document.querySelector('.erp-bsel') && document.querySelector('.erp-bsel')._sel === s) cerrarBsel(); else abrirBsel(s); }, true);
    document.addEventListener('keydown', e => { const s = e.target; if (!esLarga(s) || document.querySelector('.erp-bsel')) return; if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'ArrowUp' || (e.key.length === 1 && /[\p{L}\p{N}]/u.test(e.key) && !e.ctrlKey && !e.metaKey)) { e.preventDefault(); bselDedo = false; s.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' }); abrirBsel(s); const q = document.querySelector('.erp-bsel-q'), l = document.querySelector('.erp-bsel.corta .erp-bsel-l'); if (e.key.length === 1 && e.key !== ' ') { if (q) { q.value = e.key; q.dispatchEvent(new Event('input')); } else if (l) l.dispatchEvent(new KeyboardEvent('keydown', { key: e.key })); } } }, true);
  }
  function textoAuto() {
    const T = MonterrosoTema, a = T.auto(), s = T.siguienteAuto && T.siguienteAuto(), nom = k => T.version(k, T.efectivo()).nombre, n = a.colores.length;
    if (!a.on || !s) return '';
    const cuales = n === 0 ? 'Rota entre todos los colores porque no has marcado ninguno.' : n === 1 ? 'Solo marcaste un color, así que se queda en él.' : `Rota entre los ${n} colores que marcaste.`;
    return `${cuales} Ahora: ${nom(s.ahora)}.${s.color !== s.ahora ? ` A las ${new Date(s.en).toLocaleTimeString('es-GT', { hour: 'numeric', minute: '2-digit' })} pasa a ${nom(s.color)}.` : ''}`;
  }
  const nomCadaAuto = m => (m < 60 ? m + ' min' : m === 60 ? '1 hora' : m / 60 + ' horas');
  function htmlAutoColor() {
    if (!MonterrosoTema.auto) return '';
    const a = MonterrosoTema.auto();
    return `<div class="erp-auto-color"><button type="button" role="switch" class="erp-auto-sw" data-auto-sw aria-checked="${a.on}" title="${a.on ? 'Apagar' : 'Encender'} el color automático"><span class="erp-auto-pista" aria-hidden="true"></span><span class="erp-auto-txt"><b>Color automático</b><small>Cambia solo cada cierto tiempo, con un fundido suave, entre los colores que marques. Respeta claro u oscuro y espera si estás escribiendo o tienes una ventana abierta.</small></span></button>
            <div class="erp-auto-det" data-auto-det${a.on ? '' : ' hidden'}><div class="erp-auto-cada-fila"><span id="autoCadaT">Cambia cada</span><div class="erp-modo-sel erp-auto-cada" role="radiogroup" aria-labelledby="autoCadaT">${(MonterrosoTema.CADAS_AUTO || [60]).map(m => `<button type="button" role="radio" data-auto-cada="${m}" aria-checked="${a.cada === m}" title="Cambiar el color cada ${nomCadaAuto(m)}">${nomCadaAuto(m)}</button>`).join('')}</div></div><p class="m-texto-suave" data-auto-info>${esc(textoAuto())}</p><div class="erp-chips"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-auto-todos="1" title="Marcar todos los colores para el color automático">Marcar todos</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-auto-todos="0" title="Quitar todas las marcas: rota entre todos los colores">Quitar todos</button></div>${S.hayTemaAuto || DEMO ? '' : '<p class="m-texto-suave erp-mas">Por ahora se guarda en este equipo. Para que te siga a otros equipos falta correr <code>sql_tema_auto_usuario.sql</code>.</p>'}</div></div>`;
  }
  function enlazarAutoColor(fondo) {
    const sec = fondo.querySelector('[data-auto-sec]'), sw = fondo.querySelector('[data-auto-sw]');
    if (!sec || !sw || !MonterrosoTema.auto) return;
    const refrescar = () => {
      const a = MonterrosoTema.auto(), marcados = new Set(a.colores), act = MonterrosoTema.actual();
      sec.toggleAttribute('data-auto-on', a.on); sw.setAttribute('aria-checked', String(a.on)); sw.title = (a.on ? 'Apagar' : 'Encender') + ' el color automático';
      fondo.querySelector('[data-auto-det]').hidden = !a.on; fondo.querySelector('[data-auto-info]').textContent = textoAuto();
      fondo.querySelectorAll('[data-auto-cada]').forEach(b => b.setAttribute('aria-checked', String(Number(b.dataset.autoCada) === a.cada)));
      fondo.querySelectorAll('[data-tema-auto]').forEach(x => { x.checked = marcados.has(x.dataset.temaAuto); });
      fondo.querySelectorAll('[data-auto-grupo]').forEach(b => { const ks = [...b.closest('[data-tema-g]').querySelectorAll('[data-tema-auto]')].map(x => x.dataset.temaAuto), todos = ks.length && ks.every(k => marcados.has(k)); b.textContent = (todos ? 'Quitar los ' : 'Marcar los ') + ks.length; b.dataset.autoMarcar = todos ? '0' : '1'; b.title = todos ? 'Quitar las marcas de este grupo' : 'Marcar todos los colores de este grupo para el color automático'; });
      fondo.querySelectorAll('[data-tema]').forEach(x => { x.classList.toggle('activo', x.dataset.tema === act); x.setAttribute('aria-pressed', String(x.dataset.tema === act)); });
    };
    const cambiar = cfg => { guardarTemaAuto(MonterrosoTema.auto(Object.assign({ cada: MonterrosoTema.auto().cada }, cfg))); refrescar(); };
    fondo.querySelectorAll('[data-auto-cada]').forEach(b => b.addEventListener('click', () => { const a = MonterrosoTema.auto(); cambiar({ on: a.on, colores: a.colores, cada: Number(b.dataset.autoCada) }); }));
    sw.addEventListener('click', () => { const a = MonterrosoTema.auto(); cambiar({ on: !a.on, colores: a.colores }); });
    fondo.querySelectorAll('[data-tema-auto]').forEach(x => x.addEventListener('change', () => { const a = MonterrosoTema.auto(), l = a.colores.filter(k => k !== x.dataset.temaAuto); if (x.checked) l.push(x.dataset.temaAuto); cambiar({ on: a.on, colores: l }); }));
    fondo.querySelectorAll('[data-auto-grupo]').forEach(b => b.addEventListener('click', () => { const a = MonterrosoTema.auto(), ks = [...b.closest('[data-tema-g]').querySelectorAll('[data-tema-auto]')].map(x => x.dataset.temaAuto), l = a.colores.filter(k => !ks.includes(k)); cambiar({ on: a.on, colores: b.dataset.autoMarcar === '1' ? l.concat(ks) : l }); }));
    fondo.querySelectorAll('[data-auto-todos]').forEach(b => b.addEventListener('click', () => { const a = MonterrosoTema.auto(); cambiar({ on: a.on, colores: b.dataset.autoTodos === '1' ? MonterrosoTema.COLORES.slice() : [] }); }));
    fondo.querySelectorAll('[data-tema]').forEach(b => b.addEventListener('click', refrescar));
    refrescar();
  }
  function textoPaleta() {
    const T = MonterrosoTema, s = T.siguienteCambio && T.siguienteCambio();
    if (!s) return '';
    const nom = T.version(s.color, s.modo).nombre, hora = new Date(s.en).toLocaleTimeString('es-GT', { hour: 'numeric', minute: '2-digit' });
    return s.color === T.actual() && s.modo === T.efectivo() ? '' : `A las ${hora} pasa a ${nom}${s.modo !== T.efectivo() ? (s.modo === 'claro' ? ', en claro' : ', en oscuro') : ''}.`;
  }
  function abrirPaleta(b) {
    const v = $('popPaleta'); if (v) { v.cerrar(); return; }
    const T = MonterrosoTema, pop = document.createElement('div');
    pop.id = 'popPaleta'; pop.className = 'erp-pop-equipo erp-pop-paleta'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Apariencia y modos de trabajo');
    const pinta = () => {
      const tr = T.trabajo(), ef = T.efectivo(), ico = T.iconos(), nota = textoPaleta(), sel = (k, v2) => `aria-checked="${k === v2}"`;
      pop.innerHTML = `<div class="erp-pop-cab"><b>Apariencia</b><span class="m-texto-suave">${esc(T.version(T.actual(), ef).nombre)}</span></div>
        <div class="erp-modo-sel erp-pal-sel" role="radiogroup" aria-label="Claro u oscuro">${[['claro', 'Claro', 'sol'], ['oscuro', 'Oscuro', 'luna']].map(([k, t, i]) => `<button type="button" role="radio" ${sel(k, ef)} data-pal-modo="${k}" title="Pasa a modo ${t.toLowerCase()}">${svg(ICONOS[i])}<span>${t}</span></button>`).join('')}</div>
        <p class="erp-pal-tit">Modos de trabajo</p>
        <div class="erp-pal-modos" role="radiogroup" aria-label="Modos de trabajo">${T.MODOS_TRABAJO.map(x => `<button type="button" role="radio" ${sel(x.k, tr)} data-pal-tr="${x.k}" title="${esc(x.desc)}"><b>${esc(x.nombre)}</b><small>${esc(x.desc)}</small></button>`).join('')}</div>
        ${nota ? `<p class="erp-pal-nota">${esc(nota)}</p>` : ''}
        <p class="erp-pal-tit">Íconos del menú</p>
        <div class="erp-modo-sel erp-pal-sel" role="radiogroup" aria-label="Íconos del menú">${[['normal', 'Como ahora', 'Íconos de un solo tono'], ['color', 'Con colores', 'Cada grupo del menú con su color, de la familia de su paleta']].map(([k, t, d]) => `<button type="button" role="radio" ${sel(k, ico)} data-pal-ico="${k}" title="${d}"><span>${t}</span></button>`).join('')}</div>
        <div class="erp-pal-pie"><button type="button" class="m-btn m-btn-sm" data-pal-perfil title="Abre Mi perfil para escoger su color y sus favoritos">Escoger mi color</button></div>`;
      pop.querySelectorAll('[data-pal-modo]').forEach(x => x.addEventListener('click', () => T.ponerModo(x.dataset.palModo)));
      pop.querySelectorAll('[data-pal-tr]').forEach(x => x.addEventListener('click', () => { T.trabajo(x.dataset.palTr); guardarTemaAuto(T.auto()); pinta(); const y = pop.querySelector(`[data-pal-tr="${x.dataset.palTr}"]`); if (y) y.focus(); }));
      pop.querySelectorAll('[data-pal-ico]').forEach(x => x.addEventListener('click', () => { T.iconos(x.dataset.palIco); guardarTemaAuto(T.auto()); pinta(); }));
      pop.querySelector('[data-pal-perfil]').addEventListener('click', () => { pop.cerrar(); verPerfil(); });
    };
    pop.pinta = pinta; pinta();
    document.body.appendChild(pop);
    const r = b.getBoundingClientRect(), alto = pop.offsetHeight, abajo = r.bottom + 8 + alto < innerHeight;
    pop.style.left = Math.min(Math.max(8, r.left), innerWidth - pop.offsetWidth - 8) + 'px';
    pop.style.top = Math.max(8, abajo ? r.bottom + 6 : r.top - alto - 6) + 'px';
    pop.style.transformOrigin = abajo ? 'top left' : 'bottom left';
    b.setAttribute('aria-expanded', 'true');
    const fuera = e => { if (!pop.contains(e.target) && e.target !== b && !b.contains(e.target)) pop.cerrar(); };
    const tecla = e => { if (e.key === 'Escape') { pop.cerrar(); b.focus(); } };
    pop.cerrar = () => { pop.remove(); b.setAttribute('aria-expanded', 'false'); document.removeEventListener('pointerdown', fuera, true); document.removeEventListener('keydown', tecla); };
    document.addEventListener('pointerdown', fuera, true); document.addEventListener('keydown', tecla);
    const primero = pop.querySelector('[aria-checked="true"]'); if (primero) primero.focus();
  }
  const QU = { ancla: null, hasta: 0 };
  const quietoSelector = el => { if (el.id) return '#' + CSS.escape(el.id); for (const a of el.attributes) if (a.name.startsWith('data-')) return `[${a.name}="${a.value.replace(/["\\]/g, '\\$&')}"]`; return null; };
  const quietoY = el => { let y = 0; for (let n = el; n; n = n.offsetParent) y += n.offsetTop; return y; };
  const quietoFalta = c => Math.ceil(window.scrollY + innerHeight - (c.getBoundingClientRect().top + window.scrollY));
  function quietoSostener(ev) {
    const c = document.getElementById('contenido'); if (!c) return;
    const h = c.offsetHeight; if (h > (parseFloat(c.style.minHeight) || 0)) c.style.minHeight = h + 'px';
    const el = ev.target && ev.target.closest && ev.target.closest('button, a, select, input, textarea, label, [role="tab"]'), sel = el && c.contains(el) && quietoSelector(el);
    QU.ancla = sel ? { el, sel, i: [...c.querySelectorAll(sel)].indexOf(el), top: quietoY(el) - window.scrollY, y: window.scrollY, foco: document.activeElement === el } : null; QU.hasta = Date.now() + 3000;
    if (!quietoSostener.obs) { quietoSostener.obs = new MutationObserver(quietoAjustar); quietoSostener.obs.observe(c, { childList: true, subtree: true }); }
    quietoSoltarCaja(); const caja = ev.target && ev.target.parentElement ? quietoCaja(ev.target) : null; if (!caja) return;
    const ctl = ev.target.closest('button, a, select, input, textarea, label, [role="tab"]'), sc = ctl && caja.contains(ctl) && quietoSelector(ctl);
    const q = { el: caja, y: caja.scrollTop, hasta: QU.hasta, a: sc ? { el: ctl, sel: sc, top: quietoRel(ctl, caja) - caja.scrollTop, foco: document.activeElement === ctl } : null };
    q.obs = new MutationObserver(() => quietoCajaAjustar(q)); q.obs.observe(caja, { childList: true, subtree: true }); QU.caja = q;
  }
  const quietoRel = (n, caja) => quietoY(n) - quietoY(caja);
  const quietoBloque = el => el.querySelector(':scope > [data-quieto-relleno]');
  function quietoRelleno(el, h) { let r = quietoBloque(el); if (h <= 0) { if (r) r.remove(); return; } if (!r) { r = document.createElement('div'); r.dataset.quietoRelleno = ''; r.setAttribute('aria-hidden', 'true'); r.style.cssText = 'flex:none;pointer-events:none'; el.appendChild(r); } r.style.height = h + 'px'; }
  const quietoRecorta = el => { const r = quietoBloque(el), sobra = el.scrollHeight - el.clientHeight - el.scrollTop; if (r && sobra > 0) quietoRelleno(el, r.offsetHeight - sobra); };
  const quietoCaja = t => { for (let n = t.parentElement; n && n !== document.body; n = n.parentElement) if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY)) return n; return null; };
  function quietoSoltarCaja() { if (QU.caja) { QU.caja.obs.disconnect(); QU.caja = null; } }
  window.quietoSoltar = () => { quietoSoltarCaja(); QU.ancla = null; };
  function quietoCajaAjustar(q) {
    const el = q.el; if (Date.now() > q.hasta || !el.isConnected) { q.obs.disconnect(); return; }
    const tope = el.scrollHeight - el.clientHeight;
    if (el.scrollTop !== q.y) {
      if (el.scrollTop >= q.y || el.scrollTop < tope - 1) { q.obs.disconnect(); return; }
      const r = quietoBloque(el), falta = Math.min(q.y - tope, Math.max(0, el.clientHeight - 120)); quietoRelleno(el, (r ? r.offsetHeight : 0) + falta); el.scrollTop = tope + falta;
    }
    const a = q.a, n = a && (a.el.isConnected ? a.el : el.querySelector(a.sel));
    if (n) { if (n !== a.el) { a.el = n; if (a.foco) n.focus({ preventScroll: true }); } const d = quietoRel(n, el) - el.scrollTop - a.top; if (d) el.scrollTop += d; }
    quietoRecorta(el); q.y = el.scrollTop;
  }
  function quietoAjustar() {
    if (Date.now() > QU.hasta) return; const c = document.getElementById('contenido'), a = QU.ancla;
    if (a && window.scrollY !== a.y) QU.ancla = null;
    else if (a) { const n = a.el.isConnected ? a.el : c.querySelectorAll(a.sel)[a.i] || c.querySelector(a.sel); if (n) { if (n !== a.el) { a.el = n; if (a.foco) n.focus({ preventScroll: true }); } const d = quietoY(n) - window.scrollY - a.top; if (d) { window.scrollBy({ top: d, behavior: 'instant' }); a.y = window.scrollY; } } }
    c.style.minHeight = quietoFalta(c) + 'px';
  }
  const QV = { t: 0, pide: 0, espera: 0, clave: null, toca: null, y: null, puse: null, vez: 0, volvio: false, subio: 0, pill: null, obs: null, tam: null };
  const quietoClave = () => (S.cliente ? S.cliente.id : '') + '|' + S.mes;
  const quietoTecho = () => { const b = document.getElementById('barraMes'), r = b && b.getBoundingClientRect(); return r && r.top <= 0 && r.bottom > 0 ? r.bottom : 0; };
  function quietoFin(c) { let f = null; for (const n of c.children) { if (n.hasAttribute('data-quieto-relleno')) continue; const r = n.getBoundingClientRect(); if (!r.height || (f != null && r.bottom <= f) || getComputedStyle(n).position === 'fixed') continue; f = r.bottom; } return f; }
  function quietoPill(c, si) {
    if (!si) { if (QV.pill) { QV.pill.remove(); QV.pill = null; } return; }
    if (QV.pill) return; const r = c.getBoundingClientRect(), p = QV.pill = document.createElement('div');
    p.className = 'erp-quieto-carga'; p.setAttribute('role', 'status'); p.style.left = Math.round(r.left + r.width / 2) + 'px';
    p.innerHTML = '<i class="m-cargando-linea" aria-hidden="true"></i><span>' + (QV.clave !== quietoClave() ? 'Leyendo ' + esc(nombreMes(S.mes)) : 'Cargando') + '…</span>'; document.body.appendChild(p);
  }
  function quietoPedir(ms) { const a = Date.now(); if (!QV.pide) QV.pide = a; clearTimeout(QV.t); QV.t = setTimeout(quietoRevisar, a - QV.pide > 700 ? 0 : ms || (QV.clave !== quietoClave() ? 60 : 160)); }
  function quietoRevisar() {
    QV.pide = 0; const c = document.getElementById('contenido'); if (!c || !c.offsetParent || c.hasAttribute('data-mes-carga')) { if (c) quietoPill(c, false); return; }
    const cambio = QV.clave != null && QV.clave !== quietoClave(), alto = window.innerHeight, techo = quietoTecho(), f0 = quietoFin(c), fin = f0 == null ? c.getBoundingClientRect().top : f0, margen = parseFloat(getComputedStyle(c).paddingBottom) || 0;
    const vacio = alto - fin - margen, poco = Math.min(fin, alto) - techo < (alto - techo) * 0.35, lee = f0 == null || c.hasAttribute('data-cv-leyendo') || !!c.querySelector('.m-cargando, .erp-barra-carga');
    if (lee && window.scrollY > 0 && (vacio > 1 || QV.y != null)) {
      if (!QV.espera) QV.espera = Date.now();
      const foto = c.hasAttribute('data-mes-lee'); if (Date.now() - QV.espera < (foto ? 20000 : 6000)) { quietoPill(c, poco || foto); quietoPedir(250); return; }
    } else QV.espera = 0;
    quietoPill(c, false);
    if (cambio && !lee && QV.y != null && !QV.volvio) { QV.volvio = true; const tope = Math.max(0, Math.floor(fin + margen + window.scrollY - alto)), va = Math.min(QV.y, tope); if (QV.vez === (S.vistaVez || 0) && va > window.scrollY + 1) { c.style.minHeight = ''; window.scrollTo(0, va); QV.puse = window.scrollY; return; } }
    const m0 = parseFloat(c.style.minHeight); if (!m0) return;
    if (vacio <= 1 || window.scrollY <= 0) { const f = quietoFalta(c); if (f < m0) c.style.minHeight = f + 'px'; return; }
    const t = QV.toca, n = t && (t.el.isConnected ? t.el : c.querySelector(t.sel));
    if (n && !cambio) { const r = n.getBoundingClientRect(); if (r.height && r.bottom > techo && r.top < alto) return; }
    if (!cambio && !poco) return;
    QU.ancla = null; QU.hasta = 0; QV.subio = Date.now(); c.style.minHeight = ''; const tope = Math.max(0, document.documentElement.scrollHeight - window.innerHeight); if (window.scrollY > tope) window.scrollTo(0, tope); QV.puse = window.scrollY;
  }
  function quietoTocar(ev) {
    QV.clave = quietoClave(); const a = QU.ancla; QV.toca = a ? { el: a.el, sel: a.sel } : null; const c = document.getElementById('contenido'); if (!c) return;
    if (c.contains(ev.target)) { QV.y = null; QV.puse = null; }
    if (QV.obs) return; const mira = () => { for (const n of c.children) QV.tam.observe(n); };
    QV.tam = new ResizeObserver(() => quietoPedir()); QV.obs = new MutationObserver(l => { if (l.some(m => m.target === c)) mira(); quietoPedir(); }); QV.obs.observe(c, { childList: true, subtree: true }); mira(); addEventListener('resize', () => quietoPedir());
  }
  ['click', 'change', 'input'].forEach(t => { document.addEventListener(t, quietoSostener, true); document.addEventListener(t, quietoTocar, true); });
  document.addEventListener('scroll', ev => { const el = ev.target; if (el && el.nodeType === 1 && !(QU.caja && QU.caja.el === el && Date.now() < QU.caja.hasta)) quietoRecorta(el); }, { capture: true, passive: true });
  const htmlApariencia = () => `<section class="erp-ficha-sec" data-auto-sec${MonterrosoTema.auto && MonterrosoTema.auto().on ? ' data-auto-on' : ''}><h3>Apariencia</h3><div class="erp-modo-sel" role="radiogroup" aria-label="Claro u oscuro">${[['claro', 'Claro'], ['oscuro', 'Oscuro'], ['auto', 'Automático']].map(([k, t]) => `<button type="button" role="radio" data-modo-pref="${k}" aria-checked="${MonterrosoTema.modo() === k}">${t}</button>`).join('')}</div>
          <p class="m-texto-suave erp-modo-nota">Cada color tiene su versión clara y oscura. «Automático» sigue a tu equipo. Se guarda en tu usuario.</p>
          ${htmlAutoColor()}
          <label class="erp-campo erp-tema-busca"><span>Buscar un color</span><input type="search" data-tema-busca placeholder="verde, azul, rosa, café…" autocomplete="off" title="Escribe el nombre de un color o de un grupo; deja vacío para ver todos"></label>
          <p class="m-texto-suave erp-tema-nada" data-tema-nada hidden>Ningún color con ese nombre. Prueba con «verde», «azul» o «rosa».</p>
          ${(MonterrosoTema.GRUPOS || [['', MonterrosoTema.COLORES]]).map(([g, ks]) => { const vis = ks.filter(k => MonterrosoTema.COLORES.includes(k)), sinAc = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), abierto = !g || vis.includes(MonterrosoTema.actual()); return `<details class="erp-tema-g" data-tema-g${abierto ? ' open' : ''}${abierto ? ' data-tema-abierto' : ''}>${g ? `<summary class="erp-tema-grupo" title="Abrir o cerrar el grupo ${esc(g)}"><span>${esc(g)}</span><small>${vis.length}</small></summary>` : '<summary class="erp-tema-grupo"><span>Colores</span></summary>'}<div class="erp-auto-g"><button type="button" class="m-btn m-btn-fantasma m-btn-sm" data-auto-grupo>Marcar los ${vis.length}</button></div><div class="erp-temas">${vis.map(k => { const c = MonterrosoTema.version(k, 'claro'), o = MonterrosoTema.version(k, 'oscuro'), sw = v => `<span style="background:${esc(v.bg)}"><i style="background:${esc(v.primary)}"></i><i style="background:${esc(v.accent)}"></i></span>`; return `<span class="erp-tema-it" data-tema-q="${esc(sinAc(c.par + ' ' + g + ' ' + k))}"><button type="button" class="erp-tema${MonterrosoTema.actual() === k ? ' activo' : ''}" data-tema="${esc(k)}" aria-pressed="${MonterrosoTema.actual() === k}" title="Usar ${esc(c.par)} (claro y oscuro)"><span class="erp-tema-par" title="Claro · Oscuro">${sw(c)}${sw(o)}</span>${esc(c.par)}</button><label class="erp-tema-auto" title="Marcar ${esc(c.par)} para el color automático"><input type="checkbox" data-tema-auto="${esc(k)}"><span class="sr-only">${esc(c.par)} en el color automático</span></label></span>`; }).join('')}</div></details>`; }).join('')}
          ${MonterrosoTema.LETRAS ? `<h4 class="erp-tema-grupo">Tamaño de la letra</h4><div class="erp-modo-sel erp-letra-sel" role="radiogroup" aria-label="Tamaño de la letra">${Object.entries(MonterrosoTema.LETRAS).map(([k, t]) => `<button type="button" role="radio" data-letra-pref="${k}" aria-checked="${MonterrosoTema.letraActual() === k}">${t}</button>`).join('')}</div><p class="m-texto-suave erp-modo-nota">Solo en la pantalla: los estados financieros, PDF y todo lo que se exporta salen con la letra de la firma.</p>` : ''}</section>`;
  function enlazarApariencia(fondo) {
    { const busca = fondo.querySelector('[data-tema-busca]'), nada = fondo.querySelector('[data-tema-nada]'), sinAc = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
      if (busca) busca.addEventListener('input', () => { const q = sinAc(busca.value), pal = q.split(/\s+/).filter(Boolean); let hay = 0;
        fondo.querySelectorAll('[data-tema-g]').forEach(d => { let n = 0; d.querySelectorAll('[data-tema-q]').forEach(b => { const ok = pal.every(p => b.dataset.temaQ.includes(p)); b.hidden = !ok; if (ok) n++; });
          d.hidden = !n; d.open = pal.length ? n > 0 : d.hasAttribute('data-tema-abierto'); hay += n; });
        if (nada) nada.hidden = hay > 0; }); }
    fondo.querySelectorAll('[data-tema]').forEach(b => b.addEventListener('click', () => { MonterrosoTema.aplicar(b.dataset.tema); fondo.querySelectorAll('[data-tema]').forEach(x => { x.classList.toggle('activo', x === b); x.setAttribute('aria-pressed', String(x === b)); }); }));
    fondo.querySelectorAll('[data-modo-pref]').forEach(b => b.addEventListener('click', () => { MonterrosoTema.aplicar(MonterrosoTema.actual(), b.dataset.modoPref, { auto: true }); fondo.querySelectorAll('[data-modo-pref]').forEach(x => x.setAttribute('aria-checked', String(x === b))); }));
    enlazarAutoColor(fondo);
    fondo.querySelectorAll('[data-letra-pref]').forEach(b => b.addEventListener('click', () => { MonterrosoTema.letra(b.dataset.letraPref); fondo.querySelectorAll('[data-letra-pref]').forEach(x => x.setAttribute('aria-checked', String(x === b))); }));
    if (MonterrosoTema.vistaPrevia && matchMedia('(hover: hover) and (pointer: fine)').matches) fondo.querySelectorAll('[data-tema]').forEach(b => { b.addEventListener('mouseenter', () => MonterrosoTema.vistaPrevia(b.dataset.tema)); b.addEventListener('mouseleave', () => MonterrosoTema.vistaPrevia(null)); b.addEventListener('click', () => MonterrosoTema.vistaPrevia(null), true); });
  }
  const fmtQ = new Intl.NumberFormat('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), Q = n => 'Q ' + fmtQ.format(Number(n || 0));
  const activo = c => !!c;
  const logoBc = () => '', bancoDeOpBc = () => '';
  iniciarBsel();
  window.MonterrosoOrden = { cli: ordenCli };

  const CLAVE_S = 'auditos-web-sesion', OFICINA = 'Esa parte se hace en AuditOS de la oficina.';
  const aviso = (txt, ms) => {
    const a = $('aviso'); a.textContent = txt; a.style.setProperty('--aviso-ms', (ms || 3200) + 'ms'); a.classList.remove('erp-av-bar'); void a.offsetWidth; a.classList.add('erp-av-bar'); a.hidden = false;
    clearTimeout(aviso.t); aviso.t = setTimeout(() => { a.hidden = true; }, ms || 3200);
  };

  const NUBE = { ses: null, renueva: null };
  const leerSes = () => { try { return JSON.parse(sessionStorage.getItem(CLAVE_S)); } catch (e) { return null; } };
  const ponerSes = s => { NUBE.ses = s ? { a: s.access_token, r: s.refresh_token, v: Date.now() + (s.expires_in || 3600) * 1000 } : null; try { if (s) sessionStorage.setItem(CLAVE_S, JSON.stringify(NUBE.ses)); else sessionStorage.removeItem(CLAVE_S); } catch (e) { void e; } };
  const red = window.fetch.bind(window);
  const traducir = (t, st) => /invalid login/i.test(t) ? 'El correo o la contraseña no son correctos.' : /totp|code/i.test(t) ? 'El código no es correcto o ya venció. Escribe el que sale ahora.' : /rate limit|too many/i.test(t) || st === 429 ? 'Demasiados intentos. Espera un momento y vuelve a probar.' : /refresh token|jwt|session/i.test(t) || st === 401 ? 'Tu sesión venció: vuelve a entrar.' : 'No se pudo conectar. Inténtalo de nuevo.';
  async function nube(ruta, cuerpo, op) {
    op = op || {}; const h = { apikey: LLAVE, 'Content-Type': 'application/json' }; if (op.token !== false && NUBE.ses) h.Authorization = 'Bearer ' + NUBE.ses.a;
    let r; try { r = await red(URL_N + ruta, { method: op.metodo || 'POST', headers: h, body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo) }); } catch (e) { throw Object.assign(new Error('Sin conexión a internet.'), { codigo: 0 }); }
    const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch (e) { j = null; }
    if (!r.ok) throw Object.assign(new Error(j && j.code === 'P0001' && j.message ? String(j.message) : traducir(String((j && (j.msg || j.error_description || j.message)) || ''), r.status)), { codigo: r.status });
    return j;
  }
  async function vigente() {
    if (!NUBE.ses) throw Object.assign(new Error('Tu sesión venció: vuelve a entrar.'), { codigo: 401 });
    if (NUBE.ses.v - Date.now() > 90000) return;
    NUBE.renueva = NUBE.renueva || nube('/auth/v1/token?grant_type=refresh_token', { refresh_token: NUBE.ses.r }, { token: false }).then(ponerSes).finally(() => { NUBE.renueva = null; });
    await NUBE.renueva;
  }
  async function rpc(fn, x) { await vigente(); return nube('/rest/v1/rpc/' + fn, x || {}); }

  const DATOS = { lista: [], cfg: new Map() };
  const copia = v => JSON.parse(JSON.stringify(v));
  const hora = t => { const d = new Date(t); if (!t || isNaN(d)) return ''; const p = n => String(n).padStart(2, '0'); return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`; };
  async function cargarLista() {
    const L = await rpc('audweb_encargos_lista'); DATOS.lista = Array.isArray(L) ? L : [];
    const C = new Map(), R = new Map();
    DATOS.lista.forEach(x => { const c = x.cliente || {}, id = String(x.datos.cliente_id), g = c.regimen || ''; if (g && !R.has(g)) R.set(g, { id: g, nombre: g }); if (!C.has(id)) C.set(id, { id, nombre_empresa: c.nombre_empresa || x.datos.entidad || 'Sin nombre', nombre_simplificado: c.nombre_simplificado || '', nit: c.nit || x.datos.nit || '', codigo_interno: c.codigo_interno || '', regimen_id: g || null, campos_extra_regimen: { _servicio_auditoria: true }, activo: true }); });
    S.clientes = [...C.values()]; S.regimenes = [...R.values()];
    return DATOS.lista;
  }
  const PARTES = new Set(CFG.partes || []), JN = () => window.MonterrosoJunta, ENC = new Map(), RED = { mal: false, nov: 0, lista: [] };
  const deRed = x => x.codigo === 0 || x.codigo >= 500 || x.codigo === 429, llavePend = () => 'auditos-web-pend:' + S.yo.email;
  const FILA = { p: Promise.resolve() }, enFila = fn => { const r = FILA.p.then(fn, fn); FILA.p = r.catch(() => {}); return r; };
  const llaves = (...L) => [...new Set(L.flatMap(x => Object.keys(x || {})))];
  function foto(e) { e.t = Math.max(Date.now(), (e.t || 0) + 1); e.token = new Date(e.t).toISOString(); e.snap.set(e.token, { loc: e.loc, n: e.n }); if (e.snap.size > 200) e.snap.delete(e.snap.keys().next().value); return e.token; }
  const pon1 = (o, k, v) => { const n = Object.assign({}, o); if (v === undefined) delete n[k]; else n[k] = v; return n; };
  const pendientes = e => llaves(e.loc, e.srv).filter(k => e.loc[k] !== e.srv[k] && !JN().igual(e.loc[k], e.srv[k]));
  const apunta = (e, k, v, choques, de) => choques.forEach(h => e.revisar.push({ parte: k, camino: h.camino, donde: JN().donde(v, h.camino), queda: h.queda === undefined ? {} : { v: h.queda }, otra: h.otra === undefined ? {} : { v: h.otra }, queda_de: de || '', motivo: '' }));
  function ajeno(e, k, v, ver, de) {
    const ya = e.loc[k], limpio = ya === e.srv[k] || JN().igual(ya, e.srv[k]); let n = v;
    if (!limpio) { const r = JN().tres(e.srv[k], v, ya, v); n = r.valor; apunta(e, k, v, r.choques, de); }
    e.srv = pon1(e.srv, k, v); if (ver === undefined) delete e.ver[k]; else e.ver[k] = ver;
    if (JN().igual(n, ya)) { e.loc = pon1(e.loc, k, JN().igual(n, v) ? v : ya); return false; }
    e.loc = pon1(e.loc, k, n); e.n++; e.cuando[k] = e.n; return true;
  }
  function guardaPend() {
    const o = {}; ENC.forEach(e => { const P = pendientes(e), R = e.revisar; if (!P.length && !R.length) return; const g = { srv: {}, loc: {}, ver: {}, revisar: R, veces: e.veces, fallo: e.fallo }; P.forEach(k => { g.srv[k] = e.srv[k]; g.loc[k] = e.loc[k]; g.ver[k] = e.ver[k] || 0; }); o[e.id] = g; });
    Object.keys(PEND).forEach(id => { if (!ENC.has(id)) o[id] = PEND[id]; });
    try { if (Object.keys(o).length) sessionStorage.setItem(llavePend(), JSON.stringify(o)); else sessionStorage.removeItem(llavePend()); RED.sinCopia = false; } catch (x) { RED.sinCopia = true; try { sessionStorage.removeItem(llavePend()); } catch (y) { void y; } }
    banda();
  }
  let PEND = {};
  const faltan = () => [...ENC.values()].filter(e => pendientes(e).length || e.revisar.length);
  function banda() {
    const b = $('wBanda'), L = faltan(), n = L.reduce((s, e) => s + Math.max(1, e.veces || 0), 0), x = L.find(e => e.fallo), t = n === 1 ? '1 cambio' : n + ' cambios';
    const txt = x ? `No se ${n === 1 ? 'guardó' : 'guardaron'} ${t}: ${x.fallo}` : n && RED.mal ? `Sin internet: ${t} sin guardar. Se ${n === 1 ? 'guarda solo' : 'guardan solos'} al volver la conexión; no cierres ${RED.sinCopia ? 'ni actualices ' : ''}esta ventana${RED.sinCopia ? ', porque en este navegador ya no hay espacio para otra copia' : ''}.` : n ? `Guardando ${t}…` : RED.mal ? 'Sin internet: ves lo último que se abrió.' : '';
    if (b.dataset.t !== txt) { b.dataset.t = txt; b.hidden = !txt; b.classList.toggle('mal', !!(x || (n && RED.mal))); b.innerHTML = txt ? `<span>${esc(txt)}</span>${x ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-w-descarta>Descartar</button>' : ''}` : ''; }
    if (typeof barra === 'function' && listo) barra();
  }
  async function rpcR(fn, x) { try { const r = await rpc(fn, x); if (RED.mal) { RED.mal = false; banda(); } return r; } catch (y) { if (deRed(y) && !RED.mal) { RED.mal = true; banda(); } throw y; } }
  async function enviarP(e) {
    for (let v = 0; v < 8; v++) {
      if (!e.env) {
        const P = pendientes(e); if (!P.length && !e.revisar.length && !e.resuelve) { e.veces = 0; e.fallo = ''; guardaPend(); return; }
        const c = {}, q = [], vs = {}; P.forEach(k => { vs[k] = e.ver[k] || 0; if (e.loc[k] === undefined) q.push(k); else c[k] = e.loc[k]; });
        e.env = { p_id: e.id, p_clave: crypto.randomUUID(), p_versiones: vs, p_cambia: c, p_quita: q, p_revisar: e.revisar.slice(), p_resuelve: e.resuelve || null };
      }
      const V = e.env; let r;
      try { r = await rpcR('audweb_encargo_guardar', V); } catch (x) { if (!deRed(x) && x.codigo !== 401) e.env = null; throw x; }
      e.env = null;
      if (r.ok) {
        const tocadas = Object.keys(V.p_cambia).concat(V.p_quita); tocadas.forEach(k => { e.srv = pon1(e.srv, k, V.p_cambia[k]); if (r.versiones[k] === undefined) delete e.ver[k]; else e.ver[k] = r.versiones[k]; });
        if (Object.keys(r.versiones).some(k => r.versiones[k] !== e.ver[k])) e.visto = 0;
        e.revisar = e.revisar.slice(V.p_revisar.length); e.resuelve = null; if (tocadas.length) { e.sin = (e.sin || 0) + 1; e.mod = r.modificado; e.por = r.modificado_por; } continue;
      }
      Object.keys(r.partes || {}).forEach(k => { const p = r.partes[k]; ajeno(e, k, p.quitada || p.valor === null ? undefined : p.valor, p.version || undefined, (p.quien || []).join(' y ') || r.modificado_por || 'Oficina'); });
    }
    throw Object.assign(new Error('Muchas personas guardan a la vez: inténtalo otra vez.'), { codigo: 503 });
  }
  function recibe(id, r) {
    let e = ENC.get(id); const ahora = Date.now();
    if (!e) {
      e = { id, srv: r.partes || {}, loc: r.partes || {}, ver: Object.assign({}, r.versiones), snap: new Map(), revisar: [], env: null, n: 0, cuando: {}, veces: 0, fallo: '' }; ENC.set(id, e);
      const g = PEND[id]; delete PEND[id];
      if (g) { e.revisar = g.revisar || []; e.veces = g.veces || 1; e.fallo = g.fallo || ''; llaves(g.loc, g.srv).forEach(k => { const v = e.srv[k], x = g.ver[k] === (e.ver[k] || 0) || JN().igual(v, g.srv[k]) ? { valor: g.loc[k], choques: [] } : JN().tres(g.srv[k], v, g.loc[k], v); e.loc = pon1(e.loc, k, x.valor); apunta(e, k, v, x.choques, r.modificado_por); }); }
      foto(e);
    } else {
      let c = false; const V = r.versiones || {}, P = r.partes || {};
      llaves(V, e.ver, e.srv).forEach(k => { if (V[k] !== e.ver[k]) c = ajeno(e, k, P[k], V[k], r.modificado_por) || c; });
      if (c) { e.ajeno = foto(e); guardaPend(); }
    }
    e.mod = r.modificado || r.subido; e.por = r.modificado_por || ''; e.sub = r.subido; e.sin = Number(r.sin_bajar || 0); e.edita = !!r.edita; e.visto = ahora; return e;
  }
  const traer = (id, fresco) => { const y = ENC.get(id); if (y && !fresco && Date.now() - y.visto < 45000) return Promise.resolve(y); return enFila(async () => {
    const e = ENC.get(id); if (e && !fresco && Date.now() - e.visto < 45000) return e;
    try { if (e) await enviarP(e).catch(x => { if (deRed(x) || x.codigo === 401) throw x; }); const r = await rpcR('audweb_encargo_traer', { p_id: id }); if (!r) { ENC.delete(id); return null; } return recibe(id, r); }
    catch (x) { if (e && deRed(x)) return e; throw x; }
  }); };
  async function guardarEnc(x) {
    const f = x.fila || {}, id = String(f.auditoria_id || ''); if (!ENC.has(id)) await traer(id);
    const e = ENC.get(id), B = e && e.snap.get(x.base); if (!e) throw Object.assign(new Error('No encuentro esa auditoría.'), { codigo: 404 });
    if (!B) throw Object.assign(new Error('Otra persona guardó esto mientras lo tenías abierto: revisa lo suyo antes de guardar.'), { codigo: 409 });
    let c = {}, q = []; if (x.parche) { c = x.parche.cambia || {}; q = x.parche.quita || []; } else llaves(f.S, B.loc).forEach(k => { const v = (f.S || {})[k]; if (JN().igual(v, B.loc[k])) return; if (v === undefined) q.push(k); else c[k] = v; });
    const mio = Object.assign({}, B.loc, c), T = Object.keys(c).concat(q), fuera = T.filter(k => !PARTES.has(k)); q.forEach(k => { delete mio[k]; });
    if (fuera.length) throw Object.assign(new Error(OFICINA), { codigo: 403 });
    if (!e.edita && !RED.mal) throw Object.assign(new Error('En esta auditoría tu rol es «Solo ver», o ya está cerrada.'), { codigo: 403 });
    return enFila(async () => {
      const antes = { loc: e.loc, revisar: e.revisar.slice(), veces: e.veces };
      T.forEach(k => {
        const m = mio[k], ya = e.loc[k]; if (JN().igual(ya, B.loc[k])) { e.loc = pon1(e.loc, k, m); return; }
        if ((e.cuando[k] || 0) <= B.n) { e.loc = pon1(e.loc, k, JN().tres(B.loc[k], m, ya, m).valor); return; }
        const r = JN().tres(B.loc[k], ya, m, ya); e.loc = pon1(e.loc, k, r.valor); apunta(e, k, ya, r.choques, e.por);
      });
      if (T.length) e.veces = (e.veces || 0) + 1; e.fallo = ''; guardaPend();
      try { await enviarP(e); } catch (y) { if (!deRed(y) && y.codigo !== 401) { e.loc = antes.loc; e.revisar = antes.revisar; e.veces = antes.veces; if (faltan().includes(e)) e.fallo = y.message; foto(e); guardaPend(); throw y; } guardaPend(); if (y.codigo === 401) throw y; }
      const token = foto(e), otras = { cambia: {}, quita: [] }; llaves(mio, e.loc).forEach(k => { const v = e.loc[k]; if (v === mio[k] || JN().igual(v, mio[k])) return; if (v === undefined) otras.quita.push(k); else otras.cambia[k] = v; });
      const hay = otras.quita.length || Object.keys(otras.cambia).length; if (!e.visto) setTimeout(() => traer(id, true).then(() => window.dispatchEvent(new CustomEvent('auditos-mira'))).catch(() => {}), 50);
      return Object.assign({ data: { id, cliente_id: f.cliente_id, auditoria_id: id, actualizado_en: token, actualizado_por: S.yo.nombre } }, hay ? { otras: copia(otras) } : {});
    });
  }
  async function novedad(id) {
    const e = ENC.get(id); if (!e) return { web: true, revisar: 0 };
    if (Date.now() - RED.nov > (CFG.cada || 45000)) {
      RED.nov = Date.now();
      try {
        for (const x of faltan()) if (!x.fallo) await enFila(() => enviarP(x));
        RED.lista = await rpcR('audweb_novedades') || []; const x = RED.lista.find(y => y.id === id);
        if (x) { e.sin = Number(x.sin_bajar || 0); if (x.subido !== e.sub || x.modificado !== e.mod || !e.visto) await traer(id, true); }
      } catch (y) { if (!deRed(y)) { if (y.codigo === 401) throw y; faltan().forEach(z => { z.fallo = y.message; }); guardaPend(); } }
      banda();
    }
    const x = RED.lista.find(y => y.id === id); return { web: true, web_en: e.ajeno || '0', web_por: e.por, revisar: x ? Number(x.revisar || 0) : 0 };
  }
  async function webOp(q) {
    const id = String(q.auditoria_id || '');
    if (q.accion === 'novedad') return novedad(id);
    if (q.accion === 'revisar') { const L = await rpcR('audweb_revisar_lista', { p_id: id }) || []; const x = RED.lista.find(y => y.id === id); if (x) x.revisar = L.length; const e = await traer(id, true).catch(() => ENC.get(id)); return { lista: e ? JN().vigente(L, k => e.loc[k]) : L }; }
    if (q.accion !== 'resolver') throw Object.assign(new Error(OFICINA), { codigo: 403 });
    const falla = m => { throw Object.assign(new Error(m), { codigo: 409 }); }, r = (await rpcR('audweb_revisar_lista', { p_id: id }) || []).find(x => x.id === q.id); if (!r) falla('Ese punto ya se revisó.');
    if (q.escogio === 'queda') { if (!await rpcR('audweb_revisar_dejar', { p_revisar: q.id })) falla('Ese punto ya se revisó.'); }
    else {
      if (!PARTES.has(r.parte) || /solo están en la oficina/.test(r.motivo || '')) falla('Ese punto se resuelve en la oficina.');
      const e = await traer(id, true); if (!e) falla('No encuentro esa auditoría.');
      await enFila(async () => { const a = e.loc; e.loc = pon1(e.loc, r.parte, JN().pon(e.loc[r.parte], r.camino || [], r.otra && 'v' in r.otra ? r.otra.v : undefined)); e.resuelve = q.id; try { await enviarP(e); } catch (x) { e.loc = a; e.resuelve = null; e.env = null; throw x; } finally { foto(e); guardaPend(); } });
    }
    const x = RED.lista.find(y => y.id === id); if (x) x.revisar = Math.max(0, (x.revisar || 1) - 1); return {};
  }
  const reintenta = () => { RED.nov = 0; window.dispatchEvent(new CustomEvent('auditos-mira')); };
  window.addEventListener('online', reintenta); window.addEventListener('offline', () => { RED.mal = true; banda(); });
  window.addEventListener('beforeunload', ev => { if (faltan().length && !RED.sale) { ev.preventDefault(); ev.returnValue = ''; } });
  document.addEventListener('click', async ev => {
    if (!ev.target.closest || !ev.target.closest('[data-w-descarta]')) return; const L = faltan().filter(e => e.fallo);
    confirmarERP('¿Descartar lo que no se guardó?', 'Esos cambios se pierden y se ve lo que hay guardado.', 'Descartar', async () => {
    L.forEach(e => { e.loc = e.srv; e.revisar = []; e.veces = 0; e.fallo = ''; e.env = null; e.ajeno = foto(e); }); guardaPend(); const E = window.MonterrosoAudEnc; if (E && E._Z) E._Z.estado = null; ir(S.vista, { sinHistorial: true });
    });
  });
  async function recuperar() {
    try { Object.keys(sessionStorage).filter(k => k.startsWith('auditos-web-pend:') && k !== llavePend()).forEach(k => sessionStorage.removeItem(k)); PEND = JSON.parse(sessionStorage.getItem(llavePend())) || {}; } catch (x) { PEND = {}; }
    for (const id of Object.keys(PEND)) { const e = await traer(id).catch(() => null); if (e) await enFila(() => enviarP(e)).catch(x => { if (!deRed(x)) { e.fallo = x.message; guardaPend(); } }); }
  }
  const ARCH = { L: new Map(), q: '', f: 'todos', cerradas: new Set(), marca: new Set(), firma: '', t: null, url: new Map(), blob: new WeakMap() };
  const TIPO_AR = { pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', txt: 'text/plain', csv: 'text/plain', xml: 'text/plain' };
  const igualAr = s => String(s || '').normalize('NFC').toLowerCase(), limpioAr = s => igualAr(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const privadoAr = r => { const t = limpioAr(r); return /(^|\/)(00\.[2-5]|06\.2|99)(\.|\s|\/|$)|confidencial|debida diligencia/.test(t) ? 'Lo confidencial se guarda solo en la oficina.' : /planilla|igss|sueldo|salari|laboral|aguinaldo|jornal|bono[ ._-]*14|bonificacion(es)?[ ._-]*incentivo|prestacion(?!(es)?[ ._-]+de[ ._-]+servicios?)|indemnizaci|finiquito|vacacion|renuncia|despido|emplead|trabajador|colaborador|pasaporte|curricul|hojas?[ ._-]+de[ ._-]+vida|antecedentes[ ._-]+(penal|polic)|horas[ ._-]+extra|comision(es)?[ ._-]+((del?|a|al|por)[ ._-]+)?vendedor|contratos?[ ._-]+((individual(es)?|de)[ ._-]+)*trabajo([^a-z]|$)|(boletas?|recibos?)[ ._-]+de[ ._-]+pago|recursos[ ._-]+humanos|(expedientes?|listados?|fichas?|datos|liquidacion(es)?|pagos?|recibos?|contratos?|anticipos?|prestamos?|retenciones)[ ._-]+((del?|a|al)[ ._-]+)?personal([^a-z]|$)|(^|[^a-z])(nominas?|dpis?|rr[ ._-]*hh)([^a-z]|$)/.test(t) ? 'Los documentos de personal (planillas, sueldos, IGSS, prestaciones, contratos de trabajo o DPI) se guardan solo en la oficina.' : ''; };
  const rutaDeCar = c => c && c.anio && c.carpeta ? [c.anio, c.carpeta, c.rel].filter(Boolean).join('/') : '';
  const raicesDe = d => [['auditoria', rutaDeCar(d.carpeta)], ['permanente', rutaDeCar(d.permanente)]].filter(x => x[1]);
  const activaAr = () => { const E = window.MonterrosoAudEnc; return (E && E.activa && E.activa()) || null; };
  async function traerArch(aid, ya) {
    const c = ARCH.L.get(aid); if (c && !ya && Date.now() - c.t < 20000) return c;
    const r = await rpc('audweb_archivos_lista', { p_id: aid }); if (!r) throw new Error('No encuentro esa auditoría.');
    const pend = new Map(r.subidas.filter(s => s.estado === 'lista').map(s => [s.archivo, s])), L = r.archivos.map(a => { const s = pend.get(a.id); if (!s) return a; pend.delete(a.id); return Object.assign({}, a, { tam: s.tam, modificado: s.en, web_por: s.quien, estado: 'baja' }); });
    pend.forEach(s => L.push({ id: s.archivo, raiz: s.raiz, carpeta: s.carpeta, nombre: s.nombre, tam: s.tam, modificado: s.en, web_por: s.quien, estado: 'baja', motivo: '' }));
    const o = { t: Date.now(), edita: r.edita, L, notas: r.subidas.filter(s => s.estado !== 'lista') }; ARCH.L.set(aid, o); return o;
  }
  async function hallarArch(ruta, fid) {
    const act = activaAr(), E = DATOS.lista.map(e => e.datos).sort((a, b) => (act && b.id === act.id) - (act && a.id === act.id)), k = igualAr(ruta);
    const mias = E.filter(d => raicesDe(d).some(([, r]) => k.startsWith(igualAr(r) + '/'))), orden = mias.concat(act ? E.filter(d => d.id === act.id && !mias.includes(d)) : []);
    for (const ya of [false, true]) for (const d of orden) {
      const L = (await traerArch(d.id, ya)).L, R = new Map(raicesDe(d)), x = (fid && L.find(y => y.id === fid)) || L.find(y => igualAr([R.get(y.raiz), y.carpeta, y.nombre].filter(Boolean).join('/')) === k);
      if (x) return Object.assign({ aid: d.id }, x);
    }
    throw new Error(privadoAr(ruta) ? 'Ese archivo está solo en la oficina.' : 'Ese archivo todavía no llega a la web. Si lo acaban de guardar en la oficina, espera un momento y vuelve a tocarlo.');
  }
  async function bajarArch(aid, id, accion) {
    const r = await rpc('audweb_archivo_abrir', { p_id: aid, p_archivo: id, p_accion: accion }); let q;
    try { q = await red(`${URL_N}/storage/v1/object/authenticated/audweb-archivos/${r.objeto.split('/').map(encodeURIComponent).join('/')}`, { headers: { apikey: LLAVE, Authorization: 'Bearer ' + NUBE.ses.a }, cache: 'no-store' }); } catch (e) { throw new Error('Sin conexión a internet.'); }
    if (!q.ok) throw new Error('La nube no dio el archivo: inténtalo otra vez.');
    const b = new Blob([await q.arrayBuffer()], { type: TIPO_AR[extDe(r.nombre)] || 'application/octet-stream' }); if (b.size !== Number(r.tam)) throw new Error('El archivo no bajó completo: inténtalo otra vez.');
    ARCH.blob.set(b, { aid, id }); return b;
  }
  const respArch = b => { const r = new Response(b, { status: 200, headers: { 'Content-Type': b.type } }); r.blob = async () => b; return r; };
  const crearUrl = URL.createObjectURL.bind(URL);
  URL.createObjectURL = b => { const u = crearUrl(b), x = ARCH.blob.get(b); if (x) ARCH.url.set(u, x); return u; };
  document.addEventListener('click', e => { const a = e.target && e.target.closest && e.target.closest('a[download][href^="blob:"]'), x = a && ARCH.url.get(a.href); if (x) rpc('audweb_archivo_abrir', { p_id: x.aid, p_archivo: x.id, p_accion: 'bajar' }).catch(() => {}); }, true);
  const guardarBlob = (b, nombre) => { const u = crearUrl(b), l = document.createElement('a'); l.href = u; l.download = nombre; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); };
  function abrirLiga(u) { const d = new URL(u, location.href); if (d.pathname !== '/api/archivo') { aviso(OFICINA, 5000); return; } const ruta = d.searchParams.get('ruta') || ''; verArch({ ruta, fid: d.searchParams.get('fid') || '', nombre: ruta.split('/').pop() }); }
  async function verArch(doc) {
    if (!doc) return;
    const f = abrirHoja(doc.nombre || 'Documento', `<div class="erp-hoja-cuerpo aud-ver">${htmlBarra('Abriendo ' + (doc.nombre || ''))}</div>`, '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ar-otra hidden>Abrir en otra pestaña</button><button type="button" class="m-btn m-btn-primario m-btn-sm" data-ar-baja disabled>Bajar</button>');
    f.querySelector('.erp-hoja').classList.add('erp-dc-hoja-ver'); const caja = f.querySelector('.aud-ver'), bot = f.querySelector('[data-ar-baja]'), otra = f.querySelector('[data-ar-otra]');
    try {
      const x = doc.aid ? doc : await hallarArch(doc.ruta, doc.fid), e = extDe(x.nombre); if (x.estado === 'oficina') throw new Error('Ese archivo está solo en la oficina.');
      const baja = async () => { bot.disabled = true; try { guardarBlob(await bajarArch(x.aid, x.id, 'bajar'), x.nombre); ARCH.L.delete(x.aid); } catch (y) { aviso(y.message, 7000); } bot.disabled = false; };
      bot.disabled = false; bot.addEventListener('click', baja);
      if (!/^(pdf|jpe?g|png|webp|txt|csv|xml)$/.test(e)) { caja.innerHTML = `<div class="w-ar-sin">${chipArch(x.nombre)}<p>${/^(docx?|rtf|odt)$/.test(e) ? 'Word se baja, se trabaja y se vuelve a subir como versión nueva.' : /^(xls[xmb]?|ods)$/.test(e) ? 'Excel se baja, se trabaja y se vuelve a subir como versión nueva.' : 'Este tipo de archivo no se ve aquí: tócalo en «Bajar».'}</p></div>`; return; }
      const b = await bajarArch(x.aid, x.id, 'ver'); if (!f.isConnected) return;
      const u = crearUrl(b), iv = setInterval(() => { if (!f.isConnected) { clearInterval(iv); setTimeout(() => URL.revokeObjectURL(u), 60000); } }, 2000);
      if (e === 'pdf') { caja.innerHTML = `<iframe class="aud-ver-pdf" src="${u}" title="${esc(x.nombre)}"></iframe>`; otra.hidden = false; otra.addEventListener('click', () => abrirV(u, '_blank')); }
      else if (/^(txt|csv|xml)$/.test(e)) { const buf = await b.arrayBuffer(); let t = new TextDecoder('utf-8').decode(buf); if (t.includes('\ufffd')) t = new TextDecoder('windows-1252').decode(buf); caja.innerHTML = `<pre class="w-ar-texto" tabindex="0">${esc(t.slice(0, 300000))}</pre>${t.length > 300000 ? '<p class="m-texto-suave">Se muestra el principio: bájalo para verlo completo.</p>' : ''}`; }
      else caja.innerHTML = `<img class="aud-ver-img" src="${u}" alt="${esc(x.nombre)}">`;
    } catch (x) { caja.innerHTML = `<p class="erp-rtu-avisos">${esc(x.message)}</p>`; }
  }
  const huellaAr = async f => [...new Uint8Array(await crypto.subtle.digest('SHA-256', await f.arrayBuffer()))].map(n => n.toString(16).padStart(2, '0')).join('');
  const mandarAr = (objeto, file, avance) => new Promise((ok, mal) => {
    const x = new XMLHttpRequest(); x.open('POST', `${URL_N}/storage/v1/object/audweb-archivos/${objeto.split('/').map(encodeURIComponent).join('/')}`);
    x.setRequestHeader('apikey', LLAVE); x.setRequestHeader('Authorization', 'Bearer ' + NUBE.ses.a); x.setRequestHeader('Content-Type', 'application/octet-stream');
    x.upload.onprogress = e => { if (avance && e.lengthComputable) avance(Math.round(e.loaded / e.total * 100)); }; x.onerror = () => mal(new Error('Se cortó la conexión: inténtalo otra vez.'));
    x.onload = () => x.status < 300 || x.status === 409 || /duplicate|already exists/i.test(x.responseText) ? ok() : mal(new Error('La nube no recibió el archivo: inténtalo otra vez.')); x.send(file);
  });
  const aquiAr = t => { const d = new Date(t); return new Date(d - d.getTimezoneOffset() * 60000).toISOString(); };
  async function subirUno(aid, raiz, carpeta, nombre, file, op) {
    op = op || {}; const no = privadoAr(carpeta + '/' + nombre); if (no) throw new Error(no); if (file.size > 52428800) throw new Error('Pesa más de 50 MB: súbelo en la oficina.');
    if (op.avance) op.avance(0); const sha = await huellaAr(file), clave = crypto.randomUUID(), pide = como => rpc('audweb_subida_pedir', { p_id: aid, p_clave: clave, p_raiz: raiz, p_carpeta: carpeta, p_nombre: nombre, p_tam: file.size, p_sha: sha, p_como: como });
    let r = await pide(op.como || 'preguntar');
    if (r.estado === 'distinto') {
      const d = activaDe(aid), base = new Map(raicesDe(d)).get(raiz), q = op.ctx || {}, hace = q.todos || await preguntarRepetido({ como: r.como, tam: r.tam, fecha: r.fecha && aquiAr(r.fecha), ruta: [base, carpeta, r.como].filter(Boolean).join('/') }, { size: file.size, lastModified: file.lastModified && Date.parse(aquiAr(file.lastModified)) }, q);
      if (hace === 'no') return null; r = await pide(hace);
    }
    if (r.estado === 'subir') { await vigente(); await mandarAr(r.objeto, file, op.avance); await rpc('audweb_subida_lista', { p_clave: clave }); }
    ARCH.L.delete(aid); return { id: r.archivo, nombre: r.nombre, carpeta: r.carpeta, estado: r.estado };
  }
  const activaDe = aid => (DATOS.lista.find(e => e.datos.id === aid) || { datos: {} }).datos;
  async function subirArch(car, sub, nombre, file) {
    const act = activaAr(), k = igualAr(rutaDeCar(car)), E = DATOS.lista.map(e => e.datos).sort((a, b) => (act && b.id === act.id) - (act && a.id === act.id)); let va = null;
    for (const d of E) { const r = raicesDe(d).find(x => igualAr(x[1]) === k); if (r) { va = [d, r[0]]; break; } } if (!va) throw new Error('esta auditoría no tiene carpeta en la oficina');
    const r = await subirUno(va[0].id, va[1], String(sub || ''), nombre, file); if (!r) return null; refrescarAr();
    return { ruta: [rutaDeCar(car), r.carpeta, r.nombre].filter(Boolean).join('/'), fid: r.id, nombre: r.nombre, tam: file.size, en: new Date().toISOString() };
  }
  async function irCarpeta(anio, carpeta, rel) { const a = activaAr(); let de = ''; if (a) for (const [z, r] of raicesDe(activaDe(a.id))) { const t = [anio, carpeta, rel].filter(Boolean).join('/'); if (igualAr(t + '/').startsWith(igualAr(r) + '/')) de = (z === 'permanente' ? 'Archivo permanente' : '') + (t.length > r.length ? '/' + t.slice(r.length + 1) : ''); } ARCH.q = ''; ARCH.f = 'todos'; ARCH.ve = de.replace(/^\//, ''); ir('aud-archivos'); }

  const nomCar = x => (x.raiz === 'permanente' ? 'Archivo permanente' + (x.carpeta ? '/' + x.carpeta : '') : x.carpeta) || 'En la carpeta principal';
  const CHIP_AR = { pendiente: ['Subiendo de la oficina', 'La oficina lo está mandando a la web'], baja: ['Falta que baje a la oficina', 'Ya está guardado en la web; baja solo cuando la oficina esté encendida'], oficina: ['Solo en la oficina', ''] };
  const MOT_AR = { planilla: 'Los documentos de personal no salen de la oficina: planillas, sueldos, IGSS, prestaciones, contratos de trabajo o DPI', grande: 'Pesa más de 50 MB', espacio: 'No hay espacio en la web: avisa a administración' };
  const abreAr = x => x.estado !== 'oficina' && (x.estado !== 'pendiente' || x.al_dia !== undefined);
  const BAJO_AR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const OJO_AR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></svg>', BAJA_AR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7.5 11 12 15.5 16.5 11M5 19.5h14"/></svg>';
  function filaAr(x, edita) {
    const c = CHIP_AR[x.estado], si = abreAr(x), m = x.motivo && MOT_AR[x.motivo];
    return `<li class="w-ar-fila" data-ar="${esc(x.id)}">${si ? `<label class="w-ar-marca"><input type="checkbox" data-ar-marca ${ARCH.marca.has(x.id) ? 'checked' : ''}><span class="sr-only">Marcar ${esc(x.nombre)}</span></label>` : '<span class="w-ar-marca" aria-hidden="true"></span>'}${chipArch(x.nombre)}<span class="w-ar-n"><b>${esc(x.nombre)}</b><small>${esc([pesoArch(x.tam), hora(x.modificado), x.web_por ? 'Lo subió ' + x.web_por : ''].filter(Boolean).join(' · '))}</small>${c ? `<span class="aud-chip${x.estado === 'baja' ? ' medio' : ''}" title="${esc(m || c[1])}">${esc(c[0])}${m ? ' · ' + esc(m) : ''}</span>` : ''}</span>
      <span class="w-ar-acc">${si ? `<button type="button" class="m-icono-btn" data-ar-ver title="Ver" aria-label="Ver ${esc(x.nombre)}">${OJO_AR}</button><button type="button" class="m-icono-btn" data-ar-bajar title="Bajar" aria-label="Bajar ${esc(x.nombre)}">${BAJA_AR}</button>` : ''}${si ? `<details class="erp-acc-mas"><summary class="m-btn m-btn-secundario m-btn-sm" title="Más acciones" aria-label="Más acciones de ${esc(x.nombre)}">Más${BAJO_AR}</summary><div class="erp-acc-mas-l">${edita ? '<button type="button" data-ar-nueva title="Sube el archivo ya trabajado en lugar de este">Subir versión nueva</button>' : ''}<button type="button" data-ar-mov title="Quién lo abrió, lo bajó y lo subió">Movimientos</button></div></details>` : ''}</span></li>`;
  }
  const filtraAr = L => { const q = limpioAr(ARCH.q).split(/\s+/).filter(Boolean); return L.filter(x => (ARCH.f === 'todos' || (ARCH.f === 'baja' ? x.estado === 'baja' : ARCH.f === 'pendiente' ? x.estado === 'pendiente' : x.estado === 'oficina')) && q.every(t => limpioAr(nomCar(x) + ' ' + x.nombre + ' ' + (x.web_por || '')).includes(t))); };
  function listaAr(d) {
    const V = filtraAr(d.L), G = new Map(); V.forEach(x => { const n = nomCar(x); if (!G.has(n)) G.set(n, []); G.get(n).push(x); });
    if (!V.length) return d.L.length ? vacio('No hay archivos con ese filtro', 'Cambia lo que buscas o toca «Todos».') : vacio('Todavía no hay archivos', d.edita ? 'Lo que se guarde en la carpeta de la oficina aparece aquí solo. También puedes subir uno.' : 'Lo que se guarde en la carpeta de la oficina aparece aquí solo.');
    return [...G].sort((a, b) => a[0].localeCompare(b[0], 'es', { numeric: true })).map(([n, L]) => `<details class="w-ar-g" data-ar-g="${esc(n)}" ${ARCH.cerradas.has(n) && !ARCH.q ? '' : 'open'}><summary><span>${esc(n.split('/').join(' › '))}</span><em>${L.length}</em>${BAJO_AR}</summary><ul>${L.map(x => filaAr(x, d.edita)).join('')}</ul></details>`).join('');
  }
  function barraAr(d) {
    const V = filtraAr(d.L).filter(abreAr), n = d.L.filter(x => ARCH.marca.has(x.id) && abreAr(x)).length, todas = V.length && V.every(x => ARCH.marca.has(x.id));
    return V.length < 2 && !n ? '' : `<label class="w-ar-todas"><input type="checkbox" data-ar-todas ${todas ? 'checked' : ''}><span>Marcar ${V.length === d.L.filter(abreAr).length ? 'todos' : 'los que se ven'}</span></label>${n ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ar-varios>Bajar ${n === 1 ? 'el marcado' : 'los ' + n + ' marcados'}</button>` : ''}`;
  }
  const cabezaAr = d => { const n = k => d.L.filter(x => x.estado === k).length, F = [['todos', 'Todos', d.L.length], ['baja', 'Falta que bajen', n('baja')], ['pendiente', 'Subiendo', n('pendiente')], ['oficina', 'Solo en la oficina', n('oficina')]].filter(x => x[0] === 'todos' || x[2] || ARCH.f === x[0]); return F.length > 1 ? `<div class="erp-chips" role="group" aria-label="Filtrar archivos">${F.map(([k, t, c]) => `<button type="button" class="m-chip" data-ar-f="${k}" aria-pressed="${ARCH.f === k}">${t} · ${c}</button>`).join('')}</div>` : ''; };
  const notasAr = d => d.notas.map(s => `<p class="erp-rtu-avisos w-ar-nota"><b>${esc(s.nombre)}</b> ${esc((s.resultado || {}).aviso || '')}${s.estado === 'fallo' ? ` <button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ar-fallo="${esc(s.clave)}" data-ar-nom="${esc(s.nombre)}">Bajar el que subí</button>` : ''}</p>`).join('');
  function redibAr(cn, d, todo) {
    const firma = JSON.stringify([d.edita, d.L, d.notas, ARCH.f, ARCH.q]); if (!todo && ARCH.firma === firma) return; ARCH.firma = firma;
    const y = window.scrollY, pon = (s, h) => { const e = cn.querySelector(s); if (e && e.innerHTML !== h) e.innerHTML = h; }; pon('[data-ar-notas]', notasAr(d)); pon('[data-ar-chips]', cabezaAr(d)); pon('[data-ar-lista]', listaAr(d)); pon('[data-ar-barra]', barraAr(d));
    const b = cn.querySelector('[data-ar-busca]'); if (b) b.hidden = d.L.length <= 10 && !ARCH.q; const s = cn.querySelector('[data-ar-subir]'); if (s) s.hidden = !d.edita; if (window.scrollY !== y) window.scrollTo(0, y);
  }
  async function refrescarAr(ya) {
    const a = activaAr(), cn = $('contenido'); if (S.vista !== 'aud-archivos' || !a || cn.dataset.arAud !== a.id || !cn.querySelector('[data-ar-lista]')) return;
    try { const d = await traerArch(a.id, ya !== false); if (S.vista === 'aud-archivos' && cn.dataset.arAud === a.id && !cn.querySelector('.erp-acc-mas[open]')) redibAr(cn, d); } catch (e) { void e; }
  }
  function pulsoAr() { clearTimeout(ARCH.t); const a = activaAr(); if (S.vista !== 'aud-archivos' || !a) return; const d = ARCH.L.get(a.id), prisa = !d || d.L.some(x => x.estado === 'baja' || x.estado === 'pendiente'); ARCH.t = setTimeout(async () => { if (!document.hidden) await refrescarAr(true); pulsoAr(); }, CFG.cada || (prisa ? 10000 : 45000)); }
  window.addEventListener('auditos-mira', () => { if (S.yo) refrescarAr(true); });
  async function pintarArch() {
    const cn = $('contenido'), a = activaAr(); ARCH.firma = '';
    if (!a) { cn.innerHTML = encabezado('AuditOS', 'Archivos') + vacio('Abre una auditoría', 'En «Mis auditorías» toca «Abrir» y aquí verás sus archivos.'); return; }
    if (cn.dataset.arAud !== a.id) { ARCH.marca.clear(); ARCH.q = ''; ARCH.f = 'todos'; } cn.dataset.arAud = a.id; const d0 = activaDe(a.id);
    cn.innerHTML = encabezado(a.nombre || a.entidad, 'Archivos', '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-ar-subir hidden>Subir archivos</button>') + `<div class="aud-app w-ar">${raicesDe(d0).length ? '' : '<p class="erp-rtu-avisos">Esta auditoría todavía no tiene carpeta en la oficina: se crea allá, en «Mis auditorías».</p>'}<div data-ar-notas></div><div class="w-ar-filtros"><div data-ar-chips></div><label class="erp-buscar-local" data-ar-busca hidden><span class="sr-only">Buscar archivo</span><input type="search" data-ar-q placeholder="Nombre o carpeta" value="${esc(ARCH.q)}"></label></div><div class="w-ar-barra" data-ar-barra></div><div data-ar-lista>${htmlBarra('Cargando archivos')}</div><p class="m-texto-suave">Lo que se guarda en la oficina llega aquí solo, y lo que subes aquí baja solo a su carpeta. Desde la web nada se borra. Debida diligencia, independencia, propuesta, contrato, facturación y lo confidencial no se muestran.</p><p><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ar-movs>Ver movimientos</button></p></div>`;
    try { const d = await traerArch(a.id, true); if (S.vista !== 'aud-archivos' || cn.dataset.arAud !== a.id) return; redibAr(cn, d, true); if (ARCH.ve) { const t = ARCH.ve; ARCH.ve = ''; const g = [...cn.querySelectorAll('[data-ar-g]')].find(x => igualAr(x.dataset.arG).startsWith(igualAr(t))); if (g) { g.open = true; g.scrollIntoView({ block: 'start' }); } else aviso('Esa carpeta todavía no tiene archivos en la web.', 5000); } } catch (x) { const l = cn.querySelector('[data-ar-lista]'); if (l) l.innerHTML = vacio('No se pudo abrir', x.message); }
    pulsoAr();
  }
  const datosAr = () => ARCH.L.get(($('contenido').dataset || {}).arAud) || { L: [], notas: [] };
  async function variosAr(b) {
    const aid = $('contenido').dataset.arAud, L = datosAr().L.filter(x => ARCH.marca.has(x.id) && abreAr(x)); if (!L.length) return;
    if (L.reduce((n, x) => n + Number(x.tam), 0) > 200 * 1048576) { aviso('Juntos pesan más de 200 MB: marca menos.', 6000); return; } b.disabled = true; const t = b.textContent;
    try {
      if (L.length === 1) guardarBlob(await bajarArch(aid, L[0].id, 'bajar'), L[0].nombre);
      else { await cargarScript('/app/lib/jszip/jszip.min.js'); const z = new window.JSZip(); let n = 0; for (const x of L) { b.textContent = `Bajando ${++n} de ${L.length}`; z.file(nomCar(x) + '/' + x.nombre, await bajarArch(aid, x.id, 'bajar')); } guardarBlob(await z.generateAsync({ type: 'blob' }), `Archivos ${(activaDe(aid).nombre || 'auditoría').replace(/[\\/:*?"<>|]+/g, ' ')}.zip`); }
      ARCH.marca.clear(); ARCH.L.delete(aid); redibAr($('contenido'), await traerArch(aid, true), true);
    } catch (x) { aviso(x.message, 7000); } if (b.isConnected) { b.disabled = false; b.textContent = t; }
  }
  async function movAr(x) {
    const aid = $('contenido').dataset.arAud, f = abrirHoja(x ? 'Movimientos · ' + x.nombre : 'Movimientos', `<div class="erp-hoja-cuerpo">${htmlBarra('Cargando movimientos')}</div>`), c = f.querySelector('.erp-hoja-cuerpo'), T = { ver: 'lo abrió', bajar: 'lo bajó', subir: 'lo subió' };
    try {
      const L = await rpc('audweb_archivo_movimientos', { p_id: aid, p_archivo: x ? x.id : null }); if (!L.length) { c.innerHTML = vacio('Sin movimientos', 'Aquí queda quién abre, baja y sube desde la web.'); return; }
      const fil = q => L.filter(m => limpioAr([m.quien, T[m.accion], m.nombre, hora(m.en)].join(' ')).includes(limpioAr(q))).map(m => `<li><b>${esc(m.quien || 'Sin nombre')} ${T[m.accion]}</b><small>${esc((x ? '' : m.nombre + ' · ') + hora(m.en))}</small></li>`).join('') || '<li>Nada con ese texto.</li>';
      c.innerHTML = `${L.length > 10 ? '<label class="erp-buscar-local"><span class="sr-only">Buscar movimiento</span><input type="search" placeholder="Persona, archivo o fecha"></label>' : ''}<ul class="w-ar-movs">${fil('')}</ul>`; const q = c.querySelector('input'); if (q) q.addEventListener('input', () => { c.querySelector('ul').innerHTML = fil(q.value); });
    } catch (y) { c.innerHTML = `<p class="erp-rtu-avisos">${esc(y.message)}</p>`; }
  }
  const escogerAr = (varios, fn) => { const i = document.createElement('input'); i.type = 'file'; i.multiple = varios; i.accept = '.pdf,.xls,.xlsx,.xlsm,.xlsb,.csv,.xml,.zip,.rar,.7z,.jpg,.jpeg,.png,.heic,.heif,.tif,.tiff,.webp,.txt,.rtf,.doc,.docx,.odt,.ods,.ppt,.pptx,.msg,.eml'; i.addEventListener('change', () => { if (i.files.length) fn([...i.files]); }); i.click(); };
  function nuevaAr(x) {
    const aid = $('contenido').dataset.arAud; escogerAr(false, async ([file]) => {
      const e1 = extDe(x.nombre), e2 = extDe(file.name); if (e1 !== e2) { aviso(`Este es ${e1.toUpperCase()} y escogiste ${e2.toUpperCase()}: súbelo con «Subir archivos».`, 7000); return; }
      const va = async como => { aviso('Subiendo ' + x.nombre + '…', 60000); try { const r = await subirUno(aid, x.raiz, x.carpeta, x.nombre, file, { como }); aviso(!r ? 'No se subió.' : r.estado === 'ya estaba' ? 'Es igual al que ya está: no se repitió.' : 'Listo: baja solo a la oficina. La versión anterior se guarda allá.', 6000); await refrescarAr(true); } catch (y) { aviso('No se pudo subir: ' + y.message, 9000); } };
      const hoy = (await traerArch(aid, true).catch(() => datosAr())).L.find(y => y.id === x.id); va(hoy && hoy.viejo ? 'preguntar' : 'reemplazar');
    });
  }
  function subirAr(FS) {
    const aid = $('contenido').dataset.arAud, d0 = activaDe(aid), R = raicesDe(d0), de = datosAr().L, OP = []; if (!R.length) { aviso('Esta auditoría todavía no tiene carpeta en la oficina.', 6000); return; }
    R.forEach(([z]) => { const fijas = z === 'permanente' ? CFG.permanente || [] : (d0.carpeta || {}).v === 2 ? CFG.carpetas || [] : [], L = [...new Set(['', ...fijas, ...de.filter(x => x.raiz === z).map(x => x.carpeta)])].filter(c => !privadoAr(c)).sort((p, q) => p.localeCompare(q, 'es', { numeric: true })); L.forEach(c => OP.push([z + '|' + c, nomCar({ raiz: z, carpeta: c }).split('/').join(' › ')])); });
    const F = (FS || []).map(file => ({ file, st: '' })), f = abrirHoja('Subir archivos', `<div class="erp-hoja-cuerpo w-ar-subir"><div class="m-campo"><label for="arCar">¿En qué carpeta?</label><select class="m-entrada" id="arCar"><option value="">Escoge la carpeta</option>${OP.map(([k, t]) => `<option value="${esc(k)}">${esc(t)}</option>`).join('')}</select></div><button type="button" class="w-ar-zona" data-ar-esc><b>Escoger archivos</b><small>O suéltalos aquí. Hasta 50 MB cada uno.</small></button><ul class="w-ar-cola" data-ar-cola aria-live="polite"></ul></div>`, '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-ar-va disabled>Subir</button>');
    const cola = f.querySelector('[data-ar-cola]'), va = f.querySelector('[data-ar-va]'), car = f.querySelector('#arCar'), zona = f.querySelector('[data-ar-esc]'); let corre = false;
    const pinta = () => { cola.innerHTML = F.map((x, i) => `<li data-e="${x.e || ''}">${chipArch(x.file.name)}<span class="w-ar-n"><b>${esc(x.file.name)}</b><small>${esc(pesoArch(x.file.size) + (x.st ? ' · ' + x.st : ''))}</small></span>${corre || x.e === 'ok' ? '' : `<button type="button" class="m-icono-btn" data-ar-fuera="${i}" aria-label="Quitar ${esc(x.file.name)} de la lista" title="Quitar de la lista"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`}</li>`).join(''); const n = F.filter(x => x.e !== 'ok').length; va.disabled = corre || !n || !car.value; va.textContent = n > 1 ? `Subir ${n} archivos` : 'Subir'; };
    const mas = L => { L.forEach(file => { if (!F.some(x => x.file.name === file.name && x.file.size === file.size)) F.push({ file, st: '' }); }); pinta(); };
    zona.addEventListener('click', () => escogerAr(true, mas)); ['dragover', 'dragleave', 'drop'].forEach(t => zona.addEventListener(t, e => { e.preventDefault(); zona.classList.toggle('sobre', t === 'dragover'); if (t === 'drop') mas([...e.dataTransfer.files]); }));
    car.addEventListener('change', pinta); cola.addEventListener('click', e => { const b = e.target.closest('[data-ar-fuera]'); if (b && !corre) { F.splice(+b.dataset.arFuera, 1); pinta(); } });
    va.addEventListener('click', async () => {
      const [z, c] = [car.value.split('|')[0], car.value.slice(car.value.indexOf('|') + 1)], L = F.filter(x => x.e !== 'ok'), ctx = { quedan: L.length }; corre = true; car.disabled = true; zona.disabled = true;
      for (const x of L) { ctx.quedan--; x.e = ''; x.st = 'Subiendo'; pinta(); try { const r = await subirUno(aid, z, c, x.file.name, x.file, { ctx, avance: p => { x.st = p ? `Subiendo ${p} %` : 'Preparando'; const s = cola.children[F.indexOf(x)]; if (s) s.querySelector('small').textContent = pesoArch(x.file.size) + ' · ' + x.st; } }); x.e = 'ok'; x.st = !r ? 'No se subió' : r.estado === 'ya estaba' ? 'Ya estaba igual' : r.nombre !== x.file.name ? `Listo: quedó como «${r.nombre}»` : 'Listo: baja solo a la oficina'; } catch (y) { x.e = 'mal'; x.st = y.message; } }
      corre = false; if (f.isConnected) { car.disabled = false; zona.disabled = false; pinta(); } refrescarAr(true);
    }); pinta();
  }
  $('contenido').addEventListener('click', e => {
    if (S.vista !== 'aud-archivos') return; const t = e.target, cn = $('contenido'), fila = t.closest('[data-ar]'), x = fila && datosAr().L.find(y => y.id === fila.dataset.ar), es = s => t.closest(s), aid = cn.dataset.arAud; let b;
    if ((b = es('[data-ar-f]'))) { ARCH.f = b.dataset.arF; redibAr(cn, datosAr()); const c = cn.querySelector(`[data-ar-f="${ARCH.f}"]`); if (c) c.focus({ preventScroll: true }); }
    else if (es('[data-ar-subir]')) subirAr(); else if (es('[data-ar-movs]')) movAr(null); else if ((b = es('[data-ar-varios]'))) variosAr(b);
    else if ((b = es('[data-ar-fallo]'))) bajarArch(aid, b.dataset.arFallo, 'bajar').then(z => guardarBlob(z, b.dataset.arNom)).catch(y => aviso(y.message, 7000));
    else if (x && es('[data-ar-ver]')) verArch(Object.assign({ aid }, x)); else if (x && (b = es('[data-ar-bajar]'))) { b.disabled = true; bajarArch(aid, x.id, 'bajar').then(z => { guardarBlob(z, x.nombre); ARCH.L.delete(aid); traerArch(aid, true).catch(() => {}); }).catch(y => aviso(y.message, 7000)).finally(() => { b.disabled = false; }); }
    else if (x && es('[data-ar-nueva]')) { es('details').open = false; nuevaAr(x); } else if (x && es('[data-ar-mov]')) { es('details').open = false; movAr(x); }
  });
  $('contenido').addEventListener('change', e => {
    const t = e.target, cn = $('contenido'); if (S.vista !== 'aud-archivos') return;
    if (t.matches('[data-ar-marca]')) { const id = t.closest('[data-ar]').dataset.ar; if (t.checked) ARCH.marca.add(id); else ARCH.marca.delete(id); cn.querySelector('[data-ar-barra]').innerHTML = barraAr(datosAr()); }
    if (t.matches('[data-ar-todas]')) { filtraAr(datosAr().L).filter(abreAr).forEach(x => { if (t.checked) ARCH.marca.add(x.id); else ARCH.marca.delete(x.id); }); cn.querySelectorAll('[data-ar-marca]').forEach(c => { c.checked = ARCH.marca.has(c.closest('[data-ar]').dataset.ar); }); cn.querySelector('[data-ar-barra]').innerHTML = barraAr(datosAr()); const n = cn.querySelector('[data-ar-todas]'); if (n) n.focus({ preventScroll: true }); }
  });
  $('contenido').addEventListener('input', e => { if (S.vista === 'aud-archivos' && e.target.matches('[data-ar-q]')) { ARCH.q = e.target.value; redibAr($('contenido'), datosAr()); } });
  $('contenido').addEventListener('toggle', e => { const g = e.target; if (g.matches && g.matches('[data-ar-g]') && !ARCH.q) { if (g.open) ARCH.cerradas.delete(g.dataset.arG); else ARCH.cerradas.add(g.dataset.arG); } }, true);
  async function contestar(op, x) {
    const ahora = new Date().toISOString();
    if (op === 'yo') return { yo: { email: S.yo.email, jefe: S.yo.jefe, puede: true, externo: false }, parche: true };
    if (op === 'leer') {
      if (x.tabla === 'aud_auditorias') { try { await cargarLista(); } catch (y) { if (!DATOS.lista.length || y.codigo !== 0) throw y; } return { data: DATOS.lista.map(e => copia(e.datos)).filter(a => !x.cliente_id || String(a.cliente_id) === String(x.cliente_id)) }; }
      if (x.tabla === 'aud_estado') {
        const L = DATOS.lista.filter(e => (!x.auditoria_id || e.datos.id === x.auditoria_id) && (!x.cliente_id || String(e.datos.cliente_id) === String(x.cliente_id))), out = [];
        for (const e of L) { const r = await traer(e.datos.id); if (!r) continue; out.push({ id: e.datos.id, cliente_id: String(e.datos.cliente_id), auditoria_id: e.datos.id, S: copia(r.loc), actualizado_en: r.token, actualizado_por: r.por }); }
        return { data: out };
      }
      if (x.tabla === 'aud_config') { const c = await biblio('conf'); return { data: [...(Array.isArray(c) ? c : []), ...DATOS.cfg.values()].map(copia) }; }
      return { data: [] };
    }
    if (op === 'guardar') {
      const f = x.fila || {};
      if (x.tabla === 'aud_config' && /^activa(-i)?:/.test(String(f.clave || ''))) { const g = Object.assign({}, f, { actualizado_en: ahora }); DATOS.cfg.set(f.clave, g); try { sessionStorage.setItem('auditos-web-cfg', JSON.stringify([...DATOS.cfg.values()])); } catch (e) { void e; } return { data: copia(g) }; }
      if (x.tabla === 'aud_estado') return guardarEnc(x);
      throw Object.assign(new Error(OFICINA), { codigo: 403 });
    }
    if (op === 'web') return webOp(x);
    if (op === 'permisos') return { usuarios: {}, externos: {} };
    if (op === 'historia') return { data: [] };
    if (op === 'antes') return { carpetas: [] };
    if (op === 'listar') return { existe: false, archivos: [] };
    throw Object.assign(new Error(OFICINA), { codigo: 403 });
  }
  const resp = (o, st) => new Response(JSON.stringify(o), { status: st || 200, headers: { 'Content-Type': 'application/json' } });
  const BIB = new Map(), biblio = n => { if (!BIB.has(n)) { const p = rpc('audweb_biblioteca_ver', { p_nombre: n }); BIB.set(n, p); p.catch(() => BIB.delete(n)); } return BIB.get(n); };
  window.fetch = async (u, op) => {
    const d = new URL(typeof u === 'string' ? u : u.url, location.href); if (d.origin !== location.origin) return red(u, op);
    if (d.pathname === '/api/auditos') {
      let q = {}; try { q = JSON.parse((op && op.body) || '{}'); } catch (e) { q = {}; }
      try { return resp(await contestar(q.op, q)); } catch (e) { if (e.codigo === 401) salir(e.message); return resp({ error: e.message }, e.codigo || 503); }
    }
    if (d.pathname === '/api/archivo') { try { const x = await hallarArch(d.searchParams.get('ruta'), d.searchParams.get('fid')), b = await bajarArch(x.aid, x.id, 'ver'); return respArch(b); } catch (e) { return resp({ error: e.message }, 404); } }
    if (d.pathname.startsWith('/api/')) return resp({ error: OFICINA }, 403);
    if (/^\/app\/auditos-datos\/(modelos|plantillas)\//.test(d.pathname)) { aviso('Los formatos para llenar se bajan en la oficina.', 5000); return resp({ error: 'Los formatos para llenar se bajan en la oficina.' }, 403); }
    const b = /^\/app\/auditos-datos\/([a-z-]+)\.json$/.exec(d.pathname);
    if (b) {
      try { const v = await biblio(b[1]); return v == null ? resp({ error: 'No está en la biblioteca.' }, 404) : resp(v); } catch (e) { return resp({ error: e.message }, e.codigo || 503); }
    }
    return red(u, op);
  };
  const abrirV = window.open.bind(window);
  window.open = (u, ...r) => { if (/^\/api\//.test(String(u || ''))) { abrirLiga(u); return null; } return abrirV(u, ...r); };
  document.addEventListener('click', e => { const a = e.target && e.target.closest && e.target.closest('a[href^="/api/"], a[href*="/api/archivo"]'); if (a) { e.preventDefault(); e.stopPropagation(); abrirLiga(a.getAttribute('href')); } }, true);

  const AU = () => window.MonterrosoAuditos;
  const gruposDe = () => AU().grupos().map(g => g.modo === 'auditos' && g.grupo === 'Este cliente' ? Object.assign({}, g, { items: g.items.concat([{ id: 'aud-archivos', txt: 'Archivos', ico: 'documentos', permiso: 'auditos' }]) }) : g), itemDe = id => gruposDe().flatMap(g => g.items).find(i => i.id === id);
  const SIN_WEB = new Set(['aud-propuestas', 'aud-propcli', 'aud-horas', 'aud-legal', 'aud-indep', 'aud-expedientes', 'aud-planilla', 'aud-portal', 'aud-mesa', 'aud-confidencial', 'aud-tarifario', 'aud-ddc', 'aud-nube', 'aud-nubetodo', 'aud-quien', 'aud-firma', 'aud-mandato', 'aud-log', 'aud-sug']), NO_WEB = { 'aud-sug': ['Se ve en la oficina', 'Los permisos y licencias se revisan contra la carpeta completa del cliente, que está en la oficina.'], 'aud-log': ['Se ve en la oficina', 'La bitácora completa se guarda en la oficina.'] };
  const hermanasDe = () => AU().hermanas().map(f => f.filter(([v]) => !SIN_WEB.has(v)));
  const htmlHermanas = () => { const f = hermanasDe().find(l => l.some(([v]) => v === S.vista)); return !f || f.length < 2 ? '' : `<nav class="erp-procesos erp-hermanas" role="tablist" aria-label="Partes de esta pantalla">${f.map(x => `<button type="button" role="tab" aria-selected="${x[0] === S.vista}" data-herm="${x[0]}" data-herm-sub=""><span>${esc(x[2])}</span></button>`).join('')}</nav>`; };
  const encabezado = (et, titulo, boton) => `<div class="m-encabezado-pantalla"><div><span class="m-etiqueta">${esc(et)}</span><span class="erp-enc-tit"><b>${esc(titulo)}</b></span></div>${boton || ''}</div>${htmlHermanas()}`;

  function pintarMenu() {
    const menu = $('menu'), modo = S.modo; menu.innerHTML = '';
    
    let n = 0;
    gruposDe().filter(g => g.modo === modo).forEach(g => {
      const v = g.items.filter(i => i.enMenu !== false && !i.soloJefes && !SIN_WEB.has(i.id)); if (!v.length) return; n++;
      const t = document.createElement('div'); t.className = 'm-grupo'; t.textContent = g.grupo; menu.appendChild(t);
      v.forEach(i => {
        const a = document.createElement('a'); a.href = '#' + i.id; a.dataset.vista = i.id; a.style.setProperty('--ico-c', 'var(--ico-' + ((n - 1) % 8 + 1) + ')');
        a.innerHTML = svg(ICONOS[i.ico] || ICONOS.documentos) + '<span class="m-txt">' + esc(i.txt) + '</span>' + FLECHA;
        a.addEventListener('click', ev => { if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return; ev.preventDefault(); ir(i.id); });
        menu.appendChild(a);
      });
    });
    AU().alPintarMenu(menu, modo);
    marcar();
  }
  function marcar() { const it = itemDe(S.vista), act = (it && it.padre) || S.vista; $('menu').querySelectorAll('a[data-vista]').forEach(a => a.dataset.vista === act ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); AU().marcar($('menu'), S.vista); }
  function cerrarMenu() { const app = $('vApp'); app.removeAttribute('data-menu-abierto'); $('velo').classList.remove('ver'); $('bmMenu').setAttribute('aria-expanded', 'false'); }
  function ir(vista, op) {
    op = op || {}; cerrarMenu(); const P = Object.assign({}, AU().pantallas(), { 'aud-archivos': pintarArch });
    if (!P[vista]) { aviso(OFICINA, 4000); return; }
    const misma = vista === S.vista && op.pintado !== true; S.vista = vista; if (!misma) { QU.ancla = null; $('contenido').style.minHeight = ''; }
    const it = itemDe(vista), g = gruposDe().find(x => x.items.some(i => i.id === vista)), m = it && it.ambos ? AU().modoAmbos(S.modo) : g ? g.modo : S.modo;
    if (m !== S.modo) { S.modo = m; pintarMenu(); } else marcar();
    if (SIN_WEB.has(vista)) $('contenido').innerHTML = encabezado('AuditOS', (it && it.txt) || 'Solo en la oficina') + vacio(...(NO_WEB[vista] || ['Solo en la oficina', 'Esta parte no sale de la oficina para cuidar lo confidencial.']));
    else P[vista]();
    if (!op.sinHistorial) { const h = '#' + vista; if (location.hash !== h) history.pushState({ vista }, '', h); }
    barra();
    if (!misma) { $('contenido').focus({ preventScroll: true }); window.scrollTo(0, 0); }
  }
  window.addEventListener('popstate', () => { const v = location.hash.slice(1); if (S.yo && v) ir(v, { sinHistorial: true }); });
  document.addEventListener('click', ev => { const b = ev.target.closest && ev.target.closest('[data-herm]'); if (b) ir(b.dataset.herm); });
  function barra() {
    const E = window.MonterrosoAudEnc, a = E && E.activa && E.activa(), x = a && DATOS.lista.find(e => e.datos.id === a.id);
    $('wDonde').textContent = a ? a.nombre || a.entidad : 'AuditOS'; const n = a && ENC.get(a.id); $('wCuando').textContent = !x ? 'Auditorías externas de la firma' : !n ? 'Al ' + hora(x.modificado || x.subido) : (!n.edita ? 'Solo ver · ' : '') + (n.sin ? 'Guardado · falta que baje a la oficina' : 'Al día con la oficina · ' + hora(n.mod));
  }

  const ERP_VACIO = { contaAud: () => [], docsERP: undefined, partidasERP: async () => null, balanzaERP: async () => null, conocerERP: undefined, perfilAud: async () => null, rtuDe: async () => null, legalDe: async () => null, prospectos: async () => [], deudaHon: async () => null, salariosERP: async () => null, igssERP: async () => null, impERP: async () => null, tesoERP: async () => null, pagosERP: async () => null, invERP: undefined, auxERP: async () => null, antigERP: async () => null, tercerosERP: async () => null, ajustesLeer: undefined, llevaKardex: undefined, soloImpuestos: () => false, tieneAuditoria: () => true, colorSello: async () => '#8a5a1c', pendAud: async () => null };
  const API = Object.assign({
    S, DEMO, esc, aviso, encabezado, ir, vacio, normal, htmlBarra, Q, abrirHoja, cliDe, nombreCli, nombreReg, textoCli, limpiaNit, hoyISO, nombreMes, codigoFirma, campoBuscaCliente, enlazarBuscaCliente, bajarArchivo, cargarScript, selloSVG,
    iniciales: () => iniciales(S.yo.nombre), confirmar: confirmarERP, token: async () => 'web', alCambiar: () => { if (listo) { pintarMenu(); barra(); } },
    borrAud: { leer: async () => null, guardar: async () => { throw new Error(OFICINA); } },
    subirAud: subirArch, abrirCarpetaRel: irCarpeta
  }, ERP_VACIO);
  const A = new Proxy(API, { get: (o, k) => k in o || typeof k === 'symbol' || k === 'then' ? o[k] : (...x) => { void x; aviso(OFICINA, 5000); return Promise.resolve(null); }, has: () => true });

  const ver = v => { ['vCarga', 'vAcceso', 'vApp'].forEach(x => { $(x).hidden = x !== v; }); };
  let listo = false;
  const PASO = { factor: null, reto: null };
  const error = t => { const e = $('aError'); e.textContent = t || ''; e.hidden = !t; };
  function paso(n) { ['pClave', 'pCodigo'].forEach(x => { $(x).hidden = x !== n; }); error(''); const f = $(n === 'pClave' ? 'aCorreo' : 'aCodigo'); if (f) f.focus(); }
  S.hayTemaAuto = true;
  const COLOR = { t: null, de: 'auditos-web-color-de' };
  function guardarColor() {
    clearTimeout(COLOR.t);
    COLOR.t = setTimeout(async () => {
      if (!S.yo) return;
      try { await vigente(); await nube('/auth/v1/user', { data: { tema_color: S.yo.tema_color || null, tema_auto: S.yo.tema_auto || null } }, { metodo: 'PUT' }); } catch (x) { aviso(x.codigo === 0 ? 'Sin internet: tu color queda solo en este equipo por ahora.' : 'No se pudo guardar tu color: ' + x.message, 6000); }
    }, 500);
  }
  function guardarTemaAuto(cfg) { if (!S.yo) return; S.yo.tema_auto = cfg; guardarColor(); }
  async function ponerColor() {
    const T = window.MonterrosoTema; if (!T) return;
    let m = null, antes = null; try { m = (await nube('/auth/v1/user', undefined, { metodo: 'GET' })).user_metadata || {}; } catch (x) { void x; return; }
    try { antes = localStorage.getItem(COLOR.de); localStorage.setItem(COLOR.de, S.yo.email); } catch (x) { void x; }
    S.yo.tema_auto = m.tema_auto || null; S.yo.tema_color = m.tema_color || null;
    if (m.tema_auto || (antes && antes !== S.yo.email)) T.auto(m.tema_auto || null, { aplicar: false });
    if (m.tema_color) { const [k, modo, l] = String(m.tema_color).split(':'); if (T.TEMAS[k]) T.aplicar(k, modo || T.TEMAS[k].modo, { base: true }); T.letra(T.LETRAS[l] ? l : 'normal'); }
    else if (antes && antes !== S.yo.email) { T.aplicar('vino', 'oscuro', { base: true }); T.letra('normal'); }
  }
  function verPerfil() {
    const f = abrirHoja('Mi perfil', `<div class="erp-hoja-cuerpo"><section class="erp-ficha-sec"><h3>Mis datos</h3><div class="erp-ficha-dato"><span>Nombre</span><b>${esc(S.yo.nombre)}</b></div><div class="erp-ficha-dato"><span>Correo</span><b>${esc(S.yo.email)}</b></div></section>${htmlApariencia()}</div>`, '');
    f.classList.add('perfil'); enlazarApariencia(f);
    const c = f.querySelector('.erp-hoja-cabeza [data-cerrar]'); if (c) c.focus({ preventScroll: true }); f.querySelectorAll('.erp-hoja, .erp-hoja-cuerpo').forEach(x => { x.scrollTop = 0; });
  }
  document.addEventListener('monterroso:tema', ev => {
    const d = ev.detail || {}; if (!S.yo || !d.clave) return;
    const k = (d.guardado || d.clave) + ':' + (d.modo || 'oscuro') + (d.letra && d.letra !== 'normal' ? ':' + d.letra : '');
    if (listo && S.yo.tema_color !== k) { S.yo.tema_color = k; guardarColor(); }
    const p = $('popPaleta'); if (p && p.pinta) p.pinta();
    const a = S.yo.tema_auto || {}; if (listo && d.trabajo && ((a.trabajo || 'normal') !== d.trabajo || (a.iconos || 'normal') !== (d.iconos || 'normal'))) guardarTemaAuto(window.MonterrosoTema.auto());
  });
  async function segundo() {
    const u = await nube('/auth/v1/user', undefined, { metodo: 'GET' }), F = (u.factors || []).filter(f => f.factor_type === 'totp'), ya = F.find(f => f.status === 'verified');
    $('aAlta').hidden = !!ya;
    if (ya) PASO.factor = ya.id;
    else {
      for (const f of F) await nube('/auth/v1/factors/' + f.id, undefined, { metodo: 'DELETE' }).catch(() => {});
      const n = await nube('/auth/v1/factors', { factor_type: 'totp', friendly_name: 'AuditOS ' + Date.now() }), qr = String((n.totp && n.totp.qr_code) || '');
      PASO.factor = n.id; $('aQR').src = qr.startsWith('data:') ? qr : 'data:image/svg+xml;utf-8,' + encodeURIComponent(qr); $('aSecreto').textContent = (n.totp && n.totp.secret) || '';
    }
    $('aCodTit').textContent = ya ? 'Escribe el código de tu teléfono' : 'Activa el segundo paso'; $('aCodigo').value = ''; paso('pCodigo'); ver('vAcceso');
  }
  async function dentro() {
    const q = await rpc('audweb_encargo_quien');
    if (!q || !q.personal) { await salir('Esta cuenta no es del personal de la firma.'); return; }
    if (!q.segundo_paso) { await segundo(); return; }
    S.yo = { id: q.correo, email: q.correo, usuario: q.nombre, nombre: q.nombre || q.correo, rol: 'web', jefe: q.rol === 'admin' };
    try { (JSON.parse(sessionStorage.getItem('auditos-web-cfg')) || []).forEach(f => { if (String(f.clave).endsWith(':' + q.correo)) DATOS.cfg.set(f.clave, f); }); } catch (e) { void e; }
    await ponerColor();
    $('uIniciales').textContent = iniciales(S.yo.nombre); $('uNombre').textContent = S.yo.nombre;
    $('uRol').textContent = S.yo.jefe ? 'Administración' : 'Equipo de auditoría'; await cargarLista(); await recuperar(); ver('vApp'); S.modo = 'auditos'; S.vista = 'aud-auditorias';
    await AU().iniciar(A); listo = true; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal.verDoc = verArch;
    const h = location.hash.slice(1); pintarMenu(); ir(AU().pantallas()[h] || h === 'aud-archivos' ? h : 'aud-auditorias', { pintado: true });
  }
  async function salir(motivo, ya) {
    if (!motivo && S.yo && faltan().length && !ya) { confirmarERP('Hay cambios sin guardar', 'Si cierras la sesión ahora, se pierden.', 'Cerrar sesión', () => salir('', true)); return; } RED.sale = true; if (S.yo && !motivo) { try { sessionStorage.removeItem(llavePend()); } catch (e) { void e; } }
    const habia = NUBE.ses; if (habia && !motivo) await nube('/auth/v1/logout', {}).catch(() => {});
    ponerSes(null); try { sessionStorage.removeItem('auditos-web-cfg'); } catch (e) { void e; }
    if (S.yo) { try { sessionStorage.setItem('auditos-web-motivo', motivo || ''); } catch (e) { void e; } location.replace(location.pathname); return; }
    ver('vAcceso'); paso('pClave'); error(motivo || '');
  }
  const enviar = (f, boton, fn) => $(f).addEventListener('submit', async e => { e.preventDefault(); const b = $(boton); if (b.disabled) return; b.disabled = true; error(''); try { await fn(); } catch (x) { error(x.message); } finally { b.disabled = false; } });
  enviar('pClave', 'aEntrar', async () => {
    const email = $('aCorreo').value.trim(), password = $('aClave').value; if (!email || !password) throw new Error('Escribe tu correo y tu contraseña.');
    ponerSes(await nube('/auth/v1/token?grant_type=password', { email, password }, { token: false })); $('aClave').value = ''; await dentro();
  });
  enviar('pCodigo', 'aVerificar', async () => {
    const code = $('aCodigo').value.replace(/\D/g, ''); if (code.length !== 6) throw new Error('El código tiene 6 números.');
    const r = await nube(`/auth/v1/factors/${PASO.factor}/challenge`, {}); ponerSes(await nube(`/auth/v1/factors/${PASO.factor}/verify`, { challenge_id: r.id, code })); await dentro();
  });
  $('aVer').addEventListener('click', () => { const i = $('aClave'), v = i.type === 'password'; i.type = v ? 'text' : 'password'; $('aVer').setAttribute('aria-label', v ? 'Ocultar contraseña' : 'Mostrar contraseña'); });
  $('aVolver').addEventListener('click', () => salir(''));
  $('bSalir').addEventListener('click', () => salir(''));
  $('bTema').addEventListener('click', () => abrirPaleta($('bTema')));
  $('bPerfil').addEventListener('click', verPerfil);
  $('bmMenu').addEventListener('click', () => { const app = $('vApp'), ab = app.hasAttribute('data-menu-abierto'); if (ab) { cerrarMenu(); return; } app.setAttribute('data-menu-abierto', ''); $('velo').classList.add('ver'); $('bmMenu').setAttribute('aria-expanded', 'true'); });
  $('velo').addEventListener('click', cerrarMenu);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarMenu(); });
  $('bActualizar').addEventListener('click', async () => { const b = $('bActualizar'); b.disabled = true; try { ENC.forEach(e => { e.visto = 0; }); RED.nov = 0; const E = window.MonterrosoAudEnc; if (E && E._Z) E._Z.estado = null; if (E) await E.leer(true); ir(S.vista); barra(); window.dispatchEvent(new CustomEvent('auditos-mira')); aviso(RED.mal ? 'Sin internet: ves lo último que se abrió.' : 'Ya ves lo último.'); } catch (x) { aviso(x.message, 6000); } b.disabled = false; });

  (async () => {
    let m = ''; try { m = sessionStorage.getItem('auditos-web-motivo') || ''; sessionStorage.removeItem('auditos-web-motivo'); } catch (e) { void e; }
    NUBE.ses = leerSes(); if (!NUBE.ses) { ver('vAcceso'); paso('pClave'); error(m); return; }
    try { await dentro(); } catch (x) { if (x.codigo === 0) { ver('vAcceso'); paso('pClave'); error(x.message); } else await salir(x.message); }
  })();
})();
