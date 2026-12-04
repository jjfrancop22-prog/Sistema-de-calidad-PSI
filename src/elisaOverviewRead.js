import {collection,query,where,getDocsFromServer} from 'firebase/firestore';
import {db} from './firebase';
import {readTrainingYear,readScopedCache} from './trainingRead251';
export async function overviewYear(name,year,fresh=true){return asSnapshot(await readTrainingYear(name,year,{fresh}));}
export async function overviewCollection(name,fresh=true){return asSnapshot(await readScopedCache(['collection',name],()=>getDocsFromServer(collection(db,name)).then(s=>s.docs.map(d=>({...d.data(),id:d.id}))),{fresh}));}
function asSnapshot(rows){return {docs:rows.map(({id,...data})=>({id,data:()=>data}))};}
