/* Reuse the village's temporary paper. Diagrams are line drawings of the
   original clues. Pupil marks stay with that question, never in a save. */
window.VillageSheets198=(()=>{
 'use strict'
 const paper='#fffdf6',steel='#496472',border='#315860',green='#0d6c62',dark='#234453',clay='#a85b32',honey='#f7c659',dim='#9aacaa',mint='#dcefed',sand='#fff0bf'
 const repeat=(length,fn)=>{for(let j=0;j<length;j++)fn(j)}
 function paperKit(name,category,height=210){
  const glyph=(name,attrs,parent)=>{
   const e=document.createElementNS('http://www.w3.org/2000/svg',name)
   Object.entries(attrs).forEach(([a,b])=>e.setAttribute(a,b))
   if(parent)parent.appendChild(e)
   return e
  }
  const figure=glyph('svg',{viewBox:'0 0 388 '+height,'aria-label':name,role:'img',class:'pxDrawing pgOutline198','data-picture':category,'stroke-linecap':'round','stroke-linejoin':'round','font-family':'system-ui,sans-serif'})
  const fill=(x,y,w,h,col=paper,s=border,rad=5,sw=1.55)=>glyph('rect',{x,y,width:w,height:h,rx:rad,fill:col,stroke:s,'stroke-width':sw},figure)
  const line=(x1,y1,x2,y2,color=border,width=1.6,dash='none')=>glyph('line',{x1,y1,x2,y2,stroke:color,'stroke-width':width,'stroke-dasharray':dash},figure)
  const txt=(n,x,y,s=16,c=dark)=>{const t=glyph('text',{x,y:y+s*.34,fill:c,'font-size':s,'text-anchor':'middle','font-weight':750},figure);t.textContent=n;return t}
  const circ=(cx,cy,r,fill=paper,c=border,width=1.55)=>glyph('circle',{cx,cy,r,fill,stroke:c,'stroke-width':width},figure)
  const path=(d,x,y,s,col=paper,edge=border,deg=0,weight=1.6)=>glyph('path',{d,transform:'translate('+x+' '+y+') rotate('+deg+') scale('+s+')',fill:col,stroke:edge,'stroke-width':weight},figure)
  const rings=(x,y,z=1,tone=0)=>{
   const fill=tone?sand:mint
   path('M-10 0Q0 -6 8 3M-13 1C-9 -8 -3 -8 0 -6C8 -11 17 -4 12 8Q8 17 0 13Q-8 17 -12 8Z',x,y,z,fill)
   path('M-1 -7Q4 -16 9 -13Q7 -6 -1 -7M0 -6L-3 -14',x,y,z,'#b4d589',green)
  }
  const cash=(x,y,v,c=22)=>{
   circ(x,y,c,v===.5?'#ffdbb5':[10,1].includes(v)?sand:'#f0f1f3',wood)
   circ(x,y,c-4,'none',clay,1)
   txt('$'+v,x,y,v===.5?13:15)
  }
  const wood='#835333'
  const measure=(x,y,n,title='')=>{
   line(x,y,x+n,y);line(x,y-4,x,y+4);line(x+n,y-4,x+n,y+4)
   if(title)txt(title,x+n/2,y-13,16)
  }
  const clock=(x,y,r,mins)=>{
   circ(x,y,r,paper,teal,2.6)
   const hand=(n,len,col,sw)=>line(x,y,x+Math.sin(n)*len,y-Math.cos(n)*len,col,sw)
   repeat(60,j=>{
    const a=2*Math.PI*j/60,sy=-Math.cos(a),sx=Math.sin(a),span=j%5?4:7
    line(x+sx*(r-span),y+sy*(r-span),x+sx*(r-1),y+sy*(r-1),steel,j%5?1:2)
    if(j%5===0)txt(j/5||12,x+sx*(r-17),y+sy*(r-17),13)
   })
   if(mins!==null){
    hand(mins*Math.PI/360,r*.53,teal,4)
    hand(mins*Math.PI/30,r*.8,clay,2.4)
   }
   circ(x,y,3,honey)
  }
  const teal='#135d5e'
  const pair=(v,left,right)=>{
   clock(98,89,78,v);clock(290,89,78,null)
   txt(left,98,187,16);txt(right,290,187,16)
  }
  const fish=(x,y,w,k=0)=>{
   const scale=w/56,h=Math.min(1.05,scale),s=String(scale)+' '+h,c=k?'#d7ebff':'#ffdfa9',edge=k?'#25547b':'#843e1d'
   path('M0 -11L12 -4Q34 -21 56 0Q34 21 12 4L0 11L4 0Z',x,y,s,c,edge,0,1.5)
   if(!k)path('M21 -8Q26 0 21 8M29 -10Q34 0 29 10',x,y,s,'none',edge)
   else path('M21 0L30 -5L30 5Z',x,y,s,edge,edge)
   circ(x+43*scale,y-2*h,1.7*h,edge,edge,.5)
  }
  const blank=(x,y,w)=>line(x,y,x+w,y,steel,1.25,'4 4')
  const grid=(x,y,w,h,pitch,cb=()=>{})=>{
   repeat(h,j=>repeat(w,k=>{
    const a=x+k*pitch,b=y+j*pitch
    fill(a,b,pitch,pitch,paper,steel,1,1.1)
    cb(k,j,a,b)
   }))
  }
  const coins=(values)=>{
   let step=Math.min(74,355/values.length)
   values.forEach((n,j)=>{
    const x=194+(j-(values.length-1)/2)*step
    cash(x,44,n,24);txt('×',x,88,18);fill(x-22,106,44,36,paper,steel)
   })
   blank(83,185,222)
  }
  const trays=(count)=>{
   const cols=Math.min(4,count),h=count>4?73:121,w=356/cols
   repeat(count,j=>{
    const x=16+w*(j%cols),y=12+(h+9)*Math.floor(j/cols)
    fill(x,y,w-6,h,'#f6f9eb',green,12)
    txt(j+1,x+14,y+13,13,green)
   })
  }
  const numLine=(count,marks,first=0,finish='',width=336)=>{
   let x=194-width/2,y=110
   line(x,y,x+width,y,dark,2)
   for(let j=0;j<=count;j++){
    let u=x+width*j/count
    line(u,y-8,u,y+7,steel,2)
    if(marks?.[j]!=null)txt(marks[j],u,y+24,16)
    else if(!j)txt(first,u,y+24,15)
    else if(j===count)txt(finish,u,y+24,15)
   }
  }
  return {figure,fill,line,txt,circ,path,rings,cash,measure,pair,fish,blank,grid,coins,trays,numLine}
 }
 function field(i,t){
  const name=VillagePlay198.gameTitle(i)
  const {figure,fill,line,txt,circ,path,rings,cash,measure,pair,fish,blank,grid,coins,trays}=paperKit(name,['stems','metres','coins','pie','elapsed','gameGrid198'][i])
  if(i===0){
   const n=t.capacity,step=Math.min(40,332/n),width=step*n
   const h=Math.min(66,191/t.rows),top=(210-h*t.rows)/2
   repeat(t.rows,k=>{
    const x=(388-width)/2,y=top+(k+.5)*h
    txt(k+1,x-16,y,15)
    repeat(n,j=>{
     fill(x+j*step+1,y-17,step-2,34,'#fffae9','#a77950',4)
     if((year===6||year===5)&&j&&j%(n/(year===6?4:3))===0)line(x+j*step,y-21,x+j*step,y+21,clay,2.8)
    })
   })
  }else if(i===1){
   let unit=185/Math.max(...t.fish)
   t.fish.forEach((len,j)=>{
    const y=20+34*j
    txt((j+1)+'',15,y,14)
    fish(35,y,len*unit,j%2)
    txt(len+' cm',275,y,17)
    circ(346,y,11,paper,steel)
   })
  }else if(i===2)coins(t.coins)
  else if(i===3){
   circ(194,105,93,'#fff9de',clay,3)
   repeat(t.count,j=>{
    const a=j*Math.PI*2/t.count
    line(194,105,194+93*Math.sin(a),105-93*Math.cos(a),steel,1.6)
   })
  }else if(i===4)pair(t.start,time9(t.start),T('Arrival','到站時間'))
  else if(i===5){
   grid(80,5,6,5,38)
   repeat(6,j=>txt(j+1,99+j*38,201,12))
   repeat(5,j=>txt(j+1,62,24+38*j,14))
  }
  return figure
 }
 function lab(obj){
  const {q,i,turn}=obj
  const side=turn.format===2,Y=year
  const base=side?puzzle11(i,Y,turn.n,turn.boost):q
  const ns=(base.label.match(/\d+/g)||[]).map(Number),[a,b,c]=ns
  const kinds=['bars198','oneEach198','coins','ruler','fish198','clock','goods198','mass','oneEach198','route198','sequence','ledger198','mirror198','map198','stems']
  const name=games11()[i],kind=side&&i===3?'length198':kinds[i]
  const {figure,fill,line,txt,circ,path,rings,cash,measure,pair,fish,blank,grid,coins,trays,numLine}=paperKit(name,kind)
  switch(i){
   case 0:{
    const pos=20+348*b/a
    fill(20,35,348,47,mint)
    fill(20,88,348,48,paper)
    fill(20,88,pos-20,48,sand,border,1.5)
    txt(a,194,58,20)
    let t=Math.min(298,Math.max(52,pos))
    line((20+pos)/2,121,Math.min(194,t-15),161,clay)
    txt(b,Math.min(194,t-15),173,18)
    blank(235,173,93)
    break
   }
   case 1:trays(base.data[0]);break
   case 2:coins([1,2,5,10]);break
   case 3:{
    const text=side&&!/(bridge|木板|橋)/i.test(q.label)?'cm':'m'
    const s=344*base.data[0]/a
    fill(22,56,344,57,sand);measure(22,44,344,a+' '+text)
    fill(22,124,s,39,mint)
    txt('1 × '+base.data[0]+' '+text,93+s,143,17)
    break
   }
   case 4:{
    const per=base.data[0]
    for(let j=0;j<(side?1:2);j++){
     let n=base.ans[j]*(side?1:per),y=(side?64:14)+j*103
     repeat(n,t=>fish(11+(t%10)*28+(t%10>4?5:0),y+7+Math.floor(t/10)*28,25,j))
     fill(306,y+13,66,44,paper,steel)
    }
    break
   }
   case 5:{
    const anchor=side?base.ans:base.data[0]
    pair(anchor,time9(anchor),side?(Y<4?T('Departure','出發時間'):time9(base.data[0])):T('Arrival','到達時間'))
    break
   }
   case 6:
    if(Y<3){
     for(let [k,n] of [a,b].entries()){
      repeat(n,j=>{
       const x=32+40*j,y=45+k*83
       if(side)fill(x-17,y-11,34,24,k?mint:sand)
       else{
        circ(x-7,y-8,11,k?mint:sand)
        circ(x-7,y-8,4)
        line(x-7,y+4,x-7,y+35,k?green:clay,5)
        line(x-5,y+32,x+4,y+32,k?green:clay,4)
       }
      })
     }
    }else{
     const count=a,per=Math.min(7,a)
     repeat(count,j=>{
      let x=42+50*(j%per),y=32+50*Math.floor(j/per)
      fill(x-22,y-20,44,40,mint,green)
      txt('$'+b,x,y,14)
     })
     blank(35,190,315)
    }
    break
   case 7:{
    const [mass,count]=base.data
    fill(16,23,170,116,mint);fill(202,23,170,116)
    const columns=Math.min(count,3)
    repeat(count,j=>{
     const x=52+49*(j%columns),y=45+36*Math.floor(j/columns)
     if(side)path('M-12 12Q-18 3 -5 -8L-9 -14H9L5 -8Q18 3 12 12Z',x,y,1,sand,clay)
     else rings(x,y,1)
    })
    txt('1 × '+mass+' g',101,169,17)
    txt('= ',194,84,21)
    txt('g',344,169,17);blank(227,178,99)
    break
   }
   case 8:{
    const groups=base.ans[0]
    repeat(groups,j=>{
     let x=17+j%3*121,y=10+Math.floor(j/3)*66
     fill(x,y,112,56,paper,dim,5)
     circ(x+14,y+27,8,'#7fcafa','#285078')
     line(x+27,y+6,x+27,y+50)
    })
    break
   }
   case 9:{
    const lap=base.data[0],count=base.ans/lap
    numLine(count,[0,lap])
    txt(lap+' × '+count,194,39,19);break
   }
   case 10:
    repeat(5,j=>{
     const x=47+j*73
     fill(x-30,47,60,50,j===4?paper:sand)
     if(j<4)txt(ns[j],x,70,22)
     if(j<4){txt('→',x+37,105,16);fill(x+13,124,46,36)}
    })
    break
   case 11:
    for(let [j,t] of [T('Start','原有'),T('Save','存入'),T('Spend','支出'),T('Balance','結餘')].entries()){
     fill(8+j*94,31,89,140,j===3?paper:mint)
     txt(t,53+j*94,49,16)
     if(j<3)txt((j===0?'$':j===1?'+$':'−$')+ns[j],53+j*94,90,17)
     blank(17+j*94,145,69)
    }
    break
   case 12:{
    const side=q.data[0],pitch=Math.min(61,357/(side*2)),left=194-pitch*side,top=105-pitch*side/2
    grid(left,top,2*side,side,pitch,(x,y,a,b)=>{
     if((q.reverse?x>=side:x<side)&&q.ans[y*side+(q.reverse?x-side:side-x-1)])
      path('M0 -13L13 0L0 13L-13 0Z',a+pitch/2,b+pitch/2,pitch/40,mint,green)
    })
    line(194,top-4,194,top+pitch*side+4,honey,5)
    break
   }
   case 13:
    grid(109,5,5,5,36)
    txt('★',127,167,24,clay)
    repeat(5,j=>{txt(j,127+36*j,197,14);txt(j,96,167-36*j,14)})
    break
   case 14:
    repeat(base.data[0],j=>{
     const x=28+j%10*36,y=37+46*Math.floor(j/10)
     path('M0 -17C-7 -17 -13 -2 -13 4 A13 13 0 0 0 13 4 C13 -2 7 -17 0 -17Z',x,y,1,Math.floor(j/10)%2?mint:sand)
    })
  }
  return figure
 }
 function mount(obj){
  if(!window.VillagePaper?.add)return
  const {banner,field,entry,turn,i}=obj
  const target=entry||field.querySelector('button:not(:disabled)')
  const b=VillagePaper.add(panel,{
   id:'paperLab198',
   key:['lab198',year,i,book11().records[i].wins,turn.n,turn.format,turn.boost],
   prompt:banner.querySelector('strong').textContent,
   area:field,
   answer:prior=>{
    if(entry){
     // Return to the respondent's own field without opening a touch keyboard.
     if(matchMedia('(pointer:coarse)').matches){
      entry.parentElement.tabIndex=-1
      return entry.parentElement
     }
     return entry
    }
    return prior?.isConnected&&!prior.disabled&&!prior.hasAttribute('data-pg-tool')?prior:field.querySelector('button:not(:disabled):not([data-pg-tool])')||target
   },
   diagram:()=>lab(obj)
  })
  b.querySelector('span').textContent=T('Scratch paper','草稿紙')
  b.dataset.pgTool='paper'
  banner.after(b)
  return b
 }
 return Object.freeze({field,lab,mount,paperKit})
})()
