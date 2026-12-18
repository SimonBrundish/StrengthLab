'use strict';
let prActive=0, prAthlete='', exSearch='', exSlot='all', exAvailability='phase';
function prProgramme(a){
  if(!a.programme||a.programme.version!==1){a.programme=PR.generate(a,PR.demoSettings(a,isoDay()));save()}
  if(prAthlete!==a.id){prActive=0;prAthlete=a.id}
  prActive=Math.min(prActive,a.programme.sessions.length-1);
  return a.programme
}
function prOptions(items,val){return items.map(x=>{const [v,l]=Array.isArray(x)?x:[x,x];return '<option value="'+esc(v)+'" '+(String(v)===String(val)?'selected':'')+'>'+esc(l)+'</option>'}).join('')}
function prField(name,label,content){return '<div class="field"><label for="pr-'+name+'">'+label+'</label>'+content+'</div>'}
function prSelect(name,label,items,val){return prField(name,label,'<select name="'+name+'" id="pr-'+name+'">'+prOptions(items,val)+'</select>')}
function prInput(name,label,type,value,extra=''){return prField(name,label,'<input name="'+name+'" id="pr-'+name+'" type="'+type+'" value="'+esc(value)+'" '+extra+'>')}
function prText(name,label,value,placeholder){return '<div class="field full"><label for="pr-'+name+'">'+label+'</label><textarea id="pr-'+name+'" name="'+name+'" rows="2" maxlength="500" placeholder="'+esc(placeholder)+'">'+esc(value)+'</textarea></div>'}
function prSave(a){
  a.programme.status='Draft';a.programme.updatedAt=new Date().toISOString();
  const ok=save();closeModal();render();if(ok)notify('Draft updated')
}
function prProfile(a){
  return '<div class="pr-profile">'+SL.pillars.map(p=>'<div><span>'+esc(p.name)+'</span><strong>'+esc(a.decisions?.[p.name]||'Review')+'</strong></div>').join('')+'</div>'+(a.coachNote?'<p class="pr-coach-note">'+esc(a.coachNote)+'</p>':'')
}
function renderProgramme(a){
  const b=prProgramme(a),s=b.settings,session=b.sessions[prActive],stale=b.phase!==a.phase||b.sport!==a.sport;
  const methodOptions=a.phase<2?['Competency']:a.phase<3?['Competency','Wave']:['Competency','Wave','Targeted 3×3'];
  const coverage=PR.countQualities(session);
  return '<div class="section-heading"><div><h2>Training block</h2><p>Profile, choose the adaptation, plan the stimulus, then review the response.</p></div><span class="tag '+(b.status==='Reviewed'?'added':'derived')+'">'+esc(b.status)+'</span></div>'+
    '<div class="pr-overview"><div class="pr-focus"><span class="pr-kicker">Primary adaptation</span><h2>'+esc(s.priority)+'</h2><p>'+esc(s.focus||PR.contextNote[s.priority])+'</p></div><div><span class="pr-kicker">Weekly sessions</span><strong>'+s.frequency+' × '+s.duration+' min</strong></div><div><span class="pr-kicker">Block duration</span><strong>'+s.weeks+' weeks</strong><small>Starts '+esc(dateLabel(s.start))+'</small></div></div>'+
    (stale?'<div class="notice">The athlete’s phase or sport has changed. Regenerate and review this block before using it.</div>':'')+
    '<details class="panel pr-designer"><summary>Block designer <span>Configure / regenerate</span></summary><form id="pr-block-form"><div class="pr-profile-heading">Profile priorities</div>'+prProfile(a)+'<div class="form-grid pr-fields">'+
    prSelect('priority','Primary adaptation',PR.targets,s.priority)+prSelect('method','Strength method',methodOptions,s.method)+
    prText('focus','Block intent',s.focus,'What is holding this athlete back?')+
    prSelect('frequency','Sessions per week',[1,2,3],s.frequency)+prSelect('duration','Minutes per session',[45,60,75],s.duration)+
    prInput('weeks','Block length (weeks)','number',s.weeks,'min="1" max="12" required')+prInput('start','Start date','date',s.start,'required')+
    prSelect('stress','Life / competition stress',['Usual','Elevated','High'],s.stress)+prSelect('familiarity','Sport stimulus familiarity',['Habitual','New','Changing'],s.familiarity)+
    prInput('sportHours','Other sport hours per week (optional)','number',s.sportHours,'min="0" max="80" step=".5"')+
    prText('context','Calendar, wellness and coach context',s.context,'Exams, selection periods, competition, wellness, conversation, new stimulus')+
    '<div class="field full"><label>Available equipment</label><div class="pr-kit">'+PR.equipment.map(([id,l])=>'<label class="pr-check"><input type="checkbox" name="kit" value="'+id+'" '+(s.kit.includes(id)?'checked':'')+' '+(id==='space'?'disabled':'')+'>'+esc(l)+'</label>').join('')+'</div></div>'+
    (a.phase>=4?'<div class="field full"><label class="pr-check"><input type="checkbox" name="dedicated" '+(s.dedicated?'checked':'')+'>Specific power emphasis (Power priority only)</label></div>':'')+
    '</div><div class="pr-hint" id="pr-method-hint">Wave progression: 6, 8, 10, 12, then increase load and return to 6 when competent. Targeted 3×3 is reserved for a specific strength or power target from Emergence.</div><div class="pr-regenerate"><small>Regenerating replaces manual edits in this block. Coach reviews exercise, loading, impact and actual session density.</small><button class="primary" type="submit">Regenerate draft</button></div></form></details>'+
    '<div class="pr-week"><div class="section-heading"><div><h2>Weekly session template</h2><p>Concurrent exposures where practical. Select a session to edit its exercises.</p></div>'+action('Review block','pr-review','outline')+'</div><div class="pr-session-tabs">'+b.sessions.map((p,i)=>'<button class="pr-session-tab '+(i===prActive?'active':'')+'" data-action="pr-session" data-id="'+i+'" aria-pressed="'+(i===prActive)+'"><strong>'+esc(p.title)+'</strong><span>'+esc(p.intent)+'</span><small>'+PR.countQualities(p).length+' / 5 qualities</small></button>').join('')+'</div></div>'+
    '<section class="panel pr-plan"><div class="panel-head"><div><h2>'+esc(session.title)+' · '+s.duration+' min</h2><p>'+esc(session.intent)+'</p></div>'+action('Edit intent','pr-intent','small outline')+'</div><div class="pr-coverage">'+PR.pillars.map(p=>'<span class="pr-quality '+(coverage.includes(p)?'included':'missing')+'">'+esc(p)+'<span>'+ (coverage.includes(p)?'✓':'·')+'</span></span>').join('')+'</div>'+
    (s.stress!=='Usual'||s.familiarity!=='Habitual'?'<div class="notice">Review life stress, stimulus familiarity, wellness and sport schedule. '+(s.stress==='High'?'Draft main-set rounds have been reduced. ':'')+'Adjust frequency, volume or absolute load as appropriate.</div>':'')+
    '<div class="pr-section-list">'+session.sections.map((g,gi)=>'<article class="pr-section"><div class="pr-section-head"><div><h3>'+esc(g.name)+'</h3><small>'+g.minutes+' min'+(g.rounds>1?' · '+g.rounds+' rounds':'')+'</small></div>'+action('Edit block','pr-section','small outline','data-id="'+gi+'"')+'</div>'+g.rows.map((r,ri)=>{let ex=PR.byId[r.id];return '<div class="pr-ex-row"><div class="pr-ex-name"><small>'+esc(r.slot)+'</small><strong>'+esc(ex?.name||r.id)+'</strong><span>'+esc(r.intent)+'</span></div><div class="pr-ex-dose">'+esc(r.dose)+(r.review?'<span class="pr-review-label">Coach review</span>':'')+(r.note?'<small>'+esc(r.note)+'</small>':'')+'</div>'+action('Edit','pr-exercise','small outline','data-group="'+gi+'" data-id="'+ri+'"')+'</div>'}).join('')+'</article>').join('')+'</div></section>'+
    '<section class="panel pr-last"><div class="panel-head"><div><h2>Block review</h2><p>Retest the selected adaptation using the same protocol. If output improves, continue. If it does not, reassess stimulus, intensity, density or volume.</p></div>'+action('Export block','pr-export','small secondary')+'</div><p class="pr-coach-note">'+esc(b.reviewNote||'No review recorded. This is a coach-editable dummy-data draft; loads, velocity targets, impact exposure and progression require approval.')+'</p></section>'
}
function prModal(title,id,body,submit='Save changes'){
 modal(title,'<form id="'+id+'"><div class="modal-body">'+body+'</div><div class="modal-actions">'+action('Cancel','close','outline','type="button"')+'<button type="submit" class="primary">'+submit+'</button></div></form>','')
}
function prEditExercise(a,gi,ri){
  const b=prProgramme(a),row=b.sessions[prActive].sections[gi]?.rows[ri];if(!row)return;
  let opts=PR.alternatives(row,b.settings,b.phase);
  if(!opts.some(x=>x.id===row.id)&&PR.byId[row.id])opts.unshift(PR.byId[row.id]);
  prModal('Edit exercise','pr-exercise-form','<div class="form-grid">'+
    '<div class="field full"><label for="pr-replacement">Exercise</label><select id="pr-replacement" name="replacement">'+prOptions(opts.map(x=>[x.id,x.name]),row.id)+'</select><small id="pr-cue">'+esc(PR.byId[row.id].cue)+'</small></div>'+
    prText('dose','Dose / prescription',row.dose,'Reps, load, time, rest or movement task')+
    prText('intent','Exercise intent',row.intent,'What should the athlete achieve?')+
    prText('note','Coaching note',row.note,'Individual cue or modification')+'</div>');
  $('#pr-exercise-form').dataset.group=gi;$('#pr-exercise-form').dataset.row=ri;
}
function renderExerciseLibrary(a){
  return '<div class="section-heading"><div><h2>Exercise library</h2><p>'+PR.lib.length+' StrengthLab exercise progressions, with phase, purpose and coaching cues.</p></div></div><div class="notice">Working catalogue. Phase is an entry point for review, and the coach retains responsibility for competence and exposure.</div><div class="filters"><div class="search"><label for="ex-search">Search exercises</label><input id="ex-search" value="'+esc(exSearch)+'" placeholder="e.g. crawl, braking, trap bar"></div><div><label for="ex-slot">Movement family</label><select id="ex-slot">'+prOptions([['all','All families'],...Object.entries(PR.categoryLabels)],exSlot)+'</select></div><div><label for="ex-availability">Availability</label><select id="ex-availability">'+prOptions([['phase','Current phase'],['kit','Current phase + equipment'],['all','All phases']],exAvailability)+'</select></div></div><div id="exercise-results"></div>'
}
function renderExerciseResults(a){
  const target=$('#exercise-results');if(!target)return;const kit=a.programme?.settings.kit||PR.standardEquipment;
  const filtered=PR.lib.filter(x=>(exSlot==='all'||x.slot===exSlot)&&(exAvailability==='all'||x.min<=a.phase)&&(exAvailability!=='kit'||PR.available(x,a.phase,kit))&&[x.name,x.approach,x.cue,x.pillar].join(' ').toLowerCase().includes(exSearch.toLowerCase().trim()));
  target.innerHTML='<p class="pr-results-count">'+filtered.length+' exercises</p>'+(filtered.length?'<div class="library-grid">'+filtered.map(x=>'<article class="library-card pr-library-card"><div class="spread"><span class="tag core">'+esc(x.pillar)+'</span><span class="tag">'+esc(PR.phases[x.min])+'+</span></div><h3>'+esc(x.name)+'</h3><p class="pr-purpose">'+esc(x.approach)+'</p><p>'+esc(x.cue)+'</p><div class="card-spacer"></div><div class="tag-group">'+x.kit.map(k=>'<span class="tag">'+esc(PR.equipment.find(e=>e[0]===k)?.[1]||k)+'</span>').join('')+'</div><p class="pr-default-dose">'+esc(x.dose)+'</p>'+(x.review?'<span class="tag derived">Coach review</span>':'')+'</article>').join('')+'</div>':'<div class="empty">No exercises match your filters.</div>')
}
document.addEventListener('click',e=>{
  const btn=e.target.closest('[data-action^="pr-"]');if(!btn)return;
  const a=athlete(),b=prProgramme(a),s=b.sessions[prActive],id=Number(btn.dataset.id);switch(btn.dataset.action){
    case 'pr-session':prActive=id;render();break;
    case 'pr-exercise':prEditExercise(a,+btn.dataset.group,id);break;
    case 'pr-intent':prModal('Session intent','pr-intent-form',prText('intent','What should the session achieve?',s.intent,''));break;
    case 'pr-section':{let g=s.sections[id];prModal('Edit '+g.name,'pr-section-form','<div class="form-grid">'+prInput('rounds','Rounds','number',g.rounds,'min="1" max="8" required')+'</div><p class="pr-hint">The section time budget remains '+g.minutes+' minutes. Review rest and density before changing rounds.</p>');$('#pr-section-form').dataset.group=id;break}
    case 'pr-review':prModal('Coach review','pr-review-form','<div class="notice">Dummy block only. Review the adaptation, exercise competence, intensity, load, impact, rest, calendar and wellbeing. This does not assign a programme to a real athlete.</div>'+prText('review','Review notes',b.reviewNote,'Record the rationale, modifications or retest plan.'),'Mark reviewed');break;
    case 'pr-export':{const u=URL.createObjectURL(new Blob([JSON.stringify({dummy:true,athlete:a.name,...b},null,2)],{type:'application/json'}));const link=document.createElement('a');link.href=u;link.download='strengthlab-demo-training-block.json';link.click();setTimeout(()=>URL.revokeObjectURL(u),1000);notify('Demo block exported');break}
  }
});
document.addEventListener('change',e=>{
  if(e.target.id==='ex-slot'){exSlot=e.target.value;renderExerciseResults(athlete())}
  if(e.target.id==='ex-availability'){exAvailability=e.target.value;renderExerciseResults(athlete())}
  if(e.target.id==='pr-replacement'){
    const a=athlete(),b=prProgramme(a),f=$('#pr-exercise-form'),old=b.sessions[prActive].sections[+f.dataset.group].rows[+f.dataset.row],x=PR.byId[e.target.value];
    if(x){const p=PR.prescribed(x,b.settings,b.phase,old.slot,old.slot==='Bilateral legs');$('#pr-cue').textContent=x.cue;$('#pr-dose').value=p.dose;$('#pr-intent').value=p.intent;$('#pr-note').value=''}
  }
});
document.addEventListener('input',e=>{if(e.target.id==='ex-search'){exSearch=e.target.value;renderExerciseResults(athlete())}});
document.addEventListener('submit',e=>{
  const f=e.target;if(!f.id.startsWith('pr-'))return;e.preventDefault();
  const a=athlete(),b=prProgramme(a),s=b.sessions[prActive],d=new FormData(f),v=k=>String(d.get(k)||'').trim();
  switch(f.id){
    case 'pr-block-form':{
      if(!SL.validDate(v('start')))return;
      const settings={priority:v('priority'),method:v('method'),focus:v('focus'),frequency:+v('frequency'),duration:+v('duration'),weeks:+v('weeks'),start:v('start'),stress:v('stress'),familiarity:v('familiarity'),sportHours:v('sportHours'),context:v('context'),kit:['space',...d.getAll('kit')],dedicated:d.has('dedicated')};
      prModal('Replace current draft?','pr-confirm-form','<p>Generating a new block will replace the existing sessions and their manual edits.</p>','Replace draft');$('#pr-confirm-form').dataset.settings=JSON.stringify(settings);return
    }
    case 'pr-confirm-form':a.programme=PR.generate(a,JSON.parse(f.dataset.settings));prActive=0;prSave(a);return;
    case 'pr-exercise-form':{
      const row=s.sections[+f.dataset.group].rows[+f.dataset.row],x=PR.byId[v('replacement')];if(!x||!PR.available(x,b.phase,b.settings.kit))return;
      Object.assign(row,{id:x.id,dose:v('dose')||x.dose,intent:v('intent')||x.approach,note:v('note'),review:!!x.review});prSave(a);return
    }
    case 'pr-intent-form':s.intent=v('intent')||s.intent;prSave(a);return;
    case 'pr-section-form':s.sections[+f.dataset.group].rounds=Math.min(8,Math.max(1,+v('rounds')||1));prSave(a);return;
    case 'pr-review-form':b.reviewNote=v('review');b.status='Reviewed';b.updatedAt=new Date().toISOString();{const ok=save();closeModal();render();if(ok)notify('Dummy block marked reviewed')}return
  }
});
