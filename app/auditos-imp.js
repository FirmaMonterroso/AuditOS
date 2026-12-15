window.MonterrosoAudImp = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, tm: null, cola: null, vista: 'aud-fiscal', n: 50 };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const E = () => window.MonterrosoAudEnc, C = () => window.MonterrosoAudCifras, CEN = () => window.MonterrosoAudCen;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { if (typeof v === 'number') return v; const f = C() && C().numF; const n = f ? f(v) : Number(String(v || '').replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const fmt = n => (Math.round((Number(n) || 0) * 100) / 100).toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const FIRMAS = [['elaboro', 'Elaboró'], ['reviso', 'Revisó'], ['autorizo', 'Autorizó']];
  const P3 = '03 Ejecucion y papeles de trabajo';
  const HOJAS = {
    'aud-fiscal': { k: 'fiscal', t: 'ISR, ISO y reserva legal', ref: 'DD-ISR', dir: P3 + '/03.2 Pasivo/DD Impuestos por pagar', pdf: 'ISR ISO y reserva legal' },
    'aud-iva': { k: 'iva', t: 'IVA y libros de la SAT', ref: 'DD-IVA', dir: P3 + '/03.2 Pasivo/DD Impuestos por pagar', pdf: 'IVA' },
    'aud-planilla': { k: 'plan', t: 'Planilla y prestaciones', ref: 'CC-PL', dir: P3 + '/03.2 Pasivo/CC Laborales y provisiones', pdf: 'Planilla y prestaciones' } };
  const IVA_T = { g: 'Gravada', e: 'Exenta', x: 'Exportación', n: 'No afecta' };
  const IVA_U = { g: 'Operaciones gravadas', e: 'Operaciones exentas', m: 'Uso mixto', n: 'Sin derecho a crédito' };
  const REG_PL = { b14: /bono ?14/, agui: /aguinaldo/, ind: /indemniz/, vac: /vacacion/, igssPag: /igss|seguridad social|cuota patronal/ };
  const firmaDe = (c, k) => { const f = c && c.firmas && c.firmas[k]; if (!f) return null; if (f.nombre) return f; return { nombre: 'Firmado en AuditOS', en: f.f || '', deAuditOS: true }; };
  const cerrada = c => !!firmaDe(c, 'autorizo');
  const cli = () => Z.a && A.cliDe(Z.a.cliente_id);
  const yoMail = () => String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();

  function fAse(S) { if (!S.fiscal) S.fiscal = { regimen: (cli() || {}).regimen_isr === 'opcional_simplificado' ? 'simplificado' : 'utilidades', tIsr: 25, tSimp1: 5, tSimp2: 7, limMes: 30000, tIso: 1, tReserva: 5, noDedManual: 0, exentos: 0, otros: 0, pagosTrim: 0, retenciones: 0, isoAcred: 0, capital: 0, reservaAcum: 0 }; const F = S.fiscal; F.firmas = F.firmas || {}; F.aj = F.aj || {}; return F; }
  function vAse(S) { if (!S.iva) S.iva = { giro: '', regimen: 'general', tasa: 12, tPeq: 5, ventas: [], compras: [], remAnt: 0, retRec: 0, notas: '' }; const D = S.iva; D.ventas = D.ventas || []; D.compras = D.compras || []; D.firmas = D.firmas || {}; D.prov = D.prov || {}; D.aj = D.aj || {}; return D; }
  function pAse(S) { if (!S.plan) S.plan = { t: { igssL: 4.83, igssP: 10.67, irtra: 1, intecap: 1, bonif: 250, minimo: 0, provInd: 100 }, emp: [], reg: { b14: 0, agui: 0, ind: 0, vac: 0, igssPag: 0 } }; const P = S.plan; P.emp = P.emp || []; P.reg = P.reg || {}; P.firmas = P.firmas || {}; P.aj = P.aj || {}; return P; }
  const hoja = (S, k) => k === 'fiscal' ? fAse(S) : k === 'iva' ? vAse(S) : pAse(S);

  function cifras(S) {
    const X = CEN() ? CEN().cuentas(S) : []; if (!X.length) return null;
    const de = l => X.filter(y => y.letra === l), tot = ls => r2(ls.flatMap(de).reduce((s, y) => s + y.aud, 0)), sm = L => r2(L.reduce((s, y) => s + y.aud, 0));
    const res0 = ['20', '30'], isrC = X.filter(y => res0.includes(y.letra) && /impuesto sobre la renta|\bisr\b/.test(nrm(y.nom))), gndC = X.filter(y => res0.includes(y.letra) && /no deducib/.test(nrm(y.nom)));
    const ing = tot(['10']), cos = tot(['20']), gas = tot(['30']), act = tot(['A', 'B', 'C', 'D', 'E', 'F']), imp = sm(isrC), res = r2(ing - cos - gas);
    const ee = de('EE'), capital = sm(ee.filter(y => /capital/.test(nrm(y.nom)) && !/reserva/.test(nrm(y.nom)))), reserva = sm(ee.filter(y => /reserva legal/.test(nrm(y.nom))));
    const sueldos = sm(X.filter(y => res0.includes(y.letra) && /sueldo|salario|planilla/.test(nrm(y.nom)) && !/bono|aguinaldo|indemniz|vacacion|igss|cuota/.test(nrm(y.nom))));
    return { X, ing, cos, gas, act, res, imp, uai: r2(res + imp), isrC, gnd: sm(gndC), gndC, capital, reserva, sueldos };
  }
  const buscaCta = (K, letras, re, no) => { const y = K && K.X.find(z => letras.includes(z.letra) && re.test(nrm(z.nom)) && !(no && no.test(nrm(z.nom)))); return y ? y.cod : ''; };

  function fCalc(S) {
    const K = cifras(S); if (!K) return null; const F = fAse(S);
    const gnd = r2(K.gnd + num(F.noDedManual)), renta = r2(K.uai + gnd + num(F.otros) - num(F.exentos)), isrUtil = r2(Math.max(0, renta) * num(F.tIsr) / 100);
    const m = K.ing / 12, lim = num(F.limMes), isrSimp = r2(Math.max(0, 12 * (m <= lim ? m * num(F.tSimp1) / 100 : lim * num(F.tSimp1) / 100 + (m - lim) * num(F.tSimp2) / 100)));
    const isr = F.regimen === 'simplificado' ? isrSimp : isrUtil, baseISO = Math.max(K.act, K.ing), iso = r2(baseISO * num(F.tIso) / 100);
    const aPagar = r2(isr - num(F.pagosTrim) - num(F.retenciones) - num(F.isoAcred)), dif = r2(isr - K.imp), neta = r2(K.uai - isr);
    const cap0 = num(F.capital) || K.capital; let res = Math.max(0, neta) * num(F.tReserva) / 100, cap = null; if (cap0 > 0) { cap = r2(Math.max(0, cap0 * 0.15 - num(F.reservaAcum))); res = Math.min(res, cap); }
    return { F, K, gnd, renta, isrUtil, isrSimp, isr, baseISO, iso, aPagar, dif, neta, res: r2(res), cap, cap0 };
  }
  function fDelERP(F, y) {
    const D = ((F.erp && F.erp.decl) || []).filter(x => x.presentado), del = k => D.filter(x => x.k === k && x.mes.startsWith(y + '-')), s = (L, f) => r2(L.reduce((a, x) => a + (Number(x[f]) || 0), 0));
    const pag = F.regimen === 'simplificado' ? del('ISROP') : del('ISR_UTIL'), iso = del('ISO'), anual = D.filter(x => x.k === 'ISR_ANUAL' && x.mes > y + '-12');
    return { pagos: s(pag, 'valor'), ret: s(pag, 'ret'), iso: s(iso, 'valor'), nPag: pag.length, nIso: iso.length, anual: anual.length ? r2(s(anual, 'valor') + s(anual, 'ret')) : null };
  }

  function vCalc(S) {
    const D = vAse(S), T = num(D.tasa) / 100, sv = t => D.ventas.filter(x => x.t === t).reduce((s, x) => s + num(x.base), 0);
    if (!D.ventas.some(x => num(x.base) || num(x.iva)) && !D.compras.some(x => num(x.base) || num(x.iva))) return null;
    const Vg = r2(sv('g')), Ve = r2(sv('e')), Vx = r2(sv('x')), Vn = r2(sv('n')), Vt = r2(Vg + Ve + Vx + Vn);
    const debCalc = r2(Vg * T), debReg = r2(D.ventas.filter(x => x.t === 'g').reduce((s, x) => s + num(x.iva), 0));
    const den = Vg + Vx + Ve, prop = den > 0 ? (Vg + Vx) / den : 1, reg = x => num(x.iva) || r2(num(x.base) * T), cu = u => r2(D.compras.filter(x => x.u === u).reduce((s, x) => s + reg(x), 0));
    const cg = cu('g'), ce = cu('e'), cm = cu('m'), cn = cu('n'), cmAcred = r2(cm * prop), acred = r2(cg + cmAcred), totalCre = r2(cg + ce + cm + cn), noAcred = r2(totalCre - acred);
    const peq = D.regimen === 'pequeno', impPeq = r2((Vg + Ve + Vx) * num(D.tPeq) / 100), neto = peq ? impPeq : r2(debCalc - acred - num(D.remAnt) - num(D.retRec)), aPagar = Math.max(0, neto), rem = peq ? 0 : Math.max(0, -neto);
    const K = cifras(S), ing = K ? K.ing : null;
    return { D, T, Vg, Ve, Vx, Vn, Vt, debCalc, debReg, prop, cg, ce, cm, cn, cmAcred, acred, noAcred, totalCre, peq, impPeq, neto, aPagar, rem, ing, difIng: ing != null ? r2(Vt - ing) : null, alGasto: r2(ce + cm - cmAcred) };
  }
  function vObs(c) {
    const O = [], push = (n, t) => O.push({ n, t }); if (!c) return O; const D = c.D;
    if (c.difIng != null && Math.abs(c.difIng) >= 1) push('alto', `Las ventas del cálculo (${Q(c.Vt)}) no coinciden con los ingresos del estado de resultados (${Q(c.ing)}). Diferencia de ${Q(Math.abs(c.difIng))}: revisa ventas no facturadas, notas de crédito, ingresos no operacionales o ventas de otro período.`);
    if (!c.peq && c.debReg > 0 && Math.abs(c.debReg - c.debCalc) >= 1) push('alto', `El débito fiscal registrado (${Q(c.debReg)}) difiere del calculado a ${D.tasa} % sobre las ventas gravadas (${Q(c.debCalc)}). Diferencia de ${Q(Math.abs(c.debReg - c.debCalc))}.`);
    if (!c.peq && c.ce > 0) push('alto', `Hay ${Q(c.ce)} de IVA en compras destinadas a operaciones exentas. Ese IVA no es crédito fiscal: va al costo o gasto de esas compras.`);
    if (!c.peq && c.cm > 0 && c.Ve > 0) push('medio', `Hay ${Q(c.cm)} de IVA en compras de uso mixto. Solo se acredita la proporción de ventas gravadas y exportaciones (${fmt(c.prop * 100)} %): ${Q(c.cmAcred)}. Los otros ${Q(r2(c.cm - c.cmAcred))} van al costo o gasto.`);
    if (!c.peq && c.cm > 0 && c.Ve === 0) push('info', `Hay compras de uso mixto pero no hay ventas exentas: se acredita el 100 % (${Q(c.cm)}).`);
    if (!c.peq && c.cn > 0) push('medio', `Hay ${Q(c.cn)} de IVA en compras sin derecho a crédito (gastos no deducibles o sin factura válida).`);
    if (c.rem > 0) push(c.rem > (c.debCalc || 1) ? 'alto' : 'info', `Resulta un remanente de crédito fiscal de ${Q(c.rem)}. ${c.Vx > 0 ? 'Con exportaciones puede solicitarse devolución.' : 'Revisa si es recurrente: puede indicar compras de uso mixto mal clasificadas o ventas no registradas.'}`);
    return O;
  }
  function vMeses(S) {
    const D = vAse(S), E = D.erp, L = S.ivaLib || {}, V = !E && L.v, Cc = !E && L.c, peq = D.regimen === 'pequeno', y = String(Z.a.anio), dec = {};
    ((E && E.decl) || D.decl || []).filter(x => (x.k === 'IVA' || x.k === 'IVA_PEQ') && x.mes.startsWith(y + '-')).forEach(x => { const i = +x.mes.slice(5, 7) - 1; const o = dec[i] = dec[i] || { v: 0, n: '' }; o.v = r2(o.v + x.valor + x.ret); if (x.numero) o.n = x.numero; });
    let rem = num(D.remAnt);
    return MESES.map((m, i) => { const em = E && E.meses ? E.meses[i] : null, vt = em ? r2(em.vg + em.ve + em.vx) : V ? r2(V.meses[i].b + V.meses[i].x) : 0, deb = em ? em.deb : V ? V.meses[i].i : 0, cre = em ? em.cre : Cc ? Cc.meses[i].i : 0;
      let calc; if (peq) calc = r2(vt * num(D.tPeq) / 100); else { const n = r2(deb - cre - rem); calc = Math.max(0, n); rem = r2(Math.max(0, -n)); }
      const d = dec[i]; return { m, vt, deb: r2(deb), cre: r2(cre), calc: r2(calc), dec: d ? d.v : null, num: d ? d.n : '', dif: d ? r2(d.v - calc) : null }; });
  }
  function vDeERP(r) {
    const M = Array.from({ length: 12 }, () => ({ vg: 0, ve: 0, vx: 0, deb: 0, cb: 0, cre: 0, cnb: 0, cn: 0 })), prov = new Map(); let nv = 0, nc = 0;
    (r.docs || []).forEach(d => { const i = +d.mes.slice(5, 7) - 1; if (!(i >= 0 && i < 12)) return; const o = M[i];
      if (d.l === 'v') { nv++; o.vg += d.g; o.ve += d.ex; o.vx += d.xp; o.deb += d.iva; return; }
      nc++; if (!d.inc) { o.cnb += d.g + d.ex; o.cn += d.iva; return; } o.cb += d.g + d.ex + d.xp; o.cre += d.iva;
      const k = d.nit || d.nom || '(sin NIT)', p = prov.get(k) || { nit: k, nom: d.nom || k, n: 0, b: 0, i: 0 }; p.n++; p.b += d.g + d.ex + d.xp; p.i += d.iva; prov.set(k, p); });
    M.forEach(o => Object.keys(o).forEach(k => { o[k] = r2(o[k]); }));
    return { en: new Date().toISOString(), por: A.iniciales(), nv, nc, meses: M, decl: r.decl || [], regimen: r.regimen || '', prov: [...prov.values()].map(p => Object.assign(p, { b: r2(p.b), i: r2(p.i) })).sort((a, b) => b.b - a.b).slice(0, 40) };
  }
  function vAplicar(S) {
    const D = vAse(S), E = D.erp, L = S.ivaLib || {}, TX = { g: 'para operaciones gravadas', e: 'para operaciones exentas', m: 'de uso mixto', n: 'sin derecho a crédito' };
    D.ventas = D.ventas.filter(x => !/según el ERP|según libro/.test(x.c)); D.compras = D.compras.filter(x => !/según el ERP|según libro/.test(x.c));
    const U = { g: { b: 0, i: 0 }, e: { b: 0, i: 0 }, m: { b: 0, i: 0 }, n: { b: 0, i: 0 } }, pon = (fuente, P, totB, totI) => { let rb = totB, ri = totI; (P || []).forEach(p => { const u = D.prov[p.nit] || 'g'; U[u].b += p.b; U[u].i += p.i; rb -= p.b; ri -= p.i; }); U.g.b += rb; U.g.i += ri; ['g', 'e', 'm', 'n'].forEach(u => { if (Math.abs(U[u].b) >= 0.005 || Math.abs(U[u].i) >= 0.005) D.compras.push({ c: 'Compras ' + TX[u] + ' ' + fuente, u, base: r2(U[u].b), iva: r2(U[u].i) }); }); };
    if (E && (E.nv || E.nc)) {
      const t = k => r2(E.meses.reduce((s, o) => s + o[k], 0));
      [['Ventas gravadas según el ERP', 'g', t('vg'), t('deb')], ['Ventas exentas según el ERP', 'e', t('ve'), 0], ['Exportaciones según el ERP', 'x', t('vx'), 0]].forEach(([c, tt, b, i]) => { if (b || i) D.ventas.push({ c, t: tt, base: b, iva: i }); });
      U.n.b = t('cnb'); U.n.i = t('cn'); pon('según el ERP', E.prov, t('cb'), t('cre')); return;
    }
    if (L.v) { const vg = r2(L.v.base - L.v.exe); if (vg || L.v.iva) D.ventas.push({ c: 'Ventas con IVA según libro de ventas SAT', t: 'g', base: vg, iva: r2(L.v.iva) }); if (L.v.exe) D.ventas.push({ c: 'Ventas sin IVA según libro de ventas SAT (confirma si son exentas, exportación o no afectas)', t: 'e', base: L.v.exe, iva: 0 }); }
    if (L.c) pon('según libro de compras SAT', L.c.prov, L.c.base, L.c.iva);
  }

  function fechaDe(v) {
    if (v == null || v === '') return ''; if (typeof v === 'number' && v > 20000 && v < 80000) return new Date(Date.UTC(1899, 11, 30) + v * 864e5).toISOString().slice(0, 10);
    const s = String(v).trim(); let m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s); if (m) return `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
    m = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})/.exec(s); if (m) { const yy = m[3].length === 2 ? '20' + m[3] : m[3]; return `${yy}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; }
    return '';
  }
  function leerLibro(rows, t, nombre, y) {
    let hi = -1, H = null;
    for (let i = 0; i < Math.min(rows.length, 25); i++) { const h = (rows[i] || []).map(x => C().nrmF(x)); if (h.some(s => /fecha/.test(s)) && h.some(s => /total|monto|\biva\b|importe/.test(s))) { hi = i; H = h; break; } }
    if (hi < 0) throw new Error('no encontré la fila de títulos (fecha y total o IVA)');
    const us = new Set(), pick = (res, no) => { for (const re of res) { const j = H.findIndex((s, k) => s && re.test(s) && !(no && no.test(s)) && !us.has(k)); if (j >= 0) { us.add(j); return j; } } return null; };
    const c = { f: pick([/fecha de emision/, /^fecha/, /fecha/], /anula/), est: pick([/marca de anulado/, /^estado/, /anulad/], /fecha/), tp: pick([/tipo de dte/, /^tipo/]), se: pick([/^serie/]), nu: pick([/numero del dte/, /^numero/, /correlativo/, /numero/], /autoriza|nit|acceso|establec|^id /),
      nit: pick(t === 'v' ? [/(nit|id) del receptor/, /id receptor|nit receptor/, /nit del comprador|nit cliente/, /\bnit\b/] : [/nit del emisor/, /nit emisor|nit del proveedor|nit proveedor/, /\bnit\b/], /nombre|establec/),
      nom: pick(t === 'v' ? [/nombre.*receptor/, /nombre.*(cliente|comprador)/, /razon social/, /nombre/] : [/nombre.*emisor/, /nombre.*proveedor/, /razon social/, /nombre/], /establec/),
      iva: pick([/^iva\b/, /\biva\b/, /impuesto al valor/, /debito fiscal|credito fiscal/], /sin iva|total|exent/), tot: pick([/gran total/, /^total/, /monto/, /importe/, /total/], /\biva\b/), ex: pick([/exent/, /no afect/]) };
    const bs = H.map((s, k) => k).filter(k => !us.has(k) && /gravad|afect|base|bienes|servicios/.test(H[k]) && !/exent|no afect/.test(H[k]));
    const ini = y + '-01-01', fin = y + '-12-31', T = 0.12, R = { nombre, en: new Date().toISOString(), n: 0, base: 0, iva: 0, tot: 0, exe: 0, meses: MESES.map(() => ({ b: 0, i: 0, x: 0 })), dup: 0, dupM: 0, sinNit: 0, sinNitM: 0, tasa: 0, fuera: 0, fueraM: 0, anul: { n: 0, m: 0 }, calc: 0 };
    const seen = new Set(), prov = new Map(), cel = (r, j) => j == null ? '' : r[j];
    rows.slice(hi + 1).forEach(r => { if (!r) return; const f = fechaDe(cel(r, c.f)); let tot = num(cel(r, c.tot)), iva = num(cel(r, c.iva)), ex = num(cel(r, c.ex)), b = r2(bs.reduce((s, j) => s + num(r[j]), 0)), cl = 0;
      if (!f && !tot && !iva && !b) return;
      if (/anulad|^si$|^s$/.test(C().nrmF(cel(r, c.est)))) { R.anul.n++; R.anul.m = r2(R.anul.m + tot); return; }
      if (/ncre|nota de credito|nabn/.test(C().nrmF(cel(r, c.tp)))) { tot = -Math.abs(tot); iva = -Math.abs(iva); ex = -Math.abs(ex); b = -Math.abs(b); }
      if (c.iva == null && !bs.length) { iva = r2(tot / 1.12 * 0.12); cl = 1; }
      if (!b) b = r2(tot - iva - ex); if (!tot) tot = r2(b + iva + ex);
      const base = r2(b + ex), nit = String(cel(r, c.nit) || '').trim().toUpperCase(), nom = String(cel(r, c.nom) || '').trim();
      R.n++; R.base += base; R.iva += iva; R.tot += tot; if (cl) R.calc++;
      const fuera = f && (f < ini || f > fin); if (fuera) { R.fuera++; R.fueraM += tot; }
      const mi = f ? +f.slice(5, 7) - 1 : -1; if (mi >= 0 && mi < 12 && !fuera) { if (Math.abs(iva) < 0.005) R.meses[mi].x += base; else { R.meses[mi].b += base; R.meses[mi].i += iva; } }
      if (Math.abs(iva) < 0.005 && base) R.exe += base;
      const k = cel(r, c.se) + '|' + cel(r, c.nu); if (cel(r, c.nu) !== '') { if (seen.has(k)) { R.dup++; R.dupM += tot; } else seen.add(k); }
      if (!nit || nit === 'CF' || nit === '0') { R.sinNit++; R.sinNitM += tot; }
      if (iva > 0 && b > 0 && Math.abs(iva - b * T) > Math.max(0.06, b * T * 0.02)) R.tasa++;
      const pk = nit || nom || '(sin NIT)', p = prov.get(pk) || { nit: pk, nom: nom || pk, n: 0, b: 0, i: 0 }; p.n++; p.b += base; p.i += iva; prov.set(pk, p); });
    if (!R.n) throw new Error('no salió ningún documento con monto');
    ['base', 'iva', 'tot', 'exe', 'dupM', 'sinNitM', 'fueraM'].forEach(k => { R[k] = r2(R[k]); }); R.meses.forEach(o => { o.b = r2(o.b); o.i = r2(o.i); o.x = r2(o.x); });
    R.prov = [...prov.values()].map(p => Object.assign(p, { b: r2(p.b), i: r2(p.i) })).sort((a, b) => b.b - a.b).slice(0, 40);
    return R;
  }

  const dias = (a, b) => (!a || !b || b < a) ? 0 : Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 864e5) + 1;
  function pCalc(S) {
    const P = pAse(S), T = P.t, y = Number(Z.a.anio), ini = y + '-01-01', fin = y + '-12-31', j1 = y + '-07-01', d1 = y + '-12-01', mx = (a, b) => a > b ? a : b, mn = (a, b) => a < b ? a : b;
    const R = { n: 0, sueldos: 0, igssL: 0, igssP: 0, irtra: 0, intecap: 0, bonif: 0, b14: 0, agui: 0, ind: 0, vac: 0, sinIgss: 0, bajoMin: 0, mensual: 0, mesIgss: 0, det: [] };
    P.emp.forEach(e => { const s = num(e.sal); if (!s) return; R.n++; const ing = e.ingreso || ini, eg = e.egreso && e.egreso < fin ? e.egreso : fin, m = dias(mx(ing, ini), mn(eg, fin)) / 365 * 12, act = !e.egreso || e.egreso >= fin;
      R.sueldos += s * m; if (e.igss !== false) { R.igssL += s * m * num(T.igssL) / 100; R.igssP += s * m * num(T.igssP) / 100; if (act) R.mesIgss += s * (num(T.igssL) + num(T.igssP)) / 100; } else R.sinIgss++;
      R.irtra += s * m * num(T.irtra) / 100; R.intecap += s * m * num(T.intecap) / 100; R.bonif += (e.bonif === '' || e.bonif == null ? num(T.bonif) : num(e.bonif)) * m;
      if (num(T.minimo) > 0 && s < num(T.minimo)) R.bajoMin++;
      if (act) { R.mensual += s; const b = s * dias(mx(j1, ing), fin) / 365, a = s * dias(mx(d1, ing), fin) / 365, i = s * dias(ing, fin) / 365 * num(T.provInd) / 100, v = num(e.vac) * s / 30; R.b14 += b; R.agui += a; R.ind += i; R.vac += v; } });
    Object.keys(R).forEach(k => { if (typeof R[k] === 'number' && !['n', 'sinIgss', 'bajoMin'].includes(k)) R[k] = r2(R[k]); });
    return R;
  }
  const pReg = (S, k) => { const P = pAse(S); if (num(P.reg[k])) return num(P.reg[k]); const K = cifras(S); return K ? Math.abs(r2(K.X.filter(y => y.letra === 'CC' && REG_PL[k].test(nrm(y.nom))).reduce((s, y) => s + y.aud, 0))) : 0; };
  function pDeERP(P, d, y) {
    const T = d.trabajadores || [], det = d.detalle || [], ini = y + '-01-01', fin = y + '-12-31', f10 = v => String(v || '').slice(0, 10), viejo = new Map(P.emp.filter(e => e.id).map(e => [String(e.id), e]));
    const nom = t => [t.primer_nombre, t.segundo_nombre, t.primer_apellido, t.segundo_apellido].filter(Boolean).join(' ') || 'Sin nombre';
    const pagaron = new Set(det.map(x => String(x.trabajador_id)));
    P.emp = T.filter(t => (!t.fecha_inicio_labores || f10(t.fecha_inicio_labores) <= fin) && (!t.fecha_fin_labores || f10(t.fecha_fin_labores) >= ini) && (t.activo !== false || pagaron.has(String(t.id)) || (t.fecha_fin_labores && f10(t.fecha_fin_labores) >= ini)))
      .map(t => { const o = viejo.get(String(t.id)) || {}; return { id: t.id, erp: true, n: nom(t), cargo: t.ocupacion_texto || '', ingreso: f10(t.fecha_inicio_labores), egreso: t.fecha_fin_labores && f10(t.fecha_fin_labores) <= fin ? f10(t.fecha_fin_labores) : '', sal: r2(Number(t.salario_mensual_nominal) || 0), bonif: o.bonif == null ? '' : o.bonif, vac: o.vac || 0, igss: t.paga_igss !== false }; })
      .sort((a, b) => a.n.localeCompare(b.n, 'es'));
    const su = k => r2(det.reduce((s, x) => s + (Number(x[k]) || 0), 0)), mesEsp = e => e.fecha_pie ? String(e.fecha_pie).slice(0, 7) : e.tipo === 'bono14' ? e.anio + '-07' : Number(e.parte) === 2 ? (Number(e.anio) + 1) + '-01' : e.anio + '-12';
    const esp = tp => { const ids = new Set((d.especiales || []).filter(e => e.tipo === tp && mesEsp(e).startsWith(y + '-')).map(e => e.id)); return r2((d.espDet || []).filter(x => ids.has(x.planilla_especial_id)).reduce((s, x) => s + (Number(x.monto) || 0), 0)); };
    P.erp = { en: new Date().toISOString(), por: A.iniciales(), trab: P.emp.length, planillas: (d.planillas || []).length, sueldos: r2(su('sueldo_ordinario') + su('sueldo_extraordinario') + su('septimos') + su('asuetos')), igssL: su('igss_laboral'), bonif: su('bono_decreto'), b14: esp('bono14'), agui: esp('aguinaldo'), vac: su('vacaciones_mes'), finiquitos: (d.finiquitos || []).length };
    P.origen = 'erp';
  }
  function pDeArchivo(P, rows, nombre) {
    const H = C().hdrMap(rows, { n: /nombre|empleado|colaborador|trabajador/, cargo: /cargo|puesto|ocupacion/, ingreso: /ingreso|contrat|alta|inicio/, egreso: /egreso|baja|retiro|fin/, sal: /sueldo|salario|devengado|ordinario/ });
    if (!H || H.c.sal === undefined || H.c.n === undefined) throw new Error('no encontré las columnas de nombre y sueldo');
    const c = H.c, L = rows.slice(H.hi + 1).map(r => ({ n: String(r[c.n] || '').trim(), cargo: c.cargo != null ? String(r[c.cargo] || '').trim() : '', ingreso: c.ingreso != null ? fechaDe(r[c.ingreso]) : '', egreso: c.egreso != null ? fechaDe(r[c.egreso]) : '', sal: r2(num(r[c.sal])), bonif: '', vac: 0, igss: true })).filter(e => e.n && e.sal);
    if (!L.length) throw new Error('no salió ningún empleado con sueldo'); P.emp = L; P.origen = 'archivo'; P.archivo = { nombre, en: new Date().toISOString(), por: A.iniciales() }; delete P.erp;
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (!Z.a || Z.a.id !== a.id) Z.n = 50;
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} };
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };
  const despues = () => { clearTimeout(Z.tm); Z.tm = setTimeout(enCola, 700); };
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop; fn(); se.scrollTop = y; };

  async function pintar(cn, id) {
    Z.vista = HOJAS[id] ? id : 'aud-fiscal'; const T = HOJAS[Z.vista].t;
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">03</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre «Mis auditorías» para escoger la auditoría que vas a trabajar">Ir a Mis auditorías</button></div></section></div>`; return; }
    dibujar(cn);
  }

  const kpi = (l, v, s, cls) => `<div class="aud-card aud-kpi"><span class="aud-eti">${l}</span><b class="${cls || ''}">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  const fila = (t, v, o) => { o = o || {}; return `<div class="aud-im-f${o.b ? ' b' : ''}${o.s ? ' s' : ''}"><span>${t}</span><span class="n ${o.cls || ''}">${v == null ? '—' : fmt(v)}</span></div>`; };
  const campo = (ruta, v, l, o) => { o = o || {}; return `<label class="erp-campo${o.ancho ? ' aud-cn-ancho' : ''}"><span>${l}</span><input ${o.n === false ? '' : 'inputmode="decimal" data-im-n'} data-im-f="${ruta}" value="${esc(v == null ? '' : v)}" placeholder="${esc(o.ph || (o.n === false ? '' : '0.00'))}" ${o.dis || ''}>${o.ayuda ? `<small class="m-texto-suave">${o.ayuda}</small>` : ''}</label>`; };
  const plegado = (tit, res, cuerpo) => `<details class="aud-card aud-mas aud-im-par" data-im-par${(Z.parAb || {})[Z.vista] ? ' open' : ''}><summary><b>${tit}</b><small data-im-parres>${res}</small></summary>${cuerpo}</details>`;
  const lista = (ruta, v, ops, l, dis) => `<label class="erp-campo"><span>${l}</span><select data-im-f="${ruta}" ${dis || ''}>${ops.map(([k, t]) => `<option value="${esc(k)}" ${String(v) === String(k) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
  const callout = (n, t) => `<p class="aud-im-c ${n === 'alto' ? 'mal' : n === 'medio' ? 'av' : n === 'ok' ? 'ok' : ''}">${String(t).replace(/Q (?=-?\d)/g, 'Q\u00a0')}</p>`;
  const ajHecho = (S, H, k) => { const id = H.aj && H.aj[k], p = id && (S.partidas || []).find(x => x.id === id && x.estado !== 'rechazada'); return p || null; };
  const btnAj = (S, H, k, txt, dis) => { const p = ajHecho(S, H, k); return p ? `<p class="m-texto-suave">Propuesto como ajuste ${esc(String(p.n))} (${p.estado === 'aprobada' ? 'aprobado' : 'se aprueba en la 04'}).</p>` : dis ? '' : `<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-aj="${k}" title="Abre la partida de ajuste ya armada para revisarla antes de proponerla; se aprueba en la 04">${txt}</button></div>`; };

  function dibujar(cn) {
    const h = HOJAS[Z.vista], S = Z.S, H = hoja(S, h.k), ed = E().puedeEditar(Z.a), lk = cerrada(H), dis = !ed || lk ? 'disabled' : '';
    const cuerpo = h.k === 'fiscal' ? htmlFiscal(S, H, ed, lk, dis) : h.k === 'iva' ? htmlIva(S, H, ed, lk, dis) : htmlPlan(S, H, ed, lk, dis);
    cn.innerHTML = A.encabezado('AuditOS', h.t) + `<div class="aud-app aud-im">${cuerpo}${cuerpo.includes('data-im-sinb') ? '' : cierre(H, h, ed, lk, dis)}${ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
  }
  function cierre(H, h, ed, lk, dis) {
    const yo = yoMail(), firmas = FIRMAS.map(([f, t]) => { const z = firmaDe(H, f); return `<div class="aud-mt-fi"><span class="aud-eti">${t}</span>${z ? `<b>${esc(z.nombre)}</b><small>${esc(fdl(String(z.en).slice(0, 10)))}</small>${ed && !z.deAuditOS && z.email === yo && (f === 'autorizo' || !lk) ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-quitar="${f}" title="Quita tu firma de «${t}»">Quitar mi firma</button>` : ''}` : ed && !lk ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-firmar="${f}" title="${f === 'autorizo' ? 'Autoriza la hoja y la cierra; pide confirmar' : 'Firma como quien ' + t.toLowerCase() + ' esta hoja'}">Firmar</button>` : '<small>Sin firmar</small>'}</div>`; }).join('');
    return `<section class="aud-card"><div class="aud-cn-meta"><label class="erp-campo aud-cn-ancho"><span>Observaciones</span><textarea rows="3" data-im-f="${h.k}.obs" ${dis}>${esc(H.obs || '')}</textarea></label><label class="erp-campo aud-cn-ancho"><span>Conclusión</span><textarea rows="3" data-im-f="${h.k}.conclusion" ${dis}>${esc(H.conclusion || '')}</textarea></label></div></section>
      <section class="aud-card"><h3>Firmas</h3><div class="aud-mt-fs">${firmas}</div>${lk && window.MonterrosoAuditos.jefe() ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-reabrir title="Quita la firma de autorización para volver a editar la hoja; pide confirmar">Reabrir (quita la autorización)</button></div>' : ''}</section>
      <details class="aud-card aud-mas"><summary><b>Más</b><small>La hoja en PDF${H.papel ? ' (guardada el ' + esc(fdl(String(H.papel.en).slice(0, 10))) + ')' : ''}${h.k === 'plan' ? ' · importar empleados de Excel' : h.k === 'iva' ? ' · libros de la SAT' : ''}</small></summary><div class="aud-acc">${ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-pdf title="${H.papel ? 'Vuelve a armar' : 'Arma'} la hoja en PDF y la guarda en la carpeta de la auditoría">${H.papel ? 'Volver a guardar' : 'Guardar'} la hoja (PDF)</button>` : ''}${H.papel ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-ver title="Abre el PDF de la hoja que ya se guardó">Ver el PDF</button>' : ''}${h.k === 'plan' && ed && !lk ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-pimp title="Lee los empleados de un archivo de Excel o CSV; si ya hay empleados, pide confirmar antes de reemplazarlos">Importar empleados de Excel o CSV</button>' : ''}${h.k === 'iva' && ed && !lk && !Z.libAb ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-libab title="Muestra la sección Libros de la SAT para cargar los libros de ventas y compras">Importar los libros de la SAT</button>' : ''}</div></details>`;
  }
  const sinBalanza = t => `<section class="aud-card aud-heroe" data-im-sinb><div class="aud-heroe-t"><span class="aud-eti">03 · ${esc(Z.a.entidad)} ${esc(Z.a.anio)}</span><h2>Todavía no hay balanza</h2><p>${t}</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-balanza" title="Abre Balanza y estados para traer o importar la balanza">Ir a Balanza y estados</button></div></section>`;

  const pct = v => fmt(num(v)) + ' %';
  const parResF = F => (F.regimen === 'simplificado' ? 'Opcional simplificado · ' + pct(F.tSimp1) + ' y ' + pct(F.tSimp2) : 'Sobre utilidades · ' + pct(F.tIsr)) + ' · ISO ' + pct(F.tIso) + ' · reserva ' + pct(F.tReserva);
  const parResV = D => D.regimen === 'pequeno' ? 'Pequeño contribuyente · ' + pct(D.tPeq) : 'General · ' + pct(D.tasa) + ' · remanente anterior ' + Q(num(D.remAnt)) + ' · retenciones ' + Q(num(D.retRec));
  const parResP = T => 'IGSS ' + pct(T.igssL) + ' y ' + pct(T.igssP) + ' · IRTRA ' + pct(T.irtra) + ' · INTECAP ' + pct(T.intecap) + ' · bonificación ' + Q(num(T.bonif));
  function htmlFiscal(S, F, ed, lk, dis) {
    const c = fCalc(S); if (!c) return sinBalanza('El ISR, el ISO y la reserva legal parten de la utilidad según auditoría: trae o importa la balanza.');
    const K = c.K, y = Z.a.anio, de = fDelERP(F, y), simp = F.regimen === 'simplificado', E0 = F.erp, dI = Math.abs(c.dif) >= 1;
    const ayu = (v, n) => E0 && n ? `Del ERP: ${Q(v)}` : '';
    const decl = E0 ? (E0.decl || []).filter(x => ['ISR_UTIL', 'ISROP', 'ISO', 'ISR_ANUAL'].includes(x.k)) : [];
    const declH = E0 ? (decl.length ? `<div class="aud-im-tb">${decl.map(x => `<div class="aud-im-f"><span>${esc(x.nombre)} · ${esc(MESES[+x.mes.slice(5, 7) - 1] || x.mes)} ${esc(x.mes.slice(0, 4))}<small>${x.sinMov ? 'Sin movimiento' : x.presentado ? 'Presentado' + (x.numero ? ' · formulario ' + esc(x.numero) : '') : 'Sin presentar'}${x.ret ? ' · retenciones ' + Q(x.ret) : ''}</small></span><span class="n">${fmt(x.valor)}</span></div>`).join('')}</div>` : '<p class="m-texto-suave">El ERP no tiene declaraciones de ISR ni ISO de este año.</p>') : '<p class="m-texto-suave">Trae del ERP los pagos de ISR e ISO que ya se declararon en el año.</p>';
    return `<section class="aud-card"><h3>ISR, ISO y reserva legal</h3><p class="m-texto-suave">A partir de la utilidad <b>según auditoría</b> de la centralizadora. Son cálculos de referencia: las tasas se pueden cambiar y deben confirmarse con la ley vigente y el régimen real del cliente.</p>
        <div class="aud-kpis">${kpi('Ingresos del año', Q(K.ing), 'Según auditoría')}${kpi('Utilidad antes de ISR', Q(K.uai), 'Resultado ' + Q(K.res) + ' + ISR registrado')}${kpi('ISR calculado', Q(c.isr), simp ? 'Opcional simplificado' : 'Sobre utilidades ' + fmt(num(F.tIsr)) + ' %')}${kpi('ISR registrado', Q(K.imp), K.isrC.length ? K.isrC.map(z => z.cod).join(', ') : 'Sin cuenta de ISR en resultados', dI ? 'aud-ce-mal' : 'aud-ce-ok')}</div>
        <div class="aud-acc">${ed ? `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-im-erp title="${E0 ? 'Vuelve a traer' : 'Trae'} del ERP las declaraciones de ISR e ISO del año">${E0 ? 'Actualizar' : 'Traer'} lo declarado del ERP</button>` : ''}</div>${E0 ? `<p class="m-texto-suave">Del ERP el ${esc(fdl(String(E0.en).slice(0, 10)))}: ${decl.length} ${decl.length === 1 ? 'declaración' : 'declaraciones'} de ISR e ISO.${E0.regimen ? ' Régimen en la ficha: ' + esc(E0.regimen === 'opcional_simplificado' ? 'opcional simplificado' : E0.regimen === 'utilidades' ? 'sobre utilidades' : E0.regimen.replace(/_/g, ' ')) + '.' : ''}</p>` : ''}</section>
      <section class="aud-card"><h3>Conciliación fiscal</h3><div class="aud-im-tb">${fila('Utilidad contable antes de impuesto (según auditoría)', K.uai)}${fila('(+) Gastos no deducibles registrados en resultados', K.gnd, { s: 1 })}${num(F.noDedManual) ? fila('(+) Gastos no deducibles adicionales', num(F.noDedManual), { s: 1 }) : ''}${num(F.otros) ? fila('(+/−) Otros ajustes fiscales', num(F.otros), { s: 1 }) : ''}${num(F.exentos) ? fila('(−) Ingresos exentos o no afectos', -num(F.exentos), { s: 1 }) : ''}${fila('Renta imponible', c.renta, { b: 1 })}${simp ? fila('ISR simplificado (estimado con ingresos parejos mes a mes)', c.isrSimp, { b: 1 }) : fila('Impuesto sobre la renta (' + fmt(num(F.tIsr)) + ' %)', c.isrUtil, { b: 1 })}${fila('(−) Pagos, retenciones e ISO acreditado', -(num(F.pagosTrim) + num(F.retenciones) + (simp ? 0 : num(F.isoAcred))), { s: 1 })}${fila('ISR por pagar (a favor)', simp ? r2(c.isr - num(F.pagosTrim) - num(F.retenciones)) : c.aPagar, { b: 1 })}${de.anual != null ? fila('Declarado en la anual del ERP', de.anual, { s: 1 }) : ''}</div>
        ${callout(dI ? 'alto' : 'ok', `<b>ISR registrado en resultados: ${Q(K.imp)}.</b> Cálculo fiscal: ${Q(c.isr)}. ${dI ? 'Diferencia de <b>' + Q(c.dif) + '</b>.' : 'Coinciden.'}`)}${dI ? btnAj(S, F, 'isr', 'Proponer ajuste del ISR por ' + Q(Math.abs(c.dif)), !ed || lk) : ''}
        <h4>Datos para la conciliación</h4><div class="aud-cn-meta">${campo('fiscal.noDedManual', F.noDedManual, 'Más gastos no deducibles adicionales', { dis })}${campo('fiscal.otros', F.otros, 'Más o menos otros ajustes fiscales', { dis })}${campo('fiscal.exentos', F.exentos, 'Menos ingresos exentos o no afectos', { dis })}${campo('fiscal.pagosTrim', F.pagosTrim, simp ? 'ISR pagado en el año (mensual)' : 'Pagos trimestrales de ISR', { dis, ayuda: ayu(de.pagos, de.nPag) })}${campo('fiscal.retenciones', F.retenciones, 'Retenciones de ISR recibidas', { dis, ayuda: ayu(de.ret, de.nPag) })}${simp ? '' : campo('fiscal.isoAcred', F.isoAcred, 'ISO acreditado al ISR', { dis, ayuda: ayu(de.iso, de.nIso) })}${campo('fiscal.capital', F.capital || '', 'Capital social (tope de la reserva)', { dis, ph: K.capital ? fmt(K.capital) : '0.00', ayuda: K.capital ? 'Vacío: el de la balanza' : '' })}${campo('fiscal.reservaAcum', F.reservaAcum, 'Reserva legal acumulada anterior', { dis })}</div>
        ${E0 && (de.nPag || de.nIso) && ed && !lk ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-usar title="Copia a la conciliación los pagos de ISR, las retenciones y, si aplica, el ISO acreditado que trae el ERP">Usar los pagos del ERP</button></div>' : ''}</section>
      <section class="aud-card"><h3>Lo declarado en el ERP</h3>${declH}</section>
      <section class="aud-card"><h3>Reserva legal</h3><div class="aud-im-tb">${fila('Utilidad neta (utilidad antes de impuesto − ISR calculado)', c.neta)}${fila('Reserva legal del ejercicio (' + fmt(num(F.tReserva)) + ' %)', c.res, { b: 1 })}${fila('Reserva legal en la balanza', K.reserva, { s: 1 })}</div><p class="m-texto-suave">${c.cap != null ? 'Tope: 15 % del capital menos la reserva acumulada = ' + Q(c.cap) + '.' : 'Captura el capital social para aplicar el tope del 15 %.'}</p>${c.res >= 1 ? btnAj(S, F, 'res', 'Proponer el registro de la reserva por ' + Q(c.res), !ed || lk) : ''}</section>
      <section class="aud-card"><h3>Impuesto de solidaridad (ISO)</h3><div class="aud-im-tb">${fila('Activo según auditoría', K.act)}${fila('Ingresos del ejercicio', K.ing)}${fila('Base: la mayor de las dos', c.baseISO)}${fila('ISO anual estimado (' + fmt(num(F.tIso)) + ' %)', c.iso, { b: 1 })}${E0 ? fila('ISO pagado según el ERP', de.iso, { s: 1 }) : ''}</div><p class="m-texto-suave">El ISO se paga por trimestre y se acredita contra el ISR. Este valor es una referencia anual.</p></section>
      ${plegado('Parámetros', parResF(F), `<div class="aud-cn-meta">${lista('fiscal.regimen', F.regimen, [['utilidades', 'Sobre las utilidades de actividades lucrativas'], ['simplificado', 'Opcional simplificado sobre ingresos']], 'Régimen del ISR', dis)}${campo('fiscal.tIsr', F.tIsr, 'Tasa ISR utilidades (%)', { dis })}${campo('fiscal.tSimp1', F.tSimp1, 'Simplificado · hasta el límite (%)', { dis })}${campo('fiscal.tSimp2', F.tSimp2, 'Simplificado · sobre el excedente (%)', { dis })}${campo('fiscal.limMes', F.limMes, 'Límite mensual de ingresos', { dis })}${campo('fiscal.tIso', F.tIso, 'Tasa ISO (%)', { dis })}${campo('fiscal.tReserva', F.tReserva, 'Reserva legal (% utilidad neta)', { dis })}</div>`)}`;
  }

  function htmlIva(S, D, ed, lk, dis) {
    const c = vCalc(S), O = vObs(c), E0 = D.erp, L = S.ivaLib || {}, peq = D.regimen === 'pequeno', M = vMeses(S), sinDocs = E0 && !E0.nv && !E0.nc, verLib = !E0 || sinDocs || L.v || L.c || Z.libAb;
    const lin = (x, i, t) => `<div class="aud-im-ln"><label class="erp-campo"><span>Concepto</span><input data-im-f="iva.${t}.${i}.c" value="${esc(x.c || '')}" ${dis}></label>${t === 'ventas' ? lista(`iva.ventas.${i}.t`, x.t, Object.entries(IVA_T), 'Tratamiento', dis) : lista(`iva.compras.${i}.u`, x.u, Object.entries(IVA_U), 'Uso', dis)}${campo(`iva.${t}.${i}.base`, x.base, 'Base sin IVA', { dis })}${campo(`iva.${t}.${i}.iva`, x.iva, 'IVA', { dis })}${ed && !lk ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-ldel="${t}|${i}" aria-label="Quitar la línea">Quitar</button>` : ''}</div>`;
    const prov = (E0 && !sinDocs ? E0.prov : L.c && L.c.prov) || [];
    const libB = (t, tit) => { const R = L[t]; if (!R) return `<div class="aud-card aud-im-lib"><h4>${tit}</h4><p class="m-texto-suave">Sin importar. Descarga el libro de la Agencia Virtual (Excel o CSV) o la consulta FEL y cárgalo aquí.</p>${ed && !lk ? `<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-lib="${t}" title="Carga el ${tit.toLowerCase()} de la Agencia Virtual o de la consulta FEL (Excel o CSV)">Importar ${tit.toLowerCase()}</button></div>` : ''}</div>`;
      const ch = [R.dup ? `<span class="aud-im-ch mal">${R.dup} repetidos (${Q(R.dupM)})</span>` : '', R.sinNit ? `<span class="aud-im-ch av">${R.sinNit} sin NIT (${Q(R.sinNitM)})</span>` : '', R.tasa ? `<span class="aud-im-ch av">${R.tasa} con IVA distinto de ${fmt(num(D.tasa))} %</span>` : '', R.fuera ? `<span class="aud-im-ch av">${R.fuera} fuera del ejercicio</span>` : '', R.calc ? `<span class="aud-im-ch">${R.calc} con IVA calculado</span>` : ''].join('') || '<span class="aud-im-ch ok">Sin anomalías</span>';
      return `<div class="aud-card aud-im-lib"><h4>${tit}</h4><p class="m-texto-suave">${esc(R.nombre || '')} · ${R.n} documentos${R.anul.n ? ' · ' + R.anul.n + ' anulados (' + Q(R.anul.m) + ') fuera del cálculo' : ''}</p><div class="aud-im-tb">${fila('Base', R.base)}${fila('IVA', R.iva)}${fila('Total', R.tot)}${fila('Sin IVA (exentos o no afectos)', R.exe, { s: 1 })}</div><div class="aud-im-chs">${ch}</div>${ed && !lk ? `<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-lib="${t}" title="Carga otro archivo en lugar del ${tit.toLowerCase()} ya importado">Reemplazar</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-libdel="${t}" title="Quita el ${tit.toLowerCase()} importado">Quitar</button></div>` : ''}</div>`; };
    const mesH = M.map(r => `<div class="aud-im-m"><b>${esc(r.m)}</b><span class="n" data-t="Ventas">${fmt(r.vt)}</span><span class="n" data-t="Débito">${peq ? '—' : fmt(r.deb)}</span><span class="n" data-t="Crédito">${peq ? '—' : fmt(r.cre)}</span><span class="n" data-t="IVA del mes">${fmt(r.calc)}</span><span class="n" data-t="Declarado">${r.dec == null ? '—' : fmt(r.dec)}</span><span class="n ${r.dif != null && Math.abs(r.dif) >= 1 ? 'aud-ce-mal' : ''}" data-t="Diferencia">${r.dif == null ? '—' : fmt(r.dif)}</span></div>`).join('');
    const tm = k => r2(M.reduce((s, r) => s + (Number(r[k]) || 0), 0)), conDec = M.filter(r => r.dec != null), difM = conDec.filter(r => Math.abs(r.dif) >= 1).length;
    return `<section class="aud-card"><h3>IVA y libros de la SAT</h3><p class="m-texto-suave">Ventas por tratamiento y compras por el uso que tienen: débito, crédito acreditable con proporción si hay operaciones mixtas, remanente, y lo declarado mes a mes. Son cálculos de referencia: confirma la exención de cada producto y el régimen del cliente con la ley vigente.</p>
        <div class="aud-acc">${ed && !lk ? `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-im-erp title="${E0 ? 'Vuelve a traer' : 'Trae'} del ERP las facturas de venta y compra del año y las declaraciones de IVA">${E0 ? 'Actualizar' : 'Traer'} del ERP</button>` : ''}</div>${E0 ? `<p class="m-texto-suave">Del ERP el ${esc(fdl(String(E0.en).slice(0, 10)))}: ${E0.nv} ${E0.nv === 1 ? 'documento' : 'documentos'} de venta y ${E0.nc} de compra de ${esc(Z.a.anio)}, ${(E0.decl || []).filter(x => /^IVA/.test(x.k)).length} declaraciones de IVA.${sinDocs ? ' <b>El ERP no tiene facturas de este año: importa los libros de la SAT.</b>' : ''}</p>` : '<p class="m-texto-suave">Trae del ERP las facturas del año y lo declarado. Si el cliente no está en Compras y ventas, importa los libros de la SAT.</p>'}</section>
      ${c ? `<div class="aud-kpis">${kpi('Ventas gravadas', Q(c.Vg), 'Base de IVA')}${kpi('Exentas y exportación', Q(r2(c.Ve + c.Vx)), 'Exentas ' + Q(c.Ve) + ' · exportación ' + Q(c.Vx))}${kpi('Débito fiscal', Q(c.debCalc), peq ? 'No aplica' : fmt(num(D.tasa)) + ' % de las gravadas')}${kpi('Crédito acreditable', peq ? '—' : Q(c.acred), 'Proporción ' + fmt(c.prop * 100) + ' %')}${kpi('IVA no acreditable', peq ? '—' : Q(c.noAcred), 'Va al costo o gasto')}${kpi(c.rem > 0 ? 'Remanente de crédito' : 'IVA a pagar del año', Q(c.rem > 0 ? c.rem : c.aPagar), peq ? fmt(num(D.tPeq)) + ' % de las ventas' : 'Después de remanente y retenciones')}</div>
      <section class="aud-card"><h3>Cálculo del IVA del ejercicio</h3><div class="aud-im-tb">${fila('Ventas gravadas', c.Vg)}${fila('Ventas exentas', c.Ve)}${fila('Exportaciones', c.Vx)}${c.Vn ? fila('Operaciones no afectas', c.Vn) : ''}${fila('Total de ventas', c.Vt, { b: 1 })}${peq ? fila('Impuesto como pequeño contribuyente (' + fmt(num(D.tPeq)) + ' %)', c.impPeq, { b: 1 }) : fila('Débito fiscal (' + fmt(num(D.tasa)) + ' % de ventas gravadas)', c.debCalc) + fila('(−) Crédito en compras para operaciones gravadas', -c.cg, { s: 1 }) + fila('(−) Crédito en compras de uso mixto (' + fmt(c.prop * 100) + ' %)', -c.cmAcred, { s: 1 }) + fila('(−) Remanente del período anterior', -num(D.remAnt), { s: 1 }) + fila('(−) Retenciones de IVA recibidas', -num(D.retRec), { s: 1 }) + fila(c.rem > 0 ? 'Remanente de crédito a favor' : 'IVA a pagar', c.rem > 0 ? c.rem : c.aPagar, { b: 1 }) + fila('IVA de compras que no se acredita', c.noAcred, { s: 1 })}${c.ing != null ? fila('Ingresos del estado de resultados (según auditoría)', c.ing, { s: 1 }) + fila('Diferencia contra las ventas', c.difIng, { s: 1, cls: Math.abs(c.difIng) >= 1 ? 'aud-ce-mal' : '' }) : ''}</div>
        ${!peq && c.alGasto >= 1 ? callout('medio', `Hay <b>${Q(c.alGasto)}</b> de IVA de compras para operaciones exentas o de uso mixto que no es crédito fiscal.`) + btnAj(S, D, 'iva', 'Proponer pasar ' + Q(c.alGasto) + ' al gasto', !ed || lk) : ''}</section>
      <section class="aud-card"><h3>Revisión automática</h3>${O.length ? O.map(o => callout(o.n, esc(o.t))).join('') : '<p class="m-texto-suave">Sin observaciones con los datos de la hoja.</p>'}</section>` : ''}
      <section class="aud-card"><h3>Mes a mes</h3><p class="m-texto-suave">${peq ? 'El impuesto del mes es el porcentaje sobre las ventas.' : 'El IVA del mes es débito menos crédito menos el remanente que viene del mes anterior.'} «Declarado» es el impuesto de la declaración del ERP (con sus retenciones). ${conDec.length ? (difM ? `<b>${difM} ${difM === 1 ? 'mes no cuadra' : 'meses no cuadran'} con lo declarado.</b>` : 'Lo declarado cuadra con el cálculo.') : ''}</p>
        <div class="aud-im-ms"><div class="aud-im-m aud-im-mh"><b>Mes</b><span class="n">Ventas</span><span class="n">Débito</span><span class="n">Crédito</span><span class="n">IVA del mes</span><span class="n">Declarado</span><span class="n">Diferencia</span></div>${mesH}<div class="aud-im-m aud-im-mt"><b>Total</b><span class="n" data-t="Ventas">${fmt(tm('vt'))}</span><span class="n" data-t="Débito">${peq ? '—' : fmt(tm('deb'))}</span><span class="n" data-t="Crédito">${peq ? '—' : fmt(tm('cre'))}</span><span class="n" data-t="IVA del mes">${fmt(tm('calc'))}</span><span class="n" data-t="Declarado">${conDec.length ? fmt(tm('dec')) : '—'}</span><span class="n" data-t="Diferencia">${conDec.length ? fmt(r2(conDec.reduce((s, r) => s + r.dif, 0))) : '—'}</span></div></div></section>
      ${!peq && prov.length ? `<section class="aud-card"><h3>Proveedores: ¿para qué operación se compró?</h3><p class="m-texto-suave">Los que más pesan. Los demás se toman como «operaciones gravadas». Esto decide cuánto IVA se acredita.</p>${prov.length > 12 ? '<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar proveedor</span><input type="search" data-im-q placeholder="Proveedor o NIT" value=""></label><small data-im-cnt></small></div>' : ''}<div class="aud-im-pvs">${prov.map(p => `<div class="aud-im-pv"><span><b>${esc(p.nom)}</b><small>${esc(p.nit)} · ${p.n} ${p.n === 1 ? 'documento' : 'documentos'}</small></span><span class="n" data-t="Base">${fmt(p.b)}</span><span class="n" data-t="IVA">${fmt(p.i)}</span><label class="erp-campo"><span class="sr-only">Uso</span><select data-im-pu="${esc(p.nit)}" ${dis}>${Object.entries(IVA_U).map(([k, l]) => `<option value="${k}" ${(D.prov[p.nit] || 'g') === k ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label></div>`).join('')}</div></section>` : ''}
      ${verLib ? `<section class="aud-card"><h3>Libros de la SAT</h3><p class="m-texto-suave">Para clientes que no están en Compras y ventas del ERP. Se resumen por mes y se buscan repetidos, documentos sin NIT, IVA mal calculado y fechas fuera del ejercicio.</p><div class="aud-im-libs">${libB('v', 'Libro de ventas')}${libB('c', 'Libro de compras')}</div>${(L.v || L.c) && ed && !lk ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-libapl title="Rehace el cálculo del IVA con los libros de la SAT importados; solo cuando el ERP no tiene facturas del año">Usar los libros en el cálculo</button></div>' : ''}</section>` : ''}
      <section class="aud-card"><h3>Ventas del cálculo</h3><div class="aud-im-lns">${D.ventas.map((x, i) => lin(x, i, 'ventas')).join('') || '<p class="m-texto-suave">Sin líneas: tráelas del ERP, de los libros o agrégalas.</p>'}</div>${ed && !lk ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-ladd="ventas" title="Agrega una línea de venta en blanco al cálculo">＋ Agregar venta</button></div>' : ''}</section>
      <section class="aud-card"><h3>Compras del cálculo</h3><div class="aud-im-lns">${D.compras.map((x, i) => lin(x, i, 'compras')).join('') || '<p class="m-texto-suave">Sin líneas.</p>'}</div>${ed && !lk ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-ladd="compras" title="Agrega una línea de compra o gasto en blanco al cálculo">＋ Agregar compra o gasto</button></div>' : ''}</section>
      ${plegado('Parámetros', parResV(D), `<div class="aud-cn-meta">${lista('iva.regimen', D.regimen, [['general', 'General (12 %)'], ['pequeno', 'Pequeño contribuyente']], 'Régimen del IVA', dis)}${campo('iva.tasa', D.tasa, 'Tasa general (%)', { dis })}${peq ? campo('iva.tPeq', D.tPeq, 'Pequeño contribuyente (%)', { dis }) : campo('iva.remAnt', D.remAnt, 'Remanente de crédito del año anterior', { dis }) + campo('iva.retRec', D.retRec, 'Retenciones de IVA recibidas', { dis, ayuda: E0 ? 'Del ERP: ' + Q(r2((E0.decl || []).filter(x => x.k === 'IVA').reduce((s, x) => s + x.ret, 0))) : '' })}</div>`)}`;
  }

  function htmlPlan(S, P, ed, lk, dis) {
    const T = P.t, R = pCalc(S), K = cifras(S), E0 = P.erp, q = nrm(Z.q || ''), L = P.emp.map((e, i) => [e, i]).filter(([e]) => !q || nrm(e.n + ' ' + e.cargo).includes(q)), N = Z.n;
    const prov = (l, k, cc) => { const r = pReg(S, k), d = r2(cc - r); return `<div class="aud-im-pr"><b>${l}</b><span class="n" data-t="Calculado">${fmt(cc)}</span>${campo('plan.reg.' + k, num(P.reg[k]) ? P.reg[k] : '', 'Registrado', { dis, ph: fmt(r) })}<span class="n ${d >= 1 ? 'aud-ce-mal' : ''}" data-t="Falta registrar">${fmt(d)}</span>${d >= 1 ? btnAj(S, P, 'pl-' + k, 'Proponer ' + Q(d), !ed || lk) : '<span></span>'}</div>`; };
    const emp = L.slice(0, N).map(([e, i]) => { const b = 'plan.emp.' + i; return `<div class="aud-im-e"><label class="erp-campo aud-im-en"><span>Nombre</span><input data-im-f="${b}.n" value="${esc(e.n || '')}" ${dis}></label>${campo(b + '.cargo', e.cargo, 'Cargo', { n: false, dis })}<label class="erp-campo"><span>Ingreso</span><input type="date" data-im-f="${b}.ingreso" value="${esc(e.ingreso || '')}" ${dis}></label><label class="erp-campo"><span>Egreso</span><input type="date" data-im-f="${b}.egreso" value="${esc(e.egreso || '')}" ${dis}></label>${campo(b + '.sal', e.sal, 'Sueldo mensual', { dis })}${campo(b + '.bonif', e.bonif, 'Bonificación', { dis, ph: fmt(num(T.bonif)) })}${campo(b + '.vac', e.vac, 'Vacaciones', { dis, ph: '0 días' })}<label class="erp-ficha-si aud-im-ig"><input type="checkbox" data-im-chk="${b}.igss" ${e.igss !== false ? 'checked' : ''} ${dis}><span>IGSS</span></label>${ed && !lk ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-pdel="${i}" aria-label="Quitar a ${esc(e.n || 'este empleado')}">Quitar</button>` : ''}</div>`; }).join('');
    const sc = K ? K.sueldos : null;
    return `<section class="aud-card"><h3>Planilla y prestaciones</h3><p class="m-texto-suave">Recalcula cuotas, bono 14, aguinaldo, indemnización y vacaciones con los sueldos y los compara con lo pagado y lo registrado. Los porcentajes se pueden cambiar; confirma con la ley y los acuerdos vigentes.</p>
        <div class="aud-acc">${ed && !lk ? `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-im-erp title="${E0 ? 'Vuelve a traer' : 'Trae'} de Planillas del ERP los empleados y lo pagado en el año">${E0 ? 'Actualizar' : 'Traer'} de Planillas del ERP</button>` : ''}</div>${E0 ? `<p class="m-texto-suave">De Planillas del ERP el ${esc(fdl(String(E0.en).slice(0, 10)))}: ${E0.trab} ${E0.trab === 1 ? 'trabajador' : 'trabajadores'} y ${E0.planillas} ${E0.planillas === 1 ? 'planilla' : 'planillas'} de ${esc(Z.a.anio)}${E0.finiquitos ? ', ' + E0.finiquitos + ' finiquitos' : ''}.${!E0.trab ? ' <b>El ERP no tiene planilla de este cliente: importa el Excel en «Más».</b>' : ''}</p>` : P.archivo ? `<p class="m-texto-suave">Empleados del archivo «${esc(P.archivo.nombre)}» (${esc(fdl(String(P.archivo.en).slice(0, 10)))}).</p>` : '<p class="m-texto-suave">Trae los empleados de Planillas del ERP. Si la planilla no la llevamos, impórtala de Excel en «Más».</p>'}</section>
      <div class="aud-kpis">${kpi('Sueldos del ejercicio', Q(R.sueldos), 'Calculado con ' + R.n + ' ' + (R.n === 1 ? 'empleado' : 'empleados'))}${kpi('Cuotas patronales', Q(r2(R.igssP + R.irtra + R.intecap)), 'IGSS ' + Q(R.igssP) + ' · IRTRA ' + Q(R.irtra) + ' · INTECAP ' + Q(R.intecap))}${kpi('Observaciones', String(R.sinIgss + R.bajoMin), R.sinIgss + ' sin IGSS · ' + R.bajoMin + ' bajo el mínimo', R.sinIgss + R.bajoMin ? 'aud-ce-mal' : 'aud-ce-ok')}</div>
      <section class="aud-card"><h3>Sueldos: cálculo, planilla y contabilidad</h3><div class="aud-im-tb">${fila('Sueldos calculados con los empleados', R.sueldos)}${E0 ? fila('Sueldos pagados en Planillas del ERP', E0.sueldos) : ''}${fila('Sueldos en la contabilidad (según auditoría)', sc, { s: sc == null })}${E0 && sc != null ? fila('Diferencia planilla contra contabilidad', r2(E0.sueldos - sc), { b: 1, cls: Math.abs(E0.sueldos - sc) >= 1 ? 'aud-ce-mal' : 'aud-ce-ok' }) : ''}${E0 ? fila('IGSS laboral descontado en planillas', E0.igssL, { s: 1 }) + fila('IGSS laboral calculado', R.igssL, { s: 1 }) + fila('Bonificación incentivo pagada', E0.bonif, { s: 1 }) + fila('Bono 14 pagado en el año', E0.b14, { s: 1 }) + fila('Aguinaldo pagado en el año', E0.agui, { s: 1 }) : ''}</div></section>
      <section class="aud-card"><h3>Provisiones al ${esc(fdl(Z.a.anio + '-12-31'))}</h3><p class="m-texto-suave">Si «Registrado» se deja vacío, se toma de las cuentas de pasivo laborales (CC) con ese nombre.</p><div class="aud-im-prs"><div class="aud-im-pr aud-im-mh"><b>Concepto</b><span class="n">Calculado</span><span>Registrado</span><span class="n">Falta registrar</span><span></span></div>${prov('Bono 14', 'b14', R.b14)}${prov('Aguinaldo', 'agui', R.agui)}${prov('Indemnización', 'ind', R.ind)}${prov('Vacaciones', 'vac', R.vac)}${prov('Cuotas IGSS por pagar (un mes)', 'igssPag', R.mesIgss)}</div></section>
      <section class="aud-card"><h3>Empleados (${P.emp.length})</h3>${P.emp.length > 10 ? `<div class="aud-es-bus"><label class="erp-buscar-local"><span class="sr-only">Buscar empleado</span><input type="search" data-im-pq placeholder="Nombre o cargo" value="${esc(Z.q || '')}"></label><small>${q ? L.length + ' de ' + P.emp.length : ''}</small></div>` : ''}<div class="aud-im-es">${emp || '<p class="m-texto-suave">Sin empleados.</p>'}</div>${L.length > N ? `<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-mas title="Muestra los siguientes empleados de la lista">Mostrar ${Math.min(200, L.length - N)} más</button></div>` : ''}${ed && !lk ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-padd title="Agrega un empleado en blanco a la lista">＋ Agregar empleado</button></div>' : ''}</section>
      ${plegado('Porcentajes', parResP(T), `<div class="aud-cn-meta">${campo('plan.t.igssL', T.igssL, 'IGSS laboral %', { dis })}${campo('plan.t.igssP', T.igssP, 'IGSS patronal %', { dis })}${campo('plan.t.irtra', T.irtra, 'IRTRA %', { dis })}${campo('plan.t.intecap', T.intecap, 'INTECAP %', { dis })}${campo('plan.t.bonif', T.bonif, 'Bonificación incentivo mensual (Q)', { dis })}${campo('plan.t.minimo', T.minimo, 'Salario mínimo mensual (opcional)', { dis })}${campo('plan.t.provInd', T.provInd, 'Provisión de indemnización (%)', { dis })}</div>`)}`;
  }

  function preAjuste(S, k) {
    const K = cifras(S), F = fAse(S), D = vAse(S), P = pAse(S);
    if (k === 'isr') { const c = fCalc(S), d = c.dif, g = (K.isrC[0] || {}).cod || buscaCta(K, ['30'], /impuesto|isr/), p = buscaCta(K, ['DD'], /renta|\bisr\b/, /retenc/); return { H: F, letra: 'DD', concepto: 'Ajuste al ISR del ejercicio según el cálculo fiscal', lineas: d > 0 ? [{ cuenta: g, debe: d, haber: 0 }, { cuenta: p, debe: 0, haber: d }] : [{ cuenta: p, debe: -d, haber: 0 }, { cuenta: g, debe: 0, haber: -d }] }; }
    if (k === 'res') { const c = fCalc(S); return { H: F, letra: 'EE', concepto: 'Reserva legal del ejercicio (' + fmt(num(F.tReserva)) + ' % de la utilidad neta)', lineas: [{ cuenta: buscaCta(K, ['EE'], /utilidad|resultado|ganancia/, /reserva/), debe: c.res, haber: 0 }, { cuenta: buscaCta(K, ['EE'], /reserva legal/), debe: 0, haber: c.res }] }; }
    if (k === 'iva') { const c = vCalc(S), cr = buscaCta(K, ['C', 'F', 'DD'], /credito fiscal|iva por cobrar|iva/, /debito|por pagar/), y = K && K.X.find(z => z.cod === cr); return { H: D, letra: (y && y.letra) || 'DD', concepto: 'IVA de compras sin derecho a crédito fiscal al gasto', lineas: [{ cuenta: buscaCta(K, ['30', '20'], /no deducib/), debe: c.alGasto, haber: 0 }, { cuenta: cr, debe: 0, haber: c.alGasto }] }; }
    const t = k.slice(3), R = pCalc(S), cc = { b14: R.b14, agui: R.agui, ind: R.ind, vac: R.vac, igssPag: R.mesIgss }[t], d = r2(cc - pReg(S, t)), nom = { b14: 'bono 14', agui: 'aguinaldo', ind: 'indemnización', vac: 'vacaciones', igssPag: 'cuotas del IGSS' }[t];
    return { H: P, letra: 'CC', concepto: 'Provisión de ' + nom + ' al cierre según el cálculo de planilla', lineas: [{ cuenta: buscaCta(K, ['30', '20'], REG_PL[t]), debe: d, haber: 0 }, { cuenta: buscaCta(K, ['CC'], REG_PL[t]), debe: 0, haber: d }] };
  }
  function proponer(cn, k) {
    const S = Z.S, K = cifras(S); if (!K) { A.aviso('Sin balanza no hay cuentas para la partida.'); return; }
    const o = preAjuste(S, k), X = K.X, sum = (L, f) => r2(L.reduce((s, x) => s + num(x[f]), 0));
    const ops = v => `<option value="">— Cuenta —</option>` + X.map(y => `<option value="${esc(y.cod)}" ${String(v) === y.cod ? 'selected' : ''}>${esc(y.cod + ' · ' + y.nom)}</option>`).join('');
    const lin = (l, i) => `<div class="aud-ce-ln" data-im-li="${i}"><label class="erp-campo"><span>Cuenta</span><select data-im-lc>${ops(l.cuenta)}</select></label><label class="erp-campo"><span>Debe</span><input inputmode="decimal" data-im-ld value="${num(l.debe) ? r2(l.debe) : ''}"></label><label class="erp-campo"><span>Haber</span><input inputmode="decimal" data-im-lh value="${num(l.haber) ? r2(l.haber) : ''}"></label></div>`;
    const h = A.abrirHoja('Proponer ajuste', `<div class="erp-hoja-cuerpo"><p class="m-texto-suave">Va como ajuste propuesto en la sumaria ${esc(o.letra)} y se aprueba en 04 Revisión. Revisa las cuentas antes de proponer.</p><div class="aud-cn-meta"><label class="erp-campo aud-cn-ancho"><span>Concepto</span><input data-im-pc value="${esc(o.concepto)}"></label></div><div data-im-pls>${o.lineas.map(lin).join('')}</div><div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-im-lmas title="Agrega una línea más a la partida">＋ Línea</button></div><p class="m-texto-suave" data-im-ps></p></div>`, '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-im-pok title="Guarda la partida como ajuste propuesto en la sumaria; se aprueba en 04 Revisión">Proponer</button>');
    const leer = () => [...h.querySelectorAll('[data-im-li]')].map(d => ({ cuenta: d.querySelector('[data-im-lc]').value, ref: o.letra, debe: r2(num(d.querySelector('[data-im-ld]').value)), haber: r2(num(d.querySelector('[data-im-lh]').value)) })).filter(l => l.cuenta && (l.debe || l.haber));
    const suma = () => { const ls = leer(), d = sum(ls, 'debe'), hh = sum(ls, 'haber'); h.querySelector('[data-im-ps]').textContent = `Debe ${Q(d)} · Haber ${Q(hh)}${Math.abs(d - hh) > 0.004 ? ' · no cuadra por ' + Q(r2(d - hh)) : ' · cuadra'}`; };
    h.addEventListener('input', suma); h.addEventListener('change', suma); suma();
    h.querySelector('[data-im-lmas]').addEventListener('click', () => { const w = h.querySelector('[data-im-pls]'); w.insertAdjacentHTML('beforeend', lin({ cuenta: '', debe: 0, haber: 0 }, w.children.length)); });
    h.querySelector('[data-im-pok]').addEventListener('click', async ev => {
      const ls = leer(), d = sum(ls, 'debe'), hh = sum(ls, 'haber'), conc = h.querySelector('[data-im-pc]').value.trim();
      if (ls.length < 2) { A.aviso('Pon al menos dos líneas con cuenta y monto.'); return; }
      if (Math.abs(d - hh) > 0.004) { A.aviso('La partida no cuadra: el debe y el haber deben ser iguales.'); return; }
      if (!conc) { A.aviso('Escribe el concepto.'); return; }
      ev.currentTarget.disabled = true; S.partidas = S.partidas || [];
      const n = S.partidas.reduce((m, x) => Math.max(m, Number(x.n) || 0), 0) + 1, id = 'pa' + Date.now().toString(36);
      S.partidas.push({ id, n, fecha: new Date().toISOString().slice(0, 10), tipo: 'ajuste', concepto: conc, estado: 'propuesta', autor: yoMail(), aprobo: '', origen: o.letra, lineas: ls });
      o.H.aj = o.H.aj || {}; o.H.aj[k] = id;
      if (await enCola()) { h.querySelector('[data-cerrar]').click(); A.aviso(`Ajuste ${n} propuesto en la sumaria ${o.letra}. Se aprueba en la 04.`); quieto(cn, () => dibujar(cn)); }
      else ev.currentTarget.disabled = false;
    });
  }

  function poner(S, ruta, v) { const p = ruta.split('.'); let o = S; for (let i = 0; i < p.length - 1; i++) { const k = /^\d+$/.test(p[i]) ? +p[i] : p[i]; if (o[k] == null) o[k] = {}; o = o[k]; } o[p[p.length - 1]] = v; }
  function enlazar(cn) {
    const redib = () => quieto(cn, () => dibujar(cn)), S = Z.S, h = HOJAS[Z.vista], H = hoja(S, h.k), raiz = cn.querySelector('.aud-im');
    raiz.addEventListener('toggle', ev => { if (ev.target.matches && ev.target.matches('[data-im-par]')) Z.parAb = Object.assign(Z.parAb || {}, { [Z.vista]: ev.target.open }); }, true);
    raiz.addEventListener('input', ev => { const t = ev.target, d = t.dataset;
      if (d.imF !== undefined && t.tagName !== 'SELECT') { poner(S, d.imF, d.imN !== undefined ? t.value.trim() : t.value); despues(); return; }
      if (d.imQ !== undefined) { const q = nrm(t.value.trim()); let n = 0; cn.querySelectorAll('.aud-im-pv').forEach(r => { const ok = !q || nrm(r.textContent).includes(q); r.hidden = !ok; if (ok) n++; }); const c = cn.querySelector('[data-im-cnt]'); if (c) c.textContent = q ? n + ' de ' + cn.querySelectorAll('.aud-im-pv').length : ''; return; }
      if (d.imPq !== undefined) { clearTimeout(Z.tq); Z.tq = setTimeout(() => { Z.q = t.value; Z.n = 50; redib(); const i = cn.querySelector('[data-im-pq]'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 250); } });
    raiz.addEventListener('change', async ev => { const t = ev.target, d = t.dataset;
      if (d.imF !== undefined) { poner(S, d.imF, d.imN !== undefined ? t.value.trim() : t.value); clearTimeout(Z.tm); if (await enCola()) redib(); return; }
      if (d.imChk !== undefined) { poner(S, d.imChk, t.checked); if (await enCola()) redib(); return; }
      if (d.imPu !== undefined) { const D = vAse(S); if (t.value === 'g') delete D.prov[d.imPu]; else D.prov[d.imPu] = t.value; vAplicar(S); if (await enCola()) redib(); } });
    raiz.addEventListener('click', async ev => {
      const b = ev.target.closest('button'); if (!b || !raiz.contains(b)) return; const ds = b.dataset;
      if ('imErp' in ds) { b.disabled = true; try { await traerERP(); if (await enCola()) { A.aviso(h.k === 'plan' ? 'Planilla traída del ERP.' : h.k === 'iva' ? 'IVA traído del ERP.' : 'Declaraciones traídas del ERP.'); redib(); } } catch (x) { A.aviso('No se pudo traer del ERP: ' + (x.message || x), 9000); } if (b.isConnected) b.disabled = false; return; }
      if ('imUsar' in ds) { const de = fDelERP(H, Z.a.anio); H.pagosTrim = de.pagos; H.retenciones = de.ret; if (H.regimen !== 'simplificado') H.isoAcred = de.iso; if (await enCola()) redib(); return; }
      if (ds.imAj) { proponer(cn, ds.imAj); return; }
      if (ds.imLadd) { H[ds.imLadd].push(ds.imLadd === 'ventas' ? { c: '', t: 'g', base: 0, iva: 0 } : { c: '', u: 'g', base: 0, iva: 0 }); if (await enCola()) redib(); return; }
      if (ds.imLdel) { const [t, i] = ds.imLdel.split('|'); H[t].splice(+i, 1); if (await enCola()) redib(); return; }
      if (ds.imLib) { archivo('.xlsx,.xls,.ods,.csv,.txt', async f => { const R = leerLibro(await C().leerTablaArchivo(f), ds.imLib, f.name, Z.a.anio); S.ivaLib = S.ivaLib || {}; S.ivaLib[ds.imLib] = R; if (await enCola()) { A.aviso(`${R.n} documentos leídos de «${f.name}».`); redib(); } }); return; }
      if (ds.imLibdel) { delete S.ivaLib[ds.imLibdel]; if (await enCola()) redib(); return; }
      if ('imLibapl' in ds) { const D = vAse(S); if (D.erp && (D.erp.nv || D.erp.nc)) { A.aviso('Esta hoja ya usa las facturas del ERP: los libros solo se usan cuando el ERP no tiene facturas del año.', 8000); return; } vAplicar(S); if (await enCola()) { A.aviso('Cálculo de IVA actualizado con los libros de la SAT.'); redib(); } return; }
      if ('imLibab' in ds) { Z.libAb = true; redib(); const s = [...cn.querySelectorAll('h3')].find(x => /Libros de la SAT/.test(x.textContent)); if (s) s.scrollIntoView({ block: 'start' }); return; }
      if ('imPimp' in ds) { archivo('.xlsx,.xls,.ods,.csv,.txt', async f => { const go = async () => { pDeArchivo(pAse(S), await C().leerTablaArchivo(f), f.name); if (await enCola()) { A.aviso(pAse(S).emp.length + ' empleados leídos de «' + f.name + '».'); redib(); } }; if (pAse(S).emp.length) A.confirmar('¿Reemplazar los empleados?', `Se cambian los ${pAse(S).emp.length} empleados de la hoja por los del archivo. Queda en el historial de la auditoría.`, 'Reemplazar', go); else await go(); }); return; }
      if ('imPadd' in ds) { pAse(S).emp.push({ n: '', cargo: '', ingreso: '', egreso: '', sal: 0, bonif: '', vac: 0, igss: true }); if (await enCola()) redib(); return; }
      if (ds.imPdel !== undefined) { pAse(S).emp.splice(+ds.imPdel, 1); if (await enCola()) redib(); return; }
      if ('imMas' in ds) { Z.n += 200; redib(); return; }
      if (ds.imFirmar) { const f = ds.imFirmar, go = async () => { H.firmas = H.firmas || {}; H.firmas[f] = { nombre: (A.S.yo && A.S.yo.usuario) || A.iniciales(), email: yoMail(), en: new Date().toISOString() }; if (await enCola()) { A.aviso(f === 'autorizo' ? 'Autorizada: queda cerrada.' : 'Firmado.'); redib(); } }; if (f === 'autorizo') A.confirmar('¿Autorizar la hoja?', 'Queda cerrada hasta que Administración la reabra.', 'Autorizar', go); else go(); return; }
      if (ds.imQuitar) { delete H.firmas[ds.imQuitar]; if (await enCola()) redib(); return; }
      if ('imReabrir' in ds) { A.confirmar('¿Reabrir la hoja?', 'Se quita la firma de autorización. Queda en el historial.', 'Reabrir', async () => { delete H.firmas.autorizo; if (await enCola()) redib(); }); return; }
      if ('imPdf' in ds) { b.disabled = true; await guardarPapel(cn); if (b.isConnected) b.disabled = false; return; }
      if ('imVer' in ds) { if (H.papel && window.MonterrosoAudLegal) window.MonterrosoAudLegal.verDoc(H.papel); }
    });
  }
  function archivo(acc, fn) { const i = document.createElement('input'); i.type = 'file'; i.accept = acc; i.onchange = async () => { const f = i.files[0]; if (!f) return; try { await fn(f); } catch (er) { A.aviso('No se pudo leer el archivo: ' + (er.message || er), 9000); } }; i.click(); }
  async function traerERP() {
    const S = Z.S, k = HOJAS[Z.vista].k, c = cli(); if (!c) throw new Error('esta auditoría no está ligada a un cliente del ERP');
    if (k === 'plan') { if (!A.salariosERP) throw new Error('falta la conexión con Planillas'); pDeERP(pAse(S), await A.salariosERP(c, Z.a.anio), Number(Z.a.anio)); return; }
    if (!A.impERP) throw new Error('falta la conexión con el ERP'); const r = await A.impERP(c, Z.a.anio);
    if (k === 'fiscal') { const F = fAse(S); F.erp = { en: new Date().toISOString(), por: A.iniciales(), decl: r.decl, regimen: r.regimen }; return; }
    const D = vAse(S); D.erp = vDeERP(r); if (!D.retRec) { const rt = r2(r.decl.filter(x => x.k === 'IVA' && x.mes.startsWith(Z.a.anio + '-')).reduce((s, x) => s + x.ret, 0)); if (rt) D.retRec = rt; } if (r.decl.some(x => x.k === 'IVA_PEQ') && !r.decl.some(x => x.k === 'IVA')) D.regimen = 'pequeno'; vAplicar(S);
  }

  const corto = a => { const cl = A.cliDe(a.cliente_id), s = (cl && (cl.nombre_simplificado || A.nombreCli(cl))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); return (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); };
  const tb = L => `<table><tbody>${L.filter(Boolean).map(([t, v, b]) => `<tr><td>${b ? '<b>' + t + '</b>' : t}</td><td class="n">${b ? '<b>' + Q(v) + '</b>' : Q(v)}</td></tr>`).join('')}</tbody></table>`;
  function htmlPapel(S) {
    const a = Z.a, h = HOJAS[Z.vista], H = hoja(S, h.k);
    let cu = '';
    if (h.k === 'fiscal') { const c = fCalc(S); if (c) { const K = c.K, F = c.F, simp = F.regimen === 'simplificado'; cu = `<p>Régimen: ${simp ? 'opcional simplificado sobre ingresos' : 'sobre las utilidades de actividades lucrativas'}.</p><h2>Conciliación fiscal</h2>${tb([['Utilidad contable antes de impuesto (según auditoría)', K.uai], ['(+) Gastos no deducibles', c.gnd], num(F.otros) ? ['(+/−) Otros ajustes fiscales', num(F.otros)] : null, num(F.exentos) ? ['(−) Ingresos exentos o no afectos', -num(F.exentos)] : null, ['Renta imponible', c.renta, 1], ['Impuesto sobre la renta', c.isr, 1], ['(−) Pagos, retenciones e ISO acreditado', -(num(F.pagosTrim) + num(F.retenciones) + (simp ? 0 : num(F.isoAcred)))], ['ISR por pagar (a favor)', simp ? r2(c.isr - num(F.pagosTrim) - num(F.retenciones)) : c.aPagar, 1], ['ISR registrado en resultados', K.imp], ['Diferencia', c.dif, 1]])}<h2>Reserva legal</h2>${tb([['Utilidad neta', c.neta], ['Reserva legal del ejercicio', c.res, 1], ['Reserva legal en la balanza', K.reserva]])}<h2>Impuesto de solidaridad</h2>${tb([['Activo según auditoría', K.act], ['Ingresos del ejercicio', K.ing], ['ISO anual estimado', c.iso, 1]])}`; } }
    else if (h.k === 'iva') { const c = vCalc(S), M = vMeses(S); cu = (c ? `<h2>Cálculo del IVA del ejercicio</h2>${tb([['Ventas gravadas', c.Vg], ['Ventas exentas', c.Ve], ['Exportaciones', c.Vx], ['Total de ventas', c.Vt, 1], ['Débito fiscal', c.debCalc], ['(−) Crédito acreditable', -c.acred], ['(−) Remanente anterior y retenciones', -(num(H.remAnt) + num(H.retRec))], [c.rem > 0 ? 'Remanente de crédito' : 'IVA a pagar', c.rem > 0 ? c.rem : c.aPagar, 1], ['IVA no acreditable', c.noAcred], c.ing != null ? ['Diferencia contra los ingresos del estado de resultados', c.difIng] : null])}<h2>Revisión</h2>${vObs(c).map(o => `<p>${esc(o.t)}</p>`).join('') || '<p>Sin observaciones.</p>'}` : '') + `<h2>Mes a mes</h2><table><thead><tr><th>Mes</th><th class="n">Ventas</th><th class="n">Débito</th><th class="n">Crédito</th><th class="n">IVA del mes</th><th class="n">Declarado</th><th class="n">Diferencia</th></tr></thead><tbody>${M.map(r => `<tr><td>${esc(r.m)}</td><td class="n">${fmt(r.vt)}</td><td class="n">${fmt(r.deb)}</td><td class="n">${fmt(r.cre)}</td><td class="n">${fmt(r.calc)}</td><td class="n">${r.dec == null ? '—' : fmt(r.dec)}</td><td class="n">${r.dif == null ? '—' : fmt(r.dif)}</td></tr>`).join('')}</tbody></table>`; }
    else { const R = pCalc(S), P = H, E0 = P.erp, K = cifras(S); cu = `<h2>Sueldos y cuotas</h2>${tb([['Sueldos calculados (' + R.n + ' empleados)', R.sueldos], E0 ? ['Sueldos pagados en Planillas del ERP', E0.sueldos] : null, K ? ['Sueldos en la contabilidad', K.sueldos] : null, ['IGSS patronal', R.igssP], ['IRTRA', R.irtra], ['INTECAP', R.intecap]])}<h2>Provisiones al cierre</h2><table><thead><tr><th>Concepto</th><th class="n">Calculado</th><th class="n">Registrado</th><th class="n">Falta registrar</th></tr></thead><tbody>${[['Bono 14', 'b14', R.b14], ['Aguinaldo', 'agui', R.agui], ['Indemnización', 'ind', R.ind], ['Vacaciones', 'vac', R.vac], ['Cuotas IGSS por pagar', 'igssPag', R.mesIgss]].map(([t, k, v]) => { const r = pReg(S, k); return `<tr><td>${t}</td><td class="n">${Q(v)}</td><td class="n">${Q(r)}</td><td class="n">${Q(r2(v - r))}</td></tr>`; }).join('')}</tbody></table><h2>Empleados</h2><table><thead><tr><th>Nombre</th><th style="width:70px">Ingreso</th><th style="width:70px">Egreso</th><th class="n" style="width:80px">Sueldo</th><th style="width:40px">IGSS</th></tr></thead><tbody>${P.emp.map(e => `<tr><td>${esc(e.n || '')}${e.cargo ? ' · ' + esc(e.cargo) : ''}</td><td>${esc(fdl(e.ingreso))}</td><td>${esc(fdl(e.egreso))}</td><td class="n">${Q(num(e.sal))}</td><td>${e.igss === false ? 'No' : 'Sí'}</td></tr>`).join('')}</tbody></table>`; }
    const fir = FIRMAS.map(([f, t]) => { const z = firmaDe(H, f); return `<div><small>${t}</small><b>${z ? esc(z.nombre) : '&nbsp;'}</b><small>${z ? esc(fdl(String(z.en).slice(0, 10))) : ''}</small></div>`; }).join('');
    return `<div class="m-doc aud-mt-doc"><header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>${esc(h.t.toUpperCase())}</h1><p>${esc(a.entidad)} · período terminado el ${esc(fdl(a.anio + '-12-31'))} · Referencia de P/T: ${esc(h.ref)}</p></div></header>${cu}<h2>Observaciones</h2><p>${esc(H.obs || '—')}</p><h2>Conclusión</h2><p>${esc(H.conclusion || '—')}</p><div class="aud-mt-dfi aud-cn-dfi">${fir}</div><p class="aud-mt-pie">Auditores & Consultores MONTERROSO · cálculos de referencia</p></div>`;
  }
  async function guardarPapel(cn) {
    const a = Z.a, h = HOJAS[Z.vista], H = hoja(Z.S, h.k); if (!a.carpeta) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    let caja = null;
    try {
      if (!window.html2canvas) await A.cargarScript('/app/lib/pdf-salida/html2canvas.min.js');
      if (!(window.jspdf && window.jspdf.jsPDF)) await A.cargarScript('/app/lib/pdf-salida/jspdf.umd.min.js');
      caja = document.createElement('div'); caja.className = 'aud-mt-fuera'; caja.innerHTML = htmlPapel(Z.S); document.body.appendChild(caja);
      await Promise.all([...caja.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
      const doc = caja.firstElementChild, top0 = doc.getBoundingClientRect().top, docH = doc.offsetHeight, docW = doc.offsetWidth;
      const marcas = [...new Set([...doc.querySelectorAll('tr, h2, .aud-mt-dfi')].map(x => Math.round(x.getBoundingClientRect().top - top0)))].sort((x, y) => x - y);
      const cv = await window.html2canvas(doc, { scale: 2, backgroundColor: '#ffffff', logging: false });
      const pdf = new window.jspdf.jsPDF({ unit: 'in', format: 'letter' }), W = 8.5, Hh = 11, M = 0.5, alto = cv.height * W / cv.width, k = cv.height / docH, p1 = docW * Hh / W, pN = docW * (Hh - 2 * M) / W;
      if (alto <= Hh) pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, W, alto);
      else {
        const cortes = [0], cap = () => cortes.length === 1 ? p1 - M * docW / W : pN; let ini = 0;
        while (docH - ini > cap()) { const lim = ini + cap(), x = marcas.filter(m => m > ini + 40 && m <= lim).pop() || Math.floor(lim); cortes.push(x); ini = x; }
        cortes.push(docH);
        for (let i = 0; i < cortes.length - 1; i++) { const y = Math.round(cortes[i] * k), hh = Math.round((cortes[i + 1] - cortes[i]) * k); if (hh <= 0) continue; const c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = hh; c2.getContext('2d').drawImage(cv, 0, y, cv.width, hh, 0, 0, cv.width, hh); if (i) pdf.addPage('letter'); pdf.addImage(c2.toDataURL('image/jpeg', 0.92), 'JPEG', 0, i ? M : 0, W, hh * W / cv.width); }
      }
      const d = new Date(), nombre = `${h.pdf} ${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.pdf`;
      const file = new File([pdf.output('blob')], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return; }
      const sub = a.carpeta.v === 2 ? h.dir : 'Originales', r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
      H.papel = Object.assign({}, r, { en: new Date().toISOString(), por: A.iniciales() });
      if (await enCola()) { A.aviso('Guardado en ' + (sub === 'Originales' ? 'Originales' : sub.split('/').pop()) + ': ' + r.nombre, 8000); quieto(cn, () => dibujar(cn)); }
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
    finally { if (caja) caja.remove(); }
  }
  function iniciar(api) { A = api; }
  return { iniciar, pintar, _Z: Z };
})();
