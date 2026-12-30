/* Temporary working paper. Never write drawings to pupil records or storage. */
(()=>{
'use strict';
const T=(a,b)=>zh?b:a;
const sheets=new Map(), buttons=new WeakSet();
const icon=(path)=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="'+path+'"/></svg>';
const pencil=icon('M4 16 16 4q2-2 4 0t0 4L8 20l-5 1z M14 6l4 4M4 16l4 4');
const paper=T('Scratch paper','草稿紙');
const panel=document.createElement('dialog');
panel.id='mq-paper';panel.setAttribute('aria-labelledby','paper-title');
panel.innerHTML=`<div class="paper-top"><strong id="paper-title">${pencil}${paper}</strong>
<button type="button" data-tool="close" autofocus aria-label="${T('Close scratch paper','關閉草稿紙')}">${icon('M6 6l12 12M18 6 6 18')}</button></div>
<div class="paper-question" tabindex="0" role="region" aria-label="${T('Question','題目')}"></div>
<div class="paper-tools" role="group" aria-label="${T('Drawing tools','繪畫工具')}"></div>
<div class="paper-pad"><canvas aria-label="${T('Draw here with a finger, pen or mouse','用手指、觸控筆或滑鼠在這裏書寫')}"></canvas>
<span>${T('Write here','在這裏書寫')}</span></div>
<div class="paper-bottom"><small>${T('One sheet per question. Leaving or refreshing clears it.','每題一張。離開或重新載入頁面後會清除。')}</small><button type="button" data-tool="done">${T('Done','完成')} ✓</button></div>`;
document.body.append(panel);
// The prompt, the page underneath it and the Lab are separate selection surfaces.
// Protect all of them for exactly the lifetime of this sheet. Keep native control
// taps and finger scrolling on the question. The drawing pad owns its strokes.
let paperListeners=null;
const paperControl='button,a[href],select,option,input,textarea,[contenteditable="true"]';
function clearPaperSelection(){
 if(!paperListeners)return;
 for(const scope of [window,paperListeners.lab]){
  const selection=scope?.getSelection?.();
  if(selection&&!selection.isCollapsed)selection.removeAllRanges();
 }
}
function blockPaperDefault(e){
 if(!panel.open)return;
 if(e.cancelable)e.preventDefault();
 clearPaperSelection();
}
function paperContact(e){
 if(!panel.open)return;
 clearPaperSelection();
 const path=e.composedPath();
 const inLab=path.includes(paperListeners.lab);
 // Never pass a background link or answer box through the modal backdrop.
 if((inLab||path.includes(panel))&&path.some(el=>el.matches?.(paperControl)))return;
 const pen=e.pointerType==='pen'||Array.from(e.changedTouches||[]).some(t=>t.touchType==='stylus');
 if(e.type==='pointerdown'){
  // Cancelling a pointer's mouse emulation leaves native pan gestures to touch-action.
  if(pen||e.pointerType==='touch')blockPaperDefault(e);
  return;
 }
 // Let fingers pan long questions and the scrollable Lab. Their noninteractive
 // content cannot receive hits, select text or summon a long-press menu.
 if(!pen&&(path.includes(question)||inLab))return;
 blockPaperDefault(e);
}
function stopPaperGuard(){
 if(!paperListeners||panel.open)return;
 const active=paperListeners;
 for(const [target,type,fn] of active.bound)target.removeEventListener(type,fn,true);
 active.lab?.host.removeAttribute('data-paper-guard');
 document.documentElement.removeAttribute('data-mq-paper-open');
 paperListeners=null;
}
function showPaper(){
 if(panel.open)return;
 stopPaperGuard();
 const lab=document.querySelector('[data-mq-paper-lab]')?.shadowRoot;
 const bound=[];
 paperListeners={lab,bound};
 document.documentElement.setAttribute('data-mq-paper-open','');
 lab?.host.setAttribute('data-paper-guard','');
 const listen=(where,type,handler)=>{
  where.addEventListener(type,handler,{capture:true,passive:false});
  bound.push([where,type,handler]);
 };
 for(const scope of [window,lab].filter(Boolean)){
  // A selection inside a shadow root may not bubble out to its host.
  for(const type of ['selectstart','dragstart','contextmenu'])listen(scope,type,blockPaperDefault);
  listen(scope,'selectionchange',clearPaperSelection);
 }
 for(const type of ['pointerdown','touchstart','touchmove'])listen(window,type,paperContact);
 for(const type of ['pointerup','pointercancel','touchend','touchcancel'])listen(window,type,clearPaperSelection);
 // Use an element even when the question has only a plain-text fallback.
 for(const node of [...question.childNodes])if(node.nodeType===Node.TEXT_NODE){
  const text=document.createElement('span');text.textContent=node.data;node.replaceWith(text);
 }
 clearPaperSelection();
 try{panel.showModal()}finally{stopPaperGuard()}
 clearPaperSelection();
}
new MutationObserver(stopPaperGuard).observe(panel,{attributeFilter:['open']});
panel.addEventListener('close',stopPaperGuard);
const canvas=panel.querySelector('canvas'),ctx=canvas.getContext('2d'),question=panel.querySelector('.paper-question');
const bar=panel.querySelector('.paper-tools'),hint=panel.querySelector('.paper-pad span'),tools={};
const ink={blue:'#17457e',red:'#bb364c'};
for(const [key,label,path] of [
 ['blue',T('Blue pen','藍筆')],['red',T('Red pen','紅筆')],
 ['erase',T('Eraser','橡皮擦'),'M3 14 14 3q1-1 2 0l5 5q1 1 0 2L11 20H8l-5-5zM8 9l8 8M10 20h11'],
 ['undo',T('Undo','復原'),'M8 5 3 10l5 5M4 10h10a5 5 0 0 1 0 10h-4'],
 ['redo',T('Redo','重做'),'M16 5l5 5-5 5m4-5H10a5 5 0 0 0 0 10h4'],
 ['clear',T('Clear sheet','清空草稿紙'),'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7']
]){
 const b=document.createElement('button');b.type='button';b.dataset.tool=key;b.title=label;b.setAttribute('aria-label',label);
 b.innerHTML=path?icon(path):pencil;if(ink[key])b.style.color=ink[key];
 bar.append(b);tools[key]=b;
}
const lab=document.createElement('button');lab.type='button';lab.id='paper-lab';lab.textContent=T('🧮 Lab','🧮 工具');
panel.querySelector('.paper-top').insertBefore(lab,panel.querySelector('[data-tool=close]'));
lab.onclick=()=>window.MathQuizLab.open({zh,model:sheet.lab??={},question:question.innerText.trim().slice(0,520)});
let sheet,opener,mode='blue',pointer=null,stroke,scale=1,ratio=1;
function controls(){
 for(const k of ['blue','red','erase'])tools[k].setAttribute('aria-pressed',String(mode===k));
 tools.undo.disabled=!sheet.lines.length;
 tools.redo.disabled=!sheet.future.length;
 tools.clear.disabled=!sheet.lines.length||sheet.lines.at(-1).tool==='clear';
 hint.hidden=!tools.clear.disabled;
}
function segment(line,a,b){
 ctx.globalCompositeOperation=line.tool==='erase'?'destination-out':'source-over';
 ctx.lineWidth=line.width;
 ctx.strokeStyle=ink[line.tool]||'#000';ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x+(a.x===b.x ? .01 : 0),b.y);ctx.stroke();
}
function render(){
 if(!panel.open||!sheet)return;
 const {width,height}=canvas.getBoundingClientRect();
 if(!width||!height)return;
 ratio=Math.min(3,devicePixelRatio||1);
 canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
 const lines=sheet.lines.slice(sheet.lines.findLastIndex(x=>x.tool==='clear')+1);
 let right=0,bottom=0;
 for(const line of lines)for(const p of line.points){right=Math.max(p.x,right);bottom=Math.max(p.y,bottom);}
 fitPaper(lines,width,height,right,bottom);
 ctx.setTransform(scale*ratio,0,0,scale*ratio,offsetX*ratio,offsetY*ratio);
 canvas.parentElement.style.backgroundSize=(28*scale)+'px '+(28*scale)+'px';
 for(const l of lines)l.points.forEach((p,i)=>segment(l,l.points[i-1]||p,p));
 controls();
}
function point(e){
 const r=canvas.getBoundingClientRect();
 return {x:(Math.max(0,Math.min(r.width,e.clientX-r.left))-offsetX)/scale,y:(Math.max(0,Math.min(r.height,e.clientY-r.top))-offsetY)/scale};
}
canvas.onpointerdown=e=>{
 if(pointer!==null||e.button!==0||!panel.open||!sheet)return;
 e.preventDefault();
 // A pointer can be cancelled by the OS before capture succeeds.
 try{canvas.setPointerCapture(e.pointerId)}catch{}
 pointer=e.pointerId;
 const p=point(e);stroke={tool:mode,width:(mode==='erase'?22:2.6)/scale,points:[p]};
 sheet.lines.push(stroke);sheet.future=[];segment(stroke,p,p);controls();
};
function move(e){
 if(e.pointerId!==pointer||!panel.open)return;
 const p=point(e),last=stroke.points.at(-1);
 if(Math.hypot(p.x-last.x,p.y-last.y)<.4)return;
 stroke.points.push(p);segment(stroke,last,p);
}
canvas.onpointermove=e=>{const samples=e.getCoalescedEvents?.();if(samples?.length)samples.forEach(move);else move(e);};
canvas.onpointerup=e=>{move(e);if(e.pointerId===pointer)pointer=null;};
canvas.onlostpointercapture=canvas.onpointercancel=e=>{if(e.pointerId===pointer)pointer=null;};
// Finish a contact even if the browser lost the captured pointer outside the pad.
function releasePaperPointer(e){
 if(e.target!==canvas&&pointer===e.pointerId)pointer=null;
}
window.addEventListener('pointerup',releasePaperPointer,true);
window.addEventListener('pointercancel',releasePaperPointer,true);
window.addEventListener('blur',()=>{pointer=null});
function act(key){
 if(pointer!==null)return;
 if(key==='done'||key==='close'){
  const card=opener?.parentElement;
  panel.close();
  if(card&&!currentSheet){
   // Reveal the answer without opening the phone keyboard or submitting the form.
   const field=[...card.querySelectorAll('input:not([type=hidden]),textarea,select')].find(x=>!x.disabled&&x.getClientRects().length);
   if(field){
    const rect=field.getBoundingClientRect();
    if(rect.bottom>innerHeight-64||rect.top<16)field.scrollIntoView({block:'center',behavior:'instant'});
   }
  }
  return;
 }
 if(tools[key]?.disabled)return;
 if(key==='undo')sheet.future.push(sheet.lines.pop());
 else if(key==='redo')sheet.lines.push(sheet.future.pop());
 else if(key==='clear'){sheet.lines.push({tool:'clear',points:[]});sheet.future=[];mode='blue';}
 else {mode=key;controls();return;}
 render();
}
panel.onclick=e=>{const b=e.target.closest('button[data-tool]');if(b)act(b.dataset.tool);};
panel.onkeydown=e=>{e.stopPropagation();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();act(e.shiftKey?'redo':'undo');}};
panel.onclose=()=>{if(!panel.open&&opener)endSheet();};
window.addEventListener('pagehide',()=>{
 if(panel.open)panel.close();
 resetSheet();sheets.clear();sheet=null;stroke=null;pointer=null;opener=null;canvas.width=1;
});
new ResizeObserver(render).observe(canvas);
function open(card,button,job=null){
 if(panel.open)return;
 startSheet(job);
 const i=card.dataset.focusIndex??[...document.querySelectorAll('fieldset')].indexOf(card);
 const key=job?job.key:[location.pathname,location.search,window.MathQuizLearnerUI?.slot,card.id,card.dataset.questionId,card.dataset.question,i,card.querySelector('.mq-question-text,.prompt,p,legend')?.textContent,document.querySelector('.practice-progress')?.textContent].join('|');
 if(!sheets.has(key))sheets.set(key,{lines:[],future:[]});
 sheet=sheets.get(key);opener=button;mode='blue';
 question.replaceChildren();
 // Copy only the prompt and its figures. Forms and marking remain on the lesson page.
 for(const node of card.children){
  if(node.matches('form,label,input,select,textarea,.feedback,.p2-feedback,.learn-feedback'))break;
  if(node.matches('button,details,small,.mq-answer-help,.mq-answer-error,.buddy-response,.answer-celebration,.mq-previous,.mq-solution,[hidden]'))continue;
  if(!node.matches('legend,h2,h3,p,figure,svg,img,div,table,ul,ol,section'))continue;
  if(node.matches('.solution,.key-explanation,.question-id,.fraction-response,.answer,.answers,.controls,.fields'))continue;
  const copy=node.cloneNode(true);
  copy.querySelectorAll('button,form,input,textarea,select,details,.feedback,.buddy-response,[hidden]').forEach(x=>x.remove());
  copy.removeAttribute('id');
  for(const el of copy.querySelectorAll('[id]')){
   const id=el.id;
   el.id='paper-'+id;
   for(const ref of copy.querySelectorAll('svg *,[href]'))for(const a of ref.attributes){
    if(a.value.includes('url(#'+id+')'))a.value=a.value.replaceAll('url(#'+id+')','url(#paper-'+id+')');
    if(a.value==='#'+id&&a.name.endsWith('href'))a.value='#paper-'+id;
   }
  }
  question.append(copy);
 }
 if(!question.textContent.trim())question.append(T('Question ','第')+(+i+1)+T('','題'));
 showPaper();question.scrollTop=0;
 if(job)showSurface(job.grid.asPicture&&!!job.drawing);
 else render();
}
// A stable question key survives a change of language, but no drawing leaves
// the page. The same shared toolbar operates the squared and picture sheets.
let currentSheet=null,offsetX=0,offsetY=0;
const swapSurface=document.createElement('button');
swapSurface.type='button';
swapSurface.id='paper-picture189';
swapSurface.hidden=true;
lab.before(swapSurface);
const byTool=k=>panel.querySelector('[data-tool='+k+']');
const chooseSheet=k=>{
 if(!sheets.has(k))sheets.set(k,{lines:[],future:[]});
 return sheets.get(k);
};
function setPaperWords(){
 labels12();
 panel.lang=T('en','zh-Hant');
 lab.textContent=T('🧮 Lab','🧮 工具');
 lab.title=T('Open maths tools','開啟數學工具');
 lab.ariaLabel=lab.title;
 panel.querySelector('.paper-pad span').textContent=T('Write here','在這裏書寫');
 byTool('done').textContent=T('Done ✓','完成 ✓');
}
function resetSheet(){
 currentSheet?.overlay?.remove();
 currentSheet=null;
 panel.removeAttribute('data-draw189');
 panel.removeAttribute('data-figure189');
 panel.removeAttribute('data-from189');
 swapSurface.hidden=true;
 offsetX=offsetY=0;
}
function startSheet(job){
 resetSheet();
 setPaperWords();
 pointer=null;stroke=null;
 if(!job)return;
 currentSheet=job;
 job.grid=chooseSheet(job.key);
 panel.dataset.from189=job.source;
 if(job.drawing){
  swapSurface.hidden=false;
  panel.dataset.figure189='1';
  job.overlay=job.drawing.cloneNode(true);
  job.overlay.removeAttribute('id');
  job.overlay.classList.add('paperImage189');
  job.overlay.hidden=true;
  job.overlay.setAttribute('aria-hidden','true');
  canvas.before(job.overlay);
  job.caption=job.drawing.getAttribute('aria-label')||'';
 }
}
// A small mark-making prompt for the wide layout. It describes an action,
 // not an equation, the value of a bar or one of the possible answers.
function pencilTip(kind){
 if(kind==='partyminutes')return T('Label each gap in seconds, then add them.','寫出每小段相隔的秒數，再加起來。');
 if(kind==='partymoon')return T('Colour the pieces to give away on one cake first.','先在一個月餅上塗出要送出的份數。');
 if(kind==='partyfraction'||kind==='partypercent')return T('Find the value of one part. Circle what is left.','先計算一份的數量，再圈出餘下的部分。');
 if(kind?.startsWith('party'))return T('Write a number on each group or part. Mark what you need to find.','在每組或每一部分寫上數量，標示要求的答案。');
 if(kind==="reef198")return T("Start at zero. Label the marks as you count equal jumps.", "由零開始，按相同的跳距標記每一格。");
 if(kind==="tanks198")return T("Write each equal share. Count the blue tanks.", "寫出每一份的數量，再數藍色的水缸。");
 if(kind==="tunnel198")return T("Mark both readings. Measure the gap between them.", "在兩個讀數之間標記相隔的距離。");
 if(kind==="launch198")return T("Label each flight. Join both distances.", "標記每段航程，合起來是多少？");
 if(kind==="spaceClock198")return T("Mark whole hours. Count the extra minutes.", "標記整點，再數餘下的分鐘。");
 if(kind==="stars198")return T("Write the total and cross out the hidden part.", "寫下總數，劃去被遮住的部分。");
 if(kind==="castleKey198")return T("Check each key against the clue.", "把每條鑰匙跟提示逐一核對。");
 if(kind==="crowns198")return T("Cross off the same coins on both sides. Share the rest.", "兩邊劃去相同數目的金幣，再平分剩下的。");
 if(kind==="castleCode198")return T("Start on the right. Undo one step at a time.", "從右邊開始，逐步倒推。");
 if(kind==="stonePath198")return T("Mark the change as you step from stone to stone.", "逐步標記從一塊石頭到下一塊的變化。");
 if(kind==="snowGrid198")return T("Read across first. Then read up.", "先向右讀，再向上讀。");
 if(kind==="iceMeter198")return T("Start at the arrow. Go up one degree at a time.", "從箭嘴開始，每次上升一度。");
 if(kind==="nests198")return T("Compare digits in the same place, starting on the left.", "從左邊起，比較相同數位的數字。");
 if(kind==="fossil198")return T("Mark the two ends of the bone.", "標記骨頭的兩端。");
 if(kind==="tracks198")return T("Cross off the matching parts. Compare what remains.", "劃去相同的部分，比較餘下的部分。");
 if(kind==='hops198')return T('Find how much changes in one hop. Mark the same change above each jump.','算算跳一步相差多少，在每次跳步上方寫上相同的變化。');
 if(kind==='drops198')return T('Mark the drops that should be blue. Leave the gold ones blank.','把藍色的水滴作記號，金色的留空。');
 if(kind==='fish198')return T('Tick off each fish once. Check the value of one block first.','每數一條魚就畫一個記號。先看清楚每格代表多少條魚。');
 if(kind==='mirror198')return T('Start beside the gold line. Copy each tile the same distance across.','由金線旁開始，按相同距離把每一格畫到另一邊。');
 if(kind==='map198')return T('Start at the star. Mark the steps across, then the steps up.','在星星出發，先向右畫，再向上畫。');
 if(kind==='route198')return T('Mark an equal jump for every part of the trip.','每段路程都畫一個相同大小的跳步。');
 if(kind==='ledger198')return T('Add what you saved. Then take away what you spent.','先加上存款，再減去支出。');
 if(kind==='bars198')return T('Mark the whole bar. Which part is missing?','標出整條長棒，還差哪一部分？');
 if(kind==='length198')return T('Draw where you would cut each strip.','畫出每段絲帶的分界線。');
 if(kind==='gameGrid198')return T('Mark the floor. Follow its edges to measure the outside.','畫出地面，沿着邊線量度外圍。');
 if(kind==='oneEach198')return T('Mark the groups. Keep the same amount in each.','標出每一組。各組的數量要相同。');
 if(kind==='bars'||kind==='duo')return T('Find the end of the bar. Draw a line down to the scale.','先找出棒的末端，再向下畫線對準刻度。');
 if(kind==='line')return T('Find the night. Draw a line from its dot to the numbers on the left.','找出那一晚的圓點，向左畫線對準刻度。');
 if(kind==='missingData')return T('Circle the two known counts. Multiply the average by 3 to find the total.','圈出兩個已知數目。把平均數乘以 3，找出總數。');
 if(kind==='pictogram'||kind==='sky')return T('Mark each star as you count. Write the number beside its row.','每數一顆星就點一下，然後在每行旁寫上數目。');
 if(kind==='clock')return T('Trace the short hand in blue and the long hand in red.','用藍色描出短針，再用紅色描出長針。');
 if(kind==='calendar')return T('Circle the date you know. Draw a jump for each day you move.','圈出已知的日期。每移動一天，就畫一個小跳步。');
 if(['metres','millimetres','mass','metreRoute','water','secondsTotal','fracHour'].includes(kind))return T('Underline the units. Change both amounts to the same unit first.','在單位下面畫線，先把兩個數量換成相同的單位。');
 if(['elapsed','shift','legs','breaks'].includes(kind))return T('Mark the start and finish. Count the time in between.','標出開始和結束的時間，數一數相隔多久。');
 if(['tri','rect','gate','rectSide','border','parallel','trapezium','circle','cuboid','tiles','ruler'].includes(kind))return T('Mark the lengths you need. Write their units too.','標出需要的長度，別忘了寫上單位。');
 if(['equiv','fractionRest','fraction','fractionPlus','fractionTake','pieces','strip','stripe','share','fractionShare','pie'].includes(kind))return T('Mark the parts you need in red. Use blue for what is left.','用紅色標記需要的部分，其餘部分用藍色。');
 if(['seats','stems','shells','board','groups','take','join','coins'].includes(kind))return T('Make a dot on each one as you count.','一邊數，一邊在每一件物件上點一點。');
 if(['sequence','shapes','order'].includes(kind))return T('Mark what changes from one place to the next.','標出一個位置到下一個位置的變化。');
 return T('Circle the information you need. Leave a little space for your working.','圈出有用的資料，留一點空間寫下算式。');
}
function showSurface(on){
 const job=currentSheet;
 if(!job||pointer!==null||!panel.open)return;
 const trace=!!on&&!!job.drawing;
 job.tracing=trace;
 if(job.drawing){
  job.grid.asPicture=trace;
  const action=trace?T('Use squared paper','使用方格紙'):T('Draw on the picture','在圖上書寫');
  swapSurface.textContent=trace?T('Grid','方格'):T('Picture','圖畫');
  swapSurface.ariaLabel=swapSurface.title=action;
  job.overlay.style.display=trace?'block':'none';
  job.overlay.hidden=!trace;
  const picture=question.querySelector('svg');
  if(picture)picture.style.display=trace?'none':'block';
  const coach=question.querySelector('.paperTip189')||document.createElement('div');
  coach.className='paperTip189';coach.hidden=!trace;
  if(trace&&!coach.isConnected){
   question.append(coach);
   VillageCoach.showBuddy(coach,null,pencilTip(job.drawing.dataset.picture));
  }
  panel.querySelector('small').textContent=trace?T('Grid keeps a separate drawing. Leaving or reloading clears both.','「方格」另有草稿。離開或重新載入後兩份草稿都會清除。'):T('Tap Picture to draw on the diagram. Leaving or reloading clears both sheets.','按「圖畫」可在圖上書寫。離開或重新載入後兩份草稿都會清除。');
 }
 canvas.ariaLabel=trace?T('Draw on the picture. ','在圖上書寫。')+job.caption:T('Draw here with a finger, pen or mouse','用手指、觸控筆或滑鼠在這裏書寫');
 panel.dataset.draw189=trace?'picture':'grid';
 // A pupil may change the number of completed groups without changing the
 // question. Return to the corresponding marks only on that same picture.
 const mat=job.drawing?.dataset.matStep;
 sheet=trace?chooseSheet(job.key+'/drawing'+(mat==null?'':'/groups/'+mat)):job.grid;
 mode='blue';
 question.scrollTop=0;
 render();
}
swapSurface.onclick=()=>showSurface(!currentSheet?.tracing);
function fitPaper(lines,width,height,right,bottom){
 offsetX=offsetY=0;
 if(!currentSheet?.tracing){
  scale=Math.min(1,width/(right+2),height/(bottom+2));
  return;
 }
 // Retain the relationship between ink and geometry through rotation and zoom.
 // Include written margins as well as the drawing in the visible bounds.
 const figure=currentSheet.overlay,box=figure.viewBox.baseVal;
 const wide=box.width||400,tall=box.height||140;
 let left=-4,top=-4,end=wide+4,base=tall+4;
 for(const mark of lines){
  if(mark.tool==='erase')continue;
  const gap=mark.width/2+1;
  for(const p of mark.points){
   left=Math.min(left,p.x-gap);top=Math.min(top,p.y-gap);
   end=Math.max(end,p.x+gap);base=Math.max(base,p.y+gap);
  }
 }
 scale=Math.min(width/(end-left),height/(base-top));
 offsetX=(width-(end+left)*scale)/2;
 offsetY=(height-(base+top)*scale)/2;
 Object.assign(figure.style,{width:wide*scale+'px',height:tall*scale+'px',left:offsetX+'px',top:offsetY+'px'});
}
// The browser can defer the native close event until the next paint.
// Watch the dialog's open attribute so Done, Escape and the cross release
// their drawing and return keyboard control even while painting is paused.
new MutationObserver(()=>{
 if(currentSheet&&!panel.open&&opener)endSheet();
}).observe(panel,{attributes:true,attributeFilter:['open']});
function endSheet(){
 const job=currentSheet,back=opener;
 if(job)question.replaceChildren();
 pointer=null;stroke=null;opener=null;
 resetSheet();
 if(!back?.isConnected)return;
 if(!job){
  back.focus({preventScroll:true});
  return;
 }
 // The native dialog restores focus to its opener. Move on to this question's
 // own choices when the layout has settled, even if another item is disabled.
 const prior=document.activeElement;
 // Use the native focus restoration first. Leave any later choice alone.
 queueMicrotask(()=>{
  if(document.activeElement!==prior||panel.open||!back.isConnected||!back.closest('dialog[open]')||document.getElementById('changed16'))return;
  const target=job.answer(job.previous);
  const visible=node=>node?.isConnected&&!node.disabled&&node.getClientRects().length;
  const field=visible(target)?target:back;
  if(!visible(field))return;
  const group=job.area||field;
  const node=field.closest('.pxRoadChoices')||(group.contains(field)&&group.getBoundingClientRect().height<back.closest('dialog').clientHeight-88?group:field);
  field.focus({preventScroll:true});
  node.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
 });
}
window.VillagePaper=Object.freeze({
 add(parent,{id,key:identity,prompt,area,answer,diagram,lines}){
  const button=document.createElement('button');
  button.type='button';button.id=id;button.className='mq-paper-open sheet189';
  button.innerHTML=pencil;
  const label=document.createElement('span');
  label.textContent=T('Paper','草稿紙');
  button.append(label);
  button.title=button.ariaLabel=T('Scratch paper','草稿紙');
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-controls',panel.id);
  parent.append(button);
  if(parent.matches('.learn-question'))buttons.add(parent);
  let previous=null;
  area.addEventListener('focusin',e=>{const b=e.target.closest('button');if(b&&b!==button)previous=b});
  button.onclick=()=>{
   if(!button.isConnected||panel.open||document.getElementById('changed16'))return;
   const card=document.createElement('section');
   const text=document.createElement('h3');
   text.textContent=prompt;card.append(text);
   if(lines)for(const line of lines()){
    const row=document.createElement('div');
    row.className='paperRow189';
    for(const [index,cell] of line.entries()){
     const part=document.createElement(index===0?'strong':'span');
     part.textContent=cell.text;
     if(cell.selected)part.dataset.chosen='1';
     if(cell.alt)part.ariaLabel=cell.alt;
     row.append(part);
    }
    card.append(row);
   }
   const drawing=diagram?.()?.cloneNode(true);
   if(drawing){
    drawing.removeAttribute('id');
    card.append(drawing);
   }
   const job={source:identity[0],key:'village189/'+JSON.stringify(identity),answer,area,previous,drawing};
   open(card,button,job);
  };
  return button;
 }
});

function mount(){
 if(new URLSearchParams(location.search).get('view')==='key')return;
 for(const card of document.querySelectorAll('.mq-focus-card:not(.learn-teaching),fieldset[data-question],#practice-form fieldset,form fieldset:has(> .prompt),.learn-question')){
  if((buttons.has(card)&&card.querySelector(':scope > .mq-paper-open,:scope > .pgPartyTools > .mq-paper-open'))||card.parentElement.closest('.mq-focus-card,.learn-question')||card.closest('#mq-paper'))continue;
  const anchor=card.querySelector(':scope > .mq-return-example,:scope > .mq-answer-help,:scope > form,:scope > label,:scope > .prompt,:scope > p,:scope > h3');
  if(!anchor&&!card.matches('fieldset:has(legend)'))continue;
  const b=document.createElement('button');b.type='button';b.className='mq-paper-open';b.innerHTML=pencil+paper;
  b.onclick=()=>open(card,b);
  const back=card.querySelector(':scope > .mq-return-example');
  if(back)back.after(b);else if(card.matches('fieldset')&&card.querySelector('legend'))card.querySelector('legend').after(b);else if(anchor.matches('form,label,.mq-answer-help'))anchor.before(b);else anchor.after(b);
  buttons.add(card);
 }
}
new MutationObserver(mount).observe(document.querySelector('main')||document.body,{childList:true,subtree:true});
mount();
})();

/* Shared lesson manipulatives and village design studio. */
;(()=>{
const root=document.createElement('div');root.setAttribute('data-mq-paper-lab','');document.body.append(root)
const shadow=root.attachShadow({mode:'open'})
node('style',shadow,':host([data-paper-guard]) *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-user-drag:none!important;-webkit-tap-highlight-color:transparent}:host([data-paper-guard]) ::selection{background:transparent}:host([data-paper-guard]) .question,:host([data-paper-guard]) button *{pointer-events:none}')
function node(tag,parent,txt='',cls=''){const e=document.createElement(tag);e.textContent=txt;e.className=cls;parent.append(e);return e}
node('style',shadow,":host{color-scheme:light}*{box-sizing:border-box}dialog{position:fixed;inset:0;width:min(96vw,510px);max-width:100vw;height:min(92dvh,760px);max-height:100dvh;margin:auto;padding:0;border:0;border-radius:24px;background:#fffdf6;box-shadow:0 18px 80px #1634384d;color:#163e45;font:16px/1.4 system-ui,sans-serif;overflow:hidden}dialog[open]{display:flex;flex-direction:column}dialog::backdrop{background:#112e37aa;backdrop-filter:blur(3px)}header,footer,.row{display:flex;align-items:center;justify-content:space-between;gap:5px}header,footer{padding:9px 14px;background:#e4f3eb;flex:none}header{font-size:20px}footer{padding-bottom:max(9px,env(safe-area-inset-bottom));padding-right:max(14px,env(safe-area-inset-right))}footer button:last-child{min-width:87px}section{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;text-align:center;padding:10px 14px 24px}button,select{font:700 15px/1.2 system-ui;color:#174b51;border:1.5px solid #8eb8ad;background:white;min-height:44px;min-width:42px;padding:6px 10px;border-radius:13px;cursor:pointer;touch-action:manipulation}button:hover{background:#fff0bc}button:disabled{opacity:.42}button.active{background:#146557;color:white;border-color:#125c50}button:focus-visible{outline:3px solid #ea8c25}canvas{display:block;margin:6px auto;background:#f0f6f6;border-radius:16px;width:100%;max-width:380px}p{margin:8px 0}.row{margin:7px 0;flex-wrap:wrap}.row button{flex:1;padding:6px}.row strong{flex:3}output,.question{display:block;padding:8px;border-radius:12px;background:#ffedba;font-size:20px;font-weight:750;margin:7px 0}.question{max-height:17dvh;overflow:auto;text-align:left;font-size:15px;white-space:pre-line;overflow-wrap:anywhere}.menu,.tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:9px 0}.menu span{display:block;font-size:32px;margin-bottom:4px}.menu button{padding:10px 4px}.money{grid-template-columns:repeat(3,1fr)}.tiles{gap:4px;max-width:300px;margin:8px auto}.tiles button{padding:0;min-width:0}.feedback{font-weight:bold;color:#165a54;padding:6px}.feedback:empty{display:none}.test{width:100%;margin-top:9px}.row select{max-width:38%;padding:4px}input{width:100%;height:38px;margin:0;accent-color:#146557;display:block}small{display:block;font-size:14px}label{display:block;text-align:left;font-weight:bold}\n@media(max-width:560px),(max-height:530px){dialog{width:100vw;height:100dvh;border-radius:0}section{padding:6px 10px 18px}}\n@media(max-height:495px){header,footer{padding-block:3px}header{font-size:16px}canvas{max-width:274px}.menu{grid-template-columns:repeat(4,1fr)}.menu span{font-size:24px}}\n")
const dlg=node('dialog',shadow),bar=node('header',dlg),caption=node('strong',bar),area=node('section',dlg),foot=node('footer',dlg)
caption.id='lab-title';dlg.setAttribute('aria-labelledby',caption.id)
let zh,y,model,save,source,index=-1,here,notice='',msg,tab=0,reset=false
const T=(a,b)=>zh?b:a
const names=()=>T(['Place value','Fraction strips','Money','Clock','Ruler & tape','Scales','3D solids','Protractor','Build a bridge','Design a house','Plan a railway','Theme park','Cube builder'],['數位與算盤','分數條','貨幣','時鐘','直尺與捲尺','天平','立體圖形','量角器','建造橋樑','設計房屋','規劃鐵路','主題樂園','積木建築'])
const icons=['🧮','🍕','🪙','🕒','📏','⚖️','🧊','📐','🌉','🏡','🚂','🎡','🏗️']
const line=(p=area,cl='row')=>node('div',p,'',cl)
function btn(p,t,fn,cl='',label=''){let b=node('button',p,t,cl);b.type='button';b.onclick=fn;if(label)b.ariaLabel=label;return b}
function close(){dlg.close();source?.focus({preventScroll:true})}
const x=btn(bar,'×',close)
dlg.addEventListener('keydown',e=>e.stopPropagation())
function open(c){
 zh=c.zh;y=c.year||1;model=c.model;save=c.save;source=document.activeElement;tab=c.build?1:0;here=c.question;index=-1;notice='';reset=false
 draw();dlg.showModal()
}
window.MathQuizLab={open}
function change(fn){fn();notice='';reset=false;if(save&&!save())notice=T('Not saved. Check browser storage.','未能儲存，請檢查瀏覽器空間。');draw(true)}
function draw(keep=false){
 let top=area.scrollTop,prior=Array.from(area.querySelectorAll('button')).indexOf(shadow.activeElement)
 area.replaceChildren();foot.replaceChildren()
 const labs=T('Maths lab','數學實驗室'),design=T('Engineering','工程設計室')
 caption.textContent=index<0?(tab?design:labs):icons[index]+' '+names()[index]
 x.ariaLabel=T('Close','關閉')
 if(here)node('div',area,here,'question')
 if(index<0){
 if(save){let row=line();[labs,design].forEach((n,i)=>btn(row,n,()=>{tab=i;draw()},i===tab?'active':''))}
 node('p',area,tab?T('P'+y+' · Design, test and improve. Your designs save in this profile.','小'+y+' · 設計、測試、改良。作品儲存在本學生檔案。'):T('Choose a tool. Try things out without changing your answer.','選擇工具，自由試驗，不會改動答案。'))
 let box=line(area,'menu')
 names().forEach((n,i)=>{if(tab?i<8:i>=8)return
 let b=btn(box,'',()=>{index=i;reset=false;notice='';draw()})
 node('span',b,icons[i]);node('strong',b,n+(model[i]?.won?' ✓':''))})
 node('small',foot,T('Explore at your pace','按自己的步伐探索'))
 }else{
 btn(foot,'‹ '+T('All','全部'),()=>{index=-1;draw()})
 btn(foot,reset?T('Confirm','確定'):T('Reset','重設'),()=>{
 if(!reset&&index>=8){reset=true;draw(true);return}
 let won=model[index]?.won;change(()=>{model[index]=won?{won}:{} })
 })
 const o=model[index]??={}
 if(index<8)tool(index,o);else project(index,o)
 }
 msg=node('div',area,notice,'feedback');msg.setAttribute('role','status')
 btn(foot,here?T('Paper','草稿紙'):T('Done','完成'),close,'active')
 if(keep&&prior>=0)area.querySelectorAll('button')[prior]?.focus({preventScroll:true})
 area.scrollTop=keep?top:0
}
function text(t){return node('p',area,t)}
function result(t){let a=node('output',area,t);a.setAttribute('aria-live','polite');return a}
function adjust(label,v,lo,hi,fn,step=1){
 let row=line(),b=btn(row,'−',()=>change(()=>fn(v-step)),'',label+' −');b.disabled=v-step<lo
 node('strong',row,label+' '+v)
 btn(row,'+',()=>change(()=>fn(v+step)),'',label+' +').disabled=v+step>hi
}
function slider(label,value,min,max,fn,step=1){
 let l=node('label',area,label),r=node('input',l);r.type='range';r.min=min;r.max=max;r.step=step;r.value=value;r.ariaLabel=label;r.oninput=()=>fn(+r.value);r.onchange=()=>{if(save&&!save())msg.textContent=T('Could not save.','未能儲存。')};return r
}
function art(h=168){
 let c=node('canvas',area);c.width=680;c.height=h*2;c.setAttribute('aria-hidden','true')
 let g=c.getContext('2d');g.scale(2,2);g.lineJoin='round';g.lineCap='round';return g
}
const ink='#204455',green='#168273',gold='#ffbf56',blue='#3d86bf',rose='#dd695b',tau=Math.PI*2
function rect(g,x,y,w,h,c,r=3){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function stroke(g,x,y,u,v,c=ink,w=2){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}
function dot(g,x,y,r,c){g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=c;g.fill()}
function label(g,x,y,s,size=15,c=ink){g.font='bold '+size+'px system-ui';g.textAlign='center';g.fillStyle=c;g.fillText(s,x,y)}
function poly(g,pts,c){g.fillStyle=c;g.beginPath();pts.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fill();g.strokeStyle=ink;g.lineWidth=1.25;g.stroke()}
function clock(n){return String(Math.floor(n/60)%24).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function tool(i,o){
 if(i===0){
 let n=o.n??124,row=line(),parts=o.parts??[Math.floor(n/100),Math.floor(n/10)%10,n%10]
 function shift(j){parts[j]--;parts[j+1]+=10;o.parts=parts}
 function tidy(){delete o.parts}
 ;[T('Abacus','算盤'),T('Blocks','積木')].forEach((t,j)=>btn(row,t,()=>change(()=>{o.mode=j;if(!j)tidy()}),j===(o.mode||0)?'active':''))
 const g=art(178)
 ;[100,10,1].forEach((v,j)=>{
 let x=60+j*110,d=parts[j]
 if(!o.mode){stroke(g,x,8,x,145,ink,4);for(let k=0;k<9;k++)rect(g,x-25,132-k*14-(k>=d?12:0),50,12,k<d?[green,blue,rose][j]:'#d2dddb',6)}
 else for(let k=0;k<d;k++){
 let xx=x-42+(k%3)*30,yy=118-32*Math.floor(k/3);if(d>9){xx=x-46+(k%4)*24;yy=115-26*Math.floor(k/4)}
 if(!j){rect(g,xx,yy,27,27,green);for(let a=1;a<10;a++){stroke(g,xx+a*2.7,yy,xx+a*2.7,yy+27,'#bde9dc',.6);stroke(g,xx,yy+a*2.7,xx+27,yy+a*2.7,'#bde9dc',.6)}}
 if(j===1)for(let a=0;a<10;a++)rect(g,xx+10,yy+2.8*a,8,2.3,blue,0)
 if(j===2)rect(g,xx+9,yy+15,11,11,rose)
 }
 label(g,x,167,d+' × '+v)
 })
 result(n+' = '+parts[0]*100+' + '+parts[1]*10+' + '+parts[2])
 for(let sign of [1,-1]){let r=line();for(let [j,a] of [100,10,1].entries())btn(r,(sign>0?'+':'−')+a,()=>change(()=>{
 o.n=n+sign*a
 if(o.mode&&parts[j]+sign>=0&&parts[j]+sign<=19){parts[j]+=sign;o.parts=parts}else tidy()
 })).disabled=n+sign*a<0||n+sign*a>999||!!o.mode&&sign<0&&!parts[j]||!!o.mode&&j===0&&parts[j]+sign>9}
 let tools=line()
 btn(tools,T('Zero','歸零'),()=>change(()=>{o.n=0;tidy()}))
 if(o.mode){
 for(let j of [0,1])btn(tools,j?T('Trade 1 ten','換 1 個十'):T('Trade 1 hundred','換 1 個百'),()=>change(()=>shift(j))).disabled=!parts[j]||parts[j+1]>9
 text(T('One hundred makes 10 tens. One ten makes 10 ones.','1 個百可換 10 個十，1 個十可換 10 個一。'))
 }else text(T('Try adding 1 to 129. Which column changes?','試把 129 加 1。哪些數位改變了？'))
 }else if(i===1){
 let values=o.v??=[[1,2],[2,4]],g=art(115)
 values.forEach(([a,d],j)=>{for(let k=0;k<d;k++)rect(g,10+320*k/d,12+j*53,320/d-2,39,k<a?[green,blue][j]:'#d9e3e3')})
 let [[a,b],[c,d]]=values
 result(a+'/'+b+' '+(a*d===b*c?'=':a*d>b*c?'>':'<')+' '+c+'/'+d)
 values.forEach(([a,d],j)=>{
 let row=line()
 btn(row,'−',()=>change(()=>{values[j][0]--;o.v=values}),'',T('Remove part ','減少一份 ')+(j+1)).disabled=!a
 node('strong',row,a+' / '+d)
 btn(row,'+',()=>change(()=>{values[j][0]++;o.v=values}),'',T('Add part ','增加一份 ')+(j+1)).disabled=a===d
 let select=node('select',row);select.ariaLabel=T('Equal parts ','平分份數 ')+(j+1)
 for(let k=1;k<=12;k++)select.add(new Option(k+T(' parts',' 份'),k,false,k===d))
 select.onchange=()=>change(()=>{values[j]=[Math.min(a,+select.value),+select.value];o.v=values})
 })
 text(T('Change the number of equal parts. Can you make both strips the same length?','改變平分的份數。能把兩條色帶調成一樣長嗎？'))
 }else if(i===2||i===5){
 let cash=i===2,items=o.items??[],side=o.side||0,amount=j=>items.reduce((a,[n,s])=>a+(j===s?n:0),0),g=art(145)
 if(cash){
 for(let [j,[v]] of items.slice(-20).entries()){
 let x=38+j%5*66,y=20+Math.floor(j/5)*35
 if(v>=1000)rect(g,x-30,y-15,60,30,v===1000?'#e2c5ee':'#b7e7c9')
 else dot(g,x,y,17,v<100?'#edc578':'#b5cdd4')
 label(g,x,y+5,'$'+v/100,13)}
 result('HK$ '+(amount(0)/100).toFixed(2))
 }else{
 let d=Math.sign(amount(0)-amount(1))*23
 stroke(g,170,45,170,126,ink,8);stroke(g,120,126,220,126,ink,8);stroke(g,66,48+d,274,48-d,green,7);dot(g,170,48,9,gold)
 for(let j=0;j<2;j++){let x=66+j*208,y=48+(j?-d:d);for(let k of [-1,1])stroke(g,x,y,x+k*52,y+42);rect(g,x-54,y+42,108,9,gold);label(g,x,y-8,amount(j)+' g')}
 result(amount(0)+' g '+(d===0?'=':d>0?'>':'<')+' '+amount(1)+' g')
 const row=line();[T('Left','左盤'),T('Right','右盤')].forEach((t,j)=>btn(row,t,()=>change(()=>o.side=j),side===j?'active':''))
 }
 let row=line(area,'menu money')
 for(let v of cash?[10,20,50,100,200,500,1000,2000,5000,10000]:[1,5,10,20,50,100,200,500])btn(row,cash?'$'+v/100:v+' g',()=>change(()=>o.items=[...items,[v,side]])).disabled=items.length>=20
 btn(area,T('Undo','復原'),()=>change(()=>o.items=items.slice(0,-1))).disabled=!items.length
 }else if(i===3){
 let n=o.n??550,g=art(188);dot(g,170,94,91,green);dot(g,170,94,85,'white')
 for(let a=0;a<60;a++){let t=a*tau/60,s=Math.sin(t),c=-Math.cos(t);if(a%5===0)label(g,170+66*s,100+66*c,a/5||12,16);dot(g,170+s*79,94+c*79,a%5?1:2,ink)}
 for(let [a,r,c] of [[n/720,42,ink],[n/60,59,rose]])stroke(g,170,94,170+r*Math.sin(tau*a),94-r*Math.cos(tau*a),c,5)
 dot(g,170,94,5,gold);result(clock(n))
 for(let a of [60,5,1]){let r=line();for(let d of [-a,a])btn(r,(d>0?'+':'−')+a+T(' min',' 分鐘'),()=>change(()=>o.n=(1440+n+d)%1440))}
 }else geometry(i,o)
}

function geometry(i,o){
 if(i===4){
 let long=o.long||false,r=line()
 ;[T('Ruler','直尺'),T('Tape','捲尺')].forEach((t,j)=>btn(r,t,()=>change(()=>{o.long=!!j;o.a=0;o.b=6}),!!j===long?'active':''))
 const g=art(125),out=result(''),max=long?100:10
 function plot(){
 g.clearRect(0,0,340,125);rect(g,9,55,322,57,'#ffdd81')
 for(let j=0;j<=100;j++){let x=20+3*j;stroke(g,x,55,x,j%10===0?83:j%5?65:73,ink,1);if(j%10===0)label(g,x,102,j*max/100,13)}
 const a=o.a??1,b=o.b??7,x=20+a*300/max,z=20+b*300/max
 stroke(g,x,32,z,32,blue,7);for(let p of [x,z])stroke(g,p,19,p,55,rose,3)
 out.textContent=Math.abs(Math.round((b-a)*10))/10+' cm = '+Math.abs(Math.round((b-a)*10))+' mm'
 }
 plot();slider(T('Red marker A','紅色標記 A'),o.a??1,0,max,a=>{o.a=a;plot()},max/100);slider(T('Red marker B','紅色標記 B'),o.b??7,0,max,b=>{o.b=b;plot()},max/100)
 text(T('Model scale only. Move the markers and subtract the readings.','這是模擬刻度。移動標記，把兩個讀數相減。'))
 }else if(i===7){
 const g=art(193),out=result('')
 function plot(a){
 g.clearRect(0,0,340,193)
 for(let j=0;j<=180;j++){
 let c=Math.cos(j*tau/360),s=-Math.sin(j*tau/360),r=j%10?j%5?147:139:130
 stroke(g,170+c*r,170+s*r,170+c*155,170+s*155,ink,1)
 if(!(j%15))label(g,170+c*112,175+s*112,j,13)
 }
 g.beginPath();g.moveTo(170,170);g.arc(170,170,73,0,-a*tau/360,true);g.fillStyle='#6accc880';g.fill()
 stroke(g,170,170,325,170,ink,3);stroke(g,170,170,170+155*Math.cos(a*tau/360),170-155*Math.sin(a*tau/360),rose,3)
 dot(g,170,170,5,green)
 out.textContent=a+'° · '+(a===0?T('Zero','零角'):a===90?T('Right angle','直角'):a===180?T('Straight angle','平角'):a<90?T('Acute','銳角'):T('Obtuse','鈍角'))
 }
 plot(o.a??65);slider(T('Turn the red arm','轉動紅色指針'),o.a??65,0,180,a=>{o.a=a;plot(a)})
 }else{
 let row=line()
 T(['Cube','Cuboid','Pyramid','Prism'],['正方體','長方體','四角錐','三角柱']).forEach((s,j)=>btn(row,s,()=>change(()=>o.shape=j),(o.shape||0)===j?'active':''))
 let g=art(230),j=o.shape||0
 function plot(){
 let ring=[[-1,-1],[1,-1],[1,1],[-1,1]]
 if(j===3)ring=[[-1,1],[0,-1],[1,1]]
 let v=ring.map(([x,z])=>[x,-1,z]).concat(j===2?[[0,1,0]]:ring.map(([x,z])=>[x,1,z]))
 let n=ring.length,faces=[Array.from({length:n},(_,k)=>k)]
 if(j!==2)faces.push(faces[0].map(k=>k+n))
 for(let k=0;k<n;k++)faces.push(j===2?[k,(k+1)%n,n]:[k,(k+1)%n,(k+1)%n+n,k+n])
 let a=(o.turn??32)*tau/360,b=(o.tilt??25)*tau/360
 let pts=v.map(([x,y,z])=>{
 x*=j===1?1.5:1
 let X=x*Math.cos(a)+z*Math.sin(a),Z=z*Math.cos(a)-x*Math.sin(a),Y=y*Math.cos(b)-Z*Math.sin(b)
 return [170+X*53,115-Y*53,y*Math.sin(b)+Z*Math.cos(b)]
 })
 g.clearRect(0,0,340,230)
 faces.map((ids,k)=>({p:ids.map(i=>pts[i]),k,z:ids.reduce((s,i)=>s+pts[i][2],0)/ids.length})).sort((a,b)=>a.z-b.z).forEach(f=>poly(g,f.p,['#7ebecc','#ffd170','#86cabb','#56aa97','#5591cc','#ff9e80'][f.k]))
 }
 plot();result([6,6,5,5][j]+T(' faces · ',' 個面 · ')+[12,12,8,9][j]+T(' edges · ',' 條棱 · ')+[8,8,5,6][j]+T(' vertices',' 個頂點'))
 slider(T('Rotate','旋轉'),o.turn??32,0,360,v=>{o.turn=v;plot()});slider(T('Tilt','傾斜'),o.tilt??25,-70,70,v=>{o.tilt=v;plot()})
 }
}

function project(i,o){
 let pass,tip
 const sum=a=>a.reduce((x,z)=>x+z,0)
 if(i===8){
 const parts=o.parts||[],limit=y+2,gap=2*limit+1,dist=sum(parts),g=art(138)
 rect(g,0,0,340,138,'#ccedfe');rect(g,0,104,340,34,'#53b9d6')
 for(let k=0;k<12;k++)stroke(g,k*31,112+k%3*8,k*31+12,112+k%3*8,'#cefaff',3)
 for(let x of [0,296]){rect(g,x,72,44,68,'#b67954');rect(g,x,66,44,12,'#85bc53')}
 let step=252/gap,x=44
 for(let j=0;j<gap;j++)dot(g,44+(j+.5)*step,92,2,ink)
 parts.forEach((v,k)=>{rect(g,x,57,v*step-1,22,k%2?gold:'#ee9965');label(g,x+v*step/2,73,v,13);x+=v*step})
 label(g,24,56,'🚚',26);label(g,318,58,'🏁',27);label(g,170,31,gap+' m',21)
 text(T('Span exactly ','跨越 ')+gap+T(' m using exactly ',' 米，剛好用 ')+limit+T(' beams.',' 條橫樑。'))
 result(dist+' / '+gap+' m · '+parts.length+' / '+limit+T(' beams',' 條'))
 let row=line();for(let k of [1,2,3,4])btn(row,'+'+k+' m',()=>change(()=>o.parts=parts.concat(k))).disabled=parts.length>=limit||dist>=gap
 btn(area,T('Undo beam','撤回橫樑'),()=>change(()=>o.parts=parts.slice(0,-1))).disabled=!parts.length
 pass=dist===gap&&parts.length===limit
 tip=dist>gap?T('Too long. Replace a long beam with a shorter one.','太長了。把長橫樑換成短的。'):dist===gap?T('Split a beam into shorter ones.','把一條橫樑分成幾條短的。'):parts.length===limit?T('Replace a short beam with a longer one.','把短橫樑換成長的。'):T('Still needed · ','還差 ')+(gap-dist)+' m'
 }else if(i===9||i===12){
 const cube=i===12,N=cube?3:5,c=o.cells||Array(N*N).fill(0),a=sum(c),target=cube?3+2*y:[0,4,6,8,10,12,15][y],edge=[0,8,10,12,14,14,16][y]
 let edges=0,seen=new Set()
 function neighbours(j){return [j-N,j+N,j%N?j-1:-1,j%N<N-1?j+1:-1].filter(k=>c[k])}
 function visit(j){if(j<0||seen.has(j))return;seen.add(j);neighbours(j).forEach(visit)}
 visit(c.findIndex(Boolean))
 if(cube){
 let g=art(186),turn=o.turn||0
 for(let j=0;j<9;j++){
 let X=j%3,Z=Math.floor(j/3),x=170+(X-Z)*38,h=110+(X+Z)*15,u=X,v=Z
 for(let a=0;a<turn;a++)[u,v]=[v,2-u]
 let z=c[v*3+u]
 for(let k=0;k<=z;k++){
 let p=h-k*24
 if(k){poly(g,[[x-37,p],[x,p+15],[x,p+39],[x-37,p+24]],'#409f98');poly(g,[[x+37,p],[x,p+15],[x,p+39],[x+37,p+24]],'#327b9e')}
 poly(g,[[x-37,p],[x,p-15],[x+37,p],[x,p+15]],k?'#9be1ca':'#f5eac9')
 }
 }
 text(T('Stack ','堆疊 ')+target+T(' cubes. Tallest tower: ',' 塊積木，最高的一疊有 ')+(y<3?2:3)+T(' cubes. Tap 3 again to clear.',' 塊。再按 3 可清空該疊。'))
 }else{
 text(T('Draw one connected floor of ','設計一個相連的地板，共 ')+target+T(' squares',' 格')+(y>=3?T(' with perimeter ','，周界為 ')+edge+' m':'')+T('. Each square is 1 m × 1 m.','。每格 1 米 × 1 米。'))
 }
 let box=line(area,'tiles');box.style.gridTemplateColumns='repeat('+N+',1fr)'
 c.forEach((v,j)=>{
 if(v)edges+=4-neighbours(j).length
 let t=cube?String(v):v?'●':'＋'
 btn(box,t,()=>change(()=>{c[j]=(v+1)%(cube?4:2);o.cells=c}),v?'active':'',T('Row ','行 ')+(1+Math.floor(j/N))+T(' column ',' 列 ')+(1+j%N)+' · '+t)
 })
 if(cube){
 btn(area,T('↻ Rotate view','↻ 旋轉視角'),()=>change(()=>o.turn=(turnSafe(o)+1)%4))
 result(a+' / '+target+T(' cubes',' 塊'))
 pass=a===target&&Math.max(...c)===(y<3?2:3)
 tip=a===target?T('Move a cube to change the tallest stack.','移動一塊，改變最高一疊的高度。'):T('Change the total by ','調整積木數量，相差 ')+Math.abs(target-a)
 }else{
 result(a+' m² · '+edges+' m')
 pass=a===target&&a===seen.size&&(y<3||edges===edge)
 tip=a!==target?T('Change the floor area by ','調整地板面積，相差 ')+Math.abs(target-a)+' m²':a!==seen.size?T('Join the rooms along an edge.','沿着格邊把房間連起來。'):T('Shared edges are inside. Try moving a corner square.','共用的邊在裏面。試移動角落的一格。')
 }
 }else if(i===10){
 let route=o.route||[],dep=o.dep??480,times=y<3?[5,10,15,20]:[7,12,18,23],count=y<3?2:y<5?3:4,start=480+5*y,goal=start+sum(times.slice(0,count)),end=dep+sum(route.map(k=>times[k])),icons=['🌳','🏫','🌅','🏰']
 let g=art(110),prev=[24,56]
 label(g,24,35,'🚂',25)
 for(let j=0;j<4;j++){let x=95+j*70,h=j%2?75:39
 if(j<route.length){stroke(g,...prev,x,h,ink,5);stroke(g,...prev,x,h,gold,2);dot(g,x,h,6,green);label(g,x,h-12,icons[route[j]],25);label(g,x,h+22,'+'+times[route[j]],14);prev=[x,h]}
 else dot(g,x,h,6,'#b4d2db')}
 text(T('Choose ','選擇 ')+count+T(' different stops. Adjust departure to arrive at ',' 個不同車站。調整開車時間，準時到達 ')+clock(goal)+T('. Each stop adds the time shown.','。每站增加所示時間。'))
 result(clock(dep)+' → '+clock(end))
 let row=line()
 for(let n of [-5,-1,1,5])btn(row,(n>0?'+':'')+n,()=>change(()=>o.dep=dep+n)).disabled=dep+n<420||dep+n>600
 node('small',area,T('Departure adjustment in minutes','開車時間調整（分鐘）'))
 row=line(area,'menu');icons.forEach((s,j)=>btn(row,s+' +'+times[j]+T(' min',' 分鐘'),()=>change(()=>o.route=route.concat(j))).disabled=route.includes(j)||route.length>=count)
 btn(area,T('Undo stop','撤回車站'),()=>change(()=>o.route=route.slice(0,-1))).disabled=!route.length
 pass=route.length===count&&end===goal
 tip=route.length<count?T('Add another stop.','再選一站。'):T('Depart '+Math.abs(end-goal)+' minutes '+(end<goal?'later':'earlier'),'開車時間要'+(end<goal?'延後':'提前')+Math.abs(end-goal)+' 分鐘')
 }else{
 let rides=o.rides||[0,0,0],cost=[3,5,8],seats=[2,4,7],budget=8+5*y,goal=5+4*y,spent=sum(rides.map((n,j)=>n*cost[j])),capacity=sum(rides.map((n,j)=>n*seats[j])),icons=['🎠','🎡','🎢']
 text(T('Build at least two types of rides. Budget ','建造至少兩種遊樂設施。預算 ')+budget+T(' coins. Make room for at least ',' 金幣，最少容納 ')+goal+T(' riders.',' 人。'))
 let g=art(110),k=0
 rect(g,0,0,340,110,'#ddf3ff');rect(g,0,80,340,30,'#b4d883')
 rides.forEach((n,j)=>{for(let z=0;z<n;z++,k++)label(g,28+(k%8)*41,44+Math.floor(k/8)*48,icons[j],34)})
 result('🪙 '+spent+'/'+budget+' · 👤 '+capacity+'/'+goal)
 for(let j=0;j<3;j++)adjust(icons[j]+' 🪙'+cost[j]+' 👤'+seats[j]+' ×',rides[j],0,Math.min(12,15-sum(rides)+rides[j]),v=>{rides[j]=v;o.rides=rides})
 pass=spent<=budget&&capacity>=goal&&rides.filter(Boolean).length>=2
 tip=spent>budget?T('Over budget by ','超出預算 ')+(spent-budget):capacity<goal?T('Seats still needed · ','還欠座位 ')+(goal-capacity):T('Add another kind of ride.','多加一種遊樂設施。')
 }
 if(o.won)node('small',area,T('🏅 Challenge completed · keep experimenting','🏅 已完成挑戰，可自由嘗試'))
 btn(area,T('Test design','測試設計'),()=>{
 if(pass){o.won=true;notice=save()?T('✓ It works! Your design is saved.','✓ 成功！已儲存設計。'):T('✓ It works! Could not save.','✓ 成功！未能儲存。')}
 else notice=tip
 msg.textContent=notice;msg.scrollIntoView({block:'nearest'})
 },'active test')
}
function turnSafe(o){return o.turn||0}
})();
