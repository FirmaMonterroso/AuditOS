window.MonterrosoAudDDC = (() => {
  let A = null;
  const Z = { filas: [], leido: 0 };
  const esc = s => A.esc(s);
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const E = () => window.MonterrosoAudEnc;
  const hoy = () => A.hoyISO();
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(f || ''); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const masAnios = (f, n) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(f || ''); if (!m) return ''; const d = new Date(Date.UTC(+m[1] + n, +m[2] - 1, +m[3])); return d.toISOString().slice(0, 10); };
  const dias = f => f ? Math.round((new Date(f + 'T00:00:00') - new Date(hoy() + 'T00:00:00')) / 864e5) : null;
  const ANIOS = { Bajo: 3, Medio: 2, Alto: 1 };
  const CONTROL = [['accionario', 'Accionario'], ['efectivo', 'Control efectivo'], ['direccion', 'Alta dirección']];
  const TIPO_PEP = [['nacional', 'Nacional'], ['extranjero', 'Extranjero'], ['internacional', 'Organización internacional']];
  const RELACION = [['mismo', 'Es la misma persona'], ['pariente', 'Pariente (primer grado)'], ['conyuge', 'Cónyuge o conviviente'], ['asociado', 'Asociado cercano']];
  const FAC = [
    ['osfl', 'ONG, asociación o entidad sin fines de lucro (con fondos del Estado o del extranjero)', 'art. 23'],
    ['fideicomiso', 'Fideicomiso', 'art. 23'],
    ['efectivo', 'Maneja mucho efectivo', 'criterio de la firma'],
    ['compleja', 'Estructura de propiedad compleja (varias capas o sociedades del extranjero)', 'criterio de la firma'],
    ['noPresencial', 'Relación no presencial', 'art. 23'],
    ['noDomiciliado', 'No domiciliado en Guatemala', 'art. 23'],
  ];
  const INAC = [
    ['onu', 'Aparece en las listas de la ONU', 'arts. 22 y 43'],
    ['bfOculto', 'No transparenta su beneficiario final', 'art. 22'],
    ['negativa', 'Se niega a identificarse o a dar la información', 'art. 22'],
  ];
  const siF = v => v === true || v === 'si';
  const FAC_TODOS = () => FAC.concat([['gafi', 'Opera con países de alto riesgo del GAFI', 'art. 24: alto']], INAC.filter(([k]) => k !== 'onu'));
  const sinResp = d => FAC_TODOS().filter(([k]) => { const v = (d.fac || {})[k]; return v !== true && v !== 'si' && v !== 'no'; });
  const op = (l, v, vacio) => `${vacio ? '<option value="">—</option>' : ''}${l.map(([k, n]) => `<option value="${esc(k)}" ${String(v || '') === String(k) ? 'selected' : ''}>${esc(n)}</option>`).join('')}`;
  const cortoDe = s => { s = String(s || ''); const n = s.replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); const b = (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); return b.charAt(0).toUpperCase() + b.slice(1) + (/(s\.\s*a\.?|sociedad an[oó]nima)\s*$/i.test(s) ? 'SA' : ''); };

  async function cargar(fresco) {
    if (!fresco && Z.leido && Date.now() - Z.leido < 60000) return Z.filas;
    Z.filas = (await pedir('leer', { tabla: 'aud_ddc', cliente_id: 'firma' })).data || []; Z.leido = Date.now();
    return Z.filas;
  }
  const filaDe = clave => Z.filas.find(r => r.clave === clave) || null;
  const deCli = id => { const f = filaDe('cli:' + id); return f ? f.valor || {} : null; };

  function pepVigente(x) { if (!x || !x.nombre) return false; if (!x.hasta) return true; return masAnios(x.hasta, 1) >= hoy(); }
  function nivel(d) {
    d = d || {}; const f = d.fac || {}, raz = [];
    const listaOnu = (d.listas || {}).onu || {};
    INAC.forEach(([k, t, ley]) => { if (siF(f[k]) || (k === 'onu' && listaOnu.res === 'coincide')) raz.push({ t, ley, inac: true }); });
    if (raz.length) return { nivel: 'Inaceptable', raz };
    if (siF(f.gafi)) return { nivel: 'Alto', raz: [{ t: 'Opera con países de alto riesgo del GAFI', ley: 'art. 24' }] };
    const peps = (d.peps || []).filter(pepVigente);
    if (d.pep === 'si' && peps.length) raz.push({ t: 'PEP o vínculo con PEP: ' + peps.map(x => x.nombre).join(', '), ley: 'arts. 2 g y 25', pep: true });
    if (d.estado === 'si') raz.push({ t: 'Contratista o proveedor del Estado', ley: 'art. 23' });
    FAC.forEach(([k, t, ley]) => { if (siF(f[k])) raz.push({ t, ley }); });
    let n = raz.length === 0 ? 'Bajo' : raz.length === 1 ? 'Medio' : 'Alto';
    if (n === 'Alto') raz.push({ t: 'Dos factores o más dan riesgo alto', ley: 'criterio de la firma' });
    const sub = d.subir;
    if (sub && (sub === 'Alto' || (sub === 'Medio' && n === 'Bajo'))) { n = sub; raz.push({ t: 'Subido a ' + sub.toLowerCase() + (d.subirMotivo ? ': ' + d.subirMotivo : ''), ley: 'criterio de la firma' }); }
    return { nivel: n, raz };
  }
  function faltan(d) {
    d = d || {}; const i = d.ident || {}, l = d.listas || {}, out = [];
    if (!i.razon || !i.nit) out.push('nombre y NIT');
    if (d.tipo !== 'individual' && !i.rep) out.push('representante legal');
    if (!(d.bf || []).some(x => x.nombre) && !d.bfNinguno) out.push('beneficiario final');
    if (!d.pep) out.push('si hay PEP');
    if (d.pep === 'si' && !(d.peps || []).some(x => x.nombre)) out.push('los datos del PEP');
    if (!d.estado) out.push('si es contratista del Estado');
    if (!d.proposito) out.push('propósito de la relación');
    if (!d.origen) out.push('origen de los fondos');
    if (!(l.onu || {}).fecha) out.push('revisión en la lista de la ONU');
    if (!(l.pep || {}).fecha) out.push('revisión en la lista de PEP');
    ['onu', 'pep'].forEach(k => { if ((l[k] || {}).res === 'posible') out.push('revisar las posibles coincidencias en la lista ' + (k === 'onu' ? 'de la ONU' : 'de PEP')); });
    const sr = sinResp(d).length; if (sr) out.push(sr === 1 ? '1 factor de riesgo sin responder' : sr + ' factores de riesgo sin responder');
    if (!(d.decl || {}).firmada) out.push('declaración jurada firmada');
    return out;
  }
  function estado(d) {
    if (!d) return { txt: 'Sin debida diligencia', cls: '', falta: ['todo'], nv: null };
    const nv = nivel(d), fa = faltan(d), prox = d.revisada ? masAnios(d.revisada, ANIOS[nv.nivel] || 1) : '', dd = dias(prox);
    return { nv, falta: fa, prox, dias: dd, vencida: prox && dd < 0, porVencer: prox && dd >= 0 && dd <= 30,
      cls: nv.nivel === 'Inaceptable' || nv.nivel === 'Alto' ? 'mal' : nv.nivel === 'Medio' ? 'medio' : 'ok',
      txt: nv.nivel === 'Inaceptable' ? 'Inaceptable: abstenerse' : 'Riesgo ' + nv.nivel.toLowerCase() };
  }
  function htmlRes(d, botones) {
    const e = estado(d);
    if (!d) return `<div class="aud-dd-res"><div><span class="aud-chip">Sin debida diligencia</span><small>Identificación, beneficiario final, PEP, Estado, listas y la declaración jurada (Decreto 15-2026).</small></div>${botones || ''}</div>`;
    const rev = d.revisada ? `Revisada el ${fdl(d.revisada)}${d.revisadaPor ? ' por ' + esc(d.revisadaPor) : ''} · ${e.vencida ? '<b>la revisión venció el ' + fdl(e.prox) + '</b>' : 'próxima revisión ' + fdl(e.prox)}` : 'Sin dar por revisada';
    return `<div class="aud-dd-res"><div><span class="aud-chip ${e.cls}">${esc(e.txt)}</span><small>${rev}${e.falta.length ? ' · falta: ' + esc(e.falta.join(', ')) : ' · completa'}</small></div>${botones || ''}</div>`;
  }
  function carpetaDe(cli) {
    if (!cli || !E()) return null;
    const l = (E()._Z.auds || []).filter(a => String(a.cliente_id) === String(cli) && a.estado !== 'archivada' && a.carpeta && a.carpeta.v === 2).sort((x, y) => String(y.anio).localeCompare(String(x.anio)));
    return l[0] ? l[0].carpeta : null;
  }
  function prellenar(ctx) {
    const c = ctx.cli ? A.cliDe(ctx.cli) : null, p = ctx.p || {}, dq = (ctx.st && ctx.st.datos) || {};
    const nat = dq.naturaleza;
    return {
      tipo: nat === 'individual' ? 'individual' : 'juridica',
      ident: {
        razon: (c && (c.razon_social || A.nombreCli(c))) || p.nombre || '',
        comercial: dq.comercial || (c && c.nombre_comercial) || '',
        nit: (c && c.nit) || p.nit || '',
        direccion: (c && (c.direccion_fiscal || c.direccion)) || p.direccion || '',
        correo: (c && (c.email || c.correo)) || p.email || '',
        rep: '', repDoc: '', calidad: '',
      },
      bf: [], peps: [], fac: Object.assign({}, nat === 'ong' || nat === 'asociacion' ? { osfl: 'si' } : {}, nat === 'fideicomiso' ? { fideicomiso: 'si' } : {}),
      proposito: 'Auditoría de estados financieros', origen: '', listas: { onu: {}, pep: {} }, decl: {},
    };
  }

  async function guardar(clave, d, base, extra) {
    const fila = Object.assign({ cliente_id: 'firma', clave, valor: d }, extra || {});
    const r = await pedir('guardar', Object.assign({ tabla: 'aud_ddc', fila }, base !== undefined ? { base } : {}));
    const i = Z.filas.findIndex(x => x.clave === clave); if (i >= 0) Z.filas[i] = r.data; else Z.filas.push(r.data);
    return r.data;
  }
  async function pasar(de, a, extra) {
    await cargar(true); const f = filaDe(de); if (!f || filaDe(a)) return;
    await guardar(a, f.valor, undefined, Object.assign({ desde: de }, extra || {}));
  }
  async function claveDe(ctx) {
    await cargar(true);
    if (ctx.cli) { const k = 'cli:' + ctx.cli; if (!filaDe(k) && ctx.pid && filaDe('pros:' + ctx.pid)) await pasar('pros:' + ctx.pid, k, { cli: String(ctx.cli) }); return k; }
    return ctx.pid ? 'pros:' + ctx.pid : null;
  }

  const MW_B = '__________';
  const X = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  function nombreDecl(d) { const f = new Date(); return ['00.2.2 Declaracion jurada BF y PEP', cortoDe((d.ident || {}).razon), MES3[f.getMonth()] + String(f.getFullYear()).slice(-2)].join(' ') + '.docx'; }
  async function wordDecl(d, ctx) {
    await A.cargarScript('/app/lib/jszip/jszip.min.js');
    const buf = await fetch('/app/auditos-datos/modelos/prop.docx').then(r => { if (!r.ok) throw new Error('No encontré la plantilla de la firma'); return r.arrayBuffer(); });
    const src = await window.JSZip.loadAsync(buf), zip = new window.JSZip(), i = d.ident || {};
    const F = '<w:rFonts w:ascii="Miriam Fixed" w:hAnsi="Miriam Fixed" w:cs="Miriam Fixed"/>';
    const run = (x, b, sz) => `<w:r><w:rPr>${F}${b ? '<w:b/>' : ''}<w:sz w:val="${sz || 20}"/><w:szCs w:val="${sz || 20}"/></w:rPr><w:t xml:space="preserve">${X(x)}</w:t></w:r>`;
    const par = (inner, extra) => `<w:p><w:pPr><w:spacing w:after="80" w:line="276" w:lineRule="auto"/><w:jc w:val="both"/>${extra || ''}</w:pPr>${inner}</w:p>`;
    const tit = t => par(run(t, true, 22), '<w:spacing w:before="240" w:after="120"/>');
    const campo = (t, v) => par(run(t + ': ', true) + run(v ? String(v) : MW_B));
    const txt = t => par(run(t));
    const caja = (si, t) => par(run((si ? '[X] ' : '[  ] ') + t));
    const celda = (t, b, w) => `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/></w:tcPr><w:p><w:pPr><w:spacing w:after="0"/></w:pPr>${run(t, b, 16)}</w:p></w:tc>`;
    const tabla = (cab, filas, anchos) => { const b = '<w:tblBorders>' + ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(k => `<w:${k} w:val="single" w:sz="4" w:space="0" w:color="808080"/>`).join('') + '</w:tblBorders>';
      return `<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/>${b}</w:tblPr><w:tblGrid>${anchos.map(w => `<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid><w:tr>${cab.map((c, k) => celda(c, true, anchos[k])).join('')}</w:tr>${filas.map(f => `<w:tr>${f.map((c, k) => celda(c, false, anchos[k])).join('')}</w:tr>`).join('')}</w:tbl>` + par(''); };
    const bf = (d.bf || []).filter(x => x.nombre), peps = (d.peps || []).filter(x => x.nombre), t = (l, k) => (l.find(x => x[0] === k) || [, ''])[1];
    const lugar = [ctx && ctx.ciudad, (() => { const f = new Date(); return f.getDate() + ' de ' + MESES[f.getMonth()] + ' de ' + f.getFullYear(); })()].filter(Boolean).join(', ');
    const cuerpo = [
      par(run('DECLARACIÓN JURADA DE BENEFICIARIO FINAL Y PERSONA EXPUESTA POLÍTICAMENTE (PEP)', true, 24), '<w:jc w:val="center"/>'),
      par(run('(En cumplimiento del Decreto 15-2026 del Congreso de la República de Guatemala)', false, 18), '<w:jc w:val="center"/><w:spacing w:after="240"/>'),
      campo('Lugar y fecha', lugar), campo('Código de cliente', ctx && ctx.codigo),
      tit('I. DATOS GENERALES DE LA ENTIDAD DECLARANTE'),
      campo(d.tipo === 'individual' ? 'Nombre completo' : 'Razón o denominación social', i.razon), campo('Nombre comercial', i.comercial), campo('Número de Identificación Tributaria (NIT)', i.nit), campo('Dirección fiscal y sede principal', i.direccion), campo('Correo electrónico oficial', i.correo),
      campo('Nombre del Representante Legal', i.rep), campo('Documento de identificación (DPI / Pasaporte)', i.repDoc), campo('Calidad con la que actúa y datos de inscripción del nombramiento', i.calidad),
      tit('II. DECLARACIÓN DE BENEFICIARIO FINAL (UMBRAL DEL 15 % Y CONTROL EFECTIVO)'),
      txt('El suscrito, actuando en la calidad antes acreditada y bajo solemne juramento de decir verdad, declara que las personas individuales que, de forma directa o indirecta, poseen o controlan una participación igual o superior al quince por ciento (15 %) del capital o derechos de voto de la entidad, o que ejercen el control efectivo por cualquier otro medio sobre sus decisiones estratégicas, administrativas o financieras, son las siguientes:'),
      tabla(['Nombre completo', 'DPI / Pasaporte', 'Nacionalidad', 'Dirección y correo', '% directa', '% indirecta', 'Tipo de control'], (bf.length ? bf.map(x => [x.nombre, x.doc || '', x.nac || '', x.dir || '', x.pctD || '', x.pctI || '', t(CONTROL, x.control)]) : [['', '', '', '', '', '', ''], ['', '', '', '', '', '', ''], ['', '', '', '', '', '', '']]), [1900, 1250, 1100, 1900, 700, 700, 1250]),
      caja(d.bfNinguno, 'Se declara que ninguna persona individual alcanza directa o indirectamente el umbral del 15 % del capital ni ejerce control efectivo por otros medios; por consiguiente, se consignan en la tabla anterior los datos de la(s) persona(s) individual(es) que ocupa(n) el cargo de máxima autoridad administrativa o alta dirección de la entidad.'),
      caja(d.bfOrganigrama, 'Se adjunta organigrama de estructura de propiedad y copia actualizada del Libro de Registro de Accionistas (o documento equivalente) que respalda la información declarada.'),
      tit('III. DECLARACIÓN DE PERSONA EXPUESTA POLÍTICAMENTE (PEP)'),
      txt('Con el propósito de aplicar las medidas de debida diligencia correspondientes, el declarante manifiesta si el Representante Legal, algún miembro de la Junta Directiva, Administrador, Gerente o cualquiera de los Beneficiarios Finales consignados en la Sección II ostenta actualmente la calidad de Persona Expuesta Políticamente (PEP), nacional, extranjera o de organización internacional, o dejó el cargo hace menos de un (1) año, o es pariente en primer grado, cónyuge o conviviente, o asociado cercano de un PEP:'),
      caja(d.pep === 'no', 'NO existen personas con calidad de PEP ni vínculos con PEP dentro de la estructura declarada.'),
      caja(d.pep === 'si', 'SÍ existen personas con calidad de PEP o vínculos con PEP (se completa la siguiente tabla):'),
      tabla(['Nombre completo del PEP', 'Tipo de PEP', 'Cargo e institución', 'País', 'Período', 'Relación con la entidad'], (peps.length ? peps.map(x => [x.nombre, t(TIPO_PEP, x.tipo), x.cargo || '', x.pais || '', [fdl(x.desde), x.hasta ? fdl(x.hasta) : 'a la fecha'].filter(Boolean).join(' – '), t(RELACION, x.relacion)]) : [['', '', '', '', '', ''], ['', '', '', '', '', '']]), [2000, 1200, 2000, 1000, 1400, 1700]),
      par(run('Contrataciones con el Estado: ', true) + run('¿La entidad es actualmente contratista, proveedora o concesionaria del Estado de Guatemala o de sus entidades descentralizadas o autónomas?  ' + (d.estado === 'si' ? '[X] SÍ  [  ] NO' : d.estado === 'no' ? '[  ] SÍ  [X] NO' : '[  ] SÍ  [  ] NO'))),
      tit('IV. DECLARACIONES LEGALES, ORIGEN DE FONDOS Y COMPROMISO DE ACTUALIZACIÓN'),
      txt('En representación de la entidad declarante, manifiesto expresamente que:'),
      par(run('Veracidad y buena fe: ', true) + run('La información consignada en la presente declaración y la documentación de soporte adjunta es veraz, completa, exacta y actualizada a la fecha de su suscripción, asumiendo plena responsabilidad legal por cualquier omisión o inexactitud.')),
      par(run('Origen lícito de fondos: ', true) + run('Los recursos, activos y fondos con los que opera la entidad, así como aquellos destinados al pago de honorarios profesionales, provienen exclusivamente de actividades económicas lícitas' + (d.origen ? ' (' + d.origen + ')' : '') + ' y no guardan relación alguna con el lavado de dinero u otros activos, el financiamiento del terrorismo ni el financiamiento de la proliferación de armas de destrucción masiva (LD/FT/FPADM).')),
      par(run('Autorización de verificación: ', true) + run('Se autoriza expresamente a la firma de auditoría para verificar la información proporcionada en registros públicos, bases de datos y listas restrictivas nacionales o internacionales, así como para conservar este expediente durante cinco (5) años, como lo establece el Decreto 15-2026.')),
      par(run('Obligación de actualización: ', true) + run('La entidad se compromete formalmente a notificar por escrito a la firma de auditoría cualquier modificación en su estructura accionaria, Beneficiario Final, representación legal o estatus PEP, dentro de un plazo máximo de quince (15) días hábiles contados a partir de ocurrido el cambio.')),
      tit('V. SUSCRIPCIÓN Y ACEPTACIÓN'),
      txt('En fe de lo anterior, se firma la presente Declaración Jurada en el lugar y fecha indicados en el encabezado.'),
      par(run(''), '<w:spacing w:before="720"/>'), par(run('______________________________________')), par(run('Firma del Representante Legal y Sello de la Entidad', true)),
      campo('Nombre completo', i.rep), campo('Cargo', i.calidad), campo('DPI / Pasaporte', i.repDoc),
    ].join('');
    for (const n of Object.keys(src.files)) { const f = src.files[n]; if (f.dir) continue;
      if (n === 'word/document.xml') { const x = await f.async('string'), a = x.indexOf('<w:body>') + 8, k = x.lastIndexOf('<w:sectPr'); zip.file(n, x.slice(0, a) + cuerpo + x.slice(k)); }
      else zip.file(n, await f.async('uint8array')); }
    const blob = await zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', compression: 'DEFLATE' });
    return { blob, nombre: nombreDecl(d) };
  }

  const L = () => window.MonterrosoAudLegal;
  const SUB_D = '00 Pre-encargo y gestion comercial/00.2 Debida diligencia/';
  async function subirA(cli, sub, base, file) {
    const car = carpetaDe(cli); if (!car) { A.aviso('Este cliente todavía no tiene carpeta de auditoría: se sube cuando se cree su auditoría.', 8000); return null; }
    const ext = (String(file.name).split('.').pop() || 'pdf').toLowerCase(), nombre = base.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim() + '.' + ext;
    try { return await A.subirAud(car, SUB_D + sub, nombre, file); } catch (x) { A.aviso('No se pudo subir: ' + (x.message || x), 9000); return null; }
  }

  const RES_L = { onu: [['sin', 'Sin coincidencia'], ['posible', 'Posible'], ['coincide', 'Coincidencia']], pep: [['sin', 'Sin coincidencia'], ['posible', 'Posible'], ['aparece', 'Coincidencia']] };
  const SI_L = { onu: 'coincide', pep: 'aparece' };
  const LEGAL_W = new Set(['sociedad', 'anonima', 'limitada', 'ltda', 'compania', 'cia', 'responsabilidad']);
  const n1 = c => { const x = c.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()[0] || ' '; return /[\p{L}\p{N}]/u.test(x) ? x : ' '; };
  const normT = t => { const o = new Array(t.length); for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); o[i] = c < 128 ? ((c >= 48 && c <= 57) || (c >= 97 && c <= 122) ? t[i] : c >= 65 && c <= 90 ? String.fromCharCode(c + 32) : ' ') : n1(t[i]); } return o.join(''); };
  const palabras = s => normT(String(s || '')).split(' ').filter(Boolean);
  const clavesDe = s => { const w = palabras(s).filter(x => !LEGAL_W.has(x)), g = w.filter(x => x.length >= 4); return g.length ? g : w.filter(x => x.length >= 2); };
  const reW = w => new RegExp('(?<![\\p{L}\\p{N}])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}\\p{N}])', 'gu');
  const extDe = n => (String(n || '').split('.').pop() || '').toLowerCase();
  function buscadosDe(d) {
    const i = d.ident || {}, out = [], ya = new Map();
    const add = (quien, v) => { v = String(v || '').trim(); if (!v) return; const k = clavesDe(v).join(' '); if (!k) return; if (ya.has(k)) { const o = ya.get(k); if (!o.quien.split(' · ').includes(quien)) o.quien += ' · ' + quien; return; } const o = { quien, v, tipo: 'nom' }; ya.set(k, o); out.push(o); };
    add(d.tipo === 'individual' ? 'Nombre' : 'Razón social', i.razon); add('Nombre comercial', i.comercial); add('Representante legal', i.rep);
    (d.bf || []).forEach(x => add('Beneficiario final', x.nombre)); (d.peps || []).forEach(x => add('PEP', x.nombre));
    const nit = String(i.nit || '').replace(/[^0-9kK]/g, '').toLowerCase(); if (nit.length >= 5) out.push({ quien: 'NIT', v: i.nit, tipo: 'nit', n: nit });
    return out;
  }
  const VENT = 200, MAXC = 15, MAXT = 40;
  function buscarEn(txt, d) {
    const nt = normT(txt), hal = [], bus = buscadosDe(d);
    const corte = (a, b) => { const s = Math.max(0, a - 110), e = Math.min(txt.length, b + 150); return (s > 0 ? '…' : '') + txt.slice(s, e).replace(/\s+/g, ' ').trim() + (e < txt.length ? '…' : ''); };
    let mas = 0;
    bus.forEach((b, bi) => {
      let n = 0; const push = (a, z) => { const ya = b.tipo === 'nit' ? null : hal.find(h => !h.nit && h.bi !== bi && h.a < z && a < h.z); if (ya) { ya.et.push([b.quien, b.v]); ya.w = [...new Set(ya.w.concat(clavesDe(b.v)))]; return true; } if (hal.length >= MAXT || n >= MAXC) { mas++; return false; } hal.push({ id: bi + ':' + a, bi, a, z, et: [[b.quien, b.v]], w: b.tipo === 'nit' ? b.n.split('') : clavesDe(b.v), nit: b.tipo === 'nit', txt: corte(a, z), dec: '' }); n++; return true; };
      if (b.tipo === 'nit') { const re = new RegExp('(?<![\\p{L}\\p{N}])' + b.n.split('').join(' ?') + '(?![\\p{L}\\p{N}])', 'gu'); let m; while ((m = re.exec(nt))) { if (!push(m.index, m.index + m[0].length)) break; } return; }
      const w = clavesDe(b.v), ancla = w.slice().sort((x, y) => y.length - x.length)[0], otras = [...new Set(w.filter(x => x !== ancla))];
      const re = reW(ancla); let m, hasta = -1;
      while ((m = re.exec(nt))) {
        const p = m.index; if (p < hasta) continue;
        let a = p, z = p + ancla.length, ok = true;
        for (const o of otras) { const r2 = reW(o); r2.lastIndex = Math.max(0, p - VENT); let q, mejor = null; while ((q = r2.exec(nt)) && q.index < p + VENT) { if (mejor === null || Math.abs(q.index - p) < Math.abs(mejor - p)) mejor = q.index; } if (mejor === null) { ok = false; break; } a = Math.min(a, mejor); z = Math.max(z, mejor + o.length); }
        if (!ok) continue;
        hasta = z + VENT; if (!push(a, z)) break;
      }
    });
    return { hal, bus: bus.map(b => b.quien + ': ' + b.v), mas };
  }
  function marcar(txt, w, nit) {
    const nt = normT(txt), r = [];
    if (nit) { const re = new RegExp('(?<![\\p{L}\\p{N}])' + w.join(' ?') + '(?![\\p{L}\\p{N}])', 'gu'); let m; while ((m = re.exec(nt))) r.push([m.index, m.index + m[0].length]); }
    else w.forEach(x => { const re = reW(x); let m; while ((m = re.exec(nt))) r.push([m.index, m.index + x.length]); });
    r.sort((x, y) => x[0] - y[0]); let o = '', i = 0;
    r.forEach(([a, b]) => { if (a < i) return; o += esc(txt.slice(i, a)) + '<mark>' + esc(txt.slice(a, b)) + '</mark>'; i = b; });
    return o + esc(txt.slice(i));
  }
  const propDe = (k, l) => { const le = l && l.lectura; if (!le || le.letras < 40 || !(le.bus || []).length) return null; return !le.hal.length ? 'sin' : le.hal.some(h => h.dec === 'si') ? SI_L[k] : le.hal.some(h => !h.dec) ? 'posible' : 'sin'; };
  async function textoDe(file) {
    const ext = extDe(file.name);
    if (ext === 'pdf') {
      if (!window.pdfjsLib) { await A.cargarScript('/app/lib/pdfjs/pdf.min.js'); window.pdfjsLib.GlobalWorkerOptions.workerSrc = '/app/lib/pdfjs/pdf.worker.min.js'; }
      const doc = await window.pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise, p = [];
      for (let i = 1; i <= doc.numPages; i++) { const tc = await (await doc.getPage(i)).getTextContent(); p.push(tc.items.map(x => x.str + (x.hasEOL ? '\n' : ' ')).join('')); }
      return { txt: p.join('\n'), crudo: null };
    }
    const buf = await file.arrayBuffer(); let crudo;
    try { crudo = new TextDecoder('utf-8', { fatal: true }).decode(buf); } catch (x) { crudo = new TextDecoder('windows-1252').decode(buf); }
    const doc = new DOMParser().parseFromString(crudo, ext === 'xml' ? 'application/xml' : 'text/html');
    const raiz = doc.querySelector('parsererror') ? null : ext === 'xml' ? doc.documentElement : doc.body;
    if (!raiz) return { txt: crudo.replace(/<[^>]*>/g, ' '), crudo };
    raiz.querySelectorAll('script, style, noscript, template').forEach(x => x.remove());
    const w = doc.createTreeWalker(raiz, NodeFilter.SHOW_TEXT), p = []; let nd;
    while ((nd = w.nextNode())) { const s = nd.nodeValue.trim(); if (s) p.push(s); }
    return { txt: p.join(' \n '), crudo };
  }
  async function htmlComoPdf(crudo, base) {
    let h = String(crudo || '').replace(/^﻿?\s*/, '').replace(/<script[\s\S]*?<\/script>/gi, '');
    if (!/^<!doctype html>/i.test(h)) h = '<!doctype html>\n' + h.replace(/^<!doctype[^>]*>/i, '');
    if (h.length > 7e6) throw new Error('la página es muy grande para pasarla a PDF');
    const r = await fetch('/api/html-pdf', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ html: h }) });
    if (!r.ok) throw new Error((await r.text()) || 'no se pudo hacer el PDF');
    return new File([await r.blob()], base + '.pdf', { type: 'application/pdf' });
  }
  async function htmlComoZip(file, base) {
    await A.cargarScript('/app/lib/jszip/jszip.min.js');
    const z = new window.JSZip(); z.file(base + '.' + extDe(file.name), await file.arrayBuffer());
    return new File([await z.generateAsync({ type: 'blob', compression: 'DEFLATE' })], base + '.zip', { type: 'application/zip' });
  }
  const pedirLista = fn => { const i = document.createElement('input'); i.type = 'file'; i.accept = '.pdf,.xml,.html,.htm,application/pdf,application/xml,text/xml,text/html'; i.addEventListener('change', () => { if (i.files[0]) fn(i.files[0]); }); i.click(); };
  function htmlLect(k, x) {
    const le = x.lectura; if (!le) return '';
    const p = propDe(k, x), pend = le.hal.filter(h => !h.dec).length, nom = (RES_L[k].find(r => r[0] === p) || [, ''])[1];
    const cab = `<p class="aud-dd2-lec-t"><b>Leída: ${esc(le.archivo)}</b><small>${esc(fdl(String(le.en || '').slice(0, 10)))}${le.por ? ' · ' + esc(le.por) : ''}${(le.bus || []).length ? ' · buscó ' + esc(le.bus.join(' · ')) : ''}</small></p>`;
    const cuerpo = le.letras < 40 ? '<p class="erp-rtu-avisos">No se pudo leer texto en este archivo (puede ser una imagen escaneada): revísalo a mano y escoge el resultado.</p>'
      : !(le.bus || []).length ? '<p class="erp-rtu-avisos">No había nombres ni NIT para buscar: llena la identificación, el beneficiario final y los PEP, y vuelve a leer la lista.</p>'
      : !le.hal.length ? `<p class="aud-dd2-ok">Ninguno de los ${le.bus.length} datos aparece en la lista.</p>`
      : `<ul class="aud-dd2-hal">${le.hal.map(h => `<li data-dec="${esc(h.dec || '')}"><div class="aud-dd2-hal-t"><b>${esc(h.et.map(([q, v]) => q + ': ' + v).join(' · '))}</b><p>${marcar(h.txt, h.w, h.nit)}</p></div><div class="aud-dd2-sn" role="group" aria-label="${esc('¿Es ' + h.et[0][1] + '?')}"><button type="button" class="m-chip" data-dd-hal="${k}|${esc(h.id)}|si" aria-pressed="${h.dec === 'si'}" title="${h.dec === 'si' ? 'Quita la marca: vuelve a quedar por revisar' : 'Marca que esta coincidencia sí es ' + esc(h.et.map(x => x[1]).join(' / ')) + ': el resultado pasa a «Coincidencia»'}">Es él</button><button type="button" class="m-chip" data-dd-hal="${k}|${esc(h.id)}|no" aria-pressed="${h.dec === 'no'}" title="${h.dec === 'no' ? 'Quita la marca: vuelve a quedar por revisar' : 'Marca que esta coincidencia es otra persona o empresa'}">No es él</button></div></li>`).join('')}</ul>${le.mas ? `<p class="m-texto-suave">Hay ${le.mas} coincidencias más que no se muestran: revisa la lista a mano.</p>` : ''}`;
    return `<div class="aud-dd2-lec">${cab}${cuerpo}${p ? `<p class="aud-dd2-prop">Resultado que propone el ERP: <b>${esc(nom)}</b>${pend ? ` · ${pend} por revisar` : ''}</p>` : ''}</div>`;
  }

  async function abrir(ctx) {
    let clave;
    try { clave = await claveDe(ctx); } catch (x) { A.aviso('No se pudo abrir: ' + x.message, 8000); return null; }
    if (!clave) { A.aviso('Guarda primero la propuesta.'); return null; }
    const fila = filaDe(clave), base0 = fila ? fila.actualizado_en : undefined, d = JSON.parse(JSON.stringify(fila ? fila.valor : prellenar(ctx)));
    let base = base0;
    d.ident = d.ident || {}; d.bf = d.bf || []; d.peps = d.peps || []; d.fac = d.fac || {}; d.listas = d.listas || {}; d.listas.onu = d.listas.onu || {}; d.listas.pep = d.listas.pep || {}; d.decl = d.decl || {};
    Object.keys(d.fac).forEach(k => { if (d.fac[k] === true) d.fac[k] = 'si'; else if (d.fac[k] !== 'si' && d.fac[k] !== 'no') delete d.fac[k]; });
    const cli = ctx.cli || null, puedeSubir = !!carpetaDe(cli), nombre = d.ident.razon || (ctx.p && ctx.p.nombre) || '';
    const f = A.abrirHoja('Debida diligencia · ' + nombre, '<div class="erp-hoja-cuerpo aud-ap aud-dd" data-dd></div>', '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-dd-guardar title="Guarda la debida diligencia y cierra esta ventana">Guardar</button>');
    f.classList.add('aud-ap-hoja');
    const cuerpo = f.querySelector('[data-dd]');
    const inp = (k, t, v, extra) => `<label class="erp-campo"><span>${esc(t)}</span><input data-dd-i="${k}" value="${esc(v == null ? '' : v)}" ${extra || ''}></label>`;
    const sel = (k, t, l, v) => `<label class="erp-campo"><span>${esc(t)}</span><select data-dd-i="${k}">${op(l, v, true)}</select></label>`;
    const ojo = doc => doc && doc.ruta ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-dd-ver="${esc(doc.ruta)}" data-dd-fid="${esc(doc.fid || '')}" data-dd-vern="${esc(doc.nombre)}" aria-label="Ver ${esc(doc.nombre)}" title="Abre ${esc(doc.nombre)} para verlo">Ver</button>` : '';
    const filaFac = ([k, t, ley]) => { const v = d.fac[k]; return `<div class="aud-dd2-fac" data-r="${v === 'si' || v === 'no' ? v : ''}"><span class="aud-dd2-fac-t" id="dd2f-${k}">${esc(t)} <small>(${esc(ley)})</small>${v === 'si' || v === 'no' ? '' : ' <span class="aud-chip">Sin responder</span>'}</span><div class="erp-segmento aud-dd2-sn" role="radiogroup" aria-labelledby="dd2f-${k}">${[['si', 'Sí'], ['no', 'No']].map(([o, n]) => `<label title="${o === 'si' ? 'Sí aplica: cuenta para el nivel de riesgo' : 'No aplica a este cliente'}"><input type="radio" name="dd2f-${k}" value="${o}" data-dd-f="${k}" ${v === o ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div></div>`; };
    const htmlFac = () => { const sr = sinResp(d).length, nSi = FAC_TODOS().filter(([k]) => siF(d.fac[k])).length, nNo = FAC_TODOS().length - sr - nSi;
      return `<div class="aud-dd2-fac-cab"><small>${nSi} con «Sí» · ${nNo} con «No» · ${sr} sin responder</small><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-dd-todosno ${sr ? '' : 'disabled'} title="${sr ? 'Pone «No» en los ' + sr + ' factores sin responder; los que dicen «Sí» se quedan. Se guarda al tocar «Guardar»' : 'Ya están respondidos todos los factores'}">Todos No</button></div>
        <div class="aud-dd2-facs">${FAC.map(filaFac).join('')}${filaFac(['gafi', 'Opera con países de alto riesgo del GAFI', 'art. 24: alto'])}</div>
        <p class="aud-dd-sub">No se acepta (art. 22: abstenerse)</p>
        <div class="aud-dd2-facs">${INAC.filter(([k]) => k !== 'onu').map(filaFac).join('')}</div>`; };
    const leer = () => {
      cuerpo.querySelectorAll('[data-dd-i]').forEach(i => {
        const ruta = i.dataset.ddI.split('.'), v = i.type === 'checkbox' ? i.checked : i.value.trim();
        let o = d; for (let k = 0; k < ruta.length - 1; k++) { const s = /^\d+$/.test(ruta[k + 1]) ? [] : {}; o = o[ruta[k]] = o[ruta[k]] || s; } o[ruta[ruta.length - 1]] = v;
      });
      cuerpo.querySelectorAll('[data-dd-f]:checked').forEach(i => { d.fac[i.dataset.ddF] = i.value; });
    };
    const pintar = () => {
      const e = estado(d), ind = d.tipo === 'individual', o = d.listas.onu, pp = d.listas.pep;
      cuerpo.innerHTML = `<p class="m-texto-suave">Debida diligencia del cliente auditado (Decreto 15-2026, arts. 21 a 25). Es una sola por cliente: la usan todos sus años y se pone al día según su riesgo (alto cada año, medio cada 2, bajo cada 3).</p>
        ${htmlRes(d)}
        <ul class="aud-dd-raz">${e.nv.raz.length ? e.nv.raz.map(r => `<li class="${r.inac ? 'mal' : ''}">${esc(r.t)} <small>(${esc(r.ley)})</small></li>`).join('') : '<li>Ningún factor de riesgo con «Sí»: riesgo bajo.</li>'}${sinResp(d).length ? `<li class="aud-dd2-sr">Sin responder: ${esc(sinResp(d).map(x => x[1]).join(' · '))}</li>` : ''}</ul>
        <div class="aud-ap-sec"><h4>I · Identificación</h4>
          <div class="erp-campos-2">${sel('tipo', 'Tipo', [['juridica', 'Persona jurídica'], ['individual', 'Persona individual']], d.tipo)}${inp('ident.razon', ind ? 'Nombre completo' : 'Razón o denominación social', d.ident.razon)}</div>
          <div class="erp-campos-2">${inp('ident.comercial', 'Nombre comercial', d.ident.comercial)}${inp('ident.nit', 'NIT', d.ident.nit)}</div>
          <div class="erp-campos-2">${inp('ident.direccion', 'Dirección fiscal y sede principal', d.ident.direccion)}${inp('ident.correo', 'Correo electrónico oficial', d.ident.correo, 'type="email"')}</div>
          <div class="erp-campos-2">${inp('ident.rep', ind ? 'Quien actúa por él (si no es él mismo)' : 'Representante legal', d.ident.rep)}${inp('ident.repDoc', 'DPI o pasaporte', d.ident.repDoc)}</div>
          ${inp('ident.calidad', 'Calidad con la que actúa e inscripción del nombramiento', d.ident.calidad)}</div>
        <div class="aud-ap-sec"><h4>II · Beneficiario final (15 % o más, o control efectivo)</h4>
          ${d.bf.map((x, k) => `<div class="aud-dd-fila"><div class="erp-campos-2">${inp('bf.' + k + '.nombre', 'Nombre completo', x.nombre)}${inp('bf.' + k + '.doc', 'DPI o pasaporte', x.doc)}</div>
            <div class="erp-campos-2">${inp('bf.' + k + '.nac', 'Nacionalidad', x.nac)}${inp('bf.' + k + '.dir', 'Dirección y correo', x.dir)}</div>
            <div class="aud-dd-3">${inp('bf.' + k + '.pctD', '% directa', x.pctD, 'type="number" min="0" max="100" step="0.01"')}${inp('bf.' + k + '.pctI', '% indirecta', x.pctI, 'type="number" min="0" max="100" step="0.01"')}${sel('bf.' + k + '.control', 'Tipo de control', CONTROL, x.control)}</div>
            <button type="button" class="m-btn m-btn-secundario m-btn-sm" data-dd-quitar="bf|${k}" title="Quita este beneficiario; no se guarda hasta tocar «Guardar»">Quitar</button></div>`).join('')}
          <button type="button" class="m-btn m-btn-secundario m-btn-sm" data-dd-mas="bf" title="Agrega otro beneficiario final para llenar sus datos">Agregar beneficiario</button>
          <label class="erp-ficha-si"><input type="checkbox" data-dd-i="bfNinguno" ${d.bfNinguno ? 'checked' : ''}><span>Ninguno llega al 15 % ni controla por otro medio: se anota a la alta dirección</span></label>
          <label class="erp-ficha-si"><input type="checkbox" data-dd-i="bfOrganigrama" ${d.bfOrganigrama ? 'checked' : ''}><span>Entregó organigrama de propiedad y registro de accionistas</span></label></div>
        <div class="aud-ap-sec"><h4>III · PEP y Estado</h4>
          <div class="erp-campos-2">${sel('pep', '¿Hay PEP o vínculos con PEP? (representante, directivos o beneficiarios)', [['no', 'No'], ['si', 'Sí']], d.pep)}${sel('estado', '¿Es contratista, proveedor o concesionario del Estado?', [['no', 'No'], ['si', 'Sí']], d.estado)}</div>
          ${d.pep === 'si' ? `${d.peps.map((x, k) => `<div class="aud-dd-fila"><div class="erp-campos-2">${inp('peps.' + k + '.nombre', 'Nombre completo del PEP', x.nombre)}${sel('peps.' + k + '.tipo', 'Tipo de PEP', TIPO_PEP, x.tipo)}</div>
            <div class="erp-campos-2">${inp('peps.' + k + '.cargo', 'Cargo e institución', x.cargo)}${inp('peps.' + k + '.pais', 'País', x.pais)}</div>
            <div class="aud-dd-3">${inp('peps.' + k + '.desde', 'En el cargo desde', x.desde, 'type="date"')}${inp('peps.' + k + '.hasta', 'Dejó el cargo (vacío si sigue)', x.hasta, 'type="date"')}${sel('peps.' + k + '.relacion', 'Relación con la entidad', RELACION, x.relacion)}</div>
            ${x.nombre ? `<p class="m-texto-suave">${pepVigente(x) ? `<span class="aud-chip medio">PEP${x.hasta ? ' hasta el ' + fdl(masAnios(x.hasta, 1)) : ''}</span>` : `<span class="aud-chip">Ya no es PEP desde el ${fdl(masAnios(x.hasta, 1))}</span>`} Es PEP hasta 1 año después de dejar el cargo (art. 2 g).</p>` : ''}
            <button type="button" class="m-btn m-btn-secundario m-btn-sm" data-dd-quitar="peps|${k}" title="Quita esta persona PEP; no se guarda hasta tocar «Guardar»">Quitar</button></div>`).join('')}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-dd-mas="peps" title="Agrega otra persona PEP para llenar sus datos">Agregar PEP</button>` : ''}</div>
        <div class="aud-ap-sec"><h4>IV · Propósito y origen de los fondos</h4>
          <label class="erp-campo"><span>Propósito de la relación</span><textarea rows="2" data-dd-i="proposito">${esc(d.proposito || '')}</textarea></label>
          <label class="erp-campo"><span>Origen de los fondos (de dónde vienen sus ingresos)</span><textarea rows="2" data-dd-i="origen">${esc(d.origen || '')}</textarea></label></div>
        <div class="aud-ap-sec"><h4>V · Factores de riesgo</h4>
          ${htmlFac()}
          <div class="erp-campos-2">${sel('subir', 'Subir el nivel a (solo se puede subir)', [['Medio', 'Medio'], ['Alto', 'Alto']], d.subir)}${inp('subirMotivo', 'Por qué', d.subirMotivo)}</div></div>
        <div class="aud-ap-sec"><h4>VI · Listas de la ONU y de PEP</h4>
          <p class="m-texto-suave">Sube la lista en PDF, XML o HTML: el ERP la lee y busca la razón social, el nombre comercial, el NIT, el representante, los beneficiarios finales y los PEP, sin importar tildes ni el orden de las palabras. Cada coincidencia se revisa con «Es él» o «No es él». La de la ONU también se baja sola con «Bajar la lista actualizada»; la de PEP no tiene una lista oficial para bajar.</p>
          ${[['onu', 'Lista consolidada de sanciones de la ONU', o, RES_L.onu], ['pep', 'Lista de cargos PEP de la SIB', pp, RES_L.pep]].map(([k, t, x, res]) => `<div class="aud-dd-fila"><b>${esc(t)}</b>
            <div class="aud-dd-3">${inp('listas.' + k + '.fecha', 'Revisada el', x.fecha, 'type="date"')}${sel('listas.' + k + '.res', 'Resultado', res, x.res)}<label class="erp-campo"><span>Por</span><input value="${esc(x.por || '')}" disabled></label></div>
            <div class="aud-ap-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-dd-lista="${k}" title="${puedeSubir ? `Escoge la lista ${k === 'onu' ? 'de la ONU' : 'de PEP'} en PDF, XML o HTML: la lee, busca al cliente y la guarda en 00.2.3 de su carpeta (el HTML se guarda como PDF)` : `Escoge la lista ${k === 'onu' ? 'de la ONU' : 'de PEP'} en PDF, XML o HTML: la lee y busca al cliente; el archivo no se guarda porque todavía no tiene carpeta`}">${puedeSubir ? (x.doc ? 'Cambiar la lista' : 'Subir la lista') : (x.lectura ? 'Leer otra lista' : 'Leer la lista')}</button>${k === 'onu' ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-dd-onu title="${puedeSubir ? 'Baja de la ONU su lista consolidada de sanciones (en español), la lee, busca al cliente y la guarda en 00.2.3 de su carpeta' : 'Baja de la ONU su lista consolidada de sanciones (en español), la lee y busca al cliente; el archivo no se guarda porque todavía no tiene carpeta'}">Bajar la lista actualizada</button>` : ''}${ojo(x.doc)}</div>
            ${htmlLect(k, x)}
            ${k === 'onu' && x.res === 'coincide' ? '<p class="erp-rtu-avisos">Coincide en la ONU: no se acepta, y si es cliente se inmovilizan sus fondos y se avisa al Ministerio Público en 24 horas (art. 43).</p>' : ''}
            ${k === 'pep' && x.res === 'aparece' && d.pep !== 'si' ? '<p class="erp-rtu-avisos">Aparece en la lista de PEP: marca «Sí» en PEP y anota sus datos.</p>' : ''}</div>`).join('')}
          ${puedeSubir ? '' : '<p class="m-texto-suave">Las listas y la declaración firmada se guardan en 00.2 de su carpeta cuando el cliente tenga su auditoría creada; mientras tanto la lista se lee y se busca al cliente, pero el archivo no se guarda.</p>'}</div>
        <div class="aud-ap-sec"><h4>VII · Declaración jurada</h4>
          <p class="m-texto-suave">Beneficiario final y PEP, ya llena con lo de arriba${e.nv.nivel === 'Alto' || e.nv.nivel === 'Inaceptable' ? '. <b>Con riesgo alto pídela en acta notarial o con la firma del representante autenticada.</b>' : '.'}</p>
          <div class="aud-ap-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-dd-word title="Baja a Descargas el Word de la declaración jurada, ya lleno con lo de arriba">Word de la declaración</button>${puedeSubir ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-dd-subir="decl" title="Sube la declaración firmada a 00.2.2 de su carpeta">${d.decl.firmada ? 'Cambiar la firmada' : 'Subir firmada'}</button>` : ''}${ojo(d.decl.doc)}</div>
          ${d.decl.firmada ? `<p class="m-texto-suave">Firmada el ${fdl(d.decl.firmada)}.</p>` : ''}
          ${puedeSubir ? '' : inp('decl.firmada', 'Firmada el (si ya la entregó)', d.decl.firmada, 'type="date"')}</div>
        <div class="aud-ap-sec"><h4>Revisión y conservación</h4>
          <p class="m-texto-suave">${d.revisada ? `Revisada el ${fdl(d.revisada)}${d.revisadaPor ? ' por ' + esc(d.revisadaPor) : ''}. Próxima revisión: <b>${fdl(e.prox)}</b> (${esc(e.nv.nivel === 'Alto' ? 'riesgo alto: cada año, art. 22' : e.nv.nivel === 'Medio' ? 'riesgo medio: cada 2 años, criterio de la firma' : e.nv.nivel === 'Bajo' ? 'riesgo bajo: cada 3 años, criterio de la firma' : 'inaceptable')}).` : 'Todavía no se ha dado por revisada.'}</p>
          <div class="aud-ap-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-dd-revisada title="Anota que se revisó hoy y calcula la próxima revisión">Dar por revisada hoy</button></div>
          <div class="erp-campos-2">${inp('fin', 'Fin de la relación con el cliente', d.fin, 'type="date"')}<label class="erp-campo"><span>Se conserva hasta (5 años, art. 34)</span><input value="${esc(d.fin ? fdl(masAnios(d.fin, 5)) : '—')}" disabled></label></div>
          <p class="m-texto-suave">Nada se borra: cada cambio queda en su historial. Lo confidencial (operaciones inusuales y reportes a la IVE) no va aquí.</p></div>`;
    };
    const repintar = () => { const c = f.querySelector('.erp-hoja-cuerpo'), s = c ? c.scrollTop : 0; pintar(); if (c) c.scrollTop = s; };
    const guardarYa = async () => {
      leer();
      try { const r = await guardar(clave, d, base, { cli: cli ? String(cli) : null, nombre: d.ident.razon || nombre, nivel: nivel(d).nivel }); base = r.actualizado_en; return true; }
      catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta debida diligencia mientras la tenías abierta. Ciérrala y vuelve a abrirla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
    };
    cuerpo.addEventListener('change', e => {
      if (e.target.matches('[data-dd-f]')) { const nm = e.target.name; leer(); repintar(); const r = cuerpo.querySelector(`input[name="${nm}"]:checked`); if (r) r.focus({ preventScroll: true }); return; }
      const i = e.target.closest('[data-dd-i]'); if (!i) return;
      const k = i.dataset.ddI;
      if (/^listas\.(onu|pep)\.fecha$/.test(k)) { leer(); const l = d.listas[k.split('.')[1]]; l.por = A.iniciales(); repintar(); return; }
      if (k === 'tipo' || k === 'pep' || k === 'subir' || i.dataset.ddR !== undefined || /\.(hasta|nombre|res)$/.test(k)) { leer(); repintar(); }
    });
    cuerpo.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.ddMas) { leer(); d[b.dataset.ddMas].push({}); repintar(); return; }
      if (b.dataset.ddQuitar) { leer(); const [k, n] = b.dataset.ddQuitar.split('|'); d[k].splice(+n, 1); repintar(); return; }
      if (b.dataset.ddVer) { if (L() && L().verDoc) L().verDoc({ ruta: b.dataset.ddVer, fid: b.dataset.ddFid, nombre: b.dataset.ddVern }); return; }
      if (b.hasAttribute('data-dd-word')) { leer(); b.disabled = true; try { const c = cli ? A.cliDe(cli) : null, w = await wordDecl(d, { codigo: c ? A.codigoFirma(c) : '', ciudad: ctx.ciudad || '' }); A.bajarArchivo(w.blob, w.nombre); A.aviso('Word en Descargas: ' + w.nombre, 8000); } catch (x) { A.aviso('No se pudo armar el Word: ' + x.message, 8000); } b.disabled = false; return; }
      if (b.hasAttribute('data-dd-todosno')) { leer(); sinResp(d).forEach(([k]) => { d.fac[k] = 'no'; }); repintar(); const t = cuerpo.querySelector('[data-dd-todosno]'); if (t) t.focus({ preventScroll: true }); return; }
      if (b.dataset.ddHal) { leer(); const [k, id, v] = b.dataset.ddHal.split('|'), h = ((d.listas[k].lectura || {}).hal || []).find(x => x.id === id); if (!h) return; h.dec = h.dec === v ? '' : v; const p = propDe(k, d.listas[k]); if (p) d.listas[k].res = p; repintar(); const r = cuerpo.querySelector(`[data-dd-hal="${k}|${id}|${v}"]`); if (r) r.focus({ preventScroll: true }); return; }
      if (b.dataset.ddLista || b.hasAttribute('data-dd-onu')) {
        leer(); const k = b.dataset.ddLista || 'onu', cort = cortoDe(d.ident.razon || nombre), f0 = new Date(), m = MES3[f0.getMonth()] + String(f0.getFullYear()).slice(-2);
        const usarLista = async file => {
          const ext = extDe(file.name); if (!['pdf', 'xml', 'html', 'htm'].includes(ext)) { A.aviso('La lista se sube en PDF, XML o HTML.', 7000); return; }
          b.disabled = true; A.aviso('Leyendo ' + file.name + '…', 4000);
          let t; try { t = await textoDe(file); } catch (x) { b.disabled = false; A.aviso('No se pudo leer la lista: ' + (x.message || x), 9000); return; }
          leer(); const l = d.listas[k], r = buscarEn(t.txt, d);
          l.lectura = { archivo: file.name, en: new Date().toISOString(), por: A.iniciales(), letras: t.txt.replace(/\s+/g, '').length, bus: r.bus, hal: r.hal, mas: r.mas };
          l.fecha = hoy(); l.por = A.iniciales(); const p = propDe(k, l); if (p) l.res = p;
          let g = null;
          if (puedeSubir) { const base = `00.2.3 Lista ${k === 'onu' ? 'ONU' : 'PEP'} ${cort} ${m}`; let up = file; if (ext === 'html' || ext === 'htm') { try { up = await htmlComoPdf(t.crudo, base); } catch (x) { try { up = await htmlComoZip(file, base); } catch (y) { up = null; } } } g = up ? await subirA(cli, '00.2.3 PEP y listas', base, up) : null; if (g) l.doc = g; }
          repintar();
          if (await guardarYa()) A.aviso(`Lista leída: ${r.hal.length ? r.hal.length + (r.hal.length === 1 ? ' coincidencia por revisar' : ' coincidencias por revisar') : 'sin coincidencias'}${g ? ' · guardada en 00.2.3: ' + g.nombre : ''}`, 8000);
          repintar();
        };
        if (b.hasAttribute('data-dd-onu')) {
          b.disabled = true; A.aviso('Bajando la lista de la ONU…', 6000);
          let j; try { j = await pedir('lista-onu'); } catch (x) { b.disabled = false; const v = /Operación no válida/.test(x.message || '') ? 'este equipo tiene un M ONE viejo: ciérralo y ábrelo otra vez desde el Escritorio' : (x.message || String(x)); A.aviso('No se pudo bajar la lista de la ONU: ' + v + ' También puedes bajarla en scsanctions.un.org y subirla con el botón de al lado.', 14000); return; }
          if (!j || !j.xml) { b.disabled = false; A.aviso('La ONU no devolvió su lista: prueba otra vez en un rato.', 9000); return; }
          await usarLista(new File([j.xml], 'Lista consolidada ONU ' + (String(j.fecha || '').slice(0, 10) || hoy()) + '.xml', { type: 'application/xml' }));
        } else pedirLista(usarLista);
        return;
      }
      if (b.dataset.ddSubir) {
        leer(); const k = b.dataset.ddSubir, c = d.ident.razon || nombre, cort = cortoDe(c), f0 = new Date(), m = MES3[f0.getMonth()] + String(f0.getFullYear()).slice(-2);
        const pa = L() && L().pedirArchivo ? L().pedirArchivo : fn => { const i = document.createElement('input'); i.type = 'file'; i.addEventListener('change', () => { if (i.files[0]) fn(i.files[0]); }); i.click(); };
        pa(async file => {
          const r = k === 'decl' ? await subirA(cli, '00.2.2 Beneficiario final', `00.2.2 Declaracion jurada BF y PEP ${cort} ${m} Firmada`, file) : await subirA(cli, '00.2.3 PEP y listas', `00.2.3 Lista ${k === 'onu' ? 'ONU' : 'PEP'} ${cort} ${m}`, file);
          if (!r) return;
          if (k === 'decl') { d.decl.doc = r; d.decl.firmada = d.decl.firmada || hoy(); } else { const l = d.listas[k]; l.doc = r; l.fecha = l.fecha || hoy(); l.por = l.por || A.iniciales(); }
          if (await guardarYa()) { A.aviso('Guardado en ' + (k === 'decl' ? '00.2.2' : '00.2.3') + ': ' + r.nombre, 7000); repintar(); }
        });
        return;
      }
      if (b.hasAttribute('data-dd-revisada')) {
        leer(); const fa = faltan(d), hacer = async () => { d.revisada = hoy(); d.revisadaPor = A.iniciales(); if (await guardarYa()) { A.aviso('Debida diligencia revisada. Próxima revisión: ' + fdl(estado(d).prox)); repintar(); if (ctx.alCambiar) ctx.alCambiar(); } };
        if (fa.length) A.confirmar('¿Darla por revisada así?', 'Falta: ' + fa.join(', ') + '.', 'Darla por revisada', hacer); else hacer();
      }
    });
    f.querySelector('[data-dd-guardar]').addEventListener('click', async ev => { const b = ev.currentTarget; b.disabled = true; try { if (await guardarYa()) { A.aviso('Debida diligencia guardada'); f.remove(); if (ctx.alCambiar) ctx.alCambiar(); } } finally { if (f.isConnected) b.disabled = false; } });
    pintar();
    return f;
  }

  function avisos() {
    if (!E() || !window.MonterrosoAuditos.puede() || window.MonterrosoAuditos.externoYo()) return [];
    const out = [], vistos = new Set();
    (E()._Z.auds || []).filter(a => a.estado !== 'archivada' && !a.historica && !a.apoyo).forEach(a => {
      const k = String(a.cliente_id); if (vistos.has(k)) return; vistos.add(k);
      const d = deCli(k), e = estado(d), nom = a.entidad;
      if (!Z.leido) return;
      if (!d) { out.push({ id: 'aud:ddc:falta:' + k, t: `AuditOS: falta la debida diligencia · ${nom}`, s: 'Identificación, beneficiario final, PEP y declaración jurada', d: null, aud: a.id, nivel: 'pronto' }); return; }
      if (e.nv.nivel === 'Inaceptable') out.push({ id: 'aud:ddc:inac:' + k, t: `AuditOS: debida diligencia inaceptable · ${nom}`, s: e.nv.raz.map(r => r.t).join(' · '), d: null, aud: a.id, nivel: 'urgente' });
      else if (e.vencida || e.porVencer) out.push({ id: 'aud:ddc:rev:' + k + ':' + e.prox, t: `AuditOS: poner al día la debida diligencia · ${nom}`, s: e.vencida ? 'La revisión venció el ' + fdl(e.prox) : 'Toca revisarla el ' + fdl(e.prox), d: e.prox, aud: a.id, nivel: e.vencida ? 'urgente' : 'pronto' });
    });
    return out;
  }
  function htmlCorto(cli) { if (!Z.leido) return ''; const d = deCli(cli), e = estado(d); return !d ? 'debida diligencia por hacer' : 'debida diligencia: ' + e.txt.toLowerCase() + (e.vencida ? ', revisión vencida' : '') + (e.falta.length ? ', incompleta' : ''); }
  async function precargar() { try { await cargar(); } catch (x) { } }
  function iniciar(api) { A = api; }
  return { iniciar, cargar, precargar, abrir, avisos, htmlRes, htmlCorto, estado, nivel, faltan, deCli, filaDe, claveDe, pasar, wordDecl, _Z: Z };
})();
