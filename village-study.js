// Connect a completed adventure puzzle to a practice set for the same pupil.
// Ribbons are a view of existing lesson credits, never a second reward balance.
window.VillageStudy=window.VillageLamps&&(()=>{
  'use strict'
  const related=[
    'difference partsback takeaway elapsedhours countsteps equalunits'.split(' '),
    'share equalgroups moneychange finishingtime sequence measuretools'.split(' '),
    'brackets divisionremainders mixedpriority finishtime productstories millimetre'.split(' '),
    'capacitydivision divisionmix linkedproblems equalpriority listlcm joinedarea'.split(' '),
    'sharefraction productstories decwhole decstories equalparts trianglearea'.split(' '),
    'percentamount originalamount percentdecrease finddistance shapeequation litrecube'.split(' ')
  ]
  const entries=new Map()
  function match(i){
    if(!Number.isInteger(i)||i<0||i>5)return null
    const id=(year>1?'p'+year+'-':'')+related[year-1][i]
    if(!entries.has(id))entries.set(id,jobs[year-1].find(j=>j.id===id))
    return entries.get(id)
  }
  const earned=i=>{const j=match(i);return !!j&&finished(j)}
  const back=({night},ok=false)=>(ok?'✓ ':'‹ ')+(night?T('Lanterns','花燈'):T('Honey Trail','蜜糖小徑'))
  function badge(x,y,size,full){
    at(x,y,size,()=>{
      const edge=full?'#7f4418':'#48606a'
      const face=full?'#ffcc4b':'#f1f7f6',shadow=full?'#ba6030':'#6f8791'
      const cloth=full?'#d14c51':'#abd6cd'
      path('M-9 1L-13 16L-7 14L-4 18L1 4Z',cloth,edge,1.4)
      path('M9 1L13 16L7 14L4 18L-1 4Z',cloth,edge,1.4)
      oval(0,1,12,12,shadow,edge,1.6)
      oval(0,-1,12,12,face,edge,1.4)
      oval(0,-1,9,9,full?'#ffea97':'#fff',full?'#ca762c':'#96b0b1',1.1)
      star(0,-1,8,full?'#943d17':'#457773')
      if(full)star(0,-1,5.1,'#ffae22')
    })
  }
  function mark(b,i){
    if(!earned(i))return
    const holder=el('span',b)
    holder.className='studySeal';holder.ariaHidden='true'
    art(holder,34,36,()=>badge(17,15,1,true))
    b.ariaLabel+=' · '+T('Practice ribbon','練習獎章')
  }
  function offer(spec,done){
    const night=spec.index===-4,index=night?spec.stop:spec.index
    if(!night&&(!Number.isInteger(index)||index<0||index>2))return
    const j=night?match(index):jobs[year-1].find(j=>j.id===spec.card.lesson&&j.topic===spec.card.path)
    if(!j||offline||!closet||navigator.onLine===false)return
    const complete=finished(j)
    const btn=button('',()=>{
      if(!dlg.open||!btn.isConnected||activeJob||j.year!==year)return
      if(!navigator.onLine){btn.hidden=true;return}
      const target={index,night,year}
      // Leave the player's current long-term school quest intact.
      openMission(j,'easy',target)
    },dlg)
    btn.id='studyLink'
    done.after(btn)
    btn.dataset.coach='practice';btn.dataset.lesson=j.id
    btn.classList.toggle('hasRibbon',complete)
    const pin=el('span',btn)
    pin.ariaHidden='true'
    art(pin,40,40,()=>badge(20,17,1.1,complete))
    const info=el('span',btn)
    const title=complete?T('Ribbon earned · Practise again','已得獎章 · 再練習'):
       T('Practise for a ribbon','練習得獎章')
    el('strong',info,title)
    el('small',info,j.title[+zh])
    el('span',btn,'›').ariaHidden='true'
    btn.ariaLabel=[title,grade(),j.title[+zh],T('Easy','初級')].join(' · ')
  }
  // Keep keyboard focus in the practice screen. Preserve any earlier inert state.
  let rest=[]
  function enter(j){
    rest=Array.from(document.body.children).filter(e=>e!==trip&&!e.inert&&!['STYLE','SCRIPT','LINK'].includes(e.tagName))
    rest.forEach(e=>e.inert=true)
    trip.dataset.trail='practice'
    const label=$('#tripTitle')
    label.setAttribute('role','status')
    if(j.year===2){
      const clue=el('small',label,T('Finish with “Next set”.','完成時按「下一組」。'))
      clue.id='studyFinish'
    }
  }
  function resume(target,j,solved){
    rest.forEach(e=>e.inert=false)
    rest=[]
    delete trip.dataset.trail
    $('#tripTitle').removeAttribute('role')
    $('#studyFinish')?.remove()
    if(target.year!==year||j.year!==year)return mapList()
    if(target.night)VillageNight.play(VillageJobs.ids[target.index])
    else openCard(target.index)
    const b=$('#studyLink')
    if(!b)return
    if(solved){
      const fresh=T('Practice complete!','完成練習！')
      const message=target.night?
        T('A gold ribbon for your lantern!','花燈掛上金色獎章了！'):
        T('You earned a practice ribbon!','你獲得了練習獎章！')
      b.querySelector('strong').textContent=message
      b.ariaLabel=[fresh,message,T('Practise again','再練習'),j.title[+zh]].join(' · ')
      b.querySelector('small').textContent=T('Practise again · ','再練習 · ')+j.title[+zh]
      b.classList.add('freshRibbon')
      celebrate=1.65
    }
    // Return to the same solved puzzle even if the lesson is left halfway.
    b.focus({preventScroll:true})
    b.scrollIntoView({block:'nearest',behavior:'instant'})
  }
  return {match,earned,back,badge,mark,offer,enter,resume}
})()
