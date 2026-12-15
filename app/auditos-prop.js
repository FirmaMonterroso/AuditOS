window.MonterrosoAudProp = (() => {
  let A = null, EVAL = null;
  const Z = { cfg: null, cfgId: null, cfgBase: undefined, lista: { q: '', f: 'proceso' } };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { const n = Number(String(v == null ? '' : v).replace(/,/g, '')); return isFinite(n) ? n : 0; };
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const TIPOS = [['externa', 'Externa de estados financieros'], ['interna', 'Interna'], ['especial', 'Con fines específicos'], ['apoyo', 'Apoyo a auditor externo']];
  const FRASE = { externa: 'auditoría externa de estados financieros', interna: 'auditoría interna', especial: 'auditoría con fines específicos', apoyo: 'apoyo en la auditoría externa' };
  const MARCOS = [['pymes', 'NIIF para las PYMES'], ['niif', 'NIIF completas'], ['fines', 'Con fines específicos (NIA 800)']];
  const PARA = [['banco', 'Banco o financiera'], ['sat', 'SAT'], ['asamblea', 'Asamblea o socios'], ['donante', 'Donante o cooperante'], ['gobierno', 'Entidad de gobierno'], ['otro', 'Otro']];
  const DELICADO = [['litigios', 'Litigios o demandas'], ['perdidas', 'Pérdidas o problemas de liquidez'], ['cambios', 'Cambios grandes (dueños, gerencia, sistema)'], ['partes', 'Operaciones con partes relacionadas'], ['fiscal', 'Ajustes o reparos de la SAT']];
  const PUESTOS = [['socio', 'Socio'], ['encargado', 'Encargado'], ['auxiliar', 'Auxiliar']];
  const CFG0 = {
    tarifas: { socio: 0, encargado: 0, auxiliar: 0 },
    tramos: [
      { hasta: 1000000, horas: { socio: 8, encargado: 24, auxiliar: 60 } },
      { hasta: 5000000, horas: { socio: 12, encargado: 40, auxiliar: 100 } },
      { hasta: 20000000, horas: { socio: 20, encargado: 70, auxiliar: 180 } },
      { hasta: null, horas: { socio: 30, encargado: 110, auxiliar: 280 } },
    ],
    recargos: { primer: 30, sucursal: 10, medio: 10, alto: 25, cuentas: 0, facturas: 0, inventario: 0, moneda: 0 },
    viatico: 0, conIva: true, anticipo: 70, validez: 30, prefijo: 'AEEFFa', ciudad: 'Retalhuleu',
    costo: { socio: { sal: 0, pre: 42, fij: 20, vari: 10, otr: 5, hrs: 160 }, encargado: { sal: 0, pre: 42, fij: 20, vari: 10, otr: 5, hrs: 160 }, auxiliar: { sal: 0, pre: 42, fij: 20, vari: 10, otr: 5, hrs: 160 } }, margen: 60,
  };
  const NATURALEZA = [['sa', 'Sociedad anónima'], ['individual', 'Empresa individual'], ['asociacion', 'Asociación civil'], ['ong', 'ONG o entidad no lucrativa'], ['fideicomiso', 'Fideicomiso'], ['cooperativa', 'Cooperativa'], ['otra', 'Otra']];
  const OPINION = [['limpia', 'Limpia (sin salvedades)'], ['salvedades', 'Con salvedades'], ['adversa', 'Adversa'], ['abstencion', 'Abstención']];
  const LLEVA = [['interna', 'Interna (su propio personal)'], ['tercera', 'Tercerizada (otro contador)'], ['firma', 'La lleva la firma']];
  const MODALIDAD = [['presencial', 'Presencial'], ['hibrida', 'Híbrida'], ['remota', 'Remota']];
  const RIESGO_PRE = [['bajo', 'Bajo'], ['moderado', 'Moderado'], ['alto', 'Alto']];
  const RESOL = [['aceptar', 'Aceptar y cotizar'], ['info', 'Solicitar información adicional'], ['declinar', 'Declinar encargo']];
  const ESTADO_TXT = { nuevo: 'Nueva', entrevista: 'En preparación', propuesta: 'Enviada', ganado: 'Ganada', descartado: 'No ganada' };

  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  async function cfg(fresco) {
    if (Z.cfg && !fresco) return Z.cfg;
    const l = (await pedir('leer', { tabla: 'aud_config', cliente_id: 'firma' })).data || [];
    const f = l.find(r => r.clave === 'tarifario');
    Z.cfgBase = f ? f.actualizado_en || null : undefined; Z.cfgId = f ? f.id : null;
    Z.cfg = Object.assign(JSON.parse(JSON.stringify(CFG0)), f && f.valor ? f.valor : {});
    return Z.cfg;
  }
  async function guardarCfg(v) {
    const fila = { cliente_id: 'firma', clave: 'tarifario', valor: v };
    const r = await pedir('guardar', Object.assign({ tabla: 'aud_config', fila }, Z.cfgBase !== undefined ? { base: Z.cfgBase } : {}));
    Z.cfg = v; Z.cfgBase = r.data.actualizado_en; Z.cfgId = r.data.id; return r.data;
  }
  async function leerProp(pid) {
    const l = (await pedir('leer', { tabla: 'aud_propuestas', cliente_id: 'firma' })).data || [];
    return l.find(r => String(r.prospecto_id) === String(pid)) || null;
  }
  async function todasProp() { return (await pedir('leer', { tabla: 'aud_propuestas', cliente_id: 'firma' })).data || []; }
  async function evalCat() {
    if (EVAL) return EVAL;
    EVAL = await fetch('/app/auditos-datos/eval.json').then(r => r.json());
    return EVAL;
  }

  function tramoDe(c, ing) { const t = (c.tramos || []).slice().sort((a, b) => (a.hasta == null) - (b.hasta == null) || num(a.hasta) - num(b.hasta)); return t.find(x => x.hasta == null || ing <= num(x.hasta)) || t[t.length - 1] || null; }
  function costoHora(c, k) { const x = (c.costo || {})[k] || {}, h = num(x.hrs); return h > 0 ? r2(num(x.sal) * (1 + (num(x.pre) + num(x.fij) + num(x.vari) + num(x.otr)) / 100) / h) : 0; }
  function margenDe(calc, hon) { const sin = r2(num(hon) / 1.12 - calc.viaSin); return { m: r2(sin - calc.costo), p: sin > 0 ? (sin - calc.costo) / sin * 100 : 0 }; }
  function peorRiesgo(ev) { const rk = { Alto: 3, Medio: 2, Bajo: 1 }; return ((ev && ev.bloques) || []).reduce((a, b) => (rk[b.riesgo] || 0) > (rk[a] || 0) ? b.riesgo : a, ''); }
  function calcular(st, c) {
    const d = st.datos || {}, ing = num(d.ingresos), t = tramoDe(c, ing), rec = c.recargos || {}, lineas = [];
    let pct = 0;
    if (d.primer === 'si') { pct += num(rec.primer); lineas.push(`Primer año: +${num(rec.primer)} %`); }
    const suc = Math.max(0, num(d.sucursales) - 1); if (suc) { pct += suc * num(rec.sucursal); lineas.push(`${suc} ${suc === 1 ? 'sucursal adicional' : 'sucursales adicionales'}: +${suc * num(rec.sucursal)} %`); }
    const cu = Math.max(0, num(d.cuentas) - 3); if (cu && num(rec.cuentas)) { pct += cu * num(rec.cuentas); lineas.push(`${cu} ${cu === 1 ? 'cuenta bancaria' : 'cuentas bancarias'} después de la tercera: +${cu * num(rec.cuentas)} %`); }
    const fm = Math.floor((num(d.factV) + num(d.factC)) / 500); if (fm && num(rec.facturas)) { pct += fm * num(rec.facturas); lineas.push(`${num(d.factV) + num(d.factC)} facturas al mes: +${fm * num(rec.facturas)} %`); }
    if (num(d.skus) > 500 && num(rec.inventario)) { pct += num(rec.inventario); lineas.push(`Más de 500 productos en inventario: +${num(rec.inventario)} %`); }
    if (d.moneda === 'si' && num(rec.moneda)) { pct += num(rec.moneda); lineas.push(`Opera en moneda extranjera: +${num(rec.moneda)} %`); }
    const pr = peorRiesgo(st.eval); if (pr === 'Alto') { pct += num(rec.alto); lineas.push(`Riesgo alto en la aceptación: +${num(rec.alto)} %`); } else if (pr === 'Medio') { pct += num(rec.medio); lineas.push(`Riesgo medio en la aceptación: +${num(rec.medio)} %`); }
    const horas = {}, filas = [];
    PUESTOS.forEach(([k, n]) => {
      const base = t ? num(t.horas[k]) : 0, calc = Math.round(base * (1 + pct / 100)), man = st.horasMan && st.horasMan[k] != null && st.horasMan[k] !== '' ? num(st.horasMan[k]) : null, h = man != null ? man : calc, tar = num((c.tarifas || {})[k]);
      const ch = costoHora(c, k); horas[k] = h; filas.push({ k, n, base, calc, man, h, tar, m: r2(h * tar), ch, co: r2(h * ch) });
    });
    const sub = r2(filas.reduce((a, f) => a + f.m, 0)), via = r2(num(d.visitas) * num(c.viatico)), antesIva = r2(sub + via), total = c.conIva ? antesIva : r2(antesIva * 1.12);
    const red = total ? Math.ceil(total / 100) * 100 : 0;
    const hTot = filas.reduce((a0, f) => a0 + f.h, 0), costo = r2(filas.reduce((a0, f) => a0 + f.co, 0)), mg = st.margen != null && st.margen !== '' ? num(st.margen) : num(c.margen), viaSin = c.conIva ? r2(via / 1.12) : via, porCosto = costo > 0 ? Math.ceil(r2((costo * (1 + mg / 100) + viaSin) * 1.12) / 100) * 100 : 0;
    return { tramo: t, ing, pct, lineas, filas, horas, sub, via, iva: c.conIva ? 0 : r2(antesIva * 0.12), total, sugerido: red, sinTarifa: !PUESTOS.some(([k]) => num((c.tarifas || {})[k]) > 0), hTot, costo, mg, viaSin, porCosto, sinCosto: !PUESTOS.some(([k]) => costoHora(c, k) > 0) };
  }

  const MW_UN = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
  const MW_DE = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
  const MW_CE = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
  const MW_MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const MW_B = '__________';
  function mwW3(n) { if (n === 100) return 'cien'; const c = Math.floor(n / 100), r = n % 100, p = []; if (c) p.push(MW_CE[c]); if (r) { if (r < 30) p.push(MW_UN[r]); else { const d = Math.floor(r / 10), u = r % 10; p.push(MW_DE[d] + (u ? ' y ' + MW_UN[u] : '')); } } return p.join(' '); }
  const mwApo = t => t.replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un');
  function mwW(n, ap) { n = Math.floor(Math.abs(n)); if (n === 0) return 'cero'; const p = [], m = Math.floor(n / 1e6), k = Math.floor(n % 1e6 / 1000), r = n % 1000; if (m) p.push(m === 1 ? 'un millón' : mwApo(mwW3(m)) + ' millones'); if (k) p.push(k === 1 ? 'mil' : mwApo(mwW3(k)) + ' mil'); if (r) p.push(ap ? mwApo(mwW3(r)) : mwW3(r)); return p.join(' '); }
  const mwQ = n => Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const mwX = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  function valsProp(p, st) {
    const v = {}, ent = String(p.nombre || '').trim(), nit = String(p.nit || '').replace(/\s+/g, ''), d = st.datos || {}, doc = st.doc || {};
    v.ENTIDAD = ent ? ent.toLocaleUpperCase('es') : MW_B; v.NIT = nit || MW_B;
    v.anio = String(d.ejercicio || '').replace(/\D/g, '') || MW_B;
    v.ciudad = doc.ciudad || MW_B; v.domicilio = String(p.direccion || '').trim() || MW_B;
    const f = /^(\d{4})-(\d{2})-(\d{2})$/.exec(doc.fecha || ''); v.fechaPropN = f ? (+f[3]) + ' de ' + MW_MES[+f[2] - 1] + ' de ' + f[1] : MW_B;
    const co = String(doc.corr || '').trim(), pf = String(doc.prefijo || 'AEEFFa').trim(); v.refProp = co ? 'P' + pf + '-' + co.replace('-', '/') : MW_B;
    const hon = r2(num(st.hon));
    if (hon > 0) { const e = Math.floor(hon), c = Math.round((hon - e) * 100); v.honLp = mwW(e, true).toLocaleUpperCase('es') + (e === 1 ? ' QUETZAL' : ' QUETZALES') + (c ? ' CON ' + mwW(c).toLocaleUpperCase('es') + ' CENTAVOS' : ' EXACTOS') + ' (Q.' + mwQ(hon) + ')'; } else v.honLp = MW_B;
    const q1 = num(doc.anticipo);
    if (hon > 0 && q1 > 0 && q1 < 100) { v.propPct1 = String(q1); v.propPct2 = String(100 - q1); const m1 = Math.round(hon * q1) / 100; v.propM1 = 'Q.' + mwQ(m1); v.propM2 = 'Q.' + mwQ(Math.round((hon - m1) * 100) / 100); } else v.propPct1 = v.propPct2 = v.propM1 = v.propM2 = MW_B;
    const a0 = +v.anio || 0;
    v.anio1 = a0 ? String(a0 + 1) : MW_B;
    v.ENTCORTO = ent ? ent.toLocaleUpperCase('es').replace(/,?\s*SOCIEDAD\s+AN[OÓ]NIMA\.?$/, ', S. A.') : MW_B;
    v.EntCorto = ent ? v.ENTCORTO.toLocaleLowerCase('es').replace(/(^|[\s(])([a-záéíóúñü])/g, (x, s0, l) => s0 + l.toLocaleUpperCase('es')).replace(/ (De|Del|Y|E) /g, w => w.toLowerCase()) : MW_B;
    const cm = Math.min(11, Math.max(1, num(doc.corte) || 10)), fm = Math.min(12, Math.max(1, num(doc.finalMes) || 1));
    if (a0) { const rest = MW_MES.slice(cm, 12); v.corteFecha = new Date(a0, cm, 0).getDate() + ' de ' + MW_MES[cm - 1] + ' de ' + a0; v.fase1Desde = '1 de ' + MW_MES[cm] + ' de ' + a0; v.fase1Mes = MW_MES[cm] + ' de ' + a0; v.mesesCorteL = mwW(cm); v.mesesFinal = (rest.length > 1 ? rest.slice(0, -1).join(', ') + ' y ' + rest[rest.length - 1] : rest[0]) + ' de ' + a0; v.fase2Desde = MW_MES[fm - 1] + ' de ' + (a0 + 1); v.entregaPlazo = String(doc.entrega || '').trim() || 'la primera quincena de marzo de ' + (a0 + 1); }
    else v.corteFecha = v.mesesCorteL = v.fase1Desde = v.fase1Mes = v.mesesFinal = v.fase2Desde = v.entregaPlazo = MW_B;
    return v;
  }
  const corto = p => { const n = String(p.nombre || '').replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); const base = (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); return base.charAt(0).toUpperCase() + base.slice(1).toLowerCase() + (/(s\.\s*a\.?|sociedad an[oó]nima)\s*$/i.test(p.nombre || '') ? 'SA' : ''); };
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sept', 'Oct', 'Nov', 'Dic'];
  function nombreWord(p, st) { const y = String((st.datos || {}).ejercicio || '').slice(-2), f = new Date(), m = MES3[f.getMonth()] + String(f.getFullYear()).slice(-2); return ['1 Propuesta', (st.doc && st.doc.corto) || corto(p), y ? 'Audit' + y : '', m].filter(Boolean).join(' ') + '.docx'; }
  async function word(p, st) {
    await A.cargarScript('/app/lib/jszip/jszip.min.js');
    const buf = await fetch('/app/auditos-datos/modelos/prop-modelo.docx').then(r => { if (!r.ok) throw new Error('No encontré la plantilla de la propuesta'); return r.arrayBuffer(); });
    const src = await window.JSZip.loadAsync(buf), v = valsProp(p, st), zip = new window.JSZip();
    for (const n of Object.keys(src.files)) { const f = src.files[n]; if (f.dir) continue; if (/^word\/(document|header\d*|footer\d*)\.xml$/.test(n)) { const x = (await f.async('string')).replace(/\{\{(\w+)\}\}/g, (a, k) => k in v ? mwX(v[k]) : a); zip.file(n, x); } else zip.file(n, await f.async('uint8array')); }
    const blob = await zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', compression: 'DEFLATE' });
    const pend = Object.values(v).filter(x => x === MW_B).length;
    return { blob, nombre: nombreWord(p, st), pend };
  }
  const duenoTelAp = p => p && p.id ? { id: 'pros:' + p.id } : { id: 'firma' };
  async function pdfResumen(p, st, tels) {
    if (!tels && window.MonterrosoTelefonos) return window.MonterrosoTelefonos.elegir(duenoTelAp(p), 'Propuesta de ' + (p.nombre || 'auditoría'), t => pdfResumen(p, st, t));
    const w = window.open('', '_blank'); if (!w) { A.aviso('Permite las ventanas emergentes para ver el PDF'); return; }
    const color = await A.colorSello(), d = st.datos || {}, doc = st.doc || {}, hon = r2(num(st.hon)), q1 = num(doc.anticipo), m1 = q1 > 0 && q1 < 100 ? r2(hon * q1 / 100) : 0;
    const f = /^(\d{4})-(\d{2})-(\d{2})$/.exec(doc.fecha || '') || [], fecha = f.length ? (+f[3]) + ' de ' + MW_MES[+f[2] - 1] + ' de ' + f[1] : '';
    const tipo = FRASE[d.tipo || 'externa'] || FRASE.externa, marco = (MARCOS.find(x => x[0] === d.marco) || [, ''])[1];
    w.document.write(`<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Propuesta de auditoría · ${esc(p.nombre)}</title>
      <link rel="stylesheet" href="/marca/monterroso-tokens.css"><link rel="stylesheet" href="/marca/monterroso-base.css"><link rel="stylesheet" href="/marca/monterroso-documento.css">
      <style>body{background:#d9d4cc}.barra{display:flex;justify-content:center;gap:12px;padding:12px}.sello{display:inline-block;width:120px;height:120px;color:${esc(color)}}@page{margin:0}@media print{.barra{display:none}body{background:#fff}}</style></head><body>
      <div class="barra"><button class="m-btn m-btn-primario" onclick="window.print()" title="Abre la ventana de imprimir; ahí también se guarda como PDF">Imprimir / Guardar PDF</button></div>
      <article class="m-doc marca-vino"><header class="m-doc-membrete"><img class="logo" src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso, Auditores &amp; Consultores">
        <div class="m-doc-contacto">${tels && tels.length && window.MonterrosoTelefonos ? window.MonterrosoTelefonos.html(tels) : '<b>Teléfono</b> (502) 4220-4487<br>'}<b>cpavmonterroso@gmail.com</b><span class="ref">${esc(valsProp(p, st).refProp.replace(MW_B, ''))}</span></div><img class="pluma" src="/marca/membrete/icono-pluma.jpg" alt=""></header>
        <div class="m-doc-titulo"><h1>Propuesta de servicios profesionales</h1><p><b>${esc(tipo.toLocaleUpperCase('es'))}${d.ejercicio ? ' · EJERCICIO ' + esc(d.ejercicio) : ''}</b></p></div>
        <section class="m-doc-cuerpo"><p class="m-doc-fecha">${esc(doc.ciudad || 'Retalhuleu')}, ${esc(fecha)}.</p>
          <div class="m-doc-destinatario">Señores<br><b>${esc(p.nombre)}</b>${p.nit ? '<br>NIT ' + esc(p.nit) : ''}${p.contacto ? '<br>Atención: ' + esc(p.contacto) : ''}<br>Presente.</div>
          <p>Respetables señores:</p>
          <p>Agradecemos la oportunidad de presentarles nuestra propuesta de ${esc(tipo)}${d.ejercicio ? ' del ejercicio del 1 de enero al 31 de diciembre de ' + esc(d.ejercicio) : ''}${marco ? ', conforme a ' + esc(marco) : ''}. El detalle del alcance, la metodología, el equipo y el cronograma va en el documento completo adjunto.</p>
          <table class="m-doc-tabla"><thead><tr><th>Concepto</th><th class="num">Monto</th></tr></thead><tbody>
            <tr><td>Honorarios profesionales${(st.cfgIva !== false) ? ' (IVA incluido)' : ''}</td><td class="num">${Q(hon)}</td></tr>
            ${m1 ? `<tr><td>Anticipo al aceptar la propuesta (${q1} %)</td><td class="num">${Q(m1)}</td></tr><tr><td>Saldo a la entrega del informe (${100 - q1} %)</td><td class="num">${Q(r2(hon - m1))}</td></tr>` : ''}
            <tr class="total"><td><b>Total</b></td><td class="num"><b>${Q(hon)}</b></td></tr></tbody></table>
          ${d.plazo ? `<p>Fecha estimada de entrega del informe: ${esc(d.plazo)}.</p>` : ''}
          ${doc.notas ? `<p>${esc(doc.notas).replace(/\n/g, '<br>')}</p>` : ''}
          <p>Esta propuesta tiene una validez de ${num(doc.validez) || 30} días a partir de esta fecha.</p>
          <div class="m-doc-firmas"><div></div><span class="sello" aria-hidden="true">${A.selloSVG(color, 120, 'sp' + Date.now().toString(36))}</span><div class="m-doc-firma-linea"><b>Firma de Auditoría MONTERROSO</b>Auditores &amp; Consultores</div></div>
        </section><footer class="m-doc-pie">Página | 1</footer></article></body></html>`);
    w.document.close();
  }

  const op = (lista, v, vacio) => `${vacio ? '<option value="">—</option>' : ''}${lista.map(([k, n]) => `<option value="${esc(k)}" ${String(v || '') === String(k) ? 'selected' : ''}>${esc(n)}</option>`).join('')}`;
  const sel = (k, t, lista, v, vacio) => `<label class="erp-campo"><span>${esc(t)}</span><select data-ap="${k}">${op(lista, v, vacio)}</select></label>`;
  const inp = (k, t, v, extra) => `<label class="erp-campo"><span>${esc(t)}</span><input data-ap="${k}" value="${esc(v == null ? '' : v)}" ${extra || ''}></label>`;
  const sino = (k, t, v) => sel(k, t, [['si', 'Sí'], ['no', 'No']], v, true);

  function htmlDatos(p, st) {
    const d = st.datos || {}, c = st.cli ? A.cliDe(st.cli) : null;
    return `<div class="aud-ap-sec"><h4>El prospecto</h4>
      <div class="aud-ap-cli">${A.campoBuscaCliente(st.cli || '')}<small class="m-texto-suave">Si ya es cliente del ERP, búscalo: se toman sus datos${c ? ` · <b>Ligado a ${esc(A.codigoFirma(c))} · ${esc(A.nombreCli(c))}</b> <button type="button" class="m-chip-accion" data-ap-desligar title="Suelta el cliente ligado; lo escrito en la propuesta se queda">Quitar</button>` : ''}.</small></div>
      <div class="erp-campos-2">${inp('p.nombre', 'Nombre o empresa', p.nombre, 'required')}${inp('p.nit', 'NIT', p.nit)}${inp('p.contacto', 'Persona de contacto', p.contacto)}${inp('p.telefono', 'Teléfono (WhatsApp)', p.telefono)}${inp('p.email', 'Correo', p.email, 'type="email"')}${inp('p.direccion', 'Dirección o domicilio fiscal', p.direccion)}</div></div>
      <div class="aud-ap-sec"><h4>Tipo, ejercicio y marco</h4><div class="erp-campos-2">${sel('d.tipo', 'Tipo de auditoría', TIPOS, d.tipo || 'externa')}${inp('d.ejercicio', 'Ejercicio a auditar (año)', d.ejercicio || String(new Date().getFullYear() - 1), 'inputmode="numeric"')}${sel('d.marco', 'Marco', MARCOS, d.marco || 'pymes')}</div></div>`;
  }
  function htmlReu(p, st) {
    const d = st.datos || {}, c = st.cli ? A.cliDe(st.cli) : null;
    const area = (k, t, v, n) => `<label class="erp-campo"><span>${esc(t)}</span><textarea data-ap="${k}" rows="${n || 2}">${esc(v || '')}</textarea></label>`;
    return `<div class="aud-ap-erpnota" data-ap-erpnota></div><p class="m-texto-suave">Cuestionario de evaluación inicial y alcance (NIGC 1 y NIA 210). Las cifras de la sección III dan el tramo y los recargos de los Honorarios. «Word del cuestionario» lo baja lleno; al ganarla se guarda solo en 00.1 de su carpeta.</p>
      <div class="aud-ap-sec"><h4>La reunión</h4><div class="erp-campos-2">${inp('d.fechaReu', 'Fecha de la reunión', d.fechaReu || A.hoyISO(), 'type="date"')}${inp('d.entrevista', 'Quién hizo la entrevista', d.entrevista || A.S.yo.usuario || '')}</div>${area('d.representantes', 'Representantes de la entidad y sus cargos', d.representantes)}</div>
      <div class="aud-ap-sec"><h4>I · Identificación y estructura</h4><div class="erp-campos-2">${inp('d.comercial', 'Nombre comercial', d.comercial)}${sel('d.naturaleza', 'Naturaleza jurídica', NATURALEZA, d.naturaleza, true)}${inp('d.ubicacion', 'Dónde está (municipio y departamento)', d.ubicacion)}${inp('d.sucursales', 'Establecimientos o sucursales', d.sucursales, 'type="number" min="1" placeholder="1"')}${sino('d.grupo', '¿Es parte de un grupo económico?', d.grupo)}</div>
        ${area('d.actividad', 'Actividad principal y secundaria', d.actividad)}${area('d.propiedad', 'Propiedad y gobierno (accionistas o asociados, junta directiva, comité de auditoría)', d.propiedad)}${area('d.relacionadas', 'Partes relacionadas (afiliadas, subsidiarias, casa matriz, operaciones con accionistas o directores)', d.relacionadas)}</div>
      <div class="aud-ap-sec"><h4>II · Alcance e historia</h4><div class="erp-campos-2">${sel('d.para', '¿Para qué lo pide?', PARA, d.para, true)}${sino('d.comparativo', '¿Pide auditar también el período comparativo?', d.comparativo)}${sino('d.primer', '¿Primer año que se audita con la firma?', d.primer || 'si')}${sino('d.auditada', '¿Tiene auditoría del año anterior?', d.auditada)}${inp('d.anterior', '¿Quién la auditaba antes?', d.anterior)}${inp('d.motivoCambio', 'Motivo del cambio de auditor', d.motivoCambio)}${sel('d.opinionAnt', 'Opinión del último dictamen', OPINION, d.opinionAnt, true)}${sino('d.predecesor', '¿Hay restricción para hablar con el auditor anterior?', d.predecesor)}${inp('d.honAnt', 'Honorarios del año anterior (Q)', d.honAnt, 'type="number" min="0" step="0.01"')}</div>
        ${area('d.entregables', 'Entregables además del dictamen y la carta a la gerencia (informes especiales, certificaciones, formatos de reguladores)', d.entregables)}</div>
      <div class="aud-ap-sec"><h4>III · Volumen (para los honorarios)</h4><div class="erp-campos-2">${inp('d.ingresos', 'Ingresos del año (Q)', d.ingresos, 'type="number" min="0" step="0.01"')}${inp('d.activos', 'Activos totales (Q)', d.activos, 'type="number" min="0" step="0.01"')}${inp('d.empleados', 'Empleados en planilla', d.empleados, 'type="number" min="0"')}${inp('d.cuentas', 'Cuentas bancarias activas', d.cuentas, 'type="number" min="0"')}${inp('d.factV', 'Facturas de venta al mes (promedio)', d.factV, 'type="number" min="0"')}${inp('d.factC', 'Facturas de compra o gasto al mes (promedio)', d.factC, 'type="number" min="0"')}${inp('d.skus', 'Productos (SKU) en inventario', d.skus, 'type="number" min="0"')}${sino('d.moneda', '¿Opera en moneda extranjera?', d.moneda)}${inp('d.visitas', 'Visitas con viáticos', d.visitas, 'type="number" min="0"')}</div></div>
      <div class="aud-ap-sec"><h4>IV · Contabilidad, sistemas y control interno</h4><div class="erp-campos-2">${sel('d.lleva', '¿Quién lleva la contabilidad?', LLEVA, d.lleva || (d.conta === 'si' ? 'firma' : ''), true)}${inp('d.contaPersonas', 'Personas en contabilidad y su responsable', d.contaPersonas)}${inp('d.software', 'Sistemas (contable, facturación, inventario, planilla)', d.software)}${inp('d.cierreAl', '¿A qué fecha está cerrada y conciliada?', d.cierreAl, 'type="date"')}${sino('d.manuales', '¿Tiene manuales de políticas y segregación de funciones?', d.manuales)}${sino('d.auditInt', '¿Tiene auditoría interna?', d.auditInt)}${sino('d.conta', '¿La contabilidad la lleva la firma?', d.conta || (c && !A.soloImpuestos(c) ? 'si' : ''))}</div></div>
      <div class="aud-ap-sec"><h4>V · Riesgos y cumplimiento</h4>${area('d.fiscal', 'Revisiones, ajustes o procesos abiertos con la SAT u otro regulador', d.fiscal)}${area('d.litigios', 'Litigios y contingencias (laborales, mercantiles, civiles)', d.litigios)}${area('d.cambios', 'Cambios del período (reestructuras, gerencia, personal contable, sistemas, compra o venta de activos)', d.cambios)}${area('d.marcha', 'Negocio en marcha y fraude (liquidez, convenios bancarios, fraudes conocidos o sospechados en dos años)', d.marcha)}
        <div class="erp-campo"><span>¿Hay algo delicado?</span><div class="erp-etapas-sel">${DELICADO.map(([k, n]) => `<label><input type="checkbox" data-ap-del="${k}" ${(d.delicado || []).includes(k) ? 'checked' : ''}><span>${esc(n)}</span></label>`).join('')}</div></div></div>
      <div class="aud-ap-sec"><h4>VI · Logística y cronograma</h4><div class="erp-campos-2">${inp('d.balanzaEn', '¿Cuándo entrega la balanza y los estados preliminares?', d.balanzaEn, 'type="date"')}${inp('d.plazo', '¿Para cuándo necesita el informe?', d.plazo)}${sel('d.modalidad', 'Modalidad de trabajo', MODALIDAD, d.modalidad, true)}${inp('d.contactoOp', 'Contacto para los requerimientos (nombre y cargo)', d.contactoOp)}${inp('d.contactoTel', 'Su teléfono', d.contactoTel)}${inp('d.contactoMail', 'Su correo', d.contactoMail, 'type="email"')}</div></div>
      <div class="aud-ap-sec"><h4>Uso de la firma (después de la reunión)</h4><div class="erp-campos-2">${sino('d.conflicto', '¿Hay conflictos de interés, vínculos o servicios incompatibles?', d.conflicto)}${sel('d.riesgoPre', 'Riesgo preliminar del encargo', RIESGO_PRE, d.riesgoPre, true)}${sino('d.competencia', '¿La firma tiene experiencia y horas para el plazo?', d.competencia)}${sel('d.resolucion', 'Resolución preliminar', RESOL, d.resolucion, true)}</div>
        <label class="erp-campo"><span>Notas del prospecto</span><textarea data-ap="d.notas" rows="3">${esc(d.notas || '')}</textarea></label></div>
      <div class="aud-ap-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ap-reu-word title="Baja a Descargas el Word del cuestionario ya lleno">Word del cuestionario</button></div>`;
  }
  const REU_X = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  function reuTexto(p, st) {
    const d = st.datos || {}, t = (l, k) => ((l.find(x => x[0] === k) || [])[1]) || '', sn = v => v === 'si' ? 'Sí' : v === 'no' ? 'No' : '', fecha = v => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ''); return m ? (+m[3]) + ' de ' + MW_MES[+m[2] - 1] + ' de ' + m[1] : v || ''; }, qn = v => v === '' || v == null ? '' : Q(num(v));
    return [
      ['T', 'CUESTIONARIO DE EVALUACIÓN INICIAL Y ALCANCE DE AUDITORÍA FINANCIERA'],
      ['L', 'Fecha de la reunión', fecha(d.fechaReu)], ['L', 'Entidad evaluada', p.nombre], ['L', 'NIT', p.nit], ['L', 'Representantes y cargos', d.representantes || p.contacto], ['L', 'Auditor responsable de la entrevista', d.entrevista],
      ['H', 'Sección I · Identificación general y estructura corporativa'],
      ['L', 'Razón social', p.nombre], ['L', 'Nombre comercial', d.comercial], ['L', 'Naturaleza jurídica', t(NATURALEZA, d.naturaleza)], ['L', 'Actividad principal y secundaria', d.actividad], ['L', 'Propiedad y gobierno corporativo', d.propiedad], ['L', 'Ubicación', d.ubicacion], ['L', 'Establecimientos o sucursales', d.sucursales], ['L', 'Parte de un grupo económico', sn(d.grupo)], ['L', 'Partes relacionadas', d.relacionadas],
      ['H', 'Sección II · Alcance del encargo y marco normativo'],
      ['L', 'Tipo de auditoría', t(TIPOS, d.tipo || 'externa')], ['L', 'Propósito', t(PARA, d.para)], ['L', 'Ejercicio a auditar', d.ejercicio], ['L', 'Período comparativo', sn(d.comparativo)], ['L', 'Marco de información financiera', t(MARCOS, d.marco || 'pymes')], ['L', 'Entregables', d.entregables],
      ['L', 'Auditado el año anterior', sn(d.auditada)], ['L', 'Firma auditora anterior', d.anterior], ['L', 'Motivo del cambio', d.motivoCambio], ['L', 'Opinión del último dictamen', t(OPINION, d.opinionAnt)], ['L', 'Restricción para comunicarse con el auditor predecesor', sn(d.predecesor)],
      ['H', 'Sección III · Volumen operativo'],
      ['L', 'Ingresos anuales', qn(d.ingresos)], ['L', 'Activos totales', qn(d.activos)], ['L', 'Empleados en planilla', d.empleados], ['L', 'Cuentas bancarias activas', d.cuentas], ['L', 'Facturas de venta al mes', d.factV], ['L', 'Facturas de compra o gasto al mes', d.factC], ['L', 'Productos (SKU) en inventario', d.skus], ['L', 'Operaciones en moneda extranjera', sn(d.moneda)],
      ['H', 'Sección IV · Estructura contable, sistemas y control interno'],
      ['L', 'Quién lleva la contabilidad', t(LLEVA, d.lleva)], ['L', 'Personas en contabilidad y responsable', d.contaPersonas], ['L', 'Sistemas de información', d.software], ['L', 'Cerrada y conciliada al', fecha(d.cierreAl)], ['L', 'Manuales y segregación de funciones', sn(d.manuales)], ['L', 'Auditoría interna', sn(d.auditInt)],
      ['H', 'Sección V · Evaluación preliminar de riesgos y cumplimiento'],
      ['L', 'Situación fiscal y regulatoria', d.fiscal], ['L', 'Litigios y contingencias', d.litigios], ['L', 'Cambios relevantes en el período', d.cambios], ['L', 'Negocio en marcha y fraude', d.marcha], ['L', 'Asuntos delicados', (d.delicado || []).map(k => t(DELICADO, k)).join(', ')],
      ['H', 'Sección VI · Logística y cronograma'],
      ['L', 'Entrega de la balanza y estados preliminares', fecha(d.balanzaEn)], ['L', 'Fecha límite del informe', d.plazo], ['L', 'Modalidad de trabajo', t(MODALIDAD, d.modalidad)], ['L', 'Contacto operativo', [d.contactoOp, d.contactoTel, d.contactoMail].filter(Boolean).join(' · ')],
      ['H', 'Uso exclusivo de la firma'],
      ['L', 'Conflictos de interés o servicios incompatibles', sn(d.conflicto)], ['L', 'Riesgo preliminar del encargo', t(RIESGO_PRE, d.riesgoPre)], ['L', 'Competencia y recursos', sn(d.competencia)], ['L', 'Resolución preliminar', t(RESOL, d.resolucion)], ['L', 'Notas', d.notas],
    ];
  }
  function nombreReu(p, st) { const y = String((st.datos || {}).ejercicio || '').slice(-2), f = new Date(), m = MES3[f.getMonth()] + String(f.getFullYear()).slice(-2); return ['00.1 Primera reunion', (st.doc && st.doc.corto) || corto(p), y ? 'Audit' + y : '', m].filter(Boolean).join(' ') + '.docx'; }
  async function wordReu(p, st, lista, nom) {
    await A.cargarScript('/app/lib/jszip/jszip.min.js');
    const buf = await fetch('/app/auditos-datos/modelos/prop.docx').then(r => { if (!r.ok) throw new Error('No encontré la plantilla de la firma'); return r.arrayBuffer(); });
    const src = await window.JSZip.loadAsync(buf), zip = new window.JSZip();
    const F = '<w:rFonts w:ascii="Miriam Fixed" w:hAnsi="Miriam Fixed" w:cs="Miriam Fixed"/>', run = (x, b, sz) => `<w:r><w:rPr>${F}${b ? '<w:b/>' : ''}<w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr><w:t xml:space="preserve">${REU_X(x)}</w:t></w:r>`;
    const par = (inner, extra) => `<w:p><w:pPr><w:spacing w:after="80" w:line="276" w:lineRule="auto"/>${extra || ''}</w:pPr>${inner}</w:p>`;
    const cuerpo = (lista || reuTexto(p, st)).map(([k, a, b]) => k === 'T' ? par(run(a, true, 26), '<w:jc w:val="center"/><w:spacing w:after="240"/>') : k === 'H' ? par(run(a, true, 22), '<w:spacing w:before="240" w:after="120"/>') : par(run(a + ': ', true, 20) + run(b === '' || b == null ? MW_B : String(b), false, 20))).join('');
    for (const n of Object.keys(src.files)) { const f = src.files[n]; if (f.dir) continue;
      if (n === 'word/document.xml') { const x = await f.async('string'), i = x.indexOf('<w:body>') + 8, k = x.lastIndexOf('<w:sectPr'); zip.file(n, x.slice(0, i) + cuerpo + x.slice(k)); }
      else zip.file(n, await f.async('uint8array')); }
    const blob = await zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', compression: 'DEFLATE' });
    return { blob, nombre: nom || nombreReu(p, st) };
  }
  const EV_M = [
    [['Sí', 3, 'r'], ['Negativa', 3, 's', 'rep'], ['Sí', 3, 'r'], ['Sí', 1, 'si'], ['Sí', 1, 'si'], ['Sí', 1, ''], ['No', 3, 'r']],
    [['Sí', 1, 'si'], ['Sí', 1, 'r'], ['Sí', 1, ''], ['No', 2, 'r'], ['Sí', 1, ''], ['Sí', 1, 'r'], ['Sí', 1, 'r'], ['Sí', 1, 'r']],
    [['No', 1, ''], ['No', 1, 'no'], ['Sí', 2, 'r'], ['No', 1, ''], ['No', 1, ''], ['No', 1, ''], ['No', 2, 'r'], ['No', 2, 'r'], ['No', 2, 'r'], ['No', 2, 'r'], ['Sí', 1, 'r'], ['No', 1, ''], ['Sí', 2, 'r'], ['Sí', 1, 'r'], ['Sí', 2, 'r']],
    [['Sí', 3, 'r'], ['Sí', 1, 'si'], ['Sí', 1, ''], ['Sí', 1, ''], ['Sí', 2, 'si'], ['Sí', 1, 'si'], ['Sí', 1, 'si'], ['Sí', 1, 'si']],
  ];
  const EV_OP = { sn: ['Sí', 'No', 'N/A'], rep: ['Positiva', 'Neutral', 'Negativa', 'N/A'] };
  const EV_RK = { Bajo: 1, Medio: 2, Alto: 3 };
  const evM = (b, q) => { const m = (EV_M[b] || [])[q] || ['Sí', 1, '']; return { r: m[0], w: m[1], x: m[2], o: m[3] || 'sn' }; };
  const evPide = (b, q, v) => { const m = evM(b, q); return !!v && v !== 'N/A' && (m.x === 's' || (m.x === 'r' && v === m.r) || (m.x === 'si' && v === 'Sí') || (m.x === 'no' && v === 'No')); };
  const evNom = b => String(b.t || '').replace(/^\d+\s*·\s*/, '');
  function evAuto(b, eb, n) {
    const r = (eb && eb.r) || []; let s = 0, t = 0, duro = false, hechas = 0;
    for (let q = 0; q < n; q++) { const v = r[q]; if (!v) continue; hechas++; if (v === 'N/A') continue; const m = evM(b, q); t += m.w; if (v === m.r) { s += m.w; if (m.w >= 3) duro = true; } }
    if (hechas < n) return { nivel: '', s, t, hechas };
    const k = t ? s / t : 0;
    return { nivel: duro || k >= 0.4 ? 'Alto' : k >= 0.15 ? 'Medio' : 'Bajo', s, t, hechas };
  }
  function evRepasar(st, cat) {
    const o = cat && cat['PL-39']; if (!o) return; st.eval = st.eval || { bloques: [] }; st.eval.bloques = st.eval.bloques || [];
    o.bloques.forEach((bl, i) => {
      const eb = st.eval.bloques[i] = st.eval.bloques[i] || { r: [], riesgo: '', mitig: '' };
      eb.r = eb.r || []; eb.x = eb.x || [];
      if (eb.man === undefined) eb.man = eb.riesgo || '';
      const a = evAuto(i, eb, bl.q.length), man = eb.man || '';
      eb.auto = a.nivel; eb.puntos = a.t ? a.s + ' de ' + a.t : '';
      eb.riesgo = !man ? a.nivel : !a.nivel ? man : EV_RK[man] >= EV_RK[a.nivel] || String(eb.motivo || '').trim() ? man : a.nivel;
    });
  }
  function evFaltas(st, cat) {
    const o = cat && cat['PL-39'], out = []; if (!o) return out; const bl = (st.eval && st.eval.bloques) || [];
    o.bloques.forEach((b, i) => {
      const eb = bl[i] || {}, r = eb.r || [], nom = evNom(b);
      const sin = b.q.filter((_, q) => !r[q]).length; if (sin) out.push(`${nom}: ${sin} ${sin === 1 ? 'pregunta sin contestar' : 'preguntas sin contestar'}`);
      const sx = b.q.filter((_, q) => evPide(i, q, r[q]) && !String((eb.x || [])[q] || '').trim()).length; if (sx) out.push(`${nom}: falta explicar ${sx} ${sx === 1 ? 'respuesta' : 'respuestas'}`);
      if (eb.man && eb.auto && EV_RK[eb.man] < EV_RK[eb.auto] && !String(eb.motivo || '').trim()) out.push(`${nom}: bajaste el riesgo a ${eb.man.toLowerCase()} sin escribir el motivo`);
      if ((eb.riesgo === 'Medio' || eb.riesgo === 'Alto') && !String(eb.mitig || '').trim()) out.push(`${nom}: riesgo ${eb.riesgo.toLowerCase()} sin mitigantes`);
    });
    return out;
  }
  const evChip = v => v === 'Alto' ? 'mal' : v === 'Medio' ? 'medio' : v === 'Bajo' ? 'ok' : '';
  function htmlEvFalta(st, cat) {
    const fl = evFaltas(st, cat);
    return fl.length ? `<details class="aud-ev-falta" open><summary><b>Qué falta · ${fl.length}</b></summary><ul>${fl.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>` : '<p class="aud-ev-listo">La evaluación de aceptación está completa.</p>';
  }
  function evTexto(p, st, cat) {
    const o = cat['PL-39'], bl = (st.eval && st.eval.bloques) || [];
    const L = [['T', 'Evaluación de aceptación del cliente (NIGC 1)'], ['L', 'Cliente o prospecto', p.nombre], ['L', 'NIT', p.nit], ['L', 'Ejercicio a auditar', (st.datos || {}).ejercicio], ['L', 'Riesgo de la aceptación', peorRiesgo(st.eval) || 'Sin terminar'], ['L', 'Fecha', A.hoyISO().split('-').reverse().join('/')]];
    o.bloques.forEach((b, i) => {
      const eb = bl[i] || {}; L.push(['H', 'Bloque ' + b.t]);
      b.q.forEach((q, j) => { L.push(['L', (j + 1) + '. ' + String(q).replace(/\.$/, ''), (eb.r || [])[j] || '']); const x = String((eb.x || [])[j] || '').trim(); if (x) L.push(['L', 'Explicación', x]); });
      L.push(['L', 'Riesgo calculado', eb.auto ? eb.auto + (eb.puntos ? ' (' + eb.puntos + ' puntos)' : '') : 'Sin calcular']);
      if (eb.man && eb.man !== eb.auto) L.push(['L', 'Riesgo que puso el socio', eb.man]);
      if (String(eb.motivo || '').trim()) L.push(['L', 'Motivo del cambio', eb.motivo]);
      L.push(['L', 'Riesgo del bloque', eb.riesgo]); L.push(['L', 'Mitigantes', eb.mitig]);
    });
    return L;
  }
  function htmlEval(st, cat) {
    evRepasar(st, cat);
    const ev = st.eval, o = cat['PL-39'];
    const peor = peorRiesgo(ev), tot = o.bloques.reduce((a, b) => a + b.q.length, 0), hechas = (ev.bloques || []).reduce((a, b) => a + (b.r || []).filter(Boolean).length, 0);
    const altoAntes = (ev.bloques || []).slice(0, 3).map((x, k) => x && x.riesgo === 'Alto' ? evNom(o.bloques[k]) : '').filter(Boolean);
    return `<div class="aud-ap-sec aud-dd-card"><h4>Debida diligencia del cliente (Decreto 15-2026)</h4><div data-ap-ddc-res>${A.htmlBarra('Leyendo…')}</div></div>
      <h4 class="aud-ap-sec">Evaluación de aceptación (NIGC 1)</h4><p class="m-texto-suave">${esc(o.o)} Cada respuesta que sube el riesgo se marca en ámbar; el riesgo de cada bloque se calcula solo y puedes subirlo, o bajarlo escribiendo el motivo.</p>
      <div class="aud-ap-res"><span class="aud-chip ${evChip(peor)}" data-ap-ev-peor>${peor ? 'Riesgo ' + esc(peor.toLowerCase()) : 'Sin evaluar'}</span><small>${hechas} de ${tot} preguntas contestadas</small><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ap-ev-word title="Baja a Descargas el Word de la evaluación con las respuestas, las explicaciones, el riesgo y los mitigantes">Word de la aceptación</button></div>
      <div data-ap-ev-falta>${htmlEvFalta(st, cat)}</div>
      ${o.bloques.map((b, i) => { const eb = (ev.bloques || [])[i] || {}, man = eb.man || '', baja = man && eb.auto && EV_RK[man] < EV_RK[eb.auto]; return `<details class="aud-ap-blq" ${i === 0 ? 'open' : ''}><summary><b>${esc(b.t)}</b><span class="aud-chip ${evChip(eb.riesgo)}" data-ap-ev-chip="${i}">${esc(eb.riesgo || 'Sin evaluar')}</span></summary>
        <ol class="aud-ap-preg">${b.q.map((q, j) => { const m = evM(i, j), v = (eb.r || [])[j] || '', x = String((eb.x || [])[j] || ''), pide = evPide(i, j, v), sug = i === 3 && j === 0 && !v ? (altoAntes.length ? `Según los bloques anteriores: Sí (riesgo alto en ${altoAntes.join(', ')})` : (ev.bloques || []).slice(0, 3).every(z => z && z.riesgo) ? 'Según los bloques anteriores: No' : '') : '';
          return `<li class="aud-ev-q"><span>${esc(q)}${sug ? `<small class="aud-ev-sug">${esc(sug)}</small>` : ''}</span><span class="aud-sn aud-sn-ev" role="radiogroup" aria-label="Respuesta a la pregunta ${j + 1}">${EV_OP[m.o].map(t => `<button type="button" role="radio" data-ap-evb="${i}|${j}" data-r="${esc(t)}" data-v="${t === m.r ? 'ries' : 'ok'}" aria-checked="${v === t}" title="${v === t ? 'Quita la respuesta «' + esc(t) + '»' : t === m.r ? 'Contesta «' + esc(t) + '»: sube el riesgo de este bloque' : 'Contesta «' + esc(t) + '»'}">${esc(t)}</button>`).join('')}<input type="hidden" data-ap-ev="${i}|${j}" value="${esc(v)}"></span>${pide || x.trim() ? `<label class="erp-campo aud-ev-x"><span>${m.x === 'si' || m.x === 'no' ? 'Indica cuál o explica' : m.x === 's' ? 'Explica en qué te basas' : 'Explica por qué'}${pide && !x.trim() ? ' · falta' : ''}</span><textarea rows="2" data-ap-evx="${i}|${j}">${esc(x)}</textarea></label>` : ''}</li>`; }).join('')}</ol>
        <div class="aud-ev-blr"><p class="aud-ev-calc"><span>Riesgo calculado</span><span class="aud-chip ${evChip(eb.auto)}">${esc(eb.auto || 'Falta contestar')}</span>${eb.puntos ? `<small>${esc(eb.puntos)} puntos</small>` : ''}</p>
          <div class="erp-campo"><span>Riesgo de este bloque</span><span class="aud-sn aud-sn-ev" role="radiogroup" aria-label="Riesgo del bloque ${esc(evNom(b))}">${[['', 'El calculado'], ['Bajo', 'Bajo'], ['Medio', 'Medio'], ['Alto', 'Alto']].map(([k, t]) => `<button type="button" role="radio" data-ap-evrb="${i}" data-r="${k}" data-v="${k ? 'n' + k : 'calc'}" aria-checked="${man === k}" title="${!k ? 'Usa el riesgo que sale de las respuestas' : eb.auto && EV_RK[k] < EV_RK[eb.auto] ? 'Lo baja a ' + t.toLowerCase() + ': tendrás que escribir el motivo' : 'Pone el riesgo de este bloque en ' + t.toLowerCase()}">${t}</button>`).join('')}<input type="hidden" data-ap-evr="${i}" value="${esc(man)}"></span></div>
          ${baja ? `<label class="erp-campo"><span>Por qué lo bajas de ${esc(eb.auto.toLowerCase())} a ${esc(man.toLowerCase())}${String(eb.motivo || '').trim() ? '' : ' · falta'}</span><textarea rows="2" data-ap-evmo="${i}">${esc(eb.motivo || '')}</textarea></label>` : ''}
          <label class="erp-campo"><span>Mitigantes${(eb.riesgo === 'Medio' || eb.riesgo === 'Alto') && !String(eb.mitig || '').trim() ? ' · faltan por el riesgo ' + esc(eb.riesgo.toLowerCase()) : ''}</span><textarea rows="2" data-ap-evm="${i}">${esc(eb.mitig || '')}</textarea></label></div></details>`; }).join('')}`;
  }
  function htmlHon(st, c, calc) {
    const doc = st.doc || {}, d = st.datos || {};
    const pc = h => calc.hTot ? (Math.round(h / calc.hTot * 1000) / 10).toLocaleString('es-GT') + ' %' : '—', hon = st.hon != null ? num(st.hon) : calc.sugerido, sel = st.hon == null || hon === calc.sugerido ? 'tramo' : hon === calc.porCosto ? 'costo' : '';
    const mt = x => `${Q(x.m)} · ${(Math.round(x.p * 10) / 10).toLocaleString('es-GT')} % del honorario`, mgH = margenDe(calc, hon), jf = window.MonterrosoAuditos.jefe();
    const usar = (v, k) => `<div class="aud-ap-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ap-usar="${v}" aria-pressed="${sel === k}" title="Usa ${Q(v)} como honorario de la propuesta">${sel === k ? 'En uso' : 'Usar este'}</button></div>`;
    const ops = `<div class="aud-ap-ops"><div class="aud-ap-op${sel === 'tramo' ? ' sel' : ''}"><span class="aud-ap-opt">Por tramo y tarifa</span><b class="aud-ap-opm">${Q(calc.sugerido)}</b><small>${Q(r2(calc.sub + calc.via))} ${c.conIva ? 'con IVA' : '+ IVA'}, redondeado a la centena.</small>${calc.sinCosto ? '' : `<small>Margen: ${mt(margenDe(calc, calc.sugerido))}</small>`}${calc.sugerido ? usar(calc.sugerido, 'tramo') : ''}</div>`
      + `<div class="aud-ap-op${sel === 'costo' ? ' sel' : ''}"><span class="aud-ap-opt">Por costo + margen (AD-07)</span>${calc.sinCosto ? `<small>${jf ? 'Pon el costo por hora de cada puesto en Configuración › Tarifario › Auditoría.' : 'Pídele a administración que ponga el costo por hora en el Tarifario.'}</small>` : `<b class="aud-ap-opm">${Q(calc.porCosto)}</b><small>Costo ${Q(calc.costo)} + ${calc.mg} %${calc.via ? ' + viáticos' : ''}, + IVA, redondeado a la centena.</small><small>Margen: ${mt(margenDe(calc, calc.porCosto))}</small><label class="erp-campo"><span>Margen sobre el costo (%)</span><input type="number" min="0" step="1" data-ap="margen" value="${st.margen != null ? esc(st.margen) : ''}" placeholder="${num(c.margen)}"></label>${usar(calc.porCosto, 'costo')}`}</div></div>`;
    return `${calc.sinTarifa ? `<p class="erp-rtu-avisos">Las tarifas por hora están en Q0. ${window.MonterrosoAuditos.jefe() ? 'Ponlas aquí mismo; al guardarlas se recalculan los honorarios.</p><div class="aud-ap-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ap-tarifas title="Abre el tarifario de auditoría encima de esta propuesta; al guardarlo se recalculan los honorarios">Poner las tarifas</button></div>' : 'Pídele a administración que las ponga en el Tarifario.</p>'}` : ''}
      <p class="m-texto-suave">Tramo: ${calc.tramo ? (calc.tramo.hasta == null ? 'más de ' + Q(((c.tramos || []).filter(x => x.hasta != null).slice(-1)[0] || {}).hasta || 0) : 'hasta ' + Q(calc.tramo.hasta)) : '—'} de ingresos del año${calc.ing ? ' (' + Q(calc.ing) + ')' : ''}.${calc.lineas.length ? ' Recargos: ' + esc(calc.lineas.join(' · ')) + '.' : ''}</p>
      <div class="aud-ap-filas" role="table" aria-label="Horas por puesto"><div class="aud-ap-fila aud-ap-f7 aud-ap-cab" role="row"><span role="columnheader">Puesto</span><span role="columnheader">Horas</span><span role="columnheader">% de horas</span><span role="columnheader">Tarifa</span><span role="columnheader">Por tarifa</span><span role="columnheader">Costo por hora</span><span role="columnheader">Costo</span></div>
        ${calc.filas.map(f => `<div class="aud-ap-fila aud-ap-f7" role="row"><b role="cell">${esc(f.n)}</b><label role="cell"><small>Horas</small><input class="aud-ap-h" type="number" min="0" data-ap-h="${f.k}" value="${f.man != null ? f.man : ''}" placeholder="${f.calc}" aria-label="Horas de ${esc(f.n)}"></label><span role="cell" class="aud-ap-m"><small>% de horas</small>${pc(f.h)}</span><span role="cell" class="aud-ap-m"><small>Tarifa</small>${Q(f.tar)}</span><span role="cell" class="aud-ap-m"><small>Por tarifa</small>${Q(f.m)}</span><span role="cell" class="aud-ap-m"><small>Costo por hora</small>${f.ch ? Q(f.ch) : '—'}</span><span role="cell" class="aud-ap-m"><small>Costo</small>${f.ch ? Q(f.co) : '—'}</span></div>`).join('')}
        <div class="aud-ap-fila aud-ap-f7 aud-ap-tot" role="row"><b role="cell">Total</b><span role="cell" class="aud-ap-m"><small>Horas</small>${calc.hTot}</span><span role="cell" class="aud-ap-m"><small>% de horas</small>${calc.hTot ? '100 %' : '—'}</span><span role="cell" class="aud-ap-m"><small>Tarifa</small>${calc.hTot ? 'Promedio ' + Q(r2(calc.sub / calc.hTot)) : '—'}</span><span role="cell" class="aud-ap-m"><small>Por tarifa</small>${Q(calc.sub)}</span><span role="cell" class="aud-ap-m"><small>Costo por hora</small>${calc.hTot && calc.costo ? 'Promedio ' + Q(r2(calc.costo / calc.hTot)) : '—'}</span><span role="cell" class="aud-ap-m"><small>Costo</small>${calc.costo ? Q(calc.costo) : '—'}</span></div>
        ${calc.via ? `<div class="aud-ap-fila aud-ap-otro" role="row"><span role="cell">Viáticos (${num(d.visitas)} × ${Q(c.viatico)})</span><span role="cell" class="aud-ap-m">${Q(calc.via)}</span></div>` : ''}
        ${calc.iva ? `<div class="aud-ap-fila aud-ap-otro" role="row"><span role="cell">IVA 12 %</span><span role="cell" class="aud-ap-m">${Q(calc.iva)}</span></div>` : ''}
        <div class="aud-ap-fila aud-ap-otro aud-ap-tot" role="row"><b role="cell">Sugerido (redondeado a la centena)</b><b role="cell" class="aud-ap-m">${Q(calc.sugerido)}</b></div></div>
      ${ops}
      ${d.honAnt ? `<p class="m-texto-suave">El año anterior: ${Q(num(d.honAnt))}.</p>` : ''}
      <div class="erp-campos-2"><label class="erp-campo"><span>Honorarios que se proponen (Q, IVA incluido)</span><input type="number" min="0" step="0.01" data-ap="hon" value="${esc(st.hon != null ? st.hon : '')}" placeholder="${calc.sugerido || ''}"></label>
        ${inp('doc.anticipo', 'Anticipo al aceptar (%)', doc.anticipo != null ? doc.anticipo : c.anticipo, 'type="number" min="0" max="100"')}${inp('doc.validez', 'Validez (días)', doc.validez != null ? doc.validez : c.validez, 'type="number" min="1"')}${inp('doc.fecha', 'Fecha de la propuesta', doc.fecha || A.hoyISO(), 'type="date"')}</div>
      ${calc.sinCosto || !hon ? '' : mgH.m < 0 ? `<p class="erp-rtu-avisos">Con ${Q(hon)} el honorario queda por debajo del costo de las horas (${Q(calc.costo)}): pierdes ${Q(-mgH.m)}.</p>` : `<p class="m-texto-suave">Con ${Q(hon)}: margen ${mt(mgH)}.</p>`}
      <p class="m-texto-suave">Si dejas los honorarios en blanco se usa el sugerido por tramo. Las horas en blanco son las calculadas.</p>${!calc.sinTarifa && window.MonterrosoAuditos.jefe() ? '<div class="aud-ap-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ap-tarifas title="Abre el tarifario de auditoría encima de esta propuesta; al guardarlo se recalculan los honorarios">Cambiar las tarifas</button></div>' : ''}`;
  }
  function htmlDoc(p, st, c) {
    const doc = st.doc || {}, pr = peorRiesgo(st.eval), bl = (st.eval && st.eval.bloques) || [], falta = bl.filter(b => b && b.riesgo).length < 4;
    return `${pr === 'Alto' ? '<p class="erp-rtu-avisos">La aceptación salió con riesgo alto. Revisa los mitigantes antes de enviarla.</p>' : falta ? '<p class="erp-rtu-avisos">Falta terminar la evaluación de aceptación (el riesgo de cada bloque).</p>' : ''}
      <div class="erp-campos-2">${inp('doc.corr', 'Correlativo (para la referencia)', doc.corr, 'placeholder="09-2026"')}${inp('doc.prefijo', 'Prefijo de la referencia', doc.prefijo || c.prefijo)}${inp('doc.ciudad', 'Ciudad desde donde se firma', doc.ciudad || c.ciudad)}${inp('doc.corto', 'Nombre corto (para el archivo)', doc.corto || corto(p))}</div>
      <h4 class="aud-ap-sec">Forma de trabajo y plazos</h4><p class="m-texto-suave">Por fases, como en el modelo: la visita preliminar revisa hasta el fin del mes que escojas; la visita final y el cierre van el año siguiente; y la fecha en que se entrega el informe.</p>
      <div class="erp-campos-2">${sel('doc.corte', 'Visita preliminar: corte al fin de', MW_MES.slice(0, 11).map((m, i) => [String(i + 1), m.charAt(0).toUpperCase() + m.slice(1)]), doc.corte || '10')}${sel('doc.finalMes', 'Visita final y cierre desde (año siguiente)', MW_MES.slice(0, 6).map((m, i) => [String(i + 1), m.charAt(0).toUpperCase() + m.slice(1)]), doc.finalMes || '1')}${inp('doc.entrega', 'Entrega del informe a más tardar', doc.entrega, 'placeholder="la primera quincena de marzo del año siguiente"')}</div>
      <label class="erp-campo"><span>Notas para el cliente (salen en el PDF resumen)</span><textarea rows="3" data-ap="doc.notas">${esc(doc.notas || '')}</textarea></label>
      <p class="m-texto-suave">El Word es tu propuesta completa con su formato de siempre; sale con el nombre «${esc(nombreWord(p, st))}». El PDF resumen lleva el membrete y el sello. Mientras no se gane, el Word se guarda en Descargas; al ganarla pasa a su carpeta legal.</p>
      <div class="aud-ap-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ap-word title="Baja a Descargas el Word de la propuesta completa">Bajar el Word</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ap-pdf title="Abre en otra ventana el resumen con membrete y sello para guardarlo en PDF">Ver PDF resumen</button><button type="button" class="m-btn m-btn-primario m-btn-sm" data-ap-wa title="Baja el Word, abre el PDF resumen y WhatsApp con el mensaje; la marca como enviada">Enviar por WhatsApp</button></div>
      ${st.enviada_en ? `<p class="m-texto-suave">Enviada el ${esc(String(st.enviada_en).slice(0, 10))}.</p>` : ''}
      <div class="aud-ap-sec"><h4>Resultado</h4><div class="aud-ap-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ap-gano title="La marca como ganada; si eres administración, sigue con crear la auditoría">Se ganó</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ap-perdio title="Te pide el motivo y la guarda como no ganada">No se ganó</button></div>
      <p class="m-texto-suave">Estado: <b>${esc(ESTADO_TXT[p.estado || 'nuevo'] || p.estado)}</b>${p.motivo_descarte ? ' · ' + esc(p.motivo_descarte) : ''}.</p></div>`;
  }

  const VAC = v => v == null || String(v).trim() === '';
  const CAMPOS_ERP = ['comercial', 'naturaleza', 'ubicacion', 'sucursales', 'actividad', 'propiedad', 'representantes', 'ingresos', 'activos', 'empleados', 'cuentas', 'factV', 'factC', 'moneda', 'contactoOp', 'contactoTel', 'contactoMail'];
  const PERF = new Map();
  function perfilDe(cli, anio, otra) {
    const c = cli && A.cliDe(cli); if (!c || !A.perfilAud) return Promise.resolve(null);
    const k = cli + '|' + anio; if (otra) PERF.delete(k);
    if (!PERF.has(k)) PERF.set(k, A.perfilAud(c, anio).catch(() => { PERF.delete(k); return null; }));
    return PERF.get(k);
  }
  function llenarDatos(st, P) {
    const d = st.datos, E = d._erp = d._erp || {}, M = d._man || {}, cambio = [];
    CAMPOS_ERP.forEach(k => { const v = P[k]; if (VAC(v) || M[k]) return; const s = String(v), cur = d[k]; if (VAC(cur) || (E[k] != null && String(cur) === E[k])) { if (String(cur == null ? '' : cur) !== s) cambio.push(k); d[k] = s; E[k] = s; } });
    return cambio;
  }
  const BORR_K = () => 'aud_borr:' + ((A.S.yo && A.S.yo.id) || 'yo');
  async function leerBorr(forzar) {
    if (!A.borrAud) return null;
    if (Z.borr && !forzar) return Z.borr;
    try { const r = await A.borrAud.leer(BORR_K()); Z.borr = { id: r ? r.id : null, l: (r && r.valor && r.valor.l) || {} }; } catch (x) { Z.borr = Z.borr || { id: null, l: {} }; }
    return Z.borr;
  }
  function guardarBorr() {
    Z.borrCola = (Z.borrCola || Promise.resolve()).then(async () => { const B = Z.borr; if (!B || !A.borrAud) return false; try { const id = await A.borrAud.guardar(BORR_K(), { l: B.l }, B.id); if (!id) return false; B.id = id; return true; } catch (x) { return false; } });
    return Z.borrCola;
  }
  const cuandoB = s => { const d = new Date(s); return isNaN(d) ? '' : d.toLocaleString('es-GT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); };
  const TAB_N = { datos: '1 · Prospecto', reu: '2 · Primera reunión', eval: '3 · Aceptación', hon: '4 · Honorarios', doc: '5 · Propuesta' };
  function htmlBorrAviso(B, k, fila) {
    if (k) { const x = B.l[k]; const desp = fila && fila.actualizado_en && x.base !== fila.actualizado_en;
      return `<div class="aud-ap-borr" data-ap-borr role="status"><p><b>Tienes cambios sin guardar</b> del ${esc(cuandoB(x.en))}${x.tab && TAB_N[x.tab] ? `, en «${esc(TAB_N[x.tab])}»` : ''}.${desp ? ' La propuesta se guardó después de tu borrador: si sigues con lo tuyo, al guardar reemplaza lo de esa vez.' : ''}</p>
        <div class="aud-ap-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ap-borr-no title="Borra el borrador y deja la propuesta como se guardó la última vez">Empezar de nuevo</button><button type="button" class="m-btn m-btn-secundario m-btn-sm aud-ap-borr-si" data-ap-borr-si="${esc(k)}" title="Pone lo que habías escrito y no guardaste">Seguir con lo que dejaste</button></div></div>`; }
    const nv = Object.entries(B.l).filter(([k0]) => k0.startsWith('n:')).sort((a, b) => String(b[1].en).localeCompare(String(a[1].en)));
    if (!nv.length) return '';
    return `<div class="aud-ap-borr" data-ap-borr role="status"><p><b>${nv.length === 1 ? 'Tienes una propuesta nueva sin guardar' : 'Tienes ' + nv.length + ' propuestas nuevas sin guardar'}.</b> ¿Sigues con ${nv.length === 1 ? 'ella' : 'alguna'} o empiezas una nueva?</p>
      <div class="aud-ap-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ap-borr-no title="Empieza una propuesta en blanco; los borradores siguen en Propuestas › «Sin guardar»">Empezar una nueva</button>${nv.slice(0, 3).map(([k0, x]) => `<button type="button" class="m-btn m-btn-secundario m-btn-sm aud-ap-borr-si" data-ap-borr-si="${esc(k0)}" title="Pone lo que escribiste el ${esc(cuandoB(x.en))}">Seguir con «${esc(x.nombre || 'Sin nombre')}»</button>`).join('')}</div></div>`;
  }
  async function abrir(p0, o) {
    o = o || {};
    const c = await cfg(), cat = await evalCat();
    const orig = p0 || null;
    let p = p0 ? Object.assign({}, p0) : { tipo_servicio: 'auditoria', estado: 'nuevo' };
    let fila = p.id ? await leerProp(p.id) : null, base = fila ? fila.actualizado_en : undefined;
    const st = fila ? JSON.parse(JSON.stringify(fila)) : { datos: {}, eval: { bloques: [] }, doc: {}, horasMan: {} };
    st.datos = st.datos || {}; st.doc = st.doc || {}; st.eval = st.eval || { bloques: [] }; st.horasMan = st.horasMan || {};
    if (!st.cli && p.nit) { const nit = A.limpiaNit(p.nit), m = A.S.clientes.find(x => A.limpiaNit(x.nit) === nit); if (m) st.cli = m.id; }
    let tab = 'datos';
    const B = await leerBorr(true), BL = B ? B.l : {};
    let bk = p.id ? 'p:' + p.id : (o.seguir && BL[o.seguir] ? o.seguir : 'n:' + Date.now().toString(36));
    const auto = !!(o.seguir && BL[bk]);
    let tocado = auto;
    const avB = !B || auto ? '' : p.id ? (BL[bk] ? htmlBorrAviso(B, bk, fila) : '') : htmlBorrAviso(B, null, null);
    const f = A.abrirHoja(p.id ? 'Propuesta de auditoría · ' + p.nombre : 'Nueva propuesta de auditoría', `<div class="erp-hoja-cuerpo aud-ap">${avB}
      <nav class="erp-procesos aud-ap-tabs" role="tablist">${[['datos', '1 · Prospecto'], ['reu', '2 · Primera reunión'], ['eval', '3 · Aceptación'], ['hon', '4 · Honorarios'], ['doc', '5 · Propuesta']].map(([k, t]) => `<button type="button" role="tab" data-ap-tab="${k}" aria-selected="${k === tab}" title="Pasa a la parte «${t}»; lo escrito se queda">${t}</button>`).join('')}</nav>
      <div data-ap-cuerpo></div></div>`, '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-ap-guardar title="Guarda la propuesta y cierra esta ventana">Guardar</button>');
    f.classList.add('aud-ap-hoja'); if (B) f.setAttribute('data-con-borrador', '');
    const cuerpo = f.querySelector('[data-ap-cuerpo]');
    const leer = () => {
      cuerpo.querySelectorAll('[data-ap]').forEach(i => { const [g, k] = i.dataset.ap.includes('.') ? i.dataset.ap.split('.') : [null, i.dataset.ap]; const v = i.value.trim(); if (g === 'p') p[k] = v || null; else if (g === 'd') st.datos[k] = v; else if (g === 'doc') st.doc[k] = v; else st[k] = v === '' ? null : num(v); });
      if (cuerpo.querySelector('[data-ap-del]')) st.datos.delicado = [...cuerpo.querySelectorAll('[data-ap-del]:checked')].map(x => x.dataset.apDel);
      cuerpo.querySelectorAll('[data-ap-h]').forEach(i => { st.horasMan[i.dataset.apH] = i.value === '' ? null : num(i.value); });
      cuerpo.querySelectorAll('[data-ap-ev]').forEach(i => { const [b, q] = i.dataset.apEv.split('|').map(Number); const eb = st.eval.bloques[b] = st.eval.bloques[b] || { r: [], riesgo: '', mitig: '' }; eb.r[q] = i.value; });
      cuerpo.querySelectorAll('[data-ap-evr]').forEach(i => { const b = +i.dataset.apEvr, eb = st.eval.bloques[b] = st.eval.bloques[b] || { r: [], riesgo: '', mitig: '' }; eb.man = i.value; });
      cuerpo.querySelectorAll('[data-ap-evm]').forEach(i => { const b = +i.dataset.apEvm, eb = st.eval.bloques[b] = st.eval.bloques[b] || { r: [], riesgo: '', mitig: '' }; eb.mitig = i.value; });
      cuerpo.querySelectorAll('[data-ap-evx]').forEach(i => { const [b, q] = i.dataset.apEvx.split('|').map(Number); const eb = st.eval.bloques[b] = st.eval.bloques[b] || { r: [], riesgo: '', mitig: '' }; (eb.x = eb.x || [])[q] = i.value; });
      cuerpo.querySelectorAll('[data-ap-evmo]').forEach(i => { const b = +i.dataset.apEvmo, eb = st.eval.bloques[b] = st.eval.bloques[b] || { r: [], riesgo: '', mitig: '' }; eb.motivo = i.value; });
      if (cuerpo.querySelector('[data-ap-ev]')) evRepasar(st, cat);
      const oc = cuerpo.querySelector('[name=cliente_id]'); if (oc && oc.value) st.cli = oc.value;
      const E = st.datos._erp; if (E) cuerpo.querySelectorAll('[data-ap^="d."]').forEach(i => { const k = i.dataset.ap.slice(2); if (E[k] != null && String(st.datos[k] == null ? '' : st.datos[k]) !== E[k]) { delete E[k]; (st.datos._man = st.datos._man || {})[k] = 1; } });
    };
    const pintar = () => {
      const calc = calcular(st, c);
      cuerpo.innerHTML = tab === 'datos' ? htmlDatos(p, st) : tab === 'reu' ? htmlReu(p, st) : tab === 'eval' ? htmlEval(st, cat) : tab === 'hon' ? htmlHon(st, c, calc) : htmlDoc(p, st, c);
      if (tab === 'reu') { pintarNotaERP(); marcarERP(); }
      if (tab === 'datos') {
        A.enlazarBuscaCliente(cuerpo);
        cuerpo.querySelector('.erp-busca-cli-lista').addEventListener('click', () => setTimeout(() => { const oc = cuerpo.querySelector('[name=cliente_id]'), cl = oc && oc.value && A.cliDe(oc.value); if (!cl) return; leer(); st.cli = cl.id; p.nombre = p.nombre || A.nombreCli(cl); p.nit = p.nit || cl.nit || null; p.direccion = p.direccion || cl.direccion_fiscal || cl.direccion || null; p.telefono = p.telefono || cl.telefono || null; p.email = p.email || cl.email || cl.correo || null; if (!st.datos.conta) st.datos.conta = A.soloImpuestos(cl) ? 'no' : 'si'; pintar(); sucio(); alERP(); }, 0));
        const dl = cuerpo.querySelector('[data-ap-desligar]'); if (dl) dl.addEventListener('click', () => { leer(); st.cli = null; pintar(); sucio(); });
      }
      if (tab === 'eval') pintarDDC();
      if (tab === 'eval') { const rep = () => { leer(); const caja = cuerpo.closest('.erp-hoja-cuerpo'), s = caja ? caja.scrollTop : 0, abiertos = [...cuerpo.querySelectorAll('details')].map(x => x.open); pintar(); cuerpo.querySelectorAll('details').forEach((x, k) => { x.open = !!abiertos[k]; }); if (caja) caja.scrollTop = s; };
        cuerpo.querySelectorAll('[data-ap-evb], [data-ap-evrb]').forEach(b => b.addEventListener('click', () => { const h = b.closest('.aud-sn').querySelector('input[type=hidden]'); h.value = b.dataset.apEvb && b.getAttribute('aria-checked') === 'true' ? '' : b.dataset.r; sucio(); rep(); }));
        const ref = t => { const caja = cuerpo.closest('.erp-hoja-cuerpo'), y0 = t.getBoundingClientRect().top; leer(); const fz = cuerpo.querySelector('[data-ap-ev-falta]'); if (fz) { const ab = fz.querySelector('details'); fz.innerHTML = htmlEvFalta(st, cat); const nb = fz.querySelector('details'); if (ab && nb) nb.open = ab.open; } (st.eval.bloques || []).forEach((eb, k) => { const ch = cuerpo.querySelector(`[data-ap-ev-chip="${k}"]`); if (ch) { ch.className = 'aud-chip ' + evChip(eb.riesgo); ch.textContent = eb.riesgo || 'Sin evaluar'; } }); const pe = peorRiesgo(st.eval), cp = cuerpo.querySelector('[data-ap-ev-peor]'); if (cp) { cp.className = 'aud-chip ' + evChip(pe); cp.textContent = pe ? 'Riesgo ' + pe.toLowerCase() : 'Sin evaluar'; } const s = t.previousElementSibling; if (s && t.value.trim()) s.textContent = s.textContent.replace(/ · falta.*$/, ''); if (caja) caja.scrollTop += t.getBoundingClientRect().top - y0; };
        cuerpo.querySelectorAll('[data-ap-evx], [data-ap-evm], [data-ap-evmo]').forEach(t => t.addEventListener('change', () => ref(t)));
        cuerpo.querySelector('[data-ap-ev-word]').addEventListener('click', async ev => { const b = ev.currentTarget; b.disabled = true; try { leer(); const w = await wordReu(p, st, evTexto(p, st, cat), nombreReu(p, st).replace('00.1 Primera reunion', 'PL-39 Aceptacion')); A.bajarArchivo(w.blob, w.nombre); A.aviso('Word en Descargas: ' + w.nombre, 8000); } catch (x) { A.aviso('No se pudo armar el Word: ' + x.message, 8000); } b.disabled = false; }); }
      if (tab === 'reu') cuerpo.querySelector('[data-ap-reu-word]').addEventListener('click', async ev => { const b = ev.currentTarget; b.disabled = true; try { leer(); const w = await wordReu(p, st); A.bajarArchivo(w.blob, w.nombre); A.aviso('Word en Descargas: ' + w.nombre, 8000); } catch (x) { A.aviso('No se pudo armar el Word: ' + x.message, 8000); } b.disabled = false; });
      if (tab === 'hon') { const otra = fn => { const caja = cuerpo.closest('.erp-hoja-cuerpo'), y = caja ? caja.scrollTop : 0; fn(); pintar(); if (caja) caja.scrollTop = y; }; const sigue = () => { const k0 = calcular(st, c), era = st.hon == null ? '' : num(st.hon) === k0.sugerido ? 'sugerido' : num(st.hon) === k0.porCosto ? 'porCosto' : ''; leer(); if (era) st.hon = calcular(st, c)[era]; }; cuerpo.querySelectorAll('[data-ap-h], [data-ap="margen"]').forEach(i => i.addEventListener('change', () => otra(sigue))); cuerpo.querySelectorAll('[data-ap="hon"]').forEach(i => i.addEventListener('change', () => otra(leer))); cuerpo.querySelectorAll('[data-ap-usar]').forEach(b => b.addEventListener('click', () => otra(() => { leer(); st.hon = num(b.dataset.apUsar); }))); }
      if (tab === 'hon') cuerpo.querySelectorAll('[data-ap-tarifas]').forEach(b => b.addEventListener('click', () => { leer(); const ht = A.abrirHoja('Tarifario de auditoría', '<div class="erp-hoja-cuerpo"><div data-ap-tarif></div></div>'); pintarTarifario(ht.querySelector('[data-ap-tarif]'), nc => { const k0 = calcular(st, c), era = st.hon == null ? '' : num(st.hon) === k0.sugerido ? 'sugerido' : k0.porCosto != null && num(st.hon) === k0.porCosto ? 'porCosto' : ''; Object.keys(nc).forEach(k => { c[k] = nc[k]; }); if (era) st.hon = calcular(st, c)[era]; ht.remove(); if (!f.isConnected) return; const caja = cuerpo.closest('.erp-hoja-cuerpo'), y = caja ? caja.scrollTop : 0; pintar(); if (caja) caja.scrollTop = y; sucio(); A.aviso('Tarifas guardadas: los honorarios de esta propuesta ya se recalcularon.', 7000); }); }));
      if (tab === 'doc') enlazarDoc();
    };
    const ddcCtx = () => ({ cli: st.cli || null, pid: p.id ? String(p.id) : null, p, st, ciudad: st.doc.ciudad || c.ciudad, alCambiar: () => { if (tab === 'eval' && f.isConnected) pintarDDC(); } });
    const pintarDDC = async () => {
      const caja = cuerpo.querySelector('[data-ap-ddc-res]'), D = window.MonterrosoAudDDC; if (!caja || !D) return;
      let d = null; try { const k = p.id || st.cli ? await D.claveDe(ddcCtx()) : null; const fl = k && D.filaDe(k); d = fl ? fl.valor : null; } catch (x) { }
      if (!caja.isConnected) return;
      caja.innerHTML = D.htmlRes(d, '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ap-ddc title="' + (d ? 'Abre la debida diligencia de este cliente' : 'Abre la debida diligencia para llenarla; si la propuesta es nueva, primero la guarda') + '">' + (d ? 'Abrir la debida diligencia' : 'Llenar la debida diligencia') + '</button>');
      caja.querySelector('[data-ap-ddc]').addEventListener('click', async () => { leer(); if (!p.id && !st.cli) { if (!await guardar()) return; } D.abrir(ddcCtx()); });
    };
    const guardar = async extraP => {
      leer();
      if (!String(p.nombre || '').trim()) { A.aviso('Escribe el nombre del prospecto'); tab = 'datos'; pintar(); marcarTab(); return null; }
      const calc = calcular(st, c), hon = st.hon != null ? num(st.hon) : calc.sugerido;
      const dp = { nombre: p.nombre, nit: p.nit ? A.limpiaNit(p.nit) : null, contacto: p.contacto, telefono: p.telefono, email: p.email, direccion: p.direccion, tipo_servicio: 'auditoria', cuota_propuesta: hon,
        propuesta: Object.assign({}, p.propuesta || {}, { auditoria: { tipo: st.datos.tipo || 'externa', ejercicio: st.datos.ejercicio || null, honorarios: hon, sugerido: calc.sugerido, riesgo: peorRiesgo(st.eval) || null, fecha: st.doc.fecha || A.hoyISO(), por: A.S.yo.usuario || '' } }) };
      Object.assign(dp, extraP || {});
      const pg = await A.guardarProspecto(p.id ? p : null, dp); if (!pg) return null; if (pg !== p) { if (!p.id) p = pg; else Object.assign(p, pg); } if (orig && orig !== p && orig.id && String(orig.id) === String(p.id)) Object.assign(orig, p);
      const fl = { cliente_id: 'firma', prospecto_id: String(p.id), cli: st.cli || null, datos: st.datos, eval: st.eval, doc: st.doc, horasMan: st.horasMan, hon: st.hon, margen: st.margen != null ? st.margen : null, horas: calc.horas, sugerido: calc.sugerido, honorarios: hon, enviada_en: st.enviada_en || null };
      try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_propuestas', fila: fl }, base !== undefined ? { base } : {})); base = r.data.actualizado_en; Object.assign(st, { actualizado_en: base }); }
      catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta propuesta mientras la tenías abierta. Ciérrala y vuelve a abrirla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return null; }
      await limpiarBorr();
      if (Z.alGuardar) Z.alGuardar();
      return p;
    };
    const sucio = () => { tocado = true; if (!B) return; clearTimeout(tSuc); tSuc = setTimeout(() => { if (!tocado || !f.isConnected) return; ponerBorr(); guardarBorr(); }, 600); };
    const limpiarBorr = async () => { clearTimeout(tSuc); tocado = false; if (!B) return; const k0 = bk; if (p.id) bk = 'p:' + p.id; let q = false; [k0, bk].forEach(k => { if (B.l[k]) { delete B.l[k]; q = true; } }); if (q) await guardarBorr(); };
    const marcarTab = () => f.querySelectorAll('[data-ap-tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.apTab === tab)));
    const enlazarDoc = () => {
      cuerpo.querySelector('[data-ap-word]').addEventListener('click', async ev => { const b = ev.currentTarget; b.disabled = true; try { leer(); const w = await word(p, st); A.bajarArchivo(w.blob, w.nombre); A.aviso('Word en Descargas: ' + w.nombre + (w.pend ? ` · ${w.pend} ${w.pend === 1 ? 'campo quedó' : 'campos quedaron'} en blanco (__________), complétalos en Word.` : ''), 9000); } catch (x) { A.aviso('No se pudo armar el Word: ' + x.message, 8000); } b.disabled = false; });
      cuerpo.querySelector('[data-ap-pdf]').addEventListener('click', () => { leer(); if (st.hon == null) st.hon = calcular(st, c).sugerido; pdfResumen(p, st); });
      cuerpo.querySelector('[data-ap-wa]').addEventListener('click', async () => {
        leer(); if (st.hon == null) st.hon = calcular(st, c).sugerido;
        const DD = window.MonterrosoAudDDC; let dds = null; if (DD) { try { const k = await DD.claveDe(ddcCtx()), fl = k && DD.filaDe(k); dds = DD.estado(fl ? fl.valor : null); } catch (x) { } }
        const pr = peorRiesgo(st.eval), seguir = async () => {
          const tel = String(p.telefono || '').replace(/\D/g, ''), tipo = FRASE[st.datos.tipo || 'externa'] || FRASE.externa;
          const msg = `Buen día${p.contacto ? ' ' + p.contacto : ''}. Le saluda la Firma de Auditoría MONTERROSO. Con gusto le compartimos nuestra propuesta de servicios profesionales de ${tipo}${st.datos.ejercicio ? ' del ejercicio ' + st.datos.ejercicio : ''} para ${p.nombre}. Honorarios: ${Q(num(st.hon))}. La propuesta es válida por ${num(st.doc.validez) || c.validez} días. Le adjuntamos el documento completo y un resumen. Quedamos a sus órdenes.`;
          try { const w = await word(p, st); A.bajarArchivo(w.blob, w.nombre); } catch (x) { A.aviso('No se pudo armar el Word: ' + x.message, 8000); }
          pdfResumen(p, st, window.MonterrosoTelefonos ? await window.MonterrosoTelefonos.de(duenoTelAp(p)).catch(() => null) : null);
          A.abrirWhatsApp(tel ? (tel.length === 8 ? '502' + tel : tel) : '', msg);
          st.enviada_en = new Date().toISOString();
          if (await guardar(Object.assign({ propuesta_enviada_en: st.enviada_en }, ['nuevo', 'entrevista'].includes(p.estado || 'nuevo') ? { estado: 'propuesta' } : {}))) { A.aviso('Propuesta marcada como enviada. Adjunta en WhatsApp el Word (quedó en Descargas) y el PDF resumen (se abrió para guardarlo).', 10000); pintar(); }
        };
        const incompleta = ((st.eval && st.eval.bloques) || []).filter(x => x && x.riesgo).length < 4, res = st.datos.resolucion;
        if (dds && dds.nv && dds.nv.nivel === 'Inaceptable') {
          const h = A.abrirHoja('¿Enviarla así?', `<div class="erp-hoja-cuerpo"><p>La debida diligencia salió <b>inaceptable</b>: ${esc(dds.nv.raz.map(r => r.t).join(' · '))}. La ley pide abstenerse (art. 22).</p></div>`, '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ap-ina-env title="Sigue con el envío aunque la debida diligencia salió inaceptable">Enviar de todos modos</button><button type="button" class="m-btn m-btn-primario m-btn-sm" data-ap-ina-no title="No la envía: la guarda como no ganada porque la firma se abstuvo">Guardarla como no ganada (abstenerse)</button>');
          h.querySelector('[data-ap-ina-env]').addEventListener('click', () => { h.remove(); seguir(); });
          h.querySelector('[data-ap-ina-no]').addEventListener('click', async () => { if (await guardar({ estado: 'descartado', motivo_descarte: 'La firma se abstuvo: debida diligencia inaceptable (Decreto 15-2026, art. 22)' })) { h.remove(); A.aviso('Guardada como no ganada: la firma se abstuvo.'); pintar(); } });
          return;
        }
        if (res === 'declinar') {
          const h = A.abrirHoja('¿Enviarla así?', '<div class="erp-hoja-cuerpo"><p>En la primera reunión se resolvió <b>declinar el encargo</b>.</p></div>', '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ap-dec-env title="Sigue con el envío aunque en la primera reunión se resolvió declinar">Enviar de todos modos</button><button type="button" class="m-btn m-btn-primario m-btn-sm" data-ap-dec-no title="No la envía: la guarda como no ganada, declinada por la firma">Guardarla como no ganada (declinada)</button>');
          h.querySelector('[data-ap-dec-env]').addEventListener('click', () => { h.remove(); seguir(); });
          h.querySelector('[data-ap-dec-no]').addEventListener('click', async () => { if (await guardar({ estado: 'descartado', motivo_descarte: 'Declinada por la firma en la primera reunión' })) { h.remove(); A.aviso('Guardada como no ganada: declinada por la firma.'); pintar(); } });
          return;
        }
        const fe = evFaltas(st, cat), por = [pr === 'Alto' && 'La evaluación de aceptación salió con riesgo alto.', incompleta && 'La evaluación de aceptación no está terminada (falta el riesgo de algún bloque).', fe.length && 'A la evaluación de aceptación le falta: ' + fe.join('; ') + '.', res === 'info' && 'En la primera reunión se resolvió pedir información adicional.', dds && !dds.nv && 'Falta la debida diligencia del cliente.', dds && dds.nv && dds.falta.length && 'A la debida diligencia le falta: ' + dds.falta.join(', ') + '.', dds && dds.nv && dds.nv.nivel === 'Alto' && 'La debida diligencia salió con riesgo alto.'].filter(Boolean);
        if (por.length) A.confirmar('¿Enviarla así?', por.join(' '), 'Enviar de todos modos', seguir);
        else seguir();
      });
      cuerpo.querySelector('[data-ap-gano]').addEventListener('click', async () => {
        leer(); const E = window.MonterrosoAudEnc;
        if (!E) { A.aviso('Recarga el ERP (F5) para crear la auditoría.'); return; }
        if (!window.MonterrosoAuditos.jefe()) { if (await guardar({ estado: 'ganado' })) { A.aviso('Marcada como ganada. La auditoría la crea Administración.'); pintar(); } return; }
        if (!await guardar()) return;
        const d = st.datos || {}, calc = calcular(st, c), mf = { pymes: 'NIIF para las PYMES', niif: 'NIIF completas', fines: 'Con fines específicos' };
        const pre = { prospecto_id: String(p.id), cliente_id: st.cli || null, nuevo: st.cli ? null : { nombre: p.nombre, nit: p.nit, telefono: p.telefono }, soloAuditoria: d.conta !== 'si', anio: d.ejercicio, enfoque: d.tipo === 'interna' ? 'interna' : 'externa', tipo: 'financiera',
          norma: d.tipo === 'especial' || d.marco === 'fines' ? 'nia800' : 'nia700', marco: d.tipo === 'especial' ? 'Con fines específicos' : (mf[d.marco] || 'NIIF para las PYMES'), origen: d.tipo === 'interna' || d.tipo === 'apoyo' || d.conta === 'si' ? 'erp' : 'cliente', apoyo: d.tipo === 'apoyo',
          honorarios: st.hon != null ? num(st.hon) : calc.sugerido, horas: calc.horas, plazo: d.plazo || null,
          alCrear: async g => { await guardar({ estado: 'ganado', cliente_id: g.cliente_id }); if (window.MonterrosoAudDDC && g.cliente_id) { try { await window.MonterrosoAudDDC.pasar('pros:' + p.id, 'cli:' + g.cliente_id, { cli: String(g.cliente_id) }); } catch (x) { } } if (A.DEMO || !g.carpeta || g.carpeta.v !== 2 || !st.datos.fechaReu) return; try { const w = await wordReu(p, st); const file = new File([w.blob], w.nombre, { type: w.blob.type }); const r = await A.subirAud(g.carpeta, '00 Pre-encargo y gestion comercial/00.1 Primera reunion y perfil', w.nombre, file); if (r) A.aviso('Cuestionario guardado en 00.1: ' + r.nombre, 7000); } catch (x) { A.aviso('El cuestionario no se guardó en 00.1: ' + (x.message || x) + '. Bájalo en «Primera reunión» y súbelo a mano.', 10000); } } };
        f.remove(); E.hojaNueva(pre);
      });
      cuerpo.querySelector('[data-ap-perdio]').addEventListener('click', () => {
        const h = A.abrirHoja('No se ganó', '<div class="erp-hoja-cuerpo"><label class="erp-campo"><span>¿Por qué? (queda guardado)</span><textarea rows="3" data-ap-motivo></textarea></label></div>', '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-ap-motivo-si title="Guarda la propuesta como no ganada con este motivo">Guardar</button>');
        h.querySelector('[data-ap-motivo-si]').addEventListener('click', async () => { const m = h.querySelector('[data-ap-motivo]').value.trim(); if (!m) { A.aviso('Escribe el motivo'); return; } if (await guardar({ estado: 'descartado', motivo_descarte: m })) { h.remove(); A.aviso('Guardada como no ganada.'); pintar(); } });
      });
    };
    f.querySelectorAll('[data-ap-tab]').forEach(b => b.addEventListener('click', () => { leer(); tab = b.dataset.apTab; marcarTab(); pintar(); if (tab === 'reu' || tab === 'hon') alERP(); }));
    f.querySelector('[data-ap-guardar]').addEventListener('click', async ev => { const b = ev.currentTarget; b.disabled = true; try { if (await guardar()) { A.aviso('Propuesta guardada'); f.remove(); } } finally { if (f.isConnected) b.disabled = false; } });
    let tSuc = 0, cargandoERP = false;
    const toma = () => ({ p: { nombre: p.nombre || '', nit: p.nit || '', contacto: p.contacto || '', telefono: p.telefono || '', email: p.email || '', direccion: p.direccion || '' }, st: { cli: st.cli || null, datos: st.datos, eval: st.eval, doc: st.doc, horasMan: st.horasMan, hon: st.hon == null ? null : st.hon, margen: st.margen == null ? null : st.margen } });
    const ponerBorr = () => { if (!B) return; leer(); B.l[bk] = Object.assign(JSON.parse(JSON.stringify(toma())), { tab, en: new Date().toISOString(), nombre: p.nombre || '', pid: p.id ? String(p.id) : null, base: base || null }); };
    const ponerDe = x => { Object.keys(x.p || {}).forEach(k => { p[k] = x.p[k] === '' ? null : x.p[k]; }); const s = x.st || {}; st.cli = s.cli || null; st.datos = s.datos || {}; st.eval = s.eval || { bloques: [] }; st.doc = s.doc || {}; st.horasMan = s.horasMan || {}; st.hon = s.hon == null ? null : s.hon; st.margen = s.margen == null ? null : s.margen; tab = TAB_N[x.tab] ? x.tab : 'datos'; };
    f.addEventListener('input', e => { if (e.isTrusted && e.target.closest('[data-ap-cuerpo]')) sucio(); });
    f.addEventListener('change', e => { if (e.isTrusted && e.target.closest('[data-ap-cuerpo]')) sucio(); });
    f.addEventListener('click', e => { if (e.isTrusted && e.target.closest('[data-ap-usar]')) sucio(); });
    const pintarNotaERP = () => {
      const n = cuerpo.querySelector('[data-ap-erpnota]'); if (!n) return; const cl = st.cli && A.cliDe(st.cli), anio = st.datos.ejercicio || String(new Date().getFullYear() - 1);
      n.innerHTML = cl ? (cargandoERP ? `<p>Trayendo los datos de <b>${esc(A.nombreCli(cl))}</b> del ERP…</p>` : `<p>Lo que estaba vacío se llenó con los datos de <b>${esc(A.nombreCli(cl))}</b> en el ERP: su ficha, el RTU, los establecimientos y socios, y las facturas, cuentas de banco, trabajadores y balanza de ${esc(anio)}. Lo marcado «Del ERP» lo puedes cambiar; lo que escribiste no se toca.</p><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ap-erp-otra title="Vuelve a leer los datos del cliente en el ERP y llena lo que siga vacío o marcado «Del ERP»">Traer otra vez del ERP</button>`)
        : '<p>Sin ficha en el ERP: se tomaron los datos del paso 1 (contacto, teléfono y correo). Si ya es cliente, búscalo en «1 · Prospecto» y se llena con sus datos.</p>';
      const b = n.querySelector('[data-ap-erp-otra]'); if (b) b.addEventListener('click', () => alERP(true));
    };
    const marca = i => { const E = st.datos._erp || {}, k = i.dataset.ap.slice(2), cp = i.closest('.erp-campo'), sp = cp && cp.querySelector(':scope > span'); if (!sp) return; const b = sp.querySelector('.aud-ap-erp'), si = E[k] != null && String(i.value).trim() === E[k]; if (si && !b) sp.insertAdjacentHTML('beforeend', '<small class="aud-ap-erp" title="Lo puso el ERP con los datos del cliente; si lo cambias, se queda lo tuyo">Del ERP</small>'); else if (!si && b) b.remove(); };
    const marcarERP = () => cuerpo.querySelectorAll('[data-ap^="d."]').forEach(marca);
    cuerpo.addEventListener('input', e => { const i = e.target.closest('[data-ap^="d."]'); if (i) marca(i); });
    cuerpo.addEventListener('change', e => { const i = e.target.closest('[data-ap^="d."]'); if (i) marca(i); });
    const alERP = async otra => {
      if (!f.isConnected) return;
      leer(); const anio = st.datos.ejercicio || String(new Date().getFullYear() - 1), cli = st.cli;
      const P0 = { contactoOp: p.contacto, contactoTel: p.telefono, contactoMail: p.email, representantes: p.contacto ? p.contacto + ' · Persona de contacto' : '' };
      cargandoERP = !!cli; if (tab === 'reu') pintarNotaERP();
      const P = cli ? await perfilDe(cli, anio, otra) : null;
      cargandoERP = false; if (!f.isConnected || st.cli !== cli) return;
      const L = Object.assign({}, P0); if (P) Object.keys(P).forEach(k => { if (!VAC(P[k])) L[k] = P[k]; });
      const ch = llenarDatos(st, L);
      if (tab === 'reu') { ch.forEach(k => { const i = cuerpo.querySelector(`[data-ap="d.${k}"]`), cp = i && i.closest('.erp-campo'); if (i && (VAC(i.value) || (cp && cp.querySelector('.aud-ap-erp')))) i.value = st.datos[k]; }); pintarNotaERP(); marcarERP(); }
      else if (tab === 'hon' && ch.length) { const caja = cuerpo.closest('.erp-hoja-cuerpo'), y = caja ? caja.scrollTop : 0; pintar(); if (caja) caja.scrollTop = y; }
      if (otra) A.aviso(ch.length ? 'Se trajeron ' + ch.length + (ch.length === 1 ? ' dato' : ' datos') + ' del ERP.' : 'No había nada nuevo que traer del ERP.');
    };
    const alCerrar = async () => {
      clearTimeout(tSuc); if (!tocado || !B) return;
      ponerBorr(); const ok = await guardarBorr(), nom = p.nombre || 'la propuesta nueva';
      const h = A.abrirHoja('Propuesta sin guardar', `<div class="erp-hoja-cuerpo"><p>Cerraste «${esc(nom)}» sin guardar.</p><p>${ok ? 'Lo que escribiste quedó como borrador en tu usuario: lo encuentras en Propuestas › «Sin guardar» aunque recargues M ONE o entres desde otra computadora.' : 'No se pudo guardar el borrador en tu usuario. Vuelve a abrirla y guárdala para no perder lo escrito.'}</p></div>`, `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-apb-borrar title="Borra el borrador; la propuesta queda como se guardó la última vez">Borrarlo</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-apb-abrir title="Vuelve a abrir la propuesta con lo que escribiste">Volver a abrirla</button><button type="button" class="m-btn m-btn-primario m-btn-sm" data-apb-mantener title="Cierra este aviso; el borrador se queda para seguir después">Mantener borrador</button>`);
      const fin = () => h.remove();
      const moH = new MutationObserver(() => { if (h.isConnected) return; moH.disconnect(); if (Z.alGuardar) Z.alGuardar(); });
      moH.observe(h.parentNode || document.body, { childList: true });
      h.querySelector('[data-apb-mantener]').addEventListener('click', fin);
      h.querySelector('[data-apb-borrar]').addEventListener('click', async () => { delete B.l[bk]; await guardarBorr(); A.aviso('Borrador borrado.'); fin(); });
      h.querySelector('[data-apb-abrir]').addEventListener('click', () => { h.remove(); abrir(p.id ? p : null, { seguir: bk }).catch(x => A.aviso('No se pudo abrir: ' + x.message, 8000)); });
    };
    const mo = new MutationObserver(() => { if (f.isConnected) return; mo.disconnect(); alCerrar(); });
    mo.observe(f.parentNode || document.body, { childList: true });
    const ban = f.querySelector('[data-ap-borr]');
    if (ban) {
      ban.querySelector('[data-ap-borr-no]').addEventListener('click', async () => { if (p.id && B.l[bk]) { delete B.l[bk]; await guardarBorr(); A.aviso('Borrador borrado: la propuesta queda como se guardó.'); if (Z.alGuardar) Z.alGuardar(); } ban.remove(); });
      ban.querySelectorAll('[data-ap-borr-si]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.apBorrSi, x = B.l[k]; if (!x) return; if (!p.id) bk = k; ponerDe(x); tocado = true; ban.remove(); marcarTab(); pintar(); if (tab === 'reu' || tab === 'hon') alERP(); A.aviso('Se puso lo que habías dejado: guárdala para que quede.'); }));
    }
    if (auto) { ponerDe(B.l[bk]); marcarTab(); }
    pintar();
    alERP();
    return f;
  }

  async function pintarLista(cn, cli) {
    const L = cli ? (Z.listaCli && Z.listaCli.id === String(cli.id) ? Z.listaCli : (Z.listaCli = { id: String(cli.id), q: '', f: 'todas' })) : Z.lista;
    const TL = cli ? 'Propuesta' : 'Propuestas', BN = cli ? `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-apl-nueva title="Abre una propuesta nueva para ${esc(A.nombreCli(cli))}, con su nombre y NIT">Nueva propuesta</button>` : '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-apl-nueva title="Abre una propuesta de auditoría en blanco">Nueva propuesta</button>';
    cn.innerHTML = A.encabezado('AuditOS', TL, BN) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando las propuestas…</span></div>';
    let pros = [], props = [];
    try { pros = (await A.prospectos()) || []; props = await todasProp(); }
    catch (x) { cn.innerHTML = A.encabezado('AuditOS', TL) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    const porId = new Map(props.map(r => [String(r.prospecto_id), r]));
    const E = window.MonterrosoAudEnc, nitC = cli ? A.limpiaNit(cli.nit || '') : '', deAud = new Set(cli && E ? E.audsDe(cli.id).map(a => String(a.prospecto_id || '')).filter(Boolean) : []);
    const delCli = p => { const r = porId.get(String(p.id)) || {}; return String(p.cliente_id || '') === String(cli.id) || String(r.cli || '') === String(cli.id) || deAud.has(String(p.id)) || (!!nitC && nitC.length >= 4 && A.limpiaNit(p.nit || '') === nitC); };
    const BB = await leerBorr(true), BL = BB ? BB.l : {};
    const sinG = cli ? [] : Object.entries(BL).sort((a, b) => String(b[1].en).localeCompare(String(a[1].en)));
    const htmlSinG = () => sinG.length ? `<section class="aud-apl-borr" data-apl-borr><h3>Sin guardar · ${sinG.length}</h3><p class="m-texto-suave">Las que cerraste sin guardar. Se quedan en tu usuario hasta que las guardes o las borres.</p><ul>${sinG.map(([k, x]) => `<li><span class="aud-apl-borr-t"><b>${esc(x.nombre || 'Sin nombre')}</b><small>${k.startsWith('n:') ? 'Propuesta nueva' : 'Cambios sin guardar'} · ${esc(cuandoB(x.en))}${x.tab && TAB_N[x.tab] ? ' · en «' + esc(TAB_N[x.tab]) + '»' : ''}</small></span><span class="aud-apl-borr-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-apl-bdel="${esc(k)}" title="Borra este borrador; lo guardado no cambia">Borrar</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-apl-bseg="${esc(k)}" title="Abre la propuesta con lo que escribiste y no guardaste">Seguir</button></span></li>`).join('')}</ul></section>` : '';
    const de = pros.filter(p => p.tipo_servicio === 'auditoria' && (!cli || delCli(p)));
    const grupo = p => ['ganado'].includes(p.estado) ? 'ganadas' : p.estado === 'descartado' ? 'perdidas' : p.estado === 'propuesta' ? 'enviadas' : 'proceso';
    const FIL = [['proceso', 'En preparación'], ['enviadas', 'Enviadas'], ['ganadas', 'Ganadas'], ['perdidas', 'No ganadas'], ['todas', 'Todas']];
    const n = k => k === 'todas' ? de.length : de.filter(p => grupo(p) === k).length;
    const dibujar = () => {
      const q = norm(L.q), l = de.filter(p => (L.f === 'todas' || grupo(p) === L.f) && (!q || norm([p.nombre, p.nit, p.telefono, p.contacto].join(' ')).includes(q) || norm([p.nombre, p.nit, p.telefono].join(' ')).replace(/\D/g, '').includes(q.replace(/\D/g, '') || '§')));
      cn.querySelector('[data-apl-lista]').innerHTML = l.length ? l.map(p => { const r = porId.get(String(p.id)) || {}, d = r.datos || {}, pr = peorRiesgo(r.eval);
        return `<article class="aud-apl-tar"><div class="aud-apl-t"><b>${esc(p.nombre || '—')}</b><small>${p.nit ? 'NIT ' + esc(p.nit) + ' · ' : ''}${esc((TIPOS.find(x => x[0] === (d.tipo || 'externa')) || [, ''])[1])}${d.ejercicio ? ' · ' + esc(d.ejercicio) : ''}</small></div>
          <div class="aud-apl-d"><span class="aud-chip ${grupo(p) === 'ganadas' ? 'ok' : grupo(p) === 'perdidas' ? 'mal' : ''}">${esc(ESTADO_TXT[p.estado || 'nuevo'] || p.estado)}</span>${pr ? `<span class="aud-chip ${pr === 'Alto' ? 'mal' : pr === 'Medio' ? 'medio' : 'ok'}">Riesgo ${esc(pr.toLowerCase())}</span>` : ''}<b class="aud-apl-m">${Number(p.cuota_propuesta) > 0 ? Q(p.cuota_propuesta) : '—'}</b></div>
          <button type="button" class="m-btn m-btn-secundario m-btn-sm" data-apl-abrir="${esc(p.id)}" title="Abre la propuesta de ${esc(p.nombre || '')}">Abrir</button></article>`; }).join('') : A.vacio(de.length ? 'Nada coincide' : cli ? 'Sin propuesta todavía' : 'Sin propuestas de auditoría', de.length ? 'Cambia el filtro o lo que buscas.' : cli ? 'Este cliente todavía no tiene propuesta: toca «Nueva propuesta» para armarla con su nombre y NIT.' : 'Toca «Nueva propuesta» para empezar.');
    };
    cn.innerHTML = A.encabezado('AuditOS', TL, BN) + `<div class="aud-app aud-apl">
      <div class="erp-dir-filtros"><div class="erp-chips" role="group" aria-label="Filtrar">${FIL.map(([k, t]) => `<button type="button" class="m-chip" data-apl-f="${k}" aria-pressed="${L.f === k}" title="${k === 'todas' ? 'Muestra todas las propuestas de auditoría' : 'Muestra solo las propuestas ' + t.toLowerCase()}">${t} · ${n(k)}</button>`).join('')}</div>
        <label class="erp-buscar-local"><span class="sr-only">Buscar propuesta</span><input type="search" data-apl-q placeholder="Nombre, NIT o teléfono" value="${esc(L.q)}"></label></div>
      <p class="m-texto-suave">${cli ? `Las propuestas de ${esc(A.nombreCli(cli).replace(/\.$/, ''))}. Las de prospectos que todavía no son clientes están afuera, en «Todos los clientes › Propuestas».` : 'Son los mismos prospectos de Clientes › Prospectos con el servicio «Auditoría».'}</p>
      ${htmlSinG()}<div class="aud-apl-lista" data-apl-lista></div></div>`;
    dibujar();
    const sbB = cn.querySelector('[data-apl-borr]');
    if (sbB) sbB.addEventListener('click', e => {
      const s = e.target.closest('[data-apl-bseg]'), d = e.target.closest('[data-apl-bdel]');
      if (s) { const k = s.dataset.aplBseg, x = BL[k]; if (!x) return; const p = x.pid ? pros.find(y => String(y.id) === String(x.pid)) : null; if (x.pid && !p) { A.aviso('Esa propuesta ya no está en la lista: bórrale el borrador.'); return; } abrir(p, { seguir: k }).catch(er => A.aviso('No se pudo abrir: ' + er.message, 8000)); }
      if (d) { const k = d.dataset.aplBdel, x = BL[k]; A.confirmar('¿Borrar el borrador?', `Se borra lo que escribiste en «${esc((x && x.nombre) || 'Sin nombre')}» y no guardaste. Lo guardado no cambia.`, 'Borrarlo', async () => { delete BB.l[k]; await guardarBorr(); A.aviso('Borrador borrado.'); pintarLista(cn); }); }
    });
    Z.alGuardar = () => { if (A.S.vista === (cli ? 'aud-propcli' : 'aud-propuestas')) pintarLista(document.getElementById('contenido'), cli); };
    cn.querySelector('[data-apl-q]').addEventListener('input', e => { L.q = e.target.value; dibujar(); });
    cn.querySelectorAll('[data-apl-f]').forEach(b => b.addEventListener('click', () => { L.f = b.dataset.aplF; cn.querySelectorAll('[data-apl-f]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); dibujar(); }));
    cn.querySelector('[data-apl-lista]').addEventListener('click', e => { const b = e.target.closest('[data-apl-abrir]'); if (!b) return; const p = de.find(x => String(x.id) === b.dataset.aplAbrir); if (p) abrir(p).catch(x => A.aviso('No se pudo abrir: ' + x.message, 8000)); });
    cn.querySelector('[data-apl-nueva]').addEventListener('click', () => abrir(cli ? { tipo_servicio: 'auditoria', estado: 'nuevo', nombre: A.nombreCli(cli), nit: cli.nit || '', telefono: cli.telefono || '' } : null).catch(x => A.aviso('No se pudo abrir: ' + x.message, 8000)));
  }

  async function pintarTarifario(caja, alGuardar) {
    if (!caja || caja.dataset.listo) return; caja.dataset.listo = '1';
    const COS = [['sal', 'Salario al mes (Q)', '0.01'], ['pre', 'Prestaciones %', '0.01'], ['fij', 'Costos fijos %', '0.01'], ['vari', 'Costos variables %', '0.01'], ['otr', 'Otros %', '0.01'], ['hrs', 'Horas al mes', '1']];
    let c; try { c = JSON.parse(JSON.stringify(await cfg(true))); } catch (x) { caja.innerHTML = `<p class="erp-rtu-avisos">No se pudo leer el tarifario de auditoría: ${esc(x.message)}</p>`; return; }
    const tr = (x, i) => `<div class="aud-at-tramo"><span class="aud-at-n">Tramo ${i + 1}</span><label class="erp-campo"><span class="sr-only">Tramo ${i + 1} · ingresos del año hasta (Q)</span><input type="number" min="0" step="1000" data-at-hasta="${i}" value="${x.hasta == null ? '' : x.hasta}" placeholder="Sin límite"></label>${PUESTOS.map(([k, n]) => `<label class="erp-campo"><span class="sr-only">Tramo ${i + 1} · horas ${n.toLowerCase()}</span><input type="number" min="0" data-at-h="${i}|${k}" value="${num(x.horas[k])}"></label>`).join('')}</div>`;
    caja.innerHTML = `<section class="m-tarjeta aud-at"><h3>Auditoría · horas por tarifa</h3>
      <p class="m-texto-suave">Para el monto sugerido de las propuestas de auditoría: horas de cada puesto según los ingresos del año del prospecto, por su tarifa, más los recargos. En cada propuesta se cambian las horas y el monto final.</p>
      <div class="erp-campos-2">${PUESTOS.map(([k, n]) => `<label class="erp-campo"><span>Tarifa por hora · ${n} (Q)</span><input type="number" min="0" step="0.01" data-at-t="${k}" value="${num(c.tarifas[k])}"></label>`).join('')}</div>
      <div class="aud-at-tramos"><div class="aud-at-tramo aud-at-cab" aria-hidden="true"><span></span><span>Ingresos del año hasta (Q)</span>${PUESTOS.map(([, n]) => `<span>Horas ${n.toLowerCase()}</span>`).join('')}</div>${c.tramos.map(tr).join('')}</div>
      <div class="erp-campos-2"><label class="erp-campo"><span>Primer año (+%)</span><input type="number" data-at-r="primer" value="${num(c.recargos.primer)}"></label><label class="erp-campo"><span>Por cada sucursal adicional (+%)</span><input type="number" data-at-r="sucursal" value="${num(c.recargos.sucursal)}"></label>
        <label class="erp-campo"><span>Riesgo medio en la aceptación (+%)</span><input type="number" data-at-r="medio" value="${num(c.recargos.medio)}"></label><label class="erp-campo"><span>Riesgo alto en la aceptación (+%)</span><input type="number" data-at-r="alto" value="${num(c.recargos.alto)}"></label>
        <label class="erp-campo"><span>Por cada cuenta bancaria después de la tercera (+%)</span><input type="number" data-at-r="cuentas" value="${num(c.recargos.cuentas)}"></label><label class="erp-campo"><span>Por cada 500 facturas al mes, venta y compra (+%)</span><input type="number" data-at-r="facturas" value="${num(c.recargos.facturas)}"></label>
        <label class="erp-campo"><span>Más de 500 productos en inventario (+%)</span><input type="number" data-at-r="inventario" value="${num(c.recargos.inventario)}"></label><label class="erp-campo"><span>Opera en moneda extranjera (+%)</span><input type="number" data-at-r="moneda" value="${num(c.recargos.moneda)}"></label>
        <label class="erp-campo"><span>Viáticos por visita (Q)</span><input type="number" min="0" step="0.01" data-at-o="viatico" value="${num(c.viatico)}"></label><label class="erp-campo"><span>Anticipo al aceptar (%)</span><input type="number" min="0" max="100" data-at-o="anticipo" value="${num(c.anticipo)}"></label>
        <label class="erp-campo"><span>Validez (días)</span><input type="number" min="1" data-at-o="validez" value="${num(c.validez)}"></label><label class="erp-campo"><span>Ciudad desde donde se firma</span><input data-at-o="ciudad" value="${esc(c.ciudad)}"></label></div>
      <label class="erp-ficha-si"><input type="checkbox" data-at-iva ${c.conIva ? 'checked' : ''}><span>Las tarifas ya incluyen IVA</span></label>
      <h3 class="aud-at-h">Costo por hora de cada puesto (método AD-07)</h3>
      <p class="m-texto-suave">Lo que le cuesta a la firma cada hora: salario × (1 + prestaciones + costos fijos + variables + otros) ÷ horas al mes. Prestaciones: IGSS patronal, IRTRA, INTECAP, bono 14, aguinaldo, vacaciones e indemnización. Costos fijos: renta, luz, internet y sistemas, como % de los salarios. Da el segundo monto de las propuestas y el rendimiento al cerrar cada auditoría.</p>
      <div class="aud-at-cos"><div class="aud-at-cf aud-at-cab" aria-hidden="true"><span>Puesto</span>${COS.map(([, l]) => `<span>${l}</span>`).join('')}<span>Costo por hora</span></div>${PUESTOS.map(([k, n]) => `<div class="aud-at-cf"><b>${n}</b>${COS.map(([f, l, st0]) => `<label class="erp-campo"><span class="aud-at-l">${l}<span class="sr-only"> · ${n.toLowerCase()}</span></span><input type="number" min="0" step="${st0}" data-at-c="${k}|${f}" value="${num(((c.costo || {})[k] || {})[f])}"></label>`).join('')}<b class="aud-at-ch"><span class="aud-at-l">Costo por hora </span><span data-at-ch="${k}">${Q(costoHora(c, k))}</span></b></div>`).join('')}</div>
      <div class="erp-campos-2"><label class="erp-campo"><span>Margen que se busca sobre el costo (%)</span><input type="number" min="0" step="1" data-at-mg value="${num(c.margen)}"></label></div>
      <div class="aud-ap-acc"><button type="button" class="m-btn m-btn-primario m-btn-sm" data-at-guardar title="Guarda las horas, tarifas, recargos y costos por hora de las propuestas de auditoría">Guardar tarifas de auditoría</button></div></section>`;
    caja.querySelectorAll('[data-at-c]').forEach(i => i.addEventListener('input', () => { const k = i.dataset.atC.split('|')[0], x = {}; caja.querySelectorAll(`[data-at-c^="${k}|"]`).forEach(j => { x[j.dataset.atC.split('|')[1]] = num(j.value); }); caja.querySelector(`[data-at-ch="${k}"]`).textContent = Q(costoHora({ costo: { [k]: x } }, k)); }));
    caja.querySelector('[data-at-guardar]').addEventListener('click', async ev => {
      const b = ev.currentTarget; b.disabled = true;
      PUESTOS.forEach(([k]) => { c.tarifas[k] = num(caja.querySelector(`[data-at-t="${k}"]`).value); });
      caja.querySelectorAll('[data-at-hasta]').forEach(i => { const t = c.tramos[+i.dataset.atHasta]; t.hasta = i.value === '' ? null : num(i.value); });
      caja.querySelectorAll('[data-at-h]').forEach(i => { const [t, k] = i.dataset.atH.split('|'); c.tramos[+t].horas[k] = num(i.value); });
      caja.querySelectorAll('[data-at-r]').forEach(i => { c.recargos[i.dataset.atR] = num(i.value); });
      caja.querySelectorAll('[data-at-o]').forEach(i => { c[i.dataset.atO] = i.type === 'number' ? num(i.value) : i.value.trim(); });
      c.conIva = caja.querySelector('[data-at-iva]').checked;
      c.costo = c.costo || {}; caja.querySelectorAll('[data-at-c]').forEach(i => { const [k, f0] = i.dataset.atC.split('|'); c.costo[k] = c.costo[k] || {}; c.costo[k][f0] = num(i.value); }); c.margen = num(caja.querySelector('[data-at-mg]').value);
      try { await guardarCfg(c); A.aviso('Tarifas de auditoría guardadas'); if (alGuardar) alGuardar(c); } catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona cambió las tarifas mientras las tenías abiertas: recarga la sección para ver lo suyo.' : 'No se pudo guardar: ' + x.message, 9000); }
      b.disabled = false;
    });
  }

  function iniciar(api) {
    A = api;
    if (!Z.obs) { Z.obs = new MutationObserver(() => { const caja = document.querySelector('[data-aud-tarifario]:not([data-listo])'); if (caja && window.MonterrosoAuditos && window.MonterrosoAuditos.jefe()) pintarTarifario(caja); }); Z.obs.observe(document.getElementById('contenido') || document.body, { childList: true, subtree: true }); }
  }
  return { iniciar, abrir, pintarLista, pintarTarifario, calcular, valsProp, nombreWord, word, _Z: Z, CFG0, costoHora: async () => { const c = await cfg(); return Object.fromEntries(PUESTOS.map(([k]) => [k, costoHora(c, k)])); } };
})();
