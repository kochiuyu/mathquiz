/* One optional way to serve the existing pie slot, using the pupil's own
   farm and current Restaurant shift. No global currency, seeds or new map lots. */
window.VillagePieKitchen197=(()=>{
  'use strict'
  const art197=window.KitchenScene197,math=window.PieRecipe197
  const valid=k=>Number.isSafeInteger(k)&&k>=0
  const now=()=>state.rainbow?.[year]
  const name=()=>T('Restaurant','餐廳')
  const steps=()=>T(['Gather','Bake','Serve'],['採收','烘焙','上菜'])
  const recipe=()=>T('1 pie needs 2 berries and 1 egg.','每個批用 2 粒士多啤梨和 1 隻雞蛋。')
  const pantry=()=>T('The Bakery supplies flour and butter.','麵粉和牛油由麵包店供應。')
  const units=(n,i)=>i===0?T(n+(n===1?' berry':' berries'),n+' 粒士多啤梨'):T(n+(n===1?' egg':' eggs'),n+' 隻雞蛋')
  const pair=(a,b)=>[units(a,0),units(b,1)].join(' · ')
  const spare=(t,s)=>s.map((n,j)=>n>(j?t.e:t.b)?units(n-(j?t.e:t.b),j):'').filter(Boolean).join(T(' and ','和'))
  const stock=(t,demo=false)=>{
    if(demo)return [t.stockB,t.stockE]
    const s=now()?.farm14?.stock
    return [1,2].map(i=>valid(s?.[i])?s[i]:0)
  }
  const short=(t,s)=>[Math.max(t.b-s[0],0),Math.max(t.e-s[1],0)]
  const missing=([b,e])=>[b?T(`Pick ${b} more ${b===1?'berry':'berries'}`,`再採 ${b} 粒士多啤梨`):'',
    e?T(`Collect ${e} more ${e===1?'egg':'eggs'}`,`再取 ${e} 隻雞蛋`):''].filter(Boolean).join(' · ')
  function info(){
    const b=now(),c=b?.career24,p=b?.table197
    const unlocked=!!(c&&(c.round?.[1]>0||c.shops?.[1]?.length===3))
    const learned=!!c?.lessons?.includes(2),done=!!c?.shops?.[2]?.includes(2)
    const round=c?.round?.[2]??0,can=!!(unlocked&&learned&&!done&&valid(round)&&Array.isArray(c.shops?.[2]))
    const live=!!(can&&p?.v===1&&p.round===round&&valid(p.step)&&p.step<=3)
    return {b,c,p,unlocked,learned,done,round,can,live}
  }
  function inProgress(){return info().live}
  function packed(){
    const {live,round}=info()
    if(!live)return false
    const t=math.ticket(year,round)
    return !short(t,stock(t)).some(Boolean)
  }
  function fresh(){
    try{return localStorage.getItem(key)===lastSaved11}catch{return false}
  }
  // The one existing save call records both the wallet's source (the order)
  // and BOTH ingredient counts. On failure leave the old ticket usable.
  function persist(change,undo){
    if(!fresh())return false
    const previous=lastSaved11,oldRound=state.rounds[year],oldBuddy=state.buddy
    change()
    save()
    if(saved)return true
    undo()
    state.rounds[year]=oldRound;state.buddy=oldBuddy;lastSaved11=previous
    return false
  }
  function newOrder(t){
    const {b,can,round,live}=info()
    if(!can||live||t.y!==year||round!==t.round)return false
    const prior=b.table197
    return persist(()=>{b.table197={v:1,round,step:0}},()=>{
      if(prior===undefined)delete b.table197
      else b.table197=prior
    })
  }
  function onTicket(t,i){
    const {p,live,round}=info()
    return live&&t.y===year&&round===t.round&&p.step===i
  }
  function advance(t,i){
    if(i>=3||!onTicket(t,i))return false
    const p=now().table197
    return persist(()=>{p.step=i+1},()=>{p.step=i})
  }
  function serve(t){
    if(!onTicket(t,3))return false
    const {b,c,p}=info(),f=b.farm14,served=c.shops[2]
    const [berries,eggs]=stock(t)
    if(!Array.isArray(f?.stock)||berries<t.b||eggs<t.e||served.includes(2)||served.length>=3)return false
    const oldMiss=c.miss?.['2:2']
    return persist(()=>{
      f.stock[1]=berries-t.b;f.stock[2]=eggs-t.e
      served.push(2)
      if(c.miss)delete c.miss['2:2']
      delete b.table197
    },()=>{
      f.stock[1]=berries;f.stock[2]=eggs;served.pop()
      if(oldMiss!==undefined)c.miss['2:2']=oldMiss
      b.table197=p
    })
  }
  function cancelOrder(){
    const {b,p,live}=info()
    return live&&persist(()=>{delete b.table197},()=>{b.table197=p})
  }
  const node=(tag,box,cls='',text='')=>{
    const n=el(tag,box,text)
    if(cls)n.className=cls
    return n
  }
  function act(box,id,text,fn,style=''){
    const btn=button(text,()=>{
      // Both disconnected controls and repeated taps on the old scene are inert.
      if(!btn.isConnected||btn.disabled||!dlg.open||!panel.contains(btn))return
      fn(btn)
    },box)
    btn.type='button';btn.dataset.vt=id;btn.className=('vtBtn '+style).trim()
    return btn
  }
  function goWalk(where){
    if(active63)growingVisit=year
    active63=false
    exit79()
    window.VillagePause?.resume()
    VillageAtlas.walk(where)
  }
  function entry(box,source){
    if(box.querySelector('[data-vt="entrance"]'))return
    const {live,done,can}=info()
    const wrap=node('div',box,'vtEntry')
    wrap.dataset.from=source
    const btn=act(wrap,'entrance','',()=>open(source),'vtDoor')
    art197.routeIcon(btn,live?'basket':source==='counter'?'pie':source==='farm'?'basket':'terrace')
    const cap=node('span',btn,'vtDoorCap')
    node('strong',cap,'',source==='counter'?T('Bake a berry pie','焗士多啤梨批'):name())
    let cue=live?T('Continue Otter’s order','繼續水獺的訂單'):source==='counter'&&can?T('Use berries and eggs from your farm','用自己農場的士多啤梨和雞蛋'):
      done?T('Practise a new order','練習新訂單'):T('From farm to table','從農場到餐桌')
    node('span',cap,'',cue)
    node('span',btn,'vtArrow','›').ariaHidden='true'
    if(source==='bakery')box.querySelector('.roomMore,.nav56')?.before(wrap)
    if(source==='village'||source==='places'){
      const row=box.querySelector('.vLinks187')
      if(row&&row.parentElement===box)row.after(wrap)
    }
  }
  function map(box,z){
    box.querySelector('.vtAtlas')?.remove()
    if(z!==2)return
    const wrap=node('div',box,'vtAtlas')
    const title=node('div',wrap,'vtMapLabel')
    art197.routeIcon(title,'terrace')
    const words=node('div',title)
    node('strong',words,'',name())
    node('span',words,'',T('Beside the Bakery','麵包店旁'))
    const btn=act(wrap,'walk-restaurant',T('Walk there','步行前往'),()=>goWalk('restaurant'),'vtLight')
    btn.ariaLabel=T('Walk to Restaurant','步行到餐廳')
    act(wrap,'play-restaurant',T('Visit ›','進入 ›'),()=>open('map'),'vtMint').ariaLabel=T('Enter Restaurant','進入餐廳')
  }
  function bringIntoView(n){
    n.focus({preventScroll:true})
    n.scrollIntoView({block:'center',behavior:quiet?'instant':'smooth'})
  }
  function farm(f){
    if(!inProgress())return
    const t=math.ticket(year,info().round),s=stock(t),lack=short(t,s),more=lack.some(Boolean)
    const root=node('section',panel,'vtFarm')
    root.ariaLabel=T('Restaurant order','餐廳訂單')
    const h=node('div',root,'vtFarmTitle')
    art197.routeIcon(h)
    const titles=node('div',h)
    node('strong',titles,'',T('Otter’s basket','水獺的食材籃'))
    const picked=Math.min(t.b,s[0]),eggs=Math.min(t.e,s[1])
    node('span',titles,'',T(`Berries ${picked}/${t.b} · Eggs ${eggs}/${t.e}`,`士多啤梨 ${picked}/${t.b} · 雞蛋 ${eggs}/${t.e}`))
    const plot=node('div',root,'vtPlot')
    art197.fieldstrip(plot,f,lack)
    // The arrows in the picture take the pupil to the original farm tasks.
    // The stock, seed, answer and harvest logic still belong to the farm.
    function pointAt(key,title,center,width,getControl){
      const e=act(plot,key,'',()=>{
        if(!inProgress()||!fresh()||now()?.farm14!==f)return open('farm',true)
        const base=getControl()
        if(base&&base.isConnected&&!base.disabled)base.click()
      },'vtPickFarm')
      e.setAttribute('aria-label',title);e.title=title
      e.style.left=(center-width/2)*100/490+'%'
      e.style.width=width*100/490+'%'
    }
    if(lack[0])f.beds.forEach((id,j)=>{
      if(!art197.markedBed(f.beds,j))return
      const label=id===1?T('Water and harvest berries','澆水收成士多啤梨'):
        id===0?T('Harvest carrots to free a bed','收成紅蘿蔔以騰出空地'):T('Plant berries','種士多啤梨')
      pointAt('tend-'+j,label+T(' · Bed ',' · 田地 ')+(j+1),72+105*j,103,
        ()=>panel.querySelectorAll('.bed14')[j]?.querySelector('button:last-child'))
    })
    if(lack[1])pointAt('feed',T('Collect eggs from the hen','向母雞收集雞蛋'),410,148,
      ()=>panel.querySelector('.grid button.vtTarget'))
    const extra=spare(t,s)
    node('strong',root,'vtFarmNote',more?missing(lack):extra?
      T(`Ready! You’ll keep ${extra}.`,`食材齊備！上菜後還有 ${extra}。`):T('All packed!','食材齊備！'))
    if(more)node('span',root,'vtFarmTap',T('Tap a yellow arrow in the picture.','按圖中的黃色箭嘴。'))
    const actions=node('div',root,'vtRow')
    if(more){
      act(actions,'find-supplies',lack[0]?(f.beds.includes(1)?T('Water berries ↓','澆水收成 ↓'):f.beds.includes(-1)?T('Plant berries ↓','種士多啤梨 ↓'):T('Free a bed ↓','先收成 ↓')):T('Feed chick ↓','餵小雞 ↓'),
        ()=>{const target=panel.querySelector('.vtTarget');if(target)bringIntoView(target)},'vtMain')
    }else act(actions,'walk-restaurant',T('Walk with basket','提籃步行'),()=>goWalk('restaurant'),'vtLight')
    act(actions,'back-order',more?T('View order','查看訂單'):T('To the kitchen ›','前往廚房 ›'),()=>open('farm',true),more?'vtLight':'vtMain')
  }
  function focusFarm(f,box){
    if(!inProgress()){entry(panel,'farm');return}
    const t=math.ticket(year,info().round),[b,e]=short(t,stock(t))
    if(b){
      // Use the original controls, harvest rules and maths. All three beds
      // remain usable, even when a carrot has to be harvested first.
      const rows=panel.querySelectorAll('.bed14')
      let i=f.beds.indexOf(1)
      if(i<0)i=f.beds.indexOf(-1)
      const target=rows[Math.max(0,i)]?.querySelector('button:last-child')
      if(target)target.classList.add('vtTarget')
    }
    if(e)box.querySelector('button')?.classList.add('vtTarget')
  }
  // Called only from the original harvest success screen while a ticket is open.
  function harvest(id,n){
    if(!inProgress()||![1,2].includes(id))return
    const t=math.ticket(year,info().round),lack=short(t,stock(t))
    const box=node('div',panel,'vtFarm')
    art197.picked(box,id,n)
    node('strong',box,'vtFarmNote',lack.some(Boolean)?missing(lack):T('All packed!','食材齊備！'))
    if(!lack.some(Boolean))act(box,'back-order',T('Take the basket to the kitchen ›','把食材籃帶到廚房 ›'),()=>open('farm',true),'vtMain')
  }
  const practiceRounds=new Map()
  function open(origin='village',resume=false){
    const currentYear=year
    // Only the file adapter can declare a permanently unavailable storage
    // handle. A changed online profile must still stop every write.
    const readOnly=offline&&window.MQPupil?.localPracticeOnly===true
    let view='lobby',practice=false,step=0,ticket=null,receipt=null
    let sessionDraft='',showHint=false,tried=false,given=0
    const rootValid=root=>root.isConnected&&dlg.open&&currentYear===year&&panel.contains(root)
    function backLabel(){
      return ({shops:T('My businesses','我的店舖'),counter:T('Counter','櫃檯'),bakery:T('Bakery','麵包店'),farm:T('Farm','農場'),
        guide:T('Village guide','村莊指南'),map:T('Village map','村莊地圖'),places:T('Places','地點')})[origin]||T('My village','我的村莊')
    }
    function backToOrigin(){
      switch(origin){
        case 'shops':return shops24()
        case 'counter':return counter24(2)
        case 'bakery':return inside56(0)
        case 'farm':return show14(0)
        case 'guide':return guide23(2)
        case 'map':return VillageAtlas.show()
        case 'places':return mapList()
        default:return active63?start63():villageStart()
      }
    }
    function change(next){
      view=next;given=0
      sessionDraft='';showHint=false;tried=false
      render()
    }
    function landing(){
      practice=false;step=0;ticket=null;receipt=null
      change('lobby')
    }
    function beginPractice(){
      practice=true
      ticket=math.ticket(year,practiceRounds.get(year)||0)
      step=0;change('ask')
    }
    function resumeReal(){
      const {p,can,live,round}=info()
      if(!can)return landing()
      practice=false;ticket=math.ticket(year,round)
      if(!live&&!newOrder(ticket))return change('blocked')
      step=live?p.step:0
      if(!fresh())return change('blocked')
      if(short(ticket,stock(ticket)).some(Boolean))return change('short')
      change(step===3?'review':'ask')
    }
    function shell(title,summary,key,group=-1){
      head11(name())
      // Limit every visual rule to the current room; page() removes this child.
      const root=node('section',panel,'vt197')
      root.dataset.stage=view;root.dataset.year=String(year)
      root.dataset.mode=practice?'practice':'farm'
      if(ticket)root.dataset.step=String(step)
      const bar=node('div',root,'vtToolbar')
      const back=act(bar,'back',view==='lobby'?'‹ '+backLabel():'‹ '+T('Orders','訂單'),view==='lobby'?backToOrigin:landing,'vtQuiet')
      back.ariaLabel=view==='lobby'?T('Back to ','返回')+backLabel():T('Back to Restaurant','返回餐廳')
      if(view==='lobby'){
        const gradeBox=node('select',bar,'vtGrade')
        gradeBox.ariaLabel=T('Year','年級')
        for(let j=1;j<=6;j++)gradeBox.add(new Option(grade22(j),String(j),j===year,j===year))
        gradeBox.onchange=()=>{
          if(!rootValid(root)||!/^[1-6]$/.test(gradeBox.value)||+gradeBox.value===year)return
          if(!readOnly&&!fresh())return change('blocked')
          stop();growingVisit=false;year=+gradeBox.value;celebrate=0;loadRound();active63=guided63();ui();open('village')
        }
      }else node('span',bar,'vtBadge',grade()+' · '+(practice?T('Practice','練習'):T('Farm order','農場訂單')))
      act(bar,'language',T('中文','English'),()=>{zh=!zh;ui();render()},'vtQuiet')
      if(key)art197.scene(root,key,ticket||{},practice,ticket?short(ticket,stock(ticket,practice)):[])
      if(group>=0){
        const phases=node('ol',root,'vtPhases');phases.ariaLabel=T('Order steps','訂單步驟')
        steps().forEach((txt,i)=>{
          const complete=i<group||(view==='review'&&i===group)
          const n=node('li',phases,complete?'vtPast':i===group?'vtNow':'')
          if(i===group)n.setAttribute('aria-current','step')
          node('span',n,'',complete?'✓':String(i+1));n.append(txt)
        })
      }
      const body=node('div',root,'vtBody')
      const head=node('div',body,'vtHeading')
      const titleNode=node('h3',head,'',title)
      titleNode.tabIndex=-1;titleNode.focus({preventScroll:true})
      if(summary)node('p',head,'vtDesc',summary)
      const content=node('div',body,'vtContent')
      return {root,body,head,content}
    }
    function basket(box,t,s,deduct=false){
      const el=node('div',box,'vtStock')
      const line=node('div',el,'vtStockTitle')
      art197.routeIcon(line)
      node('strong',line,'',practice?T('Practice basket','練習食材籃'):T('Farm basket','農場食材籃'))
      const labels=T(['Berries','Eggs'],['士多啤梨','雞蛋'])
      const nums=[t.b,t.e]
      for(let i of [0,1]){
        const row=node('div',el,'vtStockLine')
        node('span',row,'',(i?'🥚 ':'🍓 ')+labels[i])
        if(deduct)node('b',row,'',s[i]+' − '+nums[i]+' = '+(s[i]-nums[i]))
        else node('b',row,s[i]<nums[i]?'vtLow':'',Math.min(s[i],nums[i])+' / '+nums[i]+(s[i]<nums[i]?'':' ✓'))
      }
      const extra=spare(t,s)
      node('span',el,'vtSmall',deduct?(practice?T('In the basket − used = left','原有 − 用去 = 餘下'):T('On the farm − used = left','農場存貨 − 用去 = 餘下')):T('In the basket / needed','籃中數量 / 需要'))
      if(!deduct&&extra)node('span',el,'vtSmall',T('Extra on the farm · ','農場餘下 · ')+extra)
      return el
    }

    function lobby(){
      const {unlocked,done,learned,live,can,c,p,round}=info()
      const t=math.ticket(year,valid(round)?round:0),s=stock(t)
      const {head,content}=shell(T('From farm to table','從農場到餐桌'),
        T('Otter is here for lunch. Can you make berry pies with Panda?','水獺來吃午餐了。你能和熊貓一起做士多啤梨批嗎？'),'welcome')
      node('p',head,'vtRecipe',recipe()+' '+pantry())
      if(can&&!readOnly){
        node('div',content,'vtTag',T(`Shift ${round+1} · ${t.n} berry pies`,`第 ${round+1} 班 · ${t.n} 個士多啤梨批`))
        basket(content,t,s)
        const lack=short(t,s),more=lack.some(Boolean)
        if(more)node('div',content,'vtNeed',missing(lack))
        node('p',content,'vtSmall',T('Serving uses the ingredients for one pie order and earns 2 shop coins.','上菜時才扣除食材，完成一張批的訂單，賺取 2 枚店舖金幣。'))
        const action=!live?T('Start farm order ›','開始農場訂單 ›'):more?T('Gather ingredients ›','收集食材 ›'):
          !p.step?T('Cook with this basket ›','用這籃食材下廚 ›'):p.step===3?T('Review before serving ›','上菜前核對 ›'):
            T('Continue order','繼續訂單')+' · '+p.step+'/3 ›'
        act(content,'real',action,resumeReal,'vtMain')
        const row=node('div',content,'vtRow')
        act(row,'counter',T('Usual counter','一般櫃檯'),()=>counter24(2),'vtLight')
        act(row,'practice',T('Free practice','免費練習'),beginPractice,'vtLight')
        if(live)act(content,'drop',T('Cancel this order…','取消這張訂單…'),()=>change('drop'),'vtQuiet')
      }else{
        node('div',content,'vtTag',T('Three short maths questions','三道數學小問題'))
        act(content,'practice',T('Try a practice order ›','練習下廚 ›'),beginPractice,'vtMain')
        node('p',content,'vtSmall',T('Use a pretend basket. Your crops, coins and shop progress stay the same.','只用模擬食材，農作物、金幣和店舖進度不變。'))
        const note=node('div',content,'vtUnlock')
        if(readOnly){
          node('strong',note,'',T('Practice is open in every year','各年級均可練習'))
          node('span',note,'',T('This browser cannot save your progress. Keep this page open while you practise.','這個瀏覽器無法儲存進度。練習時請保持頁面開啟。'))
        }else if(done){
          node('strong',note,'',T('Pie already served ✓','這班的批已送出 ✓'))
          node('span',note,'',c.shops[2].length===3?T('Start a new shift at the counter for a fresh order.','在櫃檯開始新班次便可接新訂單。'):T('Finish this shift at the counter for a new pie order.','在櫃檯完成這班的訂單，下一個班次便有新的批訂單。'))
          act(note,'counter',T('Restaurant counter ›','餐廳櫃檯 ›'),()=>counter24(2),'vtLight')
        }else if(!learned||!unlocked){
          const left=c?.lessons?.length||0,shop=left<3?-1:c?.shops?.[0]?.length<3&&!c?.round?.[0]?0:1
          node('strong',note,'',T('Ready for a farm order?','想用自己農場的食材？'))
          node('span',note,'',T('Learn at School and serve the Bakery and Café orders to open the Restaurant.','先在學校上課，再完成麵包店和咖啡店的訂單，便能開餐廳。'))
          act(note,'next-shop',shop<0?T('Go to School ›','前往學校 ›'):shop===0?T('Visit Bakery ›','前往麵包店 ›'):T('Visit Café ›','前往咖啡店 ›'),
            ()=>shop<0?campus24():counter24(shop),'vtLight')
        }
      }
      const links=node('div',head,'vtRow')
      if(origin!=='farm')act(links,'farm',T('Visit Farm','前往農場'),()=>show14(0),'vtLight')
      const door=window.VillageAtlas?.destination('restaurant')?.door
      if(origin==='walk'&&door&&hyp(P.x-door[0],P.y-door[1])<36){
        act(links,'bakery',T('Visit Bakery','前往麵包店'),()=>inside56(0),'vtLight')
      }else act(links,'walk-restaurant',T('Walk here','步行到這裏'),()=>goWalk('restaurant'),'vtLight')
    }
    function supplies(){
      const t=ticket,s=stock(t),lack=short(t,s)
      const {head,content}=shell(T('Fill the basket','準備食材'),T(`Otter ordered ${t.n} berry pies. `,`水獺點了 ${t.n} 個士多啤梨批。`)+recipe(),'farm',0)
      basket(head,t,s)
      node('strong',content,'vtNeed',missing(lack))
      // The table's large farm picture doubles as a route to the matching
      // controls. Nothing is planted or harvested by a navigation tap.
      const picture=head.closest('.vt197').querySelector('.vtScene')
      function visit(field,text){
        const link=act(picture,field?'go-beds':'go-hen','',()=>{
          if(!onTicket(t,step)||!fresh())return change('blocked')
          show14(0)
          const focus=panel.querySelector(field?'.vtPlot [data-vt^="tend-"]':'.vtPlot [data-vt=feed]')
          if(focus)bringIntoView(focus)
        },'vtGoFarm')
        link.ariaLabel=text;link.title=text
      }
      if(lack[0])visit(true,T('Visit the farm beds','前往農場田地'))
      if(lack[1])visit(false,T('Visit the henhouse','前往雞舍'))
      if(lack[0]){
        const beds=now()?.farm14?.beds||[-1,-1,-1]
        node('p',content,'vtSmall',beds.includes(1)?T('Water your berry plants to harvest them.','給士多啤梨澆水就可以收成。'):
          beds.includes(-1)?T('Plant berries in a free bed, then water them.','在空地種士多啤梨，再澆水收成。'):
          T('Harvest carrots to free a bed. Plant berries, then water them.','先收成紅蘿蔔，騰出空地。種下士多啤梨後再澆水。'))
      }
      if(lack[1])node('p',content,'vtSmall',T('Tap the hen to collect eggs.','按母雞收集雞蛋。'))
      act(content,'farm',T('Go straight to Farm ›','直接前往農場 ›'),()=>show14(0),'vtMain')
      act(content,'walk-farm',T('Follow the basket on foot','跟着食材籃步行'),()=>goWalk('farm'),'vtLight')
      node('p',content,'vtSmall',T('Your order is saved. Only the ingredients you serve will be used.','訂單已儲存。上菜時才會扣除所需食材。'))
    }
    function ask(){
      const t=ticket,i=step,q=math.question(t,i,practice,zh)
      const {root,body,head,content}=shell(q.title,'',i===0?'farm':i===1?'oven':'table',i)
      body.classList.add('vtQuestion')
      node('div',head,'vtTag',T(`Otter · ${t.n} berry pies`,`水獺 · ${t.n} 個士多啤梨批`))
      node('p',head,'vtSmall',i===0?recipe():i===1?pantry():T('Otter is ready for lunch.','水獺準備好吃午餐了。'))
      const card=node('div',content,window.VillagePaper?.add?'vtQuiz':'learn-question vtQuiz')
      card.dataset.questionId=['restaurant',year,practice?'demo':'farm',t.round,i].join('-')
      const prompt=node('p',card,'prompt',q.prompt)
      prompt.id='vtPrompt'
      const form=node('form',card,'vtAnswer')
      form.setAttribute('aria-labelledby','vtPrompt')
      const status=node('div',card,'vtFeedback')
      status.setAttribute('role','status');status.setAttribute('aria-live','polite')
      let field,submitted=false
      // Standard Adventure paper, with a separate page per question and
      // order. English and Chinese versions share the same pupil's drawing.
      if(window.VillagePaper?.add){
        const sheet=VillagePaper.add(card,{
          id:'vtPaper',key:['restaurant',year,practice?'demo':'farm',t.round,i],
          prompt:q.prompt,area:form,answer:prev=>field||prev||form.querySelector('button'),
          diagram:()=>{
            const tmp=document.createElement('div')
            const picture=art197.hint(tmp,q.model).querySelector('svg')
            picture.removeAttribute('aria-hidden')
            picture.setAttribute('role','img')
            picture.setAttribute('aria-label',q.hint)
            picture.dataset.picture=({share:'share',cut:'pie',berry:'groups',egg:'take',pie:'take',parts:'fraction',ratio:'strip'})[q.model.kind]||'calculation'
            return picture
          }
        })
        sheet.querySelector('span').textContent=T('Scratch paper','草稿紙')
        form.before(sheet)
      }
      const tip=node('details',card,'vtSolution')
      node('summary',tip,'',T('Picture hint','圖畫提示'))
      node('div',tip,'vtClue',q.hint)
      function show(){
        if(tip.querySelector('.vtHintArt'))return
        if(q.model.kind!=='share'){art197.hint(tip,q.model);return}
        const diagram=node('div',tip,'vtDiagram')
        const status=node('div',tip,'vtGiven')
        status.setAttribute('role','status')
        const controls=node('div',tip,'vtRow')
        const give=act(controls,'give',T('Give 1 each','每人分 1 件'),()=>{if(given<t.each){given++;update()}},'vtLight')
        const reset=act(controls,'reset-plates',T('Start over','重新分配'),()=>{given=0;update()},'vtQuiet')
        function update(){
          const left=t.total-given*t.guests
          diagram.replaceChildren()
          art197.hint(diagram,q.model,given)
          art197.fillPlates(root,t,given)
          status.textContent=T(`${t.guests} plates · ${left} slices left`,`${t.guests} 隻碟 · 餘下 ${left} 件`)
          give.disabled=given>=t.each;reset.disabled=!given
        }
        update()
      }
      tip.ontoggle=()=>{showHint=tip.open;if(tip.open)show()}
      if(showHint){tip.open=true;show()}
      if(tried)status.textContent=T('Try again. Your order is safe.','再試試。食材仍在籃裏。')
      const check=(value,from)=>{
        if(!rootValid(root)||submitted||view!=='ask'||step!==i||ticket!==t)return
        if(!/^\d{1,5}$/.test(value)){
          status.textContent=T('Enter a whole number.','請輸入整數。');field?.focus()
          return
        }
        if(+value!==q.ans){
          tried=true;showHint=true
          status.textContent=T('Try again. Your order is safe.','再試試。食材仍在籃裏。')
          tip.open=true;show()
          if(from){from.classList.add('vtOff');from.ariaLabel=from.textContent+T(' · Try another answer',' · 再試別的答案')}
          if(field){field.focus({preventScroll:true});field.select()}
          const r=tip.getBoundingClientRect(),a=form.getBoundingClientRect()
          if(r.bottom>dlg.getBoundingClientRect().bottom&&r.bottom-a.top<dlg.clientHeight-15)tip.scrollIntoView({block:'nearest'})
          return
        }
        submitted=true
        if(!practice){
          if(short(t,stock(t)).some(Boolean))return change('short')
          if(!advance(t,i))return change('blocked')
        }
        step++
        change('review')
      }
      if(year<=3){
        form.classList.add('vtPick')
        for(const choice of q.choices){
          const display=q.unit==='dollars'?'$'+choice:choice+(q.unit==='元'?' 元':'')
          const b=act(form,'choice',String(display),btn=>check(String(choice),btn),'vtOption')
          b.dataset.number=String(choice)
        }
        form.onsubmit=e=>e.preventDefault()
      }else{
        field=node('input',form,'vtNumber')
        field.type='text';field.inputMode='numeric';field.autocomplete='off';field.maxLength=5;field.value=sessionDraft
        field.ariaLabel=T('Your answer in ','你的答案，單位是')+q.unit
        field.oninput=()=>{sessionDraft=field.value}
        node('span',form,'vtUnit',q.unit)
        const btn=node('button',form,'vtBtn vtMain',T('Check','核對'))
        btn.type='submit';btn.dataset.vt='check'
        form.onsubmit=e=>{e.preventDefault();check(field.value.normalize('NFKC').trim())}
      }
    }
    function review(){
      const t=ticket,i=step-1,q=math.question(t,i,practice,zh)
      const title=step===1?T('Into the mixing bowl','拌勻材料'):step===2?(year===3||year===4?T('Cut into equal slices','平均切件'):T('Fresh from the oven','新鮮出爐')):T('Ready to serve','準備上菜')
      const {head,content}=shell(title,'',step===1?'mix':step===2?'board':'plates',step-1)
      node('div',head,'vtRight','✓ '+q.method).setAttribute('role','status')
      if(step===3&&year===3)node('p',head,'vtDesc',T(`${t.guests} plates × ${t.each} slices = ${t.total} slices. None left over!`,`${t.guests} 隻碟，每碟 ${t.each} 件，共 ${t.total} 件。剛好分完！`))
      if(step===1){
        node('strong',content,'vtTag',year===1?units(t.e,1):pair(t.b,t.e))
        node('p',content,'vtDesc',year===1?T('Panda stirs in the eggs. Count the berries as the pies bake.','熊貓拌勻雞蛋。趁批在焗爐裏，數數用了多少粒士多啤梨。'):
          year===4?T(`Panda mixes ${t.n} berries into the filling and keeps ${t.n} for the top.`,`熊貓用 ${t.n} 粒士多啤梨做餡料，留下 ${t.n} 粒放在批面。`):
          T('Panda stirs the berries and eggs into the filling. The Bakery supplies flour and butter.','熊貓把士多啤梨和雞蛋拌成餡料。麵包店供應麵粉和牛油。'))
        act(content,'continue',T('Bake the pies ›','焗批 ›'),()=>change('ask'),'vtMain')
      }else if(step===2){
        node('p',content,'vtDesc',T(`${t.n} berry pies are ready. Take the warm tray to Otter’s table.`,`${t.n} 個士多啤梨批出爐了。把熱騰騰的批送到水獺的餐桌。`))
        act(content,'continue',T('Set the table ›','擺好餐桌 ›'),()=>change('ask'),'vtMain')
      }else{
        const s=stock(t,practice)
        basket(content,t,s,true)
        node('p',head,'vtSmall',practice?T('This uses pretend ingredients. Farm stock and shop coins stay the same.','只使用模擬食材。農場存貨和店舖金幣不變。'):
          T('Serving completes the usual pie order. Any extra harvest stays on the farm.','上菜後，櫃檯的批訂單便完成。餘下的食材會留在農場。'))
        act(content,'serve',practice?T('Serve the practice order ›','送出練習餐點 ›'):T('Serve · +2 shop coins','上菜 · 賺 2 枚店舖金幣'),btn=>{
          btn.disabled=true
          if(!practice){
            if(short(t,stock(t)).some(Boolean))return change('short')
            if(!serve(t))return change('blocked')
          }else practiceRounds.set(year,t.round+1)
          receipt={left:[s[0]-t.b,s[1]-t.e],coins:practice?0:fund24()}
          change('done')
        },'vtMain')
      }
    }
    function done(){
      const t=ticket
      const {head,content}=shell(practice?T('Practice complete!','練習完成！'):T('Order served!','上菜了！'),
        year===3?T(`“Thank you! We each got ${t.each} slices.”`,`「謝謝你！我們每人有 ${t.each} 件批。」`):T('“Thank you for lunch!” says Otter.','水獺說：「謝謝你為我們預備午餐！」'),'serve',3)
      node('div',head,'vtRight',practice?T('All 3 steps complete ✓','完成三個步驟 ✓'):T('+2 shop coins','賺了 2 枚店舖金幣'))
      node('p',content,'vtTag',practice?T('Left in the practice basket','練習籃餘下'):T('Left on your farm','農場餘下'))
      node('strong',content,'vtSummary',pair(...receipt.left))
      if(practice){
        node('p',content,'vtSmall',T('No real ingredients or coins changed.','真正的食材和金幣都沒有改變。'))
        act(content,'again',T('Try a new order ›','練習新訂單 ›'),beginPractice,'vtMain')
        act(content,'orders',T('Back to Restaurant','返回餐廳'),landing,'vtLight')
      }else{
        const c=info().c
        node('p',content,'vtSmall',T(`${c.shops[2].length}/3 orders served · ${receipt.coins} shop coins`,`已送出 ${c.shops[2].length}/3 張訂單 · ${receipt.coins} 枚店舖金幣`))
        if(c.shops[2].length===3)node('strong',content,'vtTag',T('Hotel breakfast is open!','酒店早餐部開業了！'))
        act(content,'counter',T('Restaurant counter ›','餐廳櫃檯 ›'),()=>counter24(2),'vtMain')
        act(content,'decor',T('Decorate Restaurant','布置餐廳'),()=>decor24(2),'vtLight')
      }
      act(head,'village',T('Back to my village','返回我的村莊'),()=>active63?start63():villageStart(),'vtQuiet')
    }
    function render(){
      if(year!==currentYear)return
      if(!practice&&ticket&&['ask','review','short'].includes(view)){
        if(!onTicket(ticket,step)||!fresh())view='blocked'
        else if(short(ticket,stock(ticket)).some(Boolean))view='short'
      }
      if(view==='lobby')lobby()
      else if(view==='short')supplies()
      else if(view==='ask')ask()
      else if(view==='review')review()
      else if(view==='done')done()
      else if(view==='drop'){
        const {content}=shell(T('Clear this ticket?','取消這張訂單？'),T('The basket trail and answers for this order will be cleared. You keep all your ingredients, lessons and coins.','食材籃路線和本次作答會清除。已收成的食材、課堂紀錄和金幣全部保留。'),'welcome')
        act(content,'keep',T('Keep my order','保留訂單'),landing,'vtMain')
        act(content,'cancel',T('Clear this ticket','取消這張訂單'),()=>cancelOrder()?landing():change('blocked'),'vtLight')
      }else{
        const {content}=shell(T('We paused the order','訂單已暫停'),T('The save changed or could not be updated. No ingredients were spent by this attempt. Reload to see the latest basket.','進度已變更或未能儲存。這次沒有扣除食材。重新載入即可查看最新存貨。'),'welcome')
        act(content,'reload',T('Reload village','重新載入村莊'),()=>location.reload(),'vtMain')
        act(content,'practice',T('Practise without saving','不儲存，繼續練習'),beginPractice,'vtLight')
      }
      dlg.scrollTop=0
    }
    if(resume&&inProgress())resumeReal()
    else render()
  }
  return Object.freeze({open,entry,map,farm,focusFarm,harvest,inProgress,packed})
})()
