// In-memory, bounded cache for non-authoritative overview reads only.
export function createSmartCache({ttl=20000,max=48,clock=Date.now}={}) {
 const entries=new Map(), pending=new Map(); let generation=0;
 function clear(){generation++;entries.clear();pending.clear()}
 async function read(key,loader,{fresh=false}={}){
  const hit=entries.get(key);
  if(!fresh&&hit&&clock()-hit.at<ttl)return hit.value;
  if(!fresh&&pending.has(key))return pending.get(key);
  if(fresh){entries.delete(key);pending.delete(key)}
  const epoch=generation;
  const task=Promise.resolve().then(loader).then(value=>{
   if(epoch===generation&&pending.get(key)===task){entries.delete(key);entries.set(key,{value,at:clock()});while(entries.size>max)entries.delete(entries.keys().next().value)}
   return value;
  }).finally(()=>{if(pending.get(key)===task)pending.delete(key)});
  pending.set(key,task);return task;
 }
 return {read,clear};
}
