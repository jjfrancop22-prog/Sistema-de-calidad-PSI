import Provider1512Document from './Provider1512Document.jsx';
import React,{useState} from 'react';
import {collection,query,where,getDocsFromServer} from 'firebase/firestore';
import {db} from './firebase';
import {trace1512} from './provider1512Logic.mjs';
import Provider1512 from './Provider1512.jsx';
import './gaps1518.css';
import './training182.css';
export default function Provider1512Center({items=[],initialYear,initialId,onBack,user,onLibrary}){
 const [year,Y]=useState(initialYear||new Date().getFullYear()),[data,D]=useState(null);
 async function load(){const read=async c=>(await getDocsFromServer(query(collection(db,c),where('year','==',Number(year))))).docs.map(d=>({...d.data(),id:d.id}));const [courses,gaps,analyses]=await Promise.all(['sgcTraining1503','sgcGaps1518','sgcCollective1518'].map(read));D(courses.map(c=>({...c,trace:trace1512(c,gaps,analyses)})));}
 return <section className="tech1506 gaps1518 gap166 training182"><header className="gap166head"><div><small>6.2.5 c) · PSI-MC1512 V05</small><h2>Evaluación de proveedores de capacitación</h2><p>Formación externa · Capítulo 15.9.4 · Vinculación con 6.6</p></div><label>Período<input type="number" min="2026" max="2100" value={year} onChange={e=>{Y(e.target.value);D(null)}}/></label></header><button className="outline" onClick={onBack}>← Programa de formación MC1503</button><Provider1512Document user={user} onLibrary={onLibrary}/><Provider1512 initialId={initialId} key={year} year={year} data={data} items={items} onLoad={load}/></section>;
}
