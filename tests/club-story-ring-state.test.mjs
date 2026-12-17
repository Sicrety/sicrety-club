import test from 'node:test';
import assert from 'node:assert/strict';
import {storyRingState} from '../src/club/story-ring-state.mjs';
import {activeStories,storyInteraction} from '../src/club/story-studio.mjs';
test('story ring tracks unseen, seen, new and expired stories',()=>{
 const a={id:'a',seen:false,expiresAt:100}, b={id:'b',seen:false,expiresAt:200};
 assert.equal(storyRingState([]),'empty');
 assert.equal(storyRingState([a]),'unseen');
 const seen=storyInteraction(a,{type:'story-seen',now:1});
 assert.equal(storyRingState([seen]),'seen');
 assert.equal(storyRingState([seen,b]),'unseen');
 assert.equal(storyRingState(activeStories([seen,b],200)),'empty');
 assert.equal(storyRingState(activeStories([seen,b],100)),'unseen');
 assert.equal(storyRingState([storyInteraction(b,{type:'story-seen',now:101})]),'seen');
});
