(async()=>{'use strict';const R=window.pupilSimpleResult={done:false,cases:[]},C=MathQuizLearnerCatalog,only=new URLSearchParams(location.search).getAll('case'),A=(v,m)=>{if(!v)throw Error(m)},testKey=k=>k.startsWith('mathquiz')&&k.includes('test'),snap=()=>Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)])),before=snap(),f=document.createElement('iframe');f.title='Isolated pupil journey';document.querySelector('#frames').append(f);
const visible=e=>!!e?.getClientRects().length&&![...function*(n){while(n){if(n.tagName==='DETAILS')yield n;n=n.parentElement;}}(e)].some(d=>!d.open&&!d.querySelector(':scope>summary')?.contains(e));
function undirty(){try{for(const e of f.contentDocument.querySelectorAll('input,textarea,select')){e.defaultValue=e.value;if(e.type==='checkbox')e.defaultChecked=e.checked;if(e.options)for(const o of e.options)o.defaultSelected=o.selected;}}catch(e){}}
async function load(file,q={},hash=''){undirty();const u=new URL('../'+file,location.href);u.search=new URLSearchParams({lang:'en',learner:'1',learnTest:'1',...q});u.hash=hash;await new Promise((resolve,reject)=>{const timer=setTimeout(()=>{clearInterval(poll);reject(Error('Rendered page timeout '+u.pathname));},25000),poll=setInterval(()=>{try{const w=f.contentWindow,d=w.document;if(w.location.href===u.href&&(file==='skill-map.html'?d.querySelector('.map-tree'):d.body?.classList.contains(file==='index.html'?'mq-home':'mq-topic')&&d.querySelector(file==='index.html'?'#home-start':'[data-topic-ready]'))){clearTimeout(timer);clearInterval(poll);resolve();}}catch(e){}},100);f.src=u.href;});await new Promise(r=>setTimeout(r,50));return[f.contentWindow,f.contentDocument];}
async function test(name,fn){if(only.length&&!only.includes(name))return;try{await fn();R.cases.push({name,pass:true});}catch(e){R.cases.push({name,pass:false,error:e.message});}document.querySelector('#summary').textContent=R.cases.length+' cases; '+R.cases.filter(c=>!c.pass).length+' failed';}
function base(g){return g===1?'learn.html':`p${g}-learn.html`;}
try{
for(const g of [1,2,3,4,5,6])for(const lang of ['en','zh'])await test(`Home P${g} ${lang}`,async()=>{localStorage.removeItem('mathquiz-pupil-navigation-test-v1');const[w,d]=await load('index.html',{year:g,lang});const start=d.querySelector('#home-start'),u=new URL(start.href);A(visible(d.querySelector('header #home-skill-map')),'skill map visible at the top');A(visible(start)&&u.searchParams.get('lesson')===C[g][0].lessons[0].id,'one direct start');A(u.searchParams.get('learner')==='1'&&u.searchParams.get('lang')===lang,'start context');A(!d.querySelector('.mq-home-topic-choice').open,'topic alternatives closed');A(d.querySelectorAll('.mq-year-grid button').length===6&&!visible(d.querySelector('[data-year]')),'year setup folded');A(!visible(d.querySelector('#home-language'))&&!visible(d.querySelector('#home-review'))&&!visible(d.querySelector('#home-practice')),'adult routes folded');A(visible(d.querySelector('#home-badges')),'badges easy to find');A(w.getComputedStyle(d.querySelector('#home-start-lesson')).color==='rgb(255, 255, 255)','readable start subtitle');A(d.documentElement.scrollWidth<=w.innerWidth+1,'home width');const t=C[g][0],l=t.lessons[0];await load(base(g),{lang,path:t.id,lesson:l.id,stage:'learn'});const[,home]=await load('index.html',{year:g,lang});A(home.querySelector('#home-start-verb').textContent===(lang==='en'?'Continue':'繼續'),'one-click return');A(new URL(home.querySelector('#home-start').href).searchParams.get('lesson')===l.id,'correct return lesson');});
for(const g of [1,2,3,4,5,6])for(const t of C[g])for(const lang of t===C[g][0]?['en','zh']:['en'])await test(`Map P${g} ${t.id} ${lang}`,async()=>{const[w,d]=await load(base(g),{path:t.id,lang});A(d.querySelectorAll('.mq-route a').length===1,'year topics link');A(d.querySelector('.mq-route [aria-current="page"]').textContent===t.title[lang==='zh'?1:0],'topic identified in the path');
 const extras=d.querySelector('main .mq-extra-activities');
 A(extras&&!extras.open,'one optional activities group');
 A(visible(d.querySelector('.mq-path-workspace .mq-map-top')),'skill map visible above the topic');
 if(g>1)A(extras.querySelectorAll('.mq-extra-links a').length===4,'four optional activities grouped');A(d.querySelectorAll('.mq-site-return').length===0,'no duplicate return');const choose=d.querySelector('.mq-other-lessons');A(choose&&!choose.open,'lesson alternatives closed');A(d.querySelectorAll('.mq-lesson-link').length===t.lessons.length,'all lessons retained');A(visible(d.querySelector('.mq-topic-continue')),'native start/continue remains');choose.open=true;A([...d.querySelectorAll('.mq-lesson-link')].every(visible),'lesson links discoverable');A(d.documentElement.scrollWidth<=w.innerWidth+1,'map width');choose.open=false;w.dispatchEvent(new w.Event('beforeprint'));A(choose.open,'print includes lessons');w.dispatchEvent(new w.Event('afterprint'));A(!choose.open,'print restores folded lessons');});
for(const g of [1,2,3,4,5,6])for(const lang of ['en','zh'])for(const stage of ['learn','together',g===1?'practice':'easy'])await test(`Lesson P${g} ${lang} ${stage}`,async()=>{const t=C[g][0],[w,d]=await load(base(g),{path:t.id,lesson:t.lessons[0].id,stage,lang,level:'easy'});const path=[...d.querySelectorAll('.mq-route a')],topicLink=new URL(path[1]?.href);
 A(path.length===2,'year and topic links');A(path[1].textContent===t.title[lang==='zh'?1:0],'topic identified in the path');
 A(topicLink.hash==='#topic-lessons'&&topicLink.searchParams.get('path')===t.id&&topicLink.searchParams.get('learner')==='1'&&topicLink.searchParams.get('lang')===lang,'topic route leads straight to the same lesson list');
 const stages=[...d.querySelectorAll('.mq-stage-nav .mq-stage-status a')];
 A(stages.length===3&&stages.filter(a=>a.getAttribute('aria-current')==='step').length===1,'three links with one current step');
 A(stages.every(visible),'all three stage links are visible');
 const targets=stages.map(a=>new URL(a.href).searchParams);
 A(targets[0].get('stage')==='learn'&&targets[1].get('stage')==='together','stage links navigate to Learn and Try together');
 A(targets.every(q=>q.get('lesson')===t.lessons[0].id&&q.get('path')===t.id&&q.get('lang')===lang&&q.get('learner')==='1'),'stage links stay in the same lesson and context');
 A(targets[2].get('stage')===(g===1?'practice':'easy'),'practise links to the correct route for the grade');
 const levels=[...d.querySelectorAll('.mq-practice-levels a')];
 if(stage==='easy'||stage==='practice'){
  A(levels.length===3&&levels.every(visible),'all three difficulties are visible in the lesson bar');
  A(levels.filter(a=>a.hasAttribute('aria-current')).length===1&&levels[0].hasAttribute('aria-current'),'current difficulty highlighted');
  A(levels.map(a=>new URL(a.href).searchParams.get(g===1?'level':'stage')).join(',')==='easy,normal,difficult','difficulty links navigate within the lesson');
 }else A(levels.length===0,'difficulty choices only appear during practice');
 A(d.querySelectorAll('.mq-site-return').length===0,'no duplicate return');
 const more=d.querySelector('.mq-more');
 A(more&&!more.open&&!more.querySelector('.mqui-steps,.mqui-levels'),'stage and difficulty links are not duplicated in More');
 A(d.documentElement.scrollWidth<=w.innerWidth+1,'lesson width');
 for(const input of d.querySelectorAll('form[data-question] [required],form[data-answer] [required],#practice-form [required]'))if(visible(input.closest('.mq-focus-card'))||!input.closest('.mq-focus-card'))A(visible(input),'required field remains in question');
 more.open=true;more.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));A(!more.open,'More Escape');if(g===2&&stage==='learn'){const finish=d.querySelector('[data-finish="learn"]'),nav=d.querySelector('.mq-pager-bottom');if(nav){A(!visible(finish),'only Next step on initial teaching card');const next=nav.querySelector('button:last-child');while(!next.disabled)next.click();A(visible(finish),'native Try together available on final card');}}});
for(const lang of ['en','zh'])await test(`P2 parent tools ${lang}`,async()=>{
 const q={lang,path:'numbers',lesson:'p2-hundred',stage:'learn'};
 let [w,d]=await load('p2-learn.html',q);
 const field=()=>d.querySelector('#practical-note');
 const more=()=>d.querySelector('.mq-more');
 A(field()&&!visible(field()),'observation hidden by default');
 A(!visible(field().closest('details').querySelector('summary')),'observation heading hidden as well');
 A(!visible(d.querySelector('#reset-p2')),'reset belongs to parent tools');
 A(visible(d.querySelector('.mq-worked-example')),'worked example remains visible');
 more().open=true;
 more().querySelector('.mq-parent-open').click();
 d.querySelector('.mq-parent-notes').click();
 A(visible(field()),'parent can open the original note');
 const message=lang==='en'?'Counted the bundles out loud':'能說出整捆的數量';
 field().value=message;
 field().dispatchEvent(new w.Event('input',{bubbles:true}));
 A(w.MathQuizP2.store.profile.notes['p2-hundred']===message,'original handler saves the note');
 d.querySelector('.mq-parent-close').click();
 A(!visible(field()),'pupil view hides the note again');
 A(d.activeElement===more().querySelector('summary'),'focus returns to More');
 [w,d]=await load('p2-learn.html',q);
 A(!visible(field())&&field().value===message,'note persisted behind parent tools');
 [w,d]=await load('p2-learn.html',{...q,learner:'2'});
 A(field().value===message,'the note stays with the shared lesson');
});
for(const lang of ['en','zh'])await test(`P3 division independently ${lang}`,async()=>{
 localStorage.removeItem('mathquiz-p3-guided-test-v1-division-shared');
 const route={lang,learner:lang==='en'?'1':'2',path:'division',lesson:'p3-shareplaces'};
 const [w,d]=await load('p3-learn.html',{...route,stage:'learn'});
 const task=d.querySelector('[data-offscreen-activity]');
 A(task&&!visible(task),'practical activity is optional');
 A(visible(d.querySelector('.mq-worked-example')),'worked example is available');
 A(visible(d.querySelector('main > .mq-simple-next')),'the online next step is visible');
 d.querySelector('.mq-more').open=true;
 d.querySelector('.mq-parent-open').click();
 d.querySelector('.mq-parent-practical').click();
 A(visible(task),'adult can still reach the practical activity');
 d.querySelector('.mq-parent-close').click();
 A(!visible(task),'returning to the pupil view hides it');

 const [work,practice]=await load('p3-learn.html',{...route,stage:'together'});
 const q=work.MathQuizP3Learn.lesson.together[0];
 const form=practice.querySelector(`form[data-question="${q.id}"]`);
 const notes=form.querySelector('.pupil-extra');
 A(notes&&!visible(notes.querySelector('summary')),'optional notes are absent from pupil view');
 const more=practice.querySelector('.mq-more');
 more.open=true;
 more.querySelector('.mq-parent-open').click();
 A(visible(notes.querySelector('summary')),'adults can open the original notes');
 practice.querySelector('.mq-parent-close').click();
 A(!visible(notes.querySelector('summary')),'notes are hidden again in pupil view');
 const prompt=practice.querySelector(`#item-${q.id} .mq-question-text`);
 A(!/on paper|在紙上/.test(prompt.textContent),'division prompt only asks for the online answers');
 q.answer.split(',').forEach((part,index)=>{form.querySelectorAll('[name="part"]')[index].value=part;});
 form.requestSubmit();
 A(work.MathQuizP3Learn.store.state.attempts[q.id]?.first?.answer===q.answer,'answer is recorded with the help field blank');
 await new Promise(resolve=>setTimeout(resolve,50));
 A(visible(practice.querySelector('.mq-pager-bottom')),'next online question is reachable');
});
for(const lang of ['en','zh'])await test(`P5 required explanation ${lang}`,async()=>{
 const [w,d]=await load('p5-learn.html',{lang,path:'numbers',lesson:'p5-compareestimates',stage:'together'});
 const q=w.MathQuizP5Learn.lesson.together[0];
 A(q.requiredReason,'fixture requires a reason');
 const form=d.querySelector(`form[data-question="${q.id}"]`);
 const reason=form.querySelector(`#reason-${q.id}`),help=form.querySelector(`#help-${q.id}`);
 A(reason.required&&visible(reason),'required maths explanation stays visible');
 A(!reason.closest('details'),'required maths explanation stays in the answer form');
 A(!visible(help),'optional assistance note is hidden');
});
for(const lang of ['en','zh'])await test(`Path links open their lists ${lang}`,async()=>{
 const topic=C[3][0];
 const [,lesson]=await load('p3-learn.html',{lang,path:topic.id,lesson:topic.lessons[0].id,stage:'learn'});
 const linkToLessons=new URL(lesson.querySelector('.mq-route-lessons').href);
 const [,map]=await load('p3-learn.html',Object.fromEntries(linkToLessons.searchParams),linkToLessons.hash);
 A(map.querySelector('.mq-other-lessons').open&&visible(map.querySelector('.mq-lesson-link')),'topic link opens lessons');
 const linkToTopics=new URL(map.querySelector('.mq-route-topics').href);
 const [,home]=await load('index.html',Object.fromEntries(linkToTopics.searchParams),linkToTopics.hash);
 A(home.querySelector('.mq-home-topic-choice').open&&visible(home.querySelector('#home-topics .mq-home-topics a')),'year link opens topics');
 A(home.querySelector('#home-learner').value==='1','pupil retained');
});
for(const g of [1,2,3,4,5,6])await test(`Skill map P${g} topics and lesson links`,async()=>{
 const t=C[g][0],[w,d]=await load('skill-map.html',{year:g,lang:'zh',topic:t.id});
 A(d.querySelectorAll('.map-topic').length===C[g].length,'all topics in the current year');
 A(d.querySelectorAll('.map-lesson').length===t.lessons.length,'all lessons for the selected topic');
 const url=new URL(d.querySelector('.map-lesson').href);
 A(url.searchParams.get('learner')==='1'&&url.searchParams.get('lang')==='zh','lesson preserves pupil and language');
 A(d.documentElement.scrollWidth<=w.innerWidth+1,'map fits the viewport');
});
await test('Skill map reads practice without changing records',async()=>{
 const key='mathquiz-p4-guided-test-v1-multiply-1',topic=C[4].find(t=>t.id==='multiply'),lesson=topic.lessons[0];
 const attempts={};
 for(let i=1;i<=3;i++)attempts[lesson.id+'-easy-'+i]={first:{answer:'1'}};
 // The native P4 store permits larger records than the generic progress reader.
 localStorage.setItem(key,JSON.stringify({version:1,attempts,padding:'x'.repeat(70000)}));
 const before=snap();
 let [w,d]=await load('skill-map.html',{year:4,topic:topic.id});
 A(d.querySelector('.map-lesson-progress').textContent==='1 of 3 practice levels','large native record counts');
 [w,d]=await load('skill-map.html',{year:4,topic:topic.id,learner:'2'});
 A(d.querySelector('.map-lesson-progress').textContent==='1 of 3 practice levels','the map shows shared progress');
 A(JSON.stringify(snap())===JSON.stringify(before),'map has no storage writes');
});
await test('P3 level switches keep the same navigation layout',async()=>{
 const originalWidth=f.style.width;
 try{
  f.style.width='590px';
  let [w,d]=await load('p3-learn.html',{path:'numbers',lesson:'p3-tenthousand',lang:'zh',learner:4,stage:'normal',ui:'wording-r1'});
  const height=()=>d.querySelector('.mq-path-workspace').offsetHeight;
  const barHeight=height();
  for(const stage of ['difficult','easy','normal']){
   const target=d.querySelector('.mq-practice-levels a[href*="stage='+stage+'"]');
   const url=new URL(target.href);
   A(url.searchParams.get('ui')==='compact-nav-r2','level links use the current layout URL');
   await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error('Practice navigation timeout')),15000);
    f.addEventListener('load',()=>{clearTimeout(timer);resolve();},{once:true});
    target.click();
   });
   [w,d]=[f.contentWindow,f.contentDocument];
   await d.fonts.ready;
   A(w.location.href===url.href&&height()===barHeight,'clicking a level preserves bar height');
   const levels=[...d.querySelectorAll('.mq-practice-levels a')];
   A(levels.length===3&&levels.every(visible),'all levels stay visible');
   A(new URL(d.querySelector('.mq-practice-levels [aria-current="page"]').href).searchParams.get('stage')===stage,'selected difficulty stays highlighted');
   A(new Set(levels.map(link=>w.getComputedStyle(link).fontWeight)).size===1,'highlighting does not change text width');
  }
 }finally{f.style.width=originalWidth;}
});
await test('P3 difficult practice leads to lessons without a topic check',async()=>{
 const path='triangles',topic=C[3].find(t=>t.id===path);
 let [w,d]=await load('p3-learn.html',{path,lesson:topic.lessons[0].id,stage:'difficult'});
 let next=new URL(d.querySelector('.mq-simple-next').href);
 A(next.searchParams.get('lesson')===topic.lessons[1].id&&next.searchParams.get('stage')==='learn','next lesson');
 A(d.querySelector('.mq-more .mq-extra-activities a[href*="stage=check"]'),'topic check is still reachable');
 [w,d]=await load('p3-learn.html',{path,lesson:topic.lessons.at(-1).id,stage:'difficult'});
 next=new URL(d.querySelector('.mq-simple-next').href);
 A(next.hash==='#topic-lessons'&&!next.searchParams.has('stage'),'last lesson returns to the lesson list');
});
}finally{undirty();f.src='about:blank';for(const k of Object.keys(localStorage).filter(testKey))if(!(k in before))localStorage.removeItem(k);for(const[k,v]of Object.entries(before))if(testKey(k))localStorage.setItem(k,v);const after=snap();R.normalUnchanged=Object.keys({...before,...after}).filter(k=>!testKey(k)).every(k=>before[k]===after[k]);R.restored=Object.keys({...before,...after}).filter(testKey).every(k=>before[k]===after[k]);R.done=true;document.querySelector('#summary').textContent=R.cases.length+' cases; '+R.cases.filter(c=>!c.pass).length+' failed';}
})();
