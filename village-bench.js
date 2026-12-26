// Optional hands-on pictures. They never record an answer, consume a turn or pay a reward.
// The experiment uses the problem's original quantities, independently of its answer choices.
window.VillageBench=window.VillageJobs&&(()=>{
  'use strict'
  const {teal,ink,gold,red,blue,text,band,parts,row,icon,rnd,bracket}=VillageCoach
  const {jar,crate,coins,bun,boat,lantern,sparkle,clockLabel,clock,plank}=VillageJobs
  const signal='#b75127'
  const words=(n,s)=>n+' '+s+(n===1?'':'s')
  function card(verb,limit,step,read,draw,fast=0){
    return {verb,limit,step,read,draw,fast}
  }
  function tag(value,y=104,edge=teal){
    band(12,y-14,304,28,'#fffdf4',edge,10)
    text(value,164,y,18,edge,290)
  }
  function honey(y,k){
    if(y===1){
      const {a,b}=k
      return card(T('Add a spoon','加一匙'),a-b,'1',n=>T(b+' plus '+n+' makes '+(b+n)+'. Match the jar with '+a+'.',b+' 加 '+n+' 是 '+(b+n)+'。試試和 '+a+' 一樣多。'),n=>{
        jar(77,45,1.47,1,a)
        jar(251,45,1.47,(b+n)/a,a)
        const py=45-15*1.47
        g.save();g.setLineDash([5,4])
        line(107,py,221,py,teal,2.3);g.restore()
        text(a,28,47,20,ink,43)
        text(b+n,301,47,20,ink,43)
        text(n===a-b?'=':'>',164,49,29,teal)
        tag(b+' + '+n+' = '+(b+n))
      })
    }
    const {n,extra,total,unit}=k
    const d=[0,0,1,1,100,.1,20][y],avail=rnd(total-extra),max=Math.round(avail/d/n)
    const give=i=>rnd(i*d)
    const each=i=>give(i)+(y===2&&i===1?T(" spoon"," 匙"):unit)
    const left=i=>rnd(avail-give(i)*n)
    const first=extra?total+' − '+extra+' = '+avail+unit:avail+unit
    return card(T('Pour equally','平均分'),max,d+(y===2?T(' each',' 匙'):unit),i=>
      T(first+' to share. '+each(i)+' per jar. '+left(i)+unit+' left.',first+' 平均分，每罐 '+each(i)+'，餘下 '+left(i)+unit+'。'),i=>{
      text(first,164,14,17,ink,302)
      for(let j=0;j<n;j++){
        const x=14+300/n*(j+.5)
        jar(x,55,1,i/max,y===2?max:0)
        text(give(i),x,56,17,ink,38)
      }
      tag(n+' × '+give(i)+' = '+rnd(n*give(i))+unit+T(' · Left ',' · 餘下 ')+left(i)+unit)
    },max>12?5:0)
  }
  function apple(y,k){
    if(y===1){
      const {a,b}=k
      return card(T('Pick apples','摘蘋果'),a-b,'1',n=>T((n+b)+' apples for '+a+' guests. Picked '+n+' more.',(n+b)+' 個蘋果給 '+a+' 位客人。摘了 '+n+' 個。'),n=>{
        const width=300/a
        for(let j=0;j<a;j++){
          const x=14+width*(j+.5)
          oval(x,49,Math.min(20,width*.44),22,'#fffef1',j<b?ink:teal,2)
          if(j<n+b)icon('apple',x,47,.83)
          if(j>=b)text(j<n+b?'+1':'?',x,17,16,teal,width-1)
        }
        tag(b+' + '+n+' = '+(b+n)+T('   ·   Need ','   ·   需要 ')+a)
      })
    }
    if(y<=4){
      const {n,total,saved}=k
      const limit=Math.floor((total-saved)/n)
      const left=j=>total-saved-j*n
      const read=j=>y===3?T(words(j,'full basket')+'. '+words(left(j),'apple')+' left.',j+' 籃已滿，餘下 '+left(j)+' 個蘋果。'):
        T(j+' in each of '+n+' baskets. '+left(j)+' apples left to share.',n+' 籃各有 '+j+' 個，要分的蘋果還有 '+left(j)+' 個。')
      return card(y===3?T('Pack baskets','裝滿籃子'):T('Share apples','分蘋果'),limit,y===3?T('1 basket','1 籃'):T('1 each','每籃 1 個'),read,j=>{
        const prefix=saved?total+' − '+saved+' = '+(total-saved):String(total)
        text(prefix+T(' to pack',' 個待分裝'),164,14,17,ink,296)
        if(y===3){
          const dx=Math.min(42,286/Math.min(limit,7))
          for(let m=0;m<limit;m++){
            let x=164-(Math.min(limit,7)/2-.5-m%7)*dx
            const py=limit>7?41+Math.floor(m/7)*31:56
            if(m<j){
              crate(x-16,py-7,32,19)
              text(n,x,py+2,14,ink,27)
            }else rect(x-16,py-10,32,21,5,'#fffde9','#71867e',1.5)
          }
        }else{
          let width=300/n
          for(let a=0;a<n;a++){
            let x=14+(a+.5)*width
            if(j>0)icon('apple',x,41,.83)
            crate(x-18,49,36,28)
            text(j,x,62,18,ink,31)
          }
        }
        tag(j+' × '+n+' = '+(n*j)+T('   ·   Left ','   ·   餘下 ')+left(j))
      },limit>=12?5:0)
    }
    const {denom,take,total,rest}=k
    if(y===5){
      const size=total/denom
      return card(T('Make juice','榨果汁'),denom,T('1 part','1 份'),p=>T(p+' of '+denom+' parts used. '+(total-p*size)+' apples left.',denom+' 份用了 '+p+' 份。餘下 '+(total-p*size)+' 個蘋果。'),p=>{
        text(p+'/'+denom+T(' for juice',' 用來榨汁'),164,16,17,ink,300)
        parts(denom,p,14,32,300,46,(i,x,cy,w,on)=>{
          if(on){line(x-11,cy-9,x+11,cy+9,red,2);line(x-11,cy+9,x+11,cy-9,red,2)}
          else text(size,x,cy,20,ink,w-3)
        },'#ffde9a')
        tag(total+' − '+p+' × '+size+' = '+(total-p*size))
      })
    }
    const groups=denom-take,per=rest/groups
    return card(T('Build the whole','拼出整體'),denom,100/denom+'%',p=>T(words(p,'part')+' of '+per+' apples. '+(p*per)+' so far.',p+' 份，每份 '+per+' 個，合共有 '+(p*per)+' 個蘋果。'),p=>{
      const w=300/denom
      bracket(14,30,14+w*groups,rest+' = '+(100-100/denom)+'%',-1)
      parts(denom,j=>j<p?j<groups?'#a6e3ac':'#ffce78':false,14,39,300,37,(j,x,cy,b,on)=>text(on?per:'?',x,cy,19,ink,b-3))
      tag(p*100/denom+'%    ·    '+p+' × '+per+' = '+p*per)
    })
  }
  function market(y,k,m){
    const {price,count,fruit,paid,reduction}=k,cash=m.label
    if(y===1){
      return card(T('Pay with coins','用硬幣付錢'),paid,'$1',n=>T('Put down $'+n+'. You have $'+(paid-n)+' left. The bun costs $'+price+'.','付了 $'+n+'，還有 $'+(paid-n)+'。麵包售 $'+price+'。'),n=>{
        icon(bun,33,40,1.15)
        text(cash(price),33,74,18,ink,48)
        for(let i=0;i<paid;i++){
          const x=94+i%5*45,z=i<5?24:64
          if(i<n){oval(x,z,16,16,'#e8deca','#977557',1.3);text('✓',x,z,18,teal,26)}
          else coins(x,z,1)
        }
        tag(cash(paid)+' − '+cash(n)+' = '+cash(paid-n))
      })
    }
    const costs=[...Array(count).fill(price),...(fruit?[fruit]:[]),...(reduction?[-reduction]:[])]
    const total=n=>rnd(costs.slice(0,n).reduce((a,b)=>a+b,0))
    const remain=n=>rnd(paid-total(n))
    const rebate=y===6?T('20% off','八折'):T('Coupon','現金券')
    const cue=(n)=>n===0?T('Start with ','帶來 ')+cash(paid):n<=count?n+' × '+cash(price):fruit?
      T('Apple +','蘋果 +')+cash(fruit):rebate+' −'+cash(reduction)
    return card(T('Try shopping','試試購物'),costs.length,T('Next','下一步'),n=>
      cue(n)+T('. Bill ', '。共 ')+cash(total(n))+(n===costs.length?T('. Money left ', '。餘下 ')+cash(remain(n)):''),n=>{
      const width=300/costs.length
      for(let j=0;j<costs.length;j++){
        const x=14+(j+.5)*width
        band(x-width/2+2,8,width-4,44,j<n?'#fcf9dd':'#dae4e6',j<n?teal:'#809591',7)
        if(j<count||fruit)icon(j<count?bun:'apple',x,29,Math.min(.94,width/46))
        else text('−',x,28,24,ink,width-7)
        if(j<n){oval(x+width/2-9,48,8,8,teal);text('✓',x+width/2-9,48,13,'white',15)}
      }
      text(cue(n),164,72,18,ink,294)
      tag(n===costs.length?cash(paid)+' − '+cash(total(n))+' = '+cash(remain(n)):T('Bill so far  ·  ','小計  ·  ')+cash(total(n)))
    })
  }
  function harbour(y,k){
    if(y<=4){
      const {start,leg,wait}=k
      const every=[0,60,30,5,5][y],length=wait+leg,stops=length/every
      const display=n=>y===1?n+T(n===1?' hour':' hours',' 小時'):n*every+T(' min',' 分鐘')
      return card(T('Move the clock','撥時鐘'),stops,display(1),n=>
        T('Left at '+clockLabel(start)+'. Time passed: '+display(n)+'. The clock reads '+clockLabel(start+every*n)+' now.',
        '出發時間 '+clockLabel(start)+'。經過 '+display(n)+'，現在是 '+clockLabel(start+every*n)+'。'),n=>{
        clock(65,45,start,36)
        clock(263,45,start+n*every,36)
        text(display(n),164,21,17,ink,108)
        const p=n/stops
        line(114,65,214,65,'#688aa4',3)
        line(114,65,114+100*p,65,teal,4)
        icon(boat,122+84*p,49,.77)
        tag(clockLabel(start)+'  +  '+display(n)+'  →  '+clockLabel(start+n*every))
      },y>=3?3:0)
    }
    const {a,b,rate,mins}=k
    const total=y===6?mins/10:2
    const distance=n=>y===6?rate*n/6:rnd(n?a+(n===2?b:0):0)
    const journey=n=>y===6?n*10+T(' min',' 分鐘')+' · '+distance(n)+' km':
      n===2?a+' + '+b+' = '+distance(n)+' km':n===1?a+' km':'0 km'
    return card(T('Sail','試航'),total,y===6?T('10 min','10 分鐘'):T('1 leg','一段'),n=>
      journey(n)+T(' travelled. ',' 已航行。')+(y===6?T('Speed ','船速 ')+rate+' km/h.':T('Two parts of one trip.','全程有兩段航程。')),n=>{
      const d=distance(total)
      const point=s=>26+276*distance(s)/d
      for(let j=0;j<total;j++){
        const lo=point(j),hi=point(j+1)
        text(rnd(distance(j+1)-distance(j))+' km',(lo+hi)/2,16,15,ink,hi-lo-6)
        line(lo,72,hi,72,j<n?teal:'#719eb6',5)
        line(lo,65,lo,79,ink,2)
      }
      line(302,65,302,79,ink,2)
      icon(boat,point(n),48,.96)
      tag(journey(n))
    })
  }
  function school(y,k){
    if(y<=2){
      const {start,gap}=k
      return card(T('Jump along','跳幾步'),4,'+'+gap,j=>T('Jump '+j+'. The lantern reads '+(start+gap*j)+'.','第 '+j+' 步，花燈的數字是 '+(start+gap*j)+'。'),j=>{
        line(10,24,318,24,ink,2)
        for(let i=0;i<5;i++){
          const x=40+62*i
          lantern(x,48,1.12,'#ffa54f',i<=j,i===3&&j<3?'?':String(start+gap*i))
          if(i===j)sparkle(x,13,.6)
        }
        tag(j?(start+gap*(j-1))+' + '+gap+' = '+(start+gap*j):T('Start at ','由這個數開始 ')+start)
      })
    }
    if(y===3){
      const {count,each,extra}=k
      const sum=n=>n>count?each*count+extra:each*n
      return card(T('Count stars','數星星'),count+1,T('Next','下一步'),n=>
        T(words(Math.min(count,n),'lantern')+' and '+words(n>count?extra:0,'single star')+' counted. '+sum(n)+' stars so far.',
          '已數了 '+Math.min(count,n)+' 盞燈和 '+(n>count?extra:0)+' 顆單星，共 '+sum(n)+' 顆星。'),n=>{
          const step=245/count
          for(let i=0;i<count;i++){
            const x=8+step*(i+.5)
            lantern(x,30,.98,'#ffc86b',i<n,''+each)
            if(i<n){
              for(let j=0;j<each;j++)sparkle(x+(j%3-1)*14,61+14*Math.floor(j/3),.47)
            }
          }
          band(259,8,55,75,n>count?'#ffe9a9':'#fffdf6')
          for(let j=0;j<extra;j++)sparkle(277+20*(j%2),26+20*Math.floor(j/2),.67,n>count?gold:'#d0d9df')
          tag(Math.min(n,count)+' × '+each+(n>count?' + '+extra:'')+' = '+sum(n))
        })
    }
    if(y===4){
      const {a,b}=k
      const span=Array.from({length:b},(_,i)=>a*(i+1)).find(v=>v%b===0)
      const even=n=>n===0?T('Start together','同時開始'):n%a===0&&n%b===0?T('Together again','再次同時亮起'):n%a===0?T('Top light','上面的燈'):n%b===0?T('Bottom light','下面的燈'):T('Neither light','兩燈都沒亮')
      return card(T('Test the lights','試花燈'),span,T('1 sec','1 秒'),n=>T(words(n,'second')+'. ',n+' 秒。')+even(n),n=>{
        for(const [i,t] of [a,b].entries()){
          const cy=24+40*i
          lantern(32,cy,.87,i===0?'#ffb438':'#8adacf',n%t===0,''+t)
          line(68,cy,303,cy,'#476878',2)
          for(let j=0;j<=span;j+=t){
            const x=68+235*j/span
            oval(x,cy,5.4,5.4,j<=n?gold:'#fff',ink,1.5)
            if(j===n)oval(x,cy,9,9,null,blue,2)
          }
        }
        line(68+235*n/span,8,68+235*n/span,81,red,2)
        tag(n+T(' s  ·  ',' 秒  ·  ')+even(n))
      },a)
    }
    if(y===5){
      const {a,b,count}=k,width=298,countX=n=>15+n*width/count
      return card(T('Light the panes','點亮小格'),count,T('1 pane','1 格'),n=>
        T('Target '+b+'/'+a+'. The lower strip has '+n+' of '+count+' panes lit.','目標是 '+b+'/'+a+'。下方共 '+count+' 格，亮起 '+n+' 格。'),n=>{
        parts(a,b,15,12,width,28,null,'#ffe17e')
        parts(count,n,15,49,width,28,null,'#8bdcd2','#fff',.4)
        line(countX(b*count/a),7,countX(b*count/a),82,signal,2.8)
        tag(b+'/'+a+'  '+(n*a===count*b?'=':n*a<count*b?'>':'<')+'  '+n+'/'+count)
      },count/a)
    }
    const {starVal,sum}=k
    return card(T('Balance it','配對數值'),sum,'1',n=>T('Try '+n+' for the lantern. Including a star makes '+(n+starVal)+'. Aim for '+sum+'.','把花燈設為 '+n+'，加上星星是 '+(n+starVal)+'。目標是 '+sum+'。'),n=>{
      sparkle(51,26,.95);sparkle(83,26,.95)
      text('= '+2*starVal,132,26,18,ink,54)
      text('→',174,26,22,ink,25)
      sparkle(210,26,.95)
      text('= '+starVal,263,26,18,ink,65)
      lantern(51,67,.93,'#ffa43b',true,''+n)
      text('+',91,67,20,ink,28)
      sparkle(126,67,.96)
      text('= '+(n+starVal),176,67,18,ink,50)
      text(n+starVal===sum?'=':n+starVal<sum?'<':'>',229,67,20,teal,23)
      text(sum,266,67,19,ink,46)
      tag(n+' + '+starVal+' = '+(n+starVal))
    },5)
  }
  function oak(y,k){
    if(y===1){
      const {n}=k
      return card(T('Lay blocks','排積木'),n,T('1 block','1 塊'),p=>T(words(p,'block')+' laid end to end. '+words(n-p,'space')+' left.','首尾相接排了 '+p+' 塊，還有 '+(n-p)+' 個空位。'),p=>{
        plank(14,9,300,25)
        parts(n,p,14,42,300,36,(i,x,cy,w,on)=>{if(on)text(i+1,x,cy,19,ink,w-4)},'#ffd878')
        tag(T('Blocks so far · ','已排積木 ')+p)
      })
    }
    if(y===2){
      const {a,b}=k
      return card(T('Use a ruler','用尺量'),b-a,'1 cm',n=>T('Start at '+a+' cm. Move '+n+' cm to reach '+(a+n)+' cm.','從 '+a+' cm 開始，走過 '+n+' cm，到達 '+(a+n)+' cm。'),n=>{
        const pos=i=>22+284*i/b
        plank(pos(a),8,pos(b)-pos(a),23)
        band(10,37,308,43,'#ffeba9',ink,5)
        for(let j=0;j<=b;j++){
          line(pos(j),38,pos(j),52,ink,2)
          text(j,pos(j),66,14,ink,284/b-1)
          if(j<b)line((pos(j)+pos(j+1))/2,38,(pos(j)+pos(j+1))/2,45,ink,1)
        }
        if(n>0)line(pos(a),25,pos(a+n),25,teal,5)
        for(let u of [a,a+n])line(pos(u),16,pos(u),48,signal,2.5)
        tag((a+n)+' − '+a+' = '+n+' cm')
      })
    }
    if(y===3){
      const {total,extra}=k
      return card(T('Cut the trim','剪飾邊'),extra,'1 mm',n=>T('Cut '+n+' mm from '+total+' mm. '+(total-n)+' mm left.','從 '+total+' mm 剪去 '+n+' mm，餘下 '+(total-n)+' mm。'),n=>{
        const low=total-30,pos=i=>22+(i-low)*284/30
        const end=pos(total-n)
        text(T('Last 30 mm','最後 30 mm'),164,15,16,ink,285)
        plank(13,31,293,26)
        if(n>0)rect(end,30,306-end,28,0,'#fffdf0c9')
        for(let i=low;i<=total;i++){
          line(pos(i),55,pos(i),i%10===0?39:49,ink,1.6)
          if(i%10===0)text(i,pos(i),73,16,ink,49)
        }
        line(end,25,end,59,red,3)
        tag(total+' − '+n+' = '+(total-n)+' mm')
      },10)
    }
    if(y===4){
      const {a,b,c,d}=k
      const free=n=>a*n-c*Math.min(n,d)
      return card(T('Count rows','逐行數'),b,T('1 row','1 行'),n=>T(words(n,'row')+' measured. '+free(n)+' square metres free so far.','量了 '+n+' 行，合共有 '+free(n)+' 平方米空位。'),n=>{
        const u=74/b
        for(let i=0;i<a;i++)for(let j=0;j<b;j++){
          const taken=i<c&&j<d
          const x=20+i*u,z=7+j*u
          rect(x,z,u,u,1,taken?'#c1783c':j<n?'#9be3bd':'#fffdf9',ink,.9)
          if(taken)line(x+3,z+3,x+u-3,z+u-3,'#66321a',1.7)
        }
        text('1 m²',255,22,17,ink,83)
        const cells=n>0?n>d?a:a-c:0
        text(n?T('Row '+n,'第 '+n+' 行'):T('Start','開始'),255,47,17,ink,88)
        text('+ '+cells+' m²',255,69,17,teal,94)
        tag(n+' × '+a+' − '+Math.min(n,d)+' × '+c+' = '+free(n)+' m²')
      })
    }
    if(y===5){
      const {b,h}=k
      const steps=[T('One triangle','一個三角形'),T('Add a matching triangle','拼上相同的三角形'),T('Take half the rectangle','取長方形的一半')]
      return card(T('Pair triangles','拼三角形'),2,T('Next','下一步'),n=>steps[n]+(n===0?'':n===1?' · '+b+' × '+h+' = '+b*h+' cm²':' · '+b*h+' ÷ 2 = '+b*h/2+' cm²'),n=>{
        const unit=70/h,x=173-unit*b/2,x2=x+unit*b
        const p='M'+x+' 80V10L'+x2+' 80Z'
        if(n>0)path('M'+x+' 10H'+x2+'V80Z',n===1?'#ffcf74':'#d6e2e0',ink,1.6)
        path(p,'#8bd6bb',ink,1.8)
        text(h+' cm',x-22,45,15,ink,42)
        text(b+' cm',x+unit*b*.47,70,15,ink,unit*b*.5)
        if(n===1)text('2',x2-unit*b*.25,28,18,ink,32)
        if(n>0)text('1',x+unit*b*.14,48,18,ink,24)
        tag(n===0?steps[0]:n===1?b+' × '+h+' = '+b*h+' cm²':b*h+' ÷ 2 = '+b*h/2+' cm²')
      })
    }
    const {a,b,c}=k
    return card(T('Stack layers','疊積木'),c,T('1 layer','1 層'),n=>T(words(n,'layer')+' built. '+a*b+' cubes in each layer. '+n*a*b+' cubes in all.', '已疊了 '+n+' 層，每層 '+a*b+' 塊，合共 '+n*a*b+' 塊。'),n=>{
      const dx=15,dz=4,h=10
      const x=78-dx*(a-b)*.5
      const cube=(xx,yy,z)=>{
        path('M'+xx+' '+yy+'l15 -4 15 4 -15 4Z','#fff3b9',ink,1.2)
        path('M'+xx+' '+yy+'l15 4 v10 l-15 -4Z',z%2?'#82d5bc':'#ffd375',ink,1.2)
        path('M'+(xx+15)+' '+(yy+4)+'l15 -4 v10 l-15 4Z',z%2?'#429f93':'#d88939',ink,1.2)
      }
      const height=72-(a+b)*dz
      for(let layer=0;layer<Math.max(n,1);layer++)for(let i=0;i<a;i++)for(let j=0;j<b;j++){
        const u=x+dx*(i-j),v=height+dz*(i+j+1)-layer*h
        if(!n)path('M'+u+' '+(v+h)+'l15 -4 15 4 -15 4Z','#fffdf5',ink,1.2)
        else cube(u,v,layer)
      }
      text(T('Per layer','每層'),249,18,15,ink,124)
      text(a+' × '+b+' = '+a*b,249,40,18,teal,130)
      text(T('Layers · ','層數 ')+n+' / '+c,249,68,16,ink,134)
      tag(a*b+' × '+n+' = '+a*b*n)
    })
  }
  function make(i,y,m){
    if(!m?.kit)return null
    return [honey,apple,market,harbour,school,oak][i](y,m.kit,m)
  }
  function install(model,pic,help,redraw){
    const i=VillageJobs.ids.findIndex(id=>model.code==='lantern-'+id+'-p'+year)
    if(i<0||!model.kit)return null
    const play=make(i,year,model)
    const tools=el('section',dlg)
    tools.dataset.coach='try'
    tools.className='benchPanel'
    tools.ariaLabel=play.verb
    tools.id='benchPanel';tools.hidden=true
    pic.after(tools)
    const hint=el('div',tools)
    hint.className='benchStatus';hint.setAttribute('role','status')
    hint.setAttribute('aria-atomic','true')
    const pad=el('div',tools);pad.className='benchKeys'
    let value=0
    const toggle=button(play.verb,()=>{
      if(!tools.hidden){close();redraw();return}
      tools.hidden=false
      toggle.setAttribute('aria-expanded','true')
      toggle.textContent=T('Hide tool','收起工具')
      update()
      ;(value<play.limit?more:less).focus({preventScroll:true})
      dlg.scrollTop=0
    },help)
    toggle.id='benchOpen'
    toggle.setAttribute('aria-controls',tools.id)
    toggle.setAttribute('aria-expanded','false')
    function press(n){
      if(tools.hidden)return
      value=Math.min(play.limit,Math.max(0,value+n))
      update()
    }
    const again=button('↺',()=>press(-value),pad)
    again.id='benchZero'
    again.title=again.ariaLabel=T('Start this picture again','重設圖畫')
    const less=button('−',()=>press(-1),pad)
    less.id='benchLess'
    less.title=less.ariaLabel=T('Undo one step','退回一步')
    const more=button(/^[0-9]/.test(play.step)?'+ '+play.step:play.step,()=>press(1),pad)
    more.id='benchMore'
    more.ariaLabel=play.verb+' · '+more.textContent
    const extra=i===0?(year===5?'0.5 L':year===6?'100 mL':'5 mL'):i===3?T('15 min','15 分鐘'):i===4&&year===4?play.fast+T(' s',' 秒'):i===5?'10 mm':String(play.fast)
    const jump=play.fast&&button('+'+extra,()=>{if(value+play.fast<=play.limit)press(play.fast)},pad)
    if(jump){
      jump.id='benchJump'
      jump.title=jump.ariaLabel=T('Take '+play.fast+' steps at once.','一次做 '+play.fast+' 步。')
    }
    function update(){
      if(tools.hidden)return
      const summary=play.read(value)
      hint.textContent=summary
      pic.ariaLabel=summary
      pic.dataset.step='try'
      tools.dataset.position=String(value)
      tools.dataset.limit=String(play.limit)
      pic.replaceChildren()
      art(pic,328,124,()=>VillageTrail.preserveSeed(()=>{
        rect(0,0,328,124,14,grad(0,124,...[
          ['#ffebaa','#fff7de'],['#d9f2c9','#fffdeb'],['#ffe8ae','#fffceb'],
          ['#c9eafa','#e5fbff'],['#e8e4ff','#fff3d8'],['#f3edda','#fcf9e6']
        ][i]))
        play.draw(value)
      }))
      // Keep focus on the same button at the ends for keyboard and screen reader users.
      for(let b of [again,less])b.setAttribute('aria-disabled',String(value===0))
      more.setAttribute('aria-disabled',String(value>=play.limit))
      if(jump)jump.setAttribute('aria-disabled',String(value+play.fast>play.limit))
    }
    function close(){
      tools.hidden=true
      toggle.setAttribute('aria-expanded','false')
      toggle.textContent=play.verb
      pic.ariaLabel=model.alt||model.ask
    }
    return {close}
  }
  return {make,install}
})()
