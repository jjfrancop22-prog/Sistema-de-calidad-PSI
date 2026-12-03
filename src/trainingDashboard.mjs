import {dossier} from './closure1503.mjs';
export const statusLabel=s=>({BORRADOR:'Borrador',PROGRAMADA:'Programada',PENDIENTE_EVALUACION:'En seguimiento',CERRADA:'Cerrada',CANCELADA:'Cancelada'}[s]||'Sin estado');
export const monthLabel=s=>/^\d{4}-\d{2}$/.test(s||'')?new Intl.DateTimeFormat('es-EC',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(s+'-01T00:00:00Z')):s||'—';
export function progress(course,results){const rows=course.closure?.rows||dossier(course,results.learning.find(x=>x.id===course.id),results.efficacy);return {total:rows.length,learning:rows.filter(x=>x.passed).length,evaluated:rows.filter(x=>x.efficacy!==null).length,approved:rows.filter(x=>x.ready).length};}
