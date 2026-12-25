const CACHE='locollective-v2.4-pwa-1';
const ASSETS=[
  './index.html',
  './manifest.webmanifest',
  './icons/favicon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './assets/inter-400.woff',
  './assets/inter-700.woff',
  './assets/brand-master.webp',
  './assets/emblem-fallback.webp',
  './assets/portfolio-sprite.webp',
  './assets/service-campaign.webp',
  './assets/service-production.webp',
  './assets/service-digital.webp',
  './assets/collective-people.webp'
];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('locollective-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.match('./index.html')));return;}e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
