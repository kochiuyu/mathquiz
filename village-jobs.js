// Lantern Night. Each stop is replayable using a saved, language-independent seed.
// The answer is numeric. A formatter gives pupils a clock, units or HK dollars when helpful.
window.VillageJobs=window.VillageCoach&&(()=>{
  'use strict'
  const {teal,ink,gold,red,blue,text,icon,band,row,parts,bracket,cross,rnd}=VillageCoach
  const ids=['honey','apple','market','harbour','school','oak']
  const colors=['#ffbf3d','#f98662','#a6d76f','#79d7ef','#f5a2c3','#bfadff']
  const titles=[
    ['Fill the jars','裝滿蜜糖罐'],['Pack the apples','分裝蘋果'],['Shop for the feast','到市集購物'],
    ['Meet the ferry','迎接渡輪'],['Crack the code','破解密碼'],['Set the table','佈置餐桌']
  ]
  const rewards=[['Honey for the tea','蜜糖茶'],['Fruit baskets','水果籃'],['Fresh buns','新鮮麵包'],['A boat of guests','乘船來的客人'],['A star lantern','星星花燈'],['A picnic table','野餐桌']]
  const word=(i)=>titles[i][+zh],prize=(i)=>rewards[i][+zh]
  function job(i,y,ask,ans,misses,tips,solution,draw,meta={}){
    const label=meta.label||(n=>String(n))
    ans=rnd(ans)
    const errors=misses.filter(([v])=>Number.isFinite(v)&&v>=0&&rnd(v)!==ans)
    function correct(pick,phase){
      const detail=errors.find(a=>rnd(a[0])===pick)?.[1]
      return detail||label(pick)+(pick<ans?T(' is too little. ',' 太少了。'):T(' is too much. ',' 太多了。'))+tips[Math.max(0,phase-1)]
    }
    return {code:'lantern-'+ids[i]+'-p'+y,ask,ans,wrong:errors.map(a=>rnd(a[0])),tips,solution,draw,correct,label,
      kind:['honey','garden','honey','library','library','garden'][i],...meta}
  }
  function caption(value,x,y,width=276){
    band(x-width/2,y-13,width,26,'#fffbed','#93704a',10)
    text(value,x,y,17,ink,width-8)
  }
  function jar(x,y,k,fill=.5,scoops=0){
    at(x,y,k,()=>{
      oval(0,24,23,4,'#623a2428')
      rect(-19,-21,38,45,8,'#f7ffff','#5c4844',1.8)
      if(fill>0)rect(-16,20-35*fill,32,35*fill,5,grad(20-35*fill,35*fill,'#ffe778','#ffae24','#ef8319'),'#af5b0c',1.1)
      line(-13,-12,-13,9,'#ffffffbc',3)
      for(let j=1;j<scoops;j++)line(-3,20-j*35/scoops,17,20-j*35/scoops,'#96531f',1.5)
      rect(-19,-26,38,8,3,grad(-26,8,'#fa795a','#b73d2f'),'#6c3828',1.6)
      for(let u=-13;u<=13;u+=7)line(u,-24,u,-20,'#ffbd8c',2.5)
    })
  }
  function coins(x,y,n,k=1){
    at(x,y,k,()=>{
      oval(0,2,16,16,'#c87525',ink,1.6);oval(0,0,16,16,'#ffd66c',ink,1.6)
      oval(0,0,12.6,12.6,'#ffdf81','#c4831b',1.6)
      text(n,0,.5,n>9?15:19,'#7d3f0e',22,900)
    })
  }
  function bun(){
    oval(1,11,16,4,'#5b391d3a')
    path('M-16 6 Q-17 -12 -2 -13 Q13 -15 16 3 Q18 14 0 13 Q-15 13 -16 6Z',grad(-13,26,'#ffeebe','#f3a449','#bc5a20'),'#692f1f',1.7)
    path('M-9 1Q-8 -6 -2 -8M-1 3Q1 -6 6 -6',null,'#fff5ca',2.2)
  }
  function boat(){
    path('M-21 2H22L14 12H-12Z','#ed7251','#503d42',1.8)
    rect(-13,-10,25,12,2,'#fff7c4','#594052',1.45)
    for(let x of [-8,0,8])oval(x,-4,2.7,2.7,'#296980')
    rect(-16,-13,31,4,2,'#236d74',ink,1.2)
    path('M-4 -14V-21L7 -18L-4 -15','#ffbc28',ink,1.3)
    line(-12,6,13,6,'#ffd18a',1.5)
    path('M-22 15q5 -4 10 0t10 0t10 0t10 0',null,'#1386aa',2.2)
  }
  function lantern(x,y,k,color,lit,mark=''){
    at(x,y,k,()=>{
      if(lit){
        const glow=g.createRadialGradient(0,0,2,0,0,29)
        glow.addColorStop(0,'#ffea7ea6');glow.addColorStop(1,'#fff68a00')
        oval(0,0,29,29,glow)
      }
      const edge=lit?'#713e2d':'#546778'
      line(0,-21,0,21,edge,2)
      oval(0,0,17,16,lit?grad(-16,31,'#fff9b5',color,color):'#c1ced1',edge,1.7)
      oval(0,0,10.5,16,null,lit?'#a647264d':'#6d7d8c7a',1.5)
      for(let v of [-16,13])rect(-9,v,18,4,2,lit?'#983e32':'#546c7d',edge,1.4)
      path('M0 17L-3 24H3Z',lit?'#e35735':'#546c7d',edge,1)
      if(mark)text(mark,0,0,17,ink,24)
      else if(lit)star(0,0,8,'#fff9dc')
    })
  }

  function honey(y,r){
    if(y===1){
      const a=r(4,6),b=r(1,a-2),ans=a-b
      return job(0,y,T('One jar has '+a+' spoons of honey. The other has '+b+'. How many more spoons will make them equal?','一罐有 '+a+' 匙蜜糖，另一罐有 '+b+' 匙。要再加多少匙才一樣多？'),ans,
        [[a,T('That would fill an empty jar. The second jar already has '+b+'.','這是空罐要加的量。第二罐已有 '+b+' 匙。')],
         [a+b,T('You counted both jars. Count only the gap in the second jar.','你數了兩罐的總量。只數第二罐還差的部分。')]],
        [T('One mark is one spoon. Look at the space above the honey.','每格有一匙。看看蜜糖上面的空格。'),T('Count on from '+b+' to '+a+'. How many steps?','從 '+b+' 數到 '+a+'，要數多少步？')],
        [a+' − '+b+' = '+ans+T(' more spoons',' 匙（再加）'),b+' + '+ans+' = '+a],
        step=>{
          jar(83,51,1.33,1,a);jar(239,51,1.33,step===3?1:b/a,a)
          text(a,83,105,20,ink)
          text(b+' + '+(step===3?ans:'?'),239,105,20,ink)
          if(step){
            const gap=46.55/a
            for(let k=0;k<ans;k++){
              const h=77.6-(b+k+.5)*gap
              if(step===2){
                const cy=51+(ans-1-2*k)*10
                line(197,cy,226,h,teal,1.5)
                oval(187,cy,9.3,9.3,'#effffd',teal,1.4)
                text(k+1,187,cy,15,teal,17)
              }
              rect(227,h-gap*.4,33,gap*.8,2,step===3?'#d4f3ab':'#e1f4ef',teal,1.1)
            }
            text(step===3?'=':'?',149,53,27,teal)
          }
        },{kit:{a,b}})
    }
    const n=y===2?r(2,5):r(y===4?4:3,5),each=y===2?r(3,8):y===3?r(12,24):y===4?r(3,8)*100:y===5?r(12,38)/10:r(5,15)*20
    const usable=rnd(n*each),unit=y<=2?T(' spoons',' 匙'):y===5?' L':' mL'
    const extra=y===3?r(2,5)*n:y===6?usable/4:0,total=rnd(usable+extra)
    const whole=y===4?Math.floor(total/1000):0,part=y===4?total%1000:total
    const desc=y===4?(whole?whole+' L ':'')+(part?part+' mL':''):total+unit
    const act=extra?T('Share the rest equally among '+n+' jars. How many mL in each?',
      '把餘下的蜜糖平均分入 '+n+' 罐，每罐有多少 mL？'):T('Fill '+n+' jars equally. How many '+(y===2?'spoons':y===5?'litres':'mL')+' per jar?','平均分入 '+n+' 罐，每罐有多少'+(y===2?'匙':unit)+'？')
    const stem=[
      '', '', T('There are '+total+' spoons of honey. ','共有 '+total+' 匙蜜糖。'),
      T('From '+total+' mL of honey, save '+extra+' mL for tea. ','共有 '+total+' mL 蜜糖，預留 '+extra+' mL 泡茶。'),
      T('Share '+desc.trim()+' of honey. ','共有 '+desc.trim()+' 蜜糖。'),T('Share '+total+' L of honey. ','共有 '+total+' L 蜜糖。'),
      T('Keep 20% of '+total+' mL of honey for tea. ','共有 '+total+' mL 蜜糖，預留 20% 泡茶。')][y]
    const first=[
      '', '', T('Give each jar one spoon at a time.','每次給每罐加一匙。'),
      T('Set the tea portion aside before sharing.','先扣除用來泡茶的蜜糖。'),
      T('1 L is 1,000 mL. Use one unit before sharing.','1 L 是 1,000 mL。先統一單位才分。'),
      T('Write the litres in tenths, then share equally.','把容量化成十分之一升，再平均分。'),
      T('Keep 20%. The jars get the remaining 80%.','留起 20%，用餘下的 80% 裝罐。')][y]
    const convert=y===4?whole+' × 1,000 + '+part+' = '+total+' mL':y===3?total+' − '+extra+' = '+usable+' mL':y===6?total+' × 80% = '+usable+' mL':y===5?rnd(total*10)+' ÷ '+n+' = '+rnd(each*10)+T(' tenths',' 個 0.1 L'):''
    const errors=[[usable,T('That fills all '+n+' jars. We need the amount for one.','這是 '+n+' 罐的總量。只需計算一罐。')],
      [y===2?total-n:y===5?each*10:y===4?each/10:total/n,
        y===5?T('That counts tenths of a litre. Convert back to litres.','你算出有多少個 0.1 L。要換回升。'):y===4?T('Check the unit. There are 1,000 mL in each litre.','留意單位，1 L 等於 1,000 mL。'):extra?T('You shared everything. Some honey must stay for tea.','你分了全部蜜糖。記得留起泡茶的部分。'):T('Each jar has only one spoon so far. Keep sharing.','每罐才分到一匙。繼續平均分。')]]
    return job(0,y,stem+act,each,errors,
      [first,T('The jars share '+usable+unit+'. What times '+n+' gives '+usable+'?','把 '+usable+unit+' 平均分，多少乘 '+n+' 等於 '+usable+'？')],
      [convert,usable+' ÷ '+n+' = '+each+unit].filter(Boolean),
      (step,wrong)=>{
        const show=step>=2
        const totalLabel=show?usable+unit:y===6?total+' mL × '+(step?'80%':'(100% − 20%)'):desc.trim()+(extra?' − '+extra+unit:'')
        bracket(17,32,311,totalLabel,-1)
        for(let j=0;j<n;j++){
          const x=17+294/n*(j+.5)
          jar(x,63,1,step===3?1:step ? .58 : 0)
          text(step===3?each:'?',x,106,19,teal)
        }
      },{kit:{n,extra,total,unit},step:y===5 ? .1 : 1})
  }

  function crate(x,y,w,h){
    rect(x-1,y+3,w+2,h,4,'#4740213b')
    rect(x+2,y-5,w-4,h+5,7,'#826441',ink,1.6)
    for(let i=0;i<2;i++)rect(x,y+i*h/2,w,h/2,3,grad(y+i*h/2,h/2,'#fed285','#da843a'),'#80532a',1.4)
    for(let i of [x+6,x+w-12]){
      rect(i,y-1,6,h+2,2,'#faba60','#6d4727',1.1)
      for(let q of [y+4,y+h-4])oval(i+3,q,1.3,1.3,'#733d23')
    }
  }
  function apples(y,r){
    if(y===1){
      const a=r(6,9),b=r(2,a-2),ans=a-b
      return job(1,y,T('There are '+a+' guests and '+b+' apples. Each guest needs one apple. How many more must we pick?','有 '+a+' 位客人和 '+b+' 個蘋果。每人要一個，還要再摘多少個？'),ans,
        [[a,T('Each guest needs one, but '+b+' are ready. Count only the empty plates.','每人要一個，但已有 '+b+' 個了。只數空碟。')],[a+b,T('Match one apple to each plate instead of adding them together.','每碟配一個蘋果，不用把兩個數相加。')]],
        [T('Each plate is for one guest. Find the empty plates.','每位客人有一隻碟。找出所有空碟。'),T('Count the plates marked with a dot.','數數有圓點的碟。')],
        [a+' − '+b+' = '+ans+T(' more apples',' 個蘋果（還欠）')],
        step=>{
          const dx=298/a
          text(a+T(' guests',' 位客人'),164,20,18)
          for(let j=0;j<a;j++){
            const x=15+dx*(j+.5)
            oval(x,66,dx*.46,12,'#fffef9','#245d61',1.4)
            oval(x,65,dx*.36,8,'#e1f1f1','#89acac',1)
            if(j<b||step===3)icon('apple',x,54,Math.min(1.1,dx/34))
            else if(step===2)oval(x,65,4,4,red)
          }
          if(step)bracket(15+dx*b,84,313,step===3?ans:'?',1,teal,20)
          else text(b+T(' apples',' 個蘋果'),164,102,18)
        },{kit:{a,b}})
    }
    if(y<=4){
      const n=y===2?r(2,4):y===3?r(3,6):r(4,7),each=y===2?r(3,7):y===3?r(8,14):r(13,24)
      const left=y===3?r(1,n-1):0
      const saved=y===4?r(2,5)*n:0,total=n*each+left+saved
      let ask,tips,errors,solution
      const ans=y===3?left:each
      if(y===2){
        ask=T('Share '+total+' apples equally among '+n+' baskets. How many go in each basket?','把 '+total+' 個蘋果平均放入 '+n+' 個籃，每籃有多少個？')
        tips=[T('Put one apple in each basket. Repeat until none are left.','每籃放一個蘋果。重複直至分完。'),T('What number times '+n+' makes '+total+'?','哪個數乘 '+n+' 等於 '+total+'？')]
        errors=[[n,T('That counts baskets. Find the apples in just one.','這是籃子數。只求一籃有多少個蘋果。')],[total-n,T('That is what stays after one round. Keep sharing equally.','這是分了一輪後餘下的數目。繼續平均分。')]]
        solution=[total+' ÷ '+n+' = '+ans+T(' apples each',' 個（每籃）'),n+' × '+ans+' = '+total]
      }else if(y===3){
        ask=T('Pack '+total+' apples, '+n+' per basket. Fill as many baskets as possible. How many apples are left loose?','有 '+total+' 個蘋果，每籃裝 '+n+' 個。盡量裝滿後，還剩多少個蘋果？')
        tips=[T('We want loose apples. Find the last full basket first.','要求未入籃的蘋果。先求最多能裝滿多少籃。'),T(each+' baskets hold '+each*n+' apples. Subtract this from '+total+'.',each+' 籃有 '+each*n+' 個。從 '+total+' 減去已裝好的數量。')]
        errors=[[each,T('That counts full baskets. Use the remainder for loose apples.','這是滿籃數，餘數才是剩下的蘋果數。')],[n,T('That would fill one more basket. The remainder must be smaller than '+n+'.','這些可再裝滿一籃。餘數必須小於 '+n+'。')]]
        solution=[total+' ÷ '+n+' = '+each+T(' remainder ',' 餘 ')+left,total+' − '+(n*each)+' = '+left+T(left===1?' loose apple':' loose apples',' 個（剩下）')]
      }else{
        ask=T('From '+total+' apples, keep '+saved+' for pies. Share the rest equally among '+n+' baskets. How many per basket?','共有 '+total+' 個蘋果，留起 '+saved+' 個做蘋果批。餘下平均放入 '+n+' 個籃，每籃有多少個？')
        tips=[T('Set the pie apples aside before packing.','先扣除做蘋果批的數量。'),T('Share '+n*each+' apples equally among '+n+' baskets.','把 '+n*each+' 個蘋果平均分到 '+n+' 個籃。')]
        errors=[[total/n,T('That includes the apples for pies. Take them out first.','你把做蘋果批的蘋果也放進籃了。先扣除這些蘋果。')],[n*each,T('That is the amount for all baskets together.','這是所有籃子的總數，還要平均分。')]]
        solution=[total+' − '+saved+' = '+n*each,n*each+' ÷ '+n+' = '+each+T(' per basket',' 個（每籃）')]
      }

      return job(1,y,ask,ans,errors,tips,solution,step=>{
        if(y===3){
          icon('apple',51,15,.7);text('× '+total,104,16,20)
          text(n+T(' in each',' 個一籃'),228,16,18)
          crate(23,59,173,28)
          row('apple',n,29,190,44,.81)
          text('× '+(step>=2?each:'?'),109,74,19)
          text('+',212,73,20)
          if(step===3)row('apple',left,225,308,71,.8)
          else text('?',267,71,26,teal)
          text((step>=2?each*n:'?')+' + '+(step===3?left:'?')+' = '+total,164,107,18)
        }else{
          const width=296/n
          bracket(16,29,312,step>=2||!saved?n*each:total+' − '+saved,-1)
          for(let j=0;j<n;j++){
            const x=16+(j+.5)*width
            crate(x-width*.46,57,width*.92,30)
            icon('apple',x,45,.73)
            rect(x-14,61,28,22,4,'#fff3ce','#764a31',1)
            text(step===3?each:'?',x,72,17)
          }
          text((step>=2?each*n:(saved?'?':total))+' ÷ '+n+' = '+(step===3?each:'?'),164,105,18,teal)
        }
      },{kit:{n,total,saved}})
    }
    const denom=y===5?r(3,6):[4,5][r(0,1)],take=y===5?r(1,denom-1):1,per=r(3,11)
    const total=per*denom,given=take*per,rest=total-given,pct=100/denom
    const back=y===6,ans=back?total:rest
    const ask=back?T('After giving away '+pct+'% of the apples, we have '+rest+' left. How many did we start with?', '送出 '+pct+'% 的蘋果後，還有 '+rest+' 個。原來有多少個蘋果？'):
      T('There are '+total+' apples. Use '+take+'/'+denom+' of them for juice. How many are left for the baskets?', '共有 '+total+' 個蘋果，取其中的 '+take+'/'+denom+' 榨汁。還有多少個可以放入籃？')
    const errors=back?
      [[rest,T('That is what is left. The original amount included the gift.','這是剩下的數目，還要加回送出的蘋果。')],[given,T('That is one part. Find the total for all '+denom+' parts.','這只是一份。要求全部 '+denom+' 份的總數。')]]:
      [[given,T('That is for juice. Count the parts that go in the baskets.','這是榨汁用的。數一數餘下放入籃的部分。')],[total,T('Set aside the parts used for juice first.','先扣除用來榨汁的部分。')],[per,T('That is one part. Count all the parts for the baskets.','這只是一份。數數放入籃的共有多少份。')]]
    const tips=back?
      [T('The '+rest+' apples make '+(100-pct)+'% of the original total.','餘下的 '+rest+' 個蘋果佔原來的 '+(100-pct)+'%。'),T('Divide '+rest+' by '+(denom-take)+' to find one part. Count all '+denom+' parts.','把 '+rest+' 除以 '+(denom-take)+' 求出一份。再求 '+denom+' 份。')]:
      [T('The gold parts are for juice. Count the green parts.','金色部分用來榨汁。數數綠色的部分。'),T('Each part holds '+per+' apples. Keep '+(denom-take)+' parts.','每份有 '+per+' 個蘋果。保留 '+(denom-take)+' 份。')]
    return job(1,y,ask,ans,errors,tips,
      [back?rest+' ÷ '+(denom-take)+' = '+per:total+' ÷ '+denom+' = '+per,per+' × '+(back?denom:denom-take)+' = '+ans+T(' apples',' 個蘋果')],
      step=>{
        const edge=15+298*take/denom
        bracket(15,31,313,back&&step<3?T('Start?','原有多少？'):total+T(' apples',' 個蘋果'),-1)
        parts(denom,j=>j<take?'#ffce65':'#9ee5b6',15,38,298,45,(j,x,h)=>{
          if(step>=2)text(per,x,h,20)
          else if(back&&step)text(pct+'%',x,h,17)
          else icon('apple',x,h,.85)
        })
        bracket(15,89,edge,back?pct+'%':take+'/'+denom,1,red)
        bracket(edge,89,313,back||step===3?rest:'?',1,teal)
      },{kit:{denom,take,total,rest}})
  }

  const money=n=>'$'+(Number.isInteger(n)?String(n):n.toFixed(2))
  function market(y,r){
    const count=[1,1,1,r(3,6),r(5,8),r(3,6),5][y]
    const price=[1,r(2,7),r(6,12),r(4,7),r(6,9),r(23,36)/5,r(7,12)][y]
    const fruit=y===2?r(4,7):y===3?r(3,6):0
    const reduction=y===4?r(4,9):y===6?price:0
    const tag=rnd(count*price),cost=rnd(tag+fruit-reduction)
    const paid=y===1?10:y===2?20:cost<20?20:cost<=47?50:100
    const ans=rnd(paid-cost)
    const describe=[
      '',T('A bun costs '+money(price)+'. Pay $10. How much change?','麵包售 '+money(price)+'。付 $10，找回多少錢？'),
      T('One bun costs '+money(price)+' and an apple costs '+money(fruit)+'. Pay $20 for both. How much change?','買 '+money(price)+' 的麵包和 '+money(fruit)+' 的蘋果。付 $20，找回多少錢？'),
      T('Buy '+count+' buns at '+money(price)+' each and an apple for '+money(fruit)+'. Pay '+money(paid)+'. How much change?','買 '+count+' 個麵包，每個 '+money(price)+'，再買一個 '+money(fruit)+' 的蘋果。付 '+money(paid)+'，找回多少錢？'),
      T('Buy '+count+' buns at '+money(price)+' each. Use one '+money(reduction)+' coupon. Pay '+money(paid)+'. How much change?','買 '+count+' 個麵包，每個 '+money(price)+'。用一張 '+money(reduction)+' 現金券，再付 '+money(paid)+'，找回多少錢？'),
      T('Buy '+count+' buns at '+money(price)+' each. Pay '+money(paid)+'. How much change?','買 '+count+' 個麵包，每個 '+money(price)+'。付 '+money(paid)+'，找回多少錢？'),
      T('All buns are 20% off. Buy '+count+' at a regular price of '+money(price)+' each. Pay '+money(paid)+'. How much change?','所有麵包八折。買 '+count+' 個，原價每個 '+money(price)+'。付 '+money(paid)+'，找回多少錢？')
    ]
    let tips=[T('What do all the buns cost together?','先求所有麵包的總價。'),
      T('Subtract '+money(cost)+' from '+money(paid)+'. The rest is your change.','從 '+money(paid)+' 減去 '+money(cost)+'，餘下的就是找續。')]
    if(y===1)tips[0]=T('Each coin below is $1. Cross out the price of the bun.','下面每個硬幣值 $1。劃去買麵包用的錢。')
    if(fruit)tips[0]=T('Add the apple to the cost of the buns before finding the change.','先算麵包的總價，加上蘋果的價錢，才找續。')
    if(reduction)tips[0]=y===4?T('The coupon reduces your bill just once.','只可從總價扣減一次現金券的面值。'):T('20% off means paying 80% of the full price.','減價 20% 即付原價的 80%。')
    const errors=[[cost,T('That is what you spent. Find what comes back to you.','這是用了的錢。要求找回的錢。')]]
    if(fruit)errors.push([paid-tag,T('The fruit is missing from the bill. Include the apple.','漏算了水果。加上蘋果的價錢。')])
    if(reduction)errors.push([paid-tag,y===4?T('The coupon reduces the bill. You should get more change.','現金券可扣減費用，你會有更多找續。'):T('That uses the full price. Apply the discount first.','這是按原價計算的。先計算折後價。')])
    errors.push(y===1?[paid+cost,T('Your change is less than what you paid. Take away the cost.','找回的錢比付出的少。減去麵包的價錢。')]:[paid-price,T('That pays for one bun only. Include everything in the order.','這只買了一個麵包。算清楚整張訂單。')])
    if(y===5)errors.push([paid-Math.floor(price)*count,T('Keep the cents when multiplying the price.','乘價錢時要把角也計算在內。')])
    const solution=[]
    if(count>1)solution.push(money(price)+' × '+count+' = '+money(tag))
    if(fruit)solution.push(money(tag)+' + '+money(fruit)+' = '+money(cost))
    if(reduction)solution.push(money(tag)+(y===6?' × 80%':' − '+money(reduction))+' = '+money(cost))
    solution.push(money(paid)+' − '+money(cost)+' = '+money(ans))
    return job(2,y,describe[y],ans,errors,tips,solution,step=>{
      if(y===1){
        icon(bun,61,27,1.12);text(money(price),104,27,21)
        text(T('Pay $10','付 $10'),221,27,20,teal)
        for(let j=0;j<10;j++){
          const x=29+j*30
          coins(x,65,1,.83)
          if(step&&j<price)cross(x,65,9)
        }
        if(step)bracket(14+price*30,88,314,step===3?money(ans):T('Change?','找續？'),1,teal)
        else text('$10 − '+money(price)+' = ?',164,104,20)
        return
      }
      const prop=!!(fruit||reduction),width=prop?186:302
      band(13,8,width,72,'#fff9d6','#98522c')
      row(bun,count,19,width+7,31,1.2)
      text(money(price)+(count>1?' × '+count:''),width/2+13,62,18)
      if(prop){
        band(205,8,110,72,fruit?'#f2ffdc':'#fff1ec',fruit?'#466d31':'#c45233')
        if(fruit)icon('apple',259,30,1.15)
        else text(y===6?T('Sale','折扣'):T('Coupon','現金券'),260,30,17,red,100)
        text(fruit?'+ '+money(fruit):y===6?'−20%':'− '+money(reduction),260,62,19,fruit?teal:red)
      }
      if(step===0)text(T('Pay ','付 ')+money(paid)+'   →   '+T('Change?','找續？'),164,102,19)
      else if(step===1&&prop)text(money(tag)+(fruit?' + '+money(fruit):y===6?' × 80%':' − '+money(reduction))+' = ?',164,102,19,teal)
      else text(money(paid)+' − '+money(cost)+' = '+(step===3?money(ans):'?'),164,102,20,teal)
    },{kit:{count,price,fruit,reduction,paid},label:money,step:y===5 ? .2 : 1})
  }

  function clockLabel(n){
    const h=Math.floor(n/60),m=n%60
    return (h%12||12)+':'+String(m).padStart(2,'0')
  }
  function clock(x,y,minute,rad=30){
    const mid=TAU*(minute/60),small=mid/12
    oval(x,y+3,rad,rad,'#0f435035')
    oval(x,y,rad,rad,'#fffdf0',ink,2.3)
    const pt=(a,r)=>[x+Math.sin(a)*r,y-Math.cos(a)*r]
    for(let i=0;i<12;i++){
      const a=i*TAU/12
      if(i%3===0)text(i||12,...pt(a,rad*.75),12,blue,17,800)
      else line(...pt(a,rad-4),...pt(a,rad-1.5),teal,1.4)
    }
    line(x,y,...pt(small,rad*.45),ink,4)
    line(x,y,...pt(mid,rad*.69),red,2.5)
    oval(x,y,3,3,'#fabd35',ink,1.3)
  }
  function harbour(y,r){
    if(y<=4){
      const start=y===1?60*r(6,9):y===2?60*r(6,9)+r(0,1)*30:60*r(6,8)+5*r(7,10)
      const till=60-start%60,leg=y===1?60*r(1,2):y===2?30:5*r(6,10)
      const wait=y===4?5*r(2,4):0
      const delta=leg+wait,arrival=start+delta,ans=y===4?delta:arrival
      const display=mins=>y===1?mins/60+T(mins===60?' hour':' hours',' 小時'):mins+T(' min',' 分鐘')
      const ask=y===4?T('The ferry leaves at '+clockLabel(start)+' and arrives at '+clockLabel(arrival)+' this morning. How many minutes is the trip, including the stop?', '渡輪上午 '+clockLabel(start)+' 開出，上午 '+clockLabel(arrival)+' 到達。連停站在內，全程多少分鐘？'):
        T('The ferry leaves at '+clockLabel(start)+' this morning. The trip takes '+display(leg)+'. When will it arrive?', '渡輪上午 '+clockLabel(start)+' 開出，航程需時 '+display(leg)+'。何時到達？')
      let tips,errors,solution
      if(y<=2){
        tips=y===1?[T('The short hand points to the hour. Move it forwards.','短針指着小時。向前移動短針。'),T('Count '+display(leg)+' after '+clockLabel(start)+'.','從 '+clockLabel(start)+' 向前數 '+display(leg)+'。')]:
          [T('30 minutes is half a turn of the long hand.','30 分鐘即長針行半圈。'),T(start%60?'Move the minute hand from 6 to 12. The hour changes too.':'Move the minute hand from 12 to 6. The hour stays the same.',start%60?'分針從 6 走到 12，小時也要改變。':'分針從 12 走到 6，小時不變。')]
        errors=[[start,T('That is the sailing time. Add the trip time.','這是開船時間。加上航程需時。')],[start+(y===1?(leg===60?120:60):60),y===1?T('Count one hour for each step of the short hand.','短針每走一大格就是一小時。'):T('One whole hour is 60 minutes. We only need half of it.','一小時有 60 分鐘。我們只需要一半。')]]
        solution=[clockLabel(start)+' + '+display(leg)+' = '+clockLabel(arrival)]
      }else{
        const pivot=start+till
        tips=[T('Count up to '+clockLabel(pivot)+' first.','先數到 '+clockLabel(pivot)+'。'),
          y===4?T('Add the minutes on both sides of '+clockLabel(pivot)+'.','把 '+clockLabel(pivot)+' 前後的分鐘數相加。'):T('Count '+till+' min to the hour. Add '+(leg-till)+' min to '+clockLabel(pivot)+'.','已過了 '+till+' 分鐘。從 '+clockLabel(pivot)+' 再加餘下的 '+(leg-till)+' 分鐘。')]
        errors=y===4?
          [[delta-till,T('Include the minutes before the hour too.','漏算了整點前的一段。兩段都要計算。')],[delta+40,T('An hour is 60 minutes. Split the trip at the hour.','一小時有 60 分鐘。在整點把航程分成兩段。')]]:
          [[pivot+leg,T('You counted the whole trip after the hour. Part of it has already passed.','你從整點才開始計算全程，但之前已過了一段時間。')],[arrival-60,T('The minute hand crossed 12. Move the hour forward too.','分針已越過 12，別忘了小時也要進一。')]]
        solution=y===4?
          [clockLabel(start)+' → '+clockLabel(pivot)+' → '+clockLabel(arrival),till+' + '+(delta-till)+' = '+display(delta)]:
          [clockLabel(start)+' + '+display(till)+' = '+clockLabel(pivot),clockLabel(pivot)+' + '+display(leg-till)+' = '+clockLabel(arrival)]
      }
      return job(3,y,ask,ans,errors,tips,solution,step=>{
        if(y<=2){
          clock(53,47,start,36)
          text(clockLabel(start),53,103,19)
          line(104,60,223,60,blue,2.5)
          path('M211 53L223 60L211 67',null,blue,2.5)
          icon(boat,step?187:133,37,.98)
          text('+ '+display(leg),164,91,17,teal,116)
          if(step===3)clock(275,47,arrival,36)
          else{
            oval(275,47,36,36,'#ffffffaa',teal,2)
            if(step){
              const startAngle=TAU*(start%720/720)
              const end=y===1?startAngle+TAU*leg/720:TAU*((start+30)%60)/60
              const a=y===1?startAngle:TAU*((start%60)/60)
              g.beginPath();g.arc(275,47,27,a-TAU/4,end-TAU/4)
              g.strokeStyle=red;g.lineWidth=4;g.stroke()
              oval(275+27*Math.sin(a),47-27*Math.cos(a),3.5,3.5,ink)
            }
            text('?',275,48,22)
          }
          text(step===3?clockLabel(arrival):T('Arrive','到達'),275,103,18,teal)
        }else{
          const p=37+254*till/delta
          line(37,60,291,60,'#9ccada',9)
          if(step)line(37,60,p,60,teal,9)
          for(let x of [37,291])oval(x,60,7,7,'#fff9e4',ink,2)
          if(step)oval(p,60,6,6,gold,ink,1.8)
          text(clockLabel(start),37,87,17)
          text(y===4||step===3?clockLabel(arrival):'?',291,87,17)
          if(step){
            text(clockLabel(start+till),p,108,17,teal)
            text('+'+(step>=2?till:'?'),(37+p)/2,37,18,teal)
            text('+'+(step>=2?delta-till:'?'),(291+p)/2,37,18,blue)
          }else icon(boat,119,32,1)
          if(!step||step===3)text(y===4&&step!==3?T('Trip time?','需時？'):display(delta),step===3?164:226,15,16)
        }
      },{kit:{start,leg,wait},label:y===4?String:clockLabel})
    }
    const fast=y===6,rate=6*r(3,7),units=r(2,5),mins=units*10
    const a=r(13,45)/10,b=r(11,38)/10
    const ans=fast?rate/6*units:rnd(a+b)
    const ask=fast?
      T('The ferry travels at '+rate+' km/h for '+mins+' minutes. How many km does it travel?','渡輪以每小時 '+rate+' 公里的速率行駛 '+mins+' 分鐘。共行駛了多少公里？'):
      T('The ferry sails '+a+' km to the island and '+b+' km to the feast. How far is the whole trip in km?','渡輪先航行 '+a+' 公里到小島，再航行 '+b+' 公里到會場。全程多少公里？')
    return job(3,y,ask,ans,fast?
      [[rate,T('That is the distance in a whole hour. Our trip is shorter.','這是一小時的路程，航程少於一小時。')],[rate*mins,T('Your rate is per hour. Use hours for the time too.','速率以每小時計，時間也要化成小時。')]]:
      [[rnd(Math.abs(a-b)),T('The difference compares two legs. We sailed both.','相減是比較兩段路程。渡輪兩段都要行駛。')],[a,T('You stopped at the island. Include the trip to the feast.','你只算到小島，還要計算去會場的路程。')]],
      fast?[T('One hour has six intervals of 10 min.','一小時有 6 個 10 分鐘。'),T('Each 10 min covers '+rate/6+' km. Count '+units+' intervals.','每 10 分鐘行駛 '+rate/6+' 公里。共計 '+units+' 段。')]:
      [T('Follow both legs, from the dock to the island to the feast.','由碼頭經小島到會場，兩段路程都要計算。'),T('Line up the decimal points and add the tenths first.','對齊小數點，先把十分位相加。')],
      fast?[T('1 h = 6 lots of 10 min','1 小時有 6 個 10 分鐘'),
        '10 min  ·  '+rate+' ÷ 6 = '+rate/6+' km',mins+' min  ·  '+rate/6+' × '+units+' = '+ans+' km']:[a+' + '+b+' = '+ans+' km'],
      step=>{
        if(fast){
          bracket(14,32,314,'60 min · '+rate+' km',-1)
          parts(6,units,14,37,300,45,(j,x,h)=>{
            if(step>=2)text(rate/6,x,h,18)
            else if(j<units)text('10',x,h,17)
          })
          bracket(14,88,14+units*50,step===3?ans+' km':mins+' min',1,teal)
        }else{
          const x=27+274*a/ans
          line(27,70,x,70,teal,7);line(x,70,301,70,blue,7)
          for(const p of [27,x,301])oval(p,70,6,6,gold,ink,1.4)
          icon(boat,step===3?293:step?x:36,48,.85)
          text(a+' km',(27+x)/2,18,18,teal)
          text(b+' km',(x+301)/2,18,18,blue)
          bracket(27,83,301,step===3?ans+' km':step?a+' + '+b+' = ?':'?',1,ink)
        }
      },{kit:{rate,mins,a,b},step:fast?1:.1})
  }

  function sparkle(x,y,k,color='#ffd65d'){
    at(x,y,k,()=>{
      star(0,0,19,'#783f26');star(0,0,16,color)
      oval(-4,-1,1.6,2,ink);oval(4,-1,1.6,2,ink)
      path('M-3 4Q0 7 3 4',null,ink,1.4)
    })
  }
  function school(y,r){
    if(y<=2){
      const gap=y===1?1:[2,5,10][r(0,2)],start=y===1?r(1,13):gap*r(1,4)
      const ans=start+3*gap
      const ask=T('Unlock the star lantern. Each jump is the same size. Which number is missing?','找出密碼，打開星星花燈。每次跳的距離相同，漏了哪個數？')
      const unit='+'+gap
      return job(4,y,ask,ans,[[ans-gap,T('That is the lantern before the gap. Jump once more.','這是空格前的數。還要跳一次。')],
        [ans+2*gap,T('Fill the gap before the last lantern. Don’t continue past the end.','要填的是最後一盞燈前的空格，不是再往後數。')],
        [start+gap*2+1,T('Check the jump from '+start+' to '+(start+gap)+'. It is more than one.','看看從 '+start+' 到 '+(start+gap)+' 的一跳，距離大於一。')]],
        [T('Compare the two numbers on the left.','比較左邊首兩個數。'),T('Add '+gap+' to the number before the gap.','在空格前的數加 '+gap+'。')],
        [start+gap*2+' + '+gap+' = '+ans,ans+' + '+gap+' = '+(ans+gap)],step=>{
          path('M10 32Q164 8 318 32',null,'#563c3a',2.1)
          for(let j=0;j<5;j++){
            const x=40+62*j,h=15+2*(j-2)**2
            line(x,h+5,x,35,ink,1.5)
            lantern(x,60,1.42,j===3?gold:'#f9a16d',step===3||j!==3,j===3&&step!==3?'?':String(start+gap*j))
            if(step&&j<4){
              line(x+7,96,x+53,96,teal,1.9)
              path('M'+(x+46)+' 92l7 4l-7 4',null,teal,2)
              text(step>=2||!j?unit:'?',x+30,110,16,teal)
            }
          }
        },{kit:{start,gap},alt:T('Lantern numbers. ','花燈上的數字。')+[start,start+gap,start+2*gap,'?',start+4*gap].join(', ')})
    }
    if(y===3){
      const each=r(3,6),count=r(3,5),extra=r(1,each-1),ans=count*each+extra
      return job(4,y,T('Read the code. Each lantern stands for '+each+' stars. Each single star counts as 1. How many stars altogether?','破解密碼。每盞花燈代表 '+each+' 顆星，每顆單星代表 1。共有多少顆星？'),ans,
        [[count+extra,T('A lantern stands for several stars. Use the key above the picture.','一盞燈代表不止一顆星。看看上面的圖例。')],
        [count*each,T('You counted the lanterns. Include the single stars too.','你算了花燈，也要加上單星。')]],
        [T('Multiply the number of lanterns by '+each+'.','把花燈數乘 '+each+'。'),T('The lanterns give '+count*each+' stars. Add the single stars.','花燈代表 '+count*each+' 顆星，再加單星。')],
        [count+' × '+each+' = '+count*each,count*each+' + '+extra+' = '+ans+T(' stars',' 顆星')],
        step=>{
          lantern(93,19,.68,gold,true);text('= '+each,143,20,18);sparkle(183,21,.76)
          for(let k=0;k<count;k++)lantern(18+197/count*(k+.5),64,.93,colors[2],true,step?each:'')
          line(222,40,222,88,teal,1.5)
          for(let k=0;k<extra;k++)sparkle(241+k%3*27,extra>3?52+Math.floor(k/3)*26:65,.72)
          if(step)text((step===1?count+' × '+each:count*each)+' + '+extra+' = '+(step===3?ans:'?'),164,108,20)
        },{kit:{each,count,extra},alt:T(count+' lanterns and '+extra+(extra===1?' single star.':' single stars.'),count+' 盞花燈和 '+extra+' 顆單星。')})
    }
    if(y===4){
      const [a,b]=[[3,4],[4,6],[3,5],[4,5],[6,8],[5,6]][r(0,5)]
      const ans=Array.from({length:b},(_,i)=>(i+1)*a).find(x=>x%b===0)
      return job(4,y,T('Both lights flash now. One flashes every '+a+' seconds, the other every '+b+'. How many seconds until they next flash together?','兩盞燈同時閃亮。一盞每 '+a+' 秒閃一次，另一盞每 '+b+' 秒閃一次。多少秒後首次再同時閃亮？'),ans,
        [[a+b,T('Adding the intervals misses the repeats. Look for a time on both rows.','把間隔相加不能求出同時閃亮的時間。找出兩行共有的時刻。')],
        [ans*2,T('They do meet then. Find the earlier match after zero.','那時也同時閃亮，但還有更早的一次。')],
        [b,T('Check the other light too. Does '+a+' divide '+b+' exactly?','還要看另一盞燈。'+b+' 能否被 '+a+' 整除？')]],
        [T('Start at 0. Count by '+a+'s on top and '+b+'s below.','從 0 開始。上行每跳加 '+a+'，下行每跳加 '+b+'。'),
          T('Find the smallest positive multiple shared by both rows.','找出兩行共有的最小正倍數。')],
        [[a,b].map(v=>v+' × '+ans/v+' = '+ans).join('    '),T('First match · ','首次再相遇 · ')+ans+T(' seconds',' 秒')],
        step=>{
          const max=Math.max(32,ans+b),toX=t=>57+246*t/max
          for(let [v,k] of [[a,0],[b,1]]){
            const h=32+k*54
            lantern(27,h,.88,colors[k],true,v)
            line(57,h,306,h,teal,2)
            const limit=step===0?2:step===1?3:Math.floor(max/v)
            for(let j=0;j<=limit;j++){
              const x=toX(j*v),found=step===3&&j*v===ans
              oval(x,h,found?7:5,found?gold:k?'#ff9a75':'#69ddcd',ink,1.3)
              text(j*v,x,h+18,13,ink,21)
            }
          }
          if(step===3)rect(toX(ans)-12,19,24,94,9,null,red,2)
          else if(!step)text('?',244,57,30,teal)
        },{kit:{a,b}})
    }
    if(y===5){
      const a=r(2,5),b=r(1,a-1),mul=r(3,6),ans=b*mul,count=a*mul
      return job(4,y,T('The same part of each strip must glow. The first has '+b+'/'+a+' lit. How many of the '+count+' small panes must light up?','兩條燈帶要亮起相同的部分。第一條亮起了 '+b+'/'+a+'。第二條有 '+count+' 小格，要亮起多少格？'),ans,
        [[b,T('Each pane on the second strip is smaller. Count the smaller panes.','下方每格較小。要算小格的數目。')],
        [count,T('That is one whole strip. Only part of it lights up.','這是整條燈帶。只需要亮起其中一部分。')],[mul,T('That matches one large pane. How many large panes are lit?','這只對應一大格。共有多少大格亮着？')]],
        [T('Line up the large and small panes. Both strips are the same length.','把大小格對齊。兩條燈帶的長度相同。'),T('One large pane matches '+mul+' small panes.','一大格等於 '+mul+' 小格。')],
        [count+' ÷ '+a+' = '+mul,b+' × '+mul+' = '+ans,b+'/'+a+' = '+ans+'/'+count],
        step=>{
          parts(a,b,16,9,296,31,(j,x,h,w,on)=>{if(on)sparkle(x,h,.72)},'#ffd15c')
          parts(count,step===3?ans:0,16,62,296,29,null,'#ffd15c','#fffaf0',1.5)
          if(step)for(let j=1;j<a;j++){
            const x=16+j*296/a
            line(x,39,x,94,teal,2.1)
          }
          text(b+'/'+a+' = '+(step===3?ans:'?')+'/'+count,164,109,18,teal)
        },{kit:{a,b,count}})
    }
    const starVal=r(3,9),lampVal=starVal+r(2,6),sum=starVal+lampVal
    return job(4,y,T('Find the secret number on the lantern. Identical pictures have the same value.','找出花燈上的密碼。相同圖案代表相同的數。'),lampVal,
      [[starVal,T('You found the star. Use it to find the lantern.','你找出了星星的數值。利用它求花燈。')],
      [sum,T('The second row includes a star. Remove its value.','第二行還有一顆星，要減去它的數值。')]],
      [T('Two equal stars make '+2*starVal+'. Halve that number.','兩顆相同的星星合共是 '+2*starVal+'。先求一半。'),T('One star is '+starVal+'. Subtract it from '+sum+'.','一顆星是 '+starVal+'。從 '+sum+' 減去這個數。')],
      [2*starVal+' ÷ 2 = '+starVal,sum+' − '+starVal+' = '+lampVal],
      step=>{
        for(let j=0;j<2;j++){
          const h=33+58*j
          if(!j){sparkle(53,h,1.12);if(step===1)line(36,h+22,185,h+22,teal,2.1)}
          else lantern(53,h,1.13,gold,true,step===3?lampVal:'?')
          text('+',112,h,21)
          if(step>=2)caption(starVal,165,h,41)
          else sparkle(165,h,1.12)
          text('=',218,h,21);text(j?sum:2*starVal,273,h,24)
        }
      },{kit:{sum,starVal},alt:T('Two stars make '+2*starVal+'. A lantern plus a star makes '+sum+'. Find one lantern.','兩顆星等於 '+2*starVal+'。一盞花燈加一顆星等於 '+sum+'。求一盞花燈。')})
  }

  function plank(x,y,width,h){
    rect(x+1,y+4,width,h,4,'#805029')
    rect(x,y,width,h,4,grad(y,h,'#ffe1a4','#e6a55b'),'#5c402a',1.8)
    for(let i=0;i<3;i++){
      let v=y+h*(i+1)/4
      path('M'+(x+7)+' '+v+' q'+(width*.24)+' -4 '+(width*.4)+' 0 t'+(width*.5-12)+' 0',null,'#9d5c263d',1.5)
    }
    for(let u of [x+7,x+width-7])oval(u,y+h*.5,2,2,'#6f5028')
  }
  function oak(y,r){
    if(y===1){
      const n=r(5,9)
      return job(5,y,T('The new table is as long as this row of blocks. How many blocks long is it?','新桌子和這排積木一樣長。桌子長多少個積木？'),n,
        [[n+1,T('You counted the edges. Count one whole block at a time.','你數了邊線。每塊積木只數一次。')],[n-1,T('Include both the first and last blocks.','第一塊和最後一塊都要數。')]],
        [T('Match the two ends. Count from left to right.','把兩端對齊，由左向右數。'),T('Count the dots. Each dot stands for one block.','數圓點。每個圓點代表一塊。')],
        [n+T(' blocks long',' 個積木長')],
        step=>{
          plank(25,12,278,28)
          if(step)for(let x of [25,303])line(x,41,x,93,teal,2.5)
          parts(n,j=>j%2?'#ffd770':'#98dfcf',25,54,278,34,(j,x,h)=>{
            if(step===2)oval(x,h,4,4,ink)
            if(step===3)text(j+1,x,h,18)
          })
          text((step===3?n:'?')+T(' blocks',' 個積木'),164,106,18)
        },{kit:{n},alt:T('Count these equal blocks. ','數相同的積木。')+Array(n).fill(T('block','積木')).join(' · ')})
    }
    if(y===2){
      const a=r(2,5),n=r(5,9),b=a+n
      return job(5,y,T('A strip for the table starts at '+a+' cm and ends at '+b+' cm. How many cm long is it?','裝飾桌子的木條從 '+a+' cm 刻度到 '+b+' cm 刻度。木條長多少厘米？'),n,
        [[b,T('The strip does not start at zero. Subtract the starting mark.','木條沒有從 0 開始，要減去起點的讀數。')],
         [n+1,T('Count the spaces between marks. Each space is 1 cm.','數刻度之間的空格。每格是 1 厘米。')]],
        [T('Look at both ends, not just the right end.','找出木條兩端的刻度。'),T('Count the 1 cm spaces between the two ends.','數一數兩端之間有多少個 1 厘米。')],
        [b+' − '+a+' = '+n+' cm'],step=>{
          const x=k=>20+19*k
          plank(x(a),12,19*n,28)
          rect(12,66,304,46,4,'#ffe8a6','#774626',1.6)
          if(step>=2)for(let i=a;i<b;i++)rect(x(i)+1,47,17,14,2,(i-a)%2?'#4e988c':'#175f52')
          for(let j=0;j<=15;j++){
            line(x(j),66,x(j),82,ink,1.5)
            text(j,x(j),95,14)
          }
          for(let i of [a,b])line(x(i),40,x(i),82,step?red:ink,step?2.8:1)
          if(step===3)text(n+' cm',(x(a)+x(b))/2,27,18,ink)
        },{kit:{a,b}})
    }
    if(y===3){
      const cm=r(41,68),mm=r(2,9),extra=r(13,29),total=cm*10+mm,ans=total-extra
      return job(5,y,T('A trim is '+cm+' cm '+mm+' mm long. Cut off '+extra+' mm to fit the table. How many mm remain?','飾邊長 '+cm+' 厘米 '+mm+' 毫米。為配合桌子剪去 '+extra+' 毫米，還餘多少毫米？'),ans,
        [[total,T('That is the full length. Subtract the part cut off.','這是原長。還要減去剪掉的部分。')],[cm+mm-extra,T('Centimetres and millimetres are different. Each cm is 10 mm.','厘米和毫米的單位不同。每厘米等於 10 毫米。')]],
        [T('Convert the centimetres to millimetres first.','先把厘米化為毫米。'),T('The full strip is '+total+' mm. Subtract the cut.','全長是 '+total+' 毫米，再減去剪掉的長度。')],
        [cm+' × 10 + '+mm+' = '+total+' mm',total+' − '+extra+' = '+ans+' mm'],step=>{
          const edge=306-284*extra/total
          bracket(22,34,306,step>=2?total+' mm':cm+' cm '+mm+' mm',-1)
          plank(22,43,284,28)
          rect(edge,43,306-edge,28,2,'#df7e51',red,1.4)
          line(edge,40,edge,77,red,2.3)
          line(edge+2,76,274,92,red,1.5)
          text(extra+' mm',268,104,16,red,80)
          text(step===3?ans+' mm':'? mm',119,97,19,teal)
        },{kit:{total,extra}})
    }
    if(y===4){
      const a=r(7,10),b=r(4,6),c=r(2,3),d=r(2,3),ans=a*b-c*d
      return job(5,y,T('The treehouse floor is '+a+' m by '+b+' m. A table covers '+c+' m by '+d+' m. How many m² are free?','樹屋地板長 '+a+' 米、闊 '+b+' 米。桌子佔 '+c+' 米乘 '+d+' 米。還有多少平方米的空位？'),ans,
        [[a*b,T('The table covers some of the floor. Subtract its area.','桌子佔了部分地板，要減去桌子的面積。')],[c*d,T('That is the table area. Find the floor space outside it.','這是桌子的面積，要求桌子以外的面積。')]],
        [T('Find the area of each rectangle.','先求兩個長方形的面積。'),T('Subtract the '+c*d+' m² below the table from the full floor.','從地板總面積減去桌子佔用的 '+c*d+' 平方米。')],
        [a+' × '+b+' = '+a*b+' m²',c+' × '+d+' = '+c*d+' m²',a*b+' − '+c*d+' = '+ans+' m²'],
        step=>{
          const k=Math.min(86/b,179/a),X=138-a*k*.5,Y=27
          rect(X,Y,a*k,b*k,2,'#bde8ce',teal,1.7)
          if(step)for(let j=0;j<a*b;j++)rect(X+j%a*k,Y+Math.floor(j/a)*k,k,k,0,null,'#478779',.8)
          rect(X+k,Y+k,c*k,d*k,2,'#e7a057','#763b22',1.7)
          if(step>=2)text(c*d,X+k*(1+c/2),Y+k*(1+d/2),17,ink,c*k)
          text(a+' m',138,13,17);text(b+' m',X-23,Y+k*b/2,15)
          text(c+' × '+d,282,38,17,red)
          text(step===3?ans+' m²':'? m²',282,83,17,teal)
          rect(236,31,15,15,2,'#e7a057','#763b22',1.5)
          rect(236,76,15,15,2,'#bde8ce',teal,1.5)
        },{kit:{a,b,c,d}})
    }
    if(y===5){
      const b=r(5,9)*2,h=r(5,9),ans=b*h/2
      return job(5,y,T('A triangular cloth for the table has base '+b+' cm and height '+h+' cm. What is its area in cm²?','桌上的三角形布底長 '+b+' 厘米，高 '+h+' 厘米。面積是多少平方厘米？'),ans,
        [[b*h,T('That covers both equal triangles. We only need one.','這包含了兩個一樣大的三角形。只求其中一個。')],
          [b+h,T('Adding lengths does not give area. Start with the whole rectangle.','把長度相加不能得出面積。先求整個長方形的面積。')]],
        [T('A second copy makes a rectangle.','拼上另一個相同的三角形，可組成長方形。'),T('The rectangle has area '+2*ans+' cm². Take half.','長方形的面積是 '+2*ans+' 平方厘米，取一半。')],
        [b+' × '+h+' = '+2*ans+' cm²',2*ans+' ÷ 2 = '+ans+' cm²'],
        step=>{
          const scale=Math.min(82/h,242/b),W=b*scale,X=184-W*.5,H=scale*h
          if(step)rect(X,94-H,W,H,0,'#ffe19b',ink,1.5)
          path('M'+X+' '+(94-H)+'v'+H+'h'+W+'Z','#90d9be',ink,2.2)
          rect(X,83,11,11,0,null,ink,1.4)
          text(b+' cm',184,109,17)
          text(h+' cm',X-28,94-H/2,16,ink,47)
          text(step===3?ans+' cm²':step>=2?'½':'?',X+W*.33,94-H*.25,17,teal,W*.5)
        },{kit:{b,h}})
    }
    const a=r(3,5),b=r(2,3),c=r(2,4),ans=a*b*c
    return job(5,y,T('The space under a table measures '+a*10+' × '+b*10+' × '+c*10+' cm. How many 10 cm cubes fill it exactly?','桌下空間長、闊、高為 '+a*10+'、'+b*10+'、'+c*10+' 厘米。剛好能放多少個邊長 10 厘米的正方體？'),ans,
      [[a*b,T('That is one layer. Count all the layers.','這只是一層，還要計算所有層。')],
      [a*b*c*10,T('Convert all three lengths into cube counts. Each cube is 10 cm tall, too.','三個方向都要換算為個數，每個正方體的高度也是 10 厘米。')]],
      [T('Divide each length by 10 to count cubes in that direction.','把每個長度除以 10，求出各方向的個數。'),T('One layer holds '+a*b+' cubes. There are '+c+' layers.','每層放 '+a*b+' 個，共有 '+c+' 層。')],
      [a+' × '+b+' = '+a*b+T(' per layer',' 個（每層）'),a*b+' × '+c+' = '+ans+T(' cubes',' 個正方體')],
      step=>{
        // A true set of rectangular layers, separated in the exploded view.
        const k=15,X=42,Y=106
        for(let z=0;z<c;z++){
          const y0=Y-z*(k+(step?4:0)),fill=z===0?'#84cfb4':'#d4efe8'
          for(let v=b-1;v>=0;v--)for(let u=0;u<a;u++){
            const x=X+u*k+v*9,t=y0-v*6
            rect(x,t-k,k,k,0,fill,ink,1)
            path('M'+x+' '+(t-k)+'l9 -6h15l-9 6Z','#fde3a1',ink,1)
            path('M'+(x+k)+' '+(t-k)+'l9 -6v15l-9 6Z','#64a6ad',ink,1)
          }
        }
        text(step?a+' × '+b:a*10+' × '+b*10+' cm',234,28,18)
        text(step?c+T(' layers',' 層'):c*10+' cm ↕',234,61,18,teal)
        text(step===3?ans:step===2?a*b+' × '+c:'?',234,95,20)
      },{kit:{a,b,c}})
  }
  function create(i,y,s){
    if(!Number.isInteger(y)||y<1||y>6||!Number.isInteger(i)||!ids[i])return null
    let seed=(s+96761*(i+1)+159933*y)>>>0
    const r=(a,b)=>{
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      return a+Math.floor(seed/4294967296*(b-a+1))
    }
    return [honey,apples,market,harbour,school,oak][i](y,r)
  }
  return {ids,colors,word,prize,create,jar,plank,crate,coins,bun,boat,lantern,sparkle,clockLabel,clock}
})()
