export function competenceIndicators(rows,now=Date.now()){
 const count=(code,predicate)=>{const r=rows?.filter(x=>x.code===code);return !r?.length||r.some(x=>x.error)?null:r.flatMap(x=>x.records||[]).filter(predicate).length};
 return [
 {label:'Brechas abiertas',value:count('MC1518',r=>!!r.status&&!['CERRADA','CANCELADA'].includes(r.status)),section:'6.2.5',tab:'gaps'},
 {label:'Determinaciones favorables',value:count('MC1520',r=>r.status==='APROBADO'&&!!r.approval?.sha256&&r.decision==='Competencia demostrada'),section:'6.2.3',tab:'determination'},
 {label:'Autorizaciones vigentes',value:count('MC1505',r=>r.status==='AUTORIZADO'&&!!r.approval?.sha256&&Date.parse(r.validUntil)>now),section:'6.2.6',tab:''},
 {label:'Supervisiones registradas',value:count('MC1510',()=>true),section:'6.2.5',tab:'supervision'}];
}
