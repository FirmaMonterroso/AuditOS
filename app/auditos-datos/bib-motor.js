window.MonterrosoAudXL = (() => {
  const cn = s => { let n = 0; for (const ch of s) n = n * 26 + ch.charCodeAt(0) - 64; return n; };
  const cl = n => { let s = ''; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
  const ref = a => { const m = /^\$?([A-Z]{1,3})\$?(\d+)$/.exec(a); return m ? [+m[2], cn(m[1])] : null; };

  function tok(s) {
    const t = []; let i = 0; const n = s.length;
    while (i < n) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === '"') { let j = i + 1, v = ''; while (j < n) { if (s[j] === '"') { if (s[j + 1] === '"') { v += '"'; j += 2; continue; } break; } v += s[j++]; } t.push({ k: 's', v }); i = j + 1; continue; }
      if (/[0-9.]/.test(ch) && !(ch === '.' && !/[0-9]/.test(s[i + 1] || ''))) { let j = i; while (j < n && /[0-9.]/.test(s[j])) j++; if (/[eE]/.test(s[j] || '') && /[0-9+\-]/.test(s[j + 1] || '')) { j += 2; while (j < n && /[0-9]/.test(s[j])) j++; } t.push({ k: 'n', v: parseFloat(s.slice(i, j)) }); i = j; continue; }
      if (ch === "'" || /[A-Za-z_$À-ɏ]/.test(ch)) {
        let sheet = null;
        if (ch === "'") { let j = i + 1, v = ''; while (j < n) { if (s[j] === "'") { if (s[j + 1] === "'") { v += "'"; j += 2; continue; } break; } v += s[j++]; } j++; if (s[j] === '!') { sheet = v; j++; i = j; } else { t.push({ k: 's', v }); i = j; continue; } }
        else { let k = i; while (k < n && /[A-Za-z0-9_.À-ɏ]/.test(s[k])) k++; if (s[k] === '!') { sheet = s.slice(i, k); i = k + 1; } }
        let j2 = i; while (j2 < n && /[A-Za-z0-9_.$À-ɏ]/.test(s[j2])) j2++;
        const w = s.slice(i, j2);
        if (/^\$?[A-Z]{1,3}\$?\d+$/.test(w) && s[j2] !== '(') {
          if (s[j2] === ':') { let k = j2 + 1; while (k < n && /[A-Za-z0-9$]/.test(s[k])) k++; const w2 = s.slice(j2 + 1, k); if (/^\$?[A-Z]{1,3}\$?\d+$/.test(w2)) { t.push({ k: 'r', a: w, b: w2, sh: sheet }); i = k; continue; } }
          t.push({ k: 'c', a: w, sh: sheet }); i = j2; continue;
        }
        if (s[j2] === '(') { t.push({ k: 'f', v: w.toUpperCase() }); i = j2; continue; }
        if (/^(TRUE|FALSE|VERDADERO|FALSO)$/i.test(w)) { t.push({ k: 'b', v: /^(TRUE|VERDADERO)$/i.test(w) }); i = j2; continue; }
        t.push({ k: 'nm', v: w }); i = j2; continue;
      }
      if (ch === '#') { let j = i + 1; while (j < n && /[A-Z0-9\/!?]/.test(s[j])) j++; t.push({ k: 'e', v: s.slice(i, j) }); i = j; continue; }
      const two = s.slice(i, i + 2); if (['<>', '<=', '>='].includes(two)) { t.push({ k: 'o', v: two }); i += 2; continue; }
      if ('+-*/^&=<>%(),;:{}'.includes(ch)) { t.push({ k: 'o', v: ch }); i++; continue; }
      throw new Error('car ' + ch);
    }
    return t;
  }
  function parse(src) {
    const T = tok(src); let p = 0; const nx = () => T[p++], isO = v => T[p] && T[p].k === 'o' && T[p].v === v;
    function cmp() { let l = cat(); while (T[p] && T[p].k === 'o' && ['=', '<>', '<', '>', '<=', '>='].includes(T[p].v)) { const o = nx().v; l = { t: 'b', o, l, r: cat() }; } return l; }
    function cat() { let l = add(); while (isO('&')) { nx(); l = { t: 'b', o: '&', l, r: add() }; } return l; }
    function add() { let l = mul(); while (T[p] && T[p].k === 'o' && (T[p].v === '+' || T[p].v === '-')) { const o = nx().v; l = { t: 'b', o, l, r: mul() }; } return l; }
    function mul() { let l = pw(); while (T[p] && T[p].k === 'o' && (T[p].v === '*' || T[p].v === '/')) { const o = nx().v; l = { t: 'b', o, l, r: pw() }; } return l; }
    function pw() { let l = un(); while (isO('^')) { nx(); l = { t: 'b', o: '^', l, r: un() }; } return l; }
    function un() { if (isO('-')) { nx(); return { t: 'u', o: '-', x: un() }; } if (isO('+')) { nx(); return un(); } return pc(); }
    function pc() { let x = pr(); while (isO('%')) { nx(); x = { t: 'b', o: '/', l: x, r: { t: 'n', v: 100 } }; } return x; }
    function pr() {
      const k = nx(); if (!k) throw new Error('fin');
      if (k.k === 'n') return { t: 'n', v: k.v }; if (k.k === 's') return { t: 's', v: k.v }; if (k.k === 'b') return { t: 'bo', v: k.v }; if (k.k === 'e') return { t: 'e', v: k.v };
      if (k.k === 'c') return { t: 'c', a: k.a, sh: k.sh }; if (k.k === 'r') return { t: 'r', a: k.a, b: k.b, sh: k.sh };
      if (k.k === 'nm') return { t: 'unsup' };
      if (k.k === 'f') {
        nx(); const args = []; if (isO(')')) { nx(); return { t: 'f', f: k.v, a: args }; }
        for (;;) { if (isO(',') || isO(';')) { args.push({ t: 'blank' }); nx(); continue; } if (isO(')')) { args.push({ t: 'blank' }); nx(); break; } args.push(cmp()); if (isO(',') || isO(';')) { nx(); continue; } if (isO(')')) { nx(); break; } throw new Error('arg'); }
        return { t: 'f', f: k.v, a: args };
      }
      if (k.k === 'o' && k.v === '(') { const x = cmp(); if (!isO(')')) throw new Error(')'); nx(); return x; }
      throw new Error('tok');
    }
    const r = cmp(); if (p < T.length) throw new Error('sobra'); return r;
  }
  const XE = e => ({ xe: e }), isE = v => v && typeof v === 'object' && v.xe !== undefined && !Array.isArray(v);
  function celda(ctx, si, r, c) {
    const sh = ctx.L.sh[si]; if (!sh) return null; const key = si + '|' + r + ',' + c; if (key in ctx.memo) return ctx.memo[key]; const cell = sh.c[r + ',' + c]; if (!cell) return null;
    let v;
    if (cell.f != null && !cell.o) {
      if (ctx.busy[key]) return XE('#CIRC'); ctx.busy[key] = 1;
      try { let ast = ctx.ast[key]; if (!ast) ast = ctx.ast[key] = parse(cell.f); v = ev(ctx, ast, si); if (Array.isArray(v)) v = v.length && Array.isArray(v[0]) ? v[0][0] : v[0]; }
      catch (e) { v = cell.v !== undefined ? cell.v : XE('#NAME?'); }
      if (v && v.xu) v = cell.v !== undefined ? cell.v : null;
      delete ctx.busy[key];
    } else v = cell.v === undefined ? null : cell.v;
    ctx.memo[key] = v; return v;
  }
  function hojaDe(ctx, name, si) { if (!name) return si; const i = ctx.L.sh.findIndex(s => s.n === name || String(s.n).toLowerCase() === String(name).toLowerCase()); return i < 0 ? -1 : i; }
  function rango(ctx, si, a, b) {
    const A = ref(a), B = ref(b); const r1 = Math.min(A[0], B[0]), r2 = Math.max(A[0], B[0]), c1 = Math.min(A[1], B[1]), c2 = Math.max(A[1], B[1]); const out = [];
    const sh = ctx.L.sh[si]; const R2 = Math.min(r2, (sh ? sh.R : 0) + 1);
    for (let r = r1; r <= r2; r++) { const row = []; for (let c = c1; c <= c2; c++) row.push(r <= R2 ? celda(ctx, si, r, c) : null); out.push(row); }
    return out;
  }
  const xnum = v => { if (v === null || v === undefined || v === '') return 0; if (typeof v === 'number') return v; if (typeof v === 'boolean') return v ? 1 : 0; if (typeof v === 'string') { const n = parseFloat(v.replace(/,/g, '')); return isNaN(n) ? XE('#VALUE!') : n; } return 0; };
  const xstr = v => v === null || v === undefined ? '' : typeof v === 'boolean' ? (v ? 'VERDADERO' : 'FALSO') : typeof v === 'number' ? String(+v.toFixed(10)) : String(v);
  const xflat = a => Array.isArray(a) ? a.flat(Infinity) : [a];
  function xcmp(a, b) { if (a === null) a = typeof b === 'string' ? '' : 0; if (b === null) b = typeof a === 'string' ? '' : 0; if (typeof a === 'string' && typeof b === 'string') { a = a.toLowerCase(); b = b.toLowerCase(); } else if (typeof a !== typeof b) return typeof a === 'string' ? 1 : -1; return a < b ? -1 : a > b ? 1 : 0; }
  function xcrit(cr) {
    if (typeof cr === 'number' || typeof cr === 'boolean') return v => v === cr || (typeof v === 'number' && v === +cr);
    cr = String(cr); const m = /^(<=|>=|<>|<|>|=)?(.*)$/s.exec(cr); const op = m[1] || '=', val = m[2]; const nv = parseFloat(val); const isN = val !== '' && !isNaN(nv) && /^-?[\d.,]+%?$/.test(val.trim());
    return v => {
      if (op === '=' || op === '<>') { let eq; if (isN && typeof v === 'number') eq = v === nv; else { const re = new RegExp('^' + val.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$', 'i'); eq = re.test(xstr(v)); } return op === '=' ? eq : !eq; }
      if (isN && typeof v === 'number') return op === '<' ? v < nv : op === '>' ? v > nv : op === '<=' ? v <= nv : v >= nv;
      return false;
    };
  }
  function ev(ctx, n, si) {
    switch (n.t) {
      case 'n': case 'bo': case 's': return n.v; case 'e': return XE(n.v); case 'blank': return null;
      case 'c': { const s = hojaDe(ctx, n.sh, si); if (s < 0) return XE('#REF!'); const p = ref(n.a); return celda(ctx, s, p[0], p[1]); }
      case 'r': { const s = hojaDe(ctx, n.sh, si); if (s < 0) return XE('#REF!'); return rango(ctx, s, n.a, n.b); }
      case 'u': { const v = ev(ctx, n.x, si); if (isE(v)) return v; const x = xnum(v); return isE(x) ? x : -x; }
      case 'b': {
        let a = ev(ctx, n.l, si), b = ev(ctx, n.r, si); if (Array.isArray(a)) a = a[0][0]; if (Array.isArray(b)) b = b[0][0]; if (isE(a)) return a; if (isE(b)) return b;
        if (n.o === '&') return xstr(a) + xstr(b);
        if (['=', '<>', '<', '>', '<=', '>='].includes(n.o)) { const c = xcmp(a, b); return n.o === '=' ? c === 0 : n.o === '<>' ? c !== 0 : n.o === '<' ? c < 0 : n.o === '>' ? c > 0 : n.o === '<=' ? c <= 0 : c >= 0; }
        const x = xnum(a), y = xnum(b); if (isE(x)) return x; if (isE(y)) return y;
        switch (n.o) { case '+': return x + y; case '-': return x - y; case '*': return x * y; case '/': return y === 0 ? XE('#DIV/0!') : x / y; case '^': return Math.pow(x, y); }
        return XE('#VALUE!');
      }
      case 'f': return fn(ctx, n, si);
      case 'unsup': { const u = new Error('nm'); u.xu = 1; throw u; }
    }
    return XE('#VALUE!');
  }
  function xnums(args, ctx, si) { const out = []; for (const a of args) { const v = ev(ctx, a, si); if (Array.isArray(v)) { for (const x of xflat(v)) { if (isE(x)) return x; if (typeof x === 'number') out.push(x); } } else { if (isE(v)) return v; if (v === null) continue; const x = xnum(v); if (isE(x)) continue; out.push(x); } } return out; }
  const D0 = Date.UTC(1899, 11, 30), dia = v => new Date(D0 + v * 86400000);
  function fn(ctx, n, si) {
    const f = n.f, A = n.a, ev0 = i => ev(ctx, A[i], si), sc = i => { const v = A[i] ? ev(ctx, A[i], si) : null; return Array.isArray(v) ? v[0][0] : v; }, bad = (...vs) => vs.find(isE);
    switch (f) {
      case 'SUM': case 'SUMA': { const x = xnums(A, ctx, si); return isE(x) ? x : x.reduce((a, b) => a + b, 0); }
      case 'AVERAGE': case 'PROMEDIO': { const x = xnums(A, ctx, si); if (isE(x)) return x; return x.length ? x.reduce((a, b) => a + b, 0) / x.length : XE('#DIV/0!'); }
      case 'MIN': { const x = xnums(A, ctx, si); return isE(x) ? x : (x.length ? Math.min(...x) : 0); }
      case 'MAX': { const x = xnums(A, ctx, si); return isE(x) ? x : (x.length ? Math.max(...x) : 0); }
      case 'COUNT': case 'CONTAR': { let k = 0; for (const a of A) for (const x of xflat(ev(ctx, a, si))) if (typeof x === 'number') k++; return k; }
      case 'COUNTA': case 'CONTARA': { let k = 0; for (const a of A) for (const x of xflat(ev(ctx, a, si))) if (x !== null && x !== '') k++; return k; }
      case 'COUNTBLANK': { let k = 0; for (const x of xflat(ev0(0))) if (x === null || x === '') k++; return k; }
      case 'IF': case 'SI': { const c = sc(0); if (isE(c)) return c; if (typeof c === 'string') return XE('#VALUE!'); if (c) return A[1] ? ev0(1) : true; return A[2] ? ev0(2) : false; }
      case 'IFERROR': case 'SI.ERROR': { const v = sc(0); return isE(v) ? (A[1] ? ev0(1) : null) : v; }
      case 'IFNA': { const v = sc(0); return isE(v) && v.xe === '#N/A' ? ev0(1) : v; }
      case 'IFS': { for (let i = 0; i < A.length; i += 2) { const c = sc(i); if (isE(c)) return c; if (c) return ev0(i + 1); } return XE('#N/A'); }
      case 'AND': case 'Y': { const x = []; for (const a of A) x.push(...xflat(ev(ctx, a, si))); const e = x.find(isE); if (e) return e; return x.filter(v => v !== null && v !== '').every(v => !!v); }
      case 'OR': case 'O': { const x = []; for (const a of A) x.push(...xflat(ev(ctx, a, si))); const e = x.find(isE); if (e) return e; return x.filter(v => v !== null && v !== '').some(v => !!v); }
      case 'NOT': case 'NO': { const v = sc(0); return isE(v) ? v : !v; }
      case 'ABS': { const v = xnum(sc(0)); return isE(v) ? v : Math.abs(v); }
      case 'INT': case 'ENTERO': { const v = xnum(sc(0)); return isE(v) ? v : Math.floor(v); }
      case 'SIGN': { const v = xnum(sc(0)); return isE(v) ? v : Math.sign(v); }
      case 'SQRT': case 'RAIZ': { const v = xnum(sc(0)); return isE(v) ? v : v < 0 ? XE('#NUM!') : Math.sqrt(v); }
      case 'POWER': case 'POTENCIA': { const a = xnum(sc(0)), b = xnum(sc(1)); return bad(a, b) || Math.pow(a, b); }
      case 'MOD': case 'RESIDUO': { const a = xnum(sc(0)), b = xnum(sc(1)); return bad(a, b) || (b === 0 ? XE('#DIV/0!') : a - b * Math.floor(a / b)); }
      case 'ROUND': case 'REDONDEAR': case 'ROUNDUP': case 'ROUNDDOWN': {
        const a = xnum(sc(0)), d = A[1] ? xnum(sc(1)) : 0; const e = bad(a, d); if (e) return e; const m = Math.pow(10, d);
        return f === 'ROUNDUP' ? Math.sign(a) * Math.ceil(Math.abs(a) * m - 1e-9) / m : f === 'ROUNDDOWN' ? Math.sign(a) * Math.floor(Math.abs(a) * m + 1e-9) / m : Math.sign(a) * Math.round(Math.abs(a) * m + 1e-9) / m;
      }
      case 'SUMIF': case 'SUMAR.SI': { const rg = ev0(0), cr = xcrit(sc(1)), sr = A[2] ? ev0(2) : rg; const a = xflat(rg), b = xflat(sr); let s = 0; a.forEach((v, i) => { if (cr(v) && typeof b[i] === 'number') s += b[i]; }); return s; }
      case 'SUMIFS': case 'SUMAR.SI.CONJUNTO': { const sr = xflat(ev0(0)); const conds = []; for (let i = 1; i < A.length; i += 2) conds.push([xflat(ev0(i)), xcrit(sc(i + 1))]); let s = 0; sr.forEach((v, k) => { if (conds.every(([r, c]) => c(r[k])) && typeof v === 'number') s += v; }); return s; }
      case 'COUNTIF': case 'CONTAR.SI': { const cr = xcrit(sc(1)); return xflat(ev0(0)).filter(cr).length; }
      case 'COUNTIFS': case 'CONTAR.SI.CONJUNTO': { const conds = []; for (let i = 0; i < A.length; i += 2) conds.push([xflat(ev0(i)), xcrit(sc(i + 1))]); const m = conds[0][0].length; let k = 0; for (let j = 0; j < m; j++) if (conds.every(([r, c]) => c(r[j]))) k++; return k; }
      case 'AVERAGEIF': { const cr = xcrit(sc(1)), a = xflat(ev0(0)), b = A[2] ? xflat(ev0(2)) : a; const x = []; a.forEach((v, i) => { if (cr(v) && typeof b[i] === 'number') x.push(b[i]); }); return x.length ? x.reduce((p, q) => p + q, 0) / x.length : XE('#DIV/0!'); }
      case 'SUMPRODUCT': case 'SUMAPRODUCTO': { const arrs = A.map((_, i) => xflat(ev0(i))); const m = arrs[0].length; let s = 0; for (let j = 0; j < m; j++) { let p = 1; for (const a of arrs) p *= typeof a[j] === 'number' ? a[j] : 0; s += p; } return s; }
      case 'VLOOKUP': case 'BUSCARV': {
        const k = sc(0), t = ev0(1), col = xnum(sc(2)), ex = A[3] ? !sc(3) : false; if (isE(k)) return k; if (!Array.isArray(t)) return XE('#N/A');
        let hit = -1; if (!ex) { for (let i = 0; i < t.length; i++) if (xcmp(t[i][0], k) === 0) { hit = i; break; } } else { for (let i = 0; i < t.length; i++) { if (t[i][0] === null) continue; if (xcmp(t[i][0], k) <= 0) hit = i; else break; } }
        if (hit < 0) return XE('#N/A'); const r = t[hit][col - 1]; return r === undefined ? XE('#REF!') : r;
      }
      case 'HLOOKUP': case 'BUSCARH': { const k = sc(0), t = ev0(1), row = xnum(sc(2)); if (!Array.isArray(t)) return XE('#N/A'); let hit = -1; for (let j = 0; j < t[0].length; j++) if (xcmp(t[0][j], k) === 0) { hit = j; break; } if (hit < 0) return XE('#N/A'); return t[row - 1] ? t[row - 1][hit] : XE('#REF!'); }
      case 'INDEX': case 'INDICE': { const t = ev0(0), r = xnum(sc(1)), c = A[2] ? xnum(sc(2)) : 1; if (!Array.isArray(t)) return t; if (t.length === 1 && !A[2]) return t[0][r - 1] === undefined ? XE('#REF!') : t[0][r - 1]; const row = t[r - 1]; return row && row[(c || 1) - 1] !== undefined ? row[(c || 1) - 1] : XE('#REF!'); }
      case 'MATCH': case 'COINCIDIR': { const k = sc(0), a = xflat(ev0(1)), m = A[2] ? xnum(sc(2)) : 1; if (m === 0) { const i = a.findIndex(v => xcmp(v, k) === 0); return i < 0 ? XE('#N/A') : i + 1; } let h = -1; for (let i = 0; i < a.length; i++) { if (a[i] === null) continue; const c = xcmp(a[i], k); if (m > 0 ? c <= 0 : c >= 0) h = i; else break; } return h < 0 ? XE('#N/A') : h + 1; }
      case 'CHOOSE': case 'ELEGIR': { const i = xnum(sc(0)); return A[i] ? ev0(i) : XE('#VALUE!'); }
      case 'CONCATENATE': case 'CONCAT': case 'CONCATENAR': { let s = ''; for (const a of A) for (const x of xflat(ev(ctx, a, si))) { if (isE(x)) return x; s += xstr(x); } return s; }
      case 'LEFT': case 'IZQUIERDA': { const s = xstr(sc(0)), m = A[1] ? xnum(sc(1)) : 1; return s.slice(0, m); }
      case 'RIGHT': case 'DERECHA': { const s = xstr(sc(0)), m = A[1] ? xnum(sc(1)) : 1; return m ? s.slice(-m) : ''; }
      case 'MID': case 'EXTRAE': { const s = xstr(sc(0)), a = xnum(sc(1)), m = xnum(sc(2)); return s.substr(a - 1, m); }
      case 'LEN': case 'LARGO': return xstr(sc(0)).length;
      case 'TRIM': case 'ESPACIOS': return xstr(sc(0)).trim().replace(/\s+/g, ' ');
      case 'UPPER': case 'MAYUSC': return xstr(sc(0)).toUpperCase();
      case 'LOWER': case 'MINUSC': return xstr(sc(0)).toLowerCase();
      case 'PROPER': case 'NOMPROPIO': return xstr(sc(0)).toLowerCase().replace(/(^|\s)\S/g, m => m.toUpperCase());
      case 'REPT': case 'REPETIR': return xstr(sc(0)).repeat(Math.max(0, xnum(sc(1))));
      case 'SUBSTITUTE': case 'SUSTITUIR': return xstr(sc(0)).split(xstr(sc(1))).join(xstr(sc(2)));
      case 'FIND': case 'ENCONTRAR': { const i = xstr(sc(1)).indexOf(xstr(sc(0))); return i < 0 ? XE('#VALUE!') : i + 1; }
      case 'SEARCH': case 'HALLAR': { const i = xstr(sc(1)).toLowerCase().indexOf(xstr(sc(0)).toLowerCase()); return i < 0 ? XE('#VALUE!') : i + 1; }
      case 'VALUE': case 'VALOR': return xnum(sc(0));
      case 'TEXT': case 'TEXTO': { const v = sc(0); return typeof v === 'number' ? fmt(v, xstr(sc(1))) : xstr(v); }
      case 'ISBLANK': case 'ESBLANCO': { const v = sc(0); return v === null || v === ''; }
      case 'ISNUMBER': case 'ESNUMERO': return typeof sc(0) === 'number';
      case 'ISTEXT': case 'ESTEXTO': return typeof sc(0) === 'string';
      case 'ISERROR': case 'ESERROR': return isE(sc(0));
      case 'ISNA': case 'ESNOD': { const v = sc(0); return isE(v) && v.xe === '#N/A'; }
      case 'NA': case 'NOD': return XE('#N/A');
      case 'ROW': case 'FILA': return A[0] && A[0].t === 'c' ? ref(A[0].a)[0] : 1;
      case 'COLUMN': case 'COLUMNA': return A[0] && A[0].t === 'c' ? ref(A[0].a)[1] : 1;
      case 'TODAY': case 'HOY': { const d = new Date(); return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - D0) / 86400000); }
      case 'NOW': case 'AHORA': { const d = new Date(); return (Date.now() - d.getTimezoneOffset() * 60000) / 86400000 + 25569; }
      case 'DATE': case 'FECHA': { const y = xnum(sc(0)), m = xnum(sc(1)), d = xnum(sc(2)); return Math.floor((Date.UTC(y, m - 1, d) - D0) / 86400000); }
      case 'YEAR': case 'AÑO': case 'ANO': return dia(xnum(sc(0))).getUTCFullYear();
      case 'MONTH': case 'MES': return dia(xnum(sc(0))).getUTCMonth() + 1;
      case 'DAY': case 'DIA': case 'DÍA': return dia(xnum(sc(0))).getUTCDate();
      case 'EDATE': case 'FECHA.MES': { const v = xnum(sc(0)), m = xnum(sc(1)); const d = dia(v); d.setUTCMonth(d.getUTCMonth() + m); return Math.floor((d - D0) / 86400000); }
      case 'DAYS': case 'DIAS': return xnum(sc(0)) - xnum(sc(1));
      case 'DATEDIF': case 'SIFECHA': {
        const a = xnum(sc(0)), b = xnum(sc(1)), u = xstr(sc(2)).toUpperCase(); const da = dia(a), db = dia(b);
        if (u === 'D') return b - a;
        if (u === 'M') return (db.getUTCFullYear() - da.getUTCFullYear()) * 12 + db.getUTCMonth() - da.getUTCMonth() - (db.getUTCDate() < da.getUTCDate() ? 1 : 0);
        if (u === 'Y') return db.getUTCFullYear() - da.getUTCFullYear() - ((db.getUTCMonth() < da.getUTCMonth() || (db.getUTCMonth() === da.getUTCMonth() && db.getUTCDate() < da.getUTCDate())) ? 1 : 0);
        return XE('#NUM!');
      }
    }
    const u = new Error('fn'); u.xu = 1; throw u;
  }
  function fmt(v, nf) {
    if (v === null || v === undefined || v === '') return ''; if (isE(v)) return v.xe; if (typeof v === 'boolean') return v ? 'VERDADERO' : 'FALSO'; if (typeof v === 'string') return v;
    if (!nf || nf === 'General') { const r = +v.toFixed(8); return Math.abs(r) >= 1e15 ? String(r) : (String(r).length > 12 ? String(+r.toPrecision(10)) : String(r)); }
    if (nf === 'mm-dd-yy') nf = 'dd/mm/yyyy'; const secs = nf.replace(/\[[^\]]*\]/g, '').split(';'); let sec = secs[0]; let neg = false;
    if (v < 0 && secs.length > 1) { sec = secs[1]; neg = true; } else if (v === 0 && secs.length > 2) sec = secs[2];
    if (v === 0 && secs.length > 2 && !/[0#]/.test(sec.replace(/"[^"]*"/g, ''))) return sec.replace(/"([^"]*)"/g, '$1').replace(/[_*]./g, '').replace(/\\/g, '').replace(/\?/g, '').trim();
    const lit = sec.replace(/"[^"]*"/g, '').replace(/\\./g, '').replace(/_./g, '').replace(/\*./g, '');
    const isDate = /[dmyh]/i.test(lit) && !/[0#]/.test(lit.replace(/[dmyhs:\/\-\. ]/gi, '')) && /(d{1,4}|m{1,5}|y{2,4}|h)/i.test(lit);
    if (isDate) {
      const d = new Date(Math.round((v - 25569) * 86400000)); const pad = (n, l = 2) => String(n).padStart(l, '0'); const MN = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
      return sec.replace(/\[[^\]]*\]/g, '').replace(/"([^"]*)"/g, '$1').replace(/yyyy|yy|mmmm|mmm|mm|m|dd|d|hh|h|ss|s|AM\/PM/gi, t => { const l = t.toLowerCase(); return l === 'yyyy' ? d.getUTCFullYear() : l === 'yy' ? String(d.getUTCFullYear()).slice(-2) : l === 'mmmm' ? MN[d.getUTCMonth()] : l === 'mmm' ? MN[d.getUTCMonth()].slice(0, 3) : l === 'mm' ? pad(d.getUTCMonth() + 1) : l === 'm' ? d.getUTCMonth() + 1 : l === 'dd' ? pad(d.getUTCDate()) : l === 'd' ? d.getUTCDate() : l === 'hh' ? pad(d.getUTCHours()) : l === 'h' ? d.getUTCHours() : l === 'ss' ? pad(d.getUTCSeconds()) : l === 's' ? d.getUTCSeconds() : t; });
    }
    const pct = /%/.test(lit); let x = pct ? v * 100 : v; if (neg) x = Math.abs(x);
    const mm = /0\.(0+)|#\.(0+)|\.(0+)/.exec(lit); const dec = mm ? (mm[1] || mm[2] || mm[3]).length : (/\.#+/.test(lit) ? (lit.split('.')[1] || '').replace(/[^#0]/g, '').length : 0);
    const useC = /[#0],[#0]/.test(lit); let s = Math.abs(x).toFixed(dec); if (/\.#+$/.test(lit.replace(/[^#0.,]/g, '')) && !/0\.0/.test(lit) && dec > 0) s = String(+Math.abs(x).toFixed(dec));
    let [ip, fp] = s.split('.'); if (useC) ip = ip.replace(/\B(?=(\d{3})+(?!\d))/g, ','); s = fp ? ip + '.' + fp : ip;
    const pre = (/"([^"]*)"/.exec(sec) || [])[1] || ''; const hasQ = /Q/.test(sec) && /"?Q"?/.test(sec), hasD = /\$/.test(sec);
    let out = s; if (hasQ && !pre.includes('Q') && /\bQ\b|"Q|\[\$Q/.test(sec)) out = 'Q' + out; else if (hasD) out = '$' + out; else if (pre && sec.indexOf('"') < sec.search(/[0#]/)) out = pre + out;
    if (pct) out += '%';
    const paren = /\(/.test(secs[1] || '') || (secs.length === 1 && /\(/.test(sec) && v < 0);
    if (v < 0 || neg) { if (neg && secs[1] && !/\-/.test(secs[1].replace(/"[^"]*"/g, '')) && !/\(/.test(secs[1])) return out; return /\(/.test(secs[1] || '') || paren ? '(' + out + ')' : '-' + out; }
    return out;
  }
  const calc = L => { L._ctx = { L, memo: {}, ast: {}, busy: {} }; return L._ctx; };
  const val = (L, si, r, c) => { if (!L._ctx) calc(L); return celda(L._ctx, si, r, c); };
  function entrada(s) {
    s = String(s); if (s.trim() === '') return { v: null }; if (s[0] === '=') return { f: s.slice(1) };
    const t = s.trim(); if (/^-?\d{1,3}(,\d{3})*(\.\d+)?$/.test(t) || /^-?\d+(\.\d+)?$/.test(t)) return { v: parseFloat(t.replace(/,/g, '')) };
    if (/^-?\d+(\.\d+)?%$/.test(t)) return { v: parseFloat(t) / 100 };
    return { v: s };
  }
  const lum = h => { const n = parseInt(h, 16); return (0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; };
  function css(L, s) {
    const st = L.st[s] || {}; let c = ''; if (st.b) c += 'font-weight:700;'; if (st.i) c += 'font-style:italic;';
    const fill = st.g && /^[0-9a-f]{6}$/i.test(st.g) && lum(st.g) < 0.97 ? st.g : ''; if (fill) c += 'background:#' + fill + ';';
    if (st.c && /^[0-9a-f]{6}$/i.test(st.c)) { if (fill || lum(st.c) >= 0.3) c += 'color:#' + st.c + ';'; } else if (fill && lum(fill) > 0.55) c += 'color:#1b1c20;';
    if (fill && st.c && lum(fill) > 0.55 && lum(st.c) > 0.7) c += 'color:#1b1c20;';
    if (st.h) c += 'text-align:' + ({ l: 'left', c: 'center', r: 'right' }[st.h] || 'left') + ';'; if (st.v) c += 'vertical-align:' + ({ c: 'middle', t: 'top' }[st.v] || 'top') + ';';
    if (st.w) c += 'white-space:pre-wrap;'; if (st.z) c += 'font-size:' + Math.max(10, Math.min(22, Math.round(st.z * 1.2))) + 'px;';
    if (st.d) for (const k of st.d) c += 'border-' + ({ t: 'top', r: 'right', b: 'bottom', l: 'left' }[k]) + ':1px solid var(--aud-bb-borde);';
    return c;
  }
  async function xlsx(L, nombre) {
    if (!window.JSZip) throw new Error('falta el componente de Excel'); if (!L._ctx) calc(L);
    const X = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const fonts = ['<font><sz val="10"/><name val="Calibri"/></font>'], fills = ['<fill><patternFill patternType="none"/></fill>', '<fill><patternFill patternType="gray125"/></fill>'], borders = ['<border><left/><right/><top/><bottom/><diagonal/></border>'], nfs = [], xfs = ['<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'];
    const nfId = n => { let i = nfs.indexOf(n); if (i < 0) { nfs.push(n); i = nfs.length - 1; } return 164 + i; };
    (L.st || []).forEach(st => {
      fonts.push('<font>' + (st.b ? '<b/>' : '') + (st.i ? '<i/>' : '') + `<sz val="${st.z || 10}"/>` + (st.c ? `<color rgb="FF${st.c}"/>` : '') + '<name val="Calibri"/></font>');
      fills.push(st.g ? `<fill><patternFill patternType="solid"><fgColor rgb="FF${st.g}"/></patternFill></fill>` : fills[0]);
      const bd = st.d || ''; borders.push(bd ? `<border><left${bd.includes('l') ? ' style="thin"' : ''}/><right${bd.includes('r') ? ' style="thin"' : ''}/><top${bd.includes('t') ? ' style="thin"' : ''}/><bottom${bd.includes('b') ? ' style="thin"' : ''}/><diagonal/></border>` : borders[0]);
      const al = (st.h || st.v || st.w) ? `<alignment${st.h ? ` horizontal="${{ l: 'left', c: 'center', r: 'right' }[st.h]}"` : ''}${st.v ? ` vertical="${{ c: 'center', t: 'top' }[st.v]}"` : ''}${st.w ? ' wrapText="1"' : ''}/>` : '';
      xfs.push(`<xf numFmtId="${st.n ? nfId(st.n) : 0}" fontId="${fonts.length - 1}" fillId="${fills.length - 1}" borderId="${borders.length - 1}" xfId="0" applyFont="1" applyFill="1" applyBorder="1"${st.n ? ' applyNumberFormat="1"' : ''}${al ? ' applyAlignment="1">' + al + '</xf>' : '/>'}`);
    });
    const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">${nfs.length ? `<numFmts count="${nfs.length}">${nfs.map((n, i) => `<numFmt numFmtId="${164 + i}" formatCode="${X(n)}"/>`).join('')}</numFmts>` : ''}<fonts count="${fonts.length}">${fonts.join('')}</fonts><fills count="${fills.length}">${fills.join('')}</fills><borders count="${borders.length}">${borders.join('')}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${xfs.length}">${xfs.join('')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
    const zip = new window.JSZip(); const names = []; L.sh.forEach((s, i) => { let n = String(s.n || 'Hoja' + (i + 1)).replace(/[\[\]\:\*\?\/\\]/g, ' ').slice(0, 31) || 'Hoja' + (i + 1); while (names.includes(n)) n = n.slice(0, 28) + ' ' + (i + 1); names.push(n); });
    zip.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${L.sh.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`);
    zip.file('_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
    zip.file('xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${names.map((n, i) => `<sheet name="${X(n)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>`);
    zip.file('xl/_rels/workbook.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${L.sh.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId${L.sh.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`);
    zip.file('xl/styles.xml', styles);
    L.sh.forEach((sh, si) => {
      const rows = {}; for (const [key, cell] of Object.entries(sh.c)) { const [r, q] = key.split(',').map(Number); (rows[r] = rows[r] || []).push([q, cell]); }
      const xr = Object.keys(rows).map(Number).sort((a, b) => a - b).map(r => {
        const cs = rows[r].sort((a, b) => a[0] - b[0]).map(([q, cell]) => {
          const a = cl(q) + r, s = cell.s != null ? ` s="${cell.s + 1}"` : '';
          if (cell.f != null) { const v = val(L, si, r, q); const tv = typeof v === 'number' ? ` t="n"><f>${X(cell.f)}</f><v>${v}</v>` : typeof v === 'boolean' ? ` t="b"><f>${X(cell.f)}</f><v>${v ? 1 : 0}</v>` : isE(v) ? ` t="e"><f>${X(cell.f)}</f><v>${X(v.xe)}</v>` : ` t="str"><f>${X(cell.f)}</f><v>${X(v == null ? '' : v)}</v>`; return `<c r="${a}"${s}${tv}</c>`; }
          const v = cell.v; if (v === null || v === undefined || v === '') return `<c r="${a}"${s}/>`; if (typeof v === 'number') return `<c r="${a}"${s}><v>${v}</v></c>`; if (typeof v === 'boolean') return `<c r="${a}"${s} t="b"><v>${v ? 1 : 0}</v></c>`;
          return `<c r="${a}"${s} t="inlineStr"><is><t xml:space="preserve">${X(v)}</t></is></c>`;
        }).join('');
        return `<row r="${r}"${sh.h && sh.h[r] ? ` ht="${sh.h[r]}" customHeight="1"` : ''}>${cs}</row>`;
      }).join('');
      const cols = sh.w && Object.keys(sh.w).length ? '<cols>' + Object.entries(sh.w).map(([i, w]) => `<col min="${i}" max="${i}" width="${w}" customWidth="1"/>`).join('') + '</cols>' : '';
      const mg = (sh.m && sh.m.length) ? `<mergeCells count="${sh.m.length}">${sh.m.map(m => `<mergeCell ref="${X(m)}"/>`).join('')}</mergeCells>` : '';
      zip.file(`xl/worksheets/sheet${si + 1}.xml`, `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">${cols}<sheetData>${xr}</sheetData>${mg}</worksheet>`);
    });
    const blob = await zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', compression: 'DEFLATE' });
    return new File([blob], nombre, { type: blob.type });
  }
  return { cl, ref, isE, calc, val, fmt, entrada, css, xlsx };
})();
