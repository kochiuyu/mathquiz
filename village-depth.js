// Ground coordinates are at the feet. A roof can hide a walker, never support one.
window.VillageDepth=(()=>{
  'use strict'
  const locations=[
    {id:'cottage',at:[490,835],box:[88,155],door:[490,898],name:['My Home','我的家'],cue:['Check My Status and play with pictures','查看我的狀態，玩圖畫遊戲'],open:()=>VillageHome.open()},
    {id:'dragon',at:[1940,664],box:[87,150],door:[1937,731],name:['Dragon Myth','元素龍的試煉'],cue:['Meet an elemental dragon','迎接元素龍'],open:()=>VillageMyth.hall()},
    {id:'phoenix',at:[1554,612],box:[78,148],door:[1656,666],name:['Phoenix Perch','鳳凰臺'],cue:['9/10 or better wins a cup','答對至少 9 題贏獎盃'],open:()=>VillagePhoenix.hall()}
  ]
  const gates=new Map([[460,'honey'],[886,'school'],[1300,'apple'],[1928,'bakery'],[1442,'library'],[1650,'market'],[1661,'post'],[386,'workshop'],[445,'read'],[261,'oak'],[490,'cottage'],[1940,'dragon'],[1554,'phoenix']])
  let fixed=0,revision=0,stamp='',cover=null,extra=[]
  const solid=(x,y,w,h)=>block(x,y-h*.35,w,h)
  function install(){
    VillageCraft.sites.push(...locations)
    // Leave room for the windmill beside the post office, even after construction.
    const post=VillageCraft.sites.find(s=>s.id==='post')
    if(post)post.door[0]=1620
    // Stepping stones connect the cottage gate to the western path.
    for(const [x,y] of [[383,745],[403,763],[408,787],[409,810],[408,835],[422,856],[448,870],[472,869],[490,857]]){
      oval(x,y+2,13,8,'#b89967');oval(x,y,12,7,'#f7dcac','#dbbe86',1.6)
      line(x-7,y-2,x,y-4,'#fff3ca',2.3)
    }
    obj(490,835,1,VillageMythArt.cottage,141,65)
    obj(1940,664,1,VillageMythArt.dais,110,28)
    PhoenixPerch.install()
    for(const o of items){
      if(o.type!=null){
        // Also protect the outer rim of trees whose trunks extend onto clear ground.
        if(!o.solid&&o.x>=179&&o.x<=2111&&o.y>=157&&o.y<=1095){
          solid(o.x,o.y,35*o.k,29*o.k)
          o.solid=ob.at(-1)
        }
      }else if(!o.rail)o.gate=gates.get(o.x)
    }
    fixed=ob.length
  }
  function near(x,y){
    if(!Number.isFinite(x)||!Number.isFinite(y))return [800,674]
    x=clamp(x,214,2065);y=clamp(y,180,1040)
    if(safe(x,y))return [x,y]
    for(let r=4;r<=252;r+=4)for(let i=0;i<24;i++){
      const a=i*TAU/24,u=x+Math.sin(a)*r,v=y+Math.cos(a)*r
      if(safe(u,v))return [u,v]
    }
    return [800,674]
  }
  function sync(){
    const book=state.rainbow?.[year]
    let mask=0
    for(const id of book?.built||[])if(VillageWorks.sites[id])mask|=1<<id
    for(let j=0;j<sites17.length;j++)if(book?.build17?.[j]?.stage)mask|=1<<(5+j)
    const id=year*4096+mask
    if(id===stamp)return
    stamp=id;revision++;extra=[];ob.length=fixed
    for(let i=0;i<VillageWorks.sites.length;i++)if(mask&(1<<i)){
      const [x,y]=VillageWorks.sites[i]
      solid(x,y,86,35)
      extra.push({x,y,k:1,lot:i})
    }
    for(let i=0;i<sites17.length;i++)if(mask&(1<<(5+i))){
      const [x,y]=sites17[i]
      // The bridge and harbour are meant to be crossed.
      if(i!==1&&i!==4)solid(x,y,76,33)
      extra.push({x,y,k:1,project:i})
    }
    if(!safe(P.x,P.y)){
      ;[P.x,P.y]=near(P.x,P.y)
      P.moving=false;route.length=0;snap19=true
    }
  }
  const visible=o=>o.x>=X-154&&o.x<=X+width/scale+154&&o.y>=Y-45&&o.y<=Y+height/scale+285
  function paint(player){
    const book=state.rainbow?.[year],night=phase33()>1,t=lively()?dayClock:0
    const layers=[]
    for(const obj of items){
      if(!visible(obj))continue
      if(obj.type!=null&&book?.ferry99?.sailed&&obj.x>1690&&obj.y>1035&&obj.y>1065-(obj.x-1830)*.36)continue
      layers.push(obj)
    }
    for(const o of extra)if(visible(o))layers.push(o)
    for(let i=0;i<residents9.length;i++){
      const r=residents9[i]
      if(visible(r))layers.push({x:r.x,y:r.y,resident:i})
    }
    layers.push(P)
    layers.sort((a,b)=>a.y-b.y)
    cover=null
    for(const o of layers){
      if(o===P){player();continue}
      if(o.resident!=null){displayHosts(o.resident);continue}
      const {x,y,k}=o,dx=Math.abs(P.x-x),dy=y-P.y
      const h=o.rail?34:o.gate==='phoenix'?165:o.gate==='dragon'?124:o.lot!=null||o.project!=null?79:o.gate?143:106
      const w=o.rail?o.w*.5:o.gate?o.w*.49:o.lot!=null||o.project!=null?41:44
      const inFront=dy>0&&dy<h*k&&dx<w*k
      if(inFront&&!o.rail&&o.gate!=='dragon')cover=o
      if(o.lot!=null){at(x,y,1,()=>VillageWorks.lot(o.lot,t,night));continue}
      if(o.project!=null){at(x,y,1,()=>house17(o.project,book?.build17?.[o.project]?.stage||0,t));continue}
      g.drawImage(o.tile,x-140*k,y-230*k,280*k,255*k)
      if(o.type!=null&&weather33(dayClock)===-1)cap48(o)
      if(o.gate==='oak')at(x,y,k,()=>{const n=oakLevel();if(n)oak(n);else VillageCraft.plans()})
      if(o.gate==='cottage')at(x,y,1,()=>VillageMythArt.homelight(night,t))
      if(o.gate==='phoenix')at(x,y,k,()=>PhoenixPerch.show(night,t))
      if(o.gate==='dragon'){
        const element=VillageMyth.visitor()
        at(x,y-86+Math.sin(t*1.9)*4,.72,()=>VillageMythArt.dragon(element,t))
      }
    }
  }
  function locator(){
    if(!cover)return
    // Keep the feet easy to locate without superimposing a second player on the roof.
    const p=P.y-68+Math.sin(lively()?clock*3:0)*3
    at(P.x,p,1/Math.max(.8,scale),()=>{
      oval(0,0,13,13,'#174338cf','#fff9d8',2)
      path('M-7 -4 L0 5 L7 -4 Z','#ffd465','#ffe8a2',1.5)
    })
  }
  function hit(x,y){
    if(VillageMap.pick(x,y)>=0)return false
    for(let i=items.length-1;i>=0;i--){
      const o=items[i],dx=x-o.x,dy=o.y-y
      if(o.rail||dy<0)continue
      if(o.gate){
        const limit=o.gate==='phoenix'?180:o.gate==='oak'?166:o.gate==='cottage'||o.gate==='dragon'?156:o.gate==='workshop'||o.gate==='read'?104:192
        if(Math.abs(dx)>o.w*o.k*.54||dy>limit*o.k)continue
        // Preserve the original door, sign and counter interactions.
        if(!['cottage','dragon','phoenix'].includes(o.gate)&&dy<o.h*o.k*.7)return false
        const site=VillageAtlas.destination(o.gate)
        if(hyp(site.door[0]-P.x,site.door[1]-P.y)<46||o.gate==='phoenix'&&PhoenixPerch.onSteps(P.x,P.y))VillageAtlas.enter(o.gate)
        else VillageAtlas.walk(o.gate)
        return true
      }
      if(o.type!=null&&dy<=116*o.k&&Math.abs(dx)<(dy<23?17:43)*o.k){
        const a=Math.atan2(P.y-o.y,P.x-o.x)
        go(...near(o.x+Math.cos(a)*(28*o.k+18),o.y+Math.sin(a)*(34*o.k+18)))
        return true
      }
    }
    return false
  }
  return {install,sync,paint,hit,locator,near,locations,get revision(){return revision},get covered(){return !!cover}}
})()
