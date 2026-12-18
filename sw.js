// 올해의 말씀 v1 — 홈 화면 설치와 빠른 다시 열기를 위한 보관함
const V='olhae-v1.3'; // v1.3: 옛 폰 대비 · 상자 규격 · 화면 크기별 배치
const CORE=['./','index.html','style.css','app.js','card.js','seal.js','bgs.js','firebase-config.js','manifest.json','d-books.json','d-para.json','icon.svg','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url); if(e.request.method!=='GET'||u.origin!==location.origin) return;
  const fresh=/\.(html|js|css)$/.test(u.pathname)||u.pathname.endsWith('/');
  if(fresh){ e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request))); }
  else{ e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r;}))); }
});
