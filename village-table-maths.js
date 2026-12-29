/* The ticket is stable throughout a shift, including after a language switch or
   a detour to the farm. Neither a browser reload nor a hint rerolls the maths. */
window.PieRecipe197=(()=>{
  'use strict'
  const choose=(xs,i)=>xs[i%xs.length]
  function ticket(y,round=0){
    if(!Number.isInteger(y)||y<1||y>6||!Number.isSafeInteger(round)||round<0)throw RangeError('Invalid ticket')
    const n=choose(y===1?[3,2,4]:[3,4,2,5],round),e=n,b=2*n
    const cut=y===4?choose([4,6,3,4,6,4],round):choose([4,4,6,4,6,4,4],round)
    const total=n*cut
    const each=cut===6?choose([3,2],Math.floor(round/2)):choose([2,4,2,2,4,2,4],round)
    const leftEgg=choose([1,2,0,2],round),plated=n===2?1:n===3&&round%2===0?2:1
    const guests=y===3?total/each:n
    const den=y===4?cut:4,part=y===4?choose([1,2,1,3,5,2],round):1
    const price=y===2?choose([8,5,9,6,7,4,6],round):choose([20,10,25,20,10,30],round)
    const bill=n*price,tender=(Math.floor(bill/10)+1)*10
    const off=choose([20,10,20,25,30,20],round)
    const cost=choose([40,60,80,50,100,120,75],round)
    const profitRate=choose([25,20,50,10,30,25,20],round)
    const profit=cost*profitRate/100
    return Object.freeze({y,round,n,b,e,cut,each,total,guests,den,part,price,bill,tender,off,
      cost,profitRate,profit,sale:cost+profit,stockB:b+2,stockE:e+leftEgg,plated})
  }
  function question(t,step,practice,cn){
    const L=(en,zh)=>cn?zh:en
    const {y,round,n,b,e,cut,total,guests,den,part,price,bill,tender,off,cost,sale,profit,profitRate}=t
    const money=L('dollars','元'),berries=L('berries','粒士多啤梨'),eggs=L('eggs','隻雞蛋'),slices=L('slices','件批')
    const D=x=>L('$'+x,x+' 元')
    const group=(n,amount)=>Array(n).fill(amount).join(' + ')
    const calc=(a,b,sign)=>({kind:'calc',a,b,sign})
    const parts=(a,den,part,knownParts=den)=>({kind:'parts',a,den,part,knownParts})
    const q=(title,prompt,ans,unit,hint,model,method,near=[])=>{
      if(!Number.isSafeInteger(ans)||ans<0)throw RangeError('A whole-number result is required')
      const candidates=[...new Set([ans,...near,ans+1,ans-1,ans+2].filter(k=>Number.isSafeInteger(k)&&k>=0))]
      const values=candidates.slice(0,3).sort((a,b)=>a-b)
      const rot=(round+step+y+2)%3
      const choices=values.slice(rot).concat(values.slice(0,rot))
      return Object.freeze({title,prompt,ans,unit,hint,model,method,choices})
    }
    const berryQuestion=()=>q(y===1?L('Count the berries','數一數士多啤梨'):L('Fill the basket','準備食材'),
      y===1?L(`Panda used 2 berries in each pie. How many berries went into ${n} pies?`,`每個批用了 2 粒士多啤梨。做 ${n} 個批共用了多少粒？`):L(`Each pie needs 2 berries. How many berries do ${n} pies need?`,`每個批要用 2 粒士多啤梨。做 ${n} 個批共要用多少粒士多啤梨？`),
      b,berries,L('There is a pair for each pie. Count in twos.','每個批用一對士多啤梨。試試兩粒、兩粒地數。'),
      {kind:'berry',n},(y<3?group(n,2):n+' × 2')+' = '+b+L(' berries',' 粒士多啤梨'),[b-1,b+2])
    const priceQuestion=()=>q(L('Write the bill','計算帳單'),
      L(`A pie costs $${price}. How much do ${n} pies cost altogether?`,`每個批售 ${price} 元。買 ${n} 個批共要付多少元？`),
      bill,money,L('Every pie has the same price. Add the price once for each pie.','每個批的售價相同。把每個批的價錢加起來。'),
      {kind:'cash',n,a:price},(y===2?group(n,price):n+' × '+price)+' = '+D(bill),[n+price,bill+price])
    if(y===1){
      if(step===0){
        if(practice){
          const available=t.stockE,remaining=available-n
          return q(L('Choose the eggs','取雞蛋'),
          L(`You have ${available} eggs. Use ${n} for the pies. How many eggs are left?`,`原有 ${available} 隻雞蛋，做批用去 ${n} 隻。還有多少隻雞蛋？`),
          remaining,eggs,L('Cross out one egg for each pie. Count the eggs you kept.','每做一個批便劃去一隻雞蛋。數數餘下的雞蛋。'),
          {kind:'egg',n:available,part:n},`${available} − ${n} = ${remaining}`+L(remaining===1?' egg left':' eggs left','，剩下 '+remaining+' 隻雞蛋'),[0,2])
        }
        const have=n===4?2:1
        return q(L('Choose the eggs','取雞蛋'),
          L(`You need ${n} eggs. Panda has put ${have} in the bowl. How many more go in?`,`要用 ${n} 隻雞蛋。熊貓已把 ${have} 隻放進碗裏。還要放入多少隻？`),
          n-have,eggs,L('The crossed-out eggs are in the bowl. Count the rest.','已劃去的雞蛋在碗裏。數數還要放入多少隻。'),
          {kind:'egg',n,part:have},`${n} − ${have} = ${n-have}`+L(' more',' 隻'))
      }
      if(step===1)return berryQuestion()
      const done=t.plated
      return q(L('Serve the table','把批送上桌'),
        L(`You baked ${n} pies. ${done===1?'One pie is':done+' pies are'} on the table. How many are still on the tray?`,`焗好 ${n} 個批，已送上 ${done} 個。盤上還有多少個批？`),
        n-done,L('pies','個批'),L('Cross out each pie that has reached the table. Count the others.','劃去已送上桌的批，數數還有多少個。'),
        {kind:'pie',n,part:done},`${n} − ${done} = ${n-done}`+L(' left to serve','，還要送上 '+(n-done)+' 個批'))
    }
    if(y===2){
      if(step===0)return berryQuestion()
      if(step===1)return priceQuestion()
      return q(L('Give change','找回款項'),
        L(`The bill is $${bill}. Otter pays $${tender}. How much change is due?`,`帳單總額為 ${bill} 元。水獺付了 ${tender} 元，應找回多少元？`),
        tender-bill,money,L(`Count up from $${bill} to $${tender}.`,`從 ${bill} 元數到 ${tender} 元。`),
        calc('$'+tender,'$'+bill,'−'),`${tender} − ${bill} = `+D(tender-bill),[bill,price])
    }
    if(y===3){
      if(step===0)return berryQuestion()
      if(step===1)return q(L('Cut the pies','把批切件'),
        L(`You baked ${n} pies. Cut each into ${cut} equal slices. How many slices are there in all?`,`焗好 ${n} 個批，每個平均切成 ${cut} 件。共有多少件？`),
        total,slices,L(`Count ${cut} slices for every pie. Try ${group(n,cut)}.`,`每個批切成 ${cut} 件。試算 ${group(n,cut)}。`),
        {kind:'cut',n,count:cut},`${n} × ${cut} = ${total}`+L(' slices',' 件'),[n+cut,total-n])
      return q(L('Share fairly','平均分配'),
        L(`Share ${total} slices equally among ${guests} guests. How many slices does each guest get?`,`將 ${total} 件批平均分給 ${guests} 位客人。每人可得多少件？`),
        total/guests,slices,L('Give one slice to each guest in turn. How many complete rounds can you make?','每一輪給每位客人一件。可以分多少輪？'),
        {kind:'share',n:guests,count:total},`${total} ÷ ${guests} = ${total/guests}`+L(' per guest','，每人 '+(total/guests)+' 件'),[n,guests])
    }
    if(y===4){
      if(step===0)return q(L('Split the berries','分配士多啤梨'),
        L(`You need ${b} berries. Use half for the filling and half on top. How many go into the filling?`,`要用 ${b} 粒士多啤梨，一半做餡料，一半放在批面。做餡料要用多少粒？`),
        b/2,berries,L('Make two equal groups. The gold part is for the filling.','平均分成兩份。金色部分是餡料。'),
        parts(b,2,1),`${b} ÷ 2 = ${n}`+L(' berries',' 粒士多啤梨'))
      if(step===1)return q(L('Slice each pie','把批切件'),
        L(`One slice is 1/${cut} of a pie. How many of these slices make ${n} whole pies?`,`每件是 1 個批的 1/${cut}。${n} 個完整的批可切成多少件？`),
        total,slices,L(`One whole pie makes ${cut} equal slices. Count the same number for each pie.`,`每個批可切成 ${cut} 等份。每個批的件數相同。`),
        {kind:'cut',n,count:cut},`${n} × ${cut} = ${total}`+L(' slices',' 件'))
      return q(L('Fill the blue plate','把批放到藍碟上'),
        L(`Put ${part}/${den} of the ${total} slices on a blue plate. How many slices go on that plate?`,`把 ${total} 件批的 ${part}/${den} 放到藍碟上。藍碟上有多少件批？`),
        total/den*part,slices,L(`Make ${den} equal groups. Count the slices in the ${part===1?'gold group':part+' gold groups'}.`,`先平均分成 ${den} 份，再數數金色的 ${part} 份有多少件。`),
        parts(total,den,part),`${total} ÷ ${den}`+(part===1?'':' × '+part)+' = '+total/den*part+L(' slices',' 件'))
    }

    if(y===5){
      if(step===0)return q(L('Count the eggs','計算雞蛋數量'),
        L(`You need ${3*n} items for this order. One third are eggs and the rest are berries. How many eggs do you need?`,`這張訂單要用 ${3*n} 件食材，其中三分之一是雞蛋，其餘是士多啤梨。要用多少隻雞蛋？`),
        n,eggs,L('Divide the total into three equal parts. The gold part represents eggs.','把總數平均分成三份，金色的一份代表雞蛋。'),
        parts(3*n,3,1),`${3*n} ÷ 3 = ${n}`+L(' eggs',' 隻雞蛋'))
      if(step===1)return priceQuestion()
      const net=bill*(100-off)/100,scale=off===25?4:off===20?5:10
      return q(L('Apply a discount','計算折後價'),
        L(`The pies cost $${bill} before a ${off}% discount. How much does Otter pay?`,`這些批原價共 ${bill} 元，現在減價 ${off}%。水獺要付多少元？`),
        net,money,L(`Gold shows the discount. Otter pays the remaining ${100-off}%.`,`金色部分是減去的金額。水獺要付原價的 ${100-off}%。`),
        parts('$'+bill,scale,off*scale/100),`${bill} × ${100-off}% = `+D(net))
    }
    if(step===0)return q(L('Pack in the right ratio','按比例配料'),
      L(`The ratio of berries to eggs is 2 to 1. If you pack ${3*n} items in all, how many are berries?`,`士多啤梨與雞蛋的數量比是 2 比 1。共有 ${3*n} 件食材，當中有多少粒士多啤梨？`),
      b,berries,L('There are three equal parts. Two are berries. Work out one part first.','總共有三份，士多啤梨佔兩份。先算出每份的數量。'),
      {kind:'ratio',n:3,part:2,a:L('Berries','士多啤梨'),b:L('Eggs','雞蛋')},`${3*n} ÷ (2 + 1) × 2 = ${b}`+L(' berries',' 粒士多啤梨'))
    if(step===1)return q(L('Cost the batch','計算整批成本'),
      L(`Ingredients cost $${cost*.8}. This is 80% of the total cost of baking all ${n} pies. What is the total cost?`,`食材費是 ${cost*.8} 元，佔製作這 ${n} 個批的總成本的 80%。總成本是多少元？`),
      cost,money,L('The gold parts together are 80%. Find one fifth, then find five fifths.','金色的四份合共佔 80%。先求五分之一，再求五份的總數。'),
      parts(L('4 parts = $'+cost*.8,'4 份共 '+cost*.8+' 元'),5,4,4),`${cost*.8} ÷ 0.8 = `+D(cost))
    return q(L('Find the profit rate','求盈利百分率'),
      L(`The batch costs $${cost} to make and sells for $${sale}. What is the profit as a percentage of cost?`,`製作這批食物的成本是 ${cost} 元，售價共 ${sale} 元。盈利佔成本的百分之幾？`),
      profitRate,'%',L(`Find the profit first. Divide it by the cost of $${cost}, then express the result as a percentage.`,`先求盈利，再除以成本 ${cost} 元，化成百分數。`),
      calc('$'+sale,'$'+cost,'−'),`(${sale} − ${cost}) ÷ ${cost} × 100% = ${profitRate}%`)
  }
  return Object.freeze({ticket,question})
})()
