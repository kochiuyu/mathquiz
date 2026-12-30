/* Six worlds, My Island and the tournament. Use the same drawing for the
   question and its scratch copy. Only the original game commits a win. */
window.VillageFieldTrips198=(()=>{
 'use strict'
 const I=window.VillagePictures198
 const {part,key,status,group,setPressed,reaction,cellKeys}=VillagePlay198
 const kit=(...args)=>VillageSheets198.paperKit(...args)
 const live=e=>e.isConnected&&dlg.open&&!document.getElementById('changed16')
 const sea='#117273',navy='#163b57',coral='#a74026',plum='#573668',brown='#82432a',gold='#ffcf5b',teal='#b1eee8',white='#fffcf2',pale='#e1f3fe',rose='#ffe0bb'
 const shade=['#e0f7fb','#322960','#f0e9ff','#ffead9','#e3f5ff','#ecf7d8']
 const tone=['#146888','#8c77c9','#7551a7','#ae503d','#327699','#497749']
 function format(t){return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
 function render(k,j,p,v=null,stage=-1,order=p.choices){
  const [a,b,c,d]=p.data,meter=k===4&&j===0,grid=p.mode==='grid'
  const h=grid?210:meter?206:164
  const code=grid?'snowGrid198':meter?'iceMeter198':[['reef198','tanks198','tunnel198'],['launch198','spaceClock198','stars198'],['castleKey198','crowns198','castleCode198'],['stonePath198','stonePath198','stonePath198'],[],['nests198','fossil198','tracks198']][k][j]
  const out=kit(p.q,code,h)
  const {figure,fill,line,txt,circ,path}=out
  const ink=k===1?'#fff9e3':navy
  const pick=stage===1?sea:stage===0?coral:navy
  const rect=(x,y,w,h,f=white,col=tone[k],rd=8,sw=1.7)=>fill(x,y,w,h,f,col,rd,sw)
  rect(1,1,386,h-2,shade[k],tone[k],16,1.7)
  function tag(s,x,y,w=94,font=17,col=ink,bg=white){
   rect(x-w/2,y-15,w,30,bg,col,12,1.7)
   txt(s,x,y,font,col)
  }
  const tiny=(t,x,y,col=ink)=>txt(t,x,y,15,col)
  const twinkle=(x,y,s=1,col='#ffdb69')=>path('M0 -9L2 -2L8 0L2 2L0 9L-2 2L-8 0L-2 -2Z',x,y,s,col,'none')
  function arrow(x,y,u,w,col=navy){
   const t=Math.atan2(w-y,u-x)
   line(x,y,u,w,col,2.6)
   for(const add of [-.57,.57])line(u,w,u-10*Math.cos(t+add),w-10*Math.sin(t+add),col,2.6)
  }
  function fish(x,y,s){
   path('M-12 0Q-2 -15 12 -1L20 -7V7L12 1Q0 15 -12 0Z',x,y,s,'#ffa35b','#7b494c')
   circ(x-4*s,y-2*s,1.5*s,navy,'none')
   line(x+5*s,y-3*s,x+5*s,y+3*s,white,2*s)
  }
  if(k===0){
   if(j===0)for(let m=0;m<4;m++)circ(349+m%2*11,22+28*m,3+m%2,'#fffef9','#6fbfca',1.2)
   if(j===0){
    const level=v==null?0:v/b,base=146,gap=16
    const scale=i=>base-gap*i
    rect(45,12,119,137,white,navy,6,2.5)
    if(level>0){
     rect(48,scale(level),113,gap*level,'#61cde2','none',2)
     if(level>=2)fish(78,131,.9)
    }
    for(let i=0;i<=8;i++){
     const y=scale(i)
     line(123,y,164,y,i===a?coral:navy,i===a?3.5:1.6)
     txt(i,179,y,14,i===a?coral:navy)
    }
    arrow(214,scale(a),193,scale(a),coral)
    tag(T('1 mark','每格'),275,33,103,17,navy)
    txt(p.label(b),275,67,22,navy)
    txt(T('Water','水量'),275,102,16,navy)
    tag(v==null?'?':p.label(v),275,133,132,20,pick)
   }else if(j===1){
    const w=340/a
    tag(p.label(c),194,26,118,19,navy)
    line(24,49,364,49,navy,2)
    for(let m=0;m<a;m++){
     let x=24+w*m
     rect(x+3,59,w-6,62,m<b?'#72d8fa':white,navy,6)
     line(x+9,74,x+w-9,74,m<b?sea:'#9bbfce',1.8)
     if(m<b)fish(x+w/2,96,Math.min(1,w/55))
     else line(x+w*.33,97,x+w*.67,97,'#8caebc',2)
    }
    const end=24+w*b
    line(27,133,end-3,133,sea,2)
    line(27,126,27,133,sea,2);line(end-3,126,end-3,133,sea,2)
    txt(stage===1?v:'?',24+w*b/2,148,17,sea)
    tiny(T('Equal shares','平均分配'),291,145)
   }else{
    const start=62,end=323
    rect(start,59,end-start,36,'#b9d3cc','#3b7283',7)
    for(let x of [start,end]){
     path('M-19 14V-8A19 19 0 0 1 19 -8V14Z',x,81,1,'#679393',navy)
     path('M-11 14V-7A11 11 0 0 1 11 -7V14Z',x,81,1,navy,navy)
     line(x,100,x,123,navy,2)
    }
    fish(112,31,.9);fish(259,36,.77)
    arrow(65,112,319,112,sea);arrow(76,112,65,112,sea)
    txt(p.label(a),start,139,18,navy)
    txt(p.label(b),end,139,18,navy)
    tag(stage===1?p.label(v):'?',195,77,100,19,navy)
   }
  }else if(k===1){
   // Deliberately leave the chart blank of decorative stars for Count Stars.
   if(j===0)for(const [i,x]of [29,75,133,188,244,296,356].entries())twinkle(x,14+i%3*4,.7)
   if(j===1)for(const x of [158,200,225])twinkle(x,24,.6)
   if(j===0){
    const u=24+340*a/(a+b)
    rect(24,74,u-24,24,'#99ddff',white,0)
    rect(u,74,364-u,24,'#efabff',white,0)
    for(let [x,color] of [[24,'#efa344'],[u,'#99eff4'],[364,'#d888ec']]){
     circ(x,86,11,color,white,2)
     line(x-15,90,x+15,82,white,2.3)
    }
    txt(p.label(a),(24+u)/2,48,17,white)
    txt(p.label(b),(364+u)/2,48,17,white)
    tag(stage===1?p.label(v):T('Total ?','全程？'),194,131,176,18,navy)
   }else if(j===1){
    const clock=(x,minutes)=>{
     circ(x,68,58,'#98dbeb',white,2.4)
     circ(x,68,52,white,navy,2)
     for(let i=1;i<=12;i++){
      let an=i*Math.PI/6,dx=Math.sin(an),dy=-Math.cos(an)
      if(i%3===0)txt(i,x+41*dx,68+41*dy,14,navy)
      else circ(x+43*dx,68+43*dy,2,navy,'none')
     }
     const hand=(time,len,col,sw)=>line(x,68,x+Math.sin(time)*len,68-Math.cos(time)*len,col,sw)
     hand(Math.PI*minutes/360,24,navy,5)
     hand(Math.PI*minutes/30,35,coral,3.5)
     circ(x,68,4,gold,navy,1.5)
     txt(format(minutes),x,144,19,white)
    }
    clock(79,a);clock(309,b)
    arrow(154,50,234,50,white)
    tag(v==null?T('? min','？ 分鐘'):p.label(v),194,89,102,16,pick)
   }else{
    const u=24+(a-b)*340/a
    txt(T('Stars ','星星 ')+a,194,26,21,white)
    line(24,46,364,46,white,2)
    rect(24,57,u-24,56,gold,white,0)
    rect(u,57,364-u,56,'#7762b1',white,0)
    const middle=(24+u)/2,right=(u+364)/2
    txt(stage===1?v:'?',middle,84,21,navy)
    txt(b,right,84,19,white)
    tiny(T('Visible','看見'),middle,136,white)
    tiny(T('Hidden','遮住'),right,136,white)
   }
  }else if(k===2){
   if(j===0){
    const key=(x,n,selected)=>{
     const c=selected?pick:brown
     path('M-42 -4H11V4H-16V15H-24V5H-34V13H-42Z',x,63,1,gold,c)
     circ(x+19,63,19,gold,c,2.5)
     circ(x+19,63,8,shade[k],c,2)
     tag(n,x,118,84,23,c,selected?rose:white)
    }
    for(let j=0;j<3;j++)key(72+j*122,order[j],order[j]===v)
    tiny(b?String(a)+' < ? < '+b:T('Multiples of '+a,a+' 的倍數'),194,22)
   }else if(j===1){
    path('M0 -31L18 0H-18Z',194,141,1,'#9675ca',plum)
    rect(161,139,66,9,gold,brown,3)
    line(74,104,314,104,plum,5)
    circ(194,104,9,gold,plum,2)
    for(const x of [85,303]){
     line(x,104,x,85,plum,3)
     rect(x-66,81,132,10,gold,brown,4)
    }
    for(let i=0;i<a;i++){
     const x=85+(i-(a-1)/2)*Math.min(31,112/a)
     path('M-12 -7L-5 -2L0 -11L6 -2L12 -7L9 8H-9Z',x,31,Math.min(1,4.5/a),gold,brown)
    }
    tiny(T('+ '+b+' coins','另加 '+b+' 枚'),85,63)
    rect(261,19,83,55,'#ffdf86',brown,12)
    txt(c,302,38,21,brown)
    tiny(T('coins','金幣'),302,60,brown)
    txt('=',194,66,34,plum)
    tiny(T('1 crown','一頂皇冠'),68,122)
    tiny(stage===1?v+'':T('How many coins?','多少枚金幣？'),300,126)
   }else{
    const x=56
    const lock=(x,letter)=>{
     path('M-17 0V-14A17 17 0 0 1 17 -14V0',x,73,1,'none',plum,0,6)
     rect(x-32,69,64,48,gold,brown,8,2)
     txt(letter,x,93,24,plum)
    }
    lock(x,stage===1?v:'?')
    arrow(97,94,176,94)
    txt('× '+a,132,65,21,plum)
    rect(182,75,47,38,white,plum)
    txt(stage===1?v*a:'?',206,94,20,plum)
    arrow(235,94,296,94)
    txt('− '+b,264,65,21,plum)
    lock(334,c)
   }
  }else if(k===3){
   path('M3 124 Q71 94 157 120T386 100V146Q386 162 371 162H17Q2 162 2 148Z',0,0,1,'#ef8353','none')
   for(let i=0;i<5;i++){
    const x=46+i*74,y=101-((i%3)===1?12:0),n=p.data[i],hole=n==='?'
    const col=hole?pick:'#614452'
    path('M-32 4L-22 26 10 29 31 16 32 -6 13 -19 -13 -18 -33 -7Z',x,y,1,hole?'#e09d3c':'#8a6c72',col)
    path('M-32 4L-17 15 17 14 32 3 32 -6 13 -22 -13 -21 -33 -7Z',x,y,1,hole?'#ffdb72':'#fff7e6',col)
    txt(hole?v??n:n,x,y-3,19,col)
    if(i<4){
     path('M0 0 Q31 -46 62 0 M53 -1 L62 0 62 -10',x+4,49,1,'none','#934036',0,2)
     const t=p.data[i+1]
     let jump='?'
     if(stage===1){
      const m=t==='?'?v:t,h=hole?v:n
      jump=j===2&&[3,4].includes(year)?'×2':m>=h?'+'+(m-h):'−'+(h-m)
     }
     if(stage===1)txt(jump,x+35,49,16,brown)
    }
    twinkle(x+11,141,.65,'#ffeb89')
   }
  }else if(k===4){
   if(!j){
    const start=a,now=v??start
    const lo=start<0?-4:0,hi=12,height=144,base=166
    const y=n=>base-height*(n-lo)/(hi-lo)
    rect(90,9,33,177,white,navy,16,2)
    rect(99,y(now),15,base-y(now)+20,'#e45351','none',0)
    line(94,y(now),122,y(now),'#aa2828',2)
    circ(106.5,184,16,'#e45351',navy,2)
    for(let x=lo;x<=hi;x++){
     const even=x%2===0
     line(124,y(x),even?144:133,y(x),navy,even?2:1.4)
     if(even)txt(x,159,y(x),14,navy)
    }
    arrow(20,y(start),86,y(start),'#0d627a')
    tiny(T('Start','起點'),46,y(start)-13,'#105976')
    tiny(T('Start','起點'),275,25)
    tag(p.label(a),275,53,119,20,navy)
    txt('+ '+p.label(b),275,88,18,sea)
    tiny(T('Now','現在'),275,118)
    tag(p.label(now),275,151,128,22,pick)
   }else{
    const x=t=>111+t*39,y=t=>173-t*39
    rect(100,8,178,177,white,'none',8)
    for(let i=0;i<=4;i++){
     line(x(i),y(0),x(i),y(4),'#89b0cb',1.6)
     line(x(0),y(i),x(4),y(i),'#89b0cb',1.6)
     txt(i,x(i),196,16,navy);txt(i,87,y(i),16,navy)
    }
    arrow(48,152,48,43,sea)
    tiny(T('Up','向上'),48,25)
    arrow(297,174,362,174,sea)
    tiny(T('Across','向右'),332,151)
    const dx=x(a),dy=y(b)
    if(stage===1&&j===2){
     arrow(dx+4,dy,dx+38,dy,sea)
     if(d)arrow(dx+39,dy-5,dx+39,dy-37,sea)
    }
    line(dx,dy,dx,dy-29,plum,3)
    path('M0 0L22 7L0 15Z',dx,dy-28,1,'#f65854','#952643')
    circ(dx,dy,4.5,'#ec4155',plum)
    if(v!=null){
     const u=x(v%5),z=y(Math.floor(v/5))
     line(x(0),z,u,z,pick,2.6,'4 4')
     line(u,y(0),u,z,pick,2.6,'4 4')
     circ(u,z,11,'none',pick,3)
    }
   }
  }else{
   if(!j){
    tiny(T('Tap the largest number','點選最大的數'),194,23)
    for(let m=0;m<3;m++){
     const x=72+122*m,n=order[m],col=v===n?pick:brown
     path('M-16 2 C-16 -27 16 -27 16 2 Q16 16 0 17T-16 2Z',x,57,1,'#fffcdf',col)
     circ(x-5,50,3,'#f9b18b','none');circ(x+6,55,4,'#efa986','none')
     path('M-42 0 Q-40 37 0 37 Q42 37 42 0Z',x,62,1,'#dca161',col)
     path('M-45 -10Q-19 18 46 0M-45 4Q17 31 41 -8M-35 24Q14 3 36 8',x,62,1,'none','#874d36',0,3)
     tag(n,x,125,114,18,col,v===n?'#ffecad':white)
    }
   }else if(j===1){
    if(year===1){
     // End caps and the zero point define the same measured interval.
     rect(24,90,340,57,'#ffe394',brown,7)
     for(let m=0;m<=10;m++){
      line(34+32*m,91,34+32*m,112,navy,2)
      txt(m,34+32*m,127,16,navy)
      if(m<10)line(50+32*m,91,50+32*m,101,navy,1.5)
     }
     const end=34+32*a
     line(34,25,34,90,sea,1.7,'4 4')
     line(end,25,end,90,sea,1.7,'4 4')
     const bone='M0 0 C0 -10 10 -12 16 -6 H'+(32*a-16)+' C'+(32*a-10)+' -12 '+32*a+' -10 '+32*a+' 0 C'+32*a+' 10 '+(32*a-10)+' 13 '+(32*a-16)+' 6 H16 C10 13 0 10 0 0Z'
     path(bone,34,56,1,'#fff3df','#925333',0,2.4)
     txt('cm',325,68,17,navy)
    }else{
     const first=Math.min(...p.choices),last=Math.max(...p.choices,a)
     const X=n=>55+278*(n-first)/(last-first)
     const next=first+2*b
     rect(30,89,330,48,'#ffefa5',brown,4)
     line(X(a),61,X(a),106,coral,3)
     const label=Math.max(73,Math.min(315,X(a)))
     tag(p.label(a),label,39,125,18,coral)
     line(label,54,X(a),67,coral,2)
     for(let n of [first,first+b,next]){
      line(X(n),89,X(n),109,navy,2.5);txt(n,X(n),122,17,navy)
     }
     txt('cm',342,149,14,navy)
    }
   }else{
    const start=26,end=361,split=start+(end-start)*b/a
    for(const [n,t,u]of [[a,33,end],[b,95,split]]){
     rect(start,t,u-start,36,'#bae7cd',sea,0,2)
     for(let m=1;m<4;m++){
      const x=start+(u-start)*m/4
      if(Math.abs(x-(start+u)/2)>51){
       circ(x,t+22,4,'#66af91','none')
       circ(x-4,t+15,2,'#66af91','none')
       circ(x+4,t+15,2,'#66af91','none')
      }
     }
     txt(n,(start+u)/2,t+17,20,navy)
    }
    rect(split,95,end-split,36,'#ffe2aa',brown,0,2)
    txt(stage===1?v:'?',(split+end)/2,113,21,brown)
    line(split,77,split,143,brown,1.6,'4 4')
   }
  }
  return figure
 }
 function workings(k,j,p){
  const [a,b,c,d]=p.data,x=p.answer
  if(k===0)return [a+' × '+b,c+' ÷ '+a+' × '+b,b+' − '+a][j]+' = '+p.label(x)
  if(k===1&&j===1)return format(a)+' → '+format(b)+' = '+p.label(x)
  if(k===1)return a+(j===0?' + ':' − ')+b+' = '+p.label(x)
  if(k===2&&j===0)return b?a+' < '+x+' < '+b:x+' ÷ '+a+' = '+x/a
  if(k===2&&j===1)return '('+c+' − '+b+') ÷ '+a+' = '+x
  if(k===2)return x+' × '+a+' − '+b+' = '+c
  if(k===3)return p.data.map(t=>t==='?'?x:t).join('  ·  ')
  if(k===4&&!j)return a+' °C + '+b+' °C = '+p.label(x)
  if(k===4)return j===1?p.label(x):p.label(a+b*5)+' → '+p.label(x)
  if(!j)return p.data.join(' < ')
  if(j===1)return p.label(a)+(year>1?' ≈ '+p.label(x):'')
  return a+' − '+b+' = '+x
 }
 function visit(k,j,p,prompt,record){
  const root=part(panel,'ptVoyage')
  root.dataset.land=k
  const strip=part(root,'ptStops')
  const face=art(strip,42,45,()=>at(21,41,.409,()=>bear(0,0,0,1,false,buddy)))
  part(strip,'',title19(k),'strong')
  const dots=group(part(strip,'ptSteps19'),T('Stop ','第 ')+(j+1)+'/3'+T('',' 站'))
  const points=Array.from({length:3},(_,i)=>{
   const a=part(dots,i===j?'ptHere':'',i+1,'span')
   if(i===j)a.setAttribute('aria-current','step')
   return a
  })
  const done=i=>{points[i].textContent='✓';points[i].className='ptDone'}
  for(let i=0;i<Math.min(record.step,3);i++)done(i)
  const slot=part(root,'ptView')
  let order=p.choices.slice(),paper,attempt,field
  const fill=p.mode==='fill',heat=k===4&&!j
  const original=heat?p.data[0]:fill?0:null
  const draw=(stage,v)=>{
   slot.replaceChildren(render(k,j,p,v??original,stage,order))
   attempt=stage
   root.dataset.result=stage
   if(v!=null)root.dataset.current=v
  }
  let signButtons=false
  const addPaper=()=>{
   if(!window.VillagePaper?.add)return
   paper=VillagePaper.add(panel,{
    id:'explore-paper198',key:['explore',k,j,record.round,year,+zh,buddy,p.q],prompt:p.q,area:field,
    answer:old=>old?.isConnected&&!old.disabled?old:field.querySelector('button:not(:disabled)')||paper,
    diagram:()=>render(k,j,p,original,-1,order)
   })
   paper.classList.add('ptPaper')
   paper.querySelector('span').textContent=T('Scratch paper','草稿紙')
   if(signButtons)root.after(paper);else field.after(paper)
  }
  function controls(box,submit,list){
   order=list.slice();field=box;box.className='ptWorldKeys'
   box.dataset.land=k;box.style=''
   box.setAttribute('role','group')
   box.ariaLabel=p.q
   const ready=()=>live(box)&&attempt!==1&&trail12?.log===record&&trail12.k===k
   if(fill||heat){
    let value=original
    const step=fill?p.data[1]:1,min=heat&&value<0?-4:0,max=fill?step*8:12
    const more=T('Increase by ','增加 ')+p.label(step),less=T('Reduce by ','減少 ')+p.label(step)
    box.classList.add('ptRaise')
    const adjust=(amount)=>{
     if(!ready())return
     value=Math.min(max,Math.max(min,value+amount))
     refresh()
     const msg=panel.querySelector('.ptFeedback')
     if(msg)msg.textContent=''
    }
    const down=key(box,'−'+step,()=>adjust(-step),'down','',less)
    const label=status(part(box,'ptMeasure','','strong'))
    const up=key(box,'+'+step,()=>adjust(step),'up','',more)
    const reset=key(box,T('Reset','重設'),()=>adjust(original-value),'restart')
    key(box,T('Check','核對'),()=>{if(ready())submit(value)},'check','go')
    function refresh(){
     label.textContent=p.label(value);down.disabled=value<=min;up.disabled=value>=max
     reset.disabled=value===original;draw(-1,value)
    }
    refresh()
   }else{
    const grid=p.mode==='grid',a=grid?Array.from({length:25},(_,i)=>(4-Math.floor(i/5))*5+i%5):list
    if(grid)box.classList.add('ptCoords')
    signButtons=(k===2||k===5)&&j===0
    if(signButtons){
     box.classList.add('ptSigns')
     root.classList.add('ptTap')
     slot.after(box)
    }
    if(Math.max(...a.map(z=>p.label(z).length))>=7)box.classList.add('ptLong')
    const choices=a.map((v,i)=>{
     const b=key(box,p.label(v),()=>{
      if(!ready())return
      submit(v)
     },'choose'+i,'ptPick19')
     b.dataset.amount=v
     b.ariaLabel=p.label(v)
     return b
    })
    cellKeys(choices,grid?5:3)
    draw(-1)
   }
   addPaper()
   return box
  }
  function miss(v){
   for(const b of field.querySelectorAll('button[data-amount]')){
    b.classList.toggle('ptRedo',+b.dataset.amount===v)
   }
  }
  function finish(v,feedback){
   if(signButtons){root.classList.remove('ptTap');feedback.after(field)}
   done(j)
   if(paper)paper.hidden=true
   part(root,'ptCalc',workings(k,j,p),'strong')
   feedback.dataset.ok='yes'
   feedback.ariaLive='polite'
  }
  return {face,draw,controls,miss,finish}
 }

 function points(parent,game,j){
  const strip=part(parent,'ptScore')
  const who=T('You','你'),them=T('Team','伙伴隊')
  strip.setAttribute('role','table')
  strip.ariaLabel=T('Points earned on each question','每題的得分')
  const header=part(strip,'ptHead')
  header.setAttribute('role','row')
  for(const v of [T('Points','得分'),1,2,3,4,5,6]){
   const a=part(header,'',v,'span')
   a.setAttribute('role','columnheader')
  }
  for(const [side,title]of [[game.points,who],[game.cpu,them]]){
   const row=part(strip,'')
   row.setAttribute('role','row')
   part(row,'',title,'span').setAttribute('role','rowheader')
   for(let i=0;i<6;i++){
    const val=i<game.points.length?side[i]:null
    const box=part(row,val===1?'ptOne':val===2?'ptTwo':i===j?'ptCurrent':'',val??(i===j?'?':'·'),'span')
    box.setAttribute('role','cell')
    if(val==null)box.ariaLabel=T('Question '+(i+1)+(i===j?' now':' to come'),'第 '+(i+1)+' 題'+(i===j?'進行中':'未開始'))
    if(i===j)box.setAttribute('aria-current','step')
   }
  }
 }
 function island(data){
  const {box,controls,marks,hits,groups,size,wheel,sync,ready}=data
  const row=part(box,'ptCounts')
  row.dataset.groups=groups
  controls.after(row)
  const past=[]
  const counters=Array.from({length:groups},(_,i)=>{
   const label=part(row,'ptStack')
   if(wheel)part(label,'ptCabin',i+1,'b')
   const art=makeMeter(label)
   const value=part(label,'','','span')
   return {art,value,label}
  })
  function makeMeter(parent){return I.make(parent,'ptStackDots')}
  const undo=key(controls,T('Undo','上一步'),()=>{
   if(!ready()||!past.length)return
   const prev=past.pop()
   for(let i=0;i<marks.length;i++)marks[i]=prev[i]
   sync()
  },'undo','ptIslandUndo')
  const note=()=>{
   if(!ready())return
   past.push(marks.slice())
   if(past.length>60)past.shift()
  }
  const count=(i)=>wheel?marks[i]:marks.slice(i*size,(i+1)*size).reduce((a,b)=>a+b,0)
  const update=()=>{
   undo.disabled=!past.length
   for(let j=0;j<counters.length;j++){
    const {art,value,label}=counters[j],m=count(j)
    if(+label.dataset.amount===m)continue
    label.dataset.amount=m
    label.dataset.full=m===size?'yes':'no'
    value.textContent=String(m)
    label.ariaLabel=(wheel?T('Cabin ','車廂 '):T('Group ','第 '))+(j+1)+T(' contains '+m,wheel?' 有 '+m+' 人':' 組有 '+m+' 個')
    I.brush(art,65,18,()=>{
     for(let t=0;t<size;t++)I.dot(32.5+(t-(size-1)/2)*12,9,4.5,t<m?'#0b7664':white,t<m?'#144d45':'#9b7b40',1.3)
    })
   }
  }
  group(row,wheel?T('Passengers in each cabin','各車廂的乘客數目'):T('Count in each group','各組的數目'))
  cellKeys(hits,wheel?6:size)
  hits.forEach((b,i)=>{
   b.addEventListener('focus',()=>{for(const [j,e] of counters.entries())e.label.classList.toggle('ptFocus',j===(wheel?i:Math.floor(i/size)))})
   b.addEventListener('blur',()=>{for(const e of counters)e.label.classList.remove('ptFocus')})
  })
  return {note,update,finish:()=>row.remove()}
 }
 return Object.freeze({visit,render,points,island})
})()
