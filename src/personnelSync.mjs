// Resolve current operational labels by immutable master ID; never mutate stored evidence.
export function currentPersonnelLink(link,people){
 if(!link.active||!link.personId)return link;
 const person=people.find(p=>p.id===link.personId);
 if(!person)return link;
 return {...link,personName:person.name||link.personName,personPosition:person.position||link.personPosition};
}
