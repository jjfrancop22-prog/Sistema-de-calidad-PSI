export function communicationStatus(d, source, key){
 const a=source.diff[key], c=source.changes['doc_'+d.id+'_'+String(d.version||'')];
 const sent=source.acts.some(x=>x.documentId===d.id&&String(x.documentVersion)===String(d.version)&&x.status==='SENT');
 const diffusion=a?.decision==='NOT_REQUIRED'?'No requiere':a?.decision==='REQUIRED'?(sent?'Difundido':source.partial.acts?'Sin verificar':'Pendiente'):source.partial.diff?'Sin verificar':'Por evaluar';
 const impact=c?.impact===true?'Requiere gestión':c?.impact===false?'Sin gestión adicional':source.partial.changes?'Sin verificar':'Por evaluar';
 return {diffusion,impact};
}
