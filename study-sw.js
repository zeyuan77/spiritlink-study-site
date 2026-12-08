const version="05dde71711c0ea92";
const files=["assets/celestial-B9unjUiX.js","assets/celestial-BtJ9oGnp.css","assets/index-B206gAl4.js","assets/main-wIhuHopS.js","assets/research-CQ5QBsTC.js","assets/research-DTL6xwHX.css","icons/cone.svg","icons/cube.svg","icons/cylinder.svg","icons/difference.svg","icons/intersection.svg","icons/repeat-linear.svg","icons/repeat-ring.svg","icons/sphere.svg","icons/torus.svg","icons/union.svg","index.html","licenses/AIRI.txt","materialStore/color.txt","mooncrown.html","prompts/colorRules.txt","prompts/constraints_global.txt","prompts/constraints_node.txt","prompts/jsonCase.txt","prompts/jsonFormat.txt","prompts/nodeAdjustRules.txt","prompts/parameterRules.txt","prompts/role_global.txt","prompts/role_node.txt","prompts/spiritRules.txt","prompts/task_global_create.txt","prompts/task_global_edit.txt","prompts/task_node_edit.txt","research.html","scene.json","study-release.json"];
// The release builder supplies immutable file names and a hash of the public assets.
// API responses, URL parameters, authentication and participant data are never cached.
const scope=new URL(self.registration.scope)
const prefix='spiritlink-static:'+scope.pathname+':'
const key=prefix+version
const paths=new Set(files)
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(key).then(cache=>cache.addAll(files.map(name=>new URL(name,scope).href))))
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
  } else event.respondWith(cached().then(hit=>hit || fetch(event.request)))
})
