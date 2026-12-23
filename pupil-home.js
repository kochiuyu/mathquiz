/* Learner entry only. Links retain language/pupil; learning stores remain native. */
(()=>{'use strict';
const C=window.MathQuizLearnerCatalog,G=window.MathQuizGraphics,N=window.MathQuizPupilNav;
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(main){
 const p=new URLSearchParams(location.search),zh=p.get('lang')==='zh',lang=zh?'zh':'en',T=(a,b)=>zh?b:a;
 let year=[1,2,3,4,5,6].includes(+p.get('year'))?+p.get('year'):1;
 let pupil=p.has('learner')?+p.get('learner'):N?.read().known?N.read().active:window.MathQuizStudent?.store.state.active;
 if(![0,1,2,3,4,5,6,7,8,9].includes(pupil))pupil=0;
 if(!p.has('year'))year=N?.read().year||1;
 const Y=n=>zh?'小'+['','一','二','三','四','五','六'][n]:'P'+n;
 const href=(file,extra={})=>file+'?'+new URLSearchParams({lang,learner:String(pupil),...(p.get('learnTest')==='1'?{learnTest:'1'}:{}),...(p.get('badgeTest')==='1'?{badgeTest:'1'}:{}),...extra});
 document.body.classList.add('mq-home','mq-simple');document.body.classList.remove('student-home','home-page');document.documentElement.lang=zh?'zh-HK':'en';
 const header=document.querySelector('body>header');header.className='mq-home-header';
 header.innerHTML=`<a class="mq-home-brand" href="${esc(href('index.html',{year}))}"><span aria-hidden="true" class="mq-brand-mark">m<span>q</span></span>MathQuiz</a><a id="home-skill-map" class="mq-map-top">${T('Skill map','技能地圖')}</a><div class="mq-home-person"><label for="home-learner">${T('Learning buddy','學習伙伴')}</label><select id="home-learner">${[T('Fox','狐狸'),T('Owl','貓頭鷹'),T('Otter','水獺'),T('Platypus','鴨嘴獸'),T('Panda','熊貓'),T('Tortoise','陸龜'),T('Rabbit','兔子'),T('Kangaroo','袋鼠'),T('Koala','樹熊'),T('Bear','棕熊')].map((name,i)=>`<option value="${i}" ${i===pupil?'selected':''}>${name}</option>`).join('')}</select></div><a id="home-language" lang="${zh?'en':'zh-HK'}">${zh?'English':'繁體中文'}</a>`;
 if(!document.querySelector('.mq-home-skip'))header.insertAdjacentHTML('beforebegin',`<a class="mq-home-skip" href="#home-start">${T('Skip to learning','跳至學習')}</a>`);
 main.innerHTML=`<section class="mq-home-hero"><div><p class="mq-home-kicker">${T('P1–P6 · YOUR LEARNING SPACE','小一至小六 · 你的學習天地')}</p><h1>${T('Let’s learn maths.','一起學數學。')}</h1><p>${T('Choose your year, then a topic.','選擇年級，再選主題。')}</p></div><div class="mq-home-art" aria-hidden="true"><span>+</span><span>½</span><span>×</span></div></section><section class="mq-year-choice" aria-labelledby="home-year-title"><h2 id="home-year-title">${T('Your year','你的年級')}</h2><div class="mq-year-grid">${[1,2,3,4,5,6].map(n=>`<button type="button" data-year="${n}" aria-pressed="${n===year}" aria-controls="home-topics">${Y(n)}</button>`).join('')}</div></section><section id="home-topics" tabindex="-1" aria-labelledby="home-topic-title"><div class="mq-home-section-heading"><h2 id="home-topic-title"></h2><div class="mq-home-search"><label for="home-search">${T('Find a topic','尋找主題')}</label><div><input id="home-search" type="search" autocomplete="off" placeholder="${T('Search topics','搜尋主題')}"><button id="home-clear" type="button" hidden>${T('Clear','清除')}</button></div></div></div><p class="mq-home-count" id="home-count" role="status" aria-live="polite"></p><nav class="mq-home-topics" aria-label="${T('Topics','主題')}"></nav><p id="home-empty" hidden>${T('Try another word, or choose a different year.','試用其他字詞，或選擇另一年級。')}</p></section><nav class="mq-home-secondary" aria-label="${T('More ways to learn','其他學習方式')}"><a id="home-review">${T('Review this year','重溫這個年級')} <span aria-hidden="true">→</span></a><a id="home-practice">${T('More practice','更多練習')} <span aria-hidden="true">→</span></a><a id="home-badges">${T('My badges','我的徽章')} <span aria-hidden="true">→</span></a></nav><details class="mq-home-adults"><summary>${T('Year, language & more practice','年級、語言及更多練習')}</summary><p>${T('Progress and stars are shared by all buddies on this browser.','所有學習伙伴共用此瀏覽器上的進度和星星。')}</p><a id="home-teacher">${T('Quiz Studio','小測工作室')} →</a></details><footer class="mq-home-footer">${T('Learn · Try together · Practise','學習 · 一起試 · 自己練習')}</footer>`;
 const adult=main.querySelector('.mq-home-adults'),topics=main.querySelector('#home-topics'),choice=document.createElement('details');choice.className='mq-home-topic-choice';choice.innerHTML='<summary>'+T('Choose a topic','選擇主題')+'</summary>';topics.before(choice);choice.append(topics);
 adult.querySelector('summary').after(main.querySelector('.mq-year-choice'));adult.append(header.querySelector('#home-language'),main.querySelector('#home-review'),main.querySelector('#home-practice'));
 main.querySelector('.mq-home-footer').remove();main.querySelector('.mq-home-hero h1+p').remove();
 const hub=document.createElement('nav');
 hub.id='family-hub';
 hub.setAttribute('aria-label',T('Parents & teachers','家長與教師'));
 hub.innerHTML=`<style>
 #family-hub{margin:16px 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
 #family-hub strong{grid-column:1/-1;font-size:15px;color:#37545a}
 #family-hub a{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:11px 12px;border-radius:15px;border:1px solid #abcfc7;background:#f1faf6;color:#12554e;text-decoration:none;font:700 16px/1.3 system-ui}
 #family-hub a:last-child{background:#f2f5ff;color:#384e86;border-color:#bec9eb}
 #family-hub small{font:500 14px/1.35 system-ui;margin-top:4px}
 #family-hub a:hover,#family-hub a:focus-visible{outline:3px solid currentColor}
 @media print{#family-hub{display:none}}
 </style><strong>${T('Parents & teachers','家長與教師')}</strong><a id="home-family">${T('Family dashboard','家長專區')} →<small>${T('Progress & worksheets','學習進度及練習紙')}</small></a>`;
 const studio=main.querySelector('#home-teacher');
 studio.insertAdjacentHTML('beforeend','<small>'+T('Find, create & print quizzes','選用、建立及列印小測')+'</small>');
 hub.append(studio);
 choice.before(hub);
 const trail=document.createElement('a');
 trail.id='home-adventure';
 trail.style.cssText='display:inline-flex;align-items:center;justify-content:center;padding:9px 16px;border:2px solid #b6761d;border-radius:18px;background:#fff0bc;color:#54370f;font-size:1rem;font-weight:750;text-decoration:none;margin-top:10px;min-height:44px;box-sizing:border-box;max-width:100%';
 const start=document.createElement('a');start.id='home-start';start.className='mq-start-action';start.innerHTML='<span id="home-start-verb"></span><small id="home-start-lesson"></small>';main.querySelector('.mq-home-hero>div').append(start,trail);
 if(G){
  main.querySelector('.mq-home-art').innerHTML=G.hero();
  const picture=document.createElement('button');
  picture.type='button';
  picture.className='mq-pupil-picture mq-header-buddy';
  picture.setAttribute('aria-label',T('My buddy','我的伙伴'));
  picture.setAttribute('aria-haspopup','dialog');
  picture.setAttribute('aria-controls','buddy-panel');
  picture.onclick=()=>window.MathQuizBuddy?.open(picture);
  header.querySelector('#home-learner').before(picture);
 }
 const search=main.querySelector('#home-search'),clear=main.querySelector('#home-clear'),grid=main.querySelector('.mq-home-topics');
 function filter(){const q=search.value.trim().toLocaleLowerCase();let count=0;for(const a of grid.children){a.hidden=!a.dataset.search.includes(q);if(!a.hidden)count++;}clear.hidden=!search.value;main.querySelector('#home-count').textContent=T(count+' topics',count+'個主題');main.querySelector('#home-empty').hidden=count>0;}
 function refresh(){
  const u=new URL(location.href);u.searchParams.set('year',year);u.searchParams.set('learner',pupil);history.replaceState(null,'',u);
  header.querySelector('.mq-home-brand').href=href('index.html',{year});main.querySelector('#home-language').href=href('index.html',{year,lang:zh?'en':'zh'});
  main.querySelector('.mq-home-kicker').textContent=Y(year);
  trail.href=href('adventure.html',{year});
  trail.textContent=T('Adventure','冒險模式')+' · '+Y(year);
  if(G?.avatar){const pic=document.createElement('span');pic.style.cssText='display:inline-block;width:29px;height:30px;vertical-align:middle;margin-right:5px';pic.innerHTML=G.avatar(pupil).replace('<svg ','<svg style="width:100%;height:100%" ');trail.prepend(pic);}
  const destination=N?.destination(pupil,year,lang,{learnTest:p.get('learnTest')==='1',badgeTest:p.get('badgeTest')==='1'});start.href=destination?.href||href(year===1?'learn.html':`p${year}-learn.html`,{path:C[year][0].id});start.querySelector('#home-start-verb').textContent=destination?.saved?T('Continue learning','繼續學習'):T('Start learning','開始學習');start.querySelector('#home-start-lesson').textContent=destination?destination.title[zh?1:0]:C[year][0].title[zh?1:0];
  main.querySelectorAll('[data-year]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.year===year)));
  main.querySelector('#home-topic-title').textContent=T(Y(year)+' topics',Y(year)+'主題');
  if(G)header.querySelector('.mq-pupil-picture').innerHTML=G.avatar(pupil);
  grid.innerHTML=C[year].map((topic,i)=>`<a data-mq-family="${G?G.spec(year,topic.id).family:'number'}" href="${esc(href(year===1?'learn.html':`p${year}-learn.html`,{path:topic.id}))}" data-search="${esc(topic.title.join(' ').toLocaleLowerCase())}">${G?`<span class="mq-topic-picture" aria-hidden="true">${G.topic(year,topic.id)}</span>`:`<span class="mq-topic-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>`}<span class="mq-topic-name">${esc(topic.title[zh?1:0])}<small>${T(topic.lessons.length+' lessons',topic.lessons.length+'課')}</small></span><span class="mq-topic-arrow" aria-hidden="true">→</span></a>`).join('');
  header.querySelector('#home-skill-map').href=href('skill-map.html',{year});
  main.querySelector('#home-review').href=href(`p${year}-review.html`);main.querySelector('#home-practice').href=href(year===1?'p1-levels.html':`p${year}-skill-levels.html`);main.querySelector('#home-badges').href=href('progress.html',{year});main.querySelector('#home-teacher').href=href('index.html',{view:'teacher',year});hub.querySelector('#home-family').href=href('parents.html',{year});N?.select(pupil,year);filter();
 }
 search.oninput=filter;clear.onclick=()=>{search.value='';filter();search.focus();};
 main.querySelectorAll('[data-year]').forEach(b=>b.onclick=()=>{year=+b.dataset.year;search.value='';refresh();});
 const learner=header.querySelector('#home-learner');
 function selectPupil(slot){
  if(![0,1,2,3,4,5,6,7,8,9].includes(slot)||slot===pupil)return;
  learner.value=slot;
  pupil=slot;
  search.value='';
  refresh();
 }
 learner.onchange=()=>selectPupil(+learner.value);
 refresh();
 window.MathQuizHome.current=()=>({year,pupil,lang});
 window.MathQuizHome.selectPupil=selectPupil;
 if(location.hash==='#home-topics'){
  choice.open=true;
  requestAnimationFrame(()=>topics.focus());
 }
}
window.MathQuizHome={render};
})();
