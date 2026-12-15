(function (raiz, hacer) { const J = hacer(); if (typeof module === 'object' && module.exports) module.exports = J; else raiz.MonterrosoJunta = J; })(typeof window === 'undefined' ? globalThis : window, () => {
  const CLAVES = ['id', 'k', 'cod', 'n'], SELLO = new Set(['en', 'por', 'porN', 'quien', 'mod', 'act', 'email', 'nombre', 'f']), HORA = new Set(['en', 'mod', 'act']);
  const esO = v => !!v && typeof v === 'object' && !Array.isArray(v), copia = v => v === undefined ? undefined : JSON.parse(JSON.stringify(v));
  function canon(v) {
    if (v === undefined) return undefined;
    if (Array.isArray(v)) return '[' + v.map(x => canon(x) === undefined ? 'null' : canon(x)).join(',') + ']';
    if (esO(v)) return '{' + Object.keys(v).sort().filter(k => v[k] !== undefined).map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}';
    return JSON.stringify(v);
  }
  const igual = (a, b) => canon(a) === canon(b);
  const firma = o => esO(o) && Object.keys(o).length > 0 && Object.keys(o).every(k => SELLO.has(k)) && Object.keys(o).some(k => HORA.has(k) || k === 'f');
  const hora = o => String((o && (o.en || o.mod || o.act || o.f)) || '');
  const quienF = o => String((o && (o.email || o.por || o.quien || o.nombre)) || '');
  function claveDe(...L) {
    const T = L.filter(Boolean); if (!T.some(l => l.length)) return null;
    return CLAVES.find(k => T.every(l => l.every(x => esO(x) && (typeof x[k] === 'string' || typeof x[k] === 'number') && x[k] !== '') && new Set(l.map(x => String(x[k]))).size === l.length)) || null;
  }
  const rotulo = x => ['t', 'n', 'titulo', 'nombre', 'cod'].map(k => x[k]).find(v => typeof v === 'string' && v.trim()) || '';
  function mismos(m, s) {
    const ids = new Set(m.map(x => String(x.id))), unico = (L, t) => L.filter(x => rotulo(x) === t).length === 1;
    return s.map(x => { const t = rotulo(x); if (!t || ids.has(String(x.id)) || !unico(s, t) || !unico(m, t)) return x; const y = m.find(z => rotulo(z) === t); return s.some(z => String(z.id) === String(y.id)) ? x : Object.assign({}, x, { id: y.id }); });
  }
  function lista(b, m, s, r, cam, ch) {
    const k = claveDe(b, m, s);
    if (k) {
      if (!b.length && k === 'id') s = mismos(m, s);
      const id = x => String(x[k]), B = new Map(b.map(x => [id(x), x])), Mi = new Map(m.map((x, i) => [id(x), i])), Sm = new Map(s.map(x => [id(x), x])), pon = new Map();
      m.forEach((x, i) => {
        const y = id(x), bb = B.get(y), ss = Sm.get(y);
        if (ss !== undefined) { pon.set(y, une(bb, x, ss, r[i], cam.concat([{ k, v: x[k] }]), ch)); return; }
        if (bb === undefined) { pon.set(y, r[i]); return; }
        if (igual(x, bb)) return;
        ch.push({ camino: cam.concat([{ k, v: x[k] }]), queda: copia(x), otra: undefined }); pon.set(y, r[i]);
      });
      s.forEach(x => { const y = id(x); if (Mi.has(y)) return; const bb = B.get(y); if (bb === undefined) pon.set(y, copia(x)); else if (!igual(x, bb)) ch.push({ camino: cam.concat([{ k, v: x[k] }]), queda: undefined, otra: copia(x) }); });
      const oM = m.map(id), oS = s.map(id), oB = b.map(id), com = o => o.filter(y => B.has(y) && Mi.has(y) && Sm.has(y)).join('\u0001'), manda = com(oM) === com(oB) && com(oS) !== com(oB) ? oS : oM, resto = manda === oS ? oM : oS;
      const o = manda.filter(y => pon.has(y));
      resto.forEach((y, i) => { if (!pon.has(y) || o.includes(y)) return; let p = -1; for (let j = i - 1; j >= 0 && p < 0; j--) p = o.indexOf(resto[j]); o.splice(p + 1, 0, y); });
      return o.map(y => pon.get(y));
    }
    if (igual(m, b)) {
      const libre = m.map(canon), quedan = new Set(m.keys()), out = new Array(s.length), faltan = [];
      s.forEach((x, i) => { const c = canon(x); let j = quedan.has(i) && libre[i] === c ? i : -1; if (j < 0) for (const q of quedan) if (libre[q] === c) { j = q; break; } if (j < 0) faltan.push(i); else { quedan.delete(j); out[i] = r[j]; } });
      const oculto = i => !igual(m[i], r[i]);
      for (const i of faltan) {
        if (s.length === m.length && quedan.has(i)) { quedan.delete(i); out[i] = une(b[i], m[i], s[i], r[i], cam.concat([i]), ch); }
        else if ([...quedan].some(oculto)) { ch.push({ camino: cam, queda: copia(m), otra: copia(s), motivo: 'oculto' }); return r; }
        else out[i] = copia(s[i]);
      }
      return out;
    }
    const pre = (x, y) => y.length >= x.length && x.every((v, i) => igual(v, y[i]));
    if (pre(b, m) && pre(b, s)) { const ya = m.slice(b.length).map(canon); return r.concat(s.slice(b.length).filter(x => !ya.includes(canon(x))).map(copia)); }
    ch.push({ camino: cam, queda: copia(m), otra: copia(s) }); return r;
  }
  function une(b, m, s, r, cam, ch) {
    if (igual(s, b) || igual(s, m)) return r;
    if (b === undefined && m !== undefined && s !== undefined) { if (vacio(s)) return r; if (vacio(m) && igual(m, r)) return copia(s); }
    const solo = igual(m, b);
    if (solo && (s === undefined || igual(m, r))) return copia(s);
    if (esO(m) && esO(s) && esO(r)) {
      if (!solo && firma(m) && firma(s)) { if (quienF(m) === quienF(s)) return hora(s) > hora(m) ? copia(s) : r; ch.push({ camino: cam, queda: copia(m), otra: copia(s) }); return r; }
      const bb = esO(b) ? b : {}, o = Object.assign({}, r), tarde = hora(s) > hora(m);
      for (const k of new Set([...Object.keys(bb), ...Object.keys(m), ...Object.keys(s)])) {
        if (!(k in m) && k in r) continue;
        if (SELLO.has(k) && k !== 'f' && k !== 'nombre' && k !== 'email' && !solo && !igual(m[k], bb[k]) && !igual(s[k], bb[k]) && !igual(s[k], m[k]) && !(m[k] && typeof m[k] === 'object')) { if (tarde) o[k] = copia(s[k]); continue; }
        const v = une(bb[k], m[k], s[k], r[k], cam.concat([k]), ch); if (v === undefined) delete o[k]; else o[k] = v;
      }
      return o;
    }
    if (Array.isArray(m) && Array.isArray(s) && Array.isArray(r) && (Array.isArray(b) || b === undefined)) return lista(b || [], m, s, r, cam, ch);
    ch.push(Object.assign({ camino: cam, queda: copia(m), otra: copia(s) }, solo ? { motivo: 'oculto' } : {})); return r;
  }
  function tres(base, mio, suyo, crudo) { const choques = []; return { valor: une(base, mio, suyo, crudo === undefined ? mio : crudo, [], choques), choques }; }
  const paso = (v, p) => v == null ? undefined : esO(p) ? (Array.isArray(v) ? v.find(x => esO(x) && String(x[p.k]) === String(p.v)) : undefined) : v[p];
  const en = (v, cam) => (cam || []).reduce(paso, v);
  function pon(v, cam, val) {
    if (!cam.length) return copia(val);
    const [p, ...q] = cam, o = Array.isArray(v) ? v.slice() : Object.assign({}, v || {});
    if (esO(p)) { const L = Array.isArray(v) ? v.slice() : [], i = L.findIndex(x => esO(x) && String(x[p.k]) === String(p.v)), n = pon(i < 0 ? undefined : L[i], q, val); if (n === undefined) { if (i >= 0) L.splice(i, 1); } else if (i < 0) L.push(n); else L[i] = n; return L; }
    const n = pon(o[p], q, val); if (n === undefined) { if (Array.isArray(o)) o.splice(p, 1); else delete o[p]; } else o[p] = n; return o;
  }
  function encaja(d, n) {
    if (esO(d) && esO(n)) { Object.keys(d).forEach(k => { if (!(k in n)) delete d[k]; }); Object.keys(n).forEach(k => { d[k] = encaja(d[k], n[k]); }); return d; }
    if (Array.isArray(d) && Array.isArray(n)) { const k = claveDe(d, n), M = k && new Map(d.map(x => [String(x[k]), x])), L = n.map((x, i) => encaja(k ? M.get(String(x[k])) : d[i], x)); d.splice(0, d.length, ...L); return d; }
    return copia(n);
  }
  const TIT = ['titulo', 'nombre', 'nom', 't', 'desc', 'concepto', 'area', 'texto', 'ref', 'cod'], CAMPO = { titulo: 'Título', hallazgo: 'Condición', criterio: 'Criterio', implicacion: 'Implicación', riesgo: 'Riesgo', recom: 'Recomendación', responsable: 'Responsable', comentarios: 'Comentarios', prioridad: 'Prioridad', aprob: 'Aprobación', obs: 'Observaciones', concl: 'Conclusión', conclusion: 'Conclusión', resp: 'Respuesta', r: 'Respuesta', estado: 'Estado', fecha: 'Fecha', monto: 'Monto', firmas: 'Firmas', elaboro: 'Elaboró', reviso: 'Revisó', autorizo: 'Autorizó', archivos: 'Archivos', vals: 'Datos', tablas: 'Tabla', marcas: 'Marcas', notas: 'Notas', nota: 'Nota', base: 'Base', pct: 'Porcentaje', desc: 'Descripción', cont: 'Contenido', nombre: 'Nombre', items: 'Detalle', accion: 'Acción', analisis: 'Análisis', asist: 'Quiénes estuvieron', asunto: 'Asunto', cargo: 'Cargo', clases: 'Clases de transacciones', comp: 'Componente de COSO', compromiso: 'Fecha de la carta compromiso', concepto: 'Concepto', control: 'Control identificado', corte: 'Fecha de corte', des: 'Desviación', destinatario: 'Dirigido a', doc: 'Documento', enfasis: 'Párrafo de énfasis', estrategia: 'Estrategia general', evid: 'Evidencia', ev: 'Evidencia', fin: 'Fecha final', ini: 'Fecha inicial', fInforme: 'Fecha del informe', frec: 'Cada cuánto', fundamento: 'Fundamento de la decisión', imp: 'Impacto', prob: 'Probabilidad', justif: 'Por qué esta base', lecciones: 'Lecciones', litigios: 'Litigios y contingencias', lugar: 'Lugar', normat: 'Normatividad', objetivo: 'Objetivo', obsf: 'Comentarios y observaciones finales', origen: 'Origen de los fondos', partes: 'Partes relacionadas', participantes: 'Participantes', pol: 'Política sugerida', proc: 'Procedimiento', procedimiento: 'Procedimiento', pruebas: 'Pruebas principales', proximo: 'Para el próximo año', quien: 'Persona que lo ejecuta', razon: 'Razón del cambio', ref: 'Referencia del papel', repNombre: 'Representante legal', respuesta: 'Respuesta de auditoría', sup: 'Supervisó', prep: 'Preparó', rev: 'Revisó', apr: 'Aprobó', tema: 'Tema', tipo: 'Tipo', tol: 'Error tolerable', umb: 'Umbral', valor: 'Valor', vence: 'Vence', version: 'Versión', vigente: 'Cálculo vigente', tit: 'Título', dif: 'Diferencia', difs: 'Diferencias', saldo: 'Saldo', cuenta: 'Cuenta', debe: 'Debe', haber: 'Haber', ajustes: 'Ajustes', hora: 'Hora', texto: 'Texto', auto: 'Tomar de los estados financieros', utilidad: 'Utilidad', activos: 'Activos', ingresos: 'Ingresos', difConclusion: 'Conclusión de las diferencias', BA1: 'Planificación', BA2: 'Cierre', CMT: 'C-MT 03' }, CALLA = new Set(['fm', 'vals', 'vs', 'd']);
  const bonito = k => CAMPO[k] || (/^[A-Z0-9][A-Z0-9.\-]*$/.test(k) ? k : String(k).replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]/g, ' ').replace(/^./, c => c.toUpperCase()));
  function donde(v, cam) {
    const out = []; let x = v;
    (cam || []).forEach(p => { x = paso(x, p); if (esO(p) || typeof p === 'number') { const t = esO(x) && TIT.map(k => x[k]).find(y => typeof y === 'string' && y.trim()); out.push(t ? '«' + (t.length > 70 ? t.slice(0, 69).trim() + '…' : t) + '»' : typeof p === 'number' ? 'Renglón ' + (p + 1) : 'Renglón ' + p.v); } else if (!CALLA.has(p) || cam.length < 2) out.push(bonito(p)); });
    return out.join(' › ');
  }
  const vacio = v => v == null || v === '' || v === false || (Array.isArray(v) ? v.every(vacio) : esO(v) && Object.values(v).every(vacio));
  const vigente = (L, parte) => L.map(x => { const v = en(parte(x.parte), x.camino), q = v === undefined ? {} : { v: copia(v) }; return igual(q, x.queda || {}) ? x : Object.assign({}, x, { queda: q, queda_de: '' }); });
  return { vigente, canon, igual, tres, en, pon, encaja, donde, vacio, copia, bonito };
});
