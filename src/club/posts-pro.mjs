import {clamp} from './media-studio.mjs';
export const ratios={'Original':'auto','1:1':'1 / 1','4:5':'4 / 5','9:16':'9 / 16','16:9':'16 / 9'};
export const postMedia=(post,demo=[])=>Array.isArray(post?.items)?post.items:post?.id==='p2'?demo:post?.media?[post.media]:[];
export const framing=m=>({x:clamp(m?.x,0,100,50),y:clamp(m?.y,0,100,50),zoom:clamp(m?.zoom,1,5,1),ratio:Object.hasOwn(ratios,m?.ratio)?m.ratio:'4:5',brightness:clamp(m?.brightness,50,150,100),contrast:clamp(m?.contrast,50,150,100),saturation:clamp(m?.saturation,0,200,100),rotate:[0,90,180,270].includes(m?.rotate)?m.rotate:0});
export const frameStyle=m=>{const f=framing(m);return {objectFit:'cover',objectPosition:`${f.x}% ${f.y}%`,transform:`scale(${f.zoom}) rotate(${f.rotate}deg)`,transformOrigin:`${f.x}% ${f.y}%`,filter:`brightness(${f.brightness}%) contrast(${f.contrast}%) saturate(${f.saturation}%)`}};
export const canViewPost=(s,profile,post,visitor)=>{if(!visitor||s.blocked.includes(visitor))return false;const approved=s.followers.includes(visitor),friend=s.friends[visitor]==='accepted';if(profile!=='public'&&!approved)return false;return post.visibility==='public'||post.visibility==='approved'&&approved||post.visibility==='friends'&&friend};
export const seedDetails={title:'Night at SICRETY Club',description:'Private lounge, memorable moments 🖤✨🥂',tags:'SICRETY PrivateClub NightMood',visibility:'approved',comments:true,likes:true};

// Normalized cover geometry: coordinates are fractions of the available pan range.
export function cropGeometry(width,height,ratio,item={}) {
 const f=framing(item), a=Number(ratio), w=Number(width),h=Number(height);
 if(![a,w,h].every(n=>Number.isFinite(n)&&n>0))return null;
 const quarter=f.rotate%180!==0, rw=quarter?h:w,rh=quarter?w:h;
 const scale=Math.max(a/rw,1/rh)*f.zoom, bw=rw*scale,bh=rh*scale;
 return {width:w*scale/a*100,height:h*scale*100,left:(bw/2-(bw-a)*f.x/100)/a*100,top:(bh/2-(bh-1)*f.y/100)*100,panX:Math.max(0,bw/a-1),panY:Math.max(0,bh-1)};
}
