import admin from 'firebase-admin';
import {pbkdf2Sync,timingSafeEqual,createHash} from 'node:crypto';
const reply=(statusCode,data)=>({statusCode,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(data)});
const digest=v=>createHash('sha256').update(v).digest();
const normalize=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().replace(/\s+/g,' ').toUpperCase();
const allowed=new Set(['Adrian Cortez Marquez','Bolivar Rodrigo Manrique Escudero','Christiny Aileen Perez','Fernando Tigrero Reyes','Hector Murzi Perez','Jipson Joel Franco Pincay','Joe Franco Solorzano','Jose Luis Vasquez','Jose Nunez Estrella','Lizbeth Prieto Bravo','Oscar Renato Rovere Herrera','Victor Velasquez Noboa'].map(normalize));
export async function handler(event){
 if(event.httpMethod!=='POST')return reply(405,{error:'Método no permitido'});
 const secret=process.env.METROLOGY_IDENTITY_SECRET||'';
 const supplied=event.headers?.authorization||event.headers?.Authorization||'';
 if(secret.length<32||!timingSafeEqual(digest(supplied),digest('Bearer '+secret)))return reply(403,{error:'Servicio no autorizado'});
 try{
 const {identity,pin}=JSON.parse(event.body||'{}');
 if(typeof identity!=='string'||!/^\d{10}$/.test(identity)||typeof pin!=='string'||!/^\d{4}$/.test(pin))return reply(400,{error:'Credenciales inválidas'});
 if(!admin.apps.length){const key=JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON||'null');if(key?.project_id!=='sgc-psi')throw Error('Configuración');admin.initializeApp({credential:admin.credential.cert(key)});}
 const db=admin.firestore();const people=await db.collection('sgcPersonnel').where('identity','==',identity).limit(2).get();
 if(people.size!==1)return reply(401,{error:'Acceso no disponible'});
 const person=people.docs[0],ref=db.doc(`sgcSignatureCredentials/${person.id}`);
 const result=await db.runTransaction(async tx=>{
 const p=(await tx.get(person.ref)).data(),c=(await tx.get(ref)).data();
 if(p?.active!==true||p.identity!==identity||!allowed.has(normalize(p.name))||c?.enabled!==true||c.lockedUntil?.toMillis()>Date.now())return null;
 const a=pbkdf2Sync(pin,c.salt,210000,32,'sha256'),b=Buffer.from(c.hash,'hex');
 if(a.length!==b.length||!timingSafeEqual(a,b)){const failed=(c.failed||0)+1;tx.update(ref,{failed:failed>=5?0:failed,lockedUntil:admin.firestore.Timestamp.fromMillis(failed>=5?Date.now()+900000:0)});return null;}
 tx.update(ref,{failed:0,lockedUntil:admin.firestore.Timestamp.fromMillis(0)});
 return {personId:person.id,name:p.name,position:p.position||'',verifiedAt:new Date().toISOString()};
 });
 return result?reply(200,{ok:true,person:result}):reply(401,{error:'Acceso no disponible'});
 }catch{return reply(500,{error:'Servicio de identidad no disponible'});}
}
