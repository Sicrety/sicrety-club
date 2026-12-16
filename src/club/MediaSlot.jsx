import {useRef} from 'react'
import photo1 from '../assets/club-media/member-cover.webp'
import photo2 from '../assets/club-media/member-avatar.webp'
import photo3 from '../assets/club-media/member-post-01.webp'
import photo4 from '../assets/club-media/member-post-02.webp'
import photo5 from '../assets/club-media/member-post-03.webp'
import photo6 from '../assets/club-media/member-post-04.webp'
import './media-slot.css'
const images=Object.freeze({'member-cover':photo1, 'member-avatar':photo2, 'member-post-01':photo3, 'member-post-02':photo4, 'member-post-03':photo5, 'member-post-04':photo6})
export function MediaSlot({slot,className='',style={}}){
 const viewer=useRef(null)
 if(!slot)return null
 const image=images[slot.name]
 if(image)return <div className={`sc87-media sc97-photo sc97-${slot.name} ${className}`} style={{aspectRatio:slot.ratio,...style}}><button type="button" className="sc97-open" aria-label={`Enlarge ${slot.name}`} onClick={()=>viewer.current.showModal()}><img src={image} alt={`Fictional Club profile: ${slot.name}`} loading={slot.name.endsWith('cover')?'eager':'lazy'}/></button><dialog ref={viewer} className="sc97-viewer" aria-label="Photo viewer" onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}><button type="button" autoFocus onClick={()=>viewer.current.close()} aria-label="Close photo">×</button><img src={image} alt={`Full photo: ${slot.name}`}/></dialog></div>
 return <div className={`sc87-media ${className}`} style={{aspectRatio:slot.ratio,...style}} role="img" aria-label={`Reserved image: ${slot.name}, ${slot.width} by ${slot.height} pixels`}><span>IMAGE RESERVED</span><small>{slot.name}.webp</small><small>{slot.width} × {slot.height}</small></div>
}
