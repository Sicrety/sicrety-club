import {useLocale} from '../i18n/LocaleProvider.jsx';
import {useEffect,useState} from 'react';
import MemberExperience from './MemberExperience';
import {profileKey,loadPreview,unpackPreview,clearPreview} from './local-profile.mjs';
import './personal-preview.css';
export default function PersonalPreview({role='member'}){const {t:tr}=useLocale();
 const [mode,M]=useState('personal'),[revision,R]=useState(0),[loaded,L]=useState(null),[error,E]=useState(''),[busy,B]=useState(false);const key=profileKey(role,mode);
 useEffect(()=>{let live=true,urls=[];L(null);E('');loadPreview(key).then(raw=>{if(!live)return;const data=raw?unpackPreview(raw):{snapshot:null,urls:[]};urls=data.urls;L({key,...data})}).catch(()=>{if(live){E('Local storage unavailable. You can still preview without saving.');L({key,snapshot:null,urls:[]})}});return()=>{live=false;urls.forEach(u=>URL.revokeObjectURL(u))}},[key,revision]);
 return <><div className="sp98-switch"><span>Local profile preview · Not a real account</span><button disabled={busy} aria-pressed={mode==='demo'} onClick={()=>M('demo')}>Explore demo</button><button disabled={busy} aria-pressed={mode==='personal'} onClick={()=>M('personal')}>Create your profile</button><button disabled={busy} onClick={async()=>{if(!window.confirm('Delete this saved preview on this browser?'))return;try{await clearPreview(key);R(x=>x+1)}catch{E('Unable to clear local storage.')}}}>Reset preview</button>{error&&<span role="alert">{tr(error)}</span>}</div>{loaded?.key===key?<MemberExperience key={`${key}:${revision}`} accountRole={role} personal={mode==='personal'} initial={loaded.snapshot} storageKey={key} onSaving={B}/>:<p role="status">Loading local preview…</p>}</>
}
