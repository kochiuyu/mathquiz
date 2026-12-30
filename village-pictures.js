/* MathQuiz Adventure • pictures for the Village games and Play lab.
   All art is drawn here at the size of the board, including every countable mark. */
window.VillagePictures198=(()=>{
 'use strict'
 let c,W,H
 const PI=Math.PI,TAU=2*PI,ink='#443443',dark='#163f44',green='#0e6858',paper='#fffbe8'
 function brush(canvas,w,h,paint,ratio=2){
  const save=[c,W,H]
  const width=Math.round(w*ratio),height=Math.round(h*ratio)
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
  c=canvas.getContext('2d');W=w;H=h
  c.save()
  try{
   c.setTransform(width/w,0,0,height/h,0,0)
   c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round'
   paint()
  }finally{c.restore();[c,W,H]=save}
  return canvas
 }
 function make(parent,cls='',description=''){
  const a=document.createElement('canvas')
  if(cls)a.className=cls
  if(description){a.setAttribute('role','img');a.setAttribute('aria-label',description)}
  else a.setAttribute('aria-hidden','true')
  parent.append(a);return a
 }
 function at(x,y,s,fn,angle=0,sy=s){
  c.save();c.translate(x,y);if(angle)c.rotate(angle);c.scale(s,sy)
  try{fn()}finally{c.restore()}
 }
 function wash(y,h,...stops){
  const fill=c.createLinearGradient(0,y,0,y+h)
  stops.forEach((shade,i)=>fill.addColorStop(i/(stops.length-1),shade))
  return fill
 }
 function light(x,y,r,...stops){
  const fill=c.createRadialGradient(x,y,0,x,y,r)
  stops.forEach((shade,i)=>fill.addColorStop(i/(stops.length-1),shade))
  return fill
 }
 function draw(fill,stroke,width=1.5,d){
  if(fill){c.fillStyle=fill;d?c.fill(d):c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;d?c.stroke(d):c.stroke()}
 }
 function p(d,fill,s,w){draw(fill,s,w,new Path2D(d))}
 function dot(x,y,r,col,stroke,width){oval(x,y,r,r,col,stroke,width)}
 function oval(x,y,rx,ry,col,stroke,width,tilt=0){
  c.beginPath();c.ellipse(x,y,rx,ry,tilt,0,TAU);draw(col,stroke,width)
 }
 function r(x,y,w,h,rad,fill,s,sw){
  if(!rad){c.beginPath();c.rect(x,y,w,h);draw(fill,s,sw);return}
  let a=Math.min(rad,w/2,h/2)
  c.beginPath();c.moveTo(x+a,y);c.arcTo(x+w,y,x+w,y+h,a);c.arcTo(x+w,y+h,x,y+h,a)
  c.arcTo(x,y+h,x,y,a);c.arcTo(x,y,x+w,y,a);c.closePath();draw(fill,s,sw)
 }
 function line(x,y,u,v,s,w=1.6){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);draw(null,s,w)}
 function arc(x,y,rad,start,end,co,w=1.7){
  c.beginPath();c.arc(x,y,rad,start,end);draw(null,co,w)
 }
 function text(t,x,y,size=14,col=dark,limit=400,weight=850){
  c.font=weight+' '+size+'px system-ui,sans-serif';c.fillStyle=col
  c.textAlign='center';c.textBaseline='middle';c.fillText(String(t),x,y,limit)
 }
 function gleam(x,y,s,col='#fffde6'){
  at(x,y,s,()=>p('M0 -8 Q1 -1 6 0 Q1 1 0 8 Q-1 1 -6 0 Q-1 -1 0 -8',col))
 }
 function starlet(x,y,s,shine=false){
  at(x,y,s,()=>{
   if(shine)dot(0,0,23,light(0,0,23,'#fffaaa','#fff76a88','#fff98200'))
   p('M-2 -10 Q0 -14 2 -10 L5 -5 L11 -4 Q15 -3 11 1 L7 4 L8 10 Q9 13 5 12 L0 9 L-5 12 Q-9 13 -8 9 L-7 4 L-12 0 Q-15 -4 -10 -4 L-5 -5 Z',wash(-9,22,'#fff791','#ffcc35','#f0871d'),'#963e23',1.6)
   line(-8,-2,-3,-3,'#ffffda',1.8);line(-3,-3,0,-8,'#ffffda',1.8)
   if(shine){gleam(12,-9,.72);gleam(-11,8,.49)}
  })
 }
 function leaf(x,y,s,rot=0,shade=0){
  at(x,y,s,()=>{
   p('M0 0 Q-17 -3 -11 -21 Q6 -16 0 0',wash(-20,21,...[['#c9f353','#41a747'],['#86de63','#1f9157'],['#7adba3','#257967']][shade]),'#275b42',1.3)
   line(0,0,-8,-15,'#275b429d',1.35)
  },rot)
 }
 function sprig(x,y,s){
  at(x,y,s,()=>{leaf(0,0,.8,-.55,1);leaf(0,0,.8,1.63);leaf(0,0,.95,.46)})
 }
 function flower(x,y,s,col='#fff8ea'){
  at(x,y,s,()=>{for(let k=0;k<5;k++)at(0,0,1,()=>oval(0,-4,2.6,3.6,col),k*TAU/5);dot(0,0,2.8,'#fab236')})
 }
 function puff(x,y,s){
  at(x,y,s,()=>p('M-29 1 C-30 -5 -24 -9 -17 -7 C-14 -21 7 -25 13 -9 C22 -14 28 -6 27 0 Q36 5 23 6 L-21 6 Q-31 6 -29 1','#ffffffcc'))
 }
 function landscape(){
  r(0,0,140,100,0,wash(0,90,'#77d8ef','#ddf9ec','#fff1bd'))
  dot(114,17,11,'#ffdf70');puff(24,22,.74);puff(93,32,.55)
  p('M-9 64 Q28 23 67 51 Q112 22 148 54 L148 104 H-8Z','#6ab89a')
  p('M-9 55 Q47 37 85 63 Q121 46 151 58 V104 H-9Z',wash(46,54,'#c4e872','#64b763'))
  for(let x of [12,21,104,121,129]){oval(x,54+(x%6),5,11,'#2e8c61');r(x-1,57,2,7,1,'#776039')}
  for(let j=0;j<15;j++)oval((j*73+23)%140,66+(23*j%34),3,1,'#fff7af99')
 }
 function water(){
  r(0,0,140,100,0,wash(0,100,'#b5f4e6','#55c9d6','#2377aa'))
  for(let j=0;j<11;j++){
   let x=(j*83+27)%145,y=10+(j*23)%83
   dot(x,y,1.7+j%3,'#e9fff426','#ebffffca',.9);dot(x-1,y-1,.8,'white')
   if(j%2)oval(x-16,y-9,11,1.2,'#ffffff47')
  }
  for(let x of [2,5,17,129,139])at(x,101,.65+(x%5)/10,()=>{
   p('M0 2 Q-13 -17 -3 -36 Q-7 -19 5 -5 Q19 -29 15 -42 Q26 -26 11 1Z',wash(-42,40,'#4ac592','#167771'),'#185b70',1.2)
  })
  for(let j=0;j<9;j++)oval(j*19-3,100-j%4,9,4+j%5,j%2?'#68aeb1':'#86cac1')
 }
 function kitchen(){
  r(0,0,140,100,0,'#ffe3a5')
  for(let i=0;i<9;i++)r(i*18-8,0,17,60,3,i%2?'#ffcb83':'#ffebbc')
  counter(58,140,60)
 }
 function counter(y,w,h){
  r(0,y,w,h,0,wash(y,h,'#de955f','#b26043'))
  for(let k=1;k<6;k++){
   const yy=y+(k-1)*18
   line(0,yy,w,yy,'#9a5236',1.8);line(0,yy+1.6,w,yy+1.6,'#ffd09399',1.2)
   for(let i=0;i<5;i++)oval((k*56+29*i)%w,yy+5+(i*29%9),7,1,'#7e40232d')
  }
 }
 function night(){
  r(0,0,140,100,0,wash(0,100,'#263868','#554794','#af81bb'))
  for(let i=0;i<19;i++)gleam((73*i+6)%140,(19*i+13)%103,i%5===4?.58:.26,'#fee7a8')
  dot(113,18,10,'#fff6b8');dot(118,13,9,'#3d4183')
  p('M0 96 Q39 62 76 82 Q106 56 145 74 V105 H0', '#393669')
 }
 function carrot(x,y,z,tilt=0){
  at(x,y,z,()=>{
   sprig(0,-10,1)
   p('M-11 -1 C-16 -16 12 -18 11 -2 Q8 11 1 24 Q-8 19 -11 -1Z',light(-5,-7,24,'#ffa646','#f67c20','#df491b'),'#8f3c22',1.55)
   p('M-7 0 Q-10 -7 -3 -9',null,'#ffe597',2.6)
   for(let j=0;j<3;j++)line(9-j*2,-3+j*8,3-j,-2+j*8,'#b5451e',1.6)
   line(-6,7,-2,8,'#ffd070',1.6)
  },tilt)
 }
 // The horizontal silhouette spans exactly 100 local units, tail to snout.
 function fish(x,y,w,id=0,h=w*.54){
  const palettes=[['#ffe9a3','#ff9835','#d84928','#88372b'],['#92ece5','#2cbeaf','#177e99','#19516c'],['#ffd1a6','#ff8080','#e24657','#833144'],['#fff0a0','#ffd341','#db7921','#794124'],['#d4dcff','#958fe6','#6161b6','#3a3976'],['#c6ed9f','#63c495','#288388','#285362']]
  const [lit,mid,low,outline]=palettes[id%6]
  at(x,y,w/100,()=>{
   c.save();c.beginPath();c.rect(0,-30,100,60);c.clip()
   p('M26 0 Q18 -16 0 -21 Q5 0 0 21 Q16 17 26 0',wash(-20,41,lit,mid,low),outline,2.3)
   p('M40 -13 Q41 -30 66 -25 L76 -13M46 9 Q41 21 58 26 Q64 24 67 13',mid,outline,2.4)
   p('M18 0 C39 -31 94 -25 100 -1 C100 23 45 32 18 0Z',wash(-19,42,lit,mid,low),outline,2.5)
   p('M29 7 Q69 24 98 3 Q83 34 29 7','#fffae6b8')
   p('M74 -14 Q63 0 73 13',null,outline+'88',1.7)
   if(id%3===0)for(let k=0;k<2;k++)p('M'+(41+15*k)+' -12 q-6 9 0 16',null,'#fff6dbad',5)
   if(id%3===1)for(let k=0;k<7;k++)dot(37+k*4,-6+6*(k%2),2,'#fffde7bb')
   if(id%3===2) p('M33 -3 Q48 3 66 -6',null,'#fff3ba',3.6)
   p('M60 2 Q50 16 41 9 Q41 2 57 -1',mid,outline,1.6)
   p('M34 -9 Q48 -18 67 -15',null,'#fffef699',3)
   dot(83,-4,7.4,'#fff8ea');dot(85,-4,5,outline);dot(86,-6,1.8,'white')
   p('M89 5 Q93 9 97 4',null,outline,2.1)
   c.restore()
  },0,h/54)
 }
 function fruit(x,y,s,id=0,angle=0){
  at(x,y,s,()=>{
   if(id===3){
    dot(0,1,17,light(-5,-6,23,'#d7ef86','#8dcd57','#328c50'),'#326538',1.7)
    for(let i=-1;i<=1;i++)p('M0 -15 Q'+i*21+' 0 0 17',null,'#307746c9',2.25)
    p('M0 -15 q1 -9 7 -7 q5 0 2 5',null,green,1.8)
    dot(-7,-6,3,'#ffffee80');return
   }
   line(0,-7,2,-18,'#755033',2.6);leaf(1,-13,.6,id===1?1.8:-.5,id)
   const outline=['#993820','#684918','#93263f'][id],glow=light(-6,-7,23,...[['#ffdf67','#ff9928','#df5022'],['#f4ef75','#bbd541','#6f9a34'],['#ff9b72','#fb5453','#c12949']][id])
   if(id===0)dot(0,1,14,glow,outline,1.8)
   if(id===1)p('M-8 -5 Q-7 -16 0 -16 Q7 -16 8 -6 C9 0 16 -1 14 8 Q13 17 0 16 C-14 17 -19 5 -8 -5Z',glow,outline,1.8)
   if(id===2)p('M0 -11 C16 -17 21 2 9 14 Q5 17 0 14 Q-9 19 -13 7 C-20 -5 -12 -18 0 -11Z',glow,outline,1.8)
   oval(-7,-4,2.45,4.4,'#fffbc0bd',null,1,.47)
   if(id===0)for(let j=0;j<3;j++)dot(3+j*3,9-j*j,.9,'#ba431f99')
  },angle)
 }
 function bun(x,y,s=1){
  at(x,y,s,()=>{
   oval(0,7,14,6,'#823e3438')
   p('M-15 2 Q-12 -8 -5 -8 L0 -12 L4 -9 Q16 -6 15 4 C15 14 -15 16 -15 2Z',wash(-7,19,'#fffcef','#ffe3ac','#d9945a'),'#874928',1.55)
   for(let ux of [-1,0,1])p('M'+ux*2+' -8 q'+(5*ux)+' 3 '+(8*ux)+' 4',null,'#ca8550',1.65)
   oval(-8,1,3.7,1.3,'#ffffffbf',null,1,-.48)
  })
 }
 function basket(x,y,z,bag=false,pastry=false){
  at(x,y,z,()=>{
   oval(0,12,26,5,'#71331b47')
   arc(0,-7,16,PI,TAU,'#914629',3.5)
   if(pastry){bun(-9,-8,.87);bun(9,-10,1)}
   else{fruit(-10,-7,.72,2,-.24);fruit(9,-8,.77,1,.28);fruit(0,-3,.7,0)}
   p(bag?'M-20 -4 L-18 14 L18 14 L20 -4Z':'M-24 -5 Q-20 12 -15 13 Q0 18 15 13 Q20 11 24 -5Z',wash(-5,20,'#ffd678','#c87e38'),'#8c462d',1.6)
   if(!bag){
    for(let t of [-2,-1,0,1,2])line(t*7,0,t*6,12,'#994b2780',1.3)
    line(-18,4,18,4,'#fff2ad',2);line(-16,9,16,9,'#fff2ad',1.7)
   }
   r(bag?-21:-25,-6,bag?42:50,6,3,'#ffe09b','#954829',1.5)
  })
 }
 function money(x,y,rad,amount,show=true){
  const bronze=amount===.5,gold=amount===1||amount===10
  at(x,y,rad/21,()=>{
   const edge=bronze?'#883f22':gold?'#92541d':'#445977'
   dot(0,1.9,20,edge,edge,1.5)
   dot(0,0,20,wash(-20,40,...(bronze?['#f8cba2','#de834a','#e4ae7a']:gold?['#fff7a9','#f6b52b','#f6ca52']:['#fffbf1','#b1cad6','#d9f5fe'])),edge,1.8)
   dot(0,0,16.7,amount===10?'#fff0bd':null,edge+'ba',1.2)
   arc(0,0,18,PI*1.04,PI*1.69,'#fffcec',2.1)
   for(let t=-2;t<=2;t++)dot(18*Math.sin(t*.22),18*Math.cos(t*.22),.8,edge)
   if(show)text('$'+amount.toFixed(bronze?2:0),0,0,bronze?12:15,'#442d27',32,900)
   else starlet(0,0,1)
  })
 }
 function train(x,y,s){
  at(x,y,s,()=>{
   oval(-1,25,56,6,'#35425c44')
   r(-44,-16,80,30,8,wash(-16,32,'#7ce1ce','#118982'),dark,2)
   r(-45,-27,34,36,5,wash(-27,33,'#ff9d57','#d44839'),'#783728',2)
   r(-40,-23,20,19,4,wash(-23,19,'#8bc5ee','#e7f8e3'),dark,2)
   line(-30,-22,-30,-4,'#205262',2)
   r(-50,-32,44,8,4,'#195769','#173550',2)
   r(11,-33,11,19,2,'#304760','#173550',2);r(8,-34,17,6,2,'#ffde70','#8c4434',1.5)
   r(-9,-11,39,6,3,'#f6d36c')
   for(let j=0;j<4;j++)line(-3+j*5,1,-3+j*5,6,'#175968',2)
   r(-48,10,93,8,3,'#fdb844','#734231',2)
   r(29,-16,13,29,5,'#37526a','#142d3f',2)
   dot(40,-6,6,'#ffe675','#78452b',2);dot(42,-8,2.5,'white')
   p('M28 14 H44 L51 26 H36Z','#ef6648','#893e34',2)
   for(let x of [-31,-5,21]){
    dot(x,17,12,'#245772','#142f46',1.9);dot(x,17,8,'#fff5c2')
    dot(x,17,4,'#d56440')
   }
   line(-30,17,21,17,'#703039',4.7);line(-30,16,21,16,'#ffbc6b',2)
  })
 }
 function clock(x,y,rad,mins,major=false){
  at(x,y,rad/70,()=>{
   dot(0,3,68,'#173342')
   dot(0,0,68,wash(-70,130,'#4f9a96','#16586b','#194958'),dark,2.2)
   dot(0,0,62,'#ffe191','#93512e',1.1);dot(0,0,59,'#fffbe8','#90512f',1.2)
   arc(0,0,66,3.45,5.55,'#b4f3dcb5',2)
   for(let k=1;k<=60;k++){
    const a=k*PI/30,u=Math.sin(a),v=-Math.cos(a)
    line(u*(k%5?54:51),v*(k%5?54:51),u*56,v*56,k%5?'#769ba0':dark,k%5?1.1:2.5)
    if(k%5===0)text(k/5,u*42,v*42,13.5,major&&k===60?'#b3422b':dark)
   }
   const hand=(t,len,w,col)=>{
    const u=Math.sin(t),v=-Math.cos(t)
    line(-u*7,1-v*7,u*len,1+v*len,'#4e405228',w+2)
    line(-u*7,-v*7,u*len,v*len,col,w)
   }
   hand(mins*PI/360,30,6.7,'#15435e')
   hand(mins*PI/30,49,3.5,'#c33f26')
   dot(0,0,4.3,'#f4bf46','#71402c',1.9)
  })
 }
 function pizza(x,y,rad,n,selected=[],served=false,mark=false){
  const angle=TAU/n
  at(x,y,rad/100,()=>{
   dot(0,3,99,'#6b2c287a');dot(0,0,99,wash(-100,200,'#fffbee','#d8e9dc','#72abc0'),'#684d36',1.7)
   dot(0,0,92,'#e0ebe0','#6d9da9',1.5);dot(0,0,88,'#c3dccc')
   for(let i=0;i<n;i++){
    const on=selected.includes(i),half=angle/2
    at(0,0,1,()=>{
     const near=on?13:1
     function section(r,col,stroke,w){
      c.beginPath();c.moveTo(near,0);c.arc(near,0,r,-half,half);c.closePath();draw(col,stroke,w)
     }
     if(!served||!on){
      section(82,on?'#ffcc6e':'#d17a28',on?'#0a6255':'#893f24',on?3:1.65)
      section(78,'#ffd581');section(71,'#cc411d');section(68,on?'#ffdf66':'#ffcd59')
      arc(near,0,79,-half+.044,half-.072,'#ffefa5',2.25)
      if(on){arc(near,0,83,-half+.018,half-.018,'#155d4b',3.5)}
      const k=near+52
      dot(k,0,10,'#d45630','#ae432b',1.15)
      for(const [a,b]of [[5,0],[1,-5],[-2,3]])dot(k+a,b,1.6,'#ffb871')
      oval(k-23,-2,7.8,3.7,'#4d9a3b','#486e28',.95,i%2?-.44:.5)
      dot(k+11,10,2,'#fff6af')
      if(i%2===1)dot(k-4,-11,2.3,'#fffda7')
     }else{
      c.beginPath();c.moveTo(0,0);c.arc(0,0,78,-half,half);c.closePath();draw('#aecec3','#719a95',1.5)
     }
    },(i+.5)*angle-PI/2)
    if(on){
     let x=Math.sin((i+.5)*angle)*(served?55:73),y=-Math.cos((i+.5)*angle)*(served?55:73)
     dot(x,y,10,'#126053','#fffee9',1.8)
     at(x,y,1,()=>p('M-5 0 L-1 4 L6 -4',null,'white',2.9))
    }
   }
   if(mark){
    for(let i=0;i<4;i++)at(0,0,1,()=>{line(0,-12,0,-90,'#175a59',2.4);dot(0,-91,3.4,'white','#27655b')},i*TAU/4)
   }
  })
 }
 function flask(x,y,s,a=.5,pink=false){
  at(x,y,s,()=>{
   const d='M-11 -31 V-11 C-11 -7 -26 3 -26 15 Q-26 31 -8 32 H8 Q26 31 26 15 C26 3 11 -7 11 -11 V-31Z'
   p(d,'#ebfaffd9','#204e6d',2.7)
   c.save();c.clip(new Path2D(d))
   r(-26,-10,52,43,4,pink?'#f98092':'#f8c440')
   r(-26,32-42*a,52,42*a,0,wash(-10,42,'#73dcfd','#3670d4'))
   if(a>0&&a<1)line(-25,32-42*a,25,32-42*a,'#fff',2)
   for(let i=0;i<6;i++)dot((i*13%33)-16,4+23*i%22,1+i%3,'#fff9')
   c.restore()
   p('M-17 14 Q-19 8 -10 0',null,'#fffdf6',4)
   r(-15,-34,30,7,3,'#cdeeff','#204e6d',2.3)
  })
 }
 function egg(x,y,z=1,id=0,tilt=0){
  at(x,y,z,()=>{
   const bar=[['#8dddbd','#109074','#19544b'],['#f4b69e','#e67656','#813834'],['#cdb7ff','#8661ba','#514281']][id%3]
   oval(0,9,9,3,'#62462339')
   p('M0 -12 C8 -12 16 10 0 11 C-16 10 -8 -12 0 -12Z',light(-3,-6,19,'#fffdf2','#fff2cf',bar[0]),bar[2],1.25)
   dot(-4,2,2.1,bar[0]);dot(2,-4,2.1,bar[1]);dot(3,6,1.55,bar[1])
  },tilt)
 }
 function raceCar(x,y,s=1,id=0){
  at(x,y,s,()=>{
   const body=id?'#2baab2':'#ee6742',edge=id?'#124d70':'#8b3425'
   oval(0,9,22,3,'#54292440')
   p('M-22 2 Q-20 -5 -12 -5 L-6 -13 Q3 -17 9 -6 Q14 -5 19 -2 L20 6 H-21Z',body,edge,1.8)
   p('M-9 -5 L-5 -11 Q2 -15 6 -5Z','#cfecfc',edge,1.1)
   r(-21,-11,8,5,2,'#ffd969',edge,1.2)
   r(13,0,6,3,1,'#ffe777');dot(-1,0,4,'#fff0c7')
   for(let x of [-13,12]){dot(x,6,5,'#183d54');dot(x,6,2,'#fce9ad')}
  })
 }
 function flag(x,y,z=1){
  at(x,y,z,()=>{
   line(0,0,0,-28,dark,2);dot(0,-28,2,'#ffca3e')
   r(0,-26,16,12,1,'#fffdea',dark,1.4)
   for(let i=0;i<4;i++)for(let j=0;j<3;j++)if((j+i)%2)r(4*i,-26+j*4,4,4,0,dark)
  })
 }
 function lock(x,y,s,open=false){
  at(x,y,s,()=>{
   const key=open?12:0
   arc(0,-8-key,16,PI,TAU,ink,9);arc(0,-8-key,16,PI,TAU,'#ccdfde',5)
   for(let t of [-16,16]){
    line(t,-8-key,t,t>0&&open?-16:0,ink,9)
    line(t,-8-key,t,t>0&&open?-16:0,'#ccdfde',5)
   }
   r(-24,-10,48,35,8,wash(-8,35,'#fff2a9','#ffc448','#e8922b'),'#814438',2.2)
   dot(0,4,6.3,'#633242');line(0,3,0,15,'#633242',5.6)
   line(-16,-5,-5,-5,paper,2.7)
  })
 }
 function treasure(x,y,s,lid=false){
  at(x,y,s,()=>{
   oval(0,18,32,6,'#6c484244')
   const gy=lid?16:0
   r(-26,-18-gy,52,22,8,'#b75032','#632c30',2)
   r(-19,-15-gy,38,16,4,'#e27b36')
   if(lid){for(let j=0;j<7;j++)money(-19+j*6.3,-6-j%3*3,8,1,false);starlet(-6,-19,.92,true)}
   r(-26,-5,52,24,4,wash(-4,22,'#d37f39','#a4432c'),'#632c30',2.1)
   for(let x of [-21,16])r(x,-18-gy,6,36+gy,2,'#ffc541','#874327',1.3)
   r(-28,-6,56,7,2,'#ffd669','#874327',1.6)
   r(-6,-5,12,13,4,'#ffeb8a','#773636')
   dot(0,0,2.4,'#7d4436');line(0,0,0,4,'#7d4436',2)
  })
 }
 function house(x,y,s,w=3,h=2){
  at(x,y,s,()=>{
   let hw=23+w*3.5,ht=19+h*3.5
   oval(0,0,hw+13,7,'#553e3f4c')
   r(15,-ht-19,10,22,1,'#bd573e','#683932',2)
   r(12,-ht-20,16,7,2,'#da8652','#683932',2)
   r(-hw,-ht,hw*2,ht,2,wash(-ht,ht,'#d3935a','#ffe4a6','#ffd78c'),'#683932',2)
   for(let t=4;t<ht;t+=5)line(-hw+2,-t,hw-2,-t,'#99623a47',1.2)
   for(let x of [-hw*.67,hw*.67]){
    r(x-6,-ht*.72,12,13,2,'#94def6','#814631',1.7)
    line(x,-ht*.72,x,12-ht*.72,'#fffced',1.5)
    line(x-6,6-ht*.72,x+6,6-ht*.72,'#fffced',1.5)
    r(x-8,13-ht*.72,16,3,1,'#b04d37')
   }
   const roof='M'+(-hw-6)+' '+(-ht+2)+' L0 '+(-ht-22)+' L'+(hw+6)+' '+(-ht+2)+' Q'+(hw+6)+' '+(-ht+6)+' 0 '+(-ht+5)+' H'+(-hw-6)+'Z'
   p(roof,wash(-ht-21,27,'#ff9f54','#e44b36','#a63739'),'#753136',2)
   line(-hw,-ht+1,0,-ht-19,'#ffbd71',2)
   dot(0,-ht-6,5,'#ffe78e','#7b3535',2.3)
   r(-8,-23,16,23,6,'#388272','#603c2e',2)
   dot(4,-10,1.8,'#ffe177')
   r(-10,-3,20,5,1,'#bb7754','#78473a',1.6)
  })
 }
 function tree(x,y,s,k){
  at(x,y,s,()=>{
   const tone=[['#d0ee66','#72b53c','#2b8662'],['#a3eb91','#3ebb8a','#20745f'],['#ffe775','#f4a354','#bc5d39'],['#ffd0bf','#ef8c94','#a94f6b'],['#b1ead4','#62bcb0','#157179'],['#fff685','#a7c846','#478957']][k%6]
   const [hi,mid,lo]=tone
   oval(0,1,30,6,'#2e5c4c45')
   if(k%3===1){
    for(let i=0;i<3;i++){
     const size=1-.15*i
     at(0,-14-14*i,size,()=>{
      p('M-34 0 Q-22 -5 0 -46 Q17 -14 34 0 Q28 7 0 8 Q-25 7 -34 0Z',wash(-43,52,hi,mid,lo),'#245a49',1.7)
      p('M-27 -2 Q-19 -7 -13 -17',null,hi,3)
     })
    }
   }else{
    for(let [dx,dy,rad]of [[-17,-34,18],[18,-36,19],[-4,-50,24],[-9,-32,23],[12,-50,15],[6,-30,18]]){
     dot(dx,dy,rad,light(dx-6,dy-9,rad*1.7,hi,mid,lo))
    }
    for(let i=0;i<10;i++)oval((i*37)%51-26,(i*13)%31-57,2.2,4,hi,null,1,(i%2?1:-1)*.9)
   }
   p('M-9 0 Q-5 -7 -5 -17 L-17 -35 Q-13 -38 -2 -25 L1 -47 Q7 -48 5 -26 L19 -37 Q23 -36 6 -18 Q4 -6 10 0Z',wash(-31,36,'#a56136','#87472c'),'#653828',1.5)
   line(-2,-16,-4,-4,'#ec9b56',2)
   sprig(-12,1,.45);sprig(12,1,.37)
   if(k%3!==1)for(let j=0;j<4;j++){
    let x=[-18,17,5,-13][j],y=[-33,-47,-58,-53][j]
    if(k===0||k===2||k===5)fruit(x,y,.27,k%3)
    else flower(x,y,.74,'#fff4ea')
   }
  })
 }
 function bridge(x,y,s){
  at(x,y,s,()=>{
   for(let j of [-1,1]){
    r(j*48-4,-12,8,47,2,'#b95339','#7f4032',2)
    dot(j*48,-12,5,'#ffca4d','#86512a',1.7)
   }
   p('M-48 -9 Q0 21 48 -9 M-59 7 L-48 -9 M48 -9 L59 7',null,'#78402b',2.6)
   for(let j=-4;j<=4;j++)line(9*j,6-15*(j*9/48)**2,9*j,17,'#815044',1.65)
   r(-59,15,118,8,3,'#f0ad54','#804631',2)
   for(let j=-5;j<=5;j++)line(j*9,16,j*9,22,'#945119',1.3)
  })
 }
 function balance(x,y,s,tilt,weight){
  at(x,y,s,()=>{
   r(-39,29,78,9,4,'#168879',dark,1.7)
   p('M-8 30 L-5 -18 H5 L8 30Z',wash(-9,42,'#ffe48b','#e28836'),'#773936',1.8)
   at(0,-15,1,()=>{
    r(-41,-3,82,6,3,'#fed975','#8c5625',2)
    for(let sign of [-1,1])at(sign*36,0,1,()=>{
     line(0,0,16,26,dark,1.7);line(0,0,-16,26,dark,1.7)
     if(sign===-1)fruit(0,15,.77,2)
     else{r(-10,9,20,17,3,'#437296','#203f5d',2);dot(0,6,4,null,'#203f5d',2);text(weight,0,18,12,paper)}
     p('M-20 26 H20 Q15 34 0 33 Q-15 34 -20 26Z','#ffac42','#884d2b',1.6)
    },-tilt)
   },tilt)
   dot(0,-15,6,'#156f68',dark,1.5);dot(0,-15,2.4,'#fff3bf')
  })
 }
 function post(x,y,s,sign){
  at(x,y,s,()=>{
   r(-2,0,4,15,1,'#bb6a3a','#704029',1.2)
   r(-18,-13,36,20,4,'#ffeda6','#934e27',1.7)
   text(sign,0,-2,14,'#773c1f',32)
  })
 }
 function tileSymbol(i){
  if([0,4,5,6,9,11,15,20].includes(i))landscape()
  else if([1,10].includes(i))water()
  else if([12,14,18,19].includes(i))night()
  else kitchen()
  switch(i){
   case 0:
    for(let t=0;t<3;t++){
     let x=28+t*41,y=62-(t%2)*8
     oval(x,y+21,22,7,'#8f562b')
     carrot(x,y,1.15,t*.35-.32);oval(x,y+22,15,4,'#a56433')
    }
    break
   case 1:fish(9,27,80,0);fish(55,65,71,2);break
   case 2:case 8:
    basket(57,57,1.55,false);post(113,46,1.2,'$')
    if(i===2){fruit(90,74,.91,1,.4);fruit(111,78,.8)}
    else{money(95,74,15,1);money(117,79,12,5)}
    break
   case 3:pizza(70,50,46,8,[0,1,2]);break
   case 4:
    for(let a=0;a<=10;a++)r(14*a-2,84,8,11,2,'#af704a')
    line(0,85,140,85,'#4e4853',3);train(69,55,1.08);puff(74,14,.43);break
   case 5:house(68,86,1.08,4,3);flower(13,83,.8);flower(113,82,.81);break
   case 6:tree(51,87,1.05,0);basket(100,75,1.1);break
   case 7:
    oval(70,68,56,19,'#ffc85e','#884830',2);oval(70,62,55,18,'#cc783f','#844227',2)
    for(let j=0;j<5;j++)bun(49+40*(j%2)-(j>1?16:0)+(j===4?28:0),j<2?37:59,1.36)
    break
   case 9:r(0,61,140,40,0,'#52c8d4');bridge(70,43,1);break
   case 10:
    for(let j=0;j<3;j++){
     r(20+37*j,60-16*j,29,28+16*j,5,'#ffedb2','#15586a',2)
     for(let k=0;k<=j;k++)fish(23+37*j,65-16*k,22,j)
    }
    break
   case 11:train(52,66,.88);clock(91,42,36,495);break
   case 12:
    for(let t=0;t<3;t++){
     let h=44-t%2*22,x=22+t*31
     r(x,h,32,88-h,2,wash(h,70,'#cacee4','#79609e'),'#352857',1.6)
     for(let j=0;j<3;j++)r(x+j*12,h-8,8,11,1,'#a9acd6')
    }
    lock(70,56,1.27);break
   case 13:balance(70,52,1.08,-.18,'?');break
   case 14:
    flask(40,55,1.08,.31,true);flask(95,55,.88,.65)
    for(let k=0;k<3;k++)dot(76+k*6,17+(k%2)*7,3,'#b1f7e6cc','white',1.1)
    break
   case 15:
    r(0,67,140,32,0,'#8e8390')
    for(let j=0;j<9;j++)r(j*18,88,9,3,1,'#fff3b0')
    flag(95,73,1.84);raceCar(46,60,1.58,0);break
   case 16:
    for(let j=0;j<4;j++){
     let x=22+32*j,y=62-j*9
     r(x-14,y-14,28,30,6,j===3?'#f9eed7':j%2?'#fcc656':'#61bbaa',dark,1.7)
     text(j===3?'?':2+2*j,x,y,17)
    }
    break
   case 17:
    for(let k=0;k<4;k++)money(45,67-10*k,19,5,false)
    money(87,56,27,10);gleam(111,30,1.35);break
   case 18:
    r(14,10,112,80,10,'#344470','#94dbdd',2)
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let sign of [-1,1])r(63+sign*(10+i*17),26+j*18,14,14,3,(i*3+j)%4===0||i===0&&j===2?'#ffc74f':'#7b9eb9')
    line(70,13,70,87,'#fff9ba',2.5);break
   case 19:
    p('M12 28 Q38 18 48 31 Q67 12 119 15 L128 69 Q92 86 85 78 Q29 100 13 76Z','#ffe8a5','#905739',2)
    for(let k=0;k<9;k++)dot(25+6*k,50+15*Math.sin(k*.5),2.4,'#bc4935')
    treasure(93,57,.99,true);break
   case 20:
    oval(70,78,58,16,'#995932');egg(40,61,1.66,2,-.4);egg(94,54,2,0,.5);egg(67,65,1.82,1)
    for(let x of [27,64,110])sprig(x,90,.7)
    break
  }
 }
 function icon(parent,k,cls){
  return brush(make(parent,cls),140,100,()=>tileSymbol(k))
 }
 // A shared set of drawing tools for small and large screens.
 const kit={brush,make,at,wash,light,p,dot,oval,r,line,arc,text,gleam,starlet,leaf,sprig,flower,puff,
  landscape,water,kitchen,counter,night,carrot,fish,fruit,bun,basket,money,train,clock,pizza,flask,
  egg,raceCar,flag,lock,treasure,house,tree,bridge,balance,post,icon,get ctx(){return c},get height(){return H},get width(){return W}}
 return Object.freeze(kit)
})()
