((r)=>{'use strict';
const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),T=(l,a,b)=>l==='zh'?b:a,L=(a,l)=>Array.isArray(a)?a[l==='zh'?1:0]:a;
let orientation='v',scale=50,revealed=false,number=246,place=100,bookOpen=false;
const round=(n,p)=>Math.floor((n+p/2)/p)*p;
function visual(v,lang='en'){const h=v.orientation==='h',s=Number(v.scale),values=v.values;if(![10,50,100].includes(s)||values.length!==3||values.some(n=>!Number.isFinite(n)||n<0||n>6*s))return `<p role="status">${T(lang,'This scale does not fit six intervals. Keep the counts; choose another scale.','此刻度放不進六格，保留數量並另選刻度。')}</p>`;
let svg='';for(let i=0;i<=6;i++){const p=h?92+i*36:218-i*28;svg+=h?`<path d="M${p} 36V218" stroke="#c2cfc5"/><text data-tick="${i*s}" x="${p}" y="242" text-anchor="middle">${i*s}</text>`:`<path d="M62 ${p}H332" stroke="#c2cfc5"/><text data-tick="${i*s}" x="54" y="${p+5}" text-anchor="end">${i*s}</text>`;}
values.forEach((n,i)=>{const x=h?92:92+i*82,y=h?55+i*55:218-n/s*28,w=h?n/s*36:36,height=h?30:n/s*28;svg+=`<rect data-bar="${i}" data-value="${n}" x="${x}" y="${y}" width="${w}" height="${height}" fill="#32674b" stroke="#153e29"/><text x="${h?82:x+18}" y="${h?y+21:244}" text-anchor="${h?'end':'middle'}">${E(v.shortLabels?String(i+1):L(v.categories[i],lang))}</text>`;});
const desc=T(lang,h?'Horizontal chart. ':'Vertical chart. ',h?'橫向圖。':'直向圖。')+T(lang,'Each interval: ','每格：')+s+' '+L(v.unit,lang)+'. '+values.map((n,i)=>v.pending?.[i]?L(v.categories[i],lang)+T(lang,' pending',' 未填'):L(v.categories[i],lang)+': '+n/s+' '+T(lang,n===s?'interval from zero':'intervals from zero','格，由零起')).join('; ');
return `<figure class="ba-chart"><figcaption><strong>${E(L(v.title,lang))}</strong><br>${E(L(v.unit,lang))} · ${T(lang,'each interval','每格')} ${s}</figcaption><svg viewBox="0 30 360 230" width="360" role="img" aria-label="${E(desc)}"><title>${E(desc)}</title>${svg}<path d="${h?'M92 36V218H308':'M62 50V218H332'}" fill="none" stroke="#203c31" stroke-width="2"/></svg>${v.shortLabels?`<ol class="ba-key">${v.categories.map(c=>`<li>${E(L(c,lang))}</li>`).join('')}</ol>`:''}</figure>`;}
function diagram(q,lang){if(q.chart)return visual(q.chart,lang);if(q.tokens)return `<div class="ba-packets" aria-label="${q.stickers?T(lang,'Sticker packs','貼紙包'):T(lang,'Supplied packets; ten counters in each','提供的包，每包十粒籌碼')}">${q.tokens.map(i=>`<span>${E(L(q.categories[i],lang))} × 10</span>`).join('')}</div>`;return '';}
const samples=[{scale:10,raw:[34,46,58],rounding:'10',labels:[['Pencils','鉛筆'],['Pens','原子筆'],['Erasers','擦膠']]},{scale:50,raw:[150,250,300],rounding:'exact',labels:[['Story','故事'],['Science','科學'],['History','歷史']]},{scale:100,raw:[157,246,302],rounding:'100',labels:[['Art','美術'],['Music','音樂'],['Sport','體育']]}];
function table(v,lang){return `<table class="ba-table"><caption>${T(lang,'Exact and plotted counts','準確數量及圖示數量')}</caption><thead><tr><th>${T(lang,'Category','類別')}</th><th>${T(lang,'Exact','準確')}</th><th>${T(lang,'To plot','圖示數量')}</th><th>${T(lang,'Bar','棒長')}</th></tr></thead><tbody>${v.labels.map((c,i)=>`<tr><th>${E(c)}</th><td>${E(v.raw[i])}</td><td>${E(v.rounded[i])}</td><td>${E(v.bars[i])} ${T(lang,+v.bars[i]===1?'interval':'intervals','格')}</td></tr>`).join('')}</tbody></table>`;}
function findings(v){const expected=v.raw.map(n=>v.rounding==='exact'?+n:round(+n,+v.rounding));return {rounding:expected.every((n,i)=>n===+v.rounded[i]),fit:v.rounded.every(n=>+n<=6*+v.scale),bars:v.rounded.every((n,i)=>+n===+v.bars[i]*+v.scale)};}
function saved(v,o,lang,heading){const t=(a,b)=>T(lang,a,b),f=findings(v);return `<section class="ba-saved"><h3>${E(heading)}</h3><p class="saved">${E(v.source)} · ${E(v.rule)}</p>${table(v,lang)}${visual({orientation:o,scale:+v.scale,values:v.bars.map(n=>+n*+v.scale),categories:v.labels,title:v.title,unit:v.unit,shortLabels:true},lang)}<p>${t('Rounding','近似值')}: ${f.rounding?t('matches','相符'):t('compare again','再比較')} · ${t('Bars and table','棒形與次數表')}: ${f.bars&&f.fit?t('match','相符'):t('compare again','再比較')}</p><p>${E(v.help)||t('Help not recorded.','未記錄協助。')}</p></section>`;}
const select=(id,label,value,options)=>`<label for="${id}">${label}</label><select id="${id}" required><option value="">—</option>${options.map(([v,n])=>`<option value="${v}" ${String(value)===String(v)?'selected':''}>${n}</option>`).join('')}</select>`;
const input=(id,label,value='',max=80)=>`<label for="${id}">${label}</label><input id="${id}" value="${E(value)}" maxlength="${max}" required>`;
function builder(store,lang){const t=(a,b)=>T(lang,a,b),c=store.state.charts[orientation]||{},d=c.draft||{},o=orientation;return `<section class="model ba-model"><h2>${t('Make a chart','製作圖表')}</h2><p>${t('Use a supplied table or your own counts. Six intervals; no bars are filled in for you.','用提供的次數表或自己的數量。格紙有六格，棒形由你填寫。')}</p><button id="ba-orientation">${o==='v'?t('Switch to horizontal','改為橫向'):t('Switch to vertical','改為直向')}</button><p>${o==='v'?t('Vertical chart','直向圖'):t('Horizontal chart','橫向圖')}</p><details><summary>${t('Supplied tables','提供的次數表')}</summary><p>${t('Practice examples, not your collected data.','練習例子，不是你收集的資料。')}</p>${samples.map(x=>`<p>${x.labels.map((c,i)=>E(L(c,lang))+': '+x.raw[i]).join(' · ')}. ${x.rounding==='exact'?t('Use exact counts.','用準確數量。'):t('Round to nearest '+x.rounding+'.','取至最接近的'+x.rounding+'。')} ${t('Suggested scale','建議每格')} ${x.scale}.</p>`).join('')}</details>${['first','retry'].filter(k=>c[k]).map(k=>saved(c[k],o,lang,k==='first'?t('My original chart','我的原圖'):t('My supported revision','支援後修訂'))).join('')}${!c.retry?`<form id="ba-builder">${input('ba-title',t('Title','標題'),d.title)}${input('ba-unit',t('Counted unit','點算單位'),d.unit)}${input('ba-source',t('Source: example or own collection','來源：例子或自己收集'),d.source,300)}<details><summary>${t('Classification and help','分類及協助')}</summary>${input('ba-rule',t('Classification rule','分類準則'),d.rule,300)}${input('ba-help',t('Help received','獲得的協助'),d.help,300)}</details>${select('ba-rounding',t('Use counts','使用數量'),d.rounding,[['exact',t('Exact','準確')],['10',t('Rounded to tens','十位近似值')],['100',t('Rounded to hundreds','百位近似值')]])}${select('ba-scale',t('One interval represents','一格代表'),d.scale,[10,50,100].map(n=>[n,n]))}${[0,1,2].map(i=>`<fieldset><legend>${t('Category','類別')} ${i+1}</legend>${input('ba-label-'+i,t('Label','標籤'),d.labels?.[i],40)}${input('ba-raw-'+i,t('Exact count','準確數量'),d.raw?.[i],4)}${input('ba-rounded-'+i,t('Count to plot','圖示數量'),d.rounded?.[i],4)}${select('ba-bar-'+i,t('Bar length from zero','由零起的棒長'),d.bars?.[i],Array.from({length:7},(_,n)=>[n,n+' '+t(n===1?'interval':'intervals','格')]))}</fieldset>`).join('')}<div id="ba-preview" aria-live="polite"></div><p id="ba-error" role="status"></p><button type="button" id="ba-draft">${t('Save draft','儲存草稿')}</button><button>${c.first?t('Keep revision','保留修訂'):t('Keep my first chart','保留我的原圖')}</button></form>`:''}<details class="ba-adult"><summary>${t('Review the chart','評閱圖表')}</summary><p>${t('The bars show the lengths you entered, including errors. Check source, title, labels, rounding, scale and explanation with an adult. No automatic quiz mark. Other scales may be valid on a different grid.','棒形照你輸入的長度顯示，包括錯誤。請與成人核對來源、標題、標籤、近似值、刻度及解釋，不自動計入小測分數。其他大小的格紙可用其他合適刻度。')}</p></details></section>`;}
function collection(store,lang){const t=(a,b)=>T(lang,a,b),c=store.state.collection;return `<details class="ba-collection" ${bookOpen?'open':''}><summary>${t('Keep my collected data','保留我收集的資料')}</summary><p>${t('Record anonymous observations. Keep every item once; split a large “Other” group.','記錄匿名觀察，每件只記一次；「其他」太多時再分類。')}</p>${['first','retry'].filter(k=>c[k]).map(k=>`<h3>${k==='first'?t('Original collection','原收集紀錄'):t('Supported correction','支援後修訂')}</h3><p>${E(c[k].date)} · ${E(c[k].source)}</p><p class="saved">${E(c[k].rule)}</p><pre>${E(c[k].records)}</pre><p>${E(c[k].help)}</p>`).join('')}${!c.retry?`<form id="ba-collection">${input('ba-c-source',t('Where did the data come from?','資料來自哪裏？'))}<label for="ba-c-date">${t('Collection date','收集日期')}</label><input id="ba-c-date" type="date" required>${input('ba-c-rule',t('How did you classify it?','怎樣分類？'),'',300)}<label for="ba-c-records">${t('Raw observations and frequency table','原觀察紀錄及次數表')}</label><textarea id="ba-c-records" maxlength="800" required></textarea><label for="ba-c-help">${t('Help received','獲得的協助')}</label><input id="ba-c-help" maxlength="300"><button>${c.first?t('Keep correction','保留修訂'):t('Keep collection','保留收集紀錄')}</button></form>`:''}</details>`;}
let example=0;
function explore(model,lang,t){
 const switchAxis=`<button id="ba-orientation">${orientation==='v'?t('Switch to horizontal','改為橫向'):t('Switch to vertical','改為直向')}</button>`;
 const next=`<button id="ba-scale-next">${t('Next example','下一個例子')}</button>`;
 const show=(work)=>`<button id="ba-reveal" aria-expanded="${revealed}">${revealed?t('Hide steps','隱藏步驟'):t('Show steps','顯示步驟')}</button><div aria-live="polite">${revealed?work:''}</div>`;
 if(model===4){
  const categories=[['Star','星形'],['Heart','心形'],['Moon','月形']];
  const tokens=[[1,0,2,0,1,0,2],[2,1,2,0,2,1,2],[0,1,0,2,1,1,0,1]][example];
  const rows=categories.map((c,i)=>{
   const n=tokens.filter(x=>x===i).length;
   return `<tr><th scope="row">${L(c,lang)}</th><td>${n}</td><td>${n*10}</td></tr>`;
  }).join('');
  return `<p>${t('Each pack holds 10 stickers. Count the packs of each shape once. How many stickers of each shape are there?','每包有10張貼紙。按形狀分類，每包只數一次。每種形狀各有多少張貼紙？')}</p>`+
   diagram({categories,tokens,stickers:true},lang)+show(`<table class="ba-table"><caption>${t('Packs × 10 = stickers','包數 × 10 ＝ 貼紙數量')}</caption><thead><tr><th>${t('Shape','形狀')}</th><th>${t('Packs','包數')}</th><th>${t('Stickers','張數')}</th></tr></thead><tbody>${rows}</tbody></table><p>${t('Check the total','核對總數')} · ${tokens.length} × 10 = ${tokens.length*10}</p>`)+next;
 }
 const categories=[['Mon','週一'],['Tue','週二'],['Wed','週三']];
 const title=[['Library visits','圖書館到訪人次'],['Books borrowed','借書數量'],['Tickets sold','售票數量']][model];
 const unit=[['visits','人次'],['books','本'],['tickets','張']][model];
 const s=model===0?scale:[10,50,100][example];
 const values=model===0?[100,300,200]:(model===1?[[5,2,4],[1,6,3],[4,2,5]]:[[2,5,4],[6,4,2],[3,5,1]])[example].map(n=>n*s);
 const chart=visual({orientation,scale:s,values,categories,title,unit},lang);
 if(model===0){
  const fits=s*6>=300;
  const work=fits?t(`Tuesday has 300 visits. 300 ÷ ${s} = ${300/s} intervals. A larger scale makes the bar shorter for the same count.`,`星期二有300人次。300 ÷ ${s} ＝ ${300/s} 格。每格代表的數量越多，同一數量的棒形就越短。`):t('6 × 10 = 60. For 300 visits we need 30 intervals. Try 50 or 100 per interval.','6 × 10 ＝ 60。300人次需要30格。試試每格代表50或100人次。');
  return `<p>${t('Mon 100, Tue 300, Wed 200 visits. Which scales fit a six-interval grid?','星期一、二、三分別有100、300、200人次。哪些刻度能在六格內顯示所有數量？')}</p>`+
   select('ba-scale-demo',t('Visits per interval','每格代表的人次'),s,[10,50,100].map(n=>[n,n])).replace('<option value="">—</option>','')+chart+switchAxis+show(`<p>${work}</p>`);
 }
 const [,b,c]=values, n=L(unit,lang);
 const i=[2,1,0][example],day=['Monday','Tuesday','Wednesday'][i],zh='星期'+'一二三'[i];
 const ask=model===1?t(`How many books were borrowed on ${day}?`,`${zh}借出了多少本書？`):t('How many more tickets were sold on Tuesday than on Wednesday? How many on those two days altogether?','星期二比星期三多售多少張票？這兩天共售多少張票？');
 const steps=model===1?t(`Start at zero. The ${day} bar covers ${values[i]/s} intervals. Each stands for ${s} books.`,`從零開始數，${zh}的棒形佔${values[i]/s}格，每格代表${s}本書。`)+`<br>${values[i]/s} × ${s} = ${values[i]} ${n}`:
  t(`Tue: ${b/s} × ${s} = ${b}. Wed: ${c/s} × ${s} = ${c}.`,`星期二：${b/s} × ${s} ＝ ${b}。星期三：${c/s} × ${s} ＝ ${c}。`)+
  `<br>${t('Difference','相差')} · ${b} − ${c} = ${b-c} ${n}<br>${t('Total','合共')} · ${b} + ${c} = ${b+c} ${n}`;
 return `<p>${ask}</p>`+chart+switchAxis+show(`<p>${steps}</p>`)+next;
}
function render(l,store,{T:t}){const lang=document.documentElement.lang.startsWith('zh')?'zh':'en';bookOpen=document.querySelector('.ba-collection')?.open??bookOpen;if(l.model===5)return builder(store,lang)+collection(store,lang);let body='';if(l.model===3){
 body=`<form id="ba-round-form" novalidate>${input('ba-number',t('Exact count (0 to 9999)','準確數量（0至9999）'),number,8)}${select('ba-place',t('Round to','取近似值至'),place,[[10,t('Tens','十位')],[100,t('Hundreds','百位')]])}<button id="ba-round">${t('Compare distances','比較距離')}</button><div id="ba-output" role="status"></div></form>`;
}else body=explore(l.model,lang,t);
return `<section class="model ba-model"><h2>${t('Explore','探索')}</h2>${body}</section>${l.model===4?collection(store,lang):''}`;}
function bind(store,{render,saveResult}){const doc=document,lang=doc.documentElement.lang.startsWith('zh')?'zh':'en',on=(id,event,fn)=>doc.getElementById(id)?.addEventListener(event,fn),capture=()=>{const value={};for(const k of ['title','unit','source','rule','help','scale','rounding'])value[k]=doc.getElementById('ba-'+k).value;for(const[k,id]of [['labels','label'],['raw','raw'],['rounded','rounded'],['bars','bar']])value[k]=[0,1,2].map(i=>doc.getElementById('ba-'+id+'-'+i).value.normalize('NFKC').trim());return value;};
on('ba-orientation','click',()=>{if(doc.getElementById('ba-builder')&&!store.chartDraft(orientation,capture())){saveResult(false);return;}orientation=orientation==='v'?'h':'v';render('ba-builder','ba-orientation')});on('ba-scale-next','click',()=>{example=(example+1)%3;revealed=false;render('','ba-scale-next')});
on('ba-scale-demo','change',e=>{scale=+e.target.value;revealed=false;render('','ba-scale-demo')});
on('ba-reveal','click',()=>{revealed=!revealed;render('','ba-reveal')});
const output=doc.getElementById('ba-output'), t=(a,b)=>T(lang,a,b);
if(output){
 doc.getElementById('ba-number').inputMode='numeric';
 const clear=()=>{output.textContent=''};
 on('ba-round-form','input',clear);
 on('ba-round-form','change',clear);
 on('ba-round-form','submit',e=>{
  e.preventDefault();
  const raw=doc.getElementById('ba-number').value.normalize('NFKC').trim();
  if(!/^\d{1,4}$/.test(raw)){output.textContent=t('Enter a whole number from 0 to 9999.','請輸入0至9999的整數。');return;}
  place=+doc.getElementById('ba-place').value;
  if(!place){output.textContent=t('Choose tens or hundreds.','請選擇十位或百位。');return;}
  number=+raw;
  const lo=Math.floor(number/place)*place,hi=lo+place,down=number-lo,up=hi-number;
  const reason=down===0?t('Already a multiple. Keep the count.','剛好是該數的倍數，數量不變。'):down===up?t('Halfway. Choose the larger multiple.','剛好在中間，取較大的倍數。'):t('Choose the nearer multiple.','選較接近的倍數。');
  output.innerHTML=`<p class="ba-round-result">${number} − ${lo} = ${down}<br>${hi} − ${number} = ${up}</p><p>${reason}</p><p>${t('Exact','準確數量')} ${number} → ${t('Rounded','近似值')} ${round(number,place)}</p>`;
 });
}
const preview=()=>{if(!doc.getElementById('ba-preview'))return;const v=capture();doc.getElementById('ba-preview').innerHTML=['10','50','100'].includes(v.scale)?(v.bars.some(n=>n==='')?`<p>${T(lang,'Blank lengths are still undecided. Choose 0 for an empty category.','未選棒長的類別尚待填寫。若數量為零，請選0格。')}</p>`:'')+visual({orientation,scale:+v.scale,pending:v.bars.map(x=>x===''),values:v.bars.map(x=>/^\d$/.test(x)?+x*+v.scale:0),categories:v.labels.map((x,i)=>x||String(i+1)),title:v.title||T(lang,'My draft','我的草稿'),unit:v.unit||T(lang,'items','件'),shortLabels:true},lang):`<p>${T(lang,'Choose a scale to see your blank grid.','選刻度，顯示空白格紙。')}</p>`;};on('ba-builder','input',preview);on('ba-builder','change',preview);preview();
on('ba-draft','click',()=>saveResult(store.chartDraft(orientation,capture()),'ba-builder','p4-status'));on('ba-builder','submit',e=>{e.preventDefault();const v=capture();if(!r.MathQuizP4Store.forPath('bars').chartComplete(v)){doc.getElementById('ba-error').textContent=T(lang,'Add a title, unit, source, three different labels, whole counts and bar lengths.','填標題、單位、來源、三個不同標籤、整數數量及棒長。');return;}saveResult(store.chartAttempt(orientation,v),'ba-builder','p4-status')});on('ba-collection','submit',e=>{e.preventDefault();const v={};for(const k of ['source','date','rule','records','help'])v[k]=doc.getElementById('ba-c-'+k).value;saveResult(store.collect(v),'ba-collection','p4-status')});
// Classification and help are optional; blank does not imply independence.
for(const id of ['ba-rule','ba-help'])if(doc.getElementById(id))doc.getElementById(id).required=false;
}
// Keep teaching examples separate from stored attempts.
function demo(model){
 const categories=[['Kite','風箏'],['Boat','小船'],['Fish','小魚']];
 const chart={categories,scale:50,values:[100,200,150],orientation:'v',title:['Cards made','製作的卡片'],unit:['cards','張']};
 const rows=[
  [['We need to show 350 cards in six intervals. Which is the smallest scale that fits, 10, 50 or 100?','要用六格表示350張卡片。每格代表10、50或100張，最小可用哪個刻度？'],['Multiply each scale by six.','把每格代表的數量乘以6。'],['6 × 10 = 60 and 6 × 50 = 300. Both fall short. 6 × 100 = 600, enough for 350.','6 × 10 ＝ 60，6 × 50 ＝ 300，都不足350。6 × 100 ＝ 600，足夠表示350。'],100],
  [['How many boat cards were made?','做了多少張小船卡？'],['Count spaces from zero, not grid lines.','從零起數格數，不要數線。'],['The boat bar spans four intervals. 4 × 50 = 200 cards.','小船的棒形佔4格。4 × 50 ＝ 200（張）。'],200,{chart}],
  [['How many more fish cards than kite cards were made?','小魚卡比風箏卡多多少張？'],['Compare the ends of the bars.','比較兩條棒形的末端。'],['The gap is 3 − 2 = 1 interval. That is 1 × 50 = 50 cards.','相差 3 − 2 ＝ 1 格，即 1 × 50 ＝ 50（張）。'],50,{chart:{...chart,orientation:'h'}}],
  [['Round 375 cards to the nearest ten.','把375張卡片的數量取近似值至十位。'],['Find the tens on either side.','找出相鄰的兩個整十數。'],['375 is 5 from both 370 and 380. Halfway rounds up to 380.','375與370和380都相差5。剛好在中間，向上取至380。'],380],
  [['Each pack has ten stickers. How many kite stickers are there?','每包有10張貼紙。風箏貼紙共有多少張？'],['Count only the kite packs.','只數風箏貼紙包。'],['Packs 1, 3 and 5 show kites. 3 × 10 = 30 stickers.','第1、3、5包是風箏。3 × 10 ＝ 30（張）。'],30,{categories,tokens:[0,2,0,1,0],stickers:true}],
  [['One interval means 50 cards. How many intervals show 250 cards?','每格代表50張卡片。250張要畫多少格？'],['Divide the count by the scale.','把總數除以每格代表的數量。'],['250 ÷ 50 = 5 intervals. Check by counting 50, 100, 150, 200, 250.','250 ÷ 50 ＝ 5（格）。每次加50核對，依次是50、100、150、200、250。'],5]
 ];
 const [prompt,hint,feedback,answer,extra]=rows[model];
 return {id:'bars-demo-'+model,type:'number',prompt,hint,feedback,answer:String(answer),...extra};
}
r.MathQuizP4Bars={demo,round,visual,diagram,samples,table,findings,render,bind};
})(typeof window!=='undefined'?window:globalThis);
