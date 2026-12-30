/* Illustrate the numbers supplied by the Friends, Festival and Occasion
   generators. These diagrams never depend on a learner's answer or save. */
window.VillageGatherings198=(()=>{
 'use strict'
 const cherry='#ac3448',red='#ffd6c5',green='#126456',mint='#d2f0da',sand='#ffdf8d',ink='#3e4353',blue='#275577',sky='#cdedfe',paper='#fffdf4'
 function drawing(title,model){
  const [kind,a,b,c,d]=model
  const {figure,fill,line,txt,circ,path}=VillageSheets198.paperKit(title,'party'+kind,122)
  const repeat=(length,fn)=>{for(let j=0;j<length;j++)fn(j)}
  figure.dataset.family=kind
  fill(2,2,384,118,paper,'#dfbd84',14,2)
  function bracket(x,y,width,label,down=false,size=17){
   const h=down?6:-6
   line(x,y,x+width,y,ink);line(x,y,x,y+h,ink);line(x+width,y,x+width,y+h,ink)
   txt(label,x+width/2,y+(down?17:-17),size,ink)
  }
  function box(x,y,w,h,text,light=mint,dark=green,pt=19){
   fill(x,y,w,h,light,dark,5,1.5)
   if(text!==undefined)txt(text,x+w/2,y+h/2,pt,dark)
  }
  const pie=(x,y,r,parts,used)=>{
   circ(x,y,r,'#fce4b4','#704536',2)
   circ(x,y,r*.80,'none','#a45c29',1.4)
   const end=n=>[x+Math.sin(n*Math.PI*2/parts)*r,y-Math.cos(n*Math.PI*2/parts)*r]
   const slice='M'+x+' '+y+' L'+end(0).join(' ')+' A '+r+' '+r+' 0 '+(used*2>parts?1:0)+' 1 '+end(used).join(' ')+' Z'
   // Slice from the top and read the shaded boxes left to right.
   const sector=document.createElementNS('http://www.w3.org/2000/svg','path')
   sector.setAttribute('d',slice);sector.setAttribute('fill','#f18d52');sector.setAttribute('stroke','#704536');figure.append(sector)
   repeat(parts,k=>line(x,y,...end(k),'#724537',1.6))
   circ(x,y,3,'#ffe18f','#724537')
  }
  const bead=(x,y,s,hue)=>{
   if(hue===0){
    circ(x,y,s,red,cherry,1.45)
    path('M0 0Q-5 -8 -9 -6Q-8 -1 0 0Q6 -9 9 -4Q5 0 0 0',x,y-s+2,s/10,'#83bb75',green)
    circ(x-s*.2,y+s*.15,s/5,'#fff',cherry,1)
   }else if(hue===1){
    circ(x,y,s,mint,green,1.4);circ(x,y,s*.32,paper,green,1.25)
   }else{
    fill(x-s*.44,y-s,s*.88,s*.68,ink,ink,1)
    circ(x,y+s*.15,s*.81,sand,'#88542c',1.5);line(x-s*.37,y,x+s*.37,y,'#fffce9',2)
   }
  }
  if(['books','ribbon','candles','money','balls','bowls'].includes(kind)){
   const cash=kind==='money',sub=kind==='candles'||kind==='balls',withTail=kind!=='bowls'
   const wide=withTail?238:324,left=withTail?15:32
   const take=cash?'$'+b:b,extra=cash?'$'+c:c
   bracket(left+4,38,wide-8,T(a+(a===1?' group':' groups'),a+' 組'))
   const span=wide/a
   repeat(a,k=>{
    const x=left+span*(k+.5)
    const w=Math.min(60,span-3)
    if(kind==='ribbon'){
     fill(x-w/2,46,w,36,red,cherry,1)
     line(x-w/2+2,50,x+w/2-2,50,cherry,1,'3 3')
    }else if(cash){
     fill(x-w/2,43,w,42,'#ac3044','#7c3440',4)
     path('M-12 0 Q0 12 12 0',x,45,Math.min(1,w/26),'#d65249','#ffcb66')
     circ(x,52,3,'#ffd770','#ffd770')
    }else if(kind==='candles'){
     fill(x-w/2,52,w,32,sand,'#a75d36',3)
     path('M0 0C-6 -2 -5 -7 1 -14Q-1 -10 3 -8Q8 -2 0 0Z',x,51,1,'#ffab55','#9d5123')
    }else if(kind==='books'){
     fill(x-w/2,46,w,37,blue,blue,3)
     line(x-w/2+3,50,x+w/2-3,50,'#ffedcf',2)
     line(x-w/2+3,79,x+w/2-3,79,'#ffedcf',2)
    }else{
     fill(x-w/2,45,w,38,mint,green,12)
    }
    if(!cash||span>=36)txt(take,x,cash?68:65,span<33?14:17,cash?'#fff1b9':kind==='books'?'white':ink)
    else txt('$',x,68,17,'#ffefb8')
   })
   if(withTail){
    txt(sub?'−':'+',277,63,29,ink)
    box(302,43,65,41,extra,sand,'#7c4621')
   }
   txt(cash&&span<36?T('$'+b+' in each packet','$'+b+' 一封'):kind==='ribbon'?T('How many cm in all?','共長多少厘米？'):T('How many in the end?','最後有多少？'),194,102,16,ink)
  }else if(kind==='divide'||kind==='tray'){
   bracket(17,40,354,T(a+' altogether','共 '+a))
   repeat(b,i=>box(17+i*354/b,47,354/b-3,39,'?',i%2?sky:mint,i%2?blue:green))
   txt(T(b+' equal groups',b+' 等份'),194,103,16)
  }else if(kind==='seconds'){
   const first=334*a/(a+b)
   box(27,45,first,38,undefined,sky,blue)
   box(27+first,45,334-first,38,undefined,sand,ink)
   bracket(27,37,first,a+T(' s',' 秒'));bracket(27+first,90,334-first,b+T(' s',' 秒'),true)
   path('M0 0V-27H17L11 -20L17 -13H0',361,45,1,'#ff9584',cherry)
  }else if(kind==='minutes'){
   // Three clock readings mark two intervals. The arrows mean "then",
   // so the diagram makes no claim of a uniform time scale.
   const times=['9:00:'+a,'9:01:00','9:0'+b+':0'+c]
   for(let i=0;i<3;i++){
    box(11+132*i,22,102,37,times[i],i===1?sky:mint,i===1?blue:green,18)
    if(i<2){
     txt('→',128+i*132,40,23);bracket(62+132*i,73,132,'?'+T(' s',' 秒'),true)
    }
   }
  }else if(kind==='moon'){
   pie(64,61,42,b,c)
   txt('× '+a,144,61,21)
   bracket(189,39,180,T(b+' pieces each','每個切成 '+b+' 份'),false,16)
   repeat(b,n=>box(189+n*180/b,47,180/b-3,30,n<c?'✓':'',n<c?red:'#fff',n<c?cherry:ink,18))
   txt(T('Give '+c+' of every '+b,'每 '+b+' 份送出 '+c+' 份'),278,99,16)
  }else if(kind==='gifts'){
   bracket(17,40,354,T('Budget $'+a,'預算 $'+a))
   // Schematic gift boxes, not a monetary number line.
   const step=Math.min(80,253/b)
   repeat(b,j=>{
    const x=17+j*step
    box(x,51,step-5,36,'$'+c,red,cherry,17)
    line(x+1,56,x+step-6,56,'#ac3448',2.3)
   })
   line(287,45,287,91,ink,1,'4 4')
   box(298,51,66,36,'$?',mint,green)
   txt(T('Gifts','禮物'),17+b*step/2,103,16)
   txt(T('Left','餘下'),331,103,16)
  }else if(kind==='match'){
   const width=274*b/a
   txt(T('Red','紅隊'),43,45,17,cherry);txt(T('Blue','藍隊'),43,85,17,blue)
   box(86,29,274,32,a,red,cherry)
   box(86,69,width,32,b,sky,blue,width<47?15:19)
   if(c)txt(T('Total?','總分？'),223,14,15)
   else{line(86+width,66,86+width,100,ink,1.5,'3 3');txt('?',86+width+(274-width)/2,85,17)}
  }else if(kind==='tokens'){
   box(15,35,128,52,a,sand,'#915823',24)
   for(let j of [15,143])circ(j,61,6,paper,'#915823',1.6)
   txt('÷',169,61,26)
   box(198,35,92,52,b,sky,blue,24)
   txt('=',311,61,26);txt('?',347,61,26)
   txt(T('Tickets','獎券'),79,102,16)
   txt(T('Per prize','每份獎品'),244,102,16)
  }else if(kind==='add'||kind==='multiply'){
   const units=kind==='add'?[a,b]:Array.from({length:b},()=>a)
   const span=kind==='add'?157:354/units.length
   units.forEach((n,j)=>{
    const left=17+j*(span+(kind==='add'?40:0))
    fill(left,14,span-2,70,j%2?sky:'#fef1ce',j%2?blue:'#aa6c33',11,1.5)
    const per=Math.min(4,n),gap=Math.min((span-7)/per,26)
    repeat(n,k=>bead(left+(span-2)/2+((k%per)-(Math.min(per,n-Math.floor(k/per)*per)-1)/2)*gap,n<=4?49:k<per?35:64,Math.min(10,gap*.36),c))
    txt(n,left+span/2,101,18)
   })
   if(kind==='add')txt('+',194,49,27)
  }else if(kind==='need'){
   bracket(20,35,348,T('Need '+a,'需要 '+a))
   const cut=348*b/a
   box(20,46,cut,35,b,sky,blue,16)
   box(20+cut,46,348-cut,35,'?',mint,green)
   txt(T('Have '+b,'已有 '+b),61,101,16)
   txt(T('How many more?','還差多少？'),254,101,16)
  }else if(kind==='fraction'||kind==='percent'){
   const pc=kind==='percent',parts=pc?20:b,used=pc?c/5:c
   bracket(14,36,360,T(a+' altogether','共 '+a))
   repeat(parts,i=>{
    box(14+360*i/parts,44,360/parts-2,34,pc?'':i<used?'×':'?',i<used?red:mint,i<used?cherry:green)
    if(pc&&i<used)line(18+18*i,72,26+18*i,50,cherry,1.5)
   })
   const share=pc?c+'%':c+'/'+parts
   txt(T('Used '+share,'用了 '+share),100,99,17,cherry)
   txt(T('Left?','餘下多少？'),281,99,17,green)
  }
  return figure
 }
 function occasion(y,j,t){
  const {a,b,c}=t
  return [null,['add',a,b,j],['need',4*a,b],['multiply',a,b,j],['divide',a*b*c,b],['fraction',a*b*(c+1),c+1,c],['percent',20*a,100,5*b]][y]
 }
 function setup({p,model,stage=-1,prompt,area,msg,pic,input,errand=false}){
  const title=prompt.textContent
  const hint=p.hint||p.h
  const where=panel.dataset.questionId
  const playing=()=>!settled&&prompt.isConnected&&dlg.open&&panel.dataset.questionId===where
  let settled=false
  msg.classList.add('pgPartyMsg')
  msg.setAttribute('aria-atomic','true')
  prompt.classList.add('pgPartyPrompt')
  if(!errand)pic.classList.add('pgPartyArt')
  area.classList.add(errand?'pgErrandChoices':'pgPartyChoices')
  const tools=el('div')
  tools.className='pgPartyTools'
  prompt.after(tools)
  const sketch=el('div')
  sketch.hidden=true
  sketch.id='partyMath198'
  sketch.className='pgPartyDiagram'
  tools.after(sketch)
  const diagram=()=>(errand?VillageErrands198.drawing:drawing)(title+' '+hint,model)
  const show=()=>{
   const open=!sketch.hidden
   see.textContent=open?T('Hide picture','收起圖解'):T('Picture','看圖解')
   see.setAttribute('aria-expanded',String(open))
   if(open&&!sketch.childElementCount)sketch.append(diagram())
  }
  const see=button('',()=>{
   if(!playing())return
   sketch.hidden=!sketch.hidden
   show()
  },tools)
  see.setAttribute('aria-controls',sketch.id)
  see.type='button'
  show()
  const steps=stage<0?undefined:el('span',tools)
  function mark(n){
   if(!steps)return
   steps.className='pgPartySteps'
   steps.replaceChildren()
   steps.setAttribute('role','img')
   steps.ariaLabel=T(n+' of 3 tasks complete','已完成 '+n+' 題，共 3 題')
   for(let j=0;j<3;j++){
    const b=el('span',steps,j<n?'✓':String(j+1))
    if(j<n)b.dataset.done=1
    if(j===n)b.dataset.current=1
    b.setAttribute('aria-hidden','true')
   }
  }
  mark(stage)
  if(window.VillagePaper?.add){
   const b=VillagePaper.add(panel,{
    id:'partyPaper198',key:['celebrate',year,buddy,where,errand||null,stage,title,model],prompt:title,area,
    answer:prev=>{
     if(input?.isConnected&&matchMedia('(pointer:coarse)').matches){
      area.tabIndex=-1;return area
     }
     return input||prev?.isConnected&&!prev.disabled&&prev||area.querySelector('button:not(:disabled)')||b
    },diagram
   })
   tools.appendChild(b)
  }
  function retry(target){
   if(!playing())return
   if(target)target.dataset.checked='no'
   sketch.hidden=false;show()
   msg.dataset.state='retry'
   msg.textContent=VillagePlay198.reaction(0,pic)+' '+hint
   msg.scrollIntoView({block:'nearest',behavior:'instant'})
  }
  function finish(win){
   settled=true
   if(!errand)win.classList.add('pgPartyArt')
   sketch.remove()
   if(steps){mark(stage+1);msg.before(steps)}
   tools.hidden=true
   msg.dataset.state='win'
   // A new page always discards the picture together with its pencil work.
  }
  function option(b,num,u){
   b.dataset.partyChoice=String(num)
   if(u===' dollars')b.textContent='$'+num
   if(u===' seconds')b.textContent=num+' s'
   b.ariaLabel=b.title=num+u
  }
  function showPicture(){if(playing()){sketch.hidden=false;show()}}
  return {retry,finish,option,playing,showPicture}
 }
 return Object.freeze({drawing,occasion,setup})
})()
