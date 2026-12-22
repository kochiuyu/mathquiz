(()=>{
'use strict';
function setup(){
 const example=document.querySelector('.mq-worked-example');
 if(!example||document.getElementById('bridge-step'))return;
 const id=example.dataset.workedExample, count=id==='count';
 if(!count&&id!=='p2-subzeros')return;
 const zh=new URLSearchParams(location.search).get('lang')==='zh',t=(a,b)=>zh?b:a;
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
 const tasks=count?[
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
 const picture=count?'<div class="dots">'+Array.from({length:answer},(_,i)=>'<i aria-label="'+t('counter','圓片')+'" role="img">'+(!n?i+1:'')+'</i>').join('')+'</div>':n===0?'<b>500 = 400 + 100<br> = 400 + 90 + 10<br>500 − 268 = 232</b>':n===1?'400 = 300 + 100<br>100 = ? × 10 + 10 × 1':'';
 box.innerHTML=`<section><b>${n+1} / 3 · ${[t('Watch','看一看'),t('Together','一起試'),t('On your own','自己試')][n]}</b><h3 tabindex="-1" id="bridge-q">${question}</h3>${picture}<output aria-live="polite"></output><div></div><button type="button" class="quiet">${t('Back to lesson','返回課堂')}</button></section>`;
 const panel=box.firstChild,msg=panel.querySelector('output'),actions=msg.nextElementSibling;
 panel.lastElementChild.onclick=()=>{reset();box.firstChild.focus()};
 function next(){
 actions.innerHTML='<button type="button">'+(n===2?t('Try again','再試一次'):t('Next →','下一步 →'))+'</button>';
 actions.firstChild.onclick=()=>show((n+1)%3);
 if(n===2){
 const practice=document.querySelector(count?'a.mq-path-phase[href*="stage=practice"]':'a.mq-path-phase[href*="stage=easy"]');
 if(practice){const link=document.createElement('a');link.href=practice.href;link.textContent=t('Practise','自己練習');if(!count&&new URLSearchParams(location.search).get('stage')==='easy')link.onclick=e=>{const jump=document.querySelector('.mq-try-now');if(jump){e.preventDefault();reset();jump.click()}};actions.prepend(link)}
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
 msg.textContent=(missed?t('You kept trying! ','你堅持再試，成功了！'):t('That’s right! ','答對了！'))+(count?t(answer+' counters.',answer+' 個圓片。'):n===1?'400 = 300 + 90 + 10':'363 + 237 = 600');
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
