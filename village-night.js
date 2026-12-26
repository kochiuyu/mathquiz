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
  let source='nightPlaces'
  const lanterns=()=>title()+' · '+count(peek())+'/6'
  function supperHint(data){
    const guests=window.VillageParty?.valid(data?.table)?data.table.count:0
    if(guests===10)return T('Flags earned!','已獲得彩旗！')
    return guests?T('Feast · '+guests+'/10 seated','晚宴 · '+guests+'/10 已入座'):T('Join the feast','參加晚宴')
  }
  function fresh(old){
    const seed=1+Math.floor(Math.random()*2e9)
    return {seed,stops:{},...(Array.isArray(old?.patterns)?{patterns:old.patterns.slice(0,6)}:{}),...(old?.table&&window.VillageParty?.valid(old.table)?{table:old.table}:{}),best:old?6:0,round:old?Math.min(9999,old.round+1):1}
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
  function friends(plan,row){
    plan.slice(row*5,row*5+5).forEach((person,j)=>{
      const x=200+(j-2)*(row?44:34),y=row?152:101
      if(row)oval(x,y-1,16,4,'#17244166')
      at(x,y,row?.415:.365,()=>bear(0,0,0,.34,true,person))
    })
  }
  // Render the ten detailed costumes just once. Only the lights, water
  // and flags need to move while this picture stays on screen.
  function cast(data){
    if(count(data)!==6||!window.VillageParty?.valid(data.table)||data.table.count!==10)return null
    const plan=VillageParty.deck(data.table).sort((a,b)=>a.n-b.n).map(p=>p.person)
    return {layers:[0,1].map(row=>{
      const c=document.createElement('canvas'),old=g
      c.width=768;c.height=316
      try{
        g=c.getContext('2d');g.scale(2,2)
        g.lineJoin=g.lineCap='round'
        friends(plan,row)
      }finally{g=old}
      return c
    })}
  }
  function drawRow(group,row){
    if(group.layers)g.drawImage(group.layers[row],0,0,384,158)
    else friends(group,row)
  }
  function stage(data,frame=0,party=null){
    const done=k=>Array.isArray(party)||data?.stops?.[ids[k]]?.lit===true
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
    if(party){
      // A little wooden jetty supports the row beside the water.
      for(const x of [118,272])rect(x,104,9,13,2,'#875038','#553142',1.4)
      path('M116 97H284L289 106H111Z','#d78954','#603c32',1.3)
      for(let i=1;i<8;i++)line(116+i*21,97,111+i*22.25,106,'#964a38',.9)
      rect(111,105,178,6,2,'#a4533d','#57343b',1.2)
      line(113,106,287,106,'#ffcb78',1.5)
      for(let i=-2;i<=2;i++)oval(200+i*34,101,13,3,'#572c4170')
      drawRow(party,0)
    }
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
    if(party){
      drawRow(party,1)
      VillageParty.garland(12,53,58,17,5,t)
      VillageParty.garland(274,38,104,13,8,t)
    }else{
      // Buddy retains the clothes chosen by the pupil.
      oval(108,146,22,5,'#25375068')
      at(108,147,.5,()=>bear(0,0,0,t,all,buddy))
      if(done(3)){
        // The ferry brings a friend. The last lantern brings everyone to the table.
        oval(285,148,16,4,'#27383b81')
        at(285,148,.43,()=>bear(0,0,0,t,true,(buddy+3)%10))
      }
      if(all){
        oval(57,144,17,4,'#27383b81')
        at(57,144,.4,()=>bear(0,0,0,t+.2,true,(buddy+5)%10))
      }
    }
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
        if(done(j)&&window.VillageLamps)VillageLamps.show(0,0,1,j,data)
        else lantern(0,0,1,colors[j],done(j),done(j)?'':String(j+1))
      })
    }
    for(let i=0;i<7;i++){
      const x=5+i*62
      oval(x,8+63*(x/384)*(1-x/384),2,2,'#fff5b2')
    }
  }

  function paintStage(host,data){
    let group
    VillageTrail.preserveSeed(()=>{group=cast(data)})
    if(group){
      host.setAttribute('role','img')
      host.ariaLabel=T('Six lanterns light the table for all ten friends.','六盞花燈照亮餐桌，十位好友都入座了。')
    }
    const c=art(host,384,158,()=>VillageTrail.preserveSeed(()=>stage(data,0,group)))
    if(!lively()||!window.VillageRooms)return
    const draw=()=>{
      if(!host.offsetWidth||host.hidden)return
      const prev=g
      try{
        g=c.getContext('2d')
        VillageTrail.preserveSeed(()=>stage(data,performance.now()/525,group))
      }finally{g=prev}
    }
    VillageRooms.animate(host,draw)
  }
  function link(where){
    const n=count(peek())
    const chip=button('',()=>begin('nightPlaces'),where)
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
    const btn=button((lit?'✓ ':'✦ ')+title()+' · '+word(i)+' ›',()=>begin('nightAtlas',i),info)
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
    const initial=ids[index]?index:all?Math.max(0,lamp):next(data)
    head11(title())
    if(source==='nightMenu')back('nightMenu',T('Menu','選單'),T('Back to the village menu','返回村莊選單'))
    else if(source==='nightPicnic')back('nightPicnic',T('Picnic','野餐'),T('Back to the picnic','返回野餐'))
    else if(source==='nightAtlas')back('nightAtlas',T('Places','地點'),T('Back to the village map','返回村莊地圖'))
    else back('nightPlaces',T('Places','地點'),T('Back to Places','返回地點'))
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
    window.VillageLamps?.entry(line,tally,data,lamp,()=>current)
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
      if(lit)window.VillageStudy?.mark(b,i)
    })
    choose(initial)
    if(all){
      const ending=button((data.table?.count===10?T('Visit the feast','重訪晚宴'):supperHint(data))+' ›',()=>feast(data),sheet)
      ending.id='nightFeast'
      menu.before(ending)
    }else if(data.best===6){
      window.VillageParty?.invite(sheet,data,'board')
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
    const seated=window.VillageParty?.valid(data.table)?data.table.count:0
    el('p',card,seated===10?
      T('Everyone has a seat! Look for flags beside your six lanterns.','大家都入座了！找找六盞花燈旁的彩旗吧。'):
      T('Help '+nameOf(buddy)+' match each guest to a seat and win flags for the village.','幫'+nameOf(buddy)+'為賓客找座位，贏取村莊彩旗。'))
    const row=el('div',card);row.className='nightKeeps'
    for(let i=0;i<6;i++){
      const tile=window.VillageLamps?button('',()=>VillageLamps.open(i,'feast'),row):el('div',row)
      tile.dataset.gift=i
      tile.ariaLabel=T('Decorate','裝飾')+' · '+where(i)+' · '+prize(i)
      art(tile,52,54,()=>window.VillageLamps?VillageLamps.show(26,23,1,i,data):lantern(26,24,1.1,colors[i],true))
      el('small',tile,prize(i))
    }
    window.VillageParty?.invite(card,data,'feast')
    const ok=button(T('Walk in the village','回到村莊散步'),()=>{dlg.close();paint()},card)
    ok.id='nightLeave'
    if(seated===10||!$('#partyInvite'))ok.focus({preventScroll:true})
    else $('#partyInvite').focus({preventScroll:true})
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
      index:-4,stop:i,model,card:p,title:where(i),ask:model.ask,completed:p.lit===true,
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
    if(dest==='nightMenu'){
      source='nightPlaces'
      villageStart()
      $('#nightMenu')?.focus()
    }else if(dest==='nightPicnic'){
      source='nightPlaces'
      openCard(-2)
      $('#nightPicnic')?.focus()
    }else if(dest==='nightAtlas'){
      const id=$('.nightGrid [aria-pressed=true]')?.dataset.task
      source='nightPlaces'
      VillageAtlas.show(id)
      $('#nightInvite')?.focus()
    }else if(dest==='nightPlaces'){
      mapList();$('#nightStart')?.focus()
    }else if(dest==='nightBoard'){
      const i=ids.findIndex(id=>dlg.dataset.villageProblem?.startsWith('lantern-'+id+'-'))
      show(i>=0?i:undefined)
    }
  }
  function begin(origin,index){
    if(origin==='nightMenu'){
      growingVisit=active63?year:false
      active63=false
      hideHint()
    }
    source=origin
    if(origin==='nightMenu'&&canResume(peek()))return VillageParty.open('board')
    show(index)
  }
  function canResume(data){
    const t=data?.table
    return data?.best===6&&count(data)===6&&window.VillageParty?.valid(t)&&
      t.count<10&&(t.count>0||t.misses>0)
  }
  function welcome(box){
    const data=peek()
    const n=count(data),i=next(data)
    const b=button('',()=>begin('nightMenu'),box)
    b.id='nightMenu'
    const badge=el('span',b)
    badge.ariaHidden='true'
    art(badge,56,48,()=>{
      line(28,0,28,23,'#ffe495',1.9)
      star(6,10,3,'#fff0aa');star(49,31,3,'#ffe4bd')
      lantern(28,22,.9,colors[i<0?0:i],true)
    })
    const body=el('span',b)
    el('strong',body,title())
    const resume=canResume(data)
    const hint=resume?T('Resume feast','繼續安排座位'):i<0?supperHint(data):T('Next · ','下一站 · ')+where(i)
    el('small',body,hint)
    const progress=el('span',b,(resume?data.table.count+'/10':n+'/6')+' ›')
    progress.ariaHidden='true'
    b.ariaLabel=resume?title()+' · '+hint+' · '+supperHint(data):lanterns()+' · '+hint
    const after=box.querySelector('.nav66,#explore44,#walkVillage')
    if(after)after.after(b)
    else box.querySelector('nav')?.before(b)
  }
  function picnic(){
    if(won.size!==3)return false
    stop();discard();exit79();active=-2
    panel.hidden=true
    $('#lesson').hidden=$('#poses').hidden=true
    const done=$('#done'),opts=$('#choices'),pic=$('#pic')
    opts.replaceChildren();pic.replaceChildren()
    pic.className='villagePicnic'
    const caption=T('Three honey jars, apples and buns on a picnic blanket.','野餐布上放了三罐蜂蜜、蘋果和麵包。')
    const title=$('#villageTitle')
    title.textContent=T('Honey picnic!','蜂蜜野餐！')
    title.tabIndex=-1
    const picture=el('div',pic)
    picture.setAttribute('role','img');picture.ariaLabel=caption
    art(picture,352,147,()=>VillageTrail.preserveSeed(()=>{
      rect(0,0,352,147,0,grad(0,108,'#76cbe7','#f8f9d6'))
      oval(60,30,24,24,'#ffed9e')
      for(let [x,y] of [[18,19],[270,28],[152,24]]){
        oval(x,y,32,7,'#fffde8');oval(x-12,y-6,12,7,'#fffde8');oval(x+4,y-9,11,10,'#fffde8')
      }
      path('M-10 69Q60 21 118 59Q244 20 357 55V147H-10Z','#77b680')
      path('M-10 81Q120 55 215 77Q290 60 359 77V147H-10Z',grad(67,80,'#bae17e','#9cca61','#6dab5b'))
      for(let i=0;i<30;i++)icon(i%3?'yellow':'red',(i*71)%363,81+(i*71)%54,.26+(i%4)/20)
      for(let i of [-1,1]){
        const x=i===-1?6:343
        rect(x-12,10,22,91,7,'#936141','#5f442d',2)
        for(let j=0;j<4;j++){
          const u=x-i*(j*20-12)
          oval(u,28-j*9,30,25,'#2c7855')
          oval(u,21-j*9,31,22,j%2?'#79bd5a':'#53a956')
          if(j>=1)icon('apple',u,35-j*10,.48)
        }
      }
      oval(78,112,35,6,'#35503645')
      oval(280,112,32,6,'#35503645')
      at(77,113,.88,()=>bear(0,0,0,1,true,buddy))
      at(278,113,.8,()=>bear(0,0,0,1,true,(buddy+3)%10))
      path('M97 90H255L306 139H46Z','#ffdea6','#85533b',2)
      g.save()
      g.clip(new Path2D('M97 90H255L306 139H46Z'))
      for(let z=0;z<4;z++)for(let j=0;j<12;j++){
        const x=176+(j-6)*(16+z*3)
        if((j+z)%2)rect(x,90+z*13,16+z*3,13,0,'#df6851')
      }
      g.restore()
      oval(174,115,65,10,'#73291a33')
      for(let j=0;j<3;j++)jar(137+j*39,91,.82,1,0)
      for(let x of [93,252])oval(x,120,24,7,'#fff6dc','#886842',1.3)
      for(let x of [84,102])icon('apple',x,111,.58)
      for(let x of [246,261])icon(bun,x,114,.56)
      icon(bun,252,105,.55)
      for(let x of [114,161,230])sparkle(x,x===161?42:58,.64)
    }))
    $('#question').textContent=T('You and '+nameOf(buddy)+' collected all three jars!','你和'+nameOf(buddy)+'集齊三罐蜂蜜了！')
    const lights=count(peek())
    $('#msg').textContent=lights===6?T('All six lanterns are lit. The feast is ready!','六盞花燈都亮了。晚宴準備好了！'):
      T('After the picnic, help light the village for a feast.','野餐後，一起點亮村莊，準備晚宴吧。')
    const invite=button('✦ '+lanterns()+' ›',()=>begin('nightPicnic'),opts)
    invite.id='nightPicnic'
    const replay=button(T('Play Honey Trail again','再玩蜂蜜小徑'),()=>{
      if(!replay.isConnected||won.size!==3)return
      won.clear();cards=round();save()
      Object.assign(P,{x:800,y:674,d:0})
      snap19=true;ui();dlg.close()
    },opts)
    replay.id='picnicReplay'
    done.hidden=false
    done.textContent=T('Keep exploring','繼續探索')
    done.onclick=()=>dlg.close()
    if(!dlg.open)dlg.showModal()
    title.focus({preventScroll:true});dlg.scrollTop=0
    return true
  }
  return {has,show,play,atlas,link,leave,stage,peek,count,earned,feast,welcome,picnic,keep,warning}
})()
