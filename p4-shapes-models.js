((root)=>{'use strict';
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),cross=(a,b)=>a[0]*b[1]-a[1]*b[0],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],norm=a=>Math.hypot(...a);
function properties(v){if(!Array.isArray(v)||v.length!==4||v.some(p=>!Array.isArray(p)||p.length!==2||p.some(x=>!Number.isFinite(x))))return{valid:false,names:[]};const e=v.map((p,i)=>sub(v[(i+1)%4],p)),n=e.map(a=>dot(a,a)),turn=e.map((a,i)=>cross(a,e[(i+1)%4])),valid=n.every(x=>x>0)&&new Set(v.map(p=>p.join(','))).size===4&&(turn.every(x=>x>0)||turn.every(x=>x<0));if(!valid)return{valid:false,names:[]};const equal=n.every(x=>x===n[0]),parallel=[0,1].filter(i=>cross(e[i],e[i+2])===0).length,right=e.filter((a,i)=>dot(a,e[(i+1)%4])===0).length;return{valid,equal,parallel,right,lengths:n.map(Math.sqrt),names:['quadrilateral',...(parallel===2?['parallelogram']:[]),...(right===4?['rectangle']:[]),...(equal?['rhombus']:[]),...(equal&&right===4?['square']:[])]};}
const labels={quadrilateral:['Quadrilateral','四邊形'],parallelogram:['Parallelogram','平行四邊形'],rectangle:['Rectangle','長方形'],rhombus:['Rhombus','菱形'],square:['Square','正方形']};
function diagram(q,lang='en',mode='all'){const T=(a,b)=>lang==='zh'?b:a,fig=q.figure||[];let out=q.statement?`<p class="sh-claim">${esc(q.statement[lang==='zh'?1:0])}</p>`:'';
if(q.strips)out+=`<div class="sh-strips" role="img" aria-label="${T('Strip lengths in centimetres','紙條長度（厘米）')} ${esc(q.strips.map((n,i)=>String.fromCharCode(65+i)+' '+(n??T('unknown','未知'))).join(', '))}">${q.strips.map((n,i)=>`<div><span>${String.fromCharCode(65+i)}</span><b style="width:${n===null?60:Math.min(n*7,140)}px"></b><span>${n===null?'?':n} cm</span></div>`).join('')}</div>`;
if(!fig.length)return out;
const boxes=fig.map(s=>{const vv=[...s.vertices,...(q.candidates||[]).map(c=>c.point)];return{lo:[Math.min(...vv.map(p=>p[0])),Math.min(...vv.map(p=>p[1]))],hi:[Math.max(...vv.map(p=>p[0])),Math.max(...vv.map(p=>p[1]))]}}),scale=Math.min(q.candidates?.length?38:24,220/Math.max(...boxes.map(b=>b.hi[0]-b.lo[0])),170/Math.max(...boxes.map(b=>b.hi[1]-b.lo[1])));
out+='<div class="sh-figures">'+fig.map((s,index)=>{const box=boxes[index],xy=p=>[145+(p[0]-(box.lo[0]+box.hi[0])/2)*scale,123-(p[1]-(box.lo[1]+box.hi[1])/2)*scale],v=s.vertices.map(xy),p=properties(s.vertices),center=[v.reduce((a,b)=>a+b[0],0)/4,v.reduce((a,b)=>a+b[1],0)/4];let body='';
if(s.incomplete){for(let x=0;x<=7;x++)for(let y=0;y<=7;y++){const a=xy([x,y]);if(a[0]>10&&a[0]<280&&a[1]>28&&a[1]<225)body+=`<circle cx="${a[0]}" cy="${a[1]}" r="1.5" fill="#759187"/>`;}}
body+=`<${s.incomplete?'polyline':'polygon'} points="${(s.incomplete?v.slice(0,3):v).map(p=>p.join(',')).join(' ')}" fill="${s.incomplete?'none':'#dcebdd'}" stroke="#176b60" stroke-width="3"/>`;
if(s.incomplete){v.slice(0,3).forEach((p,i)=>{body+=`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#176b60"/><text x="${p[0]+(i===1?(v[1][0]>v[0][0]?15:-15):0)}" y="${p[1]+[25,5,-10][i]}" text-anchor="middle" font-size="16">${'ABC'[i]}</text>`});for(const c of q.candidates||[]){const a=xy(c.point);body+=`<circle cx="${a[0]}" cy="${a[1]}" r="4" fill="#9d4e0e"/><text x="${a[0]+(v[1][0]>v[0][0]?-15:15)}" y="${a[1]+5}" text-anchor="middle" font-size="16" fill="#833c08">${c.label}</text>`;}}
else if(mode!=='outline'){v.forEach((a,i)=>{const b=v[(i+1)%4],mid=[(a[0]+b[0])/2,(a[1]+b[1])/2],d=sub(mid,center),r=norm(d)||1;if(s.completed){
 const dx=(b[1]-a[1])*6/norm(sub(b,a)),dy=(a[0]-b[0])*6/norm(sub(b,a));
 body+=`<line x1="${mid[0]-dx}" y1="${mid[1]-dy}" x2="${mid[0]+dx}" y2="${mid[1]+dy}" stroke="#833c08" stroke-width="3"/><text x="${a[0]}" y="${a[1]+(i<2?23:-10)}" text-anchor="middle" font-size="16">${'ABCD'[i]}</text>`;
}else body+=`<text class="sh-side" x="${mid[0]+d[0]/r*(mode==='demo'?20:16)}" y="${mid[1]+d[1]/r*(mode==='demo'?20:16)+5}" text-anchor="middle" font-size="${mode==='demo'?17:14}">${Number(p.lengths[i].toFixed(4))}</text>`;const u=sub(v[(i+3)%4],a),w=sub(b,a);if(Math.abs(dot(u,w))<1e-7){const unit=z=>z.map(n=>n/norm(z)*10),uu=unit(u),ww=unit(w),add=(a,b)=>a.map((n,i)=>n+b[i]);body+=`<polyline points="${[add(a,uu),add(add(a,uu),ww),add(a,ww)].map(x=>x.join(',')).join(' ')}" fill="none" stroke="#9d4e0e" stroke-width="2"/>`;}});}
const gridPoint=(name,[x,y])=>T(name+' right '+x+' up '+y,name+' 向右 '+x+' 格，向上 '+y+' 格');
const desc=s.incomplete
 ? T('From the same origin, count grid spaces. ','從同一起點數格數。')+[...s.vertices.slice(0,3).map((v,i)=>gridPoint('ABC'[i],v)),...(q.candidates||[]).map(c=>gridPoint(c.label,c.point))].join(' / ')
 : s.completed?T('Completed rhombus ABCD. All four sides have matching marks.','完成的菱形 ABCD。四條邊都有相同記號。')
 : mode==='outline'?T('Four-sided outline. Continue for measurements.','四邊形輪廓。下一步會顯示量度資料。')
 : T('Side lengths in order: ','順次的邊長：')+p.lengths.map(n=>Number(n.toFixed(4))).join(', ')+T('. Right-angle marks at corners: ', '。有直角記號的頂點：')+(s.vertices.map((v,i)=>dot(sub(s.vertices[(i+3)%4],v),sub(s.vertices[(i+1)%4],v))===0?i+1:null).filter(Boolean).join(', ')||T('none','無'));
return `<svg class="sh-diagram" viewBox="0 0 290 245" role="img" aria-label="${esc((s.label||'')+' '+desc)}"><title>${esc(desc)}</title><text x="18" y="19" text-anchor="middle" font-size="16">${esc(s.label||'')}</text>${body}</svg>`}).join('')+'</div>';
return out+`<small>${T('Use the labels. Do not measure the screen.','按標示判斷，不要量螢幕。')}</small>`;}
// Learn examples use their own figures, independent of saved questions.
function examples(i){
 const para=(a,b,c,d)=>[[0,0],[a,b],[a+c,b+d],[c,d]];
 const rect=(a,b)=>para(a,0,0,b);
 const uneven=[[0,0],[5,12],[0,24],[-9,12]];
 const trap=[[0,0],[11,0],[8,4],[0,4]];
 const show=(v,prompt,en,zh)=>({figure:[{vertices:v,label:''}],prompt,feedback:[en,zh]});
 if(i===0){
  const spot=(v,en,zh)=>show(v,['Is this a rhombus?','這是菱形嗎？'],en,zh);
  return [
   spot(rect(7,7),'Yes. Each side is 7. A square also counts as a rhombus.','是。四邊都長 7。正方形也是菱形。'),
   spot(rect(9,5),'No. A side of length 9 meets one of length 5. Four right angles alone are not enough.','不是。長 9 和長 5 的兩條邊相鄰。單有四個直角並不足夠。'),
   spot(para(13,0,5,12),'Yes. All four sides measure 13, even the sloping ones.','是。連斜邊在內，四條邊都長 13。'),
   spot(para(9,0,3,4),'No. The opposite sides match in pairs, but 9 and 5 are different.','不是。兩對對邊分別等長，但 9 和 5 不相等。'),
   spot(para(12,-5,5,12),'Yes. Turning a square keeps all four sides equal. Here each is 13.','是。轉動正方形後，四邊仍然等長，每邊長 13。'),
   spot(uneven,'No. Two sides measure 13 and two measure 15. Check both pairs.','不是。兩邊長 13，另外兩邊長 15。兩對邊都要檢查。'),
   spot(para(6,-8,6,8),'Yes. The top and bottom angles are acute. All four sides measure 10.','是。上、下兩角是銳角，但四邊都長 10。'),
   spot(trap,'No. The top is 8 and the bottom is 11. One unequal pair rules it out.','不是。上邊長 8，下邊長 11。只要有兩邊不等長，就不是菱形。')];
 }
 if(i===1)return [
  show(para(13,0,-5,12),['How many pairs of opposite sides are parallel?','有多少對對邊平行？'],'The two horizontal sides form one pair. The two sloping sides form another. That makes 2 pairs.','兩條橫邊是一對，兩條斜邊是另一對，共有兩對。'),
  show(rect(6,6),['Can a rhombus have four right angles?','菱形可以有四個直角嗎？'],'Yes. This square has four right angles and four sides of length 6.','可以。這個正方形有四個直角，四邊都長 6。'),
  show(para(13,0,5,12),['Must every rhombus have a right angle?','每個菱形都一定有直角嗎？'],'No. Each side is 13, yet two angles are acute and two are obtuse.','不一定。這個菱形四邊都長 13，卻有兩個銳角和兩個鈍角。'),
  show(para(12,-5,5,12),['Does turning a square change its angles?','轉動正方形會改變角的大小嗎？'],'No. Find the four little corner marks. Each still shows a right angle.','不會。找出四個小方角記號。每個角仍是直角。'),
  show(para(0,13,-12,5),['Are the two vertical sides the only parallel pair?','只有左、右兩邊互相平行嗎？'],'No. The two sloping sides follow the same direction too. Both pairs are parallel.','不是。兩條斜邊的方向也相同。兩對對邊都分別平行。')];
 if(i===2){
  const draw=(vertices,points,answer,en,zh)=>({figure:[{vertices,incomplete:true}],candidates:points.map((point,k)=>({point,label:'PQR'[k]})),answer,prompt:['Which point completes the rhombus?','哪一點可完成菱形？'],feedback:[en,zh]});
  return [
   draw([[1,1],[5,1],[5,5],[1,5]],[[1,3],[1,5],[3,5]],'Q','B to C is 4 spaces up. Move 4 spaces up from A to reach Q.','從 B 向上走 4 格到 C。從 A 也向上走 4 格便到 Q。'),
   draw([[1,1],[4,2],[5,5],[2,4]],[[2,4],[1,5],[3,4]],'P','Move 1 space right and 3 up from A, just as from B to C. You reach P.','跟從 B 到 C 一樣，從 A 向右走 1 格，再向上走 3 格，便到 P。'),
   draw([[5,1],[2,1],[2,4],[5,4]],[[4,4],[5,3],[5,4]],'R','Go 3 spaces up from A to R. The top side now matches the bottom side.','從 A 向上走 3 格到 R。上邊便跟下邊等長。'),
   draw([[2,1],[5,2],[4,5],[1,4]],[[1,3],[1,4],[2,5]],'Q','B to C is 1 left and 3 up. Copy that move from A to reach Q.','從 B 向左走 1 格，再向上走 3 格到 C。從 A 照樣走便到 Q。')];
 }
 if(i===3){
  const build=(strips,en,zh)=>({strips,figure:[],prompt:strips.includes(null)?['How long must strip D be to make a rhombus?','要砌成菱形，紙條 D 要多長？']:['Can these four strips form a rhombus without cutting?','不剪短紙條，可以砌成菱形嗎？'],feedback:[en,zh]});
  return [
   build([16,16,16,null],'Each strip makes one side. D must match A, so it must be 16 cm long.','每條紙條做一條邊。D 要跟 A 等長，所以要長 16 厘米。'),
   build([9,9,9,8],'No. D is 1 cm shorter than the other three. Moving it cannot change its length.','不可以。D 比其餘三條短 1 厘米。移動紙條也不會改變長度。'),
   build([17,17,17,17],'Yes. Join the four 17 cm strips end to end to make a square. It is also a rhombus.','可以。把四條長 17 厘米的紙條首尾相連，砌成正方形。它也是菱形。'),
   build([6,10,6,10],'No. A matches C and B matches D, but a rhombus needs all four lengths to match.','不可以。A 和 C 等長，B 和 D 等長，但菱形的四條邊都要等長。')];
 }
 if(i===4){
  const name=(v,en,zh)=>show(v,['Which of these names fit the shape?','以下哪些名稱適用於這個圖形？'],en,zh);
  return [
   name(rect(9,9),'Four equal sides and four right angles make a square. It passes both the rhombus and rectangle tests.','四邊等長，又有四個直角，所以是正方形。它同時符合菱形和長方形的條件。'),
   name(para(13,0,-5,12),'Four equal sides make a rhombus. Both pairs of opposite sides are parallel. There are no right angles.','四邊等長，是菱形。兩對對邊分別平行，沒有直角。'),
   name(rect(11,7),'Four right angles make a rectangle. Its opposite sides are parallel, but 11 and 7 differ.','四個角都是直角，是長方形。兩對對邊分別平行，但 11 和 7 不相等。'),
   name(para(8,0,3,4),'Both opposite pairs are parallel. There are no right angles and the side lengths alternate between 8 and 5.','兩對對邊分別平行。沒有直角，邊長依次是 8、5、8、5。'),
   name(uneven,'It has four sides and no parallel sides. Only one name on our list fits.','它有四條邊，沒有平行的邊。在這些名稱中，只有一個適用。')];
 }
 const claim=(v,en,zh,a,b)=>({...show(v,['Is this always true?','這個說法一定正確嗎？'],a,b),statement:[en,zh]});
 return [
  claim(rect(7,7),'Every square has two pairs of parallel sides.','每個正方形都有兩對平行的邊。','Yes. In any square, each pair of opposite sides makes right angles with the same side, so they are parallel.','是。正方形的每對對邊都跟同一條邊垂直，所以互相平行。'),
  claim(rect(11,6),'A quadrilateral with four right angles must have four equal sides.','有四個直角的四邊形一定四邊等長。','No. This rectangle has four right angles, but 11 and 6 are different.','不是。這個長方形有四個直角，但 11 和 6 不相等。'),
  claim(para(13,0,-5,12),'Every rhombus is a square.','每個菱形都是正方形。','No. Here all sides are 13, but there are no right angles.','不是。這裏四條邊都長 13，卻沒有直角。'),
  claim(para(12,-5,5,12),'A square stays a square when turned.','正方形轉動後仍是正方形。','Yes. Turning keeps the side lengths and all four right angles.','是。轉動不會改變邊長，四個直角也不會改變。'),
  claim(uneven,'Two pairs of equal sides always make a parallelogram.','有兩對等長邊的四邊形一定是平行四邊形。','No. Here equal sides meet at a corner. The opposite sides are not parallel.','不是。圖中的等長邊相鄰，對邊並不平行。'),
  claim(rect(8,5),'Every rectangle is a quadrilateral.','每個長方形都是四邊形。','Yes. Every rectangle has four straight sides forming a closed shape.','是。每個長方形都由四條直線段圍成。'),
  claim(trap,'One pair of parallel sides is enough for a parallelogram.','只要有一對平行的邊就是平行四邊形。','No. The top and bottom are parallel, but the other two sides are not. Both pairs must be parallel.','不是。上、下兩邊平行，另外兩邊卻不平行。兩對對邊都要分別平行。'),
  claim(rect(13,13),'A rhombus with a right angle must be a square.','有一個直角的菱形一定是正方形。','Yes. Parallel opposite sides give three more right angles. The four sides are already equal.','是。由於兩對對邊分別平行，其餘三個角也是直角。菱形本身已四邊等長。')];
}
function pages(i,q,lang){
 const k=+(lang==='zh'),T=(a,b)=>k?b:a,para=t=>'<p>'+esc(t)+'</p>';
 const prompt=para(q.prompt[k]),visual=diagram(q,lang,'demo'),why=para(q.feedback[k]);
 if(i===2)return [prompt+visual,para(T('Trace the move from B to C. Repeat it from A.','看看從 B 到 C 怎樣走。從 A 起步，照樣走一次。'))+visual,
 why+diagram({figure:[{...q.figure[0],incomplete:false,completed:true,label:''}]},lang)+para(T('Matching marks show four equal sides.','相同的記號表示四邊等長。'))];
 if(i===3)return [prompt+visual,para(T('Compare B, C and D with A. A rhombus needs four equal sides.','把 B、C、D 分別跟 A 比較。菱形的四條邊要等長。'))+visual,why+diagram({...q,strips:q.strips.map(n=>n??q.strips[0])},lang)];
 const p=properties(q.figure[0].vertices);
 const clue=[
  T('Compare each side with the first. Ignore the way the shape is turned.','把每條邊跟第一條邊比較。圖形朝哪個方向並不重要。'),
  T('Check opposite sides and look for little squares marking right angles.','看兩對對邊，再找表示直角的小方格。'),
  '', '',
  T('Count parallel pairs and right angles. Then compare all four lengths.','數一數有多少對平行的邊和多少個直角，再比較四條邊的長度。'),
  T('One example can disprove a claim. To show it always works, explain why it must work for every shape of this kind.','只要找到一個反例，就能推翻說法。要說明一定正確，就要解釋為甚麼這類圖形全部都符合。')
 ][i];
 const names=i===4?para(T('Matching names on our list: ','適用的名稱：')+p.names.map(n=>labels[n][k]).join(' · ')):'';
 const choices=i===4?para(Object.values(labels).map(pair=>pair[k]).join(' · ')):'';
 return [prompt+choices+diagram(q,lang,'outline'),prompt+choices+para(clue)+visual,why+names+visual];
}
let step=0,example=0,cursor="0,6",points=[],checked=false,hinge=0;
function builder(T){const p=properties(points),message=!checked?(points.length===4?T('Four corners selected. Check the shape or undo a corner.','已選四個頂點。請檢查圖形或取消上一頂點。'):T('Corners selected: ','已選頂點：')+points.length+' / 4'):!p.valid?T('Trace a shape with four corners that all point outwards. Avoid crossing sides or three dots in a straight line.','四個角都要向外，邊不可交叉，三點也不可在同一直線上。'):p.equal?T('Four equal sides: a rhombus.','四邊等長：這是菱形。'):T('The sides are not all equal. Try again.','四邊不是全都等長，再試一次。');const path=points.map(([x,y])=>`${20+x*40},${260-y*40}`).join(' ');return `<details class="sh-workshop"><summary>${T('Draw on dots','在點子上畫圖')}</summary><p>${T('Tap four corners in order, or move with the arrow keys and press Enter to select. Your drawing is temporary.','依次點選四個頂點，或用方向鍵移動，按 Enter 選取。圖畫只會暫存。')}</p><div class="sh-board"><svg viewBox="0 0 280 280" aria-hidden="true"><polyline points="${path+(checked&&p.valid?' '+path.split(' ')[0]:'')}" fill="none" stroke="#176b60" stroke-width="3"/></svg><div class="sh-dots">${Array.from({length:49},(_,k)=>{const x=k%7,y=6-Math.floor(k/7),n=points.findIndex(p=>p[0]===x&&p[1]===y);return `<button type="button" id="sh-dot-${x}-${y}" data-sh-point="${x},${y}" tabindex="${cursor===x+','+y?0:-1}" aria-label="${T('Column','第')}${x+1}${T(', row ','列，第')}${y+1}${T(' from bottom','行（由下數）')}" aria-pressed="${n>=0}">${n>=0?n+1:'·'}</button>`}).join('')}</div></div><p id="sh-draw-status" role="status">${message}</p><div class="actions"><button id="sh-check" ${points.length===4?'':'disabled'}>${T('Check shape','檢查圖形')}</button><button id="sh-undo" ${points.length?'':'disabled'}>${T('Undo corner','取消上一頂點')}</button><button id="sh-clear">${T('Start again','重新開始')}</button></div></details>`;}
function hingeModel(T,lang){const vectors=[[5,0],[4,3],[3,4],[0,5]],u=vectors[hinge],v=[[0,0],[5,0],[5+u[0],u[1]],[u[0],u[1]]];return `<details class="sh-hinge"><summary>${T('Move four equal strips','移動四條等長紙條')}</summary><p>${T('Keep each strip straight. Choose an opening.','每條紙條保持直，選擇張開程度。')}</p><select id="sh-opening" aria-label="${T('Strip opening','紙條張開程度')}">${[T('Flat: not a quadrilateral','壓平：不是四邊形'),T('Opening 1','張開1'),T('Opening 2','張開2'),T('Square','正方形')].map((n,k)=>`<option value="${k}" ${k===hinge?'selected':''}>${n}</option>`).join('')}</select>${hinge?diagram({figure:[{vertices:v,label:''}]},lang):`<p>${T('The strips overlap in a line. Open them to make a quadrilateral.','紙條在直線上重疊，張開才形成四邊形。')}</p>`}</details>`;}
function render(l,store,h){const lang=root.MathQuizP4Learn?.lang||document.documentElement.lang.slice(0,2),list=examples(l.model),q=list[example],ps=pages(l.model,q,lang),n=Math.min(step,ps.length-1);return `<section class="model sh-model"><h2>${h.T('See one step','看一步')}</h2><label for="sh-example">${h.T('Example','例子')}</label><select id="sh-example">${list.map((q,i)=>`<option value="${i}" ${example===i?'selected':''}>${i+1}</option>`).join('')}</select><div class="sh-step">${ps[n]}</div><div class="actions"><button id="sh-back" ${n===0?'disabled':''}>${h.T('Previous step','上一步')}</button><button id="sh-next" ${n===ps.length-1?'disabled':''}>${h.T('Next step','下一步')}</button></div></section>${l.model===2?builder(h.T):''}${l.model===3?hingeModel(h.T,lang):''}`;}
function bind(store,{render}){document.getElementById('sh-next')?.addEventListener('click',()=>{step++;render('','sh-next')});document.getElementById('sh-back')?.addEventListener('click',()=>{step=Math.max(0,step-1);render('','sh-back')});document.getElementById('sh-example')?.addEventListener('change',e=>{example=+e.target.value;step=0;render('','sh-example')});const dotId=()=> 'sh-dot-'+cursor.replace(',','-');
 const redraw=id=>{
  render();
  document.querySelector('.sh-workshop').open=true;
  const target=document.getElementById(id);
  (target&&!target.disabled?target:document.getElementById(dotId())).focus();
 };
 const rememberDot=b=>{
  document.getElementById(dotId()).tabIndex=-1;
  cursor=b.dataset.shPoint;
  b.tabIndex=0;
 };
 document.querySelectorAll('[data-sh-point]').forEach(b=>{
  b.addEventListener('focus',()=>rememberDot(b));
   b.addEventListener('keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
   const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];
   if(!dir)return;
   e.preventDefault();
   const [x,y]=b.dataset.shPoint.split(',').map(Number);
   const next=document.getElementById('sh-dot-'+(x+dir[0])+'-'+(y+dir[1]));
   if(next){rememberDot(next);next.focus()}
  });
  b.addEventListener('click',()=>{
   rememberDot(b);
   b.focus();
   if(points.length>=4||points.some(p=>p.join(',')===cursor))return;
   points.push(cursor.split(',').map(Number));
   checked=false;
   redraw(dotId());
  });
 });
 document.getElementById('sh-check')?.addEventListener('click',()=>{checked=true;redraw('sh-check')});
 document.getElementById('sh-undo')?.addEventListener('click',()=>{cursor=points.pop().join(',');checked=false;redraw('sh-undo')});
 document.getElementById('sh-clear')?.addEventListener('click',()=>{points=[];cursor='0,6';checked=false;redraw(dotId())});
 document.getElementById('sh-opening')?.addEventListener('change',e=>{hinge=+e.target.value;render();document.querySelector('.sh-hinge').open=true;document.getElementById('sh-opening').focus()});}
root.MathQuizP4Shapes={properties,diagram,examples,pages,render,bind};
})(window);
