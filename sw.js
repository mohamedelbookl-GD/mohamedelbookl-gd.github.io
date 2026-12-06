const V="202612061455",C="mohamed-ins-"+V;
const SHELL=["./","index.html","manifest.webmanifest","data.enc","icons/icon-192.png","icons/icon-512.png","icons/icon-512-maskable.png","icons/apple-touch-icon-180.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r,{cache:"no-store"}).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})
  .catch(async()=>{const m=await caches.match(r,{ignoreSearch:true})||(r.mode==="navigate"?await caches.match("index.html"):null);
   if(!m)return new Response("offline",{status:503});
   const h=new Headers(m.headers);h.set("x-mi-cache","1");return new Response(await m.blob(),{status:m.status,statusText:m.statusText,headers:h})}));
});
