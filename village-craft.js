// Original Honey Trail landmarks. Static work is drawn once into existing tiles.
// The small animated pieces are culled at the edges of the camera.
window.VillageCraft = window.VillageTrail?.icons && (()=>{
  'use strict'
  const ink='#633a2a',cream='#fff2cb',gold='#f9af38',stem='#215d46',dark='#432a2b'
  const icons=VillageTrail.icons
  function turned(x,y,k,a,fn){
    at(x,y,k,()=>{g.rotate(a);fn()})
  }
  function lit(x,y,r,a,b,c,d){
    const z=g.createRadialGradient(x-r*.34,y-r*.52,0,x,y,r)
    ;[a,b,c,d].forEach((col,i)=>z.addColorStop([0,.31,.78,1][i],col))
    return z
  }
  function leaf(x,y,k,r,light=false){
    turned(x,y,k,r,()=>{
      path('M0 0Q-1 -15 18 -10Q17 5 0 0',grad(-12,12,...(light?['#ecf877','#a5d13e','#479436']:['#bedd5d','#5eb64d','#207450'])),stem,1.5)
      line(0,0,12,-7,stem,1)
    })
  }
  function pip(x,y,k=1){
    at(x,y,k,()=>{
      for(let j=0;j<5;j++)oval(Math.cos(j*TAU/5)*5,Math.sin(j*TAU/5)*5,4,4,'#fffbd9','#d39640',.85)
      oval(0,0,4,4,gold,'#a2542e',1)
    })
  }
  function bee(t=0){
    line(-7,-5,-12,-12,ink,1.5);line(-2,-6,1,-13,ink,1.5)
    oval(-12,-12,1.8,1.8,ink);oval(1,-13,1.8,1.8,ink)
    const r=.55+.35*Math.sin(t*30)
    oval(6,-8,5.4,9,'#e2ffffee','#4e7880',1.3,r)
    oval(12,-6,5,8,'#f6ffffeb','#4e7880',1.3,r+.55)
    path('M8 -3L18 0 8 3Z',dark)
    oval(1,0,13,9,grad(-9,18,'#fff7ac','#ffce3b','#e78426'),dark,1.7)
    path('M2 -8 Q-3 0 2 8M8 -6Q5 0 8 6',null,dark,3)
    oval(-7,-1,1.9,2.5,dark);oval(-7.5,-2,.7,.9,'white');oval(-5,3,2,1.4,'#e8774e')
  }
  function hive(){
    oval(0,2,50,8,'#42212045')
    rect(-45,-8,90,10,5,grad(-8,10,cream,'#c77938'),ink,2.8)
    for(let j=0;j<4;j++){
      const r=21+j*5,y=-59+j*13
      rect(-r,y,r*2,15+j,8,grad(y,18,'#fff29b','#ffc339','#db6f18'),ink,2.3)
      line(6-r,y+5,-2,y+4,'#fff9b0',2)
    }
    path('M-11 -9V-15Q-11 -31 0 -31Q11 -31 11 -15V-9Z',grad(-29,22,'#331d20','#9d542e'),ink,2)
    at(-33,-5,.97,pip);at(29,-4,1,pip)
  }
  function chalk(){
    rect(-51,-33,102,65,8,grad(-30,62,'#ffdc94','#cd713d','#9d482d'),ink,3)
    rect(-45,-27,90,51,4,grad(-27,51,'#174f4a','#257361'),ink,2)
    line(-40,-21,38,-21,'#60a586',1.2)
    g.save();g.fillStyle='#fffae0';g.font='900 27px system-ui';g.textAlign='center';g.textBaseline='alphabetic';g.fillText('2 + 3',0,3)
    g.restore()
    for(let j=-2;j<=2;j++)oval(j*13,14,4.5,4.5,j<0?'#ffd458':'#b1f5ed')
    rect(-53,23,106,9,4,'#ffda82',ink,2)
    rect(14,19,18,5,2,'#fffbdd',ink,1)
    turned(-53,15,.78,-.43,()=>{
      rect(-8,-49,16,58,3,'#ffba52',ink,3)
      rect(-8,-49,16,9,2,'#fa8b87',ink,2)
      line(-6,-37,6,-37,cream,4);line(-3,-32,-3,7,'#ffec89',3)
      path('M-8 9L0 27 8 9Z','#ffe5bf',ink,2);path('M-3 21L0 27 3 21Z',dark)
    })
  }
  function emblem(i){
    if(i===3){
      at(0,-113,1.13,hive)
      at(-69,-131,1.23,()=>bee())
      at(-62,-47,1,icons.honey);at(60,-47,.89,icons.honey)
      for(let d of [-1,1])at(d*111,-12,1,()=>{leaf(-5,1,1.36,-1);leaf(0,-1,1.1,0);pip(0,-20,1.25)})
    }else if(i===1){
      at(0,-140,1,chalk)
      for(let d of [-1,1])at(d*60,-48,.88,icons.books)
      // A bell lives on the lintel rather than the flags across the pupils' board.
      path('M-11 -84Q-7 -89 -7 -94Q0 -106 7 -94Q7 -89 11 -84Z',gold,ink,2)
      oval(0,-82,3,3,'#fa9e2e',ink,1.2)
    }else{
      feature88(i)
      if(i===2){
        // A little bay window for reading.
        for(const x of [-65,65]){
          path('M'+(x-27)+' -84q23 7 54 0l-4 -11h-46Z',grad(-95,18,'#aaacff','#3b658e'),ink,1.8)
          line(x-14,-33,x+16,-33,'#ffdc9e',2)
        }
        at(-97,-20,.83,icons.books)
      }else{
        for(const x of [-70,70])at(x,-10,.47,()=>{
          rect(-40,-29,80,31,5,'#ab512d',ink,4)
          for(const j of [-1,0,1])turned(j*23,-37,.52,-1.19,loaf88)
          rect(-44,-23,88,15,4,'#ffa24e',ink,3)
          line(-32,-19,30,-19,cream,3)
        })
      }
    }
  }
  function orange(x,y,k){
    at(x,y,k,()=>{
      oval(0,0,13,13,lit(0,0,13,'#fff493','#ffc34b','#f47b21','#b7451c'),ink,1.6)
      leaf(0,-11,.66,-.15)
      oval(-6,-5,2,2,'#fff8b6');oval(6,4,1,1,'#a8492d');oval(4,6,.7,.8,'#ac4829')
    })
  }
  function pear(x,y,k){
    at(x,y,k,()=>{
      path('M0 12C-12 13 -17 4 -9 -5Q-6 -9 -6 -14Q0 -23 6 -14Q6 -9 9 -5C17 4 12 13 0 12Z',grad(-17,31,'#fff58c','#c4df4d','#6daa31'),ink,1.7)
      line(0,-17,2,-21,ink,2.6);oval(-6,0,2.5,4,'#fffbb2',null,0,.3)
    })
  }
  function fruit(j,x,y,k){
    if(j===0)at(x,y,k,icons.apple)
    else if(j===1)orange(x,y,k)
    else pear(x,y,k)
  }
  function basket(j=0){
    oval(0,4,29,5,'#2e100f4a')
    path('M-24 -23Q-21 -55 0 -53Q21 -55 24 -23',null,ink,6)
    path('M-24 -23Q-21 -55 0 -53Q21 -55 24 -23',null,'#ffbd58',2.7)
    for(let l of [0,-1,1])fruit(j,l*13,-32+l*l*7,.85)
    path('M-28 -21Q-25 -1 -18 1H18Q25 -1 28 -21Z',grad(-21,22,'#a94f28','#f39b42','#cb5f31'),ink,2)
    for(let x of [-17,-9,0,9,17])line(x,-19,.82*x,-1,'#8a4a27',1.8)
    rect(-30,-24,60,7,3,grad(-24,7,cream,gold),ink,2)
    line(-22,-10,22,-10,'#ffcc74',2)
  }
  function woodPanel(x,y,w,h,tone=false){
    rect(x,y,w,h,5,grad(y,h,...tone?['#f2cf94','#df9250','#af512e']:['#eac082','#bf6736','#8d3e27']),ink,2.8)
    for(let j=12;j<h-3;j+=12){
      line(x+2,y+j,x+w-2,y+j,'#6733297d',1.6)
      line(x+4,y+j+1.7,x+w-4,y+j+1.7,'#ffde9770',1.4)
    }
    for(let i of [x+6,x+w-6])for(let j of [y+6,y+h-6])oval(i,j,1.8,1.8,ink)
  }
  function awning(light,base,deep){
    path('M-104 -91L-82 -136H82L104 -91V-79H-104Z',deep,ink,3)
    for(let j=0;j<9;j++){
      const a=(j-4.5)*23,b=(j-4.5)*18,odd=j%2
      path('M'+b+' -136 h18 L'+(a+23)+' -92 H'+a+'Z',grad(-136,46,...odd?['#fffcec','#ffe5ad','#efb16e']: [light,base,deep]),ink,1.4)
      rect(a,-96,23,24,8,grad(-96,24,...odd?['#fffdf0','#ffefc6','#efbe8e']: [light,base,deep]),ink,1.8)
      line(a+5,-92,a+18,-92,'#fffce690',1.5)
    }
    rect(-85,-140,170,8,4,'#f7be78',ink,2.6)
    rect(-85,-73,170,14,5,grad(-73,14,'#311722b0','#31172200'))
  }
  function frame(){
    oval(4,1,109,16,'#42352d41')
    woodPanel(-87,-116,174,116)
    rect(-80,-110,160,80,5,grad(-94,58,'#3d2427','#745230'),ink,3)
    for(let i of [-1,1]){
      rect(i*85-6,-126,12,130,4,grad(-120,124,'#ffdc80','#c16835','#ea8e51'),ink,2.6)
      line(i*85-2,-75,i*85-2,-3,'#fbc682',2)
    }
    woodPanel(-85,-31,170,34,true)
    rect(-97,-35,194,10,4,grad(-35,10,'#fff0aa','#cc6b3e'),ink,2.7)
  }
  function appleStand(){
    frame()
    for(let x of [-55,0,55])at(x,-32,.95,basket)
    awning('#ff9574','#d74537','#94252b')
    for(const d of [-1,1]){
      for(let j=0;j<4;j++)leaf(d*(60+8*j),-131+j*6,1.26,d>0?.25*j:3.2-.2*j,j%2===0)
      at(d*78,-142,.9,icons.apple)
      pip(d*60,-132,.98)
    }
    oval(0,-135,49,33,'#7a212a')
    oval(0,-139,47,32,grad(-171,63,'#ffffd6','#ffe288','#f19843'),ink,3.5)
    at(0,-140,1.65,icons.apple)
    leaf(24,-137,.74,.55);leaf(-25,-128,.72,-2)
    for(const d of [-1,1])at(d*101,0,.78,()=>basket())
  }
  function market(){
    frame()
    for(let j=0;j<3;j++)at(54*(j-1),-32,.98,()=>basket(j))
    awning('#9ceccc','#16a780','#0c6154')
    // Brass beam and hanging pans. The baskets identify this as the village greengrocer.
    oval(0,-141,65,34,grad(-175,68,'#ffeaa1','#fff3c8','#ec9844'),ink,3.6)
    path('M-17 -118L-4 -128V-162H4V-128L17 -118Z',gold,ink,2.7)
    line(-37,-154,37,-154,ink,4)
    for(let x of [-32,32]){
      line(x,-154,x-14,-136,ink,1.6);line(x,-154,x+14,-136,ink,1.6)
      if(x>0)orange(x,-143,.62)
      else at(x,-143,.6,icons.apple)
      path('M'+(x-18)+' -136h36q-5 14 -18 14q-13 0 -18 -14Z',grad(-136,14,'#ffd570','#bd6a1e'),ink,1.8)
    }
    oval(0,-154,5.5,5.5,'#fdd864',ink,2)
    for(let x of [-99,99])at(x,0,.77,()=>basket(x>0?2:1))
  }
  function letter(x,y,k,a=0){
    turned(x,y,k,a,()=>{
      rect(-31,-20,62,41,4,grad(-20,41,'#fff8dc','#ffdc9c'),ink,2.6)
      path('M-30 19L0 -5L30 19',null,'#be743b',1.6)
      path('M-30 -18L-3 5Q0 8 3 5L30 -18',grad(-20,25,'#fffff1','#ffeecb'),ink,1.9)
      oval(0,5,6,6,'#c33231','#943424',1.3);star(0,5,4,'#ffd67f')
    })
  }
  function post(){
    frame()
    for(let x of [-46,0,46])letter(x,-45,.62,x/605)
    rect(-68,-66,136,6,3,gold,ink,1.4)
    awning('#87c7ff','#347db3','#204478')
    for(let d of [-1,1])at(d*31,-134,1,()=>{
      g.scale(d,1)
      for(let i=0;i<3;i++)turned(0,-15+8*i,1,-.48+i*.26,()=>{
        rect(-1,0,42-i*5,12,6,grad(0,12,'#faffff','#9fdadf'),ink,1.8)
      })
    })
    letter(0,-142,1.37,-.06)
    at(-99,0,1,()=>{
      oval(0,3,29,6,'#38182d41')
      rect(-8,-58,16,58,5,'#c77d3a',ink,2.6)
      rect(-22,-69,44,50,10,grad(-69,50,'#ff8976','#df4331','#9b2431'),ink,3)
      rect(-15,-58,30,8,4,dark)
      letter(0,-35,.35)
      line(23,-44,23,-74,ink,3)
      path('M23 -74H40V-62H23Z','#ffca4b',ink,2)
    })
    for(const [x,y] of [[82,-11],[93,-36]])at(x,y,1,()=>{
      rect(-20,-14,40,26,4,'#f1b269',ink,2.5)
      line(-19,-4,19,-4,cream,3);line(3,-13,3,11,cream,3)
    })
  }
  function workshop(){
    oval(5,3,70,10,'#3b241736')
    woodPanel(-59,-66,118,66)
    rect(-52,-60,104,41,6,'#502f24',ink,2)
    for(let j=0;j<3;j++){
      const x=-34+j*34
      at(x,-24,.72,()=>{
        rect(-16,-30,32,30,3,grad(-29,27,'#ffe4a0','#de7d38'),ink,2)
        path('M-21 -26L0 -44L21 -26Z',['#cb5242','#429480','#ffb53e'][j],ink,3)
        oval(0,-20,7,7,'#472f2c')
        line(-4,-8,4,-8,cream,3)
      })
    }
    rect(-66,-24,132,9,3,grad(-24,9,cream,'#dc8d43'),ink,2.5)
    for(let x of [-54,54])rect(x-6,-17,12,24,2,'#a05c35',ink,2)
    path('M-73 -64L0 -104L73 -64Z',grad(-105,46,'#81d1ad','#217372'),ink,3)
    path('M-73 -64L0 -104L73 -64',null,'#733c23',9)
    path('M-73 -67L0 -107L73 -67',null,'#ffbd60',4)
    turned(0,-78,1.06,.81,()=>{
      rect(-4,-8,8,35,3,'#ffad55',ink,2)
      path('M-18 -12H4L17 -6L2 -2H-18Z',grad(-13,11,'#f1f7ed','#788386'),ink,2)
    })
    turned(-50,-33,1,-.48,()=>{
      rect(-7,-23,14,49,2,'#ffce51',ink,2)
      for(let j=-3;j<=3;j++)line(-6,j*6,j%2?-1:3,j*6,ink,1.4)
    })
  }
  function coastal(x,y){
    // Frames along the south border used to put a solid forest over the sea.
    return x>1700&&y>(x>1975?963-(x-1975)*.4-(x-1975)**2*.0011:Math.max(970,1064-(x-1770)*.47))
  }
  function harbour(){
    // Timber pilings, mooring ropes and ring buoy. Keep the jetty open at the top.
    for(let i=0;i<10;i++){
      const y=955+i*11
      rect(1889,y,112,13,3,grad(y,13,...(i%2?['#ffa964','#ba6039']:['#ffcc86','#df804a'])),ink,1.5)
      for(let x of [1895,1994])oval(x,y+5,1.7,1.7,ink)
      line(1906+i*3%19,y+4,1954+i*7%30,y+4,'#ffecad80',1.5)
    }
    for(let x of [1892,1999]){
      for(let y of [974,1021,1069]){
        rect(x-8,y-23,16,28,5,grad(y-23,28,'#f1b264','#9c4e2a'),ink,2.7)
        oval(x,y-23,9,5,'#ffdfa1',ink,2)
        rect(x-10,y-12,20,6,2,cream,ink,1.4)
        if(y<1069)path('M'+x+' '+(y-13)+'q-8 22 0 47',null,'#fff5c2',4)
      }
    }
    at(1888,966,1,()=>{
      line(0,0,0,-87,ink,6)
      rect(-4,-91,8,6,2,'#ffdb7d',ink,2)
      path('M-2 -86Q-23 -94 -51 -77L-40 -68L-52 -54Q-23 -70 -2 -59Z',grad(-85,32,'#ff9a62','#d63533'),ink,2)
      star(-22,-73,9,cream)
      oval(0,-32,22,22,'#fff7e4',ink,2.5)
      for(let j=0;j<4;j++){
        g.beginPath();g.arc(0,-32,15,.4+j*pi/2,1.18+j*pi/2);g.save();g.lineCap='butt';fill(null,'#dc4337',13);g.restore()
      }
      oval(0,-32,9,9,'#366f7d',ink,2)
    })
    for(let j=0;j<45;j++){
      let x=1755+j*149%495,y=1000+j*47%209
      if(y<1045&&x<1890||x>1880&&x<2012&&y<1075)continue
      line(x,y,x+4+13*(j%4)/4,y,j%3?'#edfdf9ad':'#1d8baa80',2+j%2)
    }
  }
  function onScreen(x,y,w=155,h=190){
    return x+w>X&&x-w<X+width/scale&&y+h>Y&&y-h<Y+height/scale
  }
  function motion(){
    const t=lively()?dayClock:0
    const night=phase33()>=2
    if(onScreen(460,464)&&phase33()<2){
      const hover=t*1.34
      // From a blossom to the honey jar, with a short pause at either end.
      const n=.5+.5*Math.sin(hover)
      const x=566-51*n, y=500-91*n+6*Math.sin(4*hover)
      at(x,y,.86,()=>{if(Math.cos(hover)<0)g.scale(-1,1);bee(t)})
    }
    if(onScreen(1926,1027,235,178)){
      for(let j=0;j<3;j++){
        const u=(t*.28+j/3)%1
        g.save();g.globalAlpha=Math.sin(u*pi)*.72
        oval(1862,1082,62+u*57,6+u*18,null,'#e6fff9',2.6)
        g.restore()
      }
      if(!state.rainbow?.[year]?.ferry99?.sailed){
        turned(1818,1081+Math.sin(t*2.3)*3,.61,.025*Math.sin(1.7*t),()=>boat99(false))
      }
      for(let j=0;j<2;j++){
        const lift=Math.sin(t*3+j)*4
        at(1990+j*60+Math.sin(t*.59)*17,1133-j*18+4*Math.sin(1.5*t+j),1,()=>{
          const curve='M-15 '+(lift-4)+'Q-6 -7 0 0 Q5 -7 15 '+(lift-4)
          path(curve,null,'#296280',5);path(curve,null,'#fffcee',3.5)
        })
      }
    }
    if(onScreen(1661,753)&&!state.rainbow?.[year]?.post39?.every(a=>a)){
      turned(1570,747+3*Math.sin(t*2.2),.57,-.19+.08*Math.sin(t*2.1),()=>letter(0,0,1))
    }
    if(onScreen(1193,305,124,91)){
      const z=332+Math.sin(3*t)*2
      path('M1243 279Q1262 211 1170 212',null,ink,3.7)
      line(1170,212,1165,z,'#f9fbe5',1.5)
      if(night)glow33(1165,z,22)
      oval(1165,z,6,8,'#f65332',ink,1.7)
      line(1160,z,1170,z,cream,3)
      oval(1165,z+7,13+Math.sin(t*3)*3,4,null,'#d6fffb',1.5)
    }
    if(onScreen(1300,651,120,155)){
      // Turn the apple weathervane in the breeze.
      const a=weather33(t)===-2?.24:.075
      for(const d of [-1,1])turned(1300+d*99,523,.84,a*Math.sin(t*(a*6+1.45)+d),()=>{
        leaf(0,0,1.1,-.25,true);leaf(-2,1,.73,-2)
      })
    }
    if(onScreen(1928,350,135,180)&&!night){
      for(let m=0;m<2;m++){
        const u=(t*.44+.5*m)%1
        g.save();g.globalAlpha=.74*Math.sin(pi*u)
        at(1908+m*34+3*Math.sin(u*7),225-36*u,.8,()=>path('M0 0Q-7 -8 0-15T-1 -30',null,'#fff6cf',4))
        g.restore()
      }
    }
    if(night){
      for(let [x,y] of [[1570,382],[1730,382],[1591,789],[1732,789],[1889,925],[2000,1011],[332,634],[440,634],[764,817],[735,224],[265,491],[944,561],[962,717],[1260,774],[1517,634],[1787,785]]){
        if(!onScreen(x,y,75,85))continue
        const pole=y===817||y===224||y===491||y===561||y===717||y===774||y===634&&x===1517||y===785
        if(pole){line(x,y+51,x,y+5,'#51322e',4);oval(x,y+51,8,4,'#534138')}
        glow33(x,y,48+Math.sin(2*t+x)*4)
        at(x,y,.76,()=>lantern56('#b24936'))
      }
      // Warm reflected light on the water from the pier and ferry.
      if(onScreen(1890,1080)){
        for(let j=0;j<7;j++){
          let w=5+(Math.cos(j+t)+1)*5
          line(1993-w,1073+j*5,1993+w,1073+j*5,'#ffd07177',2)
        }
      }
    }
  }
  // Each labelled building has the same function from the map and the accessible directory.
  const sites=[
    {id:'market',at:[1650,427],door:[1584,501],box:[100,157],name:['Market','市集'],cue:['Pay for oranges','買橙付款'],open:()=>play11(2)},
    {id:'post',at:[1661,832],door:[1590,908],box:[114,160],name:['Post office','郵局'],cue:['Open letters and earn stamps','拆信收集郵票'],open:()=>mail39()},
    {id:'harbour',at:[1944,1066],door:[1936,934],box:[63,116],name:['Harbour','海港'],cue:['Get the ferry ready','預備渡輪出發'],open:()=>ferry99(()=>mapList())},
    {id:'workshop',at:[386,666],door:[390,732],box:[70,102],name:['Workshop','工場'],cue:['Build an invention','動手製作發明品'],open:()=>craft37()},
    {id:'fish',at:[1205,317],door:[1248,353],box:[60,98],name:['Fishing pier','釣魚碼頭'],cue:['Read a fish chart','閱讀小魚統計圖'],open:()=>play11(4)},
    {id:'oak',at:[261,450],door:[261,517],box:[58,166],name:['Treehouse','樹屋'],cue:['Arrange your room','佈置房間'],open:()=>visitRoom()},
    {id:'read',at:[446,202],door:[430,273],box:[67,110],name:['Book nook','閱讀角'],cue:['Step into a story','探索故事書'],open:()=>quest91(2,host56(2))},
    {id:'play',at:[800,905],door:[918,894],box:[142,168],name:['Playground','遊樂場'],cue:['Play with patterns','找出數字規律'],open:()=>playground()},
    {id:'farm',at:[1293,1022],door:[1310,928],box:[92,81],name:['Farm','農場'],cue:['Plant, harvest and sell','種植、收成和售賣'],open:()=>show14()}
  ]
  function open(i){sites[i].open()}
  function hit(x,y){
    if(hyp(x-335,y-248)<38||hyp(x-2050,y-1000)<38||Math.abs(x-1784)<38&&Math.abs(y-665)<38)return false
    if(!window.VillageWorks&&Math.abs(x-445)<58&&y>=115&&y<=212&&state.rainbow?.[year]?.built?.includes(0))return false
    if(window.VillageMap?.pick(x,y)>=0&&hyp(x-P.x,y-P.y)>34)return false
    if(hyp(x-1165,y-332)<22){open(4);return true}
    if(Math.abs(x-1828)<49&&y>380&&y<448||Math.abs(x-1450)<52&&y>904&&y<=962){order95(()=>mapList());return true}
    const i=sites.findIndex(({at:[a,b],box:[r,h]})=>Math.abs(x-a)<=r&&y>=b-h&&y<=b+9)
    if(i>=0){
      if(i===7&&((x<752&&y<788)||(x>884&&y<847)))return false
      if(i===2&&y<952)return false
      open(i);return true
    }
    if(Math.abs(x-(state.rainbow?.[year]?.ferry99?.sailed?1850:1818))<=64&&y>=1015&&y<=1105||hyp(x-1888,y-912)<34){open(2);return true}
    return false
  }
  // Small landscape details. The walking map is cached; drawing these costs no per-frame work.
  function shade(x,y,w,h,tone='#1a483665'){
    g.save();g.translate(x,y);g.scale(w,h)
    const z=g.createRadialGradient(0,0,0,0,0,1)
    z.addColorStop(0,tone);z.addColorStop(.51,tone);z.addColorStop(1,'#1e462c00')
    oval(0,0,1,1,z)
    g.restore()
  }
  function undergrowth(x,y,k=1,petals=false){
    at(x,y,k,()=>{
      shade(4,2,38,11)
      for(let [a,b,r] of [[-15,-5,11],[3,-10,17],[18,-5,11]]){
        oval(a,b,r,r*.86,lit(a,b,r,'#ebf995','#9fd550','#43935b','#246648'),'#2a6c3e',1.2)
      }
      for(let [a,b,r] of [[-21,-1,-.6],[-7,-8,.3],[13,-12,-.1],[24,1,-.2]])leaf(a,b,.44,r,true)
      if(petals)for(let [a,b] of [[-17,-9],[-4,-20],[13,-10]])pip(a,b,.63)
    })
  }
  function stone(x,y,k,angle){
    turned(x,y,k,angle,()=>{
      oval(2,2,14,7,'#64392647')
      path('M-13 1Q-14-6-5-7Q9-9 13-3Q18 6 7 7L-5 8Q-13 8-13 1',grad(-8,16,'#fff3cf','#e2c18f','#b7835a'),'#90623a',1)
      line(-7,-4,4,-5,'#fff5ce',1.7)
    })
  }
  function petals(x,y,k,orange=false){
    at(x,y,k,()=>{
      for(const [a,b] of [[-13,-2],[13,-3],[3,-9]]){
        line(a,b,a-1,b-16,stem,1.9)
        leaf(a,b-5,.58,a>0?.2:-2.12,a!==3)
        if(orange){
          for(let j=0;j<7;j++)oval(a+6*Math.cos(j*.898),b-17+6*Math.sin(j*.898),4,3,'#ffcd47','#b66a2a',.7,j*.898)
          oval(a,b-17,4.5,4.5,'#904722')
        }else pip(a,b-17,.84)
      }
    })
  }
  function bench(){
    shade(6,-1,56,11)
    for(let x of [-35,35]){
      rect(x-4,-39,9,41,2,'#2b7367',ink,1.6)
      rect(x,-16,8,21,2,'#21584d',ink,1.6)
    }
    woodPanel(-46,-40,92,19,true)
    path('M-43 -18H42L48 -11H-48Z',cream,ink,1.7)
    rect(-48,-11,96,7,2,grad(-11,7,'#ffbd6d','#bc5931'),ink,1.4)
    for(let x of [-39,39])rect(x-5,-23,10,13,3,'#539573',ink,1.5)
  }
  function bookshelf(){
    shade(0,-1,82,16)
    woodPanel(-61,-76,122,76,true)
    rect(-55,-63,110,55,4,'#654236',ink,2)
    for(let j=0;j<2;j++){
      let b=-12-j*25
      for(let k=0;k<10;k++){
        const c=['#e9604f','#47a892','#4485b1','#ffbd43','#8367ba'][(j*3+k*2)%5]
        turned(-48+10*k,b,1,k===9?.37:0,()=>{
          let t=-17-((j*2+k*7)%6)
          rect(-4.5,t,9,-t,1,c,ink,1.3)
          line(-3,t+5,3,t+5,cream,1.5)
        })
      }
      rect(-58,b,116,5,2,'#ffbb68',ink,1.8)
    }
    path('M-71 -69L0 -107L71 -69Z',grad(-107,38,'#88bced','#516a9e'),ink,2)
    path('M-70 -70L0 -108L70 -70',null,ink,9)
    path('M-70 -72L0 -110L70 -72',null,'#70a890',5)
    at(0,-84,.86,icons.books)
    at(101,7,.7,bench)
    at(116,-6,.55,icons.books)
    undergrowth(-69,5,.91,true)
  }
  function oldOak(){
    // Keep the earned deck and cabin separate. The starter tree only has a sketch and tools.
    for(let [x,y,r] of [[-21,-88,29],[16,-99,32],[-17,-116,26],[14,-129,24],[2,-145,18]]){
      oval(x,y,r,r*.85,lit(x,y,r,'#cde986','#64bb57','#268451','#224f42'),'#1a583f',1.8)
      for(let a of [-2.6,-1.5,-.2])leaf(x+r*.63*Math.cos(a),y+r*.57*Math.sin(a),.44,a+1.8,true)
    }
    for(let d of [-1,1])at(d*31,-9,.84,()=>{undergrowth(0,0,.65,true)})
    path('M-18 1Q-1-15-12-38L-3-28Q-2-19-2-14L2-36Q8-15 16-1L7-3L4 0Z',grad(-36,36,'#784126','#c37941','#79462c'),ink,1.7)
  }
  function plans(){
    turned(-8,-55,.93,.09,()=>{
      rect(-27,-21,54,43,4,grad(-21,43,'#52aec1','#1b6088'),ink,2.3)
      for(let i=0;i<4;i++)line(-23,i*7-12,22,i*7-12,'#c2f7fc52',.9)
      path('M-18-1L0-15L18-1M-14-4V12H14V-4M-3 12V2H4V12',null,cream,2.3)
      for(let x of [-25,25])rect(x-3,-23,7,46,2,cream,ink,1.4)
      oval(0,-18,2.4,2.7,'#ffca48',ink,1)
    })
    turned(20,-23,1,.38,()=>{
      rect(-5,-23,10,44,2,'#ffe25a',ink,2)
      for(let j=-3;j<=3;j++)line(-4,j*5,j%2?0:3,j*5,ink,1)
    })
  }
  function playArea(){
    // A spring rider on one side and a little slide at the other end of the play mat.
    oval(800,875,142,51,'#9b6c3c')
    oval(800,872,141,49,'#ffdb90')
    oval(800,870,133,44,'#f5b968')
    for(let j=0;j<24;j++){
      let a=j*pi/12
      oval(800+136*Math.cos(a),871+47*Math.sin(a),5,3,j%2?'#db8436':cream)
    }
    at(864,832,1,()=>{
      for(let x of [-6,17])rect(x,-65,6,68,2,'#a86139',ink,2)
      for(let y=-47;y<1;y+=12)line(-5,y,19,y,'#ffd381',6)
      path('M-5-63Q-23 -64-30-42T-66-15H-86V-3H-66Q-27 -6-17-35Q-12-51 2-51Z',grad(-63,63,'#ffef91','#ffb634','#e95739'),ink,2.6)
      path('M-6-60Q-22 -58-28-40T-65-12H-81',null,'#fff2ae',2.7)
      rect(-12,-65,39,10,4,'#dd7353',ink,2)
      for(let x of [-7,20])rect(x,-86,5,23,2,'#a76535',ink,1.6)
      path('M-17-83L7-105L34-83Z',grad(-105,22,'#b2db87','#117b64'),ink,2.6)
      oval(7,-104,4.4,4.4,'#ffd451',ink,1.6)
    })
    at(700,815,.86,()=>{
      oval(4,1,38,7,'#39553855')
      for(let i=0;i<4;i++)oval(0,-6*i-2,11,4,null,i%2?'#20756e':'#154554',4)
      path('M-24-48Q-26-67-9-57L6-42H25Q39-21 12-20H-20L-35-37Z','#fbbb39',ink,2.5)
      path('M-20-43Q-8-39 10-43L17-34H-17Z','#d54b25',ink,2)
      oval(-29,-48,14,13,'#ffce52',ink,2.5)
      oval(-32,-51,2.5,3,ink);path('M-42-50L-55-45L-42-40Z','#f0762b',ink,2)
      for(let d of [-1,1])line(d*15,-31,d*22,-18,ink,3)
    })
  }
  function dockLife(){
    // Leave a footpath between the railing and the north bridge.
    for(let x of [1172,1236]){
      line(x,249,x,220,'#754628',5)
      oval(x,218,5,4,cream,ink,1.5)
    }
    path('M1172 222Q1206 249 1236 221',null,ink,2)
    at(1205,239,1,()=>{
      path('M-15-3L-28 -11V8L-14 3Z','#f28e49',ink,2)
      oval(0,0,18,10,grad(-10,20,'#ffdf84','#ef744b'),ink,2)
      oval(8,-1,5,6,cream);oval(9,-1,2.7,3,ink)
      line(-5,-7,-5,7,cream,2.5)
    })
    for(const u of [1120,1190]){
      for(let j=-2;j<=2;j++)line(u+4*j,346,u+10*j,328+j*j,stem,3)
      for(let j of [-2,0,1])oval(u+10*j,327+j*j,2.6,6,'#a4552f',ink,1,j*.4)
    }
    for(const [x,y] of [[1099,376],[1129,795],[1034,473],[1142,532]]){
      oval(x,y,17,6,'#235b5870');oval(x,y-3,15,6,'#79bf4a',stem,1.2)
      pip(x-3,y-7,.62)
    }
  }
  function pathStones(x0,y0,cx,cy,x1,y1,n,tint=0){
    const colours=[['#feeab7','#f0b673'],['#fff0c6','#daaa7b'],['#e8e5bf','#abb895']][tint]
    for(let j=0;j<=n;j++){
      const r=j/n,s=1-r,x=s*s*x0+2*s*r*cx+r*r*x1,y=s*s*y0+2*s*r*cy+r*r*y1
      const turn=Math.atan2((cy-y0)*s+(y1-cy)*r,(cx-x0)*s+(x1-cx)*r)
      turned(x,y,1,turn,()=>{
        for(let i=0;i<2;i++){
          let z=i?-17:1,b=i!==j%2?1:-1,a=14+2*Math.sin(3*j+i)
          rect(-7+b,z+1.8,14,a,5,'#7046266b')
          rect(-7+b,z,14,a,5,grad(z,16,...colours),'#957046',1)
          line(-4+b,z+2,3+b,z+2,'#fffdf1bd',1.6)
        }
      })
    }
  }
  function compass(x,y,k=1){
    at(x,y,k,()=>{
      oval(2,3,80,51,'#a8623259')
      oval(0,0,81,52,'#fbe8b5','#ad6d37',2.4)
      oval(0,0,73,46,'#fee4a3','#d29551',2.1)
      g.scale(1,.63)
      for(let j=0;j<8;j++){
        turned(0,0,j%2?.65:.98,j*pi/4,()=>{
          path('M0 -74L-14 0H14Z',j?'#edb066':'#dc7852','#be7b3e',1.3)
          path('M0 -74L-14 0H0Z',j?'#ffedb4':'#fff4cf')
        })
      }
      oval(0,0,22,22,'#ffcb6c','#b9743d',2.5)
      star(0,0,18,cream)
    })
  }
  function trailTrim(){
    // Follow the same curves as the underlying main walking paths.
    const roads=[
      [460,555,530,696,780,668,18],[885,382,859,566,806,654,14],
      [790,684,733,840,819,944,14],[789,668,960,654,966,656,8],
      [1452,698,1626,685,1748,699,15],[1643,442,1720,524,1757,644,12],
      [1928,488,1848,556,1813,646,10],[1824,732,1879,872,1940,926,12]
    ]
    for(let [a,b,c,d,e,f,n] of roads){
      for(let j=0;j<n;j++){
        const r=(j+.34)/n,s=1-r,u=s*s*a+2*r*s*c+r*r*e,v=s*s*b+2*r*s*d+r*r*f
        const turn=Math.atan2((d-b)*s+(f-d)*r,(c-a)*s+(e-c)*r)
        for(let side of [-1,1]){
          const gap=(26+Math.sin(j*7+side)*10)*side
          const x=u-Math.sin(turn)*gap,y=v+Math.cos(turn)*gap
          if(hyp(x-800,y-666)<110||hyp(x-1784,y-680)<121)continue
          const size=j%3?3:6
          oval(x,y,size,2.4,j%3?'#cb793936':'#fff9c18a',null,0,.12)
          oval(x+5,y-4,2,1.3,'#b4793442')
        }
      }
    }
  }
  function grounds(){
    VillageTrail.preserveSeed(()=>{
      // Accessible paths for the workshop, tree, reading lawn, market and harbour.
      pathStones(261,465,229,548,390,561,10,1)
      pathStones(393,560,432,561,461,551,4,1)
      pathStones(389,679,397,787,520,623,11)
      pathStones(1264,289,1264,382,1419,386,12,1)
      pathStones(1450,395,1480,488,1577,486,10,1)
      pathStones(1512,739,1592,865,1503,975,15,1)
      pathStones(268,319,347,231,441,255,11,2)
      pathStones(464,259,531,291,649,269,11,2)
      pathStones(671,262,753,264,764,382,9,2)
      trailTrim()
      compass(800,663)
      compass(1784,680,1.38)
      dockLife()
      playArea()
      for(const [x,y] of [[563,555],[720,335],[735,751],[943,649],[1530,615],[690,865],[1874,505],[1837,913],[1460,457],[345,581],[308,825],[1392,913]]){
        for(let j=0;j<3;j++)stone(x+j*15,y+(j%2)*6,.52+.19*rnd(),rnd()*.53-.33)
      }
      for(const [x,y] of [[252,397],[254,416],[287,442],[396,516],[567,477],[621,485],[653,488],[647,344],[706,359],[731,371],[927,554],[950,554],[940,748],[612,815],[523,871],[316,801],[298,799],[1238,424],[1253,480],[1289,484],[1381,513],[1440,490],[1496,535],[1581,426],[1751,380],[1766,385],[1778,395],[1998,446],[2026,474],[2040,635],[2040,740],[1893,805],[1865,793],[1500,840],[1399,850],[1212,858],[1232,861]]){
        undergrowth(x,y,.64+rnd()*.56,Math.floor(rnd()*4)>0)
      }
      for(let [x,y] of [[579,559],[600,564],[630,561],[651,572],[264,503],[290,515],[719,533],[748,533],[476,781],[498,794],[1502,504],[1503,521],[1493,539],[1511,757],[1236,767],[1591,567],[1609,567],[1627,567],[1815,483],[1834,487],[1544,913]]){
        petals(x,y,.88+rnd()*.26,x<675||x>1543)
      }
      // Small reading and picnic areas create rooms inside the larger meadow.
      at(1453,448,.76,bench);at(1464,437,.43,icons.books)
      at(586,731,.86,bench);at(565,718,.47,()=>basket(0))
      for(let j=0;j<3;j++){
        const y=955+j*30
        rect(1206,y-9,176,28,12,grad(y-10,24,'#ad6f38','#d49048','#885029'),'#8e4f25',2.6)
        for(let k=0;k<6;k++){
          const x=1221+k*29
          oval(x,y+5,12,5,'#774620')
          if((j+k)%4!==0){
            oval(x,y+2,9,5.8,grad(y-3,11,'#ffbe47','#fb6a1e'),'#9b431c',1.2)
            for(let d of [-1,1])leaf(x,y,d===1?.74:.66,d===1?-.57:-1.97,d>0)
          }
        }
      }
    })
  }
  function homeAt(i){
    return [[1712,536],[763,453],[1296,304],[2022,884],[2013,529],[480,723],[1360,923],[1808,844],[566,254],[598,640]][i]
  }
  function visitRoom(){
    const {x,y,d}=P
    room()
    Object.assign(P,{x,y,d});ui()
  }
  return {emblem,appleStand,market,post,bee,basket,orange,pear,letter,leaf,woodPanel,hive,lit,pip,turned,workshop,coastal,harbour,motion,hit,sites,open,grounds,oldOak,plans,bookshelf,shade,homeAt,visitRoom,playArea}
})()
