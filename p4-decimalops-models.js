((root)=>{'use strict';
const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),T=(l,a,b)=>l==='zh'?b:a;
let example=0,step=0,lastStep=0,estimateOpen=false,notebookOpen=false;
const precision=a=>Math.max(...a.map(x=>(x.split('.')[1]||'').length)),units=(s,p)=>{const[a,b='']=s.split('.');return Number(a+b.padEnd(p,'0'));},fixed=(n,p)=>{const s=String(n).padStart(p+1,'0');return p?s.slice(0,-p)+'.'+s.slice(-p):s;},expr=(a,o)=>a.map((n,i)=>n+(i<o.length?' '+(o[i]==='-'?'−':'+')+' ':'')).join('');
function totals(a,o){const p=precision(a),v=[units(a[0],p)];for(let i=0;i<o.length;i++)v.push(v.at(-1)+(o[i]==='+'?1:-1)*units(a[i+1],p));return v.map(n=>fixed(n,p));}
function table(a,p,lang,{op='',result=null,top=null,active=-1,label='',rowLabels=null}={}){const whole=Math.max(1,...a.map(s=>s.split('.')[0].length),result?result.split('.')[0].length:1),places=whole+p,names={3:['Thousands','千位'],2:['Hundreds','百位'],1:['Tens','十位'],0:['Ones','個位'],'-1':['Tenths','十分位'],'-2':['Hundredths','百分位']},cols=Array.from({length:places},(_,i)=>whole-i-1),row=(s,j)=>{const raw=String(units(s,p)).padStart(places,'0'),ds=j===0&&top?top:raw.split('');return `<tr><th scope="row">${rowLabels?E(rowLabels[j]):j===0?'':j===a.length?'=':E(op[j-1]==='-'?'−':op[j-1]||'+')}</th>${ds.map((v,i)=>`<td data-place="${cols[i]}" ${i===active?'class="do-active"':''}>${E(v)}${i===whole-1&&p?'<span class="do-point">.</span>':''}</td>`).join('')}</tr>`;};return `<div class="do-table-wrap"><table class="do-columns"><caption>${E(label||T(lang,'Line up matching places','相同數位對齊'))}</caption><thead><tr><th scope="col">${T(lang,'Sign','符號')}</th>${cols.map(n=>`<th scope="col" aria-label="${E(names[n]?.[lang==='zh'?1:0]||n)}">${lang==='zh'?names[n][1]:10**n}</th>`).join('')}</tr></thead><tbody>${a.map(row).join('')}${result!==null?row(result,a.length):''}</tbody></table></div>`;}
function diagram(q,lang){if(q.kind==='story-operation'||q.unit)return '';if(q.kind==='alignment')return `<p class="do-equation">${E(expr(q.operands,q.ops))}</p><div class="do-alignment">${table([q.operands[0],...q.alignChoices],2,lang,{rowLabels:[T(lang,'Top','上行'),'A','B','C']})}</div>`;return `<p class="do-equation">${E(expr(q.operands,q.ops))}</p>`;}
function columnSteps(a,b,op,lang){const p=precision([a,b]),av=units(a,p),bv=units(b,p),end=av+(op==='+'?bv:-bv),answer=fixed(end,p),w=Math.max(a.split('.')[0].length,b.split('.')[0].length,answer.split('.')[0].length)+p,aa=String(av).padStart(w,'0').split('').map(Number),bb=String(bv).padStart(w,'0').split('').map(Number),names={0:['ones','個'],1:['tenths','十分之一'],2:['hundredths','百分之一'],'-1':['tens','十'],'-2':['hundreds','百'],'-3':['thousands','千']},out=[];
const draw=(i,note,top=null)=>table([a,b],p,lang,{op,active:i,top})+`<p>${E(note)}</p>`;let carry=0;
for(let i=w-1;i>=0;i--){const place=p-(w-1-i),name=names[place][lang==='zh'?1:0],count=n=>lang==='zh'?(place===0?n+' 個一':n+' 個'+name):n+' '+(n===1?name.slice(0,-1):name);if(op==='+'){const sum=aa[i]+bb[i]+carry,digit=sum%10,next=Math.floor(sum/10);out.push(draw(i,T(lang,`${aa[i]} + ${bb[i]}${carry?' + '+carry:''} = ${count(sum)}. Write ${digit}${next?'; exchange 10 for 1 in the next place':''}.`,`${aa[i]} + ${bb[i]}${carry?' + '+carry:''} = ${count(sum)}，寫${digit}${next?'，把10個換成左邊1個':''}。`)));carry=next;}else{if(aa[i]<bb[i]){let j=i-1;while(j>=0&&aa[j]===0)j--;if(j<0)throw Error('negative subtraction');
// Exchange one place at a time so the row has the same value on every page.
for(let k=j;k<i;k++){
 const from=p-w+1+k,to=from+1;
 const before=aa[k+1];
 aa[k]--;aa[k+1]+=10;
 const one=names[from][0].slice(0,-1),many=names[to][0];
 const cn=t=>t===0?'一':names[t][1];
 out.push(draw(k+1,T(lang,
  'Exchange 1 '+one+' for 10 '+many+'. Now there are '+before+' + 10 = '+aa[k+1]+' '+many+'.',
  '把 1 個'+cn(from)+'換成 10 個'+cn(to)+'。現在有 '+before+' + 10 = '+aa[k+1]+' 個'+cn(to)+'。'),aa));
}
}const digit=aa[i]-bb[i];out.push(draw(i,T(lang,`${aa[i]} − ${bb[i]} = ${count(digit)}.`,`${aa[i]} − ${bb[i]} = ${count(digit)}。`),aa));}}
out.push(table([a,b],p,lang,{op,result:answer})+`<p>${E(T(lang,'Keep the answer point in the same column.','答案的小數點也要對齊。'))}</p>`);return out;}
// Keep Learn examples independent of the practice bank.
const demo=(numbers,ops,unit,en,zh,pairFirst=false)=>({operands:numbers.split(' '),ops,unit,story:[en,zh],pairFirst});
const practiceModels=[
 [
  demo('14.7 3.26','+','m','Join 14.7 m and 3.26 m of ribbon. What is the total length?','把 14.7 米和 3.26 米的絲帶接起來，全長多少米？'),
  demo('18 0.65','+','kg','An 18 kg box needs 0.65 kg of wrapping. Find the packed mass.','箱子重 18 公斤，包裝材料重 0.65 公斤。包裝後共重多少公斤？'),
  demo('6.03 0.8','+','L','Add 0.8 L to 6.03 L of water. How much is there now?','在 6.03 升水中加入 0.8 升水，現在共有多少升水？')
 ],[
  demo('6.85 5.76','+','km','Walk 6.85 km on Saturday and 5.76 km on Sunday. How far altogether?','星期六走了 6.85 公里，星期日走了 5.76 公里。兩天共走了多少公里？'),
  demo('23.7 8.46','+','kg','A cart weighs 23.7 kg and the boxes weigh 8.46 kg. Find their total mass.','手推車重 23.7 公斤，箱子共重 8.46 公斤。連車帶箱共重多少公斤？'),
  demo('11.36 4.64','+','L','A tank has 11.36 L of water. Another 4.64 L fills it. Find its capacity.','水箱裏有 11.36 升水，再加 4.64 升便滿。容量是多少升？')
 ],[
  demo('8.03 3.57','-','m','Cut 3.57 m from 8.03 m of fabric. How much is left?','從 8.03 米長的布剪去 3.57 米，餘下多少米？'),
  demo('30 7.86','-','L','Drain 7.86 L from 30 L of water. How much remains?','原有 30 升水，排走 7.86 升，餘下多少升？'),
  demo('6.40 6.4','-','kg','Two parcels weigh 6.40 kg and 6.4 kg. What is the difference?','兩個包裹分別重 6.40 公斤和 6.4 公斤，相差多少公斤？')
 ],[
  demo('7.65 2.84 2.35','++','km','Add 7.65 km, 2.84 km and 2.35 km. Make a whole number first.','把 7.65、2.84 和 2.35 公里相加，先湊成整數。'),
  demo('15.8 4.37 0.2','++','kg','Combine 15.8 kg, 4.37 kg and 0.2 kg of rice. Which pair makes it easier to find the total mass? Find the total.','把 15.8、4.37 和 0.2 公斤的米混合。先把哪兩份相加較方便？共重多少公斤？'),
  demo('0.46 0.79 1.75','++','L','Mix 0.46 L, 0.79 L and 1.75 L of juice. Make 1.25 L first, then find the total.','把 0.46、0.79 和 1.75 升果汁混合。先湊成 1.25 升，再求總量。',true)
 ],[
  demo('16 2.45 0.7','+-','L','Start with 16 L of water. Add 2.45 L and use 0.7 L. How much is left?','原有 16 升水，加入 2.45 升後用去 0.7 升。餘下多少升？'),
  demo('7.65 1.8 2.25','-+','m','Use 1.8 m of a 7.65 m rope, then buy 2.25 m more. How much rope do you have?','原有 7.65 米繩，用去 1.8 米，再買入 2.25 米。現有多少米繩？'),
  demo('15 6.35 8.65','--','kg','From 15 kg of rice, sell 6.35 kg and then 8.65 kg. How much is left?','原有 15 公斤米，先後售出 6.35 公斤和 8.65 公斤。還餘多少公斤？')
 ],[
  demo('50 23.50 9.80','--','dollars','Pay $50 for a $23.50 book and a $9.80 pen. How much change do you get?','一本書售 23.50 元，一枝筆售 9.80 元。付 50 元，應找回多少元？'),
  demo('6.5 1.85 0.9','-+','L','Pour out 1.85 L from 6.5 L of juice and add 0.9 L. Find the new amount.','原有 6.5 升果汁，倒出 1.85 升，再加入 0.9 升。現有多少升？'),
  demo('40 13.60 6.40','--','dollars','You have $40. Spend $13.60 on food and $6.40 on a drink. How much remains?','你有 40 元，買了 13.60 元的食物和 6.40 元的飲品。還餘多少元？')
 ]
];
const examples=i=>root.MathQuizP4DecimalOpsData.lessons[i].together.concat(practiceModels[i]);
function pages(i,q,lang){const original=q.operands,o=q.ops,group=i===3&&o==='++'&&original.length===3,
a=group&&!q.pairFirst?[original[0],original[2],original[1]]:original,
unit=lang==='zh'?({m:'米',km:'公里',kg:'公斤',L:'升',dollars:'元'}[q.unit]||q.unit):q.unit,
p=precision(a),values=totals(a,o),num=s=>`<p class="do-equation">${E(s)}</p>`,say=(en,zh)=>`<p>${E(T(lang,en,zh))}</p>`,out=[num(q.story?q.story[lang==='zh'?1:0]:expr(original,o)),table(original,p,lang,{op:o})+say('Add end zeros to show equal places. The values stay the same.','補上末端零以顯示相同數位，數值不變。')];
if(group){
  out.push(num('('+a[0]+' + '+a[1]+') + '+a[2]+' = '+values[1]+' + '+a[2])+
    (a===original?say('The first two amounts make 1.25 L. Add the last amount to that pair.','首兩份水合共 1.25 升，再加上最後一份。'):
    say('Add the first and last numbers to make a whole number. Then add the middle number.','首尾兩個數相加得整數，再加上中間的數。')));
}
for(let j=0;j<o.length;j++)out.push(...columnSteps(values[j],a[j+1],o[j],lang));
out.push(num(expr(original,o)+' = '+values.at(-1)+(unit?' '+unit:''))+say('Compare with your estimate. Does the size make sense?','與估計比較，答案的大小合理嗎？'));
if(i===4)out.push(num('8.5 − 2 − 1 = 5.5')+num('8.5 − (2 − 1) = 7.5')+say('Subtraction cannot freely change grouping. Keep the two steps in order.','減法不能隨意改變組合，應依次計算兩步。'));
return out;}
const estimateDefs=[{id:'e1',a:['18.65','7.8'],o:'+',unit:'dollars'},{id:'e2',a:['12','4.85'],o:'-',unit:'m'},{id:'e3',a:['25','8.65','4.4'],o:'--',unit:'dollars'}];
const workDefs=[{id:'w1',story:['Two books cost $5.75 and $3.6. Find the total.','兩本書售5.75元及3.6元，求總價。']},{id:'w2',story:['A ribbon is 8 m. Cut off 2.46 m. Find the length left.','絲帶長8米，剪去2.46米，求餘下長度。']},{id:'w3',story:['Start with 4.25 L. Add 1.8 L, then use 0.65 L. How much remains?','原有4.25升，加入1.8升，再用去0.65升，餘下多少升？']}];
function extras(store,lang){const t=(a,b)=>T(lang,a,b);return `<details class="do-estimates" ${estimateOpen?'open':''}><summary>${t('Estimate, then check','先估計，再核對')}</summary><p>${t('Keep an estimate and reason before revealing.','先保留估計及理由，才揭示答案。')}</p>${estimateDefs.map(({id,a,o,unit})=>{const v=store.state.estimates[id],u=unit==='dollars'?t('dollars','元'):t('m','米');return `<article><h3>${expr(a,o)} ${u}</h3>${!v?`<form id="do-est-${id}"><label for="do-guess-${id}">${t('About how much?','大約多少？')}</label><input id="do-guess-${id}" inputmode="decimal" maxlength="80" required><label for="do-reason-${id}">${t('Why?','為甚麼？')}</label><textarea id="do-reason-${id}" maxlength="400" required></textarea><p id="do-error-${id}" role="status"></p><button>${t('Keep estimate','保留估計')}</button></form>`:`<p class="saved" data-do-estimate="${id}">${E(v.guess)} ${u} · ${E(v.reason)}</p>${!v.revealed?`<button data-do-reveal="${id}">${t('Show exact amount','顯示準確的量')}</button>`:`<p data-do-exact="${id}">${totals(a,o).at(-1)} ${u}</p><form id="do-reflect-${id}"><label for="do-reflection-${id}">${t('Was the estimate useful?','估計有幫助嗎？')}</label><textarea id="do-reflection-${id}" maxlength="800">${E(v.reflection)}</textarea><button>${t('Save note','儲存筆記')}</button></form>`}`}</article>`}).join('')}</details><details class="do-notebook" ${notebookOpen?'open':''}><summary>${t('Keep my written columns','保留我的直式')}</summary><p>${t('Use spaces and new lines. You may describe a paper drawing. This is not automatically marked.','用空格及換行排列，也可描述紙上直式。本紀錄不自動評分。')}</p>${workDefs.map(({id,story})=>{const w=store.state.columns[id]||{};return `<article><h3>${E(story[lang==='zh'?1:0])}</h3>${['first','retry'].filter(k=>w[k]).map(k=>`<h4>${k==='first'?t('First work','原作'):t('Supported revision','支援後修訂')}</h4><pre class="do-work">${E(w[k].work)}</pre><p>${E(w[k].unit)} · ${E(w[k].help)||t('Help not recorded','未記錄協助')}</p>`).join('')}${!w.retry?`<form id="do-work-${id}"><label for="do-columns-${id}">${w.first?t('Revision: columns and explanation','修訂：直式及解釋'):t('My columns and explanation','我的直式及解釋')}</label><textarea class="do-work" id="do-columns-${id}" maxlength="800" required></textarea><label for="do-unit-${id}">${t('Answer unit','答案單位')}</label><input id="do-unit-${id}" maxlength="80"><label for="do-help-${id}">${t('Help received','獲得的協助')}</label><input id="do-help-${id}" maxlength="300"><button>${w.first?t('Keep revision','保留修訂'):t('Keep first work','保留原作')}</button></form>`:''}</article>`}).join('')}</details>`;}
function render(l,store,{T:t}){estimateOpen=document.querySelector('.do-estimates')?.open??estimateOpen;notebookOpen=document.querySelector('.do-notebook')?.open??notebookOpen;const lang=document.documentElement.lang.startsWith('zh')?'zh':'en',list=examples(l.model),q=list[Math.min(example,list.length-1)],p=pages(l.model,q,lang),i=Math.min(step,p.length-1);lastStep=p.length-1;return `<section class="model do-model"><h2>${t('See one step','看一步')}</h2><label for="do-example">${t('Try these numbers','試這些數')}<select id="do-example">${list.map((v,j)=>`<option value="${j}" ${j===example?'selected':''}>${E(expr(v.operands,v.ops))}</option>`).join('')}</select></label><div class="do-step" aria-live="polite">${p[i]}</div><div class="actions"><button id="do-back" ${i===0?'disabled':''}>${t('Previous step','上一步')}</button><button id="do-next" ${i===p.length-1?'disabled':''}>${t('Next step','下一步')}</button></div></section>${l.model===5?extras(store,lang):''}`;}
function bind(store,{render,saveResult}){const on=(id,event,fn)=>document.getElementById(id)?.addEventListener(event,fn);on('do-back','click',()=>{step=Math.max(0,step-1);render('',step===0?'do-next':'do-back')});on('do-next','click',()=>{step++;render('',step===lastStep?'do-back':'do-next')});on('do-example','change',e=>{example=Number(e.target.value);step=0;render('','do-example')});for(const{id}of estimateDefs){on('do-est-'+id,'submit',e=>{e.preventDefault();const guess=document.getElementById('do-guess-'+id).value,reason=document.getElementById('do-reason-'+id).value;if(!parseDecimal4N7(guess)||!reason.trim()){document.getElementById('do-error-'+id).textContent=T(document.documentElement.lang.startsWith('zh')?'zh':'en','Write a number and a reason.','請填數值及理由。');return;}saveResult(store.estimate(id,{guess:parseDecimal4N7(guess).text,reason}),e.target.id,'p4-status')});document.querySelector(`[data-do-reveal="${id}"]`)?.addEventListener('click',()=>saveResult(store.reveal(id),'','p4-status'));on('do-reflect-'+id,'submit',e=>{e.preventDefault();saveResult(store.reflect(id,document.getElementById('do-reflection-'+id).value),e.target.id,'p4-status')});}for(const{id}of workDefs)on('do-work-'+id,'submit',e=>{e.preventDefault();saveResult(store.columnAttempt(id,{work:document.getElementById('do-columns-'+id).value,unit:document.getElementById('do-unit-'+id).value,help:document.getElementById('do-help-'+id).value}),e.target.id,'p4-status')});}
root.MathQuizP4DecimalOps={precision,units,fixed,expr,totals,table,columnSteps,diagram,examples,pages,estimateDefs,workDefs,render,bind};
})(typeof window!=='undefined'?window:globalThis);
