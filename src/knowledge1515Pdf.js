import qrcode from 'qrcode-generator';
import {PSI_LOGO_BASE64} from './psiLogo.js';
export function knowledgePdf({record={},template=false}){
 const pages=[];let lines=[],y=0;const clean=v=>String(v??'—').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\x20-\x7e]/g,'-').replace(/([\\()])/g,'\\$1');
 const text=(x,y,v,size=9,b=false)=>lines.push(`BT /${b?'F2':'F1'} ${size} Tf ${x} ${y} Td (${clean(v)}) Tj ET`);
 function page(title){if(lines.length)pages.push(lines);lines=[];lines.push('0.09 0.22 0.32 rg','q 75 0 0 48 28 530 cm /Logo Do Q');text(120,557,'EVALUACION DE CONOCIMIENTOS TECNICOS',15,true);text(120,540,'PSI-MC1515 | V02 | '+(record.year||'____'),10);text(28,512,(record.name||'Personal: __________________')+' | '+title,12,true);lines.push('0.12 0.48 0.43 rg 28 502 786 2 re f 0.09 0.22 0.32 rg');y=490;}
 function row(values,widths,head=false){const wrapped=values.map((v,i)=>{const str=String(v??'-');const n=Math.max(1,Math.floor((widths[i]-8)/4.6));return str.match(new RegExp('.{1,'+n+'}','g'))||[''];});const h=Math.max(23,...wrapped.map(a=>a.length*10+8));if(y-h<42){page('Continuacion');}let x=28;for(let i=0;i<widths.length;i++){if(head)lines.push(`0.90 0.94 0.97 rg ${x} ${y-h} ${widths[i]} ${h} re f 0.09 0.22 0.32 rg`);lines.push(`0.75 0.82 0.87 RG 0.4 w ${x} ${y-h} ${widths[i]} ${h} re S`);wrapped[i].forEach((v,j)=>text(x+4,y-13-j*10,v,8,head));x+=widths[i];}y-=h;}
 page(template?'Plantilla institucional':'Expediente individual');
 const r=record.result||{},a=record.approval||{},has=Number.isFinite(r.percent)&&r.total>0;
 const date=v=>v?new Intl.DateTimeFormat('es-EC',{timeZone:'America/Guayaquil',dateStyle:'short',timeStyle:'short'}).format(new Date(v)):'';
 const level=has?(r.grade===5?'Excelente':r.grade===4?'Muy bueno':r.grade===3?'Bueno':r.grade===2?'Regular':'Insuficiente'):'';
 const automatic=has?(r.percent>=(record.minimum??80)&&r.criticalMisses===0?'CUMPLE':'NO CUMPLE'):'';
 function section(t){if(y<75)page('Continuacion');lines.push(`0.09 0.22 0.32 rg 28 ${y-19} 786 19 re f 1 1 1 rg`);text(34,y-13,t,9,true);lines.push('0.09 0.22 0.32 rg');y-=19;}
 section('01 | IDENTIFICACION Y TRAZABILIDAD');
 row(['Cargo',record.position,'Perfil MC1507 / revision',record.profileRevision],[100,293,140,253]);
 row(['Fecha de respuesta',date(record.submitted),'Referencia de evaluacion',record.id],[100,293,140,253]);
 y-=8;section('02 | RESULTADO DE CONOCIMIENTOS');
 row(['Aciertos / total','Incorrectas','Calificacion','Nota / 5','Errores criticos','Minimo exigido'],[131,131,131,131,131,131],true);
 row([has?`${r.correct}/${r.total}`:'',has?r.total-r.correct:'',has?`${r.percent.toFixed(1)} %`:'',has?`${r.grade}/5`:'',r.criticalMisses??'',template?'':`${record.minimum??80} %`],[131,131,131,131,131,131]);
 row(['Desempeno',level,'Resultado automatico',automatic],[100,293,140,253]);
 y-=8;section('03 | BRECHAS Y SEGUIMIENTO');
 if(template){row(['Tema / fuente','Criticidad / seguimiento'],[393,393],true);row(['',''],[393,393]);}else if(has&&Array.isArray(r.gaps)&&!r.gaps.length){row(['Sin brechas identificadas en las preguntas evaluadas.'],[786]);}else if(r.gaps?.length){row(['Tema / fuente','Bloque / criticidad'],[393,393],true);for(const g of r.gaps)row([`${g.topic||''} | ${g.source||''}`,`${g.block||''} | ${g.critical?'Critica':'Normal'}`],[393,393]);}else row(['Sin informacion de brechas disponible.'],[786]);
 y-=8;section('04 | DECISION Y CONSTANCIA ELECTRONICA FEI-PSI');
 row(['Decision final',a.decision||(!template?'PENDIENTE DE REVISION':''),'Aprobador',a.signerName],[100,293,140,253]);
 row(['Observaciones',a.observations],[100,686]);
 row(['Fecha FEI-PSI',date(a.signedAt),'Registro FEI-PSI',a.recordId],[100,293,140,253]);
 row(['Huella SHA-256',a.sha256],[100,686]);
 if(!template&&a.recordId){
  if(y<138)page('Verificacion FEI-PSI');
  const url=new URL('/',location.origin);url.hash=new URLSearchParams({fei:'knowledge1515',registro:String(a.recordId)}).toString();
  const qr=qrcode(0,'M');qr.addData(url.href);qr.make();
  const n=qr.getModuleCount(),size=88,step=size/(n+8),top=y-5,left=710;
  lines.push(`0.94 0.97 0.98 rg 28 ${top-96} 786 96 re f 0.09 0.22 0.32 rg`);
  text(40,top-18,'FEI-PSI | CODIGO QR DE VERIFICACION',11,true);
  text(40,top-34,'Registro: '+a.recordId,9);
  text(40,top-49,a.sha256?'Huella SHA-256 registrada. Consulte su integridad en FEI-PSI.':'Huella no disponible. Consulte el antecedente en FEI-PSI.',9);
  text(40,top-64,'Escanee el QR e inicie sesion autorizada. No certifica los bytes del PDF.',9);
  text(40,top-79,'Generado con SGC NEXTGEN V1.2.237',8);
  lines.push(`1 1 1 rg ${left} ${top-92} ${size} ${size} re f 0 0 0 rg`);
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(qr.isDark(r,c))lines.push(`${(left+(c+4)*step).toFixed(4)} ${(top-4-(r+5)*step).toFixed(4)} ${step.toFixed(4)} ${step.toFixed(4)} re f`);
  lines.push('0.09 0.22 0.32 rg');y=top-101;
 }else if(!template){row(['Verificacion FEI-PSI','Sin identificador de firma registrado; QR no disponible.'],[180,606]);}
 if(y<55)page('Notas');text(28,y-15,'No constituye autorizacion tecnica. FEI-PSI es una constancia interna.',9);pages.push(lines);const logo=atob(PSI_LOGO_BASE64);let pos=2,W=0,H=0;while(pos<logo.length){if(logo.charCodeAt(pos)!==255)break;const m=logo.charCodeAt(pos+1),n=logo.charCodeAt(pos+2)*256+logo.charCodeAt(pos+3);if([192,193,194].includes(m)){H=logo.charCodeAt(pos+5)*256+logo.charCodeAt(pos+6);W=logo.charCodeAt(pos+7)*256+logo.charCodeAt(pos+8);break;}pos+=2+n;}const hex=Array.from(logo,c=>c.charCodeAt(0).toString(16).padStart(2,'0')).join('')+'>';const objects=['','<< /Type /Catalog /Pages 2 0 R >>','','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',`<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter [/ASCIIHexDecode /DCTDecode] /Length ${hex.length} >>\nstream\n${hex}\nendstream`];const refs=[];pages.forEach((p,i)=>{const stream=p.join('\n')+`\nBT /F1 8 Tf 28 22 Td (PSI | Pagina ${i+1} de ${pages.length}) Tj ET\n`;const n=objects.length;objects.push(`<< /Length ${stream.length} >>\nstream\n${stream}endstream`,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << /Logo 5 0 R >> >> /Contents ${n} 0 R >>`);refs.push(`${n+1} 0 R`);});objects[2]=`<< /Type /Pages /Kids [${refs.join(' ')}] /Count ${refs.length} >>`;let out='%PDF-1.4\n',offsets=[0];for(let i=1;i<objects.length;i++){offsets.push(out.length);out+=`${i} 0 obj\n${objects[i]}\nendobj\n`;}const start=out.length;out+=`xref\n0 ${objects.length}\n0000000000 65535 f \n`+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF`;return new Blob([out],{type:'application/pdf'});
}
