export const operations=[
 ['inventory','Inventario y expediente','PG0401-04','Consulta autenticada del inventario y ficha original.'],
 ['field','Entrada y salida de campo','8.3–8.4','Bitácora QR, custodia, condición y retorno.'],
 ['external','Servicios externos','10–12','Salida a proveedor, retorno y documentación del servicio.'],
 ['maintenance','Mantenimiento planificado','16','Programa, ejecución, vencimientos e informes.'],
 ['incidents','Novedades y retorno al servicio','12–14','Restricciones, inspección y evaluación técnica.']];
export function exactRoute(base,configured){if(!configured)return null;try{const b=new URL(base),u=new URL(configured,b);return u.origin===b.origin&&['https:','http:'].includes(u.protocol)&&u.href!==b.href?u.href:null}catch{return null}}

export function moduleRoute(base,id){if(!operations.some(x=>x[0]===id))return null;try{const u=new URL(base);if(!["https:","http:"].includes(u.protocol))return null;u.pathname="/";u.search="";u.hash="";u.searchParams.set("sgcModule",id);return u.href}catch{return null}}
