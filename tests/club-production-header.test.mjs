import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('workspace routes are static and use explicit fixed-header viewport contract',()=>{
 const app=read('src/App.jsx'), css=read('src/components/club-standalone.css');
 for(const role of ['member','creator','business']) assert.ok(app.includes(`<WorkspacePage><ClubExperience role="${role}"/></WorkspacePage>`));
 assert.match(app,/function WorkspacePage\(\{children\}\) \{\s*return <div id="main-content" className="club-viewport-page"/);
 assert.match(css,/\.club-viewport-page \{[^}]*padding-top:var\(--club-fixed-header-height\)!important/);
 assert.match(css,/\.club-viewport-page \.m98-top \{[^}]*position:fixed!important/);
});

test('workspace header is portaled directly into body while retaining scoped theme styles',()=>{const jsx=read('src/club/MemberExperience.jsx'),css=read('src/components/club-standalone.css');assert.match(jsx,/createPortal\(<div className="sicrety-pink club-standalone club-workspace club-header-portal"/);assert.ok(jsx.includes('</header></div></div></div>,document.body)'));assert.match(css,/body > \.club-header-portal \.m98-top \{[^}]*position:fixed!important/);});

test('portal retains original brand theme scope and bounded logos',()=>{const jsx=read('src/club/MemberExperience.jsx'),css=read('src/components/club-standalone.css');assert.ok(jsx.includes('club-standalone club-workspace club-header-portal'));assert.ok(jsx.includes('pink-main club-standalone-main'));assert.match(css,/club-header-portal \.m98-top \.club-wordmark-dark \{display:none!important/);assert.match(css,/club-header-portal \.m98-top \.club-wordmark-light \{display:none!important/);assert.match(css,/club-header-portal \.m98-top \.club-official-wordmark \{[^}]*height:44px!important/);});

import {lockWorkspaceViewport} from '../src/club/workspace-viewport.mjs';
test('viewport root styles override identity transforms and restore original values on exit',()=>{
 const make=()=>{const m=new Map([['transform',['matrix(1, 0, 0, 1, 0, 0)','']]]);return {style:{getPropertyValue:k=>m.get(k)?.[0]||'',getPropertyPriority:k=>m.get(k)?.[1]||'',setProperty:(k,v,p)=>m.set(k,[v,p]),removeProperty:k=>m.delete(k)}}};
 const doc={documentElement:make(),body:make()};const cleanup=lockWorkspaceViewport(doc);for(const e of [doc.documentElement,doc.body]){assert.equal(e.style.getPropertyValue('transform'),'none');assert.equal(e.style.getPropertyPriority('transform'),'important');}cleanup();for(const e of [doc.documentElement,doc.body]){assert.equal(e.style.getPropertyValue('transform'),'matrix(1, 0, 0, 1, 0, 0)');assert.equal(e.style.getPropertyValue('filter'),'');}
 assert.match(read('src/club/MemberExperience.jsx'),/useLayoutEffect\(\(\)=>lockWorkspaceViewport\(document\),\[\]\)/);
});
