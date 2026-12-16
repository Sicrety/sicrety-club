import {useLocale} from '../i18n/LocaleProvider'
import {Upload} from 'lucide-react'
export default function ClubFilePicker({multiple=false,...props}) {
 const {t}=useLocale();
 const label=t(multiple?'Choose files':'Choose file');
 return <span className="club-file-picker"><span className="club-file-picker-face" aria-hidden="true"><Upload size={20}/><span>{label}</span></span><input {...props} type="file" multiple={multiple} aria-label={label}/></span>
}
