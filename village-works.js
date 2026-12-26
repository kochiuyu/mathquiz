// The five earned buildings share their art and their actions with Grow the village.
// Positions are display data only; saved lots retain their original numbers.
window.VillageWorks = window.VillageCraft && (()=>{
  'use strict'
  const ink='#573732',sand='#ffe8ac',gold='#ffc749',paper='#fff9e3',last='#8f492a'
  const sites=[[249,219],[633,219],[1604,211],[1764,211],[1926,211]]
  const projects=[[370,950],[1097,585],[1540,931],[1840,594],[1098,955],[598,947]]
  const names=()=>T(['Shops','Library','Funfair','Castle','City'],['商店','圖書館','遊樂場','城堡','城市'])
  const screen=(x,y,r,h)=>x>=X-r&&x<=X+width/scale+r&&y>=Y-14&&y<=Y+height/scale+h
  const open=i=>[()=>play11(2),board,fairMenu,hub11,atlas11][i]()
  function stone(x,y,w,h,color){
    rect(x,y,w,h,3,color,ink,2.3)
    line(x+3,y+2,x+3,y+h-3,'#ffffff70',2)
    line(x+w-3,y+3,x+w-3,y+h-2,'#57272328',3)
  }
  function glass(x,y,w,h,night,bar=true){
    rect(x,y,w,h,2,night?grad(y,h,'#ffffa5','#ffb240'):grad(y,h,'#75d6f2','#2e7490'),ink,2)
    line(x+1.4,y+2,x+w-2,y+2,'#ffffffaf',1.6)
    if(bar){
      line(x+w/2,y,x+w/2,y+h,ink,1.6)
      line(x,y+h*.47,x+w,y+h*.47,ink,1.6)
    }
  }
  function gate(x,y,w,h){
    rect(x-w/2,y-h,w,h,[w/2,w/2,0,0],grad(y-h,h,'#d78146','#7f4530'),ink,2.2)
    line(x,y-h+2,x,y,ink,1.8)
    for(let s of [-1,1])oval(x+s*3,y-8,1.5,1.6,gold)
  }
  function roof(x,y,color){
    path('M'+(x-18)+' '+y+'l13-26q5-8 10 0l13 26Z',color,ink,2.3)
    line(x-12,y-3,x-3,y-23,'#ffffff66',3)
    rect(x-18,y-3,36,5,2,sand,ink,1.7)
  }
  function pennant(x,y,t){
    line(x,y,x,y-14,ink,2)
    const k=t?Math.sin(t*2.2)*1.5:0
    path('M'+x+' '+(y-13)+'q8-4 16 '+k+'l-3 5l3 4q-6-4-16 0Z','#ff6142',ink,1.6)
    oval(x,y-15,1.9,2,gold,ink,1)
  }
  function flowerpot(x){
    at(x,-3,1,()=>{
      oval(0,2,11,3,'#59241246')
      rect(-7,-7,14,10,3,'#da7440',ink,1.5)
      for(let s of [-1,1])VillageCraft.leaf(0,-8,.63,s>0?-.28:-1.99,s>0)
      VillageCraft.pip(0,-14,.63)
    })
  }
  function shop(night){
    stone(-38,-49,76,46,grad(-49,49,'#fff5c5','#faaf63'))
    gate(0,-3,17,28)
    for(let d of [-1,1])glass(22*d-10,-29,20,19,night)
    for(let j=0;j<7;j++){
      const x=-42+j*12
      const col=j%2?paper:'#e95444'
      path('M'+x+' -42l'+(3-j)*2+' -17h10l'+(j-2)*2+' 17Z',col,ink,1.6)
      rect(x,-44,12,10,[1,1,6,6],col,ink,1.5)
    }
    rect(-38,-63,76,8,3,gold,ink,1.8)
    oval(0,-63,17,14,cream(),ink,2.4)
    at(0,-63,.66,()=>VillageCraft.orange(0,0,1))
  }
  function cream(){return grad(-80,60,'#ffe9a5','#ffe8bb','#ddac69')}
  function library(night){
    stone(-37,-45,74,42,cream())
    gate(0,-4,20,29)
    for(let d of [-1,1]){
      glass(d*23-7,-31,14,20,night)
      rect(d*23-10,-13,20,6,1,'#cd9961',ink,1.8)
    }
    path('M-45 -41L-28 -64H28L45 -41Z',grad(-64,24,'#78e1df','#19758a'),ink,2.3)
    for(let i=-2;i<=2;i++)line(i*15,-43,i*10,-62,'#0f4d61',1.6)
    rect(-45,-44,90,6,2,'#388592',ink,2)
    at(0,-60,1.1,VillageTrail.icons.books)
  }
  function wheel(night,t){
    const col=['#ff7973','#9f94ec','#92c043','#ffd249','#66d7da','#f8964c','#619cce','#ffe994']
    const angle=t*.18
    for(let d of [-1,1]){
      line(d*25,-2,0,-48,ink,7)
      line(d*25,-2,0,-48,'#edac55',4)
    }
    rect(-34,-6,68,7,3,'#e87552',ink,2)
    oval(0,-48,33,33,null,ink,6)
    oval(0,-48,33,33,null,gold,3)
    for(let i=0;i<8;i++){
      const u=angle+TAU*i/8,x=Math.cos(u)*33,y=-48+Math.sin(u)*33
      line(0,-48,x,y,ink,2)
      rect(x-7,y-5,14,12,4,col[i],ink,2)
      rect(x-5,y-3,10,4,1,night?'#fffea5':paper)
    }
    oval(0,-48,10,10,'#eb6552',ink,2)
    star(0,-48,7,'#fff3b9')
  }
  function castle(night,t){
    const wall=grad(-68,68,'#eed5ff','#bc96e0')
    stone(-16,-65,32,50,wall)
    glass(-6,-60,12,15,night)
    roof(0,-63,'#eb6c7d')
    pennant(0,-90,t)
    stone(-26,-35,52,32,wall)
    for(let j=-2;j<=2;j++)stone(j*10-4,-40,8,11,paper)
    gate(0,-3,20,25)
    for(let d of [-1,1]){
      stone(d*31-12,-48,24,45,wall)
      roof(d*31,-47,'#7761b5')
      glass(d*31-4,-39,8,15,night,false)
      rect(d*31-13,-10,26,8,3,paper,ink,1.7)
    }
  }
  function city(night){
    oval(19,-52,23,23,grad(-74,47,'#ffea71','#ffa243'),last,2)
    for(let [x,y,h,c] of [[-29,-63,60,'#438ca8'],[1,-77,74,'#58559a'],[28,-39,36,'#cc6745']]){
      stone(x-12,y,25,h,c)
      if(h>65){
        line(x,y,x,y-12,ink,3);oval(x,y-12,3,3,gold,ink,1)
      }
      rect(x-14,y-3,29,7,2,sand,ink,1.7)
      for(let j=0;j<(h-17)/13;j++)for(let d of [-1,1]){
        const light=night?j%2||d===1:j%2&&d===-1
        glass(x+d*5-3,y+8+13*j,6,8,light,false)
      }
    }
    for(let d of [-1,1]){
      line(d*14,-19,d*14,-3,ink,4)
      for(let a of [-4,0,4])oval(d*14+a,-22,a===0?8:6,a===0?12:8,a===0?'#74ba55':'#4a9e50','#225939',1.5)
    }
  }
  const drawBuilding=[shop,library,wheel,castle,city]
  function lot(i,t,night,map=true){
    oval(1,4,57,10,'#34472950')
    oval(0,0,56,9,map?'#aaca4e':'#f8dfa1','#817032',1.5)
    rect(-45,-5,90,8,3,grad(-5,8,paper,'#d6a463'),ink,1.5)
    drawBuilding[i](night,t)
    if(i===0||i===1)for(let d of [-1,1])flowerpot(d*39)
  }
  function occupied(){
    const b=state.rainbow?.[year]
    const spaces=[]
    for(const j of b?.built||[]){
      if(!sites[j])continue
      const [x,y]=sites[j]
      if(screen(x,y,61,116))spaces.push([x,y-38,89,80])
    }
    if(b?.build17)for(let [i,[x,y]] of projects.entries()){
      if(b.build17[i]?.stage&&screen(x,y,65,95))spaces.push([x,y-32,87,64])
    }
    return spaces
  }
  function draw(b){
    if(!b?.built)return
    const night=phase33()>1,t=lively()?dayClock:0
    for(const i of b.built){
      if(!sites[i])continue
      const [x,y]=sites[i]
      if(screen(x,y,61,116))at(x,y,1,()=>lot(i,t,night))
    }
    if(b.step===7&&screen(1096,503,127,123)){
      // Place the prize across open water. Leave the fishing button in the arch.
      at(1096,486,1,()=>{
        for(let i=0;i<7;i++){
          g.beginPath();g.arc(0,0,109-i*6,pi,TAU)
          fill(null,colours11[i],6.7)
        }
        for(let d of [-1,1]){
          oval(d*90,6,27,8,'#3280935e')
          for(let k=-1;k<=1;k++)oval(d*90+k*14,-1,13,k?9:16,k?'#eafaff':paper,'#bddeeb',1.4)
          star(d*93,-26,6+(t?Math.sin(2.6*t):0),'#fff8ad')
        }
      })
    }
  }
  function lotAt(x,y,b){
    return b?.built?.find(i=>sites[i]&&Math.abs(x-sites[i][0])<=50&&y>=sites[i][1]-(i===3?104:86)&&y<=sites[i][1]+9)
  }
  function rainbowAt(x,y){
    return y>=366&&y<=497&&Math.abs(Math.hypot(x-1096,y-486)-91)<31
  }
  function landscape(b){
    rect(0,0,340,102,0,grad(0,96,'#70ccf5','#eafbf4','#fff2bc'))
    oval(53,103,126,38,'#91c454');oval(256,110,176,47,'#83c564')
    rect(0,88,340,14,0,grad(88,14,'#82ba46','#689d39'))
    for(let j=0;j<5;j++)at(34+j*68,88,.65,()=>{
      if(b.built.includes(j))lot(j,0,false,false)
      else{
        oval(0,0,42,7,'#30654066')
        line(0,-3,0,-23,'#267446',5)
        for(let d of [-1,1])VillageCraft.leaf(0,-17,1.6,d===1?-.3:-1.94,d===1)
        rect(-17,-6,34,7,3,'#b46a3b',last,1.6)
      }
    })
  }
  function jump(i){
    const [x,y]=projects[i]
    const offsets=[[104,44],[-104,44],[0,115],[122,64],[-122,64],[144,0],[-144,0],[0,80],[0,50]]
    if(i===1)offsets.unshift([-13,94])
    if(i===4)offsets.unshift([-128,32])
    const spots=offsets.map(([u,v])=>[x+u,y+v]).filter(([a,b])=>safe(a,b))
    const near=spots.find(([a,b])=>residents9.every(p=>hyp(p.x-a,p.y-b)>85))||spots[0]
    if(!near)return
    stop()
    Object.assign(P,{x:near[0],y:near[1],d:near[0]>x?7:near[0]<x?1:0})
    snap19=true
    hideHint();dlg.close();ui();paint()
  }
  function preview(b){
    let pic=art(panel,340,102,()=>landscape(b))
    pic.removeAttribute('aria-hidden');pic.setAttribute('role','img')
    pic.ariaLabel=b.built.length?T('You built ','你建造了')+b.built.map(i=>names()[i]).join(T(', ','、')):T('Five plots ready to build on.','有五塊空地可以建造。')
    return pic
  }
  return {sites,names,projects,draw,lot,lotAt,open,rainbowAt,landscape,jump,preview,occupied}
})()
