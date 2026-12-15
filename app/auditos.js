window.MonterrosoAuditos = (() => {
  let A = null;
  const Z = { yo: null, listo: false, permisos: {}, t: 0, leyendo: null, abiertos: new Set(['Todos los clientes', 'De la firma', 'Este cliente', 'Auditoría interna']) };
  const FASES = [
    ['F0', 'La puerta', 'El circulito, el permiso y este menú.'],
    ['FP', 'Propuesta de auditoría', 'Preguntas al prospecto, monto sugerido y la propuesta Monterroso.'],
    ['F1', 'Mis auditorías y clientes', 'Al ganar la propuesta se crea la auditoría, su cliente y su carpeta.'],
    ['FL', 'Carpeta legal', 'Propuesta, contrato, carta compromiso, salvaguarda y requerimientos.'],
    ['FC', 'Carpetas del expediente', 'Carpetas 00 a 06 y el archivo permanente ligado a Legal.'],
    ['FQ', 'Primera reunión', 'El cuestionario de la primera reunión y su Word en 00.1.'],
    ['FD', 'Debida diligencia', 'Beneficiario final, PEP, listas y la declaración jurada (Decreto 15-2026).'],
    ['FO', 'Orden por el expediente', 'Menú por carpetas 00 a 06 y el Panel con lo que falta.'],
    ['F1b', 'Auditorías de antes', 'Las carpetas de «09 AUDITORIAS», «Lic Arauz» y PHHG como históricas.'],
    ['F2', 'Planeación y control interno', 'Equipo, materialidad, control interno, programa y plazos.'],
    ['F3', 'Cifras del cliente', 'Del ERP o de lo que entrega el cliente.'],
    ['F4', 'Balance, resultados y cédulas', 'Centralizadoras, cédulas, hojas y la calculadora.'],
    ['F5', 'Ajustes y hallazgos', 'Partidas, diferencias y hallazgos; los ajustes se proponen al ERP.'],
    ['F6', 'Redacción, informe y cierre', 'Cartas, informe, opinión y estados auditados con el sello.'],
    ['F7', 'Herramientas', 'ISR, IVA y libros, planilla, razones, horas y verificador.'],
    ['F8', 'Tesorería, IGSS y expedientes', 'Corte diario, cheques, IGSS y expedientes de personal.'],
    ['F9', 'Equipo en vivo y Mesa de Claude', 'Quién está, bitácora con huella y la Mesa.'],
    ['F10', 'Honorarios a Cobros', 'Cuotas y cobros de cada auditoría en Cobros del ERP.'],
    ['F11', 'Paso de cada auditoría', 'Cada auditoría pasa completa y el AuditOS de hoy se archiva.'],
  ];
  const HECHAS = new Set(['F0', 'FP', 'F1', 'FL', 'F1b', 'FC', 'FQ', 'FD', 'FO', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F10']);
  const A_MEDIAS = {
    F9: 'Ver quién está en la misma auditoría y qué cambió.',
    F11: 'El OK de cada auditoría, la vieja en «solo ver» y archivar el AuditOS de hoy.',
  };
  const MENU_AUD = [
    ['Inicio', [
      ['aud-inicio', 'Panel de trabajo', 'dashboard', 'Inicio › Panel de trabajo', 'F1', true],
      ['aud-auditorias', 'Mis auditorías', 'auditos', 'Inicio › Mis auditorías', 'F1', true],
      ['aud-propuestas', 'Propuestas', 'nuevos', '', 'FP', true],
      ['aud-propcli', 'Propuesta del cliente', 'nuevos', '', 'FP', true],
      ['aud-clientes', 'Clientes', 'directorio', 'Inicio › Clientes', 'F1', true],
      ['aud-ruta', 'Ruta de la auditoría', 'control', 'Panel de trabajo › Abrir la ruta', 'F1', true],
      ['aud-sug', 'Sugerencias del cliente', 'pendientes', 'Este cliente › Sugerencias del cliente', 'FO', true],
    ]],
    ['M ONE Assurance', [
      ['aud-universo', 'Universo de auditoría', 'catalogos', 'M ONE Assurance › Universo de auditoría', 'FO', true],
      ['aud-planint', 'Plan anual', 'calendario', 'M ONE Assurance › Plan anual', 'FO', true],
      ['aud-visitas', 'Visitas e inspecciones', 'agenda', 'M ONE Assurance › Visitas e inspecciones', 'FO', true],
      ['aud-ctl', 'Control semanal y mensual', 'control', 'M ONE Assurance › Control semanal y mensual', 'FO', true],
      ['aud-autoeval', 'Autoevaluación por área', 'revision', 'M ONE Assurance › Autoevaluación por área', 'FO', true],
      ['aud-pauto', 'Pruebas automáticas', 'control', 'M ONE Assurance › Pruebas automáticas', 'FO', true],
      ['aud-ihal', 'Hallazgos y plan de acción', 'revision', 'M ONE Assurance › Hallazgos y plan de acción', 'FO', true],
      ['aud-iinf', 'Informes', 'eeff', 'M ONE Assurance › Informes', 'FO', true],
      ['aud-calidad', 'Calidad del área de auditoría interna', 'revision', 'M ONE Assurance › Calidad del área de auditoría interna', 'FO', true],
      ['aud-comite', 'Tablero del comité', 'resumenmes', 'M ONE Assurance › Tablero del comité', 'FO', true],
      ['aud-portal', 'Portal del cliente', 'bandeja', 'M ONE Assurance › Portal del cliente', 'FO', true],
    ]],
    ['Contratación', [
      ['aud-legal', 'Carpeta legal', 'contratos', 'Informe y cierre › Opinión, dictamen y cartas › Modelos Monterroso', 'FL', true],
    ]],
    ['Planeación', [
      ['aud-equipo', 'Equipo y áreas', 'usuarios', 'Planeación › Equipo y áreas', 'FO', true],
      ['aud-materialidad', 'Materialidad', 'resumenmes', 'Planeación › Materialidad', 'FO', true],
      ['aud-ci', 'Riesgos y control interno', 'revision', 'Planeación › Riesgos y control interno', 'FO', true],
      ['aud-programa', 'Programa de auditoría', 'pendientes', 'Planeación › Programa de auditoría', 'FO', true],
      ['aud-plazos', 'Plazos y horas', 'calendario', 'Planeación › Plazos y horas', 'FO', true],
      ['aud-generales', 'Papeles generales', 'cierres', 'Planeación › Papeles generales', 'FO', true],
    ]],
    ['Cliente', [
      ['aud-cliente', 'Conocimiento del cliente', 'directorio', 'Planeación › Conocimiento del cliente', 'FO', true],
      ['aud-docinicio', 'Requerimientos', 'documentos', 'Cliente › Documentos', 'FL', true],
      ['aud-libros', 'Mayor y diario', 'cierres', 'Cliente › Mayor y diario', 'FO', true],
      ['aud-inventario', 'Inventario', 'catalogos', 'Cliente › Inventario', 'FO', true],
      ['aud-auxiliares', 'Auxiliares', 'agenda', 'Cliente › Auxiliares', 'FO', true],
      ['aud-estructura', 'Estructura de cuentas', 'catalogos', 'Planeación › Estructura de cuentas', 'FO', true],
      ['aud-patrimonio', 'Cambios en el patrimonio', 'eeff', 'Ejecución › Cambios en el patrimonio', 'FO', true],
    ]],
    ['Balance', [
      ['aud-bg', 'Centralizadora del balance', 'eeff', 'Ejecución › Centralizadora del balance', 'FO', true],
    ]],
    ['Resultados', [
      ['aud-er', 'Estado de resultados', 'eeff', 'Ejecución › Estado de resultados', 'FO', true],
      ['aud-flujo', 'Flujo de efectivo', 'eeff', 'Ejecución › Flujo de efectivo', 'FO', true],
    ]],
    ['Ajustes y hallazgos', [
      ['aud-ajustes', 'Ajustes y reclasificaciones', 'cierres', 'Revisión › Ajustes y reclasificaciones', 'FO', true],
      ['aud-diferencias', 'Diferencias de auditoría', 'resumenmes', 'Revisión › Diferencias de auditoría', 'FO', true],
      ['aud-hallazgos', 'Hallazgos y carta a la gerencia', 'revision', 'Informes › Carta a la gerencia › Hallazgos', 'FO', true],
      ['aud-discusion', 'Discusión de hallazgos', 'prompts', 'Informes › Carta a la gerencia › Discusión', 'FO', true],
      ['aud-halsug', 'Hallazgos sugeridos', 'pendientes', 'Informes › Carta a la gerencia › Sugeridos', 'FO', true],
    ]],
    ['Informe y cierre', [
      ['aud-estados', 'Estados auditados y notas', 'eeff', 'Informes › Estados auditados y notas', 'FO', true],
      ['aud-opinion', 'Opinión y dictamen', 'contratos', 'Informes › Opinión y dictamen', 'FO', true],
      ['aud-cierre', 'Cierre y archivo final', 'pendientes', 'Cierre › Cierre y archivo final', 'FO', true],
    ]],
    ['Biblioteca', [
      ['aud-biblioteca', 'Programas y papeles', 'catalogos', 'Biblioteca › Programas y papeles', 'F2', true],
      ['aud-libd', 'Formatos y plantillas', 'documentos', 'Biblioteca › Formatos y plantillas', 'F2', true],
      ['aud-bibcli', 'Programas y papeles', 'catalogos', 'Este cliente › Biblioteca › Programas y papeles', 'F2', true],
      ['aud-libcli', 'Formatos y plantillas', 'documentos', 'Este cliente › Biblioteca › Formatos y plantillas', 'F2', true],
    ]],
    ['Herramientas', [
      ['aud-fiscal', 'Impuesto sobre la renta', 'sat', 'Ejecución › ISR, ISO y reserva legal', 'FO', true],
      ['aud-iva', 'IVA y libros de la SAT', 'sat', 'Ejecución › IVA y libros de la SAT', 'FO', true],
      ['aud-planilla', 'Planilla y prestaciones', 'igss', 'Ejecución › Planilla y prestaciones', 'FO', true],
      ['aud-antig', 'Antigüedad e inventario', 'agenda', 'Herramientas › Antigüedad e inventario', 'F7', true],
      ['aud-balanza', 'Balanza y estados preliminares', 'cierres', 'Herramientas › Balanza de comprobación', 'FO', true],
      ['aud-clierp', 'Cliente contra ERP', 'cierres', 'Planificación › Cliente contra ERP', 'FO', true],
      ['aud-razones', 'Analítica final', 'eeff', 'Revisión › Analítica final', 'FO', true],
      ['aud-horas', 'Horas y cobro', 'calendario', 'Cierre › Horas y cobro', 'FO', true],
      ['aud-muestreo', 'Muestreo', 'pendientes', 'Ejecución › Muestreo', 'FO', true],
      ['aud-verificador', 'Verificador de reglas', 'pendientes', 'Revisión › Control de calidad › Verificador de reglas', 'FO', true],
      ['aud-revisor', 'Cambios desde la revisión', 'agenda', 'Revisión › Control de calidad › Cambios desde la revisión', 'FO', true],
      ['aud-pcc', 'Políticas de control de calidad', 'revision', 'Revisión › Control de calidad › Políticas de la firma', 'FO', true],
      ['aud-tesoreria', 'Tesorería: bancos y caja', 'pagos', 'Ejecución › Tesorería', 'FO', true],
      ['aud-expedientes', 'Expedientes de personal', 'usuarios', 'Ejecución › Expedientes de personal', 'FO', true],
      ['aud-mesa', 'Mesa de Claude', 'prompts', 'Herramientas › Mesa de Claude', 'F9', true],
    ]],
    ['Nuevas', [
      ['aud-indep', 'Independencia', 'usuarios', '', 'FO', true],
      ['aud-permanente', 'Archivo permanente', 'documentos', '', 'FO', true],
      ['aud-cumplimiento', 'Cumplimiento de leyes', 'revision', '', 'FO', true],
      ['aud-confirmaciones', 'Confirmaciones externas', 'envios', '', 'FO', true],
      ['aud-posteriores', 'Hechos posteriores y representación', 'pendientes', '', 'FO', true],
      ['aud-entrega', 'Constancia de entrega', 'documentos', 'Cierre › Constancia de entrega', 'FO', true],
      ['aud-confidencial', 'Confidencial', 'revision', 'Confidencial › Inusuales y RTS', 'FO', true],
      ['aud-memo', 'Memorando de conclusión', 'pendientes', '', 'FO', true],
      ['aud-borradores', 'Borradores', 'documentos', '', 'FO', true],
      ['aud-corresp', 'Correspondencia y minutas', 'envios', '', 'FO', true],
    ]],
    ['Más', [
      ['aud-refs', 'Referencias', 'catalogos', 'Informes › Referencias de los papeles', 'FO', true],
      ['aud-marcas', 'Marcas y atributos', 'pendientes', 'Más › Marcas y atributos', 'F4', true],
      ['aud-log', 'Bitácora', 'agenda', 'Cierre › Bitácora', 'FO', true],
    ]],
  ];
  const EXP_MENU = [
    ['Todos los clientes', [['Clientes', 'aud-clientes'], ['Mis auditorías', 'aud-auditorias'], ['Propuestas', 'aud-propuestas']]],
    ['De la firma', [['Biblioteca', 'aud-biblioteca', 'aud-libd', 'aud-mesa']]],
    ['Este cliente', [['Panel de trabajo', 'aud-inicio', 'aud-ruta'], ['Sugerencias', 'aud-sug'], ['Biblioteca', 'aud-bibcli', 'aud-libcli']]],
    ['00 Pre-encargo', [['00.1 y 00.4 Propuesta', 'aud-propcli'], ['00.2 y 00.5 DDC y contrato', 'aud-legal'], ['00.3 Independencia', 'aud-indep']]],
    ['01 Archivo permanente', [['01 Archivo permanente', 'aud-permanente']]],
    ['02 Planificación', [['02.1 Conocimiento del cliente', 'aud-cliente', 'aud-estructura'], ['02.2 Balanzas y estados', 'aud-balanza', 'aud-clierp', 'aud-libros', 'aud-auxiliares', 'aud-inventario'], ['02.3 Materialidad', 'aud-materialidad'], ['02.4 Riesgos y control interno', 'aud-ci'], ['02.5 Estrategia y plan', 'aud-programa', 'aud-equipo', 'aud-generales'], ['02.6 Horas y requerimientos', 'aud-plazos', 'aud-docinicio']]],
    ['03 Ejecución', [['03.0 Centralizadora', 'aud-bg', 'aud-flujo', 'aud-muestreo', 'aud-marcas'], ['03.1 Activo', 'aud-tesoreria', 'aud-antig'], ['03.2 Pasivo', 'aud-fiscal', 'aud-iva', 'aud-planilla', 'aud-expedientes'], ['03.3 Patrimonio', 'aud-patrimonio'], ['03.4 Estado de resultados', 'aud-er'], ['03.5 Leyes y confirmaciones', 'aud-cumplimiento', 'aud-confirmaciones']]],
    ['04 Revisión y conclusión', [['04.1 Ajustes y reclasificaciones', 'aud-ajustes', 'aud-diferencias'], ['04.2 Analítica final', 'aud-razones'], ['04.3 y 04.4 Posteriores y carta', 'aud-posteriores'], ['04.5 Control de calidad', 'aud-verificador', 'aud-revisor', 'aud-pcc'], ['04.6 Memorando de conclusión', 'aud-memo']]],
    ['05 Informes', [['05.1 Borradores', 'aud-borradores'], ['05.2 Dictamen', 'aud-opinion', 'aud-refs'], ['05.3 Estados y notas', 'aud-estados'], ['05.4 Carta a la gerencia', 'aud-hallazgos', 'aud-halsug', 'aud-discusion']]],
    ['06 Cierre', [['06.1 Correspondencia y minutas', 'aud-corresp'], ['06.2 Tiempos y facturación', 'aud-horas'], ['06.3 Constancia de entrega', 'aud-entrega'], ['06.4 Archivo final', 'aud-cierre', 'aud-log']]],
    ['99 Confidencial', [['99 Confidencial', 'aud-confidencial']], true],
  ];
  const EXP_ASR = [
    ['Todos los clientes', [['Clientes', 'aud-clientes'], ['Mis auditorías', 'aud-auditorias']]],
    ['De la firma', [['Biblioteca', 'aud-biblioteca', 'aud-libd', 'aud-mesa']]],
    ['Este cliente', [['Panel de trabajo', 'aud-inicio', 'aud-ruta'], ['Equipo', 'aud-equipo', 'aud-programa', 'aud-generales'], ['Independencia', 'aud-indep'], ['Sugerencias', 'aud-sug'], ['Biblioteca', 'aud-bibcli', 'aud-libcli'], ['Portal del cliente', 'aud-portal']]],
    ['Auditoría interna', [['Universo y plan anual', 'aud-universo', 'aud-planint'], ['Visitas e inspecciones', 'aud-visitas'], ['Control semanal y mensual', 'aud-ctl'], ['Autoevaluación por área', 'aud-autoeval'], ['Pruebas automáticas', 'aud-pauto'], ['Hallazgos e informes', 'aud-ihal', 'aud-iinf'], ['Calidad del área de auditoría interna', 'aud-calidad'], ['Tablero del comité', 'aud-comite'], ['Contabilidad del cliente', 'aud-balanza', 'aud-clierp', 'aud-libros', 'aud-auxiliares', 'aud-inventario']]],
  ];
  const idsDe = L => L.flatMap(([, ents]) => ents.flatMap(([, ...ids]) => ids));
  const AMBOS = new Set(idsDe(EXP_ASR).filter(id => idsDe(EXP_MENU).includes(id)).concat(['aud-programa', 'aud-clierp', 'aud-ci', 'aud-bg', 'aud-opinion', 'aud-verificador', 'aud-docinicio', 'aud-log', 'aud-cliente', 'aud-legal', 'aud-propcli', 'aud-estructura']));
  EXP_MENU.concat(EXP_ASR).forEach(([, ents]) => ents.forEach(([, ...ids]) => { if (ids.length > 1 && ids.some(id => AMBOS.has(id))) ids.filter(id => idsDe(EXP_MENU).includes(id)).forEach(id => AMBOS.add(id)); }));
  const G_FUERA = new Set(['Todos los clientes', 'De la firma']);
  const FUERA = new Set(EXP_MENU.filter(([g]) => G_FUERA.has(g)).flatMap(([, ents]) => ents.flatMap(([, ...ids]) => ids)));
  const esFuera = id => FUERA.has(id);
  const TAB_TXT = { 'aud-sug': 'Sugerencias', 'aud-portal': 'Portal', 'aud-universo': 'Universo', 'aud-planint': 'Plan anual', 'aud-visitas': 'Visitas', 'aud-ctl': 'Control semanal y mensual', 'aud-autoeval': 'Autoevaluación', 'aud-pauto': 'Pruebas automáticas', 'aud-ihal': 'Hallazgos y plan', 'aud-iinf': 'Informes', 'aud-calidad': 'Calidad del área', 'aud-comite': 'Tablero del comité', 'aud-inicio': 'Panel', 'aud-ruta': 'Ruta completa', 'aud-legal': 'Encargo', 'aud-cliente': 'Ficha y agendas', 'aud-balanza': 'Balanza y estados', 'aud-clierp': 'Cliente contra ERP', 'aud-libros': 'Mayor y diario', 'aud-bg': 'Balance', 'aud-er': 'Resultados', 'aud-flujo': 'Flujo de efectivo', 'aud-patrimonio': 'Patrimonio', 'aud-fiscal': 'ISR', 'aud-iva': 'IVA y libros', 'aud-planilla': 'Planilla', 'aud-antig': 'Antigüedad', 'aud-tesoreria': 'Tesorería', 'aud-expedientes': 'Personal', 'aud-cumplimiento': 'Leyes', 'aud-confirmaciones': 'Confirmaciones', 'aud-marcas': 'Marcas', 'aud-ajustes': 'Ajustes', 'aud-diferencias': 'Diferencias', 'aud-pcc': 'Políticas', 'aud-revisor': 'Cambios desde la revisión', 'aud-verificador': 'Verificador', 'aud-opinion': 'Opinión y dictamen', 'aud-hallazgos': 'Hallazgos', 'aud-discusion': 'Discusión', 'aud-halsug': 'Sugeridos', 'aud-cierre': 'Cierre y archivo', 'aud-entrega': 'Entrega', 'aud-horas': 'Horas y cobro', 'aud-log': 'Bitácora', 'aud-biblioteca': 'Programas y papeles', 'aud-libd': 'Formatos', 'aud-bibcli': 'Programas y papeles', 'aud-libcli': 'Formatos', 'aud-mesa': 'Mesa de Claude' };
  const META = Object.fromEntries(MENU_AUD.flatMap(([, l]) => l.map(([id, txt, ico, donde, fase, listo]) => [id, { id, txt, ico, donde, fase, listo: !!listo }])));
  const itemsDe = L => L.flatMap(([g, ents]) => ents.flatMap(ids => ids.slice(1).filter(id => META[id]).map(id => Object.assign({}, META[id], { g }))));
  const ITEMS_ASR = itemsDe(EXP_ASR), ITEMS = itemsDe(EXP_MENU).concat(ITEMS_ASR.filter(i => !idsDe(EXP_MENU).includes(i.id)));
  const itemDe = id => (A && A.S && A.S.modo === 'assurance' && ITEMS_ASR.find(i => i.id === id)) || ITEMS.find(i => i.id === id);
  const faseDe = k => FASES.find(f => f[0] === k);
  const esc = s => A ? A.esc(s) : String(s == null ? '' : s);
  const esJefeU = u => ['admin', 'desarrollador'].includes(u && u.rol);

  const esInt = () => { const E = window.MonterrosoAudEnc, a = E && E.activa && E.activa(); return !!(a && a.enfoque === 'interna'); };
  const grp = (L, modo) => L.map(([g, ents, soloJ]) => ({ grupo: g, modo, items: ents.flatMap(([t, ...ids]) => ids.filter(id => META[id]).map((id, k) => Object.assign({ id, txt: k ? META[id].txt : t, ico: META[id].ico, permiso: 'auditos' }, soloJ ? { soloJefes: true } : {}, k ? { enMenu: false, padre: ids[0] } : {}, AMBOS.has(id) ? { ambos: true } : {}))) }));
  const grupos = () => grp(EXP_MENU, 'auditos').concat(grp(EXP_ASR, 'assurance'));
  const hermanas = () => { const vis = new Set(); return EXP_MENU.concat(EXP_ASR).flatMap(([, ents]) => ents.filter(e => e.length > 2).map(([, ...ids]) => ids.filter(id => META[id]))).filter(l => { const k = l.join(','); if (vis.has(k)) return false; vis.add(k); return true; }).map(l => l.map(id => [id, '', TAB_TXT[id] || META[id].txt])); };
  const ultMod = () => { try { return sessionStorage.getItem('aud-modulo') === 'assurance' ? 'assurance' : 'auditos'; } catch (x) { return 'auditos'; } };
  function modoAmbos(m) { if (Z.forzar) { const f = Z.forzar; Z.forzar = null; return f; } return m === 'auditos' || m === 'assurance' ? m : ultMod(); }
  function abrirModulo(md, vista) { if (!A) { Z.abrirAlIniciar = md; return; } Z.forzar = md; try { A.ir(vista || 'aud-inicio'); } finally { Z.forzar = null; } }
  const guiaDe = () => Object.assign(Object.fromEntries(ITEMS.filter(i => i.id !== 'aud-inicio' && !i.listo).map(i => [i.id, 'aud-inicio'])), { 'aud-portal': 'aud-portal', 'aud-sug': 'aud-sug', 'aud-universo': 'aud-universo', 'aud-planint': 'aud-planint', 'aud-visitas': 'aud-visitas', 'aud-ihal': 'aud-ihal', 'aud-iinf': 'aud-iinf', 'aud-mesa': 'aud-mesa', 'aud-biblioteca': 'aud-biblioteca', 'aud-libd': 'aud-biblioteca', 'aud-bibcli': 'aud-biblioteca', 'aud-libcli': 'aud-biblioteca', 'aud-ruta': 'aud-auditorias', 'aud-clientes': 'aud-auditorias', 'aud-propcli': 'aud-propuestas', 'aud-permanente': 'aud-permanente', 'aud-balanza': 'aud-balanza', 'aud-clierp': 'aud-balanza', 'aud-libros': 'aud-libros', 'aud-auxiliares': 'aud-auxiliares', 'aud-inventario': 'aud-inventario', 'aud-antig': 'aud-antig', 'aud-materialidad': 'aud-materialidad', 'aud-cliente': 'aud-conocimiento', 'aud-estructura': 'aud-conocimiento', 'aud-ci': 'aud-ci', 'aud-programa': 'aud-programa', 'aud-equipo': 'aud-programa', 'aud-plazos': 'aud-programa', 'aud-universo': 'aud-programa', 'aud-planint': 'aud-programa', 'aud-visitas': 'aud-programa', 'aud-ihal': 'aud-programa', 'aud-iinf': 'aud-programa', 'aud-generales': 'aud-generales', 'aud-bg': 'aud-centralizadora', 'aud-er': 'aud-centralizadora', 'aud-muestreo': 'aud-muestreo', 'aud-fiscal': 'aud-impuestos', 'aud-iva': 'aud-impuestos', 'aud-planilla': 'aud-impuestos', 'aud-tesoreria': 'aud-evidencia', 'aud-expedientes': 'aud-evidencia', 'aud-cumplimiento': 'aud-evidencia', 'aud-confirmaciones': 'aud-evidencia', 'aud-flujo': 'aud-fyp', 'aud-patrimonio': 'aud-fyp', 'aud-ajustes': 'aud-revision', 'aud-diferencias': 'aud-revision', 'aud-razones': 'aud-final', 'aud-posteriores': 'aud-final', 'aud-verificador': 'aud-calidad', 'aud-revisor': 'aud-calidad', 'aud-pcc': 'aud-calidad', 'aud-estados': 'aud-informes', 'aud-opinion': 'aud-dictamen', 'aud-hallazgos': 'aud-gerencia', 'aud-halsug': 'aud-gerencia', 'aud-discusion': 'aud-gerencia', 'aud-horas': 'aud-cierre', 'aud-entrega': 'aud-cierre', 'aud-cierre': 'aud-cierre', 'aud-log': 'aud-bitacora', 'aud-confidencial': 'aud-bitacora', 'aud-refs': 'aud-referencias', 'aud-indep': 'aud-legal', 'aud-docinicio': 'aud-legal', 'aud-pauto': 'aud-pauto', 'aud-comite': 'aud-comite', 'aud-calidad': 'aud-calidad-int', 'aud-autoeval': 'aud-autoeval', 'aud-ctl': 'aud-ctl' });
  const pantallas = () => Object.fromEntries(ITEMS.map(i => [i.id, () => pintar(i.id)]));

  const PARTE_AUD = { aud_propuestas: 'la propuesta', aud_ddc: 'la debida diligencia', aud_config: 'la configuración de AuditOS', aud_estado: 'los papeles de la auditoría', aud_auditorias: 'la auditoría', aud_nube: 'la copia de la nube' };
  const VISTO = new Map(), PAR = { si: false };
  const llaveV = f => String(f.cliente_id) + '|' + String(f.auditoria_id);
  const partesS = S => { const h = {}; Object.keys(S || {}).forEach(k => { const t = JSON.stringify(S[k]); if (t !== undefined) h[k] = t; }); return h; };
  function parcheDe(op, x) {
    if (op !== 'guardar' || x.tabla !== 'aud_estado' || !x.fila || !x.fila.S) return { envio: x };
    const h = partesS(x.fila.S), v = VISTO.get(llaveV(x.fila));
    if (!PAR.si || x.base === undefined || !v || v.en !== x.base) return { envio: x, h };
    const cambia = {}, quita = Object.keys(v.h).filter(k => !(k in h));
    Object.keys(h).forEach(k => { if (h[k] !== v.h[k]) cambia[k] = x.fila.S[k]; });
    const f = Object.assign({}, x.fila); delete f.S;
    return { envio: Object.assign({}, x, { fila: f, parche: { cambia, quita } }), h };
  }
  function visto(op, x, j, h) {
    if (op === 'yo') { PAR.si = !!j.parche; return; }
    if (op === 'leer' && x.tabla === 'aud_estado') { (j.data || []).forEach(f => { if (f && f.S && f.actualizado_en) VISTO.set(llaveV(f), { en: f.actualizado_en, h: partesS(f.S) }); }); return; }
    if (op === 'guardar' && h && j.data && j.data.actualizado_en) VISTO.set(llaveV(x.fila), { en: j.data.actualizado_en, h });
  }
  function conOtras(fila, o, h) {
    const J = window.MonterrosoJunta, S = fila.S; if (!J || !S) return;
    Object.keys(o.cambia || {}).forEach(k => {
      const nuevo = o.cambia[k], envie = h[k] === undefined ? undefined : JSON.parse(h[k]), v = J.igual(S[k], envie) ? nuevo : J.tres(envie, S[k], nuevo).valor;
      S[k] = J.encaja(S[k], v); h[k] = JSON.stringify(J.igual(v, nuevo) ? S[k] : nuevo);
    });
    (o.quita || []).forEach(k => { if (h[k] !== undefined && J.igual(S[k], JSON.parse(h[k]))) delete S[k]; delete h[k]; });
    setTimeout(() => window.dispatchEvent(new CustomEvent('auditos-otras', { detail: { auditoria_id: fila.auditoria_id } })), 0);
  }
  function conOtras(fila, o, h) {
    const J = window.MonterrosoJunta, S = fila.S; if (!J || !S) return;
    Object.keys(o.cambia || {}).forEach(k => {
      const nuevo = o.cambia[k], envie = h[k] === undefined ? undefined : JSON.parse(h[k]), v = J.igual(S[k], envie) ? nuevo : J.tres(envie, S[k], nuevo).valor;
      S[k] = J.encaja(S[k], v); h[k] = JSON.stringify(J.igual(v, nuevo) ? S[k] : nuevo);
    });
    (o.quita || []).forEach(k => { if (h[k] !== undefined && J.igual(S[k], JSON.parse(h[k]))) delete S[k]; delete h[k]; });
    setTimeout(() => window.dispatchEvent(new CustomEvent('auditos-otras', { detail: { auditoria_id: fila.auditoria_id } })), 0);
  }
  async function pedir(op, extra) {
    if (A.DEMO) return demo(op, extra || {});
    const token = await A.token(), px = parcheDe(op, extra || {});
    const r = await fetch('/api/auditos', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ op, token }, px.envio)) });
    const j = await r.json().catch(() => null);
    if (!r.ok || !j) { const m = (j && j.error) || (r.status === 404 ? 'Este equipo tiene un M ONE viejo: ciérralo y ábrelo otra vez desde el Escritorio.' : 'Error ' + r.status), t = (extra || {}).tabla; const e = new Error(op === 'guardar' && /^(Cliente no válido|Falta )/.test(m) && PARTE_AUD[t] ? m + ' (al guardar ' + PARTE_AUD[t] + ')' : m); e.codigo = r.status; throw e; }
    if (j.otras && px.h) conOtras(extra.fila, j.otras, px.h);
    visto(op, extra || {}, j, px.h);
    if (op === 'guardar' && (extra || {}).tabla === 'aud_estado') window.dispatchEvent(new CustomEvent('auditos-guardado'));
    return j;
  }
  function demo(op, x) {
    const D = A.S.demoAud || (A.S.demoAud = { permisos: {}, t: {} });
    if (op === 'yo') return { yo: { email: 'demo@monterroso', jefe: true, puede: true } };
    const LL = { aud_auditorias: 'id', aud_estado: 'auditoria_id', aud_propuestas: 'prospecto_id', aud_config: 'clave', aud_ddc: 'clave', aud_nube: 'auditoria_id' };
    if (op === 'leer') return { data: (D.t[x.tabla] || []).filter(r => (!x.cliente_id || String(r.cliente_id) === String(x.cliente_id)) && (!x.auditoria_id || String(r.auditoria_id) === String(x.auditoria_id))).map(r => JSON.parse(JSON.stringify(r))) };
    if (op === 'guardar') {
      const k = LL[x.tabla], l = D.t[x.tabla] = D.t[x.tabla] || [], n = x.fila || {}, i = l.findIndex(r => String(r.cliente_id) === String(n.cliente_id) && n[k] != null && String(r[k]) === String(n[k])), ya = i >= 0 ? l[i] : null;
      if (ya && x.base !== undefined && (x.base || null) !== (ya.actualizado_en || null)) { const e = new Error('Otra persona guardó esto mientras lo tenías abierto: revisa lo suyo antes de guardar.'); e.codigo = 409; throw e; }
      const fila = Object.assign({}, n, { id: ya ? ya.id : 'd' + Date.now() + Math.random().toString(36).slice(2, 6), actualizado_en: new Date().toISOString(), actualizado_por: A.iniciales() });
      if (i >= 0) l[i] = fila; else l.push(fila); return { data: JSON.parse(JSON.stringify(fila)) };
    }
    if (op === 'permisos') { D.externos = D.externos || {}; if (x.email) { if (x.si) D.permisos[x.email] = { desde: new Date().toISOString(), por: A.iniciales() }; else if (x.si === false) delete D.permisos[x.email]; if (x.externo === true) D.externos[x.email] = { desde: new Date().toISOString() }; if (x.externo === false) delete D.externos[x.email]; } return { usuarios: D.permisos, externos: D.externos }; }
    if (op === 'antes') return { carpetas: D.antes || [] };
    if (op === 'listar') return { existe: true, archivos: D.listar || [] };
    if (op === 'carpeta') { const y0 = String(new Date().getFullYear()), perm = x.permanente ? { anio: y0, carpeta: '09 MONTERROSO - AUDITORIAS/' + (x.externo || 'Archivo permanente'), rel: x.externo ? 'Archivo permanente/' + x.permanente : x.permanente, nombre: x.permanente } : null; if (x.soloPermanente) return { permanente: perm }; D.nc = (D.nc || 9) + 1; const nombre = (x.externo ? String(D.nc - 8) : String(D.nc).padStart(2, '0')) + ' ' + x.nombre; return { permanente: perm, carpeta: { v: 2, anio: y0, carpeta: '09 MONTERROSO - AUDITORIAS/' + (x.externo || nombre), rel: x.externo ? nombre : '', nombre } }; }
    return {};
  }

  async function iniciar(api) {
    A = api;
    { const enc0 = api.encabezado; if (enc0 && !enc0.audMod) { api.encabezado = (k, ...r) => enc0(k === 'AuditOS' && api.S.modo === 'assurance' ? 'M ONE Assurance' : k, ...r); api.encabezado.audMod = true; } }
    if (Z.abrirAlIniciar) { const md = Z.abrirAlIniciar === 'assurance' ? 'assurance' : 'auditos'; Z.abrirAlIniciar = false; setTimeout(() => abrirModulo(md)); }
    if (window.MonterrosoAudProp) window.MonterrosoAudProp.iniciar(api);
    if (window.MonterrosoAudEnc) window.MonterrosoAudEnc.ponerApi(api);
    if (window.MonterrosoAudLegal) window.MonterrosoAudLegal.iniciar(api);
    if (window.MonterrosoAudDDC) window.MonterrosoAudDDC.iniciar(api);
    if (window.MonterrosoAudAntes) window.MonterrosoAudAntes.iniciar(api);
    if (window.MonterrosoAudIndep) window.MonterrosoAudIndep.iniciar(api);
    if (window.MonterrosoAudPerm) window.MonterrosoAudPerm.iniciar(api);
    if (window.MonterrosoAudCifras) window.MonterrosoAudCifras.iniciar(api);
    if (window.MonterrosoAudLibros) window.MonterrosoAudLibros.iniciar(api);
    if (window.MonterrosoAudAux) window.MonterrosoAudAux.iniciar(api);
    if (window.MonterrosoAudInv) window.MonterrosoAudInv.iniciar(api);
    if (window.MonterrosoAudMat) window.MonterrosoAudMat.iniciar(api);
    if (window.MonterrosoAudCon) window.MonterrosoAudCon.iniciar(api);
    if (window.MonterrosoAudCI) window.MonterrosoAudCI.iniciar(api);
    if (window.MonterrosoAudProg) window.MonterrosoAudProg.iniciar(api);
    if (window.MonterrosoAudGen) window.MonterrosoAudGen.iniciar(api);
    if (window.MonterrosoAudCen) window.MonterrosoAudCen.iniciar(api);
    if (window.MonterrosoAudAna) window.MonterrosoAudAna.iniciar(api);
    if (A.cargarScript) A.cargarScript('/app/auditos-hoja.js').then(() => { if (window.MonterrosoAudHoja) window.MonterrosoAudHoja.iniciar(api); }).catch(() => {});
    if (window.MonterrosoAudMue) window.MonterrosoAudMue.iniciar(api);
    if (window.MonterrosoAudImp) window.MonterrosoAudImp.iniciar(api);
    if (window.MonterrosoAudEvi) window.MonterrosoAudEvi.iniciar(api);
    if (window.MonterrosoAudFyp) window.MonterrosoAudFyp.iniciar(api);
    if (window.MonterrosoAudRev) window.MonterrosoAudRev.iniciar(api);
    if (window.MonterrosoAudFin) window.MonterrosoAudFin.iniciar(api);
    if (window.MonterrosoAudCal) window.MonterrosoAudCal.iniciar(api);
    if (window.MonterrosoAudInf) window.MonterrosoAudInf.iniciar(api);
    if (window.MonterrosoAudDic) window.MonterrosoAudDic.iniciar(api);
    if (window.MonterrosoAudHal) window.MonterrosoAudHal.iniciar(api);
    if (window.MonterrosoAudCie) window.MonterrosoAudCie.iniciar(api);
    if (window.MonterrosoAudBit) window.MonterrosoAudBit.iniciar(api);
    if (window.MonterrosoAudRef) window.MonterrosoAudRef.iniciar(api);
    if (window.MonterrosoAudNube) window.MonterrosoAudNube.iniciar(api);
    if (window.MonterrosoAudRevisar) window.MonterrosoAudRevisar.iniciar(api);
    if (window.MonterrosoAudRevisar) window.MonterrosoAudRevisar.iniciar(api);
    cargarMods();
    if (!Z.iv) {
      Z.iv = setInterval(() => { if (!document.hidden) recargar(); }, 60000);
      window.addEventListener('focus', () => recargar());
      document.addEventListener('change', alCambiarUsr);
      document.addEventListener('click', alClic);
    }
    return recargar(true);
  }
  const MODS = ['auditos-antig', 'auditos-bib', 'auditos-nubetodo', 'auditos-tes', 'auditos-mesa', 'auditos-sub', 'auditos-int', 'auditos-vis', 'auditos-ctl', 'auditos-autoeval', 'auditos-pauto', 'auditos-calidad', 'auditos-ihal', 'auditos-comite', 'auditos-serv', 'auditos-quien', 'auditos-firma', 'auditos-sug', 'auditos-portal', 'auditos-mandato'];
  const vistasMod = () => window.MonterrosoAudVistas || (window.MonterrosoAudVistas = {});
  function arrancarMods() {
    const V = vistasMod();
    Object.keys(V).forEach(id => { const m = V[id]; if (!m || m._ini || !A) return; m._ini = true; try { if (m.iniciar) m.iniciar(A); } catch (x) { } if (A.S.vista === id) pintar(id); });
  }
  function cargarMods() {
    if (Z.mods) { arrancarMods(); return; } Z.mods = true;
    MODS.forEach(n => {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/app/' + n + '.css'; l.onerror = () => l.remove(); document.head.appendChild(l);
      const s = document.createElement('script'); s.src = '/app/' + n + '.js'; s.onload = arrancarMods; s.onerror = () => { s.remove(); }; document.head.appendChild(s);
    });
  }
  function alSalir() { Z.yo = null; Z.permisos = {}; Z.externos = {}; Z.listo = false; Z.t = 0; if (window.MonterrosoAudEnc) window.MonterrosoAudEnc.alSalir(); }
  async function recargar(primera) {
    if (!A || !A.S.yo) return;
    if (!primera && Date.now() - Z.t < 15000) return; Z.t = Date.now();
    if (Z.leyendo) return Z.leyendo;
    Z.leyendo = (async () => {
      const antes = JSON.stringify([Z.yo, Z.permisos, Z.externos]);
      try {
        Z.yo = (await pedir('yo')).yo || null;
        const pp = Z.yo && Z.yo.jefe ? await pedir('permisos') : {}; Z.permisos = pp.usuarios || {}; Z.externos = pp.externos || {};
        if (Z.yo && Z.yo.puede && window.MonterrosoAudEnc) await window.MonterrosoAudEnc.iniciar(A);
      } catch (x) { if (x.codigo === 401 || x.codigo === 403) Z.yo = null; }
      const era = Z.listo; Z.listo = true;
      if (!era || antes !== JSON.stringify([Z.yo, Z.permisos, Z.externos])) A.alCambiar();
    })();
    try { await Z.leyendo; } finally { Z.leyendo = null; }
  }
  const puede = () => !!(A && (A.DEMO || (Z.yo && Z.yo.puede)));
  const jefe = () => !!(A && (A.DEMO || (Z.yo && Z.yo.jefe)));
  const externoYo = () => !!(A && !A.DEMO && Z.yo && Z.yo.externo);
  const permiso = em => !!(Z.permisos || {})[String(em || '').toLowerCase()] || !!(Z.externos || {})[String(em || '').toLowerCase()];
  const externo = em => !!(Z.externos || {})[String(em || '').toLowerCase()];

  function celdaUsuario(u) {
    const em = String(u.email || '').toLowerCase();
    if (!jefe()) return `<input type="checkbox" disabled ${esJefeU(u) || Z.permisos[em] ? 'checked' : ''} aria-label="AuditOS" title="Solo Administrador y Desarrollador lo cambian">`;
    if (esJefeU(u)) return '<input type="checkbox" checked disabled aria-label="AuditOS" title="Administración y Desarrollador lo tienen siempre">';
    if (!em) return '';
    return `<span class="aud-cel"><input type="checkbox" data-aud-usr="${esc(em)}" ${permiso(em) ? 'checked' : ''} aria-label="AuditOS para ${esc(u.usuario || em)}"><label class="aud-cel-ext" title="Auditor externo: al entrar solo ve AuditOS y sus auditorías"><input type="checkbox" data-aud-ext="${esc(em)}" ${externo(em) ? 'checked' : ''}><small>Solo AuditOS</small></label></span>`;
  }
  async function alCambiarUsr(e) {
    const x = e.target && e.target.closest && e.target.closest('[data-aud-ext]');
    if (x && A) { const em = x.dataset.audExt, si = x.checked; x.disabled = true;
      try { const r = await pedir('permisos', Object.assign({ email: em, externo: si }, si ? { si: true } : {})); Z.permisos = r.usuarios || {}; Z.externos = r.externos || {}; A.aviso(si ? `${em}: auditor externo, solo verá AuditOS y sus auditorías.` : `${em} ya no es auditor externo.`, 7000); document.querySelectorAll(`[data-aud-usr="${CSS.escape(em)}"]`).forEach(y => { y.checked = permiso(em); }); }
      catch (y) { x.checked = !si; A.aviso('No se pudo cambiar: ' + y.message, 8000); }
      x.disabled = false; return; }
    const b = e.target && e.target.closest && e.target.closest('[data-aud-usr]'); if (!b || !A) return;
    const em = b.dataset.audUsr, si = b.checked; b.disabled = true;
    try { const r = await pedir('permisos', Object.assign({ email: em, si }, si ? {} : { externo: false })); Z.permisos = r.usuarios || {}; Z.externos = r.externos || {}; A.aviso(si ? `AuditOS encendido para ${em}.` : `AuditOS apagado para ${em}.`); document.querySelectorAll(`[data-aud-usr="${CSS.escape(em)}"]`).forEach(x => { x.checked = permiso(em); }); document.querySelectorAll(`[data-aud-ext="${CSS.escape(em)}"]`).forEach(x => { x.checked = externo(em); }); }
    catch (x) { b.checked = !si; A.aviso('No se pudo cambiar el permiso: ' + x.message, 8000); }
    b.disabled = false;
  }

  function marcar(menu, vista) {
    if (!A || A.S.modo !== 'assurance' || !menu) return;
    { const E = window.MonterrosoAudEnc, ac = E && E.activa && E.activa(), lc = menu.querySelector('a[data-vista="aud-balanza"]'); if (lc) lc.style.display = ac && ac.enfoque === 'interna' && ac.origen === 'rehacer' ? '' : 'none'; }
    if (menu.querySelector('a[aria-current="page"]')) return;
    const en = EXP_ASR.flatMap(([, ents]) => ents).find(([, ...ids]) => ids.includes(vista)), l = en && menu.querySelector(`a[data-vista="${en[1]}"]`); if (l) l.setAttribute('aria-current', 'page');
  }
  function alPintarMenu(menu, modo) {
    const lateral = menu.closest('.m-lateral');
    const enAud = modo === 'auditos' || modo === 'assurance';
    if (lateral) { if (enAud) { lateral.dataset.aud = ''; lateral.dataset.audMod = modo; } else { delete lateral.dataset.aud; delete lateral.dataset.audMod; } }
    if (!enAud) { barra(false); return; }
    try { sessionStorage.setItem('aud-modulo', modo); } catch (x) { }
    const actual = itemDe(A.S.vista); if (actual) Z.abiertos.add(actual.g);
    let grupo = null, n = 0;
    [...menu.children].forEach(el => {
      if (el.classList.contains('m-grupo')) {
        grupo = el.dataset.audGrupo || el.textContent; n++;
        const ab = Z.abiertos.has(grupo);
        el.classList.add('aud-grupo'); el.setAttribute('role', 'button'); el.tabIndex = 0; el.setAttribute('aria-expanded', String(ab)); el.dataset.audGrupo = grupo;
        if (!el.querySelector('.aud-chev')) el.insertAdjacentHTML('beforeend', '<svg class="aud-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>');
        return;
      }
      if (grupo && el.tagName === 'A') { el.hidden = !Z.abiertos.has(grupo); el.dataset.audG = grupo; }
    });
    if (modo === 'assurance') {
      setTimeout(() => marcar(menu, A.S.vista), 0);
    }
    if (!menu.dataset.audEnlazado) {
      menu.dataset.audEnlazado = '1';
      const tocar = el => { const g = el.dataset.audGrupo; if (Z.abiertos.has(g)) Z.abiertos.delete(g); else Z.abiertos.add(g); alPintarMenu(menu, A.S.modo); };
      menu.addEventListener('click', ev => { const el = ev.target.closest('[data-aud-grupo]'); if (el && menu.closest('.m-lateral').hasAttribute('data-aud')) tocar(el); });
      menu.addEventListener('keydown', ev => { const el = ev.target.closest('[data-aud-grupo]'); if (el && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); tocar(el); } });
    }
    decorar();
  }

  const NUM_RE = /^(\d{2}(?:\.\d)?(?: y \d{2}\.\d)?)\s+(.+)$/;
  const ICO_OK = '<path d="m5 12 5 5 9-10"/>';
  const ladoFuera = () => { const E = window.MonterrosoAudEnc; return esFuera(A.S.vista) || !(E && E.cliente && E.cliente()); };
  function lado(menu) {
    const fuera = ladoFuera(), E = window.MonterrosoAudEnc, c = fuera ? null : E.cliente();
    menu.querySelectorAll('[data-aud-grupo]').forEach(g => { const otro = G_FUERA.has(g.dataset.audGrupo) !== fuera; g.toggleAttribute('data-aud-otro', otro); });
    menu.querySelectorAll('a[data-aud-g]').forEach(a => a.toggleAttribute('data-aud-otro', G_FUERA.has(a.dataset.audG) !== fuera));
    let v = menu.querySelector('[data-aud-volver]');
    if (fuera) { if (v) v.remove(); return; }
    if (!v) {
      v = document.createElement('div'); v.className = 'aud-lado'; v.dataset.audVolver = '';
      v.innerHTML = `<a href="#aud-clientes" class="erp-menu-secundario aud-volver" title="Sale de este cliente a Todos los clientes: Clientes, Mis auditorías, Propuestas y la Biblioteca">${ico('<path d="M19 12H5M11 6l-6 6 6 6"/>')}<span class="m-txt">Todos los clientes</span></a><button type="button" class="m-lateral-cliente aud-lado-cli" data-aud-cli><span class="m-codigo"></span><span class="m-txt"><b></b><small></small></span><span class="erp-cli-flechas"><span data-aud-paso="-1" title="Cliente anterior (orden de Clientes de AuditOS)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><path d="m8 14 4-4 4 4"/></svg></span><span data-aud-lista title="Ver los clientes de AuditOS para escoger uno"><svg viewBox="0 0 24 24" width="10" height="10" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="currentColor"/></svg></span><span data-aud-paso="1" title="Cliente siguiente (orden de Clientes de AuditOS)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><path d="m8 10 4 4 4-4"/></svg></span></span></button>`;
      v.querySelector('a').addEventListener('click', ev => { if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return; ev.preventDefault(); A.ir('aud-clientes'); });
      v.querySelector('[data-aud-cli]').addEventListener('click', ev => {
        const pl = ev.target.closest('[data-aud-lista]'); if (pl) { ev.stopPropagation(); if (Z.lista) Z.lista(false); else listaCli(ev.currentTarget); return; }
        const p = ev.target.closest('[data-aud-paso]'); if (p) { ev.stopPropagation(); pasoCli(Number(p.dataset.audPaso)); return; }
        A.ir('aud-inicio');
      });
      menu.insertBefore(v, menu.firstChild);
    }
    const nom = A.nombreCli(c), reg = (A.nombreReg && A.nombreReg(c.regimen_id)) || 'Sin régimen', cod = String(c.codigo || A.codigoFirma(c) || '—');
    if (v.dataset.cli !== String(c.id) + nom + reg + cod) {
      v.dataset.cli = String(c.id) + nom + reg + cod;
      const b = v.querySelector('[data-aud-cli]');
      b.querySelector('.m-codigo').textContent = cod.replace('-', '\n'); b.querySelector('b').textContent = nom; b.querySelector('small').textContent = reg;
      b.title = nom + ' · ' + reg + ' · Abre su Panel de trabajo';
    }
  }
  function pasoCli(d) {
    const E = window.MonterrosoAudEnc, l = E ? E.clientesAud() : [], c = E && E.cliente(); if (!c || l.length < 2) return;
    const i = Math.max(0, l.findIndex(x => String(x.c.id) === String(c.id)));
    cambiarCli(l[(i + d + l.length) % l.length].c.id);
  }
  function listaCli(btn) {
    const E = window.MonterrosoAudEnc, l = E ? E.clientesAud() : [], c = E && E.cliente(); if (!c || !l.length) return;
    const ini = Math.max(0, l.findIndex(x => String(x.c.id) === String(c.id))), r = btn.getBoundingClientRect(), caja = document.createElement('div');
    caja.className = 'erp-cli-scrub clic'; caja.setAttribute('role', 'listbox'); caja.setAttribute('aria-label', 'Clientes de AuditOS');
    caja.innerHTML = `<div class="erp-cli-scrub-t">Clientes de AuditOS · ${l.length} ${l.length === 1 ? 'cliente' : 'clientes'}</div><ul>${l.map((x, i) => `<li role="option" data-k="${i}" aria-selected="${i === ini}" title="Entrar a ${esc(A.nombreCli(x.c))}"><b>${esc(A.codigoFirma(x.c))}</b><span>${esc(A.nombreCli(x.c))}</span></li>`).join('')}</ul><div class="erp-cli-scrub-p">Toca uno para abrirlo · Esc para cerrar</div>`;
    document.body.appendChild(caja);
    const alto = Math.min(window.innerHeight - 24, caja.offsetHeight), top = Math.max(12, Math.min(r.top, window.innerHeight - alto - 12));
    Object.assign(caja.style, { left: Math.max(12, Math.min(r.right + 8, window.innerWidth - caja.offsetWidth - 12)) + 'px', top: top + 'px', maxHeight: alto + 'px' });
    let sel = ini;
    const marca = () => caja.querySelectorAll('li').forEach(li => { const on = Number(li.dataset.k) === sel; li.setAttribute('aria-selected', String(on)); if (on) li.scrollIntoView({ block: 'nearest' }); });
    const fuera = e => { if (!caja.contains(e.target) && !(e.target.closest && e.target.closest('[data-aud-lista]'))) fin(false); };
    const tecla = e => { if (e.key === 'Escape') { e.preventDefault(); fin(false); } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, Math.min(l.length - 1, sel + (e.key === 'ArrowDown' ? 1 : -1))); marca(); } else if (e.key === 'Enter') { e.preventDefault(); fin(true); } };
    const fin = abre => { document.removeEventListener('keydown', tecla, true); document.removeEventListener('pointerdown', fuera, true); caja.remove(); Z.lista = null; if (abre && sel !== ini) cambiarCli(l[sel].c.id); };
    marca();
    caja.querySelectorAll('li').forEach(li => { li.addEventListener('pointerenter', () => { sel = Number(li.dataset.k); marca(); }); li.addEventListener('click', () => { sel = Number(li.dataset.k); fin(true); }); });
    document.addEventListener('keydown', tecla, true); setTimeout(() => document.addEventListener('pointerdown', fuera, true), 0);
    Z.lista = fin;
  }
  function decorar() {
    const menu = document.getElementById('menu'), lat = menu && menu.closest('.m-lateral'), enAud = !!(A && lat && lat.hasAttribute('data-aud'));
    barra(enAud);
    if (!enAud) return;
    lado(menu);
    menu.querySelectorAll('a[data-vista] > .m-txt').forEach(t => {
      if (t.querySelector('.aud-num')) return;
      const m = NUM_RE.exec(t.textContent.trim()); if (!m) return;
      const num = m[1].replace(' y ', ' · ');
      t.innerHTML = `<span class="aud-nom">${esc(m[2])}</span><small class="aud-num">${esc(num)}</small>`;
      t.parentElement.title = 'Abrir ' + num + ' ' + m[2];
    });
    const E = window.MonterrosoAudEnc, car = E && E.avance ? E.avance() : null;
    menu.querySelectorAll('[data-aud-grupo]').forEach(g => {
      const k = String(g.dataset.audGrupo).slice(0, 2), x = car && car.find(y => y.k === k);
      let s = g.querySelector('.aud-gav');
      if (!x) { if (s) s.remove(); return; }
      if (!s) { s = document.createElement('span'); g.insertBefore(s, g.querySelector('.aud-chev')); }
      s.className = 'aud-gav' + (x.listo ? ' ok' : x.curso ? ' curso' : '');
      s.innerHTML = x.listo ? ico(ICO_OK) : esc(x.n ? x.h + '/' + x.n : String(x.falta.length));
      s.title = x.listo ? 'Carpeta ' + k + ' completa' : x.n ? `Carpeta ${k}: ${x.h} de ${x.n} pasos hechos` : `Carpeta ${k}: faltan ${x.falta.length}`;
    });
    if (!car && E && E.calcAvance && !Z.calc) {
      const llave = String(E._Z.activa || '') + ':' + E._Z.leido + ':' + E._Z.auds.length;
      if (llave !== Z.calcLlave) { Z.calcLlave = llave; Z.calc = E.calcAvance().catch(() => null).then(c => { Z.calc = null; if (c) decorar(); }); }
    }
  }

  function barra(enAud) {
    const bm = document.getElementById('barraMes'); if (!bm) return;
    if (!enAud) { delete bm.dataset.aud; cerrarPop(); return; }
    bm.dataset.aud = '';
    let el = bm.querySelector('.aud-bm');
    if (!el) {
      el = document.createElement('div'); el.className = 'aud-bm'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'Cliente y ejercicio');
      const mes = bm.querySelector('.erp-bm-mes'); bm.insertBefore(el, mes ? mes.nextSibling : bm.firstChild);
      el.addEventListener('click', alClicBm);
    }
    const E = window.MonterrosoAudEnc, c = ladoFuera() ? null : E.cliente(), l = c ? E.audsDe(c.id) : [], a = c && E.activa ? E.activa() : null;
    const txtC = c ? cortoBm(A.nombreCli(c)) : 'Todos los clientes', txtA = a ? E.etiqAno(a) + (a.estado === 'archivada' ? ' · archivada' : '') : l.length ? 'Escoger ejercicio' : 'Sin auditoría';
    const llave = [txtC, txtA, l.length, a ? a.id : ''].join('|');
    if (el.dataset.llave === llave) return; el.dataset.llave = llave;
    const chev = ico('<path d="m6 9 6 6 6-6"/>'), htmlA = a ? (E.esCont(a) ? `<i class="aud-bm-largo">Desde&nbsp;</i>${esc(E.txtMes(a.inicio))}` : `<i class="aud-bm-largo">Ejercicio </i>${esc(a.anio)}`) + `${a.estado === 'archivada' ? '<i class="aud-bm-largo"> · archivada</i>' : ''}` : esc(txtA);
    el.innerHTML = `<span class="erp-bm-etq">Cliente</span>
      <button type="button" class="aud-bm-elegir" data-aud-bm="cli" aria-haspopup="dialog" aria-expanded="false" title="${c ? 'Cambiar de cliente o salir a Todos los clientes' : 'Escoger el cliente que vas a trabajar'}"><span>${esc(txtC)}</span>${chev}</button>
      ${c ? l.length > 1 || (l.length && !a) ? `<button type="button" class="aud-bm-elegir aud-bm-ej" data-aud-bm="ej" aria-haspopup="dialog" aria-expanded="false" title="Cambiar de ejercicio: las auditorías de este cliente"><span>${htmlA}</span>${chev}</button>` : `<span class="aud-bm-ej aud-bm-fijo" title="${a ? 'Es la única auditoría de este cliente' : 'Este cliente todavía no tiene auditoría'}">${htmlA}</span>` : ''}`;
  }
  const cortoBm = s => String(s || '').replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)\s*$/i, '').trim();
  async function cambiarAud(id) {
    const E = window.MonterrosoAudEnc; if (!E || !id || id === E._Z.activa) { cerrarPop(); return; }
    cerrarPop(); await E.ponerActiva(id); decorar(); A.ir(A.S.vista);
  }
  async function cambiarCli(cid) {
    const E = window.MonterrosoAudEnc; cerrarPop(); if (!E) return;
    if (!cid) { A.ir('aud-clientes'); return; }
    const fuera = ladoFuera();
    if (String(cid) !== String(E._Z.cli) || fuera) await E.ponerCliente(cid);
    decorar(); A.ir(fuera ? 'aud-inicio' : A.S.vista);
  }
  function alClicBm(e) {
    const b = e.target.closest('[data-aud-bm]'); if (!b || b.disabled) return;
    if (Z.pop) { const era = Z.pop.btn === b; cerrarPop(); if (era) return; }
    abrirPop(b, b.dataset.audBm);
  }
  function abrirPop(btn, tipo) {
    const E = window.MonterrosoAudEnc; if (!E) return;
    const cli = tipo === 'cli', cAct = ladoFuera() ? null : E.cliente();
    const filas = cli ? E.clientesAud().map(x => ({ id: x.c.id, b: A.codigoFirma(x.c) + ' · ' + A.nombreCli(x.c), s: 'NIT ' + (x.c.nit || '—') + ' · ' + (x.l.length ? x.l.length + (x.l.length > 1 ? ' auditorías' : ' auditoría') : 'sin auditoría'), on: !!cAct && String(cAct.id) === String(x.c.id), busca: A.textoCli ? A.textoCli(x.c) : A.nombreCli(x.c) }))
      : E.audsDe(cAct.id).map(a => ({ id: a.id, b: E.etiqAno(a), s: (a.estado === 'archivada' ? 'Archivada · solo ver' : 'Activa') + (a.historica ? ' · histórica' : ''), on: a.id === E._Z.activa, busca: [a.anio, a.nombre].join(' ') }));
    const p = document.createElement('div'); p.className = 'aud-bm-pop'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', cli ? 'Escoger cliente' : 'Escoger ejercicio');
    p.innerHTML = `${filas.length > 6 ? `<label class="aud-bm-q"><span class="sr-only">${cli ? 'Buscar cliente' : 'Buscar ejercicio'}</span><input type="search" placeholder="${cli ? 'NIT, nombre o teléfono' : 'Año'}" data-aud-bm-q></label>` : ''}
      <ul class="aud-bm-l">${cli ? `<li><button type="button" class="aud-bm-todos" data-aud-bm-c="" aria-current="${!cAct}" title="Sale del cliente: Clientes, Mis auditorías, Propuestas y la Biblioteca"><b>Todos los clientes</b><small>Clientes, Mis auditorías y Propuestas</small>${!cAct ? ico(ICO_OK) : ''}</button></li>` : ''}${filas.map(f => `<li data-busca="${esc(String(f.busca || '').toLowerCase())}"><button type="button" ${cli ? 'data-aud-bm-c' : 'data-aud-bm-a'}="${esc(f.id)}" aria-current="${f.on}" title="${cli ? 'Entrar a ' : 'Abrir el '}${esc(f.b)}"><b>${esc(f.b)}</b><small>${esc(f.s)}</small>${f.on ? ico(ICO_OK) : ''}</button></li>`).join('')}</ul>
      <p class="aud-bm-nada" hidden>Ninguno coincide.</p>
      ${cli ? '' : '<div class="aud-bm-pie"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-aud-bm-todas title="Abrir Mis auditorías: todas, también las archivadas">Ver todas en Mis auditorías</button></div>'}`;
    btn.parentElement.appendChild(p); btn.setAttribute('aria-expanded', 'true'); Z.pop = { p, btn };
    p.style.left = Math.max(0, btn.offsetLeft) + 'px';
    p.addEventListener('click', e => {
      const a = e.target.closest('[data-aud-bm-a]'); if (a) { cambiarAud(a.dataset.audBmA); return; }
      const c = e.target.closest('[data-aud-bm-c]'); if (c) { cambiarCli(c.dataset.audBmC); return; }
      if (e.target.closest('[data-aud-bm-todas]')) { cerrarPop(); A.ir('aud-auditorias'); }
    });
    const q = p.querySelector('[data-aud-bm-q]');
    if (q) q.addEventListener('input', () => { const t = A.normal ? A.normal(q.value) : q.value.toLowerCase(); let n = 0; p.querySelectorAll('[data-busca]').forEach(li => { const si = !t || (A.normal ? A.normal(li.dataset.busca) : li.dataset.busca).includes(t); li.hidden = !si; if (si) n++; }); p.querySelector('.aud-bm-nada').hidden = n > 0; });
    Z.popFuera = e => { if (!p.contains(e.target) && !btn.contains(e.target)) cerrarPop(); };
    Z.popTecla = e => { if (e.key === 'Escape') { cerrarPop(); btn.focus(); } };
    document.addEventListener('mousedown', Z.popFuera, true); document.addEventListener('keydown', Z.popTecla);
    (q || p.querySelector('[aria-current="true"]') || p.querySelector('button')).focus({ preventScroll: true });
  }
  function cerrarPop() {
    if (!Z.pop) return;
    Z.pop.p.remove(); Z.pop.btn.setAttribute('aria-expanded', 'false'); Z.pop = null;
    document.removeEventListener('mousedown', Z.popFuera, true); document.removeEventListener('keydown', Z.popTecla);
  }

  function preguntarAbrir() { abrirModulo('auditos'); }

  const ICO = {
    puerta: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8"/><path d="M14 3v18"/><path d="M18 8l4 4-4 4M22 12H10"/>',
    hecho: '<path d="m5 12 5 5 9-10"/>',
    camino: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  };
  const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const btnHoy = () => `<button type="button" class="aud-btn aud-oro" data-aud-hoy title="Abre el AuditOS de antes en Chrome, para lo que todavía no está en el ERP">${ico('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>')}Abrir el AuditOS de hoy</button>`;

  const SEL = { url: '', color: '', p: null };
  function prepSello() {
    if (!A || !A.colorSello || !A.selloSVG) return Promise.resolve('');
    return SEL.p = (SEL.p || Promise.resolve()).then(async () => {
      try {
        const color = await A.colorSello(); if (SEL.url && color === SEL.color) return SEL.url;
        const T = 480, cv = document.createElement('canvas'); cv.width = cv.height = T; const g = cv.getContext('2d');
        const carga = src => new Promise((ok, mal) => { const im = new Image(); im.onload = () => ok(im); im.onerror = mal; im.src = src; });
        const [arco, logo] = await Promise.all([carga('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(A.selloSVG(color, T, 'aus'))), carga('/marca/logo-am.png')]);
        g.drawImage(arco, 0, 0, T, T);
        const w = T * 0.46, h = w * 1449 / 1797, t = document.createElement('canvas'); t.width = Math.round(w); t.height = Math.round(h); const tg = t.getContext('2d');
        tg.drawImage(logo, 0, 0, t.width, t.height); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = color; tg.fillRect(0, 0, t.width, t.height);
        g.drawImage(t, (T - t.width) / 2, (T - t.height) / 2 + T * 0.02);
        SEL.url = cv.toDataURL('image/png'); SEL.color = color;
      } catch (e) { }
      return SEL.url;
    });
  }
  const selloImg = () => SEL.url ? `<img class="aud-sello" src="${SEL.url}" alt="Sello de la firma MONTERROSO">` : '';

  function htmlFases() {
    const est = k => HECHAS.has(k) ? 'ok' : A_MEDIAS[k] ? 'medio' : '', hechas = FASES.filter(f => est(f[0]) === 'ok').length, medias = FASES.filter(f => est(f[0]) === 'medio').length;
    const pc = Math.round(hechas / FASES.length * 100), pm = Math.round(medias / FASES.length * 100), faltan = FASES.length - hechas - medias;
    const chip = k => { const e = est(k); return `<span class="aud-chip ${e}">${ico(e === 'ok' ? ICO.hecho : ICO.camino)}${e === 'ok' ? 'Hecha' : e === 'medio' ? 'A medias' : 'Falta'}</span>`; };
    return `<details class="aud-card aud-fases-c"><summary><span class="aud-eti">AuditOS dentro del ERP</span><b>${hechas} de ${FASES.length} hechas${medias ? ` · ${medias} a medias` : ''}${faltan ? ` · ${faltan} sin empezar` : ''}</b><span class="aud-barra aud-barra2" title="${hechas} hechas, ${medias} a medias y ${faltan} sin empezar"><i style="width:${pc}%"></i><i class="medio" style="width:${pm}%"></i></span></summary>
      <p class="m-texto-suave">AuditOS se está pasando al ERP parte por parte, sin perder nada. Lo que todavía no pasa se sigue trabajando en el AuditOS de hoy: cada pantalla de este menú te dice dónde está ahí.</p>
      <ol class="aud-fases">${FASES.map(([k, n, d]) => `<li class="${est(k)}"><span class="aud-fk">${esc(k)}</span><span class="aud-ft"><b>${esc(n)}</b><small>${esc(d)}</small>${A_MEDIAS[k] && !HECHAS.has(k) ? `<small class="aud-falta"><b>Falta:</b> ${esc(A_MEDIAS[k])}</small>` : ''}</span>${chip(k)}</li>`).join('')}</ol>
      <div class="aud-acc">${btnHoy()}</div></details>`;
  }
  function htmlPuente(it) {
    const f = faseDe(it.fase) || [it.fase, '', ''];
    const donde = it.donde ? `<p class="aud-donde"><span>En el AuditOS de hoy</span><b>${esc(it.donde)}</b></p>` : '';
    const nueva = it.id === 'aud-legal'
        ? `<p>Esta pantalla es nueva. Mientras llega, el contrato, la carta compromiso, la salvaguarda y el requerimiento se arman en el AuditOS de hoy, en los Modelos Monterroso.</p>${donde}<div class="aud-acc">${btnHoy()}</div>`
        : `<p>Esta pantalla todavía se trabaja en el AuditOS de hoy, con todo lo que ya tiene.</p>${donde}<div class="aud-acc">${btnHoy()}</div>`;
    return `<div class="aud-app"><section class="aud-card aud-puente">
      <span class="aud-eti">${esc(it.g)}</span><h2>${esc(it.txt)}</h2>${nueva}
      <p class="aud-llega">${ico(ICO.camino)}<span>Llega al ERP en la fase <b>${esc(f[0])} · ${esc(f[1])}</b>.</span></p>
    </section></div>`;
  }
  const numDe = id => { for (const [, ents] of EXP_MENU) for (const [l, ...ids] of ents) if (ids.includes(id)) { const m = /^(\d\d(?:\.\d+)?(?: y \d\d\.\d+)?)/.exec(l); return m ? m[1] : ''; } return ''; };
  const P22 = ['aud-balanza', 'aud-clierp', 'aud-libros', 'aud-auxiliares', 'aud-inventario'];
  function estados22(S) {
    const B = S.balanza, K = S.cmpErp || {}, r = K.res, L = S.libros || {}, nAux = Object.keys(S.aux || {}).length;
    const pend = r ? Math.max(0, (r.difs || 0) - Object.keys(K.dec || {}).length) : 0;
    return [
      B ? [B.origen === 'erp' ? 'Del ERP' : 'Importada', 'ok'] : ['Falta', ''],
      !r ? ['Sin comparar', ''] : pend ? [pend + ' por resolver', 'rev'] : [r.difs ? 'Resueltas' : 'Iguales', 'ok'],
      L.erpP || L.mayor || L.diario ? ['Cargados', 'ok'] : ['Falta', ''],
      nAux ? [nAux + ' de 3', nAux >= 3 ? 'ok' : 'rev'] : ['Falta', ''],
      S.inv ? ['Cargado', 'ok'] : ['Falta', ''],
    ];
  }
  async function pasos22(r) {
    const nav = r.querySelector('.erp-hermanas'); if (!nav || nav.dataset.p22 || !nav.querySelector('[data-herm="aud-clierp"]')) return;
    nav.dataset.p22 = '1'; nav.classList.add('aud-p22');
    const bs = P22.map(id => nav.querySelector(`[data-herm="${id}"]`));
    bs.forEach((b, i) => { if (b) b.innerHTML = `<span class="aud-p22-n" aria-hidden="true">${i + 1}</span><span class="aud-p22-t"><b>${esc(b.textContent)}</b><small data-p22-e>…</small></span>`; });
    const E = window.MonterrosoAudEnc, a = E && E.activa(); let S = null;
    if (a) { try { const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || []; S = (l[0] && l[0].S) || {}; } catch (x) { S = null; } }
    const est = S ? estados22(S) : null;
    bs.forEach((b, i) => { if (!b) return; const sm = b.querySelector('[data-p22-e]'); if (!sm) return; if (!est) { sm.remove(); return; } const [t, k] = est[i]; sm.textContent = (k === 'ok' ? '✓ ' : '') + t; if (k) sm.dataset.p22E = k; b.title = b.title.replace(/ · .*$/, '') + ' · ' + t; });
  }
  function titular(r) {
    r.querySelectorAll('.erp-hermanas [data-herm]:not([title])').forEach(b => { const it = META[b.dataset.herm]; if (!it) return; const n = numDe(b.dataset.herm); b.title = 'Abre ' + it.txt + (n ? ' (' + n + ')' : ''); });
    r.querySelectorAll('details.aud-mas > summary:not([title])').forEach(z => { const b = z.querySelector('b'), sm = z.querySelector('small'), t = sm ? sm.textContent.trim() : ''; z.title = 'Abre o cierra «' + (b ? b.textContent.trim() : 'Más') + '»' + (t ? ': ' + t.charAt(0).toLowerCase() + t.slice(1) : ''); });
  }
  function pintar(id) {
    const cn0 = document.getElementById('contenido'), it = itemDe(id); if (!cn0 || !it) return;
    prepSello();
    const cn = document.createElement('div'); cn.className = 'aud-vista'; cn.style.display = 'contents'; cn0.replaceChildren(cn);
    new MutationObserver(() => { titular(cn); pasos22(cn); const BB = window.MonterrosoAudBib; if (BB && BB.enPaso) BB.enPaso(cn, id); }).observe(cn, { childList: true, subtree: true });
    decorar();
    if (id === 'aud-propuestas' && window.MonterrosoAudProp) { window.MonterrosoAudProp.pintarLista(cn); return; }
    const E = window.MonterrosoAudEnc;
    if (E && id === 'aud-clientes') { E.pintarEscoger(cn); return; }
    if (E && !esFuera(id)) {
      if (!E.leidoMod()) { cn.innerHTML = A.encabezado('AuditOS', it.txt) + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>'; E.leer().then(() => { if (A.S.vista === id && cn.isConnected) pintar(id); }, x => { if (cn.isConnected) cn.innerHTML = A.encabezado('AuditOS', it.txt) + A.vacio('No se pudo abrir', x.message || String(x)); }); return; }
      if (!E.cliente()) { cn.innerHTML = A.encabezado('AuditOS', it.txt); setTimeout(() => { if (A.S.vista === id) A.ir('aud-clientes'); }); return; }
      if (id === 'aud-propcli' && window.MonterrosoAudProp) { window.MonterrosoAudProp.pintarLista(cn, E.cliente()); decorar(); return; }
      if (!E.activa() && id !== 'aud-inicio') { cn.innerHTML = A.encabezado('AuditOS', it.txt) + `<div class="aud-app">${E.htmlSinAud()}</div>`; decorar(); return; }
    }
    if (E && id === 'aud-inicio') { E.pintarPanel(cn); return; }
    if (E && id === 'aud-auditorias') { E.pintarLista(cn); decorar(); return; }
    if (E && id === 'aud-ruta') { E.pintarRuta(cn); return; }
    if (id === 'aud-permanente' && window.MonterrosoAudPerm) { window.MonterrosoAudPerm.pintar(cn); return; }
    if (id === 'aud-balanza' && window.MonterrosoAudCifras) { window.MonterrosoAudCifras.pintar(cn); return; }
    if (id === 'aud-clierp' && window.MonterrosoAudCifras) { window.MonterrosoAudCifras.pintarCmp(cn); return; }
    if (id === 'aud-libros' && window.MonterrosoAudLibros) { window.MonterrosoAudLibros.pintar(cn); return; }
    if (id === 'aud-auxiliares' && window.MonterrosoAudAux) { window.MonterrosoAudAux.pintar(cn); return; }
    if (id === 'aud-inventario' && window.MonterrosoAudInv) { window.MonterrosoAudInv.pintar(cn); return; }
    if (id === 'aud-materialidad' && window.MonterrosoAudMat) { window.MonterrosoAudMat.pintar(cn); return; }
    if ((id === 'aud-cliente' || id === 'aud-estructura') && window.MonterrosoAudCon) { window.MonterrosoAudCon.pintar(cn, id); return; }
    if (id === 'aud-ci' && window.MonterrosoAudCI) { window.MonterrosoAudCI.pintar(cn); return; }
    if (['aud-programa', 'aud-equipo', 'aud-plazos'].includes(id) && window.MonterrosoAudProg) { window.MonterrosoAudProg.pintar(cn, id); return; }
    if (id === 'aud-generales' && window.MonterrosoAudGen) { window.MonterrosoAudGen.pintar(cn); return; }
    if ((id === 'aud-bg' || id === 'aud-er') && window.MonterrosoAudCen) { window.MonterrosoAudCen.pintar(cn, id); return; }
    if (id === 'aud-muestreo' && window.MonterrosoAudMue) { window.MonterrosoAudMue.pintar(cn); return; }
    if ((id === 'aud-fiscal' || id === 'aud-iva' || id === 'aud-planilla') && window.MonterrosoAudImp) { window.MonterrosoAudImp.pintar(cn, id); return; }
    if ((id === 'aud-tesoreria' || id === 'aud-expedientes' || id === 'aud-cumplimiento' || id === 'aud-confirmaciones') && window.MonterrosoAudEvi) { window.MonterrosoAudEvi.pintar(cn, id); return; }
    if ((id === 'aud-flujo' || id === 'aud-patrimonio') && window.MonterrosoAudFyp) { window.MonterrosoAudFyp.pintar(cn, id); return; }
    if ((id === 'aud-ajustes' || id === 'aud-diferencias') && window.MonterrosoAudRev) { window.MonterrosoAudRev.pintar(cn, id); return; }
    if ((id === 'aud-razones' || id === 'aud-posteriores') && window.MonterrosoAudFin) { window.MonterrosoAudFin.pintar(cn, id); return; }
    if ((id === 'aud-verificador' || id === 'aud-revisor' || id === 'aud-pcc') && window.MonterrosoAudCal) { window.MonterrosoAudCal.pintar(cn, id); return; }
    if (id === 'aud-estados' && window.MonterrosoAudInf) { window.MonterrosoAudInf.pintar(cn, id); return; }
    if (id === 'aud-opinion' && window.MonterrosoAudDic) { window.MonterrosoAudDic.pintar(cn, id); return; }
    if ((id === 'aud-hallazgos' || id === 'aud-halsug' || id === 'aud-discusion') && window.MonterrosoAudHal) { window.MonterrosoAudHal.pintar(cn, id); return; }
    if ((id === 'aud-horas' || id === 'aud-entrega' || id === 'aud-cierre') && window.MonterrosoAudCie) { window.MonterrosoAudCie.pintar(cn, id); return; }
    if ((id === 'aud-log' || id === 'aud-confidencial') && window.MonterrosoAudBit) { window.MonterrosoAudBit.pintar(cn, id); return; }
    if (id === 'aud-refs' && window.MonterrosoAudRef) { window.MonterrosoAudRef.pintar(cn, id); return; }
    if (E && id === 'aud-permanente' && E.pintarPermanente) { E.pintarPermanente(cn); return; }
    if (id === 'aud-legal' && window.MonterrosoAudLegal) { window.MonterrosoAudLegal.pintar(cn, 'encargo'); return; }
    if (id === 'aud-docinicio' && window.MonterrosoAudLegal) { window.MonterrosoAudLegal.pintar(cn, 'reqs'); return; }
    if (id === 'aud-indep' && window.MonterrosoAudIndep) { window.MonterrosoAudIndep.pintar(cn); return; }
    { const m = vistasMod()[id]; if (m && m.pintar) { m.pintar(cn, id); return; } }
    cn.innerHTML = A.encabezado('AuditOS', it.txt) + htmlPuente(it);
  }
  function ctxIA() {
    const E = window.MonterrosoAudEnc, S = A && A.S; if (!E || !E.activa || !S || !/^aud-/.test(String(S.vista || ''))) return null;
    const a = E.activa(), m = equipoIA(a); if (!m) return null;
    const it = itemDe(S.vista), cn = document.getElementById('contenido'), txt = cn ? String(cn.innerText || '').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim() : '';
    return { entidad: a.entidad || '', tipo: a.enfoque === 'interna' ? 'Auditoría interna (M ONE Assurance)' : a.apoyo ? 'Apoyo a auditor externo' : 'Auditoría externa (AuditOS)', ejercicio: E.etiqAno ? E.etiqAno(a) : String(a.anio || ''), estado: a.estado || '', giro: a.giro || (a.det && a.det.giro) || '', tu_rol: m.rol || 'administración', pantalla: (it && it.txt) || S.vista, texto: txt.slice(0, 8000) };
  }
  function equipoIA(a) {
    const S = A && A.S; if (!a || !S) return null;
    const yo = String((S.yo && S.yo.email) || (A.DEMO ? 'demo@monterroso' : '')).toLowerCase(), m = (a.miembros || []).find(x => String(x.email || '').toLowerCase() === yo);
    return m || (jefe() ? { rol: 'administración' } : null);
  }
  const iaLista = () => { const E = window.MonterrosoAudEnc, C = window.MonterrosoChat; return !!(C && C.preguntarAud && E && E.activa && equipoIA(E.activa())); };
  function pedirIA(texto) {
    const C = window.MonterrosoChat;
    if (!C || !C.preguntarAud) { A.aviso('El chat de la IA todavía no está listo. Inténtalo en un momento.'); return; }
    C.preguntarAud(texto);
  }
  function alClic(e) {
    if (!A) return;
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    let b;
    if ((b = t.closest('[data-aud-hoy]'))) { A.abrirHoy(); return; }
    if ((b = t.closest('[data-aud-ir]'))) { A.ir(b.dataset.audIr); return; }
    if ((b = t.closest('[data-aud-ia]'))) { pedirIA(b.dataset.audIa); return; }
    if ((b = t.closest('[data-aud-ia-abrir]'))) { const C = window.MonterrosoChat; if (C && C.abrirIA) C.abrirIA(); else A.aviso('El chat de la IA todavía no está listo. Inténtalo en un momento.'); return; }
  }

  return { vistoEn: a => (VISTO.get(llaveV({ cliente_id: a.cliente_id, auditoria_id: a.id })) || {}).en, iniciar, recargar, alSalir, pedir, decorar, marcar, listo: () => Z.listo, puede, jefe, externoYo, permiso, externo, htmlFases, prepSello, selloImg, grupos, hermanas, guiaDe, pantallas, celdaUsuario, alPintarMenu, preguntarAbrir, modoAmbos, abrirModulo, esAud: id => !!itemDe(id), ctxIA, pedirIA, iaLista, _Z: Z };
})();
