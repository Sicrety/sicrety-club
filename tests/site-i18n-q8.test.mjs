import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {validTranslation, qualityIssue, localizeMarkupText} from '../src/i18n/catalog-validation.mjs';
import {translate, LANGUAGES} from '../src/i18n/locale.mjs';
const catalog=JSON.parse(fs.readFileSync('src/i18n/auto-generated.json','utf8'));
test('hero markup translates trimmed keys and keeps visual whitespace',()=>{assert.equal(localizeMarkupText('<h1>Privacy is <span>Freedom.</span></h1>',k=>translate('ru',k)),'<h1>Приватность — это <span>свобода.</span></h1>');assert.equal(localizeMarkupText('<p> Word </p>',()=>'<&>'),'<p> &lt;&amp;&gt; </p>');});
test('all locales have authored hero fragments and complete slogan',()=>{for(const [id] of LANGUAGES){assert.ok(translate(id,'Privacy is').trim());assert.ok(translate(id,'Freedom.').trim());if(!['en','nl'].includes(id))assert.notEqual(translate(id,'Privacy is'),'Privacy is');if(id!=='en')assert.notEqual(translate(id,'Privacy is Freedom.'),'Privacy is Freedom.');}});
test('quality rejects repeated words, phrases, excessive length and preserves exact values',()=>{for(const value of ['Business Business Business','Find your '.repeat(100),'字'.repeat(100),'Minimum '.repeat(20)])assert.equal(validTranslation('Business',value),false);assert.equal(validTranslation('0.30 BSC-USD','0.31 BSC-USD'),false);assert.equal(validTranslation('Minimum 5 BSC-USD','En az 5 BSC-USD'),true);assert.equal(validTranslation('Work day','근무일'),true);assert.equal(validTranslation('SICY balance','SICY余额'),true);});
test('generated catalog has no detected loops',()=>{for(const [lang,rows] of Object.entries(catalog))for(const [key,value] of Object.entries(rows))assert.equal(qualityIssue(key,value),null,`${lang}: ${key}`);});
test('Turkish Club regressions fixed',()=>{assert.equal(catalog.tr['Find your'],'Kendi');assert.equal(catalog.tr['experience.'],'deneyimini keşfet.');assert.equal(catalog.tr.Business,'İşletme');assert.equal(catalog.tr.Member,'Üye');assert.equal(catalog.tr.Minimum,'En az');});

test('all translated membership buttons use complete labels',()=>{for(const [id] of LANGUAGES){if(id==='en')continue;for(const key of ['Explore Member Experience','Explore Creator Experience','Explore Business Experience'])assert.ok(validTranslation(key,catalog[id][key]),id+': '+key);}});
