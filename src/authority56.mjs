export function authorityRows(functions,links,people){
 const persons=new Map(people.map(p=>[p.id,p]));
 return functions.map(([letter,description,suggested])=>{const id=`5.6.${letter}`;const ids=[...new Set(links.filter(l=>l.active===true&&l.targetId===id&&l.targetType==='REQUIREMENT'&&l.personId).map(l=>l.personId))];return {id,letter,description,suggested,ids,people:ids.map(id=>persons.get(id)||{id,name:'Persona no localizada'})};});
}
