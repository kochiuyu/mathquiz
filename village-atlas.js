// The village field guide. These are shortcuts to the same activities and saves as on the walking map.
window.VillageAtlas=window.VillageCraft&&window.VillageMap&&(()=>{
  'use strict'
  const groups = [
    ['oak', 'read', 'honey', 'workshop', 'play'],
    ['school', 'library', 'fish', 'farm', 'apple'],
    ['market', 'bakery', 'square', 'post', 'harbour']
  ]
  const districtNames=[['Woods','樹林'],['Riverside','河畔'],['Seaside','海邊']]
  const points=[[85,78],[315,78],[200,166],[85,254],[315,254]]
  const ink='#55392c'
  let target=null, atDoor=false, selected='', festival=false
  function destination(id){
    const i=['honey','school','apple'].indexOf(id)
    if(i>=0){
      let p=places[i]
      return {id,name:p.name,door:[p.x,p.y],text:VillageTrail.goalText(i),stop:i,open:()=>openCard(i)}
    }
    if(id==='square')return {id,name:['Town square','廣場'],text:tripTitle(season6()),door:[1784,665],open:()=>goTrip(season6())}
    if(id==='library')return {id,name:['Library','圖書館'],text:T('Find clues in a story','在故事中找線索'),door:[1442,384],open:()=>inside56(2)}
    if(id==='bakery')return {id,name:['Bakery','麵包店'],text:T('Pack buns or take orders','分麵包或接訂單'),door:[1928,486],open:()=>inside56(0)}
    const site=VillageCraft.sites.find(s=>s.id===id)
    if(!site)return null
    return {...site,text:id==='phoenix'?PhoenixPerch.cue():site.cue[+zh]}
  }
  function distance(s){return hyp(s.door[0]-P.x,s.door[1]-P.y)}
  let entrances
  function door(){
    if(target||route.length||trail12)return null
    if(PhoenixPerch.onSteps(P.x,P.y))return 'phoenix'
    if(!entrances)entrances=groups.flat().concat('cottage','dragon','phoenix',...(window.KitchenScene197?['restaurant']:[])).map(destination).filter(s=>s.stop==null).map(s=>[s.id,...s.door])
    for(const [id,x,y] of entrances)if((P.x-x)**2+(P.y-y)**2<=46*46)return id
    return null
  }
  function nearest(){
    return groups.flat().map(destination).sort((a,b)=>distance(a)-distance(b))[0].id
  }
  function clear(refresh=true){
    if(!target)return
    target=null;atDoor=false;festival=false
    if(refresh&&!trail12)ui()
  }
  function aim(){
    if(!target||trail12)return null
    const s=destination(target)
    return s&&{...s,arrived:atDoor,festival}
  }
  function caption(s){
    if(s.festival)return T('Lanterns','花燈')
    return s.stop!=null?(won.has(s.stop)?T('Review','重溫'):T('Play','挑戰')):T('Enter','進入')
  }
  function follow(){
    if(!target)return
    const next=distance(destination(target))<36
    if(next&&target==='phoenix'&&!route.length&&!P.moving)P.d=6
    if(next!==atDoor){
      atDoor=next;ui()
    }
  }
  function walk(id,night=false){
    const s=destination(id)
    if(!s)return
    if(dlg.open)dlg.close()
    stop();go(...s.door)
    target=s.id
    festival=!!(night&&window.VillageNight?.has(s.id))
    atDoor=distance(s)<36
    ui()
    $('#goal').focus({preventScroll:true})
  }
  function enter(id){
    const s=destination(id)
    if(!s)return
    const night=target===id&&festival&&window.VillageNight?.has(id)
    hideHint();stop()
    const [x,y]=s.door
    if(distance(s)>36)Object.assign(P,{x,y,d:0})
    if(id==='phoenix')P.d=6
    snap19=true
    ui();paint()
    if(night)VillageNight.play(id)
    else s.open()
  }
  function tapGoal(){
    const s=aim()
    if(!s)return false
    if(s.arrived)enter(s.id)
    else walk(s.id,s.festival)
    return true
  }
  function customHUD(){
    const s=aim()
    if(!s)return
    const where=$('#goal'),quick=$('#quick')
    const verb=s.festival?T('Lantern Night','花燈之夜'):s.arrived?caption(s):T('Walking to','前往')
    const name=s.name[+zh]
    where.dataset.to=s.id
    where.querySelector('small').textContent=verb
    where.querySelector('strong').textContent=name+' ›'
    where.ariaLabel=[verb,name].join(' ')
    quick.hidden=s.arrived
    quick.textContent=T('Go now','立即前往')
    if(s.arrived){
      const btn=$('#action')
      btn.dataset.context='arrived'
      btn.removeAttribute('aria-pressed')
      btn.textContent=caption(s)+' ›'
      btn.ariaLabel=caption(s)+' · '+name
    }
  }
  // A single button per landmark covers both its picture and caption.
  function forestEdge(x,y,k){
    at(x,y,k,()=>{
      const dark='#38795c'
      oval(1,1,21,6,'#3c715a3d')
      rect(-3,-17,6,16,2,'#936034',ink,1)
      for(let [a,b,r] of [[9,-15,10],[-9,-15,10],[0,-25,13]]){
        oval(a,b,r,r,grad(b-r,2*r,'#c9ea71','#5bb663','#218362'),dark,1.1)
        oval(a-3,b-r*.48,r*.39,r*.2,'#eff890a6',null,0,-.3)
      }
    })
  }
  function shore(d,sea=false){
    path(d,grad(0,295,'#53c9c0','#4ea6c0','#238cac'),sea?'#fff8c4':'#56a375',sea?10:4)
    path(d,null,'#e2f7cf',2)
    g.save()
    g.clip(new Path2D(d))
    for(let j=0;j<100;j++){
      const x=j*37%395, y=j*129%298
      line(x,y,x+3+j%11,y,j%2?'#bdfefe99':'#4f8eae99',1.7)
    }
    g.restore()
  }
  function garden(){
    for(let k=0;k<80;k++){
      let x=rnd()*400,y=rnd()*300
      if(k%6===0)at(x,y,.5,VillageCraft.pip)
      else {
        line(x,y,x-2,y-3,'#70b45490',1.6);line(x+1,y,x+3,y-4,'#70b45490',1.5)
      }
    }
  }
  function streets(z){
    rect(0,0,400,300,0,grad(0,300,'#badf74','#e0ed9b','#a3d970'))
    garden()
    const d='M-24 160Q120 140 185 159T416 151 M85 64Q118 156 202 155Q273 149 325 66 M210 156Q147 150 82 264 M211 151Q275 148 317 252'
    path(d,null,'#a8be63',27);path(d,null,'#ffde97',23);path(d,null,'#ffedb5',17)
    if(z===0){
      shore('M381-10Q345 74 375 170T364 310H410V-10Z')
      for(const [x,y,k] of [[6,252,.92],[26,283,.71],[19,96,1],[31,62,.82],[88,8,.7],[318,9,.9],[249,32,.78],[131,52,.63],[55,198,.91],[337,203,.61],[351,182,.9],[10,177,1.25]])forestEdge(x,y,k)
    }else if(z===1){
      shore('M159-10Q209 65 165 149T190 313H252Q195 230 220 166T223-10Z')
      for(let j=0;j<12;j++){
        rect(128+9*j,131,9,44,2,j%2?'#ffce7d':'#eda25b','#855036',1.2)
      }
      for(let y of [131,173]){
        line(128,y,237,y,'#865438',3)
        for(let i=0;i<4;i++)oval(128+36*i,y,3,3,'#ffce7e','#7d5134',1)
      }
      for(const [x,y,k] of [[5,43,1.2],[26,74,.75],[380,174,1],[394,219,.97],[374,231,.61],[245,101,.63],[52,186,.81],[72,200,.54],[120,294,.65]])forestEdge(x,y,k)
    }else{
      shore('M-15 278Q88 318 196 260T311 212Q377 195 414 97V309H-15Z',true)
      for(const [x,y,k] of [[5,252,.96],[376,71,1],[401,34,1.1],[7,103,1],[38,175,.85],[15,182,.65],[171,44,1],[246,19,.87],[148,23,.82]])forestEdge(x,y,k)
      for(let j=0;j<7;j++)rect(274+j*8,213+j*3,9,26,2,j%2?'#e3a04d':'#fdd481',ink,1)
      for(let j=0;j<3;j++)at(348+j*17,289-j*13,.58,()=>path('M-10 0Q-4 -3 0 2Q5 -5 10 -2',null,'#f5fff7',3.6))
    }
    for(let j=0;j<15;j++){
      const x=8+j*28
      if((z===1&&x>145&&x<249)||x>350&&z!==0)continue
      oval(x,155+Math.sin(x*.062)*4,3.9,2.3,'#daa76d',null,0,.3)
    }
  }
  function drawSpot(id){
    if(id==='restaurant')return at(0,0,.53,KitchenScene197.front)
    if(id==='cottage')return at(0,0,.54,VillageMythArt.cottage)
    if(id==='dragon')return at(0,-42,.47,()=>VillageMythArt.dragon(0,0))
    if(id==='phoenix')return PhoenixPerch.stamp()
    const V=VillageCraft
    const obj=(k,fn)=>at(0,0,k,fn)
    if(id==='honey'||id==='school'||id==='library'||id==='bakery'){
      obj(.347,()=>front56(['bakery','school','library','honey'].indexOf(id)))
        const garden=state.gardens180?.[year]
        if(garden?.step===3&&garden.water?.done===2&&(id==='library'||id==='school')){
          const x=id==='school'?26:-26
          oval(x,1,20,5,'#21554755')
          rect(x-17,-10,34,12,3,'#c97345','#743e2e',1.5)
          rect(x-19,-13,38,6,2,'#ffbb74','#743e2e',1.5)
          for(const dx of [-11,0,11]){
            const y=dx?-18:-23
            line(x+dx,-13,x+dx,y,'#266142',2)
            for(let j=0;j<5;j++)oval(x+dx+4*Math.cos(j*1.257),y+4*Math.sin(j*1.257),3.5,3.5,garden.flower?'#fe70a5':'#ffce35','#893d31',.6)
            oval(x+dx,y,2.6,2.6,'#fff9ce')
          }
        }
    }else if(id==='apple'){
      forestEdge(-27,-13,.93)
      obj(.42,V.appleStand)
    }else if(id==='read')obj(.56,V.bookshelf)
    else if(id==='market')obj(.44,V.market)
    else if(id==='post')obj(.438,V.post)
    else if(id==='workshop')obj(.602,V.workshop)
    else if(id==='oak'){
      obj(.38,()=>{tree(1);V.oldOak();const level=oakLevel();if(level)oak(level);else V.plans()})
    }else if(id==='farm'){
      for(let j=0;j<3;j++){
        const y=-30+12*j
        rect(-34,y,68,11,5,grad(y,11,'#ebba71','#996442'),ink,1.3)
        for(let k=0;k<4;k++)at(-24+k*16,y,1,()=>{
          oval(0,2,5,4,'#ff8027','#973d1b',1)
          V.leaf(-1,1,.5,-.22,true);V.leaf(0,0,.46,-2.1)
        })
      }
    }else if(id==='play'){
      at(-272,-311,.34,V.playArea)
    }else if(id==='square'){
      oval(0,-16,39,20,'#ffd987','#b38948',2)
      for(let j=0;j<12;j++)oval(32*Math.cos(j*pi/6),-16+14*Math.sin(j*pi/6),3,2.4,'#fcfaf0')
      rect(-3,-67,6,57,2,'#b16c3b',ink,1.4)
      path('M-1 -64Q16-70 35-57L24 -48L29-37Q19-45 0 -40Z','#e15334',ink,2)
      star(13,-53,8,'#fff0b8')
      at(-15,-17,.57,()=>lantern56('#fe8b43'))
    }else if(id==='fish'){
      for(let j=0;j<3;j++)path('M-32 '+(-9+4*j)+'q8 -4 16 0t16 0t16 0t16 0',null,'#b4f5fc',2)
      path('M-19-31L-36-42L-35-17L-19-25Z','#ff9c2e',ink,1.8)
      oval(3,-29,25,14,grad(-43,28,'#ffde7a','#fb7a26'),ink,1.5)
      oval(16,-32,5,5,'#fff7eb',ink,1.2);oval(17,-32,2,2,ink)
      path('M1-31L-11-33Q-9-23 1-25Z','#ffda55',ink,1.2)
      for(let i=0;i<3;i++)oval(24+6*(i%2),-47-9*i,1.6+i,1.6+i,'#e7fffc','#3595a1',1.1)
    }else if(id==='harbour'){
      path('M-35 -20H38L24 -2H-20Z','#df5336',ink,2)
      rect(-27,-39,54,19,3,'#fff2cf',ink,1.6)
      rect(-30,-44,59,6,2,'#2482a7',ink,1.4)
      for(let j=0;j<4;j++)rect(-24+j*13,-36,9,10,2,'#57cce7',ink,1.2)
      rect(-16,-56,11,12,2,'#d94e35',ink,1.6)
      oval(1,-13,6,6,null,'#fffae6',3)
      path('M-46-2q8 -3 16 0t16 0t16 0t16 0t14 0',null,'#edfffb',2)
    }
  }
  function illustrate(z,id){
    VillageTrail.preserveSeed(()=>{
      streets(z)
      for(let [i,spot] of groups[z].entries()){
        const [x,y]=points[i]
        at(x,y,1,()=>{
          oval(0,-4,43,11,'#36634260')
          if(id===spot){
            oval(0,-24,48,43,'#fff6adcc','#fffdef',5)
            oval(0,-24,48,43,null,'#116656',3)
          }
          drawSpot(spot)
          if(id===spot){
            at(39,-50,1,()=>{
              oval(0,0,12,12,'#116656','#fffced',2)
              path('M-5-1L-1 4L6-4',null,'#fffef3',3)
            })
          }
        })
      }
    })
  }
  function link(card,heading){
    const b=button('',()=>show(),heading)
    b.id='atlasLink'
    b.textContent=T('Village map','村莊地圖')+' ›'
    const label=heading.querySelector('strong'),count=heading.querySelector('span')
    const left=el('div',heading)
    left.append(label,count);heading.prepend(left)
    b.ariaLabel=T('Explore the village map','探索村莊地圖')
  }
  function show(initial){
    const near=nearest()
    const id=initial||selected||(goal>=0?['honey','school','apple'][goal]:near)
    let z=Math.max(0,groups.findIndex(row=>row.includes(id)))
    head11(T('Village map','村莊地圖'))
    const close=$('#close')
    close.textContent='‹ '+T('Places','地點')
    close.ariaLabel=T('Back to Places','返回地點')
    close.dataset.dest='atlas'
    const root=el('section');root.className='vAtlas'
    const tabs=el('nav',root);tabs.ariaLabel=T('Village areas','村莊區域')
    const board=el('div',root);board.className='vAtlasBoard';board.setAttribute('role','group')
    const info=el('div',root);info.className='vAtlasInfo'
    const details=el('div',info);details.className='vAtlasDetails';details.setAttribute('aria-live','polite');details.setAttribute('aria-atomic','true')
    const actions=el('div',info);actions.className='vAtlasActions'
    const routeButton=button('',()=>walk(selected),actions),jump=button('',()=>enter(selected),actions)
    routeButton.id='atlasWalk';jump.id='atlasJump'
    const placesBtn=button(T('Back to walking','返回村莊散步'),()=>dlg.close(),info)
    placesBtn.id='atlasBack'
    VillageHome.links(panel,true)
    function pick(sid,first=false){
      const s=destination(sid);selected=sid
      const canvas=art(board,400,300,()=>illustrate(z,sid))
      const old=board.querySelector('canvas')
      if(old!==canvas)old.replaceWith(canvas)
      else board.prepend(canvas)
      board.querySelectorAll('button').forEach((pin,i)=>{
        const pressed=pin.dataset.spot===sid
        pin.setAttribute('aria-pressed',String(pressed))
        if(pressed&&first)pin.focus({preventScroll:true})
      })
      details.replaceChildren()
      const name=el('strong',details,s.name[+zh])
      const here=distance(s)<36
      if(here)el('small',name,T('Here','在這裏'))
      else if(s.stop!=null&&won.has(s.stop))el('small',name,T('Jar found','已收集'))
      el('div',details,s.text)
      routeButton.hidden=here
      routeButton.textContent=T('Walk there','步行前往')
      jump.textContent=(s.stop!=null&&won.has(s.stop)?T('Review','重溫'):T('Play now','立即挑戰'))+' ›'
      jump.ariaLabel=jump.textContent+' '+s.name[+zh]
      routeButton.ariaLabel=routeButton.textContent+' · '+s.name[+zh]
      window.VillageNight?.atlas(info,s.id)
      window.VillagePieKitchen197?.map(info,z)
    }
    function zone(i,sid){
      z=i
      const ids=groups[z]
      board.replaceChildren()
      const areaName=districtNames[z][+zh]
      board.ariaLabel=areaName
      Array.from(tabs.children).forEach((tab,j)=>tab.setAttribute('aria-pressed',String(z===j)))
      ids.forEach((key,j)=>{
        const p=destination(key),[x,y]=points[j]
        const b=button('',()=>pick(key),board)
        b.dataset.spot=key
        b.style.left=x/4+'%';b.style.top=(y-80)/3+'%'
        const txt=el('span',b,p.name[+zh])
        b.ariaLabel=p.name[+zh]+' · '+p.text
        if(distance(p)<36){b.dataset.here='true';b.ariaLabel+=' · '+T('You are here','你在這裏')}
      })
      pick(sid||ids.find(k=>k===near)||ids[0],!!sid)
    }
    districtNames.forEach((n,i)=>{
      const b=button(n[+zh],()=>zone(i),tabs)
      b.dataset.zone=i
    })
    zone(z,id);dlg.scrollTop=0
  }
  return {destination,groups,show,link,aim,walk,enter,clear,follow,customHUD,tapGoal,caption,drawSpot,door}
})()
