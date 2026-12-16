import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import {files,scan,transform,inventory} from '../scripts/i18n/engine.mjs';
import {validProtected,renderTemplate} from '../src/i18n/catalog-validation.mjs';
import {hasTranslation,translate} from '../src/i18n/locale.mjs';

test('literal labels, attributes, options and ternary branches are collected; state and user values are not',()=>{
 const code='const Demo=()=> <><label>Billing &amp; fees</label><input id="private" value={user.name} placeholder="Enter name" title={busy?"Please wait":"Ready"}/><select value={status}><option>Active</option><option value="draft">Draft label</option></select><p>{busy?"Saving now":"Done"}</p><p>{user.bio}</p></>';
 const keys=scan(code,'test.jsx').map(e=>e.key);
 for(const key of ['Billing & fees','Enter name','Please wait','Ready','Active','Draft label','Saving now','Done'])assert.ok(keys.includes(key),key);
 for(const key of ['private','draft','user.name','user.bio'])assert.ok(!keys.includes(key),key);
 const out=transform(code,'test.jsx','/src/i18n/AutoText.jsx');
 assert.ok(out.includes('i18nOption={"Active"}'));
 assert.ok(out.includes('value="draft"'));
 assert.ok(out.includes('value={user.name}'));
 assert.ok(out.includes('{user.bio}'));
 assert.equal(ts.createSourceFile('test.jsx',out,ts.ScriptTarget.Latest,true,ts.ScriptKind.JSX).parseDiagnostics.length,0);
 const wrapper=fs.readFileSync('src/i18n/AutoText.jsx','utf8');
 assert.match(wrapper,/if\(!Object\.hasOwn\(props,'value'\)\)props\.value=i18nOption/);
});
test('template translation preserves interpolation order and user values without cataloging them',()=>{
 const source='const Demo=()=> <p>{`Welcome ${user.name}, balance ${amount} USDX`}</p>';
 const key='Welcome {{0}}, balance {{1}} USDX';
 const entries=scan(source,'test.jsx');assert.deepEqual(entries.map(e=>e.key),[key]);
 const out=transform(source,'test.jsx','/src/i18n/AutoText.jsx');assert.ok(out.includes('values={[(user.name),(amount)]}'));
 assert.equal(renderTemplate('Saldo {{1}} USDX — Bem-vindo {{0}}',['Ana','0.30']),'Saldo 0.30 USDX — Bem-vindo Ana');
 assert.ok(validProtected(key,'Saldo {{1}} USDX — Bem-vindo {{0}}'));
 assert.ok(!validProtected(key,'Saldo {{1}} USDX'));
});
test('protected numbers, protocol symbols, addresses, placeholders and domain names cannot be altered',()=>{
 assert.ok(validProtected('0.30 BSC-USD per SICY · 100%','0.30 BSC-USD por SICY · 100%'));
 assert.ok(!validProtected('0.30 BSC-USD per SICY','0.31 BSC-USD por SICY'));
 assert.ok(!validProtected('0.010 USDX','0,010 USDX'));
 assert.ok(!validProtected('Send 0x1234 to sicrety.club','Envie 0x1235 a sicrety.club'));
 assert.ok(!validProtected('Verify SICRETY at sicrety.club','Verifique SICRETY em sicrety.com'));
 assert.ok(validProtected('SICY balance','SICY余额'));
 assert.ok(!validProtected('SICY balance','SICY2余额'));
 assert.ok(!validProtected('Hello {{0}}','Olá {{1}}'));
 assert.ok(!validProtected('Hello',null));
});
test('authored same-language labels and legacy dictionaries retain precedence',()=>{
 assert.ok(hasTranslation('pt-BR','Swap'));assert.equal(translate('pt-BR','Swap'),'Swap');
 assert.ok(!hasTranslation('pt-BR','not-an-existing-key-123456'));
});
test('expanded source inventory includes business, legal, network and template keys',()=>{
 const keys=inventory();for(const key of ['My Team','Business Studio','Customers','Stock quantity','Invalid appointment','Public Testnet','Information we may collect','Enter a valid USDX price','Choose valid opening hours'])assert.ok(keys[key],key);
 assert.ok(Object.keys(keys).length>1600);
});
test('all transformed JSX parses and transpiles without syntactic errors',()=>{
 for(const file of files(path.resolve('src'))){if(file.includes('/i18n/'))continue;const source=fs.readFileSync(file,'utf8'),out=transform(source,file,'/src/i18n/AutoText.jsx')??source;const ast=ts.createSourceFile(file,out,ts.ScriptTarget.Latest,true,ts.ScriptKind.JSX);assert.deepEqual(ast.parseDiagnostics.map(d=>ts.flattenDiagnosticMessageText(d.messageText,' ')),[],file);const transpiled=ts.transpileModule(out,{fileName:file,compilerOptions:{jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ESNext,module:ts.ModuleKind.ESNext},reportDiagnostics:true});assert.deepEqual(transpiled.diagnostics?.filter(d=>d.category===ts.DiagnosticCategory.Error).map(d=>ts.flattenDiagnosticMessageText(d.messageText,' '))??[],[],file);}
});
