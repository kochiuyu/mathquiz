/* Topic interiors only. Move no answer controls; native lessons own all records. */
(()=>{'use strict';
const make=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;return e;};
const pathSize=typeof ResizeObserver==='function'?new ResizeObserver(([entry])=>{
 document.documentElement.style.setProperty('--mq-path-height',Math.ceil(entry.target.getBoundingClientRect().height)+'px');
}):null;

function pathBar(workspace,topic,route,flow,stage,href,T,L,grade){
 const trail=make('nav','mq-route');
 trail.setAttribute('aria-label',T('Learning path','學習路徑'));
 const crumbs=make('ol','mq-route-crumbs');
 crumbs.setAttribute('role','list');
 const year=make('li','mq-route-year');
 const topics=make('a','mq-route-topics',T('P'+grade+' topics','小'+['','一','二','三','四','五','六'][grade]+'主題'));
 topics.href=href('index.html',{year:grade})+'#home-topics';
 year.append(topics);
 const topicCrumb=make('li','mq-route-topic');
 const marker=make('span','mq-route-divider','›');
 marker.setAttribute('aria-hidden','true');
 const topicName=make(route?'span':'a','mq-route-lessons',L(topic.title));
 if(route)topicName.setAttribute('aria-current','page');
 else topicName.href=href(grade===1?'learn.html':`p${grade}-learn.html`,{path:topic.id})+'#topic-lessons';
 topicCrumb.append(marker,topicName);
 crumbs.append(year,topicCrumb);
 trail.append(crumbs);
 const map=make('a','mq-skill-map-link mq-map-top',T('Skill map','技能地圖'));
 map.href=href('skill-map.html',{year:grade,topic:topic.id});
 const pathLinks=make('div','mq-path-links');
 pathLinks.append(map,trail);
 workspace.classList.add('mq-path-workspace');
 workspace.replaceChildren(pathLinks);

 if(!route&&flow){
  const phases=make('ol','mq-stage-status');
  phases.setAttribute('role','list');
  phases.setAttribute('aria-label',T('Lesson stages','課堂階段'));
  const level=flow.querySelector('.mqui-levels [aria-current]')?.textContent;
  for(const item of flow.querySelectorAll('.mqui-steps a')){
   const phase=make('li','mq-path-phase',item.textContent.replace(/^[123]\s*/,''));
   if(item.hasAttribute('aria-current')){
    phase.setAttribute('aria-current','step');
    if(level)phase.append(make('span','mq-path-level',' · '+level));
   }
   phases.append(phase);
  }
  if(phases.children.length)workspace.append(phases);
 }else if(!route&&['check','quiz','result'].includes(stage)){
  workspace.append(make('span','mq-path-check',stage==='result'?T('Check results','小測結果'):T('Topic check','主題小測')));
 }
 pathSize?.disconnect();
 pathSize?.observe(workspace);
}

function extraActivities(main,more,choice,topic,ui,href,T){
 const grade=ui.grade,base=grade===1?'learn.html':`p${grade}-learn.html`;
 const review=`p${grade}-review.html`,bank=grade===1?'p1-levels.html':`p${grade}-skill-levels.html`;
 const check=grade===1?'quiz':'check',first=topic.lessons[0].id,last=topic.lessons.at(-1).id;
 const activity=(stage,lesson=first)=>href(base,{path:topic.id,lesson,stage});
 const currentStage=choice?null:new URLSearchParams(location.search).get('stage');
 const checkReady=!(currentStage===check||currentStage==='result')&&(grade!==1||topic.lessons.every(l=>window.MathQuizStudent?.store.profile?.lessons[l.id]?.practice));
 const options=[
  checkReady?[T('Topic check','主題小測'),activity(check,last)]:null,
  grade!==1&&currentStage!=='investigate'?[T('Investigate','探究'),grade===2?href('p2-investigate.html',{path:topic.id}):activity('investigate')]:null,
  [T('Application review','應用重溫'),href(review)],
  [T('Practice bank','題庫練習'),href(bank)]
 ];
 const extras=make('details','mq-extra-activities');
 extras.append(make('summary','',T('Extra activities','其他活動')));
 const list=make('ul','mq-extra-links');
 for(const option of options.filter(Boolean)){
  const [label,target]=option,li=document.createElement('li'),a=make('a','',label);
  a.href=target;
  li.append(a);
  list.append(li);
 }
 extras.append(list);

 // Keep existing native routes for deep links and retain their handlers.
 for(const a of main.querySelectorAll('a[href]')){
  if(a.matches('.mq-topic-continue,.mq-simple-next,.mq-route a,.mq-map-top,#next-action a'))continue;
  const target=new URL(a.href,location.href);
  if(target.origin!==location.origin)continue;
  const file=target.pathname.split('/').pop(),stage=target.searchParams.get('stage');
  if(/^p[1-6]-review\.html$/.test(file)||/^(?:p[1-6]-(?:skill-)?levels|skill-levels|smart-practice)\.html$/.test(file)||file==='p2-investigate.html'||(file===base&&['quiz','check','investigate'].includes(stage)))a.classList.add('mq-grouped-activity');
 }
 more?.querySelector('.mqui-modes')?.classList.add('mq-grouped-activity');
 const inquiry=main.querySelector('#inquiry');
 if(inquiry){
  main.querySelectorAll('[data-open-inquiry]').forEach(button=>button.classList.add('mq-grouped-activity'));
  extras.append(inquiry);
  if(inquiry.open)extras.open=true;
 }
 if(choice){
  choice.after(extras);
  const detailTitles=[T('Useful before this topic','開始前可重溫'),T('About this topic','關於這個主題')];
  for(const node of main.querySelectorAll('.learn-readiness,:scope > details')){
   if(node.matches('.learn-readiness')||detailTitles.includes(node.querySelector(':scope>summary')?.textContent))extras.append(node);
  }
  for(const node of main.querySelectorAll(':scope > p.note'))extras.append(node);
  const related=[...main.querySelectorAll(':scope > p')].filter(p=>{
   const links=[...p.querySelectorAll('a[href]')];
   return links.length&&links.every(a=>!a.classList.contains('mq-topic-continue')&&(a.classList.contains('mq-grouped-activity')||
    (grade===2&&new URL(a.href).pathname.endsWith('/learn.html'))));
  });
  for(const node of related)extras.append(node);
  main.querySelector('.learn-adults')?.classList.add('mq-adult-only');
  main.querySelector('.learn-explore')?.classList.add('mq-grouped-activity');
 }else if(more)more.append(extras);
}

function mount(){
 const ui=window.MathQuizLearnerUI,main=document.querySelector('main'),workspace=main?.querySelector('.mqui-workspace[data-focus-ready]');
 if(!ui||ui.bank||ui.review||!workspace||workspace.dataset.topicReady)return;
 const p=new URLSearchParams(location.search),C=window.MathQuizLearnerCatalog,topic=C?.[ui.grade]?.find(t=>t.id===ui.topic);
 if(!topic||/investigate|levels|review/.test(location.pathname))return;
 const route=main.querySelector('ol.route,ol.learn-path'),heading=main.querySelector('h1');if(!heading)return;
 workspace.dataset.topicReady='1';document.body.classList.add('mq-topic');
 document.body.dataset.topicView=route?'map':p.get('stage')||'learn';
 const T=(en,zh)=>ui.lang==='zh'?zh:en,L=v=>v[ui.lang==='zh'?1:0];
 const requested=topic.lessons.find(l=>l.id===p.get('lesson'));
 const lessonId=requested?.id||(!route?(window['MathQuizP'+ui.grade+'Learn']?.lesson?.id||topic.lessons[0].id):'');
 const index=topic.lessons.findIndex(l=>l.id===lessonId);
 const href=(file,extra={})=>file+'?'+new URLSearchParams({lang:ui.lang,learner:String(ui.slot),...(p.get('learnTest')==='1'?{learnTest:'1'}:{}),...(p.get('badgeTest')==='1'?{badgeTest:'1'}:{}),...extra});
 // Real links retain the pupil, year and language on the way back up.
 const flow=main.querySelector('.mqui-flow'),stage=p.get('stage');
 pathBar(workspace,topic,route,flow,stage,href,T,L,ui.grade);
 document.querySelector('.mqui-header .mq-year')?.remove();
 main.querySelectorAll('.mq-site-return').forEach(n=>n.remove());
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
  if(resume){resume.classList.add('mq-topic-continue');const q=new URL(resume.href).searchParams,stage=q.get('stage'),target=Object.values(C).flatMap(ts=>ts.flatMap(t=>t.lessons)).find(l=>l.id===q.get('lesson'));if(['quiz','check','result','investigate'].includes(stage)){const lesson=target||topic.lessons[0];resume.href=href(ui.grade===1?'learn.html':`p${ui.grade}-learn.html`,{path:topic.id,lesson:lesson.id,stage:'learn'});resume.textContent=T('Revisit: ','重溫：')+L(lesson.title);}else if(target)resume.textContent=T('Continue: ','繼續：')+L(target.title);}
 }else{
  document.body.classList.remove('mq-topic-map');
  if(index>=0&&!['check','quiz','result'].includes(stage)){
   const context=make('div','mq-lesson-context');context.append(make('span','mq-topic-meta',T('Lesson '+(index+1)+' of '+topic.lessons.length,'第'+(index+1)+'課，共'+topic.lessons.length+'課')));heading.before(context);
  }
  main.querySelectorAll('.mqui-steps a').forEach((a,i)=>{a.dataset.stageNumber=i+1;});
  let lead=flow?.nextElementSibling;
  while(lead&&(lead.hidden||lead.classList.contains('mqui-replaced')))lead=lead.nextElementSibling;
  if(lead?.tagName==='P'&&!lead.matches('[data-adult-note]'))lead.classList.add('mq-topic-lead');
  main.querySelectorAll('article[id^="item-"],.learn-question').forEach(e=>e.classList.add('mq-answer-card'));
  main.querySelectorAll('form[data-question],form[data-item],form[data-answer]').forEach(e=>e.classList.add('mq-answer-form'));
  main.querySelectorAll(':scope > .model,:scope > .learn-teaching').forEach(e=>e.classList.add('mq-teach-surface'));
  main.querySelectorAll(':scope > section').forEach(e=>{if(e.querySelector('form#observation'))e.classList.add('mq-practical-surface');});
  main.querySelectorAll(':scope > a.button,:scope > a.learn-primary,:scope > button[data-finish="learn"],:scope > #mark-tried').forEach(e=>e.classList.add('mq-topic-action'));
 }
 // Keep one default route forward; retain alternate destinations behind one optional control.
 document.body.classList.add('mq-simple');const more=document.querySelector('.mq-more');
 if(route){
  const choice=make('details','mq-other-lessons'),summary=make('summary','',T('Choose a lesson','選擇課節'));
  choice.id='topic-lessons';
  choice.append(summary);
  route.before(choice);
  choice.append(route);
  const title=main.querySelector('#path-title,.learn-section-title');
  if(title)title.classList.add('mq-simple-secondary');
  if(location.hash==='#topic-lessons'){
   choice.open=true;
   requestAnimationFrame(()=>summary.focus());
  }
  extraActivities(main,more,choice,topic,ui,href,T);
 }
 else{
  if(flow&&more){more.append(flow);flow.classList.add('mq-activity-options');const difficulty=flow.querySelector('.mq-difficulty');if(difficulty)difficulty.open=true;}
  window.MathQuizPupilNav?.capture(ui);
  for(const a of main.querySelectorAll(':scope>a')){
   const q=new URL(a.href).searchParams,destination=q.get('stage');
   if(q.get('lesson')!==lessonId||!destination||destination===stage||a.classList.contains('mqui-replaced'))continue;
   if(destination==='learn'){
    a.classList.add('mq-simple-secondary');
    if(more)more.append(a);
   }else{
    if(stage==='difficult'&&destination==='check'&&index>=0){
     const next=topic.lessons[index+1],base=`p${ui.grade}-learn.html`;
     a.href=next?href(base,{path:topic.id,stage:'learn',lesson:next.id}):href(base,{path:topic.id})+'#topic-lessons';
     a.textContent=next?T('Next lesson','下一課'):T('Back to lessons','返回課節');
    }
    a.classList.add('mq-simple-next');
   }
  }
  extraActivities(main,more,null,topic,ui,href,T);
  const tried=main.querySelector('#mark-tried');if(tried){let record=main.querySelector('details.adult-record');if(!record){record=make('details','adult-record');record.append(make('summary','',T('Learning record','學習紀錄')));tried.after(record);}record.append(tried);}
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
