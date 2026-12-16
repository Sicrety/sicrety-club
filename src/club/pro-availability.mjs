export const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const clock=/^(?:[01]\d|2[0-3]):[0-5]\d$/;
export function normalizeHours(input=[]){
 if(!Array.isArray(input))throw Error('Invalid opening hours');
 const rows=input.map(({day,start,end})=>{if(!DAYS.includes(day)||!clock.test(start)||!clock.test(end)||start>=end)throw Error('Choose valid opening hours');return {day,start,end}});
 for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++)if(rows[i].day===rows[j].day&&rows[i].start<rows[j].end&&rows[j].start<rows[i].end)throw Error('Opening hours overlap');
 return rows;
}
export function normalizeZone(zone='America/Sao_Paulo'){try{new Intl.DateTimeFormat('en',{timeZone:zone}).format();return zone}catch{throw Error('Choose a valid time zone')}}
export function openingStatus(location,now=new Date()){
 if(!location.active)return 'Inactive';
 if(location.openingMode==='closed')return 'Closed';
 if(location.openingMode==='appointment')return 'By appointment';
 if(!location.schedule?.length)return 'Hours not configured';
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:normalizeZone(location.timezone),weekday:'long',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]));
 const t=parts.hour+':'+parts.minute;return location.schedule.some(x=>x.day===parts.weekday&&x.start<=t&&t<x.end)?'Open (scheduled)':'Closed (scheduled)';
}
export function normalizeAvailability(p){return {online:!!p.available&&p.status==='online'&&p.visible,inPerson:!!p.inPerson,byAppointment:!!p.byAppointment};}
export function availabilityLabels(p){if(!p?.visible||p.status==='invisible')return [];const a=normalizeAvailability(p);return [a.online?'Available online':null,a.inPerson?'Available for professional services':null,a.byAppointment?'By appointment':null].filter(Boolean)}
