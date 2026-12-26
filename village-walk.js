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
    if(count===ob.length)return
    valid.fill(0);count=ob.length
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
        if(u>900&&u<1320&&!clear([xx,yy],[u,v]))continue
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
  function face(x,y){
    if(x||y)P.d=(Math.round(Math.atan2(x,y)*4/pi)+8)%8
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
      if(!safe(x,y)){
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
      P.running=speed>250;face(P.x-px,P.y-py)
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
