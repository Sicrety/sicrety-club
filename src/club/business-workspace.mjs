import {normalizeTeamSettings} from './team-permissions.mjs';
import {normalizeHours,normalizeZone,openingStatus} from './pro-availability.mjs';
export const BUSINESS_TABS=['Business Studio','My Team','Locations','My Products','Calendar','Customers'];
export const TEAM_ROLES=['Manager','Editor','Support','Professional'];
export function saveBusinessRecord(state,kind,input){
 if(!['team','locations'].includes(kind))throw Error('Invalid section');
 const clean=(v,n=120)=>String(v??'').trim().slice(0,n);
 const id=clean(input.id),name=clean(input.name);if(!id||!name)throw Error('Name is required');
 let record={id,name,active:!!input.active};
 if(kind==='team'){if(!TEAM_ROLES.includes(input.role))throw Error('Choose a team role');record={...record,role:input.role,specialty:clean(input.specialty),locationId:clean(input.locationId),...normalizeTeamSettings(state,input)};if(record.locationId&&!state.locations?.some(x=>x.id===record.locationId))throw Error('Unknown location');}
 else {const city=clean(input.city),country=clean(input.country);if(!city||!country)throw Error('City and country are required');record={...record,city,country,hours:clean(input.hours),publicLocation:!!input.publicLocation,region:clean(input.region),schedule:normalizeHours(input.schedule),timezone:normalizeZone(input.timezone),openingMode:['scheduled','closed','appointment'].includes(input.openingMode)?input.openingMode:'scheduled'};}
 return {...state,[kind]:[...(state[kind]||[]).filter(x=>x.id!==id),record]};
}
export function removeBusinessRecord(state,kind,id){if(!['team','locations'].includes(kind))throw Error('Invalid section');if(state.appointments?.some(a=>kind==='locations'?a.locationId===id:a.staffId===id))throw Error('Record has appointment history');if(kind==='locations'&&state.team?.some(x=>x.locationId===id))throw Error('Remove team location assignments first');if(kind==='locations'&&state.products?.some(x=>x.locationId===id))throw Error('Remove product location assignments first');return {...state,[kind]:(state[kind]||[]).filter(x=>x.id!==id)}}
export function publicLocations(state){return (state.locations||[]).filter(x=>x.active&&x.publicLocation).map(x=>({id:x.id,name:x.name,city:x.city,country:x.country,region:x.region||'',hours:x.hours,schedule:x.schedule||[],timezone:x.timezone,status:openingStatus(x)}));}
