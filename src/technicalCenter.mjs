import {buildMatrix} from './authorizationMatrixEngine.mjs';
const norm=x=>String(x??'').normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ');
export function technicalRows(person,data,year,now=Date.now()){
 const own=k=>(data[k]||[]).filter(r=>r.personId===person.id), rows=new Map();
 const add=(kind,a,k,r)=>{const parts=[kind,a.activity,a.method,a.matrix,a.equipment];const complete=parts.slice(1,4).every(x=>norm(x));const key=JSON.stringify(parts.map(norm))+(complete?'':`:${k}:${r.id}:${a.id||''}`);if(!rows.has(key))rows.set(key,{key,...a,kind,complete,lab:[],field:[],supervision:[],authorization:[],gaps:[]});rows.get(key)[k].push(r);};
 for(const r of own('MC1506'))add('Laboratorio',{activity:r.parameterName,method:r.method,matrix:r.matrix},'lab',r);
 for(const r of own('MC1506C'))for(const a of r.results||[])add('Campo',{id:a.id,activity:a.name||a.label,method:a.method,matrix:a.matrix,equipment:a.equipmentCode},'field',{...r,activityResult:a});
 for(const r of own('MC1510')){const kind='Laboratorio';add(kind,{activity:r.parameter,method:r.method,matrix:r.matrix},'supervision',r);}
 for(const g of buildMatrix([person],own('MC1505'),now).groups)for(const a of g.cells[person.id]||[]){if(!['Laboratorio','Campo'].includes(a.activity.category))continue;add(a.activity.category,{...a.activity,equipment:a.activity.equipment},'authorization',a);}
 const gaps=own('MC1518').filter(r=>!['CERRADA','CANCELADA'].includes(r.status));
 for(const row of rows.values()){const ids=new Set([...row.lab,...row.field,...row.supervision].map(r=>r.id));row.gaps=gaps.filter(g=>g.sourceId&&ids.has(g.sourceId));}
 return [...rows.values()].sort((a,b)=>String(a.activity).localeCompare(String(b.activity),'es'));
}
