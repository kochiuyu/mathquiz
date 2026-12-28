// Village map. Drawing units are world pixels, except the last label pass in screen pixels.
window.VillageMap=window.VillageTrail?.icons&&(()=>{
  'use strict'
  let ready=false,dirty=true,blocked=[],pins=[],occupied=[],lastLayout=0
  const invalidate=()=>{dirty=true;window.VillageActors?.wake()}
  const point=(x,y)=>[(x-X)*scale,(y-Y)*scale]
  const hit=(box,x,y,pad=0)=>x>=box.left-pad&&x<=box.right+pad&&y>=box.top-pad&&y<=box.bottom+pad
  function area(x,y,w,h){
    return {left:x-w/2,top:y-h/2,right:x+w/2,bottom:y+h/2}
  }
  function overlaps(a,b,pad=0){
    return a.left<b.right+pad && a.right>b.left-pad && a.top<b.bottom+pad && a.bottom>b.top-pad
  }
  function free(box){
    return box.left>=5&&box.right<=width-5&&box.top>=5&&box.bottom<=height-5 &&
      !blocked.some(b=>overlaps(box,b,6))&&!occupied.some(b=>overlaps(box,b,5))
  }
  function measure(){
    if(!dirty)return
    dirty=false
    blocked=Array.from(document.querySelectorAll('body>header>*,#target>*,#hint span,footer>*,#missions,#cottage187'),n=>n.getBoundingClientRect()).filter(b=>b.width>0&&b.height>0)
    lastLayout++
  }
  function mount(){
    ready=true
    $('header').prepend($('#rain11'))
    $('#target').append($('#town'))
    document.body.classList.add('trailUI')
    if('ResizeObserver' in window){
      const watch=new ResizeObserver(invalidate)
      for(const node of document.querySelectorAll('body>header,body>header>*,#target,#target>*,#hint span,footer>*,#missions,#cottage187'))watch.observe(node)
    }
    if(document.fonts?.ready)document.fonts.ready.then(invalidate)
  }
  function objective(){
    return goal<0?null:{i:goal,...places[goal]}
  }
  function context(){
    const aim=window.VillageAtlas?.aim()
    if(aim?.arrived)return ['arrived',aim.id]
    const stop=nearby(),friend=friendNear()
    if(stop>=0&&!won.has(stop))return ['play',stop]
    const door=window.VillageAtlas?.door?.()
    if(door)return ['door',door]
    if(friend>=0)return ['talk',friend]
    if(stop>=0)return ['review',stop]
    return ['run',-1]
  }
  function act(){
    const [mode,i]=context()
    if(mode==='arrived'||mode==='door')return VillageAtlas.enter(i)
    if(mode==='talk')return meet(i)
    if(mode==='run'){fast=!fast;ui();return}
    openCard(i)
  }
  function sync(){
    if(!ready)mount()
    invalidate()
    const back=$('#rain11'),destination=objective(),here=destination&&nearby()===destination.i
    back.textContent='‹ '+T('Village','村莊')
    back.ariaLabel=T('Back to my village','返回我的村莊')
    $('#home').ariaLabel=T('Home · MathQuiz','主頁 · MathQuiz')
    const where=$('#goal'),progress=$('#score').textContent
    where.classList.remove('atLandmark','arrivalMotion')
    delete where.dataset.to
    where.replaceChildren()
    const action=destination?(here?T('Play here','在這裏挑戰'):T('Walk to','前往')):T('All jars found','集齊蜂蜜')
    const name=destination?destination.name[+zh]:T('Picnic time!','去野餐！')
    el('small',where,progress+' · '+action)
    el('strong',where,name+' ›')
    where.ariaLabel=[action,name,progress].join(' ')
    $('#quick').hidden=!!here
    $('#quick').textContent=destination?(here?T('Play','挑戰'):T('Play now','立即挑戰')):T('New trail','新一輪')
    $('#hint span').textContent=T('Tap a path or drag the stick','點小徑或拖動搖桿')
    const [mode,i]=context(),btn=$('#action')
    btn.dataset.context=mode
    btn.removeAttribute('aria-pressed')
    btn.removeAttribute('aria-label')
    if(mode==='play'||mode==='review'){
      const cmd=mode==='play'?T('Play','挑戰'):T('Review','重溫')
      btn.textContent=places[i].icon+' '+cmd
      btn.ariaLabel=cmd+' · '+places[i].name[+zh]
    }else if(mode==='door'){
      const s=VillageAtlas.destination(i)
      btn.textContent=T('Enter','進入')+' ›'
      el('small',btn,s.name[+zh])
      btn.ariaLabel=T('Enter ','進入')+s.name[+zh]
    }else if(mode==='talk'){
      btn.textContent=T('Talk to ','找')+nameOf(i)
    }else{
      btn.textContent=T('Run','跑步')+(fast?' ✓':'')
      btn.setAttribute('aria-pressed',String(fast))
    }
    window.VillageAtlas?.customHUD()
    // Anchor the entire arrival target in the route button, away from passing friends.
    const destinationHere=window.VillageAtlas?.aim()
    if(destinationHere?.arrived){
      const site=destinationHere
      const line=site.festival?T('Lantern Night','花燈之夜'):site.text
      const art=picture(site.id)
      art.setAttribute('aria-hidden','true')
      where.classList.add('atLandmark')
      where.classList.toggle('arrivalMotion',lively())
      where.prepend(art)
      where.querySelector('small').textContent=line
      where.ariaLabel=[btn.ariaLabel,line].join(' · ')
    }
    window.VillageGuide?.menu()
    VillageHome.hud()
  }
  function pick(x,y){
    // Hit the visible buddy, not an invisible box reaching several lines above its head.
    let nearest=-1,best=Infinity
    residents9.forEach((r,i)=>{
      const dx=Math.abs(r.x-x),dy=Math.abs(y-r.y+38)
      if(dx>44||dy>52)return
      if(dx*dx+dy*dy<best){best=dx*dx+dy*dy;nearest=i}
    })
    return nearest
  }
  function tap(x,y){
    const mark=pins.find(p=>hit(p,x,y,5))
    if(!mark)return false
    if(mark.kind==='welcome'){
      const site=arrival()
      if(site?.id===mark.i)act()
      return true
    }
    if(mark.kind==='landmark'){VillageCraft.open(mark.i);return true}
    if(mark.kind==='friend'){meet(mark.i);return true}
    if(mark.kind==='stop'){
      const p=places[mark.i]
      if(nearby()===mark.i)openCard(mark.i)
      else go(p.x,p.y)
      return true
    }
    return false
  }
  function placeLabel(x,y,txt,kind,i,fresh=false,done=false,icon=''){
    const person=kind==='friend',local=kind==='landmark',font=person?13:14,height=person?25:29
    g.font='800 '+font+'px system-ui,sans-serif'
    const size=Math.ceil(g.measureText(txt).width)+20+(icon?18:0)
    const box=area(x,y,size,height)
    if(!free(box))return false
    const fill=local?'#e7fbff':fresh?'#10594c':done?'#d5f1cb':person?'#fff9ea':'#fff3cb'
    const edge=local?'#21586b':fresh?'#f9dda1':done?'#38653c':person?'#8b6037':'#78512c'
    rect(box.left,box.top+2,size,height,12,'#45291548')
    rect(box.left,box.top,size,height,12,fill,edge,fresh?2:1.5)
    g.fillStyle=local?'#114757':fresh?'white':person?'#20513e':'#593315'
    g.textAlign='center';g.textBaseline='middle'
    g.fillText(txt,x+(icon?8:0),y+.5)
    if(icon){
      const cx=box.left+14
      oval(cx,y,8,8,done?'#23664d':'#ffcd53')
      g.fillStyle=done?'white':'#623817';g.font='900 12px system-ui';g.fillText(icon,cx,y+.5)
    }
    pins.push({...box,kind,i});occupied.push(box)
    return true
  }
  function labelStop(i){
    const p=places[i],done=won.has(i),current=goal===i,[x,y]=point(p.x,p.y)
    if(x<28||x>width-28||y<10||y>height+285*scale)return
    const text=p.name[+zh],cy=y-(i===2?274:i===1?332:310)*scale-9
    const symbol=done?'✓':String(i+1)
    for(const pos of [cy,y+38*scale+6]){
      for(const dx of [0,22,-22,40,-40])if(placeLabel(x+dx,pos,text,'stop',i,current,done,symbol))return
    }
  }
  function labelFriend(id,nearest=false){
    const pos=residents9[id],[x,y]=point(pos.x,pos.y)
    const enough=width>620&&height>500
    if(x<24||x>width-24||y<44||y>height+20)return
    const label=nameOf(id),ok=ranks(projectTotals[id])===3
    const cy=y-86*scale-16
    if(!placeLabel(x,cy,label,'friend',id,false,ok,ok?'✓':'!'))return
    // One active conversation at a time. Only print it where the full line fits.
    let line=''
    if(nearest&&nearby()<0&&route.length===0&&!P.moving)line=guest57===id?T('Play with me?','一起玩嗎？'):greet9(id)
    else if(enough&&lively()&&!P.moving&&nearby()<0)line=line49(id)
    if(line&&!occupied.some(r=>r.speaking)&&placeLabel(x,cy-32,line,'friend',id))occupied.at(-1).speaking=true
  }
  function jar(p,i){
    const done=won.has(i),current=goal===i
    if(done||nearby()===i)return
    const [cx,cy]=point(p.x,p.y)
    if(cx<-25||cx>width+25||cy<-30||cy>height+45)return
    const t=lively()?Math.sin(clock*3):0
    at(p.x,p.y-24+3*t,current?1.05:.86,()=>{
      oval(0,0,22,22,current?'#116650':'#fff7d9',current?'#ffed97':'#814c2f',2.3)
      at(0,-1,.9,VillageTrail.icons.honey)
    })
  }
  // Offer the same activity as Enter, only when the visitor has stopped.
  function arrival(){
    if(!window.VillageAtlas||route.length||P.moving||dlg.open)return null
    const [mode,id]=context()
    if(mode==='arrived')return null
    if(mode==='door')return VillageAtlas.destination(id)
    if(mode==='play'||mode==='review')return VillageAtlas.destination(['honey','school','apple'][id])
    return null
  }
  let token,mini
  function picture(id){
    const now=id==='phoenix'?id+PhoenixKeep.count().visitor:id
    if(token===now)return mini
    const old=g,c=document.createElement('canvas')
    c.width=c.height=112
    try{
      g=c.getContext('2d')
      g.translate(56,94);g.lineCap=g.lineJoin='round'
      VillageTrail.preserveSeed(()=>VillageAtlas.drawSpot(id))
    }finally{g=old}
    token=now;mini=c
    return c
  }
  function welcome(){
    const site=arrival()
    if(!site)return
    const name=site.name[+zh]
    const line=site.festival?T('Lantern Night','花燈之夜'):site.text
    const player=occupied[0],gap=36
    g.font='800 15px system-ui'
    const a=g.measureText(name).width
    g.font='700 14px system-ui'
    const w=Math.min(width-14,Math.max(165,Math.ceil(Math.max(a,g.measureText(line).width))+84))
    const cx=Math.max(w/2+7,Math.min(width-w/2-7,(player.left+player.right)/2))
    for(const y of [player.bottom+gap,player.top-gap,player.bottom+gap+55,player.top-gap-55]){
      for(const x of [cx,cx-48,cx+48]){
        const b=area(x,y,w,52)
        if(!free(b))continue
        const l=b.left,r=b.right
        const wave=lively()?Math.sin(dayClock*3):0
        rect(l,b.top+3,w,52,17,'#43241355')
        rect(l,b.top,w,52,17,'#144d46','#ffdc87',2)
        rect(l+4,y-21,44,42,13,'#fff0bb')
        g.drawImage(picture(site.id),l+4,y-22-wave*1.6,44,44)
        g.textAlign='left';g.textBaseline='middle'
        g.font='800 15px system-ui';g.fillStyle='#ffeaab'
        g.fillText(name,l+55,y-10,w-81)
        g.font='700 14px system-ui';g.fillStyle='#ffffff'
        g.fillText(line,l+55,y+10,w-81)
        const tip=r-12+wave*1.5
        path('M'+(tip-6)+' '+(y-6)+'l6 6 -6 6',null,'#ffdf8d',3)
        pins.push({...b,kind:'welcome',i:site.id});occupied.push(b)
        return site.id
      }
    }
  }
  function overlay(){
    if(!ready||trail12)return
    measure()
    pins=[];occupied=[]
    for(let i=0;i<places.length;i++)jar(places[i],i)
    g.save();g.setTransform(ratio,0,0,ratio,0,0)
    const [x,y]=point(P.x,P.y)
    const k=classic?1:height<490?1.18:width<700?1.48:1.32
    occupied.push(area(x,y-49*k*scale,104*k*scale,104*k*scale))
    // Respect other interactive map symbols, even when they are painted below the labels.
    for(const [u,v] of [[335,248],[2050,1000],[1784,665],[1103,504],[1435,589]]){
      occupied.push(area(...point(u,v),62*scale,62*scale))
    }
    for(const [j,[u,v]] of sites56().entries())occupied.push(area(...point(u+(j===3?-79:80),v-9),66*scale,49*scale))
    for(const [i,p] of places.entries()){
      if(won.has(i)||nearby()===i)continue
      const [a,b]=point(p.x,p.y-24)
      occupied.push(area(a,b,46*scale,54*scale))
    }
    const close=friendNear()
    if(window.VillageWorks)for(const [u,v,a,b] of VillageWorks.occupied()){
      occupied.push(area(...point(u,v),a*scale,b*scale))
    }
    const order=[]
    residents9.forEach(({x:a,y:b},i)=>{
      const [cx,cy]=point(a,b)
      if(cx<-36||cx>width+36||cy<0||cy>height+99*scale)return
      occupied.push(area(cx,cy-38*scale,68*scale,80*scale))
      order.push([i,Math.hypot(a-P.x,b-P.y)])
    })
    const target=window.VillageAtlas?.aim()
    const invited=target?.arrived?target.id:welcome()
    const featured=invited?['honey','school','apple'].indexOf(invited):-1
    if(goal>=0&&goal!==featured)labelStop(goal)
    if(window.VillageCraft){
      for(const [id,site] of VillageCraft.sites.entries()){
        if(site.id===invited)continue
        if(!window.VillageWorks&&site.id==='read'&&state.rainbow?.[year]?.built?.includes(0))continue
        const [a,b]=site.at,[u,v]=point(a,b-site.box[1]-40)
        if(u<32||u>width-32||v>height-10||v<-(site.box[1]+70)*scale)continue
        for(const offset of [0,(site.box[1]+70)*scale]){
          if(placeLabel(u,v+offset,site.name[+zh]+' ›','landmark',id))break
        }
      }
    }
    if(close>=0)labelFriend(close,true)
    for(let i=0;i<3;i++)if(goal!==i&&featured!==i)labelStop(i)
    const limit=width<540?2:width<900?4:7
    order.sort((a,b)=>a[1]-b[1])
    let shown=0
    for(const [i,dist] of order){
      if(shown>=limit)break
      if(i===close||dist>Math.max(245,width*.53/scale))continue
      const n=pins.length
      labelFriend(i)
      if(pins.length!==n)shown++
    }
    g.restore()
  }
  // Use the existing visit counter, never the animation clock. A greeting
  // stays readable until the pupil actually talks to this resident.
  const greetings=[
    ['Track the jars?','追蹤蜜罐嗎？','One jar spotted!','找到一罐了！','One last clue!','最後一條線索！','Picnic case solved!','野餐謎題解開了！','Count my oranges?','幫我數橙嗎？','See a pattern?','看出規律嗎？'],
    ['A jar riddle?','猜猜蜜罐謎語？','One down, two left!','有一罐，還差兩罐！','Two plus one?','二加一呢？','Three jars! Hoot!','三罐了！咕咕！','Read with me?','一起看書嗎？','Check the clock!','看看時鐘吧！'],
    ['Dive for clues?','潛水找線索嗎？','A splash for jar 1!','第一罐！水花四濺！','Two jars afloat!','兩罐一起漂！','Riverside picnic?','去河邊野餐嗎？','Count the fish?','一起數魚嗎？','Spot a ripple?','看見水波嗎？'],
    ['Build a jar rack?','造個蜜罐架嗎？','One slot filled!','放好一罐了！','One slot left!','還有一個空位！','Full rack! Click!','咔嚓！放滿了！','Test my boat?','試試我的船嗎？','How does it work?','它怎樣運作呢？'],
    ['Honey buns today?','今天做蜜糖包嗎？','One jar for buns!','一罐做蜜糖包！','Two jars of honey!','有兩罐蜜糖了！','Buns for our picnic?','帶麵包去野餐嗎？','Count my trays?','幫我數焗盤嗎？','Smell fresh bread?','聞到麵包香嗎？'],
    ['One small step?','先走一小步？','A steady start!','穩穩拿到第一罐！','One to go. No rush.','還差一罐，慢慢來。','Picnic at last!','終於可以野餐了！','Cross my bridge?','一起過橋嗎？','Count each plank?','數數有幾塊木板？'],
    ['Hop to a jar?','跳去找蜜罐嗎？','Hop! First jar!','跳！第一罐！','One more hop!','再跳一步！','Hop to the picnic!','跳去野餐吧！','Race to the trees?','跑到樹下嗎？','Count my hops?','幫我數跳了幾下？'],
    ['Ready, set, jump!','預備，跳！','First jar in!','第一罐到手！','Last hurdle ahead!','還差最後一關！','Three! Finish line!','三罐！到終點了！','Up the hill?','一起上山嗎？','Try a long jump?','試試跳遠嗎？'],
    ['Sketch a jar?','畫個蜜罐嗎？','One golden jar!','一罐金黃的蜜糖！','A pair of jars!','一對蜜罐！','Paint our picnic?','畫下我們的野餐嗎？','Pick a colour?','選個顏色嗎？','Draw a butterfly?','畫隻蝴蝶嗎？'],
    ['Map out our trail?','一起畫路線嗎？','Our first jar!','我們的第一罐！','Two in our pack!','背包裏有兩罐了！','Picnic for us all!','大家一起野餐吧！','Share a snack?','一起吃茶點嗎？','Which way next?','接着走哪邊？']
  ]
  function greeting(i){
    const visit=(state.met9?.[i]||0)%4
    if(visit===3)return pals15[i][2+Number(zh)]
    const slot=visit===0?Math.min(3,won.size):visit+3
    return greetings[i][2*slot+Number(zh)]
  }
  return {greeting,sync,act,context,overlay,tap,pick,invalidate,
    layout:()=>({blocked:blocked.map(b=>({left:b.left,top:b.top,right:b.right,bottom:b.bottom})),pins:pins.map(p=>({...p})),occupied:occupied.map(p=>({...p})),lastLayout})}
})()
