
(function () {
  const CLAVE = 'monterroso.lateral';

  function leer() { try { return localStorage.getItem(CLAVE); } catch (e) { return null; } }
  function guardar(v) { try { localStorage.setItem(CLAVE, v); } catch (e) {  } }

  function ponerTooltips(app) {
    const compacto = app.dataset.lateral === 'compacto';
    app.querySelectorAll('.m-lateral a, .m-lateral-cliente').forEach(function (el) {
      const txt = el.querySelector('.m-txt');
      if (!txt) return;
      if (compacto) el.setAttribute('title', txt.textContent.replace(/\s+/g, ' ').trim());
      else el.removeAttribute('title');
    });
  }

  let selloN = 0;
  function dibujarSellos(raiz) {
    (raiz || document).querySelectorAll('[data-m-sello]:not([data-listo])').forEach(function (el) {
      const n = ++selloN;
      const arriba = el.getAttribute('data-m-sello') || 'AUDITORES & CONSULTORES';
      const abajo = el.getAttribute('data-m-sello-abajo') || 'MONTERROSO';
      el.setAttribute('role', 'img');
      if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', 'Sello de la firma MONTERROSO');
      el.innerHTML =
        '<svg viewBox="0 0 120 120" aria-hidden="true">' +
        '<defs><path id="m-sa-' + n + '" d="M15,60 A45,45 0 0,1 105,60"/>' +
        '<path id="m-sb-' + n + '" d="M8.5,60 A51.5,51.5 0 0,0 111.5,60"/></defs>' +
        '<circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" stroke-width="2"/>' +
        '<circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="0.6"/>' +
        '<circle cx="60" cy="60" r="38.5" fill="none" stroke="currentColor" stroke-width="0.8"/>' +
        '<circle cx="12" cy="60" r="1.6" fill="currentColor"/><circle cx="108" cy="60" r="1.6" fill="currentColor"/>' +
        '<text text-anchor="middle"><textPath href="#m-sa-' + n + '" startOffset="50%"></textPath></text>' +
        '<text text-anchor="middle" class="abajo"><textPath href="#m-sb-' + n + '" startOffset="50%"></textPath></text>' +
        '</svg><span class="m-logo"></span>';
      const tp = el.querySelectorAll('textPath');
      tp[0].textContent = arriba;
      tp[1].textContent = abajo;
      el.setAttribute('data-listo', '');
    });
  }

  function iniciar() {
    dibujarSellos();
    document.querySelectorAll('.m-app').forEach(function (app) {
      if (leer() === 'compacto') app.dataset.lateral = 'compacto';
      ponerTooltips(app);
      app.querySelectorAll('[data-m-contraer]').forEach(function (btn) {
        const pintar = function () {
          const compacto = app.dataset.lateral === 'compacto';
          btn.setAttribute('aria-expanded', String(!compacto));
          btn.setAttribute('aria-label', compacto ? 'Expandir menú' : 'Contraer menú');
          btn.title = compacto ? 'Expandir menú' : 'Contraer menú';
        };
        pintar();
        btn.addEventListener('click', function () {
          app.dataset.lateral = app.dataset.lateral === 'compacto' ? '' : 'compacto';
          guardar(app.dataset.lateral || 'normal');
          ponerTooltips(app);
          pintar();
        });
      });
    });
  }

  const normal = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const digitos = t => String(t || '').replace(/\D/g, '');
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function resaltar(texto, q) {
    const n = normal(texto), i = q ? n.indexOf(q) : -1;
    if (i < 0) return esc(texto);
    return esc(texto.slice(0, i)) + '<mark>' + esc(texto.slice(i, i + q.length)) + '</mark>' + esc(texto.slice(i + q.length));
  }

  function buscadorClientes(contenedor, clientes, alElegir) {
    const input = contenedor.querySelector('input');
    const lista = contenedor.querySelector('.m-buscador-lista');
    let resultados = [], activo = 0;
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-expanded', 'false');

    function filtrar(texto) {
      const q = normal(texto).trim(), d = digitos(texto);
      if (!q) return [];
      return clientes.filter(c =>
        normal(c.codigo).includes(q) || normal(c.nombre).includes(q) || normal(c.individual).includes(q) ||
        (d.length >= 3 && (digitos(c.nit).includes(d) || digitos(c.telefono).includes(d)))
      ).slice(0, 8);
    }
    function pintar() {
      const q = normal(input.value).trim();
      if (!q) { lista.hidden = true; input.setAttribute('aria-expanded', 'false'); return; }
      lista.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      if (!resultados.length) { lista.innerHTML = '<li class="m-sin">Sin coincidencias. Prueba con NIT, nombre o teléfono.</li>'; return; }
      lista.innerHTML = resultados.map((c, i) =>
        '<li role="option" data-i="' + i + '" aria-selected="' + (i === activo) + '">' +
        '<span class="m-codigo-mini">' + esc(String(c.codigo).replace('-', '\n')) + '</span>' +
        '<span>' + resaltar(c.nombre, q) + '</span>' +
        '<small>' + (c.individual ? resaltar(c.individual, q) + ' · ' : '') + 'NIT ' + esc(c.nit) + (c.telefono ? ' · Tel. ' + esc(c.telefono) : '') + '</small></li>'
      ).join('');
    }
    function elegir(i) {
      const c = resultados[i];
      if (!c) return;
      input.value = '';
      resultados = [];
      pintar();
      if (alElegir) alElegir(c);
    }
    input.addEventListener('input', function () { resultados = filtrar(input.value); activo = 0; pintar(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); activo = Math.min(activo + 1, resultados.length - 1); pintar(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); activo = Math.max(activo - 1, 0); pintar(); }
      else if (e.key === 'Enter') { e.preventDefault(); elegir(activo); }
      else if (e.key === 'Escape') { input.value = ''; resultados = []; pintar(); input.blur(); }
    });
    lista.addEventListener('mousedown', function (e) {
      const li = e.target.closest('li[data-i]');
      if (li) { e.preventDefault(); elegir(Number(li.dataset.i)); }
    });
    input.addEventListener('blur', function () { setTimeout(function () { lista.hidden = true; }, 120); });
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const app = contenedor.closest('.m-app');
        if (app && app.dataset.lateral === 'compacto') app.querySelector('[data-m-contraer]')?.click();
        input.focus();
      }
    });
    const app = contenedor.closest('.m-app');
    app?.querySelectorAll('.m-buscador-icono').forEach(function (b) {
      b.addEventListener('click', function () { app.querySelector('[data-m-contraer]')?.click(); input.focus(); });
    });
  }

  window.MonterrosoUI = { dibujarSellos: dibujarSellos, buscadorClientes: buscadorClientes };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
