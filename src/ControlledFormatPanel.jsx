import {ElisaButton,ElisaActions} from './ElisaUI.jsx';
import React from 'react';
/** Panel universal para formatos controlados. Reutilizar en nuevos módulos. */
export default function ControlledFormatPanel({code,version,title,description,status,onArchive,onPreview,onLibrary,busy=false,canArchive=true,previewLabel="Vista previa PDF"}){
 return <section className="controlledFormatPanel" aria-label={`Control documental ${code}`}>
  <div className="controlledFormatInfo"><span className="eyebrow">FORMATO CONTROLADO · {code} · V{version}</span><h3>{title}</h3><p>{description}</p>{status&&<small className="controlledFormatStatus">{status}</small>}</div>
  <div className="controlledFormatButtons">{canArchive&&<ElisaButton variant="primary" disabled={busy} onClick={onArchive}>{busy?'Archivando…':'Generar y archivar plantilla'}</ElisaButton>}<ElisaActions label="Documentación"><ElisaButton className="outline" onClick={onPreview}>{previewLabel}</ElisaButton><ElisaButton className="outline" onClick={onLibrary}>▤ Biblioteca</ElisaButton></ElisaActions></div>
 </section>
}
