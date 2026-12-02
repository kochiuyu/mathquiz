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
 const lessonURL=l=>{const u=new URL(location.href);u.pathname=u.pathname.replace(/(?:index\.html)?$/,m=>m==='index.html'?'learn.html':m);if(u.pathname.endsWith('/'))u.pathname+='learn.html';u.searchParams.set('path',topic.id);u.searchParams.set('lesson',l.id);u.searchParams.set('stage','learn');u.searchParams.set('learner',ui.slot);u.searchParams.set('lang',ui.lang);for(const k of ['map','level','row'])u.searchParams.delete(k);return u.pathname+u.search;};
 const chooser=main.querySelector('.mqui-topics');if(chooser){chooser.querySelector('summary').textContent=T('Change topic','更換主題');}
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
   const levels=card.querySelector('.path-levels');if(levels){const d=make('details','mq-tile-progress');d.append(make('summary','',T('Practice progress','練習進度')));levels.before(d);d.append(levels);}
  }
  const welcome=main.querySelector('.learn-welcome');
  if(welcome){welcome.classList.add('mq-topic-welcome');welcome.querySelectorAll(':scope > .learn-eyebrow,:scope > .learn-note').forEach(e=>e.classList.add('mq-topic-redundant'));const intro=heading.nextElementSibling;if(intro?.tagName==='P')intro.classList.add('mq-topic-redundant');const title=main.querySelector('#path-title');if(title)title.textContent=T('Lessons','課節');}
  const resume=welcome?.querySelector('a.learn-primary')||main.querySelector(':scope > .actions .primary,:scope > a.learn-primary');if(resume)resume.classList.add('mq-topic-continue');
 }else{
  document.body.classList.remove('mq-topic-map');
  if(index>=0){
   const context=make('div','mq-lesson-context');context.append(make('span','mq-topic-meta',T('Lesson '+(index+1)+' of '+topic.lessons.length,'第'+(index+1)+'課，共'+topic.lessons.length+'課')));
   const picker=make('details','mq-lesson-picker');picker.append(make('summary','',T('Choose lesson','選擇課節')));const nav=make('nav','');nav.setAttribute('aria-label',T('Lessons in this topic','這個主題的課節'));
   topic.lessons.forEach((l,i)=>{const a=make('a','',String(i+1)+'. '+L(l.title));a.href=lessonURL(l);if(i===index)a.setAttribute('aria-current','page');nav.append(a);});picker.append(nav);context.append(picker);heading.before(context);
   picker.addEventListener('keydown',e=>{if(e.key==='Escape'){picker.open=false;picker.querySelector('summary').focus();}});
  }
  const back=main.querySelector('.mq-back');if(back)back.textContent=L(topic.title);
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
}
function start(){const main=document.querySelector('main');if(!main)return;new MutationObserver(mount).observe(main,{childList:true,subtree:true});mount();}
window.MathQuizTopicUI={mount};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
