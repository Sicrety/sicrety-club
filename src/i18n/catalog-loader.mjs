// Cache only requested locales; failed loads can be retried.
export function createCatalogLoader(importers){
 const cache=new Map();const empty=Object.freeze(Object.create(null));
 return function load(locale){
  if(locale==='en')return Promise.resolve(empty);
  if(!Object.hasOwn(importers,locale))return Promise.reject(new Error('Unsupported language'));
  if(!cache.has(locale)){
   const promise=Promise.resolve().then(()=>importers[locale]()).then(mod=>{
    if(!mod.default||typeof mod.default!=='object'||Array.isArray(mod.default))throw new Error('Invalid language catalog');
    return Object.freeze(Object.assign(Object.create(null),mod.default));
   }).catch(error=>{cache.delete(locale);throw error});
   cache.set(locale,promise);
  }
  return cache.get(locale);
 };
}
