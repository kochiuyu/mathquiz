// Lantern craft hut. Objects belong to the pupil's year and never cost stars or honey.
window.VillageLamps=window.VillageNight&&(()=>{
  'use strict'
  const {colors,ids}=VillageJobs
  const {peek,earned}=VillageNight
  const name=i=>VillageAtlas.destination(ids[i]).name[+zh]
  const own=(data,i)=>Number.isInteger(i)&&!!ids[i]&&(data?.best===6||data?.stops?.[ids[i]]?.lit===true)
  const names=()=>T(['Bee','Apple','Bun','Boat','Star','Leaf','Heart'],['小蜜蜂','蘋果','麵包','小船','星星','樹葉','愛心'])
  const spot=(data,i)=>{
    const p=Array.isArray(data?.patterns)?data.patterns[i]:-1
    return p===6||own(data,p)?p:i
  }
  // Posts are attached to a wall, branch or pier, clear of the doorway and the arrival circle.
  const fittings=[
    [557,452,1,1.08],[1212,644,-1,.95],[1724,420,1,1],
    [1996,1001,1,1.07],[789,289,-1,1.07],[202,451,-1,.94]
  ]
  function symbol(i){
    const outline='#613c2d'
    if(i===0){
      for(let s of [-1,1])oval(s*4,-4,3.8,5,'#fbfbde',outline,1,s*.8)
      oval(0,1,7,5.6,'#ffbb2e',outline,1.5)
      line(-1,-3,-1,5,outline,2.1)
      oval(4,0,1,1.4,outline)
      oval(-5,1,1,3.7,outline)
    }
    if(i===1){
      path('M0 -4C-9 -8 -10 3 -4 7Q-2 8 0 7C8 10 10 -8 0 -4Z','#df462f',outline,1)
      line(0,-3,1,-7,outline,1.4)
      oval(4,-7,3.3,1.6,'#4e993e','#385f30',.9,-.5)
      oval(-3,-1,1.4,1.9,'#ffdcbb',null,0,.6)
    }
    if(i===2)at(0,1,.54,VillageJobs.bun)
    if(i===3){
      path('M-9 1H9L5 7H-4Z','#b84027',outline,1)
      line(0,-8,0,1,outline,1.3)
      path('M-1 -8L-7 -1H-1Z','#fffad8',outline,1)
      path('M2 -6L7 -1H2Z','#4698bc',outline,1)
    }
    if(i===4){
      star(0,0,9,outline)
      star(0,0,6.7,'#fff0a4')
      oval(-1.5,-1,.9,1.1,outline);oval(1.5,-1,.9,1.1,outline)
    }
    if(i===6)path('M0 8C-20 -7 -4 -11 0 -5C4 -11 20 -7 0 8Z','#e54771','#652b35',1.1)
    if(i===5){
      path('M-5 5Q-8 -4 7 -8Q7 8 -5 5Z','#62a953','#2f5945',1.2)
      line(-7,7,3,-4,'#2f5945',1.4);line(-1,1,-1,-3,'#2f5945',1.1)
      line(-1,1,4,1,'#2f5945',1.1)
    }
  }
  function show(x,y,s,i,data,style=spot(data,i)){
    at(x,y,s,()=>{
      VillageJobs.lantern(0,0,1,colors[i],true,' ')
      oval(0,0,10,10,'#fff7d6','#8e523d',.95)
      symbol(style)
      if(window.VillageStudy?.earned(i))VillageStudy.badge(12,12,.68,true)
      rect(-6,17,12,2,1,'#ffda78')
      for(let z=-1;z<=1;z++){
        line(z*2,20,z*3,24+(z===0?3:0),'#942f25',1.6)
      }
    })
  }
  function anchor(i){
    const [x,y,d,s]=fittings[i]
    return [x+d*31*s,y-63*s]
  }
  function street(){
    const data=peek()
    if(!data)return
    const night=phase33()>=2,t=lively()?dayClock:0
    for(let i=0;i<6;i++){
      if(!own(data,i))continue
      const [x,y,d,s]=fittings[i]
      if(x<X-110||x>X+width/scale+110||y<Y-18||y>Y+height/scale+146)continue
      at(x,y,s,()=>{
        if(hyp(P.x-x-31*d,P.y-y+24)<88)g.globalAlpha=.58
        oval(0,0,18,5,'#241c334d')
        rect(-5,-104,10,105,4,'#b76736','#502e26',2.2)
        rect(-3,-101,2.5,99,1,'#f6b65c')
        rect(-8,-17,16,18,3,'#315561','#3b3435',1.5)
        rect(-8,-16,16,5,1,'#ffc65e','#50332a',1.6)
        line(0,-74,18*d,-92,'#53382b',7);line(0,-74,18*d,-92,'#c17535',3.6)
        rect(d<0?-42:-9,-99,51,8,3,'#e89651','#4c3028',2.2)
        rect(-9,-105,18,6,3,'#276561','#412f2e',1.6)
        oval(0,-108,5,5,'#ffda79','#693724',1.8)
        if(window.VillageParty?.flags(data)){
          at(5*d,-93,1,()=>{
            g.scale(d,1)
            VillageParty.garland(0,0,36,11,4,t)
          })
          at(-1*d,-84,1,()=>{
            g.scale(d,1)
            VillageParty.garland(-31,0,30,14,3,t)
          })
        }
        at(d*31,-91,1,()=>{
          g.rotate(t?.09*Math.sin(t*1.66+i*2):0)
          if(night){
            const glow=g.createRadialGradient(0,26,6,0,26,62)
            glow.addColorStop(0,'#ffffa7a4');glow.addColorStop(.44,'#ffde776b');glow.addColorStop(1,'#ffb45300')
            oval(0,26,62,62,glow)
          }
          line(0,-2,0,26,'#3f3032',2.4)
          show(0,28,1.15,i,data)
          if(night){
            star(23,12,3.5+Math.sin(t*2+i),'#fffcea')
            star(-24,36,2.8+Math.cos(t*3+.7*i),'#ffef96')
          }
        })
      })
    }
  }
  function sample(target,style){
    const data=peek()
    rect(0,0,330,125,0,grad(0,125,'#242957','#61578f','#bd8790'))
    for(let i=0;i<26;i++){
      const x=4+i*53%322,y=5+i*29%33+.5*(i*21%125)
      star(x,y,i%2?1.9:2.9,'#fff4ab')
    }
    oval(294,35,18,18,'#ffe3a5')
    path('M0 87Q78 28 172 86Q258 23 330 75V125H0Z','#383e6c')
    path('M0 96Q86 72 168 100T330 94V125H0Z','#344f59')
    rect(0,103,330,24,0,grad(103,22,'#2c5064','#253353'))
    for(let p=0;p<12;p++)line(0,110+p*4,330,110+p*4,'#82acb111',2)
    path('M-2 0Q165 36 332 0',null,'#151630',4)
    for(let j=0;j<7;j++){const u=7+52*j;oval(u,69*(u/330)*(1-u/330),3,3,'#ffed9f')}
    line(102,7,102,69,'#162038',4)
    line(102,7,102,69,'#fdd576',1.2)
    show(102,63,2.04,target,data,style)
    oval(212,110,43,8,'#172737')
    at(212,108,.87,()=>bear(0,0,0,.4,true,buddy))
    for(const x of [42,158,261])star(x,64+Math.sin(x)*11,5,'#ffefb2')
  }
  let done=null
  function open(i,origin='board',current){
    const data=peek()
    if(!data||!earned())return
    const available=ids.map((_,j)=>j).filter(j=>own(data,j))
    if(!available.length)return
    if(!available.includes(i))i=available[0]
    const drawings=ids.map((_,j)=>spot(data,j))
    const labels=names()
    const yearAtOpen=year
    head11(T('My lanterns','我的花燈'))
    const close=$('#close')
    close.textContent='‹ '+(origin==='map'?T('Walk','散步'):origin==='feast'?T('Feast','晚宴'):T('Festival','花燈會'))
    close.dataset.dest='nightLamps'
    close.title=close.ariaLabel=T('Back without changing the lanterns','返回，不更改花燈')
    const main=el('section');main.className='lampStudio'
    const artRoom=el('div',main);artRoom.className='lampWindow'
    const picture=el('div',artRoom);picture.setAttribute('role','img')
    const nav=el('div',artRoom);nav.className='lampNav'
    const cycle=delta=>{i=available[(available.indexOf(i)+delta+available.length)%available.length];refresh()}
    const prev=button('‹',()=>cycle(-1),nav)
    prev.ariaLabel=T('Previous lantern','上一盞花燈')
    const title=el('div',nav);title.setAttribute('aria-live','polite')
    const next=button('›',()=>cycle(1),nav)
    next.ariaLabel=T('Next lantern','下一盞花燈')
    prev.disabled=next.disabled=available.length===1
    prev.id='lampPrev';next.id='lampNext'
    const controls=el('div',main);controls.className='lampEdit'
    const cue=el('p',controls,available.length<6?T('Light each stop to unlock its pattern.','點亮每站的花燈，解鎖新圖案。'):T('Mix the patterns to make your own set.','為每盞花燈選擇喜歡的圖案。'))
    cue.id='lampCue'
    const choice=el('div',controls);choice.className='lampTray'
    choice.setAttribute('role','group')
    choice.ariaLabel=T('Choose a pattern','選擇圖案')
    const buttons=ids.map((id,k)=>{
      const unlocked=available.includes(k)
      const b=button('',()=>{if(unlocked){drawings[i]=k;refresh()}},choice)
      b.dataset.pattern=String(k)
      b.disabled=!unlocked
      art(b,66,42,()=>{
        if(unlocked)at(33,22,2.1,()=>symbol(k))
        else{
          path('M24 23V16A9 9 0 0 1 42 16V23',null,'#5a6374',4)
          rect(19,18,28,20,5,'#737f92','#324864',1.6)
          oval(33,26,3,3,'#f2f9fc');line(33,26,33,32,'#f2f9fc',2)
        }
      })
      el('span',b,unlocked?labels[k]:name(k))
      b.ariaLabel=unlocked?labels[k]:T('Unlock at ','在這裏解鎖 · ')+name(k)
      return b
    })
    function refresh(){
      picture.replaceChildren()
      art(picture,330,125,()=>VillageTrail.preserveSeed(()=>sample(i,drawings[i])))
      const pattern=labels[drawings[i]]
      title.replaceChildren()
      el('strong',title,name(i))
      el('span',title,pattern+' · '+(available.indexOf(i)+1)+'/'+available.length)
      main.dataset.place=ids[i]
      main.dataset.style=String(drawings[i])
      picture.ariaLabel=name(i)+' · '+pattern+(window.VillageStudy?.earned(i)?T(' · Practice ribbon',' · 練習獎章'):'')
      buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===drawings[i])))
    }
    done=()=>{
      if(origin==='map'){dlg.close();paint()}
      else if(origin==='feast'){VillageNight.feast(data);$('[data-gift="'+i+'"]')?.focus()}
      else {VillageNight.show(current);$('#lightStyle')?.focus({preventScroll:true})}
    }
    const lower=el('div',controls);lower.className='lampLower'
    const heart=button('♥ '+labels[6],()=>{drawings[i]=6;refresh()},lower)
    heart.id='lampHeart'
    buttons.push(heart)
    const saveAll=button(T('Hang my lanterns','掛上花燈'),()=>{
      if(!main.isConnected||data!==peek()||yearAtOpen!==year)return
      data.patterns=drawings.slice()
      if(!VillageNight.keep()){
        cue.textContent=VillageNight.warning()
        cue.setAttribute('role','alert')
        return
      }
      leave()
    },lower)
    saveAll.id='lampSave'
    refresh()
    const h=$('#villageTitle')
    h.tabIndex=-1;h.focus({preventScroll:true})
    dlg.scrollTop=0
  }
  function leave(){
    const cb=done;done=null
    if(cb)cb()
    else dlg.close()
  }
  function tap(x,y){
    if(!peek()||dlg.open||hyp(P.x-x,P.y-46-y)<56)return false
    const data=peek()
    for(let j=0;j<6;j++){
      if(!own(data,j))continue
      const [a,b]=anchor(j)
      if(hyp(x-a,y-b)<Math.max(25,21/scale)){
        open(j,'map');return true
      }
    }
    return false
  }
  function entry(line,tally,data,lamp,getSelected){
    if(!earned())return
    const b=button('',()=>{
      const id=getSelected()
      const picked=own(data,id)?id:own(data,lamp)?lamp:ids.findIndex((s,k)=>own(data,k))
      open(picked,'board',id)
    },line)
    tally.replaceWith(b)
    el('b',b,tally.textContent)
    el('small',b,T('Decorate','換圖案')+' ›')
    b.id='lightStyle'
    b.ariaLabel=tally.ariaLabel+' · '+T('Decorate lanterns','裝飾花燈')
  }
  return {street,show,own,spot,anchor,open,leave,tap,entry}
})()
