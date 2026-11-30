// Shared by browser and FEI server. Legacy binary evaluations retain their original scale.
export function fieldScore(rows, graded=false){
 const points={YES:5,NO:1,'5':5,'4':4,'3':3,'2':2,'1':1};
 const applicable=rows.filter(r=>r.answer!=='NA');
 const complete=applicable.length>0&&rows.every(r=>String(r.label||'').trim()&&(r.answer==='NA'?String(r.reason||'').trim():graded?['1','2','3','4','5'].includes(r.answer):['YES','NO'].includes(r.answer)));
 const mean=applicable.length?applicable.reduce((s,r)=>s+(points[r.answer]||0),0)/applicable.length:0;
 const pct=graded?mean*20:applicable.length?100*applicable.filter(r=>r.answer==='YES').length/applicable.length:0;
 const criticalFail=rows.some(r=>r.critical&&(graded?['1','2','3'].includes(r.answer):r.answer==='NO'));
 const grade=graded?Math.round(mean*100)/100:pct===100?5:pct>=95?4:pct>=90?3:pct>=80?2:1;
 return {complete:!!complete,pct,grade,pass:!!complete&&!criticalFail&&(graded?mean>=4:pct>=90),criticalFail};
}
