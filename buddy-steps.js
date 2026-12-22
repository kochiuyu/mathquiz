(()=>{
'use strict';
function setup(){
 const example=document.querySelector('.mq-worked-example');
 if(!example||document.getElementById('bridge-step'))return;
 const id=example.dataset.workedExample, count=id==='count';
 const zh=new URLSearchParams(location.search).get('lang')==='zh',t=(a,b)=>zh?b:a;
 const primaryOne=!id.startsWith('p2-');
 // Each row contains a model, a supported calculation and a new problem.
 const lessons={
 add:['3 + 2 = 5','● ● ●  +  ● ●','Join both groups.','把兩組合起來。','4 + 3 = ?','● ● ● ●  +  ● ● ●',7,'Start at 4. Count on three times.','從 4 開始，向上數三次。','6 + 3 = ?',9,'Count on from 6.','從 6 開始向上數。'],
 bonds:['3 + 5 = 8','8 − 3 = 5','Take one part away to find the other.','從總數減去一部分，就找到另一部分。','4 + ? = 9','9 − 4 = ?',5,'Count from 4 up to 9.','從 4 數到 9，數了多少步？','? + 6 = 13',7,'Take 6 away from 13.','從 13 減去 6。'],
 takeaway:['7 − 2 = 5','● ● ● ● ●  × ×','Cross out two. Count what stays.','劃去兩個，數數剩下多少。','9 − 3 = ?','● ● ● ● ● ●  × × ×',6,'Count only the dots.','只數剩下的圓點。','12 − 4 = ?',8,'Take away 2 to reach 10, then take away 2 more.','先減 2 到 10，再減 2。'],
 columnadd:['23 + 14 = 37','20 + 10 = 30 · 3 + 4 = 7','Add ones to ones and tens to tens.','個位加個位，十位加十位。','34 + 25 = ?','30 + 20 = 50 · 4 + 5 = 9',59,'Join 5 tens and 9 ones.','把 5 個十和 9 個一合起來。','46 + 32 = ?',78,'Add 6 and 2, then the tens.','先算 6 加 2，再算十位。'],
 addthree:['6 + 5 + 4 = 15','6 + 4 = 10 · 10 + 5 = 15','Find a pair that makes ten.','找出可以湊成十的兩個數。','7 + 4 + 3 = ?','7 + 3 = 10',14,'Add the 4 to 10.','把 4 加到 10。','8 + 9 + 2 = ?',19,'Pair 8 with 2 first.','先把 8 和 2 相加。'],
 columnsubtract:['56 − 23 = 33','33 + 23 = 56','Check by adding back what you took away.','加回減去的數來驗算。','68 − 24 = ?','60 − 20 = 40 · 8 − 4 = 4',44,'Join the tens and ones.','把十位和個位的結果合起來。','97 − 35 = ?',62,'Your answer plus 35 should equal 97.','答案加 35 應等於 97。'],
 'p2-carry':['148 + 125 = 273','8 + 5 = 13 · 4 + 2 + 1 = 7','Trade 10 ones for 1 ten. Add it in the tens column.','把 10 個一換成 1 個十，記得加在十位。','236 + 147 = ?','6 + 7 = 13',383,'Write 3 ones. Carry 1 ten.','個位寫 3，向十位進 1。','358 + 267 = ?',625,'Check both the ones and the tens for exchanges.','看看個位和十位是否都要進位。'],
 'p2-smartadd':['25 + 16 + 75 = 116','25 + 75 = 100','Pair numbers that make a hundred.','先找出能湊成一百的數。','40 + 27 + 60 = ?','40 + 60 = 100',127,'Which number is left to add?','還剩哪個數未加？','35 + 48 + 65 = ?',148,'Try 35 and 65 together.','先把 35 和 65 相加。'],
 'p2-borrow':['154 − 128 = 26','154 = 100 + 40 + 14','Exchange a ten for ten ones. Now subtract 8 from 14.','把 1 個十換成 10 個一，再從 14 減去 8。','263 − 137 = ?','263 = 200 + 50 + 13',126,'Use 13 ones and 5 tens.','用 13 個一和 5 個十來算。','472 − 246 = ?',226,'Trade one ten. How many tens remain?','換走 1 個十後，還有多少個十？'],
 'p2-repeated':['3 + 3 + 3 = 9','3 × 3 = 9','Each group has three. Count the groups.','每組有三個，數數有多少組。','4 + 4 + 4 = ?','4 × 3 = ?',12,'Add 4 to 8.','把 4 加到 8。','5 × 4 = ?',20,'Add four lots of 5.','把 4 個 5 相加。'],
 'p2-share':[t('12 buns, 3 trays. How many per tray?','12 個包平均放在 3 個盤，每盤多少個？'),'12 ÷ 3 = 4','Give each tray one bun at a time.','每次在每個盤放一個包。',t('15 buns shared equally on 3 trays. How many per tray?','15 個包平均放在 3 個盤，每盤多少個？'),'3 × ? = 15',5,'Count in threes to 15.','每次加 3，數到 15。',t('24 buns shared equally on 4 trays. How many per tray?','24 個包平均放在 4 個盤，每盤多少個？'),6,'Multiply your answer by 4 to check.','把答案乘 4 來驗算。'],
 'p2-group':[t('12 buns, 4 per bag. How many bags?','12 個包，每袋裝 4 個，要多少袋？'),'12 ÷ 4 = 3','Count how many groups of four you can make.','數數可以分成多少組，每組 4 個。',t('20 buns, 5 per bag. How many bags?','20 個包，每袋裝 5 個，要多少袋？'),'5 + 5 + 5 + 5 = 20',4,'Count the fives.','數數有多少個 5。',t('35 buns, 5 per bag. How many bags?','35 個包，每袋裝 5 個，要多少袋？'),7,'How many jumps of 5 reach 35?','每次跳 5，要跳多少次才到 35？']
 };
 const row=Object.hasOwn(lessons,id)?lessons[id]:null;
 if(!count&&id!=='p2-subzeros'&&!row)return;
 const root=document.createElement('div');
 root.id='bridge-step';
 root.innerHTML=`<style>
 #bridge-step{margin:8px 0 12px;font:500 16px/1.45 system-ui;color:#153f39}
 #bridge-step section{padding:12px;background:#eff9f4;border:1px solid #abd8c7;border-radius:18px}
 #bridge-step button,#bridge-step a{box-sizing:border-box;min-height:44px;display:inline-flex;align-items:center;justify-content:center;padding:9px 12px;margin:3px 3px 3px 0;border-radius:14px;font:700 16px/1.35 system-ui;background:#106655;color:white;border:0;text-decoration:none}
 #bridge-step .quiet{background:white;color:#185449;border:1px solid #9ec8bd}
 #bridge-step h3{font:750 18px/1.35 system-ui;margin:6px 0;color:#173e37}
 #bridge-step input{box-sizing:border-box;width:94px;min-height:46px;border:2px solid #59877e;color:#143b37;background:white;border-radius:10px;font:700 20px system-ui;text-align:center}
 #bridge-step .dots{display:grid;grid-template-columns:repeat(5,30px);gap:7px;margin:12px auto;width:178px}
 #bridge-step i{display:grid;place-items:center;width:30px;height:30px;background:#147261;border-radius:50%;color:white;font:700 16px system-ui}
 #bridge-step output{display:block;margin:6px 0;font-weight:650;color:#643d10}
 #bridge-step :focus-visible{outline:3px solid #4267be;outline-offset:2px}
 @media print{#bridge-step{display:none}}
 </style><div></div>`;
 example.before(root);
 const box=root.lastElementChild;
 const start=t('Try with your buddy','跟伙伴試一試');
 const tasks=row?[
 [row[0],null,t(row[2],row[3])],
 [row[4],row[6],t(row[7],row[8])],
 [row[9],row[10],t(row[11],row[12])]
 ]:count?[
 [t('Point to each counter once.','每個圓片只指一次。'),3,t('The last number tells us how many.','最後數到的數就是總數。')],
 [t('Count from left to right. How many?','由左至右數，有多少個？'),5,t('Touch one circle for each number you say.','每說一個數，就指一個圓片。')],
 [t('Your turn. How many counters?','自己試，有多少個圓片？'),7,t('Count the top row, then keep counting below.','先數上排，再接着數下排。')]
 ]:[
 [t('500 − 268 · Start with 500','500 − 268 · 先看 500'),0,t('Trade 1 hundred for 10 tens, then 1 ten for 10 ones.','把 1 百換成 10 十，再把 1 十換成 10 個一。')],
 [t('400 − 156 · After both trades, how many tens are left?','400 − 156 · 換了兩次後，十位還有多少個十？'),9,t('You had 10 tens and traded one for 10 ones.','原有 10 個十，拿走 1 個十換成 10 個一。')],
 [t('Now solve 600 − 237.','自己計算 600 − 237。'),363,t('Regroup 600 as 5 hundreds, 9 tens and 10 ones. Start with the ones.','把 600 換成 5 百、9 十和 10 個一。先算個位。')]
 ];
 function reset(){
 box.innerHTML='<button type="button">'+start+' →</button>';
 box.firstChild.onclick=()=>show(0);
 }
 function show(n){
 const [question,answer,clue]=tasks[n];
 const picture=row?(n===2?'':'<b>'+row[n?5:1]+'</b>'):count?'<div class="dots">'+Array.from({length:answer},(_,i)=>'<i aria-label="'+t('counter','圓片')+'" role="img">'+(!n?i+1:'')+'</i>').join('')+'</div>':n===0?'<b>500 = 400 + 100<br> = 400 + 90 + 10<br>500 − 268 = 232</b>':n===1?'400 = 300 + 100<br>100 = ? × 10 + 10 × 1':'';
 box.innerHTML=`<section><b>${n+1} / 3 · ${[t('Watch','看一看'),t('Together','一起試'),t('On your own','自己試')][n]}</b><h3 tabindex="-1" id="bridge-q">${question}</h3>${picture}<output aria-live="polite"></output><div></div><button type="button" class="quiet">${t('Back to lesson','返回課堂')}</button></section>`;
 const panel=box.firstChild,msg=panel.querySelector('output'),actions=msg.nextElementSibling;
 panel.lastElementChild.onclick=()=>{reset();box.firstChild.focus()};
 function next(){
 actions.innerHTML='<button type="button">'+(n===2?t('Try again','再試一次'):t('Next →','下一步 →'))+'</button>';
 actions.firstChild.onclick=()=>show((n+1)%3);
 if(n===2){
 const practice=document.querySelector(primaryOne?'a.mq-path-phase[href*="stage=practice"]':'a.mq-path-phase[href*="stage=easy"]');
 if(practice){const link=document.createElement('a');link.href=practice.href;link.textContent=t('Practise','自己練習');if(!primaryOne&&new URLSearchParams(location.search).get('stage')==='easy')link.onclick=e=>{const jump=document.querySelector('.mq-try-now');if(jump){e.preventDefault();reset();jump.click()}};actions.prepend(link)}
 }
 }
 if(!n){msg.textContent=clue;next()}
 else{
 actions.innerHTML='<input aria-labelledby="bridge-q" inputmode="numeric" autocomplete="off" maxlength="4"> <button type="button">'+t('Check','核對')+'</button>';
 let missed=false;
 const field=actions.firstChild;
 function check(){
 const v=field.value.trim().replace(/[０-９]/g,c=>String(c.charCodeAt(0)-65296));
 if(!/^\d+$/.test(v)){msg.textContent=t('Enter a number.','請輸入數字。');field.focus();return}
 if(+v!==answer){missed=true;msg.textContent=t('Try again. ','再試試。')+clue;field.focus();field.select();return}
 msg.textContent=(missed?t('You kept trying! ','你堅持再試，成功了！'):t('That’s right! ','答對了！'))+(row?(question.includes('=')?question.replace('?',answer):String(answer)):count?t(answer+' counters.',answer+' 個圓片。'):n===1?'400 = 300 + 90 + 10':'363 + 237 = 600');
 next();actions.firstChild.focus();
 }
 actions.lastChild.onclick=check;
 field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();check()}};
 }
 panel.querySelector('h3').focus({preventScroll:true});panel.scrollIntoView({block:'center'});
 }
 reset();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();
