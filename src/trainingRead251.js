import {collection,query,where,getDocsFromServer} from 'firebase/firestore';
import {onIdTokenChanged} from 'firebase/auth';
import {db,auth} from './firebase';
import {createSmartCache} from './elisaSmartCache.mjs';
const cache=createSmartCache();
onIdTokenChanged(auth,()=>cache.clear());
export function readScopedCache(key,loader,{fresh=true}={}){
 const uid=auth.currentUser?.uid;
 return uid?cache.read(JSON.stringify([uid,...key]),loader,{fresh}):loader();
}
export function invalidateTrainingCache(){cache.clear()}
export function readTrainingYear(name,year,{fresh=true}={}){
 const uid=auth.currentUser?.uid;
 const loader=()=>getDocsFromServer(query(collection(db,name),where('year','==',Number(year)))).then(s=>s.docs.map(d=>({...d.data(),id:d.id})));
 if(!uid)return loader();
 return cache.read(JSON.stringify([uid,name,Number(year)]),loader,{fresh});
}
