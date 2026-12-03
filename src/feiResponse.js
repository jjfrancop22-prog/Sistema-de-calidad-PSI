export async function readFeiResponse(response){
 const raw=await response.text();let data;
 try{data=JSON.parse(raw)}catch{throw Error('Servicio FEI-PSI no disponible. Reintente; en local utilice npx netlify dev (puerto 8888).')}
 if(!data||typeof data!=='object')throw Error('Respuesta FEI-PSI no válida. Reintente la consulta.');
 return data;
}
