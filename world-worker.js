const name19='mq-world-198a'
const files19=["adventure.html","village-phoenix-maths.js?v=trail198","village-phoenix.js?v=trail198","village-phoenix.css?v=trail198","village-my-home.js?v=trail198","village-my-home.css?v=trail198","village-sunroom.js?v=trail198","village-moonroom.js?v=trail198","village-seaside.js?v=trail198","village-beacon.js?v=trail198","village-snow.js?v=trail198","village-aurora.js?v=trail198","village-paintings.js?v=trail198","village-falls.js?v=trail198","village-kitchen.js?v=trail198","village-postone.js?v=trail198","village-posttwo.js?v=trail198","village-postthree.js?v=trail198","village-myth-art.js?v=trail198","village-depth.js?v=trail198","village-myth-maths.js?v=trail198","village-myth.js?v=trail198","village-home.js?v=trail198","village-home.css?v=trail198","village-trail.css?v=trail198","village-trail.js?v=trail198","village-map.js?v=trail198","village-craft.js?v=trail198","village-atlas.js?v=trail198","village-atlas.css?v=trail198","village-rooms.js?v=trail198","village-rooms.css?v=trail198","village-works.js?v=trail198","village-walk.js?v=trail198","village-guide.js?v=trail198","village-coach.css?v=trail198","village-coach.js?v=trail198","village-maths.js?v=trail198","village-jobs.js?v=trail198","village-night.js?v=trail198","village-night.css?v=trail198","village-bench.js?v=trail198","village-bench.css?v=trail198","village-example.js?v=trail198","village-example.css?v=trail198","village-lamps.js?v=trail198","village-lamps.css?v=trail198","village-study.js?v=trail198","village-study.css?v=trail198","village-party.js?v=trail198","village-party.css?v=trail198","shared-progress.js?v=bear512-r1","badges-data.js?v=badge-colour-r1","badges-store.js?v=bear512-r1","learner-catalog.js?v=p6-statistics-r1","learner-graphics.js?v=classroom1","buddy-rewards-data.js?v=bear512-r1","buddy-rewards-store.js?v=bear512-r1","scratch-paper.css?v=trail198","village-paper.js?v=trail198","world.webmanifest","world192.svg","world512.svg","village-table-art.js?v=trail198","village-table-maths.js?v=trail198","village-table.js?v=trail198","village-table.css?v=trail198","village-pictures.js?v=trail198","village-games.js?v=trail198","village-sheets.js?v=trail198","village-play-lab.js?v=trail198","village-trails.js?v=trail198","village-field-trips.js?v=trail198","village-gatherings.js?v=trail198","village-errands.js?v=trail198","village-play.css?v=trail198"]
// Only files on this list belong to the installed Adventure. Never store a pupil's URL.
const urls19=files19.map(x=>new URL(x,self.registration.scope).href)
const front19=urls19[0]
const tag19=new URL(urls19[1]).searchParams.get('v')
let preparing19
// Verify complete, same-edition game files before replacing a working copy.
// The catalogue and other tools shared with lessons are independently released.
const filesSHA19=["V6NdQCI2GyDHprJqbGnX14h1llbbDhXTfL8sihNNU98=","HK0vzy58gwqEzVAjDRr9tiS8VphH6X49pZhTxXaVDPg=","Fcb2txvzML03o6atdjKpQelHmQGUqzxuUhAta/fz2xM=","GOLruWUSYvfHChZGb32rrQbvKN6DOn0EYcVq6m2PUAI=","TngUffeXI2PHaB01Ct+w32vaak6++uYyFm3XoP0PstY=","opMslVo/t/mFLL0rX6ZUOhbxDuvLf7k8jAtrxRbymAI=","0aPQgeUuAxU4CZTZVz6Km6SS6oYItq/U511rnaKrLRQ=","lhnm3A+TpsH0YTM1OOrE1Yr/0vC93oIDYsHEY2jz3kA=","TmmcW9dxsRjqcjWXdfSzCpwMJYD0Sfjt1LMBnHWBt6k=","oUwHgBAp7j/amJXV+oMIjGIQa7e94SbyYyB8iaFRg4I=","PT1lmF/8os0Tz1nwZbXk6d9eZA5gW78s6j+xrafQYEM=","IhFAqAQGJJICMYJ0+2/fSOJXB4V7sW/FcmNWYFfX+tc=","cythsS8OiCcJ5m/KWD/uRFYRPelbaJy/pXwYO8A0hkU=","UnA4DKbljxDiAH+zEguac1aoi6uE2BDflC4WCd/onRo=","rDC/kxHtcW6PFTSEnY8FafYnqPBhTpXq+XMtZyZAjMw=","p1dQKJx8qR7bgnM4sCsMCo1g4YMOmHt73VS0UTZpBNQ=","eVD/ORJbBodrKElhGObxYm6euTg12mFEFvK81dZXcDg=","CMEpNcs6NMEuLILCVx7+tL4CbjFZLMqxQkS/g0YL4oI=","mjehxKbZEgP59Xtxn5RjhihUhm+hQFH1cC/RpYUIWmw=","WVHSp2oW6gkJJsP/mqdJmSs6dknNmbhcqzIVPtUWfrA=","kym7ADkvBLy/k3gIdInEysAq7AO8l+BGlznhfcyklW4=","AsO+Z+iJusknkHLYyuvKqRBBgbFsBJntWJWBLVAkIY0=","kmQVx0uJAHmHkF4s7PiRLEnwNlrBK5Vvs+yNeSNUGuE=","C8+LWskWmRs6kOVU9Hpl58XD51hnvkOF2fA0QLKNGYU=","fLbNDcfWZL7pn3YcDp/Ib5R1wAXo2fL6lDwxQZQaTDk=","TFdlW4OjghQQs6GroLAuC2tBw/RWqHFZaQybiLa6jhs=","57JlTlE0iNX42ADIH6Af8b+T0aEM/GX+BzKQ386vOlQ=","L/H2gx1yRQvmpZyGUW50v3ZdAg7mXgspVRz+xom6QCk=","ZCxdG+Q+7P00pGEqqI4KGBFUZxlFiHaRGWbv2G4cvhU=","JC1suG6bp5JAAnCnlHJ1nbGa0VekhBocmzNLgN+g+Bo=","Ua/8W+sQKpISNSSgEFLkX+pZ92+BAb9PjGXpLBpOfgU=","h6cY3QM/n62bhjuKK6wejoOU0idQYA289WLgp4bCp3c=","iWGFyF0Ej5QMVixWqxdkn0UX/3+vfP836hlb9pRGpok=","Lg3Gwcv5n0kQPPr5hczfe2DMSt1ihp83cyBiLTAXgao=","27HqE36vr2568Bgw0LJInaVRQT/JIbj/ftX8mh9Y490=","1Xo03cUS35+M0SMC7LXakSEaVM/HOH8W5610+sdgkg4=","xe45WmvJuVkCbEsUPEjjRmSlJ8KhIkVJkOINopX9mdM=","rYI5pwnlrhHJIfP64RamiQDHLHnE74eHwuyiuTs7rtA=","UMOAsxqnOv9mVAMZZHsAGU9ERqcU+De4Qmvilvqkbnc=","WfT7HrSg3glpjLcEuKjEfD//DKMAh1712XVxRZgIKP4=","+Soak7cH98NjS3nNg/y29CtzHW049SFKZqiCvolocKg=","9zRzibOyLLe6M1I+Wi3q89XKx1QHIKSs8wwcFlg8AMY=","nkeoLyaygPC4/bGrNXn7E8dSfmuxbiWVAz/FEkKJX5c=","Lhn0/pRLenEV+0MLjE39g3k6YiD1784PQcb24IIqSxw=","3eoNCT3H2p92wD0rjrErvbm5xXsDv39jph3DGd62qyQ=","1J6eGhmJWr4VvP0olQmm81z/0rnlqQIMuwSp04lfZTc=","dFFIKeIrY0PhAGDc0Uv1IMLiCvaDgj/544iaoiJOPy0=","Z1+Q+e/DQ8wwhDtgodf9e+1dTYsykvqtEqEqG6q87nQ=","kw+Kjw1NSqp0HoQ4XVUyH+PTdYLQ9xpL/5pK2XI1hhw=","hJcVhQcwCoR1a8XWZ0YTBhQFJ0sKPaAASOGbpS/uZSM=","Dm6PqpBgsRKlAQ4yKDrn9Aqjk0nY11EmrtX8OWM+i0Q=",null,null,null,null,null,null,null,"vA8e8X6KWIbXcwEFNczSYlCq5QnEUNee1X5xjklDl5I=","QJeT6yLGX7EClv2a8fNrhq9sLog+pYipEJSTzxATVO0=",null,null,null,"swJe1Zch1nzYruI6q7bII6/D2xOL+iggiYkn9HRIRtw=","5i6kSwdf0e1Rnd5sf0JYT8OzDtAOl9YLPeFqdf8wCUY=","/E7s5rBN7zkE9khB9YEUoojrYg4O2pzqMlWzbWYf0Eo=","DSElrlcC7kIN3geYbFKYfJ97YK4m2YfsaklASPV7U50=","qGOWJW9m6i9ijztNyPpLwVaUXAbbcSHxC9pCsZjdvoc=","QxsAZN8IBEKYVGUACybp9bLY/GA/wvjJzVbm+MNEliU=","UEf1+fK8hse0rSRL4gvTq6ABiAXlWr23zHNl9/7rH68=","KC2Sw/k+EpykbzUgemFT0x1Oh6eXf7Q5x1Kke2+gbBg=","aUcc1haqrNSnTFfIC2fUvYN1OUVyZL/aFbBXt8aj/nw=","jA9KHxBwC4NlD8UgATEirlWaykGFYUgjpXfCvJ5EKBs=","yP7N4DZirigkU389GiyI2exKQv3gkXjsn5tSTqe6tHw=","UoU0G4xwNt+ut3SIoCXmsn5zJD84QYTLULOqktdFppc=","qLZ4Qj1oPCnu0nlopzHKp8nKlRkxBMAzqsi1goYuEeI="]
async function matches19(response,index){
 if(!response?.ok)return false
 const expected=filesSHA19[index]
 if(!expected)return true
 const bytes=await response.arrayBuffer()
 const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))
 return btoa(String.fromCharCode(...hash))===expected
}
async function check19(repair=false){
 const cache=await caches.open(name19)
 const saved=new Set((await cache.keys()).map(r=>r.url))
 const needed=[]
 for(let pos=0;pos<urls19.length;pos+=6){
  const group=urls19.slice(pos,pos+6)
  await Promise.all(group.map(async(url,n)=>{
   if(!saved.has(url)||filesSHA19[n+pos]&&!await matches19(await cache.match(url),n+pos))needed.push(n+pos)
  }))
  if(needed.length&&!repair)return false
 }
 if(needed.length){
  // addAll commits the batch together. A file from an older rollout fails the
  // browser's integrity check, so it cannot replace a previously good response.
  const requests=needed.map(index=>new Request(urls19[index],{
   cache:'reload',integrity:filesSHA19[index]?'sha256-'+filesSHA19[index]:''
  }))
  await cache.addAll(requests)
 }
 const entry=await cache.match(front19)
 if(!entry?.ok)return false
 const html=await entry.text()
 return ['village-trail.js','village-my-home.js','village-phoenix-maths.js','village-phoenix.js','village-phoenix.css','village-paper.js','village-table-art.js','village-table-maths.js','village-table.js','village-table.css','village-pictures.js','village-games.js','village-sheets.js','village-play-lab.js','village-trails.js','village-field-trips.js','village-gatherings.js','village-errands.js','village-play.css'].every(file=>html.includes(file+'?v='+tag19+'"'))&&html.includes(name19)
}
function prepare19(){
 if(!preparing19){
  preparing19=check19(true).then(ok=>{
    if(!ok)throw new Error('Adventure and its pictures must be from the same edition.')
    return true
  }).finally(()=>{preparing19=null})
 }
 return preparing19
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 try{await prepare19()}catch(e){await caches.delete(name19);throw e}
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 // People sometimes skip updates. Only retire older offline copies of this game's files.
 const version=Number(name19.slice(9,-1))
 for(const k of await caches.keys()){
  const m=/^mq-world-(\d{3})a$/.exec(k)
  if(!m||+m[1]<143||+m[1]>=version)continue
  const prior=await caches.open(k)
  const saved=(await prior.keys()).map(r=>r.url)
  const localFiles=new Set(urls19.map(u=>new URL(u).pathname))
  if(saved.includes(front19)&&saved.every(u=>u.startsWith(self.registration.scope)&&(localFiles.has(new URL(u).pathname)||u===new URL('scratch-paper.js?v=lab18',self.registration.scope).href)))await caches.delete(k)
 }
})()))
self.addEventListener('message',e=>{
 if(!e.ports[0]||e.data?.version!==name19||!['check','repair'].includes(e.data.action))return
 const answer=ok=>e.ports[0].postMessage({ready:ok===true})
 e.waitUntil((e.data.action==='repair'?prepare19():check19()).then(answer,()=>answer(false)))
})
async function serve19(req,key){
 const stored=await caches.match(key,{cacheName:name19}).catch(()=>null)
 // Village pictures and scripts use an exact version. The game screen checks for updates.
 if(stored&&(key!==front19&&new URL(key).searchParams.get('v')===tag19||self.navigator.onLine===false))return stored
 const latest=fetch(req)
 if(!stored)return latest
 let timer
 try{
   const reply=await Promise.race([latest,new Promise(resolve=>{timer=setTimeout(()=>resolve(null),3300)})])
   return reply&&(reply.ok||reply.status<500)?reply:stored
 }catch{return stored}
 finally{clearTimeout(timer)}
}
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET')return
 const url=new URL(req.url);url.search=''
 const key=url.href===front19?front19:req.url
 if(urls19.includes(key))event.respondWith(serve19(req,key))
})
