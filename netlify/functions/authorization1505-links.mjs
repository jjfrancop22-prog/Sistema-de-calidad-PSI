import admin from 'firebase-admin';
const reply=(statusCode,data)=>({statusCode,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(data)});
export async function handler(event){try{
 if(event.httpMethod!=='POST')return reply(405,{error:'Método no permitido'});
 if(!admin.apps.length){const secret=JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON||'null');if(secret?.project_id!=='sgc-psi')return reply(503,{error:'Servicio no configurado'});admin.initializeApp({credential:admin.credential.cert(secret)});}
 const db=admin.firestore(),session=await admin.auth().verifyIdToken((event.headers.authorization||event.headers.Authorization||'').replace(/^Bearer /,''),true),actor=db.doc(`users/${session.uid}`),u=(await actor.get()).data();if(!u?.active||u.role!=='ADMIN')return reply(403,{error:'Solo Administración'});
 const d=JSON.parse(event.body||'{}');if(d.action==='link'){
 if(!/^[\w-]{1,128}$/.test(d.uid||'')||!/^[\w-]{1,128}$/.test(d.personId||''))return reply(400,{error:'Identificadores inválidos'});
 await db.runTransaction(async tx=>{const target=db.doc(`users/${d.uid}`),person=db.doc(`sgcPersonnel/${d.personId}`),lock=db.doc(`sgcAuthorizationAccountLinks/${d.personId}`);const [a,t,p,l,existing]=await Promise.all([tx.get(actor),tx.get(target),tx.get(person),tx.get(lock),tx.get(db.collection('users').where('personId','==',d.personId))]);if(a.data()?.role!=='ADMIN'||!a.data()?.active||!t.data()?.active||p.data()?.active!==true||t.data()?.personId||l.exists||!existing.empty)throw Error('Cuenta o persona no disponible; revise vínculos existentes');tx.update(target,{personId:d.personId});tx.create(lock,{uid:d.uid,personId:d.personId,createdBy:session.uid,createdAt:admin.firestore.FieldValue.serverTimestamp()});});
 }else if(d.action!=='list')return reply(400,{error:'Acción inválida'});
 const snap=await db.collection('users').get();return reply(200,{users:snap.docs.map(x=>{const v=x.data();return {uid:x.id,name:v.name||'',email:v.email||'',active:v.active===true,personId:v.personId||null};})});
 }catch(e){return reply(400,{error:e.message});}}
