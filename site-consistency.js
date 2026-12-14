/* Shared screen chrome and link context. No records, answers or marking are changed. */
(()=>{'use strict';
const files=new Set(['index.html','coverage.html','examples.html','learn.html','progress.html','reasoning.html','skill-levels.html','smart-practice.html','p1-levels.html',...[1,2,3,4,5,6].flatMap(y=>[`p${y}-learn.html`,`p${y}-review.html`,`p${y}-skill-levels.html`]),'p2-investigate.html']);
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function context(){const p=new URLSearchParams(location.search),home=window.MathQuizHome?.current?.(),ui=window.MathQuizLearnerUI,file=location.pathname.split('/').pop(),grade=home?.year||ui?.grade||Number(p.get('year')||p.get('p')||(file.match(/^p([1-6])-/)||[])[1]||document.body.dataset.unit?.[0]||1),slot=home?.pupil??ui?.slot??(/^[0123456789]$/.test(p.get('learner')||'')?Number(p.get('learner')):null);return{year:[1,2,3,4,5,6].includes(grade)?grade:1,slot,lang:p.get('lang')==='zh'?'zh':'en',test:p.get('learnTest')==='1',badgeTest:p.get('badgeTest')==='1'};}
function refresh(){const c=context(),zh=c.lang==='zh',T=(a,b)=>zh?b:a,file=location.pathname.split('/').pop()||'index.html',activity=location.pathname.includes('/activities/'),prefix=activity?'../':'',body=document.body,header=document.querySelector('body>header'),main=document.querySelector('main'),bank=/^(?:p[1-6]-(?:skill-)?levels|smart-practice)\.html$/.test(file);
body.classList.add('mq-site');if(bank)body.classList.add('mq-site-bank');if(activity)body.classList.add('activity-sheet');
const route=(f,extra={})=>prefix+f+'?'+new URLSearchParams({lang:c.lang,...(c.slot!==null?{learner:c.slot}:{}),...(c.test?{learnTest:'1'}:{}),...(c.badgeTest?{badgeTest:'1'}:{}),...extra});
// Existing header controls are moved, retaining their native handlers and labels.
if(header&&!body.classList.contains('mq-home')&&!body.classList.contains('badges-page')&&!activity&&!header.querySelector('.mq-more,.mq-unified-more')){
 let brand=header.querySelector('.mqui-brand,.brand,.learn-brand');if(!brand){const old=header.querySelector('strong');brand=document.createElement('a');brand.textContent='MathQuiz';if(old){old.replaceWith(brand);brand.replaceChildren(old);}else header.prepend(brand);}
 brand.classList.add('mq-site-brand');brand.href=route('index.html',{year:c.year});
 const more=document.createElement('details');more.className='mq-unified-more';const summary=document.createElement('summary');summary.textContent=T('More','更多');more.append(summary);
 const links=document.createElement('nav');links.className='mq-site-links';links.setAttribute('aria-label',T('Site navigation','網站導覽'));links.innerHTML=`<a href="${E(route('index.html',{year:c.year}))}">${T('P'+c.year+' topics','小'+['','一','二','三','四','五','六'][c.year]+'主題')}</a>${header.querySelector('.mqui-badges')?'':`<a href="${E(route('progress.html',{year:c.year}))}">${T('My badges','我的徽章')}</a>`}`;more.append(links);
 const pull=n=>n===brand?[]:n.contains(brand)?[...n.children].flatMap(pull):[n];const native=[...header.children].flatMap(pull);for(const n of native)more.append(n);
 const row=document.createElement('div');row.className='mq-site-header-row';row.append(brand,more);header.replaceChildren(row);
 more.addEventListener('keydown',e=>{if(e.key==='Escape'){more.open=false;summary.focus();}});
 if(bank){const workspace=main?.querySelector('.mqui-workspace'),modes=workspace?.querySelector('.mqui-modes');if(modes)more.append(modes);if(workspace)workspace.hidden=true;}
}
if(header){header.classList.add('mq-site-header');const brand=header.querySelector('.mq-home-brand,.mqui-brand,.brand,.learn-brand,.mq-site-brand');if(brand)brand.classList.add('mq-site-brand');
 if(brand&&!activity&&(bank||/^p[1-6]-(?:review|investigate)\.html$/.test(file)||['progress.html','skill-levels.html'].includes(file))){
  let link=header.querySelector('.mq-map-top');
  if(!link){link=document.createElement('a');link.className='mq-map-top';link.textContent=T('Skill map','技能地圖');brand.after(link);}
  const path=new URLSearchParams(location.search).get('path'),url=new URL(route('skill-map.html',{year:c.year,...(path?{topic:path}:{}),...(file==='progress.html'&&c.slot===null?{learner:0}:{})}),location.href);
  if(link.href!==url.href)link.href=url.href;
 }
 const select=header.querySelector('.mq-person select');if(select&&window.MathQuizGraphics&&!select.parentElement.querySelector('.mq-pupil-picture')){const picture=document.createElement('span');picture.className='mq-pupil-picture';picture.setAttribute('aria-hidden','true');picture.innerHTML=MathQuizGraphics.avatar(c.slot||0);select.before(picture);}}
if(main&&/^p[1-6]-review\.html$/.test(file)){const workspace=main.querySelector('.mqui-workspace'),topics=workspace?.querySelector('.mqui-topics'),more=header?.querySelector('.mq-more');if(topics&&more)more.append(topics);if(workspace&&!workspace.querySelector('nav,details'))workspace.hidden=true;for(const a of main.querySelectorAll(':scope>a'))if(/(?:^|\/)p?[1-6]?-?learn\.html$/.test(new URL(a.href).pathname)&&!new URL(a.href).searchParams.has('lesson'))a.classList.add('mq-screen-duplicate');}
if(main&&!body.classList.contains('mq-home')&&!body.classList.contains('badges-page')&&!main.querySelector('.mq-route,.mq-site-return')){const back=document.createElement('nav');back.className='mq-site-return';back.setAttribute('aria-label',T('Return to learning','返回學習'));back.innerHTML=`<a href="${E(route('index.html',{year:c.year}))}">‹ ${T('P'+c.year+' topics','小'+['','一','二','三','四','五','六'][c.year]+'主題')}</a>`;main.prepend(back);}
if(bank&&main&&!main.querySelector('.mq-bank-note')){const note=document.createElement('p');note.className='mq-bank-note';note.textContent=T('More practice · results kept separately','更多練習・結果另記');main.querySelector('.mq-site-return')?.after(note);}
// Keep learner/language context on site links, including native language switches.
for(const a of document.querySelectorAll('a[href]')){const u=new URL(a.getAttribute('href'),location.href),base=u.pathname.split('/').pop()||'index.html';if(u.origin!==location.origin||!files.has(base)||a.getAttribute('href').startsWith('#')||a.hasAttribute('download'))continue;
 if(c.slot!==null&&!u.searchParams.has('learner'))u.searchParams.set('learner',c.slot);if(!u.searchParams.has('lang'))u.searchParams.set('lang',c.lang);if(c.test&&!u.searchParams.has('learnTest'))u.searchParams.set('learnTest','1');if(c.badgeTest&&!u.searchParams.has('badgeTest'))u.searchParams.set('badgeTest','1');
 if(base==='index.html'&&!u.searchParams.has('view')&&!u.searchParams.has('year'))u.searchParams.set('year',c.year);if(base==='progress.html'&&!u.searchParams.has('year'))u.searchParams.set('year',c.year);if(a.href!==u.href)a.href=u.href;
}
}
let pending=false;const schedule=()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;refresh();});};
function boot(){refresh();new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});new MutationObserver(()=>{if(!document.body.classList.contains('mq-site'))refresh();}).observe(document.body,{attributes:true,attributeFilter:['class']});}
window.MathQuizSiteConsistency={refresh,context};if(document.body)boot();else document.addEventListener('DOMContentLoaded',boot,{once:true});
})();
