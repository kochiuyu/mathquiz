
// A short rehearsal inside Help. It never changes the real walk, score, outfit or answer.
window.VillageGuide=window.VillageAtlas&&(()=>{
  'use strict'
  function title(home){
    const exit=$('#close')
    if(home){
      exit.textContent=T('Exit ↗','離開 ↗')
      exit.ariaLabel=T('Exit Adventure to MathQuiz','離開探險，返回 MathQuiz')
      exit.title=exit.ariaLabel
    }else if(active63&&!trail12){
      exit.textContent=T('‹ Menu','‹ 選單')
      exit.ariaLabel=T('Back to the village menu','返回村莊選單')
      exit.title=''
    }else if(!trail12){
      exit.textContent=T('‹ Walk','‹ 散步')
      exit.ariaLabel=T('Back to walking in the village','返回村莊散步')
      exit.title=''
    }else exit.title=''
  }
  function menu(){
    const exit=$('#home')
    exit.textContent=T('Exit ↗','離開 ↗')
    exit.ariaLabel=T('Exit Adventure to MathQuiz','離開探險，返回 MathQuiz')
    exit.title=exit.ariaLabel
    const nav=$('#rain11')
    nav.textContent='‹ '+T('Menu','選單')
    nav.ariaLabel=T('Village menu','村莊選單')
    $('#help').ariaLabel=T('How to play · try walking','玩法 · 試試散步')
  }
  function scene(i,j){
    // The marks on the rehearsal path fill in one by one.
    const ink='#583723'
    g.clearRect(0,0,336,120)
    rect(0,0,336,120,0,grad(0,120,'#77c8d8','#dbf6ed','#b9e576'))
    oval(68,33,16,16,'#fff6ba')
    for(let [x,y,k] of [[19,19,1],[119,25,.7],[206,17,.85]])at(x,y,k,()=>{
      oval(-8,0,14,6,'#fffef0');oval(0,-3,10,9,'#fffef0');oval(11,0,10,6,'#fffef0')
    })
    oval(6,95,152,56,grad(36,52,'#69af8a','#82c272'))
    oval(281,85,179,49,'#58ad78')
    oval(168,130,338,76,grad(50,74,'#d5ef87','#80c45c'))
    for(let [x,y,s,t] of [[-1,63,.55,0],[17,66,.44,1],[189,66,.43,0],[205,68,.32,1],[329,63,.51,0]])
      at(x,y,s,()=>tree(t))
    const road='M-15 124Q17 84 70 94T152 92Q180 80 211 83L283 90'
    for(const [width,c] of [[34,'#8daf46'],[31,'#d49d5d'],[28,'#ffdd91'],[22,'#fceab1']])path(road,null,c,width)
    if(i<0){
      // Three jars on the picnic blanket, one for each completed stop.
      at(245,65,.54,()=>tree(0));at(319,66,.52,()=>tree(1))
      oval(284,92,44,11,'#36593860')
      for(let col=0;col<8;col++)for(let row=0;row<3;row++)
        rect(250+col*9,75+row*8,9,8,0,(col+row)%2?'#d55848':'#fff4cd')
      for(let x of [264,286,308])at(x,70,.67,VillageTrail.icons.honey)
    }else if(i===2){
      at(246,72,.61,()=>tree(0));at(315,73,.6,()=>tree(1))
      at(282,82,.5,window.VillageCraft?.appleStand||stall)
    }else at(281,81,.335,()=>front56(i===0?3:1))
    for(let x of [14,23,30,101,113,127,216,227,316,326])flower(x,x%2?x%3+112:x%3+72,.65)
    for(let s=1;s<8;s++){
      const x=46+s*29,y=95-Math.sin((s-3)*.7)*6
      oval(x,y+1,6,5,'#76451365')
      oval(x,y,5.5,4.2,j>=s/7?'#156552':'#fffada','#7c522f',1.2)
    }
    const x=42+203*j,y=96-9*j+Math.sin(j*6.28)*4
    oval(x,y,29,7,'#39503161')
    at(x,y,.76,()=>bear(j===1||j===0?0:2,j*22,0<j&&j<1?1:0,1+j*.9,j===1,buddy))
    const tilt=0<j&&j<1?Math.sin(j*12)*2:0
    at(282,i<0?29+tilt:88+tilt,1,()=>{
      oval(0,1,22,21,'#62391650')
      oval(0,0,22,21,j===1?'#166958':'#fffaf0','#89542f',2)
      if(j===1)path('M-10 0L-2 9L11 -8',null,'#fff9db',5)
      else if(i<0){
        g.fillStyle='#583723';g.font='900 16px system-ui';g.textAlign='center';g.fillText('3/3',0,6)
      }else at(0,0,.9,window.VillageTrail.icons.honey)
    })
  }
  function open(){
    const id=goal,ready=id<0,name=ready?T('the picnic','野餐地點'):places[id].name[+zh]
    const key=['honey','school','apple'][id]
    head11(T('How to play','玩法'))
    const sheet=el('section');sheet.className='walkGuide'
    const demo=button('',animate,sheet);demo.id='tryWalk'
    const preview=art(demo,336,120,()=>VillageTrail.preserveSeed(()=>scene(id,0)))
    const label=el('span',demo,T('Tap to try a walk','按這裏試試散步')+' ›')
    const status=el('p',sheet,ready?T('All three jars are yours! Tap Picnic time to join your friends.','三瓶蜂蜜都集齊了！按「去野餐」找朋友吧。'):T('Follow the dots. At the door, tap Play.','沿着圓點走。到達門口後，按「挑戰」。'))
    status.id='guideCue';status.setAttribute('aria-live','polite')
    demo.setAttribute('aria-describedby','guideCue')
    let running=false
    function motion(j){
      const old=g;g=preview.getContext('2d')
      g.save()
      try{VillageTrail.preserveSeed(()=>scene(id,j))}
      finally{g.restore();g=old}
    }
    function animate(){
      if(running)return
      const t=performance.now()
      running=true
      label.textContent=T('Walking to ','前往')+name+'…'
      function step(now){
        if(!dlg.open||!demo.isConnected)return
        const j=lively()?clamp((now-t)/1160,0,1):1
        motion(j)
        if(j<1){requestAnimationFrame(step);return}
        running=false
        label.textContent=T('Watch again','再看一次')+' ↻'
        status.textContent=ready?T('Three jars, three stops! Tap Picnic time to join your friends.','三站都完成了！按「去野餐」找朋友吧。'):T('You reached ','到達')+name+T('! Solve a puzzle to earn a jar.','！解開謎題，收集一瓶蜂蜜。')
      }
      step(t)
    }
    const instructions=el('div',sheet)
    instructions.className='guideLessons'
    const row=(heading,text,illustration)=>{
      const item=el('div',instructions)
      art(item,48,48,()=>at(24,24,1,illustration))
      const words=el('div',item)
      el('b',words,heading)
      el('span',words,text)
    }
    row(T('Choose a path','選擇小徑'),T('Tap the ground or drag the stick. Push further to go faster.','點地面或拖動搖桿。推得越遠，走得越快。'),()=>{
      oval(0,1,21,21,'#c7e6d0','#205849',1.6)
      for(let j=0;j<8;j++)at(0,0,1,()=>{g.rotate(j*pi/4);line(0,-15,0,-18,'#347464',2.3)})
      oval(6,-4,11,11,grad(-14,18,'#fffbc5','#f4ac31'),'#70452c',1.8)
      line(1,-4,11,-4,'#724723',2);line(6,-9,6,1,'#724723',2)
    })
    if(ready)row(T('Picnic ready','可以野餐了'),places.map(p=>p.name[+zh]+' ✓').join(' · '),()=>at(0,1,1.18,VillageTrail.icons.honey))
    else row(T('Find three jars','集齊三瓶蜂蜜'),T('One puzzle at each stop opens the picnic. Play now skips the walk.','每站解開一道謎題，就可去野餐。「立即挑戰」可跳過步行。'),()=>at(0,1,1.18,VillageTrail.icons.honey))
    const actions=el('div',sheet);actions.className='guideActions'
    const start=button(goal<0?T('Picnic time','去野餐'):T('Walk to ','步行到')+name,()=>{
      if(goal<0)return openCard(-2)
      VillageAtlas.walk(key)
    },actions)
    start.id='guideWalk'
    const map=button(T('Village map','村莊地圖'),()=>VillageAtlas.show(key),actions);map.id='guideMap'
    const keys=el('details',sheet)
    el('summary',keys,T('Keys and directions','按鍵和方向'))
    keys.ontoggle=()=>{
      if(!keys.open||keys.querySelector('canvas'))return
      el('p',keys,T('Arrows or WASD move. Hold Shift to run. Space or Enter uses the action button.','用方向鍵或 WASD 移動。按住 Shift 跑步。按空白鍵或 Enter 使用行動按鈕。'))
      art(keys,336,170,()=>{
        const arrows=['↓','↘','→','↗','↑','↖','←','↙']
        for(let i=0;i<8;i++){
          const x=42+i%4*84,y=62+Math.floor(i/4)*84
          at(x,y,.61,()=>bear(i,1,0,1,false))
          g.fillStyle='#195746';g.font='900 20px system-ui';g.textAlign='center';g.fillText(arrows[i],x,y+17)
        }
      })
    }
    menu()
    if(dlg.open)demo.focus({preventScroll:true})
    dlg.scrollTop=0
  }
  return {open,title,menu}
})()

/* Pause only a village walk. The menu stays in charge of whether to continue.
   No permanent learner data or lesson progress is touched here. */
window.VillagePause=window.VillageGuide&&(()=>{
  'use strict'
  const name=()=>key+'.walk.'+year+'.'+buddy
  const roundName=()=>cards.map(c=>c.work).join('|')+'#'+won.size
  const valid=(x,y)=>Number.isFinite(x)&&Number.isFinite(y)&&safe(x,y)
  function drop(){
    try{sessionStorage.removeItem(name())}catch{}
  }
  function mark(){
    if(dlg.open||trail12||activeJob)return
    const {x,y,d}=P
    const target=VillageAtlas.aim()
    const to=route[route.length-1]
    if(!valid(x,y)||(!target&&!to&&hyp(x-800,y-674)<14))return drop()
    const value={x,y,d,id:target?.id||'',festival:!!target?.festival,to:to?.slice(0,2),round:roundName()}
    try{sessionStorage.setItem(name(),JSON.stringify(value))}catch{}
  }
  const ground=(x,y)=>Number.isFinite(x)&&Number.isFinite(y)&&villageGround187(x,y)
  function load(){
    if(trail12)return
    try{
      const a=JSON.parse(sessionStorage.getItem(name()))
      if(!a||!ground(a.x,a.y)||!Number.isInteger(a.d)||a.d<0||a.d>7||a.round!==roundName())return
      if(a.id!==undefined&&(typeof a.id!=='string'||a.id&&!VillageAtlas.destination(a.id)))return
      if(!valid(a.x,a.y))[a.x,a.y]=VillageDepth.near(a.x,a.y)
      if(a.to!==undefined){
        if(!Array.isArray(a.to)||a.to.length!==2||!ground(...a.to))return
        if(!valid(...a.to))a.to=VillageDepth.near(...a.to)
      }
      return a
    }catch{}
  }
  function label(link){
    const a=load()
    if(!a)return
    const words=T('Resume walk','繼續散步')
    if(link.id==='explore44'){
      link.querySelector('strong').textContent=words
      if(a.id)link.querySelector('small').textContent=VillageAtlas.destination(a.id).name[+zh]
    }else if(link.querySelector('small'))link.querySelector('small').textContent=words
    else link.firstChild.textContent='🗺️ '+words
    link.dataset.paused='walk'
  }
  function resume(){
    const a=load()
    if(!a)return
    drop()
    stop()
    Object.assign(P,{x:a.x,y:a.y,d:a.d})
    snap19=true
    if(a.id)VillageAtlas.walk(a.id,a.festival===true)
    else if(a.to)go(...a.to)
    ui();paint()
  }
  window.addEventListener('pagehide',mark)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)mark()})
  return {label,mark,resume}
})()
