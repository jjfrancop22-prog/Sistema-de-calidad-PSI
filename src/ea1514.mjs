export const emptyEA=()=>({mode:'PENDIENTE',reason:'',rows:[]});
export const outcomes={SATISFACTORIO:100,CUESTIONABLE:50,NO_SATISFACTORIO:0};
export function evaluateEA(v,year){
 const rows=v?.rows||[];
 const critical=rows.some(r=>['CUESTIONABLE','NO_SATISFACTORIO'].includes(r.result)&&(!r.action?.trim()||r.closed!=='SI'));
 if(v?.mode==='NA')return {score:null,na:!!v.reason?.trim()&&!rows.length,critical};
 const valid=v?.mode==='APLICA'&&rows.length>0&&rows.every(r=>r.reference?.trim()&&r.activity?.trim()&&r.date?.startsWith(`${year}-`)&&Object.hasOwn(outcomes,r.result)&&r.participation?.trim()&&(!['CUESTIONABLE','NO_SATISFACTORIO'].includes(r.result)||r.action?.trim()))&&new Set(rows.map(r=>(r.reference||'').trim().toLowerCase())).size===rows.length;
 return {score:valid?rows.reduce((s,r)=>s+outcomes[r.result],0)/rows.length:null,na:false,critical};
}
