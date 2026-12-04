export function evaluateCompetence(groups, checks, activity){
 const applicable=groups.filter(g=>checks[g.key]?.assessment!=='No aplica');
 const verified=applicable.filter(g=>!g.error&&g.rows.length&&checks[g.key]?.assessment==='Suficiente'&&(g.key!=='deviations'||!!checks[g.key]?.note?.trim()));
 const unresolved=applicable.filter(g=>!verified.includes(g));
 const excluded=groups.filter(g=>checks[g.key]?.assessment==='No aplica');
 const invalid=excluded.filter(g=>!checks[g.key]?.note?.trim()||['profile','functions','deviations'].includes(g.key));
 const insufficient=unresolved.some(g=>checks[g.key]?.assessment==='Insuficiente');
 const complete=applicable.length>0&&!unresolved.length&&!invalid.length;
 const describe=g=>`${g.source} (${g.label})${['skills','knowledge'].includes(g.key)&&g.rows.length===1?`: ${g.rows[0].result?.grade??(typeof g.rows[0].result==='number'?g.rows[0].result:'—')}/5`:''}`;
 const reason=[`Alcance: ${activity||'por definir'}.`,verified.length?`Evidencias valoradas como suficientes: ${verified.map(describe).join('; ')}.`:'No existen evidencias valoradas como suficientes.',unresolved.length?`Por resolver: ${unresolved.map(g=>`${g.label} (${g.error?'error de consulta':checks[g.key]?.assessment||'Pendiente'})`).join('; ')}.`:'',excluded.length?`Exclusiones declaradas: ${excluded.map(g=>`${g.label}: ${checks[g.key]?.note||'sin justificar'}`).join('; ')}.`:'',invalid.length?'Existen exclusiones que requieren corrección.':''].filter(Boolean).join('\n');
 const actions=complete?'Mantener la competencia mediante seguimiento del desempeño y actualización de conocimientos conforme al procedimiento vigente.':`Resolver y documentar: ${[...unresolved,...invalid].map(g=>g.label).join('; ')||'alcance y evidencias aplicables'}. Reevaluar la suficiencia antes del cierre.`;
 return {complete,reason,actions,suggestion:insufficient?'Competencia no demostrada':complete?'Competencia demostrada':'Competencia en proceso de demostración'};
}
