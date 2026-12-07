import React,{useState} from 'react';
import {families,controls,docGroups,findCareDocs,filterFamilies} from './care643Model.mjs';
import {approvedEdition} from './resource61Model.mjs';
import './care643.css';
import MetrologyConnect from './MetrologyConnect.jsx';
import CareControl367 from './CareControl367.jsx';
import CareDocument365 from './CareDocument365.jsx';
const url=import.meta.env.VITE_METROLOGY_URL||'https://metrologia-psi.netlify.app';
export default function Care643({canEdit,documents=[],ready,lastRead,onRefresh,onLibrary,onOpenDocument,snapshot}){
 const [localSnapshot,setLocalSnapshot]=useState(null);
 const [tab,setTab]=useState('panel'),[q,setQ]=useState(''),[size,setSize]=useState(10),[page,setPage]=useState(0);
 snapshot=localSnapshot||snapshot;
 const rows=filterFamilies(q), pages=Math.max(1,Math.ceil(rows.length/size)),p=Math.min(page,pages-1);
 const located=docGroups.filter(g=>findCareDocs(documents,g[2]).length).length;
 const tabs=[['panel','Panel integral'],['docs','Control documental'],['matrix','Matriz y perfiles'],['operations','Control operacional']];
 return <section className="care643"><header><div><small>6.4.3 · ELISA SMART DOCUMENT CONTROL</small><h3>Cuidado y conservación del equipamiento</h3><p>Manipulación · transporte · almacenamiento · uso · mantenimiento</p></div><button className="outline" onClick={onRefresh}>↻ Actualizar documentos</button></header><small>{ready?lastRead:'Consulta documental pendiente'}</small>
 <div className="careKpis">{[[families.length,'Familias IE15','matrix'],[controls.length,'Controles de referencia','panel'],[ready&&located?`${located}/3`:'—','Documentos localizados','docs'],[snapshot?snapshot.rows.length:'—','Inventario consultado','operations'],[snapshot?snapshot.rows.filter(r=>r.state==='Mantenimiento').length:'—','En mantenimiento','operations']].map(([n,l,t])=><button key={l} onClick={()=>setTab(t)}><b>{n}</b><small>{l} ↗</small></button>)}</div>
 <nav className="careTabs">{tabs.map(([id,label])=><button key={id} className={'outline '+(tab===id?'selected':'')} aria-pressed={tab===id} onClick={()=>setTab(id)}>{label}</button>)}</nav>
 {tab==='panel'&&<><div className="careNote">Base técnica: IE/LAB-PSI/15 Ed. 02, secciones 5–17. Referencia documental, no evaluación de conformidad. Los manuales y métodos aplicables deben verificarse.</div><div className="careGrid">{controls.map(([name,source,text])=><article key={name}><small>{source}</small><strong>{name}</strong><p>{text}</p></article>)}</div></>}
 {tab==='docs'&&<CareControl367 {...{documents,canEdit,onLibrary,onOpenDocument,onRefresh}}/>}
 {tab==='matrix'&&<><div className="careNote">Matriz de referencia del IE15 Ed. 02, páginas 4–5. No asigna automáticamente perfiles a equipos ni sustituye instrucciones del fabricante.</div><div className="careTabs"><input aria-label="Buscar familia" placeholder="Buscar familia, equipo o riesgo…" value={q} onChange={e=>{setQ(e.target.value);setPage(0)}}/><select aria-label="Registros por página" value={size} onChange={e=>{setSize(Number(e.target.value));setPage(0)}}>{[10,25,50].map(n=><option key={n}>{n}</option>)}</select><small>{rows.length} de {families.length} familias</small></div><div className="careScroll"><table><thead><tr>{['Familia','Ejemplos LAB-PSI','Riesgos','Control mínimo'].map(x=><th key={x}>{x}</th>)}</tr></thead><tbody>{rows.slice(p*size,(p+1)*size).map(r=><tr key={r[0]}>{r.map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody></table>{!rows.length&&<p>Sin coincidencias.</p>}</div><div className="careTabs"><button className="outline" disabled={!p} onClick={()=>setPage(p-1)}>Anterior</button><small>{p+1} / {pages}</small><button className="outline" disabled={p+1>=pages} onClick={()=>setPage(p+1)}>Siguiente</button></div></>}
 {tab==='matrix'&&<CareDocument365 canEdit={canEdit} documents={documents} snapshot={snapshot} onLibrary={onLibrary}/>}
 {tab==='operations'&&<><MetrologyConnect onSnapshot={setLocalSnapshot}/><article><strong>ERP Metrológico · fuente maestra</strong><p>{snapshot?`Inventario consultado: ${new Date(snapshot.readAt).toLocaleString('es-EC')}. No representa una consulta del programa de mantenimiento.`:'Sin inventario vigente en caché. Consulte 6.4.1 para sincronizar.'}</p><a className="outline" href={url} target="_blank" rel="noopener noreferrer">Abrir Metrología ↗</a></article>{[['Movimientos y custodia QR','Salida, destino, responsable, condición y retorno.'],['Mantenimiento','Programa, ejecución, vencimientos e informes.'],['Novedades y retorno al servicio','Inspección, restricción y evaluación técnica.']].map(([a,b])=><article key={a}><strong>{a}</strong><p>{b}</p><small>Integración de datos pendiente · consultar fuente original.</small></article>)}</>}
 </section>
}
