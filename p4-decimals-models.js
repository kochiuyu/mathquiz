((root)=>{'use strict';
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),T=(lang,en,zh)=>lang==='zh'?zh:en,places=[['Ones','個位'],['Tenths','十分位'],['Hundredths','百分位'],['Thousandths','千分位'],['Ten-thousandths','萬分位']];
function fixed(n,p=4){const s=String(n).padStart(p+1,'0');return s.slice(0,-p)+'.'+s.slice(-p);}
function trim(s){return s.includes('.')?s.replace(/0+$/,'').replace(/\.$/,''):s;}
function reading(s,lang){const digits=lang==='zh'?['零','一','二','三','四','五','六','七','八','九']:['zero','one','two','three','four','five','six','seven','eight','nine'],small=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],tens=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'],[a,b]=s.split('.'),n=+a;const whole=lang==='zh'?(n<10?digits[n]:(Math.floor(n/10)===1?'':digits[Math.floor(n/10)])+'十'+(n%10?digits[n%10]:'')):(n<20?small[n]:tens[Math.floor(n/10)]+(n%10?' '+small[n%10]:''));return whole+(b?T(lang,' point ','點')+b.split('').map(x=>digits[+x]).join(lang==='zh'?'':' '):'');}
function grid(n,d,lang){const count=Math.max(1,Math.ceil(n/d)),cols=10,rows=d/cols,size=20,gap=10,left=40,top=30,ht=rows*size+32;return `<svg class="de-grid" viewBox="0 0 280 ${top+count*ht}" role="img" aria-label="${esc(T(lang,`${n} shaded parts, ${d} equal parts in each whole.`,`${n}小份已塗色，每個整體有${d}等份。`))}">${Array.from({length:count},(_,u)=>`<g data-de-whole="${u}">${Array.from({length:d},(_,j)=>`<rect class="de-cell" data-shaded="${u*d+j<n?1:0}" x="${left+(j%cols)*size}" y="${top+u*ht+Math.floor(j/cols)*size}" width="20" height="20" fill="${u*d+j<n?'#17685a':'#fff'}" stroke="#708b81" stroke-width=".7"/>`).join('')}<text x="140" y="${top+u*ht+rows*size+20}" text-anchor="middle">${T(lang,'1 whole','1個整體')}</text></g>`).join('')}</svg>`;}
function chart(value,lang,highlight=0){const [whole,part='']=value.split('.'),ds=[whole,...part.padEnd(4,'0').split('')];return `<div class="de-table-wrap"><table class="de-place-table"><caption>${T(lang,'Place value · end zeros fill the chart','數位表・以末端零填滿表格')}</caption><thead><tr>${places.map((p,i)=>`<th scope="col" ${i===highlight?'class="de-focus"':''}>${i===0?T(lang,'Whole part','整數部分'):p[lang==='zh'?1:0]}</th>`).join('')}</tr></thead><tbody><tr>${ds.map((d,i)=>`<td ${i===highlight?'class="de-focus"':''}>${esc(d)}</td>`).join('')}</tr></tbody></table></div>`;}
function chain(level,lang){const unit=['1','0.1','0.01','0.001','0.0001'];return `<svg class="de-chain" viewBox="0 0 300 110" role="img" aria-label="${esc(T(lang,`One ${unit[level-1]} part is enlarged and split into ten equal parts. Each is ${unit[level]}.`,`把一份${unit[level-1]}放大，分成十等份，每份是${unit[level]}。`))}"><text x="150" y="19" text-anchor="middle">${T(lang,'Enlarged: ','放大：')}${unit[level-1]}</text>${Array.from({length:10},(_,j)=>`<rect class="de-chain-cell" x="${30+24*j}" y="35" width="24" height="30" fill="${j===0?'#17685a':'#fff'}" stroke="#708b81"/>`).join('')}<text x="150" y="94" text-anchor="middle">${T(lang,'Each part: ','每份：')}${unit[level]}</text></svg>`;}
function diagram(q,lang){if(q.kind==='grid')return grid(q.n,q.den,lang);if(q.kind==='fraction')return `<p class="de-number" aria-label="${esc(T(lang,`${q.n} over ${q.den}`,`${q.n}/${q.den}`))}">${q.n}/${q.den}</p>`;if(q.kind==='compare')return `<p class="de-number de-compare"><span>${esc(q.a)}</span><span aria-label="${T(lang,'comparison sign','比較符號')}">?</span><span>${esc(q.b)}</span></p>`;if(q.kind==='unit')return '';return `<p class="de-number">${esc(q.value)}</p>`;}
function asDecimal(s){if(!s.includes('/'))return s;const a=s.split(' '),fraction=a.at(-1).split('/').map(Number),whole=a.length===2?+a[0]:0;return trim(fixed(whole*10000+fraction[0]*10000/fraction[1]));}
function formFeedback(q,lang){return q.decimalSpec.mode==='places'?T(lang,`Same value. Write ${q.decimalSpec.places} decimal places.`,`數值相等，請寫成${q.decimalSpec.places}個小數位。`):T(lang,'Same value. This box asks for a whole-number count or digit.','數值相等，本欄要填整數個數或數字。');}
// These demonstrations do not read from independent exercises.
const shaded=(n,den)=>({kind:'grid',n,den,answer:String(n/den),
 prompt:['What decimal is shaded?','塗色部分用小數怎樣表示？'],
 hint:den===10?['Count the shaded tenths.','數一數塗了色的十分之一有多少個。']:['Each full row is one tenth. Each square is one hundredth.','每整行佔十分之一，每格佔百分之一。'],
 feedback:[n>den?'One whole and '+(n-den)+' more tenths.':n+' of the '+den+' equal parts are shaded.',n>den?'1 個整體和 '+(n-den)+' 個十分之一。':'平均分成 '+den+' 份，其中 '+n+' 份塗了色。']});
const comparison=(a,b,en,zh)=>({kind:'compare',a,b,answer:+a===+b?'=':+a<+b?'<':'>',
 prompt:['Choose <, = or >.','填上 <、= 或 >。'],feedback:[en,zh]});
const illustrations=[
 [shaded(2,10),shaded(8,10),shaded(14,10)],
 [shaded(34,100),shaded(7,100),shaded(60,100),
  {kind:'grid',removeWhole:true,n:152,den:100,answer:'0.52',prompt:['Remove one full grid. What decimal part of a grid is still shaded?','拿走一整版，餘下的塗色部分佔一版的多少？用小數表示。'],feedback:['52 squares remain. Each is one hundredth.','還有 52 格，每格佔一版的百分之一。']}],
 [
  {kind:'place',value:'1.2046',place:4,prompt:['What is the ten-thousandths digit?','萬分位的數字是甚麼？'],answer:'6',feedback:['The fourth digit after the point is 6. Its value is 0.0006.','小數點後第 4 個數字是 6，代表 0.0006。']},
  {kind:'place',value:'3.4891',place:2,prompt:['What is the value of the hundredths digit?','百分位的數字代表多少？'],answer:'0.08',feedback:['8 hundredths make 0.08.','8 個百分之一是 0.08。']},
  {kind:'place',value:'6.0375',place:1,prompt:['What is the tenths digit?','十分位的數字是甚麼？'],answer:'0',feedback:['The first digit after the point is 0. The 3 is in the hundredths place.','小數點後第 1 個數字是 0。3 在百分位。']},
  {kind:'place',difference:true,value:'4.3619',place:2,prompt:['How much greater is the value of the digit 6 than 0.0006?','數字 6 代表的數值比 0.0006 大多少？'],answer:'0.0594',feedback:['600 ten-thousandths less 6 ten-thousandths leaves 594 ten-thousandths.','600 個萬分之一減去 6 個萬分之一，餘下 594 個萬分之一。']}
 ],
 [comparison('2.090','2.09','The final zero adds no thousandths.','末尾的 0 表示沒有多加千分之一。'),
  {kind:'zeros',value:'0.36',answer:'0.3600',prompt:['Write this number to four decimal places.','把這個數寫成四位小數。'],hint:['Keep both digits in their places. Add zeros at the end.','保持原來的數位，在末尾補 0。'],feedback:['0.3600 still means 36 hundredths.','0.3600 仍是 36 個百分之一。']},
  comparison('5.008','5.08','8 thousandths is less than 8 hundredths.','8 個千分之一比 8 個百分之一小。')],
 [comparison('0.50','0.5','50 hundredths equals 5 tenths.','50 個百分之一等於 5 個十分之一。'),
  comparison('6.12','6.2','Compare the tenths first. 1 tenth is less than 2 tenths.','先比較十分位，1 個十分之一比 2 個十分之一小。'),
  comparison('7.03','7','Both have 7 ones. Only the first has 3 hundredths.','兩數的個位都是 7，前者多了 3 個百分之一。')],
 [
  {kind:'unit',value:'$3.08',answer:'308',prompt:['How many cents is $3.08?','3.08 元等於多少仙？'],hint:['Each dollar is 100 cents.','1 元等於 100 仙。'],feedback:['300 + 8 = 308 cents.','300 + 8 = 308 仙。']},
  {kind:'unit',value:'76',answer:'0.76',prompt:['How many dollars is 76 cents?','76 仙等於多少元？'],hint:['Each cent is one hundredth of a dollar.','1 仙是 1 元的百分之一。'],feedback:['76 ÷ 100 = 0.76 dollars.','76 ÷ 100 = 0.76 元。']},
  {kind:'unit',value:'2.045 L',answer:'2045',prompt:['How many mL is 2.045 L?','2.045 升等於多少毫升？'],hint:['One litre is 1000 mL.','1 升等於 1000 毫升。'],feedback:['2 L is 2000 mL. Add 45 mL to get 2045 mL.','2 升是 2000 毫升，加上 45 毫升，共 2045 毫升。']}
 ]
];
const examples=kind=>root.MathQuizP4DecimalsData.lessons[kind].together.concat(illustrations[kind]);
function pages(kind,q,lang){const num=x=>`<p class="de-number">${esc(x)}</p>`,say=x=>`<p>${esc(x)}</p>`;
 const i=lang==='zh'?1:0,question=say(q.prompt[i])+diagram(q,lang);
 if(q.removeWhole){
  const left=q.n-q.den;
  return [question,num('152/100 = 1.52')+say(T(lang,'Remove one full grid of 100 squares.','拿走一整版，共 100 格。'))+num('152 − 100 = '+left),grid(left,q.den,lang)+num('1.52 − 1 = '+q.answer)+say(q.feedback[i])];
 }
 if(q.difference){
  return [question,chart(q.value,lang,2)+say(T(lang,'The 6 is in the hundredths place. Compare both amounts in ten-thousandths.','6 在百分位。把兩個數都化成萬分之幾來比較。'))+num('0.06 = 0.0600'),num('0.0600 − 0.0006 = '+q.answer)+say(q.feedback[i])];
 }
 if(q.kind==='grid'||q.kind==='fraction')return [question,say(q.hint[i])+num(q.n+'/'+q.den),num(q.answer)+say(q.feedback[i])+say(reading(q.answer,lang))];
 if(q.kind==='reading')return [diagram(q,lang),diagram(q,lang)+say(T(lang,'Read each digit after the point, including zeros.','小數點後每個數字都要讀，包括零。')),say(reading(q.value,lang))];
 if(q.kind==='place')return [question,chart(q.value,lang,q.place)+chain(q.place,lang),say(q.feedback[lang==='zh'?1:0])];
 if(q.kind==='zeros')return [question,diagram(q,lang)+say(q.hint[i]),num(q.answer)+say(q.feedback[lang==='zh'?1:0])];
 if(q.kind==='compare'){
  const pair=[q.a,q.b].map(asDecimal);
  const places=Math.max(...pair.map(x=>(x.split('.')[1]||'').length));
  const digits=pair.map(x=>{const [whole,part='']=x.split('.');return [whole,...part.padEnd(places,'0')]});
  const first=digits[0].findIndex((x,j)=>x!==digits[1][j]);
  const heads=['1','0.1','0.01','0.001','0.0001'].slice(0,places+1);
  const table=`<div class="de-table-wrap"><table class="de-place-table"><caption>${T(lang,'Value of each place','每個數位的單位')}</caption><thead><tr>${heads.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${digits.map(row=>`<tr>${row.map((x,j)=>`<td ${j===first?'class="de-focus"':''}>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  return [question,num(q.a+' ? '+q.b)+table+say(T(lang,'Read across from the left. Where do the digits first differ?','從左至右看，哪一欄的數字最先不同？')),num(q.a+' '+q.answer+' '+q.b)+say(q.feedback[i])];
 }
 return [say(q.prompt[lang==='zh'?1:0]),num(q.value)+say(q.hint[i]),say(q.feedback[lang==='zh'?1:0])];
}
let step=0,example=0,units=0,place=1;
function builder(lang){const values=[10000,1000,100,10,1],value=trim(fixed(units));return `<details class="de-builder"><summary>${T(lang,'Build a decimal','建立小數')}</summary><p>${T(lang,'Choose a unit, then add or remove one.','選一種單位，再加一份或減一份。')}</p><label for="de-place">${T(lang,'Unit to change','要改變的單位')}</label><select id="de-place">${places.map((p,i)=>`<option value="${i}" ${place===i?'selected':''}>${p[lang==='zh'?1:0]} (${trim(fixed(values[i]))})</option>`).join('')}</select>${chart(fixed(units),lang,place)}${place?chain(place,lang):''}<p class="de-number" id="de-built" role="status">${value}</p><div class="actions"><button id="de-minus" ${units<values[place]?'disabled':''}>${T(lang,'Remove one','減一份')}</button><button id="de-plus" ${units+values[place]>99999?'disabled':''}>${T(lang,'Add one','加一份')}</button><button id="de-zero">${T(lang,'Start at zero','由零開始')}</button></div><p>${T(lang,'Model only. Changing it does not add quiz marks.','只屬模型，改動不會增加小測分數。')}</p></details>`;}
function render(l,store,h){const lang=root.MathQuizP4Learn?.lang||document.documentElement.lang.slice(0,2),qs=examples(l.model),q=qs[Math.min(example,qs.length-1)],ps=pages(l.model,q,lang),n=Math.min(step,ps.length-1);return `<section class="model de-model"><h2>${h.T('See one step','看一步')}</h2><label for="de-example">${h.T('Example','例子')}</label><select id="de-example">${qs.map((_,i)=>`<option value="${i}" ${i===example?'selected':''}>${i+1}</option>`).join('')}</select><div class="de-step">${ps[n]}</div><div class="actions"><button id="de-back" ${n===0?'disabled':''}>${h.T('Previous step','上一步')}</button><button id="de-next" ${n===ps.length-1?'disabled':''}>${h.T('Next step','下一步')}</button></div></section>${l.model<4?builder(lang):''}`;}
function bind(store,{render}){const redraw=(id,b=false)=>{render('',id);if(b)document.querySelector('.de-builder').open=true;const target=document.getElementById(id);if(target?.disabled&&id==='de-next')document.getElementById('de-back').focus();else if(target?.disabled&&id==='de-back')document.getElementById('de-next').focus();else target?.focus();};document.getElementById('de-next')?.addEventListener('click',()=>{step++;redraw('de-next')});document.getElementById('de-back')?.addEventListener('click',()=>{step=Math.max(0,step-1);redraw('de-back')});document.getElementById('de-example')?.addEventListener('change',e=>{example=+e.target.value;step=0;redraw('de-example')});document.getElementById('de-place')?.addEventListener('change',e=>{place=+e.target.value;redraw('de-place',true)});document.getElementById('de-plus')?.addEventListener('click',()=>{units=Math.min(99999,units+[10000,1000,100,10,1][place]);redraw('de-plus',true)});document.getElementById('de-minus')?.addEventListener('click',()=>{units=Math.max(0,units-[10000,1000,100,10,1][place]);redraw('de-minus',true)});document.getElementById('de-zero')?.addEventListener('click',()=>{units=0;redraw('de-zero',true)});}
root.MathQuizP4Decimals={grid,chart,chain,diagram,reading,asDecimal,formFeedback,examples,pages,render,bind,fixed,trim};
})(window);
