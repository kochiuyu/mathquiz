window.p6TurnWhy=function(q,T){
 const spec={
 'p6-degree-together-1':[4,1],
 'p6-degree-together-2':[2,1],
 'p6-degree-easy-1-r2':[4,2],
 'p6-degree-easy-2':[8,1],
 'p6-degree-easy-3':[4,3],
 'p6-degree-normal-1-r2':[3,1],
 'p6-degree-normal-2-r2':[12,5,'clock'],
 'p6-degree-normal-3-r2':[8,5,'dance'],
 'p6-degree-difficult-1-r2':[4,1,'robot'],
 'p6-degree-difficult-2-r2':[8,2,'car'],
 'p6-degree-difficult-3-r2':[12,1,'short'],
 'p6-agcheck-1':[8,5],
 'p6-agcheck-2':[8,7]
 }[q.id];
 if(!spec)return '';
 const [parts,count,m]=spec,start=m==='clock'?60:m==='short'?270:0,step=(m==='robot'?300:360)/parts;
 if(+q.answer!==count*step)return '';
 const xy=(a,r)=>[150+r*Math.sin(a*Math.PI/180),100-r*Math.cos(a*Math.PI/180)].map(n=>+n.toFixed(3));
 let b='';
 function sector(a,z,c){b+='<path d="M150 100 L'+xy(a,70)+' A70 70 0 0 1 '+xy(z,70)+' Z" fill="'+c+'" stroke="white" stroke-width="2"/>'}
 function label(a,r,t){const [x,y]=xy(a,r);b+='<text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" font-size="14" font-weight="600" fill="#16384b">'+t+'</text>'}
 function arrow(a,z,r,col){
 const sign=Math.sign(z-a),end=xy(z,r);
 b+='<path d="M'+xy(a,r)+' A'+r+' '+r+' 0 '+(Math.abs(z-a)>180?1:0)+' '+(sign>0?1:0)+' '+end+'" fill="none" stroke="'+col+'" stroke-width="3"/><path d="M'+end+' L'+xy(z-sign*7,r-5)+' L'+xy(z-sign*7,r+5)+'Z" fill="'+col+'"/>';
 }
 for(let i=0;i<parts;i++)sector(start+i*step,start+(i+1)*step,i<count?'#7edacc':m==='car'&&i===2?'#ffcb83':'#e0e9ef');
 if(m==='robot'){sector(300,360,'#ffcb83');label(330,48,'60°');for(let i=0;i<4;i++)label(75*i+37.5,43,'75°')}
 if(m==='clock')for(let i=1;i<=12;i++)label(i*30,88,i);
 const end=start+count*step;
 if(m==='car'){arrow(0,135,82,'#174568');arrow(135,90,58,'#943900')}
 else if(m==='short'){arrow(0,270,81,'#174568');arrow(270,300,81,'#943900')}
 else arrow(start,end,m==='clock'?62:79,'#095e59');
 b+='<path d="M'+xy(start,70)+' L150 100 L'+xy(end,70)+'" fill="none" stroke="#16384b" stroke-width="2"/><circle cx="150" cy="100" r="4" fill="#16384b"/>';
 const caption=m==='clock'?T('2 to 7 · 5 gaps','2 到 7 · 共 5 格'):m==='robot'?T('Set aside 60°. Split the rest equally.','先扣除 60°，再平分餘下的角。'):m==='car'?T('Right 135°, then back left 45°','右轉 135°，再向左轉回 45°'):m==='short'?T('From 270° to 300° clockwise','順時針由 270° 轉到 300°'):m==='dance'?T('4 eighths + 1 eighth','八分之四周加八分之一周'):T(count+' of '+parts+' equal parts','把一周平分成 '+parts+' 份，取 '+count+' 份');
 const eq=m==='robot'?'(360° − 60°) ÷ 4':m==='car'?'135° − 45°':m==='short'?'300° − 270°':count+' × (360° ÷ '+parts+')';
 return '<figure style="margin:10px auto;text-align:center;color:#16384b;background:white;padding:6px;border-radius:12px"><svg role="img" aria-label="'+caption+'" viewBox="0 0 300 200" style="display:block;width:100%;max-width:340px;margin:auto">'+b+'</svg><figcaption>'+caption+'<br><strong>'+eq+' = '+count*step+'°</strong></figcaption></figure>';
};

(()=>{
function scaleWhy(q,T){
 if(!/^p6-(protractor-|anglescale-|agcheck-[3-6]$)/.test(q.id)||!q.angle)return '';
 const {size:n,side}=q.angle,left=side==='left',s=left?-1:1;
 const pt=(a,r)=>[150+s*r*Math.cos(a*Math.PI/180),143-r*Math.sin(a*Math.PI/180)].map(x=>x.toFixed(2)).join(' ');
 const arc=(r,a)=>'M'+pt(0,r)+' A'+r+' '+r+' 0 0 '+(left?1:0)+' '+pt(a,r);
 const scale=left?T('Inner','內圈'):T('Outer','外圈'),other=left?T('Outer','外圈'):T('Inner','內圈');
 const note=T('Turn the picture until OA is level. Follow the solid arc from A to B.','把圖轉至 OA 水平，沿實線弧由 A 看向 B。');
 const right=scale+' · 0° → '+n+'°',wrong=other+' · 180° → '+(180-n)+'°';
 let ticks='';
 for(let i=0;i<=180;i+=5)ticks+='<path d="M'+pt(i,123)+' L'+pt(i,i%30===0?110:i%10===0?114:119)+'" stroke="#425568" stroke-width="1.5"/>';
 const [x,y]=pt(n,123).split(' ');
 return `<figure style="margin:8px 0;background:white;color:#133450;text-align:center;padding:6px;border-radius:10px">
 <svg viewBox="-5 -14 310 190" role="img" aria-label="${note} ${right}. ${wrong}" style="width:100%;display:block;max-width:360px;margin:auto">
 <path d="${arc(123,n)} L150 143 Z" fill="#c4efe6"/>
 <path d="${arc(123,180)} M27 143 H273" fill="none" stroke="#54697c" stroke-width="2"/>${ticks}
 <path d="${arc(96,180)}" fill="none" stroke="#974214" stroke-dasharray="5 5" stroke-width="2"/>
 <path d="M${pt(0,123)} L150 143 L${pt(n,123)} ${arc(96,n)}" fill="none" stroke="#006052" stroke-width="4"/>
 <circle cx="${150+s*123}" cy="143" r="5" fill="#006052"/><rect x="${x-5}" y="${y-5}" width="10" height="10" fill="#133450"/>
 <g text-anchor="middle" font-size="16" font-weight="bold" fill="#133450"><text x="${150+s*123}" y="164">A · 0°</text><text x="150" y="164">O</text><text transform="translate(${pt(n,139)})" y="5">B</text></g></svg>
 <figcaption>${note}<br><strong style="color:#006052">● ${right} ■</strong><br><span style="color:#873708">${wrong}</span><br>${T('The other zero is opposite A. Each small gap here is 5°.','另一個 0 在 A 的對面。上圖每小格是 5°。')}</figcaption></figure>`;
}

window.p6Why=(q,T)=>window.p6TurnWhy(q,T)||scaleWhy(q,T);
})();
// Use separate numbers in the worked example so the first guided task stays independent.
window.p6SeparateExample=function(q){
 if(q.id==='p6-degree-together-1')return {...q,id:'example-turn',prompt:['How many degrees is one sixth of a full turn?','六分之一周是多少度？'],hint:['Divide the turn into six equal parts.','把一周平分成六份。'],feedback:['A full turn is 360°. Each part is 360° ÷ 6 = 60°.','一周是 360°，每份是 360° ÷ 6 ＝ 60°。'],answer:'60'};
 if(q.id==='p6-protractor-together-1'||q.id==='p6-anglescale-together-1'){
  const left=q.angle.side==='left',size=left?110:100;
  return {...q,id:'example-scale',angle:{...q.angle,size},answer:String(size),hint:left?['Find the inner zero at A.','找出 A 端內圈的 0。']:['Find the outer zero at A.','找出 A 端外圈的 0。'],feedback:['Follow that row past 90°. OB crosses '+size+'°.','沿着同一圈越過 90°。OB 指向 '+size+'°。']};
 }
 return q;
};

// Reorient OA horizontally, preserving the side of the zero mark and the marked arc.
(()=>{
 const prior=window.p6Why,example=window.p6SeparateExample;
 const ink='#123954',green='#00645b',rust='#92380e';
 function path(d,c,width=3,dash=''){return `<path d="${d}" stroke="${c}" stroke-width="${width}" fill="none" stroke-dasharray="${dash||'none'}"/>`}
 function dot(point,r=4){const [x,y]=point.split(' ');return `<circle cx="${x}" cy="${y}" r="${r}" fill="${ink}"/>`}
 function label(x,y,t,c=ink){return `<text x="${x}" y="${y}" fill="${c}" font-size="17" font-weight="bold" text-anchor="middle">${t}</text>`}
 const point=(x,y,a,r,s=1)=>[x+s*r*Math.cos(a*Math.PI/180),y-r*Math.sin(a*Math.PI/180)].map(n=>n.toFixed(2)).join(' ');
 function dial(x,y,r,n,s,c,showGap=false){
  const small=Math.min(n,360-n),large=n>180,at=(a,l=r)=>point(x,y,a,l,s);
  const curve=(big,l)=>`M${at(0,l)} A${l} ${l} 0 ${+big} ${+(big===(s===1))} ${at(small,l)}`;
  const arc=curve(large,r);
  return `<path d="${arc} L${x} ${y}Z" fill="${c===rust?'#ffead6':'#c9f2e9'}"/>`+
   path(arc,c,4)+(showGap?path(curve(false,r),rust,3,'5 3'):'')+
   path('M'+at(0,r+7)+' L'+x+' '+y+' L'+at(small,r+7),ink)+dot(x+' '+y)+dot(at(0,r+7),3);
 }
 function names(q,T){
  const {angle:a,secondAngle:b}=q,[u,v,z]=a.labels,n=a.size;
  if(b){
   const card=(ang,x,c)=>dial(x,86,49,ang.size,1,c)+label(x,19,'∠'+ang.labels.join(''),c)+label(x,125,ang.size+'°',c);
   return [card(a,75,green)+card(b,225,rust),140,T('Line up the baselines. Compare the openings.','把底邊對齊，比較兩角張開的大小。')+' ∠'+a.labels.join('')+' = '+n+'° · ∠'+b.labels.join('')+' = '+b.size+'°'];
  }
  const pt=(t,r)=>point(137,131,t,r);
  const extra=v==='J',extend=v==='Q',start=v==='D'?z:u,end=v==='D'?u:z;
  let svg=dial(137,131,36,n,1,green);
  for(const [angle,letter] of [[0,u],[n,z]]){
   svg+=path('M'+pt(angle,42)+' L'+pt(angle,98),ink,3,extend?'6 5':'')+dot(pt(angle,98),3);
   const [x,y]=pt(angle,115).split(' ').map(Number);
   svg+=label(x,y+6,letter);
   if(extra){const [i,j]=pt(angle,64).split(' ').map(Number);svg+=dot(pt(angle,64))+label(i,j-10,angle?'Q':'P',rust)}
  }
  svg+=label(137,153,v,rust);
  const name='∠'+start+v+end;
  const caption=extend?T('The dashed extensions stay on the same rays.','虛線沿原來的方向延長。'):extra?'∠AJC = ∠PJQ':name+' · '+T('Vertex '+v+' goes in the middle.','頂點 '+v+' 放在中間。');
  return [svg,164,caption];
 }
 function render(q,T){
  const {angle:a,lesson:l,target:t}=q;
  const n=a.size,s=a.side==='left'?-1:1;
  if(l==='p6-anglename')return names(q,T);
  if(l==='p6-reflex'){
   const small=360-n;
   return [dial(150,91,73,n,s,green,true)+label(150,193,'360° − '+small+'° = '+n+'°'),207,T('Dashed gap '+small+'°. Solid arc '+n+'°.','虛線表示小角 '+small+'°，實線表示優角 '+n+'°。')];
  }
  if(l==='p6-drawangle'){
   const a1=T('Marked','所示角'),a2=T('Target','目標角');
   const sameRays=n+t===360;
   let caption=a1+' '+n+'° '+(n===t?'=':'≠')+' '+a2+' '+t+'°';
   if(sameRays)caption+=T('. Same arms, different arc.','。兩邊位置相同，所標的弧線不同。');
   const card=(x,size,text,c)=>label(x,21,text,c)+dial(x,91,52,size,s,c)+label(x,172,size+'°',c);
   return [card(75,n,a1,green)+card(225,t,a2,rust),185,caption];
  }
 }
 window.p6Why=(q,T)=>{
  if(!q.angle||!['p6-reflex','p6-anglename','p6-drawangle'].includes(q.lesson))return prior(q,T);
  const [svg,height,caption]=render(q,T);
  return `<figure style="margin:10px 0;padding:4px;text-align:center;color:#123954;background:white;border-radius:12px"><svg viewBox="0 0 300 ${height}" role="img" aria-label="${caption}" style="width:100%;max-width:360px;display:block;margin:auto">${svg}</svg><figcaption>${caption}</figcaption></figure>`;
 };
 window.p6SeparateExample=q=>{
  if(q.id==='p6-reflex-together-1')return {...q,id:'demo-long',angle:{...q.angle,size:260},answer:'260',hint:['Measure the short arc first.','先量短弧所示的角。'],feedback:['The gap is 100°. The long turn is 360° − 100° = 260°.','小角是 100°，優角是 360° − 100° ＝ 260°。']};
  if(q.id==='p6-anglename-together-1')return {...q,id:'demo-vertex',angle:{...q.angle,labels:['L','M','N'],size:85},options:[['middle',['∠LMN','∠LMN']]],hint:['Trace both arms to where they meet.','沿着兩邊找出相交點。'],feedback:['LM and NM meet at M. Put M between L and N.','LM 和 NM 相交於 M，把 M 放在 L 和 N 之間。']};
  if(q.id==='p6-drawangle-together-1')return {...q,id:'demo-target',angle:{...q.angle,size:100},target:100,answer:'yes',prompt:['Target 100°. Does the drawing match?','目標是 100°，所示的角符合嗎？'],hint:['Read from the zero at A.','從 A 端的 0 起讀。'],feedback:['The reading is 10° past a right angle. 90° + 10° = 100°.','讀數比直角多 10°，90° ＋ 10° ＝ 100°。']};
  return example(q);
 };
})();

// Symmetry. Use the exact rotations, offsets and grid orientation of the question.
(()=>{
 const previous=window.p6Why,example=window.p6SeparateExample,M=window.MathQuizP6Symmetry;
 const ink='#153759',edge='#006451',ghost='#983a10',axis='#5335a4';
 const path=(p,c,w=3,dash='none')=>`<polyline points="${p.map(v=>v.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}" stroke-linejoin="round"/>`;
 const dot=([x,y],r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const text=(x,y,t,c=ink)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-size="18" font-weight="bold">${t}</text>`;
 function plate(g,x,y,k,lines,overlay=false){
  const map=([a,b])=>[x+k*a,y+k*b];
  function shape(reflected){
   const transform=p=>map(reflected?M.reflect(p,lines[0]):p);
   let form;
   if(g.shape==='circle'){
    const [i,j]=transform([0,0]);
    form=`circle cx="${i}" cy="${j}" r="${67*k/28}"`;
   }else form='polygon points="'+M.outline(g).map(transform).join(' ')+'"';
   return '<'+form+(reflected?' fill="none" stroke="'+ghost+'" stroke-dasharray="5 4"':' fill="#def4ee" stroke="'+edge+'"')+' stroke-width="'+(k<15?2.4:3.4)+'"/>';
  }
  let svg=shape(false);
  if(overlay)svg+=shape(true);
  for(const line of lines){
   const a=line.angle*Math.PI/180,u=Math.cos(a),v=Math.sin(a),d=line.offset||0;
   svg+=path([-3.55,3.55].map(t=>map([t*u-d*v,t*v+d*u])),line.used?ghost:axis,k<15?1.8:2.6,line.used?'3 4':'none');
  }
  if(g.shape==='circle')svg+=dot([x,y],k<15?2.5:4,ink);
  return svg;
 }
 function shapes(q,T){
  const g=q.symFigure;
  const key=T('Solid outline = original. Dashes = reflection.','實線輪廓是原圖，虛線輪廓是反映後的圖形。');
  if(q.operation==='candidate'){
   const good=g.candidates.map(a=>M.isAxis(g,a));
   const svg=g.candidates.map((a,i)=>plate(g,50+i*100,53,10.5,[a],true)+text(50+i*100,124,'ABC'[i]+' '+(good[i]?'✓':'×'),good[i]?edge:ghost)).join('');
   return [svg,138,key+' '+T('Exact match','完全重疊')+' · '+(good.some(Boolean)?'ABC'[good.indexOf(true)]:T('None','沒有'))];
  }
  if(q.operation==='axis'){
   const line={...g.axis,angle:g.axis.angle+(q.turnLine||0)};
   const ok=M.isAxis(g,line);
   const lead=q.turnLine?T('After a 45° turn. ','轉動 45° 後。'):q.anyFold?T('Try the marked fold first. ','先試所標的摺線。'):'';
   return [plate(g,150,103,23,[line],true),207,lead+key+' '+(ok?T('Every edge matches.','所有邊界完全重疊。'):T('The outlines do not match.','輪廓不能重疊。'))];
  }
  const lines=fig=>(M.axes[fig.shape]||[0,30,60,90,120,150]).map(a=>({angle:a+fig.rotation,used:fig.shape==='circle'?false:q.creased===1?a===0:q.creased===2&&a%90!==0}));
  const list=lines(g);
  if(q.newShape){
   const next={...g,shape:q.newShape};
   return [plate(g,75,75,18,list)+plate(next,225,75,18,lines(next))+text(75,154,2)+text(225,154,4),168,T('Both diagonals now work.','兩條對角線現在都能作對稱軸。')+' 4 − 2 = 2'];
  }
  const caption=g.shape==='circle'?T('A few examples only. Every diameter works.','圖中只畫出部分例子。每條直徑都是對稱軸。'):
   q.creased?T('Dashes are old creases. Count the solid axes.','虛線是已有的摺痕。數出實線所示的對稱軸。')+' '+list.length+' − '+q.creased+' = '+(list.length-q.creased):
   !list.length?(g.shape==='scalene'?T('All three sides differ. No fold pairs two equal sides.','三邊長度都不同，沒有兩條等長的邊可以摺合。'):T('Neither diagonal nor either midpoint line pairs all corners.','兩條對角線和兩條對邊中點連線都不能使所有頂點重疊。')):
   T('Each line is one fold.','每條直線代表一種摺法。')+' '+T('Axes','對稱軸數目')+' = '+list.length;
  return [plate(g,150,100,25,list),202,caption];
 }
 function grid(q,T){
  const {axis:a,point:p,half}=q.gridSpec;
  const at=([x,y])=>[48+x*36,44+y*36],coord=v=>'('+v.map(i=>i+1).join(', ')+')';
  const start=p.map((n,i)=>n+(q.movePoint?.[i]||0)),shift=q.moveAxis||0;
  const image=M.mirror(start,a);if(shift)image[a==='v'?0:1]+=2*shift;
  const end=q.secondAxis?M.mirror(image,q.secondAxis):image;
  let svg='';
  for(let i=0;i<7;i++){
   svg+=path([[i,0],[i,6]].map(at),'#adbfcb',1)+path([[0,i],[6,i]].map(at),'#adbfcb',1);
   svg+=text(48+36*i,22,i+1)+text(20,50+36*i,i+1);
  }
  function mirrorLine(which,d,second=false){
   const b=3+d;
   return path(({v:[[b,-.3],[b,6.3]],h:[[-.3,b],[6.3,b]],d:[[0,0],[6,6]],a:[[0,6],[6,0]]})[which].map(at),axis,3,second?'3 4':'9 4');
  }
  svg+=mirrorLine(a,shift);
  if(q.secondAxis)svg+=mirrorLine(q.secondAxis,0,true);
  if(half){
   svg+=path([half[0],start,half[2]].map(at),edge,4);
   svg+=path([half[0],end,half[2]].map(at),ghost,4,'7 3');
  }
  function link(f,t){
   const [x,y]=at(f),[i,j]=at(t),len=Math.hypot(i-x,j-y),u=(i-x)/len*6,v=(j-y)/len*6;
   let s=path([[x,y],[i,j]],ink,2.5);
   for(let k of [.25,.75]){
    const m=x+k*(i-x),n=y+k*(j-y);
    s+=path([[m-v,n+u],[m+v,n-u]],ink,2.5);
   }
   return s;
  }
  svg+=link(start,image);
  if(q.secondAxis)svg+=link(image,end)+dot(at(image),7,axis);
  svg+=dot(at(start),8,edge);
  const [x,y]=at(end);
  svg+=`<rect x="${x-7}" y="${y-7}" width="14" height="14" fill="${ghost}"/>`;
  const lead=q.movePoint?T('Move P first. ','先移動 P。'):shift?T('Mirror now in column 5. ','對稱軸現移至第 5 直行。'):'';
  const route='● '+coord(start)+' → '+(q.secondAxis?coord(image)+' → ':'')+'■ '+coord(end);
  return [svg,279,lead+T('Column, row','直行，橫行')+' · '+route+' '+T('Matching ticks show equal distances to the mirror.','相同的短線記號表示與對稱軸的距離相等。')];
 }
 window.p6Why=(q,T)=>{
  if(!q.symFigure&&!q.gridSpec)return previous(q,T);
  const [svg,h,caption]=q.gridSpec?grid(q,T):shapes(q,T);
  return `<figure style="margin:10px 0;padding:3px;background:white;border-radius:10px;color:#153759;text-align:center"><svg viewBox="0 0 300 ${h}" style="display:block;width:100%;max-width:340px;margin:auto" role="img" aria-label="${caption}">${svg}</svg><figcaption>${caption}</figcaption></figure>`;
 };
 window.p6SeparateExample=q=>{
  if(!q.symFigure&&!q.gridSpec)return example(q);
  const demo={...q,id:'demo-symmetry'};
  if(q.gridSpec)return {...demo,gridSpec:{axis:'v',point:[0,3],...(q.gridSpec.half?{half:[[3,0],[0,3],[3,6]]}:{})},answer:'7,4',hint:['Draw a horizontal line from P to the mirror.','從 P 畫水平線到對稱軸。'],feedback:['From column 1 to column 4 is three spaces. Keep going three more spaces to column 7 on row 4.','從第 1 直行至第 4 直行有三格。沿第 4 橫行再走三格，便到第 7 直行。']};
  const circle={shape:'circle',rotation:0,label:M.names.circle};
  if(q.operation==='axis')return {...demo,symFigure:{...circle,axis:{angle:45,offset:0}},answer:'yes',hint:['Look for the centre.','找出圓心。'],feedback:['A fold through the centre creates matching semicircles.','沿通過圓心的直線摺合，兩個半圓完全重疊。']};
  if(q.operation==='candidate')return {...demo,symFigure:{...circle,candidates:[{angle:0,offset:1},{angle:45,offset:0},{angle:90,offset:-1}]},answer:'B',hint:['Which line passes through the centre?','哪條直線通過圓心？'],feedback:['Only B is a diameter.','只有 B 所在的直線通過圓心。']};
  return {...demo,symFigure:{shape:'rectangle',rotation:0,label:M.names.rectangle},answer:'2',hint:['Try joining opposite side midpoints.','試連接兩組對邊的中點。'],feedback:['One horizontal and one vertical fold work. The diagonals pair sides of different lengths.','水平和垂直的摺法各一種。沿對角線摺合時，長邊與短邊不能重疊。']};
 };
})();

// Circumference: show the lengths pupils should trace and the pieces they should omit.
(()=>{
 const previous=window.p6Why,previousDemo=window.p6SeparateExample;
 const navy='#163756',teal='#006357',rust='#92350d',gray='#546577';
 const label=(x,y,t,c=navy,size=17)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${c}" font-weight="bold">${t}</text>`;
 const line=(d,c=navy,w=3,dash='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}" fill="none"/>`;
 const ring=(x,y,r,c=teal,w=4,dash='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
 const dot=(x,y,c=navy)=>`<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`;
 function method(q,T){
  const id=q.id.replace('p6-circlemeasure-','');
  const disk=ring(150,78,54)+dot(150,78),diam=line('M96 78H204',navy,3);
  const turn=ring(52,76,30)+line('M52 76V106 M52 106H240.496',teal)+dot(52,106)+dot(240.496,106);
  const full=turn+ring(240.496,76,30,gray,3,'5 3')+line('M240.496 76V106')+label(146,135,T('1 turn','一周'));
  switch(id){
   case 'together-1':return disk+ring(150,78,54,navy,3,'6 4')+dot(150,24,rust)+label(150,158,T('Start = finish','起點 ＝ 終點'));
   case 'together-2':return disk+diam+label(150,68,T('Centre','圓心'))+dot(96,78)+dot(204,78);
   case 'easy-1':return disk+line('M96 78 A54 54 0 0 0 204 78 C204 -11 96 -11 96 78',rust,3,'7 4')+label(150,159,T('Loose string','繩子太鬆'),rust);
   case 'easy-2':case 'difficult-1':return full;
   case 'easy-3':return disk+line('M105.1 48H194.9',rust,4)+line('M96 78H204',navy,3,'6 4')+label(150,158,T('Through the centre','須通過圓心'));
   case 'normal-1':{
    let s=label(150,30,'1 cm')+line('M40 60H260 M40 103H260',teal)+label(150,141,'10 mm');
    for(let i=0;i<=10;i++)s+=line('M'+(40+22*i)+' 95v16',navy,2);
    return s+line('M40 49v22 M260 49v22');
   }
   case 'normal-2':return label(150,30,T('Before pulling','拉長前'))+line('M36 50H200',teal,5)+line('M36 105H264',rust,5)+line('M36 40V118 M200 40V118',gray,2,'4 3')+label(150,141,T('After pulling','拉長後'),rust);
   case 'normal-3':return ring(52,76,30)+ring(146.25,76,30,gray,3,'5 3')+line('M52 76V106H146.25 M146.25 76V46',navy)+dot(52,106)+dot(146.25,46)+line('M146.25 106H240.5',rust,3,'5 4')+label(99,136,T('½ turn','半周'))+label(194,136,T('½ more','再半周'),rust);
   case 'difficult-2':return '<ellipse cx="150" cy="81" rx="102" ry="47" fill="none" stroke="#006357" stroke-width="4"/>'+line('M48 81H252 M150 34V128')+dot(150,81)+label(150,156,T('Unequal widths','兩個方向的闊度不同'));
   case 'difficult-3':return label(80,33,T('Test 1','第一次'))+label(220,33,T('Test 2','第二次'))+ring(80,88,38)+ring(220,88,38)+dot(80,50)+dot(220,50)+label(150,156,T('Keep both records','保留兩次記錄'));
   case 'p6-cfcheck-1':return disk+line('M150 15 A63 63 0 0 1 213 78',rust,5)+dot(150,24)+label(150,158,T('Extra length','重複計算的長度'),rust);
   case 'p6-cfcheck-2':return disk+diam+line('M96 78V148 M204 78V148',gray,2,'5 4')+line('M96 145H244 M96 138v14')+label(96,169,'0');
  }
 }
 function ratio(q,T){
  if(q.operation==='pi'){
   const frac=q.pi==='22/7';
   const x=frac?238:55;
   return [line('M25 83H275 M55 74V92 M157 74V92 M238 74V92')+dot(x,83,rust)+dot(157,83,teal)+label(55,112,'3.14',frac?navy:rust)+label(157,58,'π',teal,22)+label(238,112,'22/7',frac?rust:navy)+label(150,148,'3.14 < π < 22/7'),164,T('The marks are close, but they are different numbers.','三個數值接近，但位置不同。')];
  }
  const d=+q.diameter,c=+q.circumference,unit=248*d/c,rest=+(c-3*d).toFixed(3);
  let s=label(150,26,T('Around','圓周')+' '+c+' cm')+line('M26 47H274',teal,6);
  for(let i=0;i<3;i++){
   let x=26+i*unit;
   s+=line('M'+x+' 68h'+unit,navy,4)+line('M'+x+' 60v17')+label(x+unit/2,98,d+' cm',navy,15);
  }
  const end=26+unit*3;
  s+=line('M'+end+' 60v17 M'+end+' 68H274',rust,4)+line('M274 68V119H242',rust,2)+label(157,126,'+ '+rest+' cm',rust);
  return [s,144,T('Three diameters fit. Divide the extra length by one diameter.','可放下三條直徑。把餘下的長度除以一條直徑的長度。')+' 3 + '+rest+' ÷ '+d+' = '+q.answer];
 }
 function circle(q,T){
  const inv=q.operation==='inverse',r=inv?Number(q.answer)/(q.target==='diameter'?2:1):+q.radius,d=2*r;
  let s=ring(150,91,68)+line('M82 91H218',navy,3)+dot(150,91)+dot(82,91)+dot(218,91);
  s+=label(116,79,r,navy)+label(184,79,r,navy)+label(150,119,d+' cm')+label(150,186,T('Around','圓周')+' '+(inv?q.circumference:q.answer)+' cm',teal);
  return [s,201,T('Two radii make the diameter.','兩條半徑合成直徑。')+' '+r+' + '+r+' = '+d+' cm'];
 }
 function part(q,T){
  const quarter=q.shape==='quarter',arc=q.target==='arc',r=+q.radius;
  let s=quarter?line('M88 24 A120 120 0 0 1 208 144',teal,5)+line('M88 24V144H208',arc?gray:rust,4,arc?'5 4':'none')+dot(88,144)+label(51,90,r+' cm')+label(148,169,r+' cm'):
    line('M36 135 A114 114 0 0 1 264 135',teal,5)+line('M36 135H264',arc?gray:rust,4,arc?'5 4':'none')+dot(150,135)+label(93,160,r+' cm')+label(207,160,r+' cm');
  return [s,182,(quarter?T('¼ of the rim. ','圓周的四分之一。'):T('½ of the rim. ','圓周的一半。'))+(arc?T('Skip the dashed lengths.','不用加虛線部分。'):T('Include both straight lengths.','還要加上兩段直線的長度。'))];
 }
 function boundary(q,T){
  const cap=q.shape==='cap',r=+q.radius,h=+q.straight,k=Math.min(70/r,195/(h+r*(cap?1:2)));
  const R=k*r,L=k*h,x=150-R,z=150+R,y=13+R,b=y+L;
  const s=line(`M${x} ${y} A${R} ${R} 0 0 1 ${z} ${y}`,teal,5)+
    line(`M${x} ${y}V${b} M${z} ${y}V${b}`,rust,4)+line(`M${x} ${y}H${z}`,gray,2,'5 4')+
    (cap?line(`M${x} ${b}H${z}`,rust,4):line(`M${x} ${b} A${R} ${R} 0 0 0 ${z} ${b}`,teal,5)+line(`M${x} ${b}H${z}`,gray,2,'5 4'))+
    label(150,y+L/2+5,2*r+' cm')+label(x-37,y+L/2+5,h+' cm')+label(z+37,y+L/2+5,h+' cm');
  return [s,222,T('Skip dashed joins. ','虛線是接邊，不計算。')+(cap?T('Include the base.','底邊也要計算。'):T('The two arcs make one circle.','兩條半圓弧合成一個圓周。'))];
 }
 window.p6Why=(q,T)=>{
  if(!['p6-circlemeasure','p6-piratio','p6-circumference','p6-inversecircle','p6-partcircle','p6-circleboundary'].includes(q.lesson))return previous(q,T);
  const [svg,h,caption]=q.operation==='method'?[method(q,T),180,q.suitable?T('✓ Sound method','✓ 方法合適'):T('× Check the method','× 方法不合適')]:
   q.lesson==='p6-piratio'?ratio(q,T):q.operation==='part'?part(q,T):q.operation==='composite'?boundary(q,T):circle(q,T);
  return `<figure style="margin:10px 0;padding:4px;background:white;border-radius:12px;color:#163756;text-align:center"><svg viewBox="0 0 300 ${h}" role="img" aria-label="${caption}" style="display:block;width:100%;max-width:340px;margin:auto">${svg}</svg><figcaption>${caption}</figcaption></figure>`;
 };
 window.p6SeparateExample=q=>{
  const demo={...q,id:'demo-'+q.lesson};
  switch(q.lesson){
   case 'p6-circlemeasure':return {...demo,prompt:['A ribbon goes around twice. Is its whole length one circumference?','絲帶繞了兩周。整條絲帶的長度是一個圓周嗎？'],hint:['Count complete loops.','數一數繞了多少周。'],answer:'no',suitable:false,feedback:['Two loops give twice the circumference. Divide by 2.','兩周的長度是圓周的兩倍，要除以 2。']};
   case 'p6-piratio':return {...demo,prompt:['Around 15.85 cm, diameter 5 cm. Find the measured ratio.','量得圓周 15.85 厘米，直徑 5 厘米。求實測比值。'],diameter:'5',circumference:'15.85',hint:['Divide the distance around by the diameter.','把圓周除以直徑。'],answer:'3.17',feedback:['15.85 ÷ 5 = 3.17. Measurements can vary.','15.85 ÷ 5 ＝ 3.17。實測值可能有偏差。']};
   case 'p6-circumference':return {...demo,prompt:['Radius 11 cm. Use π ≈ 3.14 to find the circumference.','半徑 11 厘米，用 π ≈ 3.14 求圓周。'],radius:'11',circle:{...q.circle,radius:'11'},hint:['Double the radius first.','先把半徑乘 2。'],answer:'69.08',feedback:['2 × 11 × 3.14 = 69.08 cm.','2 × 11 × 3.14 ＝ 69.08 厘米。']};
   case 'p6-inversecircle':return {...demo,prompt:['Circumference 15.7 cm. Use π ≈ 3.14 to find the diameter.','圓周 15.7 厘米，用 π ≈ 3.14 求直徑。'],circumference:'15.7',hint:['Undo multiplication by π.','用除法逆算。'],answer:'5',feedback:['15.7 ÷ 3.14 = 5 cm.','15.7 ÷ 3.14 ＝ 5 厘米。']};
   case 'p6-partcircle':return {...demo,prompt:['Semicircle, radius 5 cm. Use π ≈ 3.14 to find the entire boundary.','半圓半徑 5 厘米，用 π ≈ 3.14 求整個周界。'],radius:'5',circle:{...q.circle,radius:'5'},hint:['Trace the arc and the base.','沿弧線和底邊走一遍。'],answer:'25.7',feedback:['5 × 3.14 + 10 = 25.7 cm.','5 × 3.14 ＋ 10 ＝ 25.7 厘米。']};
   case 'p6-circleboundary':return {...demo,prompt:['Each upright is 6 cm. Find the outside perimeter using π ≈ 3.14.','每條直立邊長 6 厘米，用 π ≈ 3.14 求外周界。'],straight:'6',circle:{...q.circle,straight:'6'},hint:['Join the two arcs first.','先拼合兩段圓弧。'],answer:'24.56',feedback:['4 × 3.14 + 2 × 6 = 24.56 cm.','4 × 3.14 ＋ 2 × 6 ＝ 24.56 厘米。']};
   default:return previousDemo(q);
  }
 };
})();

// Circle area. Rearrange sectors without flattening their circular arcs.
(()=>{
 const previous=window.p6Why,previousDemo=window.p6SeparateExample;
 const ink='#143755',jade='#006353',rust='#973609',mint='#bdeee1',peach='#ffe0b3';
 const txt=(x,y,t,c=ink,size=17)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="bold" fill="${c}">${t}</text>`;
 const path=(d,fill='none',c=ink,w=2,dash='none')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
 function sectors(n,y,mode=''){
  const r=63,w=2*r*Math.sin(Math.PI/n),h=r*Math.cos(Math.PI/n),x=150-(n-1)*w/4;
  let s='';
  for(let i=0;i<n;i++){
   const raised=i%2===0,sign=raised?-1:1;
   const a=x+i*w/2,b=y-sign*h/2,bottom=y+sign*h/2;
   const omit=mode==='missing'&&i===n-1;
   const delta=i>=n/2?(mode==='gap'?20:mode==='overlap'?-19:0):0;
   const shape=`M${a+delta} ${b} L${a+delta-w/2} ${bottom} A${r} ${r} 0 0 ${+raised} ${a+delta+w/2} ${bottom}Z`;
   s+=path(shape,omit?'white':raised?mint:peach,omit?rust:ink,n>16?1:1.6,omit?'3 2':'none');
  }
  return s;
 }
 function rearrange(q,T){
  const id=q.id.split('p6-rearrangecircle-').pop();
  const mode=({'easy-1':'missing','easy-2':'overlap','normal-3':'gap','p6-cacheck-1':'missing'})[id];
  if(mode){
   const count=id==='p6-cacheck-1'?24:8;
   const cap=mode==='missing'?T('One dashed piece is missing.','少了虛線所示的一塊。'):mode==='gap'?T('The white gap is not paper.','白色空隙不是紙的一部分。'):T('Part of one piece hides another.','部分紙塊被另一塊蓋住。');
   return [sectors(count,62,mode)+txt(150,137,mode==='missing'?(count-1)+' / '+count:mode==='gap'?T('Gap','空隙'):T('Overlap','重疊'),rust),152,cap];
  }
  const n=id==='easy-3'?16:32;
  if(['easy-3','normal-1','difficult-1','difficult-2','difficult-3'].includes(id))
   return [sectors(8,52)+txt(21,57,'8')+sectors(n,149)+txt(21,154,n),204,T('Same radius. More cuts make each arc shorter.','半徑相同。分得越細，每段弧就越短。')];
  return [sectors(8,60)+txt(150,133,'4 + 4 = 8'),148,T('Four arcs above, four below.','上、下各有四段弧。')];
 }
 function rule(q,T){
  const id=q.id.split('p6-arearule-').pop();
  if(['easy-3','difficult-1','p6-cacheck-4'].includes(id)){
   const unit=id==='p6-cacheck-4'?'m':'cm';
   return [path('M103 18H205V120H103Z',mint)+txt(154,146,'1 '+unit)+txt(64,75,'1 '+unit)+txt(154,76,'1 '+unit+'²'),162,T('One unit square covers one square unit.','每個單位正方形的面積是一個平方單位。')];
  }
  if(id==='normal-1')return [txt(150,40,'π = 3.1415926…')+path('M85 51H126', 'none',rust,3)+txt(150,92,'π ≈ 3.14',rust),112,T('Rounding changes the number used in the product.','取近似值後，乘式所用的數值就改變了。')];
  if(id==='easy-2'||id==='normal-3'){
   const r=id==='easy-2'?'r':'5 cm';
   return [path('M103 15H219V131H103Z',mint)+txt(161,156,r)+txt(64,79,r)+txt(161,79,id==='easy-2'?'r × r':'5 × 5'),172,T('The radius appears as both lengths in the square.','正方形的長和闊都是半徑。')];
  }
  return [sectors(24,76)+path('M48 29H252 M48 24V34 M252 24V34 M268 44V108 M263 44H273 M263 108H273','none',jade,2)+txt(150,19,'≈ πr',jade)+txt(284,81,'≈ r',jade,14)+txt(150,144,id==='difficult-2'?'πr + πr = 2πr':'πr × r = πr²'),158,T('Half the rim along each long edge. Height approaches one radius.','每條長邊用去圓周的一半，高接近一條半徑。')];
 }
 function area(q,T){
  const r=+q.radius,d=2*r;
  if(q.operation==='circle'){
   const diameter=q.areaFigure.dimension==='diameter';
   return [`<circle cx="150" cy="91" r="75" fill="${mint}" stroke="${jade}" stroke-width="3"/>`+path('M150 91H225 M150 91V16','none',ink,3)+(diameter?path('M75 91H150','none',ink,3,'5 3'):'')+txt(187,81,r)+txt(132,61,r)+txt(150,126,'r = '+r+' cm')+txt(150,192,q.pi+' × '+r+' × '+r),209,diameter?T('Halve the diameter once.','把直徑除以 2 一次。')+' '+d+' ÷ 2 = '+r+' cm':T('Use the given radius twice.','把已知的半徑自乘。')];
  }
  if(q.operation==='part'){
   const count={half:2,quarter:1,threequarter:3}[q.shape];
   let s='';
   for(let i=0;i<4;i++){
    const filled=i<count;
    s+=`<g transform="rotate(${90*i} 150 92)">`+path('M150 92V16 A76 76 0 0 1 226 92Z',filled?mint:'white',filled?jade:'#627081',2,filled?'none':'4 3')+'</g>';
    if(filled)s+=txt(150+[32,32,-32,-32][i],98+[-32,32,32,-32][i],i+1);
   }
   return [s+txt(150,194,'r = '+r+' cm'),210,T('Count the shaded quarters.','數出有陰影的四分之一圓。')+' '+count+' / 4'+(count===2?' = 1/2':'')];
  }
  if(q.shape==='cutout'){
   return [path('M70 16H230V176H70Z',mint)+`<circle cx="150" cy="96" r="80" fill="white" stroke="${rust}" stroke-width="2.5" stroke-dasharray="5 3"/>`+path('M70 96H230')+txt(150,85,d+' cm')+txt(150,203,d+' cm'),220,T('Square minus circle. Keep the four corners.','正方形減去圓形，留下四角。')];
  }
  const h=+q.straight,cap=q.shape==='cap',scale=Math.min(71/r,190/(h+(cap?1:2)*r)),R=scale*r,L=scale*h,x=150-R,z=150+R,y=14+R,b=y+L;
  let s=path(`M${x} ${y}H${z}V${b}H${x}Z`,mint)+path(`M${x} ${y} A${R} ${R} 0 0 1 ${z} ${y}Z`,peach,rust);
  if(!cap)s+=path(`M${x} ${b} A${R} ${R} 0 0 0 ${z} ${b}Z`,peach,rust);
  return [s+txt(150,y+L/2+5,d+' cm')+txt(z+38,y+L/2+5,h+' cm'),218,cap?T('Rectangle + one semicircle.','長方形加一個半圓。'):T('Join the two semicircles, then add the rectangle.','把兩個半圓拼成一個圓，再加長方形。')];
 }
 window.p6Why=(q,T)=>{
  if(!['p6-rearrangecircle','p6-arearule','p6-radiusarea','p6-fractionarea','p6-compositearea'].includes(q.lesson))return previous(q,T);
  const [svg,h,caption]=q.lesson==='p6-rearrangecircle'?rearrange(q,T):q.lesson==='p6-arearule'?rule(q,T):area(q,T);
  return `<figure style="margin:10px 0;padding:4px;background:white;border-radius:12px;color:#143755;text-align:center"><svg viewBox="0 0 300 ${h}" role="img" aria-label="${caption}" style="display:block;width:100%;max-width:340px;margin:auto">${svg}</svg><figcaption>${caption}</figcaption></figure>`;
 };
 window.p6SeparateExample=q=>{
  const demo={...q,id:'demo-'+q.lesson};
  if(q.lesson==='p6-rearrangecircle')return {...demo,prompt:['A disc is cut into ten equal sectors. Two are lost. How much is left?','圓紙分成十等份，遺失兩份，還餘下多少？'],options:[['left',['8 tenths','十分之八']]],answer:'left',hint:['Count the pieces still on the table.','數一數桌上餘下的紙塊。'],feedback:['10 − 2 = 8. Each piece is one tenth.','10 − 2 ＝ 8，每塊佔十分之一。']};
  if(q.lesson==='p6-arearule')return {...demo,prompt:['A circle has diameter 18 cm. Which length is one radius?','圓的直徑是 18 厘米，一條半徑有多長？'],options:[['half',['9 cm','9 厘米']]],answer:'half',hint:['The centre halves the diameter.','圓心把直徑平分。'],feedback:['18 ÷ 2 = 9 cm.','18 ÷ 2 ＝ 9 厘米。']};
  if(!q.areaFigure)return previousDemo(q);
  const base={...demo,radius:'2',areaFigure:{...q.areaFigure,radius:'2'}};
  if(q.lesson==='p6-radiusarea')return {...base,prompt:['Radius 2 cm. Use π ≈ 3.14 to find the area.','半徑 2 厘米，用 π ≈ 3.14 求面積。'],answer:'12.56',hint:['Use two factors of 2.','把半徑自乘。'],feedback:['3.14 × 2 × 2 = 12.56 cm².','3.14 × 2 × 2 ＝ 12.56 平方厘米。']};
  if(q.lesson==='p6-fractionarea')return {...base,answer:'6.28',hint:['A semicircle is half a disc.','半圓佔整個圓的一半。'],feedback:['3.14 × 2 × 2 ÷ 2 = 6.28 cm².','3.14 × 2 × 2 ÷ 2 ＝ 6.28 平方厘米。']};
  if(q.lesson==='p6-compositearea')return {...base,answer:'22.28',hint:['Split the shaded area at the join.','沿接邊分開陰影部分。'],feedback:['4 × 4 + 3.14 × 2 × 2 ÷ 2 = 22.28 cm².','4 × 4 ＋ 3.14 × 2 × 2 ÷ 2 ＝ 22.28 平方厘米。']};
  return previousDemo(q);
 };
})();

// Volume and displacement. All dimensions come from the lesson data.
(()=>{
 const prev=window.p6Why,example=window.p6SeparateExample;
 const navy='#163553',blue='#cde9ff',teal='#006454',gold='#ffda8c',red='#943513';
 const text=(x,y,t,c=navy,n=17)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-weight="bold" font-size="${n}">${t}</text>`;
 const line=(d,fill='none',stroke=navy,dash='none',w=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
 const box=(x,y,w,h,fill,stroke=navy)=>line(`M${x} ${y}h${w}v${h}h-${w}Z`,fill,stroke);
 function prism(l,w,h,unit,grid){
  const k=Math.min(163/(l+.48*w),134/(h+.38*w)),a=k*l,b=k*w*.48,c=k*w*.38,z=k*h,x=143-(a+b)/2,y=91+(z+c)/2;
  let s=box(x,y-z,a,z,blue)+line(`M${x} ${y-z}l${b} ${-c}h${a}l${-b} ${c}Z`,gold)+line(`M${x+a} ${y}v${-z}l${b} ${-c}v${z}Z`,'#a3decf');
  if(grid)for(let i=1;i<10;i++){
   const d=i/10;
   s+=line(`M${x+d*a} ${y}v${-z}l${b} ${-c} M${x} ${y-d*z}h${a}l${b} ${-c} M${x+d*b} ${y-z-d*c}h${a}v${z}`,'none',navy,'none',.8);
  }
  return s+text(x+a/2,y+22,l+' '+unit)+text(x-30,y-z/2+5,h+' '+unit,navy,15)+text(x+a+b+30,y-z-c/2+5,w+' '+unit,navy,15);
 }
 function rise(q,T,tank){
  const b=+q.before,t=+q.after,r=+(t-b).toFixed(3),u=tank?' cm':' mL',k=122/t,y=153-b*k;
  let s=box(88,y,116,b*k,blue)+box(88,31,116,y-31,gold)+line('M88 16V153H204V16')+line(`M66 ${y}H210`,'none',navy,'4 3')+line(`M66 31H88 M218 31h9 M223 31V${y} M218 ${y}h9`,'none',teal);
  s+=text(38,36,t+u,navy,15)+text(38,y+5,b+u,navy,15)+text(260,(y+31)/2+5,'+'+r,teal,17);
  if(!tank)for(let i=5;i<t;i+=5)s+=line(`M88 ${153-i*k}h${i%25?5:12}`,'none',navy,'none',1);
  return [s+text(146,181,tank?T('Base','內底')+' '+q.length+' × '+q.width+' cm':r/5+' × 5 mL = '+r+' mL'),195,T('Measure the rise between the two levels.','只量兩個水位之間的差。')+' '+t+' − '+b+' = '+r+u];
 }
 function vessel(mode,T){
  const gap=mode==='low',spill=mode==='spill',extra=mode==='extra',level=gap?87:54;
  let s=box(24,level,112,151-level,blue)+line('M24 18V151H136V54L190 71 M136 18V39L190 56');
  if(gap)s+=line('M24 54H136','none',red,'5 3');
  else s+=box(55,91,50,48,gold)+line('M136 50L190 67V79','none',teal,'none',4);
  const x=spill?206:166;
  s+=line(`M${x} 99V167h76V99`)+box(x,extra?114:gap?165:133,76,extra?53:gap?2:34,blue);
  if(extra)s+=box(x,145,76,22,gold)+text(x+38,162,'+',red);
  if(!gap)s+=line(`M190 84V${spill?168:128}`,'none',spill?red:teal,'6 4',4);
  return s;
 }
 function method(q,T){
  const m=q.id.replace('p6-suitablesolid-',''),cases={
   'together-1':['stone','Fully covered','完全浸沒'],'together-2':['float','Top above water','頂部露出水面'],
   'easy-1':['sugar','Sugar dissolves','方糖溶解'],'easy-2':['nut','Water fills the hole','水填滿孔洞'],'easy-3':['float','Exposed part','露出水面的部分'],
   'normal-1':['air','Extra air','多算了空氣'],'normal-2':['spill','Missed drops','漏收水滴'],'normal-3':['extra','Extra water','混入多餘的水'],
   'difficult-1':['block','No spill','沒有灑水'],'difficult-2':['catch','All drops collected','全部收集'],
   'difficult-3':['sponge','Water enters pores','水進入孔隙'],'p6-vocheck-11':['block','Sealed block','密封積木'],'p6-vocheck-12':['low','Start level too low','起始水位太低']
  };
  const [mode,en,zh]=cases[m],label=T(en,zh);
  let s='';
  if(['spill','extra','catch','low'].includes(mode))s=vessel(mode,T);
  else{
   s=box(54,65,192,99,blue)+line('M54 20V164H246V20');
   if(mode==='float')s+=box(105,31,90,34,'white',red)+box(105,65,90,45,gold)+line('M78 65H222','none',navy,'5 3');
   else if(mode==='stone')s+=line('M102 132Q113 77 168 90Q193 96 201 135Q190 155 152 152Q90 151 102 132Z',gold);
   else if(mode==='nut')s+=line('M112 112L131 80H169L188 112L169 144H131Z',gold)+'<circle cx="150" cy="112" r="16" fill="'+blue+'" stroke="'+navy+'" stroke-width="2"/>';
   else if(mode==='sugar'){
    s+=line('M119 82H181V145H119Z','none',red,'5 4');
    for(let i=0;i<25;i++)s+=box(70+i*43%152,76+i*23%76,5,5,gold);
   }else{
    s+=box(100,83,100,mode==='air'?40:64,gold);
    if(mode==='air'||mode==='sponge')for(let i=0;i<(mode==='air'?3:6);i++)s+='<circle cx="'+(119+31*(i%3))+'" cy="'+(mode==='air'?133:100+30*Math.floor(i/3))+'" r="9" fill="'+(mode==='air'?'white':blue)+'" stroke="'+navy+'" stroke-width="2"/>';
   }
  }
  const verdict=q.suitable?T('Reliable','可靠'):T('Unreliable','不可靠');
  return [s+text(150,191,label,q.suitable?teal:red),206,verdict+' · '+label];
 }
 const ids=['p6-cubicmillilitre','p6-litrecube','p6-waterlevels','p6-tankrise','p6-overflow','p6-suitablesolid'];
 window.p6Why=(q,T)=>{
  const i=ids.indexOf(q.lesson);
  if(i<0)return prev(q,T);
  const [svg,height,caption]=(()=>{
   if(i===0)return [prism(1,1,1,'cm',false)+text(150,208,'1 cm³ = 1 mL',teal),222,q.value+' cm³ = '+q.value+' mL'];
   if(i===1){
    if(q.dimensions)return [prism(...q.dimensions.map(Number),'cm',false),193,T('Inside volume','內部體積')+' '+q.dimensions.reduce((a,b)=>a*b,1)+' cm³ = '+q.answer+' L'];
    return [prism(1,1,1,'m',true)+text(150,206,'10 × 10 × 10 = 1000 L',teal),222,T('Each small cube holds one litre.','每個小正方體可盛一升水。')+' '+q.value+(q.unit==='L'?' m³ = ':' L = ')+q.answer+' '+q.unit];
   }
   if(i<4)return rise(q,T,i===3);
   if(i===4)return [vessel('catch',T)+text(204,193,q.collected+' mL'),207,T('Only the collected water counts.','只量收集到的排水。')+' '+q.collected+' mL = '+q.answer+' cm³'];
   return method(q,T);
  })();
  return `<figure style="margin:10px 0;padding:4px;background:white;border-radius:12px;color:#143755;text-align:center"><svg viewBox="0 0 300 ${height}" role="img" aria-label="${caption}" style="display:block;width:100%;max-width:340px;margin:auto">${svg}</svg><figcaption>${caption}</figcaption></figure>`;
 };
 window.p6SeparateExample=q=>{
  const i=ids.indexOf(q.lesson);
  if(i<0)return example(q);
  const [info,prompt,answer,feedback]=[
   [{value:'6'},['How many mL fit in 6 cm³?','6 立方厘米可容納多少毫升水？'],'6',['Each cubic centimetre holds one millilitre. 6 cm³ = 6 mL.','每立方厘米可盛一毫升水。6 立方厘米 ＝ 6 毫升。']],
   [{value:'3'},['Convert 3 m³ to litres.','把 3 立方米換算成升。'],'3000',['Each metre cube holds 1000 L. 3 × 1000 = 3000 L.','每立方米可盛 1000 升。3 × 1000 ＝ 3000 升。']],
   [{before:'50',after:'70',scale:{before:50,after:70,max:400,step:5}},['A pebble is fully immersed. Find its volume in cm³.','小石完全浸沒，求它的體積（立方厘米）。'],'20',['70 − 50 = 20 mL. The pebble occupies 20 cm³.','70 − 50 ＝ 20 毫升，所以小石體積是 20 立方厘米。']],
   [{length:'6',width:'5',before:'2',after:'3'},['Inside base 6 × 5 cm. Depth rises from 2 to 3 cm. Find the added volume.','內底長 6 厘米、闊 5 厘米，水深由 2 增至 3 厘米，求增加的體積。'],'30',['Rise = 3 − 2 = 1 cm. Volume = 6 × 5 × 1 = 30 cm³.','水位上升 3 − 2 ＝ 1 厘米。體積 ＝ 6 × 5 × 1 ＝ 30 立方厘米。']],
   [{collected:'15'},['A marble pushes 15 mL into an empty collecting cup. Find its volume when fully submerged.','玻璃珠完全浸沒，排開 15 毫升水到空杯，求玻璃珠體積。'],'15',['15 mL of displaced water occupy 15 cm³.','15 毫升排水佔 15 立方厘米。']],
   [{suitable:false},['An ice cube melts as you measure it. Is this reliable?','量度期間冰塊融化，結果可靠嗎？'],'no',['The solid changes size as it melts. Use a solid that stays unchanged.','冰塊融化時大小改變，應選用大小不變的固體。']]
  ][i];
  return {...q,...info,id:'demo-'+q.lesson,prompt,answer,feedback,hint:feedback};
 };
})();

// Decimal conversion. Rows and digits computed by exact long division.
(()=>{
 const models={"p6-decimalfraction-together-1": [0, [7, 10, 1]], "p6-decimalfraction-together-2": [0, [24, 100, 4]], "p6-decimalfraction-easy-1": [0, [8, 10, 2]], "p6-decimalfraction-easy-2": [0, [45, 100, 5]], "p6-decimalfraction-easy-3": [0, [125, 1000, 125]], "p6-decimalfraction-normal-1": [0, [106, 100, 2]], "p6-decimalfraction-normal-2": [0, [2375, 1000, 125]], "p6-decimalfraction-normal-3": [0, [8, 1000, 8]], "p6-decimalfraction-difficult-1": [0, [320, 1000, 40]], "p6-decimalfraction-difficult-2": [0, [3048, 1000, 8]], "p6-decimalfraction-difficult-3": [0, [0, 1, 1]], "p6-fdcheck-1": [0, [456, 1000, 8]], "p6-fdcheck-2": [0, [4072, 1000, 8]], "p6-expandfraction-together-1": [1, [0, 3, 20, 5]], "p6-expandfraction-together-2": [1, [0, 7, 25, 4]], "p6-expandfraction-easy-1": [1, [0, 1, 2, 5]], "p6-expandfraction-easy-2": [1, [0, 4, 5, 2]], "p6-expandfraction-easy-3": [1, [0, 9, 10, 1]], "p6-expandfraction-normal-1": [1, [0, 11, 20, 5]], "p6-expandfraction-normal-2": [1, [0, 19, 25, 4]], "p6-expandfraction-normal-3": [1, [0, 17, 125, 8]], "p6-expandfraction-difficult-1": [1, [3, 7, 20, 5]], "p6-expandfraction-difficult-2": [1, [0, 27, 40, 25]], "p6-expandfraction-difficult-3": [1, [0, 21, 50, 2]], "p6-fdcheck-3": [1, [0, 43, 125, 8]], "p6-fdcheck-4": [1, [2, 29, 40, 25]], "p6-fractiondivision-together-1": [2, [5, 8, [[5, 0, 5], [50, 6, 2], [20, 2, 4], [40, 5, 0]]]], "p6-fractiondivision-together-2": [2, [9, 4, [[9, 2, 1], [10, 2, 2], [20, 5, 0]]]], "p6-fractiondivision-easy-1": [2, [3, 4, [[3, 0, 3], [30, 7, 2], [20, 5, 0]]]], "p6-fractiondivision-easy-2": [2, [7, 2, [[7, 3, 1], [10, 5, 0]]]], "p6-fractiondivision-easy-3": [2, [1, 8, [[1, 0, 1], [10, 1, 2], [20, 2, 4], [40, 5, 0]]]], "p6-fractiondivision-normal-1": [2, [13, 8, [[13, 1, 5], [50, 6, 2], [20, 2, 4], [40, 5, 0]]]], "p6-fractiondivision-normal-2": [2, [7, 16, [[7, 0, 7], [70, 4, 6], [60, 3, 12], [120, 7, 8], [80, 5, 0]]]], "p6-fractiondivision-normal-3": [2, [27, 8, [[27, 3, 3], [30, 3, 6], [60, 7, 4], [40, 5, 0]]]], "p6-fractiondivision-difficult-1": [2, [29, 16, [[29, 1, 13], [130, 8, 2], [20, 1, 4], [40, 2, 8], [80, 5, 0]]]], "p6-fractiondivision-difficult-2": [2, [7, 32, [[7, 0, 7], [70, 2, 6], [60, 1, 28], [280, 8, 24], [240, 7, 16], [160, 5, 0]]]], "p6-fractiondivision-difficult-3": [2, [45, 16, [[45, 2, 13], [130, 8, 2], [20, 1, 4], [40, 2, 8], [80, 5, 0]]]], "p6-fdcheck-5": [2, [47, 16, [[47, 2, 15], [150, 9, 6], [60, 3, 12], [120, 7, 8], [80, 5, 0]]]], "p6-fdcheck-6": [2, [115, 32, [[115, 3, 19], [190, 5, 30], [300, 9, 12], [120, 3, 24], [240, 7, 16], [160, 5, 0]]]], "p6-exactorrounded-together-1": [3, ["0.80", "0.8", 1, true]], "p6-exactorrounded-together-2": [3, ["0.833…", "0.83", 2, false]], "p6-exactorrounded-easy-1": [3, ["0.33…", "0.3", 1, false]], "p6-exactorrounded-easy-2": [3, ["0.285…", "0.29", 2, false]], "p6-exactorrounded-easy-3": [3, ["0.875", "0.88", 2, false]], "p6-exactorrounded-normal-1": [3, ["0.916…", "0.92", 2, false]], "p6-exactorrounded-normal-2": [3, ["0.55…", "0.6", 1, false]], "p6-exactorrounded-normal-3": [3, ["0.450", "0.45", 2, true]], "p6-exactorrounded-difficult-1": [3, ["0.95…", "1.0", 1, false]], "p6-exactorrounded-difficult-2": [3, ["0.944…", "0.94", 2, false]], "p6-exactorrounded-difficult-3": [3, ["0.416…", "0.42", 2, false]], "p6-fdcheck-7": [3, ["0.863…", "0.86", 2, false]], "p6-fdcheck-8": [3, ["0.812…", "0.81", 2, false]], "p6-comparedecimals-together-1": [4, ["0.6000", "0.6250"]], "p6-comparedecimals-together-2": [4, ["0.6666…", "0.6700"]], "p6-comparedecimals-easy-1": [4, ["0.2500", "0.3000"]], "p6-comparedecimals-easy-2": [4, ["0.7000", "0.7500"]], "p6-comparedecimals-easy-3": [4, ["0.4000", "0.4000"]], "p6-comparedecimals-normal-1": [4, ["0.8333…", "0.8300"]], "p6-comparedecimals-normal-2": [4, ["0.8750", "0.9000"]], "p6-comparedecimals-normal-3": [4, ["1.4000", "1.4000"]], "p6-comparedecimals-difficult-1": [4, ["0.8500", "0.8571…"]], "p6-comparedecimals-difficult-2": [4, ["0.9200", "0.9166…"]], "p6-comparedecimals-difficult-3": [4, ["2.3750", "2.3750"]], "p6-fdcheck-9": [4, ["0.7750", "0.7777…"]], "p6-fdcheck-10": [4, ["2.6875", "2.6875"]]};
 const previous=window.p6Why,demo=window.p6SeparateExample;
 const ink='#163553',jade='#006454',rust='#973409';
 const text=(x,y,s,c=ink,n=19)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${n}" font-weight="bold" fill="${c}">${String(s).replaceAll('<','&lt;')}</text>`;
 const rule=(x,y,w,c=ink)=>`<path d="M${x} ${y}h${w}" stroke="${c}" stroke-width="2"/>`;
 const box=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#fff0c8" stroke="${rust}" stroke-width="2"/>`;
 const frac=(x,y,n,b)=>text(x,y,n)+rule(x-31,y+8,62)+text(x,y+31,b);
 const arrow=(y,label)=>text(150,y-4,label,jade,17)+rule(100,y+8,100,jade)+'<path d="M190 '+y+'l10 8 -10 8" stroke="'+jade+'" stroke-width="2" fill="none"/>';
 function draw(q,T,j,m){
  if(j===0){
   const [n,d,k]=m;
   if(n===0)return [Array.from({length:10},(_,i)=>`<rect x="${20+i*26}" y="22" width="26" height="37" fill="white" stroke="${ink}"/>`).join('')+text(150,92,'0/10 = 0/1 = 0'),111,T('No shaded parts.','沒有塗色的部分。')];
   const a=q.source,point=a.indexOf('.');
   let strip='';
   for(let i=0;i<a.length;i++){
    const x=150+(i-(a.length-1)/2)*33;
    if(i>point)strip+=box(x-15,9,30,31);
    strip+=text(x,32,a[i]);
   }
   return [strip+frac(55,86,n,d)+arrow(86,'÷ '+k)+frac(245,86,n/k,d/k),135,T('Decimal places','小數位數')+' '+(a.length-point-1)+' → '+T('denominator','分母')+' '+d];
  }
  if(j===1){
   const [u,n,d,f]=m;
   return [frac(55,36,n,d)+arrow(36,'× '+f)+frac(245,36,n*f,d*f)+text(150,109,(u?u+' + ':'')+n*f+'/'+(d*f)+' = '+q.answer,jade),128,T('Scale the top and bottom together.','分子和分母同乘一個數。')];
  }
  if(j===2){
   const [n,b,rows]=m;
   let s=text(64,23,T('Divide','除式'),ink,16)+text(164,23,T('Digit','商'),ink,16)+text(245,23,T('Left','餘數'),ink,16)+rule(9,32,282);
   rows.forEach(([r,d,left],i)=>{
    const y=56+i*33;
    s+=text(64,y,r+' ÷ '+b,ink,17)+box(146,y-20,36,27)+text(164,y,d,rust)+text(245,y,left,jade);
   });
   return [s+text(150,68+rows.length*33,n+' ÷ '+b+' = '+q.answer,jade),84+rows.length*33,T('Read the boxed digits down. Put the point after the first digit. Multiply each remainder by 10 for the next row.','從上到下讀方格內的商。第一個數字後加小數點，把餘數乘 10 再算下一行。')];
  }
  if(j===3){
   const [raw,shown,k,exact]=m,cut=k+2,x=150+(cut-(raw.length-1)/2)*30;
   let s=box(x-14,39,28,33)+text(x,26,T('Next','下一位'),rust,14);
   [...raw].forEach((d,i)=>s+=text(150+(i-(raw.length-1)/2)*30,63,d,i===cut?rust:ink,21));
   return [s+text(150,110,q.source+(exact?' = ':' ≈ ')+shown,jade,22),130,exact?T('Zero remainder. The value is exact.','餘數為 0，數值準確。'):T('Boxed digit below 5? Keep. At least 5? Round up.','框內數字小於 5 就捨去，達到 5 就進一。')];
  }
  const [a,b]=m,idx=[...a].findIndex((c,i)=>c!==b[i]);
  let s=idx>=0?box(98+idx*28,11,26,73):'';
  [a,b].forEach((d,i)=>{
   s+=text(43,37+i*39,i?q.right:q.left,ink,16);
   [...d].forEach((v,k)=>s+=text(111+k*28,37+i*39,v,k===idx?rust:ink));
  });
  return [s+rule(8,95,284)+text(150,127,q.left+' '+q.answer+' '+q.right,jade),145,idx<0?T('All places match. Both decimals end.','各位相同，兩個小數都除盡。'):T('First different column, reading from the left.','由左至右，找出第一個不同的數位。')];
 }
 window.p6Why=(q,T)=>{
  if(!models[q.id])return previous(q,T);
  const [svg,h,caption]=draw(q,T,...models[q.id]);
  return `<figure style="margin:10px 0;padding:4px;background:white;border-radius:12px;color:#143755;text-align:center"><svg viewBox="0 0 300 ${h}" role="img" aria-label="${caption}" style="display:block;width:100%;max-width:340px;margin:auto">${svg}</svg><figcaption>${caption}</figcaption></figure>`;
 };
 window.p6SeparateExample=q=>{
  if(!models[q.id])return demo(q);
  const [props,prompt,answer,feedback]=[
   [{source:'0.6'},['Write 0.6 in lowest terms.','把 0.6 化為最簡分數。'],'3/5',['6/10 reduces to 3/5. Divide both by 2.','6/10 的分子和分母同除以 2，得 3/5。']],
   [{source:'3/25'},['Write 3/25 as a decimal.','把 3/25 化為小數。'],'0.12',['Multiply by 4 above and below. 12/100 = 0.12.','分子和分母同乘 4。12/100 ＝ 0.12。']],
   [{source:'3/8'},['Write 3/8 as a decimal.','把 3/8 化為小數。'],'0.375',['3 ÷ 8 = 0.375. Check 0.375 × 8 = 3.','3 ÷ 8 ＝ 0.375。驗算：0.375 × 8 ＝ 3。']],
   [{source:'1/6',display:'0.2'},['1/6 __ 0.2. Choose = or ≈.','1/6 __ 0.2，選 ＝ 或 ≈。'],'approx',['1/6 starts with 0.166… and rounds to 0.2.','1/6 化為小數是 0.166…，取至一位小數是 0.2。']],
   [{left:'1/2',right:'2/5'},['Compare 1/2 and 2/5.','比較 1/2 和 2/5。'],'>',['0.5 > 0.4 because 5 tenths exceed 4 tenths.','十分之五大於十分之四，所以 0.5 ＞ 0.4。']]
  ][models[q.id][0]];
  return {...q,...props,prompt,answer,feedback,hint:feedback,id:'demo-'+q.lesson};
 };
})();

// Only compare a submitted value when it matches the full level exactly.
window.p6Review=(q,T,answer,S)=>{
 if(!['p6-waterlevels','p6-tankrise'].includes(q.lesson))return '';
 const tank=q.lesson==='p6-tankrise',area=tank?q.length*q.width:1;
 const total=+(area*q.after).toFixed(5),old=+(area*q.before).toFixed(5);
 if(!S.same({...q,answer:String(total)},answer))return '';
 const header=T('Your answer includes the original water.','你的答案也計算了原有的水。');
 const before=T('Original','原有'),rise=T('Increase','增加'),unit=' cm³';
 return `<div class="p6-displacement-review" style="color:#163553;background:#fff;padding:8px;border:2px solid #963817;border-radius:10px;overflow-wrap:anywhere"><b>${header}</b>
 <p style="margin:.45em 0">${T('Your total','你的總數')} · ${total}${unit}</p>
 <div aria-hidden="true" style="display:flex;height:22px;border:2px solid #163553"><span style="width:${100*old/total}%;background:repeating-linear-gradient(135deg,#fff,#fff 4px,#94b1cd 4px,#94b1cd 7px);border-right:2px solid #163553"></span><span style="flex:1;background:#ffda8c"></span></div>
 <div>${before} (${T('striped','斜線')}): ${old}${unit}</div>
 <div>${rise} (${T('plain','無斜線')}): <b>${q.answer}${unit}</b></div>
 <p style="margin:.45em 0">${total} − ${old} = ${q.answer}${unit}</p></div>`;
};

// Division diagrams. Align both rows by decimal position.
(()=>{
 const previous=window.p6Why,example=window.p6SeparateExample,models={"p6-scaledown-together-1": [0, ["47.8", "10", 1]], "p6-scaledown-together-2": [0, ["3.62", "100", 2]], "p6-scaledown-easy-1": [0, ["56", "10", 1]], "p6-scaledown-easy-2": [0, ["304", "100", 2]], "p6-scaledown-easy-3": [0, ["8", "1000", 3]], "p6-scaledown-normal-1": [0, ["9.05", "10", 1]], "p6-scaledown-normal-2": [0, ["40.6", "100", 2]], "p6-scaledown-normal-3": [0, ["0.72", "1000", 3]], "p6-scaledown-difficult-1": [0, ["600", "1000", 3]], "p6-scaledown-difficult-2": [0, ["2.008", "100", 2]], "p6-scaledown-difficult-3": [0, ["0", "1000", 3]], "p6-ddcheck-1": [0, ["71.3", "1000", 3]], "p6-ddcheck-2": [0, ["0.409", "10", 1]], "p6-smallunits-together-1": [1, ["1.4", "0.1", 1]], "p6-smallunits-together-2": [1, ["0.26", "0.01", 2]], "p6-smallunits-easy-1": [1, ["3", "0.1", 1]], "p6-smallunits-easy-2": [1, ["0.7", "0.01", 2]], "p6-smallunits-easy-3": [1, ["0.08", "0.001", 3]], "p6-smallunits-normal-1": [1, ["2.35", "0.1", 1]], "p6-smallunits-normal-2": [1, ["0.036", "0.01", 2]], "p6-smallunits-normal-3": [1, ["0.905", "0.001", 3]], "p6-smallunits-difficult-1": [1, ["0", "0.01", 2]], "p6-smallunits-difficult-2": [1, ["0.004", "0.1", 1]], "p6-smallunits-difficult-3": [1, ["6.2", "0.001", 3]], "p6-ddcheck-3": [1, ["0.057", "0.001", 3]], "p6-ddcheck-4": [1, ["3.09", "0.01", 2]], "p6-wholedivisor-together-1": [2, ["3", [[6, 2, 0], [7, 2, 1], [12, 4, 0]], 1]], "p6-wholedivisor-together-2": [2, ["12", [[4, 0, 4], [45, 3, 9], [90, 7, 6], [60, 5, 0]], 2]], "p6-wholedivisor-easy-1": [2, ["4", [[8, 2, 0], [4, 1, 0]], 1]], "p6-wholedivisor-easy-2": [2, ["2", [[7, 3, 1], [10, 5, 0]], 1]], "p6-wholedivisor-easy-3": [2, ["6", [[1, 0, 1], [12, 2, 0], [6, 1, 0]], 2]], "p6-wholedivisor-normal-1": [2, ["4", [[9, 2, 1], [10, 2, 2], [20, 5, 0]], 1]], "p6-wholedivisor-normal-2": [2, ["7", [[0, 0, 0], [8, 1, 1], [14, 2, 0]], 1]], "p6-wholedivisor-normal-3": [2, ["8", [[1, 0, 1], [15, 1, 7], [70, 8, 6], [60, 7, 4], [40, 5, 0]], 2]], "p6-wholedivisor-difficult-1": [2, ["12", [[2, 0, 2], [25, 2, 1], [12, 1, 0]], 2]], "p6-wholedivisor-difficult-2": [2, ["8", [[4, 0, 4], [40, 5, 0], [8, 1, 0]], 1]], "p6-wholedivisor-difficult-3": [2, ["24", [[6, 0, 6], [63, 2, 15], [150, 6, 6], [60, 2, 12], [120, 5, 0]], 2]], "p6-ddcheck-5": [2, ["4", [[9, 2, 1], [13, 3, 1], [16, 4, 0]], 1]], "p6-ddcheck-6": [2, ["8", [[2, 0, 2], [23, 2, 7], [70, 8, 6], [60, 7, 4], [40, 5, 0]], 2]], "p6-wholedivisorize-together-1": [3, ["7.56", "0.6", 10, "75.6", "6"]], "p6-wholedivisorize-together-2": [3, ["18", "1.5", 10, "180", "15"]], "p6-wholedivisorize-easy-1": [3, ["3.6", "0.4", 10, "36", "4"]], "p6-wholedivisorize-easy-2": [3, ["6.3", "0.9", 10, "63", "9"]], "p6-wholedivisorize-easy-3": [3, ["4.8", "1.2", 10, "48", "12"]], "p6-wholedivisorize-normal-1": [3, ["8.64", "0.24", 100, "864", "24"]], "p6-wholedivisorize-normal-2": [3, ["9", "0.25", 100, "900", "25"]], "p6-wholedivisorize-normal-3": [3, ["0.72", "0.8", 10, "7.2", "8"]], "p6-wholedivisorize-difficult-1": [3, ["5.04", "1.2", 10, "50.4", "12"]], "p6-wholedivisorize-difficult-2": [3, ["4.2", "0.56", 100, "420", "56"]], "p6-wholedivisorize-difficult-3": [3, ["6", "0.16", 100, "600", "16"]], "p6-ddcheck-7": [3, ["7.14", "0.7", 10, "71.4", "7"]], "p6-ddcheck-8": [3, ["8.1", "0.36", 100, "810", "36"]], "p6-roundquotient-together-1": [4, ["1.166…", 2]], "p6-roundquotient-together-2": [4, ["0.44…", 1]], "p6-roundquotient-easy-1": [4, ["2.666…", 2]], "p6-roundquotient-easy-2": [4, ["1.12…", 1]], "p6-roundquotient-easy-3": [4, ["0.285…", 2]], "p6-roundquotient-normal-1": [4, ["0.625", 2]], "p6-roundquotient-normal-2": [4, ["0.687…", 2]], "p6-roundquotient-normal-3": [4, ["0.996…", 2]], "p6-roundquotient-difficult-1": [4, ["0.01…", 1]], "p6-roundquotient-difficult-2": [4, ["0.125", 2]], "p6-roundquotient-difficult-3": [4, ["0.995", 2]], "p6-ddcheck-9": [4, ["1.416…", 2]], "p6-ddcheck-10": [4, ["0.84…", 1]], "p6-mixeddivision-together-1": [5, ["6.4 ÷ 0.8 = 8", "8 + 1.5 = 9.5"]], "p6-mixeddivision-together-2": [5, ["4.5 + 1.5 = 6", "6 ÷ 0.3 = 20"]], "p6-mixeddivision-easy-1": [5, ["3.6 ÷ 0.6 = 6", "2.4 + 6 = 8.4"]], "p6-mixeddivision-easy-2": [5, ["8.4 ÷ 0.7 = 12", "12 − 2.5 = 9.5"]], "p6-mixeddivision-easy-3": [5, ["1.8 + 0.6 = 2.4", "7.2 ÷ 2.4 = 3"]], "p6-mixeddivision-normal-1": [5, ["4.8 ÷ 0.6 = 8", "8 × 0.5 = 4"]], "p6-mixeddivision-normal-2": [5, ["5.4 − 1.8 = 3.6", "3.6 ÷ 0.9 = 4"]], "p6-mixeddivision-normal-3": [5, ["2.4 ÷ 0.8 = 3", "3.6 + 3 = 6.6", "6.6 − 1.5 = 5.1"]], "p6-mixeddivision-difficult-1": [5, ["6.3 ÷ 0.7 = 9", "9 ÷ 0.3 = 30"]], "p6-mixeddivision-difficult-2": [5, ["3.6 ÷ 0.9 = 4", "2.5 × 4 = 10", "10 − 1.4 = 8.6"]], "p6-mixeddivision-difficult-3": [5, ["8.4 − 2.4 = 6", "0.5 + 0.7 = 1.2", "6 ÷ 1.2 = 5"]], "p6-ddcheck-11": [5, ["5.6 ÷ 0.7 = 8", "8 × 0.4 = 3.2", "3.2 + 1.9 = 5.1"]], "p6-ddcheck-12": [5, ["7.8 − 1.8 = 6", "6 ÷ 0.4 = 15", "15 − 2.7 = 12.3"]], "p6-leftovers-together-1": [6, ["24", "3.5", 6, "21", "3"]], "p6-leftovers-together-2": [6, ["18", "2.8", 6, "16.8", "1.2"]], "p6-leftovers-easy-1": [6, ["46", "6.3", 7, "44.1", "1.9"]], "p6-leftovers-easy-2": [6, ["39", "4.8", 8, "38.4", "0.6"]], "p6-leftovers-easy-3": [6, ["27", "2.4", 11, "26.4", "0.6"]], "p6-leftovers-normal-1": [6, ["48", "7.5", 6, "45", "3"]], "p6-leftovers-normal-2": [6, ["15", "1.2", 12, "14.4", "0.6"]], "p6-leftovers-normal-3": [6, ["23", "3.6", 6, "21.6", "1.4"]], "p6-leftovers-difficult-1": [6, ["19", "2.7", 7, "18.9", "0.1"]], "p6-leftovers-difficult-2": [6, ["58", "8.4", 6, "50.4", "7.6"]], "p6-leftovers-difficult-3": [6, ["35", "4.2", 8, "33.6", "1.4"]], "p6-ddcheck-13": [6, ["67", "8.2", 8, "65.6", "1.4"]], "p6-ddcheck-14": [6, ["29", "3.8", 7, "26.6", "2.4"]]};
 const ink='#163553',jade='#006454',rust='#933310';
 const txt=(x,y,v,c=ink,n=18)=>`<text x="${x}" y="${y}" font-weight="bold" font-size="${n}" text-anchor="middle" fill="${c}">${v}</text>`;
 const box=(x,y,w,h,fill='#ffebbd',stroke=rust)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
 const path=(d,c=ink)=>`<path d="${d}" stroke="${c}" stroke-width="2" fill="none"/>`;
 function draw(q,T,j,m){
  if(j<2){
   const [x,y,k]=m,a=q.answer,split=[x,a].map(v=>v.split('.'));
   const left=Math.max(...split.map(s=>s[0].length)),right=Math.max(...split.map(s=>s[1]?.length||0)),step=Math.min(35,255/(left+right)),point=150+(left-right)*step/2;
   let s=txt(150,24,T('Divide by ','除以 ')+y);
   const power=x==='0'?0:x.split('.')[0].length-1-x.replace('.','').search(/[1-9]/);
   for(let row=0;row<2;row++){
    const [whole,tail='']=split[row],v=whole+tail;
    for(let n=-left;n<right;n++){
     const px=point+(n+.5)*step,py=54+row*72,i=n+whole.length;
     const active=n===-power-1+(row&&x!=='0'?(j?-k:k):0);
     s+=box(px-step/2,py-16,step,32,active?'#ffebbd':'white',active?rust:'#7f92a2');
     if(i>=0&&i<v.length)s+=txt(px,py+6,v[i],active?rust:ink,20);
    }
    s+=`<circle cx="${point}" cy="${66+row*72}" r="3.6" fill="${ink}"/>`;
   }
   const start=point-(power+.5)*step,end=start+(x==='0'?0:(j?-1:1)*k*step);
   s+=path(`M${start} 73 L${end} 104 l-5 -7 M${end} 104 l5 -7`,jade);
   return [s,155,x==='0'?T('Zero stays zero.','零仍是零。'):T('The point stays fixed. Follow the boxed digit.','小數點的位置不變，留意方框內數字的移動。')];
  }
  if(j===2){
   const [b,rows,pos]=m;
   let s=txt(61,21,T('Divide','除式'),ink,15)+txt(152,21,T('Digit','商'),ink,15)+txt(235,21,T('Remainder','餘數'),ink,15);
   rows.forEach(([v,d,r],i)=>{
    const y=52+i*34;
    s+=txt(61,y,v+' ÷ '+b)+box(136,y-21,32,27)+txt(152,y,d,rust)+txt(235,y,r);
    if(i===pos-1)s+=path(`M12 ${y+10}H282`,jade)+`<circle cx="173" cy="${y+10}" r="4" fill="${jade}"/>`;
   });
   return [s+txt(150,62+34*rows.length,q.calc[1]+' ÷ '+b+' = '+q.answer,jade),80+34*rows.length,T('Read down. The line separates whole units from decimal places.','由上至下讀，橫線分隔整數部分和小數部分。')];
  }
  if(j===3){
   const [x,y,k,n,b]=m;
   let s=txt(66,29,x)+txt(150,29,'÷')+txt(234,29,y);
   for(const cx of [66,234])s+=path(`M${cx} 38v45l-5 -7 M${cx} 83l5 -7`,jade)+txt(cx+32,64,'×'+k,jade,14);
   return [s+txt(66,109,n)+txt(150,109,'÷')+txt(234,109,b)+txt(150,148,'= '+q.answer,rust,21),166,T('Use the same multiplier on both sides of ÷.','除號兩邊的數同乘一個數。')];
  }
  if(j===4){
   const [raw,k]=m,cut=raw.indexOf('.')+k+1;
   let s=txt(150,24,q.calc[1]+' ÷ '+q.calc[2]);
   [...raw].forEach((d,i)=>{
    const x=150+(i-(raw.length-1)/2)*32;
    if(i===cut)s+=box(x-15,40,30,34)+path(`M${x} 79v10`,rust);
    s+=txt(x,65,d,i===cut?rust:ink,22);
   });
   return [s+txt(150,111,T('Next digit','下一位')+' '+raw[cut],rust,16)+txt(150,145,'≈ '+q.answer,jade,22),165,T('Use the boxed digit only to decide how to round.','方框內的數字只用來決定是否進位。')];
  }
  if(j===5){
   let s='';
   m.forEach((v,i)=>{
    let y=32+57*i;
    s+=box(10,y-19,28,27)+txt(24,y,i+1,rust,16)+txt(166,y,v,ink,18);
    if(i<m.length-1)s+=path(`M24 ${y+11}v21l-5 -6 M24 ${y+32}l5 -6`,jade);
   });
   return [s,m.length*57,T('Replace each completed part with its value.','每算完一部分，就用結果代替它。')];
  }
  const [budget,price,count,cost,left]=m,w=260*price/budget;
  let s=txt(150,25,T('Budget','預算')+' $'+budget);
  for(let i=0;i<count;i++)s+=box(20+i*w,42,w,40,'#c8eee1',jade)+txt(20+(i+.5)*w,67,i+1,jade,13);
  let edge=20+w*count;
  s+=box(edge,42,280-edge,40)+path(`M${(edge+280)/2} 84v12H218`,rust)+txt(215,118,'$'+left,rust);
  return [s+txt(106,118,'$'+cost,jade)+txt(150,158,'$'+cost+' + $'+left+' = $'+budget),178,T('One numbered block per card. The end piece is money left.','每個有編號的方格代表一張卡，末段是餘款。')];
 }
 window.p6Why=(q,T)=>{
  if(!models[q.id])return previous(q,T);
  const [s,h,c]=draw(q,T,...models[q.id]);
  return `<figure style="margin:10px 0;padding:4px;background:white;color:#163553;text-align:center"><svg viewBox="0 0 300 ${h}" role="img" aria-label="${c}" style="display:block;width:100%;max-width:340px;margin:auto">${s}</svg><figcaption>${c}</figcaption></figure>`;
 };
 window.p6SeparateExample=q=>{
  if(!models[q.id])return example(q);
  const [calc,prompt,answer,feedback]=[
   [['div','32','10'],['32 ÷ 10 = ?','32 ÷ 10 ＝ ？'],'3.2',['3 tens become 3 ones. 2 ones become 2 tenths.','3 個十變成 3 個一，2 個一變成 2 個十分之一。']],
   [['div','0.9','0.1'],['0.9 ÷ 0.1 = ?','0.9 ÷ 0.1 ＝ ？'],'9',['Count the tenths in 0.9. There are nine.','0.9 有 9 個十分之一。']],
   [['div','4.5','3'],['4.5 ÷ 3 = ?','4.5 ÷ 3 ＝ ？'],'1.5',['Share 45 tenths among 3 groups. Each gets 15 tenths.','把 45 個十分之一平分成 3 份，每份有 15 個十分之一。']],
   [['div','2.8','0.2'],['2.8 ÷ 0.2 = ?','2.8 ÷ 0.2 ＝ ？'],'14',['Multiply both by 10. 28 ÷ 2 = 14.','兩數同乘 10，28 ÷ 2 ＝ 14。']],
   [['div','1','6'],['Round 1 ÷ 6 to two decimal places.','把 1 ÷ 6 的商取至兩位小數。'],'0.17',['0.166… rounds up to 0.17 because the third digit is 6.','0.166… 的第三個小數位是 6，所以進一得 0.17。']],
   [['add',['div','8','4'],'1'],['8 ÷ 4 + 1 = ?','8 ÷ 4 ＋ 1 ＝ ？'],'3',['Divide first. 8 ÷ 4 = 2, then 2 + 1 = 3.','先除後加。8 ÷ 4 ＝ 2，再算 2 ＋ 1 ＝ 3。']],
   [['purchase','11','4'],['Cards cost $4 each. With $11, how many whole cards can you buy and what is left?','每張卡 4 元，11 元最多可買多少張？餘下多少元？'],'2,3',['Two cost $8. The remaining $3 cannot buy another.','兩張共 8 元，餘下 3 元不足再買一張。']]
  ][models[q.id][0]];
  return {...q,id:'demo-'+q.lesson,calc,prompt,answer,feedback,hint:feedback};
 };
})();

// Two sides of an equation stay equal through each step.
(()=>{
 const previous=window.p6Why,example=window.p6SeparateExample,models={"p6-keepequal-together-1": [[["x+1.5", "4"], ["x", "2.5"]], ["− 1.5"], []], "p6-keepequal-together-2": [[["x−3/4", "1/2"], ["x", "1.25"]], ["+ 3/4"], []], "p6-keepequal-easy-1": [[["x+0.4", "2"], ["x", "1.6"]], ["− 0.4"], []], "p6-keepequal-easy-2": [[["x−1/2", "3"], ["x", "3.5"]], ["+ 1/2"], []], "p6-keepequal-easy-3": [[["x+2/3", "1"], ["x", "1/3"]], ["− 2/3"], []], "p6-keepequal-normal-1-r2": [[["x+1.25", "4"], ["x", "2.75"]], ["− 1.25"], []], "p6-keepequal-normal-2-r2": [[["x−0.8", "9/5"], ["x", "2.6"]], ["+ 0.8"], []], "p6-keepequal-normal-3-r2": [[["x+3/5", "2"], ["x", "1.4"]], ["− 3/5"], []], "p6-keepequal-difficult-1-r2": [[["x−1.75", "5/2"], ["x", "4.25"]], ["+ 1.75"], []], "p6-keepequal-difficult-2-r2": [[["x+2/5", "7/10"], ["x", "0.3"]], ["− 2/5"], []], "p6-keepequal-difficult-3-r2": [[["x−0.125", "3/4"], ["x", "0.875"]], ["+ 0.125"], []], "p6-eqcheck-1": [[["x+1.6", "53/10"], ["x", "3.7"]], ["− 1.6"], []], "p6-eqcheck-2": [[["x−5/6", "4/3"], ["x", "13/6"]], ["+ 5/6"], []], "p6-coefficients-together-1": [[["0.5×x+0.7", "37/10"], ["0.5×x", "3"], ["x", "6"]], ["− 0.7", "÷ 0.5"], []], "p6-coefficients-together-2": [[["2/3×x−1/3", "3"], ["2/3×x", "10/3"], ["x", "5"]], ["+ 1/3", "÷ 2/3"], []], "p6-coefficients-easy-1": [[["0.2×x+0.4", "2"], ["0.2×x", "1.6"], ["x", "8"]], ["− 0.4", "÷ 0.2"], []], "p6-coefficients-easy-2": [[["1/2×x−1/4", "7/4"], ["1/2×x", "2"], ["x", "4"]], ["+ 1/4", "÷ 1/2"], []], "p6-coefficients-easy-3": [[["1.5×x+0.5", "5"], ["1.5×x", "4.5"], ["x", "3"]], ["− 0.5", "÷ 1.5"], []], "p6-coefficients-normal-1-r2": [[["3/4×x+1/2", "5"], ["3/4×x", "4.5"], ["x", "6"]], ["− 1/2", "÷ 3/4"], []], "p6-coefficients-normal-2-r2": [[["0.8×x−1.2", "22/5"], ["0.8×x", "5.6"], ["x", "7"]], ["+ 1.2", "÷ 0.8"], []], "p6-coefficients-normal-3-r2": [[["25%×x+0.3", "23/10"], ["25%×x", "2"], ["x", "8"]], ["− 0.3", "÷ 25%"], []], "p6-coefficients-difficult-1-r2": [[["1.25×x−0.75", "9/4"], ["1.25×x", "3"], ["x", "2.4"]], ["+ 0.75", "÷ 1.25"], []], "p6-coefficients-difficult-2-r2": [[["2/5×x+0.1", "2/5"], ["2/5×x", "0.3"], ["x", "0.75"]], ["− 0.1", "÷ 2/5"], []], "p6-coefficients-difficult-3-r2": [[["40%×x+20%", "2/5"], ["40%×x", "0.2"], ["x", "0.5"]], ["− 20%", "÷ 40%"], []], "p6-eqcheck-3": [[["0.6×x+0.9", "18/5"], ["0.6×x", "2.7"], ["x", "4.5"]], ["− 0.9", "÷ 0.6"], []], "p6-eqcheck-4": [[["5/8×x−1/4", "7/4"], ["5/8×x", "2"], ["x", "3.2"]], ["+ 1/4", "÷ 5/8"], []], "p6-brackets-together-1": [[["0.5×(x+1.5)", "3"], ["x+1.5", "6"], ["x", "4.5"]], ["÷ 0.5", "− 1.5"], []], "p6-brackets-together-2": [[["3/4×(x−2/3)", "3"], ["x−2/3", "4"], ["x", "14/3"]], ["÷ 3/4", "+ 2/3"], []], "p6-brackets-easy-1": [[["2×(x+0.4)", "4"], ["x+0.4", "2"], ["x", "1.6"]], ["÷ 2", "− 0.4"], []], "p6-brackets-easy-2": [[["3×(x−0.5)", "6"], ["x−0.5", "2"], ["x", "2.5"]], ["÷ 3", "+ 0.5"], []], "p6-brackets-easy-3": [[["1/2×(x+1/4)", "1"], ["x+1/4", "2"], ["x", "1.75"]], ["÷ 1/2", "− 1/4"], []], "p6-brackets-normal-1-r2": [[["1.5×(x+0.8)", "6"], ["x+0.8", "4"], ["x", "3.2"]], ["÷ 1.5", "− 0.8"], []], "p6-brackets-normal-2-r2": [[["0.4×(x−1.5)", "8/5"], ["x−1.5", "4"], ["x", "5.5"]], ["÷ 0.4", "+ 1.5"], []], "p6-brackets-normal-3-r2": [[["2/3×(x+1/2)", "2"], ["x+1/2", "3"], ["x", "2.5"]], ["÷ 2/3", "− 1/2"], []], "p6-brackets-difficult-1-r2": [[["1.25×(x−0.6)", "4"], ["x−0.6", "3.2"], ["x", "3.8"]], ["÷ 1.25", "+ 0.6"], []], "p6-brackets-difficult-2-r2": [[["40%×(x+1/4)", "4/5"], ["x+1/4", "2"], ["x", "1.75"]], ["÷ 40%", "− 1/4"], []], "p6-brackets-difficult-3-r2": [[["3/5×(x−2/3)", "3"], ["x−2/3", "5"], ["x", "17/3"]], ["÷ 3/5", "+ 2/3"], []], "p6-eqcheck-5": [[["0.8×(x+1.25)", "16/5"], ["x+1.25", "4"], ["x", "2.75"]], ["÷ 0.8", "− 1.25"], []], "p6-eqcheck-6": [[["5/6×(x−1/5)", "3"], ["x−1/5", "3.6"], ["x", "3.8"]], ["÷ 5/6", "+ 1/5"], []], "p6-liketerms-together-1": [[["2×x+3×x", "6"], ["5×x", "6"], ["x", "1.2"]], ["2 + 3", "÷ 5"], []], "p6-liketerms-together-2": [[["7×x−2×x", "15/4"], ["5×x", "15/4"], ["x", "0.75"]], ["7 − 2", "÷ 5"], []], "p6-liketerms-easy-1": [[["x+2×x", "3/2"], ["3×x", "3/2"], ["x", "0.5"]], ["1 + 2", "÷ 3"], []], "p6-liketerms-easy-2": [[["5×x−2×x", "9/2"], ["3×x", "9/2"], ["x", "1.5"]], ["5 − 2", "÷ 3"], []], "p6-liketerms-easy-3": [[["2×x+4×x", "4"], ["6×x", "4"], ["x", "2/3"]], ["2 + 4", "÷ 6"], []], "p6-liketerms-normal-1-r2": [[["3×x+5×x", "6"], ["8×x", "6"], ["x", "0.75"]], ["3 + 5", "÷ 8"], []], "p6-liketerms-normal-2-r2": [[["8×x−3×x", "7"], ["5×x", "7"], ["x", "1.4"]], ["8 − 3", "÷ 5"], []], "p6-liketerms-normal-3-r2": [[["4×x+5×x", "15/2"], ["9×x", "15/2"], ["x", "5/6"]], ["4 + 5", "÷ 9"], []], "p6-liketerms-difficult-1-r2": [[["9×x−4×x", "25/4"], ["5×x", "25/4"], ["x", "1.25"]], ["9 − 4", "÷ 5"], []], "p6-liketerms-difficult-2-r2": [[["6×x+7×x", "39/5"], ["13×x", "39/5"], ["x", "0.6"]], ["6 + 7", "÷ 13"], []], "p6-liketerms-difficult-3-r2": [[["11×x−7×x", "7/2"], ["4×x", "7/2"], ["x", "0.875"]], ["11 − 7", "÷ 4"], []], "p6-eqcheck-7": [[["5×x+7×x", "78/5"], ["12×x", "78/5"], ["x", "1.3"]], ["5 + 7", "÷ 12"], []], "p6-eqcheck-8": [[["13×x−5×x", "36/5"], ["8×x", "36/5"], ["x", "0.9"]], ["13 − 5", "÷ 8"], []], "p6-originalamount-together-1": [[["3/5×x", "15"], ["x", "25"]], ["÷ 3/5"], [3, 5]], "p6-originalamount-together-2": [[["40%×x", "14"], ["x", "35"]], ["÷ 40%"], [2, 5]], "p6-originalamount-easy-1": [[["1/4×x", "9/2"], ["x", "18"]], ["÷ 1/4"], [1, 4]], "p6-originalamount-easy-2": [[["0.6×x", "66/5"], ["x", "22"]], ["÷ 0.6"], [3, 5]], "p6-originalamount-easy-3": [[["75%×x", "21/2"], ["x", "14"]], ["÷ 75%"], [3, 4]], "p6-originalamount-normal-1-r2": [[["2/3×x", "18"], ["x", "27"]], ["÷ 2/3"], [2, 3]], "p6-originalamount-normal-2-r2": [[["12.5%×x", "13/2"], ["x", "52"]], ["÷ 12.5%"], [1, 8]], "p6-originalamount-normal-3-r2": [[["0.35×x", "28/5"], ["x", "16"]], ["÷ 0.35"], [7, 20]], "p6-originalamount-difficult-1-r2": [[["5/8×x", "35/2"], ["x", "28"]], ["÷ 5/8"], [5, 8]], "p6-originalamount-difficult-2-r2": [[["30%×x", "27/2"], ["x", "45"]], ["÷ 30%"], [3, 10]], "p6-originalamount-difficult-3-r2": [[["7/10×x", "77/2"], ["x", "55"]], ["÷ 7/10"], [7, 10]], "p6-eqcheck-9": [[["45%×x", "117/10"], ["x", "26"]], ["÷ 45%"], [9, 20]], "p6-eqcheck-10": [[["3/8×x", "33/2"], ["x", "44"]], ["÷ 3/8"], [3, 8]], "p6-shapeequation-together-1": [[["7/4×x", "35/8"], ["x", "2.5"]], ["÷ 7/4"], []], "p6-shapeequation-together-2": [[["9/4×(x+2.5)", "99/8"], ["x+2.5", "5.5"], ["x", "3"]], ["÷ 9/4", "− 2.5"], []], "p6-shapeequation-easy-1": [[["2×(x+2.5)", "12"], ["x+2.5", "6"], ["x", "3.5"]], ["÷ 2", "− 2.5"], []], "p6-shapeequation-easy-2": [[["1.5×x", "6"], ["x", "4"]], ["÷ 1.5"], []], "p6-shapeequation-easy-3": [[["7/4×x", "63/8"], ["x", "4.5"]], ["÷ 7/4"], []], "p6-shapeequation-normal-1-r2": [[["9/4×(x+2.5)", "135/8"], ["x+2.5", "7.5"], ["x", "5"]], ["÷ 9/4", "− 2.5"], []], "p6-shapeequation-normal-2-r2": [[["2×(x+2.5)", "16"], ["x+2.5", "8"], ["x", "5.5"]], ["÷ 2", "− 2.5"], []], "p6-shapeequation-normal-3-r2": [[["1.5×x", "9"], ["x", "6"]], ["÷ 1.5"], []], "p6-shapeequation-difficult-1-r2": [[["7/4×x", "91/8"], ["x", "6.5"]], ["÷ 7/4"], []], "p6-shapeequation-difficult-2-r2": [[["9/4×(x+2.5)", "171/8"], ["x+2.5", "9.5"], ["x", "7"]], ["÷ 9/4", "− 2.5"], []], "p6-shapeequation-difficult-3-r2": [[["2×(x+2.5)", "20"], ["x+2.5", "10"], ["x", "7.5"]], ["÷ 2", "− 2.5"], []], "p6-eqcheck-11": [[["1.5×x", "63/5"], ["x", "8.4"]], ["÷ 1.5"], []], "p6-eqcheck-12": [[["7/4×x", "119/8"], ["x", "8.5"]], ["÷ 7/4"], []], "p6-substitute-together-1": [[["3/5×x", "171/10"], ["x", "28.5"]], ["÷ 3/5"], [3, 5]], "p6-substitute-together-2": [[["9/4×(x+2.5)", "207/16"], ["x+2.5", "5.75"], ["x", "3.25"]], ["÷ 9/4", "− 2.5"], []], "p6-substitute-easy-1": [[["1/4×x", "43/8"], ["x", "21.5"]], ["÷ 1/4"], [1, 4]], "p6-substitute-easy-2": [[["1.5×x", "51/8"], ["x", "4.25"]], ["÷ 1.5"], []], "p6-substitute-easy-3": [[["75%×x", "105/8"], ["x", "17.5"]], ["÷ 75%"], [3, 4]], "p6-substitute-normal-1-r2": [[["9/4×(x+2.5)", "279/16"], ["x+2.5", "7.75"], ["x", "5.25"]], ["÷ 9/4", "− 2.5"], []], "p6-substitute-normal-2-r2": [[["12.5%×x", "111/16"], ["x", "55.5"]], ["÷ 12.5%"], [1, 8]], "p6-substitute-normal-3-r2": [[["1.5×x", "75/8"], ["x", "6.25"]], ["÷ 1.5"], []], "p6-substitute-difficult-1-r2": [[["5/8×x", "315/16"], ["x", "31.5"]], ["÷ 5/8"], [5, 8]], "p6-substitute-difficult-2-r2": [[["9/4×(x+2.5)", "351/16"], ["x+2.5", "9.75"], ["x", "7.25"]], ["÷ 9/4", "− 2.5"], []], "p6-substitute-difficult-3-r2": [[["7/10×x", "819/20"], ["x", "58.5"]], ["÷ 7/10"], [7, 10]], "p6-eqcheck-13": [[["1.5×x", "99/8"], ["x", "8.25"]], ["÷ 1.5"], []], "p6-eqcheck-14": [[["3/8×x", "285/16"], ["x", "47.5"]], ["÷ 3/8"], [3, 8]]};
 const ink='#153655',jade='#006354',rust='#943513';
 const text=(x,y,v,c=ink,n=17)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${n}" font-weight="bold" fill="${c}">${v}</text>`;
 const path=(d,c=ink,f='none',dash='none')=>`<path d="${d}" stroke="${c}" fill="${f}" stroke-width="1.8" stroke-dasharray="${dash}"/>`;
 const rect=(x,y,w,h,f='#e4f7f2')=>path(`M${x} ${y}h${w}v${h}h-${w}Z`,ink,f);
 function shape(q){
  let s='',h=167;
  const x=q.solution.split('/').map(Number),a=x[0]/(x[1]||1),b=+q.known;
  if(q.shape==='triangle'){
   const k=Math.min(165/b,105/a),w=k*b,z=k*a,l=150-w/2;
   s=path(`M${l} 128h${w}L150 ${128-z}Z`,ink,'#c3ebdc')+path(`M150 ${128-z}V128h9v-9h-9`,rust,'none','4 2')+path(`M240 128h10 M245 128v-${z} M240 ${128-z}h10`,rust)+text(266,134-z/2,'x',rust)+text(150,151,b+' cm');
  }else if(q.shape==='trapezium'){
   const d=+q.extra,k=Math.min(142/a,94/b),top=k*d,w=k*a,z=k*b;
   s=path(`M${150-top/2} 34h${top}L${150+w/2} ${34+z}h-${w}Z`,ink,'#c3ebdc')+path(`M150 34v${z}h9v-9h-9`,rust,'none','4 2')+text(150,23,d+' cm')+text(150,57+z,'x',jade)+path(`M62 34h10 M67 34v${z} M62 ${34+z}h10`,rust)+text(32,40+z/2,b+' cm',rust,15);
  }else{
   const k=Math.min(170/a,94/b),w=k*a,z=k*b;
   s=rect(144-w/2,34,w,z,q.shape==='rectangle-area'?'#c3ebdc':'white')+text(144,24,'x',jade)+text(179+w/2,39+z/2,b+' cm',ink,15);
   if(q.shape==='rectangle-perimeter')s+=text(144,58+z,'x',jade)+text(108-w/2,39+z/2,b+' cm',ink,15);
   h=68+z;
  }
  return [s,h];
 }
 window.p6Why=(q,T)=>{
  if(!models[q.id])return previous(q,T);
  const [rows,actions,ratio]=models[q.id];let s='',offset=0;
  if(q.shape)[s,offset]=shape(q);
  else if(ratio.length){
   const [n,d]=ratio,w=260/d;
   for(let i=0;i<d;i++)s+=rect(20+i*w,39,w,31,i<n?'#98decd':'white');
   s+=path(`M20 34v-6h${n*w}v6 M20 76v6h260v-6`)+text(Math.max(53,20+n*w/2),20,q.c+' m',ink,15)+text(150,101,'x m',jade);
   offset=112;
  }
  rows.forEach(([l,r],i)=>{
   const y=offset+26+74*i;
   s+=rect(6,y-22,132,34,'#eef6ff')+rect(162,y-22,132,34,'#eef6ff')+text(72,y,l,ink,l.length>11?14:17)+text(150,y,'=')+text(228,y,r);
   if(i===rows.length-1)return;
   if(q.kind>=4&&i===0)s+=text(150,y+39,actions[0]+' = '+rows[1][0].split('×')[0],jade);
   else for(const x of [72,228])s+=path(`M${x-49} ${y+15}v31l-5 -7 M${x-49} ${y+46}l5 -7`,jade)+text(x,y+38,actions[i],rust,16);
  });
  const h=offset+74*rows.length-27;
  const c=q.kind>=4?T('Combine like terms, then divide both sides.','先合併同類項，再把兩邊同除。'):T('Follow both arrows. Each row stays balanced.','沿兩邊的箭嘴計算，每行兩邊都相等。');
  return `<figure style="margin:10px 0;padding:4px;background:white;color:#163553;text-align:center"><svg viewBox="0 0 300 ${h}" role="img" aria-label="${c} ${rows.map(r=>r.join(' = ')).join('. ')}" style="display:block;width:100%;max-width:340px;margin:auto">${s}</svg><figcaption>${c}</figcaption></figure>`;
 };
 const lessons=['keepequal','coefficients','brackets','liketerms','originalamount','shapeequation','substitute'];
 window.p6SeparateExample=q=>{
  if(!models[q.id])return example(q);
  const i=lessons.indexOf(q.lesson.slice(3));
  const [prompt,answer,feedback]=[
   [['x + 3 = 11. Find x.','x ＋ 3 ＝ 11，求 x。'],'8',['Subtract 3 on both sides. 11 − 3 = 8.','兩邊同減 3，11 − 3 ＝ 8。']],
   [['3x + 1 = 13. Find x.','3x ＋ 1 ＝ 13，求 x。'],'4',['Subtract 1 from both sides. 3x = 12. Divide by 3.','兩邊同減 1，得 3x ＝ 12，再同除以 3。']],
   [['2 × (x + 3) = 16. Find x.','2 × (x ＋ 3) ＝ 16，求 x。'],'5',['Divide by 2. Now x + 3 = 8. Subtract 3.','兩邊同除以 2，得 x ＋ 3 ＝ 8，再同減 3。']],
   [['3x + 4x = 21. Find x.','3x ＋ 4x ＝ 21，求 x。'],'3',['There are seven equal shares. 21 ÷ 7 = 3.','合共有七等份，21 ÷ 7 ＝ 3。']],
   [['Half a rope is 6 m. Find its length x in metres.','繩子的一半長 6 米，求全長 x 米。'],'x/2=6,12',['Double both sides of x ÷ 2 = 6. The rope measures 12 m.','把 x ÷ 2 ＝ 6 的兩邊同乘 2，全長是 12 米。']],
   [['A triangle has base 6 cm and area 12 cm². Find height x in cm.','三角形底 6 厘米，面積 12 平方厘米，求高 x 厘米。'],'3*x=12,4',['Half of 6 is 3. So 3x = 12 and x = 4.','6 的一半是 3，所以 3x ＝ 12，x ＝ 4。']],
   [['A quarter of a rope is 2 m. Find and check its length x in metres.','繩子的四分之一長 2 米，求全長 x 米並驗算。'],'x/4=2,8',['Four equal parts measure 8 m. Check 8 ÷ 4 = 2.','四份合共 8 米。驗算：8 ÷ 4 ＝ 2。']]
  ][i];
  return {id:'demo-'+q.lesson,lesson:q.lesson,independentEquation:true,prompt,answer,feedback,type:q.type,fields:q.fields,variable:'x'};
 };
})();

// Percent models with a labelled reference length, including fractions of 1%.
(()=>{
 const prev=window.p6Why,demo=window.p6SeparateExample,models={"p6-percentwhole-together-1": ["bar", 30, 60, 18], "p6-percentwhole-together-2": ["bar", 50, 40, 20], "p6-percentwhole-easy-1": ["bar", 80, 25, 20], "p6-percentwhole-easy-2": ["bar", 24, 50, 12], "p6-percentwhole-easy-3": ["bar", 64, 75, 48], "p6-percentwhole-normal-1": ["meaning", 5, "8 m", "20 m"], "p6-percentwhole-normal-2": ["meaning", 6, "16", "16"], "p6-percentwhole-normal-3": ["bar", 36, 25, 9], "p6-percentwhole-difficult-1": ["meaning", 8, "10", "40"], "p6-percentwhole-difficult-2": ["meaning", 9, "20", "100 cm"], "p6-percentwhole-difficult-3": ["meaning", 10, "1", "2"], "p6-pccheck-1": ["bar", 60, 45, 27], "p6-pccheck-2": ["meaning", 12, "18 cm", "45 cm"], "p6-hundredgrid-together-1": ["grid", 14, false], "p6-hundredgrid-together-2": ["grid", 36, false], "p6-hundredgrid-easy-1": ["grid", 10, false], "p6-hundredgrid-easy-2": ["grid", 50, false], "p6-hundredgrid-easy-3": ["grid", 0, false], "p6-hundredgrid-normal-1": ["grid", 25, false], "p6-hundredgrid-normal-2": ["grid", 67, false], "p6-hundredgrid-normal-3": ["grid", 100, false], "p6-hundredgrid-difficult-1": ["grid", 18, true], "p6-hundredgrid-difficult-2": ["grid", 81, true], "p6-hundredgrid-difficult-3": ["grid", 58, false], "p6-pccheck-3": ["grid", 47, false], "p6-pccheck-4": ["grid", 37, true], "p6-percentdecimal-together-1": ["scale", "42", "0.42", "21/50", "42/100", false], "p6-percentdecimal-together-2": ["scale", "65", "0.65", "13/20", "65/100", true], "p6-percentdecimal-easy-1": ["scale", "7", "0.07", "7/100", "7/100", false], "p6-percentdecimal-easy-2": ["scale", "9", "0.09", "9/100", "9/100", true], "p6-percentdecimal-easy-3": ["scale", "100", "1", "1", "100/100", false], "p6-percentdecimal-normal-1-r2": ["scale", "28", "0.28", "7/25", "28/100", true], "p6-percentdecimal-normal-2-r2": ["scale", "135", "1.35", "27/20", "135/100", false], "p6-percentdecimal-normal-3-r2": ["scale", "0.6", "0.006", "3/500", "3/500", true], "p6-percentdecimal-difficult-1-r2": ["scale", "0.45", "0.0045", "9/2000", "9/2000", true], "p6-percentdecimal-difficult-2-r2": ["scale", "208", "2.08", "52/25", "208/100", false], "p6-percentdecimal-difficult-3-r2": ["scale", "107", "1.07", "107/100", "107/100", true], "p6-pccheck-5": ["scale", "41.3", "0.413", "413/1000", "413/1000", true], "p6-pccheck-6": ["scale", "68.4", "0.684", "171/250", "342/500", false], "p6-percentfraction-together-1": ["scale", "30", "0.3", "3/10", "30/100", false], "p6-percentfraction-together-2": ["scale", "37.5", "0.375", "3/8", "75/200", true], "p6-percentfraction-easy-1": ["scale", "50", "0.5", "1/2", "50/100", false], "p6-percentfraction-easy-2": ["scale", "20", "0.2", "1/5", "20/100", true], "p6-percentfraction-easy-3": ["scale", "25", "0.25", "1/4", "25/100", false], "p6-percentfraction-normal-1-r2": ["scale", "72", "0.72", "18/25", "72/100", false], "p6-percentfraction-normal-2-r2": ["scale", "35", "0.35", "7/20", "35/100", true], "p6-percentfraction-normal-3-r2": ["scale", "2.5", "0.025", "1/40", "5/200", false], "p6-percentfraction-difficult-1-r2": ["scale", "62.5", "0.625", "5/8", "125/200", true], "p6-percentfraction-difficult-2-r2": ["scale", "0.6", "0.006", "3/500", "3/500", false], "p6-percentfraction-difficult-3-r2": ["scale", "112", "1.12", "28/25", "112/100", false], "p6-pccheck-7": ["scale", "31.2", "0.312", "39/125", "156/500", false], "p6-pccheck-8": ["scale", "71.25", "0.7125", "57/80", "285/400", true], "p6-percentbeyond-together-1": ["scale", "150", "1.5", "3/2", "150/100", false], "p6-percentbeyond-together-2": ["scale", "0.5", "0.005", "1/200", "1/200", false], "p6-percentbeyond-easy-1": ["scale", "200", "2", "2", "200/100", false], "p6-percentbeyond-easy-2": ["scale", "125", "1.25", "5/4", "125/100", false], "p6-percentbeyond-easy-3": ["scale", "0.2", "0.002", "1/500", "1/500", false], "p6-percentbeyond-normal-1-r2": ["scale", "1.25", "0.0125", "1/80", "5/400", false], "p6-percentbeyond-normal-2-r2": ["scale", "0.8", "0.008", "1/125", "4/500", false], "p6-percentbeyond-normal-3-r2": ["scale", "225", "2.25", "9/4", "225/100", true], "p6-percentbeyond-difficult-1-r2": ["scale", "0.75", "0.0075", "3/400", "3/400", false], "p6-percentbeyond-difficult-2-r2": ["scale", "275", "2.75", "11/4", "275/100", false], "p6-percentbeyond-difficult-3-r2": ["scale", "0.04", "0.0004", "1/2500", "1/2500", false], "p6-pccheck-9": ["scale", "1.375", "0.01375", "11/800", "11/800", false], "p6-pccheck-10": ["scale", "237.5", "2.375", "19/8", "475/200", false]};
 const ink='#143852',jade='#006354',rust='#923715';
 const txt=(x,y,v,c=ink,n=17)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${n}" font-weight="bold" fill="${c}">${v}</text>`;
 const rect=(x,y,w,h,fill='white',stroke=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${stroke}" stroke-width="1.4" fill="${fill}"/>`;
 const line=(d,c=ink)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="2"/>`;
 function bar(y,w,r){
  return rect(20,y,w,25)+rect(20,y,w*r,25,'#8bd7c4')+line(`M20 ${y+29}v5h${w}v-5`);
 }
 function draw(q,T,[kind,a,b,c,d,to]){
  if(kind==='bar'){
   return [txt(150,23,b+'% = '+c,jade)+bar(39,260,b/100)+txt(150,99,'100% = '+a),116,T('The whole includes both marked and unmarked groups.','整體包括有標記和沒有標記的兩組。')];
  }
  if(kind==='meaning'){
   if(a===9)return [txt(150,22,T('Class size','全班人數'))+rect(20,36,112,47,'#e7f4ff')+rect(168,36,112,47,'#ffebbd')+txt(76,65,T('20 pupils','20 人'))+txt(224,65,'100 cm')+txt(150,65,'≠',rust)+txt(150,113,T('People  /  Length','人數  /  長度'),rust),130,T('Use a pupil count for the whole class.','全班人數也要以人為單位。')];
   if(a===8||a===10){
    const same=a===8;
    return [txt(150,22,same?'10 / 40 = 25%':'1 / 2 = 50%')+bar(33,same?104:130,same ? .25 : .5)+txt(150,100,same?'10 / 100 = 10%':'2 / 4 = 50%')+bar(112,260,same ? .1 : .5),161,same?T('Same 10 cards, different totals.','同樣是 10 張卡，總數不同。'):T('Both lengths double. The share stays the same.','兩個長度都增加至兩倍，比率不變。')];
   }
   if(a===6)return [Array.from({length:16},(_,i)=>rect(52+25*(i%8),18+25*Math.floor(i/8),19,19,'#8bd7c4')).join('')+txt(150,99,'16 / 16 = 100%'),116,T('All 16 make one complete set.','全部 16 件就是一整組。')];
   return [txt(150,23,b+' ÷ '+c)+bar(40,260,.4)+txt(150,101,c+' = 100%'),120,T('Compare a length with a length in the same unit.','比較兩個長度，先統一單位。')];
  }
  if(kind==='grid'){
   let s='';
   for(let i=0;i<100;i++){
    const x=64+(i%10)*17,y=12+Math.floor(i/10)*17;
    s+=rect(x,y,17,17,i<a?'#a0e4d1':'white');
    if(i<a)s+=line(`M${x+5} ${y+12}l7 -7`,jade);
   }
   return [s+txt(150,208,b?'100 − '+(100-a)+' = '+a:a+' / 100 = '+a+'%'),225,T('Count only cells with a slash.','只數有斜線的格子。')];
  }
  const pct=+a,scale=pct<1?1:pct<10?10:100;
  let s='',y=25;
  for(let i=0;i<Math.ceil(pct/scale);i++){
   const part=Math.min(scale,+(pct-scale*i).toFixed(6));
   s+=bar(y,260,part/scale)+txt(150,y-6,part+'%',jade,16);
   y+=62;
  }
  s+=txt(150,y+1,T('Full bar','每整條')+' = '+scale+'%',ink,15);
  s+=txt(150,y+37,to?b+' × 100 → '+a+'%':a+'% → '+a+' ÷ 100',rust);
  s+=txt(150,y+70,q.type==='fraction'?(d===c?a+'% = '+c:d+' = '+c):b+' = '+a+'%',jade,18);
  return [s,y+85,scale<100?T('Zoom in. This bar is only part of one whole.','放大看。這條棒只佔整體的一部分。'):T('Each complete bar represents one whole.','每條完整的棒代表一個整體。')];
 }
 window.p6Why=(q,T)=>{
  if(!models[q.id])return prev(q,T);
  const [svg,h,c]=draw(q,T,models[q.id]);
  return `<figure style="margin:10px 0;padding:4px;background:white;color:#143852;text-align:center"><svg viewBox="0 0 300 ${h}" role="img" aria-label="${c}" style="display:block;width:100%;max-width:340px;margin:auto">${svg}</svg><figcaption>${c}</figcaption></figure>`;
 };
 window.p6SeparateExample=q=>{
  if(!models[q.id])return demo(q);
  let [prompt,answer,feedback,props]=[
   [['Half of 12 shells are white. What is 100%?','12 個貝殼中一半是白色。100% 是多少？'],'all',['Count every shell, including the ones that are not white.','計算全部貝殼，包括不是白色的。'],{options:[['all',['12 shells','12 個貝殼']]]}],
   [['8 of 100 equal cells are shaded. What percentage is shaded?','100 個相等格子中有 8 格塗色，佔多少百分比？'],'8',['8 out of 100 is 8%.','100 格中的 8 格是 8%。'],{grid:{shaded:8}}],
   [['Write 34% as a decimal.','把 34% 化為小數。'],'0.34',['34 ÷ 100 = 0.34.','34 ÷ 100 ＝ 0.34。'],{}],
   [['Write 20% in lowest terms.','把 20% 化為最簡分數。'],'1/5',['Divide 20 and 100 by 20 to get 1/5.','20 和 100 同除以 20 得 1/5。'],{}],
   [['Write 175% in lowest terms.','把 175% 化為最簡分數。'],'7/4',['175/100 = 7/4, one whole and three quarters.','175/100 ＝ 7/4，即一又四分之三。'],{}]
  ][['percentwhole','hundredgrid','percentdecimal','percentfraction','percentbeyond'].indexOf(q.lesson.slice(3))];
  return {id:'demo-'+q.lesson,lesson:q.lesson,type:q.type,unit:q.unit,prompt,answer,feedback,...props};
 };
})();

(()=>{
 const lessons=['p6-partpercent','p6-percentamount','p6-percentincrease','p6-percentdecrease','p6-percentestimate'];
 const why=window.p6Why,demo=window.p6SeparateExample,review=window.p6Review;
 window.p6Why=(q,T)=>{
  if(!lessons.includes(q.lesson))return why(q,T);
  const b=Number(q.base),v=Number(q.value),[a,last]=q.answer.split(',').map(Number);
  const rel=q.operation==='relation',up=q.operation==='increase',down=q.operation==='decrease',two=up||down;
  const u=rel?q.prompt[0].split(' ')[1]:q.unit,unit=T(' '+u,{kg:'公斤',cm:'厘米',L:'升'}[u]);
  const r=rel?a:v,rate=two?100+(up?r:-r):r,total=two?last:rel?v:a;
  const full=260*100/Math.max(100,rate),end=full*rate/100;
  const original=T('Original','原數')+' 100% = '+b+unit;
  const result=(two?T('New','新數量'):T('Share','所佔數量'))+' '+rate+'% = '+total+unit;
  const note=two?(up?T('Added','增加'):T('Removed','減少'))+' '+r+'% = '+a+unit:
    rate>100?T('Beyond the dashed line','超出虛線')+' +'+(rate-100)+'%':T('Dashed line','虛線')+' = 100%';
  const label=[original,result,note].join(' · ');
  const text=(y,s)=>'<text x="150" y="'+y+'" text-anchor="middle" font-size="16" fill="#143852">'+s+'</text>';
  const bar=(x,y,w,fill,extra='')=>w>0?'<rect x="'+(20+x)+'" y="'+y+'" width="'+w+'" height="24" stroke="#153950" stroke-width="1.5" fill="'+fill+'" '+extra+'/>':'';
  let svg=text(21,original)+bar(0,31,full,'#dce9f7')+bar(0,78,Math.min(full,end),'#10735e');
  if(end>full)svg+=bar(full,78,end-full,'#f7b548');
  if(down){
   svg+=bar(end,78,full-end,'#ffe5c4');
   for(let x=end+3;x<full-3;x+=8)svg+='<path stroke="#893810" stroke-width="2" d="M'+(20+x)+' 81l-2 18"/>';
  }
  svg+='<path d="M'+(20+full)+' 27v84" stroke="#14283c" stroke-width="2.5" stroke-dasharray="5 3"/>'+text(129,result)+text(156,note);
  const tip=down?T('The striped part was removed. The rest is the new amount.','斜紋部分是減少量，餘下的是新數量。'):
   up?T('The part past the dashed line is the increase. The full lower bar is the new amount.','虛線右邊是增加量，整條下方長條代表新數量。'):
   rel?T('Compare the lower bar with the whole above. Dividing in reverse changes the whole.','以上方長條為整體。若把兩數倒轉相除，所用的整體便不同了。'):
   T('The lower bar starts at the same point as the original. Compare their lengths.','兩條長條的起點相同，試比較它們的長度。');
  return '<figure style="margin:10px 0;padding:4px;background:white;color:#143852;text-align:center"><svg viewBox="0 0 300 170" role="img" aria-label="'+label+'" style="display:block;width:100%;max-width:340px;margin:auto">'+svg+'</svg><figcaption>'+tip+'</figcaption></figure>';
 };
 window.p6Review=(q,T,raw,S)=>{
  const pair=Array.isArray(raw)?raw:typeof raw==='string'?raw.split(','):[];
  if(lessons.includes(q.lesson)&&q.type==='fields'&&pair.length===2&&pair.every(x=>String(x).trim()!=='')&&pair.map(Number).reverse().join(',')===q.answer&&pair.map(Number).join(',')!==q.answer)
   return '<p>'+T('You found both amounts. Swap their order. Enter the change first and the new amount second.','兩個數量都算對了，但次序相反。第一格填改變量，第二格填新數量。')+'</p>';
  return review?.(q,T,raw,S)||'';
 };
 window.p6SeparateExample=q=>{
  const i=lessons.indexOf(q.lesson);
  if(i<0)return demo(q);
  const [operation,value,answer,prompt,feedback]=[
   ['relation','16','40',['16 cm is what percentage of 40 cm?','16厘米是40厘米的百分之幾？'],['16 ÷ 40 × 100% = 40%.','16 ÷ 40 × 100% ＝ 40%。']],
   ['amount','30','12',['Find 30% of 40 cm.','求40厘米的30%。'],['40 × 30 ÷ 100 = 12 cm.','40 × 30 ÷ 100 ＝ 12厘米。']],
   ['increase','20','8,48',['Increase 40 cm by 20%. Find the change and new length.','40厘米增加20%，求改變量及新長度。'],['40 × 20% = 8 cm. Add 8 to 40 to get 48 cm.','40 × 20% ＝ 8厘米。40 ＋ 8 ＝ 48厘米。']],
   ['decrease','15','6,34',['Decrease 40 cm by 15%. Find the change and new length.','40厘米減少15%，求改變量及新長度。'],['40 × 15% = 6 cm. Take 6 from 40 to get 34 cm.','40 × 15% ＝ 6厘米。40 − 6 ＝ 34厘米。']],
   ['amount','26','10.4',['Estimate, then find 26% of 40 cm.','先估算，再求40厘米的26%。'],['25% gives about 10 cm. Exactly 40 × 26% = 10.4 cm.','用25%估算，約為10厘米。準確計算得 40 × 26% ＝ 10.4厘米。']]
  ][i];
  return {id:'demo-'+q.lesson,lesson:q.lesson,type:q.type,fields:q.fields,unit:q.unit,base:'40',value,operation,prompt,answer,feedback};
 };
})();

(()=>{
 const why=window.p6Why,demo=window.p6SeparateExample,ids=['p6-hourminute','p6-minutesecond','p6-elapsedtime','p6-finishtime','p6-starttime'];
 window.p6Why=(q,T)=>{
  if(!ids.includes(q.lesson))return why(q,T);
  const row=(y,t)=>'<text x="150" y="'+y+'" text-anchor="middle" font-size="17" fill="#132f4e">'+t+'</text>';
  const arrow=y=>'<path d="M48 '+y+'v38m-7-7 7 7 7-7" fill="none" stroke-width="3" stroke="#075f55"/>';
  let s,tip,labels;
  if(q.operation==='convert'){
   const u=x=>T(x,{'h':'小時',min:'分鐘',s:'秒'}[x]);
   const mul=['h','min','s'].indexOf(q.fromUnit)<['h','min','s'].indexOf(q.toUnit);
   const a=q.value+' '+u(q.fromUnit),b=q.answer+' '+u(q.toUnit),r=(mul?'×':'÷')+' 60';
   labels=[a,r,b];
   s=row(23,a)+arrow(32)+row(57,r)+row(94,b);
   const big=mul?q.fromUnit:q.toUnit,small=mul?q.toUnit:q.fromUnit;
   for(let i=0;i<6;i++)s+='<rect x="'+(12+i*46)+'" y="112" width="46" height="27" fill="'+(i%2?'#d4e5f5':'#d6f4e5')+'" stroke="#153552"/><text x="'+(35+i*46)+'" y="131" text-anchor="middle" fill="#143852" font-size="16">10</text>';
   tip='1 '+u(big)+' = 6 × 10 '+u(small)+' = 60 '+u(small);
  }else{
   const back=q.operation==='start',start=back?q.finish:q.start,stop=back?q.start:q.finish,sign=back?'−':'+',delta=back?-1:1;
   const pad=n=>String(n).padStart(2,'0'),clock=t=>T('Day ','第')+(1+Math.floor(t/1440))+T(' ','天 ')+pad(Math.floor(t/60)%24)+':'+pad(t%60);
   const h=Math.floor(q.duration/60),m=q.duration%60;
   let steps=[];
   if(h)steps.push([sign+h+T(' h',' 小時'),start+delta*h*60]);
   if(m)steps.push([sign+m+T(' min',' 分鐘'),stop]);
   labels=[clock(start)];s=row(22,labels[0]);
   steps.forEach(([amount,t],i)=>{
    labels.push(amount,clock(t));
    s+=arrow(26+i*70)+row(51+i*70,amount)+row(92+i*70,clock(t));
   });
   tip=q.duration+T(' min',' 分鐘')+' = '+h+T(' h ',' 小時 ')+m+T(' min',' 分鐘');
   if(q.finish>=1440)tip+=T('. The day changes at midnight.','。午夜踏入新一天。');
  }
  return '<figure style="margin:8px 0;background:white;text-align:center;color:#153552"><svg style="width:100%;max-width:340px;display:block;margin:auto" role="img" aria-label="'+labels.join(' · ')+'" viewBox="0 0 300 '+(q.operation==='convert'?148:labels.length===3?102:173)+'">'+s+'</svg><figcaption>'+tip+'</figcaption></figure>';
 };
 window.p6SeparateExample=q=>{
  const i=ids.indexOf(q.lesson);if(i<0)return demo(q);
  const [prompt,answer,feedback]=[
   [['5 hours = ? minutes','5小時等於多少分鐘？'],'300',['5 × 60 = 300 min.','5 × 60 ＝ 300分鐘。']],
   [['6 minutes = ? seconds','6分鐘等於多少秒？'],'360',['6 × 60 = 360 s.','6 × 60 ＝ 360秒。']],
   [['How long from 09:15 to 10:40?','從09:15至10:40相隔多久？'],'1,25',['09:15 to 10:15 is 1 hour. Add 25 minutes.','09:15至10:15是1小時，再加25分鐘。']],
   [['Start at 09:15. Finish 85 minutes later. When?','09:15開始，85分鐘後何時結束？'],'10:40',['Add 1 hour and 25 minutes to reach 10:40.','加1小時25分鐘，得10:40。']],
   [['End at 10:40. When was the start 85 minutes earlier?','10:40結束，85分鐘前何時開始？'],'09:15',['Count back 1 hour, then 25 minutes to 09:15.','倒數1小時再倒數25分鐘，得09:15。']]
  ][i];
  return {id:'demo-'+q.lesson,lesson:q.lesson,type:q.type,operation:q.operation,fields:q.fields,unitLabel:q.unitLabel,prompt,feedback,answer,...(i<2?{value:String(i+5),fromUnit:q.fromUnit,toUnit:q.toUnit}:{start:555,finish:640,duration:85})};
 };
})();

;(()=>{
 const old=window.p6Why,example=window.p6SeparateExample,rows={"p6-equalgroups-together-1": [["4", "2"], ["3", "3"]], "p6-equalgroups-together-2": [["2", "4"], ["3", "3"]], "p6-equalgroups-easy-1": [["5", "1"], ["4", "2"]], "p6-equalgroups-easy-2": [["0", "2", "2", "4"], ["2", "2", "2", "2"]], "p6-equalgroups-easy-3": [["2", "5", "8"], ["5", "5", "5"]], "p6-equalgroups-normal-1": [["1", "5"], ["3", "3"]], "p6-equalgroups-normal-2": [["1", "2"], ["1.5", "1.5"]], "p6-equalgroups-normal-3": [["0", "3", "3"], ["3", "3"]], "p6-equalgroups-difficult-1": [["1", "3", "5"], ["2", "3", "4"]], "p6-equalgroups-difficult-2": [["2", "?"], ["2", "0"]], "p6-equalgroups-difficult-3": [["1", "3", "8"], ["4", "4", "4"]], "p6-avcheck-1": [["2", "6", "3", "4", "1", "2"], ["2", "3", "3", "4", "4", "2"]], "p6-avcheck-2": [["0", "1", "2", "3", "4"], ["2", "2", "2", "2", "2"]], "p6-averagecontext-easy-2": [["2", "6"], ["4", "4"]], "p6-averagecontext-normal-2": [["0", "4"], ["2", "2"]], "p6-averagecontext-difficult-2": [["2", "3"], ["2.5", "2.5"]], "p6-averagecontext-difficult-3": [["4", "?"], ["4", "0"]]};
 const keys=['equalgroups','averagebars','totalcount','missingdatum','averagecontext'].map(x=>'p6-'+x);
 window.p6SeparateExample=q=>{
  const i=keys.indexOf(q.lesson);if(i<0)return example(q);
  const [en,zh,answer,why,whyZh]=[
   ['Two trays hold 3 and 7 counters. How many per tray after sharing equally?','兩盤各有3粒和7粒棋子。平分後每盤有多少粒？','5','Move 2 from the second tray to the first. Both now have 5.','從第二盤移2粒到第一盤，兩盤各有5粒。'],
   ['Find the equal height of bars of 3, 4 and 8 units.','三條棒高3、4和8個單位，拉平均後各高多少個單位？','5','Move 2 units to the first bar and 1 to the second. All reach 5.','把第三條棒的2個單位移到第一條，1個移到第二條，每條都高5個單位。'],
   ['Find the average of 0, 5 and 7.','求0、5和7的平均數。','4','Count all three numbers. (0 + 5 + 7) ÷ 3 = 4.','零也要算在內。(0 + 5 + 7) ÷ 3 ＝ 4。'],
   ['Two scores average 15. One is 11. Find the other.','兩次平均得15分，一次得11分，另一次得多少分？','19','The total is 2 × 15 = 30. Subtract 11 to get 19.','總分是2 × 15 ＝ 30。減去11得19。'],
   ['Five boxes average 3.2 kg each. Find the total mass in kg.','五箱平均每箱重3.2公斤。共重多少公斤？','16','Five equal shares give 5 × 3.2 = 16 kg.','五份合共重5 × 3.2 ＝ 16公斤。']
  ][i];return {id:'demo-'+q.lesson,lesson:q.lesson,type:'decimal',prompt:[en,zh],answer,hint:[why,whyZh],feedback:[why,whyZh]};
 };
 window.p6Why=(q,T)=>{
 if(!keys.includes(q.lesson)||q.id.startsWith('demo-'))return old(q,T);
 const v=(q.values||[]).map(Number),sum=a=>+a.reduce((s,x)=>s+Number(x),0).toFixed(4),n=v.length,op=q.operation;
 let b='',title='',eq='';
 const txt=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="16" font-weight="bold" fill="#15364e">'+t+'</text>';
 function box(x,y,w,h,fill){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="#23475d" rx="3"/>'}
 function row(a,y,color){const w=264/a.length;return a.map((x,i)=>box(20+w*i,y,w-4,33,color)+txt(18+w*(i+.5),y+22,x)).join('')}
 if(rows[q.id]){
  const [x,y]=rows[q.id],missing=x.includes('?'),remove=x.length!==y.length;
  title=missing?T('Unknown or empty?','未記錄還是零？'):T('Example · one box per group','例子 · 每格代表一組');
  b=txt(150,20,missing?T('Not recorded','未記錄'):T('Before','原來'))+row(x,31,'#fff0cd')+txt(150,94,missing?T('Confirmed empty','已確認是零'):remove?T('Empty tray removed','移走空盤後'):T('After','改變後'))+row(y,104,'#c6efe5');
  eq=missing?'? ≠ '+T('a confirmed zero','已確認的零'):sum(x)+' ÷ '+x.length+' = '+sum(x)/x.length+'   →   '+sum(y)+' ÷ '+y.length+' = '+sum(y)/y.length;
 }else if(op==='mean'||op==='withoutD'||op==='moves'||op==='misread'){
  const a=op==='withoutD'?v.slice(0,3):v,avg=+(sum(a)/a.length).toFixed(4),scale=95/Math.max(...a),w=252/a.length;
  a.forEach((x,i)=>{let h=scale*x;b+=box(30+i*w,130-h,w-12,h,'#9adacc')+txt(24+w*(i+.5),20,x)});
  b+='<path d="M20 130H280" stroke="#15364e"/><path d="M20 '+(130-avg*scale)+'H280" stroke="#a53714" stroke-dasharray="5 4" stroke-width="2"/>';
  title=T('Dashed line · average ','虛線 · 平均數 ')+avg;
  eq=op==='moves'?'(8 − 4) + (8 − 6) = 6':op==='misread'?'(7 − 3) ÷ 4 = 1':sum(a)+' ÷ '+a.length+' = '+avg;
 }else{
 let a=q.known||[],z=[q.answer];
 if(op==='total'){a=Array(q.count).fill(q.mean);eq=q.mean+' × '+q.count+' = '+q.answer}
 if(op==='missing'){
 if(n){a=v.slice();a.splice(a.indexOf(+q.answer),1)}
 const total=+(sum(a)+Number(q.answer)).toFixed(4);
 eq=total+' − '+sum(a)+' = '+q.answer;
 }
 if(op==='unequalPair'){a=['A = 8','B = 12'];z=['14','18'];eq='(52 − 20 − 4) ÷ 2 = 14'}
 if(op==='correctMean'){a=[40,'− 4'];z=[36];eq='36 ÷ 4 = 9'}
 if(op==='fifth'){a=v;eq='5 × 9 − 35 = 10'}
 title=op==='total'?T('Equal shares → total','每份相等 → 總數'):op==='correctMean'?T('Correct the total','修正總數'):T('Known → missing','已知 → 所求');
 b=row(a,20,'#fff0cd')+txt(150,81,'↓')+row(z,96,'#c6efe5');
 }
 return '<figure style="margin:10px 0;text-align:center;background:white;color:#15364e"><b>'+title+'</b><svg role="img" aria-label="'+title+' '+eq+'" viewBox="0 0 300 150" style="display:block;width:100%;max-width:340px;margin:auto">'+b+'</svg><figcaption>'+eq+'</figcaption></figure>';
 };
})();

(()=>{
 const ids=['p6-speedmeaning','p6-watchspeed','p6-fairspeed','p6-informalspeed','p6-speedunits'],why=window.p6Why,demo=window.p6SeparateExample;
 window.p6Why=(q,T)=>{
  if(!ids.includes(q.lesson))return why(q,T);
  const o=q.operation,v=q.value,ans=q.answer;
  let title,tip,body='',desc=[];
  const line=(y,s,x=150,size=16)=>{desc.push(s);return '<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="#143852" text-anchor="middle">'+s+'</text>'};
  const box=(x,y,w,h,i)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(i%2?'#ffe6ac':'#c7ebef')+'" stroke="#143852" stroke-width="1.4"/>';
  const cards=(a,b)=>box(10,42,280,37,0)+line(66,a)+box(10,91,280,37,1)+line(115,b);
  if(q.motion||o==='compare'){
   const m=q.motion,s=m?q.seconds||m.duration:q.common,dist=!m&&q.mode==='distance';
   const ta=s-(q.delay||0),tb=s-(q.pause||0),a=m?m.a*ta:q.a,b=m?m.b*tb:q.b;
   const unit=m?T(' units',' 格'):dist?' s':' m';
   title=dist?T('Same distance','相同距離')+' · '+s+' m':T('Time window','觀察時間')+' · '+s+' s';
   [a,b].forEach((n,i)=>{
    const t=i?tb:ta,y=50+52*i;
    body+=line(y,(i?'B':'A')+'   '+(m?(i?m.b:m.a)+' × '+t+' = ':'')+n+unit);
    body+=n?box(16,y+7,268*n/Math.max(a,b),20,i):'<circle cx="16" cy="'+(y+17)+'" r="4" fill="#143852"/>';
   });
   tip=o==='combined'?a+' + '+b+' = '+ans+unit:
    ['gap','pauseGap','lateStart'].includes(o)?Math.max(a,b)+' − '+Math.min(a,b)+' = '+ans+unit:
    a===b?T('Matching bars mean equal speeds here.','兩條長條一樣長，這裏表示速率相同。'):
    dist?T('The shorter bar means less time for the same distance.','短條表示走同一段路所需的時間較少。'):
    T('The longer bar means more distance in the same time.','長條表示在相同時間內走得較遠。');
  }else if(o==='fair'||o==='mixed-units'){
   const k=q.condition||o;
   title=T('What can we compare?','可以比較甚麼？');
   if(k==='tile-size'||k==='beat-length'){
    const tile=k==='tile-size';
    [46,26].forEach((w,i)=>{
     body+=line(68+i*48,i?'B':'A',28);
     for(let j=0;j<4;j++)body+=box(50+j*w,46+48*i,w,28,j);
    });
    tip=tile?T('Example: four tiles each, but different lengths.','例子中各有四格，總長度卻不同。'):T('Example: four beats each, but different durations.','例子中各有四拍，所用時間卻不同。');
   }else if(k==='mixed-units'){
    body=cards('A    1 s → 4 m','B    1 h → 10 km');
    tip=T('Both the time and distance units differ.','時間和距離的單位都不同。');
   }else if(k==='unknown-unit-size'){
    body=cards(T('A    5 strips ÷ 1 beat','A    5 條 ÷ 1 拍'),T('B    7 strips ÷ 1 beat','B    7 條 ÷ 1 拍'));
    tip=T('Check strip length and beat duration first.','先核對每條的長度和每拍的時間。');
   }else{
    body=cards(T('A    farther · longer time','A    較遠 · 較久'),T('B    shorter trip · less time','B    較近 · 較短時間'));
    tip=T('Compare distances at the same instant after starting together.','同時起步，在同一刻比較走過的距離。');
   }
  }else if(o==='unit'){
   const [d,t]=q.unit.split('/');
   title=v+' '+q.unit;
   body=cards(T('Time','時間')+'   1 '+t,T('Distance','距離')+'   '+v+' '+d);
   tip=T('Read the unit after the slash as one unit of time.','斜線後是時間單位，表示每一個這樣的時間單位。');
  }else if(o==='meaning-choice'){
   title=T('Example at steady speed','等速例子');
   body=cards('1 s → '+v+' m','2 s → '+2*v+' m');
   tip=T('Speed links distance with time.','速率表示距離和時間的關係。');
  }else{
   const tile=o==='informal',n=tile?q.time:({'p6-speedmeaning-normal-1-r2':4,'p6-speedmeaning-normal-2-r2':3,'p6-speedmeaning-normal-3-r2':4,'p6-speedmeaning-difficult-1-r2':3,'p6-speedmeaning-difficult-2-r2':2,'p6-speedmeaning-difficult-3-r2':3}[q.id]||1);
   const total=tile?q.distance:n*Number(v),u=tile?T(' tiles',' 格'):' m',t=tile?T(' beats',' 拍'):' s';
   title=total+u+' ÷ '+n+t;
   for(let i=0;i<n;i++)body+=box(14+i*272/n,49,272/n,32,i);
   body+=line(113,(tile?T('1 beat','1 拍'):'1 s')+' → '+ans+u);
   tip=tile?T('Each box represents one equal beat.','每格長條代表相同的一拍。'):v==='0'?T('During the wait each second adds zero metres.','等候時每秒走零米。'):T('Each box represents one second of this interval.','每格代表這段時間內的一秒。');
  }
  return '<figure style="margin:9px 0;color:#143852;background:white;text-align:center"><svg role="img" aria-label="'+[title,...desc,tip].join(' · ')+'" viewBox="0 0 300 144" style="width:100%;display:block;max-width:340px;margin:auto">'+line(23,title,150,17)+body+'</svg><figcaption>'+tip+'</figcaption></figure>';
 };
 window.p6SeparateExample=q=>{
  const i=ids.indexOf(q.lesson);if(i<0)return demo(q);
  const [prompt,feedback,answer,props]=[
   [['A car goes 6 m each second. What does 6 m/s describe?','汽車每秒走6米。6 m/s 表示甚麼？'],['It describes speed. In two seconds it covers 12 m at this rate.','這是速率。照這速率，兩秒走12米。'],'speed',{value:'6'}],
   [['Compare the distances after 2 s. Which is faster?','比較兩秒後走過的距離，哪個較快？'],['A moves 10 units and B moves 6 in 2 s. A is faster.','兩秒內 A 走10格，B 走6格，所以 A 較快。'],'A',{motion:{a:5,b:3,duration:4,unit:'model'}}],
   [['A goes 8 m and B goes 12 m in 4 s. Which is faster?','4秒內 A 走8米，B 走12米。哪個較快？'],['B travels farther in 4 s, so B is faster.','同樣用4秒，B 走得較遠，所以 B 較快。'],'B',{mode:'time',common:4,a:8,b:12}],
   [['How many tiles per beat for 24 equal tiles in 3 equal beats at steady speed?','等速走3拍，共走24格。每拍走多少格？'],['24 ÷ 3 = 8 tiles per beat.','24 ÷ 3 ＝ 8，每拍走8格。'],'8',{distance:24,time:3}],
   [['What does 5 m/s mean?','5 m/s 代表甚麼？'],['It means 5 metres every second.','表示每秒走5米。'],'right',{value:'5',unit:'m/s',options:[['right',['5 metres each second','每秒5米']],['inverse',['5 seconds per metre','每米5秒']]]}]
  ][i];
  return {id:'demo-'+q.lesson,lesson:q.lesson,type:q.type,operation:q.operation,options:q.options,unitLabel:q.unitLabel,prompt,feedback,answer,...props};
 };
})();

(()=>{
 const ids=['p6-travelread','p6-travelreturn','p6-findspeed','p6-finddistance','p6-findtime','p6-journeyproblems'],why=window.p6Why,demo=window.p6SeparateExample;
 window.p6Why=(q,T)=>{
  if(!ids.includes(q.lesson))return why(q,T);
  let svg='',alt=[],tip;
  const label=(x,y,s,size=16)=>{alt.push(s);svg+='<text text-anchor="middle" font-size="'+size+'" fill="#143852" x="'+x+'" y="'+y+'">'+s+'</text>'};
  const path=(d,c='#234366',w=2,dash='')=>{svg+='<path stroke="'+c+'" fill="none" stroke-width="'+w+'" stroke-dasharray="'+(dash||'none')+'" d="'+d+'"/>'};
  const g=q.travelFigure,o=q.operation;
  if(g){
   const t=g.times,v=g.series[0].values,top=Math.max(...v),x=i=>42+218*t[i]/t[3],y=i=>146-95*v[i]/top;
   label(150,19,g.kind==='total'?T('Total distance (m)','總路程（米）'):T('Distance from start (m)','離起點距離（米）'));
   path('M42 35V146H279');label(20,151,'0',14);label(20,56,top,14);
   if(v[3]>v[1])label(20,y(1)+5,v[1],14);
   for(let i=0;i<4;i++){
    label(x(i),166,t[i]+' s',14);
    if(i>0){
     path('M42 '+y(i)+'H'+x(i)+'V146','#526879',1.3,'4 4');
     const hot=q.first!=null?i>q.first&&i<=q.last:['movingTime','movingAverage','extraDistance','comparesegments'].includes(o)?i!==2:o==='newStop'?i===2:false;
     path('M'+x(i-1)+' '+y(i-1)+'L'+x(i)+' '+y(i),hot?'#944107':'#096456',hot?6:3);
    }
   }
   t.forEach((n,i)=>{
    svg+='<circle cx="'+x(i)+'" cy="'+y(i)+'" r="'+(q.index===i?7:4)+'" stroke="#132d46" stroke-width="2" fill="'+(q.index===i?'#ffcf66':'white')+'"/>';
    alt.push(n+' s → '+v[i]+' m');
   });
   tip=g.kind==='fromstart'?T('The line falls on the way back. The toy still travels distance.','折線下降表示正在折返，玩具仍然有走過路程。'):T('A flat line means time passes without adding distance.','水平線段表示時間過去，路程沒有增加。');
   if(o==='newStop')tip=T('This is the original graph. Replace just the flat section with a 1 s stop.','這是原圖。只把水平的一段改成停留 1 秒。');
   if(o==='comparesegments')tip=T('Compare metres per second. The steeper section is faster.','比較每秒走的米數。較陡的一段速率較高。');
  }else{
   const [d,t]=q.unit.split('/'),s=q.speed,b=q.time,v=q.distance;
   const data=[[T('Time','時間')+' ('+t+')',T('Distance','距離')+' ('+d+')'],['1',s],[b,v]];
   data.forEach(([a,b],i)=>{
    svg+='<rect x="6" y="'+(5+40*i)+'" width="288" height="38" fill="'+['#dfebf8','#e1f3ec','#ffedcd'][i]+'"/>';
    label(78,30+40*i,a);label(220,30+40*i,b);
   });
   path('M150 5V123');
   label(150,150,o==='time'?v+' ÷ ('+s+') = '+b+' '+t:o==='distance'?s+' × ('+b+') = '+v+' '+d:v+' ÷ ('+b+') = '+s+' '+q.unit);
   tip=q.convertTime||q.answerTimeUnit==='min'||q.givenTimeUnit==='min'?q.givenTime+' min = '+b+' '+t:T('The two rows have the same distance-to-time ratio.','兩行的距離與時間的比相同。');
   if(q.id==='p6-finddistance-difficult-3-r2')tip=T('The gap grows by 4 + 3 = 7 m each second.','兩人每秒相距多 4 ＋ 3 ＝ 7 米。');
   if(q.id==='p6-findtime-difficult-3-r2')tip=T('The gap closes by 7 − 4 = 3 m each second.','兩車的距離每秒縮短 7 − 4 ＝ 3 米。');
  }
  return '<figure style="margin:8px 0;background:white;color:#143852;text-align:center"><svg viewBox="0 0 300 178" style="display:block;width:100%;max-width:340px;margin:auto" role="img" aria-label="'+alt.join(' · ')+'">'+svg+'</svg><figcaption>'+tip+'</figcaption></figure>';
 };
 window.p6SeparateExample=q=>{
  const i=ids.indexOf(q.lesson);
  if(i<0)return demo(q);
  const [prompt,answer,feedback]=[
   [['How far has the toy travelled by 2 s?','第2秒時共走了多遠？'],'4',['Read the first bend at 2 s. It is 4 m high.','第2秒的轉折點高度是4米。']],
   [['What happens in the first 3 s?','最初3秒發生甚麼事？'],'away',['The distance from the start goes from 0 to 6 m.','離起點距離從0米增加至6米。']],
   [['A toy moves 24 m in 4 s. Find its speed in m/s.','玩具4秒走24米，速率是多少米／秒？'],'6',['24 ÷ 4 = 6 m/s.','24 ÷ 4 ＝ 6 米／秒。']],
   [['At 6 m/s, how far in 4 s?','以每秒6米走4秒，共走多遠？'],'24',['6 × 4 = 24 m.','6 × 4 ＝ 24 米。']],
   [['How long to travel 24 m at 6 m/s?','以每秒6米走24米需時多久？'],'4',['24 ÷ 6 = 4 s.','24 ÷ 6 ＝ 4 秒。']],
   [['Find the speed from 0 to 2 s in m/s.','求最初2秒的速率，以米／秒表示。'],'2',['4 ÷ 2 = 2 m/s.','4 ÷ 2 ＝ 2 米／秒。']]
  ][i];
  const props=q.travelFigure?{travelFigure:{...q.travelFigure,max:10,tick:5,series:[{...q.travelFigure.series[0],values:i===1?[0,6,6,0]:[0,4,4,10]}]},index:1,first:0,last:1}:{speed:'6',time:'4',distance:'24',unit:'m/s',givenTime:'4',givenTimeUnit:'s'};
  return {id:'demo-'+q.lesson,lesson:q.lesson,type:q.type,operation:q.operation,options:q.options,unitLabel:q.unitLabel,prompt,feedback,answer,...props};
 };
})();

;(()=>{
const previous=window.p6Why,demo=window.p6SeparateExample;
const lessons='barslines readchange twolines plotpoints checklines piewhole piepercent pieangle piecompare pielimits chartpurpose chartalternatives chartscales chartrepair chartclaims'.split(' ').map(s=>'p6-'+s);
const examples=[
['How many intervals link 4 consecutive days?','連續四天之間有多少個時段？',3,'Day 1 → 2 → 3 → 4 makes three gaps.','第1天到第4天之間有三段。'],
['A tank goes from 9 L to 14 L to 12 L. Find the net gain in L.','水量由9升升至14升，再降至12升。淨增加多少升？',3,'Use the endpoints. 12 − 9 = 3 L.','比較首尾。12 − 9 = 3升。'],
['At noon A is 23°C and B is 17°C. Find the gap in °C.','正午甲23°C，乙17°C。相差多少°C？',6,'Compare at noon only. 23 − 17 = 6.','只比較正午的讀數。23 − 17 = 6。'],
['Three equal gaps span 6 to 24. How big is one step?','由6至24分為三等格。每格是多少？',6,'Divide the span by the number of gaps. (24 − 6) ÷ 3 = 6.','把差除以格數。(24 − 6) ÷ 3 = 6。'],
['Table 13, plot 17. How far down should the point move in units?','表中是13，圖中是17。點應下移多少單位？',4,'Keep the time fixed. 17 − 13 = 4.','時間不變。17 − 13 = 4。'],
['Two sectors cover 65% and 12%. What percentage remains?','兩部分佔65%和12%。餘下百分之幾？',23,'100 − 65 − 12 = 23.','100 − 65 − 12 = 23。'],
['How many of 90 pupils make up 20%?','90人的20%是多少人？',18,'One fifth of 90 is 18.','90的五分之一是18。'],
['A 72° sector represents how many of 45 pupils?','72°的扇形代表45人中的多少人？',9,'72 ÷ 360 = 1/5. Divide 45 by 5.','72 ÷ 360 = 1/5。把45除以5。'],
['Compare 50% of 30 and 25% of 80. Find the gap.','比較30的50%和80的25%。相差多少？',5,'20 − 15 = 5. The smaller percentage gave more.','20 − 15 = 5。百分比較小的一組反而較多。'],
['If 40% means 12 votes, how many votes were cast?','若40%是12票，共有多少票？',30,'10% is 3 votes. Ten such parts give 30.','10%是3票，十份共30票。'],
['One vote each. Cats get 8, dogs 7. How many pupils voted?','每人一票。貓8票，狗7票。多少人投票？',15,'Count both groups once. 8 + 7 = 15.','每組只計一次。8 + 7 = 15。'],
['A symbol stands for 3 votes. How many symbols show 21 votes?','一個圖案代表3票。21票要畫多少個圖案？',7,'21 ÷ 3 = 7. Check 7 × 3 = 21.','21 ÷ 3 = 7。驗算7 × 3 = 21。'],
['A line rises 3 squares of 4°C each. Find the rise in °C.','折線上升3格，每格4°C。升了多少°C？',12,'3 × 4 = 12, whatever the axis starts at.','不論縱軸起點是多少，3 × 4 = 12。'],
['A bar from 8 to 20 is redrawn from zero. What is its new height in units if the count is 20?','棒從8畫至20。若人數為20，改從零畫起後棒高多少單位？',20,'Keep the count. 20 − 0 = 20.','人數不變。20 − 0 = 20。'],
['How many votes are needed for more than half of 26? Give the minimum.','26票中，最少多少票才過半數？',14,'Half is 13. One more makes 14.','一半是13，再加1就是14。']
];
window.p6SeparateExample=q=>{let i=lessons.indexOf(q.lesson);if(i<0)return demo(q);const [a,b,n,c,d]=examples[i];return {id:'demo-'+q.lesson,lesson:q.lesson,type:'decimal',answer:String(n),prompt:[a,b],hint:[c,d],feedback:[c,d]}};
window.p6Why=(q,T)=>{
if(!lessons.includes(q.lesson)||q.id.startsWith('demo-'))return previous(q,T);
const blue='#194968',green='#006d59',amber='#a13d12',text=(x,y,v,c=blue,s=15)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-size="'+s+'" font-weight="bold">'+v+'</text>',line=(x,y,X,Y,c=blue,w=2)=>'<line x1="'+x+'" x2="'+X+'" y1="'+y+'" y2="'+Y+'" stroke="'+c+'" stroke-width="'+w+'"/>',dot=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+c+'"/>',tr=a=>T(a[0],a[1]),sum=a=>a.reduce((x,y)=>x+y,0);
let title='',b='',cap='',f=q.lineFigure,op=q.operation;
function plot(times,values,top,tag,color,unit='min'){
 const all=f?[...f.series,...(q.sourceFigure?.series||[])].flatMap(r=>r.values):values;const X=i=>42+228*(times[i]-times[0])/(times.at(-1)-times[0]),Y=i=>top+53-31*(values[i]-Math.min(...all))/(Math.max(...all)-Math.min(...all)||1);
 b+=text(15,top+39,tag,color,13)+line(36,top+61,281,top+61);
 values.forEach((v,i)=>{if(i)b+=line(X(i-1),Y(i-1),X(i),Y(i),color,3);b+=dot(X(i),Y(i),color)+text(X(i),Y(i)-8,v,color)+text(X(i),top+78,times[i],blue,13)});
}
function bars(vals,names){
 let max=Math.max(...vals);
 vals.forEach((v,i)=>{let y=30+i*53;b+=text(61,y+5,names[i],blue,13)+line(125,y,125+127*v/max,y,green,21)+text(275,y+5,v)});
 b+=line(125,7,125,156)+text(125,173,0)
}
if(q.pieFigure){
 title=T('Original shares','原來的比例');let charts=q.pieFigure;
 charts.forEach((p,i)=>{
 let base=p.mode==='angle'?360:100,u=base===360?'°':'%',x=20,y=charts.length===1?32:8+91*i;
 b+=text(150,y+12,'AB'[i]+'  ·  '+base+u+'  ↔  '+(p.total??'?')+T(' pupils','人'));
 p.parts.forEach(({value:v,name},j)=>{let w=260*v/base,c=[green,amber,blue][j];b+=line(x,y+34,x+w,y+34,c,20);x+=w;
 let xx=150+89*(j-(p.parts.length-1)/2);
 b+=text(xx,y+61,tr(name),c,12)+text(xx,y+80,v+u+(p.total?' → '+ +(v*p.total/base).toFixed(2):''),c,14)
 })
 });cap=charts.every(p=>!p.total)?T('To find the number of pupils, you also need the group size.','要算出這部分有多少人，還要知道全組的人數。'):T('Each strip is one whole. Arrows give pupil counts.','每條代表一個整體。箭嘴指向相應人數。');
}else if(q.statsFigure){
 let d=q.statsFigure[0].data,v=d.values;
 if(d.times){title=T('Same readings · °C','同一組讀數 · °C');plot(d.times,v,12,'°C',green);b+=text(150,118,T('Time (min)','時間（分鐘）'))+text(150,155,v.at(-1)+' − '+v[0]+' = '+(v.at(-1)-v[0])+' °C',green,19);cap=T('Compare the last reading with the first.','把最後讀數與最初讀數比較。')}
 else{title=T('Pupil counts from zero','從零起計的人數');bars(v,d.labels.map(tr));cap=op==='repair-key'?v.map(x=>x+' ÷ 2 = '+x/2).join('   ·   '):v.join(' + ')+' = '+sum(v)+T(' pupils','人')}
}else if(f){
 let s=q.sourceFigure||f,rows=s.series;
 title=q.sourceFigure?T('Plot → table · °C','圖中讀數 → 表中讀數 · °C'):T('Readings · °C','讀數 · °C');
 if(q.sourceFigure){plot(f.times,f.series[0].values,2,'×',amber);plot(s.times,rows[0].values,94,'✓',green)}
 else{rows.forEach((r,i)=>plot(s.times,r.values,2+i*92,'AB'[i],i?amber:green));
 if(rows.length===1){let v=rows[0].values;b+=text(150,116,T('Change each minute','每分鐘的變化'));v.slice(1).forEach((z,i)=>{let n=z-v[i];b+=text(50+100*i,153,(n>0?'+':'')+n+'°C',n<0?amber:green,18)})}}
 cap=T('Time in minutes. Compare the numbers at each dot.','時間以分鐘計。比較各點標出的數值。')
}
else{
 let id=q.id.replace(/^p6-/,'').replace(/-r2$/,'');
 let scale={
 'plotpoints-easy-1':[0,5,10,15],'plotpoints-easy-3':[0,2,4,6],
 'plotpoints-normal-1':[0,5,10,15,20,25,30],'plotpoints-normal-2':[0,2,4,6],'plotpoints-normal-3':[10,15,20,25,30],
 'plotpoints-difficult-1':[0,2,5,7],'plotpoints-difficult-2':[0,5,10,15,20],'lgcheck-7':[0,2.5,5,7.5],'lgcheck-8':[1,3,7]
 }[id];
 if(scale){title=T('Space marks by value','按數值間距標記');lineScale();
 function lineScale(){let x=v=>24+(v-scale[0])*252/(scale.at(-1)-scale[0]);b=line(24,86,276,86);
 scale.forEach((v,i)=>{let a=x(v);b+=line(a,74,a,98)+text(a,122,v);if(i)b+=text((a+x(scale[i-1]))/2,55,'+'+(v-scale[i-1]),green,13)})}
 if(id==='plotpoints-normal-2'||id==='plotpoints-difficult-1')cap=scale.map(n=>n*(scale.length===4&&scale[2]===4?1.5:2)).join(' → ')+' cm';
 }else if(id==='barslines-normal-2'){title=T('Pupils by meal','各餐點的人數');bars([12,18,9],[T('Rice','飯'),T('Noodles','麵'),T('Bread','麵包')])}
 else if(id==='plotpoints-difficult-3'||id==='barslines-difficult-3'){
 let plant=id.startsWith('bars');title=plant?T('Average growth · cm/day','平均生長量 · 厘米／天'):T('Rise in °C','上升度數 · °C');bars(plant?[1,2]:[8,10],plant?['A  4 ÷ 4','B  4 ÷ 2']:['X  4 × 2','Y  2 × 5'])
 }else{
 let [x,y,unit]=({
 'barslines-normal-1':[[1,2,3,4,5,6],[6,9,7,5,7,11],T('Example · weeks','例子 · 星期')],
 'barslines-normal-3':[[9,10,11],[30,20,25],T('Hour · litres','時刻 · 升')],
 'barslines-difficult-1':[[10,12],[8,16],T('Hour · buses','時刻 · 巴士數量')],
 'barslines-difficult-2':[[1,2,3],[15,25,20],T('Day · umbrellas','天 · 雨傘數量')],
 'barslines-easy-2':[[1,2],[3,6],T('Example · Mon → Tue','例子 · 星期一至二')],
 'barslines-easy-3':[[1,2],[5,5],T('Example · equal values','例子 · 相同數值')],
 'plotpoints-easy-2':[[1,2,3,4,5,6],[2,3,5,6,8,9],T('Plant height (cm) over six days','六天內的植物高度（厘米）')],
 'plotpoints-together-2':[[1,2,3],[3,5,6],T('Example · Daily height (cm)','例子 · 每天的高度（厘米）')],
 'lgcheck-2':[[9,11],[6,10],T('Example · hours','例子 · 時刻')]
 })[id]||[[0,1,2,3],[2,6,4,8],T('Example · time →','例子 · 時間 →')];
 title=unit;const heightExample=['plotpoints-together-2','plotpoints-easy-2'].includes(id);plot(x,y,15,heightExample?T('cm','厘米'):'A',green);if(heightExample)cap=T('Read the day along the bottom. The vertical axis gives height in centimetres.','橫軸表示第幾天，縱軸表示高度，單位是厘米。');
 if(id==='checklines-easy-3'){title=T('Example · Missing reading','例子 · 缺少讀數');b=[2,6,'?',8].map((v,i)=>text(45+70*i,50,v,i===2?amber:blue,19)+text(45+70*i,76,T('Day '+(i+1),'第'+(i+1)+'天'),blue,13)).join('')+text(150,124,T('Missing ≠ zero','缺少讀數 ≠ 零'),amber);cap=T('Day 3 has no reading. Check the record before joining the dots.','第 3 天沒有讀數。連線前，先核對紀錄。')}else if(id==='checklines-easy-2')plot(x,[6,4,7,3],96,'B',amber);
 else if(['barslines-difficult-1','lgcheck-2','checklines-easy-3'].includes(id))b+=text(150,145,T('Between dots ≠ observed','兩點之間並非實測數值'),amber);
 else b+=text(150,145,y.join('  →  '),blue,16)
 }
}
return '<figure style="margin:10px 0;text-align:center;background:white;color:#15364e"><b>'+title+'</b><svg role="img" aria-label="'+title+' '+cap+'" viewBox="0 0 300 184" style="display:block;width:100%;max-width:360px;margin:auto">'+b+'</svg><figcaption>'+cap+'</figcaption></figure>';
};
})();
