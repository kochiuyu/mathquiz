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
  function friends(card){
    if(!closet?.available||!jobs[year-1]?.length)return
    const toggle=button('',()=>show(list.hidden),card)
    toggle.id='meetFriends'
    const list=el('div',card)
    list.id='friendChoices'
    list.hidden=true
    toggle.setAttribute('aria-controls',list.id)
    function show(open){
      toggle.setAttribute('aria-expanded',String(open))
      toggle.textContent='🐾 '+T('Meet friends','找朋友')+' · 10 '+(open?'▴':'▾')
      list.hidden=!open
      if(!open)return
      if(!list.childElementCount)residents.slice(0,10).forEach((r,i)=>{
        const b=button('',()=>{jumpTo(i);meet(i)},list)
        b.dataset.friend=i
        const line=greet9(i)
        b.ariaLabel=[T('Meet ','找')+nameOf(i),placeName(i),line].join(' · ')
        preserveSeed(()=>art(b,76,84,()=>at(38,78,.68,()=>bear(0,0,0,1,false,i))))
        const words=el('span',b)
        el('strong',words,nameOf(i))
        el('small',words,placeName(i))
        el('span',b,line).className='friendHello'
      })
      toggle.scrollIntoView({block:'start'})
    }
    show(false)
  }
  // A single shipment travels from the nursery to two reading gardens.
  function storybook(record,route){
    const school=record.water.first===1
    const spot=school?'school':'library'
    head11(T('Owl’s bookmark','貓頭鷹的書籤'))
    route?.attach()
    const page=el('section',panel);page.className='readingGarden'
    page.id='owlStory'
    preserveSeed(()=>art(page,310,122,()=>{
      rect(0,0,310,122,16,grad(0,122,'#acdff9','#fff1be'))
      oval(263,25,16,16,'#ffdb77')
      oval(154,116,205,44,'#a7da82')
      at(199,96,1.19,()=>VillageAtlas.drawSpot(spot))
      at(65,106,.9,()=>bear(0,0,0,1,false,1))
      path('M34 78Q50 75 65 83Q80 75 96 78L96 98Q79 96 65 104Q47 96 34 98Z','#fffadd','#714427',2)
      line(65,83,65,103,'#714427',2)
      for(let j=0;j<3;j++){
        line(40,83+j*5,59,87+j*5,'#ad8864',1.5)
        line(71,87+j*5,90,83+j*5,'#ad8864',1.5)
      }
      path('M80 80l7 -1v18l-3 -3 -4 4Z',record.flower?'#ca386b':'#eea324')
    }))
    el('strong',page,school?T('The smallest bell','最小的鐘'):T('The missing page','不見了的一頁'))
    el('p',page,school?T('The school bell rang. A tiny bell rang back. Owl bent down to listen. A raindrop had tapped the edge of a flowerpot!','學校的鐘響了。另一個小鐘也響了一聲。貓頭鷹彎腰細聽，原來是一滴雨水敲在花盆邊上！'):T('A breeze stole the last page of Owl’s book. Rabbit found it under a flowerpot. On the back, a snail had drawn a silver road home.','一陣風吹走了貓頭鷹書裏的最後一頁。兔子在花盆下找到了它。紙背上，蝸牛畫了一條銀色的回家路。'))
    const go=button(school?T('Walk to school','步行到學校'):T('Walk to the library','步行到圖書館'),()=>VillageAtlas.walk(spot),page)
    go.id='owlWalk'
    button(T('Reading gardens','閱讀花園'),()=>{garden(route);primary($('#waterLink'))},page).id='owlGarden'
    button(route?.label||T('‹ Places','‹ 地點'),route?.back||(()=>{mapList();primary($('#owlBookmark'))}),page).id='owlBack'
    primary(go)
  }
  function garden(route,watering=false){
    if(!route?.attach)route=null
    const title=T('Reading gardens','閱讀花園')
    head11(title)
    route?.attach()
    const book=state.gardens180??={}
    const data=book[year]??={step:0,miss:0}
    const [a,b,taken,boxes,share]=[[3,3,2,2],[14,10,9,3],[4,6,6,3],[6,8,12,6,'¼'],[9,8,27,5,'⅜'],[12,10,42,6,'35%']][year-1]
    const total=year<3?a+b:a*b,left=total-taken
    const k=data.step
    const box=el('section',panel);box.className='readingGarden'
    const picture=()=>{
      box.querySelector('canvas')?.remove()
      const c=art(box,310,106,()=>{
        rect(0,0,310,106,15,grad(0,106,'#bce9fa','#fff4c9'))
        oval(155,112,224,52,'#9fd580')
        for(const [j,id] of ['farm','library','school'].entries()){
          const x=52+j*103
          at(x,75,.75,()=>VillageAtlas.drawSpot(id))
          if(j<2)path('M'+(x+40)+' 43h18l-5 -5m5 5l-5 5',null,'#226855',3)
          if(j===k)oval(x,94,14,4,'#127365')
          if(data.flower!=null&&((j===0&&k<2)||(j>0&&k>j))){
            const xx=x-26
            rect(x-39,69,78,30,11,'#fffbe6','#377761',2)
            rect(xx-6,85,12,10,3,'#c56438','#813f26',1)
            line(xx,86,xx,78,'#33714c',2)
            for(let n=0;n<6;n++)oval(xx+4*Math.cos(n*Math.PI/3),78+4*Math.sin(n*Math.PI/3),3,3,data.flower?'#df528c':'#ffbf1a')
            oval(xx,78,3,3,'#723e21')
            g.save()
            g.font='bold 19px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#124e42'
            g.fillText('× '+[k?total:'?',taken,left][j],x+8,84)
            g.restore()
          }
        }
      })
      c.removeAttribute('aria-hidden');c.setAttribute('role','img')
      c.setAttribute('aria-label',[
        T('Nursery → Library → School','花圃 → 圖書館 → 學校'),
        T('Nursery','花圃')+' × '+total,
        T('Library','圖書館')+' × '+taken,
        T('Library','圖書館')+' × '+taken+' · '+T('School','學校')+' × '+left
      ][k])
      box.prepend(c)
    }
    preserveSeed(picture)
    const back=route?.back||(()=>{mapList();primary($('#gardenLink'))})
    const add=(id,label,act,parent=box)=>{const b=button(label,act,parent);b.id=id;return b}
    if(data.flower==null){
      el('p',box,T('Owl wants a place to read outdoors. Pick flowers for the library and school.','貓頭鷹想在戶外看書。為圖書館和學校挑選花朵吧！'))
      const row=el('div',box)
      for(let j=0;j<2;j++)add('flower'+j,j?T('🌸 Pink','🌸 粉紅色'):T('🌼 Gold','🌼 金黃色'),()=>{data.flower=j;save();garden(route)},row)
      primary($('#flower0'))
    }else if(k===3){
      el('strong',box,T('Both gardens are blooming!','兩個花園都開花了！'))
      el('p',box,T('Owl opens a book among '+taken+' pots at the library. The school has '+left+' pots.','貓頭鷹在圖書館的 '+taken+' 盆花旁打開書本。學校有 '+left+' 盆花。'))
      el('b',box,taken+' + '+left+' = '+total)
      const show=add('countPots','',()=>display(beds.hidden))
      const beds=el('section',box)
      beds.id='flowerBeds'
      show.setAttribute('aria-controls',beds.id)
      function display(open){
        beds.hidden=!open
        show.setAttribute('aria-expanded',String(open))
        show.textContent=open?T('Hide flower beds','收起花圃圖'):T('Count the flowers','數數花朵')
        if(!open||beds.childElementCount)return
        for(const [name,count] of [[T('Library','圖書館'),taken],[T('School','學校'),left]]){
          el('strong',beds,name+' · '+count)
          const bed=el('div',beds)
          bed.setAttribute('aria-hidden','true')
          bed.style.color=data.flower?'#c83372':'#ad5a06'
          let row
          for(let i=0;i<count;i++){
            if(i%10===0)row=el('div',bed)
            el('span',row,'✿')
          }
        }
      }
      display(false)
      const water=data.water??={done:0,miss:0}
      const names=[T('Library','圖書館'),T('School','學校')]
      const counts=[taken,left]
      const plan=i=>{
        const n=counts[i],unit=year<4?T('cups','杯'):year===4?'mL':'L'
        const amount=[1,2,3,125,0.25,150][year-1]
        const value=year===1?n-1:year===6?n*amount/1000:n*amount
        const expression=year===1?n+' − 1':n+' × '+amount+(year===6?' ÷ 1000':'')
        return {n,amount,unit,value,expression}
      }
      const launch=add('waterLink','💧 '+T('Water the gardens','為花園澆水')+' · '+water.done+'/2',waterPage)
      if(route&&watering){waterPage();return}
      function waterPage(){
        head11(T('Water the gardens','為花園澆水'))
        route?.attach()
        const page=el('section',panel);page.className='readingGarden waterRoute'
        const action=(id,label,fn)=>add(id,label,fn,page)
        const step=water.done
        const stops=el('div',page)
        for(const [i,id] of ['library','school'].entries()){
          const card=el('section',stops)
          preserveSeed(()=>art(card,126,76,()=>{
            rect(0,0,126,76,12,grad(0,76,'#c6e8ff','#e5f4c4'))
            at(63,67,.8,()=>VillageAtlas.drawSpot(id))
          }))
          const wet=step===2||(step===1&&water.first===i)
          card.className=wet?'watered':''
          el('strong',card,names[i])
          el('small',card,wet?'💧 ✓ '+plan(i).value+' '+plan(i).unit:(data.flower?'🌸':'🌼')+' × '+counts[i])
        }
        let focus
        if(step===2){
          const ribbon=el('div',page)
          ribbon.className='owlPrize'
          el('span',ribbon,data.flower?'🌸':'🌼')
          el('strong',ribbon,T('Owl’s bookmark · Places','貓頭鷹的書籤 · 地點'))
          el('small',ribbon,T('Your flowers now decorate both buildings in the village guide.','村莊指南裏的圖書館和學校都添上了你種的花。'))
          el('strong',page,T('Both gardens are watered!','兩個花園都澆好水了！'))
          el('p',page,T('Owl reads the first story at the '+names[water.first].toLowerCase()+'.','貓頭鷹先在'+names[water.first]+'讀第一個故事。'))
        }else if(water.first==null){
          el('p',page,T('Owl will read at the first garden you water. Where shall we start?','貓頭鷹會先在你澆水的花園讀故事。先去哪裏？'))
          names.forEach((name,i)=>{
            const btn=action('waterFirst'+i,name,()=>{water.first=i;save();waterPage()})
            if(!i)focus=btn
          })
        }else{
          const i=step?1-water.first:water.first
          const {n,amount,unit,value,expression}=plan(i)
          const dose=year<4?amount+T(' cups',' 杯'):amount+(year===5?' L':' mL')
          el('strong',page,(step+1)+'/2 · '+names[i])
          el('p',page,year===1?T('Give each of the '+n+' pots one cup. One pot is watered. How many more cups?','每盆花澆一杯水。共 '+n+' 盆，已澆了一盆，還要多少杯？'):T(n+' pots need '+dose+' each. How many '+unit+' in all?',n+' 盆花，每盆要 '+dose+' 水。共要多少 '+unit+'？'))
          const picks=el('div',page)
          const hint=action('waterHint',T('Show a hint','顯示提示'),guideWater)
          const note=el('aside',page);note.setAttribute('aria-live','polite')
          function guideWater(){
            hint.hidden=true
            const bars=el('section',page);bars.className='waterModel'
            page.insertBefore(bars,note)
            const split=year===1?1:Math.floor(n/2)
            const halves=el('div',bars)
            for(const size of [split,n-split]){
              const part=el('span',halves,year===1?(halves.childElementCount?'?':'✓'):size+' × '+amount)
              part.style.flexGrow=size
            }
            el('small',bars,(year===6?'1000 mL = 1 L · ':'')+expression+' = ?')
            primary(picks.firstChild)
          }
          const delta=[1,2,3,125,.25,.15][year-1]
          const options=[value+delta,value===1?0:value-delta]
          options.splice((year+i)%3,0,value)
          for(const x of options){
            const guess=+x.toFixed(2)
            const btn=add('pour'+picks.childElementCount,String(guess),()=>{
              if(step!==water.done)return
              const ok=guess===value
              note.textContent=VillageCoach.react(ok?(water.miss?2:1):0,buddy).message
              if(!ok){
                water.miss++;save()
                if(!hint.hidden)guideWater()
                el('b',note,guess+' '+(guess<value?T('is too little.','太少了。'):T('is too much.','太多了。')))
                return
              }
              water.done++;water.miss=0;save()
              picks.remove();hint.remove();page.querySelector('.waterModel')?.remove()
              el('b',note,expression+' = '+value+' '+unit)
              primary(action('waterNext',step?T('See both gardens','看看兩個花園'):names[1-i]+' ›',waterPage))
            },picks)
            if(!focus)focus=btn
          }
          if(water.miss)guideWater()
        }
        if(step===2)focus=action('readNow',T('Read Owl’s story','讀貓頭鷹的故事')+' ›',()=>storybook(data,route))
        const back=action('waterBack',T('‹ Reading gardens','‹ 閱讀花園'),()=>{garden(route);primary($('#waterLink'))})
        primary(focus||back)
        if(step===2)focus.scrollIntoView({block:"nearest"})
      }
    }else{
      const rows=year<3
      const ans=[total,left,year===1?left+taken:left/boxes][k]
      const eq=[a+(rows?' + ':' × ')+b,total+' − '+taken,year===1?left+' + '+taken:left+' ÷ '+boxes][k]
      const part=share||String(taken)
      const questions=[
        rows?T('Rabbit packs '+a+' pots and finds '+b+' more. How many pots in all?','兔子裝好 '+a+' 盆花，又找到 '+b+' 盆。共有多少盆？'):T('Rabbit fills '+a+' trays with '+b+' pots each. How many pots in all?','兔子裝滿 '+a+' 盤花，每盤 '+b+' 盆。共有多少盆？'),
        T('The library takes '+(share?part+' of the '+total+' pots':taken+' of the '+total+' pots')+'. How many are left for school?','共有 '+total+' 盆花，圖書館取了'+(share?'全部的 '+part:' '+taken+' 盆')+'。還有多少盆給學校？'),
        year===1?T('School gets '+left+' pots. With the '+taken+' at the library, how many did we deliver?','學校收到 '+left+' 盆，加上圖書館的 '+taken+' 盆，共送了多少盆？'):T('Share '+left+' pots equally among '+boxes+' school windows. How many pots per window?','把 '+left+' 盆花平均分放在學校的 '+boxes+' 個窗台，每個窗台有多少盆？')
      ]
      el('strong',box,(k+1)+'/3 · '+[T('Nursery','花圃'),T('Library','圖書館'),T('School','學校')][k])
      el('p',box,questions[k])
      const picks=el('div',box)
      const hint=add('gardenHint',T('Show a hint','顯示提示'),guide)
      const note=el('aside',box);note.setAttribute('aria-live','polite')
      function guide(){
        if(document.activeElement===hint)primary(picks.firstChild)
        hint.hidden=true
        const groups=k===0?(rows?2:a):k===1?2:year===1?2:boxes
        const bar=el('div',box);bar.className='potGroups'
        box.insertBefore(bar,note)
        for(let j=0;j<groups;j++){
          const piece=el('span',bar,k===0?(rows?[a,b][j]:b):k===1?(j?'?':taken):year===1?[left,taken][j]:'?')
          if(k===1)piece.style.flexGrow=j?left:taken
        }
        el('small',bar,k===1&&share?total+' × '+share+' = '+taken+'   ·   '+eq+' = ?':eq+' = ?')
      }
      function choose(n){
        if(data.step!==k)return
        const ok=n===ans
        const response=VillageCoach.react(ok?(data.miss?2:1):0,buddy)
        note.textContent=response.message
        if(!ok){
          data.miss++;data.guess=n;save()
          if(!hint.hidden)guide()
          el('span',note,' '+n+' '+(n<ans?T('is too small.','太小了。'):T('is too big.','太大了。')))
          checkGuess()
          return
        }
        data.step++;data.miss=0;delete data.guess;save()
        picks.remove();hint.remove();box.querySelector('.potGroups')?.remove()
        el('b',note,eq+' = '+ans)
        primary(add('gardenNext',[T('Deliver to library','送到圖書館'),T('Go to school','前往學校'),T('See both gardens','看看兩個花園')][k]+' ›',()=>garden(route)))
      }
      const alternatives=[
        [[5,7],[14,20],[10,20],[14,42],[17,63],[22,110]],
        [[2,5],[9,16],[6,12],[12,24],[27,54],[42,85]],
        [[4,5],[3,6],[3,9],[5,12],[8,10],[12,18]]
      ]
      const options=alternatives[k][year-1]
      options.splice((year+2*k)%3,0,ans)
      for(const n of options)add('pots'+n,String(n),()=>choose(n),picks)
      function checkGuess(){
        const n=data.guess
        if(data.miss<2||!options.includes(n)||n===ans)return
        const compare=(v,target)=>v+(v<target?' < ':' > ')+target
        let why
        if(k===1){
          why=T('Add the library pots back.','把圖書館的花盆加回去。')+' '+n+' + '+taken+' = '+compare(n+taken,total)
        }else if(k===2&&year>1){
          why=T('Check all the windows.','算算所有窗台的總數。')+' '+boxes+' × '+n+' = '+compare(boxes*n,left)
        }else if(k===0&&!rows){
          const part=Math.floor(a/2)
          why=T('Split the trays into two sets.','把托盤分成兩組。')+' '+part+' × '+b+' = '+part*b+' · '+(a-part)+' × '+b+' = '+(a-part)*b+' · '+part*b+' + '+(a-part)*b+' = ?'
        }else{
          const first=k?left:a,second=k?taken:b
          why=T('Start at ','從 ')+first+T(' and count on.',' 開始順數。')+' '+Array.from({length:second},(_,i)=>first+i+1).join(' › ')
        }
        el('small',note,why).className='gardenCheck'
      }
      if(data.miss){guide();checkGuess()}
      primary(picks.firstChild)
    }
    const exit=add('gardenBack',route?.label||T('‹ Places','‹ 地點'),back)
    if(k===3){
      const next=$('#waterLink')||exit
      primary(next)
      next.scrollIntoView({block:'nearest'})
    }
  }
  function directory(saved){
    const card=el('section',panel);card.className='trailStops'
    const cap=el('div',card);cap.className='trailHeading'
    el('strong',cap,T('Honey Trail','蜂蜜小徑'))
    el('span',cap,'🍯 '+won.size+'/3')
    window.VillageAtlas?.link(card,cap)
    const story=button('🌱 '+T('Reading gardens','閱讀花園')+' · '+(state.gardens180?.[year]?.step||0)+'/3 ›',garden,card)
    story.id='gardenLink'
    const record=state.gardens180?.[year]
    if(record?.step===3&&record.water?.done===2){
      const mark=button('',()=>storybook(record),card)
      mark.id='owlBookmark'
      mark.className=record.flower?'rose':'gold'
      el('span',mark,record.flower?'🌸':'🌼').ariaHidden='true'
      const label=el('div',mark)
      el('strong',label,T('Owl’s bookmark','貓頭鷹的書籤'))
      el('small',label,T('First story · ','第一個故事 · ')+(record.water.first?T('School','學校'):T('Library','圖書館')))
      el('b',mark,'›')
    }else if(record?.step===3){
      story.textContent+=' 💧 '+(record.water?.done||0)+'/2'
    }
    friends(card)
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
  function reading(back,title,start){
    const route={back,label:'‹ '+title(),attach:()=>VillageHome.frame('activity188',back,title,false)}
    if(start===5){storybook(state.gardens180[year],route);return}
    garden(route,start>=3)
  }
  return {reading,welcome,directory,icons:{honey,apple,books},postcard,goalText,preserveSeed}
})()
