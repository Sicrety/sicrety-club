import test from 'node:test'
import assert from 'node:assert/strict'
import {CLUB_MEDIA,CLUB_INTEGRATION,demoClubAdapter} from '../src/club/core.mjs'
test('39 unique media slots with positive dimensions',()=>{const slots=Object.values(CLUB_MEDIA).flat();assert.equal(slots.length,39);assert.equal(new Set(slots.map(s=>s.name)).size,39);assert.ok(slots.every(s=>s.width>0&&s.height>0))})
test('fictional city and role search',async()=>{const rows=await demoClubAdapter.searchProfiles({city:'são paulo',role:'creator'});assert.equal(rows.length,1);assert.equal(rows[0].id,'demo-creator');assert.equal((await demoClubAdapter.searchProfiles({country:'Japan'})).length,0)})
test('live actions fail closed',async()=>{assert.equal(CLUB_INTEGRATION.liveEnabled,false);assert.equal(CLUB_INTEGRATION.apiBase,null);await assert.rejects(demoClubAdapter.execute(),/unavailable/)})
