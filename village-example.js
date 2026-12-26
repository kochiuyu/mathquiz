// One rehearsal, then back to the exact question. These numbers never enter the pupil's card.
window.VillageExample=window.VillageCoach&&(()=>{
  'use strict'
  function other(spec,y=year){
    const {model,card,index}=spec
    const id=typeof model.code==='string'?model.code.split('-')[1]:''
    const stop=index===-4&&window.VillageJobs?VillageJobs.ids.indexOf(id):-1
    if(stop<0&&(!Number.isInteger(index)||index<0||index>2||!window.VillageMath))return null
    let seed=1379+y*373
    // The same example in either language and on returning to the picture.
    for(let c of String(card.work??card.ans))seed=Math.imul(seed,31)+c.charCodeAt(0)
    const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
    let spare
    for(let k=0;k<32;k++){
      let demo
      if(stop>=0){
        demo=VillageJobs.create(stop,y,1+Math.floor(random()*1900000000))
      }else{
        const otherCard=round(random)[index]
        demo=VillageMath.readCard(otherCard,index,y)
        if(demo)demo.ask=otherCard.ask[+zh].replaceAll('Bear',nameOf(buddy)).replaceAll('棕熊',nameOf(buddy))
      }
      if(!demo||demo.code!==model.code||demo.ans===model.ans||!demo.solution?.length||demo.tips?.length!==2)continue
      if(!card.options?.includes(demo.ans))return demo
      spare=demo
    }
    return spare
  }
  function present(m,source){
    if(!source.isConnected||!dlg.open||$('#practiceExample'))return
    const sheet=el('dialog',document.body)
    sheet.className='mqExample';sheet.id='practiceExample'
    sheet.setAttribute('aria-labelledby','exampleName')
    sheet.setAttribute('aria-describedby','exampleTask')
    const head=el('div',sheet)
    head.className='exHead'
    const face=el('span',head)
    art(face,52,54,()=>VillageTrail.preserveSeed(()=>at(26,52,.47,()=>bear(0,0,0,1,true,buddy))))
    face.ariaHidden='true'
    const intro=el('div',head)
    const h=el('strong',intro,T('Another example','一起看例題'))
    h.id='exampleName'
    el('span',intro,T('Same idea, different numbers','同一個方法，換一組數字'))
    const close=button('×',()=>leave(),head)
    close.id='exampleClose';close.ariaLabel=T('Close example and return to my question','關閉例題，返回原題')
    const ask=el('p',sheet,m.ask);ask.id='exampleTask';ask.tabIndex=-1
    const progress=el('div',sheet)
    progress.className='exDots'
    progress.ariaHidden='true'
    for(let k=0;k<3;k++)el('span',progress)
    const picture=el('div',sheet)
    picture.className='exPicture'
    picture.setAttribute('role','img')
    const comment=el('div',sheet)
    comment.className='exAdvice'
    comment.setAttribute('role','status');comment.setAttribute('aria-atomic','true')
    const controls=el('div',sheet);controls.className='exKeys'
    let step=1
    const prev=button('',()=>{if(step===1)return leave();step--;draw()},controls)
    const next=button('',()=>{if(step===3)return leave();step++;draw()},controls)
    prev.id='examplePrev';next.id='exampleNext'
    function leave(){
      if(!sheet.isConnected)return
      if(sheet.open)sheet.close()
      sheet.remove()
      if(!dlg.open)return
      const first=$('#choices button:not(.tryAgain)')||source
      first.focus({preventScroll:true})
      if($('#choices').getBoundingClientRect().bottom>dlg.getBoundingClientRect().bottom)first.scrollIntoView({block:'center'})
    }
    sheet.addEventListener('cancel',event=>{event.preventDefault();leave()})
    sheet.addEventListener('close',leave,{once:true})
    function draw(){
      picture.replaceChildren()
      sheet.dataset.page=String(step)
      art(picture,328,124,()=>VillageTrail.preserveSeed(()=>{
        VillageCoach.backdrop(m.kind)
        m.draw(step,null)
      }))
      comment.replaceChildren()
      const lead=T(['Start here','Look closer','Check the answer'],['想一想','看清楚','核對答案'])[step-1]
      el('strong',comment,step+'/3 · '+lead)
      const expressions=step===3?m.solution:[m.tips[step-1]]
      for(let t of expressions)el('div',comment,t)
      picture.ariaLabel=m.ask+' '+expressions.join(' ')
      for(let i=0;i<3;i++)progress.children[i].classList.toggle('lit',i<step)
      prev.textContent=step===1?T('My puzzle','返回原題'):'‹ '+T('Back','上一步')
      next.textContent=(step===3?T('My turn','換我試試'):step===2?T('See the steps','看看解法'):T('Next','下一步'))+' ›'
      if(step===3)next.ariaLabel=T('Return to my question','回到我的題目')
      else next.removeAttribute('aria-label')
      if(sheet.open){
        const bottom=controls.getBoundingClientRect().bottom-sheet.getBoundingClientRect().bottom
        if(bottom>0)sheet.scrollTop+=bottom+12
        else if(sheet.scrollHeight<=sheet.clientHeight)sheet.scrollTop=0
      }
    }
    draw();sheet.showModal();ask.focus({preventScroll:true});sheet.scrollTop=0
  }
  function link(spec,host){
    if(!host||!window.HTMLDialogElement||!HTMLDialogElement.prototype.showModal)return
    const demo=other(spec)
    if(!demo)return
    const b=button(T('Show a different example','換個例子看看')+' ›',()=>present(demo,b),host)
    b.id='exampleStart'
    b.setAttribute('aria-haspopup','dialog')
  }
  return {other,link}
})()
