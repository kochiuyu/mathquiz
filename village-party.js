// A table for ten. Mid-round, only the seating plan, clue position and attempts are saved.
// The village and the lesson wallet continue to use their existing rules.
window.VillageParty=window.VillageLamps&&(()=>{
  'use strict'
  const {peek,keep}=VillageNight
  const {teal,ink,gold,red,blue,text,icon,react}=VillageCoach
  const {colors,lantern,sparkle,bun}=VillageJobs
  const title=()=>T('Find our seats','幫忙找座位')
  const table=()=>peek()?.table
  const valid=s=>s&&Number.isInteger(s.seed)&&s.seed>0&&s.seed<=2e9&&
    Number.isInteger(s.host)&&s.host>=0&&s.host<10&&Number.isInteger(s.count)&&s.count>=0&&s.count<=10&&
    Number.isInteger(s.round)&&s.round>0&&s.round<=9999&&Number.isInteger(s.misses)&&s.misses>=0&&s.misses<=1e6
  function flags(data=peek()){
    const s=data?.table
    return valid(s)&&(s.count===10||s.round>1)
  }
  function fresh(old){
    let seed=1+Math.floor(Math.random()*2e9)
    if(seed===old?.seed)seed=1+seed%2e9
    return {seed,host:buddy,count:0,misses:0,round:old?.count===10?Math.min(9999,old.round+1):1}
  }
  function rng(seed){
    return (lo,hi)=>{
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      return lo+Math.floor((seed/4294967296)*(hi-lo+1))
    }
  }
  function deck(s){
    const pick=rng(s.seed)
    const shuffle=arr=>{
      for(let i=arr.length-1;i>0;i--){
        let j=pick(0,i)
        ;[arr[j],arr[i]]=[arr[i],arr[j]]
      }
      return arr
    }
    const ten=Array.from({length:10},(_,i)=>i)
    const guests=[s.host,...shuffle(ten.filter(i=>i!==s.host))]
    const chairs=shuffle(ten.map(i=>i+1))
    return guests.map((person,i)=>({person,n:chairs[i],id:i,type:(i+s.seed)%3,key:pick(1,1e8)}))
  }
  function clue(y,place){
    const {n,key,type}=place
    const r=rng(key),a=r(2,5),b=r(2,y===3?9-a:7)
    const ticket=(form,math,tip,work,diagram,nums)=>({form,math,tip,work,diagram,nums})
    if(y===1){
      if(type===0&&n>1){
        const x=r(1,n-1)
        return ticket('join',x+' + '+(n-x),T('Count both colours.','把兩種顏色一起數。'),
          x+' + '+(n-x)+' = '+n,['dots',x,n-x,0],[x,n-x])
      }
      if(type===1){
        return ticket('missing',b+' + □ = '+(n+b),T('Count the empty spaces.','數一數空位。'),
          (n+b)+' − '+b+' = '+n,['dots',b,n,1],[b,n+b])
      }
      return ticket('minus',(n+b)+' − '+b,T('Count the stars left over.','數一數剩下的星星。'),
        (n+b)+' − '+b+' = '+n,['dots',n,b,2],[n+b,b])
    }
    if(y===2){
      if(!type)return ticket('share',n*a+' ÷ '+a,T('Count one equal row.','每行一樣多，數一行。'),
        n*a+' ÷ '+a+' = '+n,['rows',n,a],[n*a,a])
      if(type===1)return ticket('factor','□ × '+a+' = '+n*a,T('How many groups of '+a+'?','每組 '+a+'，共有幾組？'),
        n*a+' ÷ '+a+' = '+n,['rows',n,a,1],[a,n*a])
      const x=r(12,37)
      return ticket('gap',(x+n)+' − '+x,T('Count forwards from '+x+'.','由 '+x+' 向前數。'),
        (x+n)+' − '+x+' = '+n,['hop',x,n],[x+n,x])
    }
    if(y===3){
      if(type===0)return ticket('group',n*(a+b)+' ÷ ('+a+' + '+b+')',T('Add inside the brackets first.','先計算括號裏的加法。'),
        n*(a+b)+' ÷ '+(a+b)+' = '+n,['chain',n*(a+b),'÷ '+(a+b)],[n*(a+b),a,b])
      const k=r(3,9)
      const add=r(7,13),cost=a*b+add-n
      if(type===1)return ticket('order',add+' + '+a+' × '+b+' − '+cost,T('Multiply before adding.','先乘後加。'),
        add+' + '+a*b+' − '+cost+' = '+n,['chain',a*b,'+ '+add,'− '+cost],[a,b,add,cost])
      return ticket('pieces','('+ (n*k+a)+' − '+a+') ÷ '+k,T('Take away first, then share.','先減去，再平分。'),
        (n*k+a)+' − '+a+' = '+n*k+'  ·  '+n*k+' ÷ '+k+' = '+n,['chain',n*k+a,'− '+a,'÷ '+k],[n*k+a,a,k])
    }
    if(y===4){
      const x=r(12,33)
      if(type===0)return ticket('divide',(n*x)+' ÷ '+x,T('Find the missing factor.','找出未知的因數。'),
        x+' × '+n+' = '+(n*x)+'  ·  '+(n*x)+' ÷ '+x+' = '+n,['chain',x,'× □',null,n*x],[n*x,x])
      if(type===1)return ticket('compare',x+' × '+a+' − '+(x*a-n),T('Multiply and then subtract.','先乘後減。'),
        (x*a)+' − '+(x*a-n)+' = '+n,['chain',x,'× '+a,'− '+(x*a-n)],[x,a,x*a-n])
      return ticket('tens',((n+b)*x)+' ÷ '+x+' − '+b,T('Find the quotient first.','先求商。'),
        (n+b)+' − '+b+' = '+n,['chain',(n+b)*x,'÷ '+x,'− '+b],[(n+b)*x,x,b])
    }
    if(y===5){
      if(!type){
        const x=[2,4,5][r(0,2)]
        return ticket('decimal',n*x+' × '+(1/x),T('Find one of '+x+' equal parts.','把整體平分成 '+x+' 份，求一份。'),
          n*x+' ÷ '+x+' = '+n,['parts',n*x,x],[n*x,1/x])
      }
      if(type===1){
        const x=r(2,8)
        return ticket('fraction','1/'+x+' × '+n*x,T('Divide by the denominator.','除以分母。'),
          n*x+' ÷ '+x+' = '+n,['parts',n*x,x],[x,n*x])
      }
      return ticket('tenths',((n+b)/10).toFixed(1)+' × 10 − '+b,T('Turn tenths into whole units first.','先把十分位上的數字移到個位。'),
        (n+b)+' − '+b+' = '+n,['chain',((n+b)/10).toFixed(1),'× 10','− '+b],[(n+b)/10,10,b])
    }
    if(!type){
      const k=[2,4,5,10][r(0,3)]
      return ticket('percent',T((100/k)+'% of '+n*k,n*k+' 的 '+(100/k)+'%'),T(100/k+'% is 1/'+k+'.','把百分數化成 1/'+k+'。'),
        n*k+' ÷ '+k+' = '+n,['parts',n*k,k],[100/k,n*k])
    }
    if(type===1)return ticket('equation',a+' × □ + '+b+' = '+(a*n+b),T('Undo the addition, then the multiplication.','先減去，再除以。'),
      '('+(a*n+b)+' − '+b+') ÷ '+a+' = '+n,['chain',a*n+b,'− '+b,'÷ '+a],[a,b,a*n+b])
    const mean=n+r(1,7),x=2*mean-n
    return ticket('mean',T('Mean of '+x+' and □ is '+mean,x+' 和 □ 的平均數是 '+mean),T('Double the mean to get the total.','平均數乘 2 就是總和。'),
      mean+' × 2 − '+x+' = '+n,['chain',mean,'× 2','− '+x],[x,mean])
  }
  // Fit every clue on one card. Dots, jumps and split bars are countable.
  // Undo the final step using the child's chosen seat, not the answer.
  function seatProof(ticket,n){
    const [x,y,z,w]=ticket.nums
    const plus=(a,b,c)=>a+' + '+b+' = '+(a+b)+' ≠ '+c
    const times=(a,b,c)=>a+' × '+b+' = '+(a*b)+' ≠ '+c
    switch(ticket.form){
      case 'join':return x+' + '+y+' ≠ '+n
      case 'missing':return plus(x,n,y)
      case 'minus':case 'gap':return plus(n,y,x)
      case 'share':case 'divide':return times(n,y,x)
      case 'factor':case 'fraction':return times(n,x,y)
      case 'group':return times(n,y+z,x)
      case 'order':return plus(n,w,z+x*y)
      case 'pieces':return times(n,z,x-y)
      case 'compare':return plus(n,z,x*y)
      case 'tens':return plus(n,z,x/y)
      case 'decimal':return times(n,Math.round(1/y),x)
      case 'tenths':return plus(n,z,Math.round(x*10))
      case 'percent':return times(n,100/x,y)
      case 'equation':return n+' × '+x+' + '+y+' = '+(n*x+y)+' ≠ '+z
      case 'mean':return plus(x,n,2*y)
      default:return ticket.tip
    }
  }
  function model(ticket,result){
    const [shape,x,y,k,end]=ticket.diagram
    rect(0,0,302,58,12,'#fff8de')
    if(shape==='dots'){
      const cols=Math.min(10,x+y)
      for(let i=0;i<x+y;i++){
        const u=151+(i%10-(cols-1)/2)*27,v=x+y>10?(i<10?15:42):29
        const shade=i<x?'#915515':k===1?'#779687':'#146365'
        star(u,v,13,shade)
        star(u,v,9.7,i<x?gold:k===1?'#fff8de':'#72d7ca')
        if(i>=x&&k===2)line(u-9,v+10,u+9,v-11,red,3.8)
      }
    }else if(shape==='rows'){
      const dy=50/y
      for(let j=0;j<x;j++){
        const u=151+(j-(x-1)/2)*26
        if(k)rect(u-11,2,22,54,6,j%2?'#c6e4da':'#ffe2a6',teal,1)
        for(let i=0;i<y;i++){
          if(!k&&j===0)rect(u-13,4+dy*i,26*x,dy-1,5,i%2?'#c6e4da':'#ffe2a6')
          oval(u,4+dy*(i+.5),4.3,4.2,k?blue:teal)
        }
      }
    }else if(shape==='hop'){
      const dx=224/y
      line(39,33,263,33,ink,1.8)
      for(let j=0;j<=y;j++){
        const u=39+j*dx
        line(u,29,u,36,ink,2)
        if(j<y)path('M'+u+' 31q'+dx/2+' -46 '+dx+' 0',null,teal,2.6)
      }
      text(x,39,47,18,ink);text(x+y,263,47,18,ink)
    }else if(shape==='parts'){
      text(x,151,10,17,ink)
      line(15,20,287,20,ink,1)
      const width=272/y
      for(let i=0;i<y;i++)rect(15+i*width,24,width,29,2,i?'#e1efe8':'#ffd96d',teal,1.8)
      text(result||'?',15+width/2,38,18,ink)
    }else{
      const pos=k?[25,151,277]:[49,253]
      const op=(a,b,what)=>{
        line(a+24,37,b-25,37,teal,2.5)
        path('M'+(b-31)+' 31l7 6 -7 6Z',teal)
        text(what,(a+b)*.5,19,17,blue,b-a-42)
      }
      for(let i=0;i<pos.length;i++){
        const u=pos[i]
        rect(u-23,19,46,35,10,i?'#ffe6a0':'#c6ede1',teal,1.6)
        text(i===0?x:i===pos.length-1?end||result||'?':'…',u,36.5,17,ink,42)
      }
      op(pos[0],pos[1],y==='× □'&&result?'× '+result:y)
      if(k)op(pos[1],pos[2],k)
    }
  }
  function garland(x,y,w,h,amount=7,t=0){
    const drop=f=>h*.47*4*f*(1-f)
    path('M'+x+' '+y+'q'+w*.5+' '+(.94*h)+' '+w+' 0',null,'#5c3430',1.8)
    for(let z=0;z<amount;z++){
      const a=(z+.09)/amount,b=(z+.91)/amount
      const u=x+w*a,v=y+drop(a),dx=w*(b-a),dy=drop(b)-drop(a)
      const d=dx*.5+Math.sin(t+z*.7)*h*.08
      path('M'+u+' '+v+'l'+dx+' '+dy+'L'+(u+d)+' '+(v+h*.59+dy*.5)+'Z',
        ['#ffd960','#f48870','#6bcfc1','#fff1b1'][z%4],'#693d24',1)
    }
  }
  function spread(width=320){
    rect(2,2,width-4,52,13,grad(3,48,'#ffe7ac','#dda65f'),'#7b482e',2)
    for(let j=0;j<2;j++)for(let i=0;i<16;i++){
      rect(9+i*19,10+j*23,16,13,2,(i+j)%2?'#e97660':'#fff3bb')
    }
    for(const x of [32,97,160,226,289]){
      oval(x,31,26,18,'#7248307d')
      oval(x,28,25,17,'#fffbea',ink,1.5)
      oval(x,28,20,13,'#f1ebd9','#e7c69c',1.2)
      if(x===160)VillageJobs.jar(x,25,.78,1)
      else if(x===32||x===226){
        icon('apple',x-7,24,.7);icon('apple',x+8,30,.62)
      }else{
        icon(bun,x-6,22,.78);icon(bun,x+6,31,.68)
      }
    }
  }
  const nice=(id)=>T([
    'I saved us an apple!','I can see every lantern!','I’ll pour the tea.','I brought plates for us!',
    'These buns smell lovely!','I made it just in time!','Let’s share the fruit!','Room for a little hop!',
    'This seat is so cosy!','Honey for everyone!'
  ],[
    '我留了一個蘋果給大家！','每盞花燈都看得見！','我來倒茶吧。','我帶了碟子來！',
    '麵包真香！','我準時到了！','一起分享水果吧！','還有地方讓我跳一跳！',
    '這個座位真舒服！','大家一起吃蜜糖吧！'
  ])[id]
  function invite(host,data,from){
    if(data.best!==6)return
    const s=valid(data.table)?data.table:null
    const start=button('',()=>{if(start.isConnected)open(from)},host)
    start.id='partyInvite'
    const mark=el('span',start);mark.ariaHidden='true'
    art(mark,54,50,()=>{
      garland(0,1,54,16,4)
      rect(10,19,33,23,7,'#ab593e','#522e37',1.7)
      rect(6,37,42,9,3,'#f0b564','#522e37',1.7)
      star(27,28,7,'#fff9b3')
    })
    const heading=el('span',start)
    el('strong',heading,s?.count===10?T('Meet the guests','看看賓客'):title())
    el('small',heading,flags(data)?T('Village flags earned','已獲得村莊彩旗'):T('Win flags for the village','贏取村莊彩旗'))
    el('span',start,(s?.count||0)+'/10 ›')
  }
  let origin='feast'
  function back(){
    const data=peek()
    if(origin==='feast'&&VillageNight.count(data)===6)VillageNight.feast(data)
    else VillageNight.show()
    $('#partyInvite')?.focus({preventScroll:true})
  }
  // The portrait uses this round's actual seating plan, not a second shuffle.
  function groupPicture(data,plan){
    const poster=document.createElement('canvas')
    poster.width=1600;poster.height=900
    poster.id='friendScene'
    const old=g
    try{
      g=poster.getContext('2d')
      g.scale(4,4);g.lineJoin=g.lineCap='round'
      VillageTrail.preserveSeed(()=>{
        rect(0,0,400,225,0,'#fff1cf')
        rect(2,2,396,221,9,null,'#bd702e',1)
        rect(7,29,386,160,4,'#632f44')
        g.save()
        g.translate(8,30)
        g.beginPath();g.rect(0,0,384,158);g.clip()
        // Use a view of the finished set after a replay. This never awards lights.
        VillageNight.stage(data,0,plan)
        g.restore()
        for(const side of [0,1]){
          const x=side?332:9
          garland(x,7,59,14,5)
          star(side?315:85,15,4,'#d6852d')
          star(side?306:94,17,2.3,'#eaa039')
          for(let i=0;i<3;i++){
            const k=side?5-i:i
            VillageLamps.show(side?378-i*23:22+i*23,204,.54,k,data)
          }
        }
        text(T('Lantern Night','花燈之夜'),200,15,17,'#472c4e',196,910)
        text(T('Ten friends at one table','十位好友，共聚一堂'),200,203,13,'#25493c',216,820)
        text('M A T H Q U I Z',200,216,6.2,'#824530',120,800)
      })
    }finally{g=old}
    return poster
  }
  function photo(data,order,trigger){
    if(!trigger.isConnected||!valid(data.table)||data.table.count!==10||document.getElementById('feastPhoto'))return
    const plan=order.slice().sort((a,b)=>a.n-b.n).map(a=>a.person)
    const poster=groupPicture(data,plan)
    const dialog=el('dialog',document.body)
    dialog.id='feastPhoto'
    dialog.setAttribute('aria-labelledby','feastPhotoName')
    const head=el('div',dialog)
    const title=el('h2',head,T('Our village photo','我們的村莊合照'))
    title.id='feastPhotoName'
    const finish=button(T('Back','返回'),dismiss,head)
    finish.id='closePhoto'
    const describe=row=>row.map(i=>nameOf(i)).join(T(', ','、'))
    poster.setAttribute('role','img')
    poster.ariaLabel=T('Seats 1 to 5, from the left. ','後排座位 1 至 5，由左至右是 ')+describe(plan.slice(0,5))+
      T('. Seats 6 to 10 in front. ','。前排座位 6 至 10 是 ')+describe(plan.slice(5))
    dialog.append(poster)
    const saveLink=el('a',dialog,T('Save picture','儲存圖片'))
    saveLink.id='savePhoto'
    saveLink.download='MathQuiz-Lantern-Night.png'
    saveLink.href=poster.toDataURL('image/png')
    // Only an explicit tap on the link saves a picture. No profile data or upload.
    // Native close events run on the next animation frame. A background tab
    // may have no frames, so release a closed photo as soon as open clears.
    const opened=new MutationObserver(()=>{if(!dialog.open)restore()})
    function restore(){
      opened.disconnect()
      if(!dialog.isConnected)return
      dialog.remove()
      if(trigger.isConnected)trigger.focus({preventScroll:true})
    }
    function dismiss(){
      dialog.close()
      restore()
    }
    dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()},{once:true})
    dialog.addEventListener('close',restore,{once:true})
    // Establish the native return target even on touch browsers that do not
    // focus a button on tap. Native close events can arrive a frame later.
    trigger.focus({preventScroll:true})
    dialog.showModal()
    opened.observe(dialog,{attributes:true,attributeFilter:['open']})
    finish.focus({preventScroll:true})
  }
  function open(from){
    const data=peek()
    if(!data||data.best!==6)return VillageNight.show()
    origin=from||'feast'
    let s=data.table
    if(!valid(s)){data.table=s=fresh();keep()}
    const order=deck(s)
    head11(title())
    const close=$('#close')
    close.dataset.dest='seats'
    close.textContent='‹ '+(origin==='feast'?T('Feast','晚宴'):T('Lanterns','花燈'))
    close.ariaLabel=close.title=origin==='feast'?T('Back to the feast','返回晚宴'):T('Back to Lantern Night','返回花燈之夜')
    const space=el('section');space.className='guestGame'
    const top=el('div',space);top.className='guestHost'
    const face=el('span',top);face.ariaHidden='true';face.className='coachBuddy'
    const body=el('div',top)
    const who=el('strong',body)
    const task=el('div',body)
    const count=el('span',top);count.id='partyCount'
    const seats=el('div',space);seats.className='guestSeats'
    seats.setAttribute('role','group');seats.ariaLabel=T('Choose a seat','選擇座位')
    const desk=el('div',seats);desk.id='supper'
    art(desk,320,56,spread)
    const lock=()=>!space.isConnected||s!==data.table||data!==peek()
    const chairs=order.map((_,i)=>{
      const b=button('',()=>trySeat(i+1),seats)
      b.dataset.chair=i+1
      return b
    })
    const clueBox=el('div',space);clueBox.className='guestNote'
    const words=el('div',clueBox);words.setAttribute('role','status');words.setAttribute('aria-atomic','true')
    const paper=el('div',clueBox);paper.id='seatDiagram';paper.ariaHidden='true'
    const nav=el('div',space);nav.className='guestNav'
    const guide=button('',()=>help(),nav);guide.id='seatHint'
    const next=button('',()=>advance(),nav);next.id='seatNext'
    const preview=button(T('See flags','看看彩旗')+' ›',()=>{
      if(lock()||s.count!==10)return
      const [x,y]=VillageAtlas.destination('honey').door
      stop();Object.assign(P,{x,y,d:0});snap19=true;ui();paint();dlg.close()
    },nav)
    preview.id='seeFlags'
    const notice=el('div',space);notice.className='nightWarn';notice.setAttribute('role','alert')
    notice.hidden=saved
    if(!saved)notice.textContent=VillageNight.warning()
    const heading=$('#villageTitle');heading.tabIndex=-1
    let guest,ticket,phase=0,won=false
    function persist(){
      if(!keep()){
        notice.textContent=VillageNight.warning()
        notice.hidden=false
      }
    }
    function portrait(person,outcome){
      face.replaceChildren()
      face.classList.remove('playPose')
      art(face,68,72,()=>at(34,67,.59,()=>bear(0,0,0,.61,outcome?.outcome>0,person)))
      delete space.dataset.reaction
      if(outcome){
        face.dataset.pose=outcome.pose
        space.dataset.reaction=['support','first','retry'][outcome.outcome]
        if(lively()){
          void face.offsetWidth
          face.classList.add('playPose')
        }
      }
    }
    function redraw(){
      count.textContent=s.count+'/10'
      count.ariaLabel=s.count+T(' guests seated out of 10',' 位已入座，共 10 位')
      for(const [i,b] of chairs.entries()){
        const p=order.find(a=>a.n===i+1&&a.id<s.count)
        const was=b.querySelector('canvas')
        if(p&&!was){
          b.replaceChildren()
          const seat=art(b,72,76,()=>at(36,72,.66,()=>bear(0,0,0,.52,true,p.person)))
          if(guest===p&&lively())seat.classList.add('justSat')
        }
        if(!p&&!b.firstChild)el('b',b,String(i+1))
        b.disabled=!!p||won
        b.ariaLabel=T('Seat ','座位 ')+(i+1)+(p?' · '+nameOf(p.person):'')
        b.classList.toggle('seated',!!p)
        b.classList.toggle('mySeat',!!p&&p===guest)
        b.classList.toggle('missed',!p&&!won&&s.last===i+1)
        if(!won&&!p&&s.last===i+1)b.ariaLabel+=T(' · Try another',' · 再試試')
      }
    }
    function explain(){
      paper.replaceChildren()
      paper.hidden=!phase
      if(phase)art(paper,302,58,()=>model(ticket,phase===2?guest.n:null))
      guide.textContent=phase===0?T('Show a clue','看提示'):phase===1?T('Show steps','看解法'):T('Hide steps','收起解法')
      guide.setAttribute('aria-expanded',String(phase>0))
      guide.setAttribute('aria-controls','seatDiagram')
    }
    function help(){
      if(lock()||won)return
      phase=(phase+1)%3
      explain()
      words.textContent=phase===0?T('Tap the seat that matches the ticket.','按算式找座位。'):
        phase===1?ticket.tip:ticket.work
    }
    function advance(){
      if(lock()||!won)return
      if(s.count===10){
        // A new plan replaces the group picture. Keep the picture available
        // and put Cancel under the original tap to absorb double taps.
        if(next.hidden)return
        const last=[...words.childNodes]
        words.textContent=T('New seats replace this photo. Your flags stay.','重新排座會更換合照，彩旗會保留。')
        next.hidden=preview.hidden=true
        const cancel=button(T('Cancel','取消'),()=>{
          if(lock()||!cancel.isConnected)return
          cancel.remove();start.remove()
          next.hidden=preview.hidden=false
          words.replaceChildren(...last)
          next.focus()
        },nav)
        cancel.id='keepTable'
        const start=button(T('New seats','重新排座'),()=>{
          if(lock()||!start.isConnected)return
          data.table=fresh(s)
          persist()
          open(origin)
        },nav)
        start.id='newSeats'
        cancel.focus()
        return
      }
      begin()
    }
    function trySeat(n){
      if(lock()||won||chairs[n-1].disabled)return
      const ok=n===guest.n
      const reaction=react(ok?(s.misses?2:1):0)
      portrait(guest.person,reaction)
      words.replaceChildren()
      if(ok){
        won=true
        s.count++;s.misses=0;delete s.last
        guide.hidden=true;paper.hidden=true
        next.hidden=false
        next.textContent=T('Next guest','下一位')+' ›'
        el('strong',words,reaction.message+' '+nice(guest.person))
        el('span',words,ticket.work)
        persist()
        redraw()
        chime15(reaction.outcome===1?2:3)
        if(s.count===10)return complete(true)
        next.focus({preventScroll:true})
      }else{
        s.last=n;s.misses=Math.min(1e6,s.misses+1)
        phase=Math.max(phase,1)
        const where=n<guest.n?T('Try a bigger number.','再試大一點的數。'):T('Try a smaller number.','再試小一點的數。')
        el('strong',words,reaction.message+' '+where)
        el('span',words,phase===2?ticket.work:s.misses>1?seatProof(ticket,n):ticket.tip)
        explain();persist();redraw()
      }
    }
    function complete(newly){
      won=true
      guest=null
      space.classList.add('partyWon')
      who.textContent=T('Ten happy guests!','十位賓客都入座了！')
      task.textContent=T('Flags for the village','村莊彩旗')
      if(!newly)portrait(buddy,null)
      if(newly&&lively())celebrate=2
      redraw()
      if(!newly)words.textContent=T('Your flags hang beside all six lanterns.','六盞花燈旁已掛上彩旗。')
      paper.hidden=false;paper.replaceChildren()
      paper.removeAttribute('aria-hidden')
      const show=button('',()=>{if(!lock())photo(data,order,show)},paper)
      show.id='guestPhotoOpen'
      art(show,40,21,()=>garland(1,1,38,16,4))
      show.append(T('Group photo','好友合照'))
      art(show,40,21,()=>garland(1,1,38,16,4))
      guide.hidden=true;next.hidden=false;preview.hidden=false
      next.textContent=T('Play again','再玩一次')
      preview.focus({preventScroll:true})
      dlg.scrollTop=0
    }
    function begin(){
      if(s.count===10)return complete(false)
      won=false
      guest=order[s.count]
      ticket=clue(year,guest)
      phase=s.misses?1:0
      who.textContent=nameOf(guest.person)+T('’s seat','的座位')
      task.textContent=ticket.math
      portrait(guest.person,null)
      next.hidden=preview.hidden=true
      guide.hidden=false
      words.textContent=phase?(s.misses>1&&Number.isInteger(s.last)&&s.last>0&&s.last<=10&&s.last!==guest.n?seatProof(ticket,s.last):ticket.tip):T('Choose the matching seat.','算一算，找出座位號碼。')
      redraw();explain()
      heading.focus({preventScroll:true});dlg.scrollTop=0
    }
    begin()
  }
  return {deck,flags,valid,clue,model,open,back,invite,garland}
})()
