const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/\s+/g,' ');
export const latest=(rows)=>[...rows].sort((a,b)=>String(b.approval?.signedAt||b.date||b.createdAt?.toDate?.()?.toISOString()||'').localeCompare(String(a.approval?.signedAt||a.date||a.createdAt?.toDate?.()?.toISOString()||''))||(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));
export function candidates(functions,lab,field,position=""){
 const out=[];const seen=new Set();
 function add(x){const key=[x.category,x.activity,x.method,x.matrix,x.power].map(norm).join('|');if(seen.has(key))return;seen.add(key);out.push({...x,id:key,activity:x.displayActivity||x.activity});}
 for(const x of institutionalCatalog)add({...x,category:x.requirement.startsWith('6.2.6')?'Normativa':x.group,source:'Catálogo institucional',sourceId:x.id,sourceRevision:1,evidence:'',eligible:false,manual:true,suggested:matchesRole(x,position),reviewReason:'Verificar alcance y evidencia individual.'});
 for(const r of latest(lab.filter(r=>r.status==='CONFIRMADA')))add({category:'Laboratorio',activity:r.parameterName||r.techniqueName||'Ensayo',method:r.method||'',matrix:r.matrix||'',equipment:'',power:'Ejecutar',conditions:'',source:'MC1506',sourceId:r.id,sourceRevision:r.revision||0,evidence:`MC1506 · ${r.date||''} · ${r.worksheet||''} · ${r.result?.score??'—'}/5`,eligible:!!(r.criterionVerified&&r.result?.complies&&r.result?.score>=3&&r.method&&r.matrix)});
 for(const r of latest(field))for(const a of r.results||[])add({category:'Campo',activity:a.name||'Actividad de campo',method:a.method||'',matrix:a.matrix||'',equipment:a.equipmentCode||'',power:'Ejecutar',conditions:'',source:'MC1506',sourceId:r.id,sourceRevision:r.scopeRevision||0,evidence:`MC1506 · ${r.date||''} · OT ${r.ot||''} · ${r.evidence||''} · criterio provisional`,eligible:false});
 return out;
}

const Q='calidad|gerente de laboratorio|jefe de laboratorio|jefe tecnico|jefe de analisis|coordinador tecnico';
const L='analista|jefe de laboratorio|jefe de analisis';
const F='asistente tecnico de campo|asistente tecnico de operaciones|jefe tecnico|coordinador tecnico|jefe de laboratorio';
const labels=["Evaluar certificados de calibración y trazabilidad metrológica", "Determinar la conformidad metrológica y aptitud de uso de equipos", "Ejecutar verificaciones intermedias de equipos de medición", "Evaluar resultados de verificaciones intermedias de equipos", "Evaluar deriva metrológica e intervalos de calibración", "Elaborar cartas de control para el seguimiento analítico", "Evaluar tendencias y comportamiento estadístico de cartas de control", "Evaluar resultados de ensayos de aptitud y comparaciones interlaboratorios", "Evaluar el cumplimiento de criterios de control de calidad analítico", "Desarrollar métodos de ensayo para el uso previsto", "Modificar métodos de ensayo y evaluar los cambios técnicos", "Verificar el desempeño de métodos de ensayo", "Validar métodos de ensayo para su aplicación prevista", "Evaluar estudios de verificación y validación de métodos de ensayo", "Elaborar modelos y estimaciones de incertidumbre de medición", "Revisar cálculos y presupuestos de incertidumbre de medición", "Analizar resultados de ensayo y sus controles técnicos", "Emitir declaraciones de conformidad aplicando reglas de decisión establecidas", "Emitir opiniones e interpretaciones técnicas de resultados de ensayo", "Informar resultados de ensayo conforme a los requisitos aplicables", "Revisar resultados de ensayo y registros técnicos de respaldo", "Autorizar resultados de ensayo para su emisión", "Preservar y transportar muestras conforme a requisitos técnicos", "Revisar registros de cadena de custodia y trazabilidad de muestras", "Evaluar la aceptación de muestras según criterios establecidos", "Revisar registros técnicos de muestreo y mediciones de campo", "Evaluar y determinar la competencia técnica del personal", "Supervisar la ejecución de ensayos, muestreos y mediciones ambientales", "Revisar requisitos técnicos de solicitudes, ofertas y contratos", "Ejecutar mantenimiento preventivo interno de equipos del laboratorio", "Ejecutar mantenimiento correctivo interno de equipos del laboratorio", "Verificar el funcionamiento de equipos después del mantenimiento"];
const scopeHints=["Equipos y magnitudes de medición evaluados", "Equipos y criterios metrológicos aplicables", "Equipos y procedimientos de verificación evaluados", "Equipos y criterios de aceptación evaluados", "Equipos con historial metrológico disponible", "Métodos y controles analíticos evaluados", "Métodos y cartas de control evaluados", "Programas y parámetros evaluados", "Métodos y controles analíticos evaluados", "Métodos y matrices específicos", "Métodos y matrices específicos", "Métodos y matrices específicos", "Métodos y matrices específicos", "Métodos y estudios técnicos evaluados", "Métodos y modelos de medición evaluados", "Métodos y presupuestos de incertidumbre evaluados", "Métodos y parámetros evaluados", "Parámetros, especificaciones y reglas de decisión", "Métodos y áreas técnicas evaluados", "Tipos de informes y métodos evaluados", "Métodos y tipos de resultados evaluados", "Métodos y tipos de informes autorizables", "Matrices y condiciones de conservación evaluadas", "Matrices y registros de custodia aplicables", "Matrices y criterios de recepción aplicables", "Tipos de muestreo y mediciones evaluados", "Cargos y actividades técnicas evaluados", "Métodos y actividades de supervisión evaluados", "Servicios y requisitos técnicos evaluados", "Equipos y procedimientos de mantenimiento preventivo interno evaluados", "Equipos e intervenciones correctivas de competencia demostrada", "Equipos intervenidos y criterios de funcionamiento establecidos"];
export const institutionalCatalog=[
['Metrología','Revisar certificados de calibración','6.4 / 6.5','Revisar resultados',Q],
['Metrología','Determinar aptitud metrológica de equipos','6.4','Analizar resultados',Q],
['Metrología','Ejecutar verificaciones intermedias','6.4.10','Ejecutar',L+'|'+F],
['Metrología','Evaluar verificaciones intermedias','6.4.10','Analizar resultados',Q],
['Metrología','Evaluar deriva e intervalos de calibración','6.4','Analizar resultados',Q],
['Validez','Elaborar cartas de control','7.7','Ejecutar',L+'|'+Q],
['Validez','Analizar e interpretar cartas de control','7.7','Analizar resultados',L+'|'+Q],
['Validez','Evaluar ensayos de aptitud e intercomparaciones','7.7.2','Analizar resultados',Q],
['Validez','Evaluar controles de calidad analíticos','7.7','Analizar resultados',L+'|'+Q],
['Métodos','Desarrollar métodos','6.2.6 a)','Desarrollar métodos',L+'|'+Q],
['Métodos','Modificar métodos','6.2.6 a)','Modificar métodos',L+'|'+Q],
['Métodos','Verificar métodos','6.2.6 a)','Verificar métodos',L+'|'+Q],
['Métodos','Validar métodos','6.2.6 a)','Validar métodos',L+'|'+Q],
['Métodos','Revisar verificaciones y validaciones de métodos','7.2','Revisar resultados',Q],
['Incertidumbre','Estimar incertidumbre de medición','7.6','Ejecutar',L+'|'+Q],
['Incertidumbre','Revisar estimaciones de incertidumbre','7.6','Analizar resultados',Q],
['Resultados','Analizar resultados de ensayo','6.2.6 b)','Analizar resultados',L+'|'+Q],
['Resultados','Emitir declaraciones de conformidad','6.2.6 b)','Declaraciones de conformidad',Q],
['Resultados','Emitir opiniones e interpretaciones','6.2.6 b)','Opiniones e interpretaciones',Q],
['Resultados','Informar resultados','6.2.6 c)','Informar resultados',L+'|'+Q],
['Resultados','Revisar resultados','6.2.6 c)','Revisar resultados',Q],
['Resultados','Autorizar resultados','6.2.6 c)','Autorizar resultados',Q],
['Muestras','Preservar y transportar muestras','7.4','Ejecutar',F],
['Muestras','Revisar cadenas de custodia','7.4','Ejecutar',F+'|'+L],
['Muestras','Evaluar aceptación de muestras','7.4','Ejecutar',L+'|'+F],
['Campo','Revisar registros técnicos de campo','7.3 / 7.5','Revisar resultados',Q+'|'+F],
['Competencia','Evaluar competencia técnica del personal','6.2.5','Ejecutar',Q],
['Competencia','Supervisar actividades técnicas específicas','6.2.5','Ejecutar',Q],
['Comercial','Revisar requisitos técnicos de solicitudes y contratos','7.1','Ejecutar','comercial|cotizacion|'+Q],
['Metrología','Ejecutar mantenimiento preventivo interno de equipos','6.4.3','Ejecutar',L+'|'+F+'|'+Q],
['Metrología','Ejecutar mantenimiento correctivo interno de equipos','6.4.9','Ejecutar',L+'|'+F+'|'+Q],
['Metrología','Verificar funcionamiento después del mantenimiento','6.4.4','Ejecutar',L+'|'+F+'|'+Q],
].map(([group,activity,requirement,power,roles],i)=>({id:'institutional-'+(i+1),group,activity,displayActivity:labels[i],scopeHint:scopeHints[i],requirement,power,roles,method:'',matrix:'',equipment:'',conditions:''}));
export const matchesRole=(x,position)=>x.roles.split('|').some(r=>norm(position).includes(r));

export const activitySection=x=>x.source==='MC1506'?'technical':x.category==='Normativa'||String(x.requirement||'').startsWith('6.2.6')?'normative':'other';
