globalThis.habitRules = (() => {
  const previousThemes=[
    ['Preparation',[
      ['Pack my boots and kit after dinner the night before football.',2],
      ['Check this week’s football times and put the kit I need by the door.',2]
    ]],
    ['Fuel',[
      ['Pack an after-training snack when I pack my boots.',2],
      ['Plan what I’ll eat between school and football before I leave for school.',2]
    ]],
    ['Hydration',[
      ['Fill my bottle when I put my boots in my bag.',2],
      ['Put my water bottle beside my school bag before bed.',3]
    ]],
    ['Sleep',[
      ['Put my phone on charge away from my bed when I brush my teeth.',3],
      ['Set out my kit before my usual bedtime routine.',3]
    ]],
    ['Recovery',[
      ['After football, check when I next train and plan food and time to wind down.',2],
      ['On a late football night, follow the short wind-down routine I chose before I left.',2]
    ]],
    ['Mindset',[
      ['When I tie my boots, pick one thing I want to practise today.',2],
      ['After a session, write down one thing I learned and want to try again.',2]
    ]]
  ];
  const themes=[
    ['Preparation',[
      ['After dinner, pack my kit for tomorrow.',2],
      ['Before I leave the house, pack my recovery snack.',2]
    ]],
    ['Fuel',[
      ['Eat breakfast before I leave for school.',3],
      ['Have something to eat between school and training.',2]
    ]],
    ['Hydration',[
      ['Drink a glass of water as soon as I wake up.',3],
      ['After brushing my teeth in the morning, drink a glass of water.',3]
    ]],
    ['Sleep',[
      ['Put my phone on charge in another room before bed.',3],
      ['Go to bed thirty minutes earlier than usual.',3]
    ]],
    ['Recovery',[
      ['Stretch after training.',2],
      ['Go for a short walk the morning after football.',2]
    ]],
    ['Mindset',[
      ['After tying my boots, take five slow breaths.',2],
      ['After training, write down one thing I noticed about how I felt.',2]
    ]]
  ];
  const habitFor=attempt=>attempt.habit??previousThemes[attempt.theme][1][attempt.option][0];
  const initial=()=>({core:0,queue:[],completed:[],history:[],active:null});
  function next(state) {
    return state.core<themes.length?state.core:state.queue[0]??null;
  }
  function close(state) {
    const {active}=state;
    if(!active) return state;
    const done=active.days.length>=active.target;
    const practice=state.core>=themes.length;
    const queue=[...state.queue];
    if(practice)queue.shift();
    if(!done)queue.push(active.theme);
    return {...state,core:practice?state.core:state.core+1,queue,
      completed:done?[...new Set([...state.completed,active.theme])]:state.completed,
      history:[...state.history,{...active,done}],active:null};
  }
  return {themes,initial,next,close,habitFor};
})();
