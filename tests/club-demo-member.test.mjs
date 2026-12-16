import test from 'node:test';
import assert from 'node:assert/strict';
import {createMemberDemo} from '../src/club/demo-member.mjs';
import {activeStories} from '../src/club/story-studio.mjs';
const images=Array.from({length:6},(_,i)=>`/demo-${i}.webp`);
test('member demo has six media, private posts, album, cover and avatar',()=>{const d=createMemberDemo(images,1000);assert.equal(d.social.posts.length,3);assert.equal(d.social.posts.flatMap(p=>p.items).length,6);assert.ok(d.social.posts.every(p=>p.visibility==='private'));assert.equal(d.albums[0].ids.length,6);assert.equal(d.profile.visibility,'private');assert.equal(d.coverPic.url,images[0]);assert.equal(d.avatarPic.url,images[5]);});
test('demo story expires normally and new demo has fresh state',()=>{const a=createMemberDemo(images,1000),b=createMemberDemo(images,2000);assert.equal(activeStories(a.social.stories,1000).length,1);assert.equal(activeStories(a.social.stories,86401000).length,0);assert.equal(b.social.stories[0].createdAt,2000);a.albums[0].ids.pop();assert.equal(b.albums[0].ids.length,6);});
