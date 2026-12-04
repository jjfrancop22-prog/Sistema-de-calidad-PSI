export const isCurrentApproval=d=>d.approvalStatus==='APPROVED'&&String(d.approvalVersion||d.version)===String(d.version);
export function governanceRows(clauses, documents, people, links){
 return clauses.map(([id,title,description])=>{
 const docs=documents.filter(d=>(d.requirementIds||[]).includes(id));
 const assigned=links===null?null:links.filter(l=>l.active===true&&l.targetType==='REQUIREMENT'&&l.targetId===id);
 const names=assigned===null||people===null?null:[...new Set(assigned.map(l=>people.find(p=>p.id===l.personId&&p.active!==false)?.name).filter(Boolean))];
 return {id,title,description,docs,names,approved:docs.filter(d=>isCurrentApproval(d)).length};
 });
}
export function editionStatus(d,diff,changes,acts,key){
 const a=diff[key], c=changes['doc_'+d.id+'_'+String(d.version||'')];
 const sent=acts.some(x=>x.documentId===d.id&&String(x.documentVersion)===String(d.version)&&x.status==='SENT');
 return {diffusion:!a?'Sin evaluación localizada':a.decision==='NOT_REQUIRED'?'No requiere':a.decision==='REQUIRED'?(sent?'Difundido':'Requiere difusión'):'Sin evaluación localizada',impact:!c?'Sin evaluación localizada':c.impact===true?'Requiere gestión':c.impact===false?'Sin gestión adicional':'Sin evaluación localizada'};
}
