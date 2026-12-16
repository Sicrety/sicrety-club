import {memberState,memberReducer} from './member-social.mjs';
import {profileDefaults} from './profile.mjs';
export function createMemberDemo(images,now=Date.now()){
 if(!Array.isArray(images)||images.length!==6||images.some(x=>typeof x!=='string'||!x)||!Number.isFinite(now))throw Error('Invalid demo assets');
 const item=(n,id,ratio='Original')=>({id,url:images[n-1],kind:'image',name:`Demo photo ${n}`,ratio,x:50,y:50,zoom:1,brightness:100,contrast:100,saturation:100,rotate:0});
 const profile={...profileDefaults('member'),name:'Isabella Velvet',bio:'Elegance, mystery and freedom. ✨🌹 · Lifestyle, fashion, music & travel · Fictional demo profile',visibility:'private',locationVisible:false,country:'',region:'',city:'',username:'isabellavelvet',age:29};
 let social={...memberState(),posts:[],incoming:['Sophia Miller']};
 const entries=[['Evening moments','A little elegance after dark. ✨',[1,2]],['Private lounge','Music, conversation and memorable moments. 🌹',[3,4]],['Club lifestyle','Beyond ordinary. 💎',[5,6]]];
 // Seed only newly created fictional demos; never migrate personal accounts.
 social=memberReducer(social,{type:'accept-incoming',id:'Sophia Miller',eventId:'demo-friend-sophia'});
 social=memberReducer(social,{type:'friend',id:'James Carter'});
 social=memberReducer(social,{type:'accept-demo',id:'James Carter'});
 social={...social,messages:[{id:'demo-chat-1',peer:'Sophia Miller',text:'Welcome to the Club, Isabella! 🌹',direction:'in',read:true},{id:'demo-chat-2',peer:'Sophia Miller',text:'Thank you, Sophia! ✨',direction:'out',read:true},{id:'demo-chat-3',peer:'Sophia Miller',text:'How was your evening?',direction:'in',read:false},{id:'demo-chat-4',peer:'James Carter',text:'Hello from Lisbon! 👋',direction:'in',read:false}]};
 const ids=[];
 entries.forEach(([title,description,nums],i)=>{const items=nums.map(n=>item(n,`demo-isabella-media-${n}`));ids.push(...items.map(m=>m.id));social=memberReducer(social,{type:'publish',id:`demo-isabella-post-${i+1}`,eventId:`demo-isabella-event-${i+1}`,actor:'Alex Morgan',text:description,items,detail:{title,description,tags:['Lifestyle','SICRETY'],visibility:'private',comments:true,likes:true}});social={...social,posts:social.posts.map(p=>p.id===`demo-isabella-post-${i+1}`?{...p,createdAt:now-(3-i)*3600000}:p)};});
 social=memberReducer(social,{type:'story',id:'demo-isabella-story',eventId:'demo-isabella-story',now,media:item(6,'demo-isabella-story-media','9:16'),overlay:'Beyond ordinary. ✨',text:'A moment at the Club.',visibility:'private'});
 return {profile,social,coverPic:item(1,'cover'),avatarPic:item(6,'avatar','1:1'),albums:[{name:'Club lifestyle',description:'Fictional editorial collection.',ids}],postDraft:null};
}
