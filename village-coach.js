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
  function react(outcome){
    return {outcome,pose:drawFrom('trailPose'+outcome,outcome,poses[outcome]),message:drawFrom('trailSays'+outcome,outcome,praise[outcome].map(pair=>pair[+zh]))}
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
      const words=showBuddy(msg,react(0),detail)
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
      showBuddy(msg,already?null:react(retry?2:1),summary)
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
