const {themes,initial,next,close,habitFor}=globalThis.habitRules;
const key='strengthlab-habit-ladder-v1';
const week=document.querySelector('#week');
const ladder=document.querySelector('#ladder');
const title=document.querySelector('#weekTitle');
const dateKey=date=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
const human=date=>new Date(date+'T12:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
const shifted=(date,days)=>{const value=new Date(date+'T12:00:00');value.setDate(value.getDate()+days);return dateKey(value)};
let state=initial();
let storageProblem=false;
try{const saved=localStorage.getItem(key);if(saved)state=JSON.parse(saved)}catch{storageProblem=true}
function save(value){
  state=value;
  try{localStorage.setItem(key,JSON.stringify(state));storageProblem=false}catch{storageProblem=true}
  render();
}
function node(tag,text,className){
  const el=document.createElement(tag);
  el.textContent=text;
  if(className)el.className=className;
  return el;
}
function button(text,action,className){
  const el=node('button',text,className);
  el.type='button';
  el.addEventListener('click',action);
  return el;
}
function render(){
  const today=dateKey(new Date());
  const theme=next(state);
  const attempt=state.active;
  const isPractice=state.core>=themes.length;
  const firstDay=state.history.at(-1)?.end;
  const canStart=!firstDay||today>firstDay;
  document.querySelector('#heroWeek').textContent=theme===null?'Ladder complete':isPractice?'Practice week':'Week '+(state.core+1)+' of 6';
  week.replaceChildren();
  const add=(text,className='intro')=>week.append(node('p',text,className));
  if(storageProblem)add('This browser could not save your progress. Changes may disappear when you close the page.','error');
  if(theme===null){
    title.textContent='You’ve done all six habits.';
    add('Pick the habit that helped you most and keep using it in your football week.');
  }else if(!attempt){
    title.textContent=isPractice?'Practise '+themes[theme][0].toLowerCase()+' again':themes[theme][0];
    const last=state.history.filter(item=>item.theme===theme).at(-1);
    if(last&&!last.done)add('Last week, '+last.days.length+' of '+last.target+' ticks. Choose the same habit or an option that fits your week better.');
    if(!canStart)add('Your next week starts '+human(shifted(firstDay,1))+'.');
    add('Choose one habit. A tick is one day you did it.');
    themes[theme][1].forEach(([habit,target],option)=>{
      const optionButton=button(habit+' Target: '+target+' days.',()=>{
        save({...state,active:{theme,option,habit,target,start:today,end:shifted(today,6),days:[]}});
      },'choice');
      optionButton.disabled=!canStart;
      week.append(optionButton);
    });
  }else{
    title.textContent=themes[theme][0];
    const habit=habitFor(attempt);
    add(habit,'chosen');
    add(human(attempt.start)+' to '+human(attempt.end)+' · '+attempt.days.length+' of '+attempt.target+' days');
    const days=node('div','','days');
    for(let offset=0;offset<7;offset++){
      const date=shifted(attempt.start,offset);
      const checked=attempt.days.includes(date);
      const tick=button(human(date),()=>{
        const updated=checked?attempt.days.filter(day=>day!==date):[...attempt.days,date];
        save({...state,active:{...attempt,days:updated}});
        document.getElementById('day-'+date)?.focus();
      });
      tick.id='day-'+date;
      tick.disabled=date>today;
      tick.setAttribute('aria-pressed',checked);
      days.append(tick);
    }
    week.append(days);
    if(attempt.days.length>=attempt.target)add('Target reached. Keep ticking days if you want to.','message');
    if(today>attempt.end){
      week.append(button('Finish this week',()=>{
        const updated=close(state);
        save(updated);
        title.tabIndex=-1;
        title.focus();
      },'primary'));
    }else add('You can finish this week from '+human(shifted(attempt.end,1))+'.','muted message');
  }
  const rows=themes.map(([label],index)=>{
    const li=node('li',label);
    const status=state.completed.includes(index)?'Target reached':
      state.queue.includes(index)?'Practice week due':index===theme?'This week':'Upcoming';
    li.append(node('small',status));
    const ratingLabel=node('label','How often does this happen? ','rating');
    const rating=document.createElement('select');
    rating.setAttribute('aria-label',label+' consistency');
    const ratings=[['','Choose a colour'],['red','Red · Inconsistent'],['amber','Amber · Developing'],['green','Green · Consistent']];
    for(const [value,description] of ratings){
      const option=node('option',description);
      option.value=value;
      rating.append(option);
    }
    rating.value=state.ratings?.[index]??'';
    rating.dataset.theme=index;
    rating.addEventListener('change',()=>{
      save({...state,ratings:{...state.ratings,[index]:rating.value}});
      ladder.querySelector('[data-theme="'+index+'"]')?.focus();
    });
    ratingLabel.append(rating);
    li.append(ratingLabel);
    return li;
  });
  ladder.replaceChildren(...rows);
  const queued=state.queue.length;
  document.querySelector('#practice').textContent=queued?queued+' practice '+(queued===1?'week':'weeks')+' to complete.':
    'If you miss a target, you get one extra week to practise it. Your football and training plan carries on.';
}
render();
window.addEventListener('storage',event=>{if(event.key===key&&event.newValue){state=JSON.parse(event.newValue);render()}});
window.addEventListener('focus',render);
