((root)=>{'use strict';
const codes=['N','NE','E','SE','S','SW','W','NW'],words=[['North','北'],['Northeast','東北'],['East','東'],['Southeast','東南'],['South','南'],['Southwest','西南'],['West','西'],['Northwest','西北']],vectors=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]],esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],cw=a=>[-a[1],a[0]];
function rotate(v,k){let p=[...v];for(let i=0;i<(k%4+4)%4;i++)p=cw(p);return p;}
function direction(delta,n){const N=dot(delta,n),E=dot(delta,cw(n));if(!N&&!E||N&&E&&Math.abs(Math.abs(N)-Math.abs(E))>1e-7)return null;return({'0,1':'N','1,1':'NE','1,0':'E','1,-1':'SE','0,-1':'S','-1,-1':'SW','-1,0':'W','-1,1':'NW'})[[Math.sign(E),Math.sign(N)].join(',')];}
const label=(c,lang)=>{const i=codes.indexOf(c);return i<0?c:(lang==='zh'?words[i][1]+'（'+c+'）':c+' · '+words[i][0]);};
function arrow(a,b,cls,color,dashed=false){const d=sub(b,a),len=Math.hypot(...d)||1,u=d.map(x=>x/len),v=cw(u),base=b.map((x,i)=>x-u[i]*8);return `<line class="${cls}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${color}" stroke-width="3" ${dashed?'stroke-dasharray="5 4"':''}/><polygon points="${[b,base.map((x,i)=>x+v[i]*4),base.map((x,i)=>x-v[i]*4)].map(p=>p.join(',')).join(' ')}" fill="${color}"/>`;}
function svg(body,description){return `<svg class="dr-diagram" viewBox="0 0 300 260" role="img" aria-label="${esc(description)}"><title>${esc(description)}</title>${body}</svg>`;}
const screen=(v,lang)=>{const a={'0,-1':['up','上方'],'1,-1':['upper right','右上方'],'1,0':['right','右方'],'1,1':['lower right','右下方'],'0,1':['down','下方'],'-1,1':['lower left','左下方'],'-1,0':['left','左方'],'-1,-1':['upper left','左上方'],'0,0':['the same point','同一點']};return a[v.map(Math.sign).join(',')][lang==='zh'?1:0];};
function mapDiagram(q,lang){const T=(a,b)=>lang==='zh'?b:a,n=q.north||[0,-1],northStart=[250,45],northEnd=n.map((x,i)=>northStart[i]+x*18);let body=arrow(northStart,northEnd,'dr-north','#176b60')+`<text x="${250+n[0]*30}" y="${50+n[1]*(n[1]>0?36:30)}" text-anchor="middle" font-size="16">N</text>`;
const points=q.points||{},ps=Object.values(points),all=ps.length>1?ps:[[-2,-2],[2,2]],lo=[Math.min(...all.map(p=>p[0])),Math.min(...all.map(p=>p[1]))],hi=[Math.max(...all.map(p=>p[0])),Math.max(...all.map(p=>p[1]))],scale=Math.min(28,210/Math.max(1,hi[0]-lo[0]),120/Math.max(1,hi[1]-lo[1])),xy=p=>[150+(p[0]-(lo[0]+hi[0])/2)*scale,160+(p[1]-(lo[1]+hi[1])/2)*scale];
for(const[a,b]of q.roads||[]){const p=xy(points[a]),r=xy(points[b]);body+=`<line class="dr-road" data-from="${a}" data-to="${b}" x1="${p[0]}" y1="${p[1]}" x2="${r[0]}" y2="${r[1]}" stroke="#82958d" stroke-width="8"/>`;}
if(q.facing){const a=xy(points.A||[0,0]),v=q.facing,len=Math.hypot(...v),b=a.map((x,i)=>x+v[i]/len*32);body+=arrow(a,b,'dr-facing','#914d09');}
// Keep labels clear of roads and the initial facing arrow.
if(q.trace){
 const a=xy(points[q.reference]),b=xy(points[q.target]),v=sub(b,a),len=Math.hypot(...v);
 body+=arrow(a.map((x,i)=>x+v[i]*7/len),b.map((x,i)=>x-v[i]*8/len),'dr-trace','#914d09',true);
}
const labels=[];
for(const [k,p] of Object.entries(points)){
 const a=xy(p);
 const rays=(q.roads||[]).filter(pair=>pair.includes(k)).map(pair=>sub(points[pair.find(x=>x!==k)],p));
 if(q.facing&&k==='A')rays.push(q.facing);
 if(q.trace)rays.push(sub(points[k===q.reference?q.target:q.reference],p));
 const choices=[[0,21],[21,0],[-21,0],[0,-21],[17,17],[-17,17],[17,-17],[-17,-17]];
 const [dx,dy]=choices.find(v=>{
  const x=a[0]+v[0],y=a[1]+v[1];
  if(x<12||x>288||y<14||y>246)return false;
  if(labels.some(([u,w])=>Math.abs(u-x)<23&&Math.abs(w-y)<25))return false;
  if(ps.some(other=>other!==p&&Math.hypot(...sub(xy(other),[x,y]))<20))return false;
  return rays.every(ray=>dot(ray,v)<=0||Math.abs(dot(cw(ray),v))/Math.hypot(...ray)>15);
 })||choices[0];
 const x=a[0]+dx,y=a[1]+dy;
 labels.push([x,y]);
 body+=`<circle class="dr-place" data-place="${k}" cx="${a[0]}" cy="${a[1]}" r="5" fill="${k===q.reference?'#176b60':'#624413'}"/><rect x="${x-10}" y="${y-11}" width="20" height="22" rx="3" fill="#fff"/><text class="dr-place-label" x="${x}" y="${y+6}" text-anchor="middle" font-size="17" font-weight="bold">${k}</text>`;
}
const desc=T('Map. North arrow points ','地圖，北方箭咀指向')+screen(n,lang)+'. '+Object.entries(points).filter(([k])=>k!==(q.reference||'A')).map(([k,p])=>T('From '+(q.reference||'A')+', ','由'+(q.reference||'A')+'望去，')+k+' '+screen(sub(p,points[q.reference]||points.A||[0,0]),lang)).join('; ')+(q.facing?T('. Starting facing arrow: ','。開始時面向箭咀：')+screen(q.facing,lang):'')+(q.roads?T('. Roads: ','。道路：')+q.roads.map(x=>x.join('–')).join(', '):'');return svg(body,desc);}
function roseDiagram(q,lang){const T=(a,b)=>lang==='zh'?b:a,xy=p=>[150+p[0]*32,130+p[1]*32];let body='';for(const i of [0,2,4,6]){const v=vectors[i],b=xy(v.map(x=>x*2.6));body+=arrow([150,130],b,'dr-spoke','#99aca4')+`<text x="${150+v[0]*104}" y="${135+v[1]*104}" text-anchor="middle" font-size="18">${codes[i]}</text>`;}
for(const[k,p]of Object.entries(q.points)){const a=xy(p);body+=`<circle class="dr-place" data-place="${k}" cx="${a[0]}" cy="${a[1]}" r="5" fill="#176b60"/><text x="${a[0]+(p[0]>0?16:-16)}" y="${a[1]+23}" text-anchor="middle" font-size="18" font-weight="bold">${k}</text>`;}body+=`<line class="dr-north" x1="150" y1="130" x2="150" y2="98" stroke="none"/>`;return svg(body,T('Rose: N up, E right, S down, W left. From O, A is ','方向圖：N在上、E在右、S在下、W在左。由O望去，A在')+screen(q.points.A,lang));}
function compassDiagram(q,lang){const T=(a,b)=>lang==='zh'?b:a,n=q.north||[0,-1],dial=q.dialNorth||n,c=[150,130],point=(v,r)=>c.map((x,i)=>x+v[i]/Math.hypot(...v)*r);let body='<circle cx="150" cy="130" r="81" fill="#f6f7ec" stroke="#6d8378" stroke-width="2"/>';
for(let i=0;i<8;i++){const v=[vectors[i][0]*cw(dial)[0]-vectors[i][1]*dial[0],vectors[i][0]*cw(dial)[1]-vectors[i][1]*dial[1]],p=point(v,103);body+=`<text class="dr-dial-label" data-code="${codes[i]}" x="${p[0]}" y="${p[1]+5}" font-size="16" text-anchor="middle">${codes[i]}</text>`;}
const end=point(n,59);body+=arrow(c,end,'dr-north','#176b60')+`<text x="${end[0]+(n[0]===0?12:0)}" y="${end[1]+(n[1]===0?-12:4)}" text-anchor="middle" font-size="15" fill="#176b60">N</text>`;const other=point(n,-40);body+=`<line x1="150" y1="130" x2="${other[0]}" y2="${other[1]}" stroke="#8d9b96" stroke-width="3"/>`;body+=arrow(c,point(q.look||[1,0],83),'dr-sight','#785923',true);return svg(body,T('Model compass. North-seeking end: ','指南針模型。指北端：')+screen(n,lang)+T('. Dial N: ','。刻度盤N：')+screen(dial,lang)+T('. Dashed sighting line: ','。虛線視線：')+screen(q.look||[1,0],lang));}
function diagram(q,lang='en'){const T=(a,b)=>lang==='zh'?b:a,conditions={moving:T('Level; needle moving.','水平，指針仍在移動。'),tilted:T('Needle still; compass tilted.','指針靜止，指南針傾斜。'),interference:T('A magnet is beside the compass.','指南針旁有磁鐵。'),ready:T('Level, settled and clear of interference.','水平、穩定，沒有干擾。')};return (q.instructions?`<ol class="dr-instructions">${q.instructions.map(x=>`<li>${esc(x[lang==='zh'?1:0])}</li>`).join('')}</ol>`:'')+(q.kind==='ready'?`<p class="dr-condition">${T('Model: ','模型：')}${conditions[q.condition]}</p>`:'')+(q.kind==='rose'?roseDiagram(q,lang):['compass','ready'].includes(q.kind)?compassDiagram(q,lang):mapDiagram(q,lang))+`<small class="dr-caption">${['compass','ready'].includes(q.kind)?T('Model only. N arrow: north-seeking end.','只是模型，N箭咀為指北端。'):q.kind==='turn'?T('Brown arrow: facing at the start.','啡色箭咀：開始時面向的方向。'):T('Use the north arrow.','根據北方箭咀。')}</small>`;}
// Standalone teaching examples. No answer or diagram is drawn from a practice record.
// Standalone teaching examples. No answer or diagram is drawn from a practice record.
function examples(i){
 const v=(j,r=1)=>vectors[(j+8)%8].map(x=>x*r);
 if(i===0)return [0,2,4,6,1,3,5,7].map(j=>({kind:'rose',points:{O:[0,0],A:v(j,1.5)},turnSteps:j%2?1:-1}));
 if(i<4)return Array.from({length:8},(_,j)=>{
  const n=i===3?1+j%3:0,points={H:[0,0],K:v(j+2*n,3)};
  return {kind:'relative',north:v(2*n),points,reference:i===2?'K':'H',target:i===2?'H':'K'};
 });
 if(i===4)return ['moving','tilted','interference','ready',null,null,null,null,null,null,null].map((condition,j)=>{
  const n=[0,1,2,3,1,2,0,0,3,1,2][j];
  return {kind:condition?'ready':'compass',condition,north:v(n*2),look:v(n*2+[1,3,5,7,1,3,5,7,2,6,5][j])};
 });
 return [1,-1,2,-2,1,-1,1,-1,2].map((turn,j)=>{
  const a=[2,7,3,6,1,5,7,3,1][j],facing=v(a),north=v(2*(j%4));
  if(j<4)return {kind:'turn',north,points:{A:[0,0]},reference:'A',facing,turn};
  const points={A:v(a+4,3),B:[0,0],P:v(a+2,3),Q:v(a-2,3),R:v(a,3)};
  if(j%2)[points.P,points.Q]=[points.Q,points.P];
  return {kind:'route',north,points,reference:'A',facing,turn,roads:[['A','B'],['B','P'],['B','Q'],['B','R']]};
 });
}
function pages(i,q,lang){
 const T=(a,b)=>lang==='zh'?b:a,L=c=>label(c,lang),pos=v=>screen(v,lang);
 let ask,guide,reason,result;
 if(i===0){
  const j=codes.indexOf(direction(q.points.A,[0,-1])),right=q.turnSteps>0;
  ask=T('Face A from O. Turn one eighth of a turn '+(right?'clockwise':'anticlockwise')+'. Which way do you face?', '從 O 面向 A，'+(right?'順':'逆')+'時針轉八分之一圈。現在面向哪一方？');
  guide=T('Imagine eight equally spaced marks. Add one halfway between each pair of neighbouring arrows.','想像圓周上有八個等距的刻度。在每兩支相鄰的箭咀正中間加一個刻度。');
  reason=T('Start at '+codes[j]+'. Move one mark '+(right?'clockwise':'anticlockwise')+'.','從 '+codes[j]+' 開始，'+(right?'順':'逆')+'時針移一格。');
  result=L(codes[(j+8+q.turnSteps)%8]);
 }else if(i<4){
  const {reference:a,target:b,points:p,north:n}=q,d=sub(p[b],p[a]);
  ask=T('You walk from '+a+' to '+b+'. In which direction?', '從 '+a+' 走到 '+b+'，是向哪一方走？');
  guide=i===2?T('The outward walk went from H to K. Follow the arrow back to H.','去程由 H 走到 K。沿箭咀走回 H。'):i===3?T('Turn the page in your mind until N points up. Both places turn with it.','想像把地圖轉至北方朝上。兩個地點也要一起轉。'):T('Put your finger on H. Trace a straight path to K.','把手指放在 H，沿直線移到 K。');
  reason=i===2?T('H to K is '+direction(p.K,n)+'. Turn halfway round to return to H.','從 H 到 K 是向'+L(direction(p.K,n))+'走。轉半圈便是回程方向。'):T('North points '+pos(n)+' and east points '+pos(cw(n))+'. Trace H to K. On the page you move '+pos(d)+'.','北方在'+pos(n)+'，東方在'+pos(cw(n))+'。圖上 K 在 H 的'+pos(d)+'。');
  result=L(direction(d,n));
 }else if(q.kind==='ready'){
  ask=T('Can you take a reading now? What should you do?', '現在可以讀數嗎？應該怎樣做？');
  guide=T('Check three things. Is the compass flat? Is the needle still? Are magnets far away?', '檢查三件事。指南針放平了嗎？指針停定了嗎？附近有磁鐵嗎？');
  [reason,result]={
   moving:[T('The needle may still change direction.','指針的方向還會改變。'),T('Wait for it to settle.','等指針停定。')],
   tilted:[T('A tilted needle may catch on the case.','指南針傾斜時，指針可能碰到外殼。'),T('Lay it flat and wait.','放平後等指針停定。')],
   interference:[T('The magnet can pull the needle off course.','磁鐵會令指針偏轉。'),T('Move away from the magnet and check again.','遠離磁鐵，再檢查一次。')],
   ready:[T('The compass passes all three checks.','三項檢查都通過了。'),T('Line up N with the north end and read.','把 N 對準指北端，再讀數。')]
  }[q.condition];
 }else if(i===4){
  ask=T('The dashed arrow points to a boat. Which way is the boat from you?', '虛線箭咀指向一艘船。船在你的哪一方？');
  guide=T('Find the end marked N. Check that N on the dial lines up with it.','找出標有 N 的指北端，看看刻度盤上的 N 是否對準它。');
  reason=T('North points '+pos(q.north)+'. Follow the dashed arrow from the centre to the '+pos(q.look)+' and read the letters.','北方在'+pos(q.north)+'。從中心沿虛線箭咀望向'+pos(q.look)+'，讀出外圈的字母。');
  result=L(direction(q.look,q.north));
 }else{
  const route=q.kind==='route',move=T((q.turn>0?'right':'left')+' through '+(Math.abs(q.turn)===1?'one right angle':'two right angles'), '向'+(q.turn>0?'右':'左')+'轉'+(Math.abs(q.turn)===1?'一':'兩')+'個直角'),end=rotate(q.facing,q.turn);
  ask=route?T('Walk from A to B. At B turn '+move+'. Which place is next?','由 A 走到 B，在 B '+move+'。下一站是哪裏？'):T('Face along the brown arrow. Turn '+move+'. Which direction do you face?', '面向啡色箭咀所指的方向，'+move+'。現在面向哪一方？');
  guide=T('Point a pencil along the brown arrow. Each right angle is a quarter turn.','把鉛筆尖指向啡色箭咀的方向。每轉一個直角就是轉四分之一圈。');
  reason=T('Start facing '+direction(q.facing,q.north)+'. After the turn you point '+pos(end)+' on the page.','開始時面向'+L(direction(q.facing,q.north))+'。轉動後指向圖中的'+pos(end)+'。');
  result=route?Object.keys(q.points).find(k=>k!=='B'&&direction(q.points[k],q.north)===direction(end,q.north)):L(direction(end,q.north));
 }
 const pic=diagram(q,lang),prompt='<p>'+esc(ask)+'</p>';
 const traced=q.kind==='relative'?diagram({...q,trace:true},lang):pic;
 return [prompt+pic,prompt+'<p>'+esc(guide)+'</p>'+traced,'<p>'+esc(reason)+'</p><p class="dr-answer"><strong>'+esc(result)+'</strong></p>'+traced];
}
let step=0,example=0,mapTurn=0,mapTarget=1,mapRevealed=false,dialTurn=0,compassRead=false;const compassNorth=1;
function rotationModel(T,lang){const n=rotate([0,-1],mapTurn),v=rotate(vectors[mapTarget].map(x=>x*2),mapTurn),q={kind:'relative',north:n,points:{A:[0,0],B:v},reference:'A',target:'B'};return `<details class="dr-rotate"><summary>${T('Turn a map','轉動一幅地圖')}</summary><label for="dr-target">${T('Place B','B的位置')}</label><select id="dr-target">${codes.map((c,i)=>`<option value="${i}" ${i===mapTarget?'selected':''}>${esc(label(c,lang))}</option>`).join('')}</select>${mapDiagram(q,lang)}<div class="actions"><button id="dr-map-turn">${T('Turn paper right','向右轉動紙張')}</button><button id="dr-map-show">${T('Check direction','檢查方向')}</button></div><p id="dr-map-status" role="status">${mapRevealed?T('From A to B: ','由A望向B：')+label(codes[mapTarget],lang):T('The places and north arrow turn together.','地點及北方箭咀一起轉動。')}</p></details>`;}
function alignModel(T,lang){const n=rotate([0,-1],compassNorth),aligned=dialTurn===compassNorth;return `<details class="dr-align"><summary>${T('Align a model compass','對準指南針模型')}</summary><p>${T('Turn the dial N to the north-seeking end.','把刻度盤的N轉到指北端。')}</p>${compassDiagram({north:n,dialNorth:rotate([0,-1],dialTurn),look:rotate(vectors[2],compassNorth)},lang)}<div class="actions"><button id="dr-dial-left">${T('Turn dial left','向左轉刻度盤')}</button><button id="dr-dial-right">${T('Turn dial right','向右轉刻度盤')}</button><button id="dr-read" ${aligned?'':'disabled'}>${T('Read sighting line','讀虛線方向')}</button></div><p id="dr-align-status" role="status">${compassRead?label('E',lang):aligned?T('N is aligned. Read the dashed line.','N已對準，讀虛線方向。'):T('N is not aligned yet.','N還未對準。')}</p><small>${T('Picture only; this does not measure your device direction.','只是圖像，不會量度裝置方向。')}</small></details>`;}
function notebook(store,T,lang){const input=(id,t,type='text')=>`<label for="${id}">${t}</label><input id="${id}" type="${type}" ${type==='text'?'maxlength="800"':''} required>`,select=(id,t)=>`<label for="${id}">${t}</label><select id="${id}" required><option value="" selected>${T('Choose…','選擇…')}</option>${codes.map(c=>`<option value="${c}">${esc(label(c,lang))}</option>`).join('')}</select>`;
const saved=(n,c)=>`<section class="dr-reading"><h4>${n}</h4><p>${esc(c.date)} · ${esc(label(c.direction,lang))} / ${esc(label(c.repeat,lang))}</p>${c.direction!==c.repeat?`<p>${T('Readings differ. Check the tool and location before trying again.','兩次讀數不同，再試前先檢查儀器及位置。')}</p>`:''}<p class="saved">${esc(c.help||T('Help not recorded','未記錄協助'))}</p></section>`;
return `<details class="dr-notebook"><summary>${T('Record real compass readings','記錄實際指南針讀數')}</summary><p>${T('Use a real instrument with an adult. These are your reports, not quiz marks.','與成人使用真正儀器，這裡是你的紀錄，不是小測分數。')}</p><p>${T('Follow its instructions to find the north-seeking end; colours vary. Keep level, wait and avoid interference.','按儀器指示找指北端，顏色可以不同。保持水平、等待穩定並避開干擾。')}</p>${['out','back'].map((id,i)=>{const c=store.state.compass[id],p='dr-'+id+'-';return `<section><h3>${i?T('From the other place','由另一地點望回來'):T('From the first place','由第一個地點望過去')}</h3>${!c?`<form id="${p}start" data-compass-start="${id}">${input(p+'reference',T('From which place?','由哪個地點？'))}${input(p+'target',T('Look towards which place?','望向哪個地點？'))}${input(p+'tool',T('Real compass used','使用的真正指南針'))}${select(p+'guess',T('My prediction','我的預測'))}<button>${T('Keep prediction','保留預測')}</button></form>`:`<p class="saved">${esc(c.reference)} → ${esc(c.target)} · ${esc(c.tool)}</p><p>${T('Original prediction: ','原預測：')}${esc(label(c.guess,lang))}</p>${c.first?saved(T('First readings','首次讀數'),c.first):''}${c.retry?saved(T('Later attempt','後來的嘗試'),c.retry):''}${!c.retry?`<details class="dr-entry" ${c.first?'':'open'}><summary>${c.first?T('Record a later attempt','記錄後來的嘗試'):T('Add actual readings','加入實際讀數')}</summary><form id="${p}read" data-compass-read="${id}" data-kind="${c.first?'retry':'first'}">${input(p+'date',T('Actual date','實際日期'),'date')}${select(p+'direction',T('First reading','第一個讀數'))}${select(p+'repeat',T('Check again','再量一次'))}<details><summary>${T('Help received','獲得的協助')}</summary><label for="${p}help">${T('Who helped or recorded?','由誰協助或記錄？')}</label><textarea id="${p}help" maxlength="800"></textarea></details><button>${T('Save readings','儲存讀數')}</button></form></details>`:''}`}</section>`}).join('')}<p id="dr-record-status" role="status" tabindex="-1"></p></details>`;}
function render(l,store,h){const lang=root.MathQuizP4Learn?.lang||document.documentElement.lang.slice(0,2),list=examples(l.model),q=list[Math.min(example,list.length-1)],ps=pages(l.model,q,lang),n=Math.min(step,ps.length-1);return `<section class="model dr-model"><h2>${h.T('See one step','看一步')}</h2><label for="dr-example">${h.T('Example','例子')}</label><select id="dr-example">${list.map((q,i)=>`<option value="${i}" ${i===example?'selected':''}>${i+1}</option>`).join('')}</select><div class="dr-step">${ps[n]}</div><div class="actions"><button id="dr-back" ${n===0?'disabled':''}>${h.T('Previous step','上一步')}</button><button id="dr-next" ${n===ps.length-1?'disabled':''}>${h.T('Next step','下一步')}</button></div></section>${l.model===3?rotationModel(h.T,lang):''}${l.model===4?alignModel(h.T,lang)+notebook(store,h.T,lang):''}`;}
function bind(store,{render}){const redraw=(id,section)=>{render('',id);if(section)document.querySelector(section).open=true;const el=document.getElementById(id);if(el?.disabled&&(id==='dr-back'||id==='dr-next'))document.getElementById(id==='dr-back'?'dr-next':'dr-back').focus();else el?.focus()};document.getElementById('dr-next')?.addEventListener('click',()=>{step++;redraw('dr-next')});document.getElementById('dr-back')?.addEventListener('click',()=>{step=Math.max(0,step-1);redraw('dr-back')});document.getElementById('dr-example')?.addEventListener('change',e=>{example=+e.target.value;step=0;redraw('dr-example')});document.getElementById('dr-target')?.addEventListener('change',e=>{mapTarget=+e.target.value;mapRevealed=false;redraw('dr-target','.dr-rotate')});document.getElementById('dr-map-turn')?.addEventListener('click',()=>{mapTurn=(mapTurn+1)%4;mapRevealed=false;redraw('dr-map-turn','.dr-rotate')});document.getElementById('dr-map-show')?.addEventListener('click',()=>{mapRevealed=true;redraw('dr-map-show','.dr-rotate')});for(const [id,k]of [['dr-dial-left',-1],['dr-dial-right',1]])document.getElementById(id)?.addEventListener('click',()=>{dialTurn=(dialTurn+k+4)%4;compassRead=false;redraw(id,'.dr-align')});document.getElementById('dr-read')?.addEventListener('click',()=>{if(dialTurn!==compassNorth)return;compassRead=true;redraw('dr-read','.dr-align')});
const save=(form,ok)=>{if(ok){render(form.id,'dr-record-status');document.querySelector('.dr-notebook').open=true;}const e=document.getElementById('dr-record-status'),zh=document.documentElement.lang.startsWith('zh');e.textContent=ok?(store.volatile?(zh?'只在此分頁暫存，並未儲存。':'Kept only in this tab; not saved.'):(zh?'已保留紀錄，沒有增加小測分數。':'Record kept. No quiz marks added.')):(zh?'未能記錄，請檢查欄位或重新載入已存紀錄。':'Could not save. Check fields or reload the saved record.');e.focus();};
document.querySelectorAll('[data-compass-start]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const id=f.dataset.compassStart,v={};for(const k of ['reference','target','tool','guess'])v[k]=document.getElementById('dr-'+id+'-'+k).value;save(f,store.compassStart(id,v));}));document.querySelectorAll('[data-compass-read]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const id=f.dataset.compassRead,v={};for(const k of ['direction','repeat','date','help'])v[k]=document.getElementById('dr-'+id+'-'+k).value;save(f,store.compassRead(id,f.dataset.kind,v));}));}
root.MathQuizP4Directions={codes,words,vectors,rotate,direction,label,mapDiagram,roseDiagram,compassDiagram,diagram,examples,pages,render,bind};
})(window);
