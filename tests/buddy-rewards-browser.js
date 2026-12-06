(async()=>{'use strict';const R=window.buddyRewardsResult={done:false,cases:[]},C=MathQuizLearnerCatalog,only=new URLSearchParams(location.search).getAll('case'),A=(v,m)=>{if(!v)throw Error(m)},test=k=>k.startsWith('mathquiz')&&k.includes('test'),snap=s=>Object.fromEntries(Object.keys(s).map(k=>[k,s.getItem(k)])),before=snap(localStorage),sessionBefore=snap(sessionStorage);let f;function fresh(){f?.remove();f=document.createElement('iframe');f.title='Isolated buddy rewards';document.querySelector('#frames').append(f);}fresh();
const tick=()=>new Promise(r=>setTimeout(r,50));function undirty(){try{for(const e of f.contentDocument.querySelectorAll('input,textarea,select')){e.defaultValue=e.value;if(e.options)for(const o of e.options)o.defaultSelected=o.selected;e.defaultChecked=e.checked;}}catch(e){}}
async function until(fn,label='readiness',ms=22000){const end=Date.now()+ms;while(Date.now()<end){try{if(fn())return;}catch(e){}await tick();}throw Error('Timeout: '+label);}
async function load(file='index.html',q={}){undirty();const previous=f.contentDocument,u=new URL('../'+file,location.href);u.search=new URLSearchParams({lang:'en',year:1,learner:1,learnTest:1,buddyTest:1,...q});f.src=u.href;try{await until(()=>f.contentDocument!==previous&&f.contentWindow.location.href===u.href&&f.contentWindow.MathQuizBuddy&&f.contentDocument.querySelector('[data-buddy-bound]'),'page '+file);}catch(e){const w=f.contentWindow,d=f.contentDocument;throw Error(e.message+' '+JSON.stringify({url:w.location.href,ready:d.readyState,buddy:!!w.MathQuizBuddy,bound:d.querySelectorAll('[data-buddy-bound]').length,links:d.querySelectorAll('.mqui-badges').length,scripts:[...d.scripts].slice(-3).map(x=>x.src),tail:d.body?.textContent.slice(-120)}));}await tick();return[f.contentWindow,f.contentDocument];}
function clear(){for(const k of Object.keys(localStorage).filter(test))localStorage.removeItem(k);for(const k of Object.keys(sessionStorage).filter(test))sessionStorage.removeItem(k);}
async function run(name,fn){if(only.length&&!only.includes(name))return;try{undirty();fresh();clear();await fn();R.cases.push({name,pass:true});}catch(e){R.cases.push({name,pass:false,error:e.message});}document.querySelector('#summary').textContent=R.cases.length+' cases; '+R.cases.filter(x=>!x.pass).length+' failed';}
function fill(w,form,q){const values=String(q.answer).split(',');[...form.querySelectorAll('input[name="answer"],select[name="answer"],input[name="part"],input[id^="part-"]')].forEach((e,i)=>{e.value=values[i]??values[0];e.dispatchEvent(new w.Event('input',{bubbles:true}));});for(const t of form.querySelectorAll('textarea'))t.value='Buddy test explanation';A(form.checkValidity(),'native form valid');form.requestSubmit();}
function fixture(w,n=20){return{lessons:Object.entries(w.MathQuizLearnerCatalog).flatMap(([year,ts])=>ts.flatMap(t=>t.lessons.map(l=>({year:Number(year),topic:t.id,id:l.id})))).slice(0,Math.ceil(n/4)).map((l,i)=>({...l,together:i*4<n,levels:{easy:i*4+1<n,normal:i*4+2<n,difficult:i*4+3<n}}))};}
try{
for(const learner of [1,3,4,5,6,7,8])for(let g=1;g<=6;g++)await run('Native reward P'+g+(learner===8?' Koala':learner===7?' Kangaroo':learner===6?' Rabbit':learner===5?' Tortoise':learner===4?' Panda':learner===3?' Platypus':''),async()=>{const t=C[g][0],l=t.lessons[0];let[w,d]=await load(g===1?'learn.html':`p${g}-learn.html`,{year:g,learner,path:t.id,lesson:l.id,stage:g===1?'practice':'easy',level:'easy'});A(w.MathQuizBuddy.view().balance===0,'fresh stars');
 if(g===1){const qs=w.MathQuizLearnData.practice(l.id,'easy'),form=d.querySelector('#practice-form');for(let i=0;i<qs.length;i++){form.elements['a'+i].value=String(qs[i].answer);form.elements['a'+i].dispatchEvent(new w.Event('input',{bubbles:true}));}form.requestSubmit();await tick();A(w.MathQuizStudent.store.profile.lessons[l.id].levels.easy.done,'native P1 complete');A(w.MathQuizBuddy.view().balance===1,'one set one star');form.requestSubmit();await tick();A(w.MathQuizBuddy.view().balance===1,'repeat submit no duplicate');}
 else if(g===2){const qs=w.MathQuizP2.data.lessons.find(x=>x.id===l.id).practice.easy;for(const q of qs){fill(w,d.querySelector(`form[data-answer="${q.id}"]`),q);await tick();}A(w.MathQuizBuddy.view().balance===0,'answers alone wait for native Finish');const previous=d;d.querySelector('[data-finish="easy"]').click();await until(()=>f.contentDocument!==previous&&f.contentWindow.MathQuizP2&&new URL(f.contentWindow.location.href).searchParams.get('stage')==='normal','P2 handoff');w=f.contentWindow;d=f.contentDocument;await until(()=>w.MathQuizBuddy?.view().balance===1,'P2 credited');A(w.MathQuizP2.store.profile.done[l.id].easy,'native P2 complete');await until(()=>d.querySelector('.buddy-earned')?.textContent.includes('+1'),'handoff message');}
 else{const qs=w['MathQuizP'+g+'Learn'].lesson.easy;for(let i=0;i<qs.length;i++){fill(w,d.querySelector(`form[data-question="${qs[i].id}"]`),qs[i]);await tick();if(i<qs.length-1)A(w.MathQuizBuddy.view().balance===0,'incomplete set not rewarded');}A(w.MathQuizBuddy.view().balance===1,'one saved set one star');for(const q of qs)A(w['MathQuizP'+g+'Learn'].store.state.attempts[q.id]?.first,'first answers retained');}
 [w,d]=await load(g===1?'learn.html':`p${g}-learn.html`,{year:g,learner,path:t.id,lesson:l.id,stage:g===1?'practice':'easy',level:'easy'});A(w.MathQuizBuddy.view().balance===1,'reload retains one star');w.MathQuizBuddy.sync({notify:true});w.MathQuizBuddy.sync({notify:true});A(w.MathQuizBuddy.view().balance===1,'repeated sync no extra stars');[w,d]=await load(g===1?'learn.html':`p${g}-learn.html`,{year:g,learner:(learner+1)%9,path:t.id,lesson:l.id,stage:g===1?'practice':'easy',level:'easy'});A(w.MathQuizBuddy.view().balance===1,'same native set and stars are shared by the next buddy');});
for(const lang of ['en','zh'])for(let slot=0;slot<9;slot++)await run('Wardrobe lifetime unlocks '+lang+' '+['Fox','Owl','Otter','Platypus','Panda','Tortoise','Rabbit','Kangaroo','Koala'][slot],async()=>{let[w,d]=await load('index.html',{year:6,lang,learner:slot});w.MathQuizBuddy.sync({view:fixture(w,4),notify:false});A(w.MathQuizBuddy.view().earned===4,'four test-only lifetime stars');d.querySelector('#home-badges').click();let panel=d.querySelector('#buddy-panel');A(panel.open,'panel opens');A(panel.querySelector('.buddy-rule').textContent.includes(lang==='zh'?'星星不會扣除':'Stars stay'),'no spending explained');A(panel.querySelector('button[data-buddy-look="space"]').disabled,'five-star look stays locked at four');for(const look of w.MathQuizBuddyRewardData.looks.filter(l=>l.cost&&l.cost<=4)){panel.querySelector(`button[data-buddy-look="${look.id}"]`).click();A(w.MathQuizBuddy.view().balance===4,'unlock never deducts');}w.MathQuizBuddy.sync({view:fixture(w,5),notify:false});panel.querySelector('[data-buddy-close]').click();d.querySelector('#home-badges').click();for(const look of w.MathQuizBuddyRewardData.looks.slice(1)){const button=panel.querySelector(`button[data-buddy-look="${look.id}"]`);if(!button.disabled)button.click();A(w.MathQuizBuddy.view().balance===5&&w.MathQuizBuddy.view().earned===5&&w.MathQuizBuddy.view().spent===0,'five stars remain after every unlock');A(w.MathQuizBuddy.view().equipped===look.id,'equipped immediately');A(panel.querySelector('.buddy-portrait svg').dataset.buddyLook===look.id,'preview wears look');await until(()=>d.querySelector('.mq-pupil-picture svg')?.dataset.buddyLook===look.id,'header wears look');}A(w.MathQuizBuddy.view().owned.length===58,'all current looks permanently owned');A(panel.querySelector('[data-look-card="space"] p').textContent===(lang==='zh'?'已解鎖':'Unlocked'),'owned card shows unlocked instead of a price');panel.querySelector('button[data-buddy-look="plain"]').click();panel.querySelector('button[data-buddy-look="space"]').click();A(w.MathQuizBuddy.view().balance===5,'changing clothes keeps stars');panel.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));await tick();A(!panel.open&&d.activeElement===d.querySelector('#home-badges'),'Escape returns focus');[w,d]=await load('index.html',{year:1,lang,learner:slot});A(w.MathQuizBuddy.view().equipped==='space'&&w.MathQuizBuddy.view().balance===5&&w.MathQuizBuddy.view().owned.length===58,'all stars and unlocks persist across year reload');w.MathQuizBuddy.sync({view:{lessons:[]}});A(w.MathQuizBuddy.view().balance===5&&w.MathQuizBuddy.view().owned.length===58,'reset native progress cannot reset earned stars or unlocks');[w,d]=await load('index.html',{year:6,learner:(slot+1)%9,lang});A(w.MathQuizBuddy.view().balance===5&&w.MathQuizBuddy.view().equipped==='plain','stars are shared and equipped looks are individual');});
for(let slot=0;slot<3;slot++)await run('Legacy star total '+['Fox','Owl','Otter'][slot],async()=>{let[w,d]=await load('index.html',{learner:slot});const key=w.MathQuizBuddyRewardStore.create(localStorage,true).key,profiles=[0,1,2].map(()=>({credits:[],owned:['plain'],equipped:'plain'}));profiles[slot]={credits:w.MathQuizBuddyRewardData.credits().slice(0,20),owned:w.MathQuizBuddyRewardData.looks.slice(0,6).map(l=>l.id),equipped:'space'};localStorage.setItem(key,JSON.stringify({version:1,profiles}));[w,d]=await load('index.html',{learner:slot});A(w.MathQuizBuddy.view().balance===20,'all previously earned stars displayed, including spent stars');A(w.MathQuizBuddy.view().owned.length===6&&w.MathQuizBuddy.view().equipped==='space','old ownership and equipped outfit preserved');d.querySelector('#home-badges').click();d.querySelector('button[data-buddy-look="wizard"]').click();A(w.MathQuizBuddy.view().balance===20,'unlock does not spend restored total');A(JSON.parse(localStorage.getItem(key)).version===2,'new format guards against old spending clients');[w,d]=await load('index.html',{learner:slot,year:6});A(w.MathQuizBuddy.view().owned.length===7&&w.MathQuizBuddy.view().equipped==='wizard'&&w.MathQuizBuddy.view().balance===20,'new format reload keeps all old and new unlocks');});
for(const width of [320,360,1024])await run('Wardrobe width '+width,async()=>{f.style.width=width+'px';const[w,d]=await load('index.html',{year:2});d.querySelector('#home-badges').click();const panel=d.querySelector('#buddy-panel');A(panel.open,'open');A(panel.scrollWidth<=panel.clientWidth+1,'panel width');A(d.documentElement.scrollWidth<=w.innerWidth+1,'page width');panel.scrollTop=panel.scrollHeight;const close=panel.querySelector('[data-buddy-close]').getBoundingClientRect(),bounds=panel.getBoundingClientRect();A(close.top>=bounds.top&&close.bottom<=bounds.bottom,'Close remains visible while scrolling');panel.querySelector('[data-buddy-close]').click();A(!panel.open,'close');f.style.width='360px';});
await run('Blocked buddy saving',async()=>{const[w,d]=await load('index.html',{buddyStorage:'off'});d.querySelector('#home-badges').click();A(!w.MathQuizBuddy.view().available,'honest unavailable');A([...d.querySelectorAll('button[data-buddy-look]')].every(b=>b.disabled),'no pretend purchases');A(d.querySelector('#home-start').getAttribute('href'),'learning still available');});
await run('Test mode requires explicit reward opt-in',async()=>{const[w,d]=await load('index.html',{buddyTest:0});const before=localStorage.getItem('mathquiz-buddy-rewards-test-v1');const v=w.MathQuizBuddy.sync({view:fixture(w),notify:true});A(v.skipped,'skip');A(localStorage.getItem('mathquiz-buddy-rewards-test-v1')===before,'no test wallet write');});
for(const file of ['p1-review.html','p6-review.html','p2-investigate.html','p2-skill-levels.html','progress.html'])await run('Buddy surface '+file,async()=>{const[w,d]=await load(file,{year:6,lang:'zh',badgeTest:1});const button=d.querySelector('[data-buddy-bound]');A(button,'one optional buddy entry');button.click();A(d.querySelector('#buddy-panel')?.open,'shared panel');A(d.querySelector('#buddy-title').textContent==='我的伙伴','translated');d.querySelector('[data-buddy-close]').click();});
for (const lang of ['en','zh']) await run('Buddy guide and triangle challenge '+lang, async () => {
 const [w,d]=await load('p3-learn.html',{year:3,path:'triangles',lesson:'p3-trianglesides',stage:'learn',lang});
 const body=d.querySelector('.mq-example-body'),guide=body.querySelector('.buddy-guide');
 const [advance,all]=guide.querySelectorAll('button'),status=guide.querySelector('[role="status"]');
 const answer=body.querySelector('.mq-example-answer'),beforeGuide=snap(localStorage);
 const challenge=body.querySelector('.buddy-guide-challenge');
 A(advance.textContent===(lang==='en'?'Learn with Owl':'和貓頭鷹一起學'),'named and localized');
 A(answer.getClientRects().length&&challenge.hidden,'normal example initially visible');
 advance.click();
 A(body.querySelector('ol li').getClientRects().length&&!answer.getClientRects().length,'first step shown before the answer');
 A(status.textContent.includes(lang==='en'?'Step 1':'第1步'),'step announced');
 for(let i=0;i<body.querySelectorAll('ol li').length;i++)advance.click();
 A(answer.getClientRects().length&&!challenge.hidden,'answer and optional challenge reached');
 challenge.open=true;
 const [wrong,right]=challenge.querySelectorAll('button');
 wrong.click();
 const feedback=challenge.querySelector('[role="status"]');
 A(feedback.textContent.includes(lang==='en'?'Try another':'再試'),'another attempt encouraged');
 right.click();
 A(feedback.textContent.includes(lang==='en'?'both names fit':'兩個名稱都合適'),'misconception explained');
 const afterChallenge=snap(localStorage);
 delete afterChallenge[w.MathQuizBuddyRewardStore.create(localStorage,true).key];
 delete beforeGuide[w.MathQuizBuddyRewardStore.create(localStorage,true).key];
 A(JSON.stringify(afterChallenge)===JSON.stringify(beforeGuide)&&w.MathQuizBuddy.view().earned===1,'only the buddy wallet changes');
 advance.click();
 all.click();
 A(answer.getClientRects().length&&d.activeElement===advance,'all steps can be restored with keyboard focus');
 advance.click();
 const setting=d.querySelector('.buddy-setting select');
 setting.value='off';
 setting.dispatchEvent(new w.Event('change'));
 A(guide.hidden&&challenge.hidden&&answer.getClientRects().length,'No buddy restores the whole example');
});
await run('Practice help and high five', async () => {
 const [w,d]=await load('p6-learn.html',{year:6,path:'circlearea',lesson:'p6-radiusarea',stage:'easy'});
 d.querySelector('.mq-pager-bottom button:last-child').click();
 d.querySelector('.buddy-turn-hint').click();
 A(d.activeElement.closest('[data-focus-index="1"]')&&d.activeElement.parentElement.open,'buddy opens the current question hint');
 w.MathQuizBuddy.sync({view:fixture(w,1),notify:true});
 await until(()=>d.querySelector('.buddy-earned button'),'star celebration');
 A(d.querySelector('.buddy-earned svg[data-buddy-pose="standing"]'),'the celebration shows a full-body buddy');
 A(!d.querySelector('.buddy-turn [data-buddy-pose]'),'practice help uses a face portrait');
 const button=d.querySelector('.buddy-earned button');
 button.focus();
 button.click();
 A(d.activeElement===button&&button.getAttribute('aria-disabled')==='true','high five keeps focus');
 A(d.querySelector('.buddy-earned svg[data-buddy-pose="wave"] .buddy-wave-arm'),'high five raises a paw or wing');
 A(d.querySelector('.buddy-earned').textContent.includes('Nice teamwork! +1')&&w.MathQuizBuddy.view().earned===1,'high five celebrates the one earned star');
});
await run('New badge can be pinned from a Panda celebration',async()=>{
 const [w,d]=await load('p3-learn.html',{year:3,path:'numbers',lesson:'p3-tenthousand',stage:'together',learner:4,lang:'zh',badgeTest:1});
 for(const q of w.MathQuizP3Learn.lesson.together){
  fill(w,d.querySelector('form[data-question="'+q.id+'"]'),q);
  await tick();
 }
 await until(()=>d.querySelector('.buddy-new-badge[data-badge="try-together"]'),'badge in celebration');
 A(!d.querySelector('.badge-toast.is-on'),'the celebration covers the badge once');
 const button=d.querySelector('.buddy-new-badge[data-badge="try-together"] button');
 button.focus();
 button.click();
 A(d.activeElement===button&&button.getAttribute('aria-disabled')==='true','pinning preserves focus and shows the worn state');
 A(d.querySelector('.buddy-reward-portrait [data-buddy-pin="try-together"]'),'Panda wears the badge immediately');
 d.querySelector('.buddy-earned > button').click();
 A(d.querySelector('.buddy-reward-portrait [data-buddy-pose="wave"] [data-buddy-pin="try-together"]'),'the badge stays on during the high five');
 A(localStorage.getItem('mathquiz-buddy-pin-test-v1-4')==='try-together','Panda keeps the badge after leaving');
 A(!localStorage.getItem('mathquiz-buddy-pin-test-v1-5'),'other buddies keep their own pin choice');
 A(w.MathQuizBuddy.view().earned===1,'pinning keeps stars unchanged');
});
await run('P2 badge action follows the finish link',async()=>{
 let [w,d]=await load('p2-learn.html',{year:2,path:'arithmetic',lesson:'p2-carry',stage:'together',learner:5,badgeTest:1});
 for(const q of w.MathQuizP2.data.lessons.find(l=>l.id==='p2-carry').together){
  fill(w,d.querySelector('form[data-answer="'+q.id+'"]'),q);
  await tick();
 }
 const previous=d;
 d.querySelector('[data-finish="together"]').click();
 await until(()=>f.contentDocument!==previous&&f.contentDocument.querySelector('.buddy-new-badge[data-badge="try-together"] button'),'badge action after P2 finish');
 [w,d]=[f.contentWindow,f.contentDocument];
 d.querySelector('.buddy-new-badge[data-badge="try-together"] button').click();
 A(d.querySelector('.buddy-reward-portrait [data-graphic="tortoise"] [data-buddy-pin="try-together"]'),'handoff badge attaches to Tortoise');
 A(!d.querySelector('.badge-toast.is-on')&&w.MathQuizBuddy.view().earned===1,'only the inline badge and one star are shown');
});
await run('Badge-only celebration and No buddy fallback',async()=>{
 let [w,d]=await load('p3-learn.html',{year:3,path:'numbers',lesson:'p3-tenthousand',stage:'learn',badgeTest:1});
 localStorage.setItem('mathquiz-learning-test-v1-shared',JSON.stringify({version:1,profiles:[{inquiries:{first:{tried:true}}}]}));
 w.MathQuizBadges.sync({recordDay:true});
 await until(()=>d.querySelector('.buddy-new-badge[data-badge="inquiry-starter"]'),'badge-only celebration');
 A(!d.querySelector('.buddy-earned').textContent.includes('+0')&&w.MathQuizBuddy.view().earned===0,'no star is implied by a badge-only reward');
 localStorage.removeItem('mathquiz-badges-test-v1-shared');
 localStorage.setItem('mathquiz-buddy-visible-test-v1-1','off');
 [w,d]=await load('p3-learn.html',{year:3,path:'numbers',lesson:'p3-tenthousand',stage:'learn',badgeTest:1});
 w.MathQuizBadges.sync({recordDay:true});
 await until(()=>d.querySelector('.badge-toast.is-on'),'quiet badge still uses the normal toast');
 A(!d.querySelector('.buddy-earned'),'No buddy hides buddy pin offers');
});
await run('Quiet study saves per pupil and keeps native rewards', async () => {
 const params={year:2,learner:0,path:'arithmetic',lesson:'p2-carry',stage:'together'};
 let [w,d]=await load('p2-learn.html',params);
 const setting=()=>d.querySelector('.buddy-setting select');
 const choose=value=>{
  setting().value=value;
  setting().dispatchEvent(new w.Event('change'));
 };
 A(setting()?.value==='on','buddy visible by default');
 A(setting().options[1].textContent==='No buddy','explicit No buddy option');
 choose('off');
 A(d.body.hasAttribute('data-buddy-quiet')&&d.querySelector('.buddy-turn').hidden,'buddy is hidden');
 for(const q of w.MathQuizP2.data.lessons.find(l=>l.id==='p2-carry').together){
  fill(w,d.querySelector(`form[data-answer="${q.id}"]`),q);
  await tick();
 }
 const previous=d;
 d.querySelector('[data-finish="together"]').click();
 await until(()=>f.contentDocument!==previous&&f.contentWindow.MathQuizBuddy?.view().earned===1,'quiet native reward');
 [w,d]=[f.contentWindow,f.contentDocument];
 await until(()=>setting()?.value==='off','quiet setting persists after navigation');
 A(!d.querySelector('.buddy-earned'),'quiet completion shows no buddy celebration');
 [w,d]=await load('p2-learn.html',{...params,learner:1});
 A(setting()?.value==='on'&&!d.body.hasAttribute('data-buddy-quiet'),'another pupil still has a visible buddy');
 A(w.MathQuizBuddy.view().earned===1,'another buddy shows the shared star total');
 [w,d]=await load('progress.html',{year:1,learner:0,badgeTest:1});
 A(setting()?.value==='off'&&d.querySelector('.badge-kicker').textContent==='Pupil 1','badge collection keeps the profile in No buddy mode');
 choose('on');
 A(d.querySelector('.badge-kicker').textContent==='Fox','bringing the buddy back preserves the profile');
 A(w.MathQuizBuddy.view().earned===1,'turning the buddy back on preserves stars');
 [w,d]=await load('index.html',{year:1,learner:0,lang:'zh'});
 d.querySelector('.buddy-home-portrait').click();
 const homeChoice=d.querySelector('#buddy-home-choice');
 A(homeChoice?.value==='0'&&homeChoice.querySelector('option[value=off]').textContent==='不用學習伙伴','home offers the choice in Traditional Chinese');
});
await run('Home portrait switches profiles and manages No buddy',async()=>{
 let [w,d]=await load('index.html',{year:3,learner:3});
 const button=()=>d.querySelector('.buddy-home-portrait');
 const panel=()=>d.querySelector('#buddy-panel');
 const choose=value=>{
  const select=panel().querySelector('#buddy-home-choice');
  select.value=value;
  select.dispatchEvent(new w.Event('change'));
 };
 A(!d.querySelector('.mq-home-hero .buddy-setting'),'the hero shows no duplicate settings');
 w.MathQuizBuddy.sync({view:fixture(w,2)});
 button().click();
 A(panel().querySelector('#buddy-home-choice').value==='3','portrait opens the current buddy');
 choose('1');
 A(d.querySelector('#home-learner').value==='1'&&w.MathQuizBuddy.view().earned===2,'switching keeps the shared stars');
 A(new URL(d.querySelector('#home-start').href).searchParams.get('learner')==='1','Start follows the chosen profile');
 A(panel().querySelector('.buddy-portrait [data-graphic="owl"]')&&d.activeElement.id==='buddy-home-choice','wardrobe and focus follow the switch');
 choose('3');
 A(w.MathQuizBuddy.view().earned===2,'original stars are still in the original profile');
 choose('off');
 A(d.body.hasAttribute('data-buddy-quiet')&&!button().querySelector('svg')&&!panel().querySelector('.buddy-looks'),'quiet mode removes buddy artwork');
 panel().querySelector('[data-buddy-close]').click();
 A(d.activeElement===button()&&d.querySelector('#home-badges').textContent==='My badges','quiet mode keeps keyboard access and badges');
 [w,d]=await load('index.html',{year:3,learner:3});
 A(button().textContent==='Choose a buddy','quiet preference and return control survive reload');
 button().click();
 choose('3');
 A(button().querySelector('[data-graphic="platypus"]')&&w.MathQuizBuddy.view().earned===2,'choosing the same buddy restores its appearance and stars');
});
await run('Home challenge credits the buddy wardrobe', async () => {
 let [w,d]=await load('index.html',{year:3,learner:2,lang:'zh'});
 await until(()=>d.querySelector('.buddy-home-challenge'),'grade questions loaded');
 w.MathQuizBuddy.sync({view:fixture(w,2),notify:false});
 d.querySelector('.buddy-home-portrait').click();
 d.querySelector('button[data-buddy-look="scarf"]').click();
 const panel=d.querySelector('#buddy-panel'),bonus=d.querySelector('.buddy-home-challenge');
 A(!panel.querySelector('.buddy-bonus'),'wardrobe has no challenge');
 panel.querySelector('[data-buddy-close]').click();
 A(!bonus.open&&bonus.previousElementSibling.matches('.mq-home-hero')&&bonus.nextElementSibling.matches('.mq-home-topic-choice'),'compact row between the hero and topics');
 bonus.open=true;
 const [wrong,,right]=bonus.querySelectorAll('button');
 A(bonus.querySelector('summary').textContent.includes('+1 ★'),'star offer visible');
 wrong.click();
 A(w.MathQuizBuddy.view().earned===2,'incorrect answer earns nothing');
 right.focus();
 right.click();
 const feedback=bonus.querySelector('[role="status"]');
 A(feedback.textContent.includes('+1 ★')&&feedback.textContent.includes('60 和 12'),'star and explanation announced');
 A(bonus.open&&d.activeElement===right,'answer keeps the challenge open and focused');
 right.click();
 A(w.MathQuizBuddy.view().earned===3,'repeated answer earns nothing');
 await until(()=>d.querySelector('#home-badges').textContent.includes('★ 3'),'home star total updates');
 bonus.open=false;
 await until(()=>bonus.querySelector('p').textContent.includes('29'),'closed challenge resumes at the next unanswered question');
 d.querySelector('.buddy-home-portrait').click();
 A(panel.querySelector('.buddy-wallet strong').textContent==='3','wallet includes the new star');
 A(!panel.querySelector('button[data-buddy-look="explorer"]').disabled,'newly affordable outfit is available');
 const card=panel.querySelector('.buddy-share');
 A(card.querySelector('.buddy-milestone-card').textContent.includes('我獲得了 3 粒星星'),'milestone has the new total');
 const portrait=card.querySelector('svg');
 A(portrait.dataset.graphic==='otter'&&portrait.dataset.buddyLook==='scarf','milestone has the equipped buddy');
 card.open=true;
 await until(()=>!card.querySelector('button').disabled,'card ready to save');
 [w,d]=await load('index.html',{year:3,learner:8,lang:'en'});
 await until(()=>d.querySelector('.buddy-home-challenge'),'grade questions reloaded');
 const resumed=d.querySelector('.buddy-home-challenge');
 A(resumed.querySelector('p').textContent.includes('29'),'same question credited in both languages and buddies');
 A(w.MathQuizBuddy.view().earned===3,'switching buddy and reloading keeps the star');
});
for (const year of [1,2,3,4,5,6]) {
 await run('Complete and replay the buddy set for P'+year, async ()=>{
  const lang=year%2?'en':'zh';
  let [w,d]=await load('index.html',{year,lang});
  await until(()=>d.querySelector('.buddy-home-challenge'),'grade questions loaded');
  const all=w.MathQuizBuddyRewardData.challenges;
  const bank=w.MathQuizBuddyLessonQuestions[year].questions;
  const questions=[...Object.values(all).filter(q=>q.lesson?.[0]===year),...Object.values(bank)];
  const ids=C[year].flatMap(topic=>topic.lessons.map(lesson=>lesson.id));
  A(questions.length===ids.length&&ids.every(id=>questions.some(q=>q.lesson[1]===id)),'one question for every lesson in this grade');
  const challenge=d.querySelector('.buddy-home-challenge');
  challenge.open=true;
  const prompt=challenge.querySelector('.buddy-challenge-prompt');
  const options=challenge.querySelector('.buddy-bonus-options');
  const actions=challenge.querySelector('.buddy-bonus-navigation');
  const advance=actions.querySelector('button');
  const help=challenge.querySelector('.buddy-lesson-help');
  for(const [i,question] of questions.entries()){
   const [targetYear,targetLesson]=question.lesson;
   const topic=C[targetYear].find(t=>t.lessons.some(l=>l.id===targetLesson));
   A(prompt.textContent===question.claim[lang==='zh'?1:0]&&actions.hidden&&help.hidden,'question shown with its answer choices');
   options.children[(question.answer+1)%options.children.length].click();
   const link=new URL(help.href);
   A(!help.hidden&&link.pathname.endsWith(year===1?'/learn.html':`/p${year}-learn.html`),'help opens the right lesson page');
   A(link.searchParams.get('path')===topic.id&&link.searchParams.get('lesson')===targetLesson&&link.searchParams.get('stage')==='learn','help points to the worked example');
   A(link.searchParams.get('learner')==='1'&&link.searchParams.get('lang')===lang&&link.searchParams.get('learnTest')==='1','help preserves context');
   A(w.MathQuizBuddy.view().earned===i,'wrong answers earn no stars');
   options.children[question.answer].click();
   A(!actions.hidden&&help.hidden&&w.MathQuizBuddy.view().earned===i+1,'correct answer earns one star and enables advancement');
   advance.click();
   A(d.activeElement===prompt,'navigation focuses the new prompt');
  }
  A(options.hidden&&challenge.querySelector('summary').textContent.includes(lang==='zh'?'已獲得全部星星':'All stars earned'),'completed set offers replay');
  advance.click();
  options.children[questions[0].answer].click();
  A(w.MathQuizBuddy.view().earned===questions.length,'review never doubles a star');
  [w,d]=await load('index.html',{year,lang,learner:8});
  await until(()=>d.querySelector('.buddy-home-challenge'),'reloaded grade questions');
  A(d.querySelector('.buddy-home-challenge summary').textContent.includes(lang==='zh'?'已獲得全部星星':'All stars earned'),'completion survives reload and buddy switches');
 });
}
await run('Pin one earned badge across buddy surfaces', async () => {
 let [w,d]=await load('index.html',{year:1,learner:1,badgeTest:1});
 const badges=w.MathQuizBadgeStore;
 const profiles=Array.from({length:3},()=>badges.emptyProfile());
 profiles[1].earned={'first-steps':{at:'2026-12-06',source:'practice'},'try-together':{at:'2026-12-06',source:'together'}};
 localStorage.setItem(badges.testKey(badges.key,true),JSON.stringify({version:1,active:1,profiles}));
 [w,d]=await load('progress.html',{year:1,learner:1,badgeTest:1});
 const pin=(id)=>d.querySelector(`[data-badge="${id}"] .buddy-pin-button`);
 A(d.querySelectorAll('.buddy-pin-button').length===2,'only earned badge cards can pin');
 pin('first-steps').click();
 A(d.querySelector('.badge-avatar [data-buddy-pin="first-steps"]'),'pin appears on the collection portrait');
 pin('try-together').click();
 A(pin('first-steps').dataset.pinned==='false','earlier badge stays in collection');
 A(d.querySelectorAll('.badge-avatar [data-buddy-pin]').length===1,'one badge can be worn');
 [w,d]=await load('index.html',{year:1,learner:1,badgeTest:1});
 A(d.querySelector('.buddy-home-portrait [data-buddy-pin="try-together"]'),'home carries the selected badge');
 w.MathQuizBuddy.sync({view:fixture(w,2),notify:false});
 d.querySelector('.buddy-home-portrait').click();
 const panel=d.querySelector('#buddy-panel');
 panel.querySelector('button[data-buddy-look="scarf"]').click();
 A(panel.querySelector('.buddy-portrait svg[data-buddy-look="scarf"][data-buddy-pose="standing"] [data-buddy-pin="try-together"]'),'full-body outfit retains the pin');
 A(panel.querySelectorAll('.buddy-look-art [data-buddy-body="owl"]').length===58,'all outfits preview the full body');
 A(!d.querySelector('.buddy-home-portrait [data-buddy-pose]'),'home uses a face portrait');
 A(panel.querySelector('.buddy-milestone-card [data-buddy-pin="try-together"]'),'share card includes worn badge');
 const select=panel.querySelector('#buddy-pin-select');
 select.value='first-steps';
 select.dispatchEvent(new w.Event('change'));
 A(panel.querySelector('.buddy-portrait [data-buddy-pin="first-steps"]'),'wardrobe can change the pin');
 A(w.MathQuizBuddy.view().earned===2,'no stars spent pinning a badge');
 [w,d]=await load('index.html',{year:1,learner:0,badgeTest:1});
 A(!d.querySelector('.buddy-home-portrait [data-buddy-pin]'),'other pupil does not wear the badge');
 [w,d]=await load('progress.html',{year:1,learner:1,badgeTest:1});
 pin('first-steps').click();
 A(!d.querySelector('.badge-avatar [data-buddy-pin]'),'tapping a worn badge removes it');
 pin('try-together').click();
 d.querySelector('#badge-reset-confirm').checked=true;
 d.querySelector('#badge-reset').click();
 await until(()=>!d.querySelector('.badge-avatar [data-buddy-pin]'),'reset removes pin');
 A(!d.querySelector('.buddy-pin-button'),'reset clears earned card actions');
 A(localStorage.getItem('mathquiz-buddy-pin-test-v1-1')===null,'reset clears saved pin preference');
});
}finally{undirty();f.remove();for(const s of [localStorage,sessionStorage]){const previous=s===localStorage?before:sessionBefore;for(const k of Object.keys(s).filter(test))if(!(k in previous))s.removeItem(k);for(const[k,v]of Object.entries(previous))if(test(k))s.setItem(k,v);}const after=snap(localStorage),sessionAfter=snap(sessionStorage);R.normalUnchanged=Object.keys({...before,...after}).filter(k=>!test(k)).every(k=>before[k]===after[k]);R.restored=Object.keys({...before,...after}).filter(test).every(k=>before[k]===after[k])&&Object.keys({...sessionBefore,...sessionAfter}).filter(test).every(k=>sessionBefore[k]===sessionAfter[k]);R.done=true;document.querySelector('#summary').textContent=R.cases.length+' cases; '+R.cases.filter(x=>!x.pass).length+' failed; restored '+R.restored;}
})();
