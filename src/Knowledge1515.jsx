import React,{useMemo,useState} from 'react';
import {collection,getDocs} from 'firebase/firestore';
import {db} from './firebase';
import './technical1506.css';
import './knowledge1515Elisa.css';
import Knowledge1515Document from './Knowledge1515Document';
import Knowledge1515Exams from './Knowledge1515Exams';
import Knowledge1515Annual from './Knowledge1515Annual.jsx';
import Knowledge1515Bank from './Knowledge1515Bank';
const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const slug=s=>normalize(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,110);
export default function Knowledge1515({items=[],account,user,onLibrary}){
 const [profiles,P]=useState(null),[busy,B]=useState(false),[error,E]=useState(''),[search,S]=useState(''),[selected,D]=useState(''),[tab,T]=useState('exams');
 const people=useMemo(()=>items.filter(x=>x.active!==false&&x.name).sort((a,b)=>a.name.localeCompare(b.name)),[items]);
 const groups=useMemo(()=>Array.from(new Map(people.filter(x=>x.position).map(x=>[slug(x.position),x.position])).entries()),[people]);
 const person=people.find(x=>x.id===selected); const profile=person&&profiles?.[slug(person.position)];
 const approved=x=>x?.status==='APROBADO';
 async function load(){B(true);E('');try{const s=await getDocs(collection(db,'sgcPositionProfiles'));P(Object.fromEntries(s.docs.map(d=>[d.id,d.data()])))}catch(e){E('No se pudieron consultar los perfiles: '+e.message)}finally{B(false)}}
 if(!['ADMIN','CALIDAD'].includes(account?.role))return <p>Consulta reservada a Calidad y Administración.</p>;
 return <section className="tech1506"><Knowledge1515Document user={user} onLibrary={onLibrary}/><nav className="techactions" style={{margin:'16px 0'}}>{[['exams','Personal y evaluaciones'],['banco','Banco de preguntas'],['annual','Programación anual']].map(([k,n])=><button key={k} className={tab===k?'active':'outline'} onClick={()=>T(k)}>{n}</button>)}</nav>{tab==='annual'?<Knowledge1515Annual people={people}/>:tab==='banco'?<Knowledge1515Bank groups={groups} profiles={profiles} loadProfiles={load}/>:<Knowledge1515Exams people={people} signers={people}/>}</section>
}
