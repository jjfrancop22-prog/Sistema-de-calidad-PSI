import {auth} from './firebase.js';
import {onAuthStateChanged} from 'firebase/auth';
const key='psi.metro.session.v346', ttl=30*60*1000;
let memory=null;
export function clearMetro(){memory=null;try{sessionStorage.removeItem(key)}catch{}}
export function readMetro(){try{const c=memory||JSON.parse(sessionStorage.getItem(key)||'null');if(!c)return null;if(!auth.currentUser||c.uid!==auth.currentUser.uid||Date.now()-c.at>=ttl||!Array.isArray(c.data?.rows)){clearMetro();return null}return c.data}catch{return null}}
export function saveMetro(data,uid){if(!uid||auth.currentUser?.uid!==uid)return;memory={uid,at:Date.now(),data};try{sessionStorage.setItem(key,JSON.stringify(memory))}catch{}}
onAuthStateChanged(auth,u=>{if(!u)clearMetro();else readMetro()});
