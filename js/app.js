'use strict';
/* WriteRaft: local-only Past, Present and Future Authoring system.
   No network calls. Data lives in localStorage on this device. */
const KEY = 'self-authoring-v1';
const stage1 = [
  ['better','1.1 One Thing You Could Do Better','If you could choose only one thing that you could do better, what would it be?',2],
  ['learn','1.2 Things to Learn About','What would you like to learn more about, in the next six months? Two years? Five years?',2],
  ['habits','1.3 Improve Your Habits','What habits would you like to improve? At school? At work? With friends and family? For your health? With regards to smoking, alcohol or drug use?',2],
  ['social','1.4 Your Social Life in the Future','Friends and associates are an important part of a meaningful, productive life. Describe your ideal social life, and the friends and connections you might want to make.',2],
  ['leisure','1.5 Your Leisure Activity in the Future','Describe what your leisure life would be like if it was set up to be genuinely productive and enjoyable, outside work, family and school obligations.',2],
  ['family','1.6 Your Family Life in the Future','Describe your ideal family life. Parents and siblings, a partner, children, or all of these. What kind of partner would be good for you? How could you improve family relationships?',2],
  ['career','1.7 Your Career in the Future','Where do you want to be in six months? Two years? Five years? Why? What are you trying to accomplish in school or work?',2],
  ['qualities','1.8 Qualities You Admire','Think about the two or three people you most admire. Who are they? Which qualities do they possess that you wish you had?',2]
];
const strategize = [
  ['motives','Evaluating Your Motives','Do you truly believe pursuing this goal is important? Would you feel ashamed, guilty or anxious if you did not? Do you want it personally, or to please someone else? Is it enjoyable or stimulating? Is it part of a deeply felt personal dream? Write your reasons.'],
  ['impact','Broad Personal and Social Impact','How would disciplined success change how you see yourself, other parts of your life, and how others perceive you? How would it affect people around you, and what broader social impact might it have?'],
  ['strategies','Detailed Strategies','What concrete daily or weekly things will you do? Specify when, how often, and where. Think about the sub-goals and behaviours this goal is built upon.'],
  ['obstacles','Obstacles and Solutions','What obstacles might stand in your way, in yourself, other people, or your environment? How might you interfere with your own plans, and how will you prevent that? What are your alternative plans?'],
  ['monitoring','Monitoring Progress','When would you like to achieve this goal? What evidence will show progress? How often will you monitor yourself? How will life have to change, measurably, for you to feel satisfied, without pushing too hard or being too easy on yourself?']
];

const PRESENT_DOMAINS=[
  ['extraversion','Extraversion / Introversion','How you meet people, attention, energy and solitude.'],
  ['openness','Openness / Traditionalism','How you meet ideas, imagination, novelty and tradition.'],
  ['conscientiousness','Conscientiousness / Carelessness','How you meet order, work, plans and responsibility.'],
  ['stability','Emotional Stability / Low Stress Tolerance','How you meet fear, anger, shame, risk and pressure.'],
  ['agreeableness','Agreeableness / Assertiveness','How you meet other people, conflict, trust and your own interests.']
];
const PRESENT_TRAITS={"virtues":{"extraversion":["I bring energy to a party","I feel at ease around people","Starting conversations comes easily to me","I talk with many kinds of people socially","Being noticed does not trouble me","Making friends is easy for me","I can lead when a group needs direction","I know how to hold people's interest","Company usually relaxes me","I handle social situations well","I am often cheerful","I can make people laugh","New chances excite me","People enjoy being around me","I like inviting others to join me","I listen well","I do not take over conversations","I am seldom too loud","I do not spend on impulse","I do not overdo parties or socialising","I do not chase attention","I do not make every talk about myself","I am not grandiose or arrogant","Solitude suits me","Nature restores me","I do not constantly need novelty","I rarely act impulsively","I do not need the spotlight","I let others shine","I think before acting"],"openness":["Ideas come to me easily","I grasp things quickly","I can work with lots of information","I raise the level of a conversation","I catch on fast","My vocabulary is rich","Philosophical questions draw me","My imagination is vivid","Creativity is part of who I am","I produce strong ideas","Learning is constant for me","I reflect on things deeply","I have an entrepreneurial streak","I understand myself and others well","I notice new possibilities","Proven ways earn my trust","I am sensible and grounded","Fads do not move me","I respect legitimate authority","Tradition and custom have value to me","I do not change things just for change","Strange thoughts rarely unsettle me","My moral beliefs are steady","I avoid needless disruption","Family approval matters to me","I do not needlessly defy elders or culture","I am down to earth","I am not flighty","Foolish fashions do not attract me","I resist reckless ideas"],"conscientiousness":["I prepare in advance","I can focus for long stretches","I work with precision","I finish things thoroughly","Plans guide my work","Efficiency matters to me","I handle chores promptly","Hard work has paid off for me","Order and routine help me","I make plans and keep them","Details get my attention","People can rely on me","I arrive on time or early","Goals organise my effort","My word means something","I can relax and go with the flow","Spontaneity is easy for me","I am not judgemental","My expectations stay realistic","Perfectionism does not rule me","I do not need total control","I do not force rigid rules on others","Changed plans do not ruin my day","I can live in the moment","Work does not consume every thought","Disorder rarely bothers me","I do enough, not endless extra","I am not overly tense","I adapt when things shift","Small details do not trap me"],"stability":["I accept my appearance as it is","Offence does not come easily to me","My emotions stay under my control","New people and places do not frighten me","Fear rarely stops me acting","I am usually relaxed","I settle quickly after upset","Problems stay in proportion for me","I rarely complain","Irritation and anger are uncommon for me","Stress rarely becomes extreme anxiety","Shame and embarrassment are rare for me","Low moods seldom take over","Hurt feelings pass quickly","Disturbance does not linger","I avoid needless danger","I am rarely careless about risk","Healthy shame keeps me from repeating folly","Safety comes first for me","I watch what I eat","I notice risks others miss","I protect small children carefully","I seek medical help when needed","I am careful sexually","Caution is natural to me","I do not rush into unsafe situations","Anxiety has sometimes kept me safe","I judge risk well","I avoid dangerous people and places","I trust what I know"],"agreeableness":["I trust people","People interest me","I get along with nearly everyone","I feel what others feel","Compassion comes naturally to me","Teamwork suits me","I ask after others sincerely","I know how to comfort people","Children bring me joy","Others relax around me","I sympathise readily","I help make peace","I make time for others","Care for people is real in me","Loyalty defines my friendships","I stand up for myself","Emotional pressure does not sway me easily","I see through false kindness","Scepticism protects me","I do not play the martyr","Betrayal is not easily forgiven by me","I notice manipulation","Naivety is not my weakness","I know malevolence exists","Promises do not fool me easily","Trust is earned with me","People rarely exploit me","I confront when necessary","I can be firm when circumstances require it","I look for proof before trusting"]},"faults":{"extraversion":["I sometimes act before thinking","My voice can get too loud","Spending can run away from me","Truth gets stretched by me at times","I can dominate a conversation","Being alone is hard for me","Listening needs work in me","Fun and excitement can take too much time","Attention can centre on me too much","Quieter people may not get space with me","I try too hard to be noticed","Drama can take over in me","Approval matters too much to me","Grandiose thoughts visit me","I talk about myself too much","Company can make me uneasy","I hide in the background","I say too little","Isolation costs me opportunities","Strangers make me quiet","Approaching people is hard for me","Laughter and fun come rarely","Feelings stay bottled up in me","Privacy can become secrecy in me","I wait for others to lead","Social time drains me","Enthusiasm is low in me","Social skill needs building in me","Starting conversations is difficult for me","My social circle is too small"],"openness":["Too many pursuits compete in me","Interest in everything clouds my focus","Planning ahead is hard because everything interests me","Radical ideas can attract me before testing","Meaning appears to me where none may exist","Topics jump around when I talk","Seeing every side makes decisions hard","Creative interests crowd out practical work","Ideas can possess me","Daydreaming takes too much time","Thoughts multiply faster than I can use them","Strange experiences have frightened me","Identity has felt unclear to me","Connections appear too easily to me","Curiosity has led me into foolish acts","My competence is too narrow","Abstract ideas bore me","Serious fiction does not draw me","Films and plays rarely interest me","Imagination feels weak in me","Change does not attract me","Creative work does not involve me","Challenging reading is avoided by me","Art leaves me cold","New experiences are seldom sought by me","Complex people are avoided by me","Deep questions do not hold me","Starting projects is unlikely for me","Creative people seem strange to me","Learned routines are repeated by me without question"],"conscientiousness":["Perfectionism grips me","Details hide the bigger picture from me","Perfect order feels necessary to me","Breaking rules is hard even when needed","Everything must be planned by me","Routine changes upset me strongly","Lateness feels intolerable to me","Relaxing feels unproductive to me","Judgement comes quickly from me","Misplacing things angers me at myself","Projects continue past usefulness with me","Flawlessness feels required of me","Failure feels always my fault","Imperfect or quick finishes are hard for me","Contempt for others and myself visits me","Work gets done halfway by me","Tidying is neglected by me","Starting work is hard for me","Mess follows me","Belongings get left around by me","Screens waste my time despite deadlines","Ambition feels absent in me","Duties get neglected by me","Excuses come often from me","Procrastination is frequent in me","Time gets wasted by me","Truth bends when I want out of obligations","Motivation often fails me","Clear goals are few in me","Sleep and eating lack routine in me"],"stability":["Fear is absent where it should warn me","Inattention has put me in danger","More shame might have stopped foolish acts","Serious things fail to bother me","Easygoing becomes careless in me","More worry might improve my choices","Mistakes teach me too slowly","Careless acts bring too little guilt in me","Problems receive too little concern from me","Future costs and dangers get ignored by me","Calm becomes complacency in me","Optimism runs too high in me","Criticism barely moves me","Needless risks attract me","Negative feedback teaches me too little","Upset comes easily to me","Irritation and anger flare often in me","Mood swings destabilise me","Self-consciousness harms me","Small things blow up in me","Body shame troubles me","Hurt feelings come often","New company makes me feel inadequate","Fear and anxiety hold me too much","Comparison leaves me feeling lesser","Stress overwhelms me easily","Complaints come readily from me","Calming down is hard for me","Fear stops me doing what I want","Low mood and gloom visit often"],"agreeableness":["Necessary conflict is avoided by me","Excuses get made by me for others","Negotiating for myself is weak in me","My feelings get sacrificed for others","Bottled feelings turn resentful in me","Sentimentality runs too strong in me","Politeness becomes self-erasure in me","Undeserving people receive my pity","Conflict leaves me upset too long","More competitiveness would help me","Others can dominate me","Mean people leave me unsure how to respond","Trust comes too easily from me","People seem basically good to me despite evidence","Loyalty goes too far in me","Temper flares hot in me","Others' feelings leave me indifferent","Others' problems do not interest me","Motives look suspicious to me too often","Charm gets used by me to get my way","Cold detachment appears when others hurt","Criticism comes too readily from me","Gratitude is rarely shown by me","Vengeance appeals to me","Manipulation for gain tempts me","Helping others is infrequent in me","Insults come from me","Aggression and domination appear in me","My interests come first too often","Cooperation needs work in me"]}};

let state = load();
let stepIndex = Math.min(state.step || 0, 999);
let timer = null, timerLeft = 0;
let previousDestinyPct = null;
let lastRenderedStepId = null;
let editingReviewIndex = null;
let completionReturnFocus = null;
let searchReturnFocus = null;
let bannerSignature = '';
const BACKUP_KEY = 'self-authoring-last-backup';
const BACKUP_DISMISS_KEY = 'self-authoring-backup-dismissed';
const UNDO_KEY = 'self-authoring-undo';

function blankExperience(){ return {title:'',description:'',impact:'',critical:false,origins:'',effects:''}; }
function blankPast(){ return {epochs:Array.from({length:7},()=>({title:'',experiences:Array.from({length:6},blankExperience)}))}; }
function normalizePast(past){
  const clean=blankPast();
  if(!past || !Array.isArray(past.epochs)) return clean;
  clean.epochs.forEach((epoch,i)=>{
    const source=past.epochs[i]||{};
    epoch.title=typeof source.title==='string'?source.title:'';
    epoch.experiences.forEach((experience,j)=>{
      const item=(Array.isArray(source.experiences)?source.experiences[j]:null)||{};
      ['title','description','impact','origins','effects'].forEach(key=>{ experience[key]=typeof item[key]==='string'?item[key]:''; });
      experience.critical=item.critical===true;
    });
  });
  let criticalCount=0;
  clean.epochs.forEach(epoch=>epoch.experiences.forEach(experience=>{
    if(experience.critical){ criticalCount++; if(criticalCount>10) experience.critical=false; }
  }));
  return clean;
}
function normalizeState(saved){
  const clean=blank();
  if(saved&&typeof saved==='object'){
    if(saved.answers&&typeof saved.answers==='object'&&!Array.isArray(saved.answers)){
      Object.entries(saved.answers).forEach(([key,value])=>{
        if(key==='__proto__'||key==='constructor'||key==='prototype') return;
        if(typeof value==='string') clean.answers[key]=value;
      });
    }
    clean.planTitle=typeof saved.planTitle==='string'?saved.planTitle:'';
    clean.planDescription=typeof saved.planDescription==='string'?saved.planDescription:'';
    clean.step=Number.isFinite(saved.step)?saved.step:0;
    clean.stepId=typeof saved.stepId==='string'?saved.stepId:null;
    clean.updated=typeof saved.updated==='string'?saved.updated:null;
  }
  clean.goals=Array.from({length:8},(_,i)=>{
    const goal=saved&&Array.isArray(saved.goals)?saved.goals[i]:null;
    return {title:goal&&typeof goal.title==='string'?goal.title:'',description:goal&&typeof goal.description==='string'?goal.description:''};
  });
  const orderValid=Array.isArray(saved&&saved.order)&&saved.order.length===8&&new Set(saved.order).size===8&&saved.order.every(n=>Number.isInteger(n)&&n>=0&&n<8);
  clean.order=orderValid?saved.order.slice():[0,1,2,3,4,5,6,7];
  clean.past=normalizePast(saved&&saved.past);
  clean.present=normalizePresent(saved&&saved.present);
  clean.review=normalizeReview(saved&&saved.review);
  clean.achievements=normalizeAchievements(saved&&saved.achievements);
  return clean;
}
function blankPresentModule(){ return {selected:{extraversion:[],openness:[],conscientiousness:[],stability:[],agreeableness:[]},final:[],order:[],writing:{}}; }
function blankPresent(){ return {virtues:blankPresentModule(),faults:blankPresentModule()}; }
function traitId(moduleName,domain,index){ return moduleName+':'+domain+':'+index; }
function traitLabel(id){
  const parts=String(id||'').split(':');
  const list=PRESENT_TRAITS[parts[0]]&&PRESENT_TRAITS[parts[0]][parts[1]];
  return list&&list[+parts[2]]?list[+parts[2]]:id;
}
function traitDomainLabel(id){
  const domain=String(id||'').split(':')[1];
  const found=PRESENT_DOMAINS.find(item=>item[0]===domain);
  return found?found[1]:domain;
}
function normalizePresentModule(moduleName,source){
  const clean=blankPresentModule();
  if(!source||typeof source!=='object') return clean;
  PRESENT_DOMAINS.forEach(([domain])=>{
    const values=source.selected&&Array.isArray(source.selected[domain])?source.selected[domain]:[];
    clean.selected[domain]=[...new Set(values.map(Number).filter(index=>Number.isInteger(index)&&index>=0&&index<PRESENT_TRAITS[moduleName][domain].length))].slice(0,10);
  });
  const pool=new Set();
  PRESENT_DOMAINS.forEach(([domain])=>clean.selected[domain].forEach(index=>pool.add(traitId(moduleName,domain,index))));
  clean.final=[...new Set(Array.isArray(source.final)?source.final:[])].filter(id=>pool.has(id));
  clean.order=[...new Set(Array.isArray(source.order)?source.order:[])].filter(id=>clean.final.includes(id));
  clean.final.forEach(id=>{ if(!clean.order.includes(id)) clean.order.push(id); });
  if(source.writing&&typeof source.writing==='object'){
    Object.entries(source.writing).forEach(([id,value])=>{
      const parts=id.split(':');
      if(parts[0]!==moduleName||!PRESENT_TRAITS[moduleName][parts[1]]||!PRESENT_TRAITS[moduleName][parts[1]][+parts[2]]) return;
      clean.writing[id]={story:value&&typeof value.story==='string'?value.story:'',alternative:value&&typeof value.alternative==='string'?value.alternative:'',guidelines:value&&typeof value.guidelines==='string'?value.guidelines:''};
    });
  }
  return clean;
}
function normalizePresent(present){
  return {virtues:normalizePresentModule('virtues',present&&present.virtues),faults:normalizePresentModule('faults',present&&present.faults)};
}

function normalizeReview(review){
  const clean={completedAt:null,entries:[]};
  if(!review||typeof review!=='object') return clean;
  clean.completedAt=typeof review.completedAt==='string'?review.completedAt:null;
  clean.entries=(Array.isArray(review.entries)?review.entries:[]).filter(entry=>entry&&typeof entry==='object').map(entry=>({
    date:typeof entry.date==='string'?entry.date:'',
    wins:typeof entry.wins==='string'?entry.wins:'',
    lessons:typeof entry.lessons==='string'?entry.lessons:'',
    next:typeof entry.next==='string'?entry.next:''
  }));
  return clean;
}
function blankAchievements(){ return {initialized:false,earned:{},externalBaseline:{backup:null,pin:false}}; }
function normalizeAchievements(source){
  const clean=blankAchievements();
  if(!source||typeof source!=='object') return clean;
  clean.initialized=source.initialized===true;
  if(source.earned&&typeof source.earned==='object'&&!Array.isArray(source.earned)){
    Object.entries(source.earned).slice(0,100).forEach(([id,date])=>{
      if(/^[a-z0-9-]+$/.test(id)&&typeof date==='string'&&!Number.isNaN(Date.parse(date))) clean.earned[id]=date;
    });
  }
  const base=source.externalBaseline&&typeof source.externalBaseline==='object'?source.externalBaseline:{};
  clean.externalBaseline.backup=typeof base.backup==='string'&&!Number.isNaN(Date.parse(base.backup))?base.backup:null;
  clean.externalBaseline.pin=base.pin===true;
  return clean;
}
function blank(){ return {answers:{}, goals:Array.from({length:8},()=>({title:'',description:''})), order:[0,1,2,3,4,5,6,7], planTitle:'', planDescription:'', past:blankPast(), present:blankPresent(), review:{completedAt:null,entries:[]}, achievements:blankAchievements(), step:0, stepId:'welcome', updated:null}; }
function load(){
  let raw=null;
  try{ raw=localStorage.getItem(KEY); }catch(e){}
  if(!raw) return blank();
  try{
    const s=JSON.parse(raw);
    if(s && s.answers && typeof s.answers==='object' && !Array.isArray(s.answers) && Array.isArray(s.goals)) return normalizeState(s);
    throw new Error('unexpected save shape');
  }catch(e){
    // Never silently destroy a save we cannot read: keep the raw copy aside.
    try{ if(!localStorage.getItem(KEY+'-corrupt-backup')) localStorage.setItem(KEY+'-corrupt-backup',raw); }catch(err){}
    return blank();
  }
}
let saveFailed=false;
function save(){
  state.step=stepIndex;
  const current=steps()[stepIndex];
  if(current) state.stepId=current.id;
  state.updated=new Date().toISOString();
  const el=document.getElementById('saveState');
  try{
    localStorage.setItem(KEY,JSON.stringify(state));
    saveFailed=false;
    if(el) el.textContent='Saved '+new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})+' on this device';
    const alertEl=document.getElementById('saveAlert'); if(alertEl) alertEl.textContent='';
  }catch(e){
    if(el) el.textContent='Warning: could not save on this device. Export a backup JSON now.';
    const alertEl=document.getElementById('saveAlert'); if(alertEl&&!saveFailed) alertEl.textContent='Warning: your writing could not be saved on this device. Export a backup JSON now.';
    if(!saveFailed){ saveFailed=true; alert('Your writing could not be saved on this device. Storage may be full or blocked. Export a backup JSON from the report page to keep your writing safe.'); }
  }
  if(typeof scheduleAchievementCheck==='function') scheduleAchievementCheck();
}
function stateWritingChars(s){
  let total=0;
  const walk=v=>{
    if(typeof v==='string') total+=v.trim().length;
    else if(Array.isArray(v)) v.forEach(walk);
    else if(v&&typeof v==='object') Object.keys(v).forEach(k=>{ if(k!=='updated'&&k!=='stepId') walk(v[k]); });
  };
  if(s){ walk(s.answers); walk(s.past); walk(s.present); walk(s.review); walk(s.goals); walk(s.planTitle); walk(s.planDescription); }
  return total;
}
function pastExperiences(){
  const items=[];
  state.past.epochs.forEach((epoch,epochIndex)=>epoch.experiences.forEach((experience,experienceIndex)=>{
    if(experience.title.trim()||experience.description.trim()) items.push({epoch,epochIndex,experience,experienceIndex});
  }));
  return items;
}
function criticalExperiences(){ return pastExperiences().filter(item=>item.experience.critical).slice(0,10); }
function pastWords(){
  let total=0;
  state.past.epochs.forEach(epoch=>{
    total+=words(epoch.title);
    epoch.experiences.forEach(experience=>{ ['title','description','impact','origins','effects'].forEach(key=>{ total+=words(experience[key]); }); });
  });
  return total;
}
function pastProgress(){
  const epochsDone=state.past.epochs.filter(epoch=>epoch.title.trim()).length;
  const experiences=pastExperiences();
  const described=experiences.filter(item=>item.experience.title.trim()&&words(item.experience.description)>=10).length;
  const impacts=experiences.filter(item=>words(item.experience.impact)>=10).length;
  const critical=criticalExperiences();
  const analysis=critical.reduce((sum,item)=>sum+(words(item.experience.origins)>=10?1:0)+(words(item.experience.effects)>=10?1:0),0);
  const fraction=(epochsDone/7)*0.15+(Math.min(described,28)/28)*0.3+(described?Math.min(impacts,described)/described:0)*0.25+(analysis/20)*0.3;
  return {epochsDone,described,impacts,critical:critical.length,analysis,fraction};
}
function esc(s){ return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
/* Button icons: inline SVG, one style everywhere.
   HCI: recognition over recall (icon plus visible label), consistency
   (same size, stroke and label position), natural mapping (icon matches
   function and direction). Hover tooltips remain on every button. */
const ICON_PATHS={
  list:'<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
  import:'<path d="M12 3v10"/><path d="m7 9 5 5 5-5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  export:'<path d="M12 13V3"/><path d="m7 7 5-5 5 5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  print:'<path d="M7 8V3h10v5"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 13h10v8H7z"/>',
  prev:'<path d="M20 12H5"/><path d="m11 6-6 6 6 6"/>',
  next:'<path d="M4 12h15"/><path d="m13 6 6 6-6 6"/>',
  flag:'<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>',
  play:'<path d="M7 4.5v15l13-7.5z"/>',
  pause:'<path d="M8 5v14M16 5v14"/>',
  reset:'<path d="M3 12a9 9 0 1 0 2.6-6.4"/><path d="M3 4v5h5"/>',
  chevronUp:'<path d="m5 15 7-7 7 7"/>',
  chevronDown:'<path d="m5 9 7 7 7-7"/>',
  external:'<path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
  save:'<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h8V4"/><path d="M8 20v-7h8v7"/>',
  check:'<path d="m4 12.5 5 5L20 6.5"/>',
  edit:'<path d="M16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1 1-4z"/><path d="m14.5 6.5 3 3"/>',
  trash:'<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v6M14 11v6"/>',
  undo:'<path d="M8 5 4 9l4 4"/><path d="M4 9h9a7 7 0 0 1 0 14h-3"/>',
  close:'<path d="M6 6l12 12M18 6 6 18"/>',
  file:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/>',
  braces:'<path d="M8 4c-2 0-3 1-3 3v3c0 1.2-.8 2-2 2 1.2 0 2 .8 2 2v3c0 2 1 3 3 3"/><path d="M16 4c2 0 3 1 3 3v3c0 1.2.8 2 2 2-1.2 0-2 .8-2 2v3c0 2-1 3-3 3"/>',
  markdown:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 17v-6l2.5 3L15 11v6"/>',
  calendar:'<rect x="4" y="6" width="16" height="15" rx="2"/><path d="M4 11h16M8 3v5M16 3v5"/><path d="m9 16 2 2 4-4"/>',
  palette:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18c1.2 0 2-1 1.6-2.1-.3-1 .5-1.9 1.6-1.9H17a4 4 0 0 0 4-4c0-5-4-10-9-10z"/><path d="M7.5 10h.01M12 7.5h.01M16.5 10h.01"/>',
  contrast:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor" stroke="none"/>',
  text:'<path d="M5 20 12 4l7 16"/><path d="M8.2 14h7.6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/>',
  page:'<path d="M6 3h9l3 3v15H6z"/><path d="M9 9h6M9 13h6M9 17h4"/>',
  speaker:'<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/>',
  speakerOff:'<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="m16 9 6 6M22 9l-6 6"/>',
  more:'<circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/>',
  lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><path d="M12 15v2"/>'
};
function iconSvg(name){
  const path=ICON_PATHS[name]||ICON_PATHS.page;
  return '<svg class="btn-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+path+'</svg>';
}
function iconForButton(el){
  const id=el.id||'';
  const byId={indexBtn:'list',searchBtn:'search',importTopBtn:'import',importBtn:'import',exportBtn:'export',printBtn:'print',prevBtn:'prev',nextBtn:'next',timerStart:'play',timerReset:'reset',resetBtn:'trash',saveReviewBtn:'save',completionReview:'calendar',completionExport:'export',completionClose:'close',searchClose:'close',undoBtn:'undo',undoDismiss:'close',cancelReviewEdit:'close',bannerExportBackup:'braces',bannerDismissBackup:'clock',soundBtn:'speaker',pinSettingsBtn:'lock',lockBtn:'lock',moreBtn:'more',pinUnlockBtn:'lock',pinSaveBtn:'lock',pinRemoveBtn:'trash',pinLockNowBtn:'lock',pinSettingsClose:'close',achievementsBtn:'star',achievementsClose:'close',achievementBannerClose:'close'};
  if(byId[id]) return byId[id];
  if(el.dataset){
    if(el.dataset.loadVideo!==undefined) return 'play';
    if(el.hasAttribute&&el.hasAttribute('data-go-review')) return 'calendar';
    if(el.dataset.editReview!==undefined) return 'edit';
    if(el.dataset.deleteReview!==undefined) return 'trash';
    if(el.dataset.searchStep!==undefined) return 'search';
    if(el.dataset.step!==undefined) return 'page';
    const move=el.dataset.move||el.dataset.presentMove;
    if(move) return move==='-1'?'chevronUp':'chevronDown';
  }
  const onclick=el.getAttribute&&el.getAttribute('onclick')||'';
  if(/exportPdf/.test(onclick)) return 'file';
  if(/exportJson/.test(onclick)) return 'braces';
  if(/exportMarkdown/.test(onclick)) return 'markdown';
  if(/window\.print/.test(onclick)) return 'print';
  const href=el.getAttribute&&el.getAttribute('href')||'';
  if(/youtube\.com\/watch/.test(href)) return 'external';
  const text=(el.textContent||'').trim();
  if(text==='Finish') return 'flag';
  if(/Watch on YouTube/.test(text)) return 'external';
  if(/Export PDF/.test(text)) return 'file';
  if(/Export.*JSON|Export backup/.test(text)) return 'braces';
  if(/Export/.test(text)) return 'export';
  if(text==='Print') return 'print';
  if(/Delete/.test(text)) return 'trash';
  if(/Edit/.test(text)) return 'edit';
  if(/Save/.test(text)) return 'save';
  if(/Cancel|Dismiss|Close/.test(text)) return 'close';
  if(/Remind/.test(text)) return 'clock';
  if(/weekly review/i.test(text)) return 'calendar';
  return 'page';
}
function setButtonLabel(el,label,iconName){
  if(!el) return;
  const name=iconName||iconForButton(el);
  el.dataset.icon=name;
  el.innerHTML=iconSvg(name)+'<span class="btn-label">'+esc(label)+'</span>';
  if(el.id==='nextBtn'||el.id==='prevBtn') el.setAttribute('aria-label',label);
}
function decorateButtons(root){
  const scope=root||document;
  if(!scope.querySelectorAll) return;
  scope.querySelectorAll('button, a.btn').forEach(el=>{
    if(el.querySelector(':scope > .btn-icon')) return;
    if(el.classList.contains('search-result')){
      const strong=el.querySelector('strong');
      const span=el.querySelector('span');
      el.innerHTML=iconSvg('search')+'<span class="search-result-body">'+(strong?strong.outerHTML:'')+(span?span.outerHTML:'')+'</span>';
      el.dataset.icon='search';
      return;
    }
    if(el.classList.contains('icon-btn')){
      const move=el.dataset.move||el.dataset.presentMove;
      const name=move==='-1'?'chevronUp':'chevronDown';
      el.dataset.icon=name;
      el.innerHTML=iconSvg(name)+'<span class="visually-hidden">'+(name==='chevronUp'?'Move up':'Move down')+'</span>';
      return;
    }
    if(el.dataset&&el.dataset.step!==undefined){
      const label=el.textContent.trim();
      el.dataset.icon='page';
      el.innerHTML=iconSvg('page')+'<span class="btn-label">'+esc(label)+'</span>';
      return;
    }
    const label=el.textContent.trim().replace(/\s+/g,' ');
    if(!label) return;
    setButtonLabel(el,label);
  });
  scope.querySelectorAll('.picker-label[data-icon]').forEach(el=>{
    if(el.querySelector('.btn-icon')) return;
    el.innerHTML=iconSvg(el.dataset.icon)+'<span class="btn-label">'+esc(el.textContent.trim())+'</span>';
  });
}

/* UI sounds: synthesised with WebAudio, no audio files.
   HCI: sound confirms the action and its direction, never decorates.
   No typing, hover, scroll or autosave sounds. Very low gain, short
   soft sine and triangle tones from one pentatonic family.
   Default on, except a first visit with prefers-reduced-motion starts
   off. The header Sound toggle is the saved preference either way.
   AudioContext is created or resumed only after a user gesture. */
const SOUND_KEY='self-authoring-sound';
const SOUND_NOTES={
  tick:[[440,0,.055,.030,'sine']],
  next:[[440,0,.07,.032,'sine'],[587.33,.055,.09,.032,'sine']],
  prev:[[587.33,0,.07,.030,'sine'],[440,.055,.09,.030,'sine']],
  indexOpen:[[392,0,.09,.026,'sine',523.25]],
  indexClose:[[523.25,0,.09,.024,'sine',392]],
  jump:[[523.25,0,.06,.028,'sine'],[659.25,.05,.08,.028,'sine']],
  searchOpen:[[659.25,0,.07,.026,'sine'],[783.99,.06,.08,.024,'sine']],
  searchSelect:[[587.33,0,.06,.028,'sine'],[783.99,.05,.09,.028,'sine']],
  selectOn:[[523.25,0,.06,.030,'sine'],[659.25,.045,.08,.030,'sine']],
  selectOff:[[659.25,0,.06,.024,'sine'],[523.25,.045,.08,.024,'sine']],
  rankUp:[[440,0,.06,.030,'triangle'],[659.25,.05,.08,.030,'triangle']],
  rankDown:[[659.25,0,.06,.028,'triangle'],[440,.05,.08,.028,'triangle']],
  timerStart:[[392,0,.07,.030,'sine'],[587.33,.06,.10,.030,'sine']],
  timerPause:[[587.33,0,.07,.026,'sine'],[392,.06,.10,.026,'sine']],
  timerReset:[[440,0,.09,.026,'triangle']],
  timerDone:[[587.33,0,.16,.034,'sine'],[783.99,.14,.18,.034,'sine'],[880,.30,.30,.030,'sine']],
  success:[[523.25,0,.07,.030,'sine'],[659.25,.06,.08,.030,'sine'],[783.99,.12,.11,.028,'sine']],
  exportDone:[[440,0,.07,.030,'sine'],[659.25,.06,.10,.030,'sine']],
  error:[[196,0,.14,.030,'triangle'],[185,.10,.16,.026,'triangle']],
  warning:[[261.63,0,.11,.030,'triangle'],[246.94,.09,.13,.026,'triangle']],
  cancel:[[392,0,.08,.022,'sine']],
  undo:[[392,0,.07,.030,'sine'],[523.25,.06,.10,.030,'sine']],
  completion:[[392,0,.14,.032,'sine'],[523.25,.13,.14,.032,'sine'],[659.25,.26,.15,.032,'sine'],[783.99,.39,.17,.030,'sine'],[1046.5,.54,.30,.026,'sine']],
  toggleOn:[[523.25,0,.06,.030,'sine'],[783.99,.055,.10,.030,'sine']],
  milestone:[[659.25,0,.09,.028,'sine'],[880,.08,.14,.026,'sine']],
  lock:[[523.25,0,.07,.026,'sine'],[392,.06,.10,.026,'sine']],
  unlock:[[392,0,.07,.026,'sine'],[587.33,.06,.10,.026,'sine']]
};
/* Achievement sounds: family sets pitch, tier sets length. */
(function(){
  const families={past:392,present:523.25,future:440,living:587.33,vault:349.23,depth:329.63,mythic:392};
  const steps=[1,1.25,1.5,2,2.5];
  Object.entries(families).forEach(([family,base])=>{
    [['Bronze',1],['Silver',2],['Gold',3],['Mythic',5]].forEach(([tier,count])=>{
      SOUND_NOTES['achievement'+family[0].toUpperCase()+family.slice(1)+tier]=steps.slice(0,count).map((ratio,i)=>[base*ratio,i*.11,.16,.030,'sine']);
    });
  });
})();
let soundEnabled=(function(){
  try{
    const saved=localStorage.getItem(SOUND_KEY);
    if(saved==='on') return true;
    if(saved==='off') return false;
  }catch(e){}
  try{ if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false; }catch(e){}
  return true;
})();
let audioCtx=null, audioGesture=false, activeOscillators=0;
const lastSoundAt={};
let lastAnySoundAt=0;
let suppressDelegatedSoundUntil=0;
function noteUserGesture(){ audioGesture=true; }
document.addEventListener('pointerdown',noteUserGesture,true);
document.addEventListener('keydown',noteUserGesture,true);
function ensureAudio(){
  if(!audioGesture) return null;
  try{
    if(!audioCtx){
      const Ctor=window.AudioContext||window.webkitAudioContext;
      if(!Ctor) return null;
      audioCtx=new Ctor();
    }
    if(audioCtx.state==='suspended'&&audioCtx.resume) audioCtx.resume();
    return audioCtx;
  }catch(e){ return null; }
}
function playSound(name){
  if(!soundEnabled) return false;
  const notes=SOUND_NOTES[name];
  if(!notes) return false;
  const nowMs=Date.now();
  if(lastSoundAt[name]&&nowMs-lastSoundAt[name]<70) return false;
  if(name!=='completion'&&nowMs-lastAnySoundAt<35) return false;
  const ctx=ensureAudio();
  if(!ctx) return false;
  lastSoundAt[name]=nowMs; lastAnySoundAt=nowMs;
  try{
    const start=ctx.currentTime+0.001;
    notes.forEach(note=>{
      if(activeOscillators>=8) return;
      const freq=note[0], delay=note[1], dur=note[2], peak=note[3], type=note[4]||'sine', slideTo=note[5];
      const osc=ctx.createOscillator(), gain=ctx.createGain();
      osc.type=type;
      osc.frequency.setValueAtTime(freq,start+delay);
      if(slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo,start+delay+dur);
      gain.gain.setValueAtTime(0.0001,start+delay);
      gain.gain.exponentialRampToValueAtTime(peak,start+delay+0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001,start+delay+dur);
      osc.connect(gain); gain.connect(ctx.destination);
      activeOscillators++;
      osc.onended=()=>{ activeOscillators=Math.max(0,activeOscillators-1); try{ gain.disconnect(); }catch(e){} };
      osc.start(start+delay);
      osc.stop(start+delay+dur+0.02);
    });
    return true;
  }catch(e){ return false; }
}
function updateSoundToggle(){
  const btn=document.getElementById('soundBtn');
  if(!btn) return;
  btn.setAttribute('aria-pressed',String(soundEnabled));
  btn.setAttribute('aria-label',soundEnabled?'Sound on. Turn interface sounds off':'Sound off. Turn interface sounds on');
  btn.title=soundEnabled?'Interface sounds are on: soft confirmation for buttons and navigation. Press to turn them off.':'Interface sounds are off. Press to turn on soft button and navigation sounds.';
  setButtonLabel(btn,'Sound',soundEnabled?'speaker':'speakerOff');
}
function initSound(){
  const btn=document.getElementById('soundBtn');
  updateSoundToggle();
  if(btn) btn.onclick=()=>{
    soundEnabled=!soundEnabled;
    try{ localStorage.setItem(SOUND_KEY,soundEnabled?'on':'off'); }catch(e){}
    updateSoundToggle();
    if(soundEnabled) playSound('toggleOn');
  };
  /* Delegated mapping covers dynamic buttons. Handlers with their own
     success, error or warning sound are excluded here to avoid doubles. */
  document.addEventListener('click',event=>{
    const el=event.target&&event.target.closest?event.target.closest('button, a.btn'):null;
    if(!el||el.disabled||el.id==='soundBtn') return;
    if(Date.now()<suppressDelegatedSoundUntil) return;
    const onclick=el.getAttribute&&el.getAttribute('onclick')||'';
    if(el.id==='nextBtn') return playSound('next');
    if(el.id==='prevBtn') return playSound('prev');
    if(el.id==='indexBtn'){
      const open=el.getAttribute('aria-expanded')==='true';
      return playSound(open?'indexOpen':'indexClose');
    }
    if(el.id==='searchBtn') return playSound('searchOpen');
    if(el.id==='searchClose'||el.id==='completionClose') return playSound('cancel');
    if(el.id==='timerStart'){
      const label=(el.textContent||'').trim();
      return playSound(/Pause/.test(label)?'timerStart':'timerPause');
    }
    if(el.id==='timerReset') return playSound('timerReset');
    if(el.dataset&&el.dataset.step!==undefined) return playSound('jump');
    if(el.dataset&&el.dataset.searchStep!==undefined) return playSound('searchSelect');
    if(el.dataset&&(el.dataset.move||el.dataset.presentMove)) return; /* ranking handler plays after a real move */
    if(el.id==='resetBtn'||el.id==='saveReviewBtn'||el.id==='undoBtn'||el.id==='exportBtn'||el.id==='printBtn'||el.id==='bannerExportBackup'||el.id==='completionExport') return;
    if(el.dataset&&el.dataset.deleteReview!==undefined) return;
    if(/exportMarkdown|exportJson|exportPdf|window\.print/.test(onclick)) return;
    return playSound('tick');
  });
  document.addEventListener('change',event=>{
    const el=event.target;
    if(!el) return;
    if(el.matches&&el.matches('[data-present-trait], [data-present-final], [data-critical-epoch]')){
      playSound(el.checked?'selectOn':'selectOff');
    }else if(el.tagName==='SELECT'){
      playSound('tick');
    }
  });
}

function words(s){ return (String(s||'').trim().match(/\S+/g)||[]).length; }

function presentPool(moduleName){
  const module=state.present[moduleName], pool=[];
  PRESENT_DOMAINS.forEach(([domain])=>module.selected[domain].forEach(index=>pool.push(traitId(moduleName,domain,index))));
  return pool;
}
function presentWriting(moduleName,id){
  const module=state.present[moduleName];
  if(!module.writing[id]) module.writing[id]={story:'',alternative:'',guidelines:''};
  return module.writing[id];
}
function presentWords(){
  let total=0;
  ['virtues','faults'].forEach(moduleName=>Object.values(state.present[moduleName].writing).forEach(item=>{ total+=words(item.story)+words(item.alternative)+words(item.guidelines); }));
  return total;
}
function presentModuleProgress(moduleName){
  const module=state.present[moduleName];
  const domainsDone=PRESENT_DOMAINS.filter(([domain])=>module.selected[domain].length>=2).length;
  const finalDone=module.final.length>=6&&module.final.length<=9?1:module.final.length?0.5:0;
  const writingTotal=Math.max(module.order.length*3,1);
  const writingDone=module.order.reduce((sum,id)=>{
    const item=module.writing[id]||{};
    return sum+(words(item.story)>=20?1:0)+(words(item.alternative)>=20?1:0)+(words(item.guidelines)>=20?1:0);
  },0);
  return {domainsDone,final:module.final.length,writingDone,writingTotal:module.order.length*3,fraction:(domainsDone/5)*0.35+finalDone*0.15+(module.order.length?writingDone/writingTotal:0)*0.5};
}
function presentProgress(){
  const virtues=presentModuleProgress('virtues'), faults=presentModuleProgress('faults');
  return {virtues,faults,fraction:(virtues.fraction+faults.fraction)/2};
}


const CONTEXT_VIDEOS={
  welcome:{id:'qa9u5t3C0AI',title:'Intro to SelfAuthoring',channel:'Jordan B Peterson',duration:'8:48',why:'Start here. This explains the whole suite and why writing your past, present and future is not journaling for its own sake. It is how you find where you are, what you are made of, and where you are going.',quote:'You aren’t going to hit something unless you aim at it.',quoteSource:'Jordan B. Peterson'},
  past:{id:'dcfNwx5vfR0',title:'The Psychological Benefits of Writing About Past Trauma',channel:'Tammy Peterson',duration:'6:46',why:'Watch before Past Authoring if old memories still carry charge. The point is not to relive them. It is to understand them well enough that they stop running you.',quote:'There’s only one reason you remember the past: to be prepared for the future.',quoteSource:'Jordan B. Peterson'},
  present:{id:'w4jiLIzTAa0',title:'Overcome anxiety: Articulate your rationale, quell your doubts',channel:'Big Think',duration:'4:55',why:'This connects all three parts: learn from the past, name your virtues and faults in the present, then build a future with reasons strong enough to survive doubt.',quote:'You have to articulate your rationale so that you can quell your doubts.',quoteSource:'Jordan B. Peterson, Big Think'},
  virtues:{id:'Mi68ZAD_Ggs',title:'Plan a Life You’d Like to Have',channel:'Jordan B Peterson Clips',duration:'11:09',why:'Use this before Virtues. Your strengths are not decorations. They are tools for building aims you actually value.',quote:'Set up some aims for yourself, goals that you actually value.',quoteSource:'Jordan B. Peterson'},
  faults:{id:'VMtPvwDM3wM',title:'Self Authoring Program as a Tool of Action',channel:'Choose Truth',duration:'6:56',why:'Use this before Faults. Naming a fault is only useful if it becomes action: a guardrail, a habit, a different choice next time.',quote:'Meaning is proportionate to the adoption of responsibility.',quoteSource:'Jordan B. Peterson'},
  ideal:{id:'zMKVrO_kcWc',title:'Have a Vision of Your Future',channel:'Tammy Peterson',duration:'3:36',why:'Watch before the Ideal Future. Give yourself permission to want a good life, then specify it clearly enough to aim at.',quote:'You can have what you want, but you have to specify it.',quoteSource:'Jordan B. Peterson'},
  avoid:{id:'LGuqEGUIp3g',title:'How the Self Authoring Program Works',channel:'Jordan B Peterson Clips',duration:'3:53',why:'Watch before A Future to Avoid. This is the other half of motivation: not only somewhere good to go, but somewhere bad you refuse to end up.',quote:'What particular corner of hell are you occupying?',quoteSource:'Jordan B. Peterson'},
  plan:{id:'scjbU1DodII',title:'How far into the future should you look?',channel:'Jordan B Peterson Clips',duration:'3:09',why:'Use this when titling your ideal future. Three to five years is far enough to matter, close enough to plan.',quote:'Specify your goals.',quoteSource:'Jordan B. Peterson'},
  prioritise:{id:'8xafN24159A',title:'Starting a Relationship With Your Future Self',channel:'Bite-sized Philosophy',duration:'6:59',why:'Use this while prioritising. Rank goals as if your future self is a real person depending on the choices you make now.',quote:'If you can think and speak and write, you are absolutely deadly.',quoteSource:'Jordan B. Peterson'},
  finish:{id:'QctT0Oc_uQQ',title:'Growing Up and Being Useful is The New Counterculture',channel:'Bite-sized Philosophy',duration:'12:22',why:'Watch at the end, before implementation. A viable future makes responsibility meaningful instead of merely heavy.',quote:'Meaning is proportionate to the adoption of responsibility.',quoteSource:'Jordan B. Peterson'}
};
/* Watching a context video is activity. Clicks inside the YouTube
   iframe never reach this page, so playback state is tracked here:
   the iframe API reports playing, paused and ended, and the PIN
   auto-lock defers while a video is playing. If the API never
   reports back, the deferral is bounded by the known duration. */
const activeVideoFrames=new Map();
let videoMessageListenerInstalled=false;
function videoDurationMs(text){
  const parts=String(text||'').split(':').map(Number);
  if(!parts.length||parts.some(n=>!Number.isFinite(n)||n<0)) return 0;
  return parts.reduce((total,n)=>total*60+n,0)*1000;
}
function markPinActivity(){
  try{ pinLastActivity=Date.now(); }catch(e){}
}
function setVideoPlaying(iframe,playing,apiConfirmed){
  const entry=activeVideoFrames.get(iframe);
  if(!entry) return;
  entry.playing=!!playing;
  if(apiConfirmed) entry.apiConfirmed=true;
  if(entry.playing){
    entry.assumedUntil=Date.now()+entry.durationMs+60000;
    markPinActivity();
  }else{
    /* Paused or ended: the normal 5 minute idle timer resumes
       from now, not from when the video started. */
    markPinActivity();
  }
}
function pruneVideoFrames(){
  const now=Date.now();
  activeVideoFrames.forEach((entry,iframe)=>{
    if(!iframe.isConnected){ activeVideoFrames.delete(iframe); return; }
    if(entry.playing&&now>entry.assumedUntil){
      /* No playing report within the known duration plus grace:
         treat the video as finished so the lock is never deferred
         indefinitely. Idle time runs from the assumed end. */
      entry.playing=false;
      try{ pinLastActivity=entry.assumedUntil; }catch(e){}
    }
  });
}
function videoOverlayOpen(){
  return ['achievementsOverlay','searchOverlay','completionOverlay','pinLockOverlay','pinSettingsOverlay'].some(id=>{
    const el=document.getElementById(id); return el&&!el.hidden;
  });
}
function videoPlaybackSuspendsPinLock(){
  pruneVideoFrames();
  if(document.hidden||videoOverlayOpen()) return false;
  for(const entry of activeVideoFrames.values()) if(entry.playing) return true;
  return false;
}
function pauseAllVideos(){
  activeVideoFrames.forEach((entry,iframe)=>{
    entry.playing=false;
    try{
      if(iframe.contentWindow) iframe.contentWindow.postMessage(JSON.stringify({event:'command',func:'pauseVideo',args:[]}),'https://www.youtube-nocookie.com');
    }catch(e){}
  });
}
function handleVideoMessage(event){
  if(event.origin!=='https://www.youtube-nocookie.com'&&event.origin!=='https://www.youtube.com') return;
  let iframe=null;
  activeVideoFrames.forEach((entry,candidate)=>{
    if(candidate.contentWindow&&candidate.contentWindow===event.source) iframe=candidate;
  });
  if(!iframe) return;
  let data=event.data;
  if(typeof data==='string'){ try{ data=JSON.parse(data); }catch(e){ return; } }
  if(!data||typeof data!=='object') return;
  let playerState=null;
  if(data.event==='onStateChange'&&typeof data.info==='number') playerState=data.info;
  else if(data.event==='infoDelivery'&&data.info&&typeof data.info.playerState==='number') playerState=data.info.playerState;
  if(playerState===1||playerState===3) setVideoPlaying(iframe,true,true);
  else if(playerState===0||playerState===2||playerState===5||playerState===-1) setVideoPlaying(iframe,false,true);
}
function installVideoMessageListener(){
  if(videoMessageListenerInstalled) return;
  videoMessageListenerInstalled=true;
  window.addEventListener('message',handleVideoMessage);
  document.addEventListener('visibilitychange',()=>{
    /* Hidden tab or minimised window is not watching, even if the
       audio continues: idle time runs from the moment it hid.
       Coming back to a playing video counts as activity again. */
    if(document.hidden) markPinActivity();
    else if(videoPlaybackSuspendsPinLock()) markPinActivity();
  });
}
function videoCardHtml(key){
  const video=CONTEXT_VIDEOS[key];
  if(!video) return '';
  return '<section class="video-card" aria-label="Context video">'+
    '<div class="video-eyebrow">Watch in context · '+esc(video.duration)+'</div>'+
    '<h2>'+esc(video.title)+'</h2>'+
    '<p class="muted">'+esc(video.channel)+'</p>'+
    '<p>'+esc(video.why)+'</p>'+
    '<blockquote>“'+esc(video.quote)+'”<cite>'+esc(video.quoteSource)+'</cite></blockquote>'+
    '<div class="video-frame" data-video-frame="'+esc(video.id)+'">'+
      '<button class="btn primary" type="button" data-load-video="'+esc(video.id)+'" data-video-title="'+esc(video.title)+'" data-video-duration="'+esc(video.duration)+'">Play video here</button>'+
      '<a class="btn secondary" href="https://www.youtube.com/watch?v='+esc(video.id)+'" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>'+
    '</div>'+
    '<p class="muted video-note">Video loads from YouTube only when you press play. Your writing stays on this device.</p>'+
  '</section>';
}
function bindVideoCards(){
  installVideoMessageListener();
  document.querySelectorAll('[data-load-video]').forEach(button=>{
    button.onclick=()=>{
      const frame=button.closest('[data-video-frame]');
      if(!frame) return;
      const id=button.dataset.loadVideo;
      const origin=/^https?:$/.test(location.protocol)?'&origin='+encodeURIComponent(location.origin):'';
      frame.innerHTML='<div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&rel=0&enablejsapi=1'+origin+'" title="'+esc(button.dataset.videoTitle||'Context video')+'" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>';
      const iframe=frame.querySelector('iframe');
      if(!iframe) return;
      const durationMs=videoDurationMs(button.dataset.videoDuration)||10*60*1000;
      activeVideoFrames.set(iframe,{playing:true,apiConfirmed:false,durationMs,assumedUntil:Date.now()+durationMs+60000});
      markPinActivity();
      iframe.addEventListener('load',()=>{
        try{
          iframe.contentWindow.postMessage(JSON.stringify({event:'listening',id:id}),'https://www.youtube-nocookie.com');
          iframe.contentWindow.postMessage(JSON.stringify({event:'command',func:'addEventListener',args:['onStateChange']}),'https://www.youtube-nocookie.com');
        }catch(e){}
      });
    };
  });
}
window.WriteRaftVideoLock={suspendsPinLock:videoPlaybackSuspendsPinLock,frames:activeVideoFrames,setPlaying:setVideoPlaying,durationMs:videoDurationMs};

function steps(){
  const list=[];
  list.push({id:'welcome',stage:'Start',title:'WriteRaft',type:'intro'});
  list.push({id:'past-intro',stage:'Past Authoring',title:'Your Life Story',type:'pastIntro'});
  list.push({id:'past-epochs',stage:'Past Authoring',title:'The Seven Stages of Your Life',type:'pastEpochs'});
  state.past.epochs.forEach((epoch,epochIndex)=>{
    list.push({id:'past-experiences-'+epochIndex,stage:'Past Authoring',title:'Stage '+(epochIndex+1)+': Significant Experiences',type:'pastExperiences',epoch:epochIndex});
  });
  state.past.epochs.forEach((epoch,epochIndex)=>{
    list.push({id:'past-impact-'+epochIndex,stage:'Past Authoring',title:'Stage '+(epochIndex+1)+': How It Shaped You',type:'pastImpact',epoch:epochIndex});
  });
  list.push({id:'past-critical',stage:'Past Authoring',title:'Choose Ten Turning Points',type:'pastCritical'});
  criticalExperiences().forEach(item=>{
    const base='past-analysis-'+item.epochIndex+'-'+item.experienceIndex;
    list.push({id:base+'-origins',stage:'Past Authoring',title:'Turning Point: How It Came About',type:'pastAnalysis',field:'origins',epoch:item.epochIndex,experience:item.experienceIndex,prompt:'Look at the chain of events around this experience. What was within your control, what was not, who helped or harmed you, and what might you have done differently with what you know now?'});
    list.push({id:base+'-effects',stage:'Past Authoring',title:'Turning Point: What It Changed',type:'pastAnalysis',field:'effects',epoch:item.epochIndex,experience:item.experienceIndex,prompt:'How did this experience affect your trust in people, your hope for the future, your sense of your own value, and the way you now meet the world?'});
  });
  list.push({id:'past-summary',stage:'Past Authoring',title:'Past Authoring Summary',type:'pastSummary'});
  list.push({id:'present-intro',stage:'Present Authoring',title:'Know Your Present Self',type:'presentIntro'});
  ['virtues','faults'].forEach(moduleName=>{
    const label=moduleName==='virtues'?'Virtues':'Faults';
    const stage='Present Authoring · '+label;
    list.push({id:'present-'+moduleName+'-intro',stage,title:label+' Analysis',type:'presentModuleIntro',module:moduleName});
    PRESENT_DOMAINS.forEach(([domain,domainLabel])=>{
      list.push({id:'present-'+moduleName+'-'+domain,stage,title:domainLabel,type:'presentSelect',module:moduleName,domain});
    });
    list.push({id:'present-'+moduleName+'-final',stage,title:'Choose Your Final '+label,type:'presentFinal',module:moduleName});
    list.push({id:'present-'+moduleName+'-rank',stage,title:'Rank Your '+label,type:'presentRank',module:moduleName});
    state.present[moduleName].order.forEach((id,rank)=>{
      const prompts=moduleName==='virtues'?{
        story:'Tell a short story about a time this virtue strengthened your life or helped someone else.',
        alternative:'What might you have done differently so that situation turned out even better?',
        guidelines:'How can you use and strengthen this virtue more deliberately from now on?'
      }:{
        story:'Tell a short story about a time this fault harmed your life or someone else.',
        alternative:'What might you have done differently to reduce the damage?',
        guidelines:'How can you guard against, correct or outgrow this fault from now on?'
      };
      ['story','alternative','guidelines'].forEach(field=>{
        const fieldLabel=field==='story'?'A Short Story':field==='alternative'?'Alternative Outcome':'Guidelines for Improvement';
        list.push({id:'present-'+moduleName+'-write-'+id.replace(/:/g,'-')+'-'+field,stage,title:label.slice(0,-1)+' '+(rank+1)+': '+fieldLabel,type:'presentWrite',module:moduleName,trait:id,field,prompt:prompts[field]});
      });
    });
    list.push({id:'present-'+moduleName+'-summary',stage,title:label+' Summary',type:'presentModuleSummary',module:moduleName});
  });
  list.push({id:'present-summary',stage:'Present Authoring',title:'Present Authoring Summary',type:'presentSummary'});
  stage1.forEach(([id,title,prompt,mins])=>list.push({id:'s1-'+id,stage:'Future Authoring · Stage 1',title,prompt,mins,type:'write',field:id}));
  list.push({id:'ideal',stage:'Future Authoring · Stage 1',title:'The Ideal Future',type:'write',field:'idealFuture',mins:15,tall:true,prompt:'Close your eyes and daydream. Who do you want to be? What do you want to do? Where do you want to end up? Why? How, and when? Write continuously for 15 minutes. Do not worry about spelling or grammar. Be ambitious: imagine a life you would regard as honourable, exciting, productive, creative and decent. Choose goals for your own private reasons.'});
  list.push({id:'avoid',stage:'Future Authoring · Stage 1',title:'A Future to Avoid',type:'write',field:'futureToAvoid',mins:15,tall:true,prompt:'Imagine your life three to five years from now if you failed to define or pursue your goals, let bad habits get out of control, and ended up miserable, resentful and bitter. Where do you not want to be? Write continuously for 15 minutes and form a clear picture of the undesirable future.'});
  list.push({id:'stage1-summary',stage:'Future Authoring · Stage 1',title:'Stage 1 Summary',type:'summary1'});
  list.push({id:'plan',stage:'Future Authoring · Stage 2',title:'Title Your Ideal Future',type:'plan',prompt:'Specify a title and brief description for your ideal future as a whole. This helps you remember what you are aiming for.'});
  for(let i=0;i<8;i++) list.push({id:'goal-'+i,stage:'Future Authoring · Stage 2',title:'Goal '+(i+1),type:'goal',goal:i,prompt:'Break your ideal future into 8 specific goals, minimum 6. Keep each summary brief and memorable, with only the most important information.'});
  list.push({id:'prioritise',stage:'Future Authoring · Stage 2',title:'Prioritising Your Goals',type:'prioritise',prompt:'Put your most important goal first, then the next, and so on. Use the up and down buttons.'});
  state.order.forEach((goalIdx,rank)=>{
    strategize.forEach(([key,title,prompt])=>{
      list.push({id:'strat-'+goalIdx+'-'+key,stage:'Future Authoring · Stage 2',title:'Goal '+(rank+1)+': '+title,type:'write',field:'goal'+goalIdx+'-'+key,mins:3,goal:goalIdx,prompt});
    });
  });
  list.push({id:'future-steps',stage:'Finish',title:'Future Steps',type:'future'});
  list.push({id:'report',stage:'Finish',title:'Your Report',type:'report'});
  list.push({id:'weekly-review',stage:'Finish',title:'Weekly Review',type:'review'});
  return list;
}
function isDone(step){
  if(step.type==='pastEpochs') return state.past.epochs.every(epoch=>epoch.title.trim());
  if(step.type==='pastExperiences') return state.past.epochs[step.epoch].experiences.filter(item=>item.title.trim()&&words(item.description)>=10).length>=4;
  if(step.type==='pastImpact'){
    const items=state.past.epochs[step.epoch].experiences.filter(item=>item.title.trim()||item.description.trim());
    return items.length>0&&items.every(item=>words(item.impact)>=10);
  }
  if(step.type==='pastCritical') return criticalExperiences().length===Math.min(10,pastExperiences().length)&&criticalExperiences().length>0;
  if(step.type==='pastAnalysis') return words(state.past.epochs[step.epoch].experiences[step.experience][step.field])>=20;
  if(step.type==='presentSelect') return state.present[step.module].selected[step.domain].length>=2;
  if(step.type==='presentFinal'||step.type==='presentRank') return state.present[step.module].final.length>=6&&state.present[step.module].final.length<=9;
  if(step.type==='presentWrite') return words((state.present[step.module].writing[step.trait]||{})[step.field])>=20;
  if(step.type==='write') return words(state.answers[step.field])>=20;
  if(step.type==='goal') return !!(state.goals[step.goal].title.trim() && state.goals[step.goal].description.trim());
  if(step.type==='prioritise') return state.goals.filter(g=>g.title.trim()&&g.description.trim()).length>=6;
  if(step.type==='plan') return !!state.planTitle.trim();
  return false;
}
function timerHtml(mins){
  return '<div class="timer"><span id="timerLabel">Suggested writing time</span><strong id="timerText" aria-live="off" aria-label="Time remaining">'+mins+':00</strong><button class="btn secondary" type="button" id="timerStart" aria-label="Start writing timer">Start timer</button><button class="btn ghost" type="button" id="timerReset" aria-label="Reset writing timer">Reset</button><span class="muted">Write continuously. Do not edit yet.</span></div>';
}
function bindTimer(mins){
  timerLeft=mins*60; clearInterval(timer); timer=null;
  const text=document.getElementById('timerText'); if(!text) return;
  const draw=()=>{ text.textContent=Math.floor(timerLeft/60)+':'+String(timerLeft%60).padStart(2,'0'); };
  draw();
  const startBtn=document.getElementById('timerStart'), resetBtn=document.getElementById('timerReset');
  if(!startBtn||!resetBtn) return;
  startBtn.onclick=e=>{
    if(timer){ clearInterval(timer); timer=null; setButtonLabel(e.currentTarget||startBtn,'Start timer','play'); (e.currentTarget||startBtn).setAttribute('aria-label','Start writing timer'); return; }
    setButtonLabel(e.currentTarget||startBtn,'Pause timer','pause'); (e.currentTarget||startBtn).setAttribute('aria-label','Pause writing timer');
    timer=setInterval(()=>{ if(timerLeft>0){timerLeft--;draw();} else {clearInterval(timer);timer=null;setButtonLabel(startBtn,'Start timer','play'); startBtn.setAttribute('aria-label','Start writing timer'); text.textContent='Time reached'; playSound('timerDone');} },1000);
  };
  resetBtn.onclick=()=>{ clearInterval(timer);timer=null;timerLeft=mins*60;draw(); setButtonLabel(startBtn,'Start timer','play'); startBtn.setAttribute('aria-label','Start writing timer'); };
}
function writeHtml(step){
  const val=state.answers[step.field]||'';
  const goalNote=step.goal!==undefined ? '<p class="muted">Goal: <strong>'+esc(state.goals[step.goal].title||('Goal '+(step.goal+1)))+'</strong> '+esc(state.goals[step.goal].description)+'</p>' : '';
  return goalNote+'<div class="prompt">'+esc(step.prompt)+'</div>'+timerHtml(step.mins||2)+
  '<label for="answer">Your writing</label><textarea id="answer" class="'+(step.tall?'tall':'')+'" placeholder="Write here. Brainstorm first, polish later.">'+esc(val)+'</textarea>'+
  '<div class="meta"><span id="count"></span><span>Autosaves as you type, on this device only.</span></div>';
}
function bindWrite(step){
  const ta=document.getElementById('answer'); const count=document.getElementById('count');
  const draw=()=>{ count.textContent=words(ta.value)+' words, '+ta.value.length+' characters'; };
  draw(); bindTimer(step.mins||2);
  ta.addEventListener('input',()=>{ state.answers[step.field]=ta.value; save(); draw(); updateIndexProgress(); updateMeters(); });
  ta.focus();
}
function pastReportHtml(){
  let h='<h2>Past Authoring: Your Life Story</h2>';
  state.past.epochs.forEach((epoch,epochIndex)=>{
    h+='<h3>Stage '+(epochIndex+1)+': '+esc(epoch.title||'Untitled stage')+'</h3>';
    epoch.experiences.forEach(experience=>{
      if(!experience.title.trim()&&!experience.description.trim()&&!experience.impact.trim()) return;
      h+='<h4>'+esc(experience.title||'Untitled experience')+(experience.critical?' · Turning point':'')+'</h4>';
      h+='<p><strong>What happened</strong></p>'+answerHtml(experience.description);
      h+='<p><strong>How it shaped you</strong></p>'+answerHtml(experience.impact);
      if(experience.critical){
        h+='<p><strong>How it came about</strong></p>'+answerHtml(experience.origins);
        h+='<p><strong>What it changed</strong></p>'+answerHtml(experience.effects);
      }
    });
  });
  return h;
}
function presentModuleReportHtml(moduleName){
  const label=moduleName==='virtues'?'Virtues':'Faults';
  const module=state.present[moduleName];
  let h='<h3>'+label+'</h3>';
  if(!module.order.length) return h+'<p class="empty">No final '+label.toLowerCase()+' selected yet.</p>';
  module.order.forEach((id,rank)=>{
    const item=module.writing[id]||{};
    h+='<h4>'+(rank+1)+'. '+esc(traitLabel(id))+'</h4><p class="muted">'+esc(traitDomainLabel(id))+'</p>';
    h+='<p><strong>A short story</strong></p>'+answerHtml(item.story);
    h+='<p><strong>Alternative outcome</strong></p>'+answerHtml(item.alternative);
    h+='<p><strong>Guidelines for improvement</strong></p>'+answerHtml(item.guidelines);
  });
  return h;
}
function presentReportHtml(){
  return '<h2>Present Authoring: Virtues and Faults</h2>'+presentModuleReportHtml('virtues')+presentModuleReportHtml('faults');
}
function reportHtml(stageOnly){
  let h='<div class="report">';
  if(!stageOnly) h+=pastReportHtml()+presentReportHtml();
  if(state.planTitle) h+='<h2>'+esc(state.planTitle)+'</h2><div class="answer">'+esc(state.planDescription||'')+'</div>';
  stage1.forEach(([id,title])=>{ h+='<h2>'+esc(title)+'</h2>'+answerHtml(state.answers[id]); });
  h+='<h2>The Ideal Future</h2>'+answerHtml(state.answers.idealFuture);
  h+='<h2>A Future to Avoid</h2>'+answerHtml(state.answers.futureToAvoid);
  if(!stageOnly){
    state.order.forEach((gi,rank)=>{
      const g=state.goals[gi];
      h+='<h2>Goal '+(rank+1)+': '+esc(g.title||'Untitled')+'</h2>'+answerHtml(g.description);
      strategize.forEach(([key,title])=>{ h+='<h3>'+esc(title)+'</h3>'+answerHtml(state.answers['goal'+gi+'-'+key]); });
    });
  }
  if(state.review.completedAt) h+='<h2>North Star reached</h2><p>'+esc(new Date(state.review.completedAt).toLocaleDateString([], {day:'numeric',month:'long',year:'numeric'}))+'</p>';
  if(state.review.entries.length){
    h+='<h2>Weekly Reviews</h2>';
    state.review.entries.forEach(entry=>{
      h+='<h3>'+esc(entry.date||'Undated review')+'</h3>';
      if(entry.wins) h+='<p><strong>What moved</strong></p>'+answerHtml(entry.wins);
      if(entry.lessons) h+='<p><strong>What I learned</strong></p>'+answerHtml(entry.lessons);
      if(entry.next) h+='<p><strong>Next week</strong></p>'+answerHtml(entry.next);
    });
  }
  return h+'</div>';
}
function answerHtml(v){ return v && v.trim() ? '<div class="answer">'+esc(v)+'</div>' : '<p class="empty">Not written yet.</p>'; }


function progressStats(){
  const stageFields=[...stage1.map(x=>x[0]),'idealFuture','futureToAvoid'];
  const stageDone=stageFields.filter(f=>words(state.answers[f])>=20).length;
  const goalsDone=state.goals.filter(g=>g.title.trim()&&g.description.trim()).length;
  let strategyDone=0;
  for(let gi=0;gi<8;gi++) strategize.forEach(([key])=>{ if(words(state.answers['goal'+gi+'-'+key])>=20) strategyDone++; });
  let totalWords=0;
  Object.values(state.answers).forEach(v=>totalWords+=words(v));
  totalWords+=pastWords()+presentWords();
  state.goals.forEach(g=>totalWords+=words(g.title)+words(g.description));
  totalWords+=words(state.planTitle)+words(state.planDescription);
  state.review.entries.forEach(entry=>totalWords+=words(entry.wins)+words(entry.lessons)+words(entry.next));
  const past=pastProgress();
  const present=presentProgress();
  const overall=past.fraction*0.2+present.fraction*0.2+(stageDone/stageFields.length)*0.25+(goalsDone/8)*0.1+(strategyDone/40)*0.25;
  return {stageDone,stageTotal:stageFields.length,goalsDone,strategyDone,totalWords,past,present,overall,pct:Math.round(overall*100)};
}
function completionSummaryHtml(stats){
  const topGoal=state.goals[state.order[0]];
  const completed=state.review.completedAt?new Date(state.review.completedAt).toLocaleDateString([], {day:'numeric',month:'long',year:'numeric'}):'today';
  return '<div class="completion-summary">'+
    '<div><strong>'+stats.totalWords.toLocaleString()+'</strong><span>words written</span></div>'+
    '<div><strong>'+Math.round(stats.past.fraction*100)+'%</strong><span>Past Authoring</span></div>'+
    '<div><strong>'+Math.round(stats.present.fraction*100)+'%</strong><span>Present Authoring</span></div>'+
    '<div><strong>'+stats.goalsDone+' / 8</strong><span>goals defined</span></div>'+
    '<div><strong>'+stats.strategyDone+' / 40</strong><span>strategy sections</span></div>'+
    '<div><strong>'+esc(completed)+'</strong><span>North Star reached</span></div>'+
  '</div>'+
  (state.planTitle?'<p class="lead">Your aim: <strong>'+esc(state.planTitle)+'</strong></p>':'')+
  (topGoal&&topGoal.title?'<p>First goal: <strong>'+esc(topGoal.title)+'</strong></p>':'');
}
function showCompletionMoment(stats){
  const overlay=document.getElementById('completionOverlay');
  const summary=document.getElementById('completionSummary');
  if(!overlay||!summary) return;
  summary.innerHTML=completionSummaryHtml(stats);
  playSound('completion');
  completionReturnFocus=document.activeElement;
  overlay.hidden=false;
  document.body.classList.add('completion-open');
  const first=overlay.querySelector('button');
  if(first) first.focus();
}
function hideCompletionMoment(){
  const overlay=document.getElementById('completionOverlay');
  if(!overlay||overlay.hidden) return;
  overlay.hidden=true;
  document.body.classList.remove('completion-open');
  if(completionReturnFocus&&completionReturnFocus.focus) completionReturnFocus.focus();
  completionReturnFocus=null;
}
function goToStep(id){
  const index=steps().findIndex(step=>step.id===id);
  if(index>=0){ stepIndex=index; hideCompletionMoment(); render(); }
}

/* North Star scale and glow follow Destiny progress. Pure values so
   they can be tested: scale 0.65 at 0 percent to 1.25 at 100, glow
   radius and strength rising, rays fading in after 15 percent. */
function destinyStarStyle(overall){
  const p=Number.isFinite(overall)?Math.min(1,Math.max(0,overall)):0;
  return {
    progress:p,
    scale:0.72+0.53*p,
    glowPx:6+16*p,
    glowAlpha:0.45+0.5*p,
    starOpacity:0.82+0.18*p,
    haloOpacity:0.34+0.58*p,
    haloRadius:38+16*p,
    raysOpacity:0.2+0.8*p,
    raysScale:0.82+0.28*p,
    ringOpacity:Math.max(0,(p-0.7)/0.3)*0.38
  };
}
function applyDestinyStar(overall){
  const s=destinyStarStyle(overall);
  const star=document.getElementById('destinyStar');
  const rays=document.getElementById('destinyRays');
  const halo=document.getElementById('destinyHalo');
  if(star){
    star.setAttribute('transform','translate(596 40) scale('+s.scale.toFixed(3)+')');
    star.style.opacity=s.starOpacity.toFixed(3);
    star.style.filter='drop-shadow(0 0 '+s.glowPx.toFixed(1)+'px rgba(246,196,83,'+s.glowAlpha.toFixed(3)+'))';
  }
  if(halo){ halo.setAttribute('opacity',s.haloOpacity.toFixed(3)); halo.setAttribute('r',s.haloRadius.toFixed(1)); }
  const ring=document.getElementById('destinyRing'); if(ring) ring.setAttribute('opacity',s.ringOpacity.toFixed(3));
  if(rays){
    rays.setAttribute('transform','translate(596 40) scale('+s.raysScale.toFixed(3)+')');
    rays.style.opacity=s.raysOpacity.toFixed(3);
  }
  return s;
}

function updateMeters(){
  const stats=progressStats();
  const {goalsDone,strategyDone,totalWords,past,present,overall,pct}=stats;
  const set=(id,text,aria)=>{const el=document.getElementById(id); if(el){ el.textContent=text; if(aria) el.setAttribute('aria-label',aria); }};
  const bar=(id,p)=>{const el=document.getElementById(id); const safe=Number.isFinite(p)?Math.min(1,Math.max(0,p)):0; if(el){ el.style.width=Math.round(safe*100)+'%'; const wrap=el.closest('[role="progressbar"]'); if(wrap) wrap.setAttribute('aria-valuenow',String(Math.round(safe*100))); }};
  set('destinyPercent',pct+'%');
  const summary=document.getElementById('destinySummary');
  if(summary){ const text='Destiny progress '+pct+' percent. '+goalsDone+' of 8 goals defined.'; if(summary.textContent!==text) summary.textContent=text; }
  set('wordMeterText',totalWords.toLocaleString(),totalWords.toLocaleString()+' words written, target 15,000'); bar('wordMeterBar',totalWords/15000);
  set('goalMeterText',goalsDone+'/8',goalsDone+' of 8 goals defined'); bar('goalMeterBar',goalsDone/8);
  set('strategyMeterText',strategyDone+'/40',strategyDone+' of 40 goal strategy sections'); bar('strategyMeterBar',strategyDone/40);
  set('pastMeterText',Math.round(past.fraction*100)+'%', 'Past Authoring '+Math.round(past.fraction*100)+' percent'); bar('pastMeterBar',past.fraction);
  set('presentMeterText',Math.round(present.fraction*100)+'%', 'Present Authoring '+Math.round(present.fraction*100)+' percent'); bar('presentMeterBar',present.fraction);
  set('destinyLabel',pct===0?'Start writing, take the first step':pct<40?'On the path, keep writing':pct<80?'Halfway to your North Star':pct<100?'Almost there, finish your strategy':'Destiny reached. Now live it, and review weekly.');
  const path=document.getElementById('destinyPath'), traveller=document.getElementById('destinyTraveller');
  if(path&&traveller&&path.getTotalLength){
    const len=path.getTotalLength();
    path.style.strokeDasharray=len; path.style.strokeDashoffset=len*(1-overall);
    path.style.transition='stroke-dashoffset .8s ease';
    const point=path.getPointAtLength(len*overall);
    traveller.setAttribute('cx',point.x); traveller.setAttribute('cy',point.y);
  }
  applyDestinyStar(overall);
  document.body.classList.toggle('destiny-complete',pct>=100);
  if(pct>=100&&!state.review.completedAt){
    state.review.completedAt=new Date().toISOString();
    save();
    showCompletionMoment(stats);
  } else if(previousDestinyPct!==null&&previousDestinyPct<100&&pct>=100){
    showCompletionMoment(stats);
  }
  if(previousDestinyPct!==null&&[25,50,75].some(mark=>previousDestinyPct<mark&&pct>=mark)){
    const reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const svg=document.getElementById('destinySvg');
    if(svg&&!reduceMotion){
      svg.classList.remove('star-milestone');
      void svg.getBoundingClientRect();
      svg.classList.add('star-milestone');
      setTimeout(()=>svg.classList.remove('star-milestone'),950);
    }
    playSound('milestone');
  }
  previousDestinyPct=pct;
}
function focusRankButton(card,attr,rank,dir){
  let btn=card.querySelector('['+attr+'="'+dir+'"][data-rank="'+rank+'"]');
  if(!btn||btn.disabled) btn=card.querySelector('['+attr+'="'+(-dir)+'"][data-rank="'+rank+'"]');
  if(btn) btn.focus({preventScroll:true});
}
function render(){
  const list=steps();
  if(stepIndex>=list.length) stepIndex=list.length-1;
  if(stepIndex<0) stepIndex=0;
  const step=list[stepIndex];
  clearInterval(timer); timer=null;
  const progressPct=Math.round((stepIndex+1)/list.length*100);
  document.getElementById('progressBar').style.width=progressPct+'%';
  const progressWrap=document.getElementById('progressWrap'); if(progressWrap) progressWrap.setAttribute('aria-valuenow',String(progressPct));
  document.getElementById('prevBtn').disabled=stepIndex===0;
  setButtonLabel(document.getElementById('nextBtn'),stepIndex===list.length-1?'Finish':'Next',stepIndex===list.length-1?'flag':'next');
  const card=document.getElementById('stepCard');
  let h='<div class="eyebrow">'+esc(step.stage)+' · Step '+(stepIndex+1)+' of '+list.length+'</div><h1 id="stepTitle">'+esc(step.title)+'</h1>';
  if(step.type==='intro'){
    h+='<p class="lead">Sort yourself out. Marshal your arguments. Put yourself in order.</p>'+
     '<p>This system now holds Past, Present and Future Authoring together. First, write your life story. Then examine your virtues and faults as they are now. Then write your ideal future, a future to avoid, and the goals and strategies that follow.</p>'+
     '<p>Take it over several days. Past Authoring can take up to four hours, Present Authoring about two to three hours across Virtues and Faults, and Future Authoring about two and a half. Sleep between sessions when you can, and take 5 to 10 minute breaks when you need them.</p>'+
    '<p>Write privately and honestly. Brainstorm without criticising yourself. Grammar and spelling do not matter yet.</p>'+
    '<h2>Why this exercise matters</h2><p>Past Authoring tells the truth about where you came from. Present Authoring names the virtues you can build on and the faults that can pull you down. Future Authoring gives you a specified aim and a future to avoid, then turns both into goals and strategies. Together they replace vague guilt and vague hope with a written map.</p>'+
    '<p class="muted keyboard-help">Keyboard: press / to search your writing. Alt and Left or Right arrow moves between pages when you are not typing.</p>'+
    videoCardHtml('welcome')+
    backupStatusHtml()+
    '<div class="actions"><button class="btn secondary" type="button" id="importBtn">Import a backup</button><button class="btn secondary" type="button" onclick="exportPdf()">Export PDF</button><button class="btn danger" type="button" id="resetBtn">Start again, delete saved writing</button></div>';
    card.innerHTML=h;
    document.getElementById('importBtn').onclick=()=>document.getElementById('importFile').click();
    document.getElementById('resetBtn').onclick=()=>{
      playSound('warning');
      if(!confirm('Delete all saved WriteRaft writing on this device? Export a backup first if you want to keep it.')){ playSound('cancel'); return; }
      if(stateWritingChars(state)>=200&&!confirm('This deletes your Past, Present and Future writing, goals and weekly reviews on this device. You can undo it during this session. Delete everything?')){ playSound('cancel'); return; }
      snapshotUndo('All saved writing was deleted.');
      state=blank(); resetAchievementsAfterReset(); stepIndex=0; previousDestinyPct=null; editingReviewIndex=null; save(); render();
    };
  } else if(step.type==='pastIntro'){
    card.innerHTML=h+'<p class="lead">Understand where you have been, so the future you choose is built on the truth of your life.</p>'+
    '<p>Divide your life into seven stages. In each one, describe the experiences that mattered, good and bad. Then look at how they shaped you, choose ten turning points, and examine those more deeply.</p>'+
    '<div class="prompt">Write as if remembering, not performing. Let scenes and images come. Be honest, take your time, and stop for the day if it becomes overwhelming. This is reflection, not therapy. If writing leaves you in serious distress, pause and speak to someone you trust or a qualified professional.</div>'+
    '<p class="muted">Acknowledgement: this independent system was inspired by the Self Authoring Suite created by Jordan B. Peterson, Daniel M. Higgins and Robert O. Pihl. It is not affiliated with or endorsed by them.</p>'+videoCardHtml('past');
  } else if(step.type==='pastEpochs'){
    let rows=state.past.epochs.map((epoch,i)=>'<div class="past-row"><label for="epoch-'+i+'">Stage '+(i+1)+'</label><input id="epoch-'+i+'" type="text" data-epoch-title="'+i+'" placeholder="A name for this period of your life" value="'+esc(epoch.title)+'"></div>').join('');
    card.innerHTML=h+'<div class="prompt">Name seven periods that represent your life so far. They can be short or long. Give a crowded period its own stage rather than forcing unlike years together.</div>'+rows;
    card.querySelectorAll('[data-epoch-title]').forEach(input=>input.oninput=()=>{ state.past.epochs[+input.dataset.epochTitle].title=input.value; save(); updateIndexProgress(); updateMeters(); });
    const first=card.querySelector('input'); if(first) first.focus();
  } else if(step.type==='pastExperiences'){
    const epoch=state.past.epochs[step.epoch];
    let rows=epoch.experiences.map((experience,i)=>'<section class="past-card"><h2>Experience '+(i+1)+(i>=4?' <small class="muted">optional</small>':'')+'</h2><label for="past-title-'+i+'">Title</label><input id="past-title-'+i+'" type="text" data-past-title="'+i+'" placeholder="A short name you will recognise later" value="'+esc(experience.title)+'"><label for="past-description-'+i+'">What happened</label><textarea id="past-description-'+i+'" class="past-text" data-past-description="'+i+'" placeholder="Describe the event itself. Aim for about 1,000 characters, but do not stall over length.">'+esc(experience.description)+'</textarea><div class="meta"><span data-past-count="'+i+'"></span><span>Autosaves as you type.</span></div></section>').join('');
    card.innerHTML=h+'<p class="lead">'+esc(epoch.title||('Stage '+(step.epoch+1)))+'</p><div class="prompt">Describe at least four significant experiences from this stage, up to six. Include positive and negative experiences. For now, stay with what happened. You will examine the impact next.</div>'+rows;
    const drawCounts=()=>card.querySelectorAll('[data-past-count]').forEach(el=>{ const item=epoch.experiences[+el.dataset.pastCount]; el.textContent=item.description.length+' characters · '+words(item.description)+' words'; });
    drawCounts();
    card.querySelectorAll('[data-past-title]').forEach(input=>input.oninput=()=>{ epoch.experiences[+input.dataset.pastTitle].title=input.value; save(); updateIndexProgress(); updateMeters(); });
    card.querySelectorAll('[data-past-description]').forEach(input=>input.oninput=()=>{ epoch.experiences[+input.dataset.pastDescription].description=input.value; save(); drawCounts(); updateIndexProgress(); updateMeters(); });
  } else if(step.type==='pastImpact'){
    const epoch=state.past.epochs[step.epoch];
    const items=epoch.experiences.map((experience,i)=>({experience,i})).filter(item=>item.experience.title.trim()||item.experience.description.trim());
    let rows=items.length?items.map(({experience,i})=>'<section class="past-card"><h2>'+esc(experience.title||('Experience '+(i+1)))+'</h2><p class="muted">'+esc(experience.description)+'</p><label for="past-impact-'+i+'">How this shaped you</label><textarea id="past-impact-'+i+'" class="past-text" data-past-impact="'+i+'" placeholder="How did it change your view of yourself, other people, or the world? Aim for about 1,000 characters.">'+esc(experience.impact)+'</textarea><div class="meta"><span>'+experience.impact.length+' characters</span><span>Autosaves as you type.</span></div></section>').join(''):'<p class="empty">No experiences written for this stage yet. Go back one step and add at least one.</p>';
    card.innerHTML=h+'<p class="lead">'+esc(epoch.title||('Stage '+(step.epoch+1)))+'</p><div class="prompt">For each experience, write how it contributed to making you who you are today.</div>'+rows;
    card.querySelectorAll('[data-past-impact]').forEach(input=>input.oninput=()=>{ epoch.experiences[+input.dataset.pastImpact].impact=input.value; save(); updateIndexProgress(); updateMeters(); });
  } else if(step.type==='pastCritical'){
    const items=pastExperiences();
    const selected=criticalExperiences().length;
    let rows=items.length?items.map(item=>'<label class="critical-row"><input type="checkbox" data-critical-epoch="'+item.epochIndex+'" data-critical-experience="'+item.experienceIndex+'" '+(item.experience.critical?'checked':'')+'><span><strong>'+esc(item.experience.title||'Untitled experience')+'</strong><small>'+esc(item.epoch.title||('Stage '+(item.epochIndex+1)))+'</small></span></label>').join(''):'<p class="empty">No experiences written yet. Complete the stage pages first.</p>';
    card.innerHTML=h+'<div class="prompt">Choose the ten experiences that most shaped your life. If you wrote fewer than ten, choose the ones that matter most. Selected: <strong id="criticalCount">'+selected+' / 10</strong></div>'+rows;
    const refresh=()=>{ const count=criticalExperiences().length; const el=document.getElementById('criticalCount'); if(el) el.textContent=count+' / 10'; card.querySelectorAll('[data-critical-epoch]').forEach(box=>{ box.disabled=!box.checked&&count>=10; }); };
    card.querySelectorAll('[data-critical-epoch]').forEach(box=>box.onchange=()=>{ state.past.epochs[+box.dataset.criticalEpoch].experiences[+box.dataset.criticalExperience].critical=box.checked; save(); refresh(); renderIndex(); updateMeters(); });
    refresh();
  } else if(step.type==='pastAnalysis'){
    const epoch=state.past.epochs[step.epoch], experience=epoch.experiences[step.experience];
    card.innerHTML=h+'<p class="lead">'+esc(experience.title||'Untitled experience')+'</p><p class="muted">'+esc(epoch.title||('Stage '+(step.epoch+1)))+'</p><div class="prompt">'+esc(step.prompt)+'</div><label for="pastAnalysis">Your writing</label><textarea id="pastAnalysis" class="tall" placeholder="Aim for about 1,000 characters. Write honestly and in detail.">'+esc(experience[step.field])+'</textarea><div class="meta"><span id="pastAnalysisCount"></span><span>Autosaves as you type.</span></div>';
    const ta=document.getElementById('pastAnalysis'), count=document.getElementById('pastAnalysisCount');
    const draw=()=>{ count.textContent=ta.value.length+' characters · '+words(ta.value)+' words'; };
    draw(); ta.oninput=()=>{ experience[step.field]=ta.value; save(); draw(); updateIndexProgress(); updateMeters(); }; ta.focus();
  } else if(step.type==='pastSummary'){
    const past=pastProgress();
    card.innerHTML=h+'<p class="lead">Your past, written as a story you can understand and tell.</p><p>'+past.described+' experiences described across '+past.epochsDone+' named stages. '+past.critical+' turning points selected, '+past.analysis+' of 20 deeper analysis sections written.</p><p>Sleep on it before Present Authoring if you can. Notice which memories still carry resentment, shame or fear, and which ones now carry instruction instead.</p><div class="actions"><button class="btn primary" type="button" onclick="exportMarkdown()">Export full report</button><button class="btn secondary" type="button" onclick="exportJson()">Export backup JSON</button></div><div class="report">'+pastReportHtml()+'</div>';
  } else if(step.type==='presentIntro'){
    card.innerHTML=h+'<p class="lead">Past tells you how you got here. Present tells you what you are working with now.</p>'+
    '<p>You will examine five sides of personality: extraversion, openness, conscientiousness, emotional stability and agreeableness. First the virtues, then the faults. Every trait has a useful side and a dangerous extreme. The aim is not to label yourself. The aim is to see yourself clearly enough to act better.</p>'+
    '<div class="prompt">Do Virtues in any mood. Do Faults when you are steady enough for honest self-criticism. If you are feeling very low, stop after Virtues and return to Faults on a better day.</div>'+videoCardHtml('present');
  } else if(step.type==='presentModuleIntro'){
    const virtues=step.module==='virtues';
    card.innerHTML=h+'<p class="lead">'+(virtues?'Find the strengths you can build on.':'Find the faults that most interfere with your life.')+'</p>'+
    '<p>For each of the five personality domains, select 2 to 10 '+(virtues?'virtues':'faults')+' that apply to you. Be generous at first. You will narrow the list, rank what remains, then write about each final '+(virtues?'virtue':'fault')+': a story, a better alternative, and guidelines for improvement.</p>'+
    '<p>Recommended final list: 6 to 9. Each one asks for about 10 minutes of writing across its three sections.</p>'+
    (virtues?'':'<div class="prompt">Faults is self-criticism with a purpose. Be exact, not cruel. If today is a bad day, pause here and come back steadier.</div>')+videoCardHtml(step.module);
  } else if(step.type==='presentSelect'){
    const domain=PRESENT_DOMAINS.find(item=>item[0]===step.domain);
    const selected=state.present[step.module].selected[step.domain];
    const rows=PRESENT_TRAITS[step.module][step.domain].map((label,index)=>'<label class="critical-row trait-row"><input type="checkbox" data-present-trait="'+index+'" '+(selected.includes(index)?'checked':'')+'><span>'+esc(label)+'</span></label>').join('');
    card.innerHTML=h+'<p class="lead">'+esc(domain[2])+'</p><div class="prompt">Select 2 to 10 '+(step.module==='virtues'?'virtues':'faults')+' that apply to you. Be over-inclusive. Selected: <strong id="presentSelectCount">'+selected.length+' / 10</strong></div>'+rows;
    const refresh=()=>{
      const current=state.present[step.module].selected[step.domain];
      const el=document.getElementById('presentSelectCount'); if(el) el.textContent=current.length+' / 10';
      card.querySelectorAll('[data-present-trait]').forEach(box=>{ box.disabled=!box.checked&&current.length>=10; });
    };
    card.querySelectorAll('[data-present-trait]').forEach(box=>box.onchange=()=>{
      const module=state.present[step.module], index=+box.dataset.presentTrait, id=traitId(step.module,step.domain,index);
      if(box.checked){
        if(!module.selected[step.domain].includes(index)) module.selected[step.domain].push(index);
      }else{
        module.selected[step.domain]=module.selected[step.domain].filter(value=>value!==index);
        module.final=module.final.filter(value=>value!==id);
        module.order=module.order.filter(value=>value!==id);
      }
      save(); refresh(); renderIndex(); updateMeters();
    });
    refresh();
  } else if(step.type==='presentFinal'){
    const module=state.present[step.module], pool=presentPool(step.module);
    let rows='';
    PRESENT_DOMAINS.forEach(([domain,domainLabel])=>{
      const ids=pool.filter(id=>id.split(':')[1]===domain);
      if(!ids.length) return;
      rows+='<h2>'+esc(domainLabel)+'</h2>'+ids.map(id=>'<label class="critical-row trait-row"><input type="checkbox" data-present-final="'+esc(id)+'" '+(module.final.includes(id)?'checked':'')+'><span>'+esc(traitLabel(id))+'</span></label>').join('');
    });
    card.innerHTML=h+'<div class="prompt">From everything you selected, choose the '+(step.module==='virtues'?'virtues that most strengthen you':'faults that most interfere with your life')+'. Recommended: 6 to 9. Selected: <strong id="presentFinalCount">'+module.final.length+'</strong></div>'+(rows||'<p class="empty">Nothing selected yet. Go back and select traits in each domain first.</p>');
    card.querySelectorAll('[data-present-final]').forEach(box=>box.onchange=()=>{
      const id=box.dataset.presentFinal;
      if(box.checked){
        if(!module.final.includes(id)) module.final.push(id);
        if(!module.order.includes(id)) module.order.push(id);
      }else{
        module.final=module.final.filter(value=>value!==id);
        module.order=module.order.filter(value=>value!==id);
      }
      const el=document.getElementById('presentFinalCount'); if(el) el.textContent=module.final.length;
      save(); renderIndex(); updateMeters();
    });
  } else if(step.type==='presentRank'){
    const module=state.present[step.module];
    let rows=module.order.map((id,rank)=>'<div class="goal-row"><span class="rank">'+(rank+1)+'</span><div class="grow"><strong>'+esc(traitLabel(id))+'</strong><small>'+esc(traitDomainLabel(id))+'</small></div><button class="icon-btn" type="button" data-present-move="-1" data-rank="'+rank+'" aria-label="Move up"'+(rank===0?' disabled':'')+'>↑</button><button class="icon-btn" type="button" data-present-move="1" data-rank="'+rank+'" aria-label="Move down"'+(rank===module.order.length-1?' disabled':'')+'>↓</button></div>').join('');
    card.innerHTML=h+'<div class="prompt">Rank them from most to least important. You will write about them in this order.</div>'+(rows||'<p class="empty">No final traits selected yet. Go back one step.</p>');
    card.querySelectorAll('[data-present-move]').forEach(btn=>btn.onclick=()=>{
      const rank=+btn.dataset.rank, to=rank+(+btn.dataset.presentMove);
      if(to<0||to>=module.order.length) return;
      [module.order[rank],module.order[to]]=[module.order[to],module.order[rank]];
      playSound(+btn.dataset.presentMove<0?'rankUp':'rankDown');
      save(); render(); focusRankButton(card,'data-present-move',to,+btn.dataset.presentMove);
    });
  } else if(step.type==='presentWrite'){
    const item=presentWriting(step.module,step.trait);
    card.innerHTML=h+'<p class="lead">'+esc(traitLabel(step.trait))+'</p><p class="muted">'+esc(traitDomainLabel(step.trait))+'</p><div class="prompt">'+esc(step.prompt)+'</div>'+timerHtml(3)+'<label for="presentWriting">Your writing</label><textarea id="presentWriting" class="tall" placeholder="Aim for about 1,000 characters. Be specific and honest.">'+esc(item[step.field])+'</textarea><div class="meta"><span id="presentWritingCount"></span><span>Autosaves as you type.</span></div>';
    const ta=document.getElementById('presentWriting'), count=document.getElementById('presentWritingCount');
    const draw=()=>{ count.textContent=ta.value.length+' characters · '+words(ta.value)+' words'; };
    draw(); bindTimer(3);
    ta.oninput=()=>{ item[step.field]=ta.value; save(); draw(); updateIndexProgress(); updateMeters(); };
    ta.focus();
  } else if(step.type==='presentModuleSummary'){
    const label=step.module==='virtues'?'Virtues':'Faults';
    const progress=presentModuleProgress(step.module);
    card.innerHTML=h+'<p class="lead">Your ranked '+label.toLowerCase()+', with the stories and guidelines you wrote for each.</p><p>'+progress.final+' final '+label.toLowerCase()+', '+progress.writingDone+' of '+progress.writingTotal+' writing sections done.</p><div class="actions"><button class="btn primary" type="button" onclick="exportMarkdown()">Export full report</button><button class="btn secondary" type="button" onclick="exportJson()">Export backup JSON</button></div><div class="report">'+presentModuleReportHtml(step.module)+'</div>';
  } else if(step.type==='presentSummary'){
    const present=presentProgress();
    card.innerHTML=h+'<p class="lead">Strengths to build on. Faults to guard against. Both written plainly.</p><p>Virtues '+Math.round(present.virtues.fraction*100)+'% complete. Faults '+Math.round(present.faults.fraction*100)+'% complete.</p><p>Sleep on it before Future Authoring if you can. Your goals should use your virtues and protect you from your faults.</p><div class="actions"><button class="btn primary" type="button" onclick="exportMarkdown()">Export full report</button><button class="btn secondary" type="button" onclick="exportJson()">Export backup JSON</button></div><div class="report">'+presentReportHtml()+'</div>';
  } else if(step.type==='write'){
    card.innerHTML=h+(step.id==='ideal'?videoCardHtml('ideal'):step.id==='avoid'?videoCardHtml('avoid'):'')+writeHtml(step); bindWrite(step);
  } else if(step.type==='summary1'){
    card.innerHTML=h+'<p class="lead">Stage 1 is complete when the Ideal Future and Future to Avoid are written. Read this summary, export a backup, then sleep before Stage 2 if you can.</p><div class="actions"><button class="btn secondary" type="button" onclick="exportMarkdown()">Export Stage 1 report</button></div>'+reportHtml(true);
  } else if(step.type==='plan'){
    card.innerHTML=h+'<div class="prompt">'+esc(step.prompt)+'</div>'+videoCardHtml('plan')+'<label for="planTitle">Goal title for your ideal future</label><input id="planTitle" type="text" placeholder="My Ideal Future" value="'+esc(state.planTitle)+'"><label for="planDesc">Brief description</label><textarea id="planDesc" placeholder="Summarise your ambitions in a few sentences.">'+esc(state.planDescription)+'</textarea>';
    const a=document.getElementById('planTitle'),b=document.getElementById('planDesc');
    a.oninput=()=>{state.planTitle=a.value;save();}; b.oninput=()=>{state.planDescription=b.value;save();}; a.focus();
  } else if(step.type==='goal'){
    const g=state.goals[step.goal];
    card.innerHTML=h+'<div class="prompt">'+esc(step.prompt)+'</div><label for="goalTitle">Goal title</label><input id="goalTitle" type="text" placeholder="Short and memorable" value="'+esc(g.title)+'"><label for="goalDesc">Goal description</label><textarea id="goalDesc" placeholder="Brief summary, only the most important information.">'+esc(g.description)+'</textarea>';
    const a=document.getElementById('goalTitle'),b=document.getElementById('goalDesc');
    a.oninput=()=>{g.title=a.value;save();updateIndexProgress();}; b.oninput=()=>{g.description=b.value;save();}; a.focus();
  } else if(step.type==='prioritise'){
    let rows=state.order.map((gi,rank)=>{
      const g=state.goals[gi];
      return '<div class="goal-row"><span class="rank">'+(rank+1)+'</span><div class="grow"><strong>'+esc(g.title||('Goal '+(gi+1)+' untitled'))+'</strong><small>'+esc(g.description||'')+'</small></div><button class="icon-btn" type="button" data-move="-1" data-rank="'+rank+'" aria-label="Move up"'+(rank===0?' disabled':'')+'>↑</button><button class="icon-btn" type="button" data-move="1" data-rank="'+rank+'" aria-label="Move down"'+(rank===state.order.length-1?' disabled':'')+'>↓</button></div>';
    }).join('');
    card.innerHTML=h+'<div class="prompt">'+esc(step.prompt)+'</div>'+videoCardHtml('prioritise')+rows;
    card.querySelectorAll('[data-move]').forEach(btn=>btn.onclick=()=>{
      const rank=+btn.dataset.rank, to=rank+(+btn.dataset.move);
      if(to<0||to>=state.order.length) return;
      [state.order[rank],state.order[to]]=[state.order[to],state.order[rank]]; playSound(+btn.dataset.move<0?'rankUp':'rankDown'); save(); render(); focusRankButton(card,'data-move',to,+btn.dataset.move);
    });
  } else if(step.type==='future'){
    const stats=progressStats();
    const completion=stats.pct>=100
      ? '<section class="completion-panel"><div class="completion-star" aria-hidden="true">✦</div><h2>Destiny reached</h2><p>You wrote the past, faced the present, and specified a future. Now live it, and review weekly.</p>'+completionSummaryHtml(stats)+'<div class="actions"><button class="btn primary" type="button" data-go-review>Start weekly review</button><button class="btn secondary" type="button" onclick="exportMarkdown()">Export report</button><button class="btn secondary" type="button" onclick="exportJson()">Export backup</button></div></section>'
      : '<section class="completion-panel incomplete"><h2>'+stats.pct+'% to your North Star</h2><p>Past '+Math.round(stats.past.fraction*100)+'%, Present '+Math.round(stats.present.fraction*100)+'%, Future writing '+stats.stageDone+' / '+stats.stageTotal+', goals '+stats.goalsDone+' / 8, strategy '+stats.strategyDone+' / 40.</p></section>';
    card.innerHTML=h+completion+'<p class="lead">Now concentrate on implementing your strategies, not endlessly questioning your goals.</p><ul><li>Review your performance for 10 to 20 minutes every week or two, no more.</li><li>Stick to the plan long enough to learn from it, then make better goals.</li><li>Repeat this exercise every four, six or twelve months as your situation changes.</li></ul><p>Export your report and keep it somewhere private.</p>'+videoCardHtml('finish')+'<div class="actions"><button class="btn primary" type="button" onclick="exportMarkdown()">Export report</button><button class="btn secondary" type="button" onclick="exportJson()">Export backup</button></div>';
    const reviewButton=card.querySelector('[data-go-review]');
    if(reviewButton) reviewButton.onclick=()=>goToStep('weekly-review');
  } else if(step.type==='review'){
    const today=new Date().toISOString().slice(0,10);
    const editing=(editingReviewIndex!==null&&state.review.entries[editingReviewIndex])?state.review.entries[editingReviewIndex]:null;
    if(editingReviewIndex!==null&&!editing) editingReviewIndex=null;
    const entries=state.review.entries.map((entry,index)=>({entry,index})).reverse().map(({entry,index})=>'<article class="review-entry"><h3>'+esc(entry.date||'Undated review')+'</h3>'+(entry.wins?'<p><strong>What moved</strong></p>'+answerHtml(entry.wins):'')+(entry.lessons?'<p><strong>What I learned</strong></p>'+answerHtml(entry.lessons):'')+(entry.next?'<p><strong>Next week</strong></p>'+answerHtml(entry.next):'')+'<div class="actions"><button class="btn secondary" type="button" data-edit-review="'+index+'">Edit this review</button><button class="btn ghost" type="button" data-delete-review="'+index+'">Delete this review</button></div></article>').join('');
    card.innerHTML=h+'<p class="lead">Ten to twenty minutes, once a week. Judge the plan by what happened, not by mood.</p>'+
      (editing?'<div class="prompt">Editing the review for '+esc(editing.date||'an undated review')+'. Save changes to update that entry, or cancel to leave it as it was.</div>':'')+
      '<label for="reviewDate">Review date</label><input id="reviewDate" type="date" value="'+esc(editing?editing.date:today)+'">'+
      '<label for="reviewWins">What moved toward the North Star?</label><textarea id="reviewWins" placeholder="Concrete progress, however small.">'+esc(editing?editing.wins:'')+'</textarea>'+
      '<label for="reviewLessons">What did reality teach you?</label><textarea id="reviewLessons" placeholder="Obstacles, mistakes, surprises, evidence.">'+esc(editing?editing.lessons:'')+'</textarea>'+
      '<label for="reviewNext">What is the next week for?</label><textarea id="reviewNext" placeholder="One to three actions tied to your highest goals.">'+esc(editing?editing.next:'')+'</textarea>'+
      '<div class="actions"><button class="btn primary" type="button" id="saveReviewBtn">'+(editing?'Save changes':'Save weekly review')+'</button>'+(editing?'<button class="btn ghost" type="button" id="cancelReviewEdit">Cancel edit</button>':'')+'</div>'+
      '<h2>Previous reviews</h2>'+(entries||'<p class="empty">No weekly reviews yet.</p>');
    document.getElementById('saveReviewBtn').onclick=()=>{
      const entry={date:document.getElementById('reviewDate').value,wins:document.getElementById('reviewWins').value.trim(),lessons:document.getElementById('reviewLessons').value.trim(),next:document.getElementById('reviewNext').value.trim()};
      if(!entry.date){ playSound('error'); alert('Choose a date for this review first.'); return; }
      if(!entry.wins&&!entry.lessons&&!entry.next){ playSound('error'); alert('Write at least one part of the review first.'); return; }
      const result=saveReviewEntry(entry,editingReviewIndex);
      if(!result.ok){ playSound('error'); alert(result.error); return; }
      editingReviewIndex=null;
      save(); render(); playSound('success');
    };
    const cancelEdit=document.getElementById('cancelReviewEdit');
    if(cancelEdit) cancelEdit.onclick=()=>{ editingReviewIndex=null; render(); };
    card.querySelectorAll('[data-edit-review]').forEach(btn=>btn.onclick=()=>{
      editingReviewIndex=+btn.dataset.editReview;
      render();
      const wins=document.getElementById('reviewWins'); if(wins) wins.focus();
    });
    card.querySelectorAll('[data-delete-review]').forEach(btn=>btn.onclick=()=>{
      const index=+btn.dataset.deleteReview;
      playSound('warning');
      if(!confirm('Delete this weekly review? You can undo it during this session.')){ playSound('cancel'); return; }
      deleteReviewEntry(index);
    });
  } else if(step.type==='report'){
    card.innerHTML=h+'<p class="lead">Your complete WriteRaft report. Print it, save it as PDF, or export it as Markdown.</p>'+backupStatusHtml()+'<div class="actions"><button class="btn primary" type="button" onclick="exportMarkdown()">Export Markdown</button><button class="btn secondary" type="button" onclick="exportJson()">Export backup JSON</button><button class="btn secondary" type="button" onclick="exportPdf()">Export PDF</button><button class="btn secondary" type="button" onclick="window.print()">Print</button></div>'+reportHtml(false);
  }
  bindVideoCards(); renderIndex(); save(); updateMeters(); renderBanners(); decorateButtons(document); enhanceAccessibility(card);
  if(step.id!==lastRenderedStepId){
    const reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'});
  }
  lastRenderedStepId=step.id;
}
function updateIndexProgress(){
  const panel=document.getElementById('indexPanel'); if(!panel) return;
  const list=steps(); const buttons=panel.querySelectorAll('[data-step]');
  if(buttons.length!==list.length){ renderIndex(); return; }
  const scrollTop=panel.scrollTop;
  buttons.forEach((button,i)=>{
    const step=list[i];
    button.classList.toggle('current',i===stepIndex);
    button.classList.toggle('done',isDone(step));
    if(i===stepIndex) button.setAttribute('aria-current','page'); else button.removeAttribute('aria-current');
    const label=button.querySelector('.btn-label');
    if(label&&label.textContent!==step.title) label.textContent=step.title;
    else if(!label&&button.textContent!==step.title) button.textContent=step.title;
  });
  if(panel.scrollTop!==scrollTop) panel.scrollTop=scrollTop;
}
function renderIndex(){
  const list=steps(); const panel=document.getElementById('indexPanel');
  const scrollTop=panel.scrollTop;
  let h='', lastStage='';
  list.forEach((step,i)=>{
    if(step.stage!==lastStage){ h+='<h2>'+esc(step.stage)+'</h2>'; lastStage=step.stage; }
    h+='<button type="button" data-step="'+i+'"'+(i===stepIndex?' aria-current="page"':'')+' class="'+(i===stepIndex?'current ':'')+(isDone(step)?'done':'')+'">'+esc(step.title)+'</button>';
  });
  panel.innerHTML=h;
  panel.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{ stepIndex=+b.dataset.step; panel.classList.remove('open'); if(window.innerWidth<=860) document.getElementById('indexBtn').setAttribute('aria-expanded','false'); render(); });
  panel.scrollTop=scrollTop;
}
function download(name,text,type){
  try{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([text],{type}));
    a.download=name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    return true;
  }catch(e){
    alert('The download could not be started. Try the Print report button and save as PDF instead.');
    return false;
  }
}
function markdown(){
  let out='# '+(state.planTitle||'WriteRaft Report')+'\n\n'+(state.planDescription||'')+'\n';
  out+='\n## Past Authoring: Your Life Story\n';
  state.past.epochs.forEach((epoch,epochIndex)=>{
    out+='\n### Stage '+(epochIndex+1)+': '+(epoch.title||'Untitled stage')+'\n';
    epoch.experiences.forEach(experience=>{
      if(!experience.title.trim()&&!experience.description.trim()&&!experience.impact.trim()) return;
      out+='\n#### '+(experience.title||'Untitled experience')+(experience.critical?' (turning point)':'')+'\n';
      out+='\n**What happened**\n\n'+(experience.description||'_Not written yet._')+'\n';
      out+='\n**How it shaped you**\n\n'+(experience.impact||'_Not written yet._')+'\n';
      if(experience.critical){
        out+='\n**How it came about**\n\n'+(experience.origins||'_Not written yet._')+'\n';
        out+='\n**What it changed**\n\n'+(experience.effects||'_Not written yet._')+'\n';
      }
    });
  });
  out+='\n## Present Authoring: Virtues and Faults\n';
  ['virtues','faults'].forEach(moduleName=>{
    const label=moduleName==='virtues'?'Virtues':'Faults';
    const module=state.present[moduleName];
    out+='\n### '+label+'\n';
    if(!module.order.length) out+='\n_Not selected yet._\n';
    module.order.forEach((id,rank)=>{
      const item=module.writing[id]||{};
      out+='\n#### '+(rank+1)+'. '+traitLabel(id)+'\n\n_'+traitDomainLabel(id)+'_\n';
      out+='\n**A short story**\n\n'+(item.story||'_Not written yet._')+'\n';
      out+='\n**Alternative outcome**\n\n'+(item.alternative||'_Not written yet._')+'\n';
      out+='\n**Guidelines for improvement**\n\n'+(item.guidelines||'_Not written yet._')+'\n';
    });
  });
  out+='\n## Future Authoring\n';
  stage1.forEach(([id,title])=>{ out+='\n## '+title+'\n\n'+(state.answers[id]||'_Not written yet._')+'\n'; });
  out+='\n## The Ideal Future\n\n'+(state.answers.idealFuture||'_Not written yet._')+'\n';
  out+='\n## A Future to Avoid\n\n'+(state.answers.futureToAvoid||'_Not written yet._')+'\n';
  state.order.forEach((gi,rank)=>{
    const g=state.goals[gi];
    out+='\n## Goal '+(rank+1)+': '+(g.title||'Untitled')+'\n\n'+(g.description||'')+'\n';
    strategize.forEach(([key,title])=>{ out+='\n### '+title+'\n\n'+(state.answers['goal'+gi+'-'+key]||'_Not written yet._')+'\n'; });
  });
  if(state.review.completedAt) out+='\n## North Star reached\n\n'+state.review.completedAt.slice(0,10)+'\n';
  if(state.review.entries.length){
    out+='\n## Weekly Reviews\n';
    state.review.entries.forEach(entry=>{
      out+='\n### '+(entry.date||'Undated review')+'\n';
      if(entry.wins) out+='\n**What moved**\n\n'+entry.wins+'\n';
      if(entry.lessons) out+='\n**What I learned**\n\n'+entry.lessons+'\n';
      if(entry.next) out+='\n**Next week**\n\n'+entry.next+'\n';
    });
  }
  return out;
}
window.exportMarkdown=()=>{
  const result=download('self-authoring-report.md',markdown(),'text/markdown');
  Promise.resolve(result).then(ok=>{ if(ok) playSound('exportDone'); }).catch(()=>{});
  return result;
};
window.exportJson=async()=>{
  const ok=await download('self-authoring-backup.json',JSON.stringify(state,null,2),'application/json');
  if(ok){ markBackupExported(); playSound('exportDone'); }
  return ok;
};
function exportPdf(){
  const i=steps().findIndex(s=>s.id==='report');
  if(i<0) return;
  stepIndex=i; hideCompletionMoment(); render(); playSound('exportDone');
  const oldTitle=document.title;
  document.title='WriteRaft Report '+new Date().toISOString().slice(0,10);
  const restore=()=>{ document.title=oldTitle; };
  if(window.addEventListener) window.addEventListener('afterprint',restore,{once:true});
  setTimeout(()=>{ window.print(); setTimeout(restore,1000); },300);
}
window.exportPdf=exportPdf;
document.getElementById('nextBtn').onclick=()=>{
  const list=steps(), step=list[stepIndex];
  if(step.type==='pastExperiences'){
    const done=state.past.epochs[step.epoch].experiences.filter(item=>item.title.trim()&&words(item.description)>=10).length;
    if(done<4 && !confirm('Only '+done+' of the recommended four experiences are written for this stage. Move on anyway?')){ playSound('cancel'); suppressDelegatedSoundUntil=Date.now()+300; return; }
  }
  if(step.type==='pastCritical' && criticalExperiences().length<Math.min(10,pastExperiences().length)){
    if(!confirm('You have selected '+criticalExperiences().length+' turning points. Move on anyway?')){ playSound('cancel'); suppressDelegatedSoundUntil=Date.now()+300; return; }
  }
  if(step.type==='presentSelect'){
    const count=state.present[step.module].selected[step.domain].length;
    if(count<2 && !confirm('Only '+count+' selected. The exercise asks for at least 2 in each domain. Move on anyway?')){ playSound('cancel'); suppressDelegatedSoundUntil=Date.now()+300; return; }
  }
  if(step.type==='presentFinal'){
    const count=state.present[step.module].final.length;
    if((count<6||count>9) && !confirm('You selected '+count+'. The recommended final list is 6 to 9, because you will write about each one. Move on anyway?')){ playSound('cancel'); suppressDelegatedSoundUntil=Date.now()+300; return; }
  }
  if(step.type==='write' && words(state.answers[step.field])<20){
    if(!confirm('This section is very short. The exercise works better with more writing. Move on anyway?')){ playSound('cancel'); suppressDelegatedSoundUntil=Date.now()+300; return; }
  }
  if(stepIndex<list.length-1){ stepIndex++; render(); }
  else goToStep('report');
};
document.getElementById('prevBtn').onclick=()=>{ if(stepIndex>0){ stepIndex--; render(); } };
document.getElementById('indexBtn').onclick=()=>{
  const panel=document.getElementById('indexPanel');
  const btn=document.getElementById('indexBtn');
  if(window.innerWidth<=860){
    panel.classList.remove('hidden');
    document.querySelector('.layout').classList.remove('no-index');
    const open=panel.classList.toggle('open');
    btn.setAttribute('aria-expanded',String(open));
  }else{
    panel.classList.remove('open');
    const hidden=panel.classList.toggle('hidden');
    document.querySelector('.layout').classList.toggle('no-index',hidden);
    btn.setAttribute('aria-expanded',String(!hidden));
  }
};
document.getElementById('importTopBtn').onclick=()=>document.getElementById('importFile').click();
document.getElementById('exportBtn').onclick=()=>window.exportMarkdown();
document.getElementById('printBtn').onclick=()=>exportPdf();
document.getElementById('importFile').onchange=e=>{
  const file=e.target.files[0];
  e.target.value='';
  if(!file) return;
  if(file.size>10*1024*1024){ playSound('error'); alert('That file is too large to be a WriteRaft backup. Import accepts the backup JSON file exported by this app.'); return; }
  file.text().then(text=>{
    let s;
    try{ s=JSON.parse(text); }
    catch(err){ playSound('error'); alert('That file is not valid JSON. Import accepts only the backup JSON file exported by this app, not the Markdown report.'); return; }
    if(s&&s.state&&typeof s.state==='object') s=s.state;
    if(!s||!s.answers||typeof s.answers!=='object'||Array.isArray(s.answers)||!Array.isArray(s.goals)){
      playSound('error'); alert('That JSON file is not a WriteRaft backup. Nothing was changed.');
      return;
    }
    if(stateWritingChars(state)>=200&&!confirm('Importing replaces all writing currently saved on this device. You can undo it during this session. Replace it with this backup?')){ playSound('cancel'); return; }
    snapshotUndo('Import replaced your writing.');
    state=normalizeState(s);
    checkAchievements({silent:true});
    editingReviewIndex=null;
    previousDestinyPct=null;
    resolveStepIndex(); save(); render(); playSound('success');
    alert('Backup imported.');
  }).catch(()=>{ playSound('error'); alert('That backup file could not be read. Nothing was changed.'); });
};

function resolveStepIndex(){
  const list=steps();
  const byId=state.stepId?list.findIndex(step=>step.id===state.stepId):-1;
  if(byId>=0){ stepIndex=byId; return; }
  // Saved data from before Past Authoring used numeric steps for Future Authoring only.
  // Past Authoring adds 18 base steps and Present Authoring adds 20 before it, so shift the old position forward.
  const legacy=Number.isFinite(state.step)?state.step:0;
  stepIndex=Math.min(Math.max(legacy+(legacy>0?38:0),0),list.length-1);
}
resolveStepIndex();

const completionClose=document.getElementById('completionClose');
if(completionClose) completionClose.onclick=hideCompletionMoment;
const completionExport=document.getElementById('completionExport');
if(completionExport) completionExport.onclick=()=>{ hideCompletionMoment(); window.exportMarkdown(); };
const completionReview=document.getElementById('completionReview');
if(completionReview) completionReview.onclick=()=>goToStep('weekly-review');
document.addEventListener('keydown',event=>{
  const achievements=document.getElementById('achievementsOverlay');
  if(achievements&&!achievements.hidden){
    if(event.key==='Escape'){ event.preventDefault(); closeAchievements(); }
    else if(event.key==='Tab') trapTab(event,achievements);
    return;
  }
  const search=document.getElementById('searchOverlay');
  if(search&&!search.hidden){
    if(event.key==='Escape'){ event.preventDefault(); closeSearch(); }
    else if(event.key==='Tab') trapTab(event,search);
    return;
  }
  const overlay=document.getElementById('completionOverlay');
  if(overlay&&!overlay.hidden){
    if(event.key==='Escape'){ event.preventDefault(); hideCompletionMoment(); }
    else if(event.key==='Tab') trapTab(event,overlay);
    return;
  }
  const target=event.target;
  const typing=target&&(target.tagName==='INPUT'||target.tagName==='TEXTAREA'||target.tagName==='SELECT'||target.isContentEditable);
  if(typing) return;
  if(event.key==='/'&&!event.ctrlKey&&!event.metaKey&&!event.altKey){
    event.preventDefault(); playSound('searchOpen'); openSearch(); return;
  }
  if(event.altKey&&event.key==='ArrowLeft'){ event.preventDefault(); document.getElementById('prevBtn').click(); }
  else if(event.altKey&&event.key==='ArrowRight'){ event.preventDefault(); document.getElementById('nextBtn').click(); }
});

/* Backup reminder, undo, search, multi-tab guard, focus trap */
function lastBackupDate(){
  try{
    const raw=localStorage.getItem(BACKUP_KEY);
    if(!raw) return null;
    const date=new Date(raw);
    return Number.isNaN(date.getTime())?null:date;
  }catch(e){ return null; }
}
function backupDue(now){
  if(stateWritingChars(state)<200) return false;
  const last=lastBackupDate();
  if(!last) return true;
  const at=now?new Date(now):new Date();
  return at.getTime()-last.getTime()>=7*24*60*60*1000;
}
function backupStatusText(){
  const last=lastBackupDate();
  if(!last) return 'Last backup: never on this device. Export a backup JSON to keep your writing safe.';
  return 'Last backup: '+last.toLocaleDateString([], {day:'numeric',month:'long',year:'numeric'})+' at '+last.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})+'.';
}
function backupStatusHtml(){
  return '<p class="muted backup-status">'+esc(backupStatusText())+'</p>';
}
function markBackupExported(now){
  try{ localStorage.setItem(BACKUP_KEY,(now?new Date(now):new Date()).toISOString()); }catch(e){}
  document.querySelectorAll('.backup-status').forEach(el=>{ el.textContent=backupStatusText(); });
  renderBanners(true);
  scheduleAchievementCheck(350);
}
function backupDismissedToday(){
  try{ return localStorage.getItem(BACKUP_DISMISS_KEY)===new Date().toISOString().slice(0,10); }catch(e){ return false; }
}
const multiTabPeers=new Map();
function activePeerCount(){
  const cutoff=Date.now()-9000;
  multiTabPeers.forEach((seen,id)=>{ if(seen<cutoff) multiTabPeers.delete(id); });
  return multiTabPeers.size;
}
function renderBanners(force){
  const box=document.getElementById('appBanners');
  if(!box) return;
  const peers=activePeerCount();
  const due=backupDue()&&!backupDismissedToday();
  const signature=peers+'|'+due+'|'+(lastBackupDate()?lastBackupDate().toISOString():'never');
  if(!force&&signature===bannerSignature) return;
  bannerSignature=signature;
  let h='';
  if(peers>0) h+='<div class="app-banner warning" role="alert"><strong>WriteRaft is open in another tab or window.</strong><span>Newest writing can be overwritten by the older one. Close one and write in a single place.</span></div>';
  if(due) h+='<div class="app-banner" role="status"><strong>Back up your writing.</strong><span>'+esc(lastBackupDate()?'Your last backup is over a week old.':'You have real writing saved and no backup yet on this device.')+' A backup JSON keeps it safe if this browser or laptop is lost.</span><button class="btn primary" type="button" id="bannerExportBackup">Export backup</button><button class="btn ghost" type="button" id="bannerDismissBackup">Remind me tomorrow</button></div>';
  box.innerHTML=h;
  const exportBtn=document.getElementById('bannerExportBackup');
  if(exportBtn) exportBtn.onclick=()=>window.exportJson();
  const dismissBtn=document.getElementById('bannerDismissBackup');
  if(dismissBtn) dismissBtn.onclick=()=>{
    try{ localStorage.setItem(BACKUP_DISMISS_KEY,new Date().toISOString().slice(0,10)); }catch(e){}
    renderBanners(true);
  };
  decorateButtons(box);
  if(typeof applyTooltips==='function') applyTooltips(box);
}
function snapshotUndo(label){
  try{ sessionStorage.setItem(UNDO_KEY,JSON.stringify({label:label,state:state,stepIndex:stepIndex})); }catch(e){}
  showUndoToast(label);
}
function showUndoToast(label){
  const toast=document.getElementById('undoToast');
  const text=document.getElementById('undoText');
  if(!toast||!text) return;
  text.textContent=label;
  toast.hidden=false;
}
function hideUndoToast(){
  const toast=document.getElementById('undoToast');
  if(toast) toast.hidden=true;
}
function clearUndo(){
  try{ sessionStorage.removeItem(UNDO_KEY); }catch(e){}
  hideUndoToast();
}
function restoreUndo(){
  let raw=null;
  try{ raw=sessionStorage.getItem(UNDO_KEY); }catch(e){}
  if(!raw) return false;
  try{
    const snapshot=JSON.parse(raw);
    if(!snapshot||!snapshot.state||!snapshot.state.answers||!Array.isArray(snapshot.state.goals)) return false;
    state=normalizeState(snapshot.state);
    editingReviewIndex=null;
    previousDestinyPct=null;
    if(Number.isInteger(snapshot.stepIndex)) stepIndex=snapshot.stepIndex;
    resolveStepIndex();
    clearUndo();
    suppressAchievementCheckUntil=Date.now()+1500;
    save(); render(); playSound('undo');
    return true;
  }catch(e){ return false; }
}
function saveReviewEntry(entry,editingIndex){
  const duplicate=state.review.entries.findIndex((item,index)=>item.date===entry.date&&index!==editingIndex);
  if(editingIndex!==null&&editingIndex!==undefined&&state.review.entries[editingIndex]){
    if(duplicate>=0) return {ok:false,error:'Another review already uses '+entry.date+'. Choose a different date, or edit that review instead.'};
    state.review.entries[editingIndex]=entry;
    return {ok:true,edited:true};
  }
  if(duplicate>=0){
    if(!confirm('A review for '+entry.date+' already exists. Replace it with this one?')) return {ok:false,error:'Nothing was changed.'};
    state.review.entries[duplicate]=entry;
    return {ok:true,replaced:true};
  }
  state.review.entries.push(entry);
  return {ok:true};
}
function deleteReviewEntry(index){
  if(!state.review.entries[index]) return false;
  snapshotUndo('Weekly review deleted.');
  state.review.entries.splice(index,1);
  if(editingReviewIndex===index) editingReviewIndex=null;
  save(); render();
  return true;
}
function trapTab(event,container){
  if(!container||!container.querySelectorAll) return;
  const focusables=[...container.querySelectorAll('button, input, select, textarea, a[href]')].filter(el=>!el.disabled&&!el.hidden);
  if(!focusables.length) return;
  const first=focusables[0], last=focusables[focusables.length-1];
  if(event.shiftKey&&document.activeElement===first){ event.preventDefault(); last.focus(); }
  else if(!event.shiftKey&&document.activeElement===last){ event.preventDefault(); first.focus(); }
}
function searchEntries(){
  const list=steps();
  const byId={};
  list.forEach(step=>{ byId[step.id]=step; });
  const entries=[];
  const add=(stepId,title,text)=>{
    if(typeof text!=='string'||!text.trim()) return;
    const step=byId[stepId];
    entries.push({stepId:step?step.id:'report',title:title||(step?step.title:'Your Report'),text:text});
  };
  add('plan','Title Your Ideal Future',state.planTitle);
  add('plan','Title Your Ideal Future',state.planDescription);
  stage1.forEach(([id,title])=>add('s1-'+id,title,state.answers[id]));
  add('ideal','The Ideal Future',state.answers.idealFuture);
  add('avoid','A Future to Avoid',state.answers.futureToAvoid);
  state.order.forEach((gi,rank)=>{
    const goal=state.goals[gi];
    add('goal-'+gi,'Goal '+(rank+1)+': '+(goal.title||'Untitled'),goal.title);
    add('goal-'+gi,'Goal '+(rank+1)+': '+(goal.title||'Untitled'),goal.description);
    strategize.forEach(([key,title])=>add('strat-'+gi+'-'+key,'Goal '+(rank+1)+': '+title,state.answers['goal'+gi+'-'+key]));
  });
  const knownAnswers=new Set([...stage1.map(x=>x[0]),'idealFuture','futureToAvoid']);
  for(let gi=0;gi<8;gi++) strategize.forEach(([key])=>knownAnswers.add('goal'+gi+'-'+key));
  Object.entries(state.answers).forEach(([key,value])=>{ if(!knownAnswers.has(key)) add('report','Your Report',value); });
  state.past.epochs.forEach((epoch,epochIndex)=>{
    add('past-epochs','The Seven Stages of Your Life',epoch.title);
    epoch.experiences.forEach((experience,experienceIndex)=>{
      const label=experience.title||('Stage '+(epochIndex+1)+' experience '+(experienceIndex+1));
      add('past-experiences-'+epochIndex,label,experience.title);
      add('past-experiences-'+epochIndex,label,experience.description);
      add('past-impact-'+epochIndex,label+': How It Shaped You',experience.impact);
      add('past-analysis-'+epochIndex+'-'+experienceIndex+'-origins',label+': How It Came About',experience.origins);
      add('past-analysis-'+epochIndex+'-'+experienceIndex+'-effects',label+': What It Changed',experience.effects);
    });
  });
  ['virtues','faults'].forEach(moduleName=>{
    const label=moduleName==='virtues'?'Virtues':'Faults';
    state.present[moduleName].final.forEach(id=>add('present-'+moduleName+'-final','Choose Your Final '+label,traitLabel(id)));
    Object.entries(state.present[moduleName].writing).forEach(([id,item])=>{
      const base='present-'+moduleName+'-write-'+id.replace(/:/g,'-')+'-';
      add(base+'story',traitLabel(id)+': A Short Story',item.story);
      add(base+'alternative',traitLabel(id)+': Alternative Outcome',item.alternative);
      add(base+'guidelines',traitLabel(id)+': Guidelines for Improvement',item.guidelines);
    });
  });
  state.review.entries.forEach(entry=>{
    add('weekly-review','Weekly Review '+(entry.date||''),entry.date);
    add('weekly-review','Weekly Review '+(entry.date||''),entry.wins);
    add('weekly-review','Weekly Review '+(entry.date||''),entry.lessons);
    add('weekly-review','Weekly Review '+(entry.date||''),entry.next);
  });
  return entries;
}
function searchSnippetHtml(text,query){
  const lower=text.toLowerCase(), at=lower.indexOf(query.toLowerCase());
  if(at<0) return esc(text.slice(0,140));
  const start=Math.max(0,at-60), end=Math.min(text.length,at+query.length+80);
  return (start>0?'...':'')+esc(text.slice(start,at))+'<mark>'+esc(text.slice(at,at+query.length))+'</mark>'+esc(text.slice(at+query.length,end))+(end<text.length?'...':'');
}
function searchWriting(query){
  const q=String(query||'').trim();
  if(q.length<2) return [];
  const lower=q.toLowerCase();
  return searchEntries()
    .filter(entry=>entry.text.toLowerCase().includes(lower))
    .slice(0,50)
    .map(entry=>({stepId:entry.stepId,title:entry.title,text:entry.text,snippetHtml:searchSnippetHtml(entry.text,q)}));
}
function renderSearchResults(){
  const input=document.getElementById('searchInput');
  const box=document.getElementById('searchResults');
  if(!input||!box) return;
  const q=input.value.trim();
  if(q.length<2){ box.innerHTML='<p class="muted">Type at least two characters to search all your writing.</p>'; return; }
  const results=searchWriting(q);
  if(!results.length){ box.innerHTML='<p class="empty">No matches for "'+esc(q)+'".</p>'; return; }
  box.innerHTML='<p class="muted">'+results.length+' match'+(results.length===1?'':'es')+'</p>'+results.map(result=>
    '<button class="search-result" type="button" data-search-step="'+esc(result.stepId)+'"><strong>'+esc(result.title)+'</strong><span>'+result.snippetHtml+'</span></button>'
  ).join('');
  box.querySelectorAll('[data-search-step]').forEach(btn=>btn.onclick=()=>{
    const id=btn.dataset.searchStep;
    closeSearch();
    goToStep(id);
  });
  decorateButtons(box); enhanceAccessibility(box);
  if(typeof applyTooltips==='function') applyTooltips(box);
}
function openSearch(){
  const overlay=document.getElementById('searchOverlay');
  const input=document.getElementById('searchInput');
  if(!overlay||!input) return;
  searchReturnFocus=document.activeElement;
  overlay.hidden=false;
  renderSearchResults();
  input.focus();
  if(input.select) input.select();
}
function closeSearch(){
  const overlay=document.getElementById('searchOverlay');
  if(!overlay||overlay.hidden) return;
  overlay.hidden=true;
  const target=searchReturnFocus&&searchReturnFocus.focus?searchReturnFocus:document.getElementById('searchBtn');
  if(target&&target.focus) target.focus();
  searchReturnFocus=null;
}
(function initUpdates(){
  const searchBtn=document.getElementById('searchBtn');
  if(searchBtn) searchBtn.onclick=openSearch;
  const searchClose=document.getElementById('searchClose');
  if(searchClose) searchClose.onclick=closeSearch;
  const searchInput=document.getElementById('searchInput');
  if(searchInput){
    searchInput.addEventListener('input',renderSearchResults);
    searchInput.addEventListener('keydown',event=>{
      if(event.key==='Enter'){
        event.preventDefault();
        const first=document.querySelector('[data-search-step]');
        if(first) first.click();
      }
    });
  }
  const undoBtn=document.getElementById('undoBtn');
  if(undoBtn) undoBtn.onclick=()=>restoreUndo();
  const undoDismiss=document.getElementById('undoDismiss');
  if(undoDismiss) undoDismiss.onclick=()=>clearUndo();
  try{
    const raw=sessionStorage.getItem(UNDO_KEY);
    if(raw){ const snapshot=JSON.parse(raw); if(snapshot&&snapshot.label) showUndoToast(snapshot.label); }
  }catch(e){}
  /* Multi-tab guard: heartbeat between tabs of the same origin. */
  const tabId=Math.random().toString(36).slice(2)+Date.now().toString(36);
  let channel=null;
  const notePeer=id=>{
    if(!id||id===tabId) return;
    const was=activePeerCount()>0;
    multiTabPeers.set(id,Date.now());
    if(!was) renderBanners(true);
  };
  const announce=type=>{
    const message={type:type,id:tabId,at:Date.now()};
    try{ if(channel) channel.postMessage(message); }catch(e){}
    try{ localStorage.setItem('self-authoring-tab-heartbeat',JSON.stringify(message)); }catch(e){}
  };
  try{
    const existing=JSON.parse(localStorage.getItem('self-authoring-tab-heartbeat')||'null');
    if(existing&&existing.id!==tabId&&Date.now()-existing.at<9000) notePeer(existing.id);
  }catch(e){}
  if(typeof BroadcastChannel!=='undefined'){
    try{
      channel=new BroadcastChannel('self-authoring-tabs');
      channel.onmessage=event=>{
        const message=event.data||{};
        if(message.type==='bye'){ multiTabPeers.delete(message.id); renderBanners(true); return; }
        notePeer(message.id);
        if(message.type==='hello') announce('heartbeat');
      };
    }catch(e){ channel=null; }
  }
  if(window.addEventListener){
    window.addEventListener('storage',event=>{
      if(event.key!=='self-authoring-tab-heartbeat'||!event.newValue) return;
      try{
        const message=JSON.parse(event.newValue);
        if(message.type==='bye'){ multiTabPeers.delete(message.id); renderBanners(true); return; }
        notePeer(message.id);
      }catch(e){}
    });
    window.addEventListener('pagehide',()=>announce('bye'));
  }
  announce('hello');
  const heartbeat=setInterval(()=>{
    announce('heartbeat');
    const before=bannerSignature;
    renderBanners();
    if(before!==bannerSignature) bannerSignature=bannerSignature;
  },3000);
  if(heartbeat&&heartbeat.unref) heartbeat.unref();
})();

/* Appearance: accent theme, System/Light/Dark mode and text size.
   All saved on this device. Mode defaults to System. */
const APPEARANCE_THEMES=['north-star','forest','ember','royal','ocean','paper'];
const APPEARANCE_MODES=['system','light','dark'];
const TEXT_SIZES=['normal','large','xlarge'];
const THEME_BG={light:{'north-star':'#f4f6f8',forest:'#eef5ef',ember:'#fdf1ec',royal:'#f3efff',ocean:'#ecfeff',paper:'#faf7f0'},dark:{'north-star':'#0b1220',forest:'#0d1a12',ember:'#1d100b',royal:'#150e2a',ocean:'#06222b',paper:'#1c1917'}};
function resolveMode(mode,systemDark){
  if(!APPEARANCE_MODES.includes(mode)) mode='system';
  return mode==='dark'||(mode==='system'&&systemDark)?'dark':'light';
}
function systemPrefersDark(){
  try{ return !!(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches); }catch(e){ return false; }
}
function storedAppearance(){
  let theme='north-star',mode='system',size='normal';
  try{
    theme=localStorage.getItem('self-authoring-theme')||theme;
    mode=localStorage.getItem('self-authoring-mode')||mode;
    size=localStorage.getItem('self-authoring-text-size')||size;
  }catch(e){}
  if(!APPEARANCE_THEMES.includes(theme)) theme='north-star';
  if(!APPEARANCE_MODES.includes(mode)) mode='system';
  if(!TEXT_SIZES.includes(size)) size='normal';
  return {theme,mode,size};
}
function applyAppearance(prefs){
  const root=document.documentElement;
  const resolved=resolveMode(prefs.mode,systemPrefersDark());
  root.dataset.theme=prefs.theme;
  root.dataset.mode=prefs.mode;
  root.dataset.resolvedMode=resolved;
  root.dataset.textSize=prefs.size;
  root.style.colorScheme=resolved;
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta) meta.setAttribute('content',THEME_BG[resolved][prefs.theme]);
  return resolved;
}
(function initAppearance(){
  const prefs=storedAppearance();
  applyAppearance(prefs);
  const themeSelect=document.getElementById('themeSelect');
  const modeSelect=document.getElementById('modeSelect');
  const sizeSelect=document.getElementById('textSizeSelect');
  if(themeSelect){ themeSelect.value=prefs.theme; themeSelect.onchange=()=>{ prefs.theme=APPEARANCE_THEMES.includes(themeSelect.value)?themeSelect.value:'north-star'; try{ localStorage.setItem('self-authoring-theme',prefs.theme); }catch(e){} applyAppearance(prefs); }; }
  if(modeSelect){ modeSelect.value=prefs.mode; modeSelect.onchange=()=>{ prefs.mode=APPEARANCE_MODES.includes(modeSelect.value)?modeSelect.value:'system'; try{ localStorage.setItem('self-authoring-mode',prefs.mode); }catch(e){} applyAppearance(prefs); }; }
  if(sizeSelect){ sizeSelect.value=prefs.size; sizeSelect.onchange=()=>{ prefs.size=TEXT_SIZES.includes(sizeSelect.value)?sizeSelect.value:'normal'; try{ localStorage.setItem('self-authoring-text-size',prefs.size); }catch(e){} applyAppearance(prefs); }; }
  try{
    const query=window.matchMedia('(prefers-color-scheme: dark)');
    const onChange=()=>{ if(prefs.mode==='system') applyAppearance(prefs); };
    if(query.addEventListener) query.addEventListener('change',onChange);
    else if(query.addListener) query.addListener(onChange);
  }catch(e){}
})();

/* Accessibility labels for dynamic controls */
function enhanceAccessibility(root){
  const scope=root||document;
  if(!scope.querySelectorAll) return;
  scope.querySelectorAll('textarea, input, select').forEach(field=>{
    if(field.type==='hidden'||field.getAttribute('aria-label')||field.getAttribute('aria-labelledby')) return;
    if(field.id&&document.querySelector('label[for="'+field.id+'"]')) return;
    const wrap=field.closest('label');
    let label=wrap?wrap.textContent.trim().replace(/\s+/g,' '):'';
    if(!label){
      const card=field.closest('section, article, .past-card, .goal-row, .review-entry');
      const heading=card?card.querySelector('h1,h2,h3,strong'):null;
      label=(heading?heading.textContent.trim():'')||field.placeholder||field.id||'Writing field';
    }
    if(label) field.setAttribute('aria-label',label.slice(0,180));
  });
  scope.querySelectorAll('[data-present-trait], [data-present-final]').forEach(box=>{
    const wrap=box.closest('label');
    const text=wrap?wrap.textContent.trim().replace(/\s+/g,' '):'';
    if(text) box.setAttribute('aria-label','Select trait: '+text);
  });
  scope.querySelectorAll('[data-critical-epoch]').forEach(box=>{
    const wrap=box.closest('label');
    const strong=wrap?wrap.querySelector('strong'):null;
    const text=strong?strong.textContent.trim():(wrap?wrap.textContent.trim().replace(/\s+/g,' '):'');
    if(text) box.setAttribute('aria-label','Choose as turning point: '+text.slice(0,140));
  });
  scope.querySelectorAll('[data-move], [data-present-move]').forEach(btn=>{
    const row=btn.closest('.goal-row');
    const strong=row?row.querySelector('strong'):null;
    const name=strong?strong.textContent.trim():'this item';
    const direction=(btn.dataset.move||btn.dataset.presentMove)==='-1'?'up':'down';
    btn.setAttribute('aria-label','Move '+direction+' in ranking: '+name);
  });
  scope.querySelectorAll('[data-edit-review], [data-delete-review]').forEach(btn=>{
    const entry=btn.closest('.review-entry');
    const heading=entry?entry.querySelector('h3'):null;
    const when=heading?heading.textContent.trim():'this review';
    btn.setAttribute('aria-label',(btn.hasAttribute('data-edit-review')?'Edit weekly review for ':'Delete weekly review for ')+when);
  });
  scope.querySelectorAll('[data-load-video]').forEach(btn=>{
    btn.setAttribute('aria-label','Play video here: '+(btn.dataset.videoTitle||'context video'));
  });
  scope.querySelectorAll('a[href*="youtube.com/watch"]').forEach(link=>{
    const card=link.closest('.video-card');
    const heading=card?card.querySelector('h2'):null;
    link.setAttribute('aria-label','Watch on YouTube: '+(heading?heading.textContent.trim():'context video'));
  });
  scope.querySelectorAll('[data-search-step]').forEach(btn=>{
    const strong=btn.querySelector('strong');
    btn.setAttribute('aria-label','Jump to page: '+(strong?strong.textContent.trim():'search result'));
  });
}


/* Hover explanations: every button and link explains itself on hover */
const BUTTON_TIPS={
  indexBtn:'Show or hide the exercise index. Jump to any page and see what is done.',
  exportBtn:'Download your full report as a Markdown file you can keep or print.',
  printBtn:'Open the final report and print it, or save it as a PDF.',
  prevBtn:'Go back to the previous page. Your writing is already saved. Shortcut: Alt and Left arrow when not typing.',
  nextBtn:'Save and go to the next page. Shortcut: Alt and Right arrow when not typing.',
  themeSelect:'Change the accent colours. Your choice is saved on this device.',
  modeSelect:'System follows your Windows light or dark setting. Light and Dark stay fixed until you change them.',
  textSizeSelect:'Make the writing text Normal, Large or Extra large. Saved on this device.',
  timerStart:'Start or pause the suggested writing timer. Write continuously until it ends.',
  timerReset:'Reset the writing timer to the full suggested time.',
  importBtn:'Load a backup JSON file you exported earlier. It replaces what is saved here.',
  importTopBtn:'Load a backup JSON file you exported earlier. It replaces what is saved here.',
  resetBtn:'Delete all saved writing on this device and start again. Export a backup first if you want to keep it.',
  saveReviewBtn:'Save this weekly review on this device.',
  completionReview:'Go to the weekly review page and plan the week ahead.',
  completionExport:'Download your full report as a Markdown file.',
  completionClose:'Close this completion card. Your writing stays saved.',
  searchBtn:'Search all your writing and jump to the page where it lives. Shortcut: press / when not typing.',
  searchClose:'Close search and return to your writing.',
  undoBtn:'Restore your writing to how it was before that change.',
  undoDismiss:'Dismiss this undo option. The change stays.',
  cancelReviewEdit:'Cancel editing and leave this weekly review unchanged.',
  bannerExportBackup:'Download a backup JSON file of all your writing now.',
  bannerDismissBackup:'Hide this backup reminder for today.',
  soundBtn:'Turn soft button and navigation sounds on or off. Saved on this device.',
  pinSettingsBtn:'Set, change or remove the optional PIN screen lock. Off until you set a PIN.',
  lockBtn:'Lock WriteRaft now, or set a PIN if lock is off.',
  moreBtn:'Import, export, print, appearance, sound and PIN settings.',
  pinUnlockBtn:'Unlock WriteRaft with your PIN.',
  pinSaveBtn:'Save this PIN. The app will lock on reopen and after 5 minutes idle.',
  pinRemoveBtn:'Remove the PIN lock. Your current PIN is required.',
  pinLockNowBtn:'Lock WriteRaft now. Your writing stays saved.',
  pinSettingsClose:'Close PIN lock settings.',
  achievementsBtn:'View unlocked achievements. Locked achievements stay hidden until earned.',
  achievementsClose:'Close achievements and return to your writing.',
  achievementBannerClose:'Dismiss this achievement banner.'
};
function tipFor(el){
  if(el.id&&BUTTON_TIPS[el.id]) return BUTTON_TIPS[el.id];
  if(el.dataset&&el.dataset.step!==undefined) return 'Jump to: '+el.textContent.trim();
  if(el.dataset&&el.dataset.loadVideo) return 'Load and play this video inside the app. YouTube loads only when you press play.';
  if(el.dataset&&(el.dataset.move||el.dataset.presentMove)) return /Move up/.test(el.getAttribute('aria-label')||'')?'Move this up in the ranking. Higher means more important.':'Move this down in the ranking. Lower means less important.';
  if(el.hasAttribute&&el.hasAttribute('data-go-review')) return 'Go to the weekly review page and plan the week ahead.';
  if(el.dataset&&el.dataset.searchStep) return 'Jump to this page in your writing.';
  const text=(el.textContent||'').trim();
  if(text==='Export PDF') return 'Opens the print dialog. Choose Save as PDF to keep the report as a PDF file.';
  if(text==='Edit this review') return 'Load this weekly review into the form above so you can change it.';
  if(text==='Delete this review') return 'Delete this weekly review. You can undo it during this session.';
  if(/Export.*JSON|Export backup/.test(text)) return 'Download a backup JSON file of all your writing. Import it later to restore or move devices.';
  if(/Export/.test(text)) return 'Download this report as a Markdown file you can keep or print.';
  if(text==='Print') return 'Print this report, or save it as a PDF.';
  if(text==='Watch on YouTube') return 'Open this video on YouTube in your browser.';
  if(text==='Start weekly review') return 'Go to the weekly review page and plan the week ahead.';
  return '';
}
function applyTooltips(root){
  (root||document).querySelectorAll('button, a.btn, select').forEach(el=>{
    if(el.title) return;
    const tip=tipFor(el);
    if(tip) el.title=tip;
  });
}
let tooltipQueued=false;
new MutationObserver(()=>{
  if(tooltipQueued) return;
  tooltipQueued=true;
  setTimeout(()=>{ tooltipQueued=false; decorateButtons(document); applyTooltips(document); enhanceAccessibility(document); },50);
}).observe(document.body,{childList:true,subtree:true});

/* Optional PIN screen lock. Off by default. Salted PBKDF2 hash only,
   never plaintext. This hides the screen; it does not encrypt writing. */
const PIN_KEY='self-authoring-pin-lock';
const PIN_ATTEMPTS_KEY='self-authoring-pin-attempts';
const PIN_IDLE_MS=5*60*1000;
let pinLocked=false,pinLastActivity=Date.now(),pinReturnFocus=null,pinSavedCaret=null;
function pinRecord(){ try{ const r=JSON.parse(localStorage.getItem(PIN_KEY)||'null'); return r&&r.salt&&r.hash?r:null; }catch(e){ return null; } }
function pinEnabled(){ return !!pinRecord(); }
function pinValid(pin){ return /^[0-9]{4,6}$/.test(String(pin||'')); }
function bytesToB64(bytes){ let s=''; bytes.forEach(b=>s+=String.fromCharCode(b)); return btoa(s); }
function b64ToBytes(s){ return Uint8Array.from(atob(s),c=>c.charCodeAt(0)); }
async function pinHash(pin,saltB64,iterations){
  const enc=new TextEncoder();
  const key=await crypto.subtle.importKey('raw',enc.encode(pin),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:b64ToBytes(saltB64),iterations:iterations||120000},key,256);
  return bytesToB64(new Uint8Array(bits));
}
async function pinSet(pin){
  const salt=new Uint8Array(16); crypto.getRandomValues(salt);
  const saltB64=bytesToB64(salt), iterations=120000;
  const hash=await pinHash(pin,saltB64,iterations);
  localStorage.setItem(PIN_KEY,JSON.stringify({version:1,algorithm:'PBKDF2-SHA256',iterations,salt:saltB64,hash}));
  localStorage.removeItem(PIN_ATTEMPTS_KEY);
}
async function pinVerify(pin){
  const r=pinRecord(); if(!r) return false;
  const hash=await pinHash(pin,r.salt,r.iterations);
  let diff=hash.length^r.hash.length;
  for(let i=0;i<Math.min(hash.length,r.hash.length);i++) diff|=hash.charCodeAt(i)^r.hash.charCodeAt(i);
  return diff===0;
}
function pinAttempts(){ try{ return JSON.parse(localStorage.getItem(PIN_ATTEMPTS_KEY)||'{"count":0,"until":0}'); }catch(e){ return {count:0,until:0}; } }
function pinDelayMs(count){ return [0,0,2000,5000,10000,30000,60000][Math.min(count,6)]||60000; }
function pinTrap(event,overlay){
  if(event.key!=='Tab') return;
  const items=[...overlay.querySelectorAll('button,input,select,a[href]')].filter(el=>!el.disabled&&el.offsetParent!==null);
  if(!items.length) return;
  const first=items[0],last=items[items.length-1];
  if(event.shiftKey&&document.activeElement===first){ event.preventDefault(); last.focus(); }
  else if(!event.shiftKey&&document.activeElement===last){ event.preventDefault(); first.focus(); }
}
function updatePinUi(){
  const enabled=pinEnabled();
  const btn=document.getElementById('pinSettingsBtn');
  if(btn){ btn.setAttribute('aria-label',enabled?'PIN lock on. Open PIN settings':'PIN lock off. Open PIN settings to set a PIN'); btn.title=enabled?'PIN lock is on. Change or remove it, or lock now.':'Optional PIN screen lock, off until you set a PIN.'; }
  const lockBtn=document.getElementById('lockBtn');
  if(lockBtn){ setButtonLabel(lockBtn,enabled?'Lock':'Set PIN','lock'); lockBtn.setAttribute('aria-label',enabled?'Lock WriteRaft now':'Set a PIN lock'); lockBtn.title=enabled?'Lock WriteRaft now. Your writing stays saved.':'Set an optional PIN screen lock. Off until you set a PIN.'; }
  const status=document.getElementById('pinStatus');
  if(status) status.textContent=enabled?'PIN lock is on. Auto-lock after 5 minutes idle.':'PIN lock is off.';
  const current=document.getElementById('pinCurrentWrap'); if(current) current.hidden=!enabled;
  const remove=document.getElementById('pinRemoveBtn'); if(remove) remove.hidden=!enabled;
  const lockNow=document.getElementById('pinLockNowBtn'); if(lockNow) lockNow.hidden=!enabled;
  const save=document.getElementById('pinSaveBtn'); if(save) save.textContent=enabled?'Change PIN':'Set PIN';
  const label=document.getElementById('pinNewLabel'); if(label) label.textContent=enabled?'New PIN, 4 to 6 digits':'PIN, 4 to 6 digits';
}
function lockApp(){
  if(!pinEnabled()||pinLocked) return;
  pauseAllVideos();
  const active=document.activeElement;
  pinSavedCaret=active&&active.id?{id:active.id,start:active.selectionStart,end:active.selectionEnd}:null;
  pinLocked=true;
  document.documentElement.classList.add('pin-locked');
  const overlay=document.getElementById('pinLockOverlay');
  const settings=document.getElementById('pinSettingsOverlay'); if(settings) settings.hidden=true;
  if(overlay){ overlay.hidden=false; const input=document.getElementById('pinUnlockInput'); if(input){ input.value=''; setTimeout(()=>input.focus(),30); } }
  playSound('lock');
}
function unlockApp(){
  pinLocked=false; pinLastActivity=Date.now();
  document.documentElement.classList.remove('pin-locked');
  const overlay=document.getElementById('pinLockOverlay'); if(overlay) overlay.hidden=true;
  playSound('unlock');
  if(pinSavedCaret){ const el=document.getElementById(pinSavedCaret.id); if(el){ el.focus(); try{ el.setSelectionRange(pinSavedCaret.start,pinSavedCaret.end); }catch(e){} } pinSavedCaret=null; }
}
function openPinSettings(){
  pinReturnFocus=document.activeElement;
  updatePinUi();
  const overlay=document.getElementById('pinSettingsOverlay');
  ['pinCurrentInput','pinNewInput','pinConfirmInput'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; });
  const err=document.getElementById('pinSettingsError'); if(err) err.textContent='';
  if(overlay){ overlay.hidden=false; const first=document.getElementById(pinEnabled()?'pinCurrentInput':'pinNewInput'); setTimeout(()=>first&&first.focus(),30); }
}
function closePinSettings(){
  const overlay=document.getElementById('pinSettingsOverlay'); if(overlay) overlay.hidden=true;
  if(pinReturnFocus&&pinReturnFocus.focus) pinReturnFocus.focus();
}
function initPinLock(){
  updatePinUi();
  const settingsBtn=document.getElementById('pinSettingsBtn'); if(settingsBtn) settingsBtn.onclick=()=>{ closeMoreMenu(false); openPinSettings(); };
  const lockBtn=document.getElementById('lockBtn'); if(lockBtn) lockBtn.onclick=()=>{ if(pinEnabled()) lockApp(); else openPinSettings(); };
  const close=document.getElementById('pinSettingsClose'); if(close) close.onclick=closePinSettings;
  const settingsOverlay=document.getElementById('pinSettingsOverlay');
  if(settingsOverlay) settingsOverlay.addEventListener('keydown',e=>{ pinTrap(e,settingsOverlay); if(e.key==='Escape') closePinSettings(); });
  const lockOverlay=document.getElementById('pinLockOverlay');
  if(lockOverlay) lockOverlay.addEventListener('keydown',e=>pinTrap(e,lockOverlay));
  const lockNow=document.getElementById('pinLockNowBtn'); if(lockNow) lockNow.onclick=lockApp;
  const remove=document.getElementById('pinRemoveBtn');
  if(remove) remove.onclick=async()=>{
    const err=document.getElementById('pinSettingsError'); err.textContent='';
    const current=document.getElementById('pinCurrentInput').value;
    if(!pinValid(current)||!(await pinVerify(current))){ err.textContent='Current PIN is incorrect.'; playSound('error'); return; }
    localStorage.removeItem(PIN_KEY); localStorage.removeItem(PIN_ATTEMPTS_KEY);
    updatePinUi(); closePinSettings(); playSound('success'); scheduleAchievementCheck(350);
  };
  const form=document.getElementById('pinSettingsForm');
  if(form) form.onsubmit=async(e)=>{
    e.preventDefault();
    const err=document.getElementById('pinSettingsError'); err.textContent='';
    const next=document.getElementById('pinNewInput').value;
    const confirm=document.getElementById('pinConfirmInput').value;
    if(pinEnabled()){
      const current=document.getElementById('pinCurrentInput').value;
      if(!pinValid(current)||!(await pinVerify(current))){ err.textContent='Current PIN is incorrect.'; playSound('error'); return; }
    }
    if(!pinValid(next)){ err.textContent='PIN must be 4 to 6 digits.'; playSound('error'); return; }
    if(next!==confirm){ err.textContent='PINs do not match.'; playSound('error'); return; }
    try{ await pinSet(next); }catch(ex){ err.textContent='PIN could not be saved on this device.'; playSound('error'); return; }
    pinLastActivity=Date.now(); updatePinUi(); closePinSettings(); playSound('success'); scheduleAchievementCheck(350);
  };
  const unlockForm=document.getElementById('pinUnlockForm');
  if(unlockForm) unlockForm.onsubmit=async(e)=>{
    e.preventDefault();
    const err=document.getElementById('pinUnlockError'); err.textContent='';
    const input=document.getElementById('pinUnlockInput');
    const attempts=pinAttempts(); const wait=attempts.until-Date.now();
    if(wait>0){ err.textContent='Wait '+Math.ceil(wait/1000)+' seconds, then try again.'; playSound('error'); return; }
    if(pinValid(input.value)&&await pinVerify(input.value)){
      localStorage.removeItem(PIN_ATTEMPTS_KEY); input.value=''; unlockApp(); return;
    }
    const count=(attempts.count||0)+1, delay=pinDelayMs(count);
    try{ localStorage.setItem(PIN_ATTEMPTS_KEY,JSON.stringify({count,until:Date.now()+delay})); }catch(ex){}
    input.value=''; input.focus();
    err.textContent=delay?'Incorrect PIN. Wait '+Math.ceil(delay/1000)+' seconds before trying again.':'Incorrect PIN.';
    playSound('error');
  };
  ['pointerdown','keydown','touchstart','wheel'].forEach(name=>document.addEventListener(name,()=>{ if(!pinLocked) pinLastActivity=Date.now(); },{passive:true,capture:true}));
  setInterval(()=>{
    if(!pinEnabled()||pinLocked) return;
    if(videoPlaybackSuspendsPinLock()){ pinLastActivity=Date.now(); return; }
    if(Date.now()-pinLastActivity>=PIN_IDLE_MS) lockApp();
  },1000);
  if(pinEnabled()) lockApp();
}


/* Minimal header More menu */
function moreMenuItems(){ const menu=document.getElementById('moreMenu'); return menu?[...menu.querySelectorAll('button,select')].filter(el=>!el.disabled&&el.offsetParent!==null):[]; }
function closeMoreMenu(returnFocus){
  const menu=document.getElementById('moreMenu'), btn=document.getElementById('moreBtn');
  if(menu) menu.hidden=true;
  if(btn) btn.setAttribute('aria-expanded','false');
  if(returnFocus&&btn) btn.focus();
}
function openMoreMenu(focusWhere){
  const menu=document.getElementById('moreMenu'), btn=document.getElementById('moreBtn');
  if(!menu||!btn) return;
  menu.hidden=false; btn.setAttribute('aria-expanded','true');
  if(focusWhere){ const items=moreMenuItems(); const target=focusWhere==='last'?items[items.length-1]:items[0]; if(target) target.focus(); }
}
function initMoreMenu(){
  const menu=document.getElementById('moreMenu'), btn=document.getElementById('moreBtn');
  if(!menu||!btn) return;
  btn.onclick=()=>{ if(menu.hidden) openMoreMenu(false); else closeMoreMenu(false); };
  btn.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){ e.preventDefault(); openMoreMenu('first'); }
    else if(e.key==='ArrowUp'){ e.preventDefault(); openMoreMenu('last'); }
    else if(e.key==='Escape'&&!menu.hidden){ e.preventDefault(); closeMoreMenu(true); }
  });
  menu.addEventListener('keydown',e=>{
    const items=moreMenuItems(); const i=items.indexOf(document.activeElement);
    if(e.key==='Escape'){ e.preventDefault(); closeMoreMenu(true); }
    else if(e.key==='ArrowDown'){ e.preventDefault(); const n=items[(i+1)%items.length]; if(n)n.focus(); }
    else if(e.key==='ArrowUp'){ e.preventDefault(); const n=items[(i-1+items.length)%items.length]; if(n)n.focus(); }
    else if(e.key==='Home'){ e.preventDefault(); if(items[0])items[0].focus(); }
    else if(e.key==='End'){ e.preventDefault(); if(items[items.length-1])items[items.length-1].focus(); }
  });
  menu.addEventListener('click',e=>{
    const item=e.target.closest?e.target.closest('button'):null;
    if(item&&['importTopBtn','exportBtn','printBtn'].includes(item.id)) closeMoreMenu(false);
  });
  document.addEventListener('pointerdown',e=>{
    if(!menu.hidden&&!e.target.closest('.more-wrap')) closeMoreMenu(false);
  },true);
  document.addEventListener('focusin',e=>{
    if(!menu.hidden&&!e.target.closest('.more-wrap')) closeMoreMenu(false);
  });
}

/* Achievements: meaningful milestones, weighted across the exercise.
   Locked achievements are never rendered. Checks are debounced off the
   typing path, banners queue one at a time and never steal focus. */
const ACHIEVEMENT_TIER_POINTS={Bronze:1,Silver:2,Gold:3,Mythic:5};
const ACHIEVEMENT_SYMBOLS={
  gate:'M14 54V24l18-12 18 12v30M14 34h36M32 54V34M23 54V28M41 54V28',
  bridge:'M6 42h52M10 42v10M20 42v10M32 42v10M44 42v10M54 42v10M8 42c7-14 13-20 24-20s17 6 24 20M18 34v-8M32 30V20M46 34v-8',
  candle:'M32 8c6 8 6 14 0 20-6-6-6-12 0-20ZM25 34h14v20H25zM18 54h28M32 34v-6',
  cairn:'M18 52h28M22 42h20l4 10H18zM25 32h14l3 10H22zM28 22h8l3 10H25zM32 12l4 10h-8z',
  river:'M10 12c16 6-4 14 12 20s-4 14 12 20M24 10c16 6-4 14 12 20s-4 14 12 20M8 52h48',
  labyrinth:'M12 12h40v40H22V24h20v18H32M12 32h10M42 42h10',
  roots:'M32 8v18M32 26C24 32 18 36 12 52M32 26c0 10-2 18-6 28M32 26c2 10 4 18 8 28M32 26c8 6 14 10 20 26M20 18h24',
  tree:'M32 54V30M32 30C20 28 14 20 16 10c10 0 16 6 16 14 0-8 6-14 16-14 2 10-4 18-16 20M32 38l-10-8M32 42l12-10M20 54h24',
  scroll:'M20 10h28v38H20zM20 10c-6 0-8 5-4 8 3 2 4 0 4-4M20 48c-6 0-8 5-4 8 3 2 4 0 4-4M48 10v38M27 22h14M27 30h14M27 38h10',
  scales:'M32 10v38M18 52h28M14 18h36M14 18l-7 16h14zM50 18l-7 16h14zM7 34c4 5 10 5 14 0M43 34c4 5 10 5 14 0M32 10l-6 8M32 10l6 8',
  crown:'M12 46l-4-26 16 12L32 14l8 18 16-12-4 26zM12 54h40M32 28l4 8-4 8-4-8z',
  quill:'M50 8C34 12 20 28 14 50l-4 8 8-4C40 48 52 30 50 8ZM18 46c8-12 18-22 28-30M14 54c8-2 14-6 20-12',
  laurel:'M32 54c-14-4-22-16-22-34 12 2 20 10 22 24 2-14 10-22 22-24 0 18-8 30-22 34ZM18 36l-8-2M22 26l-8-6M46 36l8-2M42 26l8-6',
  phoenix:'M32 54c-2-12-12-16-22-18 8-2 12-8 12-18 6 6 8 10 10 16 2-8 6-14 14-20-2 8 0 14 6 18-10 2-18 8-20 22ZM32 34l-6 10h12zM24 54h16',
  mirror:'M32 8a16 20 0 1 0 0 40 16 20 0 1 0 0-40ZM32 48v8M22 56h20M24 24l10-8M28 34l12-12',
  crackedMirror:'M32 8a16 20 0 1 0 0 40 16 20 0 1 0 0-40ZM32 12l-6 12 10 6-8 14M26 24l-10-4M36 30l12-6M32 48v8M22 56h20',
  keyhole:'M32 10a14 16 0 1 0 0 32 14 16 0 1 0 0-32ZM32 28l-6 22h12zM25 22h.01M39 22h.01',
  shield:'M32 6l20 7v16c0 15-8 24-20 29C20 53 12 44 12 29V13zM32 16v30M20 24l12 8 12-8',
  obsidian:'M32 6l18 18-8 30H22L14 24zM14 24h36M32 6L24 24l8 30 8-30zM22 54l10-30 10 30',
  hammer:'M38 8l18 10-8 12L30 20zM34 24L14 52M10 48l8 8M44 12l-8 12',
  octagon:'M22 8h20l14 14v20L42 56H22L8 42V22zM32 20l10 12-10 12-10-12zM32 8v12M56 32H42M32 56V44M8 32h14',
  lantern:'M24 8h16M32 8v8M20 22h24l-4 28H24zM20 22c6-6 18-6 24 0M32 30c5 6 5 10 0 15-5-5-5-9 0-15ZM18 56h28',
  sunrise:'M14 46a18 18 0 0 1 36 0M8 46h48M8 54h48M32 14V6M16 22l-6-6M48 22l6-6M24 34l8-8 8 8',
  abyssShield:'M32 6l20 7v15c0 8-3 15-8 20l-6-8-6 10-5-8C17 37 12 29 12 28V13zM18 54l14-12 14 12',
  futureScales:'M32 8v40M16 54h32M10 16h44M10 16l-6 18h12zM54 16l-6 18h12zM4 34c4 6 8 6 12 0M48 34c4 6 8 6 12 0M22 24l10-8 10 8',
  compass:'M32 6l6 20 20 6-20 6-6 20-6-20-20-6 20-6zM32 22l4 10-4 10-4-10zM10 10l8 8M54 10l-8 8M54 54l-8-8M10 54l8-8',
  arrow:'M10 54L46 18M30 12h22v22M18 46l-8 8M24 40l-10 2 2-10',
  banner:'M16 58V8M16 10h34l-8 10 8 10H16M24 20l6-5 6 5-6 5z',
  compass6:'M32 6v52M10 19l44 26M54 19L10 45M32 20l8 12-8 12-8-12z',
  compass8:'M32 4v56M4 32h56M12 12l40 40M52 12L12 52M32 18l6 14-6 14-6-14zM18 32l14-6 14 6-14 6z',
  sword:'M46 6l12 12-28 28-10-10zM20 36L8 48M12 40l12 12M8 56l8-8M38 14l8 8',
  armoury:'M18 54V22l14-12 14 12v32M18 34h28M32 10v44M12 54h40M24 26l8 8 8-8',
  shieldWall:'M10 16h14v30l-7 8-7-8zM25 12h14v34l-7 8-7-8zM40 16h14v30l-7 8-7-8zM17 28h.01M32 26h.01M47 28h.01',
  watchtower:'M22 58l4-34h12l4 34M18 24h28M22 12h20v12H22zM32 12V6M27 36h10M25 48h14M14 58h36',
  crossedSwords:'M14 8l28 34M50 8L22 42M42 42l10 10M22 42L12 52M36 14l8 8M28 14l-8 8M8 56l8-8M56 56l-8-8',
  moon:'M44 8a24 24 0 1 0 12 38A27 27 0 0 1 44 8ZM48 14l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',
  moonPhases:'M14 18a10 12 0 1 0 4 20 13 13 0 0 1-4-20ZM32 12a16 20 0 1 0 0 40 16 20 0 1 0 0-40ZM50 18a10 12 0 1 1-4 20 13 13 0 0 0 4-20Z',
  seasonWheel:'M32 8a24 24 0 1 0 0 48 24 24 0 1 0 0-48ZM32 8v48M8 32h48M15 15l34 34M49 15L15 49M32 24l6 8-6 8-6-8z',
  book:'M32 16C25 10 16 8 8 10v38c8-2 17 0 24 6 7-6 16-8 24-6V10c-8-2-17 0-24 6ZM32 16v38M15 20c4-1 8 0 12 2M15 29c4-1 8 0 12 2M49 20c-4-1-8 0-12 2M49 29c-4-1-8 0-12 2',
  phoenixRising:'M32 58c0-14-8-20-20-24 10-1 16-7 18-18 3 7 4 11 2 17 4-9 10-16 20-21-3 9-1 16 4 22-12 3-20 10-24 24ZM18 58h28M32 40l-5 10h10z',
  key:'M22 22a12 12 0 1 0 0 24 12 12 0 1 0 0-24ZM31 31l23 23M46 46l8-8M52 52l6-6',
  lock:'M18 28h28v28H18zM24 28V18a8 8 0 0 1 16 0v10M32 38v8M27 54h10',
  mountainPath:'M6 54L26 18l10 16 8-10 14 30zM26 18l-4 10 8 2M18 54c8-8 4-12 10-18M42 54c-6-6-2-10-6-16',
  mountainRidge:'M4 54l16-28 12 14 10-22 18 36zM42 18l-4 10 8 2M20 26l-3 8 7 1M8 54h48',
  summit:'M6 56L32 8l26 48zM32 8l-7 14 7 4 7-4zM18 56c7-8 21-8 28 0M32 26v14l8 8',
  northStar:'M32 4l5 23 23 5-23 5-5 23-5-23-23-5 23-5zM32 20l3 9 9 3-9 3-3 9-3-9-9-3 9-3zM10 10l6 6M54 10l-6 6M54 54l-6-6M10 54l6-6',
  constellationCrown:'M10 44L6 18l17 11L32 10l9 19 17-11-4 26zM10 54h44M18 34l14-10 14 10M32 24v18M18 34l14 8 14-8'
};
function achievementSymbolSvg(symbol,tier){
  const path=ACHIEVEMENT_SYMBOLS[symbol]||ACHIEVEMENT_SYMBOLS.northStar;
  return '<svg class="achievement-symbol tier-'+String(tier||'Bronze').toLowerCase()+'" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle class="achievement-halo" cx="32" cy="32" r="29"/><path d="'+path+'"/><circle class="achievement-star-dot" cx="10" cy="12" r="1.7"/><circle class="achievement-star-dot" cx="54" cy="14" r="1.3"/><circle class="achievement-star-dot" cx="52" cy="52" r="1.6"/><circle class="achievement-star-dot" cx="12" cy="50" r="1.2"/></svg>';
}
function presentModuleWords(moduleName){
  return Object.values(state.present[moduleName].writing).reduce((sum,item)=>sum+words(item.story)+words(item.alternative)+words(item.guidelines),0);
}
function achievementMetrics(){
  const stats=progressStats();
  const past=pastProgress();
  const critical=criticalExperiences();
  const moduleMetrics={};
  ['virtues','faults'].forEach(moduleName=>{
    const module=state.present[moduleName];
    const progress=presentModuleProgress(moduleName);
    moduleMetrics[moduleName]={
      domains:PRESENT_DOMAINS.filter(([domain])=>module.selected[domain].length>=2).length,
      final:module.final.length,
      order:module.order.length,
      orderCoversFinal:module.final.length>0&&module.order.length===module.final.length&&module.final.every(id=>module.order.includes(id)),
      anyStory:module.order.some(id=>words((module.writing[id]||{}).story)>=20),
      writingDone:progress.writingDone,
      writingTotal:progress.writingTotal,
      words:presentModuleWords(moduleName)
    };
  });
  const strategyByGoal=Array.from({length:8},(_,gi)=>strategize.filter(([key])=>words(state.answers['goal'+gi+'-'+key])>=20).length);
  const sectionCount=key=>Array.from({length:8},(_,gi)=>words(state.answers['goal'+gi+'-'+key])>=20).filter(Boolean).length;
  const entries=state.review.entries;
  const baseline=state.achievements&&state.achievements.externalBaseline?state.achievements.externalBaseline:{backup:null,pin:false};
  const lastBackup=lastBackupDate();
  let pinOn=false;
  try{ pinOn=typeof pinEnabled==='function'&&pinEnabled(); }catch(e){}
  return {
    stats,past,critical:critical.length,
    origins:critical.filter(item=>words(item.experience.origins)>=10).length,
    effects:critical.filter(item=>words(item.experience.effects)>=10).length,
    virtues:moduleMetrics.virtues,faults:moduleMetrics.faults,
    better:words(state.answers.better),
    openingDone:stage1.filter(([id])=>words(state.answers[id])>=20).length,
    ideal:words(state.answers.idealFuture),avoid:words(state.answers.futureToAvoid),
    planTitle:state.planTitle.trim().length>0,planDescription:words(state.planDescription),
    anyGoalStrategy:strategyByGoal.some(count=>count===5),
    obstacles:sectionCount('obstacles'),monitoring:sectionCount('monitoring'),
    qualifyingReviews:entries.filter(entry=>words(entry.wins)>=10&&words(entry.lessons)>=10&&words(entry.next)>=10).length,
    reviews:entries.length,
    lessonsWords:entries.reduce((sum,entry)=>sum+words(entry.lessons),0),
    reviewAfterCompletion:!!state.review.completedAt&&entries.some(entry=>entry.date&&entry.date>state.review.completedAt.slice(0,10)),
    backup:!!lastBackup&&(!baseline.backup||lastBackup.getTime()>Date.parse(baseline.backup)),
    pin:pinOn&&!baseline.pin,
    totalWords:stats.totalWords,destinyPct:stats.pct,completedAt:state.review.completedAt
  };
}
const ACHIEVEMENTS=[
  ['first-gate','Past','gate','The First Gate','You named where the story begins.','Bronze','past',m=>m.past.epochsDone>=1],
  ['seven-epochs','Past','bridge','Seven Stages','A whole life, divided and faced in order.','Silver','past',m=>m.past.epochsDone>=7],
  ['first-witness','Past','candle','The First Witness','One significant experience, written plainly.','Bronze','past',m=>m.past.described>=1],
  ['twenty-eight-stones','Past','cairn','Twenty-Eight Stones','Four experiences in every stage. The map is filling.','Silver','past',m=>m.past.described>=28],
  ['half-the-river','Past','river','Half the River','Impact named for half your described experiences.','Silver','past',m=>m.past.impacts>=14],
  ['keeper-turning-points','Past','labyrinth','Keeper of Turning Points','Ten moments that bent the path, held in one view.','Silver','past',m=>m.critical>=10],
  ['origins-traced','Past','roots','Origins Traced','Every turning point: how it came about.','Gold','past',m=>m.critical>=10&&m.origins>=10],
  ['what-it-changed','Past','tree','What It Changed','Every turning point: what it made of you.','Gold','past',m=>m.critical>=10&&m.effects>=10],
  ['chronicler','Past','scroll','The Chronicler','The past is written, ordered and integrated.','Gold','past',m=>m.past.epochsDone>=7&&m.past.described>=28&&m.past.impacts>=28&&m.past.analysis>=20],
  ['strengths-surveyed','Present Virtues','scales','Strengths Surveyed','Virtues chosen across all five domains.','Bronze','present',m=>m.virtues.domains>=5],
  ['sovereign-virtues','Present Virtues','crown','Sovereign Virtues','Your strengths, ranked and claimed.','Silver','present',m=>m.virtues.final>=6&&m.virtues.final<=9&&m.virtues.orderCoversFinal],
  ['virtue-in-story','Present Virtues','quill','A Virtue in Story','A strength seen in a real moment, not a label.','Bronze','present',m=>m.virtues.anyStory],
  ['virtues-lived','Present Virtues','laurel','Virtues Lived','Every ranked virtue: story, alternative, guideline.','Gold','present',m=>m.virtues.order>0&&m.virtues.writingDone>=m.virtues.writingTotal],
  ['virtue-in-depth','Present Virtues','phoenix','Virtue in Depth','1,500 words on what is best in you.','Gold','present',m=>m.virtues.words>=1500],
  ['shadow-surveyed','Present Faults','mirror','Shadow Surveyed','Faults chosen across all five domains.','Bronze','present',m=>m.faults.domains>=5],
  ['facing-shadow','Present Faults','crackedMirror','Facing the Shadow','Faults named without flinching.','Silver','present',m=>m.faults.final>=6&&m.faults.final<=9&&m.faults.orderCoversFinal],
  ['first-confession','Present Faults','keyhole','First Confession','One fault, told as a true story.','Bronze','present',m=>m.faults.anyStory],
  ['guardrails-built','Present Faults','shield','Guardrails Built','Every ranked fault met with a guideline.','Gold','present',m=>m.faults.order>0&&m.faults.writingDone>=m.faults.writingTotal],
  ['shadow-in-depth','Present Faults','obsidian','Shadow in Depth','1,500 words on what must be governed.','Gold','present',m=>m.faults.words>=1500],
  ['one-thing-better','Future Stage 1','hammer','One Thing Better','The first honest aim, named.','Bronze','future',m=>m.better>=20],
  ['eight-questions','Future Stage 1','octagon','Eight Questions','Habits, social life, family, career, qualities: examined.','Silver','future',m=>m.openingDone>=8],
  ['lantern-bearer','Future Stage 1','lantern','The Lantern Bearer','An ideal future, clearly specified.','Silver','future',m=>m.ideal>=100],
  ['vision-in-full','Future Stage 1','sunrise','Vision in Full','An ideal future written at study depth.','Gold','future',m=>m.ideal>=300],
  ['guardian-abyss','Future Stage 1','abyssShield','Guardian at the Abyss','The future to avoid, named and refused.','Silver','future',m=>m.avoid>=100],
  ['two-futures-held','Future Stage 1','futureScales','Two Futures Held','Heaven and hell, both in view. That is motivation.','Gold','future',m=>m.ideal>=100&&m.avoid>=100],
  ['stage-one-complete','Future Stage 1','compass','Stage One Complete','The vision is whole. Sleep, then strategise.','Gold','future',m=>m.stats.stageDone>=10],
  ['first-aim','Goals and Strategy','arrow','The First Aim','One goal, defined well enough to pursue.','Bronze','future',m=>m.stats.goalsDone>=1],
  ['plan-named','Goals and Strategy','banner','The Plan Named','Your ideal future has a title and a shape.','Bronze','future',m=>m.planTitle&&m.planDescription>=20],
  ['six-aims','Goals and Strategy','compass6','Six Aims','Enough goals to build a life around.','Silver','future',m=>m.stats.goalsDone>=6],
  ['navigator','Goals and Strategy','compass8','The Navigator','Eight goals. One direction.','Silver','future',m=>m.stats.goalsDone>=8],
  ['first-strategy','Goals and Strategy','sword','First Strategy','One goal armed on all five sides.','Silver','future',m=>m.anyGoalStrategy],
  ['half-armoury','Goals and Strategy','armoury','Half the Armoury','Twenty strategy sections written.','Silver','future',m=>m.stats.strategyDone>=20],
  ['obstacles-faced','Goals and Strategy','shieldWall','Obstacles Faced','Every goal: obstacles named, solutions written.','Gold','future',m=>m.obstacles>=8],
  ['watchtower','Goals and Strategy','watchtower','The Watchtower','Every goal has evidence and a monitoring rhythm.','Gold','future',m=>m.monitoring>=8],
  ['strategist','Goals and Strategy','crossedSwords','The Strategist','Every goal armed with a plan.','Gold','future',m=>m.stats.strategyDone>=40],
  ['first-review','Living and Review','moon','First Review','The plan met reality once, honestly.','Bronze','living',m=>m.qualifyingReviews>=1],
  ['keeper-of-weeks','Living and Review','moonPhases','Keeper of Weeks','Four reviews. The plan met reality, repeatedly.','Silver','living',m=>m.reviews>=4],
  ['season-of-review','Living and Review','seasonWheel','A Season of Review','Twelve weeks of looking at your life straight.','Gold','living',m=>m.reviews>=12],
  ['reality-taught','Living and Review','book','Reality Taught','500 words of lessons, earned the hard way.','Silver','living',m=>m.lessonsWords>=500],
  ['living-it','Living and Review','phoenixRising','Living It','You reviewed after reaching the North Star. Completion became practice.','Gold','living',m=>m.reviewAfterCompletion],
  ['keeper-vault','Depth, Security, Completion','key','Keeper of the Vault','Your writing, backed up and safe.','Bronze','vault',m=>m.backup],
  ['locked-door','Depth, Security, Completion','lock','The Locked Door','A PIN guards the writing on this device.','Bronze','vault',m=>m.pin],
  ['three-thousand-words','Depth, Security, Completion','mountainPath','Three Thousand Words','Depth is building across the suite.','Bronze','depth',m=>m.totalWords>=3000],
  ['seventy-five-hundred','Depth, Security, Completion','mountainRidge','Seven Thousand Five Hundred','Halfway up the long ascent.','Silver','depth',m=>m.totalWords>=7500],
  ['long-ascent','Depth, Security, Completion','summit','The Long Ascent','15,000 words of honest writing.','Mythic','mythic',m=>m.totalWords>=15000],
  ['north-star','Depth, Security, Completion','northStar','North Star','Destiny reached. Now live it, and review weekly.','Mythic','mythic',m=>m.destinyPct>=100||!!m.completedAt],
  ['magnum-opus','Depth, Security, Completion','constellationCrown','Magnum Opus','The whole suite, complete and deep. Past, present, future, lived.','Mythic','mythic',m=>m.destinyPct>=100&&m.totalWords>=15000]
].map(([id,category,symbol,name,meaning,tier,sound,test])=>({id,category,symbol,name,meaning,tier,points:ACHIEVEMENT_TIER_POINTS[tier],sound,test}));
let achievementCheckTimer=null,achievementChecking=false,suppressAchievementCheckUntil=0;
let achievementBannerQueue=[],achievementBannerActive=false,achievementBannerTimer=null,achievementsReturnFocus=null;
function scheduleAchievementCheck(delay){
  if(achievementChecking) return;
  if(Date.now()<suppressAchievementCheckUntil) return;
  clearTimeout(achievementCheckTimer);
  achievementCheckTimer=setTimeout(()=>checkAchievements(),delay||900);
}
function checkAchievements(options){
  const silent=!!(options&&options.silent);
  if(achievementChecking) return [];
  achievementChecking=true;
  try{
    if(!state.achievements) state.achievements=blankAchievements();
    const metrics=achievementMetrics();
    const now=new Date().toISOString();
    const newly=ACHIEVEMENTS.filter(item=>!state.achievements.earned[item.id]&&item.test(metrics));
    newly.forEach(item=>{ state.achievements.earned[item.id]=now; });
    const wasInitialized=state.achievements.initialized;
    state.achievements.initialized=true;
    if(newly.length||!wasInitialized) save();
    if(newly.length&&!silent&&wasInitialized){
      achievementBannerQueue.push(...newly);
      showNextAchievementBanner();
    }
    return newly;
  }catch(e){
    return [];
  }finally{
    achievementChecking=false;
  }
}
function resetAchievementsAfterReset(){
  const last=lastBackupDate();
  let pinOn=false;
  try{ pinOn=typeof pinEnabled==='function'&&pinEnabled(); }catch(e){}
  state.achievements={initialized:true,earned:{},externalBaseline:{backup:last?last.toISOString():null,pin:pinOn}};
  achievementBannerQueue=[];
  hideAchievementBanner();
}
function achievementOverlayOpen(){
  return ['achievementsOverlay','searchOverlay','completionOverlay','pinLockOverlay','pinSettingsOverlay'].some(id=>{
    const el=document.getElementById(id); return el&&!el.hidden;
  })||document.hidden;
}
function hideAchievementBanner(){
  const banner=document.getElementById('achievementBanner');
  clearTimeout(achievementBannerTimer);
  achievementBannerTimer=null;
  achievementBannerActive=false;
  if(banner){ banner.hidden=true; banner.innerHTML=''; }
}
function showNextAchievementBanner(){
  const banner=document.getElementById('achievementBanner');
  if(!banner||achievementBannerActive||!achievementBannerQueue.length) return;
  if(achievementOverlayOpen()){
    clearTimeout(achievementBannerTimer);
    achievementBannerTimer=setTimeout(showNextAchievementBanner,1000);
    return;
  }
  const item=achievementBannerQueue.shift();
  const earned=state.achievements.earned[item.id];
  const date=earned?new Date(earned).toLocaleDateString([], {day:'numeric',month:'long',year:'numeric'}):'today';
  achievementBannerActive=true;
  banner.innerHTML='<div class="achievement-banner-symbol">'+achievementSymbolSvg(item.symbol,item.tier)+'</div><div class="achievement-banner-body"><p class="video-eyebrow">Achievement unlocked · '+esc(item.tier)+'</p><strong>'+esc(item.name)+'</strong><span>'+esc(item.meaning)+'</span><small>Earned '+esc(date)+'</small></div><button id="achievementBannerClose" class="btn ghost" type="button" aria-label="Dismiss achievement banner">Close</button>';
  banner.hidden=false;
  decorateButtons(banner);
  applyTooltips(banner);
  const close=document.getElementById('achievementBannerClose');
  if(close) close.onclick=()=>{ hideAchievementBanner(); showNextAchievementBanner(); };
  playSound('achievement'+item.sound[0].toUpperCase()+item.sound.slice(1)+item.tier);
  achievementBannerTimer=setTimeout(()=>{ hideAchievementBanner(); showNextAchievementBanner(); },7500);
}
function renderAchievements(){
  const list=document.getElementById('achievementsList');
  if(!list) return;
  const earned=ACHIEVEMENTS.filter(item=>state.achievements&&state.achievements.earned[item.id])
    .sort((a,b)=>String(state.achievements.earned[b.id]).localeCompare(String(state.achievements.earned[a.id])));
  if(!earned.length){
    list.innerHTML='<p class="empty">No achievements unlocked yet. Keep writing. The first constellation is earned by real work, not by opening the app.</p>';
    return;
  }
  list.innerHTML=earned.map(item=>{
    const date=new Date(state.achievements.earned[item.id]).toLocaleDateString([], {day:'numeric',month:'long',year:'numeric'});
    return '<article class="achievement-card tier-'+item.tier.toLowerCase()+'"><div class="achievement-card-symbol">'+achievementSymbolSvg(item.symbol,item.tier)+'</div><div><p class="video-eyebrow">'+esc(item.category)+' · '+esc(item.tier)+'</p><h3>'+esc(item.name)+'</h3><p>'+esc(item.meaning)+'</p><small>Earned '+esc(date)+'</small></div></article>';
  }).join('');
}
function openAchievements(){
  achievementsReturnFocus=document.activeElement;
  renderAchievements();
  const overlay=document.getElementById('achievementsOverlay');
  if(overlay){ overlay.hidden=false; const close=document.getElementById('achievementsClose'); if(close) close.focus(); }
}
function closeAchievements(){
  const overlay=document.getElementById('achievementsOverlay');
  if(overlay) overlay.hidden=true;
  if(achievementsReturnFocus&&achievementsReturnFocus.focus) achievementsReturnFocus.focus();
  achievementsReturnFocus=null;
  showNextAchievementBanner();
}
function initAchievements(){
  const btn=document.getElementById('achievementsBtn');
  if(btn) btn.onclick=openAchievements;
  const close=document.getElementById('achievementsClose');
  if(close) close.onclick=closeAchievements;
  const overlay=document.getElementById('achievementsOverlay');
  if(overlay) overlay.addEventListener('pointerdown',event=>{ if(event.target===overlay) closeAchievements(); });
  if(!state.achievements||!state.achievements.initialized) checkAchievements({silent:true});
  else scheduleAchievementCheck(1200);
}
window.SelfAuthoringAchievements={definitions:ACHIEVEMENTS,metrics:achievementMetrics,check:checkAchievements,symbolSvg:achievementSymbolSvg};

initMoreMenu();
initSound();
decorateButtons(document);
render();
decorateButtons(document);
applyTooltips(document);
initAchievements();
initPinLock();
