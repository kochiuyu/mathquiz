/* Farm to Table. The village keeps its original landmarks, solid objects, paths
   and room IDs. A new terrace sits at the outside edge of the Bakery clearing. */
window.KitchenScene197=(()=>{
  'use strict'
  const ink='#61392c',tea='#185953',honey='#ffd675',ivory='#fff1cc'
  const x=2120,y=504,door=[2020,564]
  const symbols="<linearGradient id=\"sky\" x2=\"0\" y2=\"1\"><stop stop-color=\"#94d5e9\"/><stop offset=\".54\" stop-color=\"#ffefd1\"/></linearGradient>\n <linearGradient id=\"grass\" x2=\"0\" y2=\"1\"><stop stop-color=\"#c8e582\"/><stop offset=\"1\" stop-color=\"#88be67\"/></linearGradient>\n <linearGradient id=\"river\" x2=\".2\" y2=\"1\"><stop stop-color=\"#81d5d2\"/><stop offset=\"1\" stop-color=\"#49aeaf\"/></linearGradient>\n <linearGradient id=\"barn\" x2=\".2\" y2=\"1\"><stop stop-color=\"#fcac68\"/><stop offset=\"1\" stop-color=\"#da5635\"/></linearGradient>\n <linearGradient id=\"edge\" x2=\"0\" y2=\"1\"><stop stop-color=\"#8e4e3a\"/><stop offset=\"1\" stop-color=\"#602f34\"/></linearGradient>\n <linearGradient id=\"bread\" x2=\".1\" y2=\"1\"><stop stop-color=\"#ffe29c\"/><stop offset=\".64\" stop-color=\"#ffb153\"/><stop offset=\"1\" stop-color=\"#bb5d24\"/></linearGradient>\n <linearGradient id=\"straw\" x2=\".3\" y2=\"1\"><stop stop-color=\"#fe8868\"/><stop offset=\".55\" stop-color=\"#ed4b45\"/><stop offset=\"1\" stop-color=\"#b32539\"/></linearGradient>\n <linearGradient id=\"roof\" x2=\"0\" y2=\"1\"><stop stop-color=\"#6bc4a5\"/><stop offset=\".6\" stop-color=\"#32947b\"/><stop offset=\"1\" stop-color=\"#196555\"/></linearGradient>\n <radialGradient id=\"wood\" cx=\".34\" cy=\".18\" r=\".87\"><stop stop-color=\"#fcca84\"/><stop offset=\"1\" stop-color=\"#ca7443\"/></radialGradient>\n <radialGradient id=\"crown\" cx=\".3\" cy=\".22\" r=\".85\"><stop stop-color=\"#c3e26e\"/><stop offset=\".48\" stop-color=\"#80bf4d\"/><stop offset=\"1\" stop-color=\"#388157\"/></radialGradient>\n <radialGradient id=\"egg\" cx=\".26\" cy=\".25\" r=\".86\"><stop stop-color=\"#fffef8\"/><stop offset=\".55\" stop-color=\"#ffeab7\"/><stop offset=\"1\" stop-color=\"#e5ac6d\"/></radialGradient>\n <radialGradient id=\"fire\" cx=\".5\" cy=\"1\" r=\".98\"><stop stop-color=\"#ffbc4a\"/><stop offset=\".55\" stop-color=\"#bc4933\"/><stop offset=\"1\" stop-color=\"#542c30\"/></radialGradient>\n <g id=\"tree\" stroke=\"#306c48\" stroke-width=\"3\">\n <ellipse cy=\"3\" rx=\"62\" ry=\"13\" fill=\"#28623c\" opacity=\".19\" stroke=\"none\"/>\n <path d=\"M-12 2Q-1-15-9-52l-14-19 8-4 16 17 10-36 10-1-11 52Q5-10 15 2Z\" fill=\"#a55c36\" stroke=\"#744025\"/>\n <path d=\"M-28-44C-63-48-71-85-48-100Q-54-127-27-132C-10-165 28-151 37-130Q65-121 52-94C81-59 37-29 12-40Q-16-21-28-44Z\" fill=\"url(#crown)\"/>\n <path d=\"M-39-104Q-38-121-22-121M-12-131Q-1-139 11-134\" stroke=\"#dcf494\" fill=\"none\" stroke-width=\"7\"/>\n </g>\n <g id=\"plant\" stroke=\"#285637\" stroke-width=\"1.8\"><path d=\"M0 0Q-23-6-18-18Q-4-21 0-5Q-6-27 6-29Q16-20 5-6Q22-20 25-9Q19 4 0 0Z\" fill=\"url(#crown)\"/></g>\n <g id=\"berry\" stroke=\"#873938\" stroke-width=\"1.8\"><path d=\"M0 13Q-19 0-9-9Q0-16 10-8Q17-1 5 11Q3 14 0 13\" fill=\"url(#straw)\"/><path d=\"M0-8L-11-10-5-14 0-12 4-18 7-13 11-13 10-9 4-8 2-4Z\" fill=\"#65a145\" stroke=\"#315931\"/><path d=\"M-6-4l1 2m8-3 1 2M0 3l1 2\" stroke=\"#ffdf9d\" stroke-width=\"2.3\"/></g>\n <g id=\"row\"><path d=\"M-15 0L3-26H164L184 0V9Q181 15 173 15H-4Q-15 15-15 5Z\" fill=\"url(#wood)\" stroke=\"#844534\" stroke-width=\"3\"/><path d=\"M-8-2L5-20H161L174-2Z\" fill=\"#945338\" stroke=\"#673729\" stroke-width=\"2\"/><path d=\"M-9 3H177\" stroke=\"#ffe39e\" stroke-width=\"4\"/>\n <use href=\"#plant\" x=\"16\" y=\"-11\"/><use href=\"#plant\" x=\"57\" y=\"-11\"/><use href=\"#plant\" x=\"99\" y=\"-11\"/><use href=\"#plant\" x=\"141\" y=\"-11\"/>\n <use href=\"#berry\" x=\"24\" y=\"-8\"/><use href=\"#berry\" x=\"67\" y=\"-11\"/><use href=\"#berry\" x=\"111\" y=\"-7\"/><use href=\"#berry\" x=\"153\" y=\"-10\"/></g>\n <g id=\"basket\" stroke=\"#85432b\" stroke-width=\"2.8\"><path d=\"M-31 0C-30-62 30-62 32 0\" stroke-width=\"8\" fill=\"none\"/><path d=\"M-31-1C-30-62 30-62 32-1\" stroke=\"#ffcc72\" stroke-width=\"3.5\" fill=\"none\"/><ellipse rx=\"41\" ry=\"10\" fill=\"#75412b\"/>\n <use href=\"#berry\" x=\"-25\" y=\"-6\"/><use href=\"#berry\" x=\"-10\" y=\"-12\"/>\n <ellipse cx=\"10\" cy=\"-8\" rx=\"10\" ry=\"15\" fill=\"url(#egg)\" transform=\"rotate(-9)\"/><ellipse cx=\"27\" cy=\"-10\" rx=\"10\" ry=\"15\" fill=\"url(#egg)\" transform=\"rotate(11 27 -10)\"/>\n <path d=\"M-41-2Q0 8 41-2L33 23Q31 27 24 28Q0 32-27 27Q-33 26-34 22Z\" fill=\"url(#bread)\"/><path d=\"M-36 8Q-5 14 36 8M-33 18Q-3 24 33 18M-21 3L-16 27M-1 4V27M20 3L15 27\" fill=\"none\" opacity=\".72\"/><path d=\"M-40-2Q-1 6 40-2\" stroke-width=\"5\" stroke=\"#ffe2a2\"/></g>\n <g id=\"pie\" stroke=\"#82442c\" stroke-width=\"2.7\"><path d=\"M-39 0L-32 16Q-3 25 31 17L40 0Z\" fill=\"url(#bread)\"/><path d=\"M-23 5l3 11m9-9 2 10m10-9v9m11-10-1 9m12-11-3 11\" stroke=\"#be5c28\" fill=\"none\"/><path d=\"M-40 0Q-42-15-21-15Q-8-26 4-18Q20-21 25-15Q41-15 40-1Q41 6 33 5Q29 11 20 8Q11 14 1 10Q-12 14-18 9Q-28 12-33 5Q-43 5-40 0Z\" fill=\"url(#bread)\"/><ellipse cy=\"-4\" rx=\"32\" ry=\"10.5\" fill=\"#b82e49\"/><path d=\"M-27 0L-10-12M-11 4L10-11M7 5L27-8M-24-10L-5 4M-6-13L15 3M10-13L28-1\" stroke=\"#ffd184\" stroke-width=\"4.6\" fill=\"none\"/></g>\n <g id=\"steam\" fill=\"none\" stroke=\"#fff6d4\" stroke-width=\"5\"><path d=\"M-11-5q6-9-1-15t1-14M3 0q8-8 0-16t2-19M17-4q9-9 2-14\"/></g>\n <g id=\"bloom\"><use href=\"#plant\" transform=\"scale(.65)\"/><path d=\"M0-10q-16 1-10-10-2-11 9-7 9-9 11 2 11 3 2 11 0 9-12 4Z\" stroke=\"#a85529\" stroke-width=\"1.4\" fill=\"#ffe7a7\"/><circle cy=\"-19\" r=\"5\" fill=\"#f89949\"/></g>\n <g id=\"fork\" stroke=\"#fff6dd\" stroke-width=\"5\" fill=\"none\"><path d=\"M-13-17v12q7 10 14 0v-12M-6-17v34M12 17v-34q-8 5-5 17h5\"/></g>\n <g id=\"chair\" stroke=\"#793d2b\" stroke-width=\"3\"><path d=\"M-14 6v40M16 6v40\" stroke-width=\"7\"/><rect x=\"-21\" y=\"-10\" width=\"43\" height=\"43\" rx=\"13\" fill=\"url(#wood)\"/><path d=\"M-12 0h24m-24 10h24M-12 20h24\" stroke=\"#a75a31\"/></g>\n <g id=\"post\"><rect x=\"-6\" y=\"0\" width=\"13\" height=\"112\" rx=\"4\" fill=\"url(#wood)\" stroke=\"#793d2b\" stroke-width=\"3\"/></g>\n <pattern id=\"check\" width=\"22\" height=\"22\" patternUnits=\"userSpaceOnUse\"><rect width=\"22\" height=\"22\" fill=\"#fff6d5\"/><path d=\"M0 5.5H22M5.5 0V22\" stroke=\"#e57454\" stroke-width=\"11\" opacity=\".54\"/></pattern>\n<g id=\"oven\" stroke=\"#733a2c\" stroke-width=\"3\">\n<ellipse cx=\"14\" cy=\"115\" rx=\"176\" ry=\"22\" fill=\"#3f6433\" stroke=\"none\" opacity=\".28\"/>\n<rect x=\"67\" y=\"-91\" width=\"36\" height=\"65\" rx=\"4\" fill=\"#d07544\"/><rect x=\"61\" y=\"-97\" width=\"49\" height=\"15\" rx=\"5\" fill=\"#ffe3a4\"/>\n<rect x=\"-126\" y=\"-36\" width=\"255\" height=\"148\" rx=\"8\" fill=\"#ffdfa1\"/>\n<path d=\"M-123 45H126V109H-123Z\" fill=\"#d7804a\"/><path d=\"M-120 65H126M-120 88H126M-94 46v18m51 0v24m27 0v20M10 46v18M76 88v20m24-44v24\" stroke=\"#f8ab6f\" stroke-width=\"4\" fill=\"none\"/>\n<path d=\"M-142-23L-104-71Q-99-76-91-76H86Q97-76 104-72L144-20V-9H-142Z\" fill=\"url(#roof)\"/>\n<path d=\"M-132-33H135M-115-51H117M-98-68H102\" stroke=\"#156451\" stroke-width=\"4\" fill=\"none\"/>\n<path d=\"M-129-36H132M-112-54H113M-95-71H99\" stroke=\"#7cc99c\" stroke-width=\"3\" fill=\"none\"/>\n<rect x=\"-148\" y=\"-22\" width=\"296\" height=\"14\" rx=\"7\" fill=\"#ffe4ae\"/>\n\n<path d=\"M-107 106V62A105 95 0 0 1 103 62V106Z\" fill=\"url(#barn)\"/>\n<path d=\"M-98 48Q-90-14-4-20Q82-16 94 48\" stroke=\"#ffc883\" stroke-width=\"12\" stroke-dasharray=\"31 6\" fill=\"none\"/>\n<path d=\"M-78 94V59A77 68 0 0 1 76 59V94Z\" fill=\"url(#fire)\" stroke=\"#92422e\" stroke-width=\"8\"/>\n<g fill=\"#ffcf4b\" stroke=\"#f57736\"><path d=\"M-39 75Q-68 58-45 29Q-41 52-33 49Q-5 26-15 11Q16 21 18 47Q32 42 39 24Q59 70 34 76Z\"/></g>\n<path d=\"M-10 73Q-34 60-11 40Q-12 58-3 53Q11 40 10 30Q34 52 20 73Z\" fill=\"#fff3a4\" stroke=\"none\"/><path d=\"M-69 70H66\" stroke=\"#4e3227\" stroke-width=\"8\"/>\n<rect x=\"-121\" y=\"88\" width=\"243\" height=\"20\" rx=\"6\" fill=\"url(#wood)\"/>\n</g>\n<g id=\"hen\" stroke=\"#83452c\" stroke-width=\"2.8\">\n<path d=\"M19 1Q38-22 39-6Q55-11 40 14Q50 29 25 34L15 17Z\" fill=\"url(#egg)\"/>\n<ellipse cx=\"3\" cy=\"14\" rx=\"34\" ry=\"26\" fill=\"url(#egg)\"/>\n<path d=\"M-14-14Q-24-21-18-27Q-14-31-11-26Q-7-39 1-30Q7-36 11-28Q13-20 4-14\" fill=\"#e54638\"/>\n<circle cx=\"-10\" cy=\"-3\" r=\"18\" fill=\"#fff6d5\"/>\n<path d=\"M-27-4l-11 6 12 4Z\" fill=\"#ffb635\"/><circle cx=\"-17\" cy=\"-7\" r=\"3\" fill=\"#332827\" stroke=\"none\"/>\n<path d=\"M-3 17Q7 0 28 12Q14 37-3 17Z\" fill=\"#f3c98a\"/>\n<path d=\"M-46 31Q-3 26 40 32L27 52Q-6 62-31 50Z\" fill=\"url(#bread)\"/>\n<ellipse cx=\"-23\" cy=\"31\" rx=\"10\" ry=\"13\" transform=\"rotate(-16 -23 31)\" fill=\"url(#egg)\"/><ellipse cx=\"-6\" cy=\"29\" rx=\"10\" ry=\"14\" fill=\"url(#egg)\"/><ellipse cx=\"12\" cy=\"31\" rx=\"10\" ry=\"13\" transform=\"rotate(21 12 31)\" fill=\"url(#egg)\"/>\n<path d=\"M-42 36q27 14 78 0\" fill=\"none\" stroke=\"#a6632c\" stroke-width=\"6\"/></g>"
  const animals=['fox','owl','otter','platypus','panda','tortoise','rabbit','kangaroo','koala','bear']
  let serial=0
  function install(){
    if(!window.VillageCraft||VillageCraft.sites.some(s=>s.id==='restaurant'))return
    VillageCraft.sites.push({id:'restaurant',at:[x,y],box:[72,155],door,
      name:['Restaurant','餐廳'],cue:['Bake a berry pie for Otter','為水獺焗士多啤梨批'],
      open:()=>VillagePieKitchen197.open('walk')})
    for(const [a,b] of [[1970,491],[1992,508],[2003,530],[2013,551],[2038,547],[2050,529],[2064,511]]){
      oval(a,b+2,12,7,'#a26845');oval(a,b,12,7,'#ffdfad','#c68e51',1.4);line(a-6,b-2,a,b-4,'#fff6cf',2)
    }
    // An open terrace, not a wall. Register a visual target only. Existing solid
    // limits and routing, including player-built lots, remain exactly as before.
    // The raised deck is above the tree canopy on the eastern perimeter.
    const rise=57
    obj(x,y+rise,1,()=>at(0,-rise,1,front),0,0)
    shadows.at(-1)[1]=y
    const terrace=items.at(-1)
    terrace.gate='restaurant';terrace.w=133;terrace.h=rise/.7
  }
  function berry(a,b,k){
    at(a,b,k,()=>{
      path('M-10-7Q-4-14 1-9Q11-14 11-3Q12 4 1 11Q-10 7-10-7Z',grad(-9,19,'#ff9071','#da3749','#9f2647'),'#763338',1.7)
      path('M0-9Q-8-16-9-11L-4-6L0-7L5-5L9-10Q7-13 3-11L4-16L-1-15Z','#68a949','#2d6431',1.3)
      for(const [i,j] of [[-4,-3],[3,-2],[0,4]])oval(i,j,1,1.6,ivory)
    })
  }
  function pie(k=1){
    at(0,0,k,()=>{
      path('M-26-1L-21 9Q0 17 21 9L26-1Z',grad(-1,14,'#ffbf53','#b8562e'),ink,2)
      for(let j=-2;j<3;j++)line(j*8,4,j*7,10,'#853826',1.4)
      oval(0,-1,26,10,'#ffbf5c',ink,2)
      oval(0,-1,22,7,'#b72b4e')
      for(const j of [-11,0,11])for(const d of [-1,1])line(j-5,-1+d*5,j+5,-1-d*5,'#ffd779',2.6)
      for(let j=0;j<19;j++){
        let a=j*2*Math.PI/19
        oval(24*Math.cos(a),-1+8.4*Math.sin(a),3.2,1.65,'#ffe289')
      }
    })
  }
  function weave(k=1){
    at(0,0,k,()=>{
      oval(0,10,21,4,'#59321e42')
      path('M-12-4C-9-30 9-30 13-4',null,ink,5)
      path('M-12-4C-9-30 9-30 13-4',null,'#efab4d',2.7)
      oval(0,-2,18,5,'#814132',ink,1.7)
      berry(-9,-4,.56);berry(-2,-6,.53)
      oval(7,-6,5.3,7.3,grad(-13,14,'#fffdf4','#ffdc9a'),ink,1.35,.2)
      path('M-18-3Q0 2 18-3L14 8Q13 11 8 11H-8Q-13 11-14 8Z',grad(-2,13,'#ffdb78','#e48836'),ink,1.8)
      path('M-14 4Q0 8 14 4M0 0V10M-9-1L-7 9M9-1L7 9',null,'#9c512c',1.35)
      path('M-17-2Q0 2 17-2',null,'#fff3ad',2.1)
    })
  }
  function canopy(jade){
    const c=jade?['#69d1bb','#148071','#0d5b55']:['#ff9d68','#ed633b','#a74029']
    for(let i=0;i<8;i++){
      const a=-58+14.5*i,b=a+14.5,u=-73+18.25*i,v=u+18.25
      const z=i%2?['#fffde2','#ffedb7','#ffd594']:c
      path('M'+a+' -126H'+b+'L'+v+' -91H'+u+'Z',grad(-126,35,...z),ink,1.6)
      path('M'+u+' -91H'+v+'V-86Q'+(v-1)+' -75 '+(v-9.1)+' -75Q'+u+' -76 '+u+' -86Z',grad(-91,16,z[1],z[2]),ink,1.7)
      line(a+2,-123,b-1,-123,'#fffbe279',2)
    }
  }
  function front(){
    g.lineCap=g.lineJoin='round'
    oval(0,2,85,14,'#2b503953')
    // Timber deck with an open back, two chairs, linen, crockery and a menu.
    rect(-67,-111,134,103,8,'#743d2b',ink,2)
    rect(-63,-104,126,82,6,grad(-99,87,'#502f35','#b66540','#ffc57c'),ink,2)
    for(let i=0;i<4;i++){
      let a=i*30-59
      rect(a,-86,28,44,7,grad(-75,45,'#5aa6a8','#d1ece3'),'#65382b',2)
      line(a+14,-85,a+14,-44,ivory,2);line(a,-63,a+27,-63,ivory,2)
      line(a+2,-68,a+10,-76,'#ffffe8bc',2)
    }
    rect(-76,-16,152,17,5,grad(-16,17,'#f6c171','#ab4d2c'),ink,2)
    path('M-76-14L-58-39H59L76-14Z',grad(-39,25,'#e9a35b','#f6c683'),ink,2.2)
    for(let i=-2;i<3;i++)line(i*22,-37,i*27,-14,'#af603b',1.5)
    for(let i of [-1,1]){
      rect(i*62-4,-108,8,91,3,grad(-82,67,'#e0864b','#f7b968'),ink,2)
      rect(i*24-13,-57,27,33,8,'#f1ad52',ink,2)
      rect(i*24-9,-53,19,7,3,'#824635',ink,1.6)
      line(i*23,-24,i*23,-10,ink,5)
    }
    path('M-38-46H35L50-32V-17Q39-12 26-19Q13-11 1-18Q-13-11-25-19Q-37-12-49-18V-32Z','#fff4d6',ink,2)
    for(let j=-42;j<=43;j+=16)line(j,-31,j,-20,'#ef8967a9',8)
    line(-46,-25,48,-25,'#e66c528f',6);line(-47,-32,48,-32,ink,1.6)
    for(let j of [-24,22]){oval(j,-37,14,4.7,'#f7ffed',tea,1.6);oval(j,-37,9,2,'#c3e9d5')}
    rect(-4,-47,8,11,3,'#86cfcd',ink,1.5);line(0,-48,0,-55,pine,2.3)
    berry(0,-55,.54)
    canopy(false)
    // The fork and spoon are visible long before pupils can read the label.
    oval(0,-127,37,27,'#ffcd6b',ink,2.5)
    oval(0,-127,32,23,grad(-149,46,'#338679','#104a45'),ivory,2.6)
    path('M-18-140V-130Q-12-120-6-130V-140M-12-140V-112M9-125V-112',null,ivory,3.8)
    oval(9,-133,6.4,9,ivory);star(21,-119,4,'#ffdd73')
    for(let i=0;i<2;i++){let a=47+i*16;line(a,-34,a+3,-5,ink,4)}
    rect(37,-38,36,30,5,tea,'#a96233',3)
    at(55,-27,1,()=>pie(.47));line(45,-16,64,-16,honey,2)
    rect(-74,-26,28,17,5,'#c56737',ink,2)
    for(const [i,j] of [[-70,-28],[-59,-34],[-49,-27]]){
      oval(i-2,j,8,5,'#77ad42',pine,1.3,.7);oval(i+2,j-2,7,4,'#98c842',pine,1.3,-.7)
      berry(i,j-4,.55)
    }
  }
  function outside(){
    if(trail12)return
    const book=state.rainbow?.[year],ornaments=book?.career24?.decor?.[2]||[]
    if(ornaments.length&&x>X-100&&x<X+width/scale+105&&y>Y-50&&y<Y+height/scale+205)at(x,y,1,()=>{
      if(ornaments.includes(1)){
        g.save();g.beginPath();g.rect(-75,-128,150,55);g.ellipse(0,-127,37,27,0,0,TAU);g.clip('evenodd')
        canopy(true);g.restore()
      }
      if(ornaments.includes(0))for(let [i,c] of [[-1,'#ff8390'],[1,'#64d1cd']]){
        line(i*64,-94,i*67,-139,ink,1.5)
        oval(i*67,-142,12,15,c,ink,1.8);oval(i*67-4,-147,3,4,ivory)
      }
      if(ornaments.includes(2)){
        path('M-59-77Q0-56 59-77',null,ink,1.9)
        for(const j of [-2,-1,0,1,2]){let a=j*23,b=-65-j*j*1.9;oval(a,b,9,8,'#ffde7660');star(a,b,7.2,'#fff2a0')}
      }
    })
  }

  // Draw order supplies on the ground before villagers and the walking pupil.
  // The hen and her basket match the picture used in the Farm room.
  function henAndNest(){
    const lineInk='#794129',shell=grad(-10,41,'#fff6d8','#ffe2ad','#df8b50')
    oval(2,50,47,10,'#50432242')
    path('M19 1Q38-22 39-6Q55-11 40 14Q50 29 25 34L15 17Z',shell,lineInk,3)
    oval(3,14,34,26,shell,lineInk,3)
    path('M-14-14Q-24-21-18-27Q-14-31-11-26Q-7-39 1-30Q7-36 11-28Q13-20 4-14','#e54638',lineInk,3)
    oval(-10,-3,18,18,'#fff6d5',lineInk,3)
    path('M-27-4L-38 2L-26 6Z','#ffb635',lineInk,2.6)
    oval(-17,-7,3,3,'#332827');oval(-18,-8,1,1,'#fffdf2')
    path('M-3 17Q7 0 28 12Q14 37-3 17Z','#f3c98a',lineInk,3)
    path('M-46 31Q-3 26 40 32L27 52Q-6 62-31 50Z',grad(29,26,'#ffe28c','#e89741'),lineInk,3)
    const egg=grad(16,23,'#fffdf1','#fff5cf','#f4cd97')
    for(let i=-1;i<2;i++)oval(-5+i*18,i?31:29,10,i?13:14,egg,lineInk,2.7,i*.28)
    path('M-42 36Q-15 50 36 36',null,'#a6632c',6)
    path('M-37 36Q-15 47 34 36',null,'#ffcc67',3)
  }
  function farmGround(){
    if(trail12||X>=1475||X+width/scale<=1160||Y>=1060||Y+height/scale<=815)return
    const book=state.rainbow?.[year]
    if(!book?.table197||!window.VillagePieKitchen197?.inProgress())return
    at(1207,949,1.05,()=>weave(1.22))
    at(1252,881,.70,henAndNest)
    const f=book.farm14
    for(let j=0;j<3;j++)if(f?.beds[j]===1)at(1242+j*54,983,1,()=>berry(0,0,1))
  }
  // Keep clothing and the original player silhouette. On the guided return
  // trip only, hang the packed basket at the free side of the walking buddy.
  function carry(){
    if(trail12||classic||!state.rainbow?.[year]?.table197||window.VillageAtlas?.aim()?.id!=='restaurant'||
      !window.VillagePieKitchen197?.packed())return
    const direction=P.d>4?-1:1,hand=layerSet(buddy)[2]
    const side=direction*(['plain','scarf','glasses','scientist','hero'].includes(hand)?1:-1)
    const wave=quiet||!P.moving?0:Math.sin(P.phase)
    at(side*(20+wave*2),-11.5-Math.abs(wave)*1.8,.76,()=>{g.rotate(side*(wave*.105-.07));weave()})
  }
  function trail(){
    if(!route.length||trail12||!state.rainbow?.[year]?.table197||!window.VillagePieKitchen197?.inProgress())return
    const dest=VillageAtlas.aim()?.id
    if(dest!=='restaurant'&&dest!=='farm')return
    let a=P.x,b=P.y,gap=110
    for(const [u,v] of route){
      const len=hyp(u-a,v-b)
      for(;gap<len;gap+=205){
        const x=a+(u-a)*gap/len,y=b+(v-b)*gap/len
        if(x>X-30&&x<X+width/scale+30&&y>Y-30&&y<Y+height/scale+30)at(x,y,1,()=>{
          oval(0,-5,22,21,'#fff6d9','#326455',2);weave(.84)
        })
      }
      gap-=len;a=u;b=v
    }
  }

  // Trusted local, original SVG parts. Use a private ID space for every drawing,
  // including the wardrobe artwork, so a second instance never borrows its paint.
  const seq=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
  const use=(what,a,b,k=1)=>`<use href="#${what}" transform="translate(${a} ${b}) scale(${k})"/>`
  const move=(a,b,k,contents,cls='')=>`<g class="${cls}" transform="translate(${a} ${b}) scale(${k})">${contents}</g>`
  function paint(box,view,art,cls='vtScene'){
    const prefix='vt'+(++serial)+'-',svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false" stroke-linejoin="round" stroke-linecap="round"><defs>${symbols}</defs>${art}</svg>`
    const node=el('div',box)
    node.className=cls
    node.innerHTML=svg.replace(/(\bid="|url\(#|href="#)([a-zA-Z0-9_.:-]+)/g,(m,p,id)=>p+prefix+id)
    return node
  }
  function pupil(i,a,b,sz,wave=false){
    let portrait=window.MathQuizGraphics?.classroomPortrait(animals[i],wave?'wave':'standing',layerSet(i),'vt197')
    if(!portrait)return ''
    // Shared portraits can serialize the paw's paint as a quoted CSS reference.
    // Bind it to this exact outfit before the scene adds its own ID prefix.
    const coat=portrait.match(/\bid="([^"]+-fur)"/)?.[1]
    if(coat)portrait=portrait.replace(/url\((?:&quot;|&apos;|['"])?#fur(?:&quot;|&apos;|['"])?\)/g,'url(#'+coat+')')
    if(i===2&&wave)portrait=portrait.replace(/<g(?=[^>]*><path d="M143 216Q134 187)/,'<g class="vtWave"')
    return portrait.replace('width="512" height="512"',`x="${a-sz/2}" y="${b-sz}" width="${sz}" height="${sz}"`)
  }
  const egg=(a,b,k=1)=>move(a,b,k,'<path d="M-10-2Q-6-18 0-16Q8-14 11 1Q12 15 0 15Q-13 15-10-2Z" fill="url(#egg)" stroke="#85452f" stroke-width="1.8"/>')
  const bowl=(counted=false)=>`<path d="M-56-56L-8-3" stroke="#793825" stroke-width="12"/><path d="M-56-56L-8-3" stroke="#f3ac60" stroke-width="6"/>
    <ellipse cy="-19" rx="50" ry="13" fill="#7c412a" stroke="#743628" stroke-width="3"/><path d="M-48-18Q-31-46-21-36Q-6-55 4-33Q25-40 46-15L31 3H-36Z" fill="#fff9d4" stroke="#ebb764" stroke-width="2"/>
    ${counted?'<path d="M-25-28Q-17-42 1-32Q18-22 29-34M-12-22Q-2-18 11-23" fill="none" stroke="#ea7569" stroke-width="4"/>':use('berry',-12,-30,.85)+use('berry',8,-32,.96)}
    <path d="M-50-19Q-46 33 0 34Q44 33 50-19Q3-4-50-19Z" fill="url(#roof)" stroke="#51342b" stroke-width="3"/>
    <path d="M-48-15Q0-2 48-15M-41 1Q0 10 41 1" fill="none" stroke="#fff2b0" stroke-width="5"/>`
  function countryside(sea=false){
    return `<rect width="680" height="254" fill="url(#sky)"/>
    <circle cx="${sea?110:565}" cy="57" r="36" fill="#ffe17c" stroke="#fff9c7" stroke-width="6"/>
    <path d="M20 71Q27 52 46 58Q61 23 87 53Q104 49 119 70ZM387 38Q395 23 414 27Q428 4 446 23Q469 17 477 38Z" fill="#fffef1" opacity=".81"/>
    <path d="M0 124Q96 62 195 92Q260 54 377 103Q512 51 648 103L680 103V171H0Z" fill="#76b792"/>
    <path d="M0 120Q123 77 237 113Q344 92 414 127Q494 82 680 112V254H0Z" fill="url(#grass)"/>
    ${sea?`<path d="M0 111H680V254H0Z" fill="url(#river)"/><path d="M0 121H680M31 157h104m-68 6h57m372-23h123m-75 8h114" stroke="#d4fff0" fill="none" stroke-width="4"/>
    <path d="M104 123L117 135H169L182 123Z" fill="#cc6039" stroke="#8f4329" stroke-width="2"/><path d="M140 65v61" stroke="#774131" stroke-width="4"/>
    <path d="M135 72v46h-29ZM145 70v47h30Z" fill="#ffffdf"/>
    <path d="M10 183Q262 155 685 184V254H0Z" fill="url(#wood)" stroke="#985134" stroke-width="3"/>
    <path d="M0 201H680M0 226H680M124 183l-17 17M521 201l20 27M205 228l-12 30" stroke="#a46032" stroke-width="3" fill="none"/>`:
    `<path d="M270 115Q500 131 389 164Q325 201 469 254H557Q412 200 481 162Q543 117 270 115Z" fill="url(#river)" stroke="#fff0a5" stroke-width="6"/><path d="M420 143h38m-55 32h35m-13 41h30m-9 10h18" stroke="#cefff3" stroke-width="5"/>`}
    ${use('tree',15,166,1.15)}${use('tree',666,158,1.2)}`
  }
  function henhouse(){
    return `<g stroke="#863d2b" stroke-width="3"><path d="M54 101L112 41H244L281 104V154H55Z" fill="url(#barn)"/>
    <path d="M103 44L239 44L290 104H156Z" fill="url(#edge)"/><path d="M51 106L106 44L165 106H51" fill="#ee8847" stroke="#fff1bc" stroke-width="5"/>
    <path d="M72 154V108H134V154M72 109L132 153M72 152L131 109" fill="#9f4831" stroke="#fff4c6" stroke-width="4"/><rect x="90" y="75" width="29" height="20" rx="2" fill="#854228" stroke="#fff3c8"/>
    <rect x="176" y="113" width="56" height="31" rx="5" fill="#77c7c9" stroke="#fff6db"/><path d="M204 113V144M176 128H232" stroke="#fff6db"/></g>`
  }
  function markedBed(beds,j){
    if(beds.includes(1))return beds[j]===1
    if(beds.includes(-1))return beds[j]===-1
    return j===0
  }
  function patch(beds,needed,example){
    const bed=(id,j)=>{
      const target=!example&&needed&&markedBed(beds,j)
      return move(78+j*105,211,1,`<path d="M-54 8L-42-24H44L55 8V17H-54Z" fill="url(#wood)" stroke="${target?'#fffdd4':'#78412b'}" stroke-width="${target?6:3}"/>
      <path d="M-49 5L-39-20H41L50 5Z" fill="#874532" stroke="#723924" stroke-width="2"/>
      ${id<0?'<path d="M-32-14H32M-36-6H36" stroke="#ba7750" stroke-width="5"/>':
       seq(3,i=>example?use('plant',i*30-30,-7,.85)+use('berry',i*30-30,-5,.97):
        move(i*30-30,-5,1,use('plant',0,-3,i===0 ? .5 : i===1 ? .75 : .93)+
          (id===1?(i===0?'':i===1?use('bloom',0,-13,.6):use('berry',0,-1,.92)):`<path d="M-9-6Q0-10 10-6L3 14Q1 18-2 14Z" fill="#f88232" stroke="#924229" stroke-width="2"/>`),'vtPlant'))}
      ${target?'<path d="M-10-53H10L0-40Z" fill="#ffda5a" stroke="#805022" stroke-width="3"/>':''}`)
    }
    return seq(3,j=>bed(beds[j]??-1,j))
  }
  function garden(q,practice,missingB,missingE){
    const beds=practice?[1,1,1]:(state.rainbow?.[year]?.farm14?.beds||[-1,-1,-1])
    return countryside()+use('tree',273,121,.73)+henhouse()+
    `<path d="M296 171Q386 122 507 171L519 201Q419 165 292 202Z" fill="url(#wood)" stroke="#8c472d" stroke-width="3"/>
    <path d="M301 153Q401 116 508 154M299 143V180M508 141V182" stroke="#874429" fill="none" stroke-width="6"/>
    ${pupil(buddy,402,181,135)}${use('basket',411,197,1.06)}
    <path d="M507 124L569 63L644 123V204H508Z" fill="url(#bread)" stroke="#803d2d" stroke-width="4"/>
    <path d="M495 128L564 61Q569 56 578 61L653 128" stroke="#723828" stroke-width="19" fill="none"/>
    <path d="M495 128L564 61Q569 56 578 61L653 128" stroke="#e5663d" stroke-width="12" fill="none"/>
    <rect x="533" y="125" width="82" height="79" rx="19" fill="#824032"/>
    ${patch(beds,missingB,practice)}${use('hen',568,158,1.35)}
    ${missingE?'<path d="M554 86h27l-14 17Z" fill="#ffdb54" stroke="#74432c" stroke-width="3"/>':''}
    ${use('bloom',13,243)}${use('bloom',652,240,1.4)}`
  }
  function tray(n,a,b,s=1,steam=true){
    const k=Math.min(1,278/(n*86))
    return move(a,b,s,`<rect x="-153" y="-11" width="306" height="34" rx="11" fill="#764134" stroke="#f4bd67" stroke-width="6"/><ellipse cy="24" rx="149" ry="4" fill="#80371e" opacity=".3"/>
      ${seq(n,i=>move((i-(n-1)/2)*88*k,-6,k,use('pie',0,0)+(steam?'<g class="vtSteam">'+use('steam',0,-22)+'</g>':''),'vtWholePie'))}`)
  }
  function slice(a,b,k=1){
    return move(a,b,k,`<path d="M-14-9Q0-16 14-9L2 12Q0 15-2 12Z" fill="#e45760" stroke="#773422" stroke-width="2.4"/>
      <path d="M-13-10Q0-17 13-10" stroke="#ee9944" stroke-width="6"/><path d="M-7-7L5 0M4-8L-3-2" stroke="#ffe7a0" stroke-width="3"/>`,'vtSlice')
  }
  function wheel(cut){
    const rays=seq(cut,i=>`<path d="M0-2L0-39" transform="rotate(${i*360/cut})" stroke="#fff0b6" stroke-width="4.5"/>`)
    return `<circle r="43" fill="#ffb75e" stroke="#853f2d" stroke-width="3"/><circle r="36.5" fill="#d34655" stroke="#e49142" stroke-width="4"/>
      ${seq(cut,i=>`<circle cx="0" cy="-25" r="5.2" fill="#f77270" transform="rotate(${(i+.5)*360/cut})"/>`)}
      ${rays}<circle r="4" fill="#ffde97"/>`
  }
  // The counter is seen from above when the tray comes out. This is the
  // exact number of portions the pupil will use on the next card.
  function board(q){
    const cut=q.y===3||q.y===4,k=Math.min(.92,283/(q.n*95))
    const food=seq(q.n,i=>move((i-(q.n-1)/2)*95*k,-3,k,cut?wheel(q.cut):use('pie',0,1,1.16)+`<g class="vtSteam">${use('steam',0,-19,.86)}</g>`,'vtFinishedPie'))
    return move(369,184,1,`<ellipse cy="45" rx="166" ry="13" fill="#793e2844"/>
      <rect x="-164" y="-48" width="328" height="103" rx="20" fill="#a25734" stroke="#723823" stroke-width="3"/>
      <rect x="-164" y="-56" width="328" height="102" rx="19" fill="#ffcf7c" stroke="#80452b" stroke-width="4"/>
      <rect x="-155" y="-47" width="310" height="85" rx="13" fill="none" stroke="#eb9b50" stroke-width="4"/>
      <path d="M-143 21H143M-143-19H143" stroke="#f6b665" stroke-width="3"/>${food}`,'vtBoard')
  }
  function plate(a,b,n,k=1,blue=false){
    const cap=Math.min(.97,2.05/Math.max(1,n)),gap=33*cap
    return move(a,b,k,`<ellipse cy="2" rx="40" ry="21" fill="#635443" opacity=".28"/>
      <ellipse rx="40" ry="21" fill="#fffaf0" stroke="#326460" stroke-width="2.7"/>
      <ellipse cy="-2" rx="34" ry="16" fill="${blue?'#83ccff':'#daeae2'}" stroke="${blue?'#1363a9':'#8ec3b6'}" stroke-width="2"/>
      ${seq(n,j=>slice((j-(n-1)/2)*gap,-5,cap))}`,'vtPortion')
  }
  // Put every slice and place setting on the terrace. The close-up after
  // serving focuses on the two friends in the foreground.
  function party(q,given){
    const n=q.guests,many=n>6,cols=many?Math.ceil(n/2):n
    const remaining=q.total-given*n
    const served=seq(n,i=>{
      const row=Math.floor(i/cols),inRow=Math.min(cols,n-row*cols)
      const gap=Math.min(88,429/inRow),scale=Math.min(many ? .54:.89,gap/86)
      return plate(374+((i%cols)-(inRow-1)/2)*gap,(remaining?(many?202+row*25:214):(many?181+row*36:195)),given,scale)
    })
    if(!remaining)return served
    const rows=remaining>17?2:1,per=Math.ceil(remaining/rows)
    const scale=Math.min(rows===1?(many ? .85:1):.55,397/(32*per))
    const loose=seq(remaining,i=>{
      const row=Math.floor(i/per),count=Math.min(per,remaining-row*per)
      return slice((i%per-(count-1)/2)*32*scale,(row-(rows-1)/2)*17.2,scale)
    })
    const half=Math.max(74,per*16*scale+7)
    const height=many?35:40
    return move(374,many?169:172,1,`
      <rect x="${-half}" y="${-height/2+3}" width="${2*half}" height="${height}" rx="13" fill="#82402d" stroke="#713928" stroke-width="2.4"/>
      <rect x="${-half}" y="${-height/2}" width="${2*half}" height="${height}" rx="13" fill="#ffd373" stroke="#794431" stroke-width="2.6"/>
      <rect x="${6-half}" y="${4-height/2}" width="${2*half-12}" height="${height-8}" rx="10" fill="#ffe7ac" stroke="#ffb754" stroke-width="2"/>
      ${loose}`,'vtTray')+served
  }
  function fillPlates(root,q,given){
    const group=root.querySelector('.vtScene .vtParty')
    if(!group||!Number.isInteger(given)||given<0||given>q.each)return
    group.innerHTML=party(q,given)
    group.setAttribute('data-each',given)
  }
  function longTable(q,packed){
    // Viewed from above, the extra leaf holds up to 15 guests. Keep a
    // complete equally shared table in the pre-service review as well.
    return `<g stroke="#763e2e" stroke-width="3">
      <path d="M184 213V251M562 213V251" stroke-width="12"/>
      <path d="M177 155H571L607 186V234Q585 248 563 235Q541 248 519 235Q494 248 469 235Q446 248 424 235Q395 248 374 235Q346 248 322 235Q298 248 274 235Q252 248 227 235Q205 248 185 235Q164 248 141 235V185Z" fill="url(#check)"/>
      <path d="M143 229H605" stroke="#edab65" stroke-width="4"/>
      <rect x="151" y="161" width="446" height="72" rx="21" stroke="none" fill="#fff2cc" opacity=".28"/>
      </g>
      <g class="vtParty" data-each="${packed?q.each:0}">${party(q,packed?q.each:0)}</g>`
  }
  function mixTray(q){
    // One group of two berries and one egg per pie. No extra fruit in the
    // mixing bowl until these portions have been counted.
    const gap=Math.min(64,245/q.n),span=q.n*gap
    return move(150,211,1,`
      <rect x="${-span/2-4}" y="-31" width="${span+8}" height="65" rx="14" fill="#804628" stroke="#743824" stroke-width="3"/>
      <rect x="${-span/2-4}" y="-34" width="${span+8}" height="64" rx="14" fill="#eea755" stroke="#7b4031" stroke-width="2.5"/>
      ${seq(q.n,i=>move((i-(q.n-1)/2)*gap,-2,1,`
        <rect x="${-gap/2+1.5}" y="-28" rx="10" width="${gap-3}" height="56" fill="#fff2ca" stroke="#a36636" stroke-width="1.5"/>
        ${use('berry',-gap*.217,-12,Math.min(.82,gap/64))}${use('berry',gap*.217,-12,Math.min(.82,gap/64))}
        ${egg(0,13.25,.74)}`,'vtMixSet'))}`,'vtMixTray')
  }
  function setTable(q,packed,served){
    if(q.y===1){
      if(packed||served)return tray(q.n,379,186,.55,true)
      return seq(q.plated,i=>move(252+i*247,181,.77,use('pie',0,0),'vtAtTable'))
    }
    if(q.y===3){
      return plate(252,183,q.each,1)+plate(499,183,q.each,1)+
       `<path d="M367 181L360 158H388L382 181Z" fill="url(#roof)" stroke="#73432b" stroke-width="3"/>${use('bloom',374,154)}`
    }
    if(q.y===4){
      const pieces=packed||served?q.n*q.part:0,rows=Math.max(1,Math.ceil(pieces/5))
      const cols=Math.ceil(pieces/rows),size=rows===3 ? .51 : rows===2 ? .61 : Math.min(.95,3.12/Math.max(1,cols))
      const dx=Math.min(34,104/Math.max(1,cols)),dy=rows===2?21:17
      return move(376,184,1,`<ellipse rx="76" ry="35" stroke="#174678" stroke-width="4" fill="#58b6fa"/>
       <ellipse rx="69" ry="30" fill="#a5ddfd" stroke="#287bc3" stroke-width="2"/>
       ${seq(pieces,i=>{
         const r=Math.floor(i/cols),count=Math.min(cols,pieces-r*cols)
         return slice(((i%cols)-(count-1)/2)*dx,(r-(rows-1)/2)*dy,size)
       })}`,'vtBluePlate')
    }
    if(packed||served)return tray(q.n,379,186,.56)
    return `<path d="M367 181L360 158H388L382 181Z" fill="url(#roof)" stroke="#73432b" stroke-width="3"/>${use('bloom',374,155,1.12)}`
  }
  function bakery(q,hot,out=false){
    return `<rect width="680" height="254" fill="url(#bread)"/>
    ${seq(11,i=>`<rect width="57" height="220" x="${i*63}" y="-9" rx="3" fill="#ffe8af" opacity=".86"/>`)}
    <rect x="15" y="12" width="200" height="140" rx="28" fill="url(#sky)" stroke="#9e5131" stroke-width="6"/>
    <path d="M19 101Q106 55 212 90V150H19Z" fill="#8bc76b"/><path d="M115 15V150M18 69H211" stroke="#fff1ce" stroke-width="6"/>
    <path d="M7 19Q35-10 64 12Q49 55 21 102Z" fill="url(#check)"/>
    ${use('oven',367,93,.99)}
    <path d="M516 65h158m-158 5h158" stroke="#843e24" stroke-width="8"/>
    ${seq(3,i=>move(542+i*51,52,.7,`<rect x="-24" y="-40" width="48" height="54" rx="11" fill="#fff6d5" stroke="#7b4330" stroke-width="4"/><rect x="-25" y="-48" width="50" height="13" rx="5" fill="url(#roof)" stroke="#643422" stroke-width="3"/>${use(i===0?'berry':i===1?'plant':'bloom',0,-9)}`))}
    ${pupil(4,127,223,166)}
    <rect x="13" y="183" width="659" height="72" rx="15" fill="url(#wood)" stroke="#914425" stroke-width="4"/>
    <path d="M20 211H669M35 232H651" fill="none" stroke="#ba6836" stroke-width="3"/>
    ${out?board(q):hot?tray(q.n,363,167,.76):move(363,184,1.28,bowl(true))}
    ${hot?use('basket',89,201,.98):mixTray(q)}
    ${hot?move(out?606:565,191,out ? .81 : 1,bowl()):`<path d="M481 189Q468 156 494 122L490 103H541L537 122Q570 169 547 201Q495 208 481 189Z" fill="url(#egg)" stroke="#86432b" stroke-width="3"/>
    <path d="M492 120H540M515 146V182M515 177L501 166M515 164L529 152M515 154L505 143" stroke="#bd7036" stroke-width="5" fill="none"/>
    <ellipse cx="590" cy="208" rx="56" ry="13" fill="#edfffb" stroke="#196c65" stroke-width="3"/>
    <path d="M556 196L572 179H620L629 189V205H556Z" fill="#ffd450" stroke="#9c552a" stroke-width="3"/><path d="M558 193L573 181H618L608 193Z" fill="#fff1a0"/>`}
    ${hot?use('berry',out?147:181,219,1.27)+use('berry',out?168:201,211,1.2)+egg(out?186:225,211):''}
    <path d="M20 244H652" stroke="#fff2bb" stroke-width="5" opacity=".7"/>`
  }

  function terrace(q,served,decor,packed=false){
    const jade=decor.includes(1)
    const canopy=`<g stroke="#73382c" stroke-width="3">
      ${use('post',160,40,1.57)}${use('post',588,40,1.57)}
      <path d="M154 4H593L627 50Q626 71 592 61Q568 80 538 59Q514 79 480 59Q453 78 414 59Q383 79 351 59Q320 78 291 59Q267 79 229 59Q196 77 168 60Q127 77 115 51Z" fill="#fff4d2"/>
      <path d="M154 4H212L168 60Q130 78 115 51ZM264 4H316L291 59Q262 79 229 59ZM351 4H414V59Q383 79 351 59ZM459 4H510L538 59Q507 79 480 59ZM562 4H593L627 50Q625 71 592 61Z" fill="url(#${jade?'roof':'barn'})"/>
      <path d="M115 51H626" stroke="#865034" stroke-width="3"/>
      <path d="M154 6H594" stroke="#ffbd6a" stroke-width="6"/>
      <rect x="333" y="2" width="96" height="53" rx="25" fill="#175650" stroke="#ffe4a7" stroke-width="5"/>${use('fork',380,28,1.06)}</g>`
    const balloons=decor.includes(0)?seq(3,i=>move(53+i*39,53+i%2*24,1,`<path d="M0 15L${38-i*35} 127" stroke="#674931" stroke-width="2"/><ellipse rx="22" ry="28" fill="${['#f97b69','#65c6cf','#ffcc5b'][i]}" stroke="#753f2e" stroke-width="3"/><ellipse cx="-8" cy="-9" rx="4" ry="8" fill="white" opacity=".8"/>`,'vtFloat')):''
    const lights=decor.includes(2)?`<path d="M167 63Q371 102 579 64" fill="none" stroke="#71442a" stroke-width="3"/>${seq(7,i=>move(196+59*i,74+12*Math.sin(i*Math.PI/6),.9,`<circle r="16" fill="#fff996" opacity=".56"/><path d="M0-12L4-4L13-4L7 2L8 12L0 7L-9 12L-6 2L-13-4L-4-5Z" fill="#ffed72" stroke="#9c531f" stroke-width="2"/>`))}`:''
    return countryside(true)+canopy+balloons+lights+use('chair',271,148,1.2)+use('chair',477,148,1.2)+
      `${pupil(4,257,207,137,served)}${pupil(2,478,208,145,served)}
       <g stroke="#77402b" stroke-width="3">
       ${q.y===3&&!served?'':`<path d="M232 210V248M524 210V248" stroke="#823c26" stroke-width="12"/>
       <path d="M217 172H541L582 199V231Q555 246 520 230Q490 246 456 230Q418 245 379 230Q345 249 308 230Q267 247 237 230Q202 246 172 230V199Z" fill="url(#check)"/>
       <path d="M178 200H577" stroke="#f6b476" stroke-width="4"/>`}
       <rect x="42" y="133" width="88" height="97" rx="9" fill="url(#wood)"/><rect x="48" y="139" width="76" height="80" rx="7" fill="#145a51"/>
       <path d="M64 190H111M70 202H103M68 231V243M106 231V243" stroke-width="5" stroke="#fff6c8"/>
       ${use('pie',86,164,.74)}</g>
       ${q.y===3&&!served?longTable(q,packed):seq(2,i=>move(252+i*247,190,1,`<ellipse rx="45" ry="10" fill="#fff8dc" stroke="#267c7e" stroke-width="3"/><ellipse rx="36" ry="7" fill="#b3ddd7"/>
        <path d="M-56-12V4m-5-16v5q6 7 10 0v-5M57-8v10" fill="none" stroke="#5b6456" stroke-width="3"/><ellipse cx="57" cy="-11" rx="4" ry="6" fill="#606856"/>`))+setTable(q,packed,served)}
       ${use('bloom',22,234,1.2)}${use('bloom',631,233,1.37)}
       ${served?`<g class="vtCheer"><path d="M566 103C548 85 522 98 565 132Q608 92 581 94Q574 93 566 103Z" fill="#f85261" stroke="#813339" stroke-width="3"/><path d="M550 104L556 101" stroke="#fff3c9" stroke-width="4"/></g>`:''}`
  }
  function panorama(){
    return countryside()+move(-14,24,.68,henhouse())+use('row',20,175,.79)+use('row',8,218,.9)+use('hen',154,132,.74)+
      `<path d="M160 244Q218 151 314 196L474 193L515 240" fill="none" stroke="#ffe3a8" stroke-width="40"/>${use('oven',307,109,1.06)}${tray(3,307,186,.79)}
      <path d="M456 66V201M636 66V201" stroke="#87442d" stroke-width="14"/><path d="M456 66V201M636 66V201" stroke="#f4b16a" stroke-width="7"/>
      <path d="M459 39H625L661 84Q652 109 623 94Q601 111 576 94Q554 110 526 94Q500 111 480 94Q454 111 430 87Z" fill="#fff4d1" stroke="#783625" stroke-width="3"/>
      <path d="M459 39H493L480 94Q454 111 430 87ZM529 39H565L576 94Q554 110 526 94ZM600 39H625L661 84Q652 109 623 94Z" fill="url(#barn)" stroke="#783625" stroke-width="2.5"/>
      <rect x="511" y="14" width="74" height="49" rx="21" fill="#185953" stroke="#ffe19c" stroke-width="5"/>${use('fork',549,38,.93)}
      ${pupil(2,541,204,115,true)}
      <path d="M473 174H603L631 192V222Q609 236 584 221Q559 236 532 221Q510 237 489 221Q469 233 447 222V192Z" fill="url(#check)" stroke="#77452c" stroke-width="3"/>
      <ellipse cx="541" cy="189" rx="50" ry="10" fill="#fffdeb" stroke="#367d73" stroke-width="3"/>${use('pie',541,179,.89)}
      ${use('basket',221,216,.9)}${use('bloom',653,242,1.41)}`
  }
  function scene(box,key,q={},demo=false,missing=[]){
    const decor=state.rainbow?.[year]?.career24?.decor?.[2]||[]
    const content=key==='farm'?garden(q,demo,missing[0],missing[1]):
      key==='mix'||key==='oven'||key==='board'?bakery(q,key!=='mix',key==='board'):
      key==='serve'||key==='table'||key==='plates'?terrace(q,key==='serve',decor,key==='plates'):panorama()
    const out=paint(box,'0 0 680 254',content)
    out.dataset.view=key
    return out
  }
  function routeIcon(box,which='basket'){
    // Canvas emblems use the same brushes and colours as the walking map.
    const node=art(box,62,51,()=>{
      if(which==='pie')at(31,23,1.06,()=>pie())
      else if(which==='terrace')at(31,48,.30,front)
      else at(31,30,1.4,()=>weave())
    })
    node.className='vtIcon'
    return node
  }
  function picked(box,id,n){
    const symbol=id===1?'berry':'egg',k=Math.min(1.23,13/n)
    const food=seq(n,j=>move(200+(j-(n-1)*.5)*Math.min(33,324/n),36,k,symbol==='berry'?use('berry',0,0,1.2):egg(0,0),'vtPicked'))
    return paint(box,'0 0 490 84',`<rect width="490" height="84" rx="16" fill="#e9f2d6"/>
      <path d="M6 70H480" stroke="#b2ca8a" stroke-width="4" stroke-linecap="round"/>
      ${food}<path d="M373 38h24l-8-10m8 10-8 10" fill="none" stroke="#296251" stroke-width="5"/>
      ${use('basket',441,40,.99)}`,'vtField')
  }
  function fieldstrip(box,f,missing){
    const veg=(f.beds||[]).map(i=>i<0?T('empty','未播種'):i===0?T('carrot','紅蘿蔔'):T('berries','士多啤梨'))
    const n=paint(box,'0 0 490 117',`<rect width="490" height="117" fill="url(#sky)"/>
    <path d="M0 40Q100 4 250 46Q366 8 490 29V117H0Z" fill="url(#grass)"/>
    ${use('tree',15,61,.65)}${use('tree',454,62,.83)}
    ${move(-6,-131,1,patch(f.beds||[],missing[0],false))}
    ${use('hen',409,47,1.12)}${missing[1]?'<path d="M335 33H363L349 53Z" fill="#ffdb54" stroke="#73402b" stroke-width="3"/>':''}`,'vtField')
    n.setAttribute('role','img')
    n.ariaLabel=veg.map((v,i)=>'#'+(i+1)+' '+v).join(' · ')+T(' · Feed the chick for eggs',' · 餵小雞取雞蛋')
    return n
  }
  function hint(box,model,served=0){
    const {kind,n,count=0,part=0,den=1,a=0,b=0,sign='+'}=model
    const row=(j,m,w=500)=>54+w*(j+.5)/m
    let art='',height=110
    const line=(a,b,u,v,colour='#7f4b31',width=3)=>`<path d="M${a} ${b}L${u} ${v}" stroke="${colour}" stroke-width="${width}" fill="none"/>`
    const label=(x,y,s,size=27)=>`<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-size="${size}" font-weight="800" text-anchor="middle" fill="#19483f">${s}</text>`
    const cell=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="#4b775f" stroke-width="2.6"/>`
    if(kind==='berry'||kind==='egg'||kind==='pie'){
      art=seq(n,i=>move(row(i,n),55,1,
        kind==='berry'?`<ellipse rx="48" ry="31" fill="#fff4e3" stroke="#d5b589" stroke-width="3"/>${use('berry',-17,0,1.48)}${use('berry',17,0,1.48)}`:
        (kind==='egg'?egg(0,0,1.59):use('pie',0,0,1.24))+(i<part?line(-22,-29,22,29,'#ab302c',4):'')))
    }else if(kind==='cut'){
      art=seq(n,i=>move(row(i,n),55,.98,`<circle r="44" fill="#da5562" stroke="#dc8d3c" stroke-width="7"/>${seq(count,k=>line(0,0,44*Math.sin(k*Math.PI*2/count),44*Math.cos(k*Math.PI*2/count),'#fff2bd',4))}`))
    }else if(kind==='share'){
      const left=count-served*n,cols=n>6?Math.ceil(n/2):n
      const lineH=58,k=Math.min(1.04,534/cols/86)
      height=(left?55:0)+Math.ceil(n/cols)*lineH+10
      const extra=seq(left,i=>slice(304+(i-(left-1)*.5)*Math.min(33,530/left),26,Math.min(1,16/left)))
      art=extra+seq(n,i=>{
        let r=Math.floor(i/cols),m=Math.min(n-r*cols,cols)
        return plate(304+((i%cols)-(m-1)/2)*Math.min(91,534/m),35+r*lineH+(left?55:0),served,k)
      })
    }else if(kind==='parts'){
      // A known amount may cover just some of the bar (P6 cost problem).
      const end=56+496*(model.knownParts||den)/den-4
      art=seq(den,i=>cell(56+496*i/den,51,496/den-4,42,i<part?'#f9be5a':'#d0ebe5'))+
         line(56,39,end,39)+line(56,33,56,44)+line(end,33,end,44)+label((56+end)/2,30,a,24)
    }else if(kind==='cash'){
      art=seq(n,i=>move(row(i,n),44,1,use('pie',0,-4,1.05)+label(0,47,'$'+a)))
    }else if(kind==='ratio'){
      art=seq(n,i=>cell(48+514*i/n,40,514/n-4,43,i<part?'#ffbe61':'#99d3d9'))+
        label(48+257*part/n,31,a,24)+label(48+257+257*part/n,31,b,24)
    }else{
      art=cell(42,24,147,66,'#ffebbd')+cell(232,24,144,66,'#e1f2da')+cell(420,24,143,66,'#fff9ea')+
        label(115,68,a,32)+label(211,68,sign,32)+label(304,68,b,32)+label(398,68,'=',31)+label(492,68,'?',33)
    }
    return paint(box,'0 0 608 '+height,art,'vtHintArt')
  }
  return Object.freeze({install,front,outside,farmGround,carry,trail,scene,fillPlates,routeIcon,fieldstrip,markedBed,hint,picked})
})()
