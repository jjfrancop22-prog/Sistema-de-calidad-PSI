const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function recommended(q,name){
 const n=norm(name),t=norm(q.topic),id=q.id||'';
 const quality=/coordinador.*calidad/.test(n), management=/gerente|president/.test(n), field=/campo/.test(n), ops=/operaciones/.test(n), air=/atmosfer|gases/.test(n), analyst=/analista/.test(n), commercial=/comercial|cotiz|ventas|factur|cobran/.test(n), admin=/administr|talento|contab/.test(n), safety=/sso|seguridad/.test(n);
 if(id.startsWith('iso17025-cc-')) return quality||management||/imparcialidad|confidencialidad|personal|registros|documentos|datos|riesgos|trabajo no conforme|quejas/.test(t)||((field||ops||air||analyst)&&/equipamiento|instalaciones|trazabilidad|metodos|muestreo|items|validez|informes/.test(t))||((commercial||admin)&&/contratos|proveedores|informes|gestion|mejora/.test(t));
 if(!/^psi-(tecnico|ampliado)-v1-/.test(id))return false;
 if(/comercial/.test(t))return commercial||management||quality||ops||admin;
 if(/operaciones/.test(t))return field||ops||air||management||safety||admin;
 if(/ruido|emisiones|mediciones ambientales/.test(t))return air||field||ops;
 if(/aguas|suelos|muestreo/.test(t))return field||ops||analyst;
 if(/ensayos|fisicoquimica|microbiologia/.test(t))return analyst||quality||/jefe.*laboratorio/.test(n)&&!air;
 return false;
}
