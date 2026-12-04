import React,{useState} from 'react';
import {ElisaHeader,ElisaButton,ElisaEmpty,ElisaStatus} from './ElisaUI.jsx';
import {filterWorkspace} from './elisaWorkspace.mjs';
import './elisaWorkspace.css';
export default function ElisaWorkspace({title,eyebrow,groups,onNavigate,onEvidence,children}){
 const [search,S]=useState('');const visible=filterWorkspace(groups,search);
 return <section className="elisaWorkspace"><ElisaHeader title={title} eyebrow={eyebrow} description="Accesos organizados por proceso · registros originales"><ElisaStatus>Espacio de trabajo</ElisaStatus></ElisaHeader><div className="ewTools"><input aria-label="Buscar módulo" placeholder="Buscar por código, proceso o nombre…" value={search} onChange={e=>S(e.target.value)}/>{search&&<ElisaButton onClick={()=>S('')}>Limpiar</ElisaButton>}{onEvidence&&<ElisaButton variant="primary" onClick={onEvidence}>Centro de evidencias ↗</ElisaButton>}</div>{children}<div className="ewGroups">{visible.map(g=><article key={g.id}><h4>{g.label}<small>{g.items.length} accesos</small></h4>{g.items.map(([section,tab,label,code])=><button type="button" key={`${section}:${tab}`} onClick={()=>onNavigate(section,tab)}><span><small>{code}</small><strong>{label}</strong></span><span aria-hidden="true">↗</span></button>)}</article>)}</div>{!visible.length&&<ElisaEmpty/>}<p className="ewNote">Los accesos abren los módulos existentes. Los permisos, firmas y aprobaciones se gestionan en el registro original.</p></section>
}
