window.MonterrosoAudCen = (() => {
  let A = null;
  const Z = { a: null, S: null, base: undefined, tm: null, cola: null, letra: null, cta: null, vista: 'aud-bg', q: '' };
  const esc = s => A.esc(s), Q = n => A.Q(n);
  const E = () => window.MonterrosoAudEnc;
  const C = () => window.MonterrosoAudCifras;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
  const num = v => { const n = Number(String(v == null ? '' : v).replace(/,/g, '')); return isFinite(n) ? n : 0; };
  const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const fdl = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); if (m) return `${m[3]}/${m[2]}/${m[1]}`; const d = new Date(f || ''); return isNaN(d) ? '' : `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`; };
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const P3 = '03 Ejecucion y papeles de trabajo';
  const LETRAS = [
    ['A', 'Efectivo y equivalentes', '03.1 Activo/A Efectivo y equivalentes', 1, /caja|banco|efectivo|fondo/],
    ['B', 'Inversiones', '03.1 Activo/B Inversiones', 1, /inversion|plazo fijo|accion/],
    ['C', 'Cuentas por cobrar', '03.1 Activo/C Cuentas por cobrar', 1, /client|por cobrar|deudor|anticipo|prestamos? a |incobrab|estimacion/],
    ['D', 'Inventarios', '03.1 Activo/D Inventarios', 1, /inventario|mercaderia|materia prima|producto|existencia/],
    ['E', 'Propiedad, planta y equipo', '03.1 Activo/E Propiedad planta y equipo', 1, /mobiliario|equipo|vehiculo|edificio|terreno|maquinaria|depreciacion|propiedad|planta|computo|herramienta|construcci|inmueble/],
    ['F', 'Intangibles y otros', '03.1 Activo/F Intangibles y otros', 1, /./],
    ['AA', 'Cuentas por pagar y proveedores', '03.2 Pasivo/AA Cuentas por pagar y proveedores', 2, /proveedor|por pagar|acreedor/],
    ['BB', 'Obligaciones financieras', '03.2 Pasivo/BB Obligaciones financieras', 2, /prestamo|obligaci|hipoteca|financ|credito|sobregiro/],
    ['CC', 'Laborales y provisiones', '03.2 Pasivo/CC Laborales y provisiones', 2, /sueld|planilla|igss|irtra|intecap|indemniz|aguinaldo|bono|vacacion|prestacion|provision/],
    ['DD', 'Impuestos por pagar', '03.2 Pasivo/DD Impuestos por pagar', 2, /iva|isr|impuesto|retencion|iso|timbre|sat/],
    ['EE', 'Capital, reservas y resultados', '03.3 Patrimonio/EE Capital reservas y resultados', 3, /./],
    ['10', 'Ingresos y ventas', '03.4 Estado de resultados/10 Ingresos y ventas', 4, /./],
    ['20', 'Costos de venta', '03.4 Estado de resultados/20 Costos de venta', 5, /./],
    ['30', 'Gastos operativos y financieros', '03.4 Estado de resultados/30 Gastos operativos y financieros', 6, /./]];
  const L = k => LETRAS.find(x => x[0] === k);
  const MARCAS = [['≤', 'Sumado horizontal'], ['^', 'Sumado vertical'], ['Ə', 'Operación verificada'], ['√', 'Cantidad verificada'], ['≈', 'Cheques pendientes de entrega a proveedores'], ['©', 'Cheques pendientes de depósito'], ['┐', 'Vales pendientes de comprobar'], ['±', 'Dato verificado con existencia física'], ['Ï', 'Pendiente de verificar'], ['¥', 'Documento verificado']];
  const FIRMAS = [['elaboro', 'Elaboró'], ['reviso', 'Revisó'], ['autorizo', 'Autorizó']];
  const clase = cod => +String(cod).replace(/\D/g, '').charAt(0) || 0;
  const sg = k => [2, 3, 4].includes(k) ? -1 : 1;
  const firmaDe = (c, k) => { const f = c && c.firmas && c.firmas[k]; if (!f) return null; if (f.nombre) return f; return { nombre: 'Firmado en AuditOS', en: f.f || '', deAuditOS: true }; };
  const cerrada = c => !!firmaDe(c, 'autorizo');
  const ase = S => { S.cent = S.cent || {}; const c = S.cent; c.mover = c.mover || {}; c.cob = c.cob || {}; c.sum = c.sum || {}; S.partidas = S.partidas || []; return c; };

  function letraDe(r) {
    const k = clase(r.cod), t = nrm(r.nom);
    if (k === 1) { for (const x of LETRAS.filter(y => y[3] === 1 && y[0] !== 'F')) if (x[4].test(t)) return x[0]; return 'F'; }
    if (k === 2) { for (const z of ['CC', 'DD', 'BB', 'AA']) if (L(z)[4].test(t)) return z; return 'AA'; }
    if (k === 3) return 'EE'; if (k === 4) return '10'; if (k === 5 || k === 6) return '20'; if (k === 7 || k === 8) return '30';
    return '';
  }
  function cuentas(S) {
    const B = S.balanza; if (!B || !(B.rows || []).length || !C()) return [];
    const c = ase(S), H = C().hojas(B.rows).filter(r => { const k = clase(r.cod); return k >= 1 && k <= 8; });
    const adj = {}; S.partidas.filter(p => p.estado !== 'rechazada').forEach(p => (p.lineas || []).forEach(l => { const k = String(l.cuenta || ''); if (!k) return; adj[k] = r2((adj[k] || 0) + num(l.debe) - num(l.haber)); }));
    return H.map(r => { const k = clase(r.cod), s = sg(k), conta = r2(s * (Number(r.sal) || 0)), aj = r2(s * (adj[String(r.cod)] || 0)); return { cod: String(r.cod), nom: r.nom || String(r.cod), k, letra: c.mover[r.cod] || letraDe(r), conta, aj, aud: r2(conta + aj), cob: c.cob[r.cod] || null }; });
  }
  const sum = (X, f) => r2(X.reduce((t, x) => t + (Number(x[f]) || 0), 0));
  function porLetra(S) { const X = cuentas(S), out = {}; X.forEach(x => { (out[x.letra] = out[x.letra] || []).push(x); }); return out; }
  const cobPct = X => { const t = X.reduce((s, x) => s + Math.abs(x.aud), 0), c = X.filter(x => x.cob && x.cob.ok).reduce((s, x) => s + Math.abs(x.aud), 0); return t ? Math.round(c / t * 100) : (X.length && X.every(x => x.cob && x.cob.ok) ? 100 : 0); };
  const sumOK = S => { const P = porLetra(S), ks = Object.keys(P); return ks.length > 0 && ks.every(k => cerrada(ase(S).sum[k])); };

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    if (!Z.a || Z.a.id !== a.id) { Z.letra = null; Z.cta = null; Z.q = ''; }
    Z.a = a; Z.base = l[0] ? l[0].actualizado_en : undefined; Z.S = (l[0] && l[0].S) || { encargo: {}, ruta: {} }; ase(Z.S);
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S: Z.S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; if (window.MonterrosoAudLegal) window.MonterrosoAudLegal._Z.cache.set(a.id, { S: Z.S, t: Date.now() }); if (E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona guardó esta auditoría mientras la tenías abierta: vuelve a abrir la pantalla para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }
  const enCola = () => { Z.cola = (Z.cola || Promise.resolve()).then(() => guardar()); return Z.cola; };
  const despues = () => { clearTimeout(Z.tm); Z.tm = setTimeout(enCola, 700); };
  const quieto = (cn, fn) => { let el = cn.parentElement; while (el && el !== document.body && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; const se = el && el !== document.body ? el : document.scrollingElement, y = se.scrollTop; fn(); se.scrollTop = y; };
  const arriba = cn => { const h = cn.querySelector('.aud-ce'); if (h) h.scrollIntoView({ block: 'start' }); };

  async function pintar(cn, vista) {
    Z.vista = vista || 'aud-bg'; const T = Z.vista === 'aud-er' ? 'Estado de resultados' : 'Centralizadora del balance';
    cn.innerHTML = A.encabezado('AuditOS', T) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) await cargar(a); } catch (x) { cn.innerHTML = A.encabezado('AuditOS', T) + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', T) + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">03</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Abre Mis auditorías para escoger la que vas a trabajar">Ir a Mis auditorías</button></div></section></div>`; return; }
    dibujar(cn);
  }
  function dibujar(cn) {
    const S = Z.S, T = Z.vista === 'aud-er' ? 'Estado de resultados' : 'Centralizadora del balance';
    const sinB = !(S.balanza && (S.balanza.rows || []).length);
    if (!sinB && Z.letra && Z.cta && window.MonterrosoAudAna) { const y = cuentas(S).find(x => x.cod === Z.cta); if (y) { window.MonterrosoAudAna.dibujar(cn, { a: Z.a, S, y, ed: E().puedeEditar(Z.a), guardar: enCola, despues, redibujar: () => quieto(cn, () => dibujar(cn)), volver: () => { Z.cta = null; dibujar(cn); arriba(cn); } }); return; } Z.cta = null; }
    const cuerpo = sinB ? `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">03 · ${esc(Z.a.entidad)} ${esc(Z.a.anio)}</span><h2>Todavía no hay balanza</h2><p>La centralizadora y las sumarias salen de la balanza de la auditoría: tráela del ERP o impórtala en «Balanza y estados».</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-balanza" title="Abre Balanza y estados para traer la balanza del ERP o importarla">Ir a Balanza y estados</button></div></section>` : Z.letra && L(Z.letra) ? sumaria(Z.letra) : central();
    cn.innerHTML = A.encabezado('AuditOS', Z.letra ? 'Sumaria ' + Z.letra : T) + `<div class="aud-app aud-ce">${cuerpo}${E().puedeEditar(Z.a) ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    enlazar(cn);
  }
  function central() {
    const a = Z.a, S = Z.S, P = porLetra(S), c = ase(S), er = Z.vista === 'aud-er';
    const tot = ks => { const X = ks.flatMap(k => P[k] || []); return { conta: sum(X, 'conta'), aj: sum(X, 'aj'), aud: sum(X, 'aud') }; };
    const act = tot(LETRAS.filter(x => x[3] === 1).map(x => x[0])), pas = tot(LETRAS.filter(x => x[3] === 2).map(x => x[0])), pat = tot(['EE']), ing = tot(['10']), cos = tot(['20']), gas = tot(['30']);
    const res = { conta: r2(ing.conta - cos.conta - gas.conta), aj: r2(ing.aj - cos.aj - gas.aj), aud: r2(ing.aud - cos.aud - gas.aud) };
    const pp = { conta: r2(pas.conta + pat.conta + res.conta), aud: r2(pas.aud + pat.aud + res.aud) }, cuadra = Math.abs(act.conta - pp.conta) < 0.01 && Math.abs(act.aud - pp.aud) < 0.01;
    const prop = S.partidas.filter(p => p.estado === 'propuesta').length, X = Object.values(P).flat(), cob = cobPct(X);
    const fila = k => { const x = L(k), Y = P[k]; if (!Y) return ''; const s = c.sum[k] || {}; return `<div class="aud-ce-f" data-ce-k="${esc(nrm(k + ' ' + x[1]))}"><button type="button" class="aud-ce-l" data-ce-l="${k}" title="Abre la sumaria ${esc(k)} · ${esc(x[1])} con sus cuentas"><b>${esc(k)}</b><span>${esc(x[1])}</span><small>${Y.length} ${Y.length === 1 ? 'cuenta' : 'cuentas'} · cobertura ${cobPct(Y)} %${cerrada(s) ? ' · ✓ autorizada' : ''}</small></button><span class="n"><small>Contabilidad</small>${Q(sum(Y, 'conta'))}</span><span class="n"><small>Ajustes</small>${Q(sum(Y, 'aj'))}</span><span class="n"><b><small>Auditoría</small>${Q(sum(Y, 'aud'))}</b></span></div>`; };
    const totF = (t, o, b) => `<div class="aud-ce-f aud-ce-t${b ? ' aud-ce-tt' : ''}"><span class="aud-ce-lt">${esc(t)}</span><span class="n"><small>Contabilidad</small>${Q(o.conta)}</span><span class="n"><small>Ajustes</small>${o.aj === undefined ? '' : Q(o.aj)}</span><span class="n"><b><small>Auditoría</small>${Q(o.aud)}</b></span></div>`;
    const cab = '<div class="aud-ce-f aud-ce-cab"><span>Área</span><span class="n">Según contabilidad</span><span class="n">Ajustes</span><span class="n">Según auditoría</span></div>';
    const bg = `<section class="aud-card"><h3>Activo</h3><div class="aud-ce-tb">${cab}${LETRAS.filter(x => x[3] === 1).map(x => fila(x[0])).join('')}${totF('Total activo', act, true)}</div></section>
      <section class="aud-card"><h3>Pasivo y patrimonio</h3><div class="aud-ce-tb">${cab}${['AA', 'BB', 'CC', 'DD', 'EE'].map(fila).join('')}${totF('Resultado del año', res)}${totF('Total pasivo y patrimonio', pp, true)}</div></section>`;
    const erH = `<section class="aud-card"><h3>Estado de resultados</h3><div class="aud-ce-tb">${cab}${['10', '20', '30'].map(fila).join('')}${totF('Utilidad bruta', { conta: r2(ing.conta - cos.conta), aj: r2(ing.aj - cos.aj), aud: r2(ing.aud - cos.aud) })}${totF('Resultado del año', res, true)}</div></section>`;
    const papel = c.papel;
    return `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">03.0 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>${er ? 'Estado de resultados' : 'Centralizadora del balance'}</h2><p>${Object.keys(P).length} sumarias · cobertura ${cob} % · ${prop} ${prop === 1 ? 'ajuste propuesto' : 'ajustes propuestos'} sin aprobar.</p></div></section>
      <div class="aud-kpis"><div class="aud-card aud-kpi"><span class="aud-eti">Total activo · auditoría</span><b>${Q(act.aud)}</b><small>Contabilidad ${Q(act.conta)}</small></div><div class="aud-card aud-kpi"><span class="aud-eti">Resultado del año · auditoría</span><b>${Q(res.aud)}</b><small>Contabilidad ${Q(res.conta)}</small></div><div class="aud-card aud-kpi"><span class="aud-eti">Estado</span><b class="${cuadra ? 'aud-ce-ok' : 'aud-ce-mal'}">${cuadra ? 'Cuadra' : 'No cuadra'}</b><small>${cuadra ? 'Activo = pasivo + patrimonio + resultado' : 'Diferencia ' + Q(r2(act.aud - pp.aud))}</small></div></div>
      ${er ? erH : bg + erH}
      <p class="m-texto-suave">Cada cuenta de la balanza cae sola en su área por su código y su nombre; dentro de la sumaria se puede mover a otra. Las cifras van según su naturaleza y los ajustes incluyen los propuestos.</p>
      <details class="aud-card aud-mas"><summary><b>Más</b><small>La centralizadora en PDF${papel ? ' (guardada el ' + esc(fdl(papel.en)) + ')' : ''}</small></summary><div class="aud-acc">${E().puedeEditar(a) ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-pdf="cen" title="${papel ? 'Vuelve a guardar' : 'Guarda'} la centralizadora en PDF en la carpeta 03.0">${papel ? 'Volver a guardar' : 'Guardar'} la centralizadora (PDF a 03.0)</button>` : ''}${papel ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-ver="cen" title="Abre el PDF guardado de la centralizadora">Ver el PDF</button>' : ''}</div><p class="m-texto-suave">Marcas: ${MARCAS.map(m => `<b>${esc(m[0])}</b> ${esc(m[1])}`).join(' · ')}.</p></details>`;
  }
  function sumaria(k) {
    const a = Z.a, S = Z.S, x = L(k), X = porLetra(S)[k] || [], c = ase(S), s = c.sum[k] = c.sum[k] || { firmas: {} }, ed = E().puedeEditar(a), lk = cerrada(s), dis = !ed || lk ? 'disabled' : '', yo = String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase();
    const Pp = S.partidas.filter(p => p.origen === k), papel = s.papel;
    const filas = X.map(y => { const cb = y.cob || {}; return `<div class="aud-ce-c${cb.ok ? ' aud-ce-cok' : ''}"><div class="aud-ce-cn"><b>${esc(y.cod)}</b><span>${esc(y.nom)}</span></div>
      <span class="n"><small>Contabilidad</small>${Q(y.conta)}</span><span class="n"><small>Ajustes</small>${Q(y.aj)}</span><span class="n"><b><small>Auditoría</small>${Q(y.aud)}</b></span>
      <div class="aud-ce-cx"><label class="erp-ficha-si"><input type="checkbox" data-ce-ok="${esc(y.cod)}" ${cb.ok ? 'checked' : ''} ${dis}><span>Trabajada</span></label><label class="erp-campo"><span>Marca</span><select data-ce-m="${esc(y.cod)}" ${dis}><option value="">—</option>${MARCAS.map(m => `<option value="${esc(m[0])}" ${cb.marca === m[0] ? 'selected' : ''}>${esc(m[0] + ' ' + m[1])}</option>`).join('')}</select></label><label class="erp-campo"><span>Ref. P/T</span><input data-ce-r="${esc(y.cod)}" value="${esc(cb.ref || '')}" placeholder="Procedimiento o papel" ${dis}></label>${(() => { const R = window.MonterrosoAudAna && window.MonterrosoAudAna.resumen(S, y); return `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-an="${esc(y.cod)}" title="Abre la analítica de la cuenta ${esc(y.cod)} para detallar su saldo">${R ? `Analítica · ${R.n} ${R.n === 1 ? 'línea' : 'líneas'}${Math.abs(R.dif) < 0.01 ? ' · cuadra' : ' · dif. ' + Q(R.dif)}${R.ok ? ' ✓' : ''}` : 'Analítica'}</button>`; })()}<label class="erp-campo"><span>Área</span><select data-ce-mv="${esc(y.cod)}" ${dis}>${LETRAS.filter(z => z[3] === x[3] || (x[3] >= 4 && z[3] >= 4) || (y.k >= 6 && z[0] === '30')).map(z => `<option value="${z[0]}" ${z[0] === k ? 'selected' : ''}>${esc(z[0] + ' ' + z[1])}</option>`).join('')}</select></label></div></div>`; }).join('');
    const ajs = Pp.length ? Pp.map(p => { const td = sum(p.lineas.map(l => ({ v: num(l.debe) })), 'v'); return `<div class="aud-ce-aj"><div><b>${esc(String(p.n))} · ${esc(p.tipo === 'reclasificacion' ? 'Reclasificación' : 'Ajuste')}</b><small>${esc(p.concepto || '')} · ${Q(td)} · ${esc(p.estado === 'aprobada' ? 'aprobado' : p.estado === 'rechazada' ? 'rechazado' : 'propuesto')}</small><small>${p.lineas.map(l => `${esc(l.cuenta)} ${num(l.debe) ? 'D ' + Q(l.debe) : 'H ' + Q(l.haber)}`).join(' · ')}</small></div>${!dis && p.estado === 'propuesta' ? `<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-aje="${esc(p.id)}" title="Abre la propuesta ${esc(String(p.n))} para cambiarla">Cambiar</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-ajq="${esc(p.id)}" title="Quita la propuesta ${esc(String(p.n))} (queda en el historial)">Quitar</button></div>` : ''}</div>`; }).join('') : '<p class="m-texto-suave">Sin ajustes propuestos en esta área.</p>';
    const firmas = FIRMAS.map(([f, t]) => { const z = firmaDe(s, f); return `<div class="aud-mt-fi"><span class="aud-eti">${t}</span>${z ? `<b>${esc(z.nombre)}</b><small>${esc(fdl(z.en))}</small>${ed && !z.deAuditOS && z.email === yo && (f === 'autorizo' || !lk) ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-quitar="${f}" title="Quita tu firma como quien ${t.toLowerCase()} esta sumaria">Quitar mi firma</button>` : ''}` : ed && !lk ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-firmar="${f}" title="${f === 'autorizo' ? 'Autoriza la sumaria: queda cerrada hasta que Administración la reabra' : 'Firma como quien ' + t.toLowerCase() + ' esta sumaria'}">Firmar</button>` : '<small>Sin firmar</small>'}</div>`; }).join('');
    return `<section class="aud-card"><div class="aud-cn-cab"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-volver title="Regresa a la centralizadora">‹ Centralizadora</button><span class="aud-ci-niv${cobPct(X) === 100 ? ' n-alto' : ''}">Cobertura ${cobPct(X)} %</span></div><h3 class="aud-ci-h">Sumaria ${esc(k)} · ${esc(x[1])}</h3><p class="m-texto-suave">${X.length} ${X.length === 1 ? 'cuenta' : 'cuentas'} · contabilidad ${Q(sum(X, 'conta'))} · ajustes ${Q(sum(X, 'aj'))} · <b>auditoría ${Q(sum(X, 'aud'))}</b>${lk ? ' · <b>autorizada: queda cerrada</b>' : ''}</p>${X.length > 1 && !dis ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-todas title="Marca como trabajadas todas las cuentas de esta sumaria">Marcar todas como trabajadas</button></div>' : ''}</section>
      <section class="aud-card"><h3>Cuentas</h3>${X.length ? `<div class="aud-ce-cs">${filas}</div>` : '<p class="m-texto-suave">Ninguna cuenta de la balanza cayó en esta área.</p>'}</section>
      <section class="aud-card"><h3>Ajustes y reclasificaciones propuestos</h3>${ajs}${dis ? '' : '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-ajn title="Abre el formulario para proponer un ajuste o reclasificación en esta sumaria">＋ Proponer ajuste o reclasificación</button></div>'}<p class="m-texto-suave">Se aprueban en 04 Revisión › Ajustes y reclasificaciones.</p></section>
      <section class="aud-card"><div class="aud-cn-meta"><label class="erp-campo aud-cn-ancho"><span>Observaciones</span><textarea rows="3" data-ce-c="obs" ${dis}>${esc(s.obs || '')}</textarea></label><label class="erp-campo aud-cn-ancho"><span>Conclusión</span><textarea rows="3" data-ce-c="conclusion" ${dis} placeholder="¿El saldo del área está razonable? ¿Qué diferencias quedan?">${esc(s.conclusion || '')}</textarea></label></div></section>
      <section class="aud-card"><h3>Firmas</h3><div class="aud-mt-fs">${firmas}</div>${lk && window.MonterrosoAuditos.jefe() ? '<div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-reabrir title="Quita la autorización para que la sumaria se pueda volver a cambiar">Reabrir (quita la autorización)</button></div>' : ''}</section>
      <details class="aud-card aud-mas"><summary><b>Más</b><small>La sumaria en PDF${papel ? ' (guardada el ' + esc(fdl(papel.en)) + ')' : ''}</small></summary><div class="aud-acc">${ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-pdf="sum" title="${papel ? 'Vuelve a guardar' : 'Guarda'} la sumaria en PDF en la carpeta ${esc(x[2].split('/').pop())}">${papel ? 'Volver a guardar' : 'Guardar'} la sumaria (PDF a ${esc(x[2].split('/').pop())})</button>` : ''}${papel ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-ver="sum" title="Abre el PDF guardado de la sumaria">Ver el PDF</button>' : ''}</div></details>`;
  }
  function formAjuste(cn, p) {
    const S = Z.S, X = cuentas(S), k = Z.letra, nuevo = !p, L0 = p ? p.lineas.map(l => Object.assign({}, l)) : [{ cuenta: '', ref: k, debe: 0, haber: 0 }, { cuenta: '', ref: k, debe: 0, haber: 0 }];
    const ops = v => `<option value="">— Cuenta —</option>` + X.map(y => `<option value="${esc(y.cod)}" ${String(v) === y.cod ? 'selected' : ''}>${esc(y.cod + ' · ' + y.nom)}</option>`).join('');
    const lin = (l, i) => `<div class="aud-ce-ln" data-ce-li="${i}"><label class="erp-campo"><span>Cuenta</span><select data-ce-lc>${ops(l.cuenta)}</select></label><label class="erp-campo"><span>Debe</span><input inputmode="decimal" data-ce-ld value="${num(l.debe) || ''}"></label><label class="erp-campo"><span>Haber</span><input inputmode="decimal" data-ce-lh value="${num(l.haber) || ''}"></label></div>`;
    const h = A.abrirHoja(nuevo ? 'Proponer ajuste o reclasificación' : 'Cambiar la propuesta', `<div class="erp-hoja-cuerpo"><div class="aud-cn-meta"><label class="erp-campo"><span>Tipo</span><select data-ce-ft><option value="ajuste" ${!p || p.tipo !== 'reclasificacion' ? 'selected' : ''}>Ajuste</option><option value="reclasificacion" ${p && p.tipo === 'reclasificacion' ? 'selected' : ''}>Reclasificación</option></select></label><label class="erp-campo aud-cn-ancho"><span>Concepto</span><input data-ce-fc value="${esc((p && p.concepto) || '')}" placeholder="Por qué se propone"></label></div><div data-ce-ls>${L0.map(lin).join('')}</div><div class="aud-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-ce-lmas title="Agrega otra línea a la partida">＋ Línea</button></div><p class="m-texto-suave" data-ce-fs></p></div>`, `<button type="button" class="m-btn m-btn-primario m-btn-sm" data-ce-fok title="${nuevo ? 'Guarda la propuesta para que se apruebe en 04 Revisión' : 'Guarda los cambios de la propuesta'}">${nuevo ? 'Proponer' : 'Guardar'}</button>`);
    const leer = () => [...h.querySelectorAll('[data-ce-li]')].map(d => ({ cuenta: d.querySelector('[data-ce-lc]').value, ref: k, debe: r2(num(d.querySelector('[data-ce-ld]').value)), haber: r2(num(d.querySelector('[data-ce-lh]').value)) })).filter(l => l.cuenta && (l.debe || l.haber));
    const suma = () => { const ls = leer(), d = sum(ls, 'debe'), hh = sum(ls, 'haber'); h.querySelector('[data-ce-fs]').textContent = `Debe ${Q(d)} · Haber ${Q(hh)}${Math.abs(d - hh) > 0.004 ? ' · no cuadra por ' + Q(r2(d - hh)) : ' · cuadra'}`; };
    h.addEventListener('input', suma); h.addEventListener('change', suma); suma();
    h.querySelector('[data-ce-lmas]').addEventListener('click', () => { const w = h.querySelector('[data-ce-ls]'); w.insertAdjacentHTML('beforeend', lin({ cuenta: '', debe: 0, haber: 0 }, w.children.length)); });
    h.querySelector('[data-ce-fok]').addEventListener('click', async ev => {
      const ls = leer(), d = sum(ls, 'debe'), hh = sum(ls, 'haber'), conc = h.querySelector('[data-ce-fc]').value.trim();
      if (ls.length < 2) { A.aviso('Pon al menos dos líneas con cuenta y monto.'); return; }
      if (Math.abs(d - hh) > 0.004) { A.aviso('La partida no cuadra: el debe y el haber deben ser iguales.'); return; }
      if (!conc) { A.aviso('Escribe el concepto.'); return; }
      ev.currentTarget.disabled = true;
      const tipo = h.querySelector('[data-ce-ft]').value;
      if (p) Object.assign(p, { tipo, concepto: conc, lineas: ls }); else { const n = (S.partidas.reduce((m, x) => Math.max(m, Number(x.n) || 0), 0)) + 1; S.partidas.push({ id: 'pa' + Date.now().toString(36), n, fecha: new Date().toISOString().slice(0, 10), tipo, concepto: conc, estado: 'propuesta', autor: String((A.S.yo && A.S.yo.email) || '').toLowerCase(), aprobo: '', origen: k, lineas: ls }); }
      if (await enCola()) { h.querySelector('[data-cerrar]').click(); A.aviso(nuevo ? 'Ajuste propuesto.' : 'Propuesta cambiada.'); quieto(cn, () => dibujar(cn)); } else ev.currentTarget.disabled = false;
    });
  }
  function enlazar(cn) {
    const raiz = cn.querySelector('.aud-ce'), S = Z.S, c = ase(S), cob = cod => (c.cob[cod] = c.cob[cod] || {}), redibujar = () => quieto(cn, () => dibujar(cn)), sumAct = () => c.sum[Z.letra] = c.sum[Z.letra] || { firmas: {} };
    raiz.addEventListener('input', e => { const t = e.target, d = t.dataset; if (d.ceR) { cob(d.ceR).ref = t.value; despues(); } else if (d.ceC) { sumAct()[d.ceC] = t.value; despues(); } });
    raiz.addEventListener('change', async e => {
      const t = e.target, d = t.dataset;
      if (d.ceOk) { const x = cob(d.ceOk); x.ok = t.checked; x.por = A.iniciales(); x.en = new Date().toISOString(); if (await enCola()) redibujar(); return; }
      if (d.ceM) { cob(d.ceM).marca = t.value; despues(); return; }
      if (d.ceMv) { const r = S.balanza.rows.find(z => String(z.cod) === d.ceMv); if (letraDe(r || {}) === t.value) delete c.mover[d.ceMv]; else c.mover[d.ceMv] = t.value; if (await enCola()) { A.aviso(`La cuenta ${d.ceMv} pasó a la sumaria ${t.value}.`); redibujar(); } }
    });
    raiz.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; const ds = b.dataset;
      if (ds.ceL) { Z.letra = ds.ceL; dibujar(cn); arriba(cn); return; }
      if ('ceVolver' in ds) { Z.letra = null; Z.cta = null; dibujar(cn); arriba(cn); return; }
      if (ds.ceAn) { Z.cta = ds.ceAn; dibujar(cn); arriba(cn); return; }
      if ('ceTodas' in ds) { const X = porLetra(S)[Z.letra] || [], ini = A.iniciales(); X.forEach(y => { const x = cob(y.cod); if (!x.ok) Object.assign(x, { ok: true, por: ini, en: new Date().toISOString() }); }); if (await enCola()) redibujar(); return; }
      if ('ceAjn' in ds) { formAjuste(cn); return; }
      if (ds.ceAje) { formAjuste(cn, S.partidas.find(p => p.id === ds.ceAje)); return; }
      if (ds.ceAjq) { const p = S.partidas.find(x => x.id === ds.ceAjq); A.confirmar('¿Quitar la propuesta?', `Se quita la propuesta ${esc(String(p.n))} · ${esc(p.concepto || '')}. Queda en el historial.`, 'Quitar', async () => { S.partidas.splice(S.partidas.indexOf(p), 1); if (await enCola()) redibujar(); }); return; }
      if (ds.ceFirmar) { const s = sumAct(), f = ds.ceFirmar, go = async () => { s.firmas = s.firmas || {}; s.firmas[f] = { nombre: (A.S.yo && A.S.yo.usuario) || A.iniciales(), email: String((A.S.yo && A.S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase(), en: new Date().toISOString() }; if (await enCola()) { A.aviso(f === 'autorizo' ? 'Autorizada: queda cerrada.' : 'Firmado.'); redibujar(); } };
        if (f === 'autorizo') { const X = porLetra(S)[Z.letra] || [], p = cobPct(X); A.confirmar('¿Autorizar la sumaria?', `Al autorizar la sumaria ${esc(Z.letra)} queda cerrada hasta que Administración la reabra.${p < 100 ? ` La cobertura es de ${p} %.` : ''}`, 'Autorizar', go); } else go(); return; }
      if (ds.ceQuitar) { delete sumAct().firmas[ds.ceQuitar]; if (await enCola()) redibujar(); return; }
      if ('ceReabrir' in ds) { const s = sumAct(); A.confirmar('¿Reabrir la sumaria?', 'Se quita la firma de autorización y se puede volver a cambiar. Queda en el historial.', 'Reabrir', async () => { delete s.firmas.autorizo; if (await enCola()) redibujar(); }); return; }
      if (ds.cePdf) { b.disabled = true; await guardarPapel(cn, ds.cePdf); if (b.isConnected) b.disabled = false; return; }
      if (ds.ceVer) { const p = ds.ceVer === 'cen' ? c.papel : sumAct().papel; if (p && window.MonterrosoAudLegal) window.MonterrosoAudLegal.verDoc(p); }
    });
  }

  const corto = a => { const cl = A.cliDe(a.cliente_id), s = (cl && (cl.nombre_simplificado || A.nombreCli(cl))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); return (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); };
  function htmlPapel(que) {
    const a = Z.a, S = Z.S, P = porLetra(S), c = ase(S), cab = (t, ref) => `<header><img src="/marca/membrete/logo-firma-hd.png" alt="Firma de Auditoría Monterroso"><div><h1>${esc(t.toUpperCase())}</h1><p>${esc(a.entidad)} · período terminado el ${esc(fdl(a.anio + '-12-31'))} · Referencia de P/T: ${esc(ref)}</p></div></header>`;
    const th = '<thead><tr><th>Área</th><th class="n" style="width:96px">Según contabilidad</th><th class="n" style="width:86px">Ajustes</th><th class="n" style="width:96px">Según auditoría</th><th style="width:56px">Cobertura</th></tr></thead>';
    if (que === 'cen') { const fil = ks => ks.filter(k => P[k]).map(k => `<tr><td>${esc(k + ' · ' + L(k)[1])}</td><td class="n">${Q(sum(P[k], 'conta'))}</td><td class="n">${Q(sum(P[k], 'aj'))}</td><td class="n">${Q(sum(P[k], 'aud'))}</td><td>${cobPct(P[k])} %</td></tr>`).join('');
      return `<div class="m-doc aud-mt-doc">${cab('Centralizadora del balance y estado de resultados', '03.0')}<h2>Activo</h2><table>${th}<tbody>${fil(['A', 'B', 'C', 'D', 'E', 'F'])}</tbody></table><h2>Pasivo y patrimonio</h2><table>${th}<tbody>${fil(['AA', 'BB', 'CC', 'DD', 'EE'])}</tbody></table><h2>Estado de resultados</h2><table>${th}<tbody>${fil(['10', '20', '30'])}</tbody></table><p class="aud-mt-pie">Auditores & Consultores MONTERROSO · NIA 330 · NIA 500</p></div>`; }
    const k = Z.letra, X = P[k] || [], s = c.sum[k] || {}, Pp = S.partidas.filter(p => p.origen === k);
    const fir = FIRMAS.map(([f, t]) => { const z = firmaDe(s, f); return `<div><small>${t}</small><b>${z ? esc(z.nombre) : '&nbsp;'}</b><small>${z ? esc(fdl(z.en)) : ''}</small></div>`; }).join('');
    return `<div class="m-doc aud-mt-doc">${cab('Sumaria ' + k + ' · ' + L(k)[1], k)}<table><thead><tr><th style="width:56px">Cuenta</th><th>Nombre</th><th class="n" style="width:86px">Contabilidad</th><th class="n" style="width:76px">Ajustes</th><th class="n" style="width:86px">Auditoría</th><th style="width:30px">Marca</th><th style="width:60px">Ref. P/T</th></tr></thead><tbody>${X.map(y => `<tr><td>${esc(y.cod)}</td><td>${esc(y.nom)}</td><td class="n">${Q(y.conta)}</td><td class="n">${Q(y.aj)}</td><td class="n">${Q(y.aud)}</td><td>${esc((y.cob || {}).marca || '')}${(y.cob || {}).ok ? ' ✓' : ''}</td><td>${esc((y.cob || {}).ref || '')}</td></tr>`).join('')}<tr><td colspan="2"><b>Total</b></td><td class="n"><b>${Q(sum(X, 'conta'))}</b></td><td class="n"><b>${Q(sum(X, 'aj'))}</b></td><td class="n"><b>${Q(sum(X, 'aud'))}</b></td><td colspan="2">${cobPct(X)} %</td></tr></tbody></table>
      ${Pp.length ? `<h2>Ajustes y reclasificaciones propuestos</h2><table><thead><tr><th style="width:30px">N.º</th><th>Concepto</th><th>Cuenta</th><th class="n" style="width:80px">Debe</th><th class="n" style="width:80px">Haber</th></tr></thead><tbody>${Pp.map(p => p.lineas.map((l, i) => `<tr><td>${i ? '' : esc(String(p.n))}</td><td>${i ? '' : esc(p.concepto || '')}</td><td>${esc(l.cuenta)}</td><td class="n">${num(l.debe) ? Q(l.debe) : ''}</td><td class="n">${num(l.haber) ? Q(l.haber) : ''}</td></tr>`).join('')).join('')}</tbody></table>` : ''}
      ${window.MonterrosoAudAna ? X.filter(y => { const v = window.MonterrosoAudAna.de(S, y.cod); return v && ((v.lineas && v.lineas.length) || (v.subs && v.subs.length)); }).map(y => window.MonterrosoAudAna.htmlPapel(a, S, y)).join('') : ''}
      <h2>Observaciones</h2><p>${esc(s.obs || '—')}</p><h2>Conclusión</h2><p>${esc(s.conclusion || '—')}</p><p><small>Marcas: ${MARCAS.map(m => esc(m[0] + ' ' + m[1])).join(' · ')}.</small></p><div class="aud-mt-dfi aud-cn-dfi">${fir}</div><p class="aud-mt-pie">Auditores & Consultores MONTERROSO · NIA 330 · NIA 500</p></div>`;
  }
  async function guardarPapel(cn, que) {
    const a = Z.a; if (!a.carpeta) { A.aviso('Esta auditoría todavía no tiene carpeta: créala desde el Panel › «Más» y vuelve a intentar.', 9000); return; }
    let caja = null;
    try {
      if (!window.html2canvas) await A.cargarScript('/app/lib/pdf-salida/html2canvas.min.js');
      if (!(window.jspdf && window.jspdf.jsPDF)) await A.cargarScript('/app/lib/pdf-salida/jspdf.umd.min.js');
      caja = document.createElement('div'); caja.className = 'aud-mt-fuera'; caja.innerHTML = htmlPapel(que); document.body.appendChild(caja);
      await Promise.all([...caja.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
      const doc = caja.firstElementChild, top0 = doc.getBoundingClientRect().top, docH = doc.offsetHeight, docW = doc.offsetWidth;
      const marcas = [...new Set([...doc.querySelectorAll('tr, h2, .aud-mt-dfi')].map(x => Math.round(x.getBoundingClientRect().top - top0)))].sort((x, y) => x - y);
      const cv = await window.html2canvas(doc, { scale: 2, backgroundColor: '#ffffff', logging: false });
      const pdf = new window.jspdf.jsPDF({ unit: 'in', format: 'letter' }), W = 8.5, H = 11, M = 0.5, alto = cv.height * W / cv.width, k = cv.height / docH, p1 = docW * H / W, pN = docW * (H - 2 * M) / W;
      if (alto <= H) pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, W, alto);
      else {
        const cortes = [0], cap = () => cortes.length === 1 ? p1 - M * docW / W : pN; let ini = 0;
        while (docH - ini > cap()) { const lim = ini + cap(), x = marcas.filter(m => m > ini + 40 && m <= lim).pop() || Math.floor(lim); cortes.push(x); ini = x; }
        cortes.push(docH);
        for (let i = 0; i < cortes.length - 1; i++) { const y = Math.round(cortes[i] * k), h = Math.round((cortes[i + 1] - cortes[i]) * k); if (h <= 0) continue; const c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = h; c2.getContext('2d').drawImage(cv, 0, y, cv.width, h, 0, 0, cv.width, h); if (i) pdf.addPage('letter'); pdf.addImage(c2.toDataURL('image/jpeg', 0.92), 'JPEG', 0, i ? M : 0, W, h * W / cv.width); }
      }
      const d = new Date(), nombre = `${que === 'cen' ? '03.0 Centralizadora' : 'Sumaria ' + Z.letra} ${corto(a)} Audit${String(a.anio).slice(-2)} ${MES3[d.getMonth()]}${String(d.getFullYear()).slice(-2)}.pdf`;
      const file = new File([pdf.output('blob')], nombre, { type: 'application/pdf' });
      if (A.DEMO) { A.bajarArchivo(file, nombre); A.aviso('En la demo no se guarda en carpetas: el PDF quedó en Descargas.', 8000); return; }
      const sub = a.carpeta.v === 2 ? P3 + '/' + (que === 'cen' ? '03.0 Centralizadora y balanza' : L(Z.letra)[2]) : 'Originales', r = await A.subirAud(a.carpeta, sub, nombre, file); if (!r) return;
      const c = ase(Z.S), dst = que === 'cen' ? c : (c.sum[Z.letra] = c.sum[Z.letra] || { firmas: {} }); dst.papel = Object.assign({}, r, { en: new Date().toISOString(), por: A.iniciales() });
      if (await enCola()) { A.aviso('Guardado en ' + (sub === 'Originales' ? 'Originales' : sub.split('/').pop()) + ': ' + r.nombre, 8000); quieto(cn, () => dibujar(cn)); }
    } catch (x) { A.aviso('No se pudo armar el PDF: ' + (x.message || x), 9000); }
    finally { if (caja) caja.remove(); }
  }
  function iniciar(api) { A = api; }
  const carpetaDe = (S, cod) => { const y = cuentas(S).find(x => x.cod === String(cod)); return y && L(y.letra) ? P3 + '/' + L(y.letra)[2] : null; };
  return { iniciar, pintar, sumOK, cuentas, carpetaDe, MARCAS, _Z: Z };
})();
