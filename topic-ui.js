/* Topic interiors only. Move no answer controls; native lessons own all records. */
(()=>{'use strict';
const make=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;return e;};
function mount(){
 const ui=window.MathQuizLearnerUI,main=document.querySelector('main'),workspace=main?.querySelector('.mqui-workspace[data-focus-ready]');
 if(!ui||ui.bank||ui.review||!workspace||workspace.dataset.topicReady)return;
 const p=new URLSearchParams(location.search),C=window.MathQuizLearnerCatalog,topic=C?.[ui.grade]?.find(t=>t.id===ui.topic);
 if(!topic||/investigate|levels|review/.test(location.pathname))return;
 const route=main.querySelector('ol.route,ol.learn-path'),heading=main.querySelector('h1');if(!heading)return;
 workspace.dataset.topicReady='1';document.body.classList.add('mq-topic');
 document.body.dataset.topicView=route?'map':p.get('stage')||'learn';
 const T=(en,zh)=>ui.lang==='zh'?zh:en,L=v=>v[ui.lang==='zh'?1:0],index=topic.lessons.findIndex(l=>l.id===p.get('lesson'));
 const href=(file,extra={})=>file+'?'+new URLSearchParams({lang:ui.lang,learner:String(ui.slot),...(p.get('learnTest')==='1'?{learnTest:'1'}:{}),...(p.get('badgeTest')==='1'?{badgeTest:'1'}:{}),...extra});
 // A single hierarchy: year's topics -> topic's lessons -> current lesson.
 // Keep navigation as real links so browser Back and native draft guards work.
 const trail=make('nav','mq-route');trail.setAttribute('aria-label',T('Learning path','學習路徑'));
 const topicsLink=make('a','mq-route-topics',T('P'+ui.grade+' topics','小'+['','一','二','三','四','五','六'][ui.grade]+'主題'));topicsLink.href=href('index.html',{year:ui.grade});trail.append(topicsLink);
 if(!route){const divider=make('span','mq-route-divider','›');divider.setAttribute('aria-hidden','true');const lessonsLink=make('a','mq-route-lessons',T('All lessons','全部課節'));lessonsLink.href=href(ui.grade===1?'learn.html':`p${ui.grade}-learn.html`,{path:topic.id});lessonsLink.setAttribute('aria-label',T('All lessons: ','全部課節：')+L(topic.title));trail.append(divider,lessonsLink);}
 workspace.replaceChildren(trail);document.querySelector('.mqui-header .mq-year')?.remove();
 if(route){
  document.body.classList.add('mq-topic-map');heading.textContent=L(topic.title);
  const eyebrow=make('p','mq-topic-meta',T('P'+ui.grade+' · '+topic.lessons.length+' lessons','小'+['','一','二','三','四','五','六'][ui.grade]+' · '+topic.lessons.length+'課'));heading.before(eyebrow);
  route.classList.add('mq-lesson-grid');
  for(const card of route.children){
   const link=[...card.querySelectorAll('a')].find(a=>{const q=new URL(a.href).searchParams;return (!q.get('stage')||q.get('stage')==='learn')&&topic.lessons.some(l=>l.id===q.get('lesson'));});
   if(!link){card.classList.add('mq-topic-check');continue;}
   const i=topic.lessons.findIndex(l=>l.id===new URL(link.href).searchParams.get('lesson'));
   card.classList.add('mq-lesson-tile');link.classList.add('mq-lesson-link');
   // Use the catalogue title; retain the native route and its event handler.
   link.textContent=L(topic.lessons[i].title);
   let number=card.querySelector('.path-number');if(!number){number=make('span','path-number');card.prepend(number);}
   number.textContent=String(i+1).padStart(2,'0');number.setAttribute('aria-hidden','true');
   const picture=window.MathQuizLessonGraphics?.render(topic.lessons[i].id);
   if(picture){const art=make('span','mq-lesson-art'),seq=make('span','mq-lesson-seq',number.textContent);art.innerHTML=picture;number.replaceChildren(art,seq);number.classList.add('mq-illustrated-number');card.classList.add('mq-lesson-has-art');}
   const levels=card.querySelector('.path-levels');if(levels){const d=make('details','mq-tile-progress');d.append(make('summary','',T('Practice progress','練習進度')));levels.before(d);d.append(levels);}
  }
  const welcome=main.querySelector('.learn-welcome');
  if(welcome){welcome.classList.add('mq-topic-welcome');welcome.querySelectorAll(':scope > .learn-eyebrow,:scope > .learn-note').forEach(e=>e.classList.add('mq-topic-redundant'));const intro=heading.nextElementSibling;if(intro?.tagName==='P')intro.classList.add('mq-topic-redundant');const title=main.querySelector('#path-title');if(title)title.textContent=T('Lessons','課節');}
  const resume=welcome?.querySelector('a.learn-primary')||main.querySelector(':scope > .actions .primary,:scope > a.learn-primary');
  if(resume){resume.classList.add('mq-topic-continue');const q=new URL(resume.href).searchParams,stage=q.get('stage'),target=Object.values(C).flatMap(ts=>ts.flatMap(t=>t.lessons)).find(l=>l.id===q.get('lesson'));if(['quiz','check','result'].includes(stage))resume.textContent=T('Continue topic check','繼續主題小測');else if(target)resume.textContent=T('Continue: ','繼續：')+L(target.title);}
 }else{
  document.body.classList.remove('mq-topic-map');
  if(index>=0){
   const context=make('div','mq-lesson-context');context.append(make('span','mq-topic-meta',L(topic.title)+' · '+T('Lesson '+(index+1)+' of '+topic.lessons.length,'第'+(index+1)+'課，共'+topic.lessons.length+'課')));heading.before(context);
  }
  main.querySelectorAll('.mqui-steps a').forEach((a,i)=>{a.dataset.stageNumber=i+1;});
  const flow=main.querySelector('.mqui-flow');let lead=flow?.nextElementSibling;
  while(lead&&(lead.hidden||lead.classList.contains('mqui-replaced')))lead=lead.nextElementSibling;
  if(lead?.tagName==='P'&&!lead.matches('[data-adult-note]'))lead.classList.add('mq-topic-lead');
  main.querySelectorAll('article[id^="item-"],.learn-question').forEach(e=>e.classList.add('mq-answer-card'));
  main.querySelectorAll('form[data-question],form[data-item],form[data-answer]').forEach(e=>e.classList.add('mq-answer-form'));
  main.querySelectorAll(':scope > .model,:scope > .learn-teaching').forEach(e=>e.classList.add('mq-teach-surface'));
  main.querySelectorAll(':scope > section').forEach(e=>{if(e.querySelector('form#observation'))e.classList.add('mq-practical-surface');});
  main.querySelectorAll(':scope > a.button,:scope > a.learn-primary,:scope > button[data-finish="learn"],:scope > #mark-tried').forEach(e=>e.classList.add('mq-topic-action'));
 }
 const G=window.MathQuizGraphics;
 if(G){
  document.body.dataset.mqFamily=G.spec(ui.grade,topic.id).family;
  const art=make('span','mq-title-art');art.setAttribute('aria-hidden','true');const lessonArt=index>=0&&['learn','together','practice','easy','normal','difficult'].includes(p.get('stage')||'learn')?window.MathQuizLessonGraphics?.render(topic.lessons[index].id):'';art.innerHTML=lessonArt||G.topic(ui.grade,topic.id);if(lessonArt)art.classList.add('mq-specific-lesson');
  const title=make('span','mq-title-text',heading.textContent);heading.replaceChildren(art,title);heading.classList.add('mq-illustrated-title');
  main.querySelectorAll('.mqui-steps a').forEach((a,i)=>{const picture=make('span','mq-stage-picture');picture.setAttribute('aria-hidden','true');picture.innerHTML=G.svg(['learn','together','practise'][i]);a.prepend(picture);});
  const select=document.querySelector('.mqui-header .mq-person select');
  if(select&&!select.parentElement.querySelector('.mq-pupil-picture')){const picture=make('span','mq-pupil-picture');picture.setAttribute('aria-hidden','true');picture.innerHTML=G.avatar(ui.slot);select.before(picture);}
 }
}
function start(){const main=document.querySelector('main');if(!main)return;new MutationObserver(mount).observe(main,{childList:true,subtree:true});mount();}
window.MathQuizTopicUI={mount};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
