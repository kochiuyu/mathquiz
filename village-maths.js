// Illustrated versions of the existing 18 Honey Trail problems.
// Read the operands, not translated prose. Unknown or changed card formats keep the original UI.
window.VillageMath=window.VillageCoach&&(()=>{
  'use strict'
  const {teal,ink,gold,red,blue,text,icon,band,row,parts,bracket,cross,rnd}=VillageCoach
  function render(code,kind,ans,wrong,tips,solution,draw,correct,step=1){
    function feedback(n,level){
      const why=correct?.(n,level)
      if(why)return why
      const compare=n<ans?T(' is too small. ',' 太小了。'):T(' is too large. ',' 太大了。')
      return n+compare+tips[level-1]
    }
    return {code,kind,ans:rnd(ans),wrong,tips,solution,draw,step,correct:feedback}
  }
  function flora(a,b,y=50){
    row('red',a,11,147,y,.86)
    text('+',164,y,25)
    row('yellow',b,181,317,y,.86)
  }
  function rods(n,x,y,borrow,remove=0){
    // A long rod has ten segments. A dot is a single unit.
    let tens=Math.floor(n/10)-(borrow?1:0),ones=n%10+(borrow?10:0)
    for(let t=0;t<tens;t++){
      const u=x+t*16
      rect(u-6,y-33,12,66,3,'#298d78','#0f574d',1.25)
      for(let k=1;k<10;k++)line(u-5,y-33+k*6.6,u+5,y-33+k*6.6,'#deffea',1)
      if(t<Math.floor(remove/10))cross(u,y,7)
    }
    const start=x+Math.max(42,tens*16)+6
    for(let t=0;t<ones;t++){
      const u=start+Math.floor(t/5)*15,v=y-26+t%5*13
      oval(u,v,5.5,5.5,gold,'#773d1a',1.2)
      if(t>=ones-remove%10)cross(u,v,5)
    }
  }
  function add(a,b,junior){
    let ans=a+b,t=Math.floor(a/10)+Math.floor(b/10),u=a%10+b%10
    const gain=u>=10
    const tips=junior?[
      T('Count the red flowers first. Then count on in yellow.','先數紅花，再接着數黃花。'),
      T('Start at '+a+'. Count '+b+' more, one at a time.','從 '+a+' 開始，每次加 1，再數 '+b+' 次。')
    ]:[
      T('Each green rod is 10. Add the yellow ones first.','每條綠棒是 10。先把黃色的「一」加起來。'),
      a%10+' + '+b%10+' = '+u+T(gain?'. Trade ten ones for one rod.':'. Keep the '+t+' tens.',gain?'。把 10 個一換成 1 個十。':'。十位仍有 '+t+' 個十。')
    ]
    return render(junior?'p1-gather':'p2-gather','honey',ans,[Math.max(a,b),gain?ans-10:ans-1,ans+1],tips,
      junior?[a+' + '+b+' = '+ans+T(' flowers',' 朵花')]:
      [a%10+' + '+b%10+' = '+u,t*10+' + '+u+' = '+ans+T(' flowers',' 朵花')],
      step=>{
        if(junior){
          flora(a,b,44)
          if(step){text(a,79,78,20,red);text(b,249,78,20,teal)}
          bracket(15,89,313,step===3?ans:T('How many in all?','一共多少朵？'))
        }else{
          rods(a,44,49,false);rods(b,207,49,false);text('+',164,50,25)
          if(step===3)text(a+' + '+b+' = '+ans,164,102,20,teal)
          else if(step)text(a%10+' + '+b%10+' = '+(step===2?u:'?'),164,102,20,teal)
          else {text(a,79,102,20);text(b,249,102,20)}
        }
      },n=>n===Math.max(a,b)?T('That counts one bunch. Join both bunches.','這只算了一束。把兩束花合起來。'):gain&&n===ans-10?T('Ten yellow ones make another green rod. Count that ten too.','10 個黃色的「一」換成一條綠棒。別忘了這個十。'):null)
  }
  function subtract(a,b,junior){
    const ans=a-b,t=Math.floor(a/10),u=a%10,ones=b%10
    const borrow=u<ones
    const tips=junior?[
      T('Cross out one book for each book borrowed.','每借走一本，就在一本書上打叉。'),
      T('Count the books without crosses.','數一數沒有打叉的書。')
    ]:[
      T('We need to take away '+ones+' ones. Exchange one rod for ten ones.','要減去 '+ones+' 個一。把 1 條十棒換成 10 個一。'),
      T('Use '+(10+u)+' − '+ones+' for the ones. How many rods are left after taking one more?','個位算 '+(u+10)+' − '+ones+'。再拿走一條十棒，還餘多少條？')
    ]
    return render(junior?'p1-borrow':'p2-borrow','library',ans,junior?[b,a,ans+1]:[ans+10,(t-1)*10+Math.abs(u-ones),ans-10],tips,
      junior?[a+' − '+b+' = '+ans+T(' books',' 本書')]:
      [(10+u)+' − '+ones+' = '+(10+u-ones),(t-1)+' − 1 = '+(t-2)+T(' tens',' 個十'),a+' − '+b+' = '+ans+T(' books',' 本書')],
      step=>{
        if(junior){
          const gap=298/a
          for(let j=0;j<a;j++){
            const x=15+gap*(j+.5)
            icon('book',x,48,Math.min(1.43,gap/29))
            if(step&&j>=a-b)cross(x,48,12)
          }
          rect(10,72,308,11,4,'#b97745','#714326',2)
          text(a+' − '+b+' = '+(step===3?ans:'?'),164,103,22)
        }else{
          rods(a,20,54,step>0&&borrow,step>=2?b:0)
          text(step>0?(t-1)+' × 10 + '+(10+u):t+' × 10 + '+u,247,39,17,blue,120)
          text('− '+b,247,68,23,red)
          text(step===3?'= '+ans:T('Books left?','還有多少本？'),164,106,18)
        }
      },n=>n===a?T('That was the number before borrowing. Take away '+b+'.','這是借書前的數目。減去 '+b+'。'):n===b?T('Those are the books taken out. Count what stayed on the shelf.','這是借走的書。數數留在書架上的書。'):!junior&&n===ans+10?T('The rod changed into ten ones. Count it only once.','一條十棒已換成 10 個一，不能再多算一條。'):null)
  }
  function pairs(n){
    const ans=2*n
    return render('p1-pairs','garden',ans,[n,ans-2,n*3],[T('Each pair has two apples.','每對有兩個蘋果。'),T('Touch each pair as you count in twos.','逐對指着，兩個兩個地數。')],
      [Array(n).fill(2).join(' + ')+' = '+ans+T(' apples',' 個蘋果')],
      step=>{
        const gap=306/n
        for(let j=0;j<n;j++){
          const x=11+(j+.5)*gap
          band(x-27,22,54,52,'#fff9e6','#639460',12)
          row('apple',2,x-27,x+27,47,.7)
          if(step)text(j<n-1||step===3?2*(j+1):'?',x,98,20,teal)
        }
        if(!step)text(n+T(' pairs',' 對'),164,100,19)
      },v=>v===n?T('You counted the pairs. Each pair has two apples.','你數了蘋果的對數。每對有兩個蘋果。'):v===ans-2?T('One pair is still in the garden. Count it too!','果園還有一對，記得把它們也算進去！'):null)
  }
  function baskets(n,m){
    const ans=n*m,small=n<10,unit=T(' apples',' 個蘋果')
    const split=small?Math.ceil(n/2):10,rest=n-split
    return render(small?'p2-pack':m<10?'p3-pack':'p4-pack','garden',ans,[n+m,ans-m,ans-n],
      [T('Use equal groups. There are '+m+' in every basket.','每籃都有 '+m+' 個蘋果。用相同大小的組來數。'),
       T('Start with '+split+' baskets. '+split+' × '+m+' = '+split*m+'. Now add the other '+rest+' baskets.','先算 '+split+' 籃。'+split+' × '+m+' = '+split*m+'，再加上餘下 '+rest+' 籃。')],
      [split+' × '+m+' = '+split*m+'     '+rest+' × '+m+' = '+rest*m,split*m+' + '+rest*m+' = '+ans+unit],
      step=>{
        if(small){
          let cols=split,w=300/cols
          for(let j=0;j<n;j++){
            const x=164+w*((j%cols)+.5-((j<cols?cols:rest)/2)),y=j<cols?32:77
            band(x-36,y-12,72,30,step&&j<cols?'#95ddb1':'#f7c784','#844527',9)
            row('apple',m,x-34,x+34,y,.48)
            for(let off=-26;off<=26;off+=13)line(x+off,y+9,x+off,y+14,'#90542e',1)
          }
          text(n+' × '+m+' = '+(step===3?ans:'?'),164,110,18)
        }else{
          const col=16+296*split/n
          band(16,36,296,50,'#ffe5a4','#4c6640')
          if(step){
            rect(17,37,col-17,48,8,'#88d6b3')
            line(col,36,col,86,teal,2.1)
            text(split,(16+col)/2,62,21,ink,col-23)
            text(rest,(312+col)/2,62,21,ink,306-col)
          }else{
            icon('apple',63,61,.91);text(m+T(' in each',' 個一籃'),178,62,18)
          }
          bracket(16,32,312,n+T(' baskets',' 籃'),-1)
          text(step===3?ans+unit:step>0?split+' × '+m+' + '+rest+' × '+m:n+' × '+m+' = ?',164,106,18)
        }
      },v=>v===n+m?T('That adds baskets and apples. Count '+m+' apples for every basket.','這樣把籃數和每籃的蘋果數相加了。每一籃都有 '+m+' 個。'):v===ans-m?T('That fills '+(n-1)+' baskets. The last one needs '+m+' more.','這只裝了 '+(n-1)+' 籃。最後一籃還要 '+m+' 個。'):null)
  }
  function boxes(a,b,c){
    const sum=a+b,ans=sum*c
    return render('p3-boxes','honey',ans,[sum,a+b*c,a*b*c],
      [T('Put both flower colours into one box first.','先把兩種顏色的花放進同一盒。'),
       T('One box has '+sum+' flowers. Use that group '+c+' times.','每盒有 '+sum+' 朵花。共有 '+c+' 盒。')],
      [a+' + '+b+' = '+sum+T(' in each box',' 朵（每盒）'),sum+' × '+c+' = '+ans+T(' flowers',' 朵花')],
      step=>{
        band(13,8,225,78,step?'#fffefa':'#fff2cc','#9f5b35')
        row('red',a,21,231,29,.7);row('yellow',b,21,231,64,.7)
        text('× '+c,279,46,25)
        text((step>=2?sum:'('+a+' + '+b+')')+' × '+c+' = '+(step===3?ans:'?'),164,106,21,teal)
      },n=>n===sum?T('That is just one box. There are '+c+' identical boxes.','這是一盒的數目。共有 '+c+' 盒，每盒一樣多。'):
       n===a+b*c?T('Every box has red flowers too. Multiply both colours by '+c+'.','每盒都有紅花。兩種顏色的花都要乘 '+c+'。'):null)
  }
  function shelves(total,groups,equation){
    const ans=total/groups,many=groups>8,first=groups*10,left=total-first
    return render(equation?'p6-missing':many?'p4-shelves':'p3-shelves','library',ans,
      equation?[total-groups,groups,ans+1]:[ans+1,ans-1,groups],
      equation?[T('The same x goes on every shelf. Together they make '+total+'.','每層的 x 都相同，加起來是 '+total+'。'),
        T('Undo × '+groups+'. Divide both sides by '+groups+'.','要抵消乘 '+groups+'，等式兩邊都除以 '+groups+'。')]:
      [T('Share ten books per shelf first.','先給每層各放 10 本書。'),
       T('That uses '+first+' books. Share the remaining '+left+' across '+groups+' shelves.','已放了 '+first+' 本，餘下 '+left+' 本平均放在 '+groups+' 層。')],
      equation?[groups+'x = '+total,'x = '+total+' ÷ '+groups+' = '+ans,groups+' × '+ans+' = '+total+' ✓']:
        [total+' − '+first+' = '+left,left+' ÷ '+groups+' = '+(ans-10),'10 + '+(ans-10)+' = '+ans+T(' per shelf',' 本（每層）')],
      step=>{
        bracket(16,33,312,total+T(' books',' 本書'),-1)
        if(many){
          parts(groups,groups,16,38,296,41,(j,x,y,w)=>{
            text(step===3?ans:step?'10':'?',x,y,Math.min(w,16),ink,w)
          })
        }else{
          parts(groups,groups,16,38,296,41,(j,x,y)=>{
            if(!equation&&step===0){
              icon('books',x-11,y,.7);text('?',x+12,y,20)
            }else text(step===3?ans:equation?'x':'10 + ?',x,y,19)
          })
        }
        const label=equation?groups+(step===3?' × '+ans:'x')+' = '+total:
          step===0?groups+T(' equal shelves',' 層，每層一樣多'):step===3?groups+' × '+ans+' = '+total:total+' − '+first+' = '+(step===2?left:'?')
        text(label,164,102,18,teal)
      },n=>{
        const trial=n*groups
        return n+' × '+groups+' = '+trial+T(trial<total?'. '+(total-trial)+' books still need a shelf.':'. That needs '+(trial-total)+' extra books.',trial<total?'，還有 '+(total-trial)+' 本未放好。':'，要多用 '+(trial-total)+' 本。')
      })
  }
  function rows(a,b){
    const tens=b/10,ans=a*b
    return render('p4-rows','honey',ans,[ans/10,ans-b,ans+10],
      [T('Each flower symbol stands for ten flowers.','一個花朵圖案代表 10 朵花。'),
       T('There are '+a+' rows of '+tens+' symbols. Multiply the number of symbols by 10.','共有 '+a+' 行，每行 '+tens+' 個圖案。把圖案總數乘 10。')],
      [a+' × '+tens+' = '+a*tens+T(' tens',' 個十'),a*tens+' × 10 = '+ans+T(' flowers',' 朵花')],
      step=>{
        const dx=Math.min(18,144/tens),dy=Math.min(21,106/a)
        for(let i=0;i<a;i++){
          const y=62+(i-(a-1)/2)*dy
          if(step&&i===0)rect(10,y-dy/2,163,dy,4,'#fffbee','#126b50',1.5)
          for(let j=0;j<tens;j++)icon('red',91+dx*(j-(tens-1)/2),y,Math.min(dx,dy)/33)
        }
        icon('red',210,31,.68);text('= 10',258,31,19)
        text(a+' × '+b,248,65,20)
        text(step===3?'= '+ans:step?'= ('+a+' × '+tens+') × 10':'= ?',248,97,17,teal,144)
      },v=>v===ans/10?T('You found the number of symbols. Each one means ten flowers.','你算出了圖案的數目，每個圖案代表 10 朵花。'):null,10)
  }
  function jars(a,b){
    const ans=rnd(a*b),tenths=Math.round(a*10)
    return render('p5-honey','honey',ans,[tenths*b,rnd(a+b),rnd(ans-a)],
      [T('Read one jar in tenths of a kilogram.','先把一罐蜂蜜的重量改寫成以十分之一公斤為單位。'),
        T('One jar is '+tenths+' tenths. Multiply by '+b+', then divide by 10 for kg.','一罐有 '+tenths+' 個十分之一公斤。先乘 '+b+'，再除以 10 換回公斤。')],
      [tenths+' × '+b+' = '+tenths*b+T(' tenths','（十分之一公斤）'),tenths*b+' ÷ 10 = '+ans+' kg'],
      step=>{
        row('honey',b,15,313,38,1.4)
        if(step)text(a+' kg = '+tenths+' × 0.1 kg',164,80,17,teal)
        text(a+' kg × '+b+' = '+(step===3?ans:'?')+' kg',164,step?105:91,20)
      },n=>n===tenths*b?T('That number counts tenths. Ten tenths make 1 kg.','這是十分之一公斤的數目。10 個十分之一公斤才是 1 公斤。'):
        n===rnd(a+b)?T('The jars are equal groups. Add '+a+' kg once for every jar.','每罐一樣重。每多一罐，就多 '+a+' 公斤。'):null,.1)
  }
  function fraction(total,n,take,kind){
    const page=kind==='library',one=total/n,ans=one*take
    const noun=page?T(' pages',' 頁'):T(' apples',' 個蘋果')
    return render(page?'p5-pages':'p5-harvest',kind,ans,
      [one,total-one* (page?1:0),one*(n-take),ans+1],
      [T('The denominator '+n+' tells us to make '+n+' equal parts.','分母是 '+n+'，把全部平均分成 '+n+' 份。'),
       T('Start with '+total+' ÷ '+n+'. '+(take>1?'Use '+take+' of those parts.':'Keep just one part.'),'先算 '+total+' ÷ '+n+'，再取其中 '+take+' 份。')],
      [total+' ÷ '+n+' = '+one+T(' in one part','（一份）'),take>1?one+' × '+take+' = '+ans+noun:'1/'+n+T(' of ',' × ')+total+' = '+ans+noun],
      step=>{
        bracket(16,32,312,total+noun,-1)
        parts(n,take,16,37,296,48,(j,x,y,w,on)=>{
          if(step===3||step===2&&j===0)text(one,x,y,20)
          else if(on)icon(page?'books':'apple',x,y,.84)
          else text('?',x,y,19,blue)
        })
        const end=16+296*take/n
        bracket(16,89,end,step===3?ans:take+'/'+n,1,teal,18)
      },v=>take>1&&v===one?T('That is only one part. Count all '+take+' green parts.','這只是一份。要算出 '+take+' 份綠色部分。'):v===total?
        T('That is the whole. Only take the green parts.','這是全部，只取綠色部分。'):v===total-ans?T('That counts the unmarked parts. Use the part with the picture.','這是沒有圖案的部分。請算有圖案的部分。'):null)
  }
  function percent(total,pct){
    const take=pct/10,one=total/10,ans=one*take
    return render('p6-share','honey',ans,[total-ans,one,pct,ans+one],
      [T('Divide all the jars into ten equal groups. Each is 10%.','把全部蜂蜜平均分成 10 組，每組是 10%。'),
       T('One group has '+one+' jars. How many are in '+take+' groups?','每組有 '+one+' 罐，'+take+' 組共有多少罐？')],
      [total+' ÷ 10 = '+one+T(' jars per group',' 罐（每組）'),one+' × '+take+' = '+ans+T(' jars given away',' 罐（送出）')],
      step=>{
        bracket(16,32,312,total+T(' jars',' 罐')+' = 100%',-1)
        parts(10,take,16,38,296,46,(j,x,y,w,on)=>{
          if(step===3||step===2&&j===0)text(one,x,y,18)
          else if(on)icon('honey',x,y,.66)
          else text('·',x,y,22)
        })
        const edge=16+take*29.6
        bracket(16,88,edge,step===3?ans:pct+'%',1,teal)
        text(step?'10% × '+take:T('10 groups','共 10 組'),(edge+314)/2,106,16,ink,312-edge)
      },v=>v===total-ans?T('Those jars stay here. Count the highlighted groups.','這是留下的罐數。數一數塗色的組別。'):
        v===one?T('This is 10%. We need '+take+' such groups.','這是 10%。我們需要這樣的 '+take+' 組。'):v===pct?T('The percentage gives the share. Find one tenth of the jars first.','百分率表示所佔部分。先求全部罐數的十分之一。'):null)
  }
  function increase(total){
    const gain=total/4,ans=gain*5
    return render('p6-more','garden',ans,[gain,total+25,total-gain,total],
      [T('The first four parts make the original harvest. Add one equal part.','原來的收成佔四份，再加同樣大的一份。'),
       T('Find the increase with '+total+' ÷ 4. Add this to '+total+'.','增加量是 '+total+' ÷ 4。再把它加上原來的 '+total+'。')],
      [total+' ÷ 4 = '+gain+T(' extra apples',' 個（增加量）'),total+' + '+gain+' = '+ans+T(' apples',' 個蘋果')],
      step=>{
        bracket(14,34,254,total+T(' apples',' 個蘋果')+' · 100%',-1)
        text('+25%',284,16,17,red,58)
        parts(5,j=>j<4?'#a3dec4':'#ffd675',14,39,300,45,(j,x,y)=>{
          if(step===3||step===2&&j<4)text(gain,x,y,20,j<4?ink:red)
          else if(step===1)text('¼',x,y,23,j<4?teal:red)
          else if(j===4)text('+ ?',x,y,19,red)
          else icon('apple',x,y,.92)
        })
        bracket(14,88,314,step===3?ans+T(' apples',' 個蘋果'):T('New total?','新的總數？'),1,teal)
      },n=>n===gain?T('That is the increase alone. Include the original '+total+' apples.','這只是增加量。還要加上原來的 '+total+' 個蘋果。'):
        n<total?T('The harvest grew. Your total must be greater than '+total+'.','收成增加了。新的總數一定大於 '+total+'。'):
        T(n+' means adding '+(n-total)+'. The extra part must be one quarter of '+total+'.',n+' 即增加 '+(n-total)+' 個。增加量應是 '+total+' 的四分之一。'),5)
  }

  function readCard(card,i,y){
    if(!card||typeof card.work!=='string'||!Number.isFinite(card.ans)||!Array.isArray(card.options))return
    const nums=card.work.match(/\d+(?:\.\d+)?/g)?.map(Number)
    if(!nums||nums.length<2||nums.some(x=>!Number.isFinite(x)||x<=0||x>500))return
    const [a,b,c]=nums
    let model
    if(i===0){
      if(y<=2&&card.lesson===(y===1?'add':'p2-carry'))model=add(a,b,y===1)
      if(y===3&&card.lesson==='p3-brackets'&&c)model=boxes(a,b,c)
      if(y===4&&card.lesson==='p4-tensproduct')model=rows(a,b)
      if(y===5&&card.lesson==='p5-decwhole')model=jars(a,b)
      if(y===6&&card.lesson==='p6-percentamount')model=percent(a,b)
    }else if(i===1){
      if(y<=2&&card.lesson===(y===1?'takeaway':'p2-borrow'))model=subtract(a,b,y===1)
      if([3,4,6].includes(y)&&['p3-shareplaces','p4-dividecolumns','p6-coefficients'].includes(card.lesson))model=shelves(a,b,y===6)
      if(y===5&&card.lesson==='p5-fractionof')model=fraction(a,b,1,'library')
    }else if(i===2){
      if(y===1&&card.lesson==='twos'&&nums.every(x=>x===2))model=pairs(nums.length)
      if([2,3,4].includes(y)&&['p2-equalgroups','p3-splitproduct','p4-splitproduct'].includes(card.lesson))model=baskets(a,b)
      if(y===5&&card.lesson==='p5-fractionof'&&c)model=fraction(a,b,c,'garden')
      if(y===6&&card.lesson==='p6-percentincrease'&&b===125)model=increase(a)
    }
    if(model?.ans===card.ans&&card.options.length===3&&card.options.filter(v=>v===card.ans).length===1)return model
  }
  function prepare(list,y){
    for(const [i,card] of list.entries()){
      const m=readCard(card,i,y)
      if(m)card.options=VillageCoach.options(m.ans,m.wrong,m.step)
    }
    return list
  }
  function open(i){
    if(i<0||i>2||!Number.isInteger(i))return false
    const card=cards[i],model=readCard(card,i,year)
    if(!model)return false
    VillageCoach.playPuzzle({
      model,card,index:i,title:places[i].name[+zh],completed:won.has(i),
      review:T('You already found this jar.','你已收集了這罐蜂蜜。'),
      ask:card.ask[+zh].replaceAll('Bear',nameOf(buddy)).replaceAll('棕熊',nameOf(buddy)),
      lesson:link(year===1?'learn.html':'p'+year+'-learn.html',{path:card.path,lesson:card.lesson,stage:'learn'}),
      commit(){
        won.add(i);celebrate=1.8;reward();ui()
        return '🍯 '+won.size+'/3 · '+milestone()
      },
      after(done){
        if(won.size===3){
          done.textContent=T('Picnic time!','去野餐！');done.onclick=()=>openCard(-2)
        }else{
          const next=goal
          done.textContent=T('Next · ','下一站 · ')+places[next].name[+zh]+' ›'
          done.onclick=()=>{visit(next);openCard(next)}
        }
      }
    })
    return true
  }
  return {readCard,prepare,open}
})()
