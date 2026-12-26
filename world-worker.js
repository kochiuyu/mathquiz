const name19='mq-world-170a'
const files19=['adventure.html','village-trail.css?v=trail170','village-trail.js?v=trail170','village-map.js?v=trail170','village-craft.js?v=trail170','village-atlas.js?v=trail170','village-atlas.css?v=trail170','village-rooms.js?v=trail170','village-rooms.css?v=trail170','village-works.js?v=trail170','village-walk.js?v=trail170','village-guide.js?v=trail170','village-coach.css?v=trail170','village-coach.js?v=trail170','village-maths.js?v=trail170','village-jobs.js?v=trail170','village-night.js?v=trail170','village-night.css?v=trail170','village-bench.js?v=trail170','village-bench.css?v=trail170','village-example.js?v=trail170','village-example.css?v=trail170','village-lamps.js?v=trail170','village-lamps.css?v=trail170','village-study.js?v=trail170','village-study.css?v=trail170','village-party.js?v=trail170','village-party.css?v=trail170','shared-progress.js?v=bear512-r1','learner-catalog.js?v=p6-statistics-r1','learner-graphics.js?v=classroom1','buddy-rewards-data.js?v=bear512-r1','buddy-rewards-store.js?v=bear512-r1','scratch-paper.css?v=lab18','scratch-paper.js?v=lab18','world.webmanifest','world192.svg','world512.svg']
// Only files on this list belong to the installed Adventure. Never store a pupil's URL.
const urls19=files19.map(x=>new URL(x,self.registration.scope).href)
const front19=urls19[0]
const tag19=new URL(urls19[1]).searchParams.get('v')
let preparing19
async function check19(repair=false){
 const cache=await caches.open(name19)
 const saved=new Set((await cache.keys()).map(r=>r.url))
 const missing=urls19.filter(u=>!saved.has(u))
 if(missing.length){
   if(!repair)return false
   await cache.addAll(missing.map(url=>new Request(url,{cache:'reload'})))
 }
 const entry=await cache.match(front19)
 return !!entry&&entry.ok&&(await entry.text()).includes('village-trail.js?v='+tag19+'"')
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
  if(saved.includes(front19)&&saved.every(u=>u.startsWith(self.registration.scope)&&localFiles.has(new URL(u).pathname)))await caches.delete(k)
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
