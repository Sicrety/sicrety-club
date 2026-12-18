import ts from 'typescript';
import fs from 'node:fs';
import path from 'node:path';
import {MEMBER_GROUPS} from '../../src/club/member-nav.mjs';
import {TEAM} from '../../src/club/business.mjs';
import {BUSINESS_TABS,TEAM_ROLES} from '../../src/club/business-workspace.mjs';
import {PRO_TABS} from '../../src/club/creator-pro.mjs';
import {DAYS} from '../../src/club/pro-availability.mjs';
import {STAFF_STATUS} from '../../src/club/team-permissions.mjs';
import {APPOINTMENT_STATES} from '../../src/club/business-calendar.mjs';
import {CLUB_MEMBERSHIP_PRICES} from '../../src/config/club-membership-pricing.mjs';
import {HOME_FILTERS} from '../../src/club/showcase.mjs';
export function systemKeys(){const keys=new Set([...TEAM.flatMap(p=>[p.gender,p.mode,p.category,p.title]),'Team & services','Overview','Reservations & finance','Hours','Gender','Mode','Other identities','Not specified','Local preview updated. Not saved to a server.','Customer','Assigned staff',...CLUB_MEMBERSHIP_PRICES.flatMap(t=>[t.name,t.description]),...MEMBER_GROUPS.flatMap(([g,t])=>[g,...t]),...BUSINESS_TABS,...TEAM_ROLES,...PRO_TABS,...DAYS,...STAFF_STATUS,...APPOINTMENT_STATES,...HOME_FILTERS,'Professional','Home','Messages','Discover services','Member','Creator','Business','Recent','Faces','Hearts','Reactions','Lifestyle','Nature','Travel','Active','Inactive','Closed','Open','By appointment','Hours not configured','start','end','Product name','Category','SKU','Stock quantity','Display name','Professional specialty','Custom job title','Time zone (IANA)','City','Country','Public region (optional)','View','Preview','Save changes on this browser only.']);
 for(const name of fs.readdirSync('src/club')){if(!/\.(?:jsx|mjs)$/.test(name))continue;const file=path.join('src/club',name);const ast=ts.createSourceFile(file,fs.readFileSync(file,'utf8'),ts.ScriptTarget.Latest,true,name.endsWith('jsx')?ts.ScriptKind.JSX:ts.ScriptKind.JS);function walk(n){if((ts.isCallExpression(n)||ts.isNewExpression(n))&&n.arguments?.length&&['Error','RangeError','N','E','SaveStatus','setCustomValidity','field','tr'].includes(n.expression.getText(ast))){const arg=n.expression.getText(ast)==='field'?n.arguments[1]:n.arguments[0];if(arg&&ts.isStringLiteral(arg)&&arg.text)keys.add(arg.text);}ts.forEachChild(n,walk)}walk(ast)}
 const staticCatalogs={
 'src/pages/SicretyNetworkInfo.jsx':['info'],
 'src/pages/SicretyClub.jsx':['categories','experiences','participants','passes'],
 'src/pages/Platform.jsx':['tools'],
 'src/components/SearchPalette.jsx':['items'],
 'src/components/GenesisMembership.jsx':['tiers'],
 'src/pages/PrivacyPolicy.jsx':['sections'],
 'src/pages/TermsConditions.jsx':['sections'],
 'src/pages/RiskDisclosure.jsx':['sections'],
 'src/components/SicretyPinkShell.jsx':['institutional','sideMarkup'],
 'src/components/SicretyFooter.jsx':['groups'],
 'src/pages/Home.jsx':['leftMarkup','bottomMarkup'],
 };
 const human=s=>typeof s==='string'&&/\p{L}/u.test(s)&&!/^[/#]|^(?:https?:|data:)|^\w+\.(?:webp|png|svg|jsx|js)$/.test(s)&&!['women','men','trans','nonbinary','couples','all'].includes(s);
 function addLiteral(s){if(human(s))keys.add(s)}
 function readNode(n,ast,markup=false){if(ts.isStringLiteral(n)||ts.isNoSubstitutionTemplateLiteral(n)){if(markup){for(const m of n.text.matchAll(/>([^<>]+)</g))addLiteral(m[1].trim());for(const m of n.text.matchAll(/(?:title|aria-label)="([^"]+)"/g))addLiteral(m[1]);}else addLiteral(n.text);return;}if(ts.isPropertyAssignment(n)){const name=n.name.getText(ast).replace(/^['"]|['"]$/g,'');if(['id','icon','Icon','to','href','key'].includes(name))return;readNode(n.initializer,ast,markup);return;}ts.forEachChild(n,x=>readNode(x,ast,markup));}
 function crawl(dir){for(const d of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,d.name);if(d.isDirectory()){if(d.name!=='i18n')crawl(file);continue;}if(!d.name.endsWith('.jsx'))continue;const ast=ts.createSourceFile(file,fs.readFileSync(file,'utf8'),ts.ScriptTarget.Latest,true,ts.ScriptKind.JSX);function walk(n){
 if(ts.isVariableDeclaration(n)&&n.initializer&&staticCatalogs[file.replaceAll('\\','/')]?.includes(n.name.getText(ast)))readNode(n.initializer,ast,/Markup$/.test(n.name.getText(ast)));
 if(ts.isCallExpression(n)&&['t','tr'].includes(n.expression.getText(ast))&&n.arguments.length){const collect=x=>{if(ts.isStringLiteral(x))addLiteral(x.text);else if(ts.isConditionalExpression(x)){collect(x.whenTrue);collect(x.whenFalse)}};collect(n.arguments[0]);}
 // Inline arrays used exclusively for UI rendering; only inspect the source literal array, not state.
 if(ts.isCallExpression(n)&&ts.isPropertyAccessExpression(n.expression)&&n.expression.name.text==='map'&&ts.isArrayLiteralExpression(n.expression.expression)&&n.arguments.some(a=>ts.isArrowFunction(a)&&/tr\(|\bt\(/.test(a.getText(ast))))readNode(n.expression.expression,ast);
 ts.forEachChild(n,walk)}walk(ast)}}crawl('src');
 for(const key of ['LIVE','PRE-LAUNCH','COMING LATER','UNAVAILABLE','TESTNET BETA','EXPERIMENTAL','TESTNET','MAINNET','What’s on your mind?','Publish demo post','Wallet connected','Connect wallet','Network configuration pending.','View','Preview','Recent','Faces','Hearts','Reactions','Lifestyle','Nature','Travel','Delivery target','Capacity target','Planned price','Proof compatibility','N+1 · ~5 seconds','100,000 results / block','0.010 USDX / result','EVM & Solana · planned','Request','Verify proof','Architecture'])keys.add(key);
 for(const key of ["Creator workspace", "Audience", "Professional services", "Live & events", "Finance & Web3", "Social", "Discover", "Account", "Professional tools", "Professional Wallet", "My Subscriptions", "Privacy & Security", "Settings & Storage", "Creator Dashboard", "Analytics", "Creator Studio", "My Showcase", "Media Manager", "Exclusive Content", "My Plans", "Subscribers", "Benefits", "Marketing", "My Services", "Availability", "Presence", "Manage Bookings", "Live Studio", "Wallet", "Earnings", "Web3 Studio", "Payment Assets", "Marketplace", "My NFTs", "Professional Settings", "Home", "Profile", "Friends & Following", "Messages", "Saved Posts", "Stories", "Notifications", "Search", "Nearby", "Discover services", "Events", "Bookings", "Live & Calls", "Search tools", "Clear search", "Favorites", "Add favorite", "Remove favorite", "No tools found."])keys.add(key);
 return [...keys];}
