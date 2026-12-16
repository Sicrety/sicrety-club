import {test} from 'node:test';import assert from 'node:assert/strict';import {audioSettings,coverFor} from '../src/club/cover-audio.mjs';import {storyRecord} from '../src/club/story-studio.mjs';
const audio={url:'blob:local',duration:150,start:20,end:140,volume:2,original:-1};
test('audio range and volumes are bounded',()=>{const a=audioSettings(audio);assert.equal(a.start,20);assert.equal(a.end,80);assert.equal(a.volume,1);assert.equal(a.original,0)});
test('remote and invalid audio rejected',()=>{assert.equal(audioSettings({...audio,url:'https://example.invalid/a'}),null);assert.equal(audioSettings({...audio,duration:Infinity}),null)});
test('custom cover does not mutate original carousel',()=>{const items=[{id:'a'},{id:'b'}],cover={id:'c'};assert.equal(coverFor({customCover:cover},items),cover);assert.equal(coverFor({},items),items[0]);assert.equal(items.length,2)});
test('story retains local cover and normalized audio',()=>{const c={url:'blob:cover',kind:'image'};const r=storyRecord({now:10,eventId:'s',text:'hello',customCover:c,audio});assert.equal(r.customCover,c);assert.equal(r.audio.end,80);assert.equal(r.expiresAt,86400010);assert.equal(r.visibility,'private')});
