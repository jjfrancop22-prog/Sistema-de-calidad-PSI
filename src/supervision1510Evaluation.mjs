export function evaluate(activities=[],controls=[],requirePrecision=false,requireLinked=true){
 const active=activities.filter(a=>!a.excluded), applicable=active.filter(a=>['OK','OM','NC'].includes(a.result));
 const technical=applicable.length?100*applicable.reduce((s,a)=>s+({OK:1,OM:.5,NC:0}[a.result]),0)/applicable.length:null;
 const complete=active.length>0&&activities.every(a=>a.excluded?!!a.exclusionReason?.trim():['OK','OM','NC','N/A'].includes(a.result)&&(!['N/A','OM','NC'].includes(a.result)||a.evidence?.trim()));
 const groups=[{label:'Supervisión técnica',weight:60,value:technical}];
 const precision=controls.filter(c=>/CVR|logarítmica|duplicado/i.test(c.type||'')), other=controls.filter(c=>!precision.includes(c));
 for(const [label,list,required] of [['Precisión',precision,requirePrecision],['Exactitud / otros controles',other,false]]){const applicable=list.filter(c=>controlResult(c)!=='No aplica');if(applicable.length||required&&!list.length)groups.push({label,weight:20,value:applicable.length&&applicable.every(c=>['Conforme','Fuera de límite'].includes(controlResult(c)))?applicable.reduce((sum,c)=>sum+controlScore(c),0)/applicable.length:null});}
 const total=groups.reduce((s,g)=>s+g.weight,0);groups.forEach(g=>{g.weight=100*g.weight/total;g.points=g.value===null?null:g.value*g.weight/100;});
 const score=groups.some(g=>g.points===null)?null:groups.reduce((s,g)=>s+g.points,0);
 const results=controls.map(controlResult), critical=active.some(a=>a.result==='NC'&&a.critical), failed=results.includes('Fuera de límite');
 const ready=complete&&score!==null&&controls.length>0&&(!requireLinked||controls.some(c=>c.linked&&c.scheme!=='CVR_DUPLICADOS_V1'))&&(!requirePrecision||precision.some(c=>c.scheme==='CVR_DUPLICADOS_V1'))&&results.every(r=>['Conforme','Fuera de límite','No aplica'].includes(r));
 const recommendation=!ready?'Pendiente':critical||score<75?'No satisfactoria':failed||score<90||active.some(a=>a.result==='NC')?'Requiere seguimiento':score<95||active.some(a=>a.result==='OM')||activities.some(a=>a.excluded&&a.critical)?'Satisfactoria con observaciones':'Satisfactoria';
 return {scoringVersion:"137",score,technical,groups,ready,recommendation,foundation:ready?`Evaluación integral ${score.toFixed(2)} %. ${groups.map(g=>g.label+': '+g.points.toFixed(2)+'/'+g.weight.toFixed(2)).join('; ')}. ${results.filter(r=>r==='Fuera de límite').length} controles fuera de límite. ${activities.filter(a=>a.excluded).length} actividades excluidas. Recomendación: ${recommendation}.`:'Complete actividades y controles obligatorios.'};
}
export function controlResult(c){if(c.na)return c.evidence?.trim()?'No aplica':'Pendiente';if(!c.source?.trim()||!c.value?.trim()||(!c.min?.trim()&&!c.max?.trim()))return 'Pendiente';const v=Number(c.value),lo=c.min?.trim()?Number(c.min):-Infinity,hi=c.max?.trim()?Number(c.max):Infinity;if(!Number.isFinite(v)||Number.isNaN(lo)||Number.isNaN(hi)||lo>hi)return 'Pendiente';return v>=lo&&(c.scheme==='KPI_LOG10_DUPLICADOS_V1'?v<hi:v<=hi)?'Conforme':'Fuera de límite';}
export function options(technique){const t=technique.toLowerCase();return t.includes('probable')?['Diferencia logarítmica','Control microbiológico']:t.includes('electrom')?['Verificación instrumental','Diferencia absoluta']:t.includes('gravim')?['Diferencia entre duplicados','CVR (%)']:['Recuperación (%)','CVR (%)','Diferencia absoluta'];}

export function controlScore(c){
 if(controlResult(c)!=='Conforme')return 0;
 const v=Number(c.value),lo=Number(c.min),hi=Number(c.max);
 if(c.scheme==='KPI_LOG10_DUPLICADOS_V1')return v<0.10?100:v<0.15?90:80;
 let ratio;
 if(c.scheme==='CVR_DUPLICADOS_V1')ratio=v/10;
 else if(/recuperaci[oó]n/i.test(c.type||'')&&lo<100&&hi>100)ratio=v<100?(100-v)/(100-lo):(v-100)/(hi-100);
 else return 100;
 return 100-10*Math.max(0,Math.min(4,Math.ceil(ratio*5-1e-10)-1));
}
