/* village-status.js */
// A read-only page. Use the game's existing pupil, year and scoring rules.
// Viewing the book must never fill a daily slot, start a quest, or award a star.
window.VillageStatus=(()=>{
  'use strict'
  const label=()=>T('My Status','我的狀態')
  const pointsLabel=()=>T('Village points','村莊積分')
  const starsLabel=()=>T('Lesson stars','課堂星星')
  const badgeLabel=()=>T('Badges','徽章')
  const dragonLabel=()=>T('Dragons','元素龍')
  const A=VillageMythArt
  const count=n=>Number.isSafeInteger(n)&&n>0?n:0
  const gradeLabel=y=>T('P'+y,'小'+'一二三四五六'[y-1])
  const sectionTitles=()=>[T('Village','村莊'),dragonLabel(),T('Prizes','收藏'),T('At home','在家玩')]
  const allLabel=()=>T('All grades','所有年級')
  const allPoints=()=>Math.max(count(state.growing63?.best),count(wins74())+count(starCount))
  function summary(){
    const n=allPoints()
    return grade()+' · '+T(n+(n===1?' village point':' village points'),n+' 村莊積分')
  }
  function garden(y=year){
    const d=state.gardens180?.[y]
    const pick=x=>x===0||x===1
    const step=d?.step,water=d?.water
    const valid=!d||typeof d==='object'&&!Array.isArray(d)&&Number.isInteger(step)&&step>=0&&step<=3&&
      (pick(d.flower)||!step&&d.flower==null)&&(!water||typeof water==='object'&&!Array.isArray(water)&&
      Number.isInteger(water.done)&&water.done>=0&&water.done<=2&&
      (pick(water.first)||!water.done&&water.first==null))
    const n=valid&&step?step+(step===3?(water?.done||0):0):0
    const choice=valid&&pick(d?.flower)?d.flower:-1
    const info=!valid?T('Cannot read this garden save','未能讀取花園進度'):
      n===5?T('Read Owl’s story','讀貓頭鷹的故事'):
      n>=3?T('Water the gardens','為花園澆水')+' · '+(n-3)+'/2':
      choice===-1?T('Choose flowers for Owl','為貓頭鷹選花'):
      T(['Count the flowerpots','Deliver to the library','Take the rest to school'],['數數花盆','把花送到圖書館','把餘下的花送到學校'])[n]
    return {n,valid,choice,info}
  }
  function gardenIcon(colour){
    line(0,8,0,-7,'#28743e',3)
    oval(-5,2,6,3,'#55a74d','#226645',1.4,.49)
    oval(6,2,6,3,'#8ccb56','#226645',1.4,-.49)
    path('M-10 9H10L7 19H-7Z','#e78d47','#753622',1.8)
    rect(-12,7,24,5,2,'#ffb360','#753622',1.6)
    for(let i=0;i<6;i++)at(0,-10,1,()=>{
      g.rotate(i*Math.PI/3)
      oval(0,-6.9,4.3,4.7,colour===1?'#ff97be':'#ffcd52','#92412a',1.3)
    })
    oval(0,-10,4.7,4.7,'#fffbc6','#92412a',1.4)
  }
  const gardenName=()=>T('Reading gardens','閱讀花園')
  function read(){
    const book=state.rainbow?.[year]||{}
    const day=book.library13?.today
    const today=date13()
    const ids=day?.date===today&&Array.isArray(day.ids)&&day.ids.length===3
      ?new Set(day.ids.filter(i=>Number.isInteger(i)&&i>=0&&i<games11().length)):new Set()
    const daily=ids.size===3&&Array.isArray(day?.done)?new Set(day.done.filter(i=>ids.has(i))).size:0
    const rooms=Array.from({length:5},(_,i)=>{
      const n=book.dream35?.[i]
      return Number.isInteger(n)&&n>=0&&n<16?[1,2,4,8].filter(bit=>n&bit).length:0
    })
    const night=book.night157
    const medals=VillageHome.awards()
    const available=!!(!offline&&closet?.available)
    const dragons=Array.from({length:5},(_,i)=>VillageMyth.record(i))
    const validTable=VillageParty.valid(night?.table)
    return {year,buddy,today,daily,garden:garden(),rooms,roomTasks:rooms.reduce((a,b)=>a+b,0),
      trophies:rooms.filter(n=>n===4).length,lanterns:VillageNight.count(night),
      guests:validTable?night.table.count:0,hasTable:!!validTable,
      jars:[0,1,2].filter(i=>won.has(i)).length,dragons,stones:dragons.filter(v=>v.stoneYear).length,
      points:allPoints(),wins:count(wins74()),stars:available?count(starCount):null,
      lessons:available?count(yearTotals[year-1]):null,lessonCount:jobs[year-1].length,
      badges:medals.list.length,lessonBadges:!offline&&medals.available?medals.list.length-medals.villageCount:null,
      villageBadges:medals.villageCount,local:!saved||dragons.some(d=>d.local)}
  }
  function emblem(){
    const edge='#6b3725'
    rect(-21,-23,42,46,5,'#b96136',edge,2)
    rect(-20,-21,39,42,4,'#ffe2a9',edge,1.5)
    rect(-22,-24,39,42,4,grad(-24,42,'#30a9a3','#096762'),edge,2)
    rect(-16,-19,27,32,2,null,'#ffe5a1',1.5)
    line(-13,-24,-13,18,'#174d51',1.5)
    path('M4 18V28L8 25L12 28V18Z','#e86b4e',edge,1.5)
    star(-1,-3,11,'#ffda60');A.spark(10,-14,.57)
  }
  function medal(){
    path('M-14 -20H-5L6 -1H-4Z','#cc5342','#91452f',1.5)
    path('M13 -20H4L-6 -1H5Z','#39a596','#155d51',1.5)
    oval(0,6,14,14,grad(-7,27,'#fff2ae','#f6a624'),'#753c22',2)
    star(0,6,10,'#ab5717');A.spark(12,-3,.65)
  }
  function symbol(key,i=0){
    if(typeof key==='function')return at(0,0,.83,key)
    if(key==='honey')return at(0,0,1.08,VillageTrail.icons.honey)
    if(key==='garden')return gardenIcon(i)
    if(key==='room')return at(0,20,.252,A.cottage)
    if(key==='night')return VillageJobs.lantern(0,0,.76,'#ee6042',true)
    if(key==='stone')return at(0,0,.71,()=>A.stone(i))
    if(key==='badge')return medal()
    if(key==='star'){
      star(0,0,22,'#95552a');star(0,0,18,'#ffcf49');star(0,0,11,'#ffec8b')
      return
    }
    if(key==='lessons')return at(0,1,1,VillageTrail.icons.books)
    if(key==='daily'){
      for(let j=0;j<8;j++)at(0,0,1,()=>{g.rotate(j*Math.PI/4);line(0,14,0,20,'#bf5e20',3.2)})
      oval(0,0,12,12,grad(-11,22,'#ffe581','#ffac37'),'#a65e26',2)
      oval(-4,-1,1.4,2,'#653420');oval(4,-1,1.4,2,'#653420')
      path('M-3 4Q0 7 3 4',null,'#653420',1.5)
      return
    }
    if(key==='points'){
      oval(0,15,18,5,'#f2b351','#6e3927',1.7)
      path('M0 14Q3 0 -3 -12',null,'#15684d',3.4)
      path('M-1 0Q-19 1 -19 -16Q-3 -18 -1 0Z','#69c969','#17563a',1.8)
      path('M1 5Q18 7 18 -11Q1 -10 1 5Z','#4ba968','#17563a',1.8)
      A.spark(8,-13,.77,'#fff19b')
      return
    }
    emblem()
  }
  const icon=(box,key,choice=0)=>art(box,48,48,()=>at(24,24,.96,()=>symbol(key,choice)))
  function portrait(root,s){
    const banner=el('div',root);banner.className='vsBanner188'
    const person=el('div',banner);person.className='vsPortrait188'
    art(person,116,112,()=>VillageTrail.preserveSeed(()=>{
      oval(58,56,52,52,grad(4,104,'#fff6c8','#ffc475'),'#fffddc',3)
      oval(58,95,32,6,'#94593360')
      at(58,94,.835,()=>bear(0,0,0,1,true,buddy))
      A.spark(14,25,.83);A.spark(99,69,.8)
    }))
    const identity=el('div',banner);identity.className='vsName188'
    el('strong',identity,nameOf(buddy))
    el('span',identity,grade())
    const pass=button('',()=>{
      const tab=active
      VillagePostcards.open(()=>open(tab,'pointBook188'),label)
    },banner)
    pass.id='pointBook188'
    const data=el('span',pass);data.className='vsFigures188'
    function stat(id,title,n,pic,tip){
      const cell=el('span',data);cell.className='vsValue188';cell.dataset.figure188=id
      icon(cell,pic)
      el('span',cell,title)
      const value=el('strong',cell,n===null?T('Unavailable','未能讀取'):String(n))
      if(tip)value.title=tip
    }
    stat('points',pointsLabel(),s.points,'points',allLabel())
    if(s.stars!==null)stat('stars',starsLabel(),s.stars,'star',allLabel())
    else stat('badges',T('Village badges','村莊徽章'),s.villageBadges,'badge',allLabel())
    const cards=el('span',pass);cards.className='vsPost188'
    el('span',cards,VillagePostcards.title())
    el('b',cards,VillagePostcards.number(s.points)+'/12 ›')
    const language=button(T('中文','English'),()=>{
      zh=!zh;ui();open(active,'language188')
    },banner)
    language.lang=zh?'en':'zh-Hant';language.id='language188'
    el('small',banner,T('Totals for all grades and buddies','各年級和伙伴的總計')).className='vsTotal188'
  }
  function heading(box,left,right){
    const h=el('div',box);h.className='vsSubtitle188'
    el('h3',h,left)
    if(right)el('span',h,right)
  }
  // Invoke the regular game activity only after the pupil explicitly chooses it.
  function visit(fn,page=active){
    fn()
    if(dlg.open)VillageHome.frame('activity188',()=>open(page),label)
  }
  function boxProgress(container,id,pic,title,info,n,max,go){
    const box=go?button('',go,container):el('div',container)
    box.className='vsTrail188'
    box.dataset.stat188=id
    const bg=el('span',box);bg.className='vsRound188'
    icon(bg,pic)
    const body=el('span',box);body.className='vsInfo188'
    const top=el('span',body)
    el('strong',top,title)
    const f=el('b',top,n+'/'+max)
    if(n===max)f.textContent='✓ '+f.textContent
    const track=el('span',body);track.className='vsTrack188';track.ariaHidden='true'
    el('span',track).style.width=Math.min(n/max,1)*100+'%'
    el('small',body,info)
    if(go)el('span',box,'›').ariaHidden='true'
    return box
  }
  function adventures(box,s){
    heading(box,T('My adventures','我的冒險')+' · '+grade(),T('This grade','這個年級'))
    const list=el('div',box);list.className='vsList188'
    const first=[0,1,2].find(i=>!won.has(i))
    boxProgress(list,'daily','daily',T('Today’s adventures','今天的冒險'),
      s.daily===3?T('All three solved!','三項都完成了！'):T('Choose a puzzle','選一道題目'),
      s.daily,3,()=>visit(()=>today13()))
    boxProgress(list,'jars','honey',T('Honey Trail','蜂蜜小徑'),
      first===undefined?T('All jars found. Picnic time!','集齊蜂蜜，去野餐吧！'):T('Next jar · ','下一罐 · ')+places[first].name[+zh],
      s.jars,3,()=>visit(()=>openCard(first??-2)))
    const phoenix=VillagePhoenix,flights=phoenix.statsFor()
    const revisit=()=>open(0,'flightStatus189')
    boxProgress(list,'phoenix',()=>at(0,0,.225,()=>PhoenixArt.bird(phoenix.visitor(),.4)),
      phoenix.title(),flights.info,flights.n,7,
      ()=>phoenix.flights({fn:revisit,label},revisit,label,year,false)).id='flightStatus189'
    boxProgress(list,'lanterns','night',T('Lantern Night','花燈之夜'),
      s.lanterns===6?T('Feast seats · ','晚宴座位 · ')+s.guests+'/10':T('Light a lantern in each place','在每個地點點亮一盞花燈'),
      s.lanterns,6,()=>visit(()=>VillageNight.show()))
    boxProgress(list,'rooms','room',title35(),
      T('Room trophies · ','房間獎盃 · ')+s.trophies+'/5',s.roomTasks,20,()=>visit(()=>room(true)))
    const flowers=boxProgress(list,'garden',()=>gardenIcon(s.garden.choice),gardenName(),s.garden.info,
      s.garden.n,5,s.garden.valid?()=>VillageTrail.reading(()=>open(0,'garden188'),label,garden().n):null)
    flowers.id='garden188'
    if(s.lessons!==null&&s.lessonCount)boxProgress(list,'lessons','lessons',T('Lessons finished','已完成課堂'),
       T('See my learning journal','看看我的學習紀錄'),s.lessons,s.lessonCount,()=>visit(()=>report11()))
    if(!s.daily)el('p',box,T('Today’s three puzzles change at midnight in Hong Kong.','每日三項冒險按香港時間凌晨十二時更新。')).className='vsTip188'
  }
  function dragons(box,s){
    heading(box,grade()+' · '+VillageHome.myth(),T('This grade','這個年級'))
    VillagePhoenix.skyLink(box,'d',()=>open(1),label)
    const intro=el('p',box,T('Every solved puzzle lights a lantern. Only first answers count for your score.','答對就能點亮花燈。分數只計每題第一次作答。'))
    intro.className='vsTip188'
    const list=el('div',box);list.className='vsList188 vDragons188'
    for(const d of s.dragons){
      const i=d.i
      const b=button('',()=>VillageMyth.hall(i,()=>open(1),label),list)
      b.dataset.visit188=i
      b.className='vsVisit188'
      b.style.setProperty('--theme',A.colours[i][0])
      const dragon=el('span',b);dragon.className='vsRound188'
      art(dragon,68,64,()=>at(34,34,.328,()=>A.dragon(i,0,!!d.stoneYear)))
      const info=el('span',b);info.className='vsInfo188'
      const top=el('span',info)
      el('strong',top,VillageMyth.name(i))
      el('b',top,d.lit+'/10').ariaLabel=T('Lanterns lit ','已點亮花燈 ')+d.lit+'/10'
      const lights=el('span',info);lights.className='vsLights188';lights.ariaHidden='true'
      for(let j=0;j<10;j++)el('i',lights).className=j<d.lit?'light188':''
      const score=d.started?T('First try ','一次答對 ')+d.score+'/10':''
      const best=d.finished||d.best?T('Best ','最佳 ')+d.best+'/10':''
      const seek=d.finished?T('Review','重溫'):d.ended?T('Restart from Q1','從第 1 題重來'):d.started?T('Resume','繼續'):T('Meet this dragon','去見元素龍')
      el('small',info,[score,best,seek].filter(Boolean).join(' · '))
      el('span',b,'›').ariaHidden='true'
    }
  }
  function collection(box,s){
    heading(box,T('My treasures','我的珍藏'),allLabel())
    const launch=()=>VillageHome.display(undefined,()=>open(2),label)
    VillagePhoenix.skyTreasures(box,()=>open(2),label)
    VillagePhoenix.shelf(box,i=>VillagePhoenix.gallery(i,{fn:()=>open(2),label},()=>open(2),label),true)
    const gems=button('',launch,box);gems.className='vsCabinet188';gems.id='cabinet188'
    const top=el('span',gems);top.className='vsCabinetTop188'
    el('strong',top,T('Dragon stones','元素龍寶石'))
    el('b',top,s.stones+'/5 ›')
    const row=el('span',gems);row.className='vsCabinetStones188'
    for(const d of s.dragons){
      const item=el('span',row)
      art(item,56,62,()=>at(28,31,.92,()=>A.stone(d.i,!d.stoneYear)))
      el('small',item,d.stoneYear?'✓ '+gradeLabel(d.stoneYear):VillageMyth.short(d.i))
      item.ariaLabel=VillageMyth.stone(d.i)+' · '+(d.stoneYear?T('Earned in ','獲得於')+gradeLabel(d.stoneYear):T('Not yet earned','尚未獲得'))
    }
    const brief=el('p',box,T('Score at least 9/10 to earn a stone. Keep your stones across grades.','每輪答對至少 9 題，即可獲得寶石。轉換年級仍保留寶石。'))
    brief.className='vsTip188'
    const badges=button('',launch,box);badges.className='vsTrail188';badges.id='badges188'
    const round=el('span',badges);round.className='vsRound188';icon(round,'badge')
    const info=el('span',badges);info.className='vsInfo188'
    const line=el('span',info)
    el('strong',line,s.lessonBadges===null?T('Village badges','村莊徽章'):badgeLabel())
    el('b',line,String(s.lessonBadges===null?s.villageBadges:s.badges))
    el('small',info,s.lessonBadges===null?T('Open my Treasure Room','打開我的寶藏室'):
      T('Village ','村莊 ')+s.villageBadges+T(' · Lessons ',' · 課堂 ')+s.lessonBadges)
    el('span',badges,'›').ariaHidden='true'
    if(s.garden.n===5){
      const earned=button('',()=>VillageTrail.reading(()=>open(2,'bookmark188'),label,garden().n),box)
      earned.className='vsTrail188';earned.id='bookmark188'
      const r=el('span',earned);r.className='vsRound188';icon(r,'garden',s.garden.choice)
      const page=el('span',earned);page.className='vsInfo188'
      el('strong',page,T('Owl’s bookmark','貓頭鷹的書籤'))
      el('small',page,grade()+' · '+(state.gardens180[year].water.first===1?
        T('The smallest bell','最小的鐘'):T('The missing page','不見了的一頁')))
      el('span',earned,'›').ariaHidden='true'
    }
    VillageCharms.card(box)
    window.VillageGames?.card(box)
    window.VillagePlaydate?.card(box)
    const details=el('details',box);details.className='vsPoints188'
    el('summary',details,T('How do I earn points?','怎樣得到積分？'))
    el('p',details,T('Earn stars in lessons and solve Rainbow puzzles. Your village keeps its highest total.','上課賺星星，完成彩虹謎題。村莊會保留最高總分。'))
    el('p',details,T('Rainbow puzzles solved · ','答對的彩虹謎題 · ')+s.wins)
    if(s.stars!==null)el('p',details,starsLabel()+' · '+s.stars)
    if(s.stars===null||s.lessonBadges===null)el('p',details,offline?T('This copy has separate saves. School records stay in the online game.','這個版本有獨立存檔，課堂紀錄保留在網上版。'):T('Some lesson records are unavailable right now.','暫時未能讀取部分課堂紀錄。'))
  }
  // A saved game can be at any size. Resume a paused board before suggesting
  // a new one. Each picture counts once per game, including on a replay.
  function playRecord(){
    const V=VillageVisits,R=VillagePuzzles,M=VillageMake,S=VillageStudio
    const games=R.get(),data=V.get(),guest=V.guest(),book=M.read()
    const friends=Array.from({length:10},(_,n)=>n).filter(V.guestId)
    const guess=kind=>{
      const open=i=>kind==='tea'?data.plates[V.party(i)]||V.tray(i,V.first(year,5,data),data):data.seeks[i]
      const who=V.guestId(guest)?guest:friends.find(open)??friends.find(i=>!data.guests[i]?.[kind])??friends[0]
      return {who,paused:open(who),here:guest===who,won:!!data.guests[who]?.[kind]}
    }
    const photos=Object.values(data.guests).reduce((n,o)=>n+Number(!!o.search)+Number(!!o.tea),0)
    const artPages=S.sceneKeys.filter(code=>book.pages[code]?.length)
    const hidden=friends.filter(i=>data.guests[i]?.search).length
    const boards=Object.keys(games.books).map(n=>R.props(+n))
    const puzzles=[0,1].map(game=>{
      const entries=boards.filter(p=>p.game===game)
      const played=new Set(entries.filter(p=>games.books[p.id].won).map(p=>p.code))
      const partial=entries.filter(p=>games.books[p.id].round)
      const first=partial.find(p=>p.id===games.recent[year])||partial[0]
      const selected=S.read().picture
      const code=first?.code||(!played.has(selected)?selected:S.sceneKeys.find(v=>!played.has(v)))||selected
      const size=R.sizeFor(year)
      const p=first||R.props(R.slot(code,game,size))
      return {p,n:played.size,round:games.books[p.id]?.round||null}
    })
    return {tea:guess('tea'),search:guess('search'),photos,hidden,artPages,last:book.last,
      meals:V.completed(year,data),puzzles,local:V.temporary()||V.thisPage()||VillageDetective.temporary()||M.temporary()||R.temporary()||S.sessionOnly()}
  }
  function atHome(box){
    const L=VillagePlaydate,D=VillageTable,R=VillagePuzzles,G=VillageGames,M=VillageMake,S=VillageStudio
    const s=playRecord(),{tea,search}=s
    heading(box,T(nameOf(buddy)+'’s home',nameOf(buddy)+'的家'),T('Games and art','遊戲與圖畫'))
    const back=key=>()=>open(3,'stat-'+key+'188')
    function play(key,draw,title,info,n,max,fn){
      const b=boxProgress(box,key,draw,title,info,n,max,()=>fn(back(key)))
      b.id='stat-'+key+'188'
    }
    function start(choice,kind,returnTo){
      const id=choice.who
      if(id!==VillageVisits.guest())L.choose(id,returnTo,label,kind)
      else if(kind==='tea')VillageSnacks.open(id,returnTo,label)
      else VillageSeek.open(id,returnTo,label)
    }
    const share=tea.paused?T('Resume tray '+(tea.paused.id+1),'繼續第'+(tea.paused.id+1)+'盤'):s.meals===6?T('All trays shared!','全部分好了！'):T('Share a tray','分茶點')
    const prompt=entry=>entry.here?nameOf(entry.who):T('Invite '+nameOf(entry.who),'邀請'+nameOf(entry.who))
    play('kitchen',()=>D.food(1,0,0,40),grade()+' · '+L.snackLabel(),prompt(tea)+' · '+share,s.meals,6,b=>start(tea,'tea',b))
    const focus=search.paused?T('Found '+search.paused.found+'/3','已找到 '+search.paused.found+'/3 次'):search.won?T('Found! Play again','找到了！再玩一次'):T('Find me three times','找我三次')
    play('peek',D.search,L.peekLabel(),prompt(search)+' · '+focus,s.hidden,9,b=>start(search,'search',b))
    play('photos',D.album,L.shelfTitle(),T('Two photos with each friend','每位朋友都有兩張合照'),s.photos,18,b=>L.album(b,label))
    const code=s.artPages.includes(s.last)?s.last:s.artPages[0]
    play('art',VillageStamps.stickerIcon,M.title(),code?T('Edit · ','編輯・')+S.nameFor(code):T('Add stickers to a picture','給圖畫加上貼紙'),s.artPages.length,5,b=>M.open(code,b,label))
    heading(box,G.label(),T('All buddies','所有伙伴'))
    for(const {p,n,round} of s.puzzles){
      const info=round?T('Resume · ','繼續・')+S.nameFor(p.code)+' · '+G.totalText(p,R.score(p,round)):
        n===5?T('All five pictures finished!','五幅圖都完成了！'):T('Next picture · ','下一幅・')+S.nameFor(p.code)
      play('board'+p.game,p.game?G.cards:G.pieces,G.names()[p.game],info,n,5,b=>G.open(p.code,b,label,p))
    }
    const spy=VillageDetective.progress()
    play('spy',VillageDetective.icon,VillageDetective.title(),spy.info,spy.n,36,b=>VillageDetective.open(spy.card,()=>b(),label))
    el('p',box,T('Finish a game of hide and seek with each friend. For picture puzzles, one size is enough to count each picture.','和每位朋友完成一次捉迷藏。玩圖片遊戲時，每幅圖完成一種大小便算一次。')).className='vsTip188'
    if(s.local)VillageHome.message(box,S.warning())
  }
  let active=0,clean=null
  function release(){clean?.();clean=null}
  function open(tab=0,focusId){
    const h=VillageHome
    const root=h.page(label(),'status',h.resume,h.label)
    root.classList.add('vsPage188')
    const head=el('div',root);head.className='vsFront188'
    const area=el('div',root);area.className='vsBody188'
    const tabs=el('div',area);tabs.className='vsTabs188'
    tabs.role='group';tabs.ariaLabel=label()
    const pane=el('section',area);pane.className='vsPanel188';pane.id='statusPanel188'
    const buttons=sectionTitles().map((name,i)=>{
      const b=button(name,()=>select(i),tabs)
      b.dataset.tab188=i;b.setAttribute('aria-controls',pane.id);b.id='statusTab188-'+i
      return b
    })
    const back=button(T('Back to My Home','返回我的家'),h.resume,root)
    back.className='vPlain187';back.id='goHome188'
    function select(i,s=read()){
      active=[0,1,2,3].includes(i)?i:0
      buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',active===j))
      pane.setAttribute('aria-labelledby',buttons[active].id)
      pane.replaceChildren()
      ;[adventures,dragons,collection,atHome][active](pane,s)
      VillagePin.mark(root,active)
    }
    function refresh(){
      const target=document.activeElement
      const id=target?.id
      const prev=target?.dataset?.stat188
      const visit=target?.dataset?.visit188
      const expanded=!!pane.querySelector('details[open]')
      const top=dlg.scrollTop
      head.replaceChildren()
      const s=read()
      portrait(head,s)
      const tools=el('div',head);tools.className='vsTools188'
      VillageProgress.attach(tools,()=>active)
      VillagePin.attach(tools,()=>active)
      if(s.local)h.message(head,T('Keep this page open. Some progress is saved here only.','請保持此頁開啟。部分進度只能保留在此頁。'))
      select(active,s)
      if(expanded&&pane.querySelector('details'))pane.querySelector('details').open=true
      if(target&&!target.isConnected){
        const next=id?document.getElementById(id):prev?pane.querySelector('[data-stat188="'+prev+'"]'):visit?pane.querySelector('[data-visit188="'+visit+'"]'):pane.querySelector('summary')
        ;(next||buttons[active]).focus({preventScroll:true})
      }
      dlg.scrollTop=top
    }
    active=tab
    refresh()
    if(focusId){
      const prior=document.getElementById(focusId)
      prior?.focus({preventScroll:true})
      prior?.scrollIntoView({block:'nearest',behavior:'instant'})
    }
    const changed=e=>{
      if(!e.key||e.key===window.VillageVisits?.own()||e.key===key+'.home188.detective'||e.key===key+'.home188.puzzles'||e.key===key+'.home188.'+buddy+'.album'||e.key===key+'.home188.'+buddy||e.key?.startsWith(key+'.myth187.')||e.key?.includes(key+'.phoenix189.')||e.key===closet?.key||e.key?.includes('mathquiz-badges-'))refresh()
    }
    let timer
    function schedule(){
      clearTimeout(timer)
      const day=86400000
      timer=setTimeout(()=>{if(root.isConnected){refresh();schedule()}},day-(Date.now()+28800000)%day+400)
    }
    schedule()
    const visible=()=>{if(!document.hidden&&root.isConnected)refresh()}
    window.addEventListener('storage',changed)
    document.addEventListener('visibilitychange',visible)
    clean=()=>{
      clearTimeout(timer)
      window.removeEventListener('storage',changed)
      document.removeEventListener('visibilitychange',visible)
    }
  }
  return {label,summary,open,read,sectionTitles,playRecord,release,emblem,symbol,garden,gardenName,allPoints}
})()

;
/* village-studio.js */
// The rug is a play space. Hotspots are real buttons above a painted scene.
// The original map, outfits, treasures and pupil records remain the source of truth.
window.VillageStudio=(()=>{
  'use strict'
  const A=VillageMythArt
  const src=document.currentScript?.src||''
  const version=src?new URL(src).searchParams.get('v'):''
  const roomImages=[['sunroom','moonroom'],['seaside','beacon'],['snow','aurora']]
  const illustrations=[...roomImages.flat(),'paintings','falls','kitchen','postone','posttwo','postthree']
  const inRange=(index,max)=>Number.isInteger(index)&&index>=0&&index<max?index:0
  const backgroundName=st=>roomImages[inRange(st?.style,roomImages.length)][st?.night===true?1:0]
  const pictures=new Map(),requests=new Map()
  const memory=new Map(),unsaved=new Set()
  const own=id=>key+'.home188.'+id
  const available=id=>Number.isInteger(id)&&id>=0&&id<10
  const asText=(key,max)=>typeof key==='string'&&key.length<=max&&/^[a-z]+[0-9]*$/.test(key)?key:null
  function safeCopy(data,owner=buddy){
    const item=data?.v===1?data:{}
    const scene=asText(item.picture,18)
    const post=window.VillagePostcards?.validate(item.post)
    const portrait=window.VillagePortrait?.clean(item.portrait,owner)
    const phoenixShot=window.VillagePhoenix?.cleanShot(item.phoenixShot)
    // Only remember which version of an illustration a buddy chose. Tile
    // positions and prizes stay in their existing, shared puzzle record.
    const puzzleArt={}
    for(const code of sceneKeys){
      const id=item.puzzleArt?.[code]
      if(id===0||id===1||id===2||id===3&&portrait?.code===code)puzzleArt[code]=id
    }
    const pin=window.VillagePin?.valid(item.pin)?item.pin:null
    return {...(phoenixShot?{phoenixShot}:{}),...(item.quiet===true?{quiet:true}:{}),...(portrait?{portrait}:{}),...(pin?{pin}:{}),...(post?{post}:{}),...(Object.keys(puzzleArt).length?{puzzleArt}:{}),v:1,night:item.night===true,style:inRange(item.style,roomImages.length),trim:inRange(item.trim,4),picture:sceneKeys.includes(scene)?scene:'falls',
      frame:sceneKeys.includes(scene)&&Array.isArray(item.frame)?VillageMake.clean(item.frame):[]}
  }
  function read(id=buddy){
    const k=own(id)
    if(!unsaved.has(k)){
      try{
        const raw=localStorage.getItem(k)
        if(raw===null){memory.delete(k);return safeCopy(null,id)}
        if(raw.length>32768)throw Error()
        const stored=JSON.parse(raw)
        if(stored?.v!==1)throw Error()
        const data=safeCopy(stored,id)
        memory.set(k,data)
        return {...data}
      }catch{unsaved.add(k)}
    }
    return safeCopy(memory.get(k),id)
  }
  function change(patch,id=buddy){
    if(!available(id)||document.getElementById('changed16'))return false
    const k=own(id)
    // A portrait covers, but never erases, the previous wall picture.
    const hide='picture' in patch||'post' in patch
    const freshWall=hide||'portrait' in patch
    const next=safeCopy({...read(id),...(freshWall?{phoenixShot:null}:{}),...(hide?{portrait:null}:{}),...('picture' in patch?{post:null}:{}),...patch},id)
    memory.set(k,next)
    if(unsaved.has(k))return false
    try{localStorage.setItem(k,JSON.stringify(next));return true}
    catch{unsaved.add(k);return false}
  }
  const sessionOnly=()=>unsaved.has(own(buddy))
  const warning=()=>T('Keep this page open. Changes can only stay here for now.','請保持此頁開啟。更改暫時只能留在這一頁。')
  function request(name){
    if(!illustrations.includes(name))return Promise.reject(Error('Unknown artwork'))
    if(pictures.has(name))return Promise.resolve(pictures.get(name))
    if(requests.has(name))return requests.get(name)
    // A dropped connection may never send an error for a script. Let pupils
    // retry individual illustrations without leaving the room or losing a turn.
    const ready=new Promise((yes,no)=>{
      let script,img,done=false
      const timer=setTimeout(()=>end(Error('This picture took too long')),12000)
      function end(error){
        if(done)return
        done=true
        clearTimeout(timer)
        if(script){script.onload=script.onerror=null;script.remove()}
        if(img)img.onload=img.onerror=null
        if(error){no(error);return}
        pictures.set(name,img)
        yes(img)
      }
      function decode(){
        if(done)return
        const url=window.VillageIllustrations?.[name]
        if(typeof url!=='string'||!url.startsWith('data:image/webp;base64,')){
          end(Error('Missing room picture'));return
        }
        img=new Image()
        img.decoding='async'
        img.onload=()=>end(img.naturalWidth&&img.naturalHeight?null:Error('Empty picture'))
        img.onerror=()=>{
          if(src&&version&&window.VillageIllustrations?.[name]===url){
            try{delete window.VillageIllustrations[name]}catch{}
          }
          end(Error('Cannot decode the room picture'))
        }
        img.src=url
      }
      if(window.VillageIllustrations?.[name]?.startsWith?.('data:image/webp;base64,')){decode();return}
      if(!src||!version){end(Error('Missing room picture'));return}
      script=document.createElement('script')
      script.src=new URL('village-'+name+'.js?v='+encodeURIComponent(version),src).href
      script.async=true
      script.onload=decode
      script.onerror=()=>end(Error('Cannot reach the room picture'))
      document.head.append(script)
    }).finally(()=>requests.delete(name))
    requests.set(name,ready)
    return ready
  }
  const image=name=>pictures.get(name)
  const invited=()=>{
    if(window.VillageVisits?.thisPage())return VillageVisits.guest()
    const id=state.homes10?.[buddy]?.guest
    return available(id)&&id!==buddy?id:-1
  }
  const artwork=name=>name==='falls'?'falls':'paintings'
  const picturesName=()=>T('Picture book','圖畫冊')
  const sceneKeys=['falls','harbour','hill','reef','camp']
  const sceneNames=()=>T(['Waterfall walk','Sunset harbour','Windmill hill','Coral cove','Moonlight camp'],
                        ['瀑布小徑','日落海港','風車山丘','珊瑚海灣','月下露營'])
  const nameFor=code=>sceneNames()[Math.max(0,sceneKeys.indexOf(code))]
  function paper(canvas,w,h,draw){
    if(!canvas||!canvas.width||!canvas.height)return
    const oldG=g,oldPose=pose15
    const ctx=canvas.getContext('2d')
    if(!ctx)return
    ctx.save()
    try{
      g=ctx;pose15=-1
      g.setTransform(canvas.width/w,0,0,canvas.height/h,0,0)
      g.clearRect(0,0,w,h)
      g.lineJoin=g.lineCap='round'
      g.imageSmoothingQuality='high'
      VillageTrail.preserveSeed(draw)
    }finally{
      ctx.restore()
      g=oldG;pose15=oldPose
    }
  }
  // Reusing a canvas can change downsampling on some devices. A fresh raster for
  // each still image keeps snapshots consistent. Preserve the DOM node and focus.
  const shown=new WeakSet()
  function still(canvas,width,height,paint){
    const ctx=canvas.getContext('2d',{willReadFrequently:true})
    if(!ctx)return
    if(!shown.has(canvas)){
      paper(canvas,width,height,paint);shown.add(canvas)
      return
    }
    const layer=document.createElement('canvas')
    layer.width=canvas.width;layer.height=canvas.height
    layer.getContext('2d',{willReadFrequently:true})
    try{
      paper(layer,width,height,paint)
      ctx.clearRect(0,0,canvas.width,canvas.height)
      ctx.drawImage(layer,0,0)
    }finally{layer.width=layer.height=1}
  }
  function sheet(parent,width,height,k=3){
    const c=el('canvas',parent)
    c.width=width*k;c.height=height*k
    c.ariaHidden='true'
    return c
  }
  // Paint just one 3:2 landscape from the original illustrated sheet.
  function paintScene(code,x,y,w,h){
    const img=image(artwork(code))
    const scene=sceneKeys.indexOf(code)-1
    if(!img||scene<0&&code!=='falls'){
      rect(x,y,w,h,0,grad(y,h,'#7ad4d6','#fff4c5','#76b771'))
      return false
    }
    if(scene<0){
      g.drawImage(img,x,y,w,h)
    }else{
      const fw=img.naturalWidth/2,fh=img.naturalHeight/2
      g.drawImage(img,scene%2*fw+3,Math.floor(scene/2)*fh+3,fw-6,fh-6,x,y,w,h)
    }
    return true
  }
  const wallArt=st=>VillagePhoenix.onWall(st)?'':st.portrait?artwork(st.portrait.code):st.post?VillagePostcards.sheet(st.post.card):st.picture==='falls'&&!st.frame?.length?'':artwork(st.picture)
  const wallName=st=>VillagePhoenix.onWall(st)?VillagePhoenix.wallTitle(st):st.portrait?VillagePortrait.label()+' · '+VillagePortrait.who(st.portrait):st.post?VillagePostcards.name(st.post.card):st.frame?.length?T('My artwork','我的作品'):nameFor(st.picture)
  const sameWall=(a,b)=>JSON.stringify(a.phoenixShot)===JSON.stringify(b.phoenixShot)&&a.picture===b.picture&&JSON.stringify(a.frame)===JSON.stringify(b.frame)&&JSON.stringify(a.post)===JSON.stringify(b.post)&&JSON.stringify(a.portrait)===JSON.stringify(b.portrait)
  function framePicture(st){
    const shot=VillagePhoenix.onWall(st)
    if(!shot&&!wallArt(st))return
    if(!shot&&!image(wallArt(st))){
      at(305,77,1.05,frameIcon)
      return
    }
    // Clip to the bevel of the existing painting and leave the wood visible.
    g.save()
    try{
      g.clip(new Path2D('M279.6 60.1L331.6 56.9L331.6 95.7L279.6 95.1Z'))
      if(shot||st.portrait||st.post){
        g.save();g.translate(279,56);g.scale(53.5/360,40/240)
        if(shot)VillagePhoenix.wallPicture(st)
        else if(st.portrait)VillagePortrait.draw(st.portrait)
        else VillagePostcards.draw(st.post.card,st.post.pose)
        g.restore()
      }else paintScene(st.picture,279,56,53.5,40)
      if(!shot&&!st.portrait&&!st.post&&st.frame?.length){
        g.save();g.translate(280,59);g.scale(51/360,36/240)
        VillageMake.paint(st.frame)
        g.restore()
      }
      if(st.night)rect(279,56,54,41,0,'#ffa54215')
    }finally{g.restore()}
  }
  function jewels(stones){
    if(!stones?.some(Boolean))return
    rect(262,114,69,4,1.5,grad(114,4,'#d4883e','#883e20'),'#542f1b',.8)
    for(let i=0;i<5;i++)if(stones[i]){
      const x=269.5+i*13.5
      oval(x,114,6,.95,'#2e212569')
      at(x,108.3,.24,()=>A.stone(i))
      A.spark(x+3,105,.18)
    }
  }
  function buddyArt(id,x,y,k=1,pose=7,t=.95,d=0,pace=0){
    const old=pose15
    try{
      pose15=pose===6&&d===0?2:pose
      at(x,y,k,()=>{
        oval(0,1,34,6,'#29224029')
        bear(d,t*6.5,pace,t,pose===7,id)
        if(pose===2){
          path('M0 -22Q-11 -29 -22 -25L-21 -8Q-11 -10 0 -5Q11 -10 21 -8L22 -25Q11 -29 0 -22Z','#14756c','#613923',1.8)
          path('M0 -24Q-9 -31 -20 -28L-19 -10Q-11 -13 0 -7Q11 -13 19 -10L20 -28Q9 -31 0 -24Z','#fff7ce','#986338',.85)
          line(0,-24,0,-7,'#ac7741',1.2)
          for(let i=0;i<3;i++){
            line(5,-22+i*4,15,-23+i*4,'#a86c47',.85)
            line(-5,-22+i*4,-14,-23+i*4,'#a86c47',.85)
          }
        }
        if(pose===6&&d===0){
          at(0,-18,1,()=>{
            path('M0 13C-36 -11 -8 -22 0 -9C8 -22 36 -11 0 13Z','#ec575e','#853635',1.8)
            path('M-14 -7Q-11 -13 -6 -10',null,'#ffcdb5',2)
          })
        }
        if(pose===3)for(let j=0;j<3;j++){
          const zz=5+j
          at(24+7*j,-69-j*10+(lively()?1.5*Math.sin(t*3+j):0),1,()=>{
            path('M0 0H'+zz+'L0 '+zz+'H'+zz,null,'#304268',3.7)
            path('M0 0H'+zz+'L0 '+zz+'H'+zz,null,'#fff7c8',2.3)
          })
        }
      })
    }finally{pose15=old}
  }
  function baseScene(st,stones,fallback,glass=false){
    const img=image(backgroundName(st))
    if(img)g.drawImage(img,0,0,360,240)
    else if(fallback)fallback(st,stones)
    if(img){framePicture(st);jewels(stones);if(!glass)VillageWindow.show(st)}
    if(st.trim)window.VillageDecor?.hang(st.trim,st.night)
    VillageCharms.hungAt(77,29,1)
    VillagePhoenix.standCup()
  }
  function pals(guest,pose,t=1.12,phase=1){
    if(guest>=0){
      // The little bookshelf on the left must still be visible and tappable.
      const spread=pose===6?28:36
      buddyArt(guest,180+spread,198,.91,pose,t,pose===6?7:0)
      buddyArt(buddy,180-spread,207,.93,pose,t,pose===6?1:0)
    }else{
      const dir=pose===5&&phase<1?Math.floor(phase*8)%8:0
      buddyArt(buddy,180,198,1.23,pose===5?-1:pose,t,dir,pose===5?1:0)
    }
    if(pose===7)for(const s of [-1,1]){
      const x=guest>=0?180+s*85:180+s*64
      A.spark(x,(guest>=0?186:140)+6*Math.sin(t*3+s),.86,'#fff48f')
      A.spark(x+s*9,(guest>=0?177:131)+7*Math.sin(t*3+s),.52,'#fffeec')
    }
    if(pose===6&&guest>=0){
      at(180,44+1.6*Math.sin(t*4),.67,()=>path('M0 10C-28 -8 -6 -17 0 -6C6 -17 28 -8 0 10Z','#ff8887','#8f383c',1.9))
    }
  }
  // One short movement per action. Never change the map clock or the player's position.
  let live=null
  function release(){
    const stop=live;live=null
    stop?.()
  }
  function ownView(stop){release();live=stop}
  function heartbeat(view,paint,span=1700){
    let handle,deadline=0,started=0,last=-100,dead=false
    function still(){cancelAnimationFrame(handle);deadline=0;if(!dead&&view.isConnected)paint(1,1.12)}
    function draw(now){
      if(dead||!view.isConnected||document.hidden||!dlg.open)return
      if(!lively()||now>=deadline){still();return}
      if(now-last>1000/24){
        last=now
        paint((now-started)/span,(now-started)/1000+.21)
      }
      handle=requestAnimationFrame(draw)
    }
    function play(){
      cancelAnimationFrame(handle)
      if(!lively()||document.hidden){still();return}
      started=performance.now();deadline=started+span;last=-100
      draw(started)
    }
    function visibility(){if(document.hidden)cancelAnimationFrame(handle);else still()}
    function changes(){if(!lively())still()}
    motion187.addEventListener?.('change',changes)
    document.addEventListener('visibilitychange',visibility)
    function stop(){
      dead=true;cancelAnimationFrame(handle)
      motion187.removeEventListener?.('change',changes)
      document.removeEventListener('visibilitychange',visibility)
    }
    return {play,still,stop}
  }
  function camera(){
    rect(-18,-11,36,24,5,grad(-12,25,'#3a978e','#105552'),'#583421',2)
    rect(-10,-16,14,6,2,'#386865','#583421',1.7)
    rect(8,-15,6,4,1.3,'#ffbc52','#6a441f',1.5)
    oval(0,1,9,9,'#ffebb8','#593725',1.5)
    oval(0,1,6.4,6.4,grad(-5,12,'#54b9e8','#203c5c'),'#19344e',1.5)
    oval(-2,-1,2,2,'white');A.spark(16,-13,.68,'#ffd242')
  }
  function frameIcon(){
    rect(-22,-18,44,36,6,grad(-18,36,'#ffd26d','#a85521'),'#73391b',2.3)
    rect(-17,-13,34,26,3,grad(-13,26,'#52c9de','#fff4c5'),'#844723',1.8)
    oval(7,-5.5,4.3,4.3,'#fff8a3')
    path('M-16 5L-7 -5L1 4L5 1L16 8V12H-16Z','#408965')
    path('M-16 11Q-1 3 16 9V12H-16Z','#93c35a')
    A.spark(19,-16,.8,'#fffbc7')
  }
  // On the shortest screens the status button is visually above the room.
  // A pupil using Tab needs the very same order, including after rotation.
  let homeKey=null,observed=null
  function arrange(root,statusBox,stage,actions,note){
    const short=matchMedia('(max-width:544px) and (max-height:605px)')
    const order=()=>{
      if(!root.isConnected)return
      const next=short.matches?stage:actions
      if(statusBox.nextElementSibling===next)return
      const prior=document.activeElement,wasFocused=statusBox.contains(prior)
      root.insertBefore(statusBox,next)
      if(wasFocused)bring(prior)
    }
    function bring(b){
      if(!b?.isConnected||b.disabled||!b.getClientRects().length)return
      b.focus({preventScroll:true})
      const area=dlg.getBoundingClientRect(),rect=b.getBoundingClientRect()
      if(rect.top<area.top+8)dlg.scrollTop+=Math.floor(rect.top-area.top-8)
      else if(rect.bottom>area.bottom-8)dlg.scrollTop+=Math.ceil(rect.bottom-area.bottom+8)
    }
    if(observed!==dlg){
      observed=dlg
      dlg.addEventListener('close',()=>{homeKey=null})
    }
    order()
    short.addEventListener?.('change',order)
    const prior=homeKey
    homeKey=null
    // Only keyboard and switch activation. Ordinary touch reopens the room at
    // the top so a newly framed picture or outfit is immediately visible.
    root.addEventListener('click',event=>{
      const b=event.target.closest?.('button')
      const keyboard=event.detail===0&&b&&b===document.activeElement
      if(!keyboard||!b.id||['tapWindow188','tapPal188','clue188','homeLang188'].includes(b.id)){
        homeKey=null;return
      }
      homeKey={id:b.id,buddy}
    },true)
    if(!note&&prior?.buddy===buddy)bring(root.querySelector('#'+prior.id))
    return ()=>short.removeEventListener?.('change',order)
  }
  function paintHome(options){
    const {root,note,stones,medals,artButton,cupboard,chest,dress,frame,resume}=options
    const H=VillageHome
    root.classList.add('vhHome188')
    const stage=el('div',root);stage.className='vhStage188'
    const welcome=el('div',stage);welcome.className='vhWelcome188'
    const who=el('div',welcome)
    const greeting=el('strong',who)
    el('span',greeting,T('Welcome home, ','歡迎回家，')).className='vdHello188'
    el('span',greeting,T('Hi, ','你好，')).className='vdHi188'
    greeting.append(nameOf(buddy))
    el('span',greeting,T('!','！')).className='vdBang188'
    el('b',who,grade())
    window.VillageDecor?.add(welcome)
    const language=button(T('中文','English'),()=>{
      zh=!zh;ui();H.open();$('#homeLang188')?.focus({preventScroll:true})
    },welcome)
    language.lang=zh?'en':'zh-Hant';language.id='homeLang188'
    const roomBox=el('div',stage);roomBox.className='vhRoom188'
    roomBox.role='group';roomBox.id='sunroom188'
    const bg=sheet(roomBox,360,240,4),crew=sheet(roomBox,360,240,3)
    bg.className='vhBack188';crew.className='vhPals188'
    // This canvas only changes when the pupil changes the scene. Keep subpixel
    // drawing on the same raster path even after many switches and snapshots.
    bg.getContext('2d',{willReadFrequently:true})
    const guide=el('div',stage);guide.className='vhGuide188'
    const text=el('p',guide)
    text.role='status';text.setAttribute('aria-live','polite');text.setAttribute('aria-atomic','true')
    const help=button('?',()=>showTip(),guide)
    help.ariaLabel=T('Show me something to tap','提示我可以點哪裡')
    help.title=help.ariaLabel;help.id='clue188'
    const retry=button(T('Try loading the picture again','再試載入圖畫'),()=>{
      const focus=retry===document.activeElement
      if(focus)windowButton.focus({preventScroll:true})
      say(T('Looking for the picture…','正在找圖畫…'))
      loadBackground(true)
    },stage)
    retry.id='roomRetry188';retry.hidden=true
    const statusBox=el('div',root);statusBox.className='vhPass188'
    const actions=el('div',root);actions.className='vhActions188'
    const menu=el('div',root);menu.className='vhMenu188'
    const errors=el('p',statusBox);errors.className='vMsg187';errors.role='status';errors.hidden=true
    function issue(message){
      errors.hidden=!message
      errors.textContent=message||''
    }
    const badges=medals.list.length,n=stones.filter(Boolean).length
    const goStatus=()=>VillageStatus.open(VillagePin.current()?.tab||0)
    const pass=artButton(statusBox,'status188',VillageStatus.label(),VillageStatus.summary(),goStatus,VillageStatus.emblem)
    const grid=el('div',menu);grid.className='vGrid187'
    artButton(grid,'closet187',T('Wardrobe','衣櫃'),T('Try an outfit','試穿服裝'),dress,cupboard)
    artButton(grid,'friends187',T('Buddies','伙伴'),T('Change my buddy','更換我的伙伴'),H.friends,()=>at(0,27,.53,()=>bear(0,0,0,1,true,(buddy+1)%10)))
    artButton(grid,'treasure187',H.treasure(),T(n+'/5 stones · '+badges+(badges===1?' badge':' badges'),n+'/5 顆寶石 · '+badges+' 枚徽章'),()=>H.display(),chest)
    artButton(grid,'rooms187',T('My rooms','我的房間'),T('Decorate a room','佈置我的房間'),()=>{room();frame('rooms',resume,H.label)},()=>at(0,26,.355,A.cottage))
    window.VillagePlaydate?.add(menu)
    const visitor=VillageMyth.visitor()
    artButton(menu,'story187',H.myth(),VillageMyth.summary(visitor),()=>VillageMyth.hall(visitor,resume,H.label),()=>at(0,4,.35,()=>A.dragon(visitor)))
    VillagePhoenix.portalAction(menu,'phoenix189',()=>VillagePhoenix.hall(VillagePhoenix.visitor(),resume,H.label))
    VillagePhoenix.skyTreasures(menu,H.resume,H.label,true)
    const leave=button(T('Return to the village','返回村莊'),()=>dlg.close(),menu)
    leave.className='vPlain187'
    let st=read(),guest=invited(),pose=7,turn=0,token=0,alive=true
    const paintBook=()=>VillagePictures.open()
    const portrait=()=>VillagePictures.photo()
    const bPic=artButton(actions,'pictures188',picturesName(),'',paintBook,frameIcon)
    const bPhoto=artButton(actions,'photo188',T('Take a picture','拍張照片'),'',portrait,camera)
    if(window.VillageGames)VillageGames.add(actions,artButton)
    if(window.VillageMake)VillageMake.add(actions,artButton)
    bPic.ariaLabel=T('Picture book · Change the wall picture','圖畫冊・更換牆上的畫')
    bPhoto.ariaLabel=T('Take a picture of my buddy','為我的伙伴拍照')
    const say=copy=>{
      if(!alive||!root.isConnected)return
      text.textContent=copy
    }
    function stand(){
      const c=st.night?'#506aa1':'#ffd497'
      rect(0,0,360,240,0,grad(0,220,c,st.night?'#354968':'#ffe8bb'))
      for(let j=0;j<=360;j+=25)line(j,0,j,157,'#76534120',2)
      rect(0,155,360,85,0,grad(155,85,'#b87543','#da9e59'))
      for(let j=6;j<360;j+=40)line(j,155,(j-180)*1.4+180,240,'#76442362',1.5)
      for(let j=170;j<240;j+=25)line(0,j,360,j,'#76442362',1.5)
      oval(180,199,132,33,'#237c73','#f5d592',4);oval(180,199,122,28,null,'#ffe9ac',1.7)
      rect(124,29,112,92,23,st.night?'#193558':'#9be0fc','#714128',6)
      oval(199,52,11,11,'#ffe590')
      line(180,29,180,121,'#714128',4);line(124,75,236,75,'#714128',4)
      at(47,111,1.87,cupboard);at(293,146,1.41,chest)
      at(106,136,.79,VillageStatus.emblem);at(304,76,1.24,frameIcon)
      jewels(stones)
    }
    function background(){
      still(bg,360,240,()=>baseScene(st,stones,()=>stand(),true))
    }
    const actor=heartbeat(root,(p,time)=>{
      paper(crew,360,240,()=>{
        if(image(backgroundName(st)))VillageWindow.show(st,p)
        if(guest<0){
          // The real invitation opens the visitor picker. Keep the prop off the
          // photograph and clear of the wardrobe, bookshelf and buddy.
          oval(95,213,23,5,'#23162749')
          at(95,195-5*Math.sin(Math.PI*p),.78,()=>{
            g.rotate(-.14+.075*Math.sin(p*2*Math.PI));VillageTable.invitation()
          })
        }
        pals(guest,pose,time,p)
      })
    },1660)
    function lightLabel(){
      return st.night?T('Window · Bring back daylight','窗戶・轉到白天'):T('Window · See the moon','窗戶・看看月亮')
    }
    function describe(){
      roomBox.dataset.sky=st.night?'moon':'sun'
      roomBox.dataset.room=backgroundName(st)
      roomBox.ariaLabel=(st.night?T('Moonlit room','月夜小屋'):T('Sunny room','陽光小屋'))+' · '+nameOf(buddy)+(guest>=0?T(' and ','和')+nameOf(guest):'')+' · '+wallName(st)
      if(window.VillageDecor)roomBox.ariaLabel+=' · '+VillageDecor.describe(st)
      if(shownCup&&!shownCup.hidden)roomBox.ariaLabel+=' · '+shownCup.ariaLabel
      windowButton.ariaLabel=windowButton.title=lightLabel()
      pictureButton.ariaLabel=pictureButton.title=(VillagePhoenix.onWall(st)||st.portrait?wallName(st):st.post?T('My postcard · ','我的明信片・')+wallName(st):(st.frame?.length?T('My artwork · ','我的作品・'):T('Change wall picture · ','更換掛畫・'))+nameFor(st.picture))
      roomBox.classList.toggle('vhGuest188',guest>=0)
    }
    function loadBackground(again=false){
      retry.hidden=true
      const welcomeBack=()=>{if(again)say(T('The picture is back!','圖畫回來了！'))}
      const current=++token
      const name=backgroundName(st)
      roomBox.dataset.ready='pending'
      describe()
      if(!roomBox.classList.contains('painted188')&&(!image(name)||wallArt(st)&&!image(wallArt(st))))background()
      if(image(name)&&(!wallArt(st)||image(wallArt(st)))){
        background()
        roomBox.dataset.ready='yes';roomBox.classList.add('painted188');welcomeBack()
        return
      }
      const list=[request(name)]
      if(wallArt(st))list.push(request(wallArt(st)))
      Promise.allSettled(list).then(results=>{
        if(current!==token||!alive||!root.isConnected)return
        background()
        if(results.every(r=>r.status==='fulfilled')){
          roomBox.dataset.ready='yes'
          roomBox.classList.add('painted188');actor.play();welcomeBack()
          return
        }
        roomBox.dataset.ready='fallback'
        retry.hidden=false
        say(T('A simpler picture is here. The room still works.','現在顯示簡單版圖畫，仍可在房間玩。'))
      })
    }
    function switchSky(){
      const ok=change({night:!st.night})
      st=read()
      issue(!ok||!saved?warning():'')
      unmark()
      say(VillageDecor.greeting(st))
      loadBackground()
      pose=st.night?3:7;actor.play()
    }
    function act(){
      unmark()
      const actions=guest>=0?[6,2,7,3]:[5,2,7,3]
      pose=actions[turn++%actions.length]
      const lines={
        5:T('A full turn! Tap me for a different pose.','轉一圈！再點我，換個動作。'),
        6:guest>=0?T(nameOf(guest)+' came over for a hug!','給來作客的'+nameOf(guest)+'一個擁抱！'):'',
        2:T('Story time. Which picture should we visit?','故事時間到了！一起走進哪幅畫呢？'),
        7:T('High five! We can take a picture together.','擊掌！我們一起拍張照吧。'),
        3:T('A tiny nap on the rug. Tap again to wake up.','在地毯上打個盹。再點一下叫醒我。')
      }
      say(lines[pose])
      actor.play()
    }
    const targets=[]
    function spot(name,title,fn){
      const b=button('',fn,roomBox)
      b.id='tap'+name+'188'
      b.className='vhTouch188 vh'+name+'188'
      b.ariaLabel=title;b.title=title
      const spark=el('span',b);spark.ariaHidden='true'
      targets.push(b)
      return b
    }
    const bookButton=spot('Books',T('Bookshelf · My Status','書架・我的狀態'),goStatus)
    const windowButton=spot('Window',lightLabel(),switchSky)
    const pictureButton=spot('Picture',picturesName(),()=>VillagePhoenix.onWall(st)?VillagePhoenix.wallLink(st):st.portrait?VillagePortrait.open():st.post?VillagePostcards.open(H.resume,H.label,st.post.card,st.post.pose):paintBook())
    const closetButton=spot('Mirror',T('Mirror · Try on an outfit','鏡子・試穿服裝'),dress)
    const chestButton=spot('Chest',T('Chest · Open Treasure Room','寶箱・打開寶藏室'),()=>H.display())
    const buddyButton=spot('Pal',T('Play with ','和')+nameOf(buddy)+T('','一起玩'),act)
    const playWith=guest<0?T('Envelope · Invite a friend','信封・請朋友來玩'):
      T('Play games with '+nameOf(guest),'和'+nameOf(guest)+'玩遊戲')
    const inviteButton=spot('Visit',playWith,()=>VillagePlaydate.open())
    const trinket=VillageCharms.current()
    const hook=trinket>=0?spot('Charm',VillageCharms.label()+' · '+VillageCharms.name(trinket),()=>VillageCharms.open('home',trinket)):null
    if(hook)roomBox.classList.add('vhHung188')
    let shownCup
    function inRoom(){
      const label=VillagePhoenix.standLabel()
      if(label&&!shownCup)shownCup=spot('Cup',label,VillagePhoenix.standAction)
      roomBox.classList.toggle('hasCup189',!!label)
      if(shownCup){
        shownCup.hidden=!label
        shownCup.ariaLabel=shownCup.title=label
      }
    }
    inRoom()
    let tip=0
    function unmark(){for(const b of targets)b.classList.remove('vhPoint188')}
    function showTip(){
      const choices=[
        [windowButton,st.quiet?T('Tap the window to change the light.','點窗戶，切換白天和夜晚。'):T('Tap the window. Who will visit next?','點一下窗戶，看看下一位訪客是誰。')],
        [pictureButton,VillagePhoenix.onWall(st)?T('Tap your trophy picture to invite a different friend.','點紀念照可以換個朋友合照。'):st.portrait?T('Tap the portrait. Try another pose or a puzzle.','點相片來換姿勢或玩拼圖。'):T('Tap the picture. Choose a new view for the wall.','點掛畫，換上喜歡的風景。')],
        [buddyButton,T('Tap ','點一下')+nameOf(buddy)+T(' to play. Try it a few times!','一起玩。試試多點幾次！')],
        [inviteButton,guest<0?T('Tap the envelope to invite a friend.','點信封，請朋友來玩。'):
          T('Tap '+nameOf(guest)+' to share a snack or play hide and seek.','點'+nameOf(guest)+'，一起分茶點或玩捉迷藏。')],
        [bookButton,T('The books open My Status.','點書架，看看「我的狀態」。')],
        [closetButton,T('Tap the mirror to try on an outfit.','點鏡子，試穿不同服裝。')],
        [chestButton,T('The chest holds your stones and badges.','寶箱裡放著你的寶石和徽章。')]
      ]
      if(hook)choices.push([hook,T('Tap your decoration to see the whole collection.','點裝飾，看看你的收藏。')])
      if(shownCup&&!shownCup.hidden)choices.push([shownCup,VillagePhoenix.standHint()])
      unmark()
      const [b,message]=choices[tip++%choices.length]
      b.classList.add('vhPoint188')
      say(message)
    }
    const changed=e=>{
      if(!alive||!root.isConnected)return
      if(!e.key||e.key.includes(key+'.phoenix189.')){
        PhoenixKeep.reload();inRoom();loadBackground();actor.still()
      }
      if(e.key===own(buddy)||!e.key){st=read();loadBackground();actor.still()}
    }
    window.addEventListener('storage',changed)
    const unpin=VillagePin.watch(pass)
    const unwatch=arrange(root,statusBox,stage,actions,note)
    ownView(()=>{alive=false;token++;actor.stop();unwatch();unpin();window.removeEventListener('storage',changed)})
    loadBackground()
    if(!saved||sessionOnly()||window.VillageVisits?.thisPage())issue(warning())
    say(note||(guest<0?T('Tap the envelope to invite a friend.','點信封，請朋友來玩。'):
      T('Tap '+nameOf(buddy)+' to pose or '+nameOf(guest)+' for games!','點'+nameOf(buddy)+'擺姿勢，點'+nameOf(guest)+'玩遊戲！')))
    actor.play()
  }
  return {read,change,sessionOnly,warning,backgroundName,request,image,invited,picturesName,sceneKeys,sceneNames,nameFor,artwork,
    paper,still,sheet,paintScene,baseScene,wallArt,wallName,sameWall,pals,buddyArt,jewels,emblem:frameIcon,camera,paintHome,release,ownView,heartbeat}
})()

;
/* village-pictures.js */
// A picture book that opens from the actual wall, plus a make-believe camera.
// The camera only renders in-game art. No device permission or upload is involved.
window.VillagePictures=(()=>{
  'use strict'
  const S=VillageStudio,H=VillageHome,A=VillageMythArt
  const shortTitle=()=>T('Take a picture','拍張照片')
  const places=()=>['home',...S.sceneKeys]
  const alt=code=>({
    home:VillageDecor.describe(S.read()),
    falls:T('A waterfall splashes into a blue pool below the hills.','瀑布從山間流進藍色的水潭。'),
    harbour:T('A lighthouse stands by the water as the sun goes down.','夕陽西下，燈塔矗立在海旁。'),
    hill:T('A windmill looks over the flowers and a little village.','風車俯瞰花田和小村莊。'),
    reef:T('Sunbeams reach the sandy floor between two coral reefs.','陽光照到兩片珊瑚礁之間的沙地上。'),
    camp:T('A campfire glows by a tent under the moon and the northern lights.','月亮和北極光下，帳篷旁的營火亮起來了。')
  }[code]||'')
  const label=code=>code==='home'?H.label():S.nameFor(code)
  const lineFor=code=>({
    falls:T('Where does the water land?','瀑布的水流到哪裏？'),
    harbour:T('Where does the sun sparkle on the sea?','陽光在海面的哪裏閃耀？'),
    hill:T('How many blades does the windmill have?','風車有多少片扇葉？'),
    reef:T('Which way is the light coming from?','陽光從哪裏照進來？'),
    camp:T('Can you find two lights in the sky?','你能在天空找到兩種光嗎？')
  }[code]||'')
  const grouping=(parent,cls,title)=>{
    const box=el('div',parent)
    box.className=cls;box.role='group';box.ariaLabel=title
    return box
  }
  const mark=(b,bool)=>b.setAttribute('aria-pressed',String(bool))
  function assetList(code,st){
    if(Number.isInteger(code))return [VillagePostcards.sheet(code)]
    if(code==='kitchen')return ['kitchen']
    if(code!=='home')return [S.artwork(code)]
    return [S.backgroundName(st),S.wallArt(st)].filter(Boolean)
  }
  const fetchArt=(code,st)=>Promise.all(assetList(code,st).map(name=>S.request(name)))
  function scene(code,st,stones){
    if(code==='home')S.baseScene(st,stones)
    else S.paintScene(code,0,0,360,240)
  }
  const missingThumbs=new WeakMap()
  function makeStrip(parent,st,keys,pick,select,overlay){
    const paints=new Map()
    const strip=grouping(parent,'vpStrip188',T('Choose a scene','選風景'))
    strip.style.setProperty('--count',keys.length)
    const controls=new Map()
    for(const code of keys){
      const choose=button('',()=>select(code),strip,0,code===pick)
      choose.ariaLabel=choose.title=label(code)
      choose.dataset.pick188=code
      const c=S.sheet(choose,96,64,2)
      const dot=el('span',choose,'✓');dot.ariaHidden='true'
      controls.set(code,choose)
      const thumb=()=>{
        if(!choose.isConnected||!c.isConnected)return
        S.paper(c,360,240,()=>{scene(code,st,[]);overlay?.(code)})
      }
      fetchArt(code,st).then(()=>{
        if(!choose.isConnected)return
        paints.set(code,thumb);thumb()
      },()=>{
        if(!choose.isConnected)return
        choose.classList.add('vpFallback188')
        c.remove()
        const fallback=el('small',choose,label(code))
        missingThumbs.set(choose,()=>{
          if(!assetList(code,st).every(S.image))return
          choose.classList.remove('vpFallback188');fallback.remove()
          choose.insertBefore(c,dot);paints.set(code,thumb);thumb()
          missingThumbs.delete(choose)
        })
      })
    }
    const update=key=>{for(const [code,b] of controls)mark(b,code===key)}
    update.paint=key=>paints.get(key)?.()
    return update
  }
  function makeScene(parent){
    const frame=el('div',parent);frame.className='vpPicture188'
    const canvas=S.sheet(frame,360,240,3)
    // Keep the static preview and exported picture on the same raster path.
    canvas.getContext('2d',{willReadFrequently:true})
    canvas.removeAttribute('aria-hidden');canvas.role='img'
    const loader=el('span',frame)
    loader.className='vpLoading188';loader.role='status'
    const retry=button(T('Try loading again','重試載入'),()=>{},frame)
    retry.className='vpRetry188';retry.hidden=true
    let generation=0,live=true
    const close=()=>{generation++;live=false}
    function paint(code,st,words,draw,ready){
      const ticket=++generation
      const here=()=>ticket===generation&&live&&parent.isConnected
      retry.hidden=true
      frame.dataset.ready='pending'
      canvas.ariaLabel=words
      canvas.style.visibility='hidden'
      loader.hidden=false
      loader.textContent=T('Opening the picture…','正在打開圖畫…')
      ready(false)
      const display=()=>{
        if(!here())return
        S.still(canvas,360,240,draw)
        frame.dataset.ready='yes'
        canvas.style.visibility=''
        loader.hidden=true
        const root=frame.closest('.vHome187')
        root?.querySelectorAll('.vpFallback188').forEach(b=>missingThumbs.get(b)?.())
        ready(true)
      }
      const fail=()=>{
        if(!here())return
        frame.dataset.ready='no'
        loader.textContent=T('The picture could not load.','暫時未能載入圖畫。')
        retry.hidden=false
        retry.onclick=()=>paint(code,st,words,draw,ready)
      }
      if(assetList(code,st).every(S.image))display()
      else fetchArt(code,st).then(display,fail)
    }
    return {canvas,frame,paint,close}
  }
  function open(initial=null){
    const root=H.page(S.picturesName(),'gallery',H.resume,H.label)
    root.classList.add('vpPage188')
    const st=S.read()
    let code=S.sceneKeys.includes(initial)?initial:st.picture
    const left=el('div',root);left.className='vpViewer188'
    const right=el('div',root);right.className='vpChoices188'
    const big=makeScene(left)
    const caption=el('div',left);caption.className='vpCaption188';caption.role='status'
    const place=el('strong',caption)
    const line=el('span',caption)
    const intro=el('p',right,T('Which picture shall we hang up?','我們把哪幅畫掛在牆上好呢？'))
    intro.className='vpPrompt188'
    const update=makeStrip(right,st,S.sceneKeys,code,show)
    const details=el('p',right)
    details.id='onWall188'
    let original=false
    const ours=()=>st.frame?.length&&st.picture===code
    const drawn=()=>ours()&&!original
    const toggle=button('',()=>{original=!original;show(code)},right)
    toggle.id='original188'
    function keep(){
      if(!S.sameWall(st,S.read())){
        details.hidden=false;details.role='status'
        details.textContent=T('The picture changed on another page. Reopen the picture book first.','另一頁更換了掛畫，請重新打開圖畫冊。')
        return
      }
      if(!VillagePhoenix.onWall(st)&&!st.portrait&&!st.post&&code===st.picture&&(!ours()||drawn())){H.resume();return}
      const ok=S.change({picture:code,frame:drawn()?st.frame:[]})
      H.open(ok?T('Look! '+label(code)+' is on the wall.','看！「'+label(code)+'」已掛在牆上。'):S.warning())
    }
    const hang=button('',keep,right);hang.className='vGo187 vpGo188';hang.id='hang188'
    const visit=button(T('Take a photo here','走進畫裏拍照'),()=>photo(code,()=>open(code),S.picturesName,{include:!!drawn()}),right)
    visit.id='visit188';visit.className='vpSub188'
    const cards=button(VillagePostcards.title()+' ›',()=>VillagePostcards.open(()=>open(code),S.picturesName,st.post?.card,st.post?.pose),right)
    cards.id='picturesBook188';cards.className='vpSub188'
    if(window.VillageMake)VillageMake.fromPicture(right,()=>code,()=>open(code))
    if(window.VillageGames?.fromPicture)VillageGames.fromPicture(right,()=>code,()=>open(code),()=>drawn()?st.frame:[])
    const cancel=button(T('Back to My Home','返回我的家'),H.resume,right)
    cancel.className='vPlain187';cancel.id='keepWall188'
    function show(next){
      if(code!==next)original=false
      code=next
      update(code)
      place.textContent=label(code)
      line.textContent=lineFor(code)
      const same=!VillagePhoenix.onWall(st)&&!st.portrait&&!st.post&&st.picture===code&&(!ours()||drawn())
      const custom=drawn()
      toggle.hidden=!ours()
      toggle.textContent=custom?T('See the original','看看原畫'):T('See my artwork','看看我的作品')
      details.textContent=T('On the wall · ','牆上的畫・')+S.wallName(st)
      if(custom){
        place.textContent=T('My artwork','我的作品')
        line.textContent=label(code)
      }
      details.hidden=same
      hang.textContent=same?T('✓ On my wall','✓ 已掛在牆上'):T('Hang this picture','掛上這幅畫')
      hang.hidden=same
      big.paint(code,st,custom?VillageMake.words(code,st.frame):alt(code),()=>{
        scene(code,st,[])
        if(custom)VillageMake.paint(st.frame)
      },ready=>{
        hang.disabled=visit.disabled=!ready
      })
    }
    S.ownView(big.close)
    show(code)
  }
  function decorate(code,pose,guest){
    const both=guest>=0
    const time=1.09
    if(code==='home'){S.pals(guest,pose,time,1);return}
    const [x,y,k,spread]=({
      falls:[177,206,1.39,58],harbour:[257,224,.99,37],
      hill:[166,203,1.28,55],reef:[176,206,1.37,56],camp:[157,208,1.15,49]
    })[code]
    if(code==='reef'){
      for(let j=0;j<13;j++){
        const r=2+6*(j%5)/5,bx=80+(j*61%187),by=24+j*13
        oval(bx,by,r,r,'#51f3fa47','#f2ffffdb',.85)
        oval(bx-r*.4,by-r*.3,r*.22,r*.22,'#ffffff')
      }
    }
    if(both)S.buddyArt(guest,x+spread,y-5,k*.88,pose,time,0)
    S.buddyArt(buddy,x-(both?spread:0),y,k,pose,time,0)
    if(pose===7){
      A.spark(x+(both?-spread:0)-k*52,y-k*64,.73,'#fff4a2')
      A.spark(x+(both?spread:0)+k*47,y-k*51,.53,'#fffadc')
    }
    if(pose===6&&both)at(x,y-k*98,k*.85,()=>{
      path('M0 10C-28 -8 -6 -17 0 -6C6 -17 28 -8 0 10Z','#ff8887','#8d3039',1.9)
    })
    if(code==='camp'){
      const glint=g.createRadialGradient(287,180,0,287,180,95)
      glint.addColorStop(0,'#ffbf292b');glint.addColorStop(1,'#ffbf2900')
      rect(0,0,360,240,0,glint)
    }
  }
  function photo(initial='home',back=H.resume,title=H.label,preset={}){
    const root=H.page(shortTitle(),'postcard',back,title)
    root.classList.add('vpPage188')
    const st=S.read(),stones=VillageMyth.collection(),visitor=S.invited()
    let code=places().includes(initial)?initial:'home',pose=[7,2,3,6].includes(preset.pose)?preset.pose:7,guest=preset.alone?-1:visitor
    const left=el('div',root);left.className='vpViewer188'
    const right=el('div',root);right.className='vpChoices188'
    const big=makeScene(left)
    const caption=el('div',left);caption.className='vpCaption188';caption.role='status'
    const place=el('strong',caption)
    const cast=el('span',caption)
    el('p',right,T('Pick a place','選地點')).className='vpPrompt188'
    const update=makeStrip(right,st,places(),code,next=>{code=next;show()})
    const poses=new Map([[7,T('Wave','揮手')],[2,T('Read','看書')],[3,T('Nap','小睡')],[6,T('Love','愛心')]])
    const poseTitle=T('Strike a pose','擺姿勢')
    el('p',right,poseTitle).className='vpPrompt188'
    const opts=grouping(right,'vpPose188',poseTitle)
    const controls=new Map()
    for(const [id,text] of poses){
      const b=button('',()=>{pose=id;show()},opts,0,id===pose)
      b.dataset.pose188=id
      const thumb=S.sheet(b,100,98,1)
      S.paper(thumb,100,98,()=>{
        S.buddyArt(buddy,50,93,.87,id,1.09)
        if(id===6)at(80,21,.8,()=>path('M0 10C-28 -8 -6 -17 0 -6C6 -17 28 -8 0 10Z','#ff8887','#8d3039',2))
      })
      el('span',b,text)
      controls.set(id,b)
    }
    const toggle=button('',()=>{guest=guest<0?visitor:-1;show()},right,0,true)
    toggle.id='guestPic188';toggle.hidden=visitor<0
    let include=!!preset.include
    const artwork=button('',()=>{include=!include;show()},right,0,include)
    artwork.id='cameraArt188'
    const snap=button(T('Take photo','拍照'),finish,right)
    snap.id='snap188';snap.className='vGo187 vpGo188'
    const tip=el('p',right,T('Only game characters appear. Your camera stays off.','只會拍下遊戲中的伙伴，不會使用相機。'))
    tip.className='vpNote188'
    function show(){
      update(code)
      for(const [id,b] of controls)mark(b,id===pose)
      if(visitor>=0){
        toggle.textContent=(guest>=0?'✓ ':'')+T('Include ','和')+nameOf(visitor)+T('','合照')
        mark(toggle,guest>=0)
      }
      const framed=!!st.frame?.length&&st.picture===code
      artwork.hidden=!framed
      artwork.textContent=(include?'✓ ':'')+T('Include my wall stickers','加上掛畫裏的貼紙')
      mark(artwork,include&&framed)
      const who=nameOf(buddy)+(guest>=0?T(' and ','和')+nameOf(guest):'')
      place.textContent=label(code)
      cast.textContent=who+' · '+poses.get(pose)
      big.paint(code,st,cast.textContent+' · '+(include&&framed?VillageMake.words(code,st.frame):alt(code)),()=>{
        scene(code,st,stones)
        if(include&&framed)VillageMake.paint(st.frame)
        decorate(code,pose,guest)
      },ready=>{snap.disabled=!ready})
    }
    function finish(){
      if(!root.isConnected||big.frame.dataset.ready!=='yes')return
      let url=''
      try{url=big.canvas.toDataURL('image/png')}catch{}
      if(!url.startsWith('data:image/png;base64,')){
        tip.textContent=T('Please take a screenshot to keep your picture.','請截圖以保留你的照片。')
        tip.role='status'
        return
      }
      const page=H.page(T('My photo','我的照片'),'picture',again,shortTitle)
      page.classList.add('vpPage188','vpPrint188')
      const print=el('div',page);print.className='vpPrintFrame188'
      const img=el('img',print)
      img.src=url;img.alt=big.canvas.ariaLabel;img.width=1080;img.height=720
      const caption=el('div',print);caption.className='vpCaption188'
      el('strong',caption,label(code));el('span',caption,cast.textContent)
      const choices=el('div',page);choices.className='vpChoices188'
      el('p',choices,T('Keep your picture','留下這張照片')).className='vpPrompt188'
      const download=el('a',choices,T('Save picture','儲存照片'))
      download.download='MathQuiz-'+code+'.png'
      download.id='savePic188';download.className='vpSave188';download.href=url
      el('p',choices,T('On a phone you can also press and hold the photo to save it.','用手機時，也可以長按照片來儲存。')).className='vpNote188'
      VillagePortrait.offer(choices,st,{code,pose,guest,frame:include&&st.picture===code?st.frame:[]},next=>photo(next,back,title,{pose,alone:guest<0,include}))
      button(T('Try a new pose','再擺個姿勢'),again,choices).id='again188'
      button(T('Back to My Home','返回我的家'),H.resume,choices).className='vPlain187'
      function again(){
        photo(code,back,title,{pose,alone:guest<0,include})
      }
    }
    S.ownView(big.close)
    show()
  }
  return {open,photo,alt,label,fetchArt,grouping,mark,makeScene,makeStrip,scene,decorate}
})()

;
/* village-charms.js */
// Thirteen tiny painted trinkets. They are the actual daily and story prizes.
// One drawing per item, used on the shelf, the status card, the room and its photos.
window.VillageCharms=(()=>{
  'use strict'
  const A=VillageMythArt,H=VillageHome
  const names=[
    ['Sunflower','向日葵'],['Kite','風箏'],['Whale','小鯨魚'],['Paint palette','調色板'],
    ['Carousel','旋轉木馬'],['Cactus','仙人掌'],['Teddy bear','小熊公仔'],['Wind chime','風鈴'],
    ['Rainbow','彩虹'],['Compass','指南針'],['Little dragon','小飛龍'],['Planet','行星'],['Hourglass','沙漏']
  ]
  const label=()=>T('My decorations','我的裝飾')
  const valid=id=>Number.isInteger(id)&&id>=0&&id<names.length
  const name=id=>valid(id)?T(...names[id]):''
  const ink='#5d331e',gold='#ffbc38',yellow='#ffe279',cream='#fff3cc',berry='#cc4252',
    pink='#ff8684',water='#138fa7',wave='#4cd3d0',leaf='#198466',sky='#537fd9',blue='#243f67'
  const turn=(a,fn)=>{g.save();try{g.rotate(a);fn()}finally{g.restore()}}
  const smile=(x,y,c=ink)=>{
    oval(x-4.6,y,1.4,2,c);oval(x+4.6,y,1.4,2,c)
    at(x,y,1,()=>path('M-2 2Q0 5 2 2',null,c,1.1))
  }
  function petal(x,y,r,col,heart=yellow){
    at(x,y,r/10,()=>{
      for(let i=0;i<6;i++)turn(i*pi/3,()=>oval(0,-6,3.4,4.5,col,ink,1))
      oval(0,0,4,4,heart,ink,1.1)
    })
  }
  function sunflower(){
    path('M2 23Q-1 6 2 -2',null,ink,5)
    path('M2 23Q-1 6 2 -2',null,leaf,2.6)
    for(const d of [-1,1]){
      g.save();g.scale(d,1)
      path('M2 22Q4 8 20 11Q18 25 2 22Z',grad(10,14,'#aade61',leaf),ink,1.9)
      path('M2 22Q8 17 14 15',null,'#d9ff89',1.6)
      g.restore()
    }
    for(let i=0;i<10;i++)turnAt(0,-6,i*pi/5,()=>oval(0,-14,5,7.3,i%2?gold:yellow,ink,1.65))
    oval(0,-6,11,11,grad(-16,20,'#c47831','#7b431e'),ink,1.9)
    smile(0,-7,'#fff5bf')
  }
  function turnAt(x,y,a,fn){at(x,y,1,()=>turn(a,fn))}
  function kite(){
    path('M0 9C5 22-25 11-15 25M3 8Q11 25 24 15',null,blue,2.4)
    for(const [x,y,a,c] of [[-11,16,-.28,wave],[11,18,.34,gold]]){
      turnAt(x,y,a,()=>path('M-5 -4L5 4V-4L-5 4Z',c,ink,1.3))
    }
    turnAt(0,-7,.22,()=>{
      path('M0 -20L20 -5L0 20L-20 -5Z',cream,ink,2.8)
      path('M0 -20V-5H-20Z',gold)
      path('M0 -20L20 -5H0Z',berry)
      path('M-20 -5H0V20Z',water)
      path('M0 20V-5H20Z',pink)
      path('M0 -19V20M-19 -5H19',null,ink,1.6)
      star(0,-4,6.2,cream)
    })
  }
  function whale(){
    path('M-10 -13Q-18 -25-22 -20Q-24 -15-10 -13M-10 -13Q-6 -27 -1 -23Q3 -18-10 -13Z',wave,blue,1.6)
    path('M-23 0C-18 -15 1 -16 7 -3Q15 10 19 -1Q10 -2 10 -13Q17 -15 20 -9Q22 -15 28 -13Q30 -4 24 -1C22 26 -28 28 -23 0Z',grad(-12,29,'#75e1e1','#398bca'),blue,2.1)
    path('M-23 6Q-16 22 11 13Q6 12 2 8Q-10 13-23 6Z',cream,blue,1.2)
    path('M1 7Q11 7 12 15Q4 17 0 11',water,blue,1.65)
    oval(-14,1,2.35,2.8,blue);oval(-13.4,.1,.8,.9,'white')
    oval(-10,4,2.9,1.2,pink)
    path('M-22 4Q-19 6-17 4',null,blue,1.5)
  }
  function palette(){
    path('M22 -8C20 -25-9 -29-21 -10C-33 9-15 26 2 24Q14 23 15 15Q13 9 8 7Q6 0 15 0Q22 1 22 -8Z',grad(-23,49,'#ffdf96','#e59247'),ink,2)
    oval(1,15,4.2,3.2,'#fffbe5',ink,1.4)
    for(const [x,y,c] of [[-13,10,sky],[-17,-1,leaf],[-11,-11,yellow],[1,-16,berry],[11,-11,'#9458be']]){
      oval(x,y,4.4,4.4,c,ink,1.25);oval(x-1,y-1,1.3,.9,'#ffffffb8')
    }
    turnAt(13,4,.72,()=>{
      rect(-2.3,-8,4.6,30,2.3,meta(),ink,1.5)
      rect(-3.4,-9,6.8,8,1,'#d2eee8',ink,1.5)
      path('M-3 -9Q-9 -16 0 -27Q1 -19 5 -16Q7 -10 3 -9Z',ink,ink,1)
      path('M-5 -17Q-3 -23 0 -27L4 -18Q2 -20 -1 -16Z',water)
    })
  }
  function meta(){return grad(-7,27,cream,gold,'#e76a32')}
  function carousel(){
    rect(-22,17,44,7,3.5,grad(17,7,yellow,'#e88d25'),ink,1.8)
    path('M0 -17V-28L12 -24L0 -21',berry,ink,1.7)
    for(const x of [-13,0,13])rect(x-1.6,-7,3.2,24,1,gold,ink,1)
    path('M-24 -7L0 -21L24 -7L24 -4H-24Z',pink,ink,2)
    path('M-16 -7L-2 -20L-7 -7ZM7 -7L2 -20L16 -7Z',cream)
    for(let i=0;i<5;i++)at(-20+i*10,-6,1,()=>path('M-5 -1V2Q0 10 5 2V-1Z',i%2?cream:berry,ink,1.2))
    for(let d=0;d<2;d++)at(d?11:-11,d?7:10,.53,()=>{
      path('M-10 -5L-18 -15L-15 -23L-6 -18Q0 -18-3 -6L8 -5Q19 -10 17 1Q12 2 11 5L15 10L10 11L4 5H-5L-10 12L-14 11L-12 3Q-17 0-10 -5Z',d?wave:cream,ink,2.8)
      path('M-1 -7H8V1Q5 4 0 1Z',berry,ink,1.4);oval(-11,-14,1.8,1.8,ink)
    })
    for(const x of [-14,0,14])oval(x,20.3,1.65,1.65,berry)
  }
  function cactus(){
    path('M-7 13V3Q-23 4-23-10Q-23-16-18-16Q-13-16-13-10Q-13-7-7-7V-15C-7-26 8-26 8-15V-2Q15 -2 15 -7V-10C15-17 25-17 25 -9Q25 9 8 8V12Z',grad(-25,39,'#acd963','#2e9265'),ink,2)
    path('M0 -17V-8M-16 -3L-21 -5M16 2L21 0',null,'#daf9b7',1.6)
    smile(1,1,blue)
    rect(-15,13,30,13,5,grad(13,13,'#c95c37','#fc9d67'),ink,1.9)
    rect(-18,9,36,7,2.8,'#f6925e',ink,2)
    path('M-10 20L-5 23L0 20L5 23L10 20',null,cream,1.6)
    petal(6,-20,8,pink)
  }
  function teddy(){
    const fur=()=>grad(-22,43,'#f3b668','#b27139')
    for(const d of [-1,1]){
      oval(15*d,-17,8.5,8.5,fur(),ink,1.9)
      oval(15*d,-17,4,4,'#f6be96')
      oval(16*d,9,6,10,fur(),ink,1.9,-.45*d)
    }
    oval(0,10,14,15,fur(),ink,1.8)
    oval(0,14,9.5,8,'#ffe4aa')
    for(const d of [-1,1]){
      oval(d*12,19,8,8.5,fur(),ink,2)
      oval(d*12,20,4.5,4.5,'#ffe4aa')
    }
    oval(0,-9,17.5,15,fur(),ink,2)
    oval(0,-4,10,7,'#ffe5ab')
    for(const d of [-1,1]){
      oval(d*8,-11,2.2,2.6,ink);oval(d*8-.55,-12,.7,.9,'#fff')
    }
    oval(0,-6,3.5,2.5,ink)
    path('M-4 -3Q-1 0 0 -3Q1 0 4 -3M0-3V-6',null,ink,1.25)
    path('M-9 3L9 11V3L-9 11Z',berry,ink,1.5)
    oval(0,7,3,3,pink,ink,1.5)
  }
  function bell(){
    line(0,-25,0,15,ink,1.8)
    oval(0,-23,3.6,3.6,gold,ink,1.7)
    path('M-20 3Q-16 0 -16 -6C-16 -25 16 -25 16 -6Q16 0 20 3Z',grad(-20,24,'#cef9ed','#34b8bb',water),blue,2)
    oval(0,3,20,4.5,blue,blue,1.4)
    oval(0,4,5,5,gold,ink,1.5)
    path('M-11 -8Q-10 -12 -6 -13',null,'#fbfff9',3)
    petal(4,-7,7.8,pink)
    turnAt(0,11,.26,()=>{
      rect(-4.3,0,8.6,17,1.4,'#fff6d7',ink,1.4)
      path('M-1 3L2 6L-1 9L1 12',null,berry,1.6)
    })
  }
  function cloud(x,y,k=1){
    at(x,y,k,()=>path('M-10 5Q-16 3-14-1Q-12-5-8-4Q-4-13 2-10Q7-9 8-5Q18-4 14 2Q12 6 6 5Z',grad(-9,15,'white','#ddf7fe'),blue,1.65))
  }
  function rainbow(){
    for(const [k,c] of [blue,'#f86f75','#ffad43',yellow,'#63c886','#49c9db','#9981c8',blue].entries()){
      const r=[25.5,23.4,20.4,17.4,14.4,11.4,8.4,6.3][k]
      g.beginPath();g.arc(0,6,r,pi,2*pi);g.strokeStyle=c;g.lineWidth=k===0||k===7?1.4:3.45;g.stroke()
    }
    cloud(-17,10,.83);cloud(16,10,.91)
    oval(-15,18,1.4,2.6,water);oval(-10,21,1.4,2.6,water)
    star(6,19,5.3,gold);A.spark(18,-15,.55,yellow)
  }
  function compass(){
    oval(0,-22,6,6,gold,ink,1.9)
    oval(0,-22,2.9,2.9,cream,ink,1.4)
    oval(0,2,23,23,grad(-21,45,yellow,'#dd8737'),ink,2)
    oval(0,2,19.5,19.5,grad(-17,37,'#c6f0ec',cream),ink,1.4)
    for(let i=0;i<12;i++)turnAt(0,2,i*pi/6,()=>line(0,-17.3,0,i%3?-15.8:-13.6,blue,i%3?.93:2.1))
    turnAt(0,2,.61,()=>{
      path('M0 -18L6 0L0 18L-6 0Z',water,ink,1.5)
      path('M0 -18L6 0H-6Z',berry,ink,1.2)
      path('M0 -15L-4 -1H0Z',pink)
      path('M0 15L4 1H0Z',wave)
      oval(0,0,3.3,3.3,gold,ink,1.3)
    })
  }
  function dragon(){at(0,2,.27,()=>A.dragon(2,.6,true))}
  function planet(){
    turn(-.36,()=>{
      oval(0,0,29,9,gold,blue,1.7)
      oval(0,0,24,5.5,'#8c4b40',blue,1.2)
      oval(0,0,19.5,19.5,grad(-20,40,'#d4b8ff','#755cce','#3752aa'),blue,2)
      g.save()
      g.beginPath();g.arc(0,0,18.5,0,2*pi);g.clip()
      path('M-20 -13Q-1 -6 21 -11M-22 12Q-4 19 22 11',null,'#7cc8ee',4.3)
      path('M-14 -9Q-10 -14-6 -15',null,'#fff4c4',2.6)
      g.restore()
      path('M-29 0C-29 13 29 13 29 0L24 0C24 7 -24 7-24 0Z',gold,blue,1.5)
      path('M-22 4Q-12 8 5 7',null,cream,1.7)
    })
    star(-20,-17,5.2,gold);A.spark(22,15,.64,gold)
  }
  function hourglass(){
    for(const x of [-18,18])rect(x-2,-21,4,42,1.8,gold,ink,1.55)
    path('M-14 -21Q-15 -6 -3 0Q-15 6 -14 21H14Q15 6 3 0Q15 -6 14 -21Z',grad(-20,40,'#97ddef','#edfff8','#99d8d9'),blue,1.8)
    path('M-11 -12Q-9 -6 0 -2Q9 -6 11 -12Z',gold,ink,1.2)
    path('M-12 19Q-6 10 0 10Q6 10 12 19Z',gold,ink,1.2)
    line(0,-2,0,5,gold,2.1);oval(0,7.6,1,1.2,gold)
    for(const y of [-25,19]){
      rect(-22,y,44,6,2.5,grad(y,6,yellow,'#dc8443'),ink,1.8)
      line(-17,y+1.5,5,y+1.5,cream,1)
    }
    path('M-9 8L-11 13M8 -15L10 -17',null,'white',2.3)
  }
  const drawings=[sunflower,kite,whale,palette,carousel,cactus,teddy,bell,rainbow,compass,dragon,planet,hourglass]
  function draw(id){
    if(!valid(id))return
    g.save()
    try{g.lineCap=g.lineJoin='round';drawings[id]()}finally{g.restore()}
  }
  function pendant(id){
    if(!valid(id))return
    g.save()
    try{
      line(0,-42,0,-16,ink,3);line(-.5,-42,-.5,-16,yellow,1)
      oval(0,2,18,18,'#30190e37')
      oval(0,-16.9,3,3,gold,ink,.91)
      oval(0,0,17,17,grad(-17,34,'#ffe890','#ca7637'),ink,1.1)
      oval(0,0,14.9,14.9,grad(-15,30,'#fffef1','#ffe7be'),'#a7592c',.67)
      at(0,0,.48,()=>draw(id))
      A.spark(12,-10,.33,'#fffbe6')
    }finally{g.restore()}
  }
  // Reading this view must not create library entries, start a daily set
  // or silently give a prize. Keep one display choice per buddy.
  function awards(){
    const years=names.map(()=>[])
    for(let y=1;y<=6;y++){
      const list=state.rainbow?.[y]?.library13?.prizes
      if(!Array.isArray(list))continue
      for(const id of list)if(valid(id)&&!years[id].includes(y))years[id].push(y)
    }
    const all=years.map((v,i)=>v.length?i:-1).filter(valid)
    const which=state.display13?.[buddy]
    const current=years[which]?.length&&valid(which)?which:-1
    const day=state.rainbow?.[year]?.library13?.today
    // If the pupil has not visited the daily set yet, there is no recorded gift.
    const daily=day?.date===date13()&&valid(day.gift)&&day.gift<8?day.gift:-1
    return {all,years,current,daily}
  }
  function current(){
    const id=state.display13?.[buddy]
    return valid(id)?awards().current:-1
  }
  function hungAt(x,y,scale=1){
    const id=current()
    if(id>=0)at(x,y,scale,()=>pendant(id))
  }
  function beforeWrite(){
    if(document.getElementById('changed16'))return 'changed'
    if(!saved)return 'unavailable'
    try{return localStorage.getItem(key)===lastSaved11?'':'changed'}
    catch{return 'unavailable'}
  }
  function setDisplay(id){
    const data=awards()
    if(id!==-1&&!data.all.includes(id))return 'locked'
    if(id===-1&&data.current===-1)return 'locked'
    const why=beforeWrite()
    if(why)return why
    const had=Object.hasOwn(state,'display13')
    const previous=state.display13,receipt=lastSaved11
    const next={...previous}
    if(id===-1)delete next[buddy]
    else next[buddy]=id
    // Update the existing game's payload only on an explicit choice.
    state.display13=next
    save()
    if(!saved){
      if(had)state.display13=previous
      else delete state.display13
      lastSaved11=receipt
      return 'unavailable'
    }
    return ''
  }
  function card(parent){
    const {all,current,daily}=awards()
    const id=current>=0?current:all[0]??(daily>=0?daily:0)
    const b=button('',()=>open('status',id),parent)
    b.className='vsTrail188';b.id='charms188'
    const badge=el('span',b);badge.className='vsRound188'
    art(badge,64,64,()=>at(32,32,1,()=>draw(id)))
    const info=el('span',b);info.className='vsInfo188'
    const line=el('span',info)
    el('strong',line,label());el('b',line,all.length+'/13')
    const no=all.length===0?T('Find one in a story or a daily adventure','從故事或每日冒險收集裝飾'):T('Pick one to hang at home','選一款掛在家裏')
    el('small',info,current>=0?T('On display · ','正在展示 · ')+name(id):no)
    el('span',b,'›').ariaHidden='true'
  }
  function lock(){
    rect(-5,-9,10,12,5,cream,blue,2.7)
    rect(-8,-2,16,11,3,'#f5c765',blue,1.9)
    oval(0,3.2,1.75,2.5,blue)
  }
  const gradeOf=y=>T('P'+y,'小'+'一二三四五六'[y-1])
  function open(from='status',pick){
    const {all,years,current,daily}=awards()
    let id=valid(pick)?pick:current>=0?current:all[0]??(daily>=0?daily:0)
    const isHome=from==='home'
    const back=isHome?H.resume:from?.back||(()=>VillageStatus.open(2,'charms188'))
    const root=H.page(label(),'charms',back,isHome?H.label:from?.title||VillageStatus.label)
    root.classList.add('vcPage188')
    const left=el('div',root);left.className='vcAll188'
    const shelfList=new Map()
    function group(title,start,limit){
      const shelf=el('div',left)
      shelf.className='vcShelf188';shelf.role='group'
      const n=all.filter(i=>i>=start&&i<limit).length
      const count=n+'/'+(limit-start)
      shelf.ariaLabel=title+' · '+count
      const heading=el('div',shelf);heading.className='vcHeading188'
      el('strong',heading,title);el('b',heading,count)
      const box=el('div',shelf);box.className='vcTiles188'
      box.style.setProperty('--row',start?5:4)
      for(let j=start;j<limit;j++){
        const buttonNode=button('',()=>show(j),box,0,j===id)
        const unlocked=years[j].length>0
        buttonNode.dataset.item188=j
        buttonNode.dataset.kept=unlocked?'yes':'no'
        const title=j===current?T('On display','正在展示'):unlocked?T('Collected','已收集'):T('How to get this','收集方法')
        buttonNode.ariaLabel=buttonNode.title=name(j)+' · '+title
        const face=art(buttonNode,64,64,()=>at(32,32,.98,()=>draw(j)))
        face.className='vcItem188'
        if(j===current){
          const mark=el('span',buttonNode,'✓')
          mark.className='vcShown188';mark.ariaHidden='true'
        }else if(!unlocked){
          const icon=art(buttonNode,22,22,()=>at(11,11,1,lock))
          icon.className='vcLock188'
        }
        shelfList.set(j,buttonNode)
      }
    }
    group(T('Daily decorations','每日裝飾'),0,8)
    group(T('Story decorations','故事裝飾'),8,13)
    const panel=el('div',root);panel.className='vcInspect188'
    const figure=el('div',panel);figure.className='vcFigure188'
    const card=el('div',panel);card.className='vcDetail188'
    card.role='status';card.setAttribute('aria-atomic','true')
    const title=el('h3',card)
    const note=el('p',card)
    const extra=el('strong',card)
    const error=el('p',panel);error.className='vMsg187';error.role='alert';error.hidden=true
    const use=button('',()=>go(),panel);use.id='charmUse188';use.className='go'
    const close=button(T('Back to My Home','返回我的家'),H.resume,root)
    close.id='charmBack188';close.className='vPlain187'
    function show(i){
      id=i
      for(const [k,b] of shelfList)b.setAttribute('aria-pressed',k===id)
      error.hidden=true
      title.textContent=name(id)
      if(years[id].length){
        const collected=years[id].map(gradeOf).join(T(', ','、'))
        note.textContent=T('Collected in ','在')+collected+T('','獲得')
        extra.textContent=current===id?T('Hanging in ','正在')+nameOf(buddy)+T('’s home','家中展示'):T('It can hang above the wardrobe.','可以掛在衣櫃上方。')
        use.textContent=current===id?T('Take down','收起裝飾'):T('Hang in My Home','掛在家裏')
        use.dataset.move=current===id?'remove':'hang'
      }else if(id<8){
        const close=daily===id
        note.textContent=close?T('Solve today’s three puzzles for this gift.','今天完成三道謎題，便可得到這款裝飾。'):T('Solve all three daily puzzles for a decoration.','每天完成三道謎題就能獲得一款裝飾。')
        extra.textContent=close?T('Today’s gift','今天的禮物'):daily>=0?T('Today · ','今天 · ')+name(daily):T('The gift changes as you collect.','收集後，下次會有另一款。')
        use.textContent=T('Today’s adventures','今天的冒險')
        use.dataset.move='daily'
      }else{
        const s=id-8,count=pages13[s].length
        const chapter=state.rainbow?.[year]?.library13?.books?.[s]?.chapter
        const past=Number.isInteger(chapter)&&chapter>=0&&chapter<=count?chapter:0
        note.textContent=T('Finish “','讀完《')+saga13[s][1+Number(zh)]+T('” to earn it.','》便可獲得。')
        extra.textContent=grade()+' · '+T('Chapters ','已讀 ')+past+'/'+count+T('',' 章')
        use.textContent=past?T('Continue the story','繼續閱讀'):T('Open this story','打開這個故事')
        use.dataset.move='story'
      }
      figure.replaceChildren()
      art(figure,112,106,()=>{
        rect(0,0,112,106,14,grad(0,106,'#18495c','#379586'))
        for(const [x,y,k] of [[14,22,.43],[97,13,.6],[17,79,.36],[89,92,.41]])A.spark(x,y,k)
        at(56,55,2.52,()=>pendant(id))
      })
    }
    function failed(type){
      error.hidden=false
      error.textContent=type==='changed'?T('This save changed. Reopen Adventure before hanging a decoration.','存檔已更改。請重新開啟冒險才掛上裝飾。'):type==='locked'?T('Collect this one first.','請先收集這款裝飾。'):T('Could not save. Nothing has moved.','未能儲存。裝飾仍在原處。')
    }
    function go(){
      if(!root.isConnected)return
      const why=beforeWrite()
      if(why){failed(why);return}
      if(years[id].length){
        const take=current===id
        const problem=setDisplay(take?-1:id)
        if(problem){failed(problem);return}
        H.open(take?T('Back on your shelf · ','已收好 · ')+name(id):T('Above the wardrobe · ','衣櫃上方 · ')+name(id))
        return
      }
      const previous=id
      if(id<8)today13()
      else{
        const s=id-8
        const books=ledger13()
        books.last=s;books.started=true
        save()
        chapter13(s)
      }
      if(dlg.open)H.frame('activity188',()=>open(from,previous),label)
    }
    show(id)
  }
  return {label,draw,name,pendant,hungAt,current,awards,card,open}
})()

;
/* village-puzzles.js */
// The picture book lives in the existing pupil's store. It never calls save(),
// awards village points, writes to a game record, or spends lesson stars.
window.VillagePuzzles=(()=>{
  'use strict'
  const codes=VillageStudio.sceneKeys
  const sizes=[[2,2],[3,2],[4,3],[5,4]]
  const sizeFor=y=>[0,0,1,1,2,2,3][y]??0
  const base=()=>key+'.home188.puzzles'
  const slot=(code,game,level)=>8*codes.indexOf(code)+4*game+level
  const props=id=>{
    if(!Number.isInteger(id)||id<0||id>=40)return null
    const code=codes[Math.floor(id/8)],game=(id>>2)&1,level=id&3
    const [cols,rows]=sizes[level],count=cols*rows
    return {code,game,level,cols,rows,count,id}
  }
  const blank=()=>({v:1,books:{},recent:{}})
  const range=n=>Array.from({length:n},(_,i)=>i)
  const faceList=(code,count)=>{
    const j=codes.indexOf(code)
    // A friend from the scene, then familiar stickers and village buddies.
    const choices=[
      [33,0,8,9,2,10,17,11,16,7],
      [34,2,1,4,3,12,14,6,17,19],
      [35,0,9,8,3,15,19,1,16,2],
      [36,4,2,6,5,12,13,1,11,15],
      [37,7,6,5,8,11,16,1,0,18]
    ]
    return choices[j].slice(0,count/2)
  }
  function shuffle(arr){
    const a=arr.slice()
    for(let i=a.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1))
      ;[a[i],a[j]]=[a[j],a[i]]
    }
    return a
  }
  function fresh(id){
    const {count,game,code}=props(id)
    if(game){
      const faces=faceList(code,count)
      const grid=shuffle(faces.concat(faces))
      // The easier boards keep the nearest cards apart if the shuffle allows.
      if(count===4&&grid[0]===grid[1])[grid[1],grid[2]]=[grid[2],grid[1]]
      return {grid,mask:0}
    }
    const positions=range(count)
    // Easy boards begin as disjoint swaps. Harder ones also have longer cycles.
    // Every board can be solved by swapping any two free tiles.
    const order=shuffle(positions)
    const grid=positions.slice()
    const span=count<=6?2:count===12?3:5
    for(let i=0;i<count;i+=span)for(let j=0;j<span;j++)
      grid[order[i+j]]=order[i+(j+1)%span]
    return {grid,mask:0}
  }
  const matches=(round,i)=>((round.mask>>i)&1)===1
  const frozen=(p,round,i)=>p.game?matches(round,i):round.grid[i]===i
  const score=(p,round)=>round.grid.reduce((n,_,i)=>n+Number(frozen(p,round,i)),0)/(p.game?2:1)
  const max=p=>p.count/(p.game?2:1)
  const done=(p,round)=>score(p,round)===max(p)
  function target(p,round,selected=-1){
    const first=Number.isInteger(selected)&&selected>=0&&selected<p.count&&!frozen(p,round,selected)?selected:
      round.grid.findIndex((_,j)=>!frozen(p,round,j))
    if(first<0)return []
    const other=p.game?round.grid.findIndex((f,j)=>j!==first&&f===round.grid[first]):round.grid[first]
    return [first,other]
  }
  // All coordinates are linear reading-order positions. A mis-pair leaves both
  // cards showing in the view until the pupil is ready. It is not a saved turn.
  function move(p,round,a,b){
    if(![a,b].every(i=>Number.isInteger(i)&&i>=0&&i<p.count&&!frozen(p,round,i))||a===b)return null
    const {grid,mask}=round
    if(p.game)return grid[a]===grid[b]?{grid:grid.slice(),mask:mask|(1<<a)|(1<<b)}:null
    const next=grid.slice()
    ;[next[a],next[b]]=[next[b],next[a]]
    return {grid:next,mask:0}
  }
  function valid(id,round){
    const p=props(id)
    if(!p||!round||!Array.isArray(round.grid)||round.grid.length!==p.count)return false
    const {grid,mask}=round
    if(!Number.isInteger(mask)||mask<0||mask>=(1<<p.count))return false
    if(!p.game)return !mask&&range(p.count).every(i=>grid.includes(i))
    return faceList(p.code,p.count).every(f=>{
      const i=grid.indexOf(f),j=grid.lastIndexOf(f)
      return i>=0&&i!==j&&matches(round,i)===matches(round,j)
    })
  }
  // Invalid or future formats are never replaced. If space runs out or a newer
  // copy exists on another tab, this page can still play without damaging it.
  const shadow=new Map()
  const readOnly=new Set()
  const same=(a,b)=>JSON.stringify(a||null)===JSON.stringify(b||null)
  function get(){
    const k=base()
    if(shadow.has(k))return shadow.get(k)
    try{
      const raw=localStorage.getItem(k)
      if(raw===null)return blank()
      if(raw.length>24576)throw Error()
      const obj=JSON.parse(raw)
      if(obj?.v!==1||!obj.books||typeof obj.books!=='object'||Array.isArray(obj.books)||
        !obj.recent||typeof obj.recent!=='object'||Array.isArray(obj.recent))throw Error()
      const data=blank()
      for(const [k,b] of Object.entries(obj.books)){
        const id=Number(k)
        if(!props(id)||String(id)!==k||!b||typeof b.won!=='boolean'||!(b.round===null&&b.won||valid(id,b.round)&&!done(props(id),b.round))){
          readOnly.add(base())
          continue
        }
        data.books[id]={won:b.won,round:b.round?{grid:b.round.grid,mask:b.round.mask}:null}
      }
      for(let y=1;y<=6;y++)if(props(obj.recent[y])&&data.books[obj.recent[y]])data.recent[y]=obj.recent[y]
      return data
    }catch{readOnly.add(k);return blank()}
  }
  function held(code,data=get()){
    const n=codes.indexOf(code)
    return n>=0&&range(8).some(i=>data.books[n*8+i]?.won)
  }
  function awards(data=get()){
    return codes.reduce((list,code,i)=>{if(held(code,data))list.push(33+i);return list},[])
  }
  function select(code){
    const data=get(),last=props(data.recent[year])
    if(!codes.includes(code)&&last)return last
    const chosen=codes.includes(code)?code:VillageStudio.read().picture
    if(last&&chosen===last.code)return last
    return props(slot(chosen,0,sizeFor(year)))
  }
  function put(id,prior,round){
    if(!valid(id,round)||document.getElementById('changed16'))return {saved:false,book:null}
    const k=base(),data=get(),latest=data.books[id]
    const solved=done(props(id),round)
    const book={won:!!(latest?.won||prior?.won||solved),round:solved?null:{grid:round.grid.slice(),mask:round.mask}}
    data.books[id]=book
    data.recent[year]=id
    if(!shadow.has(k)&&!readOnly.has(k)&&same(latest,prior)){
      try{
        const next=JSON.stringify(data)
        if(next.length>24576)throw Error()
        localStorage.setItem(k,next)
        if(localStorage.getItem(k)===next)return {saved:true,book}
      }catch{readOnly.add(k)}
    }
    shadow.set(k,data)
    return {saved:false,book}
  }
  const temporary=()=>readOnly.has(base())||shadow.has(base())
  return {sizes,sizeFor,props,slot,select,get,held,awards,put,fresh,score,max,done,move,frozen,target,valid,temporary}
})()

;
/* village-stamps.js */
// Painted stickers and reusable pieces for the picture games.
// The only sources are these drawings, original buddy art and earned decorations.
window.VillageStamps=(()=>{
  'use strict'
  const S=VillageStudio,C=VillageCharms,A=VillageMythArt
  const ink='#492e23',red='#db4057',salmon='#ff8162',yellow='#ffdf44',orange='#f8a221',sea='#17978f',mint='#80f4d4',blue='#154b6a',purple='#77439f',sky='#4cc9f3'
  const white='#fff8da'
  function gleam(x,y,k=1){
    at(x,y,k,()=>path('M-3 3Q-3-2 3-3',null,'#fffad8',2.4))
  }
  function eyes(x,y,c=ink){
    for(const d of [-1,1]){
      oval(x+d*6,y,1.8,2.9,c)
      oval(x+d*6-.3,y-1,.64,.82,'#fffde2')
    }
    at(x,y,1,()=>path('M-2.8 2.8Q0 6.9 2.8 2.8',null,c,1.4))
  }
  function butterfly(){
    for(const d of [-1,1]){
      g.save();g.scale(d,1)
      path('M1 0C20 -7 28 10 19 19Q10 28 1 9Z',grad(-3,26,'#ffc259','#ff754b'),ink,2.25)
      path('M2 -1Q2-16 13-21C25-28 35-13 24-2Q16 7 4 5Z',grad(-25,29,'#a1f3f5','#5299e8'),ink,2.25)
      path('M4-1Q10-12 17-13Q16-5 4-1',blue)
      oval(20,-15,3,3,white)
      oval(20,-6,2.3,2.3,white)
      oval(13,12,3.4,4.5,white,ink,1.5,.41)
      path('M1 -8Q0 -20 7 -24',null,ink,1.9)
      oval(7,-24,1.9,1.9,ink)
      g.restore()
    }
    oval(0,6,3.8,13,ink)
    oval(0,-6,5.3,5.2,ink)
    path('M-1-7L1-7M-1 3L1 3M-1 9L1 9',null,orange,1.6)
  }
  function sun(){
    for(let i=0;i<10;i++){
      g.save();g.rotate(i*pi/5)
      path('M-6 -18L0 -29L6 -18Z',i%2?yellow:orange,ink,1.7)
      g.restore()
    }
    oval(0,0,20,20,grad(-18,38,'#ffff94',yellow,orange),ink,2.1)
    gleam(-9,-11)
    eyes(0,1)
    for(const d of [-1,1])oval(11*d,6,3.4,1.7,'#fb8754')
  }
  function boat(){
    rect(-2.2,-27,4.4,39,1.9,'#cc712e',ink,1.65)
    path('M3 -26L17 -21L3 -16Z',red,ink,1.8)
    path('M-4 -22L-23 5H-4Z',white,blue,2)
    path('M3 -14L23 5H3Z',grad(-12,15,'#ff8c71',red),ink,2)
    path('M-26 10Q-2 14 26 8L18 21H-15Z',grad(9,12,sky,'#2d76af'),blue,2.2)
    path('M-16 15Q0 18 18 14',null,white,1.6)
    path('M-25 22Q-20 17-15 22T-5 22T5 22T15 22T25 22',null,blue,5.5)
    path('M-25 22Q-20 17-15 22T-5 22T5 22T15 22T25 22',null,mint,2.8)
    star(-10,-1,4,orange)
  }
  function float(){
    line(-7,4,-4,19,ink,1.9);line(7,4,4,19,ink,1.9)
    path('M-7 11Q-23-2-17-17C-11-32 11-32 17-17Q23 -2 7 11Z',grad(-22,30,'#ffb44e','#ff724f',red),ink,2)
    path('M-4 10C-13 -11-9-27 0-27C9-27 13 -11 4 10Z',grad(-20,28,white,yellow),ink,1.45)
    path('M-17 -5Q0 0 17 -5L15 1Q0 6-15 1Z',sea,ink,1.3)
    rect(-7.7,8,15.4,4.8,1.8,yellow,ink,1.5)
    rect(-6.5,17,13,10,3,'#cf7535',ink,1.9)
    path('M-5 21H5',null,'#ffca71',2)
    gleam(-10,-16,.92)
  }
  function fish(){
    path('M13 0Q18-12 27-15Q23 1 27 15Q19 14 13 4Z',grad(-14,27,yellow,salmon),ink,1.9)
    path('M-12-11Q-12-23 1-21Q7-18 8-10Z',salmon,ink,2)
    oval(-4,0,22,15.7,grad(-11,27,'#ffc34b','#ef6e42'),ink,2.2)
    path('M-9 -15Q-4 0-9 15L-2 15Q2 0-1 -15Z',white,ink,1.4)
    path('M6 -13Q12 0 6 13L12 10Q18 1 12 -10Z',white,ink,1.4)
    path('M-2 -1Q2-5 6-2Q8 6-2 7Z',salmon,ink,1.6)
    oval(-17,-3,3.7,4,ink)
    oval(-18,-4,1.3,1.3,white)
    path('M-23 5Q-20 9 -16 5',null,ink,1.6)
  }
  function heart(){
    path('M0 25C-46 -3-23 -38 0 -14C23 -38 46 -3 0 25Z',grad(-22,47,'#ff9c98','#ec345e','#bc2347'),'#71263d',2.25)
    path('M-19 -7Q-18 -17-9 -13',null,'#ffe0c7',3)
    A.spark(12,1,.65,'#fff0d3')
  }
  function starry(){
    const p='M0 -27L9 -11L28 -9L15 5L18 24L0 15L-18 24L-15 5L-28 -9L-9 -11Z'
    path(p,grad(-23,48,'#ffffa2',yellow,orange),ink,2.2)
    path('M-19 -5L-7 -7L-1 -18',null,'#ffffdc',2.3)
    eyes(0,1)
  }
  function moon(){
    path('M11 -26C-8-10 -1 11 26 9C17 31-12 31-23 10C-31 -8-15 -30 11-26Z',grad(-24,52,'#fff9c8',yellow,orange),ink,2.2)
    path('M-19 -7Q-17 0-11 -4M-15 3Q-12 7-8 5',null,ink,1.8)
    oval(-16,1,3,1.4,'#ff9766')
    oval(0,18,4,3,'#e68b36')
    oval(-6,13,2.3,1.9,'#e68b36')
    star(16,-12,9.2,ink);star(16,-12,6.2,white)
  }
  function bloom(){
    path('M-2 10Q-22 6-22 24Q-4 27-2 10M5 10Q12-11 26 -1Q25 13 5 10',grad(0,22,'#92d267',sea),ink,2)
    for(let i=0;i<5;i++){
      g.save();g.translate(0,-2);g.rotate(i*2*pi/5)
      path('M0 -1C-19 -8 -10 -30 0 -22C12 -29 18 -8 0 -1Z',grad(-23,27,'#ffdfd6','#ff849a',red),'#7d3b35',1.8)
      line(0,-7,0,-13,'#bf4156',1.15)
      g.restore()
    }
    oval(0,-2,8,8,grad(-10,16,white,yellow,orange),ink,1.8)
    gleam(-3,-5,.65)
  }
  function bee(){
    g.save();g.rotate(-.31)
    path('M-14-2Q-24-22-10-24Q-2-24 0-9Q8-26 18-18Q26-6 5-1Z',grad(-24,20,'#f8ffff','#b1e6fa'),blue,2)
    path('M17 3L29 7L17 11Z',ink,ink,1.7)
    oval(1,6,20,15,yellow,ink,2)
    path('M0 -9Q5 8 -1 21L5 21Q12 6 7-9ZM12-6Q17 7 12 18Q17 13 18 7Q18-3 12-6Z',ink)
    path('M-23 -13Q-19-12-18-6M-10 -16Q-8-12-10-7',null,ink,1.8)
    oval(-23,-13,2,2,ink);oval(-10,-16,2,2,ink)
    oval(-13,4,13.6,13.9,grad(-10,30,'#fffa99',orange),ink,2)
    at(-14,4,.88,()=>eyes(0,0));g.restore()
  }
  // One souvenir from each puzzle landscape.
  function frog(){
    path('M-5 19 Q-31 14-30 21 Q-21 32 11 27 Q21 27 28 20 L18 18 Q15 13-5 19Z','#21987c','#195245',1.8)
    for(const n of [-1,1]){
      const x=n*12
      oval(x,13,9,6,'#72ca60',ink,1.8)
    }
    oval(0,10,14,11,grad(-2,23,'#dcf28e','#60bd58'),ink,1.8)
    oval(0,13,8,6,'#fff7b0')
    for(const d of [-1,1]){
      oval(d*12,-15,9,9.5,'#97db5a',ink,2)
      oval(d*12,-16,6,6,'#fff7cf')
      oval(d*11,-16,3.5,4.9,ink)
      oval(d*11-1,-18,1.5,1.6,'#fff')
    }
    path('M-21-10C-36 10 31 12 22-10Q17-16 4-12Q0-14-5-12Q-15-16-21-10Z',grad(-15,22,'#bdf479','#70d76e'),'#3f3f24',1.9)
    path('M-6-5Q1-2 6-5Q0 6-6-5','#d96656',ink,1.65)
    for(const d of [-1,1]){
      oval(d*14,-6,4,2,'#ff957d')
      path(d<0?'M-13 10L-11 19L-17 21Q-16 26-5 22L-7 15':'M13 10L11 19L17 21Q16 26 5 22L7 15','#87db58',ink,1.65)
    }
    at(19,-17,.36,bloom)
  }
  function lighthouse(){
    path('M-9-15L-28-21V-9Z M10-15L28-21V-9Z','#ffdf64','#97481b',1.5)
    path('M-20 23Q-23 18-17 17L-15 12L0 8L13 12L21 14L23 20L15 23Z','#ad6845',ink,2)
    path('M-12 20L-8-9H8L12 20Z',grad(-9,29,'#fffbd7','#ebd4b5'),ink,1.9)
    path('M-8.4-6Q-2-3 8.4-6L9.6 2Q1 5-9.6 2Z M-11 9Q0 13 11 9L12 17Q2 21-12 17Z','#ea5542',ink,1.05)
    rect(-3,11,6,9,3,blue,ink,1.25)
    rect(-2,3.5,4,4.2,2,blue,ink,1)
    rect(-9,-20,18,10,1.7,'#fff990',ink,1.9)
    rect(-11,-11,22,4,1.7,sea,ink,1.8)
    path('M-13-20Q-5-27 0-27Q5-27 13-20Z',red,ink,1.9)
    oval(0,-28,2.3,2.3,orange,ink,1.2)
    A.spark(0,-15.7,.63,'#fff')
    path('M-27 19Q-19 26-12 20Q-4 24 4 20Q13 25 22 19L28 21C25 31-22 31-27 19Z',sky,blue,1.75)
    path('M-18 24Q-10 27-4 24M4 25Q12 27 19 24',null,white,1.5)
  }
  function mill(){
    path('M-11-3L-16 20Q0 23 16 20L11-3Z',grad(-3,26,'#fff7b3','#e8a368'),ink,1.7)
    path('M-16-3Q-12-17 0-17Q12-17 16-3Z',red,ink,1.8)
    path('M-5 21V16C-5 9 5 9 5 16V21Z',sea,ink,1.65)
    oval(2,17,1,.9,yellow)
    for(let j=0;j<4;j++){
      g.save()
      g.translate(0,-4);g.rotate(.51+pi*j/2)
      line(0,0,0,-25,ink,2)
      path('M0-7L7-12L7-26L0-26Z',grad(-26,20,'#fffdea','#f9bd61'),ink,1.6)
      line(1,-16,6,-16,'#bc6e32',1.25)
      line(1,-21,6,-21,'#bc6e32',1.25)
      g.restore()
    }
    oval(0,-4,4.4,4.4,yellow,ink,1.7);oval(0,-4,1.6,1.6,'#c86826')
    path('M-27 24Q-19 17-7 21Q6 18 26 23Q22 31-18 28Z','#81cf60',ink,1.75)
    at(-17,20,.36,bloom);at(16,22,.28,bloom)
  }
  function turtle(){
    const k='#0a4c4d'
    g.save();g.rotate(-.4)
    path('M-16-7Q-34-19-23-1L-14 1M-10-9Q-20-28-7-21Q0-17 0-10',mint,k,1.8)
    path('M-19 2Q-33 9-27 13Q-18 15-12 3M-2 3Q-6 28 9 18Q17 12 8 2',grad(2,20,'#bdffd2','#22bb9d'),k,1.8)
    path('M-22 0C-22-21 2-25 9-4L9 3L-7 7L-20 4Z',grad(-19,23,'#adf26f','#1fa87b'),k,2)
    path('M-13-14L-7-15L-2-8L-6-2L-13-4L-15-10Z M-20-4L-13-4M-2-8L6-10 M-6-2L-7 3',null,k,1.35)
    path('M-23 0Q-6 6 11-2Q14 8-8 8Q-24 6-23 0Z','#ffe998',k,1.6)
    oval(16,-4,11.5,11,grad(-15,22,'#b0fbc0','#52d6aa'),k,1.9)
    oval(20,-6,3.1,4,ink);oval(19,-7,1.2,1.4,'#fff')
    path('M22 1Q24 3 26 0',null,k,1.35)
    oval(13,-1,3,1.5,'#ff9089')
    g.restore()
    oval(25,-24,3,3,'#b2f5fe',blue,1.55)
    oval(17,-28,1.65,1.65,'#c4ffff',blue,1.15)
  }
  function tent(){
    path('M-29 20L-8-14L10-14L28 20L8 24Z',grad(-13,38,'#feee8e','#fc9953'),ink,1.8)
    path('M-8-14L10-14L28 20L8 24Z',grad(-14,38,'#fdab66','#da4d47'),ink,1.8)
    path('M-18 21L-8 1L0 23Z',blue,ink,1.8)
    path('M-28 23L-6-17M-10-18L11 25',null,ink,1.8)
    line(-8,-14,-8,-29,ink,1.9)
    path('M-8-28L7-24L-8-20Z',mint,ink,1.6)
    for(const color of ['#fff296','#ffca5d','#fad884']){
      const i=['#fff296','#ffca5d','#fad884'].indexOf(color)
      oval(4+i*5,3,1.75,1.75,color,ink,.9)
    }
    star(19,-19,8,ink);star(19,-19,5.7,'#ffe854')
    at(-21,-10,.78,()=>A.spark(0,0,.9,'#fff982'))
    path('M-23 26Q-6 23 17 27',null,'#61a545',3.25)
  }
  const gifts=[frog,lighthouse,mill,turtle,tent]
  const giftsNames=[['Lily pad frog','荷葉蛙'],['Lighthouse','燈塔'],['Windmill','風車'],['Sea turtle','海龜'],['Starry tent','星空帳篷']]
  const paint=[butterfly,sun,boat,float,fish,heart,starry,moon,bloom,bee]
  const titles=[
    ['Butterfly','蝴蝶'],['Sun','太陽'],['Sailboat','帆船'],['Balloon','熱氣球'],['Fish','小魚'],
    ['Heart','愛心'],['Star','星星'],['Moon','月亮'],['Blossom','花朵'],['Bee','蜜蜂']
  ]
  const allowed=(i,earned,puzzles)=>Number.isInteger(i)&&i>=0&&(i<20||i<33&&earned.includes(i-20)||i>=33&&i<38&&(puzzles||VillagePuzzles.awards()).includes(i))
  const name=i=>i<10?T(...titles[i]):i<20?nameOf(i-10):i<33?C.name(i-20):T(...giftsNames[i-33])
  function sketch(i){
    if(i<10)paint[i]()
    else if(i<20){
      const old=pose15
      try{pose15=7;at(0,23,.479,()=>bear(0,0,0,1.05,true,i-10))}
      finally{pose15=old}
    }else if(i<33)C.draw(i-20)
    else gifts[i-33]()
  }
  // Outline from a separate silhouette, so the white edge also follows hair,
  // paws, wings and hats. Keep at most one cached outfit per buddy.
  const cache=new Map()
  function piece(i){
    const person=i>=10&&i<20?i-10:-1
    const costume=person<0?'':JSON.stringify([trailHat(person),layerSet(person),VillageHome.layer(person,''),classic])
    let old=cache.get(i)
    if(old?.costume===costume)return old.canvas
    // Reusing an accelerated sticker can move the entire room to a different
    // rendering path on the next redraw. These small stamp masters are static.
    const paper=()=>{
      const c=document.createElement('canvas')
      c.width=c.height=216
      c.getContext('2d',{willReadFrequently:true})
      return c
    }
    const ink=paper(),shadow=paper(),canvas=paper()
    S.paper(ink,72,72,()=>at(36,36,1,()=>sketch(i)))
    const mask=shadow.getContext('2d'),out=canvas.getContext('2d')
    mask.drawImage(ink,0,0);mask.globalCompositeOperation='source-in'
    mask.fillStyle='#fffeef';mask.fillRect(0,0,216,216)
    for(let n=0;n<12;n++){
      const a=TAU*n/12
      out.drawImage(shadow,Math.round(Math.cos(a)*6),Math.round(Math.sin(a)*6))
    }
    out.drawImage(ink,0,0)
    const master=paper()
    master.getContext('2d').putImageData(out.getImageData(0,0,216,216),0,0)
    cache.set(i,{costume,canvas:master})
    return master
  }
  function draw(i,x,y,side,flip=false){
    if(!Number.isInteger(i)||i<0||i>37)return
    const c=piece(i)
    g.save()
    try{
      g.translate(x,y);if(flip)g.scale(-1,1)
      g.drawImage(c,-side/2,-side/2,side,side)
    }finally{g.restore()}
  }
  function stickerIcon(){
    g.save();g.rotate(-.1)
    rect(-23,-23,46,46,7,grad(-23,45,'#fff9cf','#fae4aa'),'#70462d',2.4)
    draw(0,-1,-2,45)
    path('M22 9H14Q10 9 10 14V22Z',white,'#70462d',1.9)
    g.restore()
  }
  return {name,allowed,sketch,draw,piece,stickerIcon}
})()

;
/* village-games.js */
// Two quiet ways to play with a painting. No timer, purchase or penalty.
window.VillageGames=(()=>{
  'use strict'
  const S=VillageStudio,H=VillageHome,A=VillageMythArt,P=VillagePictures,F=VillageStamps,R=VillagePuzzles
  const codes=S.sceneKeys
  const label=()=>T('Picture puzzles','圖片遊戲')
  const names=()=>T(['Swap tiles','Find pairs'],['交換拼圖','尋找配對'])
  const prize=code=>33+codes.indexOf(code)
  const levels=()=>R.sizes.map(([c,r])=>c*r)
  const line=(what,n)=>what?T(n/2+' pairs',n/2+' 對'):T(n+' tiles',n+' 塊')
  const totalText=(p,n)=>p.game?T(n+'/'+R.max(p)+' pairs',n+'/'+R.max(p)+' 對'):T(n+'/'+p.count+' in place',n+'/'+p.count+' 塊已放好')
  const story=(code,game)=>game?T('Tap two cards with the same picture.','找出兩張圖案相同的卡。'):({
    falls:T('Join the waterfall from the cliff to the pool.','把瀑布從山崖拼到水潭。'),
    harbour:T('Put the lighthouse back together.','把燈塔拼回來。'),
    hill:T('Put the windmill back on its hill.','把風車拼回山丘上。'),
    reef:T('Follow the sunbeams down to the sand.','沿着陽光拼到海底的沙地。'),
    camp:T('Help the campers find their tent.','幫露營的朋友找回帳篷。')
  }[code])
  function pieces(){
    const dark='#473024'
    g.save();g.rotate(-.12)
    path('M-24-17Q-24-21-20-21H-6C-12-34 11-34 6-21H15V-7C28-12 28 11 15 6V20H2C7 8-16 8-11 20H-24V8C-12 13-12-10-24-5Z',grad(-20,38,'#a7f7da','#2ab99a'),dark,2.3)
    path('M-19-15H-10 M-19 10V15',null,'#fcffd5',2.6)
    g.translate(13,12);g.rotate(.33)
    rect(-13,-13,26,26,5,grad(-12,24,'#fff6b0','#ffb144'),dark,2.1)
    star(0,0,9.5,dark);star(0,0,6.7,'#fff8dd');g.restore()
  }
  function cards(){
    g.save()
    g.rotate(-.21);g.translate(-6,-1)
    rect(-16,-21,32,42,5,'#54b0bd','#293c56',2.2)
    rect(-12,-17,24,34,3,null,'#fffabf',1.35)
    g.rotate(.34);g.translate(13,3)
    rect(-16,-20,32,40,5,'#fff8d3','#442a31',2)
    F.draw(8,0,0,32)
    g.restore()
  }
  function add(actions,artButton){
    const b=artButton(actions,'games188',label(),'',()=>open(),pieces)
    b.ariaLabel=label()+' · '+names().join(T(' or ','或'))
  }
  function fromPicture(parent,code,back,overlay){
    const b=button(T('Play with this picture','玩這幅圖的遊戲'),()=>{
      const key=code(),items=overlay?.()||[]
      open(key,back,S.picturesName,null,{code:key,kind:items.length?1:0,items})
    },parent)
    b.className='vpSub188';b.id='puzzleIn188'
  }
  function card(parent){
    const data=R.get(),n=R.awards(data).length
    const b=button('',()=>open(null,()=>VillageStatus.open(2,'gameShelf188'),VillageStatus.label),parent)
    b.id='gameShelf188'
    const heading=el('span',b)
    el('strong',heading,T('Picture stickers','遊戲貼紙'))
    el('b',heading,n+'/5 ›')
    const icons=el('span',b);icons.className='vgTokens188'
    for(const code of codes){
      const has=R.held(code,data)
      const item=el('span',icons)
      item.className=has?'vgEarned188':''
      const c=S.sheet(item,64,64,2)
      S.paper(c,64,64,()=>F.draw(prize(code),32,32,64))
      const name=(has?T('Collected · ','已收集・'):T('Still to find · ','待收集・'))+F.name(prize(code))
      item.role='img';item.ariaLabel=item.title=name
      if(has)el('i',item,'✓').ariaHidden='true'
    }
    const detail=n===5?T('You found all five! Play again for fun.','集齊五張了！再玩一次吧。'):T('Play either game to win a sticker for each picture.','每幅圖完成一款遊戲，可得一張貼紙。')
    el('small',b,R.temporary()?S.warning():detail)
  }
  function sign(parent,j){
    const c=S.sheet(parent,56,56,2)
    S.paper(c,56,56,()=>at(28,28,.92,j===0?pieces:cards))
    const span=el('span',parent)
    el('strong',span,names()[j])
    return el('small',span)
  }
  // A selected drawing changes only the image under the pieces. This keeps
  // a half-finished board, matched pairs and sticker ownership intact.
  const artNames=()=>T(['Original','Framed','My stickers','Portrait'],['原畫','掛畫','我的貼紙','伙伴相片'])
  const sameArt=(a,b)=>JSON.stringify(a||[])===JSON.stringify(b||[])
  function editions(st,album,incoming){
    const choices={}
    for(const code of codes){
      const source=code===incoming?.code?incoming:null
      const wall=code===st.picture?st.frame:[]
      const photo=source?.kind===3&&source.portrait?.code===code?VillagePortrait.clean(source.portrait):st.portrait?.code===code?st.portrait:null
      const layers=[[],wall,album.pages[code]||[],photo?.frame||[]]
      if(source&&[1,2].includes(source.kind))layers[source.kind]=VillageMake.clean(source.items)
      let kind=source?.kind??st.puzzleArt?.[code]??(photo?3:wall.length?1:layers[2].length?2:0)
      if(kind===3?!photo:kind&&!layers[kind]?.length)kind=0
      const merged=layers[1].length&&sameArt(layers[1],layers[2])
      const available=[0,1,2].filter(i=>i===0||(layers[i].length&&(!merged||i===(kind===1?1:2))))
      if(photo)available.push(3)
      choices[code]={code,kind,available,layers,photo,previous:st.puzzleArt?.[code]}
    }
    return choices
  }
  function keepArt(choice){
    if(choice.available.length===1)return true
    const current=S.read(),{kind,code}=choice
    // Another tab can change the room or edit that drawing. The pupil can
    // still play their preview. Never roll back a newer picture or preference.
    if(kind===1&&(current.picture!==code||!sameArt(choice.layers[kind],current.frame)))return false
    if(kind===2&&!sameArt(choice.layers[kind],VillageMake.read().pages[code]))return false
    if(kind===3&&!sameArt(choice.photo,current.portrait))return false
    if(current.puzzleArt?.[code]===kind)return !S.sessionOnly()
    if(current.puzzleArt?.[code]!==choice.previous)return false
    return S.change({puzzleArt:{...current.puzzleArt,[code]:kind}})
  }
  function artwork(choice){
    if(choice.portrait)return VillagePortrait.draw(choice.portrait)
    S.paintScene(choice.code,0,0,360,240)
    if(choice.items?.length)VillageMake.paint(choice.items)
  }
  function describeArt(choice){
    if(choice.portrait)return VillagePortrait.words(choice.portrait)
    return choice.items?.length?
      artNames()[choice.kind]+' · '+VillageMake.words(choice.code,choice.items):P.alt(choice.code)
  }
  const snapshot=choice=>({code:choice.code,kind:choice.kind,items:choice.layers[choice.kind],portrait:choice.kind===3?choice.photo:null})
  function open(initial,back=H.resume,from=H.label,preset,incoming){
    let p=preset||R.select(initial)
    const root=H.page(label(),'playroom',back,from)
    root.classList.add('vgMenu188')
    const st=S.read(),album=VillageMake.read(),optionsFor=editions(st,album,incoming)
    const board=el('div',root);board.className='vgIntro188'
    const view=P.makeScene(board)
    const intro=el('div',board);intro.className='vgBanner188'
    const title=el('strong',intro)
    const status=el('span',intro)
    const menu=el('div',root);menu.className='vgSetup188'
    const row=P.grouping(menu,'vgChoices188',T('Choose a game','選擇遊戲'))
    const modes=names().map((name,j)=>{
      const b=button('',()=>select(p.code,j,p.level),row)
      b.dataset.game188=j
      return {b,info:sign(b,j)}
    })
    const box=el('div',menu);box.className='vgSize188'
    const sizeLabel=el('b',box)
    const options=P.grouping(box,'vgLevels188',T('Puzzle size','遊戲大小'))
    const sizes=levels().map((n,i)=>{
      const b=button('',()=>select(p.code,p.game,i),options)
      b.dataset.level188=i
      return b
    })
    const go=button('',()=>{
      if(go.disabled||!root.isConnected||document.getElementById('changed16'))return
      const choice=optionsFor[p.code]
      play(p,back,from,snapshot(choice),!keepArt(choice))
    },menu)
    go.id='puzzleGo188';go.className='vGo187'
    const prizeBox=el('div',menu);prizeBox.className='vgPrize188'
    const icon=S.sheet(prizeBox,72,72,3)
    const texts=el('span',prizeBox)
    const prizeTitle=el('strong',texts)
    const prizeNote=el('small',texts)
    const stickers=button(T('Use','使用'),()=>studio(p,back,from),prizeBox)
    stickers.id='usePrize188'
    const note=el('p',menu);note.className='vMsg187';note.role='status';note.hidden=true
    const strip=P.makeStrip(board,st,codes,p.code,code=>select(code,p.game,p.level),code=>{
      const {items,portrait}=snapshot(optionsFor[code])
      if(items.length)VillageMake.paint(items)
      if(portrait)P.decorate(code,portrait.pose,portrait.guest)
    })
    const versions=P.grouping(board,'vgLayers188',T('Choose a picture for your puzzle','為拼圖選擇圖畫'))
    const paintButtons=artNames().map((text,kind)=>{
      const b=button(text,()=>{
        const choice=optionsFor[p.code]
        if(!choice.available.includes(kind)||choice.kind===kind)return
        choice.kind=kind
        strip.paint(p.code)
        select(p.code,p.game,p.level)
      },versions)
      b.dataset.layer188=kind
      return b
    })
    const layersNote=el('span',versions,T('Switch pictures and keep your moves.','更換畫面，保留遊戲進度。'))
    VillageDetective.link(menu,'spyGames188',null,()=>{
      open(p.code,back,from,p,snapshot(optionsFor[p.code]))
      document.getElementById('spyGames188')?.focus({preventScroll:true})
    },label)
    const desc=el('span',root);desc.className='vgSr188';desc.role='status';desc.setAttribute('aria-atomic','true')
    function select(code,game,level){
      p=R.props(R.slot(code,game,level))
      const data=R.get(),record=data.books[p.id]
      strip(code)
      for(const b of board.querySelectorAll('[data-pick188]')){
        const k=b.dataset.pick188,earned=R.held(k,data)
        b.classList.toggle('held188',earned)
        b.ariaLabel=b.title=S.nameFor(k)+(earned?T(' · Sticker collected','・已獲得貼紙'):'')
      }
      for(const [j,{b,info}] of modes.entries()){
        P.mark(b,game===j)
        const won=sizes.reduce((n,_,i)=>n+Number(!!data.books[R.slot(code,j,i)]?.won),0)
        info.textContent=won?T(won+'/4 sizes done',won+'/4 種已完成'):j?T('Match the cards','找出相同的圖案'):T('Fix the picture','把圖畫拼好')
      }
      const choice=optionsFor[code],selected=snapshot(choice)
      versions.hidden=choice.available.length<2
      versions.classList.toggle('vgFour188',choice.available.length>3)
      versions.style.setProperty('--variants',choice.available.length)
      for(const [kind,b] of paintButtons.entries()){
        b.hidden=!choice.available.includes(kind)
        P.mark(b,choice.kind===kind)
      }
      layersNote.hidden=!record?.round
      title.textContent=S.nameFor(code)
      status.textContent=selected.portrait&&!game?T('Put the portrait back together.','把伙伴相片拼好。'):selected.items.length&&!game?
        T('Put your stickers back together.','把你的貼紙畫重新拼好。'):story(code,game)
      sizeLabel.textContent=game?T('How many pairs?','想配多少對？'):T('How many tiles?','想拼多少塊？')
      for(const [i,b] of sizes.entries()){
        const rec=data.books[R.slot(code,game,i)]
        const n=levels()[i]
        b.replaceChildren()
        el('span',b,String(game?n/2:n))
        if(rec?.round||rec?.won)el('i',b,rec.round?'▶':'✓').ariaHidden='true'
        b.ariaLabel=line(game,n)+(rec?.round?T(' · In progress','・進行中'):rec?.won?T(' · Completed','・已完成'):'')
        P.mark(b,i===level)
      }
      go.textContent=(record?.round?T('Continue','繼續'):record?.won?T('Play again','再玩一次'):T('Play','開始'))+' · '+
        (record?.round?totalText(p,R.score(p,record.round)):line(game,p.count))+' ›'
      S.paper(icon,72,72,()=>F.draw(prize(code),36,36,72))
      const earned=R.held(code,data)
      stickers.hidden=!earned
      stickers.ariaLabel=T('Use sticker · ','使用貼紙・')+F.name(prize(code))
      prizeBox.classList.toggle('held188',earned)
      prizeTitle.textContent=(earned?'✓ ':'')+F.name(prize(code))
      prizeNote.textContent=earned?T('Yours in Sticker studio','已收藏在貼紙畫室'):T('Finish either game to win this sticker.','完成其中一款遊戲，贏取這張貼紙。')
      note.hidden=!R.temporary()
      note.textContent=note.hidden?'':S.warning()
      desc.textContent=[title.textContent,versions.hidden?'':artNames()[selected.kind],names()[game],go.textContent,prizeTitle.textContent].filter(Boolean).join(' · ')
      view.paint(code,st,describeArt(selected),()=>artwork(selected),ok=>{go.disabled=!ok})
    }
    select(p.code,p.game,p.level)
    S.ownView(view.close)
  }
  function studio(p,back,from){
    const i=prize(p.code)
    if(document.getElementById('changed16'))return
    if(!R.held(p.code)){open(p.code,back,from,p);return}
    if(back?.withPrize){back.withPrize(p.code,i);return}
    VillageMake.open(p.code,()=>open(p.code,back,from,p),label,{pages:{},tab:2,feature:i})
  }
  function paintBack(ctx,code){
    const accent=['#0d695e','#156481','#327354','#255984','#584c8c'][codes.indexOf(code)]
    S.paper(ctx,150,100,()=>{
      rect(0,0,150,100,0,grad(0,100,accent,'#132f49'))
      for(let i=-45;i<195;i+=24){
        line(i,0,i+42,100,'#b5fffc1a',2)
        line(i+42,0,i,100,'#b5fffc1a',2)
      }
      rect(6,6,138,88,8,null,'#aadecf',2)
      for(const i of [19,131])for(const j of [18,82])A.spark(i,j,.55,'#ffe994')
      oval(75,50,35,35,'#fffbd71a','#ffdf97',2.3)
      oval(75,50,28,28,'#122d4773')
      // A paw print, not the picture on the other side.
      for(let j=0;j<4;j++){
        const x=75+(j-1.5)*11
        oval(x,32+Math.abs(j-1.5)*8.5,4.5,6.5,'#ffe297')
      }
      path('M60 58Q75 32 90 58Q99 73 79 67Q75 66 71 67Q52 73 60 58Z','#ffdf93')
    })
  }
  function play(p,back,from,photo,oneTime=false){
    const {code,id,game,count,cols,rows}=p
    const title=()=>names()[game]
    const menu=()=>open(code,back,from,p,photo)
    const root=H.page(title(),'activity188',menu,label)
    root.classList.add('vgPage188',game?'vgPairs188':'vgTiles188')
    root.style.setProperty('--cols',cols);root.style.setProperty('--rows',rows)
    root.dataset.format188=String(cols)
    const st=S.read(),data=R.get(),prizeId=prize(code)
    const existing=R.held(code,data)
    root.dataset.puzzleArt188=photo.kind
    let record=data.books[id],round=record?.round||R.fresh(id)
    let selected=-1,miss=[],assist=[],marked=false,peek=false,ready=false,won=false
    let live=true,drag=null,skip=null,atKey=round.grid.findIndex((_,i)=>!R.frozen(p,round,i))
    const left=el('div',root);left.className='vgBoardWrap188'
    const area=P.makeScene(left)
    const grid=P.grouping(area.frame,'vgGrid188',title()+' · '+S.nameFor(code))
    grid.id='board188'
    const keys=el('span',left,T('Use the arrow keys to move. Press Enter or Space to pick a tile.','用方向鍵移動，按 Enter 或空白鍵選擇。'))
    keys.id='gridKeys188';keys.className='vgSr188'
    grid.setAttribute('aria-describedby',keys.id)
    const right=el('div',root);right.className='vgGuide188'
    const top=el('div',right);top.className='vgTop188'
    const scene=el('strong',top,S.nameFor(code))
    const countLabel=el('b',top)
    countLabel.id='puzzleCount188'
    const track=el('div',right);track.className='vgTrack188';track.ariaHidden='true'
    const progress=el('span',track)
    const hintBox=el('div',right);hintBox.className='vgWords188'
    const face=S.sheet(hintBox,76,78,2)
    const feedback=el('p',hintBox);feedback.id='gameTip188';feedback.role='status';feedback.setAttribute('aria-atomic','true')
    const moves=el('div',right);moves.className='vgTools188'
    const example=button('',see,moves,0,false)
    example.id='peek188'
    const sample=S.sheet(example,108,72,2)
    const peekText=el('span',example,T('See picture','看原圖'))
    const hint=button(T('Hint','提示'),guide,moves)
    hint.id='gameHelp188'
    const countOn=button(T('Numbers','顯示數字'),toggle,moves,0,false)
    countOn.id='gameNumbers188'
    const seen198=new Set()
    if(game){
      countOn.textContent=T('Seen cards','已看卡牌')
      countOn.ariaLabel=T('Mark cards you have seen with a dot','用圓點標記已翻看過的卡牌')
    }
    const turn=button(T('Turn back','翻回背面'),fold,moves)
    turn.id='turnBack188';turn.hidden=!game
    const earlier198=[]
    const restore198=button(T('Undo swap','復原交換'),()=>{
      if(!active()||peek||drag||game||!earlier198.length)return
      const byKey=restore198.matches(':focus-visible'),last=earlier198.pop()
      round=last.round
      selected=-1;assist=[];miss=[]
      saveRound()
      tell(T('Tiles put back. Look for matching edges.','已放回原位。找找哪些邊可以拼在一起。'))
      display()
      showMove198(last.a,last.b)
      if(!earlier198.length)navigate(last.a,byKey)
    },moves)
    restore198.id='undoSwap198';restore198.hidden=!!game;restore198.disabled=true
    function showMove198(a,b){
      if(!lively()||!active()||peek)return
      for(const j of [a,b]){
        const {b:cell,c}=items[j]
        if(!cell.isConnected||!c.animate||c.hidden)continue
        for(const a of c.getAnimations())if(a.id==='fit198')a.cancel()
        c.animate([{transform:'scale(.86)',opacity:.68},{transform:'scale(1)',opacity:1}],{id:'fit198',duration:220,easing:'ease-out'})
      }
    }
    const choose=button(T('Choose another','選其他遊戲'),menu,right)
    choose.id='gameBack188';choose.className='vPlain187'
    const notice=el('p',right);notice.className='vMsg187';notice.role='status';notice.hidden=true
    if(oneTime){
      notice.hidden=false
      notice.textContent=T('This picture is for this game only. Your other artwork is safe.','這幅圖只用於這次遊戲。其他作品仍然保留。')
    }
    const prizePanel=el('div',right);prizePanel.className='vgWin188';prizePanel.hidden=true
    const backArt=drawing(300,200)
    if(game)paintBack(backArt,code)
    const items=Array.from({length:count},(_,i)=>{
      const b=button('',e=>attempt(i,e),grid)
      b.tabIndex=atKey===i?0:-1
      b.dataset.cell188=i
      const c=S.sheet(b,100,100,2)
      const chip=el('span',b);chip.ariaHidden='true'
      const corner=el('i',b);corner.ariaHidden='true'
      b.onfocus=()=>navigate(i,false)
      b.onkeydown=e=>walk(i,e)
      if(!game){
        b.onpointerdown=e=>press(i,e)
        b.onpointermove=e=>slide(e)
        b.onpointerup=e=>lift(e)
        b.onpointercancel=e=>lift(e,true)
        b.onlostpointercapture=e=>lift(e,true)
      }
      return {b,c,chip,corner}
    })
    function drawing(width,height){
      const c=document.createElement('canvas');c.width=width;c.height=height
      return c
    }
    const active=()=>live&&root.isConnected&&dlg.open&&ready&&!won&&!document.getElementById('changed16')
    const free=i=>Number.isInteger(i)&&i>=0&&i<count&&!R.frozen(p,round,i)
    const where=i=>{
      const a=Math.floor(i/cols)+1,b=i%cols+1
      return T('Row '+a+', column '+b,'第'+a+'行第'+b+'列')
    }
    function tell(message,mood=0){
      feedback.textContent=message
      S.paper(face,76,78,()=>S.buddyArt(buddy,38,71,.64,mood===1?7:mood===2?2:0,1.13))
    }
    function intro(){
      return game?T('Tap two cards. Find a pair to uncover the picture.','點兩張卡，配成一對就能看見下面的圖畫。'):
        T('Tap two tiles to swap them. A tick means it fits!','點兩塊拼圖交換位置。打勾的已放好。')
    }
    function markProgress(){
      const n=R.score(p,round)
      countLabel.textContent=totalText(p,n)
      progress.style.width=n/R.max(p)*100+'%'
      if(R.temporary()){
        notice.hidden=false;notice.textContent=S.warning()
      }
    }
    function drawTile(canvas,source){
      const w=area.canvas.width/cols,h=area.canvas.height/rows
      if(canvas.width!==w)canvas.width=w
      if(canvas.height!==h)canvas.height=h
      const c=canvas.getContext('2d')
      c.drawImage(area.canvas,source%cols*w,Math.floor(source/cols)*h,w,h,0,0,w,h)
    }
    function cardFace(canvas,source){
      if(canvas.width!==300)canvas.width=300
      if(canvas.height!==200)canvas.height=200
      if(source<0){
        canvas.getContext('2d').drawImage(backArt,0,0)
      }else{
        S.paper(canvas,150,100,()=>{
          rect(0,0,150,100,0,grad(0,100,'#fffff0','#ffdda1'))
          rect(6,6,138,88,8,null,'#d28a39',2)
          F.draw(source,75,50,98)
        })
      }
    }
    function display(){
      if(!active())return
      markProgress()
      example.setAttribute('aria-pressed',String(peek))
      peekText.textContent=peek?T('Back to game','返回遊戲'):T('See picture','看原圖')
      P.mark(countOn,marked)
      grid.hidden=peek
      grid.classList.toggle('vgNoMotion188',!lively())
      area.canvas.ariaHidden=peek?'false':'true'
      hint.disabled=countOn.disabled=peek
      turn.disabled=peek||!miss.length&&selected<0
      restore198.disabled=!!game||peek||!earlier198.length
      root.classList.toggle('vgPeeking188',peek)
      for(const [i,{b,c,chip,corner}] of items.entries()){
        const fixed=!free(i),picked=selected===i,guide=assist.includes(i),wrong=miss.includes(i)
        const visited198=game&&marked&&seen198.has(i)&&!fixed&&!picked&&!wrong&&!guide
        const up=picked||wrong,home198=!game&&marked&&selected>=0&&i===round.grid[selected]
        const source=round.grid[i]
        const state=fixed?'fixed':picked?'selected':wrong?'miss':'free'
        b.className='vgCell188 '+(guide?'vgAssist188 ':'')+(lively()?'vgAnimate188':'')
        b.dataset.state=state
        b.classList.toggle('vgTo198',home198)
        b.classList.toggle('vgSeen198',!!visited198)
        b.setAttribute('aria-pressed',String(picked))
        b.setAttribute('aria-disabled',String(fixed))
        b.tabIndex=i===atKey?0:-1
        let desc=where(i)
        const renderKey=game?(fixed?'f':up?'c'+source:'b'):'t'+source
        if(c.dataset.shown!==renderKey){
          c.dataset.shown=renderKey
          if(game){
            if(fixed)c.hidden=true
            else{c.hidden=false;cardFace(c,up?source:-1)}
          }else drawTile(c,source)
        }
        if(game)desc+=' · '+(fixed?T('Pair found','已配對')+' · '+F.name(source):up?F.name(source):T('Face down','牌背'))
        else{
          desc+=' · '+T('Tile ','拼圖 ')+(source+1)
          if(marked)desc+=T(' · Goes to ','・放到')+where(source)
          if(fixed)desc+=T(' · In place','・已放好')
        }
        if(wrong)desc+=T(' · Different','・不同')
        if(guide)desc+=T(' · Hint','・提示')
        if(visited198)desc+=T(' · Seen before','・曾經翻開')
        if(home198)desc+=T(' · Destination for selected tile','・已選拼圖的位置')
        b.ariaLabel=desc
        chip.hidden=!!game||!marked
        chip.textContent=marked&&!game?String(source+1):''
        corner.textContent=guide?'★':fixed?'✓':picked?(game?'1':'◆'):home198?'◎':wrong?'×':visited198?'•':''
        if(game&&up&&lively()&&b.dataset.wasUp!=='yes'&&typeof c.animate==='function'){
          c.animate([{transform:'scaleX(.38)'},{transform:'scaleX(1)'}],{duration:170,easing:'ease-out'})
        }
        b.dataset.wasUp=up?'yes':'no'
      }
    }
    function navigate(i,focus=true){
      if(i<0||i>=count||won)return
      if(items[atKey])items[atKey].b.tabIndex=-1
      atKey=i
      items[i].b.tabIndex=0
      if(focus)items[i].b.focus({preventScroll:true})
    }
    function walk(i,e){
      if(e.isComposing||e.metaKey||e.altKey||!active())return
      if(e.key==='Escape'&&drag){e.preventDefault();cancelDrag();return}
      if(e.key==='Home'||e.key==='End'){
        e.preventDefault();navigate(e.key==='Home'?0:count-1);return
      }
      if((e.key==='Enter'||e.key===' ')&&e.repeat){e.preventDefault();return}
      const dx=i%cols,dy=Math.floor(i/cols)
      const deltas={ArrowLeft:dx?-1:0,ArrowRight:dx<cols-1?1:0,ArrowUp:dy?-cols:0,ArrowDown:dy<rows-1?cols:0}
      if(Object.hasOwn(deltas,e.key)){
        e.preventDefault();navigate(i+deltas[e.key])
      }
    }
    function saveRound(){
      const result=R.put(id,record,round)
      if(result.book)record=result.book
      if(!result.saved){notice.hidden=false;notice.textContent=S.warning()}
    }
    function chooseFirst(i){
      selected=i
      if(assist.length&&!assist.includes(i))assist=[]
      if(game)tell(F.name(round.grid[i])+T(' · Find the other one.','・找找另一張。'))
      else if(assist.includes(i))tell(T('Swap with the other star.','和另一顆星星交換。'),2)
      else if(marked)tell(T('Move tile '+(round.grid[i]+1)+' to '+where(round.grid[i])+'. Look for the ring.','把第 '+(round.grid[i]+1)+' 塊拼圖移到'+where(round.grid[i])+'。找找圓圈。'),2)
      else tell(T('Choose a second tile to swap.','再選一塊交換。'))
      display()
    }
    function attempt(i,e){
      if(!active()||peek||drag)return
      if(e?.detail&&skip&&performance.now()<skip.until){skip=null;return}
      if(!free(i)){
        tell(game?T('That pair is already together. Try a covered card.','這一對已配好了。試試未翻開的卡。'):T('This tile fits. Choose one without a tick.','這塊已放好，選一塊沒有勾號的。'),1)
        return
      }
      navigate(i,false)
      if(miss.length){
        const same=miss.includes(i)
        miss=[];assist=[]
        if(same){fold();return}
      }
      if(game)seen198.add(i)
      if(selected===i){fold();return}
      if(selected<0){chooseFirst(i);return}
      place(selected,i)
    }
    function place(a,b){
      if(!active()||peek||!free(a)||!free(b)||a===b)return
      const change=R.move(p,round,a,b)
      selected=-1;assist=[]
      if(!change){
        miss=[a,b]
        tell(T(F.name(round.grid[a])+' and '+F.name(round.grid[b])+' are different. Turn them back when ready.',
               F.name(round.grid[a])+'和'+F.name(round.grid[b])+'不一樣。記住位置，再翻回去。'),2)
        display()
        return
      }
      const previous198=round,before=R.score(p,round)
      round=change
      const gain=R.score(p,round)-before
      if(!game&&!gain){
        earlier198.push({round:previous198,a,b})
        if(earlier198.length>48)earlier198.shift()
      }else earlier198.length=0
      saveRound()
      if(R.done(p,round)){finish();return}
      if(game)tell(F.name(round.grid[a])+T(' · You found both! Look at the picture underneath.','・兩張都找到了！看看下面的圖畫。'),1)
      else if(gain===2)tell(T('Two tiles fit! Check the edges of the next two.','兩塊都拼好了！看看另外兩塊的邊緣。'),1)
      else if(gain)tell(T('One more tile fits. What goes beside it?','多拼好了一塊。旁邊該放哪一塊呢？'),1)
      else tell(T('No new fit. Undo the swap or try matching the edges.','還沒拼好。可以復原交換，或找找相配的邊。'),2)
      if(!free(atKey)){
        const i=round.grid.findIndex((_,j)=>free(j))
        navigate(i,grid.contains(document.activeElement)&&document.activeElement.matches(':focus-visible'))
      }
      display()
      if(!game)showMove198(a,b)
    }
    function fold(){
      if(!active()||peek||drag)return
      selected=-1;miss=[];assist=[]
      tell(intro())
      display()
    }
    function guide(){
      if(!active()||peek||drag)return
      miss=[]
      const pair=R.target(p,round,selected)
      if(pair.length!==2)return
      const [a,b]=pair
      assist=pair
      const whereTo=selected>=0?where(b):where(a)+T(' and ','和')+where(b)
      const short=game?T('The two stars mark a pair.','兩顆星星標出一對。'):T('Swap the two starred tiles.','交換兩塊有星星的拼圖。')
      const extra=el('span',feedback)
      tell(short,2)
      extra.className='vgSr188';extra.textContent=' '+whereTo
      feedback.append(extra)
      display()
      navigate(selected>=0?b:a,false)
    }
    function toggle(){
      if(!active()||peek||drag)return
      marked=!marked
      if(game)tell(marked?T('A dot marks a card you have turned over. Can you remember it?','圓點標記你翻過的卡牌，記得是哪一張嗎？'):intro(),2)
      else tell(marked?T('Put 1 at the top left. Count across each row.','把 1 放在左上角，每行由左至右順序排列。'):intro(),2)
      display()
    }
    function see(){
      if(!active()||drag)return
      peek=!peek
      tell(peek?P.alt(code):miss.length?T('Turn back the two different cards.','把兩張不同的卡翻回去。'):selected>=0?T('Choose a second tile.','再選一塊。'):intro())
      display()
    }
    function press(i,e){
      if(!active()||peek||e.button!==0||e.isPrimary===false||drag||!free(i))return
      skip=null
      const from=items[i].b
      drag={pointer:e.pointerId,i,from,x:e.clientX,y:e.clientY,now:-1,slid:false}
      try{from.setPointerCapture(e.pointerId)}catch{}
    }
    function slide(e){
      if(!drag||e.pointerId!==drag.pointer||!active())return
      if(!drag.slid&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return
      drag.slid=true
      drag.from.classList.add('vgHeld188')
      const box=grid.getBoundingClientRect()
      const x=clamp(e.clientX,box.left,box.right),y=clamp(e.clientY,box.top,box.bottom)
      const dx=e.clientX<box.left||e.clientX>=box.right||e.clientY<box.top||e.clientY>=box.bottom?
        -1:Math.floor((x-box.left)*cols/box.width)+cols*Math.floor((y-box.top)*rows/box.height)
      if(!drag.ghost){
        drag.ghost=S.sheet(area.frame,items[drag.i].c.width,items[drag.i].c.height,1)
        drag.ghost.className='vgGhost188'
        drag.ghost.getContext('2d').drawImage(items[drag.i].c,0,0)
      }
      drag.ghost.style.left=((x-box.left)/box.width*100)+'%'
      drag.ghost.style.top=((y-box.top)/box.height*100)+'%'
      if(dx!==drag.now){
        items[drag.now]?.b.classList.remove('vgDrop188')
        if(free(dx)&&dx!==drag.i)items[dx].b.classList.add('vgDrop188')
        drag.now=dx
      }
    }
    function lift(e,cancel=false){
      if(!drag||e.pointerId!==drag.pointer)return
      if(!cancel&&active())slide(e)
      const {from,i,pointer,slid,now,ghost}=drag
      drag=null
      from.classList.remove('vgHeld188')
      ghost?.remove()
      items[now]?.b.classList.remove('vgDrop188')
      try{if(from.hasPointerCapture(pointer))from.releasePointerCapture(pointer)}catch{}
      if(!slid&&!cancel)return
      skip={until:performance.now()+520}
      if(cancel||!slid||!active())return
      if(free(now)&&now!==i)place(i,now)
      else tell(T('Drop on a different tile without a tick.','把這塊拼圖拖到另一塊沒有勾號的拼圖。'),2)
    }
    function cancelDrag(){if(drag)lift({pointerId:drag.pointer},true)}
    function finish(){
      won=true;grid.hidden=true
      root.classList.add('vgSolved188')
      area.canvas.ariaHidden='false'
      markProgress()
      const fresh=!existing&&R.held(code)
      moves.hidden=choose.hidden=true
      const completed=game?T('You matched every pair!','每一對都找到了！'):T('The picture is whole again!','整幅圖都拼好了！')
      tell(completed,1)
      prizePanel.hidden=false
      const ribbon=el('div',prizePanel);ribbon.className='vgPrize188 held188'
      const prizeArt=S.sheet(ribbon,72,72,3)
      S.paper(prizeArt,72,72,()=>F.draw(prizeId,36,36,72))
      const info=el('div',ribbon)
      const head=el('strong',info,fresh?T('A new sticker!','獲得新貼紙！'):T('Sticker collected','已收集貼紙'))
      head.tabIndex=-1
      el('small',info,F.name(prizeId)+' · '+R.awards().length+'/5')
      const use=button(T('Use my sticker','使用我的貼紙'),()=>studio(p,back,from),prizePanel)
      use.id='useWin188';use.className='vGo187'
      use.hidden=!R.held(code)
      const row=el('div',prizePanel)
      row.className='vgNext188'
      button(T('Play again','再玩一次'),()=>play(p,back,from,photo,oneTime),row).id='againGame188'
      const todo=codes.map((_,step)=>codes[(codes.indexOf(code)+step+1)%codes.length])
      const k=todo.find(c=>!R.held(c))||todo[0]
      const next=R.props(R.slot(k,game,p.level))
      const chooseNext=button(T('Next picture','下一幅圖'),()=>open(k,back,from,next),row)
      chooseNext.id='nextGame188'
      chooseNext.ariaLabel=chooseNext.textContent+' · '+S.nameFor(k)
      button(T('Back to My Home','返回我的家'),H.resume,prizePanel).className='vPlain187'
      head.focus({preventScroll:true})
      dlg.scrollTop=0
      if(lively()&&typeof prizeArt.animate==='function'){
        prizeArt.animate([{transform:'scale(.6) rotate(-15deg)'},{transform:'scale(1.12) rotate(8deg)'},{transform:'scale(1)'}],{duration:650,easing:'ease-out'})
      }
    }
    window.addEventListener('blur',cancelDrag)
    S.ownView(()=>{
      live=false;cancelDrag()
      window.removeEventListener('blur',cancelDrag)
      area.close()
    })
    area.paint(code,st,describeArt(photo),()=>artwork(photo),ok=>{
      ready=ok
      grid.hidden=moves.hidden=!ok
      if(!ok){tell(T('We need the whole picture to play.','需要整幅圖才能開始。'));return}
      S.paper(sample,108,72,()=>g.drawImage(area.canvas,0,0,108,72))
      if(!record?.round)saveRound()
      tell(intro())
      display()
    })
  }
  return {label,open,card,add,fromPicture,names,pieces,cards,totalText}
})()

;
/* village-make.js */
// Sticker Studio. Five independent picture pages for each pupil's buddy.
// Save recipes (sticker, position, size, reflection), never a photo, pupil name,
// text input, game score or camera capture. Hanging a picture freezes a copy.
window.VillageMake=(()=>{
  'use strict'
  const H=VillageHome,S=VillageStudio,P=VillagePictures,C=VillageCharms,F=VillageStamps
  const limit=20,sides=[48,77,113],available=S.sceneKeys
  const title=()=>T('Sticker studio','貼紙畫室')
  const rootKey=id=>key+'.home188.'+id+'.album'
  const copy=page=>page.map(p=>p.slice())
  const memory=new Map()
  const readonly=new Set()
  const valid=code=>available.includes(code)
  const blank=()=>({v:1,last:null,pages:{}})
  function fit([i,x,y,s,r]){
    const edge=Math.ceil(sides[s]/2)
    return [i,clamp(Math.round(x),edge,360-edge),clamp(Math.round(y),edge,240-edge),s,r]
  }
  function clean(page,owned=C.awards().all){
    if(!Array.isArray(page))return []
    const prizes=page.slice(0,limit).some(t=>t?.[0]>=33)?VillagePuzzles.awards():[]
    return page.slice(0,limit).filter(p=>Array.isArray(p)&&p.length===5&&
      F.allowed(p[0],owned,prizes)&&Number.isFinite(p[1])&&Number.isFinite(p[2])&&
      (p[3]===0||p[3]===1||p[3]===2)&&(p[4]===0||p[4]===1)).map(fit)
  }
  function read(id=buddy){
    const k=rootKey(id),out=blank(),earned=C.awards().all
    try{
      const raw=localStorage.getItem(k)
      if(raw!==null){
        if(raw.length>16384)throw Error()
        const data=JSON.parse(raw)
        if(data?.v!==1||!data.pages||Array.isArray(data.pages)||typeof data.pages!=='object')throw Error()
        out.last=valid(data.last)?data.last:null
        for(const code of available)if(Object.hasOwn(data.pages,code))
          out.pages[code]=clean(data.pages[code],earned)
      }
    }catch{readonly.add(k)}
    const temp=memory.get(k)
    if(temp){
      for(const [code,items] of Object.entries(temp.pages))out.pages[code]=clean(items,earned)
      out.last=temp.last
    }
    return out
  }
  const alike=(a,b)=>JSON.stringify(a||[])===JSON.stringify(b||[])
  function record(id,code,old,page){
    if(!valid(code)||id!==buddy||document.getElementById('changed16'))return false
    const k=rootKey(id),cur=read(id),data=clean(page)
    if(!readonly.has(k)&&!memory.get(k)?.pages?.[code]&&alike(cur.pages[code],old)){
      try{
        // Do not let a temporary copy on a different page overwrite newer work.
        const original=localStorage.getItem(k)
        const latest=original?JSON.parse(original):blank()
        if(latest.v===1&&latest.pages&&typeof latest.pages==='object'&&!Array.isArray(latest.pages)&&alike(clean(latest.pages[code]),old)){
          latest.pages[code]=data
          latest.last=code
          const next=JSON.stringify(latest)
          if(next.length>16384)throw Error()
          localStorage.setItem(k,next)
          if(localStorage.getItem(k)===next)return true
        }
      }catch{readonly.add(k)}
    }
    if(!memory.has(k))memory.set(k,blank())
    const temp=memory.get(k)
    temp.pages[code]=data;temp.last=code
    return false
  }
  function paint(page){
    for(const [i,x,y,s,r] of page)F.draw(i,x,y,sides[s],r===1)
  }
  function names(page){
    const counts=new Map()
    for(const [i] of page)counts.set(i,(counts.get(i)||0)+1)
    return Array.from(counts,([i,n])=>F.name(i)+(n>1?' × '+n:'')).join(T(', ','、'))
  }
  function words(code,page){
    return [P.alt(code),names(page)].filter(Boolean).join(' ')
  }
  const horizontal=x=>x<120?0:x<240?1:2
  const vertical=y=>y<80?0:y<160?1:2
  function position(p){
    const [i,x,y,s,r]=p
    const region=3*vertical(y)+horizontal(x)
    return [F.name(i),T(['top left','top','top right','left','centre','right','bottom left','bottom','bottom right'],
      ['左上','上方','右上','左邊','中間','右邊','左下','下方','右下'])[region],
      T(['small','medium','large'],['小','中','大'])[s],r?T('flipped','已反轉'):''].filter(Boolean).join(' · ')
  }
  function add(actions,artButton){
    const b=artButton(actions,'make188',title(),'',()=>open(),F.stickerIcon)
    b.ariaLabel=T('Sticker studio · Make a picture','貼紙畫室・創作圖畫')
    return b
  }
  function fromPicture(parent,code,back){
    const b=button(T('Add stickers','加上貼紙'),()=>open(code(),back,S.picturesName),parent)
    b.id='paintIn188';b.className='vpSub188'
    return b
  }
  const tempNote=()=>T('This copy stays on this page. Use Finish to save a picture.','這個版本暫時只留在本頁。點「完成」儲存圖畫。')
  // A pupil may draw, turn it into a puzzle and add their prize repeatedly.
  // Keep one workshop and its Undo history on that trip. Returning through a
  // second copy would bring an older drawing back over their new sticker.
  function studioRoute(code,back,from,work){
    const again=()=>open(code,back,from,work)
    again.withPrize=(scene,prize)=>{
      work.tab=2;work.feature=prize
      open(scene,back,from,work)
    }
    return again
  }
  function open(initial,back=H.resume,from=H.label,reuse){
    const id=buddy,st=S.read(),album=read(id)
    let code=valid(initial)?initial:album.last||st.picture
    const work=reuse&&(reuse.buddy==null||reuse.buddy===id)?reuse:{pages:{},tab:0}
    work.buddy=id
    // If a saved picture changed elsewhere while we were away, do not show
    // an obsolete copy or carry Undo steps over to the new drawing.
    for(const scene of Object.keys(work.pages)){
      if(!alike(work.pages[scene].items,album.pages[scene]))delete work.pages[scene]
    }
    const root=H.page(title(),'artroom',back,from)
    root.classList.add('vmEditor188')
    const main=el('div',root);main.className='vmMain188'
    const tools=el('div',root);tools.className='vmTools188'
    const big=P.makeScene(main)
    const layer=S.sheet(big.frame,360,240,3)
    layer.className='vmPaint188';layer.id='paper188'
    layer.removeAttribute('aria-hidden')
    layer.tabIndex=0;layer.role='application'
    const instructions=el('span',main,T('Arrow keys move the selected sticker. Tab reaches the tools. Press Enter for the next sticker. Delete removes a sticker.','用方向鍵移動貼紙，Tab 選擇工具，Enter 選下一張貼紙，Delete 移除貼紙。'))
    instructions.id='paperKeys188';instructions.className='vmSr188'
    layer.setAttribute('aria-describedby',instructions.id)
    const text=el('div',main);text.className='vmLine188'
    const tip=el('span',text);tip.id='picked188';tip.role='status';tip.setAttribute('aria-atomic','true')
    const amount=el('b',text)
    const bar=P.grouping(main,'vmBar188',T('Change a sticker','更改貼紙'))
    const message=el('p',main);message.id='draftNote188';message.role='alert';message.className='vMsg187';message.hidden=true
    const stampTabs=P.grouping(tools,'vmTabs188',T('Sticker sets','貼紙種類'))
    const palette=P.grouping(tools,'vmPalette188',T('Add one','加貼紙'))
    const buttons=el('div',tools);buttons.className='vmDone188'
    const scenes=el('div',root);scenes.className='vmScenes188'
    const subtitle=el('div',scenes);subtitle.className='vmPicLabel188'
    const place=el('strong',subtitle)
    const status=el('small',subtitle);status.id='artSaved188'
    const strip=P.makeStrip(scenes,st,available,code,show,key=>paint(work.pages[key]?.items||album.pages[key]||[]))
    let ready=false,alive=true,moving=null
    const groups=T(['Stickers','Buddies','Prizes'],['貼紙','伙伴','獎品'])
    const iconStyle={
      next:'M5 4L15 12L5 20ZM19 4V20',
      scale:'M5 9V4H10M4 4L10 10M15 4H20V9M20 4L14 10M20 15V20H15M20 20L14 14M4 15V20H9M4 20L10 14',
      flip:'M12 2V22M8 6V18H2ZM16 6V18H22Z',
      front:'M4 14H2V2H14V4M8 8H22V22H8Z',
      remove:'M4 6H20M7 6V19Q7 21 9 21H15Q17 21 17 19V6M9 6V3H15V6M10 10V17M14 10V17',
      undo:'M9 4L3 10L9 16M3 10H13Q21 10 21 19',
      redo:'M15 4L21 10L15 16M21 10H11Q3 10 3 19'
    }
    function tool(parent,name,display,alt,act){
      const b=button('',()=>{if(!moving&&ready&&alive)act()},parent)
      b.id='tool188-'+name
      b.ariaLabel=b.title=alt
      const icon=document.createElementNS('http://www.w3.org/2000/svg','svg')
      const d=document.createElementNS(icon.namespaceURI,'path')
      d.setAttribute('d',iconStyle[name]);icon.setAttribute('viewBox','0 0 24 24')
      icon.ariaHidden='true';icon.append(d);b.append(icon)
      el('span',b,display)
      return b
    }
    const next=tool(bar,'next',T('Next','下一張'),T('Select next sticker','選下一張貼紙'),cycle)
    const resize=tool(bar,'scale',T('Size','大小'),T('Change sticker size','改變貼紙大小'),()=>alter(p=>{p[3]=(p[3]+1)%3}))
    const flip=tool(bar,'flip',T('Flip','反轉'),T('Flip left and right','左右反轉'),()=>alter(p=>{p[4]=1-p[4]}))
    const front=tool(bar,'front',T('Front','最前'),T('Bring sticker to the front','移到最前面'),raise)
    const remove=tool(bar,'remove',T('Remove','移除'),T('Remove sticker','移除貼紙'),erase)
    const undo=tool(buttons,'undo',T('Undo','還原'),T('Undo on this picture','還原圖畫上一步'),()=>travel(false))
    const redo=tool(buttons,'redo',T('Redo','重做'),T('Redo on this picture','重做圖畫上一步'),()=>travel(true))
    const done=button(T('Finish','完成'),finish,buttons)
    done.id='finish188';done.className='vGo187'
    const tabs=groups.map((name,i)=>{
      const b=button(name,()=>choose(i),stampTabs,0,i===work.tab)
      b.dataset.set188=i
      return b
    })
    const current=()=>work.pages[code]
    const selected=()=>current().items[current().focus]
    const interaction=()=>alive&&ready&&!moving&&id===buddy&&root.isConnected
    function choose(i){
      if(moving)return
      work.tab=i
      tabs.forEach((b,j)=>P.mark(b,j===i))
      palette.replaceChildren()
      if(ready)report()
      palette.ariaLabel=T('Add one · ','加貼紙・')+groups[i]
      const stickers=i===2?[...VillagePuzzles.awards(),...C.awards().all.map(n=>n+20)]:Array.from({length:10},(_,j)=>i*10+j)
      if(stickers.length===0){
        const empty=el('div',palette);empty.className='vmEmpty188'
        art(empty,62,58,()=>at(31,29,.92,()=>C.draw(0)))
        el('span',empty,T('Finish a picture puzzle, a story or today’s three puzzles. Use the prizes here!','完成一個圖片遊戲、一個故事或今天的三道題目，就能用獎品做貼紙！'))
        const play=button(T('See my decorations','看看我的裝飾'),()=>C.open({back:()=>open(code,back,from,work),title}),empty)
        play.id='prizeList188'
        if(window.VillageGames)button(VillageGames.label(),()=>VillageGames.open(code,studioRoute(code,back,from,work),title),empty).id='prizeGames188'
      }
      for(const k of stickers){
        const b=button('',()=>insert(k),palette)
        b.title=F.name(k);b.ariaLabel=T('Add ','加上')+F.name(k)
        b.dataset.stamp188=k
        if(work.feature===k)b.classList.add('vmFeatured188')
        const pic=S.sheet(b,66,66)
        S.paper(pic,66,66,()=>F.draw(k,33,33,66))
      }
    }
    function draw(){
      const page=current()
      const pick=selected()
      S.paper(layer,360,240,()=>{
        paint(page.items)
        if(!pick)return
        const [,x,y,s]=pick
        const side=sides[s]*.9
        g.save()
        try{
          const outline=()=>rect(x-side/2,y-side/2,side,side,6,null,'#113c46',3.8)
          outline()
          g.setLineDash([6,4])
          rect(x-side/2,y-side/2,side,side,6,null,'#fff9ce',2)
        }finally{g.restore()}
      })
    }
    function report(note=''){
      const page=current(),pick=selected(),n=page.items.length
      strip.paint(code)
      tip.textContent=note||(work.tab===2&&work.feature?T('Tap to add ','點一下，貼上')+F.name(work.feature):pick?F.name(pick[0])+T(' · Tap a spot or drag me.','・點選位置或拖動我。'):T('Choose a sticker to start.','選一張貼紙開始吧。'))
      layer.ariaLabel=S.nameFor(code)+' · '+(pick?(page.focus+1)+'/'+n+' · '+position(pick):tip.textContent)
      amount.textContent=n+'/'+limit
      amount.ariaLabel=n+T(' stickers out of ',' 張貼紙，上限 ')+limit
      next.disabled=n<2
      resize.disabled=flip.disabled=remove.disabled=!pick
      front.disabled=!pick||page.focus===n-1
      undo.disabled=!page.past.length
      redo.disabled=!page.future.length
      done.disabled=!ready||n===0
      const k=rootKey(id)
      const temp=readonly.has(k)||!!memory.get(k)?.pages[code]
      message.hidden=!temp
      message.textContent=temp?tempNote():''
      status.textContent=temp?T('Only here','暫存'):n||page.past.length?T('✓ Saved here','✓ 已儲存在這裏'):T('Pick a picture','選擇風景')
      for(const b of scenes.querySelectorAll('[data-pick188]')){
        const key=b.dataset.pick188
        const count=work.pages[key]?.items.length??album.pages[key]?.length??0
        b.ariaLabel=b.title=S.nameFor(key)+(count?' · '+count+T(' stickers',' 張貼紙'):'')
        b.classList.toggle('hasArt188',count>0)
      }
    }
    function refresh(note){draw();report(note)}
    function show(key){
      if(moving||!valid(key))return
      const reveal=code!==key&&big.frame.getBoundingClientRect().top<dlg.getBoundingClientRect().top+1
      code=key
      if(!current()){
        const shelf=read(id)
        const art=copy(shelf.pages[code]||[])
        work.pages[code]={items:art,past:[],future:[],focus:art.length-1}
      }
      place.textContent=S.nameFor(code)
      strip(code)
      big.paint(code,st,P.alt(code),()=>S.paintScene(code,0,0,360,240),ok=>{
        ready=ok
        layer.hidden=!ok
        tools.inert=!ok
        bar.inert=!ok
        if(ok){
          refresh()
          if(reveal)big.frame.scrollIntoView({block:'nearest',behavior:'instant'})
        }
        else{tip.textContent='';amount.textContent='';done.disabled=true}
      })
    }
    function snapshot(){
      const {items,focus}=current()
      return {items:copy(items),focus}
    }
    function commit(before,remember=true,note=''){
      const page=current()
      if(!alike(page.items,before.items)){
        if(remember){
          page.past.push(before)
          if(page.past.length>60)page.past.shift()
          page.future.length=0
        }
        record(id,code,before.items,page.items)
      }
      refresh(note)
    }
    function cycle(){
      if(!interaction()||!current().items.length)return
      current().focus=(current().focus+1)%current().items.length
      refresh(position(selected()))
    }
    function alter(fn){
      if(!interaction()||!selected())return
      const before=snapshot(),page=current()
      fn(selected())
      page.items[page.focus]=fit(selected())
      commit(before,true,position(selected()))
    }
    function raise(){
      if(!interaction()||!selected())return
      const before=snapshot(),page=current()
      page.items.push(...page.items.splice(page.focus,1))
      page.focus=page.items.length-1
      commit(before,true,F.name(selected()[0])+T(' moved to the front.','移到了最前面。'))
    }
    function erase(){
      if(!interaction()||!selected())return
      const page=current(),before=snapshot(),item=F.name(selected()[0])
      page.items.splice(page.focus,1)
      page.focus=Math.min(page.focus,page.items.length-1)
      commit(before,true,item+T(' removed. Undo brings it back.','已移除。點「還原」可放回去。'))
    }
    function travel(forward){
      if(!interaction())return
      const page=current(),source=forward?page.future:page.past,target=forward?page.past:page.future
      if(!source.length)return
      const before=snapshot()
      target.push(before)
      Object.assign(page,source.pop())
      commit(before,false)
    }
    function insert(i){
      if(!interaction()||!F.allowed(i,C.awards().all))return
      const page=current()
      if(page.items.length>=limit){
        tip.textContent=T('Full! Take a sticker off to add another.','貼滿了！先移除一張再貼上新的。')
        return
      }
      if(work.feature===i){
        delete work.feature
        palette.querySelector('.vmFeatured188')?.classList.remove('vmFeatured188')
      }
      const s=i>=10&&i<20?2:1
      // A new sticker is immediately visible. Start with a useful spot,
      // then try clear positions so a second tap never covers the first one.
      const land=i>=10&&i<20||[8,20,24,25,26,30,34,35,37].includes(i)
      const water=[2,4,22,33,36].includes(i)
      const special=land?0:water?1:2
      const near=land||water?176:61,far=land||water?61:176
      const preferred={
        falls:[[[182,183],[99,182],[270,181]],[[138,146],[232,151]],[[133,65],[273,47],[61,86]]],
        harbour:[[[275,183],[215,183]],[[112,175],[182,149]],[[236,45],[123,46],[313,80]]],
        hill:[[[155,180],[245,171],[66,181]],[[180,178]],[[148,44],[46,61],[210,86]]],
        reef:[[[177,183],[89,164],[256,169]],[[133,76],[213,110],[270,53]],[[238,55],[96,60]]],
        camp:[[[165,177],[90,183]],[[204,131]],[[225,49],[92,65],[296,66]]]
      }
      const offers=[...preferred[code][special],[180,near],[68,near],[292,near],[180,far],[68,far],[292,far],[180,120],[68,120],[292,120]]
      for(let y=43;y<219;y+=51)for(let x=43;x<340;x+=55)offers.push([x,y])
      const before=snapshot()
      let best=-Infinity,pick
      for(const [x,y] of offers){
        const item=fit([i,x,y,s,0])
        const distance=Math.min(...page.items.map(p=>Math.hypot(item[1]-p[1],item[2]-p[2])-.4*(sides[p[3]]+sides[s])))
        if(distance>best){best=distance;pick=item}
        if(distance>=0)break
      }
      page.items.push(pick)
      page.focus=page.items.length-1
      commit(before)
      if(big.frame.getBoundingClientRect().top<dlg.getBoundingClientRect().top+1)
        big.frame.scrollIntoView({block:'nearest',behavior:'instant'})
    }
    function point(e){
      const r=layer.getBoundingClientRect()
      return [(e.clientX-r.left)/r.width*360,(e.clientY-r.top)/r.height*240]
    }
    function hit(x,y){
      const page=current()
      const radius=21*360/Math.max(1,layer.getBoundingClientRect().width)
      let best=-1,d=Infinity
      for(let n=page.items.length-1;n>=0;n--){
        const [,cx,cy,s]=page.items[n],dist=Math.hypot(x-cx,y-cy)
        if(dist<=sides[s]*.40)return n
        if(dist<=Math.max(radius,sides[s]*.48)&&dist<d){d=dist;best=n}
      }
      return best
    }
    layer.onpointerdown=e=>{
      if(e.button!==0||!interaction()||!selected())return
      e.preventDefault()
      const [x,y]=point(e),index=hit(x,y),page=current(),before=snapshot()
      if(index>=0)page.focus=index
      const [,cx,cy]=selected()
      moving={before,id:e.pointerId,x,y,offsetX:index>=0?cx-x:0,offsetY:index>=0?cy-y:0,index,drag:false}
      try{layer.setPointerCapture(e.pointerId)}catch{}
      layer.classList.add('vmGrab188')
      layer.focus({preventScroll:true})
      draw()
    }
    function slide(e,end=false){
      if(!moving||e.pointerId!==moving.id)return
      const [x,y]=point(e),p=selected()
      const motion=Math.hypot(x-moving.x,y-moving.y)
      if(motion>4)moving.drag=true
      if(!moving.drag&&(!end||moving.index>=0))return
      const next=fit([p[0],x+moving.offsetX,y+moving.offsetY,p[3],p[4]])
      current().items[current().focus]=next
      if(!end)draw()
    }
    function settle(e,cancel=false){
      if(!moving||e.pointerId!==moving.id)return
      if(!cancel)slide(e,true)
      const {before}=moving
      moving=null
      layer.classList.remove('vmGrab188')
      if(layer.hasPointerCapture(e.pointerId))layer.releasePointerCapture(e.pointerId)
      if(cancel){Object.assign(current(),before);refresh();return}
      commit(before)
    }
    layer.onpointermove=e=>slide(e)
    layer.onpointerup=e=>settle(e)
    layer.onpointercancel=e=>settle(e,true)
    layer.onlostpointercapture=e=>settle(e,true)
    const abort=()=>{if(moving)settle({pointerId:moving.id},true)}
    layer.onkeydown=e=>{
      if(!alive||!ready)return
      const shortcut=e.key.toLowerCase()
      if(e.key==='Escape'&&moving){e.preventDefault();abort();return}
      if(moving||e.altKey)return
      const directions={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}
      if(e.metaKey||e.ctrlKey){
        if(shortcut==='z'||shortcut==='y'){e.preventDefault();travel(shortcut==='y'||e.shiftKey)}
        return
      }
      if(Object.hasOwn(directions,e.key)){
        e.preventDefault()
        const [dx,dy]=directions[e.key],step=e.shiftKey?2:12
        alter(p=>{p[1]+=dx*step;p[2]+=dy*step})
      }else if(e.key==='Enter'||e.key===' '){
        e.preventDefault();cycle()
      }else if(e.key==='Backspace'||e.key==='Delete'){
        e.preventDefault();if(!e.repeat)erase()
      }
    }
    function finish(){
      if(!interaction()||!selected())return
      const items=copy(current().items)
      const canvas=document.createElement('canvas')
      canvas.width=1080;canvas.height=720
      let url
      try{
        S.still(canvas,360,240,()=>{S.paintScene(code,0,0,360,240);paint(items)})
        url=canvas.toDataURL('image/png')
      }catch{}
      if(!url?.startsWith('data:image/png;base64,')){
        tip.textContent=T('Could not make a photo. Your picture is still here.','未能製作照片，圖畫仍在這裏。')
        return
      }
      const again=studioRoute(code,back,from,work)
      const page=H.page(T('My artwork','我的作品'),'picture',again,title)
      page.classList.add('vpPage188','vpPrint188')
      const print=el('div',page);print.className='vpPrintFrame188'
      const img=el('img',print)
      img.src=url;img.alt=words(code,items);img.width=1080;img.height=720
      const caption=el('div',print);caption.className='vpCaption188'
      el('strong',caption,S.nameFor(code))
      el('span',caption,items.length+T(items.length===1?' sticker':' stickers',' 張貼紙'))
      const choices=el('div',page);choices.className='vpChoices188'
      const same=!VillagePhoenix.onWall(st)&&!st.portrait&&!st.post&&st.picture===code&&alike(st.frame,items)
      const prompt=el('p',choices,same?T('Already on your wall!','已經掛在你的牆上了！'):T('A picture for your wall?','掛在牆上好嗎？'))
      prompt.className='vpPrompt188'
      const hang=button(T('Hang in My Home','掛在我的家'),()=>{
        if(!page.isConnected||id!==buddy)return
        const now=S.read()
        if(!S.sameWall(now,st)){
          prompt.textContent=T('Your wall changed in another tab. Go home and check it first.','你已在另一頁更換掛畫，請先回家看看。')
          prompt.role='alert'
          return
        }
        const ok=S.change({picture:code,frame:items})
        H.open(ok?T('Your picture is on the wall! Tap it to look closer.','你的作品掛在牆上了！點一下，仔細看看。'):S.warning())
      },choices)
      hang.id='hangArt188';hang.hidden=same;hang.className='vGo187 vpGo188'
      const download=el('a',choices,T('Save picture','儲存圖畫'))
      download.download='MathQuiz-Art-'+code+'.png'
      download.id='saveArt188';download.className='vpSave188';download.href=url
      el('p',choices,T('You can also press and hold the picture to save it.','也可以長按圖畫來儲存。')).className='vpNote188'
      const puzzle=button(T('Make a puzzle','做成拼圖'),()=>{
        if(!page.isConnected||id!==buddy)return
        VillageGames.open(code,again,title,null,{code,kind:2,items})
      },choices)
      puzzle.id='turnIntoPuzzle188';puzzle.className='vpSub188'
      button(T('Keep drawing','繼續創作'),again,choices).id='editAgain188'
      button(T('Back to My Home','返回我的家'),H.resume,choices).className='vPlain187'
    }
    window.addEventListener('blur',abort)
    S.ownView(()=>{window.removeEventListener('blur',abort);abort();alive=false;big.close()})
    choose(work.tab)
    show(code)
  }
  const temporary=()=>readonly.has(rootKey(buddy))||memory.has(rootKey(buddy))
  return {title,clean,read,paint,words,open,add,fromPicture,temporary}
})()

;
/* village-supper.js */
// Figures on the two plates must add up to the same number as the tray.
// The player is always on the left. The visitor gets the portion on the right.
window.VillageSupper=(()=>{
  'use strict'
  const sets=[
    // family, total on the tray, request for the guest, optional denominator
    [['give',5,2],['leave',6,2],['give',7,4],['same',8],['leave',10,4],['same',12]],
    [['same',8],['plus',7,1],['same',12],['less',10,2],['plus',12,4],['less',15,3]],
    [['same',14],['part',9,1,3],['times',12,2],['part',12,3,4],['plus',15,3],['times',16,3]],
    [['part',12,2,3],['less',18,4],['part',15,2,5],['times',18,2],['rest',16,3,8],['rest',20,3,5]],
    [['part',14,3,7],['rest',18,2,3],['part',16,5,8],['plus',18,6],['times',20,4],['rest',20,7,10]],
    [['pct',12,25],['pct',15,40],['leftPct',16,25],['pct',20,65],['leftPct',20,15],['pct',18,50]]
  ]
  const whole=(n,lo,hi)=>Number.isInteger(n)&&lo<=n&&n<=hi
  function puzzle(y,id){
    if(!whole(y,1,6)||!whole(id,0,5))return null
    const [kind,n,a,d]=sets[y-1][id]
    const b=Math.floor(n/2)
    const portion={
      give:a,leave:n-a,same:b,
      plus:(n+a)/2,less:(n-a)/2,
      part:n/d*a,rest:n-n/d*a,times:n/(1+a)*a,
      pct:n*a/100,leftPct:n-n*a/100
    }[kind]
    return {y,id,kind,n,a,d,left:n-portion,right:portion}
  }
  const flavours=()=>T(['biscuits','strawberries','buns'],['曲奇','士多啤梨','麵包'])
  const unit=(n,f)=>T(n+' '+(n===1?['biscuit','strawberry','bun'][f]:flavours()[f]),
    n+['塊曲奇','粒士多啤梨','個麵包'][f])
  const each=(m,f)=>T(String(m),String(m)+['塊','粒','個'][f])
  const frac=(a,d)=>a+'/'+d
  const symbols=(l,r)=>l+' + '+r+' = '+(l+r)
  const pctDenominator=(n,p)=>{
    for(let k=1;k<=n;k++)if(k*p%100===0)return k
    return 100
  }
  function words(q,host,guest,f){
    const {kind,n,a,d,left:l,right:r}=q
    const all=unit(n,f)
    const set=(who,amt)=>T(who+' gets '+amt+'.',who+'分得'+amt+'。')
    const giveAll=T('Share all '+all+'. ','分完'+all+'。')
    const rest=kind==='rest'||kind==='leftPct',recipient=rest?host:guest
    let request,clue,proof,groups=0,colour=0,extra=0
    switch(kind){
    case 'give':
      request=set(guest,each(a,f))
      clue=T('Start on the right. Count out '+a+' for '+guest+'.','從右邊開始，數出'+each(a,f)+'給'+guest+'。')
      proof=n+' − '+a+' = '+l
      break
    case 'leave':
      request=set(host,each(a,f))
      clue=T('Give '+a+' to '+host+' first. The rest go on the right.','先把'+each(a,f)+'給'+host+'，餘下的放在右邊。')
      proof=n+' − '+a+' = '+r
      break
    case 'same':
      groups=2;colour=1
      request=T('Give both friends the same number.','兩位朋友要分得一樣多。')
      clue=T('One for each friend. Keep going in pairs.','每人分一'+['塊','粒','個'][f]+'，繼續一對一對地分。')
      proof=q.y===1?symbols(l,r):n+' ÷ 2 = '+l
      break
    case 'plus':case 'less':{
      const more=kind==='plus'?guest:host,fewer=kind==='plus'?host:guest
      groups=2;colour=1;extra=a
      request=T(more+' gets '+a+' more than '+fewer+'.',more+'比'+fewer+'多分'+each(a,f)+'。')
      clue=T('Set aside '+a+' for '+more+'. Share the other '+(n-a)+' equally.', '先留'+each(a,f)+'給'+more+'，把其餘的'+each(n-a,f)+'平分。')
      const smaller=Math.min(l,r)
      proof=(q.y<3?smaller+' + '+smaller+' = '+(n-a):'('+n+' − '+a+') ÷ 2 = '+smaller)+'\n'+smaller+' + '+a+' = '+(smaller+a)
      break
    }
    case 'times':{
      groups=a+1;colour=a
      request=T(guest+' gets '+a+' times as many as '+host+'.',guest+'分得的數量是'+host+'的'+a+'倍。')
      clue=T('Make '+groups+' equal groups. One goes to '+host+' and '+a+' go to '+guest+'.','分成'+groups+'等份。'+host+'佔1份，'+guest+'佔'+a+'份。')
      proof=n+' ÷ '+groups+' = '+l+'\n'+l+' × '+a+' = '+r
      break
    }
    case 'part':case 'rest':{
      groups=d;colour=rest?d-a:a
      request=T(recipient+' gets '+frac(a,d)+' of the tray.',recipient+'分得全部的'+frac(a,d)+'。')
      clue=T('Split '+n+' into '+d+' equal groups. Give '+recipient+' '+a+(a===1?' group.':' groups.'),
        '把'+each(n,f)+'分成'+d+'等份，'+recipient+'佔'+a+'份。')
      proof=n+' ÷ '+d+' = '+n/d+(a>1?'\n'+(n/d)+' × '+a+' = '+(n/d*a):'')
      break
    }
    case 'pct':case 'leftPct':{
      groups=pctDenominator(n,a)
      const parts=groups*a/100
      colour=rest?groups-parts:parts
      request=T(recipient+' gets '+a+'% of the tray.',recipient+'分得全部的'+a+'%。')
      clue=T(a+'% is '+frac(parts,groups)+'. Count '+parts+(parts===1?' group':' groups')+' out of '+groups+' equal groups for '+recipient+'.',
        a+'% 即 '+frac(parts,groups)+'，把'+groups+'等份中的'+parts+'份分給'+recipient+'。')
      proof=a+'% = '+frac(parts,groups)+'\n'+n+' ÷ '+groups+(parts>1?' × '+parts:'')+' = '+n*a/100
      break
    }}
    return {question:giveAll+request,request,all,clue,proof,groups,colour,extra,
      result:host+' '+l+T('  ·  ','　')+guest+' '+r}
  }
  // An unsolved plate can be adjusted one snack at a time. One tap always
  // increases the chosen plate by exactly one, even after the tray is empty.
  function serve(n,counts,side){
    const [a,b]=counts
    if(!whole(n,1,20)||!whole(a,0,n)||!whole(b,0,n-a))return null
    if(side===0&&a<n)return [a+1,b-(a+b===n?1:0)]
    if(side===1&&b<n)return [a-(a+b===n?1:0),b+1]
    if(side===2&&a+b+2<=n)return [a+1,b+1]
    if(side===3&&a>0)return [a-1,b]
    if(side===4&&b>0)return [a,b-1]
    return null
  }
  function feedback(q,counts,host,guest,f,tries){
    const [a,b]=counts,left=q.n-a-b
    if(left>0)return T('There '+(left===1?'is one snack':'are '+left+' snacks')+' left on the tray. Tap a plate.','托盤上還有'+each(left,f)+'。點一下碟子繼續分。')
    if(a===q.left&&b===q.right)return ''
    const to=a>q.left?guest:host,other=to===guest?host:guest,n=Math.abs(a-q.left)
    if(tries>=2)return T('Move '+unit(n,f)+' from '+other+' to '+to+'. Tap '+to+'’s plate '+(n===1?'once.':n+' times.'),
      '從'+other+'的碟子移'+each(n,f)+'給'+to+'。點'+to+'的碟子'+n+'次。')
    const guide=T('Tap '+to+'’s plate to move one across.','點'+to+'的碟子，把一'+['塊','粒','個'][f]+'移過去。')
    if(q.kind==='same')return T('The plates have '+a+' and '+b+'. ','兩隻碟子各有'+each(a,f)+'和'+each(b,f)+'。')+guide
    if(q.kind==='plus'||q.kind==='less'){
      const more=q.kind==='plus'?guest:host
      const d=q.kind==='plus'?b-a:a-b
      const intro=d===0?T('That is an equal share. ', '現在是平分。'):d<0?T(more+' needs the larger share. ',more+'應分得較多。'):
        T('The difference is '+d+'. We need '+q.a+'. ','現在相差'+each(d,f)+'，要相差'+each(q.a,f)+'。')
      return intro+guide
    }
    return T(to+' needs a little more. ',to+'的還差一點。')+guide
  }
  return {puzzle,words,unit,flavours,serve,feedback}
})()

;
/* village-visits.js */
// One invitation is shared with the original "My rooms" screen. Playdate
// keepsakes are separate and belong to the active pupil and their host buddy.
window.VillageVisits=(()=>{
  'use strict'
  const S=VillageStudio,U=VillageSupper
  const valid=(n,lo,hi)=>Number.isInteger(n)&&n>=lo&&n<=hi
  const guestId=n=>valid(n,0,9)&&n!==buddy
  const object=a=>!!a&&typeof a==='object'&&!Array.isArray(a)
  const safeRecord=(k,max)=>String(+k)===k&&valid(+k,0,max)
  const own=()=>key+'.home188.visits.'+buddy
  const fallback=new Map(),bad=new Set()
  const blank=()=>({v:1,guests:{},snacks:{},plates:{},seeks:{},shelf:{}})
  const party=(g,y=year)=>y*10+g
  const small=(q,k)=>valid(q,0,k)
  const seeking=s=>object(s)&&Array.isArray(s.order)&&s.order.length===3&&new Set(s.order).size===3&&
    s.order.every(i=>small(i,5))&&small(s.found,2)
  const snack=s=>Array.isArray(s)&&s.length===3&&!!U.puzzle(s[0],s[1])&&small(s[2],2)
  const keepsake=a=>object(a)&&(a.search===true||snack(a.tea))&&(!Object.hasOwn(a,'tea')||snack(a.tea))&&
    (!Object.hasOwn(a,'search')||a.search===true)
  const plate=(a,y)=>{
    const q=U.puzzle(y,a?.id)
    return !!q&&object(a)&&small(a.f,2)&&small(a.l,q.n)&&small(a.r,q.n-a.l)&&small(a.tries,2)
  }
  function clean(data){
    if(!object(data)||data.v!==1)throw Error('visits')
    const next=blank()
    for(const k of ['guests','snacks','plates','seeks']){
      if(!object(data[k]))throw Error('record')
      for(const [s,value] of Object.entries(data[k])){
        const id=+s
        const ok=k==='snacks'?valid(id,1,6)&&small(value,63):
          k==='plates'?guestId(id%10)&&plate(value,Math.floor(id/10)):
          guestId(id)&&(k==='guests'?keepsake(value):seeking(value))
        if(!safeRecord(s,69)||!ok)throw Error('item')
        next[k][s]=value
      }
    }
    // The most recently played tray stays in plates. Previous trays keep
    // their partial arrangements here when a pupil switches the challenge.
    if(data.shelf!==undefined){
      if(!object(data.shelf))throw Error('shelf')
      for(const [s,row] of Object.entries(data.shelf)){
        const id=+s
        if(!safeRecord(s,69)||!valid(id,10,69)||!guestId(id%10)||!object(row))throw Error('friend')
        const pile=next.shelf[s]={}
        for(const [j,a] of Object.entries(row)){
          if(!safeRecord(j,5)||+j!==a?.id||next.plates[id]?.id===a.id||!plate(a,Math.floor(id/10)))throw Error('meal')
          pile[j]={id:a.id,f:a.f,l:a.l,r:a.r,tries:a.tries}
        }
      }
    }
    return next
  }
  function get(){
    const k=own()
    if(fallback.has(k))return JSON.parse(fallback.get(k))
    try{
      const raw=localStorage.getItem(k)
      if(raw===null)return blank()
      if(raw.length>24576)throw Error('limit')
      return clean(JSON.parse(raw))
    }catch{bad.add(k);return blank()}
  }
  const same=(a,b)=>JSON.stringify(a??null)===JSON.stringify(b??null)
  // Read right before committing. Preserve all other guests and progress from
  // other tabs. A same-game conflict stays on this page rather than overwriting.
  function update(g,k,previous,next,win=false){
    if(!guestId(g)||!['seeks','plates'].includes(k)||document.getElementById('changed16')||!valid(year,1,6))return false
    const tea=k==='plates'
    if(!next||!(tea?plate(next,year):seeking(next)))return false
    const name=own(),state=get(),idx=tea?party(g):g
    const overlap=!same(previous,state[k][idx])
    if(tea){
      if(previous&&previous.id!==next.id&&(previous.l||previous.r||previous.tries)){
        const pile=state.shelf[idx]??={}
        pile[previous.id]=previous
      }
      if(state.shelf[idx]){
        delete state.shelf[idx][next.id]
        if(!Object.keys(state.shelf[idx]).length)delete state.shelf[idx]
      }
    }
    if(win){
      if(tea){
        const q=U.puzzle(year,next.id)
        if(next.l!==q.left||next.r!==q.right)return false
        state.snacks[year]=(state.snacks[year]||0)|(1<<q.id)
        const friend=state.guests[g]??={}
        friend.tea=[year,q.id,next.f]
      }else{
        if(next.found!==2)return false
        const friend=state.guests[g]??={}
        friend.search=true
      }
      delete state[k][idx]
    }else state[k][idx]=next
    const text=JSON.stringify(state)
    if(!overlap&&text.length<=24576&&!fallback.has(name)&&!bad.has(name)){
      try{
        localStorage.setItem(name,text)
        if(localStorage.getItem(name)===text)return true
      }catch{bad.add(name)}
    }
    fallback.set(name,text)
    return false
  }
  const temporary=()=>bad.has(own())||fallback.has(own())
  const badgeCount=(data=get())=>Object.keys(data.guests).length
  const completed=(y=year,data=get())=>Array.from({length:6},(_,i)=>i).filter(i=>(data.snacks[y]||0)&(1<<i)).length
  function first(y=year,after=5,data=get()){
    for(let i=1;i<=6;i++){
      const j=(after+i)%6
      if(!((data.snacks[y]||0)&(1<<j)))return j
    }
    return (after+1)%6
  }
  function tray(g,id,data=get()){
    if(!guestId(g)||!U.puzzle(year,id))return null
    const idx=party(g),played=data.plates[idx]
    return played?.id===id?played:data.shelf?.[idx]?.[id]||null
  }
  function choose(g,data=get()){
    if(!guestId(g))return null
    const id=first(year,5,data)
    return data.plates[party(g)]||tray(g,id,data)||{id,l:0,r:0,f:[1,0,1,0,2,1,1,2,0,2][g],tries:0}
  }
  function spots(g,data=get()){
    if(!guestId(g))return null
    if(data.seeks[g])return data.seeks[g]
    const a=[0,1,2,3,4,5]
    for(let j=5;j>0;j--){
      const k=Math.floor(Math.random()*(j+1))
      ;[a[j],a[k]]=[a[k],a[j]]
    }
    return {order:a.slice(0,3),found:0}
  }
  const temporaryGuests=new Map()
  const guest=()=>temporaryGuests.has(own())?temporaryGuests.get(own()):S.invited()
  const thisPage=()=>temporaryGuests.has(own())
  function invite(visitor,expected){
    const k=own()
    if(visitor!==-1&&!guestId(visitor)||document.getElementById('changed16')||guest()!==expected)return 'changed'
    if(visitor===expected)return thisPage()?'local':''
    // Keep all existing furniture, room tasks and awards exactly as saved.
    // No daily roll, map advance or creation of an empty quest on a visit.
    if(saved&&!thisPage()){
      try{
        const latest=localStorage.getItem(key)
        if(latest!==lastSaved11)return 'changed'
        const game=JSON.parse(latest)
        const houses=game.homes10
        if(houses!==undefined&&!(object(houses)||Array.isArray(houses)))return 'changed'
        const house=houses?.[buddy]
        if(house!==undefined&&!object(house))return 'changed'
        const row={rooms:{},which:0,...house,guest:visitor}
        ;(game.homes10??={})[buddy]=row
        const newBlob=JSON.stringify(game)
        localStorage.setItem(key,newBlob)
        if(localStorage.getItem(key)!==newBlob)return 'changed'
        ;(state.homes10??={})[buddy]={rooms:{},which:0,...state.homes10?.[buddy],guest:visitor}
        lastSaved11=newBlob
        return ''
      }catch{}
    }
    temporaryGuests.set(k,visitor)
    return 'local'
  }
  function clearGuestOverride(){temporaryGuests.delete(own())}
  return {guestId,party,own,get,temporary,badgeCount,completed,first,choose,tray,spots,update,invite,guest,thisPage,clearGuestOverride}
})()

;
/* village-table.js */
// Visual manipulatives for the kitchen. All serving pictures use the same
// coordinates as the two plate buttons. The board can be read without colour.
window.VillageTable=(()=>{
  'use strict'
  const S=VillageStudio,A=VillageMythArt
  const edge='#754024',cream='#fff7cf',pale='#ffe8aa'
  const foodCanvases=new Map()
  const colors=['#0f7164','#a13925']
  function biscuit(){
    const pts='M-2 -23Q5 -26 10 -21Q16 -21 19 -15Q25 -11 23 -4Q27 2 23 7Q22 15 15 17Q11 24 5 23Q0 27 -7 23Q-14 24 -18 17Q-25 15 -23 7Q-27 2 -23 -5Q-24 -12 -18 -16Q-15 -22 -9 -21Q-6 -25 -2 -23'
    at(0,1,.96,()=>{
      path(pts,grad(-23,47,'#ffcf68','#b8561d'),edge,2.5)
      at(0,-1.5,.91,()=>{
        path(pts,grad(-23,47,'#fff0ab','#ef9b30'),'#ffe292',1.5)
        oval(0,0,20.8,20.8,null,'#bc6725',1.1)
        for(const [x,y,r] of [[-11,-8,3.9],[0,-14,3],[11,-7,3.5],[-1,-2,4],[-13,6,3.5],[11,6,4],[0,12,3.8]]){
          oval(x,y,r,r*.92,grad(y-r,2*r,'#ad5337','#4c221b'),'#71311e',1,-.3)
          oval(x-.7,y-1.2,r*.44,r*.24,'#ffdaa977',null,1,-.35)
        }
      })
    })
  }
  function berry(){
    path('M-22 -8C-24 -26 22 -26 22 -8C22 4 9 24 1 24C-7 24 -20 4 -22 -8Z',grad(-20,44,'#ff9563','#fc4444','#b5162c'),'#80232b',2.3)
    path('M-18 -4Q-15 -15 -4 -14',null,'#ffe6c5b5',4)
    for(let i=0;i<4;i++)for(let k=0;k<4-i;k++){
      const x=(k-(3-i)/2)*8,y=-3+i*6.4
      oval(x,y,1.2,1.9,'#ffdc8f','#b32e32',.7,-x*.022)
    }
    path('M0 -16Q2 -23 11 -24L12 -19L7 -16Q17 -20 21 -13Q17 -9 9 -10L12 -4Q4 -4 0 -10Q-4 -3 -11 -4L-8 -11Q-17 -8 -19 -14Q-14 -21 -4 -16L-8 -22Q-2 -23 0 -16Z',grad(-24,19,'#a2db50','#23803d'),'#256033',2)
  }
  function bun(){
    path('M-24 0Q-20 -20 0 -20Q20 -20 24 0Q30 19 1 20Q-30 20 -24 0Z',grad(-18,39,'#fff4a6','#f4a135','#ae4c19','#ffd07d'),edge,2.2)
    path('M-16 -4Q-12 -14 -8 -13Q-4 -9 -12 -3Z M-5 -7Q0 -17 4 -15Q7 -9 -1 -5Z M6 -6Q12 -14 15 -11Q17 -6 9 -2Z','#fff4c1','#ac5018',1.5)
    path('M-17 9Q0 16 17 9',null,'#ffc358',2.5)
    oval(-17,1,3,2,'#fffacf99',null,1,-.55)
  }
  function food(f,x=0,y=0,size=48){
    let c=foodCanvases.get(f)
    if(!c){
      c=document.createElement('canvas')
      c.width=c.height=216
      const ctx=c.getContext('2d',{willReadFrequently:true})
      S.paper(c,54,54,()=>at(27,27,1,()=>[biscuit,berry,bun][f]()))
      // Flatten once so a high-resolution photo and the small portions agree.
      const raster=ctx.getImageData(0,0,216,216)
      ctx.putImageData(raster,0,0)
      foodCanvases.set(f,c)
    }
    oval(x,y+size*.39,size*.4,size*.11,'#72351336')
    g.drawImage(c,x-size/2,y-size/2,size,size)
  }
  function invitation(){
    const sky='#276855'
    rect(-24,-11,48,31,5,'#ef9a3b',edge,2)
    path('M-24 -9L-5 -25Q0 -28 5 -25L24 -9L1 14Z','#fdc05b',edge,2)
    rect(-19,-17,38,25,4,'#fff6d2',edge,1.6)
    path('M0 0C-18 -8 -6 -18 0 -11C6 -18 18 -8 0 0Z','#ed5e53','#923728',1.3)
    path('M-24 -8L0 7L24 -8V16Q24 20 20 20H-20Q-24 20 -24 16Z',grad(-9,30,'#ffe280','#ef9c38'),edge,2)
    path('M-22 18L-6 6M22 18L6 6',null,'#c57526',2)
    oval(0,9,6,6,sky,'#fef0b4',2)
    A.spark(21,-18,.62)
  }
  function search(){
    at(-5,-5,.97,()=>{
      line(12,12,26,26,'#643824',12);line(12,12,26,26,'#b35c23',8)
      line(16,14,25,23,'#ffc762',2)
      oval(0,0,19,19,grad(-15,34,'#ecfffe','#87ddf0'),'#42352c',7)
      oval(0,0,19,19,null,'#ffc855',4)
      path('M-13 -3Q-10 -11 -4 -12',null,'white',3.4)
      for(let i=0;i<3;i++)oval(-5+i*6,-2-Math.sin(i*Math.PI/2)*3,2.3,2.7,'#2a5c64')
      oval(1,5,6,4.7,'#2a5c64')
    })
    A.spark(15,-19,.62)
  }
  function album(){
    at(-5,-1,1,()=>{
      g.rotate(-.17)
      rect(-19,-24,43,48,4,grad(-23,46,'#e17d40','#94391e'),edge,2.3)
      rect(-16,-21,39,39,3,'#fff8d4',edge,1.7)
      rect(-13,-18,33,25,1,'#b2edfa')
      path('M-13 7V2L-3 -7L2 -2L10 -11L20 -2V7Z','#3d9872')
      oval(-5,-11,4,4,'#ffce4a')
      line(-6,12,11,12,'#bb7a3e',2)
    })
    at(15,11,.57,()=>path('M0 19C-49 -14 -8 -32 0 -11C10 -32 49 -14 0 19Z','#ec635b','#85332c',3))
  }
  const dishes=[{x:72,w:127},{x:288,w:127},{x:180,w:74}]
  function portion(i){
    const {x,w}=dishes[i]
    if(i===2){
      rect(x-w/2+1,144,w-2,91,12,'#b65a26','#794021',1.45)
      rect(x-w/2,141,w,90,12,'#ffcf6b','#935022',1.5)
      rect(x-w/2+4,145,w-8,82,9,'#ffefd3','#ae672f',1.3)
      for(let j=0;j<4;j++)for(const side of [0,1])line(x-25+17*j,side?225:147,x-22+17*j,side?225:147,'#cf8252',1)
    }else{
      const tone=colors[i]
      rect(x-w/2+2,146,w-4,89,28,'#8344145e')
      rect(x-w/2,143,w,89,26,'#fff7e1','#82441e',1.5)
      rect(x-w/2,140,w,88,26,grad(140,90,'#ffffff','#f9f2d8'),tone,2.4)
      rect(x-w/2+5,145,w-10,78,22,null,tone,1)
      rect(x-w/2+10,149,w-20,70,19,grad(149,64,'#9b754c36','#fff5d800'))
    }
  }
  function place(i,j,n){
    const {x,w}=dishes[i]
    const maxWidth=w-(i===2?12:23),h=i===2?75:64
    let best=0,cols=1,rows=1
    for(let a=1;a<=Math.max(1,n);a++){
      const b=Math.ceil(n/a)
      const s=Math.min(maxWidth/a,h/b,i===2?31:34)
      if(s>best){best=s;cols=a;rows=b}
    }
    const k=Math.floor(j/cols),actual=k===rows-1?n-k*cols:cols
    return [x+(j%cols-(actual-1)/2)*best,(i===2?186:184)+(k-(rows-1)/2)*best,best*.97]
  }
  function serve(i,f,n,omit=-1){
    for(let j=0;j<n;j++)if(j!==omit){
      const [x,y,k]=place(i,j,n)
      at(x,y,1,()=>{g.rotate(Math.sin(j*3.7+i*2)*.14);food(f,0,0,k)})
    }
  }
  const counts=(q,a)=>[a.l,a.r,q.n-a.l-a.r]
  function room(guest,joy,reading,t=1.12){
    const img=S.image('kitchen')
    if(img)g.drawImage(img,0,0,360,240)
    else{
      rect(0,0,360,240,0,grad(0,180,'#ffdf9a','#ffeebd'))
      rect(0,131,360,110,0,grad(131,120,'#e29745','#ffcc71'))
    }
    g.save()
    try{
      g.beginPath();g.rect(0,0,360,131.5);g.clip()
      for(const [i,id] of [buddy,guest].entries()){
        const pose=joy?7:reading?0:1
        S.buddyArt(id,dishes[i].x,147,1.28,pose,t)
      }
    }finally{g.restore()}
    if(joy){
      for(let k=0;k<7;k++){
        const x=132+k*16,y=50+14*Math.cos(k*1.1+t*3)
        A.spark(x,y,.51+.18*Math.sin(5*t+k),k%2?'#fffce6':'#ffcd45')
      }
      at(180,75+4*Math.sin(t*3),.93,()=>path('M0 15C-40 -10 -7 -27 0 -11C9 -27 40 -10 0 15Z','#f65755','#922a21',2))
    }
    for(let i=0;i<=2;i++)portion(i)
  }
  // Capture the two real, dressed buddies and the empty plates only when they
  // change. Reusing the still frame makes movement cheap on narrow phones.
  function still(guest,joy=false,reading=false){
    const c=document.createElement('canvas')
    c.width=1080;c.height=720
    S.paper(c,360,240,()=>room(guest,joy,reading))
    return c
  }
  function board(back,q,a,transition=null,phase=1){
    g.drawImage(back,0,0,360,240)
    const n=counts(q,a)
    for(let i=0;i<3;i++)serve(i,a.f,n[i],transition?.to===i&&phase<1?n[i]-1:-1)
    if(transition&&phase<1){
      const {from,to}=transition
      const p=1-(1-phase)**2
      const [x,y,z]=place(from,n[from],n[from]+1)
      const [dx,dy,dz]=place(to,n[to]-1,n[to])
      const k=z+(dz-z)*p
      food(a.f,x+(dx-x)*p,y+(dy-y)*p-43*Math.sin(p*Math.PI),k+7*Math.sin(Math.PI*p))
    }
  }
  function final(gid,q,f){
    room(gid,true,false)
    serve(0,f,q.left);serve(1,f,q.right)
    for(const [i,n] of [[0,q.left],[1,q.right]])A.spark(dishes[i].x+52,150,.57,'#fff9b7')
    placeMat()
  }
  function placeMat(){
    const x=180
    at(x,185,.91,()=>{
      for(let i=0;i<8;i++)at(0,0,1,()=>{
        g.rotate(i*Math.PI/4)
        oval(0,-13,5,11,'#ffbd47','#bd641f',1)
      })
      oval(0,0,9,9,'#f98939','#ad4a21',1.1)
      oval(-3,-2,1,1.4,'#693623');oval(3,-2,1,1.4,'#693623')
      path('M-3 2Q0 5 3 2',null,'#783324',1)
    })
  }
  return {invitation,search,album,food,place,counts,still,board,final,placeMat}
})()

;
/* village-snacks.js */
// A quiet, playable maths table. The counters, pictures and solution all
// come from the same integer counts. No timer, point cost or lost attempt.
window.VillageSnacks=(()=>{
  'use strict'
  const H=VillageHome,P=VillagePictures,S=VillageStudio,V=VillageVisits,U=VillageSupper,D=VillageTable
  const boardText=(a,n,friend)=>nameOf(buddy)+' '+a.l+T('. Tray ', '。托盤 ')+(n-a.l-a.r)+T('. ','。')+nameOf(friend)+' '+a.r+T('.','。')
  function model(box,q,text,people){
    box.replaceChildren()
    const h=el('strong',box,T('One way to share','分法示範'))
    const chips=el('div',box);chips.className='vkModel188';chips.role='img'
    chips.ariaLabel=text.result
    const {groups,extra}=text,k=groups?(q.n-extra)/groups:0
    const totals=[q.left,q.right]
    for(let side=0;side<2;side++){
      const amount=totals[side],extraHere=extra&&totals[side]>totals[1-side]?extra:0
      const stack=el('div',chips);stack.className='vkGroup188';stack.style.flexGrow=amount
      for(let j=0;j<amount;j++){
        const star=el('i',stack)
        if(j>=amount-extraHere)star.classList.add('vkExtra188')
        if(j>0&&(j===amount-extraHere||k&&j%k===0&&j<amount-extraHere))star.classList.add('vkBreak188')
      }
    }
    const names=el('div',box);names.className='vkPeople188'
    people.forEach((p,i)=>el('strong',names,p+' · '+totals[i]))
    el('b',box,text.proof).className='vkProof188'
  }
  function open(guest,back,from,again){
    const L=VillagePlaydate
    if(!V.guestId(guest)||guest!==V.guest()){L.open();return}
    const original=back||L.hub,who=from||L.label
    const root=H.page(L.snackLabel(),'snack188',original,who)
    root.classList.add('vqPage188','vkPage188')
    const host=buddy,people=[nameOf(host),nameOf(guest)],data=V.get()
    let prior=data.plates[V.party(guest)]
    let a=again||V.choose(guest,data)
    let q=U.puzzle(year,a.id)
    let text=U.words(q,...people,a.f)
    let finished=false,tip=0,ready=false,live=true,backArt=null
    let history=[],slide=null,carry=null,skip=false
    const side=el('div',root);side.className='vqHero188 vkBoard188'
    const prompt=el('p',side);prompt.className='vkAsk188';prompt.id='shareAsk188'
    const picture=P.makeScene(side)
    const notes=el('div',side);notes.className='vkCounts188'
    const plateNames=[people[0],T('Tray','托盤'),people[1]]
    const fractionBar198=el('div',side)
    fractionBar198.className='vkWhole198'
    fractionBar198.setAttribute('aria-hidden','true')
    const showWhole198=(l,n,r)=>{
      const total=l+n+r
      if(total!==fractionBar198.children.length){
        fractionBar198.replaceChildren()
        for(let j=0;j<total;j++)el('i',fractionBar198)
      }
      for(let j=0;j<total;j++){
        const owner=j<l?'a':j<total-r?'b':'c',cell=fractionBar198.children[j]
        if(cell.dataset.at!==owner)cell.dataset.at=owner
      }
    }
    const counters=plateNames.map(name=>{
      const cell=el('div',notes)
      el('span',cell,name)
      return el('strong',cell)
    })
    const click=el('div',picture.frame);click.className='vkPlaces188';click.hidden=true
    const targets=[0,2,1].map(id=>{
      const b=button('',e=>{
        if(!ok()||carry||e.detail&&skip)return
        act(id)
      },click)
      b.dataset.dish188=id
      b.onpointerdown=e=>press(id,e,b)
      b.onpointermove=move
      b.onpointerup=e=>release(e)
      b.onpointercancel=e=>release(e,true)
      b.onlostpointercapture=e=>release(e,true)
      return {b,id}
    })
    const serveRow=el('div',side);serveRow.className='vkGive188'
    const controls=[]
    for(const i of [0,2,1]){
      const line=i===2?T('Both +1','各加 1'):people[i]+' +1'
      const b=button(line,()=>act(i),serveRow)
      b.dataset.give188=i
      controls[i]=b
    }
    const liveTotals=el('span',side);liveTotals.className='vgSr188';liveTotals.role='status';liveTotals.setAttribute('aria-atomic','true')
    const right=el('div',root);right.className='vqTools188 vkStep188'
    const top=el('div',right);top.className='vkHeadline188'
    const lesson=el('b',top)
    const progress=el('span',top)
    const bar=el('div',right);bar.className='vkSteps188'
    const pegs=[]
    for(let j=0;j<6;j++)pegs.push(el('i',bar))
    const tipText=el('p',right);tipText.className='vkHint188';tipText.id='snackTip188';tipText.role='status';tipText.setAttribute('aria-atomic','true')
    const strip=el('div',right);strip.className='vkEdit188'
    const undo=button(T('Undo','上一步'),undoLast,strip);undo.id='snackUndo188'
    const tipButton=button(T('Hint','提示'),guide,strip);tipButton.id='snackHint188'
    const check=button(T('Check','檢查'),assess,strip)
    check.id='snackCheck188';check.className='vGo187'
    const proof=el('div',right)
    proof.className='vkSolution188';proof.id='shareModel188';proof.hidden=true
    const treats=P.grouping(right,'vkFlavours188',T('Choose a snack','選茶點'))
    const flavours=U.flavours().map((what,f)=>{
      const b=button('',()=>replace(f),treats)
      b.dataset.food188=f;b.title=b.ariaLabel=what
      const snack=S.sheet(b,54,54,2)
      S.paper(snack,54,54,()=>D.food(f,27,27,47))
      el('span',b,what.charAt(0).toUpperCase()+what.slice(1))
      return b
    })
    const row=el('div',right);row.className='vqPair188'
    const reset=button(T('Clear plates','重新分'),clear,row)
    reset.id='snackClear188';reset.className='vPlain187'
    const next=button(T('Choose tray','選一盤'),()=>showTrays(trays.hidden,true),row)
    next.id='moreSnack188';next.className='vPlain187'
    const trays=P.grouping(right,'vkPicker188',T('Choose tray','選一盤'))
    trays.id='trayChoices188';trays.hidden=true
    next.setAttribute('aria-expanded','false')
    next.setAttribute('aria-controls',trays.id)
    const win=el('div',right);win.className='vkSuccess188';win.hidden=true
    const gift=el('div',win);gift.className='vkGift188'
    const thumb=S.sheet(gift,58,58,2);S.paper(thumb,58,58,()=>at(29,29,.87,D.album))
    const detail=el('span',gift)
    const victory=el('strong',detail)
    const reminder=el('small',detail)
    const againBtn=button('',()=>switchTray(true),win)
    againBtn.id='nextTray188';againBtn.className='vGo187'
    const after=el('div',win);after.className='vqPair188'
    const remember=button(L.shelfTitle(),()=>who===L.shelfTitle?original():L.album(original,who,guest,'tea'),after)
    remember.id='snackPicture188'
    const home=button(L.label(),H.resume,after)
    home.className='vPlain187'
    const warn=L.message(right)
    const fresh=()=>live&&root.isConnected&&host===buddy&&V.guest()===guest&&dlg.open&&!document.getElementById('changed16')
    const ok=()=>fresh()&&ready&&!finished
    const span=()=>[a.l,a.r]
    const remaining=()=>q.n-a.l-a.r
    const whoHas=(i,n)=>people[i]+T(' has ','有')+U.unit(n,a.f)+T('. ','。')
    function tell(str,form=''){
      if(!live)return
      tipText.dataset.snack188=form;tipText.textContent=str
    }
    function clue(){
      if(a.l+a.r===0)return T('Tap a plate to add one. Tap Both to give one to each friend.','點碟子加一份。點「各加 1」每人加一份。')
      return remaining()>0?T('Keep sharing. There '+(remaining()===1?'is one left.':'are '+remaining()+' left.'),'繼續分吧。還有'+U.unit(remaining(),a.f)+'。'):
        T('All shared. Check, or tap a plate to move one across.','分完了！可以檢查，或點碟子把一份移過去。')
    }
    function updateHeader(){
      const book=V.get(),solved=V.completed(year,book)
      lesson.textContent=grade()+T(' · Tray ',' · 第 ')+(q.id+1)+T('',' 盤')
      progress.textContent=solved+T('/6 shared','/6 已分好')
      for(const [i,c] of pegs.entries()){
        const mark=(book.snacks[year]||0)&(1<<i)
        c.classList.toggle('vkCount188',!!mark)
        c.classList.toggle('vkCurrent188',i===q.id)
        c.textContent=mark?'✓':String(i+1)
        c.ariaLabel=T('Tray ','第')+(i+1)+T('','盤')+T(mark?' · Done':' · To try',mark?'・已完成':'・待挑戰')
      }
    }
    function display(){
      if(!trays.hidden)showTrays(false)
      prompt.textContent=text.question
      const [l,r,n]=D.counts(q,a)
      const msg=boardText(a,q.n,guest)
      showWhole198(l,n,r)
      liveTotals.textContent=msg
      picture.canvas.ariaLabel=msg
      for(const [k,b] of counters.entries())b.textContent=String([l,n,r][k])
      for(const [i,b] of controls.entries()){
        const action=U.serve(q.n,span(),i)
        const t=targets.find(c=>c.id===i).b
        const title=i===2?T('One for each friend','兩位朋友各加一份'):
          n?T('Add one to '+people[i]+'’s plate','給'+people[i]+'多一份'):T('Move one from '+people[1-i]+' to '+people[i],'從'+people[1-i]+'移一份給'+people[i])
        const label=i===2?T(n+' on tray. ','托盤有'+U.unit(n,a.f)+'。'):whoHas(i,span()[i])
        b.ariaLabel=t.ariaLabel=label+title
        b.textContent=i===2?(n>1?T('Both +1','各加 1'):n===1?T('1 left','剩 1 份'):T('Empty','空盤')):
          n?people[i]+' +1':T('Move to '+people[i],'移給'+people[i])
        b.title=title
        t.title=title
        b.disabled=!action||!ready
        // The pile may still supply a drag when it cannot accept a tap.
        t.setAttribute('aria-disabled',String(!action))
        t.tabIndex=action?0:-1
      }
      click.hidden=!ready||finished
      serveRow.hidden=strip.hidden=treats.hidden=row.hidden=finished
      win.hidden=!finished
      proof.hidden=!finished&&tip!==2
      if(!proof.hidden)model(proof,q,text,people)
      tipButton.textContent=tip===0?T('Hint','提示'):tip===1?T('Show me','看示範'):T('Hide','收起')
      tipButton.setAttribute('aria-expanded',String(!proof.hidden))
      tipButton.setAttribute('aria-controls','shareModel188')
      undo.disabled=!history.length
      check.disabled=!ready
      reset.disabled=!l&&!r
      flavours.forEach((b,i)=>P.mark(b,i===a.f))
      updateHeader()
    }
    const anim=S.heartbeat(root,(phase,t)=>{
      if(!ready||!backArt||finished)return
      S.paper(picture.canvas,360,240,()=>D.board(backArt,q,a,slide,phase))
    },235)
    function redraw(){
      if(!fresh())return
      anim.still()
      picture.paint('kitchen',null,boardText(a,q.n,guest),()=>{
        backArt=D.still(guest)
        D.board(backArt,q,a)
      },available=>{
        ready=available
        display()
      })
    }
    function savePlate(win=false){
      const wrote=V.update(guest,'plates',prior,a,win)
      prior=win?null:a
      warn(wrote?'':S.warning())
    }
    function commit(next,transition,keepHint=false){
      if(!ok())return
      if(history.length>=60)history.shift()
      history.push(a)
      a=next;slide=transition
      if(!keepHint&&tip<2)tip=0
      text=U.words(q,...people,a.f)
      savePlate()
      display()
      tell(tip?text.clue:clue(),tip?'help':'')
      if(slide)anim.play()
      else anim.still()
    }
    function act(id,from=null){
      if(!ok()||carry)return
      const result=U.serve(q.n,span(),id)
      if(!result){
        tell(id===2?(remaining()===1?T('One left! Choose just one plate.','最後一份！請選一隻碟子。'):T('The tray is empty. Tap a plate to move one across.','托盤空了，點碟子移動一份。')):T('They are all here. Try the other plate.','都放在這裏了，試試另一隻碟子。'))
        return
      }
      const to=id>=3?2:id
      const source=from??(id>=3?id-3:remaining()?2:1-id)
      commit({...a,l:result[0],r:result[1]},id===2?null:{from:source,to})
    }
    function undoLast(){
      if(!ok()||!history.length)return
      cancelDrag()
      a=history.pop();slide=null
      text=U.words(q,...people,a.f)
      savePlate()
      display()
      tell(tip?text.clue:clue(),tip?'help':'')
      anim.still()
    }
    function clear(){
      if(!ok()||!a.l&&!a.r)return
      cancelDrag()
      commit({...a,l:0,r:0},null)
    }
    function replace(f){
      if(!ok()||f===a.f)return
      cancelDrag()
      commit({...a,f},null,true)
    }
    function guide(){
      if(!ok())return
      cancelDrag()
      tip=(tip+1)%3
      display()
      tell(tip===0?clue():text.clue,tip?'help':'')
      if(tip===2)proof.scrollIntoView({block:'nearest',behavior:'instant'})
    }
    function showTrays(on,focus=false){
      trays.hidden=!on
      next.setAttribute('aria-expanded',String(on))
      if(!on){
        if(focus)next.focus()
        return
      }
      cancelDrag()
      trays.replaceChildren()
      el('strong',trays,grade()+T(' · Which tray?',' · 想挑戰哪一盤？'))
      const choices=el('div',trays),b=V.get()
      choices.className='vkTrays188'
      const kinds=T({
        give:'Give',leave:'Keep',same:'Share equally',plus:'More',less:'Fewer',
        times:'Times',part:'Fraction',rest:'Fraction',pct:'Percentage',leftPct:'Percentage'
      },{
        give:'分給朋友',leave:'留給自己',same:'平分',plus:'多幾份',less:'少幾份',
        times:'倍數',part:'分數',rest:'分數',pct:'百分數',leftPct:'百分數'
      })
      for(let id=0;id<6;id++){
        const p=U.puzzle(year,id),now=q.id===id,old=V.tray(guest,id,b)
        const won=(b.snacks[year]||0)&(1<<id)
        const status=now?T('Here','這一盤'):old?T('Continue','繼續'):won?T('Done','完成'):T('Try','試試')
        const amount=U.unit(p.n,old?.f??a.f)
        const name=kinds[p.kind]
        const item=button('',()=>{
          if(!ok()||trays.hidden||!item.isConnected)return
          if(now)showTrays(false,true)
          else switchTray(false,id,old)
        },choices)
        item.dataset.tray188=id
        item.setAttribute('aria-pressed',String(now))
        el('b',item,String(id+1)+(won?' ✓':''))
        el('strong',item,name)
        el('span',item,amount)
        el('small',item,status)
        item.ariaLabel=T('Tray ','第')+(id+1)+T('','盤')+' · '+name+' · '+amount+' · '+status+(won?T(' · Finished',' · 已完成'):'')
      }
      el('p',trays,V.temporary()?S.warning():T('You can come back to these plates.','隨時可以回來繼續分。'))
      if(focus){
        trays.querySelector('[aria-pressed="true"]').focus({preventScroll:true})
        trays.scrollIntoView({block:'nearest',behavior:'instant'})
      }
    }
    function switchTray(done=false,id,old){
      if(!fresh()||!done&&!ok()||done&&!finished)return
      cancelDrag()
      if(done){
        id=V.first(year,q.id)
        old=V.tray(guest,id)
      }
      if(!U.puzzle(year,id))return
      const previous=done?null:prior
      const task=old||{id,l:0,r:0,f:done?(a.f+1)%3:a.f,tries:0}
      V.update(guest,'plates',previous,task)
      open(guest,original,who,task)
    }
    function assess(){
      if(!ok())return
      cancelDrag()
      const attempt=remaining()?a.tries:Math.min(2,a.tries+1)
      const help=U.feedback(q,span(),...people,a.f,attempt)
      if(help){
        if(!remaining()){
          a={...a,tries:attempt};savePlate()
          if(attempt>=2)tip=2
          display()
        }
        tell(help,'again')
        return
      }
      const first=!V.get().guests[guest]?.tea
      finished=true;slide=null
      savePlate(true)
      anim.stop()
      S.paper(picture.canvas,360,240,()=>D.final(guest,q,a.f))
      updateHeader()
      const prefix=T('You did it! ','成功了！')
      const afterRetry=T('You changed the shares and got it! ','你調整了份量，成功了！')
      const line=T([
        'Both plates add up to '+q.n+'.','We shared all '+q.n+'.','Nothing left on the tray!','That matches the request.'
      ],[
        '兩碟合共有'+U.unit(q.n,a.f)+'。','我們把'+U.unit(q.n,a.f)+'分完了！','托盤剛好空了！','每份都合要求。'
      ])[(guest+q.id)%4]
      tell((a.tries?afterRetry:prefix)+line,'win')
      victory.textContent=first?T('A new picture!','新合照！'):T('Picture updated','已更新合照')
      reminder.textContent=V.temporary()?S.warning():T('In your friend album','已放入好友相簿')
      const count=V.completed()
      againBtn.textContent=count===6?T('Play again','再玩一次'):T('Share the next tray','挑戰下一盤')
      display()
      dlg.scrollTop=0
      root.classList.add('vkWon188')
      tipText.tabIndex=-1
      tipText.focus({preventScroll:true})
    }
    function press(id,e,b){
      if(!ok()||e.button!==0||e.isPrimary===false||carry)return
      skip=false
      if(!D.counts(q,a)[id])return
      carry={id,key:e.pointerId,b,x:e.clientX,y:e.clientY,target:-1,ghost:null}
      try{b.setPointerCapture(e.pointerId)}catch{}
    }
    function move(e){
      if(!carry||carry.key!==e.pointerId||!ok())return
      if(!carry.ghost&&Math.hypot(e.clientX-carry.x,e.clientY-carry.y)<7)return
      const box=picture.frame.getBoundingClientRect()
      let target=-1
      for(const {b,id} of targets){
        const r=b.getBoundingClientRect()
        if(r.left<=e.clientX&&e.clientX<r.right&&r.top<=e.clientY&&e.clientY<r.bottom&&id!==carry.id)target=id
      }
      if(!carry.ghost){
        const c=carry.ghost=S.sheet(click,54,54,3)
        c.className='vkDrag188'
        S.paper(c,54,54,()=>D.food(a.f,27,27,50))
      }
      carry.ghost.style.left=clamp((e.clientX-box.left)/box.width*100,5,95)+'%'
      carry.ghost.style.top=clamp((e.clientY-box.top)/box.height*100,8,92)+'%'
      if(carry.target!==target){
        carry.target=target
        for(const {b,id} of targets)b.classList.toggle('vkOver188',id===target)
      }
    }
    function release(e,aborted=false){
      if(!carry||e.pointerId!==carry.key)return
      if(!aborted)move(e)
      const {id,b,ghost,target,key}=carry
      carry=null
      if(ghost){
        ghost.remove()
        for(const t of targets)t.b.classList.remove('vkOver188')
        skip=true
      }
      try{if(b.hasPointerCapture(key))b.releasePointerCapture(key)}catch{}
      if(aborted||!ghost||!ok()||target<0)return
      if(id===2)act(target,2)
      else if(target===2)act(3+id,id)
      else{
        const next=span()
        next[id]--;next[target]++
        if(next[id]>=0)commit({...a,l:next[0],r:next[1]},{from:id,to:target})
      }
    }
    function cancelDrag(){if(carry)release({pointerId:carry.key},true)}
    function keys(e){
      if(e.key!=='Escape')return
      if(carry){e.preventDefault();cancelDrag()}
      else if(!trays.hidden){e.preventDefault();showTrays(false,true)}
    }
    window.addEventListener('blur',cancelDrag)
    root.addEventListener('keydown',keys)
    S.ownView(()=>{
      live=false
      cancelDrag();anim.stop();picture.close()
      window.removeEventListener('blur',cancelDrag)
      root.removeEventListener('keydown',keys)
      backArt=null
    })
    redraw()
    tell(clue())
  }
  return {open,model,boardText}
})()

;
/* village-seek.js */
// A small hide-and-seek game inside the very same painted room. Positions use
// picture coordinates, not screen pixels. A child may use the picture, the six
// labelled close-ups, the riddles alone, or a visual hint. No clock or penalty.
window.VillageSeek=(()=>{
  'use strict'
  const S=VillageStudio,H=VillageHome,P=VillagePictures,V=VillageVisits,A=VillageMythArt
  // Hit rectangle, then centre and size for the matching close-up.
  const spots=[
    [3,46,72,112,43,108,75],
    [76,47,70,111,106,125,71],
    [147,20,89,112,180,76,99],
    [265,21,89,76,305,78,75],
    [237,98,117,70,292,144,87],
    [69,169,237,70,178,196,105]
  ]
  function names(){return T(['Mirror','Bookshelf','Window','Picture','Chest','Rug'],['鏡子','書架','窗戶','掛畫','寶箱','地毯'])}
  const clues=()=>T([
    ['I can see a second me. We blink together!','When you smile, I smile back.','I show you your new outfit.'],
    ['There are lots of stories below me.','A little plant grows above the stories.','I’m beside the wardrobe, where you read.'],
    ['I look outside between two curtains.','Where does the moon look in?','I can watch the sky from here.'],
    ['I’m inside a golden frame.','Hang your favourite view here.','Look above the chest for a tiny world.'],
    ['A big latch keeps the treasure safe.','I’m just below the picture.','Find the box beside the lamp.'],
    ['Look for stars on the floor.','I’m where your feet feel cosy.','My favourite cushion is on a big oval.']
  ],[
    ['我看見另一個自己，一起眨眼！','你一笑，我也笑。','穿上新衣服，在這裏照一照。'],
    ['下面有很多故事。','故事上方有一盆小植物。','衣櫃旁邊有個放書的地方。'],
    ['我從兩幅窗簾之間向外看。','月亮從哪裏看進來？','在這裏可以看見天空。'],
    ['我躲在金色的框裏。','你喜愛的風景可以掛在這裏。','寶箱上面有個小世界。'],
    ['有個大鎖扣保護寶物。','我在掛畫正下方。','找找燈旁邊的箱子。'],
    ['找找地上的星星。','這裏踩起來軟綿綿的。','我最愛的軟墊在大橢圓形上。']
  ])
  const extra=()=>T([
    'Try the oval on the wardrobe door.','Look to the left of the curtains.','Look between the curtains.',
    'Try the golden frame on the right.','Look for a keyhole under the picture.','Look down at the cushions.'
  ],[
    '看看衣櫃門上的橢圓形。','看看窗簾左邊的書。','看看兩幅窗簾之間。',
    '看看右邊的金色畫框。','看看掛畫下面的鎖孔。','低頭看看軟墊。'
  ])
  const found=()=>T([
    'in the mirror','behind the books','at the window','in the picture','behind the chest','on the rug'
  ],[
    '鏡子裏','書架後面','窗戶旁','掛畫裏','寶箱後面','地毯上'
  ])
  function cushion(x,y,k,tilt,top,mid,rim,thread,star=false){
    at(x,y,k,()=>{
      g.rotate(tilt)
      oval(0,13,31,6,'#41260d31')
      path('M-32 -12Q-31 -17 -22 -13Q0 -19 23 -12Q34 -16 32 -9Q29 0 32 10Q34 16 23 13Q0 19 -22 13Q-36 17 -32 7Q-28 0 -32 -12Z',
        grad(-14,30,top,mid,rim),rim,1.7)
      path('M-29 -11L-23 -9Q1 -15 23 -9L29 -11M-28 10L-22 9Q0 14 21 10L28 11',null,thread,1.1)
      path('M-26 -6Q-22 -3 -26 2M27 -4Q22 0 27 6',null,rim,1)
      if(star){
        path('M0 -10L3.2 -3.6L10 -3L5 2L6.4 9L0 5.4L-6.4 9L-5 2L-10 -3L-3.2 -3.6Z','#fff6b4','#9d561e',.8)
        for(const sign of [-1,1])A.spark(sign*16,0,.34,thread)
      }else{
        for(let i=-2;i<=2;i++)oval(i*8,0,1.2,1.2,thread)
      }
    })
  }
  function pile(){
    oval(177,218,60,8,'#182a3140')
    cushion(149,202,.74,-.31,'#fffac8','#f6b847','#a06533','#fff2c8')
    cushion(205,200,.77,.31,'#fff1ce','#ee8f73','#9e4940','#ffefd5')
    cushion(175,209,.97,-.05,'#fff7d5','#ffba44','#b86c2d','#fff3bf',true)
  }
  // A lower lip of each object masks part of the friend. The room itself
  // remains static, including the pupil's current painting and prizes.
  function peek(id,guest,p=1,t=1.12){
    const bob=1.8*Math.sin(Math.PI*p)
    g.save()
    try{
      const masks=[
        'M32 108C32 69 54 65 54 108C54 148 32 150 32 108Z',
        'M91 58H128V115H109L114 106L110 104L109 99L104 95L101 99L98 99L98 104L95 103L97 108L100 110L99 115H91Z',
        'M153 66H208V113H153Z',
        'M280 60L331 57V95H280Z',
        'M208 54H334V121.3L279 119.9Q264.1 115 258.1 135.1L256.1 136.3V143.3L257.7 144L257.7 158.7L256.4 160.3V170H208Z',
        'M138 135H226V206H138Z'
      ]
      g.clip(new Path2D(masks[id]))
      const [x,y,z]=[[43,139,.37],[105,121,.46],[196,139,.54],[318,111,.42],[263,168,.61],[181,226,.65]][id]
      S.buddyArt(guest,x,y-bob,z,0,t)
      if(id===0){
        rect(30,73,26,66,0,'#b2ffff2f')
        path('M32 100L49 78H54L32 107Z','#ffffff4b')
      }
    }finally{g.restore()}
  }
  function keepsake(guest,t=1.12,p=1){
    const pop=Math.sin(Math.PI*p)
    S.buddyArt(buddy,132,197-pop*6,.97,7,t)
    S.buddyArt(guest,224,195-pop*4,.96,7,t)
    pile()
    for(const s of [-1,1]){
      A.spark(178+101*s,165-10*pop,.67,'#fff4a0')
      A.spark(178+92*s,177-9*pop,.36,'#fffbcf')
    }
    at(178,88-4*pop,.79,()=>{
      path('M0 13C-32 -10 -6 -20 0 -7C6 -20 32 -10 0 13Z','#fa6e6a','#853635',1.8)
      path('M-12 -6Q-10 -11 -6 -10',null,'#ffdec6',2.2)
    })
  }
  function markSpot(id,good){
    const [x,y,w,h]=spots[id]
    g.save()
    try{
      rect(x+3,y+3,w-6,h-6,9,'#fffaac1f','#124353',4)
      rect(x+3,y+3,w-6,h-6,9,null,'#fff39d',2.3)
      if(good)at(x+w-11,y+12,1,()=>{
        oval(0,0,10,10,'#146750','#ffffdc',1.7)
        path('M-4 0L-1 4L5 -4',null,'#fff',2.3)
      })
    }finally{g.restore()}
  }
  function open(guest,back,from){
    const L=VillagePlaydate
    if(!V.guestId(guest)||V.guest()!==guest){L.open();return}
    const root=H.page(L.peekLabel(),'seek188',back||L.hub,from||L.label)
    root.classList.add('vqPage188','vfPage188')
    const host=buddy,labels=names(),name=nameOf(guest),st=S.read(),stones=VillageMyth.collection()
    const hero=el('div',root);hero.className='vqHero188 vfHero188'
    const head=el('div',hero);head.className='vfGoal188'
    const goal=el('strong',head)
    const dots=el('div',head);dots.className='vfSteps188';dots.role='img'
    const count=el('span',head);count.id='seekCount188'
    const picture=P.makeScene(hero)
    const over=S.sheet(picture.frame,360,240,3);over.className='vqCast188'
    const places=P.grouping(picture.frame,'vfSpots188',T('Check a hiding place','找找藏身處'))
    const say=el('p',hero);say.className='vfRiddle188';say.id='seekClue188'
    say.role='status';say.setAttribute('aria-atomic','true')
    const right=el('div',root);right.className='vqTools188 vfTools188'
    const title=el('strong',right,T('Where am I?','我在哪裏？'))
    const choices=P.grouping(right,'vfChoices188',T('Choose a place','選一個地方'))
    const switches=el('div',right);switches.className='vqPair188'
    const hint=button(T('Hint','提示'),help,switches)
    hint.id='seekHint188';hint.className='vGo187'
    const trick=button('',()=>{
      if(!canSearch())return
      hard=!hard
      setTrick()
      speak()
      anim.still()
    },switches)
    trick.id='seekMode188'
    const guide=el('p',right);guide.className='vqNote188'
    const success=el('div',right);success.className='vfFound188';success.hidden=true
    const next=button('',again,success)
    next.id='seekNext188';next.className='vGo187'
    const album=button(L.shelfTitle(),()=>from===L.shelfTitle&&back?back():L.album(back||L.hub,from||L.label,guest,'search'),success)
    album.id='seekPicture188'
    button(L.label(),H.resume,success).className='vPlain187'
    const warn=L.message(right)
    let game=V.spots(guest),panel=game.found,old=V.get().seeks[guest]
    let hard=false,ready=false,closed=false,won=false,level=0,misses=new Set(),first=!V.get().guests[guest]?.search
    const valid=()=>!closed&&root.isConnected&&buddy===host&&V.guest()===guest&&dlg.open&&!document.getElementById('changed16')
    const canSearch=()=>valid()&&ready&&!won
    const target=()=>game.order[panel]
    const behind=()=>clues()[target()][(guest+panel+host)%3]
    const pair=i=>[hot[i],cards[i]]
    const buttons=(i,where)=>{
      const b=button('',()=>guess(i),where)
      b.ariaLabel=b.title=labels[i]
      return b
    }
    const hot=spots.map(([x,y,w,h],i)=>{
      const b=buttons(i,places)
      b.dataset.hide188=i
      b.style.left=(x/360*100)+'%';b.style.top=(y/240*100)+'%'
      b.style.width=(w/360*100)+'%';b.style.height=(h/240*100)+'%'
      b.tabIndex=-1
      return b
    })
    const thumbs=[]
    const cards=spots.map((spot,i)=>{
      const b=buttons(i,choices)
      b.dataset.find188=i
      thumbs.push(S.sheet(b,84,62,2))
      el('span',b,labels[i])
      const done=el('b',b,'×');done.ariaHidden='true';done.hidden=true
      return b
    })
    const anim=S.heartbeat(root,(p,t)=>{
      if(!ready||!valid())return
      S.paper(over,360,240,()=>{
        if(won&&panel===2){keepsake(guest,t,p);return}
        if(won){
          const bounce=7*Math.sin(Math.PI*p)
          S.buddyArt(guest,180,197-bounce,1.07,7,t)
          for(let i=0;i<4;i++)A.spark([118,237,124,242][i],126+i*13-bounce,.41+(i%2)*.25)
        }else if(!hard||level>=2){
          peek(target(),guest,p,t)
          if(target()===4&&stones?.some(Boolean))S.jewels(stones)
        }
        pile()
        if(won||level>=2)markSpot(target(),won)
      })
    },720)
    function detail(){
      const correct=target()
      if(!won)return ''
      const pos=found()[correct]
      return T('You found '+name+' '+pos+'!','你在'+pos+'找到'+name+'了！')
    }
    function speak(wrong=-1){
      if(won){
        const end=panel===2?(V.temporary()?S.warning():first?T(' A new picture in your friend album!',' 好友相簿多了一張相片！'):
          T(' Your picture is in the friend album.',' 相片已放入好友相簿。')):''
        say.textContent=detail()+end
        say.dataset.seek188='found'
      }else{
        const wrongPlace=wrong>=0?T('You checked the '+labels[wrong].toLowerCase()+'. ','你已找過'+labels[wrong]+'。'):''
        const lead=level>1?T('Look inside the yellow line.','看看黃線圈起的地方。'):level===1?extra()[target()]:behind()
        say.dataset.seek188=wrong>=0?'again':level?'hint':'clue'
        say.textContent=wrongPlace+lead
        if(misses.size){
          const left=labels.length-misses.size
          say.textContent+=T(' '+left+(left===1?' spot left.':' spots left.'),' 還有 '+left+' 個地方未找過。')
        }
      }
    }
    function setTrick(){
      trick.textContent=hard?T('Peek','讓我看'):T('Clues only','只看提示')
      trick.ariaLabel=hard?T('Show a peeking friend','讓朋友探出頭來'):T('Hide the friend and use clues only','把朋友藏起來，只看提示')
      trick.disabled=!ready||level>=2
      guide.textContent=hard?T('Use the clue to find me. Tap Peek if you need to see me.','猜猜我躲在哪裏。想看看我，請點「讓我看」。'):
        T('Tap the room or choose a picture. Try Clues only for a trickier game.','點房間或選圖畫。想玩難一點的，可選「只看提示」。')
    }
    function display(){
      const done=panel+Number(won)
      goal.textContent=won?T('Found you!','找到你了！'):T('Find '+name+'!','找出'+name+'！')
      count.textContent=done+'/3'
      dots.replaceChildren()
      for(let j=0;j<3;j++){
        const badge=el('i',dots,j<done?'✓':'')
        badge.className=j<done?'vfGot188':''
      }
      dots.ariaLabel=T('Found '+done+' of 3','已找到 '+done+' 次，共 3 次')
      const finish=won&&panel===2
      choices.hidden=places.hidden=switches.hidden=title.hidden=guide.hidden=won
      if(!ready)places.hidden=true
      success.hidden=!won
      album.hidden=!finish
      next.textContent=finish?T('Play again','再玩一次'):T('Hide again','再躲一次')
      hint.disabled=!ready||level>=2
      hint.textContent=level===0?T('Hint','提示'):level===1?T('Show me','指給我看'):T('Look here','看這裏')
      setTrick()
      for(const [i,b] of cards.entries()){
        const used=misses.has(i)
        for(const c of pair(i)){
          c.ariaLabel=labels[i]+(used?T(' · Checked',' · 已找過'):level>1&&i===target()?T(' · Try here',' · 試試這裏'):'')
          c.classList.toggle('vfChecked188',used)
          c.classList.toggle('vfTry188',i===target()&&level>=2)
          c.disabled=!ready
        }
        b.querySelector('b').hidden=!used
      }
      picture.canvas.ariaLabel=won?detail():T('Six hiding places in the room. ','房間裏有六個藏身處。')+(level?extra()[target()]:behind())
    }
    function persist(next,final){
      const saved=V.update(guest,'seeks',old,next,final)
      old=final?null:next
      warn(saved?'':S.warning())
    }
    function focusResult(){
      say.tabIndex=-1
      say.focus({preventScroll:true})
      dlg.scrollTop=0
    }
    function help(){
      if(!canSearch())return
      level=Math.min(2,level+1)
      display();speak();anim.play()
      if(level===2)cards[target()].focus({preventScroll:true})
      say.scrollIntoView({block:'nearest',behavior:'instant'})
    }
    function guess(i){
      if(!canSearch())return
      if(i!==target()){
        misses.add(i)
        level=Math.max(level,Math.min(2,misses.size))
        display();speak(i);anim.play()
        say.scrollIntoView({block:'nearest',behavior:'instant'})
        return
      }
      won=true
      if(panel===2)persist(game,true)
      else{
        game={...game,found:panel+1}
        persist(game,false)
      }
      display();speak();anim.play()
      focusResult()
    }
    function again(){
      if(!won||!valid()||!ready)return
      if(panel===2){
        const last=target()
        game=V.spots(guest)
        if(game.order[0]===last&&game.found===0)game={order:[game.order[1],game.order[0],game.order[2]],found:0}
        first=false
        persist(game,false)
      }
      won=false;level=0;misses=new Set()
      panel=game.found
      display();speak();anim.play()
      focusResult()
    }
    function drawTiles(){
      // The miniature choices always show empty hiding places.
      for(const [i,[,,,,cx,cy,span]] of spots.entries()){
        const width=span,height=span*62/84
        const tile=thumbs[i],slide=drawingOfEmptyRoom
        S.paper(tile,84,62,()=>g.drawImage(slide,(cx-width/2)*3,(cy-height/2)*3,width*3,height*3,0,0,84,62))
      }
    }
    const drawingOfEmptyRoom=document.createElement('canvas')
    drawingOfEmptyRoom.width=1080;drawingOfEmptyRoom.height=720
    picture.paint('home',st,'',()=>S.baseScene(st,stones,null,true),ok=>{
      ready=ok
      over.hidden=!ok
      if(ok){
        S.paper(drawingOfEmptyRoom,360,240,()=>{g.drawImage(picture.canvas,0,0,360,240);pile()})
        drawTiles()
        if(!old)persist(game,false)
      }
      display();speak()
      if(ok)anim.play()
    })
    S.ownView(()=>{closed=true;anim.stop();picture.close()})
  }
  return {open,keepsake,spots,names,clues,peek,pile}
})()

;
/* village-playdate.js */
// Everything happens inside the village. An invitation only changes which
// in-game friend visits this buddy’s house. No network or real name is used.
window.VillagePlaydate=(()=>{
  'use strict'
  const H=VillageHome,P=VillagePictures,S=VillageStudio,V=VillageVisits,U=VillageSupper,D=VillageTable
  const label=()=>T('Play together','一起玩')
  const inviteLabel=()=>T('Invite a friend','請朋友來玩')
  const shelfTitle=()=>T('Friend album','好友相簿')
  const savedTitle=()=>T('Our picture','我們的照片')
  const snackLabel=()=>T('Snack time','茶點時間')
  const peekLabel=()=>T('Hide and seek','捉迷藏')
  const counter=d=>V.badgeCount(d)+'/9'
  const friends=()=>Array.from({length:10},(_,i)=>i).filter(V.guestId)
  const together=i=>nameOf(buddy)+T(' and ','和')+nameOf(i)
  const storageBlock=()=>T('A newer visit is saved. Reopen the village before changing guests.','已有更新的到訪紀錄。請重新開啟村莊，再換訪客。')
  function intro(n){
    return T([
      'I’ll bring my best hiding trick.','I know a story about a midnight feast.','Did you see a tail behind the curtain?',
      'Can we invent a snack?','I brought some warm buns.','Let’s play at our own pace.',
      'Hop, hop! Hide and seek?','I can fit three snacks in my pouch.','Let’s make a picture to keep.','I know a secret place to hide.'
    ],[
      '我會用最厲害的躲藏招數。','我有個關於午夜派對的故事。','你看見窗簾後面的尾巴嗎？',
      '一起發明新茶點，好嗎？','我帶了熱騰騰的麵包來。','我們慢慢玩吧。',
      '跳呀跳！玩捉迷藏好嗎？','我的育兒袋可放三份茶點。','一起做張照片留念吧。','我知道一個秘密藏身處。'
    ])[n]
  }
  function add(menu){
    const guest=V.guest()
    const hint=guest<0?inviteLabel():T(nameOf(guest)+' is here!',nameOf(guest)+'來了！')
    H.artButton(menu,'playdate188',label(),hint,open,D.invitation)
  }
  function card(parent){
    const b=button('',()=>album(()=>VillageStatus.open(2,'friendsAlbum188'),VillageStatus.label),parent)
    b.className='vsTrail188';b.id='friendsAlbum188'
    const img=el('span',b);img.className='vsRound188'
    art(img,64,64,()=>at(32,32,.92,D.album))
    const info=el('span',b);info.className='vsInfo188'
    const line=el('span',info)
    el('strong',line,shelfTitle());el('b',line,counter())
    el('small',info,T(nameOf(buddy)+'’s guests · Play to fill the album',nameOf(buddy)+'的訪客・一起玩，收集合照'))
    el('span',b,'›').ariaHidden='true'
  }
  function open(){V.guestId(V.guest())?hub():choose()}
  function message(container){
    const node=el('p',container)
    node.role='status'
    node.className='vMsg187'
    const say=(str='')=>{
      const warning=str||(V.thisPage()||V.temporary()?S.warning():'')
      node.hidden=!warning
      node.textContent=warning
    }
    say()
    return say
  }
  function cardGrid(root,data,active,onChoose,albumPage=false){
    const grid=P.grouping(root,'vqInvites188',albumPage?shelfTitle():inviteLabel())
    const buttons=new Map()
    for(const id of friends()){
      const info=data.guests[id],n=Number(!!info?.search)+Number(!!info?.tea)
      const b=button('',()=>{if(grid.isConnected)onChoose(id)},grid)
      b.dataset.friend188=id
      const pic=S.sheet(b,86,90,2)
      S.paper(pic,86,90,()=>S.buddyArt(id,43,84,.81,n?7:0,1.01))
      const who=el('span',b,nameOf(id))
      if(n){
        const pin=el('b',b,'✓');pin.ariaHidden='true'
        b.classList.add('vqFilled188')
      }
      const title=n===0?T('Make a memory','一起留念'):n===1?T('One picture','一張合照'):T('Two pictures','兩張合照')
      b.title=b.ariaLabel=nameOf(id)+' · '+title
      if(albumPage)el('small',b,n?n+'/2':T('Play','去玩'))
      buttons.set(id,b)
    }
    function mark(id){
      for(const [n,b] of buttons)P.mark(b,id===n)
    }
    mark(active)
    return mark
  }
  function choose(initial,back,from,destination){
    const expected=V.guest(),switching=V.guestId(expected)
    const leave=back||(switching?hub:H.resume)
    const title=from||(switching?label:H.label)
    const root=H.page(inviteLabel(),'guest188',leave,title)
    root.classList.add('vqPage188','vqChoose188')
    const data=V.get(),st=S.read(),stones=VillageMyth.collection()
    let next=V.guestId(initial)?initial:(friends().find(id=>!data.guests[id]&&id!==expected)??friends().find(id=>id!==expected))
    const view=el('div',root);view.className='vqHero188'
    const room=P.makeScene(view)
    const caption=el('div',view);caption.className='vqInviteText188';caption.role='status'
    const speaker=el('strong',caption)
    const phrase=el('span',caption)
    const right=el('div',root);right.className='vqTools188'
    el('strong',right,T('Who can come over?','想請誰來作客？'))
    const mark=cardGrid(right,data,next,preview)
    const go=button('',send,right)
    go.id='invite188';go.className='vGo187'
    const say=message(right)
    const info=el('p',view)
    info.className='vqNote188'
    info.textContent=switching?T('Inviting a new friend sends '+nameOf(expected)+' home.','請新朋友來，'+nameOf(expected)+'就會先回家。'):
      T('Your guest can play in all your rooms.','訪客可以在每個房間和你玩。')
    function preview(id){
      if(!V.guestId(id)||!root.isConnected)return
      next=id
      mark(id)
      const name=nameOf(next)
      speaker.textContent=name
      phrase.textContent=intro(next)
      go.textContent=id===expected?T('Play with '+name,'和'+name+'玩'):T('Invite '+name,'邀請'+name)
      if(destination)go.textContent+=' · '+(destination==='tea'?snackLabel():peekLabel())
      room.paint('home',st,T('Room preview · ','小屋預覽・')+together(id),()=>{
        S.baseScene(st,stones);S.pals(id,7,.92)
      },()=>{})
    }
    function send(){
      if(!root.isConnected)return
      const result=V.invite(next,expected)
      if(result==='changed'){say(storageBlock());return}
      if(destination==='tea')VillageSnacks.open(next,leave,title)
      else if(destination==='search')VillageSeek.open(next,leave,title)
      else hub(true)
    }
    preview(next)
    S.ownView(room.close)
  }
  function hub(hello=false){
    const id=V.guest()
    if(!V.guestId(id)){choose();return}
    const name=nameOf(id)
    const root=H.page(label(),'visit188',H.resume,H.label)
    root.classList.add('vqPage188','vqVisit188')
    const data=V.get(),st=S.read(),stones=VillageMyth.collection()
    const view=el('div',root);view.className='vqHero188'
    const room=P.makeScene(view)
    const caption=el('div',view);caption.className='vqInviteText188';caption.role='status'
    const lead=el('strong',caption,name)
    el('span',caption,hello?T('I’m here! Which game shall we play?','我來了！我們玩哪款遊戲？'):intro(id))
    const right=el('div',root);right.className='vqTools188'
    const pair=T('With '+name,'和'+name+'一起')
    const status=el('strong',right,pair)
    const info=data.guests[id]
    const waiting=data.plates[V.party(id)]||V.tray(id,V.first(year,5,data),data)
    const title=waiting?T('Continue tray '+(waiting.id+1),'繼續第'+(waiting.id+1)+'盤'):
      grade()+' · '+V.completed(year,data)+T('/6 trays shared','/6 盤已分好')
    H.artButton(right,'snack188',snackLabel(),title,()=>VillageSnacks.open(id),()=>D.food(V.choose(id,data).f,0,0,46))
    const seeking=data.seeks[id]
    const text=seeking?T('Continue · '+seeking.found+'/3','繼續・'+seeking.found+'/3'):
      info?.search?T('Play again','再玩一次'):T('Find '+name+' three times','找出'+name+'三次')
    if(window.VillageSeek)H.artButton(right,'seek188',peekLabel(),text,()=>VillageSeek.open(id),D.search)
    H.artButton(right,'album188',shelfTitle(),counter(data)+T(' friends',' 位朋友'),()=>album(hub,label,id),D.album)
    const row=el('div',right);row.className='vqPair188'
    const snap=button(T('Photo together','一起拍照'),()=>P.photo('home',hub,label),row);snap.id='both188'
    button(T('Change guest','換訪客'),()=>choose(),row).id='other188'
    const bye=button(T('Say goodbye','道別'),()=>{
      if(!root.isConnected)return
      const result=V.invite(-1,id)
      if(result==='changed'){say(storageBlock());return}
      H.open(T(name+' waved goodbye. Invite a friend any time!',name+'揮手道別。隨時再邀請朋友來玩吧！'))
    },right)
    bye.className='vPlain187';bye.id='bye188'
    const say=message(right)
    const cast=S.sheet(room.frame,360,240,3);cast.className='vqCast188'
    const anim=S.heartbeat(root,(p,t)=>S.paper(cast,360,240,()=>{
      const z=Math.sin(p*Math.PI)
      S.buddyArt(id,229+38*(1-p),192-4*z,.99,7,t)
      S.buddyArt(buddy,129,197,1.08,7,t)
      for(const side of [-1,1])VillageMythArt.spark(180+side*99,121+8*Math.sin(t*3+side),.72)
      if(hello)at(180,70+3*z,.7+.2*z,()=>path('M0 16C-32 -7 -8 -25 0 -8C8 -25 32 -7 0 16Z','#f56b65','#832d30',1.9))
    }),1230)
    room.paint('home',st,together(id)+T(' on the rug','在地毯上'),()=>S.baseScene(st,stones),ok=>{
      cast.hidden=!ok
      if(ok)anim.play()
    })
    S.ownView(()=>{room.close();anim.stop()})
  }
  function album(back=H.resume,from=H.label,select,kind='tea'){
    const root=H.page(shelfTitle(),'memories188',back,from)
    root.classList.add('vqPage188','vqAlbum188')
    const data=V.get(),choices=friends(),st=S.read(),stones=VillageMyth.collection()
    let guest=V.guestId(select)?select:(choices.find(i=>data.guests[i])??choices[0])
    let active=kind,serial=0,printLine=''
    const left=el('div',root);left.className='vqHero188'
    const scene=P.makeScene(left)
    const cap=el('div',left);cap.className='vqInviteText188';cap.role='status'
    const head=el('strong',cap)
    const info=el('span',cap)
    const row=el('div',left);row.className='vqPair188'
    const kinds=new Map()
    for(const [key,title] of [['tea',snackLabel()],['search',peekLabel()]]){
      if(key==='search'&&!window.VillageSeek)continue
      const b=button(title,()=>render(guest,key),row)
      b.dataset.memory188=key
      kinds.set(key,b)
    }
    const links=el('div',left);links.className='vqPair188'
    const go=button('',()=>{
      if(V.guest()===guest){
        if(active==='tea')VillageSnacks.open(guest,reopen,shelfTitle)
        else VillageSeek.open(guest,reopen,shelfTitle)
      }else choose(guest,reopen,shelfTitle,active)
    },links)
    go.id='albumPlay188';go.className='vGo187'
    const save=button(T('Save picture','儲存照片'),print,links)
    save.id='keep188'
    const right=el('div',root);right.className='vqTools188'
    const book=el('strong',right,nameOf(buddy)+T('’s friends · ','的朋友 · ')+counter(data))
    const mark=cardGrid(right,data,guest,id=>render(id,data.guests[id]?.tea?'tea':data.guests[id]?.search?'search':'tea'),true)
    const detail=el('p',right,T('Finish a game together to fill a page. These pictures use your current outfits.',
      '一起完成遊戲，收集合照。相簿會顯示你們現在的服裝。'))
    detail.className='vqNote188'
    const warn=message(right)
    function reopen(){album(back,from,guest,active)}
    function render(id,key){
      if(!root.isConnected||!V.guestId(id))return
      guest=id
      const record=data.guests[id]
      if(!kinds.has(key))key='tea'
      active=key
      mark(id)
      const tea=key==='tea',owned=!!record?.[key],scheduled=V.guest()===id
      const title=tea?snackLabel():peekLabel()
      for(const [type,btn] of kinds){
        btn.textContent=(record?.[type]?'✓ ':'')+(type==='tea'?snackLabel():peekLabel())
        P.mark(btn,type===active)
      }
      head.textContent=together(id)
      go.textContent=scheduled?T(owned?'Play again':'Play now',owned?'再玩一次':'開始玩'):T('Invite '+nameOf(id),'邀請'+nameOf(id))
      go.ariaLabel=scheduled?go.textContent+' · '+title:go.textContent
      save.hidden=!owned
      links.classList.toggle('vqOne188',!owned)
      // Keep each name beside its own quantity, directly under the matching plate.
      const meal=!!(owned&&tea)
      cap.classList.toggle('vqPhotoMeal188',meal)
      let words
      if(meal){
        const [y,n,f]=record.tea,q=U.puzzle(y,n)
        const total=U.unit(q.n,f)
        head.textContent=T('We shared '+total+'!','我們分了'+total+'！')
        info.replaceChildren()
        const portion=(who,amount)=>{
          const b=el('b',info)
          el('span',b,nameOf(who))
          el('em',b,String(amount))
          b.ariaLabel=nameOf(who)+' · '+amount
        }
        portion(buddy,q.left)
        portion(id,q.right)
        // The two plate labels use a grid in the album. Keep each name with
        // its amount when the save view renders these as a single line.
        printLine=nameOf(buddy)+'\u00a0'+q.left+' · '+nameOf(id)+'\u00a0'+q.right
        words=head.textContent+' '+printLine
      }else{
        words=owned?T('Found you three times!','找到你三次了！'):
          T('Play '+title+' together for a picture.','一起玩「'+title+'」，收集合照。')
        printLine=info.textContent=words
      }
      const request=++serial
      scene.paint(owned&&tea?'kitchen':'home',st,together(id)+' · '+words,()=>{
        if(owned&&tea){
          const [y,n,f]=record.tea
          D.final(id,U.puzzle(y,n),f)
        }else{
          S.baseScene(st,stones)
          if(owned)VillageSeek.keepsake(id)
          else{
            rect(0,0,360,240,0,'#1d314948')
            S.pals(id,0,.98)
            at(180,58,.94,D.invitation)
          }
        }
      },ok=>{if(request===serial)save.disabled=!ok||!owned})
    }
    function print(){
      if(!root.isConnected||scene.frame.dataset.ready!=='yes'||!data.guests[guest]?.[active])return
      let dataURI=''
      try{dataURI=scene.canvas.toDataURL('image/png')}catch{}
      if(!dataURI.startsWith('data:image/png;base64,')){
        warn(T('Take a screenshot to keep this picture.','請截圖以保留相片。'))
        return
      }
      const box=H.page(savedTitle(),'keepsake188',reopen,shelfTitle)
      box.classList.add('vpPage188','vpPrint188','vqPage188')
      const frame=el('div',box);frame.className='vpPrintFrame188'
      const pic=el('img',frame);pic.width=1080;pic.height=720;pic.src=dataURI;pic.alt=scene.canvas.ariaLabel
      const caption=el('div',frame);caption.className='vpCaption188'
      el('strong',caption,head.textContent);el('span',caption,printLine)
      const tools=el('div',box);tools.className='vqTools188'
      const link=el('a',tools,T('Save picture','儲存照片'))
      link.id='downloadVisit188';link.className='vpSave188';link.download='MathQuiz-'+(active==='tea'?'snack':'hide')+'-'+buddy+'-'+guest+'.png'
      link.href=dataURI
      el('p',tools,T('On a phone you can also press and hold the picture.','用手機時，也可以長按照片來儲存。')).className='vqNote188'
      button(shelfTitle(),reopen,tools).className='vPlain187'
      button(H.label(),H.resume,tools).className='vPlain187'
    }
    if(!data.guests[guest]?.tea&&data.guests[guest]?.search)active='search'
    render(guest,active)
    S.ownView(scene.close)
  }
  return {open,hub,choose,album,card,add,counter,label,shelfTitle,snackLabel,peekLabel,message,together}
})()

;
/* village-decor.js */
// A style belongs to the pupil's selected buddy. Trying a choice changes
// only this view, never a story outcome, award, current puzzle or portrait.
window.VillageDecor=(()=>{
  'use strict'
  const S=VillageStudio,H=VillageHome,P=VillagePictures
  const title=()=>T('Style my room','打扮小屋')
  const rooms=()=>T(['Valley','Seaside','Snow'],['山谷','海邊','雪地'])
  const skies=()=>T(['Day','Night'],['白天','夜晚'])
  const trims=()=>T(['None','Flags','Flowers','Stars'],['不掛','彩旗','花朵','星星'])
  const scene=st=>rooms()[st.style||0]+' · '+skies()[+st.night]
  const describe=st=>scene(st)+' · '+(st.trim?trims()[st.trim]+T(' over the window. ','掛在窗戶上方。'):'')+T([
    'Hills and cottages beyond the trees.','A lighthouse looks over the bay.','Snow on the trees and roofs.'
  ],['樹後面有山巒和小屋。','燈塔守着海灣。','白雪蓋着大樹和屋頂。'])[st.style||0]+VillageWindow.describe(st)
  const greeting=st=>!st.quiet?VillageWindow.greeting(st):st.night?T([
    'The moon is out! Tap the window for sunshine.',
    'The light is on! Can you see the little boat?',
    'Look up! Can you see the colours in the night sky?'
  ],[
    '月亮出來了！點窗戶，讓陽光灑進來。',
    '燈塔亮起來了！看見小帆船嗎？',
    '抬頭看看，夜空裏有甚麼顏色？'
  ])[st.style||0]:T([
    'Good morning! Look for the little village outside.',
    'Good morning! Can you spot the lighthouse?',
    'Good morning! Where has the snow landed?'
  ],['早安！看看窗外的小村莊。','早安！看得到燈塔嗎？','早安！雪花落在哪裏呢？'])[st.style||0]
  function roller(){
    const ink='#5b3a26'
    path('M-11 -7H22V6L-1 11V17',null,ink,6)
    path('M-11 -7H22V6L-1 11V17',null,'#e7e0c6',2.4)
    rect(-21,-19,37,23,7,grad(-19,23,'#baf9ed','#209781','#106866'),ink,2.8)
    path('M-15 -14H8',null,'#c5fff2',3)
    rect(-7,11,12,17,4,grad(11,17,'#ffd763','#e97a28'),ink,2.8)
    line(-3,15,-3,20,'#ffeca6',1.7)
    path('M-17 7C-17 7-5 21-16 21S-17 7-17 7Z','#33b6a0',ink,2.1)
  }
  function add(parent){
    const b=button('',()=>open(),parent)
    b.id='style188';b.ariaLabel=title();b.title=title()
    const icon=art(b,58,62,()=>at(29,27,1,roller))
    if(icon)icon.setAttribute('aria-hidden','true')
    el('span',b,T('Style','佈置'))
    return b
  }
  function detail(kind,i,night){
    const ink='#633525'
    if(kind===1){
      const paint=[['#ffe7ad','#e3482f'],['#9bffe7','#088084'],['#ffef76','#ed902c']][i%3]
      path('M-6.2 0L0 12.5 6.2 0Z',grad(0,12,...paint),ink,.92)
      path('M-3.5 1.8L0 8.6 3.5 1.8Z',paint[1])
      line(-4,.9,4,.9,'#fff6c6',.9)
    }else if(kind===2){
      path('M0 6Q-7 6-8 1Q-1 -1 0 6M0 6Q7 7 8 2Q1 -1 0 6Z','#46935b','#294e32',.7)
      const shade=i%2?'#ff739c':'#ffffde'
      for(let k=0;k<5;k++)at(0,6,1,()=>{
        g.rotate(k*Math.PI*.4)
        oval(0,-3.6,2.53,3.45,shade,'#8b4030',.6)
      })
      oval(0,6,3,3,'#ffbf27','#934419',.65);oval(-.85,5,.95,.95,'#fff7b9')
    }else if(kind===3){
      if(night){
        const halo=g.createRadialGradient(0,6,2,0,6,14)
        halo.addColorStop(0,'#ffe56fc7');halo.addColorStop(1,'#fff68400')
        oval(0,6,14,14,halo)
      }
      line(0,0,0,5,ink,1)
      at(0,i%2?6:8,i%2?.69:1,()=>{
        path('M0 -7L2.15 -2.45 7 -2 3.18 1.5 4.3 6.55 0 4.2 -4.3 6.55 -3.18 1.5 -7 -2 -2.15 -2.45Z',grad(-6,13,'#fffed1','#ffda41','#f39d1d'),ink,.85)
        path('M-2.8 1L0 -4 2.8 1 0 0Z','#fffae4')
      })
    }
  }
  function hang(kind,night){
    if(kind<1||kind>3)return
    for(const [c,w] of [['#612e1fca',2],['#ffe27e',.82]])
      path('M108 8Q180 36 252 8',null,c,w)
    for(const x of [108,252])oval(x,8,2.45,2.45,'#ffe99b','#743319',.8)
    for(let i=0;i<9;i++){
      const dx=16*(i-4)
      at(dx+180,22-14*(dx/72)**2,1,()=>{
        g.rotate((kind===3?-.06:-.34)*dx/72)
        detail(kind,i,night)
      })
    }
  }
  function paintPlace(i){
    const ink='#573524'
    if(i===0){
      oval(0,10,26,11,'#87bd53','#3a6d30',2.1)
      rect(-11,-6,27,20,3,'#ffebae',ink,2.3)
      rect(4,-17,7,11,1,'#b17549',ink,1.8)
      path('M-17 -5L2 -22Q4 -23 6 -20L21 -5Q19 -2 13 -2L1 -13L-11 -2Q-16 -2 -17 -5Z',grad(-20,18,'#ffb244','#d35332'),ink,2.2)
      rect(-6,3,9,11,2,'#39797a',ink,1.8)
      oval(9,4,3.8,3.8,'#99edeb',ink,1.7)
      rect(-20,0,4,15,2,'#b37644',ink,1.8)
      oval(-18,-4,9,11,grad(-14,20,'#cfe676','#4aa753'),ink,1.9)
    }else if(i===1){
      oval(0,16,26,7,'#37bacc','#1b607d',2.1)
      path('M-3 -5L9 -5 14 15H-8Z','#fff8d7',ink,2.2)
      path('M-3 -3H8L10 4H-5Z','#ed4e39')
      rect(-4,-15,14,10,1,'#ffe742',ink,2)
      path('M-7 -16L3 -24 13 -16Z','#e65535',ink,2)
      line(-7,-5,13,-5,ink,2.2)
      path('M-11 -15L-27 -18 -27 -4Z','#ffe350')
      path('M-24 13L-16 2V13Z','#fff1cb',ink,1.25)
      path('M-25 14H-11L-14 18H-23Z','#ee7948',ink,1.55)
      path('M-7 18Q-3 14 0 18T8 18T16 18','#96efff','#eaffff',2)
    }else{
      path('M-28 14L-4 -22Q-2 -25 1 -21L24 15Z','#756ab9','#3d406b',2.1)
      path('M-16 -3L-4 -22Q-2 -25 1 -21L14 -1L4 -5 0 1 -5 -6 -11 -1Z','#fffef0','#433f70',1.7)
      path('M-22 18Q-17 5 0 13Q8 7 23 14Q27 20 4 21T-22 18Z','#c2e8fe','#426b96',1.8)
      path('M13 -7L23 7H19L26 15H1L7 7H4Z','#187f70','#294153',1.9)
      path('M6 5L13 -7 20 4 15 2 12 6 10 3Z','#f9faf9')
      oval(-21,-8,3,3,'white','#669ea6',1.1);oval(12,-17,2.6,2.6,'white','#669ea6',1.1)
    }
  }
  function light(i){
    if(!i){
      for(let n=0;n<8;n++)at(0,0,1,()=>{g.rotate(n*Math.PI/4);line(0,-14,0,-19,'#c3780f',3.5)})
      oval(0,0,11,11,grad(-12,22,'#fff4a7','#ffc71c'),'#94551c',2)
    }else{
      path('M-2 -17C-12 -6-4 8 14 4Q18 3 15 8C1 29-25 10-15 -9Q-11 -16 -2 -17Z',grad(-16,33,'#fff9b1','#fac539'),'#69482e',2)
      VillageMythArt.spark(10,-9,.87,'#eaaa24')
    }
  }
  function trimIcon(i){
    if(!i){
      oval(0,0,12,12,'#fffdeb','#8b715b',2.6);line(-8,8,8,-8,'#8b715b',2.6)
    }else at(0,-11,1.82,()=>detail(i,0,false))
  }
  function open(){
    const host=buddy,guest=S.invited(),stones=VillageMyth.collection()
    let source=S.read(),draft={...source}
    const root=H.page(title(),'decor188',H.resume,H.label)
    root.classList.add('vdPage188')
    const film=el('div',root);film.className='vdStage188'
    const preview=P.makeScene(film)
    preview.canvas.id='previewRoom188'
    const legend=el('div',film)
    legend.id='styleCaption188';legend.role='status';legend.setAttribute('aria-atomic','true')
    const tools=el('div',root);tools.className='vdOptions188'
    let closed=false
    const buttons=[]
    function row(parent,id,heading,names,icon,box,step){
      const group=P.grouping(parent,'vdPick188 vd'+id+'188',heading)
      group.style.setProperty('--tiles',names.length)
      names.forEach((name,i)=>{
        const b=button('',()=>{
          if(closed||host!==buddy)return
          draft[id]=step(i)
          render()
        },group,0,draft[id]===step(i))
        b.dataset[id+'188']=String(i)
        art(b,box[0],box[1],()=>at(box[0]/2,box[1]/2,1,()=>icon(i)))
        el('span',b,name)
        buttons.push({b,id,value:step(i)})
      })
    }
    row(film,'night',T('Light in the room','房間光線'),skies(),light,[44,44],Boolean)
    row(tools,'style',T('Choose a view','選擇景色'),rooms(),paintPlace,[62,51],Number)
    row(tools,'trim',T('Hang decorations over the window','在窗戶上方掛裝飾'),trims(),trimIcon,[34,34],Number)
    const windowOption=VillageWindow.control(tools,()=>{
      if(closed||host!==buddy||!root.isConnected)return
      draft.quiet=!draft.quiet;render()
    })
    const keep=button('',apply,tools)
    keep.id='saveRoom188';keep.className='vGo187'
    const note=el('p',tools)
    note.id='styleWarning188';note.role='status'
    note.hidden=true
    const cancel=button(T('Back without saving','不儲存，返回我的家'),H.resume,tools)
    cancel.id='cancelRoom188';cancel.className='vPlain187'
    const differs=(a,b)=>a.style!==b.style||a.night!==b.night||a.trim!==b.trim||!!a.quiet!==!!b.quiet
    function render(){
      if(closed||!root.isConnected)return
      for(const {b,id,value} of buttons)P.mark(b,draft[id]===value)
      windowOption(draft)
      const changed=differs(draft,source)
      const text=[scene(draft)]
      if(draft.trim)text.push(trims()[draft.trim])
      legend.textContent=text.join(' · ')
      const label=nameOf(host)+(guest<0?'':T(' and ','和')+nameOf(guest))+' · '+describe(draft)+' · '+
        S.wallName(draft)
      keep.textContent=changed?T('Use this style','用這個款式'):T('My current style','正在使用')
      cancel.textContent=changed?T('Back without saving','不儲存，返回我的家'):T('Back to My Home','返回我的家')
      preview.paint('home',draft,label,()=>{
        S.baseScene(draft,stones)
        P.decorate('home',7,guest)
      },ready=>{keep.disabled=!ready||!changed})
    }
    function fresh(){
      const next=S.read(host)
      if(differs(next,source)){
        note.hidden=false
        note.textContent=T('Your room changed on another page. Pick a style again.','另一頁改了小屋的款式，請再選一次。')
        source=next;draft={...next};render()
        return false
      }
      if(!S.sameWall(next,source)){
        source=next;draft={...draft,picture:next.picture,frame:next.frame,post:next.post,portrait:next.portrait}
        render()
      }
      return true
    }
    function apply(){
      if(closed||!root.isConnected||host!==buddy||keep.disabled||!fresh()||keep.disabled)return
      const {style,night,trim,quiet}=draft
      const ok=S.change({style,night,trim,quiet},host)
      H.open(ok?greeting(draft):S.warning())
    }
    const changed=e=>{if(!closed&&host===buddy&&root.isConnected&&(!e.key||e.key===key+'.home188.'+host))fresh()}
    window.addEventListener('storage',changed)
    S.ownView(()=>{closed=true;preview.close();window.removeEventListener('storage',changed)})
    if(S.sessionOnly()){note.textContent=S.warning();note.hidden=false}
    render()
  }
  return {open,add,title,describe,greeting,hang,rooms,trims,skies}
})()

;
/* village-postcards.js */
// The pictures follow existing progress. No extra points, claims or reward ledger.
window.VillagePostcards=(()=>{
  'use strict'
  const S=VillageStudio,P=VillagePictures,H=VillageHome,V=VillageStatus
  const title=()=>T('My postcards','我的明信片')
  const valid=i=>Number.isInteger(i)&&i>=0&&i<=11
  const sheet=i=>['postone','posttwo','postthree'][Math.floor(i/4)]
  const name=i=>i===0?T('Welcome picnic','歡迎野餐'):i===11?V.gardenName():gates63()[i-1][2]
  const poses=[7,2,6,3]
  const posesText=()=>T(['Cheer','Read','Heart','Nap'],['歡呼','閱讀','心心','午睡'])
  const stamp=(n)=>T(n+(n===1?' point':' points'),n+' 分')
  const firstBloom=()=>[year,1,2,3,4,5,6].find(y=>V.garden(y).n===5)
  const reached=(i,points=V.allPoints())=>valid(i)&&(i===0||!!(i===11?firstBloom():points>=gates63()[i-1][0]))
  const number=(points=V.allPoints())=>1+gates63().filter(g=>points>=g[0]).length+(firstBloom()?1:0)
  function validate(s){
    return s&&reached(s.card)&&poses.includes(s.pose)?{card:s.card,pose:s.pose}:null
  }
  function describe(i){
    return T([
      'Honey and a picnic basket on the village green','A blue hat with a red feather in the wardrobe',
      'A basket of vegetables by a red barn','A red slide beside two swings',
      'A golden puppy beside its kennel','Buns by the bakery oven',
      'A treasure map on a chalkboard under the trees','A red letterbox among the cottages',
      'A red steam train at the station','A ship leaving the harbour below a lighthouse',
      'A golden cup on the playing field','An open book among the flowerpots'
    ],[
      '村裏的草地上有蜂蜜和野餐籃','衣櫃裏的藍帽插上了紅羽毛',
      '紅色穀倉旁有一籃蔬菜','兩個鞦韆旁有紅色滑梯',
      '金黃色小狗坐在狗屋旁','麵包爐旁放滿麵包',
      '樹下的黑板上畫了一幅藏寶圖','小屋旁有個紅色郵筒',
      '紅色蒸汽火車停在月台旁','船隻從燈塔下的海港出發',
      '運動場上的金獎盃','花盆之間有一本打開的書'
    ])[i]
  }
  function background(i){
    const src=S.image(sheet(i))
    if(!src)return
    // A small inset avoids the adjacent picture when the canvas is downsampled.
    const w=src.naturalWidth/2,h=src.naturalHeight/2
    g.drawImage(src,(i%2)*w+5,(i>>1&1)*h+4,w-10,h-8,0,0,360,240)
  }
  function draw(i,pose){
    background(i)
    if(!poses.includes(pose))return
    const [x,y,k]=[[79,215,1.16],[80,219,1.21],[74,207,1.15],[74,220,1.12],
      [77,209,1.27],[78,215,1.14],[72,222,1.13],[78,211,1.1],
      [57,173,.97],[63,211,.96],[75,211,1.21],[83,217,1.07]][i]
    S.buddyArt(buddy,x,y,k,pose,1.14)
    if(pose===7){
      VillageMythArt.spark(x-42*k,y-63*k,.71,'#fff590')
      VillageMythArt.spark(x+44*k,y-71*k,.55,'#fffbd4')
    }
  }
  function pictureWords(i,pose){
    return name(i)+' · '+describe(i)+(poses.includes(pose)?' · '+nameOf(buddy)+' · '+posesText()[poses.indexOf(pose)]:'')
  }
  // High scores can outlive lesson data. The underline explains that case without
  // subtracting points or treating a missing lesson store as a score of zero.
  function points(host,s){
    const box=el('details',host);box.className='vjScore188';box.id='postScore188'
    const heading=el('summary',box)
    el('strong',heading,T('Village points','村莊積分')+' · '+s.points)
    el('span',heading,T('How?','怎樣得到？'))
    const note=el('div',box)
    if(s.stars!==null){
      el('strong',note,T('Lesson stars + Rainbow puzzles solved','課堂星星 + 答對的彩虹謎題'))
      el('b',note,s.stars+' + '+s.wins+' = '+(s.stars+s.wins))
    }else{
      el('strong',note,T('Rainbow puzzles solved','答對的彩虹謎題')+' · '+s.wins)
      const hint=offline?T('Lesson stars stay in the online game.','課堂星星保留在網上版。'):T('I can’t read the lesson stars just now.','暫時未能讀取課堂星星。')
      el('span',note,hint)
    }
    el('span',note,T('Your highest total stays with you across grades and buddies.','轉換年級或伙伴，仍保留最高總分。'))
    if(s.points>s.wins+(s.stars||0))el('strong',note,T('Best so far','歷來最高')+' · '+stamp(s.points))
  }
  function open(back=H.resume,from=H.label,initial,stance){
    const host=buddy,s=V.read(),st=S.read()
    const steps=gates63(),owned=number(s.points)
    const last=steps.filter(row=>row[0]<=s.points).length
    let card=valid(initial)?initial:last
    let pose=poses.includes(stance)?stance:st.post?.card===card?st.post.pose:7
    const root=H.page(title(),'points188',back,from)
    root.classList.add('vjPage188','vpPage188')
    const left=el('div',root);left.className='vpViewer188'
    const right=el('div',root);right.className='vpChoices188'
    const image=P.makeScene(left)
    image.canvas.id='postImage188'
    const caption=el('div',left);caption.className='vjCaption188';caption.role='status'
    caption.setAttribute('aria-atomic','true')
    const place=el('strong',caption)
    const progress=el('span',caption)
    const message=el('p',caption);message.id='postMessage188'
    const acts=el('div',left);acts.className='vjActs188'
    const switchPose=button('',()=>{
      pose=poses[(poses.indexOf(pose)+1)%poses.length];refresh()
    },acts)
    switchPose.id='postPose188'
    const save=button(T('Keep a copy','留作紀念'),()=>print(),acts)
    save.id='postSave188'
    const hang=button('',()=>mount(),acts)
    hang.id='postHang188';hang.className='vGo187'
    const goal=button('',()=>pursue(),left)
    goal.id='postGoal188';goal.className='vGo187'
    const alert=el('p',left);alert.className='vMsg187';alert.role='status';alert.hidden=true
    const banner=el('div',right);banner.className='vjTop188'
    el('strong',banner,T('My collection','我的收藏'))
    el('span',banner,owned+'/12').id='postTotal188'
    const spread=P.grouping(right,'vjGrid188',T('Choose a postcard','選一張明信片'))
    const keys=[]
    for(let i=0;i<12;i++){
      const earned=reached(i,s.points)
      const target=i===11?V.gardenName():i?stamp(steps[i-1][0]):T('Free','送給你')
      const b=button('',()=>choose(i),spread)
      b.dataset.post188=i
      b.dataset.owned=earned?'yes':'no'
      b.ariaLabel=b.title=name(i)+' · '+(earned?T('Collected','已收藏'):T('Preview','預覽'))+(i===11?'':' · '+target)
      const mini=S.sheet(b,90,60,2)
      const hint=el('span',b,earned?'✓':i===11?'✿':String(steps[i-1][0]))
      hint.ariaHidden='true'
      keys.push(b)
      function paint(){
        if(!b.isConnected)return
        S.paper(mini,360,240,()=>background(i))
        b.classList.add('vjReady188');b.querySelector('b')?.remove()
      }
      if(S.image(sheet(i)))paint()
      else S.request(sheet(i)).then(paint,()=>{
        if(!b.isConnected)return
        el('b',b,i===0?'☀':i===11?'✿':steps[i-1][1]).ariaHidden='true'
      })
    }
    spread.addEventListener('keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey)return
      const from=keys.indexOf(e.target)
      if(from<0)return
      const positions={ArrowLeft:from-1,ArrowRight:from+1,ArrowUp:from-4,ArrowDown:from+4,Home:0,End:11}
      if(!Object.prototype.hasOwnProperty.call(positions,e.key))return
      e.preventDefault()
      const next=positions[e.key]
      if(valid(next))keys[next].focus()
    })
    const path=el('p',right);path.className='vjPath188';path.id='postPath188'
    const row=steps[last]
    path.textContent=row?T('Next · '+row[2]+' at '+stamp(row[0]),'下一張・'+row[2]+'（'+stamp(row[0])+'）'):
      !firstBloom()?T('One to go! Water both reading gardens.','只差一張！替兩個閱讀花園澆水吧！'):T('All twelve collected!','集齊十二張了！')
    const spy=VillageDetective.link(right,'postFind188',()=>card,i=>{
      open(back,from,i,i===card?pose:undefined)
      document.getElementById('postFind188')?.focus({preventScroll:true})
    },title)
    points(right,s)
    const exit=button('‹ '+from(),back,right)
    exit.id='postBack188';exit.className='vPlain187'
    function choose(i){
      if(!valid(i))return
      if(card!==i){
        card=i;pose=card===st.post?.card?st.post.pose:7
      }
      refresh()
      if(document.activeElement!==keys[i]||!keys[i].matches(':focus-visible')){
        if(image.frame.getBoundingClientRect().top<dlg.getBoundingClientRect().top)image.frame.scrollIntoView({block:'nearest',behavior:'instant'})
      }
    }
    function again(){open(back,from,card,pose)}
    function refresh(){
      alert.hidden=true
      spy()
      const on=reached(card,s.points)
      const thisOne=!VillagePhoenix.onWall(st)&&!st.portrait&&st.post?.card===card&&st.post?.pose===pose
      keys.forEach((b,i)=>P.mark(b,card===i))
      caption.dataset.owned=on?'yes':'no'
      place.textContent=name(card)
      progress.textContent=on?T('✓ Collected','✓ 已收藏'):T('Preview','預覽')
      if(on)message.textContent=card===0?T('A picnic for '+nameOf(host)+'! Try a pose.','和'+nameOf(host)+'一起野餐！試試擺姿勢。'):
        card===11?T('Both gardens watered · P'+firstBloom(),'已替兩個花園澆水 · 小'+'一二三四五六'[firstBloom()-1]):
        stamp(steps[card-1][0])+' · '+purpose87(steps[card-1][4])
      else message.textContent=card===11?T('Water both reading gardens in any grade.','任何年級，為兩個閱讀花園澆水。'):
        T(stamp(steps[card-1][0]-s.points)+' more to collect this card.','再得 '+(steps[card-1][0]-s.points)+' 分就可以收藏。')
      acts.hidden=!on;goal.hidden=on
      if(card===11&&!on&&!s.garden.valid)message.textContent=s.garden.info
      goal.textContent=card===11?V.gardenName()+' · '+grade()+' · '+s.garden.n+'/5 ›':T('Go to my adventures','前往我的冒險')+' ›'
      hang.textContent=thisOne?T('Take off the wall','從牆上取下'):T('Hang on my wall','掛在牆上')
      switchPose.textContent=T('Pose','姿勢')+' · '+posesText()[poses.indexOf(pose)]
      switchPose.ariaLabel=T('Try another pose. Now ','換個姿勢，現在是')+posesText()[poses.indexOf(pose)]
      image.paint(card,st,pictureWords(card,on?pose:null),()=>draw(card,on?pose:null),ready=>{
        hang.disabled=save.disabled=switchPose.disabled=!ready||!on
        if(ready)for(let i=0;i<12;i++)if(sheet(i)===sheet(card)&&!keys[i].classList.contains('vjReady188')){
          S.paper(keys[i].querySelector('canvas'),360,240,()=>background(i))
          keys[i].querySelector('b')?.remove();keys[i].classList.add('vjReady188')
        }
      })
    }
    function pursue(){
      if(card===11&&V.garden().valid)VillageTrail.reading(again,title,V.garden().n)
      else V.open(0,card===11?'garden188':'statusTab188-0')
    }
    function mount(){
      if(!root.isConnected||hang.disabled||host!==buddy||!reached(card))return
      const now=S.read(host)
      if(!S.sameWall(now,st)){
        alert.hidden=false
        alert.textContent=T('The picture changed on another page. Reopen My postcards first.','另一頁更換了掛畫，請重新打開明信片。')
        return
      }
      const remove=!VillagePhoenix.onWall(st)&&!st.portrait&&st.post?.card===card&&st.post?.pose===pose
      const done=S.change({post:remove?null:{card,pose}},host)
      H.open(!done?S.warning():remove?T('Your picture is back on the wall.','原來的圖畫又掛在牆上了。'):
        T(name(card)+' is on your wall!','「'+name(card)+'」已掛在牆上！'))
    }
    function print(){
      if(!root.isConnected||save.disabled||host!==buddy||!reached(card))return
      let url=''
      try{url=image.canvas.toDataURL('image/png')}catch{}
      if(!url.startsWith('data:image/png;base64,')){
        alert.hidden=false;alert.textContent=T('Take a screenshot to keep this picture.','請截圖以保留這張明信片。')
        return
      }
      const page=H.page(name(card),'picture',again,title)
      page.classList.add('vpPage188','vpPrint188')
      const print=el('div',page);print.className='vpPrintFrame188'
      const img=el('img',print)
      img.src=url;img.alt=pictureWords(card,pose);img.width=1080;img.height=720
      const choices=el('div',page);choices.className='vpChoices188'
      el('p',choices,nameOf(host)+' · '+name(card)).className='vpPrompt188'
      const link=el('a',choices,T('Save postcard','儲存明信片'))
      link.download='MathQuiz-postcard-'+(card+1)+'.png'
      link.id='postDownload188';link.className='vpSave188';link.href=url
      el('p',choices,T('On a phone, you can also press and hold the picture to save it.','用手機時，也可以長按圖畫來儲存。')).className='vpNote188'
      button('‹ '+title(),again,choices).id='again188'
      button(T('Back to My Home','返回我的家'),H.resume,choices).className='vPlain187'
    }
    S.ownView(image.close)
    refresh()
  }
  return {open,title,name,number,validate,reached,sheet,draw,background,describe}
})()

;
/* village-clues.js */
// Hand-checked landmarks in each 768 × 512 quarter of the three postcard paintings.
// Bounds and detail centres are in original pixels, before removing the edge bleed.
// Separate the recorded discovery (one of 36) from points, outfits and prizes.
window.VillageClues=(()=>{
  'use strict'
  const cards=[
    [
      [[282,6,440,135],[363,61,120],
        'Sun','太陽','I look like a bright circle high above the hill.','我照亮山坡，在高高的天空中看起來像個圓形。',
        'Look above the line of flags.','看看彩旗的上方。','The sun looks round. Trace its edge. There are no corners!','太陽看起來圓圓的。沿着邊緣畫一圈，一個角也沒有！'],
      [[606,5,763,132],[700,64,124],
        'Windmill','風車','I turn when the wind blows. My four sails look like an X.','風一吹，我就轉動。四片扇葉排成 X 形。',
        'Look on the hill to the right of the sun.','看看太陽右邊的山坡。','Two sails point up and two point down. That makes four.','兩片扇葉向上，兩片向下，共四片。'],
      [[478,209,674,422],[593,343,120],
        'Honey jar','蜜糖罐','Look for a sticky treat in a jar with a honeycomb pattern.','找找一種黏黏的甜食，罐子上有蜂巢圖案。',
        'Look just in front of the basket.','看看野餐籃的前面。','Follow the six sides of one little honeycomb cell. It’s a hexagon.','沿着一個蜂巢小格數一數，有六條邊。這是六邊形。']
    ],
    [
      [[375,129,724,352],[510,285,110],
        'Feather hat','羽毛帽','My brim curves up. Can you spot my gold buckle with four corners?','我的帽邊向上翹。看得見有四個角的金扣嗎？',
        'A red feather curls over me.','我上面有一根彎彎的紅羽毛。','Count around the buckle. Two sides go across and two go up and down.','沿着金扣數，有兩條橫邊和兩條直邊。'],
      [[245,5,423,127],[350,55,104],
        'Goggles','護目鏡','Find two round lenses waiting for a pilot.','找出兩塊圓圓的鏡片，等着機師來戴。',
        'Look on the shelf above the coats.','看看外套上方的架子。','Left eye, right eye. Two lenses make one pair of goggles.','左眼一塊，右眼一塊。兩塊鏡片配成一副護目鏡。'],
      [[112,151,242,296],[171,234,120],
        'Thread','縫紉線','A tailor can unwind me to sew on a button. Find my two reels.','裁縫把我拉出來縫鈕扣。找出兩個線軸。',
        'Look beside the window.','看看窗邊。','The red reel is taller than the blue one. Their bases are side by side.','兩個線軸並排放在窗台上，紅色線軸比藍色的高。']
    ],
    [
      [[424,8,713,188],[523,115,144],
        'Barn','穀倉','I have a big X on each door and a smaller X above them.','我的兩扇門各有一個大 X，上面還有一個小 X。',
        'I stand behind the fence.','我在圍欄後面。','There are two crosses on the doors and one above. 2 + 1 = 3.','門上有兩個交叉，上面還有一個。2 + 1 = 3。'],
      [[527,193,763,488],[620,319,170],
        'Vegetable basket','菜籃','I have a curved handle. The carrots are coming home with me.','我的提把彎彎的。紅蘿蔔要跟我回家了。',
        'Look in front of the vegetable patch.','看看菜田前面。','Look at the basket weave. Strips go over and under, over and under.','細看菜籃的編織紋。一上一下，一上一下，重複排列。'],
      [[12,8,227,129],[146,54,119],
        'Apple tree','蘋果樹','Find the fruit still growing above the white fence.','找出在白色圍欄上方、還掛在枝頭的水果。',
        'Start at the top left.','從左上方找起。','The apples hang from branches. The carrots grow down in the soil.','蘋果掛在樹枝上，紅蘿蔔卻往下長在泥土裏。']
    ],
    [
      [[355,159,534,403],[494,327,186],
        'Slide','滑梯','Start up high, sit down and glide to the sand.','由高處坐下，一口氣滑到沙地。',
        'Follow the curved red chute.','沿着紅色的彎道找找看。','Follow the curve from the tower. You start high and finish low.','沿着彎道從小塔滑下。起點高，終點低。'],
      [[133,209,300,364],[216,287,159],
        'Climbing ramp','攀爬斜板','Find six grips you can use to climb.','找找有六個攀爬石的地方。',
        'Look to the left of the tower.','看看小塔左邊。','Two blue, two red, one green and one yellow. 2 + 2 + 1 + 1 = 6.','兩藍、兩紅、一綠、一黃。2 + 2 + 1 + 1 = 6。'],
      [[535,136,757,312],[638,246,198],
        'Swings','鞦韆','Find two seats hanging from one bar.','找出掛在同一條橫桿上的兩個座位。',
        'Look to the right of the tower.','看看小塔右邊。','Each seat hangs from two ropes. Two pairs make four ropes.','每個座位用兩條繩吊着。兩對共四條繩。']
    ],
    [
      [[459,148,756,379],[611,241,184],
        'Puppy','小狗','I wear a heart on my collar and can wag my tail.','我的頸圈上有一顆心，我還會搖尾巴。',
        'Look by the kennel door.','看看狗屋門口。','Find a pair of ears and a pair of eyes. Both pairs have two.','找出一對耳朵和一雙眼睛。眼睛和耳朵各有兩個。'],
      [[397,381,539,506],[486,420,141],
        'Ball','皮球','I can roll on the grass. I have curved stripes and no corners.','我可以在草地上滾動。我身上有彎彎的條紋，一個角也沒有。',
        'Look near the puppy’s front paws.','看看小狗前腳旁邊。','This ball looks like a circle in a picture. In your hands it’s a sphere.','相片裏的球看似圓形，放在手裏卻是立體的球體。'],
      [[469,6,647,145],[556,102,130],
        'Paw print','爪印','Four little toes sit above one bigger pad. Find my sign.','四個小趾印在一個大肉墊印上面。找找這個標記。',
        'Look under the point of the roof.','看看屋頂尖尖的下方。','Count the golden parts. Four toes and one pad make five.','數一數金色的部分。四個趾印加一個肉墊印，共五個。']
    ],
    [
      [[253,6,498,292],[387,155,197],
        'Oven','焗爐','One loaf is turning golden in my warm brick arch.','我的磚拱門裏，有一個麵包漸漸變成金黃色。',
        'Look for the fire.','找找火光。','Trace the oven opening. The top curves over a straight base.','沿着爐口畫一畫。上面彎彎的，下面是一條直線。'],
      [[539,4,760,127],[667,62,127],
        'Storage jars','儲物罐','We sit in a row of three. Two of us have blue stripes.','我們三個排成一行，其中兩個有藍色條紋。',
        'Look on the shelf above the buns.','看看小餐包上方的架子。','Two striped jars and one plain jar make three jars altogether.','兩個有條紋的罐，加一個沒有條紋的罐，共三個。'],
      [[168,12,252,269],[213,172,135],
        'Bread paddle','麵包鏟','I have a long handle to help the baker move a hot loaf.','我的手柄長長的，幫麵包師移動熱麵包。',
        'Look between the window and the oven.','看看窗和焗爐之間。','The broad end supports the bread. The handle is narrower.','闊的一端托着麵包，手柄較窄。']
    ],
    [
      [[222,28,398,181],[304,115,135],
        'Lantern','燈籠','I hang from a branch to help you read after dark.','我掛在樹枝上，天黑了也可以照亮書本。',
        'Look above the book.','看看書本的上方。','The handle points up to the branch. The light shines down towards the book.','提環朝上掛在樹枝，燈光向下照着書本。'],
      [[419,77,728,337],[547,214,192],
        'Map','地圖','A broken line leads from two palm trees to a star.','從兩棵棕櫚樹旁出發，沿着虛線可走到星星。',
        'Look where you might write with chalk.','看看哪裏可以用粉筆畫畫。','Follow the trail from the island. It bends right, up, then right again.','從小島沿路線走，先向右，再向上，再向右。'],
      [[115,196,307,322],[224,265,146],
        'Book','書本','I have pages and a yellow cover. I’m resting on a tree stump.','我有書頁和黃色封面，正躺在樹樁上。',
        'Look to the left of the chalkboard.','看看黑板左邊。','Can you see my spine? It joins the front and back covers.','看到書脊嗎？它把封面和封底連在一起。']
    ],
    [
      [[565,181,712,425],[627,253,174],
        'Letterbox','郵筒','Lift my flag and pop a letter inside me.','豎起我的小旗，把信放進來。',
        'Find the box beside the path.','找找小路旁的箱子。','The post stands upright and the letter slot runs across.','柱子直立，投信口橫放。'],
      [[6,75,147,253],[65,128,119],
        'Street lamp','街燈','Two lanterns share one post. We light the way home.','兩盞燈共用一條柱，照亮回家的路。',
        'Look at the far left of the picture.','看看圖畫的最左邊。','One lamp hangs on each side of the post. 1 + 1 = 2.','燈柱兩邊各有一盞燈。1 + 1 = 2。'],
      [[439,112,562,289],[503,205,135],
        'Front door','大門','I stand between two round windows. Knock before you come in.','我在兩扇圓窗之間。進來前先敲一敲。',
        'Walk up the steps under the blue roof.','走上藍色屋頂下的石級。','A window on the left, the door in the middle and a window on the right.','左邊是窗，中間是門，右邊也是窗。']
    ],
    [
      [[553,155,731,305],[668,227,126],
        'Headlamp','車頭燈','I’m a circle of light at the very front of the train.','我在火車最前面，發出圓圓的亮光。',
        'Look just above the striped front grille.','看看車頭條紋護架上方。','The small bright circle sits inside a bigger golden ring.','小光圈在較大的金色圓環裏。'],
      [[399,281,543,391],[481,337,150],
        'Wheels','車輪','Find two big wheels joined by a straight gold bar.','找出由一條直金桿連在一起的兩個大輪。',
        'Look beneath the engine.','看看火車頭下方。','Round wheels turn together. The bar runs across the two wheels.','圓輪一起轉動。一條直桿橫跨兩個車輪。'],
      [[132,188,263,361],[186,289,114],
        'Flower tub','花桶','Pink flowers wait on the platform while the train rolls in.','火車進站時，粉紅色的花在月台上等候。',
        'Look beneath the station lamp.','看看車站的燈下。','The tub is on the platform. The wheels are lower down on the rails.','花桶在月台上，車輪在較低的路軌上。']
    ],
    [
      [[233,5,380,182],[309,88,146],
        'Lighthouse','燈塔','My stripes go around a tower. My light guides ships.','我的塔身有一圈圈條紋，燈光為船隻引路。',
        'Look on top of the cliff.','看看懸崖頂。','Starting just below the lamp, the bands go red, white, red, white.','從燈下開始數，條紋是紅、白、紅、白。'],
      [[569,5,759,132],[682,39,115],
        'Aeroplane','飛機','Find a traveller with wings high above the ship.','找找在船的上空飛、有機翼的交通工具。',
        'Follow the white trail in the sky.','沿着天空中的白色線找。','The nose points to the right. The trail stretches out to the left.','機頭向右，尾跡往左延伸。'],
      [[198,315,339,476],[271,400,156],
        'Mooring post','繫船柱','A thick rope wraps around me. I keep a boat beside the pier.','粗繩繞着我，讓船隻停在碼頭旁。',
        'Look down at the wooden pier.','往下看看木碼頭。','The post is shaped like a cylinder. The rope curves around its side.','柱子像圓柱體。繩子沿着柱的曲面繞。']
    ],
    [
      [[407,39,747,266],[572,125,123],
        'Trophy','獎盃','Find the prize with two handles and a five-pointed star.','找出有兩個手柄和一顆五角星的獎品。',
        'Look above the dark base.','看看深色底座的上方。','Trace the star on the cup. Count five tips all the way round.','沿着獎盃上的星星數一圈，共有五個尖角。'],
      [[18,144,284,276],[135,201,149],
        'Flags','彩旗','We hang in a row. Each of us has three sides.','我們排成一行掛着，每一面都有三條邊。',
        'Follow the string between the posts on the left.','沿着左邊兩柱之間的繩子找。','These little flags are triangles. Each one has three corners too.','這些小旗是三角形，每面也有三個角。'],
      [[294,353,487,502],[396,421,147],
        'White flowers','白花','I’m a little bunch of white petals beside the prize.','我有一簇白色花瓣，在獎品旁邊。',
        'Look near the bottom edge.','看看圖畫的下方。','The flowers grow below the cup and to the left of its base.','花在獎盃下方、底座的左邊。']
    ],
    [
      [[424,172,724,414],[551,288,208],
        'Storybook','故事書','Two pictures lie side by side. A ribbon keeps my place.','兩幅圖並排放着，一條絲帶記下我讀到哪裏。',
        'Look on the wooden bench.','看看長椅上面。','One page on the left and one on the right. The fold is between them.','左邊一頁，右邊一頁，中間是摺痕。'],
      [[543,15,761,165],[664,92,152],
        'Butterflies','蝴蝶','Two visitors flutter above the bench. One is orange and one is blue.','兩位訪客在長椅上方飛舞。一位橙色，一位藍色。',
        'Look where the sky peeks through the roses.','看看玫瑰花旁露出的天空。','The orange butterfly is higher and to the left of the blue one.','橙色蝴蝶在藍色蝴蝶的左上方。'],
      [[113,64,284,316],[202,209,172],
        'Library doors','圖書館大門','Find the pair of wooden doors where two gold handles meet.','找出兩扇木門，兩個金色門柄靠在一起。',
        'Look between the two lamps.','看看兩盞燈之間。','The join runs up and down the middle, with one door on each side.','接縫在正中間，由上至下，兩邊各有一扇門。']
    ]
  ]
  const valid=(card,id=0)=>Number.isInteger(card)&&card>=0&&card<cards.length&&Number.isInteger(id)&&id>=0&&id<3
  function object(card,id){
    if(!valid(card,id))return null
    const [box,detail,a,b,c,d,e,f,h,i]=cards[card][id]
    return {box,detail,name:T(a,b),clue:T(c,d),hint:T(e,f),fact:T(h,i)}
  }
  // Convert the original paint coordinates to the small inset used for postcards.
  const px=(x,y)=>[Math.max(0,Math.min(1,(x-5)/758)),Math.max(0,Math.min(1,(y-4)/504))]
  const near=(x,L,R)=>Math.max(L-x,x-R,0)
  function hit(card,x,y,w,h){
    if(!valid(card)||![x,y,w,h].every(Number.isFinite)||w<=0||h<=0||x<0||y<0||x>w||y>h)return -1
    // The foot of the slide and the dog's paws continue below another object.
    const u=5+x*758/w,v=4+y*504/h
    if(card===3&&u>=532&&u<=598&&v>=313&&v<=403)return 0
    if(card===4&&u>=540&&u<=740&&v>=377&&v<=448)return 0
    let best=-1,score=Infinity
    for(let i=0;i<3;i++){
      const [u,v,r,s]=cards[card][i][0]
      const [l,t]=px(u,v),[a,b]=px(r,s)
      const dx=near(x,l*w,a*w),dy=near(y,t*h,b*h)
      if(dx>Math.max(3,22-(a-l)*w/2)||dy>Math.max(3,22-(b-t)*h/2))continue
      const d=dx+dy+.001*(Math.abs(x-(l+a)*w/2)+Math.abs(y-(b+t)*h/2))
      if(d<score){score=d;best=i}
    }
    return best
  }
  return {valid,object,hit,px}
})()

;
/* village-detective.js */
// A shared, replayable look-and-find album. It has its own tally. Finding an
// object never claims a postcard or changes the village, buddy or lesson record.
window.VillageDetective=(()=>{
  'use strict'
  const C=VillageClues,J=VillagePostcards,S=VillageStudio,P=VillagePictures,H=VillageHome
  const title=()=>T('Picture detective','圖畫小偵探')
  const place=()=>key+'.home188.detective'
  const counts=[0,1,1,2,1,2,2,3]
  const total=data=>data.marks.reduce((a,b)=>a+counts[b],0)
  const blank=()=>({v:1,marks:Array(12).fill(0),last:0})
  const backup=new Map()
  function get(){
    const k=place()
    if(backup.has(k)){const d=backup.get(k);return {...d,marks:d.marks.slice()}}
    try{
      const text=localStorage.getItem(k)
      if(text===null)return blank()
      if(text.length>1024)throw Error()
      const d=JSON.parse(text)
      if(d?.v!==1||!C.valid(d.last)||!Array.isArray(d.marks)||d.marks.length!==12||
         !d.marks.every(n=>Number.isInteger(n)&&n>=0&&n<=7))throw Error()
      return {v:1,marks:d.marks,last:d.last}
    }catch{backup.set(k,blank());return blank()}
  }
  const temporary=()=>backup.has(place())
  function add(card,id){
    if(!C.valid(card,id)||document.getElementById('changed16'))return null
    const k=place(),d=get()
    if(d.marks[card]&(1<<id))return d
    d.marks[card]|=1<<id;d.last=card
    if(!temporary())try{
      const s=JSON.stringify(d)
      localStorage.setItem(k,s)
      if(localStorage.getItem(k)===s)return d
    }catch{}
    backup.set(k,{...d,marks:d.marks.slice()})
    return d
  }
  function following(data,start=data.last){
    for(let i=0;i<12;i++){
      const at=(start+i)%12
      if(data.marks[at]!==7)return at
    }
    return start%12
  }
  function progress(){
    const data=get(),n=total(data),card=following(data)
    return {card,n,info:n===36?T('All 36 found! Play again','全部找到了！再玩一次'):
       J.name(card)+' · '+counts[data.marks[card]]+'/3'}
  }
  function icon(){
    line(6,6,20,21,'#65341f',12)
    line(7,7,20,21,'#cb6436',8)
    line(8,6,19,17,'#ffb470',2.6)
    oval(-5,-6,17.8,17.8,'#ffe0a4','#68381e',2.4)
    oval(-5,-6,13.6,13.6,grad(-19,28,'#edfcff','#68cdbd'),'#9c5c2e',1.5)
    path('M-15 -7Q-14 -15 -4 -16',null,'#ffffff',3)
    VillageMythArt.spark(-2,-3,.68,'#17595b')
  }
  function link(parent,id,card,back,from){
    const b=button('',()=>open(card?.(),back,from),parent)
    b.className='vkLink188';b.id=id
    art(b,46,46,()=>at(23,23,.84,icon))
    el('strong',b,title())
    const value=el('span',b)
    const refresh=()=>{
      const i=card?.(),data=get()
      value.textContent=(C.valid(i)?counts[data.marks[i]]+'/3':total(data)+'/36')+' ›'
    }
    refresh()
    return refresh
  }
  function open(initial,back=H.resume,from=H.label){
    let data=get(),card=C.valid(initial)?initial:following(data)
    const root=H.page(title(),'find188',()=>back(card),from)
    root.classList.add('vpPage188','spyPage188')
    const left=el('div',root);left.className='vpViewer188'
    const right=el('div',root);right.className='vpChoices188'
    const caption=el('div',left);caption.className='vkCaption188'
    const name=el('strong',caption)
    const tally=el('span',caption);tally.id='spyCount188'
    const prompt=el('p',left);prompt.id='spyClue188';prompt.tabIndex=-1
    const picture=P.makeScene(left)
    const frame=picture.frame
    picture.canvas.id='spyPicture188'
    const ring=el('span',frame);ring.className='vkRing188';ring.ariaHidden='true';ring.hidden=true
    const line=el('p',right)
    line.className='vkHow188';line.id='spyHow188'
    const row=P.grouping(right,'vkOptions188',T('Choose a detail','選出圖中物件'))
    row.setAttribute('aria-describedby','spyClue188')
    const keys=[0,1,2].map(()=>{
      const b=button('',()=>answer(+b.dataset.spy188),row)
      return b
    })
    const feedback=el('div',right);feedback.role='status';feedback.className='vkFact188'
    feedback.setAttribute('aria-atomic','true')
    const lens=S.sheet(feedback,96,96,2)
    lens.id='spyZoom188'
    const words=el('div',feedback)
    const strong=el('strong',words)
    const fact=el('p',words)
    const action=button('',()=>go(),right)
    action.id='spyNext188'
    const footer=el('div',right);footer.className='vkFooter188'
    const summary=el('span',footer)
    const exit=button('‹ '+from(),()=>back(card),footer)
    exit.id='spyBack188';exit.className='vPlain187'
    const note=el('p',right);note.className='vMsg187';note.hidden=true;note.role='status'
    let id,goal,mask,replay,won,ready,assist,misses
    const inspect=i=>C.object(card,i)
    const pins198=Array.from({length:3},()=>{
      const pin=el('i',frame,'✓')
      pin.className='spyPin198'
      pin.setAttribute('aria-hidden','true')
      pin.hidden=true
      return pin
    })
    function syncPins198(){
      pins198.forEach((pin,j)=>{
        const found=!!(mask&(1<<j)),key=keys.find(b=>Number(b.dataset.spy188)===j)
        pin.hidden=!ready||!found||won&&id===j
        if(!pin.hidden){
          const [x,y]=C.px(...inspect(j).detail.slice(0,2))
          pin.style.left=(100*Math.max(.05,Math.min(.95,x+(x>.78?-.044:.044))))+'%'
          pin.style.top=(100*Math.max(.06,Math.min(.94,y+(y>.18?-.056:.056))))+'%'
        }
        if(key){
          key.setAttribute('aria-label',inspect(j).name+(found?T(' · Found','・已找到'):''))
          key.classList.toggle('spyFound198',found&&!key.dataset.pick)
        }
      })
    }
    function pictureRing(x,y,style){
      ring.style.left=(Math.min(.93,Math.max(.07,x))*100)+'%'
      ring.style.top=(Math.min(.9,Math.max(.1,y))*100)+'%'
      ring.dataset.look=style
      ring.dataset.side=x>.79?'left':'right'
      ring.hidden=false
    }
    function zoom(x,y,pixels){
      if(!ready)return
      // The zoom window stays within this card, including along the edges.
      const out=picture.canvas
      const width=Math.min(out.height,pixels*out.width/758)
      S.still(lens,96,96,()=>{
        g.drawImage(out,Math.max(0,Math.min(x*out.width-width/2,out.width-width)),
          Math.max(0,Math.min(y*out.height-width/2,out.height-width)),width,width,0,0,96,96)
      })
    }
    function detail(item,mode){
      const [x,y,src]=item.detail,[cx,cy]=C.px(x,y)
      zoom(cx,cy,src)
      if(ready&&(mode!=='hint'||assist>1))pictureRing(cx,cy,mode)
      else ring.hidden=true
    }
    function tell(mode,a,b){
      feedback.dataset.type=mode
      strong.textContent=a;fact.textContent=b
    }
    function tallyUp(){
      const n=counts[mask]
      syncPins198()
      name.textContent=J.name(card)
      tally.textContent=(replay?T('Replay','重玩'):T('Found','找到'))+' · '+n+'/3'
      summary.textContent=T('All pictures','所有圖畫')+' · '+total(data)+'/36'
      note.hidden=!temporary()
      if(!note.hidden)note.textContent=S.warning()
    }
    function chooseGoal(advance){
      won=false;misses=0;assist=0;ring.hidden=true
      const pool=[0,1,2].filter(j=>!(mask&(1<<j)))
      id=pool[Math.floor(Math.random()*pool.length)]
      goal=inspect(id)
      prompt.textContent=goal.clue
      picture.canvas.ariaLabel=J.name(card)+' · '+J.describe(card)
      const positions=[0,1,2]
      for(let j=2;j>0;j--){
        const k=Math.floor(Math.random()*(j+1))
        ;[positions[j],positions[k]]=[positions[k],positions[j]]
      }
      keys.forEach((b,j)=>{
        b.dataset.spy188=positions[j]
        b.textContent=inspect(positions[j]).name
        b.removeAttribute('data-pick')
        b.disabled=false
      })
      action.textContent=T('See a close-up','看特寫')
      action.className='vPlain187'
      tallyUp()
      line.textContent=T('Tap the picture or choose a word.','點圖畫，或選出答案。')
      frame.dataset.interactive=ready?'yes':'no'
      intro()
      if(advance){prompt.focus({preventScroll:true});dlg.scrollTop=0}
    }
    function intro(){
      assist=0;ring.hidden=true
      action.textContent=ready?T('See a close-up','看特寫'):T('Give me a hint','給我提示')
      S.paper(lens,96,96,()=>at(48,48,1.56,icon))
      tell('intro',T('Look closely','仔細看看'),T('Need a clue? Take a closer look.','想要提示嗎？看看特寫。'))
    }
    function nextCard(id,advance=false){
      card=id;data=get();mask=data.marks[card];replay=mask===7
      if(replay)mask=0
      chooseGoal(advance)
      picture.paint(card,{},picture.canvas.ariaLabel,()=>J.background(card),ok=>{
        ready=ok
        syncPins198()
        frame.dataset.interactive=ok&&!won?'yes':'no'
        if(!won){
          line.textContent=ok?T('Tap the picture or choose a word.','點圖畫，或選出答案。'):T('You can play with words.','也可以直接選出答案。')
          if(!assist)action.textContent=ok?T('See a close-up','看特寫'):T('Give me a hint','給我提示')
        }
        if(!ok)return
        if(won||assist||misses)detail(won||assist?goal:inspect(+row.dataset.last),won?'yes':assist?'hint':'no')
      })
    }
    function answer(j){
      if(won||!root.isConnected||!C.valid(card,j))return
      const item=inspect(j),b=keys.find(btn=>+btn.dataset.spy188===j)
      row.dataset.last=j
      if(j!==id){
        misses++
        b.dataset.pick='no'
        b.classList.remove('spyFound198')
        detail(item,'no')
        tell('miss',item.name+T(' · Try again','・再試試'),goal.hint)
        action.textContent=ready?T('See a close-up','看特寫'):T('Give me a hint','給我提示');assist=0
        return
      }
      const update=add(card,j)
      if(!update){
        note.hidden=false;note.textContent=T('Open the village again to play with your own buddy.','請重新進入村莊，和自己的伙伴玩。')
        return
      }
      const last=total(data)
      frame.dataset.interactive='no'
      line.textContent=T('What did you spot?','你找到了甚麼？')
      data=update;mask|=1<<j;won=true
      b.dataset.pick='yes'
      keys.forEach(button=>button.disabled=true)
      detail(item,'yes')
      const message=total(data)===36&&last<36?T('All 36 found!','36 個都找到了！'):
        mask===7?T('All three!','三個都找到了！'):misses?T('You spotted it!','再試就找到了！'):T('Found it!','找到了！')
      tell('yes',item.name+' · '+message,item.fact)
      tallyUp()
      action.className='vGo187'
      action.textContent=mask===7?total(data)===36?T('Play again','再玩一次'):T('Next picture','下一幅圖畫'):T('Next clue','下一條線索')
      action.textContent+=' ›'
      action.focus({preventScroll:true})
      const box=action.getBoundingClientRect(),dialog=dlg.getBoundingClientRect()
      if(box.bottom>dialog.bottom)action.scrollIntoView({block:'nearest',behavior:'instant'})
    }
    function go(){
      if(!root.isConnected)return
      if(!won){
        if(assist===2){intro();return}
        assist++
        detail(goal,'hint')
        tell('hint',T('A little closer','靠近一點'),goal.hint)
        if(assist>1){
          if(ready){
            tell('hint',T('Look in the ring','看看圓圈裏'),goal.hint)
            frame.scrollIntoView({block:'nearest',behavior:'instant'})
          }else tell('hint',goal.name,T('Choose the matching word.','選出相同的名稱。'))
        }
        action.textContent=assist===1?(ready?T('Show me where','圈起位置'):T('Show me the word','顯示名稱')):T('Hide clue','收起提示')
        return
      }
      if(mask===7)nextCard(following(get(),(card+1)%12),true)
      else chooseGoal(true)
    }
    frame.addEventListener('click',e=>{
      if(!ready||won||e.target.closest('button')||!root.isConnected)return
      const box=picture.canvas.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top
      if(x<0||y<0||x>box.width||y>box.height)return
      const hit=C.hit(card,x,y,box.width,box.height)
      if(hit>=0)return answer(hit)
      assist=0;action.textContent=T('See a close-up','看特寫')
      pictureRing(x/box.width,y/box.height,'look')
      zoom(x/box.width,y/box.height,118)
      tell('look',T('Under the glass','放大看看'),goal.hint)
    })
    S.ownView(picture.close)
    nextCard(card)
  }
  return {title,icon,open,link,progress,temporary}
})()

;
/* village-progress.js */
// A picture a child can keep from My Status. No profile name, photo input,
// leaderboard, server request for pupil data, or writes to the progress store.
window.VillageProgress=(()=>{
  'use strict'
  const V=VillageStatus,H=VillageHome,S=VillageStudio,A=VillageMythArt,P=VillagePictures
  const title=()=>T('My progress card','我的進度卡')
  const tabs=()=>T(['Village','Dragons','Prizes','At home'],['村莊','元素龍','收藏','在家玩'])
  const poses=[7,2,6,3]
  const expressions=()=>T(['Cheer','Read','Heart','Nap'],['歡呼','閱讀','心心','午睡'])
  const theme=[
    ['#155950','#107563','#9cd7b1','#e5f6cf','#ffedbc'],
    ['#294378','#3b66a6','#96bceb','#d6e9ff','#fff1ce'],
    ['#74394a','#9e484d','#ffc689','#ffe5ad','#ffefce'],
    ['#4f3d78','#6f50a0','#d0b5ec','#e6defb','#ffe4bb']
  ]
  const tri=(a,b,c,fill)=>{g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineTo(...c);g.closePath();g.fillStyle=fill;g.fill()}
  const stir=(v,i)=>()=>V.symbol(v,i)
  function tiny(){
    g.save();g.rotate(-.11)
    rect(-18,-22,36,44,5,'#fffce1','#744325',2.5)
    rect(-14,-18,28,18,3,grad(-18,18,'#76dafa','#d9f8eb'))
    oval(-6,-11,4.5,4.5,'#ffd94b','#a86826',1)
    path('M-14 -3Q-7 -9 0 -4Q8 -14 14 -7V1H-14Z','#369667','#275a4b',1.2)
    for(const y of [7,14]){
      oval(-10,y,2.1,2.1,'#b04726')
      line(-4,y,11,y,'#27665a',2.5)
    }
    g.restore()
    A.spark(18,-15,.83,'#ffde55')
  }
  function attach(parent,index){
    const b=button('',()=>open(index()),parent)
    b.id='statusPicture188'
    art(b,56,50,()=>at(27,26,.94,tiny))
    el('span',b,title())
    el('b',b,'›').ariaHidden='true'
  }
  function information(tab){
    const s=V.read()
    const group=[T('My village','我的村莊'),T('Lanterns lit','已點亮的花燈'),T('My prizes','我的收藏'),T('My home games','在家玩遊戲')][tab]
    const pupil=nameOf(buddy),rows=[]
    const add=(pin,name,n,total,picture)=>rows.push({pin,name,n,total,draw:picture,value:String(n)+(total?'/'+total:'')})
    let shared='',split=-1
    if(tab===0){
      add('daily',T('Today’s adventures','今天的冒險'),s.daily,3,stir('daily'))
      add('jars',T('Honey Trail','蜂蜜小徑'),s.jars,3,stir('honey'))
      add('lanterns',T('Lantern Night','花燈之夜'),s.lanterns,6,stir('night'))
      add('rooms',title35(),s.roomTasks,20,stir('room'))
      if(s.garden.valid)add('garden',V.gardenName(),s.garden.n,5,stir('garden',s.garden.choice))
      if(s.lessons!==null&&s.lessonCount)add('lessons',T('Lessons finished','已完成課堂'),s.lessons,s.lessonCount,stir('lessons'))
    }else if(tab===1){
      for(const d of s.dragons)add('dragon'+d.i,VillageMyth.name(d.i),d.lit,10,()=>at(0,0,.24,()=>A.dragon(d.i,0,false)))
    }else if(tab===2){
      const C=VillageCharms,prizes=C.awards().all
      add('stones',T('Dragon stones','元素龍寶石'),s.stones,5,stir('stone',s.dragons.find(d=>d.stoneYear)?.i||0))
      VillagePhoenix.prizeEntries(add,S.read().pin)
      add('cards',VillagePostcards.title(),VillagePostcards.number(s.points),12,tiny)
      add('charms',T('Decorations','裝飾'),prizes.length,13,()=>C.draw(prizes[0]??0))
      add('stickers',T('Puzzle stickers','拼圖貼紙'),VillagePuzzles.awards().length,5,VillageStamps.stickerIcon)
      add(null,s.lessonBadges===null?T('Village badges','村莊徽章'):T('Badges','徽章'),s.lessonBadges===null?s.villageBadges:s.badges,null,stir('badge'))
      add(null,T('Village points','村莊積分'),s.points,null,stir('points'))
    }else{
      const p=V.playRecord(),L=VillagePlaydate,D=VillageTable,G=VillageGames
      add('kitchen',grade()+' · '+L.snackLabel(),p.meals,6,()=>D.food(1,0,0,40))
      add('peek',L.peekLabel(),p.hidden,9,D.search)
      add('photos',L.shelfTitle(),p.photos,18,D.album)
      add('art',VillageMake.title(),p.artPages.length,5,VillageStamps.stickerIcon)
      split=rows.length;shared=T('All buddies','所有伙伴')
      for(const {p:pic,n} of p.puzzles)add('board'+pic.game,G.names()[pic.game],n,5,pic.game?G.cards:G.pieces)
      add('spy',VillageDetective.title(),VillageDetective.progress().n,36,VillageDetective.icon)
    }
    const band=pupil+' · '+(tab===2?T('All grades','所有年級'):grade())
    const day=new Intl.DateTimeFormat(zh?'zh-HK':'en-GB',{dateStyle:'medium',timeZone:'Asia/Hong_Kong'}).format(new Date(s.today+'T04:00:00Z'))
    const desc=[group,band,day]
    for(const [i,row] of rows.entries()){
      if(i===split)desc.push(shared)
      desc.push(row.name+' '+row.value)
    }
    return {tab,band,day,group,rows,split,shared,description:desc.join(' · '),stones:s.dragons.map(d=>d.stoneYear||null)}
  }
  function write(text,x,y,pt,ink,anchor,room,weight=800){
    g.save()
    g.textAlign=anchor;g.textBaseline='middle'
    g.font=weight+' '+pt+'px system-ui, "Noto Sans TC", "Microsoft JhengHei", sans-serif'
    g.fillStyle=ink;g.fillText(text,x,y,room)
    g.restore()
  }
  function draw(data,setting,code,pose){
    const {group,day,band,tab,rows,split,shared,stones}=data
    const [deep,middle,rim,soft,gold]=theme[tab]
    const cream='#fffdf1'
    rect(0,0,360,576,0,deep)
    rect(4,4,352,568,19,grad(4,566,gold,cream,cream,cream,soft),rim,1.8)
    g.save()
    g.beginPath();g.roundRect(12,12,336,224,14);g.clip()
    g.translate(12,12);g.scale(336/360,336/360)
    if(code==='home'){
      S.baseScene(setting,stones)
      P.decorate('home',pose,S.invited())
    }else if(code==='trophy'&&VillagePhoenix.onWall(setting))VillagePhoenix.wallPicture(setting,pose)
    else if(setting.portrait)VillagePortrait.draw(setting.portrait,pose)
    else if(Number.isInteger(code))VillagePostcards.draw(code,pose)
    else{
      S.paintScene(code,0,0,360,240)
      if(setting.frame.length)VillageMake.paint(setting.frame)
      P.decorate(code,pose,-1)
    }
    g.restore()
    rect(12,12,336,224,14,null,'#fffbed',2)
    rect(10,10,340,228,16,null,deep+'88',1)
    const bw=Math.max(140,Math.min(257,band.length*11+60)),a=(360-bw)/2,z=360-a
    for(const [x,step] of [[a,-1],[z,1]]){
      at(x,236,1,()=>{
        g.scale(step,1)
        path('M-10 -6H25L18 5L25 16H-12Z',middle,deep,1.5)
        tri([-10,9],[0,9],[0,16],deep)
      })
    }
    rect(a,217,bw,33,8,deep,'#fff2c2',1.6)
    A.spark(a+15,233,.52,'#ffe278');A.spark(z-15,233,.52,'#ffe278')
    write(band,180,233,17,'#ffffff','center',bw-49)
    write(group,17,272,22,deep,'left',196,900)
    write(day,342,273,14,deep,'right',122,700)
    line(18,289,342,289,rim,1.2)
    const extra=split===-1?0:24,span=(253-extra)/rows.length
    let y=294
    rows.forEach((row,i)=>{
      if(i===split){
        line(21,y+12,111,y+12,rim,1.3);line(249,y+12,339,y+12,rim,1.3)
        write(shared,180,y+12,14,deep,'center',121);y+=extra
      }
      const cy=y+span/2,track=!!row.total,done=track&&row.n===row.total
      const r=Math.min(19,(span-3)/2)
      const dark=tab===0&&i===2
      oval(34,cy,r,r,dark?'#294367':i%2?soft:gold)
      at(34,cy,r/28,row.draw)
      const width=track?72:Math.max(72,Math.min(165,13*row.value.length+12))
      const end=341-width
      const small=span<35
      write(row.name,60,cy-(track?4.4:0),small?16.4:18,deep,'left',end-67)
      if(track){
        const len=end-69,barH=small?4:6
        const base=cy+(small?7:9)
        if(tab===1){
          for(let k=0;k<10;k++){
            const xx=60+len*k/10
            rect(xx,base,len/10-3,7,3,k<row.n?'#f5b637':'#e2e5e7',k<row.n?'#935318':'#bbc6cf',.9)
          }
        }else{
          rect(60,base,len,barH,barH/2,'#dcded3')
          if(row.n>0){
            const fill=Math.min(1,row.n/row.total)*len
            rect(60,base,fill,barH,Math.min(barH/2,fill/2),middle)
          }
        }
      }
      const high=done||!track
      rect(end,cy-13,width,26,12,high?deep:cream,high?deep:rim,1.2)
      write(row.value,end+width/2,cy,17,high?cream:deep,'center',width-8,900)
      y+=span
    })
    line(23,556,83,556,middle,1.2)
    line(277,556,337,556,middle,1.2)
    write(T('MathQuiz  ·  Adventure','MathQuiz  ·  冒險模式'),180,556,14,deep,'center',180)
  }
  function open(initial=0){
    let tab=[0,1,2,3].includes(initial)?initial:0
    const close=()=>V.open(tab,'statusPicture188')
    const root=H.page(title(),'keystamp188',close,V.label)
    root.classList.add('stampPage188')
    const groups=el('div',root);groups.className='stampTabs188'
    groups.role='group';groups.ariaLabel=V.label()
    const picture=el('div',root);picture.id='cardArt188'
    const photo=el('img',picture);photo.width=1080;photo.height=1728;photo.id='stamp188';photo.hidden=true
    const controls=el('section',root);controls.className='stampEdit188'
    const titleBar=el('h3',controls,T('Make it yours','設計你的進度卡'))
    const panel=el('div',controls);panel.className='stampPicker188'
    const setting=el('div',panel);setting.className='stampFrame188'
    setting.role='group';setting.ariaLabel=T('Background','背景')
    const change=button('',()=>{stance=(stance+1)%poses.length;paint()},panel)
    change.id='cardPose188'
    const message=el('div',controls)
    message.className='stampLine188';message.role='status'
    const retry=button(T('Try loading again','再試載入'),paint,controls)
    retry.hidden=true;retry.id='stampRetry188'
    const anchor=el('a',controls,T('Save picture','儲存圖片'))
    anchor.id='cardSave188'
    const privacy=el('p',controls,T('Only your buddy’s name is on the card. You can also press and hold the picture to save it.','卡上只寫伙伴的名字。你也可以長按圖片來儲存。'))
    privacy.className='stampNote188'
    const finish=button(T('Back to My Status','返回我的狀態'),close,controls)
    finish.id='cardBack188';finish.className='vPlain187'
    const canvas=S.sheet(picture,360,576)
    canvas.hidden=true
    const area=tabs().map((name,i)=>{
      const b=button(name,()=>{if(tab===i)return;tab=i;paint()},groups)
      b.dataset.stamp188=i;b.setAttribute('aria-controls',picture.id)
      return b
    })
    const rooms=[T('My room','我的房間'),T('Wall picture','牆上掛畫')].map((text,i)=>{
      const b=button(text,()=>{if(i===bg)return;bg=i;paint()},setting)
      b.dataset.stampBg188=i;b.setAttribute('aria-controls',picture.id)
      return b
    })
    let bg=0,stance=0,serial=0,shown=null
    const words=el('p',picture);words.id='stampReport188';words.hidden=true
    function paint(){
      if(!root.isConnected)return
      const st=S.read(),data=information(tab),pose=poses[stance]
      const framed=bg===1&&VillagePhoenix.onWall(st)
      const code=bg===0?'home':framed?'trophy':st.portrait?.code??st.post?.card??st.picture
      change.hidden=!!framed&&framed.guest!==-1
      const context=bg===0?H.label():S.wallName(st)
      const spoken=context+(change.hidden?'':' · '+expressions()[stance])+' · '+data.description
      // A file picker or another tab may hide the page in the middle of a save.
      // Keep a finished image and its download link until something really changed.
      const guest=bg===1&&st.portrait?st.portrait.guest:S.invited()
      const prizes=PhoenixKeep.count()
      const requested=JSON.stringify([prizes.mask,prizes.perfect,prizes.display,prizes.cups.map(c=>c.perfect),spoken,tab,code,pose,st,data.stones,guest,VillageCharms.current(),layerSet(buddy),guest>=0?layerSet(guest):null,st.portrait?.guest>=0?layerSet(st.portrait.guest):null])
      if(shown===requested&&['yes','pending'].includes(picture.dataset.ready))return
      const mark=++serial,current=()=>root.isConnected&&mark===serial
      shown=requested
      for(const [i,b] of area.entries())P.mark(b,i===tab)
      for(const [i,b] of rooms.entries())P.mark(b,i===bg)
      change.textContent=T('Change pose','換姿勢')+' · '+expressions()[stance]
      picture.dataset.ready='pending'
      retry.hidden=true
      anchor.removeAttribute('href');anchor.setAttribute('aria-disabled','true')
      picture.setAttribute('aria-busy','true')
      photo.hidden=canvas.hidden=words.hidden=true
      message.textContent=T('Making your picture…','正在製作進度卡…')
      const failed=()=>{
        if(!current())return
        picture.dataset.ready='no';picture.setAttribute('aria-busy','false')
        words.hidden=false;words.textContent=data.description;retry.hidden=false
        photo.hidden=true
        message.textContent=T('This picture didn’t load. You can change the background or try again.','未能載入這幅圖。請換個背景或再試一次。')
      }
      ;(framed?Promise.resolve():P.fetchArt(code,st)).then(()=>{
        if(!current())return
        S.still(canvas,360,576,()=>draw(data,st,code,pose))
        let uri
        try{uri=canvas.toDataURL('image/png')}catch{}
        if(!uri?.startsWith('data:image/png;base64,')){
          canvas.hidden=false;canvas.ariaHidden='false';canvas.role='img';canvas.ariaLabel=spoken
          picture.dataset.ready='screen';picture.setAttribute('aria-busy','false')
          message.textContent=T('Take a screenshot to keep your card.','請截圖以保留你的進度卡。')
          retry.hidden=false
          return
        }
        const test=new Image()
        test.onerror=failed
        test.onload=()=>{
          if(!current())return
          photo.src=uri;photo.alt=spoken;photo.hidden=false
          anchor.href=uri;anchor.removeAttribute('aria-disabled')
          anchor.download='MathQuiz-'+['Village','Dragons','Prizes','Home'][tab]+'-P'+year+'-'+date13()+'.png'
          picture.dataset.ready='yes';picture.setAttribute('aria-busy','false')
          message.textContent=data.group+' · '+context
        }
        test.src=uri
      }).catch(failed)
    }
    const update=e=>{
      const k=e.key
      if(!k||k.startsWith(key+'.home188.')||k.startsWith(key+'.myth187.')||k.includes(key+'.phoenix189.')||k===closet?.key||k.includes('mathquiz-badges-'))paint()
    }
    const visible=()=>{if(!document.hidden)paint()}
    let next
    function schedule(){
      const day=86400000
      next=setTimeout(()=>{if(root.isConnected){paint();schedule()}},day-(Date.now()+28800000)%day+440)
    }
    schedule()
    window.addEventListener('storage',update)
    document.addEventListener('visibilitychange',visible)
    S.ownView(()=>{
      serial++;clearTimeout(next)
      window.removeEventListener('storage',update);document.removeEventListener('visibilitychange',visible)
      canvas.width=canvas.height=1
      photo.removeAttribute('src');anchor.removeAttribute('href')
    })
    paint()
  }
  return {title,attach,information,open}
})()

;
/* village-pin.js */
// A single favourite progress picture on the existing My Status button.
// Store the choice with the room. Always read its value from the actual game.
window.VillagePin=(()=>{
  'use strict'
  const V=VillageStatus,S=VillageStudio,H=VillageHome,C=VillageProgress,A=VillageMythArt
  const groups=[["daily","jars","lanterns","rooms","garden","lessons"],["dragon0","dragon1","dragon2","dragon3","dragon4"],["stones","phoenix","parade","cards","charms","stickers"],["kitchen","peek","photos","art","board0","board1","spy"]]
  const section=id=>groups.findIndex(row=>row.includes(id))
  const valid=id=>section(id)!==-1
  const title=()=>T('Pin to home','在家顯示')
  const list=tab=>C.information(tab).rows.filter(o=>o.total&&valid(o.pin))
  function current(){
    const pin=S.read().pin
    const tab=section(pin)
    if(tab<0)return null
    const row=list(tab).find(r=>r.pin===pin)
    return row?{...row,tab}:null
  }
  function tack(){
    g.save();g.rotate(.52)
    path('M-3 2L3 2L1 16L-1 23L-3 17Z','#d6edf1','#314963',2)
    path('M-8 -15H8L9 -6Q10 -3 15 1V5H-15V1Q-10 -3 -9 -6Z','#eb6a43','#80301c',2)
    rect(-12,-20,24,8,4,'#ffbc50','#80301c',2)
    line(-5,-9,-5,-4,'#ffd2a3',2)
    g.restore()
    A.spark(15,8,.7,'#ffde63')
  }
  function disk(r){
    oval(0,0,27.7,27.7,'#fff3ca','#693b20',1.6)
    oval(0,0,24.4,24.4,'#fff9e8','#e0cfad',4.5)
    if(r.n){
      g.beginPath()
      g.arc(0,0,24.4,-Math.PI/2,2*Math.PI*Math.min(1,r.n/r.total)-Math.PI/2)
      g.strokeStyle='#19836b';g.lineWidth=4.5;g.lineCap='round';g.stroke()
    }
    at(0,0,.78,r.draw)
    if(r.n>=r.total){
      oval(18,17,10,10,'#075a4d','#fff2bf',1.8)
      path('M13 17L17 21L23 13',null,'#fff',2.6)
    }
  }
  const words=r=>r.tab===1?T(r.name+' · '+r.value+' lit',r.name+'・點亮 '+r.value):r.name+' · '+r.value
  function mark(root,active){
    const pin=S.read().pin
    root.querySelectorAll('[data-shown188]').forEach(n=>{delete n.dataset.shown188;n.removeAttribute('aria-description')})
    if(section(pin)!==active)return
    const query=active===1?'[data-visit188="'+pin.slice(-1)+'"]':active===2?{phoenix:'#pxCase189',parade:'#pxParadeStatus',cards:'#pointBook188',stones:'#cabinet188',charms:'#charms188',stickers:'#gameShelf188'}[pin]:'[data-stat188="'+pin+'"]'
    const selected=root.querySelector(query)
    if(selected){
      selected.dataset.shown188=pin
      selected.setAttribute('aria-description',T('Shown in My Home','已在我的家顯示'))
    }
  }
  function attach(parent,index){
    const pin=S.read().pin
    const b=button('',()=>open(index()),parent)
    b.id='statusPin188'
    art(b,56,50,()=>at(27,26,1.02,tack))
    el('span',b,pin?T('Change pin','更改顯示'):title())
    b.title=T('Choose progress to show in My Home','選擇在我的家顯示的進度')
  }
  function relevant(k){
    return !k||k===closet?.key||k.startsWith(key+'.home188.')||k.startsWith(key+'.myth187.')||k.includes(key+'.phoenix189.')||k.includes('mathquiz-badges-')
  }
  function follow(root,refresh){
    let timer
    const repaint=()=>{
      if(!root.isConnected)return
      refresh()
      const day=86400000
      clearTimeout(timer)
      timer=setTimeout(repaint,day-(Date.now()+28800000)%day+570)
    }
    const changed=e=>{if(relevant(e.key))repaint()}
    const visible=()=>{if(!document.hidden)repaint()}
    window.addEventListener('storage',changed)
    window.addEventListener('pageshow',repaint)
    document.addEventListener('visibilitychange',visible)
    repaint()
    return ()=>{
      clearTimeout(timer)
      window.removeEventListener('storage',changed)
      window.removeEventListener('pageshow',repaint)
      document.removeEventListener('visibilitychange',visible)
    }
  }
  function watch(b){
    const text=b.querySelector('small'),pic=b.querySelector('canvas')
    return follow(b,()=>{
      const row=current()
      const description=row?words(row):V.summary()
      if(text.textContent!==description)text.textContent=description
      if(!row&&!b.dataset.pin188)return
      if(row)b.dataset.pin188=row.pin
      else delete b.dataset.pin188
      S.paper(pic,64,60,()=>at(32,30,1,row?()=>disk(row):V.emblem))
    })
  }
  function open(originalTab=0){
    const back=()=>V.open(originalTab,'statusPin188')
    const root=H.page(title(),'pin188',back,V.label),id=buddy
    root.classList.add('pinPage188')
    const intro=el('p',root,T('Choose one picture to show on My Status. Its number changes as you play.','選一幅圖放在「我的狀態」按鈕上，進度會隨着遊戲更新。'))
    intro.className='pinIntro188'
    const board=el('div',root);board.className='pinBoard188'
    const left=el('div',board);left.className='pinPick188'
    const tabs=el('div',left);tabs.className='pinTabs188';tabs.role='group';tabs.ariaLabel=V.label()
    const buttons=V.sectionTitles().map((label,i)=>{
      const b=button(label,()=>{active=i;paint()},tabs)
      b.dataset.pinTab188=i
      return b
    })
    const scope=el('p',left);scope.className='pinScope188'
    scope.role='status'
    const options=el('div',left);options.className='pinOptions188'
    options.role='group'
    const right=el('div',board);right.className='pinRight188'
    const more=el('div',right);more.className='pinNotice188'
    const note=el('p',more)
    const info=el('p',more)
    const standard=button('',()=>choose(null),right)
    standard.id='pinPoints188'
    const exit=button(T('Back to My Status','返回我的狀態'),back,right)
    exit.className='vPlain187';exit.id='pinBack188'
    let active=originalTab,seen=null
    function choose(pin){
      if(!root.isConnected||id!==buddy||document.getElementById('changed16'))return
      if((S.read().pin||null)!==seen){
        paint()
        scope.textContent=T('A different picture was chosen on another page. Pick again.','另一頁已更改選擇，請再選一次。')
        return
      }
      if(pin&&!list(active).some(r=>r.pin===pin)){paint();return}
      const ok=seen===pin?!S.sessionOnly():S.change({pin})
      const r=current()
      const msg=r?T('Look for '+r.name+' on My Status.','在「我的狀態」看看「'+r.name+'」的進度。'):
        T('My Status shows your village points.','「我的狀態」正在顯示你的村莊積分。')
      H.open(ok?msg:S.warning())
    }
    function paint(){
      const before=document.activeElement,prior=options.contains(before)?before.dataset.pinChoice188:null
      const pos=dlg.scrollTop
      seen=S.read().pin||null
      const picked=current()
      const buttonsForTab=list(active)
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===active))
      options.ariaLabel=V.sectionTitles()[active]
      scope.textContent=[
        grade()+' · '+T('New daily puzzles at midnight in Hong Kong.','「今天的冒險」在香港時間午夜更新。'),
        grade()+' · '+T('A retry can light a lantern, too.','重試後答對，也能點亮花燈。'),
        T('Keep these prizes across grades.','各級的收藏一起計算。'),
        T('Pick a game or a collection.','選擇遊戲或收藏。')
      ][active]
      const set=new Map()
      options.replaceChildren()
      for(const row of buttonsForTab){
        const same=row.pin===seen
        const b=button('',()=>{if(options.contains(b))choose(row.pin)},options,0,same)
        set.set(row.pin,b)
        b.dataset.pinChoice188=row.pin
        art(b,64,60,()=>at(32,30,1,()=>disk(row)))
        const col=el('span',b)
        el('strong',col,row.name)
        const caption=active!==3?'':row.pin==='spy'||row.pin.startsWith('board')?T('All buddies','所有伙伴'):nameOf(id)
        el('small',col,(caption?caption+' · ':'')+row.value)
        el('b',b,same?'✓':'›').ariaHidden='true'
        b.ariaLabel=words({...row,tab:active})+(caption?' · '+caption:'')
      }
      note.textContent=T('Showing at home','目前顯示')
      info.textContent=picked?words(picked):V.summary()
      standard.textContent=picked||seen?T('Show village points instead','改為顯示村莊積分'):T('✓ Village points','✓ 村莊積分')
      standard.setAttribute('aria-pressed',String(!seen))
      if(prior)(set.get(prior)||buttons[active]).focus({preventScroll:true})
      dlg.scrollTop=pos
    }
    S.ownView(follow(root,paint))
  }
  return {valid,section,current,title,mark,words,attach,watch,open}
})()

;
/* village-portrait.js */
// A photo *of the game characters*. Keep one live pose and the wall it covered.
// A downloaded PNG stays just as it was. The wall follows wardrobe changes.
window.VillagePortrait=(()=>{
  'use strict'
  const S=VillageStudio,P=VillagePictures,H=VillageHome
  const label=()=>T('My portrait','伙伴相片')
  const poses=[7,2,6,3]
  const names=()=>T(['Wave','Read','Love','Nap'],['揮手','看書','愛心','小睡'])
  function clean(x,id=buddy){
    if(!x||!S.sceneKeys.includes(x.code)||!poses.includes(x.pose)||
       !Number.isInteger(x.guest)||x.guest===id||x.guest< -1||x.guest>9||!Array.isArray(x.frame))return null
    return {code:x.code,pose:x.pose,guest:x.guest,frame:x.frame.length?VillageMake.clean(x.frame):[]}
  }
  function who(p){
    return nameOf(buddy)+(p.guest<0?'':T(' and ','和')+nameOf(p.guest))
  }
  function words(p){
    return who(p)+' · '+names()[poses.indexOf(p.pose)]+' · '+(p.frame.length?VillageMake.words(p.code,p.frame):P.alt(p.code))
  }
  function draw(p,pose=p.pose){
    S.paintScene(p.code,0,0,360,240)
    if(p.frame.length)VillageMake.paint(p.frame)
    P.decorate(p.code,pose,p.guest)
  }
  const clothes=()=>T('When you change outfits, your portrait changes too.','換上新衣服，相片裏的伙伴也會換裝。')
  const changed=()=>T('The wall changed on another page. Go back to My Home to see it.','另一頁更換了掛畫。請回到我的家看看。')
  const ready=(root,host)=>root.isConnected&&buddy===host&&!document.getElementById('changed16')
  function offer(choices,st,opts,travel){
    const host=buddy
    if(opts.code==='home'){
      const b=button(T('Try a landscape','試試風景照'),()=>{
        if(ready(choices,host))travel(st.picture)
      },choices)
      b.id='landscape188';b.className='vpSub188'
      el('p',choices,T('Choose a landscape to hang your portrait in the room.','選一個風景背景拍照，就能把相片掛在房間裏。')).className='vpNote188'
      return
    }
    const next=clean(opts,host)
    if(!next)return
    const b=button(T('Hang on my wall','掛在牆上'),()=>{
      if(!ready(choices,host))return
      if(!S.sameWall(st,S.read())){
        note.textContent=changed()
        b.disabled=true
        return
      }
      const ok=S.change({portrait:next},host)
      H.open(ok?T('Tap your portrait to pose or make a puzzle.','點相片來換個姿勢或玩拼圖。'):S.warning())
    },choices)
    b.id='hangPortrait188';b.className='vpSub188'
    const note=el('p',choices,clothes())
    note.role='status';note.className='vpNote188'
  }
  function open(){
    const host=buddy
    let st=S.read(),p=st.portrait
    if(!p){H.resume();return}
    const root=H.page(label(),'portrait188',H.resume,H.label)
    root.classList.add('vpPage188','portraitRoom188')
    const left=el('div',root);left.className='vpViewer188'
    const right=el('div',root);right.className='vpChoices188'
    const big=P.makeScene(left);big.frame.id='portraitImage188'
    const photo=el('img',big.frame)
    photo.width=1080;photo.height=720;photo.hidden=true
    const caption=el('div',left);caption.className='vpCaption188';caption.role='status'
    const title=el('strong',caption,who(p))
    const pose=el('span',caption)
    const intro=el('p',right,S.nameFor(p.code));intro.className='vpPrompt188'
    const cycle=button(T('Change pose','換姿勢'),()=>{
      if(!canEdit())return
      const next={...p,pose:poses[(poses.indexOf(p.pose)+1)%poses.length]}
      S.change({portrait:next},host)
      st=S.read();p=st.portrait
      if(!p){H.resume();return}
      paint()
    },right)
    cycle.id='portraitPose188'
    const puzzle=button(T('Make a puzzle','製作拼圖'),()=>{
      if(!canEdit())return
      VillageGames.open(p.code,open,label,null,{code:p.code,kind:3,items:p.frame,portrait:p})
    },right)
    puzzle.id='portraitPuzzle188';puzzle.className='vpGo188'
    const save=el('a',right,T('Save picture','儲存照片'))
    save.id='savePortrait188';save.className='vpSave188';save.download='MathQuiz-portrait-'+p.code+'.png'
    const note=el('p',right)
    note.role='status';note.className='vpNote188'
    const release=button(T('Take off the wall','從牆上取下'),()=>{
      if(!canEdit())return
      const ok=S.change({portrait:null},host)
      H.open(ok?T('Your previous picture is back.','原來的掛畫回來了。'):S.warning())
    },right)
    release.id='takeDown188';release.className='vpSub188'
    release.setAttribute('aria-describedby','portraitRestore188')
    const preview=el('p',right,T('Bring back ','換回原本的掛畫・')+S.wallName({...st,portrait:null}))
    preview.id='portraitRestore188';preview.className='vpNote188'
    const back=button(T('Back to My Home','返回我的家'),H.resume,right)
    back.id='portraitBack188';back.className='vPlain187'
    function canEdit(){
      if(!ready(root,host))return false
      if(S.sameWall(st,S.read()))return true
      cycle.disabled=puzzle.disabled=release.disabled=true
      note.textContent=changed()
      return false
    }
    function paint(){
      const wordsNow=words(p)
      const name=names()[poses.indexOf(p.pose)]
      pose.textContent=name
      cycle.ariaLabel=cycle.textContent+' · '+name
      save.hidden=true
      save.removeAttribute('href')
      photo.hidden=true;photo.removeAttribute('src')
      big.canvas.hidden=false
      note.textContent=S.sessionOnly()?S.warning():clothes()
      big.paint(p.code,st,wordsNow,()=>draw(p),ok=>{
        cycle.disabled=puzzle.disabled=!ok
        if(!ok||!canEdit())return
        let url=''
        try{url=big.canvas.toDataURL('image/png')}catch{}
        if(!url.startsWith('data:image/png;base64,')){
          note.textContent=T('Take a screenshot to keep your portrait.','請截圖以保留你的相片。')+(S.sessionOnly()?' '+S.warning():'')
          return
        }
        const show=()=>{
          if(!root.isConnected||photo.src!==url||!photo.naturalWidth)return
          photo.hidden=false;big.canvas.hidden=true
        }
        photo.alt=wordsNow;photo.onload=show
        photo.src=url
        save.href=url;save.hidden=false
        if(photo.complete)show()
      })
    }
    S.ownView(big.close)
    paint()
  }
  return {label,words,who,open,draw,clean,offer}
})()

;
/* village-window.js */
// Six small visitors on the other side of the glass. They never become
// obstacles or targets. The last frame is used for quiet mode and keepsakes.
window.VillageWindow=(()=>{
  'use strict'
  const index=st=>2*(st.style||0)+Number(!!st.night)
  const names=()=>T(['Butterfly','Fireflies','Gull','Puffin','Robin','Snowy owl'],
                  ['蝴蝶','螢火蟲','海鷗','海鸚','知更鳥','雪鴞'])
  const name=st=>names()[index(st)]
  const describe=st=>st.quiet?'':T(' At the window · ',' 窗外的小訪客・')+name(st)
  const greeting=st=>T([
    'Four orange wings! Tap the window to see who visits at night.',
    'Can you find all three fireflies?',
    'A gull flew in! Can you spot the sailboat too?',
    'The puffin is here. Who comes in the morning?',
    'A robin! Can you see its orange chest?',
    'A snowy owl under the northern lights!'
  ],[
    '四片橙色翅膀！點窗戶，看看誰會在晚上來。','找得到三隻螢火蟲嗎？',
    '海鷗飛來了！你還看得見小帆船嗎？','海鸚來了！明早誰會來呢？',
    '是知更鳥！看見牠橙色的胸脯嗎？','北極光下有一隻雪鴞！'
  ])[index(st)]
  const ink='#422d24',navy='#263047'
  function eye(x,y,r,blink){
    if(blink>.8){line(x-r,y,x+r,y,navy,1);return}
    oval(x,y,r,r*1.08,navy)
    oval(x-.24*r,y-.36*r,.35*r,.35*r,'#fff')
  }
  function butterfly(t,beat){
    g.save();g.rotate(-.29+t*.13)
    for(const a of [-1,1]){
      g.save();g.scale(a*(.94-.49*beat),1)
      path('M1 -1C3-10 15-16 15-9C15 0 10 2 7 2C17 7 8 17 2 9Q0 5 1-1Z','#fb8c27','#4c2e2b',1.65)
      path('M2-1L10-8 M3 2L8 1 M2 3L6 8',null,'#913729',.94)
      oval(12,-8.7,1.5,1.8,'#fff2be')
      oval(10.4,-4.9,1.15,1.34,'#fff5b9')
      oval(6.8,5.8,2,2,'#ffda48','#7b3829',.75)
      g.restore()
    }
    oval(0,3,1.45,5.9,ink)
    path('M-3.5-10Q-1-9 0-5Q1-9 3.5-10',null,ink,1.1)
    oval(0,-3.8,2.5,2.7,ink)
    oval(-.85,-4.6,.75,.8,'#fff')
    g.restore()
  }
  function glow(x,y,s,t){
    at(x,y,s,()=>{
      const halo=g.createRadialGradient(0,0,0,0,0,9+t*1.4)
      halo.addColorStop(0,'#fff7aa');halo.addColorStop(.36,'#ffff5680');halo.addColorStop(1,'#f6ff5100')
      oval(0,0,11,11,halo)
      oval(0,-2.5,1.8,2,'#202e46','#effffa',.5)
      for(const d of [-1,1])oval(d*2,-2.9-t,1.25,2.35,'#f0fff3d9','#559c98',.52)
      oval(0,.3,2.4+t*.4,2.6,'#fffecb','#fdf453',.92)
    })
  }
  function bird(k,t,beat,blink){
    const snow=k===5,side=k===3,sea=k===2,robin=k===4
    const coat=side?'#263653':snow?'#f9fbff':robin?'#97604a':'#f4fdff'
    const wing=side?'#314462':snow?'#c1d1eb':robin?'#8f5637':'#aac9dc'
    const skin=side?'#fff1cd':robin?'#ff9131':'#fffdf0'
    const edge=robin?ink:navy
    for(const d of [-1,1]){
      g.save();g.scale(d,1)
      oval(3.7,9.55,2.56,1.52,'#ffad33',edge,.75)
      if(snow||side){
        if(side)path('M5-1Q12 0 11 8Q6 8 5 5Z',wing,edge,1)
        else path('M5-1Q11 0 10 7Q9 10 5 6Z',wing,edge,1)
      }
      g.restore()
    }
    if(robin)path('M-4 3L-13 0Q-13 6-6 7L-11 7Q-8 10-3 8Z',coat,ink,1.2)
    oval(0,2,8.45,8.1,coat,edge,1.1)
    oval(robin?1.25:0,3.5,6.5,6,skin)
    if(snow)for(const x of [-2.2,2.2])path('M'+(x-1.5)+' 6q1.5 1.6 3 0',null,'#8293ab',.8)
    if(sea||robin)for(const d of [-1,1]){
      g.save();g.scale(d,1);g.translate(5.8,.7);g.rotate(sea?.08-.7*beat:.94-.48*beat)
      if(sea){
        path('M0 2Q8 3 13-6Q10-7 8-6Q4-6 0-2',wing,edge,1)
        path('M7.5-5.6Q10-7 13-6Q11-3 8-1Z',navy)
      }else if(d<0){
        oval(1,2,4.6,2.55,wing,edge,.95)
        line(1,3,3.6,2.1,'#f9c678',.74)
      }
      g.restore()
    }
    g.save();g.translate(0,-4);g.rotate((snow?.13:-.1)*t)
    oval(0,0,snow?10:8.25,snow?8.6:7.6,coat,edge,1.15)
    if(side||robin||snow){
      for(const d of [-1,1])oval(3.45*d,.9,4.68,5.25,skin,snow?'#bed0e4':null,.65)
      oval(0,3.3,4.9,3.3,skin)
    }
    if(snow){
      for(const d of [-1,1])oval(d*4,.3,3.2,3.15,'#ffc739',navy,.66)
      path('M-3-6L0-4L3-6',null,'#8199b0',1.2)
    }
    for(const d of [-1,1])eye(d*(snow?4:3.5),.1,snow?1.96:1.49,blink)
    if(side){
      path('M-3.4 2Q.3-2 4 2L.3 6.8Q-2 6-3.4 2Z','#ff6e27',navy,.85)
      path('M-2.5 3L.2 4.6L2.8 2.8',null,'#ffda44',1.3)
    }else path('M-1.94 2Q0 .5 1.94 2L0 4.4Z',snow?'#3a3950':'#ffa81e',ink,.74)
    if(!snow)for(const d of [-1,1])oval(d*5.5,2.1,1.3,.8,'#ff927c')
    g.restore()
  }
  function figure(k,t=1){
    const r=1-t
    const wave=Math.sin(2*Math.PI*t)
    const beat=(1-Math.cos(t*Math.PI*(k===0?10:6)))*.5
    const blink=Math.max(0,1-24*Math.abs(.68-t))
    if(k===0)return butterfly(wave,beat)
    if(k===1){
      glow(-10-wave*2,6+r*6,.92,beat)
      glow(10+r*5,3+wave*4,.78,1-beat)
      glow(-1+wave*4,-8+2*wave,1.08,beat)
      return
    }
    bird(k,wave,beat,blink)
  }
  function show(st,t=1){
    if(st.quiet)return
    const k=index(st)
    // Stay within the central pane. No glint crosses a touch target.
    const [x,y,s]=[[181,75,.89],[180,76,1],[174,78,.88],[181,86,.9],[169,83,.96],[193,85,1]][k]
    const flight=1-Math.min(1,t/.68)
    const dx=(k===3||k===5?-1:1)*9*flight*flight
    const dy=(k>2?-8:-5)*flight*flight
    const hop=k>2?-Math.max(0,Math.sin(Math.min(1,t/.72)*Math.PI))*3.6:Math.sin(Math.PI*t*2)*2.4
    if(k>=4){
      // A branch meets the window frame. The bird lands on it.
      g.save();g.translate(x,y+10);g.scale(k===4?1:-1,1)
      path('M-15 3Q-9 0 0 0L9 0M-12 2L-13-3M4 0L8-3',null,ink,2.9)
      path('M-14.8 1Q-8-2 3-1L8-1',null,'#f2ffff',2.15)
      oval(-11.7,.1,2.9,1.1,'white')
      g.restore()
    }
    if(k===3){
      oval(x,96,13,.97,'#254799c5')
      path('M168 96q5 1 7 .4M181 98q9 .5 13-2.3M170 99h6',null,'#bdf7ff',.9)
    }
    at(x+dx,y+dy+hop,s*(1-.43*flight),()=>figure(k,t))
  }
  function control(parent,flip){
    const b=button('',flip,parent)
    b.id='windowsill188'
    b.setAttribute('role','switch')
    const c=VillageStudio.sheet(b,50,44,2)
    const label=el('span',b)
    el('b',label,T('Window friends','窗外的小訪客'))
    const what=el('small',label)
    const box=el('strong',b)
    return st=>{
      const on=!st.quiet
      b.setAttribute('aria-checked',String(on))
      b.ariaLabel=T('Window friends','窗外的小訪客')+' · '+name(st)
      what.textContent=name(st)
      box.textContent=on?T('✓ On','✓ 開'):T('Off','關')
      VillageStudio.paper(c,50,44,()=>{
        if(st.night)rect(1,1,48,42,10,'#243e67')
        at(25,22,1.15,()=>figure(index(st)))
      })
    }
  }
  return {index,name,describe,greeting,show,control}
})()
