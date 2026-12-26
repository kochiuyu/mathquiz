((root)=>{'use strict';
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],cross=(a,b)=>a[0]*b[1]-a[1]*b[0],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],eps=1e-8;
const signed=v=>v.reduce((s,a,i)=>s+cross(a,v[(i+1)%v.length]),0)/2,area=v=>v.length<3?0:Math.abs(signed(v)),ccw=v=>signed(v)<0?[...v].reverse():v;
function clip(subject,container){let out=ccw(subject);const c=ccw(container);for(let i=0;i<c.length&&out.length;i++){const a=c[i],b=c[(i+1)%c.length],edge=sub(b,a),input=out;out=[];for(let j=0;j<input.length;j++){const p=input[j],q=input[(j+1)%input.length],dp=cross(edge,sub(p,a)),dq=cross(edge,sub(q,a));if(dp>=-eps)out.push(p);if((dp>eps&&dq< -eps)||(dp< -eps&&dq>eps)){const t=dp/(dp-dq);out.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])]);}}}return out;}
function rigid(a,b){if(a.length!==b.length)return false;return a.every((p,i)=>a.every((q,j)=>Math.abs(dot(sub(p,q),sub(p,q))-dot(sub(b[i],b[j]),sub(b[i],b[j])))<eps));}
function fits(target,pieces,originals){if(!Array.isArray(pieces)||!pieces.length||originals&&(pieces.length!==originals.length||pieces.some((p,i)=>!rigid(p,originals[i]))))return false;const total=pieces.reduce((s,p)=>s+area(p),0);if(Math.abs(total-area(target))>eps)return false;for(let i=0;i<pieces.length;i++){if(area(pieces[i])<=eps||Math.abs(area(clip(pieces[i],target))-area(pieces[i]))>eps)return false;for(let j=0;j<i;j++)if(area(clip(pieces[i],pieces[j]))>eps)return false;}return true;}
function split(v,a,b){if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a>=v.length||b>=v.length||a===b||(a+1)%v.length===b||(b+1)%v.length===a)return null;const lo=Math.min(a,b),hi=Math.max(a,b);return[v.slice(lo,hi+1),[...v.slice(hi),...v.slice(0,lo+1)]];}
function transform(v,x,y,turn){return v.map(([a,b])=>{for(let i=0;i<(turn%4+4)%4;i++)[a,b]=[-b,a];return[a+x,b+y]});}
const name=(v,lang)=>{const en={3:'triangle',4:'quadrilateral',5:'pentagon',6:'hexagon'},zh={3:'三角形',4:'四邊形',5:'五邊形',6:'六邊形'};return(lang==='zh'?zh:en)[v.length]||String(v.length);};
function diagram(q,lang='en',mode='pieces'){const T=(a,b)=>lang==='zh'?b:a,s=q.source||[],ps=mode==='outline'||mode==='plan'?[]:q.pieces||[],all=[...s,...ps.flat()],xs=all.map(p=>p[0]),ys=all.map(p=>p[1]),lo=[Math.min(...xs),Math.min(...ys)],hi=[Math.max(...xs),Math.max(...ys)],scale=Math.min(25,220/Math.max(1,hi[0]-lo[0]),160/Math.max(1,hi[1]-lo[1])),xy=p=>[145+(p[0]-(lo[0]+hi[0])/2)*scale,116-(p[1]-(lo[1]+hi[1])/2)*scale],points=v=>v.map(xy).map(p=>p.join(',')).join(' ');let body='',letters='';
const stacked=ps.length===2&&ps[0].length===ps[1].length&&ps[0].every(a=>ps[1].some(b=>a[0]===b[0]&&a[1]===b[1]));
if(!q.open)body+=`<polygon points="${points(s)}" fill="#faf9f1" stroke="#263d38" stroke-width="2" ${q.kind==='fits'?'stroke-dasharray="7 4"':''}/>`;
let cuts=[];
if(mode==='plan'){
 const key=p=>p.join(',');
 const seen=new Set();
 for(const piece of q.pieces)piece.forEach((a,i)=>{
  const b=piece[(i+1)%piece.length],edge=[key(a),key(b)].sort().join('|');
  if(seen.has(edge)){
   cuts.push([a,b]);
   body+=`<polyline class="cb-plan" points="${points([a,b])}" stroke="#86430a" stroke-width="3" stroke-dasharray="6 4" fill="none"/>`;
  }
  seen.add(edge);
 });
}
ps.forEach((p,i)=>{const v=p.map(xy),cx=v.reduce((a,b)=>a+b[0],0)/v.length,cy=v.reduce((a,b)=>a+b[1],0)/v.length;body+=`<polygon points="${points(p)}" fill="${['#b7dfd3','#f4cb94','#cfd5ef'][i%3]}" fill-opacity="0.72" stroke="${['#126454','#8b4c05','#514e87'][i%3]}" stroke-width="2"/>`;
const dx=stacked?(i===0?-10:10):0;
letters+=`<text class="cb-label" x="${cx+dx}" y="${cy+5}" text-anchor="middle" font-size="16" font-weight="bold" fill="#18342e" stroke="#fff" stroke-width="3" paint-order="stroke">${String.fromCharCode(65+i)}</text>`});
// Paint the target last so the edges of a piece cannot hide the dashed guide.
if(q.kind==='fits')body+=`<polygon class="cb-target" points="${points(s)}" fill="none" stroke="white" stroke-width="4"/><polygon class="cb-guide" points="${points(s)}" fill="none" stroke="#263d38" stroke-width="2.5" stroke-dasharray="7 4"/>`;
body+=letters;
if(q.open)body+=`<polyline points="${points(s)}" fill="none" stroke="#176b60" stroke-width="3"/>`;
else{const v=s.map(xy),center=v.reduce((a,p)=>[a[0]+p[0]/v.length,a[1]+p[1]/v.length],[0,0]);v.forEach((p,i)=>{const before=v[(i+v.length-1)%v.length],after=v[(i+1)%v.length],a=sub(before,p),b=sub(after,p),norm=a=>Math.hypot(...a);if(!(q.kind==='triangleproperties'&&!q.id&&q.pieces.every(piece=>piece.includes(s[i]))&&mode!=='outline')&&Math.abs(dot(a,b))<eps&&cross(a,b)*signed(v)<0){const u=a.map(x=>x/norm(a)*8),w=b.map(x=>x/norm(b)*8);body+=`<polyline points="${[[p[0]+u[0],p[1]+u[1]],[p[0]+u[0]+w[0],p[1]+u[1]+w[1]],[p[0]+w[0],p[1]+w[1]]].map(p=>p.join(',')).join(' ')}" fill="none" stroke="#263d38" stroke-width="1.5"/>`;}if(q.kind==='triangleproperties'||(q.kind==='formed'&&s.length===4&&s.every((p,j)=>Math.abs(dot(sub(s[(j+3)%4],p),sub(s[(j+1)%4],p)))<eps)&&!q.id?.endsWith('-g2'))){const mid=[(p[0]+after[0])/2,(p[1]+after[1])/2],d=sub(mid,center),r=norm(d)||1,n=norm(sub(s[i],s[(i+1)%s.length]));body+=`<text class="cb-side" x="${mid[0]+d[0]/r*17}" y="${mid[1]+d[1]/r*17+5}" text-anchor="middle" font-size="14">${Number(n.toFixed(2))}</text>`;}});}
if(q.corners)s.forEach((p,i)=>{
 const [x,y]=xy(p),on=q.selected?.includes(i),letter=String.fromCharCode(80+i);
 const lx=x+Math.sign(x-145)*15,ly=y+Math.sign(y-116)*15+5;
 if(on)body+=`<circle class="cb-selected" cx="${x}" cy="${y}" r="7" fill="#fff" stroke="#86430a" stroke-width="2"/>`;
 body+=`<circle cx="${x}" cy="${y}" r="4" fill="${on?'#86430a':'#176b60'}"/><text text-anchor="middle" x="${lx}" y="${ly}" font-size="16" font-weight="${on?'bold':'normal'}" fill="#18342e">${letter}</text>`;
});
const desc=T(q.open?'Follow these points in order. ':'Join the last point to the first. ',q.open?'依次連接以下各點。':'依次連接各點，最後連回起點。')+T('Outside corners: ','外邊頂點：')+s.map((p,i)=>(q.corners?String.fromCharCode(80+i)+' ':'')+p.join(',')).join('; ')+(cuts.length?T('. Dashed cuts: ','。虛線剪口：')+cuts.map(c=>c.map(a=>a.join(',')).join(' → ')).join(' / '):'')+(ps.length?T('. Pieces A onwards: ','。A塊起：')+ps.map(p=>p.map(x=>x.join(',')).join('; ')).join(' / '):'');
return `<svg class="cb-diagram" viewBox="0 0 290 240" role="img" aria-label="${esc(desc)}"><title>${esc(desc)}</title>${body}</svg><small>${T('Not actual size.','並非實際大小。')}</small>`;}
// Keep the model independent of questions and saved attempts.
function examples(i){
 const rect=(w,h,x=0)=>[[x,0],[x+w,0],[x+w,h],[x,h]];
 const demo=(source,pieces,prompt,feedback,kind='outside')=>({source,pieces,prompt,feedback,kind});
 const diagonal=(w,h,flip=false)=>{
  const source=rect(w,h);
  return {source,pieces:split(source,flip?1:0,flip?3:2)};
 };
 const pair=(w,h,b)=>({source:rect(w,h),pieces:[[[0,0],[b,0],[w-b,h],[0,h]],[[b,0],[w,0],[w,h],[w-b,h]]]});
 const count=['How many sides are on the outside?','外圍共有多少條邊？'];
 if(i===0)return [
  demo(rect(9,5),[rect(3,5),rect(6,5,3)],count,['The join ends on two straight sides. Keep going straight at each end. You turn only 4 times, so there are 4 sides.','接縫兩端都在直邊上。經過時繼續直走，只需轉向 4 次，所以有 4 條邊。']),
  demo([[0,0],[10,0],[3,6]],[[[0,0],[3,0],[3,6]],[[3,0],[10,0],[3,6]]],count,['The two bottom edges line up. Count one base and two sloping sides to get 3.','底部的兩段在同一直線上。底邊 1 條，加上斜邊 2 條，共 3 條。']),
  {...demo([[0,0],[7,0],[7,5],[3,7],[0,5]],[],['Is this a polygon?','這是多邊形嗎？'],['No. There is a gap on the left. A polygon must be closed.','不是。左邊有缺口，多邊形必須是封閉的。']),open:true},
  demo([[0,0],[9,0],[9,3],[4,3],[4,7],[0,7]],[],count,['Follow the step inwards too. There are 3 horizontal sides and 3 vertical sides, making 6.','凹入的兩邊也要數。橫邊和直邊各有 3 條，共 6 條。']),
  demo([[0,0],[8,0],[8,3],[4,7],[0,3]],[rect(8,3),[[0,3],[8,3],[4,7]]],count,['The roof gives 2 slopes. Add the 2 walls and the base. That makes 5 outside sides.','屋頂有 2 條斜邊，加上左右兩面牆和底邊，外圍共 5 條邊。'])];
 if(i===1)return [[8,5],[7,7],[5,9],[9,9]].map(([w,h],j)=>{
  const {source,pieces}=diagonal(w,h,j>=2);
  return demo(source,pieces,['Cut between opposite corners. Are both triangles isosceles?','沿對角線剪開。兩塊都是等腰三角形嗎？'],w===h?
  ['Yes. Each triangle keeps a right angle. The two sides meeting there both measure '+w+', so it is also isosceles.','是。每塊保留一個直角，夾着直角的兩邊都長 '+w+'，所以也是等腰三角形。']:
  ['No. The sides at each right angle measure '+w+' and '+h+'. The cut is the longest side, so all three lengths differ.','不是。夾着直角的兩邊分別長 '+w+' 和 '+h+'。剪開的一邊最長，所以三邊長度都不同。'],'triangleproperties');
 });
 if(i===2){
  const roof=[[0,0],[10,0],[10,4],[5,7],[0,4]],fan=[[0,0],[9,0],[9,5],[4,8],[0,5]];
  const predict=['What shapes will the cuts make?','沿虛線剪開，會得到甚麼圖形？'];
  return [
   demo(rect(11,5),[rect(4,5),rect(7,5,4)],predict,['One straight cut gives two smaller rectangles. Each has four right angles.','直剪一刀得到兩個較小的長方形，各有四個直角。']),
   demo(roof,split(roof,2,4),predict,['The roof has three sides. The part below has four. The cut is a side of both pieces.','屋頂有三條邊，下方的部分有四條邊。剪口是兩塊各自的一條邊。']),
   demo(fan,[[fan[0],fan[1],fan[2]],[fan[0],fan[2],fan[3]],[fan[0],fan[3],fan[4]]],predict,['The first cut makes two pieces. The second splits one of them again. All 3 pieces are triangles.','第一刀剪成兩塊，第二刀再把其中一塊分開。得到的 3 塊都是三角形。']),
   demo([[0,0],[12,0],[5,7]],[[[0,0],[5,0],[5,7]],[[5,0],[12,0],[5,7]]],predict,['The cut runs from a corner to the base. Count three sides on each piece. Both are triangles.','從頂點剪到底邊。每塊都有三條邊，所以兩塊都是三角形。']),
   demo(rect(11,6),pair(11,6,4).pieces,predict,['Each piece has two parallel horizontal sides. The sloping cut gives each trapezium its fourth side.','每塊都有兩條互相平行的橫邊。斜剪的一刀為每個梯形添上第四條邊。'])];
 }
 const whole=['What shape do the pieces make together?','兩塊拼成甚麼圖形？'];
 if(i===3){
  const a=diagonal(7,7),b=diagonal(9,6,true);
  return [
   demo(a.source,a.pieces,whole,['The outside has four right angles and four sides of length 7. It is a square.','外圍有四個直角，四邊都長 7，所以是正方形。'],'formed'),
   demo(b.source,b.pieces,whole,['Four right angles make a rectangle. Its sides measure 9 and 6 in turn, so it is not a square.','四個角都是直角，是長方形。邊長依次是 9、6、9、6，所以不是正方形。'],'formed'),
   demo([[0,0],[10,0],[5,7]],[[[0,0],[5,0],[5,7]],[[5,0],[10,0],[5,7]]],whole,['The bottom edges make one straight side. The two sloping sides meet at the top, making a triangle.','底部兩段連成一條直邊。兩條斜邊在頂點相交，拼成三角形。'],'formed'),
   demo([[0,0],[7,0],[10,5],[3,5]],[[[0,0],[7,0],[3,5]],[[7,0],[10,5],[3,5]]],whole,['The horizontal sides are parallel. The two sloping sides are parallel too. This is a parallelogram.','兩條橫邊互相平行，兩條斜邊也互相平行，這是平行四邊形。'],'formed')];
 }
 if(i===4)return [[9,4,3],[11,5,7],[7,7,2],[6,9,4]].map(([w,h,b],j)=>{
  const model=pair(w,h,b);
  return demo(model.source,model.pieces,[['How many right angles are on the outside?','外圍有多少個直角？'],['Is the sloping join an outside side?','斜的接縫是外邊嗎？'],whole,whole][j],[
   ['Each trapezium supplies two right angles. Together they give 2 + 2 = 4.','每個梯形有兩個直角，合共 2 + 2 = 4 個。'],
   ['No. There is a piece on each side of the join. You can trace the whole outline without following it.','不是。接縫兩旁都有圖形。沿着外圍描一圈，不用經過這條斜線。'],
   ['The join ends on two straight edges. Four equal sides of length 7 and four right angles make a square.','接縫兩端在直邊上。四邊都長 7，四個角都是直角，所以是正方形。'],
   ['This tall rectangle has four right angles. Its width is 6 and its height is 9.','這個長方形有四個直角，橫向長 6，縱向長 9。']][j],'formed');
 });
 const fit=(model,x,y,feedback,missing=false)=>{
  const [a,b]=model.pieces;
  return {...demo(model.source,missing?[a]:[a,transform(b,x,y,0)],['Do the pieces fill the dashed frame exactly?','小圖形剛好填滿虛線框嗎？'],feedback,'fits'),fixed:model.pieces};
 };
 return [
  fit(diagonal(8,6),0,0,['Yes. The long sides meet along the diagonal. Every part is covered just once.','是。兩條最長的邊沿對角線拼合，每個部分都只蓋了一次。']),
  fit(pair(10,5,4),2,0,['No. B sticks out to the right. Slide B left to close the gap as shown below.','不是。B 伸出右邊框。把 B 向左移，像下圖那樣填滿空隙。']),
  fit(diagonal(7,5),-1,-1,['No. The pieces overlap and the top is empty. Move B up and right as shown below.','不是。兩塊有重疊，上方留空。把 B 向上和向右移，如下圖。']),
  fit(pair(12,6,4),0,0,['No. A fills only half the frame. Add the matching trapezium B as shown below.','不是。A 只填滿一半。補上形狀和大小相同的梯形 B，如下圖。'],true),
  fit(pair(9,6,6),0,0,['Yes. The sloping sides meet and all four outer edges follow the frame.','是。兩條斜邊拼合，四條外邊都跟虛線框重合。'])];
}
function pages(i,q,lang){
 const k=+(lang==='zh'),p=t=>'<p>'+esc(t[k])+'</p>',visual=diagram(q,lang),plain=diagram(q,lang,'outline');
 const cue=[
 ['Trace the outside. Count a new side only when you turn. Check whether you return to the start.','沿外圍描畫，轉向時才數新的一邊。看看能否回到起點。'],
 ['Find the right angle left in each piece. Compare the two sides that meet there.','找出每塊保留的直角，比較夾着直角的兩條邊。'],
 ['Trace each piece separately. The cut is an edge of both pieces.','逐塊沿邊描畫。剪口是相鄰兩塊各自的一條邊。'],
 ['Follow the outside. Keep going straight where two edges line up.','沿外圍走。兩段邊在同一直線上時，繼續直走。'],
 ['Look at the ends of the join. Does the outside turn there?','看看接縫的兩端。外邊在那裏有轉向嗎？'],
 ['Look for empty space, overlap and any part outside the frame.','找找有沒有空隙、重疊或伸出框外的部分。']
 ][i];
 const first=i===1||i===2?diagram(q,lang,'plan'):visual;
 const last=i===5?diagram({...q,pieces:q.fixed},lang):i===0||i===3||i===4?plain:visual;
 return [p(q.prompt)+first,p(cue)+(i===0?plain:visual),p(q.feedback)+last];
}
let activeModel=-1,step=0,example=0,cutSource=0,chosen=[],prediction='',cutPieces=null,kit=0,selected=1,positions=[[0,0,0],[6,4,2]],boardChecked=false;
const sources=[[[0,0],[6,0],[6,4],[0,4]],[[0,0],[4,0],[4,4],[0,4]],[[0,0],[6,0],[6,4],[3,6],[0,4]]];
function cutting(T,lang){const src=sources[cutSource];return `<details class="cb-cut"><summary>${T('Try a cut','試剪一刀')}</summary><label for="cb-source">${T('Paper shape','紙圖形')}</label><select id="cb-source">${[T('Rectangle','長方形'),T('Square','正方形'),T('Pentagon','五邊形')].map((s,i)=>`<option value="${i}" ${i===cutSource?'selected':''}>${s}</option>`).join('')}</select>${diagram({source:src,pieces:cutPieces||[],corners:true,selected:chosen},lang)}<p>${cutPieces?T('Trace each piece. Count the cut as a side of both pieces.','沿每塊圖形的邊走一圈。剪開的邊在兩塊圖形中都要數一次。'):chosen.length===2?T('To change a corner, press its letter again.','要改選頂點，請再按一次已選的字母。'):T('Choose two corners that are not next to each other.','選兩個不相鄰的頂點。')}</p><div class="actions">${src.map((_,i)=>`<button id="cb-corner-${i}" data-cb-corner="${i}" aria-pressed="${chosen.includes(i)}" ${cutPieces?'disabled':''}>${String.fromCharCode(80+i)}</button>`).join('')}</div><label for="cb-prediction">${T('My prediction','我的預測')}</label><select id="cb-prediction" ${cutPieces?'disabled':''}><option value="">${T('Choose…','選擇…')}</option>${[['3,3',T('Two triangles','兩個三角形')],['3,4',T('A triangle and a quadrilateral','一個三角形及一個四邊形')],['4,4',T('Two quadrilaterals','兩個四邊形')]].map(([v,t])=>`<option value="${v}" ${prediction===v?'selected':''}>${t}</option>`).join('')}</select><div class="actions"><button id="cb-cut-now" ${chosen.length===2&&prediction&&!cutPieces?'':'disabled'}>${T('Show my cut','顯示剪法')}</button><button id="cb-cut-clear">${T('Start again','重新開始')}</button></div><p id="cb-cut-status" role="status">${cutPieces?((cutPieces.map(p=>p.length).sort().join(',')===prediction?T('Your prediction matches. ','預測正確。'):T('Compare your prediction with the pieces. ','把預測跟剪出的圖形比較。'))+cutPieces.map((p,j)=>String.fromCharCode(65+j)+' ('+p.length+T(' sides',' 條邊')+') '+name(p,lang)).join(' + ')):T('The pieces will appear after your prediction.','先作預測，才顯示小圖形。')}</p><small>${T('Temporary model. Keep real cutting evidence in the observation below.','模型只暫存，實際剪紙證據記在下方觀察紀錄。')}</small></details>`;}
const kits=[{target:[[0,0],[4,0],[4,4],[0,4]],piece:[[0,0],[4,0],[0,4]],start:[[0,0,0],[6,4,2]]},{target:[[0,0],[8,0],[8,4],[0,4]],piece:[[0,0],[3,0],[5,4],[0,4]],start:[[0,0,0],[10,4,2]]}];
const boardPieces=()=>positions.map(([x,y,r])=>transform(kits[kit].piece,x,y,r));
function assembly(T,lang){const k=kits[kit],pieces=boardPieces(),ok=fits(k.target,pieces,[k.piece,k.piece]);return `<details class="cb-assembly"><summary>${T('Move the pieces','移動小圖形')}</summary><label for="cb-kit">${T('Pieces','小圖形')}</label><select id="cb-kit">${[T('Two triangles → square','兩個三角形 → 正方形'),T('Two trapeziums → rectangle','兩個梯形 → 長方形')].map((s,i)=>`<option value="${i}" ${i===kit?'selected':''}>${s}</option>`).join('')}</select>${diagram({source:k.target,pieces,kind:'fits'},lang)}<label for="cb-piece">${T('Move piece','移動這塊')}</label><select id="cb-piece"><option value="0" ${selected===0?'selected':''}>A</option><option value="1" ${selected===1?'selected':''}>B</option></select><div class="actions cb-moves">${[['left',T('Left','向左')],['right',T('Right','向右')],['up',T('Up','向上')],['down',T('Down','向下')],['turn',T('Turn','轉動')]].map(([v,t])=>`<button id="cb-${v}" data-cb-move="${v}">${t}</button>`).join('')}</div><div class="actions"><button id="cb-fit">${T('Check fit','檢查拼合')}</button><button id="cb-board-clear">${T('Start again','重新開始')}</button></div><p id="cb-fit-status" role="status">${boardChecked?(ok?T('Exact fit: every piece once, no gaps or overlaps.','剛好拼合：每塊用一次，沒有空隙或重疊。'):T('Not yet. Check the dashed outline, gaps and overlaps.','還未完成，檢查虛線外框、空隙及重疊。')):T('Slide or turn. Pieces keep their size and shape.','平移或轉動，小圖形大小及形狀不變。')}</p><small>${T('Temporary model; no quiz marks. Try the real paper pieces too.','模型只暫存，不計小測分數，也要試用真正的紙圖形。')}</small></details>`;}
function render(l,store,h){if(activeModel!==l.model){activeModel=l.model;kit=l.model===4?1:0;positions=kits[kit].start.map(p=>[...p]);}const lang=root.MathQuizP4Learn?.lang||document.documentElement.lang.slice(0,2),list=examples(l.model),q=list[Math.min(example,list.length-1)],ps=pages(l.model,q,lang),n=Math.min(step,ps.length-1);return `<section class="model cb-model"><h2>${h.T('See one step','看一步')}</h2><label for="cb-example">${h.T('Example','例子')}</label><select id="cb-example">${list.map((q,i)=>`<option value="${i}" ${i===example?'selected':''}>${i+1}</option>`).join('')}</select><div class="cb-step">${ps[n]}</div><div class="actions"><button id="cb-back" ${n===0?'disabled':''}>${h.T('Previous step','上一步')}</button><button id="cb-next" ${n===ps.length-1?'disabled':''}>${h.T('Next step','下一步')}</button></div></section>${l.model===2?cutting(h.T,lang):''}${l.model===3||l.model===4?assembly(h.T,lang):''}`;}
function bind(store,{render}){const redraw=(focus,section)=>{render('',focus);if(section)document.querySelector(section).open=true;const button=document.getElementById(focus);
 if(button?.disabled&&(focus==='cb-next'||focus==='cb-back'))document.getElementById(focus==='cb-next'?'cb-back':'cb-next').focus();
 else button?.focus()};document.getElementById('cb-next')?.addEventListener('click',()=>{step++;redraw('cb-next')});document.getElementById('cb-back')?.addEventListener('click',()=>{step=Math.max(0,step-1);redraw('cb-back')});document.getElementById('cb-example')?.addEventListener('change',e=>{example=+e.target.value;step=0;redraw('cb-example')});const resetCut=()=>{chosen=[];prediction='';cutPieces=null};document.getElementById('cb-source')?.addEventListener('change',e=>{cutSource=+e.target.value;resetCut();redraw('cb-source','.cb-cut')});document.querySelectorAll('[data-cb-corner]').forEach(b=>b.addEventListener('click',()=>{const n=+b.dataset.cbCorner;if(chosen.includes(n))chosen=chosen.filter(x=>x!==n);else if(chosen.length<2)chosen.push(n);redraw(b.id,'.cb-cut')}));document.getElementById('cb-prediction')?.addEventListener('change',e=>{prediction=e.target.value;redraw('cb-prediction','.cb-cut')});document.getElementById('cb-cut-now')?.addEventListener('click',()=>{const p=split(sources[cutSource],...chosen);if(!p){const el=document.getElementById('cb-cut-status');el.textContent=document.documentElement.lang.startsWith('zh')?'這是外邊，請選不相鄰的頂點。':'That is an outside edge. Choose corners that are not next to each other.';return;}cutPieces=p;redraw('cb-cut-clear','.cb-cut')});document.getElementById('cb-cut-clear')?.addEventListener('click',()=>{resetCut();redraw('cb-cut-clear','.cb-cut')});const resetBoard=()=>{positions=kits[kit].start.map(p=>[...p]);selected=1;boardChecked=false};document.getElementById('cb-kit')?.addEventListener('change',e=>{kit=+e.target.value;resetBoard();redraw('cb-kit','.cb-assembly')});document.getElementById('cb-piece')?.addEventListener('change',e=>{selected=+e.target.value;redraw('cb-piece','.cb-assembly')});document.querySelectorAll('[data-cb-move]').forEach(b=>b.addEventListener('click',()=>{const p=positions[selected],a=b.dataset.cbMove;if(a==='turn')p[2]=(p[2]+1)%4;else if(a==='left')p[0]=Math.max(-6,p[0]-1);else if(a==='right')p[0]=Math.min(14,p[0]+1);else if(a==='up')p[1]=Math.min(12,p[1]+1);else if(a==='down')p[1]=Math.max(-6,p[1]-1);boardChecked=false;redraw(b.id,'.cb-assembly')}));document.getElementById('cb-fit')?.addEventListener('click',()=>{boardChecked=true;redraw('cb-fit','.cb-assembly')});document.getElementById('cb-board-clear')?.addEventListener('click',()=>{resetBoard();redraw('cb-board-clear','.cb-assembly')});}
root.MathQuizP4Cutbuild={area,clip,rigid,fits,split,transform,diagram,examples,pages,render,bind,kits};
})(window);
