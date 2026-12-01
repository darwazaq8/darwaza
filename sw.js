const V="dz-20261201-122504";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(["./","index.html","manifest.webmanifest","icons/icon-192.png"])))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const OFF='<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>دروازة</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fbf1e1;font-family:system-ui,sans-serif;color:#5e3b1f;text-align:center;padding:24px;box-sizing:border-box}b{font-size:26px;display:block;margin-bottom:10px}p{font-size:17px;line-height:1.7;margin:0 0 22px}button,a{display:inline-block;margin:6px;padding:14px 26px;border-radius:999px;border:0;font:inherit;font-size:17px;font-weight:700;text-decoration:none;cursor:pointer}button{background:#5e3b1f;color:#fff}a{background:#fff;color:#5e3b1f;border:2px solid #e2c9a3}</style></head><body><div><b>الاتصال ضعيف 📶</b><p>ما قدرنا نفتح اللعبة الحين.<br>تأكد من الإنترنت واضغط «حاول مرة ثانية».</p><button onclick="location.reload()">↻ حاول مرة ثانية</button><a href="./">بوابات دروازة</a></div></body></html>';
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);const same=u.origin===location.origin;
  if(!same&&!u.hostname.includes("fonts.g"))return;
  const nav=r.mode==="navigate";
  e.respondWith((async()=>{const c=await caches.open(V);const hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(same?new Request(r.url,{cache:"no-cache",credentials:"same-origin"}):r).then(res=>{if(res.ok)c.put(r,res.clone());return res});
    if(hit)return Promise.race([net.catch(()=>hit),new Promise(ok=>setTimeout(()=>ok(hit),5000))]);
    try{return await net}catch(err){
      if(nav){if(/\/$|\/index\.html$/.test(u.pathname)){const h=await c.match("index.html");if(h)return h}
        return new Response(OFF,{headers:{"Content-Type":"text/html; charset=utf-8"}})}
      return Response.error()}})())});
