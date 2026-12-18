import fs from 'node:fs';
import ts from 'typescript';
import path from 'node:path';
import {files,scan} from './engine.mjs';
const report=[];
for(const file of files(path.resolve('src'))){if(path.relative(process.cwd(),file).replaceAll('\\','/').startsWith('src/i18n/'))continue;const code=fs.readFileSync(file,'utf8'),ast=ts.createSourceFile(file,code,ts.ScriptTarget.Latest,true,ts.ScriptKind.JSX);const entries=scan(code,file);function walk(n){if(ts.isJsxExpression(n)&&n.expression&&(ts.isJsxElement(n.parent)||ts.isJsxFragment(n.parent))){const x=n.expression,raw=x.getText(ast);if(!ts.isJsxElement(x)&&!ts.isJsxFragment(x)&&!ts.isJsxSelfClosingElement(x)&&!ts.isNumericLiteral(x)&&!/^\s*(?:t|tr)\s*\(/.test(raw)&&!entries.some(e=>e.start>=x.getStart(ast)&&e.end<=x.end))report.push({file:path.relative(process.cwd(),file).replaceAll('\\','/'),line:ast.getLineAndCharacterOfPosition(x.getStart(ast)).line+1,expression:raw.slice(0,180)});}ts.forEachChild(n,walk)}walk(ast)}
fs.mkdirSync('.i18n-work',{recursive:true});fs.writeFileSync('.i18n-work/dynamic-review.json',JSON.stringify(report,null,2));console.log('DYNAMIC_REVIEW_SITES',report.length,'(includes user data and non-text expressions; not a missing-translation count)');
