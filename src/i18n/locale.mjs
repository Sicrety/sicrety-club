import {homeExtraDictionaries} from './home-extra.mjs'
import {heroDictionaries} from './hero-translations.mjs'
import {languageRows,globalDictionaries} from './global-languages.mjs'
export const LANGUAGES = Object.freeze(languageRows.map(Object.freeze))
export const LOCALE_KEY = 'sicrety-global-locale-v1'
export const ZONE_KEY = 'sicrety-global-timezone-v1'
export const PLANNED_LOCALES = Object.freeze(['de','it','fr','fil','nl','ja','pl','uk','ro','th','ko','ru','zh-CN','hi','ar','tr','vi'])
function supportedLocale(value) {
  if(typeof value !== 'string' || !value.trim()) return null
  const tag=value.trim().replace(/_/g,'-').toLowerCase()
  const base=tag.split('-')[0]
  if(base==='tl') return 'fil'
  return LANGUAGES.find(([id])=>id.toLowerCase()===tag)?.[0] ?? LANGUAGES.find(([id])=>id.toLowerCase().split('-')[0]===base)?.[0] ?? null
}
export function normalizeLocale(value) { return supportedLocale(value) ?? 'en' }
export function detectBrowserLocale(values) {
  for(const value of Array.isArray(values)?values:[values]) {
    const match=supportedLocale(value)
    if(match) return match
  }
  return 'en'
}
export function normalizeZone(value) {
  if (typeof value !== 'string' || !value.trim() || /^[+-]/.test(value)) return null
  try { return new Intl.DateTimeFormat('en',{timeZone:value.trim()}).resolvedOptions().timeZone } catch { return null }
}
export function readPreferences(storage, browserLocale='en', browserZone='UTC') {
  let locale, zone
  try { locale=storage?.getItem(LOCALE_KEY); zone=storage?.getItem(ZONE_KEY) } catch { /* storage unavailable */ }
  return {locale:supportedLocale(locale) ?? detectBrowserLocale(browserLocale), timeZone:normalizeZone(zone)||normalizeZone(browserZone)||'UTC'}
}
export function persistPreferences(storage, prefs) {
  try { storage?.setItem(LOCALE_KEY,prefs.locale); storage?.setItem(ZONE_KEY,prefs.timeZone) } catch { /* session remains usable */ }
}
export function formatInstant(value, prefs, options={dateStyle:'medium',timeStyle:'short'}) {
  // Require an absolute instant; never interpret a wall-clock time in the host zone.
  if (typeof value==='string' && !/(?:Z|[+-]\d{2}:\d{2})$/i.test(value)) throw new RangeError('Absolute timestamp required')
  if (!(value instanceof Date) && typeof value!=='number' && typeof value!=='string') throw new RangeError('Absolute timestamp required')
  const date = new Date(value)
  if (!Number.isFinite(date.getTime())) throw new RangeError('Invalid timestamp')
  return new Intl.DateTimeFormat(normalizeLocale(prefs.locale),{...options,timeZone:normalizeZone(prefs.timeZone)||'UTC'}).format(date)
}
const rows = [
["Privacy is", "Privacidade é", "La privacidad es"],
["Freedom.", "liberdade.", "libertad."],
["A permissionless ecosystem for fair participation and open finance.", "Um ecossistema sem permissão para participação justa e finanças abertas.", "Un ecosistema sin permisos para una participación justa y finanzas abiertas."],
["Start Trading ↗", "Começar a negociar ↗", "Comenzar a operar ↗"],
["Explore Ecosystem", "Explorar ecossistema", "Explorar ecosistema"],
["Fair for Everyone", "Justo para todos", "Justo para todos"],
["Built on EROS", "Construído sobre EROS", "Construido sobre EROS"],
["Total Value Locked", "Valor total bloqueado", "Valor total bloqueado"],
["24h Volume", "Volume em 24h", "Volumen en 24h"],
["Total Swaps", "Total de trocas", "Total de intercambios"],
["Total Users", "Total de usuários", "Total de usuarios"],
["Provide liquidity and earn fees.", "Forneça liquidez e receba taxas.", "Proporciona liquidez y recibe comisiones."],
["Create your own tokens, simply.", "Crie seus próprios tokens com simplicidade.", "Crea tus propios tokens fácilmente."],
["Stake and discover new projects.", "Faça staking e descubra novos projetos.", "Haz staking y descubre nuevos proyectos."],
["Explore assets across the ecosystem.", "Explore ativos do ecossistema.", "Explora activos del ecosistema."],
["Verifiable randomness for Web3.", "Aleatoriedade verificável para Web3.", "Aleatoriedad verificable para Web3."],
["Get test tokens for development.", "Obtenha tokens de teste para desenvolvimento.", "Obtén tokens de prueba para desarrollo."],
["Not yet implemented", "Ainda não implementado", "Todavía no implementado"],
["Limit", "Limite", "Límite"],
["MAINNET · COMING SOON", "MAINNET · EM BREVE", "MAINNET · PRÓXIMAMENTE"],
["Sale allocation", "Alocação da venda", "Asignación de la venta"],
["Genesis price", "Preço Genesis", "Precio Genesis"],
["Proceeds for liquidity", "Receita para liquidez", "Ingresos para liquidez"],
["Sale details", "Detalhes da venda", "Detalles de la venta"],
["Purchases not open", "Compras ainda indisponíveis", "Compras aún no disponibles"],
["Planned SICY Genesis Sale", "Venda Genesis SICY planejada", "Venta Genesis SICY prevista"],
['Home','Início','Inicio'],['Network','Rede','Red'],['Technology','Tecnologia','Tecnología'],['Build','Desenvolvimento','Desarrollo'],['Platform','Plataforma','Plataforma'],['Community','Comunidade','Comunidad'],['Club','Clube','Club'],['Whitepaper','Whitepaper','Whitepaper'],['Testnet','Testnet','Testnet'],['Mainnet','Mainnet','Mainnet'],['Genesis Sale','Venda Genesis','Venta Genesis'],['Network Status','Estado da rede','Estado de la red'],['Network status','Estado da rede','Estado de la red'],['Nodes','Nós','Nodos'],['EROS Consensus','Consenso EROS','Consenso EROS'],['Mining','Mineração','Minería'],['Native VRF','VRF nativa','VRF nativa'],['Security','Segurança','Seguridad'],['Developers','Desenvolvedores','Desarrolladores'],['Documentation','Documentação','Documentación'],['Releases','Versões','Versiones'],['Faucet','Faucet','Faucet'],['Swap','Swap','Swap'],['Liquidity','Liquidez','Liquidez'],['Token Factory','Fábrica de tokens','Fábrica de tokens'],['Launchpool','Launchpool','Launchpool'],['Global Markets','Mercados globais','Mercados globales'],['Draw Liquidity','Liquidez do Draw','Liquidez de Draw'],['SICRETY Draw Liquidity','Liquidez do SICRETY Draw','Liquidez de SICRETY Draw'],['Connect Wallet','Conectar carteira','Conectar billetera'],['Project','Projeto','Proyecto'],['About','Sobre','Acerca de'],['Privacy Policy','Política de privacidade','Política de privacidad'],['Terms & Conditions','Termos e condições','Términos y condiciones'],['Risk Disclosure','Aviso de riscos','Aviso de riesgos'],['Pre-launch preview · Transactions disabled','Prévia de lançamento · Transações desativadas','Vista previa de lanzamiento · Transacciones desactivadas'],['Official pre-launch preview','Prévia oficial de lançamento','Vista previa oficial de lanzamiento'],['A permissionless Layer 1 network powered by EROS Consensus.','Uma rede Layer 1 sem permissão, com consenso EROS.','Una red Layer 1 sin permisos, con consenso EROS.'],['Privacy is Freedom.','Privacidade é liberdade.','La privacidad es libertad.'],['One wallet. One fair chance.','Uma carteira. Uma chance justa.','Una billetera. Una oportunidad justa.'],['Language','Idioma','Idioma'],['Time zone','Fuso horário','Zona horaria'],['Regional preferences','Preferências regionais','Preferencias regionales'],['Some page content remains in English.','Parte do conteúdo das páginas permanece em inglês.','Parte del contenido de las páginas permanece en inglés.'],['Back to top','Voltar ao topo','Volver arriba'],['Switch to light mode','Alternar para tema claro','Cambiar a tema claro'],['Switch to dark mode','Alternar para tema escuro','Cambiar a tema oscuro'],['Toggle navigation','Alternar navegação','Alternar navegación'],['Application network','Rede da aplicação','Red de la aplicación'],['Open sidebar','Abrir menu lateral','Abrir menú lateral'],['Close sidebar','Fechar menu lateral','Cerrar menú lateral'],['Loading SICRETY…','Carregando SICRETY…','Cargando SICRETY…'],['Institutional navigation','Navegação institucional','Navegación institucional'],['Mobile institutional navigation','Navegação institucional móvel','Navegación institucional móvil'],['Legal information','Informações legais','Información legal'],['Example time','Exemplo de horário','Ejemplo de hora']
]
const dictionaries = Object.fromEntries(['pt-BR','es'].map((lang,i)=>[lang,new Map(rows.map(row=>[row[0],row[i+1]]))]))
export function translate(locale,key) {const id=normalizeLocale(locale);if(key==='Privacy is Freedom.'&&heroDictionaries[id])return heroDictionaries[id].get('Privacy is')+(['ja','zh-CN'].includes(id)?'':' ')+heroDictionaries[id].get('Freedom.');return dictionaries[normalizeLocale(locale)]?.get(key) ?? globalDictionaries[normalizeLocale(locale)]?.get(key) ?? heroDictionaries[normalizeLocale(locale)]?.get(key) ?? homeExtraDictionaries[normalizeLocale(locale)]?.get(key) ?? key}

export function hasTranslation(locale,key){const id=normalizeLocale(locale);if(key==='Privacy is Freedom.'&&heroDictionaries[id])return true;return [dictionaries,globalDictionaries,heroDictionaries,homeExtraDictionaries].some(group=>group[id]?.has(key)===true)}
