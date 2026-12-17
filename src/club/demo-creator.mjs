import {memberState,memberReducer} from './member-social.mjs';
import {profileDefaults} from './profile.mjs';
import {emptyPro} from './creator-pro.mjs';
export function createCreatorDemo(images,now=Date.now()){
 const keys=['avatar','cover','post-01','post-02','post-03','post-04','post-05','post-06','story-01'];
 if(!images||keys.some(k=>typeof images[k]!=='string'||!images[k])||!Number.isFinite(now))throw Error('Invalid creator demo assets');
 const item=(key,id,ratio='Original')=>({id,url:images[key],kind:'image',name:`Valentina Noir — ${key}`,ratio,x:50,y:50,zoom:1,brightness:100,contrast:100,saturation:100,rotate:0});
 const profile={...profileDefaults('creator'),name:'Valentina Noir',username:'valentinanoir',age:30,bio:'Fashion editorial · Luxury lifestyle · Creative photography · Fictional creator demo',visibility:'private',locationVisible:false,country:'',region:'',city:''};
 let social={...memberState(),posts:[],incoming:[],notifications:[]};
 const entries=[['Burgundy editorial','A new editorial in velvet and gold.',['post-01','post-02']],['Behind the scenes','A glimpse of my creative process.',['post-03','post-04']],['Portrait collection','Light, color and expression.',['post-05','post-06']]];
 const albums=[];
 entries.forEach(([title,description,keys],i)=>{const items=keys.map(k=>item(k,`demo-valentina-${k}`));const id=`demo-valentina-post-${i+1}`;social=memberReducer(social,{type:'publish',id,eventId:id,actor:'Alex Morgan',text:description,items,detail:{title,description,tags:['Fashion','Photography'],visibility:'private',comments:true,likes:true}});social={...social,posts:social.posts.map(p=>p.id===id?{...p,createdAt:now-(3-i)*3600000}:p)};albums.push({name:title,description,ids:items.map(m=>m.id)});});
 social=memberReducer(social,{type:'story',id:'demo-valentina-story',eventId:'demo-valentina-story',now,media:item('story-01','demo-valentina-story-media','9:16'),text:'Behind the scenes',overlay:'Valentina Noir',visibility:'private'});
 return {profile,social,coverPic:item('cover','cover'),avatarPic:item('avatar','avatar','1:1'),albums,postDraft:null,professional:emptyPro()};
}
