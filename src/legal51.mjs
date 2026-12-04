const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function saeDocumentKind(d){
 const t=norm(`${d.code||''} ${d.title||''}`);
 if(d.type!=='EXTERNO'||!d.fileStored||!/sae|acreditaci|len\s*05-003|ext-5-1-alcance/.test(t))return null;
 // Explicit legacy certificate code takes precedence over a combined title.
 if(norm(d.code).trim()==='ext-5-1-sae')return 'sae';
 if(norm(d.code).trim()==='ext-5-1-alcance')return 'alcance';
 if(/certificado/.test(t))return 'sae';
 if(/alcance/.test(t))return 'alcance';
 return null;
}
export function legalRows(items,documents){return items.map(item=>{const matches=documents.filter(d=>{if(d.type!=='EXTERNO'||!d.fileStored)return false;const t=norm(`${d.code||''} ${d.title||''}`);if(['sae','alcance'].includes(item.key))return saeDocumentKind(d)===item.key;if(item.key==='constitucion'&&/ampliaci|reforma|objeto social/.test(t))return false;return item.terms.some(term=>t.includes(norm(term)))});const linked=matches.filter(d=>(d.requirementIds||[]).includes('5.1'));return {...item,matches,linked,status:linked.length?'linked':matches.length?'available':'missing'}})}
