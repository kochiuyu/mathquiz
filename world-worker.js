const name19='mq-world-161a'
const files19=['adventure.html','village-trail.css?v=trail161','village-trail.js?v=trail161','village-map.js?v=trail161','village-craft.js?v=trail161','village-atlas.js?v=trail161','village-atlas.css?v=trail161','village-rooms.js?v=trail161','village-rooms.css?v=trail161','village-works.js?v=trail161','village-walk.js?v=trail161','village-guide.js?v=trail161','village-coach.css?v=trail161','village-coach.js?v=trail161','village-maths.js?v=trail161','village-jobs.js?v=trail161','village-night.js?v=trail161','village-night.css?v=trail161','village-bench.js?v=trail161','village-bench.css?v=trail161','village-example.js?v=trail161','village-example.css?v=trail161','village-lamps.js?v=trail161','village-lamps.css?v=trail161','shared-progress.js?v=bear512-r1','learner-catalog.js?v=p6-statistics-r1','learner-graphics.js?v=classroom1','buddy-rewards-data.js?v=bear512-r1','buddy-rewards-store.js?v=bear512-r1','scratch-paper.css?v=lab18','scratch-paper.js?v=lab18','world.webmanifest','world192.svg','world512.svg']
const urls19=files19.map(x=>new URL(x,self.registration.scope).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(name19)
 try{await cache.addAll(urls19.map(u=>new Request(u,{cache:'reload'})))}catch(e){await caches.delete(name19);throw e}
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{await self.clients.claim();await caches.delete('mq-world-160a')})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET')return
 const url=new URL(req.url);url.search=''
 const key=url.href===urls19[0]?urls19[0]:req.url
 if(!urls19.includes(key))return
 event.respondWith(fetch(req).catch(async()=>{const cache=await caches.open(name19);return await cache.match(key)||Response.error()}))
})


