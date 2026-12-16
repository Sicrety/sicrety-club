import {useState} from 'react';
import {Bookmark,Search,FolderPlus} from 'lucide-react';
import {useLocale} from '../i18n/LocaleProvider.jsx';
import {postMedia} from './posts-pro.mjs';
import {homePosts} from './showcase.mjs';
import {MediaFrame} from './MemberMediaStudio';
export default function SavedLibrary({state,pics,open,renderPost,send,go}){
 const {t}=useLocale();
 const [query,Q]=useState(''),[kind,K]=useState('all'),[active,A]=useState(''),[name,N]=useState(''),[selected,S]=useState([]),[editing,E]=useState(false);
 const collections=state.savedCollections||[];
 const available=homePosts(state,'For You','').filter(p=>state.saved.includes(p.id));
 const current=collections.find(c=>c.id===active);
 const shown=available.filter(p=>(!current||current.ids.includes(p.id))&&`${p.title||''} ${p.text||''}`.toLowerCase().includes(query.toLowerCase())&&(kind==='all'||postMedia(p,pics).some(m=>m.kind===kind)));
 function edit(c){N(c?.name||'');S(c?.ids.filter(id=>available.some(p=>p.id===id))||[]);A(c?.id||'');E(true)}
 return <div className="club-saved-library"><header className="club-saved-intro"><Bookmark size={30}/><div><h3>Your private library</h3><small>Organize saved publications without copying media.</small></div><button className="m98-primary" onClick={()=>edit(null)}><FolderPlus size={18}/> New collection</button></header>
 <nav className="club-saved-collections"><button aria-pressed={!current} onClick={()=>{A('');E(false)}}>All saved · {available.length}</button>{collections.map(c=><button key={c.id} aria-pressed={c.id===active} onClick={()=>{A(c.id);E(false)}}>{c.name} · {c.ids.filter(id=>available.some(p=>p.id===id)).length}</button>)}</nav>
 {current&&!editing&&<div className="club-saved-tools"><button onClick={()=>edit(current)}>Edit collection</button><button onClick={()=>{if(window.confirm(t('Delete collection? Saved publications will remain.'))){send('saved-collection-delete',current.id);A('')}}}>Delete collection</button></div>}
 {editing&&<form className="club-saved-editor" onSubmit={e=>{e.preventDefault();if(!name.trim())return;const id=current?.id||crypto.randomUUID();send('saved-collection-set',id,{name,ids:selected});A(id);E(false)}}><label>Collection name<input maxLength={80} value={name} onChange={e=>N(e.target.value)} required/></label><div className="club-saved-select">{available.map(p=><label key={p.id}><input type="checkbox" checked={selected.includes(p.id)} onChange={e=>S(old=>e.target.checked?[...old,p.id]:old.filter(id=>id!==p.id))}/>{p.title||p.text}</label>)}</div><div className="club-saved-tools"><button type="button" onClick={()=>E(false)}>Cancel</button><button className="m98-primary" disabled={!name.trim()}>Save collection</button></div></form>}
 <div className="club-saved-filters"><label><Search size={18}/><input placeholder="Search saved posts" aria-label="Search saved posts" value={query} onChange={e=>Q(e.target.value)}/></label><select aria-label="Media type" value={kind} onChange={e=>K(e.target.value)}><option value="all">All media</option><option value="image">Photos</option><option value="video">Videos</option></select></div>
 {!shown.length?<div className="club-saved-empty"><Bookmark size={44}/><h3>{available.length?'No matching publications':'No saved publications yet'}</h3><p>{available.length?'Choose another filter or collection.':'Save a post from your feed to find it here.'}</p><button className="m98-primary" onClick={()=>go('Feed')}>Explore feed</button></div>:<div className="club-saved-grid">{shown.map(p=>{const items=postMedia(p,pics);return items.length?<article key={p.id} className="club-saved-card"><button className="club-saved-cover" onClick={()=>open(items,0,p)}><MediaFrame item={items[0]} ratio="4 / 5"/><span>{items.length} · Media</span></button><strong>{p.title||p.text}</strong><button onClick={()=>send('save',p.id)}>Remove from saved</button></article>:<div key={p.id}>{renderPost(p)}</div>})}</div>}
 </div>
}
