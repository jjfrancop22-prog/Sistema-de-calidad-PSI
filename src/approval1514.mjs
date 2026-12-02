export const canonical=v=>JSON.stringify(v,(_,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,x[k]])):x);
export const content1514=v=>({personId:v.personId,personName:v.personName,position:v.position,year:v.year,startDate:v.startDate,endDate:v.endDate,revision145:v.revision145,evidence145:v.evidence145});
