import {groups,coverageState,resourceState} from './coverage641.mjs';
export function summarize641(methods,latest,sources,gaps){
 const resources=groups.map(([key,label])=>{const rows=sources[key];return {key,label,total:rows?rows.length:null,available:rows?rows.filter(r=>resourceState(key,r)==='Disponible orientativo').length:null}});
 const coverage=methods.map(m=>({...m,state:m.pending?'Sin configurar':coverageState(latest.get(m.id),sources)}));
 const counts=Object.fromEntries(['Sin configurar','Por verificar','Con alertas','Disponibilidad orientativa'].map(s=>[s,coverage.filter(m=>m.state===s).length]));
 const open=gaps===null?null:gaps.filter(g=>g.status!=='CERRADA').length;
 const ready=resources.every(r=>r.total!==null)&&coverage.length>0&&counts['Disponibilidad orientativa']===coverage.length&&open===0;
 return {resources,coverage,counts,open,closed:gaps===null?null:gaps.length-open,decision:ready?'Listo para revisión técnica':'Pendiente de revisión y evidencias'};
}
