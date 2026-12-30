/* Optional games along the village trails. All scores stay with the existing
   card, pet, potion and mystery records. No new save keys or timers. */
window.VillageTrailGames198=(()=>{
 'use strict'
 const I=window.VillagePictures198
 const {part,key,group,status,setPressed,cellKeys,reaction}=VillagePlay198
 const {make,brush,at,wash,light,r,p,dot,line,arc,oval,text,gleam,starlet,sprig,flower,puff}=I
 const live=e=>e.isConnected&&dlg.open&&!document.getElementById('changed16')
 const tmp=()=>window.VillageSheets198
 function sheet(parent,area,code,title,selector,diagram,lines){
  if(!window.VillagePaper?.add)return
  const b=VillagePaper.add(parent,{
   id:code[0]+'-paper198',key:[...code,year,+zh,buddy],area,prompt:title,diagram,lines,
   answer:old=>old?.isConnected&&!old.disabled&&area.contains(old)?old:area.querySelector(selector)||b
  })
  b.querySelector('span').textContent=T('Scratch paper','草稿紙')
  b.classList.add('ptPaper')
  return b
 }
 function meadow(c,j,star,found,bare){
  return brush(c,140,100,()=>{
   const u=(j*41+21)%72
   r(0,0,140,100,0,wash(0,88,'#93e0ef','#e6f7ed','#ffe7af'))
   puff(15+u,17,.62);puff(112-u*.3,25,.5)
   p('M-8 63 Q32 13 65 48 Q100 23 150 54 V110 H-10Z','#75bba7')
   p('M-8 65 Q24 51 60 61 Q120 33 156 60 V103 H-10Z',wash(48,56,'#cfed80','#79bf6b'))
   for(let h=0;h<5;h++){
    const x=h<3?18*h-8:130+(h-4)*17
    I.tree(x,67+4*(h%2),.5+.1*((j+h)%3),h%2?4:1)
   }
   p('M-3 78 Q34 68 68 79 Q107 87 146 73 L146 101 H-5Z',wash(72,29,'#92d06b','#58b876'))
   p('M46 102 Q56 95 77 81 Q85 81 91 83 L82 87 Q68 95 71 103Z','#e8c989')
   I.tree(72,83,.98,j)
   for(let i=0;i<3;i++){
    sprig(16+48*i,92-i*3,.58)
    flower(16+49*i,88-i*3,.55,['#ffefaf','#ffe5ed','#ffbdcc'][(j+i)%3])
   }
   if(found)I.treasure(104,73,.85,true)
   else if(star)starlet(81,43,1.31,true)
   if(bare){
    dot(113,23,17,'#144f43')
    p('M104 22l7 7 10-14',null,'#f1ffd5',3.5)
   }
  })
 }
 function forest(){
  page(T('Secret forest','秘密森林'))
  const root=part(panel,'ptGrove ptBox')
  const n=state.found,start=year,spot=(n*5+2)%6
  const header=part(root,'ptGroveTop')
  part(header,'',T('Find the tree with a golden star.','找出有金星的樹。'),'strong')
  const bag=part(header,'ptBag')
  brush(make(bag),68,51,()=>I.treasure(34,26,.91))
  part(bag,'',T('Found ','找到 ')+n)
  const row=group(part(root,'ptTrees'),T('Search the grove','在樹林裏找找看'))
  const msg=status(part(root,'ptNotice'))
  const batons=[]
  for(let i=0;i<6;i++){
   const label=T('Tree ','樹 ')+(i+1)+(spot===i?T(' with a star','有星星'):'')
   const b=key(row,'',()=>{
    if(!live(b)||year!==start||state.found!==n||b.disabled)return
    if(i!==spot){
     b.disabled=true
     b.ariaLabel=label+T(' · Checked','・已找過')
     meadow(c,i,false,false,true)
     msg.textContent=T('That tree is clear. Look between the leaves for a gold star.','這棵樹已找過了。看看樹葉中間有沒有金星。')
     return
    }
    if(!state.bonus||state.bonus.year!==year){state.bonus={year,card:round()[n%3]};save()}
    chest(state.bonus.card,i,n)
   },'grove'+i,'ptTree',label)
   const c=make(b)
   meadow(c,i,spot===i,false,false)
   part(b,'ptTreeId',i+1,'span')
   batons.push(b)
  }
  cellKeys(batons,3)
  back()
 }
 function chest(card,index,n){
  page(T('Forest puzzle','森林謎題'))
  const host=part(panel,'ptBox ptForest')
  const ribbon=part(host,'ptAtTree')
  const c=make(ribbon)
  meadow(c,index,false,true,false)
  part(ribbon,'',T('Tree ','樹 ')+(index+1)+T('   ·   Open the chest','   ·   打開寶箱'),'strong')
  const question=card.ask[+zh].replaceAll('Bear',nameOf(buddy)).replaceAll('棕熊',nameOf(buddy))
  part(host,'ptStem',question,'strong')
  const diagram=part(host,'ptForestClue')
  const model=window.VillageMath?.readCard(card,n%3,year)
  const help=part(host,'ptKit')
  const opts=group(part(host,'ptPick'),T('Choose an answer','選擇答案'))
  const msg=status(part(host,'ptNotice'))
  let solved=false,phase=card.tries?1:0
  const cue=key(help,'',()=>{
   if(!live(host)||solved)return
   phase=model?(phase+1)%3:phase?0:2
   msg.textContent=phase?model?.tips[phase-1]||card.hint[+zh]:''
   show()
  },'step','ptHint')
  sheet(help,host,['chest',n,card.work],question,'.ptPick button')
  function show(miss){
   cue.textContent=phase===2?T('Hide hint','收起提示'):phase&&model?T('Next hint','下一個提示'):T('Hint','提示')
   diagram.replaceChildren()
   if(model){
    art(diagram,328,124,()=>VillageTrail.preserveSeed(()=>{
     VillageCoach.backdrop(model.kind)
     model.draw(phase,miss??null)
    }))
    diagram.setAttribute('role','img')
    diagram.ariaLabel=question
   }else diagram.hidden=true
  }
  show()
  if(phase)msg.textContent=model?.tips[0]||card.hint[+zh]
  for(const choice of card.options){
   const b=key(opts,String(choice),()=>{
    if(solved||!live(b)||state.bonus?.card!==card||state.bonus.year!==year||n!==state.found)return
    const focus=b.matches(':focus-visible')
    if(choice!==card.ans){
     phase=card.tries?2:1
     card.tries=true;save()
     for(const old of opts.children)old.removeAttribute('data-retry')
     b.dataset.retry='yes'
     msg.textContent=reaction(0,c)+' '+(model?.correct(choice,phase)||card.hint[+zh])
     show(choice)
     return
    }
    solved=true;phase=3
    opts.replaceChildren()
    state.found++;state.bonus=null;reward();ui();celebrate=1.8
    cue.hidden=true;host.dataset.done='yes'
    show()
    const praise=reaction(card.tries?2:1,c)
    msg.textContent=praise+' '+(model?.solution?.join('   ·   ')||card.work+' = '+choice)+'   🍯 '+milestone()
    const again=key(opts,T('Search again','再找一次'),()=>{if(live(opts))forest()},'again','go')
    if(focus)again.focus({preventScroll:true})
   },'forestChoice','ptChoice')
   b.dataset.answer=choice
  }
  back()
 }

 // Keep a pet's original terms, direction, exact precision, and round number.
 // In every nine rounds each answer position occurs with every size rank.
 function petChoices(i,n,answer,step,scale){
  const unit=Math.round(answer*scale)
  const k=(n+i*5)%9
  const pos=(Math.floor(k/3)+k+i+Math.floor(n/9))%3
  const lower=(k+2*Math.floor(k/3)+i*2)%3
  const other=[1,Math.min(unit-1,step+1)]
  const choices=other.map((d,j)=>(unit+(j<lower?-d:d))/scale)
  if((i+n)%2)choices.reverse()
  choices.splice(pos,0,answer)
  return choices
 }
 function trail(box,face,terms,i,q){
  const canvas=make(face)
  box.classList.add('ptJump')
  const offset=50
  const pts=[0,1,2,3].map(j=>offset+100*j)
  const bg=make(document.createDocumentFragment())
  // The backdrop stays still, even when the pet moves.
  brush(bg,400,151,()=>{
   const night=[1,4,14,20].includes(i),sand=[2,3,15,16,17].includes(i)
   const sky=night?['#303963','#786bb6','#fcc3ac']:sand?['#75d8ef','#d3f6fa','#ffe7a9']:['#93d9ef','#e2fcf0','#ffe6a5']
   r(0,0,400,151,0,wash(0,122,...sky))
   dot(337,29,17,night?'#fff3c6':'#ffdd79')
   if(night){dot(345,25,15,'#665fa6');for(let j=0;j<12;j++)gleam(14+(j*53)%370,8+j*27%67,.44)}
   else {puff(111,31,1.07);puff(245,47,.84);puff(344,45,.72)}
   p('M-12 87Q41 22 121 65T292 59Q354 21 424 87V127H-12Z',night?'#63558c':'#67ada0')
   p('M-12 92Q41 33 158 78T330 64Q381 67 423 78V130H-12Z',night?'#524875':sand?'#efc87d':'#89c272')
   if(!sand)for(let x of [1,24,94,120,209,275,380,402])I.tree(x,112,.48+(x%5)*.036,night?1:x%2?4:0)
   r(0,104,400,56,1,night?'#564383':wash(100,58,'#7fe4e2','#48b5cc','#297ca8'))
   for(let j=0;j<18;j++){
    const x=j*83%400,y=111+(j*29%39)
    line(x,y,x+15,y,night?'#a6a2e7':'#ccfff5',2)
   }
   for(let x of pts){
    oval(x,142,38,6,'#12314155')
    r(x-30,112,60,28,9,wash(110,32,'#e79948','#b65337'),'#823f35',2)
    for(let j of [0,1,2])line(x-22+j*14,121,x-24+j*14,136,'#8a402d',2)
    oval(x,113,31,9,'#fedc87','#824625',2)
    oval(x,113,22,5,null,'#cf8642',1.5)
   }
  })
  function scene(mode,current,landing=0){
   const win=mode==='won',clue=mode==='hint',progress=current>=0?current:win?3:clue&&i%3!==2?1:0
   const jump=Math.floor(progress),time=progress-jump
   const x=pts[jump]+100*time,y=86-35*4*time*(1-time)
   brush(canvas,400,151,()=>{
    const c=I.ctx
    c.drawImage(bg,0,0,400,151)
    for(let j=0;j<3;j++)at(pts[j],0,1,()=>{
     const done=win&&progress>=j+1||clue&&j===0&&i%3!==2&&progress>=1
     const color=done?'#166642':'#513855'
     const arrow='M21 105 Q50 74 79 105'
     p(arrow,null,'#fffcdb',7)
     p(arrow,null,color,2.7)
     p('M69 104L80 106 78 95',null,color,3)
     if((win||clue&&i%3===0)&&progress>=j+1){
      r(17,56,66,25,12,'#fffced','#21594c',1.8)
      text((q.dir>0?'+':'−')+q.step,50,69,16,'#19453b',61)
     }
    })
    if(win&&progress>=3){starlet(381,50,.76,true);gleam(319,63,.9)}
    if(!win&&progress<2.98){
     r(333,76,34,33,15,'#ffe572','#86512d',2)
     text('?',350,92,22,'#71331b')
    }
    // The game uses its own pet renderer, on this canvas only.
    const prior=g
    try{g=c;at(x,y,1,()=>pose52(i,landing,win?1:0,level52(i)))}finally{g=prior}
   })
  }
  scene('play')
  let token=0,frame=0
  function show(mode){
   const to=mode==='won'?3:mode==='hint'&&i%3!==2?1:0
   const id=++token
   if(frame)cancelAnimationFrame(frame)
   if(!to||!lively()){scene(mode,to);return}
   let start
   const advance=ms=>{
    if(id!==token||!live(box))return
    start??=ms
    const dt=Math.max(0,ms-start)
    if(!lively()||dt>=to*346){scene(mode,to);frame=0;return}
    scene(mode,dt/346,dt/1000)
    frame=requestAnimationFrame(advance)
   }
   frame=requestAnimationFrame(advance)
  }
  terms.setAttribute('role','group')
  terms.ariaLabel=T('Equal jumps','相同的跳距')
  const steps=Array.from(terms.children)
  const row=box.querySelector('.buttons52')
  const tray=part(box,'ptJumpKit')
  row.after(tray)
  const paper=sheet(tray,box,['hops',i,q.terms.join('_')],T('Same jump each time. What comes next?','每次跳相同的距離。下一個數是甚麼？'),'.buttons52 button:not(:disabled)',()=>{
   const a=tmp().paperKit(T('Three jumps of the same size','三次相同距離的跳步'),'hops198',142)
   for(let j=0;j<4;j++){
    const x=47+j*98
    a.fill(x-38,77,76,43,'#fffef8','#365466',7)
    a.txt(j<3?q.terms[j]:'?',x,99,20)
    if(j<3){
     a.path('M0 0Q49 -86 98 0 M85 -5L98 0 99 -14',x,69,1,'none','#367068',0,2.5)
     a.txt('?',x+49,49,18)
    }
   }
   return a.figure
  })
  return {
   show,
   finish(){
    box.dataset.done='yes'
    steps[3].classList.add('ptLanded')
    if(paper)paper.hidden=true
    tray.hidden=true;show('won')
   }
  }
 }

 // Same amount as the bottle above, with one mark for every actual drop.
 function rowCount(q){
  return year<=2?q.total:year===5?(q.parts||4):q.parts
 }
 function graduated(parent,bar,meter,slider,q,prompt,change){
  const total=q.total,groups=rowCount(q),many=total/groups,junior=year<=2
  const area=part(parent,'ptDrops')
  bar.before(area)
  const mini=part(area,'ptLegend')
  mini.textContent=junior?T('Tap a drop to turn it and all earlier drops blue.','點一滴藥水，從第一滴到這滴都會變藍。'):
   T(groups+' equal groups of '+many+'. Tap up to a group, then fine-tune with + or −.',groups+' 組，每組 '+many+' 滴。點選最後一組，再用 ＋ 或 − 微調。')
  const row=group(part(area,junior?'ptVials ptSmall':'ptVials'),T('Fill blue drops','加入藍色藥水'))
  const across=junior?Math.min(5,total):groups<=5?groups:Math.ceil(groups/2)
  row.style.setProperty('--across',across)
  const btn=[],marks=[]
  for(let j=0;j<groups;j++){
   const v=many*(j+1)
   const b=key(row,'',()=>{
    if(!live(area)||area.dataset.frozen)return
    change(v)
   },'dose'+j,'ptDose',T('Fill to '+v+' blue out of '+total,'把 '+total+' 滴中的 '+v+' 滴變藍'))
   const c=make(b)
   btn.push(b);marks.push(c)
  }
  cellKeys(btn,across)
  const c=make( area,'ptStrip')
  const primary=panel
  const paper=sheet(primary,parent,['drops',total,q.rule],prompt.textContent,'.bar29 input',()=>{
   const rows=Math.ceil(groups/across),n=rows===1?118:Math.max(158,rows*56+16)
   const a=tmp().paperKit(T('Mark the blue and gold drops','標記藍色和金色的藥水'),'drops198',n)
   const w=364/across,h=(n-16)/rows
   for(let i=0;i<groups;i++){
    let u=12+i%across*w,v=8+Math.floor(i/across)*h
    a.fill(u+2,v+2,w-4,h-4,'#fcfbf6','#315860',7)
    const nx=Math.min(4,Math.ceil(Math.sqrt(many))),ny=Math.ceil(many/nx)
    const dx=(w-8)/nx,dy=(h-10)/ny,r=Math.min(15,dx*.4,dy*.4)
    for(let j=0;j<many;j++){
     const x=u+4+dx*(.5+j%nx),y=v+5+dy*(.5+Math.floor(j/nx))
     a.circ(x,y,r)
    }
   }
   return a.figure
  })
  if(paper)parent.after(paper)
  const help=extra=>T(' blue and ',' 滴藍色，')+extra+T(' gold',' 滴金色')
  const render=v=>{
   for(let j=0;j<groups;j++){
    const qty=Math.max(0,Math.min(many,v-j*many))
    const b=btn[j]
    if(b.dataset.filled===String(qty))continue
    b.dataset.filled=qty;b.dataset.part=qty===many?'all':qty?'part':'empty'
    b.ariaLabel=T('Group '+(j+1)+' contains ','第 '+(j+1)+' 組有 ')+qty+help(many-qty)+T('. Fill to '+((j+1)*many)+' blue.','。點按加入至 '+((j+1)*many)+' 滴藍色。')
    const nx=junior?1:Math.min(4,Math.ceil(Math.sqrt(many)))
    const ny=Math.ceil(many/nx),w=junior?45:Math.max(42,nx*21.5),h=junior?37:Math.max(39,ny*21)
    const dx=w/nx,dy=h/ny
    brush(marks[j],w,h,()=>{
     for(let t=0;t<many;t++){
      const x=dx*(t%nx+.5),y=dy*(Math.floor(t/nx)+.57)
      const on=t<qty,s=Math.min(junior?1.07:.8,dx/31,dy/34)
      at(x,y,s,()=>{
       const path='M0 -15C-2 -12 -12 -2 -12 4A12 11 0 0 0 12 4C12 -2 2 -12 0 -15Z'
       p(path,on?wash(-12,24,'#4ebffe','#1568bc','#225097'):wash(-12,24,'#fff18a','#ffbd38','#f4a92c'),on?'#143f6d':'#9f561e',1.85)
       if(on)p('M-5 3L-1 7L6 -2',null,'white',2.4)
       else line(-5,4,5,4,'#945213',2.3)
      })
     }
    })
   }
   const edge=342*v/total
   brush(c,348,21,()=>{
    r(3,3,342,15,6,'#ffcb45')
    // Hard edges on the scale keep every segment the same width.
    if(edge)r(3,3,edge,15,0,'#1984ce')
    r(3,3,342,15,1,null,'#34445e',1.6)
    for(let j=1;j<groups;j++)line(3+342*j/groups,3,3+342*j/groups,18,'#415471',1.3)
   })
   const phrases=[T('Blue ','藍色 ')+v,T('Gold ','金色 ')+(total-v)]
   meter.replaceChildren()
   part(meter,'ptBlue',phrases[0],'span')
   part(meter,'ptGold',phrases[1],'span')
   slider.setAttribute('aria-valuetext',phrases.join(' · '))
  }
  return {
   render,
   freeze(){
    area.dataset.frozen='yes'
    for(let j=0;j<groups;j++){
     const b=btn[j],n=+b.dataset.filled
     const cell=part(document.createDocumentFragment(),'ptDose','','span')
     cell.dataset.part=b.dataset.part
     cell.append(marks[j])
     cell.setAttribute('role','img')
     cell.ariaLabel=n+help(many-n)
     b.replaceWith(cell)
    }
    mini.textContent=T('Each mark is one drop. Check the groups.','每個記號代表一滴，看看每組有多少。')
    parent.append(area)
    if(paper)paper.hidden=true
   }
  }
 }
 function proof(box,words,s,question,mode,rows,eq,bad){
  box.classList.add('ptProof')
  const panel=part(box,'ptTrack','','ol')
  words.parentElement.after(panel)
  panel.ariaLabel=T('Teach your buddy in three steps','分三步教伙伴')
  const steps=T(['Spot','Fix','Explain'],['找錯','改正','解釋']).map((label,j)=>{
   const li=part(panel,'ptPhase','','li')
   const marker=part(li,'ptStepNo',j+1,'span')
   part(li,'',label,'strong')
   return {li,marker}
  })
  const tools=part(box,'ptProofKit')
  box.querySelector('.nav46').before(tools)
  function refresh(){
   steps.forEach(({li,marker},j)=>{
    li.dataset.phase=j===s.step?'here':j<s.step?'done':'later'
    marker.textContent=j<s.step?'✓':j+1
    if(s.step===j)li.setAttribute('aria-current','step')
    else li.removeAttribute('aria-current')
   })
   tools.replaceChildren()
   if(s.step>=3){tools.hidden=true;box.dataset.done='yes';return}
   const ls=s.step?[eq(question,s.step===1?'?':question.right)]:rows.map((r,j)=>'ABC'[j]+'   '+eq(r,j===bad?r.wrong:r.right))
   const ask=T(['Which line is wrong?','What should replace the question mark?','Why does this work?'],['哪一行算錯了？','問號應該填甚麼？','為甚麼這樣算？'])[s.step]
   sheet(tools,box,['proof',mode,s.n,s.step],ask,'.choices46 button,.sheet46 button',null,()=>ls.map(t=>[{text:t}]))
  }
  return refresh
 }
 return Object.freeze({forest,petChoices,trail,graduated,proof})
})()
