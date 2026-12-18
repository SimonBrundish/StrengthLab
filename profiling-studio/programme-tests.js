'use strict';
const assert=require('node:assert/strict'), PR=require('./dist/programme'), SL=require('./dist/data');
assert.deepEqual(PR.phases, SL.phases.map(x=>x.name));
assert.equal(new Set(PR.lib.map(x=>x.id)).size,PR.lib.length);
let checks=0;
for(const phase of PR.phases.keys()) for(const priority of PR.targets) for(const kit of [['space'],PR.standardEquipment,PR.equipment.map(x=>x[0])]) for(const duration of [45,60,75]) for(const method of ['Competency','Wave','Targeted 3×3']){
  const a={phase,sport:'Tennis'}, s={...PR.demoSettings(a,'2026-12-18'),priority,kit,duration,method,frequency:3,dedicated:true};
  const block=PR.generate(a,s);
  assert.equal(block.sessions.length,3);
  assert.equal(block.settings.dedicated,phase>=4&&priority==='Power');
  if(phase<2)assert.equal(block.settings.method,'Competency');
  if(phase<3||!['Power','Strength'].includes(priority))assert.notEqual(block.settings.method,'Targeted 3×3');
  for(const session of block.sessions){
    assert.equal(session.sections.reduce((n,g)=>n+g.minutes,0),duration);
    assert.equal(session.sections[2].rows.length,4);
    assert.deepEqual(new Set(PR.countQualities(session)),new Set(PR.pillars),JSON.stringify({phase,priority,kit,session}));
    for(const g of session.sections)for(const r of g.rows){
      assert.ok(PR.available(PR.byId[r.id],phase,block.settings.kit),r.id);
      assert.ok(r.intent&&r.dose);
      assert.ok(PR.alternatives(r,block.settings,phase).every(e=>PR.available(e,phase,block.settings.kit)));
    }
    checks++;
  }
}
for(const a of SL.demo().athletes){
  const s=PR.demoSettings(a,'2026-12-18'),b=PR.generate(a,s);
  const stressed=PR.generate(a,{...s,stress:'High'});
  assert.ok(stressed.sessions[0].sections[2].rounds<=b.sessions[0].sections[2].rounds);
  assert.equal(b.status,'Draft');
}
console.log(checks+' programme sessions checked; all pass.');
