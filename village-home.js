// A home belongs to a pupil. Furniture and the look in the mirror belong to a buddy.
window.VillageHome=(()=>{
  'use strict'
  const A=VillageMythArt
  let scene='',leave=null,returnHome=null
  const label=()=>T('My Home','我的家')
  const myth=()=>T('Dragon Myth','元素龍的試煉')
  const treasure=()=>T('Treasure Room','寶藏室')
  function cleanup(){
    if(!scene)return
    leave=null;scene=''
    delete dlg.dataset.village187
    delete panel.dataset.village187
  }
  function back(){
    if(!scene||!leave)return false
    const fn=leave
    leave=null
    fn()
    return true
  }
  function frame(name,parent,caption,auto=true){
    scene=name;leave=parent
    dlg.dataset.village187=panel.dataset.village187=name
    const close=$('#close')
    if(typeof caption==='function')caption=caption()
    if(parent&&caption){
      close.dataset.dest='village187'
      close.textContent='‹ '+caption
      close.ariaLabel=T('Back to ','返回')+caption
    }
    if(auto){
      const title=$('#villageTitle')
      title.tabIndex=-1;title.focus({preventScroll:true})
      dlg.scrollTop=0
    }
  }
  function page187(title,name,parent,caption,tag='section'){
    head11(title)
    frame(name,parent,caption)
    const root=el(tag,panel);root.className='vHome187'
    return root
  }
  function artButton(box,id,name,detail,fn,draw){
    const b=button('',fn,box);b.id=id;b.className='vDoor187'
    const c=art(b,64,60,()=>at(32,30,1,draw));c.className='vIcon187'
    const desc=el('span',b)
    el('strong',desc,name)
    if(detail)el('small',desc,detail)
    return b
  }
  function links(box,walking=false){
    if(box.querySelector('.vLinks187'))return
    const row=el('div',box)
    row.className='vLinks187'
    const alone=box===panel
    const first=box.querySelector('#walkVillage,#explore44')
    if(!alone&&first){
      let holder=first
      while(holder.parentNode&&holder.parentNode!==box)holder=holder.parentNode
      holder.before(row)
    }
    const target=alone?()=>mapList():()=>active63?start63():journey44()
    const from=()=>alone?T('Places','地點'):T('Menu','選單')
    const visitor=VillageMyth.visitor()
    artButton(row,'homeEntry187',label(),walking?T('Walk home','步行回家'):T('Outfits & buddies','服裝與伙伴'),()=>walking?VillageAtlas.walk('cottage'):open(null,target,from),()=>at(0,26,.34,A.cottage))
    artButton(row,'dragonEntry187',myth(),walking?T('Walk to the square','步行往廣場'):VillageMyth.summary(visitor),()=>walking?VillageAtlas.walk('dragon'):VillageMyth.hall(visitor,target,from),()=>at(0,4,.345,()=>A.dragon(visitor)))
  }
  function hud(){
    let b=$('#cottage187')
    if(!b){
      b=button('',()=>open(),document.body)
      b.id='cottage187'
      art(b,42,38,()=>at(21,34,.216,A.cottage))
      el('span',b)
    }
    b.querySelector('span').textContent=label()
    b.ariaLabel=label();b.title=label()
    b.hidden=!!trail12
  }
  const interiorInk='#62382f'
  function cupboard(){
    const k=interiorInk
    rect(-21,-21,42,46,4,'#a8603b',k,2.5)
    rect(-18,-17,36,38,3,grad(-17,38,'#ffce7e','#eb9657'),k,2)
    rect(-24,-25,48,7,3,'#cd7648',k,2.3)
    line(0,-17,0,21,k,2)
    for(let x of [-4,4])oval(x,6,2.4,2.4,'#ffe79a',k,1)
    oval(9,-7,6,8,'#91dad5',k,1.6);line(6,-6,10,-10,'white',2.2)
    path('M-16 -10 L-12 -14 H-7 L-3 -10 L-5 -6 L-6 -8 V-2 H-13 V-8 L-14 -6Z','#23857f',k,1.1)
  }
  function chest(){
    const k=interiorInk
    rect(-23,-17,46,39,6,'#c5743c',k,2.5)
    rect(-23,-14,46,15,5,'#a14d33',k,2)
    rect(-22,-5,44,10,5,'#6c3731')
    for(let i=0;i<3;i++)at((i-1)*12,i===1?-11:-6,.52,()=>A.stone(i))
    rect(-24,-1,48,6,2,'#ffce51',k,2)
    rect(-5,1,10,11,3,'#ffe477',k,1.8);oval(0,6,1.6,2,k)
    for(let x of [-18,18])rect(x-2,5,5,16,1,'#fbb948',k,1.6)
    A.spark(15,-17,.7)
  }
  function interior(stones,badges){
    const k=interiorInk
    rect(0,0,360,165,1,grad(0,165,'#ffc588','#fff2c3','#fcc377'))
    for(let j=0;j<=360;j+=16)line(j,0,j,119,'#ffdb9a',3)
    rect(0,106,360,12,0,'#bc6a40',k,2)
    rect(0,118,360,47,0,grad(118,46,'#d88d59','#ffc88a'))
    for(let x=0;x<=360;x+=36)line(x,118,(x-180)*1.3+180,167,'#ba6943',1.6)
    for(let y of [134,152])line(0,y,360,y,'#c67c4c',2)
    rect(123,6,114,88,19,'#ae633b',k,3)
    rect(130,12,100,73,16,grad(12,72,'#6bc3de','#d5faf1','#fff4c5'),k,2)
    oval(207,34,12,12,'#fff8b0')
    for(let [x,y] of [[151,28],[192,52],[212,58]])oval(x,y,15,4,'#fff8ef')
    path('M131 66 Q152 42 185 65 Q198 50 229 66 V78 H131Z','#83b861')
    line(180,11,180,83,'#89432e',5);line(130,47,230,47,'#89432e',4)
    for(let s of [1,-1])at(180,0,1,()=>{
      g.scale(s,1)
      path('M58 -2 H20 Q27 36 49 44 Q36 65 40 91 H68 Q61 76 63 45 V-2Z','#339387','#1e5750',2.5)
      path('M45 0 Q47 32 56 43 Q47 75 52 87',null,'#67c5a4',3)
      line(48,45,64,45,'#ffc859',5)
    })
    // Pupil's own stone collection on the shelf at home.
    rect(248,47,107,7,3,'#b46141',k,2)
    for(let i=0;i<5;i++)at(260+20*i,35,.415,()=>A.stone(i,!stones[i]))
    at(62,73,2.05,cupboard)
    at(298,103,1.55,chest)
    for(let i=0;i<Math.min(3,badges);i++){
      const x=278+i*20
      path('M'+(x-6)+' 54h12l-2 14h-8Z','#b95351',k,1)
      oval(x,68,6,6,'#ffbb39',k,1.5);star(x,68,4,'#fff2be')
    }
    oval(181,139,101,20,'#985345')
    oval(181,136,100,19,'#268277',k,2)
    oval(181,136,90,15,null,'#fff1bb',2)
    for(let j=0;j<5;j++)star(134+j*24,147,3.2,'#f7c95c')
    oval(180,133,42,8,'#174c5270')
    at(180,136,1,()=>bear(0,0,0,1,true,buddy))
  }
  function open(note=null,parent,caption){
    if(parent!==undefined||!inside())returnHome=parent?{fn:parent,label:caption}:null
    const root=page187(label(),'house',returnHome?.fn,returnHome?.label)
    const stones=VillageMyth.collection(),medals=awards()
    const n=stones.filter(Boolean).length
    art(root,360,165,()=>interior(stones,medals.list.length)).className='vMural187'
    const row=el('div',root);row.className='vGreeting187'
    el('strong',row,T('Welcome home, ','歡迎回家，')+nameOf(buddy)+'!')
    el('span',row,grade())
    if(note||!saved)message(root,note||T('Your changes will only last while this page is open.','更改只能保留至關閉此頁為止。'))
    const grid=el('div',root);grid.className='vGrid187'
    artButton(grid,'closet187',T('Wardrobe','衣櫃'),T('Try an outfit','試穿服裝'),dress,cupboard)
    artButton(grid,'friends187',T('Buddies','伙伴'),T('Choose a friend','選擇同行伙伴'),friends,()=>at(0,27,.53,()=>bear(0,0,0,1,true,(buddy+1)%10)))
    artButton(grid,'treasure187',treasure(),T(n+'/5 stones · '+medals.list.length+(medals.list.length===1?' badge':' badges'),n+'/5 顆寶石 · '+medals.list.length+' 枚徽章'),()=>display(),chest)
    artButton(grid,'rooms187',T('My rooms','我的房間'),T('Decorate & invite','佈置與邀請'),()=>{room();frame('rooms',()=>open(),label())},()=>at(0,26,.355,A.cottage))
    const v=VillageMyth.visitor()
    artButton(root,'story187',myth(),VillageMyth.summary(v),()=>VillageMyth.hall(v,()=>open(null,returnHome?.fn,returnHome?.label),label),()=>at(0,4,.35,()=>A.dragon(v)))
    const leave=button(T('Return to the village','返回村莊'),()=>dlg.close(),root)
    leave.className='vPlain187'
  }
  function message(root,str){
    const box=el('p',root,str);box.setAttribute('role','status');box.className='vMsg187'
    return box
  }
  function inside(){return ['house','friends','treasures','wardrobe','rooms','dressing'].includes(scene)}
  let fitting=null
  const coats=[
    ['My usual outfit','原來的服裝'],
    ['Sunrise jacket','晨曦外套','#f9a749','#af492a','#fff1ac','#914226'],
    ['River sailor','小水手服','#54c3dd','#214d94','#fff9d9','#1b4066'],
    ['Forest cape','森林斗篷','#61bd70','#146d5e','#d4ef8d','#205545']
  ]
  const worn=id=>{const c=state.coats187?.[id];return Number.isInteger(c)&&coats[c]?c:0}
  function layer(id,base){
    const n=fitting&&id===buddy?fitting.n:(id===tryId&&draft&&dlg.open?0:worn(id))
    return n?'coat187-'+n:base
  }
  function outfit(n,s,rear){
    const [, ,a,b,piping,edge]=coats[n]
    g.save()
    g.scale(1-s*.14,1)
    if(n===3){
      path('M-69 -146Q-89 -100 -111 -46Q-47 -25 0 -34Q60 -24 111 -46Q88 -99 69 -146Z',grad(-148,120,a,b),edge,7)
      path('M-103 -56Q-53 -41 0 -47Q53 -41 103 -56',null,piping,7)
    }else{
      path('M-71 -144Q-95 -92 -71 -54Q0 -26 71 -54Q95 -92 71 -144Z',grad(-150,116,a,b),edge,7)
      path('M-70 -66Q0 -41 70 -66',null,piping,8)
    }
    const x=(rear?-1:1)*s*50
    if(n===1){
      if(!rear){
        line(x,-133,x,-46,edge,6)
        for(const y of [-91,-65])oval(x,y,7,7,piping,edge,3)
        path('M-55 -93L-22 -89L-24 -72Q-47 -65 -55 -77Z','#f5b846',edge,4)
      }else{
        oval(x,-92,21,21,piping)
        for(let i=0;i<8;i++)at(x,-92,1,()=>{g.rotate(i*pi/4);line(26,0,32,0,piping,5)})
      }
      oval(0,-132,81,20,'#f9ca60',edge,6)
    }else if(n===2){
      path('M-77 -139Q-48 -97 '+x+' -85Q66 -110 77 -139Z',piping,edge,6)
      path('M-60 -131Q-23 -107 '+x+' -102L57 -131',null,b,5)
      if(!rear){
        path('M'+x+' -101l-13 27 13 10 13 -10Z','#f65e43','#912e2b',4)
        oval(x,-98,12,9,'#ff8a5e','#912e2b',4)
      }else line(-62,-74,62,-74,piping,6)
    }else{
      path('M-76 -143Q-46 -90 0 -96Q57 -92 76 -143Z',piping,edge,6)
      at(x,-90,1,()=>{
        path('M-13 13 Q-30 -16 21 -29 Q26 12 -13 13Z','#92d76e',edge,5)
        line(-15,17,11,-12,edge,4)
      })
    }
    g.restore()
  }
  function dress(){
    const title=T('Wardrobe','衣櫃')
    const root=page187(title,'dressing',()=>open(),label())
    let n=worn(buddy)
    const mirror=el('div',root);mirror.className='vMirror187'
    const name=el('strong',root);name.className='vCoatName187';name.role='status'
    function model(k,x,y,scale,direction=0){
      fitting={n:k}
      try{at(x,y,scale,()=>bear(direction,0,0,1,false,buddy))}finally{fitting=null}
    }
    const group=el('div',root);group.className='vCoats187';group.role='group'
    group.ariaLabel=T('Try on an outfit','試穿服裝')
    const buttons=[]
    function show(){
      mirror.replaceChildren()
      art(mirror,360,134,()=>{
        rect(0,0,360,134,12,grad(0,134,'#fae9bb','#ffdb9f'))
        rect(0,99,360,35,0,'#c07c50')
        for(let x=0;x<360;x+=44)line(x,100,x+(x-180)/6,134,'#975233',1.6)
        for(let j=0;j<3;j++){
          let x=70+110*j
          rect(x-51,7,102,106,32,'#b87242','#7b442d',2)
          rect(x-47,11,94,98,28,grad(9,100,'#9dd6e3','#f4fbf1'),'#ffe8a7',2)
          line(x-36,37,x-24,22,'#fff8dd',3);line(x-38,46,x-21,27,'#fff8dd',1.8)
          oval(x,114,47,9,'#19665a','#ffdd8a',2)
          model(n,x,114,j===1?1.01:.87,[2,0,4][j])
        }
      })
      name.textContent=nameOf(buddy)+' · '+coats[n][+zh]
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)))
    }
    coats.forEach((c,i)=>{
      const b=button('',()=>{n=i;show()},group,0,n===i)
      b.dataset.coat187=i;buttons.push(b)
      art(b,72,63,()=>model(i,36,58,.55))
      el('span',b,c[+zh])
    })
    show()
    el('p',root,T('These looks are free in the village. Your lesson outfit stays the same.','村莊服裝可免費穿着，不會改變課堂服裝。'))
    const apply=button(T('Wear in the village','穿上這套服裝'),()=>{
      if(!root.isConnected)return
      ;(state.coats187??={})[buddy]=n
      save();idleFrames.clear();paint()
      open(saved?T('Wearing ','已穿上')+coats[n][+zh]+T('.','。'):null)
    },root)
    apply.id='wear187';apply.className='vGo187'
    const opts=el('div',root);opts.className='vGrid187'
    button(T('More outfits & hats','更多服裝及帽子'),wardrobe,opts).id='more187'
    button(T('Cancel','取消'),()=>open(),opts).id='undo187'
  }
  function wrapCloset(){
    frame('wardrobe',()=>open(),label())
    const cancel=button(T('Cancel · Keep my outfit','取消 · 保留原來的服裝'),()=>open())
    cancel.id='cancel187';cancel.className='vPlain187'
  }
  function friends(){
    const root=page187(T('Choose a buddy','選擇伙伴'),'friends',()=>open(),label())
    el('p',root,T('Each friend keeps their own outfit and rooms. You keep every badge and stone.','每位伙伴都有自己的衣服和房間。換伙伴後，所有徽章和寶石都會保留。'))
    const box=el('div',root);box.className='vBuddies187'
    for(let id=0;id<10;id++){
      const b=button('',()=>{
        if(id!==buddy){
          buddy=id;params.set('learner',String(id));idleFrames.clear()
          save();ui();paint()
        }
        open(saved?T(nameOf(id)+' is coming with you!',nameOf(id)+'會跟你一起出發！'):null)
      },box,0,id===buddy)
      b.dataset.buddy187=id
      art(b,90,87,()=>at(45,80,.7,()=>bear(0,0,0,1,id===buddy,id)))
      el('span',b,(id===buddy?'✓ ':'')+nameOf(id))
    }
  }
  function awards(){
    const list=[]
    for(let y=1;y<=6;y++){
      const level=T('P'+y,'小'+'一二三四五六'[y-1])
      for(const [i,host] of hosts9.entries())if(state.hands?.[y+'-'+host]?.won){
        list.push({id:'work-'+y+'-'+host,level,title:activityName(i),detail:T('Completed three workshop jobs with ','完成三項體驗坊工作。伙伴為')+nameOf(host)+T('.','。'),host})
      }
      for(const host of fairs)if(state.fairs?.[y+'-'+host]?.badge){
        list.push({id:'fair-'+y+'-'+host,level,title:fairName(host),detail:T('Completed all three fair tasks with ','完成全部三項攤位任務。伙伴為')+nameOf(host)+T('.','。'),host})
      }
    }
    const villageCount=list.length
    let available=false
    try{
      // Read the same shared badge profile as the lessons. Never evaluate or grant a badge here.
      const profile=window.MathQuizBadgeStore?.readProfile(localStorage,buddy,params.has('learnTest')||params.has('badgeTest'))
      if(profile&&window.MathQuizBadgeData){
        available=true
        for(let entry of MathQuizBadgeData.badges){
          const row=profile.earned[entry.id]
          if(row)list.push({id:entry.id,level:T('Lesson','課堂'),title:entry.name[+zh],detail:entry.earned[+zh]+' · '+MathQuizBadgeData.formatDate(row.at,zh?'zh':'en'),lesson:true})
        }
      }
    }catch{}
    return {list,available,villageCount}
  }
  function medal(parent,entry){
    if(entry.lesson){
      const span=el('span',parent);span.ariaHidden='true'
      // Badge artwork comes exclusively from the fixed lesson catalogue.
      span.innerHTML=MathQuizBadgeData.seal(entry.id,true)
      return
    }
    art(parent,80,80,()=>{
      path('M12 12 H33 L52 62 L42 78 L32 67 L20 74 L24 46Z','#c94546','#8c4232',2)
      path('M47 10 H68 L55 46 L61 72 L47 67 L40 78 L28 59Z','#218982','#1a5655',2)
      oval(40,34,31,31,grad(3,62,'#ffe890','#e39729'),'#834524',3)
      oval(40,34,25,25,'#fff1c4','#b57934',2)
      at(40,54,.405,()=>bear(0,0,0,1,true,entry.host,0))
      star(40,61,7,'#fff6bf')
    })
  }
  function display(pick,parent,caption){
    const root=page187(treasure(),'treasures',parent||(()=>open()),caption||label())
    const gems=VillageMyth.collection(),{list,available}=awards()
    const head=el('div',root);head.className='vGreeting187'
    el('strong',head,T('Dragon stones','元素龍寶石'))
    el('span',head,gems.filter(Boolean).length+' / 5')
    const row=el('div',root);row.className='vStones187'
    const info=el('div',root)
    info.className='vInfo187';info.setAttribute('aria-live','polite')
    const tiles=[]
    function show(i){
      for(const [j,b] of tiles.entries())b.setAttribute('aria-pressed',i===j)
      const title=VillageMyth.stone(i),host=VillageMyth.name(i),record=gems[i]
      info.replaceChildren()
      const pic=el('div',info)
      art(pic,100,100,()=>at(50,53,.508,()=>A.dragon(i,0,!!record)))
      const words=el('div',info)
      el('strong',words,title)
      el('p',words,record?
        T('Earned with 10/10 in P'+record.year+'. Your stone stays here on every replay.','在小'+'一二三四五六'[record.year-1]+'取得滿分 10 分。重玩後寶石仍會保留。'):
        T('Answer all 10 correctly on your first try with the '+host+'.','接受'+host+'的試煉，10 題全部一次答對。'))
      const play=button(T('Meet the ','迎接')+host,()=>parent?parent(i):VillageMyth.hall(i,()=>display(i),treasure),words)
      play.id='meet187'
    }
    for(let i=0;i<5;i++){
      const b=button('',()=>show(i),row)
      b.dataset.stone187=i;b.dataset.owned=gems[i]?'yes':'no'
      b.ariaLabel=VillageMyth.stone(i)+' · '+(gems[i]?T('Earned','已獲得'):T('Not yet earned','尚未獲得'))
      tiles.push(b)
      art(b,66,87,()=>{
        const c=A.colours[i]
        rect(5,61,56,18,4,'#7c4761','#452d43',2);rect(3,59,60,7,3,'#e3ae65','#472e3a',2)
        oval(33,58,24,4,gems[i]?c[2]:'#9b7274')
        if(gems[i]){
          const light=g.createRadialGradient(33,31,7,33,31,34)
          light.addColorStop(0,c[3]);light.addColorStop(1,c[1]+'00')
          oval(33,31,33,33,light)
          A.spark(58,16,.54);A.spark(8,36,.39)
        }
        at(33,31,.9,()=>A.stone(i,!gems[i]))
        if(gems[i])star(33,72,5,'#fff6b6')
        else{rect(29,71,8,6,1,'#edd3ba');oval(33,70,2.4,3,null,'#edd3ba',1.8)}
      })
      el('span',b,VillageMyth.short(i))
    }
    show(pick??Math.max(0,gems.findIndex(Boolean)))
    const title=el('div',root);title.className='vGreeting187'
    el('strong',title,T('My badges','我的徽章'));el('span',title,String(list.length))
    if(!available)message(root,T('Lesson badges could not be read here. Your saved badges are unchanged.','目前無法讀取課堂徽章，已儲存的徽章不受影響。'))
    if(!list.length){
      el('p',root,T('Complete three jobs at a workshop or a fair stall to hang your first badge here.','在體驗坊或攤位完成三項任務，便可在這裏掛上第一枚徽章。'))
      const go=el('div',root);go.className='vGrid187'
      button(T('Workshops','體驗坊'),handsHub,go)
      button(T('Fair stalls','攤位'),fairMenu,go)
    }else{
      const detail=el('p',root);detail.className='vBadgeText187';detail.setAttribute('role','status')
      const box=el('div',root);box.className='vBadges187'
      let selected=null
      for(const entry of list){
        const b=button('',()=>{
          if(selected)selected.setAttribute('aria-pressed','false')
          selected=b;b.setAttribute('aria-pressed','true')
          detail.textContent=entry.title+' · '+entry.detail
          b.after(detail)
        },box,0,false)
        b.dataset.badge187=entry.id
        medal(b,entry)
        el('small',b,entry.level)
        el('span',b,entry.title)
      }
      detail.textContent=T('Choose a badge to see what you did.','點選徽章，重溫成就。')
    }
    button(label(),()=>open(),root).className='vPlain187'
  }
  return {links,hud,open,layer,outfit,display,friends,cleanup,back,inside,wrapCloset,awards,page:page187,message,label,myth,treasure}
})()
