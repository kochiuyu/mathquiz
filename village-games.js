/* MathQuiz • Village games and workshops. All six games still use the
   village's original grade generators, record keys, badges and award rules. */
window.VillagePlay198=(()=>{
 'use strict'
 const I=window.VillagePictures198
 const {make,brush,at,wash,light,r,p,dot,line,arc,oval,text,gleam,starlet,sprig,flower,puff}=I
 const part=(parent,cls='',value='',tag='div')=>{
  const e=el(tag,parent,value);if(cls)e.className=cls;return e
 }
 const key=(parent,label,fn,id,cls='',aria='')=>{
  const b=button(label,fn,parent);b.type='button'
  if(id)b.dataset.move=id
  if(cls)b.className=cls
  if(aria)b.ariaLabel=aria
  return b
 }
 const group=(e,label)=>{e.setAttribute('role','group');e.ariaLabel=label;return e}
 const setPressed=(b,on)=>b.setAttribute('aria-pressed',on?'true':'false')
 const status=e=>{e.setAttribute('role','status');e.setAttribute('aria-atomic','true');return e}
 const nudge=(e,axis=0)=>{
  if(!lively()||!e?.isConnected||!e.animate)return
  e.getAnimations?.().filter(a=>a.id==='tap198').forEach(a=>a.cancel())
  e.animate([{transform:'translateY(0)'},{transform:'translateY(-3px) rotate('+(axis?4:-3)+'deg)'},{transform:'translateY(0)'}],{duration:190,easing:'ease-out',id:'tap198'})
 }
 // Pairs of short, independently shuffled messages for each kind of answer.
 const words=[
 [['Take another look.','再看清楚。'],['Try a small change.','試試改一小步。'],['Let’s check together.','一起核對吧！'],
 ['Give it another go.','再試一次吧！'],['Take your time.','慢慢來。'],['What could you change?','可以改哪裏呢？'],
 ['Let’s try again.','我們再試試。'],['Read the clues again.','再讀一讀線索。'],['You can try again.','可以再試啊！'],
 ['Check one bit at a time.','逐步核對。'],['Let’s think it through.','一起想一想。'],['Have another go.','換個方法再試。'],
 ['Look for a clue.','找找線索。'],['Pause and check.','停一停，想一想。'],['Try one more step.','再試一小步。'],
 ['Check the numbers.','看看題目的數字。'],['One step at a time.','一步一步來。'],['Stay curious.','再仔細觀察。'],
 ['Let’s look again.','我們再看看。'],['Start with what you know.','先想想已知的資料。'],['See what happens next.','看看下一步可以怎樣做。']],
 [['You worked it out!','你算出來了！'],['Good thinking!','想得好！'],['You got it!','答對了！'],
 ['Nicely solved!','解得好！'],['That fits!','剛剛好！'],['Right on target!','正中目標！'],['That works!','方法正確！'],
 ['Exactly right!','完全正確！'],['High five!','擊掌！'],['That adds up!','數字對上了！'],['Well spotted!','眼力真好！'],
 ['Clever work!','很有辦法！'],['Good job!','做得好！'],['Spot on!','正確無誤！'],['Great work!','表現出色！'],
 ['Solved it!','成功解題！'],['What a good answer!','答案很棒！'],['You found the answer!','找到答案了！'],
 ['You did it!','你做到了！'],['Good maths!','計算很準！'],['Perfect fit!','配合得剛好！']],
 [['You tried again and got it!','你再試一次就成功了！'],['Your second look paid off!','你再看清楚就答對了！'],
 ['You kept going. Well done!','你一直努力，做到了！'],['You fixed it!','你找出並改正了！'],['You stuck with it!','你堅持到底！'],
 ['Trying again worked!','再試就成功了！'],['A good change!','改得好！'],['You found a way through!','你終於找到方法了！'],
 ['You checked and solved it!','你核對後答對了！'],['You kept thinking!','你一直動腦筋，成功了！'],['That change worked!','這次改對了！'],
 ['You gave it another go!','你肯再試，真好！'],['Good work on that retry!','再試一次，做得好！'],['Your effort paid off!','努力有成果！'],
 ['You didn’t give up!','你沒有放棄！'],['You made it on a retry!','再來一次，你做到了！'],['Persistence wins!','堅持就有收穫！'],
 ['You learned as you played!','你邊試邊學，答對了！'],['Well done for trying again!','再接再厲，成功了！'],
 ['You spotted the change!','你看出要改的地方了！'],['You kept trying. High five!','你堅持再試，擊掌！']]
 ]
 // Each keyframe is [sideways, vertical, tilt, width, height]. Small motions
 // keep the prompt still and never delay the next move.
 const poses=[
  [ [[0,2,2,.97,1.02],[0,4,1,1.04,.91],[0,-1,0]], [[-3,0,-5],[0,-1,0],[3,1,4]], [[1,-2,5],[2,0,9],[0,0,3]],
    [[0,1,0,1.05,.94],[0,-2,0,.98,1.04]], [[-4,-1,-7],[-3,0,-6],[0.5,0,1]],
    [[0,-1,0],[0,3,0,1.04,.92],[0,0,0],[0,2,0,1.03,.94]],
    [[2,-2,3],[4,-2,-3],[2,0,0]], [[0,0,-4],[0,-2,4],[0,-1,-3]],
    [[-3,2,-3,.95],[3,1,4],[0,-1,0,1.04]], [[1,-3,-2,.97],[1,-2,-3,.97],[0,1,0,1.02]] ],
  [ [[0,2,0,1.05,.92],[0,-10,1,.97,1.08],[0,1,0,1.05,.96]],
    [[-4,-5,-12],[3,0,4],[4,-4,12]], [[0,-3,12],[0,-3,-13],[0,-4,11],[0,-1,-4]],
    [[0,-7,-8],[0,-8,-8],[0,0,3]], [[0,0,0,.93],[0,-5,0,1.14],[0,0,0,.99]],
    [[-3,-4,-6],[0,0,0],[3,-4,6],[0,0,0]], [[0,0,0,.1,1],[0,-4,0,-1,1],[0,-3,0,.1,1]],
    [[-2,-3,-10],[3,-6,0],[5,-2,10]], [[0,1,4,1.12,.9],[0,-8,5,1,1.12],[0,1,-3]], [[-4,-1,-9],[5,-1,9],[-3,-3,-6],[3,0,4]] ],
  [ [[0,2,0,1.05,.93],[0,-12,-9],[0,0,-1],[0,-6,8]], [[-5,-4,-15],[0,-6,0],[5,-4,15],[0,-2,0]],
    [[-3,-5,-5],[0,0,0,1.09,.9],[4,-6,5],[0,-2,3]], [[0,2,0,.95],[0,-6,0,1.14],[0,-3,0,1.03],[0,-5,0,1.1]],
    [[0,-4,-6],[0,-9,6],[0,-12,-5],[0,0,0,1.07,.92]], [[-5,0,-6],[-4,-8,5],[5,-7,8],[4,-1,5]],
    [[0,0,-1,-.08,1],[0,-7,6,-1,1],[0,-7,-8,.02,1],[0,-4,5,1.08]],
    [[4,-6,12],[4,-6,18],[0,0,-1],[-4,-5,-14]], [[0,0,0,1.08,.88],[0,-4,-3],[0,-10,7],[0,-7,-5]],
    [[-6,-2,-8],[0,0,0],[6,-3,7],[0,-8,-7],[0,-5,3]] ]
 ]
 const pools=new Map(),effects=new WeakMap()
 function draw(id,n){
  let bag=pools.get(id)
  if(!bag){bag={last:-1,next:[]};pools.set(id,bag)}
  if(!bag.next.length){
   let a=Array.from({length:n},(_,i)=>i)
   for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
   if(n>1&&a[n-1]===bag.last)[a[0],a[n-1]]=[a[n-1],a[0]]
   bag.next=a
  }
  return bag.last=bag.next.pop()
 }
 function reaction(kind,target,pet){
  if(kind){petPop10(pet);chime15(kind+1)}
  const word=draw('words'+kind+Number(zh),words[kind].length)
  if(target){
   const id=draw('motion'+kind,poses[kind].length)
   effects.get(target)?.cancel()
   target.dataset.playReaction=kind+'-'+id
   if(lively()&&target.animate){
    const steps=[[0,0,0],...poses[kind][id],[0,0,0]]
    effects.set(target,target.animate(steps.map(([x,y,a,w=1,h=w])=>({
     transformOrigin:'50% 82%',transform:'translate('+x+'px,'+y+'px) rotate('+a+'deg) scale('+w+','+h+')'
    })),{duration:[595,590,725][kind],easing:'ease-in-out',id:'cheer198'}))
   }
  }
  return words[kind][word][Number(zh)]
 }
 const stableLabel=(b,aria)=>{if(b.ariaLabel!==aria)b.ariaLabel=aria}
 const gameTitle=k=>k<3?fairName(fairs[k]):k<6?activityName(k-3):games11()[k-6]
 const gameHost=k=>k<3?fairs[k]:hosts9[k-3]
 function progress(par,n,done=false){
  const span=part(par,'pgSteps','','span')
  span.ariaLabel=T(n+' of 3','已完成 '+n+' 題，共 3 題')
  for(let i=0;i<3;i++){
   let bead=part(span,'',i<n?'✓':'','i')
   bead.dataset.step=i<n?'done':i===n&&!done?'current':'open'
   bead.setAttribute('aria-hidden','true')
  }
  return span
 }
 function menu(which=0){
  const titles=T(['Village games','Workshops','Play lab'],['小遊戲','體驗坊','遊戲室'])
  if(which===2)head11(titles[2]);else page(grade()+' · '+titles[which])
  const shell=part(panel,'pg198 pgMenu')
  shell.dataset.page=which
  const nav=group(part(shell,'pgTabs'),T('Choose games','選擇遊戲'))
  titles.forEach((t,i)=>{
   const btn=key(nav,t,()=>menu(i),'tab'+i)
   if(i===which){btn.setAttribute('aria-current','page');btn.disabled=true}
  })
  if(which===2){
   tip11()
   const rec=book11().records,won=games11().filter((_,i)=>rec[i]?.wins>0).length
   const row=part(shell,'pgCount')
   part(row,'',grade()+' · '+T('Solved','已解答')+' '+won+'/15','strong')
   key(row,'🏆 '+title53(),()=>cup53(),'cup')
   const cards=part(shell,'pgCatalog')
   games11().forEach((txt,j)=>{
    const wins=rec[j]?.wins||0
    const b=key(cards,'',()=>play11(j),'lab'+j,'pgGame')
    I.icon(b,j+6,'pgIcon')
    part(b,'pgName',txt,'span')
    if(wins){
     const mark=part(b,'pgMark','✓','span');mark.setAttribute('aria-hidden','true')
     b.ariaLabel=txt+T(' · solved ',' · 已解答 ')+wins+T(wins===1?' time':' times',' 次')
    }
   })
   back11()
  }else{
   part(shell,'pgGoal',T('Solve all three tasks in a game for a badge and a jar of honey.','同一遊戲答對三題，即可獲得徽章和一罐蜂蜜。'))
   const list=part(shell,'pgMenuList')
   const hints=T(['Plant equal rows','Catch a pair','Pay or give change','Share slices','Set the clock','Build a floor'],['平均分行種紅蘿蔔','配對小魚','付款或找贖','分薄餅','調校時鐘','鋪地板'])
   for(let k=which*3;k<which*3+3;k++){
    const host=gameHost(k),id=year+'-'+host,rec=(which?state.hands:state.fairs)?.[id]
    const won=!!(which?rec?.won:rec?.badge),n=rec?.step||0,playing=n>0
    const b=key(list,'',()=>play(k),'game'+k,'pgCard')
    const picture=part(b,'pgArt','','span')
    I.icon(picture,k,'pgIcon')
    const about=part(b,'pgAbout','','span')
    part(about,'pgName',gameTitle(k),'strong')
    part(about,'pgSkill',hints[k],'span')
    const details=part(about,'pgStart','','span')
    progress(details,n||Number(won)*3,won&&!playing)
    part(details,'',playing?T('Resume','繼續'):won?T('Play again','再玩一次'):nameOf(host),'span')
    const chevron=part(b,'pgArrow',won?'🏅':'›','span')
    chevron.setAttribute('aria-hidden','true')
    b.ariaLabel=gameTitle(k)+' · '+nameOf(host)+' · '+hints[k]+(won?T(' · Badge earned',' · 已獲徽章'):'')+(playing?T(' · Continue, task ',' · 繼續，第 ')+(n+1)+'/3':'')
   }
   part(shell,'pgNote',T('One reward per game in each grade. Change grade on the map.','每款遊戲在每個年級可得一次獎勵。可在地圖轉換年級。'))
   if(which)button(T('Village scenery','村莊景色'),nature9).className='bonus'
   back()
  }
  if(window.VillageGames&&window.VillagePlaydate){
   const join=part(shell,'pgFriends')
   key(join,VillageGames.label(),()=>VillageGames.open(undefined,()=>menu(which),()=>titles[which]),'homegames')
   key(join,VillagePlaydate.label(),()=>VillagePlaydate.hub(),'playdate')
  }
 }
 function gameState(k){
  const hands=k>=3,id=gameHost(k),slot=year+'-'+id
  const bucket=hands?(state.hands??={}):(state.fairs??={})
  const rec=bucket[slot]??={seed:Math.floor(Math.random()*(hands?9:60)),step:0}
  const gradeAt=year,n=rec.step,seed=rec.seed
  const idx=hands?(seed+n*4)%9:(seed+n*(seed%2?59:1))%60
  const t=hands?task9(k-3,year,idx):fairTask(id,year,idx)
  const active=()=>gradeAt===year&&(hands?state.hands:state.fairs)?.[slot]===rec&&rec.step===n&&rec.seed===seed
  const badge=hands?'won':'badge'
  function complete(){
   const last=++rec.step===3,fresh=last&&!rec[badge]
   if(last){
    rec[badge]=true;rec.step=0
    if(hands)rec.seed=(seed+1)%9
    else{let next=(seed+17)%60;while(fairTask(id,year,next).q===t.q)next=(next+1)%60;rec.seed=next}
   }
   if(fresh)reward();else save()
   ui();paint()
   return {last,fresh}
  }
  return {t,n,seed,id,active,complete,identity:['games198',year,k,seed,n]}
 }
 function notice(e,message,kind='info'){
  e.dataset.tone=kind
  e.textContent=message
  if(!message||!e.isConnected)return
  const top=dlg.getBoundingClientRect(),s=e.getBoundingClientRect()
  if(s.bottom>top.bottom-10||s.top<top.top+8)e.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
 }
 function play(k){
  if(!Number.isInteger(k)||k<0||k>=6)return
  jumpTo(gameHost(k))
  page(grade()+' · '+gameTitle(k))
  const {t,n,seed,id,active,complete,identity}=gameState(k)
  save()
  const shell=part(panel,'pg198 pgPlay')
  shell.dataset.game=k
  const top=part(shell,'pgTask'),host=part(top,'pgPortrait')
  brush(make(host),70,80,()=>at(35,75,.69,()=>{
   const old=g
   try{g=I.ctx;bear(0,0,0,1,false,id)}finally{g=old}
  }))
  const title=part(top,'pgStory')
  const intro=part(title,'pgWho')
  part(intro,'',nameOf(id)+' · '+(n+1)+'/3','strong');progress(intro,n)
  const problem=part(title,'pgQuestion',t.q)
  problem.id='pgProblem'
  const area=part(shell,'pgField')
  area.setAttribute('role','group');area.setAttribute('aria-labelledby',problem.id)
  const info=status(part(shell,'pgInfo'));info.dataset.play='info'
  const advice=status(part(shell,'pgAdvice'));advice.dataset.play='advice'
  const tools=part(shell,'pgTools')
  const actions=part(shell,'pgActions')
  let model=null,initial=null,done=false,tries=0
  const history=[]
  const live=()=>!done&&active()&&shell.isConnected&&dlg.open
  const mutate=(next,target)=>{
   if(!live())return
   let prev=JSON.stringify(model)
   if(prev===JSON.stringify(next))return
   if(history.length>159)history.shift()
   history.push(prev);model=next
   if(target)nudge(target)
   sync()
  }
  const board=[garden,river,market,oven,rail,site][k]({
   area,t,seed,stage:n,current:()=>model,move:mutate,warn:text=>{if(live())notice(advice,text)},live
  })
  model=board.initial;initial=JSON.stringify(model)
  function sync(){
   notice(advice,'')
   info.textContent=board.render(model,false)
   undo.disabled=!history.length
   reset.disabled=JSON.stringify(model)===initial
  }
  const undo=key(tools,T('Undo','復原'),()=>{
   if(!live()||!history.length)return
   model=JSON.parse(history.pop());sync()
  },'undo')
  const reset=key(tools,T('Clear','重設'),()=>mutate(JSON.parse(initial)),'reset')
  key(tools,T('Hint','提示'),()=>{
   if(!live())return
   notice(advice,board.hint?.(model)||t.h,'hint')
  },'hint')
  if(window.VillagePaper?.add){
   const sheet=VillagePaper.add(tools,{
    id:'paper198',key:identity,prompt:t.q,area,diagram:()=>VillageSheets198.field(k,t),
    answer:prior=>prior?.isConnected&&!prior.disabled?prior:area.querySelector('button:not(:disabled)'),
    lines:()=>board.paper?.(model)?.map(row=>row.map(cell=>typeof cell==='object'?cell:{text:String(cell)}))||[]
   })
   sheet.dataset.move='paper'
  }
  const menuLink=()=>k<3?fairMenu():handsHub()
  const list=T(['Harvest','Check pair','Check tray','Serve','Arrive','Build'],['收成','核對配對','核對錢盤','送上','到站','建造'])
  const returnName=k<3?T('Games','小遊戲'):T('Workshops','體驗坊')
  const previous=key(actions,'‹ '+returnName,menuLink,'back')
  const check=key(actions,list[k],submit,'check','go')
  function submit(){
   if(!live())return
   const fail=board.error(model)
   if(fail){
    tries++
    const msg=reaction(0,host)
    notice(advice,msg+' '+fail+(fail.endsWith(t.h)?'':' '+t.h),'retry')
    return
   }
   done=true
   const {last,fresh}=complete()
   const praise=reaction(tries?2:1,host)
   intro.lastElementChild.remove()
   progress(intro,n+1,true)
   shell.dataset.won='1'
   area.inert=true
   board.render(model,true)
   area.inert=false;area.querySelectorAll('button').forEach(x=>{x.disabled=true;x.tabIndex=-1})
   tools.remove()
   if(last){
    const win=part(shell,'pgFinal')
    area.after(win)
    const scene=make(win,'pgMedal')
    brush(scene,318,71,()=>{
     r(0,0,318,74,14,wash(0,71,'#bfeef5','#fff2b7','#cce598'))
     puff(256,19,.69);puff(70,24,.52)
     oval(153,94,218,42,'#8dc977');oval(163,104,210,45,'#64ae65')
     for(let j of [0,1]){
      const x=j?249:69
      oval(x,65,30,5,'#1c615638')
      at(x,66,.58,()=>{
       const prior=g
       try{g=I.ctx;bear(j?7:1,0,0,1,lively(),j?buddy:id)}finally{g=prior}
      })
     }
     for(let x of [19,36,289,301])flower(x,56+x%10,.71,x%2?'#fff5ab':'#ffafaa')
     p('M134 8 H150 L171 41 H154Z','#15857b','#214f53')
     p('M185 8 H169 L149 41 H166Z','#ef6552','#843443')
     I.money(159,43,21,1,false)
     for(let j of [-1,1]){starlet(159+40*j,22,.81,true);gleam(159+50*j,41,1,'#fffed3')}
    })
   }
   const sum=board.result?.(model)||t.eq||t.work
   info.textContent='✓ '+sum
   actions.replaceChildren()
   const again=()=>play(k)
   const primary=last&&k<3?menuLink:again
   const next=key(actions,last?(k<3?T('All games','全部遊戲'):T('Play again','再玩一次')):T('Next ›','下一題 ›'),primary,'next','go')
   key(actions,last&&k<3?T('Play again','再玩一次'):returnName,last&&k<3?again:menuLink,'more')
   if(last)petButton(id,fresh)
   next.focus({preventScroll:true})
   const savedNote=saved?'':T(' Could not save.',' 無法儲存。')
   const finish=last?fresh?T(' Badge earned! +1 🍯',' 獲得徽章！+1 🍯'):T(' All three solved!',' 三題都完成了！'):''
   notice(advice,praise+finish+savedNote,'yes')
   const pos=next.getBoundingClientRect()
   if(pos.bottom>dlg.getBoundingClientRect().bottom-8)next.scrollIntoView({block:'nearest',behavior:'instant'})
  }
  sync()
 }
 function garden({area,t,current,move}){
  const beds=part(area,'pgBeds');beds.dataset.play='beds'
  const cap=t.capacity,groups=year===5?3:year===6?4:1
  const rowNames=n=>T('Row '+n,'第 '+n+' 行')
  const controls=Array.from({length:t.rows},(_,i)=>{
   const row=group(part(beds,'pgFurrow'),rowNames(i+1))
   const act=(delta)=>{
    const next=current().slice()
    next[i]=Math.max(0,Math.min(cap,next[i]+delta))
    move(next,canvas)
   }
   const minus=key(row,'−',()=>act(-1),'pull'+i,'pgOp',T('Remove from row '+(i+1),'第 '+(i+1)+' 行移除一棵'))
   const patch=key(row,'',()=>act(1),'bed'+i,'pgPatch')
   const canvas=make(patch,'pgSoil')
   const count=part(row,'pgCountCarrots','', 'strong')
   const plus=key(row,'+',()=>act(1),'plant'+i,'pgOp',T('Plant in row '+(i+1),'第 '+(i+1)+' 行種一棵'))
   function paintBed(n){
    brush(canvas,240,47,()=>{
     r(0,2,240,44,13,'#653526')
     r(1,1,238,41,12,wash(0,43,'#805036','#a16740','#be8051'),'#64351e',1.6)
     for(let j=0;j<23;j++){
      const x=(j*59+i*37+2)%225+8
      oval(x,5+(j*25+i*11)%33,2+j%2,1,'#5e301b66')
     }
     const gap=6,w=(232-(groups-1)*gap)/cap
     for(let j=0;j<cap;j++){
      const idx=Math.floor(j*groups/cap)
      const x=4+(j+.5)*w+idx*gap
      if(idx&&j%(cap/groups)===0){
       const at=x-w/2-gap/2
       line(at,4,at,39,'#f4cd78',2.1)
       dot(at,5,2.8,'#ffe797','#946333',.8)
      }
      oval(x,27,Math.min(w*.39,13),5.7,'#623524','#d79962',1)
      if(j<n)I.carrot(x,22,Math.min(.77,w/31),j%2?.085:-.065)
      else{
       oval(x,27,Math.min(w*.22,6),2.7,'#45211b')
       oval(x-2,25,1.8,1.1,'#ffd5899c')
      }
     }
    })
    canvas.dataset.count=n;canvas.dataset.places=cap
   }
   return n=>{
    if(canvas.dataset.count!==String(n))paintBed(n)
    count.textContent=n
    minus.disabled=n===0;patch.disabled=plus.disabled=n===cap
    patch.ariaLabel=rowNames(i+1)+T(' · '+n+' of '+cap+(n===cap?' · Full':' · Plant one'), ' · '+n+'/'+cap+(n===cap?' · 已種滿':' · 種一棵'))
   }
  })
  const copy=year>1?key(area,T('Copy row 1 to all rows','把第 1 行複製到每一行'),()=>move(current().map(()=>current()[0])),'copy','pgClone'):null
  return {
   initial:Array(t.rows).fill(0),
   render(v,won){
    controls.forEach((fn,i)=>fn(v[i]))
    if(copy){copy.disabled=v.every(n=>n===v[0]);copy.hidden=won}
    let used=v.reduce((a,b)=>a+b,0)
    if(!used)return T('Tap soil or + to plant. Use − to remove.','按泥土或 + 種植，按 − 移除。')
    return T('Planted ','已種 ')+v.join(' + ')+' = '+used
   },
   paper:v=>v.map((m,i)=>[rowNames(i+1),m+'/'+cap]),
   error:v=>v.every(x=>x===t.ans)?'':v.some(x=>x!==v[0])?T('Make the rows equal.','每行的數量要相同。'):v[0]>t.ans?T('Remove some from each row.','每行減少一些。'):T('Add more to each row.','每行多種一些。')
  }
 }
 function river({area,t,current,move,warn}){
  const water=part(area,'pgRiver')
  const max=Math.max(...t.fish),unit=100/max
  const pool=group(part(water,'pgPond'),T('Select two fish','選兩條魚'))
  const cm=n=>n+T(' cm',' 厘米')
  const controls=t.fish.map((len,i)=>{
   const tile=key(pool,'',()=>{
    let v=current().slice()
    if(v.includes(i))v.splice(v.indexOf(i),1)
    else if(v.length===2){warn(T('Your net has two fish. Tap one of the ticked fish to release it.','網內已有兩條魚。按一下有勾號的魚，先放回水中。'));return}
    else v.push(i)
    move(v,canvas)
   },'fish'+i,'pgFish')
   const canvas=make(tile,'pgCatch')
   brush(canvas,118,52,()=>{
    for(let n=0;n<5;n++)dot(12+(i*23+n*31)%96,6+(13*n+i*5)%30,1+n%3,'#fff6','#8bd4d7',.85)
    I.fish(9,20,len*unit,i,Math.min(34,len*unit*.53))
    line(9,39,109,39,'#145766',1.18)
    for(let j=0;j<=max;j++){
     let x=9+j*unit
     line(x,39,x,39+(j%5?4:8),'#145766',j%5?1:1.7)
    }
    line(9,38,9+len*unit,38,'#12445e',3)
    for(let x of [9,9+len*unit])line(x,32,x,39,'#12445e',1.5)
   })
   canvas.dataset.length=len;canvas.dataset.scale=unit
   part(tile,'pgLength',cm(len),'strong')
   const check=part(tile,'pgCaught','✓','span')
   check.setAttribute('aria-hidden','true')
   return v=>{
    const on=v.includes(i);setPressed(tile,on)
    stableLabel(tile,T('Fish ','魚 ')+(i+1)+' · '+cm(len)+(on?T(' · Release',' · 放回水中'):T(' · Catch',' · 捉魚')))
    check.hidden=!on
   }
  })
  const measure=make(water,'pgMeasure')
  return {
   initial:[],
   render(v,won){
    controls.forEach(fn=>fn(v))
    const ruler=2*max,unit=288/ruler
    brush(measure,310,44,()=>{
     r(0,0,310,44,8,'#fff8db')
     let start=11
     const fills=['#eb9235','#318b96']
     for(let i=0;i<2;i++){
      if(v[i]===undefined)continue
      const w=t.fish[v[i]]*unit
      r(start,5,w,17,2,fills[i])
      if(w>13)text(t.fish[v[i]],start+w/2,14,13,i?'#fff':'#482715',w-1)
      start+=w
     }
     line(11,23,299,23,'#593b2e',1.6)
     const every=ruler>24?5:ruler>14?2:1
     for(let j=0;j<=ruler;j++){
      const x=11+j*unit
      line(x,23,x,23+(j%every?3:6),'#835633',1.05)
      if(j%every===0)text(j,x,36,11.5,'#594033',21)
     }
     if(v.length){line(start,3,start,24,'#613829',1.6);dot(start,23,2.4,'#dc492d')}
    })
    if(!v.length)return T('Tap two fish. Tap again to release.','選兩條魚，再按一次放回水中。')
    return v.map(j=>cm(t.fish[j])).join(' + ')+(v.length===1?' + ?':won?'':' = ?')
   },
   paper:v=>[0,3].map(start=>[start?T('Row 2','第 2 行'):T('Row 1','第 1 行'),...t.fish.slice(start,start+3).map((m,i)=>({text:cm(m),selected:v.includes(i+start)}))]),
   error:v=>v.length!==2?T('Choose two fish.','請選兩條魚。'):t.fish[v[0]]+t.fish[v[1]]===t.ans?'':T('Try changing one fish.','試試更換其中一條魚。'),
   result:v=>{
    const actual=v.map(j=>t.fish[j]).join(' + ')+' = '+cm(t.ans)
    return year<3?actual:t.eq+' · '+actual
   }
  }
 }
 function market({area,t,current,move}){
  const money=v=>'$'+v.toFixed(year===5?2:0)
  const shop=part(area,'pgShop')
  const sign=make(shop,'pgStall'),till=part(shop,'pgTender')
  const tag=(x,y,label,w=57)=>{
   r(x-w/2,y-12,w,23,6,'#fff9d5','#914329',1.7)
   text(label,x,y,14,'#6d3123',w-4)
  }
  brush(sign,314,88,()=>{
   r(0,0,314,88,0,wash(0,87,'#83cbb3','#e7f0b1'))
   for(let x of [8,297]){r(x,0,9,88,0,'#b2623d');line(x+2,1,x+2,84,'#ffce85',1.65)}
   for(let j=0;j<16;j++)r(j*20-3,-7,20,24+(j%2)*3,8,j%2?'#fff7d6':'#dc6245','#924632',1)
   I.counter(66,314,24)
   if(year===1){
    for(let i=0;i<2;i++){
     const x=61+140*i
     oval(x,70,25,5,'#68311772');I.fruit(x,52,1.52,i,i?.17:-.11)
     tag(x+48,53,'$'+(i?t.b:t.a),44)
    }
   }else if(year===2){
    I.basket(59,59,1.29);tag(123,54,'$'+(t.a+t.b),44)
    r(189,29,91,43,4,'#a6e3e5','#306983',1.7);r(194,34,81,33,2,'#c8ecdd','#57929b')
    dot(212,50,11,'#479f93');starlet(212,49,.6);text('$20',248,51,17,'#0f4c64',45)
   }else if(year<6){
    for(let i=0;i<t.count;i++){
     const x=45+i*(140/(t.count-1))
     if(year===5){oval(x,68,20,4,'#813b3080');I.fruit(x,49,1.18,3)}
     else I.basket(x,57,.89,year===4)
    }
    tag(253,47,money(t.price+(year===5?.5:0)),73)
    text(T('each','每'+(year===3?'籃':year===4?'袋':'個')),253,70,13,'#493529')
   }else{
    I.basket(54,58,1.25)
    r(108,24,182,52,5,'#225b4a','#a26839',3)
    text('$'+t.base,148,51,20,'#fff8cd',66);text('−'+t.cut+'%',237,50,25,'#fff3a0',88)
   }
  })
  const label=T(year===2||year===4?'Change':'Payment',year===2||year===4?'找贖':'付款')
  part(till,'',label,'span')
  const sum=part(till,'pgBill','', 'strong')
  const cash=group(part(shop,'pgCash'),T('Coins','硬幣'))
  cash.style.setProperty('--cash',t.coins.length)
  const total=v=>v.reduce((a,n,i)=>a+n*t.coins[i],0)
  const list=t.coins.map((m,i)=>{
   const box=part(cash,'pgPile')
   const add=key(box,'',()=>change(1),'coin'+m,'pgCoin',T('Add ','加 ')+money(m))
   const pic=make(add,'pgMoney')
   brush(pic,52,51,()=>I.money(26,25,22.5,m))
   const qty=part(box,'pgQty','','span')
   const remove=key(box,'−',()=>change(-1),'remove'+m,'pgMinus')
   function change(step){
    const n=current().slice()
    n[i]=Math.max(0,n[i]+step);move(n,pic)
   }
   return (n,won)=>{
    qty.textContent='× '+n
    remove.hidden=won
    remove.disabled=!n
    stableLabel(remove,T('Take back ','取回 ')+money(m))
    stableLabel(add,T('Add '+money(m)+' · '+n+' in the tray','加入 '+money(m)+' · 錢盤內有 '+n+' 個'))
   }
  })
  return {
   initial:t.coins.map(()=>0),
   render(v,won){
    sum.textContent=money(total(v))
    list.forEach((fn,i)=>fn(v[i],won))
    return v.some(Boolean)?v.map((n,i)=>n?(n>1?n+' × ':'')+money(t.coins[i]):'').filter(Boolean).join(' + '):T('Tap a coin to add it. Use − to take one back.','按硬幣放進錢盤，按 − 取回一個。')
   },
   paper:v=>[[T('Coins','硬幣'),...t.coins.map(money)],[label,...v.map(n=>'×'+n)]],
   error:v=>total(v)===t.ans?'':total(v)>t.ans?T('Too much.','金額太多。'):T('Not enough yet.','金額還未足夠。')
  }
 }
 function adjust(parent,code,minus,plus,label){
  const row=group(part(parent,'pgTune'),label)
  const down=key(row,'−',minus,code+'-','pgOp',T('Decrease ','減少')+label)
  const val=part(row,'','','strong')
  const up=key(row,'+',plus,code+'+','pgOp',T('Increase ','增加')+label)
  return (s,low,high)=>{val.textContent=s;down.disabled=low;up.disabled=high}
 }
 function oven({area,t,current,move,live}){
  const box=part(area,'pgOven')
  const block=part(box,'pgSlate')
  const pizza=key(block,'',select,'wheel','pgPie')
  const c=make(pizza,'pgPizza')
  let index=0
  const n=t.count,each=2*Math.PI/n
  const card=part(block,'pgPortion')
  const pairs=[
    [T('Serve','送上'),T('Served','已送上')],[T('Keep','留起'),T('Kept','已留起')]
  ].map((a,i)=>{
   const line=part(card,'pgPitch')
   const count=part(line,'pgPortionN','','strong')
   const name=part(line,'pgPortionName','','span')
   const tally=part(line,'pgTally')
   const marks=Array.from({length:n},()=>part(tally,'','','i'))
   line.dataset.kind=i
   return (v,won)=>{name.textContent=a[+won];count.textContent=v;marks.forEach((e,k)=>e.classList.toggle('pgFill',k<v))}
  })
  function toggle(i){
   const v=current()
   move(v.includes(i)?v.filter(x=>x!==i):v.concat(i))
  }
  function select(e){
   if(!live())return
   if(e.detail||e.clientX||e.clientY){
    const a=c.getBoundingClientRect()
    const dx=e.clientX-a.left-a.width/2,dy=e.clientY-a.top-a.height/2
    if(Math.hypot(dx,dy)>.502*a.width||Math.hypot(dx,dy)<.034*a.width)return
    index=Math.floor(((Math.atan2(dx,-dy)+2*Math.PI)%(2*Math.PI))/each)%n
   }
   toggle(index)
  }
  pizza.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key)||!live())return
   e.preventDefault()
   index=e.key==='Home'?0:e.key==='End'?n-1:(index+n+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1))%n
   plate(current(),false)
  }
  pizza.onfocus=pizza.onblur=()=>{if(live())plate(current(),false)}
  function plate(v,won){
   brush(c,222,222,()=>{
    I.pizza(111,111,108,n,v,won)
    if(document.activeElement===pizza&&pizza.matches(':focus-visible')&&!won){
     const a=(index+.5)*each
     dot(111+43*Math.sin(a),111-43*Math.cos(a),8,'white','#083d6f',3.5)
    }
   })
   pizza.ariaLabel=T('Slice '+(index+1)+' of '+n+(v.includes(index)?' · Selected':'')+'. Use arrow keys to move and space to choose.','第 '+(index+1)+' 塊，共 '+n+' 塊'+(v.includes(index)?'，已選':'')+'。用方向鍵移動，空白鍵選擇。')
   c.dataset.pieces=n;c.dataset.on=v.length
  }
  const display=adjust(box,'slice',()=>move(current().slice(0,-1)),()=>{
   for(let j=0;j<n;j++)if(!current().includes(j)){toggle(j);break}
  },T('Slices','薄餅塊數'))
  return {
   initial:[],
   render(v,won){
    plate(v,won);pairs[0](v.length,won);pairs[1](n-v.length,won)
    display(T('Slices ','薄餅 ')+v.length+'/'+n,!v.length,v.length===n)
    return T('Tap a slice to add it or take it back.','按薄餅選取或取消。')
   },
   paper:v=>[[T('Slices','塊數'),n],[T('Serve','送上'),v.length],[T('Keep','留起'),n-v.length]],
   error:v=>v.length===t.goal?'':v.length>t.goal?T('Serve fewer slices.','少送幾塊。'):T('Serve more slices.','多送幾塊。')
  }
 }
 function rail({area,t,seed,stage,current,move}){
  const box=part(area,'pgRail')
  const board=part(box,'pgSchedule')
  board.setAttribute('role','table')
  board.setAttribute('aria-label',T('Train timetable','列車時間表'))
  const min=T(' min',' 分鐘'),hours=T(' h',' 小時')
  const selected=[t.stop,time9(t.start),year===1?t.trip/60+hours:t.trip+min]
  const trains=[selected]
  if(year>=3){
   // Each set contains different row orders, longer and shorter rides,
   // and earlier and later departures. Reloads keep the same timetable.
   const vary=offset=>{
    const cycle=(seed+year+offset)%6
    return (stage===cycle%3)===(cycle<3)
   }
   const stops=T(['Pier','School','Garden'],['碼頭','學校','花園'])
   const next=1+(stage+Math.floor(seed/3)+year)%2
   const otherStop=stops[(stops.indexOf(t.stop)+next)%stops.length]
   const gap=year===3?20:15
   const departure=t.start+(vary(1)?gap:-gap)
   const duration=t.trip+(vary(2)?-10:10)
   trains.splice(vary(0)?0:1,0,[otherStop,time9(departure),duration+min])
  }
  const heading=T(['Stop','Departs','Ride'],['車站','開車','車程'])
  const rows=[heading,...trains]
  let chosenRow
  rows.forEach((values,j)=>{
   const line=part(board,'pgTrip')
   line.setAttribute('role','row')
   if(values===selected)chosenRow=line
   values.forEach((v,col)=>part(line,'',v,j?'span':'strong').setAttribute('role',j?(col?'cell':'rowheader'):'columnheader'))
  })
  const wrap=part(box,'pgJourney')
  const dial=make(wrap,'pgClock')
  const side=part(wrap,'pgTime')
  const when=part(side,'pgRead','','strong')
  const scene=make(side,'pgEngine')
  const steps=part(side,'pgLapse')
  const adjusters=part(box,'pgTimeControls')
  function roll(amount){
   move(Math.min(t.start+240,Math.max(t.start,current()+amount)))
  }
  const coarse=year>1?adjust(adjusters,'hour',()=>roll(-60),()=>roll(60),T('hours','小時')):null
  const precise=adjust(adjusters,'clock',()=>roll(-t.step),()=>roll(t.step),year===1?T('hours','小時'):T('minutes','分鐘'))
  return {
   initial:t.start,
   hint(){
    chosenRow.setAttribute('aria-current','true')
    return t.h
   },
   render(mins,won){
    chosenRow.removeAttribute('aria-current')
    const passed=mins-t.start
    brush(dial,154,154,()=>I.clock(77,76,74,mins,true))
    dial.dataset.minute=mins
    when.textContent=time9(mins)
    brush(scene,154,47,()=>{
     r(0,0,154,47,10,wash(0,46,'#8ad7ec','#d0f4e7'))
     puff(32,14,.44);puff(103,13,.74)
     oval(124,47,80,25,'#6ab983');oval(29,41,63,16,'#9acd69')
     for(let j=0;j<16;j++)r(j*11,39,7,6,1,'#986247')
     line(0,40,154,40,'#234a5e',3)
     const x=won?117:32+passed/240*89
     I.train(x,26,.56)
     if(won)starlet(x-37,12,.73,true)
    })
    steps.textContent=year===1?'+'+passed/60+hours:'+'+passed+min
    coarse?.(1+hours,!passed,passed===240)
    precise(year===1?'1'+hours:t.step+min,!passed,passed===240)
    if(!passed)return T('Move the hands to set the arrival time.','移動指針，調至到達時間。')
    return time9(t.start)+' + '+(year===1?passed/60+hours:passed+min)+' = '+time9(mins)
   },
   paper:()=>rows,
   error:v=>v===t.goal?'':v<t.goal?T('Too early.','太早了。'):T('Too late.','太遲了。')
  }
 }
 function cellKeys(buttons,columns,rtl=false,action=null){
  buttons.forEach((b,i)=>{
   b.onkeydown=e=>{
    const step=rtl?-1:1
    const j=({ArrowLeft:i-step,ArrowRight:i+step,ArrowUp:i-columns,ArrowDown:i+columns,Home:0,End:buttons.length-1})[e.key]
    if(!Number.isInteger(j))return
    e.preventDefault()
    if(!buttons[j]||buttons[j].disabled||e.key.startsWith('Arrow')&&Math.abs(j-i)===1&&Math.floor(i/columns)!==Math.floor(j/columns))return
    buttons[j].focus({preventScroll:true});action?.(j)
   }
  })
 }
 function site({area,t,current,move}){
  const base=part(area,'pgSite')
  const floor=group(part(base,'pgMosaic'),T('Tap the bottom right corner of your floor','按地面的右下角'))
  const tiles=[]
  for(let y=0;y<5;y++)for(let x=0;x<6;x++){
   const m=y*6+x
   const bt=key(floor,'',()=>move([x+1,y+1]),'tile'+m,'pgTile',T((x+1)+' across, '+(y+1)+' down','橫向 '+(x+1)+'，向下 '+(y+1)))
   tiles.push(bt)
  }
  cellKeys(tiles,6)
  const adjusters=part(base,'pgTwo')
  const across=T('Across','橫向'),down=T('Down','向下')
  const controls=[across,down].map((name,i)=>{
   const change=step=>{const v=current().slice();v[i]+=step;move(v)}
   return adjust(adjusters,i?'down':'across',()=>change(-1),()=>change(1),name)
  })
  const explain=([a,b])=>{
   const area=a*b,perim=2*(a+b)
   const size=a+' × '+b+' = '+area+(year<=2?T(' tiles',' 塊'): ' m²')
   const fence='2 × ('+a+' + '+b+') = '+perim+' m'
   return year===3?fence:year<5?size:size+' · '+fence+(year===6?' · '+area+' × $'+t.price+' = $'+area*t.price:'')
  }
  return {
   initial:[1,1],
   render([w,d],won){
    tiles.forEach((bt,i)=>{
     const x=i%6+1,y=1+Math.floor(i/6)
     const on=x<=w&&y<=d
     setPressed(bt,on)
     bt.classList.toggle('pgCorner',x===w&&y===d)
     bt.classList.toggle('pgRight',on&&x===w)
     bt.classList.toggle('pgBottom',on&&y===d)
    })
    controls[0](across+' '+w,w===1,w===6)
    controls[1](down+' '+d,d===1,d===5)
    if(won){
     const home=make(base,'pgHouse')
     brush(home,170,128,()=>{
      at(0,0,170/140,I.landscape,0,1.28)
      I.house(85,108,1.35,w,d)
      sprig(28,112,.97);sprig(150,112,.88);flower(146,98,.85)
      starlet(28,38,.84,true)
     })
    }
    return T('Tap the bottom right tile.','按右下角的地磚。')+(year>2?T(' Each tile is 1 m × 1 m.',' 每格是 1 米 × 1 米。'):'')
   },
   paper:([x,y])=>[[across,x],[down,y]],
   error:([x,y])=>{
    const a=x*y,f=2*(x+y)
    if(x===t.w&&y===t.d||year>=5&&x===t.d&&y===t.w)return ''
    if(year<=2)return T('Your floor is '+x+' across and '+y+' down.','目前橫向 '+x+' 塊，向下 '+y+' 塊。')
    const area=T('Area ','面積 ')+a+' m².',fence=T('Perimeter ','周界 ')+f+' m.'
    return year===3?fence:year===4?area:(year===6?T('Cost $','費用 $')+a*t.price+'.':area)+' '+fence
   },
   result:explain
  }
 }
 return Object.freeze({
  menu,fair:i=>play(fairs.indexOf(i)),workshop:i=>play(i+3),
  part,key,group,status,notice,setPressed,gameTitle,stableLabel,cellKeys,nudge,reaction
 })
})()
