import {resolveActions} from "./elisaSmartActions.mjs";
import React from 'react';
import './elisaDesign256.css';
const cx=(...parts)=>parts.filter(Boolean).join(' ');
export function ElisaButton({className,variant='secondary',type='button',children,...props}){return <button {...props} type={type} className={cx(className,'elisaUI-button',`elisaUI-${variant}`)}>{children}</button>}
export function ElisaRefresh({busy=false,disabled=false,className,children,...props}){return <ElisaButton {...props} className={cx(className,'elisaUI-refresh')} disabled={disabled||busy} aria-busy={busy} >{children??(busy?'Actualizando…':'↻ Actualizar')}</ElisaButton>}
export function ElisaKpi({label,value,selected=false,tone='info',className,valueFirst=false,...props}){return <button {...props} type="button" aria-pressed={selected} className={cx(className,'elisaUI-kpi',`elisaUI-tone-${tone}`)}>{valueFirst?<><strong>{value}</strong><span>{label}</span></>:<><small>{label}</small><strong>{value}</strong></>}</button>}
export function ElisaActions({label='Opciones',className,children}){return <details className={cx('elisaUI-actions',className)}><summary>{label} ▾</summary><div className="elisaUI-menu">{children}</div></details>}
export function ElisaHeader({eyebrow,title,description,children}){return <header className="elisaUI-header"><div>{eyebrow&&<small>{eyebrow}</small>}<h3>{title}</h3>{description&&<p>{description}</p>}</div><div className="elisaUI-toolbar">{children}</div></header>}
export function ElisaStatus({tone='info',children}){return <span className={`elisaUI-status elisaUI-tone-${tone}`}>{children}</span>}
export function ElisaEmpty({children='No hay registros para los filtros seleccionados.'}){return <div className="elisaUI-empty" role="status">{children}</div>}
export function ElisaTable({children,label}){return <div className="elisaUI-table" role="region" aria-label={label} tabIndex={0}>{children}</div>}
export function ElisaFilters({children}){return <div className="elisaUI-toolbar">{children}</div>}

export function ElisaSmartActions({actions,busy=false,label='Más acciones'}){
 const {primary,secondary}=resolveActions(actions,{busy});
 const render=a=><ElisaButton key={a.id} variant={a.variant||'secondary'} disabled={a.disabled} title={a.title} onClick={e=>{const menu=e.currentTarget.closest('details');if(menu)menu.open=false;a.onClick?.(e)}}>{a.label}</ElisaButton>;
 return <div className="elisaUI-smartActions">{primary&&render(primary)}{secondary.length>0&&<ElisaActions label={label}>{secondary.map(render)}</ElisaActions>}</div>;
}
