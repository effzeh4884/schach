// Bei jeder Änderung an den Dateien die Nummer erhöhen, dann holen sich alle die neue Version.
const V='schach-4',F=['./','index.html','chess.js','stockfish.js','federo.woff2','alegreya-400.woff2','alegreya-700.woff2','alegreya-800.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','LICENSE'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('schach-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
if(r.mode==='navigate')e.respondWith(fetch(r.url,{cache:'no-cache'}).catch(()=>caches.match('index.html')));else e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)))});
