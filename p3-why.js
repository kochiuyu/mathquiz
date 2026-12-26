(() => {
'use strict';
function parallel(q,T,answer){
 const v=q.quadVisual;
 if(!v||!['lines','gridLines'].includes(v.kind))return '';
 let body='',caption='',alt='',heading='',intersects=false,height=222;
 const ink='#204566',mark='#a44313',green='#087358';
 function line(a,b,color=ink,w=3,dash=''){
 body+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+color+'" stroke-width="'+w+'" stroke-dasharray="'+(dash||'none')+'"/>';
 }
 if(v.kind==='gridLines'){
 const pair=[];
 const selected=q.options.find(o=>o[0]===answer)?.[1][0].match(/[A-D]/g)||[];
 const wrong=answer!==q.answer && selected.length===2;
 v.steps.forEach((d,i)=>{
 const y=32+i*52,match=v.steps.indexOf(d)!==v.steps.lastIndexOf(d);
 if(match)pair.push('ABCD'[i]);
 const c=match?green:ink;
 if(wrong && selected.includes('ABCD'[i]))body+='<rect x="3" y="'+(y-14)+'" width="25" height="27" rx="4" fill="none" stroke="'+mark+'" stroke-width="2"/>';
 body+='<text x="9" y="'+(y+5)+'" fill="'+c+'">'+'ABCD'[i]+'</text>';
 for(let j=0;j<=6;j++)line([36+j*11,y-22],[36+j*11,y+22],'#d5e1df',1);
 for(let j=-2;j<=2;j++)line([36,y+j*11],[102,y+j*11],'#d5e1df',1);
 line([36,y],[102,y+d*11],c,match?4:2);
 if(d){line([36,y],[102,y],mark,1.6,'4 3');line([102,y],[102,y+d*11],mark,2)}
 body+='<text x="117" y="'+(y+5)+'" fill="'+c+'">'+T('Right 6','向右 6 格')+' · '+(d===0?T('level','水平'):T(d>0?'down ':'up ',d>0?'向下 ':'向上 ')+Math.abs(d))+'</text>';
 });
 caption=pair.join(T(' and ',' 和 '))+T(' move the same way over six squares. They are parallel.',' 向右走六格時，上下變化相同，所以平行。');
 if(wrong){
  height=364;
  // Translate the chosen segments to one origin without changing their slopes.
  const steps=selected.map(letter=>v.steps['ABCD'.indexOf(letter)]);
  const [a,b]=steps;
  const reason=a*b===0?T('One stays level while the other slopes.','一條水平，另一條傾斜。'):
   a*b<0?T('One goes up and the other goes down.','一條向上，另一條向下。'):
   T('Both slope the same way, but one is steeper.','兩條線傾斜的方向相同，但其中一條較斜。');
  const choice=selected.join(T(' and ',' 和 '));
  caption=T('Start ','把 ')+choice+T(' at the same dot. After six squares to the right, their ends are ',' 的起點移到同一個黑點。向右走六格後，兩個終點上下相差 ')+Math.abs(a-b)+T(Math.abs(a-b)===1?' square apart. ':' squares apart. ',' 格。')+reason+' '+caption;
  body+='<g data-choice="'+selected.join('')+'"><text x="150" y="241" text-anchor="middle" fill="'+ink+'">'+T('Your pair · same start','你選的兩線・同一起點')+'</text>';
  for(let j=0;j<=6;j++)line([66+j*24,254],[66+j*24,350],'#d5e1df',1);
  for(let j=-2;j<=2;j++)line([66,302+j*24],[210,302+j*24],'#d5e1df',1);
  steps.forEach((step,i)=>{
   const y=302+step*24;
   line([66,302],[210,y],i?mark:ink,3,i?'7 4':'');
   body+='<circle cx="210" cy="'+y+'" r="4" fill="'+(i?mark:ink)+'"/><text x="220" y="'+(y+6)+'" fill="'+ink+'">'+selected[i]+'</text>';
  });
  body+='<circle cx="66" cy="302" r="5" fill="#111"/></g>';
 }
 alt=T('Over six squares to the right: ','向右走六格時，')+(wrong?T('Your choice was ','你選了 ')+selected.join(T(' and ',' 和 '))+'. ':'')+v.steps.map((d,i)=>'ABCD'[i]+' '+(d===0?T('level','水平'):T(d>0?'down ':'up ',d>0?'向下 ':'向上 ')+Math.abs(d))).join(', ');
 }else{
 const [[a,b],[c,d]]=v.points;
 const add=(p,u,t)=>p.map((x,i)=>x+t*u[i]),sub=(a,b)=>add(a,b,-1),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
 const u=sub(b,a),w=sub(d,c),det=cross(u,w);
 const hit=det?add(a,u,cross(sub(c,a),w)/det):null;
 const ends=[[a,u],[c,w]].map(([p,r])=>{
 const t=hit?dot(sub(hit,p),r)/dot(r,r):1;
 return [add(p,r,Math.min(-.08,t-.075)),add(p,r,Math.max(.48,t+.075))];
 });
 const xs=ends.flat().map(p=>p[0]),ys=ends.flat().map(p=>p[1]);
 const dx=Math.max(...xs)-Math.min(...xs),dy=Math.max(...ys)-Math.min(...ys),s=Math.min(260/(dx||1),150/(dy||1));
 const map=([x,y])=>[150+s*(x-Math.min(...xs)-dx/2),95+s*(y-Math.min(...ys)-dy/2)];
 ends.forEach(([p,r],i)=>{line(map(p),map(r),ink,2,'5 4');const start=i?c:a;line(map(start),map(add(start,i?w:u,.42)),ink,4)});
 if(hit){
 intersects=true;
 const [x,y]=map(hit);
 const solid=[a,c,add(a,u,.42),add(c,w,.42)].map(p=>map(p)[0]);
 const side=x<Math.min(...solid)?-1:x>Math.max(...solid)?1:0;
 heading=side<0?T('Meet on the left','在左方相交'):side>0?T('Meet on the right','在右方相交'):T('Lines meet','兩線相交');
 alt=heading+T('. Two short strokes extend to the circled crossing.','。兩條短線延長後在圓圈處相交。');
 body+='<circle cx="'+x+'" cy="'+y+'" r="7" fill="none" stroke="'+mark+'" stroke-width="3"/>';
 caption=T('Follow the dashed extensions. The lines meet at the ring, so they are not parallel.','沿虛線延長，兩條直線在圓圈處相交，所以不平行。');
 }else{
 heading=T('Parallel · Equal gaps','平行線・垂直距離相等');
 alt=T('Two equal gaps measured at right angles, one near each end. The lines never meet.','在兩端附近量得的垂直距離相等，兩條直線永不相交。');
 for(const t of [.24,.76]){
 const pt=add(a,u,t),foot=add(c,w,dot(sub(pt,c),w)/dot(w,w)),p=map(pt),r=map(foot);
 const unit=v=>v.map(x=>x/Math.hypot(...v)),e=unit(u),n=unit(sub(r,p)),mid=add(p,sub(r,p),.5);
 line(p,r,green,2);line(add(mid,e,-5),add(mid,e,5),green,2);
 for(const [corner,dir] of [[p,1],[r,-1]]){
  const k=add(add(corner,e,8),n,dir*8);
  line(add(corner,e,8),k,green,2);line(k,add(corner,n,dir*8),green,2);
 }
 }
 caption=T('The little squares mark right angles. The two marked gaps are equal and the lines stay the same distance apart.','小方角表示直角。兩段有記號的垂直距離相等，兩條直線一直保持相同距離。');
 }
 }
 if(heading){
  if(answer!=null&&answer!==q.answer){
   const picked=q.options?.find(o=>o[0]===answer)?.[1][0];
   if(picked==='Never meet'||picked==='Yes')caption=T('Short strokes can look separate. ','短線看來沒有接觸。')+caption;
   else if(picked?.startsWith('Meet on')&&intersects)caption=T('On the side you chose, the gap gets wider. ','在你選的一方，兩線的距離越來越大。')+caption;
   else if(!intersects)caption=T('Extend both ways. The lines never meet. ','向兩方延長，兩線都不會相交。')+caption;
  }
  body='<text x="150" y="23" text-anchor="middle" font-weight="bold" fill="'+ink+'">'+heading+'</text><g transform="translate(0 32)">'+body+'</g>';
 }
 return '<figure class="p3-why" style="margin:10px 0"><svg style="display:block;width:100%;max-width:340px;margin:auto;background:white;border-radius:12px;font-size:18px" viewBox="0 0 300 '+height+'" role="img" aria-label="'+alt+'">'+body+'</svg><figcaption>'+caption+'</figcaption></figure>';
};

function construction(q,T){
 if(q.lesson!=='p3-makeparallels')return '';
 const navy='#204566',rust='#a44313',green='#087358';
 let body='',caption='',alt='';
 const path=(d,c=navy,w=3,dash='none',fill='none')=>{
  body+='<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" fill="'+fill+'"/>';
 };
 const label=(x,y,s,c=navy)=>{body+='<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="middle">'+s+'</text>'};
 const pin=(x,y)=>{body+='<circle cx="'+x+'" cy="'+y+'" r="5" stroke="'+navy+'" stroke-width="2" fill="white"/>'};
 const cm=T(' cm',' 厘米');
 if(q.quadVisual?.kind==='tracks'){
  const {start,end}=q.quadVisual;
  const y=160-start*18,z=160-end*18,sign=Math.sign(y-z);
  path('M40 160H212');
  path('M52 '+y+'V160 M188 '+y+'V160 M52 150h10v10 M188 150h-10v10',green,2);
  path('M52 '+y+'L188 '+z,rust,3,'6 4');
  path('M52 '+y+'H188',navy,4);
  path('M188 '+z+'V'+y+'m-7 '+(-10*sign)+'l7 '+(10*sign)+'l7 '+(-10*sign),rust,3);
  pin(52,y);pin(188,z);
  label(89,167-9*start,start+cm,green);
  label(237,z+6,end+cm,rust);label(237,y+6,start+cm,green);
  const move=T(y>z?'Down ':'Up ',y>z?'向下移 ':'向上移 ')+Math.abs(end-start)+cm;
  label(98,20,move,rust);
  caption=T('Move the dotted track’s right end along the arrow. Both gaps now measure ','沿箭嘴移動虛線路軌的右端，兩邊的距離便同樣是 ')+start+cm+T('.','。');
  alt=T('Right end: ','右端：')+end+cm+' → '+start+cm+' ('+move+')';
 }else switch(q.id){
 case 'p3-makeparallels-normal-3-g2':
  for(let i=0;i<=10;i++)path('M'+(30+24*i)+' 18v144','#bdcfdb',1);
  for(let i=0;i<=6;i++)path('M30 '+(18+i*24)+'h240','#bdcfdb',1);
  path('M78 162V18 M174 162V18',navy,4);
  path('M165 31l9 -13 9 13',rust);
  path('M78 54H174 M78 126H174 M126 48v12 M126 120v12 M78 44h10v10 M78 116h10v10',green,2);
  caption=T('Count across at two heights. Both gaps are four squares.','在兩個不同高度橫向數一數，兩處都相隔四格。');
  alt=T('Two vertical posts on grid lines. An arrow points straight up.','兩條直柱沿方格的直線排列，箭嘴垂直向上。');break;
 case 'p3-makeparallels-normal-2-g2':
  path('M20 146H280 M44 38H256');
  path('M44 38V146 M256 38V146 M44 136h10v10 M256 136h-10v10 M38 92h12 M250 92h12',green,2);
  pin(44,38);pin(256,38);
  for(const x of [88,212])label(x,97,3+cm,green);
  caption=T('Join the two marks at the same height.','把兩個高度相同的記號連起來。');
  alt=T('Two dots, each 3 cm above a horizontal edge.','兩點都在水平邊上方 3 厘米。');break;
 case 'p3-makeparallels-easy-1':
  path('M24 15H276V164H24Z',navy,2,'none','#f7f1de');
  path('M50 35Q150 104 250 35',rust,3,'5 4');
  for(const y of [35,102,140]){if(y!==35)path('M50 '+y+'H250');pin(50,y);pin(250,y)}
  label(150,44,T('Loose','鬆弛'),rust);label(150,127,T('Taut','拉緊'));
  caption=T('Only the two tight strings form straight lines.','只有下方兩條拉緊的繩才是直線。');
  alt=T('A sagging string above two straight strings pinned at both ends.','上方的繩彎曲，下方兩條繩拉直，兩端用釘固定。');break;
 case 'p3-makeparallels-easy-3':
 case 'p3-makeparallels-together-2':
 case 'p3-qcheck-3':{
  const points=q.id.endsWith('easy-3')?[[[0,0],[10,1]],[[0,5],[10,-2]]]:[[[0,0],[10,-2]],[[0,4],[10,2]]];
  return parallel({quadVisual:{kind:'lines',points}},T).replace('<figcaption>','<figcaption>'+T('Example: ','例子：'));
 }
 case 'p3-makeparallels-together-1':
 case 'p3-makeparallels-easy-2':
 case 'p3-makeparallels-normal-1-g2':
 case 'p3-qcheck-4':
  path('M26 18H58V166H26Z',navy,2,'none','#f7e9bd');
  for(let i=0;i<=16;i++)path('M58 '+(26+i*8)+'h-10',navy,1);
  for(const y of [76,154]){
   path('M58 '+y+'v-54l120 54Z',green,2,'none','#daf1ec');
   path('M58 '+(y-10)+'h10v10',green,2);path('M58 '+y+'H275');
  }
  path('M197 146V84m-8 12 8 -12 8 12',rust);
  label(241,121,T('Slide','滑動'),rust);
  caption=T('Keep the ruler on the left still. Slide the set square up along its edge.','固定左邊的直尺，沿尺邊向上滑動三角尺。');
  alt=T('Two positions of the same set square against one vertical guide, with parallel drawing edges.','同一把三角尺靠着垂直的直尺，滑動前後的畫線邊互相平行。');break;
 default:return '';
 }
 return '<figure class="p3-why" style="margin:10px 0"><svg role="img" aria-label="'+alt+'" viewBox="0 0 300 180" style="display:block;width:100%;max-width:340px;margin:auto;background:white;border-radius:12px;font-size:18px">'+body+'</svg><figcaption>'+caption+'</figcaption></figure>';
}

function quadrilateral(q,T){
 const v=q.quadVisual;
 if(v?.kind!=='shape')return '';
 const points=v.points, labels=['AB','BC','CD','DA'];
 const diff=([x,y],[u,v])=>[x-u,y-v],dot=([x,y],[u,v])=>x*u+y*v;
 const unit=p=>p.map(x=>x/Math.hypot(...p));
 const sides=points.map((p,i)=>diff(points[(i+1)%4],p));
 const pairs=[0,1].map(i=>sides[i][0]*sides[i+2][1]===sides[i][1]*sides[i+2][0]);
 const right=sides.map((p,i)=>dot(p,sides[(i+3)%4])===0);
 const count=pairs.filter(Boolean).length;
 const bounds=[0,1].map(i=>points.map(p=>p[i])).map(a=>[Math.min(...a),Math.max(...a)]);
 const s=Math.min(...bounds.map(([a,b],i)=>(i?144:226)/(b-a)));
 const xy=points.map(p=>p.map((x,i)=>(i?106:150)+s*(x-(bounds[i][0]+bounds[i][1])/2)));
 const center=xy.reduce((c,p)=>c.map((x,i)=>x+p[i]/4),[0,0]);
 let svg='<polygon points="'+xy.join(' ')+'" fill="#f1f7fa" stroke="#203e58" stroke-width="3"/>';
 const path=(d,color='#91400e',w=2)=>{svg+='<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-linejoin="round"/>'};
 xy.forEach(([x,y],i)=>{
  const [a,b]=unit(diff([x,y],center));
  svg+='<text x="'+(x+18*a)+'" y="'+(y+18*b+6)+'" text-anchor="middle" fill="#17334e" font-weight="bold" font-size="19">'+'ABCD'[i]+'</text>';
  if(right[i]){
   const [u,v]=unit(sides[i]),[r,t]=unit(sides[(i+3)%4]);
   path('M'+[x+9*u,y+9*v]+'l'+[-9*r,-9*t]+'l'+[-9*u,-9*v]);
  }
  if(!pairs[i%2])return;
  const [X,Y]=xy[(i+1)%4], [dx,dy]=unit(sides[i%2]);
  const color=i%2?'#934211':'#006752';
  path('M'+[x,y]+'L'+[X,Y],color,4);
  const at=(m,n)=>[(x+X)/2+dx*m-dy*n,(y+Y)/2+dy*m+dx*n];
  for(const k of (i%2?[-4,4]:[0])){
   path(v.given?'M'+at(k,-7)+'L'+at(k,7):'M'+at(k-4,-7)+'L'+at(k+3,0)+'L'+at(k-4,7),color,3);
  }
 });
 const signs=pairs.map((ok,i)=>labels[i]+(ok?' ∥ ':' ∦ ')+labels[i+2]).join('     ');
 const alt=pairs.map((ok,i)=>labels[i]+(ok?T(' is parallel to ',' 平行於 '):T(' is not parallel to ',' 不平行於 '))+labels[i+2]).join(', ');
 let caption=count===0?T('Neither pair of opposite sides is parallel.','兩組對邊都不平行。'):count===1?T('Only the sides with matching arrows are parallel. They are the two bases.','只有標有相同箭頭的兩邊平行，它們是梯形的兩底。'):T('Match the arrows. Both pairs of opposite sides are parallel.','看相同的箭頭。兩組對邊分別平行。');
 if(right.every(Boolean))caption+=T(' All four corners are right angles.','四個角都是直角。');
 if(v.given)caption=T('Matching ticks show equal lengths. Drawing not to scale.','相同刻痕表示長度相等。圖形不按比例繪畫。');
 const key=v.given?'AB = CD = '+v.given.AB+T(' cm',' 厘米')+'<br>BC = DA = '+v.given.BC:signs;
 return '<figure class="p3-why" style="margin:10px 0"><svg viewBox="0 0 300 212" style="display:block;width:100%;max-width:340px;margin:auto;background:white;border-radius:12px" role="img" aria-label="'+alt+'">'+svg+'</svg><div style="text-align:center;font-size:1rem;font-weight:bold;white-space:pre-wrap">'+key+(v.given?T(' (cm)','（厘米）'):'')+'</div><figcaption>'+caption+'</figcaption></figure>';
}

function diagram(body,alt,caption,h=190){
 return '<figure class="p3-why" style="margin:10px 0"><svg role="img" aria-label="'+alt+'" viewBox="0 0 300 '+h+'" style="display:block;width:100%;max-width:340px;margin:auto;background:white;border-radius:12px;font:19px system-ui;fill:#17334e;text-anchor:middle">'+body+'</svg><figcaption>'+caption+'</figcaption></figure>';
}
function extraQuad(q,T){
 const id=q.id;
 if(id.startsWith('p3-parallelogramproperties-difficult-')){
  const [total,a]=q.prompt[0].match(/\d+/g).map(Number), b=total/2-a;
  let x=20,body='<text x="150" y="26">'+total+T(' cm',' 厘米')+'</text><path d="M20 47v-9h260v9" fill="none" stroke="#204566" stroke-width="2"/>';
  [a,b,a,b].forEach((n,i)=>{
   const w=260*n/total;
   body+='<rect x="'+x+'" y="56" width="'+w+'" height="40" fill="'+(i%2?'#faebcc':'#dbf1ef')+'" stroke="#204566" stroke-width="2"/><text x="'+(x+w/2)+'" y="83">'+n+'</text>';
   x+=w;
  });
  body+='<text x="150" y="128">'+total+' − '+a+' − '+a+' = '+2*b+'</text><text x="150" y="159">'+2*b+' ÷ 2 = '+b+T(' cm',' 厘米')+'</text>';
  return diagram(body,T('Ribbon in four parts, in cm: ','絲帶分為四段，長度（厘米）：')+[a,b,a,b].join(', '),T('Unwrap the ribbon. Opposite sides use equal lengths.','把絲帶攤開。每組對邊所用的長度相等。'),175);
 }
 if(id==='p3-constructquads-difficult-1-g2'){
  let grid='';
  for(let i=0;i<9;i++)grid+='M'+(30+i*30)+' 25v120 ';
  for(let i=0;i<5;i++)grid+='M30 '+(25+i*30)+'h240 ';
  return diagram('<path d="'+grid+'" stroke="#b8c8d4"/><path d="M90 25H240L180 145H30Z" stroke="#204566" stroke-width="3" fill="none"/><path d="M90 25H240l-12 -8m12 8l-12 8M30 145H180l-12 -8m12 8l-12 8" stroke="#a44313" stroke-width="4" fill="none"/><text x="74" y="21">A</text><text x="258" y="21">B</text><text x="193" y="168">C</text><text x="22" y="168">D</text>',T('Both arrows point five squares right.','兩支箭嘴都向右指五格。'),T('Copy A → B. From D, count five squares right to C.','照着 A → B，從 D 向右數五格到 C。'));
 }
 if(id==='p3-constructquads-difficult-2-g2'){
  return diagram('<path d="M54 150V40H164V150" stroke="#934211" stroke-dasharray="5 4" stroke-width="3" fill="none"/><path d="M54 150L114 40H224L164 150Z" stroke="#204566" stroke-width="4" fill="none"/><path d="M54 20h60l-10 -7m10 7l-10 7M164 20h60l-10 -7m10 7l-10 7" stroke="#934211" stroke-width="3" fill="none"/>',T('Dashed square and the new sloping sides share a base.','虛線正方形和新圖形共用同一底邊。'),T('Slide both top corners equally far to the right. Leave the bottom corners still.','上面兩個頂點向右移相同距離，下面兩個頂點不動。'),170);
 }
 if(!id.startsWith('p3-inclusivenames-'))return '';
 const p={
 'normal-1-g2':[[0,0],[4,0],[4,4],[0,4]],
 'normal-2-g2':[[0,0],[7,0],[7,4],[0,4]],
 'normal-3-g2':[[1,0],[5,0],[7,4],[0,4]],
 'difficult-1-g2':[[2,0],[7,0],[5,4],[0,4]],
 'difficult-2-g2':[[3,0],[6,3],[3,6],[0,3]],
 'difficult-3-g2':[[0,0],[5,1],[6,5],[1,4]]
 }[id.slice('p3-inclusivenames-'.length)];
 return p?quadrilateral({quadVisual:{kind:'shape',points:p}},T).replace('<figcaption>','<figcaption>'+T('Example: ','例子：')):'';
}



function quadReview(q,T,answer){
 const model=parallel(q,T,answer)||construction(q,T)||quadrilateral(q,T)||extraQuad(q,T);
 const v=q.quadVisual,id=q.id;
 if(!model||v?.kind==='gridLines'||String(answer)===String(q.answer))return model;
 const opt=k=>q.options?.find(o=>o[0]===k);
 if(q.kind==='opposite'){
  const {AB,BC}=v.given;
  if(![AB,BC,AB+BC].map(String).includes(String(answer)))return model;
 }else if(!opt(answer))return model;
 const label=k=>q.kind==='opposite'?String(k):T(...opt(k)[1]).replace(/&/g,'&amp;').replace(/</g,'&lt;');
 let a=label(answer),b=label(q.answer),tip='',extra='';
 const bar=(x,max)=>'<span aria-hidden="true" style="display:block;height:10px;margin:5px 0;background:currentColor;width:'+95*x/max+'%"></span>';
 const measure=(x,y)=>{
  const max=Math.max(x,y,1);
  a+=' cm'+bar(x,max);b+=' cm'+bar(y,max);
 };
 if(v?.given){
  const da=q.prompt[0].includes('DA');
  measure(+a,+b);
  tip=(da?'DA = BC':'CD = AB')+' = '+(da?v.given.BC:v.given.AB)+' cm. '+T('Match opposite sides, skipping the neighbour.','隔一條邊，找出對邊。');
 }else if(v?.kind==='tracks'){
  measure(+a,+b);
  tip=T('Find the change in the gap. ','求兩個距離的差。')+Math.max(v.start,v.end)+' − '+Math.min(v.start,v.end)+' = '+Math.abs(v.start-v.end)+' cm';
 }else if(id.startsWith('p3-parallelogramproperties-difficult')){
  const [total,n]=q.prompt[0].match(/\d+/g).map(Number),x=+a,y=+b;
  const max=2*(n+Math.max(x,y));
  const tape=t=>'<span aria-hidden="true" style="display:flex;margin:5px 0;height:14px">'+[n,t,n,t].map((z,i)=>'<span style="background:'+(i%2?'currentColor':'#344963')+';box-sizing:border-box;border-right:1px solid white;width:'+z*100/max+'%"></span>').join('')+'</span>'+[n,t,n,t].join(' + ')+' = '+2*(n+t)+' cm';
  a+=' cm'+tape(x);b+=' cm'+tape(y);
  tip=T('Match the '+total+' cm ribbon. Count each length twice.','核對 '+total+' 厘米的絲帶總長。每種邊長都要計兩次。');
 }else if(v?.kind==='shape'){
  const e=v.points.map(([x,y],i)=>[v.points[(i+1)%4][0]-x,v.points[(i+1)%4][1]-y]);
  const same=[0,1].map(i=>e[i][0]*e[i+2][1]===e[i][1]*e[i+2][0]);
  const n=same.filter(Boolean).length;
  extra=same.map((ok,i)=>'<span style="display:block;margin-top:4px">'+(i?'BC':'AB')+(ok?' ∥ ':' ∦ ')+(i?'DA':'CD')+' · '+(ok?T('Parallel','平行'):T('Not parallel','不平行'))+'</span>').join('');
  if(q.kind==='pairs')tip=T('Count the parallel rows. ','數出平行的組數。')+same.map(Number).join(' + ')+' = '+n;
  else if(q.lesson==='p3-trapeziumbases')tip=T('A trapezium has exactly one parallel pair. Those sides are its bases.','梯形只有一組對邊平行，這兩邊就是底。');
  else if(id.startsWith('p3-constructquads-normal'))tip=n===2?T('Keep AB parallel to CD. Tilt BC or DA so the second pair stops being parallel.','保持 AB 和 CD 平行。改變 BC 或 DA 的方向，使這兩邊不再平行。'):T('Change only the non-parallel pair.','只改動不平行的那一組對邊。');
  else if(q.prompt[0].includes('NO right')){
   const count=e.filter(([x,y],i)=>x*e[(i+1)%4][0]+y*e[(i+1)%4][1]===0).length;
   extra+='<br>'+T('Right angles · ','直角數目 · ')+count;
   tip=T('Check both conditions. Two parallel pairs and zero right angles.','核對兩個條件。兩組對邊平行，而且沒有直角。');
  }else tip=q.prompt[0].includes('trapezium')?T('Keep only shapes with one parallel pair.','只選有一組對邊平行的圖形。'):T('Check both opposite pairs, even on a tilted card.','即使圖形傾斜，也要核對兩組對邊。');
 }else if(v?.kind==='lines'){
  const turns=v.points.map(([[x,y],[u,w]])=>w-y);
  extra=turns.map((z,i)=>'<span style="display:block">'+(i+1)+' · → 10 '+(z>0?'↓':z<0?'↑':'·')+' '+Math.abs(z)+'</span>').join('');
  tip=turns[0]===turns[1]?T('Both lines move the same way over 10 steps.','向右走 10 步，兩條線的升降相同。'):T('The directions differ. Follow the dashed extensions to the crossing.','方向不同。沿虛線延長，找出交點。');
 }else if(q.lesson==='p3-inclusivenames'){
  tip=id.includes('difficult-1')?T('Find a card with two parallel pairs but no square corner.','找有兩組對邊平行而沒有直角的圖形。'):T('Count opposite parallel pairs. Two make a parallelogram, exactly one makes a trapezium.','數平行的對邊。兩組是平行四邊形，只有一組是梯形。');
 }else if(q.lesson==='p3-makeparallels'){
  tip=q.args?.[0]==='fresh2'?T('Watch the actual drawing and record each step.','觀察實際繪畫過程，記錄每一步。'):T('Trace both directions. Check the perpendicular gap twice.','沿兩條線比較方向，再在兩處量度垂直距離。');
 }else tip=id.includes('difficult-1')?T('Copy the arrow from A to B, starting at D.','從 D 出發，照着 A 到 B 的箭嘴走。'):T('Keep both pairs parallel. Change the corner angle.','保持兩組對邊平行，改變角的大小。');
 const card=(own,body)=>'<span style="display:block;margin:6px 0;padding:6px;background:white;border-radius:6px;overflow-wrap:anywhere;border:2px '+(own?'dashed #923711;color:#823210':'solid #00634b;color:#005943')+'"><strong>'+(own?T('Your answer','你的答案'):T('Check','核對'))+'</strong> · '+body+'</span>';
 return model.replace('</figcaption>','<span class="p3-quad-retry" style="display:block">'+card(true,a)+card(false,b+extra)+tip+'</span></figcaption>');
}
function triangleReview(q,T,answer){
 const model=triangle(q,T);
 if(!model||answer===q.answer)return model;
 const choice=q.options.find(o=>o[0]===answer);
 if(!choice)return model;
 const id=q.id,correct=q.options.find(o=>o[0]===q.answer);
 const label=o=>T(...o[1]).replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const card=(own,body)=>'<span style="display:block;margin:6px 0;padding:6px;background:white;border-radius:6px;overflow-wrap:anywhere;border:2px '+(own?'dashed #923711;color:#823210':'solid #00634b;color:#005943')+'"><strong>'+(own?T('Your answer','你的答案'):T('Check','核對'))+'</strong> · '+body+'</span>';
 const nums=q.prompt[0].match(/\d+/g)?.map(Number)||[];
 const part=id.split('-').slice(1,-1).join('-');
 let mine=label(choice),goal=label(correct),tip='';
 let commonScale=0;
 const lengths=(arr,join)=>{
  const [a,b,c]=[...arr].sort((x,y)=>x-y);
  const bar=(n,color)=>'<span style="display:inline-block;box-sizing:border-box;vertical-align:middle;height:10px;border-right:2px solid white;background:'+color+';width:'+95*n/Math.max(commonScale,c,join?a+b:c)+'%"></span>';
  const line=bars=>'<span aria-hidden="true" style="display:block;line-height:15px">'+bars+'</span>';
  if(!join)return '<br>'+arr.join(' · ')+' cm'+arr.map(n=>line(bar(n,'currentColor'))).join('');
  return '<br>'+a+' + '+b+(a+b>c?' &gt; ':a+b<c?' &lt; ':' = ')+c+line(bar(a,'currentColor')+bar(b,'#354967'))+line(bar(c,'#354967'));
 };
 if(q.lesson==='p3-trianglefeasibility'||part==='maketriangles-difficult-3'){
  const data=o=>{
   const x=parseInt(o[1][0],10);
   if(q.kind==='feasible')return q.args;
   if(id.includes('normal'))return [...nums,x];
   if(part==='maketriangles-difficult-3')return {a:[2,3,6],b:[2,2,5],c:[2,3,4]}[o[0]];
   if(part==='trianglefeasibility-difficult-2')return [3,6,10-x];
   if(part==='trianglefeasibility-difficult-3')return [4,7,o[0]==='a'?3:o[0]==='c'?11:10];
   return [4,5,9];
  };
  commonScale=Math.max(...[choice,correct].map(o=>{const [a,b,c]=data(o).slice().sort((x,y)=>x-y);return Math.max(a+b,c)}));
  if(!q.kind&&part!=='trianglefeasibility-difficult-1')mine+=lengths(data(choice),true);
  goal+=lengths(data(correct),true);
  tip=part==='trianglefeasibility-difficult-2'?T('Try the smallest cut first. A flat line cannot close.','先試剪去最少的長度。排成直線就不能圍成三角形。'):part==='trianglefeasibility-difficult-3'?T('Both 3 and 11 give a straight line. Keep only 4 and 10.','選 3 或 11 都會排成直線，只保留 4 和 10。'):T('Compare the ends. The two short strips together must reach past the longest.','比較右端。兩條短紙條合起來要比最長的一條長。');
  if(part==='trianglefeasibility-difficult-2'&&answer==='c')tip=T('Cutting 3 works, but cutting just 2 already works. Try 1 first.','剪去 3 厘米可以圍成，但只剪去 2 厘米已足夠。先試剪去 1 厘米。');
 }else if(part.startsWith('trianglesides-difficult')||part==='maketriangles-difficult-2'){
  const data=o=>q.lesson==='p3-trianglesides'?[...nums.slice(0,2),Number(o[1][0])]:{a:[5,5,7],b:[5,5,5],c:[5,6,6]}[o[0]];
  commonScale=Math.max(...data(choice),...data(correct));
  mine+=lengths(data(choice),false);goal+=lengths(data(correct),false);
  tip=nums[2]?T('Exclude the forbidden length. Match the other strip.','排除不能選的長度，再配對另一條紙條。'):T('Line up all three ends. All three lengths must match.','把左端對齊，三條紙條的右端也要對齊。');
  if(part==='maketriangles-difficult-2')tip=T('Match both 5 cm sticks.','要跟兩條 5 厘米的棒一樣長。');
 }else if(part==='trianglenames-difficult-1'){
  tip=T('Scalene means no equal pair. Isosceles needs a pair.','不等邊三角形沒有等長的邊，等腰三角形則至少有兩邊等長。');
 }else{
  const g=window.MathQuizP3Triangles.geometry(q.triangleVisual||{kind:part==='trianglenames-difficult-3'?'equilateral':'isoRight'});
  const equal=g.eq.filter(n=>n>1).length,right=g.right.some(Boolean);
  const fact=(yes,t)=>'<span style="display:block"><b>'+(yes?'✓ ':'✗ ')+'</b>'+t+' · '+(yes?T('Yes','有'):T('No','沒有'))+'</span>';
  goal+=fact(equal>=2,T('Equal pair','兩邊等長'))+fact(equal===3,T('All equal','三邊等長'))+fact(right,T('Right angle','直角'));
  tip=equal===3?T('Any two of the three equal sides make a matching pair.','三邊等長，任選兩邊也一樣長。'):equal&&right?T('Check both marks. The equal sides meet at a square corner.','核對兩種記號。兩條等長的邊相交成直角。'):right?T('Find the square corner. Then compare the three different lengths.','找出直角，再比較三條不同長度的邊。'):T('Compare the side marks first. There is no square corner.','先比較邊上的刻痕。圖中沒有直角。');
  if(q.kind==='names'){
   const selected=answer.split('+'),actual=q.answer.split('+');
   const names=k=>label(q.options.find(o=>o[0]===k)||['',['isosceles right-angled','等腰直角三角形']]);
   const diff=(keys,other,title)=>keys.filter(k=>!other.includes(k)).map(k=>'<br>'+title+names(k)).join('');
   mine+=diff(selected,actual,T('Remove · ','刪去 · '))+diff(actual,selected,T('Add · ','補上 · '));
  }
 }
 return model.replace('</figcaption>','<span class="p3-tri-retry" style="display:block">'+card(true,mine)+card(false,goal)+tip+'</span></figcaption>');
}
function triangle(q,T){
 if(!['p3-trianglesides','p3-triangleright','p3-trianglenames','p3-trianglefeasibility','p3-maketriangles'].includes(q.lesson))return '';
 const id=q.id, model=window.MathQuizP3Triangles;
 if(!model)return '';
 const path=(d,c='#204566',w=3)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linejoin="round"/>';
 const text=(x,y,t)=>'<text x="'+x+'" y="'+y+'">'+t+'</text>';
 const green='#006752',rust='#993909';
 let v=q.triangleVisual,pre='';
 const digits=q.prompt[0].match(/\d+/g)?.map(Number)||[];
 if(q.lesson==='p3-trianglefeasibility'||id==='p3-maketriangles-difficult-3-g2'){
  let rows=v?[v.lengths]:[];
  if(id.includes('-normal-'))rows=q.options.map(o=>[...digits,parseInt(o[1][0],10)]);
  if(id==='p3-trianglefeasibility-difficult-1-g2')rows=[[4,5,9]];
  if(id==='p3-trianglefeasibility-difficult-2-g2')rows=[[3,6,10],[3,6,9],[3,6,8]];
  if(id==='p3-trianglefeasibility-difficult-3-g2')rows=[3,4,10,11].map(c=>[4,7,c]);
  if(id==='p3-maketriangles-difficult-3-g2')rows=[[2,3,5],[2,3,4]];
  if(!rows.length)return '';
  let body='',alts=[];
  const scale=135/Math.max(...rows.flat());
  for(const [i,r] of rows.entries()){
   const [a,b,c]=[...r].sort((a,b)=>a-b),y=i*108+90,x=15;
   const ok=a+b>c, flat=a+b===c;
   const status=ok?T('Closes','能圍成'):flat?T('Flat','排成直線'):T('Gap','有空隙');
   const sum=a+' + '+b+(ok?' > ':flat?' = ':' < ')+c;
   alts.push(r.join(', ')+' · '+sum+' · '+status);
   body+=text(83,y-66,r.join('  ·  '))+text(224,y-41,sum)+text(224,y-10,status);
   body+=path('M'+x+' '+y+'h'+c*scale,'#204566',4);
   const h=y-9;
   if(ok){
    const u=(a*a+c*c-b*b)/(2*c),apex=[x+u*scale,y-Math.sqrt(Math.max(0,a*a-u*u))*scale];
    body+=path('M'+x+' '+y+'L'+apex,green,4)+path('M'+apex+'L'+[x+c*scale,y],rust,4);
   }else{
    body+=path('M'+x+' '+h+'h'+a*scale,green,4)+path('M'+[x+c*scale,h]+'h-'+b*scale,rust,4);
    if(flat)body+='<circle cx="'+(x+a*scale)+'" cy="'+h+'" r="4" fill="white" stroke="#204566" stroke-width="2"/>';
   }
  }
  return diagram(body,alts.join('. '),T('The two shorter strips together must be longer than the longest strip.','兩條較短紙條的長度總和必須大於最長一條的長度。'),rows.length*108);
 }
 if(!v){
  if(q.lesson==='p3-trianglesides'){
   const [a,b,ban]=digits,c=a===ban?b:a;
   v={kind:'lengths',lengths:[a,b,c]};
   pre=T('Third strip: ','第三條紙條：')+c+T(' cm. ',' 厘米。');
  }else if(id==='p3-maketriangles-difficult-2-g2'){
   v={kind:'lengths',lengths:[5,5,5]};pre=T('Swap 6 cm for 5 cm. ','把 6 厘米換成 5 厘米。');
  }else if(id==='p3-trianglenames-difficult-1-g2'){
   const body=path('M15 114L46 43L130 114ZM170 114L227 43L284 114Z')+path('M191 74l12 10M250 84l12 -10',rust)+text(72,147,T('Scalene','不等邊'))+text(227,147,T('Isosceles','等腰'));
   return diagram(body,T('Unequal sides on the left. Two matching ticks on the right.','左圖三邊不等長，右圖兩邊有相同刻痕。'),T('A triangle cannot have both three different lengths and a matching pair.','三邊長度各不相同，就不可能有兩邊等長。'),166);
  }else if(id==='p3-trianglenames-difficult-3-g2')v={kind:'equilateral'};
  else if(['p3-maketriangles-difficult-1-g2','p3-triangleright-difficult-3-g2'].includes(id))v={kind:'isoRight'};
  else return '';
 }
 const g=model.geometry(v);
 if(!g)return '';
 const limits=[0,1].map(i=>g.p.map(p=>p[i])).map(a=>[Math.min(...a),Math.max(...a)]);
 const scale=Math.min(...limits.map(([a,b],i)=>(i?126:220)/(b-a)));
 const xy=g.p.map(p=>p.map((x,i)=>(i?99:150)+scale*(x-(limits[i][0]+limits[i][1])/2)));
 const unit=([x,y])=>[x/Math.hypot(x,y),y/Math.hypot(x,y)];
 let body='<polygon points="'+xy.join(' ')+'" fill="#eff7f5" stroke="#204566" stroke-width="3"/>';
 const edges=['AB','BC','CA'],lengths=[];
 xy.forEach(([x,y],i)=>{
  const [X,Y]=xy[(i+1)%3],[u,w]=xy[(i+2)%3];
  const [dx,dy]=unit([X-x,Y-y]),[ex,ey]=unit([u-x,w-y]);
  const [lx,ly]=unit([dx+ex,dy+ey]);
  body+=text(x-20*lx,y-20*ly+6,'ABC'[i]);
  lengths.push(Math.hypot(X-x,Y-y));
  if(g.eq[i]>1)body+=path('M'+[(x+X)/2-8*dy,(y+Y)/2+8*dx]+'l'+[16*dy,-16*dx],rust,3);
  if(g.right[i])body+=path('M'+[x+14*dx,y+14*dy]+'l'+[14*ex,14*ey]+'l'+[-14*dx,-14*dy],green,3);
 });
 const same=edges.filter((_,i)=>g.eq[i]>1);
 const sideText=same.length?same.join(' = '):T('Three different lengths','三邊長度不同');
 const angle=g.right.indexOf(true);
 const corner=angle<0?T('No right angle.','沒有直角。'):T('Right angle at ','直角在頂點 ')+'ABC'[angle]+T('.','。');
 const bars=v.lengths?[v.lengths[0],v.lengths[2],v.lengths[1]]:lengths;
 bars.forEach((n,i)=>{
  const y=212+i*30,x=61+164*n/Math.max(...bars);
  body+=text(28,y+6,edges[i])+path('M61 '+y+'H'+x,g.eq[i]>1?green:'#204566',7)+path('M'+x+' '+(y-7)+'v14','#204566',2);
  if(v.lengths)body+=text(256,y+6,n+T(' cm',' 厘米'));
 });
 return diagram(body,sideText+'. '+corner+(v.lengths?' AB, BC, CA: '+bars.join(', ')+' cm':''),pre+sideText+T('. ', '。')+corner,293);
}

function numberReview(q,T,answer){
 const model=numbers(q,T);
 if(!model||answer==null||String(answer)===String(q.answer))return model;
 const [n,d,pos]=q.args||[],a=String(answer),k=String(q.answer);
 let mine=a,goal=k,tip='',digits=false;
 const numeric=/^\d{1,5}$/.test(a);
 if(q.kind==='value'||q.kind==='digit'){
  const head=Math.floor(n/10000);
  if(!numeric||Number(a)===Number(k)||![head,head*10,head*100,head*1000,head*10000].includes(Number(a)))return model;
  tip=T('First digit','首位數字')+' = '+head+T('. Its value','。它的數值')+' = '+head+' × 10000 = '+head*10000+T('. ','。')+(q.kind==='value'?T('Enter the value.','填寫數值。'):T('Enter just the digit.','只填一個數字。'));
 }else if(q.kind==='compose'||q.kind==='repair'||/^p3-readfive-(normal-[123]|difficult-1)-r2$/.test(q.id)){
  if(!numeric||Number(a)===Number(k)||a.replace(/0/g,'')!==k.replace(/0/g,''))return model;
  digits=true;
  const padded=a.padStart(5,'0');
  const i=[...k].findIndex((v,j)=>v!==padded[j]);
  const place=T(['Ten-thousands','Thousands','Hundreds','Tens','Ones'],['萬位','千位','百位','十位','個位'])[i];
  const unit=10**(4-i);
  tip=place+' · '+padded[i]*unit+' → '+Number(k[i])*unit+T('. Check the underlined places from right to left.','。從右至左核對有深色底線的數位。');
 }else if(q.kind==='sequence'){
  if(!numeric||Math.abs(Number(a)-Number(k))!==Math.abs(d))return model;
  const delta=Number(k)-Number(a);
  tip=T('Move one step from your answer. ','從你的答案移動一步。')+Number(a)+(delta>0?' + ':' − ')+Math.abs(delta)+' = '+k;
 }else if(q.kind==='parity'||q.kind==='parityreason'){
  if(!q.options.some(o=>o[0]===a))return model;
  const odd=n%2===1;
  mine=a==='first'?T('First digit','首位數字'):a==='size'?T('All five-digit numbers are even','所有五位數都是雙數'):a==='even'?T('Even','雙數'):T('Odd','單數');
  goal=(q.kind==='parityreason'?T('Ones digit ','個位數字 ')+n%10+' → ':'')+(odd?T('Odd','單數'):T('Even','雙數'));
  tip=T('Pair the ones. ','把個位的數兩個一組。')+n%10+' = 2 × '+Math.floor(n%10/2)+' + '+n%2+(odd?T('. One left.','。剩下 1。'):T('. None left.','。沒有剩餘。'));
 }else if(q.kind==='compare'){
  if(!['<','=','>'].includes(a))return model;
  const idx=[...String(n)].findIndex((v,i)=>v!==String(d)[i]);
  const label=s=>n+' '+(s==='<'?'&lt;':s==='>'?'&gt;':'=')+' '+d;
  mine=label(a);goal=label(k);
  tip=idx<0?T('All five digits match. Use =.','五個數位都相同，用等號。'):T('First difference from the left','從左起首個不同的數位')+' → '+String(n)[idx]+' '+(n<d?'&lt;':'&gt;')+' '+String(d)[idx];
 }else if(q.kind==='order'){
  const parts=a.split(',');
  if(parts.slice().sort().join(',')!==k||d!==false)return model;
  const i=parts.findIndex((v,j)=>j>0&&Number(v)<Number(parts[j-1]));
  if(i<1)return model;
  mine=parts.join(' → ');goal=k.split(',').join(' → ');
  tip=T('Put ','把 ')+parts[i]+T(' before ',' 放在 ')+parts[i-1]+T('. Then check each pair.',' 前面，再逐對檢查。');
 }else return model;
 const row=(label,text,style,col)=>{
  const content=digits?'<span style="display:grid;grid-template-columns:repeat(5,1fr)">'+[...text.padStart(5,' ')].map((ch,i)=>'<b style="border-bottom:3px '+(ch===k[i]&&ch===a.padStart(5,' ')[i]?'solid #ddd':style+' '+col)+';margin:0 2px">'+(ch===' '?'·':ch)+'</b>').join('')+'</span>':text;
  return '<span style="display:block;border:2px '+style+' '+col+';color:'+col+';background:white;padding:5px;margin:5px 0;border-radius:8px;text-align:center;overflow-wrap:anywhere">'+label+'<strong style="display:block">'+content+'</strong></span>';
 };
 const box='<span class="p3-num-retry" style="display:block;margin:6px 0">'+row(T('Your answer','你的答案'),mine,'dashed','#903913')+row(T('Correct','正確答案'),goal,'solid','#00634b')+tip+'</span>';
 return model.replace('<figcaption>','<figcaption>'+box);
}

function numbers(q,T){
 if(!['p3-tenthousand','p3-readfive','p3-crossfive','p3-oddevenfive','p3-comparefive'].includes(q.lesson))return '';
 const ink='#204566',rust='#943811',green='#006752';
 const text=(x,y,s,c=ink,size=21)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'">'+s+'</text>';
 const box=(x,y,w,h,on=false)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+(on?'#fff0d6':'#eef5fa')+'" stroke="'+(on?rust:'#829aac')+'" stroke-width="'+(on?3:1)+'"/>';
 const path=(d,c=ink)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="2"/>';
 const id=q.id, a=q.args||[], n=a[0], tag=id.split('-').slice(2,4).join('-');
 const rows=(values,marked,cap,extra='')=>{
  let body='';
  [10000,1000,100,10,1].forEach((m,i)=>{
   const x=34+58*i;
   body+=text(x,25,T(m,['萬','千','百','十','個'][i]),ink,17);
   values.forEach((v,j)=>{
    const d=String(v).padStart(5,' ')[i],on=marked.includes(i);
    body+=box(x-26,35+46*j,52,39,on)+text(x,63+46*j,d,on?rust:ink,25);
   });
  });
  const y=35+46*values.length;
  if(extra)body+=text(150,y+21,extra,green,20);
  return diagram(body,T('Place values from ten thousands to ones: ','由萬位到個位：')+values.join(', ')+(extra?' · '+extra:''),cap,y+(extra?36:3));
 };
 const firstDiff=values=>[0,1,2,3,4].find(i=>new Set(values.map(v=>String(v)[i])).size>1);
 const ladder=(start,step,len,target)=>{
  let b='',nums=[];
  const jump=(step>0?'+':'−')+Math.abs(step);
  for(let i=0;i<len;i++){
   const y=9+47*i,val=start+i*step;
   nums.push(val);
   b+=box(37,y,111,36,i===target)+text(92,y+26,val,i===target?rust:ink,23);
   if(i<len-1)b+=path('M149 '+(y+18)+'h25v47h-22l8 -6m-8 6l8 6',green)+text(232,y+49,jump,green);
  }
  return diagram(b,nums.join(' → '),T('Each arrow is one jump of ','每個箭嘴表示跳一步，每步 ')+jump+T('.','。'),len*47+8);
 };
 if(q.kind==='sequence')return ladder(...a.slice(0,2),5,a[2]);
 if(q.lesson==='p3-crossfive'){
  const spec={'normal-1':[9830,100,3,2],'normal-2':[20010,-10,4,3],'normal-3':[29240,1000,3,2],'difficult-1':[10100,-100,4,3],'difficult-2':[9750,250,4,-1],'difficult-3':[30010,-10,4,3]}[tag];
  return spec?ladder(...spec):'';
 }
 if(q.lesson==='p3-tenthousand'){
  if(a.length){
   const d=Math.floor(n/10000);
   return rows([n],[0],T('The first digit counts groups of 10,000.','最左邊的數字表示有多少個一萬。'),d+' × 10000 = '+d*10000);
  }
  switch(tag){
   case 'normal-1':return rows([13000,400,13400],[0,1,2],T('13 thousands make 1 ten-thousand and 3 thousands.','13 個千可換成 1 個萬和 3 個千。'),'13000 + 400 = 13400');
   case 'normal-2':return rows([40830,50830],[0],T('Only the ten-thousands digit changes.','只有萬位數字改變。'),'40830 + 10000 = 50830');
   case 'normal-3':return rows([57204,50204],[1],T('Remove the seven thousands.','去掉 7 個千。'),'7 × 1000 = 7000');
   case 'difficult-1':return rows([20000,14000,200,34200],[0,1],T('Exchange 10 of the 14 thousands for one ten-thousand.','把 14 個千中的 10 個千換成 1 個萬。'),'20000 + 14000 + 200 = 34200');
   case 'difficult-2':return rows([1000,10000],[0,1],T('Follow the 1 one place left. Compare its two values.','把 1 左移一位，比較它前後的數值。'),'10000 − 1000 = 9000');
   case 'difficult-3':return rows([50000,1000,49000],[0,1],T('Ten 100-point cards make 1,000. The rest uses 1,000-point cards.','十張 100 分卡合共 1000 分。餘下的分數用 1000 分卡湊成。'),'49000 ÷ 1000 = 49');
  }
 }
 if(q.lesson==='p3-readfive'){
  if(tag==='difficult-2')return rows([50700,50070],[2,3],T('Seven hundreds were written instead of seven tens.','把 7 個十誤寫成 7 個百。'),'700 − 70 = 630');
  const v=n||({'normal-1':70036,'normal-2':60802,'normal-3':40510,'difficult-1':30108,'difficult-3':90009})[tag];
  if(!v)return '';
  const zero=[...String(v)].flatMap((d,i)=>d==='0'?[i]:[]);
  return rows([v],zero,zero.length?T('Keep a zero in each empty place.','空着的數位要寫上 0。'):T('Read one digit in each column.','每一欄讀出一個數字。'),[...String(v)].map((d,i)=>d*10**(4-i)).filter(Boolean).join(' + '));
 }
 if(q.lesson==='p3-oddevenfive'){
  if(n||tag==='normal-1'){
   const v=n||94025,d=v%10;
   let b=text(114,36,String(v).slice(0,4),ink,30)+box(154,6,36,39,true)+text(172,36,d,rust,30);
   for(let i=0;i<d;i++){
    const x=150-(Math.ceil(d/2)-1)*28+Math.floor(i/2)*56;
    if(i%2===0)b+=box(x-24,65,48,36,i+1===d);
    b+='<circle cx="'+(x+(i%2?10:-10))+'" cy="83" r="7" fill="'+(i+1===d?rust:ink)+'"/>';
   }
   if(!d)b+=text(150,89,T('0 ones','0 個一'));
   b+=text(150,133,d+' = '+Math.floor(d/2)+' × 2 + '+d%2);
   return diagram(b,T('Ones digit: ','個位數字：')+d,T('Every ten makes five pairs. ','每個十可分成五對。')+(d%2?T('One is left over, so the number is odd.','剩下一個，所以是奇數。'):T('None is left over, so the number is even.','沒有剩餘，所以是偶數。')),147);
  }
  const spec={'normal-2':[[31078,31079],1],'normal-3':[[43011,43012,43013,43014,43015,43016],0],'difficult-1':[[88030,88031],1],'difficult-2':[[99018,99020,99022,99024,99026],0],'difficult-3':[[50070,50700,57000,70050,70500,75000],0]}[tag];
  if(!spec)return '';
  const [vals,parity]=spec;
  const b=vals.map((v,i)=>box(32,6+i*42,236,35,v%2===parity)+text(95,31+i*42,v)+text(210,31+i*42,v%2?T('Odd','奇數'):T('Even','偶數'),ink,18)).join('');
  return diagram(b,vals.join(', '),tag==='difficult-3'?T('End in 0. Start with 5 or 7, with three places for the other digit.','個位是 0。首位是 5 或 7，另一個非零數字各有三個位置可放。'):T('Check the ones digit in each row.','逐行查看個位數字。'),vals.length*42+6);
 }
 if(q.kind==='compare'||q.kind==='order'){
  const vals=q.kind==='order'?[...n].sort((a,b)=>a-b):a, i=firstDiff(vals);
  return rows(vals,[i],i===undefined?T('Every digit matches.','每一位的數字都相同。'):T('Start on the left. If digits tie, move one place right.','從左邊開始。數字相同就向右比較下一位。'),vals.join(q.kind==='order'?' < ':a[0]===a[1]?' = ':a[0]>a[1]?' > ':' < '));
 }
 switch(tag){
  case 'normal-1':return rows([67009,66999],[1],T('Compare the thousands first after the two sixes.','萬位同是 6，再比較千位。'),'67009 > 66999');
  case 'normal-2':return rows([24605,24560,24065],[2],T('Largest at the top. The middle row ranks second.','由大至小排列。中間的一行排第二。'),'24605 > 24560 > 24065');
  case 'normal-3':return rows([81023,81030,81032],[3,4],T('Only the top row is below the limit in the middle.','只有第一行小於中間一行的上限。'),'81023 < 81030 < 81032');
  case 'difficult-1':return rows([70680,70689,70780],[2,4],T('A 6 leaves the last digit too small. Try 7 in the hundreds place.','填 6 時個位太小，試在百位填 7。'),'70680 < 70689 < 70780');
  case 'difficult-2':return diagram([9998,9999,10000,10001,10002].map((v,i)=>box(80,7+42*i,140,35,i>0&&i<4)+text(150,32+i*42,v)).join(''),T('9999, 10000 and 10001 lie between the endpoints.','兩端之間有 9999、10000 和 10001。'),T('Count only the three bold outlines. Leave out both ends.','只數粗框內的三個數，不計兩端。'),220);
  case 'difficult-3':return rows([30040,30049],[4],T('Match the first four digits. The remaining 9 makes the number larger.','首四位相同，餘下的 9 令這個數較大。'),'30049 > 30040');
 }
 return '';
}

function productRetry(q,T,answer){
 if(!['p3-splitproduct','p3-carryproduct','p3-threeproduct'].includes(q.lesson)||!/^\d{1,5}$/.test(String(answer)))return '';
 const stories={
  'p3-splitproduct':[[21,3],null,[32,3]],
  'p3-carryproduct':[[36,4],null,[38,6]],
  'p3-threeproduct':[[407,3],[526,4],[208,6]]
 };
 const slot=q.id.match(/-normal-([123])-r2$/);
 const pair=q.args||(slot&&stories[q.lesson][Number(slot[1])-1]);
 if(!pair)return '';
 const [n,m]=pair,total=n*m,ones=n%10*m,rest=total-ones,carry=ones-ones%10;
 const value=Number(answer),key=Number(q.answer);
 if(value===key)return '';
 let note='';
 if(key===total){
  if(carry&&value===total-carry)
   note=T('Exchange ','把 ')+ones+T(' ones for ',' 個一換成 ')+carry/10+T(' tens and ',' 個十和 ')+ones%10+T(' ones. Add the extra ',' 個一。記得加回 ')+carry+T('.','。');
  else if(value===rest)
   note=T('Include the ones in every group. ','每組的個位也要算。')+n%10+' × '+m+' = '+ones+T('. Add ','。把 ')+ones+T(' to ',' 加到 ')+rest+T('.','。');
  else if(value===ones)
   note=T('That covers only the ones. Add the other places too. ','這只是個位的積。還要加上其餘數位的積。')+(n-n%10)+' × '+m+' = '+rest;
  else if(value===rest+n%10)
   note=T('That counts the ones once. Count them in all ','這只算了一組的個位。要算齊 ')+m+T(' groups. ',' 組。')+n%10+' × '+m+' = '+ones;
  else return '';
 }else if(key===carry/10&&carry&&[ones,ones%10,carry,total].includes(value)){
  note=T('Count complete tens from the ones only. ','只數個位的積可換成多少個十。')+ones+' = '+key+' × 10 + '+ones%10;
 }else return '';
 const tile=(label,num,style,color)=>'<span style="min-width:0;text-align:center;padding:5px;border:2px '+style+' '+color+';border-radius:8px;color:'+color+';background:white;overflow-wrap:anywhere">'+label+'<strong style="display:block;font-size:1.25em">'+num+'</strong></span>';
 return '<span class="p3-product-retry" style="display:block;margin:8px 0"><span style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px">'+tile(T('Your answer','你的答案'),value,'dashed','#903913')+tile(T('Correct','正確答案'),key,'solid','#00634b')+'</span>'+note+'</span>';
}

function workedProduct(q,T,answer){
 const model=multiply(q,T);
 if(!model)return '';
 const extra=productRetry(q,T,answer);
 return extra?model.replace('<figcaption>','<figcaption>'+extra):model;
}
function multiply(q,T){
 const lessons=['p3-splitproduct','p3-carryproduct','p3-threeproduct','p3-groupfactors','p3-productstories','p3-estimateproducts'];
 const l=lessons.indexOf(q.lesson);
 if(l<0)return '';
 const tag=q.id.split('-').slice(2,4).join('-'),j=['normal-1','normal-2','normal-3','difficult-1','difficult-2','difficult-3'].indexOf(tag);
 const ink='#204566',green='#006752',rust='#943811';
 const txt=(x,y,s,size=21,c=ink)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'">'+s+'</text>';
 const rect=(x,y,w,h,hi=false)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+(hi?'#ffefcf':'#edf6fa')+'" stroke="'+(hi?rust:ink)+'" stroke-width="'+(hi?2:1)+'"/>';
 const line=(d,c=ink)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="2" fill="none"/>';
 function split(n,m,extra='',cap=''){
  const parts=String(n).split('').map((d,i,a)=>Number(d)*10**(a.length-i-1)),w=240/parts.length;
  let b=txt(150,24,n+' × '+m);
  for(let r=0;r<m;r++){
   const y=34+31*r;
   parts.forEach((p,i)=>{
    const x=30+i*w;
    b+=rect(x+2,y,w-4,28,i===parts.length-1)+txt(x+w/2,y+21,p,19);
   });
  }
  const end=34+31*m;
  b+=line('M30 '+(end+3)+'h240');
  parts.forEach((p,i)=>b+=txt(30+(i+.5)*w,end+27,p*m,20,green));
  const math=parts.map(p=>p*m).join(' + ')+' = '+n*m;
  b+=txt(150,end+59,math,20);
  if(extra)b+=txt(150,end+91,extra,20,rust);
  return diagram(b,m+' × '+n+' · '+math+(extra?' · '+extra:''),cap||T('Each row is one group. Add down each column, then combine the totals.','每行是一組。先把每一欄的數相加，再把各欄的和加起來。'),end+(extra?106:74));
 }
 function exchange(a,m,extra='',cap=''){
  const d=a%10,n=d*m;
  let body=txt(150,25,d+' × '+m+' = '+n);
  for(let i=0;i<Math.ceil(n/10);i++){
   const y=38+29*i,k=Math.min(10,n-10*i);
   if(k===10)body+=rect(21,y,211,26,true);
   for(let r=0;r<k;r++)body+='<circle cx="'+(33+21*r)+'" cy="'+(y+13)+'" r="6" fill="'+ink+'"/>';
   body+=txt(262,y+20,k,19);
  }
  const y=38+Math.ceil(n/10)*29;
  const sum=n+' = '+Math.floor(n/10)+' × 10 + '+n%10;
  body+=txt(150,y+23,sum);
  if(extra)body+=txt(150,y+54,extra,20,rust);
  return diagram(body,d+' × '+m+' = '+sum+(extra?' · '+extra:''),cap||T('Each full box of ten ones becomes one ten.','每框十個一可換成一個十。'),y+(extra?69:39));
 }
 function groups(r,c,n,cap='',extra=''){
  let b='',w=260/c;
  for(let i=0;i<r;i++)for(let k=0;k<c;k++){
   const x=20+k*w,y=8+37*i;
   b+=rect(x+3,y,w-6,32)+txt(x+w/2,y+23,n);
  }
  const y=8+37*r,stage=r+' × '+c+' = '+r*c,product=r*c+' × '+n+' = '+r*c*n;
  b+=txt(150,y+26,stage,21,green)+txt(150,y+57,product);
  if(extra)b+=txt(150,y+87,extra,20,rust);
  return diagram(b,stage+' · '+product+(extra?' · '+extra:''),cap||T('Count the boxes first. Each box holds ','先數方框，再乘以每框的數量 ')+n+T('.','。'),y+(extra?100:72));
 }
 function estimate(n,m,e,extra=''){
  const exact=n*m,est=e*m,diff=Math.abs(est-exact),base=Math.min(exact,est),x=v=>v===base?53:247;
  const b=txt(150,26,n+' × '+m+' = '+exact)+txt(150,57,e+' × '+m+' = '+est,21,rust)+line('M19 106H281 M53 96v20 M247 96v20')+line('M53 93v-8h194v8',green)+txt(150,78,diff,19,green)+txt(x(exact),141,exact,21)+txt(x(est),141,est,21,rust)+(extra?txt(150,173,extra,19):'');
  return diagram(b,T('Exact: ','準確值：')+exact+T('. Estimate: ','，估算值：')+est+T('. Gap: ','，相差：')+diff,T('The second line uses the rounded number. The bracket shows the difference.','第二行用取近似值後的數計算。括號標出兩個結果的差。'),extra?190:155);
 }
 if(q.kind==='product'||q.kind==='story')return split(...q.args);
 if(q.kind==='carry')return exchange(...q.args);
 if(q.kind==='triple')return groups(q.args[0],q.args[2],q.args[1]);
 if(q.kind==='estimate-direction')return estimate(...q.args);
 if(j<0)return '';
 if(l===0)return [
  ()=>split(21,3),()=>split(40,2,'',T('Count the four tens in each box. Leave the loose pencils out.','每盒只計四捆，每捆十枝，不計散裝鉛筆。')),()=>split(32,3),
  ()=>split(23,3,'9 − 3 = 6',T('Yan counted the three ones only once. Two groups of three are missing.','只計了一次 3 個一，漏了兩組 3。')),
  ()=>split(42,2,'80 ÷ 2 = 40',T('The tens column adds to 80. Each row has four tens.','兩行的十位合共是 80，每行有 4 個十。')),
  ()=>groups(2,1,41,T('Compare only the two matching trays in each plan.','只比較兩組各自的兩盤。'),'82 − 2 × 32 = 18')
 ][j]();
 if(l===1)return [
  ()=>split(36,4),()=>exchange(27,5),()=>split(38,6),
  ()=>exchange(36,4,'124 + 20 = 144',T('Two full tens are missing from 124.','124 漏了進位的兩個十。')),
  ()=>split(47,3,'21 ÷ 3 = 7',T('After 120, the ones still have to make 21.','扣去 120 後，三組個位的數合共要有 21。')),
  ()=>exchange(25,6,'4 × 6 = 24',T('Five makes three full tens. Four makes only two.','填 5 可進 3 個十，填 4 只能進 2 個十。'))
 ][j]();
 if(l===2)return [
  ()=>split(407,3),()=>split(526,4),()=>split(208,6),
  ()=>split(304,5,'200 − 20 = 180',T('Five lots of 40 give 200, but five lots of 4 give 20.','5 個 40 是 200，5 個 4 只是 20。')),
  ()=>split(306,4,'6 × 4 = 24',T('Both tens come from the ones. The tens column starts at zero.','兩個十都是從個位進來的，原來的十位是 0。')),
  ()=>split(425,3,'325 × 3 = 975',T('Three hundreds per row fall short. Four hundreds per row work.','每行 3 個百不夠，每行 4 個百便足夠。'))
 ][j]();
 if(l===3)return [
  ()=>groups(5,2,13),()=>groups(2,4,16),()=>groups(3,2,22),
  ()=>groups(4,3,12,T('The first result counts packs. The second counts stickers.','第一步數包數，第二步才數貼紙張數。')),
  ()=>groups(5,4,8,T('Both arrangements have 20 rows. Each box here represents a row of eight.','兩種排法都有 20 行。每框代表一行 8 個蛋糕。'),'2 × 10 = 20'),
  ()=>groups(1,2,18,T('Only the new shelf is shown. It adds two boxes.','只畫出新增的一層，上面多了兩盒。'))
 ][j]();
 if(l===4)return [
  ()=>split(108,4,'432 − 16 = 416'),()=>split(205,3,'615 + 30 = 645'),()=>split(136,4,'5 − 1 = 4',T('Only the four boxes kept are shown.','只畫出留下的四盒。')),
  ()=>estimate(247,6,250,'1500 − 1482 = 18'),
  ()=>{
   let b='';
   for(let i=0;i<12;i++){
    const x=28+83*(i%3),y=10+38*Math.floor(i/3);
    b+=i===11?line('M'+[x+14,y+4]+'l50 22m0 -22l-50 22',rust):rect(x,y,77,31)+txt(x+38,y+23,26);
   }
   return diagram(b+txt(150,191,'4 × 3 − 1 = 11')+txt(150,222,'11 × 26 = 286'),T('Three full shelves of three boxes and one shelf of two boxes.','三層各有三盒，另一層只有兩盒。'),T('The cross marks the missing box. Each remaining box holds 26 books.','交叉表示少了一盒。餘下每盒有 26 本書。'),238);
  },
  ()=>split(42,7,'294 − 6 × 47 = 12',T('The rows show plan A. Subtract the seats in plan B.','圖中是甲方案的座位，再減去乙方案的座位數。'))
 ][j]();
 if(l===5)return [
  ()=>estimate(311,3,300),()=>estimate(97,5,100),()=>estimate(204,4,200),
  ()=>estimate(398,6,400),()=>estimate(607,3,600,'610 × 3 = 1830'),
  ()=>estimate(78,7,80,'80 − 14 ÷ 7 = 78')
 ][j]();
 return '';
}

function divisionReview(q,T,answer){
 const model=division(q,T);
 if(!model||answer==null)return model;
 const pair=q.args||({
  'p3-divisionremainders-normal-1-r2':[218,3],
  'p3-divisionremainders-normal-2-r2':[439,6],
  'p3-divisionremainders-normal-3-r2':[567,8],
  'p3-divisionremainders-difficult-1-r2':[907,9]
 })[q.id];
 if(!pair)return model;
 const [n,d,e]=pair;
 let mine,goal,note;
 if(q.type==='fields'&&/^\d{1,4},\d{1,4}$/.test(String(answer))){
  const [a,b]=String(answer).split(',').map(Number),[x,y]=q.answer.split(',').map(Number);
  if(a===x&&b===y)return model;
  if(e){
   if(x*d!==n||y*e!==x)return model;
   if(a===x&&b===x)note=T('Use the first result again. ','把第一步的商再除。')+x+' ÷ '+e+' = '+y;
   else if(a===y&&b===x)note=T('Start on the left. ','先從左邊算起。')+n+' ÷ '+d+' = '+x;
   else return model;
   mine=n+' → '+a+' → '+b;
   goal=n+' → '+x+' → '+y;
  }else{
   if(x*d+y!==n||y>=d)return model;
   const total=a*d+b;
   if(total===n&&b>=d)note=T('The total fits, but the remainder must be less than ','總數正確，但餘數必須小於 ')+d+T('. For every ','。每滿 ')+d+T(' left over, add 1 to the quotient.',' 個，商便加 1。');
   else if(a===x&&b!==y)note=T('Keep the quotient. Find what is left. ','保留商，減去已分的數量。')+n+' − '+x*d+' = '+y;
   else if(b===y&&Math.abs(a-x)===1)note=T('The total is ','總數')+(a<x?T('short by ','少了 '):T('over by ','多了 '))+d+T('. Change the quotient by one.','。把商調整 1。');
   else if(a===y&&b===x)note=T('Put the quotient first. The remainder must be less than ','先填商，再填餘數。餘數必須小於 ')+d+T('.','。');
   else return model;
   const row=(u,v)=>d+' × '+u+' + '+v+' = '+(d*u+v);
   mine=row(a,b);goal=row(x,y);
  }
 }else if(['p3-divisionstories-easy-1','p3-dcheck-10'].includes(q.id)&&/^\d+$/.test(String(answer))&&Number(answer)===Math.floor(n/d)){
  const full=Number(answer);
  mine=full+' × '+d+' = '+full*d+T(' seats',' 個座位');
  goal=(full+1)+' × '+d+' = '+(full+1)*d+T(' seats',' 個座位');
  note=T('People still waiting','仍在等候的人數')+' = '+(n-full*d)+T('. Add one more minibus.','。還要多一輛小巴。');
 }else return model;
 const row=(label,text,border,colour)=>'<span style="display:block;margin:5px 0;padding:5px;border:2px '+border+' '+colour+';color:'+colour+';background:white;border-radius:8px;overflow-wrap:anywhere">'+label+'<strong style="display:block">'+text+'</strong></span>';
 const block='<span class="p3-div-retry">'+row(T('Your check','你的驗算'),mine,'dashed','#903913')+row(T('Correct check','正確驗算'),goal,'solid','#00634b')+note+'<br></span>';
 return model.replace('<figcaption>','<figcaption>'+block);
}

function division(q,T){
 const l=['p3-shareplaces','p3-exchangequotient','p3-divisionremainders','p3-divisionchain','p3-divisionstories','p3-estimatedivision'].indexOf(q.lesson);
 if(l<0)return '';
 const j=['normal-1','normal-2','normal-3','difficult-1','difficult-2','difficult-3'].indexOf(q.id.split('-').slice(2,4).join('-'));
 const ink='#204566',green='#006752',rust='#943811';
 const text=(x,y,t,c=ink,size=20)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'">'+t+'</text>';
 const box=(x,y,w,h,on=false)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+(on?'#fff1ce':'#eaf3fa')+'" stroke="'+(on?rust:ink)+'" stroke-width="'+(on?2:1)+'"/>';
 const arrow=(x,y)=>'<path d="M'+x+' '+y+'v17l-6 -6m6 6l6 -6" stroke="'+green+'" stroke-width="2" fill="none"/>';
 function strip(y,d,k){
  let s='',w=280/d;
  for(let i=0;i<d;i++)s+=box(11+w*i,y,w-2,33,i===0)+text(10+w*(i+.5),y+23,k,ink,k>=100?16:19);
  return s;
 }
 function chain(n,a,b,find=false){
  const k=n/a,u=k/b;
  const step=n+' ÷ '+a+' = '+k,end=find?k+' ÷ '+u+' = '+b:k+' ÷ '+b+' = '+u;
  let body=text(150,25,step)+strip(37,a,k)+arrow(10+140/a,72)+text(164,111,end,green)+strip(125,b,u);
  return diagram(body,step+' → '+end,find?T('One room has 54 books. Each box below represents a shelf of nine.','每室有 54 本書。下排每格代表一個放了 9 本書的書架。'):T('Split just the first highlighted share into the smaller groups below.','把上排第一個粗框內的數量再平分成下排的小組。'),171);
 }
 function estimate(n,d,e,extra=''){
  const diff=e-n,shift=(diff>0?'+':'−')+Math.abs(diff),step=e+' ÷ '+d+' = '+e/d;
  return diagram(box(12,9,87,40)+text(55,36,n)+text(150,23,shift,rust)+'<path d="M105 35H195l-9 -6m9 6l-9 6" fill="none" stroke="'+ink+'" stroke-width="2"/>'+box(201,9,87,40,true)+text(244,36,e)+text(150,82,step)+strip(96,d,e/d)+(extra?text(150,160,extra,rust):''),n+' → '+step+' '+extra,T('Use the nearby total in the outlined box to estimate one share.','用右方粗框內的近似總數，估計每份有多少。'),extra?176:140);
 }
 function parts(n,d,mode='',extra='',caption=''){
  const k=Math.floor(n/d),r=n%d;
  const check=d+' × '+k+' + '+r+' = '+n;
  let body=text(150,26,n+' ÷ '+d),y=40,alt=[];
  if(mode==='places'){
   let rem=0;
   const digits=[...String(n)].map(Number);
   const names=[T('Ones','個位'),T('Tens','十位'),T('Hundreds','百位')];
   digits.forEach((digit,i)=>{
    const place=names[digits.length-i-1],pool=rem*10+digit,out=Math.floor(pool/d);
    if(rem){
     body+=text(169,y+18,rem+' × 10 + '+digit+' = '+pool,green,18);
     y+=28;
    }
    rem=pool%d;
    const row=pool+' ÷ '+d+' → '+out+T(' r ',' 餘 ')+rem;
    body+=box(6,y,288,38,out===0)+text(57,y+25,place,ink,17)+text(197,y+25,row,ink,18);
    alt.push(place+' '+row);y+=44;
   });
   caption=caption||T('Read the quotient one place at a time. Exchange each leftover for ten of the next smaller unit.','逐位讀出商。每剩下 1 個單位，就換成下一位的 10 個單位。');
  }else if(mode==='share'){
   body+=strip(y,d,k);y+=46;
   caption=caption||T('Each box is one equal share. Dots below are left over.','每格是一份，下面的實點是餘下的數量。');
  }else{
   const full=k+' × '+d+' = '+k*d;
   body+=box(15,y,270,39)+text(150,y+27,full);y+=51;
   caption=caption||T('Each dot is left over. Empty circles show the spaces needed for another full group.','實點表示餘下的數量，空圈表示還差多少才可多湊一整組。');
  }
  if(mode!=='places'){
   const slots=mode==='share'?r:d;
   for(let i=0;i<slots;i++)body+='<circle cx="'+(150+(i-(slots-1)/2)*29)+'" cy="'+(y+11)+'" r="10" stroke="'+rust+'" stroke-width="2" fill="'+(i<r?rust:'white')+'"/>';
   y+=35;
  }
  body+=text(150,y+20,check,green);y+=34;
  if(extra){body+=text(150,y+21,extra,rust);y+=35}
  return diagram(body,alt.concat([check,T('Remainder ','餘數 ')+r,extra]).join(' · '),caption,y+6);
 }
 const a=q.args;
 if((l===0||l===1)&&j===4){
  const k=l===0?21:211,n=k*4,digits=String(n),first=150-(digits.length-1)*35;
  let body=text(150,27,k+' × 4 = '+n);
  [...digits].forEach((v,i)=>{
   const x=first+i*70,tens=i===digits.length-2;
   body+=text(x,59,[T('Ones','個位'),T('Tens','十位'),T('Hundreds','百位')][digits.length-i-1],ink,15);
   body+=box(x-25,70,50,41,tens)+text(x,98,tens?'□':v);
   if(tens)body+=arrow(x,115)+box(x-25,137,50,41,true)+text(x,165,v,rust);
  });
  const cap=T('Multiply back. The missing tens digit is '+digits.at(-2)+'.','用乘法驗算。十位缺少的數字是 '+digits.at(-2)+'。');
  return diagram(body,k+' × 4 = '+n+'. '+cap,cap,190);
 }
 if(q.kind==='divide')return parts(...a,l===2?'pack':'places');
 if(q.kind==='chain')return chain(...a);
 if(q.kind==='near')return estimate(...a);
 if(q.kind==='share'||q.kind==='pack')return parts(...a,q.kind);
 if(q.kind==='carryall')return parts(...a,'pack',Math.floor(a[0]/a[1])+' + 1 = '+Math.ceil(a[0]/a[1]),T('The remaining passengers need one more minibus.','餘下的乘客還需要一輛小巴。'));
 if(j<0)return '';
 if(l===0)return parts(...[[63,3],[93,3],[82,2],[66,6],[84,4],[30,3]][j],'places',['','','','10 + 1 = 11','21 × 4 = 84','96 − 66 = 30'][j],j===5?T('Share only the extra 30.','只把多出的 30 平分。'):'');
 if(l===1)return parts(...[[408,4],[515,5],[735,5],[816,8],[844,4],[625,5]][j],'places',['','','','','211 × 4 = 844','2 × 10 + 5 = 25'][j],j===5?T('Exchange the two remaining tens before sharing the ones.','把餘下的兩個十換成二十個一，再分個位。'):'');
 if(l===2)return parts(...[[218,3],[439,6],[567,8],[907,9],[704,6],[603,4]][j],j===1?'share':'pack',['','','','16 = 9 + 7','6 − 2 = 4','604 ÷ 4 = 151'][j],j===3?T('From the 16 left over, take another group of nine. Only seven remain.','從餘下的 16 個再取出一組 9 個，只剩 7 個。'):'');
 if(l===3)return chain(...[[144,3,4],[168,4,3],[216,6,3],[360,5,8],[432,8,6,true],[864,8,9]][j]);
 if(l===4){
  if(j===5){
   let b='';
   [7,8].forEach((size,row)=>{
    const y=row*84;
    b+=text(150,y+23,'168 ÷ '+size+' = '+168/size);
    for(let i=0;i<168/size;i++)b+=box(9+i*11.7,y+35,9,27,i>=21);
   });
   return diagram(b+text(150,189,'24 − 21 = 3',green),T('24 bags of seven or 21 bags of eight.','每袋 7 個要 24 袋，每袋 8 個要 21 袋。'),T('Each mark is one bag. The top row needs three more bags.','每個記號代表一袋。上排要多用三袋。'),205);
  }
  return parts(...[[145,6],[169,8],[185,8],[239,7],[275,9]][j],j===1?'share':'pack',['24 + 1 = 25','','8 − 1 = 7','7 − 1 = 6','9 − 5 = 4'][j],j===0?T('One pupil still needs a place at another table.','還有一名學生需要另一張桌子。'):'');
 }
 if(j===4)return parts(719,9,'share','80 × 9 = 720',T('Eight marbles remain. That is one short of giving all nine friends another marble.','餘下 8 粒，還差 1 粒才能讓 9 人各多得 1 粒。'));
 if(j===5)return parts(562,7,'pack','80 + 1 = 81',T('Two books still need a box.','餘下兩本書還需要一個箱。'));
 return estimate(...[[278,7,280],[448,9,450],[421,6,420],[638,8,640,'640 − 638 = 2']][j]);
}

function mixedReview(q,T,answer){
 const model=mixed(q,T);
 if(!model||q.type!=='fields'||!/^\d{1,5},\d{1,5}$/.test(String(answer)))return model;
 const [x,y]=q.answer.split(',').map(Number),[a,b]=String(answer).split(',').map(Number);
 if(a===x&&b===y)return model;
 let hint='';
 if(a===y&&b===x)hint=T('Swap the two entries. ','把兩個答案對調。');
 else if(a===x&&b===x)hint=T('The first part is right. Finish the second step. ','第一步正確。再做第二步。');
 if(q.kind==='comparison'){
  const k=q.known;
  if(a===2*k-x&&b===a+k)hint=q.knownMore?T('Kai has more. Draw a shorter bar for Mei. ','啟的卡較多。美的棒應較短。'):T('Kai has fewer. Draw a longer bar for Mei. ','啟的卡較少。美的棒應較長。');
  if(!hint)return model;
  hint+=k+(q.knownMore?' − ':' + ')+q.difference+' = '+x;
 }else if(q.expr){
  const match=q.expr.match(/^(\d+)([+-])(\d+)\*(\d+)$/);
  if(match){
   const left=Number(match[1])+(match[2]==='+'?1:-1)*Number(match[3]);
   if((a===left||a===x)&&b===left*Number(match[4]))hint=T('Multiply before adding or subtracting. ','先乘後加減。')+match[3]+' × '+match[4]+' = '+x+T('. ','。');
  }
  if(!hint)return model;
  const delta=y-x;
  hint+=match?match[1]+(match[2]==='+'?' + ':' − ')+x+' = '+y:delta>0?x+' + '+delta+' = '+y:x+' − '+(-delta)+' = '+y;
 }else return model;
 const cell=(u,v,i)=>'<span style="display:block;margin:6px 0">'+T(...q.fields[i])+'<span style="display:flex;align-items:center;gap:4px"><b style="flex:1;border:2px dashed #903913;color:#903913">'+u+'</b> → <b style="flex:1;border:2px solid #00634b;color:#00634b">'+v+'</b></span></span>';
 const box='<span class="p3-mix-retry" style="display:block;background:white;color:#204566;text-align:center;margin:6px 0">'+T('Your answer → Correct','你的答案 → 正確答案')+cell(a,x,0)+cell(b,y,1)+'</span>'+hint+'<br>';
 return model.replace('<figcaption>','<figcaption>'+box);
}


function mixed(q,T){
 const l=['p3-fouradd','p3-brackets','p3-mixedpriority','p3-concreterelations','p3-comparetotals','p3-estimatemixed'].indexOf(q.lesson);
 if(l<0)return '';
 const j=['normal-1','normal-2','normal-3','difficult-1','difficult-2','difficult-3'].indexOf(q.id.split('-').slice(2,4).join('-'));
 const ink='#173955',accent='#963913',teal='#00634c';
 const label=(x,y,v,c=ink,size=20)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'">'+v+'</text>';
 const rect=(x,y,w,h,extra=false)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="'+(extra?'#ffeed7':'#e9f5fa')+'" stroke="'+(extra?accent:ink)+'" stroke-width="2"/>';
 if(q.relationVisual){
  const {a,b,c,subtract}=q.relationVisual,n=subtract?b:b+c,m=subtract?b-c:b;
  let body='';
  for(let i=0;i<a;i++){
   const y=20+i*34;
   body+=rect(151-15*n,y-15,30*n-2,30);
   for(let k=0;k<n;k++){
    const x=165-15*n+30*k;
    body+=(!subtract&&k>=m)?rect(x-9,y-9,18,18,true):'<circle cx="'+x+'" cy="'+y+'" r="9" fill="'+(k>=m?'white':ink)+'" stroke="'+ink+'" stroke-width="1.5"/>';
    if(subtract&&k>=m)body+='<path d="M'+(x-11)+' '+(y-11)+'l22 22m0 -22l-22 22" fill="none" stroke="'+accent+'" stroke-width="3"/>';
   }
  }
  const sign=subtract?' − ':' + ',step=a+' × '+b+sign+a+' × '+c,end=a*b+sign+a*c+' = '+a*(subtract?b-c:b+c);
  return diagram(body+label(150,34*a+30,step)+label(150,34*a+60,end,teal),step+' = '+end,subtract?T('Cross out '+c+' in every row.','每行都要劃去 '+c+' 個。'):T('Count the squares in every row as well as the circles.','每行除了圓形，還要數正方形。'),34*a+74);
 }
 if(l===4){
  let a=q.known,b=a+(q.knownMore?-1:1)*q.difference,names=[T('Kai','啟'),T('Mei','美')],rows=[];
  if(j>=0){
   [a,b]=[[205,253],[314,247],[402,487],[638,544],[759,887],[667,824]][j];
   names=[names,[T('AM','上午'),T('PM','下午')],['A','B'],names,[T('Red','紅'),T('Blue','藍')],['A','B']][j];
   rows=[[],[],['889 − 402 = 487','487 − 402 = 85'],['94 ÷ 2 = 47','638 − 47 = 544 + 47'],['887 − (759 − 128) = 256'],['(1491 − 157) ÷ 2 = 667','667 + 157 = 824']][j];
  }
  const small=Math.min(a,b),large=Math.max(a,b),d=large-small,w=230*small/large;
  let body='';
  [a,b].forEach((v,i)=>{
   const y=32+i*46;
   body+=label(30,y+23,names[i],ink,17)+rect(59,y,w,34)+label(59+w/2,y+24,small);
   if(v===large)body+=rect(59+w,y,230-w,34,true);
  });
  body+='<path d="M'+(59+w)+' 25V120" stroke="'+accent+'" stroke-dasharray="4 3" stroke-width="2"/>'+label(150,20,small+' + '+d+' = '+large,accent,18);
  if(!rows.length)rows=[a+(a>b?' − ':' + ')+d+' = '+b,a+' + '+b+' = '+(a+b)];
  rows.forEach((v,i)=>body+=label(150,149+i*31,v,teal));
  const cap=j===3?T('Give half the gap. Both amounts then reach 591.','把相差數量的一半送出，雙方就各有 591 張。'):j===4?T('Subtracting instead of adding misses the gap twice.','把加法做成減法，便少算了兩個差額。'):T('The outlined end adds '+d+' to the shorter amount.','較長的一條多出的部分是 '+d+'。');
  return diagram(body,names[0]+' '+a+', '+names[1]+' '+b+'. '+rows.join('. '),cap,132+31*rows.length);
 }
 // Collapse one operation per arrow. Each row preserves the value of the full expression.
 function tree(source,cap='',near=''){
  const format=s=>s.replaceAll('*',' × ').replaceAll('-',' − ').replaceAll('+',' + ').replaceAll('/',' ÷ ');
  let s=source,body='',alt=[],y=8;
  if(near){
   body+=label(150,25,near,accent,near.length>25?16:18);alt.push(near);y+=33;
  }
  for(let i=0;i<6;i++){
   const pair=s.match(/\((\d+)([-+*/])(\d+)\)/)||s.match(/(\d+)([*/])(\d+)/)||s.match(/(\d+)([-+])(\d+)/);
   if(!pair)break;
   const [match,left,op,right]=pair,x=Number(left),z=Number(right);
   const value=op==='*'?x*z:op==='/'?x/z:op==='+'?x+z:x-z;
   const before=format(s.slice(0,pair.index)),after=format(s.slice(pair.index+match.length)),mid=format(match);
   const size=19,unit=11.4,total=(before+mid+after).length,start=150-unit*total/2;
   const centre=start+(before.length+mid.length/2)*unit;
   body+=rect(start+before.length*unit-3,y,mid.length*unit+6,32,true);
   for(const [str,offset] of [[before,0],[mid,before.length],[after,before.length+mid.length]]){
    if(str.trim())body+='<text style="font-family:monospace;white-space:pre" x="'+(start+(offset+str.length/2)*unit)+'" y="'+(y+22)+'" font-size="'+size+'" fill="'+(str===mid?accent:ink)+'">'+str+'</text>';
   }
   body+='<path d="M'+centre+' '+(y+35)+'v14l-6 -6m6 6l6 -6" stroke="'+teal+'" fill="none" stroke-width="2"/>';
   alt.push(format(s));s=s.replace(match,String(value));y+=56;
  }
  if(!/^\d+$/.test(s))return '';
  body+=rect(106,y,88,35)+label(150,y+25,s,teal,22);
  return diagram(body,alt.concat(s).join(' → '),cap||T('Work out the boxed part first. Carry the other numbers down unchanged.','先算框內的部分，其餘的數照抄到下一行。'),y+44);
 }
 if(q.expr)return tree(q.expr,l===5?T('The top line estimates the result. Follow the boxes for the exact value.','首行是估算。按框內的步驟計算準確答案。'):'',l===5?({'297+198-96':'300 + 200 − 100 = 400','48+102*3':'50 + 100 × 3 = 350','599-98*4':'600 − 100 × 4 = 200','1204+2795-998':'1200 + 2800 − 1000 = 3000','72*4+29*3':'70 × 4 + 30 × 3 = 370','1503+2498-996':'1500 + 2500 − 1000 = 3000','806-102*5':'800 − 100 × 5 = 300'}[q.expr]):'');
 if(j<0)return '';
 if(l===0)return tree(['8002-3456-1789','4207+1865-2988','7001-3658+1209','7293-2468-3579','4758+2687+1555','3968-3768'][j],[,,T('Each person leaving frees one seat.','每走一人就多一個空位。'),,T('Add the sheets used to those left.','用去的加上餘下的，就是原有的紙張數量。'),T('Subtracting 200 too little leaves 200 too many.','少減了 200，答案就多了 200。')][j]);
 if(l===1)return tree(['(26+14)*2','(25+19)*3','(8-3)*(6+2)','(3-1)*16','84-96/2','9*2'][j],[,,,T('Ming counted clips in just one kit. Two kits are missing their clips.','明只算了一套的夾子，漏了兩套的夾子。'),T('Find the cards left in one box first.','先求每盒餘下的卡數。'),T('Two leave each of the nine teams.','九隊每隊都有兩人離開。')][j]);
 if(l===2)return tree(['96-18*5','16*4+23*3','32*5-27*4','205*(3-1)','(809-167)/107','35*(4-2)'][j],[,,,T('Adding first triples 205 instead of counting it once.','先做加法就把 205 算了三次，多算兩次。'),,T('Only two small boxes belong in the count.','小盒只有兩個，多算了兩個。')][j]);
 if(l===5)return tree(['900-200-200','400+6*50','3*200-2*100','4205-1998+803-3000','693-98*5','1000-197*4-208'][j],j<3?T('Round the item counts. Keep the number of groups unchanged.','把物品數量取近似值，組數不變。'):T('Compare the estimate with the exact calculation.','比較估算和準確計算的結果。'),['905→900   198→200   207→200','398 → 400, 49 → 50','208 → 200, 97 → 100','≈ 3000','700 − 100 × 5 = 200','200 × 4 + 200 = 1000'][j]);
 return '';
}

function fractionBoard(T){
 let svg='',y=8,alt=[];
 const ink='#173958',solid='#145d78',warm='#903812';
 const text=(x,h,s,c=ink,size=19)=>'<text x="'+x+'" y="'+h+'" fill="'+c+'" font-size="'+size+'">'+s+'</text>';
 function note(s){svg+=text(150,y+20,s,ink,s.length>23?16:20);alt.push(s);y+=31}
 function row(a,n,label='',set=false,start=0,widths=null,letters=null,removed=0){
  if(label)note(label);
  let pos=0,unit=264/n;
  if(set)svg+='<rect x="10" y="'+(y-2)+'" width="280" height="40" rx="8" fill="none" stroke="'+ink+'" stroke-width="2"/>';
  for(let i=0;i<(widths||{length:n}).length;i++){
   const w=(widths?widths[i]:1)*unit,x=18+pos*unit,c=x+w/2,on=letters?!!letters[i]:i>=start&&i<start+a;
   const style=' fill="'+(on?(i<removed?warm:solid):'white')+'" stroke="'+ink+'" stroke-width="1.6"/>';
   svg+=set?'<circle cx="'+c+'" cy="'+(y+18)+'" r="'+Math.min(15,w*.43)+'"'+style:'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="36"'+style;
   if(on&&!set&&!letters&&n===18&&w>12&&w<16){
    svg+='<path d="M'+(c-4)+' '+(y+13)+'l8 10m-8 0l8 -10" stroke="white" stroke-width="2.4" stroke-linecap="round" fill="none"/>';
   }else if(on)svg+=text(c,y+24,letters?letters[i]:'×','white',Math.min(23,w*.85));
   if(i<removed)svg+='<path d="M'+(x+2)+' '+(y+33)+'l'+(w-4)+' -30" stroke="white" stroke-width="2"/>';
   if(widths)svg+=text(c,y+58,widths[i],ink,17);
   pos+=widths?widths[i]:1;
  }
  if(letters)alt.push(letters.join(' '));else if(widths)alt.push(widths.join(' | '));
  else alt.push(a+'/'+n);
  y+=widths?69:48;
 }
 function guide(a,n){
  const x=18+264*a/n;
  svg+='<path d="M'+x+' '+(y-62)+'v16" stroke="'+warm+'" stroke-width="3" stroke-dasharray="5 3"/>';
 }
 function done(cap){return diagram(svg,alt.join(' · '),cap,y+3)}
 return {note,row,guide,done};
}
 const fractionStrip=(n,d,label,color,edge)=>{
  let cells='';
  if(n<=d){
   for(let j=0;j<d;j++)cells+='<span style="background:'+(j<n?color:'white')+';color:white;box-shadow:inset 0 0 0 1px #374c63;text-align:center;font:bold 12px/22px system-ui">'+(j<n?'×':'')+'</span>';
   cells='<span aria-hidden="true" style="display:grid;grid-template-columns:repeat('+d+',minmax(0,1fr));height:22px">'+cells+'</span>';
  }
  return '<span style="display:block;border:2px '+edge+' '+color+';border-radius:6px;padding:5px;margin:5px 0;background:white;color:'+color+'">'+label+' <strong>'+n+'/'+d+'</strong>'+cells+'</span>';
 };

function compareParts(q,T,answer,model){
 const a=String(answer),b=String(q.answer);
 if(a===b||!model)return model;
 const mine=T('Your answer','你的答案'),target=T('Check','核對');
 const row=(n,d,label,own)=>fractionStrip(n,d,label,own?'#923711':'#00634b',own?'dashed':'solid');
 let body='',tip='';
 if(q.options){
  if(!q.options.some(o=>o[0]===a))return model;
  if(q.kind==='equal'||q.kind==='equivalent'){
   const equal=q.kind==='equal',words=val=>val==='yes'?T('Same','相同'):T('Different','不同');
   body='<strong>'+mine+' · '+words(a)+'</strong>';
   if(equal){
    const x=Math.min(...q.args),y=Math.max(...q.args);
    const piece=(n,i)=>'<span style="display:block;margin:6px 0">'+T('Piece ','第 ')+(i+1)+T('',' 段')+'<span aria-hidden="true" style="display:block;box-sizing:border-box;width:'+(100*n/y)+'%;height:16px;background:#00634b;border:1px solid #18344e"></span></span>';
    body+=piece(x,q.args.indexOf(x))+piece(y,q.args.lastIndexOf(y));
    tip=T('Line up the left ends. Compare the right ends. ','把左端對齊，再比較右端。')+words(b);
   }else{
    const [x,y,z,w]=q.args;
    body+=row(x,y,T('Top','上方'),false)+row(z,w,T('Bottom','下方'),false);
    tip=T('Compare where the marks end. ','比較兩排記號的終點。')+words(b);
   }
  }else{
   const pair=v=>q.kind==='bounds'?[v==='one'?q.args[1]:0,q.args[1]]:v.split('/').map(Number);
   body=row(...pair(a),mine,true)+row(...pair(b),target,false);
   tip=q.lesson==='p3-equalparts'?T('Split the strip into equal units. Count the units in X.','把紙條分成相等的小格，再數 X 佔多少格。'):
    q.id==='p3-fractionbounds-difficult-2-r2'?T('Remove one counter first. Count the nine left.','先取走一個圓片，再數餘下的九個。'):
    T('Check the final group. Count how many parts the question asks for.','看看最後的一組，再數題目所求的部分。');
  }
 }else{
  if(!/^\d{1,2}$/.test(a))return model;
  const rules={
   'equalparts-normal-2':[4,T('Leave out the first child. 4 − 1 = 3','不計第一個小朋友。4 − 1 = 3')],
   'equalparts-difficult-2':[6,T('Split the wide piece in two. 4 + 2 = 6','把最闊的一段平分成兩份。4 + 2 = 6')],
   'fractionbounds-difficult-1':[9,T('Include both rounds. 7 + 2 = 9','兩次都要計算。7 + 2 = 9')],
   'modelequivalence-normal-1':[8,T('Count only the extra eighths. 4 − 3 = 1','只數新增的八分之一。4 − 3 = 1')],
   'modelequivalence-normal-2':[8,T('Count the eighths to erase. 1/4 = 2/8','數要擦去多少個八分之一。1/4 = 2/8')],
   'modelequivalence-normal-3':[6,T('Count all marked sixths. 2/3 = 4/6','數全部有記號的六分之一。2/3 = 4/6')],
   'modelequivalence-difficult-1':[10,T('Count blank tenths below. 10 − (4 + 1) = 5','數下方的空格。10 − (4 + 1) = 5')],
   'modelequivalence-difficult-2':[10,T('Find the gap in tenths. 6 − 5 = 1','數相差多少個十分之一。6 − 5 = 1')],
   'modelequivalence-difficult-3':[18,T('Count the smaller marked pieces. 2 × 3 = 3 × 2 = 6','數有記號的小格。2 × 3 = 3 × 2 = 6')]
  };
  const rule=rules[q.id.slice(3,-3)];
  if(!rule||+a>rule[0]||+a===+b)return model;
  tip=rule[1];
  const counts=(n,label,own)=>row(+n,rule[0],label,own).replace(/×/g,'•').replace('/'+rule[0]+'</strong>','</strong>');
  body=counts(a,mine,true)+counts(b,target,false);
 }
 return model.replace('</figcaption>','<span class="p3-eq-retry" style="display:block;margin:8px 0">'+body+tip+'</span></figcaption>');
}
function fractionReview(q,T,answer){
 const model=fractions(q,T);
 if(["p3-equalparts","p3-fractionbounds","p3-modelequivalence"].includes(q.lesson))return compareParts(q,T,answer,model);
 if(!model||!['p3-objectfractions','p3-setfractions'].includes(q.lesson)||!/^\d{1,2},\d{1,2}$/.test(String(answer)))return model;
 const [a,b]=String(answer).split(',').map(Number),[x,y]=q.answer.split(',').map(Number);
 const v=q.fractionVisual,whole=v.widths.length,marked=v.selected;
 if(!b||a===x&&b===y)return model;
 let tip='';
 if(a===y&&b===x)tip=T('The counts are reversed. Write the requested count above the total.','兩個數的位置倒轉了。把題目所求的數量寫在上面，總數寫在下面。');
 else if(a*y===b*x&&b<y)tip=T('Same fraction! Here you need the actual counts. Use ','兩個分數的大小相同！這題要用實際數量。分母應是 ')+y+T(' as the denominator.','。');
 else if(a===x&&b===whole&&whole!==y)tip=T('Count only the counters still inside. ','只數仍在框內的圓片。')+whole+' − '+(whole-y)+' = '+y;
 else if(a===x&&(b===y-x||b===x))tip=T('Count both groups for the denominator. ','把兩組的數量相加，得出分母。')+x+' + '+(y-x)+' = '+y;
 else if(b===y&&a===marked&&x!==marked){
  const diff=x-marked;
  if(/-difficult-2-r2$/.test(q.id))tip=T('Find the change needed to reach half. ','求出變成一半所需的改變。')+Math.max(marked,y/2)+' − '+Math.min(marked,y/2)+' = '+x;
  else if(/-normal-1-r2$|objectfractions-difficult-1-r2$/.test(q.id))tip=T('Count the blanks. ','數一數空白的部分。')+y+' − '+marked+' = '+x;
  else tip=T('Update the marked count. ','重新計算有記號的數量。')+marked+(diff>0?' + ':' − ')+Math.abs(diff)+' = '+x;
 }
 else if(b===y&&a===y-x)tip=T('That counts the other part. Subtract it from the whole. ','這是另一部分的數量。用總數減去它。')+y+' − '+a+' = '+x;
 else return model;
 const strip=fractionStrip;
 const box='<span class="p3-fr-retry" style="display:block;margin:8px 0">'+strip(a,b,T('Your answer','你的答案'),'#923711','dashed')+strip(x,y,T('Requested counts','題目所求'),'#00634b','solid')+tip+'</span>';
 return model.replace('</figcaption>',box+'</figcaption>');
}

function fractions(q,T){
 const l=['p3-equalparts','p3-objectfractions','p3-setfractions','p3-fractionbounds','p3-modelequivalence'].indexOf(q.lesson);
 if(l<0||!q.fractionVisual)return '';
 const j=['normal-1','normal-2','normal-3','difficult-1','difficult-2','difficult-3'].indexOf(q.id.split('-').slice(2,4).join('-'));
 const v=q.fractionVisual,{note,row,guide,done}=fractionBoard(T);
 if(l===4){
  let [a,b]=v.a,[c,d]=v.b;
  const pair=()=>{
   row(a,b);row(c,d);guide(a,b);
   note(a+'/'+b+(a*d===b*c?' = ':' ≠ ')+c+'/'+d);
  };
  pair();
  if(j<0)return done(T('Compare the ends of the marked lengths at the dashed line.','沿虛線看看兩條紙帶的標記是否對齊。'));
  if(j===0||j===4){note(c+' + 1 = '+(c+1));c++}
  if(j===1){note('1/4 = 2/8');a--;c-=2}
  if(j===2){note('1/3 = 2/6');a++;c+=2}
  if(j===3){a++;c++;note('+ 1/5     ↓     + 1/10')}
  if(j===5){note('2 × 3 = 3 × 2 = 6');a*=3;b*=3;c*=2;d*=2}
  pair();
  if(j===3)note('10 − 5 = 5');
  return done(j===3?T('Five spaces remain below. One fifth is longer than one tenth.','下排還有五格空白。五分之一比十分之一長。'):T('The second pair shows the new division or marks. The dashed line checks the match.','下面一對顯示改動後的分法或標記。沿虛線核對長度。'));
 }
 const a=v.selected,n=v.widths.length,set=v.kind==='set';
 if(l===0){
  const units=v.widths.reduce((t,x)=>t+x,0);
  row(a,units,'',false,0,v.widths);
  if(j<0)return done(v.widths.every(w=>w===v.widths[0])?T('The numbers give the widths in equal units. All widths match.','數字表示各段的寬度，單位相同。各段一樣寬。'):T('Compare the widths in the same units. They differ, so these are unequal parts.','用相同單位比較，各段寬度不同，所以不是等份。'));
  row(v.widths[0],units);note(j===1?'4 − 1 = 3':v.widths[0]+'/'+units);
  return done(j===1?T('Each blank piece fits one more child.','每段空白可再分給一位小朋友。'):T('Count equal units along the bottom strip. The whole length stays the same.','數下排一樣寬的小格。紙條的總長度不變。'));
 }
 row(a,n,a+'/'+n,set);
 if(j<0){
  if(l===3)note(a+'/'+n+' = '+(a===0?0:1));
  return done(T('Count the crosses first. Count everything inside the outline for the denominator.','先數交叉記號，再數框內的全部，作為分母。'));
 }
 let m=a,d=n,start=0,caption=T('The lower picture shows the new marks. Count all parts again.','下圖顯示改動後的標記。再數全部份數。');
 if(l===3){
  m=[0,n,0,n,n-1,0][j];d=[n,n,n,n,n-1,n/2][j];
  note(['− 6','+ 7','8 − 8 = 0','7 + 2 = 9','10 − 1 = 9','10 ÷ 2 = 5'][j]);
  caption=[T('Turn every marked counter over.','把所有有記號的圓片反轉。'),T('Mark all seven parts.','把七份全部標記。'),T('The lower strip counts only tickets still for sale.','下排只標記仍可出售的票。'),T('Mark the last two to complete the set.','把最後兩個也標記，便是整組。'),T('Remove one counter from both counts.','總數和標記數都要減一。'),T('Pair the blanks. Each new part is twice as wide.','每兩格合成一份，每份的寬度加倍。')][j];
 }else if(j===0||l===1&&j===3){
  m=n-a;start=a;note(n+' − '+a+' = '+m);
  caption=T('The lower crosses pick out just the blanks above.','下排的交叉記號只標出上排的空白部分。');
 }else if(j===4){
  m=Math.abs(a-n/2);start=Math.min(a,n/2);note(Math.max(a,n/2)+' − '+start+' = '+m);
  caption=set?T('Only the new mark is shown below. Five will then be marked.','下排只顯示新增的記號。加上後共五個。'):T('Only the two marks to erase are shown below. Five will remain.','下排只顯示要擦掉的兩個記號，擦掉後剩五個。');
 }else if(set&&j>=3){
  d-=j===3?2:1;if(j===5)m--;
  note(n+' − '+(n-d)+' = '+d);
  caption=T('Removing counters changes the total inside the frame.','取走圓片後，框內的總數也改變了。');
 }else{
  m=j===1?a+(set?3:1):j===2?a-2:n-3;
  note(j===5?'9 − 3 = 6':a+(m>a?' + ':' − ')+Math.abs(m-a)+' = '+m);
 }
 row(m,d,'',set,start);note(m+'/'+d);
 return done(caption);
}


function operationReview(q,T,answer){
 const model=fractionops(q,T),v=String(answer);
 if(!model||v===q.answer)return model;
 const mine=T('Your answer','你的答案'),goal=T('Check','核對');
 const row=(n,d,label,own)=>fractionStrip(n,d,label,own?'#923711':'#00634b',own?'dashed':'solid');
 let body='',tip='';
 if(q.type==='number'){
  const d=q.fractionCompare.a[1];
  if(!/^\d{1,2}$/.test(v)||+v>d||+v===+q.answer)return model;
  const count=(n,label,own)=>row(+n,d,label,own).replace(/×/g,'•').replace('/'+d+'</strong>','</strong>');
  body=count(v,mine,true)+count(q.answer,goal,false);
  tip={
   'samedenominator-normal-1':T('Count only the gap. 6 − 2 = 4','只數相差的格數。6 − 2 = 4'),
   'samedenominator-normal-2':T('Compare unsold buns. 6 − 4 = 2','比較未售出的麵包數量。6 − 4 = 2'),
   'samedenominator-normal-3':T('Half of six is three. Compare 3 with 2.','六的一半是三。比較 3 和 2。'),
   'samedenominator-difficult-1':T('Move one mark. 7 + 1 = 9 − 1','移動一個記號。7 + 1 = 9 − 1'),
   'samedenominator-difficult-2':T('After one move, 10 > 9. After two, 9 < 10.','移一次後，10 > 9。移兩次後，9 < 10。'),
   'samedenominator-difficult-3':T('Pass six, not just reach it. 7 − 4 = 3','要超過六格。7 − 4 = 3'),
   'samenumerator-normal-3':T('Both already show 1/8. Add nothing.','兩條已同樣是 1/8，無須增加。')
  }[q.id.slice(3,-3)];
 }else{
  if(!q.options?.some(o=>o[0]===v))return model;
  if(q.kind==='compare'){
   const [a,b,c,d]=q.args,sign={lt:'&lt;',eq:'=',gt:'&gt;'};
   body='<strong>'+mine+' · '+a+'/'+b+' '+sign[v]+' '+c+'/'+d+'</strong>'+row(a,b,T('First','第一個'),false)+row(c,d,T('Second','第二個'),false);
   tip=T('Compare the ends. ','比較終點。')+a+'/'+b+' '+sign[q.answer]+' '+c+'/'+d;
  }else{
   const pair=x=>x.includes('/')?x.split('/').map(Number):[+x,q.operationVisual.d];
   const [a,b]=pair(v),[c,d]=pair(q.answer);
   body=row(a,b,mine,true)+row(c,d,goal,false);
   if(q.fractionCompare){
    const {a:x,b:y}=q.fractionCompare;
    tip=![x[1],y[1]].includes(b)?T('Use only the two strips shown. Count their parts.','只比較題目中的兩條紙帶，數一數各有多少等份。'):T('The same number of smaller pieces covers less.','份數相同時，每份越小，所佔的部分越少。');
   }else if(b!==d)tip=T('Count the parts in one whole. Keep ','數一個整體的等份，保留分母 ')+d+T(' below the line.','。');
   else tip=T('Your answer has ','你的答案比所求')+(a>c?T('too many parts','多'):T('too few parts','少'))+T(' by ',' ')+Math.abs(a-c)+T('. Count the difference between the ends.',' 份。數一數兩個終點相差多少格。');
  }
 }
 if(!tip)return model;
 return model.replace('</figcaption>','<span class="p3-ops-retry" style="display:block;margin:8px 0">'+body+tip+'</span></figcaption>');
}
function fractionops(q,T){
 const l=['p3-samedenominator','p3-samenumerator','p3-pictureadd','p3-picturesubtract','p3-threefractions'].indexOf(q.lesson);
 if(l<0)return '';
 const j=['normal-1','normal-2','normal-3','difficult-1','difficult-2','difficult-3'].indexOf(q.id.split('-').slice(2,4).join('-'));
 const {row,note,guide,done}=fractionBoard(T);
 if(q.fractionCompare){
  let [a,b]=q.fractionCompare.a,[c,d]=q.fractionCompare.b;
  function pair(){
   row(a,b);row(c,d);guide(a,b);
   note(a+'/'+b+(a*d===b*c?' = ':a*d>b*c?' &gt; ':' &lt; ')+c+'/'+d);
  }
  if(l===0&&j===2){a=b/2;c=2}
  pair();
  if(l===1){
   if(j===2)note('1/8 − 1/8 = 0');
   if(j===5)note(T('Blank ','空白 ')+'3/8   |   7/12');
   return done(a===0?T('Both strips are blank. Both fractions are zero.','兩條都沒有標記，兩個分數都是零。'):j===5||j===4?T('The shorter marked length leaves more blank space.','標記的部分越短，剩下的空白就越長。'):T('Count the same number of pieces. More divisions make each piece smaller.','標記的份數相同。同大的整體分得越多份，每份越小。'));
  }
  if(j===0)note(c+' − '+a+' = '+(c-a));
  if(j===1){note('9 − 5 = 4   |   9 − 3 = 6');note('6 − 4 = 2');return done(T('Compare the blank spaces. Those buns are unsold.','比較空白格，這些包還未售出。'))}
  if(j===3){note('7 + 1     ↑     9 − 1');a++;c--;pair()}
  if(j===4){note('10/12 &gt; 9/12');note('11 − 2     ↓     8 + 2');a-=2;c+=2;pair();return done(T('After one move the top still leads. After two moves the bottom leads.','移一次後上排仍較多，移兩次後下排才較多。'))}
  if(j===5){note('4 + 2 = 6   |   4 + 3 = 7');a+=3;pair();return done(T('Two more only make a tie. Add one more to pass the lower strip.','加兩格只是相等，再加一格才超過下排。'))}
  return done(j===3?T('Moving one mark closes a gap of two.','移動一個記號，上排多一個，下排少一個。'):T('Each space is the same size. Compare the marked counts.','每格一樣大，比較標記的格數。'));
 }
 if(!q.operationVisual)return '';
 const {d,ns,subtract}=q.operationVisual;
 let parts=ns.slice(),cap=subtract?T('Remove from the left. The crosses below are the parts still marked.','由左邊開始取走。下排的交叉記號表示仍有標記的部分。'):T('Join the shares without overlap. The whole keeps the same number of equal parts.','把各部分合起來，不可重疊。整體的等份數不變。');
 if(l===2&&j===5){note('8 − 1 = 7');parts[1]=7-parts[0];cap=T('Leave the last space blank. The new B fills three spaces.','最後一格留空，新的 B 佔三格。')}
 if(l===3&&j===4){note('11 − 7 = 4');parts[1]=4;cap=T('Remove four to leave seven. One space was blank from the start.','取走四格才剩七格。原本已有一格空白。')}
 if(l===4&&j===3){parts[2]=d-parts[0]-parts[1];note('10 − 2 − 3 = 5');cap=T('Keep A and B. Fill every other space with C.','保留 A 和 B，其餘各格都填上 C。')}
 if(l===4&&j===5){parts=[3,3,2];note('4 − 1 − 1 = 2');cap=T('Give one space from C to A and one to B.','從 C 分一格給 A，再分一格給 B。')}
 const removed=subtract?parts.slice(1).reduce((a,b)=>a+b,0):0;
 const total=subtract?parts[0]-removed:parts.reduce((a,b)=>a+b,0);
 const letters=[];
 for(let i=subtract?1:0;i<parts.length;i++)for(let k=0;k<parts[i];k++)letters.push(String.fromCharCode((subtract?64:65)+i));
 if(subtract)while(letters.length<parts[0])letters.push('×');
 if(subtract)note(T('Start ','原有 ')+parts[0]+'/'+d);
 row(letters.length,d,'',false,0,null,letters,removed);
 note(parts.join(subtract?' − ':' + ')+' = '+total);
 if(l===3&&j===2){
  row(removed,d,'',false,0,null,['×','×','×','×','×','','','×','×']);
  note('5 + 2 = 7');note('7/9');
  return done(T('Combine the five cleared spaces and the two original blanks.','把清空的五格和原來的兩格空白合計。'));
 }
 if(l===2&&(j===1||j===4)){
  row(d-total,d,'',false,total);note(d+' − '+total+' = '+(d-total));note((d-total)+'/'+d);
  return done(T('Only the blank space can still be filled.','只有空白的部分還可填上。'));
 }
 if(l===2&&j===2){row(total+1,d);note('7/9 + 1/9 = 8/9');return done(T('Add one more ninth to the seven already walked.','已走了九分之七，再走九分之一。'))}
 const target=l===2&&j===5||l===4&&(j===3||j===5),m=target?parts.at(-1):l===3&&j===4?removed:total;
 row(m,d,'',false,target?total-m:l===3&&j===4?0:removed);
 note((target?(l===2?'B = ':'C = '):'')+m+'/'+d);
 return done(cap);
}

function bars(q,T){
 const l=['p3-barparts','p3-barone','p3-barscales','p3-barcompare','p3-bartally','p3-barbuild'].indexOf(q.lesson);
 if(l<0)return '';
 const j=['normal-1','normal-2','normal-3','difficult-1','difficult-2','difficult-3'].indexOf(q.id.split('-').slice(2,4).join('-'));
 const names=[T('Walk','步行'),T('Bus','巴士'),T('Train','鐵路')],ink='#173958',blue='#165976',gold='#91340c';
 let body='',y=8,alt=[];
 function label(x,h,s,size=18,c=ink){body+='<text x="'+x+'" y="'+h+'" fill="'+c+'" font-size="'+size+'">'+s+'</text>'}
 function note(s){label(150,y+20,s,s.length>21?16:20);alt.push(s);y+=31}
 function box(x,h,w,b,c='white',stroke=ink){body+='<rect x="'+x+'" y="'+h+'" width="'+w+'" height="'+b+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="1.6"/>'}
 function finish(cap){return diagram(body,alt.join(' · '),cap,y+5)}
 function chart(values,scale,focus=[],dots=false,min=6){
  const n=Math.max(min,...values.map(a=>a/scale)),step=186/n;
  alt.push(names.map((s,i)=>s+' '+values[i]).join(', '));
  if(!dots){
   for(let k=0;k<=n;k++)label(69+k*step,y+15,k*scale,16);
   y+=21;
  }
  values.forEach((v,i)=>{
   const on=focus.includes(i);
   if(on){box(4,y,291,33,'#fff1d9',gold)}
   label(34,y+23,names[i],17,on?gold:ink);
   if(dots){
    for(let k=0;k<v;k++){
     const x=78+k*24+(k>=5?10:0);
     body+='<circle cx="'+x+'" cy="'+(y+16)+'" r="8" fill="'+blue+'"/>';
    }
    if(v>=5)box(66,y+4,120,24,'none',gold);
   }else{
    for(let k=0;k<n;k++)box(69+k*step,y+6,step,21,k<v/scale?blue:'white',k<v/scale?'#c4dfeb':'#879cad');
    body+='<path d="M'+(69+step*v/scale)+' '+(y+2)+'v29" stroke="'+ink+'" stroke-width="3"/>';
   }
   label(275,y+23,v,19);y+=37;
  });
 }
 function grid(scale,steps,count=6){
  const step=240/count;
  for(let i=0;i<count;i++)box(30+step*i,y,step,21,i<steps?blue:'white','#95a8b5');
  for(let i=0;i<=count;i++)label(30+step*i,y+42,i*scale,17);
  y+=54;
 }
 const k=q.kind,a=q.args?.[0];
 if(l===5){
  if(j<0||j===1||j===3||j===5){
   const goal=j===3?25:j>=0?12:a;
   note(T('Largest count ','最大數量 ')+goal);
   for(const s of [1,2,5]){
    const fits=goal<=6*s;
    note('6 × '+s+' = '+6*s+(fits?' ≥ ':' &lt; ')+goal);
    const width=210/30;
    for(let i=0;i<6;i++)box(19+i*s*width,y,s*width,21,fits?blue:'#fee5cd','#8196a8');
    body+='<path d="M'+(19+goal*width)+' '+(y-6)+'v33" stroke="white" stroke-width="5"/>';
    body+='<path d="M'+(19+goal*width)+' '+(y-6)+'v33" stroke="'+gold+'" stroke-width="3" stroke-dasharray="5 2"/>';
    label(262,y+17,fits?'✓':'×',22,fits?ink:gold);y+=34;
   }
   if(j===3)note('10÷5=2 | 15÷5=3 | 25÷5=5');
   if(j===1)note('6 × 2 = 12');
   if(j===5)note('12 ÷ 6 = 2');
   return finish(T('Each row has six intervals. The dashed mark is the target. A tick means the grid reaches it.','每行有六格。虛線是目標數量，剔號表示六格足夠。'));
  }
  if(j===0){grid(2,5);note('10 ÷ 2 = 5')}
  if(j===2){grid(5,4,5);note('25 − 5 = 20')}
  if(j===4){grid(2,3,3);grid(4,3,3);note('12 − 6 = 6')}
  return finish(T('Read from zero to the end of the shaded part. Check the value of each step.','從零讀至陰影末端，留意每格代表多少。'));
 }
 const v=q.barVisual,values=v?.values||[0,1,2].map(n=>q.rawCards.filter(x=>x===n).length);
 const scale=v?.scale||1,[w,b,t]=values;
 const focus=k==='difference'?q.args:['read','zero','tally'].includes(k)?[a]:l===0&&j===1?[0,1]:l===4&&j===2?[0,1]:[];
 const dots=l===4||k==='zero'||l===0&&[0,2].includes(j);
 const min=l===1&&j===4?7:6;
 chart(values,scale,focus,dots,min);
 let caption=dots?T('Each dot counts one. A frame around five dots makes one group of five.','每點代表一個，框內五點是一組。'):T('Read from zero. Each interval represents '+scale+' '+(scale===1?'pupil.':'pupils.'),'從零開始讀，每格代表 '+scale+' 人。');
 if(dots&&Math.max(...values)<5)caption=T('Count one per dot. Keep a row even for zero.','每點代表一個。即使數量是零，也保留該行。');
 if(k==='read')note(values[a]/scale+' × '+scale+' = '+values[a]);
 if(k==='total')note(values.join(' + ')+' = '+(w+b+t));
 if(k==='difference'){
  const [hi,lo]=q.args.map(i=>values[i]).sort((x,z)=>z-x);
  note(hi+' − '+lo+' = '+(hi-lo));
 }
 if(k==='parts')caption=T('Follow each bar from zero to its end mark. Longer bars represent more pupils.','由零讀到每條棒的末端。棒越長，人數越多。');
 if(k==='unit')note(T('Pupils','學生人數'));
 if(j<0)return finish(caption);
 const sums=[
 ['4 + 3 + 0 = 7','6 = 6 &gt; 5','3','2 + 2 + 1 = 5','10 − 5 = 5','3 − 2 = 1'],
 ['4 + 3 = 7','6 − 5 = 1','2 + 3 = 5','5 − 1 = 3 + 1','7 − 5 = 2','4 − (4 − 2) = 2'],
 ['20 − 15 = 5','12 + 10 = 22','5 + 10 = 15','5 × 2 − 5 = 5','30 ÷ 2 = 15','2 × (8 − 6) = 4'],
 ['20 − (15 + 0) = 5','6 + 6 − 5 = 7','6 ÷ 2 = 3','25 − 15 = 10','12 ÷ 3 = 4',T('2 each','各移 2 人')+' → 4, 6, 6'],
 ['6 − 5 = 1','5 − (1 + 1) = 3','2 ≥ 2   |   3 ≥ 2','5 − 4 = 1','4 + 4 = 8','5 + 2 + 3 = 10']
 ];
 note(String(sums[l][j]));
 if(l===0){
  if(j===2)caption=T('Count the three dots beside Train.','數鐵路旁的三點。');
  if(j===1)caption=T('Two bars tie for the highest value.','兩條棒同樣最長。');
  if(j===3){
   for(let i=0;i<3;i++){box(52+70*i,y,56,28);box(52+70*i,y,i===2?28:56,28,blue)}
   y+=35;caption=T('One picture stands for two pupils. Count two full pictures and one half.','每個圖代表兩人。共有兩個完整的圖和半個圖。');
  }
  if(j===4)caption=T('Widening the bar leaves its end at five.','棒加闊了，末端仍在 5。');
  if(j===5)caption=T('Keep the Walk label even when its count is zero.','步行人數是零，也要保留標籤。');
 }
 if(l===1&&j>=3){chart([[4,4,1],[7,1,6],[2,2,4]][j-3],1,[],false,min);caption=T('Compare the original counts above with the new counts below.','上圖是原來的人數，下圖是改動後的人數。')}
 if(l===2&&j>=4){
  const count=j===4?15:8;
  for(let i=0;i<count;i++)box(15+270*i/count,y,270/count,24,i>=6&&j===5?'#ffdfbf':blue,'#9eb5bf');
  y+=31;
  caption=j===4?T('The new strip needs fifteen intervals of two for the same thirty pupils.','改為每格兩人，同樣三十人要用十五格。'):T('At one per interval both bars need two extra spaces each.','改為每格一人，兩條棒各要多兩格。');
 }
 if(l===3&&j>=3){
  if(j===4)note('4 − 1 = 3');
  if(j===5)note(T('3 each','各移 3 人')+' → 6, 5, 5');
  chart([[15,15,15],[4,4,4],[6,5,5]][j-3],j===3?5:1);
  caption=j===5?T('Two from each is too few. Move three from each. The lower chart uses one pupil per interval.','各移兩人仍不足。各移三人後，步行人數最多。下圖每格一人。'):T('The lower chart shows the equal groups after pupils switch.','下圖顯示轉換後三組人數相等。');
 }
 if(l===4&&j===3)caption=T('One Bus card counted as Walk would make the incorrect tally of four each.','把一張巴士卡誤算為步行，就會錯記成每組四張。');
 if(l===4&&j===4)chart([4,4,4],1,[],true);
 return finish(caption);
}


function dayReview(q,T,answer){
 const model=clock24(q,T);
 if(!model||answer==null||answer===q.answer)return model;
 const option=k=>q.options?.find(o=>o[0]===k);
 const label=k=>T(...option(k)[1]).replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const card=(mine,body)=>'<span style="display:block;padding:6px;margin:6px 0;background:white;overflow-wrap:anywhere;border-radius:8px;border:2px '+(mine?'dashed #923711;color:#823210':'solid #00634b;color:#005943')+'"><strong>'+ (mine?T('Your answer','你的答案'):T('Check','核對'))+'</strong> · '+body+'</span>';
 let cards,tip;
 if(q.type==='choice'&&!option(answer))return model;
 if(q.lesson==='p3-daycontext'){
  const id=q.id;
  cards=card(true,label(answer))+card(false,label(q.answer));
  if(id.includes('difficult-2'))tip=T('Follow the date change. Friday 24:00 = Saturday 00:00.','留意日期轉換。星期五 24:00 就是星期六 00:00。');
  else if(id.includes('normal-1')||id.includes('normal-2'))tip=T('Match the weekday first. Then check morning or evening.','先核對星期幾，再看是上午還是晚上。');
  else if(id.includes('difficult-1')||q.args&&q.kind==='context-date')tip=T('Circle both dates. The readings match but the dates differ.','圈出兩個日期。鐘面相同，日期不同。');
  else if(q.args&&q.kind==='context-pair')tip=T('Compare the hours. The second is 12 hours later.','比較小時。第二個時間遲了 12 小時。');
  else tip=T('Both readings fit the clock. Ask which half of the day.','兩個時間都符合鐘面。問清楚是上午還是下午。');
 }else{
  const choice=q.kind==='to12';
  if(!choice&&!/^(?:(?:[01]\d|2[0-3]):[0-5]\d|24:00)$/.test(String(answer)))return model;
  const minutes=k=>choice?Number(k):60*Number(k.slice(0,2))+Number(k.slice(3));
  const x=minutes(String(answer)),y=minutes(q.answer);
  if(x===y||![x,y].every(n=>Number.isInteger(n)&&n>=0&&n<=1440))return model;
  const row=(n,k,mine)=>{
   const digits=[Math.floor(n/60),n%60].map((d,i)=>'<span style="display:inline-block;padding:0 4px;border-bottom:3px '+((i?x%60!==y%60:Math.floor(x/60)!==Math.floor(y/60))?'double currentColor':'solid transparent')+'">'+String(d).padStart(2,'0')+'</span>').join(':');
   const axis='<span aria-hidden="true" style="display:block;margin:11px 9px 6px;position:relative;height:4px;background:#c6d4dc"><span style="position:absolute;left:50%;top:-3px;height:10px;border-left:1px solid #324558"></span><span data-stamp="'+n+'" style="position:absolute;left:'+n*100/1440+'%;width:12px;height:12px;top:-4px;margin-left:-6px;background:currentColor;'+(mine?'transform:rotate(45deg)':'border-radius:50%')+'"></span></span><span aria-hidden="true" style="display:flex;justify-content:space-between;font-size:13px"><span>00</span><span>12</span><span>24</span></span>';
   return card(mine,(choice?label(k)+'<br>':'')+'<b style="white-space:nowrap;font:700 19px monospace">'+digits+'</b>'+axis);
  };
  cards=row(x,answer,true)+row(y,q.answer,false);
  if(q.lesson==='p3-dayends')tip=T('Use the given date. 00 starts the day, 12 is noon and 24 ends the day.','按指定日期看。00 時是一天的開始，12 時是正午，24 時是一天的結束。');
  else if(x===1440)tip=T('24:00 marks the end of the day. Check the requested hour.','24:00 是一天的結束。再核對題目的小時。');
  else if(Math.abs(x-y)===720)tip=T('Same minutes, 12 hours apart. Check a.m. or p.m.','分鐘相同，相差 12 小時。核對是上午還是下午。');
  else if(Math.floor(x/60)===y%60&&Math.floor(y/60)===x%60)tip=T('The pairs are reversed. Put hours on the left and minutes on the right.','兩組數字倒轉了。左邊寫小時，右邊寫分鐘。');
  else if(x%60!==y%60)tip=T('Check the underlined digits. Keep the minute pair on the right when converting.','核對有底線的數字。轉換時，右邊的分鐘要保持不變。');
  else tip=T('The minutes match. Count the hours from midnight on the strip.','分鐘相同。在時間線上從午夜開始數小時。');
 }
 return model.replace('</figcaption>','<span class="p3-day-retry" style="display:block">'+cards+tip+'</span></figcaption>');
}
function clock24(q,T){
 const l=['p3-daycontext','p3-hourminutepairs','p3-twelve24','p3-twentyfour12','p3-dayends'].indexOf(q.lesson);
 if(l<0)return '';
 const j=['normal-1','normal-2','normal-3','difficult-1','difficult-2','difficult-3'].indexOf(q.id.split('-').slice(2,4).join('-'));
 const ink='#173958',rust='#983c11',blue='#105673',pad=n=>String(n).padStart(2,'0');
 const day=i=>T(['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][(i+7)%7],'星期'+'一二三四五六日'[(i+7)%7]);
 const stamp=m=>pad(Math.floor(m/60))+':'+pad(m%60);
 const reading=m=>{
  const hours=Math.floor(m/60),digits=(hours%12||12)+':'+pad(m%60);
  return T(digits+(m<720?' a.m.':' p.m.'),(hours<5?'凌晨':hours<12?'上午':hours===12?'中午':hours<18?'下午':'晚上')+digits);
 };
 let svg='',alt=[];
 function text(x,y,s,size=20,c=ink){
  svg+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'">'+s+'</text>';alt.push(s);
 }
 function line(x,y,u,v,c=ink,w=2){svg+='<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>'}
 function panel(x,y,w,h,hot=false){svg+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+(hot?'#ffefd5':'#e6f4fa')+'" stroke="'+(hot?rust:ink)+'" stroke-width="'+(hot?3:1.5)+'"/>'}
 function finish(h,c){return diagram(svg,alt.join(' · '),c,h)}
 function dial(m){
  const x=83,y=84,p=(i,r)=>[x+r*Math.sin(i*Math.PI/30),y-r*Math.cos(i*Math.PI/30)];
  svg+='<circle cx="83" cy="84" r="74" fill="white" stroke="'+ink+'" stroke-width="2"/>';
  for(let i=0;i<60;i++)line(...p(i,i%5?70:65),...p(i,73),ink,i%5?1:2);
  for(let i=1;i<=12;i++){
   const [u,v]=p(i*5,53);
   svg+='<text x="'+u+'" y="'+(v+5)+'" font-size="15" fill="'+ink+'">'+i+'</text>';
  }
  line(x,y,...p(m/12,29),ink,7);
  line(x,y,...p(m%60,41),'white',5);
  line(x,y,...p(m%60,41),rust,3);
  line(...p(m%60,65),...p(m%60,74),rust,4);
  svg+='<circle cx="83" cy="84" r="4" fill="'+ink+'"/>';
 }
 function seam(i,end,both=false){
  panel(7,12,132,70,end||both);panel(161,12,132,70,!end||both);
  text(73,39,day(i));text(227,39,day(i+1));
  text(73,69,'24:00',23);text(227,69,'00:00',23);
  line(73,83,150,121);line(227,83,150,121);
  line(20,121,280,121);line(150,112,150,130,rust,6);
  text(150,157,T('One instant','同一刻'),19);
  return finish(169,T('The end of one day is the start of the next. Change the date when switching labels.','一天的結束就是翌日的開始。轉換這兩個標籤時，日期也要改。'));
 }
 if(l===4){
  const i=j<0?q.args[0]%7:[5,6,0,2,5,1][j],m=j<0?q.args[1]:[720,1440,0,1440,0,720][j];
  if(m!==720)return seam(m===0?i-1:i,m===1440);
  text(150,25,day(i));panel(28,46,122,33);panel(150,46,122,33,true);
  text(89,69,T('12 h','12 小時'),17);text(211,69,T('12 h','12 小時'),17);
  [28,150,272].forEach((x,k)=>{line(x,40,x,87,k===1?rust:ink,3);text(x,109,stamp(k*720),17)});
  text(150,139,T('Noon','中午'),20,rust);
  return finish(152,T('Noon is halfway through the day. Midnight is at either end.','中午在一天的正中間，兩端都是午夜。'));
 }
 if(l===0&&j===4)return seam(4,true,true);
 let m;
 if(l===0)m=j<0?q.args[0]*60+q.args[1]:[435,500,390,1085,1440,580][j];
 else m=j<0?q.args[0]:[[],[424,965,1230,848,1263,1087],[925,486,755,15,1329,728],[810,1199,62,1439,1210,675]][l][j];
 dial(m);
 if(l===0&&((j<0&&q.kind==='context-date')||j===3)){
  text(229,32,day(0));text(229,60,stamp(m),22);text(229,91,T('↓ 24 h','↓ 24 小時'),17,rust);
  text(229,123,day(1));text(229,151,stamp(m),22);
  return finish(171,T('The hands match, but a whole day has passed.','時針和分針的位置相同，卻已過了一整天。'));
 }
 if(l===0&&j!==0){
  const d=j===1?4:j===2?6:j===5?3:0;
  text(229,26,j<0&&q.kind==='context'?T('Same dial','同一鐘面'):day(d),17);
  panel(168,37,123,51);panel(168,100,123,51,j===1);
  text(229,58,T('a.m.','上午'),16);text(229,81,stamp(m),21);
  text(229,120,T('p.m.','下午／晚上'),16);text(229,144,stamp(m+720),21);
  return finish(168,j===1?T('For the evening film, add 12 to the hour. Keep 20 minutes.','晚場的時數加 12，分鐘數仍是 20。'):T('These readings are twelve hours apart. The hands alone cannot tell them apart.','兩個時刻相隔十二小時。單看指針不能分辨時段。'));
 }
 const h=Math.floor(m/60),mins=m%60;
 text(229,30,l===0?day(1):T('12-hour','12 小時制'),17);
 text(229,60,reading(m),20);
 text(229,90,l===1?'↓':h>12?(l===3?h+' − 12 = '+(h-12):(h-12)+' + 12 = '+h):h===0?(l===3?'00 → 12':'12 → 00'):l===3?pad(h)+' → '+h:h+' → '+pad(h),17,rust);
 panel(169,104,51,44,true);panel(240,104,51,44);
 text(195,134,pad(h),24);text(230,134,':',24);text(265,134,pad(mins),24);
 text(195,170,T('Hour','時'),16);text(265,170,T('Min','分'),16);
 let cap=T('The short hand gives the hour. The long hand gives the minutes. Keep both minute digits.','短針指示小時，長針指示分鐘。分鐘數保留兩位。');
 if(l===1&&j>=3)cap=[T('Reverse the minute digits. 80 becomes 08.','分鐘的兩個數字倒轉，80 變成 08。'),T('Swap the two boxes back. The hour is 21.','把兩格交換回來，時數是 21。'),T('The missing digit is zero because 0 + 7 = 7.','因為 0 + 7 = 7，缺少的數字是 0。')][j-3];
 if(l===2||l===3)cap=h===0?T('The first hour after midnight uses 00 in 24-hour time.','午夜起首一小時，24 小時制的時數是 00。'):h===12?T('Keep 12 during the hour starting at noon.','由中午十二時起的一小時，時數仍是 12。'):T('Check the day part. Only the hour can change. Keep the minutes.','先看時段。只有時數可能改變，分鐘數不變。');
 return finish(182,cap);
}



const retryCard=T=>(mine,body)=>'<span style="display:block;padding:6px;margin:6px 0;background:white;overflow-wrap:anywhere;border-radius:8px;border:2px '+(mine?'dashed #923711;color:#823210':'solid #00634b;color:#005943')+'"><strong>'+(mine?T('Your answer','你的答案'):T('Check','核對'))+'</strong> · '+body+'</span>';
function barReview(q,T,answer){
 const model=bars(q,T);
 if(!model||answer==null||String(answer)===String(q.answer))return model;
 const card=retryCard(T),[x,y]=q.args||[],k=q.kind;
 let mine,check,tip;
 if(q.type==='choice'){
  const label=v=>q.options.find(o=>o[0]===v)?.[1];
  if(!label(answer))return model;
  mine=T(...label(answer));check=T(...label(q.answer));
  if(k==='fit'||k==='fit-only'){
   const end=v=>'<br>6 × '+v+' = '+6*v+(6*v<x?' &lt; ':' ≥ ')+x;
   mine+=end(answer);check+=end(q.answer);
   tip=k==='fit'?T('Your scale fits. Find the grid that stops short of ','這個刻度放得下。找出最大值不足以下數目的格紙：')+x+T('.','。'):T('Your grid ends too soon. Reach at least ','格紙的最大值不足。最少要達到 ')+x+T('.','。');
  }else tip=k==='unit'?T('Look at what is counted. Each pupil makes one choice.','看看統計的是甚麼。每人選一項。'):T('Trace the bar from zero to its end. Changing the width or colour leaves the end in place.','由零看到棒的末端。改變闊度或顏色不會改變末端的位置。');
 }else{
  const n=Number(answer),g=Number(q.answer);
  if(!/^\d{1,4}$/.test(String(answer))||n===g)return model;
  const bar=v=>v+'<span aria-hidden="true" style="display:block;background:#e7edf1;margin:5px 0;height:11px"><span data-amount="'+v+'" style="display:block;height:100%;background:currentColor;width:'+100*v/Math.max(n,g)+'%"></span></span>';
  mine=bar(n);check=bar(g);
  const d=Math.abs(n-g),v=q.barVisual,values=v?.values||[0,1,2].map(i=>q.rawCards?.filter(c=>c===i).length);
  tip=T(d+(n>g?' too high. ':' too low. '),(n>g?'多了 ':'少了 ')+d+'。');
  if(k==='read'||k==='zero'||k==='tally'){
   const names=[T('Walk','步行'),T('Bus','巴士'),T('Train','鐵路')];
   const other=values.indexOf(n);
   if(k==='read'&&v.scale>1&&n===g/v.scale)tip+=T('That counts gaps. Multiply by the scale. ','這是格數。乘以每格代表的人數。');
   else if(other>=0)tip+=T('That matches '+names[other]+'. Check '+names[x]+'. ','這是「'+names[other]+'」的數目。再看「'+names[x]+'」。');
   if(k==='tally')tip+=T('Mark each matching card once.','把每張符合的卡逐一標記。');
   else if(!g)tip+=T('The bar ends at zero.','棒的末端在零。');
   else if(k==='zero')tip+=T('Draw one picture per pupil.','每人畫一個圖案。');
   else tip+=names[x]+' · '+g/v.scale+' × '+v.scale+' = '+g;
  }else if(k==='total')tip+=T('Add all three counts. ','把三項人數相加。')+values.join(' + ')+' = '+g;
  else if(k==='difference')tip+=T('Compare the two ends. ','比較兩棒末端的差距。')+Math.max(values[x],values[y])+' − '+Math.min(values[x],values[y])+' = '+g;
  else{
   const j=Number(q.id.split('-')[3])-1+3*Number(q.id.includes('-difficult-'));
   const steps={
    parts:['4 + 3 + 0','6 = 6 > 5','Train · 3','5 = 2 × 2 + 1','10 − 5','3 − 2'],
    one:['4 + 3','6 − 5','2 + 3','(5 − 3) ÷ 2','6 + 1 − 5','4 − (4 − 2)'],
    scales:['20 − 15','12 + 10','5 + 10','5 × 2 − 5','30 ÷ 2','(8 − 6) × 2'],
    compare:['20 − (15 + 0)','6 + 6 − 5','6 ÷ 2','(25 − 5) ÷ 2','(5 − 4) + (6 − 4)','3 + 3 > 8 − 3'],
    tally:['6 = 5 + 1','5 − (1 + 1)','2 ≥ 2 · 3 ≥ 2','5 − 4','4 + 4','1 + 1'],
    build:['10 ÷ 2','12 ÷ 6','25 − 5','6 × 5 ≥ 25','3 × (4 − 2)','12 ÷ 6']
   };
   const l=q.lesson.slice(6);
   if(l==='parts')tip+=[T('Include every category.','包括全部類別。'),T('Count both bars tied for first.','兩棒並列第一，都要數。'),T('Read Train only.','只看鐵路。'),T('Count pairs. Leave out the half picture.','每兩人一組，半個圖案不計。'),T('Width cannot change the count.','闊度不影響人數。'),T('Keep the zero category.','保留人數為零的類別。')][j];
   else if(l==='build'||l==='scales')tip+=T('Check how much each gap represents.','先看每格代表多少。');
   else if(l==='tally')tip+=T('Sort the cards by choice first.','先按選項把卡分類。');
   else if(j>=3)tip+=l==='one'&&j===4?T('Beat the highest count by one.','要比最高人數多一人。'):T('Subtract from one group and add to the other.','一組減少，另一組加回相同人數。');
   else tip+=T('Read the named bars against the scale.','按刻度讀出題目指定的棒。');
   const expression=steps[l]?.[j]?.replace('Train',T('Train','鐵路'));
   if(expression)tip+='<b style="display:block">'+expression+(/[=≥>·]/.test(expression)?'':' = '+g)+'</b>';
  }
 }
 return model.replace('</figcaption>','<span class="p3-bar-retry" style="display:block">'+card(true,mine)+card(false,check)+tip+'</span></figcaption>');
}

const mdChoices={
 "p3-estimateproducts-together-1": [
  291,
  300,
  3
 ],
 "p3-estimateproducts-easy-1": [
  48,
  50,
  3
 ],
 "p3-estimateproducts-easy-3": [
  189,
  200,
  4
 ],
 "p3-mcheck-11": [
  493,
  500,
  4
 ]
};
const mdSteps={
 "p3-shareplaces-normal-1-r2": "63 ÷ 3",
 "p3-shareplaces-normal-2-r2": "93 ÷ 3",
 "p3-shareplaces-normal-3-r2": "82 ÷ 2",
 "p3-shareplaces-difficult-1-r2": "66 ÷ 6",
 "p3-shareplaces-difficult-2-r2": "(21 × 4 − 4) ÷ 10",
 "p3-shareplaces-difficult-3-r2": "(96 − 66) ÷ 3",
 "p3-exchangequotient-normal-1-r2": "408 ÷ 4",
 "p3-exchangequotient-normal-2-r2": "515 ÷ 5",
 "p3-exchangequotient-normal-3-r2": "735 ÷ 5",
 "p3-exchangequotient-difficult-1-r2": "816 ÷ 8",
 "p3-exchangequotient-difficult-2-r2": "(211 × 4 − 804) ÷ 10",
 "p3-exchangequotient-difficult-3-r2": "625 − 120 × 5",
 "p3-divisionremainders-difficult-2-r2": "118 × 6 − 704",
 "p3-divisionremainders-difficult-3-r2": "150 × 4 + 3",
 "p3-divisionchain-normal-1-r2": "144 ÷ (3 × 4)",
 "p3-divisionchain-normal-2-r2": "168 ÷ (4 × 3)",
 "p3-divisionchain-normal-3-r2": "216 ÷ (6 × 3)",
 "p3-divisionchain-difficult-1-r2": "360 ÷ (5 × 8)",
 "p3-divisionchain-difficult-2-r2": "432 ÷ 8 ÷ 9",
 "p3-divisionchain-difficult-3-r2": "864 ÷ (8 × 9)",
 "p3-divisionstories-normal-1-r2": "24 + 1",
 "p3-divisionstories-normal-2-r2": "(169 − 1) ÷ 8",
 "p3-divisionstories-normal-3-r2": "24 × 8 − 185",
 "p3-divisionstories-difficult-1-r2": "35 × 7 − 239",
 "p3-divisionstories-difficult-2-r2": "31 × 9 − 275",
 "p3-divisionstories-difficult-3-r2": "168 ÷ 7 − 168 ÷ 8",
 "p3-estimatedivision-together-1": "400 ÷ 4",
 "p3-estimatedivision-together-2": "180 ÷ 6",
 "p3-estimatedivision-easy-1": "120 ÷ 3",
 "p3-estimatedivision-easy-2": "160 ÷ 4",
 "p3-estimatedivision-easy-3": "200 ÷ 5",
 "p3-estimatedivision-normal-1-r2": "280 ÷ 7",
 "p3-estimatedivision-normal-2-r2": "450 ÷ 9",
 "p3-estimatedivision-normal-3-r2": "420 ÷ 6",
 "p3-estimatedivision-difficult-1-r2": "640 − 638",
 "p3-estimatedivision-difficult-2-r2": "(719 − 8) ÷ 9",
 "p3-estimatedivision-difficult-3-r2": "80 + 1",
 "p3-dcheck-11": "480 ÷ 6",
 "p3-dcheck-12": "240 ÷ 8",
 "p3-splitproduct-normal-2-r2": "2 × 40",
 "p3-splitproduct-difficult-1-r2": "23 × 3 − 63",
 "p3-splitproduct-difficult-2-r2": "(84 ÷ 2 − 2) ÷ 10",
 "p3-splitproduct-difficult-3-r2": "2 × (41 − 32)",
 "p3-carryproduct-normal-2-r2": "(5 × 7 − 5) ÷ 10",
 "p3-carryproduct-difficult-1-r2": "36 × 4 − 124",
 "p3-carryproduct-difficult-2-r2": "141 ÷ 3 − 40",
 "p3-carryproduct-difficult-3-r2": "30 ÷ 6",
 "p3-threeproduct-difficult-1-r2": "(340 − 304) × 5",
 "p3-threeproduct-difficult-2-r2": "(1224 ÷ 4 − 306) ÷ 10",
 "p3-threeproduct-difficult-3-r2": "3 + 1",
 "p3-groupfactors-together-1": "2 × 12 × 3",
 "p3-groupfactors-together-2": "3 × 14 × 2",
 "p3-groupfactors-easy-1": "2 × 11 × 4",
 "p3-groupfactors-easy-2": "3 × 10 × 5",
 "p3-groupfactors-easy-3": "4 × 12 × 2",
 "p3-groupfactors-normal-1-r2": "5 × 2 × 13",
 "p3-groupfactors-normal-2-r2": "2 × 4 × 16",
 "p3-groupfactors-normal-3-r2": "3 × 2 × 22",
 "p3-groupfactors-difficult-1-r2": "4 × 3",
 "p3-groupfactors-difficult-2-r2": "(5 × 4 × 8) ÷ (2 × 10)",
 "p3-groupfactors-difficult-3-r2": "2 × 18",
 "p3-productstories-together-1": "4 × 18",
 "p3-productstories-together-2": "5 × 23",
 "p3-productstories-easy-1": "3 × 16",
 "p3-productstories-easy-2": "4 × 25",
 "p3-productstories-easy-3": "6 × 32",
 "p3-productstories-normal-1-r2": "4 × 108 − 16",
 "p3-productstories-normal-2-r2": "3 × 205 + 30",
 "p3-productstories-normal-3-r2": "(5 − 1) × 136",
 "p3-productstories-difficult-1-r2": "1500 − 6 × 247",
 "p3-productstories-difficult-2-r2": "(3 × 3 + 2) × 26",
 "p3-productstories-difficult-3-r2": "7 × 42 − 6 × 47",
 "p3-estimateproducts-together-1": "",
 "p3-estimateproducts-together-2": "2 × 412",
 "p3-estimateproducts-easy-1": "",
 "p3-estimateproducts-easy-2": "62 × 4",
 "p3-estimateproducts-easy-3": "",
 "p3-estimateproducts-normal-1-r2": "3 × 300",
 "p3-estimateproducts-normal-2-r2": "5 × (100 − 97)",
 "p3-estimateproducts-normal-3-r2": "200 × 4",
 "p3-estimateproducts-difficult-1-r2": "6 × (400 − 398)",
 "p3-estimateproducts-difficult-2-r2": "(607 − 600) × 3",
 "p3-estimateproducts-difficult-3-r2": "80 − 14 ÷ 7",
 "p3-mcheck-7": "3 × 17 × 4",
 "p3-mcheck-8": "4 × 23 × 2",
 "p3-mcheck-9": "6 × 127",
 "p3-mcheck-10": "3 × 4 × 19",
 "p3-mcheck-11": "",
 "p3-mcheck-12": "602 × 3"
};
const arithSteps={...mdSteps,
 "p3-fouradd-normal-1-r2": "8002 − 3456 − 1789",
 "p3-fouradd-normal-2-r2": "4207 + 1865 − 2988",
 "p3-fouradd-normal-3-r2": "7001 − (3658 − 1209)",
 "p3-fouradd-difficult-1-r2": "7293 − 2468 − 3579",
 "p3-fouradd-difficult-2-r2": "4758 + 2687 + 1555",
 "p3-fouradd-difficult-3-r2": "3968 − 3768",
 "p3-brackets-normal-1-r2": "2 × (26 + 14)",
 "p3-brackets-normal-2-r2": "3 × (25 + 19)",
 "p3-brackets-normal-3-r2": "(8 − 3) × (6 + 2)",
 "p3-brackets-difficult-1-r2": "(3 − 1) × 16",
 "p3-brackets-difficult-2-r2": "84 − 96 ÷ 2",
 "p3-brackets-difficult-3-r2": "9 × 2",
 "p3-mixedpriority-normal-1-r2": "96 − 18 × 5",
 "p3-mixedpriority-normal-2-r2": "4 × 16 + 3 × 23",
 "p3-mixedpriority-normal-3-r2": "5 × 32 − 4 × 27",
 "p3-mixedpriority-difficult-1-r2": "205 × (3 − 1)",
 "p3-mixedpriority-difficult-2-r2": "(809 − 167) ÷ 107",
 "p3-mixedpriority-difficult-3-r2": "35 × (4 − 2)",
 "p3-concreterelations-normal-1-r2": "4 × (5 + 2)",
 "p3-concreterelations-normal-2-r2": "2 × (6 − 1)",
 "p3-concreterelations-normal-3-r2": "3 × (6 − 2)",
 "p3-concreterelations-difficult-1-r2": "4 × (6 + 1)",
 "p3-concreterelations-difficult-2-r2": "2 × (7 + 2)",
 "p3-concreterelations-difficult-3-r2": "3 × (7 − 1)",
 "p3-comparetotals-normal-1-r2": "205 + (205 + 48)",
 "p3-comparetotals-normal-2-r2": "314 + (314 − 67)",
 "p3-comparetotals-normal-3-r2": "889 − 402 − 402",
 "p3-comparetotals-difficult-1-r2": "94 ÷ 2",
 "p3-comparetotals-difficult-2-r2": "128 + 128",
 "p3-comparetotals-difficult-3-r2": "(1491 + 157) ÷ 2",
 "p3-estimatemixed-normal-1-r2": "900 − 200 − 200",
 "p3-estimatemixed-normal-2-r2": "400 + 6 × 50",
 "p3-estimatemixed-normal-3-r2": "3 × 200 − 2 × 100",
 "p3-estimatemixed-difficult-1-r2": "4205 − 1998 + 803 − 3000",
 "p3-estimatemixed-difficult-2-r2": "693 − 98 × 5",
 "p3-estimatemixed-difficult-3-r2": "1000 − (197 × 4 + 208)",
 "p3-tenthousand-normal-1-r2": "13 × 1000 + 4 × 100",
 "p3-tenthousand-normal-2-r2": "40830 + 10000",
 "p3-tenthousand-normal-3-r2": "57204 − 50204",
 "p3-tenthousand-difficult-1-r2": "20000 + 14000 + 200",
 "p3-tenthousand-difficult-2-r2": "10000 − 1000",
 "p3-tenthousand-difficult-3-r2": "(50000 − 10 × 100) ÷ 1000",
 "p3-readfive-difficult-2-r2": "50700 − 50070",
 "p3-readfive-difficult-3-r2": "90000 + 9",
 "p3-crossfive-normal-1-r2": "9830 + 2 × 100",
 "p3-crossfive-normal-2-r2": "20010 − 3 × 10",
 "p3-crossfive-normal-3-r2": "29240 + 2 × 1000",
 "p3-crossfive-difficult-1-r2": "10100 − 3 × 100",
 "p3-crossfive-difficult-2-r2": "(10250 − 9750) ÷ 2",
 "p3-crossfive-difficult-3-r2": "29990 − 10",
 "p3-oddevenfive-normal-1-r2": "94025 − 47012 × 2",
 "p3-oddevenfive-normal-2-r2": "31078 + 1",
 "p3-oddevenfive-normal-3-r2": "43012, 43014, 43016",
 "p3-oddevenfive-difficult-1-r2": "88030 + 1",
 "p3-oddevenfive-difficult-2-r2": "18, 20, 22, 24, 26",
 "p3-oddevenfive-difficult-3-r2": "2 × 3",
 "p3-comparefive-normal-1-r2": "67009 > 66999",
 "p3-comparefive-normal-2-r2": "24605 > 24560 > 24065",
 "p3-comparefive-normal-3-r2": "81023 < 81030",
 "p3-comparefive-difficult-1-r2": "70780 > 70689",
 "p3-comparefive-difficult-2-r2": "10002 − 9998 − 1",
 "p3-comparefive-difficult-3-r2": "30049 > 30040",
 "p3-brackets-together-1": "",
 "p3-brackets-together-2": "48 − (16 + 8)",
 "p3-brackets-easy-1": "(14 − 6) × 4",
 "p3-brackets-easy-2": "",
 "p3-brackets-easy-3": "5 × (18 − 7)",
 "p3-concreterelations-together-1": "2 × (4 + 1)",
 "p3-concreterelations-together-2": "(4 + 2) × 3",
 "p3-concreterelations-easy-1": "4 × (4 − 1)",
 "p3-concreterelations-easy-2": "(5 − 2) × 2",
 "p3-concreterelations-easy-3": "3 × (5 + 1)",
 "p3-estimatemixed-together-1": "297 + 198 − 96",
 "p3-estimatemixed-together-2": "48 + 102 × 3",
 "p3-estimatemixed-easy-1": "599 − 98 × 4",
 "p3-estimatemixed-easy-2": "1204 + 2795 − 998",
 "p3-estimatemixed-easy-3": "72 × 4 + 29 × 3",
 "p3-mixedcheck-3": "(6 + 3) × (7 − 2)",
 "p3-mixedcheck-4": "",
 "p3-mixedcheck-7": "(7 − 2) × 4",
 "p3-mixedcheck-8": "2 × (8 + 1)",
 "p3-mixedcheck-11": "1503 + 2498 − 996",
 "p3-mixedcheck-12": "806 − 102 × 5"
};
function arithmeticReview(q,T,answer){
 if(!Object.prototype.hasOwnProperty.call(arithSteps,q.id))return '';
 const md=Object.prototype.hasOwnProperty.call(mdSteps,q.id);
 const model=md?(multiply(q,T)||division(q,T)):q.lesson==='p3-tenthousand'||q.lesson.endsWith('five')?numbers(q,T):mixed(q,T);
 if(!model||answer==null||String(answer)===String(q.answer))return model;
 const card=retryCard(T),step=arithSteps[q.id],a=String(answer),b=String(q.answer);
 let mine,goal,tip;
 if(md&&!step){
  if(!['below','equal'].includes(a))return model;
  const [x,y,n]=mdChoices[q.id],label=v=>T(...q.options.find(o=>o[0]===v)[1]);
  mine=label(a);goal=label(b);
  const bar=(z,dash)=>'<span style="display:block">'+z+' × '+n+' = '+z*n+'<span style="display:block;height:10px;box-sizing:border-box;background:#d8efeb;border:2px '+(dash?'dashed':'solid')+' #165360;width:'+100*z/y+'%"></span></span>';
  tip=T('Exact','準確值')+bar(x,false)+T('Estimate','估算值')+bar(y,true)+T('Each group has '+(y-x)+' more. The estimate is '+(y-x)*n+' higher.','每組多了 '+(y-x)+'，估算值就大了 '+(y-x)*n+'。');
 }else if(!step){
  if(a!=='plain')return model;
  const label=v=>T(...q.options.find(o=>o[0]===v)[1]);
  mine=label(a);goal=label(b).replace(/\([^()]+\)/g,x=>'<u>'+x+'</u>');
  tip=T('Without brackets the multiplication comes first. Find each underlined amount first.','沒有括號時要先乘。先算每個有底線的部分。');
 }else{
  if(!/^\d{1,6}$/.test(a)||+a===+b)return model;
  const size=Math.max(a.length,b.length),left=a.padStart(size),right=b.padStart(size);
  const row=(v,m)=>'<span style="display:block;white-space:nowrap;text-align:right;font: bold 18px monospace">'+[...v].map((d,i)=>'<span style="display:inline-block;text-align:center;width:1.2em;margin:0 1px;border-bottom:3px '+(left[i]===right[i]?'solid #ccd6dc':m?'dashed currentColor':'solid currentColor')+'">'+(d===' '?'&nbsp;':d)+'</span>').join('')+'</span>';
  mine=row(left,true);goal=row(right,false);
  const d=Math.abs(+a- +b);
  tip=T(d+(+a>+b?' too high. ':' too low. '),(+a>+b?'多了 ':'少了 ')+d+'。');
  const l=q.lesson.slice(3),id=q.id;
  if(md){
   const key=id.replace('p3-','').replace('-r2','');
   const hints={
    'shareplaces-difficult-1':['Keep the tens and ones separate. 10 + 1 = 11.','1 個十和 1 個一合起來是 11。'],
    'exchangequotient-difficult-1':['Keep the zero in the tens place.','十位要寫 0 佔位。'],
    'exchangequotient-difficult-3':['Exchange the two tens left for 20 ones.','把餘下的 2 個十換成 20 個一。'],
    'divisionremainders-difficult-2':['Two beads are in the last bag. Count the empty spaces.','最後一袋有 2 粒珠，數數還欠多少粒。'],
    'divisionremainders-difficult-3':['The remainder must be less than 4.','餘數必須小於 4。'],
    'divisionstories-normal-1':['24 tables seat 144. One pupil still needs a seat.','24 張桌子可坐 144 人，還有一人要坐。'],
    'estimatedivision-difficult-2':['80 each would need 720 marbles. Give each friend one fewer.','每人 80 粒要 720 粒，每人少分一粒。'],
    'estimatedivision-difficult-3':['80 boxes hold 560. Pack the last two books too.','80 箱可放 560 本，餘下兩本也要裝箱。'],
    'groupfactors-difficult-1':['Count packs. 144 counts stickers.','題目問包數，144 是貼紙張數。'],
    'groupfactors-difficult-3':['Count only the extra shelf.','只計算新增一層的球。'],
    'threeproduct-difficult-3':['325 × 3 = 975, but 425 × 3 = 1275. Raise the hundreds digit by one.','325 × 3 = 975，425 × 3 = 1275。百位數字增加 1。'],
    'carryproduct-difficult-3':['Three tens are 30. Try 4 × 6 and 5 × 6. Which reaches 30 first?','3 個十是 30。試算 4 × 6 和 5 × 6，哪個先達到 30？'],
    'divisionstories-normal-3':['23 full cartons hold 184 eggs. Only one egg goes into the last carton.','23 盒裝滿了 184 隻蛋，最後一盒只放了 1 隻。'],
    'divisionchain-difficult-1':['Count players by multiplying 5 teams by 8 players each.','每隊有 8 人，先算 5 隊共有多少人。'],
    'groupfactors-difficult-2':['Both arrangements have 20 rows. The number per row stays the same.','兩種排法都是 20 行，每行的數量相同。'],
    'productstories-normal-3':['Take away one whole box before counting the buttons.','先扣除退回的一整盒，再計算鈕扣的總數。'],
    'carryproduct-normal-2':['35 beads make 3 full tens with 5 left.','35 粒珠可串成 3 串，每串 10 粒，餘下 5 粒。'],
    'carryproduct-difficult-1':['Carry 2 tens from 6 × 4. Find the change from 124.','6 × 4 要進 2 個十，算算 124 還差多少。'],
    'splitproduct-difficult-1':['Compare 63 with the product. Find the difference.','把 63 和正確的積比較，求出差額。']
   };
   tip+=hints[key]?T(...hints[key]):l==='groupfactors'?T('Count all groups, then check how many in each.','先數組數，再核對每組的數量。'):step.includes('÷')?T('Multiply back to check each division.','用乘法驗算每一步除法。'):step.includes('−')?T('Check which amount to take away.','核對要減去哪個數量。'):T('Check the factors and their place values.','核對各因數和數位。');
  }else if(q.relationVisual&&+a===q.relationVisual.a*q.relationVisual.b+(q.relationVisual.subtract?-1:1)*q.relationVisual.c)
   tip+=T('That changes just one group. Change all '+q.relationVisual.a+' groups.','這個數只改了一組。全部 '+q.relationVisual.a+' 組都要改。');
  else if(id==='p3-comparetotals-difficult-1-r2'&&+a===94)tip+=T('94 is the full gap. Each card moved reduces the gap by 2.','94 是兩人相差的張數。每轉送一張，差距便少 2 張。');
  else if(id==='p3-tenthousand-difficult-1-r2')tip+=T('Split 14 thousands into 10 and 4. Carry 1 to the ten-thousands column.','把 14 個千分成 10 個千和 4 個千，再向萬位進 1。');
  else if(id==='p3-brackets-easy-3'&&+a===83)tip+=T('5 × 18 − 7 gives 83. Subtract 7 in each of the five groups.','5 × 18 − 7 得 83。五組中每組都要減 7。');
  else if(id==='p3-estimatemixed-easy-1'&&+a===200)tip+=T('600 − 100 × 4 gives the estimate. Use 599 and 98 for the exact result.','600 − 100 × 4 得到估算值。用 599 和 98 求準確答案。');
  else if(id==='p3-crossfive-difficult-3-r2'&&+a===29890)tip+=T('That jump is 100. Move back just one ten.','這一步退了 100。只需退一個十。');
  else if(l==='brackets')tip+=step.includes('(')?T('Find the amount in each bracket first.','先算括號內的數。'):T('Count the change in every group.','各組的變化都要計算。');
  else if(l==='concreterelations')tip+=T('Count one group first. Repeat the change in every group.','先算一組，每組都要加上或減去相同的數量。');
  else if(l==='fouradd')tip+=id.includes('difficult-3')?T('Compare the two amounts taken away.','比較兩次減去的數。'):T('Line up the ones and work from the right.','個位對齊，由右向左算。');
  else if(l==='comparetotals')tip+=id.includes('difficult-1')?T('A transfer closes the gap from both ends.','一邊減，另一邊加，所以把差額平分。'):T('Mark the larger amount before calculating.','先標出較大的數量再計算。');
  else if(l==='estimatemixed'&&id.includes('normal'))tip+=T('Round only the counts named in the question.','只按題意把指定的數取近似值。');
  else if(l==='estimatemixed'&&id.includes('difficult')&&!id.includes('difficult-2'))tip+=T('Find the gap between the estimate and the exact result.','求估算值和準確值的差。');
  else if(l==='estimatemixed')tip+=T('Use the original numbers for the exact answer.','用原來的數求準確答案。');
  else if(l==='mixedpriority')tip+=id.includes('difficult-2')?T('Find how many were sold before dividing.','先算售出的數量，再除。'):T('Calculate each product before adding or subtracting.','先求各個積，再加減。');
  else if(l==='oddevenfive')tip+=id.includes('difficult-3')?T('End in 0. Choose 5 or 7 first, then place the other digit in one of three slots.','末位是 0。首位選 5 或 7，另一個非零數字有三個位置可選。'):id.includes('difficult-2')?T('Check the last two digits. Adding 2 keeps the number even.','看末兩位。偶數加 2 仍是偶數。'):T('Check the ones digit for odd or even.','看個位數字判斷奇偶。');
  else if(l==='crossfive')tip+=T('Count jumps between marks, not the marks themselves.','數兩個刻度之間的間隔。');
  else if(l==='comparefive')tip+=id.includes('difficult-2')?T('Leave out both endpoints.','不要計算兩端的數。'):T('Compare digits from the left. Stop at the first difference.','從左向右比較，找出第一個不同的數位。');
  else tip+=T('Check each digit by its place value.','按數位核對每個數字的值。');
  tip+='<b style="display:block">'+step.replace(/</g,'&lt;')+(/[<>,]/.test(step)?'':' = '+b)+'</b>';
 }
 return model.replace('</figcaption>','<span class="p3-arith-retry" style="display:block">'+card(true,mine)+card(false,goal)+tip+'</span></figcaption>');
}
function measureReview(q,T,answer){
 const cap=q.lesson?.startsWith("p3-capacity");
 const model=lengths(q,T,answer)||scales(q,T,answer)||weights(q,T)||capacity(q,T,answer);
 const lesson=(q.lesson||'').slice(3),weight=lesson.startsWith('weight');
 if(!model||(!cap&&!weight&&!['kilometre','comparekm','millimetre','measuremm','lengthrecords'].includes(lesson))||answer==null||String(answer)===q.answer)return model;
 const card=retryCard(T);
 const k=q.kind,id=q.id,[x,y,same]=q.args||[],j=['normal-1','normal-2','normal-3','difficult-1','difficult-2','difficult-3'].findIndex(t=>id.includes('-'+t+'-'));
 let a,b,tip;
 if(q.type==='number'){
  const n=Number(answer),goal=Number(q.answer);
  if(!/^\d{1,4}$/.test(String(answer))||n===goal)return model;
  let unit=weight?'g':'mm';
  if(k==='gramsback')unit='kg';
  if(lesson==='kilometre')unit=j===2?T('laps','圈'):j===5?T('signs','個路牌'):'m';
  if(lesson==='comparekm')unit=[1,4].includes(j)?'m':'km';
  if(lesson==='weightunits')unit=[0,4].includes(j)?T('blocks','個積木'):T('cubes','個正方體');
  if(cap)unit=k==='litresback'?'L':lesson!=='capacityunits'?'mL':j===5?T('scoops','勺'):j===4?T('large cupfuls','大杯'):[1,3].includes(j)?T('small cupfuls','小杯'):T('cupfuls','杯');
  const amount=v=>v+' '+(v===1?unit.replace(/^(lap|sign|block|cube|scoop|(?:large |small )?cupful)s$/,'$1'):unit);
  const bar=value=>amount(value)+'<span aria-hidden="true" style="display:block;background:#e7edf1;margin:5px 0;height:11px"><span data-amount="'+value+'" style="display:block;height:100%;background:currentColor;width:'+100*value/Math.max(n,goal)+'%"></span></span>';
  a=bar(n);b=bar(goal);
  const d=Math.abs(goal-n);
  tip=T(amount(d)+(n>goal?' too high. ':' too low. '),(n>goal?'多了 ':'少了 ')+amount(d)+'。');
  const steps={
   capacitymeaning:['600 − 250','150 + 550','750 − 270','500 − 200 + 500','(400 + 350) − (600 + 50)','800 − (250 + 500 − 100)'],
   capacitypour:['120','450 + 200','900 − 480','150 − 100','650 + 50','80'],
   capacityunits:['10 − 8','4 × 3','12 − 3 − 4','8 × 2 − 13','(14 − 2) ÷ 2','(15 − 3) ÷ 3'],
   capacitylitres:['1000 − 350','2000 + 250','1000 − 2 × 400','3 × 350 − 1000','(2000 − 650) ÷ 3','3000 ÷ 2 − 1250'],
   capacityscales:['1000 − 600','140 − 40','400 ÷ 2','900 − 100','40 + 80','150 + 400 − 500'],
   capacityrecords:['1200 + 350','2080 − 2005','1050 − 250','3300 − 3030','3000 − 2040','2100 − 950 − 800'],
   kilometre:['1000 − 650','2 × 1000 + 400','1000 ÷ 200','1000 − 3 × 300','1500 ÷ 2','1000 ÷ 200 + 1'],
   comparekm:['15 − 12','2000 − 1750','4 + 6 − 9','2 × (25 − 21)','2100 − 2050','15 − 3 − 5'],
   millimetre:['23 + 5','40 − 34','16 × 3','80 − 75','84 ÷ 7','54 − (99 − 54)'],
   measuremm:['19 − 3','28 − 7 + 3','33 − 11 − 20','37 − (37 − 13)','35 − 8 + 5','(39 − 17) ÷ 2'],
   lengthrecords:['58 × 2','70 − 63','100 − 65','60 − 6','75 + 57 − 126','(73 − 57) ÷ 2'],
   weightmeaning:['145 − 130','210 + 70','165 − 40','420 − (190 + 210)','(240 − 180) ÷ 2','(260 − 35) − (300 − 100)'],
   weightunits:['10 − 8','5 × 3','9 − 2','(11 − 3) ÷ 2','5 × 3 − 12','5 + 1'],
   weightgrams:['1000 − 750','1000 + 350','2000 − 3 × 600','1000 − 4 × 225','(2000 − 200) ÷ 4','2000 + 850 + 200 − 3000'],
   weightscales:['600 − 100','200 − 140','400 ÷ 4','100 − 10','(200 − 40) ÷ 4','(150 − 50) ÷ 4'],
   weightrecords:['2150 + 250','1110 − 1025','2300 − 400','4050 − 4005','3000 − 2 × 1425','1080 − 3 × 320']
  };
  if(cap){
   if(k==='maximum')tip+=T('Use the full amount, even when some water is missing.','容量是盛滿時的水量。');
   else if(k==='scale')tip+=T('Count gaps from zero.','從零開始數格。')+' '+y+' × '+x+' = '+goal+' mL';
   else if(k==='mixed')tip+=T('Keep three places for mL.','毫升部分要保留三位數。')+' '+x+' | '+String(y).padStart(3,'0');
   else if(q.capacityVisual)tip+=T('Read the level first.','先讀水位。')+' '+q.capacityVisual.index+' × '+q.capacityVisual.step+' = '+q.capacityVisual.index*q.capacityVisual.step+' mL';
   else if(lesson==='capacityunits')tip+=j===5?T('Divide the space left by 3 cupfuls per scoop.','用餘下的杯數除以每勺的杯數 3。'):T('Count in cups of the same size.','用相同大小的杯量度。');
   else if(lesson==='capacitypour')tip+=T(['The water left in A is the difference.','Add the extra water needed to fill B.','Subtract the amount poured out.','Allow for the water already in B.','Include the water in the tray.','The empty space in A is the difference.'][j],['A 剩下的水量就是容量之差。','加上盛滿 B 所需的水量。','減去倒出的水量。','要扣除 B 原有的水量。','記得加上盤中的水量。','A 還可盛的水量就是容量之差。'][j]);
   else if(lesson==='capacitymeaning')tip+=j===5?T('Subtract the spill before comparing.','先扣除溢出的水量再比較。'):T('Water inside + space left = capacity.','已有水量 + 還可盛的水量 = 容量。');
   else tip+=T('Use 1 L = 1000 mL.','用 1 升 = 1000 毫升換算。');
  }else if(q.ruler)tip+=T('Subtract the starting mark first.','先減去起點讀數。');
  else if(k==='scale')tip+=T('Each gap is '+x+' g. Count '+y+' gaps.', '每格 '+x+' 克，數出 '+y+' 格。');
  else if(k==='mixed')tip+=T('Write three digits for the grams after the kilograms.','公斤後的克數要寫足三位。')+' '+x+' | '+String(y).padStart(3,'0');
  else if(k==='cm')tip+=T('Count 10 mm per cm.','每厘米有 10 毫米。')+' '+x+' × 10 + '+y;
  else if(k==='sections')tip+=T('Multiply the section count by its length.','用段數乘每段的長度。')+' '+x+' × '+y;
  else if(k==='km')tip+=T('Use 1 km = 1000 m.','用 1 公里 = 1000 米換算。');
  else if(k==='kilograms'||k==='gramsback')tip+=T('Use 1 kg = 1000 g.','用 1 公斤 = 1000 克換算。');
  else if(lesson==='kilometre'&&j===5)tip+=T('Include the sign at the start.','別漏了起點的路牌。');
  else if(lesson==='weightscales')tip+=T('Read the pointer before calculating.','先讀指針的讀數，再計算。');
  else if(lesson==='weightunits'&&j===5)tip+=T('Five cubes are too light. Try the next whole number.','五個太輕，試下一個整數。');
  else if((lesson==='weightmeaning'&&j===4)||(lesson==='lengthrecords'&&j===5))tip+=T('Move half the difference.','移動差額的一半。');
  else tip+=T('Trace the steps above.','跟着上圖逐步計算。');
  if(j>=0&&steps[lesson]&&steps[lesson][j]!==String(goal))tip+='<b style="display:block">'+steps[lesson][j]+' = '+goal+'</b>';
 }else{
  const opt=v=>q.options.find(o=>o[0]===v);
  if(!opt(answer))return model;
  const label=v=>T(...opt(v)[1]).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  a=label(answer);b=label(q.answer);
  if(cap){
   if(k==='cups')tip=same?T('Compare counts using the same cup.','杯子大小相同，可直接比較杯數。')+' '+x+' &lt; '+y:T('Use one cup size for both. Different cups make counts unreliable.','杯子大小不同，不能只比較杯數。改用同一隻杯。');
   else if(k==='height')tip=T('Check the width too. Measure both with the same cup.','闊度也會影響容量。用同一隻杯量度兩者。');
   else if(k==='symbol')tip=T('The m means milli. 1000 mL make 1 L.','m 代表毫，1000 毫升等於 1 升。');
   else if(k==='unit')tip=x?T('Think of a large bucket. Each litre holds 1000 mL.','想想大水桶。每升有 1000 毫升。'):T('Think of a small amount. One litre is 1000 mL.','想想少量液體。1 升有 1000 毫升。');
   else tip=({space:T('B has room even after taking all of A.','B 盛了整個 A 的水，仍有空位。'),equal:T('All of A fits exactly. Neither has water left over.','A 的水剛好盛滿 B，沒有剩餘。'),left:T('B is full and A still has water.','B 已滿，A 仍有水。'),spill:T('Some water was lost. Repeat without spilling.','有水濺出。再試一次，不要濺出水。'),partial:T('Fill A to the top before pouring.','先把 A 盛滿才倒水。'),notempty:T('Empty B first so only water from A is measured.','先倒空 B，才可只量度來自 A 的水。')})[x];
  }else if(k==='unit'){
   const scale=weight?{g:1,kg:1000}:{mm:1,cm:10,m:1000,km:1000000};
   const ratio=scale[answer]/scale[q.answer];
   if(!weight){a=x+' '+a;b=x+' '+b}
   tip=ratio>1?T('Your unit is '+ratio+' times as large.','你選的單位是正確單位的 '+ratio+' 倍。'):T('The required unit is '+Math.round(1/ratio)+' times as large.','正確單位是你選的單位的 '+Math.round(1/ratio)+' 倍。');
   tip+=T(' Compare with a familiar object.','跟熟悉的物件比較。');
  }else if(k==='size')tip=T('Weigh both objects. Size alone cannot settle this.','量度兩件物件的重量，單看大小不能判斷。');
  else if(k==='range')tip=T('The weight lies between the marks. Do not choose either endpoint.','重量在兩個刻度之間，不能當作其中一個讀數。');
  else if(lesson==='weightbalance'){
   if(j===4)tip=T('Compare the added key with the gap. Its weight is missing.','要比較鎖匙的重量和兩邊的重量差，但鎖匙的重量未知。');
   else if(q.answer==='unknown')tip=T('Check the empty balance first. It must be level and move freely.','先檢查空天平，兩端要平衡並能自由擺動。');
   else if(j===1||j===5)tip=T('Start level. Follow which pan gains weight.','原本平衡，找出哪邊增加了重量。');
   else if(j===3)tip=T('Equal additions leave the difference unchanged.','兩邊加上相同重量，重量差不變。');
   else tip=T('Follow the object labels. The heavier side goes down. Level means equal.','看清物件的標記。較重的一邊下降，平衡代表一樣重。');
  }else if(k==='units'&&!same)tip=T('Use identical units before comparing counts.','先用相同的單位，才比較數量。');
  else{
   const u=k==='unitcompare'?x*1000:x;
   const symbol=u===y?'=':u>y?'&gt;':'&lt;';
   if(!weight)a+='<br>'+x+' '+(answer==='<'?'&lt;':answer)+' '+y;
   b+='<br>'+u+' '+symbol+' '+y;
   tip=k==='unitcompare'?T('Convert both to grams.','先把兩者換算成克。'):T('Compare A on the left with B on the right.','比較左邊的 A 和右邊的 B。');
  }
 }
 return model.replace('</figcaption>','<span class="p3-measure-retry" style="display:block">'+card(true,a)+card(false,b)+tip+'</span></figcaption>');
}
function spanReview(q,T,answer){
 const model=time(q,T);
 if(!model||answer==null||String(answer)===q.answer)return model;
 const card=(mine,body)=>'<span style="display:block;padding:6px;margin:6px 0;background:white;overflow-wrap:anywhere;border-radius:8px;border:2px '+(mine?'dashed #923711;color:#823210':'solid #00634b;color:#005943')+'"><strong>'+(mine?T('Your answer','你的答案'):T('Check','核對'))+'</strong> · '+body+'</span>';
 const k=q.kind,id=q.id;
 let a,b,tip;
 if(q.type==='number'){
  if(!/^\d{1,3}$/.test(String(answer))||+answer>180||+answer===+q.answer)return model;
  const x=+answer,y=+q.answer;
  const unit=k==='hours-elapsed'?T(' h',' 小時'):k==='elapsed'||q.args?T(' min',' 分鐘'):id.includes('secondsense-difficult-1')?T(' (flash number)','（閃光次序）'):id.includes('secondsense-difficult-3')?T(' plays',' 次'):T(' s',' 秒');
  const bar=n=>n+unit+'<span aria-hidden="true" style="display:block;background:#e7edf1;margin:5px 0;height:10px"><span data-amount="'+n+'" style="display:block;height:100%;background:currentColor;width:'+100*n/Math.max(x,y)+'%"></span></span>';
  a=bar(x);b=bar(y);
  const diff=Math.abs(x-y);
  tip=(x>y?T('Too high by ','多了 '):T('Too low by ','少了 '))+diff+'. ';
  if(q.lesson==='p3-secondsense')tip+=k==='zero'?T('Start at zero. Count gaps between signals.','從零開始，數訊號之間的間隔。'):T('Use 60 seconds for one minute.','用 60 秒換算 1 分鐘。');
  else if(q.lesson==='p3-realtiming')tip+=id.includes('difficult-3')?T('Remove both extra intervals.','扣除前後兩段多計的時間。'):id.includes('difficult')?T('Add the missed seconds first.','先加回漏計的秒數。'):T('Subtract the smaller reading from the larger one.','用較大的讀數減去較小的讀數。');
  else if(id.includes('difficult-1'))tip+=T('Subtract the break from the full interval.','從整段時間扣除休息時間。');
  else if(id.includes('elapsedtime-difficult-3'))tip+=T('Find trip A first, then subtract 18 minutes.','先算出甲程的時間，再減去 18 分鐘。');
  else tip+=k==='hours-elapsed'?T('Count the gaps between hour marks.','數整點之間的間隔。'):T('Count forward in minutes. Restart at 00 after 59.','逐分鐘向前數，59 分後由 00 分再數。');
 }else{
  const opt=v=>q.options.find(o=>o[0]===v);
  if(!opt(answer))return model;
  const label=v=>T(...opt(v)[1]).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  a=label(answer);b=label(q.answer);
  if(/^(hours-)?(start|finish)$/.test(k)){
   const x=+answer,y=+q.answer;
   const track=n=>'<span aria-hidden="true" style="display:block;position:relative;height:4px;margin:11px 7px 6px;background:#c6d4dc"><span style="position:absolute;left:50%;height:10px;top:-3px;border-left:1px solid #334455"></span><span style="position:absolute;width:12px;height:12px;margin-left:-6px;top:-4px;background:currentColor;left:'+100*n/1440+'%;'+(n===x?'transform:rotate(45deg)':'border-radius:50%')+'"></span></span><span style="display:flex;justify-content:space-between;font-size:13px"><span>00</span><span>12</span><span>24</span></span>';
   a+=track(x);b+=track(y);
   const delta=Math.abs(x-y);
   tip=(x<y?T('Earlier by ','早了 '):T('Later by ','遲了 '))+(delta%60?delta+T(' min. ',' 分鐘。'):delta/60+T(' h. ',' 小時。'));
   if(id==='p3-hourproblems-together-1'&&x===1380)tip=T('11 p.m. to 1 a.m. takes two hours. ','晚上 11 時到凌晨 1 時相隔兩小時。');
   tip+=k.endsWith('start')?T('Count back from the end.','從結束時間往回數。'):T('Follow the time steps forward.','沿時間線向前數。');
  }else if(k==='measuredcompare')tip=T('Compare the bars. The shorter time is ','比較兩條棒。較短的時間是 ')+Math.min(...q.args)+T(' s.',' 秒。');
  else if(k==='symbol')tip=T('Match the units. 1 min = 60 s.','核對單位。1 分鐘 = 60 秒（s）。');
  else if(k==='zero')tip=T('The first signal is zero. Wait for the second signal to count one second.','第一次訊號是零秒，到第二次訊號才過了 1 秒。');
  else tip=T('Mark the actual start. A late timer misses the first part.','標出真正的起點。遲了開始計時，便漏計了開頭的一段。');
 }
 return model.replace('</figcaption>','<span class="p3-span-retry" style="display:block">'+card(true,a)+card(false,b)+tip+'</span></figcaption>');
}
function time(q,T){
 const l=['p3-secondsense','p3-realtiming','p3-finishtime','p3-elapsedtime','p3-starttime','p3-hourproblems'].indexOf(q.lesson);
 if(l<0)return '';
 const j=['normal-1','normal-2','normal-3','difficult-1','difficult-2','difficult-3'].indexOf(q.id.split('-').slice(2,4).join('-'));
 const ink='#143853',rust='#933812',blue='#175979';
 let body='',y=8,alt=[];
 function label(x,h,s,size=19,c=ink){body+='<text x="'+x+'" y="'+h+'" font-size="'+size+'" fill="'+c+'">'+s+'</text>';alt.push(s)}
 function note(s){label(150,y+21,s,s.length>22?16:20);y+=32}
 function block(x,w,h=25,on=false){
  body+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(on?'#ffe5c3':'#d4ecf7')+'" stroke="'+(on?rust:ink)+'" stroke-width="2" '+(on?'stroke-dasharray="5 2"':'')+'/>';
 }
 function finish(cap){return diagram(body,alt.join(' · '),cap,y+6)}
 function split(nums,hot=-1){
  let x=18;
  for(const [i,v] of nums.entries()){
   const w=264*v/nums.reduce((a,b)=>a+b,0);
   block(x,w,32,i===hot);
   if(w>=27)label(x+w/2,y+23,v,17);
   x+=w;
  }
  y+=45;
 }
 function compare(a,b,labels=['A','B']){
  [a,b].forEach((v,i)=>{
   label(42,y+21,labels[i],16);
   block(82,145*v/Math.max(a,b),26,i===1);label(263,y+21,v+' s',17);y+=39;
  });
 }
 if(l===0){
  if(j===0||j===3||j<0&&q.kind==='zero'){
   const count=j===0?6:j===3?11:2;
   note(T('Signal number','訊號次序'));y+=28;
   for(let i=0;i<count;i++){
    const x=25+i*250/(count-1);
    if(i<count-1)block(x,250/(count-1),12);
    body+='<circle cx="'+x+'" cy="'+(y+6)+'" r="5" fill="'+ink+'"/>';
    label(x,y-8,i+1,16);label(x,y+33,i,16,rust);
   }
   y+=42;note(T('Seconds elapsed','經過的秒數'));
   return finish(T('The first signal is at zero. Count the gaps between signals.','第一個訊號是起點，經過了零秒。數訊號之間的間隔。'));
  }
  if(j<0&&q.kind==='symbol'){
   note(T('1 second = 1 s','1 秒 = 1 s'));split([1,1,1,1,1]);note('5 × 1 s = 5 s');
   return finish(T('Each box lasts one second. The symbol is a small s.','每格代表一秒。秒的符號是小寫 s。'));
  }
  note('1 min = 60 s');
  if(j===1){split([35,25],1);note('60 − 35 = 25 s')}
  else if(j===2){split([60,30],1);note('60 + 30 = 90 s')}
  else if(j===4){
   split([38,38]);split([60,16],1);note('76 − 60 = 16 s');
  }else if(j===5){split([12,12,12,12,12]);note('60 ÷ 12 = 5')}
  else{split([10,10,10,10,10,10]);note('6 × 10 s = 60 s')}
  return finish(j===4?T('The dashed part extends beyond one minute.','虛線框是超出一分鐘的部分。'):T('Each number inside the strip counts seconds.','每格中的數字表示秒數。'));
 }
 if(l===1){
  if(j<0&&q.kind==='fair'){
   note(T('Whole activity','整段活動'));block(15,270);y+=36;
   block(15,70,25,true);block(85,200);y+=47;
   label(51,y,T('Missed','漏計'),16,rust);label(185,y,T('Timed','已計時'),16);y+=10;
   return finish(T('The timer started late. The dashed part was missed.','遲了開始計時，所以漏計了虛線框內的一段。'));
  }
  if(j<0){compare(...q.args);return finish(T('Both bars start together. The shorter bar took less time.','把兩棒的起點對齊，較短的棒代表所需時間較少。'))}
  if(j===0){compare(55,70,[T('Cards','卡'),T('Beads','珠')]);note('70 − 55 = 15 s')}
  if(j===1){compare(30,36,[T('Guess','估計'),T('Actual','實際')]);note('36 − 30 = 6 s')}
  if(j===2){split([12,23],0);note('35 − 12 = 23 s');return finish(T('Leave out the first 12 seconds already on the timer.','扣除開始前計時器已有的 12 秒。'))}
  if(j===3){split([4,40],0);note('4 + 40 = 44 s');return finish(T('Add the missed four seconds at the start.','加回開始時漏計的四秒。'))}
  if(j===4){note('B   4 + 28 = 32 s');compare(30,32);note('32 − 30 = 2 s')}
  if(j===5){note('2 s + 47 s + 1 s');block(15,10.8,28,true);block(25.8,253.8,28);block(279.6,5.4,28,true);y+=40;note('50 − 2 − 1 = 47 s');return finish(T('Remove the extra time at both ends.','扣除開始前和結束後多計的時間。'))}
  return finish(T('Subtract the shorter time from the longer time.','用較長的時間減去較短的時間。'));
 }
 const hours=l===5,back=q.kind.endsWith('start'),unit=hours?' h':' min';
 let [a,b]=q.args||({
  2:[[565,605],[582,629],[599,653],[616,621],[633,645],[650,710]],
  3:[[525,560],[857,905],[968,996],[942,980],[595,602],[528,555]],
  4:[[565,605],[582,629],[599,653],[616,625],[633,645],[650,710]],
  5:[[600,960],[360,780],[660,1140],[480,1080],[540,1140],[540,840]]
 })[l][j];
 let hops=[a,b],extra='',cap=back?T('Start at the finish on the right. Follow the arrows backwards.','從右邊的結束時刻起，沿箭咀倒推。'):T('Follow the arrows. Add the time for each jump.','沿箭咀向前，把各段時間相加。');
 const pivot=hours?720:60*(Math.floor(a/60)+1);
 if(a<pivot&&pivot<b)hops.splice(1,0,pivot);
 if(l===2&&j===3){extra='8 − 3 = 5 min';cap=T('Only five minutes of delay remain.','追回三分鐘後，只遲五分鐘。')}
 if(l===2&&j===4||l===4&&j===4){hops=[633,638,640,645];extra='5 + 2 + 5 = 12 min'}
 if(l===4&&j===3){hops=[616,621,625];extra='4 + 5 = 9 min'}
 if(l===4&&j===5){hops=[650,675,710];extra='25 + 35 = 60 min'}
 if(l===3&&j===3)extra='38 − 6 = 32 min';
 if(l===3&&j===5)extra='27 − 18 = 9 min';
 if(hours&&j===3)extra='10 − 1 = 9 h';
 if(hours&&j===4)extra='9 + 1 = 10 h';
 if(hours&&j===5){hops=[540,660,720,840];extra='2 + 1 + 2 = 5 h'}
 const stamp=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
 const step=232/(hops.length-1),dur=[];
 for(let i=0;i<hops.length;i++){
  const x=34+i*step;
  body+='<circle cx="'+x+'" cy="82" r="5" fill="'+ink+'"/>';
  label(x,109,stamp(hops[i]),17);
  if(!i)continue;
  const m=(hops[i]-hops[i-1])/(hours?60:1),end=back?x-step:x;
  dur.push(m);
  body+='<path d="M'+(x-step)+' 75q'+(step/2)+' -76 '+step+' 0M'+end+' 75l'+(back?12:-12)+' -4M'+end+' 75v-13" fill="none" stroke="'+blue+'" stroke-width="3"/>';
  label(x-step/2,25,(back?'−':'+')+m+unit,16,rust);
 }
 y=122;
 if(dur.length>1&&!extra.endsWith('= '+(b-a)/(hours?60:1)+unit))note((back?dur.reverse():dur).join(' + ')+' = '+(b-a)/(hours?60:1)+unit);
 if(extra)note(extra);
 return finish(cap+T(' Read the duration above each arrow.','每段時間以箭咀上的數字為準。'));
}

function lengths(q,T,answer){
 const l=['p3-kilometre','p3-comparekm','p3-millimetre','p3-measuremm','p3-lengthrecords'].indexOf(q.lesson);
 if(l<0)return '';
 const j=['normal-1','normal-2','normal-3','difficult-1','difficult-2','difficult-3'].indexOf(q.id.split('-').slice(2,4).join('-'));
 const ink='#153953',rust='#963615',blue='#195a75';
 let y=10,body='',alt=[];
 function text(x,h,s,size=18,c=ink){body+='<text x="'+x+'" y="'+h+'" font-size="'+size+'" fill="'+c+'">'+s+'</text>';alt.push(s)}
 function note(s){text(150,y+21,s,s.length>21?16:20);y+=32}
 function finish(cap){return diagram(body,alt.join(' · '),cap,y+4)}
 function rect(x,t,w,h,on=false){body+='<rect x="'+x+'" y="'+t+'" width="'+w+'" height="'+h+'" fill="'+(on?'#ffebc9':'#deeff7')+'" stroke="'+(on?rust:ink)+'" stroke-width="1.8" '+(on?'stroke-dasharray="4 2"':'')+'/>'}
 function line(x,t,u,v,w=2,c=ink){body+='<path d="M'+x+' '+t+'L'+u+' '+v+'" stroke="'+c+'" stroke-width="'+w+'"/>'}
 function strip(parts,hot=-1,signs=false){
  let x=15;const unit=270/parts.reduce((a,b)=>a+b,0);
  for(let [i,n] of parts.entries()){
   rect(x,y,n*unit,33,i===hot);
   if(n*unit>String(n).length*10+3)text(x+n*unit/2,y+23,n,16);
   x+=n*unit;
  }
  if(signs)for(let i=0;i<=5;i++){line(15+54*i,y-11,15+54*i,y+35,3,rust);text(15+54*i,y-17,i+1,17,rust)}
  y+=44;
 }
 function compare(a,b,unit){
  [a,b].forEach((v,i)=>{
   text(15,y+21,i?'B':'A');
   rect(34,y,170*v/Math.max(a,b),27,i===1);text(252,y+21,v+' '+unit,17);y+=39;
  });
 }
 const [a,b,c]=q.args||[];
 if(q.ruler){
  const [left,right,kind]=q.ruler;
  function ruler(start,end){
   const x=k=>20+6.5*k;
   rect(20,y+41,260,28);
   for(let i=0;i<=40;i++){
    line(x(i),y+41,x(i),y+(i%10===0?68:i%5===0?60:52),i%5?1:2);
    if(i%10===0)text(x(i),y+88,i,16);
   }
   if(kind.startsWith('length'))rect(x(start),y+24,x(end)-x(start),12,true);
   else line(x(start),y+30,x(end),y+30,2,rust);
   for(const pos of [start,end]){
    body+='<circle cx="'+x(pos)+'" cy="'+(y+30)+'" r="4" fill="'+rust+'"/>';
    line(x(pos),y+29,x(pos),y+45,2,rust);text(x(pos),y+17,pos,18,rust);
   }
   y+=98;
  }
  const distance=right-left,guess=Number(answer);
  const move=j<=0&&left>0&&guess===right;
  const count=j<=0&&guess===distance+1;
  alt.push(T('Ruler from '+left+' to '+right+' mm','直尺上由 '+left+' 毫米至 '+right+' 毫米'));
  ruler(left,right);
  if(move){
   note(T('Slide left '+left+' mm','向左移 '+left+' 毫米'));
   ruler(0,distance);
  }
  note(right+' − '+left+' = '+distance+' mm');
  let cap=T('Each small gap is 1 mm. Subtract the starting mark from the end mark.','每小格是 1 毫米。用終點讀數減去起點讀數。');
  if(move)cap=T('You gave the end mark. Slide both ends to start at zero. The length stays the same.','你填的是終點讀數。把兩端一起向左移，讓起點對準零，長度不變。');
  if(count){
   const x=n=>20+260*n/distance;
   for(let n=0;n<distance;n++)rect(x(n),y+8,260/distance,18,n%2===1);
   for(let n=0;n<=distance;n++)body+='<circle cx="'+x(n)+'" cy="'+(y+8)+'" r="3.3" fill="'+ink+'"/>';
   y+=37;
   note(T((distance+1)+' marks, '+distance+' gaps',(distance+1)+' 個刻度，'+distance+' 小格'));
   cap=T('Count the spaces between the dots. The starting dot adds no length.','數圓點之間的小格。起點本身沒有長度。');
  }
  if(j===1){
   strip([distance,3],1);
   note(distance+' + 3 = 24 mm');
   cap=T('The dashed part adds 3 mm to the strip. Start with the length between the two marks.','先求兩個刻度之間的長度，再加上虛線框內的 3 毫米。');
  }
  if(j===2){
   note('2 cm = 20 mm');
   strip([20,distance-20],1);
   note(distance+' − 20 = 2 mm');
   cap=T('Only the dashed part extends beyond 2 cm.','只有虛線框內的部分超過 2 厘米。');
  }
  if(j===3){
   strip([left,distance],0);
   note(right+' − '+distance+' = '+left+' mm');
   cap=T('The dashed part from zero to the start was counted by mistake. Its length is the error.','由零到起點的虛線部分也被算進去了。這段就是多算的長度。');
  }
  if(j===4){
   ruler(5,5+distance);note('5 + '+distance+' = 32 mm');
   cap=T('Sliding both dots left by 3 mm keeps the distance unchanged. Add that distance to the new start.','兩點一起向左移 3 毫米，距離不變。用新起點的讀數加上這段距離。');
  }
  if(j===5){
   strip([distance/2,distance/2],1);note(distance+' ÷ 2 = 11 mm');
   cap=T('Fold at the middle of the strip. The dashed half covers the other half.','在紙條中間對摺，虛線框內的一半剛好蓋着另一半。');
  }
  return finish(cap);
 }
 if(q.kind==='km'||q.kind==='sections'){
  const size=b||1000;note(T('Each section ','每段 ')+size+' m');strip(Array(a).fill(size));note(a+' × '+size+' = '+a*size+' m');
  return finish(T('Count equal sections. One kilometre is 1,000 metres.','數出等長的各段。1 公里等於 1000 米。'));
 }
 if(q.kind==='cm'){
  note('1 cm = 10 mm');
  const unit=260/(10*a+b);
  rect(20,y,unit*10*a,30);
  if(b)rect(20+unit*10*a,y,b*unit,30,true);
  for(let i=0;i<=10*a+b;i++)line(20+i*unit,y,20+i*unit,y+(i%10?10:30),i%10 ? 0.9 : 2);
  y+=42;note(a+' × 10 + '+b+' = '+(a*10+b)+' mm');
  return finish(T('Each full centimetre contains ten small gaps. Then count any extra millimetres.','每一整厘米有十小格，再數餘下的毫米。'));
 }
 if(q.kind==='unit'){
  const units=['mm','cm','m','km'],idx=units.indexOf(c);
  const labels=[T('Screw','螺絲'),T('Book','書本'),T('Room','課室'),T('Road','公路')];
  for(let i=0;i<4;i++){
   const x=4+74*i;
   rect(x,y,69,60,i===idx);text(x+34,y+23,labels[i],16);text(x+34,y+48,units[i],19);
  }
  y+=74;note(labels[idx]+'   '+a+' '+c);
  return finish(T('Read from small units to large units. Match the unit to the size of the object.','由左至右，單位由小至大。按物件的大小選擇合適的單位。'));
 }
 if(l===1){
  const [u,v,unit]=j<0?[a,b,'km']:[[12,15,'km'],[2000,1750,'m'],[9,10,'km'],[21,25,'km'],[2050,2100,'m'],[15,12,'km']][j];
  if(j===1||j===4)note(j===1?'2 km = 2000 m':'2000 + 50 = 2050 m');
  if(j===2)note('4 + 6 = 10 km');
  compare(u,v,unit);
  if(j===5){note('B   15 − 3 = 12 km');strip([5,7],1)}
  note(j<0?u+' km'+(u<v?' &lt; ':u>v?' &gt; ':' = ')+v+' km':['15 − 12 = 3 km','2000 − 1750 = 250 m','10 − 9 = 1 km','2 × (25 − 21) = 8 km','2100 − 2050 = 50 m','15 − 3 − 5 = 7 km'][j]);
  return finish(T('Compare from the same starting point using the same unit.','用相同的單位，從同一起點比較。'));
 }
 if(l===0){
  note(j===4?'1 km 500 m = 1500 m':'1 km = 1000 m');
  if(j===5)y+=27;
  strip([[650,350],[1000,1000,400],[200,200,200,200,200],[300,300,300,100],[750,750],[200,200,200,200,200]][j],[1,2,-1,3,1,-1][j],j===5);
  note(['1000 − 650 = 350 m','2000 + 400 = 2400 m','1000 ÷ 200 = 5','1000 − 900 = 100 m','1500 ÷ 2 = 750 m','5 + 1 = 6'][j]);
  return finish(j===5?T('Five gaps need six signs. Count both ends.','五段要六個路牌，兩端都要數。'):T('Read every section in metres. The sections together make the whole route.','每段以米表示，合起來就是全程。'));
 }
 note('1 cm = 10 mm');
 if(l===2){
  strip([[23,5],[34,6],[16,16,16],[75,5],Array(7).fill(12),[54,45]][j],[1,1,-1,1,-1,1][j]);
  if(j===5)note('99 − 54 = 45 mm');
  note(['23 + 5 = 28 mm','40 − 34 = 6 mm','16 × 3 = 48 mm','80 − 75 = 5 mm','84 ÷ 7 = 12 mm','54 − 45 = 9 mm'][j]);
 }else{
  if(j<3)strip([[58,58],[63,7],[65,35]][j],1);
  if(j===3)compare(6,60,'mm');
  if(j===4){
   rect(18,y,150,26);text(92,y+19,'75');rect(156,y+26,114,26);text(213,y+46,'57');rect(156,y,12,52,true);y+=64;
  }
  if(j===5){compare(73,57,'mm');strip([65,65]);}
  note(['58 × 2 = 116 mm','70 − 63 = 7 mm','100 − 65 = 35 mm','60 − 6 = 54 mm','75 + 57 − 126 = 6 mm','(73 − 57) ÷ 2 = 8 mm'][j]);
 }
 return finish(l===4&&j===4?T('The dashed strip is counted twice when you add the two lengths.','兩段長度相加時，虛線框內重疊的部分算了兩次。'):T('Convert to millimetres before comparing or combining lengths.','先換算成毫米，再比較或合併長度。'));
}

function scales(q,T,answer){
 const weight=q.lesson==='p3-weightscales';
 if(!weight && q.lesson!=='p3-capacityscales')return '';
 const v=weight?q.weightVisual:q.capacityVisual;
 if(!v||v.max!==10*v.step||v.index<1||v.index>9)return '';
 const {index:i,step,max}=v, value=i*step,unit=weight?'g':'mL';
 const task=q.id.match(/-(normal|difficult)-([123])-r2$/);
 const j=task?Number(task[2])+(task[1]==='normal'?0:3):0;
 if(!task&&q.kind!=='scale')return '';
 const work=(weight?[[],['600 − 100 = 500'],['200 − 140 = 60'],['400 ÷ 4 = 100'],['100 − 10 = 90'],['200 − 40 = 160','160 ÷ 4 = 40'],['150 − 50 = 100','100 ÷ 4 = 25']]:
 [[],['1000 − 600 = 400'],['140 − 40 = 100'],['400 ÷ 2 = 200'],['900 − 100 = 800'],['40 + 80 = 120'],['150 + 400 = 550','550 − 500 = 50']])[j];
 if(Number(q.answer)!==(j?Number(work.at(-1).split(' = ')[1]):value))return '';
 const ink='#173d59',hot='#a23d0b';
 let b='';
 const line=(x,y,u,v,c=ink,w=2)=>b+='<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="'+c+'" stroke-width="'+w+'"/>';
 const label=(x,y,t,c=ink)=>b+='<text x="'+x+'" y="'+y+'" fill="'+c+'">'+t+'</text>';
 if(weight){
  const pt=(n,r)=>[150-r*Math.cos(n*Math.PI/10),144-r*Math.sin(n*Math.PI/10)];
  b+='<path d="M34 144 A116 116 0 0 1 266 144" stroke="#173d59" stroke-width="2" fill="none"/>';
  for(let n=0;n<=10;n++){
   line(...pt(n,99),...pt(n,116));
   if(n>0&&n<=i){
    const [x,y]=pt(n-.5,84);
    b+='<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+hot+'"/>';
   }
  }
  line(150,144,...pt(i,101),hot,4);
  b+='<circle cx="150" cy="144" r="6" fill="'+ink+'"/>';
  label(34,167,0);label(264,167,max);label(150,167,value+' g',hot);
 }else{
  const y=158-i*14;
  b+='<rect x="64" y="'+y+'" width="104" height="'+i*14+'" fill="#bde4f6"/><path d="M64 6 V158 H168 V6" fill="none" stroke="'+ink+'" stroke-width="3"/>';
  for(let n=0;n<=10;n++)line(64,158-n*14,n%5?80:94,158-n*14);
  label(31,25,max);label(31,164,0);
  line(64,y,197,y,hot,3);label(248,y+6,value+' mL',hot);
 }
 // Only place an attempted reading on a scale for a direct reading question.
 const guess=String(answer??'').trim();
 const n=/^[0-9]+(?:[.]0+)?$/.test(guess)?Number(guess):NaN;
 const mark=n/step;
 let hint='';
 if(!j && n!==value && Number.isInteger(mark) && mark>=0 && mark<=10){
  const x=weight?150-128*Math.cos(mark*Math.PI/10):117;
  const y=weight?144-128*Math.sin(mark*Math.PI/10):158-14*mark;
  b+='<path d="M'+(x-6)+' '+(y-6)+'l12 12m-12 0l12 -12" stroke="#712260" stroke-width="3.5" fill="none"/>';
  hint=T('The cross marks your answer, '+n+' '+unit+'. Move '+(mark<i?'forward ':'back ')+Math.abs(i-mark)+(Math.abs(i-mark)===1?' gap. ':' gaps. '),'交叉號是你的答案 '+n+' '+unit+'。'+(mark<i?'往較大的刻度數':'往較小的刻度數')+Math.abs(i-mark)+' 格。');
 }else if(!j && n===i){
  hint=T('You entered the number of gaps. Each gap is '+step+' '+unit+'. ','你填了格數。每格代表 '+step+' '+unit+'。');
 }else if(j && n===value && n!==Number(q.answer)){
  hint=T('That is the scale reading. Use it in the next step. ','這是刻度的讀數。用這個讀數再算下一步。');
 }
 const rows=[max+' ÷ 10 = '+step,i+' × '+step+' = '+value,...work];
 rows.forEach((s,n)=>label(150,195+26*n,s+' '+unit,n===rows.length-1?hot:ink));
 const cap=weight?T('Each dot marks one gap from zero to the pointer.','從零數到指針，每個圓點代表一格。'):T('Count up from zero to the water line.','從零向上數到水面。');
 return diagram(b,hint+cap+' '+rows.map(s=>s+' '+unit).join('. '),hint+cap,206+26*(rows.length-1));
}

function weights(q,T){
 const lesson=['meaning','balance','units','grams','records'].indexOf(q.lesson?.slice(9));
 if(!q.lesson?.startsWith('p3-weight')||lesson<0)return '';
 const [a,b,same]=q.args||[],k=q.kind;
 const match=q.id.match(/-(normal|difficult)-([123])-r2$/);
 const j=match?Number(match[2])+(match[1]==='normal'?0:3):0;
 let body='',y=10,labels=[];
 const ink='#193e58',rust='#943c13';
 function label(x,h,t,c=ink){body+='<text x="'+x+'" y="'+h+'" fill="'+c+'">'+t+'</text>';labels.push(t)}
 function line(x,h,u,v,c=ink){body+='<path d="M'+x+' '+h+'L'+u+' '+v+'" stroke="'+c+'" stroke-width="3"/>'}
 function box(x,h,w,d,alt=false){body+='<rect x="'+x+'" y="'+h+'" width="'+w+'" height="'+d+'" fill="'+(alt?'#ffead3':'#d7eff7')+'" stroke="'+(alt?rust:ink)+'" stroke-width="1.6" '+(alt?'stroke-dasharray="4 2"':'')+'/>'}
 function note(t){label(150,y+19,t);y+=30}
 function bar(values,total=values.reduce((u,v)=>u+v,0),tag='',mark=-1){
  let x=tag?38:12;
  if(tag)label(19,y+21,tag);
  const scale=(288-x)/total;
  values.forEach((v,n)=>{let w=v*scale;box(x,y,w,28,n===mark);if(w>=String(v).length*12+5)label(x+w/2,y+21,v);x+=w});
  y+=39;
 }
 function compare(u,v,l='A',r='B'){bar([u],Math.max(u,v),l);bar([v],Math.max(u,v),r)}
 function done(c){return diagram(body,labels.join(' · ')+'. '+c,c,y+3)}
 if(k==='size'){
  box(20,9,124,84);box(185,44,82,49,true);label(82,59,'A');label(226,77,'B');y=103;
  label(82,125,'? g');label(226,125,'? g');y+=32;
  return done(T('A is larger. Both weights are unknown until we weigh them.','A 較大。未秤量前，兩件物件的重量都未知。'));
 }
 if(k==='compare'||k==='unitcompare'){
  const u=k==='compare'?a:a*1000;
  if(u!==a)note(a+' kg = '+u+' g');
  compare(u,b);note(u+' g '+(u>b?'&gt;':u===b?'=':'&lt;')+' '+b+' g');
  return done(T('Both bars start together. The longer bar means more grams.','兩棒起點相同。棒越長，克數越大。'));
 }
 if(lesson===1){
  const v=q.weightVisual;
  function beam(swap,sign,l='A',r='B'){
   const d=swap?-18*sign:18*sign;
   line(150,y+27,126,y+82);line(150,y+27,174,y+82);line(116,y+82,184,y+82);
   line(54,y+27+d,246,y+27-d);
   for(const [x,h,t] of [[54,y+27+d,swap?r:l],[246,y+27-d,swap?l:r]]){
    line(x,h,x-45,h+48);line(x,h,x+45,h+48);line(x-46,h+48,x+46,h+48,rust);
    label(x,h+41,t);
   }
   y+=110;
  }
  const sign=Math.sign(v.a-v.b);
  beam(v.swapped,sign);
  if(!v.valid){line(120,15,180,81,rust);line(180,15,120,81,rust);note('A  ?  B');return done(T('A pan is stuck. Its height cannot tell us which object is heavier.','秤盤卡住了，不能憑高低判斷輕重。'))}
  if(j===1){beam(!v.swapped,sign);return done(T('B stays lower even when it moves to the right.','B 換到右邊後，秤盤仍然較低。'))}
  if(j===2){beam(false,1,'A + ○');return done(T('The pans started level. The coin tips A down.','兩盤原本平衡。加上硬幣後，A 盤下降。'))}
  if(j===4){beam(false,sign,'A + □','B + □');return done(T('Adding equal blocks keeps the same difference. A stays lower.','兩邊加上同樣重的積木，重量差不變。A 盤仍較低。'))}
  if(j===5){note('B  ?  A + '+T('key','鎖匙'));return done(T('B starts heavier. The key might weigh less than, equal to or more than the gap.','B 原本較重。鎖匙可能比重量差輕、剛好相等或較重。'))}
  if(j===6){beam(false,-1,'A − 1','B + 1');return done(T('Move one spoonful from A to B. A gets lighter and B drops.','把一匙豆從 A 移到 B。A 變輕，B 盤下降。'))}
  return done(sign===0?T('The pans are level. A and B weigh the same.','兩盤平衡，A 和 B 一樣重。'):T('The lower pan holds the heavier object, '+(sign>0?'A':'B')+'.','較低的秤盤載着較重的物件 '+(sign>0?'A':'B')+'。'));
 }
 if(k==='units'){
  const w=Math.min(26,240/Math.max(a,b));
  for(const [name,n] of [['A',a],['B',b]]){
   label(18,y+21,name);
   for(let z=0;z<n;z++){const x=36+w*z;if(!same&&name==='B')body+='<path d="M'+x+' '+(y+22)+'l12 -19 12 19Z" fill="#ffead3" stroke="#943c13"/>';else box(x,y+3,w-2,19)}
   y+=30;note(name+' = '+n+' '+(same?'□':name==='A'?'□':'△'));
  }
  return done(same?T('Each block weighs the same. B balances more blocks, so B is heavier.','每塊積木一樣重。B 能平衡較多積木，所以較重。'):T('The two rows use different weights per block. Counts alone cannot tell us which is heavier.','兩行積木每塊的重量不同，不能只看數量判斷輕重。'));
 }
 if(k==='range'||lesson===2&&j===6){
  const lo=a||5,hi=b||6;line(42,55,258,55);
  for(const x of [42,258])body+='<circle cx="'+x+'" cy="55" r="7" stroke="'+rust+'" stroke-width="3" fill="white"/>';
  label(42,86,lo);label(258,86,hi);label(150,32,lo+' &lt; ? &lt; '+hi);y=98;
  return done(T('The weight is strictly between the two marks. '+hi+' units weigh more.','重量在兩個刻度之間，不等於任何一端。'+hi+' 個單位較重。'));
 }
 if(k==='unit'){
  note('1 kg = 1000 g');bar(Array(5).fill(1000));note('5 kg = 5000 g');bar([20],5000);note('20 g');
  return done(a?T('The five large sections represent a bag of rice. Each is 1 kg.','五大格代表一袋米，每格是 1 公斤。'):T('The tiny strip represents a small eraser. Use grams.','短小的棒代表一塊小擦膠，用克表示。'));
 }
 if(k==='mixed'||k==='kilograms'||k==='gramsback'){
  const n=k==='gramsback'?1:a,extra=b||0;
  note('1 kg = 1000 g');bar([...Array(n).fill(1000),...(extra?[extra]:[])],n*1000+extra,'',n);
  note(n+' × 1000 = '+n*1000+' g');
  if(extra)note(n*1000+' + '+extra+' = '+(n*1000+extra)+' g');
  return done(T('Each full section is 1 kg. Add any extra grams once.','每大格是 1 公斤。餘下的克數只加一次。'));
 }
 if(!j)return '';
 if(lesson===0){
  if(j===1){compare(145,130,'①','②');note('145 − 130 = 15 g')}
  if(j===2){bar([210,70],280,'',1);note('210 + 70 = 280 g')}
  if(j===3){bar([125,40],165,'',1);note('165 − 40 = 125 g')}
  if(j===4){bar([420]);bar([190,210],420);note('420 − (190 + 210) = 20 g')}
  if(j===5){bar([210,30],240,'',1);bar([180,30],240,'',1);note('(240 − 180) ÷ 2 = 30 g');note('240 − 30 = 180 + 30')}
  if(j===6){bar([200,100],300,'',1);bar([225,35],300,'',1);note('300 − 100 = 200 g');note('260 − 35 = 225 g');note('225 − 200 = 25 g')}
  return done([null,T('Compare the pear with the apple below.','上方是梨，下方是蘋果，比較兩者的重量。'),T('The extra section is how much heavier the book is.','虛線部分是書本比筆袋重的部分。'),T('Remove the dashed box weight to leave the toy.','扣去虛線框代表的盒重，餘下的是玩具重。'),T('Compare the melon with both oranges together.','把瓜與兩個橙的總重量比較。'),T('Move the dashed part from the top bag to the bottom one. Each ends at 210 g.','把上袋的虛線部分移到下袋，兩袋各重 210 克。'),T('Exclude both dashed tins. Compare the biscuits left inside.','扣去兩個虛線框代表的罐重，再比較餅乾的重量。')][j]);
 }
 if(lesson===2){
  if(j===1){bar([8,2],10,'A',1);bar([10],10,'B');note('10 − 8 = 2')}
  if(j===2){bar([5,5,5]);note('5 × 3 = 15')}
  if(j===3){bar([7,2],9,'',1);note('9 − 2 = 7')}
  if(j===4){bar([4,4,3],11,'',2);note('(11 − 3) ÷ 2 = 4')}
  if(j===5){bar([3,3,3,3,3],15,'A');bar([12,3],15,'B',1);note('5 × 3 − 12 = 3')}
  return done(j===4?T('Set aside three cubes. Split the rest equally between two toys.','先拿走三粒正方體，再把餘下的平均分給兩件玩具。'):T('Read each section in equal small units.','用相同重量的小單位讀出每段的重量。'));
 }
 note('1 kg = 1000 g');
 if(lesson===3){
  const parts=[[750,250],[1000,350],[600,600,600,200],[225,225,225,225,100],[450,450,450,450,200],[2000,850,200]][j-1];
  bar(parts,undefined,'',parts.length-1);
  if(j===6){bar([3000],3050);note('2000 + 850 + 200 = 3050')}
  note(['1000 − 750 = 250 g','1000 + 350 = 1350 g','2000 − 3 × 600 = 200 g','1000 − 4 × 225 = 100 g','(2000 − 200) ÷ 4 = 450 g','3050 − 3000 = 50 g'][j-1]);
  return done([null,T('The dashed part is the rice left.','虛線部分是餘下的米。'),T('Add the game to the book.','把遊戲和書本的重量相加。'),T('The last part is the unused allowance.','最後一段是餘下的限額。'),T('The last part is missing from 1 kg.','最後一段是距離 1 公斤還差的重量。'),T('Exclude the crate. Each equal section is one melon.','扣去木箱，每個相等部分代表一個瓜。'),T('Include the basket. Compare the top bar with the limit below.','連籃子一起計算，再與下方的重量上限比較。')][j]);
 }
 if(lesson===4){
  if(j===1){bar([2150,250],2400,'',1);note('2150 + 250 = 2400 g')}
  if(j===2){compare(1025,1110,'①','②');note('1110 − 1025 = 85 g')}
  if(j===3){bar([1900,400],2300,'',1);note('2300 − 400 = 1900 g')}
  if(j===4){compare(4050,4005,'①','②');note('4 kg 5 g = 4005 g');note('4050 − 4005 = 45 g')}
  if(j===5){compare(1425,1575,'①','②');note('3000 − 1425 = 1575 g');note('1575 − 1425 = 150 g')}
  if(j===6){bar([320,320,320,120],1080,'',3);note('1080 − 3 × 320 = 120 g')}
  return done(T('Read the bars in grams. Keep all three places after the thousands digit.','棒形圖以克為單位。千位後要保留百位、十位和個位。'));
 }
 return '';
}


function capacity(q,T,answer){
 const l=q.lesson?.slice(11);
 if(!q.lesson?.startsWith('p3-capacity')||!['meaning','pour','units','litres','records'].includes(l))return '';
 const [a,b,same]=q.args||[],k=q.kind;
 const m=q.id.match(/-(normal|difficult)-([123])-r2$/);
 const j=m?Number(m[2])+(m[1]==='normal'?0:3):0;
 let body='',y=12,labels=[];
 const ink='#173d59',accent='#903907';
 function text(x,h,t,c=ink){labels.push(t);body+='<text x="'+x+'" y="'+h+'" fill="'+c+'">'+t+'</text>'}
 function note(s){text(150,y+18,s);y+=30}
 function path(d,c=ink,dash=false){body+='<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="2.4" '+(dash?'stroke-dasharray="5 3"':'')+'/>'}
 function done(c){return diagram(body,labels.join(' · ')+'. '+c,c,y+4)}
 function vessel(x,w,h,f,tag){
  const top=y+116-h,base=y+116;
  if(f>0)body+='<rect x="'+x+'" y="'+(base-h*f)+'" width="'+w+'" height="'+(h*f)+'" fill="#a5ddf5"/>';
  path('M'+x+' '+top+'v'+h+'h'+w+'v-'+h);
  path('M'+x+' '+top+'h'+w,accent,true);
  if(f>0&&f<1)path('M'+x+' '+(base-h*f)+'h'+w);
  text(x+w/2,base+24,tag);
 }
 function strip(values,total=values.reduce((p,n)=>p+n,0),tag='',mark=-1){
  let x=tag?39:10;
  if(tag)text(18,y+21,tag);
  const scale=(290-x)/total;
  values.forEach((v,n)=>{
   const w=v*scale,alt=n===mark;
   body+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="29" fill="'+(alt?'#ffebd5':'#cef0ff')+'" stroke="'+(alt?accent:ink)+'" stroke-width="1.6" '+(alt?'stroke-dasharray="4 2"':'')+'/>';
   if(w>String(v).length*12+5)text(x+w/2,y+21,v);
   x+=w;
  });y+=39;
 }
 if(k==='height'){
  vessel(46,45,110,0,'A');vessel(153,123,63,0,'B');y+=150;
  note('A  ?  B');
  return done(T('A is taller but narrower. Measure both when full using the same cup.','A 較高但較窄。用同一隻杯量度兩個容器盛滿時的水量。'));
 }
 if(k==='maximum'){
  vessel(32,86,105,b/a,b+' mL');vessel(182,86,105,1,a+' mL');y+=148;
  if(Number(answer)===b){
   note(b+' + '+(a-b)+' = '+a+' mL');
   return done(T('You gave the amount now. Add the empty space above the water to find the capacity.','你填的是現有的水量。加上水面以上還能盛載的水量，才是容量。'));
  }
  return done(T('Same container, now and when full. The dashed line marks its capacity.','左圖是現在的水量，右圖是同一容器盛滿時的水量。虛線標示容量。'));
 }
 if(k==='pour'){
  const known={space:[70,105],equal:[88,88],left:[105,70]}[a];
  if(known){
   const [u,v]=known;
   vessel(35,78,u,Math.max(0,u-v)/u,'A');vessel(187,78,v,Math.min(1,u/v),'B');y+=148;
   note(a==='space'?'A &lt; B':a==='left'?'A &gt; B':'A = B');
   return done(a==='space'?T('After pouring, A is empty and B still has room. B holds more.','倒完後，A 已空，B 還有空位，所以 B 容量較大。'):a==='left'?T('B is full and A still has water. A holds more.','B 已滿，A 還有水，所以 A 容量較大。'):T('A empties just as B fills. The capacities match.','A 的水剛好倒滿 B，兩者容量相同。'));
  }
  if(a==='spill'){
   vessel(46,80,100,.6,'B');body+='<path d="M212 57 Q174 106 212 106 Q250 106 212 57Z" fill="#a5ddf5" stroke="#173d59" stroke-width="2"/>';text(212,152,T('spill','灑出'));y+=151;note('A  ?  B');
   return done(T('Some water missed B. Repeat without spilling to compare.','有些水灑了出來。再試一次，不要把水灑出，才能比較。'));
  }
  if(!['partial','notempty'].includes(a))return '';
  note(T('Before pouring','倒水前'));
  vessel(35,78,94,a==='partial' ? .55 : 1,'A');vessel(187,78,94,a==='partial'?0:.3,'B');y+=147;
  note('A  ?  B');
  return done(a==='partial'?T('A did not start full. Fill it to the dashed line before comparing.','A 起初未滿。先把 A 裝滿至虛線，才可比較。'):T('B already had water. Empty B first so only water from A is measured.','B 原本有水。先倒空 B，才可只量度從 A 倒過來的水。'));
 }
 if(k==='cups'){
  for(const [tag,n] of [['A',a],['B',b]]){
   const diff=!same&&tag==='B';
   note(tag+'   '+n+' '+T('cups','杯'));
   for(let z=0;z<n;z++){
    const x=13+23*(z%12),h=y+28*Math.floor(z/12);
    path('M'+x+' '+h+(diff?'v18h16v-18':'l3 18h10l3 -18'),diff?accent:ink);
    path('M'+x+' '+h+'h16',diff?accent:ink,true);
   }
   y+=28*Math.ceil(n/12);
  }
  return done(same?T('The same cup fills both. B needs more full cups, so B holds more.','用同一隻杯量度，注滿 B 要較多杯水，所以 B 容量較大。'):T('The cup shapes stand for different cup sizes. Counts alone cannot decide.','兩種杯形代表大小不同的杯，不能只憑杯數判斷容量。'));
 }
 if(k==='unit'){
  vessel(16,154,107,1,'8 L');vessel(213,52,34,1,'180 mL');y+=149;
  return done(a?T('Use litres for a large bucket. One litre is 1000 mL.','大水桶用升量度。1 升等於 1000 毫升。'):T('A small cup holds a fraction of a litre. Use millilitres.','小杯的容量不足一升，用毫升量度。'));
 }
 if(k==='symbol'){
  vessel(38,74,80,1,'ml');vessel(188,74,80,1,'mL');text(150,y+85,'=');y+=148;
  return done(T('Both labels mean millilitres. The amount stays the same.','兩個寫法都表示毫升，水量相同。'));
 }
 if(['mixed','litres','litresback'].includes(k)){
  const n=k==='litresback'?1:a,extra=b||0;
  note('1 L = 1000 mL');strip([...Array(n).fill(1000),...(extra?[extra]:[])],n*1000+extra,'',n);
  note(n+' × 1000 = '+n*1000+' mL');
  if(extra)note(n*1000+' + '+extra+' = '+(n*1000+extra)+' mL');
  return done(T('Each full section is one litre. Add any remaining millilitres.','每大格是一升。再加上餘下的毫升數。'));
 }
 if(!j)return '';
 if(l==='meaning'){
  if(j<=3){
   const [full,now]=[[600,250],[700,150],[750,480]][j-1];
   vessel(35,80,100,now/full,now+' mL');vessel(185,80,100,1,full+' mL');y+=150;
   note(['600 − 250 = 350 mL','150 + 550 = 700 mL','750 − 270 = 480 mL'][j-1]);
   return done(T('Look at the empty space on the left. It takes '+(full-now)+' mL to reach the dashed line.','看左圖的空位。再加 '+(full-now)+' 毫升便到虛線。'));
  }
  if(j===4){strip([300,500],800,'',1);note('500 − 200 = 300 mL');note('300 + 500 = 800 mL');return done(T('Add the refill to the water left in the jar.','把補充的水量加上罐內剩下的水量。'))}
  if(j===5){strip([600,50],750,'A',1);strip([400,350],750,'B',1);note('A = 650 mL');note('B = 750 mL');note('750 − 650 = 100 mL');return done(T('Include the dashed gaps to compare full capacities.','把虛線框內的空位也算進去，再比較容量。'))}
  strip([250,400,100],800,'',2);strip([800]);note('250 + 500 − 100 = 650');note('800 − 650 = 150 mL');
  return done(T('Exclude the dashed spill before comparing with the 800 mL jar.','先扣去虛線框代表的溢出水量，再與 800 毫升的罐比較。'));
 }
 if(l==='pour'){
  if(j===1||j===4||j===6){
   const extra=[0,120,0,0,150,0,80][j],start=j===4?100:0;
   const row=(name,n)=>{text(18,y+21,name);body+='<rect x="39" y="'+y+'" width="146" height="30" fill="#cef0ff" stroke="#173d59"/>';text(112,y+21,T('same','相同'));if(n){body+='<rect x="185" y="'+y+'" width="'+n*.65+'" height="30" fill="#ffebd5" stroke="#903907" stroke-dasharray="4 2"/>';text(185+n*.325,y+21,n)}y+=40};
   row('A',extra);row('B',start);note(extra+' − '+start+' = '+(extra-start)+' mL');
   return done(j===4?T('Cancel the water poured from A to B. Compare what stayed in A with what was already in B.','扣去從 A 倒進 B 的相同水量，比較 A 剩下的水和 B 原有的水。'):j===6?T('B holds the water poured out. A also has 80 mL of empty space.','倒出的水剛好注滿 B。A 原本還有 80 毫升的空位。'):T('The dashed section is the water left in A after B fills.','虛線框代表注滿 B 後 A 剩下的水。'));
  }
  if(j===2){strip([450,200],650,'',1);note('450 + 200 = 650 mL')}
  if(j===3){strip([480,420],900,'',1);note('900 − 480 = 420 mL')}
  if(j===5){strip([650,50],700,'',1);note('650 + 50 = 700 mL')}
  return done(j===2?T('The dashed part fills the space left in B.','虛線部分填滿 B 餘下的空位。'):j===3?T('The dashed part stays in the jug.','虛線部分留在水壺內。'):T('Include the water caught in the tray. It came from A too.','托盤接着的水也來自 A，要一併計算。'));
 }
 if(l==='units'){
  if(j===1){strip([8,2],10,'B',1);strip([8],10,'A');note('10 − 8 = 2')}
  if(j===2){strip([3,3,3,3]);note('4 × 3 = 12')}
  if(j===3){strip([3,4,5],12,'',2);note('12 − 3 − 4 = 5')}
  if(j===4){strip(Array(8).fill(2),16,'A');strip([13],16,'B');note('8 × 2 − 13 = 3')}
  if(j===5){strip(Array(7).fill(2),14,'',0);note('14 ÷ 7 = 2');note('(14 − 2) ÷ 2 = 6')}
  if(j===6){strip(Array(5).fill(3),15,'',0);note('(15 − 3) ÷ 3 = 4')}
  return done(j>=5?T('The dashed part is already in the container. Count the groups left to add.','虛線部分是已有的水，數一數還要加多少組。'):T('Read every number in the same cup size.','每個數都用同一大小的杯作單位。'));
 }
 note('1 L = 1000 mL');
 if(l==='litres'){
  const parts=[[650,350],[1000,1000,250],[400,400,200],[1000,50],[650,450,450,450],[1250,250]][j-1];
  strip(parts,undefined,'',j===5?0:parts.length-1);
  if(j===4)note('3 × 350 = 1050 mL');
  if(j===6)note('3000 ÷ 2 = 1500 mL');
  note(['1000 − 350 = 650 mL','2000 + 250 = 2250 mL','1000 − 800 = 200 mL','1050 − 1000 = 50 mL','(2000 − 650) ÷ 3 = 450 mL','1500 − 1250 = 250 mL'][j-1]);
  return done([null,T('Remove the dashed amount.','扣去虛線部分的水量。'),T('Add the cup to the two litres.','把一杯水加進兩升水中。'),T('The dashed part is the milk still needed.','虛線部分是還欠的牛奶。'),T('The dashed part cannot fit in the jug.','虛線部分超出水壺的容量。'),T('Set aside the soup already in the pot. Share the space among three cups.','扣去已有的湯，餘下的空位平均分成三杯。'),T('The bar is one bottle. The dashed part is empty.','整棒代表一瓶，虛線部分是空位。')][j]);
 }
 if(j===1){strip([1200,350],1550,'',1);note('1200 + 350 = 1550 mL')}
 if(j===2){strip([2005],2080);strip([2080]);note('2080 − 2005 = 75 mL')}
 if(j===3){strip([800,250],1050,'',1);note('1050 − 250 = 800 mL')}
 if(j===4){strip([3030],3300);strip([3300]);note('3 L 30 mL = 3030 mL');note('3300 − 3030 = 270 mL')}
 if(j===5){strip([2040,960],3000,'',1);note('3000 − 2040 = 960 mL')}
 if(j===6){strip([950,800,350],2100,'',2);note('2100 − 950 − 800 = 350 mL')}
 return done(T('Convert to millilitres first. The bar lengths now use the same unit.','先換算成毫升，棒的長度便以相同單位表示。'));
}


window.MathQuizP3Why = (q,T,answer) => quadReview(q,T,answer) || triangleReview(q,T,answer) || arithmeticReview(q,T,answer) || numberReview(q,T,answer) || workedProduct(q,T,answer) || divisionReview(q,T,answer) || mixedReview(q,T,answer) || fractionReview(q,T,answer) || operationReview(q,T,answer) || barReview(q,T,answer) || dayReview(q,T,answer) || spanReview(q,T,answer) || measureReview(q,T,answer) ;
})();
