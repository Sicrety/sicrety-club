// Demo state only: no network, credentials, uploads or financial operations.
export const initialFeed = () => ({posts:[{id:'p1',author:'Isabella Rose',text:'Welcome to our creative community!',slot:'creator-post-01',likes:[],comments:[]},{id:'p2',author:'Alex Morgan',text:'Exploring the Club and meeting new friends.',slot:'member-post-01',likes:[],comments:[]},{id:'p3',author:'Velvet Private Lounge',text:'Discover our upcoming cultural events.',slot:'business-event-01',likes:[],comments:[]}],following:[],friends:{},saved:[]})
export function reduceFeed(state,action){
 const {type,id,actor,text}=action;
 const toggle=(xs,x)=>xs.includes(x)?xs.filter(v=>v!==x):[...xs,x];
 if(type==='publish'&&text?.trim())return {...state,posts:[{id,author:actor,text:text.trim().slice(0,2000),slot:action.slot||null,likes:[],comments:[]},...state.posts]};
 if(type==='follow')return {...state,following:toggle(state.following,id)};
 if(type==='save')return {...state,saved:toggle(state.saved,id)};
 if(type==='friend')return {...state,friends:{...state.friends,[id]:state.friends[id]==='pending'?'none':'pending'}};
 if(type==='accept-demo'&&state.friends[id]==='pending')return {...state,friends:{...state.friends,[id]:'accepted'}};
 if(type==='unfriend')return {...state,friends:{...state.friends,[id]:'none'}};
 if(type==='like'||type==='comment')return {...state,posts:state.posts.map(p=>p.id!==id?p:type==='like'?{...p,likes:toggle(p.likes,actor)}:text?.trim()?{...p,comments:[...p.comments,{author:actor,text:text.trim().slice(0,500)}]}:p)};
 return state;
}
export const canMessage=(state,id)=>state.friends[id]==='accepted';
