// Arithmetic uses integer coins, lengths and counts. A saved seed reconstructs the same
// quantities and option order in either language, independently of village animations.
window.VillageMythMath=(()=>{
  'use strict'
  const terms={
    lamp:['lanterns','盞花燈'],lit:['lit lanterns','盞亮起的花燈'],hook:['hooks','個掛鈎'],box:['boxes','箱'],boat:['rafts','艘木筏'],
    gem:['beads','顆珠子'],step:['steps','步'],star:['stars','顆星星'],m:['m','米'],cm:['cm','厘米'],cm2:['cm²','平方厘米'],
    cm3:['cm³','立方厘米'],min:['min','分鐘'],flag:['flags','面旗'],L:['L','公升'],ml:['mL','毫升'],coin:['coins','枚金幣'],
    ribbon:['ribbons','條絲帶'],kg:['kg','公斤'],bag:['bags','袋'],percent:['%','%'],trip:['trips','程'],row:['rows','行'],
    bottle:['bottles','瓶'],rate:['m/min','米／分鐘'],dollar:['$','$'],red:['red lanterns','盞紅花燈'],string:['strings','串'],each:['each','盞']
  }
  const random=seed=>(lo,hi)=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    return lo+Math.floor(seed/4294967296*(hi-lo+1))
  }
  function pack(seed,y,e,zh=false){
    if(!Number.isInteger(y)||y<1||y>6||!Number.isInteger(e)||e<0||e>4||!Number.isSafeInteger(seed))throw RangeError('Invalid quest')
    const r=random((seed^Math.imul(y,8191)^Math.imul(e,333337))>>>0)
    const t=(en,hk)=>zh?hk:en
    const choose=arr=>arr[r(0,arr.length-1)]
    const deck=[]
    function add(kind,facts,q,work,n,u,hint,pic=null,step=1){
      if(!Number.isSafeInteger(n)||n<0||!terms[u])throw Error('Bad question')
      const variants=[n],limit=u==='percent'?100:y===1?20:y===2?100:Infinity
      const diff=[-1,1,-2,2,-3,3,-5,5,-10,10].map(k=>k*step)
      while(variants.length<4&&diff.length){
        const m=n+diff.splice(r(0,Math.min(4,diff.length-1)),1)[0]
        if(m>0&&m<=limit&&!variants.includes(m))variants.push(m)
      }
      for(let k=1;variants.length<4;k++)if(k<=limit&&!variants.includes(k))variants.push(k)
      for(let j=3;j>0;j--){let k=r(0,j);[variants[k],variants[j]]=[variants[j],variants[k]]}
      const unit=terms[u][+!!zh]
      const show=x=>u==='dollar'?'$'+x:!zh&&x===1?x+' '+({red:'red lantern',lit:'lit lantern',bottle:'bottle',lamp:'lantern',gem:'bead',boat:'raft',trip:'trip',string:'string',box:'box',coin:'coin',star:'star',hook:'hook',flag:'flag',step:'step',bag:'bag',ribbon:'ribbon',row:'row'}[u]||unit):x+(zh||u==='percent'?'':' ')+unit
      deck.push({q,work,answer:n,options:variants,unit:u,hint,pic,show,kind,facts,year:y,index:deck.length})
    }
    const plus=t('Put both groups together.','把兩組合起來。')
    const less=t('Start with the total. Take away the part you know.','從總數減去已知的部分。')
    const times=t('Multiply the number of equal groups by the size of one group.','把組數乘以每組的數量。')
    const div=t('Divide the total into equal groups.','把總數平均分組。')
    const fraction=t('Find one equal part first. Then count the parts you need.','先找出一份有多少，再算出所需的份數。')
    const twice=t('Double the sum of the length and width.','把長和闊相加，再乘以 2。')
    const split=(a,b)=>['parts',a,b], take=(a,b)=>['take',a,b], groups=(a,b)=>['groups',a,b]
    let a,b,c,d,f
    if(y<=2){
      const little=y===1
      const pair=()=>{
        const a=little?r(3,10):r(21,58)
        return [a,little?r(2,Math.min(9,20-a)):r(12,39)]
      }
      ;[a,b]=pair()
      add('gather',[a,b],t('The dragon finds '+a+' lanterns. You find '+b+' more. How many in all?','元素龍找到 '+a+' 盞花燈，你又找到 '+b+' 盞。合共有多少盞？'),a+' + '+b,a+b,'lamp',plus,split(a,b))
      ;[a,b]=pair()
      add('hooks',[a+b,a],t('There are '+(a+b)+' hooks. You use '+a+'. How many are free?','共有 '+(a+b)+' 個掛鈎，已用了 '+a+' 個。還有多少個空着？'),(a+b)+' − '+a,b,'hook',less,take(a+b,a))
      a=little?r(3,7):r(12,34);b=little?r(2,6):r(8,29)
      add('flags',[a,a+b],t('There are '+a+' red flags and '+(a+b)+' blue flags. How many more blue flags than red flags?','紅旗有 '+a+' 面，藍旗有 '+(a+b)+' 面。藍旗比紅旗多多少面？'),(a+b)+' − '+a,b,'flag',t('Match one blue flag to each red flag. Count the extras.','紅旗和藍旗逐一配對，數一數多出的藍旗。'),take(a+b,a))
      a=little?r(2,8):r(3,7);b=little?2:r(3,8)
      add('strings',[b,a],t('Each of '+b+' strings has '+a+' beads. How many beads are there?','有 '+b+' 串珠子，每串有 '+a+' 顆。共有多少顆？'),little?a+' + '+a:b+' × '+a,a*b,'gem',little?plus:times,groups(b,a))
      ;[a,b]=pair()
      add('need',[a+b,a],t('You need '+(a+b)+' stars for the gate and have '+a+'. How many more stars do you need?','大門要用 '+(a+b)+' 顆星星。已有 '+a+' 顆，還欠多少顆？'),(a+b)+' − '+a,b,'star',less,take(a+b,a))
      a=little?r(6,14):r(16,40);b=little?r(2,5):r(15,37);c=little?r(2,5):r(4,13)
      add('hang',[a,b,c],t('You collect '+a+' lanterns, then '+b+' more. You hang '+c+'. How many are left to hang?','你先收集 '+a+' 盞花燈，再收集 '+b+' 盞。掛好 '+c+' 盞後，還要掛多少盞？'),a+' + '+b+' − '+c,a+b-c,'lamp',t('Add both finds. Then subtract the ones already hanging.','先加上兩次找到的數量，再減去已掛好的數量。'),take(a+b,c))
      a=little?r(2,8):r(2,8);b=little?r(3,8):r(3,9)
      if(little)add('path',[a,b],t('You walk '+a+' steps to the bridge and '+b+' more to the dock. How many steps altogether?','到橋邊走了 '+a+' 步，再走 '+b+' 步到碼頭。合共走了多少步？'),a+' + '+b,a+b,'step',plus,split(a,b))
      else add('ribbons',[a*b,b],t('Share '+(a*b)+' ribbons equally among '+b+' friends. How many ribbons does each get?','把 '+(a*b)+' 條絲帶平均分給 '+b+' 位朋友，每位分得多少條？'),(a*b)+' ÷ '+b,a,'ribbon',div,groups(b,a))
      ;[a,b]=pair()
      add('spend',[a+b,b],t('The dragon has '+(a+b)+' coins and spends '+b+' on rope. How many coins remain?','元素龍有 '+(a+b)+' 枚金幣，買繩子用了 '+b+' 枚。還餘多少枚？'),(a+b)+' − '+b,a,'coin',less,take(a+b,b))
      a=little?r(2,6):r(7,25);b=little?r(2,6):r(9,37);c=little?r(2,6):r(8,29)
      add('loads',[a,b,c],t('Three boats bring '+a+', '+b+' and '+c+' lanterns. How many lanterns arrive?','三艘船分別運來 '+a+'、'+b+' 和 '+c+' 盞花燈。共運來多少盞？'),a+' + '+b+' + '+c,a+b+c,'lamp',t('Add the first two loads, then the last one.','把首兩船的數量相加，再加上第三船的數量。'),split(a+b,c))
      a=little?r(9,16):r(42,82);b=little?r(2,5):r(11,30)
      add('dark',[a,b],t('There are '+a+' lanterns in the square. '+b+' are dark. How many are lit?','廣場有 '+a+' 盞花燈，其中 '+b+' 盞未亮起。亮起的有多少盞？'),a+' − '+b,a-b,'lit',less,take(a,b))
    }else if(y<=4){
      const big=y===4
      a=big?r(11,23):r(3,9);b=big?r(11,18):r(3,9)
      add('rafts',[a*b,b],t('The dragon finds '+a*b+' lanterns. Each raft carries '+b+'. How many full rafts are needed?','元素龍找到 '+a*b+' 盞花燈。每艘木筏可載 '+b+' 盞。需要多少艘滿載的木筏？'),a*b+' ÷ '+b,a,'boat',div,groups(a,b))
      a=r(14,big?94:46);b=big?r(12,27):r(3,8)
      add('docks',[b,a],t('Each of '+b+' docks needs '+a+' hooks. How many hooks should you bring?','每個碼頭要用 '+a+' 個掛鈎，'+b+' 個碼頭共要多少個？'),b+' × '+a,a*b,'hook',times,groups(b,a),10)
      a=r(2,6)*5;b=r(2,5)*5;c=big?r(2,5)*5:0
      add('journey',[60-a,b,c],t('The boat leaves at 9:'+(60-a)+' am and arrives at 10:'+String(b).padStart(2,'0')+' am.'+(c?' Unloading takes '+c+' more minutes.':'')+' How many minutes in total?','小船上午 9 時 '+(60-a)+' 分出發，上午 10 時 '+b+' 分到達。'+(c?'卸貨還要 '+c+' 分鐘。':'')+'全程合共多少分鐘？'),'(60 − '+(60-a)+') + '+b+(c?' + '+c:''),a+b+c,'min',t('Count up to 10 am first. Then count the minutes after 10.','先算到上午 10 時相隔多久，再加上 10 時後的分鐘數。'),split(a,b+c),5)
      a=r(12,28);b=r(4,10)
      add('rope',[a,b],t('The rectangular stage is '+a+' m long and '+b+' m wide. How much rope goes once around it?','長方形舞台長 '+a+' 米，闊 '+b+' 米。圍一圈要多少米繩子？'),'('+a+' + '+b+') × 2',(a+b)*2,'m',twice,['rect',a,b],2)
      a=r(4,big?16:9);b=big?r(11,34):r(4,9);c=r(2,b-1)
      add('pack',[a*b+c,b],t(a*b+c+' lanterns must go into boxes. Each box holds up to '+b+'. How many boxes do you need at least?','有 '+(a*b+c)+' 盞花燈要入箱，每箱最多放 '+b+' 盞。最少需要多少箱？'),(a*b+c)+' ÷ '+b+' = '+a+t(' rem. ',' 餘 ')+c+t(' → ',' → ')+a+' + 1',a+1,'box',t('Even the last few lanterns need a box.','剩下的花燈也要一個箱子。'),['left',a,b,c])
      a=r(4,8);b=big?r(30,74):r(12,32);c=big?r(11,18):r(3,9)
      add('bill',[a,b,c],t('You buy '+a+' lamps at $'+b+' each and a rope for $'+c+'. What is the total cost?','你買了 '+a+' 盞燈，每盞 $'+b+'，另買一條 $'+c+' 的繩子。共需付多少元？'),a+' × '+b+' + '+c,a*b+c,'dollar',t('Find the price of the lamps first. Add the rope once.','先算所有燈的價錢，再加上一條繩子的價錢。'),split(a*b,c),5)
      a=r(2,7);b=r(2,9)*50
      add('dye',[a,b],t('The dragon mixes '+a+' L of water and '+b+' mL of dye. How many mL altogether?','元素龍把 '+a+' 公升水和 '+b+' 毫升染料混合。合共有多少毫升？'),a+' × 1,000 + '+b,a*1000+b,'ml',t('1 litre is 1,000 millilitres.','1 公升等於 1,000 毫升。'),split(a*1000,b),100)
      a=r(3,8);b=r(3,9);c=big?r(2,a-1):1
      add('blue',[a*b,a,c],t(c+'/'+a+' of '+a*b+' flags are blue. How many are blue?','共有 '+a*b+' 面旗，其中 '+c+'/'+a+' 是藍色的。藍旗有多少面？'),a*b+' ÷ '+a+(c===1?'':' × '+c),c*b,'flag',fraction,['ratio',a,c,a*b])
      a=big?r(18,38):r(7,16);b=r(3,8);c=r(2,6)
      add('share',[a*b,b*c,b],t('You make '+a*b+' stars and use '+b*c+' at the dock. Share the rest equally among '+b+' gates. How many stars per gate?','做好 '+a*b+' 顆星星，碼頭用了 '+b*c+' 顆。其餘的平均分給 '+b+' 道門。每道門分得多少顆？'),'('+(a*b)+' − '+b*c+') ÷ '+b,a-c,'star',t('Subtract first. Divide what is left.','先減去用掉的數量，再把餘下的平均分。'),take(a*b,b*c))
      a=r(4,big?17:9);b=big?r(15,34):r(7,17);c=r(3,b-1)
      add('rows',[a,b,c],t('There are '+a+' rows of '+b+' lanterns in the square. In each row '+c+' are dark. How many lanterns are lit?','廣場有 '+a+' 行花燈，每行 '+b+' 盞，每行有 '+c+' 盞未亮起。亮起的共有多少盞？'),a+' × ('+b+' − '+c+')',a*(b-c),'lit',t('Find how many shine in one row. Multiply by the number of rows.','先算每行亮起的數量，再乘以行數。'),groups(a,b-c))
    }else{
      const senior=y===6
      a=choose([5,6,7,8,9]);b=r(7,24);c=r(2,a-1)
      add('red',[a*b,a,c],t('The dragon finds '+a*b+' lanterns. '+c+'/'+a+' of them are red. How many red lanterns are there?','元素龍找到 '+a*b+' 盞花燈，當中 '+c+'/'+a+' 是紅色。紅花燈有多少盞？'),a*b+' ÷ '+a+' × '+c,b*c,'red',fraction,['ratio',a,c,a*b])
      a=choose([4,5,8,10]);b=r(12,37);c=r(2,a-1)
      if(senior)add('gold',[a*b,c,a-c],t('Blue and gold flags are in the ratio '+c+' : '+(a-c)+'. There are '+a*b+' flags. How many are gold?','藍旗和金旗的數量比是 '+c+' 比 '+(a-c)+'，共有 '+a*b+' 面。金旗有多少面？'),a*b+' ÷ ('+c+' + '+(a-c)+') × '+(a-c),b*(a-c),'flag',t('Add both parts of the ratio. Find one part and count only the gold parts.','把比的前項和後項相加，先求出每份的數量，再算金旗的份數。'),['ratio',a,a-c,a*b],2)
      else add('remaining',[a*b,a,c],t('You hang '+c+'/'+a+' of '+a*b+' flags. How many are left?','已掛好 '+a*b+' 面旗中的 '+c+'/'+a+'。還有多少面未掛好？'),a*b+' ÷ '+a+' × ('+a+' − '+c+')',b*(a-c),'flag',t('Count the parts you have not hung yet.','先找出未掛好的旗佔多少份。'),['ratio',a,c,a*b],2)
      a=r(4,12);b=r(3,9);c=choose([25,50,75])
      const money=(a+c/100).toFixed(2)
      if(senior){
        d=r(4,13)*20;f=choose([10,15,20,25,35])
        add('sale',[d,f],t('A lantern kit costs $'+d+'. The shop takes '+f+'% off. How much do you pay?','一套花燈原價 $'+d+'，現減價 '+f+'%。要付多少元？'),d+' × (100 − '+f+') ÷ 100',d*(100-f)/100,'dollar',t('Subtract the discount from 100% to find the percentage to pay.','從 100% 減去減價百分率，求出要付的百分率。'),['pct',100-f,d],5)
      }else{
        b=choose([4,8,12,16])
        add('kits',[a*100+c,b],t('Each lantern kit costs $'+money+'. What do '+b+' kits cost?','每套花燈售 $'+money+'，買 '+b+' 套要付多少元？'),money+' × '+b,(a*100+c)*b/100,'dollar',t('Multiply the price in cents by the number of kits. Change cents back to dollars.','把每套的價錢化成仙，乘以套數，再化成元。'),groups(b,money),2)
      }
      a=r(7,17)*2;b=r(9,25);c=r(4,8)
      if(senior)add('trapezium',[a,a+2*c,b],t('A trapezium banner has parallel sides '+a+' cm and '+(a+2*c)+' cm long. Its height is '+b+' cm. What is its area?','梯形旗幟的上底和下底分別是 '+a+' 厘米和 '+(a+2*c)+' 厘米，高 '+b+' 厘米。面積是多少？'),'('+a+' + '+(a+2*c)+') × '+b+' ÷ 2',(a+c)*b,'cm2',t('Multiply the sum of the two parallel sides by the height, then halve it.','兩底之和乘以高，再除以 2。'),['trap',a,b,a+2*c],5)
      else add('triangle',[a,b],t('A triangular flag has a base of '+a+' cm and a perpendicular height of '+b+' cm. What is its area?','三角形旗幟的底是 '+a+' 厘米，高是 '+b+' 厘米。面積是多少？'),a+' × '+b+' ÷ 2',a*b/2,'cm2',t('A triangle covers half a rectangle with the same base and height.','三角形的面積是同底等高長方形的一半。'),['tri',a,b],5)
      a=r(14,39);b=r(5,13);c=r(3,6);d=r(1,4)
      if(senior)add('speed',[a*b+d,b,a*c-d,c],t('A raft travels '+(a*b+d)+' m in '+b+' minutes, then '+(a*c-d)+' m in '+c+' minutes. What is its average speed in metres per minute?','木筏先用 '+b+' 分鐘行了 '+(a*b+d)+' 米，再用 '+c+' 分鐘行了 '+(a*c-d)+' 米。平均每分鐘行多少米？'),'('+(a*b+d)+' + '+(a*c-d)+') ÷ ('+b+' + '+c+')',a,'rate',t('Average speed is total distance divided by total time.','平均速率等於總路程除以總時間。'),split(a*b+d,a*c-d))
      else add('shore',[a,b,c],t('There are '+a+' crates at the dock. Each holds '+b+' lanterns. '+c+' crates stay on shore. How many lanterns travel?','共有 '+a+' 箱花燈，每箱 '+b+' 盞。留下 '+c+' 箱在岸上，其餘用木筏運走。運走了多少盞？'),'('+a+' − '+c+') × '+b,(a-c)*b,'lamp',t('Count only the crates that leave the shore.','先算運走的箱數。'),take(a,c),b)
      a=r(14,45);b=r(4,13);c=r(3,8);d=r(4,9)
      add('volume',[a,b,c],t('A rectangular box measures '+a+' cm by '+b+' cm by '+c+' cm inside. What is its internal volume?','長方體箱內長 '+a+' 厘米、闊 '+b+' 厘米、高 '+c+' 厘米。內部容積是多少立方厘米？'),a+' × '+b+' × '+c,a*b*c,'cm3',t('Multiply the area of the base by the height.','底面積乘以高。'),['box',a,b,c],a)
      a=r(5,19);b=choose([4,5,8]);c=1000/b
      add('bottles',[a,c],t('Fill '+c+' mL bottles from '+a+' L of dye without waste. How many bottles can you fill?','把 '+a+' 公升染料全部倒入每瓶 '+c+' 毫升的瓶子。可盛滿多少瓶？'),a+' × 1,000 ÷ '+c,a*b,'bottle',t('Convert the litres to millilitres before dividing.','先把公升化成毫升，再除以每瓶的容量。'),groups(a,b),b)
      a=r(7,16);b=r(2,5);c=r(3,6)
      add('mean',[a-b,a+b+c,a-c],t('Three teams hang '+(a-b)+', '+(a+b+c)+' and '+(a-c)+' lanterns. What is the mean number per team?','三隊分別掛了 '+(a-b)+'、'+(a+b+c)+' 和 '+(a-c)+' 盞花燈。平均每隊掛了多少盞？'),'('+(a-b)+' + '+(a+b+c)+' + '+(a-c)+') ÷ 3',a,'lamp',t('Add all three groups and share equally among the three teams.','把三隊的數量相加，再除以 3。'),['avg',a-b,a+b+c,a-c])
      a=r(4,10);b=r(6,15);c=r(2,5)
      if(senior){
        const rate=choose([10,20,30,35,40,45,60,75,80])
        add('percent',[a*20,a*rate/5],t('Of '+(a*20)+' lanterns, '+a*rate/5+' are lit. What percentage are lit?','共有 '+(a*20)+' 盞花燈，其中 '+a*rate/5+' 盞亮起。亮起的花燈佔百分之幾？'),a*rate/5+' ÷ '+a*20+' × 100%',rate,'percent',t('Divide the lit lanterns by the total. Express the fraction as a percentage.','把亮起的數量除以總數，再化成百分率。'),['pct',rate,a*20],5)
      }else{
        const ribbon=choose([25,50,75]),n=4*b
        add('length',[n,ribbon],t('Each ribbon is '+ribbon+' cm long. How many metres of ribbon do you need for '+n+' lanterns with one ribbon each?','每條絲帶長 '+ribbon+' 厘米。'+n+' 盞花燈各用一條，共需多少米絲帶？'),n+' × '+ribbon+' ÷ 100',n*ribbon/100,'m',t('Find the total length in centimetres first. 100 cm equals 1 m.','先算出總長度，以厘米為單位。100 厘米等於 1 米。'),groups(n,ribbon))
      }
      a=choose([4,5,6,8]);b=r(8,17);c=r(2,a-1);d=r(3,7)
      if(senior)add('original',[(a-c)*b,a,c],t('The dragon gives away '+c+'/'+a+' of its stars and has '+(a-c)*b+' left. How many stars did it have at the start?','元素龍送出了星星的 '+c+'/'+a+'，還餘 '+(a-c)*b+' 顆。原有星星多少顆？'),(a-c)*b+' ÷ ('+a+' − '+c+') × '+a,a*b,'star',t('The stars left represent the remaining parts. Find one part, then rebuild the whole.','餘下的星星代表未送出的份數。先求一份，再算全部。'),['missing',a,c,(a-c)*b],b)
      else add('stars',[a*b,a,c,d],t('You hang '+c+'/'+a+' of '+a*b+' stars by the gate and another '+d+' at home. How many are left?','把 '+a*b+' 顆星星中的 '+c+'/'+a+' 掛在大門，再把 '+d+' 顆掛在家裏。還餘多少顆？'),a*b+' − '+a*b+' ÷ '+a+' × '+c+' − '+d,(a-c)*b-d,'star',t('Find the number at the gate first. Subtract both groups.','先算出大門的星星數量，再減去兩處用掉的數量。'),['ratio',a,c,a*b])
    }
    return deck
  }
  // Accept the existing save shape only. Every answer must have been an option on that turn.
  // Keep the same seeds and order for visits begun on the previous release.
  function inspect(row,y,e){
    const exact=(obj,fields)=>obj&&typeof obj==='object'&&!Array.isArray(obj)&&Object.keys(obj).length===fields.length&&fields.every(k=>Object.prototype.hasOwnProperty.call(obj,k))
    const num=(n,lo,hi)=>Number.isInteger(n)&&n>=lo&&n<=hi
    if(!exact(row,['schema','year','element','seed','best','picks'])||row.schema!==1||!num(y,1,6)||!num(e,0,4)||row.year!==y||row.element!==e||!num(row.seed,0,4294967295)||!num(row.best,0,10))return false
    if(!Array.isArray(row.picks)||!num(row.picks.length,1,10))return false
    const deck=pack(row.seed,y,e,false)
    for(let j=0;j<row.picks.length;j++){
      const turn=row.picks[j]
      if(!Array.isArray(turn)||turn.length>4||new Set(turn).size!==turn.length||turn.some(v=>!deck[j].options.includes(v)))return false
      const right=turn.indexOf(deck[j].answer)
      if(right>=0?right!==turn.length-1:j+1!==row.picks.length)return false
    }
    return true
  }
  return {pack,inspect}
})()
