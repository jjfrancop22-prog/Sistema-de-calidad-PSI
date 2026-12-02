import {evaluate} from './annual1514.mjs';
import {evaluateEA} from './ea1514.mjs';
import {criticalQuality} from './quality1514.mjs';
export function integral(e,year){
 const r=evaluate(e), ea=evaluateEA(e.eaReview,year), s=e.supervisionReview;
 const rows=[['Desempeño laboral',10,r.performance,false],['Control de calidad',30,r.quality,false],['Supervisión técnica',40,s?.score??null,false],['EA/CIL',20,ea.score,ea.na]].map(([name,weight,score,na])=>({name,weight,score,na}));
 const total=rows.reduce((a,r)=>a+(r.na?0:r.weight),0);
 const complete=rows.every(r=>r.na||(typeof r.score==='number'&&Number.isFinite(r.score)&&r.score>=0&&r.score<=100));
 for(const r of rows){r.effective=r.na?0:r.weight*100/total;r.points=r.na?0:r.score==null?null:r.score*r.effective/100;}
 const score=complete?rows.reduce((a,r)=>a+r.points,0):null;
 const alerts=[criticalQuality(e.qualityReview)&&'Control de calidad: desviación pendiente o impacto potencial.',s?.alert&&'Supervisión: hallazgo crítico o decisión de seguimiento.',ea.critical&&'EA/CIL: resultado adverso sin cierre acreditado.'].filter(Boolean);
 const level=score===null?'Pendiente':score>=80?'Alta':score>=60?'Regular':'Deficiente';
 const recommendation=score===null?'Pendiente':alerts.length?'Requiere revisión de autorización':score>=80?'Competencia mantenida':score>=60?'Competencia mantenida con seguimiento':'Requiere reevaluación';
 return {rows,score,level,alerts,recommendation,complete};
}
