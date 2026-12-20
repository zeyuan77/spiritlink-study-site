const version="001ebaa45cd0adfb";
const files=["assets/celestial-BV-4ouGB.js","assets/celestial-C0A9K2UQ.css","assets/index-B206gAl4.js","assets/main-18TYjAjv.css","assets/main-DUBAt44_.js","assets/meshopt_decoder.module-CkuQsJa_.js","assets/research-B8qkh8wo.js","assets/research-CiqX5tXj.css","forage/forest.webp","forage/ice.webp","forage/lake.webp","forage/orchard.webp","icons/cone.svg","icons/cube.svg","icons/cylinder.svg","icons/difference.svg","icons/intersection.svg","icons/repeat-linear.svg","icons/repeat-ring.svg","icons/sphere.svg","icons/torus.svg","icons/union.svg","index.html","journal/day.webp","journal/dusk.webp","licenses/AIRI.txt","materialStore/color.txt","models/deer.glb","models/deer.webp","models/fox.glb","models/fox.webp","models/owl.glb","models/owl.webp","models/raccoon.glb","models/raccoon.webp","mooncrown.html","prompts/colorRules.txt","prompts/constraints_global.txt","prompts/jsonCase.txt","prompts/jsonFormat.txt","prompts/parameterRules.txt","prompts/role_global.txt","prompts/spiritRules.txt","prompts/task_global_create.txt","prompts/task_global_edit.txt","research.html","scene.json","study-release.json"];
// The release builder supplies immutable file names and a hash of the public assets.
// API responses, URL parameters, authentication and participant data are never cached.
const scope=new URL(self.registration.scope)
const prefix='spiritlink-static:'+scope.pathname+':'
const key=prefix+version
const paths=new Set(files)
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(key).then(cache=>cache.addAll(files.filter(name=>!name.endsWith('.glb') || name==='models/fox.glb').map(name=>new URL(name,scope).href))))
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const name of await caches.keys()) if(name.startsWith(prefix) && name!==key) await caches.delete(name)
    await self.clients.claim()
  })())
})
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url)
  if(event.request.method!=='GET' || url.origin!==scope.origin || !url.pathname.startsWith(scope.pathname)) return
  const name=url.pathname.slice(scope.pathname.length) || 'index.html'
  if(!paths.has(name)) return
  const cached=async()=> (await caches.open(key)).match(new URL(name,scope).href)
  if(event.request.mode==='navigate') {
    event.respondWith(fetch(event.request).catch(async()=>await cached() || Response.error()))
  } else if(name.endsWith('.glb')) {
    // The default fox is available after the first visit. Other packs are cached on first use.
    event.respondWith((async()=>{
      const hit = await cached()
      if(hit) return hit
      const response = await fetch(event.request)
      if(response.status===200 && !response.redirected) {
        const copy=response.clone()
        try { await (await caches.open(key)).put(new URL(name,scope).href,copy) } catch {}
      }
      return response
    })())
  } else event.respondWith(cached().then(hit=>hit || fetch(event.request)))
})
