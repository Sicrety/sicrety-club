import {createElement} from 'react';
import {useLocale} from './LocaleProvider.jsx';
import {renderTemplate} from './catalog-validation.mjs';
export function SicretyAutoText({value}){const {t}=useLocale();return typeof value==='string'?t(value):value;}
export function SicretyAutoTemplate({value,values}){const {t}=useLocale();return renderTemplate(t(value),values);}
export function SicretyLocalizedElement({as,i18nAttributes={},i18nOption=null,children,...props}){const {t}=useLocale();for(const [name,keys] of Object.entries(i18nAttributes))if(keys.includes(props[name]))props[name]=t(props[name]);if(as==='option'&&i18nOption!==null){if(!Object.hasOwn(props,'value'))props.value=i18nOption;children=t(i18nOption);}return createElement(as,props,children);}
