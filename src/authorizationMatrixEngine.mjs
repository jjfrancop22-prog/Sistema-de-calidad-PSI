const norm=v=>String(v??'').normalize('NFC').trim().replace(/\s+/g,' ').toLowerCase();
export const keyFor=a=>JSON.stringify([a.category,a.activity,a.method,a.matrix,a.power,a.equipment].map(norm));
export function buildMatrix(items,rows,now=Date.now()){
 const people=items.filter(p=>p.active!==false), groups=new Map();
 for(const p of people){const records=rows.filter(r=>r.personId===p.id), active=records.filter(r=>r.approval&&['AUTORIZADO','SUSPENDIDO','SUSPENDIDO_PARCIAL'].includes(r.status)), valid=active.filter(r=>Date.parse(r.validUntil)>now);
 for(const r of records){if(r.status!=='BORRADOR'&&!active.includes(r))continue;
 for(const a of r.activities||[]){const key=keyFor(a);if(!groups.has(key))groups.set(key,{key,activity:a,cells:{}});const cell=groups.get(key).cells[p.id]??=[];groups.get(key).cells[p.id]=cell;
 let status=r.status==='BORRADOR'?'BORRADOR':!Number.isFinite(Date.parse(r.validUntil))?'REVISAR':Date.parse(r.validUntil)<=now?'VENCIDO':valid.length>1?'REVISAR':r.status==='SUSPENDIDO'||(r.suspendedActivityIds||[]).includes(a.id)?'SUSPENDIDO':!a.scope?.trim()?'REVISAR':'VIGENTE';
 cell.push({status,record:r,activity:a});}}
 }
 const rank={VIGENTE:6,REVISAR:5,SUSPENDIDO:4,VENCIDO:3,BORRADOR:2};
 for(const g of groups.values())for(const cell of Object.values(g.cells))cell.sort((a,b)=>rank[b.status]-rank[a.status]);
 return {people,groups:[...groups.values()].sort((a,b)=>String(a.activity.activity).localeCompare(String(b.activity.activity),'es'))};
}
