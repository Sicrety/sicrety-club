import test from 'node:test';
import assert from 'node:assert/strict';
import {LANGUAGES} from '../src/i18n/locale.mjs';
import {memberFeedLabel} from '../src/club/member-feed-labels.mjs';
import {readFileSync} from 'node:fs';
test('feed filters have labels for every supported language and retain canonical keys',()=>{
 const keys=['For You','Following','Friends','Trending'];
 for(const [locale] of LANGUAGES){const labels=keys.map(k=>memberFeedLabel(locale,k));assert.equal(new Set(labels).size,4);assert.ok(labels.every(x=>typeof x==='string'&&x.length));if(locale!=='en')assert.notDeepEqual(labels,keys);}
 assert.equal(memberFeedLabel('es','For You'),'Para ti');assert.equal(memberFeedLabel('pt-BR','Following'),'Seguindo');assert.equal(memberFeedLabel('en','Friends'),'Friends');
});
test('header responsive controls use stable classes rather than translated labels',()=>{
 const src=readFileSync(new URL('../src/club/MemberExperience.jsx',import.meta.url),'utf8');
 const css=readFileSync(new URL('../src/components/club-standalone.css',import.meta.url),'utf8');
 for(const name of ['search','messages','post']){assert.ok(src.includes('className="club-head-'+name+'"'));assert.ok(css.includes('.club-head-'+name));}
 assert.ok(src.includes('<NotificationBell items={s.notifications}'));assert.ok(css.includes('.club-notice-bell>button'));assert.ok(src.includes('memberFeedLabel(locale,t)'));assert.ok(css.includes('.club-head-post-label'));
});
