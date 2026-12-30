/* Short village errands. The same diagram is available on the page
   and on the drawing sheet. This module holds no pupil or score data. */
window.VillageErrands198=(()=>{
 'use strict'
 const ink='#264050',indigo='#225b80',fog='#d7eefb',green='#096253',grass='#d6f3dd',warm='#ffe8ad',rust='#92462e',pink='#ffdbce'
 const repeat=(n,fn)=>{for(let j=0;j<n;j++)fn(j)}
 // Keep one question stable when reopened. In a nine-round cycle the
 // correct number can take any position and any feasible size rank.
 function options(answer,round,salt=0,unit=1){
  const m=Math.abs(round),cycle=Math.floor(m/9)
  const key=Math.abs(17*salt+7*cycle+11*year)
  const i=(m+key)%9
  const slot=[1,0,2,0,2,1,2,1,0][i]
  let rank=([0,2,1,0,2,1,0,2,1][i]+Math.floor(key/5))%3
  // A question with answer 0 or 1 cannot always have two smaller choices.
  if(rank*unit>answer)rank=Math.min(Math.floor(answer/unit),rank)
  const answers=[-rank,1-rank,2-rank].map(k=>answer+k*unit)
  const others=answers.filter(x=>x!==answer)
  if((key+Math.floor(m/2))%2)others.reverse()
  others.splice(slot,0,answer)
  return others
 }
 function drawing(label,model){
  const [kind,a,b,c,d]=model
  if(kind==='over')return VillageGatherings198.drawing(label,['divide',a,b])
  if(kind==='plus'&&Math.max(a,b)<=8)return VillageGatherings198.drawing(label,['add',a,b,0])
  const {figure,fill,line,txt,circ,path}=VillageSheets198.paperKit(label,'village'+kind,132)
  figure.dataset.family=kind
  fill(2,2,384,128,'#fffcf2','#e4ba7a',13,2)
  function card(x,y,w,h,v,colour=grass,stroke=green,pt=19){
   fill(x,y,w,h,colour,stroke,5,1.6)
   if(v!==undefined)txt(v,x+w/2,y+h/2,pt,stroke)
  }
  function bracket(x,y,width,title,down=false,pt=17){
   const t=down?1:-1
   line(x,y,x+width,y,ink,1.5)
   for(const k of [x,x+width])line(k,y,k,y+t*6,ink,1.5)
   txt(title,x+width/2,y+t*17,pt,ink)
  }
  const joint=(x,y)=>{circ(x,y,3.8,'#fffdf6',rust,1.6)}
  if(kind==='jumps'){
   const step=(333)/(c||1)
   const xs=Array.from({length:c+1},(_,j)=>28+step*j)
   line(25,66,363,66,green,3)
   xs.forEach((x,j)=>{
    card(x-22,48,44,37,j===c?'?':a+j*b,j===c?warm:grass,j===c?rust:green)
    if(j===c)return
    const y=x+step/2
    path('M'+x+' 44Q'+y+' 17 '+(x+step)+' 44',0,0,1,'none',indigo,0,2.2)
    line(x+step-2,35,x+step,44,indigo,2)
    line(x+step-10,42,x+step,44,indigo,2)
    txt('+ '+b,y,17,16,indigo)
   })
   txt((a+(c-1)*b)+' + '+b+' = ?',194,108,18,ink)
  }else if(kind==='ring'){
   const start=time99(a),mid=60-a%60
   const short=b===60?T('1 hour','1 小時'):T(b+' min',b+' 分鐘')
   txt(start+' + '+short+' = ?',194,25,20,ink)
   line(60,78,326,78,green,3)
   if(mid<b){
    const x=60+266*mid/b
    card(x-36,62,72,32,time99(a+mid),fog,indigo,17)
    txt('+'+mid,(60+x)/2,54,16,ink);txt('+'+(b-mid),(x+326)/2,54,16,ink)
    txt(T('Reach the next hour first.','先到下一個正點。'),194,112,18,indigo)
   }else{
    txt('+ '+short,193,58,19,rust)
    txt(T('Follow the minute hand.','跟着分針轉。'),194,110,17,indigo)
   }
   card(15,59,90,39,start,grass,green)
   card(282,59,90,39,'?',warm,rust)
  }else if(kind==='north'){
   const length=Math.min(61/b,195/(a/c)),x=45+length*a/c,z=99-length*b
   line(43,99,x,99,green,5)
   line(x,99,x,z,rust,5)
   repeat(b+1,j=>circ(x,99-length*j,3.5,'#fffdf6',rust,1.6))
   circ(45,99,4,green)
   txt(a+' m',(x+45)/2,76,17,green)
   txt(b+' × '+c+' m',x+70,69,17,rust)
   txt(a+' + '+b+' × '+c+' = ?',194,18,19,ink)
   txt(T('East','東'),(x+45)/2,118,16,ink)
   txt(T('North','北'),x+70,43,16,ink)
  }else if(kind==='plus'||kind==='minus'){
   const add=kind==='plus',total=add?a+b:a,first=add?a:b
   const len=354*first/total
   const sum=add?'?':a
   bracket(17,36,354,sum)
   const narrow=len<40,small=354-len<36
   if(len>0)card(17,44,len,41,narrow?'':first,fog,indigo)
   if(len<354)card(17+len,44,354-len,41,small?'':add?b:'?',grass,green)
   if(narrow){line(18+len/2,83,36,96,indigo);txt(first,36,109,17,indigo)}
   if(small){line(371-(354-len)/2,78,352,95,green);txt(add?b:'?',352,109,17,green)}
   txt((add?a:b)+' + '+(add?b:'?')+' = '+sum,194,107,19,ink)
  }else if(kind==='each'){
   // a equal groups, b in each. Larger arrays are described with labels.
   const blocks=Math.min(a,8),gap=352/blocks
   const large=a>8
   bracket(18,36,352,T(a+' equal groups',a+' 等份'))
   repeat(blocks,j=>{
    if(large&&j===blocks-2){txt('…',18+(j+.5)*gap,59,24,ink);return}
    const x=18+j*gap
    card(x,43,gap-3,43,b>6?b:undefined,j%2?grass:warm,j%2?green:rust)
    if(b<=6){
     const columns=b<4?b:3,z=Math.min(10,(gap-10)/columns)
     repeat(b,t=>{
      const count=Math.min(columns,b-Math.floor(t/columns)*columns)
      const X=x+(gap-3)/2+(t%columns-(count-1)/2)*z,Y=b<=3?64.5:56+16*Math.floor(t/columns)
      circ(X,Y,z*.39,j%2?green:rust)
      circ(X-1.1,Y-1.4,z*.1,'white')
     })
    }
   })
   txt(a+' × '+b+' = ?',194,107,19,ink)
  }else if(kind==='lot'){
   card(21,17,104,91,'',warm,rust)
   fill(33,29,80,53,'#fff8dc',rust,6,2)
   repeat(3,j=>line(36,39+j*14,110,39+j*14,'#eac377',5))
   fill(54,34,38,40,'#fffdf5',rust,5,1)
   txt(b,73,54,21,ink)
   txt(T('each','每組'),73,95,15,rust)
   txt('×',147,62,25,ink)
   card(171,39,72,46,'?',grass,green,22)
   txt('=',268,62,25,ink)
   card(294,39,70,46,a,fog,indigo,19)
  }else if(kind==='fractionOf'||kind==='partOf'){
   const n=kind==='fractionOf'?b:10,used=c
   bracket(16,36,356,T('Total '+a,'共 '+a))
   repeat(n,j=>{
    const w=356/n
    card(16+w*j,43,w-2,40,j<used?'?':'',j<used?grass:fog,j<used?green:indigo)
   })
   bracket(16,91,356*used/n,(kind==='fractionOf'?used+'/'+n:used*10+'%')+'  ?',true)
  }else if(kind==='seats'){
   const dx=Math.min(21,181/b),dy=Math.min(24,106/a)
   fill(13,8,198,116,'#f9e5be','#c88051',13,1.6)
   repeat(a,k=>repeat(b,j=>{
    const x=112+(j-(b-1)/2)*dx,y=66+(k-(a-1)/2)*dy
    fill(x-7,y-6,14,12,fog,indigo,3,1.5)
    line(x-5,y+4,x+5,y+4,indigo,3)
   }))
   txt(T(a+' rows',a+' 排'),292,25,19,ink)
   txt(T(b+' seats each','每排 '+b+' 個座位'),292,57,17,ink)
   card(226,78,142,37,a+' × '+b+' = ?')
  }else if(kind==='sail'){
   // a: displayed times, b: arrival limit or ready time, c: journey, d: year
   const first=d===1?T('Which hour?','幾時開船？'):d===2?T('Ready at ','準備好 ')+time99(b):'? + '+c+T(' min',' 分鐘')+' ≤ '+time99(b)
   txt(first,194,23,20,ink)
   line(34,61,359,61,green,3)
   line(352,55,360,61,green);line(352,67,360,61,green)
   a.forEach((t,i)=>{
    const x=70+i*123
    circ(x,61,7,grass,green,2)
    card(x-51,78,102,38,time99(t),fog,indigo)
   })
  }else if(kind==='brace'){
   const tri=a===3,onlySides=d
   const w=onlySides?tri?118:130:tri?Math.min(166,83*b/Math.sqrt(c*c-b*b/4)):Math.min(152,74*b/c)
   const h=onlySides?tri?79:74:tri?Math.sqrt(c*c-b*b/4)*w/b:c*w/b
   const x=194-w/2,y=57-h/2
   const points=tri?[[194,y],[x+w,y+h],[x,y+h]]:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]
   points.forEach(([u,v],i)=>{
    const [xx,yy]=points[(i+1)%a]
    line(u,v,xx,yy,rust,7);line(u,v,xx,yy,warm,3)
   })
   points.forEach(([u,v])=>joint(u,v))
   if(onlySides)txt(T('Trace each side once.','沿圖形逐邊描一次。'),194,113,18,indigo)
   else{
    txt(b+' cm',194,110,16,indigo)
    if(!tri)txt(b+' cm',194,y+15,15,indigo)
    for(let j of [-1,1])txt(c+' cm',194+j*((tri ? .25 : .5)*w+48),56,16,indigo)
   }
  }else if(kind==='spend'||kind==='bring'){
   const cost=kind==='spend',x=346*(b*c)/a
   bracket(21,32,346,T(cost?'Start with '+a:'Need '+a,cost?'原有 '+a:'需要 '+a))
   if(x>0)card(21,42,x,42,x>=92?b+' × '+c:undefined,pink,rust,16)
   if(x<346)card(21+x,42,346-x,42,'?',grass,green,17)
   txt(a+' − ('+b+' × '+c+') = ?',194,106,18,ink)
  }else throw Error('Unknown village picture')
  return figure
 }
 let visit=0
 function add(prompt,area,msg,pic,hint,model,retry=false,round){
  const tools=VillageGatherings198.setup({p:{hint},prompt,area,msg,pic,model,errand:round||['quick',++visit]})
  if(retry)tools.showPicture()
  return tools
 }
 // Buddy missions keep the previous step visible. All ten boards come
 // from the same numbers used for marking, including the starting time.
 function mission(i,k,y,n){
  const a=2+n%3+(y-1)*2,b=1+y+n%2,c=a+b,d=c+b,p=y<3?2:y+1,u=y<3?1:y<5?10:25,m=a*u,h=b*u
  const span=y<3?60:y<5?15:35,minute=(7+n%3)*60+(y<3?0:45)+k*span
  const model=[
   ['jumps',a,b,3+k],
   ['ring',minute,span],
   k?['minus',c,b]:['minus',c,a],
   k?['minus',m+2*h,m+h]:['plus',m,h],
   k?['plus',m,m]:['minus',m+h,h],
   k?['minus',d,c]:['plus',a,b],
   k?['minus',a*p,b]:y<3?['plus',a,a]:['each',p,a],
   k?['minus',a,1]:['minus',c,b],
   k?['plus',2*a,2]:['plus',a,a],
   k?['north',m,b,u]:['each',a,u]
  ][i]
  const gap=i===1&&y>2?5:([3,4,9].includes(i)?u:1)
  return {i,k,a,b,c,d,m,h,p,u,minute,span,gap,model}
 }
 function still(bearId,x,y,z){
  const prev=g
  g=VillagePictures198.ctx
  try{VillagePictures198.at(x,y,z,()=>bear(0,0,0,1,true,bearId))}
  finally{g=prev}
 }
 function missionScene(parent,q){
  const {i,k,a,b,c,d,m,h,p:groups,u,minute,span}=q
  const statements=[
   Array.from({length:3+k},(_,j)=>a+j*b).concat('?').join('   '),
   time99(minute)+'   +   '+(span===60?'1 h':span+' min'),
   T(c+' red, '+a+' blue',c+' 紅，'+a+' 藍'),
   k?(m+h)+' / '+(m+2*h)+' mL':m+' mL + '+h+' mL',
   k?m+' g + '+m+' g':(m+h)+' g − '+h+' g',
   k?d+' m − '+c+' m':a+' m + '+b+' m',
   k?(groups*a)+' − '+b:groups+' × '+a,
   k?a+' m − 1 m':c+' m − '+b+' m',
   k?2*a+' + 1 + 1':a+' + '+a,
   k?m+' m + '+b+' × '+u+' m':a+' × '+u+' m'
  ]
  const I=VillagePictures198,{at,brush,make,wash,r,line,text,dot,oval,arc,gleam}=I
  const tag=statements[i]
  const cnv=make(parent,'pgErrandArt',nameOf(i)+' · '+tag)
  cnv.dataset.mission=i
  return brush(cnv,370,132,()=>{
   if(i===2)I.water();else if(i===4||i===6)I.kitchen();else I.landscape()
   I.flower(18,116,.94);I.flower(91,120,1.3)
   still(i,54,123,.97)
   r(107,8,255,119,15,'#734624')
   r(107,5,255,119,15,wash(6,118,'#fffdf2','#fff3d1'),'#79462f',2.2)
   const top='#23706d'
   function card(x,y,width,label,bg='#fff8db',col=ink,size=19){
    r(x-width/2,y-14,width,28,7,bg,'#96613e',1.3)
    text(label,x,y,size,col,770)
   }
   function flask(x,percent,red=false){
    r(x-27,21,54,61,8,'#e4f8f7','#194c57',2)
    const height=54*percent
    r(x-24,79-height,48,height,5,red?'#f2836d':'#30b5d8')
    line(x-24,79-height,x+24,79-height,red?'#af3e2f':'#137897',2)
    for(let l=0;l<4;l++)line(x-27,33+l*12,x-17,33+l*12,ink,1.7)
    r(x-31,17,62,8,4,'#87deed',ink,1.8)
    line(x+15,31,x+15,54,'#ffffff99',3)
   }
   if(i===0){
    I.lock(147,67,.91)
    for(let l=0;l<3;l++){
     const x=202+l*54
     r(x-19,26,38,45,6,top,ink,2);r(x-16,33,32,30,4,'#ffdc82','#9e6026',1.3)
     for(let y of [29,67])line(x-5,y,x+5,y,'#fce6c6',1.6)
     text('?',x,48,21,ink)
    }
    gleam(179,23,1.1)
   }else if(i===1){
    I.clock(170,64,54,minute,true)
    r(231,28,119,35,9,top,ink,2);text(time99(minute),290,45,25,'#fffdf0')
    text('+ '+(span===60?'1 h':span+' min'),290,87,21,indigo)
   }else if(i===2){
    for(let j=0;j<2;j++){
     const y=33+36*j,nn=j?a:c,w=133*nn/c
     I.fish(115,y,49,j?1:2)
     r(169,y-12,w,24,5,j?'#2283ad':'#d14048',j?'#165171':'#903340',1.6)
     if(j)for(let l=6;l<w-3;l+=9)line(169+l,y-9,169+l,y+9,'#a1dbff',1)
     if(k&&!j){
      const x=169+133*a/c
      for(let l=6;l<302-x-3;l+=9)line(x+l-4,y-8,x+l+3,y+8,'#ffdbbe',1.5)
      line(x,y-15,x,y+15,ink,2)
     }
     text(nn,328,y,20,ink)
    }
   }else if(i===3){
    if(!k){
     flask(162,m/(m+h));flask(305,h/(m+h),true)
     text('+',233,52,31,ink)
    }else{
     flask(206,(m+h)/(m+2*h))
     text('?',275,39,27,indigo)
     line(240,31,255,31,ink,2)
     line(240,79-(m+h)/(m+2*h)*54,255,79-(m+h)/(m+2*h)*54,ink,2)
    }
   }else if(i===4){
    const bowl=(filled)=>{
     if(filled)I.p('M-40 0Q-26 -10 -17 -12Q-4 -34 13 -17Q30 -17 40 0Z','#fffdfa','#b98959',2)
     I.p('M-43 0H43Q38 29 17 34H-17Q-39 27 -43 0Z',wash(0,34,'#85d5db','#22788c'),ink,2)
     r(-45,-2,90,7,3,'#2f989e',ink,1.5)
     arc(-6,6,21,1.98,2.81,'#c3f2f8',3)
    }
    at(166,44,1,()=>bowl(true));at(303,44,1,()=>bowl(k===1))
    text(k?'+':'−',234,53,28,ink)
   }else if(i===5){
    r(120,43,229,32,7,'#85dbea')
    I.p('M119 62Q130 52 144 62T172 62T200 62T228 62T256 62T284 62T312 62T340 62',null,'white',2)
    const plank=(x,w,txt,paint=true)=>{
     r(x,30,w,30,3,paint?'#f7be70':'#fffefa',paint?'#8a4a25':ink,2)
     for(let f of [x+4,x+w-4])dot(f,36,1.4,ink)
     text(txt,x+w/2,45,18,ink)
    }
    const span=224*(k?c/d:a/c)
    plank(122,span,k?c:a);plank(122+span,224-span,k?'?':b,!k)
   }else if(i===6){
    if(!k){
     const nx=Math.min(groups,4),rows=Math.ceil(groups/nx)
     repeat(groups,j=>{
      const x=235+(j%nx-(Math.min(nx,groups-nx*Math.floor(j/nx))-1)/2)*55,y=rows===1?57:32+38*Math.floor(j/nx)
      r(x-23,y-12,46,22,5,'#edb362','#804324',1.6);line(x-24,y-12,x+24,y-12,'#a26638',4)
      I.fruit(x-11,y-3,.41,2);text('×'+a,x+7,y,14,ink)
     })
    }else{
     I.basket(163,57,.82);I.fruit(162,40,.73,2)
     card(235,48,54,groups*a,grass,green);text('−',280,47,25,ink);card(324,48,36,b,pink,rust)
    }
   }else if(i===7){
    I.p('M129 84L208 17L284 84Z',wash(19,66,'#308386','#7bb875'),ink,2)
    I.p('M181 40L208 17L235 40L220 34L214 43L199 35Z','#f6fffb')
    line(130,84,208,17,'#6d543b',5);line(130,84,208,17,'#ffe3a4',2.1)
    const t=(b+k)/c
    dot(130+78*t,84-67*t,6,'#ef5737',ink,1.8)
    I.flag(208,19,.55);card(307,49,70,(k?a:c)+' m',fog,indigo)
   }else if(i===8){
    for(const sign of [-1,1]){
     oval(234+sign*46,49,46,36,sign===1?'#9361b9':'#8555b0','#542d77',2)
     repeat(a,j=>dot(234+sign*(19+15*(j%4)),26+15*Math.floor(j/4),5.9,'#fff2a6','#633778',1.15))
     if(k)text('+1',234+sign*106,53,17,indigo)
    }
    r(230,25,9,58,5,'#452948');dot(234,22,8,'#452948')
    for(const t of [-1,1])line(234,20,234+t*12,11,'#452948',2.4)
   }else{
    const x0=126,xx=174,yy=57,dist=Math.min(xx/a,yy/b)
    const x=x0+dist*a,top=78-dist*b
    for(let j=0;j<=a;j++)line(x0+j*dist,top,x0+j*dist,78,'#b5c9b8',1)
    for(let j=0;j<=b;j++)line(x0,78-j*dist,x,78-j*dist,'#b5c9b8',1)
    line(x0,78,x,78,green,4)
    if(k)line(x,78,x,top,rust,4)
    dot(x0,78,4,ink)
    dot(x,k?top:78,5,'#ffcb39',ink,1.8)
    card(x0+(x-x0)/2,56,56,a+' →','#fffdec',green,16)
    if(k)text(b+' ↑',Math.min(329,x+36),49,17,rust)
   }
   if(i!==1)text(tag,234,103,18.5,ink)
  })
 }
 function pieScene(parent,host,k,y,guests,each,berries,task){
  const I=VillagePictures198,{at,brush,make,wash,r,line,text,dot,oval,arc,gleam,p}=I
  const cnv=make(parent,'pgErrandArt',task)
  cnv.dataset.stage=k
  function berry(x,y,z,ripe=true){
   at(x,y,z,()=>{
    p('M0 -7 C10 -12 13 -4 8 4 Q0 18 -8 4 C-13 -4 -10 -12 0 -7Z',ripe?wash(-6,16,'#ff7162','#d32b35'):wash(-7,16,'#dff0b5','#77ab51'),ripe?'#9e2530':'#335e30',1.5)
    p('M-7 -11L-2 -9L0 -14L2 -9L7 -10L4 -6L7 -4L1 -5L0 -2L-2 -5L-7 -4L-4 -7Z','#409148','#23502e',.85)
    for(let v of [-5,0,5])dot(v,0,.95,'#fff9b5')
    dot(-2,4,.95,'#fff9b5');dot(2,4,.95,'#fff9b5')
   })
  }
  function tart(x,y,z){
   at(x,y,z,()=>{
    oval(0,13,40,9,'#572b2b33')
    p('M-37 0L-29 14Q0 25 29 14L37 0Z',wash(0,18,'#fff093','#c97731'),'#7e3e24',2)
    for(let n=-3;n<=3;n++)line(n*9,4,n*7,15,'#a85c2a',1.5)
    oval(0,-1,38,15,'#ffce61','#914519',2.3)
    oval(0,-2,32,11,'#c63835','#94312d',1.4)
    for(let sign of [-1,1])for(let j=-1;j<2;j++)line(-14+16*j,sign*(j?6:9)-2,14+16*j,-sign*(j?6:9)-2,'#ffcf75',4)
    berry(0,-9,.88);gleam(-24,0,.43)
   })
  }
  return brush(cnv,370,132,()=>{
   if(!k)I.landscape();else if(k===1)I.kitchen();else I.water()
   if(k===0){
    const large=y>=5,rows=large?5:y===1?2:guests,cols=berries/(large?4:rows)
    const h=116/rows,w=246/cols,z=Math.min(1.5,(h-1)/26,(w-1)/23)
    for(let j=0;j<rows;j++){
     r(108,8+j*h,254,h-1,6,wash(8+j*h,h,'#b37545','#774021'),'#66371f',1.5)
     repeat(cols,f=>berry(112+(f+.5)*w,9+(j+.5)*h,z,!large||j<4))
    }
    cnv.dataset.fruit=String(cols*rows)
    cnv.dataset.ripe=String(berries)
   }else if(k===1){
    r(110,13,252,112,12,wash(15,100,'#ffe9b0','#c2803f'),'#67351d',2.4)
    r(124,36,224,72,12,wash(30,80,'#49212d','#b14a21'),'#79392c',2.6)
    line(132,90,339,90,'#f0bea0',3)
    for(let i=0;i<8;i++)r(108+i*32,7,32,23,6,i%2?'#d84d3b':'#fff2c9',i%2?'#93321c':'#ce8a3c',1.2)
    berry(149,68,1.34);berry(183,68,1.34)
    text('→',225,66,32,'#fff6e5')
    tart(294,68,.98)
    for(let i of [139,331])dot(i,117,4,'#fff09a','#9a442a',1.4)
   }else{
    oval(267,145,184,82,'#ffe1a3','#855336',2)
    still(host,311,114,.91)
    r(102,68,153,47,8,'#d08344','#7f421c',2)
    for(let j=0;j<4;j++)line(105,78+j*10,252,78+j*10,'#efb46d',1.3)
    for(let u of [-1,1])r(171+u*50,65,10,53,3,'#447e8f','#1e4d64',1.9)
    tart(180,53,1.15)
    r(137,78,84,28,4,'#fff9da',rust,1.5)
    text(k===3?'× '+guests*each:guests+' × '+each,179,92,18.5,ink)
    if(k===4){gleam(125,26,1);gleam(234,36,1.1)}
   }
   still(k===0?host:host===buddy?(buddy+1)%10:buddy,52,123,.96)
  })
 }
 return Object.freeze({options,drawing,add,mission,missionScene,pieScene})
})()
