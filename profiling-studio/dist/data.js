/* StrengthLab Core 5 / modular profiling. Working definitions from the
   approved 18 Dec 2026 philosophy and SuperMovers' metric keys.
   All example records are synthetic. Exact protocols and reference norms
   remain provisional. This is not a clinical or talent-selection tool. */
'use strict';
const SL = (() => {
  const phases=[
    {name:'Discovery',verb:'Explore',color:'#DADADA',desc:'Movement exploration and confidence. Observe movement competency before formal profiling.'},
    {name:'Foundation',verb:'Own',color:'#F29224',desc:'Introduce the Core 5 when the athlete can perform each assessment competently and reliably.'},
    {name:'Development',verb:'Build',color:'#1172B7',desc:'Continue the Core 5 and add supplementary tests that inform deliberate development.'},
    {name:'Emergence',verb:'Bridge',color:'#48AE4D',desc:'Investigate the emerging athletic identity, strengths and specific development needs.'},
    {name:'Performance',verb:'Express',color:'#BA181F',desc:'Select assessments that reflect sporting demands, position and competition.'},
    {name:'Optimisation',verb:'Refine',color:'#2B2F6D',desc:'Use precise individual profiling to investigate the athlete’s performance questions.'}
  ];
  const pillars=[
    {name:'Speed',color:'#1172B7',test:'sprint10'},
    {name:'Power',color:'#F29224',test:'cmj'},
    {name:'Strength',color:'#BA181F',test:'deadliftPower'},
    {name:'Movement',color:'#48AE4D',test:'pentagonRatio'},
    {name:'Endurance',color:'#2B2F6D',test:'hrRecovery'}
  ];
  const modules=['Core 5','Tennis','Football','Reactive strength','Strength','Endurance','Movement','Reconditioning'];
  const T=(key,label,pillar,unit,dp,dir,minPhase,modules,question,extras={})=>({key,label,pillar,unit,dp,dir,minPhase,modules,question,...extras});
  const metrics=[
    T('sprint10','10 m sprint','Speed','s',2,-1,1,['Core 5','Tennis','Football'],'How effectively does the athlete accelerate over 10 metres?'),
    T('cmj','Countermovement jump','Power','cm',1,1,1,['Core 5','Tennis','Football','Reactive strength'],'What ballistic output can the athlete express in a vertical jump?'),
    T('deadliftPower','Trap bar power','Strength','W',0,1,1,['Core 5','Strength'],'What loaded output can the athlete produce at a consistent relative load?',{context:'strength'}),
    T('pentagonRatio','Pentagon crawl ratio','Movement','ratio',2,0,1,['Core 5','Movement'],'How does the athlete organise trunk control and coordination within this crawl task?'),
    T('hrRecovery','Heart-rate recovery','Endurance','bpm drop',0,0,1,['Core 5','Endurance'],'How does heart rate recover after a consistent, documented effort?',{context:'recovery'}),
    T('sprint5','5 m sprint','Speed','s',2,-1,2,['Tennis','Football'],'What is the athlete’s initial acceleration?'),
    T('fly30','30 m flying sprint','Speed','s',2,-1,3,['Football'],'How quickly can the athlete cover a flying sprint segment?'),
    T('fly10','10 m flying sprint','Speed','s',2,-1,3,['Football','Tennis'],'How quickly can the athlete cover a flying sprint segment?'),
    T('slcmj','Single-leg CMJ','Power','cm',1,1,2,['Reactive strength','Tennis','Football'],'What unilateral jump output can the athlete express?'),
    T('broadJump','Broad jump','Power','cm',0,1,2,['Tennis','Football','Reactive strength'],'What horizontal jump output can the athlete produce?'),
    T('codL','Change of direction, left','Movement','s',2,-1,2,['Tennis','Football'],'How quickly does the athlete complete the agreed left-turn task?'),
    T('codR','Change of direction, right','Movement','s',2,-1,2,['Tennis','Football'],'How quickly does the athlete complete the agreed right-turn task?'),
    T('coddL','COD deficit, left','Movement','s',2,-1,3,['Tennis','Football'],'What extra time is observed relative to the matched straight sprint?',{derive:'coddL',deps:['codL','sprint10'],caution:'Use only if the straight sprint and COD protocol have a matched distance.'}),
    T('coddR','COD deficit, right','Movement','s',2,-1,3,['Tennis','Football'],'What extra time is observed relative to the matched straight sprint?',{derive:'coddR',deps:['codR','sprint10'],caution:'Use only if the straight sprint and COD protocol have a matched distance.'}),
    T('agility','Raducanu lateral agility','Movement','s',2,-1,2,['Tennis','Movement'],'How quickly can the athlete complete the defined lateral movement task?'),
    T('star','Star drill','Movement','s',2,-1,2,['Tennis'],'How quickly can the athlete complete the defined multidirectional task?'),
    T('star3L','Star 3, left','Movement','s',2,-1,3,['Tennis'],'How quickly can the athlete complete the defined left-sided task?'),
    T('star3R','Star 3, right','Movement','s',2,-1,3,['Tennis'],'How quickly can the athlete complete the defined right-sided task?'),
    T('hopL','Hop, left','Power','cm',0,1,2,['Reactive strength','Tennis','Reconditioning'],'What horizontal unilateral output can the athlete express?',{caution:'Select only when appropriate and clinically cleared where relevant.'}),
    T('hopR','Hop, right','Power','cm',0,1,2,['Reactive strength','Tennis','Reconditioning'],'What horizontal unilateral output can the athlete express?',{caution:'Select only when appropriate and clinically cleared where relevant.'}),
    T('hop3L','Triple hop, left','Power','cm',0,1,3,['Tennis','Reactive strength','Reconditioning'],'What repeated unilateral horizontal output can the athlete express?',{caution:'Select only when appropriate and clinically cleared where relevant.'}),
    T('hop3R','Triple hop, right','Power','cm',0,1,3,['Tennis','Reactive strength','Reconditioning'],'What repeated unilateral horizontal output can the athlete express?',{caution:'Select only when appropriate and clinically cleared where relevant.'}),
    T('bjRel','Broad jump / height','Power','ratio',2,1,2,['Tennis','Reactive strength'],'How does horizontal jump distance relate to measured stature?',{derive:'relative',deps:['broadJump']}),
    T('hopLRel','Left hop / height','Power','ratio',2,1,2,['Tennis','Reactive strength'],'How does left hop distance relate to measured stature?',{derive:'relative',deps:['hopL']}),
    T('hopRRel','Right hop / height','Power','ratio',2,1,2,['Tennis','Reactive strength'],'How does right hop distance relate to measured stature?',{derive:'relative',deps:['hopR']}),
    T('hop3LRel','Left triple hop / height','Power','ratio',2,1,3,['Tennis','Reactive strength'],'How does left triple hop distance relate to measured stature?',{derive:'relative',deps:['hop3L']}),
    T('hop3RRel','Right triple hop / height','Power','ratio',2,1,3,['Tennis','Reactive strength'],'How does right triple hop distance relate to measured stature?',{derive:'relative',deps:['hop3R']}),
    T('sj','Squat jump','Power','cm',1,1,3,['Reactive strength'],'What jump output can the athlete produce from the agreed static starting position?'),
    T('cmjFree','CMJ with arm swing','Power','cm',1,1,3,['Reactive strength'],'What ballistic output can the athlete achieve with the specified arm action?'),
    T('eur','Eccentric utilisation ratio','Power','ratio',2,0,3,['Reactive strength'],'How do the matched CMJ and squat jump results relate?',{derive:'ratio',deps:['cmj','sj']}),
    T('rsi105','10/5 RSI','Power','m/s',2,1,3,['Reactive strength','Tennis','Football'],'How does the athlete repeatedly rebound in the defined jump protocol?'),
    T('drop30','Drop jump, 30 cm','Power','RSI (m/s)',2,1,3,['Reactive strength'],'What is the rebound response to a defined drop height?'),
    T('drop40','Drop jump, 40 cm','Power','RSI (m/s)',2,1,4,['Reactive strength'],'How does rebound strategy change with an increased drop height?'),
    T('dropDeficit','Drop jump deficit','Power','protocol-specific',2,0,4,['Reactive strength','Tennis'],'How does output change as landing demand increases?',{pending:true,caution:'Define the deficit calculation and unit before recording.'}),
    T('tbForceBW','Trap bar force at body weight','Strength','protocol-specific',2,0,4,['Strength','Tennis'],'What force output can the athlete express under the specified loading condition?',{pending:true,caution:'Confirm instrument, loading definition and units before recording.'}),
    T('ballThrow','Rotational med-ball throw','Power','m',2,1,3,['Tennis'],'What rotational throwing output can the athlete express in the agreed task?'),
    T('ift3015','30-15 IFT','Endurance','km/h',1,1,4,['Endurance','Football','Tennis'],'What is the final completed velocity in the standardised test?'),
    T('borthwick','Borthwick COD drill','Movement','s',2,-1,4,['Tennis'],'What time can the athlete achieve on the defined directional task?'),
    T('mas','Maximal aerobic speed','Endurance','km/h',1,1,4,['Endurance','Football'],'What speed is estimated from the specified aerobic field protocol?'),
    T('vo2','VO₂ peak','Endurance','ml/kg/min',1,1,5,['Endurance'],'What oxygen uptake is recorded under the named protocol?')
  ];
  const byId=Object.fromEntries(metrics.map(m=>[m.key,m]));
  const core=pillars.map(p=>p.test);
  function recordsFor(a,id){return a.records.filter(r=>r.test===id).sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id))}
  function latest(a,id){return recordsFor(a,id).at(-1)||null}
  function validDate(value){return /^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value+'T12:00:00'))&&new Date(value+'T12:00:00').toISOString().slice(0,10)===value}
  function contextKey(rec){const m=byId[rec.test],c=rec.context||{};if(m.context==='strength'){if(!(c.load>0&&c.mass>0))return null;return 'load:'+Number(c.load/c.mass).toFixed(2)}if(m.context==='recovery'){if(!(c.interval>0&&c.effort))return null;return 'interval:'+c.interval+':'+c.effort.trim().toLowerCase()}return 'standard'}
  function comparable(a,b){return !!(a&&b&&a.test===b.test&&a.protocol&&a.protocol===b.protocol&&contextKey(a)!=null&&contextKey(a)===contextKey(b))}
  function change(a,id){let r=recordsFor(a,id);if(r.length<2)return {kind:'neutral',text:r.length?'First result':'Awaiting assessment'};let curr=r.at(-1),prev=r.at(-2);if(!comparable(curr,prev))return {kind:'neutral',text:'Protocol differs'};let d=curr.value-prev.value;let m=byId[id],fmt=Math.abs(d).toFixed(m.dp);if(Math.abs(d)<10**(-m.dp)/2)return {kind:'neutral',text:'No recorded change'};return {kind:m.dir===0?'neutral':(m.dir*d>0?'improved':'declined'),text:(d>0?'+':'−')+fmt+' '+m.unit+' vs previous'}}
  function deriveValue(metric,raw,height,matchedCOD){if(!metric.derive)return null;let vals=metric.deps.map(k=>raw[k]);if(vals.some(x=>x==null||!Number.isFinite(x)))return null;let n=null;if(metric.derive==='relative'&&height>0)n=vals[0]/height;else if(metric.derive==='ratio'&&vals[1]>0)n=vals[0]/vals[1];else if(metric.derive.startsWith('codd')&&matchedCOD)n=vals[0]-vals[1];return n===null?null:Number(n.toFixed(metric.dp))}
  const defaultDecisions=()=>Object.fromEntries(pillars.map(p=>[p.name,'Review']));
  const profile=(id,name,sport,age,phase,goal,extra,series)=>{
    const records=[];
    series.forEach((s,i)=>{
      let [date,...values]=s;
      core.forEach((test,j)=>{let v=values[j];if(v==null)return;records.push({id:id+'-'+i+'-'+test,test,date,value:v,protocol:'Demo protocol A',context:test==='deadliftPower'?{load:age<17?40:70,mass:age<17?50:70}:test==='hrRecovery'?{interval:60,effort:'Demo standard effort A'}:{},notes:'Synthetic example'})})
    });
    return {id,name,sport,age,phase,goal,extra,records,decisions:defaultDecisions(),coachNote:''}
  };
  const demo=()=>{
    let a=profile('demo-ava','Ava (demo)','Tennis',15,3,'Improve repeatable court movement',['rsi105','agility','ballThrow'],[['2026-06-17',2.18,25.4,324,3.1,48],['2026-09-16',2.08,28.7,362,3.45,52],['2026-12-09',2.02,30.6,395,3.72,56]]);
    a.decisions.Speed='Build';a.decisions.Power='Superstrength';a.decisions.Movement='Build';a.coachNote='Example coach decision: prioritise braking shapes and lateral movement while maintaining the athlete’s jump output.';
    a.records.push({id:'ava-rsi1',test:'rsi105',date:'2026-12-09',value:1.78,protocol:'Demo 10/5 protocol',context:{},notes:'Synthetic example'},{id:'ava-ag1',test:'agility',date:'2026-12-09',value:6.8,protocol:'Demo lateral protocol',context:{},notes:'Synthetic example'});
    let b=profile('demo-noah','Noah (demo)','Football',18,4,'Develop speed and repeatability',['fly30','codL','codR','ift3015'],[['2026-06-17',1.91,37.1,620,4.8,63],['2026-09-16',1.84,39.3,674,5.05,65],['2026-12-09',1.8,40.8,706,5.12,68]]);
    let c=profile('demo-mia','Mia (demo)','General athletic development',11,1,'Build repeatable movement skills',[],[['2026-09-16',2.58,18.0,null,2.4,null],['2026-12-09',2.46,20.1,null,2.6,null]]);
    return {version:1,athletes:[a,b,c],active:a.id}
  };
  return {phases,pillars,modules,metrics,byId,core,demo,recordsFor,latest,change,comparable,deriveValue,validDate,defaultDecisions}
})();
if(typeof module!=='undefined')module.exports=SL;
