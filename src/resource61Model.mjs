export const sameEdition=(a,b)=>a!=null&&b!=null&&String(a).trim()===String(b).trim();
export function approvedEdition(d){return d.approvalVersion||(d.approvalStatus==='APPROVED'?d.version:null)||null;}
export function resourceDocuments(items,target,code){return items.filter(d=>(code&&String(d.code).toUpperCase().replace(/[^A-Z0-9]/g,'')===code)||(d.requirementIds||[]).includes(target));}
export function resourceState(docs){return docs.some(d=>approvedEdition(d))?'Aprobación registrada':docs.length?'Vinculado · pendiente':'Por vincular';}
