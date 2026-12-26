(()=>{'use strict';let base=4,count=1,n=24,rows=1,collected=[],relationFlip=false,shown=false,mode=1,activeCell=0;
const factors=n=>Array.from({length:n},(_,i)=>i+1).filter(i=>n%i===0),classify=n=>n===1?3:factors(n).length===2?1:2;
function rowPicture(total,r,T){
 const c=Math.floor(total/r),left=total%r;
 const tens=c>20?Math.floor(c/10):0,units=c-10*tens;
 const tile='<b data-ten style="display:grid;place-items:center;background:#184c70;color:white;border-radius:3px;font: bold 13px/22px sans-serif">10</b>';
 const dot='<i aria-hidden="true"></i>';
 const group=(many,size,extra='')=>`<div class="factor-array" aria-hidden="true" style="grid-template-columns:repeat(${size},minmax(0,1fr));max-width:${size*22}px;${extra}">${dot.repeat(many)}</div>`;
 let model='';
 if(tens){
  const row=`<div data-factor-row style="display:grid;grid-template-columns:repeat(${tens},minmax(17px,24px))${units?' repeat('+units+',minmax(0,11px))':''};gap:1px;align-items:center;margin:6px 0">${tile.repeat(tens)}${'<i style="background:#17685a;aspect-ratio:1;border-radius:50%"></i>'.repeat(units)}</div>`;
  model=`<p>${T('Each blue tile stands for ten counters. Each dot stands for one.','每塊藍色方塊代表十粒圓片，每個圓點代表一粒。')}</p>${row.repeat(r)}`;
 }else if(c)model=group(r*c,c);
 const message=c?T(`Make ${r} ${r===1?'row':'rows'} with ${c} in each.`,`排成 ${r} 行，每行 ${c} 粒。`):T(`There are too few counters for ${r} rows. Try fewer rows.`,`圓片不夠排成 ${r} 行。試試減少行數。`);
 const rest=left?`<p>${T(`Left over · ${left}`,`餘下 ${left} 粒`)}</p>${group(left,left,'border-top:2px dashed currentColor;padding-top:7px')}`:'';
 return `<p>${message}</p><div role="img" aria-label="${T(`${r} ${r===1?'row':'rows'} of ${c} with ${left} left over`,`${r} 行，每行 ${c} 粒，餘下 ${left} 粒`)}">${model}${rest}</div><p>${r} × ${c}${left?' + '+left:''} = ${total}</p><p>${left?T(`There are leftovers, so ${r} is not a factor of ${total}.`,`有餘數，所以 ${r} 不是 ${total} 的因數。`):T(`Nothing is left over. The pair is ${r} × ${c}.`,`沒有餘數。因數對是 ${r} × ${c}。`)}</p>`;
}
function render(l,store,{T,L,E}){let body='';
if(l.model==='multiples')body=`<label for="multiple-base">${T('Group size (1–25)','每組數量（1至25）')}<input id="multiple-base" inputmode="numeric" value="${base}"></label><button id="multiple-set">${T('Use this group size','使用此組數量')}</button><p id="factor-error" role="status"></p><p class="large-number">${Array.from({length:count},(_,i)=>base*(i+1)).join(', ')}</p><p>${count} × ${base} = ${count*base}</p><button id="multiple-next" ${count>=10?'disabled':''}>${T('Add one group','加一組')}</button>`;
if(['pairs','all'].includes(l.model)){const exact=n%rows===0;body=`<div class="factor-controls"><label for="factor-number">${T('Number (1–100)','數（1至100）')}<input id="factor-number" inputmode="numeric" value="${n}"></label><label for="factor-rows">${T('Rows (1–10)','行數（1至10）')}<input id="factor-rows" inputmode="numeric" value="${rows}"></label></div><button id="factor-build">${T('Build rows','排列各行')}</button><p id="factor-error" role="status"></p>${rowPicture(n,rows,T)}<button id="factor-keep" ${!exact?'disabled':''}>${T('Keep this pair','記下這一對')}</button><p class="saved">${collected.map(x=>x.join(' × ')).join('; ')||T('No pairs kept yet.','尚未記下因數對。')}</p><details><summary>${T('How do I know I found them all?','怎樣知道已找齊？')}</summary><p>${T('Test divisors in order. After the pair reverses, the pairs repeat. For a square pair, keep the factor only once.','依次試除數。因數對倒轉後，配對開始重複。平方數的一對相同因數只記一次。')}</p></details><p>${T('The row model reaches 10 rows; for numbers up to 100, every pair has a smaller member at most 10. Keep your full written list.','行數模型最多10行；100以內每對因數較小的一個都不大於10。請保留完整紙上列表。')}</p>`;}
if(l.model==='relations')body=`<p class="large-number">4 × 6 = 24</p><p>${relationFlip?T('24 is a multiple of 4.','24是4的倍數。'):T('4 is a factor of 24.','4是24的因數。')}</p><p>24 ÷ 4 = 6</p><button id="relation-flip">${T('Say it the other way','換個方向說')}</button><details><summary>${T('What about 1 and the number itself?','1和該數本身呢？')}</summary><p>${T('1 × 24 = 24. Both 1 and 24 are factors of 24. Every positive number is a multiple of itself.','1 × 24 = 24。1和24都是24的因數，每個正整數都是自身的倍數。')}</p></details>`;
if(l.model==='prime'){const c=classify(n);body=`<label for="prime-number">${T('Number (1–100)','數（1至100）')}<input id="prime-number" inputmode="numeric" value="${n}"></label><button id="prime-test">${T('Find its factors','找它的因數')}</button><p id="factor-error" role="status"></p>${shown?`<p>${factors(n).join(', ')}</p><p>${c===3?T('1 has only one factor. It is neither prime nor composite.','1只有一個因數，既不是質數，也不是合成數。'):c===1?T('Exactly two factors: prime.','恰有兩個因數：質數。'):T('More than two factors: composite.','多於兩個因數：合成數。')}</p>`:''}<p>${T('2 is prime and even. An odd number can be composite.','2是質數，也是雙數。單數也可以是合成數。')}</p>`;}
if(l.model==='sieve'){const s=store.state.sieve,labels=[T('Unmarked','未標記'),T('Prime: circle','質數：圈起'),T('Composite: cross out','合成數：劃去'),T('Neither','兩者皆非')],record=s.retry||s.first,wrong=record?record.cells.map((v,i)=>v===classify(i+1)?null:i+1).filter(Boolean):[];
body=`<p>${T('Choose a mark, then tap numbers. With a keyboard, move with the arrow keys and mark with Space.','先選標記，再按數字。也可用方向鍵移動，按空白鍵標記。')}</p><label for="sieve-mode">${T('Mark to use','使用的標記')}<select id="sieve-mode">${labels.map((x,i)=>`<option value="${i}" ${mode===i?'selected':''}>${x}</option>`).join('')}</select></label><details><summary>${T('Sieve hint','篩法提示')}</summary><p>${T('1 is neither. Circle 2; cross out its larger multiples. Then use the next uncrossed number. Repeat with 3, 5 and 7. Keep the prime itself. Circle the numbers still unmarked.','1是兩者皆非。圈起2，劃去它較大的倍數。再用下一個未被劃去的數，依次用3、5、7篩選。保留質數本身，把仍未標記的數圈起。')}</p></details><div class="sieve-grid" role="group" aria-label="${T('Number chart 1 to 100','1至100數表')}">${s.draft.map((v,i)=>`<button id="sieve-${i+1}" data-sieve="${i}" tabindex="${i===activeCell?0:-1}" data-mark="${v}" aria-label="${i+1}: ${E(labels[v])}">${i+1}</button>`).join('')}</div><details><summary>${T('Record help received','記錄獲得的協助')}</summary><label for="sieve-help">${T('Who helped, and how?','誰提供了甚麼協助？')}<textarea id="sieve-help" maxlength="800"></textarea></label></details><button id="sieve-check" ${s.retry?'disabled':''}>${s.first?T('Keep second chart and check','保留第二次圖表並核對'):T('Keep first chart and check','保留第一次圖表並核對')}</button>${record?`<p class="sieve-feedback" role="status">${wrong.length?T(`Look again at ${wrong[0]}. ${wrong.length} marks differ from the factor test.`,`再看看${wrong[0]}。有${wrong.length}個標記與因數測試不符。`):T('All 100 marks match the factor test. Explain how you crossed out one number.','100個標記都符合因數測試，請解釋你如何劃去其中一個數。')}</p><p>${T('First chart kept separately from the second. This is a learning record, not a mastery score.','第一次圖表與第二次分開保留。這是學習紀錄，不是掌握分數。')}</p>`:''}`;
}
if(l.model==='sieve'&&store.state.sieve.first){const s=store.state.sieve;body+=`<details class="sieve-records"><summary>${T('Saved charts','已存圖表')}</summary>${['first','retry'].filter(k=>s[k]).map(k=>`<section data-saved-chart="${k}"><h3>${k==='first'?T('First chart','第一次圖表'):T('Second chart','第二次圖表')}</h3>${[[1,T('Prime','質數')],[2,T('Composite','合成數')],[3,T('Neither','兩者皆非')]].map(([v,label])=>`<p class="saved" data-saved-mark="${v}">${label}: ${s[k].cells.map((m,i)=>m===v?i+1:null).filter(Boolean).join(', ')||T('None marked','沒有標記')}</p>`).join('')}<p class="saved">${E(s[k].help)||T('Help not recorded; independence unknown.','未記錄協助，是否獨立完成未知。')}</p></section>`).join('')}</details>`;}
return `<div class="model"><h2>${T('Try the model','試用模型')}</h2>${body}</div>`;}
function bind(store,{render,saveResult}){const T=(a,b)=>window.MathQuizP4Learn.lang==='zh'?b:a,num=(id,max)=>{const v=window.MathQuizP4Store.forPath('factors').canonical({type:'number',maxAnswer:max},document.getElementById(id).value);return v!==null&&Number(v)>0?Number(v):null;},error=()=>document.getElementById('factor-error').textContent=T('Use a positive whole number in the shown range.','請用所示範圍內的正整數。');
for(const [id,button] of [['factor-number','factor-build'],['factor-rows','factor-build'],['multiple-base','multiple-set'],['prime-number','prime-test']]){
 const input=document.getElementById(id);
 input?.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&!e.repeat){e.preventDefault();document.getElementById(button)?.click()}});
 if(button==='factor-build')input?.addEventListener('input',()=>{document.getElementById('factor-keep').disabled=true;document.getElementById('factor-error').textContent=T('Build the new rows before keeping a pair.','先按「排列各行」，再記下因數對。')});
}
const on=(id,fn)=>document.getElementById(id)?.addEventListener('click',fn);
on('multiple-set',()=>{const v=num('multiple-base',25);if(v===null)return error();base=v;count=1;render('','multiple-set')});on('multiple-next',()=>{count=Math.min(10,count+1);render('','multiple-next')});
on('factor-build',()=>{const a=num('factor-number',100),b=num('factor-rows',10);if(a===null||b===null)return error();if(n!==a)collected=[];n=a;rows=b;render('','factor-build')});on('factor-keep',()=>{if(n%rows)return;const pair=[rows,n/rows].sort((a,b)=>a-b);if(!collected.some(p=>p.join()===pair.join()))collected.push(pair);render('','factor-keep')});
on('relation-flip',()=>{relationFlip=!relationFlip;render('','relation-flip')});on('prime-test',()=>{const a=num('prime-number',100);if(a===null)return error();n=a;shown=true;render('','prime-test')});
document.getElementById('sieve-mode')?.addEventListener('change',e=>mode=Number(e.target.value));
const chart=document.querySelector('.sieve-grid');
if(chart){
 const cells=[...chart.querySelectorAll('[data-sieve]')];
 const select=i=>{
  cells[activeCell].tabIndex=-1;
  activeCell=i;
  cells[i].tabIndex=0;
 };
 cells.forEach((button,i)=>{
  button.addEventListener('focus',()=>select(i));
  button.addEventListener('keydown',e=>{
   if(e.altKey||e.metaKey||e.shiftKey||e.ctrlKey)return;
   const cols=getComputedStyle(chart).gridTemplateColumns.split(' ').length;
   const first=i-i%cols,last=Math.min(cells.length-1,first+cols-1);
   const dest={Home:first,End:last,ArrowUp:i-cols,ArrowDown:i+cols,ArrowLeft:Math.max(i-1,first),ArrowRight:Math.min(i+1,last)}[e.key];
   if(!Number.isInteger(dest))return;
   e.preventDefault();
   select(cells[dest]?dest:i);
   cells[activeCell].focus();
  });
  button.onclick=()=>{
   select(i);
   const draft=[...store.state.sieve.draft],help=document.getElementById('sieve-help');
   const note=help.value,open=help.closest('details').open,hint=chart.previousElementSibling.open;
   draft[i]=mode;
   saveResult(store.sieveDraft(draft),'',button.id);
   const field=document.getElementById('sieve-help');
   field.value=note;
   field.closest('details').open=open;
   document.querySelector('.sieve-grid').previousElementSibling.open=hint;
  };
 });
}

on('sieve-check',()=>saveResult(store.sieveAttempt(document.getElementById('sieve-help').value),'','p4-status'));
}
window.MathQuizP4Factors={render,bind,factors,classify};})();
