// Village and story illustrations. Shared paths keep the stone on the dragon, shelf and map identical.
window.VillageMythArt=(()=>{
  'use strict'
  const colours=[
    ['#21689a','#308bcd','#50d6e2','#b2f9ff','#fff2bd','#194d70','#e1ffff'],
    ['#b34a41','#eb6749','#ff994e','#ffd776','#fff2c8','#793040','#fff5c9'],
    ['#297562','#3a9b6b','#84d972','#d9f4a2','#fff0a3','#215345','#f7ffe4'],
    ['#65439c','#895bc0','#b18be4','#e4bafa','#ffe27a','#492c67','#fff3ac'],
    ['#405caa','#688ddd','#99d6fd','#d7fafc','#fff1c5','#36447e','#f2ffff']
  ]
  const honey='#ffc84b',wood='#733d30',linen='#ffecd0',dark='#412b36'
  function spark(x,y,k,c='#fffad7'){
    at(x,y,k,()=>path('M0 -11 Q1 -1 9 0 Q1 1 0 11 Q-1 1 -9 0 Q-1 -1 0 -11Z',c))
  }
  function rune(i,c){
    if(i===0){
      path('M0 -11 C1 -8 8 0 8 3 A8 8 0 0 1 -8 3 C-8 -1 -2 -7 0 -11Z',c)
      path('M-5 3 Q-4 8 1 8',null,colours[i][0],2)
    }else if(i===1){
      path('M-1 -12 Q9 -5 4 1 Q8 0 8 -4 C15 12 -9 18 -9 3 Q-9 -2 -6 -4 L-5 0 Q0 -5 -1 -12Z',c)
      path('M0 1 Q7 8 0 10 Q-5 9 0 1Z',colours[i][0])
    }else if(i===2){
      path('M9 -10 Q-14 -9 -6 7 Q10 12 9 -10Z',c)
      line(-7,8,4,-4,colours[i][0],1.8)
    }else if(i===3)path('M2 -11 H10 L2 -1 H8 L-6 12 L-2 3 H-9Z',c)
    else for(let j=0;j<6;j++){
      g.rotate(Math.PI/3);line(0,0,0,10,c,2);line(-3,5,0,8,c,1.6);line(3,5,0,8,c,1.6)
    }
  }
  function stone(i,empty=false){
    const [a,b,c,d,e,ink]=empty?['#817283','#a193a1','#c3b6b2','#fff0d2','','#655569']:colours[i]
    path('M0 -27 L19 -15 L21 9 L0 27 L-21 9 L-19 -15Z',grad(-25,50,d,c,b,a),ink,3)
    path('M0 -26 L19 -15 L12 -8 L0 -15 L-13 -8 L-19 -15Z',d)
    path('M-20 9 L-13 -8 L-12 7 L0 26Z',b)
    path('M20 9 L12 -8 L12 7 L0 26Z',a)
    path('M-12 7 L0 14 L12 7 L0 26Z',c)
    path('M0 -15 L12 -8 L12 7 L0 14 L-12 7 L-13 -8Z',grad(-15,29,a,b),d,1)
    if(!empty){rune(i,'#fff9ce');spark(-12,-14,.6);spark(17,6,.45)}
    else rune(i,'#e1d8d1')
  }
  function cottage(){
    const ink='#613a2d',beam='#a96443'
    oval(1,0,90,12,'#34562b61')
    rect(-71,-75,142,78,11,grad(-75,75,'#e9a96a','#ffebaa','#ffdb90'),ink,3)
    rect(-71,-24,142,26,5,'#ba7244',ink,3)
    for(let i=-59;i<=60;i+=24)rect(i-11,-20,22,10,3,'#edac69')
    for(let i=-46;i<60;i+=24)rect(i-10,-9,21,8,3,'#cf8a5c')
    rect(38,-133,25,60,2,beam,ink,3)
    for(let x=0;x<4;x++)line(40,-104-x*8,61,-104-x*8,'#d48658',2)
    rect(33,-137,35,11,3,'#e69859',ink,3)
    rect(-67,-77,134,22,4,'#b87343')
    for(let s of [-1,1]){
      at(s*47,-35,1,()=>{
        rect(-17,-22,34,36,8,beam,ink,3)
        rect(-13,-18,26,27,6,grad(-18,27,'#fff4ad','#ffb447'),ink,2)
        line(-13,-4,13,-4,beam,3);line(0,-18,0,9,beam,3)
        rect(-20,9,40,6,3,'#ffcb78',ink,2)
      })
    }
    path('M-87 -65 Q-71 -93 -63 -115 Q-30 -132 0 -136 Q43 -132 65 -112 L87 -65 Q39 -55 -3 -62 Q-40 -54 -87 -65Z',grad(-135,80,'#54b999','#278486','#1c636c'),ink,4)
    for(let j=0;j<4;j++)for(let s of [-1,1])at(0,0,1,()=>{
      g.scale(s,1);let y=-110+j*14
      for(let x=29;x<58+j*6;x+=13){
        g.beginPath();g.moveTo(x-6,y-1);g.quadraticCurveTo(x+1,y+8,x+7,y-1);g.strokeStyle='#1c6469';g.lineWidth=3;g.stroke()
        line(x-2,y,x+2,y,'#82d3a9',2)
      }
    })
    path('M-38 -64 V-90 L0 -135 L38 -90 V-64Z','#ffdd92',ink,3)
    path('M-50 -81 Q-26 -103 0 -147 Q24 -103 50 -81 L40 -75 L0 -125 L-40 -75Z','#247676',ink,4)
    path('M-49 -81 Q-25 -105 0 -146 Q25 -105 49 -81',null,'#9bdd9c',4)
    path('M-40 -75 L0 -125 L40 -75',null,'#fdc270',5)
    oval(0,-91,15,15,beam,ink,3);oval(0,-91,11,11,'#ffc556',ink,1.5)
    path('M0 -84 Q-12 -93 -6 -96 Q-3 -98 0 -94 Q4 -98 7 -96 Q12 -91 0 -84Z','#fff9de')
    rect(-24,-62,48,64,19,'#ad6741',ink,3)
    rect(-19,-56,38,58,15,grad(-55,58,'#228b80','#276068'),ink,3)
    rect(-19,-29,38,27,3,'#28706f',ink,2)
    oval(0,-42,9,9,'#ffdd77',ink,2)
    oval(12,-19,4.2,4.2,honey,ink,1.7)
    rect(-28,-5,56,8,3,'#d49866',ink,2)
    rect(-33,2,66,7,3,'#e7b77f',ink,2)
    for(let s of [-1,1])at(0,0,1,()=>{
      g.scale(s,1)
      for(let i=0;i<4;i++){
        oval(40+i*11,-6-i%2*5,13,10,i%2?'#60a959':'#87bf52','#416936',2)
        for(let j=0;j<4;j++)oval(39+11*i+Math.cos(j*1.57)*3,-8-i%2*6+Math.sin(j*1.57)*3,3,3,i%2?'#ff9a87':linen)
        oval(39+11*i,-8-i%2*6,2,2,honey)
      }
      line(30,-60,30,-53,ink,2)
      rect(25,-54,10,14,4,'#ffca4e',ink,2)
      rect(24,-56,12,4,1,beam,ink,1.4)
    })
  }
  function homelight(night,t){
    if(!night)return
    for(let x of [-30,30]){
      const halo=g.createRadialGradient(x,-46,0,x,-46,27+Math.sin(t*2))
      halo.addColorStop(0,'#ffffbde6');halo.addColorStop(1,'#ffc54b00');oval(x,-46,29,29,halo)
    }
  }
  function dais(){
    oval(0,2,64,12,'#214b424d')
    rect(-54,-19,108,23,10,'#517286','#394461',3)
    for(let x of [-40,-20,0,20,40])line(x,-13,x,1,'#32485e',2)
    oval(0,-15,56,14,'#a5c3bf','#384967',3)
    oval(0,-16,44,10,'#497288','#ffe0a1',2)
    oval(0,-17,31,6,'#2d6174','#e0aa62',1.5)
    for(let i=-2;i<3;i++)at(i*20,-6-i*i*.7,.24,()=>stone(i+2))
  }

  function dragon(i,t=0,happy=false){
    const [shade,base,mid,high,belly,ink,glow]=colours[i],beat=Math.sin(t*2)
    g.lineJoin=g.lineCap='round'
    // A curling tail with a different crest for each elemental family.
    path('M8 26 Q52 62 70 32 Q82 13 65 12 Q82 2 88 16 C106 62 43 79 0 50Z',grad(17,42,mid,base,shade),ink,3.5)
    path('M35 56 Q86 67 87 27 Q81 65 35 56Z',belly,belly,2)
    at(76,12,.79,()=>{oval(0,0,15,15,base,ink,3);rune(i,belly)})
    for(let side of [-1,1])at(0,0,1,()=>{
      g.scale(side,1)
      at(25,12,1,()=>{
        g.rotate(.05*beat+(happy?-.22:0))
        path('M0 26 C6 -8 31 -43 64 -44 Q53 -28 69 1 Q53 -9 46 12 Q32 1 21 23 Q13 15 0 26Z',grad(-44,70,high,mid,base),ink,3.4)
        path('M4 18 Q32 -21 64 -44 M22 18 Q35 -13 64 -44 M46 9 Q48 -17 64 -44',null,shade,2.6)
        path('M4 10 Q24 -35 62 -44',null,belly,3)
        oval(64,-44,4,4,honey,ink,2)
      })
    })
    oval(0,24,37,40,grad(0,62,mid,base,shade),ink,3.5)
    oval(0,33,24,27,grad(10,46,glow,belly),'#ad7744',2)
    path('M-20 37 Q0 45 20 37 M-17 47 Q0 55 17 47',null,'#d89458',2)
    for(let s of [-1,1])at(0,0,1,()=>{
      g.scale(s,1)
      oval(25,54,17,11,mid,ink,3,-.15)
      for(let j=0;j<3;j++)oval(22+j*7,61-j,3,4,belly,ink,1.25)
      at(31,happy?14:22,1,()=>{
        g.rotate(happy?-1.15:.26)
        oval(0,0,11,18,mid,ink,3)
        oval(-2,-3,5,9,high)
        for(let j=0;j<3;j++)oval(-6+j*6,13+(j%2)*2,2.6,4.6,belly,ink,1.2)
      })
    })
    at(0,-1+beat*1.1,1,()=>{
      for(let s of [-1,1])at(0,0,1,()=>{
        g.scale(s,1)
        path('M30 -37 Q50 -53 67 -47 Q58 -32 45 -26 L60 -23 Q51 -10 32 -13Z',grad(-54,42,high,base),ink,3)
        path('M43 -33 L58 -43 M44 -19 L51 -21',null,high,2)
        path(['M20 -54 Q37 -61 42 -78 Q57 -54 31 -41Z','M19 -45 Q37 -78 29 -82 Q46 -77 46 -46 Q48 -59 55 -60 Q53 -41 30 -38Z','M19 -46 Q26 -77 52 -80 Q54 -55 29 -42Z','M18 -53 L43 -84 L41 -65 L55 -69 L32 -40Z','M20 -49 L29 -74 L45 -85 L44 -57 L36 -41Z'][i],grad(-80,39,glow,belly,'#f2ac52'),ink,3.1)
        path('M31 -56 L43 -50 M36 -64 L45 -60',null,'#c58447',1.8)
      })
      path('M-44 -18 C-53 -44 -29 -64 0 -64 C30 -65 52 -44 44 -18 C52 -5 37 11 15 11 L-14 11 C-35 11 -53 -4 -44 -18Z',grad(-65,78,high,mid,base),ink,3.3)
      path('M-13 -60 Q-11 -74 -4 -79 L0 -70 L12 -78 Q18 -64 9 -59 Q0 -53 -13 -60Z',mid,ink,2.4)
      for(let s of [-1,1])at(0,0,1,()=>{
        g.scale(s,1)
        path('M9 -39 Q18 -49 29 -43',null,ink,3)
        oval(33,-10,8,4,'#ffac94')
        if(happy||t>0&&t%5.5>5.31)path('M10 -22 Q18 -36 28 -22',null,dark,4)
        else{
          oval(19,-25,12,15,linen,ink,2.6)
          oval(17,-25,9,13,dark)
          oval(17,-18,6,4,shade)
          oval(14,-30,4,4,'#fff')
          oval(21,-24,2,2,'#fff')
        }
        oval(36,-32,3,4,high);oval(32,-38,2,2,high)
        path('M26 -4 Q47 13 59 -3 Q65 -13 55 -10',null,ink,4)
        path('M26 -4 Q47 13 59 -3 Q65 -13 55 -10',null,belly,2.4)
      })
      oval(0,-3,27,16,grad(-17,28,glow,belly),ink,2.5)
      for(let s of [-1,1])oval(8*s,-9,2.6,2.1,ink)
      if(happy)path('M-11 -2 Q0 2 11 -2 Q0 18 -11 -2Z','#da6373',dark,2.2)
      else path('M-11 0 Q0 10 11 0',null,dark,2.4)
      at(0,-48,.43,()=>stone(i))
    })
    at(0,22,.52,()=>stone(i))
  }
  function lantern(lit){
    line(0,-19,0,-10,'#935936',1.8)
    oval(0,1,10,11,lit?grad(-9,22,'#fff19d','#ffbc40','#ef6830'):'#31496a',lit?'#ffe481':'#9fc2da',1.6)
    oval(0,1,5.5,10,null,lit?'#fff8ad':'#87a5bd',1.4)
    for(const y of [-11,10])rect(-5,y,10,3,1.5,lit?'#ffd272':'#90a7c7')
    line(0,13,0,17,lit?'#ffaf4a':'#92b3c5',1.9)
  }
  function scene(i,count=0,joy=false){
    const [shade,base,mid,high,belly,ink,glow]=colours[i]
    // 360 x 156. The ten floating lamps correspond to the ten solutions.
    rect(0,0,360,156,0,grad(0,156,ink,base,high,glow))
    oval(181,75,59,59,'#fff6ce48');oval(181,75,48,48,'#fff8d35c')
    for(let x=0;x<362;x+=19)spark(x,(x*13%89)+5, .15+x%6*.043,glow)
    for(let s of [0,1])at(s*360,0,1,()=>{
      if(s)g.scale(-1,1)
      path('M0 66 Q53 82 85 105 Q116 89 181 143 L181 156 H0Z',shade)
      for(let j=0;j<3;j++)at(j*32,126-j%2*14,.8,()=>{
        rect(-16,-31,32,47,2,ink)
        path('M-24 -27 L1 -48 L24 -27Z',ink)
        for(let k=0;k<2;k++)rect(-11+12*k,-22,6,9,1,belly)
      })
      path('M0 115 Q93 106 181 149 V156 H0Z',ink)
      path('M0 119 Q32 130 110 129',null,mid,2)
      path('M0 136 Q90 127 136 145',null,base,3)
    })
    for(let n=0;n<10;n++){
      const x=n<5?15+23*n:345-23*(9-n), y=17+Math.min(n,9-n)*7
      line(x,0,x,y,belly,1)
      at(x,y,.87,()=>lantern(n<count))
      if(n<count)spark(x+8,y+10,.46)
    }
    at(180,146,.94,dais)
    at(180,78,.87,()=>dragon(i,0,joy))
    if(joy)for(let n=0;n<7;n++)spark(66+39*n,n%2?94:68,.7,belly)
  }
  return {colours,cottage,dais,stone,homelight,dragon,spark,lantern,scene,rune}
})()
