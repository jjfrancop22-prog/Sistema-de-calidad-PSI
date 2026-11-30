const institutional=[
['Imparcialidad','Si identifica un conflicto de interés relacionado con su trabajo, ¿qué debe hacer?','Comunicarlo y gestionar el riesgo antes de continuar','Ignorarlo si no hay quejas','Esperar a la auditoría','Ocultarlo al cliente',true],
['Confidencialidad','¿Cómo debe manejar información confidencial del cliente?','Restringir el acceso y divulgar solo cuando esté autorizado o legalmente requerido','Compartirla con cualquier compañero','Publicarla sin autorización','Usar cuentas personales para difundirla',true],
['Documentación','Antes de aplicar un procedimiento, ¿qué debe verificar?','Que sea la versión vigente y aplicable','Que sea la copia más antigua','Que tenga muchas páginas','Que otro trabajador lo recuerde',false],
['Registros','¿Cómo debe corregirse un registro de trabajo?','Conservar la trazabilidad de la modificación según el procedimiento','Borrar toda evidencia anterior','Cambiarlo sin identificar al responsable','Reemplazarlo por un registro inventado',true],
['Desviaciones','¿Qué corresponde al detectar una desviación que afecta el trabajo?','Comunicarla y aplicar el procedimiento correspondiente','Continuar sin informar','Ocultar el resultado','Esperar al cierre anual',true]];
export function suggestQuestions(role,profile){
 const make=(r,block,topic,source)=>({topic,source,prompt:r[1],options:r.slice(2,6),correct:0,block,roles:block==='INSTITUCIONAL'?[]:[role],difficulty:'MEDIA',critical:r[6],status:'BORRADOR'});
 const base=institutional.map(r=>make(r,'INSTITUCIONAL',r[0],'SGC PSI · verificar procedimiento vigente'));
 if(!role||profile?.status!=='APROBADO'||!profile.knowledge?.trim())return base;
 const topics=[...new Set(profile.knowledge.split(/\n|;/).map(s=>s.replace(/^\s*[-•\d.)]+\s*/, '').trim()).filter(Boolean))].slice(0,20);
 for(const raw of topics){const t=raw.slice(0,240), ref='MC1507 · revisión '+(profile.revision||'por verificar');
 base.push(make([t,`Respecto al requisito «${t}», ¿cómo debe demostrar que puede aplicarlo en su cargo?`,'Aplicar el procedimiento vigente y presentar evidencia verificable','Declarar que lo conoce sin evidencia','Usar instrucciones obsoletas','Delegarlo sin verificar responsabilidades',false],'CARGO',t,ref));
 base.push(make([t,`Durante una actividad relacionada con «${t}», detecta una condición no prevista. ¿Cómo procede?`,'Evaluar la desviación, comunicarla y seguir las instrucciones autorizadas','Continuar sin registrar la condición','Modificar el criterio sin autorización','Eliminar la evidencia de la desviación',true],'CASO',t,ref));}
 return base;
}
