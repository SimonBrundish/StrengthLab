// Standalone assessment engine. No athlete data or external services.
const positive = n => typeof n === 'number' && Number.isFinite(n) && n > 0;
const difference = (a,b) => positive(a)&&positive(b) ? a-b : null;
export function calculateSpeedCOD({ sprint10, fly10, left505, right505, protocol } = {}) {
  const matched = protocol === 'modified505-standing-comparator' || protocol === 'traditional505-standing-comparator';
  const left = matched ? difference(left505,sprint10) : null;
  const right = matched ? difference(right505,sprint10) : null;
  return {
    sprint10Seconds: positive(sprint10)?sprint10:null,
    fly10MeanMps: positive(fly10)?10/fly10:null,
    fly10MeanKph: positive(fly10)?36/fly10:null,
    leftCODDeficitSeconds:left, rightCODDeficitSeconds:right,
    leftCODCostPercent:left===null?null:100*left/sprint10,
    rightCODCostPercent:right===null?null:100*right/sprint10,
    asymmetryPercent:positive(left505)&&positive(right505)?100*Math.abs(left505-right505)/Math.min(left505,right505):null,
    fasterTurn:positive(left505)&&positive(right505)?left505===right505?'equal':left505<right505?'left':'right':null,
    clarkeDeficitSeconds:null,
    clarkeStatus:'protocol_pending_verification'
  };
}
export const assessmentTypes = Object.freeze(['sprint10','fly10','505','clarke']);

// Clarke diagram (2020): full approach includes half the turning contact.
// Provisional until the published method and timing compatibility are verified.
export function calculateDeceleration({sprint15, approach15, turningContactMs, compatibleProtocol=false}={}) {
 const fullApproachSeconds=positive(approach15)&&positive(turningContactMs)?approach15+turningContactMs/2000:null;
 const deficit=compatibleProtocol?difference(fullApproachSeconds,sprint15):null;
 return {fullApproachSeconds, provisionalDeficitSeconds:deficit, relativeCostPercent:deficit===null?null:100*deficit/sprint15,status:'provisional_pending_publication_verification'};
}
