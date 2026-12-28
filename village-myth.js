// All quantities are taken directly from the original Dragon Myth deck. Never read
// mathematics back from translated prose, an answer choice or a player's save.
window.DragonNotebook=(()=>{
  'use strict'
  const shown=n=>Number.isInteger(n)?String(n):Number(n.toFixed(2)).toString()
  function lines(q,hk=false){
    const [a,b,c,d]=q.facts
    const t=(en,tc)=>hk?tc:en,steps=[]
    const add=(en,tc,work,n,unit='')=>steps.push({title:t(en,tc),work,value:n,unit})
    const count=(a,b)=>{
      const gap=10-a%10
      if(a%10&&b>gap){
        add('Make the next ten','先湊成整十',a+' + '+gap,a+gap)
        add('How much is left to add?','還要加多少？',b+' − '+gap,b-gap)
        add('Add the rest','加上餘下的',(a+gap)+' + '+(b-gap),a+b)
      }else add('Put both groups together','把兩組合起來',a+' + '+b,a+b)
    }
    const remove=(a,b)=>{
      const ones=a%10
      if(ones&&b>ones&&b%10>ones){
        add('Count back to a ten','先倒數到整十',a+' − '+ones,a-ones)
        add('How much is left to take away?','還要減多少？',b+' − '+ones,b-ones)
        add('Take away the rest','再減去餘下的',(a-ones)+' − '+(b-ones),a-b)
      }else add('Take away the known part','減去已知的部分',a+' − '+b,a-b)
    }
    switch(q.kind){
      case 'gather':case 'path':count(a,b);break
      case 'hooks':case 'need':case 'spend':case 'dark':remove(a,b);break
      case 'flags':add('Match one blue flag to each red flag','每面紅旗配一面藍旗',b+' − '+a,b-a);break
      case 'strings':
        if(q.year===1)add('Two equal strings','兩串的數量相同',b+' + '+b,b+b)
        else add('Strings × beads on each','串數乘每串的珠子數量',a+' × '+b,a*b)
        break
      case 'hang':
        add('Gather all the lanterns','先把花燈合起來',a+' + '+b,a+b)
        add('Take off those already hung','減去已掛好的花燈',(a+b)+' − '+c,a+b-c)
        break
      case 'ribbons':add('Give each friend the same share','每位朋友分得一樣多',a+' ÷ '+b,a/b);break
      case 'loads':
        add('Count the first two boats','頭兩艘船合共',a+' + '+b,a+b)
        add('Add the third boat','再加上第三艘船',(a+b)+' + '+c,a+b+c)
        break
      case 'rafts':add('Count groups of '+b,'每 '+b+' 盞一組',a+' ÷ '+b,a/b);break
      case 'docks':{
        const ones=b%10,tens=b-ones
        if(ones){
          add('Count the tens at every dock','先算所有碼頭的整十部分',a+' × '+tens,a*tens)
          add('Count the ones','再算個位部分',a+' × '+ones,a*ones)
          add('Combine both totals','把兩部分加起來',a*tens+' + '+a*ones,a*b)
        }else add('Docks × hooks per dock','碼頭數量乘每個碼頭的掛鈎數量',a+' × '+b,a*b)
        break
      }
      case 'journey':{
        const first=60-a
        add('Minutes to 10 am','距離上午 10 時', '60 − '+a,first,t(' min',' 分鐘'))
        add('Include the time on the boat after 10 am','加上上午 10 時後的航行時間',first+' + '+b,first+b,t(' min',' 分鐘'))
        if(c)add('Include unloading too','再加上卸貨時間',first+b+' + '+c,first+b+c)
        break
      }
      case 'rope':
        add('One long side and one short side','一條長邊和一條短邊',a+' + '+b,a+b,t(' m',' 米'))
        add('Two of each side','兩組邊長合共',(a+b)+' × 2',2*(a+b))
        break
      case 'pack':{
        const full=Math.floor(a/b),rest=a-full*b
        add('Fill as many boxes as possible','先把箱子裝滿',a+' ÷ '+b,full,t(' remainder ',' 餘 ')+rest)
        add('The last '+rest+' lanterns need one more box','餘下 '+rest+' 盞花燈還要一箱',full+' + 1',full+1)
        break
      }
      case 'bill':
        add('Cost of all the lamps in dollars','燈的總價（元）',a+' × '+b,a*b)
        add('Add the rope once','加一次繩子的價錢',a*b+' + '+c,a*b+c)
        break
      case 'dye':
        add('Convert litres to millilitres','把公升化成毫升',a+' × 1,000',a*1000,t(' mL',' 毫升'))
        add('Add the dye','加上染料的容量',a*1000+' + '+b,1000*a+b)
        break
      case 'blue':case 'red':
        add('Find one of '+b+' equal parts','先求 '+b+' 等份中的一份',a+' ÷ '+b,a/b)
        if(c!==1)add('Count '+c+' parts','求 '+c+' 份的數量',a/b+' × '+c,a*c/b)
        break
      case 'share':
        add('How many stars remain?','還餘多少顆星星？',a+' − '+b,a-b)
        add('Split the rest equally','把餘下的星星平均分配',(a-b)+' ÷ '+c,(a-b)/c)
        break
      case 'rows':
        add('Lit lanterns in one row','每行亮起的花燈',b+' − '+c,b-c)
        add('Combine all '+a+' rows','合共 '+a+' 行',a+' × '+(b-c),a*(b-c))
        break
      case 'gold':
        add('Combine the two ratio terms','把比的兩項加起來',b+' + '+c,b+c,t(' parts',' 份'))
        add('Flags per part','每份的旗數',a+' ÷ '+(b+c),a/(b+c))
        add('Count the gold parts only','只計金旗的份數',a/(b+c)+' × '+c,a*c/(b+c))
        break
      case 'remaining':
        add('Find the number of parts left','餘下的份數',b+' − '+c,b-c,t(' parts',' 份'))
        add('Flags in one part','每份的旗數',a+' ÷ '+b,a/b)
        add('Count just the parts left','只計餘下的份數',a/b+' × '+(b-c),a*(b-c)/b)
        break
      case 'sale':
        add('Find the percentage you pay','要付原價的百分之幾？','100 − '+b,100-b,'%')
        add('Pay this share of the original price','按這個百分數計算實付金額',a+' × '+(100-b)+' ÷ 100',a*(100-b)/100)
        break
      case 'kits':
        add('Price of one kit in cents','每套售價（以仙為單位）',(a/100).toFixed(2)+' × 100',a,t(' cents',' 仙'))
        add('Cost of all kits in cents','所有套裝的總價（仙）',a+' × '+b,a*b,t(' cents',' 仙'))
        add('Change cents back to dollars','把仙化成元',a*b+' ÷ 100',a*b/100)
        break
      case 'trapezium':
        add('Add the parallel sides','上底和下底之和',a+' + '+b,a+b,t(' cm',' 厘米'))
        add('Take the average of these lengths','兩底長度的平均數',a+b+' ÷ 2',(a+b)/2,t(' cm',' 厘米'))
        add('Multiply by the perpendicular height','乘以垂直高度',(a+b)/2+' × '+c,(a+b)*c/2)
        break
      case 'triangle':
        add('Area of the matching rectangle','同底同高的長方形面積',a+' × '+b,a*b,t(' cm²',' 平方厘米'))
        add('The triangle covers half of it','三角形面積是長方形的一半',a*b+' ÷ 2',a*b/2)
        break
      case 'speed':
        add('Total distance','總路程',a+' + '+c,a+c,t(' m',' 米'))
        add('Total travel time','總時間',b+' + '+d,b+d,t(' min',' 分鐘'))
        add('Distance divided by time','總路程除以總時間',(a+c)+' ÷ '+(b+d),(a+c)/(b+d))
        break
      case 'shore':
        add('Count only the crates on board','只計上了木筏的箱子',a+' − '+c,a-c)
        add('Lanterns in those crates','運走的花燈',(a-c)+' × '+b,(a-c)*b)
        break
      case 'volume':
        add('Area of the base','底面積',a+' × '+b,a*b,t(' cm²',' 平方厘米'))
        add('Multiply by the height','底面積乘以高',a*b+' × '+c,a*b*c)
        break
      case 'bottles':
        add('Convert the dye to millilitres','染料容量換算為毫升',a+' × 1,000',a*1000,t(' mL',' 毫升'))
        add('Divide by the capacity of one bottle','除以每瓶的容量',1000*a+' ÷ '+b,1000*a/b)
        break
      case 'mean':
        add('Combine the three teams','三隊的花燈總數',a+' + '+b+' + '+c,a+b+c)
        add('Share equally among three teams','平均分給三隊',(a+b+c)+' ÷ 3',(a+b+c)/3)
        break
      case 'percent':
        add('Lit lanterns out of all lanterns','亮起的花燈佔總數的部分',b+' ÷ '+a,b/a)
        add('Show this as a percentage','化為百分數',shown(b/a)+' × 100%',100*b/a,'%')
        break
      case 'length':
        add('Length of all the ribbons','絲帶的總長度',a+' × '+b,a*b,t(' cm',' 厘米'))
        add('There are 100 cm in a metre','每 100 厘米等於 1 米',a*b+' ÷ 100',a*b/100)
        break
      case 'original':
        add('Find the parts left','餘下的份數',b+' − '+c,b-c,t(' parts',' 份'))
        add('Use the stars left to find one part','用餘下的星星數量求一份',a+' ÷ '+(b-c),a/(b-c))
        add('Rebuild the whole','合共 '+b+' 份',a/(b-c)+' × '+b,a*b/(b-c))
        break
      case 'stars':
        add('One equal part','每份的數量',a+' ÷ '+b,a/b)
        add('Stars at the gate','掛在大門的星星',a/b+' × '+c,a*c/b)
        add('Stars at the gate and at home','兩處的星星總數',a*c/b+' + '+d,a*c/b+d)
        add('Take both groups away','減去掛好的星星總數',a+' − '+(a*c/b+d),a-a*c/b-d)
        break
      default:return []
    }
    if(steps.at(-1)?.value!==q.answer)return []
    return steps.map((s,j)=>({...s,result:j+1===steps.length?q.show(s.value):shown(s.value)+s.unit}))
  }
  // Test a proposed answer against the story. An equation is only shown when it
  // uses the pupil's actual choice. Avoid suggesting what a pupil was thinking.
  function compare(q,pick,hk=false){
    if(!Number.isInteger(pick)||pick===q.answer||!q.options.includes(pick))return null
    const [a,b,c,d]=q.facts,n=pick,t=(en,tc)=>hk?tc:en
    function proof(title,work,got,want,unit=''){
      if(Math.abs(got-want)<1e-7)return null
      const glyph=got<want?' < ':' > '
      const check=work+' = '+shown(got)+glyph+shown(want)+unit
      return {title,check,work,got,want}
    }
    function message(en,tc){return {title:t(en,tc),check:''}}
    const part=(whole,taken)=>proof(t('Put the two parts back together','把兩部分合起來核對'),n+' + '+taken,n+taken,whole)
    const groups=(size,total)=>proof(t('Multiply back to check the total','用乘法核對總數'),n+' × '+size,n*size,total)
    const short=(known,other)=>n<known?
      message('The first group alone has '+known+'. Could '+n+' include the second group?','第一組的數量已是 '+known+'，兩組合起來會是 '+n+' 嗎？'):
      proof(t('How many would that leave for the second group?','這樣第二組會有多少？'),n+' − '+known,n-known,other)
    switch(q.kind){
      case 'gather':case 'path':return short(a,b)
      case 'hooks':case 'need':case 'spend':case 'dark':return part(a,b)
      case 'flags':return part(b,a)
      case 'loads':return n<a+b?
        message('The first two boats already bring '+(a+b)+' lanterns.','首兩艘船已有 '+(a+b)+' 盞花燈。'):
        proof(t('Check the third boat','核對第三艘船的花燈數量'),n+' − '+(a+b),n-a-b,c)
      case 'hang':return part(a+b,c)
      case 'ribbons':case 'rafts':return groups(b,a)
      case 'strings':case 'docks':{
        if(q.year===1)return short(b,b)
        const per=b-(b%10)
        if(per&&b%10&&n>=a*per)return proof(t('Check the ones after the tens','先扣除整十部分，再核對個位的總和'),n+' − '+a*per,n-a*per,a*(b%10))
        const earlier=(a-1)*b
        if(n<earlier)return message('Just '+(a-1)+' groups already have '+earlier+'.','單是 '+(a-1)+' 組的總數已是 '+earlier+'。')
        return proof(t('Take off the first '+(a-1)+' groups. Check the last group.','扣去前 '+(a-1)+' 組，核對最後一組的數量。'),n+' − '+earlier,n-earlier,b)
      }
      case 'journey':return proof(t('Count from 9 am. The finish is '+(60+b+c)+' minutes after 9.','從上午 9 時起計，完成時間為 '+(60+b+c)+' 分鐘後。'),a+' + '+n,a+n,60+b+c,t(' min',' 分鐘'))
      case 'rope':return proof(t('Two equal pairs of sides','周界的一半是一長加一短'),n+' ÷ 2',n/2,a+b,t(' m',' 米'))
      case 'pack':
        if(n*b<a)return proof(t('Can these boxes hold every lantern?','這些箱子裝得下所有花燈嗎？'),n+' × '+b,n*b,a)
        if((n-1)*b===a)return message('One fewer box still fits every lantern.','少用一箱仍能裝下所有花燈。')
        return proof(t('Try one fewer box. There is still room.','試試少用一箱，仍有空位。'),(n-1)+' × '+b,(n-1)*b,a)
      case 'bill':return n>=c?proof(t('Subtract the rope to check the lamps','扣除繩子價錢後核對燈的總價'),n+' − '+c,n-c,a*b):null
      case 'dye':return proof(t('Take away the dye to check the water','扣去染料，核對水的容量'),n+' − '+b,n-b,1000*a,' mL')
      case 'blue':case 'red':case 'remaining':case 'gold':case 'original':{
        const total=q.kind==='gold'?b+c:b
        const take=q.kind==='remaining'?b-c:c
        if(q.kind==='original'){
          const part=a/(b-c)
          return n<a?message('The original total included the '+a+' stars left.','原來的星星數目包括餘下的 '+a+' 顆。'):
            proof(t('Check how many stars were given away. There were '+c+' parts of '+part+'.','送出了 '+c+' 份，每份 '+part+' 顆。核對送出的數量。'),n+' − '+a,n-a,part*c)
        }
        const part=a/total,used=total-take
        if(n>a)return message('The total is '+a+'. One part cannot be larger than the whole.','總數是 '+a+'。部分不會比全部大。')
        return proof(t('Check the other '+used+(used===1?' part':' parts')+' of '+part+'.','核對另外 '+used+' 份，每份有 '+part+'。'),a+' − '+n,a-n,used*part)
      }
      case 'share':return groups(c,a-b)
      case 'rows':return proof(t('Add all the dark lanterns back','加回所有未亮的花燈'),n+' + '+a*c,n+a*c,a*b)
      case 'sale':
        if(n>=a)return message('After a discount, the price is less than $'+a+'.','折扣後的售價應低於 $'+a+'。')
        return proof(t('Compare the saving in dollars','核對省下的金額'),a+' − '+n,a-n,a*b/100)
      case 'kits':return proof(t('Check the total in cents','用仙核對總價'),n+' × 100',n*100,a*b,t(' cents',' 仙'))
      case 'trapezium':case 'triangle':return proof(t('Double the area to check','核對面積的兩倍'),n+' × 2',2*n,q.kind==='triangle'?a*b:(a+b)*c,t(' cm²',' 平方厘米'))
      case 'speed':return proof(t('Speed × total time must equal total distance','平均速率乘總時間應等於總路程'),n+' × '+(b+d),n*(b+d),a+c,' m')
      case 'shore':return proof(t('Add the lanterns left on shore','加回岸上的花燈'),n+' + '+b*c,n+b*c,a*b)
      case 'volume':{
        const layer=a*b,under=layer*(c-1)
        if(n<under)return message('The first '+(c-1)+' layers already fill '+under+' cm³.','首 '+(c-1)+' 層的體積已有 '+under+' 立方厘米。')
        return proof(t('Remove '+(c-1)+' layers. The top layer should hold '+layer+' cm³.','扣去 '+(c-1)+' 層，最上層的體積應是 '+layer+' 立方厘米。'),n+' − '+under,n-under,layer,t(' cm³',' 立方厘米'))
      }
      case 'bottles':return proof(t('Use the bottles to check the volume','核對所有瓶子盛載的總量'),n+' × '+b,n*b,1000*a,' mL')
      case 'mean':return groups(3,a+b+c)
      case 'percent':return proof(t('Use your percentage to find how many lanterns would be lit','按所選百分數計算亮起的花燈數量'),a+' × '+n+' ÷ 100',a*n/100,b)
      case 'length':return proof(t('Check the total length in centimetres','換算成厘米核對總長度'),n+' × 100',n*100,a*b,t(' cm',' 厘米'))
      case 'stars':return proof(t('Add the stars at the gate and at home back in','加回掛在大門和家裏的星星'),n+' + '+(a*c/b+d),n+a*c/b+d,a)
    }
    return null
  }
  return Object.freeze({lines,compare})
})()
;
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
  // Read the exact saved row before accepting a change. If storage is unavailable, this
  // tab can keep playing. Do not replace a different tab's visit when storage returns.
  const unavailable=Symbol('storage unavailable')
  const saved=new Map(),held=new Map(),dirty=new Set()
  const raw=id=>{try{return localStorage.getItem(id)}catch{return unavailable}}
  const plausible=(id,x)=>{
    if(id===k('visitor'))return validId(x)
    if(!x||!validId(x.element)||!Number.isInteger(x.year)||x.year<1||x.year>6)return false
    if(id===k('stone.'+x.element))return Number.isInteger(x.seed)&&x.seed>=0&&x.seed<=4294967295&&Object.keys(x).length===3
    return id===qid(x.element,x.year)&&VillageMythMath.inspect(x,x.year,x.element)
  }
  function readStored(id,value){
    let prior=saved.get(id)
    if(prior&&prior.raw===value)return prior
    let block=false,body=null
    if(typeof value==='string'){
      try{
        if(value.length>2048)throw Error('Record too long')
        const obj=JSON.parse(value)
        if(!plausible(id,obj))throw Error('Please use a compatible visit')
        body=obj
      }catch{block=true}
    }
    const item={raw:value,block,body}
    if(value!==unavailable)saved.set(id,item)
    return item
  }
  function get(id){
    const attempt=held.get(id),now=raw(id)
    if(attempt){
      if(now!==unavailable&&now!==attempt.base&&!(attempt.base===unavailable&&now===null)){
        // Keep the authoritative record when this browser or another tab has newer data.
        held.delete(id);dirty.delete(id)
      }else return JSON.parse(attempt.next)
    }
    const source=now===unavailable&&saved.has(id)?saved.get(id):readStored(id,now)
    // The active quiz mutates its own copy, never the cache used to detect stale answers.
    return source.body===null?null:JSON.parse(source.raw)
  }
  function put(id,value,keepLocal=false){
    if(document.getElementById('changed16'))return false
    const next=JSON.stringify(value),pending=held.get(id)
    const now=raw(id),base=pending?pending.base:saved.has(id)?saved.get(id).raw:unavailable
    const protect=pending?pending.protect:!!saved.get(id)?.block
    const changed=now!==unavailable&&now!==base&&!(base===unavailable&&now===null)
    if(changed&&now!==next){
      held.delete(id);dirty.delete(id);readStored(id,now)
      return false
    }
    if(!keepLocal&&!protect&&now!==unavailable){
      try{
        if(now!==next)localStorage.setItem(id,next)
        const after=raw(id)
        if(after===next){
          readStored(id,next)
          held.delete(id);dirty.delete(id)
          return true
        }
        if(after!==unavailable&&after!==base){
          held.delete(id);dirty.delete(id);readStored(id,after)
          return false
        }
      }catch{}
    }
    held.set(id,{base,next,protect});dirty.add(id)
    return true
  }
  function retryStored(){
    if(!held.size||document.getElementById('changed16'))return
    // Save a pending stone before a replay can supersede the last perfect answer sheet.
    const order=Array.from(held.keys()).sort((x,y)=>Number(y.includes('.stone.'))-Number(x.includes('.stone.')))
    for(const id of order){
      const item=held.get(id)
      if(item&&!item.protect){
        const data=JSON.parse(item.next)
        const protect=data?.picks&&dirty.has(k('stone.'+data.element))&&data.best>=9&&!stats(data).won
        put(id,data,protect)
      }
    }
  }
  const setVisit=row=>put(qid(row.element,row.year),row,dirty.has(k('stone.'+row.element))&&row.best>=9&&!stats(row).won)
  const restored=(i,y=year)=>validId(i)&&Number.isInteger(y)&&y>=1&&y<=6?get(qid(i,y)):null
  const sameVisit=(left,right)=>left===null&&right===null||!!left&&!!right&&left.schema===right.schema&&left.year===right.year&&left.element===right.element&&left.seed===right.seed&&left.best===right.best&&JSON.stringify(left.picks)===JSON.stringify(right.picks)
  const changedVisit=()=>T('Your visit changed in another tab. Continue from the latest answer.','另一個分頁已更新進度，請從最新一題繼續。')
  function returnToSaved(i){hall(i,origin,source,changedVisit())}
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
  function stats(row,deck=cards(row)){
    return window.VillageRound.measure(row.picks,deck,row.schema===2)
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
    if(!put(k('stone.'+i),award,!!held.get(qid(i,row.year))?.protect))return prize(i)||award
    return award
  }
  function collection(){
    retryStored()
    return guests.map((_,i)=>{
      const kept=prize(i)
      if(kept)return kept
      // Recover an interrupted write between the last answer and the award.
      for(let y=1;y<=6;y++){
        const row=restored(i,y)
        if(row&&row.picks.length===10&&stats(row).won)return collect(row)
      }
      return null
    })
  }
  function summary(i){
    const row=restored(i)
    if(row){
      const s=stats(row)
      if(!s.finished&&s.ended)return name(i)+' · '+T('Restart from Q1','從第 1 題重來')
      if(!s.finished)return T('Resume · ','繼續 · ')+name(i)+' '+(s.idx+1)+'/10'
    }
    return name(i)+' · '+T('10 questions','10 題')
  }
  function guard(row){
    if(!live||live!==row||row.year!==year||!dlg.open||document.getElementById('changed16'))return false
    const before=restored(row.element)
    if(sameVisit(before,row))return true
    returnToSaved(row.element)
    return false
  }
  function note(root,i){
    if(dirty.has(qid(i))||dirty.has(k('stone.'+i)))h().message(root,T('Saving is unavailable. Keep this page open to keep your progress.','未能儲存。請保持此頁開啟以保留進度。'))
  }
  function begin(i,planned,restart=false){
    retryStored()
    const latest=restored(i)
    if(planned!==undefined&&!sameVisit(latest,planned))return returnToSaved(i)
    if(restart){
      if(!planned||planned.year!==year||!latest||stats(latest).finished||!stats(latest).ended)return
    }else if(latest&&!stats(latest).finished){
      if(stats(latest).ended)return hall(i,origin,source)
      render(latest);return
    }
    if(latest&&stats(latest).won)collect(latest)
    const previous=latest?stats(latest):null
    let seed=Math.floor(Math.random()*4294967296)>>>0
    if(latest&&latest.seed===seed)seed=(seed+587)>>>0
    const row={schema:2,year,element:i,seed,picks:[[]],best:Math.max(latest?.best||0,previous?.finished?previous.score:0)}
    if(setVisit(row))render(row)
    else returnToSaved(i)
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
    retryStored()
    if(!validId(i))i=0
    if(i!==visitor()){visiting=i;put(k('visitor'),i)}
    origin=prev;source=caption;live=null
    const row=restored(i),s=row?stats(row):null,paused=row&&!s.finished
    const gems=collection()
    const root=h().page(h().myth()+' · '+grade(),'hall',prev,caption)
    root.classList.add('dmPage')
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
    if(gems.every(Boolean))VillagePhoenix.skyLink(root,'d',()=>hall(i,prev,caption),h().myth)
    el('p',root,guests[i][(s?.perfect?8:6)+(+zh)])
    const promise=el('div',root);promise.className='vPromise187'
    art(promise,60,64,()=>at(30,32,.95,()=>A.stone(i)))
    const words=el('div',promise)
    el('strong',words,stone(i)+(gems[i]?T(' · In your collection',' · 已收藏'):''))
    el('p',words,paused&&s.ended?T('Two misses. Restart to try for the stone.','已答錯兩題。重新挑戰，贏取寶石。'):
      paused&&s.misses===1?T('One miss so far. Get the rest right to win.','已答錯一題。餘下全答對就能得獎。'):
      T('Score at least 9/10 to win the stone. A second miss ends the round.','答對至少 9 題即可贏得寶石。答錯兩題，本輪便會結束。'))
    if(msg)h().message(root,msg)
    note(root,i)
    const stopped=!!(paused&&s.ended)
    const start=button(stopped?T('Restart from Q1','從第 1 題重來'):paused?T('Continue at ','從第 ')+(s.idx+1)+T(' of 10',' 題繼續，共 10 題'):s?.finished?T('Try 10 new questions','再試 10 道新題目'):T('Accept the challenge','接受試煉'),()=>{if(here(root))begin(i,row,stopped)},root)
    start.id='accept187';start.className='vGo187'
    if(s?.finished){
      const view=button(T('Review last visit','重溫上次試煉')+' · '+s.score+'/10',()=>{
        if(!here(root))return
        if(!sameVisit(row,restored(i)))return returnToSaved(i)
        result(row)
      },root)
      view.id='reviewVisit187'
    }
    const nav=el('div',root);nav.className='vGrid187'
    button(h().treasure(),()=>goTreasure(i),nav).id='treasureFrom187'
    button(T('Visit later','稍後再來'),()=>{if(!h().back())dlg.close()},nav).id='later187'
    visitMenu(cap,root,i)
  }
  // These activities live in the same lesson as the pupil's visit. They never
  // get their own save slot or call the stone collector.
  const dragonYear=y=>T('P'+y,'小'+'一二三四五六'[y-1])
  const here=root=>root.isConnected&&dlg.open&&!document.getElementById('changed16')
  function inView(node,above=60){
    if(!node?.isConnected)return
    const frame=dlg.getBoundingClientRect(),rect=node.getBoundingClientRect()
    if(rect.top<frame.top+above)dlg.scrollTop+=rect.top-frame.top-above
    else if(rect.bottom>frame.bottom-9)dlg.scrollTop+=Math.min(rect.top-frame.top-above,rect.bottom-frame.bottom+9)
  }
  function dragonFocus(node){
    node?.focus({preventScroll:true})
    inView(node)
  }
  function diagram(host,q,tally={n:0}){
    const P=PhoenixPictures
    const model=P.draw({...q,code:q.kind,model:['myth/'+q.kind,...q.facts]},zh,true)
    const {svg,highlight,ticks}=P.render(host,model)
    svg.classList.add('vModel187')
    if(!ticks.length)return
    const row=el('div',host);row.className='dmCounter'
    const down=button('−',()=>putCount(tally.n-1),row)
    down.ariaLabel=T('Count back one','倒數一個');down.dataset.countDragon='less'
    const copy=el('strong',row);copy.role='status'
    const up=button('+1',()=>putCount(tally.n===ticks.length?0:tally.n+1),row)
    up.dataset.countDragon='more'
    function putCount(v){
      tally.n=Math.min(ticks.length,Math.max(0,v))
      down.disabled=tally.n===0
      up.textContent=tally.n===ticks.length?T('Reset','重數'):'+1'
      up.ariaLabel=tally.n===ticks.length?T('Count from the start','重新數算'):T('Count one more','多數一個')
      copy.textContent=T('Count along · ','一起數 · ')+tally.n
      highlight(tally.n)
    }
    putCount(tally.n)
  }
  function notebook(host,q){
    const steps=el('ol',host);steps.className='dmSteps'
    steps.ariaLabel=T('Worked steps','解題步驟')
    for(const [i,step] of DragonNotebook.lines(q,zh).entries()){
      const row=el('li',steps)
      el('span',row,i+1).ariaHidden='true'
      const words=el('div',row)
      el('span',words,step.title)
      el('strong',words,step.work+' = '+step.result)
    }
    return steps
  }
  function compareChoice(host,q,pick){
    const reason=DragonNotebook.compare(q,pick,zh)
    if(!reason)return
    const out=el('div',host);out.className='dmCheck'
    el('span',out,T('You chose ','你選了 ')+q.show(pick))
    el('div',out,reason.title)
    if(reason.check)el('strong',out,reason.check)
    return out
  }
  function dragonSeed(previous){
    const seed=Math.floor(Math.random()*4294967296)>>>0
    return previous===seed?(seed+587)>>>0:seed
  }
  function rehearsal(row,indices,prev=[],focus='practiseDragons189'){
    if(!indices.length||!guard(row))return
    const actual=VillageMythMath.pack(row.seed,row.year,row.element,false)
    const seeds=[]
    for(const j of indices){
      let seed=dragonSeed(prev[seeds.length]??row.seed)
      const previous=prev.length?VillageMythMath.pack(prev[seeds.length],row.year,row.element,false)[j]:null
      // Each question keeps its original skill and grade. Every example reads
      // both languages from the same seed, with a different problem on replay.
      for(let i=0;i<96;i++){
        const card=VillageMythMath.pack(seed,row.year,row.element,false)[j]
        if(card.kind===actual[j].kind&&card.q!==actual[j].q&&card.q!==previous?.q)break
        seed=(seed+41389)>>>0
      }
      seeds.push(seed)
    }
    const back=()=>{
      if(!guard(row))return
      result(row)
      if(focus.startsWith('rehearse189-')){
        const j=Number(focus.split('-').at(-1))
        const item=document.querySelectorAll('#world [data-first187]')[j]
        if(item){item.parentElement.open=true;item.open=true;item.prepare()}
      }
      dragonFocus(document.getElementById(focus))
    }
    const repeat=()=>rehearsal(row,indices,seeds,focus)
    const lesson={indices,seeds,picks:[[]],back,repeat}
    render(row,null,lesson)
  }
  function rehearsalEnd(row,lesson){
    const i=row.element,n=lesson.indices.length
    const root=h().page(T('Practice complete','完成練習'),'rehearsal',lesson.back,T('My answers','我的答案'))
    root.classList.add('dmPage')
    const art1=art(root,360,126,()=>{
      const [shade,base,,glow,,ink]=A.colours[i]
      rect(0,0,360,126,0,grad(0,126,ink,shade,base))
      for(let j=0;j<12;j++)A.spark(14+j*28,15+(j*31)%97,.42,glow)
      at(80,67,.74,()=>A.dragon(i,0,true))
      for(let j=0;j<n;j++){
        const cols=Math.min(n,5)
        const x=244+(j%cols-(cols-1)/2)*34
        const y=55-(n>5?19:0)+Math.floor(j/5)*49
        line(x,0,x,y,'#ffe097',1.5)
        at(x,y,1.21,()=>A.lantern(true))
      }
    })
    art1.className='vMural187'
    art1.ariaHidden='false';art1.role='img'
    art1.ariaLabel=name(i)+T(' with '+n+' practice lights','與 '+n+' 盞練習花燈')
    const cap=el('div',root);cap.className='vGreeting187'
    el('strong',cap,n===1?T('One new light!','又一盞花燈亮起了！'):T(n+' new lights!',n+' 盞新花燈亮起了！'))
    switchLoc(cap,()=>rehearsalEnd(row,lesson))
    el('p',root,T('Your score and stones are unchanged.','練習不會改變原來的成績和寶石。'))
    const done=button(T('Back to my answers','回到我的答案'),lesson.back,root)
    done.id='endRehearsal189';done.className='vGo187'
    button(T('Practise with new numbers','換數字再練習'),lesson.repeat,root).id='repeatRehearsal189'
    dragonFocus(done)
  }
  function scrollToChoice(root,node,choices){
    if(!here(root))return
    const edge=dlg.getBoundingClientRect(),a=choices.getBoundingClientRect(),b=node.getBoundingClientRect()
    if(b.bottom<=edge.bottom-9&&a.top>=edge.top+58)return
    dlg.scrollTop+=Math.min(a.top-edge.top-58,b.bottom-edge.bottom+10)
  }
  function render(row,feedback=null,lesson=null,view={open:false,steps:false,n:0}){
    const i=row.element
    live=row
    const s=stats(row)
    if(!lesson&&s.finished)return result(row,feedback)
    const turns=lesson?lesson.picks:row.picks
    const idx=turns.length-1,sourceIndex=lesson?lesson.indices[idx]:idx
    const total=lesson?lesson.indices.length:10,back=lesson?lesson.back:lobby
    const deck=lesson?VillageMythMath.pack(lesson.seeds[idx],row.year,i,zh):cards(row)
    const q=deck[sourceIndex],turn=turns[idx],last=turn.at(-1),ok=last===q.answer
    const lit=lesson?idx+(ok?1:0):s.lit
    const root=h().page(name(i)+' · '+dragonYear(row.year),'quiz',back,lesson?T('My answers','我的答案'):h().myth())
    root.classList.add('dmPage')
    root.dataset.index=idx
    root.dataset.mode=lesson?'practice':'visit'
    root.dataset.original=sourceIndex
    const ended=!lesson&&s.ended
    const compared=!lesson&&s.locked&&!ok
    const ready=!ended&&(ok||compared)
    if(!lesson)root.dataset.misses=String(s.misses)
    const active=()=>here(root)&&guard(row)
    const band=el('div',root);band.className='vProgress187'
    el('strong',band,(lesson?T('Practice ','練習 '):T('Question ','第 '))+(idx+1)+' / '+total+T('',' 題'))
    el('span',band,lesson?T('No score','不計分'):VillagePhoenix.chanceLine(s.score,s.misses,10))
    switchLoc(band,()=>{if(active())render(row,null,lesson,view)})
    const stage=art(root,360,69,()=>{
      const [shade,base,,light,,ink]=A.colours[i]
      rect(0,0,360,69,0,grad(0,69,ink,shade,base))
      for(let x=0;x<11;x++)A.spark(60+26*x,56+x%3*4,.32,light)
      at(42,38,.4,()=>A.dragon(i,0,ok))
      for(let j=0;j<total;j++){
        const x=96+j*27+(10-total)*13.5,y=28+6*Math.sin(j*Math.PI/Math.max(1,total-1))
        line(x,0,x,y,'#ffe097',1.6)
        at(x,y,.95,()=>A.lantern(lesson?j<lit:!!s.hit[j]))
        if(!lesson&&row.picks[j]?.length&&!s.hit[j]){
          line(x-4,y-4,x+4,y+4,'#ffebbc',2.7)
          line(x-4,y+4,x+4,y-4,'#ffebbc',2.7)
        }
        if(j===idx)path('M'+(x-5)+' 57l5 -5l5 5Z','#ffe17b')
      }
    })
    stage.className='vMural187';stage.ariaHidden='false';stage.role='img'
    stage.ariaLabel=lit+T(' of '+total+' lanterns lit',' / '+total+' 盞花燈已亮起')
    const prompt=el('p',root,q.q)
    prompt.id='ask187';prompt.tabIndex=-1
    const box=el('div',root);box.className='vAnswers187';box.role='group';box.setAttribute('aria-labelledby','ask187')
    function choose(v){
      if(ended||compared||turn.includes(v)||ok||!active())return
      turn.push(v)
      if(!lesson){
        row.schema=2
        const st=stats(row,deck)
        if(st.finished)row.best=Math.max(row.best,st.score)
        if(!setVisit(row))return returnToSaved(i)
        if(st.won)collect(row)
      }
      const outcome=v===q.answer?(turn.length>1?2:1):0
      render(row,VillageCoach.react(outcome,buddy),lesson,{open:!outcome,steps:!outcome&&view.steps,n:view.n})
    }
    const buttons=q.options.map((v,k)=>{
      const chosen=turn.includes(v)||compared&&v===q.answer
      const b=button((chosen?v===q.answer?'✓ ':'✕ ':'')+q.show(v),()=>choose(v),box)
      b.dataset.choice187=v;b.dataset.position=k+1
      b.setAttribute('aria-keyshortcuts',String(k+1))
      if(chosen)b.dataset.mark=v===q.answer?'yes':'no'
      b.disabled=ended||compared||chosen||ok
      return b
    })
    const remaining=buttons.find(b=>!b.disabled),missed=turn.length&&!ok
    box.hidden=ended||compared
    if(box.hidden)root.dataset.outcome=ended?'ended':'miss'
    if(missed)view.open=true
    const info=el('div',root);info.className='vHelp187 '+(ok?'dmRight':missed?'vMiss187':'dmNeutral')
    const bar=(ended||compared)&&VillagePhoenix.restartRow(root,info,10,()=>{
      if(active())begin(i,row,true)
    },q.show(turn.find(v=>v!==q.answer)??last),q.show(q.answer),s.score,ended?'ended':'miss')
    const top=el('div',info);top.role='status';top.ariaAtomic='true';top.className='dmResponse'
    if(turn.length){
      const copy=el('div',top);copy.className='vComment187'
      const line1=ok?T('Lantern lit! ','花燈亮了！ ')+q.work+' = '+q.show(q.answer):q.hint
      VillageCoach.showBuddy(copy,bar?null:feedback,bar?q.work+' = '+q.show(q.answer):line1)
      if(!ok&&!bar)compareChoice(top,q,last)
    }else el('p',top,q.hint)
    const extra=el('div',info);extra.className='dmDrawing'
    const actions=el('div',root);actions.className='dmActions'
    const hint=button('',()=>{
      if(!here(root))return
      if(view.steps&&ok){view.steps=false;view.open=false}
      else if(turn.length){view.steps=!view.steps;view.open=true}
      else view.open=!view.open
      change()
      if(view.steps)inView(extra.querySelector('.dmSteps'))
      else if(view.open&&!bar)scrollToChoice(root,extra,box)
      else if(compared&&!ended)dragonFocus(next)
      else if(ended)dragonFocus(root.querySelector('#restartRound192'))
      else dragonFocus(remaining||prompt)
    },actions)
    hint.id=turn.length?'steps187':'hintDragon189'
    function change(){
      hint.textContent=turn.length?view.steps?T('Hide steps','收起步驟'):T('Show the steps','看看步驟'):view.open?T('Hide hint','收起提示'):T('Picture hint','圖解提示')
      hint.setAttribute('aria-expanded',String(turn.length?view.steps:view.open))
      info.hidden=!turn.length&&!view.open
      extra.hidden=!view.open
      extra.replaceChildren()
      if(view.open){
        diagram(extra,q,view)
        if(view.steps)notebook(extra,q)
      }
    }
    change()
    let next
    if(ready){
      next=button(!lesson&&idx+1===total?T('See my result','查看成績'):lesson&&idx+1===total?T('Finish practice','完成練習'):T('Next question →','下一題 →'),()=>{
        if(!active())return
        if(lesson&&idx+1===total)return rehearsalEnd(row,lesson)
        if(lesson)turns.push([])
        else{
          const picks=window.VillageRound.move(row,deck,s,null)
          if(!picks)return
          row.picks=picks
          row.schema=2
          const st=stats(row,deck)
          if(st.finished)row.best=Math.max(row.best,st.score)
        }
        if(lesson||setVisit(row))render(row,null,lesson)
        else returnToSaved(i)
      },actions)
      next.id='next187';next.className='vGo187'
      if(bar){bar.append(next);next.setAttribute('aria-describedby','roundSummary193')}
    }
    if(!ok)VillagePaper.add(actions,{
      id:'dragonPaper189',key:[lesson?'rehearsal':'dragon',row.year,i,lesson?lesson.seeds[idx]:row.seed,sourceIndex],
      prompt:q.q,area:box,
      diagram:()=>view.open?extra.querySelector('svg.vModel187'):null,
      answer:prev=>ended?root.querySelector('#restartRound192'):compared?next:prev&&!prev.disabled?prev:remaining
    })
    if(!lesson)note(root,i)
    button(lesson?T('Back to my answers','回到我的答案'):ended?T('Back to dragons','返回選龍'):T('Pause & return','暫停並返回'),back,ok?root:actions).id='pause187'
    root.onkeydown=e=>{
      if(ended||e.repeat||e.defaultPrevented||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.isComposing||!here(root))return
      if(e.target.closest('select,input,textarea,[contenteditable=true]'))return
      if(/^[1-4]$/.test(e.key)){
        const btn=buttons[+e.key-1]
        if(!btn.disabled){e.preventDefault();btn.click()}
        return
      }
      const at=buttons.indexOf(e.target),delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-2,ArrowDown:2}[e.key]
      if(at<0||!delta)return
      e.preventDefault()
      for(const shift of [delta,Math.sign(delta),-Math.sign(delta)]){
        const candidate=buttons[(at+4+shift)%4]
        if(!candidate.disabled){dragonFocus(candidate);break}
      }
    }
    if(ended)dragonFocus(root.querySelector('#restartRound192'))
    else if(ready)dragonFocus(next)
    else if(!turn.length)dragonFocus(prompt)
    else{
      remaining?.focus({preventScroll:true})
      scrollToChoice(root,extra,box)
    }
  }
  function visitMenu(cap,root,i){
    const chooser=el('select',cap)
    chooser.id='dragonYear189';chooser.ariaLabel=T('Choose a year','選擇年級')
    for(let y=1;y<=6;y++)el('option',chooser,dragonYear(y)).value=y
    chooser.value=year
    const select=(y,e=i)=>{
      if(!here(root)||y<1||y>6||!Number.isInteger(y))return
      if(y!==year){year=y;loadRound();ui()}
      hall(e,origin,source)
    }
    chooser.onchange=()=>{
      select(Number(chooser.value))
      dragonFocus(document.getElementById('dragonYear189'))
    }
    const snapshots=[]
    for(let y=1;y<=6;y++)for(let e=0;e<5;e++){
      const row=restored(e,y)
      if(!row||y===year&&i===e)continue
      const state=stats(row)
      if(!state.finished&&!state.ended)snapshots.push({e,y,row,state})
    }
    if(!snapshots.length)return
    const heldVisits=el('details',root)
    heldVisits.className='dmPaused'
    el('summary',heldVisits,T('Other visits to finish','其他未完成的試煉')+' · '+snapshots.length)
    const area=el('div',heldVisits)
    for(const {y,e,row,state} of snapshots){
      const idx=state.idx,solved=state.lit>idx
      const open=button('',()=>{
        if(!here(root))return
        select(y,e)
        if(!sameVisit(row,restored(e,y)))return returnToSaved(e)
        begin(e,row)
      },area)
      open.dataset.resumeDragon=y+'/'+e
      el('strong',open,dragonYear(y)+' · '+name(e))
      el('span',open,T('Question ','第 ')+(idx+1)+T(' / 10',' / 10 題')+(solved?' ✓':''))
    }
  }
  function answerBook(root,row,deck,s){
    const retried=deck.flatMap((q,j)=>row.picks[j][0]===q.answer?[]:[j])
    if(retried.length){
      const card=el('div',root);card.className='dmOffer'
      el('p',card,T('Try the same skills with different numbers. Your score and stones stay as they are.','換個數字練習相同題型。成績和寶石會保持不變。'))
      button(retried.length===1?T('Try a similar question','試一道相似題'):T('Practise '+retried.length+' similar questions','練習 '+retried.length+' 道相似題'),
        ()=>{if(here(root))rehearsal(row,retried)},card).id='practiseDragons189'
    }
    const review=el('details',root);review.className='vReview187 dmReview'
    review.open=s.score<10
    el('summary',review,T('My answers','我的答案')+' · '+T((10-s.score)+' missed','答錯 '+(10-s.score)+' 題'))
    for(let j=0;j<deck.length;j++){
      const q=deck[j],first=row.picks[j][0],hit=first===q.answer
      const item=el('details',review);item.dataset.first187=hit?'yes':'no'
      const head=el('summary',item)
      el('strong',head,(hit?'✓ ':'✕ ')+(j+1)+'. '+q.q)
      el('small',head,hit?T('Right first time','一次答對'):T('Missed','答錯'))
      item.ontoggle=()=>{
        if(!item.open||!here(root)||item.querySelector('.dmLesson'))return
        fill()
      }
      function fill(){
        const lines=el('div',item);lines.className='dmLesson'
        if(!hit)compareChoice(lines,q,first)
        el('p',lines,q.hint)
        diagram(lines,q)
        notebook(lines,q)
        const id='rehearse189-'+j
        const again=button(T('Try one like this','試一道相似題'),()=>{if(here(root))rehearsal(row,[j],[],id)},lines)
        again.id=id
        again.setAttribute('aria-label',T('Practise question '+(j+1)+' with new numbers','練習第 '+(j+1)+' 題的相似題'))
      }
      item.prepare=fill
    }
    return review
  }
  function result(row,feedback){
    live=row
    const s=stats(row),i=row.element,deck=cards(row)
    const win=s.won?collect(row):prize(i)
    const fresh=feedback&&s.won&&win.seed===row.seed&&win.year===year
    const root=h().page(s.perfect?T('Ten lights restored','十盞花燈亮起了'):s.won?T('9/10 · You won!','9/10 · 你贏了！'):T('Round complete','完成這一輪'),'finish',lobby,h().myth())
    root.classList.add('dmPage')
    const pic=art(root,360,156,()=>A.scene(i,s.lit,true));pic.className='vMural187'
    const score=el('div',root);score.className='vGreeting187'
    el('strong',score,T('Correct ','答對 ')+s.score+'/10').id='score187'
    el('span',score,T('Best · ','最佳 · ')+Math.max(row.best,s.score)+'/10')
    switchLoc(score,()=>{if(here(root)&&guard(row))result(row)})
    const story=el('div',root);story.className='vPromise187'
    art(story,72,84,()=>{
      if(s.won){
        oval(36,42,34,39,A.colours[i][3])
        at(36,42,1.2,()=>A.stone(i));A.spark(62,19,.85)
      }else at(36,73,.68,()=>bear(0,0,0,1,true,buddy))
    })
    const copy=el('div',story)
    el('strong',copy,s.won?stone(i)+(fresh?T(' earned!','到手了！'):T(' · Already displayed',' · 已在寶藏室')):T('Round complete','完成這一輪'))
    el('p',copy,s.perfect?guests[i][8+(+zh)]:s.won?T('Nine lights shine! Your stone is in the Treasure Room.','九盞花燈亮起了！寶石已放在寶藏室。'):
      win?T('Your stone is safe. Try a fresh set to beat your score.','寶石仍在。再挑戰新題目，刷新紀錄吧！'):T('Score 9/10 or more in a new round to win the stone.','再挑戰一輪，答對至少 9 題便可贏得寶石。'))
    if(s.won&&!s.hit[9]){
      const q=deck[9]
      VillagePhoenix.restartRow(root,null,10,null,q.show(row.picks[9][0]),q.show(q.answer),s.score,'win')
      el('p',root,q.work+' = '+q.show(q.answer))
    }
    if(feedback&&s.won&&lively())story.classList.add('vShine187')
    note(root,i)
    const primary=button(s.won?T('See my stone at home','回家看看寶石'):T('Try 10 new questions','再試 10 道新題目'),()=>{
      if(!root.isConnected)return
      if(s.won)goTreasure(i)
      else if(guard(row))begin(i,row)
    },root)
    primary.id='result187';primary.className='vGo187'
    if(s.won)VillagePhoenix.skyLink(root,'d',()=>year===row.year&&sameVisit(row,restored(i))?result(row):lobby(),()=>T('My result','我的成績'))
    const again=el('div',root);again.className='vGrid187'
    if(s.won)button(T('Play again','再玩一次'),()=>{if(root.isConnected&&guard(row))begin(i,row)},again).id='again187'
    else button(h().treasure(),()=>goTreasure(i),again).id='treasureFrom187'
    button(T('Other dragons','其他元素龍'),lobby,again).id='others187'
    answerBook(root,row,deck,s)
    dlg.scrollTop=0
  }
  function record(i){
    if(!validId(i))return null
    const row=restored(i),award=prize(i)
    const s=row?stats(row):null
    return {
      i,started:!!row,finished:!!s?.finished,lit:s?.lit||0,score:s?.score||0,
      ended:!!row&&!s.finished&&s.ended,question:row&&!s.finished&&!s.ended?s.idx+1:0,
      best:Math.max(row?.best||0,s?.finished?s.score:0),
      stoneYear:award?.year||0,
      local:dirty.has(qid(i))||dirty.has(k('stone.'+i))
    }
  }
  return {visitor,summary,name,short,stone,collection,hall,record}
})()
