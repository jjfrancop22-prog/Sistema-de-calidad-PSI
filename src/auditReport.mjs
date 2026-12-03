// Read-only report, not a controlled record or compliance decision.
export function auditReport({person,year,updated,rows}) {
 const clean=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\x20-\x7e]/g,'-');
 const esc=v=>clean(v).replace(/([\\()])/g,'\\$1');
 const pages=[];let lines=[],y=0;
 const text=(v,size=10,b=false)=>{lines.push(`BT /${b?'F2':'F1'} ${size} Tf 42 ${y} Td (${esc(v)}) Tj ET`);y-=size+6};
 const page=()=>{if(lines.length)pages.push(lines);lines=['0.10 0.30 0.25 rg'];y=795;text('PSI | COMPETENCE CENTER',17,true);text('Informe de preparacion para auditoria 6.2',13,true);text(`Periodo: ${year} | Consulta: ${updated}`,9);text('Documento de consulta - no certifica cumplimiento ni firmas.',9);y-=10};
 const line=(v,size=10,b=false)=>{const str=clean(v);for(let i=0;i<Math.max(1,str.length);i+=88){if(y<60)page();text(str.slice(i,i+88),size,b)}};
 page();line(`Personal: ${person.name} | ${person.position||''}`);line(`Literales: ${rows.length} | Con registros: ${rows.filter(r=>r.status==='Registros localizados').length}`);line('La disponibilidad no demuestra competencia ni conformidad.');y-=8;
 for(const r of rows){if(y<110)page();line(`${r.clause} | ${r.label}`,11,true);line(`Estado: ${r.status}`);for(const g of r.entries)line(`${g.k}: ${g.status} | ${g.status==='No verificado'?'sin verificar':g.rows.length+' registros'}`,9);y-=8}
 pages.push(lines);const objs=['','<< /Type /Catalog /Pages 2 0 R >>','','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>'];const refs=[];
 pages.forEach((p,i)=>{p.push(`BT /F1 9 Tf 42 30 Td (PSI | Pagina ${i+1} de ${pages.length}) Tj ET`);const stream=p.join('\n')+'\n';const id=objs.length;objs.push(`<< /Length ${stream.length} >>\nstream\n${stream}endstream`);refs.push(objs.length);objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${id} 0 R >>`)});objs[2]=`<< /Type /Pages /Count ${refs.length} /Kids [${refs.map(i=>i+' 0 R').join(' ')}] >>`;let out='%PDF-1.4\n';const offsets=[0];for(let i=1;i<objs.length;i++){offsets.push(out.length);out+=`${i} 0 obj\n${objs[i]}\nendobj\n`}const x=out.length;out+=`xref\n0 ${objs.length}\n0000000000 65535 f \n${offsets.slice(1).map(v=>String(v).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<< /Size ${objs.length} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`;return new Blob([out],{type:'application/pdf'});
}
