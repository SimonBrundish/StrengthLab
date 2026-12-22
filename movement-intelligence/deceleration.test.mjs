import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateDeceleration,calculateSpeedCOD} from './assessment.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
test('full approach includes half GCT',()=>{const r=calculateDeceleration({sprint15:2.65,approach15:2.9,turningContactMs:280,compatibleProtocol:true});near(r.fullApproachSeconds,3.04);near(r.provisionalDeficitSeconds,.39);});
test('protocol confirmation required',()=>assert.equal(calculateDeceleration({sprint15:2.65,approach15:2.9,turningContactMs:280}).provisionalDeficitSeconds,null));
test('invalid inputs',()=>{for(const sprint15 of [0,-1,NaN,Infinity,undefined])assert.equal(calculateDeceleration({sprint15,approach15:2.9,turningContactMs:280,compatibleProtocol:true}).provisionalDeficitSeconds,null);});
test('COD regression',()=>{const r=calculateSpeedCOD({sprint10:2,left505:2.6,right505:2.6,protocol:'traditional505-standing-comparator'});near(r.leftCODDeficitSeconds,.6);assert.equal(r.asymmetryPercent,0);});
