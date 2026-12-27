// Props for the four walk-in rooms. The pictures match the numbered objects used by actions56.
window.VillageRooms=window.VillageCraft&&(()=>{
  'use strict'
  const V=VillageCraft, ink='#603824', paper='#fff7d7', teal='#12564e', sky='#78d4df'
  function label(x,y,size,s,color=paper){
    g.save();g.fillStyle=color;g.font='900 '+size+'px system-ui';g.textAlign='center';g.textBaseline='middle'
    g.fillText(s,x,y);g.restore()
  }
  function windowScene(x,trim){
    // Reuse the same time of day as the walk outside.
    const phase=phase33(),late=phase>1
    at(x,0,1,()=>{
      rect(-45,28,90,94,20,'#592e3359')
      rect(-44,22,88,94,21,grad(22,94,'#906143','#5b3923'),ink,2)
      const shades=[['#ffa982','#fffbd2'],['#78d4f2','#f2ffe2'],['#7468ab','#ffb177'],['#243274','#6ba2c7']]
      g.save()
      g.beginPath();g.roundRect(-37,29,74,80,16);g.clip()
      rect(-38,28,76,87,0,grad(28,87,...shades[phase]))
      oval(17,47,10,10,late?'#fff9d1':'#ffdf6b')
      if(late){
        oval(13,44,8,8,phase===2?'#92709e':'#344c87')
        for(let j=0;j<7;j++)star(-25+j*9,37+(j*17)%29,1.7+(j%2),'#fffcd7')
      }else{
        for(let d of [-1,0,1])oval(-19+d*9,53+Math.abs(d)*3,11,6,'#ffffffba')
      }
      oval(14,120,88,42,late?'#4b7978':'#9fcb68')
      for(let [a,b,c] of [[-27,98,17],[27,88,18],[-9,103,19]]){
        line(a,b,a,b+22,'#704532',4)
        oval(a,b,c,c,V.lit(a,b,c,...(late?['#61956f','#4e8869','#225462','#1b3c51']:['#bfe67d','#6fbc58','#429252','#277252'])))
      }
      g.restore()
      line(0,29,0,109,paper,5);line(-35,67,35,67,paper,5)
      rect(-47,108,94,9,3,grad(108,9,paper,'#cf824f'),ink,2)
      for(let d of [-1,1]){
        g.save();g.scale(d,1)
        path('M47 26H9Q14 52 34 63Q23 77 27 105Q38 101 48 111Z',trim,ink,1.7)
        path('M33 29Q29 47 39 62L36 99',null,'#fff7ca60',3)
        rect(31,61,17,6,2,'#ffda6c',ink,1)
        g.restore()
      }
      line(-48,24,48,24,ink,4)
      for(let d of [-1,1])oval(d*50,24,4,4,'#e9b053',ink,1.5)
    })
  }
  function rug(i,trim){
    const colors=['#b44436','#27614f','#305680',trim]
    const edge=['#e69344','#73c7b2','#7eccd6','#e59a64']
    const c=colors[i]
    oval(214,251,157,44,'#341a2147')
    for(let j=0;j<11;j++){
      let v=(j-5)*6.7
      for(let d of [-1,1])line(210+d*(149-Math.abs(v)*.7),242+v,210+d*(161-Math.abs(v)*.7),242+v,'#fff0be',3)
    }
    oval(210,243,153,44,grad(199,88,c,c,'#663035'),ink,3)
    oval(210,242,143,38,null,'#ffdf98',2.6);oval(210,242,137,36,null,edge[i],1.8)
    for(let j=0;j<20;j++){
      let a=j*pi/10
      const x=210+122*Math.cos(a),y=242+27*Math.sin(a)
      path('M'+x+' '+(y-4)+'l7 4 -7 4 -7 -4Z',j%2?'#ffdf9eb3':edge[i])
    }
    at(210,242,.9,()=>{
      g.scale(1,.43)
      for(let d of [-1,1]){
        g.save();g.scale(d,1)
        path('M5 0Q51-42 84 0Q51 42 5 0Z',null,'#ffe9ab72',3)
        g.restore()
      }
      star(0,0,31,'#fff7bba6','#ffdd8a',1.6)
    })
  }
  function loaf(x,y,k=1){
    at(x,y,k,()=>{
      oval(1,4,18,8,'#6d322b77')
      oval(0,0,18,11,grad(-12,24,'#fff1a7','#ee9c45','#9e4825'),ink,1.8)
      for(let j=-1;j<2;j++){
        at(j*7,-2,1,()=>path('M-2 -6 Q3 -3 2 2',null,'#9b4f24',2.8))
        line(j*7-3,-8,j*7-1,-6,'#fff7d4',1.4)
      }
      oval(-10,-4,4,1.5,'#fff9d099',null,0,-.35)
    })
  }
  function fire(){
    rect(48,68,81,69,26,grad(68,69,'#402028','#842329','#eb682b'),ink,2)
    for(let x of [62,83,106,72,97,117]){
      const h=17+(x*7)%17
      at(x,109,h/25,()=>{
        path('M-11 0 Q-13-10 -5-16L-5-25L2-20L6-36Q16-13 12-3Q1 11 -11 0Z',grad(-35,40,'#ff903d','#ffe877'))
        oval(2,-5,4,8,'#fff5a9')
      })
    }
  }
  function baking(){
    V.turned(333,85,1,.09,()=>{
      rect(-25,-25,52,58,5,'#6d3a26',ink,1.7)
      rect(-21,-21,44,49,2,paper)
      for(let j=0;j<3;j++){
        rect(-16,j*13-10,7,7,2,null,ink,1.2)
        if(j<2)path('M-16 '+(-8+13*j)+'l3 3 6 -8',null,'#266e49',2.4)
        line(-4,j*13-6,15,j*13-6,'#72402c',2.3)
      }
      rect(-10,-29,21,12,4,grad(-29,12,'#b9dfeb','#4a777e'),ink,1.5)
    })
    at(177,138,.78,()=>{
      rect(-20,-6,40,8,4,'#ffbb54',ink,2)
      line(0,-5,0,-35,ink,5);line(-24,-32,24,-32,ink,4)
      for(let d of [-1,1]){
        const x=d*21
        path('M'+(x-11)+' -13l11 -18 11 18',null,ink,1.8)
        path('M'+(x-13)+' -14q13 15 26 0Z','#ffd767',ink,1.9)
      }
    })
    at(238,126,.89,VillageTrail.icons.apple)
    oval(223,126,8,9,'#f6bf3a',ink,1.6)
    V.leaf(223,120,.5,-1.1,true)
  }
  function school(){
    rect(130,28,159,74,4,grad(28,74,'#16524a','#24675d'),ink,1.6)
    label(216,48,20,T('Treasure','藏寶圖'))
    for(let j=0;j<12;j++){
      oval(156+j*9,79+7*Math.cos(j*.62),2.9,2.6,j%2?'#fff8c9':'#a8ded5')
    }
    V.turned(150,77,.75,.33,()=>{line(-6,-6,6,6,'#ff9c79',4);line(6,-6,-6,6,'#ff9c79',4)})
    star(270,78,12,'#ffdc52')
    rect(223,99,19,5,2,'#fffcdf');rect(251,93,27,11,3,'#f19b58',ink,1)
    at(74,130,.82,()=>{g.scale(1,.63);openBook()})
    V.turned(85,114,.96,.75,()=>{
      rect(-5,-32,10,57,1,'#ffd452',ink,1.7)
      line(0,-22,0,21,'#d88130',2.3)
      rect(-5,-35,10,9,2,'#ed8b79',ink,1.2)
      path('M-5 24H5L0 35Z',paper,ink,1.5)
      path('M-2 31H2L0 35Z',ink)
    })
    at(342,133,1,()=>{
      for(let d of [-1,1]){g.save();g.scale(d,1);path('M10 -43Q38-52 22-28L9-23',null,ink,7);path('M10 -43Q38-52 22-28L9-23',null,'#ffc542',4);g.restore()}
      rect(-4,-23,8,20,3,'#e08a2a',ink,1.5)
      rect(-17,-9,34,10,2,'#925239',ink,1.9)
      rect(-7,-6,14,5,1,'#ffe597')
      path('M-18-51H18V-34Q16-21 0-16Q-17-22-18-34Z',grad(-51,35,'#fff6b9','#ffcf39','#d57d1d'),ink,2)
      rect(-20,-54,40,7,3,'#ffe89a',ink,1.7)
      star(0,-35,9,'#fff7bd','#ad5a26',1)
    })
    at(208,132,.75,VillageTrail.icons.books)
  }
  function openBook(){
    for(let d of [-1,1]){
      g.save();g.scale(d,1)
      path('M0 12L37 9L36-26Q17-27 0-19Z','#2865a0',ink,2)
      path('M0 8Q14 2 33 4L32-30Q18-32 0-22Z',grad(-30,39,'#fffdf3','#ffe5a5'),ink,1.5)
      for(let j=0;j<3;j++)line(7,-17+8*j,26,-21+j*8,'#98664a',1.6)
      g.restore()
    }
    path('M8-26L14-28V-9L11-12L8-9Z','#cf4430')
  }
  function library(){
    at(86,109,1,openBook)
    at(210,138,1,()=>{
      rect(-5,-52,10,54,3,'#aa6b34',ink,1.7)
      path('M-30-51H20L31-41L20-32H-30Z','#209777',ink,1.8)
      path('M31-28H-20L-32-18L-20-9H31Z','#dd7938',ink,1.8)
      for(let d of [-1,1]){
        g.save();g.scale(d,1);const y=d>0?-42:-18
        path('M-9 '+y+'h20m-6 -5l6 5 -6 5',null,paper,3);g.restore()
      }
    })
    at(330,88,.95,()=>{
      line(12,13,32,36,ink,13);line(12,13,32,36,'#d98139',8)
      oval(0,0,23,23,'#83dcf3',ink,5);oval(0,0,18,18,'#d2f7f4','#fffac1',2)
      label(0,1,26,'?',teal)
    })
  }
  function buddyRoom(){
    at(85,62,1,()=>{
      path('M-22-15H16Q26-16 26-5V5Q26 16 17 16H-6L-17 25V16H-21Q-27 16-27 8V-6Q-27-15-22-15Z','#92e5d9',teal,2)
      for(let j=-1;j<=1;j++)oval(13*j,0,3.6,3.6,teal)
    })
    for(let [a,b,n] of [[201,117,5],[225,126,2]])V.turned(a,b,1,n*.68,()=>{
      rect(-13,-11,26,28,5,'#d47250',ink,1.5)
      rect(-13,-14,26,26,5,paper,ink,2)
      for(let [x,y] of n===2?[[-6,-6],[6,6]]:[[-6,-6],[6,6],[6,-6],[-6,6],[0,0]])oval(x,y-1,2.6,2.6,teal)
    })
    at(338,116,.78,()=>{
      rect(-28,-41,56,43,4,'#ffcf6c',ink,2)
      path('M-39-35L0-65L39-35Z','#e35c4d',ink,2)
      rect(-9,-24,18,25,4,teal,ink,1.5)
      oval(4,-11,2,2,'#fff7c3')
    })
  }
  function details(i){
    if(i===0)baking()
    if(i===1)school()
    if(i===2)library()
    if(i===3)buddyRoom()
    const phase=phase33()
    if(phase>=2){
      rect(5,5,410,292,12,phase===2?'#7a24410d':'#3e20511e')
      for(let x of i===1?[77,343]:[145,269])glow33(x,i===1?71:43,i===1?72:48)
    }
    for(let d of [-1,1]){
      for(let i=0;i<4;i++)V.pip((d===1?391:26)+Math.sin(i*2.4)*12,213+i*5,.66+i*.04)
    }
  }
  const redrawRoom=new WeakMap()
  function preview(i,j,t){
    // Draw on the foreground layer, behind the buddies and the numbered controls.
    const motion=lively(),u=motion?(t%3)/3:1
    const lift=motion?3*Math.sin(u*2*pi):0
    const gold='#ffe578',green='#0e604e',red='#c04936'
    function badge(x,y,str,w=54){
      rect(x-w/2,y-12,w,24,10,green,paper,2)
      label(x,y+1,16,str)
    }
    if(i===0){
      if(j===0){
        for(let k=0;k<3;k++){
          const hot=!motion||k===Math.min(2,Math.floor(u*3))
          oval(54+k*36,100,11,11,hot?gold:paper,ink,1.6)
          label(54+k*36,101,16,k+1,ink)
        }
      }else if(j===1){
        V.turned(333,85,1,.09,()=>{
          const f=Math.min(1,u*2)
          path('M-17 17l4 4 '+(10*f)+' '+(-12*f),null,green,3)
        })
      }else{
        for(let k=0;k<2;k++){
          oval(162+k*32,119+(k?lift:-lift),8,8,gold,ink,1.5)
          label(162+k*32,120+(k?lift:-lift),12,'$',ink)
        }
      }
    }else if(i===1){
      if(j===0){
        for(let k=0;k<12;k++)if(k<=u*14)oval(156+k*9,79+7*Math.cos(k*.62),3.6,3.6,gold)
        const k=Math.min(12.6,u*15)
        star(156+k*9,79+7*Math.cos(k*.62),9,gold,ink,1.2)
      }else if(j===1)badge(79,85+lift,'2 + 3',64)
      else for(let d of [-1,1])star(342+d*27,77+d*lift,8,gold,ink,1)
    }else if(i===2){
      if(j===0){
        const x=86+30*Math.cos(pi*u)
        path('M86 87Q'+x+' 69 '+x+' 81L'+x+' 112L86 117Z',paper,ink,1.4)
        line(86,87,86,117,ink,1)
      }else if(j===1){
        for(let d of [-1,1]){
          const x=210+d*(42+lift),y=d===1?97:120
          path('M'+x+' '+y+'l'+(-d*10)+' -8v16Z',gold,ink,1.6)
        }
      }else{
        oval(330,88,16,16,'#e9fff9')
        star(330+lift,88,12,gold,ink,1.5)
      }
    }else if(j===0){
      badge(209,81+lift,'5 + 2',62)
    }else if(j===1){
      rect(65,53,40,17,6,'#92e5d9')
      for(let k=0;k<3;k++)oval(72+13*k,62-(motion&&Math.floor(u*3)===k?5:0),4,4,teal)
    }else{
      for(let d of [-1,1])rect(338+d*14-4,94,8,10,2,gold,ink,1)
      path('M338 58v-22l20 6 -20 7',red,ink,1.6)
    }
  }
  function ambient(i,t,stage){
    g.save()
    if(i===0){
      for(let d of [-1,0,1]){
        g.save()
        const u=(t*.42+(d+1)*.27)%1
        g.globalAlpha=.88*Math.sin(pi*u)
        at(88+d*27+2*Math.cos(t*4+d),109-u*20,.75,()=>path('M0 0Q-7-7 0-14T-1-29',null,'#fff8c5',3.8))
        g.restore()
      }
    }
    const selected=Number(stage?.dataset.preview)
    if(selected>=0)preview(i,selected,t)
    else if(i===1||i===2)preview(i,0,t)
    else if(i===3)preview(i,1,t)
    const [x,y]=[[229,109],[356,91],[318,84],[360,58]][i]
    const r=1.7+Math.cos(t*3)*2.5
    if(r>0)star(x,y,r,'#fffbd2')
    g.restore()
  }
  function guidance(i){
    return T([
      [year<3?'Count all the buns on the trays.':'Share buns equally between trays.','Choose an order to fill.','Pay the right amount for the fruit.'],
      ['Use the map to find treasure.','Visit the classroom for a lesson.','Pick a round in the Maths Cup.'],
      ['Read and solve a story.','Choose what happens next.','Search the bookshelves for clues.'],
      ['Build a bridge together.','Find out how you can help.','Choose a room to decorate.']
    ],[
      [year<3?'數數托盤上一共有多少個麵包。':'把麵包平均分在托盤上。','選擇一張訂單並完成它。','買水果，算出應付的金額。'],
      ['跟着地圖尋寶。','到課室上一課。','參加一輪數學盃。'],
      ['讀故事，解難題。','選擇故事的下一步。','在書架上找線索。'],
      ['合作建橋。','看看你能怎樣幫忙。','選一個房間來佈置。']
    ])[i]
  }
  function setup(shell,stage,row,nav,i,h){
    shell.classList.add('illustratedRoom')
    const notes=guidance(i)
    const scene=stage.querySelector('canvas')
    scene.removeAttribute('aria-hidden');scene.setAttribute('role','img')
    scene.ariaLabel=roomName56(i)+' · '+nameOf(h)+' · '+nameOf(buddy)
    const clue=shell.querySelector(':scope>small')
    const base=T('Choose a number to play. Tap the rug to walk.','選擇數字開始。點地毯可走動。')
    clue.className='roomGuide'
    const intro=el('div',shell);intro.className='roomIntro'
    let step=-1
    const tour=button(T('Preview ›','預覽 ›'),()=>{
      step=(step+1)%3
      set(step)
    },intro)
    tour.className='roomTour'
    tour.ariaLabel=T('Preview activities with '+nameOf(h),'和'+nameOf(h)+'一起預覽活動')
    const line=el('span',intro,base)
    intro.setAttribute('aria-live','polite')
    shell.replaceChild(intro,clue)
    const pins=Array.from(stage.querySelectorAll('.object89'))
    shell.dataset.room=i
    const controls=Array.from(row.children)
    const set=j=>{
      for(let k=0;k<pins.length;k++){
        pins[k].classList.toggle('lit',j===k)
        controls[k].classList.toggle('lit',j===k)
      }
      line.textContent=j<0?base:(j+1)+' · '+notes[j]
      stage.dataset.preview=String(j)
      redrawRoom.get(stage)?.()
    }
    tour.addEventListener('blur',()=>{
      step=-1
      set(-1)
    })
    for(let [j,b] of controls.entries()){
      const name=b.textContent.split(' · ').at(-1)
      b.replaceChildren()
      el('b',b,String(j+1))
      el('span',b,name)
      for(const item of [pins[j],b]){
        item.ariaLabel=(j+1)+' · '+name
        item.setAttribute('aria-description',notes[j])
        item.addEventListener('focus',()=>set(j))
        item.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')set(j)})
        item.addEventListener('blur',()=>set(-1))
        item.addEventListener('pointerleave',()=>{
          const focused=pins.concat(controls).indexOf(document.activeElement)
          set(focused<0?-1:focused%3)
        })
      }
    }
    const more=el('details',shell);more.className='roomMore'
    const summary=el('summary',more,T('More to do','更多活動'))
    // Move optional activities to one disclosure while keeping all their original handlers.
    const extras=Array.from(shell.children).filter(n=>n!==stage&&n!==row&&n!==intro&&n!==nav&&n!==more&&n.tagName!=='SELECT')
    for(const it of extras)more.append(it)
    if(!extras.length)more.remove()
    else{
      shell.insertBefore(more,nav)
      summary.textContent+=' · '+more.querySelectorAll('button').length
    }
    nav.classList.add('roomReturn')
    nav.firstElementChild.textContent=T('Other rooms','其他房間')
    nav.lastElementChild.textContent=T('Go outside','走到屋外')
    if(document.activeElement===$('#close')||!dlg.contains(document.activeElement)||document.activeElement===dlg){
      const header=$('#villageTitle')
      header.tabIndex=-1;header.focus({preventScroll:true})
    }
    const onKey=e=>{
      if(!dlg.open||!shell.isConnected||panel.hidden||e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.target.closest('select,input,textarea,[contenteditable]'))return
      if(['1','2','3'].includes(e.key)){e.preventDefault();controls[+e.key-1].click()}
    }
    shell.addEventListener('keydown',onKey)
    $('#villageTitle').onkeydown=onKey
  }
  function animate(stage,redraw){
    redrawRoom.set(stage,redraw)
    if(!lively())return
    const tick=()=>{
      if(!stage.isConnected||!dlg.open||panel.hidden||!lively())return
      if(!document.hidden)redraw()
      setTimeout(tick,175)
    }
    setTimeout(tick,190)
  }
  return {windowScene,rug,loaf,fire,details,ambient,setup,animate}
})()
