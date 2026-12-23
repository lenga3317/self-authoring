'use strict';
/* Self Authoring: local-only Past, Present and Future Authoring system.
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
  return clean;
}
function normalizeState(saved){
  const clean=Object.assign(blank(),saved||{});
  clean.answers=saved&&saved.answers&&typeof saved.answers==='object'?saved.answers:{};
  clean.goals=Array.from({length:8},(_,i)=>{
    const goal=saved&&Array.isArray(saved.goals)?saved.goals[i]:null;
    return {title:goal&&typeof goal.title==='string'?goal.title:'',description:goal&&typeof goal.description==='string'?goal.description:''};
  });
  clean.order=Array.isArray(clean.order)&&clean.order.length===8?clean.order:[0,1,2,3,4,5,6,7];
  clean.past=normalizePast(saved&&saved.past);
  clean.present=normalizePresent(saved&&saved.present);
  clean.review=normalizeReview(saved&&saved.review);
  if(saved&&!saved.stepId) clean.stepId=null;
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
function blank(){ return {answers:{}, goals:Array.from({length:8},()=>({title:'',description:''})), order:[0,1,2,3,4,5,6,7], planTitle:'', planDescription:'', past:blankPast(), present:blankPresent(), review:{completedAt:null,entries:[]}, step:0, stepId:'welcome', updated:null}; }
function load(){ try{ const s=JSON.parse(localStorage.getItem(KEY)); if(s && s.answers && Array.isArray(s.goals)) return normalizeState(s); }catch(e){} return blank(); }
function save(){ state.step=stepIndex; const current=steps()[stepIndex]; if(current) state.stepId=current.id; state.updated=new Date().toISOString(); localStorage.setItem(KEY,JSON.stringify(state)); const el=document.getElementById('saveState'); if(el) el.textContent='Saved on this device at '+new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}); }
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
      '<button class="btn primary" type="button" data-load-video="'+esc(video.id)+'" data-video-title="'+esc(video.title)+'">Play video here</button>'+
      '<a class="btn secondary" href="https://www.youtube.com/watch?v='+esc(video.id)+'" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>'+
    '</div>'+
    '<p class="muted video-note">Video loads from YouTube only when you press play. Your writing stays on this device.</p>'+
  '</section>';
}
function bindVideoCards(){
  document.querySelectorAll('[data-load-video]').forEach(button=>{
    button.onclick=()=>{
      const frame=button.closest('[data-video-frame]');
      if(!frame) return;
      const id=button.dataset.loadVideo;
      frame.innerHTML='<div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&rel=0" title="'+esc(button.dataset.videoTitle||'Context video')+'" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>';
    };
  });
}

function steps(){
  const list=[];
  list.push({id:'welcome',stage:'Start',title:'Self Authoring',type:'intro'});
  list.push({id:'past-intro',stage:'Past Authoring',title:'Your Life Story',type:'pastIntro'});
  list.push({id:'past-epochs',stage:'Past Authoring',title:'Seven Epochs of Your Life',type:'pastEpochs'});
  state.past.epochs.forEach((epoch,epochIndex)=>{
    list.push({id:'past-experiences-'+epochIndex,stage:'Past Authoring',title:'Epoch '+(epochIndex+1)+': Significant Experiences',type:'pastExperiences',epoch:epochIndex});
  });
  state.past.epochs.forEach((epoch,epochIndex)=>{
    list.push({id:'past-impact-'+epochIndex,stage:'Past Authoring',title:'Epoch '+(epochIndex+1)+': How It Shaped You',type:'pastImpact',epoch:epochIndex});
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
  if(step.type==='plan') return !!state.planTitle.trim();
  return false;
}
function timerHtml(mins){
  return '<div class="timer"><span>Suggested writing time</span><strong id="timerText">'+mins+':00</strong><button class="btn secondary" type="button" id="timerStart">Start timer</button><button class="btn ghost" type="button" id="timerReset">Reset</button><span class="muted">Write continuously. Do not edit yet.</span></div>';
}
function bindTimer(mins){
  timerLeft=mins*60; clearInterval(timer); timer=null;
  const text=document.getElementById('timerText'); if(!text) return;
  const draw=()=>{ text.textContent=Math.floor(timerLeft/60)+':'+String(timerLeft%60).padStart(2,'0'); };
  draw();
  document.getElementById('timerStart').onclick=e=>{
    if(timer){ clearInterval(timer); timer=null; e.target.textContent='Start timer'; return; }
    e.target.textContent='Pause timer';
    timer=setInterval(()=>{ if(timerLeft>0){timerLeft--;draw();} else {clearInterval(timer);timer=null;e.target.textContent='Start timer'; text.textContent='Time reached';} },1000);
  };
  document.getElementById('timerReset').onclick=()=>{ clearInterval(timer);timer=null;timerLeft=mins*60;draw(); };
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
  ta.addEventListener('input',()=>{ state.answers[step.field]=ta.value; save(); draw(); renderIndex(); updateMeters(); });
  ta.focus();
}
function pastReportHtml(){
  let h='<h2>Past Authoring: Your Life Story</h2>';
  state.past.epochs.forEach((epoch,epochIndex)=>{
    h+='<h3>Epoch '+(epochIndex+1)+': '+esc(epoch.title||'Untitled epoch')+'</h3>';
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
  overlay.hidden=false;
  document.body.classList.add('completion-open');
  const close=document.getElementById('completionClose');
  if(close) close.focus();
}
function hideCompletionMoment(){
  const overlay=document.getElementById('completionOverlay');
  if(overlay) overlay.hidden=true;
  document.body.classList.remove('completion-open');
}
function goToStep(id){
  const index=steps().findIndex(step=>step.id===id);
  if(index>=0){ stepIndex=index; hideCompletionMoment(); render(); }
}
function updateMeters(){
  const stats=progressStats();
  const {goalsDone,strategyDone,totalWords,past,present,overall,pct}=stats;
  const set=(id,text)=>{const el=document.getElementById(id); if(el) el.textContent=text;};
  const bar=(id,p)=>{const el=document.getElementById(id); if(el) el.style.width=Math.min(100,Math.round(p*100))+'%';};
  set('destinyPercent',pct+'%');
  set('destinyLabel',pct===0?'Start writing, take the first step':pct<40?'On the path, keep writing':pct<80?'Halfway to your North Star':pct<100?'Almost there, finish your strategy':'Destiny reached. Now live it, and review weekly.');
  set('wordMeterText',totalWords.toLocaleString()+' words'); bar('wordMeterBar',totalWords/5000);
  set('goalMeterText',goalsDone+' / 8'); bar('goalMeterBar',goalsDone/8);
  set('strategyMeterText',strategyDone+' / 40'); bar('strategyMeterBar',strategyDone/40);
  set('pastMeterText',Math.round(past.fraction*100)+'%'); bar('pastMeterBar',past.fraction);
  set('presentMeterText',Math.round(present.fraction*100)+'%'); bar('presentMeterBar',present.fraction);
  const path=document.getElementById('destinyPath'), traveller=document.getElementById('destinyTraveller');
  if(path&&traveller&&path.getTotalLength){
    const len=path.getTotalLength();
    path.style.strokeDasharray=len; path.style.strokeDashoffset=len*(1-overall);
    path.style.transition='stroke-dashoffset .8s ease';
    const point=path.getPointAtLength(len*overall);
    traveller.setAttribute('cx',point.x); traveller.setAttribute('cy',point.y);
  }
  document.body.classList.toggle('destiny-complete',pct>=100);
  if(pct>=100&&!state.review.completedAt){
    state.review.completedAt=new Date().toISOString();
    localStorage.setItem(KEY,JSON.stringify(state));
    showCompletionMoment(stats);
  } else if(previousDestinyPct!==null&&previousDestinyPct<100&&pct>=100){
    showCompletionMoment(stats);
  }
  previousDestinyPct=pct;
}
function render(){
  const list=steps();
  if(stepIndex>=list.length) stepIndex=list.length-1;
  if(stepIndex<0) stepIndex=0;
  const step=list[stepIndex];
  clearInterval(timer); timer=null;
  document.getElementById('progressBar').style.width=Math.round((stepIndex+1)/list.length*100)+'%';
  document.getElementById('prevBtn').disabled=stepIndex===0;
  document.getElementById('nextBtn').textContent=stepIndex===list.length-1?'Finish':'Next';
  const card=document.getElementById('stepCard');
  let h='<div class="eyebrow">'+esc(step.stage)+' · Step '+(stepIndex+1)+' of '+list.length+'</div><h1>'+esc(step.title)+'</h1>';
  if(step.type==='intro'){
    h+='<p class="lead">Sort yourself out. Marshal your arguments. Put yourself in order.</p>'+
     '<p>This system now holds Past, Present and Future Authoring together. First, write your life story. Then examine your virtues and faults as they are now. Then write your ideal future, a future to avoid, and the goals and strategies that follow.</p>'+
     '<p>Take it over several days. Past Authoring can take up to four hours, Present Authoring about two to three hours across Virtues and Faults, and Future Authoring about two and a half. Sleep between sessions when you can, and take 5 to 10 minute breaks when you need them.</p>'+
    '<p>Write privately and honestly. Brainstorm without criticising yourself. Grammar and spelling do not matter yet.</p>'+
    '<h2>Why this exercise matters</h2><p>Past Authoring tells the truth about where you came from. Present Authoring names the virtues you can build on and the faults that can pull you down. Future Authoring gives you a specified aim and a future to avoid, then turns both into goals and strategies. Together they replace vague guilt and vague hope with a written map.</p>'+
    videoCardHtml('welcome')+
    '<div class="actions"><button class="btn secondary" type="button" id="importBtn">Import a backup</button><button class="btn danger" type="button" id="resetBtn">Start again, delete saved writing</button></div>';
    card.innerHTML=h;
    document.getElementById('importBtn').onclick=()=>document.getElementById('importFile').click();
    document.getElementById('resetBtn').onclick=()=>{ if(confirm('Delete all saved Self Authoring writing on this device? Export a backup first if you want to keep it.')){ state=blank(); stepIndex=0; save(); render(); } };
  } else if(step.type==='pastIntro'){
    card.innerHTML=h+'<p class="lead">Understand where you have been, so the future you choose is built on the truth of your life.</p>'+
    '<p>Divide your life into seven epochs. In each one, describe the experiences that mattered, good and bad. Then look at how they shaped you, choose ten turning points, and examine those more deeply.</p>'+
    '<div class="prompt">Write as if remembering, not performing. Let scenes and images come. Be honest, take your time, and stop for the day if it becomes overwhelming. This is reflection, not therapy. If writing leaves you in serious distress, pause and speak to someone you trust or a qualified professional.</div>'+
    '<p class="muted">Acknowledgement: this independent system was inspired by the Self Authoring Suite created by Jordan B. Peterson, Daniel M. Higgins and Robert O. Pihl. It is not affiliated with or endorsed by them.</p>'+videoCardHtml('past');
  } else if(step.type==='pastEpochs'){
    let rows=state.past.epochs.map((epoch,i)=>'<div class="past-row"><label for="epoch-'+i+'">Epoch '+(i+1)+'</label><input id="epoch-'+i+'" type="text" data-epoch-title="'+i+'" placeholder="A name for this period of your life" value="'+esc(epoch.title)+'"></div>').join('');
    card.innerHTML=h+'<div class="prompt">Name seven periods that represent your life so far. They can be short or long. Give a crowded period its own epoch rather than forcing unlike years together.</div>'+rows;
    card.querySelectorAll('[data-epoch-title]').forEach(input=>input.oninput=()=>{ state.past.epochs[+input.dataset.epochTitle].title=input.value; save(); renderIndex(); updateMeters(); });
    const first=card.querySelector('input'); if(first) first.focus();
  } else if(step.type==='pastExperiences'){
    const epoch=state.past.epochs[step.epoch];
    let rows=epoch.experiences.map((experience,i)=>'<section class="past-card"><h2>Experience '+(i+1)+(i>=4?' <small class="muted">optional</small>':'')+'</h2><label for="past-title-'+i+'">Title</label><input id="past-title-'+i+'" type="text" data-past-title="'+i+'" placeholder="A short name you will recognise later" value="'+esc(experience.title)+'"><label for="past-description-'+i+'">What happened</label><textarea id="past-description-'+i+'" class="past-text" data-past-description="'+i+'" placeholder="Describe the event itself. Aim for about 1,000 characters, but do not stall over length.">'+esc(experience.description)+'</textarea><div class="meta"><span data-past-count="'+i+'"></span><span>Autosaves as you type.</span></div></section>').join('');
    card.innerHTML=h+'<p class="lead">'+esc(epoch.title||('Epoch '+(step.epoch+1)))+'</p><div class="prompt">Describe at least four significant experiences from this epoch, up to six. Include positive and negative experiences. For now, stay with what happened. You will examine the impact next.</div>'+rows;
    const drawCounts=()=>card.querySelectorAll('[data-past-count]').forEach(el=>{ const item=epoch.experiences[+el.dataset.pastCount]; el.textContent=item.description.length+' characters · '+words(item.description)+' words'; });
    drawCounts();
    card.querySelectorAll('[data-past-title]').forEach(input=>input.oninput=()=>{ epoch.experiences[+input.dataset.pastTitle].title=input.value; save(); renderIndex(); updateMeters(); });
    card.querySelectorAll('[data-past-description]').forEach(input=>input.oninput=()=>{ epoch.experiences[+input.dataset.pastDescription].description=input.value; save(); drawCounts(); renderIndex(); updateMeters(); });
  } else if(step.type==='pastImpact'){
    const epoch=state.past.epochs[step.epoch];
    const items=epoch.experiences.map((experience,i)=>({experience,i})).filter(item=>item.experience.title.trim()||item.experience.description.trim());
    let rows=items.length?items.map(({experience,i})=>'<section class="past-card"><h2>'+esc(experience.title||('Experience '+(i+1)))+'</h2><p class="muted">'+esc(experience.description)+'</p><label for="past-impact-'+i+'">How this shaped you</label><textarea id="past-impact-'+i+'" class="past-text" data-past-impact="'+i+'" placeholder="How did it change your view of yourself, other people, or the world? Aim for about 1,000 characters.">'+esc(experience.impact)+'</textarea><div class="meta"><span>'+experience.impact.length+' characters</span><span>Autosaves as you type.</span></div></section>').join(''):'<p class="empty">No experiences written for this epoch yet. Go back one step and add at least one.</p>';
    card.innerHTML=h+'<p class="lead">'+esc(epoch.title||('Epoch '+(step.epoch+1)))+'</p><div class="prompt">For each experience, write how it contributed to making you who you are today.</div>'+rows;
    card.querySelectorAll('[data-past-impact]').forEach(input=>input.oninput=()=>{ epoch.experiences[+input.dataset.pastImpact].impact=input.value; save(); renderIndex(); updateMeters(); });
  } else if(step.type==='pastCritical'){
    const items=pastExperiences();
    const selected=criticalExperiences().length;
    let rows=items.length?items.map(item=>'<label class="critical-row"><input type="checkbox" data-critical-epoch="'+item.epochIndex+'" data-critical-experience="'+item.experienceIndex+'" '+(item.experience.critical?'checked':'')+'><span><strong>'+esc(item.experience.title||'Untitled experience')+'</strong><small>'+esc(item.epoch.title||('Epoch '+(item.epochIndex+1)))+'</small></span></label>').join(''):'<p class="empty">No experiences written yet. Complete the epoch pages first.</p>';
    card.innerHTML=h+'<div class="prompt">Choose the ten experiences that most shaped your life. If you wrote fewer than ten, choose the ones that matter most. Selected: <strong id="criticalCount">'+selected+' / 10</strong></div>'+rows;
    const refresh=()=>{ const count=criticalExperiences().length; const el=document.getElementById('criticalCount'); if(el) el.textContent=count+' / 10'; card.querySelectorAll('[data-critical-epoch]').forEach(box=>{ box.disabled=!box.checked&&count>=10; }); };
    card.querySelectorAll('[data-critical-epoch]').forEach(box=>box.onchange=()=>{ state.past.epochs[+box.dataset.criticalEpoch].experiences[+box.dataset.criticalExperience].critical=box.checked; save(); refresh(); renderIndex(); updateMeters(); });
    refresh();
  } else if(step.type==='pastAnalysis'){
    const epoch=state.past.epochs[step.epoch], experience=epoch.experiences[step.experience];
    card.innerHTML=h+'<p class="lead">'+esc(experience.title||'Untitled experience')+'</p><p class="muted">'+esc(epoch.title||('Epoch '+(step.epoch+1)))+'</p><div class="prompt">'+esc(step.prompt)+'</div><label for="pastAnalysis">Your writing</label><textarea id="pastAnalysis" class="tall" placeholder="Aim for about 1,000 characters. Write honestly and in detail.">'+esc(experience[step.field])+'</textarea><div class="meta"><span id="pastAnalysisCount"></span><span>Autosaves as you type.</span></div>';
    const ta=document.getElementById('pastAnalysis'), count=document.getElementById('pastAnalysisCount');
    const draw=()=>{ count.textContent=ta.value.length+' characters · '+words(ta.value)+' words'; };
    draw(); ta.oninput=()=>{ experience[step.field]=ta.value; save(); draw(); renderIndex(); updateMeters(); }; ta.focus();
  } else if(step.type==='pastSummary'){
    const past=pastProgress();
    card.innerHTML=h+'<p class="lead">Your past, written as a story you can understand and tell.</p><p>'+past.described+' experiences described across '+past.epochsDone+' named epochs. '+past.critical+' turning points selected, '+past.analysis+' of 20 deeper analysis sections written.</p><p>Sleep on it before Present Authoring if you can. Notice which memories still carry resentment, shame or fear, and which ones now carry instruction instead.</p><div class="actions"><button class="btn primary" type="button" onclick="exportMarkdown()">Export full report</button><button class="btn secondary" type="button" onclick="exportJson()">Export backup JSON</button></div><div class="report">'+pastReportHtml()+'</div>';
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
    let rows=module.order.map((id,rank)=>'<div class="goal-row"><span class="rank">'+(rank+1)+'</span><div class="grow"><strong>'+esc(traitLabel(id))+'</strong><small>'+esc(traitDomainLabel(id))+'</small></div><button class="icon-btn" type="button" data-present-move="-1" data-rank="'+rank+'" aria-label="Move up">↑</button><button class="icon-btn" type="button" data-present-move="1" data-rank="'+rank+'" aria-label="Move down">↓</button></div>').join('');
    card.innerHTML=h+'<div class="prompt">Rank them from most to least important. You will write about them in this order.</div>'+(rows||'<p class="empty">No final traits selected yet. Go back one step.</p>');
    card.querySelectorAll('[data-present-move]').forEach(btn=>btn.onclick=()=>{
      const rank=+btn.dataset.rank, to=rank+(+btn.dataset.presentMove);
      if(to<0||to>=module.order.length) return;
      [module.order[rank],module.order[to]]=[module.order[to],module.order[rank]];
      save(); render();
    });
  } else if(step.type==='presentWrite'){
    const item=presentWriting(step.module,step.trait);
    card.innerHTML=h+'<p class="lead">'+esc(traitLabel(step.trait))+'</p><p class="muted">'+esc(traitDomainLabel(step.trait))+'</p><div class="prompt">'+esc(step.prompt)+'</div>'+timerHtml(3)+'<label for="presentWriting">Your writing</label><textarea id="presentWriting" class="tall" placeholder="Aim for about 1,000 characters. Be specific and honest.">'+esc(item[step.field])+'</textarea><div class="meta"><span id="presentWritingCount"></span><span>Autosaves as you type.</span></div>';
    const ta=document.getElementById('presentWriting'), count=document.getElementById('presentWritingCount');
    const draw=()=>{ count.textContent=ta.value.length+' characters · '+words(ta.value)+' words'; };
    draw(); bindTimer(3);
    ta.oninput=()=>{ item[step.field]=ta.value; save(); draw(); renderIndex(); updateMeters(); };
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
    a.oninput=()=>{g.title=a.value;save();renderIndex();}; b.oninput=()=>{g.description=b.value;save();}; a.focus();
  } else if(step.type==='prioritise'){
    let rows=state.order.map((gi,rank)=>{
      const g=state.goals[gi];
      return '<div class="goal-row"><span class="rank">'+(rank+1)+'</span><div class="grow"><strong>'+esc(g.title||('Goal '+(gi+1)+' untitled'))+'</strong><small>'+esc(g.description||'')+'</small></div><button class="icon-btn" type="button" data-move="-1" data-rank="'+rank+'" aria-label="Move up">↑</button><button class="icon-btn" type="button" data-move="1" data-rank="'+rank+'" aria-label="Move down">↓</button></div>';
    }).join('');
    card.innerHTML=h+'<div class="prompt">'+esc(step.prompt)+'</div>'+videoCardHtml('prioritise')+rows;
    card.querySelectorAll('[data-move]').forEach(btn=>btn.onclick=()=>{
      const rank=+btn.dataset.rank, to=rank+(+btn.dataset.move);
      if(to<0||to>=state.order.length) return;
      [state.order[rank],state.order[to]]=[state.order[to],state.order[rank]]; save(); render();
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
    const entries=state.review.entries.slice().reverse().map(entry=>'<article class="review-entry"><h3>'+esc(entry.date||'Undated review')+'</h3>'+(entry.wins?'<p><strong>What moved</strong></p>'+answerHtml(entry.wins):'')+(entry.lessons?'<p><strong>What I learned</strong></p>'+answerHtml(entry.lessons):'')+(entry.next?'<p><strong>Next week</strong></p>'+answerHtml(entry.next):'')+'</article>').join('');
    card.innerHTML=h+'<p class="lead">Ten to twenty minutes, once a week. Judge the plan by what happened, not by mood.</p>'+
      '<label for="reviewDate">Review date</label><input id="reviewDate" type="date" value="'+today+'">'+
      '<label for="reviewWins">What moved toward the North Star?</label><textarea id="reviewWins" placeholder="Concrete progress, however small."></textarea>'+
      '<label for="reviewLessons">What did reality teach you?</label><textarea id="reviewLessons" placeholder="Obstacles, mistakes, surprises, evidence."></textarea>'+
      '<label for="reviewNext">What is the next week for?</label><textarea id="reviewNext" placeholder="One to three actions tied to your highest goals."></textarea>'+
      '<div class="actions"><button class="btn primary" type="button" id="saveReviewBtn">Save weekly review</button></div>'+
      '<h2>Previous reviews</h2>'+(entries||'<p class="empty">No weekly reviews yet.</p>');
    document.getElementById('saveReviewBtn').onclick=()=>{
      const entry={date:document.getElementById('reviewDate').value,wins:document.getElementById('reviewWins').value.trim(),lessons:document.getElementById('reviewLessons').value.trim(),next:document.getElementById('reviewNext').value.trim()};
      if(!entry.wins&&!entry.lessons&&!entry.next){ alert('Write at least one part of the review first.'); return; }
      state.review.entries.push(entry); save(); render();
    };
  } else if(step.type==='report'){
    card.innerHTML=h+'<p class="lead">Your complete Self Authoring report. Print it, or export it as Markdown.</p><div class="actions"><button class="btn primary" type="button" onclick="exportMarkdown()">Export Markdown</button><button class="btn secondary" type="button" onclick="exportJson()">Export backup JSON</button><button class="btn secondary" type="button" onclick="window.print()">Print</button></div>'+reportHtml(false);
  }
  bindVideoCards(); renderIndex(); save(); updateMeters();
  window.scrollTo({top:0,behavior:'smooth'});
}
function renderIndex(){
  const list=steps(); const panel=document.getElementById('indexPanel');
  let h='', lastStage='';
  list.forEach((step,i)=>{
    if(step.stage!==lastStage){ h+='<h2>'+esc(step.stage)+'</h2>'; lastStage=step.stage; }
    h+='<button type="button" data-step="'+i+'" class="'+(i===stepIndex?'current ':'')+(isDone(step)?'done':'')+'">'+esc(step.title)+'</button>';
  });
  panel.innerHTML=h;
  panel.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{ stepIndex=+b.dataset.step; panel.classList.remove('open'); render(); });
}
function download(name,text,type){
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([text],{type})); a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function markdown(){
  let out='# '+(state.planTitle||'Self Authoring Report')+'\n\n'+(state.planDescription||'')+'\n';
  out+='\n## Past Authoring: Your Life Story\n';
  state.past.epochs.forEach((epoch,epochIndex)=>{
    out+='\n### Epoch '+(epochIndex+1)+': '+(epoch.title||'Untitled epoch')+'\n';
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
window.exportMarkdown=()=>download('self-authoring-report.md',markdown(),'text/markdown');
window.exportJson=()=>download('self-authoring-backup.json',JSON.stringify(state,null,2),'application/json');
document.getElementById('nextBtn').onclick=()=>{
  const list=steps(), step=list[stepIndex];
  if(step.type==='pastExperiences'){
    const done=state.past.epochs[step.epoch].experiences.filter(item=>item.title.trim()&&words(item.description)>=10).length;
    if(done<4 && !confirm('Only '+done+' of the recommended four experiences are written for this epoch. Move on anyway?')) return;
  }
  if(step.type==='pastCritical' && criticalExperiences().length<Math.min(10,pastExperiences().length)){
    if(!confirm('You have selected '+criticalExperiences().length+' turning points. Move on anyway?')) return;
  }
  if(step.type==='presentSelect'){
    const count=state.present[step.module].selected[step.domain].length;
    if(count<2 && !confirm('Only '+count+' selected. The exercise asks for at least 2 in each domain. Move on anyway?')) return;
  }
  if(step.type==='presentFinal'){
    const count=state.present[step.module].final.length;
    if((count<6||count>9) && !confirm('You selected '+count+'. The recommended final list is 6 to 9, because you will write about each one. Move on anyway?')) return;
  }
  if(step.type==='write' && words(state.answers[step.field])<20){
    if(!confirm('This section is very short. The exercise works better with more writing. Move on anyway?')) return;
  }
  if(stepIndex<list.length-1){ stepIndex++; render(); }
};
document.getElementById('prevBtn').onclick=()=>{ if(stepIndex>0){ stepIndex--; render(); } };
document.getElementById('indexBtn').onclick=()=>document.getElementById('indexPanel').classList.toggle('open');
document.getElementById('exportBtn').onclick=()=>window.exportMarkdown();
document.getElementById('printBtn').onclick=()=>{ stepIndex=steps().length-1; render(); setTimeout(()=>window.print(),300); };
document.getElementById('importFile').onchange=e=>{
  const file=e.target.files[0]; if(!file) return;
  file.text().then(text=>{ const s=JSON.parse(text); if(!s.answers||!Array.isArray(s.goals)) throw new Error('bad file'); state=normalizeState(s); resolveStepIndex(); save(); render(); alert('Backup imported.'); })
  .catch(()=>alert('That backup file could not be imported.'));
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
document.addEventListener('keydown',event=>{ if(event.key==='Escape') hideCompletionMoment(); });

/* Theme picker: saved on this device, applies to the whole app */
(function initTheme(){
  const select=document.getElementById('themeSelect');
  const saved=localStorage.getItem('self-authoring-theme')||'north-star';
  document.documentElement.dataset.theme=saved;
  if(select){
    select.value=saved;
    select.onchange=()=>{ document.documentElement.dataset.theme=select.value; localStorage.setItem('self-authoring-theme',select.value); };
  }
})();
render();
