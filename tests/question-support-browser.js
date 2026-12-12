(async()=>{'use strict';
const R=window.questionSupportResult={done:false,cases:[]},C=window.MathQuizLearnerCatalog,A=(ok,m)=>{if(!ok)throw Error(m);},p=new URLSearchParams(location.search),only=p.getAll('case'),live=p.get('scope')==='selected',allLessons=p.get('scope')==='all',before=Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)])),f=document.createElement('iframe');f.title='Worked example review';f.width='375';f.height='900';document.querySelector('#frames').append(f);for(const k of Object.keys(localStorage))if(k.startsWith('mathquiz')&&k.includes('test'))localStorage.removeItem(k);
function undirty(){try{for(const e of f.contentDocument.querySelectorAll('input,textarea,select')){e.defaultValue=e.value;if(e.type==='checkbox')e.defaultChecked=e.checked;if(e.options)for(const o of e.options)o.defaultSelected=o.selected;}}catch(e){}}
async function load(g,t,l,stage='easy',lang='en'){
 undirty();const u=new URL('../'+(g===1?'learn.html':`p${g}-learn.html`),location.href);u.search=new URLSearchParams({path:t.id,lesson:l.id,stage:g===1&&stage==='easy'?'practice':g===1&&stage==='check'?'quiz':stage,level:'easy',lang,learner:'2',learnTest:'1',badgeTest:'1'});
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>{clearInterval(poll);reject(Error('Page timeout: '+u));},25000),poll=setInterval(()=>{try{const w=f.contentWindow,d=w.document;if(w.location.href===u.href&&d.querySelector('[data-topic-ready]')&&(stage==='check'||d.querySelector('.mq-worked-example'))){clearTimeout(timer);clearInterval(poll);resolve();}}catch(e){}},35);f.src=u.href;});
 return [f.contentWindow,f.contentDocument];
}
async function test(name,fn){if(only.length&&!only.includes(name))return;try{await fn();R.cases.push({name,pass:true});}catch(e){R.cases.push({name,pass:false,error:e.message});}document.querySelector('#summary').textContent=R.cases.length+' cases; '+R.cases.filter(x=>!x.pass).length+' failed';}
function check(w,d,lang){const e=d.querySelector('.mq-worked-example'),q=d.querySelector('.mq-focus-card:not([hidden])');A(e?.open,'example open before first question');A(e.querySelector('ol li')?.textContent.trim(),'worked explanation');A(e.querySelector('.mq-example-answer')?.textContent.trim(),'readable answer');A(!/undefined|\[object Object\]|NaN/.test(e.textContent),'valid example content');A(!e.querySelector('input,select,textarea,button:not([type=button]),form'),'example has no marking controls');A(!!(e.compareDocumentPosition(q||d.querySelector('.learn-teaching,.model'))&w.Node.DOCUMENT_POSITION_FOLLOWING),'example before pupil work');if(new URL(w.location.href).searchParams.get('stage')!=='learn'){A(d.querySelector('.mq-your-turn')?.textContent===(lang==='zh'?'輪到你了':'Your turn'),'localised handoff');A(e.querySelector('.mq-try-now')&&q?.querySelector('.mq-return-example'),'two-way example access');}A(d.documentElement.scrollWidth<=w.innerWidth+1,'no phone-width overflow');const ids=[...d.querySelectorAll('[id]')].map(n=>n.id);A(new Set(ids).size===ids.length,'no duplicate diagram/control IDs');}
try{
 for(const g of [1,2,3,4,5,6])for(const t of live?[C[g][0],C[g].at(-1)]:C[g])for(const l of allLessons?t.lessons:[t.lessons[0]])await test(`P${g} ${t.id} ${l.id} easy en`,async()=>{const[w,d]=await load(g,t,l);check(w,d,'en');A(d.querySelector('.mq-answer-help'),'plain answer instructions');});
 for(const g of [1,2,3,4,5,6])for(const stage of ['learn','together','easy'])await test(`P${g} ${stage} zh`,async()=>{const[w,d]=await load(g,C[g][0],C[g][0].lessons[0],stage,'zh');check(w,d,'zh');});
 for(const g of [1,2,3,4,5,6])await test(`P${g} separate check`,async()=>{const[w,d]=await load(g,C[g][0],C[g][0].lessons[0],'check');A(!d.querySelector('.mq-worked-example'),'separate check has no worked answers');A(d.querySelector('input,select'),'native check remains available');});
 for(const g of [1,2,3,4,5,6])await test(`P${g} native saving`,async()=>{const t=C[g][0],[w,d]=await load(g,t,t.lessons[0]);const api=g===1?null:g===2?w.MathQuizP2:w['MathQuizP'+g+'Learn'],data=g===1?w.MathQuizLearnData:g===2?w.MathQuizP2.data:w['MathQuizP'+g+'Data'],lesson=g===1?data.allLessons.find(l=>l.id===t.lessons[0].id):data.lessons[0],qs=g===1?data.practice(lesson.id,'easy'):g===2?lesson.practice.easy:lesson.easy,q=qs[0],form=g===1?d.querySelector('#practice-form'):g===2?d.querySelector('form[data-answer]'):d.querySelector('form[data-question]');A(form,'native answer form');const ex=d.querySelector('.mq-worked-example');ex.open=false;await new Promise(r=>setTimeout(r,20));
 if(g===1){qs.forEach((q,i)=>{form.elements['a'+i].value=q.answer;});form.dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));A(d.querySelector('#form-message').textContent.includes('finished'),'P1 native completion');}
 else{const parts=String(q.answer).split(','),fields=[...form.querySelectorAll('input[name="part"]')];if(fields.length)fields.forEach((e,i)=>e.value=parts[i]);else form.querySelector('[name="answer"]').value=q.answer;form.dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));A(g===2?api.store.profile.answers[q.id]===String(q.answer):api.store.state.attempts[q.id]?.first.answer===String(q.answer),'saved by native store');await new Promise(r=>setTimeout(r,30));A(!d.querySelector('.mq-worked-example').open,'example remains closed after checking');}
 });
 // Run the changed lessons at a narrower width as well as the full English pass.
 if(allLessons||p.get('scope')==='flow'){
  f.width='335';
  const changed=new Set('solidexplore countsteps order20 pair20 split18 swapjoin zeromoves p2-compare p2-basenames p2-onemetre p2-measuretools p2-bodyruler p2-metreestimate p2-chartparts p2-buildcharts p2-linedistance p2-makequads p2-cardinal p2-northarrow p4-coversurface p4-comparethroughthird p4-squareunits p4-rectanglearea p4-spotrhombus p4-allshapenames p4-shapeclaims p4-cutcorners p4-repairfitting p4-eightpoints p4-fromaplace p4-reversedirection p4-turnthemap p4-usecompass p2-sequence p2-factuse p2-lengthdistance p2-readrows p2-readcolumns p2-thousand p2-readfour p2-crossfour p2-largegroups p2-countmoney p2-smallexchange p2-largemoney p2-subhundreds p2-subzeros p2-mixedsteps p2-eventstories p2-moneychange p2-share p2-group p2-remainders p2-divcheck p2-divzeroone p2-divstories p2-readminutes p2-digitaltime p2-finishingtime p2-elapsedminutes p2-monthlengths p2-commonleap p2-eventdays p2-eventdates'.split(' '));
  for(const g of [1,2,4])for(const t of C[g])for(const l of t.lessons)if(changed.has(l.id)){
   await test('Narrow zh '+l.id,async()=>{
    const [w,d]=await load(g,t,l,'easy','zh');check(w,d,'zh');
    const ex=d.querySelector('.mq-worked-example');
    A(ex.querySelectorAll('.mq-example-steps li').length>=2,'two or more concrete steps');
    A(ex.querySelector('.mq-try-now').textContent.includes('試一試'),'Chinese shortcut');
    const q=d.querySelector('.mq-focus-card:not([hidden])');
    ex.querySelector('.mq-try-now').click();
    A(q.contains(d.activeElement),'jump to actual question');
    q.querySelector('.mq-return-example').click();
    A(ex.open&&ex.contains(d.activeElement),'back to example');
   });
  }
  for(const g of [1,2,3,4,5,6])await test('Return to question P'+g,async()=>{
   const t=C[g][0],l=t.lessons[0];
   let [w,d]=await load(g,t,l,'easy','en');
   const next=()=>d.querySelector('.mq-pager-bottom button:last-child').click();
   const active=()=>d.querySelector('.mq-focus-card:not([hidden])');
   if(g===1)A(active().innerText.includes('Next question')&&!active().innerText.includes('Check answer'),'correct P1 next prompt');
   next();
   A(active().dataset.focusIndex==='1','moved to question two');
   [w,d]=await load(g,t,l,'easy','zh');
   A(active().dataset.focusIndex==='1','second question restored in Chinese');
   if(g===1){
    next();
    A(active().innerText.includes('核對全部答案'),'P1 final prompt');
   }
   const normal=g===1?'together':'normal';
   [w,d]=await load(g,t,l,normal,'en');
   A(active().dataset.focusIndex==='0','separate stage');
  });
  await test('P2 progressive exchanges',async()=>{
   const t=C[2].find(t=>t.id==='change'),l=t.lessons.find(l=>l.id==='p2-subzeros');
   const [w,d]=await load(2,t,l);
   const board=d.querySelector('.mq-exchange');
   const digits=i=>[...board.tBodies[0].rows[i].cells].slice(1).map(n=>n.textContent).join(',');
   const advance=()=>d.querySelector('.buddy-guide button:nth-of-type(2)').click();
   A(digits(0)==='5,0,0'&&digits(2)==='?,?,?','start');
   advance();A(digits(0)==='4,10,0','hundreds');
   advance();A(digits(0)==='4,9,10','tens');
   advance();A(digits(2)==='?,?,2','ones');
   advance();A(digits(2)==='?,3,2','tens result');
   advance();A(digits(2)==='2,3,2'&&d.querySelector('.mq-example-answer').offsetHeight,'answer and check');
   d.querySelector('.buddy-guide button').click();A(digits(2)==='?,3,2','previous step');
  });
 }
}finally{undirty();f.src='about:blank';const testKey=k=>k.startsWith('mathquiz')&&k.includes('test');for(const k of Object.keys(localStorage).filter(testKey))if(!(k in before))localStorage.removeItem(k);for(const[k,v]of Object.entries(before))if(testKey(k))localStorage.setItem(k,v);const after=Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)]));R.normalUnchanged=Object.keys({...before,...after}).filter(k=>!testKey(k)).every(k=>before[k]===after[k]);R.testRestored=Object.keys({...before,...after}).filter(testKey).every(k=>before[k]===after[k]);R.done=true;document.querySelector('#summary').textContent=R.cases.length+' cases; '+R.cases.filter(c=>!c.pass).length+' failed';}
})();
