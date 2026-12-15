(() => {
  const cp = o => JSON.parse(JSON.stringify(o));
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { if (typeof v === 'number') return isFinite(v) ? v : 0; let t = String(v == null ? '' : v).trim().replace(/[Q\s]/g, ''); const neg = /^\(.*\)$/.test(t); t = t.replace(/[()]/g, '').replace(/,/g, ''); const n = Number(t); return isFinite(n) ? (neg ? -n : n) : 0; };
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const cuenta = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  const LET = [['A', 1, /caja|banco|efectivo|fondo/], ['B', 1, /inversion|plazo fijo|accion/], ['C', 1, /client|por cobrar|deudor|anticipo|prestamos? a |incobrab|estimacion/], ['D', 1, /inventario|mercaderia|materia prima|producto|existencia/], ['E', 1, /mobiliario|equipo|vehiculo|edificio|terreno|maquinaria|depreciacion|propiedad|planta|computo|herramienta|construcci|inmueble/], ['F', 1, /./], ['AA', 2, /proveedor|por pagar|acreedor/], ['BB', 2, /prestamo|obligaci|hipoteca|financ|credito|sobregiro/], ['CC', 2, /sueld|planilla|igss|irtra|intecap|indemniz|aguinaldo|bono|vacacion|prestacion|provision/], ['DD', 2, /iva|isr|impuesto|retencion|iso|timbre|sat/]];
  const clase = cod => +String(cod).replace(/\D/g, '').charAt(0) || 0;
  const letraDe = (cod, nom) => { const k = clase(cod), t = nrm(nom); if (k === 1) { for (const x of LET.filter(y => y[1] === 1 && y[0] !== 'F')) if (x[2].test(t)) return x[0]; return 'F'; } if (k === 2) { for (const z of ['CC', 'DD', 'BB', 'AA']) if (LET.find(y => y[0] === z)[2].test(t)) return z; return 'AA'; } if (k === 3) return 'EE'; if (k === 4) return '10'; if (k === 5 || k === 6) return '20'; if (k === 7 || k === 8) return '30'; return ''; };
  const ceds = d => Object.values((d && d.cedulas) || {}).filter(c => c && typeof c === 'object' && c.ref);
  const sumarias = d => ceds(d).filter(c => c.nivel === 'sumaria');
  const analiticas = d => ceds(d).filter(c => c.nivel === 'analitica');
  const muestras = d => ceds(d).filter(c => c.tipo === 'muestra');
  const usr = (d, u) => ((d && d.usuarios) || []).find(x => x && x.id === u) || null;
  const mail = (d, u) => { const x = usr(d, u); return x && x.email ? String(x.email).trim().toLowerCase() : ''; };
  const nombreU = (d, u) => { const x = usr(d, u); return x ? (x.nombre || x.ini || x.email || '') : ''; };
  const humano = (d, u) => { const x = usr(d, u); return !!u && u !== 'ia' && u !== 'vf' && !(x && x.rol === 'asistente'); };
  function firma1(d, f) {
    if (!f || typeof f !== 'object') return null;
    if (f.nombre) return Object.assign(cp(f), { nube: true });
    const x = usr(d, f.u);
    return { nombre: x ? (x.nombre || x.ini || x.email || 'Firmado en AuditOS') : 'Firmado en AuditOS', email: x && x.email ? String(x.email).trim().toLowerCase() : '', en: f.f || f.en || '', nube: true };
  }
  function firmas(d, F) { const o = {}; Object.entries(F || {}).forEach(([k, f]) => { const z = firma1(d, f); if (z) o[k] = z; }); return o; }
  const cerradaERP = h => !!(h && h.firmas && h.firmas.autorizo && !h.firmas.autorizo.nube);
  const autorizada = h => !!(h && h.firmas && h.firmas.autorizo);
  function balanzaDe(S, d) {
    const B = (S && S.balanza && (S.balanza.rows || []).length) ? S.balanza : (d && d.balanza && (d.balanza.rows || []).length ? d.balanza : null), M = new Map();
    if (B) B.rows.forEach(r => { const c = String(r.cod == null ? '' : r.cod).replace(/\s/g, ''); if (c) M.set(c, { cod: c, nom: r.nom || '' }); });
    return M;
  }
  const codDe = (M, v) => { const c = String(v == null ? '' : v).replace(/\s/g, ''); return c && M.has(c) ? c : ''; };
  function codPorNombre(M, nom) { const t = nrm(nom); if (!t) return ''; for (const x of M.values()) if (nrm(x.nom) === t) return x.cod; return ''; }
  const letraCod = (S, M, cod) => ((S && S.cent && S.cent.mover) || {})[cod] || letraDe(cod, (M.get(cod) || {}).nom || '');
  function unir(L) { const xs = L.filter(x => String(x.t || '').trim()); if (!xs.length) return ''; if (xs.length === 1) return String(xs[0].t); return xs.map(x => `AuditOS ${x.ref}: ${x.t}`).join('\n\n'); }
  function firmasComunes(d, L) {
    const F = L.map(c => c.firmas || {}); if (!F.length) return {};
    if (F.length === 1) return firmas(d, F[0]);
    const o = {}; ['elaboro', 'reviso', 'autorizo'].forEach(k => { if (F.every(f => f[k])) { const z = firma1(d, F[0][k]); if (z) o[k] = z; } });
    return o;
  }

  function planCent(d, S) {
    const M = balanzaDe(S, d), cob = {}, porL = {}, sin = [];
    sumarias(d).forEach(s => {
      const L = (s.lineas || []).map(l => ({ l, cod: codDe(M, l.codigo) })).filter(x => x.cod);
      if (!L.length) { if ((s.lineas || []).length || s.obs || s.conclusion) sin.push(s.ref); return; }
      const cnt = {}; L.forEach(x => { const k = letraCod(S, M, x.cod); if (k) cnt[k] = (cnt[k] || 0) + 1; });
      const k = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
      L.forEach(x => { const mk = String(x.l.marca || ''), rf = String(x.l.ref || ''); if (!mk && !rf) return; const lt = letraCod(S, M, x.cod); cob[x.cod] = { ok: !!mk && mk !== 'Ï', marca: mk, ref: rf, l: lt }; });
      if (k) (porL[k] = porL[k] || []).push(s);
    });
    const cerr = Object.keys(porL).filter(k => cerradaERP(((S && S.cent && S.cent.sum) || {})[k]));
    Object.keys(cob).forEach(c => { if (cerr.includes(cob[c].l) || cerradaERP(((S && S.cent && S.cent.sum) || {})[cob[c].l])) delete cob[c]; });
    cerr.forEach(k => { delete porL[k]; });
    return { cob, porL, sin, cerr };
  }
  function planAna(d, S) {
    const M = balanzaDe(S, d), C = (d && d.cedulas) || {}, out = {}, sin = [], usadas = new Set();
    const desdeRows = c => (c.rows || []).filter(r => r && (num(r.monto) || r.concepto || r.doc)).map(r => ({ f: /^\d{4}-\d{2}-\d{2}/.test(String(r.fecha || '')) ? String(r.fecha).slice(0, 10) : '', doc: String(r.doc || ''), c: String(r.concepto || ''), m: r2(num(r.monto)), marca: String(r.marca || ''), ref: String(r.ref || ''), nota: String(r.obs || '') }));
    const desde = (c, n) => { if (!c || n > 3) return []; if (Array.isArray(c.rows)) return desdeRows(c); return (c.lineas || []).flatMap(l => { const h = l.hijo && C[l.hijo]; if (h && (Array.isArray(h.rows) || h.nivel === 'analitica')) { usadas.add(h.ref); const r = desde(h, n + 1); if (r.length) return r; } if (!num(l.conta) && !l.concepto) return []; return [{ f: '', doc: codDe(M, l.codigo) ? '' : String(l.codigo || ''), c: String(l.concepto || ''), m: r2(num(l.conta)), marca: String(l.marca || ''), ref: String(l.ref || ''), nota: '' }]; }); };
    const poner = (cod, c) => { const L = desde(c, 0); if (!L.length && !c.obs && !c.conclusion) return; (out[cod] = out[cod] || []).push({ c, L }); usadas.add(c.ref); };
    sumarias(d).forEach(s => (s.lineas || []).forEach(l => { const cod = codDe(M, l.codigo), h = l.hijo && C[l.hijo]; if (!cod || !h) return; if (h.nivel === 'analitica' || Array.isArray(h.rows)) poner(cod, h); }));
    analiticas(d).forEach(a => {
      if (usadas.has(a.ref)) return;
      const propios = [...new Set((a.lineas || []).map(l => codDe(M, l.codigo)).filter(Boolean))];
      let cod = propios.length === 1 ? propios[0] : '';
      if (!cod) { const p = C[a.padre]; const pc = p ? [...new Set((p.lineas || []).map(l => codDe(M, l.codigo)).filter(Boolean))] : []; if (pc.length === 1) cod = pc[0]; }
      if (cod) poner(cod, a); else if ((a.lineas || []).length) sin.push(a.ref);
    });
    const cerr = Object.keys(out).filter(k => cerradaERP(((S && S.ana) || {})[k]));
    cerr.forEach(k => { delete out[k]; });
    return { out, sin, cerr, usadas: [...usadas] };
  }
  function lineaP(M, l) {
    const cod = codDe(M, l.cod) || codDe(M, l.cuenta) || codPorNombre(M, l.cuenta);
    return { cuenta: cod || String(l.cod || l.cuenta || ''), ref: String(l.ref || ''), debe: r2(num(l.debe)), haber: r2(num(l.haber)), ok: !!cod };
  }

  window.__NT = (window.__NT || []).concat([
    { k: 'cent', t: 'Centralizadora y sumarias (marcas, referencias, conclusiones y firmas)', usa: ['cedulas@saldos'], pantalla: 'aud-bg',
      hay: d => sumarias(d).length > 0,
      nube: d => { const S0 = sumarias(d), mk = S0.reduce((t, s) => t + (s.lineas || []).filter(l => l.marca || l.ref).length, 0), au = S0.filter(autorizada).length, sin = balanzaDe(null, d).size ? planCent(d, null).sin.length : 0; return [cuenta(S0.length, 'sumaria', 'sumarias'), cuenta(mk, 'cuenta con marca o referencia', 'cuentas con marca o referencia'), au ? cuenta(au, 'autorizada', 'autorizadas') : '', sin ? cuenta(sin, 'sin cuentas de la balanza (no se pasa)', 'sin cuentas de la balanza (no se pasan)') : ''].filter(Boolean).join(', '); },
      erp: S => { const c = S.cent || {}, cb = Object.values(c.cob || {}).filter(x => x && (x.ok || x.marca || x.ref)).length, sm = Object.values(c.sum || {}).filter(x => x && (x.obs || x.conclusion || Object.keys(x.firmas || {}).length)), cr = sm.filter(cerradaERP).length; if (!cb && !sm.length) return ''; return [cb ? cuenta(cb, 'cuenta trabajada o marcada', 'cuentas trabajadas o marcadas') : '', sm.length ? cuenta(sm.length, 'sumaria con conclusión o firmas', 'sumarias con conclusión o firmas') : '', cr ? (cr === 1 ? '1 autorizada en el ERP: no se toca' : cr + ' autorizadas en el ERP: no se tocan') : ''].filter(Boolean).join(', '); },
      aplicar: (d, S, x) => {
        const P = planCent(d, S);
        S.cent = S.cent || {}; const c = S.cent; c.mover = c.mover || {}; c.cob = c.cob || {}; c.sum = c.sum || {};
        Object.entries(P.cob).forEach(([cod, z]) => { c.cob[cod] = { ok: z.ok, marca: z.marca, ref: z.ref, por: x.por, en: x.hoy }; });
        Object.entries(P.porL).forEach(([k, L]) => { const viejo = c.sum[k] || {}, n = { obs: unir(L.map(s => ({ ref: s.ref, t: s.obs }))), conclusion: unir(L.map(s => ({ ref: s.ref, t: s.conclusion }))), firmas: firmasComunes(d, L) }; if (viejo.papel) n.papel = cp(viejo.papel); c.sum[k] = n; });
      } },
    { k: 'ana', t: 'Analíticas de las cuentas', usa: ['cedulas@saldos'], pantalla: 'aud-bg',
      hay: d => analiticas(d).length > 0 || sumarias(d).some(s => (s.lineas || []).some(l => l.hijo && d.cedulas[l.hijo] && Array.isArray(d.cedulas[l.hijo].rows))),
      usaDe: d => { const P = planAna(d, null); return Object.values(P.out).flatMap(L => L.map(z => 'cedulas:' + z.c.ref)).concat(P.usadas.map(r => 'cedulas:' + r)).filter((v, i, a) => a.indexOf(v) === i); },
      nube: d => { const A0 = analiticas(d), au = A0.filter(autorizada).length; if (!balanzaDe(null, d).size) return [cuenta(A0.length, 'analítica', 'analíticas'), au ? cuenta(au, 'autorizada', 'autorizadas') : ''].filter(Boolean).join(', '); const P = planAna(d, null), ks = Object.keys(P.out), n = ks.reduce((t, k) => t + P.out[k].reduce((u, z) => u + z.L.length, 0), 0); return [cuenta(ks.length, 'cuenta con analítica', 'cuentas con analítica'), cuenta(n, 'línea', 'líneas'), au ? cuenta(au, 'autorizada', 'autorizadas') : '', P.sin.length ? cuenta(P.sin.length, 'sin cuenta de la balanza (no se pasa)', 'sin cuenta de la balanza (no se pasan)') : ''].filter(Boolean).join(', '); },
      erp: S => { const V = Object.values(S.ana || {}).filter(a => a && ((a.lineas || []).length || a.obs || a.conclusion)); if (!V.length) return ''; const cr = V.filter(cerradaERP).length; return cuenta(V.length, 'analítica', 'analíticas') + (cr ? `, ${cr === 1 ? '1 autorizada en el ERP: no se toca' : cr + ' autorizadas en el ERP: no se tocan'}` : ''); },
      aplicar: (d, S, x) => {
        const P = planAna(d, S); S.ana = S.ana || {}; let i = 0;
        Object.entries(P.out).forEach(([cod, L]) => {
          const lineas = L.flatMap(z => z.L).map(l => Object.assign({ id: 'an' + Date.now().toString(36) + (i++) }, l));
          S.ana[cod] = { firmas: firmasComunes(d, L.map(z => z.c)), obs: unir(L.map(z => ({ ref: z.c.ref, t: z.c.obs }))), conclusion: unir(L.map(z => ({ ref: z.c.ref, t: z.c.conclusion }))), fuente: 'AuditOS · ' + L.map(z => z.c.ref + (z.c.titulo ? ' ' + z.c.titulo : '')).join(' · '), en: x.hoy, por: x.por, lineas };
        });
      } },
    { k: 'partidas', t: 'Ajustes y reclasificaciones', usa: ['partidas'], pantalla: 'aud-ajustes',
      hay: d => ((d && d.partidas) || []).length > 0,
      nube: d => { const L = d.partidas || [], ap = L.filter(p => p.estado === 'aprobada').length; return `${cuenta(L.length, 'partida', 'partidas')}: ${cuenta(ap, 'aprobada', 'aprobadas')}, ${cuenta(L.length - ap, 'propuesta', 'propuestas')}`; },
      erp: S => { const L = S.partidas || []; if (cerradaERP(S.revAj)) return (L.length ? cuenta(L.length, 'partida', 'partidas') + ', ' : '') + 'la hoja 04.1 está autorizada en el ERP: no se agrega nada'; return L.length ? cuenta(L.length, 'partida', 'partidas') : ''; },
      aplicar: (d, S) => {
        if (cerradaERP(S.revAj)) return;
        const M = balanzaDe(S, d); S.partidas = S.partidas || [];
        const ids = new Set(S.partidas.map(p => p && p.id).filter(Boolean)), ns = new Set(S.partidas.map(p => Number(p && p.n) || 0));
        let max = S.partidas.reduce((m, p) => Math.max(m, Number(p && p.n) || 0), 0);
        (d.partidas || []).forEach((p, i) => {
          if (!p || typeof p !== 'object') return; const id = p.id || 'pa-nube-' + i; if (ids.has(id)) return;
          let n = Number(p.n) || 0; if (!n || ns.has(n)) n = max + 1; max = Math.max(max, n); ns.add(n); ids.add(id);
          const L = (p.lineas || []).map(l => lineaP(M, l || {})), ks = {}; L.forEach(l => { if (l.ok) { const k = letraCod(S, M, l.cuenta); if (k) ks[k] = (ks[k] || 0) + 1; } });
          const org = Object.keys(ks).sort((a, b) => ks[b] - ks[a])[0] || '';
          const o = { id, n, fecha: /^\d{4}-\d{2}-\d{2}/.test(String(p.fecha || '')) ? String(p.fecha).slice(0, 10) : '', tipo: p.tipo === 'reclas' ? 'reclasificacion' : 'ajuste', concepto: String(p.concepto || ''), estado: p.estado === 'aprobada' ? 'aprobada' : 'propuesta', autor: humano(d, p.autor) ? mail(d, p.autor) : '', aprobo: '', origen: org, lineas: L.map(l => ({ cuenta: l.cuenta, ref: l.ref, debe: l.debe, haber: l.haber })) };
          if (o.estado === 'aprobada') { o.aprobo = nombreU(d, p.aprobo) || String(p.aprobo || 'AuditOS'); const em = mail(d, p.aprobo); if (em) o.aprobEmail = em; }
          S.partidas.push(o);
        });
      } },
    { k: 'difs', t: 'Diferencias de auditoría y omisiones de presentación', usa: ['difs', 'omis'], pantalla: 'aud-diferencias',
      hay: d => ((d && d.difs) || []).length + ((d && d.omis) || []).length > 0,
      nube: d => [cuenta((d.difs || []).length, 'diferencia no corregida', 'diferencias no corregidas'), cuenta((d.omis || []).length, 'omisión', 'omisiones')].join(', '),
      erp: S => { const a = (S.difs || []).length, b = (S.omis || []).length; if (cerradaERP(S.revDif)) return 'la hoja de diferencias está autorizada en el ERP: no se agrega nada'; return a || b ? [a ? cuenta(a, 'diferencia', 'diferencias') : '', b ? cuenta(b, 'omisión', 'omisiones') : ''].filter(Boolean).join(', ') : ''; },
      aplicar: (d, S) => {
        if (cerradaERP(S.revDif)) return;
        S.difs = S.difs || []; S.omis = S.omis || [];
        const COL = ['res', 'pat', 'ac', 'anc', 'pc', 'pnc'], kd = x => [nrm(x.ref), nrm(x.desc), x.tipo === 'MLD' ? 'MLD' : 'KD', ...COL.map(c => r2(num(x[c])))].join('|'), ko = x => [nrm(x.ref), nrm(x.desc), nrm(x.nota)].join('|');
        const yd = new Set(S.difs.map(kd)), yo = new Set(S.omis.map(ko));
        (d.difs || []).forEach(x => { if (!x || typeof x !== 'object') return; const o = Object.assign({ ref: String(x.ref || ''), desc: String(x.desc || ''), tipo: x.tipo === 'MLD' ? 'MLD' : 'KD', per: x.per === 'previo' ? 'previo' : 'actual' }, Object.fromEntries(COL.map(c => [c, r2(num(x[c]))]))); const k = kd(o); if (yd.has(k)) return; yd.add(k); S.difs.push(o); });
        (d.omis || []).forEach(x => { if (!x || typeof x !== 'object') return; const o = { ref: String(x.ref || ''), desc: String(x.desc || ''), nota: String(x.nota || '') }; const k = ko(o); if (yo.has(k)) return; yo.add(k); S.omis.push(o); });
      } },
    { k: 'calrev', t: 'Cambios desde la última revisión (quién revisó y cuándo)', usa: ['rev'], pantalla: 'aud-revisor',
      hay: d => Object.entries((d && d.rev) || {}).some(([u, v]) => v && v.ts && mail(d, u)),
      nube: d => { const L = Object.entries(d.rev || {}).filter(([u, v]) => v && v.ts && mail(d, u)); return L.map(([u, v]) => `${nombreU(d, u) || mail(d, u)} el ${String(v.ts).slice(0, 10).split('-').reverse().join('/')}`).join(', '); },
      erp: S => { const n = Object.keys(S.calRev || {}).length; return n ? cuenta(n, 'persona con revisión marcada', 'personas con revisión marcada') : ''; },
      aplicar: (d, S) => {
        S.calRev = S.calRev || {};
        Object.entries(d.rev || {}).forEach(([u, v]) => { const em = mail(d, u); if (!em || !v || !v.ts || S.calRev[em]) return; S.calRev[em] = { ts: String(v.ts), nombre: nombreU(d, u) || em, snap: {} }; });
      } },
    { k: 'mue', t: 'Muestras de documentos (como muestreo por juicio)', usa: ['cedulas@muestra'], pantalla: 'aud-muestreo',
      hay: d => muestras(d).length > 0,
      nube: d => { const L = muestras(d), n = L.reduce((t, c) => t + (c.mrows || []).length, 0); return `${cuenta(L.length, 'muestra', 'muestras')}, ${cuenta(n, 'documento', 'documentos')}`; },
      erp: S => { const L = Object.values(S.cedulas || {}).filter(c => c && c.tipo === 'muestreo'); return L.length ? cuenta(L.length, 'muestreo', 'muestreos') : ''; },
      aplicar: (d, S) => {
        S.cedulas = S.cedulas || {};
        muestras(d).forEach(c => {
          const ya = S.cedulas[c.ref]; if (ya && (ya.tipo !== 'muestreo' || cerradaERP(ya))) return;
          const fd = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
          const sel = (c.mrows || []).filter(r => r && (num(r.monto) || r.doc || r.prov)).map(r => ({ d: [r.tipo, r.doc].filter(Boolean).join(' '), t: [r.prov, r.nit ? 'NIT ' + r.nit : '', fd(r.fecha)].filter(Boolean).join(' · '), m: r2(num(r.monto)), clave: '', aud: '', des: '', nota: [r.pago ? 'Pago: ' + r.pago : '', r.obs || ''].filter(Boolean).join(' · ') }));
          S.cedulas[c.ref] = { ref: c.ref, nivel: 'lista', tipo: 'muestreo', titulo: String(c.titulo || 'Muestra de documentos'), padre: 'GEN', firmas: firmas(d, c.firmas), version: Number(c.version) || 1, obs: String(c.obs || ''), conclusion: String(c.conclusion || ''), p: { metodo: 'juicio', conf: 95, tm: 0, esp: 0, tdr: 5, edr: 0, n: sel.length }, cuenta: String(c.cuenta || ''), objetivo: num(c.pct) ? `Cobertura de muestra buscada: ${num(c.pct)} % del monto según contabilidad` : '', procedimiento: '', pobdef: '', bv: r2(num(c.total)), seed: 0, pob: [], sel };
        });
      } }
  ]);
})();
(() => {
  const cp = o => JSON.parse(JSON.stringify(o));
  const nrm = s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const cuenta = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  const num = v => { if (typeof v === 'number') return Number.isFinite(v) ? v : 0; const n = Number(String(v == null ? '' : v).replace(/[Q\s]/g, '').replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const hx = s => { let h = 5381; for (const ch of String(s)) h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0; return h.toString(36); };
  const fechaISO = v => { if (v === '' || v == null) return ''; if (typeof v === 'number' && v > 20000 && v < 80000) return new Date(Math.round((v - 25569) * 864e5)).toISOString().slice(0, 10); const t = String(v).trim(); let m = t.match(/^(\d{4})-(\d{2})-(\d{2})/); if (m) return `${m[1]}-${m[2]}-${m[3]}`; m = t.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/); if (m) { const y = m[3].length === 2 ? '20' + m[3] : m[3]; return `${y}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; } return ''; };
  const AS = ['I', 'E', 'V', 'X', 'P', 'O'];
  const EST = { pendiente: 'pendiente', 'en curso': 'en curso', proceso: 'en curso', 'en proceso': 'en curso', curso: 'en curso', hecho: 'hecho', revisado: 'revisado' };
  const MODOS = ['individual', 'duo', 'equipo'];
  const CON = ['PL-42', 'PL-60', 'PL-56', 'PL-62', 'PL-55', 'PL-58', 'PL-59', 'PL-61'];
  const gente = d => { const M = {}; (d.usuarios || []).forEach(u => { if (u && u.id != null) M[u.id] = { nombre: u.nombre || u.ini || '', email: u.rol === 'asistente' ? '' : String(u.email || '').trim().toLowerCase() }; }); return M; };
  const correo = (U, id) => (id != null && U[id] && /^[^\s@]+@[^\s@]+$/.test(U[id].email)) ? U[id].email : '';
  const firmas = (f, U) => { const o = {}; Object.entries(f || {}).forEach(([k, v]) => { if (!v || typeof v !== 'object') return; if (v.nombre) { o[k] = Object.assign(cp(v), { nube: true }); return; } const u = U[v.u] || {}; o[k] = { nombre: u.nombre || 'Firmado en AuditOS', email: correo(U, v.u), en: fechaISO(v.f) || String(v.f || ''), nube: true }; }); return o; };

  const kitDe = s => s && s.kit ? String(s.kit) : 'propio';
  const progN = s => String((s && s.titulo) || '').replace(/^[A-Z]{1,4}\s*·\s*/, '').trim();
  const hayProg = d => (d.proc || []).length > 0 || (d.secciones || []).some(s => s && s.kit);
  function aplicarProg(d, S, x) {
    const U = gente(d), SE = (d.secciones || []).filter(s => s && s.id != null), P = (d.proc || []).filter(p => p && String(p.texto || '').trim());
    S.secciones = S.secciones || []; S.proc = S.proc || []; S.asig = S.asig || {}; S.equipo = S.equipo || {};
    const secK = new Map(S.secciones.map(s => [s.id, kitDe(s)]));
    const usados = new Set(), idsP = new Set(S.proc.map(p => p.id)), idsS = new Set(S.secciones.map(s => s.id));
    const seccion = (k, titulo, prog) => {
      const t = String(titulo || '').trim() || (k === 'propio' ? 'Procedimientos propios' : 'Agregados en AuditOS');
      const ya = S.secciones.find(s => kitDe(s) === k && nrm(s.titulo) === nrm(t)); if (ya) return ya.id;
      let id = 'secnb_' + hx(k + '|' + t); while (idsS.has(id)) id += 'x';
      const s = k === 'propio' ? { id, titulo: t, kit: 'propio', nube: true } : { id, titulo: t, kit: k, prog: prog || '', g: '', gn: '', nube: true };
      S.secciones.push(s); idsS.add(id); secK.set(id, k); return id;
    };
    SE.filter(s => !s.kit && !P.some(p => p.sec === s.id)).forEach(s => seccion('propio', s.titulo));
    const toc = new Set();
    P.forEach(p => {
      const s = SE.find(z => z.id === p.sec), k = kitDe(s), estado = EST[nrm(p.estado)] || 'pendiente', rv = correo(U, p.rev);
      const v = { texto: String(p.texto), asev: [...new Set((Array.isArray(p.asev) ? p.asev : String(p.asev || '').split('')).map(String).filter(a => AS.includes(a)))], refs: (Array.isArray(p.refs) ? p.refs : []).map(String), resp: correo(U, p.resp), estado, hEst: num(p.hEst) ? String(num(p.hEst)) : '', hReal: num(p.hReal) ? String(num(p.hReal)) : '', respuesta: String(p.respuesta || ''), evid: String(p.evid || ''), obs: String(p.obs || ''), nube: true };
      const m = S.proc.find(q => !usados.has(q) && secK.get(q.sec) === k && nrm(q.texto) === nrm(v.texto));
      if (m) { usados.add(m); if (!v.resp) delete v.resp; Object.assign(m, v); if (estado === 'revisado' && rv) m.rev = rv; else delete m.rev; toc.add(k); return; }
      const sec = !s ? seccion('propio', 'Procedimientos sin sección') : k === 'propio' ? seccion('propio', s.titulo) : seccion(k, p.sub || '', progN(s));
      let id = p.id != null ? String(p.id) : 'prnb_' + hx(k + '|' + v.texto); while (idsP.has(id)) id = 'prnb_' + hx(id + '|x');
      const o = Object.assign({ id, sec }, v); if (k === 'propio' || !p.sub) o.propio = true; if (estado === 'revisado' && rv) o.rev = rv;
      S.proc.push(o); idsP.add(id); usados.add(o); toc.add(k);
    });
    const modo = MODOS.includes((d.encargo || {}).modalidad) ? d.encargo.modalidad : '';
    if (modo) S.equipo.modo = modo;
    const socio = (d.usuarios || []).find(u => u && u.rol === 'socio'), pe = socio ? correo(U, socio.id) : '';
    const moda = L => { const c = {}; L.filter(Boolean).forEach(e => { c[e] = (c[e] || 0) + 1; }); return Object.keys(c).sort((a, b) => c[b] - c[a])[0] || ''; };
    toc.forEach(k => {
      const L = S.proc.filter(p => secK.get(p.sec) === k), y = Object.assign({}, S.asig[k]);
      if (!y.resp) { const r = moda(L.map(p => p.resp)); if (r) y.resp = r; }
      if (!y.rev) { const r = moda(L.map(p => p.rev)) || ((S.equipo.modo || 'equipo') !== 'equipo' ? pe : ''); if (r && ((S.equipo.modo || 'equipo') !== 'equipo' || r !== y.resp)) y.rev = r; }
      if (y.resp || y.rev) S.asig[k] = { resp: y.resp || '', rev: y.rev || '' };
    });
  }

  const hitoDe = h => ({ n: String(h.n || 'Hito'), f: fechaISO(h.f), hecho: !!h.hecho });
  function aplicarHitos(d, S) {
    S.hitos = S.hitos || [];
    (d.hitos || []).filter(h => h && (h.n || h.f)).forEach(h => {
      const v = hitoDe(h), m = S.hitos.find(z => z.id != null && String(z.id) === String(h.id)) || S.hitos.find(z => nrm(z.n) === nrm(v.n));
      if (m) { Object.assign(m, v, { nube: true }); if (m.resp === undefined) m.resp = ''; return; }
      let id = h.id != null ? String(h.id) : 'hnb_' + hx(v.n); while (S.hitos.some(z => String(z.id) === id)) id += 'x';
      S.hitos.push(Object.assign({ id }, v, { resp: '', nube: true }));
    });
  }

  const linea = o => ({ nom: String(o.nom || ''), nit: String(o.nit || ''), doc: String(o.doc || ''), fecha: fechaISO(o.fecha), monto: r2(num(o.monto)) });
  const asegAnt = S => { const G = S.antig = S.antig || {}; ['cxc', 'cxp', 'inv'].forEach(k => { if (!Array.isArray(G[k])) G[k] = []; }); if (!Array.isArray(G.tasas) || G.tasas.length !== 6) G.tasas = [0, 1, 3, 10, 30, 60]; if (G.tolPct === undefined) G.tolPct = 2; G.de = G.de || {}; return G; };
  const antD = d => d.antig && typeof d.antig === 'object' ? d.antig : {};
  const L = (o, k) => (Array.isArray(o[k]) ? o[k] : []).filter(z => z && typeof z === 'object');
  function aplicarAntig(d, S, x) {
    const D = antD(d), G = asegAnt(S);
    ['cxc', 'cxp'].forEach(t => { const R = L(D, t).map(linea).filter(z => z.monto || z.nom || z.doc); if (!R.length) return; G[t] = R; G.de[t] = { origen: 'archivo', nombre: 'Copia de la nube de AuditOS', en: x.hoy, por: x.por, n: R.length, nube: true }; });
    if (Array.isArray(D.tasas) && D.tasas.length === 6) G.tasas = D.tasas.map(v => num(v));
    if (D.tolPct !== undefined && D.tolPct !== '') G.tolPct = num(D.tolPct);
    if (L(D, 'inv').length) G.inv = cp(L(D, 'inv'));
  }

  const hayInvC = d => L(antD(d), 'inv').length > 0 && !((d.inv2 || {}).rows || []).length;
  function aplicarInvC(d, S, x) {
    const I = L(antD(d), 'inv'), fin = fechaISO((d.encargo || {}).fin) || `${x.a.anio}-12-31`, conteo = {};
    const rows = I.map((o, i) => { if (o.fisico !== '' && o.fisico != null) conteo[i] = num(o.fisico); return [String(o.cod || ''), String(o.desc || o.cod || ''), num(o.libros), num(o.costo), fechaISO(o.ult)]; });
    S.inv = { origen: 'nube', nombre: 'Conteo físico de AuditOS (antigüedad e inventario)', en: x.hoy, por: x.por, hdr: ['Código', 'Descripción', 'Existencia en libros', 'Costo unitario', 'Último movimiento'], rol: { cod: 0, prod: 1, stock: 2, costo: 3 }, otros: [4], rows, totDoc: null, corte: fin, dias: 180, conteo, muestra: Object.keys(conteo).map(Number) };
    const G = asegAnt(S); G.inv = cp(I); G.de.inv = { origen: 'nube', en: x.hoy, por: x.por };
  }

  const conK = () => (typeof window !== 'undefined' && window.MonterrosoAudCon && window.MonterrosoAudCon.claves) ? window.MonterrosoAudCon.claves() : CON;
  const genDe = d => { const K = conK(); return Object.values(d.cedulas || {}).filter(c => c && c.ref && typeof c === 'object' && (c.tipo === 'eval' || (c.padre === 'GEN' && ((c.tipo === 'lista' && !/^(N|F)-\d+$/.test(c.ref)) || (c.tipo === 'matriz' && !/^PL-(4[89]|5[0-4])$/.test(c.ref)) || (c.tipo === 'cuest' && !K.includes(c.ref)))))); };
  const cerrada = c => !!(c && c.firmas && c.firmas.autorizo);
  const TIPO_N = { eval: ['evaluación de aceptación', 'evaluaciones de aceptación'], lista: ['lista de verificación', 'listas de verificación'], matriz: ['matriz de riesgos', 'matrices de riesgos'], cuest: ['cuestionario', 'cuestionarios'] };
  function aplicarGen(d, S) {
    const U = gente(d); S.cedulas = S.cedulas || {};
    genDe(d).forEach(c => { const ya = S.cedulas[c.ref]; if (ya && cerrada(ya) && !(ya.firmas.autorizo || {}).nube) return; const o = cp(c); o.firmas = firmas(c.firmas, U); if (o.padre === undefined) o.padre = 'GEN'; o.nube = true; S.cedulas[c.ref] = o; });
  }

  window.__NT = (window.__NT || []).concat([
    { k: 'prog', t: 'Programa de auditoría y quién trabaja cada programa', usa: ['secciones', 'proc'], pantalla: 'aud-programa',
      hay: d => hayProg(d),
      nube: d => { const P = (d.proc || []).filter(p => p && String(p.texto || '').trim()), K = new Set((d.secciones || []).filter(s => s && s.kit).map(s => s.kit)), c = e => P.filter(p => (EST[nrm(p.estado)] || 'pendiente') === e).length, he = r2(P.reduce((t, p) => t + num(p.hEst), 0)), hr = r2(P.reduce((t, p) => t + num(p.hReal), 0)); return `${cuenta(K.size, 'programa', 'programas')}, ${cuenta(P.length, 'procedimiento', 'procedimientos')}: ${cuenta(c('hecho'), 'hecho', 'hechos')}, ${cuenta(c('revisado'), 'revisado', 'revisados')} · ${hr} de ${he} horas`; },
      erp: S => { const P = S.proc || []; if (!P.length) return ''; const K = new Set((S.secciones || []).map(kitDe)); return `${cuenta(K.size, 'programa', 'programas')}, ${cuenta(P.length, 'procedimiento', 'procedimientos')} (${P.filter(p => p.respuesta || p.estado !== 'pendiente').length} trabajados) · lo igual se reemplaza y lo demás se queda`; },
      aplicar: (d, S, x) => aplicarProg(d, S, x) },
    { k: 'hitos', t: 'Plazos: hitos del encargo', usa: ['hitos'], pantalla: 'aud-plazos',
      hay: d => (d.hitos || []).some(h => h && (h.n || h.f)),
      nube: d => { const H = (d.hitos || []).filter(h => h && (h.n || h.f)); return `${cuenta(H.length, 'hito', 'hitos')}, ${cuenta(H.filter(h => h.hecho).length, 'cumplido', 'cumplidos')}`; },
      erp: S => { const H = (S.hitos || []).filter(h => h.f || h.hecho); return H.length ? `${cuenta(H.length, 'hito con fecha', 'hitos con fecha')} · los del mismo nombre se reemplazan` : ''; },
      aplicar: (d, S) => aplicarHitos(d, S) },
    { k: 'antig', t: 'Antigüedad de cuentas por cobrar y por pagar', usa: ['antig'], pantalla: 'aud-antig',
      hay: d => L(antD(d), 'cxc').length > 0 || L(antD(d), 'cxp').length > 0,
      nube: d => { const D = antD(d), a = L(D, 'cxc').length, b = L(D, 'cxp').length; return [a && cuenta(a, 'línea de clientes', 'líneas de clientes'), b && cuenta(b, 'línea de proveedores', 'líneas de proveedores')].filter(Boolean).join(', '); },
      erp: S => { const G = S.antig || {}, de = G.de || {}, o = t => (de[t] && de[t].origen === 'erp' ? 'del ERP' : de[t] && de[t].nombre ? '«' + de[t].nombre + '»' : 'a mano'), a = (G.cxc || []).length, b = (G.cxp || []).length; return [a && `${cuenta(a, 'línea de clientes', 'líneas de clientes')} ${o('cxc')}`, b && `${cuenta(b, 'línea de proveedores', 'líneas de proveedores')} ${o('cxp')}`].filter(Boolean).join(', '); },
      aplicar: (d, S, x) => aplicarAntig(d, S, x) },
    { k: 'inv-conteo', t: 'Inventario: conteo físico de la antigüedad', usa: ['antig'], pantalla: 'aud-inventario',
      hay: d => hayInvC(d),
      nube: d => { const I = L(antD(d), 'inv'), c = I.filter(o => o.fisico !== '' && o.fisico != null).length; return `${cuenta(I.length, 'artículo', 'artículos')}, ${cuenta(c, 'contado', 'contados')}`; },
      erp: S => S.inv && (S.inv.rows || []).length ? `${cuenta(S.inv.rows.length, 'producto', 'productos')} · ${S.inv.origen === 'erp' ? 'del kárdex' : S.inv.origen === 'nube' ? 'de la nube' : '«' + (S.inv.nombre || 'archivo') + '»'}${Object.keys(S.inv.conteo || {}).length ? ' · con conteo' : ''}` : '',
      aplicar: (d, S, x) => aplicarInvC(d, S, x) },
    { k: 'gen', t: 'Papeles generales sin otra pantalla (evaluación de aceptación y demás)', usa: ['cedulas@eval'], pantalla: 'aud-generales',
      hay: d => genDe(d).length > 0,
      nube: d => { const G = genDe(d), c = {}; G.forEach(x => { c[x.tipo] = (c[x.tipo] || 0) + 1; }); return Object.entries(c).map(([t, n]) => cuenta(n, (TIPO_N[t] || ['papel', 'papeles'])[0], (TIPO_N[t] || ['papel', 'papeles'])[1])).join(', ') + ` · ${cuenta(G.filter(cerrada).length, 'autorizado', 'autorizados')}`; },
      erp: S => { const C = Object.values(S.cedulas || {}).filter(c => c && (c.tipo === 'eval' || (c.padre === 'GEN' && ((c.tipo === 'lista' && !/^(N|F)-\d+$/.test(c.ref || '')) || (c.tipo === 'matriz' && !/^PL-(4[89]|5[0-4])$/.test(c.ref || '')))))); return C.length ? `${cuenta(C.length, 'papel', 'papeles')} (${C.map(c => c.ref).join(', ')}); los autorizados en el ERP no se tocan` : ''; },
      aplicar: (d, S) => aplicarGen(d, S) }
  ]);
})();
window.__NT = (window.__NT || []).concat((() => {
  const cp = o => o == null ? o : JSON.parse(JSON.stringify(o));
  const nrm = s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  const clave = s => nrm(s).split(' ').filter(w => w.length > 1).sort().join(' ');
  const txt = v => v == null ? '' : String(v).trim();
  const num = v => { if (typeof v === 'number') return Number.isFinite(v) ? v : 0; const n = Number(String(v == null ? '' : v).replace(/[Q\s,]/g, '')); return Number.isFinite(n) ? n : 0; };
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const cuenta = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  const ROLES = ['elaboro', 'reviso', 'autorizo'];
  const usuarios = d => { const M = {}; (d.usuarios || []).forEach(u => { if (u && u.id != null) M[u.id] = u; }); return M; };
  const nomU = (d, id) => { const u = usuarios(d)[id]; return u ? (u.nombre || u.email || '') : (id ? String(id) : ''); };
  const firma = (f, U, hoy) => { if (!f || typeof f !== 'object') return null; if (f.nombre) return Object.assign(cp(f), { nube: true }); const u = U[f.u] || {}; return { nombre: u.nombre || u.email || 'Firmado en AuditOS', email: String(u.email || '').trim().toLowerCase(), en: f.f || f.en || hoy, nube: true }; };
  const firmasDe = (L, d, hoy) => { const U = usuarios(d), out = {}; if (!L.length) return out;
    ROLES.forEach(k => { const fs = L.map(c => (c.firmas || {})[k]).filter(Boolean); if (fs.length !== L.length) return; const f = fs.slice().sort((a, b) => String(b.f || b.en || '').localeCompare(String(a.f || a.en || '')))[0], z = firma(f, U, hoy); if (z) out[k] = z; });
    return out; };
  const cerradaERP = H => !!(H && H.firmas && H.firmas.autorizo && !H.firmas.autorizo.nube);
  const ceds = (d, ...tipos) => Object.values(d.cedulas || {}).filter(c => c && tipos.includes(c.tipo)).sort((a, b) => String(a.ref).localeCompare(String(b.ref), 'es', { numeric: true }));
  const juntar = (L, k) => { const v = L.map(c => [c.ref, txt(c[k])]).filter(([, t]) => t); return v.length === 1 && L.length === 1 ? v[0][1] : v.map(([r, t]) => `${r}: ${t}`).join('\n\n'); };
  const hayFirmas = L => L.some(c => ROLES.some(k => (c.firmas || {})[k]));

  const confRows = d => ceds(d, 'confirmaciones').flatMap(c => (c.conf || []).map((r, i) => ({ r, i, c })));
  const corteRows = d => ceds(d, 'corte').flatMap(c => (c.cortes || []).map((r, i) => ({ r, i, c })));
  const confHay = d => { const L = ceds(d, 'confirmaciones', 'corte'); return !!L.length && (confRows(d).length > 0 || corteRows(d).length > 0 || L.some(c => txt(c.obs) || txt(c.conclusion) || txt(c.proc)) || hayFirmas(L)); };
  const confAplicar = (d, S, x) => {
    const y = (x.a && x.a.anio) || String(x.hoy || '').slice(0, 4), L = ceds(d, 'confirmaciones', 'corte');
    const H = S.conf = S.conf || { lista: [], carta: {}, corte: { fecha: y + '-12-31', proc: '', filas: [] } };
    H.lista = H.lista || []; H.carta = H.carta || {}; H.corte = H.corte || { fecha: y + '-12-31', proc: '', filas: [] }; H.corte.filas = H.corte.filas || []; H.firmas = H.firmas || {};
    if (cerradaERP(H)) return;
    const ids = new Set(H.lista.map(r => r.id)), ya = new Set(H.lista.map(r => nrm((r.tipo || '') + '|' + (r.nit || r.tercero || ''))));
    confRows(d).forEach(({ r, i, c }) => {
      const id = 'nb-' + c.ref + '-' + i, k = nrm((r.tipo || '') + '|' + (r.tercero || ''));
      if (ids.has(id) || (txt(r.tercero) && ya.has(k))) return;
      const nota = [txt(r.confCon) && 'Confirmado con: ' + txt(r.confCon), txt(r.nota)].filter(Boolean).join(' · ');
      H.lista.push({ id, origen: 'nube', tipo: r.tipo || 'Otro', tercero: txt(r.tercero), nit: txt(r.nit), dirigido: txt(r.dirigido), correo: txt(r.correo), tel: txt(r.tel), ciudad: txt(r.ciudad), cuenta: txt(r.cuenta), libros: r.libros == null || r.libros === '' ? '' : num(r.libros), enviado: txt(r.enviado), forma: txt(r.forma), status: r.status || 'Pendiente', resp: txt(r.resp), fresp: txt(r.fresp), confirmado: r.confirmado == null || r.confirmado === '' ? '' : num(r.confirmado), nota });
      ids.add(id); if (txt(r.tercero)) ya.add(k);
    });
    const ks = new Set(H.corte.filas.map(f => f.k).filter(Boolean));
    corteRows(d).forEach(({ r, i, c }) => {
      const k = 'nb:' + c.ref + ':' + i; if (ks.has(k)) return;
      const res = [txt(r.res), txt(r.sop) && 'Soporte: ' + txt(r.sop), txt(r.banco) && 'Banco o cuenta: ' + txt(r.banco)].filter(Boolean).join(' · ');
      H.corte.filas.push({ k, doc: txt(r.doc), tercero: txt(r.tercero), fecha: txt(r.fecha), valor: r.valor == null || r.valor === '' ? '' : num(r.valor), valorSop: r.valorSop == null || r.valorSop === '' ? '' : num(r.valorSop), ok: txt(r.ok), res });
      ks.add(k);
    });
    const CT = ceds(d, 'corte'), fc = CT.map(c => txt(c.corte)).find(Boolean); if (fc) H.corte.fecha = fc;
    const pr = juntar(CT, 'proc'); if (pr) H.corte.proc = pr;
    const ob = juntar(L, 'obs'), co = juntar(L, 'conclusion'); if (ob) H.obs = ob; if (co) H.conclusion = co;
    const F = firmasDe(L, d, x.hoy); if (Object.keys(F).length) { ROLES.forEach(k => { if (H.firmas[k] && H.firmas[k].nube) delete H.firmas[k]; }); Object.assign(H.firmas, F); }
  };

  const EXP_CONTRATO = { indefinido: 'Tiempo indefinido', 'tiempo indefinido': 'Tiempo indefinido', 'plazo fijo': 'Plazo fijo', 'por obra': 'Por obra', 'servicios profesionales': 'Servicios profesionales' };
  const DOCS_OK = new Set(['', 'Sí', 'No', 'No aplica']);
  const ANT_OK = new Set(['', 'Presentado sin anotaciones', 'Presentado con anotaciones', 'No presentado', 'No aplica']);
  const trabNube = d => ceds(d, 'expedientes').flatMap(c => (c.trab || []).filter(t => t && (txt(t.n) || txt(t.dpi) || txt(t.af))).map(t => ({ t, c })));
  const expHay = d => { const L = ceds(d, 'expedientes'); return !!L.length && (trabNube(d).length > 0 || L.some(c => txt(c.obs) || txt(c.conclusion) || txt(c.proc)) || hayFirmas(L)); };
  const profDe = p => { const s = txt(p); return !s ? '' : s === 'No requiere colegiado' ? s : 'Requiere colegiado'; };
  const notaTrab = t => [txt(t.area) && 'Área: ' + txt(t.area), txt(t.prof) && txt(t.prof) !== 'No requiere colegiado' && 'Profesión: ' + txt(t.prof), num(t.bonif) > 0 && 'Bonificación incentivo: Q ' + r2(num(t.bonif)).toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })].filter(Boolean).join(' · ');
  const docsDe = o => { const D = {}; Object.entries(o || {}).forEach(([k, v]) => { const s = txt(v); if (s && DOCS_OK.has(s)) D[k] = s; }); return D; };
  const expAplicar = (d, S, x) => {
    const y = (x.a && x.a.anio) || String(x.hoy || '').slice(0, 4), L = ceds(d, 'expedientes');
    const H = S.exped = S.exped || { corte: y + '-12-31', minimo: 0, trab: [] }; H.trab = H.trab || []; H.firmas = H.firmas || {};
    if (cerradaERP(H)) return;
    const busca = t => { const k = clave(t.n), dp = txt(t.dpi).replace(/\D/g, ''), af = txt(t.af).replace(/\s/g, ''); return H.trab.find(e => (e.mano && e.mano === 'nb-' + t.id) || (dp && txt(e.dpi).replace(/\D/g, '') === dp) || (af && txt(e.af).replace(/\s/g, '') === af) || (k && clave(e.n) === k)); };
    trabNube(d).forEach(({ t }) => {
      const nota = notaTrab(t), obs = [txt(t.obs), nota].filter(Boolean).join(' · '), contrato = EXP_CONTRATO[nrm(t.contrato)] || '', pen = ANT_OK.has(txt(t.pen)) ? txt(t.pen) : '', pol = ANT_OK.has(txt(t.pol)) ? txt(t.pol) : '';
      const e = busca(t);
      if (e) {
        const llena = (k, v) => { if (v !== '' && v != null && (e[k] == null || e[k] === '')) e[k] = v; };
        ['dpi', 'af', 'nit', 'puesto', 'ini', 'fin'].forEach(k => llena(k, txt(t[k])));
        if (!num(e.sal) && num(t.sal)) e.sal = r2(num(t.sal));
        llena('contrato', contrato); llena('motivo', txt(t.motivo)); llena('act', txt(t.act)); llena('pen', pen); llena('penF', txt(t.penF)); llena('pol', pol); llena('polF', txt(t.polF)); llena('prof', profDe(t.prof)); llena('coleg', txt(t.coleg)); llena('colegV', txt(t.colegV)); llena('obs', obs);
        e.docs = e.docs || {}; Object.entries(docsDe(t.docs)).forEach(([k, v]) => { if (!e.docs[k]) e.docs[k] = v; });
        return;
      }
      H.trab.push({ id: null, mano: 'nb-' + t.id, n: txt(t.n), dpi: txt(t.dpi), af: txt(t.af), nit: txt(t.nit), puesto: txt(t.puesto), contrato, ini: txt(t.ini), fin: txt(t.fin), motivo: txt(t.motivo), sal: r2(num(t.sal)), act: txt(t.act), pen, penF: txt(t.penF), pol, polF: txt(t.polF), prof: profDe(t.prof), coleg: txt(t.coleg), colegV: txt(t.colegV), docs: docsDe(t.docs), obs, igss: true });
    });
    const fc = L.map(c => txt(c.corte)).find(Boolean); if (fc) H.corte = fc;
    const mn = L.map(c => num(c.minimo)).find(v => v > 0); if (mn) H.minimo = r2(mn);
    const pr = juntar(L, 'proc'), ob = juntar(L, 'obs'), co = juntar(L, 'conclusion');
    const obs = [pr && 'Procedimiento: ' + pr, ob].filter(Boolean).join('\n\n'); if (obs) H.obs = obs; if (co) H.conclusion = co;
    const F = firmasDe(L, d, x.hoy); if (Object.keys(F).length) { ROLES.forEach(k => { if (H.firmas[k] && H.firmas[k].nube) delete H.firmas[k]; }); Object.assign(H.firmas, F); }
  };

  const EST = new Set(['solicitado', 'parcial', 'recibido', 'verificado', 'negado']);
  const docsNube = d => (d.docs || []).filter(x => x && txt(x.nombre) && x.nombre !== 'Nuevo documento');
  const archivo = (id, d, x) => { const m = (x.adj || {})[id]; if (!m || !m.ruta) return null; const a = (d.adjuntos || []).find(z => z && z.id === id) || {}; const o = { ruta: m.ruta, nombre: m.nombre || a.n || String(m.ruta).split('/').pop() }; if (a.tam) o.tam = a.tam; if (a.ts) o.en = new Date(a.ts).toISOString(); return o; };
  const adjsDoc = (doc, d, neg) => { const ids = (neg ? ((doc.negado || {}).adj || []) : (doc.adj || [])).slice(); (d.adjuntos || []).forEach(a => { if (a && a.doc === doc.id && (a.tipo_adj === 'negativa') === !!neg && !ids.includes(a.id)) ids.push(a.id); }); return ids; };
  const docERP = (doc, d, x) => {
    const o = { id: doc.id || ('dc' + Date.now() + '_' + Math.random().toString(36).slice(2, 6)), nombre: txt(doc.nombre), sec: doc.sec || '', refs: Array.isArray(doc.refs) ? doc.refs.slice() : String(doc.refs || '').split(/[,;]\s*/).map(s => s.trim()).filter(Boolean), pedido: doc.pedido || '', limite: doc.limite || null, estado: EST.has(doc.estado) ? doc.estado : 'solicitado', por: nomU(d, doc.por) };
    if (doc.req) o.req = doc.req; if (Array.isArray(doc.reqs) && doc.reqs.length) o.reqs = doc.reqs.slice();
    if (txt(doc.nota)) o.nota = txt(doc.nota); if (doc.recibido) o.recibido = doc.recibido;
    const ar = adjsDoc(doc, d, false).map(id => archivo(id, d, x)).filter(Boolean); if (ar.length) o.archivos = ar;
    if (doc.negado && o.estado === 'negado') { const N = doc.negado, ng = { fecha: N.fecha || x.hoy, quien: txt(N.quien), cargo: txt(N.cargo), motivo: txt(N.motivo) }, na = adjsDoc(doc, d, true).map(id => archivo(id, d, x)).filter(Boolean); if (na.length) { ng.adj = na[na.length - 1]; if (na.length > 1) o.archivos = (o.archivos || []).concat(na.slice(0, -1)); } o.negado = ng; }
    return o;
  };
  const docsHay = d => docsNube(d).length > 0 || (d.reqs || []).length > 0;
  const docsAplicar = (d, S, x) => {
    S.docs = S.docs || []; S.reqs = S.reqs || [];
    const R0 = S.reqs.map(r => r.n), choca = new Set((d.reqs || []).filter(r => { const e = S.reqs.find(z => z.n === r.n); return e && e.corr !== r.corr; }).map(r => r.n)), mapa = {};
    docsNube(d).forEach(doc => {
      const e = S.docs.find(z => z.id === doc.id) || S.docs.find(z => nrm(z.nombre) === nrm(doc.nombre));
      const n = docERP(doc, d, x);
      if (e) { mapa[doc.id] = e.id; const rs = new Set((e.archivos || []).map(a => a.ruta)), mas = (n.archivos || []).filter(a => !rs.has(a.ruta)); if (mas.length) e.archivos = (e.archivos || []).concat(mas); return; }
      if (n.req && choca.has(n.req)) { delete n.req; delete n.reqs; }
      if (n.reqs) { n.reqs = n.reqs.filter(k => !choca.has(k)); if (!n.reqs.length) delete n.reqs; }
      mapa[doc.id] = n.id; S.docs.push(n);
    });
    (d.reqs || []).forEach(r => {
      if (choca.has(r.n) || R0.includes(r.n)) return;
      const o = cp(r); o.docs = (o.docs || []).map(id => mapa[id] || id).filter(id => S.docs.some(z => z.id === id)); o.reiter = (o.reiter || []).map(id => mapa[id] || id).filter(id => S.docs.some(z => z.id === id)); o.por = nomU(d, r.por); o.nube = true;
      S.reqs.push(o);
    });
    S.reqs.sort((a, b) => (a.n || 0) - (b.n || 0));
  };

  const MW_NO = new Set(['fechaReq']);
  const mwNube = d => Object.entries(d.mw || {}).filter(([k, v]) => !MW_NO.has(k) && (typeof v === 'string' || typeof v === 'number') && txt(v));
  const mwERP = S => Object.entries(S.mw || {}).filter(([k, v]) => !MW_NO.has(k) && (typeof v === 'string' || typeof v === 'number') && txt(v));

  return [
    { k: 'legal-docs', t: 'Requerimientos y documentos pedidos al cliente', usa: ['docs', 'reqs'], pantalla: 'aud-docinicio',
      hay: docsHay,
      nube: d => { const L = docsNube(d), ar = L.filter(z => (z.adj || []).length).length, ng = L.filter(z => z.estado === 'negado').length, R = (d.reqs || []).length; return [cuenta(L.length, 'documento pedido', 'documentos pedidos'), R && cuenta(R, 'requerimiento', 'requerimientos'), ar && cuenta(ar, 'con archivo', 'con archivo'), ng && cuenta(ng, 'negado', 'negados')].filter(Boolean).join(', '); },
      erp: S => { const L = (S.docs || []).filter(z => txt(z.nombre)), R = (S.reqs || []).length; return L.length || R ? [cuenta(L.length, 'documento pedido', 'documentos pedidos'), R && cuenta(R, 'requerimiento', 'requerimientos')].filter(Boolean).join(', ') : ''; },
      aplicar: docsAplicar },
    { k: 'legal-datos', t: 'Datos para los documentos del encargo', usa: ['mw'], pantalla: 'aud-legal',
      hay: d => mwNube(d).length > 0,
      nube: d => { const L = mwNube(d), M = Object.fromEntries(L); return cuenta(L.length, 'dato', 'datos') + (M.ENTIDAD ? ' · ' + txt(M.ENTIDAD) : '') + (M.REP ? ' · representante ' + txt(M.REP) : ''); },
      erp: S => { const n = mwERP(S).length; return n ? cuenta(n, 'dato', 'datos') : ''; },
      aplicar: (d, S) => { S.mw = S.mw || {}; mwNube(d).forEach(([k, v]) => { S.mw[k] = String(v).trim(); }); } },
    { k: 'conf', t: 'Confirmaciones externas y corte de documentos', usa: ['cedulas@confirmaciones', 'cedulas@corte'], pantalla: 'aud-confirmaciones',
      hay: confHay,
      nube: d => { const C = confRows(d), T = corteRows(d), rec = C.filter(z => z.r.status === 'Recibido').length, L = ceds(d, 'confirmaciones', 'corte'), au = L.length && L.every(c => (c.firmas || {}).autorizo); return [cuenta(C.length, 'tercero', 'terceros') + (C.length ? ` (${rec} ${rec === 1 ? 'respondido' : 'respondidos'})` : ''), T.length && cuenta(T.length, 'documento de corte', 'documentos de corte'), au && 'autorizada'].filter(Boolean).join(', '); },
      erp: S => { const H = S.conf; if (!H) return ''; const n = (H.lista || []).length, f = ((H.corte || {}).filas || []).length, fi = ROLES.some(k => (H.firmas || {})[k]); if (!n && !f && !fi && !txt(H.obs) && !txt(H.conclusion)) return ''; return [cuenta(n, 'tercero', 'terceros'), f && cuenta(f, 'documento de corte', 'documentos de corte'), cerradaERP(H) && 'autorizada en el ERP: no se cambia'].filter(Boolean).join(', '); },
      aplicar: confAplicar },
    { k: 'exped', t: 'Expedientes de personal', usa: ['cedulas@expedientes'], pantalla: 'aud-expedientes',
      hay: expHay,
      nube: d => { const T = trabNube(d), L = ceds(d, 'expedientes'), au = L.length && L.every(c => (c.firmas || {}).autorizo); return [cuenta(T.length, 'trabajador', 'trabajadores'), au && 'autorizada'].filter(Boolean).join(', '); },
      erp: S => { const H = S.exped; if (!H) return ''; const n = (H.trab || []).length, fi = ROLES.some(k => (H.firmas || {})[k]); if (!n && !fi && !txt(H.obs) && !txt(H.conclusion)) return ''; return [cuenta(n, 'trabajador', 'trabajadores') + (n && (H.trab || []).some(t => t.erp) ? ' de Planillas del ERP' : ''), cerradaERP(H) && 'autorizada en el ERP: no se cambia'].filter(Boolean).join(', '); },
      aplicar: expAplicar }
  ];
})());
(() => {
  const cp = o => JSON.parse(JSON.stringify(o));
  const tx = v => String(v == null ? '' : v).trim();
  const nrm = s => tx(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  const num = v => { const n = typeof v === 'number' ? v : parseFloat(String(v == null ? '' : v).replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const cnt = (n, a, b) => `${n} ${n === 1 ? a : b}`;
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
  const cerr = H => !!(H && H.firmas && H.firmas.autorizo);
  const CERR = ' · autorizada en el ERP: reábrela para pasar lo de la nube';
  const usr = (d, id) => (d.usuarios || []).find(u => u && u.id === id) || null;
  const nomU = (d, id) => { const u = usr(d, id); return u ? tx(u.nombre || u.ini || u.email) : ''; };
  const mailU = (d, id) => { const u = usr(d, id); return u ? tx(u.email).toLowerCase() : ''; };
  const firmaNube = (d, id, en) => ({ nombre: nomU(d, id) || 'De AuditOS', email: mailU(d, id), en: en || '', nube: true });
  const tsDe = id => { const m = /^[a-z]+(\d{12,13})/.exec(String(id || '')); return m ? new Date(+m[1]).toISOString() : ''; };
  const PRI = ['Alta', 'Media', 'Baja'];
  const OP_N = { limpia: 'opinión limpia', salvedad: 'opinión con salvedades', adversa: 'opinión adversa', abstencion: 'abstención de opinión' };
  const RES = { confirmado: 'acepta', modificado: 'modificado', desvanecido: 'desvanecido', penal: 'penal' };

  const halDe = d => (d.hallazgos || []).filter(h => h && !h.penal && (tx(h.titulo) || tx(h.hallazgo)));
  const igual = (y, h) => y.id === h.id || (nrm(y.titulo) && nrm(y.titulo) === nrm(h.titulo) && nrm(y.hallazgo) === nrm(h.hallazgo));
  const mapaHal = (d, S) => { const M = {}; halDe(d).forEach(h => { const y = (S.hallazgos || []).find(z => igual(z, h)); if (y) M[h.id] = y.id; }); return M; };
  const resDisc = (d, id) => { const i = d.disc && d.disc.items && d.disc.items[id]; return i ? RES[i.res] || '' : ''; };

  const LET_A = [[/caja|banco|efectivo|equivalente/, 'A'], [/inversion/, 'B'], [/cobrar|cliente|deudor|anticipo/, 'C'], [/inventario|existencia|mercader/, 'D'], [/propiedad|planta|equipo|mobiliario|vehicul|maquinaria|terreno|edificio|depreciaci/, 'E'], [/intangible|diferid|cargos diferidos|otros activos/, 'F']];
  const LET_P = [[/proveedor|cuentas por pagar|acreedor/, 'AA'], [/prestamo|financier|hipotec|bancari|largo plazo/, 'BB'], [/laboral|prestacion|indemniz|provision|igss|aguinaldo|bono/, 'CC'], [/impuesto|isr|iva|fiscal|tributar/, 'DD']];
  const letraERP = r => { const n = nrm(r && r.concepto); if (!r) return null; if (r.grupo === 'patrimonio') return 'EE'; const L = r.grupo === 'activo' ? LET_A : r.grupo === 'pasivo' ? LET_P : []; const x = L.find(([re]) => re.test(n)); return x ? x[1] : null; };
  const KIND = { ingreso: '10', otro_ing: '10', ing_fin: '10', costo: '20', gasto_v: '30', gasto_a: '30', gasto: '30', otro_gasto: '30', gasto_fin: '30', impuesto: '30' };
  function notasMap(d) {
    const T = (d.notas && d.notas.txt) || {}, out = {}, add = (k, t, txt) => { if (!k || !tx(txt)) return; (out[k] = out[k] || []).push({ t, txt: tx(txt) }); }, perdidas = [];
    add('gen', 'Constitución y actividad de la entidad', T.entidad);
    add('bases', 'Bases de preparación', T.bases); add('bases', 'Políticas contables significativas', T.politicas);
    add('post', 'Hechos posteriores', T.posteriores);
    const R = ((d.bg && d.bg.rubros) || []), er = (d.cents || []).find(c => c && c.principal && c.tipo === 'er');
    Object.keys(T).forEach(k => {
      if (!tx(T[k])) return;
      const m = /^bg:(.+)$/.exec(k), e = /^er:(.+)$/.exec(k);
      if (m) { const r = R.find(z => z.letra === m[1]), l = letraERP(r); if (l) add(l, (r && r.concepto) || 'Rubro ' + m[1], T[k]); else perdidas.push((r && r.concepto) || 'Rubro ' + m[1]); return; }
      if (e) { const g = er && (er.grupos || []).find(z => z.id === e[1]), l = g && KIND[g.kind]; if (l) add(l, g.nombre || 'Resultados', T[k]); else perdidas.push((g && g.nombre) || 'Grupo ' + e[1]); return; }
      if (!['entidad', 'bases', 'politicas', 'posteriores'].includes(k)) perdidas.push({ isr: 'Impuesto sobre la renta', ajustes: 'Ajustes de auditoría', aprobacion: 'Aprobación de los estados financieros' }[k] || k);
    });
    const txt = {}; Object.entries(out).forEach(([k, L]) => { txt[k] = L.length === 1 ? L[0].txt : L.map(x => x.t + '\n' + x.txt).join('\n\n'); });
    return { txt, perdidas };
  }

  const RE_UTIL = /(utilidad|perdida|resultado|excedente)/;
  const RE_EJ = /(ejercicio|periodo|neta|del ano)/;
  function ecpCols(d, S) {
    const E = d.ecp || {}, CEN = typeof window !== 'undefined' && window.MonterrosoAudCen, X = CEN && CEN.cuentas ? CEN.cuentas(cp(S)) : [], EE = X.filter(y => y.letra === 'EE'), usado = new Set(), M = {};
    const pal = s => nrm(s).split(' ').filter(w => w.length > 4);
    (E.cols || []).forEach(c => {
      const n = nrm(c.n); let y = EE.find(z => !usado.has(z.cod) && nrm(z.nom) === n);
      if (!y) { const P = pal(c.n); let best = null, bs = 0; EE.forEach(z => { if (usado.has(z.cod)) return; const Q = pal(z.nom), s = P.filter(w => Q.some(q => q.slice(0, 6) === w.slice(0, 6))).length; if (s > bs) { bs = s; best = z; } }); y = best; }
      if (y) { usado.add(y.cod); M[c.id] = y.cod; }
    });
    return { M, EE };
  }

  const hayTxt = o => !!o && Object.values(o).some(v => typeof v === 'string' ? !!v.trim() : v === true);

  window.__NT = (window.__NT || []).concat([
    { k: 'hallazgos', t: 'Hallazgos y carta a la gerencia', usa: ['hallazgos'], pantalla: 'aud-hallazgos',
      hay: d => halDe(d).length > 0,
      nube: d => { const L = halDe(d), ap = L.filter(h => h.aprob === 'aprobado').length, no = L.filter(h => h.aprob === 'rechazado').length, pe = (d.hallazgos || []).filter(h => h && h.penal).length; return [cnt(L.length, 'hallazgo', 'hallazgos'), ap && cnt(ap, 'aprobado', 'aprobados'), no && cnt(no, 'no aprobado', 'no aprobados'), L.length - ap - no ? (L.length - ap - no) + ' por aprobar' : '', pe && cnt(pe, 'indicio penal', 'indicios penales')].filter(Boolean).join(', '); },
      erp: S => { const L = S.hallazgos || []; if (!L.length) return ''; const ap = L.filter(h => h.aprob === 'aprobado').length; return cnt(L.length, 'hallazgo', 'hallazgos') + (ap ? ', ' + cnt(ap, 'aprobado', 'aprobados') : '') + (cerr(S.hall) ? CERR : ''); },
      aplicar: (d, S, x) => {
        if (cerr(S.hall)) return;
        S.hallazgos = Array.isArray(S.hallazgos) ? S.hallazgos : [];
        const usados = new Set(S.hallazgos.map(h => Number(h.n) || 0)); let max = Math.max(0, ...usados);
        halDe(d).forEach(h => {
          if (S.hallazgos.some(y => igual(y, h))) return;
          let n = Number(h.n) || 0; if (!n || usados.has(n)) n = ++max; else max = Math.max(max, n); usados.add(n);
          let cond = tx(h.hallazgo), crit = tx(h.criterio); const k = cond.lastIndexOf(' Criterio: '); if (!crit && k > 0) { crit = cond.slice(k + 11).trim(); cond = cond.slice(0, k).trim(); }
          S.hallazgos.push({ id: tx(h.id) || 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), n, titulo: tx(h.titulo), hallazgo: cond, criterio: crit, implicacion: tx(h.implicacion), riesgo: tx(h.riesgo), recom: tx(h.recom), responsable: tx(h.responsable), comentarios: tx(h.comentarios), prioridad: PRI.includes(h.prioridad) ? h.prioridad : 'Media', ref: tx(h.ref), aprob: ['aprobado', 'rechazado'].includes(h.aprob) ? h.aprob : '', autor: '', creado: tsDe(h.id) || x.hoy, penal: resDisc(d, h.id) === 'penal', nube: true });
        });
      } },

    { k: 'disc', t: 'Discusión de hallazgos con la administración', usa: ['disc'], pantalla: 'aud-discusion',
      hay: d => { const D = d.disc; return !!D && (Object.values(D.items || {}).some(i => i && (i.res || tx(i.arg) || tx(i.doc) || tx(i.concl))) || !!tx(D.fecha) || !!tx(D.lugar) || !!tx(D.asistentes)); },
      nube: d => { const D = d.disc, n = Object.values(D.items || {}).filter(i => i && i.res).length, dv = Object.values(D.items || {}).filter(i => i && i.res === 'desvanecido').length; return [cnt(n, 'hallazgo con resultado', 'hallazgos con resultado'), dv && cnt(dv, 'desvanecido', 'desvanecidos'), D.fecha && 'reunión del ' + fdl(D.fecha), D.cerrada && 'acta cerrada'].filter(Boolean).join(', '); },
      erp: S => { const D = S.disc; if (!D) return ''; const n = Object.values(D.items || {}).filter(i => i && i.res).length; if (!n && !D.fecha && !D.cerrada && !tx(D.lugar)) return ''; return cnt(n, 'hallazgo con resultado', 'hallazgos con resultado') + (D.cerrada ? ` · cerrada el ${fdl(D.cerrada)}: reábrela para pasar lo de la nube` : ''); },
      aplicar: (d, S, x) => {
        const V = S.disc || {}; if (V.cerrada) return;
        const D = d.disc, M = mapaHal(d, S), items = cp(V.items || {});
        Object.entries(D.items || {}).forEach(([id, i]) => { const to = M[id]; if (!to || !i) return; const o = { arg: tx(i.arg), doc: tx(i.doc), res: RES[i.res] || '', concl: tx(i.concl) }; if (o.res === 'modificado') o.cambio = tx(i.cambio); items[to] = o; });
        const N = { fecha: tx(D.fecha), lugar: tx(D.lugar), asist: tx(D.asistentes), items };
        if (V.acta) N.acta = cp(V.acta);
        if (D.cerrada) { N.cerrada = /^\d{4}-\d{2}-\d{2}/.test(N.fecha) ? N.fecha.slice(0, 10) : x.hoy; N.cerradaPor = 'AuditOS'; (S.hallazgos || []).forEach(h => { const it = items[h.id]; if (it) h.penal = it.res === 'penal'; }); }
        N.nube = { en: x.hoy, por: x.por };
        S.disc = N;
      } },

    { k: 'op', t: 'Opinión y dictamen', usa: ['opinion'], pantalla: 'aud-opinion',
      hay: d => { const o = d.opinion; return !!o && (!!o.manual || !!tx(o.razon) || !!o.generalizado || !!o.limitacion || !!tx(o.limTexto) || !!tx(o.enfasis) || !!tx(o.otras)); },
      nube: d => { const o = d.opinion; return [o.manual ? (OP_N[o.manual] || o.manual) + ' (decidida a mano)' : 'opinión propuesta sola', o.limitacion && (o.limGen ? 'limitación generalizada' : 'limitación al alcance'), o.generalizado && 'efecto generalizado', tx(o.enfasis) && 'párrafo de énfasis', tx(o.otras) && 'otras cuestiones'].filter(Boolean).join(', '); },
      erp: S => { const o = S.op; if (!o || !(o.manual || tx(o.razon) || o.generalizado || o.limitacion || tx(o.enfasis) || tx(o.otras) || o.pdf)) return ''; return (o.manual ? OP_N[o.manual] || o.manual : 'opinión propuesta sola') + (o.pdf ? ' · con PDF' : '') + (cerr(o) ? CERR : ''); },
      aplicar: (d, S) => {
        if (cerr(S.op)) return;
        const o = d.opinion, H = S.op = S.op || {}; H.firmas = H.firmas || {};
        H.manual = OP_N[o.manual] ? o.manual : ''; H.razon = tx(o.razon); H.generalizado = !!o.generalizado; H.limitacion = !!o.limitacion; H.limGen = !!(o.limitacion && o.limGen);
        if (tx(o.limTexto)) H.limTexto = String(o.limTexto); else delete H.limTexto;
        H.enfasis = String(o.enfasis || ''); H.otras = String(o.otras || '');
      } },

    { k: 'finPost', t: 'Hechos posteriores y carta de representación', usa: ['repr'], pantalla: 'aud-posteriores',
      hay: d => hayTxt(d.repr) || !!tx(d.notas && d.notas.txt && d.notas.txt.posteriores) || !!(d.opinion && d.opinion.marcha),
      nube: d => { const r = d.repr || {}; return [hayTxt(r) && 'carta de representación' + (tx(r.repNombre) ? ' (firma ' + tx(r.repNombre) + ')' : ''), tx(d.notas && d.notas.txt && d.notas.txt.posteriores) && 'hechos posteriores escritos', d.opinion && d.opinion.marcha && 'incertidumbre de empresa en funcionamiento'].filter(Boolean).join(', '); },
      erp: S => { const H = S.finPost; if (!H) return ''; const r = H.repr || {}, P = H.post || {}, G = H.marcha || {}; const L = [hayTxt(r) && 'carta de representación', tx(P.otros) && 'hechos posteriores escritos', P.erp && 'movimientos del ERP', G.concl && 'empresa en funcionamiento concluida', H.carta && 'carta en PDF'].filter(Boolean); return L.length ? L.join(', ') + (cerr(H) ? CERR : '') : ''; },
      aplicar: (d, S) => {
        if (cerr(S.finPost)) return;
        const H = S.finPost = S.finPost || {}; H.firmas = H.firmas || {}; H.post = H.post || {}; H.marcha = H.marcha || {}; H.repr = H.repr || {};
        const r = d.repr || {}; ['compromiso', 'dirFirma', 'repNombre', 'repCargo', 'partes', 'litigios', 'otras'].forEach(k => { if (r[k] != null) H.repr[k] = String(r[k]); });
        const po = tx(d.notas && d.notas.txt && d.notas.txt.posteriores); if (po) H.post.otros = po;
        if (d.opinion && d.opinion.marcha && !H.marcha.concl) H.marcha.concl = 'incierta';
      } },

    { k: 'finRaz', t: 'Analítica final · resultados del año anterior', usa: ['razHist'], pantalla: 'aud-razones',
      hay: d => (d.razHist || []).some(h => h && tx(h.y) && (num(h.ven) || num(h.cos) || num(h.net))),
      nube: d => { const L = (d.razHist || []).filter(h => h && tx(h.y) && (num(h.ven) || num(h.cos) || num(h.net))); return cnt(L.length, 'año capturado', 'años capturados') + ': ' + L.map(h => tx(h.y)).join(', ') + ' (solo pasa el año anterior a esta auditoría)'; },
      erp: S => { const H = S.finRaz; if (!H) return ''; const P = H.prev, e = Object.values(H.prevER || {}).some(v => tx(v) !== ''); if (!P && !e) return ''; return [P && (P.fuente === 'auditoria' ? 'año anterior de la auditoría pasada' : 'año anterior de la apertura del ERP'), e && 'resultados del año anterior escritos'].filter(Boolean).join(', ') + (cerr(H) ? CERR : ''); },
      aplicar: (d, S, x) => {
        if (cerr(S.finRaz)) return;
        const y = String(Number(x.a && x.a.anio) - 1), h = (d.razHist || []).find(z => z && tx(z.y) === y); if (!h) return;
        const H = S.finRaz = S.finRaz || {}; H.firmas = H.firmas || {}; H.expl = H.expl || {}; H.prevER = H.prevER || {};
        if (H.prev && H.prev.fuente === 'auditoria') return;
        H.prevER['10'] = r2(num(h.ven)); H.prevER['20'] = r2(num(h.cos)); H.prevER['30'] = r2(num(h.ven) - num(h.cos) - num(h.net));
      } },

    { k: 'ecp', t: 'Cambios en el patrimonio', usa: ['ecp'], pantalla: 'aud-patrimonio',
      hay: d => { const E = d.ecp; return !!(E && (E.cols || []).length && (E.filas || []).length); },
      nube: d => { const E = d.ecp; return `${cnt(E.cols.length, 'columna', 'columnas')} (${E.cols.map(c => tx(c.n)).join(', ')}) y ${cnt(E.filas.length, 'fila', 'filas')}`; },
      erp: S => { const E = S.ecp; if (!E || !(E.filas || []).length) return ''; return cnt(E.filas.length, 'fila', 'filas') + (E.erp ? ' traídas del ERP' : '') + (cerr(E) ? CERR : ''); },
      aplicar: (d, S, x) => {
        if (cerr(S.ecp)) return;
        const { M } = ecpCols(d, S); if (!Object.keys(M).length) return;
        const E = d.ecp, H = S.ecp = S.ecp || { cols: [], filas: [] }; H.firmas = H.firmas || {};
        const mano = (H.filas || []).filter(f => f.fuente === 'mano'), filas = [];
        E.filas.forEach((f, i) => {
          if (!f || f.memo) return; const n = nrm(f.n); if (f.t !== 'ini' && RE_UTIL.test(n) && RE_EJ.test(n)) return;
          const v = {}; Object.entries(M).forEach(([cid, cod]) => { const z = num(f.v && f.v[cid]); if (z) v[cod] = r2(z); });
          if (f.t !== 'ini' && !Object.keys(v).length) return;
          filas.push({ id: f.t === 'ini' ? '_ini' : 'n' + i, n: tx(f.n) || (f.t === 'ini' ? 'Saldos al inicio del año' : 'Movimiento'), t: f.t === 'ini' ? 'ini' : 'mov', fuente: 'nube', v });
        });
        H.filas = filas.concat(cp(mano)); delete H.erp; H.nube = { en: x.hoy, por: x.por };
      } },

    { k: 'inf', t: 'Estados auditados · notas', usa: ['notas'], pantalla: 'aud-estados',
      hay: d => Object.keys(notasMap(d).txt).length > 0,
      nube: d => { const N = notasMap(d), k = Object.keys(N.txt).length; return cnt(k, 'nota escrita', 'notas escritas') + (N.perdidas.length ? ` · ${cnt(N.perdidas.length, 'nota no tiene', 'notas no tienen')} lugar en el ERP (${N.perdidas.join(', ')})` : ''); },
      erp: S => { const H = S.inf; if (!H) return ''; const k = Object.keys(H.notas || {}).length; if (!k && !H.pdf) return ''; return cnt(k, 'nota corregida a mano', 'notas corregidas a mano') + (H.pdf ? ' · con PDF' : '') + (cerr(H) ? CERR : ''); },
      aplicar: (d, S) => {
        if (cerr(S.inf)) return;
        const N = notasMap(d), H = S.inf = S.inf || {}; H.firmas = H.firmas || {}; H.notas = H.notas || {};
        Object.entries(N.txt).forEach(([k, v]) => { H.notas[k] = v; });
      } },

    { k: 'memo', t: 'Memorando de conclusión · conclusión general', usa: ['cierre'], pantalla: 'aud-memo',
      hay: d => hayTxt(d.cierre),
      nube: d => { const c = d.cierre; return [tx(c.escepticismo) && 'escepticismo profesional', tx(c.incorrecciones) && 'incorrecciones y su efecto', tx(c.riesgos) && 'nuevos factores de riesgo', tx(c.conclusion) && 'conclusión'].filter(Boolean).join(', '); },
      erp: S => { const M = S.memo; if (!M) return ''; const g = !!(M.txt && tx(M.txt.gen)), L = [g && 'conclusión general escrita', M.pdf && 'memorando en PDF'].filter(Boolean); return L.length ? L.join(', ') + (cerr(M) ? CERR : '') : ''; },
      aplicar: (d, S) => {
        const M = S.memo = S.memo || {}; M.txt = M.txt || {}; M.base = M.base || {}; M.firmas = M.firmas || {}; if (cerr(M)) return;
        const c = d.cierre, t = [tx(c.escepticismo) && 'Escepticismo profesional: ' + tx(c.escepticismo), tx(c.incorrecciones) && 'Incorrecciones identificadas y su efecto: ' + tx(c.incorrecciones), tx(c.riesgos) && 'Nuevos factores de riesgo: ' + tx(c.riesgos), tx(c.conclusion)].filter(Boolean).join('\n\n');
        if (t) { M.txt.gen = t; delete M.base.gen; }
      } },

    { k: 'horas', t: 'Horas del equipo', usa: ['horas'], pantalla: 'aud-horas',
      hay: d => ((d.horas && d.horas.log) || []).some(z => z && num(z.h) > 0),
      nube: d => { const L = d.horas.log.filter(z => z && num(z.h) > 0); return `${cnt(L.length, 'registro', 'registros')}, ${r2(L.reduce((s, z) => s + num(z.h), 0))} h`; },
      erp: S => { const L = (S.horas && S.horas.log) || []; return L.length ? `${cnt(L.length, 'registro', 'registros')}, ${r2(L.reduce((s, z) => s + num(z.h), 0))} h` : ''; },
      aplicar: (d, S, x) => {
        const H = S.horas = S.horas || {}; H.log = Array.isArray(H.log) ? H.log : [];
        const ya = new Set(H.log.map(z => z.id));
        d.horas.log.forEach((z, i) => {
          if (!z || !(num(z.h) > 0)) return; const id = tx(z.id) || 'hhn' + i; if (ya.has(id)) return; ya.add(id);
          H.log.push({ id, f: tx(z.f).slice(0, 10) || x.hoy, email: mailU(d, z.u) || nomU(d, z.u) || 'AuditOS', h: r2(num(z.h)), proc: tx(z.proc), nota: tx(z.nota), por: nomU(d, z.u) || 'AuditOS', en: tsDe(z.id) || x.hoy, nube: true });
        });
      } },

    { k: 'cierre', t: 'Cierre y archivo final', usa: ['entrega'], pantalla: 'aud-cierre',
      hay: d => !!(d.entrega && d.entrega.f),
      nube: d => `auditoría marcada como cerrada el ${fdl(String(d.entrega.f).slice(0, 10))}${nomU(d, d.entrega.u) ? ' por ' + nomU(d, d.entrega.u) : ''}: pasa como firma de «Autorizó»`,
      erp: S => { const C = S.cierre; if (!C) return ''; const f = Object.keys(C.firmas || {}).length; if (!f && !tx(C.lecciones) && !tx(C.proximo)) return ''; return [tx(C.lecciones) && 'lecciones escritas', f && cnt(f, 'firma', 'firmas')].filter(Boolean).join(', ') + (cerr(C) ? ' · autorizada en el ERP: no se cambia' : ''); },
      aplicar: (d, S) => {
        const C = S.cierre = S.cierre || {}; C.firmas = C.firmas || {}; if (cerr(C)) return;
        C.firmas.autorizo = firmaNube(d, d.entrega.u, String(d.entrega.f));
      } },

    { k: 'mesa', t: 'Mesa de propuestas de la IA', usa: ['mesa'], pantalla: 'aud-mesa',
      hay: d => (d.mesa || []).some(z => z && (z.tipo === 'hallazgo' || z.tipo === 'partida')),
      nube: d => { const L = (d.mesa || []).filter(z => z && (z.tipo === 'hallazgo' || z.tipo === 'partida')), p = L.filter(z => z.estado === 'nueva' || z.estado === 'espera_dato').length, o = (d.mesa || []).length - L.length; return `${cnt(L.length, 'propuesta', 'propuestas')} de hallazgos y partidas${p ? ', ' + p + ' por decidir' : ''}${o ? ` · ${cnt(o, 'propuesta de otro tipo no tiene', 'propuestas de otro tipo no tienen')} lugar en el ERP` : ''}`; },
      erp: S => { const L = Array.isArray(S.mesa) ? S.mesa : []; if (!L.length) return ''; const p = L.filter(z => z.estado === 'nueva' || z.estado === 'espera_dato').length; return cnt(L.length, 'propuesta', 'propuestas') + (p ? ', ' + p + ' por decidir' : ''); },
      aplicar: (d, S, x) => {
        S.mesa = Array.isArray(S.mesa) ? S.mesa : []; if (!Array.isArray(S.mesaPed)) S.mesaPed = [];
        const visto = new Set(S.mesa.map(z => z.tipo + '|' + nrm(z.titulo))), ids = new Set(S.mesa.map(z => z.id));
        (d.mesa || []).forEach(z => {
          if (!z || (z.tipo !== 'hallazgo' && z.tipo !== 'partida')) return;
          const titulo = tx(z.titulo) || (z.tipo === 'hallazgo' ? 'Hallazgo' : 'Partida de ajuste'), key = z.tipo + '|' + nrm(titulo); if (ids.has(z.id) || visto.has(key)) return;
          let ed;
          if (z.tipo === 'hallazgo') { const e = z.ed || z.payload || {}; ed = { titulo: tx(e.titulo) || titulo, hallazgo: tx(e.hallazgo), criterio: tx(e.criterio), implicacion: tx(e.implicacion), riesgo: tx(e.riesgo), recom: tx(e.recom), prioridad: PRI.includes(e.prioridad) ? e.prioridad : 'Media', responsable: tx(e.responsable), ref: tx(e.ref) }; if (!ed.hallazgo && !tx(z.resumen)) return; }
          else { const p = z.payload || {}, L = (Array.isArray(p.lineas) ? p.lineas : []).map(l => ({ cuenta: tx(l && l.cuenta), debe: r2(Math.abs(num(l && l.debe))), haber: r2(Math.abs(num(l && l.haber))) })).filter(l => l.cuenta && (l.debe || l.haber)); if (L.length < 2) return; ed = { tipo: p.tipo === 'reclasificacion' ? 'reclasificacion' : 'ajuste', concepto: tx(p.concepto) || titulo, origen: tx(p.origen), lineas: L }; }
          const ev = (z.evidencia || []).map(e => ({ fuente: tx(e && (e.archivo || e.fuente)), detalle: [e && e.hoja && 'hoja ' + tx(e.hoja), e && e.fila && 'fila ' + tx(e.fila), e && e.pagina && 'página ' + tx(e.pagina), e && tx(e.nota || e.detalle)].filter(Boolean).join(' · ') })).filter(e => e.fuente || e.detalle);
          const cr = (z.criterio || []).map(e => ({ fuente: tx(e && e.fuente), detalle: tx(e && e.detalle) })).filter(e => e.fuente || e.detalle);
          const faltan = (z.faltan || []).map(tx).filter(Boolean);
          let estado = ['nueva', 'espera_dato', 'agregada', 'descartada'].includes(z.estado) ? z.estado : 'nueva'; if (estado === 'nueva' && faltan.length) estado = 'espera_dato';
          const it = { id: tx(z.id) || 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), tipo: z.tipo, titulo, resumen: tx(z.resumen), certeza: ['alta', 'media', 'baja'].includes(z.certeza) ? z.certeza : '', estado, evidencia: ev, criterio: cr, faltan, ed, creado: tx(z.creado) || x.hoy, por: 'ia', pedido: '', pidio: '', nube: true };
          if (estado === 'agregada' || estado === 'descartada') { it.resuelto_por = nomU(d, z.resuelto_por) || tx(z.resuelto_por) || 'AuditOS'; const m = mailU(d, z.resuelto_por); if (m) it.resuelto_mail = m; it.resuelto = tx(z.resuelto) || x.hoy; if (tx(z.aplicado)) it.aplicado = tx(z.aplicado); if (estado === 'agregada') it.ir = z.tipo === 'hallazgo' ? 'aud-hallazgos' : 'aud-ajustes'; }
          S.mesa.push(it); ids.add(it.id); visto.add(key);
        });
      } }
  ]);
})();
window.MonterrosoAudNubeTodo = (() => {
  let A = null;
  const Z = { cache: new Map() };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const cuenta = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const kb = n => n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round((n || 0) / 1024)) + ' KB';
  const CONV = (() => { const L = window.__NT || []; delete window.__NT; return [].concat(L); })();
  const BUCKET = 'auditos-adjuntos', SUB_ADJ = 'Originales';

  const NOM = { encargo: 'Encargo', cliente: 'Datos del cliente', clientePersonal: 'Personal del cliente', bg: 'Balance y estado de resultados', cents: 'Centralizadoras y sumarias', partidas: 'Ajustes y reclasificaciones', ci: 'Control interno', docs: 'Documentos solicitados', cedulas: 'Cédulas y papeles', mw: 'Modelos Word (datos)', mwRtu: 'Datos sacados del RTU', mwTx: 'Textos de los modelos Word', mwEd: 'Ediciones de los modelos Word', hallazgos: 'Hallazgos', hs: 'Hallazgos sugeridos', proc: 'Procedimientos del programa', secciones: 'Secciones del programa', hitos: 'Plazos', asig: 'Asignaciones', usuarios: 'Equipo', bancos: 'Bancos y conciliaciones', libros: 'Mayor y diario', redaccion: 'Documentos de redacción', herr: 'Herramientas activadas', inv2: 'Inventario', invApoyo: 'Inventario de apoyo', aux: 'Auxiliares', mesa: 'Mesa de Claude', balanza: 'Balanza de comprobación', difs: 'Diferencias', omis: 'Omisiones', plan: 'Planilla y prestaciones', igss: 'Planillas del IGSS', fel: 'Facturas FEL', ruta: 'Ruta de la auditoría', mat: 'Materialidad', tes: 'Tesorería', captura: 'Captura de datos del cliente', capLog: 'Cambios en la captura', colab: 'Trabajo en equipo', areas: 'Conclusiones por área', areaGrupos: 'Áreas que unen clases', biblioUso: 'Plantillas que uso', log: 'Registro de cambios', flujo: 'Flujo de efectivo', fin: 'Estados financieros del cliente', entrega: 'Entrega', antig: 'Antigüedad de saldos', puestos: 'Puestos del equipo', ecp: 'Cambios en el patrimonio', horas: 'Horas', adjuntos: 'Documentos subidos', cierre: 'Cierre', fiscal: 'ISR, ISO y reserva legal', iva: 'IVA', ivaLib: 'Libros de IVA', clas: 'Clases de la centralizadora', razHist: 'Razones de años anteriores', rev: 'Revisiones', opinion: 'Opinión', niv: 'Niveles de códigos', rot: 'Rótulos', reqs: 'Requerimientos de información', notas: 'Notas a los estados', repr: 'Carta de representación', abog: 'Carta de abogados', pend: 'Pendientes con el cliente', pcc: 'Control de calidad', disc: 'Discusión de hallazgos', balPerfiles: 'Perfiles de balanza', ultImport: 'Última importación', respaldo: 'Último respaldo', v: 'Versión del formato' };
  const YA = { ruta: 'Ruta de la auditoría', balanza: 'Balanza', libros: 'Mayor y diario', aux: 'Auxiliares', inv2: 'Inventario', mat: 'Materialidad', ci: 'Riesgos y control interno', fiscal: 'ISR, IVA y planilla', iva: 'ISR, IVA y planilla', plan: 'ISR, IVA y planilla', usuarios: 'Equipo', encargo: 'Encargo', redaccion: 'Biblioteca', biblioUso: 'Biblioteca', adjuntos: 'Documentos en Originales', pend: 'Panel de trabajo', tes: 'Tesorería' };
  const cedYa = (c, X) => { if (!c) return ''; const t = c.tipo, r = String(c.ref || ''); if (window.MonterrosoAudTes && (window.MonterrosoAudTes.TIPOS || []).includes(t)) return 'Tesorería'; if (X && X.has('cedulas:' + r)) return X.get('cedulas:' + r);
    if (['cicuest', 'entrevista', 'muestreo'].includes(t) || (t === 'lista' && /^(N|F)-\d+$/.test(r)) || (t === 'matriz' && /^PL-(4[89]|5[0-4])$/.test(r))) return 'Riesgos y control interno';
    if (['libro', 'hoja', 'form'].includes(t)) return 'Biblioteca';
    if (window.MonterrosoAudCon && window.MonterrosoAudCon.claves().includes(r)) return 'Ficha 42 y agendas';
    for (const c0 of CONV) { const u = c0.usa || []; if (u.includes('cedulas:' + r) || u.includes('cedulas@' + t)) return c0.t; }
    return ''; };
  const claveYa = k => { if (YA[k]) return YA[k]; for (const c of CONV) if ((c.usa || []).includes(k)) return c.t; return ''; };

  function adjFaltan(d, S) { const L = (d.adjuntos || []).filter(x => x && x.id && x.path).concat(window.MonterrosoAudTes && window.MonterrosoAudTes.adjFuente ? window.MonterrosoAudTes.adjFuente(d) : []), H = S.nubeAdj || {}; return L.filter(x => !H[x.id]); }
  function nombresUnicos(L, S) {
    const usados = new Set(Object.values(S.nubeAdj || {}).map(x => String(x.nombre || '').toLowerCase())), out = new Map();
    L.forEach(x => { const n0 = String(x.n || 'documento').replace(/[\\/:*?"<>|]+/g, ' ').trim() || 'documento', p = n0.lastIndexOf('.'), base = p > 0 ? n0.slice(0, p) : n0, ext = p > 0 ? n0.slice(p) : '';
      let n = n0, i = 2; while (usados.has(n.toLowerCase())) n = `${base} (${i++})${ext}`; usados.add(n.toLowerCase()); out.set(x.id, n); });
    return out;
  }
  async function traerAdjuntos(d, S, a) {
    const L = adjFaltan(d, S), r = { ok: 0, mal: [], sin: '' }; if (!L.length) return r;
    if (!a.carpeta && !A.DEMO) { r.sin = 'la auditoría todavía no tiene carpeta'; return r; }
    const NB = window.MonterrosoAudNube; if (!NB || !NB.pedirSesion || !(await NB.pedirSesion())) { r.sin = 'no se entró a la nube de AuditOS'; return r; }
    const sb = NB._Z.sb, N = nombresUnicos(L, S); S.nubeAdj = S.nubeAdj || {};
    for (const x of L) {
      try {
        const { data, error } = await sb.storage.from(BUCKET).download(x.path); if (error || !data) throw new Error((error && error.message) || 'no se pudo bajar');
        const nombre = N.get(x.id), file = new File([data], nombre, { type: x.tipo || data.type || 'application/octet-stream' });
        const g = A.DEMO ? { ruta: '', nombre } : await A.subirAud(a.carpeta, SUB_ADJ, nombre, file); if (!g) { r.mal.push(`${x.n} (no se subió)`); continue; }
        S.nubeAdj[x.id] = { ruta: g.ruta, nombre: g.nombre, tam: file.size, en: new Date().toISOString(), de: x.n || '', por: x.por || '' }; r.ok++;
      } catch (e) { r.mal.push(`${x.n || x.id} (${e.message || e})`); }
    }
    return r;
  }

  function partes(d, S, a) {
    const P = [], x = { hoy: A.hoyISO(), por: A.iniciales(), a, anio: a.anio, get adj() { return S.nubeAdj || {}; } };
    const F = adjFaltan(d, S), T = (d.adjuntos || []).filter(y => y && y.id && y.path);
    if (F.length) P.push({ k: 'nt-adj', t: 'Documentos subidos a AuditOS', nube: `${cuenta(F.length, 'archivo', 'archivos')} · ${kb(F.reduce((s, y) => s + (Number(y.tam) || 0), 0))} · van a «${SUB_ADJ}»`, erp: '',
      aplicar: async () => { const r = await traerAdjuntos(d, S, a); Z.ultAdj = r;
        if (r.sin) A.aviso(`Los documentos de AuditOS no se trajeron: ${r.sin}. Vuelve a «Pasar lo de la nube» cuando ${r.sin.startsWith('la auditoría') ? 'tenga carpeta' : 'entres'}.`, 10000);
        else if (r.mal.length) A.aviso(`${cuenta(r.ok, 'documento traído', 'documentos traídos')} a «${SUB_ADJ}». No se pudieron: ${r.mal.slice(0, 4).join('; ')}${r.mal.length > 4 ? '…' : ''}. Vuelve a «Pasar lo de la nube» para intentar otra vez.`, 12000);
        else if (r.ok) A.aviso(`${cuenta(r.ok, 'documento traído', 'documentos traídos')} de AuditOS a «${SUB_ADJ}».`, 7000); } });
    else if (T.length && !(S.nubeAdj && Object.keys(S.nubeAdj).length)) S.nubeAdj = S.nubeAdj || {};
    CONV.forEach(c => {
      try { if (!c.hay(d)) return; P.push({ k: 'nt-' + c.k, t: c.t, nube: c.nube(d), erp: c.erp(S) || '', aplicar: () => c.aplicar(d, S, x) }); }
      catch (e) { }
    });
    return P;
  }

  const fechaISO = /^(\d{4})-(\d{2})-(\d{2})(T[\d:.]+Z?)?$/;
  function prim(v) {
    if (v === true) return 'Sí'; if (v === false) return 'No'; if (v == null || v === '') return '—';
    if (typeof v === 'number') return Number.isInteger(v) ? v.toLocaleString('es-GT') : v.toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const s = String(v), m = s.match(fechaISO); if (m) return `${m[3]}/${m[2]}/${m[1]}`;
    if (/<\/?[a-z][^>]*>/i.test(s)) return esc(s.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|h\d|li|tr)>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\n{3,}/g, '\n\n').trim());
    return esc(s);
  }
  const esPrim = v => v == null || ['string', 'number', 'boolean'].includes(typeof v);
  const pj = p => esc(JSON.stringify(p));
  function vista(v, prof, ruta) {
    if (esPrim(v)) return `<span class="aud-nt-v">${prim(v)}</span>`;
    if (Array.isArray(v)) {
      if (!v.length) return '<span class="aud-nt-v">—</span>';
      if (v.every(esPrim)) return `<span class="aud-nt-v">${v.slice(0, 200).map(prim).join(' · ')}${v.length > 200 ? ' …' : ''}</span>`;
      const n = v.length;
      return `<div class="aud-nt-lista">${v.slice(0, 40).map((it, i) => `<div class="aud-nt-it"><small class="aud-nt-n">${i + 1}</small><div>${vista(it, prof + 1, ruta.concat(i))}</div></div>`).join('')}${n > 40 ? `<p class="m-texto-suave">… y ${cuenta(n - 40, 'renglón más', 'renglones más')}.</p>` : ''}</div>`;
    }
    const E = Object.entries(v); if (!E.length) return '<span class="aud-nt-v">—</span>';
    const simple = y => esPrim(y) || (Array.isArray(y) && y.every(esPrim)), pr = E.filter(([, y]) => simple(y)), co = E.filter(([, y]) => !simple(y));
    return `${pr.length ? `<dl class="aud-nt-dl">${pr.slice(0, 120).map(([k, y]) => `<div><dt>${esc(k)}</dt><dd>${vista(y, prof + 1, ruta)}</dd></div>`).join('')}</dl>` : ''}${co.slice(0, 120).map(([k, y]) => prof > 6 ? `<p class="m-texto-suave">${esc(k)}: …</p>` : `<details class="aud-nt-sub" data-nt-p="${pj(ruta.concat(k))}"><summary>${esc(k)} <small>${resumen(y)}</small></summary><div class="aud-nt-pend"></div></details>`).join('')}`;
  }
  function resumen(v) {
    if (Array.isArray(v)) return cuenta(v.length, 'renglón', 'renglones');
    if (v && typeof v === 'object') return cuenta(Object.keys(v).length, 'dato', 'datos');
    return '';
  }

  function secciones(d) {
    const out = [], X = new Map(); CONV.forEach(c => { try { (c.usaDe ? c.usaDe(d) : []).forEach(u => X.set(u, c.t)); } catch (e) { } });
    Object.keys(d).sort((p, q) => (NOM[p] || p).localeCompare(NOM[q] || q, 'es')).forEach(k => {
      const v = d[k]; if (v == null || (typeof v === 'object' && !Object.keys(v).length)) return;
      if (k === 'cedulas') { Object.values(v).filter(c => c && typeof c === 'object').sort((p, q) => String(p.ref || '').localeCompare(String(q.ref || ''), 'es', { numeric: true })).forEach(c => out.push({ k: 'cedulas:' + (c.ref || c.id || ''), t: `Cédula ${c.ref || ''}${c.titulo ? ' · ' + c.titulo : ''}`, ya: cedYa(c, X), v: c, grupo: 'Cédulas y papeles' })); return; }
      out.push({ k, t: NOM[k] || k, ya: claveYa(k), v, grupo: '' });
    });
    return out;
  }

  async function copia(a) {
    const [cp, est] = await Promise.all([pedir('leer', { tabla: 'aud_nube', cliente_id: a.cliente_id, auditoria_id: a.id }), pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })]);
    const c = (cp.data || [])[0], e = (est.data || [])[0];
    return { d: c && c.data, S: (e && e.S) || {}, version: c && c.version };
  }

  function htmlAdj(d, S) {
    const L = (d.adjuntos || []).filter(x => x && x.id), H = S.nubeAdj || {}; if (!L.length) return '';
    return `<section class="aud-nt-adj"><h4>Documentos subidos a AuditOS · ${L.length}</h4><div class="aud-nt-lista">${L.map(x => { const h = H[x.id];
      return `<div class="aud-nt-af"><div class="aud-nt-am"><b>${esc(x.n || 'documento')}</b><small>${esc(kb(x.tam))}${x.por ? ' · subió ' + esc(x.por) : ''}${x.ts ? ' · ' + esc(new Date(x.ts).toLocaleDateString('es-GT')) : ''}</small><small>${h ? `En «${esc(SUB_ADJ)}» como ${esc(h.nombre)}` : '<span class="aud-nb-ya">Falta traerlo: usa «Pasar lo de la nube»</span>'}</small></div>${h ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-nt-ojo="${esc(x.id)}" title="Abre el documento guardado en la carpeta de la auditoría">👁 Ver</button>` : ''}</div>`; }).join('')}</div></section>`;
  }

  async function ver(a) {
    const h = A.abrirHoja('Todo lo de AuditOS', `<div class="erp-hoja-cuerpo aud-nt">${A.htmlBarra('Leyendo la copia de la nube')}</div>`, '');
    const caja = h.querySelector('.aud-nt');
    let C; try { C = await copia(a); } catch (x) { caja.innerHTML = `<p class="erp-rojo">No se pudo leer la copia: ${esc(x.message || x)}</p>`; return; }
    if (!C.d) { caja.innerHTML = '<p class="m-texto-suave">Esta auditoría no tiene copia de la nube de AuditOS.</p>'; return; }
    const SEC = secciones(C.d), nYa = SEC.filter(s => s.ya).length;
    caja.innerHTML = `<p class="m-texto-suave">«${esc(a.nombre)}» · copia de la nube, versión ${esc(String(C.version || 0))}. Todo lo que guardó AuditOS, para leer. ${cuenta(nYa, 'parte ya tiene', 'partes ya tienen')} su pantalla en el ERP; ${cuenta(SEC.length - nYa, 'se lee solo aquí', 'se leen solo aquí')} mientras le hacen la suya.</p>
      ${htmlAdj(C.d, C.S)}
      ${SEC.length > 12 ? '<label class="erp-campo aud-nt-bus"><span>Buscar</span><input type="search" data-nt-q placeholder="Hallazgos, bancos, B-1, opinión…" autocomplete="off"></label>' : ''}
      <div class="erp-chips aud-nt-chips" role="group" aria-label="Qué se ve"><button type="button" class="m-chip" aria-pressed="true" data-nt-f="" title="Todo lo que guardó AuditOS">Todo (${SEC.length})</button><button type="button" class="m-chip" aria-pressed="false" data-nt-f="solo" title="Lo que todavía no tiene pantalla en el ERP">Solo aquí (${SEC.length - nYa})</button><button type="button" class="m-chip" aria-pressed="false" data-nt-f="ya" title="Lo que ya pasa a una pantalla del ERP">Con pantalla (${nYa})</button></div>
      <div class="aud-nt-secs">${SEC.map((s, i) => `<details class="aud-nt-sec" data-nt-i="${i}" data-nt-ya="${s.ya ? 1 : 0}" data-nt-txt="${esc((s.t + ' ' + s.k).toLowerCase())}"><summary><b>${esc(s.t)}</b><small>${s.ya ? 'Pasa a «' + esc(s.ya) + '»' : 'Se lee aquí'}${resumen(s.v) ? ' · ' + esc(resumen(s.v)) : ''}</small></summary><div class="aud-nt-cue"></div></details>`).join('')}</div>`;
    let f = '', q = '';
    const filtrar = () => caja.querySelectorAll('.aud-nt-sec').forEach(el => { const okF = !f || (f === 'ya') === (el.dataset.ntYa === '1'), okQ = !q || el.dataset.ntTxt.includes(q) || (el.open && el.textContent.toLowerCase().includes(q)); el.hidden = !(okF && okQ); });
    const en = (v, r) => r.reduce((o, k) => o == null ? o : o[k], v);
    caja.addEventListener('toggle', e => { const el = e.target; if (!el.matches || !el.open) return;
      if (el.matches('.aud-nt-sec')) { const c = el.querySelector(':scope > .aud-nt-cue'); if (!c.dataset.ok) { c.dataset.ok = 1; c.innerHTML = vista(SEC[+el.dataset.ntI].v, 0, []); } return; }
      if (el.matches('.aud-nt-sub')) { const c = el.querySelector(':scope > .aud-nt-pend'); if (c.dataset.ok) return; const sec = el.closest('.aud-nt-sec'), r = JSON.parse(el.dataset.ntP); c.dataset.ok = 1; c.innerHTML = vista(en(SEC[+sec.dataset.ntI].v, r), r.length, r); } }, true);
    caja.addEventListener('click', e => {
      const b = e.target.closest('[data-nt-f]'); if (b) { f = b.dataset.ntF; caja.querySelectorAll('[data-nt-f]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); filtrar(); return; }
      const o = e.target.closest('[data-nt-ojo]'); if (o) { const hh = (C.S.nubeAdj || {})[o.dataset.ntOjo]; if (hh && window.MonterrosoAudLegal) window.MonterrosoAudLegal.verDoc({ ruta: hh.ruta, nombre: hh.nombre }); }
    });
    const qi = caja.querySelector('[data-nt-q]'); if (qi) qi.addEventListener('input', () => { q = qi.value.trim().toLowerCase(); filtrar(); });
  }

  const boton = a => a && a.nube ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-nt-ver title="Abre todo lo que guardó AuditOS en la nube, para leer, con los documentos subidos">Ver todo lo de AuditOS</button></div>' : '';
  const auditoriaAbierta = () => window.MonterrosoAudEnc && window.MonterrosoAudEnc.activa ? window.MonterrosoAudEnc.activa() : null;

  function iniciar(api) {
    A = api; if (Z.ini) return; Z.ini = true;
    document.addEventListener('click', e => { const b = e.target.closest('[data-nt-ver]'); if (!b) return; const a = auditoriaAbierta(); if (a) ver(a); else A.aviso('Abre primero la auditoría.'); });
  }
  (window.MonterrosoAudVistas = window.MonterrosoAudVistas || {})._nubetodo = { iniciar };
  return { iniciar, partes, ver, boton, traerAdjuntos, _Z: Z, _CONV: CONV };
})();
