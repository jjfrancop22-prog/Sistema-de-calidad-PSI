import admin from 'firebase-admin';
import {createHash} from 'node:crypto';
export function threshold(r,now=Date.now()){
 if(!r.approval||!['AUTORIZADO','SUSPENDIDO_PARCIAL'].includes(r.status))return null;
 const end=Date.parse(r.validUntil);if(!Number.isFinite(end))return null;
 const days=Math.ceil((end-now)/86400000);return end<=now?0:days<=30?30:days<=60?60:days<=90?90:null;
}
const reply=(statusCode,data)=>({statusCode,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(data)});
export async function handler(event){try{
 if(event.httpMethod!=='POST')return reply(405,{error:'Método no permitido'});
 if(!admin.apps.length){const secret=JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON||'null');if(secret?.project_id!=='sgc-psi')return reply(503,{error:'Servicio no configurado'});admin.initializeApp({credential:admin.credential.cert(secret)});}
 const db=admin.firestore(),session=await admin.auth().verifyIdToken((event.headers.authorization||event.headers.Authorization||'').replace(/^Bearer /,''),true),actor=(await db.doc(`users/${session.uid}`).get()).data();if(!actor?.active||!['ADMIN','CALIDAD'].includes(actor.role))return reply(403,{error:'Acceso restringido'});
 const {ids}=JSON.parse(event.body||'{}');if(!Array.isArray(ids)||ids.length>50||ids.some(id=>typeof id!=='string'||!/^[-\w]{1,128}$/.test(id)))return reply(400,{error:'Lote inválido'});
 let created=0,existing=0,skipped=0;
 for(const id of new Set(ids)){
 const result=await db.runTransaction(async tx=>{
 const r=(await tx.get(db.doc(`sgcAuthorization1505/${id}`))).data();const t=r?threshold(r):null;if(t===null)return 'skipped';
 const key='MC1505_VIGENCIA_'+createHash('sha256').update(JSON.stringify([id,r.validUntil,t])).digest('hex');
 const ref=db.doc(`notifications/${session.uid}_${key}`);if((await tx.get(ref)).exists)return 'existing';
 tx.create(ref,{recipientId:session.uid,createdBy:session.uid,eventKey:key,title:t===0?'MC1505 · Autorización vencida':`MC1505 · Renovación en ${t} días o menos`,message:`Certificado ${id} · Vencimiento ${String(r.validUntil).slice(0,10)}. Consulte el Centro de control.`,requirementId:'6.2.6',status:'OPEN',createdAt:admin.firestore.FieldValue.serverTimestamp()});return 'created';});
 if(result==='created')created++;else if(result==='existing')existing++;else skipped++;
 }return reply(200,{created,existing,skipped});
 }catch(e){return reply(400,{error:e.message});}}
