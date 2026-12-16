export const initialCommunication=()=>({stories:[],notifications:[],messages:[]})
export function addStory(state,{id,text,slot,now=Date.now()}){if(!id||!String(text).trim())throw Error('Story text required');return {...state,stories:[{id,text:String(text).trim().slice(0,500),slot,expiresAt:now+86400000},...state.stories],notifications:[{id:`story-${id}`,text:'Demo story created',read:false},...state.notifications]}}
export const activeStories=(state,now=Date.now())=>state.stories.filter(s=>s.expiresAt>now)
export const markRead=(state,id)=>({...state,notifications:state.notifications.map(n=>n.id===id?{...n,read:true}:n)})
export const communicationAdapter=Object.freeze({mode:'demo',async send(){throw Error('Messaging server unavailable')},async call(){throw Error('Call server unavailable')},async broadcast(){throw Error('Streaming server unavailable')},async upload(){throw Error('Media server unavailable')}})
