import {audioSettings,localAsset} from './cover-audio.mjs'
import {framing,canViewPost} from './posts-pro.mjs'
export const STORY_TTL=86400000;
export function storyMedia(m){return m&&['image','video'].includes(m.kind)&&typeof m.url==='string'?{...m,...framing(m),ratio:'9:16'}:null}
export function storyTrim(duration,start=0,end=duration){const d=Number(duration);if(!Number.isFinite(d)||d<=0)return {start:0,end:0};const a=Math.max(0,Math.min(d-.01,Number(start)||0)),b=Math.min(d,a+60,Math.max(a+.01,Number(end)||d));return {start:a,end:b}}
export function storyRecord(a){const media=storyMedia(a.media),text=String(a.text||'').trim().slice(0,500);if(!media&&!text||!Number.isFinite(a.now))return null;const visibility=['private','friends','approved','public'].includes(a.visibility)?a.visibility:'private';return {id:a.eventId,text,media,customCover:localAsset(a.customCover)?a.customCover:null,audio:audioSettings(a.audio),visibility,overlay:String(a.overlay||'').slice(0,160),color:['#ffffff','#FB025A','#000000','#FFD700'].includes(a.color)?a.color:'#ffffff',overlayY:Math.max(5,Math.min(95,Number(a.overlayY)||50)),trim:media?.kind==='video'?storyTrim(a.duration,a.trim?.start,a.trim?.end):null,liked:false,comments:[],seen:false,createdAt:a.now,expiresAt:a.now+STORY_TTL}}
export const activeStories=(stories,now)=>stories.filter(s=>s.expiresAt>now);
export const canViewStory=(s,profile,story,visitor,now)=>story.expiresAt>now&&canViewPost(s,profile,story,visitor);

export function storyInteraction(story,action){
 if(!story||!Number.isFinite(action.now)||story.expiresAt<=action.now)return story;
 if(action.type==='story-seen')return {...story,seen:true};
 if(action.type==='story-like')return {...story,liked:!story.liked};
 if(action.type==='story-comment'&&action.text?.trim())return {...story,comments:[...(story.comments||[]),action.text.trim().slice(0,500)]};
 return story;
}
export const storyRing=(stories,now)=>activeStories(stories,now).length?'active':'empty';
