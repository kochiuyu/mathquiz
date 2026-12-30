/* MathQuiz • Fifteen Play Lab activities. play11 owns assessment, records,
   drafts, alternate questions, lesson links and story progress as before. */
window.VillageLab198=(()=>{
 'use strict'
 const I=window.VillagePictures198
 const {make,brush,at,wash,light,r,p,dot,line,arc,oval,text,gleam,starlet,sprig,flower,puff}=I
 const {part,group,status,setPressed,cellKeys}=VillagePlay198
 const teal='#164f55',deep='#153e46',woodInk='#6e402b',cream='#fff9db',water='#9ce1ec'
 const sum=a=>a.reduce((s,x)=>s+x,0)
 const nums=t=>(t.match(/\d+/g)||[]).map(Number)
 const repeat=(n,fn)=>{for(let j=0;j<n;j++)fn(j)}
 const when=t=>time9(t<60?t+720:t)
 const pad=(x,y,w,h,t,size=17,bg=cream,fg=deep,edge='#744e35')=>{
  r(x,y+2,w,h,7,'#18343d31')
  r(x,y,w,h,7,bg,edge,1.65)
  text(t,x+w/2,y+h/2+.4,size,fg,w-6)
 }
 // Shuffle the position AND rank of the next number, consistently on resume.
 // Choose offsets that also cover plausible step / doubling errors.
 function options(answer,n,y,boost){
  let seed=(Math.imul(n+313,2075171)+y*7237+boost*659)>>>0
  const int=length=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(length*(seed/4294967296))}
  const draw=list=>list.splice(int(list.length),1)[0]
  const jump=y>=5?answer/4:y
  // Sample how many distractors belong below the answer independently of
  // which button will hold it. Sorting by size gives no fixed shortcut.
  const steps=[...new Set([1,2,3,jump,2*jump])].filter(x=>x<answer)
  const small=steps.slice(),large=steps.slice()
  const lower=int(4),index=int(4),choices=[answer]
  for(let j=0;j<3;j++)choices.push(answer+(j<lower?-draw(small):draw(large)))
  for(let i=choices.length-1;i>1;i--){let j=1+int(i);[choices[i],choices[j]]=[choices[j],choices[i]]}
  if(index){[choices[0],choices[index]]=[choices[index],choices[0]]}
  return choices
 }
 function build(obj){
  const {i,q,field,turn,row,vis,entry,banner,initial,value,set,clear,control,locked}=obj
  const kind=q.kind
  const ready=()=>field.isConnected&&dlg.open&&!locked()
  field.classList.add('pgLab')
  field.dataset.puzzle=i;field.dataset.kind=kind
  banner.classList.add('pgPrompt')
  vis.className='pgVisual'
  obj.status.classList.add('pgReply')
  obj.status.setAttribute('aria-atomic','true')
  const actions=[],count=q.data[0]
  const view={...obj,actions}
  const statusLine=status(part(field,'pgLabRead','', 'div'))
  row.before(statusLine)
  // Supply the information drawn on the board to pupils using speech.
  // Symbols are individually countable, just as they are in the picture.
  function reportBoard(v,done,raw){
   let phrase=draw(v,done,raw)||'',spoken=''
   if(kind==='clock')spoken=T('My clock ','我的時鐘 ')+when(v)+T('. Minutes since departure ', '。出發後的分鐘數 ')+((v-count+720)%720)
   else if(kind==='cash')spoken=T('On the tray $','盤中有 $')+v
   else if(kind==='scale')spoken=T('Weights ','砝碼 ')+v+T(' g',' 克')
   else if(kind==='race')spoken=T('Distance ','距離 ')+v+' '+q.unit
   else if(kind==='fish')spoken=T('Orange blocks '+v[0]+'. Blue blocks '+v[1]+'. ','橙色 '+v[0]+' 格，藍色 '+v[1]+' 格。')
   else if(kind==='buns'&&year>=3)spoken=T('Each tray '+v+'. In all '+(v*count),'每盤 '+v+' 個。共 '+v*count+' 個')
   statusLine.classList.toggle('pgListen198',!phrase&&!!spoken)
   if(!phrase&&!spoken){statusLine.replaceChildren();return}
   const visible=(done?'✓ ':'')+phrase
   statusLine.replaceChildren(document.createTextNode(visible))
   if(spoken&&phrase)part(statusLine,'pgListen198',' '+spoken)
   else if(spoken)statusLine.append(spoken)
  }
  const take=(label,f,aria,shade)=>{
   const b=control(label,f)
   if(aria)b.ariaLabel=aria
   if(shade)b.classList.add(shade)
   actions.push(b)
   return b
  }
  const paperKey=window.VillageSheets198?.mount(obj)
  if(paperKey){
   // Keep the full title for assistive technology and when expanded.
   for(const [details,short] of [[obj.hint,T('Tip','提示')],[obj.demo,T('Example','示範')]]){
    const summary=details.querySelector('summary')
    if(!summary||summary.children.length)continue
    const long=summary.textContent
    summary.setAttribute('aria-label',long)
    summary.title=long
    summary.textContent=''
    part(summary,'pgFull198',long,'span')
    part(summary,'pgShort198',short,'span')
   }
   const label=paperKey.querySelector('span')
   if(label){
    label.classList.add('pgFull198')
    part(paperKey,'pgShort198',T('Paper','草稿紙'),'span')
   }
   obj.nav.classList.add('pgReturn198')
   obj.check.classList.add('pgCheck198')
  }
  const ticks=[]
  const step=(amount,label='',aria='',shade='')=>{
   let plus=amount>0,b=take(label||(plus?'+':'−')+Math.abs(amount),()=>set(Math.max(0,Math.min(9999,value()+amount))),aria,shade)
   if(!plus){row.prepend(b);b.dataset.pgTool='subtract';ticks.push(v=>b.disabled=v<Math.abs(amount))}
   return b
  }
  const choices=[]
  let draw
  if(entry){
   if(q.unit==='$')field.dataset.money='1'
   entry.enterKeyHint='done'
   entry.setAttribute('autocorrect','off')
   entry.spellcheck=false
   entry.dataset.numeric='1'
   for(const b of row.querySelectorAll('button'))actions.push(b)
   if(i===6&&entry.nextElementSibling&&year<3&&turn.format===2)entry.nextElementSibling.textContent=T('tickets','張')
   if(i===5&&year<4&&entry.nextElementSibling)entry.nextElementSibling.textContent=T('h','時')
   if(i===10)entry.ariaLabel=T('Next number · ','下一個數 · ')+q.label
   if(i===4&&entry.nextElementSibling)entry.nextElementSibling.textContent=T('fish','條')
   if(i===0&&entry.nextElementSibling)entry.nextElementSibling.textContent=T('apples','個')
   if(i===1&&entry.nextElementSibling)entry.nextElementSibling.textContent=T('buns','個')
   if(i===9&&entry.nextElementSibling)entry.nextElementSibling.textContent=''
   if(i===13&&entry.nextElementSibling)entry.nextElementSibling.textContent=T('steps','步')
   if(i===3&&entry.nextElementSibling)entry.nextElementSibling.textContent=/(bridge|木板|橋)/i.test(q.label)?T('planks','塊'):T('strips','段')
   if(i===8&&entry.nextElementSibling)entry.nextElementSibling.textContent=T('pink','粒')
  }else if(kind==='mirror'||kind==='map')draw=grid(view)
  else if(kind==='mix'||kind==='fish'){
   const chart=kind==='fish'
   const hues=chart?T(['Orange fish','Blue fish'],['橙魚','藍魚']):T(['Blue','Pink'],['藍','粉紅'])
   for(let j=0;j<2;j++){
    const groupBox=group(part(row,'pgDuo'),hues[j])
    const description=part(groupBox,'pgHue',hues[j],'strong')
    description.dataset.hue=chart?(j?'ocean':'tangerine'):(j?'rose':'sky')
    for(let delta of (!chart&&j===1&&year>=3?[-1,1,5]:[-1,1])){
     const b=control(delta===5?'+5':delta===1?'+':'−',()=>set(value().map((n,z)=>z===j?clamp(n+delta,0,60):n)),groupBox)
     actions.push(b)
     b.ariaLabel=hues[j]+' '+(delta<0?T('minus','減'):T('plus','加'))+' '+Math.abs(delta)+(chart?T(' block',' 格'):T(' drops',' 滴'))
     ticks.push(v=>b.disabled=delta<0?v[j]<=0:v[j]+delta>60)
    }
   }
  }else if(kind==='pattern'||kind==='eggs'){
   const ns=kind==='eggs'?[10,20,30,40]:options(q.ans,turn.n,year,turn.boost)
   // The older game sorted a different set of choices. A pupil resuming
   // one of those drafts should still see their own choice selected.
   const last=obj.draft
   if(kind==='pattern'&&Number.isInteger(last)&&last>0&&last<=9999&&!ns.includes(last))ns[ns.findIndex(n=>n!==q.ans)]=last
   ns.forEach((n,j)=>{
    const b=take(String(n),()=>set(n))
    b.dataset.value=n;choices.push(b)
    if(kind==='eggs')b.ariaLabel=T(n+' eggs',n+' 隻蛋')
    ticks.push(v=>setPressed(b,v===n))
   })
   cellKeys(choices,4)
  }else if(kind==='clock'){
   for(let a of [60,15,5,1,-1,-5,-15,-60]){
    const sign=a<0?'−':'+',v=Math.abs(a)
    const lab=sign+(v===60?T('1 h','1 時'):v+T(' min',' 分'))
    const b=take(lab,()=>set((value()+a+720)%720),lab,a<0?'pgSubtle':'')
    b.dataset.time=a
    if(a< -1)b.dataset.pgTool='time'+v
    b.style.gridColumn=String([60,15,5,1].indexOf(v)+1)
    b.style.gridRow=a>0?'1':'2'
   }
  }else if(kind==='buns'||kind==='bridge'){
   for(let n of (kind==='bridge'?[1,2]:[1,2,5]))step(n)
   step(-1,'−1','', 'pgSubtle')
  }else if(kind==='scale'){
   for(let n of [1,2,5])step(n*count,'+'+n*count+' g')
   step(-count,'−'+count+' g','', 'pgSubtle')
  }else if(kind==='cash'){
   for(let n of [1,2,5,10]){
    const b=step(n,'+$'+n,T('Add $'+n,'加 $'+n))
    b.classList.add('pgTenderBtn')
    const art=make(b)
    brush(art,42,42,()=>I.money(21,21,19.5,n))
    b.prepend(art)
   }
   step(-1,'−$1',T('Take $1 back','取回 $1'), 'pgSubtle')
  }else if(kind==='race'){
   for(let n of [1,5,10,25,50])step(n)
   step(-1,'−1','', 'pgSubtle')
  }
  if(!draw)draw=makeScene(view)
  const tools=group(part(field,'pgLabTools'),T('Change my answer','更改答案'))
  let previous,history=[],undoing=false
  const tool=(label,id,f)=>{
   const b=control(label,f,tools)
   b.dataset.pgTool=id
   return b
  }
  const undo=tool(T('↶ Undo','↶ 復原'),'undo',()=>{
   if(!history.length)return
   const last=history.pop()
   undoing=true
   try{
    if(entry){
     entry.value=last
     if(last==='')clear()
     else set(Number(last))
    }else if(last===null)clear()
    else if(JSON.stringify(last)===JSON.stringify(initial()))clear()
    else set(last)
   }finally{undoing=false}
  })
  const reset=tool(T('Clear','重設'),'clear',clear)
  if(view.rowKeys)tools.prepend(view.rowKeys.open)
  const stateOf=()=>entry?entry.value:value()
  const empty=entry?'':initial()
  const same=(a,b)=>Array.isArray(a)?JSON.stringify(a)===JSON.stringify(b):Object.is(a,b)
  function render(){
   if(!ready())return
   const raw=stateOf(),changed=previous!==undefined&&!same(raw,previous)
   if(changed&&!undoing){
    if(history.length>=160)history.shift()
    history.push(previous)
   }
   previous=raw
   const v=value()
   ticks.forEach(fn=>fn(v))
   undo.disabled=!history.length
   reset.disabled=same(raw,empty)
   reportBoard(v,false,raw)
   if(changed&&obj.status.textContent&&!locked())obj.status.textContent=''
  }
  function solved(){
   field.dataset.solved='1'
   history.length=0
   reportBoard(value(),true,stateOf())
   tools.remove()
   field.querySelector('.tip64')?.remove()
   if(!entry&&!choices.length)row.hidden=true
   for(const b of actions)if(entry||choices.length&&b.ariaPressed!=='true')b.hidden=true
   if(!entry&&!choices.length&&kind==='mirror')vis.classList.add('pgMatched')
  }
  return {render,solved}
 }
 // The two halves must stay side by side. A row of larger buttons lets a
 // pupil paint a four-by-four reflection even on a narrow phone.
 function rowKeys({size,cells,box,holder,reverse,value,control}){
  const deck=part(holder,'pgRowKeys')
  const label=T('Big keys','大按鍵')
  const open=control(label,()=>{
   deck.hidden=!deck.hidden
   sync()
  })
  open.dataset.pgTool='large'
  open.setAttribute('aria-controls','mirrorKeys198')
  const nav=part(deck,'pgRowBar')
  deck.id='mirrorKeys198';deck.hidden=true
  let row=0
  const up=control('↑',()=>select(row-1),nav)
  up.ariaLabel=T('Previous row','上一行')
  const desc=status(part(nav,'pgPaintRow','','strong'))
  const down=control('↓',()=>select(row+1),nav)
  down.ariaLabel=T('Next row','下一行')
  const pad=group(part(deck,'pgWideTiles'),T('Paint this row','填色這一行'))
  pad.style.gridTemplateColumns='repeat('+size+',minmax(0,1fr))'
  if(reverse)pad.dir='rtl'
  const keys=Array.from({length:size},(_,j)=>{
   const key=control('',()=>cells[row*size+j]?.click(),pad)
   key.dataset.bigKey=j
   return key
  })
  cellKeys(keys,size,reverse)
  for(const b of [up,down,...keys])b.dataset.pgTool='paint'
  function select(n){
   row=Math.max(0,Math.min(size-1,n))
   sync()
  }
  function sync(){
   const show=!deck.hidden
   open.setAttribute('aria-expanded',String(show))
   Array.from(box.children).forEach((tile,i)=>tile.classList.toggle('pgEmphasis',show&&Math.floor(i/(size*2))===row))
   if(!show)return
   const v=value()
   const title=T('Row '+(row+1)+' / '+size,'第 '+(row+1)+' 行，共 '+size+' 行')
   if(desc.textContent!==title)desc.textContent=title
   up.disabled=!row;down.disabled=row===size-1
   keys.forEach((key,col)=>{
    const index=row*size+col
    key.ariaLabel=cells[index].ariaLabel
    setPressed(key,!!v[index])
   })
  }
  box.addEventListener('focusin',e=>{
   const j=cells.indexOf(e.target)
   if(j>=0)select(Math.floor(j/size))
  })
  box.addEventListener('click',e=>{
   const j=cells.indexOf(e.target)
   if(j>=0)select(Math.floor(j/size))
  })
  return {open,draw(done){
   if(done){deck.hidden=true;sync();deck.remove();open.remove()}
   else sync()
  }}
 }
 function grid(view){
  const {q,vis,value,control,set}=view
  const map=q.kind==='map',size=map?5:q.data[0],reverse=!!q.reverse
  const holder=part(vis,map?'pgAtlas':'pgGlass')
  const box=group(part(holder,'tiles11'+(reverse?' reverse12':'')),map?T('Treasure map','藏寶圖'):T('Reflect across the gold line','沿金線畫對稱圖案'))
  box.style.setProperty('--side',size)
  box.style.gridTemplateColumns='repeat('+(map?size:2*size)+',1fr)'
  const cells=[]
  for(let y=0;y<size;y++){
   if(!map){
    for(let x=size-1;x>=0;x--){
     const label=part(box,'pgGlassFixed','','span')
     label.dataset.filled=Number(q.ans[y*size+x])?'1':'0'
     if(!x)label.dataset.axis='1'
     label.setAttribute('aria-hidden','true')
    }
   }
   for(let x=0;x<size;x++){
    const j=y*size+x
    const b=control('',()=>set(map?j:value().map((a,n)=>j===n?1-a:a)),box)
    b.dataset.cell=j
    if(map)b.ariaLabel=(j===20?T('Start · ','起點 · '):'')+'('+x+', '+(4-y)+')'
    else{
     const l=T('Row '+(y+1)+', '+(x+1)+' from the gold line','第 '+(y+1)+' 行，離金線 '+(x+1)+' 格')
     b.ariaLabel=l+T(q.ans[j]?' · opposite tile filled':' · opposite tile empty',q.ans[j]?' · 對面已填色':' · 對面空白')
    }
    cells.push(b)
   }
  }
  cellKeys(cells,size,reverse)
  if(!map)view.rowKeys=rowKeys({size,cells,box,holder,reverse,value,control})
  if(map){
   const xaxis=part(holder,'pgX'),yaxis=part(holder,'pgY')
   xaxis.ariaHidden=yaxis.ariaHidden='true'
   for(let n=0;n<5;n++){
    part(xaxis,'',n+'','span');part(yaxis,'',(4-n)+'','span')
   }
  }
  return (v,done)=>{
   const x=v%5,y=4-Math.floor(v/5)
   cells.forEach((b,j)=>{
    const on=map?v===j:!!v[j];setPressed(b,on)
    if(!map)return
    const along=v!=null&&((j>20&&j<=20+x)||(j%5===x&&j>=v&&j<20))
    b.classList.toggle('pgTrail',along)
    b.classList.toggle('pgStart',j===20)
    const label=j===20?'★':on?(done?'◆':'⚑'):along?(j>=20?'→':'↑'):''
    if(b.textContent!==label)b.textContent=label
   })
   view.rowKeys?.draw(done)
   if(map)return v==null?T('Start at ★','從 ★ 出發'):'( '+x+', '+y+' )    ·    → '+x+'    ↑ '+y
   return T('Tiles filled','填色格數')+'  '+sum(v)
  }
 }
 // The board only sees the givens and the pupil's current move. It never
 // stores a second score, progress record or copy of the official answer.
 function makeScene({i,q,turn,vis,entry}){
  const side=turn.format===2
  const base=side?puzzle11(i,year,turn.n,turn.boost):q
  const model={i,q,base,side,Y:year,entry,n:nums(base.label),story:q.label}
  let alt=''
  function rowSounds(label,n,group){
   const sets=[]
   for(let i=0;i<n;i+=group)sets.push(Array(Math.min(n-i,group)).fill(label).join(T(', ','、')))
   return sets.join(T('. Next group. ','。下一組。'))
  }
  if(q.kind==='fish')alt=T('Fish to count. ','請數一數。')+rowSounds(T('orange','橙魚'),q.ans[0]*q.data[0],10)+T('. Now blue. ','。現在數藍魚。')+rowSounds(T('blue','藍魚'),q.ans[1]*q.data[0],10)
  else if(q.kind==='eggs')alt=T('Nests. ','鳥巢。')+rowSounds(T('egg','蛋'),q.data[0],10)
  const sheet=make(vis,'pgTableau',alt)
  sheet.dataset.scene=i
  const stages=[orchard,buns,cash,bridge,chart,train,castle,balance,potion,race,pattern,bank,null,route,eggs]
  const h=[106,116,96,112,side?82:138,132,101,124,124,104,100,104,0,105,120][i]
  const scene=stages[i]
  let last='',caption=''
  return (v,won,raw)=>{
   // Blank, out-of-range and partially composed numbers are never drawn
   // as zero and cannot create large loops or invalid canvas geometry.
   const valid=!entry||/^\d{1,9}$/.test(raw.trim())
   const input=valid?v:null
   const hash=JSON.stringify([input,won])
   if(hash===last)return caption
   last=hash
   brush(sheet,360,h,()=>{
    caption=scene({...model,v:input,won,height:h})||''
    if(won){
     gleam(8,10,.63);gleam(354,h-11,.72)
    }
   })
   return caption
  }
 }
 function downs(height=112,sky='#a0e1fb'){
  r(0,0,360,height,0,wash(0,height,sky,'#fff4c4'))
  puff(38,height*.26,.8);puff(236,16,.75);puff(315,height*.29,.87)
  dot(110,22,15,'#fff0ae');dot(110,22,12,'#ffda57')
  oval(47,height,145,height*.57,'#86c384')
  oval(303,height,155,height*.67,'#6cb486')
  oval(181,height+11,227,height*.54,'#a6cf65')
  for(let x of [6,51,306,348])sprig(x,height-10,.62)
 }
 function wood(height){
  r(0,0,360,height,0,wash(0,height,'#ebbb7a','#d08b58'))
  for(let y=0;y<height;y+=26){
   line(0,y,360,y,'#8a4c3f67',1.4);line(0,y+2,360,y+2,'#ffefa773',1)
   for(let i=0;i<5;i++){let x=(y*11+83*i)%360
    line(x,y+9+i*2,x+26+i*2,y+9+i*2,'#723c291c',1.4)
   }
  }
 }
 function textile(height,paint='#f09f6c'){
  r(0,0,360,height,0,'#fff3ca')
  I.ctx.globalAlpha=.26
  for(let y=0;y<height;y+=24)r(0,y,360,12,0,paint)
  for(let x=0;x<360;x+=24)r(x,0,12,height,0,paint)
  I.ctx.globalAlpha=1
 }
 function sky(height){
  r(0,0,360,height,0,wash(0,height,'#213564','#4e4991','#8262a6'))
  for(let j=0;j<49;j++){
   let x=(j*97+17)%359,y=(j*159+23)%height
   if(j%11===0)gleam(x,y,.5)
   else dot(x,y,.6+j%3*.37,'#fffad4ca')
  }
 }
 function orchard({side,n,v,height,won}){
  const [a,b]=n,bar=272,start=71
  downs(height)
  I.tree(29,96,1.13,0)
  for(let [x,y] of [[17,51],[39,31],[48,59],[31,67],[23,29]])I.fruit(x,y,.33,2)
  r(60,9,293,88,13,'#fffce7ed','#93714c',1.4)
  const split=bar*b/a
  r(start,23,bar,24,5,wash(23,24,'#46b59e','#16877c'),'#19555a',1.45)
  text(String(a),start+bar/2,35,17,'#fffce3')
  r(start,59,bar,22,4,'#f8ecd3','#936d41',1.6)
  r(start,59,split,22,2,wash(60,18,'#ffb663','#fe7447'),'#9a4423',1.4)
  line(start+split,53,start+split,85,'#83562c',1.7)
  const given=String(b),mine=v===null?'?':String(v)
  const w1=Math.max(31,given.length*10+10),w2=Math.max(31,Math.min(mine.length,6)*10+12)
  if(split>=w1&&bar-split>=w2){
   text(given,start+split/2,70,16,'#532713',split-4)
   text(mine,start+split+(bar-split)/2,70,17,won?'#0a684e':deep,bar-split-4)
  }else{
   // Use two leader lines instead of overlapping text in a tiny section.
   let hintX=Math.min(start+split/2,start+bar-w1-w2-10)
   let x1=Math.max(start+w1/2,hintX)
   let x2=Math.min(start+bar-w2/2,Math.max(x1+w1/2+w2/2+9,start+split+(bar-split)/2))
   line(start+split/2,63,x1,77,'#6a362a',1.2)
   line(start+split+(bar-split)/2,64,x2,77,'#1b5958',1.2)
   pad(x1-w1/2,70,w1,23,given,15,'#fff0bd','#71391f')
   pad(x2-w2/2,70,w2,23,mine,16,'#f9ffff',deep,'#327872')
  }
  line(start+2,51,start+bar-2,51,'#d5b884',1)
  flower(9,94,.6);flower(49,95,.75,'#ff8778')
  return ''
 }
 function buns({base,Y,side,v,height}){
  const count=base.data[0],many=Y>=3,chosen=v??0
  const columns=count===2?2:count>=6?Math.ceil(count/2):count
  const rows=Math.ceil(count/columns)
  textile(height,'#e07955')
  const area=350/columns,dy=(height-6)/rows
  repeat(count,j=>{
   const n=side&&!many?base.ans/count:many?chosen:Math.floor(chosen/count)+(j<chosen%count?1:0)
   const x=5+area*(j%columns)+area/2,y=3+dy*Math.floor(j/columns)+dy/2
   const w=Math.min(152,area-7),h=Math.min(dy-6,88)
   r(x-w/2,y-h/2+2,w,h,9,'#966444')
   r(x-w/2,y-h/2,w,h,9,wash(y-h/2,h,'#e3feef','#63b3a2'),'#215e61',1.5)
   r(x-w/2+4,y-h/2+4,w-8,h-8,7,'#33877c','#ecfbd782',1)
   if(n===0){oval(x,y,12,10,'#164c5470');text(many&&v===null?'?':0,x,y+.2,14,'#ffffed');return}
   if(n>12){
    I.bun(x-w/4+2,y,.7)
    text('×'+n,x+w*.17,y,15,'#fffde3',w*.49)
    return
   }
   const per=n<=3?n:Math.ceil(n/(h>=72&&n>6?3:2))
   const high=Math.ceil(n/per),ax=(w-12)/per,ay=(h-10)/high
   let scale=Math.min(1.05,ax/31,ay/26)
   repeat(n,z=>{
    const line=Math.floor(z/per),qty=Math.min(n-line*per,per)
    I.bun(x+(z%per-(qty-1)/2)*Math.min(ax,35),y+(line-(high-1)/2)*Math.min(ay,27),scale)
   })
  })
  if(side&&!many)return ''
  if(many)return T('Each tray ','每盤 ')+(v??'?')+'   ·   '+T('Total ','合共 ')+(v==null?'?':count*chosen)
  return T('Packed  ','已裝好  ')+chosen
 }
 function cash({Y,side,story,base,v,height}){
  textile(height,'#5cc3c0')
  const vars=nums(story)
  const station=side&&Y>=3,keys=/keys?|鑰匙/i.test(story)
  const hasPrice=!side||station
  const price=vars[0],paid=Y>=3?vars[1]:null
  r(4,58,352,36,6,'#965033')
  r(4,56,352,11,4,'#e3a85c','#934a2c',1.2)
  for(let n=0;n<12;n++){
   let x=n*30
   r(x,-11,30,26,10,n%2?'#ffefb8':'#f05c41','#a2502d',.8)
  }
  if(keys||station){
   ticket(48,37,1,keys)
  }else if(!side){
   for(let [x,y] of [[22,39],[53,29],[75,46],[42,48]])I.fruit(x,y,.8,0)
   r(7,47,87,16,4,'#d78e4d',woodInk,1.7)
   line(11,54,89,54,'#fae19e',1.6)
  }else{I.money(34,37,20,2)}
  if(hasPrice){
   pad(100,23,72,31,'$'+price,19)
   text(T('Price','售價'),136,79,15,cream)
   if(paid!==null){
    pad(184,23,72,31,'$'+paid,19,'#ccf4e6')
    text(T('Paid','已付'),220,79,15,cream)
   }
  }else{
   pad(75,23,68,31,'$'+vars[0],19);text('+',155,39,22)
   pad(169,23,68,31,'$'+vars[1],19);text('=',252,39,22)
  }
  const target=paid===null?T('Pay','付款'):T('Change','找贖')
  pad(270,22,78,34,v===null?'?':'$'+v,19,'#194a4f','#fffcd0','#134346')
  text(target,309,79,15,cream)
  return ''
 }
 function bridge({base,q,story,v,height,side}){
  const [unit]=base.data
  const n=nums(base.label)[0]
  const amount=v===null?0:v*unit,scale=284/n
  const ribbon=side&&!/(bridge|木板|橋)/i.test(story)
  if(ribbon){
   wood(height)
   r(15,17,330,80,12,'#fff5db',woodInk,1.6)
   r(38,34,284,36,3,wash(34,36,'#ffb595','#f3765e','#e14c56'),'#9b3751',1.8)
   for(let t=0;t<28;t++)line(42+t*10,38,47+t*10,38,cream,1)
   for(let t=0;t<28;t++)line(42+t*10,66,47+t*10,66,cream,1)
   repeat(Math.min(v??0,n/unit),j=>line(38+(j+1)*unit*scale,31,38+(j+1)*unit*scale,74,'#5f2441',2))
   text(n+' cm',180,52,17,'#351c31')
   text('1 × '+unit+' cm',180,84,16,teal)
  }else{
   r(0,0,360,height,0,wash(0,height,'#96e3ec','#40b9c5','#1d89aa'))
   for(let j=0;j<28;j++){
    const x=40+(j*37)%283,y=(j*59)%height
    line(x-3,y,x+6,y,'#effff9a8',2)
   }
   for(let x of [0,322]){
    r(x,0,38,height,0,'#ca8d45','#784023',1.5)
    r(x===0?-3:325,0,38,height,0,'#93c859')
    sprig(x+19,30,.7);flower(x+14,92,.76)
   }
   I.fish(254,93,34,0);I.fish(66,15,28,3)
   for(let y of [39,74])line(32,y,328,y,'#715138',3)
   const size=unit*scale
   repeat(Math.min(v??0,base.ans),j=>{
    const x=38+size*j
    r(x+.6,32,size-1.2,49,3,wash(32,49,'#fed679','#d89145'),'#783f2f',1.55)
    for(let y of [38,74])dot(x+size/2,y,1.7,'#77472e')
    line(x+size*.25,42,x+size*.25,69,'#ffc16a',1)
   })
   for(let x of [32,328])for(let y of [38,74]){
    dot(x,y,5.4,'#f7da89',woodInk,1.8)
    dot(x-1,y-1,2,'#e7ae50')
   }
   line(38,18,322,18,deep,1.4);for(let x of [38,322])line(x,13,x,23,deep,1.7)
   pad(143,5,74,22,n+' m',16,'#fffbe8')
   if(amount>n)pad(123,85,114,22,'+'+(amount-n)+' m',15,'#ffe2cf','#9c3428')
   else text((v??'?')+' × '+unit+' m',180,96,16,'white',132)
  }
  const units=ribbon?' cm':' m'
  return v===null?'':T('Placed ','已放好 ')+v+'  ·  '+amount+units+(amount>n?T('  ·  Too long','  ·  太長'):'')
 }
 function fishCloud(x,y,n,shade,w,h,per=10){
  let rows=Math.max(1,Math.ceil(n/per))
  const sw=Math.min(w/per-2,33,h/rows*1.72)
  repeat(n,j=>{
   const k=j%per
   const offset=per===10&&k>=5?4:0
   I.fish(x+k*(sw+2)+offset,y+(Math.floor(j/per)+.5)*h/rows,sw,shade)
  })
 }
 function chart({base,v,side,height}){
  const [per]=base.data,[a,b]=base.ans
  r(0,0,360,height,0,wash(0,height,'#d5fbfa','#91dbe4'))
  if(side){
   fishCloud(10,5,a,0,280,70,Math.min(8,a))
   pad(288,24,66,34,'× '+per,21)
   return ''
  }
  const colors=[['#dd682b','#8e391d'],['#1a779e','#194869']]
  for(let j=0;j<2;j++){
   const y=4+j*67,n=[a,b][j]*per,chosen=v[j]
   const [primary,outline]=colors[j]
   r(4,y,352,62,9,'#f4fffacf','#4b8d90',1)
   const tankWidth=202
   line(tankWidth+5,y+4,tankWidth+5,y+57,'#76acac',1.2)
   fishCloud(10,y+2,n,j,185,56,Math.max(a,b)*per<6?5:10)
   const label=j?T('Blue','藍魚'):T('Orange','橙魚')
   text(label,244,y+15,15,outline,62);text('× '+chosen,313,y+15,17,outline,60)
   const blocks=Math.max(15,v[0],v[1])
   repeat(blocks,k=>{
    let width=131/blocks
    r(215+k*width,y+29,width-.65,22,1.1,k<chosen?primary:'#cde4db',null)
    if(blocks<=30&&k%5===4)line(215+(k+1)*width-.3,y+28,215+(k+1)*width-.3,y+53,outline,1.1)
   })
  }
  return '1 '+T('block','格')+' = '+per+T(' fish',' 條魚')
 }
 function train({base,Y,v,side,height}){
  downs(height,'#85dbf3')
  const departure=base.data[0],arrival=base.ans,am=Y>=4
  const t=side?arrival:v
  const elapsed=(t-departure+720)%720
  I.tree(332,108,.78,4)
  I.tree(226,114,.72,0)
  r(120,118,246,9,2,'#9c704d',woodInk,1)
  for(let j=124;j<360;j+=16)line(j,119,j+2,128,'#694836',4.2)
  line(118,118,360,118,deep,2)
  I.train(180,96,.78)
  I.clock(69,65,61,t,true)
  const label=T(side?am?'Departure':'Journey':'Start',side?am?'開出':'車程':'出發')
  const left=side&&!am?elapsed+T(' min',' 分'):when(departure)
  const right=T(side?'Arrive':'My clock',side?'到站':'我的時鐘')
  r(140,9,208,60,10,'#fff7db','#744426',1.5)
  text(label,190,22,14,woodInk,92);text(right,293,22,14,woodInk,92)
  line(243,15,243,60,'#d1a878',1.2)
  pad(146,32,88,30,left,19,'#fffef3',deep,'#997549')
  pad(250,32,92,30,when(t),22,'#173552','#fff9aa','#173c43')
  const number=side?v===null?'?':v:'+'+elapsed
  const mins=side&&Y<4?T(' h',' 時'):T(' min',' 分')
  pad(236,81,102,31,number+mins,17)
  return ''
 }
 function ticket(x,y,s,key=false,blue=false){
  at(x,y,s,()=>{
   const edge=blue?'#24588a':'#8e452f',bright=blue?'#b5f6fb':'#ffdf81',low=blue?'#49aecf':'#ef9848'
   if(key){
    p('M-9 -4 H20 V8 H13 V4 H9 V9 H2 V4 H-9Z',wash(-6,18,bright,low),edge,2)
    dot(-13,0,10,bright,edge,2)
    dot(-13,0,4,low,edge,1.6)
    line(-5,-2,17,-2,'#fffaea',1.25)
   }else{
    p('M-21 -13 H21 V-6 Q13 0 21 6 V13 H-21 V6 Q-13 0 -21 -6Z',wash(-12,24,bright,low),edge,2)
    for(let k=-9;k<=9;k+=6)line(8,k,8,k+3,edge,1)
    starlet(-4,0,.45)
   }
  },-.15)
 }
 function castle({base,Y,side,height,n,v,won}){
  sky(height)
  const many=Y>=3
  const stone='#a292ce'
  for(let x of [266,335]){
   r(x-19,32,38,73,3,stone,'#4e416c')
   p('M'+(x-25)+' 34l25 -31l25 31Z','#f66e5d','#492f63',1.5)
   dot(x,5,3.5,'#ffd35e')
   r(x-5,46,10,20,4,'#ffda6c','#46385b')
   line(x-4,48,x-4,64,'#fff6a4',1.6)
  }
  r(273,39,58,62,5,'#cfb8de','#493b6b',1.6)
  for(let j=0;j<4;j++)r(273+j*16,33,10,12,1,'#c8b5dd','#493b6b')
  r(282,51,40,56,25,'#352e53','#88667b',3)
  if(won){
   r(284,54,36,56,21,wash(56,34,'#ffcf42','#ffeac3'))
   gleam(303,67,1.1);gleam(312,84,.58)
  }else I.lock(302,80,.69,false)
  if(many){
   ticket(39,32,1.02,!side)
   text('× '+n[0],94,32,21,cream,55)
   pad(127,16,93,31,'$'+n[1],19)
   text(T('Paid','已付'),53,75,16,cream)
   pad(86,58,98,32,'$'+n[n.length-1],17)
   if(Y===6)pad(188,58,52,32,'−20%',16,'#fae262','#5a3532')
  }else{
   const [a,b,used]=n
   r(6,7,232,86,12,'#fffadc')
   for(let [j,num] of [a,b].entries()){
    const k=Math.min(1.02,173/(num*48))
    repeat(num,t=>ticket(15+(t+.5)*48*k,j?68:31,k,!side,j))
    text('× '+num,207,j?68:30,17,j?'#175d74':'#7b3021')
   }
  }
  return ''
 }
 function balance({base,v,height,side}){
  const [unit,total]=base.data
  const tilt=v===null?0:Math.sign(v-unit*total)*13
  const left=75-tilt,right=75+tilt
  r(0,0,360,height,0,wash(0,height,'#d7f5ed','#ffebbb'))
  for(let j=0;j<6;j++)puff(28+63*j,18+j%2,.47)
  const middle=180
  r(0,105,360,24,0,'#d48f52')
  line(0,108,360,108,'#ffe386',2.4)
  oval(181,112,62,6,'#734a3243')
  p('M150 108L179 29L210 108Z',wash(32,80,'#fbd35f','#b66c31'),woodInk,2)
  r(145,102,70,10,4,'#95502c',woodInk,1.6)
  line(77,left-34,283,right-34,'#75472d',8)
  line(77,left-36,283,right-36,'#f4ba51',3)
  dot(180,41,12,'#ffd462',woodInk,2)
  dot(180,41,5,'#29a897','#125867',2)
  text(v===null?'?':tilt===0?'=':tilt>0?'<':'>',180,87,23,'#593418')
  const span=(x,y)=>{
   for(let d of [-1,1])line(x,y-35,x+59*d,y,'#8b5a38',1.8)
   dot(x,y-35,4.4,'#ffe584',woodInk)
   at(x,y,1,()=>p('M-65 -2 Q-56 16 -27 12 L27 12 Q56 16 65 -2Z',wash(-2,15,'#58c0a5','#17686b'),'#154b53',1.7))
   r(x-67,y-5,134,6,3,'#a4e4bb','#155761',1.5)
  }
  const bag=(x,y,s)=>{
   if(!side){I.fruit(x,y,s,2);return}
   at(x,y,s,()=>{
    p('M-15 12 Q-22 1 -7 -10 L-12 -20 Q0 -13 12 -20 L7 -10 Q22 1 15 12Q6 17 -15 12Z','#f9c45d','#79502b',1.6)
    line(-9,-10,9,-10,'#923c24',3.5)
   })
  }
  span(77,left);span(283,right)
  const s=total>4?.61:.81
  if(total>4)repeat(total-4,n=>bag(77+(n-(total-5)/2)*23,left-31,s))
  repeat(Math.min(4,total),n=>bag(77+(n-(Math.min(4,total)-1)/2)*34*s,left-6-13*s,s))
  if(v>0){
   arc(283,right-24,11,Math.PI,Math.PI*2,teal,4)
   r(245,right-28,76,24,5,wash(right-28,24,'#496a79','#26394d'),'#143949',1.7)
   text(v+' g',283,right-16,15,'#fff9cf',69)
  }else if(v===null)text('?',283,right-16,23,teal)
  pad(10,96,130,24,total+' × '+unit+' g',16)
  pad(223,96,125,24,(v??'?')+' g',16,'#eefcf9')
  return ''
 }
 function potion({base,side,Y,v,height}){
  const ratio=Y>=3?Y:1
  if(side){
   textile(height,'#76b8b4')
   const count=base.ans[0]
   const bead=(x,y,s,red)=>{
    const dark=red?'#963b65':'#254775',tint=red?'#eb5f94':'#2478cd'
    dot(x,y,s,light(x-s*.44,y-s*.3,s*1.6,'#fff9f6',tint,dark),dark,1.5)
    dot(x,y,s*.22,'#fffceb',dark,1)
   }
   for(let [k,n] of [count,ratio].entries()){
    let y=k?84:33
    r(11,y-23,338,46,18,'#fffaf0cc','#669391')
    line(27,y,331,y,woodInk,2.1)
    if(k===1)bead(62,y,16,false)
    if(k===1){pad(94,y-14,33,27,'→',18)}
    repeat(n,j=>{
     let x=k?228+(j-(n-1)/2)*32:180+(j-(n-1)/2)*34
     bead(x,y,k?14:15,k)
    })
   }
   return ''
  }
  sky(height)
  const a=v[0],b=v[1],all=a+b
  // Give both vials the same fixed scale. Only expand on overflow.
  const max=Math.max(10,Math.ceil(Math.max(a,b,...base.ans)*.1)*10)
  const shades=[['#47deff','#256cec'],['#ffb3c2','#ed4675']]
  r(0,112,360,14,0,'#9f6178')
  const jar=(x,n,j)=>{
   let [top,bot]=shades[j],rise=72*n/max,y=105-rise
   r(x-29,20,58,89,14,'#b2fafa2b','#d0f4ff',2)
   if(rise>0)r(x-25,y,50,rise,Math.min(10,rise/3),wash(y,rise,top,bot))
   if(n>0)oval(x,y+1.5,24,2.9,top)
   line(x-21,29,x-21,88,'#fff8',2.7)
   for(let k=0;k<=10;k++)line(x+29-(k%5?5:11),105-k*7.2,x+29,105-k*7.2,'#fffcec',1.4)
   r(x-33,12,66,14,6,'#dffaff','#b8ddfc',2)
   r(x-27,17,54,5,3,top)
   pad(x-21,53,42,30,n,19,j?'#ffdfea':'#dbfcff',j?'#713249':'#154377')
  }
  jar(52,a,0);jar(308,b,1)
  for(const x of [105,255]){
   text(max,x,33,15,'#fffce5',36)
   text(max/2,x,69,14,'#e2faff',33)
   text(0,x,104,14,'#e2faff',33)
  }
  const bottle='M163 29V54 C163 66 131 66 131 91 Q131 113 155 113 H205 Q229 113 229 91 C229 66 197 66 197 54 V29Z'
  p(bottle,'#c6e4ff54','#e3f7ff',2.5)
  if(all){
   const h=Math.min(60,Math.sqrt(all)*7),blues=h*a/all
   I.ctx.save();I.ctx.clip(new Path2D(bottle))
   r(130,113-h,100,h,0,wash(113-h,h,'#ffabc4','#e14f7d'))
   if(a)r(130,113-blues,100,blues,0,wash(113-blues,blues,'#40ceff','#366aef'))
   for(let j=0;j<8;j++)dot(140+(j*29)%82,111-(13*j%h),1+j%3,'#ffffff8a')
   I.ctx.restore()
  }
  r(157,26,46,10,4,'#d5f8ff',teal,1.7)
  for(let [x,y] of [[143,83],[144,76],[169,46]])dot(x,y,2.6,'#ffffffca')
  pad(128,1,104,21,'1   :   '+ratio,15,'#fffad9')
  return T('Blue '+a+'   ·   Pink '+b,'藍色 '+a+' 滴   ·   粉紅色 '+b+' 滴')
 }
 function rocket(x,y,scale){
  at(x,y,scale,()=>{
   p('M-20 -5Q-35 -5 -40 0Q-33 5 -20 5Z','#ffac34','#a55e31')
   p('M-18 -6L-25 -21Q-10 -22 0 -9V9Q-10 22 -25 21L-18 6Z','#fa6d58','#732f3a',1.6)
   p('M-21 -8Q3 -16 25 0Q3 16 -21 8Z',wash(-10,20,'#fffff8','#d2dfee','#92b0ce'),'#244569',1.6)
   p('M12 -7Q19 -6 25 0Q19 6 12 7Z','#ef6340','#843432',1.1)
   dot(-3,0,6.5,'#49c9df','#28537d',2);dot(-5,-2,2.1,'white')
  })
 }
 function race({Y,story,base,v,height,side,q}){
  const air=Y>=5||/fly|飛行/i.test(story),pace=base.data[0],laps=base.ans/pace
  if(air)sky(height);else downs(height)
  if(!air){
   r(0,43,360,56,0,'#f7f1cb')
   r(0,46,360,50,0,'#454556')
   for(let i=0;i<16;i++)line(i*23+4,71,i*23+14,71,'#fff497',2.8)
  }
  const start=air?42:28,end=296,interval=(end-start)/laps
  line(start,46,end,46,air?'#89d6ff':'#457783',2)
  repeat(laps+1,j=>{
   const x=start+j*interval
   dot(x,46,3,air?'#a7e9fe':cream,teal,1.3)
   if(j>0)text(j,x-interval/2,37,12,air?'#e0f5ff':deep,interval-2)
  })
  I.flag(end,74,1.5)
  const amount=v??0,x=start+Math.min(1.13,amount/base.ans)*(end-start)
  if(air)rocket(x,67,.94)
  else I.raceCar(x,69,.97)
  const hinted=side?pace+' × '+laps:pace+(Y<5?' m':' km/h')
  pad(10,4,113,24,hinted,16)
  if(!side)pad(131,4,104,24,laps+T(Y>=5?' h': ' laps',Y>=5?' 小時':' 圈'),16)
  let dist=v===null?'?':String(v)+(side?'':' '+q.unit)
  pad(246,4,106,25,dist,17,'#133955','#fffcbb','#173850')
  if(v>base.ans)return T('Past the flag. Go back a little.','越過終點了，退回一點。')
  return ''
 }
 function pattern({n,v,height,won}){
  r(0,0,360,height,0,wash(0,height,'#3e587b','#203249'))
  for(let j=0;j<3;j++)for(let x=-14;x<360;x+=53)r(x+(j%2)*25,21*j,51,19,3,'#7392ab36')
  r(-5,62,370,34,14,'#25344d','#9ab4bd',2)
  for(let i=0;i<12;i++){
   const x=i*31+10
   dot(x,79,12,'#53687c','#111e35',1.5);dot(x,79,7,'#182a3c','#9eabbf',1.5)
   const spin=(n[i%4]+(v??0))%10/5
   line(x-4*Math.cos(spin),79-4*Math.sin(spin),x+4*Math.cos(spin),79+4*Math.sin(spin),'#9fbfb9',2)
  }
  for(let k=0;k<5;k++){
   const x=k*70+40,current=k===4,ready=current&&won
   const paper=current?(ready?'#93e6cc':'#fff5e3'):'#ffe49e'
   const edge=current?'#158478':'#8d4029'
   r(x-28,13,56,48,9,wash(14,44,paper,current?'#d4f6f0':'#e49c55'),edge,1.7)
   r(x-23,15,46,37,5,paper,edge,.95)
   for(let xx of [x-22,x+22])dot(xx,56,1.2,edge)
   text(current?v??'?':n[k],x,34,22,current?teal:'#733229',42)
   if(k<4)text('›',x+35,36,20,'#f8efb2')
  }
  return ''
 }
 function bank({n,v,height}){
  const [start,save,spend]=n
  wood(height)
  r(6,6,348,90,13,'#477870','#123a4e',2)
  r(12,12,336,78,9,'#fffae7','#cf9557',1.7)
  const flow=[[T('Start','原有'),'$'+start,deep],[T('Save','存入'),'+$'+save,'#086657'],[T('Spend','支出'),'−$'+spend,'#96392c']]
  flow.forEach(([name,num,col],j)=>{
   const x=51+78*j
   text(name,x,29,15,col,68)
   text(num,x,53,18,col,73)
   if(j<2)line(x+39,18,x+39,69,'#b48653',1)
   for(let k=0;k<6;k++)line(x-32+11*k,73,x-28+11*k,73,'#c2a373',1.6)
  })
  r(248,14,97,74,8,wash(14,74,'#225d62','#183d50'))
  text(T('Balance','結餘'),296,39,15,'#bcf3d3',89)
  text(v===null?'?':'$'+v,296,63,19,'#fff7ba',87)
  return ''
 }
 function route({q,v,height}){
  downs(height)
  const [x,y]=nums(q.label)
  const size=Math.min(61,194/x,69/y)
  const X=176-(x*size)/2,Y=86
  for(let j=0;j<=x;j++){
   const u=X+j*size
   if(j>0)line(u-size,Y,u,Y,woodInk,7)
   dot(u,Y,4,'#ffc969',woodInk,1.4)
  }
  for(let j=0;j<y;j++){
   let xx=X+x*size
   line(xx,Y-size*j,xx,Y-size*(j+1),woodInk,7)
   dot(xx,Y-size*(j+1),4,'#ffc969',woodInk,1.4)
  }
  I.treasure(X+x*size,Y-y*size,.78,false)
  pad(X+x*size/2-23,Y-34,46,23,'→ '+x,16)
  pad(X+x*size+22,Y-y*size/2-9,46,22,'↑ '+y,16)
  I.tree(33,90,.86,0)
  starlet(X,Y,1.02)
  return ''
 }
 function eggs({base,v,side,height,won}){
  const n=base.data[0]
  downs(height)
  for(let i=0;i<18;i++)sprig(i*22-4,height-3,.65)
  for(let k=0;k<4;k++){
   const m=Math.min(10,Math.max(0,n-k*10)),x=k*86+51
   const y=side?55:59
   if(!m){
    for(let j=0;j<3;j++)flower(x-17+17*j,70+12*Math.cos(k*j),.67,j%2?'#fb8085':'#fffceb')
    continue
   }
   oval(x,y+30,40,10,'#35684375')
   oval(x,y+4,42,33,wash(y-25,60,'#ffe194','#c58049'),woodInk,1.6)
   oval(x,y,39,28,'#835536','#ffc870',2.5)
   for(let j=0;j<6;j++){
    const xx=x+(j-2.5)*11
    line(xx-7,y+19+(j%2)*6,xx+6,y+27+(j%2)*6,'#ffe999',1.8)
    line(xx-4,y+28,xx+9,y+19,'#cf7437',1.7)
   }
   repeat(m,t=>I.egg(x+(t%5-2)*14.5,y-15+20*Math.floor(t/5),.81,k%3,(t%3-1)*.19))
   if(won&&m===10)pad(x-15,88,30,22,'10',16)
  }
  if(side){
   pad(116,2,128,23,n+'  ≈  '+(v??'?'),16)
  }
  return ''
 }
 return Object.freeze({build,options})
})()
