import {bands,NMP_SCHEME,supportsScheme,evaluate} from './technical1506Engine.js';
const norm=x=>String(x??'').trim().normalize('NFC').toLowerCase().replace(/\s+/g,' ');
export function linkedCriterion(row,record,catalog){
 if(!record||record.status!=='CONFIRMADA'||!record.criterionVerified||record.personId!==row.personId||record.parameterId!==row.parameterId||!row.method||!row.matrix||!['method','matrix'].every(k=>norm(record[k])===norm(row[k])))throw Error('No se encontró evidencia MC1506 coincidente para este método y matriz.');
 const t=catalog?.techniques?.find(t=>t.id===record.techniqueId&&norm(t.name)===norm(row.technique));const p=t?.parameters?.find(p=>p.id===record.parameterId&&norm(p.name)===norm(row.parameter));
 const scheme=t?.id==='NMP'?NMP_SCHEME:p?.scheme;if(!p||!supportsScheme(scheme))throw Error('El catálogo vigente no contiene un criterio compatible para este parámetro.');
 const n=scheme===NMP_SCHEME;return {type:n?'Diferencia logarítmica':'Recuperación (%)',scheme,min:n?'0':String(bands[scheme][0]),max:n?'0.20':String(bands[scheme][7]),source:'MC1506 · catálogo revisión '+catalog.revision+' · '+row.sourceId,sourceId:row.sourceId,catalogRevision:catalog.revision,unit:record.unit||'',obtained:'',reference:'',value:'',evidence:'',na:false,linked:true};
}
export const CVR_SCHEME='CVR_DUPLICADOS_V1';
export function precisionControl(){return {type:'CVR (%)',scheme:CVR_SCHEME,min:'0',max:'10',source:'PSI · criterio institucional CVR ≤ 10 %',obtained:'',reference:'',value:'',evidence:'',na:false,linked:true};}
export function calculateLinked(c){if(c.scheme===CVR_SCHEME){const parse=x=>String(x??'').trim()?Number(String(x).replace(',','.')):NaN;const a=parse(c.obtained),b=parse(c.reference);const mean=a/2+b/2;const v=Number.isFinite(a)&&Number.isFinite(b)&&a>=0&&b>=0&&mean>0?Math.abs(a-b)/Math.SQRT2/mean*100:NaN;return {...c,value:Number.isFinite(v)?String(v):''};}const r=evaluate(c.scheme,c.obtained,c.reference);return {...c,value:r?String(r.kpi??r.recovery):''};}
