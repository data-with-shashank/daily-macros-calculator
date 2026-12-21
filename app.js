// AI Personal Trainer — deterministic programming engine + on-device coach
// Architecture: structured exercise DB (exercises.js) -> generator -> validator/coverage -> UI.
// No LLM generates routines; coaching answers are rule-based from the user's own data.
'use strict';
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Math.random().toString(36).slice(2, 9);
const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));

const MUSCLES = {
 'chest-upper':'Upper Chest','chest-mid':'Chest','chest-lower':'Lower Chest','lats':'Lats','mid-back':'Mid-Back','traps':'Traps',
 'front-delts':'Front Delts','side-delts':'Side Delts','rear-delts':'Rear Delts','biceps':'Biceps','triceps':'Triceps','forearms':'Forearms',
 'quads':'Quads','hamstrings':'Hamstrings','glutes':'Glutes','hip-abductors':'Hip Abductors','hip-adductors':'Hip Adductors','calves':'Calves',
 'upper-abs':'Upper Abs','lower-abs':'Lower Abs','obliques':'Obliques','deep-core':'Deep Core','lower-back':'Lower Back'};
const LIMITATIONS = [['knee','Knees'],['shoulder','Shoulders'],['lower-back','Lower back'],['wrist','Wrists'],['elbow','Elbows'],['hip','Hips'],['neck','Neck'],['balance','Balance']];
const GOAL_SCHEMES = {
 fatLoss:{sets:3,reps:'12–15',rest:50,label:'Fat loss: moderate load, short rests, keep moving'},
 muscleGain:{sets:4,reps:'8–12',rest:90,label:'Hypertrophy: controlled reps, 1–3 reps in reserve'},
 strength:{sets:5,reps:'4–6',rest:150,label:'Strength: heavy compounds, full recovery between sets'},
 recomp:{sets:3,reps:'8–12',rest:75,label:'Recomposition: build muscle while leaning out'},
 general:{sets:3,reps:'10–12',rest:60,label:'General fitness: balanced strength + conditioning'},
 endurance:{sets:3,reps:'15–20',rest:40,label:'Endurance: higher reps, short rests, more cardio'},
 flexibility:{sets:2,reps:'30–60s',rest:30,label:'Mobility: slow, breathing-led, pain-free range'},
 health:{sets:3,reps:'10–12',rest:60,label:'Overall health: sustainable, joint-friendly training'}};
const WEEKDAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const DAY_LAYOUT = {2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,4,5],6:[0,1,2,3,4,5],7:[0,1,2,3,4,5,6]};

// Slot = [primaryMuscle, preferredPatterns[], label]
const S = {
 fullA:[['quads',['squat']],['chest-mid',['horizontal-push']],['lats',['vertical-pull']],['hamstrings',['hinge']],['front-delts',['vertical-push']],['upper-abs',['core-flexion']],['calves',['calf-raise']],['biceps',['elbow-flexion']]],
 fullB:[['glutes',['hinge','lunge']],['chest-upper',['incline-push']],['mid-back',['horizontal-pull']],['quads',['lunge','knee-extension']],['side-delts',['lateral-raise']],['deep-core',['core-stability','core-anti-extension']],['triceps',['elbow-extension']],['hamstrings',['knee-flexion']]],
 push:[['chest-mid',['horizontal-push']],['chest-upper',['incline-push']],['front-delts',['vertical-push']],['side-delts',['lateral-raise']],['triceps',['elbow-extension']],['chest-mid',['chest-fly']],['triceps',['elbow-extension']],['side-delts',['lateral-raise']]],
 pull:[['lats',['vertical-pull']],['mid-back',['horizontal-pull']],['rear-delts',['rear-delt']],['biceps',['elbow-flexion']],['traps',['shrug','carry']],['lats',['horizontal-pull']],['biceps',['elbow-flexion']],['forearms',['carry']]],
 legs:[['quads',['squat']],['hamstrings',['hinge']],['glutes',['hinge','lunge']],['quads',['knee-extension','lunge']],['hamstrings',['knee-flexion']],['calves',['calf-raise']],['hip-abductors',['hip-abduction']],['calves',['calf-raise']]],
 upper:[['chest-mid',['horizontal-push']],['lats',['vertical-pull']],['side-delts',['lateral-raise']],['mid-back',['horizontal-pull']],['biceps',['elbow-flexion']],['triceps',['elbow-extension']],['chest-upper',['incline-push']],['rear-delts',['rear-delt']]],
 lower:[['quads',['squat']],['hamstrings',['hinge']],['glutes',['lunge','hinge']],['calves',['calf-raise']],['deep-core',['core-stability']],['hip-adductors',['hip-adduction']],['quads',['knee-extension']],['lower-abs',['core-flexion']]],
 chestTri:[['chest-mid',['horizontal-push']],['chest-upper',['incline-push']],['chest-lower',['decline-push','chest-fly']],['triceps',['elbow-extension']],['triceps',['elbow-extension']],['side-delts',['lateral-raise']]],
 backBi:[['lats',['vertical-pull']],['mid-back',['horizontal-pull']],['lats',['horizontal-pull']],['rear-delts',['rear-delt']],['biceps',['elbow-flexion']],['biceps',['elbow-flexion']]],
 legsCore:[['quads',['squat']],['hamstrings',['hinge']],['glutes',['lunge']],['calves',['calf-raise']],['upper-abs',['core-flexion']],['obliques',['core-lateral','core-rotation']]],
 shoulders:[['front-delts',['vertical-push']],['side-delts',['lateral-raise']],['rear-delts',['rear-delt']],['traps',['shrug']],['side-delts',['lateral-raise']],['forearms',['carry']]],
 core:[['upper-abs',['core-flexion']],['lower-abs',['core-flexion']],['obliques',['core-rotation','core-lateral']],['deep-core',['core-stability','core-anti-extension']],['lower-back',['core-stability','hinge']],['obliques',['core-lateral']]],
};
const SPLITS = {
 2:[['Full Body A','fullA'],['Full Body B','fullB']],
 3:[['Full Body A','fullA'],['Full Body B','fullB'],['Full Body C','fullA']],
 4:[['Upper A','upper'],['Lower A','lower'],['Upper B','upper'],['Lower B','lower']],
 5:[['Push','push'],['Pull','pull'],['Legs','legs'],['Upper','upper'],['Lower','lower']],
 6:[['Push A','push'],['Pull A','pull'],['Legs A','legs'],['Push B','push'],['Pull B','pull'],['Legs B','legs']],
 7:[['Push','push'],['Pull','pull'],['Legs','legs'],['Upper','upper'],['Lower','lower'],['Yoga & Mobility','yoga'],['Cardio + Core','cardioCore']],
};
const SPLIT_OVERRIDES = {
 fullbody:n=>Array.from({length:n},(_,i)=>['Full Body '+'ABCDEF'[i%3], i%2?'fullB':'fullA']),
 ppl:n=>Array.from({length:n},(_,i)=>[['Push','push'],['Pull','pull'],['Legs','legs']][i%3]),
 upperlower:n=>Array.from({length:n},(_,i)=>i%2?['Lower','lower']:['Upper','upper']),
 bro:()=>[['Chest + Triceps','chestTri'],['Back + Biceps','backBi'],['Legs + Core','legsCore'],['Shoulders','shoulders'],['Full Body','fullA'],['Core + Cardio','cardioCore']],
};

// ---------- State ----------
const LS_KEY='apt_state_v3';
let state = loadState();
function defaultState(){return {profile:null,equipment:[],targets:[],limitations:[],plan:null,originalPlan:null,programs:[],history:[],favorites:[],custom:[],adjustments:[],macros:{mode:'fatLoss',cw:80,gw:68,height:175,age:32,sex:'male'},coach:[],activities:[],stepsLog:{},mealDay:null,mealChecks:{}};}
function loadState(){try{return Object.assign(defaultState(),JSON.parse(localStorage.getItem(LS_KEY)||'{}'));}catch{return defaultState();}}
function save(){localStorage.setItem(LS_KEY,JSON.stringify(state));}
const allExercises=()=>[...(window.EXERCISE_DB||[]),...state.custom];
const exById=id=>allExercises().find(e=>e.id===id);
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),3400);}

// ---------- Equipment compatibility ----------
function equipOK(ex,equip=state.equipment){
  return ex.equipment.every(eq=>eq==='bodyweight'||eq==='yoga-mat'||equip.includes(eq));
}
function equipLabel(ex){return ex.equipment.filter(e=>e!=='bodyweight').map(e=>(window.EQUIPMENT_CATALOG||[]).find(c=>c.id===e)?.label||e).join(' + ')||'Bodyweight';}

// ---------- Exercise picker (deterministic scoring) ----------

// Limitations: work around, never wipe out a day. Only truly aggravating movements are hard-excluded;
// everything else is ranked joint-friendliest-first and flagged for modification.
const HARD_AVOID={
 'shoulder':/behind|upright row|burpee|handstand|pike push|dip/i,
 'knee':/jump|plyo|burpee|pistol|sprint|box jump/i,
 'lower-back':/good morning|hyperextension|back extension|sit-up|russian twist|conventional deadlift/i,
 'wrist':/handstand|burpee/i,'elbow':/skull|behind/i,'hip':/pistol/i,'neck':/behind|shrug/i,'balance':/pistol|single-leg|bulgarian/i};
function limitationOverlap(ex){return ex.contra.filter(c=>state.limitations.includes(c));}
function hardAvoided(ex){return state.limitations.some(l=>HARD_AVOID[l]&&HARD_AVOID[l].test(ex.name));}
function jointScore(ex){ // higher = friendlier for selected limitations
  let sc=-limitationOverlap(ex).length*55;
  if(state.limitations.length){
    if(ex.equipment.some(e=>/machine|pec-deck|lat-pulldown|seated-row|chest-supported|leg-press|leg-extension|leg-curl|cable|functional|smith|assisted/.test(e)))sc+=30;
    if(ex.equipment.includes('bands'))sc+=14;
    if(ex.difficulty==='beginner')sc+=12;
    if(ex.difficulty==='advanced')sc-=18;
  }
  return sc;
}
function pickExercise(slot,profile,usedIds,seed=0){
  const [muscle,patterns]=slot;
  const avoid=(profile.avoid||'').toLowerCase().split(',').map(s=>s.trim()).filter(Boolean);
  const preferred=(profile.preferred||'').toLowerCase().split(',').map(s=>s.trim()).filter(Boolean);
  const diffRank={beginner:1,intermediate:2,advanced:3};
  const maxDiff=diffRank[profile.experience]+ (profile.experience==='beginner'?0:1);
  let cands=allExercises().filter(ex=>
    ex.primary.includes(muscle) && equipOK(ex) &&
    !avoid.some(a=>ex.name.toLowerCase().includes(a)) &&
    !hardAvoided(ex) &&
    diffRank[ex.difficulty]<=maxDiff &&
    !['cardio','yoga','mobility'].includes(ex.category));
  if(!cands.length) cands=allExercises().filter(ex=>ex.primary.includes(muscle)&&equipOK(ex)&&!['cardio','yoga','mobility'].includes(ex.category)&&!hardAvoided(ex)&&!avoid.some(a=>ex.name.toLowerCase().includes(a)));
  if(!cands.length){
    const FALLBACK={'lats':'mid-back','mid-back':'lats','chest-upper':'chest-mid','chest-lower':'chest-mid','side-delts':'front-delts','rear-delts':'mid-back','hip-adductors':'glutes','hip-abductors':'glutes','forearms':'biceps','traps':'mid-back','quads':'glutes','hamstrings':'glutes','glutes':'hamstrings','calves':'quads','front-delts':'chest-mid','side-delts':'chest-mid','triceps':'chest-mid','biceps':'mid-back','upper-abs':'deep-core','lower-abs':'deep-core','obliques':'deep-core','deep-core':'glutes'};
    if(seed<40&&FALLBACK[muscle]&&FALLBACK[muscle]!==muscle)return pickExercise([FALLBACK[muscle],patterns],profile,usedIds,seed+3);
    return null;
  }
  const score=ex=>{
    let s=jointScore(ex);
    if(patterns.includes(ex.pattern))s+=50;
    if(state.targets.includes(muscle))s+=8;
    if(preferred.some(p=>ex.name.toLowerCase().includes(p)))s+=40;
    if(state.favorites.includes(ex.id))s+=15;
    if(usedIds.has(ex.id))s-=60;
    if(profile.environment==='gym'&&!ex.equipment.includes('bodyweight'))s+=12;
    if(['home','bodyweight'].includes(profile.environment)&&ex.equipment.includes('bodyweight')&&!state.equipment.length)s+=6;
    if(state.equipment.length&&!ex.equipment.includes('bodyweight'))s+=10;
    if(ex.difficulty===profile.experience)s+=15;
    s-=Math.max(0,diffRank[ex.difficulty]-diffRank[profile.experience])*30;
    if(/squat|push-up|row|press|deadlift|lunge|pulldown|bridge/i.test(ex.name)&&!/wall/i.test(ex.name))s+=8;
    // deterministic rotation so A/B days vary
    s+= (([...ex.id].reduce((a,c)=>a+c.charCodeAt(0),0)+seed*17)%13);
    return s;
  };
  return cands.sort((a,b)=>score(b)-score(a))[0];
}
function pickByCategory(cat,usedIds,seed=0){
  let cands=allExercises().filter(ex=>ex.category===cat&&equipOK(ex)&&!hardAvoided(ex)&&!usedIds.has(ex.id));
  if(!cands.length)cands=allExercises().filter(ex=>ex.category===cat&&!hardAvoided(ex)&&!usedIds.has(ex.id));
  if(!cands.length)return null;
  cands.sort((a,b)=>(jointScore(b)-jointScore(a))||a.name.localeCompare(b.name));
  return cands[seed%cands.length]||null;
}
function schemeFor(profile,ex){
  const base={...GOAL_SCHEMES[profile.goal]};
  if(profile.experience==='beginner')base.sets=Math.max(2,base.sets-1);
  if(profile.intensity==='light'){base.sets=Math.max(2,base.sets-1);base.rest+=30;}
  if(profile.intensity==='hard'&&profile.experience!=='beginner'){base.sets+=1;}
  if(ex.category==='cardio')return{sets:1,reps:cardioPrescription(profile).duration,rest:0};
  if(['yoga','mobility'].includes(ex.category))return{sets:1,reps:profile.experience==='beginner'?'30–45s / side':'45–60s / side',rest:15};
  if(ex.category==='core')return{sets:3,reps:'10–15 or 30–45s',rest:45};
  return base;
}
function cardioPrescription(profile){
  const map={walking:['20–40 min','LISS, RPE 3–4, ~55–65% max HR'],incline:['20–30 min','3–3.5 mph, 8–12% incline, RPE 5–6'],running:['20–35 min','Conversational pace, RPE 6, ~70–80% max HR'],cycling:['25–45 min','Steady cadence, RPE 5–6'],elliptical:['20–35 min','RPE 5–6, low impact'],stairs:['15–25 min','RPE 6–7, tall posture, light rail touch'],rowing:['15–25 min','RPE 6, legs-hips-arms sequence'],hiit:['8–12 × 30s hard / 60–90s easy','RPE 8–9 on efforts — max 2×/week'],miss:['25–40 min','RPE 6–7, ~70–80% max HR'],none:['—','No added cardio selected']};
  const [duration,intensity]=map[profile.cardio]||map.walking;
  return{duration,intensity,frequency:profile.goal==='fatLoss'||profile.goal==='endurance'?'3–5×/week':'2–3×/week',progression:'Add 5 min/week or +0.5 mph/incline when RPE drops; keep hard cardio away from heavy leg days.'};
}
function exercisesPerSession(profile){return {25:4,38:5,52:6,68:7,82:8}[profile.duration]||6;}

// ---------- Plan generator ----------
function generatePlan(profile){
  let template;
  if(profile.split!=='auto'&&SPLIT_OVERRIDES[profile.split]){
    template=SPLIT_OVERRIDES[profile.split](profile.days).slice(0,profile.days);
    while(template.length<profile.days)template.push(['Full Body','fullA']);
  } else template=SPLITS[profile.days];
  if(profile.environment==='yoga')template=Array.from({length:profile.days},(_,i)=>['Yoga & Mobility '+(i+1),'yoga']);
  if(profile.environment==='cardio')template=Array.from({length:profile.days},(_,i)=>i%2?['Cardio + Core','cardioCore']:['Cardio Conditioning','cardio']);
  if(profile.environment==='combination'&&profile.days>=4){
    template=template.map((d,i)=>i===profile.days-1?['Yoga & Mobility','yoga']:i===profile.days-2?['Cardio + Core','cardioCore']:d);
  }
  if(profile.core==='dedicated'&&profile.days>=3&&!['yoga','cardio'].includes(profile.environment)){
    template[template.length-1]=['Dedicated Core + Cardio','cardioCore'];
  }
  const layout=DAY_LAYOUT[profile.days];
  const usedWeek=new Set();
  const days=template.map(([name,kind],di)=>{
    const usedDay=new Set(); const items=[];
    const addEx=(ex)=>{if(!ex||usedDay.has(ex.id))return;usedDay.add(ex.id);usedWeek.add(ex.id);
      const sc=schemeFor(profile,ex);
      items.push({uid:uid(),exId:ex.id,sets:sc.sets,reps:sc.reps,rest:sc.rest,intensity:profile.intensity,caution:limitationOverlap(ex)});};
    if(kind==='yoga'){
      for(let i=0;i<exercisesPerSession(profile)+1;i++)addEx(pickByCategory(i%3===2?'mobility':'yoga',usedDay,di*3+i));
    } else if(kind==='cardio'||kind==='cardioCore'){
      const cardioEx=pickCardio(profile,usedDay,di); addEx(cardioEx);
      if(kind==='cardioCore')S.core.slice(0,4).forEach((slot,i)=>addEx(pickExercise(slot,profile,usedDay,di+i)));
      else {addEx(pickExercise(['deep-core',['core-stability']],profile,usedDay,di));addEx(pickExercise(['glutes',['hinge']],profile,usedDay,di+2));}
    } else {
      const slots=[...S[kind]];
      if(profile.environment==='functional')slots.splice(4,0,['forearms',['carry']],['deep-core',['core-stability']]);
      const count=exercisesPerSession(profile);
      // rotate slot order slightly on repeat days for variation, keep compounds first
      slots.slice(0,count).forEach((slot,i)=>addEx(pickExercise(slot,profile,usedDay,di*5+i)));
      if(['integrated','both'].includes(profile.core)&&di%2===0&&items.length<count+1){
        addEx(pickExercise(S.core[di%S.core.length],profile,usedDay,di+9));
      }
      if(profile.cardio!=='none'&&['fatLoss','endurance'].includes(profile.goal)&&di%2===1){
        const c=pickCardio(profile,usedDay,di); if(c)addEx(c);
      }
    }
    // Guarantee: a training day is never near-empty. Fill from the day's own slots, then core/glutes.
    const minCount=Math.min(exercisesPerSession(profile),5);
    if(items.length<minCount&&!['yoga'].includes(kind)){
      const fillSlots=[...(S[kind]||[]),...S.core,['glutes',['hinge']],['calves',['calf']]];
      for(let fi=0;items.length<minCount&&fi<fillSlots.length*2;fi++){
        addEx(pickExercise(fillSlots[fi%fillSlots.length],profile,usedDay,di*7+fi+20));
      }
    }
    return{id:uid(),name,kind,weekday:layout[di],exercises:items,note:dayNote(profile,kind)};
  });
  return{id:uid(),name:`${goalLabel(profile.goal)} · ${profile.days} days · ${envLabel(profile.environment)}`,created:new Date().toISOString(),profileSnapshot:{...profile},days};
}
function pickCardio(profile,used,seed){
  const want={walking:['walk'],incline:['incline'],running:['run'],cycling:['outdoor cycling','cycling intervals','stationary bike'],['mountain-biking']:['mountain biking'],trekking:['trekking'],elliptical:['elliptical'],stairs:['stair'],rowing:['row'],hiit:['hiit','burpee'],miss:['bike','outdoor cycling'],outdoor:['trekking','outdoor cycling','easy walking','swimming','tennis','pickleball'],swimming:['swimming','kayaking','paddleboarding','surfing'],racket:['tennis','pickleball','badminton','table tennis'],team:['soccer','basketball','volleyball','cricket'],climbing:['rock climbing','bouldering'],winter:['skiing','snowboarding','ice skating']}[profile.cardio]||['walk'];
  let cands=allExercises().filter(e=>['cardio','outdoor'].includes(e.category)&&equipOK(e)&&!hardAvoided(e));
  const outdoorPref=['outdoor','swimming','racket','team','climbing','winter','mountain-biking','trekking'].includes(profile.cardio);
  if(!outdoorPref)cands=cands.filter(e=>e.category==='cardio'||want.some(w=>e.name.toLowerCase().includes(w)));
  const score=e=>want.reduce((acc,w,i)=>acc+(e.name.toLowerCase().startsWith(w)?(want.length-i)*2:(e.name.toLowerCase().includes(w)?(want.length-i):0)),0);
  cands.sort((a,b)=>((score(b)*10+jointScore(b))-(score(a)*10+jointScore(a)))||((used.has(a.id)?1:0)-(used.has(b.id)?1:0)));
  return cands[0]||pickByCategory('cardio',used,seed);
}
function dayNote(profile,kind){
  if(kind==='yoga')return 'Breathing-led. Pain-free range only; use modifications freely.';
  if(kind.startsWith('cardio')){const c=cardioPrescription(profile);return `Cardio: ${c.duration}, ${c.intensity}. ${c.frequency}. ${c.progression}`;}
  return GOAL_SCHEMES[profile.goal].label+'. Warm up 5 min; leave 1–3 reps in reserve unless testing.';
}
const goalLabel=g=>({fatLoss:'Fat Loss',muscleGain:'Muscle Gain',strength:'Strength',recomp:'Recomposition',general:'General Fitness',endurance:'Endurance',flexibility:'Flexibility',health:'Overall Health'}[g]||g);
const envLabel=e=>({home:'Home',gym:'Gym',cardio:'Cardio',outdoor:'Outdoor & Sports',yoga:'Yoga',bodyweight:'Bodyweight',functional:'Functional',combination:'Combination'}[e]||e);

// ---------- Coverage / validation engine ----------
function coverage(plan=state.plan){
  const map={}; Object.keys(MUSCLES).forEach(m=>map[m]={muscle:m,direct:0,indirect:0,freq:new Set(),exercises:[]});
  if(!plan){Object.values(map).forEach(v=>{v.total=0;v.frequency=0;});return map;}
  plan.days.forEach(day=>day.exercises.forEach(item=>{
    const ex=exById(item.exId); if(!ex)return;
    ex.primary.forEach(m=>{if(map[m]){map[m].direct+=item.sets;map[m].freq.add(day.id);map[m].exercises.push({day:day.name,ex,sets:item.sets,kind:'direct'});}});
    ex.secondary.forEach(m=>{if(map[m]){map[m].indirect+=item.sets*0.5;map[m].exercises.push({day:day.name,ex,sets:item.sets,kind:'indirect'});}});
  }));
  Object.values(map).forEach(v=>{v.total=v.direct+v.indirect;v.frequency=v.freq.size;});
  return map;
}
function validatePlan(plan=state.plan){
  const warnings=[]; if(!plan)return warnings;
  const cov=coverage(plan);
  const pushSets=['chest-mid','front-delts','triceps'].reduce((a,m)=>a+cov[m].direct,0);
  const pullSets=['lats','mid-back','biceps'].reduce((a,m)=>a+cov[m].direct,0);
  if(pushSets&&pullSets&&(pushSets/pullSets>1.5||pullSets/pushSets>1.5))warnings.push(`Push/pull imbalance: ${pushSets} push vs ${pullSets} pull direct sets. Aim closer to 1:1.`);
  Object.values(cov).forEach(v=>{
    if(v.total>24)warnings.push(`${MUSCLES[v.muscle]} volume is very high (${v.total} sets/week) — recovery may suffer.`);
  });
  const seen={}; plan.days.forEach(d=>d.exercises.forEach(i=>{seen[i.exId]=(seen[i.exId]||0)+1;}));
  Object.entries(seen).filter(([,n])=>n>3).forEach(([id,n])=>warnings.push(`${exById(id)?.name} appears ${n}× this week — consider variety.`));
  plan.days.forEach(d=>{if(d.exercises.length<3)warnings.push(`${d.name} has only ${d.exercises.length} exercise(s) — regenerate or add exercises.`);});
  const cautioned=plan.days.flatMap(d=>d.exercises).filter(i=>i.caution&&i.caution.length);
  if(cautioned.length)warnings.push(`${cautioned.length} exercise(s) are flagged ⚠ modify for your limitations: use pain-free range, lighter load, slow tempo — stop anything causing sharp pain.`);
  const incompat=plan.days.flatMap(d=>d.exercises).filter(i=>{const e=exById(i.exId);return e&&!equipOK(e);});
  if(incompat.length)warnings.push(`${incompat.length} exercise(s) need equipment you haven't selected. Use “Check equipment compatibility”.`);
  return warnings;
}
function alternativesFor(item){
  const cur=exById(item.exId); if(!cur)return[];
  return allExercises().filter(ex=>ex.id!==cur.id&&ex.category===cur.category&&
    (ex.primary.some(m=>cur.primary.includes(m)))&&equipOK(ex)&&!hardAvoided(ex))
   .sort((a,b)=>{
     const score=e=>jointScore(e)+(e.pattern===cur.pattern?50:0)+(e.primary.filter(m=>cur.primary.includes(m)).length*20)+(e.difficulty===cur.difficulty?10:0)+(state.favorites.includes(e.id)?8:0);
     return score(b)-score(a);}).slice(0,10);
}

// ---------- Visual trainer (pattern-accurate schematic: BEGIN -> END) ----------
const POSES={
 push:{b:'M30 78 L58 78 L74 58 L96 58',e:'M30 78 L58 78 L84 78 L106 78',label:'Press away, elbows ~45–75°'},
 pull:{b:'M30 78 L58 78 L88 78 L108 62',e:'M30 78 L58 78 L76 60 L58 48',label:'Pull elbows back/down, squeeze shoulder blades'},
 squat:{b:'M58 30 L58 58 L58 86 L58 108',e:'M48 44 L66 62 L52 84 L58 108',label:'Hips down/back, knees track over toes'},
 hinge:{b:'M58 28 L58 58 L58 86 L58 108',e:'M40 46 L64 62 L60 86 L58 108',label:'Hinge at hips, flat back, soft knees'},
 vertical:{b:'M58 52 L58 78 L58 108 M58 58 L40 44 M58 58 L76 44',e:'M58 52 L58 78 L58 108 M58 58 L44 26 M58 58 L72 26',label:'Press/pull overhead, ribs down'},
 arm:{b:'M58 34 L58 66 L58 108 M58 48 L76 72',e:'M58 34 L58 66 L58 108 M58 48 L72 40',label:'Elbow pinned, full controlled range'},
 core:{b:'M18 92 L62 92 L104 92',e:'M18 92 L58 72 L96 92',label:'Brace trunk, breathe behind the brace'},
 cardio:{b:'M44 40 L58 66 L42 92 M58 66 L78 86',e:'M44 40 L58 66 L76 88 M58 66 L40 90',label:'Tall posture, rhythmic breathing'},
 yoga:{b:'M58 30 L58 66 L38 108 M58 66 L80 108 M58 44 L34 58',e:'M58 30 L58 66 L30 104 M58 66 L88 104 M58 44 L88 34',label:'Align, breathe slowly, pain-free range'},
 carry:{b:'M58 30 L58 66 L44 108 M58 66 L74 108 M58 46 L40 74 M58 46 L78 74',e:'M58 30 L58 66 L74 104 M58 66 L46 108 M58 46 L40 74 M58 46 L78 74',label:'Walk tall, grip hard, no leaning'},
};
function poseFamily(ex){
  if(ex.category==='cardio')return'cardio'; if(['yoga','mobility'].includes(ex.category))return'yoga';
  if(ex.category==='core')return'core';
  if(ex.pattern.includes('push')&&ex.pattern!=='vertical-push')return'push';
  if(ex.pattern==='vertical-push'||ex.pattern==='vertical-pull')return'vertical';
  if(ex.pattern.includes('pull')||ex.pattern==='rear-delt')return'pull';
  if(['squat','lunge','knee-extension'].includes(ex.pattern))return'squat';
  if(['hinge','knee-flexion'].includes(ex.pattern))return'hinge';
  if(ex.pattern==='carry')return'carry';
  return'arm';
}
const IMG_BASE='https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';
const ACTIVITY_ICONS={'tennis':'🎾','pickleball':'🏓','badminton':'🏸','table-tennis':'🏓','basketball':'🏀','soccer':'⚽','volleyball':'🏐','beach-volleyball':'🏖️','cricket':'🏏','golf':'⛳','disc-golf':'🥏','skiing':'⛷️','snowboarding':'🏂','surfing':'🏄','martial-arts':'🥋','boxing':'🥊','dance-fitness':'💃','kayaking':'🛶','stand-up-paddleboarding':'🏄','bouldering':'🧗','swimming':'🏊','trekking-hiking':'🥾','rucking':'🎒','easy-walking':'🚶','brisk-walking':'🚶','burpees':'🔥','jumping-jacks':'⭐'};
function exIcon(ex){return ACTIVITY_ICONS[ex.id]||({outdoor:'🌳',yoga:'🧘',mobility:'🤸',cardio:'❤️',core:'🎯',strength:'🏋️'}[ex.category]||'🏋️');}
function exThumb(ex,size=54){
  const imgs=(window.EXERCISE_IMAGES||{})[ex.id];
  if(imgs&&imgs.length)return `<img src="${IMG_BASE}${imgs[0]}" alt="${esc(ex.name)}" loading="lazy" style="width:${size}px;height:${size}px;object-fit:cover;border-radius:10px;flex:none" onerror="this.outerHTML='<span style=&quot;font-size:${Math.round(size*0.62)}px&quot;>${exIcon(ex)}</span>'">`;
  return `<span style="font-size:${Math.round(size*0.62)}px;line-height:1" aria-hidden="true">${exIcon(ex)}</span>`;
}
function visualHTML(ex){
  const imgs=(window.EXERCISE_IMAGES||{})[ex.id];
  const video=`<p style="text-align:center"><a class="btn small primary" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent('how to do '+ex.name+' proper form')}">▶ Watch form videos</a></p>`;
  if(imgs&&imgs.length){
    const fig=(src,title)=>`<figure style="margin:0;flex:1"><img src="${IMG_BASE}${src}" alt="${esc(ex.name)} — ${title.toLowerCase()}" loading="lazy" style="width:100%;height:220px;object-fit:cover;border-radius:12px" onerror="this.parentElement.style.display='none'"><figcaption style="text-align:center;font-weight:700;margin-top:6px">${title}</figcaption></figure>`;
    return `<div style="display:flex;gap:10px;align-items:flex-start">${fig(imgs[0],'BEGIN POSITION')}<div class="arrow" style="padding-top:95px">→</div>${fig(imgs[1]||imgs[0],'END POSITION')}</div>
    <p class="muted" style="text-align:center"><b>Movement:</b> ${esc(ex.movement)}</p>${video}`;
  }
  return `<div style="text-align:center;padding:18px 0 6px"><div style="font-size:84px;line-height:1">${exIcon(ex)}</div>
  <p class="muted"><b>Movement:</b> ${esc(ex.movement)}</p></div>${video}`;
}
function exerciseDetailHTML(ex){
  return `<h2>${esc(ex.name)} ${state.favorites.includes(ex.id)?'★':''}</h2>
  <p>${ex.primary.map(m=>`<span class="tag">${MUSCLES[m]||m}</span>`).join('')}<span class="tag equip">${esc(equipLabel(ex))}</span><span class="tag">${esc(ex.difficulty)}</span></p>
  ${visualHTML(ex)}
  <p><b>Start:</b> ${esc(ex.begin)}</p><p><b>Finish:</b> ${esc(ex.end)}</p>
  <p><b>Breathing:</b> ${esc(ex.breathing)}</p>
  <p><b>Coaching cues:</b> ${ex.cues.map(esc).join(' · ')}</p>
  <p><b>Common mistakes:</b> ${ex.mistakes.map(esc).join('; ')}</p>
  <p><b>Safety:</b> ${esc(ex.safety)}${ex.contra.length?` Take care with: ${ex.contra.join(', ')} limitations.`:''}</p>
  <p class="muted">Secondary: ${ex.secondary.map(m=>MUSCLES[m]||m).join(', ')||'—'} · Pattern: ${esc(ex.pattern)}</p>
  <div class="actions"><button class="btn" onclick="toggleFav('${ex.id}');openExercise('${ex.id}')">${state.favorites.includes(ex.id)?'★ Favourited':'☆ Add to favourites'}</button></div>`;
}
function openModal(html){$('modalContent').innerHTML=html;$('modal').classList.remove('hidden');}
function closeModal(){$('modal').classList.add('hidden');}
window.openExercise=id=>{const ex=exById(id);if(ex)openModal(exerciseDetailHTML(ex));};
window.toggleFav=id=>{state.favorites=state.favorites.includes(id)?state.favorites.filter(f=>f!==id):[...state.favorites,id];save();renderLibrary();renderPlan();};

// ---------- Setup form ----------
function readProfile(){
  return{name:$('pName').value.trim(),age:+$('pAge').value,sex:$('pSex').value,height:+$('pHeight').value,
   weight:+$('pWeight').value,goalWeight:+$('pGoalWeight').value,goal:$('pGoal').value,experience:$('pExperience').value,
   environment:$('pEnvironment').value,days:+$('pDays').value,duration:+$('pDuration').value,split:$('pSplit').value,
   core:$('pCore').value,cardio:$('pCardio').value,intensity:$('pIntensity').value,
   avoid:$('pAvoid').value,preferred:$('pPreferred').value,medical:$('pMedical').checked};
}
function fillProfile(p){
  if(!p)return;
  $('pName').value=p.name||'';$('pAge').value=p.age;$('pSex').value=p.sex;$('pHeight').value=p.height;
  $('pWeight').value=p.weight;$('pGoalWeight').value=p.goalWeight;$('pGoal').value=p.goal;$('pExperience').value=p.experience;
  $('pEnvironment').value=p.environment;$('pDays').value=p.days;$('pDuration').value=p.duration;$('pSplit').value=p.split;
  $('pCore').value=p.core;$('pCardio').value=p.cardio;$('pIntensity').value=p.intensity;
  $('pAvoid').value=p.avoid||'';$('pPreferred').value=p.preferred||'';$('pMedical').checked=!!p.medical;
}
function setupWarnings(p){
  const w=[];
  if(p.age<18)w.push('Under 18: train with qualified supervision and medical/guardian guidance; avoid maximal loads.');
  if(p.medical)w.push('You flagged pregnancy / under-18 / a medical condition: get clinician clearance, keep intensity moderate, and stop with pain, dizziness, or unusual breathlessness.');
  if(p.days>=6&&p.experience==='beginner')w.push('6–7 days is a lot for a beginner. The plan includes lighter/recovery work, but 3–4 quality days usually beat 6 tired ones — consider reducing frequency.');
  if(p.goal==='fatLoss')w.push('Belly fat and love handles cannot be spot-reduced. This plan + your macro deficit + daily steps drives overall fat loss.');
  if(!state.equipment.length)w.push('No equipment selected: generating a bodyweight plan. Select equipment above any time to unlock machine/dumbbell options.');
  if(state.limitations.length)w.push(`Working around: ${state.limitations.join(', ')}. Truly aggravating movements are excluded and the rest are ranked joint-friendliest first (machines/cables preferred), flagged ⚠ modify where needed — still stop anything that causes sharp pain.`);
  $('setupWarnings').innerHTML=w.map(x=>`<div class="alert warn">⚠️ ${esc(x)}</div>`).join('');
}
function chipGroup(el,items,selected,onToggle){
  el.innerHTML=items.map(([id,label])=>`<button type="button" class="chip ${selected.includes(id)?'on':''}" data-id="${id}">${esc(label)}</button>`).join('');
  el.querySelectorAll('.chip').forEach(c=>c.onclick=()=>onToggle(c.dataset.id));
}
function renderChips(){
  const cat=window.EQUIPMENT_CATALOG||[];
  const gym=cat.filter(e=>['gym','both'].includes(e.group)&&e.id!=='bodyweight').map(e=>[e.id,e.label]);
  const home=cat.filter(e=>['home','both'].includes(e.group)).map(e=>[e.id,e.label]);
  const toggleEquip=id=>{state.equipment=state.equipment.includes(id)?state.equipment.filter(e=>e!==id):[...state.equipment,id];save();renderChips();renderLibrary();};
  chipGroup($('gymEquip'),gym,state.equipment,toggleEquip);
  chipGroup($('homeEquip'),home,state.equipment,toggleEquip);
  chipGroup($('limitationChips'),LIMITATIONS,state.limitations,id=>{
    state.limitations=state.limitations.includes(id)?state.limitations.filter(e=>e!==id):[...state.limitations,id];save();renderChips();});
  chipGroup($('targetChips'),Object.entries(MUSCLES),state.targets,id=>{
    state.targets=state.targets.includes(id)?state.targets.filter(e=>e!==id):[...state.targets,id];save();renderChips();});
  $('equipSummary').textContent=state.equipment.length?`Selected (${state.equipment.length}): ${state.equipment.map(id=>cat.find(c=>c.id===id)?.label||id).join(', ')}`:'Nothing selected — bodyweight plan. That is completely fine.';
}

// ---------- Plan rendering ----------
function estMinutes(day){return Math.round(day.exercises.reduce((a,i)=>a+i.sets*(1.1+i.rest/60)+1.5,8));} // warm-up + set time + rest + transitions
function completedDayIdsThisWeek(){
  const now=new Date();const monday=new Date(now);monday.setDate(now.getDate()-((now.getDay()+6)%7));monday.setHours(0,0,0,0);
  return new Set(state.history.filter(h=>new Date(h.date)>=monday).map(h=>h.dayName));
}
function renderPlan(){
  const plan=state.plan;
  $('planPill').textContent=plan?plan.name:'No plan yet — generate above';
  const done=completedDayIdsThisWeek();
  $('weekCalendar').innerHTML=WEEKDAYS.map((d,i)=>{
    const day=plan?.days.find(x=>x.weekday===i);
    return `<div class="daycell ${day?'train':''} ${day&&done.has(day.name)?'done':''}"><b>${d}</b>${day?esc(day.name)+`<br>${day.exercises.length} exercises<br>~${estMinutes(day)} min`:'Rest / walk'}</div>`;
  }).join('');
  if(!plan){$('planSummary').innerHTML='';$('dayCards').innerHTML='<div class="card"><p class="muted">Your personalised week will appear here. Fill the assessment (30 seconds), optionally pick equipment, and hit Generate.</p></div>';$('planWarnings').innerHTML='';return;}
  const totalSets=plan.days.reduce((a,d)=>a+d.exercises.reduce((x,i)=>x+i.sets,0),0);
  const cardioDays=plan.days.filter(d=>d.exercises.some(i=>exById(i.exId)?.category==='cardio')).length;
  const coreSets=Object.values(coverage()).filter(v=>['upper-abs','lower-abs','obliques','deep-core'].includes(v.muscle)).reduce((a,v)=>a+v.direct,0);
  $('planSummary').innerHTML=[
    ['Training days',plan.days.length+'/week'],['Weekly sets',totalSets],['Avg session','~'+Math.round(plan.days.reduce((a,d)=>a+estMinutes(d),0)/plan.days.length)+' min'],
    ['Cardio sessions',cardioDays],['Core direct sets',coreSets],['Completion this week',Math.round(done.size/Math.max(plan.days.length,1)*100)+'%']
  ].map(([k,v])=>`<div class="stat"><span>${k}</span><strong>${v}</strong></div>`).join('');
  $('planWarnings').innerHTML=validatePlan().map(w=>`<div class="alert warn">⚠️ ${esc(w)}</div>`).join('');
  $('dayCards').innerHTML=plan.days.map((day,di)=>`
   <div class="day-card" style="margin-bottom:16px">
    <div class="day-head"><div><h3>${WEEKDAYS[day.weekday]} · ${esc(day.name)}</h3><div class="muted">${esc(day.note)} · ~${estMinutes(day)} min</div></div>
    <div class="actions" style="margin:0"><button class="btn small" onclick="startWorkout(${di})">▶ Start workout</button>
    <button class="btn small" onclick="missedWorkout(${di})">Missed it?</button></div></div>
    ${day.exercises.map((item,ei)=>{const ex=exById(item.exId);if(!ex)return'';return `
    <div class="ex-row" draggable="true" data-day="${di}" data-idx="${ei}">
      <div class="drag" title="Drag to reorder">⠿</div>${exThumb(ex,54)}
      <div><span class="ex-name" onclick="openExercise('${ex.id}')">${esc(ex.name)}</span>
        <div class="ex-meta">${ex.primary.map(m=>`<span class="tag">${MUSCLES[m]||m}</span>`).join('')}<span class="tag equip">${esc(equipLabel(ex))}</span> ${esc(ex.difficulty)}${(item.caution&&item.caution.length)?` <span class="tag" title="Use a pain-free range, lighter load, controlled tempo">⚠ modify for ${item.caution.join(', ')}</span>`:''}</div></div>
      <div class="ex-controls">
        <span class="setedit"><input type="number" min="1" max="8" value="${item.sets}" onchange="editItem(${di},${ei},'sets',this.value)"> sets ×
        <input style="width:74px" value="${esc(item.reps)}" onchange="editItem(${di},${ei},'reps',this.value)">
        rest <input type="number" min="0" max="300" step="15" value="${item.rest}" onchange="editItem(${di},${ei},'rest',this.value)">s</span>
        <button class="mini" onclick="openReplace(${di},${ei})">⇄ Replace</button>
        <button class="mini" onclick="moveItem(${di},${ei},-1)">↑</button><button class="mini" onclick="moveItem(${di},${ei},1)">↓</button>
        <button class="mini ${state.favorites.includes(ex.id)?'fav':''}" onclick="toggleFav('${ex.id}')">${state.favorites.includes(ex.id)?'★':'☆'}</button>
        <button class="mini" onclick="removeItem(${di},${ei})">✕</button>
      </div></div>`;}).join('')}
    <div style="padding:12px 16px"><button class="btn small" onclick="openAdd(${di})">+ Add exercise</button></div>
   </div>`).join('');
  // drag reorder
  document.querySelectorAll('.ex-row').forEach(row=>{
    row.ondragstart=e=>{row.classList.add('dragging');e.dataTransfer.setData('text/plain',JSON.stringify({d:+row.dataset.day,i:+row.dataset.idx}));};
    row.ondragend=()=>row.classList.remove('dragging');
    row.ondragover=e=>e.preventDefault();
    row.ondrop=e=>{e.preventDefault();const src=JSON.parse(e.dataTransfer.getData('text/plain'));const d=+row.dataset.day,i=+row.dataset.idx;
      if(src.d!==d)return;const arr=state.plan.days[d].exercises;const [moved]=arr.splice(src.i,1);arr.splice(i,0,moved);save();renderPlan();renderCoverage();};
  });
  renderPrograms();
}
window.editItem=(d,i,field,val)=>{const item=state.plan.days[d].exercises[i];
  item[field]=field==='reps'?val:clamp(+val||item[field],field==='sets'?1:0,field==='sets'?8:300);save();renderPlan();renderCoverage();};
window.moveItem=(d,i,dir)=>{const arr=state.plan.days[d].exercises;const j=i+dir;if(j<0||j>=arr.length)return;[arr[i],arr[j]]=[arr[j],arr[i]];save();renderPlan();};
window.removeItem=(d,i)=>{
  const item=state.plan.days[d].exercises[i];const ex=exById(item.exId);
  state.plan.days[d].exercises.splice(i,1);save();
  const cov=coverage();const weak=ex.primary.filter(m=>cov[m].total<4);
  toast(weak.length?`Removed ${ex.name}. Heads-up: ${weak.map(m=>MUSCLES[m]).join(', ')} now has low weekly volume (${weak.map(m=>cov[m].total).join(', ')} sets).`:`Removed ${ex.name}. ${ex.primary.map(m=>MUSCLES[m]).join(', ')} still covered (${ex.primary.map(m=>cov[m].total).join(', ')} sets/week).`);
  renderPlan();renderCoverage();};
window.openReplace=(d,i)=>{
  const item=state.plan.days[d].exercises[i];const cur=exById(item.exId);const alts=alternativesFor(item);
  openModal(`<h2>Replace ${esc(cur.name)}</h2><p class="muted">Same muscle &amp; similar movement, filtered to your equipment${state.limitations.length?' and limitations':''}. Only this exercise changes — the rest of your plan is untouched.</p>
  ${alts.length?alts.map(a=>`<div class="alt-row"><div><b>${esc(a.name)}</b><div class="ex-meta">${a.primary.map(m=>MUSCLES[m]||m).join(', ')} · ${esc(equipLabel(a))} · ${a.difficulty}${a.pattern===cur.pattern?' · same movement pattern':''}</div></div>
    <div><button class="mini" onclick="openExercise('${a.id}')">View</button> <button class="btn small primary" onclick="doReplace(${d},${i},'${a.id}')">Use this</button></div></div>`).join('')
   :'<p>No compatible alternatives with your current equipment. Add equipment in Setup, or add a custom exercise in Library.</p>'}`);
};
window.doReplace=(d,i,newId)=>{
  const item=state.plan.days[d].exercises[i];const old=exById(item.exId);item.exId=newId;save();closeModal();
  const warns=validatePlan();
  toast(`Replaced ${old.name} → ${exById(newId).name}. Coverage recalculated.${warns.length?' Check plan warnings for volume balance.':''}`);
  renderPlan();renderCoverage();};
window.openAdd=d=>{
  openModal(`<h2>Add exercise to ${esc(state.plan.days[d].name)}</h2>
  <label class="field"><span>Search library</span><input id="addSearch" type="search" placeholder="e.g. curl, plank, row"></label><div id="addList"></div>`);
  const draw=()=>{const q=$('addSearch').value.toLowerCase();
    const list=allExercises().filter(e=>equipOK(e)&&e.name.toLowerCase().includes(q)).slice(0,14);
    $('addList').innerHTML=list.map(e=>`<div class="alt-row"><div><b>${esc(e.name)}</b><div class="ex-meta">${e.primary.map(m=>MUSCLES[m]||m).join(', ')} · ${esc(equipLabel(e))}</div></div>
    <button class="btn small primary" onclick="doAdd(${d},'${e.id}')">Add</button></div>`).join('')||'<p class="muted">No matches with your equipment.</p>';};
  $('addSearch').oninput=draw;draw();};
window.doAdd=(d,id)=>{const ex=exById(id);const sc=schemeFor(state.profile||readProfile(),ex);
  state.plan.days[d].exercises.push({uid:uid(),exId:id,sets:sc.sets,reps:sc.reps,rest:sc.rest,intensity:'moderate'});
  save();closeModal();toast(`Added ${ex.name}. Weekly volume recalculated.`);renderPlan();renderCoverage();};
function renderPrograms(){
  $('programList').innerHTML=state.programs.length?'<h3>Saved programs</h3>'+state.programs.map((p,i)=>
   `<div class="history-item"><span><b>${esc(p.name)}</b><br>${new Date(p.created).toLocaleDateString()} · ${p.days.length} days</span>
    <span><button class="mini" onclick="loadProgram(${i})">Load</button> <button class="mini" onclick="deleteProgram(${i})">Delete</button></span></div>`).join(''):'';
}
window.loadProgram=i=>{state.plan=JSON.parse(JSON.stringify(state.programs[i]));save();renderAll();toast('Program loaded.');};
window.deleteProgram=i=>{state.programs.splice(i,1);save();renderPrograms();};

// ---------- Library ----------
function renderLibrary(){
  const q=($('libSearch').value||'').toLowerCase(),muscle=$('libMuscle').value,cat=$('libCategory').value;
  let list=allExercises().filter(e=>
    (!q||e.name.toLowerCase().includes(q)||e.primary.some(m=>(MUSCLES[m]||m).toLowerCase().includes(q)))&&
    (!muscle||e.primary.includes(muscle))&&(!cat||e.category===cat)&&
    (!$('libMineOnly').checked||equipOK(e))&&(!$('libFavOnly').checked||state.favorites.includes(e.id)));
  $('libCount').textContent=list.length+' exercises';
  $('libGrid').innerHTML=list.map(e=>`<div class="lib-card" onclick="openExercise('${e.id}')">${exThumb(e,64)}<br><b>${esc(e.name)} ${state.favorites.includes(e.id)?'★':''}</b>
   ${e.primary.map(m=>`<span class="tag">${MUSCLES[m]||m}</span>`).join('')}<span class="tag equip">${esc(equipLabel(e))}</span>
   <div class="ex-meta">${e.category} · ${e.difficulty} · ${esc(e.pattern)}</div></div>`).join('')||'<p class="muted">No exercises match. Try clearing filters or adding equipment.</p>';
}

// ---------- Coverage ----------
function bodyMapSVG(cov){
  // Anatomical front/back muscle figures (react-body-highlighter, MIT — see anatomy.js)
  const MAP={'chest':['chest-upper','chest-mid','chest-lower'],'abs':['upper-abs','lower-abs','deep-core'],
    'obliques':['obliques'],'biceps':['biceps'],'triceps':['triceps'],'forearm':['forearms'],
    'front-deltoids':['front-delts','side-delts'],'back-deltoids':['rear-delts'],'neck':['neck'],
    'trapezius':['traps'],'upper-back':['lats','mid-back'],'lower-back':['lower-back'],
    'gluteal':['glutes'],'hamstring':['hamstrings'],'quadriceps':['quads'],'calves':['calves'],
    'left-soleus':['calves'],'right-soleus':['calves'],'abductors':['hip-abductors'],'adductor':['hip-adductors']};
  const setsFor=slug=>{const ids=MAP[slug];if(!ids)return null;
    return Math.max(...ids.map(id=>cov[id]?.total||0));};
  const labelFor=slug=>{const ids=MAP[slug];if(!ids)return slug;
    return ids.map(id=>`${MUSCLES[id]||id}: ${cov[id]?.total||0} sets`).join(' · ');};
  const fill=slug=>{
    if(slug==='head'||slug==='knees')return '#e5e7eb';
    const t=setsFor(slug);if(t===null)return '#e5e7eb';
    if(t===0)return '#d1d5db';          // untrained — grey
    if(t<6)return '#fbbf24';            // low — amber
    if(t<=14)return '#14b8a6';          // trained — teal
    if(t<=22)return '#f97316';          // high — orange
    return '#ef4444';                   // very high — red
  };
  const figure=(view,label)=>{
    const parts=((window.ANATOMY||{})[view]||[]).map(part=>
      part.points.map(pts=>`<polygon points="${pts}" data-slug="${part.muscle}" fill="${fill(part.muscle)}" stroke="rgba(255,255,255,.8)" stroke-width="5" stroke-linejoin="round" style="cursor:pointer" onclick="muscleTap('${part.muscle}',this)"><title>${esc(labelFor(part.muscle))}</title></polygon>`).join('')
    ).join('');
    return `<figure style="margin:0;text-align:center"><svg width="168" height="336" viewBox="0 0 1000 2000" role="img" aria-label="Human muscle anatomy, ${label.toLowerCase()} view">${parts}</svg><figcaption style="font-weight:700;letter-spacing:.08em">${label}</figcaption></figure>`;
  };
  return `<div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap">${figure('front','FRONT')}${figure('back','BACK')}</div>
   <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;font-size:12px;margin-top:8px">
     ${[['#d1d5db','Untrained'],['#fbbf24','Low <6'],['#14b8a6','Trained 6–14'],['#f97316','High 15–22'],['#ef4444','Very high >22']].map(([c,l])=>`<span><span style="display:inline-block;width:14px;height:14px;border-radius:4px;background:${c};vertical-align:-2px"></span> ${l}</span>`).join('')}
   </div>
   <p class="muted" style="text-align:center">👆 Tap any muscle to see its weekly sets and exercises.</p>
   <div id="muscleInfo"></div>`;
}
const ANATOMY_MAP={'chest':['chest-upper','chest-mid','chest-lower'],'abs':['upper-abs','lower-abs','deep-core'],
 'obliques':['obliques'],'biceps':['biceps'],'triceps':['triceps'],'forearm':['forearms'],
 'front-deltoids':['front-delts','side-delts'],'back-deltoids':['rear-delts'],'neck':['neck'],
 'trapezius':['traps'],'upper-back':['lats','mid-back'],'lower-back':['lower-back'],
 'gluteal':['glutes'],'hamstring':['hamstrings'],'quadriceps':['quads'],'calves':['calves'],
 'left-soleus':['calves'],'right-soleus':['calves'],'abductors':['hip-abductors'],'adductor':['hip-adductors']};
window.muscleTap=(slug,el)=>{
  document.querySelectorAll('#bodyMap polygon').forEach(pg=>{
    const sel=pg.dataset.slug===slug;
    pg.setAttribute('stroke',sel?'#111827':'rgba(255,255,255,.8)');
    pg.setAttribute('stroke-width',sel?'22':'5');pg.style.filter=sel?'drop-shadow(0 0 6px rgba(17,24,39,.8))':'';});
  const ids=ANATOMY_MAP[slug];
  const box=$('muscleInfo');if(!box)return;
  if(!ids){box.innerHTML=`<div class="alert info">${slug==='head'?'Head':'Knees'} — not a trained muscle group.</div>`;return;}
  const cov=coverage();
  box.innerHTML=ids.map(id=>{const v=cov[id];
    return `<div style="border:1px solid var(--line);border-radius:12px;padding:10px 14px;margin:8px 0">
      <b>${MUSCLES[id]||id}</b> — ${v.total} sets/week (${v.direct} direct + ${v.indirect} indirect) · ${v.frequency} session(s)
      ${v.exercises.length?v.exercises.map(e=>`<div class="history-item"><span>${esc(e.ex.name)} · ${esc(e.day)}</span><span>${e.sets} sets · ${e.kind}</span></div>`).join(''):'<div class="muted">Not trained yet this week.</div>'}
    </div>`;}).join('');
};

function renderCoverage(){
  const cov=coverage();
  $('bodyMap').innerHTML=bodyMapSVG(cov);
  const rows=Object.values(cov).sort((a,b)=>b.total-a.total);
  $('coverageTable').innerHTML=rows.map(v=>`<div class="cov-row" onclick="coverageDetail('${v.muscle}')">
    <span><b>${MUSCLES[v.muscle]}</b></span>
    <span class="cov-bar"><span class="cov-fill ${v.total<4?'low':v.total>22?'high':''}" style="display:block;width:${clamp(v.total/24*100,0,100)}%"></span></span>
    <span>${v.total} sets · ${v.frequency}×/wk</span></div>`).join('');
  const under=rows.filter(v=>v.total>0&&v.total<4).map(v=>MUSCLES[v.muscle]);
  const none=rows.filter(v=>v.total===0).map(v=>MUSCLES[v.muscle]);
  const over=rows.filter(v=>v.total>22).map(v=>MUSCLES[v.muscle]);
  $('coverageWarnings').innerHTML=[
    under.length?`<div class="alert warn">⚠️ Low volume: ${under.join(', ')} (&lt;4 sets/week). Add a direct exercise or extra sets if these matter to you.</div>`:'',
    none.length?`<div class="alert info">ℹ️ Not directly trained: ${none.join(', ')}. Fine if intentional (e.g. specialised split); otherwise consider adding coverage.</div>`:'',
    over.length?`<div class="alert warn">⚠️ Very high volume: ${over.join(', ')} (&gt;22 sets/week). Watch recovery, joints and performance.</div>`:'',
    ...validatePlan().map(w=>`<div class="alert warn">⚠️ ${esc(w)}</div>`)
  ].join('');
}
window.coverageDetail=m=>{
  const cov=coverage();const v=cov[m];
  $('coverageDetail').innerHTML=`<h3>${MUSCLES[m]} — ${v.total} sets/week (${v.direct} direct + ${v.indirect} indirect), ${v.frequency} session(s)</h3>`+
   (v.exercises.length?v.exercises.map(e=>`<div class="history-item"><span><b>${esc(e.ex.name)}</b> · ${esc(e.day)}</span><span>${e.sets} sets · ${e.kind}</span></div>`).join(''):'<p class="muted">No exercises target this muscle yet. Add one from your plan or the library.</p>');
};

// ---------- Workout player + logging + progressive overload ----------
let session=null, restTimer=null;
window.startWorkout=di=>{
  const day=state.plan.days[di];
  session={dayIndex:di,dayName:day.name,started:Date.now(),idx:0,paused:false,logs:day.exercises.map(item=>({
    exId:item.exId,plannedSets:item.sets,plannedReps:item.reps,
    sets:Array.from({length:item.sets},()=>({weight:'',reps:'',rpe:'',done:false}))}))};
  renderPlayer();
};
function lastPerformance(exId){
  for(let i=state.history.length-1;i>=0;i--){
    const e=state.history[i].exercises?.find(x=>x.exId===exId);
    if(e)return{date:state.history[i].date,...e};
  }return null;
}
function progressionAdvice(exId,plannedReps){
  const last=lastPerformance(exId); if(!last)return 'First logged session — pick a weight that leaves 2–3 good reps in reserve.';
  const top=parseInt(String(plannedReps).split('–')[1])||parseInt(plannedReps)||12;
  const done=last.sets.filter(s=>s.done);
  const allTop=done.length&&done.every(s=>+s.reps>=top);
  const maxW=Math.max(0,...done.map(s=>+s.weight||0));
  if(allTop)return `Last time (${new Date(last.date).toLocaleDateString()}) you hit the top of the rep range on every set${maxW?` at ${maxW} kg`:''}. Double progression: add the smallest step (+1–2.5 kg upper body, +2.5–5 kg lower) and rebuild reps.`;
  return `Last time: ${done.map(s=>`${s.weight||'BW'}kg×${s.reps}`).join(', ')}. Aim to beat total reps by 1–2 before adding weight.`;
}
function renderPlayer(){
  const p=$('player'); if(!session){p.classList.add('hidden');return;}
  const item=session.logs[session.idx]; const ex=exById(item.exId);
  const elapsed=Math.floor((Date.now()-session.started)/60000);
  p.classList.remove('hidden');
  p.innerHTML=`<div class="player-inner">
   <div class="card"><div class="card-head"><h2>${esc(session.dayName)}</h2><span class="pill">Exercise ${session.idx+1}/${session.logs.length} · ${elapsed} min</span></div>
   <div class="cov-bar"><div class="cov-fill" style="width:${(session.idx)/session.logs.length*100}%"></div></div>
   <h2 style="margin-top:14px">${esc(ex.name)}</h2>
   <p>${ex.primary.map(m=>`<span class="tag">${MUSCLES[m]||m}</span>`).join('')}<span class="tag equip">${esc(equipLabel(ex))}</span></p>
   ${visualHTML(ex)}
   <p><b>Planned:</b> ${item.plannedSets} sets × ${esc(item.plannedReps)} · Rest ${state.plan.days[session.dayIndex].exercises[session.idx].rest}s</p>
   <p class="muted">${esc(progressionAdvice(ex.id,item.plannedReps))}</p>
   <p class="muted">Stop this movement if you feel sharp pain. Muscle burn and effort are expected; joint pain is a signal to modify or swap.</p>
   <div class="log-row"><b>Set</b><b>Weight (kg)</b><b>Reps / sec</b><b>RPE 1–10</b><b>Done</b></div>
   ${item.sets.map((s,i)=>`<div class="log-row"><span>${i+1}</span>
     <input type="number" step="0.5" value="${s.weight}" onchange="logSet(${i},'weight',this.value)" placeholder="kg">
     <input type="number" value="${s.reps}" onchange="logSet(${i},'reps',this.value)" placeholder="reps">
     <input type="number" min="1" max="10" value="${s.rpe}" onchange="logSet(${i},'rpe',this.value)" placeholder="RPE">
     <input type="checkbox" ${s.done?'checked':''} onchange="logSet(${i},'done',this.checked)" style="width:22px;height:22px"></div>`).join('')}
   <div id="restBox"></div>
   <div class="actions">
     <button class="btn" onclick="playerNav(-1)" ${session.idx===0?'disabled':''}>← Previous</button>
     <button class="btn" onclick="startRest(${state.plan.days[session.dayIndex].exercises[session.idx].rest||60})">⏱ Rest timer</button>
     ${session.idx<session.logs.length-1?`<button class="btn primary" onclick="playerNav(1)">Next exercise →</button>`
       :`<button class="btn primary" onclick="finishWorkout()">✓ Finish workout</button>`}
     <button class="btn" onclick="pauseWorkout()">${session.paused?'Resume':'Pause'}</button>
     <button class="btn danger" onclick="quitWorkout()">Quit</button>
   </div>
   <p class="muted">Next: ${session.logs[session.idx+1]?esc(exById(session.logs[session.idx+1].exId).name):'Finish & celebrate 🎉'}</p>
   </div></div>`;
}
window.logSet=(i,field,val)=>{session.logs[session.idx].sets[i][field]=val;};
window.playerNav=d=>{session.idx=clamp(session.idx+d,0,session.logs.length-1);renderPlayer();};
window.pauseWorkout=()=>{session.paused=!session.paused;toast(session.paused?'Paused. Take your time.':'Resumed. Let\'s go.');renderPlayer();};
window.quitWorkout=()=>{if(confirm('Quit without saving this workout?')){session=null;clearInterval(restTimer);renderPlayer();}};
window.startRest=secs=>{
  clearInterval(restTimer);let left=secs;
  const draw=()=>{const b=$('restBox');if(b)b.innerHTML=`<div class="timer">${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}</div><p class="muted" style="text-align:center">Rest — breathe, shake it out, set up for the next set.</p>`;};
  draw();restTimer=setInterval(()=>{left--;if(left<0){clearInterval(restTimer);toast('Rest over — next set!');const b=$('restBox');if(b)b.innerHTML='<p class="reconcile">Rest complete. Next set 💪</p>';}else draw();},1000);
};
window.finishWorkout=()=>{
  clearInterval(restTimer);
  const entry={id:uid(),date:new Date().toISOString(),dayName:session.dayName,
    durationMin:Math.max(1,Math.round((Date.now()-session.started)/60000)),
    exercises:session.logs.map(l=>({exId:l.exId,name:exById(l.exId).name,sets:l.sets}))};
  const prs=[];
  entry.exercises.forEach(e=>{
    const best=Math.max(0,...e.sets.filter(s=>s.done).map(s=>+s.weight||0));
    const prev=Math.max(0,...state.history.flatMap(h=>h.exercises.filter(x=>x.exId===e.exId).flatMap(x=>x.sets.filter(s=>s.done).map(s=>+s.weight||0))));
    if(best>prev&&best>0)prs.push(`${e.name}: ${best} kg`);
  });
  state.history.push(entry);save();session=null;renderPlayer();renderAll();
  toast(prs.length?`Workout saved 🎉 New PR — ${prs.join(', ')}`:'Workout saved 🎉 Consistency compounds.');
};

// ---------- Adaptive scheduling ----------
window.missedWorkout=di=>{
  const day=state.plan.days[di];
  const occupied=new Set(state.plan.days.map(d=>d.weekday));
  const restDays=[0,1,2,3,4,5,6].filter(d=>!occupied.has(d));
  // recovery-aware: prefer a rest day not adjacent to a day training same primary muscles
  const muscles=new Set(day.exercises.flatMap(i=>exById(i.exId)?.primary||[]));
  const safe=restDays.filter(rd=>!state.plan.days.some(d=>Math.abs(d.weekday-rd)===1&&d.exercises.some(i=>exById(i.exId)?.primary.some(m=>muscles.has(m)))));
  const target=safe[0]??restDays[0];
  openModal(`<h2>Missed ${esc(day.name)}?</h2>
   <p>Life happens — one missed session changes nothing long-term. Recovery beats cramming. Your options:</p>
   ${target!==undefined?`<div class="alt-row"><div><b>Recommended: move to ${WEEKDAYS[target]}</b><div class="ex-meta">${safe.length?'No muscle overlap with neighbouring days — recovery preserved.':'Closest rest day; keep intensity moderate.'}</div></div>
     <button class="btn small primary" onclick="applyMissed(${di},'move',${target})">Move it</button></div>`:''}
   <div class="alt-row"><div><b>Shift the rest of the week +1 day</b><div class="ex-meta">Keeps session order and spacing.</div></div>
     <button class="btn small" onclick="applyMissed(${di},'shift')">Shift</button></div>
   <div class="alt-row"><div><b>Skip it, keep the schedule</b><div class="ex-meta">Often the best call in a busy week. Do not double up tomorrow.</div></div>
     <button class="btn small" onclick="applyMissed(${di},'skip')">Skip</button></div>`);
};
window.applyMissed=(di,action,target)=>{
  const day=state.plan.days[di];
  if(action==='move'){state.adjustments.push({date:new Date().toISOString(),note:`Moved ${day.name} ${WEEKDAYS[day.weekday]} → ${WEEKDAYS[target]}`});day.weekday=target;}
  if(action==='shift'){state.plan.days.forEach(d=>{if(d.weekday>=day.weekday)d.weekday=(d.weekday+1)%7;});
    state.adjustments.push({date:new Date().toISOString(),note:`Shifted week +1 day after missing ${day.name}`});}
  if(action==='skip'){state.adjustments.push({date:new Date().toISOString(),note:`Skipped ${day.name}, kept schedule`});}
  state.plan.days.sort((a,b)=>a.weekday-b.weekday);save();closeModal();renderPlan();
  toast(action==='skip'?'Skipped — schedule kept. Next session as planned.':'Schedule updated, recovery preserved.');
};

// ---------- Progress ----------

// ---------- Steps & outdoor activity tracking ----------
function todayKey(d=new Date()){return d.toISOString().slice(0,10);}
function stepTarget(){try{return calcMacros(state.macros,MACRO_MODES[state.macros.mode]).steps;}catch{return 10000;}}
const METS={'easy-walking':3.0,'brisk-walking':4.3,'trekking-hiking':6.0,'trail-running':9.0,'rucking':5.3,'outdoor-cycling':7.5,'mountain-biking':8.5,'swimming':7.0,'kayaking':5.0,'stand-up-paddleboarding':5.0,'surfing':5.0,'rock-climbing':7.5,'bouldering':6.5,'tennis':7.3,'pickleball':5.5,'badminton':6.5,'table-tennis':4.0,'basketball':7.5,'soccer':8.5,'volleyball':4.5,'beach-volleyball':6.0,'cricket':5.0,'golf':4.3,'disc-golf':3.5,'roller-skating':7.0,'ice-skating':7.0,'skiing':7.0,'snowboarding':6.0,'martial-arts':8.0,'boxing':8.0,'dance-fitness':6.5,'jump-rope':10.0,'stair-climbing-outdoor':8.0};
function activityCalories(exId,durationMin,intensity){
  const met=(METS[exId]||6)*(intensity==='light'?0.75:intensity==='hard'?1.25:1);
  const kg=state.profile?.weight||state.macros.cw||80;
  return Math.round(met*kg*(durationMin/60));
}
function logActivity(exId,durationMin,distanceKm,intensity,source){
  const ex=exById(exId);if(!ex||!(durationMin>0))return null;
  const entry={id:uid(),date:new Date().toISOString(),exId,name:ex.name,durationMin:Math.round(durationMin),
    distanceKm:distanceKm?Math.round(distanceKm*100)/100:null,intensity:intensity||'moderate',
    calories:activityCalories(exId,durationMin,intensity),source:source||'manual'};
  state.activities=state.activities||[];state.activities.push(entry);save();renderProgress();
  return entry;
}
window.deleteActivity=function(id){state.activities=(state.activities||[]).filter(a=>a.id!==id);save();renderProgress();toast('Activity removed.');};
let gpsSession=null;
function haversineKm(a,b){const R=6371,dLat=(b.lat-a.lat)*Math.PI/180,dLon=(b.lon-a.lon)*Math.PI/180;
  const h=Math.sin(dLat/2)**2+Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*Math.sin(dLon/2)**2;
  return 2*R*Math.asin(Math.sqrt(h));}
function renderActivity(){
  if(!$('stepsSummary'))return;
  state.activities=state.activities||[];state.stepsLog=state.stepsLog||{};
  const target=stepTarget(),today=state.stepsLog[todayKey()]||0;
  const pct=clamp(Math.round(today/target*100),0,100);
  const weekActs=state.activities.filter(a=>new Date(a.date)>=new Date(Date.now()-7*864e5));
  const wkMin=weekActs.reduce((a,x)=>a+x.durationMin,0),wkKm=weekActs.reduce((a,x)=>a+(x.distanceKm||0),0),
        wkCal=weekActs.reduce((a,x)=>a+(x.calories||0),0);
  $('stepsSummary').innerHTML=`<div class="summary-grid">
    <div class="stat"><span>Steps today</span><strong>${today.toLocaleString()} / ${target.toLocaleString()}</strong></div>
    <div class="stat"><span>Step goal</span><strong>${pct}%</strong></div>
    <div class="stat"><span>Outdoor (7 days)</span><strong>${weekActs.length} sessions · ${wkMin} min</strong></div>
    <div class="stat"><span>Distance / calories (7d)</span><strong>${wkKm.toFixed(1)} km · ~${wkCal} kcal</strong></div></div>
    <div style="height:10px;background:var(--surface2,#ddd);border-radius:6px;overflow:hidden;margin:8px 0"><div style="height:100%;width:${pct}%;background:var(--accent,#0d9488)"></div></div>
    <p class="muted">${today>=target?'🎉 Step goal reached — excellent.':today?`${(target-today).toLocaleString()} steps to go. A ${Math.max(5,Math.round((target-today)/100))}-minute walk gets you there.`:'Log today\'s steps from your phone/watch health app. A web app cannot read your pedometer directly, so this is a 5-second manual entry.'}</p>`;
  const days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5);return{label:d.toLocaleDateString(undefined,{weekday:'short'}),steps:state.stepsLog[todayKey(d)]||0};});
  $('stepsChart').innerHTML=`<div class="bars">${days.map(d=>`<div class="bar-wrap"><div>${d.steps?Math.round(d.steps/100)/10+'k':''}</div><div class="bar" style="height:${clamp(d.steps/target*95,d.steps?4:2,95)}px"></div><div>${d.label}</div></div>`).join('')}</div>`;
  const sel=$('actType');const cur=sel.value;
  const opts=allExercises().filter(e=>['outdoor','cardio'].includes(e.category));
  sel.innerHTML=opts.map(e=>`<option value="${e.id}">${esc(e.name)}</option>`).join('');
  if(opts.some(e=>e.id===cur))sel.value=cur;
  $('activityList').innerHTML=state.activities.slice().reverse().slice(0,20).map(a=>
    `<div class="history-item"><span><b>${esc(a.name)}</b> · ${new Date(a.date).toLocaleDateString()}<br>${a.durationMin} min${a.distanceKm?` · ${a.distanceKm} km`:''} · ${a.intensity} · ~${a.calories} kcal${a.source==='gps'?' · GPS':''}</span>
     <button class="btn small" onclick="deleteActivity('${a.id}')">Delete</button></div>`).join('')
    ||'<p class="muted">No outdoor activities logged yet. Walk, ride, trek, swim, play — log it here and it counts toward your week.</p>';
}

// ---------- Health sync (encrypted cloud sync via Health Connect) ----------
function b64urlToBytes(str){str=str.replace(/-/g,'+').replace(/_/g,'/');while(str.length%4)str+='=';
  const bin=atob(str);const out=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)out[i]=bin.charCodeAt(i);return out;}
async function healthSyncNow(manual){
  const keyStr=localStorage.getItem('apt_health_key');
  if(!keyStr){renderHealth();return;}
  try{
    const res=await fetch('health-sync.json?ts='+Date.now(),{cache:'no-store'});
    if(!res.ok)throw new Error('sync file '+res.status);
    const blob=await res.json();
    const key=await crypto.subtle.importKey('raw',b64urlToBytes(keyStr),{name:'AES-GCM'},false,['decrypt']);
    const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64urlToBytes(blob.iv)},key,b64urlToBytes(blob.data));
    const data=JSON.parse(new TextDecoder().decode(plain));
    state.health=data;state.stepsLog=state.stepsLog||{};
    (data.days||[]).forEach(d=>{if(d.steps!=null)state.stepsLog[d.date]=d.steps;});
    const weighed=(data.days||[]).filter(d=>d.weightKg);
    if(weighed.length){const latest=weighed[weighed.length-1];
      if(Math.abs((state.macros.cw||0)-latest.weightKg)>=0.1){state.macros.cw=latest.weightKg;}}
    save();renderHealth();renderActivity();renderMacros();
    if(manual)toast('❤️ Health data synced — steps, sleep'+(weighed.length?', weight':'')+' updated.');
  }catch(e){console.warn('health sync',e);if(manual)toast('Health sync failed: '+e.message);}
}
function renderHealth(){
  const box=$('healthSyncBox');if(!box)return;
  const keyStr=localStorage.getItem('apt_health_key');
  const pill=$('healthSyncPill');
  if(!keyStr){
    if(pill)pill.textContent='Not connected';
    box.innerHTML=`<p class="muted">Connects Samsung Health / Google Health steps, sleep, heart rate and Feel Fit body metrics (via Health Connect) into this app automatically on every open. Data is end-to-end encrypted — only this device can read it.</p>
      <div class="grid2"><label class="field"><span>Sync key (from Bujji's setup link)</span><input id="healthKeyInput" type="text" placeholder="Paste sync key"></label>
      <label class="field"><span>&nbsp;</span><button class="btn primary" type="button" onclick="saveHealthKey()">Connect health sync</button></label></div>`;
    return;
  }
  const h=state.health;
  if(pill)pill.textContent=h?'Synced '+new Date(h.syncedAt).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):'Connected';
  if(!h){box.innerHTML='<p class="muted">Connected. Fetching your latest health data…</p>';return;}
  const days=h.days||[],sleep=h.sleep||[];
  const last7=days.slice(-7);
  const avgSteps=last7.length?Math.round(last7.reduce((a,d)=>a+(d.steps||0),0)/last7.length):0;
  const lastSleep=sleep[sleep.length-1];
  const avgSleep=sleep.length?(sleep.slice(-7).reduce((a,x)=>a+x.hours,0)/Math.min(7,sleep.length)).toFixed(1):null;
  const rhr=[...days].reverse().find(d=>d.restingHr);
  const weighed=days.filter(d=>d.weightKg);const lw=weighed[weighed.length-1];
  const fat=days.filter(d=>d.bodyFatPct);const lf=fat[fat.length-1];
  const stat=(l,v)=>`<div class="stat"><span>${l}</span><strong>${v}</strong></div>`;
  box.innerHTML=`<div class="summary-grid">
    ${stat('Avg steps (7d)',avgSteps.toLocaleString())}
    ${stat('Sleep last night',lastSleep?lastSleep.hours+' h':'—')}
    ${stat('Avg sleep (7d)',avgSleep?avgSleep+' h':'—')}
    ${stat('Resting heart rate',rhr?rhr.restingHr+' bpm':'—')}
    ${lw?stat('Weight (Feel Fit)',lw.weightKg+' kg'):stat('Weight','Awaiting Feel Fit sync')}
    ${lf?stat('Body fat',lf.bodyFatPct+'%'):''}
    ${lw&&lw.leanMassKg?stat('Lean mass',lw.leanMassKg+' kg'):''}
    ${lw&&lw.bmi?stat('BMI',lw.bmi):''}
    </div>
    <p class="muted">Source: ${esc(h.source||'Health Connect')} · auto-updates on open${lw?' · macros current weight follows your latest weigh-in':''}. ${!lw?'Enable Feel Fit → Health Connect sync to see weight & body metrics here.':''}</p>
    <button class="btn" type="button" onclick="healthSyncNow(true)">↻ Sync now</button>
    <button class="btn" type="button" onclick="disconnectHealth()">Disconnect</button>`;
}
window.saveHealthKey=function(){
  const v=($('healthKeyInput')?.value||'').trim();if(!v){toast('Paste the sync key first.');return;}
  localStorage.setItem('apt_health_key',v);toast('❤️ Health sync connected.');healthSyncNow(true);};
window.disconnectHealth=function(){localStorage.removeItem('apt_health_key');state.health=null;save();renderHealth();toast('Health sync disconnected on this device.');};
window.healthSyncNow=healthSyncNow;

function renderProgress(){
  renderHealth();
  renderActivity();
  const h=state.history;
  const now=new Date();const weekAgo=new Date(now-7*864e5),monthAgo=new Date(now-30*864e5);
  const planned=state.plan?.days.length||3;
  const wk=h.filter(x=>new Date(x.date)>=weekAgo).length,mo=h.filter(x=>new Date(x.date)>=monthAgo).length;
  const totalSets=h.reduce((a,x)=>a+x.exercises.reduce((s,e)=>s+e.sets.filter(z=>z.done).length,0),0);
  $('progressSummary').innerHTML=[
    ['Workouts (7 days)',wk],['Consistency (7d)',Math.round(clamp(wk/planned,0,1)*100)+'%'],
    ['Workouts (30 days)',mo],['Consistency (30d)',Math.round(clamp(mo/(planned*4.3),0,1)*100)+'%'],
    ['Completed sets (all time)',totalSets],['Schedule adjustments',state.adjustments.length]
  ].map(([k,v])=>`<div class="stat"><span>${k}</span><strong>${v}</strong></div>`).join('');
  // volume chart: last 8 sessions completed sets
  const last=h.slice(-8);
  $('volumeChart').innerHTML=last.length?`<div class="bars">${last.map(x=>{
    const sets=x.exercises.reduce((s,e)=>s+e.sets.filter(z=>z.done).length,0);
    return `<div class="bar-wrap"><div>${sets}</div><div class="bar" style="height:${clamp(sets*4,3,95)}px"></div><div>${new Date(x.date).toLocaleDateString(undefined,{month:'short',day:'numeric'})}</div></div>`;}).join('')}</div>`
   :'<p class="muted">Complete a workout (Start workout → log sets → Finish) and your volume trend appears here.</p>';
  // exercise selector for strength chart
  const names=[...new Set(h.flatMap(x=>x.exercises.map(e=>e.exId)))];
  const sel=$('progExercise');const cur=sel.value;
  sel.innerHTML=names.map(id=>`<option value="${id}">${esc(exById(id)?.name||id)}</option>`).join('')||'<option value="">No logged exercises yet</option>';
  if(names.includes(cur))sel.value=cur;
  drawStrength();
  // PRs
  const prMap={};
  h.forEach(x=>x.exercises.forEach(e=>e.sets.filter(s=>s.done).forEach(s=>{
    const w=+s.weight||0;if(w>(prMap[e.exId]?.weight||0))prMap[e.exId]={name:e.name,weight:w,reps:s.reps,date:x.date};})));
  $('prList').innerHTML=Object.values(prMap).sort((a,b)=>b.weight-a.weight).slice(0,12)
    .map(p=>`<div class="history-item"><span><b>${esc(p.name)}</b></span><span>${p.weight} kg × ${p.reps} · ${new Date(p.date).toLocaleDateString()}</span></div>`).join('')
    ||'<p class="muted">Log weighted sets to set your first personal records.</p>';
  $('historyList').innerHTML=h.slice().reverse().slice(0,20).map(x=>
   `<div class="history-item"><span><b>${esc(x.dayName)}</b> · ${new Date(x.date).toLocaleDateString()}<br>${x.exercises.map(e=>esc(e.name)).join(', ')}</span>
    <span>${x.durationMin} min · ${x.exercises.reduce((s,e)=>s+e.sets.filter(z=>z.done).length,0)} sets done</span></div>`).join('')
   ||'<p class="muted">No completed workouts yet.</p>';
}
function drawStrength(){
  const id=$('progExercise').value;const box=$('strengthChart');
  if(!id){box.innerHTML='<p class="muted">Log a weighted exercise to see progression.</p>';return;}
  const points=state.history.filter(x=>x.exercises.some(e=>e.exId===id)).map(x=>{
    const e=x.exercises.find(z=>z.exId===id);
    return{date:x.date,max:Math.max(0,...e.sets.filter(s=>s.done).map(s=>+s.weight||0)),
      reps:e.sets.filter(s=>s.done).reduce((a,s)=>a+(+s.reps||0),0)};}).filter(p=>p.max>0);
  if(!points.length){box.innerHTML='<p class="muted">No weighted sets logged for this exercise yet.</p>';return;}
  const max=Math.max(...points.map(p=>p.max));
  box.innerHTML=`<div class="bars">${points.slice(-10).map(p=>`<div class="bar-wrap"><div>${p.max}kg</div><div class="bar" style="height:${clamp(p.max/max*95,4,95)}px"></div><div>${new Date(p.date).toLocaleDateString(undefined,{month:'short',day:'numeric'})}<br>${p.reps} reps</div></div>`).join('')}</div>
   <p class="muted">${esc(progressionAdvice(id,'8–12'))}</p>`;
}

// ---------- AI coach (rule-based, uses your data) ----------
const COACH_QS=['Can I make today shorter?','Am I doing too much volume?','Why train a muscle twice a week?','I missed two workouts — now what?','Can I add more core?','Switch gym to home?','Make it more challenging','Am I progressing?','What should I eat around training?'];
function coachAnswer(qRaw){
  const q=qRaw.toLowerCase();const plan=state.plan;const cov=coverage();const p=state.profile||readProfile();
  const topMuscles=Object.values(cov).sort((a,b)=>b.total-a.total).slice(0,3).map(v=>`${MUSCLES[v.muscle]} ${v.total}`).join(', ');
  const lowMuscles=Object.values(cov).filter(v=>v.total>0&&v.total<4).map(v=>MUSCLES[v.muscle]);
  if(/step|walk|outdoor|cycl|trek|hik|activit|gps|distance/.test(q)){const t=stepTarget();const today=(state.stepsLog||{})[todayKey()]||0;const wk=(state.activities||[]).filter(a=>new Date(a.date)>=new Date(Date.now()-7*864e5));
    return `Steps today: ${today.toLocaleString()} of ${t.toLocaleString()} (${today>=t?'goal reached 🎉':(t-today).toLocaleString()+' to go — about a '+Math.max(5,Math.round((t-today)/100))+'-minute walk'}). Outdoor this week: ${wk.length} session(s), ${wk.reduce((a,x)=>a+x.durationMin,0)} minutes, ${wk.reduce((a,x)=>a+(x.distanceKm||0),0).toFixed(1)} km. Log steps and activities in Progress → Steps & outdoor activity; the GPS session button measures walks/rides/treks while the page stays open. Note: a web app cannot read your phone pedometer or Apple/Google Health directly, so steps are a quick manual entry from your health app.`;}
  if(/pain|hurt|injur/.test(q))return 'Stop the movement that causes sharp pain — that is never something to push through. Swap it (Replace button) for a pain-free alternative hitting the same muscle, reduce load/range, and if pain persists, recurs, or followed an injury, see a clinician/physio. Tell me which exercise and where it hurts and I will suggest swaps.';
  if(/short|time|busy|quick/.test(q)){
    const day=plan?.days[0];
    return `Yes. Your ${day?day.name:'next'} session is ~${day?estMinutes(day):45} min. Short version: keep the first 3–4 exercises (the compounds), drop the last isolation move, and use supersets for arms/core. You keep ~80% of the stimulus in ~60% of the time. Or regenerate with a shorter session duration in Setup — your plan structure stays.`;
  }
  if(/volume|too much|overtrain|recovery|tired|sore/.test(q)){
    const over=Object.values(cov).filter(v=>v.total>22).map(v=>MUSCLES[v.muscle]);
    return `Your highest weekly volumes: ${topMuscles||'no plan yet'} sets. ${over.length?`${over.join(', ')} is above ~22 sets/week — that is where returns flatten and recovery suffers for most people. Consider trimming 2–4 sets there.`:'Nothing is in the excessive zone (>22 sets/muscle/week).'} ${lowMuscles.length?`Low side: ${lowMuscles.join(', ')} under 4 sets — only a problem if you care about those muscles.`:'Coverage looks balanced.'} Soreness lasting >72h, falling performance, or poor sleep = deload a week at ~60% sets.`;
  }
  if(/twice|frequency|why.*muscle/.test(q))return `Training a muscle 2×/week lets you spread quality volume across fresher sessions — for hypertrophy it generally beats 1× at equal weekly sets, and each session stays shorter. In your plan: ${Object.values(cov).filter(v=>v.frequency>=2).slice(0,5).map(v=>`${MUSCLES[v.muscle]} ${v.frequency}×`).join(', ')||'generate a plan first'}. Recovery between exposures is where growth happens.`;
  if(/miss|skip|travel|holiday|vacation/.test(q))return `Do not double up or cram. Use "Missed it?" on the day card — I will propose moving it to a rest day without muscle overlap, shifting the week, or skipping cleanly. Two missed sessions: skip both or move just the bigger one (legs/upper), keep eating protein, walk daily. You lose almost nothing in 1–2 weeks; consistency over months is the whole game. You have ${state.history.length} logged workout(s) banked — protect the habit, not the streak.`;
  if(/core|abs|belly|love handle/.test(q)){
    const coreSets=['upper-abs','lower-abs','obliques','deep-core'].reduce((a,m)=>a+cov[m].direct,0);
    return `You currently have ${coreSets} direct core sets/week. Adding 2 exercises × 3 sets (one flexion like cable crunch, one stability like dead bug/Pallof) at the end of 2–3 sessions is plenty. Important: core work strengthens the waist but cannot spot-reduce belly fat or love handles — that comes from your overall deficit (Macros tab), steps, sleep, and time.`;
  }
  if(/home|gym|switch|equipment/.test(q))return `Your plan is built for ${envLabel(p.environment)} with ${state.equipment.length?state.equipment.length+' selected equipment items':'bodyweight only'}. To switch: change Environment + equipment chips in Setup, then "Check equipment compatibility" — I will flag incompatible exercises and offer swaps without rebuilding your customised plan. Or hit Generate for a fresh ${p.environment==='gym'?'home':'gym'} plan and Save-as-program to keep both.`;
  if(/hard|challeng|intense|easy|boring/.test(q))return `Three levers, in order: 1) Add reps until you top the range on all sets, then add weight (double progression — the player shows your last performance). 2) Add 1 set to your first two exercises. 3) Slow the lowering phase to 3 seconds. Change Intensity to Hard in Setup and regenerate only if you want it baked in. Current goal scheme: ${GOAL_SCHEMES[p.goal].label}.`;
  if(/progress|result|working|plateau/.test(q)){
    const wk=state.history.filter(h=>new Date(h.date)>=new Date(Date.now()-7*864e5)).length;
    return `Data check: ${state.history.length} workouts logged total, ${wk} in the last 7 days (plan: ${plan?.days.length||p.days}/week). ${state.history.length<6?'Too early to judge physique change — judge process: sessions done, loads/reps trending up, waist/photos every 4 weeks.':wk>=(plan?.days.length||3)?'Consistency is there. If loads and reps are climbing in Progress → Strength, the program is working even before the mirror shows it.':'Consistency is the bottleneck, not the program. Shrink the session (shorter duration) or drop a day — a plan you complete beats a perfect plan you skip.'} Protein target from Macros tab + sleep are the other two multipliers.`;
  }
  if(/eat|protein|nutrition|food|diet|calorie/.test(q)){
    const m=calcMacros(state.macros,MACRO_MODES[state.macros.mode]);
    return `Your current macro targets (${MACRO_MODES[state.macros.mode].label}): ${m.calories.toLocaleString()} kcal, protein ${m.protein}g, fat ${m.fat}g, carbs ${m.carbs}g, fiber ${m.fiber}g, ${m.steps.toLocaleString()} steps. Around training: carbs+protein 1–3h before, a protein-rich meal after, hydrate through the day. Adjust in the Macros tab — it never overwrites your training plan.`;
  }
  if(/replace|swap|alternative|instead/.test(q))return 'Tap ⇄ Replace on any exercise — alternatives are matched by muscle, movement pattern, your equipment and limitations, and only that exercise changes. Tell me the exercise name here and I will list your best options from your equipment.';
  if(/cardio|run|walk|steps/.test(q)){const c=cardioPrescription(p);return `For ${goalLabel(p.goal)}: ${c.frequency}, ${c.duration}, ${c.intensity}. ${c.progression} Keep hard cardio (HIIT/running) at least a day away from heavy legs when muscle gain matters.`;}
  if(/yoga|mobility|stretch|flexib/.test(q))return 'Add a Yoga & Mobility day by choosing Combination environment (or Yoga for a full practice), or finish sessions with 5 minutes: cat-cow, thoracic open book, 90/90 hips, deep squat hold — all in the Library with breathing and alignment cues.';
  return `Based on your ${plan?plan.name:'(no plan yet — generate one above)'}: top volumes are ${topMuscles||'—'}, goal is ${goalLabel(p.goal)}, ${p.days} days/week at ${envLabel(p.environment)}. Ask me about volume, shortening a session, missed workouts, core, equipment switches, progression, cardio, or nutrition — or tap a question above.`;
}
function renderCoach(){
  $('coachChips').innerHTML=COACH_QS.map(q=>`<button class="chip" onclick="askCoach('${q.replace(/'/g,"\\'")}')">${q}</button>`).join('');
  $('coachChat').innerHTML=state.coach.map(m=>`<div class="msg ${m.role}">${esc(m.text)}</div>`).join('')
    ||'<div class="msg coach">Hey — I coach from your actual plan, equipment, coverage and history. Generate a plan, then ask me anything.</div>';
  $('coachChat').scrollTop=1e6;
}
window.askCoach=q=>{
  state.coach.push({role:'user',text:q});state.coach.push({role:'coach',text:coachAnswer(q)});
  state.coach=state.coach.slice(-30);save();renderCoach();
};

// ---------- Macros module (integrated v2 calculator) ----------
const MACRO_MODES={
 fatLoss:{label:'Fat Loss',stepsPerKg:150,caloriesPerKg:24,proteinPerGoalKg:1.9,fatPerKg:0.7},
 maintenance:{label:'Maintenance',stepsPerKg:125,caloriesPerKg:31,proteinPerGoalKg:1.6,fatPerKg:0.8},
 muscleGain:{label:'Muscle Gain',stepsPerKg:100,caloriesPerKg:34,proteinPerGoalKg:2.0,fatPerKg:0.9}};
function calcMacros({cw,gw,sex},m){
  let cal=cw*m.caloriesPerKg;const floor=sex==='female'?1200:1500;let floorApplied=false;
  if(cal<floor){cal=floor;floorApplied=true;}
  const calories=Math.round(cal/10)*10,steps=Math.round(cw*m.stepsPerKg/100)*100;
  const protein=Math.round(gw*m.proteinPerGoalKg),fat=Math.round(cw*m.fatPerKg);
  const fiber=Math.round(calories/1000*14*10)/10,carbs=Math.round((calories-protein*4-fat*9)/4);
  return{steps,calories,protein,fat,fiber,carbs,total:protein*4+fat*9+carbs*4,floorApplied,floor};
}
function renderMacros(){
  document.querySelectorAll('#macroModeGroup .seg').forEach(b=>b.classList.toggle('active',b.dataset.mmode===state.macros.mode));
  $('mCw').value=state.macros.cw;$('mGw').value=state.macros.gw;$('mHeight').value=state.macros.height;
  const m=MACRO_MODES[state.macros.mode];const r=calcMacros(state.macros,m);
  $('macroOut').innerHTML=[['Calories',r.calories.toLocaleString()+' kcal'],['Steps',r.steps.toLocaleString()],
   ['Protein',r.protein+'g'],['Fat',r.fat+'g'],['Carbs',r.carbs+'g'],['Fiber',r.fiber.toFixed(1)+'g']]
   .map(([k,v])=>`<div class="stat"><span>${k}</span><strong>${v}</strong></div>`).join('');
  $('macroCheck').textContent=`✓ Check: ${r.protein}×4 + ${r.fat}×9 + ${r.carbs}×4 = ${r.total.toLocaleString()} kcal${r.total===r.calories?' — matches target.':' (rounding)'}`;
  const warns=[];
  const bmi=state.macros.gw/Math.pow(state.macros.height/100,2);
  if(bmi<18.5)warns.push(`Goal BMI ${bmi.toFixed(1)} is below 18.5 — consider a higher goal weight and clinician input.`);
  if(r.floorApplied)warns.push(`Calories raised to the safety floor (${r.floor} kcal).`);
  if(state.macros.mode==='fatLoss'&&state.macros.gw>state.macros.cw)warns.push('Fat Loss mode: goal weight should be ≤ current weight.');
  if(state.macros.mode==='muscleGain'&&state.macros.gw<state.macros.cw)warns.push('Muscle Gain mode: goal weight should be ≥ current weight.');
  $('macroWarnings').innerHTML=warns.map(w=>`<div class="alert warn">⚠️ ${esc(w)}</div>`).join('');
  renderMeals();
}


// ---------- Weekly meals (template: Costco staples, 5 meals/day) ----------
// ---------- Diet preferences ----------
function dietPrefs(){
  state.diet=state.diet||{cuisines:['indian'],proteins:['chicken','shrimp','eggs','dairy','dal']};
  return state.diet;
}
window.dietPreset=function(kind){
  if(kind==='indian-nonveg')state.diet={cuisines:['indian'],proteins:['chicken','mutton','shrimp','eggs','dairy','dal']};
  if(kind==='vegetarian')state.diet={cuisines:['indian','mediterranean'],proteins:['paneer','tofu','eggs','dairy','dal']};
  if(kind==='mixed')state.diet={cuisines:['indian','american','italian','asian','mexican','mediterranean'],proteins:['chicken','mutton','shrimp','fish','eggs','paneer','tofu','dairy','dal']};
  state.mealChecks={};save();renderMeals();toast('🥗 Diet updated — weekly plan rebuilt.');
};
function renderDiet(){
  const box=$('dietCuisines');if(!box)return;
  const d=dietPrefs();
  const chip=(kind,id,label,on)=>`<button type="button" class="chip${on?' on':''}" data-diet="${kind}:${id}">${label}</button>`;
  box.innerHTML=(window.DIET_CUISINES||[]).map(([id,label])=>chip('cuisines',id,label,d.cuisines.includes(id))).join('');
  $('dietProteins').innerHTML=(window.DIET_PROTEINS||[]).map(([id,label])=>chip('proteins',id,label,d.proteins.includes(id))).join('');
  document.querySelectorAll('[data-diet]').forEach(b=>b.onclick=()=>{
    const [kind,id]=b.dataset.diet.split(':');const arr=dietPrefs()[kind];
    const i=arr.indexOf(id);
    if(i>=0){if(arr.length===1){toast('Keep at least one '+(kind==='cuisines'?'cuisine':'protein')+' selected.');return;}arr.splice(i,1);}
    else arr.push(id);
    state.mealChecks={};save();renderMeals();
  });
  const cname=id=>((window.DIET_CUISINES.find(c=>c[0]===id)||[])[1]||id);
  const pname=id=>((window.DIET_PROTEINS.find(c=>c[0]===id)||[])[1]||id);
  $('dietSummary').textContent='Your week: '+d.cuisines.map(cname).join(' + ')+' · proteins: '+d.proteins.map(pname).join(', ')+'.';
}

function mealDayIndex(){
  if(state.mealDay!=null&&state.mealDay>=0&&state.mealDay<7)return state.mealDay;
  return (new Date().getDay()+6)%7; // Mon=0 … Sun=6
}
function renderMeals(){
  renderDiet();
  const plan=(window.buildMealPlan?window.buildMealPlan(dietPrefs()):window.WEEKLY_MEALS)||[];if(!plan.length||!$('mealPlan'))return;
  const di=mealDayIndex(),today=(new Date().getDay()+6)%7,day=plan[di];
  state.mealChecks=state.mealChecks||{};
  $('mealDayChips').innerHTML=plan.map((d,i)=>
    `<button type="button" class="chip${i===di?' on':''}" data-mealday="${i}">${d.day}${i===today?' • today':''}</button>`).join('');
  document.querySelectorAll('[data-mealday]').forEach(b=>b.onclick=()=>{state.mealDay=+b.dataset.mealday;save();renderMeals();});
  const kcal=day.meals.reduce((a,m)=>a+m[3],0),protein=day.meals.reduce((a,m)=>a+m[4],0);
  const done=day.meals.filter((m,i)=>state.mealChecks[di+'-'+i]).length;
  $('mealPlan').innerHTML=`<h3>${day.day} — ${esc(day.theme)} <span class="muted">(${done}/5 eaten)</span></h3>`+
    day.meals.map((m,i)=>{const key=di+'-'+i,checked=!!state.mealChecks[key];return `
    <div class="meal-row${checked?' done':''}">
      <input type="checkbox" class="meal-check" data-mealcheck="${key}" ${checked?'checked':''} aria-label="Mark ${esc(m[1])} eaten">
      <div><div class="meal-slot">${esc(m[0])}</div><div class="meal-name">${esc(m[1])}</div><div class="meal-items">${esc(m[2])}</div></div>
      <div class="meal-macros">${m[3]} kcal<span>${m[4]}g protein</span></div>
    </div>`;}).join('')+
    `<div class="meal-total"><span><strong>Day total ≈ ${kcal.toLocaleString()} kcal · ${protein}g protein</strong></span><span class="muted">${esc(day.theme)}</span></div>`;
  document.querySelectorAll('[data-mealcheck]').forEach(c=>c.onchange=()=>{state.mealChecks[c.dataset.mealcheck]=c.checked;save();renderMeals();});
  // Scale the template day to the user's own macro target above.
  const target=calcMacros(state.macros,MACRO_MODES[state.macros.mode]);
  const diff=target.calories-kcal;let scale;
  if(diff>75){
    const rotis=Math.max(1,Math.round(diff/110));
    scale=`Your ${MACRO_MODES[state.macros.mode].label} target is <strong>${target.calories.toLocaleString()} kcal / ${target.protein}g protein</strong> — about ${diff} kcal above this template day. Add roughly that much carb across lunch/dinner (e.g. +${rotis} roti, or +${(rotis/2).toFixed(1).replace('.0','')} cup cooked rice, or a fruit + extra oats) rather than eating the template as-is.`;
  }else if(diff<-75){
    scale=`Your ${MACRO_MODES[state.macros.mode].label} target is <strong>${target.calories.toLocaleString()} kcal / ${target.protein}g protein</strong> — about ${-diff} kcal below this template day. Trim the carb portion first (¼–½ cup rice, 1 roti, or 10–20g oats), keep the protein and veg as written.`;
  }else{
    scale=`Your ${MACRO_MODES[state.macros.mode].label} target is <strong>${target.calories.toLocaleString()} kcal / ${target.protein}g protein</strong> — this template day lands right on it. Eat it as written.`;
  }
  if(protein<target.protein-10)scale+=` Protein here is ${protein}g vs your ${target.protein}g target — add 170g Greek yogurt or a protein shake on this day.`;
  $('mealScale').innerHTML=`<div class="note light">🎯 ${scale}</div>`;
  const grocery=window.buildGroceryList?window.buildGroceryList(dietPrefs()):(window.MEAL_GROCERY||[]);
  $('mealGrocery').innerHTML='<ul>'+grocery.map(([h,t])=>`<li><strong>${esc(h)}:</strong> ${esc(t)}</li>`).join('')+'</ul>';
  const wk=plan.map(d=>d.meals.reduce((a,m)=>a+m[3],0)),wp=plan.map(d=>d.meals.reduce((a,m)=>a+m[4],0));
  const pill=$('mealRangePill');if(pill)pill.textContent=`~${Math.min(...wk).toLocaleString()}–${Math.max(...wk).toLocaleString()} kcal · ${Math.min(...wp)}–${Math.max(...wp)}g protein`;
  $('mealPrep').innerHTML='<ul>'+(window.MEAL_PREP||[]).map(t=>`<li>${esc(t)}</li>`).join('')+'</ul>';
  $('mealSwaps').innerHTML='<ul>'+(window.MEAL_SWAPS||[]).map(t=>`<li>${esc(t)}</li>`).join('')+'</ul>';
  const rb=$('mealResetBtn');if(rb)rb.onclick=()=>{state.mealChecks={};save();renderMeals();toast("Week's meal ticks reset.");};
}

// ---------- Acceptance tests (spec §24) ----------
function runAcceptanceTests(){
  const snap=JSON.stringify({equipment:state.equipment,limitations:state.limitations,targets:state.targets,plan:state.plan,history:state.history,profile:state.profile,activities:state.activities,stepsLog:state.stepsLog});
  const results=[];const T=(name,pass,detail='')=>results.push({name,pass:!!pass,detail});
  const base={name:'Test',age:32,sex:'male',height:175,weight:80,goalWeight:75,goal:'general',experience:'beginner',environment:'home',days:3,duration:52,split:'auto',core:'integrated',cardio:'walking',intensity:'moderate',avoid:'',preferred:'',medical:false};
  try{
    state.limitations=[];state.targets=[];
    // T1 beginner home 3d no equipment
    state.equipment=[];let plan=generatePlan({...base});
    T('T1 Beginner home 3d bodyweight',plan.days.length===3&&plan.days.every(d=>d.exercises.length>=4&&d.exercises.every(i=>equipOK(exById(i.exId),[]))),plan.days.map(d=>d.name).join('/'));
    // T2 intermediate gym 5d machines hypertrophy
    state.equipment=['chest-press-machine','incline-press-machine','pec-deck','lat-pulldown','seated-row','leg-press','leg-extension','leg-curl','shoulder-press-machine','lateral-raise-machine','cable','dumbbells','barbell','bench','treadmill'];
    plan=generatePlan({...base,experience:'intermediate',environment:'gym',days:5,goal:'muscleGain',goalWeight:85});
    T('T2 Intermediate gym 5d hypertrophy',plan.days.length===5&&plan.days.every(d=>d.exercises.every(i=>equipOK(exById(i.exId)))),plan.days.map(d=>d.name).join('/'));
    // T3 replace machine chest press -> push-ups, only that changes
    state.equipment=['chest-press-machine'];
    const day={id:'t',name:'Push',weekday:0,exercises:[{uid:'a',exId:'machine-chest-press',sets:4,reps:'8–12',rest:90},{uid:'b',exId:'push-ups',sets:3,reps:'12',rest:60}]};
    state.plan={id:'t',name:'t',days:[day]};
    const alts=alternativesFor(day.exercises[0]);
    const before=JSON.stringify(day.exercises[1]);day.exercises[0].exId='push-ups';
    T('T3 Replace chest press→push-ups isolated',alts.some(a=>a.id==='push-ups')&&JSON.stringify(day.exercises[1])===before&&day.exercises[0].exId==='push-ups');
    // T4 remove -> coverage recalculates
    state.equipment=[];state.plan=generatePlan({...base});
    const covBefore=coverage()['chest-mid'].total;
    const di=state.plan.days.findIndex(d=>d.exercises.some(i=>exById(i.exId).primary.includes('chest-mid')));
    const ei=state.plan.days[di].exercises.findIndex(i=>exById(i.exId).primary.includes('chest-mid'));
    state.plan.days[di].exercises.splice(ei,1);
    T('T4 Remove exercise recalculates coverage',coverage()['chest-mid'].total<covBefore,`${covBefore}→${coverage()['chest-mid'].total}`);
    // T5 equipment change -> incompatible identified + alternatives
    state.equipment=['chest-press-machine','dumbbells'];
    state.plan={id:'t',name:'t',days:[{id:'d',name:'Push',weekday:0,exercises:[{uid:'a',exId:'machine-chest-press',sets:4,reps:'8–12',rest:90}]}]};
    state.equipment=[];
    const incompat=state.plan.days[0].exercises.filter(i=>!equipOK(exById(i.exId)));
    T('T5 Equipment change flags incompatibility',incompat.length===1&&alternativesFor(state.plan.days[0].exercises[0]).length>0);
    // T6 missed workout -> recovery-aware proposal exists
    state.plan=generatePlan({...base,days:3});
    const occupied=new Set(state.plan.days.map(d=>d.weekday));
    const rest=[0,1,2,3,4,5,6].filter(d=>!occupied.has(d));
    T('T6 Missed workout has rest-day option',rest.length>0,'rest days '+rest.map(d=>WEEKDAYS[d]).join(','));
    // T7 progressive overload updates
    state.history=[{id:'h',date:new Date().toISOString(),dayName:'Push',durationMin:50,exercises:[{exId:'machine-chest-press',name:'Machine Chest Press',sets:[{weight:60,reps:12,rpe:8,done:true},{weight:60,reps:12,rpe:8,done:true}]}]}];
    T('T7 Double progression advice',/add the smallest step/i.test(progressionAdvice('machine-chest-press','8–12')));
    // T8 visual trainer
    const html=exerciseDetailHTML(exById('machine-chest-press'));
    T('T8 Visual trainer photos begin/end',html.includes('BEGIN POSITION')&&html.includes('END POSITION')&&html.includes('<img')&&html.includes('Watch form videos'));
    // T9 home<->gym switch preserves preferences
    const prof={...base,avoid:'burpees',preferred:'goblet squat'};
    state.equipment=[];const homePlan=generatePlan(prof);
    state.equipment=['dumbbells','bench','cable','lat-pulldown','leg-press'];
    const gymPlan=generatePlan({...prof,environment:'gym'});
    T('T9 Home↔gym switch',homePlan.days.every(d=>d.exercises.every(i=>equipOK(exById(i.exId),[])))&&gymPlan.days.length===3&&prof.avoid==='burpees');
    // T10 persistence round-trip
    state.plan=gymPlan;save();
    const reloaded=JSON.parse(localStorage.getItem(LS_KEY));
    T('T10 Persistence round-trip',reloaded.plan.id===gymPlan.id&&Array.isArray(reloaded.history));
    // T11 steps + outdoor activity tracking
    state.activities=[];state.stepsLog={};state.stepsLog[todayKey()]=8500;
    const act=logActivity('trekking-hiking',60,4.2,'moderate','manual');
    T('T11 Steps & outdoor activity log',!!act&&act.calories>200&&state.activities.length===1&&state.stepsLog[todayKey()]===8500&&stepTarget()>0,act?act.name+' ~'+act.calories+'kcal':'');
    state.activities=[];state.stepsLog={};
    // T12 regression: gym PPL 3d + knee/shoulder/lower-back limitations must not collapse days
    state.equipment=(window.EQUIPMENT_CATALOG||[]).filter(e=>e.id!=='bodyweight').map(e=>e.id);
    state.limitations=['knee','shoulder','lower-back'];
    const ppl=generatePlan({...base,experience:'intermediate',environment:'gym',days:3,duration:52,split:'ppl',core:'integrated',cardio:'cycling',goal:'fatLoss'});
    T('T12 PPL+limitations days full',ppl.days.length===3&&ppl.days.every(d=>d.exercises.length>=5),ppl.days.map(d=>d.name+':'+d.exercises.length).join(' '));
    state.limitations=[];
    // Macros references
    const m1=calcMacros({cw:80,gw:68,sex:'male'},MACRO_MODES.fatLoss);
    const m2=calcMacros({cw:80,gw:80,sex:'male'},MACRO_MODES.maintenance);
    const m3=calcMacros({cw:80,gw:85,sex:'male'},MACRO_MODES.muscleGain);
    // T13 weekly meals: 7 days x 5 meals, sane totals
    const wm=window.WEEKLY_MEALS||[];
    T('T13 Weekly meals 7x5 totals',wm.length===7&&wm.every(d=>d.meals.length===5&&d.meals.reduce((a,m)=>a+m[3],0)>=1600&&d.meals.reduce((a,m)=>a+m[3],0)<=1950&&d.meals.reduce((a,m)=>a+m[4],0)>=115),wm.map(d=>d.day+' '+d.meals.reduce((a,m)=>a+m[3],0)+'/'+d.meals.reduce((a,m)=>a+m[4],0)+'g').join(' '));
    // T14 diet generator: every cuisine/protein combo builds a sane week, no unselected mains
    const dietCombos=[{cuisines:['indian'],proteins:['chicken','shrimp','eggs','dairy','dal']},
      {cuisines:['italian','american'],proteins:['chicken','turkey','dairy']},
      {cuisines:['indian','asian'],proteins:['paneer','tofu','dal','dairy']},
      {cuisines:['mexican','mediterranean','asian'],proteins:['mutton','fish','shrimp','eggs']},
      {cuisines:['american'],proteins:['tofu']}];
    const dietOK=dietCombos.every(c=>{const p=window.buildMealPlan(c);
      return p.length===7&&p.every(d=>d.meals.length===5&&d.meals.reduce((a,m)=>a+m[3],0)>=1400&&d.meals.reduce((a,m)=>a+m[3],0)<=2200&&d.meals.reduce((a,m)=>a+m[4],0)>=85);});
    T('T14 Diet generator combos',dietOK,'5 combos x 7 days');
    T('Macros 3-mode references',m1.calories===1920&&m1.protein===129&&m2.calories===2480&&m3.calories===2720&&m3.protein===170);
  }catch(err){T('Test harness error',false,String(err&&err.message||err));}
  const restored=JSON.parse(snap);
  Object.assign(state,restored);save();
  const passed=results.filter(r=>r.pass).length;
  console.log(`[AI Trainer] Acceptance tests ${passed}/${results.length}`,results);
  $('testLog').textContent=`Automated acceptance tests: ${passed}/${results.length} PASS\n`+results.map(r=>`${r.pass?'✓':'✗'} ${r.name}${r.detail?' — '+r.detail:''}`).join('\n');
  $('macroBadge').textContent=passed===results.length?'✓ All tests PASS':`Tests ${passed}/${results.length}`;
  return results;
}

// ---------- Wiring / init ----------
function renderAll(){renderChips();renderPlan();renderLibrary();renderCoverage();renderProgress();renderCoach();renderMacros();}
function init(){
  // import macros v2 inputs if present
  try{const old=JSON.parse(localStorage.getItem('dmc_last_inputs_v1')||'null');
    if(old&&!state.profile){state.macros.cw=+old.cw||80;state.macros.gw=+old.gw||68;state.macros.height=+old.height||175;state.macros.age=+old.age||32;state.macros.sex=old.sex||'male';}
  }catch{}
  if(state.profile)fillProfile(state.profile);
  else{ // sensible defaults from macros
    $('pAge').value=state.macros.age;$('pSex').value=state.macros.sex;$('pHeight').value=state.macros.height;
    $('pWeight').value=state.macros.cw;$('pGoalWeight').value=state.macros.gw;}
  // library selects
  $('libMuscle').innerHTML='<option value="">All muscles</option>'+Object.entries(MUSCLES).map(([id,l])=>`<option value="${id}">${l}</option>`).join('');
  $('customMuscle').innerHTML=Object.entries(MUSCLES).map(([id,l])=>`<option value="${id}">${l}</option>`).join('');
  $('customEquip').innerHTML=(window.EQUIPMENT_CATALOG||[]).map(e=>`<option value="${e.id}">${e.label}</option>`).join('');
  // tabs
  document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{
    document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===t));
    document.querySelectorAll('.tabpane').forEach(p=>p.classList.toggle('active',p.id==='tab-'+t.dataset.tab));
    window.scrollTo({top:0,behavior:'smooth'});});
  $('modalClose').onclick=closeModal;
  $('modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal();});
  $('equipAllGym').onclick=()=>{state.equipment=(window.EQUIPMENT_CATALOG||[]).filter(e=>e.id!=='bodyweight').map(e=>e.id);save();renderChips();renderLibrary();toast('All gym equipment selected.');};
  $('equipNone').onclick=()=>{state.equipment=[];save();renderChips();renderLibrary();toast('Bodyweight only.');};
  const doGenerate=()=>{
    const p=readProfile();
    if(!(p.age>=10&&p.age<=100&&p.height>=120&&p.height<=230&&p.weight>=35&&p.weight<=250)){toast('Check age (10–100), height (120–230 cm) and weight (35–250 kg).');return;}
    state.profile=p;setupWarnings(p);
    state.plan=generatePlan(p);state.originalPlan=JSON.parse(JSON.stringify(state.plan));
    // sync macros goal (never overwrite macro targets silently: only suggest mode)
    state.macros.cw=p.weight;state.macros.height=p.height;state.macros.age=p.age;state.macros.sex=p.sex;
    if(p.goalWeight)state.macros.gw=p.goalWeight;
    if(['fatLoss','muscleGain'].includes(p.goal))state.macros.mode=p.goal;
    if(p.goal==='recomp'||p.goal==='general'||p.goal==='health')state.macros.mode='maintenance';
    save();renderAll();
    toast(`Plan generated: ${state.plan.name}. Scroll to your week 👇`);
    $('dashboardCard').scrollIntoView({behavior:'smooth'});
  };
  $('generateBtn').onclick=doGenerate;$('regenBtn').onclick=doGenerate;
  $('restoreBtn').onclick=()=>{if(state.originalPlan){state.plan=JSON.parse(JSON.stringify(state.originalPlan));save();renderAll();toast('Original plan restored.');}else toast('No original plan yet — generate one first.');};
  $('checkEquipBtn').onclick=()=>{
    if(!state.plan)return toast('Generate a plan first.');
    const bad=[];
    state.plan.days.forEach((d,di)=>d.exercises.forEach((item,ei)=>{const e=exById(item.exId);if(e&&!equipOK(e))bad.push({di,ei,e});}));
    if(!bad.length)return toast('✅ Every exercise matches your selected equipment.');
    openModal(`<h2>${bad.length} incompatible exercise(s)</h2><p class="muted">These need equipment you haven't selected. Swap each one — the rest of your plan stays untouched.</p>`+
      bad.map(b=>`<div class="alt-row"><div><b>${esc(b.e.name)}</b><div class="ex-meta">${esc(state.plan.days[b.di].name)} · needs ${esc(equipLabel(b.e))}</div></div>
      <button class="btn small primary" onclick="closeModal();openReplace(${b.di},${b.ei})">Find replacement</button></div>`).join(''));
  };
  $('saveProgramBtn').onclick=()=>{if(!state.plan)return toast('Generate a plan first.');
    state.programs.push(JSON.parse(JSON.stringify(state.plan)));save();renderPrograms();toast('Program saved. You can keep multiple programs and switch any time.');};
  $('exportBtn').onclick=()=>{
    if(!state.plan)return toast('Generate a plan first.');
    const blob=new Blob([JSON.stringify({exported:new Date().toISOString(),profile:state.profile,equipment:state.equipment,plan:state.plan,history:state.history,macros:state.macros},null,2)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ai-personal-trainer-plan.json';a.click();URL.revokeObjectURL(a.href);};
  $('printBtn').onclick=()=>window.print();
  ['libSearch','libMuscle','libCategory','libMineOnly','libFavOnly'].forEach(id=>$(id).addEventListener('input',renderLibrary));
  $('customAddBtn').onclick=()=>{
    const name=$('customName').value.trim();if(!name)return toast('Give your custom exercise a name.');
    state.custom.push({id:'custom-'+uid(),name,primary:[$('customMuscle').value],secondary:[],pattern:'horizontal-push',
      equipment:[$('customEquip').value],difficulty:'intermediate',category:'strength',contra:[],
      begin:'Set up in a stable, comfortable starting position.',movement:'Move through a controlled, pain-free range of motion.',
      end:'Finish under control without slamming joints.',breathing:'Exhale on effort, inhale on the return.',
      mistakes:['Rushing reps','Using momentum'],safety:'Stop if you feel sharp pain; progress load gradually.',cues:['Control the lowering phase','Full range you own']});
    save();renderLibrary();toast(`Custom exercise "${name}" added to your library.`);};
  $('progExercise').addEventListener('change',drawStrength);
  $('coachSend').onclick=()=>{const v=$('coachInput').value.trim();if(v){askCoach(v);$('coachInput').value='';}};
  $('coachInput').addEventListener('keydown',e=>{if(e.key==='Enter')$('coachSend').click();});
  document.querySelectorAll('#macroModeGroup .seg').forEach(b=>b.onclick=()=>{state.macros.mode=b.dataset.mmode;
    if(b.dataset.mmode==='maintenance')state.macros.gw=state.macros.cw;
    if(b.dataset.mmode==='muscleGain'&&state.macros.gw<=state.macros.cw)state.macros.gw=state.macros.cw+5;
    if(b.dataset.mmode==='fatLoss'&&state.macros.gw>state.macros.cw)state.macros.gw=Math.max(35,state.macros.cw-5);
    save();renderMacros();});
  [['mCw','cw'],['mGw','gw'],['mHeight','height']].forEach(([id,key])=>$(id).addEventListener('input',e=>{state.macros[key]=+e.target.value||state.macros[key];save();renderMacros();}));

  $('stepsSaveBtn').onclick=()=>{const v=+$('stepsInput').value;if(!(v>=0&&v<=100000))return toast('Enter steps between 0 and 100,000.');
    state.stepsLog=state.stepsLog||{};state.stepsLog[todayKey()]=Math.round(v);save();renderProgress();
    toast(v>=stepTarget()?'🎉 Step goal reached!':'Steps saved.');};
  $('actSaveBtn').onclick=()=>{const e=logActivity($('actType').value,+$('actDuration').value,+$('actDistance').value||null,$('actIntensity').value,'manual');
    toast(e?`Logged ${e.name}: ${e.durationMin} min, ~${e.calories} kcal 💪`:'Enter a duration in minutes.');};
  $('gpsStartBtn').onclick=()=>{
    if(!navigator.geolocation)return toast('GPS not available in this browser.');
    gpsSession={start:Date.now(),distanceKm:0,last:null,watchId:null};
    $('gpsStartBtn').disabled=true;$('gpsStopBtn').disabled=false;
    $('gpsStatus').textContent='Recording… keep this page open. Waiting for GPS fix.';
    gpsSession.watchId=navigator.geolocation.watchPosition(pos=>{
      const pt={lat:pos.coords.latitude,lon:pos.coords.longitude};
      if(gpsSession.last&&pos.coords.accuracy<50){const d=haversineKm(gpsSession.last,pt);if(d>0.003&&d<0.5)gpsSession.distanceKm+=d;}
      gpsSession.last=pt;
      const mins=Math.round((Date.now()-gpsSession.start)/6000)/10;
      $('gpsStatus').textContent=`Recording: ${mins} min · ${gpsSession.distanceKm.toFixed(2)} km${gpsSession.distanceKm>0.05?` · pace ${(mins/gpsSession.distanceKm).toFixed(1)} min/km`:''}`;
    },err=>{$('gpsStatus').textContent='GPS error: '+err.message+' — check location permission.';},
    {enableHighAccuracy:true,maximumAge:5000,timeout:20000});};
  $('gpsStopBtn').onclick=()=>{
    if(!gpsSession)return;
    if(gpsSession.watchId!=null)navigator.geolocation.clearWatch(gpsSession.watchId);
    const mins=Math.max(1,Math.round((Date.now()-gpsSession.start)/60000));
    const e=logActivity($('actType').value,mins,gpsSession.distanceKm||null,$('actIntensity').value,'gps');
    gpsSession=null;$('gpsStartBtn').disabled=false;$('gpsStopBtn').disabled=true;
    $('gpsStatus').textContent='Not recording.';
    toast(e?`GPS session saved: ${e.name}, ${e.durationMin} min, ${e.distanceKm||0} km, ~${e.calories} kcal 🎉`:'Session too short to save.');};
  // theme + install + SW
  const applyTheme=t=>{document.documentElement.dataset.theme=t;$('themeToggle').textContent=t==='dark'?'☀️':'🌙';localStorage.setItem('dmc_theme',t);};
  $('themeToggle').onclick=()=>applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
  applyTheme(localStorage.getItem('dmc_theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
  let deferred;addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('installBtn').classList.remove('hidden');});
  $('installBtn').onclick=async()=>{if(deferred){deferred.prompt();await deferred.userChoice;deferred=null;$('installBtn').classList.add('hidden');}};
  if('serviceWorker' in navigator)navigator.serviceWorker.register('service-worker.js',{updateViaCache:'none'}).then(r=>r.update()).catch(e=>console.warn('SW',e));if(false)navigator.serviceWorker.register('service-worker.js').catch(e=>console.warn('SW',e));
  const hk=new URLSearchParams(location.hash.slice(1)).get('healthkey');
  if(hk){localStorage.setItem('apt_health_key',hk);history.replaceState(null,'',location.pathname+location.search);setTimeout(()=>toast('❤️ Health sync connected — your steps, sleep and body metrics will auto-update.'),600);}
  if(state.profile)setupWarnings(state.profile);
  renderAll();
  runAcceptanceTests();
  renderAll(); // restore UI after tests touched state
  window.__aptReady=true;
  healthSyncNow(false);
}
document.addEventListener('DOMContentLoaded',init);
