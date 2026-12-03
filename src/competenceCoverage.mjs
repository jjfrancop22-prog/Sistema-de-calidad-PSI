// Read-only coverage: approved profile fields, not inferred technical authorizations.
export const profileFields=[['education','Educación'],['training','Formación'],['knowledge','Conocimientos técnicos'],['skills','Habilidades'],['experience','Experiencia']];
export function coverage(profile,profileError,loading){
 if(loading||profileError)return {state:'No verificado',percent:null,fields:[]};
 if(!profile)return {state:'Sin perfil',percent:null,fields:[]};
 if(profile.status!=='APROBADO'||!profile.approval?.sha256)return {state:'Perfil por aprobar',percent:null,fields:[]};
 const fields=profileFields.map(([key,label])=>({key,label,text:String(profile[key]||'').trim()}));
 const count=fields.filter(f=>f.text).length;
 return {state:count===5?'Perfil completo':'Perfil incompleto',percent:count*20,fields};
}
export function evidenceApplicability(rows,error,loading){return loading||error?'No verificado':rows.length?'Registrado':'Aplicabilidad por confirmar';}
