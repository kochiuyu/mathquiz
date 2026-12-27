// The player can welcome any of the five dragons. Each has its own visit per year.
// Only the first response counts towards a stone. Every correct solution returns a light.
window.VillageMyth=(()=>{
  'use strict'
  const A=VillageMythArt
  const guests=[
    ['Water Dragon','水龍','Tide Stone','潮汐石','Tide','水','The tide swept the lanterns out to sea. Will you help me bring them home?','潮水把花燈沖到海上了。可以幫我把它們帶回家嗎？','The tide brings the last lantern ashore.','潮水把最後一盞花燈送回岸上了。'],
    ['Fire Dragon','火龍','Ember Stone','火焰石','Ember','火','The lanterns have gone out. Can we carry a spark from my mountain to each one?','花燈都熄滅了。一起從火山帶來火種，逐一點亮花燈吧！','Warm lights glow from the mountain to the square.','從山上到廣場，每一盞花燈都亮起來了。'],
    ['Forest Dragon','森龍','Grove Stone','翠林石','Grove','木','The lanterns are tangled in the vines. Help me light the forest path again.','花燈都被藤蔓纏住了。幫我照亮林間小徑吧！','The forest path glows between the trees.','林間小徑又亮起來了。'],
    ['Storm Dragon','雷龍','Thunder Stone','雷鳴石','Storm','雷','A gust has scattered our lanterns. Can we guide them back before the next storm?','大風吹散了花燈。我們在下一場風暴前把它們找回來吧！','Even the thunder has gone quiet to watch the lights.','雷聲也靜下來欣賞燈火。'],
    ['Ice Dragon','冰龍','Frost Stone','冰霜石','Frost','冰','Ice has trapped our lanterns. Lend me a hand to thaw them, one by one.','花燈都結冰了。幫我逐一把冰融化吧！','The ice melts. Ten lights shimmer in the water.','冰融化了。十盞花燈在水面閃爍。']
  ]
  const name=i=>guests[i][+zh],stone=i=>guests[i][2+(+zh)],short=i=>guests[i][4+(+zh)]
  const validId=i=>Number.isInteger(i)&&i>=0&&i<5
  const k=s=>key+'.myth187.'+s,qid=(i,y=year)=>k('p'+y+'.e'+i)
  const backup=new Map(),dirty=new Set()
  const get=id=>{
    if(!dirty.has(id))try{
      const raw=localStorage.getItem(id)
      if(raw===null)return null
      const row=JSON.parse(raw);backup.set(id,row)
      return row
    }catch{dirty.add(id)}
    return backup.get(id)||null
  }
  function put(id,value){
    backup.set(id,value)
    try{
      localStorage.setItem(id,JSON.stringify(value))
      dirty.delete(id)
      return true
    }catch{dirty.add(id);return false}
  }
  let visiting=-1,origin=null,source='',live=null
  const h=()=>VillageHome
  function visitor(){
    if(visiting<0){
      const val=get(k('visitor'))
      visiting=validId(val)?val:0
    }
    return visiting
  }
  const cards=row=>VillageMythMath.pack(row.seed,row.year,row.element,zh)
  function restored(i,y=year){
    const row=get(qid(i,y))
    if(row?.schema!==1||row.year!==y||row.element!==i||!Number.isInteger(row.seed)||row.seed<0||row.seed>4294967295||!Array.isArray(row.picks)||row.picks.length<1||row.picks.length>10)return null
    const deck=cards(row)
    for(const [j,turn] of row.picks.entries()){
      if(!Array.isArray(turn)||turn.length>4||new Set(turn).size!==turn.length||turn.some(v=>!deck[j].options.includes(v)))return null
      const right=turn.indexOf(deck[j].answer)
      if(right>=0&&right!==turn.length-1||right<0&&j+1<row.picks.length)return null
    }
    if(!Number.isInteger(row.best)||row.best<0||row.best>10)row.best=0
    return row
  }
  function stats(row,deck=cards(row)){
    const score=row.picks.filter((t,j)=>t[0]===deck[j].answer).length
    const lit=row.picks.filter((t,j)=>t.at(-1)===deck[j].answer).length
    return {score,lit,finished:lit===10,perfect:score===10,idx:row.picks.length-1}
  }
  function prize(i){
    const p=get(k('stone.'+i))
    return p&&p.element===i&&Number.isInteger(p.year)&&p.year>=1&&p.year<=6?p:null
  }
  function collect(row){
    const i=row.element
    const previous=prize(i)
    if(previous){
      if(dirty.has(k('stone.'+i)))put(k('stone.'+i),previous)
      return previous
    }
    const award={element:i,year:row.year,seed:row.seed}
    put(k('stone.'+i),award)
    return award
  }
  function collection(){
    return guests.map((_,i)=>{
      if(prize(i))return prize(i)
      // Recover an interrupted write between the last answer and the award.
      for(let y=1;y<=6;y++){
        const row=restored(i,y)
        if(row&&row.picks.length===10&&stats(row).perfect)return collect(row)
      }
      return null
    })
  }
  function summary(i){
    const row=restored(i)
    if(row){
      const s=stats(row)
      if(!s.finished)return T('Resume · ','繼續 · ')+name(i)+' '+(s.idx+1)+'/10'
    }
    return name(i)+' · '+T('10 questions','10 題')
  }
  function guard(row){
    if(!live||live!==row||row.year!==year||!dlg.open)return false
    const before=restored(row.element)
    if(before&&before.seed===row.seed&&JSON.stringify(before.picks)===JSON.stringify(row.picks))return true
    hall(row.element,origin,source,T('Your visit changed in another tab. Continue from the latest answer.','另一個分頁已更新進度，請從最新一題繼續。'))
    return false
  }
  function note(root,i){
    if(dirty.has(qid(i))||dirty.has(k('stone.'+i)))h().message(root,T('Saving is unavailable. Keep this page open to keep your progress.','未能儲存。請保持此頁開啟以保留進度。'))
  }
  function begin(i){
    const latest=restored(i)
    if(latest&&!stats(latest).finished){render(latest);return}
    if(latest&&stats(latest).perfect)collect(latest)
    let seed=Math.floor(Math.random()*4294967296)>>>0
    if(latest&&latest.seed===seed)seed=(seed+587)>>>0
    const row={schema:1,year,element:i,seed,picks:[[]],best:latest?.best||0}
    put(qid(i),row);render(row)
  }
  const lobby=()=>hall(visiting,origin,source)
  function goTreasure(i){
    // Returning to the gallery that sent us here must not stack another visit.
    const prev=origin,caption=source
    if(caption===h().treasure)return h().display(i)
    h().display(i,(choice=i)=>hall(choice,prev,caption),h().myth)
  }
  function switchLoc(root,fn){
    const b=button(T('中文','English'),()=>{
      zh=!zh;ui();fn()
    },root)
    b.className='vLocale187';b.setAttribute('lang',zh?'en':'zh-Hant');b.id='translate187'
    return b
  }
  function hall(i=visitor(),prev=null,caption='',msg=''){
    if(!validId(i))i=0
    if(i!==visitor()){visiting=i;put(k('visitor'),i)}
    origin=prev;source=caption;live=null
    const row=restored(i),s=row?stats(row):null,paused=row&&!s.finished
    const gems=collection()
    const root=h().page(h().myth()+' · '+grade(),'hall',prev,caption)
    const tabs=el('div',root);tabs.className='vDragons187';tabs.role='group'
    tabs.ariaLabel=T('Invite a dragon','邀請一條元素龍')
    for(let j=0;j<5;j++){
      const b=button('',()=>{hall(j,prev,caption);panel.querySelector('[data-dragon187="'+j+'"]').focus({preventScroll:true})},tabs,0,i===j)
      b.dataset.dragon187=j;b.ariaLabel=name(j)+(gems[j]?T(' · Stone earned',' · 已獲寶石'):'')
      b.style.setProperty('--guest',A.colours[j][0])
      art(b,62,49,()=>at(31,27,.315,()=>A.dragon(j)))
      el('span',b,(gems[j]?'✓ ':'')+T(['Water','Fire','Forest','Storm','Ice'][j],name(j)))
    }
    art(root,360,156,()=>A.scene(i,s?.lit||0,!!s?.finished)).className='vMural187'
    const cap=el('div',root);cap.className='vGreeting187'
    el('strong',cap,name(i))
    switchLoc(cap,lobby)
    el('p',root,guests[i][(s?.finished?8:6)+(+zh)])
    const promise=el('div',root);promise.className='vPromise187'
    art(promise,60,64,()=>at(30,32,.95,()=>A.stone(i)))
    const words=el('div',promise)
    el('strong',words,stone(i)+(gems[i]?T(' · In your collection',' · 已收藏'):''))
    el('p',words,T('Get 10/10 on your first answers to earn this stone. Retries light the lanterns but do not change your score.','10 題全部一次答對，即可贏得寶石。重試可點亮花燈，分數只計每題第一次作答。'))
    if(msg)h().message(root,msg)
    note(root,i)
    const start=button(paused?T('Continue at ','從第 ')+(s.idx+1)+T(' of 10',' 題繼續，共 10 題'):s?.finished?T('Try 10 new questions','再試 10 道新題目'):T('Accept the challenge','接受試煉'),()=>begin(i),root)
    start.id='accept187';start.className='vGo187'
    if(s?.finished){
      const view=button(T('Review last visit','重溫上次試煉')+' · '+s.score+'/10',()=>result(row),root)
      view.id='reviewVisit187'
    }
    const nav=el('div',root);nav.className='vGrid187'
    button(h().treasure(),()=>goTreasure(i),nav).id='treasureFrom187'
    button(T('Visit later','稍後再來'),()=>{if(!h().back())dlg.close()},nav).id='later187'
  }
  function render(row,feedback=null){
    const i=row.element,deck=cards(row),s=stats(row,deck)
    if(s.finished)return result(row,feedback)
    live=row
    const q=deck[s.idx],turn=row.picks[s.idx],last=turn.at(-1),ok=last===q.answer
    const root=h().page(name(i)+' · '+grade(),'quiz',lobby,h().myth())
    root.dataset.index=s.idx
    const band=el('div',root);band.className='vProgress187'
    el('strong',band,T('Question ','第 ')+(s.idx+1)+T(' / 10',' / 10 題'))
    el('span',band,T('First try ','一次答對 ')+s.score+'/10')
    switchLoc(band,()=>render(row))
    const stage=art(root,360,69,()=>{
      const [shade,base,,light,,ink]=A.colours[i]
      rect(0,0,360,69,0,grad(0,69,ink,shade,base))
      for(let x=0;x<11;x++)A.spark(60+26*x,56+x%3*4,.32,light)
      at(42,38,.4,()=>A.dragon(i,0,ok))
      for(let j=0;j<10;j++){
        let x=96+j*27,y=28+6*Math.sin(j*Math.PI/9)
        line(x,0,x,y,'#ffe097',1.6)
        at(x,y,.95,()=>A.lantern(j<s.lit))
        if(j===s.idx)path('M'+(x-5)+' 57l5 -5l5 5Z','#ffe17b')
      }
    })
    stage.className='vMural187';stage.ariaHidden='false';stage.role='img'
    stage.ariaLabel=s.lit+T(' of 10 lanterns lit',' / 10 盞花燈已亮起')
    const prompt=el('p',root,q.q)
    prompt.id='ask187';prompt.tabIndex=-1
    const box=el('div',root);box.className='vAnswers187';box.role='group';box.setAttribute('aria-labelledby','ask187')
    function choose(v){
      if(!root.isConnected||turn.includes(v)||ok||!guard(row))return
      turn.push(v)
      const st=stats(row,deck)
      if(st.finished)row.best=Math.max(row.best,st.score)
      put(qid(i),row)
      if(st.perfect)collect(row)
      render(row,VillageCoach.react(v===q.answer?(turn.length>1?2:1):0,buddy))
    }
    for(let v of q.options){
      const chosen=turn.includes(v)
      const b=button((chosen?v===q.answer?'✓ ':'✕ ':'')+q.show(v),()=>choose(v),box)
      b.dataset.choice187=v
      if(chosen)b.dataset.mark=v===q.answer?'yes':'no'
      b.disabled=chosen||ok
    }
    if(turn.length){
      const info=el('div',root);info.className='vHelp187 '+(ok?'vRight187':'vMiss187')
      info.role='status'
      const copy=el('div',info);copy.className='vComment187'
      const line1=ok?T('Lantern lit! ','花燈亮了！ ')+q.work+' = '+q.show(q.answer):
        T('Try again. ','再試一次。')+q.hint
      VillageCoach.showBuddy(copy,feedback,line1)
      if(!ok){
        diagram(info,q)
        const hint=button(T('Show the steps','看看步驟'),()=>{
          hint.replaceWith(el('p',document.createDocumentFragment(),q.work+' = '+q.show(q.answer)))
          box.querySelector('button:enabled')?.focus({preventScroll:true})
        },info)
        hint.id='steps187'
      }else{
        const next=button(T('Next question →','下一題 →'),()=>{
          if(!root.isConnected||!guard(row))return
          row.picks.push([]);put(qid(i),row);render(row)
        },root)
        next.id='next187';next.className='vGo187'
        next.focus({preventScroll:true})
      }
    }
    note(root,i)
    button(T('Pause & return','暫停並返回'),lobby,root).id='pause187'
    if(!turn.length)prompt.focus({preventScroll:true})
    else if(!ok)box.querySelector('button:enabled')?.focus({preventScroll:true})
    // On short screens, keep the choices and advice in view as feedback appears.
    if(turn.length)root.querySelector(ok?'#next187':'.vHelp187').scrollIntoView({block:'nearest'})
  }
  function result(row,feedback){
    live=row
    const s=stats(row),i=row.element,deck=cards(row)
    const win=s.perfect?collect(row):prize(i)
    const fresh=feedback&&s.perfect&&win.seed===row.seed&&win.year===year
    const root=h().page(T('Ten lights restored','十盞花燈亮起了'),'finish',lobby,h().myth())
    const pic=art(root,360,156,()=>A.scene(i,10,true));pic.className='vMural187'
    const score=el('div',root);score.className='vGreeting187'
    el('strong',score,T('First try ','一次答對 ')+s.score+'/10').id='score187'
    el('span',score,T('Best · ','最佳 · ')+Math.max(row.best,s.score)+'/10')
    const story=el('div',root);story.className='vPromise187'
    art(story,72,84,()=>{
      if(s.perfect){
        oval(36,42,34,39,A.colours[i][3])
        at(36,42,1.2,()=>A.stone(i));A.spark(62,19,.85)
      }else at(36,73,.68,()=>bear(0,0,0,1,true,buddy))
    })
    const copy=el('div',story)
    el('strong',copy,s.perfect?stone(i)+(fresh?T(' earned!','到手了！'):T(' · Already displayed',' · 已在寶藏室')):T('All ten lanterns shine!','十盞花燈都亮了！'))
    el('p',copy,s.perfect?guests[i][8+(+zh)]:win?T('Your stone is safe. Try a fresh set to beat your score.','寶石仍在。再挑戰新題目，刷新紀錄吧！'):T('You solved every question. For the stone, get all ten right the first time in a new round.','你已完成所有題目。再試新一輪，10 題都一次答對便可獲得寶石。'))
    if(feedback&&s.perfect&&lively())story.classList.add('vShine187')
    note(root,i)
    const primary=button(s.perfect?T('See my stone at home','回家看看寶石'):T('Try 10 new questions','再試 10 道新題目'),()=>{
      if(!root.isConnected)return
      if(s.perfect)goTreasure(i)
      else if(guard(row))begin(i)
    },root)
    primary.id='result187';primary.className='vGo187'
    const again=el('div',root);again.className='vGrid187'
    if(s.perfect)button(T('Play again','再玩一次'),()=>{if(root.isConnected&&guard(row))begin(i)},again).id='again187'
    else button(h().treasure(),()=>goTreasure(i),again).id='treasureFrom187'
    button(T('Other dragons','其他元素龍'),lobby,again).id='others187'
    const review=el('details',root);review.className='vReview187';review.open=!s.perfect
    el('summary',review,T('Review answers','重溫答案')+' · '+T((10-s.score)+' with help','重試了 '+(10-s.score)+' 題'))
    for(let j=0;j<deck.length;j++){
      const q=deck[j],first=row.picks[j][0],hit=first===q.answer
      const item=el('div',review);item.dataset.first187=hit?'yes':'no'
      el('strong',item,(hit?'✓ ':'↻ ')+(j+1)+'. '+q.q)
      if(!hit)el('p',item,T('First answer · ','第一次作答 · ')+q.show(first))
      el('p',item,q.work+' = '+q.show(q.answer))
      if(!hit)el('small',item,q.hint)
    }
    dlg.scrollTop=0
  }
  function diagram(box,q){
    if(!q.pic)return
    const [mode,a,b,c]=q.pic,ink='#24465c',blue='#328a9c',orange='#f3ac48',pale='#fff8e2'
    const number=(n,x,y,width=104,size=16,col=ink)=>{
      g.textAlign='center';g.textBaseline='middle';g.font='800 '+size+'px system-ui'
      g.fillStyle=col;g.fillText(String(n),x,y,width)
    }
    const pic=art(box,320,91,()=>{
      rect(0,0,320,91,13,pale)
      if((mode==='parts'||mode==='take')&&(mode==='take'?a:a+b)<=20){
        const total=mode==='take'?a:a+b
        for(let j=0;j<total;j++){
          const x=32+j%10*28,y=25+Math.floor(j/10)*42
          at(x,y,.85,()=>A.lantern(mode==='take'?j<a-b:j<a))
          if(mode==='take'&&j>=a-b){
            line(x-9,y-10,x+9,y+10,'#9b3722',3);line(x-9,y+10,x+9,y-10,'#9b3722',3)
          }
        }
      }else if(mode==='parts'||mode==='take'){
        const total=mode==='take'?a:a+b,share=mode==='take'?a-b:a,w=280*share/total
        rect(20,36,280,28,5,orange,ink,1.5)
        rect(20,36,w,28,4,blue,ink,1.5)
        line(20,24,300,24,ink,1.8)
        for(let x of [20,300])line(x,20,x,28,ink,1.8)
        number(mode==='take'?a:'?',160,13)
        number(mode==='take'?'?':a,Math.max(33,20+w/2),77)
        number(b,Math.min(287,20+(280+w)/2),77)
      }else if(mode==='groups'||mode==='left'){
        if(a<=9&&b<=9&&Number.isInteger(b)&&mode==='groups'){
          for(let j=0;j<a;j++){
            const x=160+(j-(a-1)/2)*32
            rect(x-14,13,28,62,7,'#e5f2eb',blue,1.7)
            for(let v=0;v<b;v++)oval(x-5+v%2*10,23+Math.floor(v/2)*10.5,3.6,3.6,orange,'#894b1e',1)
          }
        }else{
          const rem=mode==='left',count=rem?a+1:a,shown=Math.min(count,5),partial=count>shown
          const step=300/shown
          for(let j=0;j<shown;j++){
            const x=10+step*(j+.5),last=j===shown-1,tail=last&&rem
            if(partial&&j===shown-2){number('…',x,32,36,23);continue}
            rect(x-26,17,52,39,8,tail?'#ffe39f':'#d9f2e7',tail?'#aa5c26':blue,2)
            number(tail?c:b,x,36,44)
          }
          number(rem?T(a+' full boxes + a part box',a+' 箱滿了，再加一箱'):T(a+' equal groups','共 '+a+' 組'),160,73,300,15)
        }
      }else if(mode==='ratio'||mode==='missing'){
        const first=q.unit==='red'?'#e87963':q.unit==='flag'&&q.work.includes(' ÷ ')&&!q.work.includes('(')?'#5b9eda':orange
        const rest=first===orange?blue:'#fae5ba'
        for(let j=0;j<a;j++)rect(15+j*290/a,31,290/a-2,28,3,j<b?first:rest,ink,1.3)
        if(mode==='missing'){
          number('?',160,15)
          number(c,15+290*(b+(a-b)/2)/a,75)
        }else{
          number(c,160,15);number(b+'/'+a,15+145*b/a,75,60)
        }
      }else if(mode==='avg'){
        const mx=Math.max(a,b,c)
        ;[a,b,c].forEach((n,j)=>{
          const y=78-51*n/mx
          rect(66+j*68,y,48,78-y,6,j===1?orange:blue)
          number(n,90+j*68,y-11)
        })
        line(43,78,278,78,ink,2)
      }else if(mode==='pct'){
        rect(20,25,280,35,6,'#d4e6f3',ink,2)
        rect(20,25,280*a/100,35,6,orange,ink,1.4)
        for(let j=1;j<10;j++)line(20+j*28,26,20+j*28,60,ink,1)
        number(b,160,13);number('0%',24,76,40,14);number('100%',294,76,47,14)
      }else{
        const shape=mode==='box',top=mode==='tri'?'M95 69 L141 23':mode==='trap'?'M77 69 L106 23 L213 23':'M90 69 V23 H224'
        path(top+' L224 69Z','#bce9dc',ink,2)
        if(shape){
          path('M90 23 L119 9 H253 L224 23Z','#fff0ad',ink,2)
          path('M224 23 L253 9 V55 L224 69Z','#6ebab3',ink,2)
          number(a,157,81);number(b,264,15);number(c,274,48)
        }else{
          if(mode==='trap')number(a,160,12)
          if(mode!=='rect'){
            g.setLineDash([3,3]);line(141,23,141,69,ink,1.8);g.setLineDash([])
            path('M141 60 H150 V69',null,ink,1.3)
          }
          number(mode==='trap'?c:a,161,81)
          number(b,mode==='rect'?252:163,46)
        }
      }
    })
    pic.className='vModel187'
  }
  function record(i){
    if(!validId(i))return null
    const row=restored(i),award=prize(i)
    const s=row?stats(row):null
    return {
      i,started:!!row,finished:!!s?.finished,lit:s?.lit||0,score:s?.score||0,
      question:row&&!s.finished?s.idx+1:0,
      best:Math.max(row?.best||0,s?.finished?s.score:0),
      stoneYear:award?.year||0,
      local:dirty.has(qid(i))||dirty.has(k('stone.'+i))
    }
  }
  return {visitor,summary,name,short,stone,collection,hall,record}
})()
