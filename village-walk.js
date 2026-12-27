// Village routing. The islands have their own terrain and keep their movement code.
// All coordinates are the player's feet, never the corners of the sprite.
window.VillageWalk=window.VillageMap&&(()=>{
  'use strict'
  const left=214,right=2065,top=180,bottom=1040,size=16
  const cols=Math.ceil((right-left)/size)+1,rows=Math.ceil((bottom-top)/size)+1,n=cols*rows
  const xs=Array.from({length:cols},(_,i)=>Math.min(right,left+i*size))
  const ys=Array.from({length:rows},(_,i)=>Math.min(bottom,top+i*size))
  const valid=new Int8Array(n),closed=new Uint8Array(n)
  const scores=new Float64Array(n),back=new Int32Array(n)
  const world=k=>[xs[k%cols],ys[Math.floor(k/cols)]]
  const square=(x,y)=>x*x+y*y
  const near=(a,b)=>square(a[0]-b[0],a[1]-b[1])<1e-10
  let blocks=[],count=-1,destination=null,repairs=0,stuck=0
  function prepare(){
    if(count===VillageDepth.revision)return
    valid.fill(0);count=VillageDepth.revision
    blocks=ob.map(([x,y,u,v])=>[x-18,y-10,u+18,v+10])
    blocks.push([1800,947,2300,1250])
  }
  function free(col,row){
    if(col<0||col>=cols||row<0||row>=rows)return false
    const k=row*cols+col
    if(!valid[k])valid[k]=safe(xs[col],ys[row])?1:-1
    return valid[k]===1
  }
  // Do not cut through even a narrow corner when joining two clear points.
  function clear(a,b){
    const [x,y]=a,[u,v]=b,dx=u-x,dy=v-y
    const x0=Math.min(x,u),x1=Math.max(x,u),y0=Math.min(y,v),y1=Math.max(y,v)
    for(let i=0;i<blocks.length;i++){
      const [l,t,r,d]=blocks[i]
      if(x1<=l||x0>=r||y1<=t||y0>=d)continue
      if(!dx||!dy)return false
      let lo=Math.max(0,((dx>0?l:r)-x)/dx,((dy>0?t:d)-y)/dy)
      let hi=Math.min(1,((dx>0?r:l)-x)/dx,((dy>0?d:t)-y)/dy)
      if(lo<hi-1e-9)return false
    }
    if(x1<900||x0>1320||(y0>=248&&y1<=299)||(y0>=619&&y1<=705))return true
    const steps=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/2)
    for(let j=0;j<=steps;j++){
      const f=steps?j/steps:0,px=x+dx*f
      if(px>=900&&px<=1320&&water(px,y+dy*f))return false
    }
    // A diagonal must also be dry immediately before and after each bridge.
    if(dy)for(let edge of [247.9999,299.0001,618.9999,705.0001]){
      if(edge>y0&&edge<y1&&water(x+dx*(edge-y)/dy,edge))return false
    }
    return true
  }
  // Find a visible way out of a boundary or a gap, even if the nearest grid point is blocked.
  function anchor(p,reachable){
    const [x,y]=p,c=clamp(Math.round((x-left)/size),0,cols-1),r=clamp(Math.round((y-top)/size),0,rows-1)
    let best=-1,dist=Infinity
    for(let ring=0;ring<Math.max(cols,rows);ring++){
      for(let b=Math.max(0,r-ring);b<=Math.min(rows-1,r+ring);b++){
        for(let a=Math.max(0,c-ring);a<=Math.min(cols-1,c+ring);a++){
          if(Math.max(Math.abs(a-c),Math.abs(b-r))!==ring)continue
          if(!free(a,b))continue
          const dd=square(xs[a]-x,ys[b]-y)
          if(dd>=dist||reachable&&!clear(p,[xs[a],ys[b]]))continue
          best=b*cols+a;dist=dd
        }
      }
      if(best>=0&&dist<=(ring*size)**2||reachable&&ring>=10)break
    }
    return best
  }
  function straighten(nodes){
    if(nodes.length<2)return []
    const result=[]
    let last=0
    while(last<nodes.length-1){
      let j=nodes.length-1
      while(j>last+1&&!clear(nodes[last],nodes[j]))j--
      if(!near(nodes[last],nodes[j]))result.push(nodes[j])
      last=j
    }
    return result
  }
  function find(x,y){
    prepare()
    x=clamp(x,left,right);y=clamp(y,top,bottom)
    const from=[P.x,P.y],to=[x,y],exact=safe(x,y)
    if(near(from,to))return []
    if(exact&&clear(from,to))return [to]
    const start=anchor(from,true),goal=anchor(to,exact)
    if(start<0||goal<0)return null
    const [gx,gy]=world(goal)
    const heap=[]
    const estimate=(x,y)=>{
      const h=Math.abs(x-gx),v=Math.abs(y-gy)
      return Math.max(h,v)+(Math.SQRT2-1)*Math.min(h,v)
    }
    function push(i,cost){
      let k=heap.length
      while(k>0){
        const parent=(k-1)>>1
        if(heap[parent][1]<=cost)break
        heap[k]=heap[parent];k=parent
      }
      heap[k]=[i,cost]
    }
    function pop(){
      const i=heap[0][0],end=heap.pop()
      if(heap.length){
        let k=0
        while(2*k+1<heap.length){
          let child=2*k+1
          if(child+1<heap.length&&heap[child+1][1]<heap[child][1])child++
          if(end[1]<=heap[child][1])break
          heap[k]=heap[child];k=child
        }
        heap[k]=end
      }
      return i
    }
    scores.fill(Infinity);closed.fill(0)
    scores[start]=0;back[start]=-1;push(start,0)
    let best=start,dist=Infinity
    while(heap.length){
      const i=pop()
      if(closed[i])continue
      closed[i]=1
      const col=i%cols,row=Math.floor(i/cols),xx=xs[col],yy=ys[row]
      const dd=square(gx-xx,gy-yy)
      if(dd<dist){dist=dd;best=i}
      if(i===goal)break
      for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
        if(!a&&!b)continue
        const A=col+a,B=row+b,j=A+B*cols
        if(closed[j]||!free(A,B))continue
        if(a&&b&&(!free(A,row)||!free(col,B)))continue
        const u=xs[A],v=ys[B],next=scores[i]+Math.sqrt(square(xx-u,yy-v))
        if(next>=scores[j])continue
        if(!clear([xx,yy],[u,v]))continue
        scores[j]=next;back[j]=i
        push(j,next+estimate(u,v))
      }
    }
    let nodes=[]
    if(best===goal&&exact)nodes.push(to)
    for(let k=best;k!==-1;k=back[k])nodes.push(world(k))
    nodes.push(from)
    return straighten(nodes.reverse())
  }
  function plan(x,y){
    if(!Number.isFinite(x)||!Number.isFinite(y))return false
    const nodes=find(x,y)
    if(nodes===null)return false
    route=nodes
    destination=route.length?route[route.length-1]:null
    repairs=stuck=0
    hideHint()
    return true
  }
  function steer(e){
    const r=joy.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2
    const radius=Math.min(r.width,r.height)*.28,dead=Math.min(7,radius*.2),d=hyp(dx,dy)
    if(d<=dead||!radius){
      stick=[0,0]
      delete joy.dataset.pace
      $('#knob').style.transform='none'
      return
    }
    const a=dx/d,b=dy/d,m=Math.min(d,radius)
    const travel=(m-dead)/(radius-dead)
    const power=.19+.81*travel
    stick=[a*power,b*power]
    const pace=power<.5?'slow':power>.91?'full':'normal'
    if(joy.dataset.pace!==pace)joy.dataset.pace=pace
    $('#knob').style.transform='translate('+a*m+'px,'+b*m+'px)'
  }
  function face(x,y,wasMoving=P.moving){
    if(!x&&!y)return
    const angle=Math.atan2(x,y)*4/pi
    // A tiny sideways wobble at the edge of a sector should not alternate poses.
    // Leave the sector at 28 degrees. Keep all deliberate 45 degree changes immediate.
    if(wasMoving&&Math.abs((angle-P.d+20)%8-4)<28/45)return
    P.d=(Math.round(angle)+8)%8
  }
  function walking(dt){
    const speed=fast||keys.has('shift')?340:305
    let left=dt*speed,moved=0
    // A frame can include several corners. Spend the remaining distance after each turn.
    while(left>1e-7&&route.length){
      const [u,v]=route[0]
      let dx=u-P.x,dy=v-P.y,dist=hyp(dx,dy)
      if(dist<1e-7){route.shift();continue}
      const step=Math.min(left,dist)
      const x=left>=dist?u:P.x+dx*step/dist,y=left>=dist?v:P.y+dy*step/dist
      if(!safe(x,y)||!clear([P.x,P.y],[x,y])){
        if(destination&&repairs++<1){
          const next=find(...destination)
          if(next?.length){route=next;continue}
        }
        route=[];break
      }
      P.x=x;P.y=y;moved+=step
      face(dx,dy)
      if(left>=dist)route.shift()
      left-=step
    }
    if(!route.length)destination=null
    P.running=speed>250&&route.length>0
    P.moving=moved>1e-6&&route.length>0
    P.phase+=moved/(!classic?16:10)
  }
  function step(dt){
    if(route.length){walking(dt);return}
    const has=(a,b)=>Number(keys.has(a)||keys.has(b))
    let dx=has('d','arrowright')-has('a','arrowleft')+stick[0]
    let dy=has('s','arrowdown')-has('w','arrowup')+stick[1]
    const dist=hyp(dx,dy)
    const wasMoving=P.moving
    P.moving=P.running=false
    if(dist<1e-6){stuck=0;return}
    const speed=(fast||keys.has('shift')?340:222)*Math.min(dist,1)
    const px=P.x,py=P.y,x=px+dx*dt*speed/dist,y=py+dy*dt*speed/dist
    prepare()
    const open=(u,v)=>safe(u,v)&&clear([px,py],[u,v])
    if(open(x,y)){P.x=x;P.y=y}
    else if(dx&&open(x,py))P.x=x
    else if(dy&&open(px,y))P.y=y
    const moved=hyp(P.x-px,P.y-py)
    P.moving=moved>1e-6
    if(P.moving){
      stuck=0;P.phase+=moved/(!classic?16:10)
      P.running=speed>250;face(P.x-px,P.y-py,wasMoving)
    }else{
      stuck+=dt
      face(dx,dy)
    }
  }
  function travel(dt){
    const steps=Math.ceil(dt/.025)
    for(let i=0;i<steps;i++)step(dt/steps)
    const [mode,arg]=VillageMap.context(),current=mode+':'+arg
    if(current!==lastNear){lastNear=current;ui()}
    window.VillageAtlas?.follow()
  }
  function trail(){
    if(!route.length)return
    let x=P.x,y=P.y,gap=18
    for(const [a,b] of route){
      let len=hyp(a-x,b-y),offset=gap
      while(offset<len){
        const u=x+(a-x)*offset/len,v=y+(b-y)*offset/len
        if(u>=X-10&&v>=Y-10&&u<X+width/scale+10&&v<Y+height/scale+10){
          oval(u,v+1.4,5.6,4.2,'#5930174a')
          oval(u,v,5.3,4,'#fff8bc','#7b5724',1.4)
        }
        offset+=27
      }
      gap=offset-len;x=a;y=b
    }
    const pulse=lively()?Math.sin(clock*4)*1.6:0
    oval(x,y,15+pulse,9+pulse/2,'#fffef548','#13523f',5)
    oval(x,y,15+pulse,9+pulse/2,null,'#fff5d3',2.5)
    oval(x,y,4.5,3.2,'#13523f')
  }
  return {find,plan,steer,step,travel,trail,blocked:()=>stuck}
})()

// Frame the full character between the task and the controls, including at
// the limits of the walkable area. World coordinates and collisions stay put.
window.VillageCamera=window.VillageWalk&&(()=>{
  'use strict'
  function follow(dt){
    const short=height<=500||height<width*.54&&height<620
    const k=scale*(classic?1:height<490?1.18:width<700?1.48:1.32)
    const left=short?Math.min(width*.455,139+48*k):Math.min(width*.44,58*k+10)
    const right=short?Math.min(width*.465,174+46*k):left
    const lower=height-(short?18+7*k:width<=560?147:137)
    const upper=Math.min(lower,(height<=500?111:125)+103*k)
    const center=clamp(height*(short?.65:width<700?.555:.59),upper,lower)
    const vw=width/scale,vh=height/scale
    const x0=Math.min(0,214-left/scale),x1=Math.max(W-vw,2065-(width-right)/scale)
    const y0=Math.min(0,180-(upper+12)/scale),y1=Math.max(H-vh,1040-(lower-9)/scale)
    const x=clamp(P.x-vw/2,x0,x1),y=clamp(P.y-center/scale,y0,y1)
    const snap=!lively()||snap19||hyp(x-X,y-Y)>430
    const weight=snap?1:1-Math.exp(-13*Math.max(0,dt))
    const dx=X+(x-X)*weight,dy=Y+(y-Y)*weight
    const span=Math.min(width*.113,42)
    X=clamp(clamp(Math.abs(dx-x)<.04?x:dx,P.x-(width*.5+span)/scale,P.x-(width*.5-span)/scale),x0,x1)
    Y=clamp(clamp(Math.abs(dy-y)<.04?y:dy,P.y-lower/scale,P.y-upper/scale),y0,y1)
    snap19=false
  }
  function pines(start,end,y,step,kind=0){
    let first=Math.max(start,start+Math.floor((X-106-start)/step)*step)
    const to=Math.min(end,X+width/scale+100)
    for(let x=first;x<=to;x+=step){
      const j=Math.floor(Math.abs(x+17*y+5367)/step)
      const k=.84+((j*17)%8)*.049,base=y+j*23%22
      if(base<Y-20||base>Y+height/scale+210)continue
      const tile=trees[(j+kind)%4===1?1:0]
      if(tile)g.drawImage(tile,x-140*k,base-230*k,280*k,255*k)
    }
  }
  function north(){
    // Distant hills give the path a horizon above the north woods.
    g.fillStyle=grad(-255,255,'#96dbec','#c5eee5','#74bf79')
    g.fillRect(X-2,Y-2,width/scale+4,5-Y)
    for(let [dy,tone] of [[-145,'#6db7a2'],[-105,'#529980'],[-64,'#398467']]){
      for(let x=Math.floor((X-155)/190)*190+dy*.75;x<X+width/scale+200;x+=190)
        oval(x,dy+76+(x*11%18),175,79,tone)
    }
    // Carry the actual curve through y=0 to avoid a seam at the river bank.
    if(X<1285&&X+width/scale>985){
      const pathD='M1190 -315C1125 -270 1161 -165 1120 -55C990 297 1235 380 1120 610'
      for(let [stroke,c] of [[156,'#619948'],[144,'#b77c44'],[132,'#ffd488'],[122,'#85e4d9'],[110,'#4ec6cc'],[94,'#36b8c7'],[76,'#2396b7']])path(pathD,null,c,stroke)
      for(let j=0;j<25;j++){
        const y=-8-j*9,x=1103-y*.22+j*43%61-30
        line(x,y,x+4+j%11,y,'#bef8f4b0',2.8)
      }
    }
    for(let i=0;i<2;i++){
      const y=-107+63*i
      pines(-320,1025,y,71,i)
      pines(1225,2570,y,68,i)
    }
  }
  function south(){
    g.fillStyle=grad(H,170,'#85c267','#529969','#397c60')
    g.fillRect(X-2,H-1,width/scale+4,Y+height/scale-H+4)
    const channel='M1120 610C1005 840 1070 955 1140 1255Q1156 1320 1214 1470'
    for(let [w,c] of [[156,'#619948'],[144,'#b77c44'],[132,'#ffd488'],[122,'#85e4d9'],[110,'#4ec6cc'],[94,'#36b8c7'],[76,'#2b91b0']])path(channel,null,c,w)
    const coast='M1670 1500 Q1715 1350 1720 1260 Q1740 975 1960 973 Q2090 963 2240 783 Q2315 693 2570 630V1500Z'
    for(let [w,c] of [[27,'#fff1bc'],[14,'#98ecdc'],[6,'#50bfc8']])path(coast,'#47bbc9',c,w)
    for(let i=0;i<33;i++){
      const x=1756+i*79%655,y=1209+i*29%155
      line(x,y,x+20,y,'#c0fff0',3)
    }
    for(let y=1318;y<=Y+height/scale+145;y+=64){
      pines(-300,1016,y,69)
      pines(1248,1640,y,70)
    }
  }
  function border(){
    const u=X+width/scale,v=Y+height/scale
    if(X>=0&&Y>=0&&u<=W+.01&&v<=H+.01)return
    g.save()
    if(Y<0)north()
    if(v>H+.01)south()
    if(X<0||u>W){
      for(let right of [false,true]){
        if(right?u<=W:X>=0)continue
        const l=right?W-1:X-2,r=right?u+2:2
        const t=Math.max(0,Y-2),b=Math.min(H,v+2)
        g.fillStyle=grad(0,H,'#74bf79','#8eb957','#619c54')
        g.fillRect(l,t,r-l,b-t)
        for(let y=Math.floor(t/67)*67;y<b+150;y+=67){
          if(right&&y>660)break
          pines(right?W+68:-302,right?W+320:-48,y,68)
        }
        if(right&&b>=630){
          const coast='M1960 973 Q2090 963 2240 783 Q2315 693 2570 630V1500H1960Z'
          for(let [w,c] of [[27,'#fff1bc'],[14,'#98ecdc'],[6,'#50bfc8']])path(coast,'#47bbc9',c,w)
          for(let j=0;j<20;j++)line(2251+j*37%240,823+j*18,2265+j*37%240,823+j*18,'#c2f8ff',3)
        }
      }
    }
    g.restore()
  }
  return {follow,border}
})()

// Keep a single, full-resolution drawing per resident on the map. The
// walking position is updated at the display rate. Only the drawings of
// distant residents are reused for a fraction of a second.
window.VillageActors=window.VillageCamera&&(()=>{
  'use strict'
  let awake=true,lastStill=-1
  const cache=new Map()
  const wake=()=>{awake=true}
  function needed(t){
    if(trail12||lively())return true
    if(!awake&&t>=lastStill&&t-lastStill<1250&&!P.moving&&!route.length&&!keys.size&&!stick[0]&&!stick[1]&&!snap19&&factor19===zoom19&&celebrate<=0)return false
    awake=false;lastStill=t
    return true
  }
  function resident(id,d,phase,pace,t,joy){
    const hat=trailHat(id),outfit=layerSet(id)
    const frame=lively()?Math.floor(t*(pace||joy?15:pose15!==-1?10:5)):0
    const blink=lively()&&t%4.4<.14
    const key=[+lively(),d,pose15,hat,...outfit,pace,+joy,+blink,frame].join('|')
    let entry=cache.get(id)
    if(!entry){
      const sheet=document.createElement('canvas')
      sheet.width=sheet.height=512
      entry={key:null,sheet,brush:sheet.getContext('2d')}
      cache.set(id,entry)
    }
    if(entry.key!==key){
      renderBear(d%8,phase,pace,t,joy,hat,id)
      entry.brush.clearRect(0,0,512,512)
      entry.brush.drawImage(tile,0,0)
      entry.key=key
    }
    g.drawImage(entry.sheet,-64,-110,128,128)
  }
  for(let event of ['resize','focus','pageshow','blur','pointerdown','pointerup','keydown','keyup','change'])window.addEventListener(event,wake,true)
  document.addEventListener('close',wake,true)
  document.addEventListener('visibilitychange',wake)
  return {needed,wake,resident}
})()
