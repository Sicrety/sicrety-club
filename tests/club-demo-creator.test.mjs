import test from 'node:test';
import assert from 'node:assert/strict';
import {createCreatorDemo} from '../src/club/demo-creator.mjs';
import {activeStories} from '../src/club/story-studio.mjs';
const images=Object.fromEntries(['avatar','cover','post-01','post-02','post-03','post-04','post-05','post-06','story-01'].map(k=>[k,`/demo-${k}.webp`]));
test('creator demo is independent and includes six photos, three albums and private story',()=>{const d=createCreatorDemo(images,1000),e=createCreatorDemo(images,2000);assert.equal(d.profile.name,'Valentina Noir');assert.equal(d.profile.visibility,'private');assert.equal(d.social.posts.length,3);assert.equal(d.social.posts.flatMap(p=>p.items).length,6);assert.ok(d.social.posts.every(p=>p.visibility==='private'));assert.equal(d.albums.length,3);assert.equal(d.coverPic.url,images.cover);assert.equal(d.avatarPic.url,images.avatar);assert.equal(activeStories(d.social.stories,1000).length,1);assert.equal(activeStories(d.social.stories,86401000).length,0);d.albums[0].ids.pop();assert.equal(e.albums[0].ids.length,2);assert.equal(e.professional.plans.length,0);});
