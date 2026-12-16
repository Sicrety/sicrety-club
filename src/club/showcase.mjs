export const HOME_FILTERS=['For You','Following','Friends','Trending'];
export function homePosts(state,filter,query=''){
 const q=query.trim().toLowerCase();return state.posts.filter(p=>!state.blocked.includes(p.author)&&(p.author==='Alex Morgan'||p.visibility==='public'||p.visibility==='club')&&(filter!=='Following'||state.following.includes(p.author))&&(filter!=='Friends'||state.friends[p.author]==='accepted')&&(filter!=='Trending'||/#\p{L}/u.test(p.text))&&`${p.title||''} ${p.text}`.toLowerCase().includes(q));
}
export function showcaseItems(state,owner=false){const visible=x=>owner||x.active===true;return {plans:state.plans.filter(visible),services:state.services.filter(visible),assets:owner?state.assets||[]:[],slots:state.slots};}
export function quotePrice(price,currency){if(!Number.isFinite(price)||price<0||!['USDX','SICY'].includes(currency))throw Error('Invalid quote');return (price/(currency==='SICY'?.30:1)).toFixed(2);}

// Local presentation policy only; server authorization is required in production.
export function canPreviewShowcase(profile,view){return view==='owner'||(view==='visitor'&&profile?.visibility==='public');}
