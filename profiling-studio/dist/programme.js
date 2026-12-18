'use strict';
/* StrengthLab concurrent session planner. Coach-editable demo only.
 * Source: StrengthLab Programming Playbook, Dec 2026.
 * No validated normative scoring, automated readiness, or automatic loading.
 */
const PR=(()=>{
  const phases=['Discovery','Foundation','Development','Emergence','Performance','Optimisation'];
  const pillars=['Speed','Power','Strength','Movement','Endurance'];
  const targets=['Balanced',...pillars];
  const equipment=[
    ['space','Clear space'],['cones','Cones / markers'],['hill','Hill'],['box','Low box / hurdles'],['kb','KB / DB'],['trap','Trap bar'],['med','Medicine ball'],['bench','Bench'],['bar','Pull-up bar / bands'],['bike','Bike / Airdyne'],['olympic','Olympic lifting equipment']
  ];
  const allEquipment=equipment.map(x=>x[0]);
  const standardEquipment=allEquipment.filter(x=>x!=='olympic');
  const categoryLabels={prep:'Movement preparation',plyo:'Plyometrics',speed:'Speed & agility',bilateral:'Bilateral legs',push:'Push',unilateral:'Unilateral legs',pull:'Pull',core:'Core / accessory',conditioning:'Conditioning'};
  const E=(id,name,slot,pillar,min,kit,approach,cue,dose,options={})=>({id,name,slot,pillar,min,kit,approach,cue,dose,...options});
  const lib=[
    E('ironman1','Ironman 1: shallow squat shape','prep','Movement',0,['space'],'Own a shallow flexion/extension position','Find a comfortable, controlled shape and repeat it.','Explore / repeat controlled shapes'),
    E('wallcrawl','Standing crawl / wall crawler','prep','Movement',0,['space'],'Single-leg hip lock, extension and coordination','Reach tall, keep the stance side long and lift the opposite knee.','Alternating reaches / controlled practice'),
    E('superman','Superman patterns','prep','Movement',0,['space'],'Horizontal lumbopelvic control','Maintain an organised trunk while moving limbs.','Competency practice'),
    E('spiderman','Spiderman patterns','prep','Movement',0,['space'],'Lumbopelvic control and coordination','Control rotation and maintain a stable trunk.','Competency practice'),
    E('lungeclock','Lunge around the clock','prep','Movement',1,['space'],'Multi-directional lunge competency','Own the shape and return to balance in each direction.','Controlled repetitions each direction'),
    E('slrdlcone','Five-cone single-leg deadlift','prep','Movement',1,['cones'],'Single-leg balance, hinge and coordination','Keep the hip organised and reach with control.','Controlled touches each leg'),
    E('skip','Skip with big arms','prep','Speed',0,['space'],'Rhythm and locomotion','Find rhythm, reach tall and coordinate arms.','Short repeatable runs'),
    E('side','Side steps / jockey','prep','Movement',0,['space'],'Lateral coordination and control','Feel the ground and maintain a useful stance.','Short controlled runs'),
    E('gallop','Gallop and rhythm changes','prep','Movement',0,['space'],'Locomotor rhythm and adaptability','Vary the pattern while keeping control.','Short practice bouts'),
    E('jumpstick','Jump and stick','plyo','Power',0,['space'],'Jump and land competency','Own the landing position; settle before repeating.','Low-volume controlled jumps'),
    E('jumpup','Jump up to low box','plyo','Power',1,['box'],'Propulsion with controlled landing','Land in a stable shape; step down under control.','Low-volume quality jumps'),
    E('stepdrop','Step down and stick','plyo','Power',1,['box'],'Landing and braking shape','Absorb and settle in a good shape.','Low-height controlled landings'),
    E('jumpover','Jump over low obstacle','plyo','Power',1,['box'],'Jump and landing skill','Keep good shapes on take-off and landing.','Low-volume repeatable jumps'),
    E('pogo','Low amplitude pogos','plyo','Power',1,['space'],'Rhythm and rebound','Small, crisp contacts with an organised trunk.','Short quality bouts'),
    E('boundstick','Diagonal bound and stick','plyo','Movement',1,['space'],'Multidirectional braking and landing','Chest up, head over the landing foot. Vary step size.','Controlled repetitions each side'),
    E('hopbound','Hop and bound','plyo','Power',2,['space'],'Unilateral rebound and coordination','Own each contact before adding speed or distance.','Short quality sequences'),
    E('boundboundstick','Bound–bound–stick','plyo','Movement',2,['space'],'Repeat propulsion then brake','Use controlled landing shapes and repeatable rhythm.','Short quality sequences'),
    E('sl-drop','Single-leg drop and stick','plyo','Movement',3,['box'],'Unilateral force acceptance','Start with an appropriate height, maintain balance and control.','Coach sets height and contacts',{review:true}),
    E('hurdle-cod','Hurdle hops with direction change','plyo','Power',3,['box'],'Rebound and directional control','Keep purposeful contacts and control the direction change.','Coach sets contacts and height',{review:true}),
    E('hill-skip','Hill skips','plyo','Power',1,['hill'],'Rhythm and propulsion with gradient constraint','Use a suitable gradient; retain shapes and rhythm.','Short quality bouts',{review:true}),
    E('hill-bound','Hill bounds','plyo','Power',2,['hill'],'Propulsion, rebound and amplitude','Choose gradient and amplitude to suit competence.','Short quality bouts',{review:true}),
    E('hill-gallop','Hill gallops','plyo','Movement',1,['hill'],'Rhythm and coordination under gradient','Find rhythm and quality contacts.','Short quality bouts',{review:true}),
    E('reactive','Reactive jump sequence','plyo','Power',3,['space'],'Rapid force acceptance and rebound','Match contacts to the intended bounce; monitor quality.','Coach sets contacts',{review:true}),
    E('accel','Short acceleration practice','speed','Speed',1,['space'],'Projection and accelerating shapes','Build speed through excellent shapes.','Short bouts, sufficient recovery'),
    E('skipstamp','Skip-stamp / A-skip shapes','speed','Speed',0,['space'],'Sprint posture and foot contact','Opposing extension and flexion with rhythm.','Short controlled runs'),
    E('stopstart','Sprint–stop–back–sprint','speed','Movement',2,['cones'],'Acceleration, deceleration and reacceleration','Stop under control before changing direction.','Short sequence, recover between bouts'),
    E('lateralcod','Lateral accelerate–brake–return','speed','Movement',2,['cones'],'Braking and reacceleration on court or pitch','Stop momentum, retain shape, push back.','Quality repetitions each direction'),
    E('curvedrun','Curved acceleration / running','speed','Speed',2,['cones'],'Curvilinear movement skill','Maintain organisation while following the curve.','Short controlled bouts'),
    E('hillrun','Hill accelerations / sprints','speed','Speed',3,['hill'],'Acceleration and speed intent under gradient','Choose gradient and distance to match the session intent.','Coach sets distance and recovery',{review:true}),
    E('bwsquat','Bodyweight squat','bilateral','Strength',0,['space'],'Squat control through the accessible range','Own the shape throughout each repetition.','Controlled practice'),
    E('goblet','Goblet squat','bilateral','Strength',1,['kb'],'Loaded squat competency and capacity','Maintain the shape throughout usable range.','Wave / load selected by coach',{wave:true}),
    E('rangedhinge','Hinge / unloaded RDL','bilateral','Strength',0,['space'],'Hinge competency and control through range','Move through the hip with a stable trunk.','Controlled practice'),
    E('kbrdl','KB / DB RDL','bilateral','Strength',1,['kb'],'Loaded hinge and posterior strength','Control the hinge throughout the range.','Wave / load selected by coach',{wave:true}),
    E('trapdead','Trap bar deadlift','bilateral','Strength',2,['trap'],'Bilateral maximal/general strength as intended','Maintain shape and use the coach-selected load and intent.','Wave / load selected by coach',{wave:true,review:true}),
    E('shallow','Loaded shallow squat / Ironman shape','bilateral','Strength',2,['kb'],'Force production in shallow sport-relevant angles','Own the shallow shape; avoid sacrificing full-range competency elsewhere.','Wave / coach-selected loading',{wave:true,review:true}),
    E('trapjump','Trap bar jump','bilateral','Power',3,['trap'],'Ballistic loaded propulsion','Use a competent jump and landing shape; select load for intent.','Coach sets load and quality reps',{review:true,power:true}),
    E('clean','Clean progression','bilateral','Power',4,['olympic'],'Advanced bar-based power','Competence in the lift is a prerequisite; coach supervises.','Coach sets technique, load and quality reps',{review:true,power:true,optional:true}),
    E('snatch','Snatch progression','bilateral','Power',4,['olympic'],'Advanced bar-based power','Competence in the lift is a prerequisite; coach supervises.','Coach sets technique, load and quality reps',{review:true,power:true,optional:true}),
    E('wallpush','Wall push-up','push','Strength',0,['space'],'Horizontal pushing competency','Keep an organised trunk and controlled shoulder movement.','Controlled practice'),
    E('pushup','Press-up','push','Strength',1,['space'],'Trunk and upper pushing strength','Retain a useful trunk shape throughout.','Wave / adjust leverage for competence',{wave:true}),
    E('floorpress','Single-arm DB floor press','push','Strength',1,['kb'],'Unilateral pushing and trunk control','Control rotation and movement through the available range.','Wave / coach selects load',{wave:true}),
    E('benchpress','Bench press','push','Strength',2,['bench','kb'],'Upper-body pushing strength','Stable setup, appropriate range and load.','Wave / coach selects load',{wave:true}),
    E('fastbench','Lighter explosive bench press','push','Power',3,['bench','kb'],'High intent upper-body pushing without chasing heavy load','Controlled setup; accelerate the prescribed load.','Coach sets load and target velocity',{review:true,power:true}),
    E('medchest','Medicine ball chest throw','push','Power',1,['med','space'],'Ballistic upper-body propulsion','Use a suitable ball and safe throwing space.','Short sets of quality throws',{power:true}),
    E('medrot','Rotational medicine ball throw','push','Power',2,['med','space'],'Rotation and directional power','Organise the trunk and direct the throw.','Quality throws each side',{power:true}),
    E('splitsquat','Split squat','unilateral','Strength',1,['space'],'Unilateral leg competency and range','Control pelvis, knee and foot through the task.','Controlled repetitions each side'),
    E('lateral','Lateral lunge','unilateral','Movement',1,['space'],'Lateral strength shapes and deceleration','Stop momentum in a good shape and push back.','Controlled repetitions each direction'),
    E('slhinge','Single-leg hinge','unilateral','Strength',1,['space'],'Unilateral hip and trunk control','Keep the stance hip organised and reach with control.','Controlled repetitions each side'),
    E('offsetlunge','Offset KB lateral lunge','unilateral','Strength',2,['kb'],'Lateral strength, momentum control and trunk stability','Stop, own the shape, push back.','Wave / coach-selected load, each side',{wave:true}),
    E('rfess','Rear-foot elevated split squat','unilateral','Strength',2,['kb','box'],'Unilateral strength and stability','Maintain full movement control and suitable range.','Wave / coach selects load, each side',{wave:true,review:true}),
    E('stepup','Step-up','unilateral','Strength',1,['box'],'Unilateral leg competency and hip control','Control the ascent and descent.','Controlled repetitions each side'),
    E('loadedstep','Loaded crossover step-up','unilateral','Strength',2,['box','kb'],'Unilateral loading with directional control','Own the step and control momentum.','Wave / coach selects load, each side',{wave:true}),
    E('diagonal','Unilateral diagonal propulsion','unilateral','Power',2,['space'],'Directional output with controlled landing','Use a planned direction and repeatable landing shape.','Quality repetitions each side',{power:true,review:true}),
    E('rowpattern','Prone pull / scapular control','pull','Movement',0,['space'],'Upper-body pull-pattern competency','Reach, draw back and maintain trunk control.','Controlled practice'),
    E('bandrow','Band-assisted row','pull','Strength',1,['bar'],'Pulling competency with adjustable resistance','Pull with control and stable posture.','Wave / coach chooses resistance',{wave:true}),
    E('dbrow','Single-arm DB row','pull','Strength',1,['kb'],'Upper pulling and lateral trunk control','Maintain trunk control while pulling.','Wave / coach chooses load',{wave:true}),
    E('pullup','Banded or bodyweight pull-up','pull','Strength',2,['bar'],'Vertical pulling strength','Choose an assistance level that preserves shape.','Wave / coach chooses assistance',{wave:true}),
    E('fastpull','Deloaded / assisted explosive pull-up','pull','Power',3,['bar'],'High-intent pulling with appropriate assistance','Choose assistance to maintain control and intended speed.','Coach sets assistance and intent',{review:true,power:true}),
    E('plank','Superman plank','core','Movement',0,['space'],'Horizontal trunk control','Hold a useful trunk shape while breathing.','Competency practice'),
    E('trunkrot','Spiderman rotation control','core','Movement',0,['space'],'Trunk control in rotation','Organise pelvis and trunk throughout the task.','Controlled practice'),
    E('sideplank','Lateral trunk stability','core','Movement',1,['space'],'Lateral trunk control','Retain alignment and breathe.','Controlled holds each side'),
    E('deadbug','Dead bug progression','core','Movement',1,['space'],'Lumbopelvic control with limb movement','Move the limbs without losing the intended trunk shape.','Controlled repetitions'),
    E('offsetcarry','Offset carry','core','Strength',2,['kb'],'Loaded trunk stability and locomotion','Walk tall with control of lateral movement.','Coach-selected load and distance'),
    E('play','Movement game','conditioning','Endurance',0,['space'],'Playful repeatability and movement exposure','Use varied movements with appropriate rest.','Short playful bouts'),
    E('movementinterval','Multidirectional movement circuit','conditioning','Endurance',1,['cones'],'Repeatable movement and recovery','Maintain quality through the planned work and recovery.','Coach sets work and recovery'),
    E('airdyne','Airdyne intervals','conditioning','Endurance',1,['bike'],'Work/recovery response with a controlled modality','Match effort and recovery to session intent.','Coach sets work and recovery'),
    E('court-repeat','Sport-shaped movement intervals','conditioning','Endurance',2,['cones'],'Repeatability in directional movement','Match movement demands and maintain braking shape.','Coach sets work and recovery'),
    E('mas','MAS-based intervals','conditioning','Endurance',3,['space'],'Aerobic speed-based conditioning','Use only a valid individual MAS assessment and agreed protocol.','Coach prescribes intervals from measured MAS',{review:true,optional:true}),
    E('repeat-sprint','Repeated sprint conditioning','conditioning','Endurance',3,['space'],'Repeat high-quality sprint exposure','Coach reviews sprint readiness and recovery.','Coach sets distance, work and recovery',{review:true,optional:true})
  ];
  const byId=Object.fromEntries(lib.map(e=>[e.id,e]));
  const available=(e,phase,kit)=>!!e&&e.min<=phase&&e.kit.every(k=>kit.includes(k));
  const contextNote={Balanced:'Retain a broad concurrent stimulus across the five qualities.',Speed:'Bias speed and acceleration practice within concurrent training.',Power:'Bias ballistic or reactive output; the coach selects the specific expression.',Strength:'Bias force production and controlled strength work.',Movement:'Bias shape, stability, coordination and braking.',Endurance:'Bias repeatability and work/recovery response.'};
  const demoSettings=(a,day)=>{
    let priority='Balanced',focus='',days=1,context='';
    if(a.id==='demo-ava'){priority='Movement';focus='Directional braking and court movement';days=2;context='Fictional example: accustomed to court training. Observe braking and retain power.'}
    else if(a.id==='demo-noah'){priority='Speed';focus='Acceleration and repeatability';days=2;context='Fictional example: plan around football training and competition.'}
    else if(a.id==='demo-mia'){focus='Maintain broad, repeatable movement competency';days=1;context='Fictional Foundation example: develop breadth and competency.'}
    else {const build=pillars.filter(p=>a.decisions?.[p]==='Build');if(build.length===1)priority=build[0];focus=a.coachNote||a.goal||''}
    return {priority,focus,frequency:days,duration:60,weeks:6,start:day,stress:'Usual',familiarity:'Habitual',sportHours:'',context,method:a.phase<2?'Competency':'Wave',kit:[...standardEquipment],dedicated:false};
  };
  const normalise=(settings,phase)=>{
    let n={...settings,priority:targets.includes(settings.priority)?settings.priority:'Balanced',frequency:Math.min(3,Math.max(1,+settings.frequency||1)),duration:[45,60,75].includes(+settings.duration)?+settings.duration:60,weeks:Math.min(12,Math.max(1,+settings.weeks||6)),kit:[...new Set((Array.isArray(settings.kit)?settings.kit:standardEquipment).filter(x=>allEquipment.includes(x)))]};
    if(!n.kit.includes('space'))n.kit.push('space');
    if(!['Competency','Wave','Targeted 3×3'].includes(n.method))n.method=phase<2?'Competency':'Wave';
    if(phase<2)n.method='Competency';
    if(n.method==='Targeted 3×3'&&(phase<3||!['Strength','Power'].includes(n.priority)))n.method=phase<2?'Competency':'Wave';
    n.dedicated=phase>=4&&n.priority==='Power'&&!!n.dedicated;
    return n
  };
  function minutes(duration,target,dedicated,phase){
    let base={prep:10,elastic:10,quad:28,core:7,conditioning:5};
    if(phase===0)base={prep:15,elastic:12,quad:17,core:6,conditioning:10};
    else if(target==='Movement')base={prep:13,elastic:11,quad:24,core:7,conditioning:5};
    else if(target==='Speed'||target==='Power')base={prep:10,elastic:14,quad:24,core:7,conditioning:5};
    else if(target==='Strength')base={prep:10,elastic:8,quad:31,core:6,conditioning:5};
    else if(target==='Endurance')base={prep:10,elastic:9,quad:24,core:7,conditioning:10};
    if(dedicated)base={prep:10,elastic:16,quad:25,core:5,conditioning:4};
    let arr=Object.values(base).map(v=>Math.round(v*duration/60));arr[2]+=duration-arr.reduce((a,b)=>a+b,0);return arr;
  }
  function choose(ids,phase,kit,index=0,allowOptional=false){
    let list=ids.map(id=>byId[id]).filter(e=>available(e,phase,kit)&&(allowOptional||!e.optional));
    return list.length?list[index%list.length]:null;
  }
  function prescribed(e,s,phase,slot,primary=false){
    let dose=e.dose;
    if(e.wave){
      if((s.method==='Wave'||(s.method==='Targeted 3×3'&&!primary))&&phase>=2)dose='6 reps to start the Wave; coach sets load / resistance';
      else if(s.method==='Targeted 3×3'&&primary&&phase>=3&&s.priority==='Strength')dose='3 targeted reps; coach sets load and velocity target';
      else dose='Controlled repetitions; coach selects resistance';
      if(e.slot==='unilateral'||e.id==='floorpress'||e.id==='dbrow')dose+=' · each side';
    }
    if(s.method==='Targeted 3×3'&&primary&&phase>=3&&s.priority==='Power'&&e.power)dose='3 quality reps; coach sets load / assistance and output target';
    if(e.slot==='conditioning'&&s.stress!=='Usual')dose+=' · review current stress and dose';
    return {id:e.id,dose,intent:e.approach,note:'',review:!!e.review}
  }
  function buildSession(a,s,i){
    let phase=a.phase,ki=s.kit,angle=s.priority,cycle=i%2,tennis=a.sport.toLowerCase().includes('tennis'),football=a.sport.toLowerCase().includes('football');
    let [m1,m2,m3,m4,m5]=minutes(s.duration,angle,s.dedicated,phase);
    const pick=(ids,index=0)=>choose(ids,phase,ki,index);
    const row=(label,ids,n=0,primary=false)=>{let e=pick(ids,n);return e?{slot:label,...prescribed(e,s,phase,label,primary)}:null};
    let prep=[row('Hip lock / trunk',['wallcrawl','ironman1','superman'],cycle),row('Multi-directional control',phase>=1?['lungeclock','slrdlcone','side']:['side','gallop','ironman1'],cycle),row('Hinge and balance',['slrdlcone','rangedhinge','wallcrawl'],cycle),row('Locomotion',['skip','skipstamp'],cycle)].filter(Boolean);
    let plyoOptions=angle==='Movement'?['boundstick','boundboundstick','stepdrop','jumpstick']:angle==='Power'?['pogo','hopbound','hill-skip','hill-bound','reactive','jumpstick']:['jumpstick','jumpup','jumpover','pogo'];
    let ply3=angle==='Power'&&(String(s.focus||'').toLowerCase().includes('reactive')||String(s.focus||'').toLowerCase().includes('rsi')||String(s.focus||'').toLowerCase().includes('rebound'))?['hurdle-cod','reactive','pogo','hill-bound','jumpstick']:['stepdrop','jumpover','jumpstick'];
    let speedOptions=angle==='Speed'?['accel','curvedrun','hillrun','skipstamp']:angle==='Movement'||tennis?['lateralcod','stopstart','accel','skipstamp']:angle==='Speed'&&football?['accel','curvedrun','hillrun','skipstamp']:['accel','skipstamp','curvedrun'];
    let elastic=[row('Jump and land',plyoOptions,cycle),row('Bounce / braking',ply3,cycle),row('Speed / direction',speedOptions,cycle)].filter(Boolean);
    if(angle==='Power'&&phase>=2&&ki.includes('hill'))elastic.splice(2,0,row('Hill plyometrics',['hill-bound','hill-skip'],cycle));
    if(angle==='Movement'&&phase>=3&&ki.includes('box'))elastic.splice(2,0,row('Unilateral braking',['sl-drop','hurdle-cod'],cycle));
    let bi=phase===0?['bwsquat','rangedhinge']:phase===1?['goblet','bwsquat','kbrdl']:angle==='Power'&&phase>=3?['trapjump','shallow','goblet','trapdead','bwsquat']:angle==='Strength'?['trapdead','goblet','kbrdl','bwsquat']:['trapdead','goblet','kbrdl','bwsquat'];
    let push=phase===0?['wallpush','pushup']:angle==='Power'?['medchest','medrot','fastbench','pushup']:['floorpress','pushup','benchpress','wallpush'];
    let uni=phase===0?['splitsquat','lateral']:angle==='Movement'||(tennis&&angle!=='Power')?['offsetlunge','lateral','slhinge','splitsquat']:angle==='Power'?['offsetlunge','splitsquat','stepup','slhinge']:['rfess','loadedstep','slhinge','splitsquat'];
    let pull=phase===0?['rowpattern']:angle==='Power'&&phase>=3?['fastpull','dbrow','bandrow','rowpattern']:['dbrow','pullup','bandrow','rowpattern'];
    // Keep the large targeted lift first for a specific 3×3 strength prescription.
    let biIndex=s.method==='Targeted 3×3'?0:cycle;
    let quad=[row('Bilateral legs',bi,biIndex,true),row('Push',push,cycle),row('Unilateral legs',uni,cycle),row('Pull',pull,cycle)].filter(Boolean);
    let core=[row('Trunk control',['plank','trunkrot','deadbug'],cycle),row('Lateral stability',['sideplank','offsetcarry','plank'],cycle)].filter(Boolean);
    let cond=[row('Work and recovery',phase===0?['play']:angle==='Endurance'?['airdyne','court-repeat','movementinterval','play']:['movementinterval','airdyne','play'],cycle)].filter(Boolean);
    // If no unilateral option is available (Discovery), use an appropriate movement competency task.
    if(!quad.some(r=>r.slot==='Unilateral legs'))quad.splice(2,0,row('Unilateral legs',['wallcrawl','lungeclock'],0));
    let rounds=phase===0?2:phase===1?3:4;
    if(s.method==='Targeted 3×3')rounds=3;
    if(s.duration===45&&phase<2)rounds=2;
    if(s.stress==='High')rounds=Math.max(2,rounds-1);
    let intent=s.dedicated?'Specific power emphasis':angle==='Balanced'?'Balanced concurrent development':angle+'-biased concurrent development';
    return {id:'session-'+(i+1),title:'Session '+String.fromCharCode(65+i),intent,sections:[
      {name:'Movement preparation',minutes:m1,rounds:1,rows:prep},
      {name:'Plyometrics & speed',minutes:m2,rounds:1,rows:elastic.filter(Boolean)},
      {name:phase===0?'Movement strength circuit':'Main strength quad set',minutes:m3,rounds,rows:quad.filter(Boolean)},
      {name:'Accessory & core',minutes:m4,rounds:1,rows:core},
      {name:'Conditioning',minutes:m5,rounds:1,rows:cond}
    ]};
  }
  function generate(a,settings){
    const s=normalise(settings,a.phase);
    return {version:1,id:'block-'+Date.now(),phase:a.phase,sport:a.sport,settings:s,status:'Draft',sessions:Array.from({length:s.frequency},(_,i)=>buildSession(a,s,i)),reviewNote:'',updatedAt:new Date().toISOString()}
  }
  function countQualities(session){return [...new Set(session.sections.flatMap(g=>g.rows).map(r=>byId[r.id]?.pillar).filter(Boolean))]}
  function alternatives(row,ctx,phase){
    const original=byId[row.id];if(!original)return [];
    return lib.filter(e=>available(e,phase,ctx.kit)&&(e.slot===original.slot || (row.slot==='Unilateral legs'&&e.id==='wallcrawl')||(row.slot==='Pull'&&e.id==='rowpattern')));
  }
  return {phases,pillars,targets,equipment,standardEquipment,categoryLabels,lib,byId,available,contextNote,demoSettings,normalise,generate,countQualities,alternatives,prescribed}
})();
if(typeof module!=='undefined')module.exports=PR;
