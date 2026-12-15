window.MonterrosoAudLegal = (() => {
  let A = null, S = {};
  const ui = { reqSel: null };
  const num = v => { const n = Number(String(v == null ? '' : v).replace(/,/g, '')); return isFinite(n) ? n : 0; };
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const hoyISO = () => iso(new Date());
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const fdl = s => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || ''); return m ? (+m[3]) + ' de ' + MESES[+m[2] - 1] + ' de ' + m[1] : ''; };
const xUn=s=>String(s).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&');
const g61N=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
function g61PPr(x){return(x.match(/^<w:p\b[^>]*>\s*(<w:pPr>[\s\S]*?<\/w:pPr>)/)||['',''])[1]}
function g61Txt(x){let o='',bAnt=false;for(const r of x.match(/<w:r\b[^>]*>[\s\S]*?<\/w:r>/g)||[]){const rp=(r.match(/<w:rPr>[\s\S]*?<\/w:rPr>/)||[''])[0],b=/<w:b\/>|<w:b w:val="(1|true|on)"\/>/.test(rp);
    let t='';r.replace(/<w:t(?: [^>]*)?>([^<]*)<\/w:t>|<w:tab\/>|<w:br\/>/g,(m,a)=>{t+=a!=null?xUn(a):' '});if(!t)continue;
    if(b!==bAnt){o+='**';bAnt=b}o+=t}if(bAnt)o+='**';return o.replace(/\*\*(\s*)\*\*/g,'$1').replace(/^\*\*\*\*/,'')}
function g61Parse(xml){const b0=xml.indexOf('<w:body>')+8,b1=xml.lastIndexOf('</w:body>'),body=xml.slice(b0,b1),segs=[],re=/<(\/?)w:(p|tbl)\b([^>]*?)(\/?)>/g;let m,d=0,st=-1,fin=0;
  const push=(a,b,tp)=>{if(a>fin)segs.push({tp:'gap',x:body.slice(fin,a)});segs.push({tp,x:body.slice(a,b)});fin=b};
  while((m=re.exec(body))){if(m[1]!=='/'){if(d===0)st=m.index;if(m[4]==='/'){if(d===0)push(st,re.lastIndex,m[2])}else d++}else{d--;if(d===0)push(st,re.lastIndex,m[2])}}
  if(fin<body.length)segs.push({tp:'gap',x:body.slice(fin)});
  segs.forEach((s,i)=>{s.i=i;if(s.tp==='p'){const pp=g61PPr(s.x),n=pp.match(/<w:numId w:val="(\d+)"/),l=pp.match(/<w:ilvl w:val="(\d+)"/),sty=pp.match(/<w:pStyle w:val="([^"]+)"/),jc=pp.match(/<w:jc w:val="(\w+)"/);
    s.num=n&&n[1]!=='0'?n[1]:null;s.ilvl=l?+l[1]:0;s.st=sty?sty[1]:'';s.jc=jc?jc[1]:'';s.t=g61Txt(s.x);s.vac=!s.t.replace(/\*/g,'').trim()}else if(s.tp==='tbl'){s.t=xUn((s.x.match(/<w:t(?: [^>]*)?>[^<]*<\/w:t>/g)||[]).map(z=>z.replace(/<[^>]+>/g,'')).join(' '))}});
  const P=segs.filter(s=>s.tp!=='gap'),B=[],pos=new Map(P.map((s,k)=>[s.i,k]));
  const salta=k=>{while(k<P.length&&P[k].tp==='p'&&!P[k].num&&P[k].vac)k++;return k};
  for(let k=0;k<P.length;){const s=P[k];if(s.tp!=='p'||!s.num){k++;continue}let j=k;
    for(;;){const q=P[j+1];if(!q||q.tp!=='p')break;if(q.num){j++;continue}
      if(q.vac){const z=salta(j+1);if(P[z]&&P[z].tp==='p'&&P[z].num===s.num){j=z;continue}break}
      if(s.st&&q.st===s.st){const z=salta(j+2);if(P[z]&&P[z].tp==='p'&&P[z].num){j=z;continue}}break}
    while(j>k&&P[j].num!==s.num)j--;
    const idx=P.slice(k,j+1).map(x=>x.i);
    if(P.slice(k,j+1).filter(x=>x.num).length>=2){let a=k-1;while(a>=0&&P[a].tp==='p'&&P[a].vac)a--;B.push({a:idx[0],b:idx[idx.length-1],idx,main:s.num,ilvl0:s.ilvl,ancla:a>=0?g61N(P[a].t.replace(/\*/g,'')):''})}
    k=j+1}
  for(const b of B){b.k='b'+b.a;const pr={};for(const i of b.idx){const s=segs[i],key=s.num?s.num+'.'+s.ilvl:(s.vac?'blank':'np');if(!pr[key])pr[key]={x:s.x,lv:s.num===b.main?s.ilvl-b.ilvl0:s.num?1+s.ilvl:(s.vac?-1:1),num:s.num,ilvl:s.ilvl}}b.pr=pr;
    b.orig=b.idx.map(i=>{const s=segs[i];return{t:s.t,k:s.num?s.num+'.'+s.ilvl:(s.vac?'blank':'np')}})}
  return{pre:xml.slice(0,b0),post:xml.slice(b1),segs,B}}
function g61KLv(b,lv){const P=Object.entries(b.pr).filter(([k,p])=>p.lv>=0),ok=P.filter(([k,p])=>p.lv===lv);if(ok.length)return ok[0][0];
  const near=P.sort((x,y)=>Math.abs(x[1].lv-lv)-Math.abs(y[1].lv-lv));return near.length?near[0][0]:Object.keys(b.pr)[0]}
const MW_UN=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'],MW_DE=['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'],MW_CE=['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'],MW_MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
function mwW3(n){if(n===100)return'cien';const c=Math.floor(n/100),r=n%100,p=[];if(c)p.push(MW_CE[c]);if(r){if(r<30)p.push(MW_UN[r]);else{const d=Math.floor(r/10),u=r%10;p.push(MW_DE[d]+(u?' y '+MW_UN[u]:''))}}return p.join(' ')}
function mwApo(t){return t.replace(/veintiuno$/,'veintiún').replace(/uno$/,'un')}
function mwW(n,ap){n=Math.floor(Math.abs(n));if(n===0)return'cero';const p=[];const m=Math.floor(n/1e6),k=Math.floor(n%1e6/1000),r=n%1000;
  if(m)p.push(m===1?'un millón':mwApo(mwW3(m))+' millones');if(k)p.push(k===1?'mil':mwApo(mwW3(k))+' mil');if(r)p.push(ap?mwApo(mwW3(r)):mwW3(r));return p.join(' ')}
function mwQ(n){return Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}
function mwFecha(iso){const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(iso||'');if(!m)return null;return{y:+m[1],m:+m[2],d:+m[3]}}
function mwEsc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function mwTit(s){const sm=['de','del','la','las','los','el','y','e','en','al','a'];return s.toLowerCase().split(/\s+/).map((w,i)=>sm.includes(w)&&i?w:w.split('-').map(x=>x.charAt(0).toLocaleUpperCase('es')+x.slice(1)).join('-')).join(' ')}
const MW_BLANCO='__________';
function mwVals0_(f){const v={},B=MW_BLANCO,g=k=>String(f[k]??'').trim(),G=k=>g(k)||B;
  const ent=g('ENTIDAD');v.ENTIDAD=ent?ent.toLocaleUpperCase('es'):B;v.Entidad=ent?mwTit(ent):B;
  const nit=g('NIT').replace(/\s+/g,'');v.NIT=nit||B;v.NITL=!nit?B:/^\d+$/.test(nit)?mwW(+nit)+' ('+nit+')':nit;
  const rep=g('REP');v.REP=rep?rep.toLocaleUpperCase('es'):B;v.Rep=rep?mwTit(rep):B;v.repTit=G('repTit');
  const car=g('CARGO');v.CARGO=car?car.toLocaleUpperCase('es'):B;v.cargo=car?car.toLocaleLowerCase('es'):B;const cl=g('CARGOL')||car;v.CARGOL=cl?cl.toLocaleUpperCase('es'):B;
  const cui=g('CUI').replace(/\D/g,'');
  if(cui.length===13){const d2=s=>s[0]==='0'?'cero '+MW_UN[+s[1]]:mwW(+s);v.CUIL=mwW(+cui.slice(0,8))+', dígito verificador '+mwW(+cui[8])+', código de departamento '+d2(cui.slice(9,11))+' y código de municipio '+d2(cui.slice(11,13))+' ('+cui.slice(0,8)+' '+cui[8]+' '+cui.slice(9,13)+')'}else v.CUIL=cui?cui:B;
  ['estadoCivil','profesion','domicilio','lugar','ciudad','lugarContrato','contador'].forEach(k=>v[k]=G(k));
  const an=g('anio').replace(/\D/g,'');v.anio=an||B;v.anioL=an?mwW(+an):B;
  const co=g('corr'),pf=g('prefijo')||'AEEFFa';v.corr=co||B;v.ref=co?pf+'/'+co:B;v.refProp=co?'P'+pf+'e-'+co.replace('-','/'):B;v.corrReq=G('corrReq');
  const fN=(k,x)=>{const d=mwFecha(f[k]);return d?d.d+' de '+MW_MES[d.m-1]+(x?' del año ':' de ')+d.y:B};
  v.fechaPropN=fN('fechaProp');v.fechaCartaN=fN('fechaCarta');v.fechaReqN=fN('fechaReq');v.fechaContratoN=fN('fechaContrato');v.fechaContratoA=fN('fechaContrato',1);
  {const d=mwFecha(f.fechaContrato);v.fechaContratoL=d?mwW(d.d)+' de '+MW_MES[d.m-1]+' de '+mwW(d.y):B}
  const fL=k=>{const d=mwFecha(f[k]);return d?mwW(d.d)+' ('+d.d+') de '+MW_MES[d.m-1]+' de '+mwW(d.y)+' ('+d.y+')':B};v.inicioL=fL('inicio');v.entregaL=fL('entrega');
  const hon=Math.round((num(f.hon)||0)*100)/100,qw=0;
  if(hon>0){const e=Math.floor(hon),c=Math.round((hon-e)*100);const base=mwW(e,true).toLocaleUpperCase('es')+(e===1?' QUETZAL':' QUETZALES')+(c?' CON '+mwW(c).toLocaleUpperCase('es')+' CENTAVOS':' EXACTOS');v.honL=base+' (Q '+mwQ(hon)+')';v.honLp=base+' (Q.'+mwQ(hon)+')';v.honN='Q.'+mwQ(hon)}else v.honL=v.honLp=v.honN=B;
  const qt=m=>{const e=Math.floor(m),c=Math.round((m-e)*100);return mwW(e,true)+(e===1?' quetzal':' quetzales')+' con '+(c?mwW(c)+' centavos':'cero centavos')+' de quetzal'};
  const p1=num(f.contPct1)||0;if(hon>0&&p1>0&&p1<100){const m1=Math.round(hon*p1)/100,m2=Math.round((hon-m1)*100)/100,fr=(p,m)=>mwW(p)+' por ciento ('+p+'%), correspondiente a '+qt(m)+' (Q.'+mwQ(m)+')';v.p1L=fr(p1,m1);v.p2L=fr(100-p1,m2)}else v.p1L=v.p2L=B;
  const q1=num(f.propPct1)||0;if(hon>0&&q1>0&&q1<100){v.propPct1=String(q1);v.propPct2=String(100-q1);const m1=Math.round(hon*q1)/100;v.propM1='Q.'+mwQ(m1);v.propM2='Q.'+mwQ(Math.round((hon-m1)*100)/100)}else v.propPct1=v.propPct2=v.propM1=v.propM2=B;
  return v}
function g61Par(proto,t,numId){let pPr=g61PPr(proto);if(numId)pPr=pPr.replace(/(<w:numId w:val=")\d+/,'$1'+numId);
  const rs=proto.match(/<w:r\b[^>]*>[\s\S]*?<\/w:r>/g)||[],r=rs.find(x=>/<w:t[ >]/.test(x)&&!/<w:b\/>|<w:b w:val="(1|true|on)"\/>/.test(x))||rs.find(x=>/<w:t[ >]/.test(x))||'';
  const rPr=(r.match(/<w:rPr>[\s\S]*?<\/w:rPr>/)||[''])[0].replace(/<w:b\/>|<w:b w:val="[^"]*"\/>|<w:bCs\/>|<w:bCs w:val="[^"]*"\/>/g,'');
  const neg=rp=>rp?rp.replace(/(<w:rPr>(?:<w:rStyle[^>]*\/>)?(?:<w:rFonts[^>]*\/>)?)/,'$1<w:b/><w:bCs/>'):'<w:rPr><w:b/><w:bCs/></w:rPr>';
  const runs=String(t||'').split('**').map((s,i)=>s?`<w:r>${i%2?neg(rPr):rPr}<w:t xml:space="preserve">${mwEsc(s)}</w:t></w:r>`:'').join('');
  return`<w:p>${pPr}${runs}</w:p>`}
function g61Norma(){const e=S.encargo||{};return e.norma||(/fines espec|nia\s*800/i.test(e.marco||'')?'nia800':'nia700')}
function g61Marco(c){return c.norma==='nia800'?'el marco de información con fines específicos aplicable'+(c.fp?' (tributario y gubernamental)':' (tributario)'):'las '+((S.encargo||{}).marco||'NIIF para las PYMES')}
const SOL_SEC=[['legal','SECCIÓN LEGAL, GUBERNAMENTAL E INSTITUCIONAL.','Legal e institucional'],['lab','SECCIÓN ADMINISTRATIVA, OPERACIONAL Y LABORAL.','Administrativa y laboral'],['trib','SECCIÓN TRIBUTARIA, COMERCIAL Y DE ESTABLECIMIENTOS (SAT).','Tributaria (SAT)'],['cont','SECCIÓN CONTABLE, FINANCIERA Y BANCARIA.','Contable, financiera y bancaria'],['ti','SECCIÓN DE TECNOLOGÍA DE INFORMACIÓN.','Tecnología de información'],['otros','OTROS DOCUMENTOS SOLICITADOS.','Otros']];
function solCat(c){const L=[],A=(s,n,t,ok,sub)=>{if(ok!==false)L.push({s,n,t,sub})},a=c.anio,h=c.has;
  const reg=c.ong?'el Registro de Personas Jurídicas (REPEJU)':'el Registro Mercantil',gob=c.ong?'asamblea general y junta directiva':'asamblea de accionistas y consejo de administración';
  A('legal','Escritura de constitución y estatutos',`Escritura pública de constitución, sus ampliaciones y modificaciones${c.ong?' y estatutos vigentes':', patente de comercio de empresa y de sociedad'}, debidamente inscritos en ${reg}.`);
  A('legal','Nombramiento del representante legal',`Nombramiento vigente del representante legal inscrito en ${reg} y actualizado ante la Superintendencia de Administración Tributaria (SAT).`);
  A('legal','Informes de auditoría y revisiones anteriores',`Informes de auditoría anteriores (auditorías externas independientes, revisiones o programas fiscales de la SAT${c.fp?' y auditorías o nombramientos de la Contraloría General de Cuentas':''}).`);
  A('legal','Libros de actas',`Libros de actas de ${gob} y actas varias, debidamente autorizados${c.fp?' por la Contraloría General de Cuentas (CGC) o el registro correspondiente':''}.`);
  A('legal','Acuerdos y resoluciones con impacto financiero',`Acuerdos y resoluciones de ${gob} que contengan decisiones con impacto administrativo, contable y financiero durante el ejercicio ${a}.`);
  A('legal','Integrantes de los órganos de gobierno',`Listado oficial de integrantes de ${gob} vigentes durante el ejercicio ${a}.`);
  A('legal','Cuentadantes registrados en la CGC',`Registro y listado de cuentadantes autorizados y registrados ante la Contraloría General de Cuentas (CGC) para el manejo de fondos públicos durante el ejercicio ${a}.`,c.fp);
  A('legal','Convenios de fondos públicos y cajas fiscales',`Convenios, acuerdos y resoluciones de asignación de fondos públicos a favor de la entidad, con las cajas fiscales, rendiciones de cuentas e informes de ejecución presentados ante la CGC y la entidad que otorga los fondos.`,c.fp);
  A('legal','Expedientes de pacientes por jornada',`Listado detallado de expedientes de pacientes por jornada o servicio, con su facturación y los pagos correspondientes.`,c.sec==='salud');
  A('legal','Licencias y registros sanitarios',`Licencias, registros sanitarios y autorizaciones sectoriales vigentes durante el ejercicio ${a}.`,h('regulacion'));
  A('legal','Contratos significativos',`Contratos significativos vigentes (servicios, arrendamientos, proyectos y proveedores principales).`,h('contratos')||h('arrendamientos'));
  A('legal','Litigios y carta de abogados',`Detalle de litigios, demandas o reclamaciones en proceso y carta de los asesores legales sobre su estado.`,h('litigios'));
  A('legal','Partes relacionadas',`Listado de partes relacionadas y detalle de las operaciones realizadas con ellas durante el ejercicio ${a}.`,h('relacionadas'));
  A('legal','Inversiones y subsidiarias',`Estados financieros de subsidiarias o entidades en las que se tienen inversiones al cierre del ejercicio.`,h('subsidiarias'));
  A('lab','Organigrama',`Organigrama de puestos administrativos y operativos vigente durante el ejercicio ${a}.`);
  A('lab','Manuales y reglamento interno',`Manuales de funciones, políticas administrativas y reglamento interior de trabajo autorizado por el Ministerio de Trabajo y Previsión Social (MINTRAB).`);
  A('lab','Listado del personal en planilla',`Listado consolidado del personal en planilla (permanente y eventual), con cargo, salario base, bonificaciones, honorarios y descuentos aplicados en el período ${a}.`);
  A('lab','Profesionales por honorarios y retenciones',`Listado del personal profesional y técnico que presta servicios por honorarios (con factura), con sus contratos, las facturas del período ${a} y las constancias de retención del ISR.`,c.hon);
  A('lab','Contratos de trabajo',`Contratos individuales de trabajo del personal permanente y temporal, firmados y con su constancia de registro ante el MINTRAB.`);
  A('lab','Planillas del IGSS',`Planillas mensuales del Instituto Guatemalteco de Seguridad Social (IGSS) pagadas, correspondientes al año ${a}.`);
  A('lab','Libro de salarios',`Libro de salarios autorizado por el MINTRAB (o planillas firmadas de recibido si son menos de diez trabajadores).`);
  A('lab','Informe del empleador',`Informe estadístico anual del empleador presentado ante el MINTRAB, correspondiente al ejercicio ${a}.`);
  A('lab','Prestaciones laborales',`Cálculo y pago de bono 14, aguinaldo, vacaciones e indemnizaciones del período ${a}.`,h('nomina'));
  A('trib','RTU actualizado',`Constancia de inscripción y actualización al Registro Tributario Unificado (RTU) vigente, donde consten la actividad, los establecimientos registrados y sus afiliaciones.`);
  A('trib','Situación del RTU (omisos)',`Reporte de situación del RTU (omisos e inconsistencias) emitido por la Agencia Virtual de la SAT.`);
  A('trib','Resolución de exención',`Resolución de la SAT que otorga la exención del Impuesto Sobre la Renta (ISR) e Impuesto al Valor Agregado (IVA) vigente en el año ${a}${c.exg?', con la separación contable entre las actividades exentas y las operaciones afectas':''}.`,c.ong);
  A('trib','Declaraciones de ISR e IVA',`Declaraciones juradas mensuales y anual de ISR e IVA presentadas ante la SAT correspondientes al ejercicio ${a}, con sus constancias de pago.`);
  A('trib','Constancias de retención',`Constancias de exención y de retención del IVA e ISR efectuadas o recibidas durante el año ${a}.`);
  A('trib','Autorización de libros y documentos',`Resoluciones de la SAT que autorizan los libros contables y los documentos tributarios electrónicos (FEL).`);
  A('trib','Libros de compras y ventas y consulta FEL',`Libros de compras y ventas${c.exg?' (separando lo exento de lo gravado)':''} y consulta de documentos FEL emitidos y recibidos en la Agencia Virtual de la SAT.`,h('fel')||h('ventas'));
  A('trib','Declaraciones aduaneras',`Declaraciones aduaneras (DUCA) y pólizas de importación del período, con los tipos de cambio aplicados.`,h('importaciones'));
  A('cont','Políticas contables y catálogo',`Reglamento o manual de políticas contables y catálogo de cuentas vigente.`);
  A('cont','Estados financieros del período',`Juego completo de estados financieros definitivos al ${c.cierre}, firmados por el contador registrado y el representante legal:`,true,[c.ong?'Estado de situación financiera (balance general).':'Estado de situación financiera (balance general).',c.ong?'Estado de ingresos y egresos.':'Estado de resultados.','Estado de flujo de efectivo.','Estado de cambios en el patrimonio.','Notas a los estados financieros con sus integraciones por cuenta.']);
  A('cont','Balanza de comprobación',`Balance de comprobación de saldos analítico al ${c.cierre}.`);
  A('cont','Estados financieros del año anterior',`Estados financieros del ejercicio anterior (auditados, si los hay), para los saldos iniciales y las cifras comparativas.`);
  A('cont','Libros contables autorizados',`Libros contables y auxiliares autorizados: diario, mayor, inventarios, balances, compras y ventas${c.fp?', y cajas fiscales presentadas ante la CGC':''}.`);
  A('cont','Estados de cuenta y conciliaciones bancarias',`Conciliaciones bancarias mensuales de todas las cuentas monetarias y de ahorro del período, con sus estados de cuenta bancarios.`);
  A('cont','Auxiliares de bancos y cheques',`Libros auxiliares de bancos, chequeras y copias de cheques (vouchers) emitidos durante el período.`);
  A('cont','Firmas autorizadas en bancos',`Listado de personas con firma autorizada en las cuentas bancarias y el acta donde se designaron, con notas de crédito y débito del ejercicio ${a}.`);
  A('cont','Activos fijos y depreciación',`Inventario físico y valuación detallada de los activos fijos al ${c.cierre}, con el cálculo de la depreciación.`,h('activos')||c.ong);
  A('cont','Tarjetas de responsabilidad de activos',`Tarjetas de responsabilidad por empleado, detallando los bienes de propiedad, planta y equipo a su cargo.`,c.fp||(c.ong&&h('activos')));
  A('cont','Inventarios, kárdex y conteo físico',`Integración detallada de los inventarios inicial y final, kárdex y actas del conteo físico al cierre.`,h('inventarios'));
  A('cont','Caja chica y arqueos',`Acuerdos de creación, reglamento y liquidaciones de caja chica con sus comprobantes y responsables.`,h('efectivo')||c.ong);
  A('cont','Préstamos y compromisos financieros',`Detalle de créditos bancarios o compromisos financieros con terceros, con sus contratos y tablas de amortización.`,h('prestamos')||c.ong);
  A('cont','Donaciones y subsidios',`Detalle de donaciones y subsidios recibidos durante el ejercicio ${a}, con sus documentos de soporte.`,h('donaciones'));
  A('cont','Presupuesto y su ejecución',`Presupuesto aprobado del ejercicio ${a} y su ejecución.`,c.fp||c.ong);
  A('cont','Integraciones de saldos',`Integraciones de saldos contables en Excel, con sus documentos de soporte:`,true,[`Proveedores${c.salud?' de medicamentos e insumos':''} (nombre o razón social, NIT, teléfono, correo y ejecutivo de ventas).`,'Cuentas por pagar.',...(h('cxc')||c.salud?['Cuentas por cobrar y clientes, con su antigüedad.']:[])]);
  A('ti','Políticas de seguridad de la información',`Políticas y procedimientos de seguridad de la información vigentes.`,c.ti);
  A('ti','Usuarios y perfiles de acceso',`Listado de usuarios y perfiles de acceso a los sistemas contables y operativos.`,c.ti);
  A('ti','Respaldos y continuidad',`Procedimientos de respaldo (backup) y plan de continuidad del negocio.`,c.ti);
  A('ti','Contratos con proveedores de sistemas',`Contratos y acuerdos de nivel de servicio con proveedores de sistemas y licencias.`,c.ti);
  return L}
const solNom=n=>g61N(n);
function solPedido(it){const k=solNom(it.n);return(S.docs||[]).find(d=>solNom(d.nombre)===k)}
function solReqItems(c){const L=solCat(c),out=[];
  const extra=(S.docs||[]).filter(d=>!L.some(it=>solNom(it.n)===solNom(d.nombre))&&d.estado!=='negado'&&String(d.nombre||'').trim()&&d.nombre!=='Nuevo documento');
  for(const [s,tit] of SOL_SEC){const its=L.filter(x=>x.s===s),ex=s==='otros'?extra:[];if(!its.length&&!ex.length)continue;
    out.push({t:'**'+tit+'**',lv:0});its.forEach(x=>{out.push({t:x.t,lv:1});(x.sub||[]).forEach(t=>out.push({t,lv:2}))});ex.forEach(d=>out.push({t:String(d.nombre).trim().replace(/\.?$/,'.'),lv:1}))}
  return out}
function g62CatBusca(nombre){const c=g61Ctx(),todo=Object.assign({},c,{ong:c.ong,fp:true,exg:c.exg,hon:true,ti:true,salud:c.salud,has:()=>true}),k=g61N(nombre);
  return solCat(c).find(x=>g61N(x.n)===k)||solCat(todo).find(x=>g61N(x.n)===k)||null}
function g62Reqs(){return S.reqs=S.reqs||[]}
function g62Pend(){return(S.docs||[]).filter(d=>!d.req&&d.estado!=='negado'&&String(d.nombre||'').trim()&&d.nombre!=='Nuevo documento')}
const g62Corr=(n,f)=>String(n).padStart(2,'0')+'-'+String(f||hoyISO()).slice(0,4);
function g62Reiter(n){return(S.docs||[]).filter(d=>d.req&&d.req<n&&d.estado==='solicitado')}
function g62ReqActual(){const R=g62Reqs(),sel=ui.reqSel;if(sel&&sel!=='new'){const r=R.find(x=>x.n===+sel);if(r)return{n:r.n,rec:r,nuevo:false}}
  const pend=g62Pend();if(sel!=='new'&&!pend.length&&R.length){const r=R[R.length-1];return{n:r.n,rec:r,nuevo:false}}
  return{n:R.length+1,nuevo:true,docs:pend}}
function g62ItemsDocs(docs){const out=[],porSec={};docs.forEach(d=>{const m=g62CatBusca(d.nombre),s=d.sec||(m&&m.s)||'otros';(porSec[s]=porSec[s]||[]).push({d,m})});
  for(const [s,tit] of SOL_SEC){const L=porSec[s];if(!L)continue;out.push({t:'**'+tit+'**',lv:0});
    L.forEach(({d,m})=>{out.push({t:m?m.t:String(d.nombre).trim().replace(/\.?$/,'.'),lv:1});(m&&m.sub||[]).forEach(t=>out.push({t,lv:2}))})}
  return out}
function g62Prop(c){const L=solCat(c).filter(it=>!solPedido(it)),out=[];for(const [s,tit] of SOL_SEC){const its=L.filter(x=>x.s===s);if(!its.length)continue;out.push({t:'**'+tit+'**',lv:0});its.forEach(x=>{out.push({t:x.t,lv:1});(x.sub||[]).forEach(t=>out.push({t,lv:2}))})}return out}
function g62ItemsReiter(n){const R=g62Reiter(n);if(!R.length)return[];const out=[];const porReq={};R.forEach(d=>{(porReq[d.req]=porReq[d.req]||[]).push(d)});
  Object.keys(porReq).sort((a,b)=>a-b).forEach(k=>{const r=g62Reqs().find(x=>x.n===+k);out.push({t:'**REITERACIÓN DE DOCUMENTOS PENDIENTES DEL REQUERIMIENTO No. '+(r?r.corr:k)+'.**',lv:0});porReq[k].forEach(d=>{const m=g62CatBusca(d.nombre);out.push({t:(m?m.t:String(d.nombre).trim().replace(/\.?$/,'.'))+(d.nota&&!/falta anotar/i.test(d.nota)?' ('+String(d.nota).replace(/\.$/,'')+'.)':''),lv:1})})});return out}
function g62ReqLista(c){const A=g62ReqActual();if(!A.nuevo)return A.rec.items||[];const base=A.docs.length?g62ItemsDocs(A.docs):(A.n>1?[]:g62Prop(c));return base.concat(g62ItemsReiter(A.n))}
const MWC={
 carta:[{re:/objetivos especificos del examen/,f:c=>[
   {t:`Evaluar la razonabilidad y la legitimidad de las transacciones registradas en los estados financieros al ${c.cierre} y la validez de su documentación de soporte.`},
   ...(c.norma==='nia800'||c.tipo==='fiscal'||c.exg?[{t:`Verificar la adecuada determinación de la base imponible del Impuesto Sobre la Renta (ISR) e Impuesto al Valor Agregado (IVA)${c.exg?', con especial énfasis en la segregación contable de las actividades exentas y las actividades gravadas':''}.`}]:[]),
   ...(c.hon?[{t:'Comprobar el cumplimiento de las obligaciones de retención del ISR a profesionales y servicios técnicos contratados por la entidad.'}]:[]),
   ...(c.fp?[{t:'Verificar la administración, custodia y ejecución de los fondos públicos asignados, constatando el uso exclusivo de la cuenta bancaria designada y la oportuna rendición de las cajas fiscales.'}]:[]),
   ...(c.has('inventarios')?[{t:`Verificar la existencia, propiedad y valuación de los inventarios al ${c.cierre}.`}]:[]),
   ...(c.has('nomina')?[{t:'Comprobar el cumplimiento de las obligaciones laborales y de seguridad social (IGSS, IRTRA, INTECAP y prestaciones).'}]:[]),
   ...(c.ti?[{t:'Evaluar los controles generales de tecnología de información que soportan la preparación de la información financiera.'}]:[]),
   {t:'Evaluar la estructura del control interno relevante para la preparación de los estados financieros, a fin de diseñar procedimientos de auditoría idóneos según las circunstancias.'}]},
  {re:/reconocen y entienden que son responsables/,f:c=>[
   {t:`La preparación y presentación razonable de los estados financieros de conformidad con ${g61Marco(c)}.`},
   {t:'El diseño, implementación y mantenimiento del control interno que consideren necesario para permitir la preparación de estados financieros libres de incorrección material, debida a fraude o error.'},
   ...(c.fp?[{t:'Asegurar el estricto cumplimiento de las normas de ejecución y rendición de cuentas de fondos públicos ante la Contraloría General de Cuentas y de las instituciones de quienes se reciben fondos.'}]:[]),
   {t:'Proporcionarnos:'},
   {t:`Acceso ilimitado a toda la información, libros contables${c.fp?', cajas fiscales':''}, contratos${c.has('fel')||c.has('ventas')?', facturación electrónica (FEL)':''} y documentación de soporte relevante.`,lv:1},
   {t:'Información adicional que podamos solicitar para los fines del examen.',lv:1},
   {t:'Acceso sin restricción a las personas dentro de la entidad de quienes determinemos necesario obtener evidencia de auditoría.',lv:1},
   {t:'Entrega de la carta de manifestaciones de la administración (carta de salvaguarda) al finalizar el examen.',lv:1}]}],
 salv:[{re:/en relacion a la carta compromiso/,f:c=>{const ent=c.ong?'la Asociación Civil {{ENTIDAD}}':'{{ENTIDAD}}',org=c.ong?'junta directiva y administración':'administración',ee=c.norma==='nia800'?'estados financieros de fines específicos':'estados financieros';return[
   {t:`Como ${org} de ${ent} somos los únicos responsables de la preparación, presentación y contenido de los estados financieros, de los resultados de las operaciones y flujos de efectivo de conformidad con ${g61Marco(c)}.`},
   {t:`Los ${ee} de {{ENTIDAD}} (que comprenden el estado de situación financiera al ${c.cierre}, el estado de ${c.ong?'ingresos y egresos':'resultados'}, el estado de flujo de efectivo y el estado de cambios en el patrimonio correspondientes al año terminado en esa fecha) presentan razonablemente, en todos los aspectos materiales, la situación de la entidad de conformidad con ${g61Marco(c)}.`},
   {t:`Desde la fecha de cierre de los ${ee} del ejercicio ${c.anio} hasta la fecha de la presente carta, no ha ocurrido ningún hecho posterior ni se ha puesto de manifiesto ningún aspecto que pudiere afectar significativamente los estados financieros al ${c.cierre}.`},
   {t:`Todos los compromisos, contingencias y responsabilidades de carácter financiero o legal conocidos a la fecha de cierre del ejercicio ${c.anio} se encuentran debidamente contabilizados, provistos o informados en los ${ee}.`},
   {t:`Asimismo, confirmamos que, al ${c.cierre}, ${ent}:`},
   {t:'Tiene registrado la totalidad de los activos y pasivos de su propiedad de conformidad con el marco de información financiera aplicable.',lv:1},
   {t:'No mantiene activos valorados a importes superiores a su costo histórico original o a su valor neto de realización recuperable.',lv:1},
   {t:'No posee elementos en el activo no corriente que se encuentren dados de baja, obsoletos o inactivos sin el respectivo registro contable.',lv:1},
   {t:'No administra fondos en efectivo o en cuentas bancarias provenientes de operaciones que no estén debidamente respaldadas y apegadas a la legislación de la República de Guatemala.',lv:1},
   {t:'No mantiene cuentas bancarias u operaciones financieras omitidas en la contabilidad oficial.',lv:1},
   ...(c.has('inventarios')?[{t:`Tiene registrados sus inventarios al costo o al valor neto de realización, el menor, y no existen existencias obsoletas, vencidas o dañadas sin la provisión correspondiente.`,lv:1}]:[]),
   ...(c.has('cxc')?[{t:'Ha registrado una estimación suficiente para las cuentas por cobrar de dudosa recuperación.',lv:1}]:[]),
   {t:'No existen operaciones con entidades del sistema financiero que supongan restricciones a la libre disposición de los saldos de efectivo.',lv:1},
   {t:'No posee obligaciones financieras u operativas distintas de las informadas y reveladas en el estado de situación financiera y sus notas.',lv:1},
   {t:'Se deja constancia expresa de que durante el período objeto de evaluación:'},
   {t:'No existen violaciones deliberadas a las leyes tributarias, mercantiles, laborales o de otra índole cuyos efectos deban ser considerados para su revelación en los estados financieros, salvo las observaciones comunicadas en el presente examen.',lv:1},
   {t:'No existen pasivos acumulados, excesos de ingresos o de egresos omitidos que requieran ajustes materiales.',lv:1},
   {t:'No existen litigios, demandas o reclamaciones pendientes de resolución que no hayan sido revelados conforme a las normas contables.',lv:1},
   ...(c.has('relacionadas')?[{t:'Las transacciones con partes relacionadas han sido debidamente registradas y reveladas en los estados financieros.',lv:1}]:[]),
   ...(c.fp?[{t:'Los fondos públicos recibidos fueron utilizados exclusivamente para los fines asignados y sus rendiciones de cuentas fueron presentadas oportunamente ante la Contraloría General de Cuentas.',lv:1}]:[]),
   {t:`Confirmamos que no se tiene conocimiento de fraudes, actos de corrupción o irregularidades significativas que hayan afectado el control interno de la entidad, ni en los cuales hubieren estado involucrados miembros de la ${c.ong?'junta directiva':'administración'} o el personal.`},
   {t:'Se ha puesto a total disposición de la firma de auditoría, sin restricción alguna, la totalidad de los libros de contabilidad, registros auxiliares, comprobantes, contratos'+(c.fp?', cajas fiscales':'')+' y documentación de soporte de las operaciones de la entidad.'},
   {t:`Reconocemos expresamente que la responsabilidad en la preparación, presentación razonable y contenido de los estados financieros corresponde exclusivamente a la ${org}, siendo responsabilidad de los auditores independientes expresar una opinión sobre ellos con base en su auditoría.`}]}}],
 req:[{re:/plazo perentorio|documentacion requerida|recopilar la documentacion/,f:c=>g62ReqLista(c)}],
 prop:[{re:/^objetivos especificos/,f:c=>[
   {t:'Validar la razonabilidad y consistencia de los saldos iniciales y finales del ejercicio auditado.'},
   {t:'Analizar la eficacia de los sistemas contables y operativos de control interno, evaluando su diseño e implementación.'},
   {t:c.norma==='nia800'?`Determinar la adherencia de las transacciones a las regulaciones tributarias${c.fp?' y gubernamentales':''} aplicables.`:'Determinar que las transacciones se registren de conformidad con el marco de información financiera aplicable.'},
   {t:'Verificar que la documentación de soporte cumpla con los requisitos legales correspondientes.'},
   ...(c.has('inventarios')?[{t:'Comprobar la existencia, valuación y control de los inventarios.'}]:[]),
   ...(c.fp?[{t:'Verificar la correcta ejecución y rendición de los fondos públicos recibidos.'}]:[]),
   {t:`Identificar de manera proactiva contingencias fiscales${c.fp?' o administrativas ante la SAT y la Contraloría General de Cuentas':' ante la SAT'}.`}]},
  {re:/estrategia se articula/,f:c=>[
   {t:'**Evaluar la estructura del control interno.** Identificar y valorar los riesgos en los procesos significativos de la entidad.'},
   {t:'**Ejecutar pruebas sustantivas y de cumplimiento.** Validar la procedencia de las transacciones y saldos con evidencia suficiente y adecuada.'},
   {t:'**Analizar la razonabilidad y la realidad económica.** Verificar la consistencia de las cifras con la operación de la entidad.'},
   ...(c.has('inventarios')?[{t:'**Fiscalizar la trazabilidad de inventarios.** Comprobar la correcta valuación, manejo y existencia de los inventarios.'}]:[]),
   {t:'**Auditar la ejecución de ingresos y egresos.** Revisar la totalidad de los flujos de ingresos y egresos del ejercicio.'},
   ...(c.fp?[{t:'**Fiscalizar las cajas fiscales y formas oficiales.** Revisar su habilitación, uso y rendición ante la Contraloría General de Cuentas.'},{t:'**Evaluar el cumplimiento presupuestario.** Comprobar que los egresos ejecutados correspondan al presupuesto aprobado.'}]:[]),
   {t:c.norma==='nia800'?`**Sustentar la opinión${c.fp?' en el marco mixto (NIA 800 e ISSAI)':' bajo la NIA 800'}.** Formular el dictamen bajo un marco de fines específicos.`:'**Sustentar la opinión bajo la NIA 700.** Formular el dictamen sobre estados financieros con fines generales.'}]}]
};
function g61Cat(id,b){return(MWC[id]||[]).find(c=>c.re.test(b.ancla))}
function g61Ed(id){S.mwEd=S.mwEd||{};return S.mwEd[id]=S.mwEd[id]||{L:{},P:{}}}
function g61Key(id,bk){return id==='req'?bk+'#'+g62ReqActual().n:bk}
function g61Prop(id,b){const c=g61Cat(id,b);if(!c)return null;const L=c.f(g61Ctx()),out=[];let primero=true;
  for(const it of L){const lv=it.lv||0;if(lv===0&&!primero&&b.pr.blank&&id==='req')out.push({t:'',k:'blank'});out.push({t:it.t,k:g61KLv(b,lv)});primero=false}return out}
function g61Items(id,b){const E=g61Ed(id),K=g61Key(id,b.k);if(E.L[K])return{its:E.L[K],est:'ed'};const p=g61Prop(id,b);return p?{its:p,est:'prop'}:{its:b.orig,est:'orig'}}
function g61Aplicar(id,xml,numXml){const D=g61Parse(xml),E=g61Ed(id),nuevos=[];let maxN=0;(numXml||'').replace(/<w:num w:numId="(\d+)"/g,(m,n)=>{maxN=Math.max(maxN,+n)});
  const abs=n=>{const m=new RegExp('<w:num w:numId="'+n+'"[^>]*>[\\s\\S]*?<w:abstractNumId w:val="(\\d+)"').exec(numXml||'');return m?m[1]:null};
  const out=D.segs.map(s=>s.x),borra=new Set();
  for(const b of D.B){const {its,est}=g61Items(id,b);if(est==='orig')continue;
    const usados={};let prevK='',xs=[];
    for(const it of its){const p=b.pr[it.k]||b.pr[g61KLv(b,0)];if(it.k==='blank'){xs.push(p.x.replace(/^<w:p\b[^>]*>/,'<w:p>'));prevK=it.k;continue}
      let numId=null;if(p.num&&p.num!==b.main&&it.k!==prevK){usados[it.k]=(usados[it.k]||0)+1;if(usados[it.k]>1&&numXml){const a=abs(p.num);if(a){numId=String(++maxN);nuevos.push(`<w:num w:numId="${numId}"><w:abstractNumId w:val="${a}"/><w:lvlOverride w:ilvl="${p.ilvl}"><w:startOverride w:val="1"/></w:lvlOverride></w:num>`);usados['@'+it.k]=numId}}else usados['@'+it.k]=null}
      else if(p.num&&p.num!==b.main)numId=usados['@'+it.k]||null;
      xs.push(g61Par(p.x,it.t,numId));prevK=it.k}
    b.idx.forEach((i,n)=>{if(n)borra.add(i)});out[b.idx[0]]=xs.join('')}
  for(const [i,t] of Object.entries(E.P||{})){const s=D.segs[+i];if(s&&s.tp==='p'&&!borra.has(+i)&&!D.B.some(b=>b.idx.includes(+i)))out[+i]=g61Par(s.x,t)}
  const doc=D.pre+out.filter((x,i)=>!borra.has(i)).join('')+D.post;
  return{doc,num:nuevos.length&&numXml?numXml.replace('</w:numbering>',nuevos.join('')+'</w:numbering>'):numXml}}
  const DOCS4 = [['prop', '1', 'Propuesta', '1 Propuesta'], ['cont', '2', 'Contrato de servicios profesionales', '2 Contrato'], ['carta', '3', 'Carta compromiso', '3 Carta Compromiso'], ['salv', '4', 'Carta de salvaguarda', '4 Carta Salvaguarda']];
  const EST_DOC = [['solicitado', 'Solicitado'], ['parcial', 'Parcial'], ['recibido', 'Recibido'], ['verificado', 'Verificado'], ['negado', 'Negado']];
  const MES3 = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sept', 'Oct', 'Nov', 'Dic'];
  const Z = { a: null, base: undefined, fil: 'todos', q: '', cache: new Map(), avisosT: 0 };
  const esc = s => A.esc(s);
  const E = () => window.MonterrosoAudEnc;
  const pedir = (op, x) => window.MonterrosoAuditos.pedir(op, x);
  const hoy = () => iso(new Date());
  const masDias = (f, n) => { const [y, m, d] = String(f).split('-').map(Number); return iso(new Date(y, m - 1, d + n)); };
  const diasDesde = f => f ? Math.round((new Date(hoy() + 'T00:00:00') - new Date(String(f).slice(0, 10) + 'T00:00:00')) / 864e5) : null;
  const fCorta = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(f || ''); return m ? `${+m[3]} ${MES3[+m[2] - 1].toLowerCase()} ${m[1]}` : ''; };
  const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const OJO = ico('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>');
  const LAPIZ = ico('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>');

  function ponerCtx(a, st) {
    S = st; S.docs = S.docs || []; S.reqs = S.reqs || []; S.mw = S.mw || {}; S.mwEd = {}; S.legal = S.legal || {};
    S.encargo = { entidad: a.entidad, tipo: a.tipo || 'financiera', norma: a.norma || 'nia700', marco: a.marco || 'NIIF para las PYMES', fin: String(a.anio || '') + '-12-31', perfil: { sector: a.sector || '', rasgos: a.rasgos || [] } };
  }
  function g61Ctx() {
    const e = S.encargo || {}, p = e.perfil || {}, R = new Set(p.rasgos || []), sec = p.sector || '';
    const ong = ['ong', 'iglesia'].includes(sec) || R.has('donaciones') || /asociaci|fundaci|patronato/i.test(e.entidad || '');
    return { tipo: e.tipo || 'financiera', norma: g61Norma(), sec, R, ong, fp: R.has('fondospub'), exg: R.has('exentagrav'), hon: R.has('honorarios'), ti: e.tipo === 'ti' || R.has('ti'), salud: sec === 'salud' || sec === 'farmacia', anio: String(e.fin || '').slice(0, 4) || '{{anio}}', cierre: e.fin ? fdl(e.fin) : '31 de diciembre de {{anio}}', has: k => R.has(k) };
  }
  function vals(id, rec) {
    const v = mwVals0_(S.mw || {}), c = g61Ctx(), d = mwFecha(S.mw.fechaSalv);
    v.fechaSalvN = d ? d.d + ' de ' + MW_MES[d.m - 1] + ' de ' + d.y : MW_BLANCO;
    v.MARCO_TIT = c.norma === 'nia800' ? 'PREPARADOS DE CONFORMIDAD CON UN MARCO DE INFORMACIÓN CON FINES ESPECÍFICOS' : 'PREPARADOS DE CONFORMIDAD CON ' + String((S.encargo || {}).marco || 'NIIF para las PYMES').toLocaleUpperCase('es').replace(/^NIIF/, 'LAS NIIF');
    if (rec) { const f = mwFecha(rec.fecha); v.corrReq = rec.corr; v.REQ_TIPO = rec.n === 1 ? 'Solicitud inicial' : 'Solicitud complementaria No. ' + rec.n; v.fechaReqN = f ? f.d + ' de ' + MW_MES[f.m - 1] + ' de ' + f.y : MW_BLANCO; }
    return v;
  }
  const corto = a => { const c = A.cliDe(a.cliente_id), s = (c && (c.nombre_simplificado || A.nombreCli(c))) || a.entidad || ''; const n = String(s).replace(/,?\s*(sociedad an[oó]nima|s\.\s*a\.?|limitada|ltda\.?)$/i, '').trim().split(/\s+/).filter(w => w.length > 2 && !/^(de|del|la|las|los|y)$/i.test(w)); const b = (n[0] || 'Cliente').replace(/[^\wÁÉÍÓÚÑáéíóúñ]/g, ''); return b.charAt(0).toUpperCase() + b.slice(1) + (/(s\.\s*a\.?|sociedad an[oó]nima)\s*$/i.test(s) ? 'SA' : ''); };
  const mesHoy = () => { const f = new Date(); return MES3[f.getMonth()] + String(f.getFullYear()).slice(-2); };
  const nombreDoc = (a, k, rec) => { if (k === 'req') return `5 Requer${rec.n}-${String(rec.fecha).slice(0, 4)} ${corto(a)} ${mesHoy()}`; const d = DOCS4.find(x => x[0] === k); return `${d[3]} ${corto(a)} Audit${String(a.anio).slice(-2)} ${mesHoy()}`; };

  async function word(a, id, rec) {
    await A.cargarScript('/app/lib/jszip/jszip.min.js');
    const buf = await fetch('/app/auditos-datos/modelos/' + id + '.docx').then(r => { if (!r.ok) throw new Error('No encontré el modelo'); return r.arrayBuffer(); });
    const src = await window.JSZip.loadAsync(buf), zip = new window.JSZip();
    const prev = ui.reqSel; if (id === 'req' && rec) ui.reqSel = rec.n;
    try {
      const v = vals(id, rec), dx = await src.file('word/document.xml').async('string'), nf = src.file('word/numbering.xml'), nx = nf ? await nf.async('string') : '', R = g61Aplicar(id, dx, nx), blancos = new Set();
      for (const n of Object.keys(src.files)) { const f = src.files[n]; if (f.dir) continue;
        if (/^word\/(document|header\d*|footer\d*)\.xml$/.test(n)) { let x = n === 'word/document.xml' ? R.doc : await f.async('string'); x = x.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in v)) return m; if (v[k] === MW_BLANCO) blancos.add(k); return mwEsc(v[k]); }); zip.file(n, x); }
        else if (n === 'word/numbering.xml') zip.file(n, R.num); else zip.file(n, await f.async('uint8array')); }
      const blob = await zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', compression: 'DEFLATE' });
      return { blob, nombre: nombreDoc(a, id, rec) + '.docx', pend: blancos.size };
    } finally { ui.reqSel = prev; }
  }
  async function bajarWord(a, id, rec) {
    try { const w = await word(a, id, rec); A.bajarArchivo(w.blob, w.nombre); A.aviso('Word en Descargas: ' + w.nombre + (w.pend ? ` · ${w.pend} ${w.pend === 1 ? 'campo quedó' : 'campos quedaron'} en blanco (__________): llénalos en «Datos para los documentos» o en Word.` : ''), 9000); return w; }
    catch (x) { A.aviso('No se pudo armar el Word: ' + (x.message || x), 8000); return null; }
  }

  async function cargar(a) {
    const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || [];
    const fila = l[0] || null, st = (fila && fila.S) || { encargo: {}, ruta: {} };
    Z.a = a; Z.base = fila ? fila.actualizado_en : undefined; Z.fila = fila;
    ponerCtx(a, st); prellenar(a);
    Z.cache.set(a.id, { S: st, t: Date.now() });
    return st;
  }
  function prellenar(a) {
    const m = S.mw, c = A.cliDe(a.cliente_id) || {};
    if (!m.ENTIDAD) m.ENTIDAD = a.entidad || '';
    if (!m.NIT && (a.nit || c.nit)) m.NIT = a.nit || c.nit;
    if (!m.domicilio && (c.direccion || c.municipio)) m.domicilio = [c.direccion, c.municipio, c.departamento].filter(Boolean).join(', ');
    if (!m.lugar && (c.municipio || c.departamento)) m.lugar = [c.municipio, c.departamento].filter(Boolean).join(', ');
    if (!m.CARGO && c.rol_interno) m.CARGO = c.rol_interno;
    if (!m.CUI && c.representante_dpi) m.CUI = c.representante_dpi;
    if (!m.anio) m.anio = String(a.anio || '');
    if (!m.hon && a.honorarios) m.hon = String(a.honorarios);
    if (!m.ciudad) m.ciudad = 'Retalhuleu';
    if (!m.prefijo) m.prefijo = 'AEEFFa';
    if (!m.contPct1) m.contPct1 = '50';
    if (!m.propPct1) m.propPct1 = '70';
  }
  async function guardar() {
    const a = Z.a;
    try { const r = await pedir('guardar', Object.assign({ tabla: 'aud_estado', fila: { cliente_id: a.cliente_id, auditoria_id: a.id, S } }, Z.base !== undefined ? { base: Z.base } : {})); Z.base = r.data.actualizado_en; Z.cache.set(a.id, { S, t: Date.now() }); if (E() && E()._Z.estado && E()._Z.estado.auditoria_id === a.id) E()._Z.estado = null; return true; }
    catch (x) { A.aviso(x.codigo === 409 ? 'Otra persona cambió esta auditoría mientras la tenías abierta: vuelve a abrir la carpeta legal para ver lo suyo; lo tuyo no se guardó.' : 'No se pudo guardar: ' + x.message, 10000); return false; }
  }

  async function verDoc(doc) {
    if (!doc) return;
    if (A.DEMO && !doc.ruta) { A.aviso('En la demo el documento no se guarda en carpetas.'); return; }
    const f = A.abrirHoja(doc.nombre, `<div class="erp-hoja-cuerpo aud-ver">${A.htmlBarra('Abriendo ' + doc.nombre)}</div>`, '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-al-bajar title="Baja este documento a Descargas">Bajar</button>');
    f.querySelector('.erp-hoja').classList.add('erp-dc-hoja-ver');
    const caja = f.querySelector('.aud-ver');
    try {
      const r = await fetch('/api/archivo?ruta=' + encodeURIComponent(doc.ruta) + (doc.fid ? '&fid=' + doc.fid : '')); if (!r.ok) throw new Error('No se encontró en la carpeta de la auditoría. ¿Se movió?');
      const blob = await r.blob(), url = URL.createObjectURL(blob); setTimeout(() => URL.revokeObjectURL(url), 600000);
      const e = String(doc.nombre).split('.').pop().toLowerCase();
      caja.innerHTML = /^(jpe?g|png|webp|gif)$/.test(e) ? `<img class="aud-ver-img" src="${url}" alt="${esc(doc.nombre)}">` : e === 'pdf' ? `<iframe class="aud-ver-pdf" src="${url}" title="${esc(doc.nombre)}"></iframe>` : '<p class="m-texto-suave">Este tipo de archivo no se ve aquí: tócalo en «Bajar».</p>';
      f.querySelector('[data-al-bajar]').addEventListener('click', () => { const l = document.createElement('a'); l.href = url; l.download = doc.nombre; document.body.appendChild(l); l.click(); l.remove(); });
    } catch (x) { caja.innerHTML = `<p class="erp-rtu-avisos">${esc(x.message)}</p>`; }
  }
  function pedirArchivo(alEscoger) { const i = document.createElement('input'); i.type = 'file'; i.accept = '.pdf,.jpg,.jpeg,.png,.webp,.docx,.doc,.xlsx,.xls'; i.addEventListener('change', () => { if (i.files[0]) alEscoger(i.files[0]); }); i.click(); }
  const P0 = '00 Pre-encargo y gestion comercial';
  const DIR_DOC = { prop: P0 + '/00.4 Propuesta tecnica y economica', cont: P0 + '/00.5 Carta de encargo y contrato', carta: P0 + '/00.5 Carta de encargo y contrato', salv: P0 + '/00.5 Carta de encargo y contrato', pbc: '02 Planificacion/02.6 Cronograma horas y requerimientos' };
  const PERM_DE = [[/escritura|estatuto|patente|poder|constituci/i, '01.1 Legales y constitutivos'], [/nombramiento|integrantes|accionista|cuentadante|transmisi/i, '01.2 Accionistas y nombramientos'], [/\brtu\b|licencia|registro sanitario|exenci/i, '01.3 Fiscales y regulatorios'], [/actas|acuerdos y resoluciones/i, '01.4 Gobierno corporativo'], [/contratos? significativ|contratos con proveedores|convenios|arrendamiento|pr[eé]stamo/i, '01.5 Contratos a largo plazo'], [/manual|organigrama|pol[ií]ticas/i, '01.6 Manuales politicas y organigrama'], [/informes? de (la )?auditor/i, '01.7 Informes de auditorias anteriores']];
  const destino = (a, k, nom) => {
    if (!a.carpeta || a.carpeta.v !== 2) return { car: a.carpeta, sub: 'Originales', txt: 'Originales' };
    const p = k === 'pbc' && a.permanente && (PERM_DE.find(([re]) => re.test(nom)) || [])[1];
    if (p) return { car: a.permanente, sub: p, txt: 'Archivo permanente › ' + p };
    return { car: a.carpeta, sub: DIR_DOC[k], txt: DIR_DOC[k].split('/').pop() };
  };
  async function subir(file, base, k, nomDoc) {
    const a = Z.a; if (!a.carpeta) { A.aviso('Esta auditoría no tiene carpeta: créala en el Panel de trabajo.'); return null; }
    const ext = (String(file.name).split('.').pop() || 'pdf').toLowerCase(), nombre = base.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim() + '.' + ext, dd = destino(a, k, nomDoc || base);
    try { const r = await A.subirAud(dd.car, dd.sub, nombre, file); if (r) r.donde = dd.txt; return r; } catch (x) { A.aviso('No se pudo subir: ' + (x.message || x), 9000); return null; }
  }

  const chipEst = l => { const e = l && l.estado; return e === 'firmado' ? `<span class="aud-chip ok">Firmado${l.fecha_firma ? ' · ' + esc(fCorta(l.fecha_firma)) : ''}</span>` : e === 'enviado' ? `<span class="aud-chip medio">Enviado${l.fecha_env ? ' · ' + esc(fCorta(l.fecha_env)) : ''}</span>` : '<span class="aud-chip">Por hacer</span>'; };
  const vencido = d => ['solicitado', 'parcial'].includes(d.estado) && d.limite && d.limite < hoy();
  function resumen(st) {
    const L = (st && st.legal) || {}, docs = (st && st.docs) || [];
    const firm = DOCS4.filter(([k]) => (L[k] || {}).estado === 'firmado').length, pend = docs.filter(d => ['solicitado', 'parcial'].includes(d.estado)).length, venc = docs.filter(vencido).length;
    return { firm, pend, venc, reqs: ((st && st.reqs) || []).length, cont: L.cont || {} };
  }

  const MWL = { ENTIDAD: ['Nombre de la entidad (razón social)'], NIT: ['NIT'], domicilio: ['Dirección o domicilio fiscal'], lugar: ['Municipio y departamento del cliente'], ciudad: ['Ciudad desde donde se firma'], repTit: ['Título del representante', '', 'Ing. / Lic. / Licda.'], REP: ['Representante legal (nombre completo)'], CARGO: ['Cargo (corto)'], CARGOL: ['Cargo (texto del contrato)'], CUI: ['CUI o DPI (13 dígitos)'], estadoCivil: ['Estado civil'], profesion: ['Profesión u oficio'], anio: ['Ejercicio auditado (año)'], prefijo: ['Prefijo de la referencia'], corr: ['Correlativo del contrato', '', '09-2026'], lugarContrato: ['Lugar de firma del contrato (frase)', '', 'el Municipio de …, departamento de …'], contador: ['Contador del cliente'], fechaProp: ['Fecha de la propuesta', 'date'], fechaContrato: ['Fecha del contrato', 'date'], fechaCarta: ['Fecha de la carta compromiso', 'date'], fechaSalv: ['Fecha de la carta de salvaguarda', 'date'], inicio: ['Inicio del trabajo de campo', 'date'], entrega: ['Entrega del informe final', 'date'], hon: ['Honorarios totales (Q, IVA incluido)', 'number'], contPct1: ['Primer pago del contrato (%)', 'number'], propPct1: ['Anticipo de la propuesta (%)', 'number'] };
  const MWD = { Entidad: ['ENTIDAD'], NITL: ['NIT'], Rep: ['REP'], cargo: ['CARGO'], CARGOL: ['CARGOL', 'CARGO'], CUIL: ['CUI'], anioL: ['anio'], ref: ['prefijo', 'corr'], refProp: ['prefijo', 'corr'], fechaPropN: ['fechaProp'], fechaCartaN: ['fechaCarta'], fechaContratoN: ['fechaContrato'], fechaContratoA: ['fechaContrato'], fechaContratoL: ['fechaContrato'], fechaSalvN: ['fechaSalv'], inicioL: ['inicio'], entregaL: ['entrega'], honL: ['hon'], honLp: ['hon'], honN: ['hon'], p1L: ['hon', 'contPct1'], p2L: ['hon', 'contPct1'], propPct1: ['hon', 'propPct1'], propPct2: ['hon', 'propPct1'], propM1: ['hon', 'propPct1'], propM2: ['hon', 'propPct1'] };
  const fuentesDe = k => MWD[k] || (MWL[k] ? [k] : []);
  const MK1 = '⟦', MK2 = '⟧';
  const twPx = t => (Number(t) || 0) / 15;
  const ROM = n => { const r = [[1000, 'm'], [900, 'cm'], [500, 'd'], [400, 'cd'], [100, 'c'], [90, 'xc'], [50, 'l'], [40, 'xl'], [10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']]; let s = ''; for (const [v, l] of r) while (n >= v) { s += l; n -= v; } return s; };
  const LET = n => { let s = ''; while (n > 0) { n--; s = String.fromCharCode(97 + (n % 26)) + s; n = Math.floor(n / 26); } return s; };
  function hijos(el, nom) { return el ? [...el.children].filter(c => c.localName === nom) : []; }
  function hijo(el, nom) { return el ? [...el.children].find(c => c.localName === nom) || null : null; }
  function atr(el, nom) { if (!el) return null; for (const at of el.attributes) if (at.localName === nom) return at.value; return null; }
  const prendido = el => !!el && !/^(0|false|off|none)$/i.test(atr(el, 'val') || 'on');
  async function previaArmar(id, rec) {
    await A.cargarScript('/app/lib/jszip/jszip.min.js');
    Z.mod = Z.mod || new Map();
    if (!Z.mod.has(id)) { const r = await fetch('/app/auditos-datos/modelos/' + id + '.docx'); if (!r.ok) throw new Error('No encontré el modelo'); Z.mod.set(id, await r.arrayBuffer()); }
    const src = await window.JSZip.loadAsync(Z.mod.get(id)), txt = async n => { const f = src.file(n); return f ? f.async('string') : ''; };
    const prev = ui.reqSel; if (id === 'req' && rec) ui.reqSel = rec.n;
    let R; try { R = g61Aplicar(id, await txt('word/document.xml'), await txt('word/numbering.xml')); } finally { ui.reqSel = prev; }
    const P = new DOMParser(), xml = s => P.parseFromString(s, 'application/xml'), marca = s => s.replace(/\{\{(\w+)\}\}/g, (m, k) => MK1 + k + MK2);
    const urls = [], media = new Map();
    const relsDe = async parte => { const m = new Map(), s = await txt(parte.replace(/^word\//, 'word/_rels/') + '.rels'); if (s) for (const r of xml(s).documentElement.children) m.set(atr(r, 'Id'), 'word/' + String(atr(r, 'Target') || '').replace(/^\.\.\//, '').replace(/^\/?word\//, '')); return m; };
    const imgDe = async ruta => { if (media.has(ruta)) return media.get(ruta); let u = ''; const f = src.file(ruta); if (f && /\.(png|jpe?g|gif|bmp|webp)$/i.test(ruta)) { const ext = ruta.split('.').pop().toLowerCase(); u = URL.createObjectURL(new Blob([await f.async('uint8array')], { type: 'image/' + (ext === 'jpg' ? 'jpeg' : ext) })); urls.push(u); } media.set(ruta, u); return u; };
    const est = xml(await txt('word/styles.xml')), ESTILOS = new Map();
    for (const s of hijos(est.documentElement, 'style')) ESTILOS.set(atr(s, 'styleId'), s);
    const cadena = (sid, tag) => { const out = []; let n = 0; while (sid && ESTILOS.has(sid) && n++ < 12) { const s = ESTILOS.get(sid), e = hijo(s, tag); if (e) out.push(e); sid = atr(hijo(s, 'basedOn'), 'val'); } return out; };
    const dd = hijo(est.documentElement, 'docDefaults'), defP = hijo(hijo(dd, 'pPrDefault'), 'pPr'), defR = hijo(hijo(dd, 'rPrDefault'), 'rPr');
    const defPS = (() => { const d = [...ESTILOS.values()].find(s => atr(s, 'type') === 'paragraph' && atr(s, 'default') === '1'); return d ? atr(d, 'styleId') : null; })();
    const NUM = new Map(), ABS = new Map();
    if (R.num) { const nd = xml(R.num).documentElement; for (const a of hijos(nd, 'abstractNum')) ABS.set(atr(a, 'abstractNumId'), a); for (const n of hijos(nd, 'num')) NUM.set(atr(n, 'numId'), { abs: atr(hijo(n, 'abstractNumId'), 'val'), ov: n }); }
    const CONT = new Map();
    const nivel = (numId, il) => { const n = NUM.get(numId); if (!n) return null; const ov = hijos(n.ov, 'lvlOverride').find(o => atr(o, 'ilvl') === String(il)), lo = ov && hijo(ov, 'lvl'); return lo || hijos(ABS.get(n.abs), 'lvl').find(l => atr(l, 'ilvl') === String(il)) || null; };
    const etiqueta = (numId, il) => {
      const L = nivel(numId, il); if (!L) return null;
      const c = CONT.get(numId) || []; for (let i = 0; i <= il; i++) if (c[i] == null) { const Li = nivel(numId, i); c[i] = (Number(atr(hijo(Li, 'start'), 'val')) || 1) - 1; }
      c[il]++; c.length = il + 1; CONT.set(numId, c);
      const fmt = atr(hijo(L, 'numFmt'), 'val') || 'decimal', t = atr(hijo(L, 'lvlText'), 'val') || '';
      if (fmt === 'bullet' || fmt === 'none') return { t: fmt === 'none' ? '' : (/^[\w\s.,;:()-]$/.test(t) && t.trim() ? t : '•'), L };
      const f1 = (n, f) => f === 'lowerLetter' ? LET(n) : f === 'upperLetter' ? LET(n).toUpperCase() : f === 'lowerRoman' ? ROM(n) : f === 'upperRoman' ? ROM(n).toUpperCase() : String(n);
      return { t: t.replace(/%(\d)/g, (m, d) => { const i = +d - 1, Li = nivel(numId, i); return f1(c[i] || 1, atr(hijo(Li, 'numFmt'), 'val') || 'decimal'); }), L };
    };
    const ENC = new Map();
    const prop = (lista, nom) => { for (const e of lista) { const x = e && hijo(e, nom); if (x) return x; } return null; };
    async function bloques(el, rels) { let h = ''; for (const c of el.children) h += await bloque(c, rels); return h; }
    async function bloque(c, rels) {
      const n = c.localName;
      if (n === 'p') return parrafo(c, rels);
      if (n === 'tbl') return tabla(c, rels);
      if (n === 'sdt') return bloques(hijo(c, 'sdtContent') || c, rels);
      if (n === 'AlternateContent') { const ch = hijo(c, 'Choice') || hijo(c, 'Fallback'); return ch ? bloques(ch, rels) : ''; }
      if (n === 'customXml' || n === 'ins') return bloques(c, rels);
      return '';
    }
    async function tabla(t, rels) {
      let h = '<table class="aud-alp-tbl">';
      for (const tr of hijos(t, 'tr')) { h += '<tr>'; for (const tc of hijos(tr, 'tc')) { const tp = hijo(tc, 'tcPr'), sp = Number(atr(hijo(tp, 'gridSpan'), 'val')) || 1, w = hijo(tp, 'tcW'), ww = w && atr(w, 'type') === 'dxa' ? ` style="width:${twPx(atr(w, 'w')).toFixed(0)}px"` : ''; if (atr(hijo(tp, 'vMerge'), 'val') === null && hijo(tp, 'vMerge')) continue; h += `<td${sp > 1 ? ` colspan="${sp}"` : ''}${ww}>${await bloques(tc, rels)}</td>`; } h += '</tr>'; }
      return h + '</table>';
    }
    async function parrafo(p, rels) {
      const pp = hijo(p, 'pPr'), sid = atr(hijo(pp, 'pStyle'), 'val') || defPS, sP = cadena(sid, 'pPr'), sR = cadena(sid, 'rPr');
      const np = prop([pp].concat(sP), 'numPr'); let lab = null, nL = null;
      if (np) { const nid = atr(hijo(np, 'numId'), 'val'), il = Number(atr(hijo(np, 'ilvl'), 'val')) || 0; if (nid && nid !== '0') { const e = etiqueta(nid, il); if (e) { lab = e.t; nL = hijo(e.L, 'pPr'); } } }
      const L = [pp].concat(nL ? [nL] : [], sP, [defP]), st = [];
      const jc = atr(prop(L, 'jc'), 'val'); if (jc) st.push('text-align:' + ({ both: 'justify', distribute: 'justify', end: 'right', start: 'left' }[jc] || jc));
      const ind = prop(L, 'ind'), iz = twPx(atr(ind, 'left') || atr(ind, 'start')), de = twPx(atr(ind, 'right') || atr(ind, 'end')), fl = twPx(atr(ind, 'firstLine')), hg = twPx(atr(ind, 'hanging'));
      if (iz) st.push(`padding-left:${iz.toFixed(1)}px`); if (de) st.push(`padding-right:${de.toFixed(1)}px`); if (fl || hg) st.push(`text-indent:${(fl - hg).toFixed(1)}px`);
      const sp = prop(L, 'spacing'), an = atr(sp, 'before'), dsp = atr(sp, 'after'), li = atr(sp, 'line'), lr = atr(sp, 'lineRule');
      st.push(`margin:${twPx(an).toFixed(1)}px 0 ${twPx(dsp == null ? 0 : dsp).toFixed(1)}px`);
      if (li) st.push(lr === 'exact' || lr === 'atLeast' ? `line-height:${twPx(li).toFixed(1)}px` : `line-height:${(Number(li) / 240).toFixed(3)}`);
      const base = [hijo(pp, 'rPr')].concat(sR, [defR]);
      let inner = await corridas(p, rels, sR);
      if (lab != null) inner = `<span class="aud-alp-num" style="min-width:${Math.max(hg, 18).toFixed(0)}px">${estiloTxt(esc(lab), base)}</span>` + inner;
      if (!inner.replace(/<[^>]+>/g, '').trim() && !/<img|aud-alp-caja/.test(inner)) inner += '&nbsp;';
      return `<div class="aud-alp-p" style="${st.join(';')}">${inner}</div>`;
    }
    function estiloTxt(h, L) {
      const st = []; const sz = atr(prop(L, 'sz'), 'val'); if (sz) st.push(`font-size:${(Number(sz) / 2)}pt`);
      const fu = prop(L, 'rFonts'), fa = fu && (atr(fu, 'ascii') || atr(fu, 'hAnsi')); if (fa) st.push(`font-family:'${fa.replace(/'/g, '')}',${/fixed|mono|courier|consol/i.test(fa) ? "'Courier New',monospace" : 'Calibri,Arial,sans-serif'}`);
      const co = atr(prop(L, 'color'), 'val'); if (co && co !== 'auto') st.push('color:#' + co);
      if (prendido(prop(L, 'b'))) st.push('font-weight:700'); if (prendido(prop(L, 'i'))) st.push('font-style:italic');
      const u = prop(L, 'u'); if (u && !/^none$/i.test(atr(u, 'val') || '')) st.push('text-decoration:underline');
      if (prendido(prop(L, 'caps'))) st.push('text-transform:uppercase'); if (prendido(prop(L, 'smallCaps'))) st.push('font-variant:small-caps');
      const va = atr(prop(L, 'vertAlign'), 'val'); if (va === 'superscript') st.push('vertical-align:super;font-size:smaller'); if (va === 'subscript') st.push('vertical-align:sub;font-size:smaller');
      const hl = atr(prop(L, 'highlight'), 'val'); if (hl && hl !== 'none') st.push('background:' + hl);
      return st.length ? `<span style="${st.join(';')}">${h}</span>` : h;
    }
    const textoMarcado = s => esc(s).replace(new RegExp(MK1 + '(\\w+)' + MK2, 'g'), (m, k) => `<span class="aud-alp-f" data-alp-k="${k}" role="button" tabindex="0" title="Cambiar este dato a la derecha"></span>`);
    async function corridas(el, rels, sR) {
      let h = '';
      for (const c of el.children) {
        const n = c.localName;
        if (n === 'r') {
          const rp = hijo(c, 'rPr'), rs = cadena(atr(hijo(rp, 'rStyle'), 'val'), 'rPr'), L = [rp].concat(rs, sR || [], [defR]); let x = '';
          if (prendido(hijo(rp, 'vanish'))) continue;
          for (const k of c.children) {
            const kn = k.localName;
            if (kn === 't') x += textoMarcado(k.textContent);
            else if (kn === 'tab') x += '<span class="aud-alp-tab"></span>';
            else if (kn === 'br') x += atr(k, 'type') === 'page' ? '<span class="aud-alp-pb" aria-hidden="true"></span>' : '<br>';
            else if (kn === 'cr') x += '<br>';
            else if (kn === 'noBreakHyphen') x += '-';
            else if (kn === 'drawing' || kn === 'pict' || kn === 'object') x += await dibujo(k, rels);
            else if (kn === 'AlternateContent') { const ch = hijo(k, 'Choice') || hijo(k, 'Fallback'); if (ch) for (const z of ch.children) x += await dibujo(z, rels); }
          }
          if (x) h += estiloTxt(x, L);
        } else if (['hyperlink', 'ins', 'smartTag', 'customXml', 'fldSimple', 'sdtContent'].includes(n)) h += await corridas(c, rels, sR);
        else if (n === 'sdt') h += await corridas(hijo(c, 'sdtContent') || c, rels, sR);
        else if (n === 'AlternateContent') { const ch = hijo(c, 'Choice') || hijo(c, 'Fallback'); if (ch) h += await corridas(ch, rels, sR); }
      }
      return h;
    }
    const FONDOS = [];
    const emu = x => Math.round((Number(x) || 0) / 9525);
    async function dibujo(d, rels) {
      const todos = [...d.getElementsByTagName('*')], tx = todos.filter(e => e.localName === 'txbxContent');
      const ancla = d.localName === 'anchor' ? d : todos.find(e => e.localName === 'anchor'), ah = ancla && todos.find(e => e.localName === 'positionH'), al = ah && (hijo(ah, 'align') || {}).textContent;
      const detras = !!ancla && atr(ancla, 'behindDoc') === '1';
      const gx = todos.find(e => e.localName === 'grpSpPr'), gxf = gx && hijo(gx, 'xfrm'), ge = gxf && hijo(gxf, 'ext'), gc = gxf && hijo(gxf, 'chExt'), k = ge && gc && Number(atr(gc, 'cx')) ? Number(atr(ge, 'cx')) / Number(atr(gc, 'cx')) : 1;
      const ext0 = todos.find(e => e.localName === 'extent');
      let h = '', ancho = 0;
      for (const b of todos.filter(e => e.localName === 'blip' || e.localName === 'imagedata')) {
        const rid = atr(b, 'embed') || atr(b, 'id'), ruta = rels.get(rid); if (!ruta) continue; const u = await imgDe(ruta); if (!u) continue;
        let pic = b.parentElement; while (pic && pic !== d && pic.localName !== 'pic') pic = pic.parentElement;
        const sp = pic && pic.localName === 'pic' ? [...pic.getElementsByTagName('*')].find(e => e.localName === 'ext' && e.parentElement.localName === 'xfrm') : null;
        const w = sp ? Math.round(emu(atr(sp, 'cx')) * k) : ext0 ? emu(atr(ext0, 'cx')) : 0, hh = sp ? Math.round(emu(atr(sp, 'cy')) * k) : ext0 ? emu(atr(ext0, 'cy')) : 0;
        h += `<img src="${u}" alt=""${w ? ` width="${w}"` : ''}${hh ? ` height="${hh}"` : ''}>`; ancho = Math.max(ancho, w);
        if (!tx.length) break;
      }
      const yDe = t => { let w = t.parentElement; while (w && w.localName !== 'wsp') w = w.parentElement; const o = w && [...w.getElementsByTagName('*')].find(e => e.localName === 'off' && e.parentElement.localName === 'xfrm'); return o ? Number(atr(o, 'y')) || 0 : 0; };
      tx.sort((p, q) => yDe(p) - yDe(q));
      const wDe = t => { let w = t.parentElement; while (w && w.localName !== 'wsp') w = w.parentElement; const e = w && [...w.getElementsByTagName('*')].find(x => x.localName === 'ext' && x.parentElement.localName === 'xfrm'); return e ? Math.round(emu(atr(e, 'cx')) * (gx ? k : 1)) : ext0 && tx.length === 1 ? emu(atr(ext0, 'cx')) : 0; };
      let cj = ''; for (const t of tx) { const cw = wDe(t); cj += `<span class="aud-alp-caja"${cw ? ` style="min-width:${cw}px"` : ''}>${await bloques(t, rels)}</span>`; } h = (tx.length > 1 ? `<span class="aud-alp-cajas">${cj}</span>` : cj) + h;
      if (!h) return '';
      if (detras && ancho > 420 && !tx.length) { FONDOS.push(h); return ''; }
      if (ancla && !detras && todos.some(e => e.localName === 'wrapNone')) {
        const av = todos.find(e => e.localName === 'positionV'), ov = av && hijo(av, 'posOffset'), oh = ah && hijo(ah, 'posOffset'), y = ov ? emu(ov.textContent) : 0;
        const x = al === 'right' ? 'right:0' : al === 'center' ? 'left:50%;transform:translateX(-50%)' : oh ? `left:${emu(oh.textContent)}px` : 'left:0';
        return `<span class="aud-alp-abs" style="top:${y}px;${x}">${h}</span>`;
      }
      return ancla ? `<span class="aud-alp-flota${al === 'right' ? ' der' : al === 'center' ? ' cen' : al === 'left' ? ' izq' : ''}">${h}</span>` : h;
    }
    const doc = xml(marca(R.doc)), body = hijo(doc.documentElement, 'body'), sect = hijo(body, 'sectPr') || [...body.getElementsByTagName('*')].filter(e => e.localName === 'sectPr').pop();
    const pg = hijo(sect, 'pgSz'), mg = hijo(sect, 'pgMar'), W = twPx(atr(pg, 'w') || 12240), pad = k => twPx(atr(mg, k) || 1440);
    const relsD = await relsDe('word/document.xml');
    const primera = !!hijo(sect, 'titlePg');
    const parteDe = tag => { const L = hijos(sect, tag), r = primera ? L.find(x => atr(x, 'type') === 'first') : L.find(x => atr(x, 'type') === 'default') || L[0]; return r ? relsD.get(atr(r, 'id')) : null; };
    const parteHtml = async ruta => { if (!ruta) return ''; const s = await txt(ruta); if (!s) return ''; return bloques(xml(marca(s)).documentElement, await relsDe(ruta)); };
    const cab = await parteHtml(parteDe('headerReference')), pie = await parteHtml(parteDe('footerReference'));
    const cuerpo = await bloques(body, relsD);
    const fz = atr(prop([defR], 'sz'), 'val'), ff = (() => { const f = prop([defR], 'rFonts'); return f && (atr(f, 'ascii') || atr(f, 'hAnsi')); })();
    const html = `<div class="aud-alp-pag" style="width:${W.toFixed(0)}px;padding:${Math.max(24, pad('header')).toFixed(0)}px ${pad('right').toFixed(0)}px ${Math.max(24, pad('footer')).toFixed(0)}px ${pad('left').toFixed(0)}px;${fz ? `font-size:${Number(fz) / 2}pt;` : ''}${ff ? `font-family:'${ff.replace(/'/g, '')}',${/fixed|mono|courier|consol/i.test(ff) ? "'Courier New',monospace" : 'Calibri,Arial,sans-serif'};` : ''}">${cab ? `<div class="aud-alp-cab">${cab}</div>` : ''}<div class="aud-alp-cuerpo">${cuerpo}</div>${pie ? `<div class="aud-alp-pie">${pie}</div>` : ''}${FONDOS.length ? `<div class="aud-alp-fondo" aria-hidden="true">${FONDOS[0]}</div>` : ''}</div>`;
    const claves = []; R.doc.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!claves.includes(k)) claves.push(k); return m; });
    return { html, claves, urls, W };
  }
  function previaPintarDatos(f, id, rec) {
    const v = vals(id, rec);
    f.querySelectorAll('[data-alp-k]').forEach(s => { const k = s.dataset.alpK, x = k in v ? v[k] : '{{' + k + '}}'; s.textContent = x; s.classList.toggle('falta', x === MW_BLANCO); });
    const faltan = new Set([...f.querySelectorAll('.aud-alp-f.falta')].map(s => s.dataset.alpK)).size, e = f.querySelector('[data-alp-est]');
    if (e) e.textContent = faltan ? `${faltan} ${faltan === 1 ? 'dato falta' : 'datos faltan'}: salen como __________` : 'Todos los datos están llenos';
  }
  async function previa(a, id, rec, ed) {
    const t = id === 'req' ? 'Requerimiento No. ' + (rec ? rec.corr : '') : DOCS4.find(x => x[0] === id)[2];
    const f = A.abrirHoja('Vista previa · ' + t, `<div class="erp-hoja-cuerpo aud-alp">${A.htmlBarra('Armando la vista previa')}</div>`, `${ed ? '<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-alp-guardar title="Guarda los datos; salen en todos los Word del encargo">Guardar los datos</button>' : ''}<button type="button" class="m-btn m-btn-primario m-btn-sm" data-alp-word title="Baja a Descargas el Word con su formato exacto y estos datos">Bajar en Word</button>`);
    f.querySelector('.erp-hoja').classList.add('erp-dc-hoja-ver', 'aud-alp-hoja');
    const caja = f.querySelector('.aud-alp');
    let P;
    try { P = await previaArmar(id, rec); }
    catch (x) { caja.innerHTML = `<p class="erp-rtu-avisos">No se pudo armar la vista previa: ${esc(x.message || x)}</p>`; return; }
    const quitar = new MutationObserver(() => { if (!f.isConnected) { P.urls.forEach(u => URL.revokeObjectURL(u)); quitar.disconnect(); ro.disconnect(); } });
    quitar.observe(document.body, { childList: true });
    const fu = []; P.claves.forEach(k => fuentesDe(k).forEach(s => { if (!fu.includes(s)) fu.push(s); }));
    const auto = P.claves.filter(k => !fuentesDe(k).length);
    const m = S.mw;
    caja.innerHTML = `<div class="aud-alp-grid"><div class="aud-alp-papel" data-alp-papel><div class="aud-alp-escala">${P.html}</div></div>
      <aside class="aud-alp-lado" aria-label="Datos de este documento"><div class="aud-alp-lc"><h4>Datos de este documento</h4><p class="m-texto-suave" data-alp-est></p>
      ${fu.map(k => { const [l, tipo, ph] = MWL[k]; return `<label class="erp-campo" data-alp-c="${k}"><span>${esc(l)}</span><input data-alp-mw="${k}" ${tipo ? `type="${tipo}"` : ''} value="${esc(m[k] || '')}" ${ph ? `placeholder="${esc(ph)}"` : ''} ${ed ? '' : 'disabled'}></label>`; }).join('') || '<p class="m-texto-suave">Este documento no lleva datos que llenar.</p>'}
      ${auto.length ? `<p class="m-texto-suave">Salen solos de la auditoría: ${auto.map(k => ({ MARCO_TIT: 'el marco contable', REQ_TIPO: 'el tipo de solicitud', corrReq: 'el número del requerimiento', fechaReqN: 'la fecha del requerimiento' }[k] || k)).join(', ')}.</p>` : ''}
      <p class="m-texto-suave">Lo que ves es una vista previa; el Word sale con el formato exacto de su modelo.</p></div></aside></div>`;
    previaPintarDatos(f, id, rec);
    const pap = caja.querySelector('[data-alp-papel]'), esc1 = caja.querySelector('.aud-alp-escala'), pag = caja.querySelector('.aud-alp-pag');
    const ajustar = () => { const k = Math.min(1, (pap.clientWidth - 2) / P.W); esc1.style.zoom = String(Math.max(0.3, k)); };
    const ro = new ResizeObserver(ajustar); ro.observe(pap); ajustar();
    const marcar = k => { const fs = fuentesDe(k); caja.querySelectorAll('[data-alp-k]').forEach(s => s.classList.toggle('on', fs.some(x => fuentesDe(s.dataset.alpK).includes(x)))); };
    caja.addEventListener('input', e => { const i = e.target.closest('[data-alp-mw]'); if (!i) return; const k = i.dataset.alpMw; S.mw[k] = i.value.trim(); const o = cnRef && cnRef.querySelector(`[data-al-mw="${k}"]`); if (o) o.value = i.value; previaPintarDatos(f, id, rec); });
    caja.addEventListener('focusin', e => { const i = e.target.closest('[data-alp-mw]'); if (i) marcar(i.dataset.alpMw); });
    const irA = s => { const fs = fuentesDe(s.dataset.alpK), i = fs.length && caja.querySelector(`[data-alp-mw="${fs[0]}"]`); if (!i) { A.aviso('Este dato sale solo de la auditoría.'); return; } i.scrollIntoView({ block: 'nearest' }); i.focus({ preventScroll: true }); marcar(fs[0]); };
    pag.addEventListener('click', e => { const s = e.target.closest('[data-alp-k]'); if (s) irA(s); });
    pag.addEventListener('keydown', e => { const s = e.target.closest('[data-alp-k]'); if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); irA(s); } });
    const g = f.querySelector('[data-alp-guardar]'); if (g) g.addEventListener('click', async () => { if (await guardar()) A.aviso('Datos guardados'); });
    f.querySelector('[data-alp-word]').addEventListener('click', async ev => { const b = ev.currentTarget; b.disabled = true; await bajarWord(a, id, rec); b.disabled = false; });
  }
  function htmlDatos() {
    const m = S.mw, inp = (k, t, tipo, ph) => `<label class="erp-campo"><span>${esc(t)}</span><input data-al-mw="${k}" ${tipo ? `type="${tipo}"` : ''} value="${esc(m[k] || '')}" ${ph ? `placeholder="${esc(ph)}"` : ''}></label>`;
    const g = (t, h) => `<div class="aud-ap-sec"><h4>${t}</h4><div class="erp-campos-2">${h}</div></div>`;
    return `<details class="aud-card aud-al-datos"><summary><b>Datos para los documentos</b><small>Se llenan solos con la auditoría y la ficha del cliente; lo que falte sale como __________ en el Word.</small></summary>
      ${g('Cliente', inp('ENTIDAD', 'Nombre de la entidad (razón social)') + inp('NIT', 'NIT') + inp('domicilio', 'Dirección o domicilio fiscal') + inp('lugar', 'Municipio y departamento del cliente') + inp('ciudad', 'Ciudad desde donde se firma'))}
      ${g('Representante legal', inp('repTit', 'Título', '', 'Ing. / Lic. / Licda.') + inp('REP', 'Nombre completo') + inp('CARGO', 'Cargo (corto)') + inp('CARGOL', 'Cargo (texto del contrato)') + inp('CUI', 'CUI o DPI (13 dígitos)') + inp('estadoCivil', 'Estado civil') + inp('profesion', 'Profesión u oficio'))}
      ${g('Encargo', inp('anio', 'Ejercicio auditado (año)') + inp('prefijo', 'Prefijo de la referencia') + inp('corr', 'Correlativo del contrato', '', '09-2026') + inp('lugarContrato', 'Lugar de firma del contrato (frase)', '', 'el Municipio de …, departamento de …') + inp('contador', 'Contador del cliente (copia del requerimiento)'))}
      ${g('Fechas', inp('fechaProp', 'Propuesta', 'date') + inp('fechaContrato', 'Contrato', 'date') + inp('fechaCarta', 'Carta compromiso', 'date') + inp('fechaSalv', 'Carta de salvaguarda', 'date') + inp('inicio', 'Inicio del trabajo de campo', 'date') + inp('entrega', 'Entrega del informe final', 'date'))}
      ${g('Honorarios', inp('hon', 'Honorarios totales (Q, IVA incluido)', 'number') + inp('contPct1', 'Primer pago del contrato (%)', 'number') + inp('propPct1', 'Anticipo de la propuesta (%)', 'number'))}
      <div class="aud-acc"><button type="button" class="m-btn m-btn-primario m-btn-sm" data-al-mw-guardar title="Guarda estos datos; salen en todos los Word del encargo">Guardar los datos</button></div></details>`;
  }
  function filaDoc(k, ed) {
    const [, n, t] = DOCS4.find(x => x[0] === k), l = S.legal[k] || {};
    return `<div class="aud-al-fila" data-al-fila="${k}"><span class="aud-fk">${n}</span><span class="aud-al-t"><b>${esc(t)}</b><small>${l.archivo ? esc(l.archivo.nombre) : 'Sin el firmado todavía'}</small></span>${chipEst(l)}
        <span class="aud-al-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-al-previa="${k}" title="Muestra ${esc(t)} lleno, con sus datos al lado para corregirlos">Vista previa</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-al-word="${k}" title="Baja a Descargas el Word de ${esc(t)} con los datos de arriba">Word</button>${ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-al-subir="${k}" title="Sube ${esc(t)} firmado a su carpeta y lo marca como firmado">Subir firmado</button>` : ''}${l.archivo ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-al-ver="${k}" aria-label="Ver ${esc(t)}" title="Abre ${esc(t)} firmado para verlo">${OJO}</button>` : ''}${ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-al-est="${k}" aria-label="Cambiar el estado de ${esc(t)}" title="Cambia el estado de ${esc(t)}: por hacer, enviado o firmado, con sus fechas">${LAPIZ}</button>` : ''}</span></div>${k === 'carta' ? firmaCompHTML(ed) : ''}`;
  }
  function htmlDocs4(ed) {
    return `<section class="aud-card"><h3>Documentos del encargo</h3><div class="aud-al-lista">${DOCS4.map(([k]) => filaDoc(k, ed)).join('')}</div>
      <p class="m-texto-suave">El Word sale con su formato de siempre y los datos de arriba. Lo firmado se sube a su carpeta del expediente (la propuesta a 00.4; contrato, carta compromiso y salvaguarda a 00.5) con el nombre de la firma.</p></section>`;
  }
  const RES_TXT = { aceptar: 'aceptar y cotizar', info: 'pedir información', declinar: 'declinar' };
  function pasosEncargo(a) {
    const DD = window.MonterrosoAudDDC, IN = window.MonterrosoAudIndep, P = Z.prop, d = (P && P.datos) || {}, L = S.legal || {};
    const dd = DD ? DD.estado(DD.deCli(a.cliente_id)) : null, ie = IN ? IN.estado(a, S) : null, fir = k => (L[k] || {}).estado === 'firmado';
    return [
      { k: '00.1', t: 'Primera reunión', ok: !P || !!d.fechaReu, txt: P ? (d.fechaReu ? `Reunión del ${fCorta(d.fechaReu)}${d.resolucion ? ' · se resolvió ' + RES_TXT[d.resolucion] : ''}` : 'Falta el cuestionario de la primera reunión') : 'Sin propuesta en el ERP (la auditoría se creó directo)', falta: 'llenar la primera reunión', acc: P ? 'prop' : null, btn: 'Abrir la propuesta' },
      { k: '00.2', t: 'Debida diligencia', ok: !!(dd && dd.nv && !dd.falta.length && !dd.vencida && dd.nv.nivel !== 'Inaceptable'), txt: dd && dd.nv ? dd.txt + (dd.vencida ? ' · revisión vencida' : '') + (dd.falta.length ? ' · falta: ' + dd.falta.join(', ') : ' · completa') : 'Sin debida diligencia', falta: dd && dd.nv ? 'completar la debida diligencia' : 'la debida diligencia', acc: 'ddc', btn: 'Abrir la debida diligencia' },
      { k: '00.3', t: 'Independencia y conflictos', ok: !!(ie && ie.evaluada && ie.concl !== 'no'), txt: ie ? `${ie.conf} de ${ie.n} del equipo confirmaron${ie.evaluada ? ' · evaluada' : ' · falta la evaluación del socio'}${ie.firmado ? ' · firmada' : ''}` : '', falta: ie && ie.conf < ie.n ? 'confirmar la independencia' : 'evaluar la independencia', acc: 'indep', btn: 'Abrir' },
      { k: '00.4', t: 'Propuesta técnica y económica', ok: fir('prop') || !!(P && P.enviada_en), txt: fir('prop') ? 'Firmada' : P && P.enviada_en ? `Enviada el ${fCorta(P.enviada_en)}` : 'Por enviar', falta: 'la propuesta', docs: ['prop'] },
      { k: '00.5', t: 'Contrato y cartas', ok: fir('cont') && fir('carta'), txt: `${['cont', 'carta', 'salv'].filter(fir).length} de 3 firmados`, falta: !fir('cont') ? 'firmar el contrato' : 'firmar la carta compromiso', docs: ['cont', 'carta', 'salv'] },
    ];
  }
  function htmlEncargo(a, ed) {
    const pas = pasosEncargo(a), sig = pas.find(x => !x.ok);
    return `<section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">00 Pre-encargo · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>${sig ? 'Vas en ' + sig.k + ' · ' + esc(sig.t) : 'El encargo está completo'}</h2><p>${pas.filter(x => x.ok).length} de ${pas.length} listos. Primera reunión, debida diligencia, independencia, propuesta y contrato, en el orden de su carpeta.</p></div>
        <div class="aud-heroe-b aud-acc">${sig && ed ? `<button type="button" class="aud-btn aud-oro" data-al-sig="${sig.k}" title="Te lleva a lo que sigue en ${esc(sig.k)}: ${esc(sig.falta)}">Seguir con: ${esc(sig.falta)}</button>` : ''}</div></section>
      <section class="aud-card aud-cps"><div class="aud-cp-l">${pas.map(x => `<div class="aud-al-paso" data-al-paso="${x.k}"><div class="aud-cp ${x.ok ? 'ok' : sig && sig.k === x.k ? 'aqui' : ''}"><b>${x.k}</b><span><strong>${esc(x.t)}</strong><small>${esc(x.txt)}</small></span>${x.acc ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-al-acc="${x.acc}" title="${x.acc === 'prop' ? 'Abre la propuesta de este cliente' : x.acc === 'ddc' ? 'Abre la debida diligencia del cliente' : 'Va a Independencia y conflictos (00.3)'}">${esc(x.btn)}</button>` : ''}</div>${x.docs ? `<div class="aud-al-lista">${x.docs.map(k => filaDoc(k, ed)).join('')}</div>` : ''}</div>`).join('')}</div>
        <p class="m-texto-suave">Lo firmado se sube a su carpeta del expediente con el nombre de la firma (la propuesta a 00.4; contrato, carta compromiso y salvaguarda a 00.5). Los requerimientos de información están en 02 Planificación › Requerimientos.</p></section>`;
  }
  async function accEncargo(a, acc, cn) {
    if (acc === 'ddc' && window.MonterrosoAudDDC) { window.MonterrosoAudDDC.abrir({ cli: a.cliente_id, ciudad: ((window.MonterrosoAudProp && window.MonterrosoAudProp._Z.cfg) || {}).ciudad || '', alCambiar: () => { if (cn.isConnected) dibujar(cn); } }); return; }
    if (acc === 'indep') { A.ir('aud-indep'); return; }
    if (acc === 'prop') { try { const l = await A.prospectos(), p = l.find(x => String(x.id) === String(a.prospecto_id)); if (p && window.MonterrosoAudProp) window.MonterrosoAudProp.abrir(p); else A.ir('aud-propuestas'); } catch (x) { A.ir('aud-propuestas'); } }
  }
  function htmlReqs(ed) {
    const R = S.reqs || [], pend = g62Pend(), reiter = g62Reiter(R.length + 1);
    return `<section class="aud-card"><h3>Requerimientos de información</h3>
      <div class="aud-al-reqs">${R.map(r => { const ds = (S.docs || []).filter(d => (d.reqs || [d.req]).includes(r.n)), f = ds.filter(d => ['solicitado', 'parcial'].includes(d.estado)).length;
        return `<div class="aud-al-req"><span><b>No. ${esc(r.corr)}</b><small>${esc(fCorta(r.fecha))} · ${r.docs.length} documentos${r.reiter && r.reiter.length ? ' · reitera ' + r.reiter.length : ''} · ${f ? f + ' por entregar' : 'todo entregado'}</small></span><span class="aud-al-acc"><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-al-req-previa="${r.n}" title="Muestra el requerimiento No. ${esc(r.corr)} lleno, con sus datos al lado">Vista previa</button><button type="button" class="m-btn m-btn-secundario m-btn-sm" data-al-req-word="${r.n}" title="Baja a Descargas el Word del requerimiento No. ${esc(r.corr)}">Word</button></span></div>`; }).join('') || '<p class="m-texto-suave">Todavía no hay requerimientos.</p>'}</div>
      ${ed ? `<div class="aud-acc"><button type="button" class="m-btn m-btn-primario m-btn-sm" data-al-req-nuevo title="Abre los documentos sugeridos para armar el requerimiento; nada se emite todavía">Nuevo requerimiento No. ${esc(g62Corr(R.length + 1, hoy()))}</button></div>${reiter.length ? `<p class="m-texto-suave">Lleva también la reiteración de ${reiter.length} ${reiter.length === 1 ? 'documento pendiente' : 'documentos pendientes'} de los anteriores.</p>` : ''}${pend.length ? `<p class="m-texto-suave">${pend.length} ${pend.length === 1 ? 'documento agregado a mano entra' : 'documentos agregados a mano entran'} en el siguiente.</p>` : ''}` : ''}</section>`;
  }
  function htmlPedidos(ed) {
    const docs = S.docs || [], q = A.normal(Z.q), F = Z.fil;
    const n = k => docs.filter(d => k === 'todos' ? true : k === 'vencidos' ? vencido(d) : d.estado === k).length;
    const FIL = [['todos', 'Todos'], ['solicitado', 'Solicitados'], ['vencidos', 'Vencidos'], ['parcial', 'Parciales'], ['recibido', 'Recibidos'], ['verificado', 'Verificados'], ['negado', 'Negados']];
    const l = docs.filter(d => (F === 'todos' || (F === 'vencidos' ? vencido(d) : d.estado === F)) && (!q || A.normal(d.nombre).includes(q)));
    return `<section class="aud-card"><h3>Documentos pedidos al cliente</h3>
      <div class="erp-dir-filtros"><div class="erp-chips" role="group" aria-label="Filtrar">${FIL.filter(([k]) => k === 'todos' || n(k)).map(([k, t]) => `<button type="button" class="m-chip" data-al-fil="${k}" aria-pressed="${F === k}" title="${k === 'todos' ? 'Muestra todos los documentos pedidos' : 'Muestra solo los ' + t.toLowerCase()}">${t} · ${n(k)}</button>`).join('')}</div>
        ${docs.length > 12 ? `<label class="erp-buscar-local"><span class="sr-only">Buscar documento</span><input type="search" data-al-q placeholder="Buscar documento" value="${esc(Z.q)}"></label>` : ''}</div>
      <div class="aud-al-docs">${l.map(d => { const v = vencido(d);
        return `<div class="aud-al-doc ${v ? 'venc' : ''}"><span class="aud-al-t"><b>${esc(d.nombre)}</b><small>${d.req ? 'Req. ' + esc(g62Corr(d.req, d.pedido)) + ' · ' : ''}pedido ${esc(fCorta(d.pedido))}${d.limite ? ' · límite ' + esc(fCorta(d.limite)) : ''}${v ? ' · <b>vencido</b>' : ''}${d.nota ? ' · ' + esc(d.nota) : ''}</small>${d.estado === 'negado' && d.negado ? `<small class="aud-al-neg">Negado el ${esc(fCorta(d.negado.fecha))} por ${esc(d.negado.quien || '')}${d.negado.cargo ? ' (' + esc(d.negado.cargo) + ')' : ''}: ${esc(d.negado.motivo || '')}</small>` : ''}</span>
          <select data-al-de="${esc(d.id)}" aria-label="Estado de ${esc(d.nombre)}" ${ed ? '' : 'disabled'}>${EST_DOC.map(([k, t]) => `<option value="${k}" ${d.estado === k ? 'selected' : ''}>${t}</option>`).join('')}</select>
          <span class="aud-al-acc">${ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-al-dsubir="${esc(d.id)}" title="Sube lo que entregó el cliente de ${esc(d.nombre)}; queda como recibido">Subir</button>` : ''}${(d.archivos || []).map((x, i) => `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-al-dver="${esc(d.id)}|${i}" aria-label="Ver ${esc(x.nombre)}" title="${esc(x.nombre)}">${OJO}</button>`).join('')}${ed ? `<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-al-dlapiz="${esc(d.id)}" aria-label="Editar ${esc(d.nombre)}" title="Cambia el nombre, la fecha límite o la nota de ${esc(d.nombre)}">${LAPIZ}</button>` : ''}</span></div>`; }).join('') || A.vacio(docs.length ? 'Nada coincide' : 'Sin documentos pedidos', docs.length ? 'Cambia el filtro o lo que buscas.' : 'Se agregan al emitir un requerimiento.')}</div></section>`;
  }

  function hojaEstado(k) {
    const l = S.legal[k] = S.legal[k] || {}, t = DOCS4.find(x => x[0] === k)[2];
    const f = A.abrirHoja(t, `<div class="erp-hoja-cuerpo"><div class="erp-campos-2"><label class="erp-campo"><span>Estado</span><select data-al-e><option value="" ${!l.estado ? 'selected' : ''}>Por hacer</option><option value="enviado" ${l.estado === 'enviado' ? 'selected' : ''}>Enviado</option><option value="firmado" ${l.estado === 'firmado' ? 'selected' : ''}>Firmado</option></select></label>
      <label class="erp-campo"><span>Enviado el</span><input type="date" data-al-fe value="${esc(l.fecha_env || '')}"></label><label class="erp-campo"><span>Firmado el</span><input type="date" data-al-ff value="${esc(l.fecha_firma || '')}"></label></div></div>`, '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-al-e-ok title="Guarda el estado y las fechas de este documento">Guardar</button>');
    f.querySelector('[data-al-e]').addEventListener('change', e => { if (e.target.value === 'enviado' && !f.querySelector('[data-al-fe]').value) f.querySelector('[data-al-fe]').value = hoy(); if (e.target.value === 'firmado' && !f.querySelector('[data-al-ff]').value) f.querySelector('[data-al-ff]').value = hoy(); });
    f.querySelector('[data-al-e-ok]').addEventListener('click', async () => { l.estado = f.querySelector('[data-al-e]').value; l.fecha_env = f.querySelector('[data-al-fe]').value || null; l.fecha_firma = f.querySelector('[data-al-ff]').value || null; if (await guardar()) { f.remove(); repintar(); } });
  }
  function hojaDoc(d) {
    const f = A.abrirHoja(d.nombre, `<div class="erp-hoja-cuerpo"><div class="erp-campos-2"><label class="erp-campo"><span>Documento</span><input data-al-dn value="${esc(d.nombre)}"></label><label class="erp-campo"><span>Fecha límite</span><input type="date" data-al-dl value="${esc(d.limite || '')}"></label></div>
      <label class="erp-campo"><span>Nota (lo que falta o lo que dijo el cliente)</span><input data-al-dno value="${esc(d.nota || '')}"></label>
      <div class="aud-ap-sec" data-al-neg ${d.estado === 'negado' ? '' : 'hidden'}><h4>Negado</h4><div class="erp-campos-2"><label class="erp-campo"><span>Quién lo negó</span><input data-al-nq value="${esc((d.negado || {}).quien || '')}"></label><label class="erp-campo"><span>Cargo</span><input data-al-nc value="${esc((d.negado || {}).cargo || '')}"></label><label class="erp-campo"><span>Fecha</span><input type="date" data-al-nf value="${esc((d.negado || {}).fecha || hoy())}"></label></div>
        <label class="erp-campo"><span>Motivo</span><input data-al-nm value="${esc((d.negado || {}).motivo || '')}"></label>${(d.negado || {}).adj ? `<p class="m-texto-suave">Escrito: ${esc(d.negado.adj.nombre)}</p>` : ''}<button type="button" class="m-btn m-btn-secundario m-btn-sm" data-al-nadj title="Sube el escrito donde el cliente negó el documento">Subir el escrito</button></div></div>`,
      '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-al-d-ok title="Guarda los cambios de este documento pedido">Guardar</button>');
    const leer = () => { d.nombre = f.querySelector('[data-al-dn]').value.trim() || d.nombre; d.limite = f.querySelector('[data-al-dl]').value || null; d.nota = f.querySelector('[data-al-dno]').value.trim(); if (d.estado === 'negado') d.negado = Object.assign(d.negado || {}, { quien: f.querySelector('[data-al-nq]').value.trim(), cargo: f.querySelector('[data-al-nc]').value.trim(), fecha: f.querySelector('[data-al-nf]').value || hoy(), motivo: f.querySelector('[data-al-nm]').value.trim() }); };
    f.querySelector('[data-al-nadj]').addEventListener('click', () => pedirArchivo(async file => { leer(); const r = await subir(file, `Negado ${d.nombre} ${corto(Z.a)}`); if (r) { d.negado.adj = r; if (await guardar()) A.aviso('Escrito guardado: ' + r.nombre); } }));
    f.querySelector('[data-al-d-ok]').addEventListener('click', async () => { leer(); if (d.estado === 'negado' && !d.negado.motivo) { A.aviso('Escribe el motivo por el que lo negaron.'); return; } if (await guardar()) { f.remove(); repintar(); } });
  }
  function hojaReq() {
    const c = g61Ctx(), L = solCat(c).filter(it => !solPedido(it)), R = S.reqs, n = R.length + 1, reiter = g62Reiter(n), pend = g62Pend();
    const grupos = SOL_SEC.filter(([s]) => L.some(x => x.s === s)).map(([s, , cor]) => `<details class="aud-ap-blq" ${n === 1 ? 'open' : ''}><summary><b>${esc(cor)}</b><span class="aud-chip">${L.filter(x => x.s === s).length}</span></summary><div class="aud-al-sug">${L.filter(x => x.s === s).map((it, i) => `<label class="erp-ficha-si" title="${esc(it.t)}"><input type="checkbox" data-al-sug="${esc(it.n)}" data-al-sec="${esc(s)}" ${n === 1 ? 'checked' : ''}><span>${esc(it.n)}</span></label>`).join('')}</div></details>`).join('');
    const f = A.abrirHoja('Nuevo requerimiento No. ' + g62Corr(n, hoy()), `<div class="erp-hoja-cuerpo aud-ap">
      <p class="m-texto-suave">Sugeridos según el tipo de auditoría, el marco y lo que maneja el cliente (giro de la auditoría). ${n === 1 ? 'En el primero van todos marcados.' : 'Marca los que pides ahora.'} Los ya pedidos no salen.</p>
      ${grupos || '<p class="m-texto-suave">Todo lo sugerido ya se pidió.</p>'}
      ${pend.length ? `<p class="m-texto-suave">Entran también ${pend.length} agregados a mano.</p>` : ''}${reiter.length ? `<p class="m-texto-suave">Se reiteran ${reiter.length} pendientes de requerimientos anteriores.</p>` : ''}
      <label class="erp-campo"><span>Otros documentos (uno por línea)</span><textarea rows="3" data-al-otros></textarea></label>
      <div class="erp-campos-2"><label class="erp-campo"><span>Fecha del requerimiento</span><input type="date" data-al-rf value="${hoy()}"></label><label class="erp-campo"><span>Plazo para entregar (días)</span><input type="number" min="1" data-al-rp value="7"></label></div></div>`,
      '<button type="button" class="m-btn m-btn-primario m-btn-sm" data-al-r-ok title="Guarda el requerimiento con lo marcado y baja su Word a Descargas">Emitir y bajar el Word</button>');
    f.classList.add('aud-ap-hoja');
    f.querySelector('[data-al-r-ok]').addEventListener('click', async ev => {
      const b = ev.currentTarget; if (b.disabled) return;
      const fecha = f.querySelector('[data-al-rf]').value || hoy(), plazo = Math.max(1, Number(f.querySelector('[data-al-rp]').value) || 7);
      const nuevos = [...f.querySelectorAll('[data-al-sug]:checked')].map(i => ({ n: i.dataset.alSug, s: i.dataset.alSec })).concat(f.querySelector('[data-al-otros]').value.split('\n').map(x => x.trim()).filter(Boolean).map(x => ({ n: x, s: 'otros' })));
      if (!nuevos.length && !pend.length && !reiter.length) { A.aviso('Marca o escribe al menos un documento.'); return; }
      b.disabled = true;
      nuevos.forEach(x => S.docs.push({ id: 'dc' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), nombre: x.n, sec: x.s, refs: [], pedido: fecha, limite: masDias(fecha, plazo), estado: 'solicitado', por: A.S.yo.usuario || '' }));
      const prev = ui.reqSel; ui.reqSel = 'new'; S.mw.fechaReq = fecha;
      const A2 = g62ReqActual(), items = g62ReqLista(c), docs = A2.docs, rec = { n: A2.n, corr: g62Corr(A2.n, fecha), fecha, docs: docs.map(d => d.id), items, reiter: g62Reiter(A2.n).map(d => d.id), ts: Date.now(), por: A.S.yo.usuario || '' };
      ui.reqSel = prev;
      S.reqs.push(rec); docs.forEach(d => { d.req = rec.n; d.pedido = d.pedido || fecha; d.limite = d.limite || masDias(fecha, plazo); });
      rec.reiter.forEach(id => { const d = S.docs.find(x => x.id === id); if (d) { d.reqs = [...(d.reqs || [d.req]), rec.n]; d.req = rec.n; } });
      S.mw.fechaReq = '';
      if (await guardar()) { f.remove(); await bajarWord(Z.a, 'req', rec); repintar(); } else b.disabled = false;
    });
  }

  let cnRef = null, modo = 'encargo';
  function repintar() { if (cnRef && cnRef.isConnected) dibujar(cnRef); }
  function dibujar(cn) {
    const a = Z.a, ed = E().puedeEditar(a), r = resumen(S);
    if (modo === 'reqs') {
      cn.innerHTML = A.encabezado('AuditOS', 'Requerimientos') + `<div class="aud-app aud-al">
      <section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">02.6 · ${esc(a.entidad)} ${esc(a.anio)}</span><h2>Lo que se le pide al cliente</h2><p>Los requerimientos numerados y lo que el cliente ya entregó (con «PBC» delante).</p>
        <small>${r.reqs} ${r.reqs === 1 ? 'requerimiento' : 'requerimientos'} · ${r.pend} por entregar${r.venc ? ' · <b>' + r.venc + ' vencidos</b>' : ''}</small></div>
        <div class="aud-heroe-b aud-acc">${a.carpeta ? '<button type="button" class="aud-btn" data-al-carpeta title="Abre la carpeta de esta auditoría">Su carpeta</button>' : ''}</div></section>
      ${htmlReqs(ed)}${htmlPedidos(ed)}${htmlDatos()}
      ${ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    } else {
      cn.innerHTML = A.encabezado('AuditOS', 'Encargo') + `<div class="aud-app aud-al">${htmlEncargo(a, ed)}${htmlDatos()}
      ${ed ? '' : '<p class="m-texto-suave">Solo ver: no estás en el equipo o tu rol es «Solo ver».</p>'}</div>`;
    }
    enlazar(cn, ed);
  }
  function enlazar(cn, ed) {
    const a = Z.a;
    revisarComp(cn);
    cn.querySelector('.aud-al').addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return;
      const ds = b.dataset;
      if (ds.firAcc && b.closest('[data-fir-k="comp"]')) { await accComp(cn, ds.firAcc, b); return; }
      if (ds.alAcc) { accEncargo(a, ds.alAcc, cn); return; }
      if (ds.alSig) { const x = pasosEncargo(a).find(y => y.k === ds.alSig); if (!x) return; if (x.acc) accEncargo(a, x.acc, cn); else { const f = cn.querySelector(`[data-al-paso="${x.k}"]`); if (f) { f.scrollIntoView({ block: 'center' }); const w = f.querySelector('[data-al-word]'); if (w) w.focus({ preventScroll: true }); } } return; }
      if ('alCarpeta' in ds) { try { await A.abrirCarpetaRel(a.carpeta.anio, a.carpeta.carpeta, a.carpeta.rel); } catch (x) { A.aviso('No se pudo abrir la carpeta: ' + x.message, 8000); } return; }
      if ('alMwGuardar' in ds) { cn.querySelectorAll('[data-al-mw]').forEach(i => { S.mw[i.dataset.alMw] = i.value.trim(); }); if (await guardar()) { A.aviso('Datos guardados'); revisarComp(cn); } return; }
      if (ds.alPrevia) { cn.querySelectorAll('[data-al-mw]').forEach(i => { S.mw[i.dataset.alMw] = i.value.trim(); }); previa(a, ds.alPrevia, null, ed); return; }
      if (ds.alReqPrevia) { const rec = S.reqs.find(x => x.n === +ds.alReqPrevia); if (rec) previa(a, 'req', rec, ed); return; }
      if (ds.alWord) { cn.querySelectorAll('[data-al-mw]').forEach(i => { S.mw[i.dataset.alMw] = i.value.trim(); }); b.disabled = true; await bajarWord(a, ds.alWord); b.disabled = false; return; }
      if (ds.alSubir) { const k = ds.alSubir; pedirArchivo(async file => { const r = await subir(file, DOCS4.find(x => x[0] === k)[3] + ' ' + corto(a) + ' Audit' + String(a.anio).slice(-2) + ' ' + mesHoy() + ' Firmado', k); if (!r) return; const l = S.legal[k] = S.legal[k] || {}; l.archivo = r; if (l.estado !== 'firmado') { l.estado = 'firmado'; l.fecha_firma = l.fecha_firma || hoy(); } if (await guardar()) { A.aviso('Firmado guardado en ' + r.donde + ': ' + r.nombre); repintar(); } }); return; }
      if (ds.alVer) { verDoc((S.legal[ds.alVer] || {}).archivo); return; }
      if (ds.alEst) { hojaEstado(ds.alEst); return; }
      if (ds.alReqWord) { const rec = S.reqs.find(x => x.n === +ds.alReqWord); if (rec) { b.disabled = true; await bajarWord(a, 'req', rec); b.disabled = false; } return; }
      if ('alReqNuevo' in ds) { hojaReq(); return; }
      if (ds.alFil) { Z.fil = ds.alFil; repintar(); return; }
      if (ds.alDsubir) { const d = S.docs.find(x => x.id === ds.alDsubir); if (!d) return; pedirArchivo(async file => { const r = await subir(file, `PBC ${d.nombre} ${corto(a)}`, 'pbc', d.nombre); if (!r) return; d.archivos = (d.archivos || []).concat([r]); if (d.estado === 'solicitado') d.estado = 'recibido'; d.recibido = d.recibido || hoy(); if (await guardar()) { A.aviso('Guardado en ' + r.donde + ': ' + r.nombre); repintar(); } }); return; }
      if (ds.alDver) { const [id, i] = ds.alDver.split('|'), d = S.docs.find(x => x.id === id); if (d) verDoc((d.archivos || [])[+i]); return; }
      if (ds.alDlapiz) { const d = S.docs.find(x => x.id === ds.alDlapiz); if (d) hojaDoc(d); return; }
    });
    cn.querySelectorAll('[data-al-de]').forEach(s => s.addEventListener('change', async () => { const d = S.docs.find(x => x.id === s.dataset.alDe); if (!d) return; d.estado = s.value; if (s.value === 'negado') { d.negado = d.negado || { fecha: hoy() }; hojaDoc(d); return; } if (['recibido', 'verificado'].includes(s.value) && !d.recibido) d.recibido = hoy(); if (await guardar()) repintar(); }));
    const q = cn.querySelector('[data-al-q]'); if (q) q.addEventListener('input', e => { Z.q = e.target.value; const pos = e.target.selectionStart; repintar(); const n = cnRef.querySelector('[data-al-q]'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } });
  }

  async function pintar(cn, m) {
    cnRef = cn; modo = m || 'encargo';
    cn.innerHTML = A.encabezado('AuditOS', modo === 'reqs' ? 'Requerimientos' : 'Encargo') + '<div class="m-cargando"><div class="m-cargando-linea"></div><span>Cargando…</span></div>';
    let a;
    try { await E().leer(); a = E().activa(); if (a) { await cargar(a); await firmaMod().catch(() => null); } if (a && window.MonterrosoAudDDC) await window.MonterrosoAudDDC.cargar(true); Z.prop = null; if (a && a.prospecto_id) { const l = (await pedir('leer', { tabla: 'aud_propuestas', cliente_id: 'firma' })).data || []; Z.prop = l.find(x => String(x.prospecto_id) === String(a.prospecto_id)) || null; } } catch (x) { cn.innerHTML = A.encabezado('AuditOS', modo === 'reqs' ? 'Requerimientos' : 'Encargo') + A.vacio('No se pudo abrir', x.message || String(x)); return; }
    if (!a) { cn.innerHTML = A.encabezado('AuditOS', modo === 'reqs' ? 'Requerimientos' : 'Encargo') + `<div class="aud-app"><section class="aud-card aud-heroe"><div class="aud-heroe-t"><span class="aud-eti">${modo === 'reqs' ? '02.6 Requerimientos' : '00 Encargo'}</span><h2>Abre una auditoría</h2><p>Escoge en «Mis auditorías» la que vas a trabajar.</p></div><div class="aud-heroe-b"><button type="button" class="aud-btn aud-oro" data-aud-ir="aud-auditorias" title="Va a Mis auditorías para escoger cuál trabajar">Ir a Mis auditorías</button></div></section></div>`; return; }
    dibujar(cn);
  }

  async function precargar() {
    if (!E() || Date.now() - Z.avisosT < 300000) return; Z.avisosT = Date.now();
    if (window.MonterrosoAudDDC) await window.MonterrosoAudDDC.precargar();
    const yo = String((A.S.yo && A.S.yo.email) || '').toLowerCase();
    for (const a of (E()._Z.auds || []).filter(x => x.estado !== 'archivada' && (window.MonterrosoAuditos.jefe() || (x.miembros || []).some(m => String(m.email).toLowerCase() === yo)))) {
      try { const l = (await pedir('leer', { tabla: 'aud_estado', cliente_id: a.cliente_id, auditoria_id: a.id })).data || []; if (l[0]) Z.cache.set(a.id, { S: l[0].S || {}, t: Date.now() }); } catch (x) { }
    }
  }
  function avisos() {
    if (!E() || !window.MonterrosoAuditos.puede()) return [];
    const out = [];
    (E()._Z.auds || []).filter(a => a.estado !== 'archivada').forEach(a => {
      const c = Z.cache.get(a.id); if (!c) return; const r = resumen(c.S), L = (c.S.legal || {}).cont || {};
      const desde = L.estado === 'enviado' ? diasDesde(L.fecha_env) : !L.estado ? diasDesde(String(a.creada_en || '').slice(0, 10)) : null;
      if (L.estado !== 'firmado' && desde != null && desde > 15) out.push({ id: 'aud:cont:' + a.id, t: `AuditOS: contrato sin firmar · ${a.entidad} ${a.anio}`, s: L.estado === 'enviado' ? `Enviado hace ${desde} días` : `La auditoría se creó hace ${desde} días`, d: null, aud: a.id, nivel: desde > 30 ? 'urgente' : 'pronto' });
      if (r.venc) out.push({ id: 'aud:venc:' + a.id + ':' + r.venc, t: `AuditOS: ${r.venc} ${r.venc === 1 ? 'documento vencido' : 'documentos vencidos'} · ${a.entidad} ${a.anio}`, s: 'El cliente no los ha entregado en su plazo', d: null, aud: a.id, nivel: 'urgente' });
    });
    return out.concat(window.MonterrosoAudDDC ? window.MonterrosoAudDDC.avisos() : [], window.MonterrosoAudPerm ? window.MonterrosoAudPerm.avisos() : []);
  }
  function htmlResumen(a) {
    const c = Z.cache.get(a.id); if (!c) return '';
    const r = resumen(c.S);
    const dd = window.MonterrosoAudDDC ? window.MonterrosoAudDDC.htmlCorto(a.cliente_id) : '';
    return `${r.firm} de 4 firmados · ${r.pend} por entregar${r.venc ? ' · ' + r.venc + ' vencidos' : ''}${dd ? ' · ' + dd : ''}`;
  }
  async function abrir(id) { const e = E(); if (!e) return; await e.ponerActiva(id); A.ir('aud-legal'); }
  const FX = () => window.MonterrosoAudFirma;
  async function firmaMod() {
    if (!FX()) { try { await A.cargarScript('/app/auditos-firma.js'); } catch (x) { } for (let i = 0; i < 50 && !FX(); i++) await new Promise(r => setTimeout(r, 100)); }
    if (!FX()) throw new Error('no se pudo cargar la firma electrónica');
    FX().iniciar(A); return FX();
  }
  const soltarDoc = D => { if (D && D.urls) D.urls.forEach(u => URL.revokeObjectURL(u)); };
  async function cartaDoc() {
    const P = await previaArmar('carta'), v = vals('carta'), box = document.createElement('div'); let faltan = 0;
    box.innerHTML = P.html;
    box.querySelectorAll('[data-alp-k]').forEach(sp => { const k = sp.dataset.alpK, x = k in v ? v[k] : '{{' + k + '}}'; if (!(k in v) || x === MW_BLANCO) faltan++; sp.replaceWith(document.createTextNode(x)); });
    return { html: box.innerHTML, texto: FX().textoDe(box.innerHTML), faltan, urls: P.urls };
  }
  async function textoComp() {
    const k = JSON.stringify([S.mw, (S.mwEd || {}).carta || null, S.encargo]);
    if (Z.fcTxt && Z.fcTxt.k === k) return Z.fcTxt.t;
    const D = await cartaDoc(); soltarDoc(D); Z.fcTxt = { k, t: D.texto }; return D.texto;
  }
  function firmaCompHTML(ed) {
    const F = FX(); if (!F) return '';
    const x = ((S.legal || {}).carta || {}).firmaE;
    return F.seccionHTML({ k: 'comp', dentro: true, titulo: 'Firma electrónica del representante legal', quien: 'el representante legal', desc: 'El representante legal lee la carta compromiso y la firma con el dedo, el lápiz o el mouse en este equipo (celular, tablet o computadora). Queda la constancia con su nombre, cargo, DPI, fecha, hora y código de integridad (firma electrónica simple, Decreto 47-2008); el PDF firmado se guarda en 00.5 y la carta queda como firmada.', firma: x, estado: '', puede: ed, ed, carpeta: '00.5' });
  }
  async function revisarComp(cn) {
    const x = ((S.legal || {}).carta || {}).firmaE, sec = cn.querySelector('[data-fir-sec][data-fir-k="comp"]'); if (!x || !sec) return;
    try { const F = await firmaMod(), t = await textoComp(); if (sec.isConnected) F.marcar(sec, F.estado(x, t)); }
    catch (e) { if (sec.isConnected && FX()) FX().marcar(sec, ''); }
  }
  const nombreComp = a => nombreDoc(a, 'carta') + ' Firmado.pdf';
  const pdfComp = (D, x) => D.html.replace(/^\s*/, '') + FX().constanciaHTML({ titulo: 'Carta compromiso', entidad: `${Z.a.entidad} · ${Z.a.anio}`, firma: x, auditor: x.por || '', constancia: FX().CONSTANCIA_CARTA });
  async function firmarComp(cn) {
    const F = await firmaMod(), a = Z.a;
    cn.querySelectorAll('[data-al-mw]').forEach(i => { S.mw[i.dataset.alMw] = i.value.trim(); });
    let D; try { D = await cartaDoc(); } catch (e) { A.aviso('No se pudo armar la carta compromiso: ' + (e.message || e), 8000); return; }
    if (D.faltan) { soltarDoc(D); A.aviso(`A la carta compromiso ${D.faltan === 1 ? 'le falta 1 dato' : 'le faltan ' + D.faltan + ' datos'} (salen como __________): llénalos en «Datos para los documentos» o en la vista previa antes de pedir la firma.`, 9000); return; }
    if (!(await guardar())) { soltarDoc(D); return; }
    const l0 = S.legal.carta || {}, ant = l0.firmaE, m = S.mw;
    const x = await F.pedir({ titulo: 'Firma · carta compromiso', documentoHTML: D.html, texto: D.texto, remota: true, constancia: F.CONSTANCIA_CARTA, firmante: { nombre: (ant && ant.nombre) || m.REP || '', cargo: (ant && ant.cargo) || m.CARGO || 'Representante legal', dpi: (ant && ant.dpi) || m.CUI || '' } });
    if (!x) { soltarDoc(D); return; }
    let t2 = null; try { t2 = Z.a && Z.a.id === a.id ? (Z.fcTxt = null, await textoComp()) : null; } catch (e) { t2 = null; }
    if (t2 !== D.texto) { soltarDoc(D); A.aviso('La carta compromiso cambió mientras la persona firmaba: la firma no se guardó. Vuelve a pedirla.', 9000); return; }
    const l = S.legal.carta = S.legal.carta || {}, antes = { f: l.firmaE, h: l.firmaEAnt, e: l.estado, ff: l.fecha_firma };
    if (l.firmaE) l.firmaEAnt = (l.firmaEAnt || []).concat([Object.assign({}, l.firmaE, { reemplazada: x.fecha })]);
    x.por = (A.S.yo && (A.S.yo.usuario || A.S.yo.nombre)) || A.iniciales(); l.firmaE = x;
    if (l.estado !== 'firmado') { l.estado = 'firmado'; l.fecha_firma = l.fecha_firma || hoy(); }
    if (!(await guardar())) { l.firmaE = antes.f; if (antes.h) l.firmaEAnt = antes.h; else delete l.firmaEAnt; l.estado = antes.e; l.fecha_firma = antes.ff; soltarDoc(D); return; }
    A.aviso(`Firmó ${x.nombre}. Guardando la carta compromiso firmada en 00.5…`, 5000);
    repintar();
    try { await guardarComp(cn, D); } finally { soltarDoc(D); }
  }
  async function guardarComp(cn, D0) {
    const F = await firmaMod(), a = Z.a, l = S.legal.carta || {}, x = l.firmaE; if (!x) return;
    const D = D0 || await cartaDoc();
    try {
      if (F.estado(x, D.texto) !== 'vigente') { A.aviso('La firma está desactualizada: pide que firme de nuevo antes de guardar el PDF.', 7000); return; }
      const r = await F.guardar({ a, sub: DIR_DOC.carta, nombre: nombreComp(a), html: pdfComp(D, x) }); if (!r) return;
      x.pdf = r; if (!l.archivo && r.ruta) l.archivo = Object.assign({}, r, { donde: r.dir === DIR_DOC.carta ? '00.5 Carta de encargo y contrato' : 'Originales' });
      if (await guardar()) { if (!r.demo) A.aviso('Carta compromiso firmada guardada en ' + (r.dir === DIR_DOC.carta ? '00.5 Carta de encargo y contrato' : 'Originales') + ': ' + r.nombre, 8000); repintar(); }
    } catch (e) { A.aviso('No se pudo guardar la carta firmada: ' + (e.message || e) + '. Puedes usar «Descargar constancia».', 9000); }
    finally { if (!D0) soltarDoc(D); }
  }
  async function bajarComp() {
    const F = await firmaMod(), x = (S.legal.carta || {}).firmaE; if (!x) return;
    const D = await cartaDoc();
    try { if (F.estado(x, D.texto) !== 'vigente') { A.aviso('La carta compromiso cambió después de firmar: pide que firme de nuevo.', 7000); return; } await F.descargar({ nombre: nombreComp(Z.a), html: pdfComp(D, x) }); }
    finally { soltarDoc(D); }
  }
  async function accComp(cn, acc, b) {
    if (b.disabled) return; b.disabled = true;
    try {
      const F = await firmaMod(), x = ((S.legal || {}).carta || {}).firmaE, ed = E().puedeEditar(Z.a);
      if (acc === 'firmar') await firmarComp(cn);
      else if (acc === 'remota') F.pedirRemota();
      else if (acc === 'guardar') await guardarComp(cn);
      else if (acc === 'bajar') await bajarComp();
      else if (acc === 'pdf') { if (x && x.pdf) verDoc(x.pdf); }
      else if (acc === 'ver' && x) F.verConstancia({ titulo: 'Constancia de firma · carta compromiso', firma: x, texto: await textoComp(), constancia: F.CONSTANCIA_CARTA, alDescargar: () => bajarComp(), alVerPdf: x.pdf && x.pdf.ruta ? () => verDoc(x.pdf) : null, alGuardar: ed ? () => guardarComp(cn) : null, guardarTxt: x.pdf ? 'Volver a guardar en 00.5' : 'Guardar el PDF firmado en 00.5', alFirmar: ed ? () => firmarComp(cn) : null });
    } catch (e) { A.aviso('No se pudo: ' + (e.message || e), 8000); }
    finally { if (b.isConnected) b.disabled = false; }
  }
  function iniciar(api) { A = api; }
  return { iniciar, pintar, precargar, avisos, htmlResumen, abrir, resumen, word, verDoc, pedirArchivo, _Z: Z, _S: () => S };

})();
