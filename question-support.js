/* Teaching support only: no attempts, completion flags, stars or storage writes. */
(()=>{'use strict';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick=(x,zh)=>Array.isArray(x)?x[zh?1:0]:String(x??'');
const shown=new Map();
const edits=[
 ['Write the numeral:','Write the number:'],['Write the numeral shown','Write the number shown'],
 ['Write your own columns on paper.','Line up the place values as you calculate.'],
 ['Write the column on paper, then record both parts.','Use column division. Enter the quotient and remainder.'],
 ['Explain the places on paper.','Think about the value of each digit as you multiply.'],
 ['After making your own estimate on paper,','After making your own estimate,'],
 ['在紙上自行列直式。','計算時對齊數位。'],
 ['先在紙上寫直式，再記兩項。','用直式除法，填寫商和餘數。'],
 ['在紙上說明各數位。','相乘時想想各數字的數值。'],
 ['先在紙上自作估計','先自行估計'],
 ['from least to greatest','from smallest to largest'],['from greatest to least','from largest to smallest'],
 ['least-to-greatest','smallest-to-largest'],['greatest-to-least','largest-to-smallest'],
 ['State the','Write the'],['State whether','Choose whether'],['Determine the','Find the'],
 ['Read the supplied diagram: the ribbon','Look at the picture. The ribbon'],['Read the supplied diagram:','Look at the picture.'],['Read this supplied diagram:','Look at the picture.'],
 ['Give the quotient and remainder.','Write the division answer (quotient) and the amount left over (remainder).'],
 ['Give the quotient, then the remainder.','Write the division answer (quotient), then the amount left over (remainder).'],
 ['Give that subtotal, then the whole total.','Write the total of that pair first. Then write the total of all three numbers.'],
 ['fully immersed','completely under water'],['fully covered','completely under water'],
 ['displaces','pushes out'],['the displaced water','the water pushed out'],
 ['intermediate amount','answer to the first step'],['consecutive days','days in a row'],
 ['originally marked share','part marked at the start'],['perpendicular height','height at a right angle to the base'],
 ['Find the change and new amount.','How much does it change? How much is there now?'],
 ['Read this labelled note-value token.','Look at the value written on this note token.'],
 ['寫出數字：','寫出這個數：'],['讀提供的圖：','看圖。'],['按故事寫出方程。','根據故事，寫出左右兩邊相等的算式（方程）。'],
 ['求改變量及新數量。','先求增加或減少了多少，再求現在有多少。'],
 ['列方程及求x。','先用x列方程，再求x的值。'],['說出中間量。','說出第一步算得的數量。']
];
function prompt(q,zh=false){let s=pick(q.prompt,zh);for(const [a,b] of edits)s=s.split(a).join(b);return zh?s.replace(/。\s*(?=\S)/g,'。\n'):s.replace(/([.?])\s+(?=[A-Z])/g,'$1\n');}
function hint(q,zh=false){if(q.operation==='circle'&&q.areaFigure?.dimension==='radius')return zh?'題目已給半徑，用π × 半徑 × 半徑求面積。':'The radius is already given. Find the area with π × radius × radius.';return pick(q.hint,zh);}
function instruction(q,zh=false,batch=false){const T=(a,b)=>zh?b:a;
 if(batch)return T('Type your answer.','填好答案。');
 if(q.type==='choice')return T('Choose one answer from the list.','從選單選一個答案。');
 if(q.type==='names')return T('Tick every name that fits. You can tick more than one.','勾選所有適用的名稱，可以選多個。');
 if(q.type==='order')return T('Put one number in each box, in the order the question asks for.','按題目要求的次序，每格填一個數。');
 if(q.type==='parts'||q.type==='fields')return T('Read the label above each box. Put each part of your answer in its own box.','先看每格上方的名稱，再把答案的各部分填進對應的格。');
 if(q.type==='factorlist')return T('Write all the factors. Put a comma between numbers, like 1,2,4.','寫出所有因數，用逗號分隔，例如1,2,4。');
 if(q.type==='clock24')return T('Write hours, a colon, then minutes. Use two digits for each, like 07:05.','先寫時，再寫冒號和分，各用兩位數，例如07:05。');
 if(q.type==='fraction')return T('Use / for a fraction, like 3/4. A mixed number looks like 1 3/4.','分數可用/輸入，例如3/4；帶分數可輸入1 3/4。');
 if(q.type==='equation')return T('Write a number sentence with the letter and an = sign.','用字母和等號，寫出兩邊相等的算式。');
 if(q.type==='expression')return T('Use the letter for the unknown number. You do not need an = sign.','用字母表示未知數，不需要等號。');
 if(q.type==='estimate')return T('Make your own sensible guess first. Keep it, then check.','先寫自己的合理估計，保留它，再核對。');
 return T('Write your answer in the box. Then press Check answer.','在格內填答案，再按「核對答案」。');
}
function answer(q,zh=false){
 const a=String(q.answer??''),option=v=>pick(q.options?.find(o=>String(o[0])===v)?.[1]||v,zh);
 if(q.type==='choice')return option(a);
 if(q.type==='names')return a.split(',').map(option).join(zh?'、':', ');
 const labels=q.fields||q.labels;
 if(labels)return a.split(',').map((v,i)=>pick(labels[i]||'',zh)+': '+v).join(zh?'；':'; ');
 if(q.type==='order')return a.split(',').join(' → ');
 if(['p6-finddistance','p6-findtime'].includes(q.lesson)&&q.unitLabel)return a+' '+pick(q.unitLabel,zh);
 return a+(q.unit?' '+q.unit:'');
}
const extra={
 'p6-keepequal':[['Subtract 1.5 from both sides: x = 4 − 1.5 = 2.5. Check: 2.5 + 1.5 = 4.','兩邊同減1.5：x = 4 − 1.5 = 2.5。核對：2.5 + 1.5 = 4。']],
 'p6-coefficients':[['37/10 is 3.7. Subtract 0.7 on both sides: 0.5x = 3. Divide both sides by 0.5: x = 6.','37/10就是3.7。兩邊同減0.7：0.5x = 3。兩邊同除以0.5：x = 6。']],
 'p6-brackets':[['Divide both sides by 0.5: x + 1.5 = 6. Subtract 1.5 on both sides: x = 4.5.','兩邊同除以0.5：x + 1.5 = 6。兩邊同減1.5：x = 4.5。']],
 'p6-liketerms':[['2 lots of x plus 3 lots of x make 5 lots of x. So 5x = 6. Divide both sides by 5: x = 6/5.','2個x加3個x，合共5個x。所以5x = 6。兩邊同除以5：x = 6/5。']],
 'p6-originalamount':[['Three fifths of x is 15. One fifth is 15 ÷ 3 = 5 m. All five fifths: 5 × 5 = 25 m.','x的五分之三是15米。五分之一是15 ÷ 3 = 5米。五分之五是5 × 5 = 25米。']],
 'p6-shapeequation':[['Area = base × height ÷ 2, so 3.5 × x ÷ 2 = 35/8. Multiply both sides by 2, then divide by 3.5: x = 2.5 cm.','面積＝底×高÷2，所以3.5 × x ÷ 2 = 35/8。兩邊同乘2，再同除以3.5：x = 2.5厘米。']],
 'p6-substitute':[['One fifth is 17.1 ÷ 3 = 5.7 m. The whole is 5.7 × 5 = 28.5 m. Check: 28.5 × 3/5 = 17.1 m.','五分之一是17.1 ÷ 3 = 5.7米。全長是5.7 × 5 = 28.5米。核對：28.5 × 3/5 = 17.1米。']]
};
function columns(q,zh){const names=zh?['個位','十位','百位','千位']:['Ones','Tens','Hundreds','Thousands'],a=q.operands[0],b=q.operands[1],size=Math.max(String(a).length,String(b).length),x=String(a).padStart(size,'0').split('').reverse().map(Number),y=String(b).padStart(size,'0').split('').reverse().map(Number),out=[];let carry=0;
 for(let i=0;i<size;i++){
  if(q.op==='+'){const n=x[i]+y[i]+carry;out.push(`${names[i]}: ${x[i]} + ${y[i]}${carry?' + '+carry:''} = ${n}.`+(n>=10?(zh?` 寫${n%10}，向左進1。`:` Write ${n%10} here and carry 1 to the column on the left.`):''));carry=n>=10?1:0;}
  else{if(x[i]<y[i]){let j=i+1;while(j<size&&x[j]===0)j++;if(j===size)return [];x[j]--;for(let k=j-1;k>i;k--)x[k]=9;x[i]+=10;out.push(zh?`這一位不足減，從較大的數位交換，使這一位有${x[i]}個單位。`:`There are too few in this column. Exchange from the higher places to make ${x[i]} units in this column.`);}out.push(`${names[i]}: ${x[i]} − ${y[i]} = ${x[i]-y[i]}.`);}
 }
 out.push(`${a} ${q.op==='-'?'−':'+'} ${b} = ${q.answer}`);return out;
}
function steps(lesson,q,zh=false){
 const solution=window.MathQuizWorkedModels?.solution(lesson,q,zh);
 if(solution)return solution.steps;
 const T=(a,b)=>zh?b:a, out=[];
 if(q.hint)out.push(hint(q,zh));
 if(extra[lesson.id])out.push(...extra[lesson.id].map(s=>pick(s,zh)));
 else if(lesson.id==='p3-readfive')out.push('60000 + 1000 + 0 + 40 + 2 = 61042.');
 else if(q.feedback||q.why)out.push(pick(q.feedback||q.why,zh));
 else if(q.visual?.kind==='place'){const n=q.visual.n,h=Math.floor(n/100),t=Math.floor(n/10)%10,o=n%10;out.push(T(`${h} hundreds, ${t} tens and ${o} ones: ${h*100} + ${t*10} + ${o} = ${n}.`,`${h}個百、${t}個十、${o}個一：${h*100} + ${t*10} + ${o} = ${n}。`));}
 else if(q.operands?.length===2&&q.type==='number'&&['+','-'].includes(q.op))out.push(...columns(q,zh));
 else if(q.visual?.kind==='groups')out.push(Array(q.visual.count).fill(q.visual.size).join(' + ')+' = '+q.answer);
 else if(q.visual?.kind==='multgroups')out.push(q.visual.counts.join(' + ')+' = '+q.visual.counts.reduce((a,b)=>a+b,0));
 else if(q.strips)out.push(`${q.strips} × 10 = ${q.answer} cm`);
 else if(q.convert&&q.m!==undefined)out.push(`${q.m} × 100 + ${q.cm} = ${q.answer} cm`);
 else if(q.a!==undefined&&q.b!==undefined&&q.type==='number')out.push(`${q.a} × ${q.b} = ${q.answer}`);
 else if(q.g!==undefined&&q.s!==undefined&&!q.build)out.push(`${q.g} × ${q.s} = ${q.g*q.s}`);
 else if(q.type==='parts'&&q.operands&&q.pair){const [i,j]=q.pair;out.push(`${q.operands[i]} + ${q.operands[j]} = ${q.answer.split(',')[0]}; ${q.answer.split(',')[0]} + ${q.operands.find((_,k)=>k!==i&&k!==j)} = ${q.answer.split(',')[1]}`);}
 else if(q.type==='parts'&&q.operands?.length===3&&q.op==='-')out.push(`${q.operands[0]} − ${q.operands[1]} = ${q.answer.split(',')[0]}; ${q.answer.split(',')[0]} − ${q.operands[2]} = ${q.answer.split(',')[1]}`);
 else if(q.a!==undefined&&q.b!==undefined&&q.k!==undefined)out.push(`${q.k} × ${q.b} = ${q.answer.split(',')[0]}; ${q.answer.split(',')[0]} ${q.op} ${q.answer.split(',')[1]} = ${q.answer.split(',')[2]}`);
 return [...new Set(out.filter(Boolean))];
}
function staticPicture(html,key){if(!html)return '';const t=document.createElement('template');t.innerHTML=html;
 t.content.querySelectorAll('form,button,input,select,textarea,label,script').forEach(n=>n.remove());
 t.content.querySelectorAll('[aria-live]').forEach(n=>n.removeAttribute('aria-live'));
 const ids=new Map();t.content.querySelectorAll('[id]').forEach(n=>{const old=n.id,v='example-'+key+'-'+old;ids.set(old,v);n.id=v;});
 for(const n of t.content.querySelectorAll('*'))for(const a of [...n.attributes]){let v=a.value;if(a.name.startsWith('on'))n.removeAttribute(a.name);else if(['aria-labelledby','aria-describedby','for'].includes(a.name))n.setAttribute(a.name,v.split(' ').map(x=>ids.get(x)||x).join(' '));else if(v.includes('#'))n.setAttribute(a.name,v.replace(/#([\w:.-]+)/g,(match,id)=>ids.has(id)?'#'+ids.get(id):match));}
 return t.innerHTML;
}
function example(lesson,q,picture='',zh=false,guided=false,nextHeading){if(!q)return '';const T=(a,b)=>zh?b:a,key=lesson.id;let text=prompt(q,zh),work=steps(lesson,q,zh),result=answer(q,zh);
 const models=window.MathQuizWorkedModels;
 const fresh=!guided&&models?.model(lesson.id,zh);
 if(fresh){
  text=fresh.text; work=fresh.steps; result=fresh.answer; picture=fresh.picture;
 }else if(models){
  result=models.solution(lesson,q,zh)?.answer??result;
  picture=models.board(lesson.id,zh)||picture;
 }
 // Estimation needs a different modelled collection/calculation, keeping the pupil's first guess meaningful.
 if(q.type==='estimate'||lesson.id==='estimate'){
  picture='';
  if(q.mode==='calculation'){const subtract=q.op==='-'||q.ops==='-';text=T(subtract?'Estimate 397 − 198.':'Estimate 198 + 304.',subtract?'估算397 − 198。':'估算198 + 304。');work=[T(subtract?'Use nearby easy numbers: 400 − 200 = 200.':'Use nearby easy numbers: 200 + 300 = 500.',subtract?'用附近容易計算的數：400 − 200 = 200。':'用附近容易計算的數：200 + 300 = 500。'),T(subtract?'Now calculate exactly: 397 − 198 = 199. Our estimate of 200 is close.':'Now calculate exactly: 198 + 304 = 502. Our estimate of 500 is close.',subtract?'再準確計算：397 − 198 = 199。估計的200很接近。':'再準確計算：198 + 304 = 502。估計的500很接近。')];result=T(subtract?'About 200. Other sensible estimates can work too.':'About 500. Other sensible estimates can work too.',subtract?'約200。也可以有其他合理估計。':'約500。也可以有其他合理估計。');}
  else{text=T('A small tray has 10 counters. A big tray looks about three times as full. About how many counters might it have?','小盤有10個圓片，大盤看來大約有三盤那麼多。大盤大約有多少個圓片？');work=[T('Use the small tray as a guide: 10 + 10 + 10 = 30.','以小盤作參考：10 + 10 + 10 = 30。'),T('Keep the estimate of 30. Then count to check. An estimate does not have to be exact.','保留30這個估計，再點算核對。估計不必完全準確。')];result=T('About 30 counters.','約30個圓片。');}
 }
 const previous=[...document.querySelectorAll('[data-worked-example]')].find(e=>e.dataset.workedExample===key);
 if(previous)shown.set(key,previous.open);
 const open=shown.get(key)!==false;
 return `<details class="mq-worked-example" data-worked-example="${E(key)}" ${open?'open':''}><summary>${T('See how to do one','先看一道示範')}</summary><div class="mq-example-body"><p class="mq-example-note">${guided&&q.type!=='estimate'&&lesson.id!=='estimate'?T('Try this example yourself below. Then have a go at a new question.','先在下方試做這道示範題，再做一道新題目。'):T('Follow the steps to see how to solve it.','跟着步驟看看怎樣做。')}</p><h2>${T('Read the question','看清題目')}</h2><p class="mq-example-question">${E(text)}</p><div class="mq-example-picture">${staticPicture(picture,key)}</div><h2>${T('Work it out','一步一步想')}</h2><ol class="mq-example-steps">${work.map(s=>`<li>${E(s)}</li>`).join('')}</ol><p class="mq-example-answer"><strong>${T('Answer: ','答案：')}${E(result)}</strong></p></div></details>${nextHeading===null?'':`<h2 class="mq-your-turn">${E(nextHeading?pick(nextHeading,zh):T('Your turn','輪到你了'))}</h2>`}`;
}
document.addEventListener('toggle',e=>{const key=e.target.dataset?.workedExample;if(key)shown.set(key,e.target.open);},true);
window.MathQuizQuestionSupport={prompt,hint,instruction,answer,steps,example};
})();
