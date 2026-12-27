// The same coaching, answer controls and drawings serve all years and languages.
// Do not depend on network resources. The old trail is still playable if this file is missing.
window.VillageCoach=window.VillageTrail&&(()=>{
  'use strict'
  const teal='#0e6051',ink='#193d40',gold='#ffcb4f',red='#993817',blue='#1a5c8a'
  const tools=VillageTrail.icons
  const poses=[
    ['nod','think','lean','heart'],
    ['hop','wave','bounce','twirl'],
    ['dance','leap','clap','sway']
  ]
  const praise=[
    [
      ['Let’s try one step.','先試做一步吧。'],['Let’s check together.','一起檢查吧。'],
      ['Here’s a small clue.','給你一個小提示。'],['Try a different way.','試試另一種方法。'],
      ['Let’s use the picture.','一起看看圖。'],['There’s time to think.','慢慢想，不用急。'],
      ['Let’s look again.','再看一看吧。'],['We can work this out.','我們一起想辦法吧。']
    ],[
      ['You got it!','你答對了！'],['That works!','這個答案正確！'],
      ['A perfect fit!','剛剛好！'],['Nice thinking!','想得好！'],
      ['Spot on!','完全正確！'],['That adds up!','算對了！'],
      ['Right on target!','答中了！'],['Well solved!','你解開了！']
    ],[
      ['You kept going and got it!','你堅持再試，答對了！'],['That second look paid off!','再看一次，你就成功了！'],
      ['You tried again and solved it!','你再試一次，解開了！'],['You stuck with it!','你沒有放棄，做到了！'],
      ['Good work checking again!','你再次檢查，做得好！'],['You found a way through!','你再接再厲，找到方法了！'],
      ['That extra try worked!','再試一次，成功了！'],['You fixed it. High five!','你改對了，擊掌！']
    ]
  ]
  // Each buddy alternates a personal line with quiet, direct encouragement.
  // Keep this rotation separate from attempts and from the guest at the feast.
  const voices=[
    [ // Fox, trail detective
      ['Let’s sniff out a clue.','一起嗅嗅線索吧。','Which clue fits?','哪條線索合適呢？','Let’s follow one clue.','先跟着一條線索吧。','Let’s retrace our steps.','一起沿路找找吧。'],
      ['Case solved!','破案了！','Sharp eyes, detective!','小偵探真眼利！','You found the trail!','你找到路了！','The clues fit!','線索都吻合了！'],
      ['Back on track!','再試就找對路了！','You cracked the case!','再試就破案了！','You found a new trail!','你找到新路了！','You caught that clue!','再看就找到線索了！']
    ],[ // Owl, careful reader
      ['Let’s reread one line.','一起重讀一句吧。','Which word helps?','哪個詞能幫忙呢？','Let’s look closely.','一起細看吧。','What are we finding?','我們要求甚麼呢？'],
      ['A wise answer!','答案正確，真有智慧！','Hoot! Exactly right!','咕咕！答對了！','A page to remember!','這一頁值得記住！','A neat solution!','解得真漂亮！'],
      ['A wise second look!','再細看，答對了！','Hoot! You fixed it!','咕咕！你改對了！','A tricky page solved!','這一頁難不倒你！','You solved it at last!','繼續試，成功了！']
    ],[ // Otter, river explorer
      ['Let’s float a moment.','先漂一會，慢慢想。','One paddle at a time.','慢慢划，一步一步來。','Let’s dive in again.','再潛下去找找吧。','Which way next?','下一步往哪裏划呢？'],
      ['Splash! That’s right!','撲通！答對了！','Smooth paddling!','划得真順利！','A perfect dive!','漂亮的跳水！','Right on course!','方向正確！'],
      ['You swam back and won!','游回來再試就成功了！','Over the waves at last!','終於越過浪花了！','You paddled through!','你堅持划過去了！','A splashy comeback!','再試成功，水花四濺！']
    ],[ // Platypus, tinkerer
      ['Let’s test one part.','一起試試其中一部分。','Which piece fits?','哪一塊合適呢？','Let’s check the pieces.','一起檢查每一塊吧。','Try a small change.','試試改一小步。'],
      ['Click! It fits!','咔嚓！合起來了！','It works perfectly!','運作正常，答對了！','All parts in place!','每一塊都放對了！','Built just right!','砌得剛剛好！'],
      ['That change worked!','改一改就成功了！','You made it work!','終於試成功了！','Fixed and ready!','修好了，出發吧！','The pieces fit now!','這次拼對了！']
    ],[ // Panda, bamboo gardener
      ['Let’s take a bamboo break.','歇一歇，吃口竹子吧。','One leaf at a time.','一片一片葉，慢慢來。','Let’s start small.','先從小處着手吧。','Let’s give it time.','給自己一點時間吧。'],
      ['Fresh bamboo for us!','一起吃新鮮竹子吧！','A bright new shoot!','新竹筍冒出來了！','That idea bloomed!','好主意開花了！','Look how you grow!','你又進步了！'],
      ['Your patience paid off!','耐心再試，成功了！','You grew a new idea!','你想出新辦法了！','You helped it bloom!','繼續努力，開花了！','Up like bamboo again!','再試，像竹子般長高了！']
    ],[ // Tortoise
      ['Slow steps are fine.','慢慢走也可以。','No race here.','不用比快呀。','Let’s pause and think.','停一停，想一想吧。','Take one tiny step.','先走一小步吧。'],
      ['Steady and right!','穩穩答對了！','A solid answer!','答案很穩妥！','One good step!','這一步走對了！','Shell high! Correct!','挺起龜殼！答對了！'],
      ['Step by step, you did it!','一步一步，你做到了！','You stayed the course!','你堅持到底了！','Worth that extra step!','多走一步就成功了！','You got there in the end!','你終於到達終點了！']
    ],[ // Rabbit
      ['Try a smaller hop.','試試跳一小步。','Ears up. Let’s check.','豎起耳朵，檢查一下。','Where shall we land?','我們要跳到哪裏呢？','Pause before we hop.','先停一停再跳吧。'],
      ['Hop! Right there!','跳！正是這裏！','A perfect landing!','落點正確！','Two ears up!','兩隻耳朵都豎起來了！','A happy hop for you!','為你開心跳一跳！'],
      ['You bounced back!','你再接再厲，成功了！','That next hop worked!','再跳一次就對了！','You landed it this time!','這次跳對了！','Another hop did it!','多跳一步就成功了！']
    ],[ // Kangaroo
      ['Let’s plan our jump.','先想好怎樣跳吧。','Check the landing spot.','看看要跳到哪裏吧。','What’s in our pouch?','看看袋裏有甚麼吧。','Bend your knees. Ready?','屈一屈膝，準備好了嗎？'],
      ['A champion jump!','冠軍級的跳躍！','You nailed the landing!','你準確落地了！','Up and over!','一躍而過！','A big leap forward!','向前躍進一大步！'],
      ['You cleared the hurdle!','終於跨過難關了！','That leap got you there!','再跳一次就到了！','You sprang back up!','你又跳起來了！','You jumped again and won!','再跳一次，成功了！']
    ],[ // Koala
      ['Let’s rest on this branch.','在樹枝上歇一歇吧。','Take a slow breath.','慢慢吸一口氣。','One branch at a time.','逐枝爬，慢慢來。','Let’s look from up here.','一起從樹上看看吧。'],
      ['Top of the tree!','爬到樹頂了！','A cosy high five!','輕輕擊個掌！','A leafy cheer for you!','樹葉為你歡呼！','What a fine climb!','爬得真好！'],
      ['You kept climbing!','你一直努力向上爬！','You reached the top!','終於爬到頂了！','Another branch conquered!','再試就爬上去了！','Your next reach worked!','再伸手就抓到了！']
    ],[ // Bear
      ['I’m here beside you.','我在你身邊。','Let’s try paw in paw.','手牽手，一起試吧。','A bear breath first.','先跟小熊深呼吸吧。','We’ll work as a team.','我們合力想辦法吧。'],
      ['Paws up for you!','舉起熊掌為你喝彩！','Sweet as honey!','像蜂蜜一樣甜！','A big bear cheer!','小熊為你歡呼！','A high paw for you!','舉起熊掌擊掌吧！'],
      ['You didn’t give up!','你沒有放棄，答對了！','A bear hug for trying again!','你肯再試，給你一個熊抱！','That was a brave retry!','勇敢再試，成功了！','Sweet success at last!','終於嘗到成功的甜味！']
    ]
  ]
  const turns=new Map(),recent=new Map()
  function react(outcome,speaker){
    const pose=drawFrom('trailPose'+outcome,outcome,poses[outcome])
    const common=praise[outcome].map(pair=>pair[+zh])
    if(!voices[speaker])return {outcome,pose,message:drawFrom('trailSays'+outcome,outcome,common)}
    const group=outcome+'_'+zh,key=speaker+'_'+group
    const personal=!turns.get(key)
    turns.set(key,personal)
    const history=recent.get(group)||[]
    // A personal line occurs at most every other turn for this speaker.
    // Four personal and eight common choices always leave a fresh line.
    const pool=personal?voices[speaker][outcome].filter((_,i)=>i%2===+zh):common
    const choices=pool.filter(line=>!history.includes(line))
    const message=choices[Math.floor(Math.random()*choices.length)]
    recent.set(group,[...history.slice(-6),message])
    return {outcome,pose,message}
  }
  function text(s,x,y,size=17,c=ink,max=320,weight=800){
    g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.font=weight+' '+size+'px system-ui,sans-serif'
    g.fillText(String(s),x,y,max)
  }
  function bloom(color='#e9664a'){
    for(let i=0;i<6;i++){
      const a=TAU*i/6
      oval(Math.cos(a)*8,Math.sin(a)*8,6.4,6.4,color,'#833f2c',1.2)
    }
    oval(0,0,6.3,6.3,'#ffed9b','#713a25',1.6)
    oval(-1,-2,2.7,1.5,'#fffaf2')
  }
  function book(color=teal){
    rect(-11,-15,22,31,3,color,'#422f21',1.6)
    rect(-8,-13,18,23,1.5,'#fff1bd','#694622',1.4)
    rect(-9,-11,20,23,2,color,'#3f3431',1.2)
    line(-6,-10,-6,11,'#ffffff8a',1)
    rect(-4,-6,12,6,1,'#fff7df')
  }
  const artSet={...tools,book,red:()=>bloom(),yellow:()=>bloom('#ffcc26')}
  function icon(key,x,y,k=1){
    at(x,y,k,typeof key==='function'?key:artSet[key])
  }
  function band(x,y,w,h,fill='#fffae8',edge='#937256',r=10){
    rect(x,y+2,w,h,r,'#69391421');rect(x,y,w,h,r,fill,edge,1.5)
  }
  function row(key,n,x1,x2,y,k=1){
    const dx=(x2-x1)/n,span=Math.min(dx/34,k)
    for(let j=0;j<n;j++)icon(key,x1+dx*(j+.5),y,span)
  }
  function parts(n,lit,x=14,y=39,width=300,h=39,inside,fill='#99dec4',other='#fffaf0',gap=2){
    const w=width/n
    for(let j=0;j<n;j++){
      const on=typeof lit==='function'?lit(j):j<lit
      const color=typeof on==='string'?on:on?fill:other
      rect(x+j*w+gap/2,y,w-gap,h,Math.min(6,w/4),color,ink,1.5)
      if(inside)inside(j,x+w*(j+.5),y+h*.5,w-gap,!!on)
    }
  }
  function bracket(x,y,x2,caption,dir=1,color=ink,size=17){
    const h=5*dir
    path('M'+x+' '+y+'v'+h+'H'+x2+'v'+(-h),null,color,1.8)
    text(caption,(x+x2)/2,y+dir*18,size,color,Math.max(46,x2-x+10))
  }
  function cross(x,y,r=9){
    for(let i of [5,2.8]){
      const c=i===5?'#fffbea':red
      line(x-r,y-r,x+r,y+r,c,i);line(x-r,y+r,x+r,y-r,c,i)
    }
  }
  function backdrop(kind){
    const a=kind==='library'?['#d8f0fa','#edf8ff','#d1eafa']:kind==='garden'?['#e2f7bc','#f9ffe9','#d4edbc']:['#ffe6a4','#fff7d5','#ffe9b7']
    rect(0,0,328,124,14,grad(0,124,...a))
    for(let x of [6,322])for(let y=8;y<120;y+=14)oval(x,y,1.2,1.2,'#79410929')
  }
  const rnd=n=>Math.round((n+Number.EPSILON)*100)/100
  // Choose useful near misses once per new card. A saved set is never re-rolled.
  function options(n,wrong,step=1){
    const a=[rnd(n)]
    for(let x of wrong.concat([n-step,n+step,n+2*step,n+3*step])){
      if(Number.isFinite(x)&&x>=0&&!a.includes(rnd(x)))a.push(rnd(x))
      if(a.length===3)break
    }
    for(let i=2;i>0;i--){
      const j=Math.floor(Math.random()*(i+1))
      ;[a[i],a[j]]=[a[j],a[i]]
    }
    return a
  }
  function reset(){
    if(!dlg.classList.contains('walkPuzzle'))return
    dlg.classList.remove('walkPuzzle','puzzleDone','puzzleTry','puzzleHint')
    dlg.querySelectorAll('[data-coach]').forEach(n=>n.remove())
    $('#pic').removeAttribute('aria-label')
    delete $('#pic').dataset.step
    $('#pic').removeAttribute('role')
    $('#pic').className=''
    $('#question').removeAttribute('tabindex')
    $('#choices').removeAttribute('role')
    $('#choices').removeAttribute('aria-label')
    $('#msg').className=''
    $('#msg').replaceChildren()
    $('#lesson').hidden=true
    delete dlg.dataset.villageProblem
    delete dlg.dataset.reaction
  }
  function showBuddy(container,reaction,detail,style){
    container.replaceChildren()
    const pic=el('span',container);pic.className='coachBuddy';pic.ariaHidden='true'
    art(pic,56,62,()=>at(28,57,.5,()=>bear(0,0,0,1,reaction?.outcome>0,buddy)))
    const words=el('span',container);words.className='coachCopy'
    if(reaction){
      pic.dataset.pose=reaction.pose
      if(lively())pic.classList.add('playPose')
      dlg.dataset.reaction=['support','first','retry'][reaction.outcome]
      el('strong',words,reaction.message)
      if(reaction.outcome>0)el('span',pic,reaction.outcome===2?'★':'✦').className='coachStar'
      else if(reaction.pose==='heart')el('span',pic,'♥').className='coachHeart'
    }
    const explanation=el('span',words,detail)
    if(style)explanation.className=style
    return words
  }

  function playPuzzle(spec){
    const {card,model,completed,commit,after,miss}=spec
    const label=model.label||String
    const heading=$('#villageTitle'),msg=$('#msg'),pic=$('#pic'),q=$('#question'),answers=$('#choices')
    const done=$('#done'),lesson=$('#lesson')
    discard();stop();exit79()
    active=spec.index
    panel.hidden=true;$('#poses').hidden=true
    dlg.classList.add('walkPuzzle')
    dlg.dataset.villageProblem=model.code
    heading.textContent=spec.title
    pic.className='';pic.replaceChildren()
    pic.setAttribute('role','img')
    pic.setAttribute('aria-label',model.alt||spec.ask)
    q.textContent=spec.ask;q.tabIndex=-1
    answers.replaceChildren();msg.replaceChildren();msg.className=''
    answers.setAttribute('role','group');answers.setAttribute('aria-label',T('Choose an answer','選擇答案'))
    done.hidden=lesson.hidden=true
    if(spec.lesson){
      lesson.href=spec.lesson
      lesson.textContent=T('Another example ↗','看看另一個例題 ↗')
      lesson.target='_blank';lesson.rel='noopener'
    }
    const help=el('div',dlg);help.dataset.coach='help';help.className='coachTools';msg.before(help)
    const cue=button('',progress,help);cue.id='coachStep';cue.setAttribute('aria-controls','pic msg')
    const extra=el('div',dlg);extra.dataset.coach='steps';extra.className='coachMath';done.before(extra)
    let finished=!!completed,tries=card.tries||0,phase=tries>=2?2:tries?1:0
    let wrong=Number.isFinite(card.lastPick)&&card.options.includes(card.lastPick)&&card.ans!==card.lastPick?card.lastPick:null
    const hints=model.tips
    const bench=!completed&&model.kit&&window.VillageBench?.install(model,pic,help,draw)
    function correctText(){
      extra.replaceChildren()
      for(const t of model.solution)el('div',extra,t)
    }
    function draw(){
      pic.replaceChildren()
      const stage=finished?3:phase
      art(pic,328,124,()=>VillageTrail.preserveSeed(()=>{
        backdrop(model.kind)
        model.draw(stage,finished?null:wrong)
      }))
      pic.dataset.step=String(stage)
    }
    function hintLabel(){
      cue.textContent=phase===0?T('Show a hint','看提示'):phase===1?T('Next hint','下一個提示'):phase===2?T('Show the steps','看看解法'):T('Hide the steps','收起解法')
      cue.setAttribute('aria-expanded',String(phase>0))
      extra.hidden=phase!==3
    }
    function hide(){
      phase=0;extra.replaceChildren()
      dlg.classList.remove('puzzleHint','puzzleTry')
      msg.replaceChildren()
      hintLabel();draw()
    }
    function progress(){
      if(finished)return
      if(bench)bench.close()
      if(phase>=3)return hide()
      phase++
      dlg.classList.remove('puzzleTry');dlg.classList.add('puzzleHint')
      if(phase===3)correctText()
      const detail=phase===3?T('Follow each step. Then choose your answer.','逐步看解法，再選答案。'):hints[phase-1]
      const note=showBuddy(msg,null,detail)
      if(phase<3)window.VillageExample?.link(spec,note)
      delete dlg.dataset.reaction
      hintLabel();draw()
    }
    function wrongChoice(n){
      if(bench)bench.close()
      wrong=n
      card.tries=++tries;card.lastPick=n
      if(miss)miss(card)
      else save()
      phase=Math.max(Math.min(phase,2),tries>=2?2:1)
      dlg.classList.remove('puzzleHint')
      dlg.classList.add('puzzleTry')
      const detail=model.correct(n,phase)||hints[phase-1]
      const words=showBuddy(msg,react(0,buddy),detail)
      window.VillageExample?.link(spec,words)
      for(const b of answers.children){
        const picked=Number(b.dataset.value)===n
        b.classList.toggle('tryAgain',picked)
        if(picked)b.ariaLabel=label(n)+T(' · Try again',' · 再試試')
        else b.removeAttribute('aria-label')
      }
      lesson.hidden=!spec.lesson
      hintLabel()
      draw()
    }
    function finish(already){
      if(bench)bench.close()
      finished=true;phase=3
      const retry=tries>0
      const summary=already?spec.review:commit(retry)
      if(!already){
        petPop10();chime15(retry?3:2)
      }
      answers.replaceChildren()
      help.hidden=true;lesson.hidden=true
      dlg.classList.remove('puzzleTry','puzzleHint')
      dlg.classList.add('puzzleDone')
      draw()
      showBuddy(msg,already?null:react(retry?2:1,buddy),summary)
      correctText();extra.hidden=false
      done.hidden=false
      after(done,extra,already)
      window.VillageStudy?.offer(spec,done)
      if(dlg.open&&!already){done.focus({preventScroll:true});dlg.scrollTop=0}
    }
    if(completed)finish(true)
    else{
      for(let n of card.options){
        const b=button(label(n),()=>{
          if(finished||!dlg.open||!b.isConnected)return
          if(n===card.ans)finish(false)
          else wrongChoice(n)
        },answers)
        b.dataset.value=String(n)
        if(wrong===n){
          b.classList.add('tryAgain')
          b.ariaLabel=label(n)+T(' · Try again',' · 再試試')
        }
      }
      hintLabel()
      if(tries){
        const detail=wrong!=null&&model.correct(wrong,phase)||hints[phase-1]
        const words=showBuddy(msg,null,detail)
        window.VillageExample?.link(spec,words)
        lesson.hidden=!spec.lesson
        dlg.classList.add('puzzleTry')
      }
      draw()
    }
    if(!dlg.open)dlg.showModal()
    ;(completed?done:q).focus({preventScroll:true})
    dlg.scrollTop=0
  }
  return {ink,teal,gold,red,blue,text,icon,band,row,parts,bracket,cross,options,rnd,react,playPuzzle,reset,showBuddy,backdrop}
})()
