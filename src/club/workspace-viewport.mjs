// Root transforms create a containing block even when the matrix is identity.
// CSSOM assignments deliberately bypass build-time stylesheet optimization.
export function lockWorkspaceViewport(doc) {
  const roots=[doc.documentElement,doc.body];
  const rules={transform:'none',translate:'none',rotate:'none',scale:'none',filter:'none','backdrop-filter':'none',perspective:'none',contain:'none','container-type':'normal','content-visibility':'visible','will-change':'auto'};
  const previous=roots.flatMap(el=>Object.entries(rules).map(([name,value])=>({el,name,value,before:el.style.getPropertyValue(name),priority:el.style.getPropertyPriority(name)})));
  for(const {el,name,value} of previous)el.style.setProperty(name,value,'important');
  return ()=>{for(const {el,name,value,before,priority} of previous){if(el.style.getPropertyValue(name)!==value||el.style.getPropertyPriority(name)!=='important')continue;if(before)el.style.setProperty(name,before,priority);else el.style.removeProperty(name);}};
}
