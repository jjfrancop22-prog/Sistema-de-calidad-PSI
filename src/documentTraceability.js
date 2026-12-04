import qrcode from 'qrcode-generator';
// Identificación documental, no firma ni prueba de integridad de los bytes.
export function documentTrace({code,edition,kind='REGISTRO',reference=''}) {
 const safe=v=>String(v??'').replace(/[^A-Za-z0-9_.:-]/g,'').slice(0,100);
 const id=globalThis.crypto?.randomUUID?.() || Array.from(globalThis.crypto.getRandomValues(new Uint8Array(16)), b=>b.toString(16).padStart(2,'0')).join('');
 return {code:safe(code),edition:safe(edition),kind:safe(kind),reference:safe(reference),id,issued:new Date().toISOString()};
}
export function tracePayload(d){return ['PSI-DOC',d.code,'V'+d.edition,d.kind,d.reference,d.id,d.issued].join('|');}
export function tracePdf(d,x,y,size=72){
 const qr=qrcode(0,'M');qr.addData(tracePayload(d));qr.make();const n=qr.getModuleCount(),u=size/(n+8),f=v=>v.toFixed(4);
 const out=['q','1 1 1 rg',`${x} ${y} ${size} ${size} re f`,'0 0 0 rg'];
 for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(qr.isDark(r,c))out.push(`${f(x+(c+4)*u)} ${f(y+(n-r+3)*u)} ${f(u)} ${f(u)} re f`);
 out.push('Q','0.12 0.23 0.37 rg',`BT /F1 8 Tf ${x+size+8} ${y+size-15} Td (PSI-DOC | ${d.code} V${d.edition}) Tj ET`,`BT /F1 7 Tf ${x+size+8} ${y+size-29} Td (${d.kind} - identificacion, no firma) Tj ET`,`BT /F1 7 Tf ${x+size+8} ${y+size-42} Td (${d.issued}) Tj ET`);return out.join('\n');
}

export function traceQr(d){const qr=qrcode(0,'M');qr.addData(tracePayload(d));qr.make();return qr;}
export function traceHtml(d){return `<section style="break-inside:avoid;display:flex;align-items:center;gap:12px;border:1px solid #b7cbd8;padding:10px;margin:12px 0;color:#183d5a;font:10px Arial">${traceQr(d).createSvgTag(2,8)}<div><b>PSI-DOC | ${d.code} V${d.edition}</b><br>${d.kind} · Identificación documental, no firma<br>Emisión: ${d.id}<br>${d.issued}</div></section>`;}
