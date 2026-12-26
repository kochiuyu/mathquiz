(()=>{'use strict';let step=0,variant=0,flipped=false,pair=0;
const examples={tens:[[24,30],[36,40]],split:[[23,14],[32,23]],carry:[[46,28],[57,36]],three:[[307,24],[999,99]],story:[[18,24],[26,35]]};
function steps(a,b,T){
 const out=[],places=['ones','tens','hundreds','thousands','ten-thousands'],zh=['個位','十位','百位','千位','萬位'];
 const digits=String(a).split('').reverse().map(Number);
 for(const row of [0,1]){
  const scale=row?10:1,m=row?Math.floor(b/10):b%10;
  if(!m){
   out.push({row,value:0,display:'0',text:T(`${a} × 0 = 0. There are no ones in ${b}.`,`${b} 的個位是 0，所以 ${a} × 0 = 0。`)});
   continue;
  }
  let carry=0,display=row?'0':'';
  if(row)out.push({row,value:0,display,text:T(`Now multiply by ${m*10}. There are no extra ones. Write 0 in the ones column first.`,`現在乘 ${m*10}。整十數的個位是 0，先在個位寫 0。`)});
  digits.forEach((d,i)=>{
   const k=i+row,v=d*m+carry,last=i===digits.length-1;
   const calc=`${d} × ${m}${carry?' + '+carry:''} = ${v}`;
   carry=Math.floor(v/10);
   const written=last?v:v%10;
   display=written+display;
   const move=!carry?'':last?T(` Write ${carry} in the ${places[k+1]} column too.`,`再在${zh[k+1]}寫 ${carry}。`):T(` Carry ${carry} to the ${places[k+1]} column.`,`向${zh[k+1]}進 ${carry}。`);
   out.push({row,value:Number(display),display,carry:!last&&carry?String(carry).padEnd(k+2," "):"",text:T(`${calc}. Write ${v%10} in the ${places[k]} column.`,`${calc}。在${zh[k]}寫 ${v%10}。`)+move});
  });
  out.push({row,value:a*m*scale,display,text:row?T(`${a} × ${m*10} = ${a*m} tens = ${a*m*10}.`,`${a} × ${m*10} = ${a*m} 個十 = ${a*m*10}。`):T(`Ones row complete. ${a} × ${m} = ${a*m}.`,`個位那一行算好了。${a} × ${m} = ${a*m}。`)});
 }
 return out;
}
function render(l,store,{T,L,E}){let body='';
 if(l.model==='group'){const n=store.state.inquiry,arr=[25,18,4],pairs=[[0,2,1],[0,1,2],[1,2,0]],p=pairs[pair];body=`<p>25 × 18 × 4</p>${!n.prediction?`<p>${T('Which pair first? Save your prediction in Investigate.','先乘哪一對？到「探究」保留預測。')}</p><a href="${location.pathname}?${new URLSearchParams({...Object.fromEntries(new URLSearchParams(location.search)),stage:'investigate'})}">${T('Predict and test','預測及試驗')}</a>`:`<p class="saved">${E(n.prediction)}</p><p>${arr[p[0]]} × ${arr[p[1]]} = ${arr[p[0]]*arr[p[1]]}; ${arr[p[0]]*arr[p[1]]} × ${arr[p[2]]} = 1800</p><button id="model-pair">${T('Try another pair','試另一對')}</button>`}`;
 }else{const [a,b]=examples[l.model][variant],ss=steps(a,b,T),max=ss.length+1,s=Math.min(step,max),one=s?ss.slice(0,s).filter(x=>x.row===0).at(-1):null,ten=s?ss.slice(0,s).filter(x=>x.row===1).at(-1):null;
 const row=(label,value)=>`<tr><th scope="row">${label}</th>${String(value??'').padStart(5,' ').split('').map(v=>`<td>${v===' '?'':v}</td>`).join('')}</tr>`;
 const carried=ss[s-1]?.carry;
 const shown=s>0?ss[Math.min(s-1,ss.length-1)].text:T('Start at the ones. Show one step at a time.','從個位開始，逐步查看。');
 body=`${l.model==='story'?`<p>${T(`${a} boxes. ${b} pencils in each. How many pencils?`,`${a}盒，每盒${b}枝鉛筆，共有多少枝？`)}</p>`:''}<p class="large-number">${flipped?b:a} × ${flipped?a:b}</p>${flipped?`<p>${T(`The product stays the same. Below, we still split ${b} into tens and ones.`,`積不變。下方的直式仍把 ${b} 分成幾個十和幾個一。`)}</p>`:''}${['split','tens'].includes(l.model)?`<div role="img" aria-label="${T(`${a} rows of ${b}. ${b%10?`Split each row into ${b-b%10} and ${b%10}.`:""}`,`每行 ${b} 格，共 ${a} 行。${b%10?`每行分成 ${b-b%10} 格和 ${b%10} 格。`:""}`)}"><div style="display:flex;height:46px;border:2px solid #34694f"><div style="flex:${b-b%10};background:#cdeade"></div>${b%10?`<div style="flex:${b%10};background:#f9e5af;box-shadow:inset 2px 0 #34694f"></div>`:''}</div><p>${a} × ${b-b%10}${b%10?` + ${a} × ${b%10}`:''}</p></div>`:''}${l.model==='tens'?`<p>${T(`${b/10} tens: ${a} × ${b/10}, then × 10.`,`${b/10}個十：${a} × ${b/10}，再 × 10。`)}</p>`:''}<table class="mult-column" style="table-layout:auto;font-variant-numeric:tabular-nums"><caption>${T('Place-value columns','位值直式')}</caption><thead><tr><th scope="col" style="width:auto">${T('Row','行')}</th>${[T('Ten-thousands','萬'),T('Thousands','千'),T('Hundreds','百'),T('Tens','十'),T('Ones','個')].map((x,i)=>`<th scope="col" aria-label="${x}" style="font-size:.875rem;white-space:nowrap">${T(10**(4-i),x)}</th>`).join('')}</tr></thead><tbody>${carried?row(T('Carry','進位'),carried):''}${row('',a)}${row('×',b)}${one?row(T('Ones row','個位那行'),one.display):''}${ten?row(T('Tens row','十位那行'),ten.display):''}${s===max?row(T('Total','總積'),a*b):''}</tbody></table><p aria-live="polite">${s===max?T(`Add ${a*(b%10)} + ${a*Math.floor(b/10)*10} = ${a*b}.`,`相加：${a*(b%10)} + ${a*Math.floor(b/10)*10} = ${a*b}。`):E(shown)}</p><div class="actions"><button id="model-back" ${s?'':'disabled'}>${T('Previous step','上一步')}</button><button id="model-next"  ${s>=max?'disabled':''}>${T('Next step','下一步')}</button><button id="model-reset">${T('Start again','重新開始')}</button><button id="model-example">${T('Another example','另一例子')}</button><button id="model-flip">${T('Swap factor order','交換因數次序')}</button></div>`;
 }
 if(l.model==='story'){const e=store.state.estimates.e1;body+=`<section><h3>${T('Estimate first: 398 × 27','先估計：398 × 27')}</h3>${!e?`<form id="estimate-e1"><label for="guess-e1">${T('Your estimate (0–999999)','你的估計（0至999999）')}</label><input id="guess-e1" inputmode="numeric" maxlength="6" required><label for="estimate-reason-e1">${T('Which easy numbers?','用了哪些方便數？')}</label><input id="estimate-reason-e1" maxlength="800" required><button>${T('Keep my estimate','保留我的估計')}</button></form>`:`<p class="saved">${T('Original estimate','原估計')}: ${E(e.guess)} · ${E(e.reason)}</p>${!e.revealed?`<label><input type="checkbox" id="calculated-e1">${T('I calculated on paper','我已在紙上計算')}</label><button id="estimate-reveal">${T('Show exact product','顯示準確積')}</button>`:`<p class="exact-product">398 × 27 = 10746</p><form id="reflection-e1"><label for="estimate-reflection-e1">${T('Compare your estimate. What helped?','比較你的估計，甚麼有幫助？')}</label><textarea id="estimate-reflection-e1" maxlength="800">${E(e.reflection)}</textarea><button>${T('Save comparison','儲存比較')}</button></form>`}`}</section>`;}
 return `<div class="model"><h2>${T('Try the model','試用模型')}</h2>${body}</div>`;
}
function bind(store,{render,saveResult}){const on=(id,fn)=>document.getElementById(id)?.addEventListener('click',()=>{fn();render('',id);if(document.getElementById(id)?.disabled)document.getElementById(id==='model-next'?'model-back':'model-next')?.focus()});on('model-back',()=>step--);on('model-next',()=>step++);on('model-reset',()=>step=0);on('model-example',()=>{variant=1-variant;step=0});on('model-flip',()=>{flipped=!flipped;step=0});on('model-pair',()=>pair=(pair+1)%3);
 document.getElementById('estimate-e1')?.addEventListener('submit',e=>{e.preventDefault();const guess=window.MathQuizP4Store.canonical({type:'number',maxAnswer:999999},document.getElementById('guess-e1').value);saveResult(guess!==null&&store.estimate('e1',{guess,reason:document.getElementById('estimate-reason-e1').value}),'estimate-e1','p4-status')});
 document.getElementById('estimate-reveal')?.addEventListener('click',()=>saveResult(document.getElementById('calculated-e1').checked&&store.reveal('e1'),'','p4-status'));
 document.getElementById('reflection-e1')?.addEventListener('submit',e=>{e.preventDefault();saveResult(store.reflect('e1',document.getElementById('estimate-reflection-e1').value),'reflection-e1','p4-status')});
}
window.MathQuizP4Multiply={render,bind,steps};})();
