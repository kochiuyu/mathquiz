/* P1–P6 presentation only. Native forms, models and stores retain their handlers. */
(()=>{'use strict';
const views=new Map();let active=null,adultView=null;
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
function parentTools(main,more,ui,T,resources){
 const key=[location.pathname,location.search,ui.slot].join('|');
 const title=T('Parents & teachers','家長與教師');
 const mark=node=>node?.classList.add('mq-adult-only');
 main.querySelectorAll('.learner-switch,.review-observe,#review-print').forEach(mark);
 const practicalBlocks=main.querySelectorAll('[data-offscreen-activity],.learn-hands,#review-practical,.p2-measure-notebook,.time-notebook,.pe-measures,.ar-measures,.dr-notebook,.cf-measurements,.vo-experiment,.tr-work');
 practicalBlocks.forEach(mark);
 main.querySelectorAll('[data-open-practical],a[href="#review-practical"],.review-finish h2,.review-finish h2 + p').forEach(mark);
 for(const reset of main.querySelectorAll('#reset,#reset-p2,#review-reset,#inq-reset')){
  mark(reset.closest('details')||reset);
 }
 for(const note of main.querySelectorAll('#review-practical textarea[data-note]')){
  mark(main.querySelector(`label[for="${note.id}"]`));
  mark(note);
 }

 const open=make('button','mq-parent-open',title);
 open.type='button';
 open.setAttribute('aria-controls','mq-parent-tools');
 const toolbar=make('section','mq-parent-tools');
 toolbar.id='mq-parent-tools';
 const label=make('h2','',title);
 label.id='mq-parent-title';
 label.tabIndex=-1;
 toolbar.setAttribute('aria-labelledby',label.id);
 const actions=make('div','mq-parent-actions');
 const close=make('button','mq-parent-close',T('Back to pupil view','返回學生畫面'));
 close.type='button';
 actions.append(close);
 function jump(target){
  for(let box=target.closest('details');box;box=box.parentElement.closest('details'))box.open=true;
  const heading=target.querySelector(':scope > summary,:scope > h2,:scope > h3')||target;
  if(!heading.matches('summary,textarea'))heading.tabIndex=-1;
  heading.focus();
 }
 function shortcut(target,cls,text){
  const button=make('button',cls,text);
  button.type='button';
  button.onclick=()=>jump(target);
  actions.append(button);
 }
 const observation=main.querySelector('#practical-note,#observation,.review-observe');
 if(observation)shortcut(observation.closest('details')||observation,'mq-parent-notes',T('Observation notes','觀察筆記'));
 const practical=practicalBlocks[0],practicalLabel=T('Optional practical activities','選做實作活動');
 const practicalLink=main.querySelector('.mq-practical-link');
 if(practical){
  shortcut(practical,'mq-parent-practical',practicalLabel);
 }else if(practicalLink){
  const target=new URL(practicalLink.href);
  target.hash='practical-activities';
  practicalLink.href=target.href;
  practicalLink.textContent=practicalLabel;
  actions.append(practicalLink);
 }
 const link=resources||make('a');
 const p=new URLSearchParams({view:'teacher',lang:ui.lang,learner:ui.slot,year:ui.grade});
 link.href='index.html?'+p;
 link.textContent=T('Teaching resources','教學資源');
 actions.append(link);
 toolbar.append(label,actions);
 main.querySelector(':scope > .mqui-workspace').after(toolbar);
 more.append(open);

 function show(adults){
  main.toggleAttribute('data-adult-view',adults);
  toolbar.hidden=!adults;
  open.setAttribute('aria-expanded',String(adults));
 }
 const fromPractical=Boolean(practical)&&location.hash==='#practical-activities';
 show(adultView===key||fromPractical);
 if(fromPractical&&adultView!==key){
  adultView=key;
  requestAnimationFrame(()=>jump(practical));
 }
 open.onclick=()=>{
  adultView=key;
  more.open=false;
  show(true);
  label.focus();
 };
 close.onclick=()=>{
  adultView=null;
  if(location.hash==='#practical-activities')history.replaceState(history.state,'',location.pathname+location.search);
  show(false);
  more.querySelector('summary').focus();
 };
}
function rises(from,to){
 const q=from.searchParams,p=to.searchParams;
 if(from.origin!==to.origin||from.pathname!==to.pathname||!p.get('lesson')||
    q.get('lesson')!==p.get('lesson')||(q.get('learner')||'0')!==(p.get('learner')||'0'))return false;
 const rank=params=>['easy','normal','difficult'].indexOf(params.get('stage')==='practice'?
  params.get('level'):params.get('stage'));
 return rank(q)>=0&&rank(p)>rank(q);
}
// P1 changes the URL in place and focuses the page title during its redraw.
window.addEventListener('click',e=>{
 if(!e.target.closest?.('a[href]')||e.ctrlKey||e.metaKey||e.shiftKey||e.button!==0)return;
 const from=new URL(location.href);
 if(from.searchParams.get('stage')!=='practice')return;
 setTimeout(()=>{
  if(!location.hash&&active&&!active.state.all&&rises(from,new URL(location.href)))active.focusQuestion();
 },0);
},true);
function mount(){
 const ui=window.MathQuizLearnerUI,main=document.querySelector('main'),workspace=main?.querySelector(':scope > .mqui-workspace');
 if(!ui||ui.grade>6||ui.bank||!workspace||workspace.dataset.focusReady)return;
 workspace.dataset.focusReady='1';document.body.classList.add('mq-focus','mq-simple');
 const T=(a,b)=>ui.lang==='zh'?b:a,p=new URLSearchParams(location.search),header=document.querySelector('.mqui-header');
 const more=make('details','mq-more'),summary=make('summary','',T('More','更多'));more.append(summary);
 const brand=header.querySelector('.mqui-brand'),select=header.querySelector('select'),label=header.querySelector('label'),row=make('div','mq-header-row');
 const grade=make('button','mq-year',T('P'+ui.grade,'小'+['','一','二','三','四','五','六'][ui.grade]));grade.type='button';grade.setAttribute('aria-label',T('Change school year: P'+ui.grade,'更改年級：小'+['','一','二','三','四','五','六'][ui.grade]));grade.setAttribute('aria-expanded','false');grade.onclick=()=>{more.open=!more.open;if(more.open)more.querySelector('.mqui-grades [aria-current]')?.focus();};more.addEventListener('toggle',()=>grade.setAttribute('aria-expanded',String(more.open)));row.append(brand,grade);
 const person=make('div','mq-person');if(label&&select)person.append(label,select);row.append(person,more);
 for(const n of [header.querySelector('.mqui-language'),header.querySelector('.mqui-grades'),workspace.querySelector('.mqui-modes'),header.querySelector('.mqui-badges')])if(n)more.append(n);
 const teacher=main.querySelector('.learn-top a[href*="view=teacher"]');
 header.replaceChildren(row);
 parentTools(main,more,ui,T,teacher);
 more.addEventListener('keydown',e=>{if(e.key==='Escape'){more.open=false;summary.focus();}});
 const context=workspace.querySelector('.mqui-context'),topics=workspace.querySelector('.mqui-topics'),flow=main.querySelector('.mqui-flow');
 if(context){const back=context.querySelector('a');if(flow&&back){back.textContent=T('All lessons','全部課節');back.className='mq-back';workspace.prepend(back);}context.remove();}
 if(topics){topics.querySelector('summary').textContent=T('Topics','主題');topics.addEventListener('keydown',e=>{if(e.key==='Escape'){topics.open=false;topics.querySelector('summary').focus();}});}
 const levels=flow?.querySelector('.mqui-levels');if(levels){const box=make('details','mq-difficulty');box.append(make('summary','',levels.querySelector('[aria-current]').textContent+' · '+T('Change difficulty','更改難度')));levels.before(box);box.append(levels);}
 main.querySelectorAll('.learn-top').forEach(n=>n.classList.add('mq-duplicate'));
 if(flow)main.querySelectorAll(':scope > .learn-eyebrow').forEach(n=>n.classList.add('mq-duplicate'));
 // Keep session links available without placing every set before the first question.
 const choices=ui.review?main.querySelector(':scope > nav.choices'):null;
 if(choices){const box=make('details','mq-sessions'),current=choices.querySelector('[aria-current]');box.append(make('summary','',T('Set: ','題組：')+(current?.textContent||T('Choose a set','選一組'))));const heading=choices.previousElementSibling;if(heading?.tagName==='H2')heading.classList.add('mq-duplicate');choices.before(box);box.append(choices);const intros=main.querySelectorAll(':scope > .pupil-instruction');if(intros.length>1)intros[0].classList.add('mq-duplicate');}
 // Only independent question containers or explicit teaching steps are paged.
 // Workshops, inquiry, practical records and model controls are left intact.
 let cards=[],kind='question';
 const setForm=main.querySelector('#practice-form,#quiz-form,#review-form');
 if(setForm)cards=[...setForm.querySelectorAll(':scope > .learn-question')];
 else if(ui.review)cards=[...main.querySelectorAll(':scope > section[id^="item-"]')];
 else if(ui.grade===2){cards=[...main.querySelectorAll(':scope > .learn-question[data-question]')];if(!cards.length&&p.get('stage')==='learn'){cards=[...main.querySelectorAll(':scope > .learn-teaching')];kind='step';}}
 else if(ui.grade>=3)cards=[...main.querySelectorAll(':scope > article[id^="item-"]')];
 if(cards.length<2){active=null;return;}
 const key=[location.pathname,ui.slot,p.get('path'),p.get('lesson'),p.get('stage'),p.get('level'),p.get('session'),kind].join('|');
 // The active card is remembered across returns, including a change of buddy or language.
 const example=kind==='question'&&!ui.review&&main.querySelector('.mq-worked-example');
 const positions=example&&window.MathQuizPupilNav;
 const questionID=card=>card.dataset.questionId||card.dataset.question||card.id;
 const remembered=positions?.position?.(ui);
 const savedIndex=remembered?cards.findIndex(c=>questionID(c)===remembered):-1;
 const firstUnfinished=()=>cards.findIndex(c=>{
  const fields=c.querySelectorAll('input:not([type=hidden]), select, textarea');
  return [...fields].some(f=>!f.value && !f.matches('textarea:not([required]),[name=help]'));
 });
 const initial=savedIndex>=0?savedIndex:remembered?Math.max(0,firstUnfinished()):0;
 // Follow a promotion within the same lesson just like Next question.
 // Leave direct links, reloads, history traversal and deliberate anchors alone.
 const promoted=kind==='question'&&!ui.review&&!views.has(key)&&!location.hash&&document.referrer&&
  performance.getEntriesByType('navigation')[0]?.type==='navigate'&&
  rises(new URL(document.referrer),new URL(location.href));
 const returning=promoted||!views.has(key)&&initial>0&&!location.hash;
 if(example&&returning)example.open=false;
 const state=views.get(key)||{index:initial,all:false};
 state.index=Math.min(state.index,cards.length-1);views.set(key,state);
 const remember=()=>positions?.position?.(ui,questionID(cards[state.index]));
 const focusQuestion=()=>{
  if(example)example.open=false;
  const card=cards[state.index],heading=card.querySelector('h2,h3')||card;
  heading.tabIndex=-1;heading.focus({preventScroll:true});card.scrollIntoView({block:'start'});
 };
 if(example){
  const skip=make('button','mq-try-now',T('Try it ↓','試一試 ↓'));
  skip.type='button';skip.onclick=focusQuestion;
  const note=example.querySelector('.mq-example-note');
  const invite=make('div','mq-invite');
  note.before(invite);invite.append(note,skip);
  for(const [i,card] of cards.entries()){
   const back=make('button','mq-return-example',T('See example ↑','看示範 ↑'));
   back.type='button';
   back.onclick=()=>{
    state.index=i;remember();
    example.open=true;
    example.querySelector('summary').focus({preventScroll:true});
    example.scrollIntoView({block:'start'});
   };
   const title=card.querySelector('h2,h3');
   if(title)title.after(back);else card.prepend(back);
   // A recorded attempt may have only a retry link or a result, without an answer form.
   if(ui.grade>=3&&!card.querySelector('form')){
    const help=card.querySelector('.mq-answer-help');
    if(help)help.hidden=true;
   }
   card.addEventListener('focusin',()=>{
    if(state.all&&state.index!==i){state.index=i;remember();}
   });
  }
 }

 const focused=cards.findIndex(c=>c.contains(document.activeElement));if(focused>=0)state.index=focused;
 const hash=location.hash.slice(1);if(hash){const h=document.getElementById(hash),i=cards.findIndex(c=>c===h||c.contains(h));if(i>=0)state.index=i;}
 cards.forEach((c,i)=>{c.classList.add('mq-focus-card');c.dataset.focusIndex=i;});
 const top=make('nav','mq-pager'),bottom=make('nav','mq-pager mq-pager-bottom');top.setAttribute('aria-label',T('Choose a question or show the whole set','選題或顯示整組'));bottom.setAttribute('aria-label',T('Move through the set','題組導覽'));
 const choose=make('select','mq-question-select'),chooseLabel=make('label','mq-question-label',kind==='step'?T('Step','步驟'):T('Question','題目'));choose.id='mq-question-select';chooseLabel.htmlFor=choose.id;
 cards.forEach((_,i)=>{const opt=make('option','',kind==='step'?T('Step '+(i+1)+' of '+cards.length,'步驟'+(i+1)+'／'+cards.length):T('Question '+(i+1)+' of '+cards.length,'第'+(i+1)+'題／共'+cards.length+'題'));opt.value=i;choose.append(opt);});
 const all=make('button','mq-show-all'),prev=make('button','',T('Previous','上一題')),next=make('button','',kind==='step'?T('Next step','下一步'):T('Next question','下一題'));
 if(kind==='step')prev.textContent=T('Previous step','上一步');for(const b of [all,prev,next])b.type='button';
 const status=make('span','mq-page-status');status.setAttribute('aria-live','polite');top.append(chooseLabel,choose,all);bottom.append(prev,status,next);
 cards[0].before(top);cards.at(-1).after(bottom);
 // Question jumping and whole-set view are optional. The ordinary path uses Previous/Next.
 if(more){const jump=make('details','mq-question-options');jump.append(make('summary','',T('Choose a question','選擇題目')),top);more.append(jump);}
 const batchButtons=setForm?[...setForm.querySelectorAll(':scope > button[type="submit"],:scope > button:not([type])')]:[...main.querySelectorAll(':scope > #submit-check')];
 if(kind==='step')batchButtons.push(...main.querySelectorAll('[data-finish="learn"]'));
 // P1 checks a whole set at the end. P2 topic checks also have a single submit button.
 const submit=batchButtons[0];
 if(setForm?.id==='practice-form'&&submit)submit.textContent=T('Check all answers','核對全部答案');

 const instant=typeof setForm?.checkOne98==='function'
 const checked=new Map()
 const field=i=>setForm.elements['a'+i]
 const ready=i=>checked.has(i)&&checked.get(i)===field(i).value
 const lastIndex=cards.length-1
 function action98(){
  if(!instant||state.all)return
  next.disabled=false
  next.textContent=!ready(state.index)?T('Check','核對'):state.index===lastIndex&&cards.every((_,j)=>ready(j))?T('Finish','完成'):T('Next question','下一題')
  submit.hidden=true
 }
 function check98(){
  const i=state.index
  if(ready(i)){
   if(i!==lastIndex)return go(i+1)
   const pending=cards.findIndex((_,j)=>!ready(j))
   if(pending>=0)return go(pending)
   setForm.requestSubmit(submit)
   return
  }
  if(setForm.checkOne98(i))checked.set(i,field(i).value)
  action98();instructions()
  requestAnimationFrame(()=>{
   if(!bottom.isConnected||state.all||state.index!==i)return
   const end=bottom.getBoundingClientRect().bottom
   const start=field(i).getBoundingClientRect().top
   const height=window.visualViewport?.height||innerHeight
   if(end>height-8&&start>8)window.scrollBy(0,Math.min(start-8,end-height+8))
  })
 }
 function instructions(){
  if(!submit||kind!=='question'||ui.review)return;
  cards.forEach((card,i)=>{
   const help=card.querySelector('.mq-answer-help');
   if(!help)return;
   const isP1=setForm?.id==='practice-form'||setForm?.id==='quiz-form';
   const basic=isP1?T('Type your answer.','填好答案。'):help.dataset.original||help.textContent;
   if(!isP1&&!help.dataset.original)help.dataset.original=basic;
   const last=i===cards.length-1;
   if(instant&&!state.all){
    help.textContent=ready(i)?T('Well done!','做得好！'):T('Type your answer and tap Check.','填好答案，再按「核對」。')
    return
   }
   const action=(last?submit:next).textContent.trim();
   const prompt=basic.replace(' Then press Check answer.','').replace('，再按「核對答案」。','。');
   help.textContent=prompt+(state.all&&!last?'':T(' Tap “'+action+'”.','再按「'+action+'」。'));
  });
 }
 const paint=(focus=false)=>{cards.forEach((c,i)=>{c.hidden=!state.all&&i!==state.index;});batchButtons.forEach(b=>b.hidden=!state.all&&state.index!==cards.length-1);choose.value=state.index;all.textContent=state.all?T('One at a time','每次一題'):T('Show all','顯示全部');all.setAttribute('aria-pressed',String(state.all));bottom.hidden=state.all;prev.disabled=state.index===0;next.disabled=state.index===cards.length-1;status.textContent=(state.index+1)+' / '+cards.length;views.set(key,state);action98();instructions();if(focus){remember();focusQuestion();}};
 const go=i=>{state.index=i;state.all=false;paint(true);};choose.addEventListener('input',e=>e.stopPropagation());choose.onchange=()=>go(+choose.value);prev.onclick=()=>go(Math.max(0,state.index-1));next.onclick=()=>go(Math.min(cards.length-1,state.index+1));all.onclick=()=>{state.all=!state.all;paint();};

 if(instant){
  next.onclick=check98
  setForm.addEventListener('input',e=>{
   const i=cards.findIndex(c=>c.contains(e.target))
   if(i<0)return
   checked.delete(i);field(i).removeAttribute('aria-invalid')
   cards[i].querySelector('.learn-feedback').replaceChildren()
   action98();instructions()
  })
  setForm.addEventListener('keydown',e=>{
   if(e.key==='Enter'&&!e.isComposing&&!state.all&&e.target===field(state.index)){
    e.preventDefault();if(!e.repeat)check98()
   }
  })
 }
 active={cards,state,paint,key,focusQuestion};paint();
 if(returning)requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(active?.key===key&&!location.hash&&!state.all)active.focusQuestion();
 }));
}
// Reveal a whole form before native batch validation, including Enter submission.
// Navigation never submits, marks a task complete, or changes a saved record.
// Keep the result and the next answer control together after a lesson redraw.
function showResult(result){
 if(!result)return;
 const card=result.closest('article,.learn-question,section[id^="item-"]');
 if(!result.matches('input,select,button,textarea,a[href]'))result.tabIndex=-1;
 result.focus({preventScroll:true});
 requestAnimationFrame(()=>{
  if(!card?.isConnected||!result.getClientRects().length)return;
  const anchor=card.querySelector('form[data-answer]')||result;
  const control=card.querySelector('form[data-question],form[data-item]');
  const top=card.getBoundingClientRect().top;
  const end=(control||result).getBoundingClientRect().bottom;
  const height=window.visualViewport?.height||innerHeight;
  // Short cards keep their question visible. For long diagrams start at the feedback.
  const y=end-top<height-56?top:anchor.getBoundingClientRect().top;
  if(top<0||end>height-12||top>height*.25)window.scrollBy({top:y-16,behavior:'instant'});
 });
}
function showError(form,message){
 let out=form.querySelector('.mq-answer-error');
 if(!out){out=make('p','mq-answer-error');out.setAttribute('role','alert');form.prepend(out);}
 out.textContent=message;
 showResult(out);
}
document.addEventListener('submit',e=>{
 if(e.target.matches('#practice-form,form[data-question],form[data-answer],form[data-estimate]')){
  const example=document.querySelector('.mq-worked-example');
  if(example)example.open=false;
 }
 if(!active)return;const i=active.cards.findIndex(c=>c.contains(e.target));if(i>=0)active.state.index=i;else if(active.cards.some(c=>e.target.contains(c))){active.state.all=true;active.paint();}},true);
document.addEventListener('click',e=>{if(active&&e.target.closest('#submit-check,[data-finish]:not([data-finish="learn"])')){active.state.all=true;active.paint();}},true);
document.addEventListener('focusin',e=>{if(!active)return;const i=active.cards.findIndex(c=>c.contains(e.target));if(i>=0&&active.cards[i].hidden){active.state.index=i;active.paint();}});
addEventListener('hashchange',()=>{if(!active)return;const el=document.getElementById(location.hash.slice(1)),i=active.cards.findIndex(c=>c===el||c.contains(el));if(i>=0){active.state.index=i;active.paint();}});
function start(){const main=document.querySelector('main');if(!main)return;new MutationObserver(mount).observe(main,{childList:true,subtree:true});mount();}
window.MathQuizLearnerFocus={mount,showResult,showError,get current(){return active?{index:active.state.index,all:active.state.all,count:active.cards.length}:null;}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
