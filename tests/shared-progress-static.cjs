const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const box = {URLSearchParams, location:{search:'?learnTest=1'}, addEventListener(){}};
box.window = box;
const records = new Map();
const storage = {
  getItem: key => records.get(key) ?? null,
  setItem: (key, value) => records.set(key, value),
  removeItem: key => records.delete(key)
};
box.localStorage = storage;
vm.createContext(box);
for (const file of ['shared-progress', 'learner-catalog', 'pupil-navigation', 'learn-store', 'badges-data', 'badges-store', 'buddy-rewards-data', 'buddy-rewards-store']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file + '.js'), 'utf8'), box);
}
const save = (key, value) => storage.setItem(key, JSON.stringify(value));
const read = key => JSON.parse(storage.getItem(key));
const shared = box.MathQuizSharedProgress;
const scoped = shared.storage(storage);
const topic = box.MathQuizLearnerCatalog[3].find(t => t.id === 'triangles');
const [first, second] = topic.lessons.map(l => l.id);
const prefs = 'mathquiz-pupil-navigation-test-v1';
save(prefs, {version:1,active:3,pupils:[{}, {}, {}, {year:3,years:{3:{topic:topic.id,lesson:second,stage:'easy'}}}, {year:4}]});
const bookmark = slot => new URL(box.MathQuizPupilNav.destination(slot,3,'en',{learnTest:true}).href,'https://example.test');
assert.equal(bookmark(7).searchParams.get('lesson'), second);
box.MathQuizPupilNav.select(7,3);
assert.equal(bookmark(0).searchParams.get('lesson'), second);
assert.equal(read(prefs).active, 3);

const p1 = 'mathquiz-learning-test-v1';
save(p1,{version:1,active:3,profiles:[
  {lessons:{count:{together:true,levels:{easy:{done:true}}}}},{},{},
  {lessons:{count:{levels:{normal:{done:true}}}}},{lessons:{tens:{together:true}}}
]});
const p1Store = box.MathQuizLearnStore.create(storage,p1);
p1Store.select(7);
assert(p1Store.profile.lessons.count.together && p1Store.profile.lessons.tens.together);
assert(p1Store.profile.lessons.count.levels.easy.done && p1Store.profile.lessons.count.levels.normal.done);
p1Store.update(profile => {profile.attempt=4;});
assert.equal(p1Store.state.active,7);
assert.equal(box.MathQuizLearnStore.create(storage,p1).profile.attempt,4);
assert.equal(read(p1).profiles[4].attempt,undefined);

const p2 = 'mathquiz-p2-arithmetic-test-v1';
save(p2+'-0',{version:1,done:{carry:{easy:true}},answers:{'ac-1':'10'},checkSubmitted:true});
save(p2+'-3',{version:1,done:{carry:{normal:true}},answers:{'ac-1':'11'},checkSubmitted:false});
const mergedP2 = JSON.parse(scoped.getItem(shared.key(p2+'-7')));
assert.deepEqual(mergedP2.done.carry,{easy:true,normal:true});
assert.equal(mergedP2.answers['ac-1'],'10');

const p3 = 'mathquiz-p3-guided-test-v1-triangles';
const a = first+'-easy-1', b = first+'-easy-2';
save(p3+'-0',{version:1,attempts:{[a]:{first:{answer:'no'}},[b]:{first:{answer:'yes'}}}});
save(p3+'-3',{version:1,attempts:{[a]:{first:{answer:'yes'},retry:{answer:'no'}}}});
const mergedP3 = JSON.parse(scoped.getItem(shared.key(p3+'-7')));
assert.equal(mergedP3.attempts[a].first.answer,'yes');
assert.equal(mergedP3.attempts[a].retry.answer,'no');
assert.equal(mergedP3.attempts[b].first.answer,'yes');
save(shared.key(p3+'-7'),{version:1,attempts:{}});
assert.deepEqual(JSON.parse(scoped.getItem(shared.key(p3+'-0'))).attempts,{});
assert.equal(read(p3+'-0').attempts[a].first.answer,'no');

const [one,two,three]=box.MathQuizBuddyRewardData.credits();
const oldStars='mathquiz-buddy-rewards-test-v1';
save(oldStars,{version:2,profiles:[{credits:[one,two],owned:['plain','scarf'],equipped:'scarf'},{credits:[two,three]}]});
const wallet=box.MathQuizBuddyRewardStore.create(storage,true);
assert.equal(wallet.view(7).earned,3);
assert.equal(wallet.view(0).equipped,'scarf');
assert(wallet.unlock(7,'explorer').ok);
assert.equal(wallet.view(7).equipped,'explorer');
assert.equal(wallet.view(0).owned.includes('explorer'),false);
assert.equal(box.MathQuizBuddyRewardStore.create(storage,true).view(2).earned,3);
assert.equal(box.MathQuizBuddyRewardStore.create(storage,false).view(4).earned,0);

const oldBadges='mathquiz-badges-test-v1';
save(oldBadges,{version:1,profiles:[
  {earned:{'first-steps':{at:'2026-12-01',source:'practice'}}},
  {earned:{'try-together':{at:'2026-12-02',source:'together'}}}
]});
const badge=box.MathQuizBadgeStore.readProfile(storage,7,true);
assert.equal(badge.earned['first-steps'].at,'2026-12-01');
assert.equal(badge.earned['try-together'].at,'2026-12-02');
console.log('Shared bookmarks, P1–P3 migration, non-destructive resets, badges and deduplicated stars passed.');
