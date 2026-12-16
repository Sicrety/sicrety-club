import test from 'node:test'
import assert from 'node:assert/strict'
import {initialCommunication,addStory,activeStories,markRead,communicationAdapter} from '../src/club/communication.mjs'
test('local stories expire and create readable notifications',()=>{const s=addStory(initialCommunication(),{id:'a',text:'hello',now:100});assert.equal(activeStories(s,101).length,1);assert.equal(activeStories(s,86400100).length,0);assert.equal(markRead(s,'story-a').notifications[0].read,true);assert.throws(()=>addStory(s,{id:'b',text:' '}))})
test('communication live operations fail closed',async()=>{for(const a of ['send','call','broadcast','upload'])await assert.rejects(communicationAdapter[a]())})
