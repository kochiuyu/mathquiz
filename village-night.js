// Six errands for one lantern festival. The current set belongs to this pupil's year.
// Regular lesson stars, the shop wallet and Honey Trail rounds are never spent here.
window.VillageNight=window.VillageJobs&&window.VillageAtlas&&(()=>{
  'use strict'
  const {ids,colors,word,prize,create,lantern,sparkle,bun,boat,jar,crate,plank}=VillageJobs
  const {text,ink,teal,icon}=VillageCoach
  const title=()=>T('Lantern Night','花燈之夜')
  const has=id=>ids.includes(id)
  const site=i=>VillageAtlas.destination(ids[i])
  const where=i=>site(i).name[+zh]
  const exists=x=>x&&typeof x==='object'&&!Array.isArray(x)
  const count=data=>ids.filter(id=>data?.stops?.[id]?.lit===true).length
  const peek=()=>state.rainbow?.[year]?.night157
  const earned=()=>Math.max(count(peek()),Number.isInteger(peek()?.best)?Math.min(6,peek().best):0)
  const next=data=>ids.findIndex(id=>data?.stops?.[id]?.lit!==true)
  function fresh(old){
    const seed=1+Math.floor(Math.random()*2e9)
    return {seed,stops:{},best:old?6:0,round:old?Math.min(9999,old.round+1):1}
  }
  function get(){
    let data=peek()
    if(!exists(data)||!Number.isInteger(data.seed)||data.seed<1||data.seed>2e9||!exists(data.stops)){
      data=book11().night157=fresh()
    }
    if(!Number.isInteger(data.round)||data.round<1)data.round=1
    data.best=earned()
    return data
  }
  let stale=false
  function keep(){
    try{
      if(lastSaved11&&saved&&localStorage.getItem(key)!==lastSaved11){
        stale=true
        return false
      }
    }catch{}
    save()
    return saved
  }
  function warning(){
    return stale?T('Another tab changed the save. Reload to continue there.','另一個分頁更改了進度。請重新載入。'):
      T('Storage is full or unavailable. This visit only.','儲存空間不足或無法使用，只能在本次遊玩中保留。')
  }
  // Every awarded item belongs to the same little scene. Leave its place empty until earned.
  function stage(data,frame=0){
    const done=k=>data?.stops?.[ids[k]]?.lit===true
    const all=count(data)===6
    const dim='#233353',t=frame
    rect(0,0,384,158,0,grad(0,142,'#192751','#454984','#8e6d9e','#df9c89'))
    for(let i=0;i<42;i++){
      const x=7+(i*181)%373,y=4+(i*29)%81
      if(i%7===0)star(x,y,2.3+.46*Math.sin(t+i),'#ffdd87')
      else oval(x,y,.6+i%4*.18,.6+i%4*.18,i%2?'#ffedbd':'#d4e2ff')
    }
    oval(324,59,26,26,'#ffe1881b')
    oval(324,59,17,17,'#ffefb5')
    oval(329,55,3,3,'#f7dda1');oval(315,62,2,2,'#f7dda1')
    path('M0 81Q50 41 109 76T231 76Q302 43 384 85V132H0Z','#3a4767')
    path('M0 98Q70 65 176 92T384 85V122H0Z','#283e55')
    for(let j=0;j<23;j++){
      const x=(j*41)%397-6,h=15+(j*13)%22,y=92+5*Math.cos(j)
      for(let k=0;k<3;k++)path('M'+(x-7-k*3)+' '+(y+k*5)+'L'+x+' '+(y-h+k*8)+'L'+(x+7+k*3)+' '+(y+k*5)+'Z',j%2?'#244253':'#20394f')
    }
    rect(0,98,384,60,0,grad(98,60,'#34718a','#315277'))
    for(let j=0;j<26;j++){
      const x=260+(j*151)%135,y=100+j%15*2.9
      const c=Math.abs(x-324)<12?'#ffde8f':'#92d6ed88'
      line(x+3*Math.sin(t+j),y,x+6+j%5+3*Math.sin(t+j),y,c,1.7)
    }
    if(done(3)){
      at(316,109+1.3*Math.sin(t),1.05,boat)
      for(let j=0;j<3;j++)oval(307+j*8,105+1.3*Math.sin(t),1.6,1.6,'#ffdf81')
    }
    // Light on the grass, pavilion and picnic.
    path('M0 101Q128 91 220 113T384 136V158H0Z',grad(97,60,'#48755c','#245e54','#204851'))
    path('M0 125Q142 103 290 151L293 158H0Z','#6c8e61')
    for(let i of [0,1,2,3]){
      const u=51+i*21
      line(u,76,u,123,'#703840',4)
      rect(u-2,77,4,39,1,'#ffcb78')
    }
    rect(50,82,65,34,4,grad(82,34,'#ffbf5c','#ffec9a','#ffa855'),'#793939',2)
    for(let j=0;j<5;j++){
      oval(57+j*12,89,3,3,'#fff6bc')
      rect(54+j*12,97,7,11,2,'#d97930')
    }
    path('M29 84Q57 76 82 50Q111 77 135 84Z','#e95854','#5b3041',2)
    for(let j=0;j<4;j++){
      const x=29+j*26.5
      path('M82 51L'+x+' 84h13Z','#fff0ab')
    }
    rect(31,82,101,7,3,'#d74949','#773136',1.5)
    for(let j=0;j<8;j++)oval(38+j*12.5,87,6.3,4.4,j%2?'#ffdf97':'#e55849','#8a3839',.9)
    rect(44,106,76,15,3,'#9b5245','#562f36',1.6)
    for(let i=0;i<5;i++)rect(48+i*14,108,10,10,1,'#e48354')
    line(82,48,82,64,dim,2);oval(82,48,3,3,'#ffd264')
    if(done(4))sparkle(82,81,1.18)
    const top=done(5)?114:131
    oval(197,149,77,6,'#27383b71')
    if(done(5)){
      for(let u of [144,239])plank(u,122,17,23)
      plank(130,112,140,12)
      path('M162 112h68v24l-12 -6l-10 6l-11 -6l-12 6l-12 -6l-11 6Z','#db4e41','#67303b',1.6)
      line(164,120,228,120,'#fff1b3',2)
    }else{
      path('M139 130h110l24 15H121Z','#ed9173','#633042',1.6)
      for(let j=0;j<8;j++)line(141+j*15,132,128+j*19,143,'#ffdca4',3)
    }
    if(done(0))jar(155,top-12,.51,1)
    if(done(1)){
      for(let j=0;j<3;j++)icon('apple',182+j*11,top-13,.43)
      crate(173,top-9,39,11)
    }
    if(done(2)){
      oval(235,top-3,16,5,'#fff6d8',ink,1.1)
      icon(bun,228,top-9,.52);icon(bun,241,top-9,.53);icon(bun,235,top-15,.5)
    }
    // Buddy retains the clothes chosen by the pupil.
    oval(108,146,22,5,'#25375068')
    at(108,147,.5,()=>bear(0,0,0,t,all,buddy))
    for(let side of [-1,1])at(side<0?4:383,155,1,()=>{
      for(let i=0;i<7;i++){
        const x=-side*i*9
        oval(x,-6-Math.sin(i)*5,14,11,'#204a47')
        oval(x,-12-Math.sin(i)*5,11,6,'#316551')
        if(i%2)icon('yellow',x,-14,.33)
      }
    })
    // Lamps hang at the same positions on every visit.
    path('M-4 4Q190 36 388 4',null,'#191f3b',3.6)
    path('M-4 5Q190 37 388 5',null,'#cd987a',1.15)
    for(let j=0;j<6;j++){
      const x=32+64*j,h=5+64*(x/384)*(1-x/384),v=h+19
      line(x,h,x,v,dim,2)
      at(x,v,.93,()=>{
        if(frame&&lively())g.rotate(.036*Math.sin(t+j))
        lantern(0,0,1,colors[j],done(j),done(j)?'':String(j+1))
      })
    }
    for(let i=0;i<7;i++){
      const x=5+i*62
      oval(x,8+63*(x/384)*(1-x/384),2,2,'#fff5b2')
    }
  }

  function paintStage(host,data){
    const c=art(host,384,158,()=>VillageTrail.preserveSeed(()=>stage(data)))
    if(!lively()||!window.VillageRooms)return
    const draw=()=>{
      if(!host.offsetWidth||host.hidden)return
      const prev=g
      try{
        g=c.getContext('2d')
        VillageTrail.preserveSeed(()=>stage(data,performance.now()/525))
      }finally{g=prev}
    }
    VillageRooms.animate(host,draw)
  }
  function link(where){
    const n=count(peek())
    const chip=button('',()=>show(),where)
    chip.id='nightStart'
    const emblem=el('span',chip);emblem.ariaHidden='true'
    art(emblem,62,56,()=>{
      star(9,14,4,'#ffefb8');star(51,28,5,'#fff4c5')
      line(31,0,31,21,'#ffc164',2.5)
      lantern(31,26,1.12,'#ffae57',true)
    })
    const body=el('span',chip)
    el('strong',body,title())
    el('small',body,n===6?T('Visit the festival','參加花燈會'):T('Light the village','點亮村莊'))
    el('span',chip,n+'/6 ›')
    chip.ariaLabel=title()+' · '+n+T(' of 6 lanterns',' 盞花燈，共 6 盞')
  }
  function atlas(info,id){
    info.querySelector('#nightInvite')?.remove()
    const i=ids.indexOf(id)
    if(i<0)return
    const lit=peek()?.stops?.[id]?.lit===true
    const btn=button((lit?'✓ ':'✦ ')+title()+' · '+word(i)+' ›',()=>show(i),info)
    btn.id='nightInvite'
    info.querySelector('#atlasBack')?.before(btn)
  }
  function back(to,label,aria=label){
    const b=$('#close')
    b.textContent='‹ '+label;b.ariaLabel=aria;b.dataset.dest=to
    b.title=aria
  }
  function show(index,lamp=-1){
    const data=get(),n=count(data),all=n===6
    const initial=ids[index]?index:all?0:next(data)
    head11(title())
    back('nightPlaces',T('Places','地點'),T('Back to Places','返回地點'))
    const sheet=el('section');sheet.className='nightSheet'
    const artBox=el('div',sheet);artBox.className='nightStage'
    artBox.setAttribute('role','img')
    const found=ids.map((k,i)=>data.stops[k]?.lit===true?prize(i):'').filter(Boolean)
    artBox.ariaLabel=all?T('All six lanterns shine over the feast.','六盞花燈都亮起來了。'):n?T('At the festival · ','已有的物品 · ')+found.join(T(', ','、')):T('Six lanterns are waiting to light up.','有六盞花燈等你來點亮。')
    paintStage(artBox,data)
    const line=el('div',sheet);line.className='nightLead'
    const tally=el('strong',line,n+'/6')
    tally.ariaLabel=n+T(' of 6 lanterns lit',' 盞花燈亮了，共 6 盞')
    const story=lamp>=0?T(prize(lamp)+'! '+(all?'All six are lit.':'One more light shines.'),prize(lamp)+'！'+(all?'六盞都亮了！':'又亮起一盞花燈。')):
      all?T('The feast is ready for '+nameOf(buddy)+'!','歡迎'+nameOf(buddy)+'參加晚宴！'):
      T('Help '+nameOf(buddy)+' light a lantern at each stop.','幫'+nameOf(buddy)+'在每站點亮一盞花燈。')
    el('span',line,story)
    if(stale||!saved)el('p',sheet,warning()).className='nightWarn'
    const menu=el('div',sheet);menu.className='nightGrid'
    menu.setAttribute('role','group');menu.ariaLabel=T('Choose a stop','選擇地點')
    const detail=el('div',sheet);detail.className='nightRoute'
    const about=el('div',detail);about.setAttribute('aria-live','polite');about.setAttribute('aria-atomic','true')
    const actions=el('div',detail);actions.className='nightAct'
    let current=initial
    const walk=button(T('Walk there','步行前往'),()=>VillageAtlas.walk(ids[current],true),actions)
    const start=button('',()=>play(ids[current]),actions)
    start.id='nightGo';walk.id='nightWalk'
    function choose(i){
      current=i
      const id=ids[i],s=site(i),p=data.stops[id],lit=p?.lit===true
      for(const b of menu.children)b.setAttribute('aria-pressed',String(b.dataset.task===id))
      const here=hyp(s.door[0]-P.x,s.door[1]-P.y)<36
      about.replaceChildren()
      el('strong',about,word(i))
      el('span',about,(lit?'✓ ':' → ')+prize(i))
      walk.hidden=here
      start.textContent=(lit?T('Review','重溫'):p?.tries?T('Try again','再試試'):T('Play now','立即挑戰'))+' ›'
      start.ariaLabel=start.textContent+' · '+word(i)
      walk.ariaLabel=T('Walk to ','步行前往')+where(i)
    }
    ids.forEach((id,i)=>{
      const lit=data.stops[id]?.lit===true
      const b=button('',()=>choose(i),menu)
      b.dataset.task=id
      if(lit)b.classList.add('isLit')
      if(lamp===i&&lively())b.classList.add('justLit')
      const pin=el('span',b,lit?'✓':String(i+1));pin.className='nightPin';pin.ariaHidden='true'
      art(b,120,75,()=>VillageTrail.preserveSeed(()=>{
        oval(60,65,44,8,'#4e696625')
        at(60,66,[.81,.79,.77,.83,.78,.92][i],()=>VillageAtlas.drawSpot(id))
      }))
      el('span',b,where(i))
      b.ariaLabel=[where(i),word(i),lit?T('Lit','已亮起'):T('Not lit','未亮起')].join(' · ')
    })
    choose(initial)
    if(all){
      const ending=button(T('Join the feast','參加晚宴')+' ›',()=>feast(data),sheet)
      ending.id='nightFeast'
      menu.before(ending)
    }
    const h=$('#villageTitle')
    h.tabIndex=-1
    h.focus({preventScroll:true})
    dlg.scrollTop=0
  }
  function feast(data){
    if(count(data)!==6)return show()
    head11(T('A feast for friends','好朋友的晚宴'))
    back('nightBoard',T('Lanterns','花燈'))
    const card=el('section');card.className='nightFeast'
    const picture=el('div',card);picture.className='nightStage'
    paintStage(picture,data)
    el('strong',card,T('Six lights, one village!','六盞花燈，照亮村莊！'))
    el('p',card,T('You helped '+nameOf(buddy)+' get everyone to the table. The lanterns are yours to keep.','你幫'+nameOf(buddy)+'和朋友們準備好晚宴。六盞花燈都會保留下來。'))
    const row=el('div',card);row.className='nightKeeps'
    for(let i=0;i<6;i++){
      const tile=el('div',row)
      art(tile,52,54,()=>lantern(26,24,1.1,colors[i],true))
      el('small',tile,prize(i))
    }
    const ok=button(T('Walk in the village','回到村莊散步'),()=>{dlg.close();paint()},card)
    ok.id='nightLeave'
    ok.focus({preventScroll:true})
    const next=button(T('New set · keep my lights','新一輪 · 保留花燈'),()=>{
      if(!card.isConnected||peek()!==data||count(data)!==6||stale)return
      book11().night157=fresh(data)
      keep()
      show()
    },card)
    next.id='nightNew'
    el('small',card,T('Round ','第 ')+data.round+T(' · You can still review all six before starting again.',' 回 · 開始新一輪前可重溫六站。'))
    dlg.scrollTop=0
  }
  function play(id){
    const i=ids.indexOf(id)
    if(i<0)return
    const data=get()
    const model=create(i,year,data.seed),ans=model.ans
    if(!model)return
    let p=data.stops[id]
    if(!exists(p)||!Array.isArray(p.options)||p.options.length!==3||!p.options.includes(ans)||new Set(p.options).size!==3||!p.options.every(n=>Number.isFinite(n)&&n>=0&&n<1e6)){
      p=data.stops[id]={ans,options:VillageCoach.options(ans,model.wrong,model.step),lit:p?.lit===true}
      keep()
    }
    p.ans=ans
    if(!Number.isInteger(p.tries)||p.tries<0||p.tries>1e6)p.tries=0
    const [x,y]=site(i).door
    stop();hideHint()
    if(hyp(P.x-x,P.y-y)>36)Object.assign(P,{x,y,d:0})
    snap19=true;ui();paint()
    let litNow=false
    VillageCoach.playPuzzle({
      index:-4,model,card:p,title:where(i),ask:model.ask,completed:p.lit===true,
      review:T('Lantern lit · ','花燈已亮起 · ')+prize(i),
      miss:()=>keep(),
      commit(retry){
        if(p.lit===true)return prize(i)
        p.lit=true;p.retried=retry
        litNow=true
        const n=count(data)
        data.best=Math.max(data.best,n)
        const persisted=keep()
        if(!persisted)return warning()
        return prize(i)+T(' · Lanterns ',' · 花燈 ')+n+'/6'
      },
      after(done){
        done.textContent=count(data)===6?T('See the festival','看看花燈會')+' ›':T('See the lanterns','看看花燈')+' ›'
        done.onclick=()=>show(undefined,litNow?i:-1)
      }
    })
    back('nightBoard',T('Lanterns','花燈'),T('Back to Lantern Night','返回花燈之夜'))
  }
  function leave(dest){
    if(dest==='nightPlaces'){
      mapList();$('#nightStart')?.focus()
    }else if(dest==='nightBoard'){
      const i=ids.findIndex(id=>dlg.dataset.villageProblem?.startsWith('lantern-'+id+'-'))
      show(i>=0?i:undefined)
    }
  }
  return {has,show,play,atlas,link,leave,stage,peek,count,earned,feast}
})()
