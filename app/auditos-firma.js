window.MonterrosoAudFirma = (() => {
  let A = null;
  const VERSION = 1;
  const SELLO = 'M ONE · firma electrónica simple';
  const LOGO = '/marca/membrete/logo-firma-hd.png';
  const TZ = 'America/Guatemala';
  const CONSTANCIA = 'Declaro que leí el documento completo, que su contenido refleja lo que respondí y que lo firmo de forma electrónica y voluntaria. Acepto que esta firma electrónica simple, junto con mi nombre, cargo, DPI, la fecha, la hora y el código de integridad, me identifica como firmante y tiene validez conforme al Decreto 47-2008, Ley para el Reconocimiento de las Comunicaciones y Firmas Electrónicas.';
  const COMO = 'El código de integridad es el SHA-256 del contenido del documento firmado junto con los datos de quien firma, la fecha, la hora, el medio y la imagen de la firma. Si después de firmar se cambia una sola letra del contenido, el código ya no cuadra y AuditOS marca la firma como desactualizada.';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  const K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  const ror = (x, n) => (x >>> n) | (x << (32 - n));
  function sha256(str) {
    const b = new TextEncoder().encode(String(str)), l = b.length, n = ((l + 9 + 63) >> 6) << 6, m = new Uint8Array(n);
    m.set(b); m[l] = 0x80;
    const dv = new DataView(m.buffer), bits = l * 8;
    dv.setUint32(n - 4, bits >>> 0); dv.setUint32(n - 8, Math.floor(bits / 0x100000000));
    const h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19], w = new Uint32Array(64);
    for (let o = 0; o < n; o += 64) {
      for (let i = 0; i < 16; i++) w[i] = dv.getUint32(o + i * 4);
      for (let i = 16; i < 64; i++) { const x = w[i - 15], y = w[i - 2]; w[i] = (w[i - 16] + (ror(x, 7) ^ ror(x, 18) ^ (x >>> 3)) + w[i - 7] + (ror(y, 17) ^ ror(y, 19) ^ (y >>> 10))) | 0; }
      let [a, bb, c, d, e, f, g, hh] = h;
      for (let i = 0; i < 64; i++) {
        const t1 = (hh + (ror(e, 6) ^ ror(e, 11) ^ ror(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0, t2 = ((ror(a, 2) ^ ror(a, 13) ^ ror(a, 22)) + ((a & bb) ^ (a & c) ^ (bb & c))) | 0;
        hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
      }
      h[0] = (h[0] + a) | 0; h[1] = (h[1] + bb) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0; h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
    }
    return h.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }
  async function sha256A(str) {
    const C = typeof crypto !== 'undefined' ? crypto : null;
    if (C && C.subtle && (typeof window === 'undefined' || window.isSecureContext !== false)) {
      try { const d = await C.subtle.digest('SHA-256', new TextEncoder().encode(String(str))); return [...new Uint8Array(d)].map(x => x.toString(16).padStart(2, '0')).join(''); } catch (x) { }
    }
    return sha256(str);
  }
  const norm = t => String(t == null ? '' : t).normalize('NFC').replace(/\r\n?/g, '\n').split('\n').map(l => l.replace(/[ \t ]+/g, ' ').trim()).filter(Boolean).join('\n');
  const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", apos: "'", nbsp: ' ' };
  const textoDe = html => norm(String(html || '').replace(/<(style|script)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|tr|h\d|li|section|header|table|thead|tbody|dt|dd)>/gi, '\n').replace(/<\/t[dh]>/gi, ' · ').replace(/<[^>]+>/g, ' ').replace(/&(#\d+|#x[0-9a-f]+|\w+);/gi, (m, k) => ENT[k.toLowerCase()] != null ? ENT[k.toLowerCase()] : /^#x/i.test(k) ? String.fromCodePoint(parseInt(k.slice(2), 16)) : /^#/.test(k) ? String.fromCodePoint(+k.slice(1)) : m));
  const huella = texto => sha256(norm(texto));
  const receta = x => [SELLO + ' v' + (x.v || VERSION), x.docHash, norm(x.nombre), norm(x.cargo), String(x.dpi || ''), x.fecha, x.medio || '', x.equipo || '', x.png].join('\n');
  const CACHE = new Map();
  function estado(x, texto) {
    if (!x || !x.docHash) return '';
    const k = String(texto); let h = CACHE.get(k);
    if (!h) { h = huella(k); if (CACHE.size > 60) CACHE.clear(); CACHE.set(k, h); }
    return h === x.docHash ? 'vigente' : 'desactualizada';
  }
  async function verificar(x, texto) {
    if (!x) return { ok: false, docOk: false };
    const docOk = huella(texto) === x.docHash, ok = (await sha256A(receta(x))) === x.hash;
    return { ok, docOk };
  }

  const dpiTxt = d => { const s = String(d || '').replace(/\D/g, ''); return s.length === 13 ? `${s.slice(0, 4)} ${s.slice(4, 9)} ${s.slice(9)}` : s; };
  const dpiOculto = d => { const s = String(d || '').replace(/\D/g, ''); return s.length >= 4 ? '•••• ••••• ' + s.slice(-4) : '—'; };
  const fechaTxt = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString('es-GT', { timeZone: TZ, day: 'numeric', month: 'long', year: 'numeric' }); };
  const horaTxt = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleTimeString('es-GT', { timeZone: TZ, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }); };
  const medioTxt = m => m === 'touch' ? 'Pantalla táctil (dedo)' : m === 'pen' ? 'Lápiz digital' : m === 'mouse' ? 'Mouse o panel táctil' : 'No identificado';
  const codigo = (h, n) => String(h || '').toUpperCase().slice(0, n || 64).replace(/(.{4})(?=.)/g, '$1 ');
  function equipo() {
    const u = (typeof navigator !== 'undefined' && navigator.userAgent) || '', t = typeof navigator !== 'undefined' ? navigator.maxTouchPoints || 0 : 0;
    if (/iPad/.test(u) || (/Macintosh/.test(u) && t > 1)) return 'iPad';
    if (/iPhone/.test(u)) return 'iPhone';
    if (/Android/.test(u)) return /Mobile/.test(u) ? 'Celular Android' : 'Tablet Android';
    if (/Macintosh|Mac OS/.test(u)) return 'Mac';
    if (/Windows/.test(u)) return 'Computadora con Windows';
    return 'Otro equipo';
  }

  function cargarCss() {
    if (typeof document === 'undefined' || document.querySelector('link[href="/app/auditos-firma.css"]')) return;
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/app/auditos-firma.css'; document.head.appendChild(l);
  }

  function lienzo(cv, alCambiar) {
    const ctx = cv.getContext('2d'), T = [];
    let act = null, medio = '', W = 0, H = 0;
    const ancho = p => p.k === 'pen' ? 1.1 + 2.6 * (p.p || 0.5) : 2.4;
    const trazar = (c, L, w, h) => {
      c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#1b2a4a'; c.fillStyle = '#1b2a4a';
      L.forEach(t => {
        if (t.length === 1) { c.beginPath(); c.arc(t[0].x * w, t[0].y * h, ancho(t[0]) / 2 * (w / Math.max(W, 1)), 0, Math.PI * 2); c.fill(); return; }
        for (let i = 1; i < t.length; i++) {
          const p0 = t[i - 1], p1 = t[i], pm = i > 1 ? t[i - 2] : p0;
          c.lineWidth = ancho(p1) * (w / Math.max(W, 1));
          c.beginPath(); c.moveTo((pm.x + p0.x) / 2 * w, (pm.y + p0.y) / 2 * h); c.quadraticCurveTo(p0.x * w, p0.y * h, (p0.x + p1.x) / 2 * w, (p0.y + p1.y) / 2 * h); c.stroke();
        }
      });
    };
    const repintar = () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.restore(); trazar(ctx, T, W, H); };
    const ajustar = () => { const r = cv.getBoundingClientRect(); if (!r.width || !r.height) return; const dpr = Math.max(1, window.devicePixelRatio || 1); W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); repintar(); };
    const punto = e => { const r = cv.getBoundingClientRect(); return { x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)), p: e.pressure, k: e.pointerType }; };
    cv.addEventListener('pointerdown', e => { if (e.button > 0) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) { } medio = e.pointerType || medio; act = [punto(e)]; T.push(act); repintar(); alCambiar(); });
    cv.addEventListener('pointermove', e => { if (!act) return; e.preventDefault(); const L = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; (L.length ? L : [e]).forEach(x => act.push(punto(x))); repintar(); });
    const fin = () => { if (!act) return; act = null; alCambiar(); };
    cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', fin); cv.addEventListener('lostpointercapture', fin);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(ajustar) : null; if (ro) ro.observe(cv); else window.addEventListener('resize', ajustar);
    requestAnimationFrame(ajustar);
    return {
      borrar() { T.length = 0; act = null; repintar(); alCambiar(); },
      tinta() { let s = 0; T.forEach(t => { for (let i = 1; i < t.length; i++) s += Math.hypot((t[i].x - t[i - 1].x) * W, (t[i].y - t[i - 1].y) * H); }); return s; },
      vacio: () => !T.length,
      medio: () => medio,
      png() { const w = 720, h = Math.max(120, Math.round(w * (H / Math.max(W, 1)))), c2 = document.createElement('canvas'); c2.width = w; c2.height = h; const x = c2.getContext('2d'); trazar(x, T, w, h); return c2.toDataURL('image/png'); },
      soltar() { if (ro) ro.disconnect(); else window.removeEventListener('resize', ajustar); }
    };
  }

  function pedir(o) {
    o = o || {}; cargarCss();
    if (!A) return Promise.reject(new Error('la firma electrónica no está lista'));
    const fi = Object.assign({ nombre: '', cargo: '', dpi: '' }, o.firmante || {}), texto = o.texto != null ? norm(o.texto) : textoDe(o.documentoHTML || '');
    const doc = o.documentoHTML || `<div class="aud-fir-pre">${esc(texto)}</div>`;
    const cuerpo = `<div class="erp-hoja-cuerpo aud-fir"><div class="aud-fir-in">
      <section class="aud-fir-doc" aria-label="Documento para leer"><p class="aud-fir-eti">Lea el documento completo antes de firmar</p><div class="aud-fir-docc" tabindex="-1">${doc}</div></section>
      <section class="aud-fir-lado" aria-label="Datos y firma">
        <div class="aud-fir-campos"><label class="erp-campo aud-fir-ancho"><span>Nombre completo</span><input data-fir="nombre" autocomplete="name" value="${esc(fi.nombre)}" placeholder="Como aparece en su DPI"></label>
        <label class="erp-campo"><span>Cargo</span><input data-fir="cargo" autocomplete="organization-title" value="${esc(fi.cargo)}" placeholder="Por ejemplo: Contador general"></label>
        <label class="erp-campo"><span>DPI (CUI de 13 dígitos)</span><input data-fir="dpi" inputmode="numeric" autocomplete="off" maxlength="17" value="${esc(dpiTxt(fi.dpi))}" placeholder="0000 00000 0000"></label></div>
        <div class="aud-fir-caja"><div class="aud-fir-caja-cab"><span>Firme dentro del recuadro con el dedo, el lápiz o el mouse</span><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fir-borrar title="Borra la firma dibujada para hacerla de nuevo">Borrar firma</button></div>
          <canvas class="aud-fir-lienzo" role="img" aria-label="Recuadro para dibujar la firma"></canvas><p class="aud-fir-linea" data-fir-linea>Firma</p></div>
        <label class="aud-fir-acepto"><input type="checkbox" data-fir-acepto><span>${esc(o.constancia || CONSTANCIA)}</span></label>
        <p class="aud-fir-err" data-fir-err role="alert" hidden></p>
      </section></div></div>`;
    const pie = `${o.remota ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fir-remota title="Manda el documento al celular de la persona para que firme desde allí">Enviar a su celular</button>' : ''}<button type="button" class="m-btn m-btn-primario m-btn-sm" data-fir-ok title="Firma el documento con los datos y la firma dibujada; queda la constancia con fecha, hora y código de integridad">Firmar</button>`;
    return new Promise(resolver => {
      let listo = false;
      const f = A.abrirHoja(o.titulo || 'Firma del documento', cuerpo, pie);
      f.classList.add('aud-fir-fondo');
      const dc = f.querySelector('.aud-fir-docc'); if (document.activeElement && f.contains(document.activeElement)) document.activeElement.blur(); if (dc) dc.focus({ preventScroll: true });
      const fin = v => { if (listo) return; listo = true; ob.disconnect(); L.soltar(); resolver(v); };
      const ob = new MutationObserver(() => { if (!f.isConnected) fin(null); }); ob.observe(f.parentNode || document.body, { childList: true });
      const err = f.querySelector('[data-fir-err]'), lin = f.querySelector('[data-fir-linea]'), campo = k => f.querySelector(`[data-fir="${k}"]`);
      const mal = (t, el) => { err.textContent = t; err.hidden = false; if (el) { el.focus({ preventScroll: false }); if (el.scrollIntoView) el.scrollIntoView({ block: 'center' }); } };
      const L = lienzo(f.querySelector('canvas'), () => { lin.textContent = L && !L.vacio() ? 'Firma dibujada' : 'Firma'; if (!err.hidden) err.hidden = true; });
      f.addEventListener('input', e => { const t = e.target; if (t.dataset.fir === 'dpi') { const d = t.value.replace(/\D/g, '').slice(0, 13); const v = d.length > 9 ? `${d.slice(0, 4)} ${d.slice(4, 9)} ${d.slice(9)}` : d.length > 4 ? `${d.slice(0, 4)} ${d.slice(4)}` : d; if (v !== t.value) t.value = v; } if (!err.hidden) err.hidden = true; });
      f.addEventListener('click', async e => {
        const b = e.target.closest('button'); if (!b || b.disabled) return; const ds = b.dataset;
        if ('firBorrar' in ds) { L.borrar(); return; }
        if ('firRemota' in ds) { pedirRemota(o); return; }
        if (!('firOk' in ds)) return;
        const nombre = norm(campo('nombre').value), cargo = norm(campo('cargo').value), dpi = campo('dpi').value.replace(/\D/g, ''), acepto = f.querySelector('[data-fir-acepto]');
        if (nombre.length < 5 || !/\s/.test(nombre)) return mal('Escriba el nombre completo, con nombre y apellido.', campo('nombre'));
        if (!cargo) return mal('Escriba el cargo de quien firma.', campo('cargo'));
        if (dpi.length !== 13) return mal('El DPI lleva 13 dígitos (el CUI que aparece en el documento).', campo('dpi'));
        if (L.vacio() || L.tinta() < 40) return mal('Dibuje la firma dentro del recuadro.', null);
        if (!acepto.checked) return mal('Para firmar hay que marcar la casilla de aceptación.', acepto);
        b.disabled = true;
        try {
          const x = { v: VERSION, nombre, cargo, dpi, fecha: new Date().toISOString(), medio: L.medio() || 'mouse', equipo: equipo(), png: L.png(), docHash: huella(texto) };
          x.hash = await sha256A(receta(x));
          fin(x); f.remove();
        } catch (z) { b.disabled = false; mal('No se pudo firmar: ' + (z.message || z), null); }
      });
    });
  }

  function pedirRemota() {
    if (A) A.aviso('Disponible cuando se conecte la nube. Por ahora la persona firma en este equipo.', 7000);
    return Promise.resolve(null);
  }

  function resumenHTML(x, est) {
    if (!x) return '';
    return `<div class="aud-fir-res"><span class="aud-fir-placa"><img src="${esc(x.png)}" alt="Firma de ${esc(x.nombre)}"></span><dl class="aud-fir-dl">
      <div><dt>Firmó</dt><dd><b>${esc(x.nombre)}</b> · ${esc(x.cargo)}</dd></div><div><dt>DPI</dt><dd>${esc(dpiOculto(x.dpi))}</dd></div>
      <div><dt>Fecha y hora</dt><dd>${esc(fechaTxt(x.fecha))}, ${esc(horaTxt(x.fecha))}</dd></div><div><dt>Código</dt><dd><code class="aud-fir-cod" title="Primeros 16 caracteres del código de integridad SHA-256">${esc(codigo(x.hash, 16))}…</code></dd></div>
      ${est ? `<div><dt>Estado</dt><dd>${est === 'vigente' ? '<span class="aud-fir-est vigente">✓ Vigente</span>' : '<span class="aud-fir-est desactualizada">Desactualizada</span>'}</dd></div>` : ''}</dl></div>`;
  }

  function constanciaHTML(o) {
    const x = o.firma || {};
    return `<div class="m-doc aud-mt-doc aud-fir-cpdf"><header><img src="${LOGO}" alt="Firma de Auditoría Monterroso"><div><h1>CONSTANCIA DE FIRMA ELECTRÓNICA SIMPLE</h1><p>${esc(o.entidad || '')}${o.ref ? ' · Referencia: ' + esc(o.ref) : ''}</p></div></header>
      <p>La persona identificada abajo leyó el documento «${esc(o.titulo || '')}» y lo firmó de forma electrónica${o.lugar ? ' ' + esc(o.lugar) : ''}.</p>
      <div class="aud-fir-cfirma"><img src="${esc(x.png || '')}" alt="Firma de ${esc(x.nombre || '')}"><span>${esc(x.nombre || '')}</span></div>
      <table><tbody><tr><th>Nombre</th><td>${esc(x.nombre || '')}</td></tr><tr><th>Cargo</th><td>${esc(x.cargo || '')}</td></tr><tr><th>DPI (CUI)</th><td>${esc(dpiTxt(x.dpi))}</td></tr><tr><th>Fecha</th><td>${esc(fechaTxt(x.fecha))}</td></tr><tr><th>Hora (Guatemala)</th><td>${esc(horaTxt(x.fecha))}</td></tr><tr><th>Medio</th><td>${esc(medioTxt(x.medio))} · ${esc(x.equipo || '')}</td></tr>${o.auditor ? `<tr><th>Atendió por la firma</th><td>${esc(o.auditor)}</td></tr>` : ''}<tr><th>Código de integridad (SHA-256)</th><td class="aud-fir-mono">${esc(codigo(x.hash))}</td></tr><tr><th>Huella del documento (SHA-256)</th><td class="aud-fir-mono">${esc(codigo(x.docHash))}</td></tr></tbody></table>
      <h2>Declaración aceptada</h2><p>${esc(o.constancia || CONSTANCIA)}</p><h2>Cómo se comprueba</h2><p>${esc(COMO)}</p>
      <p class="aud-mt-pie">Auditores & Consultores MONTERROSO · Firma electrónica simple · Decreto 47-2008</p></div>`;
  }

  function docLeer(o) {
    return `<div class="aud-fir-hoja"><h3>${esc(o.titulo || '')}</h3>${o.sub ? `<p class="aud-fir-sub">${esc(o.sub)}</p>` : ''}${(o.bloques || []).map(b => `${b.tema ? `<h4>${esc(b.tema)}</h4>` : ''}<ol class="aud-fir-qs" start="${b.desde || 1}">${b.filas.map(r => `<li><p class="aud-fir-q">${esc(r.q)}</p><p class="aud-fir-r${r.r ? '' : ' sin'}">${r.r ? esc(r.r).replace(/\n/g, '<br>') : 'Sin respuesta'}</p></li>`).join('')}</ol>`).join('')}</div>`;
  }

  async function aPdf(html) {
    if (!window.html2canvas) await A.cargarScript('/app/lib/pdf-salida/html2canvas.min.js');
    if (!(window.jspdf && window.jspdf.jsPDF)) await A.cargarScript('/app/lib/pdf-salida/jspdf.umd.min.js');
    cargarCss();
    const caja = document.createElement('div'); caja.className = 'aud-mt-fuera'; caja.innerHTML = html; document.body.appendChild(caja);
    try {
      await Promise.all([...caja.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
      const pdf = new window.jspdf.jsPDF({ unit: 'in', format: 'letter' }), W = 8.5, Hh = 11, M = 0.5; let primera = true;
      for (const doc of [...caja.children]) {
        const top0 = doc.getBoundingClientRect().top, docH = doc.offsetHeight, docW = doc.offsetWidth;
        if (!docH || !docW) continue;
        const marcas = [...new Set([...doc.querySelectorAll('tr, h2, p, li, .aud-mt-dfi, .aud-fir-cfirma, .aud-alp-p')].map(x => Math.round(x.getBoundingClientRect().top - top0)))].sort((x, y) => x - y);
        const cv = await window.html2canvas(doc, { scale: 2, backgroundColor: '#ffffff', logging: false }), k = cv.height / docH, alto = cv.height * W / cv.width, p1 = docW * Hh / W, pN = docW * (Hh - 2 * M) / W;
        if (!primera) pdf.addPage('letter'); primera = false;
        if (alto <= Hh) { pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, W, alto); continue; }
        const cortes = [0], cap = () => cortes.length === 1 ? p1 - M * docW / W : pN; let ini = 0;
        while (docH - ini > cap()) { const lim = ini + cap(), x = marcas.filter(m => m > ini + 40 && m <= lim).pop() || Math.floor(lim); cortes.push(x); ini = x; }
        cortes.push(docH);
        for (let i = 0; i < cortes.length - 1; i++) { const y = Math.round(cortes[i] * k), hh = Math.round((cortes[i + 1] - cortes[i]) * k); if (hh <= 0) continue; const c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = hh; c2.getContext('2d').drawImage(cv, 0, y, cv.width, hh, 0, 0, cv.width, hh); if (i) pdf.addPage('letter'); pdf.addImage(c2.toDataURL('image/jpeg', 0.92), 'JPEG', 0, i ? M : 0, W, hh * W / cv.width); }
      }
      return pdf.output('blob');
    } finally { caja.remove(); }
  }

  async function descargar(o) {
    const blob = await aPdf(o.html), file = new File([blob], o.nombre, { type: 'application/pdf' });
    A.bajarArchivo(file, o.nombre); A.aviso('La constancia quedó en Descargas: ' + o.nombre, 7000);
  }

  async function guardar(o) {
    const a = o.a;
    if (!A.DEMO && !(a && a.carpeta)) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más». Mientras tanto usa «Descargar constancia».', 9000); return null; }
    const blob = await aPdf(o.html), file = new File([blob], o.nombre, { type: 'application/pdf' });
    if (A.DEMO) { A.bajarArchivo(file, o.nombre); A.aviso('En la demo no se guarda en carpetas: el PDF firmado quedó en Descargas.', 8000); return { nombre: o.nombre, en: new Date().toISOString(), por: A.iniciales(), demo: true }; }
    const dir = a.carpeta.v === 2 ? o.sub : 'Originales', r = await A.subirAud(a.carpeta, dir, o.nombre, file);
    if (!r) return null;
    return Object.assign({}, r, { en: new Date().toISOString(), por: A.iniciales(), dir });
  }

  function verConstancia(o) {
    cargarCss();
    const x = o.firma; if (!x) return null;
    const est = o.texto != null ? estado(x, o.texto) : '';
    const pie = `${o.alDescargar && est !== 'desactualizada' ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fc-bajar title="Arma el PDF con el documento firmado y la constancia, y lo deja en Descargas">Descargar constancia</button>' : ''}${o.alVerPdf ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fc-ver title="Abre el PDF firmado que ya está en la carpeta de la auditoría">Ver el PDF firmado</button>' : ''}${o.alGuardar && est !== 'desactualizada' ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-fc-guardar title="Arma el PDF firmado y lo guarda en la carpeta de la auditoría">${esc(o.guardarTxt || 'Guardar el PDF firmado')}</button>` : ''}${o.alFirmar ? `<button type="button" class="m-btn ${est === 'desactualizada' ? 'm-btn-primario' : 'm-btn-secundario'} m-btn-sm" data-fc-firmar title="Abre la hoja para que la persona lea y firme otra vez; la firma anterior queda en el historial">Firmar de nuevo</button>` : ''}`;
    const f = A.abrirHoja(o.titulo || 'Constancia de firma', `<div class="erp-hoja-cuerpo aud-fir-ver">
      ${resumenHTML(x)}
      <dl class="aud-fir-dl aud-fir-dl2"><div><dt>DPI (CUI)</dt><dd>${esc(dpiTxt(x.dpi))}</dd></div><div><dt>Medio</dt><dd>${esc(medioTxt(x.medio))} · ${esc(x.equipo || '')}</dd></div>${x.por ? `<div><dt>Atendió por la firma</dt><dd>${esc(x.por)}</dd></div>` : ''}${x.pdf ? `<div><dt>PDF firmado</dt><dd>${esc(x.pdf.nombre || '')}${x.pdf.en ? ' · ' + esc(fechaTxt(x.pdf.en)) : ''}</dd></div>` : ''}</dl>
      <div class="aud-fir-codigo"><span>Código de integridad (SHA-256)</span><code class="aud-fir-mono">${esc(codigo(x.hash))}</code></div>
      <p class="aud-fir-comp" data-fc-comp>Comprobando el código…</p>
      <details class="aud-fir-mas"><summary>Declaración que aceptó y cómo se comprueba</summary><p>${esc(o.constancia || CONSTANCIA)}</p><p class="m-texto-suave">${esc(COMO)}</p></details></div>`, pie);
    const comp = f.querySelector('[data-fc-comp]');
    verificar(x, o.texto != null ? o.texto : '').then(r => {
      if (!comp.isConnected) return;
      comp.className = 'aud-fir-comp ' + (r.ok && r.docOk ? 'ok' : 'mal');
      comp.textContent = !r.ok ? 'El código no cuadra con los datos guardados de la firma: no la uses como evidencia y pide que firme de nuevo.' : o.texto == null ? 'El código cuadra con los datos de la firma.' : r.docOk ? '✓ El código cuadra: el contenido actual es el mismo que se firmó.' : 'El contenido cambió después de firmar: la firma quedó desactualizada. Pide que la persona lea y firme de nuevo.';
    }).catch(() => { if (comp.isConnected) comp.textContent = 'No se pudo comprobar el código en este equipo.'; });
    const correr = async (b, fn, cerrar) => { if (b.disabled) return; b.disabled = true; try { if (cerrar) f.remove(); await fn(); } catch (z) { A.aviso('No se pudo: ' + (z.message || z), 8000); } finally { if (b.isConnected) b.disabled = false; } };
    f.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; const ds = b.dataset;
      if ('fcBajar' in ds) correr(b, o.alDescargar);
      else if ('fcVer' in ds) correr(b, o.alVerPdf);
      else if ('fcGuardar' in ds) correr(b, o.alGuardar, true);
      else if ('fcFirmar' in ds) correr(b, o.alFirmar, true);
    });
    return f;
  }

  const boton = (acc, txt, tit, prim, solo, oculto) => `<button type="button" class="m-btn ${prim ? 'm-btn-primario' : 'm-btn-secundario'} m-btn-sm" data-fir-acc="${acc}"${solo ? ` data-fir-solo="${solo}"` : ''}${oculto ? ' hidden' : ''} title="${esc(tit)}">${esc(txt)}</button>`;
  function seccionHTML(o) {
    const x = o.firma, est = o.estado || '', des = est === 'desactualizada', vig = est === 'vigente', k = esc(o.k || '');
    if (!x) return `<div class="aud-fir-sec${o.dentro ? ' aud-fir-sec-in' : ''}" data-fir-sec data-fir-k="${k}"><div class="aud-fir-sec-cab"><h4>${esc(o.titulo)}</h4><span class="aud-fir-est">Sin firmar</span></div><p class="m-texto-suave">${esc(o.desc || '')}</p>${o.puede ? `<div class="aud-acc">${boton('firmar', 'Firmar en este equipo', `Abre la hoja a pantalla completa para que ${o.quien || 'la persona'} lea y firme en este equipo`, o.primario)}${boton('remota', 'Enviar a su celular', 'Manda el documento al celular de la persona para que firme desde allí; disponible cuando se conecte la nube')}</div>` : o.nota ? `<p class="m-texto-suave">${esc(o.nota)}</p>` : ''}</div>`;
    return `<div class="aud-fir-sec${o.dentro ? ' aud-fir-sec-in' : ''}${des ? ' aud-fir-des' : ''}" data-fir-sec data-fir-k="${k}"><div class="aud-fir-sec-cab"><h4>${esc(o.titulo)}</h4><span class="aud-fir-est ${est}" data-fir-est>${!est ? 'Comprobando…' : des ? 'Desactualizada' : '✓ Vigente'}</span></div>${resumenHTML(x)}
      <p class="aud-fir-aviso" data-fir-solo="des" ${des ? '' : 'hidden'}>Después de firmar cambió el contenido y el código ya no cuadra. Pide que la persona lea y firme de nuevo; la firma anterior queda en el historial.</p>
      <div class="aud-acc">${o.puede ? boton('firmar', 'Firmar de nuevo', 'Abre la hoja para que la persona lea el contenido actual y firme otra vez', o.primario, 'des', !des) : ''}${boton('ver', 'Ver constancia', 'Muestra quién firmó, cuándo, con qué medio y el código de integridad, y comprueba que el contenido no cambió')}${x.pdf ? boton('pdf', 'Ver el PDF firmado', 'Abre el PDF firmado que está en la carpeta de la auditoría') : o.ed ? boton('guardar', `Guardar el PDF firmado${o.carpeta ? ' en ' + o.carpeta : ''}`, 'Arma el PDF con el documento firmado y la constancia, y lo guarda en la carpeta de la auditoría', false, 'vig', !vig) : ''}${boton('bajar', 'Descargar constancia', 'Arma el PDF con el documento firmado y la constancia, y lo deja en Descargas', false, 'vig', !vig)}</div></div>`;
  }
  function marcar(sec, est) {
    if (!sec) return;
    const des = est === 'desactualizada', vig = est === 'vigente', b = sec.querySelector('[data-fir-est]');
    sec.classList.toggle('aud-fir-des', des);
    if (b) { b.className = 'aud-fir-est ' + (est || ''); b.textContent = des ? 'Desactualizada' : vig ? '✓ Vigente' : 'Sin comprobar'; }
    sec.querySelectorAll('[data-fir-solo="des"]').forEach(x => { x.hidden = !des; });
    sec.querySelectorAll('[data-fir-solo="vig"]').forEach(x => { x.hidden = !vig; });
  }
  function iniciar(api) { A = api; cargarCss(); }
  const CONSTANCIA_CARTA = 'Declaro que leí la carta completa, que su contenido es cierto y que la firmo de forma electrónica y voluntaria, en nombre propio y en la calidad con que actúo. Acepto que esta firma electrónica simple, junto con mi nombre, cargo, DPI, la fecha, la hora y el código de integridad, me identifica como firmante y tiene validez conforme al Decreto 47-2008, Ley para el Reconocimiento de las Comunicaciones y Firmas Electrónicas.';
  const CONSTANCIA_ACTA = 'Declaro que leí el acta completa, que refleja lo que se revisó en la visita y que la firmo de forma electrónica y voluntaria. Acepto que esta firma electrónica simple, junto con mi nombre, cargo, DPI, la fecha, la hora y el código de integridad, me identifica como firmante y tiene validez conforme al Decreto 47-2008, Ley para el Reconocimiento de las Comunicaciones y Firmas Electrónicas.';
  return { iniciar, pedir, pedirRemota, estado, verificar, huella, sha256, sha256A, norm, textoDe, receta, resumenHTML, seccionHTML, marcar, constanciaHTML, docLeer, aPdf, guardar, descargar, verConstancia, dpiTxt, fechaTxt, horaTxt, CONSTANCIA, CONSTANCIA_CARTA, CONSTANCIA_ACTA };
})();
