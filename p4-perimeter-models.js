(()=>{'use strict';let step=0,example=0;
const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),P=s=>s.edges.reduce((a,b)=>a+b,0);
function describeOutline(s,unit,active,T){
 const notes=[T('Start at the top left.','從左上角開始。')];
 if(s.style==='edge')notes.push(T('The top edge is thick.','上邊是粗線。'));
 if(s.style==='interior')notes.push(T('X is in the centre.','X 在中央。'));
 if(s.style==='open')notes.push(T('The left side is open.','左邊有缺口。'));
 if(s.seam)notes.push(T('A dashed join runs from the inside corner straight left to the outer edge.','虛線從凹角水平向左伸延至外邊，表示接縫。'));
 s.vertices.forEach(([x,y],i)=>{
   const [u,v]=s.vertices[(i+1)%s.vertices.length];
   const direction=u>x?T('right','向右'):u<x?T('left','向左'):v>y?T('down','向下'):T('up','向上');
   const length=s.hidden.includes(i)?T('unknown length','長度未知'):s.edges[i]+T(' '+unit,unit==='m'?' 米':' 厘米');
   const tag=s.style==='open'&&i===3?T('Gap','缺口'):T('Edge '+(i+1),'第'+(i+1)+'條邊');
   notes.push((active===i?T('Highlighted ','已標示'):'')+tag+T(': ','：')+direction+' '+length+T('.','。'));
 });
 return notes.join(' ');
}
function diagram(q,lang='en',active=-1){const zh=lang==='zh',T=(a,b)=>zh?b:a,shapes=q.figure,maxW=Math.max(...shapes.map(s=>Math.max(...s.vertices.map(v=>v[0])))),maxH=Math.max(...shapes.map(s=>Math.max(...s.vertices.map(v=>v[1])))),scale=Math.min(270/maxW,170/maxH);return `<div class="pe-figures">${shapes.map(s=>{const w=Math.max(...s.vertices.map(v=>v[0]))*scale,h=Math.max(...s.vertices.map(v=>v[1]))*scale,xy=v=>[65+(270-w)/2+v[0]*scale,65+(170-h)/2+v[1]*scale],pts=s.vertices.map(xy),points=pts.map(v=>v.join(',')).join(' '),area=s.vertices.reduce((a,v,i)=>{const b=s.vertices[(i+1)%s.vertices.length];return a+v[0]*b[1]-b[0]*v[1]},0);let body=`<text x="200" y="22" text-anchor="middle" font-size="18">${E(s.label)}${q.kind==='concept'?'':' · '+E(q.unit)}</text>`;
if(s.style==='open'){body+=`<polyline points="${points}" fill="none" stroke="#173b29" stroke-width="5"/>`}else{body+=`<polygon points="${points}" fill="#f5f8f2" stroke="#173b29" stroke-width="${s.style==='full'?4:2}"/>`;if(s.style==='edge')body+=`<line x1="${pts[0][0]}" y1="${pts[0][1]}" x2="${pts[1][0]}" y2="${pts[1][1]}" stroke="#173b29" stroke-width="8"/>`;if(s.style==='interior')body+=`<text x="200" y="155" font-size="32" text-anchor="middle">X</text>`;}
if(s.seam){const[a,b]=s.seam.map(xy);body+=`<line class="pe-seam" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#6a735e" stroke-width="2" stroke-dasharray="5 4"/>`}
if(q.kind!=='concept')pts.forEach((a,i)=>{const b=pts[(i+1)%pts.length],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),sign=(area>0?1:-1)*(s.vertices.length===8&&[1,3].includes(i)?-1:1),x=(a[0]+b[0])/2+sign*dy/len*17,y=(a[1]+b[1])/2-sign*dx/len*20+5,hidden=s.hidden.includes(i);body+=`<text class="pe-edge" data-edge="${i}" data-length="${hidden?'':s.edges[i]}" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="20">${hidden?'?':s.edges[i]}</text>`;if(i===active)body+=`<line class="pe-active" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#a44908" stroke-width="7" stroke-dasharray="9 3"/>`});
const desc=q.kind==='concept'?({open:T('Lines across the top, down the right and along the bottom.','上方、右方和下方各有一條線。'),edge:T('A rectangle with a thick top line and three thin lines.','長方形上邊是粗線，其餘三邊是幼線。'),full:T('Four thick lines forming a rectangle.','四條粗線圍成一個長方形。'),interior:T('A rectangle with X at its centre.','長方形正中央有 X。')})[s.style]:describeOutline(s,q.unit,active,T);
return `<svg class="pe-diagram" data-scale="${scale}" viewBox="0 0 400 314" role="img" aria-label="${E(s.label+': '+desc)}"><title>${E(desc)}</title>${body}<text x="200" y="299" text-anchor="middle" font-size="17">${q.kind==='concept'?T('Look at the outline.','觀察外框。'):s.seam?T('Dashed line: internal join','虛線：內部接縫'):T('Use labels; do not measure this screen.','按標示長度作答，不要量螢幕。')}</text></svg>`}).join('')}</div>`}
// Learn examples use their own dimensions. Only the guided rehearsal is shared.
function outline(vertices,label='A',style='full',hidden=[]){
 const edges=vertices.map(([x,y],i)=>{
   const [u,v]=vertices[(i+1)%vertices.length];
   return Math.hypot(x-u,y-v);
 });
 return {vertices,edges,label,style,hidden};
}
const box=(w,h,style='full',hidden=[])=>outline([[0,0],[w,0],[w,h],[0,h]],'A',style,hidden);
const demo=(figure,prompt,feedback,kind='perimeter',unit='cm',reason=null)=>({figure,prompt,feedback,kind,unit,reason});
const lessons=[
 [
  demo([box(8,5,'open')],['A beetle starts at the top left and follows the three lines. Where must it go to finish one lap?','甲蟲從左上角出發，沿三條線走，還要走哪一段才完成一圈？'],['It must go up the left side to reach the starting corner.','牠要沿左邊往上走，才會回到起點。'],'concept'),
  demo([box(9,4,'interior')],['A sticker covers X. Does the distance around the card change?','貼紙蓋着卡紙上的 X。卡紙的周界會改變嗎？'],['No. X is inside. The four edges are still the same length.','不會。X 在卡紙內，四條邊的長度都沒有改變。'],'concept')
 ],
 [
  demo([box(6,5),outline([[0,0],[7,0],[7,2],[3,2],[3,5],[0,5]],'B')],['Which outline needs more string?','圍哪個圖形需要較長的繩？'],['B needs 24 − 22 = 2 cm more string.','圍 B 多用 24 − 22 = 2 厘米繩。']),
  demo([box(10,5),outline([[0,0],[8,0],[8,3],[4,3],[4,6],[0,6]],'B')],['B has more sides. Is its perimeter longer?','B 的邊較多，周界就一定較長嗎？'],['A is longer by 30 − 28 = 2 cm. Compare totals, not the number of sides.','A 的周界長 30 − 28 = 2 厘米。要比較各邊長度的總和。'])
 ],
 [
  demo([box(17,17)],['How much tape goes once around a square photo?','沿正方形相片的邊貼一圈膠紙，要用多少厘米？'],['All four sides are equal. 17 × 4 = 68 cm.','四條邊一樣長。17 × 4 = 68 厘米。']),
  demo([box(15,15,'full',[0,1,2,3])],['A square has a perimeter of 60 cm. How long is one side?','正方形的周界是 60 厘米，每邊長多少厘米？'],['Each side is 15 cm. Check by multiplying. 15 × 4 = 60 cm.','每邊長 15 厘米。用乘法驗算，15 × 4 = 60 厘米。'],'perimeter','cm',['Share 60 cm equally among four sides. 60 ÷ 4 = 15 cm.','把 60 厘米平均分成四份。60 ÷ 4 = 15 厘米。'])
 ],
 [
  demo([box(12,7)],['How far does an ant walk in one lap of this card?','螞蟻沿卡紙的邊走一圈，共走多少厘米？'],['Two equal pairs give (12 + 7) × 2 = 38 cm.','有兩組長和闊，周界是（12 + 7）× 2 = 38 厘米。']),
  demo([box(16,5,'full',[1,3])],['The perimeter is 42 cm. Find the width.','周界是 42 厘米，求闊。'],['The width is 5 cm. Check (16 + 5) × 2 = 42 cm.','闊是 5 厘米。驗算：（16 + 5）× 2 = 42 厘米。'],'perimeter','cm',['Half a lap is one length plus one width. 42 ÷ 2 = 21 cm. The width is 21 − 16 = 5 cm.','半圈是一長加一闊。42 ÷ 2 = 21 厘米，所以闊是 21 − 16 = 5 厘米。'])
 ],
 [
  demo([{...outline([[0,0],[8,0],[8,3],[4,3],[4,7],[0,7]],'A','full',[2,3]),seam:[[0,3],[4,3]]}],['Find both missing lengths and trace the outside.','求兩段未知的邊長，再沿外框走一圈。'],['8 + 3 + 4 + 4 + 4 + 7 = 30 cm. Leave out the join inside.','8 + 3 + 4 + 4 + 4 + 7 = 30 厘米。內部接縫不用計算。'],'joined','cm',['The missing horizontal edge is 8 − 4 = 4 cm. The missing vertical edge is 7 − 3 = 4 cm.','未知的橫邊長 8 − 4 = 4 厘米，未知的直邊長 7 − 3 = 4 厘米。']),
  demo([outline([[0,0],[4,0],[4,3],[7,3],[7,0],[10,0],[10,8],[0,8]])],['How much longer is the outline after cutting this notch?','剪去這個凹口後，周界增加了多少厘米？'],['Before cutting, (10 + 8) × 2 = 36 cm. Now it is 42 cm. The two new vertical edges add 3 + 3 = 6 cm.','原來周界是（10 + 8）× 2 = 36 厘米，現在是 42 厘米。多了兩條直邊，周界增加 3 + 3 = 6 厘米。'])
 ],
 [
  demo([box(20,8)],['Two gates are each 3 m wide. How much fence goes around the rest of the garden?','花園有兩道門，每道闊 3 米。其餘部分要用多少米圍欄？'],['Leave two gaps. 56 − 3 × 2 = 50 m of fencing.','預留兩個門口，需要圍欄 56 − 3 × 2 = 50 米。'],'fence','m'),
  demo([box(8,5)],['Ribbon goes around a card once, with 4 cm extra for a knot. Is 28 cm enough?','絲帶繞卡紙一圈，另需 4 厘米打結。28 厘米夠用嗎？'],['You need 26 + 4 = 30 cm. You are short by 30 − 28 = 2 cm.','共需 26 + 4 = 30 厘米，還欠 30 − 28 = 2 厘米。'])
 ]
];
const examples=()=>window.MathQuizP4PerimeterData.lessons.map((l,i)=>[l.together[0],...lessons[i]]);
function pages(i,q,lang='en'){const T=(a,b)=>lang==='zh'?b:a,bi=x=>x[lang==='zh'?1:0],s=q.figure[0],out=[`<p>${E(bi(q.prompt))}</p>`+diagram(q,lang)];
if(i===0){out.push(`<p>${T('Start at a corner. Follow every outside edge, back to the start.','由一個頂點出發，沿每條外邊界的邊走，回到起點。')}</p>`+diagram({...q,figure:q.figure.map(s=>({...s,style:'full'}))},lang));out.push(`<strong>${E(bi(q.feedback))}</strong><p>${T('An open path, one edge, or the inside is not the whole perimeter.','未閉合路徑、一條邊或內部都不是完整周界。')}</p>`);return out}
if(i===1){
 out.push(`<p>${T('Start at the top left. Follow each outline clockwise. Count each edge once.','從左上角開始，順時針沿外框走。每條邊只計一次。')}</p>`+diagram(q,lang,0));
 for(const shape of q.figure){
   out.push(diagram({...q,figure:[shape]},lang)+`<strong>${E(shape.label)}: ${shape.edges.join(' + ')} = ${P(shape)} ${q.unit}</strong>`);
 }
 out.push(`<strong>${E(bi(q.feedback))}</strong>`+diagram(q,lang));
 return out;
}
if(q.reason){
 out.push(`<p>${E(bi(q.reason))}</p>`+diagram(q,lang));
 q={...q,figure:[{...s,hidden:[]}]};
}
for(let j=0;j<s.edges.length;j++){const count=s.edges.slice(0,j+1).reduce((a,b)=>a+b,0);out.push(`<p>${T('Outside edge','外邊界的邊')} ${j+1}: ${s.edges[j]} ${q.unit}</p>`+diagram(q,lang,j)+`<strong>${T('So far','暫時合共')}: ${count} ${q.unit}</strong>${q.figure[0].hidden.includes(j)?`<p>${T('Match the full horizontal or vertical span; subtract the known part.','比較整段水平或垂直長度，再減去已知部分。')}</p>`:''}`)}
const rule=i===2?T('Perimeter = side × 4','周界＝邊長 × 4'):i===3?T('Perimeter = (length + width) × 2','周界＝（長＋闊）× 2'):T('Perimeter = sum of outside edges','周界＝外邊界各邊長度的總和');out.push(`<strong>${rule}</strong><p>${E(bi(q.feedback))}</p>${i===4?`<p>${T('Trace into every notch. Count only the edges you touch.','沿外框走，遇到凹口也要沿邊走。')}</p>`:''}`);return out}
function measurements(store,{T,E}){return `<section class="pe-measures"><h2>${T('Measure real outlines','量度真實圖形')}</h2><p>${T('First measure a familiar card. Use that experience to estimate two new outlines.','先量度熟悉的卡紙，利用經驗估計兩個新圖形。')}</p>${['regular','irregular'].map(id=>{const m=store.state.measurements[id],title=id==='regular'?T('A square or rectangle','正方形或長方形'):T('An irregular outline','不規則圖形');return `<details><summary>${title}</summary><article>${!m?`<form id="pe-predict-${id}">${[['reference',T('Earlier measurement, with unit','先前量度結果，連單位')],['target',T('New object or paper shape','新物件或紙圖形')],['guess',T('My estimate, with unit','我的估計，連單位')]].map(([k,t])=>`<label for="pe-${id}-${k}">${t}</label><input id="pe-${id}-${k}" maxlength="800" required>`).join('')}<button>${T('Keep estimate','保留估計')}</button></form>`:`<p class="saved" data-pe-original="${id}">${T('Original estimate','原估計')}: ${E(m.guess)}</p><p class="saved">${E(m.target)} · ${E(m.reference)}</p><form id="pe-result-${id}">${[['tool',T('Tool and how I measured','工具及量度方法')],['result',T('Measured perimeter, with unit','量度所得的周界，連單位')],['reflection',T('Compare with my estimate','與原估計比較')],['help',T('Help received (optional)','獲得的協助（可選填）')]].map(([k,t])=>`<label for="pe-${id}-${k}">${t}</label><textarea id="pe-${id}-${k}" maxlength="800" ${k==='help'?'':'required'}>${E(m[k]||'')}</textarea>`).join('')}<button>${T('Save measurement','儲存量度結果')}</button></form>`}</article></details>`}).join('')}<small>${T('These are your own records. They do not earn quiz marks.','這些是自行記錄，不計入小測分數。')}</small></section>`}
function render(l,store,h){const lang=window.MathQuizP4Learn?.lang||document.documentElement.lang.slice(0,2),list=examples()[l.model],q=list[example],p=pages(l.model,q,lang),i=Math.min(step,p.length-1);return `<section class="model pe-model"><h2>${h.T('See one step','看一步')}</h2><label for="pe-example">${h.T('Example','例子')}</label><select id="pe-example">${list.map((q,k)=>`<option value="${k}" ${k===example?'selected':''}>${k+1}</option>`).join('')}</select><div class="pe-step">${p[i]}</div><div class="actions"><button id="pe-back" ${i===0?'disabled':''}>${h.T('Previous step','上一步')}</button><button id="pe-next" ${i===p.length-1?'disabled':''}>${h.T('Next step','下一步')}</button></div></section>${l.model===1?measurements(store,h):''}`}
function bind(store,{render,saveResult}){document.getElementById('pe-back')?.addEventListener('click',()=>{step=Math.max(0,step-1);render('','pe-back')});document.getElementById('pe-next')?.addEventListener('click',()=>{step++;render('','pe-next')});document.getElementById('pe-example')?.addEventListener('change',e=>{example=+e.target.value;step=0;render('','pe-example')});for(const id of ['regular','irregular'])for(const phase of ['predict','result'])document.getElementById(`pe-${phase}-${id}`)?.addEventListener('submit',e=>{e.preventDefault();const keys=phase==='predict'?['reference','target','guess']:['tool','result','reflection','help'],v=Object.fromEntries(keys.map(k=>[k,document.getElementById(`pe-${id}-${k}`).value]));saveResult(phase==='predict'?store.measurePredict(id,v):store.measureResult(id,v),e.target.id,'p4-status');const section=document.querySelector(`[data-pe-original="${id}"]`)?.closest('details');if(section)section.open=true})}
window.MathQuizP4Perimeter={diagram,pages,examples,P,render,bind};
})();
