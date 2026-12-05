export function facilityState334(record,config,today){
 if(!record)return 'PENDIENTE';
 if(['NO_EFICAZ','PARCIAL'].includes(record.efficacy))return 'REQUIERE ACCIÓN';
 if(record.efficacy!=='EFICAZ'||record.implementation!=='IMPLEMENTADA'||!record.nextReview)return 'PENDIENTE';
 if(config&&(config.measure!==record.measure||config.implementation!=='IMPLEMENTADA'))return 'REVISAR CAMBIOS';
 if(record.nextReview<today)return 'VENCIDA';
 return 'VIGENTE';
}
export const incompatibility334=name=>{const n=name.toLowerCase();return n.includes('balanza')?'Pesaje ↔ operaciones con vibración, partículas o corrientes de aire':n.includes('metal')?'Absorción atómica ↔ actividades sensibles a vapores químicos':n.includes('micro')?'Siembra y material estéril ↔ material contaminado y descontaminación':n.includes('muestreo')?'Equipos limpios ↔ equipos retornados de campo':'Mediciones instrumentales / DBO₅ ↔ preparaciones que generan interferencias';};
