/* Temporary working paper. Never write drawings to pupil records or storage. */
(()=>{
'use strict';
const T=(a,b)=>new URLSearchParams(location.search).get('lang')==='zh'?b:a;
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
 scale=Math.min(1,width/(right+2),height/(bottom+2));
 ctx.setTransform(scale*ratio,0,0,scale*ratio,0,0);
 canvas.parentElement.style.backgroundSize=(28*scale)+'px '+(28*scale)+'px';
 for(const l of lines)l.points.forEach((p,i)=>segment(l,l.points[i-1]||p,p));
 controls();
}
function point(e){
 const r=canvas.getBoundingClientRect();
 return {x:Math.max(0,Math.min(r.width,e.clientX-r.left))/scale,y:Math.max(0,Math.min(r.height,e.clientY-r.top))/scale};
}
canvas.onpointerdown=e=>{
 if(pointer!==null||e.button!==0)return;
 e.preventDefault();canvas.setPointerCapture(e.pointerId);pointer=e.pointerId;
 const p=point(e);stroke={tool:mode,width:(mode==='erase'?22:2.6)/scale,points:[p]};
 sheet.lines.push(stroke);sheet.future=[];segment(stroke,p,p);controls();
};
function move(e){
 if(e.pointerId!==pointer)return;
 const p=point(e),last=stroke.points.at(-1);
 if(Math.hypot(p.x-last.x,p.y-last.y)<.4)return;
 stroke.points.push(p);segment(stroke,last,p);
}
canvas.onpointermove=e=>{const samples=e.getCoalescedEvents?.();if(samples?.length)samples.forEach(move);else move(e);};
canvas.onpointerup=e=>{move(e);if(e.pointerId===pointer)pointer=null;};
canvas.onlostpointercapture=canvas.onpointercancel=e=>{if(e.pointerId===pointer)pointer=null;};
function act(key){
 if(pointer!==null)return;
 if(key==='done'||key==='close'){
  const card=opener?.parentElement;
  panel.close();
  if(key==='done'&&card){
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
panel.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();act(e.shiftKey?'redo':'undo');}};
panel.onclose=()=>{pointer=null;opener?.focus({preventScroll:true});};
window.addEventListener('pagehide',()=>{
 if(panel.open)panel.close();
 sheets.clear();sheet=null;stroke=null;pointer=null;opener=null;canvas.width=1;
});
new ResizeObserver(render).observe(canvas);
function open(card,button){
 const i=card.dataset.focusIndex??[...document.querySelectorAll('fieldset')].indexOf(card);
 const key=[location.pathname,location.search,window.MathQuizLearnerUI?.slot,card.id,card.dataset.questionId,card.dataset.question,i,card.querySelector('.mq-question-text,.prompt,p,legend')?.textContent,document.querySelector('.practice-progress')?.textContent].join('|');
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
 panel.showModal();question.scrollTop=0;render();
}
function mount(){
 if(new URLSearchParams(location.search).get('view')==='key')return;
 for(const card of document.querySelectorAll('.mq-focus-card:not(.learn-teaching),fieldset[data-question],#practice-form fieldset,form fieldset:has(> .prompt),.learn-question')){
  if((buttons.has(card)&&card.querySelector(':scope > .mq-paper-open'))||card.parentElement.closest('.mq-focus-card,.learn-question')||card.closest('#mq-paper'))continue;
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
