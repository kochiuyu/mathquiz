// Scalable phoenixes in the village's native canvas style. Every bird carries a different
// silhouette and emblem so a colour name is never the only way to recognise a flight.
// Original drawings for the two hidden visitors. All scenes share the game's
// canvas and reduced-motion clock. The portraits also work as small static seals.
;(()=>{
'use strict'
// The same simple oval and one round catchlight for all eight birds.
// A wink only flattens the eye. Each bird draws its eyebrows separately.
function phoenixEye(oval,x,y,direction,ink,colour,blink){
  if(blink){oval(x,y+1,6.6,2.9,ink);return}
  const iris=g.createLinearGradient(0,y-3,0,y+11.6)
  iris.addColorStop(0,ink);iris.addColorStop(.49,ink);iris.addColorStop(1,colour)
  oval(x,y,9.7,11.6,iris)
  oval(x-2.85*direction,y-4.4,3.5,3.5,'#fff')
}
window.SkyArt=(()=>{
  'use strict'
  const tau=Math.PI*2,ink='#342948',cocoa='#653447',cream='#fffbd8'
  const cache=new Map()
  function inked(fill,edge,weight,p){
    if(fill){g.fillStyle=fill;g.fill(p)}
    if(edge&&weight){g.lineWidth=weight;g.strokeStyle=edge;g.stroke(p)}
  }
  function curve(d,fill=null,edge=ink,w=2.3){
    let p=cache.get(d)
    if(!p){p=new Path2D(d);if(cache.size<550)cache.set(d,p)}
    inked(fill,edge,w,p)
  }
  function oval(x,y,rx,ry,fill,edge=null,w=2,rot=0){
    const p=new Path2D();p.ellipse(x,y,rx,ry,rot,0,tau);inked(fill,edge,w,p)
  }
  function segment(x,y,X,Y,col,w=2){
    g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=col;g.lineWidth=w;g.stroke()
  }
  function chip(x,y,w,h,r,c,s,sw=2){
    const p=new Path2D();p.roundRect(x,y,w,h,r);inked(c,s,sw,p)
  }
  function grad(x,y,a,b,...cs){
    const z=g.createLinearGradient(x,y,a,b)
    cs.forEach((c,i)=>z.addColorStop(i/(cs.length-1),c))
    return z
  }
  function fill(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
  function halo(x,y,r,color){
    const z=g.createRadialGradient(x,y,0,x,y,r)
    z.addColorStop(0,color);z.addColorStop(1,color.slice(0,7)+'00')
    oval(x,y,r,r,z)
  }
  function place(x,y,scale,paint,angle=0,flip=false){
    g.save()
    try{g.translate(x,y);g.rotate(angle);g.scale(flip?-scale:scale,scale);paint()}finally{g.restore()}
  }
  const mirror=paint=>{for(let i of [-1,1])place(0,0,1,()=>paint(i),0,i<0)}
  const sparkle=(x,y,r,c=cream)=>place(x,y,r*.1,()=>curve('M0 -14Q1 -1 10 0Q1 1 0 14Q-1 1 -10 0Q-1 -1 0 -14Z',c,null))
  function star(x,y,r,a='#ffdd53',s='#62334b'){
    place(x,y,r*.05,()=>curve('M0 -20Q2 -20 7 -8L19 -6Q22 -5 13 4L16 17Q16 20 0 12Q-16 20 -16 17L-13 4Q-22 -5 -19 -6L-7 -8Q-2 -20 0 -20Z',a,s,2.5))
  }
  function dragonEye(x,y,t,happy){
    const blink=Math.cos(t*1.53+1.6)>.994
    if(blink||happy){
      curve('M13 -21Q20 -33 29 -22',null,ink,4.1)
      return
    }
    oval(x,y,9.8,13.2,'#fffefd',ink,2.15)
    oval(x-.8,y-1,8.3,11.3,'#138c8c',null)
    oval(x-1.6,y-2.6,7.1,9,ink)
    oval(x-3,y-7,3.1,3.4,'white')
    oval(x+1.5,y+4.5,1.8,2,cream)
  }
  function crystal(x,y,s=1,light=false){
    place(x,y,s,()=>{
      const rim=light?'#843745':'#362b6e'
      curve('M0 -19L15 -7 12 7 0 19 -12 7 -15 -7Z',light?'#fe963b':'#836aff',rim,2.6)
      curve('M0 -18L14 -7 7 -3 0 -9 -7 -3 -14 -7Z',cream,null)
      curve('M0 -9L7 -3 0 16 -7 -3Z',light?'#ffeb55':'#60fbeb',null)
      curve('M14 -5L11 6 1 17 7 -3Z',light?'#e66134':'#b346c1',null)
      sparkle(-3,-5,4,'white')
    })
  }
  function dragon(t=0,joy=false){
    const wave=Math.sin(t*3.1),bob=Math.sin(t*2.4)
    const amber=grad(0,-55,10,43,'#fff59a','#ffcf46','#f7872f')
    const horn=grad(0,-87,0,-52,'#fffbd6','#ffb77b','#f07b48')
    const flame=grad(0,-70,0,2,'#ffb352','#fd7841','#e33948')
    const fin=grad(70,-32,89,37,'#fff18d','#ffc747','#ed6545')
    // A curled, light-bearing tail.
    curve('M15 48Q32 82 77 64C105 51 88 20 74 34C68 39 76 48 83 42Q82 58 60 52L46 38Z',amber,cocoa,3.3)
    place(80,33,1,()=>{
      curve('M-8 4C-24 -10 -8 -18 -11 -28Q-3 -24 0 -17Q8 -25 11 -33Q18 -16 11 -10Q18 -11 19 -18Q21 5 4 10Z',flame,cocoa)
      curve('M-4 3Q-7 -3 3 -14Q3 -6 9 -5Q9 1 2 5Z','#fff5a3',null)
    },.11*wave)
    mirror(()=>{
      place(32,-3,1,()=>{
        curve('M0 8Q33 -64 78 -55Q61 -42 70 -22Q47 -23 52 1Q30 -7 32 24Q10 17 5 36Z',fin,cocoa,3.3)
        curve('M3 12Q41 -40 78 -55Q43 -27 52 1M3 12Q27 -1 32 24M35 -28Q53 -30 70 -22',null,cocoa,2)
        curve('M4 11Q32 -58 74 -54Q44 -44 4 11Z',cream,null)
        crystal(77,-55,.45,true)
      },wave*.07+.02)
    })
    oval(0,37,42,44,amber,cocoa,3.4)
    oval(0,46,29,32,cream,cocoa,2.2)
    curve('M-24 50Q0 60 24 50M-21 61Q0 70 21 61',null,'#e6a454',2.3)
    mirror(()=>{
      oval(31,67,19,13,amber,cocoa,3,.06)
      for(let j=0;j<3;j++)oval(23+j*8,73,3.4,5,cream,cocoa,1.35,.18)
      place(32,34,1,()=>{
        oval(4,-2,13,18,amber,cocoa,2.8,-.35)
        oval(0,4,13,10,'#ffda5b',cocoa,2)
        for(let j=0;j<3;j++)oval(-6+j*6,9,2.6,4,cream,cocoa,1.1)
      },joy?-.23*wave:.12*wave)
    })
    place(0,bob*1.5,1,()=>{
      mirror(()=>{
        curve('M33 -40Q61 -42 73 -58Q80 -46 68 -35L79 -36Q71 -22 60 -19L73 -15Q63 -5 55 -4L65 4Q50 8 33 -2Z',flame,cocoa,2.8)
        curve('M32 -41Q59 -64 76 -52Q69 -36 42 -26Z',amber,cocoa,2.8)
        curve('M42 -37Q55 -46 67 -49Q62 -40 42 -34Z','#e87a56',null)
        curve('M14 -52Q26 -62 29 -79Q30 -84 35 -79L39 -69Q50 -73 53 -87Q59 -91 59 -80Q56 -60 46 -56Q44 -43 30 -40Z',horn,cocoa,2.8)
        curve('M39 -58Q54 -64 55 -81',null,cream,2.3)
      })
      curve('M-38 -48Q-72 -43 -55 -11C-58 9 -33 22 0 17C33 22 58 9 55 -11Q72 -43 38 -48Q27 -64 0 -64Q-27 -64 -38 -48Z',amber,cocoa,3)
      curve('M-46 -39Q-29 -58 -6 -49M46 -39Q29 -58 6 -49',null,'#fff8c9',4)
      curve('M-8 -56Q-26 -75 -10 -83L-6 -73L4 -94Q16 -85 12 -73Q22 -77 21 -85Q32 -73 11 -55Z',flame,cocoa,2.5)
      curve('M-3 -61L3 -81L9 -61Z',cream,null)
      crystal(0,-48,.69,true)
      mirror(()=>{
        dragonEye(23,-21,t,joy)
        curve('M18 -39Q26 -44 34 -38',null,cocoa,2.4)
        oval(39,-6,9.8,5.8,'#fd9065')
        segment(35,-5,37,-8,'#ffcfac',1.65)
        segment(40,-4,42,-7,'#ffcfac',1.65)
      })
      curve('M-31 4C-35 -10 -14 -13 0 -10C14 -13 35 -10 31 4C30 26 9 27 0 27C-9 27 -30 26 -31 4Z',cream,cocoa,2.5)
      mirror(()=>{
        oval(9,-2,2.6,2.1,cocoa)
        curve('M28 5Q51 22 66 9Q76 -1 82 6',null,cocoa,4)
        curve('M28 5Q51 22 66 9Q76 -1 82 6',null,'#ffda6d',1.9)
        sparkle(82,6,5.5)
      })
      curve('M-11 8Q0 13 11 8Q8 20 0 20Q-8 20 -11 8Z','#ad3949',cocoa,2)
      oval(0,16,5,2.3,'#ff9291')
    },.03*Math.sin(t*1.9))
    curve('M-16 27Q0 39 16 27Q16 43 0 47Q-16 43 -16 27Z','#138989',cocoa,2)
    star(0,39,10)
  }

  function plume(x,y,s,a,shades,edge='#382e72'){
    place(x,y,s,()=>{
      curve('M0 0C-7 -29 -25 -48 -8 -76Q2 -88 0 -99C24 -77 18 -48 8 -21Q3 -8 0 0Z',grad(0,-92,0,-8,...shades),edge,2.8)
      curve('M0 -7Q-1 -34 2 -75',null,cream,1.8)
      curve('M0 -39C-14 -59 -4 -71 0 -77Q15 -60 0 -39Z','#ffe697',edge,1.9)
      curve('M0 -47C-6 -55 -3 -62 0 -67Q8 -57 0 -47Z','#5752ae',null)
      sparkle(2,-61,3)
    },a)
  }
  function bird(t=0,joy=false){
    const rise=Math.sin(2.1*t),wave=Math.sin(3*t),dark='#362564'
    const mint=['#fff9bb','#65ffe2','#22bdbd','#5753bc']
    const rose=['#ffe5c2','#ff9dcc','#dc4fa4','#7744c7']
    const ice=['#b7ffff','#76ccff','#6656cb','#614299']
    const fleece=grad(-10,-50,3,38,'#ffffff','#fff9ec','#ceeeff','#96aafb')
    mirror(()=>{
      plume(2,18,.88,2.15+.08*rise,rose)
      plume(0,13,1.03,2.61+.11*wave,mint)
    })
    plume(0,9,1.085,Math.PI+.06*rise,ice)
    mirror(()=>{
      place(21,3,1,()=>{
        curve('M0 -12Q43 -2 93 -60C91 -36 79 -29 75 -25Q87 -30 96 -38Q88 -14 73 -12L92 -17Q84 0 66 2L84 2Q75 16 52 14L69 20Q55 33 34 21Q31 46 2 25Z',grad(0,-54,28,36,'#71ffe1','#91b6ff','#8170e5','#ee76ca'),dark,3)
        for(let j=0;j<4;j++){
          place(12,-2,1-.098*j,()=>{
            curve('M0 0Q47 -13 78 -47Q71 -12 0 13Z',[mint[1],ice[1],'#ab90fe','#f69ccf'][j],dark,2.2)
            curve('M19 -1Q44 -9 65 -29',null,'#fff7ec',2.3)
          },.29*j)
        }
        curve('M-1 -9Q23 -15 37 -22Q38 -15 33 -9Q42 -13 47 -12Q43 -4 34 1Q41 0 45 4Q33 15 12 11L4 22Q-7 13 -1 -9Z',fleece,dark,2.4)
        oval(16,-1,6,5,'#fff8b5',dark,1.3)
        sparkle(54,-19,4.2)
      },.105*wave-.06)
      place(15,51,.93,()=>{
        oval(0,0,9,7,'#ffb359',dark,2)
        curve('M-6 4l-2 5M0 4v5M6 3l3 5',null,dark,2.7)
      })
    })
    curve('M-33 -5C-49 38 -18 64 0 74C18 64 49 38 33 -5Z',fleece,dark,3.2)
    curve('M-34 7Q-38 24 -23 31L-29 42Q-12 43 0 58Q12 43 29 42L23 31Q38 24 34 7Z',grad(0,8,0,51,'#8b6ad1','#5f73cf','#4ffcdc'),dark,2.5)
    crystal(0,37,.69)
    mirror(()=>{
      curve('M20 -42Q50 -43 63 -64Q76 -35 53 -22Q62 -24 70 -28Q64 -8 43 -8L50 0L31 -4Z',grad(31,-60,51,-9,'#fff7eb','#81f4f0','#8b67e5'),dark,2.6)
    })
    place(0,1.5*rise,1,()=>{
      curve('M0 -65Q-54 -62 -51 -17L-58 -12L-49 -5L-54 1Q-44 15 -25 16Q-17 18 0 27Q17 18 25 16Q44 15 54 1L49 -5L58 -12L51 -17Q54 -62 0 -65Z',fleece,dark,3.1)
      curve('M-48 -26Q-28 -52 0 -22Q28 -52 48 -26Q41 -65 0 -64Q-41 -65 -48 -26Z',grad(0,-57,0,-22,'#91ffe6','#90c4ff','#977deb'),null)
      mirror(side=>{
        plume(5,-53,.5,.63+.07*rise,rose)
        phoenixEye(oval,21,-18,side,ink,'#7265c8',Math.cos(t*1.53+1.6)>.994)
        oval(35,-3,9.5,5,'#fca5b9')
        sparkle(37,-5,3.2)
        curve('M14 -36Q21 -42 28 -37',null,dark,2)
      })
      plume(0,-49,.65,.08*wave,mint)
      star(0,-42,13,'#ffdd61',dark)
      curve('M-12 -4Q0 -14 12 -4Q9 6 0 12Q-9 6 -12 -4Z','#ed9250',dark,2.4)
      curve('M-12 -4Q0 -17 12 -4L0 2Z','#ffdd79',dark,2.2)
      if(joy)curve('M-6 3Q0 8 6 3L0 10Z','#9a395f',null)
    },.04*Math.cos(2*t))
  }
  function prize(k,t=0){
    const dawn=k==='d'
    const brass=grad(-33,0,33,0,'#f69b38','#ffe88a','#fff6bc','#ffc443','#ed7953')
    const gleam=grad(-25,-28,25,31,'#eefcff','#9ff7ed','#4fbbdf','#5c4ad1','#ea62bf')
    const rim=dawn?cocoa:'#342660'
    oval(0,42,45,6,'#240f532e')
    chip(-34,30,68,12,5,grad(0,27,0,42,'#a37690','#57395f','#402751'),rim,2.7)
    chip(-38,34,76,8,3,brass,rim,2.2)
    chip(-27,23,54,9,4,dawn?'#ea7758':'#797bec',rim,2.2)
    if(dawn){
      for(let i=0;i<12;i++)place(0,-11,1,()=>curve('M-4 -27L0 -40 4 -27Z','#fff489','#efa642',1.9),i*tau/12+t*.2)
      crystal(0,-9,1.79,true)
      oval(0,-9,15,15,'#fb7343','#863c46',2.5)
      oval(0,-9,11,11,brass,null)
      sparkle(0,-9,8.5,'#fffff1')
      mirror(()=>curve('M20 24Q31 9 48 8Q45 17 38 18Q39 21 43 21Q34 29 20 24Z',brass,rim,2.4))
    }else{
      curve('M-7 2Q-5 19 -22 25H22Q5 19 7 2Z',brass,rim,2.7)
      mirror(()=>{
        curve('M11 -25Q38 -25 50 -43Q54 -30 46 -23L54 -28Q53 -15 41 -13L49 -11Q44 -1 28 -3L34 2Q24 9 15 1Z',gleam,rim,2.6)
        curve('M23 -15Q34 -17 43 -26M24 -9Q31 -9 37 -12',null,cream,2.4)
      })
      curve('M-30 -28Q-30 2 0 13Q30 2 30 -28Z',gleam,rim,2.8)
      chip(-33,-35,66,10,4,brass,rim,2.6)
      star(0,-12,13,brass,rim)
      crystal(0,-47,.68)
      sparkle(17,-46,5)
      sparkle(-19,-41,3.8)
    }
    oval(0,35,18,6.8,'#444070',rim,1.5)
    for(let j=-1;j<=1;j++)star(j*9.5,35,4.7,'#fff49c',null)
    sparkle(-27,-28,5+Math.sin(t*2.4)*1.8)
  }

  function landscape(k,t=0,lit=0,special=false){
    const sun=k==='d',f=Math.sin(t*.64)
    const sky=sun?['#658fe7','#ffafa0','#ffcf8c','#ffefae']:['#191740','#372575','#2366a1','#96e7ec']
    fill(0,0,480,186,grad(0,0,0,186,...sky))
    if(sun){
      halo(174,137,182,'#fffab0e6')
      for(let i=0;i<19;i++)place(174,137,1,()=>curve('M-4 1L-22 -339 8 -345 0 0Z','#fffdb82e',null),i*.33+.045*t)
      oval(174,137,62,62,'#fffdd2')
      oval(174,137,68,68,null,'#fffad494',1.8)
      for(let [x,y,s] of [[33,47,.69],[175,74,.55],[401,42,.7],[472,115,.96],[126,129,.43]]){
        place(x+f*5,y,s,()=>curve('M-82 0Q-82 -17 -55 -14Q-51 -34 -28 -29C-17 -75 42 -59 40 -30Q64 -32 65 -12Q89 -13 93 0Z','#fff4cfb6',null))
      }
      for(let j=0;j<4;j++){
        place(139+27*j,33+Math.abs(2-j)*10+Math.sin(t*2+j)*2,.76-j*.065,()=>curve('M-12 0Q-6 -3 0 5Q4 -4 13 -2',null,'#82495c',3))
      }
    }else{
      const aurora=grad(0,0,0,130,'#6ef7ff11','#56f8eb9c','#59ffe690','#bc7bf800')
      const wash=grad(0,0,0,114,'#da6aff00','#d280ffcb','#f9b4fbbc','#faccff00')
      for(let j=0;j<3;j++){
        place(-50+j*22,-28+j*18+f*5,1,()=>{
          curve('M-10 0H540V103C387 -10 385 175 195 82Q81 33 -10 125Z',j===1?wash:aurora,null)
          curve('M-10 125Q81 33 195 82C385 175 387 -10 540 103',null,['#bcf9eb','#ffb7f5','#aafffa'][j],1.8)
        },.02*Math.sin(t*.71+j))
      }
      for(let j=0;j<68;j++){
        const x=(123*j+37)%481,y=12+(j*37+5)%123
        oval(x,y,.9+j%3*.34,.9+j%3*.34,j%5?'#fff6e9cc':'#d9f7ff')
      }
      halo(399,49,61,'#fdf2ff7a')
      place(400,43,.81,()=>curve('M6 -34A35 35 0 1 0 35 9A30 30 0 0 1 6 -34Z','#ffffdd','#fff5aa',2))
      star(415,32,7,'#ffed99','#916082')
    }
    curve('M-1 173L-1 126L32 114L66 129L128 103L182 155L251 108L313 138L385 109L447 146L481 122V205H-1Z',sun?'#c2787a':'#524990',null)
    curve('M-1 182V147L42 143L79 134L119 150L144 144L219 176L324 155L388 150L431 127L481 105V190Z',sun?'#965c6c':'#33316d',null)
    fill(0,170,480,70,grad(0,169,0,240,...(sun?['#ffcc93','#5bc3c9','#317dac']:['#4fcdd5','#4e78cd','#302269'])))
    const reflX=sun?163:378
    for(let j=0;j<29;j++){
      const dx=Math.sin(t*.6+j*6)*4+(j*17%49)-24
      const r=(sun?17:9)+j%8*2,y=170+j*2.3
      segment(reflX+dx-r,y,reflX+dx+r,y,sun?'#fffcc8aa':'#abffe98a',2)
    }
    for(let j=0;j<54;j++){
      const x=(j*73+21)%470+Math.sin(t+j)*2,y=173+(j*17+9)%68
      segment(x,y,x+5+j%12,y,'#fff5e45e',1.8)
    }
    // Islands, with every lamp on a house or the bridge tethered to a stage.
    if(sun){
      curve('M0 177V135Q37 121 56 141Q101 115 138 160L154 175Z','#734762',null)
      curve('M0 157V136Q38 116 59 138Q110 122 137 159L106 145Q30 132 0 157Z','#398886',null)
      place(78,147,.95,()=>{
        curve('M-26 0L-14 -79H14L26 0Z','#fff6db',cocoa,3)
        curve('M-18 -60H18L20 -44H-20ZM-22 -28H22L25 -11H-25Z','#eb7050',null)
        curve('M6 -78H14L26 0H10Z','#73495f33',null)
        chip(-5,-17,10,19,4,'#513651',cocoa,2)
        chip(-4,-55,8,12,3,'#424569','#fff5df',1.5)
        chip(-13,-102,26,21,3,grad(0,-101,0,-81,'#ffffd3','#ffcb68'),cocoa,2.6)
        segment(0,-112,0,-126,cocoa,2.4)
        curve('M-19 -102L0 -118L19 -102Z','#ee6948',cocoa,2.6)
        chip(-22,-81,44,7,2,'#e67b60',cocoa,2.8)
        segment(-18,-91,-18,-81,cocoa,2)
        segment(18,-91,18,-81,cocoa,2)
        segment(-18,-91,18,-91,cocoa,2)
        if(lit>0||special){
          place(0,-92,1,()=>curve('M0 -5L225 -33V36L0 6Z',grad(0,0,216,0,'#ffffccdd','#fffcbe15'),null),-.1+.15*Math.sin(t*.87))
          halo(0,-91,38,'#ffffbae5')
        }
        oval(0,-92,5,7,'#fffbd0')
      })
      curve('M0 179L39 155L70 166L98 160L118 180Z','#47355b',null)
      curve('M480 180V149L450 140L421 157L391 181Z','#624263',null)
      for(let n=0;n<4;n++){
        const x=10+13*n
        place(x,154+(n%2)*6,.72,()=>{
          chip(-9,-14,18,14,2,'#ffc49b','#6b4256',1.4)
          curve('M-12 -14L0 -24L12 -14Z','#b94f54',cocoa,1.5)
          fill(-3,-10,6,6,lit>=5*(n+1)||special?'#ffffb3':'#5f536c')
        })
      }
      place(143+Math.sin(t)*4,201+f*2,1,()=>{
        curve('M-23 -6H23L12 3H-14Z','#ce5b4a',cocoa,2)
        curve('M0 -8V-45L-17 -10ZM4 -33V-11H17Z','#fffae4',cocoa,1.8)
        curve('M1 -44L15 -39L1 -35Z','#e55348',cocoa,1.4)
      },.03*wave(t))
    }else{
      curve('M480 182V132L447 128L415 150L375 147L362 160L326 167L308 181Z','#272959',null)
      curve('M480 182V166Q419 161 375 179Z','#684795',null)
      place(390,141,.94,()=>{
        chip(-31,-34,62,52,4,'#7960a7','#26285a',3)
        curve('M-35 -33A35 35 0 0 1 35 -33Z',grad(0,-67,0,-33,'#d3fbff','#57cacf','#4b7aba'),'#302659',3)
        curve('M-7 -65Q-22 -57 -22 -33M5 -64Q20 -59 21 -33',null,'#285788',2)
        chip(-40,-37,80,7,4,'#ffa485','#31265c',2.5)
        place(4,-56,1,()=>{
          chip(0,-5,45,10,3,'#a9c6ff','#302559',2)
          chip(34,-9,13,18,3,'#efbb7e','#302559',2.6)
        },-.52)
        for(let j=0;j<3;j++)chip(-22+j*18,-21,9,17,4,lit>=5*(j+1)||special?'#fff386':'#34285a',ink,1.7)
      })
      curve('M243 172Q343 154 374 132L383 138Q335 162 249 181Z','#b599d7',ink,2)
      for(let j=0;j<9;j++){
        const x=259+j*14.2,y=169-29*(j/8)**1.6
        segment(x,y,x,y-15,'#322450',2.4)
        if(lit/20>=1-j/9||special){halo(x,y-17,12,'#ffe1abd0');oval(x,y-17,3,3,'#fff5ac')}
        else oval(x,y-17,3,3,'#8ed3ef')
      }
      curve('M0 178V113L22 125L33 153L79 167L90 181Z','#262252',null)
      place(332+Math.sin(t)*3,208+wave(t)*2,.85,()=>{
        curve('M-31 -4Q-4 6 31 -4L18 10H-18Z','#915eac',ink,2)
        for(let j=-1;j<=1;j++){
          const y=-14-Math.cos(t+j)*3
          halo(j*16,y,16,'#ffb871a2')
          star(j*16,y,8,'#fffaa0','#734463')
        }
      })
    }
    for(let j=0;j<12;j++){
      const x=(j*89+35)%454+12,y=14+(j*47%193)
      sparkle(x,y,(3+j%6)*(.82+.22*Math.cos(t*2+j)),j%3?'#fffde5':'#fffb97')
    }
  }
  const wave=t=>Math.sin(2.8*t)
  function visitor(k,t,joy){if(k==='d')dragon(t,joy);else bird(t,joy)}
  function scene(k,t=0,lit=0,won=false,perk=false){
    const dawn=k==='d',x=dawn?289:182
    landscape(k,t,lit,won)
    const y=(dawn?126:122)+3*Math.sin(2.3*t)
    halo(x,y,139,dawn?'#fff4abb8':'#a5fffdaa')
    if(dawn){
      oval(x,216,100,9,'#23618366')
      oval(x,205,90,15,'#7c4570',cocoa,2.5)
      oval(x,199,90,15,grad(0,183,0,210,'#eee9b1','#9190c0'),cocoa,2.5)
      oval(x,198,79,11,null,'#fff3be',2)
      for(let j=0;j<5;j++){
        const a=(j-2)*.38
        place(x+84*Math.sin(a),207+8*Math.cos(a),.56,()=>{
          curve('M0 -10L10 0L0 10L-10 0Z',['#87edfd','#ff9467','#99e872','#f0adfe','#edfaff'][j],ink,2.9)
        })
      }
    }else{
      for(let i=0;i<7;i++){
        const a=i*tau/7+Math.sin(.7*t)*.06
        const px=x+133*Math.cos(a),py=y+97*Math.sin(a)
        halo(px,py,21,'#ddc7ffa2')
        star(px,py,7+i%3,['#ff717c','#ffa866','#ffeb71','#80f68b','#62c8ff','#9997ff','#ff92f7'][i],ink)
      }
    }
    place(x,y,dawn?.985:.945,()=>visitor(k,t,won||perk),.015*wave(t))
    if(won){
      const px=dawn?139:335
      halo(px,141,78,'#fffcc6eb')
      place(px,142+Math.sin(2*t)*2,1.16,()=>prize(k,t))
    }
  }
  // There is no guest portrait on the invitation until it is opened.
  function seal(k,earned=false,met=false){
    const day=k==='d'
    oval(45,45,42,42,grad(0,5,0,86,...day?['#e56050','#ffdc78']:['#38367a','#798eff']),'#402955',2.6)
    oval(45,45,37,37,null,'#fff7cb',1.8)
    if(earned)place(45,46,.73,()=>prize(k))
    else if(met)place(45,43,day?.365:.337,()=>visitor(k,0,false))
    else{
      halo(45,45,38,'#fef6b2ab')
      if(day)place(45,48,1,()=>{
        for(let j=0;j<8;j++)place(0,0,1,()=>curve('M-3 -21L0 -31L3 -21Z',cream,cocoa,1.6),j*tau/8)
        crystal(0,0,1.17,true)
      })
      else plume(26,68,.64,.61,[cream,'#80fff1','#966cfe','#ed91cc'])
      sparkle(66,27,7);sparkle(20,54,4.5)
    }
  }
  // A progress ribbon distinguishes correct answers from missed questions.
  function track(k,picks,s,t=0){
    const day=k==='d',n=s.feathers
    fill(0,0,450,78,grad(0,0,450,66,...(day?['#813144','#993e39','#573051']:['#242557','#503981','#253966'])))
    halo(52,36,56,day?'#fff2a3b8':'#9cfff4b5')
    place(51,39+Math.sin(2*t)*1.25,day?.373:.319,()=>visitor(k,t,s.solved))
    for(let j=0;j<20;j++){
      const x=111+33*(j%10)+(j%10>=5?11:0),y=j<10?22:56
      const active=j===s.idx&&!s.locked
      if(j%5>0)segment(x-26,y,x-9,y,'#ffffff61',2)
      if(j<n){
        if(s.hit[j]){
          halo(x,y,16,'#ffdd789e');star(x,y,12.5,'#ffdf62','#fff3bc')
        }else{
          oval(x,y,10,10,'#ffe2bf',cream,1.7)
          place(x,y,1,()=>curve('M-4 -4L4 4M4 -4L-4 4',null,'#8b3e20',2.6))
        }
      }else{
        oval(x,y,active?12:8.4,active?12:8.4,active?'#fffbd9':'#19224869',active?'#fcd15c':'#fff6da9f',active?3:1.5)
        if(active)oval(x,y,5,5,day?'#ab3e2c':'#563cab')
      }
    }
  }
  return Object.freeze({scene,seal,prize,track,visitor,landscape})
})()
;

window.PhoenixArt=(()=>{
  'use strict'
  // Outline, deep shadow, body, light, feather edge, gem, sky, paper.
  const palettes=[
    ['#782437','#af2444','#ed3e46','#ff7660','#ffc58d','#cd2640','#ee776f','#ffe3d5'],
    ['#81351d','#c04a18','#f5751b','#ffac35','#ffe69e','#c9510d','#ffa363','#ffedd0'],
    ['#825013','#d3830e','#ffbd17','#ffe04a','#fff8aa','#ab5b05','#ffd873','#fff5cb'],
    ['#144d45','#157553','#23aa69','#70d875','#d1f79c','#0b765b','#69ccb4','#daf6d7'],
    ['#134773','#1069a4','#138fd7','#3fcbf4','#b1f4fe','#06669f','#62ccee','#d7f5ff'],
    ['#24265d','#3c3994','#5356cc','#8389fa','#c8d0ff','#363383','#616fb4','#e6e7ff'],
    ['#572471','#8837a7','#b549d4','#dc7be7','#febbe9','#82279c','#b888dd','#fae0ff']
  ]
  const shades=i=>palettes[i]||palettes[0]
  const gold='#ffca48',ivory='#fff8d3',ink='#45263a',shine='#fffdf2',choc='#773723'
  const spark=(x,y,k,c=shine)=>VillageMythArt.spark(x,y,k,c)
  const mirror=(side,fn)=>at(0,0,1,()=>{g.scale(side,1);fn()})
  const both=fn=>{mirror(-1,()=>fn(-1));mirror(1,()=>fn(1))}
  function halo(x,y,r,c,f=0){
    const glow=g.createRadialGradient(x,y,r*f,x,y,r)
    glow.addColorStop(0,c);glow.addColorStop(1,c.slice(0,7)+'00')
    oval(x,y,r,r,glow)
  }
  function blend(x,y,w,h,...s){
    const p=g.createLinearGradient(x,y,x+w,y+h)
    s.forEach((c,k)=>p.addColorStop(k/(s.length-1),c))
    return p
  }
  // Hand-drawn crests appear on the beak charm, flight markers and cups.
  function sign(i,c=ivory,cut=shades(i)[5]){
    if(i===0){
      path('M0 12C-5 7 -15 1 -11 -7Q-7 -14 0 -7Q7 -14 11 -7C15 1 5 7 0 12Z',c)
    }else if(i===1){
      oval(0,0,11.2,11.2,c)
      for(let k=0;k<6;k++)at(0,0,1,()=>{g.rotate(Math.PI*k/3+.16);line(0,1,0,8.4,cut,1.55)})
      oval(0,0,1.8,1.8,cut)
    }else if(i===2){
      oval(0,0,6.6,6.6,c)
      for(let k=0;k<8;k++)at(0,0,1,()=>{g.rotate(Math.PI*k/4);line(0,9.6,0,12,c,2.6)})
    }else if(i===3){
      path('M-7 7C-15 -8 2 -8 10 -12C11 -2 9 13 -7 7Z',c)
      path('M-10 10 Q-4 3 4 -5M-3 3L-3 -2 M1 0L5 1',null,cut,1.5)
      line(-10,11,-7,8,c,2)
    }else if(i===4){
      path('M-13 4C-4 5 -7 -12 5 -10C12 -9 14 -2 8 0C10 -5 6 -6 4 -2Q-1 8 -13 4ZM-11 7C-4 12 3 0 12 4Q5 5 2 9Q-6 14 -11 7Z',c)
    }else if(i===5){
      path('M4 -11C-9 -6 -3 10 11 4C7 15 -10 13 -11 0Q-10 -12 4 -11Z',c)
      at(6,-5,.45,()=>path('M0 -11L3 -3L11 0L3 3L0 11L-3 3L-11 0L-3 -3Z',c))
    }else{
      path('M0 -13L11 -3L0 9L-11 -3Z',c)
      path('M-8 -3H8M0 -10V6',null,cut,1.4)
      path('M0 8 Q0 11 6 11',null,c,1.85)
    }
  }
  // One progress feather, also painted into the village's stone nest.
  function feather(i,lit=true,tilt=0,starred=false){
    const [edge,shade,base,light,top]=lit?shades(i):['#5f6474','#b8b6be','#d6d3d4','#e7dfd4','#fffaf0']
    at(0,0,1,()=>{
      g.rotate(tilt)
      path('M-5 11 Q-13 -4 -2 -13 Q3 -17 10 -18 Q12 -12 9 -5 L4 -2 L9 -3 Q7 6 3 8 L-2 8 L1 10 Q-1 12 -5 11Z',grad(-18,30,top,light,base,shade),edge,1.9)
      path('M-5 9Q-3 -4 8 -14Q-2 -3 2 2Q4 5 -5 9Z',lit?top:'#f2e9d9')
      path('M-10 17 Q-6 10 -5 9 Q-2 0 7 -12',null,edge,2.4)
      path('M-9 16 Q-4 9 -4 8 Q-1 -2 6 -11',null,lit?'#fff1a8':'#fff8ea',1.25)
      if(starred){oval(5,8,6,6,'#995015',ivory,1.2);star(5,8,5,gold)}
    })
  }
  // At rest a bird occupies x ±104, y -102..98, close enough for a square avatar.
  function bird(i,t=0,action='rest',phase=0){
    const [edge,shade,base,light,top,gem]=shades(i)
    const pulse=Math.sin(t*2.6+i*.28),wing=Math.sin(t*4.1+i),joy=action==='win'||action==='right'
    const happy=action==='win'||action==='right'&&phase<.76
    const looking=action==='think'
    const nod=phase>0?Math.sin(Math.PI*phase):0
    const expressions=[-.036,.135,.024,-.115,.078,-.07,.032]
    const brim=grad(-54,105,top,light,base,shade)
    g.lineCap=g.lineJoin='round'
    // Flowing paired tail plumes. Their tips curl upwards on a successful answer.
    both(side=>{
      at(1,20,side===(i%2===0?1:-1)?.96:.86,()=>{
        g.rotate(.037*pulse+side*.026-(joy?.096:0))
        path('M-13 1C3 44 49 64 77 42Q66 40 61 31Q86 37 98 17C105 45 96 61 74 66Q83 69 91 65C72 87 15 75 -13 10Z',grad(22,56,top,light,base,shade),edge,2.7)
        path('M9 29Q50 78 83 49Q65 66 37 59Q66 76 83 68C47 84 12 52 9 29Z',light)
        path('M30 52Q66 70 90 42',null,ivory,1.9)
        at(84,45,.47,()=>{g.rotate(.35);oval(0,0,11,18,shade,ivory,1.6,.65);oval(-1,1,6.3,11.4,top,null,0,.65)})
        path('M-5 0 C30 15 87 10 78 -23 Q76 -35 69 -24 Q75 -29 74 -21 Q69 -13 64 -22 C57 -41 82 -45 86 -24 C92 10 61 29 15 35Z',grad(-38,77,top,light,base,shade),edge,2.2)
        path('M41 20C82 11 94 -26 75 -33',null,ivory,2)
      })
    })
    at(0,28,.94,()=>{
      g.rotate(.077*pulse+[.06,-.08,.015,.09,-.04,.05,-.09][i])
      both(side=>at(0,3,1,()=>{
        g.rotate(.08*side)
        path('M-6 18C14 28 46 58 71 45Q55 74 12 56Q20 65 36 67C10 70 -4 56 -6 18Z',grad(20,49,top,light,base,shade),edge,2.1)
        path('M13 42Q31 55 56 52',null,top,2.55)
      }))
      path('M0 17C16 27 25 46 14 62Q9 70 0 77C-24 59 -23 42 0 17Z',grad(25,53,shade,base,light,top),edge,2.65)
      path('M0 32Q24 55 0 65Q-24 55 0 32Z',shade,ivory,1.65)
      at(0,51,.64,()=>sign(i,top,shade))
    })
    // Small arched spread of individually pointed flight feathers.
    both(side=>at(20,5,1,()=>{
      g.rotate([-.015,-.09,-.16,.032,.02,-.06,-.14][i]+.063*wing+side*[.02,.13,.025,-.092,.103,-.05,.08][i]+(looking?.14:0)-(joy?.15:.02)*nod+side*.032)
      path('M2 31 C1 8 15 -19 39 -25C59 -30 66 -43 74 -48Q82 -30 65 -12L77 -17Q81 -2 62 11L73 10Q72 28 48 32L59 36Q51 49 24 40Z',grad(-45,98,top,light,base,shade),edge,3.15)
      path('M21 25C36 0 59 -9 72 -40Q62 -18 43 -15Q18 -9 15 9Z',top)
      path('M20 26Q52 23 73 -12Q51 4 34 5ZM18 28Q45 44 67 16Q45 24 30 20Z',i===2?'#fffabb':light)
      path('M24 20Q51 2 65 -12M24 24Q54 21 62 11M24 29Q37 36 48 32',null,shade,2.05)
      path('M75 -46Q69 -17 35 -10M75 -14Q58 5 48 8M70 13Q62 23 53 25',null,'#fff8c7',2.6)
      path('M-3 18Q13 -7 36 -10Q37 -1 31 2L43 1Q41 11 31 15L38 18Q34 27 24 26L27 31Q20 36 7 32Z',grad(-11,45,top,light,base),edge,2.2)
      path('M28 -4Q16 -1 10 9M33 7L26 10M29 20L21 21',null,ivory,1.8)
    }))
    // Rounded body, ivory bib and little golden talons.
    at(0,-1.4*pulse,1,()=>{
      path('M-37 12C-45 34 -38 55 -25 64Q-14 71 0 67Q14 71 25 64C38 55 45 34 37 12Q0 -28 -37 12Z',grad(7,62,light,base,shade),edge,3.2)
      path('M-24 17Q-33 43 -21 56Q0 73 21 56Q33 43 24 17Z',grad(14,49,'#fffef4','#fff2c8','#f7c277'),edge,1.8)
      both(()=>{path('M10 56Q17 51 27 57Q36 61 31 68Q23 72 12 69Q4 67 10 56Z',grad(55,15,'#fff18c','#f8a02e'),choc,2.2)
        path('M16 63L15 69M24 63L24 69',null,choc,1.6);oval(16,58,4,1.35,ivory)})
      path('M-32 10Q-15 28 0 22Q16 27 32 10Q29 30 0 34Q-26 30 -32 10Z',grad(10,22,ivory,gold,'#bf6214'),edge,2.3)
      oval(0,32,13,13,grad(20,24,ivory,gold,'#d67713'),edge,2.2)
      oval(0,32,10,10,gem,'#fff8c2',1.3)
      at(0,32,.62,()=>sign(i))
      if(joy){spark(-12,26,.54);spark(12,39,.4)}
    })
    const turn=expressions[i]+.022*pulse+(looking?.118:0)*Math.sin(phase*Math.PI)+(joy?.06*nod:0)
    at(0,-22+1.15*pulse+(looking?4*nod:0),1,()=>{
      g.rotate(turn)
      // Ear tufts and distinct swept crests. Upper plumes move a little behind the head.
      both(side=>at(37,-7,1,()=>{
        g.rotate(.048*side*wing)
        path('M-10 -5 Q10 -17 22 -27Q30 -10 16 -3L27 -3Q26 9 7 13L15 18Q3 24 -10 19Z',grad(-25,44,top,light,base),edge,2.5)
        path('M18 -17L6 -4M17 3L11 6',null,ivory,1.8)
      }))
      at(0,-34,1,()=>{
        g.rotate(.045*pulse)
        const tuft=[
          'M-17 8Q-32 -6 -19 -28L-12 -16Q2 -22 -2 -44Q16 -37 12 -17Q22 -19 22 -27Q35 -1 13 9Z',
          'M-19 12Q-36 -2 -31 -20Q-24 -15 -14 -16C-9 -46 24 -45 25 -24Q27 -11 13 -12Q3 -18 16 -24Q14 -32 5 -20Q12 -16 15 -9L29 -12Q24 8 8 10Z',
          'M-18 7L-36 -14L-20 -12L-26 -33L-9 -20L0 -43L9 -20L26 -33L20 -12L36 -14L18 7Z',
          'M-21 7 Q-29 -2 -33 -20Q-12 -23 -6 -10Q-6 -35 20 -44Q30 -21 10 -9Q19 -19 32 -17Q31 2 12 9Z',
          'M-22 6Q-30 -7 -33 -14Q-19 -9 -16 -18C-7 -45 22 -46 30 -22Q13 -32 12 -17Q23 -21 28 -8Q17 -11 14 9Z',
          'M-20 8Q-31 -4 -26 -19L-13 -12Q-25 -34 3 -44Q-3 -22 15 -19L30 -22Q30 6 11 9Z',
          'M-22 9L-35 -12L-29 -30L-11 -16L0 -44L11 -16L29 -30L35 -12L22 9Z'
        ][i]
        path(tuft,grad(-40,46,top,light,base,shade),edge,2.9)
        if(i===5){star(13,-31,9,gold);spark(13,-31,.44)}
        if(i===3)path('M-1 -4Q3 -23 16 -35M-20 -13L-11 -4',null,ivory,2.3)
        else if(i===1||i===4)path('M-12 -7Q-9 -28 6 -31',null,ivory,2.35)
        else if(i===0)path('M-7 -4 Q7 -13 5 -26',null,ivory,2.9)
        else path('M-12 -6L-20 -15 M0 -9L0 -25 M12 -6L20 -15',null,ivory,2.3)
      })
      // Soft down at the cheeks, rounded white face pattern, sparkle eyes.
      path('M-48 0C-55 -31 -29 -43 0 -43C29 -43 55 -31 48 0L54 6L48 8C50 24 27 40 0 40C-27 40 -50 24 -48 8L-54 6Z',brim,edge,3.35)
      path('M-36 -27Q-14 -42 17 -36Q-16 -38 -36 -23Z','#fffad6a6')
      path('M0 -4 C-17 -30 -46 -19 -43 5C-43 23 -25 36 0 36C25 36 43 23 43 5C46 -19 17 -30 0 -4Z',grad(-16,51,'#fffbed','#fff4d7','#fdd398'))
      path('M-21 -30Q-12 -34 -1 -27Q11 -35 21 -30Q16 -14 0 -10Q-16 -14 -21 -30Z',shade)
      path('M-17 -29Q-6 -27 0 -21Q7 -28 17 -29Q5 -11 0 -12Q-7 -14 -17 -29Z',ivory)
      oval(0,-23,6.4,8.2,grad(-30,17,top,gem),edge,1.7)
      oval(-1.7,-25,2,2.5,shine)
      const blink=t>0&&t%4.7>4.52
      both(side=>{
        oval(32,16,7.6,4.3,'#ff967e',null,0,-.15)
        phoenixEye(oval,20,2,side,ink,shade,blink||action==='wink'&&side===1)
        path(looking?'M12 -13Q18 -19 28 -17':'M14 -13Q20 -17 28 -13',null,edge,2.4)
      })
      if(happy){
        path('M-9 15Q0 42 9 15Z','#b74a52',choc,2.2)
        path('M-4 21Q0 19 4 21Q0 30 -4 21Z','#ffaba1')
      }else path('M-8 14Q0 29 8 14Z','#e4771c',choc,1.85)
      path('M-11 13Q0 1 11 13Q7 18 0 18Q-7 18 -11 13Z',grad(8,10,'#ffe47b','#ffa523'),choc,2.05)
      oval(-2,10,3,1.1,'#fff3b6')
    })
  }

  // A gold wing cup for each colour. The glass body holds the bird's emblem.
  // Bounds at normal size are x ±71 and y -79..79. One shared stand per prize.
  function cup(i,earned=true,perfect=false,t=0){
    const rainbow=i===7
    const [outline,shade,base,light,top]=shades(i)
    const border=earned?'#6c361c':'#64556b'
    const trim=earned?'#fff2ac':'#c5b6b8'
    const body=earned?rainbow?blend(-42,-10,84,0,...palettes.map(p=>p[2])):blend(-37,-25,68,59,shade,light,base,shade):grad(-65,145,'#e7dce1','#b6afbd','#a58a9d')
    const metal=earned?blend(-36,-34,72,8,'#b75a17','#ffc448','#fff5a8','#ffbc33','#b9510b','#ffdb59'):'#c4adb0'
    const foot=earned?grad(45,34,'#9c5140','#482338','#7d3c2f'):grad(45,34,'#948091','#635869')
    g.lineJoin=g.lineCap='round'
    both(()=>{
      path('M34 -38Q52 -33 67 -56Q73 -31 56 -21L65 -24Q64 -11 51 -7L55 -5Q49 7 35 8L23 -1Z',metal,border,2.8)
      path('M37 -30Q50 -28 62 -43M40 -17Q51 -18 56 -22M36 -6Q42 -5 50 -8',null,trim,2.9)
      path('M31 -36Q49 -18 39 0Q33 13 14 13',null,border,7)
      path('M31 -36Q49 -18 39 0Q33 13 14 13',null,metal,3.5)
    })
    path('M-16 17Q-3 29 -11 40L-24 48L24 48L11 40Q3 29 16 17Z',metal,border,2.7)
    rect(-12,30,24,6,3,metal,border,1.8)
    rect(-32,43,64,13,6,metal,border,2.5)
    path('M-35 51H35L41 69H-41Z',foot,border,2.4)
    rect(-45,66,90,10,3,metal,border,2.6)
    rect(-26,55,52,11,3,metal,border,1.5)
    if(earned)for(let x of [-20,20])oval(x,60,1.65,1.65,border)
    // The cup's rim, carved stem and enamel belly.
    path('M-39 -42Q-39 18 -9 22Q0 26 9 22Q39 18 39 -42Z',metal,border,3.2)
    path('M-34 -34Q-31 8 -10 15Q0 23 10 15Q31 8 34 -34Z',body,earned&& !rainbow?outline:border,1.6)
    path('M-30 -31Q-27 0 -13 5Q-21 -5 -21 -30Z','#fffaf187')
    path('M26 -24Q26 -5 16 2',null,earned?top:trim,2.3)
    rect(-43,-50,86,14,6,metal,border,2.8)
    line(-37,-46,37,-46,trim,2.6)
    oval(0,-6,19.5,19.5,metal,border,2.3)
    oval(0,-6,15.5,15.5,earned?rainbow?'#38235b':shade:'#837281',trim,1.9)
    at(0,-6,1.08,()=>{
      if(!earned){
        rect(-7,-1,14,10,2,'#f1e7db')
        path('M-4 0V-4A4 4 0 0 1 4 -4V0',null,'#f1e7db',2.3)
        line(0,3,0,5,'#837281',1.7)
      }else if(rainbow)star(0,0,13,'#fffac1')
      else sign(i,ivory,shade)
    })
    if(earned&&rainbow){
      for(let z=0;z<7;z++)at(0,-46,1,()=>{
        g.rotate((z-3)*.334)
        path('M-3 0Q-13 -17 0 -32Q13 -17 3 0Z',grad(-30,32,shades(z)[4],shades(z)[2],shades(z)[1]),border,1.65)
        line(0,-2,0,-21,trim,1.25)
      })
    }else if(earned){
      both(()=>{path('M0 -49Q-2 -69 22 -65L16 -59L23 -59Q13 -48 0 -49Z',body,border,1.8)
        path('M3 -51L14 -60',null,trim,1.5)})
      at(0,-59,.89,()=>{g.rotate(-.5);feather(i)})
    }else{
      path('M-18 -50Q0 -65 18 -50Z','#c9bcc6',border,2.25)
    }
    if(earned&&perfect){
      at(0,55,1,()=>{
        oval(0,0,17,17,metal,border,2.6)
        oval(0,0,13.6,13.6,'#824318',trim,1.5)
        star(0,0,12.8,'#ffda56')
        path('M-7 -2L-1 -2L0 -9L3 -1L0 -1L-3 4L-2 0Z','#fffbd0')
      })
    }else if(earned){
      for(let j=0;j<7;j++)oval(0+(j-3)*4.3,60,1.6,1.6,rainbow?shades(j)[1]:shade)
    }
    if(earned){
      spark(34,-47,.81+.16*Math.sin(t*4));spark(-32,-16,.57+.09*Math.cos(t*3));spark(31,50,.55)
      if(perfect)spark(10,46,.62+.2*Math.sin(t*5))
    }
  }
  function shelf(x,y,w,h,count=7){
    const lineWood='#6e3927'
    rect(x+4,y+6,w-8,h+9,5,grad(y,h+10,'#b0582a','#7f3928'),lineWood,1.8)
    rect(x,y,w,h,6,grad(y,h,'#ffdf8f','#eea14d','#c36a30'),lineWood,2)
    line(x+6,y+3,x+w-6,y+3,'#fff3b2',1.7)
    for(let n=0;n<count;n++){
      let px=x+(n+.5)*w/count
      at(px,y+h+4,.4,()=>sign(n,'#ffcf74','#7c432a'))
    }
  }
  function trophyScene(i,earned,perfect,t=0){
    const [edge,shade,base,light,top]=shades(i)
    const win=i===7
    rect(0,0,440,222,0,grad(0,222,win?'#182445':edge,win?'#50377e':shade,win?'#c487bb':base))
    for(let x=0;x<440;x+=11){
      let y=8+(x*101)%184,k=.1+(x%7)*.042
      spark(x,y,k,top)
    }
    halo(220,95,122,earned?'#fff7aaab':'#fefff240')
    for(let s of [-1,1])at(220,0,1,()=>{
      g.scale(s,1)
      path('M143 0H220V165Q162 158 167 98Q166 50 143 0Z',grad(0,165,'#40194166','#3f254c'),ink,1.8)
      path('M68 0Q84 84 173 93Q184 174 207 196H220V0Z',grad(0,173,'#71284d','#c04450','#7e2544'),ink,2)
      path('M68 0Q84 84 173 93Q184 174 207 196',null,'#ffd86c',4)
      path('M109 0Q113 55 190 85M150 0Q150 60 203 82M183 0Q176 60 217 78M189 100Q195 150 221 167',null,'#701e40',7)
      path('M176 93Q198 85 221 87',null,'#ffc548',8)
      line(188,90,182,117,'#ffd65d',3)
      oval(181,119,5,7,gold,choc,1.5)
      path('M179 121L173 139H186L184 121Z',grad(120,20,ivory,'#ffae1c'),choc,1.6)
    })
    oval(220,214,175,35,'#62293e')
    oval(220,204,133,21,'#ffe18d','#793a34',2.5)
    oval(220,201,123,18,'#9e6141')
    rect(118,178,204,24,10,grad(178,24,'#b7582c','#77372d'),choc,2)
    oval(220,177,102,15,'#ef9840',choc,3)
    oval(220,175,94,12,'#fff0b2')
    oval(220,174,57,7,'#bb7949')
    for(let j=0;j<7;j++)oval(158+20.67*j,195+6*Math.sin(j*Math.PI/6),5.2,4.7,earned&&(win||i===j)?shades(j)[2]:'#965148',ivory,1.3)
    if(win&&earned){
      for(let j=0;j<7;j++)at(220,142,1,()=>{g.rotate((j-3)*.308);at(0,-112,.57,()=>feather(j,true,-.36))})
    }else if(earned){
      for(let j=0;j<6;j++){
        const side=j%2?1:-1
        at(220+side*(87+j%3*17),40+17*j+Math.sin(t*1.8+j)*3,.84,()=>feather(i,true,side*.4+j*.24))
      }
    }
    at(220,96,1.04,()=>cup(i,earned,perfect,t))
    if(earned)for(let k=0;k<9;k++)at(220,100,1,()=>{
      g.rotate((k/8-.5)*4.5)
      spark(0,-96,.42+.28*Math.sin(t*3+k*5),ivory)
    })
  }

  // Seven illustrated stops, each with a different maths job and a matching prop.
  // The "lit" value is the number of feathers returned, never the first-try score.
  function cloud(x,y,k,colour){
    at(x,y,k,()=>path('M-42 4Q-45 -7 -25 -8C-24 -28 4 -28 9 -13C21 -22 34 -12 35 -4Q54 -7 52 5Q50 11 36 11H-28Q-44 11 -42 4Z',colour))
  }
  function bamboo(x,y,k,a){
    at(x,y,k,()=>{
      g.rotate(a)
      rect(-7,-201,14,205,5,blend(-7,0,14,0,'#478347','#9bd45d','#43995b'),'#275744',2.3)
      for(let n=0;n<5;n++){
        const y=-12-n*40
        rect(-9,y,18,5,2,'#b9d75b','#275744',1.6)
        if(n<2)continue
        at(0,y,1,()=>{
          g.scale(n%2?1:-1,1)
          path('M3 0Q28 -29 44 -23Q18 -7 3 0Z','#1c8661','#235e48',1.7)
          path('M6 -2Q35 -14 43 6Q22 7 6 -2Z','#76bf57','#24613d',1.7)
          path('M-6 0Q-18 -28 -15 -42Q-1 -32 -6 0Z','#56ac50','#235e48',1.7)
        })
      }
    })
  }
  function lantern(x,y,k,on){
    at(x,y,k,()=>{
      const rim=on?'#9d3d23':'#582a49'
      if(on)halo(0,1,34,'#fff187b0')
      line(0,-30,0,23,rim,1.8)
      line(0,18,0,29,on?gold:'#e59178',2)
      path('M-3 24L-4 34L4 34L3 24Z',gold,'#993d24',1.25)
      oval(0,0,16.5,16,on?grad(-16,31,'#ff841e','#fff397','#ff8142'):grad(-16,31,'#ea5050','#d63552','#9a2341'),rim,2)
      oval(0,0,9,16,null,on?'#ffba26':'#ff9366',1.45)
      for(let y of [-17,13])rect(-9,y,18,5,1.4,gold,rim,1.4)
      if(on)at(0,0,.46,()=>sign(0,'#ee5127'))
    })
  }
  function roof(x,y,k,c1,c2){
    at(x,y,k,()=>{
      path('M-52 4Q-37 2 -23 -19Q0 -22 22 -19Q36 -1 52 4L48 10Q0 4 -48 10Z',grad(-19,30,c1,c2),'#592d37',2)
      for(let h=-28;h<=28;h+=7)line(h*.7,-14,h*1.29,3,c2,2.1)
      path('M-55 -3Q-40 6 -20 3Q20 5 46 2L55 -3Q56 5 50 9Q0 13 -50 9Z',gold,'#77332b',1.9)
      rect(-26,-23,52,5,2,c1,'#633747',2)
      for(let x of [-26,26])oval(x,-23,3,3,gold,'#733647',1.5)
    })
  }
  function lane(n,t){
    // Ten lanterns along the two faces of the lane.
    for(let s of [1,-1])at(s===1?0:480,0,1,()=>{
      g.scale(s,1)
      for(let j=2;j>=0;j--)at(28+j*55,108+j*12,.98-j*.17,()=>{
        rect(-33,-25,66,114,4,'#ac494a','#622e3b',2)
        for(let x of [-22,0,22]){
          rect(x-8,-13,16,32,3,'#ffe399','#7f313c',2)
          line(x,-13,x,19,'#a14339',1.6)
          line(x-8,1,x+8,1,'#a14339',1.6)
        }
        rect(-41,20,82,7,3,'#733047','#542238',1.6)
        rect(-25,33,50,59,3,'#64273c','#f99f57',2)
        roof(0,-30,.96,'#683e69','#372856')
      })
      path('M0 4Q63 63 161 55',null,'#66293f',2.5)
      for(let j=0;j<5;j++){
        const px=15+j*31,py=27+Math.sin(j*.39)*35
        at(px,py,1,()=>{g.rotate(.076*Math.sin(t*2+j));lantern(0,0,1-j*.078,n>(s===1?j:5+j))})
      }
      for(let j=0;j<4;j++)line(j*44-45,220,163+j*11,153,'#f6b475',1.5)
    })
  }
  function fruit(x,y,k,i,on=true){
    at(x,y,k,()=>{
      if(!on)g.globalAlpha*=.5
      const edge=i===0?'#973d24':i===1?'#5d6736':'#5e3258'
      oval(0,0,9.5,9.8,i===0?grad(-9,19,'#ffed65','#ffa11e','#ef5c18'):i===1?grad(-9,19,'#fff9a8','#bfe444','#68a945'):grad(-9,19,'#ffb5ca','#b34a89','#793870'),edge,1.45)
      path('M0 -8Q3 -16 12 -11Q6 -5 0 -8Z','#57ad49','#36624a',1.2)
      oval(-4,-3,2.45,1.25,'#fff8cb',null,0,-.68)
    })
  }
  function stalls(n,t){
    for(let s of [1,-1])at(s===1?4:476,0,1,()=>{
      g.scale(s,1)
      for(let j=0;j<3;j++){
        let x=18+j*40
        oval(x,80,36,43,'#53a55d','#396046',2)
        oval(x-5,57,25,31,'#80c758')
        fruit(x+6,55+9*(j%2),.75,0)
      }
      for(let x of [20,117])rect(x,65,7,113,2,'#b05530','#7b4026',2)
      for(let j=0;j<7;j++)at(9+j*20,73,1,()=>{
        const accent=s>0?'#ec6040':'#178575'
        path('M-10 -8L-8 -23H9L10 -8V11C9 25 -9 25 -10 11Z',grad(-23,43,j%2?'#fffaed':'#fff79c',j%2?'#ffefce':accent,j%2?'#f1ca8c':accent),'#864728',1.4)
        line(-7,-3,7,-3,ivory,1.2)
      })
      rect(3,135,136,59,5,grad(135,55,'#ca662f','#92412b'),'#713525',2)
      for(let j=0;j<11;j++)rect(6+12*j,150,9,41,2,'#d67f3e')
      for(let j=0;j<6;j++)fruit(16+22*j,126,1.19,(s>0?j:j+1)%3)
      for(let j=0;j<5;j++)fruit(28+22*j,112,.93,0,j+(s>0?0:5)<n)
      rect(0,133,141,12,4,'#ffca78','#813b24',2)
      rect(40,144,63,38,7,'#ffedc6','#803420',2)
      at(71,163,1.27,()=>{g.rotate(Math.sin(t*1.9)*.09);fruit(0,0,1,0)})
    })
  }
  function sunTower(n,t){
    for(let k=0;k<14;k++){
      at(385,67,1,()=>{g.rotate(k*Math.PI/7+.07*t);line(0,50,0,k%2?63:68,'#fffead',4)})
    }
    oval(385,67,41,41,grad(22,90,'#fffad4','#ffdb59'),'#ef9b37',3)
    halo(385,67,80,'#fff4a969')
    rect(39,95,88,100,7,'#e99249','#803f2f',2.5)
    rect(46,99,73,105,4,'#ffc966','#974d26',1.8)
    rect(32,122,102,9,3,'#fbd881','#ac5926',2.2)
    for(let k=0;k<3;k++){rect(55+21*k,145,13,34,6,grad(145,34,'#286f8b','#70d5e2'),'#8f4826',2)}
    roof(83,52,1.14,'#3f887d','#27606b')
    line(83,10,83,26,'#7a462b',3)
    oval(83,9,4,4,gold,ink,1.4)
    oval(83,82,43,43,'#eda333','#783c2b',2.6)
    oval(83,82,38,38,'#fff7dc','#ab5223',1.8)
    for(let k=0;k<12;k++)at(83,82,1,()=>{g.rotate(k*Math.PI/6);line(0,-29,0,-34,k<10&&k<n?'#ec7b19':'#623f2e',3)})
    at(83,82,1,()=>{g.rotate(n*Math.PI/30);line(0,2,0,-26,'#306d77',3.25)})
    line(83,82,68,72,'#763629',4.3)
    oval(83,82,4.6,4.6,'#fda629',ink,1.6)
    cloud(381+Math.sin(t*.8)*5,129,1.76,'#fffbea')
  }
  function grove(n,t){
    for(let s of [1,-1])at(s===1?0:480,0,1,()=>{
      g.scale(s,1)
      for(let j=3;j>=0;j--)bamboo(12+j*31,187-j*6,1.17-j*.15,.05*Math.cos(j*5)+Math.sin(t*1.1+j)*.014)
      for(let k=0;k<9;k++){
        let px=10+16*k
        oval(px,187+5*Math.sin(k),19,22,k%2?'#23845f':'#4aab62')
        oval(px,181+5*Math.sin(k),11,11,k%2?'#68bb65':'#95d35d')
      }
      for(let k=0;k<5;k++){
        let x=23+k*26,y=168-14*Math.sin(k*1.5)
        if(k+(s>0?0:5)<n){
          for(let j=0;j<5;j++)at(x,y,1,()=>{g.rotate(j*1.25664+t*.035);oval(0,-7,5.4,7,k%2?'#ffd8d5':'#fffce7','#bf685c',1)})
          oval(x,y,5,5,gold,choc,1.1)
        }else oval(x,y+9,4,7,'#cfed78','#287c45',1)
      }
      path('M0 211Q66 190 190 217V240H0Z','#1e7654')
    })
  }
  function sail(x,y,k,t,on){
    at(x,y,k,()=>{
      g.rotate(.044*Math.sin(t*1.8))
      path('M-57 -16Q0 -5 57 -20L37 7H-38Z',grad(-14,22,'#ba5332','#6e2e25'),choc,2.8)
      path('M-51 -9Q0 0 51 -13',null,'#ffc256',3.3)
      line(-4,-16,-4,-122,choc,4)
      path('M-3 -120L27 -114L-3 -103Z',gold,choc,1.9)
      path('M-10 -109Q-48 -81 -48 -25L-9 -19Z',grad(-96,72,'#fcfdf4','#ffdda1'),'#984537',2)
      path('M1 -100L25 -90L38 -76L44 -56L45 -29L0 -19Z',grad(-101,81,'#ff9c4b','#f4433c','#b3313e'),'#812535',2.2)
      for(let j=0;j<5;j++){
        line(0,-92+15*j,j<2?22+j*12:41,-87+13*j,'#913c2e',1.9)
        if(j<on)spark(13+4*j,-77+12*j,.34)
      }
      at(-24,-47,.95,()=>sign(4,'#24759f'))
    })
  }
  function harbour(n,t){
    path('M0 132H480V220H0Z',grad(130,90,'#45c7c7','#2276a2'))
    for(let j=0;j<30;j++){
      const x=(j*97)%505-20+Math.sin(t+j)*3,y=136+(j*29)%84
      path('M'+x+' '+y+'q10 5 20 0t16 1',null,'#aeebed',1.7)
    }
    sail(76,173+Math.sin(t*2)*2,1.11,t,n)
    sail(383,146+Math.sin(t*1.5)*2,.75,1+t,Math.max(0,n-5))
    for(let x of [15,150,311,467]){
      rect(x-7,171,14,64,4,'#9c5639','#633932',1.3)
      for(let v=0;v<3;v++)rect(x-9,176+4*v,18,5,2,'#ebbb69','#733b29',1.2)
    }
    path('M14 187Q91 219 150 187M311 187Q397 219 467 187',null,'#f8cc80',3)
  }
  function observatory(n,t){
    for(let k=0;k<52;k++){
      const x=(47*k+8)%480,y=(k*31)%122
      spark(x,y,(.12+.04*(k%5))*(1+.28*Math.sin(t*2+k)),k%2?'#fff6cd':'#afaafa')
    }
    at(405,58,2.6,()=>sign(5,'#fff1ae'))
    for(let k=0;k<2;k++){
      const x=346+(k%2)*26,y=108+16*k
      for(let j=0;j<4;j++){
        const px=x+j*26,py=y+Math.sin(j*3.65+k)*12
        if(j)line(px-26,y+Math.sin((j-1)*3.65+k)*12,px,py,'#9fbbf2',1.2)
        star(px,py,5,j+4*k<n?gold:'#cdbce4')
      }
    }
    at(80,155,1.1,()=>{
      rect(-41,-23,86,65,5,'#8f7eac','#413461',2.5)
      path('M-45 -19A47 47 0 0 1 49 -19Z',grad(-68,49,'#8fc6ff','#496dac'),'#282852',2.6)
      rect(-50,-26,103,10,3,'#f8c973','#4d3566',2)
      for(let j=0;j<4;j++)rect(-33+j*19,-5,10,24,4,'#fff3a2','#624264',2)
      at(1,-51,1,()=>{
        g.rotate(-.56+.047*Math.sin(t))
        rect(0,-8,65,16,4,'#ffca58','#2a2753',2)
        rect(18,-10,46,20,2,'#6274ca','#2a2753',2)
        rect(53,-14,12,28,3,'#fccb72','#372950',2)
        oval(64,0,6,12,grad(-12,24,'#cefaff','#43c5ee','#2673b3'),'#372950',2)
        line(62,-6,65,-2,'white',2.3)
      })
    })
    path('M0 181Q62 155 148 198Q257 218 367 179Q421 164 480 193V222H0Z','#303260')
  }
  function kite(x,y,k,angle,i,n){
    at(x,y,k,()=>{
      g.rotate(angle)
      let p=shades(i)
      path('M0 44C21 66 -10 70 -1 89Q4 100 -3 112',null,'#815057',2)
      for(let j=0;j<5;j++)at(4+Math.cos(j*1.44)*3,53+j*13,1,()=>{
        path('M-9 -5L9 5V-5L-9 5Z',j<n?p[2]:p[4],p[0],1.4)
      })
      path('M0 -42L37 -9L0 45L-37 -9Z',grad(-40,83,p[3],p[2],p[1]),p[0],2.6)
      path('M0 45L-37 -9H0V-42L37 -9H0Z',ivory)
      path('M0 -42V45M-37 -9H37',null,p[0],1.9)
      oval(0,-8,12,12,p[1],gold,2)
      at(0,-8,.74,()=>sign(i))
    })
  }
  function festival(n,t){
    kite(73+Math.sin(t)*4,73+5*Math.sin(t*.75),1.14,.24+.12*Math.sin(.8*t),6,n)
    kite(395+Math.cos(t)*3,62+4*Math.cos(t),.88,-.18+.08*Math.sin(t),1,n-5)
    for(let s of [1,-1])at(s===1?0:480,0,1,()=>{
      g.scale(s,1)
      path('M0 156Q71 205 175 171V223H0Z','#9bb953')
      path('M0 149Q83 187 177 156',null,'#704560',2)
      for(let j=0;j<7;j++){
        const x=j*23+9,y=152+18*Math.sin(j*.43)
        at(x,y,1,()=>path('M-10 0H10L0 16Z',shades(j)[3],shades(j)[0],1.3))
      }
    })
  }
  const landscapes=[lane,stalls,sunTower,grove,harbour,observatory,festival]
  function scene(i,t=0,n=0,action='rest',phase=0){
    const [edge,shade,base,light,top]=shades(i),night=i===5
    const colors=[
      ['#91274b','#fe9860','#ffdf88','#ab5360','#872e48'],
      ['#3d9eac','#99e9dd','#fff8b4','#7bbd74','#f1b760'],
      ['#4398bc','#b6eef7','#ffe673','#dead5b','#d98645'],
      ['#247e89','#a0e5be','#fff9bf','#70be70','#52a966'],
      ['#167bb7','#73daf4','#fff1b9','#67a4b1','#237da6'],
      ['#131d52','#33367f','#b171bf','#46316c','#604483'],
      ['#7944a8','#ffa3bc','#ffdfab','#ad80ae','#81a153']
    ][i]
    rect(0,0,480,220,0,grad(0,188,...colors.slice(0,3)))
    if(!night)for(let k=0;k<5;k++)cloud((k*107+22)+Math.sin(t*.42+k)*6,34+k%3*18,.8+k%2*.45,'#fffdec8c')
    path('M0 129L62 73L92 95L126 77L209 139L279 153L337 78L358 105L401 78L437 106L480 96V220H0Z',colors[3])
    path('M0 142Q50 128 155 156Q209 178 280 165Q421 125 480 146V220H0Z',colors[4])
    landscapes[i](n,t)
    halo(240,110,145,night?'#c5aaffbb':'#fff7bce8',.22)
    oval(240,211,115,15,'#371a3455')
    oval(240,211,89,6,'#38162e4d')
    at(240,105+Math.sin(t*2)*3,.955,()=>bird(i,t,action,phase))
    for(let k=0;k<6;k++){
      const x=k<3?124+k*18:356-(k-3)*18
      const y=28+(k*67)%157
      spark(x,y,.53+.25*Math.sin(t*2.6+k*4),k%2?ivory:shine)
    }
    if(n===10){
      for(let k=0;k<10;k++){
        const x=18+45*k,y=18+(k*63)%167
        if(Math.abs(x-240)>105)spark(x,y,.84+.15*Math.sin(t*3+k),gold)
      }
    }
  }

  // A stone arch with seven sockets is both the outdoor meeting place and the cup tally.
  function nest(){
    oval(0,3,91,14,'#3d5d425f')
    path('M-71 -20L-69 -8Q-54 10 0 7Q54 10 69 -8L71 -20Z',grad(-24,34,'#738ea3','#4a4269'),'#523955',2.5)
    oval(0,-18,73,18,'#ffd881','#6c3b39',2.7)
    oval(0,-19,65,13,'#628494','#965245',1.75)
    both(()=>{
      path('M16 -22L42 -45L44 -82Q46 -98 65 -96L58 -79L73 -84L63 -64L81 -67Q74 -24 43 -15Z',grad(-91,78,'#fff6cb','#e3b26e','#d18647'),'#7b4940',3)
      path('M37 -23Q56 -48 57 -77M50 -26Q67 -45 68 -54',null,'#fce9b1',3.6)
      path('M45 -40Q46 -50 62 -47Q76 -59 82 -48Q101 -47 91 -33Q77 -26 58 -28Q44 -28 45 -40Z',grad(-50,23,'#fffde1','#addef3'),'#465978',2)
      path('M55 -38Q62 -48 68 -41Q70 -35 64 -34',null,'#81b7cb',2.3)
    })
    rect(-63,-21,126,22,9,grad(-21,24,'#943f3c','#693049'),'#452b41',2.4)
    for(let j=0;j<7;j++)oval((j-3)*17,-10,7.5,7.5,'#43364f','#f4bd68',1.5)
  }
  function visitor(i,mask=0,t=0){
    for(let j=0;j<7;j++)if(mask&(1<<j)){
      const x=(j-3)*17
      oval(x,-10,6.3,6.3,shades(j)[2],ivory,1.2)
      at(x,-10,.38,()=>sign(j))
    }
    if(mask===127){
      for(let j=0;j<7;j++){
        const r=87-3.4*j
        g.beginPath();g.arc(0,-72,r,-2.9,-.24);g.strokeStyle=shades(j)[3];g.lineWidth=3.8;g.stroke()
      }
      for(let j=0;j<7;j++)spark(-59+19*j,-120+Math.cos(j*1.04)*24,.34+.25*Math.cos(j+t*2))
    }
    at(0,-99+Math.sin(t*2)*4,.695,()=>bird(i,t,mask===127?'win':'rest'))
  }
  function header(i,n,t=0,action='rest',phase=0,hits=null){
    const [edge,shade,base,,top]=shades(i)
    rect(0,0,450,90,0,blend(0,0,450,46,shade,edge,'#242849'))
    halo(48,40,63,base+'b4')
    for(let z=0;z<15;z++)spark(15+29*z,(z*19)%70+7,.16+.11*Math.sin(t*1.7+z),ivory)
    at(47,42,.414,()=>bird(i,t,action,phase))
    for(let j=0;j<10;j++){
      const x=111+34*j,y=42+Math.cos((j+.5)*.628)*6
      if(j<n&&hits&&!hits[j]){
        oval(x,y,12,12,'#ffe7c6',ivory,1.6)
        at(x,y,1,()=>path('M-5 -5L5 5M5 -5L-5 5',null,'#813613',3.2))
        continue
      }
      let complete=j<n
      if(complete){
        halo(x,y,24,top+'80')
        at(x,y,.99,()=>feather(i,true,.046,j===n-1&&action==='right'))
      }else{
        const pulse=j===n?.84+.11*Math.sin(3*t):.5
        at(x,y,.86,()=>{g.globalAlpha=pulse;feather(i,false,.04)})
        if(j===n){
          path('M'+(x-6)+' '+(y+30)+'l6 -7 6 7Z',ivory)
        }
      }
    }
    if(action==='right'&&n>0){
      for(let u=0;u<5;u++)at(111+34*(n-1),44,1,()=>{
        g.rotate(Math.PI*u*.4+.6*phase)
        spark(0,13+13*phase,.72*(1-phase),gold)
      })
    }
  }
  function training(i,n,total,t=0,action='rest',phase=0,colours=null){
    rect(0,0,450,90,0,blend(0,0,450,57,'#c1eff3','#ffedba','#fee6b0'))
    cloud(85,28,.63,'#ffffffc9');cloud(410,23,.69,'#fffeed')
    path('M0 59Q63 33 155 59Q259 80 380 48Q410 42 450 55V90H0Z','#97c162')
    path('M0 81Q100 49 236 74Q371 50 450 74V90H0Z','#469169')
    at(47,43,.415,()=>bird(i,t,action,phase))
    const step=Math.min(71,333/total)
    for(let j=0;j<total;j++){
      const [edge,,base,light,top]=shades(colours?.[j]??i)
      const x=262+(j-(total-1)/2)*step,y=36-3*Math.sin(1.6*j)
      const scale=total>8?.82:total>5?.95:1.2
      at(x,y,scale,()=>{
        const bloomed=j<n,just=bloomed&&j===n-1&&action==='right'
        line(0,0,0,31,'#285632',3.3)
        path('M0 29Q-11 29 -16 17Q-4 14 0 29 M0 24Q3 12 15 13Q13 25 0 24','#b8dc65','#245732',1.6)
        if(!bloomed){
          oval(0,1,9,11,j===n?top:'#fff7e8','#4f7157',2)
          path('M-11 2Q-1 4 0 10Q2 4 11 2Q6 16 0 14Q-8 14 -11 2Z','#96c960','#315b31',1.4)
          if(j===n)path('M-6 -22L0 -15L6 -22Z',edge)
        }else{
          const k=just?.56+.45*Math.min(1,phase*3)+.09*Math.sin(phase*Math.PI*3):1
          at(0,0,k,()=>{
            for(let z=0;z<6;z++){
              g.rotate(Math.PI/3)
              oval(0,-11,5.8,8,z%2?base:light,edge,1.4)
            }
            oval(0,0,8.6,8.6,'#ffed75',edge,1.5)
            path('M-4 0L-1 3L5 -4',null,'#154a37',3)
          })
          if(just)spark(13,phase*-14,.6*(1-phase),gold)
        }
      })
    }
  }
  // Garden seeds: a different petal, emblem and plumage for every practice topic.
  function bloom(i,t=0){
    const [edge,shade,base,light,top]=shades(i)
    const n=[7,6,10,5,8,7,6][i]
    for(let j=0;j<n;j++){
      at(0,0,1,()=>{
        g.rotate(2*Math.PI*j/n+.03*Math.sin(t*2))
        const w=[14,15,10,16,12,14,15][i]
        oval(0,-21,w,19,grad(-39,30,top,light,base,shade),edge,1.9)
        path('M-4 -20Q0 -43 5 -30Q0 -32 -4 -20','#fffce0ad')
        line(0,-16,1,-26,shade,1.7)
      })
    }
    oval(0,0,19,19,grad(-19,35,ivory,gold,'#c37517'),choc,1.7)
    oval(0,0,15.5,15.5,shade,choc,1)
    sign(i,ivory,edge)
    spark(10,-12,.42+.1*Math.cos(t*4),shine)
  }
  function posy(colours,t=0){
    rect(0,0,474,166,0,grad(0,166,'#8edbe9','#edfcdf','#fff8c9','#fee8a1'))
    halo(384,24,81,'#fffabae0',.25)
    cloud(399+4*Math.sin(t*.35),41,1.3,'#fffdf2ca')
    cloud(60-7*Math.cos(t*.35),28,.93,'#fffdf2ea')
    path('M0 83Q50 42 128 71T293 78Q419 45 474 74V166H0Z','#94c971')
    path('M0 97Q59 63 182 98T355 86Q423 56 474 88V166H0Z','#469166')
    path('M0 112Q106 90 225 110Q336 79 474 101V166H0Z','#386c61')
    for(let j=0;j<3;j++){
      const x=83+154*j,i=colours[j],s=Math.sin(t*1.8+j*1.8)
      oval(x,146,63,10,'#18494578')
      at(x,54+s*1.8,.46,()=>bird(i,t+j*.65,'win',1))
      at(x,110,1,()=>{
        for(const k of [-1,1])at(0,0,1,()=>{
          g.scale(k,1)
          path('M14 23Q26 -18 60 -17Q60 20 14 23Z',grad(-16,32,'#cef36b','#92ce63','#2b9455'),'#145941',2)
          path('M19 19Q37 3 50 -8',null,'#22724d',2)
          path('M16 20Q45 -3 66 14Q52 39 19 27Z','#85bb5c','#145941',2)
          line(21,23,53,16,'#377548',1.8)
        })
        g.rotate(.05*s)
        bloom(i,t+2*j)
      })
    }
    for(let j=0;j<18;j++){
      const x=j*78%490,y=143+15*Math.sin(j*115),r=j%3
      if(j%2)spark(x,Math.min(y,152),.42+.15*Math.cos(j+t*3),ivory)
      else oval(x,Math.min(y,158),3+r,2+r,'#ffe195')
    }
  }
  function rainbowSky(t=0,mask=127,perfect=false){
    // Colours only fill the arch when their matching trophies have been earned.
    rect(0,0,480,230,0,grad(0,230,'#184585','#55b5df','#ceefe7','#ffe3af'))
    for(let j=0;j<7;j++){
      const r=219-j*10
      g.beginPath();g.arc(240,242,r,Math.PI,2*Math.PI);g.strokeStyle=mask&(1<<j)?shades(j)[2]:'#ffffff59';g.lineWidth=10.2;g.stroke()
    }
    for(let j=0;j<8;j++)cloud(12+68*j+Math.sin(t*.6+j)*8,201+16*Math.sin(j*2.35),1.92,'#fff5e1')
    for(let j=0;j<7;j++){
      const a=(j-3)*.415,x=240+188*Math.sin(a),y=240-182*Math.cos(a)
      if((mask&(1<<j))===0){at(x,y,.86,()=>feather(j,false));continue}
      halo(x,y,44,'#fffbdb92')
      at(x,y+2.5*Math.sin(t*2+j),.324,()=>bird(j,t,'win'))
    }
    if(mask===127){
      halo(240,158,86,'#fff5acd0')
      at(240,157+Math.sin(t*2.1)*3,.81,()=>cup(7,true,perfect,t))
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4
        spark(240+70*Math.sin(a),158+58*Math.cos(a),.6+.27*Math.sin(t*3+j*5),ivory)
      }
    }
    for(let j=0;j<6;j++)spark(40+j*81,14+14*Math.cos(j),.36+.19*Math.sin(t*3+j),ivory)
  }
  return Object.freeze({bird,shades,sign,spark,feather,cup,trophyScene,shelf,scene,header,training,bloom,posy,nest,visitor,rainbowSky,cloud,fruit,kite,lantern})
})()
})();
;
// A drawing and its screen-reader description come from the same operands.
// Keep this pure so it can also be checked without the page or a pupil profile.
window.PhoenixPictures=(()=>{
  'use strict'
  const ink='#173654',paper='#fffdf4',teal='#0a7569',orange='#a3441c',berry='#9d2351',blue='#174d94',dusk='#5a3b85',lime='#bbe979',sun='#ffce56'
  const names=['A','B','C']
  function draw(q,zh=false,help=false){
    const [kind,a,b,c,d,e,f,s,u,v]=q.model,t=(en,hk)=>zh?hk:en
    const fmt=(n,unit)=>PhoenixMath.format(n,unit,zh)
    const nodes=[],ticks=[],palette=['#ffe1b3','#cff2eb','#dfe9ff','#f7dfef','#ffefa6']
    let h=108,alt='',background='#fffdf5',question=q.code
    const add=(tag,attributes,txt)=>{nodes.push([tag,attributes,txt]);return attributes}
    const edges=(fill,stroke='none',w=2)=>({fill,stroke,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'})
    function box(x,y,width,height,fill=paper,stroke=ink,r=6,w=2){
      return add('rect',{x,y,width,height,rx:r,...edges(fill,stroke,w)})
    }
    function dot(cx,cy,r,fill=paper,stroke=ink,w=2){
      return add('circle',{cx,cy,r,...edges(fill,stroke,w)})
    }
    function path(d,fill='none',stroke=ink,w=2){
      return add('path',{d,...edges(fill,stroke,w)})
    }
    function bar(x1,y1,x2,y2,stroke=ink,w=2,dash=''){
      return add('line',{x1,y1,x2,y2,...edges('none',stroke,w),...(dash?{'stroke-dasharray':dash}:{})})
    }
    function label(x,y,txt,size=19,fill=ink,weight=750,anchor='middle'){
      return add('text',{x,y:y+size*.34,'font-size':size,'font-weight':weight,'text-anchor':anchor,fill},String(txt))
    }
    function mark(shape,name){shape['data-key']=name;return shape}
    function tick(x,y,name,r=12){ticks.push({x,y,name,r})}
    function tag(x,y,txt,width=72,fill='#dceff7',edge=ink,size=20){
      box(x-width/2,y-16,width,32,fill,edge,8,1.8)
      label(x,y,txt,size,edge)
    }
    function point(x,y,k,n=0){
      return [x+k*Math.sin(n*Math.PI/180),y-k*Math.cos(n*Math.PI/180)]
    }
    function starAt(x,y,r,fill=sun,edge=ink){
      const points=Array.from({length:10},(_,i)=>point(x,y,i%2?r*.48:r,i*36))
      return path('M'+points.join('L')+'Z',fill,edge,1.8)
    }
    function arrow(x1,y1,x2,y2,col=ink,w=2.4){
      bar(x1,y1,x2,y2,col,w)
      const angle=Math.atan2(y2-y1,x2-x1)
      const back=k=>[x2-8*Math.cos(angle+k),y2-8*Math.sin(angle+k)]
      path('M'+back(-.56)+'L'+[x2,y2]+'L'+back(.56),'none',col,w)
    }
    function stripes(x,y,width,height,fill='#eafffe',stroke=teal,gap=10,thick=3){
      box(x,y,width,height,fill,stroke,0,1.7)
      for(let i=gap*.6;i<width+height-1;i+=gap){
        const x1=x+Math.max(0,i-height),x2=x+Math.min(i,width)
        bar(x1,y+Math.min(i,height),x2,y+Math.max(0,i-width),stroke,thick)
      }
    }
    function strip(x,y,width,height,total,on,style=0){
      const part=width/total
      for(let j=0;j<total;j++){
        const x1=x+j*part
        if(j<on&&style===0)stripes(x1,y,part,height)
        else if(j<on&&style===2)stripes(x1,y,part,height,'#ffebc4','#af491a',10,2.2)
        else box(x1,y,part,height,j<on?'#96dad0':paper,ink,0,1.5)
        mark(box(x1,y,part,height,'none',ink,0,1.8),j<on?'shaded':'clear')
      }
    }
    const sentence=list=>list.join(zh?'，':', ')+(zh?'。':'.')
    const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
    const each=(n,fn)=>{for(let k=0;k<n;k++)fn(k)}
    const xs=(n,gap=40,mid=200)=>i=>mid+(i-(n-1)/2)*gap
    function putClock(cx,cy,r,n){
      dot(cx,cy,r+5,'#f5be4f','#995024',2.8)
      dot(cx,cy,r,paper,ink,2.4)
      each(60,k=>{
        const [x,y]=point(cx,cy,r-3,k*6)
        const [u,v]=point(cx,cy,r-(k%5?7:11),k*6)
        mark(bar(x,y,u,v,k%5?'#4a6981':ink,k%5?1.45:2.8),'clock-tick')
        if(k%5===0){
          const [tx,ty]=point(cx,cy,r-23,k*6)
          label(tx,ty,k===0?12:k/5,18)
        }
      })
      const hour=point(cx,cy,r*.45,n/2),minute=point(cx,cy,r*.617,(n%60)*6)
      const tip=point(cx,cy,r*.911,n%60*6)
      bar(cx,cy,...hour,paper,15)
      mark(bar(cx,cy,...hour,ink,11.5),'short-hand')
      dot(...hour,6.5,ink,ink,.5)
      bar(cx,cy,...minute,paper,6.9)
      mark(bar(cx,cy,...minute,berry,3.9),'long-hand')
      mark(dot(...tip,3.45,berry,berry,.4),'minute-tip')
      dot(cx,cy,6,sun,ink,2.2)
    }
    if(kind==='join'&&q.visible){
      h=116
      const x=xs(a+b,Math.min(42,350/(a+b)))
      const joinAt=x(a-.5)
      bar(9,26,joinAt-11,26,ink)
      bar(joinAt+11,26,391,26,ink)
      each(a+b,j=>{
        const px=x(j)+(j<a?-7:7),y=53
        bar(px,26,px,83,orange,3)
        const fill=j<a?'#fc5c56':'#ffd15d',edge=j<a?'#8f1b37':'#915421'
        mark(add('ellipse',{cx:px,cy:y,rx:14.4,ry:19,...edges(fill,edge,2)}),j<a?'red':'gold')
        add('ellipse',{cx:px,cy:y,rx:7.2,ry:18,...edges('none',edge,1.5)})
        box(px-7,30,14,6,sun,orange,1,1.2)
        box(px-7,70,14,6,sun,orange,1,1.2)
        bar(px,81,px,89,'#b83c24',5)
        tick(px,y,'lantern')
      })
      label(joinAt,53,'+',26)
      alt=t(`One string with ${a} red lanterns. Another with ${b} gold lanterns.`,`一串有 ${a} 盞紅燈籠，另一串有 ${b} 盞金燈籠。`)
    }else if(kind==='coins'){
      const money=q.model.slice(1)
      money.forEach((amount,k)=>{
        const x=xs(money.length,94)(k)
        const edge=amount===50?'#295b4a':amount===20?'#244987':amount===10?'#513e80':'#4c5062'
        if(amount>=10){
          mark(box(x-43,26,86,56,amount===50?'#b5e7c2':amount===20?'#b6ddfc':'#e1d1fc',edge,5,2.5),'note')
          box(x-37,32,74,44,paper,edge,4,1.4)
          for(let side of [-1,1])bar(x+side*31,38,x+side*31,70,edge,1.7,'2 3')
        }else{
          const r=amount===1?26:amount===2?31:36
          mark(dot(x,54,r,amount===5?'#b8c9d5':'#e3edf0',edge,2.4),'coin')
          dot(x,54,r-5,'#fcfaff',edge,1.6)
          each(12,j=>{const a=point(x,54,r-1.5,j*30),b=point(x,54,r-4,j*30);bar(...a,...b,edge,1.4)})
        }
        label(x,54,'$'+amount,24,edge,850)
      })
      alt=t('Money. ','錢幣面值。')+sentence(money.map(n=>fmt(n,'dollars')))
    }else if(kind==='clock'){
      h=225
      const hour=Math.floor(a/60)%12||12,m=a%60,xx=200
      putClock(xx,112,99,a)
      const short=m===0?t(`Short hand on ${hour}.`,`短針指着 ${hour}。`):t(`Short hand between ${hour} and ${hour%12+1}.`,`短針在 ${hour} 和 ${hour%12+1} 之間。`)
      const long=m%5===0?t(` Long hand pointing at ${m/5||12}.`,`長針指着 ${m/5||12}。`):t(` Long hand ${m%5} small tick${m%5===1?'':'s'} after ${Math.floor(m/5)||12}.`,`長針由 ${Math.floor(m/5)||12} 起順時針數 ${m%5} 小格。`)
      alt=short+long
      bar(17,100,71,100,ink,8)
      bar(317,100,385,100,berry,4)
      label(45,129,t('Hour','短針'),18)
      label(350,129,t('Minute','長針'),18,berry)
      if(help){
        const hand=point(xx,112,107,m*6)
        dot(...hand,4.8,berry,ink,1)
      }
    }else if(kind==='calendar'){
      h=190
      box(13,5,374,180,'#f3fcfa',ink,11)
      box(13,5,374,33,'#0f706b',ink,7)
      label(200,22,t('June','六月'),21,'#fff')
      const day=(n)=>[41+(n-1)%7*53,54+Math.floor((n-1)/7)*29]
      each(30,j=>{
        const n=j+1,[x,y]=day(n)
        if(n===a)box(x-22,y-12,44,25,sun,orange,6)
        else if(help&&n===a+Math.sign(b))box(x-22,y-12,44,25,'#cbefe0',teal,6)
        mark(label(x,y,n,19,ink,650),'date')
      })
      alt=t(`June calendar with days 1 to 30. Day ${a} is circled.`,`六月月曆由 1 日至 30 日，圈着 ${a} 日。`)
    }else if(kind==='ruler'){
      h=131
      const x=n=>26+n*29
      box(9,63,382,60,'#ffe2a2','#85411f',5,2.5)
      each(13,j=>{
        mark(bar(x(j),64,x(j),84,'#623629',2.3),'cm-mark')
        if(j<12)bar(x(j+.5),64,x(j+.5),72,'#8d5631',1.5)
        label(x(j),101,j,18)
      })
      mark(box(x(a),24,b*29,20,'#92c958','#285c3e',3,2),'stem')
      bar(x(a)+4,31,x(a+b)-4,31,'#d6ff9e',3)
      for(let j=a+.75;j<a+b-.3;j+=1.55)bar(x(j),23,x(j),45,'#275739',3)
      for(let j of [a,a+b])bar(x(j),15,x(j),66,berry,2.2,'4 4')
      const cx=[354,48,200].find(v=>Math.abs(x(a)-v)>25&&Math.abs(x(a+b)-v)>25)
      mark(label(cx,11,'cm',17),'ruler-unit')
      if(help)each(b,j=>tick(x(a+j+.5),53,'space',9))
      alt=t(`Ruler from 0 to 12 cm. Left end at ${a} cm, right end at ${a+b} cm.`,`直尺刻度由 0 至 12 厘米。左端在 ${a} 厘米，右端在 ${a+b} 厘米。`)
    }else if(kind==='stems'){
      const x=48,k=239/a
      bar(x,10,x,98,teal,2,'4 5')
      ;[a,b].forEach((value,j)=>{
        const y=27+j*52,end=x+value*k
        label(25,y,names[j],22)
        mark(box(x,y-12,value*k,24,j?'#9cdedd':'#bde36d','#256743',5),'stem')
        bar(x+5,y-5,end-5,y-5,'#ffffff',3)
        for(let d=2;d<value;d+=2)bar(x+d*k,y-12,x+d*k,y+12,'#366959',2)
        label(end+13,y,value+' cm',20,ink,770,'start')
      })
      if(help)bar(x+k*b,8,x+k*b,94,berry,2,'3 4')
      alt=t(`Two stems aligned at the left. A measures ${a} cm. B measures ${b} cm.`,`兩枝竹莖左端對齊。A 長 ${a} 厘米，B 長 ${b} 厘米。`)
    }else if(kind==='tiles'){
      const w=Math.min(58,357/a)
      each(a,j=>{
        const x=xs(a,w)(j),y=h/2
        mark(box(x-w/2,y-w/2,w,w,j%2?'#a4edce':'#c9f2d9',teal,3,2),'tile')
        path(`M${x-8} ${y+8}q-4 -18 17 -17q2 19 -17 17`,lime,teal,1.7)
        bar(x-9,y+9,x+1,y-1,teal,1.7)
        tick(x,y,'tile')
      })
      alt=t('Path. ','小路。')+sentence(Array(a).fill(t('tile','磚')))

    }else if(kind==='shells'){
      h=8+a*54
      const w=Math.min(44,343/b)
      each(a,j=>{
        const y=31+j*54
        box(184-b*w/2,y-22,b*w+32,47,'#cdebf7','#175880',14,2.4)
        bar(201-b*w/2,y+17,199+b*w/2,y+17,'#81c6df')
        each(b,k=>{
          const x=xs(b,w)(k),edge='#974343'
          mark(path(`M${x-4} ${y+12}l-11 -12q-3 -7 3 -9q1 -5 6 -4q6 -7 12 0q5 -1 6 4q6 2 3 9l-11 12Z`,j%2?'#ffdfa5':'#ffc2ab',edge,1.9),'shell')
          for(let i=-1;i<=1;i++)bar(x+i*2,y+9,x+i*9,y-8,edge,1.4)
          box(x-5,y+9,10,4,'#f28570',edge,1,1.2)
          tick(x,y,'shell')
        })
      })
      alt=sentence(seq(a,i=>t(`Tray ${i+1} with ${b} shells`,`第 ${i+1} 盤有 ${b} 個貝殼`)))
    }else if(kind==='seats'){
      const cols=a>8?Math.ceil(a/2):a,rows=Math.ceil(a/cols),w=Math.min(48,328/cols)
      h=60+rows*47
      const yEnd=h-15
      path(`M48 12H337Q378 13 394 ${h/2}Q378 ${h-13} 337 ${yEnd}H48Q5 ${h-13} 5 ${h/2}Q5 12 48 12Z`,'#7eceda','#155987',2.7)
      box(28,23,339,h-50,'#e7fbff','#155987',16,2)
      each(a,j=>{
        const y=50+47*Math.floor(j/cols),x=xs(cols,w,197)(j%cols)
        mark(box(x-17,y-18,34,36,j<b?'#ffd389':paper,j<b?'#844522':blue,6),j<b?'occupied':'empty')
        if(j<b){
          dot(x,y-6,7,'#683e2e','#532930',1.5)
          path(`M${x-11} ${y+11}a11 10 0 0 1 22 0Z`,'#a44832','#673232',1.5)
        }else{
          bar(x-10,y+9,x+10,y+9,blue,2.5)
          tick(x,y,'seat',11)
        }
      })
      alt=t(`Boat with ${a} seats. The first ${b} seats are filled.`,`船上共有 ${a} 個座位，首 ${b} 個座位已有人坐。`)
    }else if(kind==='groups'&&q.visible){
      const cols=a>4?Math.ceil(a/2):a
      const w=Math.min(112,388/cols)
      h=12+Math.ceil(a/cols)*83
      each(a,j=>{
        const row=Math.floor(j/cols)
        const x=xs(row?a-cols:cols,w)(j%cols),y=63+row*83
        const size=Math.min(15,(w-13)/4,43/Math.ceil(b/3))
        mark(path(`M${x-w*.43} ${y-5}h${w*.86}l-11 16h-${w*.86-22}Z`,j%2?'#ff9875':'#ffd575','#834024',2.1),'boat')
        bar(x-w*.34,y+16,x+w*.34,y+16,'#73c7df',3)
        each(b,k=>{
          const xpos=xs(3,size+1.5,x)(k%3),ypos=y-size/2-6-Math.floor(k/3)*(size+1.5)
          const r=size/2
          mark(box(xpos-r,ypos-r,size,size,'#93dce8','#1d527d',1,1.45),'crate')
          bar(xpos-r+2.5,ypos-r+2.5,xpos+r-2.5,ypos+r-2.5,'#1d527d',1.2)
        })
        tick(x,y-15,'boat',13)
      })
      alt=sentence(seq(a,i=>t(`Boat ${i+1} with ${b} crates`,`第 ${i+1} 艘船有 ${b} 箱貨物`)))
    }else if(kind==='sky'||kind==='pictogram'){
      const values=[a,b,c],targets=q.model.slice(4)
      h=166;background='#243355'
      values.forEach((n,i)=>{
        const y=30+i*53,focus=help&&targets.includes(i)
        box(7,y-22,386,44,focus?'#344c77':'#182a49',focus?'#ffed95':'#4d6a8c',9,1.5)
        box(15,y-16,31,32,focus?'#ffed95':'#d8f0ff','none',5,0)
        label(30,y,names[i],22,ink)
        each(n,j=>{
          const x=70+j*37.6
          mark(starAt(x,y,17,sun,'#fff0a6'),'star-'+names[i])
          tick(x,y,'star-'+names[i])
        })
      })
      alt=sentence(values.map((n,i)=>names[i]+' '+Array(n).fill(t('star','星')).join(' ')))
    }else if(kind==='order'||kind==='sequence'){
      const order=kind==='order',m=order?8:5,w=order?48:77
      h=order?110:109
      const values=seq(m,j=>order?j===a-1?t('star','星星'):t('plain','沒有星星'):j===c?'□':a+j*b)
      each(m,j=>{
        const x=xs(m,w)(j),y=order?42:47
        const r=order?21:35
        path(`M${x} ${y+22}q-9 10 -1 21q6 8 1 15`,'none','#87525b',2)
        path(`M${x-6} ${y+39}l12 8v-8l-12 8Z`,'#e494bf','#84345e',1.4)
        const blank=!order&&j===c
        mark(path(`M${x-r} ${y-5}L${x} ${y-31}L${x+r} ${y-5}L${x} ${y+27}Z`,blank?'#fff8d0':palette[j%5],blank?berry:dusk,2.3),'kite')
        if(order){
          if(j===a-1)mark(starAt(x,y-5,13.5,'#e44248','#812035'),'target')
          if(help)label(x,94,b?8-j:j+1,16,ink)
        }else{
          label(x,y-4,values[j],blank?26:String(values[j]).length>3?18:21,blank?berry:ink)
        }
      })
      alt=t('Kites from left to right. ','風箏由左至右排列。')+sentence(values)
    }else if(kind==='shapes'){
      // A reproducible rotation and interleave. The number of target decorations is exact.
      const x=xs(b,Math.min(48,368/b))
      const shapes=seq(b,j=>((j+d)%b*a)%b<a?c:(c+1+(j+d)%2)%3)
      bar(10,52,390,52,dusk,2.5)
      const type=[t('triangle','三角形'),t('circle','圓形'),t('square','正方形')]
      shapes.forEach((k,j)=>{
        const px=x(j),y=h/2
        let shape
        if(k===0)shape=path(`M${px} ${y-18}l16 30h-32Z`,sun,ink,2.3)
        if(k===1)shape=dot(px,y,15,'#ff9588',ink,2.3)
        if(k===2)shape=box(px-13,y-13,26,26,'#82d2f4',ink,0,2.3)
        if(k!==1)shape.transform=`rotate(${((j+d)%4)*90} ${px} ${y})`
        mark(shape,'shape-'+k)
        if(k===c)tick(px,y,'shape')
      })
      alt=t('Kite tail from left to right. ','風箏尾由左至右。')+sentence(shapes.map(i=>type[i]))
    }else if(kind==='stripe'){
      strip(20,25,360,58,b,a)
      each(c?b:a,j=>tick(20+(j+.5)*360/b,54,'section'))
      alt=t('Equal parts from left to right. ','各等份由左至右。')+sentence(seq(b,i=>i<a?t('striped','有斜紋'):t('plain','沒有斜紋')))
    }else if(kind==='equiv'){
      h=138
      const x0=165,w=217
      label(34,32,a,25);bar(13,51,55,51,ink,2.5);label(34,72,b,24)
      label(78,51,'=',26)
      label(122,32,'□',26,berry);bar(99,51,145,51,ink,2.5);label(122,72,b*c,24)
      strip(x0,18,w,44,b,a)
      box(x0,81,w,29,paper,dusk,0,2)
      if(help){
        each(b,j=>{
          for(let z=1;z<c;z++){
            const x=x0+(j+z/c)*w/b
            bar(x,82,x,109,'#6a7a93',1.25)
          }
        })
      }
      each(b-1,j=>{
        const x=x0+(j+1)*w/b
        bar(x,63,x,110,ink,1.8,'4 3')
      })
      label(79,116,t('Same share','份量相同'),18,teal)
      alt=t(`${a} over ${b} equals a missing number over ${b*c}.`,`${b} 分之 ${a} 等於 ${b*c} 分之空格。`)

    }else if(['rect','gate','border','tri','parallel','trapezium','rectSide'].includes(kind)){
      h=188
      const trap=kind==='trapezium',par=kind==='parallel',tri=kind==='tri',side=kind==='rectSide'
      const base=trap||side?b:a,top=trap?a:tri?0:base,height=trap?c:side?a/b:b
      const shear=par?height*.42:0,k=Math.min(280/(base+shear),117/height)
      const x=183-(base+shear)*k/2,y=93+height*k/2
      const right=x+base*k,up=y-height*k,start=x+shear+(base-top)*k/2,end=start+top*k
      const rim=kind==='border'||kind==='gate',edge=rim?'#83502b':teal
      mark(path(`M${x} ${y}L${right} ${y}L${end} ${up}L${start} ${up}Z`,rim?'#ceecb8':'#bcf1dc',edge,rim?4:2.8),'plot')
      if(kind==='rect'&&help){
        for(let j=1;j<height;j++)bar(x,y-j*k,right,y-j*k,teal,1.2)
        for(let j=1;j<base;j++)bar(x+j*k,y,right-(base-j)*k,up,teal,1.2)
      }
      if(tri||par||trap){
        const xh=tri?start:par?start:(start+end)/2
        if(help&&tri){
          bar(x,up,right,up,teal,1.9,'4 4')
          for(let dx of [x,right])bar(dx,y,dx,up,teal,1.9,'4 4')
        }
        if(help&&par){
          bar(right,up,right,y,teal,1.9,'4 4')
          bar(x,up,start,up,teal,1.9,'4 4')
          bar(x,up,x,y,teal,1.9,'4 4')
        }
        if(help&&trap){
          bar(start,up,end,up,orange,4)
          bar(x,y,right,y,orange,4)
        }
        mark(bar(xh,up,xh,y,berry,2.4,'5 4'),'height')
        mark(path(`M${xh+12} ${y}v-12h-12`,'none',berry,2),'right-angle')
        const mid=(up+y)/2
        box(xh+7,mid-14,64,27,'#fffdf3ed','none',5)
        label(xh+39,mid,height+' m',19,berry)
        label((x+right)/2,y+18,base+' m',20)
        if(trap)label((start+end)/2,up-17,top+' m',20)
        alt=trap?t(`Trapezium with parallel sides ${top} m and ${base} m. Perpendicular height ${height} m.`,`梯形，上底 ${top} 米，下底 ${base} 米，高 ${height} 米。`):
          t(`${tri?'Triangle':'Parallelogram'} with base ${base} m. Perpendicular height ${height} m.`,`${tri?'三角形':'平行四邊形'}，底 ${base} 米，垂直高度 ${height} 米。`)
      }else{
        label(183,up-17,base+' m',20)
        label(right+12,(up+y)/2,side?'? m':height+' m',20,side?berry:ink,750,'start')
        if(side)label(183,93,a+' m²',20)
        if(rim)for(let dx of [x,right])for(let dy of [up,y])dot(dx,dy,4.3,sun,edge,1.7)
        if(kind==='gate'){
          const half=c*k/2
          bar(183-half,y,183+half,y,paper,6)
          for(let dx of [183-half,183+half])bar(dx,y-7,dx,y+5,berry,3)
          bar(183-half,y+7,183+half,y+7,berry,1.5,'3 3')
          label(183,y+22,t(`Gate · ${c} m`,`出入口 ${c} 米`),18,berry)
        }
        alt=side?t(`Rectangle. Area ${a} square metres, length ${b} m. Width unknown.`,`長方形面積 ${a} 平方米，長 ${b} 米，闊未知。`):
          t(`Rectangle with sides ${a} m and ${b} m.`,`長方形，長 ${a} 米，闊 ${b} 米。`)
        if(kind==='gate')alt+=t(` One ${c} m opening at the bottom.`,`下方有一個 ${c} 米闊的出入口。`)
      }
    }else if(['cuboid','tank','tankLeft'].includes(kind)){
      h=196
      const tank=kind!=='cuboid',wet=kind==='tankLeft'
      const x=71,w=143,y=64,ht=91,dx=76,dy=-44,Y=y+ht
      const edge=tank?'#20577b':'#814729',p=tank?'#f1fbff':'#ffebc3'
      const quad=(v,fill,rim=edge)=>path(`M${x} ${v}l${dx} ${dy}h${w}l-${dx} ${-dy}Z`,fill,rim,2.2)
      box(x,y,w,ht,p,edge,0)
      path(`M${x+w} ${y}l${dx} ${dy}v${ht}l-${dx} ${-dy}Z`,tank?'#cde9f1':'#e6b97c',edge,2)
      if(wet){
        const level=ht*d/c
        box(x,Y-level,w,level,'#8ed5fc',edge,0,1.8)
        path(`M${x+w} ${Y-level}l${dx} ${dy}v${level}l-${dx} ${-dy}Z`,'#5bb7e2',edge,1.6)
        mark(quad(Y-level,'#bdedfb','#207099'),'water')
        for(let k=0;k<5;k++)bar(x+8+k*28,Y-8,x+18+k*28,Y-8,'#fff',1.7)
        for(let k of [Y-level,Y])bar(x-14,k,x-3,k,blue,1.7)
        bar(x-9,Y-level,x-9,Y,blue,2.3)
        label(56,Y-level/2,d+' cm',17,blue,750,'end')
        if(help){
          bar(x-9,y,x-9,Y-level,berry,2.3,'3 3')
          bar(x-14,y,x-3,y,berry,1.7)
          label(43,y+(ht-level)/2,'?',18,berry)
        }
      }
      bar(x+dx,y+dy,x+dx,Y+dy,edge,1.4,'4 4')
      bar(x,Y,x+dx,Y+dy,edge,1.4,'4 4')
      bar(x+dx,Y+dy,x+w+dx,Y+dy,edge,1.4,'4 4')
      mark(quad(y,tank?'#e6f4fb88':'#ffe1a3'),'top')
      bar(x+w+dx+12,y+dy,x+w+dx+12,Y+dy,edge,1.8)
      for(let ty of [y+dy,Y+dy])bar(x+w+dx+6,ty,x+w+dx+18,ty,edge,1.8)
      label(345,y+dy+ht/2,c+' cm',19)
      label(x+w/2,Y+18,a+' cm',19)
      label(x+w+dx/2+18,Y+dy/2+15,b+' cm',19).transform=`rotate(-30 ${x+w+dx/2+18} ${Y+dy/2+15})`
      alt=t(`Rectangular base ${a} cm by ${b} cm. Height ${c} cm.`,`長方形底面長 ${a} 厘米，闊 ${b} 厘米。高 ${c} 厘米。`)
      if(wet)alt+=t(` Water depth ${d} cm.`,`水深 ${d} 厘米。`)
    }else if(kind==='circle'){
      h=174
      dot(137,87,72,b?'#c2edcc':'#f1fff2',teal,b?2.7:5.8)
      if(help)bar(65,87,209,87,berry,2.5,'4 5')
      mark(bar(c?65:137,87,209,87,berry,3),c?'diameter':'radius')
      dot(137,87,4.4,ink,ink)
      dot(209,87,3.5,berry,berry)
      if(c)dot(65,87,3.5,berry,berry)
      label(c?137:171,67,(c?a*2:a)+' cm',18,berry)
      label(306,60,c?t('Diameter','直徑'):t('Radius','半徑'),21)
      tag(306,106,'π = 3.14',121,'#fff0bd','#87441f')
      alt=c?t(`Circle of diameter ${a*2} cm.`,`圓形的直徑是 ${a*2} 厘米。`):t(`Circle of radius ${a} cm.`,`圓形的半徑是 ${a} 厘米。`)
    }else if(kind==='balance'){
      h=138
      const l=a+'x + '+b,r=c+'x + '+d
      path('M177 127L200 76L223 127Z',sun,orange,2.5)
      bar(45,77,355,77,ink,5)
      for(let x of [95,305]){
        bar(x,52,x,76,ink,3)
        box(x-80,15,160,49,x<200?'#e1e8ff':'#f8e4f2',ink,8,2.4)
        label(x,40,x<200?l:r,24,x<200?blue:dusk)
      }
      label(200,40,'=',26,ink)
      dot(200,77,6,sun,ink,2)
      if(help)for(let x of [95,305])tag(x,108,'− '+c+'x',88,'#fff7e4',berry)
      alt=t(`Balanced. ${l} equals ${r}.`,`天平平衡。${l} 等於 ${r}。`)
    }else if(kind==='undo'){
      h=128
      for(let j=0;j<3;j++){
        const x=48+j*152
        tag(x,44,['x','?',a][j],65,j===1?'#ffeabc':'#ddf1e7',ink,24)
        if(j!==2){
          arrow(x+40,44,x+112,44)
          label(x+77,19,j===0?'÷ '+c:'− '+b,20)
          if(help){
            arrow(x+112,85,x+40,85,berry)
            label(x+77,105,j===0?'× '+c:'+ '+b,20,berry)
          }
        }
      }
      alt=t(`x divided by ${c}, then subtract ${b}, gives ${a}.`,`x 除以 ${c}，再減去 ${b}，得 ${a}。`)

    }else if(kind==='bars'||kind==='duo'){
      const duo=kind==='duo'
      h=duo?250:194
      const cell=duo?55:47,x=43,ys=duo?42:11,end=ys+cell*3
      const values=[b,c,d],extra=[e,f,s],scale=33
      const names=[t('Hill','山頂'),t('Pier','碼頭')]
      if(duo){
        box(52,10,36,16,'#2b6ab7','#17447d',1)
        label(99,18,names[0],18,ink,750,'start')
        stripes(232,10,36,16,'#ffebc4','#af491a',9,2.1)
        label(282,18,names[1],18,ink,750,'start')
      }
      for(let k=0;k<=10;k++){
        const xx=x+k*scale
        bar(xx,ys,xx,end+5,k===0?ink:k%2===0?'#7589a1':'#8d9bb3',k%2?1.2:1.6,k%2?'4 3':'')
        if(k%2===0||a<10)mark(label(xx,end+22,a*k,17),'scale')
      }
      bar(x,ys,x,end,ink,2.4)
      bar(x,end,x+scale*10,end,ink,2.4)
      values.forEach((value,k)=>{
        const y=ys+(k+.5)*cell
        const width=value/a*scale
        label(22,y,'ABC'[k],21)
        if(duo){
          mark(box(x,y-20,width,17,'#2b6ab7','#164376',1),'hill-'+k)
          stripes(x,y+3,extra[k]/a*scale,17,'#ffebc4','#a2451c',11,2.5)
          mark(box(x,y+3,extra[k]/a*scale,17,'none','#7a3116',1,1.4),'pier-'+k)
        }else mark(box(x,y-13,width,26,['#338ac6','#188778','#6854b6'][k],ink,2),'team-'+k)
        if(help){
          // The read-along follows the single bar named by this question.
          // Where both sites are plotted, their counts within a team are distinct.
          const read=duo?question==='I-duoRead'&&u===k:question==='I-read'&&e===k
          if(read){
            const pier=duo&&value!==q.answer,cy=duo?y+(pier?11.5:-11.5):y
            const length=(pier?extra[k]:value)/a
            const height=duo?21:31
            const rim=mark(box(x-2,cy-height/2,length*scale+4,height,'none',berry,2,2.7),'focus-bar')
            rim['data-index']=k
            rim['data-band']=pier?'pier':duo?'hill':'team'
            for(let l=0;l<length;l++)tick(x+(l+.5)*scale,cy,'interval',duo?9.2:11)
          }
          for(let j=1;j<value/a;j++){
            const z=x+j*scale
            bar(z,y-(duo?18:12),z,y+(duo?-5:12),'#fff',1.6,'3 4')
          }
          if(duo)for(let j=1;j<extra[k]/a;j++){
            const z=x+j*scale
            bar(z,y+4,z,y+18,ink,1.5)
          }
        }
      })
      alt=t(`One interval is ${a}. `,`每小格表示 ${a}。`)+sentence(values.map((value,i)=>{
        const label='ABC'[i]
        return duo?t(`${label}, hill ${value}, pier ${extra[i]}`,`${label} 組山頂 ${value}，碼頭 ${extra[i]}`):label+' '+value
      }))
    }else if(kind==='line'){
      h=238
      const values=[b,c,d],x=j=>89+j*130,y=n=>202-n*18
      for(let k=0;k<=10;k++){
        bar(43,y(k),383,y(k),k?'#8597ae':ink,k%2?1.2:1.8,k%2?'5 3':'')
        if(k%2===0)mark(label(32,y(k),k*a,17,ink,650,'end'),'scale')
      }
      bar(43,y(10),43,y(0),ink,2)
      values.forEach((value,i)=>{
        if(i)bar(x(i-1),y(values[i-1]/a),x(i),y(value/a),dusk,4.3)
        bar(x(i),y(0),x(i),y(value/a),dusk,1.8,'4 5')
        label(x(i),220,t('Night '+(i+1),'第 '+(i+1)+' 晚'),18)
        if(help)bar(43,y(value/a),x(i),y(value/a),berry,2.5,'3 4')
      })
      values.forEach((value,i)=>mark(dot(x(i),y(value/a),6.2,sun,ink,2.6),'night-'+i))
      alt=t(`Meteors per night. One interval is ${a}. `,`每晚的流星數目。每格表示 ${a}。`)+sentence(values.map((n,i)=>t(`Night ${i+1} had ${n}`,`第 ${i+1} 晚有 ${n} 顆`)))
    }else if(kind==='missingData'){
      h=149
      tag(200,25,t('Average · '+a,'平均數 · '+a),188,'#e1eaff',blue)
      each(3,j=>{
        const x=76+124*j
        box(x-54,55,108,79,j===2?'#ffe8d8':'#d8f2f1',j===2?berry:teal,9)
        label(x,77,t('Night '+(j+1),'第 '+(j+1)+' 晚'),18)
        label(x,111,[b,c,'?'][j],26,j===2?berry:ink)
      })
      alt=t(`Three nights. Average ${a}. Night 1 had ${b}, night 2 had ${c}, night 3 unknown.`,`三晚平均數是 ${a}。第一晚 ${b}，第二晚 ${c}，第三晚未知。`)
    }else if(kind==='pie'){
      h=192
      const x=98,y=96,r=79
      dot(x,y,r,'#accbe9',ink,2.4)
      const [xe,ye]=point(x,y,r,b*3.6)
      mark(path(`M${x} ${y}L${x} ${y-r}A${r} ${r} 0 0 1 ${xe} ${ye}Z`,sun,ink,2.6),'sector')
      const [xm,ym]=point(x,y,51,b*1.8)
      dot(xm,ym,4,ink,ink)
      bar(xm,ym,194,45,ink,1.8)
      dot(198,45,4,ink,ink)
      label(214,36,t('Before midnight','午夜前'),19,ink,770,'start')
      label(214,63,b+'%',23,orange,820,'start')
      bar(68,135,195,135,ink,1.8)
      for(let x of [68,198])dot(x,135,4,ink,ink)
      label(214,122,t('After midnight','午夜後'),19,ink,770,'start')
      label(214,151,(100-b)+'%',23,blue,820,'start')
      alt=t(`Before midnight ${b}%. After midnight ${100-b}%.`,`午夜前 ${b}%，午夜後 ${100-b}%。`)

    }else if(kind.startsWith('myth/')){
      // Models for the existing dragon questions. No label depends on text parsing.
      const mode=kind.slice(5),early=q.year===1
      const peach='#ffe4b2',foam='#ceeee5',lilac='#ebe2ff'
      const frame=(x,y,w,h,fill,edge=teal)=>box(x,y,w,h,fill,edge,9,1.7)
      const snug=(x,y,n,max=110,shade=ink,pt=20)=>{
        const size=Array.from(String(n)).reduce((k,ch)=>k+(ch.charCodeAt(0)>12000?1.03:ch===' '?.35:.62),0)
        label(x,y,n,Math.min(pt,Math.floor(max/Math.max(1,size))),shade)
      }
      const vr=(x,y,en,tc,unit,fill=foam)=>{
        frame(x-56,y-34,112,68,fill,ink)
        snug(x,y-15,t(en,tc),101,ink,17)
        snug(x,y+12,unit,101,ink,22)
      }
      function cue(x,y,w,n,clr=ink){
        bar(x,y,x+w,y,clr,1.9)
        for(const dx of [x,x+w])bar(dx,y-6,dx,y+6,clr,1.9)
        label(Math.max(25,Math.min(375,x+w/2)),y-16,n,20,clr)
      }
      function token(style,x,y,second=false,used=false){
        const colour=second?'#ffe06b':'#ff8d70',edge=second?'#905017':'#923722'
        if(style==='coin'){
          mark(dot(x,y,12,sun,'#88430d',2),'coin');dot(x,y,8,'#fff1ae','#c57321',1.3)
          bar(x-4,y,x+4,y,orange,2.4);bar(x,y-4,x,y+4,orange,2.4)
        }else if(style==='flag'){
          bar(x-9,y-12,x-9,y+12,ink,2.1)
          mark(path(`M${x-8} ${y-11}h17l-5 7l5 7h-17Z`,second?'#84baf9':'#ff8265',second?blue:berry,1.8),'flag')
          if(second)dot(x-3,y-4,2.2,blue,blue,1)
        }else if(style==='step'){
          mark(path(`M${x-9} ${y+3}q2 -4 -1 -11h11l2 7q10 0 10 9h-21Z`,colour,edge,1.9),'step')
          bar(x-9,y+6,x+11,y+6,ink,1.6)
        }else if(style==='star'){
          mark(starAt(x,y,14,second?paper:sun,second?'#865829':orange),'star')
          if(second)dot(x,y,2.2,teal,teal,1)
        }else if(style==='hook'){
          dot(x,y-9,2.8,'#ffc14d',ink,1.8)
          mark(path(`M${x} ${y-6}v9c0 10 10 10 10 0`,'none',ink,3.1),'hook')
          if(used){
            ovalLamp(x+5,y+4,.69,colour,edge)
            return
          }
        }else ovalLamp(x,y,1,used?'#b0bbcb':colour,used?ink:edge)
        if(used){
          mark(bar(x-11,y-12,x+11,y+12,berry,3),'taken')
          bar(x+11,y-12,x-11,y+12,berry,3)
        }
      }
      function ovalLamp(x,y,k,fill,edge){
        mark(add('ellipse',{cx:x,cy:y,rx:k*12,ry:k*10.5,...edges(fill,edge,1.8)}),'lamp')
        add('ellipse',{cx:x,cy:y,rx:k*5.5,ry:k*10.5,...edges('none',edge,1.4)})
        box(x-5*k,y-12*k,10*k,3.5*k,sun,edge,1,1.2)
        box(x-5*k,y+8.5*k,10*k,3.5*k,sun,edge,1,1.2)
        bar(x,y+12*k,x,y+15*k,edge,2)
      }
      function stripRow(y,full,known,wholeLabel,aLabel,bLabel,knownLast=false){
        const x=25,W=350,first=knownLast?full-known:known,k=W*first/full
        const knownColour=knownLast?orange:teal
        if(wholeLabel!=='')cue(x,y-10,W,wholeLabel)
        for(const [lo,w,r] of [[x,k,false],[x+k,W-k,true]]){
          if(r===knownLast)stripes(lo,y,w,29,knownLast?'#ffefd1':'#d4f4ee',knownColour,10,2)
          else box(lo,y,w,29,lilac,ink,0,1.8)
        }
        label(Math.max(32,x+k/2),y+47,aLabel,21,knownLast?berry:teal)
        label(Math.min(368,x+k+(W-k)/2),y+47,bLabel,21,knownLast?orange:berry)
      }
      if(['gather','loads','path'].includes(mode)){
        const counts=mode==='loads'?[a,b,c]:[a,b]
        h=counts.length*51+6
        const width=290/Math.max(...counts)
        counts.forEach((n,j)=>{
          const y=29+j*51
          tag(36,y,n,54,j===0?peach:j===1?foam:lilac,ink,20)
          if(early){
            frame(73,y-21,315,42,j===0?'#ffeddd':j===1?'#e4f5ed':'#f4edff',j===0?orange:j===1?teal:dusk)
            each(n,k=>{
              const xx=xs(n,32,230)(k)
              token(mode==='path'?'step':'lamp',xx,y,j===1)
              tick(xx,y,'items',12)
            })
          }else{
            const x=78,W=n*width,cm=j===0?orange:j===1?teal:dusk
            box(x,y-13,W,26,j===0?peach:j===1?foam:lilac,cm,4)
            for(let p=10;p<n;p+=10)bar(x+width*p,y-12,x+width*p,y+12,cm,1.8)
          }
        })
        alt=t('Combine the rows. ','合併各行。')+sentence(counts)
      }else if(mode==='flags'){
        h=112
        for(let j of [0,1]){
          const y=29+51*j,n=j?b:a
          if(early){
            const k=Math.min(29,326/b)
            each(n,v=>{
              token('flag',23+v*k,y,!!j)
              if(j&&v>=a)tick(23+v*k,y,'flags',10.5)
            })
            if(j){
              const u=23+(a-.5)*k
              const delta=frame(u,y-20,(b-a)*k,41,'none',berry)
              delta['stroke-dasharray']='4 5'
            }
          }else{
            token('flag',25,y,!!j)
            box(49,y-14,266*n/b,28,j?'#a0d7ff':'#ffc5b2',j?blue:berry,5)
            if(j)bar(49+266*a/b,13,49+266*a/b,98,ink,2.1,'4 4')
          }
          label(371,y,n,20,j?blue:berry)
        }
        alt=t(`${a} red flags. ${b} blue flags. Compare the ends of the two rows.`,`${a} 面紅旗，${b} 面藍旗。比較兩行末端。`)
      }else if(['hooks','need','spend','hang','dark'].includes(mode)){
        const whole=mode==='hang'?a+b:a,used=mode==='hang'?c:b
        if(early){
          h=whole>10?125:79
          const shape={hooks:'hook',need:'star',spend:'coin',hang:'lamp',dark:'lamp'}[mode]
          const track=Math.min(10,whole)
          const cols=xs(track,36)
          for(let j=0;j<whole;j++){
            const x=cols(j%10),y=30+46*Math.floor(j/10)
            const changed=mode==='need'?j>=used:j>=whole-used
            token(shape,x,y,mode==='hang'?j>=a:mode==='need'&&changed,mode!=='need'&&changed)
            if(mode==='need'?changed:!changed)tick(x,y,'left',12)
          }
          label(200,h-15,mode==='need'?t('Count the outlines.','數空心星星。'):mode==='hooks'?t('Count free hooks.','數空着的掛鈎。'):t('Count the ones left.','數一數餘下的。'),17,teal)
        }else if(mode==='hang'){
          h=154
          const left=25,sz=350/(a+b)
          box(left,7,a*sz,29,peach,orange,1);box(left+a*sz,7,b*sz,29,foam,teal,1)
          label(left+a*sz/2,21,a);label(left+(a+b/2)*sz,21,b)
          stripRow(83,a+b,c,a+' + '+b,'?',c,true)
        }else{
          h=111
          stripRow(44,whole,used,whole,used,'?')
        }
        alt=(mode==='need'?t('Stars needed, stars in hand','所需星星和已有星星'):mode==='hooks'?t('All hooks and hooks in use','所有掛鈎和已用掛鈎'):mode==='dark'?t('All lanterns and dark lanterns','所有花燈和未亮起的花燈'):mode==='spend'?t('All coins and coins spent','全部金幣和已用金幣'):t('Lanterns collected and lanterns hung','收集的花燈和已掛的花燈'))+' · '+whole+' / '+used
      }else if(mode==='strings'||mode==='ribbons'){
        const groups=mode==='strings'?a:b,eachCount=mode==='strings'?b:a/b
        const nx=groups<=4?groups:Math.ceil(groups/2)
        const ny=Math.ceil(groups/nx),w=374/nx,style=mode==='strings'
        h=ny*76+34
        each(groups,j=>{
          const mid=xs(nx,w)(j%nx),y=41+Math.floor(j/nx)*76
          frame(mid-w/2+4,y-34,w-8,68,j%2?foam:peach,ink)
          const w2=style&&early?b:Math.ceil(eachCount/2)
          const gap=Math.min(style?20:18,(w-19)/w2)
          if(style)bar(mid-(w-15)/2,y-(early?0:13),mid+(w-15)/2,y-(early?0:13),orange,2)
          if(style&&!early&&eachCount>w2)bar(mid-(w-15)/2,y+13,mid+(w-15)/2,y+13,orange,2)
          each(eachCount,k=>{
            const x=xs(w2,gap,mid)(k%w2),yy=y+(style&&early?0:k<w2?-13:13)
            if(style)mark(dot(x,yy,Math.min(8,.41*gap),j%2?'#48c2be':'#fd9554',ink,1.7),'bead')
            else mark(path(`M${x-6} ${yy-10}h12v20l-6 -6l-6 6Z`,j%2?'#b599e2':'#ff9e6f',ink,1.7),'ribbon')
            if(early)tick(x,yy,'beads',9)
          })
        })
        label(200,h-14,style?(early?b+' + '+b:a+' × '+b)+' = ?':a+' ÷ '+b+' = ?',21)
        alt=style?t(`${a} strings of ${b} beads.`,`${a} 串，每串 ${b} 顆珠子。`):t(`${a} ribbons shared equally into ${b} groups.`,`把 ${a} 條絲帶平均分成 ${b} 組。`)
      }else if(mode==='rafts'||mode==='pack'||mode==='docks'){
        const groups=mode==='docks'?a:Math.floor(a/b)
        const rem=mode==='pack'?a-groups*b:0
        const count=groups+(rem?1:0),short=count<=9,cols=short?count:6
        const gap=Math.min(85,361/cols)
        h=144
        label(200,18,mode==='docks'?t(a+' docks',a+' 個碼頭'):t(a+' lanterns',a+' 盞花燈'),20)
        each(cols,k=>{
          const x=xs(cols,gap)(k)
          if(!short&&k===3){label(x,65,'…',27,ink);return}
          const last=rem&&k===cols-1,v=last?rem:b
          const fill=last?peach:foam,edge=last?orange:teal
          frame(x-gap/2+2,39,gap-5,53,fill,edge)
          if(mode==='rafts'){
            mark(path(`M${x-gap/2+1} 77h${gap-3}l-6 14h-${gap-15}Z`,'#db975d','#874623',1.7),'raft')
          }else if(mode==='docks')bar(x-gap/2+4,78,x+gap/2-6,78,edge,5)
          else{
            box(x-gap/2+4,76,gap-9,11,'#fffdf8',edge,1,1.2)
            box(x-gap/2+4,76,(gap-9)*v/b,11,last?'#fa8d36':'#299e89',edge,1,1.2)
          }
          label(x,58,v,20,edge)
        })
        const caption=mode==='rafts'?t('Count groups of '+b+'.','每 '+b+' 盞一組。'):mode==='docks'?a+' × '+b+' = ?':t('The last box holds '+rem+'.','最後一箱裝有 '+rem+' 盞。')
        label(200,119,caption,19,mode==='pack'?orange:ink)
        alt=mode==='docks'?t(`${a} docks with ${b} hooks at each.`,`${a} 個碼頭，每處 ${b} 個掛鈎。`):t(`${a} lanterns, up to ${b} per group. `,`${a} 盞花燈，每組最多 ${b} 盞。`)+caption
      }else if(['rope','triangle','trapezium','volume'].includes(mode)){
        const shape={rope:'border',triangle:'tri',trapezium:'trapezium',volume:'cuboid'}[mode]
        const view=draw({...q,model:[shape,a,b,c]},zh,true)
        if(mode==='triangle'||mode==='trapezium'){
          const cm=value=>value.replace(/(\d) m\b/g,'$1 cm').replace(/(\d) 米/g,'$1 厘米')
          view.alt=cm(view.alt)
          for(const node of view.nodes){
            if(node[0]==='text')node[2]=cm(node[2])
          }
        }
        return {...view,kind}
      }else if(mode==='journey'){
        const start='9:'+a,arrival='10:'+b,L=c?44:54,E=c?250:346
        const sections=[start,'10:00',arrival]
        if(c)sections.push('?')
        const xx=c?[L,147,E,353]:[L,200,E]
        h=122
        for(let j=0;j<sections.length-1;j++){
          const x=xx[j],x2=xx[j+1],centre=(x+x2)/2,delta=[60-a,b,c][j]
          const col=[teal,blue,orange][j]
          path(`M${x} 67Q${centre} 7 ${x2} 67`,'none',col,2.8)
          label(centre,18,'+'+delta+' min',19,col)
        }
        bar(L,68,xx.at(-1),68,ink,2.5)
        sections.forEach((value,j)=>{
          const x=xx[j]
          dot(x,68,6,peach,ink)
          tag(x,96,value,72,j===0?foam:j===3?peach:lilac,ink,19)
        })
        alt=sections.join(' → ')+(c?t(`. Include ${c} minutes to unload.`,`。包括卸貨的 ${c} 分鐘。`):'')
      }else if(mode==='bill'||mode==='kits'){
        const lamps=mode==='bill',count=lamps?a:b,tagged=lamps?'$'+b:'$'+(a/100).toFixed(2)
        h=136
        const cols=Math.min(8,count)
        const room=lamps?224:350
        const mid=lamps?128:200,dy=count>8?36:0
        frame(mid-room/2-6,7,room+12,122,foam,teal)
        each(count,j=>{
          const x=xs(cols,Math.min(39,room/cols),mid)(j%cols),y=50-dy/2+dy*Math.floor(j/cols)
          if(!lamps)box(x-15,y-15,30,30,peach,orange,5,1.5)
          ovalLamp(x,y,lamps?.92:.78,j%2?'#ff9173':sun,berry)
        })
        tag(mid,105,lamps?count+' × '+tagged:tagged+' × '+count,158,paper,teal)
        if(lamps){
          label(262,69,'+',23)
          frame(277,7,112,122,peach,orange)
          for(let j=0;j<3;j++)add('ellipse',{cx:325+j*7,cy:45,rx:21,ry:24,...edges('none',j===2?'#bc6233':'#964a29',4)})
          path('M359 44q-3 24 15 21','none','#bc6233',4)
          tag(332,105,'$'+c,78,paper,orange)
        }
        alt=lamps?t(`${a} lamps at ${tagged} each. One rope for $${c}.`,`${a} 盞燈，每盞 ${tagged}。一條繩 $${c}。`):t(`${count} kits at ${tagged} each.`,`${count} 套，每套 ${tagged}。`)
      }else if(mode==='dye'||mode==='bottles'){
        h=146
        const mix=mode==='dye'
        frame(26,13,105,82,'#fbfeff',blue)
        box(30,32,97,59,mix?'#93daf9':'#c7b9fa',mix?blue:dusk,5,1.2)
        for(let k=0;k<6;k++)bar(28,23+k*12,k%2?40:48,23+k*12,blue,1.7)
        snug(83,61,a+' L',72,ink,23)
        tag(78,119,'? mL',94,'#e2f8fe',blue,19)
        label(184,46,mix?'+':'÷',30,ink)
        frame(236,24,127,71,'#fff8fe',dusk)
        box(279,8,41,16,lilac,dusk,4)
        box(241,39,117,51,lilac,dusk,6,1.4)
        label(300,62,b+' mL',20)
        label(268,119,'1 L = 1000 mL',20,dusk)
        alt=(mix?t(`${a} L of water plus ${b} mL of dye.`,`${a} 公升水加 ${b} 毫升染料。`):t(`${a} L of dye in bottles of ${b} mL.`,`把 ${a} 公升染料分入每瓶 ${b} 毫升的小瓶。`))+' 1 L = 1000 mL.'
      }else if(['blue','red','remaining','gold','original','stars'].includes(mode)){
        const inverse=mode==='original',gold=mode==='gold'
        const total=gold?b+c:b,known=gold?b:c
        const fill=['gold','blue'].includes(mode)?'#acf':'#ffd1b3'
        const inkA=['gold','blue'].includes(mode)?blue:berry,inkB=gold?'#925017':teal
        const x=23,W=354,w=W/total
        h=mode==='stars'?162:124
        cue(x,35,W,inverse?'?':a)
        each(total,j=>{
          const shaded=j<known,left=x+j*w
          if(shaded)stripes(left,45,w,34,fill,inkA,10,2.2)
          else if(gold)box(left,45,w,34,sun,inkB,0)
          else box(left,45,w,34,foam,inkB,0)
          mark(box(left,45,w,34,'none',ink,0,1.65),shaded?'partA':'partB')
        })
        const wantFirst=mode==='blue'||mode==='red'
        const l=gold?t(b+' blue',b+' 份藍旗'):known+'/'+total
        const r=gold?t(c+' gold',c+' 份金旗'):inverse?String(a):wantFirst?t('Other','其餘'):t('Left','餘下')
        const pivot=x+w*known
        for(const [j,title] of [l,r].entries()){
          const anchor=j?(pivot+x+W)/2:(x+pivot)/2
          const mid=Math.min(348,Math.max(52,anchor))
          const col=j?inkB:inkA
          bar(anchor,79,mid,91,col,1.8)
          snug(mid,105,title,99,col,20)
        }
        if(mode==='stars'){
          tag(200,138,t('At home  − '+d,'掛在家裏  − '+d),196,peach,orange,19)
        }
        alt=(inverse?t(`${total} equal parts. ${known} given away. The rest is ${a}.`,`共 ${total} 等份，送出 ${known} 份，餘下 ${a} 顆。`):gold?t(`${a} flags. ${b} blue parts and ${c} gold parts.`,`共有 ${a} 面旗。藍旗佔 ${b} 份，金旗佔 ${c} 份。`):t(`${a} in ${total} equal parts, ${known} striped.`,`把 ${a} 平均分成 ${total} 份，斜線部分佔 ${known} 份。`))+(mode==='stars'?t(` Use another ${d} at home.`,`另外 ${d} 顆掛在家裏。`):'')
      }else if(mode==='share'||mode==='shore'){
        const gates=mode==='share',put=gates?b:c
        h=165
        stripRow(44,a,put,a,put,'?')
        const x=25+350*put/a
        arrow((x+375)/2,104,(x+375)/2,118,teal)
        if(gates){
          const gap=Math.min(72,360/c)
          each(c,j=>{
            const mid=xs(c,gap)(j)
            mark(path(`M${mid-16} 156v-17a16 16 0 0 1 32 0v17Z`,foam,teal,2),'gate')
            label(mid,141,'?',18)
          })
        }else{
          tag(200,139,t('Each crate × '+b,'每箱 × '+b),209,peach,orange)
        }
        alt=gates?t(`${a} stars, ${b} used. Divide the rest among ${c} gates.`,`已有 ${a} 顆星，用了 ${b} 顆。餘下的平分給 ${c} 道門。`):t(`${c} of ${a} crates stay. Count ${b} lanterns in each of the others.`,`${a} 箱中留下 ${c} 箱，其餘每箱有 ${b} 盞花燈。`)
      }else if(mode==='rows'){
        const w=Math.min(339/b,29),gap=Math.min(22,170/a)
        h=a*gap+66
        for(let j=0;j<a;j++){
          const y=33+(j+.5)*gap
          each(b,k=>{
            const r=Math.min(8,w*.42,gap*.41),off=k>=b-c,x=xs(b,w)(k)
            mark(dot(x,y,r,off?'#c2ccd5':sun,off?ink:orange,1.25),off?'dark':'lit')
            if(off)bar(x-r*.58,y-r*.58,x+r*.58,y+r*.58,ink,1.5)
          })
        }
        label(200,18,t(a+' rows of '+b,a+' 行，每行 '+b+' 盞'),20)
        label(200,h-16,t(c+' dark in each row', '每行有 '+c+' 盞未亮起'),18)
        alt=t(`${a} rows of ${b} lamps. ${c} crossed out in every row.`,`${a} 行，每行 ${b} 盞，每行劃去 ${c} 盞。`)
      }else if(mode==='sale'||mode==='percent'){
        const money=mode==='sale',n=money?b/100:b/a
        h=116
        cue(25,31,350,money?'$'+a:a)
        stripes(25,39,350*n,29,money?peach:foam,money?orange:teal,10,2)
        box(25+350*n,39,350*(1-n),29,lilac,ink,0)
        const mid=Math.max(60,25+350*n/2)
        const other=Math.min(334,200+175*n)
        bar(25+175*n,68,mid,81,teal,1.6)
        snug(mid,96,money?t(b+'% off','減 '+b+'%'):t(b+' lit',b+' 盞亮起'),112,money?orange:teal,21)
        snug(other,96,money?t('Pay $?', '付 $？'):t('Dark','未亮起'),104,ink,20)
        alt=money?t(`Full price $${a}. The stripes mark the ${b}% discount.`,`原價 $${a}。斜線部分是減去的 ${b}%。`):t(`${b} of ${a} lanterns are lit. The whole bar is 100%.`,`${a} 盞中有 ${b} 盞亮起。整條表示 100%。`)
      }else if(mode==='speed'){
        h=140
        box(17,9,167,74,foam,teal,10)
        box(216,9,167,74,peach,orange,10)
        for(let [x,n,time] of [[100,a,b],[300,c,d]]){
          label(x,30,n+' m',22)
          label(x,62,time+' min',20)
        }
        for(let y of [30,62])label(200,y,'+',23)
        path('M65 87v9h270v-9','none',teal,2)
        label(200,118,t('Total metres ÷ total minutes','總米數 ÷ 總分鐘數'),20,teal)
        alt=t(`Add both distances, ${a} m and ${c} m. Add both times, ${b} and ${d} minutes.`,`合計 ${a} 米和 ${c} 米，再合計 ${b} 分鐘和 ${d} 分鐘。`)
      }else if(mode==='mean'){
        const inputs=[a,b,c],W=245/Math.max(...inputs)
        h=161
        inputs.forEach((v,j)=>{
          const y=23+j*39
          label(26,y,names[j],21)
          mark(box(51,y-14,v*W,28,[peach,foam,lilac][j],ink,3),'team')
          label(311,y,v,20,ink,750,'start')
        })
        path('M348 10h14v104h-14','none',ink,2.2)
        label(200,137,'('+a+' + '+b+' + '+c+') ÷ 3',22,teal)
        alt=t(`Team totals ${a}, ${b}, ${c}. Share the sum equally across all three teams.`,`各隊總數是 ${a}、${b}、${c}。把總和平均分給三隊。`)
      }else if(mode==='length'){
        h=142
        vr(67,47,'Ribbons','絲帶數目',a)
        label(135,47,'×',23)
        vr(202,47,'Each','每條',b+' cm',peach)
        label(269,47,'=',23)
        vr(334,47,'In all','總長','? cm',lilac)
        path('M334 82v23h-25','none',teal,2.1)
        arrow(309,105,291,105,teal)
        tag(201,111,'100 cm = 1 m',174,foam,teal)
        alt=t(`${a} ribbons of ${b} cm. Convert the total to metres by dividing by 100.`,`${a} 條絲帶，每條 ${b} 厘米。合計後除以 100，換算成米。`)
      }else throw Error('No dragon picture for '+mode)

    }else if(['join','prices','pricesD','take','missing','change','payD','gap','cashGap','gapD'].includes(kind)){
      const plus=['join','prices','pricesD'].includes(kind),reverse=kind==='missing'
      const total=plus?a+b:reverse?b:a,part=plus?a:reverse?a:b
      const money=['pricesD','payD','gapD'].includes(kind)
      const style=n=>fmt(n,money?'money':q.unit)
      const other=kind==='payD'&&c>0?c:0
      const compare=['gap','cashGap','gapD'].includes(kind)
      // Preserve the true proportions. A narrow portion gets a leader to the
      // words below it instead of changing its size to make the label fit.
      const split=20+(part+other)*360/total
      h=129
      mark(box(20,14,360,43,'#c9ebf2',ink,4),'bar-whole')
      label(200,35,plus?'?':style(total),23,plus?berry:ink)
      const caption=(x,width,name,desc,pt,colour,stroke,fill)=>{
        const mid=x+width/2
        mark(box(x,67,width,43,fill,stroke,Math.min(3,width/4),1.7),name)
        const size=Array.from(desc).reduce((len,c)=>len+(c.codePointAt(0)>12000?1.1:c===' '?.37:c==='.'?.4:.74),0)*pt+11
        if(size<=width)mark(label(mid,88,desc,pt,colour),name+'-label')
        else{
          h=164
          const tx=Math.max(size/2+4,Math.min(396-size/2,mid))
          bar(mid,111,mid,118,stroke,2)
          bar(mid,118,tx,125,stroke,2)
          mark(label(tx,141,desc,pt,colour),name+'-outside')
        }
      }
      caption(20,split-20,'bar-left',other?style(part)+' + '+style(other):style(part),other?18:20,ink,teal,'#9cdec4')
      caption(split,380-split,'bar-right',plus?style(b):'?',21,plus?ink:berry,orange,compare?'#ffdcaa':'#fce6cf')
      bar(split,57,split,67,ink,1.8,'3 3')
      alt=t('Whole above. Parts below. ','上面是整體，下面是各部分。')+(plus?style(a)+' + '+style(b)+' = ?':style(part)+(other?' + '+style(other):'')+' + ? = '+style(total))
    }else if(['fraction','fractionRest','fractionPlus','fractionShare','fractionTake','second'].includes(kind)){
      h=146
      const rest=kind==='fractionRest'||kind==='second'||kind==='fractionShare'
      strip(20,49,360,39,c,b)
      const start=rest?20+360*b/c:20,end=rest?380:20+360*b/c
      mark(bar(start,101,end,101,berry,2.2),'wanted-part')
      for(let x of [start,end])bar(x,95,x,103,berry,2)
      label(200,24,t('Whole · ','總數 · ')+a,21)
      const extra={fractionPlus:' + ',fractionShare:' ÷ ',second:' ÷ ',fractionTake:' − '}[kind]
      const labelX=extra?Math.max(47,Math.min(353,(start+end)/2)):(start+end)/2
      label(labelX,121,extra?'?'+extra+d:'?',20,berry)
      alt=t(`Whole ${a}, split into ${c} equal parts. ${b} ${b===1?'is':'are'} striped. `,`總數 ${a}，分成 ${c} 等份，${b} 份有斜紋。`)
        +(rest?t('Find the plain share.','找沒有斜紋的部分。'):t('Find the striped share.','找有斜紋的部分。'))
        +(extra?extra===' + '?t(' Then add '+d+'.','再加上 '+d+'。'):extra===' − '?t(' Then subtract '+d+'.','再減去 '+d+'。'):t(' Then divide by '+d+'.','再除以 '+d+'。'):'')
    }else if(['percent','toPct','pctRest','pctShare','sale','save','delivery'].includes(kind)){
      h=151
      const isPay=kind==='sale'||kind==='save'||kind==='delivery',know=kind==='toPct'
      const rest=kind==='pctRest'||kind==='sale'||kind==='delivery'
      const whole=know?b:kind==='delivery'?a*b:a
      const part=know?a/b*100:kind==='delivery'?c:b
      const split=20+360*part/100,desc=know?t('Share','所佔部分'):part+'%'
      const grand=kind==='delivery'?a+' × $'+b:(isPay?'$':'')+whole
      const left=know?a:desc,right=rest?'?':t('Rest','餘下')
      label(200,20,grand+'  ↔  100%',22)
      box(20,67,360,34,'#c1eee2',teal,0)
      stripes(20,67,split-20,34,'#fff0cf',orange)
      mark(box(20,67,360,34,'none',ink,0),'percent')
      for(let j=1;j<10;j++)bar(20+36*j,100,20+36*j,93,ink,1.7)
      label(Math.max(38,(20+split)/2),50,left,18,orange)
      label((split+380)/2,50,right,18,teal)
      const lower=know?'?%':rest?'(100% − '+part+'%)':part+'%'
      const ext=kind==='pctShare'?' ÷ '+c:kind==='delivery'?' + $'+d:''
      label(200,125,(know?'':grand+' × ')+lower+ext,19,berry)
      alt=t(`The whole ${grand} represents 100%. Striped part ${left}. `,`總值 ${grand} 代表 100%，斜紋部分為 ${left}。`)+lower+ext
    }else if(['metres','millimetres','mass','metreRoute','water','secondsTotal','fracHour'].includes(kind)){
      const [big,small,ratio]={
        metres:['m','cm',100],millimetres:['cm','mm',10],mass:['kg','g',1000],metreRoute:['km','m',1000],
        water:['L','mL',1000],secondsTotal:['min','s',60],fracHour:['h','min',60]
      }[kind]
      const minus=kind==='water',fract=kind==='fracHour'
      const extra=fract?b+'/'+c+' h':b+' '+small
      h=133
      tag(87,28,a+' '+big,146,'#daebff',blue)
      tag(311,28,extra,148,'#fff0d2',orange)
      label(199,28,minus?'−':'+',28)
      arrow(85,53,85,78)
      label(132,66,'× '+ratio,16,teal)
      if(fract)arrow(311,53,311,78)
      else bar(311,55,311,80,orange,2.1,'3 4')
      tag(87,102,'? '+small,146,'#edffec',teal)
      label(199,102,minus?'−':'+',28)
      tag(311,102,fract?'? '+small:extra,148,'#edffec',teal)
      alt=`1 ${big} = ${ratio} ${small}. ${a} ${big} ${minus?'−':'+'} ${extra}.`
    }else if(['elapsed','shift','legs','breaks'].includes(kind)){
      h=149
      if(kind==='breaks'){
        const w=363/a
        each(a,j=>{
          const x=18+j*w
          mark(box(x,35,w*.72,43,'#baf0de',teal,3),'round')
          label(x+w*.36,57,b,18)
          if(j!==a-1){
            bar(x+w*.72,63,x+w,63,orange,2)
            label(x+w*.86,93,c,16,orange)
          }
        })
        label(202,124,t('Show · gaps between shows (min)','表演及兩節之間的休息時間（分鐘）'),17)
        alt=t(`${a} shows of ${b} minutes, ${c} minutes between shows.`,`${a} 節表演每節 ${b} 分鐘，兩節之間休息 ${c} 分鐘。`)
      }else{
        const end=kind==='elapsed',legs=kind==='legs',back=!end&&!legs&&b<0
        const start=back?'?':fmt(a,'time'),last=end?fmt(b,'time'):back?fmt(a,'time'):'?'
        const delta=end?'? min':legs?b+' + '+c+' + '+d+' min':Math.abs(b)+' min'
        arrow(back?339:61,74,back?61:339,74,teal,3)
        for(let x of [45,355])dot(x,74,8,sun,ink)
        label(51,125,start,21);label(349,125,last,21)
        tag(200,33,delta,202,'#fff5cb',ink,20)
        if(legs){
          for(let x of [45+310*b/(b+c+d),45+310*(b+c)/(b+c+d)])bar(x,64,x,84,teal,3)
        }else if(end){
          const middle=Math.ceil(a/60)*60
          if(middle>a+12&&middle<b-12){
            const x=45+310*(middle-a)/(b-a)
            bar(x,64,x,84,teal,3)
            label(x,93,fmt(middle,'time'),16,teal)
          }
        }
        alt=start+' → '+last+'. '+(back?'− ':'')+delta
      }
    }else if(kind==='place'){
      h=124
      const place=[t('Hundreds','百位'),t('Tens','十位'),t('Ones','個位')]
      each(3,j=>{
        const x=77+j*123
        box(x-58,11,116,99,j===b?'#fff1b5':'#e1f3f9',j===b?orange:blue,7)
        bar(x-57,52,x+57,52,ink,1.6)
        label(x,31,place[j],18,ink)
        label(x,81,String(a)[j],29,j===b?berry:ink)
      })
      alt=t('From left to right. ','由左至右。')+sentence(place)+String(a)
    }else if(['groups','groupsPlus','groupsTake','seconds','pots','cost','costD','multiple'].includes(kind)){
      const groups=['groups','groupsPlus','groupsTake'].includes(kind)
      const count=groups?a:b,per=groups?b:a
      const value=kind==='costD'?fmt(per,'money'):kind==='cost'?'$'+per:String(per)
      const visible=Math.min(6,count),gap=Math.min(105,372/visible)
      h=131
      each(visible,j=>{
        const x=xs(visible,gap)(j),skip=count>6&&j===4
        if(skip){label(x,44,'…',25);return}
        mark(box(x-gap*.46,17,gap*.92,53,palette[j%2],ink,6,2),'packet')
        label(x,44,value,Math.min(20,Math.floor(gap*1.45/value.length)))
      })
      const act=kind==='groupsPlus'?' + '+c:kind==='groupsTake'?' − '+c:''
      label(200,103,(groups?count+' × '+value:value+' × '+count)+act,22)
      const change=kind==='groupsPlus'?t(' Then add '+c+'.','再加上 '+c+'。'):
        kind==='groupsTake'?t(' Then take away '+c+'.','再減去 '+c+'。'):''
      alt=t(`${count} equal groups of ${value}.`,`${count} 組，每組有 ${value}。`)+change
    }else if(kind==='share'&&(q.code==='B-sets'||q.code==='V-same')){
      // We know the size of each group. The unknown is how many such groups fit.
      const shells=q.code==='B-sets',edge=shells?'#994332':dusk
      h=144
      label(200,19,t('Total · ','總數 · ')+a,21)
      const gap=37,tw=b*gap+18
      box(200-tw/2,41,tw,52,shells?'#d5f4f9':'#faeaff',shells?blue:dusk,10,2.5)
      each(b,j=>{
        const x=xs(b,gap)(j)
        if(shells){
          mark(path(`M${x-4} 78l-11 -12q-3 -7 3 -9q1 -5 6 -4q6 -7 12 0q5 -1 6 4q6 2 3 9l-11 12Z`,j%2?'#ffdfa5':'#ffc2ab',edge,1.9),'per-shell')
          for(let k=-1;k<=1;k++)bar(x+k*2,75,x+k*9,58,edge,1.4)
          box(x-5,75,10,4,'#f28570',edge,1,1.2)
        }else{
          mark(path(`M${x} 67q-19 -23 -16 0q-3 23 16 0q19 23 16 0q3 -23 -16 0Z`,j%2?'#f996bb':'#b9c3ff',edge,2),'per-bow')
          dot(x,67,5,sun,edge,1.6)
        }
      })
      label(200,119,'? × '+b+' = '+a,22,berry)
      alt=shells?t(a+' shells. One box holds '+b+'. How many boxes?',a+' 個貝殼。每盒放 '+b+' 個，可裝滿多少盒？'):
        t(a+' bows. One kite takes '+b+'. How many kites?',a+' 個蝴蝶結。每個風箏要用 '+b+' 個，可以裝飾多少個風箏？')
    }else if(['share','unitPrice','unitD','equation','packExtra','takeShare'].includes(kind)){
      const before=kind==='equation'||kind==='takeShare'
      const qty=kind==='equation'?a:kind==='takeShare'?c:b
      const amount=kind==='unitPrice'?'$'+a:kind==='unitD'?fmt(a,'money'):kind==='equation'?c:a
      const total=before?amount+' − '+b:amount
      const extra=kind==='packExtra'?' − '+c+' cm':''
      h=146
      label(200,19,total,21)
      bar(21,38,379,38,ink)
      for(let x of [21,379])bar(x,32,x,44,ink)
      const w=360/qty
      each(qty,j=>{
        box(20+w*j,50,w,40,j%2?'#d7f1f7':'#d8f1dc',teal,0,1.5)
        if(w>=19)label(20+(j+.5)*w,70,'?',19)
      })
      label(200,116,(before?'('+total+')':total)+' ÷ '+qty+extra,19,berry)
      alt=t(`Share ${total} into ${qty} equal parts.`,`把 ${total} 平分成 ${qty} 份。`)+extra
    }else if(['full','maxBuy','remainder','ceil','pieces','strip','factor'].includes(kind)){
      const factor=kind==='factor'
      const total=kind==='pieces'?a/10:kind==='maxBuy'?'$'+a:a
      const per=kind==='strip'?b+'/'+c:kind==='pieces'?b/10:kind==='maxBuy'?'$'+b:factor?'?':b
      h=136
      label(200,23,t('Total · ','總數 · ')+total,20)
      const exact=factor||kind==='pieces'||kind==='strip'
      if(exact){
        tag(82,67,per,104,palette[0],ink,21)
        label(155,67,'×',22)
        tag(209,67,'?',62,palette[1],ink,21)
        label(261,67,'=',22)
        tag(322,67,total,86,palette[2],ink,21)
      }else{
        // Show the rule for one group, never a row of more groups than fit.
        tag(63,67,per,85,palette[0],ink,21)
        label(124,67,'×',22)
        tag(181,67,'?',70,palette[1],ink,22)
        label(235,67,'+',22)
        const left=kind==='ceil'?t('Waiting','等候人數'):kind==='maxBuy'?t('Money left','餘款'):t('Left over','餘下')
        tag(317,67,left,126,palette[2],ink,18)
      }
      const term=factor?t('Use a whole number of packs','剛好分成整包，沒有餘數'):kind==='remainder'?t('Remainder = ?','餘數 = ?'):kind==='ceil'?t('One more boat for any passengers left','還有人在等候，便多用一艘船'):
        kind==='strip'||kind==='pieces'?total+' ÷ '+(kind==='strip'?'('+per+')':per):t('Count full groups','只計完整的組別')
      label(200,113,term,18,berry)
      alt=exact?per+' × ? = '+total+'. '+term:t('Total '+total+'. Count groups of '+per+' and check what is left. ','總數 '+total+'，每組 '+per+'，再看餘下多少。')+term
    }else if(kind==='lcm'){
      h=141
      const end=q.answer+Math.max(a,b),step=310/end
      ;[a,b].forEach((num,j)=>{
        const y=43+j*64
        label(27,y,'+'+num,17)
        bar(57,y,375,y,ink,1.7)
        for(let n=0;n*num<=end;n++){
          const x=57+n*num*step
          mark(dot(x,y,5,j?sun:lime,ink,1.5),'flash-'+j)
          if(n===0||n*num<q.answer)label(x,y-19,n*num,16)
        }
      })
      alt=t(`Start both at zero. Count in steps of ${a} and ${b}. Find their next meeting.`,`兩者由 0 出發，每次分別跳 ${a} 格和 ${b} 格。找出下一個相遇點。`)
    }else{
      // For multi-stage questions, show the units and order of operations.
      // No result is included until the pupil answers or opens the worked solution.
      const expressions={
        board:[a,'− '+b,'+ '+c],joinTimes:[a+' + '+b,'× '+c,'?'],
        mixedD:[a,'× '+fmt(b,'money'),'+ '+fmt(c||0,'money')],
        pay:[b,'× $'+c,'$'+a+' − □'],payManyD:[b,'× '+fmt(c||0,'money'),fmt(a,'money')+' − □'],
        subst:['x = '+b,a+' × x',(c<0?'− ':'+ ')+Math.abs(c)],
        speed:[a+' km','÷ '+b+' h','? km/h'],duration:[a+' m','÷ '+b+' m/min','? min'],
        flight:[b+' min','÷ 60','× '+a+' km/h'],avgSpeed:[a+' + '+(c||0)+' km','÷ ('+b+' + '+(d||0)+') h','? km/h']
      }
      const steps=expressions[kind]
      if(!steps)throw Error('Missing diagram for '+kind)
      h=106
      steps.forEach((value,j)=>{
        const x=68+j*132
        box(x-58,25,116,55,palette[j%3],ink,6)
        label(x,53,value,Math.min(20,Math.floor(190/String(value).length)))
        if(j<2)arrow(x+60,53,x+72,53,teal,2.3)
      })
      alt=steps.join(' → ')
    }
    return {h,alt,background,kind,nodes,ticks}
  }
  const ns='http://www.w3.org/2000/svg'
  function render(parent,view){
    const make=(type,attrs,txt)=>{
      const node=document.createElementNS(ns,type)
      Object.entries(attrs).forEach(([key,value])=>node.setAttribute(key,value))
      if(txt!=null)node.textContent=txt
      return node
    }
    const svg=make('svg',{viewBox:'0 0 400 '+view.h,class:'pxDrawing','data-picture':view.kind,role:'img','aria-label':view.alt,focusable:'false'})
    svg.style.background=view.background
    for(const item of view.nodes)svg.append(make(...item))
    parent.append(svg)
    function highlight(n){
      svg.querySelector('g')?.remove()
      const group=make('g',{'aria-hidden':'true'})
      for(let i=0;i<Math.min(n,view.ticks.length);i++){
        const {x:cx,y:cy,r}=view.ticks[i]
        group.append(make('circle',{cx,cy,r:r+1.2,fill:'#0b665e',stroke:'#fff','stroke-width':1.7}))
        group.append(make('text',{x:cx,y:cy+5.3,fill:'#fff','font-weight':800,'font-size':15,'text-anchor':'middle'},i+1))
      }
      svg.append(group)
    }
    return {svg,highlight,ticks:view.ticks}
  }
  return Object.freeze({draw,render})
})()
;
// An optional counting mat. Its own trial moves never change a flight or give it points.
// One turn means a round of equal sharing, or one completed group. A boat may leave part full.
window.PhoenixGroups=(()=>{
  'use strict'
  const scenes={
    'B-fish':['fish',true,'baskets · same number in each','籃，每籃魚一樣多','Per basket','每籃','Add one to each','每籃加一'],
    'R-share':['lamp',true,'rows · same number in each','行，每行燈籠一樣多','Per row','每行','Add one to each','每行加一'],
    'B-sets':['shell',false,'Shells per box','每盒貝殼','Boxes','盒數','Fill a box','裝一盒'],
    'V-same':['bow',false,'Bows per kite','每個風箏的蝴蝶結','Kites','風箏數','Dress a kite','裝飾一個'],
    'B-full':['shell',false,'Shells per box','每盒貝殼','Full boxes','滿盒數','Fill a box','裝一盒'],
    'B-rem':['shell',false,'Shells per group','每組貝殼','Groups','組數','Make a group','分一組'],
    'B-min':['boat',false,'Seats per boat','每艘船的座位','Boats','船數','Fill a boat','坐滿一艘'],
    'O-max':['pear',false,'Price per box','每箱價錢','Boxes','箱數','Buy one box','買一箱']
  }
  const supports=q=>Object.hasOwn(scenes,q.code)&&Number.isSafeInteger(q.model[1])&&Number.isSafeInteger(q.model[2])&&q.model[2]>=2
  function model(q,n=0,zh=false){
    if(!supports(q))return null
    const [sym,share,ename,cname,ecount,ccount,estep,cstep]=scenes[q.code]
    const [task,total,b]=q.model,t=(a,b)=>zh?b:a,price=sym==='pear',boat=sym==='boat'
    const fmt=m=>(price?'$':'')+m
    const full=Math.floor(total/b),limit=full+(boat&&total%b?1:0)
    const step=Math.min(limit,Math.max(0,Number.isInteger(n)?n:0))
    const amount=Math.min(step*b,total),left=total-amount,atEnd=step===limit,extra=step>full
    const partial=boat&&left>0&&left<b
    const goal=share?b+' '+t(ename,cname):t(ename,cname)+' · '+fmt(b)
    const verb=partial?t('Seat the rest','讓餘下的人上船'):t(estep,cstep)
    const ten=share?t('Ten each','每份加十'):t('+10 groups','加十組')
    const clue=partial?t(left+(left===1?' person needs a seat.':' people need seats.'),'還有 '+left+' 人未有座位。'):
      !atEnd?goal:
      task==='remainder'?t('Find the shells left over.','看看餘下多少個貝殼。'):
      task==='maxBuy'?t('Can you afford another box?','剩下的錢還夠買一箱嗎？'):
      task==='full'?t('Only count the full boxes.','只數裝滿的盒子。'):
      extra?t('Count the last boat too.','別漏算最後一艘船。'):
      share?t('Check one equal share.','看看每份有多少。'):t('Count the groups you made.','數一數共有多少組。')
    const label=t(ecount,ccount)+' · '+step
    const remainder=t('Left','餘下')+' · '+fmt(left)
    const sum=(price?fmt(b)+' × '+step:share?b+' × '+step:extra?full+' × '+b+' + '+(total%b):step+' × '+b)+' = '+fmt(amount)
    const count=share?b:step
    const units=Array.from({length:count},(_,i)=>share?step:i<full?b:total%b)
    const alt=goal+'. '+sum+'. '+label+'. '+remainder+'. '+(clue===goal?'':clue)
    return {sym,step,share,task,price,boat,full,limit,amount,left,atEnd,extra,partial,goal,verb,ten,clue,label,remainder,sum,units,alt,total,b}
  }
  function drawing(m,zh=false){
    const nodes=[],ink='#163a5b',water='#036359',sand='#905025',sun='#f6ae32',plum='#763f81'
    const {sym,step,b,share,price,boat,units,amount,total,left,sum,alt}=m
    const put=(tag,attrs,txt)=>{nodes.push([tag,attrs,txt]);return attrs}
    const rect=(x,y,width,height,fill,stroke='none',rx=5,w=1.8)=>put('rect',{x,y,width,height,fill,stroke,rx,'stroke-width':w})
    const text=(x,y,str,size=19,fill=ink)=>put('text',{x,y:y+.35*size,'text-anchor':'middle','font-size':size,'font-weight':800,fill},String(str))
    const art=(x,y,s,d,fill,stroke=ink,w=1.4)=>put('path',{d,fill,stroke,transform:`translate(${x} ${y}) scale(${s})`,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round'})
    function tiny(x,y,k,icon=sym){
      const p=(d,c,e,w)=>art(x,y,k,d,c,e,w)
      if(icon==='fish'){
        p('M-7 0L-12 -5V5Z','#ffe074')
        p('M-8 0Q0 -12 11 0Q0 12 -8 0Z','#36b7b2')
        p('M4 -1h1',ink,ink,2.6)
      }else if(icon==='lamp'){
        p('M-3 -8V-10H3V-8M0 8V11','none',sand,2)
        p('M0 -8C-11 -8 -11 8 0 8C11 8 11 -8 0 -8Z','#ef674b','#9e3623')
        p('M0 -7Q-5 0 0 7Q5 0 0 -7Z','#ffce61','#ffe29a',1.1)
      }else if(icon==='bow'){
        p('M0 0Q-13 -16 -11 0Q-13 16 0 0Q13 16 11 0Q13 -16 0 0Z','#de8ac7',plum)
        p('M-3 -3H3V3H-3Z','#ffe28f',plum)
      }else if(icon==='boat'){
        p('M-10 2H10L6 8H-6Z','#6ed0e5')
        p('M-5 0L2 -10V0Z','#ffb662')
      }else if(icon==='person'){
        p('M0 -10A4.5 4.5 0 1 1 -0.1 -10M-7 8Q-7 -1 0 -1Q7 -1 7 8Z','#ffbd69')
      }else if(icon==='pear'){
        p('M0 -6L-1 -10M0 -7Q4 -14 8 -9Q5 -5 0 -7','#78bd59',water)
        p('M0 -6Q4 -6 5 -1C14 11 -14 11 -5 -1Q-4 -6 0 -6Z','#ffda67',sand)
      }else{
        p('M-3 7L-10 -1Q-13 -6 -7 -6Q-5 -10 -2 -7Q0 -11 3 -7Q7 -10 8 -5Q13 -4 10 -1L3 7Z','#ffaf8e','#922f31')
        p('M-1 5L-6 -3M0 5V-4M1 5L6 -3','none','#9c4240')
      }
    }
    text(200,16,sum,22)
    rect(12,36,376,12,'#e1ebf0',ink,5,1.4)
    if(amount)rect(13,37,Math.max(1,374*amount/total),10,'#138273','none',4)
    const display=units.length,lanes=sym==='lamp'&&b<=9
    const rows=lanes?b:display<=3?1:display<=6?2:display<=12?3:display<=20?4:Math.ceil(display/10)
    const cols=display>20?10:Math.min(display||1,Math.ceil(display/rows))
    const matH=lanes?Math.max(148,rows*24):148
    const pitch=Math.min(lanes?346:156,382/cols),dy=Math.min(105,matH/rows)
    const visitors=units.map((n,i)=>[n,i])
    if(!display){
      const r=rect(79,70,242,103,'#fffaf1',sand,18)
      r['stroke-dasharray']='6 6'
      tiny(200,104,2.3)
      text(200,148,(price?'$':'')+b+' × ?',23,sand)
    }
    for(const [n,i] of visitors){
      const row=Math.floor(i/cols),j=i%cols
      const x=200+(j-(cols-1)/2)*pitch,y=52+matH/2+(row-(rows-1)/2)*dy
      const w=pitch-(cols===10?4:9),h=dy-(rows>5?3:6)
      const last=!share&&i===display-1,partial=boat&&n<b
      const bg=partial?'#ffe6ae':last?'#ffefbb':share?'#def4ef':row%2?'#f5e9ff':'#deefff'
      const r=rect(x-w/2,y-h/2,w,h,bg,partial?sand:share?water:ink,Math.min(10,h/4),rows>5?1.1:1.6)
      r['data-group-index']=i;r['data-units']=n
      if(lanes){
        if(n===0)text(x,y,'0',Math.min(h-1,18))
        else if(n<=9){
          const scale=Math.min(1.38,(h-2)/23)
          art(x,y,1,'M-160 0H160','none','#edaa5c',1.8)
          for(let z=0;z<n;z++)tiny(x+(z-(n-1)/2)*34,y,scale)
        }else{
          tiny(x-21,y,Math.min(1.1,(h-2)/23))
          text(x+10,y,n,Math.min(h-1,19))
        }
      }else if(h<21){
        // Each mark is one packed box. Ten fit on one line.
        art(x,y,Math.min(.72,h/19),'M-9 -7H9V7H-9ZM-9 -2H9M0 -7V-2',sun,sand,1.5)
      }else if(w<50||h<32){
        if(share)text(x,y,n,Math.min(18,h*.68))
        else tiny(x,y,Math.min(1,h/26))
      }else if(!price&&n>0&&n<=9&&display<=9){
        const packCols=Math.min(5,Math.ceil(n/(n>5?2:1))),packRows=Math.ceil(n/packCols)
        const rim=sym==='fish'?Math.min(10,h*.17):0
        if(rim){
          const len=w/2-2
          const top=y+h/2-rim
          art(x,top,1,`M${-len} 0H${len}L${len-6} ${rim}H${-len+6}Z`,'#efb557',sand,1.4)
          for(let z=-3;z<=3;z++)art(x+z*(len-12)/3,top,1,`M-2 1L2 ${rim-1}`,'none',sand,1.1)
        }
        const scale=Math.min((w-9)/(packCols*28),(h-rim-6)/(packRows*24),1.53)
        for(let z=0;z<n;z++){
          const leftHere=Math.min(packCols,n-Math.floor(z/packCols)*packCols)
          tiny(x+(z%packCols-(leftHere-1)/2)*28*scale,y-rim/2+(Math.floor(z/packCols)-(packRows-1)/2)*24*scale,scale,boat?'person':sym)
        }
      }else{
        const value=(price?'$':'')+n
        tiny(x-(value.length>2?24:19),y,Math.min(1.2,h/30))
        text(x+14,y,value,20)
      }
    }
    return {kind:'grouping',h:matH+57,ticks:[],nodes,background:'#fffdf5',alt}
  }
  return Object.freeze({supports,model,drawing})
})()
;
// Worked examples follow the operands of each picture. Nothing here changes saved answers.
window.PhoenixGuide=(()=>{
  'use strict'
  function explain(q,zh=false){
    const [kind,...v]=q.model,[a,b,c,d,e,f,g,j,k]=v
    const result=q.answer,show=q.show
    const t=(one,two)=>zh?two:one
    const fmt=(n,unit)=>PhoenixMath.format(n,unit,zh)
    const money=n=>fmt(n,'money')
    const r=[],step=(en,hk,work)=>r.push({label:t(en,hk),work:String(work)})
    const countStyle=style=>q.unit==='cm'?String:style
    const add=(x,y,style=String)=>style(x)+' + '+style(y)+' = '+style(x+y)
    const sub=(x,y,style=String)=>style(x)+' − '+style(y)+' = '+style(x-y)
    const mul=(x,y,style=String)=>style(x)+' × '+y+' = '+style(x*y)
    const div=(x,y,style=String)=>style(x)+' ÷ '+y+' = '+style(x/y)
    const percent=n=>n+'%'
    const names=['A','B','C']
    const jumps=(start,size,count,unit=String)=>{
      const all=Array.from({length:count},(_,j)=>unit(start+size*(j+1)))
      return (all.length>10?[...all.slice(0,3),'…',...all.slice(-2)]:all).join(' → ')
    }
    function split(x,y,minus=false,style=String){
      let chunk=1
      while(chunk*10<=y)chunk*=10
      if(chunk===1||y%chunk===0){
        if(y<=9&&x<=20){
          if(minus)step('Count back from '+style(x),'從 '+style(x)+' 開始倒數',jumps(x,-1,y,countStyle(style)))
          else step('Count on from '+style(x),'從 '+style(x)+' 開始順數',jumps(x,1,y,countStyle(style)))
        }else if(minus)step('Check by adding back','用加法驗算',add(x-y,y,style))
        else step('Check by taking away one part','減去其中一部分來驗算',sub(x+y,y,style))
        return
      }
      const tail=y%chunk,whole=y-tail,calc=minus?sub:add
      step('Split '+style(y)+' into two parts','把 '+style(y)+' 分開',style(y)+' = '+style(whole)+' + '+style(tail))
      if(minus){
        step('Take off the larger part','先減去較大的部分',calc(x,whole,style))
        step('Take off the rest','再減去餘下的部分',calc(x-whole,tail,style))
      }else{
        step('Add the larger part','先加上較大的部分',calc(x,whole,style))
        step('Add the rest','再加上其餘的部分',calc(x+whole,tail,style))
      }
    }
    function convert(how,from,style=show){
      step('Use the same unit','先統一單位',from+' = '+style(how))
      step('Convert the whole units','先換算整數部分',a+' × '+how+' = '+style(a*how))
    }
    function countTime(start,span,clock){
      const sign=Math.sign(span),length=Math.abs(span)
      const min=n=>fmt(n,'min')
      const full=Math.floor(length/60)*60
      let at=start
      const tick=minutes=>{
        const end=at+sign*minutes
        const left=clock(at),right=clock(end)
        step(sign>0?'Move forward':'Move back',sign>0?'向前數':'往回數',
          left+(sign>0?' + ':' − ')+min(minutes)+' → '+right)
        at=end
      }
      if(full)tick(full)
      if(length>full){
        const hour=sign>0?60-at%60:at%60
        if(hour&&hour<length-full){
          tick(hour)
          tick(length-full-hour)
        }else tick(length-full)
      }
    }
    switch(kind){
      case 'join':case 'prices':
        split(Math.max(a,b),Math.min(a,b),false,show);break
      case 'take':case 'gap':case 'stems':case 'seats':case 'change':case 'cashGap':
        if(q.code==='G-cut')step('Change metres to centimetres','先把米化為厘米',fmt(1,'m')+' = '+fmt(100,'cm'))
        split(a,b,true,show);break
      case 'missing':
        if(b-a<10&&b<=20)step('Start at '+a+' and count to '+b,'由 '+a+' 順數至 '+b,jumps(a,1,b-a))
        else step('Add the missing part to check','加上欠缺的部分來驗算',add(a,b-a))
        break
      case 'coins':{
        let sum=v[0]
        for(let z=1;z<v.length;z++){
          step(z===1?'Add the first two amounts':'Add the next amount',z===1?'先把兩個金額相加':'加上下一個金額',add(sum,v[z],show))
          sum+=v[z]
        }
        break
      }
      case 'board':
        step('After some people get off','乘客下船後',sub(a,b))
        step('After the new passengers get on','新乘客上船後',add(a-b,c));break
      case 'shells':case 'groups':case 'groupsPlus':case 'groupsTake':{
        if(a<=9&&b<12&&kind!=='groupsTake'&&kind!=='groupsPlus'){
          step('Count on by '+b+' each time','每次加 '+b,jumps(0,b,a))
        }else if(kind==='groups'){
          if(b>10&&b%10){
            step('Count the tens in all the groups','先算各組的整十部分',mul(a,b-b%10))
            step('Count the ones','再算個位的部分',mul(a,b%10))
            step('Combine the two totals','把兩部分相加',add((b-b%10)*a,b%10*a))
          }else if(b%10===0){
            step('Count in tens','先算有多少個十',mul(a,b/10))
            step('Change tens to ones','再把十化為個',mul(a*b/10,10))
          }else step('Check one equal group','驗算每組的數量',div(a*b,a))
        }else{
          step('Count all the full groups','算出各組的總數',mul(a,b))
          if(kind==='groupsPlus')step('Include the extras','加上其餘的數量',add(a*b,c))
          if(kind==='groupsTake')step('Take off the ones used','減去用掉的數量',sub(a*b,c))
        }
        break
      }
      case 'share':{
        const pack=q.code==='B-sets'||q.code==='V-same',qty=a/b
        if(qty<=9){
          step(pack?'Count in groups of '+b:'Give one to each of the '+b+' at a time',
            pack?'每 '+b+' 個一組，逐組數':'每次每份分一個，一共分出 '+b+' 個',jumps(0,b,qty))
          step(pack?'Count the groups':'How many did each get?',pack?'共有多少組？':'每份有多少？',div(a,b))
        }else{
          const tens=qty-qty%10,first=tens*b,tail=a-first
          step(pack?'Make groups ten at a time':'Share in tens first',
            pack?'先每次分十組':'先按每份十個來平分',mul(10,b)+' · '+div(first,b))
          if(tail){
            step(pack?'How many still need packing?':'How many are left to share?',pack?'還有多少個未分組？':'還有多少個未分配？',sub(a,first))
            step(pack?'Finish the last few groups':'Share the rest equally',pack?'把餘下的分組':'把餘下的平分',div(tail,b))
            step(pack?'Add the numbers of groups':'Add the two shares',pack?'把組數相加':'把每份分到的數量相加',add(tens,tail/b))
          }else step('Check with multiplication','用乘法驗算',mul(tens,b))
        }
        break
      }
      case 'unitPrice':case 'unitD':
        step('Price per item times quantity','每份的價錢乘份數',mul(a/b,b,show));break
      case 'cost':case 'seconds':case 'pots':
        if(b<=7&&a<15)step('Count '+show(a)+' at a time','每次加 '+show(a),jumps(0,a,b,show))
        else step('Check the amount for one','驗算一份的數量',div(a*b,b,show))
        break
      case 'takeShare':
        step('Set the door lanterns aside','扣除門旁的燈籠',sub(a,b))
        step('Share equally between rows','平均分配到各行',div(a-b,c));break
      case 'joinTimes':
        step('Count the poles in both lanes','先數兩條街的柱',add(a,b))
        step('Put lanterns on every pole','每根柱掛上相同數量的燈籠',mul(a+b,c));break
      case 'full':case 'remainder':case 'maxBuy':case 'ceil':{
        const groups=Math.floor(a/b),cash=kind==='maxBuy',unit=cash?(n=>'$'+n):String
        step(cash?'Cost of the boxes':kind==='ceil'?'People in full boats':'Total in full groups',
          cash?'購買整箱的總價':kind==='ceil'?'滿座的船可坐的人數':'完整組別的總數',mul(b,groups,unit))
        const left=a-b*groups
        if(kind==='ceil'){
          step('People still needing a seat','還未有座位的人數',sub(a,b*groups))
          if(left)step('They need one more boat','他們還需要一艘船',add(groups,1))
        }else{
          step(cash?'Money left':'Left over',cash?'剩下的錢':'剩餘數量',sub(a,b*groups,unit))
          step(cash?'Too little for another box':'Less than a full group',cash?'餘款不足以多買一箱':'不足再分一整組',unit(left)+' < '+unit(b))
        }
        break
      }

      case 'pricesD':case 'gapD':case 'payD':{
        const total=b+(c||0),plus=kind==='pricesD'
        if(c)step('Combine the two prices','合計兩件貨品的價錢',add(b,c,money))
        if(plus){
          const dollars=Math.floor(a/100)+Math.floor(b/100)
          step('Add the whole dollars','先把整元相加',add(a-a%100,b-b%100,money))
          step('Add the cents','再把不足一元的部分相加',add(a%100,b%100,money))
          if(a%100+b%100>=100)step('Include the extra dollar','滿一元，就多一元',add(dollars*100,a%100+b%100,money))
        }else{
          const next=Math.min(a,Math.ceil(total/100)*100)
          if(next!==total&&next!==a){
            step('Count up to the next dollar','先數至下一個整元',sub(next,total,money))
            step('Then count on to '+money(a),'再數至 '+money(a),sub(a,next,money))
            step('Put the two amounts together','把兩部分相加',add(next-total,a-next,money))
          }else step('Check by adding the difference','加上相差的金額來驗算',add(total,a-total,money))
        }
        break
      }
      case 'pay':case 'payManyD':
        step('Find the total cost','先求總價',mul(c,b,show))
        step('Take it from the cash paid','付出的金額減去總價',sub(a,b*c,show));break
      case 'costD':{
        const p=a-a%100
        step('Total for the whole dollars','整元部分的總和',mul(p,b,money))
        if(p!==a){
          step('Total for the cents','不足一元部分的總和',mul(a-p,b,money))
          step('Add both totals','再把兩部分相加',add(p*b,(a-p)*b,money))
        }else step('Check each item','驗算每件的價錢',div(a*b,b,money))
        break
      }
      case 'mixedD':
        step('Price of all the grapes','所有提子的價錢',mul(b,a,money))
        step('Include the pear','加上梨的價錢',add(a*b,c,money));break
      case 'save':case 'sale':
        step('Each 1% of the price','原價的 1%',div(a*100,100,money))
        step('Amount saved','省下的金額',mul(a,b,money))
        if(kind==='sale')step('Take off the saving','從原價減去省下的金額',sub(a*100,a*b,money))
        break
      case 'delivery':
        step('Full price of the fruit','水果原價合共',mul(b*100,a,money))
        step('Price after the discount','減價後的水果總價',money(100*a*b)+' × '+percent(100-c)+' = '+money(a*b*(100-c)))
        step('Add delivery last','最後才加運費',add(a*b*(100-c),100*d,money));break
      case 'clock':
        if(b){
          if(Math.abs(b)===60){
            step('The long hand makes one full turn','長針轉一圈',t('60 min = 1 hour','60 分鐘 = 1 小時'))
            step(b>0?'One hour later':'One hour earlier',b>0?'一小時後':'一小時前',show(a)+' → '+show(a+b))
          }else countTime(a,b,show)
        }else{
          const minute=a%60,hour=Math.floor(a/60)||12
          if(!minute)step('The long hand is at 12','長針指着 12',t('Exactly '+hour+' o’clock',hour+' 時正'))
          else if(minute===30)step('The long hand is at 6','長針指着 6',t('Half past '+hour,hour+' 時半'))
          else{
            if(minute>=5)step('Count five minutes per big mark','每一大格是 5 分鐘',mul(5,Math.floor(minute/5)))
            if(minute%5)step(minute<5?'Count the small marks from 12':'Add the single minutes',minute<5?'從 12 起數小格':'再加上不足一大格的分鐘',minute<5?jumps(0,1,minute):add(minute-minute%5,minute%5))
          }
        }
        break
      case 'calendar':
        step(b<0?'Go back one day at a time':'Go ahead one day at a time',b<0?'每次往前推一天':'每次往後推一天',jumps(a,Math.sign(b),Math.abs(b)))
        break
      case 'elapsed':{
        const mark=(Math.floor(a/60)+1)*60,clock=n=>fmt(n,'time')
        if(b<=mark)step('Count the minutes','算出相隔的分鐘',(b===mark?60:b%60)+' − '+a%60+' = '+(b-a))
        else{
          step('To the next hour','先數到下一個整點',clock(a)+' → '+clock(mark)+' · '+show(mark-a))
          step('Then to the finish','再數到結束時間',clock(mark)+' → '+clock(b)+' · '+show(b-mark))
          step('Add both intervals','兩段時間相加',add(mark-a,b-mark,show))
        }
        break
      }
      case 'secondsTotal':
        step('Change whole minutes to seconds','把整分鐘化為秒',mul(60,a)+' '+t('s','秒'))
        step('Add the extra seconds','加上其餘的秒數',add(60*a,b,show));break
      case 'shift':
        countTime(a,b,show);break
      case 'breaks':
        step('Time spent performing','所有表演用時',mul(b,a,show))
        step('One fewer break than shows','休息比表演少一次',sub(a,1))
        step('Time spent resting','所有休息時間',mul(c,a-1,show));break
      case 'legs':{
        const jump=(n,p)=>show(n)+' + '+fmt(p,'min')+' → '+show(n+p)
        step('First flight','第一段飛行',jump(a,b))
        step('After the rest','休息後',jump(a+b,c))
        step('Second flight','第二段飛行',jump(a+b+c,d));break
      }
      case 'fracHour':
        step('Convert whole hours','整小時化為分鐘',mul(60,a)+' '+t('min','分鐘'))
        step('Find 1/'+c+' of an hour','求一小時的 1/'+c,div(60,c,show))
        step(b===1?'Use one equal part':'Count '+b+' equal parts','求 '+b+' 份的時間',mul(60/c,b,show));break
      case 'flight':
        step('Convert minutes to hours','分鐘化為小時',b+' ÷ 60 = '+b/60+' '+t('h','小時'))
        step('Speed times time','速率乘以時間',a+' × '+b/60+' = '+show(a*b/60));break
      case 'speed':
        step('Find the distance in one hour','求一小時飛行的距離',div(a,b)+' '+t('km','公里'))
        step('Check the distance','驗算全程的距離',mul(a/b,b)+' '+t('km','公里'));break
      case 'duration':
        step('Each minute covers the same distance','每分鐘前進相同距離',t('1 min → '+b+' m','1 分鐘 → '+b+' 米'))
        step('Check the time by multiplying','乘回去驗算時間',show(a/b)+' × '+fmt(b,'mpm')+' = '+fmt(a,'m'));break
      case 'avgSpeed':
        step('Total distance','全程距離',add(a,c,n=>fmt(n,'km')))
        step('Total time','總時間',add(b,d,n=>fmt(n,'hr')))
        step('Distance per hour','平均每小時飛行的距離',div(a+c,b+d)+' '+t('km','公里'));break

      case 'ruler':
        step('Start and end marks','兩端的刻度',show(a)+' → '+show(a+b))
        if(a)step('Count the spaces, starting at zero','起點算作 0，再數相隔的格數',jumps(0,1,b))
        break
      case 'tiles':
        step('One number for each tile','由左至右，每塊磚數一次',jumps(0,1,a));break
      case 'metres':convert(100,fmt(1,'m'));break
      case 'millimetres':convert(10,fmt(1,'cm'));break
      case 'mass':convert(1000,t('1 kg','1 公斤'));break
      case 'metreRoute':convert(1000,fmt(1,'km'));break
      case 'water':convert(1000,fmt(1,'litre'));break
      case 'border':case 'gate':
        step('Add one length and one width','長加闊',add(a,b,show))
        step('Two of each side','兩組相同的邊',mul(a+b,2,show))
        if(kind==='gate')step('Leave out the gateway','扣除門口的闊度',sub(2*(a+b),c,show))
        break
      case 'rect':
        step('Cover one row with unit squares','先鋪一行單位正方形',a+' × 1 = '+show(a))
        step('Stack '+b+' such rows','一共鋪 '+b+' 行',mul(a,b,show));break
      case 'parallel':
        step('Move the end triangle to make a rectangle','把一端的小三角形移到另一端，拼成長方形',fmt(a,'m')+' × '+fmt(b,'m'))
        step('Read the perpendicular height','讀出垂直高度',fmt(b,'m'));break
      case 'rectSide':
        step('Length times width gives area','長乘闊等於面積',fmt(b,'m')+' × □ = '+fmt(a,'sq'))
        step('Check by multiplication','代回算式驗算',fmt(b,'m')+' × '+show(a/b)+' = '+fmt(a,'sq'));break
      case 'tri':
        step('Area of a rectangle with the same base and height','同底同高的長方形面積',mul(a,b)+' '+t('m²','平方米'))
        step('The triangle takes up half','三角形佔一半',div(a*b,2,show));break
      case 'trapezium':
        step('Add the two parallel sides','上底加下底',add(a,b,n=>fmt(n,'m')))
        step('Two copies form a parallelogram','兩個相同梯形拼成平行四邊形',mul(a+b,c)+' '+t('m²','平方米'))
        step('One copy is half','一個梯形佔一半',div((a+b)*c,2,show));break
      case 'cuboid':case 'tank':case 'tankLeft':{
        const base=a*b,height=c-(d||0)
        if(kind==='tankLeft')step('Height still empty','還未注水部分的高度',sub(c,d,n=>fmt(n,'cm')))
        step('Area of the base','底面面積',a+' × '+b+' = '+fmt(base,'sqcm'))
        step('Volume equals base area times height','體積等於底面積乘高',base+' × '+height+' = '+fmt(base*height,'cube'))
        if(kind==='tank')step('Convert to litres','換算為公升',fmt(1000,'cube')+' = '+fmt(1,'litre'))
        if(kind==='tankLeft')step('Each cubic centimetre holds one millilitre','每一立方厘米可盛載一毫升',fmt(base*height,'cube')+' = '+fmt(base*height,'cap'))
        break
      }
      case 'circle':
        if(b){
          if(c)step('The radius is half the diameter','半徑是直徑的一半',div(2*a,2,n=>fmt(n,'cm')))
          step('Square the radius','把半徑自乘',mul(a,a))
          step('Use the circle area formula','用圓面積公式',t('π × radius × radius','π × 半徑 × 半徑'))
        }else{
          if(!c)step('Double the radius','半徑乘 2 得出直徑',mul(a,2,n=>fmt(n,'cm')))
          step('Use the circumference formula','用圓周公式',t('π × diameter','π × 直徑'))
        }
        break
      case 'stripe':
        step('Striped parts and all equal parts','條紋部分和全部等份',t('Striped '+a+' · Total '+b,'條紋 '+a+' 份 · 共 '+b+' 份'))
        step(c?'The bottom counts all the parts':'The top counts the striped parts',c?'分母是總份數':'分子是有條紋的份數',a+' / '+b);break
      case 'equiv':
        step('How many times as many parts?','分母變成原來的多少倍？',div(b*c,b))
        step('The numerator changes by the same factor','分子也乘以相同的數',a+'/'+b+' = '+a*c+'/'+(b*c));break
      case 'fraction':case 'fractionRest':case 'fractionPlus':case 'fractionTake':case 'fractionShare':case 'second':{
        const size=a/c,left=c-b,rest=['fractionRest','fractionShare','second'].includes(kind)
        step('Find one of the '+c+' equal parts','求 '+c+' 等份中的一份',div(a,c))
        if(rest)step('How many parts are left?','餘下多少份？',sub(c,b))
        const parts=rest?left:b
        step(rest?'Total left':'Count the chosen parts',rest?'餘下的總數':'所選部分的總數',mul(size,parts))
        if(kind==='fractionPlus')step('Light a few more','再點亮一些',add(size*b,d))
        if(kind==='fractionTake')step('Return some flags','扣除放回的旗',sub(size*b,d))
        if(kind==='fractionShare')step('Share among friends','平分給朋友',div(size*parts,d))
        if(kind==='second')step('Now take 1/'+d+' of what is left','再取餘下數量的 1/'+d,div(size*parts,d))
        break
      }
      case 'percent':case 'pctRest':case 'pctShare':case 'pie':{
        const pct=kind==='pctRest'?100-b:b
        if(kind==='pctRest')step('Percentage still lit','仍亮着的燈籠所佔的百分率',sub(100,b,percent))
        step('Write the percentage as a fraction','把百分數寫成分數',pct+'% = '+pct+'/100')
        step('Find that share of the total','計算這部分的數量',a+' × '+pct+' ÷ 100 = '+a*pct/100)
        if(kind==='pctShare')step('Share equally among the floats','平均分到各輛花車',div(a*pct/100,c))
        break
      }
      case 'toPct':
        step('Lit lanterns over all lanterns','亮着的燈籠佔總數的幾分之幾',a+' / '+b)
        step('Make the denominator 100','把分母化為 100',a+'/'+b+' = '+(a*100/b)+'/100');break
      case 'pieces':
        step('Use tenths of a metre','以 0.1 米為單位',t('Each piece · ','每段 · ')+b/10+' × 10 = '+b)
        step('Use the same unit for the rope','全條繩也用相同的單位',t('Whole rope · ','全條繩 · ')+a/10+' × 10 = '+a);break
      case 'strip':
        step('Count pieces of length 1/'+c+' m','求有多少段 1/'+c+' 米',mul(a,c))
        step('Group them '+b+' at a time','每 '+b+' 小段合成一條',div(a*c,b));break

      case 'sky':case 'pictogram':{
        const id=q.code
        const read=i=>step('Row '+names[i],names[i]+' 行',jumps(0,1,v[i]))
        if(id==='I-count')read(d)
        else if(id==='I-sum'||id==='I-compare'){read(d);read(e)}
        else{
          step('Count each row','逐行數',names.map((name,i)=>name+' · '+v[i]).join('     '))
          if(id==='I-extreme')step('Compare from least to most','由少至多比較',[a,b,c].sort((x,y)=>x-y).join(' < '))
          if(id==='I-all')step('Combine the first two rows','合計頭兩行',add(a,b))
        }
        break
      }
      case 'bars':case 'duo':{
        const code=q.code
        const one=(index,offset=0)=>{
          const where=kind==='bars'?'':offset?t(' · Pier',' · 碼頭'):t(' · Hill',' · 山頂')
          const value=v[index+1+offset]
          step('Read '+names[index]+where,'讀取 '+names[index]+where,mul(value/a,a))
        }
        if(code==='I-duoPair'){one(j);one(k,3)}
        else if(code==='I-duoGap'||code==='I-duoBoth'){one(j);one(j,3)}
        else if(code==='I-duoAll'||code==='I-combine')for(let team=0;team<3;team++)one(team,kind==='duo'?3:0)
        else if(code==='I-duoRead'||code==='I-read'){
          const target=kind==='duo'?j:e
          const count=result/a
          const which=kind==='bars'?'':result===v[target+1]?t(' · Hill',' · 山頂'):t(' · Pier',' · 碼頭')
          const label=names[target]+which
          step('One small interval','每一小格',t('1 step = '+a,'1 格 = '+a))
          step(label+' · Count from left to right',label+' · 由左至右逐格數',jumps(0,a,count))
        }else{
          one(e)
          if(code==='I-target')step('Find how many more','還欠多少',f+' − '+v[e+1]+' = □')
          else one(f)
        }
        break
      }
      case 'line':
        if(q.code==='I-mean'){
          step('Read all three nights','讀出三晚的數值',[b,c,d].join(' · '))
          step('Total for three nights','三晚的總數',[b,c,d].join(' + ')+' = '+(b+c+d))
          step('Share between three nights','平均分成三份',div(b+c+d,3))
        }else{
          step('Read night 1','第一晚',mul(b/a,a))
          step('Read night 3','第三晚',mul(d/a,a))
        }
        break
      case 'missingData':
        step('Total needed over three nights','三晚合共應有多少',mul(a,3))
        step('Total already counted','已知兩晚的總和',add(b,c))
        step('The missing night','第三晚',sub(3*a,b+c));break
      case 'sequence':{
        const s=c===1?2:0
        const l=a+b*s,h=l+b,delta=Math.abs(b)
        step('Find the step using two neighbours','選兩個相鄰的已知數，求出相差多少',sub(Math.max(l,h),Math.min(l,h)))
        step(b>0?'Add '+delta+' each time':'Take away '+delta+' each time',b>0?'每次加 '+delta:'每次減 '+delta,[a,a+b,a+2*b,a+3*b,a+4*b].join(' → '));break
      }
      case 'order':
        step(b?'Start at the right end':'Start at the left end',b?'從最右邊數起':'從最左邊數起',b?Array.from({length:9-a},(_,i)=>9-a-i).join(' ← '):jumps(0,1,a));break
      case 'shapes':{
        const targets=Array.from({length:b},(_,i)=>((i+d)%b*a)%b<a)
        const symbol=[t('Triangles','三角形'),t('Circles','圓形'),t('Squares','正方形')][c]
        let n=0
        step(symbol+' · Count from the left',symbol+' · 從左邊開始數',targets.map(hit=>hit?String(++n):'·').join('  '));break
      }
      case 'place':
        step('From left to right','從左至右',t('Hundreds · Tens · Ones','百位 · 十位 · 個位'))
        step('Line up the three digits','把數字逐個放好',String(a).split('').map((x,i)=>i===b?'[ '+x+' ]':x).join('    '));break
      case 'factor':
        step('Try making equal groups','嘗試平均分組',mul(a/b,b));break
      case 'multiple':
        step('Mark every jump','逐次標出落點',jumps(0,a,b));break
      case 'lcm':
        step('Times for the first kite','第一隻風箏閃亮的秒數',jumps(0,a,result/a))
        step('Times for the second kite','第二隻風箏閃亮的秒數',jumps(0,b,result/b));break
      case 'subst':
        step('Replace x with its value','代入 x 的數值',a+'x = '+a+' × '+b+' = '+a*b)
        step(c<0?'Now take away '+(-c):'Now add '+c,c<0?'再減去 '+(-c):'再加上 '+c,c<0?sub(a*b,-c):add(a*b,c));break
      case 'equation':
        step('Remove the loose bows','先扣除散裝的蝴蝶結',sub(c,b))
        step('Share equally between packs','平分到每一包',div(c-b,a));break
      case 'packExtra':
        step('Length per kite including the knot','每隻風箏連打結用的長度',div(a,b,show))
        step('Leave out the knot','扣除打結用的長度',sub(a/b,c,show));break
      case 'balance':
        step('Take '+c+'x from both sides','兩邊同減 '+c+'x',(a-c)+'x + '+b+' = '+d)
        step('Subtract '+b+' from both sides','兩邊同減 '+b,(a-c)+'x = '+(d-b))
        step('Divide both sides by '+(a-c),'兩邊同除以 '+(a-c),'x = '+(d-b)+' ÷ '+(a-c));break
      case 'undo':
        step('Undo subtraction first','先用加法還原','x ÷ '+c+' = '+a+' + '+b+' = '+(a+b))
        step('Undo division','用乘法還原','x = '+(a+b)+' × '+c);break
      default:throw Error('No worked method for '+kind)
    }
    return r
  }
  return Object.freeze({explain})
})()
;
// Messages and poses are two independent shuffle bags. They advance only on an accepted pick.
window.PhoenixCoach=(()=>{
  'use strict'
  const poses=[['nod','think','lean','heart'],['hop','wave','bounce','twirl'],['dance','leap','clap','sway']]
  const general=[
    [
      ['Let’s find the useful numbers.','一起找出有用的數字。'],
      ['We can still earn this feather.','這根羽毛仍然等着你。'],
      ['Let’s check what we need.','先看清楚題目問甚麼。'],
      ['One small step at a time.','一步一步來吧。'],
      ['Take your time. I’ll wait.','慢慢想，我等你。'],
      ['Let’s use the picture.','一起看看圖吧。'],
      ['Shall we check that choice?','一起檢查剛才選的答案吧。'],
      ['We can try another way.','我們換個方法試試。']
    ],[
      ['First try! A feather for you.','一次就答對，送你一根羽毛！'],
      ['That fits the question!','這個答案正合題意！'],
      ['You found it straight away!','一下子就找到了！'],
      ['You earned a feather!','你贏得一根羽毛！'],
      ['Yes! The numbers fit.','對了，數字都吻合！'],
      ['One more feather shines!','又有一根羽毛亮起來了！'],
      ['Ready for the sky!','準備好飛上天空了！'],
      ['You got that one right!','這一題你答對了！']
    ],[
      ['You kept trying. It worked!','你再接再厲，成功了！'],
      ['You found a way through!','你終於找到方法了！'],
      ['That change made it right.','改一改，這次對了！'],
      ['You earned this feather too!','這根羽毛也到手了！'],
      ['Another look paid off!','再看一次就解開了！'],
      ['You got there in the end!','你做到了，真有耐心！'],
      ['You tried again and solved it!','你再試一次，答對了！'],
      ['Good work checking again.','你肯再檢查，做得好！']
    ]
  ]
  // Fox, Owl, Otter, Platypus, Panda, Tortoise, Rabbit, Kangaroo, Koala and Bear.
  // Every row has two lines for a miss, a first answer and a recovery, in that order.
  const voices=[
    [
      ['My ears are up. Let’s look for clues.','我豎起耳朵，一起找線索。'],['Let’s follow one clue.','沿着一個線索找找看。'],
      ['Clue cracked, tail swishing!','解開了，我高興得搖尾巴！'],['You spotted the right trail!','你找對路了！'],
      ['You picked up the trail again!','你重新找到線索了！'],['That second hunt worked!','再找一找，終於找到了！']
    ],[
      ['I’ll turn my head for a closer look.','我轉轉頭，再仔細看看。'],['Let’s read it slowly together.','我們一起慢慢讀。'],
      ['Hoot! That’s the one.','咕咕，答對了！'],['A fine answer for my notebook.','我要把好答案寫進筆記簿！'],
      ['Hoot! You worked it out.','咕咕，你終於解開了！'],['That check deserves a wing clap!','你再檢查，我拍翼為你喝采！']
    ],[
      ['Let’s float for a moment.','先浮在水上想一想。'],['Paw in paw, let’s check.','手牽手，一起檢查。'],
      ['Splash! A clean dive.','噗通，一下就潛到了！'],['That deserves a happy splash!','我開心得拍起水花了！'],
      ['You dived back in and found it!','再潛一次，你找到了！'],['You paddled past the tricky bit!','你游過了難關！']
    ],[
      ['My bill found a clue.','我的嘴巴找到一個提示。'],['Let’s check below the surface.','我們再深入看看吧。'],
      ['My bill says yes!','我的嘴巴也說答對了！'],['You found it in one dive!','一潛下去就找到了！'],
      ['You turned around and found it!','回頭一看，你找到了！'],['A second dive brought a feather!','再潛一次，拿到羽毛了！']
    ],[
      ['One bite of bamboo at a time.','像吃竹子一樣，一口一口來。'],['Let’s sit and think together.','坐下來一起想想吧。'],
      ['Bamboo high five!','舉起竹子擊掌！'],['A happy panda roll for you!','我開心得打個滾！'],
      ['You came back for another bite!','你肯再試，做到啦！'],['A big panda hug for sticking with it!','你沒有放棄，熊貓給你一個擁抱！']
    ],[
      ['No race. We have time.','不用比快，慢慢來。'],['One careful step is enough.','先小心走一步就好。'],
      ['A steady step forward!','穩穩向前走一步！'],['A shell tap for that answer!','敲敲龜殼為你喝采！'],
      ['Slow and steady got us there!','一步一步，終於到了！'],['That extra step was worth it.','多走一步就成功了！']
    ],[
      ['Ears up. Let’s read it again.','豎起耳朵，再讀一次。'],['A small hop will do.','先輕輕跳一步吧。'],
      ['One hop, one feather!','跳一下，拿一根羽毛！'],['I’m all ears and happy hops!','我高興得蹦蹦跳！'],
      ['You hopped back and got it!','跳回去再試就對了！'],['That next hop landed just right.','再跳一次，剛剛好！']
    ],[
      ['Let’s plan the next jump.','先想好下一跳。'],['A clue for your pouch.','把提示放進小袋子吧。'],
      ['You landed on the answer!','準確跳到答案上了！'],['A feather for our pouch!','小袋裏又添了一根羽毛！'],
      ['You bounced back!','再跳一次就答對了！'],['You cleared that hurdle!','終於跳過難關了！']
    ],[
      ['Let’s look from my branch.','到我的樹枝上看一看。'],['A quiet pause might help.','先靜下來想想吧。'],
      ['Top of the gum tree!','爬到桉樹頂了！'],['A leafy high five!','舉起樹葉擊掌！'],
      ['You kept climbing to the answer!','你繼續爬，找到答案了！'],['You reached the next branch!','你再試就抓住下一根樹枝了！']
    ],[
      ['Let’s try it paw in paw.','牽着熊掌，一起試試。'],['Take a big bear breath.','像小熊一樣深呼吸。'],
      ['Paws up for that answer!','舉起熊掌為你喝采！'],['Right on the honey spot!','答對了，比蜜糖還甜！'],
      ['That brave retry worked!','勇敢再試，做到了！'],['A bear hug for trying again!','你肯再試，給你一個熊抱！']
    ]
  ]
  const bags=new Map(),last=new Map()
  function draw(id,group,items){
    let pool=bags.get(id)
    if(!pool?.length){
      pool=items.slice()
      for(let i=pool.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1))
        ;[pool[i],pool[j]]=[pool[j],pool[i]]
      }
      bags.set(id,pool)
    }
    const prev=last.get(group)
    if(pool.length>1&&pool.at(-1)===prev)pool.unshift(pool.pop())
    const item=pool.pop()
    last.set(group,item)
    return item
  }
  // The practice garden grows flowers. Keep the same shuffle cycle when changing modes.
  const garden=new Map([
    [general[0][1],['Your flower can still open.','你的小花還可以開放。']],
    [general[1][0],['A flower on the first try!','一次答對，小花開了！']],
    [general[1][3],['Look, a new bloom!','看，又開了一朵花！']],
    [general[1][5],['Your garden is growing.','小花園愈來愈美了。']],
    [general[2][3],['You helped it bloom!','你讓小花開放了！']],
    [voices[3][5],['A second dive found a bud!','再潛一次，找到花蕾了！']],
    [voices[6][2],['A happy hop for that flower!','小花開了，開心跳一跳！']],
    [voices[7][3],['A petal for my pouch!','小袋裏多了一片花瓣！']]
  ])
  const bright=new Map([
    [general[0][1],['Let’s look at the steps.','一起看看解題步驟。']],
    [general[1][0],['A star on your first try!','一次答對，星星亮了！']],
    [general[1][3],['You lit the way!','你照亮了前路！']],
    [general[1][5],['The sky is getting brighter!','天空愈來愈亮了！']],
    [general[2][3],['You fixed it. The light is back!','改對了，燈又亮了！']],
    [voices[3][5],['I can see the lights in the water!','看，水裏映着點點燈光！']],
    [voices[6][2],['One hop closer to the sky!','再跳一步，離天空更近了！']],
    [voices[7][3],['A little starlight for my pouch!','小袋裏多了一點星光！']]
  ])
  function react(outcome,speaker,training=false){
    const pose=draw('pose'+outcome,'lastPose',poses[outcome])
    const choices=[...(voices[speaker]||[]).slice(outcome*2,outcome*2+2),...general[outcome]]
    const id='voice'+outcome+'_'+speaker
    const pair=draw(id,'last'+outcome,choices)
    return {outcome,pose,message:((training==='sky'?bright.get(pair):training&&garden.get(pair))||pair)[+zh]}
  }
  // An equality that pupils can check themselves, using the value they actually chose.
  // Do not assume which mistake they made or mark a re-opened question a second time.
  function clue(q,pick){
    if(!q.options.includes(pick)||pick===q.answer)return q.hint
    const [type,a,b,c,d,e,f,,j,k]=q.model
    const formatted=(n,unit)=>PhoenixMath.format(n,unit,zh)
    const list=['A','B','C']
    const delta=q.answer-pick
    const val=n=>q.show(n)
    const no=(one,two,extra='')=>one+' ≠ '+two+(extra?' · '+extra:'')
    const product=(f,g)=>f+' × '+g+' = '+f*g
    switch(type){
      case 'missing':return no(val(pick)+' + '+val(a)+' = '+val(pick+a),val(b))
      case 'take':case 'seats':case 'stems':case 'gap':case 'gapD':case 'change':case 'cashGap':
        return no(val(pick)+' + '+val(b)+' = '+val(pick+b),val(a))
      case 'payD':return no(val(pick)+' + '+val(b+c)+' = '+val(pick+b+c),val(a))
      case 'join':case 'prices':case 'pricesD':
        if(pick===Math.abs(a-b))return T('That is the difference. We need both amounts together.','這是相差的數量。要把兩部分合起來。')
        if(pick<=Math.max(a,b))return T('Adding both amounts gives more than ','兩個正數相加，總和大於 ')+val(Math.max(a,b))+T('.','。')
        return no(val(pick)+' − '+val(a)+' = '+val(pick-a),val(b))
      case 'share':
        if(q.unit==='box')return no(product(pick,b),a,T('Count the shells in those boxes.','數出這些盒裏的貝殼。'))
        return no(product(pick,b),a)
      case 'unitPrice':case 'unitD':return no(val(pick)+' × '+b+' = '+val(pick*b),val(a))
      case 'maxBuy':{
        const dollars=n=>formatted(n,'dollars')
        const count=pick*b>a?pick:pick+1
        return count+' × '+dollars(b)+' = '+dollars(count*b)+(count*b>a?' > ':' ≤ ')+dollars(a)+
          (count*b>a?T(' · Over budget.',' · 超出了預算。'):T(' · We can afford another box.',' · 還可以多買一箱。'))
      }
      case 'full':case 'ceil':
        if(b*pick<a&&type==='ceil'||b*pick>a&&type!=='ceil')return product(pick,b)+(b*pick>a?' > ':' < ')+a
        if(b*pick<a)return T('One more full group fits. ','還可以多放一整組。')+product(pick+1,b)+' ≤ '+a
        if(pick>0&&b*(pick-1)>=a)return T('Try one fewer boat. ','試試少用一艘船。')+product(pick-1,b)+' ≥ '+a
        break
      case 'remainder':
        if(pick===Math.floor(a/b))return T('That counts the full groups. Look for the loose shells.','那是整組的組數。要數的是剩下的貝殼。')
        if(pick>=b)return T('A remainder must be smaller than ','餘數必須小於 ')+b+T('.','。')
        if(pick+q.answer===b)return T('That is how many more would fill the next group. Count the ones you have.','再加這麼多就可多分一組。數一數現有的餘數。')
        return no(Math.floor(a/b)+' × '+b+' + '+pick+' = '+(Math.floor(a/b)*b+pick),a)
      case 'order':
        if(pick===(b?a:9-a))return b?T('That position counts from the left. Start at the right edge.','這是從左邊數的位置。這題要由右邊開始。'):T('That position counts from the right. Start at the left edge.','這是從右邊數的位置。這題要由左邊開始。')
        break
      case 'ruler':
        if(a&&pick===a+b)return T('That is the end mark. The stem starts at '+a+' cm.','那是終點的刻度。竹枝由 '+a+' 厘米開始。')
        if(pick===b+1)return T('One space lies between two marks. Count the spaces.','兩條刻度線中間才是一格。數一數格數。')
        break
      case 'stripe':
        if(c&&pick===a)return T('That counts only the stripes. The bottom counts every equal part.','這是有斜紋的份數。分母要數全部等份。')
        if(!c&&pick===b)return T('That counts the whole strip. The top counts the striped parts.','這是全部份數。分子只數有斜紋的部分。')
        break
      case 'shapes':
        if(pick===b)return T('That counts every decoration. Pick out just the shape we need.','這是全部裝飾的數目。只數題目指定的形狀。')
        break
      case 'tiles':
        if(pick===a+1)return T('Count the tiles between the edges. The first edge is where you start.','數一數邊線之間的磚。第一條邊線是起點。')
        if(pick===a-1)return T('Include the last tile at the far end.','記得數到最末端的一塊磚。')
        break
      case 'shells':
        if(a>1&&pick===b)return T('That is one tray. Count every tray.','那是一盤的數量。每一盤都要數。')
        break
      case 'fraction':case 'fractionRest':case 'percent':case 'pctRest':case 'second':
        if(type!=='second'&&pick+q.answer===a)return T('That is the other part. Look at which group the question asks for.','那是另一部分的數量。看清楚題目問哪一部分。')
        if(type==='second'&&pick===a*(c-b)/c)return T('That is everything left. Now take 1/'+d+' of it.','那是全部餘下的數量。還要再取其中的 1/'+d+'。')
        if(pick>=a)return T('One part must be less than the whole.','這一部分比整體小。')
        break
      case 'factor':return a+' ÷ '+pick+T(' leaves ',' 的餘數是 ')+a%pick+T('.','。')
      case 'multiple':if(pick%a)return pick+' ÷ '+a+T(' leaves ',' 的餘數是 ')+pick%a+T('.','。')
        return no(pick+' ÷ '+a+' = '+pick/a,b,T('Check the jump number.','再看要跳多少次。'))
      case 'equation':return no(pick+' × '+a+' + '+b+' = '+(pick*a+b),String(c))
      case 'balance':return no(a+' × '+pick+' + '+b+' = '+(a*pick+b),c*pick+d+' = '+c+' × '+pick+' + '+d,T('Compare both sides.','比較兩邊的數值。'))
      case 'undo':if(pick%c===0&&pick>=b*c)return no(pick+' ÷ '+c+' − '+b+' = '+(pick/c-b),String(a))
        break
      case 'rectSide':return no(product(pick,b),String(a))
      case 'rect':if(pick===2*(a+b))return T('That is the perimeter. Count square metres inside.','這是周界。試數一數裏面有多少平方米。')
        break
      case 'border':if(pick===a*b)return T('That is the area. Trace the four sides.','這是面積。沿四邊走一圈吧。')
        break
      case 'tri':if(pick===a*b)return T('That is the whole rectangle. We need half.','那是整個長方形的面積。只需一半。')
        break
      case 'trapezium':if(pick===(a+b)*c)return T('That covers two copies of this shape.','這是兩個相同梯形的總面積。')
        break
      case 'speed':return no(product(pick,b)+T(' km',' 公里'),formatted(a,'km'))
      case 'duration':return no(product(pick,b)+T(' m',' 米'),formatted(a,'m'))
      case 'line':
        if(q.code==='I-mean')return no(product(pick,3),String(b+c+d))
        if(q.code==='I-line'&&pick===b+d)return T('That is the total. Read the first and last dots and find the difference.','這是總數。讀出首尾兩點的數值，再找差。')
        break
      case 'missingData':return no(pick+' + '+b+' + '+c+' = '+(pick+b+c),String(3*a))
      case 'calendar':
        if(pick===a)return T('That is the starting date. Move one square for each day.','這是起點日期。每隔一天移一格。')
        if((pick-a)*b<0)return b<0?T('We need an earlier date. Go back on the calendar.','要找較早的日期，在月曆往前推。'):T('We need a later date. Move on from today.','要找較後的日期，從今天往後數。')
        if(Math.abs(delta)===1)return T('Leave the starting day out of your count.','不要把起點那天也算進去。')
        break
      case 'coins':
        if(q.model.slice(1).includes(delta))return T('One more of the amounts in the picture would fit. Did you count every one?','圖中還有一個金額可以加上去。每一份都算了嗎？')
        if(pick<Math.max(...q.model.slice(1)))return T('One item alone is worth more. Start with the largest amount.','其中一個金額已經較大。從最大面額開始數。')
        break
      case 'board':
        if(pick===a-b)return T('That is after people get off. How many get on next?','這是有人下船後的人數。然後還有多少人上船？')
        if(pick===a+c)return T('Some passengers leave before the others get on.','有乘客下船後，其他人才上船。')
        break
      case 'groupsTake':case 'groupsPlus':case 'mixedD':
        if(pick===a*b)return type==='groupsTake'?T('That is the starting amount. Take away what we used.','這是原有數量。還要扣除用掉的。'):T('That covers the full groups. What else is there?','這是整組的總數。還有甚麼要加上去？')
        break
      case 'groups':
        if(pick===a+b)return T('That adds the two numbers. Each group gets the same amount.','這是兩數的和。每一組都有相同的數量。')
        if(pick===b)return T('That is one group. We need '+a+' groups.','那是一組，題目問 '+a+' 組共有多少。')
        break
      case 'takeShare':return no(pick+' × '+c+' + '+b+' = '+(pick*c+b),a)
      case 'joinTimes':
        if(pick===a+b)return T('That is the number of poles. How many lanterns go on each one?','這是柱的總數。每根柱掛多少盞燈籠？')
        if(pick===a+b*c||pick===a*c+b)return T('Every pole in both lanes needs lanterns.','兩條街的每根柱都要掛燈籠。')
        break
      case 'cost':case 'costD':case 'seconds':case 'pots':
        if(pick===a)return T('That is the amount for one. How many do we need?','那是一份的數量。要多少份呢？')
        if(pick%a===0)return no(val(pick)+' ÷ '+val(a)+' = '+pick/a,b,T('Check the number of groups.','再檢查組數。'))
        break
      case 'pay':case 'payManyD':
        if(pick===b*c)return T('That is the total price. What money comes back?','這是總價。應該找回多少錢？')
        return no(val(pick)+' + '+val(b*c)+' = '+val(pick+b*c),val(a))
      case 'metres':case 'millimetres':case 'metreRoute':case 'mass':case 'secondsTotal':
        if(pick===a+b)return T('Those numbers use different units. Match the units before adding.','兩個數的單位不同。先換成相同的單位再加。')
        if(delta===b)return T('The whole units are converted. Include the smaller amount too.','整數部分已換算。別忘了較小的部分。')
        break
      case 'water':return no(val(pick)+' + '+val(b)+' = '+val(pick+b),val(a*1000))
      case 'elapsed':
        if(a+pick<1440)return no(formatted(a,'time')+' + '+val(pick)+' → '+formatted(a+pick,'time'),formatted(b,'time'))
        break
      case 'shift':
        if((pick-a)*b<=0)return b>0?T('The finish comes later. Count on from the start.','結束時間較遲，從開始時間往後數。'):T('The start comes earlier. Count backwards from the finish.','開始時間較早，從結束時間倒數。')
        return no(formatted(Math.abs(pick-a),'min'),formatted(Math.abs(b),'min'),T('Check how long it lasts.','再檢查相隔多久。'))
      case 'breaks':
        if(pick===a*b)return T('That is only the shows. Include the breaks between them.','這是表演的總時間。別忘了中間的休息。')
        if(pick===a*(b+c))return T('That includes a break after the last show. Stop when the show ends.','這樣多算了最後一場之後的休息時間。表演結束便要停。')
        break
      case 'legs':
        if(pick===a+b+d)return T('The clock keeps going while the bird rests.','鳳凰休息時，時鐘也繼續走。')
        if(pick===a+b+c)return T('That is when the rest ends. Add the second flight.','這是休息結束的時間。再加上第二段飛行。')
        break
      case 'fracHour':
        if(pick===a*60+60)return T('The last part takes less than a full hour. Use '+b+' out of '+c+' equal parts.', '最後一段不足一小時。取 '+b+' 份，每份是一小時的 '+c+' 分之一。')
        if(pick===a*60+60/c)return T('That includes just one part of the last hour. Use '+b+' parts.','最後一小時只計了一份，要計 '+b+' 份。')
        if(pick>a*60)return T('Are the extra '+(pick-a*60)+' minutes equal to '+b+'/'+c+' of an hour?', '多出的 '+(pick-a*60)+' 分鐘是否等於 '+b+'/'+c+' 小時？')
        return T('Include the fraction of an hour too.','別忘了不足一小時的部分。')
        break
      case 'gate':
        if(pick===2*(a+b))return T('That goes all the way round. Leave room for the gate.','這是完整的周界，要留出門口。')
        break
      case 'parallel':
        if(pick*2===a*b)return T('This is a parallelogram. Use the full rectangle after sliding the end piece.','這是平行四邊形。平移一端後，用整個長方形的面積。')
        break
      case 'cuboid':
        if([a*b,a*c,b*c].includes(pick))return T('That matches one face. Include the third length to find the volume.','這只算了一個面的面積。體積還要乘第三個長度。')
        break
      case 'tank':
        if(pick===a*b*c*10||pick===a*b*c/10)return T('Check the decimal point. 1 L = 1000 cubic centimetres.','看看小數點的位置。1 公升等於 1000 立方厘米。')
        if(pick===a*b*10)return T('Use the height of the water tank too.','水箱的高度也要用上。')
        break
      case 'tankLeft':
        if(pick===a*b*c)return T('That is the full tank. Some water is already inside.','這是整個水箱的容量。裏面已經有水了。')
        if(pick===a*b*d)return T('That is the water already inside. Find the empty part.','這是已有的水量。要計算空的部分。')
        break
      case 'circle':
        if(b&&pick===628*a)return T('That number matches the rim. Find the area inside.','這個數是圓周。題目問圓內的面積。')
        if(!b&&pick===314*a)return T('The rim formula uses the diameter, twice the radius.','圓周公式用直徑，即半徑的兩倍。')
        break
      case 'equiv':return T('The bottom changes from '+b+' to '+(b*c)+'. Use the same multiplier on '+a+'.','分母由 '+b+' 變成 '+(b*c)+'。分子 '+a+' 也要乘以相同的數。')
      case 'fractionPlus':case 'fractionTake':
        if(pick===a*b/c)return type==='fractionPlus'?T('That is the first group. More lanterns were lit.','這是第一批。之後又點亮了一些燈籠。'):T('That is the first group. Some flags were put back.','這是起初的數量，之後放回了一些旗。')
        break
      case 'fractionShare':
        if(pick===a*(c-b)/c)return T('That is all the shells to share. Find one friend’s share.','這是要分的貝殼總數。每位朋友分到多少？')
        break
      case 'pctShare':
        if(pick===a*b/100)return T('That is for all the floats. Find the number on each one.','這是所有花車的總數。要找每輛花車的數量。')
        break
      case 'toPct':
        if(pick+q.answer===100)return T('That is the unlit percentage. Which lanterns are lit?','那是未亮的百分率。哪些燈籠亮了？')
        break
      case 'sale':case 'save':
        if(pick+q.answer===100*a)return type==='save'?T('That is the amount you pay. How much do you save?','這是實付金額。你省下多少？'):T('That is the discount. How much do you pay?','這是節省的金額。實付多少？')
        break
      case 'delivery':
        if(delta===100*d)return T('That covers the fruit. Add delivery at the end.','這是水果的總價。最後還要加運費。')
        break
      case 'avgSpeed':return no(product(pick,b+d)+T(' km',' 公里'),formatted(a+c,'km'))
      case 'flight':
        if(pick===a*b)return T('The speed is per hour. The time is in minutes.','速率是每小時的距離，但時間以分鐘表示。')
        break
      case 'pieces':return no(product(pick,b),a,T('Count in units of 0.1 m.','以 0.1 米為單位。'))
      case 'strip':return no(product(pick,b),a*c,T('Count units of 1/'+c+' m.','用 1/'+c+' 米作單位來數。'))
      case 'packExtra':return no('('+pick+' + '+c+') × '+b+' = '+(pick+c)*b,a)
      case 'place':{
        const pos=String(a).indexOf(String(pick))
        if(pos>=0&&pick<10)return T('That digit is in the '+['hundreds','tens','ones'][pos]+' place.','這是'+['百','十','個'][pos]+'位的數字。')
        break
      }
      case 'sequence':
        if([a,a+b,a+2*b,a+3*b,a+4*b].includes(pick))return T('That label is already on a kite. Keep the same step.','這個數已在風箏上。每次要相差相同的數。')
        break
      case 'lcm':
        if(pick%a||pick%b){
          const number=pick%a?a:b
          return T('At '+pick+' seconds, the kite flashing every '+number+' seconds is between flashes.',pick+' 秒時，每 '+number+' 秒閃一次的風箏還未到下一次閃亮。')
        }
        return T('Both flash then. Can you find an earlier match?','那時兩隻都會閃亮。試找更早的相遇時間。')
      case 'subst':
        if(pick===a*b)return T('That is the value of '+a+'x. Use the last part of the expression too.','這是 '+a+'x 的值。還有算式最後的一步。')
        break
      case 'sky':case 'pictogram':
        if(q.code==='I-count'&&[a,b,c].includes(pick))return T('That matches a different row. Follow row '+list[d]+'.','另一行才有這個數目。請看 '+list[d]+' 行。')
        if(q.code==='I-extreme'&&[a,b,c].includes(pick))return q.answer>pick?
          T('Row '+list[[a,b,c].indexOf(pick)]+' has that many. Another row has more.','這是 '+list[[a,b,c].indexOf(pick)]+' 行的數量。還有一行更多。'):
          T('Row '+list[[a,b,c].indexOf(pick)]+' has that many. Another row has fewer.','這是 '+list[[a,b,c].indexOf(pick)]+' 行的數量。還有一行更少。')
        if(q.code==='I-sum'&&pick===Math.abs(q.model[d+1]-q.model[e+1]))return T('That is the difference. Count the two rows together.','那是相差的數量。這裏要合計兩行。')
        if(q.code==='I-sum'&&pick===a+b+c)return T('That counts all three rows. We need just two.','這是三行的總數。題目只問兩行。')
        if(q.code==='I-all'&&[a+b,b+c,c+a].includes(pick))return T('That counts two rows. Include one more row.','這是兩行的總數。還要加上另一行。')
        if(q.code==='I-compare'&&pick===q.model[d+1]+q.model[e+1])return T('That is the total. Pair up the stars and count the extras.','這是總數。把星星配成對，再數多出來的。')
        break
      case 'bars':
        if(q.code==='I-read'&&a>1&&pick===q.answer/a)return T('You have the number of steps. Each step stands for '+a+'.','你已數出格數。每一格代表 '+a+'。')
        if(q.code==='I-gap'&&pick===q.model[e+2]+q.model[f+2])return T('That counts both bars together. How much longer is one bar?','這是兩條棒的總數。它們相差多少？')
        if(q.code==='I-pair'&&pick===Math.abs(q.model[e+2]-q.model[f+2]))return T('That is the difference. The two teams counted on different nights. Add the bars.','這是相差的數量。兩隊分別在不同晚上觀測，把兩棒的數值相加。')
        if(q.code==='I-combine'&&[b+c,c+d,b+d].includes(pick))return T('That matches two bars. Include the third.','這是兩棒的總和，還要加上第三棒。')
        if(q.code==='I-target'&&pick===f)return T('That is the target. Take away the number already counted.','這是目標。請扣除已數到的數量。')
        if(q.code==='I-target'&&pick===q.model[e+2])return T('That is the current number. How far is it from the target?','這是現有數量。距離目標還有多少？')
        break
      case 'duo':{
        const hill=q.model[j+2],pier=q.model[j+5]
        if(q.code==='I-duoRead'&&[hill,pier].includes(pick))return q.answer===hill?
          T('That is the pier count. Use the solid bar for the hill.','這是碼頭的數量。山頂要看實色棒。'):
          T('That is the hill count. Use the striped bar for the pier.','這是山頂的數量。碼頭要看斜紋棒。')
        if(q.code==='I-duoGap'&&pick===hill+pier)return T('That is both visits together. Compare the right ends of the bars. How far apart are they?','這是兩次的總數。看兩條棒的右端，相差多少？')
        if(q.code==='I-duoPair'){
          if(pick===hill+q.model[k+2])return T('That adds two solid bars. Look for the striped bar in '+list[k]+'.','這是兩條實色棒的總和。看看 '+list[k]+' 組的斜紋棒。')
          if(pick===pier+q.model[k+5])return T('That adds two striped bars. Look for the solid bar in '+list[j]+'.','這是兩條斜紋棒的總和。看看 '+list[j]+' 組的實色棒。')
          if(pick===hill+pier)return T('That adds both bars from '+list[j]+'. The second bar is from '+list[k]+'.','這是 '+list[j]+' 組兩棒的總和。第二條棒要看 '+list[k]+' 組。')
          return T('Use the solid bar in '+list[j]+' and the striped bar in '+list[k]+'.','讀出 '+list[j]+' 組實色棒和 '+list[k]+' 組斜紋棒的數值。')
        }
        if(q.code==='I-duoAll'&&pick===b+c+d)return T('That adds the hill counts. Use only the striped bars for the pier.','這是山頂的總數。碼頭只看斜紋棒。')
        if(q.code==='I-duoBoth'&&pick===Math.abs(hill-pier))return T('That is the difference. Include both counts.','這是相差的數量。請把兩次的數量相加。')
        break
      }
      case 'pie':
        if(pick+q.answer===a)return T('That counts the part after midnight. Use the other sector.','那是午夜後的數量。請看另一個扇形。')
        break
      case 'clock':
        if(b!==0&&pick===a)return T('That is the clock now. Move the hands for the time in the question.','這是鐘面現在的時間。按題意把指針移動。')
        if(!b&&pick%60===a%60)return T('Your minutes match. Check the short hand.','分鐘正確，再看短針。')
        if(!b&&Math.floor(pick/60)===Math.floor(a/60))return T('Your hour matches. Check the long hand.','小時正確，再看長針。')
        break
    }
    return q.hint
  }
  return Object.freeze({react,clue})
})()
;
// The Adventure wrapper already scopes localStorage to the active pupil, including test mode.
// Records for different grades are independent. A cupboard is a view over the best flights.
window.PhoenixKeep=(()=>{
  'use strict'
  const M=PhoenixMath
  const own=suffix=>key+'.phoenix189.'+suffix
  const flight=(c,y)=>'p'+y+'.c'+c
  const backed=new Map(),temporary=new Map()
  const unreadable=Symbol('unreadable')
  let overview=null
  const invalidate=()=>{overview=null}
  function readDisk(id){
    try{return localStorage.getItem(own(id))}catch{return unreadable}
  }
  function cached(id,raw,valid){
    if(backed.get(id)?.raw===raw)return backed.get(id)
    let body=null,bad=false
    if(typeof raw==='string'){
      try{
        if(!raw||raw.length>2048)throw Error('bad length')
        body=JSON.parse(raw)
        if(!valid(body))throw Error('unrecognised progress')
      }catch{bad=true;body=null}
    }
    const entry={id,raw,body,bad}
    backed.set(id,entry)
    return entry
  }
  function known(id,check){
    const hold=temporary.get(id)
    const raw=hold?hold.raw:readDisk(id)
    return cached(id,raw,check)
  }
  // A journey is inside the active pupil's namespace. The five and seven
  // collections are both permanent and grade-independent. Journeys are per grade.
  const journeyId=(k,y)=>'sky.'+k+'.'+y
  function eligible(k,refresh=false){
    if(!SkyMath.valid(k))return false
    if(k==='d'){
      const stones=VillageMyth.collection()
      return stones.length===5&&stones.every((s,i)=>s&&s.element===i)
    }
    if(refresh)invalidate()
    return count().full
  }
  function journey(k,y=year){
    if(!SkyMath.valid(k)||!M.gradeOK(y))throw RangeError('Unknown sky')
    const slot=known(journeyId(k,y),value=>SkyMath.inspect(value,y,k))
    if(slot.body&&!slot.progress)slot.progress=SkyMath.status(slot.body)
    return slot
  }
  function skyProgress(k){
    if(!eligible(k))return null
    const grades=Array.from({length:6},(_,i)=>journey(k,i+1))
    const wins=grades.filter(r=>r.progress?.has).map(r=>r.body.y)
    const paused=grades.filter(r=>r.body&&!r.progress.done&&!r.progress.ended).map(r=>r.body.y)
    return {slot:grades[year-1],wins,has:wins.length>0,grades,paused,started:grades.some(r=>r.body)}
  }
  function steer(slot,k,y,choice,restart=false){
    if(document.getElementById('changed16')||y!==year||!M.gradeOK(y)||!eligible(k,true))return null
    if(!slot||slot.id!==journeyId(k,y)||slot.raw!==journey(k,y).raw)return null
    let next
    if(choice==='start'){
      let seed=(Math.random()*4294967296)>>>0
      while(seed===slot.body?.seed||seed===slot.body?.best?.seed)seed=(seed+547)>>>0
      next=SkyMath.start(seed,y,k,slot.body,restart)
    }else if(slot.body&&!slot.progress.ended)next=SkyMath.advance(slot.body,choice)
    return next&&save(slot,next)?journey(k,y):null
  }
  function record(c,y=year){
    if(!M.gradeOK(y)||!M.colourOK(c))throw RangeError('Unknown colour or year')
    const slot=known(flight(c,y),value=>M.inspect(value,y,c))
    if(slot.body&&!slot.progress)slot.progress=M.status(slot.body)
    return slot
  }
  function setting(id){
    return known(id,n=>Number.isInteger(n)&&(id==='display'?n>=-1&&n<=7:id==='shelf'?n>=0&&n<=2:M.colourOK(n)))
  }
  function save(prev,value){
    // Check the exact record read by this scene before changing it. A stale tab never
    // restarts a completed flight or replaces a different player's newer answers.
    if(document.getElementById('changed16'))return false
    const {id}=prev,held=temporary.get(id)
    const rawNow=readDisk(id)
    const expected=held?held.raw:rawNow
    if(prev.raw!==expected&&expected!==unreadable){
      invalidate()
      return false
    }
    const base=held?held.base:prev.raw
    const preserve=prev.bad||held?.preserve
    const raw=JSON.stringify(value)
    if(raw.length>2048)return false
    if(!preserve&&rawNow!==unreadable){
      if(base!==rawNow&&!(base===unreadable&&rawNow===null)){
        // Another tab has the authoritative slot, or reading it was blocked at launch.
        // Reveal that slot after the conflict instead of showing the temporary replay again.
        temporary.delete(id)
        invalidate()
        return false
      }
      try{
        localStorage.setItem(own(id),raw)
        const confirmed=readDisk(id)
        if(confirmed!==unreadable&&confirmed!==raw&&confirmed!==rawNow){
          temporary.delete(id)
          invalidate()
          return false
        }
        if(confirmed===raw){
          temporary.delete(id)
          invalidate()
          return true
        }
      }catch{}
    }
    // Storage unavailable or a newer schema. Allow play in this tab without erasing it.
    temporary.set(id,{raw,base,preserve})
    invalidate()
    return true
  }
  function start(slot,c,y,restart=false){
    if(!M.gradeOK(y)||!M.colourOK(c)||slot.id!==flight(c,y))return null
    if(restart){
      if(y!==year||!slot.body||!slot.progress.ended)return null
    }else if(slot.body&&!slot.progress.done)return null
    let seed=Math.floor(Math.random()*4294967296)>>>0
    while(seed===slot.body?.seed||seed===slot.body?.best?.seed)seed=(seed+349)>>>0
    const next=M.start(seed,y,c,slot.body,restart)
    return next&&save(slot,next)?record(c,y):null
  }
  function answer(slot,choice){
    if(!slot?.body||!slot.progress||slot.progress.ended||slot.id!==flight(slot.body.c,slot.body.y))return null
    const next=M.advance(slot.body,choice)
    return next&&save(slot,next)?record(next.c,next.y):null
  }
  function river(y=year){
    if(!M.gradeOK(y))throw RangeError('Unknown year')
    const slot=known('parade'+y,obj=>M.parade.valid(obj,y))
    if(slot.body&&!slot.progress)slot.progress=M.parade.state(slot.body)
    return slot
  }
  function cross(slot,next){
    if(!M.parade.valid(next,next?.y)||slot.id!=='parade'+next.y)return null
    invalidate()
    if(!count().cups[next.leads[0]].has)return null
    if(JSON.stringify(next)===slot.raw){
      const current=river(next.y)
      return slot.raw===current.raw?current:null
    }
    return save(slot,next)?river(next.y):null
  }
  function landscape(){return setting('shelf').body??0}
  function setLandscape(next,shown){
    invalidate()
    if(!Number.isInteger(next)||next<0||next>2||!count().earned)return false
    const prev=setting('shelf')
    return (prev.body??0)===shown&&(next===shown||save(prev,next))
  }
  // The same pupil may leave a different string half-hung in each year.
  function lamps(sky,y=year){
    if(!M.gradeOK(y)||!Number.isInteger(sky)||sky<0||sky>2)throw RangeError('Unknown shelf')
    const slot=known('lights'+y+'.'+sky,obj=>M.lights.valid(obj,y,sky))
    if(slot.body&&!slot.progress)slot.progress=M.lights.state(slot.body)
    return slot
  }
  function light(slot,next){
    if(!M.lights.valid(next,next?.y,next?.sky)||slot.id!=='lights'+next.y+'.'+next.sky)return null
    invalidate()
    if(!count().earned||landscape()!==next.sky)return null
    if(JSON.stringify(next)===slot.raw){
      const current=lamps(next.sky,next.y)
      return slot.raw===current.raw?current:null
    }
    return save(slot,next)?lamps(next.sky,next.y):null
  }
  function visitor(){return setting('visitor').body??0}
  function invite(c){
    if(!M.colourOK(c))return false
    const prev=setting('visitor')
    return prev.body===c||save(prev,c)
  }
  function notice(){
    if([...temporary.values()].some(item=>item.preserve))return T('An older save could not be read. It is untouched. Keep this tab open for the new answers.','未能讀取原有紀錄，已保留原檔。請保持此分頁開啟，以保留新答案。')
    if(temporary.size||Array.from(backed.values()).some(e=>e.raw===unreadable))return T('Saving is unavailable. Keep this tab open to keep your new progress.','未能儲存。請保持此分頁開啟，以保留新進度。')
    if(Array.from(backed.values()).some(e=>e.bad))return T('One save could not be read. It will be kept untouched.','有紀錄未能讀取，將會保留原檔。')
    return ''
  }
  function count(){
    if(overview)return overview
    const cups=[]
    let earned=0,perfect=0,mask=0,firstWin=null,latest=null,lastAt=0,started=0,complete=0,high=0
    for(let i=0;i<7;i++){
      const wins=[],paused=[],grades=[]
      for(let y=1;y<=6;y++){
        const rec=record(i,y)
        if(!rec.body)continue
        const stat=rec.progress,best=rec.body.best
        const value={y,i,first:stat.first,best:stat.best,done:stat.done,ended:stat.ended,feathers:stat.feathers,at:best?.at||0}
        grades.push(value)
        if(!stat.done&&!stat.ended){paused.push(value);started++}
        if(best){complete++;high+=stat.best}
        if(stat.has)wins.push(value)
      }
      wins.sort((a,b)=>a.at-b.at||a.y-b.y)
      const best=wins.reduce((best,item)=>Math.max(best,item.best),-1)
      const has=wins.length>0
      const cup={i,wins,grades,paused,has,perfect:best===10,best:has?best:null,at:has?wins[0].at:0}
      cups.push(cup)
      if(has){
        earned++;mask|=1<<i
        if(cup.perfect)perfect++
        if(!firstWin||cup.at<firstWin.at)firstWin=cup
        if(cup.at>=lastAt){lastAt=cup.at;latest=cup}
      }
    }
    const full=earned===7
    cups.push({i:7,has:full,perfect:perfect===7,at:full?lastAt:0})
    const pref=setting('display').body
    const display=pref===-1?-1:cups[pref]?.has?pref:full?7:firstWin?.i??-1
    let lights=0
    if(earned)for(let y=1;y<=6&&lights<3;y++){
      const r=river(y)
      if(!r.body||!cups[r.body.leads[0]].has)continue
      lights=Math.max(lights,r.progress.prize?3:r.progress.count)
    }
    overview={cups,earned,perfect,mask,full,lights,display,visitor:visitor(),latest:latest?.i??0,started,complete,high}
    return overview
  }
  function display(n,showing){
    if(!Number.isInteger(n)||n< -1||n>7)return false
    const old=setting('display')
    invalidate()
    const now=count()
    if(showing!==undefined&&now.display!==showing)return false
    if(n>=0&&!now.cups[n]?.has)return false
    return old.body===n||save(old,n)
  }
  // If the last answer could only be kept in memory, coming back or choosing
  // Save again must be enough to restore it. Never require a new flight.
  function canRetry(){
    return [...temporary.values()].some(held=>!held.preserve)
  }
  function retry(){
    const status={restored:0,conflicts:0,left:0}
    if(document.getElementById('changed16'))return {...status,left:temporary.size}
    for(const [id,held] of [...temporary]){
      if(held.preserve)continue
      const now=readDisk(id)
      if(now===unreadable)continue
      if(now===held.raw){
        temporary.delete(id)
        backed.delete(id)
        invalidate()
        status.restored++
      }else if(now!==held.base&&!(held.base===unreadable&&now===null)){
        // A different save has priority. For example a backup was restored in a second tab.
        temporary.delete(id)
        backed.delete(id)
        invalidate()
        status.conflicts++
      }else{
        const ok=save({id,raw:held.raw,bad:false},JSON.parse(held.raw))
        if(!ok)status.conflicts++
        else if(!temporary.has(id))status.restored++
      }
    }
    if(status.restored||status.conflicts)reload()
    status.left=temporary.size
    return status
  }
  function reload(){
    invalidate()
    backed.clear()
  }
  addEventListener('storage',e=>{
    if(e.key===null||e.key.startsWith(own('')))reload()
  })
  addEventListener('pageshow',e=>{if(e.persisted)reload()})
  return Object.freeze({eligible,journey,skyProgress,steer,record,start,answer,river,cross,lamps,light,landscape,setLandscape,visitor,invite,count,display,notice,reload,canRetry,retry})
})()
;
// A bird returns to this arch each time the player leaves a challenge.
// Seven inlaid stones echo the trophy case, even when a different grade is open.
window.PhoenixPerch=(()=>{
  'use strict'
  const A=PhoenixArt,K=PhoenixKeep
  const name=()=>T('Phoenix Perch','鳳凰臺')
  function cue(){
    const s=K.count(),i=s.visitor
    const grade=s.cups[i].grades.find(row=>row.y===year&&!row.done&&!row.ended)
    if(grade)return T('Continue · '+grade.feathers+'/10 feathers','繼續 · '+grade.feathers+'/10 根羽毛')
    if(s.full)return T('Your Rainbow Cup','你的彩虹盃')
    if(s.earned)return T(s.earned+'/7 cups · Meet a bird',s.earned+'/7 座獎盃 · 找鳳凰')
    return T('9/10 or better wins a cup','答對至少 9 題贏獎盃')
  }
  const onSteps=(x,y)=>x>=1503&&x<=1626&&y>=622&&y<=698
  function install(){
    // On the patch of grass between the open market and the eastern path.
    for(const [x,y,size] of [[1621,661,.9],[1598,651,1.02],[1577,639,.87],[1554,629,.8]]){
      at(x,y,size,()=>{
        oval(0,2,17,9,'#b68357')
        oval(0,0,17,9,'#f8e0b9','#d8a66e',1.6)
        path('M-8 3Q-4-6 8-4Q7 .5 2 2L3 0L-1 2Z','#bc8062')
        line(-9,4,4,-2,'#b17854',1.1)
      })
    }
    obj(1554,612,.835,A.nest,153,38)
  }
  let cached,buffer
  function show(night,t){
    const {visitor:i,mask,lights}=K.count()
    // The player walks freely at the normal frame rate. The distant bird has a slower idle cycle.
    const frame=lively()?Math.floor(t*14):0
    const key=[i,mask,lights,frame,+night].join('/')
    if(!buffer){
      buffer=document.createElement('canvas')
      buffer.width=432;buffer.height=444
    }
    if(cached!==key){
      const before=g
      try{
        g=buffer.getContext('2d')
        g.setTransform(2,0,0,2,216,404);g.clearRect(-108,-202,216,222)
        g.lineJoin=g.lineCap='round'
        if(night){
          const r=g.createRadialGradient(0,-83,12,0,-83,101)
          r.addColorStop(0,'#ffeda67d');r.addColorStop(1,'#ffdc7b00')
          oval(0,-83,101,99,r)
        }
        A.visitor(i,mask,frame/14)
        // Players can recognise a completed parade on the map even after a new crossing.
        for(let j=0;j<lights;j++){
          const x=[-84,84,0][j],y=[-54,-54,-37][j]
          at(x,y,1,()=>{
            g.rotate(Math.sin(frame/13+j)*.09)
            line(0,-18,0,0,'#6a3930',2.4)
            PhoenixRiverArt.lantern(0,0,.55,true,j,false)
          })
        }
        if(night){
          for(let j=0;j<7;j++)if(mask&(1<<j)){
            const x=(j-3)*17,r=g.createRadialGradient(x,-9,0,x,-9,15)
            r.addColorStop(0,'#ffffcc6d');r.addColorStop(1,'#fff9a600')
            oval(x,-9,15,15,r)
          }
        }
        cached=key
      }finally{g=before}
    }
    g.drawImage(buffer,-108,-202,216,222)
  }
  function stamp(){
    const i=K.count().visitor
    at(0,-43,.506,()=>A.bird(i,.2))
  }
  return Object.freeze({install,name,cue,show,stamp,onSteps})
})()
;
// The two sides of the same harbour. Render the streets once per visit.
// The meeting game, night ride and saved picture share the same scenery and rewards.
window.PhoenixRiverArt=(()=>{
  'use strict'
  const P=PhoenixArt,D=VillageMythArt,turn=Math.PI*2
  const honey='#ffca55',paper='#fff9c8',pink='#ffa183',wine='#663138'
  function glow(x,y,r,c){
    const p=g.createRadialGradient(x,y,1,x,y,r)
    p.addColorStop(0,c)
    p.addColorStop(1,c.slice(0,7)+'00')
    oval(x,y,r,r,p)
  }
  function roof(x,y,s,ink,edge,light){
    at(x,y,s,()=>{
      path('M-32 0Q-9 -1 0 -20Q11 -2 32 0L27 5H-27Z',ink,'#251d4f',1.65)
      for(let i=-2;i<=2;i++)line(i*2,-9,i*9,1,edge,1.1)
      path('M-33 -3Q-28 2 -14 1H14Q28 2 33 -3',null,light,2.4)
      path('M-26 4H26',null,edge,2.5)
      for(let v of [-1,1]){
        oval(v*33,-3,1.5,1.5,light)
        line(v*26,4,v*26,11,'#d97042',1.1)
        oval(v*26,10,2.3,3,'#ffc257')
      }
    })
  }
  function tower(x,y,s,n,theme){
    const red=theme===0?'#954159':'#703554'
    const dark=theme===2?'#28305c':'#363366',slate=theme===0?'#666099':'#41457e'
    at(x,y,s,()=>{
      rect(-25,-5,50,7,1.5,'#362c5f')
      for(let j=0;j<n;j++){
        const z=-24*(j+1),a=21-j*2
        rect(-a,z,a*2,21,1,red,dark,2)
        rect(-a+4,z+4,a*2-8,12,1,grad(z,12,'#f68648','#ffdb67','#fff8bc'))
        for(let v of [-1,0,1])rect(v*(a-4)/2-1.3,z+4,2.6,13,0,red)
        line(-a+3,z+9,a-3,z+9,red,1.2)
        rect(-a-2,z+16,2*a+4,4,1,'#d3684b',dark,1.1)
        roof(0,z,(a+9)/30,dark,slate,'#f5b25f')
      }
      line(0,-n*24-9,0,-n*24-26,dark,2.5)
      oval(0,-n*24-26,3.6,3.6,honey,dark,1.7)
    })
  }
  const sky=[
    ['#523470','#bb5480','#ffaf6f','#ffe897','#954975','#593e72','#713761','#9f6092','#4c427e'],
    ['#212762','#574497','#b888bf','#ffc5b1','#665795','#423c78','#272c5f','#5c609d','#28376b'],
    ['#181c4c','#282963','#57529b','#e88daa','#544690','#303068','#142656','#354788','#132147']
  ]
  function town(horizon,depth,theme){
    const [a,b,c,d,far,near,shore,wave,base]=sky[theme]
    rect(0,0,600,horizon+1,0,grad(0,horizon,a,b,c,d))
    for(let j=0;j<58;j++){
      const x=(j*97+11)%595,y=(11+Math.round(j*j*1.71))%(horizon*.79)
      if(j%7===2)P.spark(x,y,.28+j%3*.08,'#ffe4a4')
      else oval(x,y,.7+j%5*.17,.7+j%5*.17,j%2?'#fffbe29c':'#ffa997cb')
    }
    const moonX=theme===0?385:theme===1?168:436,moonY=horizon*(theme===0?.51:.285)
    const r=Math.min(32,horizon*.175)
    glow(moonX,moonY,r*3,'#ffdb7a80')
    oval(moonX,moonY,r+6,r+6,'#ffe69c25','#fff4b15e',1.3)
    oval(moonX,moonY,r,r,grad(moonY-r,r*2,paper,theme===0?'#ffb35c':'#ffe195'))
    if(theme===1)oval(moonX-10,moonY-9,r*.83,r*.83,'#514592')
    P.cloud(moonX+23,moonY+r*.76,.72,'#ffe4d1ae')
    P.cloud(77,horizon*.43,1.49,c+'80')
    P.cloud(560,horizon*.32,1.06,c+'70')
    at(0,horizon,1,()=>{
      path('M0 -66Q48 -76 86 -46Q141 -80 186 -44Q220 -41 246 -25Q318 -57 367 -32Q447 -85 541 -45L600 -75V1H0Z',far)
      path('M0 -46Q47 -63 98 -30Q143 -46 193 -13Q237 -34 257 -20Q307 -28 337 -10Q438 -49 477 -28Q525 -60 600 -45V3H0Z',near)
      // A second row of small windows follows the foot of the hillside.
      for(let j=0;j<36;j++){
        const x=j*17,y=-12-(j*43)%15
        rect(x,y,17,-y,1,shore)
        for(let k=0;k<3;k++)if((j+2*k)%4)rect(x+2+5*k,y+4,2.5,4,.6,k%2?'#ffb556':'#ffe8aa')
        path('M'+x+' '+y+'l8 -5l9 5z',shore)
      }
      for(let v of [-1,1])at(300+v*300,0,1,()=>{
        g.scale(-v,1)
        for(let j=0;j<5;j++)tower(5+j*42,-1,.86-j*.093,j===1?3:j%2?2:1,theme)
        path('M0 -10Q57 2 123 -9Q170 -8 204 2L0 8Z',shore)
        for(let j=0;j<7;j++){
          oval(18+j*23,-5-(j*7)%10,12,6+j%3*2,base)
          oval(20+j*23,-8-(j*7)%10,5,1.7,wave)
        }
      })
      // An arched pedestrian bridge is silhouetted against the horizon.
      path('M164 2Q223 -36 300 -30Q377 -36 436 2L379 3Q303 -41 221 3Z',shore)
      path('M170 -4Q300 -67 430 -4',null,'#ee926a',2.3)
      for(let j=-7;j<=7;j++){
        const x=300+17*j,y=-35+j*j*.53
        line(x,y-2,x,y+6,shore,2.5)
        oval(x,y-2,2.3,2.5,'#ffdf73')
      }
    })
    rect(0,horizon,600,depth,0,grad(horizon,depth,wave,base))
    for(let j=0;j<102;j++){
      const x=(j*27.9+5)%586,y=horizon+2+j*j%Math.max(2,depth-3)
      line(x,y,x+5+j%19,y,(j%3?'#b8e4ff':'#f3acda')+'38',1+j%3)
    }
    for(let x of [45,126,220,298,391,472,555])for(let j=0;j<9;j++){
      const w=11+Math.sin(j*8+x)*6,offset=Math.sin(j+x)*7
      const y=horizon+3+j*j*.9
      if(y<horizon+depth)line(x-w+offset,y,x+w+offset,y,j<3?'#ffe6ab8f':'#ffb36d66',1.8+j%3)
    }
  }
  function lantern(x,y,k,lit,c,emblem,perfect=false){
    at(x,y,k,()=>{
      const [ink,shade,base,light,tint]=P.shades(c)
      if(lit)glow(0,0,44,tint+'c0')
      line(0,19,0,31,lit?honey:'#b57a65',2)
      path('M-3 28L-5 38L0 36L5 38L3 28Z',lit?'#ffb141':'#836175',wine,1.35)
      oval(0,26,3.5,3.4,lit?'#ffdd6b':'#ad8195',wine,1.3)
      const stroke=lit?'#7e303a':'#352244'
      oval(0,0,22,20,lit?grad(-21,42,base,light,tint,base,shade):grad(-21,42,'#735177','#463e67','#25345b'),stroke,2.5)
      oval(0,0,15,20,null,lit?ink+'72':'#ad7893',1.5)
      for(let v of [-1,1])rect(-11,v*19-3,22,6,2,lit?honey:'#ab7064',stroke,1.85)
      if(lit){
        oval(-7,-10,5,2,paper)
        if(emblem){
          oval(0,0,13,13,shade,'#fffbbe',1.8)
          at(0,0,.77,()=>P.sign(c,paper,ink))
        }else P.spark(0,-1,1.35,'#fffbd3')
        if(perfect){star(14,-15,10.8,'#7b4125');star(14,-15,8.7,'#ffdf63')}
      }else oval(0,0,8,8,null,'#c1999d',2)
    })
  }
  function chain(n,t,k=1){
    // Three lamps light in the same order as the three crossings.
    at(300,0,k,()=>{
      path('M-196 -5Q0 61 196 -5',null,'#351d40',4)
      path('M-196 -6Q0 59 196 -6',null,honey,1.7)
      for(let j=0;j<3;j++){
        const x=(j-1)*77,y=j===1?27:22
        at(x,y,1,()=>{
          g.rotate(.054*Math.sin(t*1.4+j*1.3))
          line(0,0,0,30,'#ffd582',2.2)
          oval(0,2,3,3,'#ffc942','#592537',1.25)
          lantern(0,34,1.02,n>j,[0,1,2][j],false)
        })
      }
    })
  }
  function glints(t,h){
    for(let j=0;j<9;j++){
      const x=15+j*68+5*Math.sin(j+t*.8),y=h+7+Math.cos(j*.79+t*.93)*5
      line(x,y,x+6+j*.94,y,'#fff5bfac',2+.7*Math.sin(t+j))
    }
  }
  function friends(i,e,t,k,y,win=false,x=86){
    const bob=3.4*Math.sin(t*2.1)
    at(x,y+bob,k,()=>{g.scale(-1,1);D.dragon(e,t,win)})
    at(600-x,y-bob,k*.95,()=>P.bird(i,t,win?'win':'rest',win?.62:0))
  }
  function welcome(i,e,t,count,perfect=false){
    glints(t,219)
    chain(count,t,1)
    for(let side of [0,1])at(side*600,0,1,()=>{
      if(side)g.scale(-1,1)
      oval(123,244,92,14,'#150f3ba3')
      path('M21 206Q63 231 225 209Q196 243 74 245Q39 241 21 206Z',grad(210,34,'#ee9045','#b84641','#64324c'),'#432044',3)
      path('M17 200Q79 227 218 206L231 204Q216 216 181 218Q72 230 23 210Z','#ffd585','#5b283f',3)
      for(let j=0;j<3;j++)oval(64+j*52,230-j,6,6,'#ffc964','#632e41',2)
      path('M19 207Q8 192 19 175Q40 192 25 209Z','#f17640','#552433',3)
      path('M24 204Q24 187 40 182Q41 201 24 206Z','#ffca4f','#833339',2.2)
      P.cloud(24,264,.94,'#85cdea')
      P.cloud(72,279,.89,'#cdf6ff')
    })
    friends(i,e,t,1.05,140,count===3,120)
    const y=166+3*Math.sin(2*t)
    glow(300,y,112,'#ffdd7992')
    const lit=count===3
    at(300,y,.79,()=>P.cup(i,true,perfect,t))
    if(lit)for(let j=0;j<5;j++)P.spark(240+30*j,y+Math.cos(3*j)*68,.65+.2*Math.sin(t*3+j),paper)
    for(let j=0;j<4;j++)P.spark(j<2?48:552,54+j%2*67,.7+.23*Math.sin(t*2+j),paper)
    line(270,242,330,242,'#ffbe759e',3.5)
    line(278,252,319,252,'#fff2acb0',2.5)
    line(292,264,329,264,'#ffbe75b0',2)
  }
  const road=[['#55edd4','#0c635b'],['#ffb35a','#893d2d']]
  function track(card){
    const div=card.parts<=20?card.parts:card.high%5===0?card.high/5:card.high%2===0?card.high/2:0
    rect(12,141,576,108,24,'#161f43f0','#ffda91',3.5)
    for(let j=0;j<2;j++){
      const y=170+49*j
      line(48,y,552,y,'#818eb3',15)
      line(48,y,552,y,'#424d79',10)
      if(div>0)for(let step=0;step<=div;step++){
        const x=48+504*step/div
        line(x,y-7,x,y+7,'#192343',1.7)
        if(card.parts<=10||step%5===0)oval(x,y,2.9,2.9,'#b4bcdb')
      }
    }
  }
  function crossing(i,e,t,card,pair,s){
    chain(s.count,t,.93)
    friends(i,e,t,.715,71,s.same,88)
    if(s.same)for(let j=0;j<6;j++)P.spark(174+50*j,113-5*Math.cos(j*17),.5+.16*Math.cos(t*3+j),paper)
    const ends=[48,552],ys=[170,219]
    const mark=[pair[0]<0?null:card.sun[pair[0]].n,pair[1]<0?null:card.moon[pair[1]].n]
    const points=mark.map((v,j)=>ends[j]+(j?-1:1)*(v||0)/card.high*504)
    if(mark[0]&&mark[1]&&!s.same){
      const [x,u]=[...points].sort((a,b)=>a-b),edge='#ffccc2'
      rect(x,165,u-x,60,2,'#ff887141')
      for(let k=x+1;k<=u;k+=6)line(k,194,Math.min(k+2,u),194,edge,3)
      line(x,177,x,213,edge,2.2);line(u,177,u,213,edge,2.2)
    }
    for(let j=0;j<2;j++){
      const x=points[j],y=ys[j],origin=ends[j],dir=j?-1:1
      const [lit,dark]=road[j]
      const count=mark[j]
      if(count){
        line(origin,y,x,y,dark,16)
        line(origin,y,x,y,lit,10)
        const parts=card.parts<=20?Math.round(card.parts*count/card.high):0
        for(let k=1;k<parts;k++){
          const a=origin+dir*504*k/card.parts
          line(a,y-5,a,y+5,dark,2.5)
          if(parts<=10)oval(a,y,1.55,1.55,paper)
        }
        if(Math.abs(x-origin)>44)at(origin+dir*25,y,1,()=>{
          g.scale(dir,1);path('M-6 -5L4 0L-6 5',null,dark,3.8)
        })
      }
      if(s.same&&!j)line(x,169,x,219,honey,5)
      glow(x,y,34,s.same?'#ffdd729b':lit+'6c')
      oval(x,y,16,16,dark,s.same?honey:lit,3.2)
      at(x,y,.89,()=>j?P.sign(i,paper,dark):D.rune(e,paper))
    }
    if(s.same){
      const x=points[0]
      glow(x,194.5,34,'#ffc756dd')
      P.spark(x,194,1.3,paper)
    }
  }
  // The boat itself is the souvenir. Its seven lamps and five stone sockets
  // illuminate only when their corresponding adventure record has been earned.
  function bow(e){
    const [dark,base,body,light,belly,ink]=D.colours[e]
    at(56,252,.84,()=>{
      // The dragon prow is a carving, with lacquer, gold inlay and a curved moustache.
      path('M34 72Q-15 36 5 -10Q39 -9 57 30L82 71Z',grad(0,70,body,base,dark),ink,4)
      path('M18 24L39 31L30 43L50 49L43 62',null,belly,4)
      path('M-5 5Q16 -19 15 -42L36 -29Q48 -43 49 -56Q67 -39 51 -18Q66 -17 69 -26Q73 -1 52 8L67 10Q53 29 27 20Z',grad(-51,72,'#fff79c','#ffb53c','#d04436'),wine,3.7)
      path('M-19 1L-42 -7Q-55 -6 -48 17L-32 28Q-16 32 -6 24Q11 38 27 18Q46 6 39 -15L17 -12L0 -23Z',grad(-18,47,light,body,base),ink,4)
      path('M-42 17Q-20 32 -2 14Q6 13 8 20Q-12 40 -38 29Z',belly,ink,3.8)
      path('M-9 -10Q-13 -34 3 -44Q5 -37 15 -35L22 -57Q32 -46 29 -29L10 -5Z',honey,wine,3.5)
      oval(4,1,13,12,paper,ink,3)
      oval(2,1,6.3,8,ink)
      oval(4,-3,2.5,2.4,'#fff')
      oval(-39,3,4,3,ink)
      path('M-32 7Q-21 -5 -16 8Q-11 21 4 15Q22 8 26 33',null,honey,3.6)
      path('M-12 -11Q-1 -4 18 -13L30 -15',null,wine,5)
      path('M-12 -13Q-2 -6 18 -16L30 -17',null,honey,3.5)
    })
  }
  function firework(c,x,y,k,t,j=0,p=1){
    const [,shade,base,light,top]=P.shades(c)
    // No flashes. A burst draws outwards and settles into a soft coloured rosette.
    at(x,y,k*(.24+.76*p),()=>{
      glow(0,0,78,light+'57')
      for(let n=0;n<18;n++)at(0,0,1,()=>{
        g.rotate(n*turn/18+j*.28)
        const r=46+8*Math.sin(n*turn/3)+Math.sin(1.8*t+4*n)*2
        const z=n%2?top:light
        line(0,18,0,r,z+'6e',6.2)
        line(0,19,0,r,z,2.95)
        oval(0,r+6,2,2,n%2?paper:top)
        if(n%3===1)P.spark(0,r+13,.54+.14*Math.sin(t*2+n),paper)
      })
      oval(0,0,16,16,shade,paper,2.3)
      at(0,0,1.07,()=>P.sign(c,paper,base))
    })
  }
  function parade(i,e,t,world,gems,marks,start=[-1,-1,-1]){
    const offset=3*Math.sin(t*1.55)
    const [edge,shade,base,light,top]=P.shades(i)
    if(world.full){
      for(let j=0;j<7;j++){
        g.beginPath()
        g.arc(300,347,278-j*7,3.37,6.056)
        g.strokeStyle=P.shades(j)[3]+'bc';g.lineWidth=7.5;g.stroke()
      }
    }
    for(let j=0;j<3;j++){
      const p=start[j]<0||!t?1:1-Math.pow(1-Math.min(1,Math.max(0,t-start[j])/.6),3)
      firework(marks[j],104+j*196,j===1?58:71,j===1?.79:1,t,j,p)
    }
    // Small floating lanterns farther down the river.
    for(let j=0;j<6;j++){
      const x=20+j*112+Math.sin(t*.79+j)*7,y=132+Math.sin(t*1.33+j*7)*6
      if(j>1&&j<4)continue
      at(x,y,1,()=>{
        glow(0,0,32,'#ffba5370')
        rect(-8,-13,16,21,5,grad(-12,20,'#fd613f','#ffc248','#fff6c3'),'#ae3938',1.35)
        oval(0,7,6,2.7,paper)
      })
    }
    glints(t,318)
    oval(300,377,220,15,'#090c2b87')
    at(0,offset,1,()=>{
      for(let j=0;j<3;j++){
        const x=249+51*j,y=135-(j%2)*13+3*Math.sin(t*1.6+j)
        glow(x,y,34,'#ffc76b4d')
        lantern(x,y,.74,true,[0,1,2][j],false)
      }
      for(let j=0;j<4;j++)at(510,293,.78,()=>{
        g.rotate(.19+j*.373)
        const tip=-94-j*6
        path('M0 18Q-35 -48 0 '+tip+'Q33 -52 0 18Z',grad(tip,-tip,top,light,base,shade),edge,2.8)
        line(0,-65,0,9,honey,3.7)
        oval(0,tip+27,8,15,shade,paper,2.15)
        oval(0,tip+24,3.5,7,honey)
      })
      rect(57,249,489,56,25,grad(249,56,'#ffc772','#b35b31','#663047'),wine,4)
      path('M76 254Q295 305 539 254L516 290Q304 330 95 280Z','#a95138','#f2ba5c',4)
      friends(i,e,t,1.02,208,false,153)
      at(300,220,.77,()=>P.cup(world.full?7:i,true,world.full?world.perfect===7:world.cups[i].perfect,t))
      bow(e)
      // Red-lacquer hull with scalloped rails, floorboards, cord and brass clips.
      path('M50 269Q270 296 551 263Q538 333 464 366Q296 386 129 366Q74 339 50 269Z',grad(268,110,'#ba4752','#892646','#411f47'),'#482040',4)
      path('M84 313Q291 343 516 310L492 344Q301 372 105 344Z',grad(323,37,'#1e5a6b','#237575','#19465d'),'#ffb245',3)
      path('M51 263Q278 288 551 258L543 272Q311 303 54 277Z',grad(259,31,paper,honey,'#cf6433'),wine,3)
      path('M95 342Q143 366 300 364Q448 366 505 342L480 364Q306 396 122 364Z',grad(345,24,'#fff19d','#ef8d2c'),'#703238',3)
      for(let j=0;j<7;j++){
        const x=96+j*68,y=277-1.37*(j-3)**2
        const prize=world.cups[j]
        line(x,y,x,y+22,honey,3)
        oval(x,y,4.5,4.5,paper,wine,2)
        lantern(x,y+24,.89,prize.has,j,true,prize.perfect)
      }
      for(let j=0;j<5;j++){
        const x=164+j*68,y=350-1.45*(j-2)**2
        oval(x,y,19,19,'#463351','#ffdb79',2.5)
        if(gems[j])at(x,y,.67,()=>D.stone(j))
        else at(x,y,.86,()=>D.rune(j,'#af8499'))
      }
      for(let side of [-1,1])at(300+side*300,383,1,()=>{
        if(side===1)g.scale(-1,1)
        path('M-12 -6C15 -49 64 -12 101 -48Q96 -21 81 -16Q117 -37 145 -21Q130 -22 121 -1Q94 23 -12 11Z','#5989cc','#1a3559',3)
        path('M-8 -15Q30 -50 59 -20Q93 -39 108 -32Q84 -22 92 -1Q127 -30 166 -11C148 -9 138 2 130 9Q76 6 48 19L-2 16Z','#6bcae1','#1b5084',2.7)
        path('M0 -13C42 -38 66 -10 44 1Q37 -16 6 -8M59 -6Q76 -36 105 -32Q86 -28 84 -6Q76 -19 59 -6M100 0Q128 -25 161 -13Q135 -15 117 0Z','#fff8d7')
        for(let j=0;j<3;j++)oval(97+j*39,-26-j%2*10,4-j*.4,3.8-j*.36,'#bdf9fc')
      })
    })
    for(let j=0;j<13;j++){
      const x=120+j*30+Math.sin(t+j)*5,y=394+8*Math.sin(j*.7+t*2)
      line(x-8,y,x+8,y,j%2?'#ffc46b':'#afdefe',2.6)
    }
    for(let j=0;j<7;j++)P.spark(28+j*89,372+Math.sin(j*6.68+t*.75)*31,.55+.22*Math.cos(t*2.5+j),paper)
  }
  return Object.freeze({town,welcome,track,crossing,parade,lantern,firework})
})()
;
// Phoenix Challenge, a village destination. All words follow the current language.
window.VillagePhoenix=(()=>{
  'use strict'
  const A=PhoenixArt,M=PhoenixMath,K=PhoenixKeep,D=PhoenixPictures,B=PhoenixCoach,H=VillageHome
  const colours=[
    ['Red','紅','Lantern Lane','燈籠街','Heart Cup','愛心盃',
      'Help me light the lanterns along this street.','和我一起點亮街上的燈籠吧！',
      'Every door has a light to guide friends home.','家家戶戶亮起燈籠，為朋友照亮回家的路。'],
    ['Orange','橙','Fruit Market','水果市場','Orange Blossom Cup','橙花盃',
      'Help me fill the fruit stalls before they open.','開市前，幫我把水果攤擺滿吧！',
      'The stalls are full. I saved you a sweet orange!','水果攤都擺滿了。我為你留了一個甜橙！'],
    ['Yellow','黃','Sun Tower','太陽鐘樓','Sun Cup','朝陽盃',
      'Can we wake the clock tower in time for the parade?','巡遊快開始了，一起叫醒鐘樓吧！',
      'The bell rings and the parade begins.','鐘聲響起，巡遊開始了。'],
    ['Green','綠','Bamboo Garden','竹園','Leaf Cup','翠葉盃',
      'Let’s help the flowers bloom under the bamboo.','一起讓竹林下的花兒開放吧！',
      'The bamboo has a border of bright flowers.','竹林四周開滿了鮮花。'],
    ['Blue','藍','Sailboat Bay','帆船灣','Wave Cup','海浪盃',
      'Can we help both crews raise their sails?','幫兩艘船的船員張起帆吧！',
      'Both boats are ready. The sea breeze is here!','海風吹來，兩艘船都準備好出發了！'],
    ['Indigo','靛','Star Observatory','觀星台','Moon Cup','月光盃',
      'Help me trace a path of stars to the moon.','和我一起點亮通往月亮的星光小徑吧！',
      'The stars now point the way to the moon.','星星連成了通往月亮的小徑。'],
    ['Violet','紫','Kite Festival','風箏節','Kite Cup','風箏盃',
      'The kites lost their bright bows. Let’s tie them back on.','風箏掉了彩色蝴蝶結，幫我逐一繫好吧！',
      'Look up! The kite tails are dancing in the breeze.','抬頭看！風箏尾在微風中飄揚。']
  ]
  const skills=[
    ['Adding and taking away','加法和減法','Equal rows and packs','等量排列和分組','Rows and two-step problems','等量排列和兩步計算','Multiplication and division','乘法和除法','Fractions of a quantity','求一個數的幾分之幾','Percentages','百分數'],
    ['Counting dollars','點算港幣','Prices and change','價錢和找續','Shopping in groups','購買多件貨品','Dollars and cents','元和角','Decimal prices','小數價錢','Discounts and bills','折扣和帳單'],
    ['Clocks and dates','時鐘和日期','Dates and minutes','日期和分鐘','Time intervals','時間間隔','Timetables','時間表','Journeys and breaks','行程和休息時間','Speed and distance','速率和距離'],
    ['Length and comparison','長度和比較','Centimetres and metres','厘米和米','Changing units','單位換算','Area and perimeter','面積和周界','Area and volume','面積和體積','Circles and capacity','圓形和容量'],
    ['Counting and comparing','點算和比較','Equal groups','等量分組','Groups and remainders','分組和餘數','Sharing and fractions','平分和分數','Sharing fractions','分配整體的幾分之幾','Fractions and division','分數和除法'],
    ['Counting stars','數星星','Pictograms','象形圖','Reading bar charts','閱讀棒形圖','Scales and totals','刻度和總數','Double bar charts','複式棒形圖','Charts and averages','統計圖和平均數'],
    ['Shapes and order','圖形和次序','Patterns and place value','規律和數位','Patterns and fractions','規律和分數','Factors and multiples','因數和倍數','Letters and numbers','字母和數字','Equations','方程']
  ]
  const title=()=>T('Phoenix Challenge','七彩鳳凰挑戰')
  const shelfName=()=>T('Phoenix trophies','鳳凰獎盃')
  const gradeName=y=>T('P'+y,'小'+'一二三四五六'[y-1])
  const short=i=>i===7?T('Rainbow','彩虹'):colours[i][+zh]
  const name=i=>short(i)+T(' Phoenix','鳳凰')
  const trophy=i=>i===7?T('Rainbow Cup','彩虹盃'):colours[i][4+(+zh)]
  const place=i=>colours[i][2+(+zh)]
  const subject=(i,y=year)=>skills[i][(y-1)*2+(+zh)]
  const activeFlight=()=>K.visitor()
  const earnedLabel=(n=K.count().earned)=>T(n+'/7 cups',n+'/7 座獎盃')
  function paletteLabel(i,gallery,world){
    const prize=world.cups[i]
    // The large cup has its own rule. Its star needs a star in every colour,
    // across grades. No one solves a separate ten-question rainbow flight.
    if(i===7){
      const note=prize.perfect?
        T('Gold star earned for all seven colours','集齊七色金星，已獲彩虹金星'):
        prize.has?T('Cup earned · '+world.perfect+' of 7 gold stars','已得獎盃 · 已集齊 '+world.perfect+'/7 顆金星'):
        T('Locked · '+world.earned+' of 7 colour cups','待解鎖 · 已獲 '+world.earned+'/7 座顏色獎盃')
      return trophy(7)+' · '+note
    }
    const label=gallery?short(i)+' · '+trophy(i):name(i)
    return label+' · '+(prize.perfect?T('Gold star · All 10 right on the first try','金星 · 10 題全部一次答對'):
      prize.has?T('Cup earned','已得獎盃'):T('Cup to earn','尚待解鎖'))
  }
  const countInfo=(rec)=>rec.progress&&!rec.progress.done&&!rec.progress.ended
    ?T('Continue · ','繼續 · ')+short(rec.body.c)+' · '+rec.progress.feathers+'/10':earnedLabel()
  const summary=()=>countInfo(K.record(activeFlight()))
  const nextColour=(i,world=K.count())=>{
    const choices=Array.from({length:7},(_,j)=>(i+j+1)%7)
    return choices.find(k=>!world.cups[k].has)??choices.find(k=>!K.record(k).body?.best)??choices.find(k=>!world.cups[k].perfect)??choices[0]
  }
  const homeRoute=()=>({fn:H.resume,label:H.label})
  const villageRoute=()=>({fn:()=>dlg.close(),label:()=>T('Village','村莊')})
  const focusId=id=>focusHere(document.getElementById(id))
  const put=(parent,tag,css,value='')=>{const node=el(tag,parent,value);node.className=css;return node}
  const item=(parent,css,value)=>put(parent,'div',css,value)
  const word=(parent,css,value)=>put(parent,'span',css,value)
  function control(parent,id,css,label,fn,pressed){
    const node=button(label,fn,parent,0,pressed)
    node.type='button'
    node.className=css
    if(id)node.id=id
    return node
  }
  function paint(root,i){
    const p=A.shades(i===7?5:i)
    for(const [key,index] of Object.entries({dark:0,hue:1,bright:2,silk:4,mist:7}))root.style.setProperty('--px-'+key,p[index])
  }
  function notice(root,extra=''){
    let msg=root.querySelector('.pxNotice')
    if(!msg){
      msg=put(root,'p','pxNotice')
      msg.role='status'
      root.prepend(msg)
    }
    msg.textContent=[extra,K.notice()].filter(Boolean).join(' ')
    if(K.canRetry()){
      const label=T('Try saving again','重新儲存')
      const intent=()=>T('Your progress is saved.','你的進度已儲存。')
      const spare=()=>T('Still unable to save.','暫時仍未能儲存。')
      const retry=control(msg,'pxSaveAgain','pxQuiet',label,()=>{
        if(!here(root)||document.getElementById('changed16'))return
        const outcome=K.retry()
        if(outcome.conflicts)return root.skyReturn191?root.skyReturn191():moved(activeFlight(),homeRoute())
        notice(root,outcome.left?spare():intent())
        const target=root.querySelector('#pxSaveAgain')
        if(target)focusHere(target)
        else{msg.tabIndex=-1;focusHere(msg)}
      })
      retry.type='button'
    }
    msg.hidden=!msg.textContent
    return msg
  }
  function focusHere(node){
    if(!node?.isConnected)return
    node.focus({preventScroll:true})
    const rect=node.getBoundingClientRect(),box=dlg.getBoundingClientRect()
    if(rect.top<box.top+8)dlg.scrollTop+=Math.floor(rect.top-box.top-8)
    else if(rect.bottom>box.bottom-12)dlg.scrollTop+=Math.ceil(rect.bottom-box.bottom+12)
  }
  let live=null
  function release(){
    if(!live)return
    const old=live
    live=null
    cancelAnimationFrame(old.raf)
    for(let fn of old.cleanups)fn()
    old.cleanups.length=0
    old.anim.clear()
    // Hand the backing stores to the browser immediately, including on rapid tablet taps.
    for(const c of old.root.querySelectorAll('canvas.pxArt'))c.width=0
    delete dlg.dataset.reaction
  }
  function page(heading,type,back,i,msg=''){
    const root=H.page(heading,'phoenix189',back.fn,back.label)
    const me=live={root,type,i,raf:0,cleanups:[],anim:new Set(),clock:performance.now()}
    root.classList.add('px189','px'+type)
    root.dataset.colour=i
    root.lang=zh?'zh-Hant':'en'
    paint(root,i)
    notice(root,msg)
    const freeze=()=>{
      cancelAnimationFrame(me.raf)
      me.raf=0
      if(live!==me||document.hidden)return
      for(const p of me.anim)p.draw(lively()?(performance.now()-me.clock)/1000:0)
      play(me)
    }
    document.addEventListener('visibilitychange',freeze)
    motion187.addEventListener?.('change',freeze)
    me.cleanups.push(()=>{
      motion187.removeEventListener?.('change',freeze)
      document.removeEventListener('visibilitychange',freeze)
    })
    return root
  }
  const here=root=>!!live&&live.root===root&&dlg.open&&root.isConnected
  function play(me=live){
    if(!me||me!==live||me.raf||!me.anim.size||!lively()||document.hidden)return
    const frame=now=>{
      me.raf=0
      if(!here(me.root)||document.hidden||!lively())return
      if(now-(me.last||0)>=50){
        me.last=now
        const t=(now-me.clock)/1000
        for(const p of me.anim){
          if(!p.canvas.isConnected)me.anim.delete(p)
          else if(p.canvas.getBoundingClientRect().bottom>=0&&p.canvas.getBoundingClientRect().top<=innerHeight)p.draw(t)
        }
      }
      if(me.anim.size)me.raf=requestAnimationFrame(frame)
    }
    me.raf=requestAnimationFrame(frame)
  }
  function picture(parent,w,h,draw,cls='',alt='',animated=false){
    const canvas=art(parent,w,h,()=>draw(0))
    canvas.className='pxArt '+cls
    if(alt){
      canvas.removeAttribute('aria-hidden')
      canvas.role='img';canvas.ariaLabel=alt
    }
    if(animated&&live){
      const ctx=canvas.getContext('2d')
      const p={canvas,draw(t){
        const before=g
        ctx.save()
        try{
          g=ctx
          ctx.clearRect(0,0,w,h)
          draw(t)
        }finally{ctx.restore();g=before}
      }}
      live.anim.add(p)
      play()
    }
    return canvas
  }
  // Reuse only the static palette drawings. The large bird and the feather row stay animated.
  const stamps=new Map()
  function icon(parent,i,cup=false,won=true,perfect=false){
    const key=cup?'cup'+i+(won?(perfect?'star':'plain'):'lock'):'bird'+i
    let image=stamps.get(key)
    if(!image){
      image=art(document.createDocumentFragment(),92,90,()=>{
        at(46,cup?45:43,cup?.49:.39,()=>cup?A.cup(i,won,perfect):A.bird(i,.67))
      })
      stamps.set(key,image)
    }
    return picture(parent,92,90,()=>g.drawImage(image,0,0,92,90),'pxIcon')
  }
  function portalAction(parent,id,handler,detail=summary()){
    const i=activeFlight()
    const b=H.artButton(parent,id,title(),detail,handler,()=>at(0,-1,.283,()=>A.bird(i,.57)))
    b.classList.add('pxPortal')
    return b
  }
  function language(parent,redo){
    const btn=control(parent,'pxLanguage','pxQuiet',T('中文','English'),()=>{
      zh=!zh
      ui()
      redo()
      focusId('pxLanguage')
    })
    btn.lang=zh?'en':'zh-Hant'
    btn.ariaLabel=T('切換至繁體中文','Switch to English')
    return btn
  }
  function grades(parent,redo){
    const choose=put(parent,'select','pxYears')
    choose.id='pxGrade';choose.ariaLabel=T('Choose a year','選擇年級')
    for(let y=1;y<7;y++)put(choose,'option','',gradeName(y)).value=y
    choose.value=year
    choose.onchange=()=>{
      const y=Number(choose.value)
      if(!M.gradeOK(y)||y===year)return
      year=y;loadRound();ui();redo()
      focusId('pxGrade')
    }
    return choose
  }
  function palette(parent,which,gallery,change,options){
    const world=K.count()
    const strip=item(parent,'pxPalette')
    strip.setAttribute('role','group')
    strip.ariaLabel=gallery?shelfName():T('Choose a phoenix','選擇鳳凰')
    const tabs=[]
    for(let j=0;j<(gallery?8:7);j++){
      const prize=world.cups[j]
      const rec=gallery?null:K.record(j),busy=rec?.progress&&!rec.progress.done&&!rec.progress.ended
      const id='px'+(gallery?'Cup':'Bird')+j
      const pick=control(strip,id,'pxPick','',()=>{
        if(which!==j)change(j)
        focusId(id)
      },j===which)
      tabs.push(pick)
      paint(pick,j)
      pick.dataset[gallery?'cup':'bird']=j
      pick.ariaLabel=paletteLabel(j,gallery,world)+(busy?T(' · In progress, '+rec.progress.feathers+' of 10 solved',' · 挑戰中，已解開 '+rec.progress.feathers+'/10 題'):'')
      icon(pick,j,gallery,prize.has,prize.perfect)
      word(pick,'pxWord',short(j))
      if(prize.has)word(pick,'pxWon',prize.perfect?'★':'✓').ariaHidden='true'
      if(busy){
        const mini=word(pick,'pxTickBar')
        word(mini,'').style.width=Math.max(8,rec.progress.feathers*10)+'%'
      }
    }
    if(!gallery){
      const b=control(strip,'pxShelf','pxShelf','',options)
      tabs.push(b);b.ariaLabel=shelfName()+' · '+earnedLabel()
      const i=world.full?7:world.earned?world.latest:which
      icon(b,i,true,true,world.cups[i].perfect)
      word(b,'pxWord',T('Cups','獎盃')+' '+world.earned+'/7')
    }
    strip.onkeydown=e=>{
      if(e.altKey||e.metaKey||e.ctrlKey)return
      const pos=tabs.indexOf(e.target)
      if(pos<0)return
      const cols=Math.max(1,tabs.filter(x=>x.offsetTop===tabs[0].offsetTop).length)
      const at={ArrowLeft:pos-1,ArrowRight:pos+1,ArrowUp:pos-cols,ArrowDown:pos+cols,Home:0,End:tabs.length-1}[e.key]
      if(typeof at!=='number')return
      e.preventDefault()
      focusHere(tabs[(at+tabs.length)%tabs.length])
    }
    return strip
  }
  function greeting(root,heading,i,redo,allowGrade=false){
    const bar=item(root,'pxTop')
    const words=item(bar,'pxTitle')
    put(words,'strong','',heading)
    if(i<7&&allowGrade)put(words,'small','',subject(i))
    if(allowGrade)grades(bar,redo)
    language(bar,redo)
    return bar
  }
  function hall(i=activeFlight(),prev,caption,message=''){
    if(!M.colourOK(i))i=0
    const route=prev?{fn:prev,label:caption||H.label}:villageRoute()
    lobby(i,route,message)
  }
  function lobby(i,route,message=''){
    const restored=K.retry()
    if(restored.conflicts&&!message)message=T('A newer save was found. Here is the latest progress.','找到較新的紀錄，這是最新進度。')
    K.invite(i)
    const again=()=>lobby(i,route)
    const root=page(title(),'Lobby',route,i,message)
    const world=K.count(),slot=K.record(i),s=slot.progress,ongoing=s&&!s.done
    const artArea=item(root,'pxScene')
    picture(artArea,480,220,t=>A.scene(i,t,s?.feathers||0,s?.won?'win':'rest'),'pxMural',name(i)+T(' at ','在')+place(i),true)
    const cap=item(artArea,'pxCaption')
    put(cap,'strong','',place(i))
    word(cap,'',T((s?.feathers||0)+'/10 feathers',(s?.feathers||0)+'/10 根羽毛'))
    const pick=item(root,'pxChoose')
    greeting(pick,name(i),i,again,true)
    if(world.full)skyLink(pick,'p',again,title)
    palette(pick,i,false,j=>lobby(j,route),()=>gallery(world.cups[i].has?i:world.earned?world.latest:i,route,again,title))
    const actions=item(root,'pxActions')
    const mission=item(root,'pxMission')
    put(mission,'p','pxLine',colours[i][(s?.done?8:6)+(+zh)])
    const help=item(mission,'pxGoal')
    help.id='pxWinRule'
    icon(help,i,true,true,world.cups[i].perfect)
    const block=item(help,'pxGoalWords')
    put(block,'strong','',!world.cups[i].has?trophy(i):trophy(i)+T(' · Earned',' · 已獲得'))
    const missed=ongoing&&s.ended
    put(block,'span','',missed?T('Two misses. Restart to try for the cup.','已答錯兩題。重新挑戰，贏取獎盃。'):
      ongoing&&s.misses===1?T('One miss so far. Get the rest right to win.','已答錯一題。餘下全答對就能得獎。'):
      T('Score at least 9/10 to win the cup. A second miss ends the round.','答對至少 9 題即可贏得獎盃。答錯兩題，本輪便會結束。'))
    const hint=world.cups[i].perfect?T('★ Replays keep your cup and star safe.','★ 重玩也會保留獎盃和金星。'):
      T('★ A perfect 10/10 adds a gold star.','★ 答對全部 10 題可添上金星。')
    put(block,'small','',s?.done?T(`Best in ${grade()} · ${s.best}/10 on the first try`,`${grade()}最佳成績 · ${s.best}/10 題一次答對`):hint)
    const action=ongoing?T('Continue','繼續'):s?.done?T('Fly again','再玩一次'):T('Start','開始')
    const position=s?.solved?s.idx+2:(s?.idx||0)+1
    const label=missed?restartLabel():action+' · '+(ongoing?T('Question '+position+'/10','第 '+position+'/10 題'):T('10 questions','10 題'))
    const go=()=>{
      if(!here(root)||slot.id!==K.record(i).id)return
      const now=K.record(i)
      if(now.raw!==slot.raw)return moved(i,route)
      if(missed)return restartFlight(root,slot,route)
      if(ongoing){
        const resume=s.solved?K.answer(slot,null):slot
        if(resume)return question(resume,route)
        return moved(i,route)
      }
      const start=K.start(slot,i,year)
      if(start)question(start,route)
      else moved(i,route)
    }
    control(actions,'pxStart','pxGo',label,go).setAttribute('aria-describedby','pxWinRule')
    if(s?.done)control(actions,'pxReview','pxQuiet',T('My 10 answers','我的 10 題'),()=>review(slot,route,again,title))
    if(world.full){
      control(actions,'pxRainbow','pxPrize',T('See the rainbow','欣賞彩虹'),()=>rainbow(i,route,again,title))
    }else if(s?.done){
      const next=nextColour(i,world)
      control(actions,'pxNextBird','pxQuiet',T('Meet ','去找')+name(next),()=>lobby(next,route))
    }
    progressLink(actions,route,again,title)
    const rule=put(root,'p','pxFine',T('Choose any bird. Your progress is saved by year. Cups stay in My Home.','任選一隻鳳凰。各年級分開記錄進度，獎盃都放在「我的家」。'))
    if(K.notice())rule.textContent=T('Choose any bird and keep this tab open.','任選一隻鳳凰，並保持此分頁開啟。')
  }
  function moved(i,route){
    K.reload()
    lobby(i,route,T('This flight changed in another tab. Check the latest progress here.','另一個分頁更新了進度，請從這裏查看最新紀錄。'))
  }

  // Ended rounds are read-only. The choice to restart is explicit and replaces
  // only this grade and visitor, keeping the existing proof of earlier prizes.
  const restartLabel=()=>T('Restart from Q1','從第 1 題重來')
  const roundEnd=()=>T('Round over','本輪結束')
  const chanceLine=(score,misses,total)=>score+'/'+total+' · '+T(misses===0?'No misses':misses===1?'1 miss':'2 misses','錯 '+misses+' 題')
  function restartRow(parent,before,total,go,miss,answer,score,state='ended'){
    const bar=item(parent,'freshRound192')
    parent.insertBefore(bar,before)
    bar.dataset.state=state
    const summary=item(bar,'roundSummary193')
    summary.id='roundSummary193'
    summary.setAttribute('role','status')
    const title=item(summary,'endTitle193')
    put(title,'strong','',state==='miss'?T('You can still win!','還能得獎！'):state==='win'?T('Last question','最後一題'):roundEnd())
    word(title,'',state==='miss'?T('One more miss ends the round.','再答錯一題，本輪便會結束。'):
      state==='win'?T('You still won!','你贏了！'):T('2 misses · '+score+'/'+total+' correct','答錯 2 題 · 答對 '+score+'/'+total+' 題'))
    for(const [ok,label,val] of [[false,T('Your answer','你的答案'),miss],[true,T('Correct answer','正確答案'),answer]]){
      const box=item(summary,ok?'endPick193 isRight193':'endPick193')
      put(box,'span','',label)
      put(box,'strong','',(ok?'✓ ':'✕ ')+val)
    }
    if(state!=='ended')return bar
    const restart=control(bar,'restartRound192','freshAction192','',()=>{
      if(!bar.isConnected||!dlg.open||document.getElementById('changed16'))return
      go()
    })
    restart.setAttribute('aria-describedby',summary.id)
    const icon=document.createElementNS('http://www.w3.org/2000/svg','svg')
    icon.setAttribute('viewBox','0 0 24 24')
    icon.setAttribute('aria-hidden','true')
    const curve=document.createElementNS(icon.namespaceURI,'path')
    curve.setAttribute('d','M4 4v6h6 M4 10a8.3 8.3 0 1 1 .9 6')
    icon.append(curve);restart.append(icon)
    word(restart,'',restartLabel())
    return bar
  }
  function restartFlight(root,slot,route){
    if(!here(root)||slot.body?.y!==year||document.getElementById('changed16'))return
    const {c,y}=slot.body
    if(K.retry().conflicts||K.record(c,y).raw!==slot.raw)return moved(c,route)
    const next=K.start(slot,c,y,true)
    if(next)question(next,route)
    else moved(c,route)
  }
  function worked(box,q){
    const list=put(box,'ol','pxMethod')
    list.ariaLabel=T('Worked steps','解題步驟')
    const rows=q.steps||(q.myth?DragonNotebook.lines(q.myth,zh).map(s=>({label:s.title,work:s.work+' = '+s.result})):PhoenixGuide.explain(q,zh))
    for(const [index,step] of rows.entries()){
      const line=put(list,'li','pxMethodRow')
      word(line,'pxDot',index+1).ariaHidden='true'
      const notes=item(line,'pxMethodText')
      word(notes,'pxMethodCaption',step.label)
      put(notes,'strong','pxCalc',step.work)
    }
    return list
  }
  function counter(box,picture,q,state){
    const {ticks,highlight}=picture
    if(!ticks.length||['groups','sky','pictogram'].includes(q.model[0]))return
    const row=item(box,'pxCounter')
    const interval=ticks[0].name==='interval'?q.model[1]:0
    const label=interval?T('Count the intervals','數一數小格'):T('Count along','一起數')
    const down=control(row,'pxLess','pxQuiet','−',()=>show(state.n-1))
    down.ariaLabel=interval?T('Move left one space. Subtract '+interval,'向左退一格，減 '+interval):T('Count back one','倒數一個')
    if(interval)down.textContent='−'+interval
    const tally=word(row,'','')
    tally.role='status'
    const up=control(row,'pxMore','pxQuiet','+1',()=>show(state.n===ticks.length?0:state.n+1))
    function show(n){
      state.n=Math.max(0,Math.min(n,ticks.length))
      tally.textContent=interval?(state.n?state.n+' × '+interval+' = '+state.n*interval:label):label+' · '+state.n
      down.disabled=state.n===0
      up.textContent=state.n===ticks.length?T('Reset','重數'):'+'+(interval||1)
      up.ariaLabel=state.n===ticks.length?T('Count again','重新數算'):interval?T('Move right one space. Add '+interval,'向右數一格，加 '+interval):T('Count one more','多數一個')
      highlight(state.n)
    }
    show(state.n)
  }
  function question(slot,route,helpOpen,steps=false,stepsCount={n:0},lesson=null){
    const row=slot.body,sky=lesson?.sky
    const scored=!!sky||!lesson
    const ended=()=>scored&&slot.progress.ended
    const locked=()=>scored?slot.progress.locked:slot.progress.solved
    const miss=()=>scored&&locked()&&!slot.progress.solved
    if(sky&&(!row||row.y!==year||!K.eligible(row.k)))return route.fn()
    if(!row||!lesson&&row.y!==year||!sky&&!M.colourOK(row.c))return lobby(activeFlight(),route)
    const i=sky?skyInk(row.k):row.c,initial=slot.progress
    if(sky&&initial.done)return lesson.finish(slot)
    if(initial.done&&!lesson)return result(slot,route)
    const deck=lesson?lesson.cards(zh):M.pack(row.seed,row.y,i,zh),idx=initial.idx,q=deck[idx]
    const total=deck.length
    if(helpOpen===undefined)helpOpen=row.picks[idx].length>0&&!initial.solved
    const back=lesson?route.fn:()=>lobby(i,route)
    const root=page(gradeName(row.y)+' · '+(sky?skyName(row.k):name(i)),'Question',lesson?route:{fn:back,label:()=>T('Birds','選鳳凰')},i)
    root.dataset.mode=sky?'sky':lesson?'practice':'flight'
    if(sky){root.dataset.sky=row.k;root.skyReturn191=lesson.changed}
    if(lesson)root.dataset.origin=lesson.source[idx]
    if(lesson?.original)root.dataset.garden='1'
    root.dataset.index=idx
    const left=item(root,'pxProblem'),right=item(root,'pxRespond')
    const top=item(left,'pxTop')
    put(top,'strong','pxNumber',sky?T('Question '+(idx+1)+'/20','第 '+(idx+1)+'/20 題'):lesson?practiceName()+' · '+(idx+1)+'/'+total:T(`Question ${idx+1}/10`,`第 ${idx+1}/10 題`))
    const marks=word(top,'pxScore')
    language(top,()=>question(slot,route,helpOpen,steps,stepsCount,lesson))
    const statBox=item(left,'pxFeathers')
    const prompt=put(left,'h3','pxPrompt',q.prompt)
    prompt.tabIndex=-1;prompt.id='pxAsk'
    const drawing=item(left,'pxSketch')
    const choices=item(right,'pxChoices')
    choices.role='group'
    choices.setAttribute('aria-labelledby','pxAsk')
    const info=item(right,'pxInfo')
    const talk=item(info,'pxTalk')
    talk.role='status'
    talk.setAttribute('aria-live','polite')
    talk.setAttribute('aria-atomic','true')
    const help=item(info,'pxExtra')
    const moves=item(right,'pxMoves')
    const forward=scored&&idx===total-1?T('See my result','查看成績'):lesson&&!sky&&idx===total-1?T('Finish practice','完成練習'):
      idx===total-2?T('Last question →','最後一題 →'):T('Next question →','下一題 →')
    const next=control(right,'pxNext','pxGo',forward,()=>{
      if(!safe()||ended()||!locked())return
      if(lesson&&slot.progress.done)return lesson.exit(slot)
      const newStep=lesson?lesson.next(slot,null):K.answer(slot,null)
      if(newStep)question(newStep,route,undefined,false,{n:0},lesson)
      else if(!lesson)moved(i,route)
    })
    const hLabel=T('Hint','提示')
    const more=control(moves,'pxHint','pxQuiet',hLabel,()=>{
      if(!here(root))return
      helpOpen=!helpOpen
      steps=false
      expand()
      if(helpOpen&&drawing.hidden===false&&left.getBoundingClientRect().bottom>dlg.getBoundingClientRect().bottom-8)focusHere(more)
    })
    const working=VillagePaper.add(moves,{
      id:'pxPaper',key:[sky?'sky-'+row.k:lesson?'flower':'phoenix',row.y,i,lesson?lesson.seed:row.seed,lesson?lesson.source[idx]:idx,q.code,q.model],
      prompt:q.prompt,area:choices,
      diagram:()=>drawing.hidden?null:drawing.querySelector('svg.pxDrawing'),
      answer:prev=>ended()?root.querySelector('#restartRound192'):locked()?next:prev&&!prev.disabled?prev:buttons.find(b=>!b.disabled)
    })
    const pause=control(moves,'pxPause','pxQuiet',lesson&&!sky?T('End practice','結束練習'):T('Pause','暫停'),back)
    if(lesson&&!sky)put(right,'small','pxPracticeOrigin',T('Like question '+(lesson.source[idx]+1)+' in your flight','和挑戰中的第 '+(lesson.source[idx]+1)+' 題相似'))
    const buttons=q.options.map((v,j)=>{
      const option=control(choices,'pxOption'+j,'pxAnswer','',()=>choose(v))
      option.dataset.choice=v
      option.dataset.length=q.show(v).length>6?'long':'short'
      word(option,'pxKey',j+1).ariaHidden='true'
      word(option,'pxValue',q.show(v))
      word(option,'pxMark','').ariaHidden='true'
      return option
    })
    const safe=()=>here(root)&&(lesson||slot.body.y===year)&&idx===slot.progress.idx
    function choose(v){
      if(!safe()||ended()||locked()||slot.body.picks[idx].includes(v))return
      const before=slot,was=lesson?null:K.count().cups[i]
      const after=lesson?lesson.next(slot,v):K.answer(slot,v)
      if(!after)return lesson?undefined:moved(i,route)
      slot=after
      const right=v===q.answer,first=slot.body.picks[idx].length===1
      const cheer=scored&&!right?null:B.react(right?(first?1:2):0,buddy,sky?'sky':!!lesson)
      if(right)chime15(first?3:4)
      if(scored&&right&&slot.progress.won&&!slot.progress.perfect&&cheer)
        cheer.message=T('You kept going and got the rest right!','你沒有放棄，餘下的題目都答對了！')
      if(sky&&slot.progress.done)return lesson.finish(slot,cheer)
      if(!lesson&&slot.progress.done){
        const fresh=slot.progress.won&&!was.has,shine=slot.progress.perfect&&!was.perfect
        return result(slot,route,{fresh,shine,cheer,newBest:before.progress.best!==after.progress.best})
      }
      if(!right)helpOpen=true
      refresh(cheer)
    }
    function expand(){
      const win=slot.progress.solved,turn=slot.body.picks[idx],any=turn.length>0
      const show=helpOpen
      const needed=q.visible||show
      drawing.replaceChildren()
      drawing.hidden=!needed
      if(needed){
        if(!(show&&!win&&!miss()&&stepsCount.grouping&&PhoenixGroups.supports(q))){
          const model=q.steps?skyDiagram(q,show):D.draw(q,zh,show)
          const pic=D.render(drawing,model)
          if(show&&!win)counter(drawing,pic,q,stepsCount)
          pic.svg.id='pxModel'
        }
        if(show&&!win&&!miss())groupTool(drawing,q,stepsCount,expand,()=>focusHere(buttons.find(b=>!b.disabled)))
        prompt.setAttribute('aria-describedby','pxModel')
      }else prompt.removeAttribute('aria-describedby')
      more.textContent=show?T('Hide help','收起提示'):win?T('How it works','看看解法'):hLabel
      more.setAttribute('aria-expanded',String(show))
      more.setAttribute('aria-controls','pxExtra')
      help.id='pxExtra'
      help.replaceChildren();help.hidden=!show
      info.hidden=!show&&!any
      if(show){
        if(!win&&!any||win||miss()||(sky?skyClue(q,turn.at(-1)):B.clue(q,turn.at(-1)))!==q.hint)put(help,'p','pxClue',q.hint)
        if(win)worked(help,q)
        if(!win&&any){
          const explain=control(help,'pxSteps','pxSmall',steps?T('Hide steps','收起步驟'):T('Show steps','看看步驟'),()=>{
            steps=!steps;expand()
            const toggle=$('#pxSteps')
            focusHere(toggle)
            if(steps){
              const end=help.getBoundingClientRect().bottom
              const frame=dlg.getBoundingClientRect()
              if(end>frame.bottom-12){
                const offset=Math.min(toggle.getBoundingClientRect().top-frame.top-9,end-frame.bottom+13)
                if(offset>0)dlg.scrollTop+=Math.ceil(offset)
              }
            }
          })
          explain.setAttribute('aria-expanded',String(steps))
          if(steps){
            const list=worked(help,q)
            list.id='pxMethod'
            explain.setAttribute('aria-controls','pxMethod')
            const math=put(help,'p','pxMath',q.work)
            if(!miss())control(help,'pxBackToOptions','pxSmall pxChooseAgain',T('Try the question','回去作答'),()=>{
              if(!here(root))return
              const candidate=buttons.find(b=>!b.disabled)
              focusHere(candidate)
              if(candidate){
                const bounds=dlg.getBoundingClientRect(),top=choices.getBoundingClientRect().top,bottom=choices.getBoundingClientRect().bottom
                const shift=(top+bottom-bounds.top-bounds.bottom)/2
                if(shift<0)dlg.scrollTop+=Math.floor(shift)
              }
            })
            math.role='status'
          }
        }
      }
      if(!show||!help.childElementCount)help.hidden=true
      info.hidden=talk.hidden&&help.hidden
    }
    function refresh(reaction){
      const {feathers,first,solved:ok}=slot.progress
      const turn=slot.body.picks[idx],any=turn.length>0,last=turn.at(-1)
      marks.textContent=scored?chanceLine(first,slot.progress.misses,total):T('No score','不計分')
      if(scored){
        root.dataset.misses=String(slot.progress.misses)
        marks.ariaLabel=T(first+' correct, '+slot.progress.misses+' missed', '答對 '+first+' 題，答錯 '+slot.progress.misses+' 題')
      }
      statBox.replaceChildren()
      const began=performance.now()
      const which=ok?'right':any?'think':'rest'
      if(sky)skyTrack(statBox,slot,idx)
      else picture(statBox,450,90,t=>{
        const phase=reaction?Math.min(1,(performance.now()-began)/970):1
        if(lesson)A.training(i,feathers,total,t,phase<1?which:'rest',phase,lesson.colours)
        else A.header(i,slot.progress.answered,t,phase<1?which:'rest',phase,slot.progress.hit)
      },'pxFeatherArt',lesson?T(feathers+' of '+total+' flowers open','已開花 '+feathers+'/'+total+' 朵'):T(`${first} of 10 feathers collected`,`已收集 ${first}/10 根羽毛`),true)
      for(let j=0;j<4;j++){
        const b=buttons[j],v=q.options[j]
        const yes=v===q.answer,picked=turn.includes(v)||miss()&&yes
        const tip=miss()&&!yes&&picked?T('Your answer','你的答案'):picked?(yes?T('Correct','答對了'):T('Try a different choice','再選另一個答案')):''
        b.disabled=locked()||picked
        b.dataset.mark=picked?yes?'yes':'no':''
        b.querySelector('.pxMark').textContent=picked?yes?'✓':'×':''
        b.ariaLabel=(j+1)+' · '+q.show(v)+(tip?' · '+tip:'')
      }
      root.dataset.outcome=ended()?'ended':miss()?'miss':any?ok?'right':'retry':''
      choices.hidden=miss()
      if(miss()&&!right.querySelector('.freshRound192')){
        const wrong=turn.find(v=>v!==q.answer)
        if(ended())pause.textContent=sky?T('Back','返回'):T('Back to birds','返回選鳳凰')
        const caption=root.querySelector('.vTop187 button')
        if(ended()&&sky&&caption&&['Pause','暫停'].includes(caption.textContent.trim()))caption.textContent=T('Back','返回')
        const bar=restartRow(right,info,total,()=>{
          if(!safe())return
          if(sky)lesson.restart(root,slot)
          else restartFlight(root,slot,route)
        },q.show(wrong),q.show(q.answer),first,ended()?'ended':'miss')
        if(!ended()){
          bar.append(next)
          next.setAttribute('aria-describedby','roundSummary193')
        }
      }
      if(ok)helpOpen=false
      info.className='pxInfo '+(ok?'pxCorrect':any?'pxSupport':'pxGuide')
      talk.hidden=!any
      if(any){
        const copy=miss()||ok?q.work:sky?skyClue(q,last):B.clue(q,last)
        const prefix=miss()?'':ok?T('✓ ','✓ '):T('Try again. ','再試一次。')
        VillageCoach.showBuddy(talk,miss()?null:reaction||null,prefix+copy)
        if(!reaction&&ok&&!sky)put(talk.querySelector('.coachCopy'),'strong','',lesson?T('A flower opened!','花開了！'):T('Feather earned!','拿到羽毛了！'))
      }
      if(sky&&ok&&first===idx+1&&(idx+1)%5===0)put(talk.querySelector('.coachCopy'),'strong','skyBeat191',skyBeat(row.k,Math.floor(idx/5)))
      next.hidden=ended()||!locked()
      next.disabled=next.hidden
      working.hidden=!!lesson&&slot.progress.done
      pause.hidden=!!lesson&&slot.progress.done
      if(ok&&!ended())right.insertBefore(next,moves)
      expand()
      notice(root)
      if(ended()){
        focusHere(root.querySelector('#restartRound192'))
      }else if(locked()){
        focusHere(next)
      }else if(any){
        const untried=buttons.find(b=>!b.disabled)
        untried?.focus({preventScroll:true})
        const region=dlg.getBoundingClientRect()
        const top=choices.getBoundingClientRect().top,bottom=talk.getBoundingClientRect().bottom
        if(bottom>region.bottom-12||top<region.top+60){
          const change=Math.min(top-region.top-65,bottom-region.bottom+16)
          dlg.scrollTop+=change
        }
      }else prompt.focus({preventScroll:true})
    }
    root.onkeydown=e=>{
      if(e.isComposing||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.repeat||ended()||!safe()||e.defaultPrevented)return
      if(e.target.closest('input,select,textarea,[contenteditable=true]'))return
      if(/^[1-4]$/.test(e.key)){
        e.preventDefault()
        const b=buttons[+e.key-1]
        if(!b.disabled)b.click()
        return
      }
      const at=buttons.indexOf(e.target),delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-2,ArrowDown:2}[e.key]
      if(at>=0&&typeof delta==='number'){
        e.preventDefault()
        const choices=[delta,Math.sign(delta),-Math.sign(delta)]
        for(let step of choices){
          const target=buttons[(at+step+4)%4]
          if(!target.disabled){focusHere(target);break}
        }
      }
    }
    refresh()
  }

  function groupTool(box,q,state,expand,select){
    const G=PhoenixGroups
    if(!G.supports(q))return
    const opening=G.model(q,state.turns,zh)
    function toggle(){
      state.grouping=!state.grouping
      expand()
      focusId(state.grouping?'pxMakeOne':'pxHandleGroups')
    }
    if(!state.grouping){
      const caption=opening.share?T('Try sharing equally','試試平分'):opening.price?T('Try buying boxes','試試買梨'):opening.boat?T('Try seating people','試試安排座位'):T('Try making groups','試試分組')
      const launch=control(box,'pxHandleGroups','pxQuiet pxTryGroups',caption,toggle)
      launch.setAttribute('aria-expanded','false')
      return
    }
    const mat=item(box,'pxMat')
    mat.role='group';mat.ariaLabel=T('Try it with the picture','用圖畫試一試')
    const top=item(mat,'pxMatTop')
    const title=word(top,'pxMatWhat')
    const close=control(top,'pxHandleGroups','pxQuiet',T('Hint','提示'),toggle)
    close.setAttribute('aria-expanded','true')
    const area=item(mat,'pxMatArt')
    const values=item(mat,'pxMatTally')
    values.role='status';values.setAttribute('aria-atomic','true')
    const count=word(values,'pxMatCount'),left=word(values,'pxMatLeft')
    const controls=item(mat,'pxMatControls')
    const undo=control(controls,'pxMatUndo','pxQuiet','−1',()=>move(-1))
    undo.ariaLabel=T('Take back one step','退回一步')
    const one=control(controls,'pxMakeOne','pxGo',opening.verb,()=>{
      if(state.turns>=opening.limit)select()
      else move(1)
    })
    const ten=opening.limit>=10?control(controls,'pxMakeTen','pxQuiet',opening.share?opening.ten:'+10',()=>move(10)):null
    if(ten)ten.ariaLabel=opening.ten+' · '+opening.goal
    function move(by){
      const next=(state.turns||0)+by
      if(next<0||next>opening.limit)return
      render(G.model(q,next,zh))
    }
    function render(m){
      const focused=controls.contains(document.activeElement)?document.activeElement:null
      state.turns=m.step
      title.textContent=m.clue
      count.textContent=m.label
      left.textContent=m.remainder
      values.dataset.left=m.left
      values.dataset.step=m.step
      mat.dataset.finished=m.atEnd?'yes':'no'
      const {svg}=D.render(area,G.drawing(m,zh))
      area.replaceChildren(svg)
      svg.id='pxModel'
      svg.dataset.matStep=m.step
      one.textContent=m.atEnd?T('Choose an answer','選答案'):m.verb
      one.ariaLabel=m.atEnd?T('Go to the answer choices','前往答案選項'):m.verb+' · '+m.goal
      undo.disabled=m.step===0
      if(ten)ten.disabled=m.step+10>m.limit
      if(focused?.disabled)focusHere(one)
    }
    render(opening)
  }

  // My Home, its room previews and photos all use the same 360 by 240 drawing.
  // Keep the new plinth below the chest, clear of the door, wall and invited friend.
  function standCup(){
    const world=K.count(),i=world.display,prize=world.cups[i]
    if(!prize?.has)return
    const [,shade,,,top]=A.shades(i)
    at(304,215,1,()=>{
      oval(-3,12,39,7,'#3918273b')
      oval(1,11,31,5,'#35102a50')
      path('M-26 -1H26L25 8Q24 13 0 14Q-24 13 -25 8Z',grad(-1,15,'#974727','#582f34','#aa553a'),'#59302e',1.5)
      oval(0,0,27,6.4,grad(-6,13,'#ffe5a1','#d4913c','#ffc168'),'#6b391e',1.5)
      oval(0,-.64,23.4,4.8,shade,'#ffeebe',.97)
      oval(0,.65,17,2.75,'#32143199')
      for(let c=0;c<7;c++){
        const y=9.9-(c-3)*(c-3)*.26
        oval(6.4*(c-3),y,1.91,1.78,world.mask&(1<<c)?A.shades(c)[2]:'#5a3040','#ffd789',.65)
      }
      at(0,-26,.345,()=>A.cup(i,true,prize.perfect,.8))
      A.spark(-19,-43,.5,'#fff4b5')
      A.spark(22,-20,.305,top)
    })
  }
  function standLabel(){
    const i=K.count().display
    return i<0?'':trophy(i)+T(' · Open my trophy case','・打開我的獎盃櫃')
  }
  function standAction(){
    const i=K.count().display
    gallery(i<0?K.count().latest:i,homeRoute(),H.resume,H.label)
  }
  function standHint(){
    const i=K.count().display
    return i<0?'':T('Tap the '+trophy(i)+' to see your phoenix trophies.','點一下'+trophy(i)+'，欣賞你的鳳凰獎盃。')
  }

  // A child can browse a different year without changing the active grade or starting a replay.
  function flightName(){return T('My flights','我的飛行紀錄')}
  function flightHint(n){
    return n?T(n+' paused','暫停中 '+n):''
  }
  function flightLabel(s=K.count()){
    return flightName()+(s.started?' · '+flightHint(s.started):'')
  }
  function statsFor(y=year,world=K.count()){
    const list=world.cups.slice(0,7).flatMap(cup=>cup.grades.filter(row=>row.y===y))
    const n=list.filter(row=>row.best!==null).length
    const paused=list.filter(row=>!row.done&&!row.ended).length
    const star=list.filter(row=>row.best===10).length
    const info=paused?flightHint(paused):n===7?T('Seven colours complete!','七色都完成了！'):n?T('Stars earned here · ','本年級金星 · ')+star+'/7':T('Meet the seven birds','認識七隻鳳凰')
    return {n,paused,star,info}
  }
  function progressLink(actions,origin,back,label,filter){
    const current=K.count()
    const destination=()=>flights(origin,back,label,year,filter??!!current.started)
    const log=control(actions,'pxFlights',current.started?'pxTrackLink pxPending':'pxTrackLink',flightLabel(current),destination)
    log.title=current.started?T('See every paused flight across all years','查看所有年級未完成的挑戰'):T('See each year and your best answers','查看各年級的最佳成績和答案')
  }
  function flights(origin=homeRoute(),back=H.resume,label=H.label,y=year,justPaused=false){
    const tally=K.count(),colour=activeFlight(),status=statsFor(y,tally)
    if(justPaused&&!tally.started)justPaused=false
    const root=page(flightName(),'Flights',{fn:back,label},colour)
    const reload=(grade=y,paused=justPaused)=>flights(origin,back,label,grade,paused)
    const heading=item(root,'pxTop')
    const titleBox=item(heading,'pxTitle')
    put(titleBox,'strong','',justPaused?T('Pick up where you left off','繼續上次的飛行'):gradeName(y)+' · '+status.n+T('/7 completed','/7 已完成'))
    put(titleBox,'small','',justPaused?T('All years · '+flightHint(tally.started),'所有年級 · '+flightHint(tally.started)):T('Gold stars in this year · ','本年級金星 · ')+status.star+'/7')
    language(heading,()=>reload())
    const modes=item(root,'pxModes')
    const selector=put(modes,'select','pxYearSelect')
    selector.id='pxLogGrade'
    selector.ariaLabel=T('Browse a year','查看年級')
    if(justPaused){
      const hint=put(selector,'option','',T('Browse a year','查看年級'))
      hint.value='';hint.disabled=true
    }
    for(let j=1;j<=6;j++){
      const label=gradeName(j)+' · '+T('All colours','全部顏色')
      put(selector,'option','',label).value=j
    }
    selector.value=justPaused?'':y
    selector.onchange=()=>{
      const grade=Number(selector.value)
      if(!M.gradeOK(grade))return
      reload(grade,false)
      focusId('pxLogGrade')
    }
    if(tally.started)control(modes,'pxPausedList','pxMode',T('All paused','未完成')+' · '+tally.started,()=>{
      reload(y,!justPaused)
      focusId('pxPausedList')
    },justPaused)
    if(!justPaused&&status.n)offerGarden(root,y,()=>reload(y,false))
    const list=item(root,'pxLogList')
    list.setAttribute('role','list')
    list.ariaLabel=justPaused?T('Paused flights in all years','各年級未完成的飛行'):gradeName(y)
    list.dataset.year=justPaused?'all':y
    const rows=justPaused?tally.cups.slice(0,7).flatMap(c=>c.paused).sort((a,b)=>
      Number(b.y===year)-Number(a.y===year)||b.feathers-a.feathers||a.y-b.y||a.i-b.i
    ):tally.cups.slice(0,7).map(c=>({i:c.i,y}))
    for(const ref of rows){
      const i=ref.i,grade=ref.y,key=grade+'-'+i
      const slot=K.record(i,grade),s=slot.progress
      const done=!!s?.done,busy=!!s&&!s.done&&!s.ended,has=!!slot.body?.best
      const row=item(list,'pxLogRow')
      row.setAttribute('role','listitem')
      row.dataset.flight=key;row.dataset.state=busy?'busy':s?.won?'won':done?'finished':'meet'
      paint(row,i)
      const open=()=>{
        if(!here(root))return
        const fresh=K.record(i,grade)
        if(fresh.raw!==slot.raw){
          K.reload()
          return reload()
        }
        if(year!==grade){year=grade;loadRound();ui()}
        K.invite(i)
        if(!busy)return lobby(i,origin)
        const next=s.solved?K.answer(fresh,null):fresh
        if(!next)return moved(i,origin)
        question(next,origin)
      }
      const id='pxLog'+key
      const b=control(row,id,'pxLogMain','',open)
      icon(b,i)
      const words=word(b,'pxLogWords')
      const subtitle=justPaused?gradeName(grade)+' · '+name(i):name(i)
      put(words,'strong','',subtitle)
      word(words,'pxLogSkill',subject(i,grade))
      const line=word(words,'pxLogMeter')
      line.ariaHidden='true'
      for(let k=0;k<10;k++)word(line,k<(s?.feathers??0)?'pxLit':'')
      const n=s?.feathers??0
      const action=s&&!done&&s.ended?T('Restart','重新挑戰'):busy?T('Continue','繼續'):done&&!s.won?T('Try again','再挑戰'):done?T('Visit','再訪'):T('Meet','出發')
      const foot=word(b,'pxLogSide')
      const count=n+'/10'
      const star=has&&s.best===10?'★ ':''
      put(foot,'strong','',star+count)
      word(foot,'',action+' ›')
      b.ariaLabel=[action,gradeName(grade),name(i),subject(i,grade),T(count+' feathers',count+' 根羽毛'),has?T('Best first tries · ','最多一次答對 · ')+s.best+'/10':''].filter(Boolean).join(' · ')
      if(has){
        const reviewId='pxBest'+key
        const returnToList=()=>{reload();focusId(reviewId)}
        const best=slot.body.best
        const proof={v:slot.body.v,y:grade,c:i,seed:best.seed,picks:best.picks,best}
        const bestRun={body:proof,progress:M.status(proof)}
        const entry=control(row,reviewId,'pxLookBack','',()=>{
          if(!here(root))return
          if(K.record(i,grade).raw!==slot.raw){K.reload();return reload()}
          review(bestRun,origin,returnToList,flightName,false,undefined,true)
        })
        entry.dataset.best=key
        word(entry,'',T('First try','一次答對')+' · '+star+s.best+'/10')
        word(entry,'',T('Best flight ›','重溫最佳紀錄 ›'))
        entry.ariaLabel=T('Review my best flight','重溫我的最佳飛行')+' · '+gradeName(grade)+' · '+name(i)+' · '+s.best+'/10'
      }
    }
    const end=item(root,'pxLogFoot')
    put(end,'p','pxFine',justPaused?T('Select Continue to return to that year and question.','點「繼續」回到該年級和未完成的題目。'):
      T('The feathers show this flight. Review your best answers without changing your score.','羽毛顯示這一輪的進度。重溫最佳答案不會改變分數。'))
    control(end,'pxGoCups','pxQuiet',shelfName()+' · '+tally.earned+'/7',()=>gallery(tally.full?7:tally.earned?tally.latest:colour,origin,()=>reload(),flightName))
  }

  function practiceName(){return T('Practice','練習')}
  function practiceButtons(root,row,again,retried){
    const panel=item(root,'pxPracticeOffer')
    if(retried.length){
      const hints=T('Practise the ones you missed. Your score stays the same.','再練習答錯過的題型。原來的成績不變。')
      const play=control(panel,'pxPractise','pxGo',
        retried.length===1?T('Try a similar question','試一道相似題'):
          T('Try '+retried.length+' similar questions','試 '+retried.length+' 道相似題'),
        ()=>{if(here(root))practise(row,retried,again)})
      play.setAttribute('aria-describedby','pxPracticeNote')
      put(panel,'p','pxFine',hints).id='pxPracticeNote'
    }else{
      put(panel,'p','pxFine',T('★ All ten right on your first try. Open a question to practise one like it.','★ 十題全部一次答對。打開任何一題，就能練習相似的題目。'))
    }
  }
  function practise(row,indices,again,previous,focus='pxPractise'){
    let seed=Math.floor(Math.random()*4294967296)>>>0
    if(seed===previous)seed=(seed+17)>>>0
    const set=M.drill(row,seed,indices)
    const back=()=>{again();focusId(focus)}
    const route={fn:back,label:()=>T('Answers','答案')}
    const reset=()=>practise(row,indices,again,seed,focus)
    const exit=slot=>practiceFinish(slot,route,reset)
    const lesson={...set,seed,exit}
    question(lesson.start(),route,false,false,{n:0},lesson)
  }
  function practiceFinish(slot,route,reset){
    const {y,c}=slot.body,n=slot.progress.feathers
    const root=page(T('Practice complete','完成練習'),'Practised',route,c)
    const again=()=>practiceFinish(slot,route,reset)
    picture(root,480,220,t=>A.scene(c,t,10,'win',1),'pxMural',name(c)+T(' at ','在')+place(c),true)
    greeting(root,gradeName(y)+' · '+name(c),c,again)
    put(root,'p','pxLine',n===1?
      T('You solved it! A flower has opened.','解開了！一朵小花開了。'):
      T('You solved all '+n+' questions. Your flowers are in bloom!','你解開了全部 '+n+' 題。小花都開了！'))
    picture(root,450,90,t=>A.training(c,n,n,t,'win',1),'pxBloom',T(n+' in bloom','已開花 '+n+' 朵'),true)
    put(root,'p','pxFine',T('Practice leaves your scores and trophies just as they were.','練習不會改變原有的成績和獎盃。'))
    const actions=item(root,'pxActions')
    control(actions,'pxFinishPractice','pxGo',T('Back to my answers','回到我的答案'),route.fn)
    control(actions,'pxAnotherSet','pxQuiet',T('More practice','再練一次'),reset)
  }

  function gardenName(){return T('Practice garden','練習花園')}
  function gardenRows(y){
    return Array.from({length:7},(_,c)=>K.record(c,y).body).filter(row=>row?.best)
  }
  function offerGarden(root,y,reload){
    const rows=gardenRows(y)
    if(!rows.length)return
    const again=rows.some(row=>{
      const status=M.status(row)
      return (status.done?status.first:status.best)<10
    })
    const offer=control(root,'pxGarden','pxPlant','',()=>{
      if(!here(root)||document.getElementById('changed16'))return
      startGarden(y,reload)
    })
    const i=rows[0].c
    picture(offer,90,90,()=>at(45,45,1,()=>A.bloom(i)),'pxSeed')
    const text=word(offer,'pxPlantCopy')
    put(text,'strong','',gardenName()+T(' · 3 questions',' · 3 題'))
    word(text,'',again?T('Revisit tricky questions. No score.','再練習曾經答錯的題型，不計分。'):T('Grow three flowers. No score.','種出三朵花，不計分。'))
    word(offer,'pxArrow','›').ariaHidden='true'
  }
  function startGarden(y,reload,previous){
    const rows=gardenRows(y)
    if(!rows.length)return reload()
    let seed=Math.floor(Math.random()*4294967296)>>>0
    if(seed===previous)seed=(seed+53)>>>0
    const lesson=M.garden(rows,seed)
    const route={fn:()=>{reload();focusId('pxGarden')},label:flightName}
    const reset=()=>startGarden(y,reload,seed)
    const exit=slot=>gardenFinish(slot,route,lesson,reset)
    question(lesson.start(),route,false,false,{n:0},{...lesson,seed,exit})
  }
  function gardenFinish(slot,route,lesson,reset,selected=-1,old=false){
    const y=slot.body.y,flowers=lesson.colours
    const root=page(gardenName(),'Bouquet',route,flowers[selected>=0?selected:1])
    const again=()=>gardenFinish(slot,route,lesson,reset,selected,old)
    greeting(root,gradeName(y)+T(' · Three in bloom!',' · 三朵花都開了！'),flowers[0],again)
    put(root,'p','pxLine',T('Pick a flower to see the steps.','點選一朵花，看看解題步驟。'))
    const plot=item(root,'pxPosy')
    picture(plot,474,166,t=>A.posy(flowers,t),'pxHarvest','',true)
    const buttons=item(plot,'pxPickFlower')
    buttons.role='group';buttons.ariaLabel=T('My practice questions','我的練習題')
    const details=item(root,'pxFlowerAnswer')
    details.id='pxFlowerAnswer'
    const choose=(j,original=false)=>{
      if(!here(root))return
      selected=j;old=original
      show()
      const id=original?'pxFromFlight':'pxFlower'+selected
      focusId(id)
      const b=document.getElementById(id)
      if(b)b.scrollIntoView({block:'start',behavior:'instant',inline:'nearest'})
    }
    const taps=flowers.map((c,j)=>{
      const button=control(buttons,'pxFlower'+j,'pxFlower','',()=>choose(j),selected===j)
      button.ariaLabel=(j+1)+' · '+name(c)+T(' · See steps',' · 看步驟')
      button.setAttribute('aria-controls',details.id)
      word(button,'',(j+1)+' · '+short(c)+T('','鳳凰'))
      paint(button,c)
      return button
    })
    const actions=item(root,'pxActions')
    control(actions,'pxFinishGarden','pxGo',T('Back to my flights','回到我的飛行紀錄'),route.fn)
    control(actions,'pxGrowAgain','pxQuiet',T('Grow three more','再種三朵花'),reset)
    put(root,'p','pxFine',T('Your scores and trophies stay the same.','原有的成績和獎盃不變。'))
    function show(){
      details.replaceChildren()
      details.hidden=selected<0
      if(selected<0)return
      const c=flowers[selected]
      paint(root,c)
      for(const [k,node] of taps.entries())node.ariaPressed=String(selected===k)
      const kind=item(details,'pxToggle')
      const content=item(details,'pxExample')
      content.id='pxCompared'
      const change=(value,id)=>{
        if(!here(root))return
        old=value;show();focusId(id)
        document.getElementById(id)?.scrollIntoView({block:'start',behavior:'instant',inline:'nearest'})
      }
      for(const [isOld,id,title] of [[false,'pxFromGarden',T('In the garden','花園練習')],[true,'pxFromFlight',T('Flight Q','挑戰第 ')+(lesson.source[selected]+1)+T('',' 題')]]){
        const tab=control(kind,id,'pxQuiet',title,()=>change(isOld,id),isOld===old)
        tab.setAttribute('aria-controls',content.id)
      }
      const q=old?lesson.original(selected,zh):lesson.cards(zh)[selected]
      put(content,'h3','pxPrompt',q.prompt)
      D.render(content,D.draw(q,zh,true))
      put(content,'p','pxClue',q.hint)
      worked(content,q)
      put(content,'p','pxMath','✓ '+q.work)
    }
    show()
  }

  // A local souvenir. The cup and star always come from verified flights. A visitor
  // belongs to this picture only. This never sets a buddy, changes a dragon or awards a stone.
  const printName=()=>T('Trophy picture','獎盃紀念照')
  const guestName=guest=>guest===-2?T('No guest','不邀請朋友'):guest===-1?nameOf(buddy):VillageMyth.name(guest)
  const withGuest=guest=>guest===-2?'':T(' with ','和')+guestName(guest)
  function goldStep(x,y,r,edge,mask){
    oval(x,y+13,r+5,12,'#31244260')
    rect(x-r,y,2*r,14,5,grad(y,14,'#d37d2d','#924125','#6b3228'),edge,2.5)
    oval(x,y,r,9.6,grad(y-10,18,'#ffe89e','#ffbc4c','#ffdc77'),edge,2)
    oval(x,y,r-6,6,'#904a2c')
    for(let n=0;n<7;n++){
      const high=1-(n-3)**2*.072
      oval(x+(n-3)*r*.243,y+9+high*3,2.32,2.2,mask&(1<<n)?A.shades(n)[2]:'#59324c','#ffe9a9',1)
    }
  }
  // This wide picture also works as an illustration with no text, scores, or personal details.
  function portrait(i,guest,world=K.count(),who=buddy,pose=6){
    const prize=world.cups[i]
    if(!prize?.has)return false
    const rainbow=i===7,mask=world.mask
    const t=.79
    g.save()
    try{
      g.beginPath();g.rect(0,0,480,240);g.clip()
      const [edge,shade,,,top]=A.shades(rainbow?5:i)
      if(rainbow)A.rainbowSky(t,mask,prize.perfect)
      else A.scene(i,t,10,guest===-2?'win':'wink',1)
      rect(0,rainbow?226:216,480,25,0,grad(216,25,'#743921','#a34824','#472839'))
      for(let s=0;s<2;s++)at(s*480,239,1,()=>{
        if(s)g.scale(-1,1)
        for(let j=0;j<3;j++)at(7+j*97,0,1,()=>{
          A.cloud(0,-6+8*j,.76+(j%2)*.5,shade)
          A.cloud(-3,-9+9*j,.74+(j%2)*.5,top)
          A.cloud(-3,-1+9*j,.75+(j%2)*.5,'#fff3bf')
        })
      })
      if(!rainbow){
        goldStep(83,204,50,'#673022',mask)
        at(83,132,.95,()=>A.cup(i,true,prize.perfect,t))
        A.spark(24,90,.8,'#fff1a4')
        A.spark(118,81,.6,'#ffffdb')
        if(guest===-2){
          for(let j=0;j<5;j++){
            const angle=j*.54-.96
            at(384+Math.sin(angle)*58,163-Math.cos(angle)*54,1.35,()=>A.feather(i,true,angle-.28))
          }
          at(388,166,1,()=>{
            oval(0,0,32,32,grad(-32,62,top,shade),edge,2.5)
            oval(0,0,26,26,shade,'#fff0a0',2.6)
            at(0,0,1.57,()=>A.sign(i,'#fff8cf',edge))
          })
        }
      }
      if(guest!==-2){
        const x=rainbow?348:396,y=rainbow?218:205,k=rainbow?.67:1
        at(x,y,k,()=>{
          if(rainbow)A.cloud(0,-1,1,'#fff1be')
          else goldStep(0,0,49,'#673022',mask)
          if(guest===-1)VillageStudio.buddyArt(who,0,-1,1.45,pose,t,0)
          else at(0,-57,.8,()=>VillageMythArt.dragon(guest,t,true))
        })
      }
      line(0,237,480,237,'#ffdf93',3)
    }finally{g.restore()}
    return true
  }
  function inscription(text,x,y,pt,colour,room,weight=830){
    g.save()
    try{
      g.font=weight+' '+pt+'px system-ui, "PingFang HK", "Microsoft JhengHei",sans-serif'
      g.fillStyle=colour;g.textBaseline='middle';g.textAlign='center'
      g.fillText(text,x,y,room)
    }finally{g.restore()}
  }
  function stampInfo(i,guest,withScore,world){
    const award=world.cups[i]
    const best=award.wins?.find(q=>q.best===award.best)
    const line=withScore&&best?gradeName(best.y)+T(' · Best first tries ',' · 最佳一次答對 ')+best.best+'/10':
      i===7?T('Seven colours, one sky','七色鳳凰共飛翔'):place(i)
    const label=i===7?T('Seven phoenixes','七隻鳳凰'):name(i)
    const narrator=label+withGuest(guest)
    const tally=earnedLabel(world.earned)+T(' · '+world.perfect+'/7 gold stars',' · '+world.perfect+'/7 顆金星')
    const won=world.cups.slice(0,7).filter(c=>c.has).map(c=>trophy(c.i)+(c.perfect?' ★':'')).join(T(', ','、'))
    const alt=[trophy(i),narrator,line,tally,won].join(' · ')
    return {line,narrator,tally,alt}
  }
  // Work in logical pixels. The exported original is three times this size.
  function souvenir(i,guest,world,words){
    const rainbow=i===7,[edge,shade,,,,,,paper]=A.shades(rainbow?5:i)
    const ink='#34233e',bronze='#885928',rice='#fffbeb'
    rect(0,0,480,500,0,edge)
    rect(6,6,468,488,25,grad(0,488,'#ffe7a4',rice,paper,'#ffebb9'), '#ffc354',2)
    rect(12,12,456,476,20,grad(0,475,rice,paper,rice),'#996030',1.7)
    for(let j=0;j<2;j++)at(j?425:55,45,1,()=>{
      if(j)g.scale(-1,1)
      at(3,0,1.11,()=>A.feather(rainbow?4:i,true,-.85))
      at(-13,-5,.92,()=>A.feather(rainbow?1:i,true,-.57))
      A.spark(20,3,.63,bronze)
    })
    inscription('MathQuiz   ·   '+title(),240,29,16,bronze,310)
    inscription(trophy(i),240,55,29,edge,310,900)
    g.save()
    try{
      g.beginPath();g.roundRect(20,78,440,220,13);g.clip()
      g.translate(20,78);g.scale(440/480,440/480)
      portrait(i,guest,world)
    }finally{g.restore()}
    rect(20,78,440,220,13,null,edge,2.1)
    // A double folded ribbon joins the picture and the trophy collection.
    path('M26 307H98V339H26L39 323Z',shade,edge,2)
    path('M454 307H382V339H454L441 323Z',shade,edge,2)
    path('M52 329L75 339V323L51 310ZM428 329L405 339V323L429 310Z','#542637',edge,2)
    rect(50,291,380,39,10,edge,'#ffdc79',2.7)
    inscription(words.narrator,240,310,20,rice,348)
    inscription(words.line,240,353,21,ink,392)
    rect(25,371,430,78,16,grad(371,76,'#ebcb8f','#fff5da','#fffdf0'),'#b98145',1.7)
    for(let k=0;k<7;k++){
      const info=world.cups[k],x=57.5+k*60.8,y=409
      const [,,,,,dye,,soft]=A.shades(k)
      at(x,y,1,()=>{
        if(info.has){
          oval(0,31,21,4,'#83562c44')
          at(0,0,.381,()=>A.cup(k,true,info.perfect,.9))
          if(k===i)A.spark(19,-26,.66,edge)
        }else{
          oval(0,0,22,22,'#fffbec','#c6a875',1.75)
          oval(0,0,16.5,16.5,soft)
          at(0,0,.95,()=>A.sign(k,dye,soft))
        }
      })
    }
    inscription(words.tally,240,466,18,edge,338)
    for(let j=0;j<2;j++){
      const x=j?430:50
      line(x-13,466,x+13,466,'#b07d43',1.6)
      oval(x,466,7,7,edge)
      star(x,466,6,'#ffe186')
    }
  }
  function keepsake(i,back,guest=-1,score=false,returnLabel=shelfName,ref=wallRef()){
    let world=K.count()
    if(!world.cups[i]?.has){back();return}
    const redo=()=>keepsake(i,back,guest,score,returnLabel,ref)
    const root=page(printName(),'Keepsake',{fn:back,label:returnLabel},i)
    const tools=item(root,'pxShotTools')
    greeting(tools,trophy(i),i,redo)
    const display=item(root,'pxPrintArea')
    const photo=put(display,'img','pxSnapshot')
    photo.hidden=true
    const board=VillageStudio.sheet(display,480,500)
    board.className='pxPrintPaper';board.hidden=true
    board.removeAttribute('aria-hidden');board.role='img'
    const controls=item(root,'pxPrintTools')
    const chooser=put(controls,'label','pxSelectGuest')
    word(chooser,'',T('In my picture','合照夥伴'))
    const list=put(chooser,'select','pxVisitor')
    list.id='pxGuest'
    for(let n of [-1,-2,0,1,2,3,4])put(list,'option','',guestName(n)).value=n
    list.value=guest
    list.onchange=()=>{
      const n=Number(list.value)
      if(Number.isInteger(n)&&n>=-2&&n<5){guest=n;paintPrint()}
    }
    const extras=item(controls,'pxShotExtras')
    if(i!==7){
      const toggle=put(extras,'label','pxIncludeScore')
      const show=put(toggle,'input','')
      show.id='pxShowScore';show.type='checkbox';show.checked=score
      word(toggle,'',T('Include my best first-try score','加上我的最佳一次答對成績'))
      show.onchange=()=>{score=show.checked;paintPrint()}
    }
    const save=put(controls,'a','pxSavePrint',T('Save picture','儲存圖片'))
    save.id='pxSavePrint'
    const caption=put(controls,'p','pxFine pxPrintCaption')
    caption.role='status'
    const fallback=control(controls,'pxTryPrint','pxQuiet',T('Draw it again','再畫一次'),paintPrint)
    fallback.hidden=true
    const actions=item(controls,'pxPhotoOptions')
    const hungPhoto=onWall(ref.original)
    const oldDecor=hungPhoto?.cup===i&&decorOK(hungPhoto.decor)?hungPhoto.decor:null
    const playPhoto=control(actions,'pxPlayPhoto','pxPlayPhoto','',()=>{
      if(!here(root)||ref.host!==buddy||document.getElementById('changed16')||!K.count().cups[i]?.has)return
      frameMaker(i,guest,redo,ref,oldDecor)
    })
    picture(playPhoto,58,54,()=>{
      rect(1,5,56,44,9,'#efbd74','#7b3b28',2)
      rect(6,10,46,34,5,'#253255','#fff3af',2)
      at(23,26,.38,()=>medallion(i,0,false))
      at(43,28,.89,()=>A.feather(i===7?4:i,true,.54,true))
    },'pxMiniFrame')
    word(playPhoto,'',decorOK(oldDecor)?T('My pattern frame','我的圖案相框'):T('Play · Finish the frame','遊戲 · 砌好相框'))
    const refreshFrame=frameTools(actions,i,()=>guest,ref)
    let lastImage=''
    function paintPrint(){
      if(!here(root))return
      world=K.count()
      const words=world.cups[i]?.has?stampInfo(i,guest,score,world):null
      // Returning to a tab during PNG decoding must not cancel a still-current download.
      const imageKey=words?JSON.stringify([words.alt,guest===-1?sets[buddy]:null]):''
      if(imageKey&&imageKey===lastImage&&!photo.hidden&&save.hasAttribute('href'))return
      lastImage=''
      photo.onerror=null
      save.removeAttribute('href');save.hidden=true
      photo.hidden=true;photo.removeAttribute('src');photo.removeAttribute('alt')
      board.hidden=true;fallback.hidden=true
      if(!world.cups[i]?.has){
        display.hidden=actions.hidden=true
        caption.textContent=T('The trophy case changed. Go back to choose a cup.','獎盃櫃已有改動。請返回選擇獎盃。')
        return
      }
      display.hidden=actions.hidden=false
      refreshFrame()
      const screen=()=>{
        if(!here(root))return
        photo.hidden=true;save.hidden=true;save.removeAttribute('href')
        board.hidden=false;board.ariaLabel=words.alt
        caption.textContent=T('Take a screenshot to keep your picture.','截圖就可以保留紀念照。')
        fallback.hidden=false
      }
      try{
        if(!board.getContext('2d',{willReadFrequently:true}))throw Error('No canvas')
        VillageStudio.still(board,480,500,()=>souvenir(i,guest,world,words))
      }catch{
        caption.textContent=T('I couldn’t draw the picture. Your trophies are safe.','暫時未能畫出紀念照。你的獎盃已保留。')
        fallback.hidden=false;return
      }
      try{
        const png=board.toDataURL('image/png')
        if(!png.startsWith('data:image/png;base64,'))return screen()
        photo.onerror=()=>{if(photo.getAttribute('src')===png)screen()}
        photo.alt=words.alt
        photo.src=png
        photo.hidden=false
        lastImage=imageKey
        save.href=png
        save.download='MathQuiz-Phoenix-'+['Red','Orange','Yellow','Green','Blue','Indigo','Violet','Rainbow'][i]+(zh?'-HK':'')+'.png'
        save.hidden=false
        caption.textContent=T('Save to this device or press and hold the picture. No name is included.','可儲存到這部裝置，或長按圖片。紀念照不含姓名。')
      }catch{screen()}
    }
    const refresh=e=>{
      if(!e.key||e.key.includes('.phoenix189.')||e.key===closet?.key)paintPrint()
    }
    const restored=()=>{if(!document.hidden)paintPrint()}
    window.addEventListener('storage',refresh)
    document.addEventListener('visibilitychange',restored)
    live.cleanups.push(()=>{
      window.removeEventListener('storage',refresh)
      document.removeEventListener('visibilitychange',restored)
      photo.onerror=null;photo.removeAttribute('src');save.removeAttribute('href')
      board.width=board.height=1
    })
    paintPrint()
  }

  // A 6 × 4 border holds eight pairs. Only the rim follows the stated transformation.
  // The middle is the pupil's own trophy photograph. No time limit and no grade or score changes.
  const rim=Array.from({length:24},(_,p)=>p).filter(p=>p<6||p>=18||p%6===0||p%6===5)
  const row=p=>Math.floor(p/6),col=p=>p%6
  const twin=(mode,p)=>(mode===0?row(p):3-row(p))*6+(mode===1?col(p):5-col(p))
  const leftTile=(mode,p)=>mode===0?col(p)<3:row(p)<2
  const decorOK=code=>Number.isInteger(code)&&code>=0&&code<196608
  function freshCode(mode,avoid=-1){
    const code=mode*65536+Math.floor(Math.random()*65536)
    if(!decorOK(avoid))return code
    const a=pattern(code),b=pattern(avoid)
    return rim.every(p=>a.tiles[p]===b.tiles[p])?code^1:code
  }
  // Keep decorations stable when changing language, restoring a saved scene or revisiting the wall.
  function pattern(code){
    const mode=code>>>16
    let state=(code+1)^0x7a366f31
    function take(n){
      state^=state<<13;state^=state>>>17;state^=state<<5
      return Math.floor((state>>>0)/4294967296*n)
    }
    function shuffle(xs){
      const order=xs.slice()
      for(let j=order.length-1;j>0;j--){
        const k=take(j+1),v=order[j];order[j]=order[k];order[k]=v
      }
      return order
    }
    const marks=[0,1,2,3,4,5,6,7],source=shuffle(marks),tiles={}
    const fix=[]
    for(const p of rim){
      if(leftTile(mode,p))tiles[p]=tiles[twin(mode,p)]=source.pop()
      else fix.push(p)
    }
    const holes=shuffle(fix).slice(0,mode+3).sort((a,b)=>a-b)
    const choices={}
    for(const p of holes){
      const correct=tiles[p]
      const others=shuffle(marks.filter(v=>v!==correct))
      choices[p]=shuffle([correct,...others.slice(0,3)])
    }
    return {code,mode,tiles,holes,choices}
  }
  const symbolName=i=>T(['Heart','Orange','Sun','Leaf','Wave','Moon','Kite','Star'],['愛心','橙子','太陽','葉子','海浪','月亮','風箏','星星'])[i]
  const mirrorLabel=()=>T('Frame maker','相框工房')
  const modeName=m=>T(['Left and right','Top and bottom','Half-turn'],['左右對稱','上下對稱','轉半圈'])[m]
  const taskLine=m=>T([
    'Match the two sides of the frame. Look across each row.',
    'Match the top and bottom. Look along each column.',
    'Turn the frame half a turn in your mind. Which shapes trade places?'
  ],[
    '讓相框左右對稱。在同一橫行找另一邊的圖案。',
    '讓相框上下對稱。在同一直列找另一邊的圖案。',
    '想像把相框轉半圈。哪兩個圖案會交換位置？'
  ])[m]
  const atTile=p=>T('Row '+(row(p)+1)+', column '+(col(p)+1),'第'+(row(p)+1)+'行，第'+(col(p)+1)+'列')
  const turnSide=(mode,result)=>{
    if(!result)return
    g.scale(mode===1?1:-1,mode===0?1:-1)
  }
  function medallion(mark,m,flipped){
    const [edge,shade,base,bright,,,,paper]=mark===7?
      ['#402750','#62205c','#ae2866','#da588f',0,0,0,'#ffe0ac']:A.shades(mark)
    // A dark enamel centre keeps the white shapes legible, including yellow and orange.
    oval(0,1,47,47,'#452238')
    oval(0,0,46,46,grad(-46,92,'#fffbde','#f9bd46','#a45824'),edge,2.3)
    oval(0,0,40,40,grad(-38,76,bright,base,shade),edge,2.9)
    oval(0,0,34,34,mark===7?'#442956':edge,paper,1.7)
    at(0,0,2.06,()=>{
      turnSide(m,flipped)
      if(mark===7)star(0,0,13,'#ffe47b')
      else A.sign(mark,'#fffad5',edge)
    })
  }
  function rimBase(mode){
    const dark='#352340',edge='#853b28'
    rect(1.5,1.5,717,477,35,grad(0,480,'#ffedaf','#e7a049','#a35129'),dark,3)
    rect(9,9,702,462,29,grad(8,464,'#433861','#253057','#242048'),edge,3)
    for(let p of rim)at(60+120*col(p),60+120*row(p),1,()=>{
      rect(-49,-49,98,98,27,grad(-48,96,'#77618a','#341e44'),dark,2)
      for(let x of [-42,42])for(let y of [-42,42])oval(x,y,3.5,3.5,'#ffe3a0',edge,1)
    })
    rect(114,114,492,252,15,'#ffdd96',edge,3)
  }
  function axis(mode){
    // Stop at the edge of the picture so the guest and phoenix remain easy to see.
    if(mode===2)return
    function dash(x1,y1,x2,y2){
      line(x1,y1,x2,y2,'#17152e',10)
      g.save()
      try{g.setLineDash([10,7]);line(x1,y1,x2,y2,'#fff3a9',5)}
      finally{g.restore()}
    }
    if(mode===0){
      dash(360,7,360,112);dash(360,368,360,473)
    }else{
      dash(7,240,112,240);dash(608,240,713,240)
    }
  }
  function rimDraw(v,i,guest,world,pose=6,unmade=null){
    g.save()
    try{
      const {mode,tiles}=v
      rimBase(mode)
      at(120,120,1,()=>portrait(i,guest,world,buddy,pose))
      rect(120,120,480,240,1,null,'#a6532f',3)
      for(const p of rim){
        if(unmade?.includes(p))continue
        at(60+120*col(p),60+120*row(p),1,()=>medallion(tiles[p],mode,!leftTile(mode,p)))
      }
      axis(mode)
    }finally{g.restore()}
  }

  // A picture hangs over the existing artwork. The optional frame is a small deterministic pattern number.
  // The artwork, postcard, portrait, model answers and pupil's name are never copied here.
  function cleanShot(value){
    if(!value||typeof value!=='object'||Array.isArray(value))return null
    const {cup,guest}=value
    if(!Number.isInteger(cup)||cup<0||cup>7||!Number.isInteger(guest)||guest< -2||guest>4)return null
    if('decor' in value&&!decorOK(value.decor))return null
    return decorOK(value.decor)?{cup,guest,decor:value.decor}:{cup,guest}
  }
  function onWall(st){
    const shot=cleanShot(st?.phoenixShot)
    return shot&&K.count().cups[shot.cup].has?shot:null
  }
  function wallTitle(st){
    const view=onWall(st)
    if(!view)return ''
    return printName()+' · '+trophy(view.cup)+withGuest(view.guest)+(decorOK(view.decor)?' · '+modeName(view.decor>>>16):'')
  }
  function wallLink(st){
    const view=onWall(st)
    if(!view)return H.resume()
    keepsake(view.cup,H.resume,view.guest,false,H.label)
  }
  function wallPicture(st,pose=6){
    const view=onWall(st)
    if(!view)return false
    const {cup,guest}=view
    const world=K.count()
    const [edge,,base,,,,,paper]=A.shades(cup===7?5:cup)
    g.save()
    try{
      if(decorOK(view.decor)){
        at(0,0,.5,()=>rimDraw(pattern(view.decor),cup,guest,world,pose))
        return true
      }
      rect(0,0,360,240,0,grad(0,240,edge,base,paper,edge))
      for(let j=0;j<7;j++){
        const x=30+j*50,has=world.cups[j].has
        const [d,,b]=A.shades(j)
        for(let s of [15,225]){
          line(x-25,s,x+25,s,'#ffdf87',2)
          oval(x,s,12.3,12.3,has?b:edge,has?'#fff2b0':'#bf9b62',1.9)
          if(has)at(x,s,.65,()=>A.sign(j,'#fff8c9',d))
          else oval(x,s,3.5,3.5,'#d1ad7c')
        }
      }
      rect(0,27,360,186,0,'#ffe59e')
      at(0,30,.75,()=>portrait(cup,guest,world,buddy,pose))
      return true
    }finally{g.restore()}
  }
  const wallRef=()=>({host:buddy,original:VillageStudio.read(buddy)})
  const hung=(st,i,guest,decor)=>{
    const same=onWall(st)
    return !!same&&same.cup===i&&same.guest===guest&&(!decorOK(decor)||same.decor===decor)
  }
  function frameTools(parent,i,getGuest,ref,decor=null){
    const S=VillageStudio,{host,original}=ref
    const button=control(parent,'pxFrame','pxQuiet','',()=>{
      const guest=getGuest()
      if(!here(parent.closest('.px189'))||host!==buddy||document.getElementById('changed16'))return
      if(!K.count().cups[i].has||!S.sameWall(original,S.read(host))){
        note.textContent=T('The wall has changed. Go home to see your latest picture.','牆上的畫有改動。回家看看最新的掛畫。')
        button.disabled=true
        goHome.hidden=false
        return
      }
      const same=hung(original,i,guest,decor)
      const old=onWall(original)
      const border=decorOK(decor)?decor:old?.cup===i?old.decor:null
      const paint=decorOK(border)?{cup:i,guest,decor:border}:{cup:i,guest}
      const saved=S.change({phoenixShot:same?null:paint},host)
      H.open(!saved?S.warning():same?
        T('Your previous picture is back on the wall.','原來的畫已掛回牆上。'):
        T('Your trophy picture is on the wall. Tap it to change the guest or bring back your old picture.','獎盃紀念照掛好了。點它可以換同伴，或掛回原來的畫。'))
    })
    const note=put(parent,'small','pxFrameAlert')
    note.role='status'
    const goHome=control(parent,'pxReturnToWall','pxQuiet',H.label(),H.resume)
    goHome.hidden=true
    const refresh=()=>{
      const same=hung(original,i,getGuest(),decor)
      button.textContent=same?T('Bring back my old picture','掛回原來的畫'):T('Hang in My Home','掛在我的家')
      button.setAttribute('aria-pressed',String(same))
    }
    refresh()
    return refresh
  }

  function makeRimRun(code,finished=false){
    const parts=pattern(code)
    const todo=finished?[]:parts.holes.slice()
    return {parts,todo,current:todo[0]??null,hints:new Set(),mistakes:{},just:null}
  }
  function frameMaker(i,guest,back,ref,oldDecor){
    const modes=[null,null,null]
    let mode=decorOK(oldDecor)?oldDecor>>>16:0
    if(decorOK(oldDecor))modes[mode]=makeRimRun(oldDecor,true)
    function open(){
      const world=K.count()
      if(!world.cups[i]?.has||document.getElementById('changed16')||ref.host!==buddy)return back()
      const play=modes[mode]||(modes[mode]=makeRimRun(freshCode(mode)))
      const {parts:v,todo,hints,mistakes}=play
      const root=page(mirrorLabel(),'Mirror',{fn:back,label:printName},i)
      const ok=()=>here(root)&&!document.getElementById('changed16')&&ref.host===buddy
      const bar=item(root,'pxMirrorHeader')
      const modeLabel=put(bar,'label','pxTrick')
      word(modeLabel,'pxTrickLabel',T('Pattern','圖案'))
      const select=put(modeLabel,'select','pxRotation')
      select.id='pxRotate'
      for(const m of [0,1,2])put(select,'option','',modeName(m)).value=m
      select.value=mode
      select.onchange=()=>{
        const n=Number(select.value)
        if(ok()&&[0,1,2].includes(n)&&n!==mode){
          mode=n;open();focusId('pxRotate')
        }
      }
      language(bar,open)
      const panel=item(root,'pxRimArea')
      const board=item(panel,'pxRimBoard')
      board.setAttribute('role','group')
      board.ariaLabel=trophy(i)+withGuest(guest)+' · '+modeName(mode)
      const canvas=VillageStudio.sheet(board,720,480,2)
      canvas.className='pxRimPaper'
      VillageStudio.still(canvas,720,480,()=>rimDraw(v,i,guest,world))
      const photo=put(board,'img','pxCompletePrint')
      photo.hidden=true
      const labels=[]
      const status=item(root,'pxRimStatus')
      const tally=item(status,'pxRimTally')
      const station=put(status,'strong','pxRimTarget')
      const saying=item(status,'pxRimFeedback')
      status.role='status';status.ariaAtomic='true'
      const place=item(root,'pxRimMenu')
      const instruction=put(place,'p','pxRimTask',taskLine(mode))
      const answers=item(place,'pxRimAnswers')
      const guide=control(place,'pxMirrorHint','pxQuiet',T('Show the matching spot','指出配對位置'),()=>{
        if(!ok()||!todo.length)return
        hints.add(play.current)
        updateHint()
        focusHere(labels[play.current])
      })
      const finished=item(root,'pxRimDone')
      finished.hidden=true
      const formatted=(p,value)=>atTile(p)+' · '+symbolName(value)
      for(const p of rim){
        const gap=todo.includes(p)
        const node=gap?control(board,'pxHole'+p,'pxRimDot pxRimHole','',()=>{
          if(!ok()||!todo.includes(p))return
          play.current=p;play.just=null;render()
        }):item(board,'pxRimDot')
        node.dataset.place=p
        node.style.gridRow=row(p)+1;node.style.gridColumn=col(p)+1
        if(!gap){
          node.role='img';node.ariaLabel=formatted(p,v.tiles[p])
        }else{
          word(node,'pxBlankMark','?').ariaHidden='true'
          node.ariaLabel=T('Fill this gap. ','填補空格。')+atTile(p)
        }
        labels[p]=node
      }
      const choices=[]
      for(let n=0;n<4;n++){
        const btn=control(answers,'pxStamp'+n,'pxRimPick','',e=>{
          if(!ok()||e?.detail>1)return
          choose(n)
        })
        choices.push(btn)
      }
      function updateHint(){
        const p=play.current,source=twin(mode,p),gave=hints.has(p)
        for(const pos of rim){
          const node=labels[pos]
          node.classList.toggle('isMatch',gave&&pos===source)
          node.classList.toggle('isSet',pos===play.just)
          if(todo.includes(pos))node.setAttribute('aria-pressed',String(pos===p))
        }
        const wrong=mistakes[p]?.length>0
        guide.disabled=gave
        guide.textContent=gave?T('Matching spot marked','已標示配對位置'):T('Show the matching spot','指出配對位置')
        const found=play.just!==null
        saying.classList.toggle('isOops',!!wrong&&!gave)
        saying.classList.toggle('isNice',found&&!wrong&&!gave)
        saying.textContent=gave?
          T('Find the outlined shape. ','找出圈起的圖案。')+formatted(source,v.tiles[source]):
          wrong?T('Try again. Look at ','再試試，看一看 ')+atTile(source)+T('.','。'):
          (found?T('Matched! ','配對成功！'):'')+T('Pick a shape for the gold ring.','選出金圈內的圖案。')
      }
      function choose(n){
        const p=play.current
        if(!todo.length||!ok()||!choices[n]||choices[n].disabled)return
        const value=v.choices[p][n],pass=v.tiles[p]===value
        if(!pass){
          ;(mistakes[p]||(mistakes[p]=[])).push(value)
          choices[n].disabled=true
          choices[n].ariaLabel+=T(' · Try another',' · 再選一次')
          updateHint()
          const next=choices.find(b=>!b.disabled)
          next?.focus({preventScroll:true})
          return
        }
        const spot=todo.indexOf(p)
        todo.splice(spot,1)
        const marker=item(board,'pxRimDot')
        marker.dataset.place=p
        marker.style.gridRow=row(p)+1;marker.style.gridColumn=col(p)+1
        marker.role='img';marker.ariaLabel=formatted(p,value)
        labels[p].replaceWith(marker);labels[p]=marker
        play.just=p;play.current=todo[spot%Math.max(1,todo.length)]??null
        chime15(todo.length?3:4)
        render()
        if(todo.length)focusHere(choices.find(b=>!b.disabled))
        else focusHere(document.getElementById('pxFrame'))
      }
      function render(){
        tally.textContent=(v.holes.length-todo.length)+' / '+v.holes.length
        if(!todo.length){finish();return}
        const p=play.current
        station.textContent=atTile(p)
        for(let j=0;j<4;j++){
          const btn=choices[j],mark=v.choices[p][j]
          btn.replaceChildren()
          btn.disabled=!!mistakes[p]?.includes(mark)
          btn.ariaLabel=(j+1)+' · '+symbolName(mark)+(btn.disabled?T(' · Try another',' · 再選一次'):'')
          btn.setAttribute('aria-keyshortcuts',String(j+1))
          word(btn,'pxKeyNum',j+1).ariaHidden='true'
          picture(btn,100,100,()=>at(50,50,1,()=>medallion(mark,mode,true)),'pxRimSymbol')
          word(btn,'pxRimText',symbolName(mark))
        }
        updateHint()
      }
      function finish(){
        place.hidden=true;finished.hidden=false
        board.classList.add('isDone')
        station.textContent=T('Your frame is ready!','相框完成了！')
        saying.className='pxRimFeedback isNice'
        saying.textContent=T([
          'The left and right sides are mirror images.',
          'The top and bottom are mirror images.',
          'Give the frame a half-turn. Every shape takes the place of its partner.'
        ],[
          '相框的左右兩邊像照鏡子一樣。',
          '相框的上下兩邊互相對稱。',
          '把相框轉半圈，每個圖案就會移到同伴的位置。'
        ])[mode]
        for(const pos of rim)labels[pos].hidden=true
        const alt=trophy(i)+withGuest(guest)+' · '+modeName(mode)+' · '+rim.filter(p=>leftTile(mode,p)).map(p=>symbolName(v.tiles[p])).join(T(', ','、'))
        board.ariaLabel=modeName(mode)
        const save=put(finished,'a','pxSavePrint',T('Save framed picture','儲存相框照'))
        save.id='pxSaveFrame'
        save.download='MathQuiz-Frame-'+(i+1)+'-'+(mode+1)+'.png'
        const message=put(finished,'small','pxFrameAlert')
        message.role='status'
        const screen=()=>{
          if(!ok())return
          save.removeAttribute('href');save.hidden=true
          photo.hidden=true;canvas.hidden=false
          canvas.removeAttribute('aria-hidden')
          canvas.role='img';canvas.ariaLabel=alt
          message.textContent=T('Take a screenshot to keep your frame.','截圖即可保留相框。')
        }
        try{
          const png=canvas.toDataURL('image/png')
          if(png.startsWith('data:image/png;base64,')){
            photo.onerror=screen;photo.alt=alt
            photo.src=png;photo.hidden=false;canvas.hidden=true
            save.href=png
          }else screen()
        }catch{screen()}
        const rack=item(finished,'pxPhotoOptions')
        frameTools(rack,i,()=>guest,ref,v.code)
        control(finished,'pxNewFrame','pxQuiet',T('Make another frame','再砌一個相框'),()=>{
          if(!ok())return
          modes[mode]=makeRimRun(freshCode(mode,v.code))
          open();focusId('pxRotate')
        })
        live.cleanups.push(()=>{photo.onerror=null;photo.removeAttribute('src');save.removeAttribute('href')})
      }
      root.onkeydown=e=>{
        if(!ok()||!todo.length||e.defaultPrevented||e.repeat||e.isComposing||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||e.target===select)return
        if(/^[1-4]$/.test(e.key)){e.preventDefault();choose(Number(e.key)-1);return}
        const delta={ArrowRight:1,ArrowLeft:-1,ArrowUp:-1,ArrowDown:1}[e.key]
        if(!delta)return
        const ix=choices.indexOf(e.target)
        if(ix>=0){
          e.preventDefault()
          for(let k=1;k<=4;k++){
            const b=choices[(ix+4+k*delta)%4]
            if(!b.disabled){focusHere(b);break}
          }
        }else if(e.target.classList.contains('pxRimHole')){
          e.preventDefault()
          const pos=todo.indexOf(+e.target.dataset.place)
          const next=labels[todo[(pos+todo.length+delta)%todo.length]]
          next.click();focusHere(next)
        }
      }
      const changed=e=>{
        if(!here(root)||(e?.type==='storage'&&e.key&&!e.key.includes('.phoenix189.'))||document.hidden)return
        if(!K.count().cups[i]?.has||ref.host!==buddy)back()
      }
      window.addEventListener('storage',changed)
      document.addEventListener('visibilitychange',changed)
      live.cleanups.push(()=>{
        window.removeEventListener('storage',changed)
        document.removeEventListener('visibilitychange',changed)
        canvas.width=canvas.height=1
      })
      render()
    }
    open()
  }

  // Shared activity. Owning any single phoenix cup is enough. Visiting dragons do not
  // require a stone, and neither lead changes the pupil's usual village companion.
  const riverMath=M.parade,riverArt=PhoenixRiverArt
  const paradeTitle=()=>T('Lantern Parade','龍鳳花燈巡遊')
  const pierTitle=()=>T('Riverside','河畔')
  const totals=n=>T(n+'/3 lit','已點亮 '+n+'/3')
  const freshParade=()=>T('Let’s light the lanterns','去點亮花燈')
  const rideAgain=()=>T('Show my parade','欣賞我的巡遊')
  const sideName=(j,i,e)=>j?name(i):VillageMyth.name(e)
  const staleRiver=()=>T('Your progress changed. Here is the latest crossing.','進度已有改動。這是最新的過河紀錄。')
  function paradeLink(parent,id,route,c){
    const world=K.count()
    if(!world.earned)return
    const progress=K.river().progress
    const detail=progress?.done?rideAgain():progress?
      T('Continue · ','繼續 · ')+totals(progress.count):
      T('Team up with a dragon','和元素龍一起玩')
    const start=()=>{
      if(!parent.isConnected||document.getElementById('changed16'))return
      pier(route,c)
    }
    const b=control(parent,id,'pxParadeLink','',start)
    picture(b,64,62,()=>{
      at(20,24,.78,()=>riverArt.lantern(0,0,1,true,0,false))
      at(45,29,.72,()=>riverArt.lantern(0,0,1,!!progress?.prize,2,false))
    },'pxLanternStamp')
    const info=word(b,'pxToRiver')
    put(info,'strong','',paradeTitle())
    put(info,'small','',detail)
    word(b,'pxToArrow','›').ariaHidden='true'
  }
  function riverNow(){
    const world=K.count(),stones=VillageMyth.collection()
    const lamps=world.cups.slice(0,7).map(row=>row.perfect?'★':row.has?'o':'.').join('')
    return {world,stones,signature:lamps+stones.map(s=>+!!s).join('')}
  }
  function watchRiver(root,slotNow,prizes,review){
    function sync(ev){
      if(!here(root)||document.hidden||document.getElementById('changed16'))return
      if(ev?.key&&!ev.key.includes('.phoenix189.')&&!ev.key.includes('.myth187.'))return
      const visited=slotNow()
      K.reload()
      if(K.river().raw!==visited.raw||prizes.signature!==riverNow().signature)review()
    }
    window.addEventListener('storage',sync)
    window.addEventListener('pageshow',sync)
    document.addEventListener('visibilitychange',sync)
    live.cleanups.push(()=>{
      window.removeEventListener('storage',sync)
      window.removeEventListener('pageshow',sync)
      document.removeEventListener('visibilitychange',sync)
    })
  }
  function riverPanel(parent,h,title,background,paintArt){
    const base=art(document.createDocumentFragment(),600,h,background)
    let last=0
    const show=t=>{
      last=t
      g.drawImage(base,0,0,600,h)
      paintArt(t)
    }
    const board=picture(parent,600,h,show,'pxRiverArt',title,true)
    const paintAt=(value=last)=>{
      if(!board.isConnected||!board.width)return
      const before=g
      try{
        g=board.getContext('2d')
        g.save()
        try{show(value)}finally{g.restore()}
      }finally{g=before}
    }
    live.cleanups.push(()=>{base.width=base.height=1})
    const owner=live,job=[...owner.anim].find(x=>x.canvas===board)
    function pause(frozen){
      if(live!==owner||!job)return
      if(frozen){
        owner.anim.delete(job)
        if(!owner.anim.size){cancelAnimationFrame(owner.raf);owner.raf=0}
      }else{
        owner.anim.add(job)
        play(owner)
      }
    }
    return {board,paintAt,pause,time:()=>last}
  }
  function pier(route,prefer=null,cast=null,info=''){
    const changes=K.retry()
    K.reload()
    const prizes=riverNow(),{world,stones}=prizes
    if(!world.earned)return route.fn()
    if(changes.conflicts)info=staleRiver()
    const entry=K.river(),progress=entry.progress,leads=entry.body?.leads
    const color=[cast?.[0],!progress?.done?leads?.[0]:prefer,prefer,leads?.[0],world.latest].find(j=>M.colourOK(j)&&world.cups[j].has)
    const d=cast?.[1]??leads?.[1]??VillageMyth.visitor()
    const team=[color,d]
    const root=page(paradeTitle(),'Pier',route,color,info)
    const changed=()=>pier(route,null,null,staleRiver())
    const reset=()=>pier(route,prefer,team)
    watchRiver(root,()=>entry,prizes,changed)
    const view=item(root,'pxRiverView')
    const scene=item(view,'pxRiverScene')
    const alt=()=>T(`${sideName(0,...team)} and the ${name(team[0])} at the landing`,`${sideName(0,...team)}和${name(team[0])}在碼頭`)
    const lit=progress?.count??0
    const {board,paintAt}=riverPanel(scene,284,alt(),()=>riverArt.town(219,65,1),
      t=>riverArt.welcome(...team,t,lit,world.cups[team[0]].perfect))
    const bar=item(scene,'pxRiverCaption')
    put(bar,'strong','',gradeName(year)+' · '+totals(lit))
    word(bar,'',progress?.prize?T('★ Parade ready','★ 巡遊已開啟'):T('Two friends · One river','兩位朋友，一條河'))
    const box=item(root,'pxRiverSetup')
    const top=item(box,'pxTop')
    const hd=item(top,'pxTitle')
    put(hd,'strong','',T('Choose a team','選擇拍檔'))
    grades(top,()=>pier(route,prefer))
    language(top,reset)
    function change(){
      if(!here(root))return
      const i=+birdSelect.value,e=+dragonSelect.value
      if(!M.colourOK(i)||!world.cups[i]?.has||!Number.isInteger(e)||e<0||e>4)return
      team[0]=i;team[1]=e;root.dataset.colour=i;paint(root,i)
      board.ariaLabel=alt()
      paintAt()
    }
    const seats=item(box,'pxRiverSeats')
    function seat(id,label,options,value){
      const holder=put(seats,'label','pxRiverSeat')
      word(holder,'',label)
      const select=put(holder,'select','')
      select.id=id
      for(const [n,text] of options)put(select,'option','',text).value=n
      select.value=value
      select.onchange=change
      return select
    }
    const dragonSelect=seat('pxRiverDragon',T('Dragon','元素龍'),stones.map((v,k)=>[k,VillageMyth.name(k)]),team[1])
    const birdSelect=seat('pxRiverBird',T('Phoenix','鳳凰'),world.cups.filter(r=>r.has&&r.i<7).map(r=>[r.i,name(r.i)]),team[0])
    const note=progress?.done?
      T('Three lanterns are lit! Watch your team sail past, then decorate the sky.','三盞花燈都亮了！看看拍檔乘船巡遊，再點綴夜空。'):
      T('Send a light from each bank. Make them meet three times to start the parade.','從兩岸各送出一點光。讓兩點光相遇三次，花燈巡遊就會開始。')
    put(box,'p','pxRiverTask',note)
    const moves=item(box,'pxRiverButtons')
    const commit=(play,show)=>{
      if(!here(root)||document.getElementById('changed16'))return
      if(show&&!progress?.prize)return
      let next
      if(play&&(!entry.body||progress?.done)){
        let seed=Math.floor(Math.random()*4294967296)>>>0
        if(seed===entry.body?.seed)seed=(seed+13)>>>0
        next=riverMath.start(seed,year,entry.body,team)
      }else next=riverMath.team(entry.body,team)
      const saved=K.cross(entry,next)
      if(!saved)return changed()
      if(show)return parade(route,saved)
      crossing(route,saved)
    }
    if(!progress?.done)control(moves,'pxRiverStart','pxGo',progress?
      T('Continue · Lantern ','繼續 · 第 ')+(progress.step+1)+T('',' 盞花燈'):freshParade(),()=>commit(true,false))
    if(progress?.prize)control(moves,'pxRiverShow',progress.done?'pxGo':'pxQuiet',rideAgain(),()=>commit(false,true))
    if(progress?.done)control(moves,'pxRiverStart','pxQuiet',T('New crossing','再過河'),()=>commit(true,false))
    const copy=world.full?
      T('All seven phoenixes can join. Your five dragon friends are always welcome.','七隻鳳凰都可以參加，五位元素龍朋友也隨時歡迎。'):
      T('Win another cup to invite its phoenix. Any dragon can come along.','再贏一座獎盃，就能邀請該鳳凰。任何元素龍都能參加。')
    put(box,'p','pxFine',copy)
    const other=Array.from({length:6},(_,k)=>K.river(k+1)).filter(s=>s.body&&s.body.y!==year)
    if(other.length){
      const visits=item(view,'pxRiverTrips')
      visits.role='group';visits.ariaLabel=T('Other crossings','其他年級的進度')
      for(const s of other){
        const y=s.body.y
        const text=gradeName(y)+' · '+(s.progress.done?T('Parade','巡遊'):totals(s.progress.count))
        const b=control(visits,'pxRiverYear'+y,'pxQuiet',text,()=>{
          if(!here(root))return
          year=y;loadRound();ui();pier(route)
          focusId('pxGrade')
        })
        b.title=T('Go to ','前往')+text
      }
    }
  }
  function riverTip(){
    return [
      T('Count the steps from the left. How many steps are left on the right?','從左邊數數走了幾步。右邊還有多少步？'),
      T('Work out one card, then take it away from the whole crossing.','先算出一張卡的步數，再從總步數中減去它。'),
      T('Find each distance using the times tables. Which two add up to the width?','用乘數表計算每段距離。哪兩段加起來剛好等於河寬？'),
      T('1 m = 100 cm. Change all the distances to centimetres.','1 米 = 100 厘米。先把所有距離換算成厘米。'),
      T('Each fraction is part of the whole river. Divide by the bottom number, then multiply by the top.','每個分數都是河寬的一部分。把河寬除以分母，再乘以分子。'),
      T('Find a pair that makes one whole. For example, 25% and ¾ make 100%.','找出合起來是 1 的一對。例如 25% 和 ¾ 合起來是 100%。')
    ][year-1]
  }
  function riverMessage(deck,pair,y){
    const a=deck.sun[pair[0]]?.n??0,b=deck.moon[pair[1]]?.n??0
    const space=deck.high-a-b
    if(!a&&!b)return y>4?T('Both cards are parts of the full width. Make one whole.','兩張卡都是河寬的一部分。合起來要等於整條河的寬度。'):
      T('Pick one card for each friend. Make their lights meet.','為兩位朋友各選一張卡，讓兩點光相遇。')
    if(!a||!b){
      const left=!a?T('Dragon','元素龍'):T('Phoenix','鳳凰')
      return left+T(' needs ','還要走 ')+deck.distance(space)+T(' to meet.',' 才能相遇。')
    }
    const short=space>0
    if(!space)return T('They meet! The lantern is lit.','相遇了！花燈亮起來了。')
    return short?
      T(`Still ${deck.distance(space)} apart. Try a longer path.`,`還差 ${deck.distance(space)}。試走長一點的路。`):
      T(`They went past by ${deck.distance(-space)}. Try a shorter path.`,`多走了 ${deck.distance(-space)}。試走短一點的路。`)
  }
  function crossing(route,entry,hints=0){
    const {seed,y,leads}=entry.body,[i,e]=leads,step=entry.progress.step
    const prizes=riverNow()
    const retry=()=>pier(route,null,null,staleRiver())
    if(!prizes.world.cups[i].has||entry.raw!==K.river(y).raw||year!==y)return retry()
    const deck=riverMath.crossing(seed,y,step,zh)
    const home=()=>pier(route,i,leads)
    const root=page(paradeTitle(),'Bridge',{fn:home,label:pierTitle},i)
    const input={targets:entry.progress.turn}
    const title=T('Lantern ','花燈 ')+(step+1)+'/3'
    const again=()=>crossing(route,entry,hints)
    const view=item(root,'pxRiverView')
    const top=item(view,'pxTop')
    const h=item(top,'pxTitle')
    put(h,'strong','',gradeName(y)+' · '+title)
    language(top,again)
    const scene=item(view,'pxRiverScene')
    const alt=T('Lights move from opposite banks across ','光從兩邊河岸相向而行，河寬 ')+deck.span
    const {board,paintAt}=riverPanel(scene,260,alt,()=>{
      riverArt.town(125,135,step);riverArt.track(deck)
    },t=>riverArt.crossing(i,e,t,deck,input.targets,entry.progress))
    const caption=item(scene,'pxRiverCaption')
    put(caption,'strong','',T('River width · ','河寬 · ')+deck.span)
    const lanterns=word(caption,'')
    const goal=item(view,'pxRiverSum')
    goal.role='status'
    goal.setAttribute('aria-atomic','true')
    const eq=put(goal,'strong','pxRiverEquation')
    const response=word(goal,'pxRiverResponse')
    const controls=item(root,'pxRiverControl')
    const rows=[]
    const choose=(side,k)=>{
      if(!here(root)||document.getElementById('changed16'))return
      const next=riverMath.choose(entry.body,side,k)
      if(!next)return
      const saved=K.cross(entry,next)
      if(!saved)return retry()
      entry=saved
      if(side==='next')return crossing(route,entry)
      input.targets=entry.progress.turn
      notice(root)
      update()
      if(entry.progress.same)focusHere(go)
      else if(side==='clear')focusHere(rows[0][0].key)
    }
    const tags=[T('Dragon','元素龍'),T('Phoenix','鳳凰')]
    for(let j=0;j<2;j++){
      const group=item(controls,'pxRoad pxRoad'+j)
      group.role='group'
      const head=item(group,'pxRoadTitle')
      picture(head,52,48,()=>at(26,25,.23,()=>j?A.bird(i,.27):VillageMythArt.dragon(e,.2)),'pxLeader')
      const dir=j?'←':'→',friend=sideName(j,i,e)
      const role=j?T('from the right','從右岸出發'):T('from the left','從左岸出發')
      put(head,'strong','',friend+' '+dir)
      word(head,'pxRoadSide',role)
      group.ariaLabel=friend+' · '+role
      const options=item(group,'pxRoadChoices')
      const choices=j?deck.moon:deck.sun
      rows.push(choices.map((tile,k)=>{
        const b=control(options,'pxPath'+j+k,'pxRoadCard','',()=>choose(j,k),false)
        b.dataset.row=j;b.dataset.column=k
        const nm=word(b,'pxRoadMark',tile.mark)
        const reveal=word(b,'pxRiverUnits',tile.spoken)
        return {key:b,mark:nm,reveal,tile}
      }))
    }
    const hintBox=item(controls,'pxBridgeTip')
    hintBox.role='status'
    const suggestion=put(hintBox,'strong','')
    const worked=item(hintBox,'pxBridgeWork')
    const solution=deck.sun.findIndex(x=>deck.moon.some(m=>x.n+m.n===deck.high))
    const target=deck.sun[solution]
    const actions=item(controls,'pxRiverButtons')
    const go=control(actions,'pxRiverNext','pxGo',step<2?T('Next lantern','下一盞花燈'):T('Start the parade','開始巡遊'),()=>{
      if(!here(root)||!entry.progress.same||document.getElementById('changed16'))return
      if(!entry.progress.done)return choose('next')
      parade(route,entry)
    })
    const clue=control(actions,'pxRiverHint','pxQuiet','',()=>{
      if(!here(root)||entry.progress.same)return
      hints=(hints+1)%3
      update()
      if(hints>0&&hintBox.getBoundingClientRect().top<dlg.getBoundingClientRect().top)hintBox.scrollIntoView({block:'nearest'})
      focusHere(clue)
    })
    const working=VillagePaper.add(actions,{
      id:'pxRiverPaper',key:['parade',y,seed,step],
      prompt:T('River width · ','河寬 · ')+deck.span+T('. Choose one card from each bank.','。兩岸各選一張卡。'),
      area:controls,
      lines:()=>rows.map((list,j)=>[{text:tags[j]},...list.map(({tile},k)=>({
        text:tile.mark,selected:entry.progress.turn[j]===k
      }))]),
      answer:prev=>{
        const [a,b]=entry.progress.turn
        if(a>=0&&b<0)return rows[1][0].key
        if(a<0&&b>=0)return rows[0][0].key
        return prev?.classList.contains('pxRoadCard')?prev:rows[0][0].key
      }
    })
    const clear=control(actions,'pxRiverClear','pxQuiet',T('Clear both','清除選擇'),()=>choose('clear'))
    const stop=control(actions,'pxRiverPause','pxQuiet',T('Pause','暫停'),home)
    function update(){
      const {same,count,turn}=entry.progress
      const sides=[deck.sun[turn[0]],deck.moon[turn[1]]]
      const chosen=sides.filter(Boolean)
      const total=chosen.reduce((n,v)=>n+v.n,0)
      const expression=sides.map(v=>v?.n??'▢').join(' + ')
      const countsOnly=deck.kind==='count'
      eq.textContent=chosen.length===2?expression+' = '+deck.distance(total):expression+' = '+deck.span
      response.textContent=riverMessage(deck,turn,y)
      goal.dataset.state=same?'matched':chosen.length===2?'change':'look'
      lanterns.textContent=totals(count)
      board.ariaLabel=alt+' · '+tags[0]+' '+(sides[0]?.spoken||'0')+' · '+tags[1]+' '+(sides[1]?.spoken||'0')+' · '+lanterns.textContent
      go.hidden=!same
      working.hidden=same
      clear.hidden=same||!chosen.length
      clue.hidden=same
      clue.textContent=hints===0?T('Show a clue','看提示'):hints===1?T('Help me start','教我第一步'):T('Hide clues','隱藏提示')
      clue.setAttribute('aria-expanded',String(hints>0))
      stop.hidden=same
      let first=''
      if(hints===2){
        first=T('Start with ','先選元素龍的 ')+target.mark+T(' on the dragon side. Find ','。再找出 ')+deck.distance(deck.high-target.n)+T(' for the phoenix.',' 給鳳凰。')
      }
      hintBox.hidden=!hints&&!same||same&&countsOnly
      suggestion.hidden=same
      suggestion.textContent=hints===2?first:riverTip()
      worked.replaceChildren()
      for(let j=0;j<2;j++){
        rows[j].forEach(({key,tile,mark,reveal},k)=>{
          const selected=k===turn[j],extra=!countsOnly&&((hints>0&&!same)||selected)
          const helped=hints===2&&j===0&&solution===k&&!same
          reveal.hidden=!extra
          key.setAttribute('aria-pressed',String(selected))
          key.ariaLabel=tags[j]+' · '+tile.mark+(extra?' = '+tile.spoken:'')+(helped?T(' · Clue',' · 提示'):'')
          key.classList.toggle('pxGuided',helped)
          key.disabled=same
        })
        const card=sides[j]
        if(card&&(same||hints>0)&&card.work){
          const proof=item(worked,'')
          word(proof,'',tags[j])
          put(proof,'strong','',card.work)
        }
      }
      paintAt()
    }
    root.onkeydown=ev=>{
      if(!here(root)||ev.ctrlKey||ev.metaKey||ev.altKey||entry.progress.same||ev.repeat)return
      const b=ev.target.closest('.pxRoadCard')
      if(!b)return
      const {row,column}=b.dataset
      let j=+row,k=+column
      if(ev.key==='ArrowLeft'||ev.key==='ArrowRight')k=(k+(ev.key==='ArrowLeft'?2:1))%3
      else if(ev.key==='ArrowUp'||ev.key==='ArrowDown')j=1-j
      else if(ev.key==='Home'||ev.key==='End')k=ev.key==='Home'?0:2
      else return
      ev.preventDefault()
      ev.stopPropagation()
      focusHere(rows[j][k].key)
    }
    watchRiver(root,()=>entry,prizes,retry)
    update()
  }
  const lanternPattern=(marks)=>marks.map(short).join(T(', ','、'))
  const patternLabels=()=>T('Decorate the sky','點綴夜空')
  function rideText(i,e,prizes){
    const n=prizes.stones.filter(Boolean).length
    const lamps=earnedLabel(prizes.world.earned)
    const gems=T(n+'/5 stones',n+'/5 顆魔法石')
    const crew=VillageMyth.name(e)+T(' & ','和')+name(i)
    return {n,lamps,gems,crew,alt:paradeTitle()+' · '+crew+' · '+lamps+' · '+gems}
  }
  function parade(route,entry,display=null,paused=false){
    const {y,leads}=entry.body,[i,e]=leads
    const prizes=riverNow(),{world,stones}=prizes
    const old=()=>pier(route,null,null,staleRiver())
    if(!entry.progress.prize||!world.cups[i].has||K.river(y).raw!==entry.raw||y!==year)return old()
    const marks=display||entry.body.sky?.slice()||[i,(i+2)%7,(i+5)%7],start=[-1,-1,-1]
    const goBack=()=>pier(route,i,leads)
    const redo=()=>parade(route,entry,marks,paused)
    const root=page(paradeTitle(),'Ride',{fn:goBack,label:pierTitle},i)
    watchRiver(root,()=>entry,prizes,old)
    const words=rideText(i,e,prizes)
    const main=item(root,'pxRiverView')
    const scene=item(main,'pxRiverScene')
    const field=item(scene,'pxRiverSky')
    const panel=riverPanel(field,416,words.alt,()=>riverArt.town(296,120,2),
        t=>riverArt.parade(i,e,t,world,stones,marks,start))
    const keys=[]
    const pos=[T('Left','左'),T('Middle','中'),T('Right','右')]
    for(let j=0;j<3;j++){
      const change=()=>{
        if(!here(root)||document.getElementById('changed16'))return
        const next=marks.slice()
        next[j]=(next[j]+1)%7
        const stored=K.cross(entry,riverMath.decorate(entry.body,next))
        if(!stored)return old()
        entry=stored
        marks[j]=next[j]
        notice(root)
        start[j]=paused||!lively()?-1:panel.time()
        paint()
      }
      const key=control(field,'pxSpark'+j,'pxRiverHit','',change)
      key.style.setProperty('--j',j)
      key.tabIndex=-1
      key.setAttribute('aria-hidden','true')
      keys.push(key)
    }
    const bar=item(scene,'pxRiverCaption')
    put(bar,'strong','',words.lamps)
    word(bar,'',words.gems)
    const box=item(root,'pxRiverSetup')
    const top=item(box,'pxTop')
    const header=item(top,'pxTitle')
    put(header,'strong','',patternLabels())
    language(top,redo)
    put(box,'p','pxRiverTask',T('Tap a firework or the badge below to change its colour and shape.','點一下煙花或下方的徽章，改變煙花的顏色和形狀。'))
    const tally=item(box,'pxRiverPatterns')
    tally.role='group';tally.ariaLabel=patternLabels()
    const badges=keys.map((key,j)=>control(tally,'pxBurst'+j,'pxBurst','',()=>key.click()))
    const controls=item(box,'pxRiverButtons')
    control(controls,'pxRiverPrint','pxGo',T('Make a postcard','製作明信片'),()=>{
      if(here(root))ridePhoto(route,entry,marks,paused)
    })
    const freeze=control(controls,'pxRiverFreeze','pxQuiet','',()=>{
      paused=!paused
      updateMotion()
    },paused)
    control(controls,'pxRiverTeam','pxQuiet',T('Choose my team','選擇拍檔'),goBack)
    const credit=item(box,'pxRiverCredits')
    put(credit,'strong','',gradeName(year)+' · '+words.crew)
    put(credit,'p','pxFine',T('Your trophies light the boat’s lanterns. Your dragon stones shine on the hull.','你的鳳凰獎盃會點亮船上的花燈。你贏得的魔法石會在船身閃耀。'))
    function paint(){
      keys.forEach((key,j)=>{
        const c=marks[j]
        const txt=pos[j]+' · '+short(c)
        key.ariaLabel=txt+T(' · Change to ',' · 轉為')+short((c+1)%7)
        key.title=key.ariaLabel
        const stamp=badges[j]
        stamp.replaceChildren()
        stamp.ariaLabel=key.ariaLabel
        stamp.style.setProperty('--badge',A.shades(c)[0])
        picture(stamp,38,36,()=>{
          oval(19,18,16.2,16.2,A.shades(c)[2],A.shades(c)[4],1.8)
          at(19,18,.92,()=>A.sign(c,'#fffbcc'))
        },'pxRiverBadge')
        word(stamp,'',short(c))
      })
      panel.board.ariaLabel=words.alt+' · '+lanternPattern(marks)
      panel.paintAt()
    }
    function updateMotion(){
      freeze.hidden=!lively()
      freeze.textContent=paused?T('Play motion','播放動畫'):T('Pause motion','暫停動畫')
      freeze.setAttribute('aria-pressed',String(paused))
      if(paused)start.fill(-1)
      panel.pause(paused)
      panel.paintAt()
    }
    motion187.addEventListener?.('change',updateMotion)
    live.cleanups.push(()=>motion187.removeEventListener?.('change',updateMotion))
    paint();updateMotion()
  }
  function riverPaper(i,e,prizes,words,marks){
    const edge='#151b44'
    rect(0,0,632,566,0,grad(0,566,'#163369','#3e265d','#201833'))
    rect(7,7,618,552,18,null,'#fbcc69',2.7)
    at(16,70,1,()=>{
      g.beginPath();g.roundRect(0,0,600,416,14);g.clip()
      riverArt.town(296,120,2)
      riverArt.parade(i,e,.72,prizes.world,prizes.stones,marks)
    })
    rect(16,70,600,416,14,null,'#ffe187',2.2)
    inscription(paradeTitle(),316,39,30,'#fff6bf',450)
    for(let x of [45,587])at(x,37,.73,()=>riverArt.lantern(0,0,1,true,i,true))
    inscription(gradeName(year)+' · '+words.crew,316,508,22,'#ffecb8',558)
    inscription(words.lamps+'   ·   '+words.gems,316,536,18,'#eff2ff',558,710)
  }
  function ridePhoto(route,entry,marks,paused){
    const {y,leads}=entry.body,[i,e]=leads
    const prizes=riverNow(),words=rideText(i,e,prizes)
    const changed=()=>pier(route,null,null,staleRiver())
    if(!entry.progress.prize||!prizes.world.cups[i].has||K.river(y).raw!==entry.raw||y!==year)return changed()
    const back=()=>parade(route,entry,marks,paused)
    const reset=()=>ridePhoto(route,entry,marks,paused)
    const root=page(T('My parade postcard','我的巡遊明信片'),'RiverPhoto',{fn:back,label:paradeTitle},i)
    watchRiver(root,()=>entry,prizes,changed)
    const main=item(root,'pxRiverView')
    const photo=put(main,'img','pxRiverPrint')
    const board=VillageStudio.sheet(main,632,566)
    board.className='pxRiverPrint';board.hidden=true
    board.removeAttribute('aria-hidden');board.role='img'
    const alt=words.alt+' · '+lanternPattern(marks)
    photo.alt=board.ariaLabel=alt
    const controls=item(root,'pxRiverSetup')
    const top=item(controls,'pxTop')
    const hd=item(top,'pxTitle')
    put(hd,'strong','',gradeName(y)+' · '+paradeTitle())
    language(top,reset)
    const save=put(controls,'a','pxSavePrint',T('Save picture','儲存圖片'))
    save.id='pxRiverSave';save.hidden=true
    const note=put(controls,'p','pxFine')
    note.role='status'
    const tryAgain=control(controls,'pxRedrawRiver','pxQuiet',T('Try again','再試一次'),reset)
    tryAgain.hidden=true
    control(controls,'pxBackToBoat','pxQuiet',patternLabels(),back)
    const failed=()=>{
      if(!here(root))return
      save.hidden=photo.hidden=true
      save.removeAttribute('href')
      board.hidden=false;tryAgain.hidden=false
      note.textContent=T('Take a screenshot to keep your card.','截圖就可以保留明信片。')
    }
    live.cleanups.push(()=>{
      photo.onerror=null;photo.removeAttribute('src');save.removeAttribute('href')
      board.width=board.height=1
    })
    try{
      if(!board.getContext('2d',{willReadFrequently:true}))throw Error('No print surface')
      VillageStudio.still(board,632,566,()=>riverPaper(i,e,prizes,words,marks))
    }catch{
      photo.hidden=true;tryAgain.hidden=false
      note.textContent=T('The picture couldn’t be drawn. Your parade is safe.','暫時未能畫出明信片。你的巡遊紀錄已保留。')
      return
    }
    try{
      const png=board.toDataURL('image/png')
      if(!png.startsWith('data:image/png;base64,'))return failed()
      photo.onerror=failed
      photo.src=png
      save.href=png;save.hidden=false
      save.download='MathQuiz-Parade-P'+y+(zh?'-HK':'')+'.png'
      note.textContent=T('Save on this device or press and hold the postcard. No name is included.','可儲存到這部裝置，或長按明信片。明信片不含姓名。')
    }catch{failed()}
  }

  // One illustrated cabinet, all 8 cups and all 5 real stones. The same logical
  // rectangles are used for keyboard targets and the high-resolution picture.
  const cabinetW=520,cabinetH=520
  const cornice=['#78314e','#48305c','#283365']
  const velvet=['#9c454a','#714274','#30456a']
  const shadeDark=['#4e1834','#311938','#191f48']
  const skyTitle=k=>[T('Sunset','日落'),T('Crescent','彎月'),T('Midnight','午夜')][k]
  const stringTitle=k=>[T('Blossoms','花朵'),T('Moons','月亮'),T('Stars','星星')][k]
  const cabinetTitle=()=>T('My treasure shelf','我的珍寶架')
  const lightTitle=()=>T('Number lights','數字彩燈')
  const shelfCup=i=>[20+(i%4)*120,143+128*Math.floor(i/4),120,128]
  const shelfGem=i=>[10+i*100,400,100,112]
  const skyQ=j=>j===0?0:j===1?5:4
  function poolLight(x,y,r,c){
    const p=g.createRadialGradient(x,y,1,x,y,r)
    p.addColorStop(0,c)
    p.addColorStop(1,c.slice(0,7)+'00')
    oval(x,y,r,r,p)
  }
  function lightCharm(sky,colour,lit=true){
    const [edge,deep,body,light,top]=A.shades(colour)
    const ink=lit?edge:'#362950',fill=lit?grad(-15,32,'#fff8c9',top,light,body):'#514369',glint=lit?'#ffed96':'#ac8792'
    if(lit)poolLight(0,0,32,light+'c4')
    rect(-5,-20,10,9,2,glint,ink,1.5)
    if(sky===0){
      for(let j=0;j<6;j++)at(0,0,1,()=>{
        g.rotate(j*Math.PI/3)
        oval(0,-9,6.8,8.3,fill,ink,1.55)
        if(lit)oval(0,-13,2.8,1.5,'#fff9ca')
      })
      oval(0,0,7.1,7.1,glint,ink,1.6)
      if(lit)oval(-2,-2,2.6,2.1,'#fff')
    }else if(sky===1){
      path('M6 -16C-8 -2 6 11 17 4C11 24 -15 19 -16 1Q-16 -14 6 -16Z',fill,ink,2.15)
      A.spark(8,-6,.85,glint)
      if(lit)path('M-10 -3Q-12 6 -5 10',null,'#fff6cb',2.4)
    }else{
      star(0,0,20,ink)
      star(0,0,16.8,fill)
      if(lit)path('M-7 0L-2 -1L0 -6',null,'#fff9cc',2.6)
    }
  }
  function partyLights(sky,colours,limit=colours.length){
    // Centred parabola over the skyline.
    path('M-3 -1Q260 35 523 -1',null,'#492441',3.8)
    path('M-3 -2Q260 34 523 -2',null,'#ffdd82',1.8)
    const n=colours.length
    for(let j=0;j<n;j++){
      const u=(j+.5)/n,x=520*u,y=71*u*(1-u)-1
      line(x,y-1,x,y+8,'#7b483a',2.4)
      at(x,y+15,.68,()=>lightCharm(sky,colours[j],j<limit))
    }
  }
  function lightRail(y,sky,glow){
    const dark=shadeDark[sky],rim='#ffc86b'
    rect(3,y+1,514,20,5,dark,'#331d37',2.4)
    rect(8,y+4,504,13,4,grad(y+4,12,velvet[sky],cornice[sky]),'#ba7561',.9)
    rect(1,y-2,518,7,3,grad(y-2,8,'#fff1ba','#d39748','#914126'),'#5b2a2e',1.9)
    line(5,y+1,515,y+1,'#ffdd8d',1)
    line(7,y+19,513,y+19,'#b26a42',1.6)
    for(let n=0;n<24;n++){
      const x=(n+.5)*520/24
      oval(x,y+10.9,4.1,4.1,dark)
      const c=glow?A.shades((n+sky)%7)[3]:'#7d4b57'
      if(glow)poolLight(x,y+11,11,c+'90')
      oval(x,y+10.5,3.1,3.1,c,glow?rim:'#b88362',.8)
      if(glow)oval(x-1,y+9.7,1.4,1.4,'#fffed6')
    }
  }
  function shelfSky(sky,world,who,element,colours){
    at(0,0,520/600,()=>riverArt.town(150,90,sky))
    if(colours.length){
      riverArt.firework(sky===2?3:6,128,53,.46,.7,1)
      riverArt.firework(sky===2?1:4,391,56,.49,.6,2)
    }
    for(let j=0;j<3;j++){
      const x=190+70*j,y=j===1?79:67
      line(x,-2,x,y-8,'#6c352f',2.9)
      line(x-1,2,x-1,y-11,'#ffe1a0',1.25)
      riverArt.lantern(x,y,j===1?1:.83,j<world.lights,[0,2,4][j],true)
    }
    for(let j=0;j<2;j++){
      const x=j?454:65
      poolLight(x,91,82,'#ffe7a3c8')
      A.cloud(x-1,131,1.52,'#ffd692')
      A.cloud(x+12,118,1.35,'#fff4db')
      if(j)at(x,82,.6,()=>VillageMythArt.dragon(element,.75,true))
      else at(x,79,.508,()=>A.bird(who,.75,'win',1))
      A.spark(x+(j?-1:1)*66,85,.74,'#fff4c4')
      A.spark(x+(j?-1:1)*55,100,.34,'#fff9cf')
    }
    if(colours.length)partyLights(sky,colours)
    else path('M0 -4Q260 19 520 -4',null,'#f7c675',2.8)
  }
  function shelfArt(sky,world,gems,who,element,colours){
    const dark=shadeDark[sky],glow=!!colours.length
    const gold='#ffdf92',light='#fff4ca'
    const wood=grad(139,366,velvet[sky],dark,velvet[sky],dark)
    rect(0,0,cabinetW,cabinetH,0,wood)
    shelfSky(sky,world,who,element,colours)
    rect(0,137,520,375,0,wood,'#3f1d35',2)
    for(let j=0;j<2;j++)at(j?520:0,132,1,()=>{
      if(j)g.scale(-1,1)
      rect(2,4,17,380,4,cornice[sky],dark,1.6)
      rect(5,8,3,352,1,'#ffce74')
      rect(12,8,3,352,1,'#cb7e45')
      for(let y of [43,171,290]){
        rect(1,y,20,16,3,'#f2ae58','#704033',1.7)
        oval(11,y+8,5,5,dark,light,1.2)
        if(glow)A.spark(11,y+8,.46,gold)
      }
    })
    for(let i=0;i<8;i++){
      const [x,y]=shelfCup(i),prize=world.cups[i]
      const [edge,,body,,top]=A.shades(i===7?5:i)
      at(x+60,y,1,()=>{
        // Small theatre niches. Faded, padlocked cups remain easy to identify.
        const fil=prize.has?grad(2,115,edge,body,top):grad(2,116,dark,cornice[sky],velvet[sky])
        path('M-55 109V38Q-55 3 0 3Q55 3 55 38V109Z',fil,dark,3)
        path('M-51 104V39Q-51 7 0 7Q51 7 51 39V104',null,prize.has?gold:'#e2a379',1.8)
        if(prize.has){
          for(let j=-3;j<=3;j++)at(0,75,1,()=>{
            g.rotate(j*.39)
            path('M-1 0L-6 -50L5 -50Z','#fffad82d')
          })
          poolLight(0,56,54,'#fffacfcc')
          A.spark(-38,36,.62,light)
          A.spark(36,76,.56,light)
        }
        oval(0,97,41,6,dark+'85')
        at(0,56,prize.has?.556:.46,()=>A.cup(i,prize.has,prize.perfect,.48))
        if(!prize.has){
          if(i===7)A.spark(0,20,.65,'#ffeab8')
          else at(0,20,.65,()=>A.sign(i,top,dark))
        }
        if(prize.perfect){
          star(40,24,13,dark)
          star(40,24,11,gold)
          oval(39,21,1.9,1.7,'#ffffff')
        }
      })
    }
    for(let j=0;j<5;j++){
      const [x,y]=shelfGem(j),lit=!!gems[j]
      at(x+50,y,1,()=>{
        const colour=VillageMythArt.colours[j][2]
        path('M-42 72L-44 41Q-44 9 0 6Q44 9 44 41L42 72Z',dark,'#cc8750',1.7)
        if(lit)poolLight(0,40,49,colour+'bf')
        rect(-35,65,70,12,5,grad(65,12,gold,'#ab6138'),dark,1.8)
        oval(0,66,33,5,'#51264a','#ffde84',1.4)
        at(0,39,1.055,()=>VillageMythArt.stone(j,!lit))
        if(lit){A.spark(-28,30,.6,light);A.spark(26,52,.43,gold)}
      })
    }
    for(let y of [132,248,376,495])lightRail(y,sky,glow)
    for(let i=0;i<8;i++){
      const [x,y]=shelfCup(i),won=world.cups[i].has
      const [edge,,,,top,,,paper]=A.shades(i===7?5:i)
      rect(x+7,y+99,106,28,9,won?grad(y+99,28,light,top,paper):dark,'#f5bd6a',1.8)
      inscription(short(i),x+60,y+112.4,19.5,won?edge:'#ffecd0',92)
    }
    for(let j=0;j<5;j++){
      const [x,y]=shelfGem(j)
      rect(x+8,y+75,84,27,9,gems[j]?light:dark,'#edb267',1.7)
      inscription(VillageMyth.short(j),x+50,y+88,18.5,gems[j]?dark:gold,75)
    }
    line(0,518,520,518,dark,5)
  }

  function shelfString(sky,grade=year){
    // Prefer this year's arrangement. A new attempt keeps the previous design
    // until all lamps are back. It does not take the earlier reward away.
    for(let y of [grade,...[1,2,3,4,5,6].filter(v=>v!==grade)]){
      const slot=K.lamps(sky,y)
      if(!slot.progress?.prize)continue
      const round=slot.progress.done?slot.body:slot.body.last
      const {cards}=M.lights.deal(round.seed,y,sky)
      return {year:y,colours:round.picks.map(j=>cards[j].colour)}
    }
    return {year:null,colours:[]}
  }
  function cabinetInfo(i,sky){
    const world=K.count(),gems=VillageMyth.collection()
    const who=i<7&&world.cups[i]?.has?i:world.earned?world.latest:activeFlight()
    const stones=gems.filter(Boolean).length
    const element=VillageMyth.visitor()
    const colours=world.earned?shelfString(sky).colours:[]
    const has=k=>k?T('Earned','已獲得'):T('Not yet earned','待解鎖')
    const titles=world.cups.map(p=>trophy(p.i)+' · '+has(p.has)+(p.perfect?T(' · Gold star',' · 金星'):''))
    const jewels=gems.map((v,j)=>VillageMyth.name(j)+' · '+VillageMyth.stone(j)+' · '+has(v))
    const counts=[earnedLabel(world.earned),T(stones+'/5 stones',stones+'/5 顆寶石'),totals(world.lights)]
    const alt=[skyTitle(sky),name(who),VillageMyth.name(element),...counts,...(colours.length?[stringTitle(sky)]:[])].join(' · ')
    return {world,gems,who,stones,element,colours,titles,jewels,counts,alt}
  }
  function cabinet(i,route,back,label,feedback='',restoreId='',direct=null){
    K.retry()
    K.reload()
    const sky=K.landscape()
    const info=cabinetInfo(i,sky)
    const {world,gems,who,element,colours,titles,jewels,counts,alt}=info
    const root=page(cabinetTitle(),'Cabinet',direct||{fn:()=>gallery(i,route,back,label),label:()=>T('Cups','獎盃')},skyQ(sky),feedback)
    const redo=(msg='',focus='')=>cabinet(i,route,back,label,msg,focus,direct)
    function returnToCase(id){
      return ()=>redo('',id)
    }
    const art=item(root,'pxAllTreasures')
    const display=item(art,'pxEntireCase')
    const board=VillageStudio.sheet(display,cabinetW,cabinetH)
    board.className='pxShelfArt'
    board.removeAttribute('aria-hidden');board.role='img';board.ariaLabel=alt
    const buttons=item(display,'pxCaseTouch')
    buttons.role='group';buttons.ariaLabel=T('Choose a cup or a dragon stone','選擇獎盃或元素龍寶石')
    function target(id,title,rect,action,owned){
      const b=control(buttons,id,'pxShelfTarget','',action)
      b.title=b.ariaLabel=title;b.dataset.owned=owned?'yes':'no'
      const [x,y,width,height]=rect
      Object.assign(b.style,{left:x/cabinetW*100+'%',top:y/cabinetH*100+'%',width:width/cabinetW*100+'%',height:height/cabinetH*100+'%'})
      // Never put text on top of the illustration. Keep equivalent controls if
      // the browser is out of drawing memory.
      word(b,'',title)
    }
    titles.forEach((title,j)=>{
      target('pxShelfCup'+j,title,shelfCup(j),()=>gallery(j,route,direct?returnToCase('pxShelfCup'+j):back,direct?cabinetTitle:label),world.cups[j].has)
    })
    jewels.forEach((title,j)=>{
      const id='pxShelfStone'+j
      target(id,title,shelfGem(j),()=>VillageMyth.hall(j,returnToCase(id),cabinetTitle),!!gems[j])
    })
    const tally=item(art,'pxShelfCount')
    for(let n of counts)word(tally,'',n)
    const options=item(root,'pxCaseOptions')
    const head=item(options,'pxShelfTop')
    put(head,'strong','',world.earned?T('Choose the sky','選擇天空'):T('Your first cup','第一座獎盃'))
    language(head,()=>redo())
    const skies=item(options,'pxSkyChoices')
    skies.role='group';skies.ariaLabel=T('Sky behind my shelf','珍寶架後的天空')
    for(let s=0;s<3;s++){
      const id='pxSky'+s,activated=world.earned&&shelfString(s).colours.length
      const b=control(skies,id,'pxSkyChoice','',()=>{
        if(!here(root)||s===sky)return
        if(!K.setLandscape(s,sky))return redo(T('Your shelf changed. Here it is now.','珍寶架已有改動，這是最新的擺設。'))
        redo('',id)
      },s===sky)
      b.dataset.sky=s
      const icon=item(b,'pxMiniSky')
      picture(icon,88,34,()=>{
        at(0,0,88/600,()=>riverArt.town(189,48,s))
        if(activated)at(44,16,.69,()=>lightCharm(s,[0,2,4][s]))
      })
      if(activated)b.ariaLabel=skyTitle(s)+T(' · lights on','・彩燈已亮起')
      word(b,'',skyTitle(s))
    }
    put(options,'p','pxCaseAbout',world.earned?
      T('Tap a cup for its story, or a stone to visit a dragon.','點獎盃重溫故事，或點寶石去找元素龍。'):
      T('Choose a cup to see how to win it. A stone takes you to a dragon.','選擇獎盃看看怎樣得獎。點寶石即可找元素龍。'))
    const action=item(options,'pxCaseTools')
    if(world.earned){
      const slot=K.lamps(sky)
      const paused=slot.body&&!slot.progress.done
      const lamp=control(action,'pxStringLights','pxNumberLink','',()=>{
        openLights(sky,reason=>redo('',reason==='show'?'':'pxStringLights'))
      })
      picture(lamp,54,50,()=>at(27,25,1.14,()=>lightCharm(sky,[0,2,4][sky])),'pxLampsIcon')
      const info=word(lamp,'pxLinkWords')
      put(info,'strong','',lightTitle()+' · '+gradeName(year))
      const goal=paused?T(`Continue · ${slot.progress.count}/${M.lights.deal(slot.body.seed,year,sky).number}`,`繼續 · ${slot.progress.count}/${M.lights.deal(slot.body.seed,year,sky).number}`):
        slot.progress?.done?T('See or change my lights','欣賞或更換彩燈'):
        T('Hang '+['blossom','moon','star'][sky]+' lights',`掛上${stringTitle(sky)}彩燈`)
      put(info,'small','',goal)
      word(lamp,'pxCaseArrow','›').ariaHidden='true'
    }else{
      // Give a new pupil an unlocked route without asking them to choose a setting.
      skies.hidden=true
      control(action,'pxCabinetFly','pxGo',T('Meet ','去找')+name(who),()=>lobby(who,route))
    }
    const save=put(action,'a','pxSavePrint pxCaseSave',T('Save shelf picture','儲存珍寶架圖片'))
    save.id='pxSaveShelf'
    save.download='MathQuiz-'+['Sunset','Crescent','Midnight'][sky]+'-Shelf'+(zh?'-HK':'')+'.png'
    const hint=put(options,'p','pxFine pxCaseHint')
    hint.role='status'
    hint.textContent=T('No name appears in the picture.','圖片不含姓名。')
    if(world.earned){
      const lit=world.lights
      const title=lit===3?T('Watch or play the parade','欣賞或重玩花燈巡遊'):T('Lantern Parade · '+lit+'/3','花燈巡遊 · '+lit+'/3')
      control(action,'pxSkyLights','pxQuiet',title,()=>pier({fn:returnToCase('pxSkyLights'),label:cabinetTitle},who))
    }
    function fallback(){
      save.hidden=true;save.removeAttribute('href')
      hint.textContent=T('You can keep a screenshot of your shelf.','可以截圖保留你的珍寶架。')
    }
    let drawn=false
    try{
      if(!board.getContext('2d',{willReadFrequently:true}))throw Error('Missing picture')
      VillageStudio.still(board,cabinetW,cabinetH,()=>shelfArt(sky,world,gems,who,element,colours))
      drawn=true
      if(world.earned){
        const png=board.toDataURL('image/png')
        if(!png.startsWith('data:image/png;base64,'))fallback()
        else save.href=png
      }else save.hidden=hint.hidden=true
    }catch{
      fallback()
      if(!drawn){
        display.classList.add('pxShelfList')
        board.hidden=true
        hint.textContent=T('The picture could not be drawn. Your collection is safe.','暫時未能畫出圖片，你的珍藏仍然保留。')
      }
    }
    if(colours.length&&lively())display.dataset.bright='1'
    // Refresh on another tab's changes, including a backup import or a reset.
    const snap=()=>JSON.stringify([K.landscape(),K.count().mask,K.count().lights,K.count().cups.map(c=>c.perfect),K.count().latest,K.count().visitor,VillageMyth.visitor(),VillageMyth.collection().map(Boolean),K.lamps(sky).raw,...[0,1,2].map(k=>shelfString(k).colours)])
    const first=snap()
    const fresh=()=>{
      if(!here(root)||document.hidden)return
      K.reload()
      if(snap()!==first)redo(T('Your shelf has been updated.','已更新你的珍寶架。'))
    }
    const refresh=e=>{if(!e.key||e.key.includes('.phoenix189.')||e.key.includes('.myth187.'))fresh()}
    addEventListener('storage',refresh)
    document.addEventListener('visibilitychange',fresh)
    live.cleanups.push(()=>{
      removeEventListener('storage',refresh)
      document.removeEventListener('visibilitychange',fresh)
      board.width=board.height=1;save.removeAttribute('href')
    })
    if(restoreId)focusId(restoreId)
  }

  // The lights can be played with any one cup. Their solutions decorate a
  // view of the trophies. They never alter a flight or create a new cup.
  const L=M.lights
  const hangInstruction=()=>T('Tap the numbers from smallest to largest.','由小至大，依次點選數值。')
  const hangWords=()=>T('My shelf','珍寶架')
  const differentLights=()=>T('The lights changed. Here is the latest puzzle.','彩燈已有改動，這是最新的謎題。')
  function openLights(sky,back,again=false,feedback=''){
    const change=K.retry()
    const y=year
    if(!K.count().earned||K.landscape()!==sky){back();return}
    const old=K.lamps(sky,y)
    let slot=old
    if(change.conflicts){again=false;feedback=differentLights()}
    if(!slot.body||again&&slot.progress.done){
      let seed=Math.floor(Math.random()*4294967296)>>>0
      if(slot.body){
        // Do not deal the same tiles on an immediate replay.
        const previous=L.deal(slot.body.seed,y,sky).cards.map(c=>c.n).sort().join()
        for(let j=0;j<128;j++){
          if(seed!==slot.body.seed&&L.deal(seed,y,sky).cards.map(c=>c.n).sort().join()!==previous)break
          seed=(seed+9137)>>>0
        }
        if(seed===slot.body.seed)seed=(seed+1)>>>0
      }
      slot=K.light(old,L.start(seed,y,sky,old.body))
      if(!slot){
        K.reload()
        slot=K.lamps(sky,y)
        if(!slot.body||!K.count().earned||K.landscape()!==sky){back();return}
        feedback=differentLights()
      }
    }
    lightsPlay(sky,slot,back,feedback)
  }
  function visualRow(parent,c,y,deck){
    const row=item(parent,'pxGuideMark')
    word(row,'pxGuideUnit',c.explain||c.tag)
    if(y===1){
      const tray=item(row,'pxMarkDots')
      tray.ariaHidden='true'
      for(let k=0;k<20;k++)word(tray,k<c.n?'isDot':'')
      return
    }
    if(y===2){
      const col=item(row,'pxPlaces')
      col.ariaHidden='true'
      for(let j=0;j<3;j++){
        const block=item(col,'pxBlock')
        word(block,'',String(c.n)[j])
        put(block,'small','',T(['Hundreds','Tens','Ones'][j],['百','十','個'][j]))
      }
      return
    }
    // All lengths, fractions and percentages within one puzzle share a scale.
    const line=item(row,'pxUnitBar')
    line.ariaHidden='true'
    let amount=c.n,scale=deck.units,marks=scale
    if(y===3){marks=scale/100}
    if(y===4){amount=c.n%100;marks=10;scale=100}
    if(y===6)marks=10
    line.style.setProperty('--bar',100*amount/scale+'%')
    line.style.setProperty('--part',100/marks+'%')
    word(line,'pxUnitFill')
  }
  function lightsPlay(sky,first,back,feedback=''){
    let slot=first,help=false
    const {y,seed}=first.body
    const deck=L.deal(seed,y,sky,zh)
    const {cards,order,number}=deck
    const root=page(lightTitle(),'Lights',{fn:back,label:hangWords},skyQ(sky),feedback)
    const redo=()=>openLights(sky,back)
    const tools=item(root,'pxLightToolbar')
    const label=item(tools,'pxLightLevel')
    put(label,'strong','',stringTitle(sky))
    put(label,'small','',deck.theme)
    grades(tools,redo)
    language(tools,redo)
    const view=item(root,'pxLightScene')
    const drawing=item(view,'pxLightPicture')
    const lamps=item(view,'pxLightChosen')
    lamps.style.setProperty('--bulbs',number)
    const places=order.map(()=>word(lamps,'pxLightSpot','?'))
    const progress=put(view,'p','pxHungCount')
    const task=item(root,'pxLightTask')
    const action=put(task,'h3','pxLightQuestion')
    const buttons=item(task,'pxLightTiles')
    buttons.role='group';buttons.ariaLabel=hangInstruction()
    buttons.dataset.lamps=number
    const note=item(task,'pxLightNote');note.role='status';note.setAttribute('aria-atomic','true')
    const clue=item(task,'pxLightExplain')
    clue.id='pxLightGuide'
    const consult=item(task,'pxLightActions')
    const support=control(consult,'pxLightHint','pxQuiet','',()=>{
      help=!help
      update()
      focusHere(support)
    })
    support.setAttribute('aria-controls','pxLightGuide')
    const sheet=VillagePaper.add(consult,{
      id:'pxLightPaper',key:['lights',sky,y,seed],
      prompt:hangInstruction(),area:buttons,
      lines:()=>[0,3].filter(k=>k<number).map(k=>[
        {text:k?T('More','其他'):T('Cards','卡片')},...cards.slice(k,k+3).map(c=>({text:c.tag,alt:c.spoken,selected:slot.body.picks.includes(c.id)}))
      ]),
      answer:prev=>keys.find(key=>key===prev&&!key.disabled)||keys.find(key=>!key.disabled)
    })
    const pauseButton=control(consult,'pxLightPause','pxQuiet',T('Pause','暫停'),back)
    const done=control(consult,'pxLightView','pxGo',T('See my lights','欣賞我的彩燈'),()=>back('show'))
    const next=control(consult,'pxLightAgain','pxQuiet',T('Play again','再玩一次'),()=>{
      if(!here(root)||document.getElementById('changed16'))return
      if(K.lamps(sky,y).raw!==slot.raw)return conflict()
      openLights(sky,back,true)
    })
    const keys=cards.map(c=>{
      const b=control(buttons,'pxLight'+c.id,'pxLightTile','',()=>choose(c.id))
      const small=item(b,'pxBulbIcon')
      picture(small,54,50,()=>at(27,26,1.14,()=>lightCharm(sky,c.colour)),'pxLampsIcon')
      word(b,'pxTileValue',c.tag)
      b.setAttribute('aria-label',c.spoken)
      b.dataset.source=c.id
      return b
    })
    const lost=()=>document.getElementById('changed16')||!here(root)
    function conflict(){
      if(lost())return
      K.reload()
      const current=K.lamps(sky,y)
      if(!K.count().earned||K.landscape()!==sky||!current.body){back();return}
      lightsPlay(sky,current,back,differentLights())
    }
    function choose(j){
      if(lost()||slot.progress.done||slot.body.picks.includes(j))return
      const value=L.choose(slot.body,j)
      if(!value)return
      const saved=K.light(slot,value)
      if(!saved)return conflict()
      slot=saved
      if(slot.body.miss===-1)help=false
      notice(root)
      update()
      if(slot.progress.done)focusHere(done)
      else if(slot.body.miss>=0){
        focusHere(keys[j])
        const br=note.getBoundingClientRect(),dr=dlg.getBoundingClientRect()
        if(br.bottom>dr.bottom-8&&br.height+keys[j].offsetHeight+26<dr.height){
          const drift=keys[j].getBoundingClientRect().top-dr.top-12
          dlg.scrollTop+=Math.max(0,Math.min(drift,br.bottom-dr.bottom+10))
        }
      }else{
        const at=keys.findIndex((b,k)=>k>j&&!b.disabled)
        focusHere(at===-1?keys.find(b=>!b.disabled):keys[at])
      }
    }
    function paintSky(){
      for(const c of drawing.querySelectorAll('canvas'))c.width=c.height=1
      drawing.replaceChildren()
      const {picks}=slot.body,{done}=slot.progress
      const world=K.count(),first=world.display>=0&&world.display<7?world.display:world.latest
      const pic=picture(drawing,520,138,()=>{
        at(0,0,520/600,()=>riverArt.town(141,36,sky))
        if(done){
          riverArt.firework(first,50,48,.56,.61,1)
          riverArt.firework((first+2)%7,468,48,.54,.68)
        }
        path('M-6 8Q260 64 526 8',null,'#472643',6)
        path('M-6 7Q260 63 526 7',null,'#ffe48f',2.7)
        for(let j=0;j<number;j++){
          const u=(j+.5)/number,x=520*u,a=8+111*u*(1-u)
          const lit=picks[j]!==undefined
          line(x,a,x,66,'#5b2537',3.8);line(x-1,a,x-1,66,'#ffdc83',1.2)
          oval(x,a,4.4,4.4,'#f6c054','#74362e',1.85)
          if(lit){
            poolLight(x,81,63,A.shades(cards[picks[j]].colour)[4]+'c6')
            at(x,78,1.91,()=>lightCharm(sky,cards[picks[j]].colour,true))
            A.spark(x-31,53,.75);A.spark(x+31,96,.63)
          }else{
            oval(x,78,31,31,'#2c214bc4','#ffe3b7',3.1)
            inscription(j+1,x,78,34,'#ffecd5',44)
          }
        }
      },'pxBulbLine')
      pic.ariaHidden='true'
      if(lively()&&picks.length>0)pic.classList.add('pxLightOn')
    }
    function update(){
      const {done:finished,count}=slot.progress,{miss,picks}=slot.body
      root.dataset.finished=finished?'yes':'no'
      const labels=picks.map(j=>cards[j].tag)
      paintSky()
      progress.textContent=(finished?T('All lit!','全部亮起！'):T('Lights on','已點亮'))+' · '+count+'/'+number
      for(let j=0;j<number;j++){
        const place=places[j],value=labels[j]
        place.textContent=value||'?'
        place.dataset.lit=value?'1':'0'
        keys[j].disabled=picks.includes(j)
        keys[j].dataset.wrong=miss===j?'yes':'no'
        keys[j].setAttribute('aria-label',cards[j].spoken+(keys[j].disabled?T(' · Lit',' · 已點亮'):''))
      }
      action.textContent=finished?
        T('Your lights are now on the shelf!',`${stringTitle(sky)}彩燈已掛在珍寶架上！`):hangInstruction()
      buttons.hidden=sheet.hidden=pauseButton.hidden=finished
      done.hidden=next.hidden=!finished
      support.textContent=help?T('Hide hint','收起提示'):finished?T('Why this order?','為甚麼？'):T('Hint','提示')
      support.setAttribute('aria-expanded',String(help))
      note.replaceChildren()
      note.dataset.wrong=miss>=0?'1':'0'
      if(finished)put(note,'strong','',labels.join(' < '))
      else if(miss>=0){
        // Point to a smaller counterexample, without giving away the entire order.
        const prior=cards[order[order.indexOf(miss)-1]],now=cards[miss]
        put(note,'strong','',T(`${now.tag} is larger than ${prior.tag}.`,`${now.tag} 比 ${prior.tag} 大。`))
        if(y>=3)word(note,'',now.equal+' > '+prior.equal)
        word(note,'',T('Find the smallest one left.','找出餘下最小的數值。'))
      }else if(count){
        put(note,'strong','',T(`${labels[count-1]} lights up!`,`${labels[count-1]} 亮起了！`))
        word(note,'',T('Which comes next?','接着是哪一個？'))
      }else put(note,'span','',T('Each number adds a light to your shelf.','按順序點選，每次點亮一盞彩燈。'))
      clue.hidden=!help
      clue.replaceChildren()
      const explain=()=>{
        let tip=deck.tip
        if(y===4)tip+=T(' The whole number is the same, so the bars show just the decimal part.',' 整數部分相同，長棒只顯示小數部分。')
        const buddyTip=item(clue,'pxLightAdvice')
        VillageCoach.showBuddy(buddyTip,null,tip)
        const ids=finished?order:cards.map(c=>c.id).filter(id=>!picks.includes(id))
        for(const id of ids)visualRow(clue,cards[id],y,deck)
      }
      if(help)explain()
    }
    buttons.onkeydown=e=>{
      if(e.isComposing||e.metaKey||e.ctrlKey||e.altKey)return
      const list=keys.filter(k=>!k.disabled),index=list.indexOf(e.target)
      if(index===-1||!['Home','End','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
      e.preventDefault()
      const n=list.length
      const step=e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:1
      const pos=e.key==='Home'?0:e.key==='End'?n-1:(index+step+n)%n
      focusHere(list[pos])
    }
    const changed=e=>{
      if(lost()||e&&e.type==='storage'&&e.key&&!e.key.includes('.phoenix189.'))return
      if(K.lamps(sky,y).raw!==slot.raw||K.landscape()!==sky||!K.count().earned)conflict()
    }
    addEventListener('storage',changed)
    document.addEventListener('visibilitychange',changed)
    live.cleanups.push(()=>{
      removeEventListener('storage',changed)
      document.removeEventListener('visibilitychange',changed)
    })
    update()
  }

  // Use the same cross-year counts on the home button, the shelf and the
  // progress picture. A pin is only a choice of what to look at, never a score.
  function prizeEntries(add,pinned){
    const world=K.count()
    const present=world.started||world.complete||world.earned||pinned==='phoenix'||pinned==='parade'
    if(!present)return
    const friend=world.full?7:world.display>=0?world.display:world.latest
    add('phoenix',T('Phoenix cups','鳳凰獎盃'),world.earned,7,()=>{
      if(world.earned)at(0,0,.27,()=>A.cup(friend,true,world.cups[friend].perfect))
      else at(0,0,.21,()=>A.bird(world.visitor,.38))
    })
    if(world.earned||pinned==='parade')add('parade',paradeTitle(),world.lights,3,()=>{
      riverArt.lantern(0,-3,.71,!!world.lights,0,false)
    })
  }
  function prizeControls(parent,c){
    const world=K.count()
    const status=(id)=>()=>VillageStatus.open(2,id)
    const caption=VillageStatus.label
    const actions=item(parent,'pxPrizeShortcuts')
    const id='pxShelfStatus'
    const route={fn:status(id),label:caption}
    const b=control(actions,id,'pxStatusShelf','',()=>cabinet(c,route,route.fn,caption,'','',route))
    picture(b,54,50,()=>{
      if(world.earned)at(26,24,.26,()=>A.cup(c,true,world.cups[c].perfect,.3))
      else at(27,25,.226,()=>A.bird(c,.3))
    },'pxPrizesIcon')
    word(b,'',T('My shelf','我的珍寶架'))
    const a=control(actions,'pxParadeStatus','pxStatusBoat','',()=>{
      if(!K.count().earned){status('pxCase189')();return}
      pier({fn:status('pxParadeStatus'),label:caption},world.latest)
    })
    picture(a,54,50,()=>riverArt.lantern(26,22,.65,!!world.lights,0,false),'pxPrizesIcon')
    const labels=word(a,'pxMiniBoat')
    put(labels,'strong','',paradeTitle())
    put(labels,'small','',world.earned?totals(world.lights):T('Earn a cup first','先贏一座獎盃'))
    if(!world.earned){
      a.disabled=true
      a.title=T('Win your first cup to start the parade.','贏取首座獎盃後即可開始巡遊。')
    }
  }

  // A ten-piece story for each cup. On each side the pieces form a group of five
  // and a shorter row. The two sets contain ten in every frame, including the opening.
  const storyArt=(()=>{
    const ink='#492847',sand='#ffe396',wood='#804130',deep='#174662',pale='#fff6df'
    const face=(x,y,k=1,smile=false)=>at(x,y,k,()=>{
      for(const side of [-1,1]){
        if(smile)at(side*12,0,1,()=>path('M-5 0Q0 -8 5 0',null,ink,3))
        else{
          oval(side*12,0,3.8,5.4,ink)
          oval(side*12-1,-1.6,1.42,1.8,'#fffcf2')
        }
        oval(side*19,5.5,4.2,2.45,'#fa8787')
      }
      path('M-4 5Q0 10 4 5',null,ink,2.2)
    })
    function token(i,j){
      if(i===0)A.lantern(0,-1,.64,true)
      if(i===1){
        A.fruit(0,1,1.28,0)
        path('M-9 7Q-3 11 4 10',null,'#ed610f',1.7)
      }
      if(i===2){
        oval(0,-10,3.3,4.5,null,wood,2)
        oval(0,8,4,5,'#ff7543',ink,1.8)
        path('M-13 6Q-9 3 -9 -3C-9 -14 9 -14 9 -3Q9 3 13 6L13 8Q0 10 -13 8Z',grad(-11,20,'#fff9ac','#ffbc18','#ed7c21'),wood,1.8)
        path('M-4 -4L-5 1',null,'#fffce3',3)
        line(-11,5,11,5,wood,1.6)
      }
      if(i===3)at(0,0,.327,()=>A.bloom([0,2,6][j%3],.8))
      if(i===4){
        path('M-5 11L-13 -1Q-16 -7 -9 -9Q-7 -14 -2 -11Q2 -16 6 -11Q12 -12 12 -6Q18 -3 10 4L5 11Z',grad(-11,23,'#fffce4','#ffa999','#fc7960'),'#673e55',1.9)
        for(let v of [-1,0,1])line(v*2,8,v*8,-7+(v?2:0),'#b04954',1.5)
        rect(-5,7,10,5,2,'#ffefba','#673e55',1.5)
      }
      if(i===5){
        star(0,0,16,ink);star(0,0,13.1,'#ffe05a');star(-1,-2,7,'#fff6ab')
      }
      if(i===6){
        path('M0 1L-5 14L-9 11L-14 11L-4 -1M1 0L6 13L8 10L13 10L3 -2','#eb4e70',ink,1.45)
        path('M0 -2C-16 -19 -20 14 -1 3C20 15 16 -19 0 -2Z','#fc81bd',ink,1.8)
        oval(0,0,4,4,'#ffde65',ink,1.45)
      }
      if(i===7)at(0,0,.82,()=>A.feather(j%7,true,-.16))
    }
    function pieces(i,x,n,start,t){
      // Draw the bear's star path behind the stars, in order along each row.
      if(i===5&&n>5&&start<5&&x>240){
        const second=n-5
        const end=x+(second-1)*15.1
        path('M'+(x-60.4)+' 28h120.8L'+end+' 72H'+(x-(second-1)*15.1),null,'#c3d9ff',2)
      }
      for(let k=0;k<n;k++){
        const col=k%5,row=Math.floor(k/5)
        const u=x+(col-(Math.min(5,n-5*row)-1)/2)*30.2
        const v=(n<=5?50:28+44*row)+Math.sin(t*1.8+start+k)*1.15
        at(u,v,.92,()=>token(i,start+k))
      }
    }
    function bridge(right,on,t){
      if(right){
        const trim=on?'#ffca51':'#cf7248'
        line(0,-69,0,15,wood,5)
        path('M-6 -62Q-24 -45 -55 -14Q-27 -7 -5 -11Z',pale,wood,2)
        path('M6 -61Q48 -50 57 -13L6 -9Z',grad(-60,54,'#ff9272','#de3258'),wood,2)
        for(let v=0;v<3;v++)line(9,-45+v*13,28+v*11,-44+v*12,trim,1.8)
        path('M-68 -3Q-13 4 68 -4L47 22H-42Z','#8f4267',ink,2.8)
        path('M-66 -1Q1 8 66 -2L58 8Q-6 14 -57 8Z',trim,ink,2)
        for(const x of [-35,-14,8,29])oval(x,15,3.2,3.2,sand)
        if(on){
          oval(0,31,58,5,'#fda76894')
          for(let k=0;k<4;k++)line(-28-4*k,35+4*k,38-9*k,35+4*k,'#ffe796ad',2)
        }
        g.rotate(-.03*Math.cos(t))
        path('M0 -69Q16 -75 34 -66L1 -56Z',trim,ink,1.7)
      }else{
        path('M-77 -18Q0 -76 77 -18V20H44C38 -23 -39 -23 -44 20H-77Z',grad(-40,63,'#f46049','#a31f41'),ink,2.75)
        path('M-77 -10Q0 -70 77 -10',null,sand,4)
        for(let k=-3;k<=3;k++){
          const y=-67+k*k*3
          rect(k*23-3,y,6,25,2,'#db4360',ink,1.55)
          oval(k*23,y,4.7,4.7,on?'#fff39b':'#fde3c1',wood,1.8)
        }
        path('M-75 -39Q0 -95 75 -39',null,wood,8)
        path('M-75 -39Q0 -95 75 -39',null,on?'#ffed79':'#e88264',4)
        for(let s of [-1,1])rect(s*61-19,14,38,10,3,'#e39150',wood,2)
        if(on){
          path('M-76 29Q-66 36 -45 31 Q0 74 45 31 Q65 36 76 29 L77 40Q0 75 -77 40Z','#ea6d6688')
          path('M-74 44Q0 71 74 44',null,'#ffdd8e',3)
          for(let x=-66;x<67;x+=22){
            const y=54-x*x*.0029+Math.sin(x+t*3)
            line(x-5,y,x+4,y,'#ffef9b',2)
          }
        }
      }
    }
    function market(right,on,t){
      if(right){
        rect(-46,-53,94,69,8,'#fce094',wood,2)
        for(let x of [-44,43])line(x,-78,x,-24,wood,5)
        for(let x of [-32,32])oval(x,15,11,11,'#935a4a',wood,2)
        rect(-56,-30,112,7,3,'#dc8552',wood,2)
        for(let k=-3;k<=3;k++)rect(k*16-8,-77,16,21,5,k%2?'#fa6a55':pale,wood,1.8)
        path('M-19 -20H18L13 9H-15Z',on?'#f69a17':pale,wood,2)
        path('M6 -4L9 -21L17 -24',null,'#00756b',3)
        for(let k=-1;k<=1;k++)rect(k*22-7,-48,14,16,3,'#ffb321',wood,1.7)
      }else{
        path('M-58 -14H58L76 22H-76Z','#fffbdf',wood,2)
        for(let j=-2;j<3;j++)line(j*22,-9,j*26,18,'#ed807e',9)
        for(let j=0;j<2;j++)line(-61-j*5,-5+j*16,61+j*5,-5+j*16,'#e33c586b',8)
        path('M-31 -39C-24 -86 27 -86 31 -39',null,wood,7)
        path('M-46 -42H46L34 5H-34Z',grad(-42,47,'#ffda80','#de8134'),wood,2.8)
        for(let y of [-25,-15,-5])line(-35,y,35,y,wood,1.5)
        for(let x=-2;x<=2;x++)line(x*17,-38,x*14,2,wood,1.7)
        rect(-49,-48,98,11,4,on?'#eb4562':'#388875',wood,2)
        path('M-24 -44H6V-17L-10 -8L-24 -18Z',pale,wood,1.7)
        line(-18,-22,1,-22,'#ee5874',4)
      }
    }
    function clockwork(right,on,t){
      if(!right){
        line(-68,24,69,24,wood,5)
        rect(-57,-27,111,38,6,'#da4142',ink,2.4)
        rect(-55,-69,46,61,6,'#186780',ink,2.45)
        rect(-62,-75,59,10,3,'#ffc84a',wood,2)
        rect(-47,-59,30,27,5,pale,ink,2)
        rect(19,-60,17,31,3,'#3c6097',ink,2)
        rect(13,-62,29,9,3,'#ee6547',ink,2)
        oval(50,-12,12,19,'#fec857',ink,2)
        for(let x of [-33,4,33])at(x,10,x===-33?1.1:.82,()=>{
          oval(0,0,14,14,'#523953',ink,2)
          oval(0,0,10,10,'#ffbd52')
          g.rotate(t*(on?1.7:.19))
          for(let i=0;i<4;i++){g.rotate(Math.PI/2);line(0,0,0,9,ink,2)}
        })
        for(let j=0;j<3;j++)oval(28+14*j,-71-j*9+Math.cos(t*2+j)*2,7+j*2,5+j,on?'#fff1de':'#ffecc044')
      }else{
        rect(-67,5,132,12,5,'#ea4d4e',ink,2)
        for(let x of [-47,46])oval(x,18,10,10,'#ffc755',wood,2)
        at(0,-37,.645,()=>VillageMythArt.dragon(2,t,on))
      }
    }
    function garden(right,on,t){
      if(right){
        oval(0,8,73,22,'#46b0c6','#286586',2)
        oval(0,7,52,16,'#93d968','#275939',2)
        path('M0 7L34 24L53 13Z','#46b0c6')
        at(-3,on?-29-6*Math.sin(3*t):-22,1,()=>{
          oval(0,7,33,23,'#71b951','#1c5847',2.3)
          oval(0,11,21,16,'#fedb83')
          for(let s of [-1,1]){
            oval(s*26,21,15,7,'#93df68',ink,2)
            oval(s*19,-22,15,14,'#7dcb62',ink,2)
          }
          oval(0,-10,37,23,'#95dd68','#264934',2)
          face(0,-15,1.37,on)
        })
      }else{
        for(let r=0;r<5;r++){
          const x=45-r*6
          rect(-x,5-r*17,x*2,20,10,r%2?'#f5a731':'#ffd754',wood,2.4)
        }
        oval(0,3,12,17,'#522946',wood,2)
        for(const s of [-1,1])at(56*s+4*Math.sin(t+s),-43+15*s+4*Math.cos(t+s),1,()=>{
          oval(-6,-8,6,9,pale,ink,1.6,-.54)
          oval(4,-9,6,9,pale,ink,1.6,.64)
          oval(0,0,12,8,'#ffce3a',ink,1.75)
          line(-4,-7,-4,7,ink,3)
          line(3,-7,3,7,ink,3)
        })
      }
    }
    function castle(right,on,t){
      if(!right){
        for(let x of [-45,0,45]){
          let y=x?-31:-62
          rect(x-18,y,36,76-(x?30:0),3,sand,wood,2.5)
          rect(x-22,y-5,44,14,2,'#e7a35b',wood,2.2)
          for(let u of [-14,0,14])rect(x+u-5,y-10,10,8,1,sand,wood,1.7)
          rect(x-5,y+15,10,13,4,wood)
        }
        at(0,5,1,()=>{
          for(let s of [-1,1]){
            line(20*s,5,38*s,-7,'#853536',5)
            oval(37*s,-11,10,11,'#ff7057',ink,2)
            path('M'+37*s+' -13l5 -11h-10Z',sand)
            for(let k=0;k<3;k++)line(15*s,7,(24+5*k)*s,20-3*k,ink,2.5)
          }
          oval(0,1,26,17,'#fc6956',ink,2.35)
          face(0,-4,.9,on)
        })
      }else{
        path('M-68 16V-27C-68 -78 68 -78 68 -27V16H39V-8C39 -46 -39 -46 -39 -8V16Z',sand,wood,2.5)
        for(let v of [-1,1]){
          rect(51*v-19,-26,38,10,3,'#dd9743',wood,2)
          rect(51*v-19,6,38,12,2,'#f3c465',wood,2)
          line(28*v,-55,16*v,-28,wood,2)
        }
        for(let s of [-1,1])oval(26*s,11,14,9,'#50b27a','#174835',2.2,.5*s)
        oval(0,3,27,20,'#39a591','#224a31',2.2)
        oval(0,-4,22,18,'#a5d969','#224a31',2.3)
        face(0,-7,.86,on)
      }
    }
    function dream(right,on,t){
      A.cloud(-4,6,1.4,'#decbff')
      at(0,-28+Math.cos(t)*2,.95,()=>{
        const fur=right?'#eda174':pale
        for(let s of [-1,1]){
          oval(22*s,-26,right?17:10,right?16:29,fur,ink,2.5,s*.32)
          oval(22*s,-26,right?10:5,right?10:22,right?'#b04e4a':'#f5ada5',null,0,s*.32)
        }
        oval(0,0,39,32,fur,ink,2.7)
        if(right)oval(0,9,16,13,pale)
        face(0,-3,1.23,!on)
        oval(0,1,right?7:4,3.6,right?ink:'#ea6772')
        for(let s of [-1,1])oval(24*s,24,11,9,fur,ink,2)
      })
      A.cloud(12,20,1.25,'#fff2df')
    }
    function kites(right,on,t){
      at(0,-31+Math.cos(t*2)*3,1,()=>{
        g.rotate((right?.17:-.17)+.046*Math.sin(t*1.3))
        path('M0 0Q16 32 0 47T-7 66',null,ink,1.8)
        if(right){
          path('M-44 -46L-22 -33Q0 -42 22 -33L44 -46L37 13Q29 37 0 42Q-37 37 -38 13Z','#7b4bb6',ink,2.45)
          for(let s of [-1,1])oval(17*s,-8,16.5,18,'#ffebb7',ink,2)
          face(0,-8,1.3,on)
          path('M-7 5H7L0 16Z','#ffbb42',wood,1.5)
          for(let s of [-1,1])path('M'+6*s+' 28l'+9*s+' -4',null,'#e6b1fc',3.8)
        }else{
          path('M-28 0L-58 -29Q-73 -1 -54 32Z','#ffba45',ink,2.3)
          path('M-42 0Q-25 -43 21 -35Q75 -25 61 12Q36 47 -13 29Z','#ef604c',ink,2.7)
          for(let x of [-14,3])at(x,0,1,()=>path('M0 -26Q-21 2 0 28',null,sand,7))
          face(32,-2,.97,on)
        }
      })
    }
    function racers(right,on,t,who){
      const y=on?-13-3*Math.sin(t*2):6
      if(!right){
        at(0,y,1,()=>{
          for(let s of [-1,1])line(27*s,-29,15*s,3,ink,2)
          oval(0,-49,43,35,'#f4755d',ink,2.3)
          oval(0,-49,28,35,'#ffde76',ink,1.8)
          oval(0,-49,12,35,'#6bc6d0',ink,1.8)
          rect(-21,-1,42,24,4,'#c47434',wood,2)
          at(0,-8,.24,()=>A.bird(who,t,'wink'))
          rect(-23,0,46,7,2,sand,wood,1.5)
        })
      }else at(0,y,1,()=>{
        path('M43 -42L69 -76L70 -28L46 -21Z','#f67560',ink,2.5)
        oval(0,-39,61,34,'#55bfaa',ink,2.7)
        oval(0,-39,59,18,'#ffe28d',ink,1.8)
        rect(-27,-4,52,19,6,'#cb6938',wood,2)
        at(-2,-27,.47,()=>VillageMythArt.dragon(3,t,on))
        rect(-29,-7,58,7,3,pale,wood,1.8)
      })
    }
    const stages=[bridge,market,clockwork,garden,castle,dream,kites,racers]
    const skies=[
      ['#37206a','#d86582','#ffbd7d','#682858','#174d73'],
      ['#178eb3','#92e2f3','#fff9af','#80b45c','#58a166'],
      ['#e67370','#ffcc77','#fff3c1','#bd725b','#975442'],
      ['#419c99','#aee5cb','#fff3b4','#6cba69','#479471'],
      ['#189acc','#7dd7fb','#ffefb6','#30adc3','#ffe6a1'],
      ['#21164a','#483894','#c883bf','#734a9c','#533377'],
      ['#785096','#fd968a','#ffdb85','#7474a4','#628956'],
      ['#3c69be','#7dcbff','#fff1cb','#8194bc','#4785b8']
    ]
    function paint(i,side,left,who,t,friend){
      const [up,mid,down,hill,land]=skies[i]
      rect(0,0,480,264,0,grad(0,218,up,mid,down))
      for(let x of [-8,98,176,272,390,478])A.cloud(x+5*Math.sin(t*.48+x),120+(x%27),.95,'#fffceb65')
      path('M0 148L27 135L71 166L145 128L205 180L289 170L365 126L448 176L480 133V264H0Z',hill)
      path('M0 199Q60 177 160 201Q245 222 305 194Q405 173 480 195V264H0Z',land)
      if(i===0||i===4)for(let k=0;k<23;k++){
        const x=(k*139)%480,y=219+(k*7)%47
        line(x-9,y,x+7,y-1,i===0?'#ffedb781':'#d78b4c8c',1.9)
      }
      if(i===7)for(let k=0;k<7;k++){
        g.beginPath();g.arc(240,297,201-6*k,Math.PI,Math.PI*2);g.strokeStyle=A.shades(k)[3];g.lineWidth=6.35;g.stroke()
      }
      for(let j=0;j<2;j++){
        const x=j?393:87,active=side===j
        rect(x-81,4,162,94,21,i===5?(active?'#352672':'#5d5897'):active?'#fff1ac':'#fff9e7d6',active?'#603049':'#805f7280',2)
        if(active)rect(x-78,7,156,88,18,null,'#ffa128',2)
        pieces(i,x,j?10-left:left,j?left:0,t)
        if(active&&i!==5){
          for(let k=0;k<5;k++){
            at(x,182,1,()=>{
              g.rotate((k-2)*.725)
              A.spark(0,-80,.75+.22*Math.sin(t*3+k),'#fffbea')
            })
          }
        }
        oval(x,224,64,7,'#42224433')
        at(x,202+(i===0&&j?2*Math.sin(t*1.3):0),1,()=>stages[i](j,active,t,who))
      }
      A.cloud(233,230,1.55,'#fbcc84')
      A.cloud(233,223,1.56,'#fffbdd')
      at(240,71+Math.cos(t*1.7)*2,.613,()=>A.bird(who,t,side===-1?'rest':'win',1))
      VillageStudio.buddyArt(friend,240,230,1.122,side===-1?2:6,t,0)
      for(let j=0;j<2;j++)at(j?291:190,241,1,()=>A.cloud(0,0,.92,pale))
    }
    return paint
  })()

  // Each cup opens one short story. The choices are suggestions, not extra
  // questions. Changing a picture never changes a saved flight, star or trophy.
  const tales=[
    ['Lights on the river','河上的燈火',
     'We have 10 lanterns. Where shall we hang more?','有 10 個燈籠。哪裏多掛幾個好呢？',
     'Bridge','小橋','Ferry','渡船',7,4,
     'A second bridge shines upside down in the river!','河水倒映着燈光，多了一道倒轉的小橋！',
     'The ferry glows like a firefly all the way home.','渡船就像螢火蟲，閃閃發亮地回家去。',
     'Five lights stand still. Five sail away.','五盞燈留在橋上，五盞燈跟着船走了。'],
    ['Before the picnic','野餐前',
     'Ten oranges are ripe. Where shall we send more?','10 個橙成熟了。哪裏多送幾個好呢？',
     'Picnic basket','野餐籃','Juice cart','果汁車',6,2,
     'Peel, split, pass it on! A picnic under the trees.','剝一剝，分一分！大家在樹下野餐。',
     'Squeeze! The cups fill up with tiny bubbles.','用力一榨！杯裏的橙汁冒出小氣泡。',
     'Five to eat and five to squeeze. Lunch is ready!','五個當水果，五個榨汁。開飯了！'],
    ['A noisy parade','熱鬧的巡遊',
     'Ten little bells! Who will lead the parade with more bells?','有 10 個小鈴鐺！誰掛上較多鈴鐺，帶領大家巡遊呢？',
     'Toy train','玩具火車','Dragon float','龍形花車',9,3,
     'Chug, chug, ding! The train pulls out in front.','嚓嚓，叮叮！小火車先開動了。',
     'The dragon dips its nose. The bells start to dance!','龍兒點點頭，小鈴鐺跟着跳起舞來！',
     'Five bells each. Off they go side by side!','各有五個鈴鐺，一起出發吧！'],
    ['The busy garden','小花園真熱鬧',
     'Let’s plant 10 flowers. Which spot gets more?','一起種 10 朵花吧！哪個地方多種幾朵好呢？',
     'Beehive','蜂巢旁','Frog pond','池塘邊',8,1,
     'Bzz! The bees bring home a sweet treat.','嗡嗡！小蜜蜂把香甜的花蜜帶回家。',
     'Splash! A frog leaps out to smell the flowers.','撲通！小青蛙跳出水面，聞一聞花香。',
     'Five by the bees and five by the frog. What a garden!','蜂巢旁五朵，池塘邊五朵。花園真美！'],
    ['Sandcastle day','沙堡日',
     'We found 10 shells. Which castle gets more?','我們找到 10 個貝殼。哪座沙堡多放幾個好呢？',
     'Crab’s tower','小蟹的塔','Turtle’s gate','小龜的門',7,2,
     'The crab climbs sideways to polish the highest shell.','小蟹橫着爬上塔，把最高的貝殼擦得亮亮的。',
     'The turtle invites everyone through the shiny gate.','小龜邀請大家穿過閃亮的拱門。',
     'Five on each castle. The two neighbours wave hello.','每座沙堡有五個貝殼。兩位鄰居揮手打招呼。'],
    ['Bedtime stars','晚安小星星',
     'Ten stars are awake. Who gets the brighter sky?','10 顆星星醒來了。誰的天空更明亮呢？',
     'Rabbit','小兔','Bear','小熊',6,3,
     'Rabbit stays up to count the stars again.','小兔捨不得睡，又數了一遍星星。',
     'Bear draws a path from star to star with one paw.','小熊伸出小手，把星星連成一條小路。',
     'Five stars each. Both friends fall asleep.','各有五顆星星。兩個好朋友都睡着了。'],
    ['A race on the wind','乘風比賽',
     'The wind is here! Which kite gets more of the 10 bows?','起風了！10 個蝴蝶結，哪隻風箏多繫幾個呢？',
     'Fish kite','小魚風箏','Owl kite','貓頭鷹風箏',8,4,
     'The fish swims through a sea of clouds.','小魚在雲海裏游來游去。',
     'The owl twirls. Its bows flutter all the way round!','貓頭鷹轉了一圈，蝴蝶結也跟着飛舞！',
     'Five bows each. Two tails dance together.','各有五個蝴蝶結。兩條風箏尾一起跳舞。'],
    ['Over the rainbow','飛越彩虹',
     'Ten magic feathers lift two friends. Who flies higher?','10 根魔法羽毛帶着兩位朋友升空。誰飛得更高呢？',
     'Balloon','熱氣球','Airship','飛船',9,1,
     'The balloon peeks over the rainbow. The village looks tiny!','熱氣球越過彩虹。村莊變得好小啊！',
     'Up goes the airship to chase a pink cloud!','飛船升上高空，追着一朵粉紅色的雲！',
     'Five each. They fly home wing to wing.','各有五根羽毛。兩位朋友並肩飛回家。']
  ]
  const storyName=()=>T('Cup story','獎盃故事')
  function tenLesson(y,n){
    const other=10-n
    const reduced=k=>k===10||k===0?String(k/10):k===5?'1/2':k%2===0?k/2+'/5':k+'/10'
    if(y===1)return [T('Take away','減法'),'10 − '+n+' = '+other]
    if(y===2)return [T('Difference','相差多少'),Math.max(n,other)+' − '+Math.min(n,other)+' = '+Math.abs(n-other)]
    if(y===3)return [T('Tenths','十分之幾'),n+'/10 + '+other+'/10 = 1']
    if(y===4)return [T('Decimals','小數'),(n/10).toFixed(1)+' + '+(other/10).toFixed(1)+' = 1']
    if(y===5)return [T('Simplest form','最簡分數'),reduced(n)+' + '+reduced(other)+' = 1']
    return [T('Percentages','百分數'),(n*10)+'% + '+(other*10)+'% = 100%']
  }
  function bookButton(parent,i,back){
    const b=control(parent,'pxReadBook','pxBookDoor','',()=>openBook(i,back))
    const small=picture(b,46,38,()=>{
      for(let s of [-1,1])at(23,34,1,()=>{
        g.scale(s,1)
        path('M0 0Q10 -4 21 -2V-28Q12 -31 0 -26Z','#e9b761','#613542',2)
        path('M0 -4Q7 -12 19 -6V-31Q11 -33 0 -28Z','#fff9e6','#613542',1.6)
        at(10,-20,.52,()=>A.sign(i===7?(s===1?6:0):i,A.shades(i)[1],'#fff9e6'))
      })
    },'pxOpenBook')
    small.ariaHidden=true
    const txt=item(b,'pxReadTitle')
    put(txt,'strong','',storyName()+' ›')
    word(txt,'',tales[i][+zh])
    return b
  }
  function openBook(i,back,left=5,started=false,each=false,printPage=false){
    if(!K.count().cups[i].has)return back()
    const text=tales[i],read=n=>text[n+(+zh)]
    const names=[read(4),read(6)]
    const title=read(0),line=read(2)
    const photoName=()=>T('Story picture','故事圖片')
    const toStory=()=>{openBook(i,back,left,started,each);focusId('pxMakeBook')}
    const asPicture=()=>openBook(i,back,left,started,each,true)
    const root=printPage?page(photoName(),'Postcard',{fn:toStory,label:storyName},i):
      page(storyName(),'Book',{fn:()=>{back();focusId('pxReadBook')},label:()=>trophy(i)},i)
    const who=i===7?K.count().latest:i,friend=buddy
    const side=()=>left===5?-1:left>5?0:1
    const finale=()=>read(side()===-1?14:side()?12:10)
    const fact=()=>left+' + '+(10-left)+' = 10'
    const label=()=>names[0]+' '+left+' · '+names[1]+' '+(10-left)
    const alt=()=>[title,label(),line,started?finale():''].filter(Boolean).join(' · ')
    const draw=t=>storyArt(i,side(),left,who,t,friend)
    if(printPage)return print()
    const story=item(root,'pxBookCover')
    const bar=item(story,'pxTop')
    put(bar,'strong','',title)
    language(bar,()=>openBook(i,back,left,started,each))
    const pic=picture(story,480,264,draw,'pxBookArt',alt(),true)
    const counts=item(story,'pxBookCounts')
    const parts=names.map((n,u)=>{
      const cell=item(counts,'pxBookGroup')
      word(cell,'',n)
      return put(cell,'strong','',u?10-left:left)
    })
    const words=item(root,'pxBookWords')
    put(words,'p','pxLine',line)
    const options=item(words,'pxBookChoice pxToggle')
    options.role='group';options.ariaLabel=line
    const choose=names.map((name,s)=>control(options,'pxWay'+s,'pxQuiet',name,()=>{
      change(text[8+s])
    },started&&side()===s))
    const ending=item(words,'pxBookEnding')
    ending.role='status';ending.setAttribute('aria-atomic','true')
    const total=put(ending,'strong','')
    const verse=put(ending,'p','pxLine')
    const tools=item(words,'pxBookTools')
    const explore=control(tools,'pxExploreTen','pxQuiet',T('Move one at a time','逐個移動'),()=>{
      each=!each
      sync()
      if(each)focusId(left===10?'pxGiveRight':'pxGiveLeft')
    })
    explore.setAttribute('aria-controls','pxChangeTen')
    const move=item(tools,'pxBookMove')
    move.id='pxChangeTen'
    const first=control(move,'pxGiveLeft','pxQuiet',T('← Move 1','← 移 1'),()=>change(left+1))
    first.ariaLabel=T('Move one to ','移一個到')+names[0]
    control(move,'pxShareTen','pxQuiet','5 + 5',()=>change(5))
    const last=control(move,'pxGiveRight','pxQuiet',T('Move 1 →','移 1 →'),()=>change(left-1))
    last.ariaLabel=T('Move one to ','移一個到')+names[1]
    const scale=item(move,'pxTenScale')
    scale.ariaHidden=true
    const numbers=Array.from({length:10},()=>word(scale,''))
    const second=put(move,'p','pxTenLesson')
    second.role='status'
    const make=control(words,'pxMakeBook','pxGo',photoName()+' ›',asPicture)
    const hint=put(words,'p','pxFine',T('Try a different ending. Your cup stays safe.','試試不同的結局吧！獎盃會保留。'))
    // Only encode a full-resolution PNG when a pupil asks for a copy. Moving
    // pieces and switching the ending use a single lightweight drawing.
    function print(){
      const h=each?465:436
      const bar=item(root,'pxTop')
      put(bar,'strong','',trophy(i))
      language(bar,asPicture)
      const mat=item(root,'pxPostcardPaper')
      const board=VillageStudio.sheet(mat,520,h),image=put(mat,'img','pxBookPhoto')
      const caption=[alt(),fact(),each?tenLesson(year,left).join(' · '):''].filter(Boolean).join(' · ')
      image.alt=caption;image.hidden=true
      board.className='pxBookPhoto'
      board.removeAttribute('aria-hidden');board.role='img';board.ariaLabel=caption
      const actions=item(root,'pxSaveBookTools')
      const save=put(actions,'a','pxSavePrint pxSaveBook',T('Save story picture','儲存故事圖片'))
      save.id='pxSaveBook';save.hidden=true
      control(actions,'pxKeepPlaying','pxQuiet',T('Change the story','改寫故事'),toStory)
      const note=put(root,'p','pxFine',T('Save the picture or press and hold it. There is no name on it.','可儲存或長按這幅圖，圖中不含姓名。'))
      const screen=()=>{
        if(!here(root))return
        image.hidden=true;save.hidden=true;save.removeAttribute('href')
        board.hidden=false;note.textContent=T('Take a screenshot to keep this story.','截圖就可以保留這個故事。')
      }
      const changed=e=>{
        if(e.key&&!e.key.includes('.phoenix189.'))return
        K.reload()
        if(!here(root))return
        if(!K.count().cups[i].has)return back()
      }
      window.addEventListener('storage',changed)
      live.cleanups.push(()=>{
        window.removeEventListener('storage',changed)
        image.onerror=null;image.removeAttribute('src');save.removeAttribute('href')
        board.width=board.height=1
      })
      let drawn=false
      try{
        if(!board.getContext('2d',{willReadFrequently:true}))throw Error('No drawing area')
        VillageStudio.still(board,520,h,()=>{
          const edge=A.shades(i===7?5:i)[0]
          rect(0,0,520,h,0,'#ffefce')
          rect(5,5,510,h-10,20,'#fff9e7',edge,3.5)
          inscription(title,260,30,23,edge,376)
          at(43,31,.25,()=>A.cup(i,true,K.count().cups[i].perfect,.9))
          at(478,32,.209,()=>A.bird(who,.4,'wink'))
          at(20,55,1,()=>draw(.734))
          rect(20,55,480,264,1,null,edge,1.5)
          inscription(names[0]+' · '+left,119,342,17,edge,182)
          inscription(names[1]+' · '+(10-left),401,342,17,edge,182)
          inscription(fact(),260,342,19,'#005349',113)
          if(each)inscription(tenLesson(year,left).join(' · '),260,370,17,'#005349',476,830)
          inscription(line,260,h-58,15,'#543632',478,740)
          inscription(finale(),260,h-32,16,edge,477,840)
        })
        drawn=true
        const href=board.toDataURL('image/png')
        if(!href.startsWith('data:image/png;base64,'))throw Error('No story')
        save.download='MathQuiz-Story-'+(i+1)+'-'+left+'-'+(10-left)+(each?'-P'+year:'')+(zh?'-HK':'')+'.png'
        save.href=href;save.hidden=false
        image.onerror=screen
        image.src=href;image.hidden=false;board.hidden=true
      }catch{
        if(drawn)return screen()
        board.hidden=true;note.textContent=T('The picture could not load. Your cup is safe.','圖片未能載入。你的獎盃已保留。')
        control(actions,'pxBookTryAgain','pxQuiet',T('Try again','再試一次'),asPicture)
      }
    }
    function sync(){
      parts[0].textContent=left;parts[1].textContent=10-left
      for(let j=0;j<2;j++){
        choose[j].setAttribute('aria-pressed',String(started&&side()===j))
        parts[j].parentNode.dataset.larger=String(side()===j)
      }
      total.textContent=fact()
      verse.textContent=started?finale():T('Choose who gets more to see what happens.','選一邊多放幾個，看看會發生甚麼事。')
      hint.hidden=!started
      tools.hidden=!started
      explore.setAttribute('aria-expanded',String(each))
      explore.textContent=each?T('Close number play','收起移動按鈕'):T('Move one at a time','逐個移動')
      move.hidden=!each
      first.setAttribute('aria-disabled',String(left===10))
      last.setAttribute('aria-disabled',String(left===0))
      numbers.forEach((cell,index)=>cell.className=index<left?'pxTenLeft':'pxTenRight')
      second.textContent=tenLesson(year,left).join(' · ')
      pic.ariaLabel=alt()
      const animation=[...live.anim].find(p=>p.canvas===pic)
      animation?.draw(.734)
      make.hidden=!started
    }
    function change(n){
      if(!here(root)||n<0||n>10)return
      if(!K.count().cups[i].has)return back()
      left=n;started=true
      sync()
    }
    function updated(e){
      if(e.key&&!e.key.includes('.phoenix189.'))return
      K.reload()
      if(!here(root))return
      if(!K.count().cups[i].has)return back()
      sync()
    }
    window.addEventListener('storage',updated)
    live.cleanups.push(()=>{
      window.removeEventListener('storage',updated)
    })
    sync()
  }

  function result(slot,route,news){
    const row=slot.body
    if(!row||!slot.progress.done)return lobby(activeFlight(),route)
    const {best,first,won}=slot.progress
    const i=row.c,world=K.count(),award=world.cups[i],rain=won&&world.full&&news?.fresh
    const again=()=>result(slot,route,rain?{fresh:true}:undefined)
    const root=page(won?(first===10?T('10/10 on the first try!','10 題全部一次答對！'):T('9/10 · You won!','9/10 · 你贏了！')):T('Round complete','完成這一輪'),'Finish',{fn:()=>lobby(i,route),label:title},i)
    root.dataset.result=won?'won':'practice'
    const column=item(root,'pxScene')
    if(won)picture(column,440,222,t=>A.trophyScene(i,true,award.perfect,t),'pxMural',trophy(i),true)
    else picture(column,480,220,t=>A.scene(i,t,10,'rest'),'pxMural',name(i)+T(' at ','在')+place(i),true)
    const cap=item(column,'pxCaption')
    put(cap,'strong','',won?trophy(i):place(i))
    word(cap,'',won?earnedLabel():T('10 feathers','10 根羽毛'))
    const story=item(root,'pxStory')
    const heading=!won?T(first+'/10 on the first try',first+'/10 題一次答對'):
      rain?T('Seven colours together!','七色齊集！'):news?.fresh?T('You won the ','你贏得了')+trophy(i)+T('!','！'):
      news?.shine?T('Gold star added!','添上金星了！'):first===10?T('A perfect round!','這一輪滿分！'):T('You earned your cup!','你贏得了獎盃！')
    greeting(story,heading,i,again)
    put(story,'p','pxLine',colours[i][8+(+zh)])
    const score=item(root,'pxResults')
    const stats=item(score,'pxStats')
    for(const [label,value] of [[T('Answered','已答'),'10'],[T('Correct','答對'),first+'/10'],[gradeName(row.y)+T(' best','最佳'),best+'/10']]){
      const card=item(stats,'pxStat')
      put(card,'strong','',value)
      word(card,'',label)
    }
    const q=M.pack(row.seed,row.y,i,zh)[9]
    const comment=item(score,'pxTalk pxSuccess')
    comment.role='status'
    const finalPick=row.picks[9][0],lastMiss=won&&finalPick!==q.answer
    if(lastMiss)restartRow(score,comment,10,null,q.show(finalPick),q.show(q.answer),first,'win')
    VillageCoach.showBuddy(comment,lastMiss?null:news?.cheer||null,(lastMiss?'':'✓ ')+q.work)
    const note=won?(first===10?T('★ Ten right on the first try. Your cup has a gold star.','★ 10 題一次答對，獎盃上有金星了。'):
      award.perfect?T('Your cup and its gold star are safe.','已獲得的獎盃和金星都會保留。'):
      T('Your cup is in the Treasure Room. Score 10/10 to add a gold star.','獎盃已放在寶藏室。答對全部 10 題可添上金星。')):
      award.has?T('Your earlier prize is safe. Try another round.','已獲得的獎品會保留。再挑戰一輪吧！'):
      T('Score at least 9/10 to win the cup in a new round.','再開一輪，答對至少 9 題即可贏得獎盃。')
    put(score,'p','pxFine',note)
    const actions=item(root,'pxActions')
    const checkAnswers=()=>review(slot,route,again,()=>T('My result','我的成績'))
    if(!won){
      control(actions,'pxRetryRound','pxGo',T('Try 10 new questions','再試 10 道新題目'),()=>{
        if(!here(root)||document.getElementById('changed16'))return
        if(K.retry().conflicts||row.y!==year||K.record(i,row.y).raw!==slot.raw)return moved(i,route)
        const attempt=K.start(slot,i,row.y)
        if(attempt)question(attempt,route)
        else moved(i,route)
      })
      control(actions,'pxReview','pxQuiet',T('Review my answers','重溫答案'),checkAnswers)
      control(actions,'pxChooseBird','pxQuiet',T('Choose a bird','選鳳凰'),()=>lobby(i,route))
      return
    }
    const toCup=()=>gallery(i,route,again,()=>T('My result','我的成績'))
    if(rain)control(actions,'pxRainbow','pxGo',T('See the rainbow','欣賞彩虹'),()=>rainbow(i,route,again,()=>T('My result','我的成績')))
    if(world.full)skyLink(actions,'p',()=>year===row.y?again():lobby(i,route),()=>T('My result','我的成績'))
    control(actions,'pxSeeCup',rain?'pxQuiet':'pxGo',T('See my trophy','欣賞我的獎盃'),toCup)
    control(actions,'pxReview','pxQuiet',T('My 10 answers','我的 10 題'),checkAnswers)
    const next=nextColour(i,world)
    control(actions,'pxNextBird','pxQuiet',T('Meet ','去找')+name(next),()=>lobby(next,route))
    const displayed=world.display===i
    const goHome=()=>{
      if(!here(root)||document.getElementById('changed16'))return
      const retried=K.retry()
      if(retried.conflicts)return moved(i,route)
      K.reload()
      const latest=K.count()
      if(!latest.cups[i].has||latest.display!==world.display||!displayed&&!K.display(i,world.display)){
        return gallery(i,route,again,()=>T('My result','我的成績'),T('Check your latest trophies.','請查看最新獎盃紀錄。'))
      }
      H.open(K.notice()||T('Tap the '+trophy(i)+' to open your trophy case.','點一下'+trophy(i)+'，打開你的獎盃櫃。'))
    }
    control(actions,'pxPrizeHome','pxPrize',displayed?T('See it at home','回家看看獎盃'):T('Display at home','擺放在我的家'),goHome)
    if(displayed)put(root,'p','pxFine',T('This cup is already on display in My Home.','這座獎盃已擺放在「我的家」。'))
  }
  function review(slot,route,back,label,showRetries=false,selected,best=false){
    const row=slot.body
    const i=row.c,deck=M.pack(row.seed,row.y,i,zh)
    const retried=deck.map((q,j)=>j).filter(j=>row.picks[j][0]!==deck[j].answer)
    const title=()=>best?T('My best flight','我的最佳飛行'):T('My 10 answers','我的 10 題')
    const redo=()=>review(slot,route,back,label,showRetries,selected,best)
    const root=page(title(),'Review',{fn:back,label},i)
    greeting(root,gradeName(row.y)+' · '+name(i),i,redo)
    if(retried.length){
      const tabs=item(root,'pxToggle')
      const choose=(miss,id)=>{
        review(slot,route,back,label,miss,undefined,best)
        focusId(id)
      }
      control(tabs,'pxAll','pxQuiet',T('All 10','全部 10 題'),()=>choose(false,'pxAll'),!showRetries)
      control(tabs,'pxMissed','pxQuiet',T('Missed','答錯')+' · '+retried.length,()=>choose(true,'pxMissed'),showRetries)
    }
    practiceButtons(root,row,redo,retried)
    const list=item(root,'pxReviewList')
    for(const [j,q] of deck.entries()){
      const guesses=row.picks[j]
      const hit=guesses[0]===q.answer
      if(showRetries&&hit)continue
      const node=put(list,'details','pxStep')
      node.dataset.review=j
      const summary=put(node,'summary','')
      word(summary,'pxIndex',j+1)
      word(summary,'pxMini',q.prompt)
      word(summary,'pxFlag',hit?'★':'✕').ariaLabel=hit?T('Correct','答對'):T('Missed','答錯')
      const detail=item(node,'pxReviewDetail')
      D.render(detail,D.draw(q,zh,true))
      if(!hit){
        const attempts=q.show(guesses[0])
        const first=put(detail,'p','pxFirstPick',T('Your answer · ','你的答案 · ')+attempts)
        const why=B.clue(q,guesses[0])
        if(why!==q.hint)put(first,'small','pxFirstWhy',why)
      }
      put(detail,'p','pxClue',q.hint)
      worked(detail,q)
      put(detail,'p','pxMath','✓ '+q.work)
      if(retried.length!==1||retried[0]!==j)control(detail,'pxSimilar'+j,'pxSimilar',T('Try one like this','試一道相似題'),()=>{
        if(!here(root))return
        selected=j
        practise(row,[j],redo,undefined,'pxSimilar'+j)
      })
      node.open=j===(selected??retried[0]??0)
      node.ontoggle=()=>{
        if(!node.open||!here(root))return
        selected=j
        for(const other of list.children)if(other!==node)other.open=false
      }
    }
    control(root,'pxBack','pxGo',T('Done','完成'),back)
  }
  function shelf(parent,handler,compact=false,returnRoute=null){
    const world=K.count()
    const row=item(parent,'pxMiniCase'+(compact?' pxCompact':''))
    const head=item(row,'pxCaseTitle')
    put(head,'strong','',shelfName())
    word(head,'',earnedLabel())
    const bar=control(row,'pxCase189','pxCaseButton','',()=>handler(world.full?7:world.earned?world.latest:activeFlight()))
    picture(bar,455,104,()=>{
      rect(0,0,455,104,12,grad(0,104,'#462846','#753c46','#ae6237'))
      for(let j=0;j<7;j++){
        const col=world.cups[j],x=32.5+j*65
        rect(x-30,4,60,81,17,grad(4,76,col.has?A.shades(j)[1]:'#59324c','#6f4254'),col.has?'#ffdb82':'#9e6062',1.55)
        oval(x,78,28,5,'#442639')
        if(col.has)at(x,47,.389,()=>A.cup(j,true,col.perfect))
        else{
          at(x,46,.218,()=>A.bird(j,.35))
          rect(x-5,67,10,7,2,'#f1ceb0')
          oval(x,67,3,4,null,'#f1ceb0',1.8)
        }
      }
      A.shelf(2,81,451,10)
    },'pxGlass')
    word(bar,'pxGlassLabel',world.earned?T('Open my trophy case','打開我的獎盃櫃'):T('Win my first trophy','贏取第一座獎盃'))
    bar.ariaLabel=bar.textContent+' · '+earnedLabel()
    if(compact&&(world.earned||VillageStudio.read().pin==='parade'))prizeControls(row,world.full?7:world.earned?world.latest:activeFlight())
    if(!compact&&returnRoute)paradeLink(row,'pxDock189',returnRoute,world.latest)
    return row
  }
  // A rainbow needs one cup in each colour. When it is won, keep only
  // the birds without stars in this list. Never start or reset an attempt here.
  function rainbowGoals(root,world,route){
    const stars=world.full
    const missing=world.cups.slice(0,7).filter(cup=>stars?!cup.perfect:!cup.has)
    if(!missing.length)return
    const panel=item(root,'pxMissing')
    panel.role='group'
    const goal=stars?T('Stars to collect','還要收集的金星'):T('Cups to collect','還要收集的獎盃')
    const head=put(panel,'strong','pxGoalTitle',goal+' · '+gradeName(year))
    head.id='pxAim'
    panel.setAttribute('aria-labelledby',head.id)
    const choices=item(panel,'pxRoutes')
    for(const [order,cup] of missing.entries()){
      const i=cup.i
      const slot=K.record(i)
      const progress=slot.progress
      const busy=progress&&!progress.done&&!progress.ended
      const choice=control(choices,order?'pxNeed'+i:'pxVisit','pxRoute','',()=>lobby(i,route))
      choice.dataset.need=String(i)
      paint(choice,i)
      icon(choice,i)
      const words=word(choice,'pxRouteText')
      word(words,'',short(i))
      if(busy)put(words,'small','',T('Resume','繼續')+' '+progress.feathers+'/10')
      choice.ariaLabel=name(i)+' · '+gradeName(year)+' · '+(busy?
        T('Resume · '+progress.feathers+' of 10 solved','繼續 · 已解開 '+progress.feathers+'/10 題'):
        stars?T('Try for a gold star','挑戰金星'):T('Try for the '+trophy(i),'挑戰'+trophy(i)))
    }
  }
  function gallery(i=K.count().latest,route=homeRoute(),back=H.resume,label=H.label,msg=''){
    const changes=K.retry()
    if(changes.conflicts)msg=T('Check your latest trophies.','請查看最新獎盃紀錄。')
    const world=K.count()
    if(!Number.isInteger(i)||i<0||i>7)i=world.latest
    const award=world.cups[i],again=()=>gallery(i,route,back,label)
    const root=page(shelfName(),'Gallery',{fn:back,label},i,msg)
    const scene=item(root,'pxScene')
    picture(scene,440,222,t=>A.trophyScene(i,award.has,award.perfect,t),'pxMural',trophy(i)+(award.has?'':T(' · Locked',' · 待解鎖')),award.has)
    const cap=control(scene,'pxAllShelf','pxCaption pxToCase','',()=>cabinet(i,route,back,label))
    put(cap,'strong','',T('My shelf ›','我的珍寶架 ›'))
    word(cap,'',earnedLabel()+' · ★ '+world.perfect+'/7')
    cap.ariaLabel=cabinetTitle()+' · '+earnedLabel()+T(' · '+world.perfect+'/7 gold stars',' · '+world.perfect+'/7 顆金星')
    const choose=item(root,'pxChoose')
    greeting(choose,trophy(i),i,again)
    if(i===7&&world.full)skyLink(choose,'p',again,shelfName)
    palette(choose,i,true,j=>gallery(j,route,back,label))
    const actions=item(root,'pxActions')
    const mission=item(root,'pxMission')
    if(i===7){
      if(award.perfect){
        put(mission,'p','pxLine',T('All seven colours have gold stars. Now your Rainbow Cup has a star too!','七色獎盃都有金星了，彩虹盃也添上了一顆！'))
      }else{
        put(mission,'p','pxLine',award.has?
          T('The Rainbow Cup is yours! To add its star, get all 10 right on your first try with each bird listed here.','你贏得了彩虹盃！和下方的鳳凰逐一挑戰，每輪十題都一次答對，就能為彩虹盃添上金星。'):
          T('Score at least 9/10 with each bird below to unlock the Rainbow Cup.','與下方每隻鳳凰各挑戰一輪，每輪答對至少 9 題，就能贏得彩虹盃。'))
        rainbowGoals(award.has?mission:actions,world,{fn:again,label:()=>trophy(7)})
      }
    }else if(award.has){
      put(mission,'p','pxLine',T(`You helped the ${name(i)} at ${place(i)}.`,`你在${place(i)}幫助了${name(i)}。`))
      const years=item(mission,'pxYearsWon')
      for(let win of award.wins.slice().sort((a,b)=>a.y-b.y)){
        word(years,'',gradeName(win.y)+' · '+win.best+'/10'+(win.best===10?' ★':''))
      }
      put(mission,'small','pxSmallText',T('Best first tries for each year','各年級一次答對題數的最高紀錄'))
    }else{
      put(mission,'p','pxLine',T(`Score at least 9/10 with the ${name(i)} to earn this cup.`,`與${name(i)}挑戰，一輪內答對至少 9 題，即可獲得這座獎盃。`))
    }
    if(award.has){
      const display=world.display===i
      const swap=()=>{
        if(!here(root))return
        const ok=K.display(display?-1:i,world.display)
        const msg=ok?display?T('The cup is back in the case.','這座獎盃已放回櫃裏。'):
          T(trophy(i)+' is on display in My Home.',trophy(i)+'已擺放在「我的家」。'):T('Check your latest trophies.','請查看最新獎盃紀錄。')
        gallery(i,route,back,label,msg)
        focusId('pxDisplay')
      }
      control(actions,'pxDisplay',display?'pxQuiet':'pxGo',display?T('Put back in the case','放回獎盃櫃'):T('Display in My Home','擺放在我的家'),swap,display)
      control(actions,'pxSeeHome',display?'pxGo':'pxQuiet',H.label(),()=>H.open())
      if(display)put(mission,'small','pxSmallText',T('On display in My Home','已擺放在「我的家」'))
      control(actions,'pxPrint','pxPrize',printName(),()=>keepsake(i,again))
      if(i===7)control(actions,'pxRainbow','pxPrize',T('See the rainbow','欣賞彩虹'),()=>rainbow(world.latest,route,again,shelfName))
    }
    if(award.has)bookButton(mission,i,again)
    if(award.has)paradeLink(mission,'pxParade',{fn:again,label:shelfName},i)
    if(i!==7||award.perfect){
      const choice=i===7?nextColour(world.latest,world):i
      control(actions,'pxVisit',award.has?'pxQuiet':'pxGo',T('Meet ','去找')+name(choice),()=>lobby(choice,route))
    }
    if(award.has&&i!==7&&!award.perfect)put(root,'p','pxFine',T('★ Get all 10 right on the first try in any year to add a star to this cup.','★ 任一年級 10 題一次答對，即可為這座獎盃添上金星。'))
  }
  function rainbow(i,route,back,label){
    const world=K.count()
    if(!world.full)return gallery(7,route,back,label)
    const root=page(trophy(7),'Rainbow',{fn:back,label},7)
    const again=()=>rainbow(i,route,back,label)
    picture(root,480,230,t=>A.rainbowSky(t,world.mask,world.perfect===7),'pxMural',T('Seven phoenixes soar around the Rainbow Cup.','七隻鳳凰在彩虹盃上方飛翔。'),true)
    greeting(root,T('Seven colours, one sky','七色鳳凰共飛翔'),7,again)
    skyLink(root,'p',again,()=>trophy(7))
    put(root,'p','pxLine',T('Lanterns glow, the market opens and the tower rings. From the bamboo to the bay, friends look up. The stars and kites are shining together.','燈籠亮了，市場開了，鐘聲響了。從竹園到帆船灣，朋友們抬頭一看，星光和風箏在同一片天空閃耀。'))
    put(root,'p','pxFine',world.perfect===7?T('★ Seven gold stars! Your Rainbow Cup has a gold star too.','★ 集齊七顆金星，彩虹盃也添上了金星！'):T('Earn a star on each cup to add one to the Rainbow Cup.','每座獎盃都獲得金星後，彩虹盃也會添上金星。'))
    control(root,'pxShowRainbow','pxGo',T('See my Rainbow Cup','欣賞我的彩虹盃'),()=>gallery(7,route,back,label))
    control(root,'pxMoreBirds','pxQuiet',title(),()=>lobby(i,route))
  }
  function skyClue(q,v){
    if(q.myth){
      const why=DragonNotebook.compare(q.myth,v,zh)
      return why?[why.title,why.check].filter(Boolean).join(' '):q.hint
    }
    if(!q.steps)return B.clue(q,v)
    if(!q.options.includes(v)||v===q.answer)return q.hint
    const [type,a,b,c,d]=q.model
    const check=(expression,n,goal)=>expression+' = '+n+(n<goal?' < ':' > ')+goal
    const add=(n,m,all)=>check(n+' + '+m,n+m,all)
    const times=(n,m,all)=>check(n+' × '+m,n*m,all)
    switch(type){
      case 'sky/plus':return v>=a?check(v+' − '+a,v-a,b):q.hint
      case 'sky/gap':case 'sky/take':case 'sky/missing':return add(b,v,a)
      case 'sky/share':return times(v,b,a-c)
      case 'sky/sets':return v>=c?check(v+' − '+c,v-c,a*b):q.hint
      case 'sky/mean':return times(v,3,a+b+c)
      case 'sky/sent':return add(v,c,a*b)
      case 'sky/rim':return check(v+' ÷ 2',v/2,a+b)
      case 'sky/sail':return times(v,2,a*b)
      case 'sky/cable':return add(v,c,a*100+b)
      case 'sky/tank':return v===a*b?T('That is the area of the base. Include the depth of the water.','這是底面積。還要算水深。'):q.hint
      case 'sky/travel':return v===a*b?T('The speed is per hour. Change minutes to hours.','速率是以每小時計算的。把分鐘換算成小時。'):q.hint
      case 'sky/case':return v===q.answer/(c/d)?T('That is one layer. How many layers fit?','這是一層的數量，可以疊多少層？'):q.hint
      case 'sky/percent':return v===a-q.answer?T('That counts the other colours. Find the gold group.','那是其他顏色的數量，請找出金色的數量。'):q.hint
      case 'sky/whole':return times(v,a-b,a*c)
      case 'sky/part':case 'sky/rest':return times(v,a,c*(type==='sky/part'?b:a-b))
      default:return q.hint
    }
  }

  // Each model uses its actual operands. No symbol locations are inferred from text.
  function skyDiagram(q,help){
    const [kind,a,b,c,d]=q.model,mode=kind.slice(4)
    const nodes=[],ticks=[],ink='#203958',teal='#11655f',gold='#fac758',blue='#6eb5ef',soft='#dcf6f0',plum='#634483'
    const shape=(tag,attrs,text)=>nodes.push([tag,attrs,text])
    const path=(d,fill='none',stroke=ink,w=2.2,dash='')=>shape('path',{d,fill,stroke,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round','stroke-dasharray':dash||'none'})
    const rect=(x,y,width,height,fill=soft,stroke=ink,rx=8)=>shape('rect',{x,y,width,height,fill,stroke,rx,'stroke-width':2})
    const label=(x,y,s,size=19,fill=ink)=>shape('text',{x,y:y+size*.34,'font-size':size,'text-anchor':'middle','font-weight':800,fill},String(s))
    const tag=(x,y,s,w=84,fill=soft,sz=19)=>{
      rect(x-w/2,y-17,w,34,fill);label(x,y,s,sz)
    }
    const arrow=(x,y,x2)=>path('M'+x+' '+y+'H'+x2+'m-7 -6l7 6-7 6','none',teal,2.7)
    const dot=(x,y,r,fill,stroke=ink)=>shape('circle',{cx:x,cy:y,r,fill,stroke,'stroke-width':1.7})
    function symbol(x,y,fill,r=10,canCount=false){
      if(q.kind==='p'){
        const points=Array.from({length:10},(_,i)=>{
          const u=(i*36-90)*Math.PI/180,l=(i%2?.49:1)*r*1.13
          return (x+Math.cos(u)*l).toFixed(1)+' '+(y+Math.sin(u)*l).toFixed(1)
        })
        path('M'+points.join('L')+'Z',fill,ink,1.6)
      }else{
        rect(x-r*.5,y-r*1.1,r,r*.5,'#8470b1',ink,2)
        dot(x,y+r*.12,r*.9,fill)
        path('M'+(x-r*.5)+' '+(y-r*.05)+'l'+r*.32+' -'+r*.35,'none','#fff',1.8)
      }
      if(canCount)ticks.push({x,y,r:10,name:'light'})
    }
    let h=108,alt=q.prompt
    const cm=n=>n+T(' cm',' 厘米')
    const toClock=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
    const cells=(labels,ops)=>{
      const count=labels.length,step=380/count
      labels.forEach((s,j)=>{
        const x=10+step*(j+.5)
        tag(x,54,s,step-30,[soft,'#ffebc1','#e9e2ff'][j%3],String(s).length>6?16:20)
        if(j)label(x-step/2,54,ops[j-1],23,teal)
      })
    }
    if(mode==='plus'||mode==='gap'||mode==='missing'||mode==='take'){
      const early=q.year===1
      if(early&&mode==='plus'){
        for(let i=0;i<a+b;i++)symbol(56+i%10*32,32+44*Math.floor(i/10),i<a?gold:blue,11,true)
      }else if(early&&(mode==='take'||mode==='missing')){
        h=116
        for(let i=0;i<a;i++){
          const x=56+i%10*32,y=36+44*Math.floor(i/10),cross=i>=a-b,bright=mode==='take'?!cross:i<b
          symbol(x,y,bright?gold:'#eceaf3',11,mode==='take'?bright:!bright)
          if(mode==='take'&&cross)path('M'+(x-12)+' '+(y+12)+'l24 -24','none','#ac3d39',3)
        }
        if(help)alt+=mode==='take'?T(' The dark ones are crossed out.','斜線劃去熄滅的數量。'):T(' Find the empty spaces.','數一數未填的空位。')
      }else if(mode==='plus'){
        const split=332*a/(a+b)
        rect(34,13,split,38,'#ffe599',ink,3);rect(34+split,13,332-split,38,'#c3e3ff',ink,3)
        label(34+split/2,32,a);label(200+split/2,32,b)
        path('M34 62v10h332v-10');label(200,88,'?')
      }else{
        const end=34+332*b/a
        rect(34,12,332,34,'#ffe599',ink,3)
        label(200,29,a)
        rect(34,61,end-34,34,'#c3e3ff',ink,3)
        label((34+end)/2,78,b)
        path('M'+end+' 61H366V95H'+end,'none',teal,2,'5 4')
        label((end+366)/2,78,'?',19,teal)
        if(early&&help){
          for(let j=0;j<a;j++){
            if(j>0)path('M'+(34+332*j/a)+' 61v6m0 22v6','none','#365d8d',1.2)
            if(j>=b)ticks.push({x:34+332*(j+.5)/a,y:78,name:'light',r:9})
          }
        }
      }
    }else if(mode==='sets'&&q.year===2){
      h=134
      const dx=366/a
      for(let i=0;i<a;i++){
        const x=17+dx*(i+.5)
        rect(x-22,9,44,116,i%2?soft:'#fff2cc',ink,12)
        for(let j=0;j<b;j++)symbol(x-10+(j%2)*20,26+Math.floor(j/2)*27,i%2?blue:gold,8,true)
      }
    }else if(mode==='share'){
      h=122
      tag(109,25,a,66,'#ffe4a8')
      if(c){label(161,25,'−',24);tag(212,25,c,62,'#fce4da')}
      if(c){arrow(249,25,280);tag(321,25,'?',62)}
      else{label(166,25,'÷',24);tag(219,25,b,66);arrow(260,25,285);tag(325,25,'?',62)}
      const dx=366/b
      for(let i=0;i<b;i++){
        const x=17+dx*(i+.5),r=Math.min(30,dx*.44)
        path('M'+(x-r)+' 80h'+2*r+'l-7 15h-'+(2*r-14)+'Z',i%2?gold:blue)
        label(x,66,'?',18,teal)
        path('M'+(x-r)+' 102q'+r/2+' -4 '+r+' 0t'+r+' 0','none','#337dba',2)
      }
    }else if(mode==='clock'){
      h=105
      const mid=Math.floor(a/60)*60+60
      path('M52 73H348M52 62v22M348 62v22M200 63v20','none',teal,3)
      path('M60 65Q123 12 191 65M209 65Q271 12 339 65','none',plum,2.4,'5 4')
      tag(53,25,toClock(a),86);tag(347,25,toClock(b),86,'#ffe5ae')
      label(200,41,help?toClock(mid):'?',19,plum)
      label(124,89,T('? min','? 分鐘'),16);label(275,89,T('? min','? 分鐘'),16)
    }else if(mode==='cable'){
      // The small offcut stays to scale, even when it is narrower than its label.
      const cut=352*c/(a*100+b),x=376-cut
      rect(24,39,352,29,'#e0faf4',ink,0)
      rect(x,39,cut,29,'#ffb095',ink,0)
      path('M'+x+' 31v41','none','#a04234',2.1,'4 4')
      const mid=(x+376)/2
      path('M'+mid+' 70v5L355 89H348','none','#813e36',1.7)
      label(200,20,a+T(' m ',' 米 ')+cm(b))
      label(309,88,cm(c),17,'#813e36');label((24+x)/2,88,cm('?'))
    }else if(mode==='rim'||mode==='sail'){
      h=134
      const box=mode==='rim'
      const scale=Math.min((box?223:206)/a,85/b),width=a*scale,height=b*scale
      const x=(box?184:215)-width/2,y=98-height
      if(box){
        rect(x,y,width,height,soft,ink,0)
        if(help)path('M'+x+' '+y+'h'+width+'V98H'+x+'Z','none','#b7681b',4)
      }else{
        const foot=x+width*.32,mark=Math.min(9,width*.2)
        path('M'+x+' 98L'+foot+' '+y+'L'+(x+width)+' 98Z','#ffe49b')
        path('M'+foot+' '+y+'V98','none',teal,2,'4 3')
        path('M'+foot+' '+(98-mark)+'h'+mark+'V98','none',teal,1.8)
        if(help)path('M'+foot+' '+y+'h'+width+'L'+(x+width)+' 98','none',plum,2,'5 4')
        path('M'+(x-5)+' 98h-8V'+y+'h8M'+(x-13)+' '+y+'H'+foot,'none',teal,1.2,'3 3')
      }
      label(x+width/2,116,cm(a),18)
      label(box?x+width+49:x-55,(y+98)/2,cm(b),17,teal)
    }else if(['whole','rest','part','percent'].includes(mode)){
      const percent=mode==='percent',units=percent?20:a,part=percent?b/5:b
      const w=340/units,x=30+w*part
      for(let j=0;j<units;j++)rect(30+j*w,33,w,38,j<part?'#ffda72':'#c2e7f3',ink,0)
      label(200,15,mode==='whole'?'?':percent?a:c)
      label((30+x)/2,89,percent?b+'%':b+'/'+a,17)
      label((x+370)/2,89,mode==='whole'?c:mode==='rest'?'?':'',17,teal)
      if(percent)alt+=T(' The strip has twenty equal parts.','長條分成二十等份。')
    }else if(mode==='tank'||mode==='case'){
      h=157
      // One scale for the front face and one consistent receding direction.
      const cubes=mode==='case',space=cubes?234:279
      const scale=Math.min(space/(a+.6*b),98/(c+.35*b))
      const w=a*scale,v=c*scale,dx=.6*b*scale,dy=.35*b*scale
      const x=73+(space-w-dx)/2,y=110-v,r=x+w
      rect(x,y,w,v,cubes?'#ffe4ab':'#afe7fa',ink,0)
      path('M'+x+' '+y+'l'+dx+' -'+dy+'h'+w+'l-'+dx+' '+dy+'Z',cubes?'#fff1c4':'#d5f8ff')
      path('M'+r+' '+y+'l'+dx+' -'+dy+'v'+v+'l-'+dx+' '+dy+'Z',cubes?'#fac765':'#71b3de')
      path('M'+(x+dx)+' '+(y-dy)+'v'+v+'l-'+dx+' '+dy+'M'+(x+dx)+' '+(110-dy)+'h'+w,'none','#537f92',1.6,'4 4')
      label(x+w/2,137,cm(a),17)
      label(r+dx*.6+24,120,cm(b),16)
      label(x-36,(y+110)/2,cm(c),16)
      if(cubes){
        if(help){
          const step=d*scale
          for(let j=1;j<a/d;j++)path('M'+(x+step*j)+' 110V'+y+'l'+dx+' -'+dy,'none','#8c560d',1.15)
          for(let j=1;j<b/d;j++)path('M'+(x+dx*j*d/b)+' '+(y-dy*j*d/b)+'h'+w+'v'+v,'none','#8c560d',1.15)
          for(let j=1;j<c/d;j++)path('M'+x+' '+(y+step*j)+'h'+w+'l'+dx+' -'+dy,'none','#8c560d',1.15)
        }
        // Enlarged key for a single cube, independent of the crate view.
        rect(326,32,36,36,'#e1d6ff',ink,0)
        path('M326 32l16 -10h36l-16 10Z','#f4ebff')
        path('M362 32l16-10v36l-16 10Z','#bfabf4')
        label(352,86,cm(d),16)
      }
    }else if(mode==='mean'){
      ;[a,b,c].forEach((v,j)=>{
        const x=70+130*j
        tag(x,30,v,68,['#ffe6ac','#cdf3f2','#e2d9ff'][j])
        path('M'+(x-44)+' 54h88l-15 20h-58Z',j%2?blue:gold)
        label(x,91,help?'?':'ABC'[j])
      })
    }else if(mode==='travel'){
      tag(84,31,a+T(' km/h',' 公里/小時'),145,soft,17);tag(316,31,b+T(' min',' 分鐘'),134,'#ffebbc')
      path('M25 74H375','none',teal,3,'6 4')
      dot(25,74,7,gold);dot(375,74,7,blue);tag(200,75,T('? km','? 公里'),100,'#fff')
    }else if(mode==='sent'||mode==='sets'){
      if(help)cells([a,b,c],['×',mode==='sent'?'−':'+'])
      else{
        tag(64,54,a,88);tag(196,54,b,88,'#ffebbc');tag(336,54,c,88,'#ede1ff')
        label(130,54,'×');label(266,54,'?')
      }
    }else throw Error('Unknown chapter diagram')
    return {h,alt,kind,background:'#fffdf6',nodes,ticks}
  }
  // These doors are created only after a pupil completes the relevant set.
  const skyInk=k=>k==='d'?1:5
  const skyName=k=>k==='d'?T('Light Dragon','光龍'):T('Aurora Phoenix','極光鳳凰')
  const skyPlace=k=>k==='d'?T('Dawn Lighthouse','晨曦燈塔'):T('Starlight Bridge','星光橋')
  const skyMedal=k=>k==='d'?T('Sunstone','日光石'):T('Aurora Cup','極光盃')
  const skyReveal=k=>k==='d'?T('A sixth light!','第六道光！'):T('An eighth feather!','第八根羽毛！')
  const skyRule=()=>T('Score at least 19/20 to win. A second miss ends the round.','答對至少 19 題即可得獎。答錯兩題，本輪便會結束。')
  const skyBeat=(k,part)=>({
    d:[
      T('The lamps on the quay flicker on.','碼頭的燈亮起來了！'),
      T('The boats can see the harbour!','小船看見海港了！'),
      T('One last turn of the lighthouse lens…','再轉動一下燈塔的透鏡……'),
      T('The beacon is guiding every boat home.','燈塔照亮了每艘船的歸途。')
    ],
    p:[
      T('The first star finds its place.','第一顆星星歸位了。'),
      T('Starlight reaches the middle of the bridge.','星光照到橋中央了！'),
      T('A ribbon of light curls over the bay…','一道彩光在海灣上空飄起……'),
      T('The aurora dances above the whole village.','極光在村莊上空起舞。')
    ]
  })[k][part]
  const skyPosition=s=>s.solved?s.idx+2:s.idx+1
  const skyResume=s=>s.ended?restartLabel():T('Continue · '+skyPosition(s)+'/20','繼續 · 第 '+skyPosition(s)+'/20 題')
  const skyGrades=ys=>ys.map(gradeName).join(T(', ','、'))
  function skyLink(parent,k,back,label){
    const info=K.skyProgress(k)
    if(!info)return null
    const s=info.slot.progress,busy=s&&!s.done
    const button=control(parent,'skyDoor'+k,'skyDoor191','',()=>{
      if(!parent.isConnected||document.getElementById('changed16'))return
      if(!K.eligible(k,true))return back()
      skyIntro(k,{fn:back,label})
    })
    button.dataset.visitor=k
    button.dataset.skyPrize=info.has?'yes':'no'
    const icon=art(button,90,90,()=>SkyArt.seal(k,info.has,info.started))
    icon.className='skySeal191'
    const copy=word(button,'skyWords191')
    const title=info.has?skyMedal(k):info.started?skyName(k):skyReveal(k)
    const hint=busy?gradeName(year)+' · '+skyResume(s):info.has?skyName(k)+' · '+T('Earned','已獲得')+' '+skyGrades(info.wins):
      info.paused.length?T('Resume in ','繼續挑戰 ')+skyGrades(info.paused):
      info.started?T('Try again · 20 questions','再試一次 · 20 題'):
      k==='d'?T('Five stones glow. Who is waking up?','五顆寶石發光了，誰醒來了？'):T('Seven cups shine. Who is calling?','七座獎盃發光了，誰在呼喚？')
    put(copy,'strong','',title)
    put(copy,'small','',hint)
    word(button,'skyOpen191','›').ariaHidden='true'
    return button
  }
  function skyTreasures(parent,back,label,home=false){
    if(!K.eligible('d')&&!K.eligible('p'))return
    const box=item(parent,'skyShelf191')
    box.setAttribute('role','group')
    box.ariaLabel=T('Sky visitors','天空的訪客')
    skyLink(box,'d',back,label)
    skyLink(box,'p',back,label)
    if(!home&&K.skyProgress('d')?.has&&K.skyProgress('p')?.has){
      control(box,'skyPair','skyPair191',T('Picture together · Dawn and night','一起拍照 · 晨光與星夜'),()=>skyPicture('both',{fn:back,label}))
    }
  }
  function skyTrack(box,slot,idx){
    const {body,progress:s}=slot,k=body.k
    const desc=T(s.answered+' of 20 answered, '+s.first+' correct','已答 '+s.answered+'/20 題，答對 '+s.first+' 題')
    picture(box,450,78,t=>SkyArt.track(k,body.picks,s,t),'skyRibbon191',desc,true)
    const stage=item(box,'skyRoute191')
    const parts=k==='d'?[T('Quay','碼頭'),T('Boats','船隊'),T('Tower','燈塔'),T('Beacon','燈光')]:
      [T('Stars','星星'),T('Bridge','星橋'),T('Bay','海灣'),T('Aurora','極光')]
    const part=Math.floor(idx/5)
    parts.forEach((s,j)=>{
      const tag=word(stage,'',s)
      if(j===part)tag.setAttribute('aria-current','step')
      if(j<part)tag.dataset.past='yes'
    })
  }
  function skyScene(parent,k,solved,prize=false){
    const area=item(parent,'skyScene191')
    const alt=k==='d'?T('A golden dragon at a lighthouse above a fishing village.','金色的光龍守護漁村上方的燈塔。'):T('A phoenix with a flowing tail flies over the bridge under the northern lights.','長尾鳳凰在極光下飛過星光橋。')
    picture(area,480,240,t=>SkyArt.scene(k,t,solved,prize),'skyHero191',alt+(prize?' · '+skyMedal(k):''),true)
    const caption=item(area,'skyCaption191')
    put(caption,'strong','',skyPlace(k))
    word(caption,'',prize?'★ '+skyMedal(k):k==='d'?T('Dragon 6','第六條龍'):T('Phoenix 8','第八隻鳳凰'))
    return area
  }
  function skyChanged(k,route){
    if(document.getElementById('changed16'))return
    K.reload()
    if(!K.eligible(k,true))return route.fn()
    skyIntro(k,route,T('Your progress changed. Check the latest round here.','進度有更新，請先核對最新的一輪。'))
  }
  function skyPlay(slot,route){
    const {seed,y,k}=slot.body
    const lesson={
      sky:true,seed,changed:()=>skyChanged(k,route),source:Array.from({length:20},(_,j)=>j),
      cards:hk=>SkyMath.pack(seed,y,k,hk),
      next(current,choice){
        const now=K.steer(current,k,y,choice)
        if(!now)skyChanged(k,route)
        return now
      },
      restart:(root,current)=>skyGo(root,k,current,route,true),
      finish:(end,cheer)=>skyFinish(end,route,cheer)
    }
    question(slot,{fn:()=>skyIntro(k,route),label:()=>T('Back','返回')},undefined,false,{n:0},lesson)
  }
  function skyGo(root,k,slot,route,restart=false){
    if(!here(root)||document.getElementById('changed16'))return
    if(K.retry().conflicts||!K.eligible(k,true)||slot.id!==K.journey(k).id||K.journey(k).raw!==slot.raw)return skyChanged(k,route)
    const s=slot.progress
    if(s?.ended)restart=true
    const now=s&&!s.done&&!restart?(s.solved?K.steer(slot,k,year,null):slot):K.steer(slot,k,year,'start',restart)
    if(!now)return skyChanged(k,route)
    skyPlay(now,route)
  }
  function skyIntro(k,route,note=''){
    if(document.getElementById('changed16'))return
    if(K.retry().conflicts)note=T('Your latest answers are here.','這是你最新的作答紀錄。')
    if(!K.eligible(k,true))return route.fn()
    const info=K.skyProgress(k),slot=info.slot,s=slot.progress,active=s&&!s.done
    const again=()=>skyIntro(k,route),root=page(skyName(k),'Sky',route,skyInk(k),note)
    root.dataset.sky=k;root.skyReturn191=()=>skyChanged(k,route)
    const left=item(root,'skySide191'),right=item(root,'skySide191')
    skyScene(left,k,s?.feathers||0,info.has)
    const welcome=active&&s.feathers>=5?skyBeat(k,Math.floor(s.feathers/5)-1):info.has?skyBeat(k,3):
      k==='d'?T('“Your five stones woke me! Will you help me light the way home for the boats?”','「五顆寶石喚醒了我！一起點亮燈塔，帶小船回家吧！」'):
      T('“I followed the glow of your seven cups. Let’s weave a bridge of stars across the bay!”','「我跟着七座獎盃的光來了！一起在海灣上架起星光橋吧！」')
    put(left,'p','skyHello191',welcome)
    const top=item(right,'pxTop')
    const heading=item(top,'pxTitle')
    put(heading,'strong','',active?(!s.ended?T('Round paused','已暫停'):roundEnd()):s?.done?T('Play again','再玩一次'):T('20 questions','20 題挑戰'))
    grades(top,again)
    language(top,again)
    const goal=item(right,'skyGoal191')
    goal.id='skyRule'
    const stamp=art(goal,110,114,()=>at(55,63,1,()=>SkyArt.prize(k)))
    stamp.className='skyGoalArt191'
    const detail=item(goal,'skyWords191')
    put(detail,'strong','',skyMedal(k)+(info.has?' ✓':''))
    put(detail,'span','',skyRule())
    if(info.has)put(detail,'small','',T('Won in ','已獲得 · ')+skyGrades(info.wins))
    if(s){
      picture(right,450,78,t=>SkyArt.track(k,slot.body.picks,s,t),'skyRibbon191',T('Your last answers','上次的作答紀錄'))
      const line=item(right,'skyNumbers191')
      word(line,'',chanceLine(s.first,s.misses,20))
      word(line,'',s.best===null?T('Answered ','已答 ')+s.answered+'/20':T('Best ','最佳 ')+s.best+'/20')
    }
    const actions=item(right,'pxActions')
    control(actions,'skyStart','pxGo',active?skyResume(s):s?.done?T('Try 20 new questions','再試 20 道新題目'):T('Start · 20 questions','開始 · 20 題'),()=>skyGo(root,k,slot,route)).setAttribute('aria-describedby','skyRule')
    const side=item(right,'pxActions')
    if(s?.done)control(side,'skyReview','pxQuiet',T('My 20 answers','我的 20 題'),()=>skyReview(slot,route,again))
    if(s?.best!=null&&(!s.done||s.best>s.first))control(side,'skyBest','pxQuiet',T('My best round','我的最佳一輪'),()=>skyReview(slot,route,again,true))
    if(info.has)control(side,'skyPicture','pxPrize',T('My prize picture','我的獎品紀念照'),()=>skyPicture(k,{fn:again,label:()=>skyName(k)}))
    const others=info.paused.filter(y=>y!==year)
    if(others.length){
      const extra=item(right,'skySelect191')
      word(extra,'',T('Also paused','其他暫停中的挑戰'))
      for(const y of others)control(extra,'skyYear'+y,'pxQuiet',gradeName(y),()=>{
        if(!here(root))return
        year=y;loadRound();ui();again()
        focusId('skyStart')
      })
    }
    if(!side.children.length)side.remove()
    put(right,'p','pxFine',active&&s.ended?T('Start again from question 1. Your prizes are safe.','從第 1 題重新挑戰，已獲得的獎品會保留。'):
      info.has?T('Your prize stays in the Treasure Room, even on a replay.','重玩也會保留寶藏室裏的獎品。'):
      T('Pause any time. Your answers and mistakes are saved.','可以隨時暫停。已選的答案和答錯的題數都會保留。'))
    notice(root,note)
  }
  function skyFinish(slot,route,cheer){
    const row=slot.body,{y,k}=row
    if(!K.eligible(k,true)||y!==year||K.journey(k).raw!==slot.raw)return skyChanged(k,route)
    const {first,best,won}=slot.progress
    const again=()=>skyFinish(slot,route)
    const back={fn:()=>skyIntro(k,route),label:()=>skyName(k)}
    const root=page(won?(first===20?T('20/20 · Perfect!','20/20 · 滿分！'):T('19/20 · You won!','19/20 · 你贏了！')):T('Round complete','完成這一輪'),'SkyEnd',back,skyInk(k))
    root.dataset.sky=k;root.skyReturn191=()=>skyChanged(k,route);root.dataset.result=won?'won':'practice'
    const left=item(root,'skySide191'),right=item(root,'skySide191')
    skyScene(left,k,20,won)
    put(left,'p','skyHello191',won?skyBeat(k,3):T('You solved all 20. Look back at the questions you tried again.','20 題都解開了！回顧一下要再試的題目吧。'))
    const top=item(right,'pxTop')
    put(item(top,'pxTitle'),'strong','',won?skyMedal(k)+' · '+T('Earned','已獲得'):gradeName(y)+' · '+T('Practice','練習'))
    language(top,again)
    const stats=item(right,'pxStats')
    for(const [label,value] of [[T('Answered','已答'),'20'],[T('Correct','答對'),first+'/20'],[gradeName(y)+T(' best','最佳'),best+'/20']]){
      const cell=item(stats,'pxStat')
      put(cell,'strong','',value)
      word(cell,'',label)
    }
    const end=SkyMath.pack(row.seed,y,k,zh)[19]
    const copy=item(right,'pxTalk pxSuccess');copy.role='status'
    const finalPick=row.picks[19][0],lastMiss=won&&finalPick!==end.answer
    if(lastMiss)restartRow(right,copy,20,null,end.show(finalPick),end.show(end.answer),first,'win')
    VillageCoach.showBuddy(copy,lastMiss?null:cheer||null,(lastMiss?'':'✓ ')+end.work)
    const saved=K.skyProgress(k).has
    put(right,'p','pxLine',won?T('Your '+skyMedal(k)+' is in My Home. Replays keep it safe.','你的'+skyMedal(k)+'已放在「我的家」。重玩也會保留。'):
      saved?T('Your prize is safe. You can try another round.','已獲得的獎品會保留。可以再挑戰一輪。'):skyRule())
    const actions=item(right,'pxActions')
    if(won){
      control(actions,'skyShow','pxGo',T('See it in my Treasure Room','去寶藏室看看'),()=>{
        if(!here(root))return
        if(K.retry().conflicts||!K.eligible(k,true)||!K.skyProgress(k)?.has)return skyChanged(k,route)
        H.display()
        focusId('skyDoor'+k)
      })
      control(actions,'skyPicture','pxPrize',T('My prize picture','我的獎品紀念照'),()=>skyPicture(k,{fn:again,label:()=>T('My result','我的成績')}))
    }
    control(actions,'skyReplay',won?'pxQuiet':'pxGo',T('Try 20 new questions','再試 20 道新題目'),()=>skyGo(root,k,slot,route))
    control(actions,'skyReview','pxQuiet',T('My 20 answers','我的 20 題'),()=>skyReview(slot,route,again))
    control(actions,'skyLeave','pxQuiet',skyName(k),back.fn)
  }
  function skyReview(slot,route,back,best=false,missed=null,pick=-1){
    const {k,y}=slot.body
    if(y!==year||!K.eligible(k,true)||K.journey(k,y).raw!==slot.raw)return skyChanged(k,route)
    const row=best?slot.body.best:slot.body
    if(!row||!best&&!slot.progress.done)return back()
    const deck=SkyMath.pack(row.seed,y,k,zh)
    const retries=row.picks.map((values,j)=>values[0]!==deck[j].answer?j:-1).filter(j=>j>=0)
    if(missed===null)missed=!!retries.length
    if(pick<0)pick=retries[0]??0
    const show=(only,selected)=>skyReview(slot,route,back,best,only,selected)
    const root=page(best?T('My best round','我的最佳一輪'):T('My 20 answers','我的 20 題'),'Review',{fn:back,label:()=>T('Back','返回')},skyInk(k))
    root.dataset.sky=k;root.skyReturn191=()=>skyChanged(k,route)
    const top=item(root,'pxTop')
    put(item(top,'pxTitle'),'strong','',gradeName(y)+' · '+skyName(k)+' · '+(20-retries.length)+'/20')
    language(top,()=>show(missed,pick))
    if(retries.length){
      const filters=item(root,'pxToggle')
      control(filters,'skyAll','pxQuiet',T('All 20','全部 20 題'),()=>{show(false,pick);focusId('skyAll')},!missed)
      control(filters,'skyMiss','pxQuiet',T('Missed · ','答錯 · ')+retries.length,()=>{show(true,retries.includes(pick)?pick:retries[0]);focusId('skyMiss')},missed)
    }
    const list=item(root,'pxReviewList')
    for(const [j,q] of deck.entries()){
      const guesses=row.picks[j]
      const hit=guesses[0]===q.answer
      if(missed&&hit)continue
      const node=put(list,'details','pxStep')
      node.dataset.review=j
      const head=put(node,'summary','')
      word(head,'pxIndex',j+1)
      word(head,'pxMini',q.prompt)
      word(head,'pxFlag',hit?'★':'✕').ariaLabel=hit?T('Correct','答對'):T('Missed','答錯')
      const detail=item(node,'pxReviewDetail')
      D.render(detail,q.steps?skyDiagram(q,true):D.draw(q,zh,true))
      if(!hit){
        const attempted=put(detail,'p','pxFirstPick',T('Your answer · ','你的答案 · ')+q.show(guesses[0]))
        const why=skyClue(q,guesses[0])
        if(why!==q.hint)put(attempted,'small','pxFirstWhy',why)
      }
      put(detail,'p','pxClue',q.hint)
      worked(detail,q)
      put(detail,'p','pxMath','✓ '+q.work)
      node.open=j===pick
      // Record the pupil's selection before the native toggle is queued.
      // An initial open event must never close the next answer they choose.
      head.addEventListener('click',()=>{
        if(!here(root)||node.open)return
        pick=j
        for(const other of list.children)if(other!==node)other.open=false
      })
      node.ontoggle=()=>{
        if(!node.open||!here(root))return
        pick=j
        for(const other of list.children)if(other!==node)other.open=false
      }
    }
    control(root,'skyReturn','pxGo',T('Back','返回'),back)
  }

  // A picture is generated on the pupil's device. It has no user ID, name or answers.
  function skyPicture(k,route,showBuddy=true){
    const pair=k==='both',keys=pair?['d','p']:[k]
    if(!keys.every(code=>K.eligible(code,true)&&K.skyProgress(code).has))return route.fn()
    const root=page(T('My prize picture','我的獎品紀念照'),'SkyCard',route,k==='d'?1:5)
    root.dataset.sky=k;root.skyReturn191=route.fn
    const redo=()=>skyPicture(k,route,showBuddy)
    const top=item(root,'pxTop')
    const heading=pair?T('Dawn and night','晨光與星夜'):skyMedal(k)
    put(item(top,'pxTitle'),'strong','',heading)
    language(top,redo)
    // Use the earned score for the selected year. A replay cannot erase it.
    const medals=Object.fromEntries(keys.map(code=>{
      const info=K.skyProgress(code)
      const grade=info.wins.includes(year)?year:info.wins[0]
      const value=info.grades[grade-1].progress.best
      return [code,{grade,score:value+'/20'}]
    }))
    function portrait(){
      const night=k!=='d'
      const mats=night?['#272255','#402677','#9b71ce']:['#633143','#ae4b39','#f3aa50']
      const paper=g.createLinearGradient(0,0,0,414)
      mats.forEach((m,i)=>paper.addColorStop(i/2,m))
      g.fillStyle=paper;g.fillRect(0,0,540,414)
      function frame(x,y,w,h,r,color,edge,width=1.8){
        g.beginPath();g.roundRect(x,y,w,h,r)
        if(color){g.fillStyle=color;g.fill()}
        if(edge){g.strokeStyle=edge;g.lineWidth=width;g.stroke()}
      }
      frame(9,9,522,396,20,null,'#ffdd8b',2.2)
      frame(15,15,510,384,16,null,'#ffffff52',1.2)
      function caption(x,y,text,pt,w,color='#fffdec',bold=850){
        g.fillStyle=color;g.font=bold+' '+pt+'px system-ui,"Microsoft JhengHei",sans-serif'
        g.textAlign='center';g.textBaseline='middle'
        g.fillText(text,x,y,w)
      }
      caption(270,44,heading,30,397)
      for(let x of [52,488])at(x,46,.87,()=>star(0,0,11,'#ffdd75'))
      g.save()
      frame(30,73,480,240,14,null,null)
      g.clip()
      g.translate(30,73)
      if(pair){
        for(const [i,code] of keys.entries()){
          g.save()
          g.beginPath();g.rect(i*240,0,240,240);g.clip()
          // Both landscapes already use the full 480-wide frame. Clip each half in place.
          SkyArt.landscape(code,0,20,true)
          g.restore()
        }
        g.strokeStyle='#fff0af';g.lineWidth=2.6;g.beginPath();g.moveTo(240,0);g.lineTo(240,240);g.stroke()
        at(122,124,.86,()=>SkyArt.visitor('d',0,true))
        at(359,123,.846,()=>SkyArt.visitor('p',0,true))
        at(52,192,.73,()=>SkyArt.prize('d'))
        at(426,193,.73,()=>SkyArt.prize('p'))
      }else SkyArt.scene(k,0,20,true)
      if(showBuddy)at(pair?240:k==='d'?415:68,237,.836,()=>bear(0,0,0,1,true,buddy))
      g.restore()
      frame(30,73,480,240,14,null,'#ffe297',2.7)
      if(pair){
        caption(150,339,skyName('d')+' · '+medals.d.score,18,219)
        caption(390,339,skyName('p')+' · '+medals.p.score,18,219)
      }else{
        caption(270,339,skyName(k)+' · '+gradeName(medals[k].grade)+' · '+medals[k].score,23,450)
      }
      caption(270,374,'MathQuiz  ·  '+T('Adventure Mode','冒險模式'),16,360,'#fff3c3')
    }
    const hero=art(root,540,414,portrait)
    hero.className='skyCard191'
    hero.removeAttribute('aria-hidden');hero.role='img'
    hero.ariaLabel=heading+' · '+keys.map(code=>skyName(code)+' '+medals[code].score).join(' · ')
    const controls=item(root,'pxActions')
    control(controls,'skyWithBuddy','pxQuiet',showBuddy?T('Just the visitors','只拍訪客'):T('Add my buddy','加入我的伙伴'),()=>{
      if(here(root)){skyPicture(k,route,!showBuddy);focusId('skyWithBuddy')}
    })
    const save=put(controls,'a','skySave191',T('Save picture','儲存圖片'))
    save.id='skyDownload'
    try{
      save.href=hero.toDataURL('image/png')
      save.download='MathQuiz-'+(pair?'Dawn-and-night':k==='d'?'Sunstone':'Aurora-Cup')+(zh?'-HK':'')+'.png'
    }catch{
      save.remove()
      put(root,'p','pxLine',T('Take a screenshot to keep your picture.','可以截圖保存這張紀念照。'))
    }
    put(root,'p','pxFine',T('The picture has no pupil name or answers.','紀念照不含學生姓名或答案。'))
  }
  return Object.freeze({skyLink,skyTreasures,title,shelfName,summary,restartRow,chanceLine,flights,statsFor,flightName,name,trophy,visitor:activeFlight,hall,portalAction,shelf,gallery,prizeEntries,standCup,standLabel,standHint,standAction,cleanShot,onWall,wallTitle,wallPicture,wallLink,release})
})()
