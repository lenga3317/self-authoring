'use strict';
/* Self Authoring: local-only Future Authoring system.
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
let state = load();
let stepIndex = Math.min(state.step || 0, 999);
let timer = null, timerLeft = 0;

function blank(){ return {answers:{}, goals:Array.from({length:8},()=>({title:'',description:''})), order:[0,1,2,3,4,5,6,7], planTitle:'', planDescription:'', step:0, updated:null}; }
function load(){ try{ const s=JSON.parse(localStorage.getItem(KEY)); if(s && s.answers && Array.isArray(s.goals)) return Object.assign(blank(),s); }catch(e){} return blank(); }
function save(){ state.step=stepIndex; state.updated=new Date().toISOString(); localStorage.setItem(KEY,JSON.stringify(state)); const el=document.getElementById('saveState'); if(el) el.textContent='Saved on this device at '+new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}); }
function esc(s){ return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function words(s){ return (String(s||'').trim().match(/\S+/g)||[]).length; }

function steps(){
  const list=[];
  list.push({id:'welcome',stage:'Start',title:'Self Authoring',type:'intro'});
  stage1.forEach(([id,title,prompt,mins])=>list.push({id:'s1-'+id,stage:'Stage 1',title,prompt,mins,type:'write',field:id}));
  list.push({id:'ideal',stage:'Stage 1',title:'The Ideal Future',type:'write',field:'idealFuture',mins:15,tall:true,prompt:'Close your eyes and daydream. Who do you want to be? What do you want to do? Where do you want to end up? Why? How, and when? Write continuously for 15 minutes. Do not worry about spelling or grammar. Be ambitious: imagine a life you would regard as honourable, exciting, productive, creative and decent. Choose goals for your own private reasons.'});
  list.push({id:'avoid',stage:'Stage 1',title:'A Future to Avoid',type:'write',field:'futureToAvoid',mins:15,tall:true,prompt:'Imagine your life three to five years from now if you failed to define or pursue your goals, let bad habits get out of control, and ended up miserable, resentful and bitter. Where do you not want to be? Write continuously for 15 minutes and form a clear picture of the undesirable future.'});
  list.push({id:'stage1-summary',stage:'Stage 1',title:'Stage 1 Summary',type:'summary1'});
  list.push({id:'plan',stage:'Stage 2',title:'Title Your Ideal Future',type:'plan',prompt:'Specify a title and brief description for your ideal future as a whole. This helps you remember what you are aiming for.'});
  for(let i=0;i<8;i++) list.push({id:'goal-'+i,stage:'Stage 2',title:'Goal '+(i+1),type:'goal',goal:i,prompt:'Break your ideal future into 8 specific goals, minimum 6. Keep each summary brief and memorable, with only the most important information.'});
  list.push({id:'prioritise',stage:'Stage 2',title:'Prioritising Your Goals',type:'prioritise',prompt:'Put your most important goal first, then the next, and so on. Use the up and down buttons.'});
  state.order.forEach((goalIdx,rank)=>{
    strategize.forEach(([key,title,prompt])=>{
      list.push({id:'strat-'+goalIdx+'-'+key,stage:'Stage 2',title:'Goal '+(rank+1)+': '+title,type:'write',field:'goal'+goalIdx+'-'+key,mins:3,goal:goalIdx,prompt});
    });
  });
  list.push({id:'future-steps',stage:'Finish',title:'Future Steps',type:'future'});
  list.push({id:'report',stage:'Finish',title:'Your Report',type:'report'});
  return list;
}
function isDone(step){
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
function reportHtml(stageOnly){
  let h='<div class="report">';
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
  return h+'</div>';
}
function answerHtml(v){ return v && v.trim() ? '<div class="answer">'+esc(v)+'</div>' : '<p class="empty">Not written yet.</p>'; }

function updateMeters(){
  const stageFields=[...stage1.map(x=>x[0]),'idealFuture','futureToAvoid'];
  const stageDone=stageFields.filter(f=>words(state.answers[f])>=20).length;
  const goalsDone=state.goals.filter(g=>g.title.trim()&&g.description.trim()).length;
  let strategyDone=0;
  for(let gi=0;gi<8;gi++) strategize.forEach(([key])=>{ if(words(state.answers['goal'+gi+'-'+key])>=20) strategyDone++; });
  let totalWords=0;
  Object.values(state.answers).forEach(v=>totalWords+=words(v));
  state.goals.forEach(g=>totalWords+=words(g.title)+words(g.description));
  totalWords+=words(state.planTitle)+words(state.planDescription);
  const overall=(stageDone/stageFields.length)*0.4+(goalsDone/8)*0.2+(strategyDone/40)*0.4;
  const pct=Math.round(overall*100);
  const set=(id,text)=>{const el=document.getElementById(id); if(el) el.textContent=text;};
  const bar=(id,p)=>{const el=document.getElementById(id); if(el) el.style.width=Math.min(100,Math.round(p*100))+'%';};
  set('destinyPercent',pct+'%');
  set('destinyLabel',pct===0?'Start writing, take the first step':pct<40?'On the path, keep writing':pct<80?'Halfway to your North Star':pct<100?'Almost there, finish your strategy':'Destiny reached. Now live it, and review weekly.');
  set('wordMeterText',totalWords.toLocaleString()+' words'); bar('wordMeterBar',totalWords/5000);
  set('goalMeterText',goalsDone+' / 8'); bar('goalMeterBar',goalsDone/8);
  set('strategyMeterText',strategyDone+' / 40'); bar('strategyMeterBar',strategyDone/40);
  const path=document.getElementById('destinyPath'), traveller=document.getElementById('destinyTraveller');
  if(path&&traveller&&path.getTotalLength){
    const len=path.getTotalLength();
    path.style.strokeDasharray=len; path.style.strokeDashoffset=len*(1-overall);
    path.style.transition='stroke-dashoffset .8s ease';
    const point=path.getPointAtLength(len*overall);
    traveller.setAttribute('cx',point.x); traveller.setAttribute('cy',point.y);
  }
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
    '<p>This system guides you through the Future Authoring exercise in two stages. Stage 1: write generally about your ideal future, and a future to avoid. Stage 2: break that future into specific goals, prioritise them, and strategise.</p>'+
    '<p>It takes about two and a half hours in total. Do Stage 1 today, sleep, then Stage 2 on another day. Take 5 to 10 minute breaks when you need them.</p>'+
    '<p>Write privately and honestly. Brainstorm without criticising yourself. Grammar and spelling do not matter yet.</p>'+
    '<div class="actions"><button class="btn secondary" type="button" id="importBtn">Import a backup</button><button class="btn danger" type="button" id="resetBtn">Start again, delete saved writing</button></div>';
    card.innerHTML=h;
    document.getElementById('importBtn').onclick=()=>document.getElementById('importFile').click();
    document.getElementById('resetBtn').onclick=()=>{ if(confirm('Delete all saved Self Authoring writing on this device? Export a backup first if you want to keep it.')){ state=blank(); stepIndex=0; save(); render(); } };
  } else if(step.type==='write'){
    card.innerHTML=h+writeHtml(step); bindWrite(step);
  } else if(step.type==='summary1'){
    card.innerHTML=h+'<p class="lead">Stage 1 is complete when the Ideal Future and Future to Avoid are written. Read this summary, export a backup, then sleep before Stage 2 if you can.</p><div class="actions"><button class="btn secondary" type="button" onclick="exportMarkdown()">Export Stage 1 report</button></div>'+reportHtml(true);
  } else if(step.type==='plan'){
    card.innerHTML=h+'<div class="prompt">'+esc(step.prompt)+'</div><label for="planTitle">Goal title for your ideal future</label><input id="planTitle" type="text" placeholder="My Ideal Future" value="'+esc(state.planTitle)+'"><label for="planDesc">Brief description</label><textarea id="planDesc" placeholder="Summarise your ambitions in a few sentences.">'+esc(state.planDescription)+'</textarea>';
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
    card.innerHTML=h+'<div class="prompt">'+esc(step.prompt)+'</div>'+rows;
    card.querySelectorAll('[data-move]').forEach(btn=>btn.onclick=()=>{
      const rank=+btn.dataset.rank, to=rank+(+btn.dataset.move);
      if(to<0||to>=state.order.length) return;
      [state.order[rank],state.order[to]]=[state.order[to],state.order[rank]]; save(); render();
    });
  } else if(step.type==='future'){
    card.innerHTML=h+'<p class="lead">Now concentrate on implementing your strategies, not endlessly questioning your goals.</p><ul><li>Review your performance for 10 to 20 minutes every week or two, no more.</li><li>Stick to the plan long enough to learn from it, then make better goals.</li><li>Repeat this exercise every four, six or twelve months as your situation changes.</li></ul><p>Export your report and keep it somewhere private.</p><div class="actions"><button class="btn primary" type="button" onclick="exportMarkdown()">Export report</button><button class="btn secondary" type="button" onclick="exportJson()">Export backup</button></div>';
  } else if(step.type==='report'){
    card.innerHTML=h+'<p class="lead">Your complete Self Authoring report. Print it, or export it as Markdown.</p><div class="actions"><button class="btn primary" type="button" onclick="exportMarkdown()">Export Markdown</button><button class="btn secondary" type="button" onclick="exportJson()">Export backup JSON</button><button class="btn secondary" type="button" onclick="window.print()">Print</button></div>'+reportHtml(false);
  }
  renderIndex(); save(); updateMeters();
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
  stage1.forEach(([id,title])=>{ out+='\n## '+title+'\n\n'+(state.answers[id]||'_Not written yet._')+'\n'; });
  out+='\n## The Ideal Future\n\n'+(state.answers.idealFuture||'_Not written yet._')+'\n';
  out+='\n## A Future to Avoid\n\n'+(state.answers.futureToAvoid||'_Not written yet._')+'\n';
  state.order.forEach((gi,rank)=>{
    const g=state.goals[gi];
    out+='\n## Goal '+(rank+1)+': '+(g.title||'Untitled')+'\n\n'+(g.description||'')+'\n';
    strategize.forEach(([key,title])=>{ out+='\n### '+title+'\n\n'+(state.answers['goal'+gi+'-'+key]||'_Not written yet._')+'\n'; });
  });
  return out;
}
window.exportMarkdown=()=>download('self-authoring-report.md',markdown(),'text/markdown');
window.exportJson=()=>download('self-authoring-backup.json',JSON.stringify(state,null,2),'application/json');
document.getElementById('nextBtn').onclick=()=>{
  const list=steps(), step=list[stepIndex];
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
  file.text().then(text=>{ const s=JSON.parse(text); if(!s.answers||!Array.isArray(s.goals)) throw new Error('bad file'); state=Object.assign(blank(),s); stepIndex=state.step||0; save(); render(); alert('Backup imported.'); })
  .catch(()=>alert('That backup file could not be imported.'));
};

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
