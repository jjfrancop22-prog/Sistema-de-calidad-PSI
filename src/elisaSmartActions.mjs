// Fail closed for explicitly restricted actions; UI policy never replaces server authorization.
export function resolveActions(actions, {busy=false}={}) {
 const visible=actions.filter(a=>a && a.visible!==false && (a.requiresPermission!==true || a.allowed===true));
 const primary=visible.find(a=>a.primary===true) || visible[0] || null;
 return {primary:primary&&{...primary,disabled:busy||!!primary.disabled}, secondary:visible.filter(a=>a!==primary).map(a=>({...a,disabled:busy||!!a.disabled}))};
}
