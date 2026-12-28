// The current challenges record one actual choice per question. Older visits
// could contain several attempts. Read those as saved and count each wrong pick.
window.VillageRound=(()=>{
  function measure(picks,deck,modern){
    const idx=picks.length-1,hit=[],n=deck.length
    let first=0,misses=0,corrected=0,answered=0
    for(let j=0;j<=idx;j++){
      const turn=picks[j],answer=deck[j].answer
      hit.push(turn[0]===answer)
      if(hit[j])first++
      if(turn.length)answered++
      if(turn.at(-1)===answer)corrected++
      for(const pick of turn)if(pick!==answer)misses++
    }
    const done=modern?answered===n&&misses<=1:corrected===n
    const ended=!done&&misses>=2
    const won=done&&(modern?misses<=1:first===n)
    const solved=picks[idx].at(-1)===deck[idx].answer
    const locked=!!picks[idx].length
    return {idx,hit,first,misses,answered,locked,solved,done,won,ended,
      clean:misses===0,perfect:first===n,feathers:answered,score:first,lit:first,finished:done}
  }
  function read(picks,deck,modern){
    if(!Array.isArray(picks)||!picks.length||picks.length>deck.length)return null
    let misses=0
    for(let j=0;j<picks.length;j++){
      const turn=picks[j],q=deck[j],last=j===picks.length-1
      if(!Array.isArray(turn)||turn.length>4||(!last&&!turn.length)||
         new Set(turn).size!==turn.length||turn.some(v=>!q.options.includes(v)))return null
      const pos=turn.indexOf(q.answer)
      if(pos>=0&&pos!==turn.length-1)return null
      if(!modern){
        if(pos<0&&!last)return null
        continue
      }
      // A single corrected pair can be present when a legacy visit is resumed.
      if(turn.length>1&&(turn.length!==2||pos!==1))return null
      misses+=turn.length-Number(pos>=0)
      if(misses>=2&&(!last||misses!==2||pos>=0))return null
    }
    return measure(picks,deck,modern)
  }
  function move(row,deck,state,choice){
    if(state.done||state.ended)return null
    const picks=row.picks.slice(),j=state.idx
    if(state.locked){
      if(choice!==null)return null
      // An older unfinished round can contain an unanswered correction at
      // the last question. Finish with the original score on explicit Next.
      if(j+1<deck.length)picks.push([])
    }else{
      if(!deck[j].options.includes(choice))return null
      picks[j]=[choice]
    }
    return picks
  }
  // Both kinds of bird records and the surprise dragon use the same replay
  // logic. Keep earlier proof of a cup even while a new flight is unfinished.
  function recordBook({kind,version,deckFor,validId,validSeed}){
    const bird=kind==='c'
    const same=(o,fields)=>!!o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===fields.length&&fields.every(k=>Object.hasOwn(o,k))
    const modern=row=>row.v===version
    const currentProof=row=>row.best&&row.best.seed===row.seed&&row.best.legacy!=null
    const raw=(row,deck)=>measure(row.picks,deck,modern(row)&&!currentProof(row))
    function bestOf(row){
      if(!row.best)return null
      const best=row.best,deck=deckFor(best.seed,row.y,row[kind])
      const v=best.legacy??row.v,s=measure(best.picks,deck,v===version)
      return {score:s.first,has:s.won||bird&&v===1&&s.done}
    }
    function status(row,deck=deckFor(row.seed,row.y,row[kind])){
      const s=raw(row,deck),best=bestOf(row)
      if(bird)s.feathers=s.first
      return {...s,best:best?.score??null,has:!!best?.has}
    }
    function inspect(row,y,id){
      if(!validId(y,id)||!same(row,['v','y',kind,'seed','picks','best'])||
         !Number.isInteger(row.v)||row.v<1||row.v>version||row.y!==y||row[kind]!==id||!validSeed(row.seed))return false
      const best=row.best
      if(best!==null){
        const shape=bird?['seed','picks','at']:['seed','picks']
        if(best?.legacy!==undefined){
          if(!modern(row)||!Number.isInteger(best.legacy)||best.legacy<1||best.legacy>=version)return false
          shape.push('legacy')
        }
        if(!same(best,shape)||!validSeed(best.seed)||bird&&(!Number.isSafeInteger(best.at)||best.at<1))return false
        const full=read(best.picks,deckFor(best.seed,y,id),(best.legacy??row.v)===version)
        if(!full?.done)return false
        if(best.seed===row.seed&&JSON.stringify(row.picks)!==JSON.stringify(best.picks))return false
      }
      const current=read(row.picks,deckFor(row.seed,y,id),modern(row)&&!currentProof(row))
      if(!current)return false
      if(!current.done)return true
      const prior=bestOf(row)
      return !!prior&&current.first<=prior.score&&(!current.won||prior.has)
    }
    function retained(row){
      return !row?.best?null:modern(row)?row.best:{...row.best,legacy:row.v}
    }
    function start(seed,y,id,previous=null,restart=false){
      if(!validId(y,id)||!validSeed(seed))throw RangeError('Invalid challenge')
      if(previous){
        if(!inspect(previous,y,id)||seed===previous.seed||seed===previous.best?.seed)return null
        const s=status(previous)
        if(restart?!s.ended:!s.done)return null
      }else if(restart)return null
      return {v:version,y,[kind]:id,seed,picks:[[]],best:retained(previous)}
    }
    function advance(row,choice,when=Date.now()){
      const deck=deckFor(row.seed,row.y,row[kind]),s=raw(row,deck)
      const picks=move(row,deck,s,choice)
      if(!picks)return null
      const next={...row,v:version,picks,best:retained(row)}
      const after=measure(picks,deck,true)
      if(after.won){
        const prior=bestOf(row)
        if(!prior?.has||after.first>prior.score){
          next.best={seed:row.seed,picks}
          if(bird)next.best.at=prior?.has?row.best.at:when
        }
      }
      return next
    }
    return {status,inspect,start,advance,hasCup:row=>!!row?.best&&!!bestOf(row)?.has}
  }
  return Object.freeze({measure,read,move,recordBook})
})()
;
// The deck is bilingual and deterministic. Keep seed, slot order and numeric choices stable.
// No effort in a flight, including a second guess, creates a lesson mark.
window.PhoenixMath=(()=>{
  'use strict'
  const int=(n,low=0,high=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(n)&&n>=low&&n<=high
  const seedOK=n=>int(n,0,4294967295)
  const gradeOK=n=>int(n,1,6)
  const colourOK=n=>int(n,0,6)
  const pad=n=>String(n).padStart(2,'0')
  const price=n=>'$'+Math.floor(n/100)+'.'+pad(n%100)
  const hm=(n,full=false)=>(full?pad(Math.floor(n/60)):Math.floor(n/60)%12||12)+':'+pad(n%60)
  function decimal(n,base=100){
    return Math.floor(n/base)+(n%base?'.'+String(base+n%base).slice(1).replace(/0+$/,''):'')
  }
  const units={
    cm:['cm','厘米'],mm:['mm','毫米'],m:['m','米'],km:['km','公里'],sq:['m²','平方米'],cube:['cm³','立方厘米'],
    cap:['mL','毫升'],litre:['L','公升'],g:['g','克'],min:['min','分鐘'],hr:['h','小時'],sec:['s','秒'],
    speed:['km/h','公里／小時'],mpm:['m/min','米／分鐘'],percent:['%','%'],
    box:['boxes','盒','box'],crate:['boxes','箱','box'],boat:['boats','艘','boat'],d:['days','天','day'],trip:['trips','程','trip'],
    pct:['%','%'],deg:['°','°'],coins:['coins','枚','coin'],sqcm:['cm²','平方厘米']
  }
  function format(n,u,zh){
    if(!u)return String(n)
    if(u==='dollars')return '$'+n
    if(u==='money')return price(n)
    if(u==='clock'||u==='time')return hm(n,u==='time')
    if(u==='cm100')return decimal(n)+(zh?'厘米':' cm')
    if(u==='area100')return decimal(n)+(zh?'平方厘米':' cm²')
    if(u==='l1000')return decimal(n,1000)+(zh?'公升':' L')
    if(!units[u])throw Error('Unknown unit '+u)
    const [en,hk,one]=units[u]
    return n+(zh?hk:((en==='%'||en==='°')?'':' ')+(n===1&&one?one:en))
  }
  // No calls into global UI state or to Math.random. Local random stream per flight.
  function random(seed){
    let value=seed>>>0
    return (lo,hi)=>{
      if(lo>hi||!Number.isSafeInteger(hi-lo))throw RangeError('Invalid range '+lo+'..'+hi)
      value=(Math.imul(1664525,value)+1013904223)>>>0
      return lo+Math.floor((hi-lo+1)*value/4294967296)
    }
  }
  function pack(seed,y,c,zh=false){
    if(!seedOK(seed)||!gradeOK(y)||!colourOK(c))throw RangeError('Invalid flight')
    const r=random((seed^Math.imul(y,1000003)^Math.imul(765071,c+1))>>>0)
    const t=(en,hk)=>zh?hk:en
    const pick=a=>a[r(0,a.length-1)]
    function shuffle(a){
      const b=a.slice()
      for(let j=b.length-1;j>0;j--){const k=r(0,j);[b[k],b[j]]=[b[j],b[k]]}
      return b
    }
    const deck=[],seen=new Set()
    const formatHere=(n,u)=>format(n,u,zh)
    function q(code,prompt,answer,u,hint,work,model,alts=[],config={}){
      const {step=1,low=0,high=Number.MAX_SAFE_INTEGER,visible=false,full=false}=config
      if(!int(answer,low,high)||!int(step,1)||!model?.length||!work||!hint||!prompt)throw Error('Bad question '+[c,y,code,answer,low,high])
      const show=n=>formatHere(n,u)
      const around=[1,-1,2,-2,3,-3,4,-4,5,-5].map(i=>answer+i*step)
      const extras=new Set()
      function take(n){
        if(n!==answer&&int(n,low,high)&&!extras.has(n)&&extras.size<3)extras.add(n)
      }
      if(config.only)config.only.forEach(take)
      else shuffle(alts).slice(0,2).forEach(take)
      shuffle(around.slice(0,4)).forEach(take)
      shuffle(around.slice(4)).forEach(take)
      if(extras.size!==3)throw Error('Not enough choices for '+code)
      const options=shuffle([answer,...extras])
      const result=show(answer)
      return {code,prompt,answer,unit:u,options,show,hint,work:full?work:work+' = '+result,model,visible}
    }
    // Each route introduces a skill, varies it, then asks for a less familiar quantity.
    const make=[lanterns,market,clockTower,garden,bay,stars,kites][c]
    const ctx={r,t,pick,shuffle,q,fmt:formatHere}
    for(let j=0;j<10;j++){
      for(let a=0;a<64;a++){
        const item=make(ctx,y,j)
        const id=item.code==='V-factor'?'factor-'+item.model[1]:JSON.stringify([item.code,item.model,item.answer])
        if(seen.has(id)&&a<63)continue
        if(seen.has(id))throw Error('Repeated item '+id)
        if(deck.length>1){
          const last=deck.at(-1),prev=deck.at(-2)
          const pos=item.options.indexOf(item.answer)
          if(last.options[pos]===last.answer&&prev.options[pos]===prev.answer){
            const k=(pos+r(1,3))%4
            ;[item.options[pos],item.options[k]]=[item.options[k],item.options[pos]]
          }
        }
        seen.add(id);deck.push(item);break
      }
    }
    return deck
  }

  // Red • Lantern Lane. Find the missing quantities for the evening parade.
  function lanterns({r,t,pick,q},y,j){
    const small=y===1
    const sum=t('Put both groups together.','把兩組合起來。')
    const less=t('Start with the total. Take away the part you know.','從總數減去已知的部分。')
    const gap=t('Match them in pairs. Count the ones left over.','逐一配對，再數一數多出來的。')
    const times=t('Each row has the same number. Multiply the rows by the number in one row.','每行數量相同。把行數乘以每行的數量。')
    if(y<=3&&!(y===2&&[3,6,8,9].includes(j))&&!(y===3&&[1,3,5,6,8,9].includes(j))){
      const a=small?r(3,j<2?7:11):y===2?r(105,580):r(1180,5500)
      const b=small?r(2,Math.min(j<2?10:20,20)-a):y===2?r(35,315):r(285,2960)
      const n=a+b
      const opts={high:small?20:y===2?999:9999,step:small?1:pick([1,10,100])}
      if([0,4,6].includes(j)){
        const text=j===0?t(`There are ${a} red lanterns and ${b} gold ones. How many in all?`,`紅燈籠有 ${a} 盞，金燈籠有 ${b} 盞。合共有多少盞？`):
          j===4?t(`We lit ${a} lanterns. Then we lit ${b} more. How many are lit now?`,`我們點亮了 ${a} 盞燈籠，再點亮 ${b} 盞。現在有多少盞亮着？`):
          t(`We need ${a} stars for a gate and ${b} for a cart. How many stars do we need?`,`裝飾大門要用 ${a} 顆星星，花車要用 ${b} 顆。一共要用多少顆？`)
        return q('R-add',text,n,'',sum,`${a} + ${b}`,['join',a,b],[Math.abs(a-b),n+1,n-1],{...opts,visible:small&&j===0})
      }
      if(j===1||j===5){
        return q('R-take',j===1?t(`We had ${n} lanterns. We gave away ${b}. How many are left?`,`原有 ${n} 盞燈籠，送出 ${b} 盞。還有多少盞？`):
          t(`The wind blew out ${b} of our ${n} candles. How many are still lit?`,`我們有 ${n} 支蠟燭，風吹熄了 ${b} 支。還有多少支亮着？`),
          a,'',less,`${n} − ${b}`,['take',n,b],[n+b,b,a+1,a-1],opts)
      }
      if(j===2||j===8)return q('R-gap',t(`One cart carries ${n} lanterns. The other carries ${a}. How many more does the first cart carry?`,`第一輛花車有 ${n} 盞燈籠，第二輛有 ${a} 盞。第一輛比第二輛多多少盞？`),
        b,'',gap,`${n} − ${a}`,['gap',n,a],[a+n,b+1,b-1],opts)
      if(j===7)return q('R-start',t(`We added ${a} stars. Now there are ${n}. How many were there at first?`,`加上 ${a} 顆星星後，有 ${n} 顆。原有多少顆？`),b,'',
        t('Go backwards. Take off the stars we added.','倒過來想，減去剛加的星星。'),`${n} − ${a}`,['missing',a,n],[n+a,a,b+1],opts)
      return q('R-more',t(`We need ${n} lanterns. We have ${b}. How many more do we need?`,`我們需要 ${n} 盞燈籠，已有 ${b} 盞。還欠多少盞？`),a,'',
        t('Find the missing part. What goes with the lanterns we have to make the total?','想一想，已有的燈籠加多少盞才夠？'),`${n} − ${b}`,['missing',b,n],[n+b,b,a+1],opts)
    }
    if((y===2||y===3||y===4&&j<5)&&j!==9){
      const a=r(3,y===2?8:y===3?9:24),b=r(y===2?3:12,y===2?9:y===3?95:68)
      const n=a*b
      if(y===4&&j===2||j===6){
        const u=r(2,y===2?6:14)
        return q('R-extra',t(`There are ${a} rows of ${b} stars and ${u} loose stars. How many stars in all?`,`有 ${a} 行星星，每行 ${b} 顆，另有 ${u} 顆。一共有多少顆？`),n+u,'',
          t('Count the full rows, then add the loose stars.','先算出各行的總數，再加上其餘的星星。'),`${a} × ${b} + ${u}`,['groupsPlus',a,b,u],[n,n-u,(a+u)*b,n+u+1])
      }
      if(j===8||j===3||y===4&&j===1)return q('R-share',t(`Hang ${n} lanterns in ${a} equal rows. How many go in each row?`,`把 ${n} 盞燈籠平均掛成 ${a} 行。每行有多少盞？`),
        b,'',t('Share the total equally among the rows.','把總數按行數平分。'),`${n} ÷ ${a}`,['share',n,a],[a,b+1,b-1,n-a],{low:1})
      return q('R-times',t(`We made ${a} rows of ${b} lanterns. How many lanterns did we make?`,`我們製作了 ${a} 行燈籠，每行 ${b} 盞。一共做了多少盞？`),n,'',times,`${a} × ${b}`,['groups',a,b],[n+a,n-b,a+b,n+b],{low:1})
    }
    if(y<=4){
      const a=r(3,y===2?8:y===3?9:31),b=r(y===2?4:12,y===2?9:y===3?65:82),n=a*b
      const d=r(2,Math.min(39,n-2))
      if(y===4&&[5,7,8].includes(j)){
        const u=r(3,11)
        if(j===7)return q('R-double',t(`Two lanes have ${a} and ${b} poles. Each pole has ${u} lanterns. How many lanterns are there?`,`兩條街分別有 ${a} 和 ${b} 條柱。每條柱掛 ${u} 盞燈籠。合共有多少盞？`),
          (a+b)*u,'',t('Find the total number of poles first.','先求出柱的總數。'),`(${a} + ${b}) × ${u}`,['joinTimes',a,b,u],[a+b*u,a*u+b,(a+b)*(u-1)])
        return q('R-spare',t(`${a} rows are full. We used ${n+u} lanterns altogether, including ${u} by the door. How many are in each equal row?`,`一共用了 ${n+u} 盞燈籠，其中 ${u} 盞掛在門旁，其餘平均掛成 ${a} 行。每行掛了多少盞？`),b,'',
          t('Set the door lanterns aside. Divide the rest equally.','先扣除門旁的燈籠，再把其餘的平分。'),`(${n+u} − ${u}) ÷ ${a}`,['takeShare',n+u,u,a],[b+u,b-u,a])
      }
      return q('R-use',t(`We have ${a} packs of ${b} candles. We use ${d} candles. How many are left?`,`我們有 ${a} 包蠟燭，每包 ${b} 支。用了 ${d} 支，還餘多少支？`),n-d,'',
        t('Find the total in the packs before taking away the candles we used.','先算出整批蠟燭的數量，再減去用掉的。'),`${a} × ${b} − ${d}`,['groupsTake',a,b,d],[n,n+d,a*(b-d),n-d+1])
    }
    if(y===5){
      const [m,d]=pick([[1,3],[1,4],[2,5],[3,5],[3,8],[5,8],[2,3],[3,4]])
      const unit=r(5,36),n=d*unit,lit=unit*m
      const hint=t(`Split ${n} into ${d} equal parts. Count ${m} of them.`,`把 ${n} 平分成 ${d} 份，再取其中 ${m} 份。`)
      if(j<4)return q('R-part',t(`${m}/${d} of the ${n} lanterns have tassels. How many have tassels?`,`${n} 盞燈籠中，${m}/${d} 有流蘇。有流蘇的有多少盞？`),lit,'',
        hint,`${n} ÷ ${d} × ${m}`,['fraction',n,m,d],[n-lit,unit,n-m,lit+unit])
      if(j<7)return q('R-rest',t(`Of ${n} lanterns, ${m}/${d} are lit. How many are still dark?`,`共 ${n} 盞燈籠，已點亮了其中的 ${m}/${d}。還有多少盞未亮？`),n-lit,'',
        t(`${m} out of ${d} equal parts ${m===1?'is':'are'} lit. Count the other parts.`,`${d} 份中有 ${m} 份已亮。算一算其餘的份數。`),`${n} ÷ ${d} × (${d} − ${m})`,['fractionRest',n,m,d],[lit,unit,n-m])
      const loose=r(2,Math.min(18,n-lit))
      return q('R-lit',t(`We lit ${m}/${d} of ${n} lanterns, then ${loose} more. How many are lit?`,`共有 ${n} 盞燈籠，先點亮了其中的 ${m}/${d}，再點亮 ${loose} 盞。多少盞已亮？`),lit+loose,'',
        t('Find the first group that was lit. Then add the extra lanterns.','先求第一批亮起的燈籠數目，再加上後來點亮的。'),`${n} ÷ ${d} × ${m} + ${loose}`,['fractionPlus',n,m,d,loose],[lit,n-lit,n-loose,lit-loose])
    }
    const p=pick([15,20,25,30,35,40,60,65,70,75,80,85]),n=r(3,25)*20,b=p*n/100
    if([0,2,4].includes(j))return q('R-percent',t(`${p}% of the ${n} lanterns have bells. How many have bells?`,`${n} 盞燈籠中，${p}% 掛了鈴鐺。有多少盞掛了鈴鐺？`),b,'',
      t('The full set is 100%. Multiply it by the given percentage.','總數是 100%。用總數乘以所給的百分率。'),`${n} × ${p}%`,['percent',n,p],[n-b,p,n-p,b+5])
    if([1,3,5].includes(j))return q('R-percentOf',t(`We lit ${b} out of ${n} lanterns. What percentage did we light?`,`${n} 盞燈籠中，已點亮 ${b} 盞。點亮的佔總數的百分之幾？`),p,'pct',
      t('Divide the part by the whole. Express the result as a percentage.','把部分除以總數，再化為百分率。'),`${b} ÷ ${n} × 100%`,['toPct',b,n],[100-p,p+10,p-10],{step:5,high:100})
    if([6,8].includes(j))return q('R-percentLeft',t(`The wind blew out ${p}% of ${n} lit lanterns. How many are still lit?`,`風吹熄了 ${n} 盞亮着的燈籠中的 ${p}%。還有多少盞亮着？`),n-b,'',
      t('Subtract the percentage that went out from 100%.','用 100% 減去熄滅的百分率。'),`${n} × (100% − ${p}%)`,['pctRest',n,p],[b,100-p,n-p])
    const v=r(3,12)
    return q('R-percentShare',t(`We have ${n*v} lanterns. ${p}% are red. Divide the red ones equally among ${v} floats. How many red lanterns per float?`,`共有 ${n*v} 盞燈籠，其中 ${p}% 是紅色的。把紅燈籠平均掛在 ${v} 輛花車上。每輛有多少盞紅燈籠？`),b,'',
      t('Find the red lanterns first, then share them equally.','先求紅燈籠的總數，再按花車的數目平分。'),`${n*v} × ${p}% ÷ ${v}`,['pctShare',n*v,p,v],[n,b*v,n-b,b+5])
  }

  // Orange • Fruit Market. All shop amounts are whole dollars or integer cents.
  function market({r,t,pick,q,fmt},y,j){
    const total=t('Add the two prices.','把兩個價錢相加。')
    const change=t('Take the cost away from the money paid.','用付出的金額減去價錢。')
    const gap=t('Take the smaller price away from the larger one.','用較高的價錢減去較低的價錢。')
    const multiply=t('The baskets cost the same. Multiply the price by the number of baskets.','每籃的價錢相同。把每籃的價錢乘以籃數。')
    const share=t('Divide the total cost by the number of bags.','用總值除以袋數。')
    if(y===1||y===2&&j<5){
      const unit='dollars',p=y===1,paid=p?10:pick([50,100])
      const a=p?r(2,6):r(11,Math.floor(paid*.6)),b=p?r(1,10-a):r(4,paid-a-2)
      const options={high:p?10:100,low:1}
      if(j===0||j===3||j===7){
        const values=p?[[1,1,1],[2,2],[2,1],[2,1,1],[2,2,1],[5,1],[5,2],[5,2,1],[2,2,2],[2,2,2,1],[5,2,2],[5,2,2,1],[5,5],[2,2,1,1]]:
          [[10,10,5],[20,10],[20,20,5],[20,10,2],[20,10,10],[50,10,5],[50,20],[50,20,10],[50,10,10,5],[20,20,20,5]]
        const money=pick(values),n=money.reduce((a,b)=>a+b,0)
        return q('O-coins',t('How much can you spend with this money?','這些錢合共是多少元？'),n,unit,
          t('Start with the largest value and add each amount once.','從面額最大的開始，每個數值只加一次。'),money.map(x=>'$'+x).join(' + '),
          ['coins',...money],[money.length,n+1,n-money.at(-1),n+money.at(-1)],{...options,visible:true})
      }
      if(j===1||j===4||j===8){
        const invite=t(`A pear costs $${a}. An orange costs $${b}. How much for one of each?`,`一個梨售 $${a}，一個橙售 $${b}。各買一個共需多少元？`)
        return q('O-pair',invite,a+b,unit,total,`$${a} + $${b}`,['prices',a,b],[(a-b),a+b+1,a+b-1,b],options)
      }
      if(j===5||j===9){
        const n=r(5,9),d=r(1,n-2)
        return q('O-short',t(`Grapes cost $${n}. You have $${d}. How much more do you need?`,`一串提子售 $${n}，你有 $${d}。還欠多少元？`),n-d,unit,
          t('Count on from what you have up to the price.','從已有的金額數到所需的價錢。'),`$${n} − $${d}`,['cashGap',n,d],[n+d,d,n-d+1],options)
      }
      const cost=p?r(1,9):r(5,paid-5)
      return q('O-change',t(`You pay $${paid} for a melon that costs $${cost}. How much change do you get?`,`一個蜜瓜售 $${cost}。付 $${paid}，應找回多少元？`),paid-cost,unit,
        change,`$${paid} − $${cost}`,['change',paid,cost],[cost,paid-cost-1,paid-cost+1],options)
    }
    if(y<=3){
      const a=r(2,9),cost=y===2?r(3,9):r(12,66),n=a*cost
      if(j===0||j===5||j===7){
        return q('O-baskets',t(`A fruit basket costs $${cost}. How much do ${a} baskets cost?`,`每個果籃售 $${cost}。買 ${a} 個果籃共需多少元？`),n,'dollars',
          multiply,`$${cost} × ${a}`,['cost',cost,a],[cost+a,n+cost,n-a,n-cost],{low:1})
      }
      if(j===1||j===6||j===9&&y===2){
        return q('O-bags',t(`${a} bags of plums cost $${n} in all. Each bag costs the same. How much is one bag?`,`${a} 袋布冧共售 $${n}。每袋價錢相同，一袋售多少元？`),cost,'dollars',
          share,`$${n} ÷ ${a}`,['unitPrice',n,a],[a,cost+1,cost-1,n-a],{low:1})
      }
      if(y===2||j===2){
        const price=r(28,76),extra=r(6,23)
        return q('O-gap',t(`Melons cost $${price+extra} a box. Pears cost $${price} a box. How much more does a box of melons cost than a box of pears?`,`每箱蜜瓜售 $${price+extra}，每箱梨售 $${price}。一箱蜜瓜比一箱梨貴多少元？`),extra,'dollars',
          gap,`$${price+extra} − $${price}`,['cashGap',price+extra,price],[price+extra,price,extra+10,extra+1],{low:1})
      }
      if(j===3||j===8){
        const cash=n+r(2,cost-1)
        return q('O-max',t(`A box of pears costs $${cost}. You have $${cash}. How many boxes can you afford?`,`每箱梨售 $${cost}。你有 $${cash}，最多可以買多少箱？`),a,'crate',
          t('Divide the money by the price of one box. Count only whole boxes.','用現有的錢除以每箱的價錢，只計可買的整箱數量。'),
          t(`${cash} ÷ ${cost} = ${a} remainder ${cash-n}. Buy ${a} boxes.`,`${cash} ÷ ${cost} = ${a} 餘 ${cash-n}，可買 ${a} 箱。`),
          ['maxBuy',cash,cost],[a+1,cash-n,a-1],{full:true,low:1})
      }
      const paid=Math.ceil((n+10)/100)*100
      return q('O-pay',t(`You buy ${a} boxes of oranges at $${cost} each. You pay $${paid}. What is your change?`,`買 ${a} 箱橙，每箱 $${cost}。付 $${paid}，應找回多少元？`),paid-n,'dollars',
        t('Find the cost of all the boxes. Then subtract it from the amount paid.','先算各箱的總值，再從付出的金額中減去總值。'),
        `$${paid} − (${a} × $${cost})`,['pay',paid,a,cost],[n,paid-cost,paid-n+10,paid-n-10],{low:1})
    }
    const unit='money',options={low:10,step:10}
    const a=r(35,192)*10,b=r(21,88)*10,n=a+b
    if(y===4||y===5&&j===0){
      if([0,3,7].includes(j)){
        return q('O-decimal',t(`Berries cost ${price(a)}. A pear costs ${price(b)}. What is the total?`,`一盒莓果售 ${price(a)}，一個梨售 ${price(b)}。各買一份共需多少元？`),
          n,unit,t('Align the decimal points. Ten 10-cent coins make one dollar.','把小數點對齊，十個一角就是一元。'),
          `${price(a)} + ${price(b)}`,['pricesD',a,b],[n+100,n-100,n+10,n-10],options)
      }
      if([2,5,8].includes(j)){
        return q('O-decGap',t(`A pineapple costs ${price(n)}. A mango costs ${price(b)}. How much cheaper is the mango?`,`一個菠蘿售 ${price(n)}，一個芒果售 ${price(b)}。芒果便宜多少元？`),
          a,unit,gap,`${price(n)} − ${price(b)}`,['gapD',n,b],[n+b,a-100,a+100,a+10],options)
      }
      const cash=5000,more=j>=6,amount=more?n:a
      return q('O-decChange',more?t(`A melon costs ${price(a)} and an orange costs ${price(b)}. Pay $50 for both. What is your change?`,`一個蜜瓜售 ${price(a)}，一個橙售 ${price(b)}。各買一個，付 $50，應找回多少元？`):
        t(`Fruit costs ${price(a)}. You pay $50. How much change should you get?`,`買水果要付 ${price(a)}。付 $50，應找回多少元？`),cash-amount,unit,more?t('Add the prices before finding your change.','先把價錢相加，再算出找回的金額。'):change,
        more?`$50 − (${price(a)} + ${price(b)})`:`$50 − ${price(a)}`,['payD',cash,a,more?b:0],[amount,cash-amount+100,cash-b,cash-amount-10],options)
    }
    const boxes=r(3,8),all=a*boxes
    if(y===5){
      if([1,2,5].includes(j))return q('O-decTimes',t(`One basket costs ${price(a)}. What do ${boxes} baskets cost?`,`每個果籃售 ${price(a)}。買 ${boxes} 個果籃共需多少元？`),all,unit,multiply,
        `${price(a)} × ${boxes}`,['costD',a,boxes],[all+100,all-a,all+a,a+boxes*100],options)
      if(j===3||j===6){
        return q('O-twoKinds',t(`You buy ${boxes} packs of grapes at ${price(a)} each and a pear for ${price(b)}. How much in all?`,`買 ${boxes} 包提子，每包售 ${price(a)}，另買一個售 ${price(b)} 的梨。共需多少元？`),
          all+b,unit,t('Pay for all the grapes, but count the pear only once.','算出所有提子的價錢，梨的價錢只加一次。'),
          `${boxes} × ${price(a)} + ${price(b)}`,['mixedD',boxes,a,b],[all,n*boxes,all+b+100,all+b-100],options)
      }
      const paid=20000
      return q('O-paidD',t(`You buy ${boxes} bags of kiwis at ${price(a)} each. You pay $200. How much change should you get?`,`買 ${boxes} 袋奇異果，每袋 ${price(a)}。付 $200，應找回多少元？`),paid-all,unit,
        t('Multiply to get the total, then subtract that amount from $200.','先用乘法求總值，再從 $200 減去總值。'),
        `$200 − (${boxes} × ${price(a)})`,['payManyD',paid,boxes,a],[all,paid-a,paid-all+100,paid-all-100],options)
    }
    if(j<3){
      return q('O-decUnit',t(`${boxes} identical boxes of peaches cost ${price(all)}. How much is one box?`,`${boxes} 箱相同的蜜桃共售 ${price(all)}。每箱售多少元？`),a,unit,
        t('Share the total price equally among the boxes. Check by multiplying.','用總值除以箱數，再用乘法驗算。'),
        `${price(all)} ÷ ${boxes}`,['unitD',all,boxes],[a-100,a+100,a+10,a-10],options)
    }
    const cost=r(3,32)*4,p=pick([5,10,15,20,25,30,40]),discount=cost*p,now=cost*100-discount
    if(j===3||j===5)return q('O-save',t(`A fruit hamper costs $${cost}. The shop takes ${p}% off. How much do you save?`,`果籃原價 $${cost}，現減價 ${p}%。可節省多少元？`),discount,unit,
      t('Multiply the original price by the percentage saved.','省下的金額是原價的百分之幾？'),`$${cost} × ${p}%`,['save',cost,p],[now,cost*100,discount+100,discount-100],options)
    if(j===4||j===6||j===8)return q('O-sale',t(`A box of mangoes costs $${cost}. The shop takes ${p}% off. How much do you pay?`,`一箱芒果原價 $${cost}，現減價 ${p}%。要付多少元？`),now,unit,
      t('The full price is 100%. Subtract the discount percentage.','原價是 100%。減去減價的百分率。'),`$${cost} × (100% − ${p}%)`,['sale',cost,p],
      [discount,cost*100,now+100,now-100],options)
    const goods=r(2,5),fee=r(3,15)
    return q('O-delivery',t(`${goods} boxes cost $${cost} each. Save ${p}% on the fruit, then add $${fee} for delivery. What is the bill?`,`買 ${goods} 箱水果，每箱 $${cost}。水果減價 ${p}% 後，另付 $${fee} 運費。共需多少元？`),
      now*goods+fee*100,unit,t('Only the fruit is discounted. Add the delivery fee at the end.','只有水果減價。最後才加上運費。'),
      `${goods} × $${cost} × ${100-p}% + $${fee}`,['delivery',goods,cost,p,fee],[goods*now,goods*discount+fee*100,goods*cost*100+fee*100,now+fee*100],options)
  }

  // Yellow • Sun Tower. Clock faces use minutes past twelve. Timetables use minutes since midnight.
  function clockTower({r,t,pick,q,fmt},y,j){
    const full=x=>hm(x,true)
    const min=x=>fmt(x,'min')
    const climb=t('Start at the earlier time. Count on to the next hour and then to the finish.','從較早的時間數到下一個整點，再數到結束時間。')
    const forward=t('Move forwards. After 60 minutes the hour changes.','向前數。每過 60 分鐘便多一小時。')
    const minute=t('1 minute = 60 seconds','1 分鐘 = 60 秒')
    if(y<=2){
      const little=y===1,step=little?30:j<3?5:1
      if(j<3||j===5||little&&j===7){
        const h=r(1,12),mm=little?j===0?0:j===1?30:pick([0,30]):step*r(1,60/step-1)
        const n=(h*60+mm)%720
        const hint=little?t('Read the short hand. The long hand at 12 means o’clock and at 6 means half past.','先看短針。長針指着 12 是整點，指着 6 是半點。'):
          t('Read the short hand first. Each number on the long hand’s path marks five more minutes.','先看短針。長針每走一個大格就是 5 分鐘。')
        const work=t(`The hour is ${h}. The long hand shows ${mm} ${mm===1?'minute':'minutes'}. It is ${hm(n)}.`,`短針表示 ${h} 時，長針表示 ${mm} 分。現在是 ${hm(n)}。`)
        const distract=[(n+60)%720,(n+660)%720,n-mm+(mm+30)%60]
        if(!little)distract.push(n-mm+Math.floor(mm/5))
        return q('Y-read',t('The tower bell rings now. What time does the clock show?','鐘樓響起了。鐘面顯示甚麼時間？'),n,'clock',hint,work,
          ['clock',n,0],distract,{high:719,step,visible:true,full:true})
      }
      if(j===4||j===8){
        const day=r(2,21),delta=r(2,little?5:7),back=j===8
        const from=back?day+delta:day
        return q('Y-date',back?t(`The parade is on ${from} June. We meet ${delta} days before it. Which day of June is our meeting?`,`巡遊在 6 月 ${from} 日舉行。我們在巡遊前 ${delta} 天集合。集合是 6 月幾日？`):
          t(`Today is ${from} June. The bell festival is ${delta} days later. Which day of June is the festival?`,`今天是 6 月 ${from} 日。${delta} 天後是鐘聲節。鐘聲節是 6 月幾日？`),
          back?day:day+delta,'',back?t('Move back one box for each day. Do not count the starting box.','每過一天往前推一格，不計起點。'):t('Tomorrow is one day later. Start counting in the next box.','明天才是一天後。從下一格開始數。'),
          `${from} ${back?'−':'+'} ${delta}`,['calendar',from,back?-delta:delta],[from,back?from+delta:from-delta],{low:1,high:30,visible:true})
      }
      const start=r(1,9)*60+(little?pick([0,30]):r(1,11)*5)
      const delta=little?60:pick([5,10,15,20,25,30])
      const back=j===6||j===9,n=back?start-delta:start+delta
      const span=little?t('an hour','一小時'):t(delta+' minutes',delta+' 分鐘')
      const prompt=back?t(`The clock shows the end of the show. What time was it ${span} earlier?`,`鐘面顯示表演結束的時間。${span}前是甚麼時間？`):
        t(`The clock shows the time now. What time will it be ${span} later?`,`鐘面顯示現在的時間。${span}後是甚麼時間？`)
      return q('Y-shift',prompt,n,'clock',back?t('Read the clock first. Count back from that time.','先讀出鐘面上的時間，再倒數。'):
        little?t('Keep the long hand in place. Move the short hand on by one hour.','長針位置不變，短針向前移一個大格。'):forward,
        `${hm(start)} ${back?'−':'+'} ${little?t('1 h','1 小時'):min(delta)}`,['clock',start,back?-delta:delta],[start,back?start+delta:start-delta,n+60,n-60],{high:719,step:little?30:5,visible:true})
    }
    if(y===6&&j>=2){
      const hours=pick([2,3,4,5]),kmh=r(6,22)*5,km=kmh*hours
      if(j===2||j===6)return q('Y-speed',t(`A phoenix flies ${km} km in ${hours} hours. What is its average speed?`,`鳳凰用 ${hours} 小時飛了 ${km} 公里。平均速率是多少？`),
        kmh,'speed',t('Average speed is total distance divided by total time.','平均速率等於總距離除以總時間。'),`${km} ÷ ${hours}`,['speed',km,hours],[km*hours,kmh+10,kmh-10],{step:5})
      if(j===3||j===7){
        const mins=pick([15,30,45,75,90]),speed=r(6,24)*4
        return q('Y-distance',t(`Flying at ${speed} km/h, how far does the phoenix fly in ${mins} minutes?`,`鳳凰以每小時 ${speed} 公里的速率飛行，${mins} 分鐘可飛多少公里？`),
          speed*mins/60,'km',t('Change minutes into hours before multiplying by the speed.','先把分鐘化為小時，再乘以速率。'),
          `${speed} × (${mins} ÷ 60)`,['flight',speed,mins],[speed,speed*mins,speed/4,speed*mins/60+4],{low:1})
      }
      if(j===4||j===8){
        const n=pick([12,16,20,24,25,30,36,40]),s=r(9,20)*10
        return q('Y-duration',t(`The parade moves at ${s} m/min. How many minutes will it take to cover ${s*n} m?`,`巡遊隊伍每分鐘前進 ${s} 米。走完 ${s*n} 米要多少分鐘？`),
          n,'min',t('Divide distance by the distance covered each minute.','把全程除以每分鐘前進的距離。'),`${s*n} ÷ ${s}`,['duration',s*n,s],[n-5,n+5,s])
      }
      const v=r(2,4),k=v+1,base=r(14,28),other=base+(v+k)*r(2,5)
      const d1=base*v,d2=other*k
      return q('Y-average',t(`The phoenix flies ${d1} km in ${v} hours and ${d2} km in the next ${k} hours. What is its average speed for the whole flight?`,`鳳凰先用 ${v} 小時飛 ${d1} 公里，再用 ${k} 小時飛 ${d2} 公里。全程的平均速率是多少？`),
        (d1+d2)/(v+k),'speed',t('Add both distances and both travel times. Divide the totals.','把兩段距離相加，時間也相加。再用總距離除以總時間。'),
        `(${d1} + ${d2}) ÷ (${v} + ${k})`,['avgSpeed',d1,v,d2,k],[base,other,base+other,Math.floor((base+other)/2)])
    }
    if(y===5&&[2,5,8].includes(j)){
      const [m,d]=pick([[1,2],[1,3],[2,3],[1,4],[3,4],[3,5],[5,6],[7,10]])
      const n=r(1,3)
      return q('Y-fraction',t(`The bell rehearsal lasts ${n} ${n===1?'hour':'hours'} and ${m}/${d} of an hour. How many minutes is that?`,`鐘聲綵排長 ${n} 小時又 ${m}/${d} 小時。即是多少分鐘？`),
        n*60+m*60/d,'min',t('Turn the whole hours and the fraction of an hour into minutes separately.','分別把整數和分數部分的小時化為分鐘。'),
        `${n} × 60 + 60 ÷ ${d} × ${m}`,['fracHour',n,m,d],[n*60+m,n*60+60/d,n*60+m*10,n*60+60],{step:5})
    }
    if((y===3||y===4)&&[1,6,9].includes(j)){
      const few=r(1,y+1),sec=r(1,11)*5
      if(j===9){
        const laps=r(3,7),s=r(4,11)*5
        return q('Y-laps',t(`Each flight lasts ${s} seconds. How many seconds do ${laps} flights take, with no breaks?`,`每次飛行需 ${s} 秒。連續飛行 ${laps} 次，中間不休息，共需多少秒？`),
          s*laps,'sec',t('Each flight is the same length of time. Add it once per flight.','每次飛行的時間相同。按飛行次數重複相加。'),`${s} × ${laps}`,['seconds',s,laps],[s+laps,s*(laps+1),s*(laps-1)],{step:5})
      }
      return q('Y-seconds',t(`A bell rings for ${few} ${few===1?'minute':'minutes'} and ${sec} seconds. How many seconds in all?`,`鐘聲持續了 ${few} 分 ${sec} 秒。即是多少秒？`),
        few*60+sec,'sec',minute+t('. Convert the whole minutes, then add the seconds.','。先把整分鐘化為秒，再加餘下的秒數。'),`${few} × 60 + ${sec}`,['secondsTotal',few,sec],[few*100+sec,few*60,few+sec],{step:5})
    }
    const start=r(8,16)*60+r(1,11)*5
    const span=r(4,y===3?18:30)*5
    const end=start+span,tm={step:5,high:1439}
    if(y>=4&&[4,7,9].includes(j)){
      const runs=r(3,5),s=r(11,28),gap=r(3,9)
      const total=runs*s+(runs-1)*gap
      if(j===4)return q('Y-shows',t(`${runs} performances last ${s} minutes each. There is a ${gap}-minute break between performances. How many minutes from start to finish?`,`共有 ${runs} 場表演，每場 ${s} 分鐘。每兩場之間休息 ${gap} 分鐘。從開始到結束共多少分鐘？`),
        total,'min',t('There is no break after the last performance. Count the spaces between shows.','最後一場結束後不用休息。數一數表演之間有多少個空位。'),`${runs} × ${s} + ${runs-1} × ${gap}`,['breaks',runs,s,gap],[runs*s,runs*(s+gap),total-gap],{low:1})
      const stop=pick([10,15,20,25,30]),extra=r(2,10)*5
      return q('Y-legs',t(`Leave at ${full(start)}. Fly for ${span} min, rest for ${stop} min, then fly for ${extra} min. At what time do you arrive?`,`${full(start)} 出發。先飛 ${span} 分鐘，休息 ${stop} 分鐘，再飛 ${extra} 分鐘。幾時到達？`),
        end+stop+extra,'time',t('Include the rest. Count on by all three intervals.','把休息也算進去。從出發時間順數三段時間。'),`${full(start)} + ${min(span+stop+extra)}`,['legs',start,span,stop,extra],[end+extra,end+stop,end],tm)
    }
    if([0,3,5].includes(j)&&!(y===6&&j!==0))return q('Y-clockDiff',t(`The tower opens at ${full(start)} and closes at ${full(end)}. How many minutes is it open?`,`鐘樓在 ${full(start)} 開放，${full(end)} 關閉。共開放多少分鐘？`),span,'min',
      start%60+span>=60?climb:t('Find the difference between the minutes. The hour stays the same.','小時不變，只需計算分鐘的差。'),
      `${full(end)} − ${full(start)}`,['elapsed',start,end],[span+60,span-60,span+10,span-10],{step:5,low:5})
    const back=j===2||j===7||j===8
    return q('Y-time',back?t(`A parade lasts ${span} minutes and ends at ${full(end)}. At what time does it start?`,`巡遊長 ${span} 分鐘，在 ${full(end)} 結束。幾時開始？`):
      t(`Rehearsal starts at ${full(start)} and lasts ${span} minutes. At what time does it end?`,`綵排在 ${full(start)} 開始，長 ${span} 分鐘。幾時結束？`),
      back?start:end,'time',back?t('Work backwards from the end. Each hour is 60 minutes.','從結束時間倒數。每小時有 60 分鐘。'):forward,`${full(back?end:start)} ${back?'−':'+'} ${min(span)}`,
      ['shift',back?end:start,back?-span:span],[start+span*2,start-span,back?start+60:end-60],tm)
  }

  // Green • Bamboo Garden. Read lengths, distinguish a fence from the enclosed surface, measure a tank.
  function garden({r,t,pick,q},y,j){
    const read=t('Follow each end down to the ruler. Count spaces, not marks.','從兩端往下看尺的刻度，數一數中間有多少格。')
    const cm=t('1 m = 100 cm. Keep the units the same.','1 米 = 100 厘米。先把單位統一。')
    const convert=t('Convert to the smaller unit before adding.','先化為較小的單位，再相加。')
    const difference=t('Line up the stems at one end. The uncovered part is the difference.','把竹枝的一端對齊，多出來的一段就是長度的差。')
    if(y===1||y===2&&j<3){
      if(j===0||j===2||j===4||j===7||y===2){
        const offset=j===0?0:r(1,4),n=r(2,12-offset)
        return q('G-ruler',t('How long is the bamboo stem on the ruler?','尺上的竹枝長多少厘米？'),n,'cm',
          read,`${offset+n} − ${offset}`,['ruler',offset,n],[offset+n,offset+n+1,n+1,n-1],{low:1,high:13,visible:true})
      }
      if(j===1||j===6){
        const n=r(3,9)
        return q('G-tiles',t('How many little tiles long is the garden path?','小徑的長度相等於多少塊小磚的長度？'),n,'',
          t('Each tile is one unit. Count each tile once.','每塊磚長一個單位。每塊磚只數一次。'),t(`Count the tiles from left to right. There are ${n}.`,`從左至右數，共有 ${n} 塊磚。`),['tiles',n],[n+1,n-1],{low:1,high:10,visible:true,full:true})
      }
      const a=r(3,9),b=r(2,Math.min(9,20-a)),n=a+b
      if(j===5)return q('G-combine',t(`Two sticks are ${a} cm and ${b} cm long. Place them end to end. How long together?`,`兩根小棒分別長 ${a} 厘米和 ${b} 厘米。把兩棒首尾相接，共長多少厘米？`),
        n,'cm',t('The sticks touch without overlapping. Add their lengths.','兩棒緊貼，沒有重疊。把長度相加。'),`${a} + ${b}`,['join',a,b],[Math.abs(a-b),a,n+1],{high:20,low:1})
      return q('G-difference',t('How much longer is stem A than stem B?','竹枝 A 比竹枝 B 長多少厘米？'),b,'cm',
        difference,`${n} − ${a}`,['stems',n,a],[n,a,a+n,b-1],{low:1,high:20,visible:true})
    }
    if(y===2){
      const m=r(1,5),tail=r(1,19)*5
      if(j===3||j===6||j===8){
        return q('G-metres',t(`A bamboo rail is ${m} m ${tail} cm long. How many centimetres is that?`,`竹欄長 ${m} 米 ${tail} 厘米，即是多少厘米？`),m*100+tail,'cm',
          cm,`${m*100} + ${tail}`,['metres',m,tail],[m*10+tail,m+tail,m*100,m*100+tail+10],{step:5})
      }
      const a=r(15,78),b=r(12,48),n=a+b
      if(j===4||j===7)return q('G-grow',t(`A shoot was ${a} cm tall. It grew ${b} cm. How tall is it now?`,`竹筍原高 ${a} 厘米，長高了 ${b} 厘米。現在高多少厘米？`),
        n,'cm',t('Add the extra height to the starting height.','把增加的高度加在原有高度上。'),`${a} + ${b}`,['join',a,b],[a-b,n+10,n-10])
      return q('G-cut',t(`A ribbon is 1 m long. We cut off ${a} cm. How many centimetres are left?`,`一條絲帶長 1 米。剪去 ${a} 厘米，還餘多少厘米？`),
        100-a,'cm',cm,`100 − ${a}`,['take',100,a],[a,100+a,100-a-10])
    }
    if(y===3){
      const a=r(2,7),b=r(1,19)*50,n=1000*a+b
      if(j===0||j===5){
        const tail=r(1,9)
        return q('G-mm',t(`A leaf is ${a} cm ${tail} mm long. What is its length in millimetres?`,`葉子長 ${a} 厘米 ${tail} 毫米。即是多少毫米？`),
          10*a+tail,'mm',t('1 cm = 10 mm. ','1 厘米 = 10 毫米。')+convert,`${a} × 10 + ${tail}`,['millimetres',a,tail],[a+tail,100*a+tail,10*a,10*a+tail+10])
      }
      if(j===1||j===6)return q('G-weight',t(`A sack of soil weighs ${a} kg ${b} g. How many grams is that?`,`一袋泥土重 ${a} 公斤 ${b} 克。即是多少克？`),
        n,'g',t('1 kg = 1,000 g. ','1 公斤 = 1000 克。')+convert,`${a} × 1000 + ${b}`,['mass',a,b],[a+b,a*100+b,n-1000,n+500],{step:100})
      if(j===2||j===7)return q('G-route',t(`The path is ${a} km ${b} m long. How many metres is that?`,`小徑長 ${a} 公里 ${b} 米。即是多少米？`),
        n,'m',t('1 km = 1,000 m. ','1 公里 = 1000 米。')+convert,`${a} × 1000 + ${b}`,['metreRoute',a,b],[a+b,a*100+b,n-1000,n+500],{step:100})
      if(j===3||j===8)return q('G-water',t(`The can holds ${a} L of water. You use ${b} mL. How many millilitres remain?`,`水壺裏有 ${a} 公升水。用去 ${b} 毫升後，還餘多少毫升？`),
        1000*a-b,'cap',t('1 L = 1,000 mL. Convert the water to millilitres first.','1 公升 = 1000 毫升。先把水量化為毫升。'),`${a*1000} − ${b}`,['water',a,b],[n,1000-b,a*100-b,1000*a-b+100],{step:50})
      const pots=r(3,8),dose=r(3,18)*5
      return q('G-pots',t(`Each plant needs ${dose} mL of water. How many millilitres for ${pots} plants?`,`每棵植物要用 ${dose} 毫升水。${pots} 棵共要多少毫升？`),
        pots*dose,'cap',t('All plants need the same amount. Multiply by the number of plants.','每棵所需的水量相同。乘以植物的數目。'),`${dose} × ${pots}`,['pots',dose,pots],[pots+dose,(pots-1)*dose,(pots+1)*dose],{step:5})
    }
    const a=r(7,18),b=r(3,a-2),n=a*b,per=2*(a+b)
    if(y===4){
      if([0,3,6].includes(j)){
        return q('G-border',t('We fence all four sides of this garden. How long is the fence?','在這個花園的四邊圍上竹欄。竹欄共長多少米？'),per,'m',
          t('Trace the boundary. Include two lengths and two widths.','沿邊界走一圈，有兩條長和兩條闊。'),`(${a} + ${b}) × 2`,['border',a,b],[a+b,n,2*a+b,2*b+a],{visible:true})
      }
      if([1,2,5].includes(j))return q('G-area',t('What is the area of this rectangular flower bed?','這個長方形花圃的面積是多少？'),n,'sq',
        t('Count square metres. Multiply the length by the width.','想一想有多少個 1 平方米。把長乘以闊。'),`${a} × ${b}`,['rect',a,b],[per,a+b,n+b,n-a],{visible:true})
      if(j===4||j===8)return q('G-width',t(`A rectangular plot has an area of ${n} m² and length ${a} m. How wide is it?`,`長方形花圃的面積是 ${n} 平方米，長 ${a} 米。闊是多少米？`),
        b,'m',t('The area is length times width. Divide by the known side.','長乘以闊是面積。把面積除以已知的長度。'),`${n} ÷ ${a}`,['rectSide',n,a],[a,n-a,b+1],{low:1})
      const gate=r(1,3)
      return q('G-gate',t(`A ${gate} m gateway needs no fence. How much fence goes around the rest of this plot?`,`花圃留有 ${gate} 米闊的出入口，無需圍欄。其餘的邊界共需多少米圍欄？`),per-gate,'m',
        t('Find the full perimeter. Take away the width of the gateway once.','先求周界，再減去一個出入口的闊度。'),`(${a} + ${b}) × 2 − ${gate}`,['gate',a,b,gate],[per,per+gate,per-2*gate,n-gate],{visible:true})
    }
    if(y===5){
      const base=a*2,h=b+1,short=base-2*r(2,5)
      if([0,4,7].includes(j))return q('G-triangle',t('What is the area of this triangular flower bed?','這個三角形花圃的面積是多少？'),
        base*h/2,'sq',t('Use the height at right angles to the base. The triangle is half a rectangle.','用垂直於底的高。三角形面積是同底等高長方形的一半。'),
        `${base} × ${h} ÷ 2`,['tri',base,h],[base*h,base+h,base*h/2+base],{visible:true})
      if([1,5].includes(j))return q('G-parallel',t('What is the area of this parallelogram?','這個平行四邊形的面積是多少？'),n,'sq',
        t('Multiply the base by the perpendicular height.','把底乘以垂直於底的高。'),`${a} × ${b}`,['parallel',a,b],[per,a+b,n/2,n-a],{visible:true})
      if([2,6,9].includes(j))return q('G-trapezium',t('What is the area of this trapezium?','這個梯形的面積是多少？'),(base+short)*h/2,'sq',
        t('Add the parallel sides. Multiply by the height and halve the result.','把上底和下底相加，乘以高，再除以 2。'),
        `(${short} + ${base}) × ${h} ÷ 2`,['trapezium',short,base,h],[(base+short)*h,base*h,short*h,base*short],{visible:true})
      const width=r(3,8)
      return q('G-cuboid',t('This seed box is a cuboid. What is its volume?','這個種子盒是長方體。它的體積是多少？'),n*width,'cube',
        t('Find the area of one layer. Multiply by the height.','先求一層的面積，再乘以高。'),`${a} × ${b} × ${width}`,['cuboid',a,b,width],[n,n*width+n,n+width,a+b+width],{visible:true})
    }
    if([0,1,4,5,8].includes(j)){
      const radius=r(3,15),area=j===1||j===5,diam=j>=4
      const what=area?t('Find the area of this round coaster.','求這塊圓形杯墊的面積。'):t('How long is the rim of this round flower pot?','這個花盆的圓形盆口周長是多少？')
      const factor=area?radius*radius:radius*2
      const wording=t(` ${diam?'Diameter':'Radius'} ${diam?radius*2:radius} cm. Use π = 3.14.`,`${diam?'直徑':'半徑'}為 ${diam?radius*2:radius} 厘米。取 π = 3.14。`)
      return q(area?'G-circleArea':'G-circleRim',what+wording,314*factor,area?'area100':'cm100',
        area?t('Area = π × radius × radius. The radius is half the diameter.','圓面積 = π × 半徑 × 半徑。半徑是直徑的一半。'):t('Circumference = π × diameter. A diameter is two radii long.','圓周 = π × 直徑。直徑是半徑的兩倍。'),
        area?`3.14 × ${radius} × ${radius}`:`3.14 × ${2*radius}`,['circle',radius,+area,+diam],[314*radius,628*factor,area?628*radius:314*radius*radius,314*factor+314],{visible:true,step:314,low:1})
    }
    const length=r(2,6)*10,width=r(1,4)*10,h=r(6,18)
    if(j===2||j===6||j===9){
      const volume=length*width*h
      return q('G-litres',t('The inside dimensions of a water tank are shown. How many litres does it hold when full?','圖中是水箱的內部尺寸。注滿水時，水箱可容納多少公升水？'),volume,'l1000',
        t('Multiply the three inside lengths in centimetres. 1,000 cm³ is 1 litre.','把三個內部尺寸（厘米）相乘。1000 立方厘米等於 1 公升。'),
        `${length} × ${width} × ${h} ÷ 1000`,['tank',length,width,h],[length*width*h*10,length*width*h/10,length*width*10],{visible:true,step:1000,low:1})
    }
    const height=r(3,h-1)
    return q('G-topUp',t(`The water is ${height} cm deep. How many millilitres will fill the rest of this tank? Use the inside dimensions.`,`水深 ${height} 厘米。按圖中的內部尺寸，還要注入多少毫升水才能把水箱注滿？`),length*width*(h-height),'cap',
      t('Find the empty height. 1 cm³ of space holds 1 mL of water.','先求空出的高度。1 立方厘米可容納 1 毫升水。'),
      `${length} × ${width} × (${h} − ${height})`,['tankLeft',length,width,h,height],[length*width*h,length*width*height,length*width],{visible:true,step:100})
  }

  // Blue • Sailboat Bay. Choose whether a part load counts, then reason about equal shares.
  function bay({r,t,pick,q},y,j){
    const rows=t('Each boat carries the same number. Multiply by the number of boats.','每艘船運載的數量相同。把每艘的數量乘以船的數目。')
    const share=t('Give each basket one fish at a time. How many rounds will use them all?','每次在各個籃子裏放一條魚。要分多少次才剛好分完？')
    const seats=t('Match each passenger with one seat. Count the empty places.','每位乘客坐一個座位。數一數空位。')
    const boxes=t('Count only full boxes. Leave the extra shells aside.','只算裝滿的盒子，餘下的貝殼先放在一旁。')
    const extra=t('Even one passenger left on the pier needs another boat.','即使只剩一位乘客，也要多一艘船。')
    const whole=t('Look at the whole first. Divide by the bottom number, then multiply by the top number.','先找出整體。除以分母，再乘以分子。')
    if(y===1){
      const a=r(2,8),b=r(2,8),n=a+b
      if(j===0||j===3||j===6){
        const groups=j===3?3:2,c=r(2,groups===3?5:8)
        return q('B-count',t('How many shells are on the trays altogether?','托盤上共有多少個貝殼？'),groups*c,'',
          t('Count along each tray. Join the groups together.','逐盤數一數，再把數量合起來。'),Array(groups).fill(c).join(' + '),
          ['shells',groups,c],[groups+c,groups*c+1,groups*c-1,c],{visible:true,high:20,low:1})
      }
      if([1,4,8].includes(j)){
        return q('B-seats',t(`There are ${n} seats on a boat. ${a} people sit down. How many seats are empty?`,`船上有 ${n} 個座位，${a} 人坐下後，還有多少個空位？`),b,'',
          seats,`${n} − ${a}`,['seats',n,a],[n,n+a,a,b+1],{visible:j===1,high:20})
      }
      if(j===2||j===7)return q('B-dock',t(`${a} boats are at the pier. ${b} more arrive. How many boats are at the pier now?`,`碼頭原有 ${a} 艘船，又來了 ${b} 艘。現在共有多少艘船？`),n,'',
        t('Start with the boats already at the pier. Count on as each new boat arrives.','從原有的船數開始，每來一艘就加一。'),`${a} + ${b}`,['join',a,b],[a,b,Math.abs(a-b),n-1],{high:20,low:1})
      const c=r(2,5),start=r(8,13),off=r(2,6)
      return q('B-boarding',t(`${start} people are on a boat. ${off} get off and ${c} get on. How many people are on board now?`,`船上原有 ${start} 人，${off} 人下船，再有 ${c} 人上船。現在船上有多少人？`),start-off+c,'',
        t('Take away those who get off. Add those who get on.','先減去下船的人數，再加上上船的人數。'),`${start} − ${off} + ${c}`,['board',start,off,c],[start-off,start+c,start-c+off,start],{high:20,low:1})
    }
    if(y===2||y===3&&j<4||y===4&&j<2){
      const a=r(2,y<=3?9:28),b=r(y===2?2:12,y===2?9:y===3?95:84),n=a*b
      if(j===0||j===3||j===6||j===9)return q('B-load',t(`${a} boats each carry ${b} crates. How many crates in all?`,`${a} 艘船各載 ${b} 箱貨物。共載多少箱？`),n,'',rows,
        `${a} × ${b}`,['groups',a,b],[a+b,n+a,n-b,n+b],{low:1,visible:y===2&&j===0})
      if(j===1||j===4||j===7)return q('B-fish',t(`Share ${n} fish equally among ${a} baskets. How many fish in each basket?`,`把 ${n} 條魚平均放在 ${a} 個籃子裏。每籃有多少條？`),b,'',share,
        `${n} ÷ ${a}`,['share',n,a],[a,b+1,b-1,n-a],{low:1})
      const per=y===3?a:b,qty=n/per
      return q('B-sets',t(`Pack ${n} shells, ${per} in each box. How many boxes will you fill?`,`把 ${n} 個貝殼裝盒，每盒放 ${per} 個。可以裝滿多少盒？`),qty,'box',
        t('Count how many groups fit. Divide by the number in one box.','一盒就是一組。用總數除以每盒的數量。'),`${n} ÷ ${per}`,['share',n,per],[per,qty+1,qty-1,n-per],{low:1})
    }
    if(y===3||y===4&&[3,6,9].includes(j)){
      const per=r(y===3?4:12,y===3?9:32),qty=r(3,y===3?14:29),left=r(1,per-1),n=qty*per+left
      const calculation=t(`${n} ÷ ${per} = ${qty} remainder ${left}`,`${n} ÷ ${per} = ${qty} 餘 ${left}`)
      if(j===4||j===7||j===3){
        return q('B-full',t(`You have ${n} shells. Each box holds ${per}. How many boxes can you fill completely?`,`有 ${n} 個貝殼，每盒裝 ${per} 個。最多可裝滿多少盒？`),qty,'box',boxes,
          t(`${calculation}. ${qty} boxes are full.`,`${calculation}，裝滿 ${qty} 盒。`),['full',n,per],[qty+1,qty-1,left,per],{full:true,low:1})
      }
      if(j===5||j===8){
        return q('B-rem',t(`Pack ${n} shells into groups of ${per}. After making as many full groups as possible, how many shells are left?`,`有 ${n} 個貝殼，每 ${per} 個一組。盡量多分成整組後，還餘多少個貝殼？`),left,'',
          t('Find the remainder. It must be smaller than one full group.','找出餘數。餘數必須小於每組的數量。'),t(`${calculation}. ${left} left over.`,`${calculation}，餘下 ${left} 個。`),['remainder',n,per],[qty,per-left,per-1],{full:true,high:per-1})
      }
      return q('B-min',t(`${n} people set off together. A boat can carry at most ${per} people. How many boats do they need at least?`,`${n} 人一起出發。每艘船最多載 ${per} 人。最少需要多少艘船？`),qty+1,'boat',extra,
        t(`${calculation}. ${qty} + 1 = ${qty+1} boats.`,`${calculation}，需 ${qty} + 1 = ${qty+1} 艘船。`),['ceil',n,per],[qty,left,qty+2,per],{full:true,low:1})
    }
    const [m,d]=pick([[2,3],[3,4],[2,5],[3,5],[3,7],[3,8],[5,8],[4,9]])
    if(y===4){
      const k=r(2,7)
      if(j===2||j===5||j===8){
        return q('B-equal',t(`${m}/${d} of the sails are striped. For the same share, what number goes in □?`,`帆中有 ${m}/${d} 是條紋帆。要表示相同的部分，□ 內應填甚麼數？`),m*k,'',
          t('Find the factor that links the denominators. Multiply the numerator by the same factor.','找出分母擴大了多少倍。分子也要乘以相同的數。'),`${m} × ${k}`,['equiv',m,d,k],[m+k,d*k-m*k,m,d],{visible:true,low:1,high:d*k-1})
      }
      const pieces=r(5,24),wholeN=d*pieces
      return q('B-dockPart',t(`There are ${wholeN} boats in ${d} equal rows. ${m} whole rows leave. How many boats remain?`,`${wholeN} 艘船平均排成 ${d} 行。其中 ${m} 行的船離開，還有多少艘船？`),pieces*(d-m),'',
        t('Find one row, then count the rows still at the pier.','先求每行的船數，再算還有多少行。'),`${wholeN} ÷ ${d} × (${d} − ${m})`,['fractionRest',wholeN,m,d],[m*pieces,wholeN-m,pieces,pieces*(d-m+1)])
    }
    const unit=r(4,25),count=d*unit
    if(y===5){
      if(j===0||j===3||j===8)return q('B-part',t(`${m}/${d} of the ${count} boats have blue sails. How many have blue sails?`,`${count} 艘船中，${m}/${d} 有藍色的帆。有多少艘有藍帆？`),unit*m,'',whole,
        `${count} ÷ ${d} × ${m}`,['fraction',count,m,d],[unit,(d-m)*unit,count-m,m*unit+m])
      if(j===1||j===4||j===7){
        const groups=r(2,8),all=count*groups
        return q('B-split',t(`Keep ${m}/${d} of ${all} shells. Give the rest equally to ${groups} friends. How many shells does each friend get?`,`你保留 ${all} 個貝殼的 ${m}/${d}，把餘下的平均分給 ${groups} 位朋友。每人分得多少個？`),unit*(d-m),'',
          t('Find the share you give away before dividing it among the friends.','先求送出的部分，再按朋友人數平分。'),
          `${all} ÷ ${d} × ${d-m} ÷ ${groups}`,['fractionShare',all,m,d,groups],[unit*m,count,unit*(d-m)*groups])
      }
      const extra=r(1,unit*m-1)
      return q('B-fixed',t(`We used ${m}/${d} of ${count} flags, then put ${extra} of those back. How many flags are still in use?`,`我們用了 ${count} 面旗的 ${m}/${d}，再把其中 ${extra} 面放回原處。現在仍在用多少面旗？`),unit*m-extra,'',
        t('Take the returned flags away from the number first used.','先求原來用了多少面旗，再扣除放回的旗。'),
        `${count} ÷ ${d} × ${m} − ${extra}`,['fractionTake',count,m,d,extra],[unit*m,unit*m+extra,(d-m)*unit+extra],{low:1})
    }
    if(j===0||j===3||j===6){
      const a=pick([2,4,5,8]),b=pick([3,5,7]),per=pick([1,2,3])*a
      const amount=per*r(3,15)
      return q('B-decDivide',t(`We have ${decimal(amount*10)} m of rope. Cut it into pieces ${decimal(per*10)} m long. How many pieces can we make?`,`有 ${decimal(amount*10)} 米長的繩，每段剪成 ${decimal(per*10)} 米。可以剪成多少段？`),amount/per,'',
        t('Multiply both lengths by ten, then divide to count equal pieces.','把兩個長度都乘以 10，再相除求段數。'),
        `${decimal(amount*10)} ÷ ${decimal(per*10)} = ${amount} ÷ ${per}`,['pieces',amount,per],[amount,amount/per+b,amount/per*10,amount/per-1],{low:1})
    }
    if(j===1||j===4||j===7){
      const n=r(2,9)*m
      return q('B-fracDivide',t(`Cut ${n} m of sailcloth into strips ${m}/${d} m long. How many strips can you make?`,`把 ${n} 米長的帆布剪成每條長 ${m}/${d} 米的布條。可剪成多少條？`),n*d/m,'',
        t('Divide by the length of one strip. Multiply by the reciprocal.','用總長除以一條的長度。除以分數等於乘以它的倒數。'),
        `${n} ÷ (${m}/${d}) = ${n} × ${d} ÷ ${m}`,['strip',n,m,d],[n*m/d,n*d,n/m,n*d/m+1],{low:1})
    }
    const groups=r(2,6),n=count*groups
    return q('B-fractionTwice',t(`We unloaded ${m}/${d} of ${n} crates. Then we unloaded 1/${groups} of the rest. How many crates were unloaded the second time?`,`先卸下 ${n} 箱貨物的 ${m}/${d}，再卸下餘下貨物的 1/${groups}。第二次卸下多少箱？`),
      unit*(d-m),'',t('Use the crates left on board as the new whole.','第二個分數的整體是第一次卸貨後餘下的箱數。'),
      `(${n} − ${n} × ${m}/${d}) ÷ ${groups}`,['second',n,m,d,groups],[count,unit*m,unit*(d-m)*groups,unit*m*groups],{low:1})
  }

  // Indigo • Star Observatory. Every data question has a labelled visual and an equivalent text description.
  function stars({r,t,pick,q,shuffle},y,j){
    const ids=['A','B','C'],[a,b,c]=shuffle(ids)
    const take=(nums,k)=>nums[ids.indexOf(k)]
    const visible={visible:true}
    const total=t('Read both values. Add them together.','讀出兩個數值，再把它們相加。')
    const gap=t('Find the two values. Take the smaller one from the larger one.','找出兩個數值，用較大的數減去較小的數。')
    const mean=t('Add the values and divide by the number of nights.','把數值相加，再除以晚數。')
    const scaleHint=t('Read the scale first. Start at zero and count the intervals.','先看刻度，從 0 開始數有多少格。')
    if(y<=2){
      const [lo,mid,hi]=shuffle([2,3,4,5,6,7,8,9]).slice(0,3).sort((x,z)=>x-z)
      const counts=shuffle([lo,mid,hi])
      const label=v=>ids[counts.indexOf(v)]
      const picture=[y===1?'sky':'pictogram',...counts]
      const options={visible:true,low:1,high:y===1?20:35}
      if(j===0||j===3||j===6&&y===1){
        const value=take(counts,a)
        return q('I-count',t(`How many stars can you see in row ${a}?`,`${a} 行有多少顆星星？`),value,'',
          t('Follow one row from left to right. Each star counts once.','沿着指定的一行從左至右數。每顆星星只數一次。'),
          t(`Row ${a} has ${value} stars.`,`${a} 行有 ${value} 顆星星。`),[...picture,ids.indexOf(a)],counts,{...options,full:true})
      }
      if(j===1||j===4||j===8){
        const [x,z]=[take(counts,a),take(counts,b)]
        return q('I-sum',t(`How many stars are in rows ${a} and ${b} together?`,`${a} 行和 ${b} 行共有多少顆星星？`),x+z,'',total,`${x} + ${z}`,
          [...picture,ids.indexOf(a),ids.indexOf(b)],[Math.abs(x-z),lo+mid+hi,x,z],options)
      }
      if(y===2&&(j===6||j===9)){
        return q('I-all',t('How many stars are there in all three rows?','三行共有多少顆星星？'),lo+mid+hi,'',
          t('Count each row, then add all three counts.','逐行數一數，再把三個數相加。'),counts.join(' + '),
          picture,[lo+hi,mid+hi,lo+mid+hi+1],options)
      }
      if(j===2){
        const max=pick([true,false]),target=max?hi:lo
        return q('I-extreme',max?t('How many stars are in the row with the most stars?','星星最多的一行有多少顆星星？'):t('How many stars are in the row with the fewest stars?','星星最少的一行有多少顆星星？'),target,'',
          max?t('Find the longest row. Count its stars.','找出最長的一行，再數一數。'):t('Find the shortest row. Count its stars.','找出最短的一行，再數一數。'),
          t(`Row ${label(target)} has ${target} stars.`,`${label(target)} 行有 ${target} 顆星星。`),picture,counts,{...options,full:true})
      }
      const [v,u]=j===5?[hi,mid]:j===7?[mid,lo]:[hi,lo]
      return q('I-compare',t(`How many more stars are in row ${label(v)} than in row ${label(u)}?`,`${label(v)} 行比 ${label(u)} 行多多少顆星星？`),v-u,'',
        t('Pair the stars in the two rows. Count the unpaired stars.','把兩行的星星一一配對，再數多出來的星星。'),
        `${v} − ${u}`,[...picture,ids.indexOf(label(v)),ids.indexOf(label(u))],[v+u,v,u,v-u+1],options)
    }
    if(y<=4){
      const tick=y===3?pick([1,2,5]):pick([5,10,20,50])
      const counts=shuffle([2,3,4,5,6,7,8,9,10]).slice(0,3).map(n=>n*tick)
      const [x,z,w]=[take(counts,a),take(counts,b),take(counts,c)]
      const picture=['bars',tick,...counts]
      const options={visible:true,step:tick,low:1}
      const hint=t(`One interval is worth ${tick}. `,`每小格表示 ${tick}。`)
      if(j===0||j===3||y===3&&j===6){
        return q('I-read',t(`How many meteors did team ${a} see?`,`${a} 隊看見了多少顆流星？`),x,'',
          scaleHint,`${x/tick} × ${tick}`,[...picture,ids.indexOf(a)],[z,w,x/tick],options)
      }
      if(j===1||j===4||j===7&&y===3)return q('I-pair',t(`Teams ${a} and ${b} counted on different nights. How many meteors did they see in total?`,`${a} 隊和 ${b} 隊在不同晚上觀測。他們共看見了多少顆流星？`),
        x+z,'',hint+total,`${x} + ${z}`,[...picture,ids.indexOf(a),ids.indexOf(b)],[x+z+w,Math.abs(x-z),x+w,z+w],options)
      if(j===2||j===5||j===8){
        const greater=x>z?a:b,less=x>z?b:a
        return q('I-gap',t(`How many more meteors did team ${greater} see than team ${less}?`,`${greater} 隊看見的流星比 ${less} 隊多多少顆？`),Math.abs(x-z),'',
          hint+gap,`${Math.max(x,z)} − ${Math.min(x,z)}`,[...picture,ids.indexOf(greater),ids.indexOf(less)],[x+z,x,z,Math.abs(x-z)/tick],options)
      }
      if(j===9){
        return q('I-combine',t('Each team counted on a different night. How many meteors were seen over all three nights?','三隊分別在不同晚上觀測。三晚共看見多少顆流星？'),x+z+w,'',
          hint+t('Read all three bars before adding.','讀出三條棒的數值再相加。'),counts.join(' + '),picture,[x+z,z+w,x+w,(x+z+w)/tick],options)
      }
      const goal=10*tick+r(2,6)*tick
      return q('I-target',t(`Team ${a} hopes to see ${goal} meteors. How many more does it need to see?`,`${a} 隊希望看見 ${goal} 顆流星。還欠多少顆才達標？`),goal-x,'',
        hint+t('Read the team’s count. Subtract it from the target.','讀出該隊的數值，再從目標數減去它。'),`${goal} − ${x}`,[...picture,ids.indexOf(a),goal],[x,goal,x+goal,goal-z],options)
    }
    if(y===5){
      const tick=pick([2,5,10])
      const east=shuffle([2,3,4,5,6,7,8,9]).slice(0,3).map(n=>n*tick)
      const west=east.map((n,k)=>pick([2,3,4,5,6,7,8,9].filter(m=>m*tick!==n))*tick)
      const picture=['duo',tick,...east,...west,ids.indexOf(a),ids.indexOf(b)]
      const x=take(east,a),z=take(west,a),w=take(east,b),v=take(west,b)
      const options={visible:true,step:tick,low:1}
      const hint=t('The solid bars show the hill. The striped bars show the pier. ','實色棒代表山頂，斜紋棒代表碼頭。')
      if(j===0||j===3){
        const hill=j===0
        return q('I-duoRead',hill?t(`How many stars did group ${a} spot from the hill?`,`${a} 組在山頂看見多少顆星星？`):t(`How many stars did group ${a} spot from the pier?`,`${a} 組在碼頭看見多少顆星星？`),
          hill?x:z,'',hint+scaleHint,`${(hill?x:z)/tick} × ${tick}`,picture,[hill?z:x,w,v],options)
      }
      if([1,4,7].includes(j))return q('I-duoGap',t(`For group ${a}, what is the difference between the two star counts?`,`${a} 組在兩處看見的星星數量相差多少顆？`),
        Math.abs(x-z),'',hint+gap,`${Math.max(x,z)} − ${Math.min(x,z)}`,picture,[x+z,x,z,Math.abs(w-v)],options)
      if(j===2||j===5)return q('I-duoBoth',t(`How many stars did group ${a} record across its two visits?`,`${a} 組兩次觀測共記錄了多少顆星星？`),x+z,'',hint+total,
        `${x} + ${z}`,picture,[Math.abs(x-z),x+w,z+v],options)
      if(j===9){
        const n=west.reduce((a,b)=>a+b)
        return q('I-duoAll',t('Add the pier counts for all three groups. What is the total?','三組在碼頭記錄的星星共多少顆？'),n,'',
          hint+t('Use just the three striped bars.','只把三條斜紋棒的數值相加。'),west.join(' + '),picture,[east.reduce((a,b)=>a+b),z+v,n+x],options)
      }
      return q('I-duoPair',t(`Add group ${a}’s hill count to group ${b}’s pier count. What is the total?`,`把 ${a} 組在山頂的數量和 ${b} 組在碼頭的數量相加，總和是多少？`),x+v,'',hint+total,
        `${x} + ${v}`,picture,[z+w,x+w,z+v,x+z],options)
    }
    const tick=pick([2,5,10]),values=shuffle([2,3,4,5,6,7,8]).slice(0,3)
    const avg=r(4,7)
    if([0,3,5,7,9].includes(j)){
      const l=r(1,Math.min(3,avg-2)),k=r(1,Math.min(3,9-avg))
      const counts=shuffle([avg-l,avg+l-k,avg+k]).map(x=>x*tick)
      const totalN=avg*3*tick
      if(j===3||j===9){
        return q('I-missing',t(`The average over three nights was ${avg*tick} meteors per night. How many were seen on night 3?`,`三晚平均每晚看見 ${avg*tick} 顆流星。第三晚看見多少顆？`),
          counts[2],'',t('Multiply the average by three. Subtract both known counts.','用平均數乘以 3，再減去兩晚已知的數量。'),
          `${avg*tick} × 3 − ${counts[0]} − ${counts[1]}`,['missingData',avg*tick,counts[0],counts[1]],[avg*tick,counts[0]+counts[1],totalN-counts[0]],{visible:true,low:1,step:tick})
      }
      return q('I-mean',t('What is the average number of meteors seen per night?','平均每晚看見多少顆流星？'),avg*tick,'',mean,
        `(${counts.join(' + ')}) ÷ 3`,['line',tick,...counts],[totalN,Math.max(...counts),Math.min(...counts),totalN/2],{...visible,low:1,step:tick})
    }
    if(j===1||j===4||j===8){
      const v=values.map(n=>n*tick)
      const change=Math.abs(v[2]-v[0])
      return q('I-line',t('What is the difference between the meteor counts on nights 1 and 3?','第一晚和第三晚看見的流星數目相差多少顆？'),change,'',
        scaleHint+' '+gap,`${Math.max(v[0],v[2])} − ${Math.min(v[0],v[2])}`,['line',tick,...v],[v[0]+v[2],v[1],change/tick],{visible:true,low:1,step:tick})
    }
    const p=pick([10,15,20,25,30,35,40,45]),n=r(3,18)*20
    return q('I-pie',t(`We counted ${n} meteors. The chart shows when we saw them. How many did we see before midnight?`,`共看見 ${n} 顆流星，觀測時間如圖所示。午夜前看見多少顆？`),
      p*n/100,'',t('Use the share for the time before midnight. Multiply it by the whole count.','讀出午夜前所佔的百分率，再乘以總數。'),`${n} × ${p}%`,['pie',n,p],[n-n*p/100,p,n-p,100-p],{visible:true,low:1})
  }

  // Violet • Kite Festival. Patterns, missing values and equations.
  function kites({r,t,pick,q,shuffle},y,j){
    const gap=t('Look at the change from one number to the next. Use the same step every time.','觀察相鄰兩數的差。每一步都增加或減少相同的數。')
    const read=t('Read the key first. Replace the letter with its value.','先看看已知數值，代入字母的位置。')
    const undo=t('Undo the last operation first. Then find one equal part.','先逆轉最後一步運算，再求一份的數量。')
    const times=t('Test multiples of the step size. Which one fits the total?','試一試步幅的倍數，哪一個等於總數？')
    const visible={visible:true}
    if(y<=3&&[0,3,6,9].includes(j)||y===4&&j===0){
      const step=y===1?pick([1,2,5,10]):y===2?r(2,9):y===3?pick([6,9,12,15,20,25,50]):pick([15,25,35,40,75,125])
      const start=y===1?step*r(1,4):y===2?step*r(1,8):r(12,98)*10
      const sign=j===3||j===9?-1:1,first=sign===1?start:start+step*4
      const target=j<4?4:j===6?2:1
      const base=first+(target-1)*step*sign,n=base+step*sign
      return q('V-sequence',t('The kite labels change by the same amount each time. Which number is missing?','風箏上的數字每次增加或減少相同的數。欠缺的是哪個數？'),n,'',
        gap,`${base} ${sign===1?'+':'−'} ${step}`,['sequence',first,step*sign,target],[n-step,n+step,n+1,n-1],{visible:true,low:1,high:y===1?100:9999})
    }
    if(y===1){
      if(j===1||j===5||j===8){
        const position=r(2,7),back=j===8
        return q('V-order',back?t('Count from the right. What is the position of the kite with a star?','從右邊數，星星風箏排第幾？'):t('Count from the left. What is the position of the kite with a star?','從左邊數，星星風箏排第幾？'),
          back?9-position:position,'',back?t('Start with the rightmost kite as number 1.','最右邊的風箏是第 1 個。'):t('Start with the leftmost kite as number 1.','最左邊的風箏是第 1 個。'),
          t(`Number the kites from the ${back?'right':'left'}. The star is at position ${back?9-position:position}.`,`從${back?'右':'左'}邊數，星星風箏排第 ${back?9-position:position}。`),
          ['order',position,+back],[position,9-position,position+1,position-1],{low:1,high:8,visible:true,full:true})
      }
      const n=r(2,6),total=r(Math.max(n+1,7),10),shape=j===2?0:j===4?1:2
      const name=[t('triangles','三角形'),t('circles','圓形'),t('squares','正方形')][shape]
      const shift=r(0,total-1)
      return q('V-shapes',t(`How many ${name} are on this kite tail?`,`這條風箏尾巴上有多少個${name}？`),n,'',
        t('Look at the outline of each decoration. Turning it does not change its shape.','看每個裝飾的外形。轉動後，形狀仍然一樣。'),
        t(`There are ${n} ${name} among the ${total} decorations.`,`${total} 個裝飾中，有 ${n} 個${name}。`),['shapes',n,total,shape,shift],[total-n,total,n+1,n-1],{low:1,high:10,visible:true,full:true})
    }
    if(y===2){
      const groups=r(2,9),per=r(2,9),n=groups*per
      if([1,4,7].includes(j)){
        const tail=r(2,9),tens=r(1,9),hundreds=r(1,8),num=hundreds*100+tens*10+tail
        const digit=j===1?0:j===4?1:2,value=[hundreds,tens,tail][digit]
        const position=[t('hundreds','百'),t('tens','十'),t('ones','個')][digit]
        return q('V-place',t(`A kite has the number ${num}. Which digit is in the ${position} place?`,`風箏上的數是 ${num}。${position}位數字是幾？`),value,'',
          t('From right to left, read ones, tens, hundreds.','從右至左依次是個位、十位、百位。'),
          t(`${num} = ${hundreds*100} + ${tens*10} + ${tail}. The ${position} digit is ${value}.`,`${num} = ${hundreds*100} + ${tens*10} + ${tail}，${position}位數字是 ${value}。`),['place',num,digit],[hundreds,tens,tail,value-1,value+1],{high:9,full:true})
      }
      return q('V-same',t(`Each kite needs ${per} bows. How many kites can we decorate with exactly ${n} bows?`,`每個風箏要用 ${per} 個蝴蝶結。剛好用完 ${n} 個蝴蝶結，可以裝飾多少個風箏？`),groups,'',
        times,`${n} ÷ ${per}`,['share',n,per],[per,groups+1,groups-1],{low:1,high:12})
    }
    if(y===3){
      if(j===1||j===4||j===8){
        const d=r(4,9),m=r(1,d-1),missing=j===4
        return q('V-fraction',missing?t(`The striped area covers ${m}/□ of the kite strip. What is □?`,`斜紋部分佔整條風箏飾帶的 ${m}/□。□ 是多少？`):
          t(`The striped area covers □/${d} of the kite strip. What is □?`,`斜紋部分佔整條風箏飾帶的 □/${d}。□ 是多少？`),missing?d:m,'',
          missing?t('Count all the equal parts.','數出所有等份。'):t('Count the striped parts only.','只數有斜紋的等份。'),
          t(`${m} out of ${d} equal parts ${m===1?'is':'are'} striped, so the fraction is ${m}/${d}.`,`共分成 ${d} 等份，其中 ${m} 份有斜紋，所以佔 ${m}/${d}。`),
          ['stripe',m,d,+missing],[m,d,d-m,d+1,m+1],{visible:true,full:true,low:1,high:12})
      }
      const a=r(2,8),b=r(12,36),extra=r(2,11)
      return q('V-packs',t(`We have ${a} full kits with ${b} bows each and ${extra} spare bows. How many bows do we have?`,`我們有 ${a} 套材料，每套有 ${b} 個蝴蝶結，另有 ${extra} 個後備。一共有多少個蝴蝶結？`),a*b+extra,'',
        t('Finish the multiplication before adding the extra bows.','先用乘法求整套的總數，再加上後備的蝴蝶結。'),
        `${a} × ${b} + ${extra}`,['groupsPlus',a,b,extra],[a*b,(b+extra)*a,(a+b)*extra])
    }
    if(y===4){
      const a=r(3,10),b=r(3,12)
      if(j===1||j===3||j===6){
        const list=Array.from({length:11},(_,i)=>i+2).filter(k=>(a*b)%k!==0)
        const correct=pick([a,b])
        const candidates=shuffle(list).slice(0,2)
        const alt=list.find(x=>!candidates.includes(x))||a*b-1
        return q('V-factor',t(`Pack ${a*b} ribbons with none left over. Which pack size below is a factor of ${a*b}?`,`把 ${a*b} 條絲帶平均分組，不可有餘數。下列哪個數是 ${a*b} 的因數？`),correct,'',
          t('Look for a number that divides the total with no remainder.','找出可以整除總數的數。'),
          t(`${a*b} ÷ ${correct} = ${a*b/correct}, with no remainder.`,`${a*b} ÷ ${correct} = ${a*b/correct}，沒有餘數。`),['factor',a*b,correct],[],{only:[...candidates,alt],full:true})
      }
      if(j===2||j===5||j===8){
        const k=r(3,8)
        return q('V-multiple',t(`Place a bow every ${a} marks, starting at mark ${a}. Which mark gets bow number ${k}?`,`每 ${a} 格繫一個蝴蝶結，第一個繫在第 ${a} 格。第 ${k} 個繫在哪一格？`),
          a*k,'',t('Start at zero. Take one equal jump per bow.','從 0 開始，每次跳相同的格數。'),`${a} × ${k}`,['multiple',a,k],[a+k,(k-1)*a,(k+1)*a],{low:1})
      }
      const [m,n]=pick([[3,4],[4,6],[5,6],[6,8],[6,9],[8,10],[9,12],[5,8],[4,10]])
      let meet=m
      while(meet%n)meet+=m
      return q('V-meet',t(`Two kites flash together now. One flashes every ${m} s, the other every ${n} s. When will they first flash together again?`,`兩個風箏現在同時閃燈，一個每 ${m} 秒閃一次，另一個每 ${n} 秒閃一次。最少再過多少秒才會同時閃燈？`),meet,'sec',
        t('List the positive multiples in order. Find the first one common to both.','依次列出正倍數，找出第一個相同的數。'),
        t(`${m} × ${meet/m} = ${n} × ${meet/n} = ${meet}. They meet after ${meet} s.`,`${m} × ${meet/m} = ${n} × ${meet/n} = ${meet}，再過 ${meet} 秒便會相遇。`),['lcm',m,n],
        [m*n,m+n,meet*2,meet-m],{low:1,full:true})
    }
    const x=r(5,24),a=r(3,9),b=r(2,13),n=x*a+b
    if(j===0||j===3||y===5&&j===6){
      const sub=j===3
      return q('V-eval',t(`The number of tail knots is ${a}x ${sub?'−':'+'} ${b}. Find the number of knots when x = ${x}.`,`風箏尾的繩結數量是 ${a}x ${sub?'−':'+'} ${b}。當 x = ${x} 時，有多少個繩結？`),sub?x*a-b:n,'',
        read,`${a} × ${x} ${sub?'−':'+'} ${b}`,['subst',a,x,sub?-b:b],[a+x+b,a*(x+b),a*x,sub?n:x*a-b],{low:0})
    }
    if(j===1||j===4||y===5&&j===7){
      return q('V-bundle',t(`${a} equal packs and ${b} loose bows give ${n} bows. How many bows per pack?`,`${a} 包數量相同的蝴蝶結和另外 ${b} 個蝴蝶結，合共有 ${n} 個。每包有多少個？`),x,'',undo,
        `(${n} − ${b}) ÷ ${a}`,['equation',a,b,n],[n-b,x+b,x-b,b])
    }
    if(y===5||j===2){
      const small=r(2,8),total=a*(x+small)
      return q('V-length',t(`Each of ${a} kites needs the same length of string and an extra ${small} cm for a knot. The total is ${total} cm. How long is each piece without the knot?`,`${a} 個風箏各需一段等長的線，另每個多用 ${small} 厘米打結。共用去 ${total} 厘米。每段線不計打結部分長多少厘米？`),x,'cm',
        t('Share the full length equally. Take the knot length off one piece.','先把總長平分，再從一段中減去打結的長度。'),
        `${total} ÷ ${a} − ${small}`,['packExtra',total,a,small],[x+small,x+small*2,x-small,total-small],{low:1})
    }
    if(j===5||j===8){
      const n=r(3,8),k=r(2,6),d=x*k+b
      return q('V-balance',t('Both kite stalls have the same number of flags. Solve for x.','兩個風箏攤位的旗子數量相同。求 x 的值。'),x,'',
        t('Remove the same number of x groups from both sides, then remove the loose flags.','兩邊減去相同數目的 x 組，再減去相同數目的散旗。'),
        `x = (${d} − ${b}) ÷ (${n+k} − ${n})`,['balance',n+k,b,n,d],[d-b,x+k,n,k*x],{low:1,visible:true})
    }
    const d=r(2,6),more=r(2,8),pieces=(x+more)*d
    return q('V-divide',t(`The stall uses x ribbons. After we divide x by ${d} and take away ${more}, the result is ${x}. What is x?`,`攤位用了 x 條絲帶。把 x 除以 ${d}，再減去 ${more}，得 ${x}。x 是多少？`),pieces,'',
      t('Add back the number taken away. Then undo the division.','先加回減去的數，再逆轉除法。'),
      `(${x} + ${more}) × ${d}`,['undo',x,more,d],[x*d+more,x+more,x*d,pieces-more],{visible:true,low:1})
  }

  // Short, unscored sets never enter the pupil's saved flight or the trophy count.
  // Reuse the same grade, skill and diagram family. Prefer new quantities and a new answer slot.
  function drill(source,seed,indices){
    if(!source||!inspect(source,source.y,source.c)||!status(source).done)throw RangeError('Review a completed flight')
    if(!seedOK(seed)||!Array.isArray(indices)||!int(indices.length,1,10)||
       new Set(indices).size!==indices.length||!indices.every(n=>int(n,0,9)))throw RangeError('Invalid practice set')
    const {y,c}=source
    const before=pack(source.seed,y,c)
    const data=q=>q.prompt+(q.visible?JSON.stringify(q.model):'')
    const prior=new Set(before.map(data)),taken=new Set()
    const r=random(seed)
    const sets=[before]
    const ids=[source.seed]
    const charts=['sky','pictogram','bars','duo','line','pie']
    let previous=-1
    const refs=indices.map(j=>{
      const current=before[j]
      let target=null,score=-1
      for(let m=1;m<=20&&score<7;m++){
        if(!sets[m]){
          const trial=r(0,4294967295)
          sets[m]=pack(trial,y,c)
          ids[m]=trial
        }
        const q=sets[m][j],id=data(q)
        if(taken.has(id)||q.code!==current.code||q.unit!==current.unit||q.model[0]!==current.model[0]||before.some((a,k)=>j!==k&&data(a)===id))continue
        if(prior.has(id))continue
        const bonus=Number(q.answer!==current.answer)*4+Number(!source.picks[j].includes(q.answer))*2+
          Number(!charts.includes(q.model[0])||q.model.slice(1,4).join()!==current.model.slice(1,4).join())
        if(bonus>score){target={id,q,seed:ids[m]};score=bonus}
      }
      if(!target)target={id:data(current),q:current,seed:source.seed}
      taken.add(target.id)
      const old=current.options.indexOf(current.answer)
      const pos=target.q.options.indexOf(target.q.answer)
      const prefer=[0,1,2,3].filter(k=>k!==old&&k!==previous)
      previous=prefer[r(0,prefer.length-1)]
      const turn=(previous+4-pos)%4
      return {j,source:target.seed,turn}
    })
    const decks=[]
    const cards=(zh=false)=>{
      const idx=zh?1:0
      if(decks[idx])return decks[idx]
      const sets=new Map()
      const options=refs.map(({j,source,turn})=>{
        if(!sets.has(source))sets.set(source,pack(source,y,c,!!zh))
        const q=sets.get(source)[j]
        const b=q.options
        return {...q,options:b.slice(4-turn).concat(b.slice(0,4-turn))}
      })
      decks[idx]=options
      return options
    }
    return practiceSet(y,indices.map(()=>c),indices,cards)
  }
  function practiceSet(y,colours,indices,cards){
    const start=()=>({
      body:{y,c:colours[0],picks:[[]]},
      progress:{idx:0,first:0,feathers:0,solved:false,done:false}
    })
    const next=(slot,pick)=>{
      if(!slot||slot.progress.done)return null
      let {idx,first,feathers,solved}=slot.progress
      const picks=slot.body.picks.slice(),q=cards()[idx]
      if(solved){
        if(pick!==null)return null
        idx++;solved=false
        picks.push([])
      }else{
        if(!q.options.includes(pick)||picks[idx].includes(pick))return null
        picks[idx]=picks[idx].concat(pick)
        if(pick===q.answer){
          solved=true;feathers++
          if(picks[idx].length===1)first++
        }
      }
      return {body:{y,c:colours[idx],picks},progress:{idx,first,feathers,solved,done:feathers===indices.length}}
    }
    return Object.freeze({size:indices.length,cards,start,next,source:Object.freeze(indices.slice()),colours:Object.freeze(colours.slice())})
  }

  // A garden uses at most one stored flight per colour. Use the most recent
  // finish when available. While a replay is unfinished, use its completed
  // best flight instead. Never read a pending question into a practice set.
  function gardenMix(rows,seed){
    const y=rows?.[0]?.y
    if(!seedOK(seed)||!gradeOK(y)||!Array.isArray(rows)||!int(rows.length,1,7)||
       new Set(rows.map(row=>row?.c)).size!==rows.length)throw RangeError('Invalid garden')
    const r=random(seed),pool=[],byColour=new Map()
    for(let row of rows){
      if(!inspect(row,y,row?.c)||!row.best)throw RangeError('No completed flight')
      if(!status(row).done)row={...row,seed:row.best.seed,picks:row.best.picks}
      const deck=pack(row.seed,y,row.c)
      const group={row,deck,used:[]}
      byColour.set(row.c,group)
      for(let j=0;j<10;j++)pool.push({group,j,retries:Number(row.picks[j][0]!==deck[j].answer),code:deck[j].code,tie:r(0,4294967295)})
    }
    const chosen=[],skills=new Set()
    while(chosen.length<3){
      // Prefer retry topics, then different colours, then different skills.
      // A child who got everything right still has three questions to choose from.
      pool.sort((a,b)=>Number(b.retries>0)-Number(a.retries>0)||
        a.group.used.length-b.group.used.length||Number(skills.has(a.code))-Number(skills.has(b.code))||
        b.retries-a.retries||a.tie-b.tie)
      const next=pool.shift()
      next.offset=next.group.used.length;next.group.used.push(next.j)
      chosen.push(next);skills.add(next.code)
    }
    for(const group of byColour.values())if(group.used.length)group.set=drill(group.row,r(0,4294967295),group.used)
    const assigned=new Set()
    for(const cur of chosen){
      const q=cur.group.set.cards()[cur.offset],orig=cur.group.deck[cur.j]
      const allowed=[0,1,2,3].filter(n=>!assigned.has(n)&&n!==orig.options.indexOf(orig.answer))
      const pos=allowed[r(0,allowed.length-1)]
      assigned.add(pos)
      cur.turn=(4+q.options.indexOf(q.answer)-pos)%4
    }
    const cache=[]
    const cards=(zh=false)=>cache[zh?1:0]??=chosen.map(({group,offset,turn})=>{
      const q=group.set.cards(zh)[offset]
      return {...q,options:q.options.slice(turn).concat(q.options.slice(0,turn))}
    })
    const original=(n,zh=false)=>{
      if(!int(n,0,2))throw RangeError('Outside this set')
      const {group:{row},j}=chosen[n]
      return pack(row.seed,y,row.c,zh)[j]
    }
    const colours=chosen.map(q=>q.group.row.c)
    const lesson=practiceSet(y,colours,chosen.map(q=>q.j),cards)
    return Object.freeze({...lesson,original,reviewed:chosen.filter(q=>q.retries>0).length})
  }

  // The Lantern Parade is a shared crossing. Choose five distinct landing points.
  // The sixth card is the only one that can meet a player from the other bank.
  function crossing(seed,y,step,hk=false){
    if(!seedOK(seed)||!gradeOK(y)||!int(step,0,2))throw RangeError('Unknown crossing')
    const t=(en,tc)=>hk?tc:en
    const r=random((seed^Math.imul(y,461913)^Math.imul(step+1,2186329))>>>0)
    const pick=list=>list[r(0,list.length-1)]
    function shuffled(values){
      const a=values.slice()
      for(let k=a.length-1;k>0;k--){const j=r(0,k);[a[k],a[j]]=[a[j],a[k]]}
      return a
    }
    const seq=(a,b)=>Array.from({length:b-a+1},(_,k)=>k+a)
    const fromTable=n=>seq(2,9).filter(f=>n%f===0&&n/f>=2&&n/f<=9)
    let high,unit,parts,kind,points
    if(y===1){
      high=step===2?10:r(6+step*2,7+step*2)
      unit='steps';kind='count';parts=high
    }else if(y===2){
      high=r(12+step*3,14+step*3)
      unit='steps';kind='sums';parts=high
    }else if(y===3){
      high=pick([[10,11,12,13],[16,17,18,19,20,21,22,23,24],[28,30,35,36,40,42,45,48,54,56,60,64]][step])
      unit='m';kind='tables';parts=high
      const table=(n,left)=>(left?step===0:step<2)?n>=2&&n<=9:fromTable(n).length>0
      points=seq(1,high-1).filter(v=>table(v,true)&&table(high-v,false))
    }else if(y===4){
      parts=r(8+4*step,11+4*step)
      high=parts*[50,25,40][step]
      unit='cm';kind='measures'
    }else if(y===5){
      parts=pick([[6,8],[9,10],[12,15]][step])
      high=parts*r(3,9)
      unit='m';kind='fractions'
    }else{
      parts=step===0?10:20
      high=parts*r(3+step*6,8+step*6)
      unit='m';kind='percentages'
    }
    if(!points){
      const from=y===2?3:1
      points=seq(from,parts-from).map(j=>high/parts*j)
    }
    if(points.length<5||points.some(n=>n<=0||n>=high||!Number.isInteger(n)))throw Error('Too few landing points')
    // Keep the meeting away from the very edges when possible.
    const candidates=points.filter(x=>x>=high/5&&x<=high*4/5)
    const meet=pick(candidates.length?candidates:points)
    const [a,b,c,d]=shuffled(points.filter(p=>p!==meet))
    const distance=n=>unit==='steps'?n+t(n===1?' step':' steps',' 步'):n+' '+(unit==='cm'?t('cm','厘米'):t('m','米'))
    const valueText=n=>distance(n)
    const reduce=(x,y)=>y?reduce(y,x%y):x
    function tile(n,left){
      let mark=String(n),work='',model=['count',n]
      if(y===2){
        const minus=step===2||step===1&&!left
        const more=minus?r(2,Math.max(2,20-n)):r(1,n-1)
        const original=minus?n+more:n-more
        model=[minus?'subtract':'add',original,more]
        mark=original+(minus?' − ':' + ')+more
        work=mark+' = '+n
      }
      if(y===3){
        const division=left?step===0:step<2
        const by=division?r(2,9):pick(fromTable(n))
        const first=division?n*by:n/by
        model=[division?'divide':'multiply',first,by]
        mark=first+(division?' ÷ ':' × ')+by
        work=mark+' = '+n
      }
      if(y===4){
        const split=step!==0||!left
        const metres=split?Math.floor(n/100):0,cm=split?n%100:n
        model=['measure',metres,cm]
        const short1=metres?metres+t(' m','米'):''
        const short2=cm?cm+t(' cm','厘米'):''
        mark=[short1,short2].filter(Boolean).join(' ')
        work=metres?metres+' × 100'+(cm?' + '+cm:'')+' = '+n:valueText(n)
      }
      if(y===5||y===6){
        const percentage=y===6&&(step===0||step===1&&left||step===2&&!left)
        if(percentage){
          const pct=100*n/high
          model=['percent',pct,high]
          mark=pct+'%'
          work=high+' × '+pct+' ÷ 100 = '+n
        }else{
          const common=step===0?high/parts:reduce(high,n)
          const top=n/common,bottom=high/common
          mark=top+'/'+bottom
          model=['fraction',top,bottom,high]
          work=high+' ÷ '+bottom+' × '+top+' = '+n
        }
      }
      return {n,mark,work,model,spoken:distance(n)}
    }
    const sun=shuffled([meet,a,b]).map(x=>tile(x,true))
    const moon=shuffled([high-meet,high-c,high-d]).map(x=>tile(x,false))
    return {high,parts,unit,kind,sun,moon,span:distance(high),distance}
  }
  const matches=(route,pair)=>pair[0]>=0&&pair[1]>=0&&route.sun[pair[0]].n+route.moon[pair[1]].n===route.high
  function routeState(route){
    const step=route.picks.length-1,now=crossing(route.seed,route.y,step),turn=route.picks[step]
    const same=matches(now,turn),count=step+Number(same)
    const done=count===3,prize=done||!!route.last
    return {step,turn,same,count,done,prize}
  }
  const leadsOK=a=>Array.isArray(a)&&a.length===2&&colourOK(a[0])&&int(a[1],0,4)
  const skyOK=a=>Array.isArray(a)&&a.length===3&&colourOK(a[0])&&colourOK(a[1])&&colourOK(a[2])
  function routeOK(route,y){
    const fields=['v','seed','y','picks','last','leads']
    const decorated=Object.prototype.hasOwnProperty.call(route??{},'sky')
    if(decorated)fields.push('sky')
    if(!gradeOK(y)||!exact(route,fields)||!leadsOK(route.leads)||route.v!==1||route.y!==y)return false
    function valid(record,completed){
      const {seed,picks}=record
      if(!seedOK(seed)||!Array.isArray(picks)||!int(picks.length,1,3)||completed&&picks.length!==3)return false
      for(let j=0;j<picks.length;j++){
        const pair=picks[j]
        if(!Array.isArray(pair)||pair.length!==2||!int(pair[0],-1,2)||!int(pair[1],-1,2))return false
        if((completed||j+1<picks.length)&&!matches(crossing(seed,y,j),pair))return false
      }
      return true
    }
    if(!valid(route,false)||decorated&&(!skyOK(route.sky)||!routeState(route).prize))return false
    return route.last===null||!routeState(route).done&&exact(route.last,['seed','picks'])&&route.seed!==route.last.seed&&valid(route.last,true)
  }
  function routeStart(seed,y,prev=null,leads=prev?.leads??[0,0]){
    if(!seedOK(seed)||!gradeOK(y)||!leadsOK(leads))throw Error('Invalid crossing')
    if(prev&&(!routeOK(prev,y)||!routeState(prev).done||prev.seed===seed))throw Error('Finish a route before starting another')
    return {v:1,y,seed,leads:leads.slice(),...(prev?.sky?{sky:prev.sky.slice()}:{}),picks:[[-1,-1]],last:prev?{seed:prev.seed,picks:prev.picks.map(p=>p.slice())}:null}
  }
  function team(route,leads){
    return routeOK(route,route?.y)&&leadsOK(leads)?{...route,leads:leads.slice()}:null
  }
  function decorate(route,sky){
    return routeOK(route,route?.y)&&skyOK(sky)&&routeState(route).prize?{...route,sky:sky.slice()}:null
  }
  function routePick(route,side,value){
    if(!routeOK(route,route?.y))return null
    const {step,same,done}=routeState(route)
    if(done)return null
    const next={...route,picks:route.picks.map(p=>p.slice())}
    if(side==='next'){
      if(!same)return null
      next.picks.push([-1,-1])
    }else if(same)return null
    else if(side==='clear'){
      if(next.picks[step].every(n=>n===-1))return null
      next.picks[step]=[-1,-1]
    }else if(int(side,0,1)&&int(value,0,2)&&value!==next.picks[step][side])next.picks[step][side]=value
    else return null
    if(routeState(next).done)next.last=null
    return next
  }
  const parade=Object.freeze({crossing,team,decorate,state:routeState,valid:routeOK,start:routeStart,choose:routePick})

  // A string of lamps for the shelf. Every comparison below uses integer units,
  // including fractions, prices and percentages. Language never changes a deal.
  const skyOK189=n=>int(n,0,2)
  const lightSizes=[0,3,4,4,4,4,5]
  function lightDeck(seed,y,sky,zh=false){
    if(!seedOK(seed)||!gradeOK(y)||!skyOK189(sky))throw RangeError('Invalid light puzzle')
    const r=random((seed^Math.imul(113083,y+5)^Math.imul(2371201,sky+7))>>>0)
    const t=(en,hk)=>zh?hk:en
    const take=pool=>pool.splice(r(0,pool.length-1),1)[0]
    const mix=(list,n=list.length)=>{
      const pool=list.slice()
      return Array.from({length:n},()=>take(pool))
    }
    const series=(start,end,delta=1)=>Array.from({length:1+Math.floor((end-start)/delta)},(_,k)=>start+delta*k)
    const common=(a,b)=>b?common(b,a%b):a
    const reduced=(v,whole)=>[v/common(v,whole),whole/common(v,whole)]
    const fraction=(n,d)=>n+'/'+d
    const asFraction=(v,whole)=>fraction(...reduced(v,whole))
    const number=lightSizes[y],pool=[]
    let tip,units,unit='',theme,whole=1
    function card(n,tag,spoken=tag,explain=''){
      pool.push({n,tag,spoken,explain})
    }
    if(y===1){
      units=20
      const least=r(1,14)
      const values=[least,...mix(series(least+1,20),2)]
      for(const n of values)card(n,''+n)
      theme=t('Numbers to 20','20 以內的數')
      tip=t('Count the dots. A full row has ten. Which lamp has the fewest?','數一數圓點，每滿一行有十點。哪一盞最少？')
    }else if(y===2){
      // One shared first digit gives a reason to look at tens, then ones.
      const h=r(1,8)*100,tens=r(1,7)*10
      const [a,b]=mix(series(1,9),2)
      const group=[h+tens+a,h+tens+b,h+take([tens-10,tens+10])+r(0,9),h+100+r(0,85)]
      for(const n of group)card(n,''+n,''+n,`${n} = ${Math.floor(n/100)*100} + ${Math.floor(n/10)%10*10} + ${n%10}`)
      theme=t('Hundreds, tens and ones','百位、十位和個位')
      units=1000
      tip=t('Compare the hundreds first. If they match, check tens and then ones.','先比較百位。如果相同，再比較十位，最後看個位。')
    }else if(y===3){
      const m=r(2,6),centre=m*100
      const cm=n=>n+t(' cm',' 厘米')
      const metres=n=>n+t(' m',' 米')
      const one=t('1 m = 100 cm','1 米 = 100 厘米')
      const above=centre+r(12,91),below=centre-r(6,92),extra=r(1,9)
      card(centre,metres(m),metres(m),`${metres(m)} = ${cm(centre)}`)
      card(above,cm(above));card(below,cm(below))
      const mixed=metres(m)+' '+cm(extra)
      card(centre+extra,mixed,mixed,`${mixed} = ${cm(centre+extra)}`)
      units=centre+100;unit=t('cm','厘米')
      theme=t('Compare lengths','比較長度')
      tip=one+t('. Change every length to centimetres before you compare.','。先全部換成厘米，再比較長度。')
    }else if(y===4){
      const k=r(0,4),v=r(1,8)*10
      const around=v+100*k
      const tags=[around,around+r(1,9),around-r(1,8)]
      tags.push(take(series(1,9).map(n=>100*k+n).filter(n=>!tags.includes(n))))
      for(const n of tags){
        const tag=decimal(n),asTwo=Math.floor(n/100)+'.'+pad(n%100)
        card(n,tag,tag,tag===asTwo?'':tag+' = '+asTwo)
      }
      units=(k+1)*100;whole=100
      theme=t('Compare decimals','比較小數')
      tip=t('Line up the decimal points. Write tenths as hundredths, like 0.4 = 0.40.','排齊小數點，把十分位寫成百分位，例如 0.4 = 0.40。')
    }else if(y===5){
      const d=take([12,20,24])
      const middle=d/2
      const familiar=series(1,d-1).filter(n=>n!==middle&&d/common(n,d)<=12)
      for(const n of [middle,...mix(familiar,3)]){
        const [num,den]=reduced(n,d)
        const tag=fraction(num,den),same=fraction(n,d)
        card(n,tag,t(`${num} over ${den}`,`${den} 分之 ${num}`),tag===same?'':tag+' = '+same)
      }
      units=whole=d
      theme=t('Compare fractions','比較分數')
      tip=t(`Use ${d} as the common denominator. Compare how many equal parts are shaded.`,`把分母化成 ${d}，再比較填色的份數。`)
    }else{
      const f=mix([5,10,20,25,30,35,40,45,50,55,60,65,70,75,80,90,95],2)
      const more=mix(series(4,96).filter(n=>!f.includes(n)),3)
      for(const n of f){
        const [num,den]=reduced(n,100)
        const tag=asFraction(n,100)
        card(n,tag,t(`${num} over ${den}`,`${den} 分之 ${num}`),tag+' = '+n+'/100 = '+n+'%')
      }
      more.forEach((n,j)=>{
        const tag=j===1?decimal(n):n+'%'
        card(n,tag,tag,j===1?tag+' = '+n+'%':'')
      })
      units=whole=100;unit='%'
      theme=t('Fractions, decimals and percentages','分數、小數和百分數')
      tip=t('Write each number as a percentage. Compare the shaded parts of equal bars.','先把每個數化成百分數，再比較等長棒上填色的部分。')
    }
    const cards=mix(pool)
    if(cards.every((c,i)=>!i||c.n>cards[i-1].n))cards.push(cards.shift())
    const order=cards.map((c,j)=>j).sort((a,b)=>cards[a].n-cards[b].n)
    const colours=mix([0,1,2,3,4,5,6],number)
    cards.forEach((card,j)=>{
      const n=card.n
      card.id=j;card.colour=colours[j]
      card.equal=y===5?fraction(n,units):y===4?Math.floor(n/100)+'.'+pad(n%100):String(n)+(unit==='%'?'%':unit?' '+unit:'')
    })
    return {cards,order,theme,tip,units,whole,number}
  }
  function lightState(row){
    const count=row.picks.length,done=count===lightSizes[row.y]
    return {count,done,prize:done||!!row.last}
  }
  function lightOK(row,y,sky){
    if(!gradeOK(y)||!skyOK189(sky)||!exact(row,['v','seed','y','sky','picks','miss','last'])||row.v!==1||row.y!==y||row.sky!==sky)return false
    const n=lightSizes[y]
    const route=(game,complete=false)=>{
      if(!seedOK(game.seed)||!Array.isArray(game.picks)||!int(game.picks.length,complete?n:0,n))return false
      const order=lightDeck(game.seed,y,sky).order
      if(!game.picks.every((v,j)=>v===order[j]))return false
      return complete||game.miss===-1||int(game.miss,0,n-1)&&!order.slice(0,game.picks.length+1).includes(game.miss)
    }
    if(!route(row))return false
    return row.last===null||row.picks.length<n&&exact(row.last,['seed','picks'])&&row.seed!==row.last.seed&&route(row.last,true)
  }
  function newLights(seed,y,sky,before=null){
    if(!seedOK(seed)||!gradeOK(y)||!skyOK189(sky)||before&&(!lightOK(before,y,sky)||!lightState(before).done||seed===before.seed))throw RangeError('Invalid string of lights')
    return {v:1,y,sky,seed,picks:[],miss:-1,last:before?{seed:before.seed,picks:before.picks.slice()}:null}
  }
  function lightPick(row,j){
    if(!lightOK(row,row?.y,row?.sky)||lightState(row).done||!int(j,0,lightSizes[row.y]-1)||row.picks.includes(j))return null
    const {order}=lightDeck(row.seed,row.y,row.sky)
    if(j!==order[row.picks.length])return {...row,miss:j}
    const picks=row.picks.concat(j)
    return {...row,picks,miss:-1,last:picks.length===order.length?null:row.last}
  }
  const lights=Object.freeze({deal:lightDeck,start:newLights,choose:lightPick,state:lightState,valid:lightOK})

  const exact=(row,keys)=>!!row&&typeof row==='object'&&!Array.isArray(row)
    &&Object.keys(row).length===keys.length&&keys.every(k=>Object.prototype.hasOwnProperty.call(row,k))
  const {status,inspect,start,advance,hasCup}=window.VillageRound.recordBook({
    kind:'c',version:3,deckFor:pack,validId:(y,c)=>gradeOK(y)&&colourOK(c),validSeed:seedOK
  })
  return Object.freeze({pack,format,gradeOK,colourOK,start,status,advance,inspect,hasCup,drill,garden:gardenMix,parade,lights})
})()

;
// The two hidden journeys share a rules engine, not save records. All choices
// and first answers are recomputed from the seed, including for profile imports.
window.SkyMath=(()=>{
  'use strict'
  const size=20
  const grade=y=>Number.isInteger(y)&&y>=1&&y<=6
  const valid=k=>k==='d'||k==='p'
  const seedOK=n=>Number.isInteger(n)&&n>=0&&n<=4294967295
  function stream(seed){
    let x=seed>>>0
    const pick=(lo,hi)=>{
      x=(Math.imul(x,1664525)+1013904223)>>>0
      return lo+Math.floor(x/4294967296*(1+hi-lo))
    }
    const shuffle=arr=>{
      const out=arr.slice()
      for(let j=out.length-1;j>0;j--){
        const k=pick(0,j);[out[j],out[k]]=[out[k],out[j]]
      }
      return out
    }
    return {pick,shuffle}
  }

  // Every fifth question is a new piece of the visitor's story. The same
  // numbers drive the picture, the calculation and the steps in either language.
  function chapter(seed,y,k,ch,hk){
    const {pick:r,shuffle}=stream(seed)
    const t=(en,tc)=>hk?tc:en
    const day=k==='d'
    const light=day?t('lamps','燈'):t('stars','星星')
    const small=day?'盞':'顆'
    const home=day?t('lighthouse','燈塔'):t('sky bridge','星光橋')
    const place=day?t('quay','碼頭'):t('pier','棧橋')
    const who=day?t('The Light Dragon','光龍'):t('The Aurora Phoenix','極光鳳凰')
    const oneOf=arr=>arr[r(0,arr.length-1)]
    const steps=[]
    let unit='',scheme=[],prompt,hint,work,result,wrong=[]
    const step=(a,b,w)=>steps.push({label:t(a,b),work:w})
    const output=(a,b,h,j,eq,n,model,alts,suffix='')=>{
      prompt=t(a,b);hint=t(h,j);work=eq;result=n;scheme=model;wrong=alts;unit=suffix
    }
    const stamp=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
    let a,b,c,d,n,m
    const name=['plus','gap','unlit','missing','sets','share','extra','clock','spare','cable','rim','sent','part','span','rest','sail','mean','tank','percent','travel','case','whole'][[
      [0,1,2,3],[0,4,1,5],[6,7,8,9],[10,11,12,13],[14,15,16,17],[18,19,20,21]
    ][y-1][ch]]
    switch(name){
    case 'plus':
      a=y===1?r(4,9):r(17,43);b=y===1?r(3,9):r(14,48);n=a+b
      output('At the '+place+', '+a+' gold '+light+' and '+b+' blue '+light+' shine. How many shine in all?',
        place+'上有 '+a+' '+small+'金色的'+light+'和 '+b+' '+small+'藍色的'+light+'在發光。共有多少'+small+'？',
        'Count the gold group and the blue group together.','把金色和藍色的兩組合起來數。',a+' + '+b,n,['plus',a,b],[Math.abs(a-b),n-1,n+2])
      step('Combine the two groups','把兩組合起來',a+' + '+b+' = '+n);break
    case 'gap':
      a=y===1?r(4,11):r(23,52);b=y===1?r(2,8):r(12,37);n=a+b
      output('The lower deck has '+a+' '+light+'. The upper deck has '+n+'. How many more are on the upper deck?',
        '下層有 '+a+' '+small+light+'，上層有 '+n+' '+small+'。上層比下層多多少'+small+'？',
        'Match the two rows. How many have no partner?','把兩排一一配對，還有多少沒有配對？',n+' − '+a,b,['gap',n,a],[n+a,b-1,b+1])
      step('Subtract the shorter row','減去較短的一排',n+' − '+a+' = '+b);break
    case 'unlit':
      a=r(12,19);b=r(3,a-3)
      output('There are '+a+' '+light+' by the '+home+'. '+b+' go dark. How many are still shining?',
        home+'旁共有 '+a+' '+small+light+'。其中 '+b+' '+small+'熄滅了，還有多少'+small+'在發光？',
        'Start with all of them. Cross out the ones that go dark.','先看總數，再劃去熄滅的。',a+' − '+b,a-b,['take',a,b],[a+b,a-b+1,a-b-1])
      step('Take away the dark ones','減去熄滅的數量',a+' − '+b+' = '+(a-b));break
    case 'missing':
      a=r(5,10);n=r(a+3,20)
      output(who+' needs '+n+' '+light+' for the arch. There are '+a+' in place. How many more are needed?',
        who+'要用 '+n+' '+small+light+'裝飾拱門，已裝好 '+a+' '+small+'。還欠多少'+small+'？',
        'Count up from the number in place to the number needed.','從已裝好的數量開始，向上數到所需的總數。',n+' − '+a,n-a,['missing',n,a],[n-a-1,n-a+1,n+a])
      step('Find the missing part','求未裝好的數量',n+' − '+a+' = '+(n-a))
      step('Check the total','核對總數',a+' + '+(n-a)+' = '+n);break
    case 'sets':
      a=r(3,7);b=r(2,8)
      output('Each of '+a+' strings holds '+b+' '+light+'. How many '+light+' are on the strings?',
        '共有 '+a+' 串'+light+'，每串有 '+b+' '+small+'。合共有多少'+small+'？',
        'Count equal groups. Each string has the same number.','每串的數量相同，按組數一數。',a+' × '+b,a*b,['sets',a,b,0],[a+b,(a-1)*b,a*(b+1)])
      step('Multiply the number of strings by the number on each','串數乘以每串的數量',a+' × '+b+' = '+(a*b));break
    case 'share':
      a=r(3,8);b=r(3,8);n=a*b
      output(who+' shares '+n+' '+light+' equally among '+a+' boats. How many does each boat get?',
        who+'把 '+n+' '+small+light+'平均分給 '+a+' 艘船。每艘船分到多少'+small+'？',
        'Share one at a time until every boat has the same number.','逐一分配，讓每艘船分到相同的數量。',n+' ÷ '+a,b,['share',n,a,0],[a,b+1,b-1])
      step('Divide by the number of boats','除以船的數目',n+' ÷ '+a+' = '+b)
      step('Check by multiplying','用乘法核對',b+' × '+a+' = '+n);break
    case 'extra':
      a=r(3,7);b=r(6,13);c=r(2,5);n=a*b+c
      output('There are '+a+' boxes of '+b+' '+light+' and '+c+' loose '+light+'. How many '+light+' are there altogether?',
        '每盒有 '+b+' '+small+light+'。共有 '+a+' 盒，另有 '+c+' '+small+light+'散放在旁邊。合共有多少'+small+'？',
        'Count the full boxes first. Include the loose ones too.','先算整盒的數量，再加上散放的。',a+' × '+b+' + '+c,n,['sets',a,b,c],[a*b,n-2*c,a+b+c])
      step('In the boxes','盒內的數量',a+' × '+b+' = '+a*b)
      step('Add the loose ones','加上散放的數量',a*b+' + '+c+' = '+n);break
    case 'clock':
    case 'span':
      a=day?r(6,9):r(17,20);b=5*r(5,11);c=5*r(1,5);d=y===4?r(1,2):0
      m=a*60+b;n=(a+1+d)*60+c
      output('The '+home+' shines from '+stamp(m)+' to '+stamp(n)+' on the same day. How many minutes is that?',
        home+'由 '+stamp(m)+' 亮起，至同日 '+stamp(n)+' 熄滅，共亮了多少分鐘？',
        'Count to the next full hour, then add the remaining time.','先算到下一個整點，再加上餘下的時間。',
        '(60 − '+b+')'+(d?' + '+(60*d):'')+' + '+c,n-m,['clock',m,n],[n-m+40,n-m-5,n-m+5],'min')
      step('To '+(a+1)+':00','到 '+(a+1)+':00','60 − '+b+' = '+(60-b))
      if(d)step('Whole hours in minutes','整小時換算成分鐘',d+' × 60 = '+d*60)
      step('Total minutes','總分鐘數',(60-b)+(d?' + '+60*d:'')+' + '+c+' = '+(n-m));break
    case 'spare':
      a=r(3,9);b=r(4,12);c=r(2,9);n=a*b+c
      output('Of '+n+' '+light+', '+c+' stay at the '+place+'. Share the rest equally among '+a+' boats. How many per boat?',
        '共有 '+n+' '+small+light+'，留 '+c+' '+small+'在'+place+'，其餘平均分給 '+a+' 艘船。每艘船有多少'+small+'？',
        'First set aside the ones that stay. Then share equally.','先減去留在岸上的，再平均分。',
        '('+n+' − '+c+') ÷ '+a,b,['share',n,a,c],[a,b+c,b-1])
      step('To share','可以分配的數量',n+' − '+c+' = '+a*b)
      step('Each boat','每艘船',a*b+' ÷ '+a+' = '+b);break
    case 'cable':
      a=r(3,9);b=r(1,4)*10+5;c=r(5,29);n=a*100+b-c
      output('A rope on the '+home+' is '+a+' m '+b+' cm long. '+c+' cm is cut off. How many centimetres remain?',
        home+'有一條長 '+a+' 米 '+b+' 厘米的繩。剪去 '+c+' 厘米，還餘多少厘米？',
        'Change metres to centimetres before cutting.','先把米換算成厘米，再減去剪掉的長度。',
        a+' × 100 + '+b+' − '+c,n,['cable',a,b,c],[n+c,n+2*c,n-100],'cm')
      step('All in centimetres','全部換算成厘米',a+' × 100 + '+b+' = '+(100*a+b))
      step('Length left','餘下長度',(a*100+b)+' − '+c+' = '+n);break
    case 'rim':
      a=r(14,31);b=r(5,13)
      output('A rectangular window on the '+home+' is '+a+' cm by '+b+' cm. How long is a strip that goes around it once?',
        home+'有一扇長 '+a+' 厘米、闊 '+b+' 厘米的長方形窗。圍着窗邊一周的飾帶有多長？',
        'There are two long sides and two short sides.','兩條長邊和兩條短邊都要計算。',
        '('+a+' + '+b+') × 2',2*(a+b),['rim',a,b],[a+b,a*b,2*a+b],'cm')
      step('A length and a width','一長一闊',a+' + '+b+' = '+(a+b))
      step('Two pairs','兩對邊',(a+b)+' × 2 = '+(2*(a+b)));break
    case 'sent':
      a=r(12,25);b=r(8,16);c=r(18,49)
      output(who+' fills '+a+' trays with '+b+' '+light+' each. Then '+c+' '+light+' are sent to the '+place+'. How many are left?',
        who+'裝滿了 '+a+' 盤'+light+'，每盤有 '+b+' '+small+'。送了 '+c+' '+small+'到'+place+'後，還有多少'+small+'？',
        'Multiply to find the whole amount before the delivery.','先用乘法求出送貨前的總數。',
        a+' × '+b+' − '+c,a*b-c,['sent',a,b,c],[a*b,a*b+c,a*b-c+b])
      step('All the trays','所有盤子的總數',a+' × '+b+' = '+a*b)
      step('After delivery','送貨後',a*b+' − '+c+' = '+(a*b-c));break
    case 'part':
    case 'rest':
    case 'whole':{
      a=oneOf([4,5,7,8]);b=r(1,a-2);if(a===4)b=1
      if(a===8)b=oneOf([1,3,5])
      c=r(6,14);n=a*c;d=(a-b)*c
      const ratio=b+'/'+a,base=name==='whole'?d:n
      output(name==='whole'?who+' hangs '+ratio+' of the '+light+'. There are '+d+' left. How many were there to start with?':
        'Of '+n+' '+light+', '+ratio+' are on the arch. How many '+(name==='part'?'are on the arch?':'are elsewhere?'),
        name==='whole'?who+'掛上全部'+light+'的 '+ratio+'，還餘 '+d+' '+small+'。原有多少'+small+'？':
        '共有 '+n+' '+small+light+'，其中 '+ratio+' 掛在拱門上。'+(name==='part'?'拱門上有多少'+small+'？':'其餘地方有多少'+small+'？'),
        name==='whole'?'How many equal parts are left? Find the size of one.':'Find one equal part first, then count the parts you need.',
        name==='whole'?'還餘多少份？先求一份的數量。':'先算一份，再算所需的份數。',
        base+' ÷ '+(name==='whole'?a-b:a)+' × '+(name==='part'?b:name==='rest'?a-b:a),name==='part'?b*c:name==='rest'?d:n,
        [name,a,b,base],[c,d,b*c,n,c*(b+1)])
      if(name!=='part')step('Parts left','餘下份數',a+' − '+b+' = '+(a-b))
      step('One part','每份數量',base+' ÷ '+(name==='whole'?a-b:a)+' = '+c)
      step(name==='whole'?'Original total':name==='rest'?'Elsewhere':'On the arch',name==='whole'?'原有總數':name==='rest'?'其餘地方':'拱門上的數量',c+' × '+(result/c)+' = '+result)
      break}
    case 'sail':
      a=r(9,21);b=2*r(4,11);n=a*b/2
      output('A triangular sail on a boat at the '+place+' has a base of '+a+' cm and a perpendicular height of '+b+' cm. Find its area.',
        place+'有一艘小船，三角形船帆的底是 '+a+' 厘米，高是 '+b+' 厘米。帆面面積是多少？',
        'Two matching sails can make a parallelogram.','兩幅相同的船帆可拼成一個平行四邊形。',
        a+' × '+b+' ÷ 2',n,['sail',a,b],[a*b,a+b,n+b],'sqcm')
      step('Two matching sails','兩幅相同船帆',a+' × '+b+' = '+(a*b))
      step('One sail','一幅船帆',a*b+' ÷ 2 = '+n);break
    case 'mean':
      n=r(12,34);a=n-r(1,6);b=n+r(8,12);c=3*n-a-b
      output('Three boats carry '+a+', '+b+' and '+c+' '+light+'. What is the mean number on a boat?',
        '三艘船分別載有 '+a+'、'+b+' 和 '+c+' '+small+light+'。平均每艘船有多少'+small+'？',
        'Imagine sharing all of them equally among three boats.','把總數平均分給三艘船。',
        '('+a+' + '+b+' + '+c+') ÷ 3',n,['mean',a,b,c],[3*n,n+1,a])
      step('On all three boats','三艘船的總數',a+' + '+b+' + '+c+' = '+(3*n))
      step('Mean per boat','平均每艘船的數量',3*n+' ÷ 3 = '+n);break
    case 'tank':
      a=5*r(3,8);b=2*r(4,9);c=r(3,9);n=a*b*c
      output('A rectangular tank at the '+home+' is '+a+' cm long and '+b+' cm wide inside. Water is '+c+' cm deep. How many mL of water are in it?',
        home+'的長方體水箱內長 '+a+' 厘米，闊 '+b+' 厘米。水深 '+c+' 厘米。箱內有多少毫升的水？',
        'Find the volume up to the water line. Each cubic centimetre holds 1 mL.','算出水面以下的體積。1 立方厘米相等於 1 毫升。',
        a+' × '+b+' × '+c,n,['tank',a,b,c],[a*b,a*(b+c),a*b*(c+1)],'cap')
      step('Area of the base','底面積',a+' × '+b+' = '+a*b+' cm²')
      step('Volume of water','水的體積',a*b+' × '+c+' = '+n+' cm³')
      step('Convert to millilitres','換算成毫升',n+' cm³ = '+n+' mL');break
    case 'percent':
      a=r(4,15)*20;b=oneOf([15,20,25,30,35,40,45,55,60,65,70,75,80]);n=a*b/100
      output('The '+place+' has '+a+' '+light+'. '+b+'% are gold. How many are gold?',
        place+'上共有 '+a+' '+small+light+'，其中 '+b+'% 是金色的。金色的有多少'+small+'？',
        'The total represents 100%. Which part represents the gold group?','總數代表 100%。金色的佔哪一部分？',
        a+' × '+b+'%',n,['percent',a,b],[a-n,a-b,b,n+5])
      step('Write the percentage as a fraction','把百分數化為分數',b+'% = '+b+'/100')
      step('Number in the gold group','金色的數量',a+' × '+b+' ÷ 100 = '+n);break
    case 'travel':
      a=r(4,12)*6;b=oneOf([10,20,30,40,50,70,80,90]);n=a*b/60
      output('A boat heads for the '+home+' at '+a+' km/h for '+b+' minutes. How far does it travel in km?',
        '小船以每小時 '+a+' 公里的速率駛向'+home+'，航行了 '+b+' 分鐘。共行了多少公里？',
        'Convert the travel time to hours before multiplying by the speed.','先把分鐘換算成小時，再乘以速率。',
        a+' × '+b+' ÷ 60',n,['travel',a,b],[a*b,a,a*60/b,n+6],'km')
      step('Time in hours','以小時計算',b+' min = '+b+'/60 h')
      step('Speed × time','速率乘以時間',a+' × '+b+' ÷ 60 = '+n+' km');break
    case 'case':
      a=r(3,8);b=r(2,5);c=r(2,5);d=r(2,5);n=a*b*c
      output('A crate measures '+(a*d)+' cm by '+(b*d)+' cm by '+(c*d)+' cm inside. How many cubes of side '+d+' cm fit exactly?',
        '長方體木箱的內長、闊和高分別是 '+(a*d)+'、'+(b*d)+' 和 '+(c*d)+' 厘米。剛好可以放滿多少個邊長 '+d+' 厘米的正方體？',
        'Count the cubes along each edge. How many layers fit?','先看每邊能放多少個正方體，再看看可以疊多少層。',
        a+' × '+b+' × '+c,n,['case',a*d,b*d,c*d,d],[a*b,n*d,n+d])
      step('Along each side of the base','沿底面兩邊的數量',a*d+' ÷ '+d+' = '+a+' ,  '+b*d+' ÷ '+d+' = '+b)
      step('Number of layers','層數',c*d+' ÷ '+d+' = '+c)
      step('Cubes in all','正方體總數',a+' × '+b+' × '+c+' = '+n);break
    default:throw Error('Invalid chapter')
    }
    const show=v=>window.PhoenixMath.format(v,unit,hk)
    const values=[result],max=y===1?20:y===2?100:Number.MAX_SAFE_INTEGER
    for(const v of [...wrong,result-1,result+1,result-2,result+2,result+3]){
      if(v>0&&Number.isSafeInteger(v)&&v<=max&&!values.includes(v))values.push(v)
      if(values.length===4)break
    }
    if(values.length!==4||!steps.length||!Number.isSafeInteger(result)||result<1||result>max)throw Error('Bad chapter')
    return {code:'sky-'+k+'-'+name,year:y,kind:k,chapter:ch,prompt,work:work+' = '+show(result),answer:result,unit,options:shuffle(values),hint,model:['sky/'+scheme[0],...scheme.slice(1)],steps,visible:true,show}
  }

  // Generate both languages together. The option order and all twenty question
  // indices are independent of the active language, pupil and calendar.
  const decks=new Map()
  function pack(seed,y,k,hk=false){
    if(!valid(k)||!grade(y)||!seedOK(seed))throw RangeError('Unknown sky journey')
    const tag=k+'/'+y+'/'+seed
    if(decks.has(tag))return decks.get(tag)[+!!hk]
    const {pick,shuffle}=stream((seed^Math.imul(y,0x91d5c91)^(k==='d'?0x940cf:0xb18217))>>>0)
    const seedOf=()=>pick(0,4294967295)
    const pair=[[],[]],seen=[new Set(),new Set()],codes=new Set()
    const dragon=k==='d',width=dragon?5:7
    const cycle=shuffle(Array.from({length:width},(_,i)=>i))
    const indices=shuffle([0,1,2,3,4,5,6,7,8,9])
    const source=dragon?window.VillageMythMath:window.PhoenixMath
    const prepared=new Map()
    function alternatives(i,round){
      const id=i+'-'+round
      if(!prepared.has(id)){
        const s=seedOf()
        prepared.set(id,[source.pack(s,y,i,false),source.pack(s,y,i,true)])
      }
      return prepared.get(id)
    }
    function normal(q,i){
      if(!dragon)return {...q,origin:i}
      return {...q,code:q.kind,model:['myth/'+q.kind,...q.facts],prompt:q.q,work:q.work+' = '+q.show(q.answer),myth:q,origin:i,visible:false}
    }
    function accept(both){
      for(let j=0;j<2;j++){
        const q=both[j]
        seen[j].add(q.prompt)
        pair[j].push(q)
      }
      codes.add(both[0].code)
    }
    for(let pos=0,ordinary=0;pos<size;pos++){
      if(pos%5===4){
        const s=seedOf()
        accept([chapter(s,y,k,Math.floor(pos/5),false),chapter(s,y,k,Math.floor(pos/5),true)])
        continue
      }
      const i=cycle[ordinary%width]
      let selected=null
      for(let round=0;round<10&&!selected;round++){
        const options=alternatives(i,round)
        const order=dragon?[indices[ordinary%10]]:shuffle(indices)
        for(const j of order){
          const [en,tc]=[options[0][j],options[1][j]]
          if(!dragon&&round<2&&codes.has(en.code))continue
          if(seen[0].has(en.prompt??en.q)||seen[1].has(tc.prompt??tc.q))continue
          selected=[normal(en,i),normal(tc,i)]
          break
        }
      }
      if(!selected){
        // Some picture questions have identical wording for different drawings.
        // In that case use an unseen drawing with its own data and alternatives.
        const base=alternatives(i,0)
        const j=indices.find(ix=>!pair[0].some(q=>JSON.stringify(q.model)===JSON.stringify(normal(base[0][ix],i).model)))
        if(j===undefined)throw Error('No distinct question')
        selected=base.map(deck=>normal(deck[j],i))
      }
      accept(selected)
      ordinary++
    }
    if(decks.size>=32)decks.delete(decks.keys().next().value)
    decks.set(tag,pair)
    return pair[+!!hk]
  }
  const {status,inspect,start,advance}=window.VillageRound.recordBook({
    kind:'k',version:2,deckFor:pack,validId:(y,k)=>grade(y)&&valid(k),validSeed:seedOK
  })
  return Object.freeze({pack,inspect,valid,grade,status,start,advance,size})
})()
