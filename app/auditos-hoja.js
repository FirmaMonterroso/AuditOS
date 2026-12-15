window.MonterrosoAudHoja = (() => {
  let A = null;
  const Z = { ab: null, X: null, gs: null, drag: false, ed: null, sb: null, op: 'suma', xs: [], pick: false, q: '', pega: false };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const fmt = n => r2(n).toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const FIRMAS = [['elaboro', 'Elaboró'], ['reviso', 'Revisó'], ['autorizo', 'Autorizó']];
  const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = { mas: '<path d="M12 5v14M5 12h14"/>', hoja: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>', det: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>', copia: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>', calc: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8"/>', abajo: '<path d="M12 5v14M19 12l-7 7-7-7"/>', fx: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>' };

  const colN = s => { let n = 0; for (const ch of s) n = n * 26 + (ch.charCodeAt(0) - 64); return n; };
  const colL = n => { let s = ''; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
  const parseRef = r => { const m = /^\$?([A-Z]{1,3})\$?(\d+)$/.exec(r); return m ? { c: colN(m[1]), r: +m[2] } : null; };
  const dateSerial = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s); return m ? Math.round(Date.UTC(+m[1], +m[2] - 1, +m[3]) / 864e5) : null; };
  const serialDate = n => { const d = new Date(n * 864e5); return String(d.getUTCDate()).padStart(2, '0') + '/' + String(d.getUTCMonth() + 1).padStart(2, '0') + '/' + d.getUTCFullYear(); };
  const pn = s => { let t = String(s).replace(/[Q\s]/g, '').replace(/−/g, '-'); const neg = /^\(.*\)$/.test(t) || /^-/.test(t); t = t.replace(/[()\-]/g, '').replace(/,/g, ''); const v = parseFloat(t); return Number.isFinite(v) ? (neg ? -v : v) : 0; };
  const esNum = s => /^[\s(\-−]*Q?\s*[\d.,]+\)?\s*%?\s*$/.test(String(s)) && /\d/.test(String(s));
  function lit(raw) {
    if (typeof raw === 'number') return raw; const s = String(raw).trim(); if (s === '') return '';
    const d = dateSerial(s); if (d != null) return d;
    if (esNum(s)) { let v = pn(s.replace(/%/, '')); if (/%\s*$/.test(s)) v /= 100; return v; }
    return s;
  }
  function tokenize(src) {
    const t = [], s = String(src); let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === '"') { let j = i + 1, v = ''; while (j < s.length && s[j] !== '"') v += s[j++]; t.push({ k: 's', v }); i = j + 1; continue; }
      if (/[0-9.]/.test(ch)) { let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; t.push({ k: 'n', v: parseFloat(s.slice(i, j)) }); i = j; continue; }
      if (/[A-Za-zÁÉÍÓÚÑáéíóúñ_$]/.test(ch)) {
        let j = i; while (j < s.length && /[A-Za-zÁÉÍÓÚÑáéíóúñ_$0-9]/.test(s[j])) j++; const w = s.slice(i, j).toUpperCase();
        if (s[j] === '(') { t.push({ k: 'f', v: w }); i = j; continue; }
        if (parseRef(w)) { t.push({ k: 'r', v: w.replace(/\$/g, '') }); i = j; continue; }
        t.push({ k: 'w', v: w }); i = j; continue;
      }
      const two = s.slice(i, i + 2); if (two === '<=' || two === '>=' || two === '<>') { t.push({ k: 'o', v: two }); i += 2; continue; }
      if ('+-*/^%&=<>(),;:'.includes(ch)) { t.push({ k: 'o', v: ch }); i++; continue; }
      throw new Error('#CARÁCTER!');
    }
    return t;
  }
  const flat = a => a.reduce((x, y) => x.concat(Array.isArray(y) ? y : [y]), []);
  const nums = a => flat(a).filter(x => typeof x === 'number' && isFinite(x));
  const FN = {
    SUMA: a => nums(a).reduce((s, x) => s + x, 0),
    PROMEDIO: a => { const n = nums(a); if (!n.length) throw new Error('#DIV/0!'); return n.reduce((s, x) => s + x, 0) / n.length; },
    MIN: a => { const n = nums(a); return n.length ? Math.min(...n) : 0; }, MAX: a => { const n = nums(a); return n.length ? Math.max(...n) : 0; },
    CONTAR: a => nums(a).length, ABS: a => Math.abs(a[0]), ENTERO: a => Math.floor(a[0]),
    REDONDEAR: a => { const f = Math.pow(10, a[1] || 0); return Math.round((a[0] + Number.EPSILON) * f) / f; },
    RAIZ: a => { if (a[0] < 0) throw new Error('#NUM!'); return Math.sqrt(a[0]); }, POTENCIA: a => Math.pow(a[0], a[1]),
    SI: a => a[0] ? a[1] : (a.length > 2 ? a[2] : 0), Y: a => flat(a).every(Boolean), O: a => flat(a).some(Boolean), DIAS: a => a[0] - a[1]
  };
  Object.assign(FN, { SUM: FN.SUMA, AVERAGE: FN.PROMEDIO, AVG: FN.PROMEDIO, COUNT: FN.CONTAR, ROUND: FN.REDONDEAR, SQRT: FN.RAIZ, POWER: FN.POTENCIA, POW: FN.POTENCIA, POT: FN.POTENCIA, IF: FN.SI, AND: FN.Y, OR: FN.O, DAYS: FN.DIAS, INT: FN.ENTERO, SUMAR: FN.SUMA });
  function evalF(src, ctx) {
    const T = tokenize(src); let p = 0;
    const isO = v => T[p] && T[p].k === 'o' && T[p].v === v, isOp = a => T[p] && T[p].k === 'o' && a.includes(T[p].v);
    const n2 = x => { if (typeof x === 'number') return x; if (x === '' || x == null) return 0; if (typeof x === 'boolean') return x ? 1 : 0; if (typeof x === 'string' && /^-?\d+(\.\d+)?$/.test(x)) return +x; throw new Error('#VALOR!'); };
    const cmp = (a, b, o) => { const X = typeof a === 'string' && typeof b === 'string' ? a.toLowerCase() : a, Y = typeof a === 'string' && typeof b === 'string' ? b.toLowerCase() : b; switch (o) { case '=': return X == Y; case '<>': return X != Y; case '<': return X < Y; case '>': return X > Y; case '<=': return X <= Y; default: return X >= Y; } };
    function ex() { let a = cc(); while (isOp(['=', '<>', '<', '>', '<=', '>='])) { const o = T[p++].v; a = cmp(a, cc(), o); } return a; }
    function cc() { let a = ad(); while (isO('&')) { p++; a = String(a) + String(ad()); } return a; }
    function ad() { let a = ml(); while (isOp(['+', '-'])) { const o = T[p++].v, b = ml(); a = o === '+' ? n2(a) + n2(b) : n2(a) - n2(b); } return a; }
    function ml() { let a = pw(); while (isOp(['*', '/'])) { const o = T[p++].v, b = pw(); if (o === '*') a = n2(a) * n2(b); else { if (n2(b) === 0) throw new Error('#DIV/0!'); a = n2(a) / n2(b); } } return a; }
    function pw() { let a = un(); if (isO('^')) { p++; a = Math.pow(n2(a), n2(pw())); } return a; }
    function un() { if (isO('-')) { p++; return -n2(un()); } if (isO('+')) { p++; return un(); } return pc(); }
    function pc() { let a = pr(); while (isO('%')) { p++; a = n2(a) / 100; } return a; }
    function pr() {
      const t = T[p++]; if (!t) throw new Error('#SINTAXIS!');
      if (t.k === 'n' || t.k === 's') return t.v;
      if (t.k === 'r') { if (isO(':')) { p++; const u = T[p++]; if (!u || u.k !== 'r') throw new Error('#REF!'); return ctx.range(t.v, u.v); } return ctx.cell(t.v); }
      if (t.k === 'w') { if (t.v === 'PI') return Math.PI; if (t.v === 'VERDADERO' || t.v === 'TRUE') return true; if (t.v === 'FALSO' || t.v === 'FALSE') return false; throw new Error('#NOMBRE?'); }
      if (t.k === 'f') { if (!FN[t.v]) throw new Error('#NOMBRE?'); p++; const args = []; if (!isO(')')) { do { args.push(ex()); if (isOp([',', ';'])) { p++; continue; } break; } while (true); } if (!isO(')')) throw new Error('#SINTAXIS!'); p++; return FN[t.v](args); }
      if (t.k === 'o' && t.v === '(') { const v = ex(); if (!isO(')')) throw new Error('#SINTAXIS!'); p++; return v; }
      throw new Error('#SINTAXIS!');
    }
    const r = ex(); if (p < T.length) throw new Error('#SINTAXIS!'); return r;
  }
  function sheetEval(c) {
    const cache = {}, stack = new Set();
    const ctx = { cell: ref => { const v = val(ref); if (v && v.err) throw new Error(v.err); return v; }, range: (a, b) => { const P = parseRef(a), R = parseRef(b), o = []; for (let r = Math.min(P.r, R.r); r <= Math.max(P.r, R.r); r++) for (let k = Math.min(P.c, R.c); k <= Math.max(P.c, R.c); k++) { const v = val(colL(k) + r); if (v && v.err) throw new Error(v.err); if (v !== '') o.push(v); } return o; } };
    function val(ref) {
      if (ref in cache) return cache[ref]; if (stack.has(ref)) return { err: '#CICLO!' }; const raw = c.cells[ref]; let v;
      if (raw == null || raw === '') v = ''; else if (typeof raw === 'string' && raw[0] === '=') { stack.add(ref); try { v = evalF(raw.slice(1), ctx); } catch (e) { v = { err: e.message || '#ERROR!' }; } stack.delete(ref); } else v = lit(raw);
      cache[ref] = v; return v;
    }
    return val;
  }
  function showVal(v, f) {
    if (v && v.err) return v.err; if (v === '' || v == null) return ''; if (typeof v === 'boolean') return v ? 'VERDADERO' : 'FALSO';
    if (typeof v === 'number') { if (!isFinite(v)) return '#NUM!'; if (f === 'd') return serialDate(v); if (f === 'i') return Number.isInteger(r2(v)) ? r2(v).toLocaleString('es-GT') : fmt(v); if (f === 'p') return r2(v) + '%'; if (f === 'g') return String(r2(v)); return fmt(v); }
    return String(v);
  }

  const HOJAS = {
    analitica: { n: 'Procedimiento analítico', kit: 'DC · DD · DDD', d: 'Año actual contra año anterior, variación, porcentaje y diferencia contra tu expectativa.', rows: 10, cols: [['Concepto', 't', 220], ['Año actual', 'n', 120], ['Año anterior', 'n', 120], ['Variación', 'n', 110, 'B{r}-C{r}', 1], ['Variación %', 'p', 90, 'SI(C{r}=0;0;D{r}/(C{r}+(C{r}=0))*100)'], ['Expectativa del auditor', 'n', 130], ['Diferencia contra expectativa', 'n', 130, 'B{r}-F{r}', 1]], sum: 'BCF' },
    rollforward: { n: 'Roll forward de ingresos', kit: 'DC', d: 'Saldo inicial + facturación − recaudos ± otros documentos contra el saldo contable.', rows: 6, cols: [['Período', 't', 150], ['Saldo inicial', 'n', 120], ['Facturación', 'n', 120], ['Recaudos', 'n', 120], ['Otros documentos', 'n', 120], ['Saldo final calculado', 'n', 130, 'B{r}+C{r}-D{r}+E{r}'], ['Saldo según contabilidad', 'n', 130], ['Diferencia', 'n', 110, 'F{r}-G{r}']], sum: 'CDEH' },
    margen: { n: 'Análisis de margen bruto', kit: 'DC', d: 'Ventas, costo y margen por producto, año actual contra anterior.', rows: 10, cols: [['Producto', 't', 200], ['Unidades act.', 'i', 90], ['Ventas act.', 'n', 120], ['Costo de ventas act.', 'n', 120], ['Margen bruto act.', 'n', 120, 'C{r}-D{r}'], ['Margen % act.', 'p', 90, 'SI(C{r}=0;0;E{r}/(C{r}+(C{r}=0))*100)'], ['Unidades ant.', 'i', 90], ['Ventas ant.', 'n', 120], ['Costo ant.', 'n', 120], ['Margen % ant.', 'p', 90, 'SI(H{r}=0;0;(H{r}-I{r})/(H{r}+(H{r}=0))*100)'], ['Variación del margen (pp)', 'g', 120, 'F{r}-J{r}']], sum: 'BCDEGHI' },
    consecutivos: { n: 'Consecutivos de documentos', kit: 'DC', d: 'Series de facturación: esperados, registrados, faltantes y anulados.', rows: 6, cols: [['Serie', 't', 140], ['Desde', 'i', 90], ['Hasta', 'i', 90], ['Esperados', 'i', 90, 'C{r}-B{r}+1', 1], ['Registrados', 'i', 100], ['Faltantes', 'i', 90, 'D{r}-E{r}', 1], ['Anulados con soporte', 'i', 130], ['Sin explicar', 'i', 100, 'F{r}-G{r}', 1]], sum: 'EG' },
    cartera: { n: 'Antigüedad de cartera y provisión', kit: 'DCC', d: 'Saldo por antigüedad, porcentaje de provisión según la política y diferencia contra lo registrado.', rows: 6, pre: ['0 a 30 días', '31 a 60 días', '61 a 90 días', '91 a 180 días', '181 a 360 días', 'Más de 360 días'], cols: [['Antigüedad', 't', 180], ['Saldo', 'n', 130], ['% de provisión (política)', 'p', 140], ['Provisión calculada', 'n', 130, 'B{r}*C{r}/100'], ['Provisión registrada', 'n', 130], ['Diferencia', 'n', 110, 'D{r}-E{r}']], sum: 'BDEF' },
    vnr: { n: 'Valor neto de realización (VNR)', kit: 'DD', d: 'Costo contra precio de venta menos costos de terminación y venta; deterioro requerido.', rows: 10, cols: [['Artículo', 't', 220], ['Cantidad', 'i', 90], ['Costo unitario', 'n', 110], ['Costo total', 'n', 120, 'B{r}*C{r}'], ['Precio de venta unit.', 'n', 120], ['Costos de terminación y venta unit.', 'n', 150], ['VNR unitario', 'n', 110, 'E{r}-F{r}'], ['VNR total', 'n', 120, 'B{r}*G{r}'], ['Menor valor', 'n', 120, 'MIN(D{r};H{r})'], ['Deterioro requerido', 'n', 130, 'D{r}-I{r}']], sum: 'DHIJ' },
    conteo: { n: 'Conteo físico de inventarios', kit: 'DD', d: 'Cantidad según kárdex contra cantidad contada y su efecto en valor.', rows: 12, cols: [['Código', 't', 100], ['Descripción', 't', 220], ['Unidad', 't', 80], ['Cantidad kárdex', 'i', 110], ['Cantidad contada', 'i', 110], ['Diferencia cantidad', 'i', 110, 'E{r}-D{r}'], ['Costo unitario', 'n', 110], ['Diferencia en valor', 'n', 120, 'F{r}*G{r}']], sum: 'H' },
    depre: { n: 'Cálculo de depreciación', kit: 'DE', d: 'Depreciación del año recalculada en línea recta contra la registrada. Cambia la fórmula si el método es otro.', rows: 8, cols: [['Código', 't', 90], ['Cuenta', 't', 200], ['Saldo inicial', 'n', 120], ['Altas del año', 'n', 120], ['Meses depreciados de las altas', 'i', 130], ['Vida útil (meses)', 'i', 100], ['Depreciación calculada', 'n', 130, 'SI(F{r}=0;0;C{r}/(F{r}+(F{r}=0))*12+D{r}/(F{r}+(F{r}=0))*E{r})'], ['Depreciación registrada', 'n', 130], ['Diferencia', 'n', 110, 'G{r}-H{r}']], sum: 'CDGHI' },
    soporte: { n: 'Muestra contra soporte (altas, bajas, licencias)', kit: 'DE · DF · DG', d: 'Cada partida de la muestra contra su documento soporte.', rows: 10, cols: [['Documento', 't', 100], ['Cuenta', 't', 80], ['Concepto', 't', 200], ['Valor contable', 'n', 120], ['Valor según soporte', 'n', 130], ['Diferencia', 'n', 110, 'D{r}-E{r}'], ['Documento soporte', 't', 140], ['Fecha', 'd', 100], ['Tercero', 't', 160], ['Verificado', 't', 80]], sum: 'DEF' },
    intereses: { n: 'Cálculo de intereses por pagar', kit: 'DJ', d: 'Interés del período según saldo, tasa y días contra el interés registrado.', rows: 6, params: [['Base de días del año (según contrato)', 360]], cols: [['Obligación', 't', 200], ['Saldo capital', 'n', 130], ['Tasa anual %', 'p', 100], ['Días del período', 'i', 100], ['Interés calculado', 'n', 130, 'B{r}*C{r}/100*D{r}/$B$1'], ['Interés registrado', 'n', 130], ['Diferencia', 'n', 110, 'E{r}-F{r}']], sum: 'BEFG' },
    seguros: { n: 'Seguros pagados por anticipado', kit: 'DG', d: 'Prima devengada al cierre por días de vigencia contra el saldo contable.', rows: 6, params: [['Fecha de cierre', '@fin']], cols: [['Póliza', 't', 180], ['Aseguradora', 't', 140], ['Inicio de vigencia', 'd', 110], ['Fin de vigencia', 'd', 110], ['Prima total', 'n', 120], ['Días de vigencia', 'i', 90, 'D{r}-C{r}'], ['Días transcurridos al cierre', 'i', 110, 'MAX(0;MIN(F{r};$B$1-C{r}))'], ['Gasto devengado', 'n', 120, 'SI(F{r}=0;0;E{r}*G{r}/(F{r}+(F{r}=0)))'], ['Saldo por devengar', 'n', 120, 'E{r}-H{r}'], ['Saldo según contabilidad', 'n', 130], ['Diferencia', 'n', 110, 'I{r}-J{r}']], sum: 'EHIJK' },
    mpp: { n: 'Método de participación patrimonial', kit: 'DB', d: 'Participación en el patrimonio de la participada contra el saldo contable de la inversión.', rows: 5, cols: [['Entidad participada', 't', 200], ['% de participación', 'p', 110], ['Patrimonio inicial', 'n', 130], ['Resultado del período', 'n', 130], ['Dividendos y otros', 'n', 120], ['Patrimonio final', 'n', 130, 'C{r}+D{r}-E{r}'], ['Participación patrimonial', 'n', 140, 'F{r}*B{r}/100'], ['Saldo según contabilidad', 'n', 130], ['Diferencia', 'n', 110, 'G{r}-H{r}']], sum: 'CDEFGHI' },
    pasivos: { n: 'Pasivos no registrados', kit: 'DL', d: 'Documentos posteriores al cierre que corresponden al período y no están registrados. Escribe Sí o No.', rows: 10, cols: [['Documento', 't', 110], ['Fecha', 'd', 100], ['Proveedor', 't', 180], ['Concepto', 't', 200], ['Monto', 'n', 120], ['¿Corresponde al período auditado?', 't', 150], ['¿Registrado al cierre?', 't', 130], ['Pasivo no registrado', 'n', 130, 'SI(Y(F{r}="Sí";G{r}="No");E{r};0)']], sum: 'EH' },
    patrimonio: { n: 'Movimiento del patrimonio', kit: 'DS', d: 'Saldo inicial más aumentos menos disminuciones contra el saldo contable.', rows: 6, pre: ['Capital social', 'Reservas', 'Resultados acumulados', 'Resultado del ejercicio'], cols: [['Concepto', 't', 220], ['Saldo inicial', 'n', 120], ['Aumentos', 'n', 120], ['Disminuciones', 'n', 120], ['Saldo final calculado', 'n', 130, 'B{r}+C{r}-D{r}'], ['Saldo según contabilidad', 'n', 130], ['Diferencia', 'n', 110, 'E{r}-F{r}']], sum: 'BCDEFG' },
    nomina: { n: 'Conciliación de nómina', kit: 'DN', d: 'Planillas contra contabilidad por concepto.', rows: 6, pre: ['Sueldos y salarios', 'Horas extras', 'Bonificaciones', 'Aportes del patrono', 'Prestaciones laborales'], cols: [['Concepto', 't', 220], ['Según planillas', 'n', 130], ['Según contabilidad', 'n', 130], ['Diferencia', 'n', 110, 'B{r}-C{r}'], ['Diferencia %', 'p', 100, 'SI(B{r}=0;0;D{r}/(B{r}+(B{r}=0))*100)']], sum: 'BCD' },
    impuesto: { n: 'Conciliación del impuesto sobre la renta', kit: 'DM', d: 'De la utilidad contable a la base imponible y al impuesto. La tasa la defines tú según la ley vigente.', fixed: [['Utilidad contable antes de impuestos', 'n', ''], ['(+) Gastos no deducibles', 'n', ''], ['(−) Ingresos no gravados o exentos', 'n', ''], ['Base imponible', 'n', '=B2+B3-B4'], ['Tasa del impuesto (%)', 'p', ''], ['Impuesto calculado', 'n', '=B5*B6/100'], ['Impuesto registrado', 'n', ''], ['Diferencia', 'n', '=B7-B8']], cols: [['Concepto', 't', 300], ['Monto', 'n', 140]], res: 'B9' },
    conversion: { n: 'Conversión a moneda local', kit: 'DJ · DA', d: 'Saldos en moneda extranjera convertidos con la tasa de cambio al cierre.', rows: 6, cols: [['Partida', 't', 200], ['Moneda', 't', 80], ['Saldo en moneda extranjera', 'n', 140], ['Tasa de cambio al cierre', 'g', 130], ['Saldo en moneda local', 'n', 130, 'C{r}*D{r}'], ['Saldo según contabilidad', 'n', 130], ['Diferencia', 'n', 110, 'E{r}-F{r}']], sum: 'EFG' },
    integridad: { n: 'Pruebas de integridad (documentos contra registro)', kit: 'DD · DC', d: 'Documentos tomados fuera del registro contable y verificados contra él. Escribe Sí o No.', rows: 10, cols: [['Documento', 't', 110], ['Fecha', 'd', 100], ['Tercero', 't', 170], ['Cantidad', 'i', 90], ['Valor unitario', 'n', 110], ['Valor total', 'n', 120, 'D{r}*E{r}'], ['¿Registrado?', 't', 90], ['No registrado', 'n', 120, 'SI(G{r}="No";F{r};0)']], sum: 'FH' },
    blanco: { n: 'Hoja en blanco', kit: '', d: 'Cuadrícula libre con fórmulas.', rows: 20, cols: [['A', 't', 140], ['B', 'n', 120], ['C', 'n', 120], ['D', 'n', 120], ['E', 'n', 120], ['F', 'n', 120], ['G', 'n', 120], ['H', 'n', 120]], blank: true }
  };
  const RES_RE = /^(diferencia(?! %)|pasivo no registrado|no registrado|deterioro requerido|sin explicar)/i;

  function mk(k, fin) {
    const T = HOJAS[k], cells = {}, fmtc = {}, wid = {}, cf = {}; let r = 1; const lab = [], hdr = [], tot = [];
    (T.params || []).forEach(([l, v]) => { cells['A' + r] = l; cells['B' + r] = v === '@fin' ? fin : String(v); lab.push(r); cf['B' + r] = v === '@fin' ? 'd' : 'i'; r++; });
    if (T.params) r++;
    const h = r; hdr.push(h); T.cols.forEach((c, j) => { const L = colL(j + 1); cells[L + h] = c[0]; fmtc[L] = c[1]; wid[L] = c[2] || 110; }); r++;
    let res = T.res || '';
    if (T.fixed) T.fixed.forEach(([l, f, raw]) => { cells['A' + r] = l; if (raw) cells['B' + r] = raw; cf['B' + r] = f; r++; });
    else {
      const first = r; for (let i = 0; i < T.rows; i++, r++) T.cols.forEach((c, j) => { const L = colL(j + 1); if (j === 0 && T.pre && T.pre[i]) cells[L + r] = T.pre[i]; else if (c[3]) cells[L + r] = '=' + c[3].replace(/\{r\}/g, r); });
      const last = r - 1;
      if (!T.blank && T.sum) { cells['A' + r] = 'Totales'; T.cols.forEach((c, j) => { const L = colL(j + 1); if (T.sum.includes(L) || c[4]) cells[L + r] = `=SUMA(${L}${first}:${L}${last})`; }); tot.push(r);
        if (!res) { const j = T.cols.findIndex(c => RES_RE.test(c[0])); if (j >= 0 && cells[colL(j + 1) + r]) res = colL(j + 1) + r; }
        r++; }
    }
    return { cells, nc: T.cols.length, nr: r - 1, fmt: fmtc, cf, wid, hdr, tot, lab, res, hoja: k };
  }
  const shiftRefs = (f, at, k) => f.replace(/(\$?)([A-Z]{1,3})(\$?)(\d+)/g, (m, a, L, b, n) => +n >= at ? a + L + b + (+n + k) : m);
  function addRows(c, k) {
    const t = c.tot.length ? c.tot[0] : c.nr + 1, src = t - 1, out = {};
    for (const [ref, raw] of Object.entries(c.cells)) { const m = /^([A-Z]+)(\d+)$/.exec(ref), r = +m[2]; let v = raw; if (typeof v === 'string' && v[0] === '=') v = shiftRefs(v, t, k); out[m[1] + (r >= t ? r + k : r)] = v; }
    for (let i = 0; i < k; i++) { const nr = t + i; for (let j = 1; j <= c.nc; j++) { const L = colL(j), s = c.cells[L + src]; if (typeof s === 'string' && s[0] === '=' && !c.hdr.includes(src) && !c.tot.includes(src)) out[L + nr] = s.replace(/(\$?)([A-Z]{1,3})(\$?)(\d+)/g, (m, a, LL, b, n) => (a === '' && b === '' && +n === src) ? LL + nr : m); } }
    if (c.tot.length) { const tr = t + k; for (const ref of Object.keys(out)) { const m = /^([A-Z]+)(\d+)$/.exec(ref); if (+m[2] === tr && typeof out[ref] === 'string' && out[ref][0] === '=') out[ref] = out[ref].replace(new RegExp('([A-Z]+\\d+):([A-Z]+)' + (t - 1), 'g'), (x, a, LL) => a + ':' + LL + (t - 1 + k)); } }
    c.cells = out; c.nr += k; c.tot = c.tot.map(x => x + k);
    const cf = {}; for (const [ref, f] of Object.entries(c.cf || {})) { const m = /^([A-Z]+)(\d+)$/.exec(ref); cf[m[1] + (+m[2] >= t ? +m[2] + k : +m[2])] = f; } c.cf = cf;
    if (c.res) { const m = /^([A-Z]+)(\d+)$/.exec(c.res); if (m && +m[2] >= t) c.res = m[1] + (+m[2] + k); }
  }
  function addCol(c) { const L = colL(c.nc + 1); c.nc++; c.cells[L + (c.hdr[0] || 1)] = 'Nueva'; c.fmt[L] = 'n'; c.wid[L] = 120; }

  const ase = S => { S.ana = S.ana || {}; return S.ana; };
  const anaDe = (S, cod) => ase(S)[cod] || null;
  const subsDe = (S, cod) => { const a = anaDe(S, cod); return (a && a.subs) || []; };
  const firmaDe = (c, k) => { const f = c && c.firmas && c.firmas[k]; if (!f) return null; if (f.nombre) return f; return { nombre: 'Firmado en AuditOS', en: f.f || '' }; };
  const cerrada = c => !!firmaDe(c, 'autorizo');
  const totDet = s => r2((s.filas || []).reduce((t, f) => t + (Number(f.m) || 0), 0));
  function resultado(s) {
    if (s.tipo === 'detalle') { if (s.libros === '' || s.libros == null) return null; return r2(pn(s.libros) - totDet(s)); }
    if (!s.res) return null; const v = sheetEval(s)(String(s.res).toUpperCase()); return typeof v === 'number' && isFinite(v) ? r2(v) : null;
  }
  const refDe = (y, s) => `${y.letra || ''}-${y.cod}/${s.n}`;
  function chipRes(v) { if (v == null) return '<span class="aud-ci-niv">Sin resultado</span>'; return Math.abs(v) < 0.005 ? '<span class="aud-ci-niv n-alto">Cuadra</span>' : `<span class="aud-ci-niv n-bajo">Diferencia ${esc(Q(v))}</span>`; }
  function difSubs(S, cod) { return r2(subsDe(S, cod).reduce((t, s) => { const v = resultado(s); return t + (v == null ? 0 : Math.abs(v)); }, 0)); }
  const abierta = X => !!(Z.ab && X && X.y && Z.ab.cod === X.y.cod && subsDe(X.S, X.y.cod).some(s => s.id === Z.ab.id));
  const yoEmail = () => String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();

  function htmlSubs(X) {
    const S = X.S, y = X.y, an = anaDe(S, y.cod), L = subsDe(S, y.cod), dis = !X.ed || cerrada(an), dif = difSubs(S, y.cod);
    const opts = Object.entries(HOJAS).map(([k, T]) => ({ k: 'h:' + k, t: T.n, d: T.d, kit: T.kit, i: I.hoja }));
    opts.unshift({ k: 'detalle', t: 'Subanalítica de detalle', d: 'Fecha, documento, concepto y monto contra el saldo según libros; acepta pegar desde Excel.', kit: '', i: I.det });
    const q = Z.q.trim().toLowerCase(), vis = opts.filter(o => !q || (o.t + ' ' + o.d + ' ' + o.kit).toLowerCase().includes(q));
    const filas = L.map(s => { const v = resultado(s); const fz = FIRMAS.filter(([f]) => firmaDe(s, f)).length; return `<div class="aud-hj-sr"><span class="aud-hj-ref">${esc(refDe(y, s))}</span><div class="aud-hj-st"><b>${esc(s.titulo)}</b><small>${s.tipo === 'detalle' ? 'Subanalítica de detalle' : 'Hoja de cálculo'} · ${fz ? `${fz} de 3 firmas` : 'Sin firmar'}${cerrada(s) ? ' · Autorizada' : ''}</small></div>${chipRes(v)}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-hj-abrir="${esc(s.id)}" title="Abre ${esc(s.titulo)}">Abrir</button></div>`; }).join('');
    return `<section class="aud-card aud-hj-subs" data-hj-subs><div class="aud-hj-cab"><div><h3>Subanalíticas y hojas</h3><small class="m-texto-suave">${L.length ? `${L.length} ${L.length === 1 ? 'papel' : 'papeles'}${dif ? ` · diferencias por ${esc(Q(dif))}` : ' · sin diferencias'}` : 'Detalle de una línea o una hoja con fórmulas para esta cuenta.'}</small></div>${dis ? '' : `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-hj-nueva aria-expanded="${Z.pick}" title="Agrega una subanalítica de detalle o una hoja de cálculo a esta cuenta">${ic(I.mas)}Agregar</button>`}</div>
      ${Z.pick && !dis ? `<div class="aud-hj-pick"><label class="erp-buscar-local"><span class="sr-only">Buscar plantilla</span><input type="search" data-hj-q placeholder="VNR, depreciación, intereses…" value="${esc(Z.q)}"></label><div class="aud-hj-ops">${vis.map(o => `<button type="button" class="aud-hj-op" data-hj-crear="${esc(o.k)}" title="Crea «${esc(o.t)}» en esta cuenta">${ic(o.i)}<span><b>${esc(o.t)}</b><small>${esc(o.d)}</small>${o.kit ? `<i>${esc(o.kit)}</i>` : ''}</span></button>`).join('') || '<p class="m-texto-suave">No hay plantillas con esa palabra.</p>'}</div></div>` : ''}
      ${filas ? `<div class="aud-hj-sl">${filas}</div>` : ''}</section>`;
  }
  function enlazarSubs(cn, X) {
    const sec = cn.querySelector('[data-hj-subs]'); if (!sec) return;
    const repinta = () => { const n = document.createElement('div'); n.innerHTML = htmlSubs(X); const nueva = n.firstElementChild; sec.replaceWith(nueva); enlazarSubs(cn, X); return nueva; };
    sec.addEventListener('input', e => { if (e.target.dataset.hjQ === undefined) return; Z.q = e.target.value; const pos = e.target.selectionStart; const nueva = repinta(); const i = nueva.querySelector('[data-hj-q]'); if (i) { i.focus({ preventScroll: true }); i.setSelectionRange(pos, pos); } });
    sec.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; const ds = b.dataset;
      if ('hjNueva' in ds) { Z.pick = !Z.pick; Z.q = ''; repinta(); return; }
      if (ds.hjAbrir) { Z.ab = { cod: X.y.cod, id: ds.hjAbrir }; Z.gs = null; X.redibujar(); return; }
      if (ds.hjCrear) {
        const S = X.S, y = X.y, M = ase(S); if (!M[y.cod]) M[y.cod] = { firmas: {}, obs: '', conclusion: '', lineas: [] };
        const an = M[y.cod]; an.subs = an.subs || []; const n = an.subs.reduce((m, s) => Math.max(m, s.n || 0), 0) + 1, k = ds.hjCrear;
        const base = { id: 'sb' + Date.now().toString(36), n, firmas: {}, obs: '', conclusion: '', en: A.hoyISO(), por: A.iniciales() };
        let s;
        if (k === 'detalle') s = Object.assign(base, { tipo: 'detalle', titulo: 'Detalle · ' + y.nom, libros: '', filas: Array.from({ length: 5 }, () => ({ f: '', doc: '', c: '', m: '' })) });
        else { const h = k.slice(2), T = HOJAS[h]; s = Object.assign(base, { tipo: 'hoja', titulo: T.n + ' · ' + y.nom }, mk(h, `${X.a.anio}-12-31`)); }
        an.subs.push(s); Z.pick = false; Z.q = '';
        if (await X.guardar()) { A.aviso(`${s.titulo}: creada como ${refDe(y, s)}.`); Z.ab = { cod: y.cod, id: s.id }; Z.gs = null; X.redibujar(); }
      }
    });
  }

  const subAb = X => subsDe(X.S, X.y.cod).find(s => s.id === Z.ab.id);
  const bloqueada = X => { const s = subAb(X); return !X.ed || cerrada(s) || cerrada(anaDe(X.S, X.y.cod)); };
  function dibujar(cn, X) {
    Z.X = X; const S = X.S, y = X.y, s = subAb(X), lk = bloqueada(X), dis = lk ? 'disabled' : '', v = resultado(s), yo = yoEmail();
    const firmas = FIRMAS.map(([f, tt]) => { const z = firmaDe(s, f); return `<div class="aud-mt-fi"><span class="aud-eti">${tt}</span>${z ? `<b>${esc(z.nombre)}</b><small>${esc(fdl(String(z.en).slice(0, 10)))}</small>${X.ed && z.email === yo && (f === 'autorizo' || !cerrada(s)) ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-hj-quitarf="${f}">Quitar mi firma</button>` : ''}` : X.ed && !cerrada(s) && !cerrada(anaDe(S, y.cod)) ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-hj-firmar="${f}" title="Firma como ${tt.toLowerCase()}">Firmar</button>` : '<small>Sin firmar</small>'}</div>`; }).join('');
    const cuerpo = s.tipo === 'detalle' ? htmlDetalle(s, dis) : htmlHoja(s, lk);
    cn.innerHTML = A.encabezado('AuditOS', (s.tipo === 'detalle' ? 'Subanalítica ' : 'Hoja ') + refDe(y, s)) + `<div class="aud-app aud-hj">
      <section class="aud-card"><div class="aud-cn-cab"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-hj-volver title="Regresa a la analítica de ${esc(y.cod)}">‹ Analítica ${esc(y.cod)}</button><span data-hj-chip>${chipRes(v)}</span></div>
        <label class="erp-campo aud-hj-tit"><span>${s.tipo === 'detalle' ? 'Subanalítica de detalle' : 'Hoja de cálculo'} · ${esc(refDe(y, s))}</span><input data-hj-c="titulo" value="${esc(s.titulo)}" ${dis}></label></section>
      ${cuerpo}
      <section class="aud-card"><div class="aud-cn-meta"><label class="erp-campo aud-cn-ancho"><span>Observaciones</span><textarea rows="3" data-hj-c="obs" ${dis}>${esc(s.obs || '')}</textarea></label><label class="erp-campo aud-cn-ancho"><span>Conclusión</span><textarea rows="3" data-hj-c="conclusion" ${dis} placeholder="¿Qué muestra este papel? ¿La diferencia se explicó?">${esc(s.conclusion || '')}</textarea></label></div></section>
      <section class="aud-card"><h3>Firmas</h3><div class="aud-mt-fs">${firmas}</div><div class="aud-acc">${cerrada(s) && window.MonterrosoAuditos.jefe() ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-hj-reabrir title="Quita la firma de autorización para poder cambiarla">Reabrir</button>' : ''}${lk ? '' : `<button type="button" class="m-btn m-btn-secundario m-btn-sm aud-hj-quitar" data-hj-borrar title="Quita este papel de la cuenta">Quitar ${s.tipo === 'detalle' ? 'esta subanalítica' : 'esta hoja'}</button>`}</div></section></div>`;
    enlazar(cn, X);
  }
  function htmlDetalle(s, dis) {
    const t = totDet(s);
    const filas = (s.filas || []).map((f, i) => `<div class="aud-hj-dr"><label class="erp-campo"><span class="sr-only">Fecha</span><input type="date" data-hj-f="${i}" data-k="f" value="${esc(f.f || '')}" ${dis}></label><label class="erp-campo"><span class="sr-only">Documento</span><input data-hj-f="${i}" data-k="doc" value="${esc(f.doc || '')}" placeholder="Documento" ${dis}></label><label class="erp-campo"><span class="sr-only">Concepto</span><input data-hj-f="${i}" data-k="c" value="${esc(f.c || '')}" placeholder="Concepto" ${dis}></label><label class="erp-campo"><span class="sr-only">Monto</span><input class="n" inputmode="decimal" data-hj-f="${i}" data-k="m" value="${f.m === '' || f.m == null ? '' : esc(fmt(f.m))}" placeholder="0.00" data-calc-v="${f.m === '' || f.m == null ? '' : r2(f.m)}" ${dis}></label></div>`).join('');
    return `<section class="aud-card"><div class="aud-kpis aud-hj-k"><label class="erp-campo aud-card aud-kpi"><span class="aud-eti">Saldo según libros</span><input class="n" inputmode="decimal" data-hj-c="libros" value="${s.libros === '' || s.libros == null ? '' : esc(fmt(pn(s.libros)))}" placeholder="0.00" ${dis}></label><div class="aud-card aud-kpi"><span class="aud-eti">Total del detalle</span><b data-hj-tot data-calc-v="${t}">${Q(t)}</b><small>${(s.filas || []).filter(f => f.m !== '' && f.m != null).length} con monto</small></div><div class="aud-card aud-kpi"><span class="aud-eti">Diferencia</span><b data-hj-dif>${resultado(s) == null ? '—' : Q(resultado(s))}</b><small>Libros menos el detalle</small></div></div></section>
      <section class="aud-card"><h3>Detalle</h3><div class="aud-hj-dh" aria-hidden="true"><span>Fecha</span><span>Documento</span><span>Concepto</span><span class="n">Monto</span></div><div class="aud-hj-ds">${filas}</div>${dis ? '' : `<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-hj-dmas title="Agrega cinco filas vacías al final">${ic(I.mas)}5 filas</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-hj-dpega title="Pega filas copiadas de Excel: fecha, documento, concepto y monto">Pegar desde Excel</button></div><div data-hj-pega ${Z.pega ? '' : 'hidden'}><label class="erp-campo"><span>Pega aquí (fecha, documento, concepto y monto, una fila por línea)</span><textarea rows="5" data-hj-ptxt placeholder="31/12/2025&#9;FAC-001&#9;Cliente uno&#9;1,250.00"></textarea></label><div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-hj-pleer title="Agrega las filas pegadas al detalle">Agregar lo pegado</button></div></div>`}</section>`;
  }
  function htmlGrid(s, lk) {
    const val = sheetEval(s), cols = Array.from({ length: s.nc }, (_, i) => colL(i + 1));
    const head = `<tr><th class="aud-hj-esq" aria-hidden="true"></th>${cols.map((L, j) => `<th class="aud-hj-cn" data-hj-col="${j + 1}" style="min-width:${s.wid[L] || 110}px" title="Marca toda la columna ${L}">${L}</th>`).join('')}</tr>`;
    const rows = []; for (let r = 1; r <= s.nr; r++) {
      const ish = s.hdr.includes(r), ist = s.tot.includes(r), isl = s.lab.includes(r);
      rows.push(`<tr class="${ish ? 'gh' : ''}${ist ? ' gt' : ''}"><th class="aud-hj-rn" data-hj-row="${r}" title="Marca toda la fila ${r}">${r}</th>${cols.map((L, j) => { const ref = L + r, raw = s.cells[ref], v = val(ref), f = s.cf[ref] || s.fmt[L] || 'n', disp = ish || (isl && j === 0) ? (raw || '') : showVal(v, f), isn = typeof v === 'number' && !ish, isf = typeof raw === 'string' && raw[0] === '=';
        return `<td class="${isn ? 'gn' : ''}${isf ? ' gf' : ''}${v && v.err ? ' ge' : ''}${ref === String(s.res || '').toUpperCase() ? ' gr' : ''}" data-r="${r}" data-c="${j + 1}"${isn ? ` data-calc-v="${r2(v)}"` : ''}>${esc(disp)}</td>`; }).join('')}</tr>`);
    }
    return `<table class="aud-hj-t"><thead>${head}</thead><tbody>${rows.join('')}</tbody></table>`;
  }
  function htmlHoja(s, lk) {
    return `<section class="aud-card aud-hj-hc">${lk ? '' : `<div class="aud-hj-bar"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-hj-filas title="Agrega cinco filas antes de los totales; las fórmulas siguen">${ic(I.mas)}5 filas</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-hj-colm title="Agrega una columna al final">${ic(I.mas)}Columna</button><label class="erp-campo aud-hj-res"><span>Celda del resultado</span><input data-hj-c="res" value="${esc(s.res || '')}" placeholder="Ej. J20" maxlength="6" title="La celda con la diferencia que sube a la analítica"></label></div>`}
      <div class="aud-hj-fx"><span class="aud-hj-fr" data-hj-fr>${Z.gs ? colL(Z.gs.a[1]) + Z.gs.a[0] : ''}</span><i class="aud-hj-fxi" aria-hidden="true">fx</i><label class="erp-campo"><span class="sr-only">Contenido de la celda</span><input data-hj-fb placeholder="${lk ? 'Solo ver' : 'Escribe un valor o una fórmula que empiece con ='}" ${lk ? 'readonly' : ''}></label></div>
      <div class="aud-hj-g" tabindex="0" data-hj-g aria-label="Hoja de cálculo" data-lk="${lk ? 1 : 0}">${htmlGrid(s, lk)}</div>
      <p class="m-texto-suave aud-hj-ayuda">Clic y arrastra para marcar; ⇧ con flechas amplía; Ctrl o ⌘ con clic suma celdas sueltas. Doble clic, F2 o escribir edita; Enter baja y Tab pasa a la derecha. Las fórmulas empiezan con = (SUMA, PROMEDIO, MIN, MAX, SI, REDONDEAR…). ⌘C y ⌘V copian y pegan con Excel.</p></section>`;
  }

  const rect = () => { const g = Z.gs; if (!g) return null; return { r1: Math.min(g.a[0], g.b[0]), r2: Math.max(g.a[0], g.b[0]), c1: Math.min(g.a[1], g.b[1]), c2: Math.max(g.a[1], g.b[1]) }; };
  const rects = () => Z.gs ? (Z.gs.prev || []).concat([rect()]) : [];
  function aplicarSel(root, foco) {
    const g = Z.gs, s = subAb(Z.X); root.querySelectorAll('td.sel, td.act').forEach(t => t.classList.remove('sel', 'act'));
    const fr = root.querySelector('[data-hj-fr]'), fb = root.querySelector('[data-hj-fb]');
    if (!g || !s) { if (fr) fr.textContent = ''; if (fb) fb.value = ''; sigma(null); return; }
    const RS = rects(), dentro = (r, k) => RS.some(R => r >= R.r1 && r <= R.r2 && k >= R.c1 && k <= R.c2);
    root.querySelectorAll('.aud-hj-t td').forEach(td => { const r = +td.dataset.r, k = +td.dataset.c; if (dentro(r, k)) { td.classList.add('sel'); if (r === g.a[0] && k === g.a[1]) td.classList.add('act'); } });
    const ref = colL(g.a[1]) + g.a[0], raw = s.cells[ref];
    if (fr) fr.textContent = ref; if (fb && document.activeElement !== fb) fb.value = raw == null ? '' : String(raw);
    const act = root.querySelector('td.act'); if (act && foco) act.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    const val = sheetEval(s), items = [], vistos = new Set();
    RS.forEach(R => { for (let r = R.r1; r <= R.r2; r++) for (let k = R.c1; k <= R.c2; k++) { const rf = colL(k) + r; if (vistos.has(rf) || s.hdr.includes(r)) continue; vistos.add(rf); const v = val(rf); if (typeof v === 'number' && isFinite(v)) items.push({ v, ref: rf }); } });
    const rango = RS.map(R => R.r1 === R.r2 && R.c1 === R.c2 ? colL(R.c1) + R.r1 : `${colL(R.c1)}${R.r1}:${colL(R.c2)}${R.r2}`).join(';');
    sigma(items.length > 1 ? { items, rango, hoja: true } : null);
  }
  function editar(root, inicial, conservar) {
    if (!Z.gs || root.querySelector('[data-hj-g]').dataset.lk === '1') return; const s = subAb(Z.X), td = root.querySelector('td.act'); if (!td) return;
    cerrarEd(root, false); const ref = colL(Z.gs.a[1]) + Z.gs.a[0], g = root.querySelector('[data-hj-g]');
    const inp = document.createElement('input'); inp.className = 'aud-hj-in'; inp.setAttribute('aria-label', 'Editar ' + ref);
    inp.value = conservar ? (s.cells[ref] == null ? '' : String(s.cells[ref])) : (inicial || '');
    const tr = td.getBoundingClientRect(), gr = g.getBoundingClientRect();
    Object.assign(inp.style, { left: (tr.left - gr.left + g.scrollLeft) + 'px', top: (tr.top - gr.top + g.scrollTop) + 'px', width: Math.max(tr.width, 120) + 'px', height: tr.height + 'px' });
    g.appendChild(inp); Z.ed = { ref, inp }; inp.focus({ preventScroll: true }); const n = inp.value.length; inp.setSelectionRange(n, n);
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); cerrarEd(root, true); mover(root, e.shiftKey ? -1 : 1, 0, false); g.focus({ preventScroll: true }); }
      else if (e.key === 'Tab') { e.preventDefault(); cerrarEd(root, true); mover(root, 0, e.shiftKey ? -1 : 1, false); g.focus({ preventScroll: true }); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cerrarEd(root, false); g.focus({ preventScroll: true }); }
    });
    inp.addEventListener('blur', () => { if (Z.ed && Z.ed.inp === inp) cerrarEd(root, true); });
  }
  function cerrarEd(root, guardar) { const e = Z.ed; if (!e) return; Z.ed = null; if (guardar) poner(root, e.ref, e.inp.value); e.inp.remove(); }
  function poner(root, ref, raw, sinPintar) {
    const s = subAb(Z.X); if (!s || bloqueada(Z.X)) return; const t = String(raw == null ? '' : raw); const antes = s.cells[ref] == null ? '' : String(s.cells[ref]);
    if (t === antes) return; if (t === '') delete s.cells[ref]; else s.cells[ref] = t;
    const p = parseRef(ref); if (p) { if (p.r > s.nr) s.nr = p.r; if (p.c > s.nc) { for (let k = s.nc + 1; k <= p.c; k++) { s.fmt[colL(k)] = s.fmt[colL(k)] || 'n'; s.wid[colL(k)] = s.wid[colL(k)] || 120; } s.nc = p.c; } }
    if (!sinPintar) repintarGrid(root); Z.X.despues();
  }
  function repintarGrid(root) {
    const s = subAb(Z.X), g = root.querySelector('[data-hj-g]'); if (!g || !s) return; const sl = g.scrollLeft, st = g.scrollTop;
    g.innerHTML = htmlGrid(s, bloqueada(Z.X)); g.scrollLeft = sl; g.scrollTop = st;
    const ch = root.querySelector('[data-hj-chip]'); if (ch) ch.innerHTML = chipRes(resultado(s));
    aplicarSel(root, false);
  }
  function mover(root, dr, dc, ampliar) {
    const s = subAb(Z.X); if (!Z.gs) Z.gs = { a: [1, 1], b: [1, 1], prev: [] };
    const g = Z.gs, base = ampliar ? g.b : g.a, r = Math.min(Math.max(1, base[0] + dr), s.nr), c = Math.min(Math.max(1, base[1] + dc), s.nc);
    if (ampliar) g.b = [r, c]; else { g.a = [r, c]; g.b = [r, c]; g.prev = []; }
    aplicarSel(root, true);
  }
  function tsv(s) {
    const R = rect(); if (!R) return ''; const val = sheetEval(s), out = [];
    for (let r = R.r1; r <= R.r2; r++) { const fila = []; for (let k = R.c1; k <= R.c2; k++) { const v = val(colL(k) + r); fila.push(v && v.err ? v.err : typeof v === 'number' ? String(r2(v)) : v == null ? '' : String(v)); } out.push(fila.join('\t')); }
    return out.join('\n');
  }
  function pegar(root, txt) {
    const s = subAb(Z.X); if (!Z.gs || !s || bloqueada(Z.X)) return; const F = String(txt).replace(/\r/g, '').replace(/\n$/, '').split('\n').map(l => l.split('\t'));
    const [r0, c0] = Z.gs.a; F.forEach((fila, i) => fila.forEach((v, j) => poner(root, colL(c0 + j) + (r0 + i), v.trim(), true)));
    Z.gs.b = [r0 + F.length - 1, c0 + Math.max(...F.map(f => f.length)) - 1]; repintarGrid(root); A.aviso(`Pegado: ${F.length} ${F.length === 1 ? 'fila' : 'filas'}.`);
  }

  function enlazar(cn, X) {
    const root = cn.querySelector('.aud-hj'), s = () => subAb(X);
    const chip = () => { const c = root.querySelector('[data-hj-chip]'); if (c) c.innerHTML = chipRes(resultado(s())); };
    root.addEventListener('input', e => {
      const t = e.target, d = t.dataset, v = s(); if (!v) return;
      if (d.hjC) { if (d.hjC === 'res') v.res = t.value.trim().toUpperCase(); else v[d.hjC] = t.value; if (d.hjC === 'libros' || d.hjC === 'res') { chip(); actDet(); if (d.hjC === 'res') repintarGrid(root); } X.despues(); return; }
      if (d.hjF !== undefined) { const f = v.filas[+d.hjF]; f[d.k] = d.k === 'm' ? (t.value.trim() === '' ? '' : r2(pn(t.value))) : t.value; if (d.k === 'm') { t.dataset.calcV = f.m === '' ? '' : f.m; actDet(); chip(); } X.despues(); }
    });
    const actDet = () => { const v = s(); if (v.tipo !== 'detalle') return; const tt = root.querySelector('[data-hj-tot]'), df = root.querySelector('[data-hj-dif]'); if (tt) { tt.textContent = Q(totDet(v)); tt.dataset.calcV = totDet(v); const sm = tt.nextElementSibling; if (sm) sm.textContent = `${(v.filas || []).filter(f => f.m !== '' && f.m != null).length} con monto`; } if (df) { const r = resultado(v); df.textContent = r == null ? '—' : Q(r); } };
    root.addEventListener('change', e => { const t = e.target; if (t.dataset.hjF !== undefined && t.dataset.k === 'm' && t.value.trim() !== '') t.value = fmt(pn(t.value)); if (t.dataset.hjC === 'libros' && t.value.trim() !== '') t.value = fmt(pn(t.value)); });
    root.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; const ds = b.dataset, v = s();
      if ('hjVolver' in ds) { Z.ab = null; Z.gs = null; sigma(null); X.redibujar(); return; }
      if ('hjFilas' in ds) { addRows(v, 5); repintarGrid(root); X.despues(); return; }
      if ('hjColm' in ds) { addCol(v); repintarGrid(root); X.despues(); return; }
      if ('hjDmas' in ds) { for (let i = 0; i < 5; i++) v.filas.push({ f: '', doc: '', c: '', m: '' }); if (await X.guardar()) X.redibujar(); return; }
      if ('hjDpega' in ds) { Z.pega = !Z.pega; const p = root.querySelector('[data-hj-pega]'); p.hidden = !Z.pega; if (Z.pega) p.querySelector('textarea').focus({ preventScroll: true }); return; }
      if ('hjPleer' in ds) { const txt = root.querySelector('[data-hj-ptxt]').value, L = txt.split(/\r?\n/).map(l => l.split('\t').map(x => x.trim())).filter(r => r.some(Boolean)).map(r => { const fm = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(r[0] || ''); const iso = fm ? `${fm[3]}-${fm[2].padStart(2, '0')}-${fm[1].padStart(2, '0')}` : (/^\d{4}-\d{2}-\d{2}$/.test(r[0] || '') ? r[0] : ''); const resto = iso ? r.slice(1) : r; const m = resto.length && esNum(resto[resto.length - 1]) ? r2(pn(resto[resto.length - 1])) : ''; const tx = m === '' ? resto : resto.slice(0, -1); return { f: iso, doc: tx.length > 1 ? tx[0] : '', c: tx.length > 1 ? tx.slice(1).join(' ') : (tx[0] || ''), m }; });
        if (!L.length) { A.aviso('No salió ninguna fila: pega desde Excel con una fila por línea.'); return; }
        v.filas = v.filas.filter(f => f.f || f.doc || f.c || (f.m !== '' && f.m != null)).concat(L); Z.pega = false; if (await X.guardar()) { A.aviso(`Agregadas ${L.length} ${L.length === 1 ? 'fila' : 'filas'}.`); X.redibujar(); } return; }
      if (ds.hjFirmar) { const f = ds.hjFirmar, go = async () => { v.firmas = v.firmas || {}; v.firmas[f] = { nombre: (A.S.yo && A.S.yo.usuario) || A.iniciales(), email: yoEmail(), en: new Date().toISOString() }; if (await X.guardar()) { A.aviso(f === 'autorizo' ? 'Autorizada: queda cerrada.' : 'Firmado.'); X.redibujar(); } };
        if (f === 'autorizo') { const r = resultado(v); A.confirmar('¿Autorizar este papel?', `Queda cerrado hasta que Administración lo reabra.${r != null && Math.abs(r) >= 0.005 ? ' Tiene una diferencia de ' + esc(Q(r)) + '.' : ''}`, 'Autorizar', go); } else go(); return; }
      if (ds.hjQuitarf) { delete v.firmas[ds.hjQuitarf]; if (await X.guardar()) X.redibujar(); return; }
      if ('hjReabrir' in ds) { A.confirmar('¿Reabrir este papel?', 'Se quita la firma de autorización. Queda en el historial.', 'Reabrir', async () => { delete v.firmas.autorizo; if (await X.guardar()) X.redibujar(); }); return; }
      if ('hjBorrar' in ds) { A.confirmar(`¿Quitar «${esc(v.titulo)}»?`, 'Se quita de la cuenta con todo lo escrito. Queda en el historial de la auditoría.', 'Quitar', async () => { const an = anaDe(X.S, X.y.cod); an.subs = an.subs.filter(x => x.id !== v.id); Z.ab = null; Z.gs = null; sigma(null); if (await X.guardar()) { A.aviso('Papel quitado.'); X.redibujar(); } }); }
    });
    const g = root.querySelector('[data-hj-g]'); if (!g) return;
    const celda = el => { const td = el && el.closest && el.closest('.aud-hj-t td'); return td ? [+td.dataset.r, +td.dataset.c] : null; };
    g.addEventListener('mousedown', e => {
      if (e.target.closest('.aud-hj-in')) return; const th = e.target.closest('th'); const v = s();
      if (th && th.dataset.hjCol) { e.preventDefault(); const c = +th.dataset.hjCol; Z.gs = { a: [1, c], b: [v.nr, c], prev: [] }; aplicarSel(root); g.focus({ preventScroll: true }); return; }
      if (th && th.dataset.hjRow) { e.preventDefault(); const r = +th.dataset.hjRow; Z.gs = { a: [r, 1], b: [r, v.nc], prev: [] }; aplicarSel(root); g.focus({ preventScroll: true }); return; }
      const p = celda(e.target); if (!p) return; e.preventDefault(); cerrarEd(root, true);
      if ((e.ctrlKey || e.metaKey) && Z.gs) { Z.gs.prev = rects(); Z.gs.a = p; Z.gs.b = p; }
      else if (e.shiftKey && Z.gs) Z.gs.b = p; else Z.gs = { a: p, b: p, prev: [] };
      Z.drag = true; aplicarSel(root); g.focus({ preventScroll: true });
    });
    g.addEventListener('mouseover', e => { if (!Z.drag || !Z.gs) return; const p = celda(e.target); if (p && (p[0] !== Z.gs.b[0] || p[1] !== Z.gs.b[1])) { Z.gs.b = p; aplicarSel(root); } });
    document.addEventListener('mouseup', () => { Z.drag = false; });
    g.addEventListener('dblclick', e => { if (celda(e.target)) editar(root, '', true); });
    g.addEventListener('keydown', e => {
      if (e.target !== g) return; const k = e.key;
      const M = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
      if (M[k]) { e.preventDefault(); mover(root, M[k][0], M[k][1], e.shiftKey); return; }
      if (k === 'Enter') { e.preventDefault(); mover(root, e.shiftKey ? -1 : 1, 0, false); return; }
      if (k === 'Tab') { e.preventDefault(); mover(root, 0, e.shiftKey ? -1 : 1, false); return; }
      if (k === 'F2') { e.preventDefault(); editar(root, '', true); return; }
      if (k === 'Escape') { if (Z.sb) { e.preventDefault(); e.stopPropagation(); Z.gs = Z.gs ? { a: Z.gs.a, b: Z.gs.a, prev: [] } : null; aplicarSel(root); } return; }
      if ((k === 'Delete' || k === 'Backspace') && Z.gs && g.dataset.lk !== '1') { e.preventDefault(); const v = s(); rects().forEach(R => { for (let r = R.r1; r <= R.r2; r++) for (let c = R.c1; c <= R.c2; c++) if (!v.hdr.includes(r)) delete v.cells[colL(c) + r]; }); repintarGrid(root); X.despues(); return; }
      if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && Z.gs) { e.preventDefault(); editar(root, k, false); }
    });
    g.addEventListener('copy', e => { if (e.target !== g && !g.contains(e.target)) return; if (Z.ed) return; const t = tsv(s()); if (!t) return; e.preventDefault(); e.clipboardData.setData('text/plain', t); A.aviso('Copiado: pégalo en Excel o en otra hoja.', 2500); });
    g.addEventListener('paste', e => { if (Z.ed) return; e.preventDefault(); pegar(root, e.clipboardData.getData('text/plain')); });
    const fb = root.querySelector('[data-hj-fb]');
    if (fb) {
      fb.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (Z.gs) poner(root, colL(Z.gs.a[1]) + Z.gs.a[0], fb.value); mover(root, 1, 0, false); g.focus({ preventScroll: true }); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); aplicarSel(root); g.focus({ preventScroll: true }); } });
      fb.addEventListener('change', () => { if (Z.gs && !fb.readOnly) poner(root, colL(Z.gs.a[1]) + Z.gs.a[0], fb.value); });
    }
    if (Z.gs) aplicarSel(root, false);
  }

  function valDe(el) { const d = el.dataset && el.dataset.calcV; if (d !== undefined && d !== '') { const v = Number(d); return Number.isFinite(v) ? v : null; } const ok = t => t && t.length <= 30 && esNum(t.replace(/^Q\s*/, '')); let t = (el.textContent || '').trim(); if (!ok(t)) { t = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim(); if (!ok(t)) return null; } return pn(t); }
  function alClicSuelto(e) {
    if (!(e.ctrlKey || e.metaKey) || e.button !== 0) return; const app = e.target.closest && e.target.closest('.aud-app'); if (!app) return;
    if (e.target.closest('.aud-hj-g, a, button, input, select, textarea, label, summary')) return;
    let el = e.target.closest('[data-calc-v], td, b, .n, span'); if (!el || !app.contains(el)) return; const v = valDe(el); if (v == null) return;
    e.preventDefault(); e.stopPropagation(); const i = Z.xs.findIndex(x => x.el === el);
    if (i >= 0) { el.classList.remove('aud-xsel'); Z.xs.splice(i, 1); } else { el.classList.add('aud-xsel'); Z.xs.push({ el, v }); }
    sigma(Z.xs.length ? { items: Z.xs.map(x => ({ v: x.v })), rango: '', hoja: false } : null);
  }
  function limpiarSueltos() { Z.xs.forEach(x => x.el.classList.remove('aud-xsel')); Z.xs = []; }
  const vals = it => { const v = it.map(x => x.v), s = v.reduce((a, b) => a + b, 0); return { suma: s, promedio: s / v.length, resta: v[0] - v.slice(1).reduce((a, b) => a + b, 0), conteo: v.length, min: Math.min(...v), max: Math.max(...v) }; };
  const tn = v => { v = r2(v); return v < 0 ? '(' + v + ')' : String(v); };
  function fx(info, op) {
    const it = info.items, n = it.length;
    if (info.hoja) { const rg = info.rango; if (rg.includes(';') || !rg.includes(':')) { const refs = it.map(x => x.ref); return op === 'resta' ? '=' + refs.join('-') : op === 'conteo' ? `=CONTAR(${refs.join(';')})` : `=${({ suma: 'SUMA', promedio: 'PROMEDIO', min: 'MIN', max: 'MAX' })[op]}(${refs.join(';')})`; }
      if (op === 'suma') return `=SUMA(${rg})`; if (op === 'promedio') return `=PROMEDIO(${rg})`; if (op === 'resta') return n <= 8 ? '=' + it.map(x => x.ref).join('-') : `=${it[0].ref}-(SUMA(${rg})-${it[0].ref})`; if (op === 'conteo') return `=CONTAR(${rg})`; if (op === 'min') return `=MIN(${rg})`; return `=MAX(${rg})`; }
    const ch = it.map(x => tn(x.v)); if (op === 'resta') return '=' + ch.join('-'); if (op === 'promedio') return `=(${ch.join('+')})/${n}`; return '=' + ch.join('+');
  }
  async function copiar(t) { try { await navigator.clipboard.writeText(t); } catch (e) { const a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (x) { } a.remove(); } }
  function barra() { let b = document.getElementById('audSigma'); if (b) return b; b = document.createElement('div'); b.id = 'audSigma'; b.className = 'aud-sigma'; b.hidden = true; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Suma de lo marcado'); document.body.appendChild(b); b.addEventListener('mousedown', e => { if (e.target.closest('button')) e.preventDefault(); }); b.addEventListener('click', e => { const x = e.target.closest('[data-sg]'); if (x) accion(x.dataset.sg, x.dataset.v); }); return b; }
  function sigma(info) {
    Z.sb = info; const b = barra(); if (!info) { b.hidden = true; if (!Z.xs.length) return; return; }
    const v = vals(info.items), op = Z.op, nom = { suma: 'Suma', promedio: 'Promedio', resta: 'Resta', conteo: 'Conteo', min: 'Mínimo', max: 'Máximo' };
    const chip = k => `<button type="button" class="aud-sg-c${op === k ? ' on' : ''}" data-sg="op" data-v="${k}" aria-pressed="${op === k}" title="Usar ${nom[k].toLowerCase()} al copiar o llevar a la calculadora">${nom[k]} <b>${k === 'conteo' ? v.conteo : esc(fmt(v[k]))}</b></button>`;
    const calc = window.MonterrosoCalc && typeof window.MonterrosoCalc.tomar === 'function';
    b.innerHTML = `<div class="aud-sg-m"><span class="aud-sg-l">Σ ${esc(nom[op])}</span><b>${op === 'conteo' ? v.conteo : esc(Q(v[op]))}</b><small>${info.items.length} ${info.items.length === 1 ? 'número' : 'números'}${info.rango ? ' · ' + esc(info.rango) : ''}</small></div>
      <div class="aud-sg-ops">${['suma', 'promedio', 'resta', 'conteo', 'min', 'max'].map(chip).join('')}</div>
      <div class="aud-sg-a"><button type="button" class="aud-sg-b" data-sg="val" title="Copia el resultado para pegarlo donde quieras">${ic(I.copia)}Copiar resultado</button><button type="button" class="aud-sg-b" data-sg="fx" title="Copia la fórmula que da este resultado"><i class="aud-hj-fxi" aria-hidden="true">fx</i>Copiar fórmula</button>${info.hoja ? `<button type="button" class="aud-sg-b" data-sg="put" title="Escribe la fórmula en la celda de abajo (columna) o de la derecha (fila)">${ic(I.abajo)}Poner en la celda siguiente</button>` : ''}${calc ? `<button type="button" class="aud-sg-b" data-sg="calc" title="Lleva el resultado a la calculadora del ERP">${ic(I.calc)}Llevar a la calculadora</button>` : ''}<button type="button" class="aud-sg-b aud-sg-x" data-sg="x" title="Quita la marca (Esc)" aria-label="Quitar la marca">${ic(I.x)}</button></div>`;
    ubicar(b);
    b.hidden = false;
  }
  function ubicar(b) {
    const cn = document.getElementById('contenido'), r = cn ? cn.getBoundingClientRect() : null;
    if (r && r.width > 0 && innerWidth > 640) { b.style.left = Math.max(8, r.left + 16) + 'px'; b.style.right = Math.max(8, innerWidth - r.right + 16) + 'px'; } else { b.style.left = ''; b.style.right = ''; }
  }
  function accion(a, k) {
    const info = Z.sb; if (!info) return; const v = vals(info.items), op = Z.op, nom = { suma: 'suma', promedio: 'promedio', resta: 'resta', conteo: 'conteo', min: 'mínimo', max: 'máximo' };
    if (a === 'op') { Z.op = k; sigma(info); return; }
    if (a === 'x') { limpiarSueltos(); if (Z.gs) { Z.gs = { a: Z.gs.a, b: Z.gs.a, prev: [] }; const r = document.querySelector('.aud-hj'); if (r) aplicarSel(r); } sigma(null); return; }
    if (a === 'val') { copiar(String(op === 'conteo' ? v.conteo : r2(v[op]))); A.aviso(`Copiado el ${nom[op]}: ${op === 'conteo' ? v.conteo : Q(v[op])}.`, 2500); return; }
    if (a === 'fx') { const f = fx(info, op); copiar(f); A.aviso('Fórmula copiada: ' + f, 3000); return; }
    if (a === 'calc') { try { window.MonterrosoCalc.tomar(op === 'conteo' ? v.conteo : r2(v[op]), `${nom[op]} de ${v.conteo}`); } catch (e) { A.aviso('No se pudo llevar a la calculadora.'); } return; }
    if (a === 'put' && info.hoja) {
      const root = document.querySelector('.aud-hj'), s = Z.X && subAb(Z.X); if (!root || !s) return; if (bloqueada(Z.X)) { A.aviso('Este papel está cerrado: no se puede escribir.'); return; }
      if (rects().length > 1) { A.aviso('Para poner el resultado en una celda, marca un solo bloque seguido.'); return; }
      const R = rect(); let tr, tc; if (R.c1 === R.c2) { tr = R.r2 + 1; tc = R.c1; } else if (R.r1 === R.r2) { tr = R.r1; tc = R.c2 + 1; } else { A.aviso('Para poner el resultado, marca una sola columna o una sola fila.'); return; }
      const dest = colL(tc) + tr; if (s.cells[dest] != null && s.cells[dest] !== '') { A.confirmar(`¿Reemplazar ${dest}?`, `La celda ya tiene «${esc(String(s.cells[dest]))}».`, 'Reemplazar', () => { poner(root, dest, fx(info, op)); A.aviso(`${dest}: ${fx(info, op)}`); }); return; }
      poner(root, dest, fx(info, op)); A.aviso(`${dest}: ${fx(info, op)}`);
    }
  }

  function htmlPapelSubs(S, y) {
    return subsDe(S, y.cod).map(s => {
      const v = resultado(s), pie = `<p>Resultado: ${v == null ? 'sin resultado' : Math.abs(v) < 0.005 ? 'cuadra' : 'diferencia ' + esc(Q(v))}${s.conclusion ? ' · ' + esc(s.conclusion) : ''}</p>`;
      if (s.tipo === 'detalle') return `<h2>${esc(refDe(y, s))} · ${esc(s.titulo)}</h2><p>Saldo según libros ${s.libros === '' ? '—' : esc(Q(pn(s.libros)))} · Total del detalle ${esc(Q(totDet(s)))}</p><table><thead><tr><th style="width:60px">Fecha</th><th style="width:70px">Documento</th><th>Concepto</th><th class="n" style="width:86px">Monto</th></tr></thead><tbody>${s.filas.filter(f => f.f || f.doc || f.c || (f.m !== '' && f.m != null)).map(f => `<tr><td>${esc(fdl(f.f))}</td><td>${esc(f.doc || '')}</td><td>${esc(f.c || '')}</td><td class="n">${f.m === '' ? '' : esc(Q(f.m))}</td></tr>`).join('')}</tbody></table>${pie}`;
      const val = sheetEval(s), cols = Array.from({ length: s.nc }, (_, i) => colL(i + 1)), filas = [];
      for (let r = 1; r <= s.nr; r++) { const ish = s.hdr.includes(r), isl = s.lab.includes(r); const celdas = cols.map((L, j) => { const ref = L + r, raw = s.cells[ref], vv = val(ref), f = s.cf[ref] || s.fmt[L] || 'n', d = ish || (isl && j === 0) ? (raw || '') : showVal(vv, f); return ish ? `<th>${esc(d)}</th>` : `<td${typeof vv === 'number' ? ' class="n"' : ''}>${esc(d)}</td>`; }); const conDato = ish || isl || s.tot.includes(r) || cols.some(L => { const x = s.cells[L + r]; return x != null && String(x).trim() !== '' && !String(x).startsWith('='); }); if (conDato && celdas.some(c => !/^<t[dh][^>]*><\/t[dh]>$/.test(c))) filas.push(`<tr${s.tot.includes(r) ? ' class="sel"' : ''}>${celdas.join('')}</tr>`); }
      return `<h2>${esc(refDe(y, s))} · ${esc(s.titulo)}</h2><table>${filas.join('')}</table>${pie}`;
    }).join('');
  }
  function iniciar(api) {
    A = api;
    if (!Z.listo) { Z.listo = true; document.addEventListener('click', alClicSuelto, true); document.addEventListener('keydown', e => { if (e.key === 'Escape' && Z.sb && !Z.ed && !e.target.closest('.aud-hj-g, input, textarea, select')) accion('x'); }); window.addEventListener('hashchange', () => { limpiarSueltos(); Z.gs = null; sigma(null); }); window.addEventListener('resize', () => { const x = document.getElementById('audSigma'); if (x && !x.hidden) ubicar(x); }); }
  }
  return { iniciar, abierta, dibujar, htmlSubs, enlazarSubs, difSubs, htmlPapelSubs, resultado, sheetEval, evalF, HOJAS, _Z: Z };
})();
