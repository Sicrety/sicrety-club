export const CATEGORIES=Object.freeze({creator:['Lifestyle & fashion','Photography & visual arts','Music & entertainment','Digital art & collectibles','Education & workshops'],business:['Hotels & motels','Private social clubs','Nightlife & entertainment','Events & exhibitions','Recreational gaming (no wagering)','Fashion & accessories','Photography & production studios','Digital art & collectibles']});
export const LOCALES=['en','pt-BR','es','fr','de','it'];
export function saveProfessionalSettings(state,role,input){
 if(!CATEGORIES[role]?.includes(input.category))throw Error('Choose a supported professional category');
 const locale=input.locale||'en';if(!LOCALES.includes(locale))throw Error('Unsupported language preference');
 const timezone=String(input.timezone||'UTC').trim();try{new Intl.DateTimeFormat('en',{timeZone:timezone})}catch{throw Error('Invalid time zone')}
 return {...state,professionalSettings:{category:input.category,locale,timezone,showCategory:input.showCategory===true,agePolicy:'18+',verification:'not-verified',mode:'preview'}};
}
export function publicCategory(state,role){const p=state.professionalSettings;return p?.showCategory===true&&CATEGORIES[role]?.includes(p.category)?p.category:null;}
