import {useId} from 'react'
const regions=[['Brazil','São Paulo','São Paulo'],['Brazil','Rio de Janeiro','Rio de Janeiro'],['Brazil','Minas Gerais','Uberlândia'],['Brazil','Minas Gerais','Belo Horizonte'],['Portugal','Lisbon','Lisbon']]
const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
export default function LocationFields({value,onChange,profile=false}){
 const id=useId();const matches=(field,filter)=>[...new Set(regions.filter(filter).map(r=>r[field]))];const country=norm(value.country),region=norm(value.region);
 const options=[matches(0,()=>true),matches(1,r=>!country||norm(r[0])===country),matches(2,r=>(!country||norm(r[0])===country)&&(!region||norm(r[1])===region))];
 return <div className="club-location-fields">{profile&&<div className="club-location-heading"><h3>Location & privacy</h3><p>Choose your approximate location. Exact addresses and GPS are not collected here.</p></div>}{['country','region','city'].map((key,i)=><label key={key}><span>{['Country','State / Region','City'][i]}</span><input list={id+'-'+key} value={value[key]||''} maxLength={80} onChange={e=>onChange(key,e.target.value)} autoComplete="off"/><datalist id={id+'-'+key}>{options[i].map(v=><option key={v} value={v}/>)}</datalist></label>)}{profile&&<p className="club-location-preview"><strong>Location preview</strong> · {value.visibility==='public'&&value.locationVisible?[value.city,value.region,value.country].filter(Boolean).join(', ')||'Location hidden':'Location hidden'}</p>}</div>
}
