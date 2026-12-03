export const criteria=['Competencia y preparación del facilitador','Metodología y participación','Puntualidad y aprovechamiento del tiempo','Utilidad del contenido','Duración apropiada','Cumplimiento del contenido pactado'];
export function assess(scores){if(!Array.isArray(scores)||scores.length!==6||scores.some(n=>!Number.isInteger(n)||n<1||n>4))throw Error('Complete las seis valoraciones de 1 a 4.');const total=scores.reduce((a,b)=>a+b,0);return {total,decision:total>=18?'Aceptado':total>=12?'Condicionado':'No aceptado'};}
export const providerContent=r=>({year:r.year,trainingId:r.trainingId,code:r.code,title:r.title,provider:r.provider,executed:r.executed,scores:r.scores,total:r.total,decision:r.decision,observations:r.observations,complement:r.complement,...(r.breachAnswers!==undefined?{breachAnswers:r.breachAnswers,date:r.date,duration:r.duration,...(r.trace!==undefined?{trace:r.trace}: {})}: {})});

export function trace1512(course,gaps=[],collectives=[]){
 const sources=course.sources||[], ids=new Set(sources.flatMap(s=>s.gapIds||[])), linked=new Set(sources.filter(s=>s.key?.startsWith('collective:')).map(s=>s.key.slice(11)));
 const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const words=v=>new Set(norm(v).split(' ').filter(w=>w.length>3));
 const target=words([course.title,course.competence].join(' '));
 const matches=collectives.filter(c=>{const w=words([c.session?.activity,c.session?.expected,c.session?.training].join(' '));return linked.has(c.id)||(w.size>=3&&[...w].filter(x=>target.has(x)).length/w.size>=0.65);});
 const confirmed=gaps.filter(g=>['CONFIRMADA','EN_TRATAMIENTO','POR_VERIFICAR','CERRADA'].includes(g.status)&&(ids.has(g.id)||linked.has(g.sourceId)));
 return {confirmed:confirmed.map(g=>({id:g.id,code:g.code||g.id,status:g.status})),analyses:matches.map(c=>({id:c.id,code:c.session?.code||c.id,status:c.status||'Sin estado',title:c.session?.activity||'',linked:linked.has(c.id)}))};
}
export function foundation1512(scores){const r=assess(scores);return `El proveedor obtuvo ${r.total}/24 puntos (${(r.total/24*100).toFixed(2)} %). Decisión: ${r.decision.toUpperCase()}. `+[4,3,2,1].map(n=>{const c=criteria.filter((_,i)=>scores[i]===n);return c.length?`${['','Debilidades que requieren atención','Aspectos susceptibles de mejora','Desempeño satisfactorio','Fortalezas'][n]}: ${c.join('; ')}.`:''}).filter(Boolean).join(' ')+(scores.every(n=>n>1)?' No se identificaron criterios deficientes.':'');}
