import {normalizeHours,normalizeZone} from './pro-availability.mjs';
export const TEAM_PERMISSIONS=['catalog.read','catalog.edit','appointments.read','appointments.edit','messages.read','messages.reply','analytics.read','team.read','team.edit','locations.read','locations.edit','customers.read','customers.edit','services.read','services.edit','subscriptions.read','subscriptions.edit','marketing.read','marketing.edit','finance.read'];
export const STAFF_STATUS=['available','busy','away','offline'];
export function normalizeTeamSettings(state,input){
 const permissions=input.permissions??[];
 if(!Array.isArray(permissions)||permissions.some(p=>!TEAM_PERMISSIONS.includes(p)))throw Error('Invalid staff permission');
 const serviceIds=input.serviceIds??[];
 if(!Array.isArray(serviceIds)||serviceIds.some(id=>!state.services?.some(s=>s.id===id)))throw Error('Unknown service assignment');
 const raw=String(input.commission??((input.commissionBps??0)/100)).trim().replace(',','.');
 if(!/^\d{1,3}(?:\.\d{1,2})?$/.test(raw)||Number(raw)>100)throw Error('Commission must be 0–100%');
 const status=input.status??'offline';if(!STAFF_STATUS.includes(status))throw Error('Invalid staff availability');
 return {managementScope:input.role==='Administrator'&&input.managementScope==='all-locations'?'all-locations':'assigned-location',title:String(input.title??'').trim().slice(0,80),permissions:[...new Set(permissions)],serviceIds:[...new Set(serviceIds)],commissionBps:Math.round(Number(raw)*100),status,schedule:normalizeHours(input.schedule),timezone:normalizeZone(input.timezone)};
}
// Preview policy only; never an authorization grant for an actual account.
export function staffPreviewCan(staff,permission){return !!staff?.active&&TEAM_PERMISSIONS.includes(permission)&&Array.isArray(staff.permissions)&&staff.permissions.includes(permission)}
export function staffLiveCan(){return false}
