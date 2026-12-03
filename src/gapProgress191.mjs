// Exact links only; collective source must match the person and a confirmed gap.
export function gapProgress(g,courses,learning,efficacy){
 return courses.filter(c=>c.status!=='CANCELADA'&&c.participants?.some(p=>p.id===g.personId)&&c.sources?.some(s=>s.gapIds?.includes(g.id)||s.key==='gap:'+g.id||(g.origin==='MANUAL'&&s.key==='collective:'+g.sourceId))).map(c=>{
 const l=learning.find(x=>x.id===c.id)?.results?.[g.personId]?.result;
 const e=efficacy.find(x=>x.trainingId===c.id&&x.personId===g.personId);
 const executed=Boolean(c.executed&&c.evidence&&Number(c.actualHours)>0);
 const approved=Boolean(e?.status==='EVALUADO'&&e.signature&&e.approval);
 const ready=executed&&l?.passed===true&&approved&&e.result?.decision==='EFICAZ';
 return {id:c.id,code:c.code,title:c.title,executed,learning:l,efficacy:e,approved,ready};
 });
}
