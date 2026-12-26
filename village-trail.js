// Honey Trail extensions. All state, localisation and illustration helpers belong to adventure.html.
window.VillageTrail=(()=>{
  'use strict'
  function primary(node) {
    if(node&&dlg.open)node.focus({preventScroll:true})
  }
  function welcome(box){
    const link=box.querySelector('#walkVillage, #explore44')
    if(link){
      const label=won.size===3?T('Picnic ready','可以野餐了'):T('Honey Trail','蜂蜜小徑')+' · '+won.size+'/3'
      const hint=link.querySelector('small')
      if(link.id==='explore44'&&hint)hint.textContent=label
      else if(won.size>0){
        const sub=el('span',link,'🍯 '+won.size+'/3')
        sub.className='trailResume'
        sub.setAttribute('aria-label',label)
      }
      window.VillagePause?.label(link)
    }
    window.VillageNight?.welcome(box)
    // The modal's first DOM control is Home, which navigates out of the game.
    const main=box.querySelector('.river122, #continue44')
    if(main&&main.offsetTop+main.offsetHeight<dlg.clientHeight+16)primary(main)
    else {const heading=$('#villageTitle');heading.tabIndex=-1;primary(heading)}
  }
  function preserveSeed(draw){
    const old=seed
    try{seed=4521;draw()}finally{seed=old}
  }
  function honey(){
    const ink='#693f27'
    oval(1,16,15,3,'#4e39194a')
    path('M-10 -9 Q-15 -4 -14 8 Q-13 16 0 16 Q14 16 14 8 Q16 -4 10 -9Z',grad(-9,24,'#fffcbf','#ffb12a','#e17918'),ink,1.8)
    rect(-13,-15,26,7,2.8,grad(-15,7,'#ff9a67','#ac3729'),ink,1.7)
    path('M-12 -9H12Q11 -2 8 -6Q6 -9 6 -3C6 0 2 1 1 -5Q-1 -9 -5 -6Q-10 -3 -12 -9Z','#ffde57',ink,1.2)
    oval(0,6,9,6,'#fff5ca','#a95b11',1)
    star(0,6,5,'#c56519')
    line(-11,1,-11,5,'#fffbb9',1.8)
  }
  function books(){
    for(let [x,y,c] of [[0,9,'#da4b2a'],[-3,1,'#208477'],[1,-7,'#2683af']]){
      rect(x-14,y-4,29,9,3,c,'#512f2a',1.6)
      rect(x-10,y-2,24,5,1.6,'#fff0bc')
      line(x-6,y,x+9,y,'#d6a66c',.8)
    }
    path('M4 -8H8V-1L6 -3L4 -1Z','#e02f23')
    path('M-7 -11L4 -19L17 -19L15 -10Z','#fff2c7','#583942',1.5)
    line(3,-15,10,-15,'#c57941',1)
  }
  function apple(){
    const ink='#693c27'
    oval(0,16,12,3,'#48231345')
    path('M0 -8C-13 -18 -21 0 -10 13Q-6 18 0 15Q9 19 13 5C17 -6 9 -15 0 -8Z',grad(-10,26,'#ff9661','#e93422','#a52428'),ink,1.9)
    path('M0 -7Q1 -14 -4 -18',null,ink,3)
    path('M1 -11Q5 -21 14 -17Q12 -9 1 -11Z','#85c849','#35592c',1.4)
    oval(-7,-1,2,4,'#ffe2be',null,0,.44)
  }
  function landscape(i){
    rect(0,0,108,76,0,grad(0,64,...[['#f4bf78','#ffedbb'],['#83d4ee','#ebfaf4'],['#9ddbc6','#fff7a1']][i]))
    oval(85,14,8,8,'#fff7ca')
    for(let x of [11,19,26])oval(x,14-(x===19?3:0),7,4,'#fff9ea')
    oval(15,62,55,32,'#82b970');oval(105,67,62,33,'#65a574')
    oval(53,83,88,40,grad(44,35,'#b9dc72','#85ba4f'))
    path('M40 56H51L84 80H20Z','#ffdb95')
    at(3,57,.3,()=>tree(i===0?2:0));at(101,54,.34,()=>tree(i===2?0:1))
  }
  function postcard(i){
    preserveSeed(()=>{
      landscape(i)
      oval(46,61,39,8,'#32441642')
      if(i===2){
        for(let x of [21,66]){
          at(x,58,.46,()=>tree(0))
          for(let [u,v] of [[-9,26],[7,31],[0,17]])at(x+u,v,.2,apple)
        }
        at(44,62,.31,window.VillageCraft?.appleStand||stall)
      }else at(45,59,.258,()=>front56(i===0?3:1))
      for(let j=0;j<5;j++)flower(6+j*5,68+(j*7%4),.75)
      at(87,54,1,()=>{
        oval(0,2,20,20,'#5935264a')
        oval(0,0,20,20,grad(-20,41,'white','#fff0ce'),'#ac7540',1.4)
        at(0,0,.89,[honey,books,apple][i])
      })
    })
  }
  function goalText(i){
    const en=[
      ['Count flowers','Lend out books','Count apple pairs'],
      ['Gather flowers','Lend out books','Pack baskets'],
      ['Fill flower boxes','Fill the shelves','Pack baskets'],
      ['Plant flower rows','Fill the shelves','Pack baskets'],
      ['Weigh the honey','Read part of a book','Pick a fraction'],
      ['Share the honey','Find the missing number','Grow the harvest']
    ]
    const cn=[
      ['數一數花朵','借出圖書','數一數蘋果對'],
      ['採集花朵','借出圖書','裝滿果籃'],
      ['裝好鮮花盒','分放圖書','裝滿果籃'],
      ['種下一行行花','分放圖書','裝滿果籃'],
      ['量蜂蜜的重量','讀一本書的幾分之一','按分數摘蘋果'],
      ['分送蜂蜜','找出未知數','增加收成']
    ]
    return T(en,cn)[year-1][i]
  }
  function directory(saved){
    const card=el('section',panel);card.className='trailStops'
    const cap=el('div',card);cap.className='trailHeading'
    el('strong',cap,T('Honey Trail','蜂蜜小徑'))
    el('span',cap,'🍯 '+won.size+'/3')
    window.VillageAtlas?.link(card,cap)
    let next
    for(const [i,p] of places.entries()){
      const done=won.has(i)
      const btn=button('',()=>{visit(i);openCard(i)},card)
      btn.className='trailStop '+(done?'collected':goal===i?'upNext':'')
      btn.dataset.stop=i
      art(btn,108,76,()=>postcard(i))
      const copy=el('span',btn)
      el('strong',copy,p.name[+zh])
      el('small',copy,goalText(i))
      const icon=el('b',btn,done?'✓':goal===i?'▶':'›')
      icon.ariaHidden='true'
      const status=done?T('Jar collected. Review','已收集蜂蜜。重溫'):goal===i?T('Play next','下一站'):T('Play','挑戰')
      btn.ariaLabel=[p.name[+zh],goalText(i),status].join(' · ')
      if(goal===i){next=btn;btn.setAttribute('aria-current','step')}
    }
    if(goal<0){
      next=button('🧺 '+T('Picnic time!','去野餐！'),()=>openCard(-2),card)
      next.className='trailFeast'
    }
    window.VillageNight?.link(card)
    primary(saved?panel.querySelector('.go'):next)
  }
  return {welcome,directory,icons:{honey,apple,books},postcard,goalText,preserveSeed}
})()
