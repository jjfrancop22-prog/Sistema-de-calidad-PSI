export const motives=['Periódica','Inicial','Reevaluación','Ampliación','Extraordinaria'];
export function fieldClosure(plan){
 const evaluated=plan.filter(a=>a.date&&Number.isFinite(a.grade));
 const average=evaluated.length?evaluated.reduce((n,a)=>n+a.grade,0)/evaluated.length:null;
 const category=average===null?'—':average>=4?'A':average>=3.5?'B':average>=3?'C':average>=2.5?'D':'E';
 const gaps=plan.filter(a=>!a.pass).map(a=>({activity:a.name,reason:!a.date?'Pendiente de evaluación':a.criticalFail?'Incumplimiento crítico':'Resultado no conforme',followup:'MC1513',training:'MC1518'}));
 const ready=plan.length>0&&!gaps.length;
 return {average,category,gaps,ready,conclusion:ready?'Todas las actividades asignadas presentan resultados conformes. Expediente apto para revisión y aprobación de Calidad.':'Existen actividades pendientes o no conformes. Completar evaluación o reevaluación antes del cierre.'};
}
