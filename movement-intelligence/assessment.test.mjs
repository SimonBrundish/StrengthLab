import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calculateSpeedCOD} from './assessment.mjs';
test('symmetric synthetic example',()=>{
 const r=calculateSpeedCOD({sprint10:2,fly10:1.25,left505:2.5,right505:2.5,protocol:'modified505-standing-comparator'});
 assert.equal(r.leftCODDeficitSeconds,.5);
 assert.equal(r.rightCODDeficitSeconds,.5);
 assert.equal(r.asymmetryPercent,0);
 assert.equal(r.fly10MeanMps,8);
 assert.equal(r.leftCODCostPercent,25);
 assert.equal(r.fasterTurn,'equal');
});
test('missing and invalid inputs remain missing',()=>{
 const r=calculateSpeedCOD({sprint10:0,fly10:-1,left505:2.5});
 assert.equal(r.fly10MeanMps,null);
 assert.equal(r.leftCODDeficitSeconds,null);
 assert.equal(r.asymmetryPercent,null);
 assert.equal(r.clarkeDeficitSeconds,null);
});
test('unknown comparator blocks deficit',()=>{
 assert.equal(calculateSpeedCOD({sprint10:2,left505:2.5}).leftCODDeficitSeconds,null);
});
