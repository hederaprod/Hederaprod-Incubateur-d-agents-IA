// Mode hors ligne de Lucifer (genere par Hedera Game Exporter)
const CACHE='lucifer-v1';
const FILES=["./", "apple-touch-icon.png", "fonts/f1-EvOJzAlL3oU5AQl2mP5KdgptMqZwMjvX.woff2", "fonts/f10-0QIvMX1D_JOuMwT7I-NP.woff2", "fonts/f11-0QIvMX1D_JOuMwr7Iw.woff2", "fonts/f2-EvOJzAlL3oU5AQl2mP5KdgptMqhwMg.woff2", "fonts/f3-H4cjBXKAlMnTn0Cskx6G7auxoqOOag.woff2", "fonts/f4-H4cjBXKAlMnTn0Cskx6G7au_oqM.woff2", "fonts/f5-0QIvMX1D_JOuMwf7I-NP.woff2", "fonts/f6-0QIvMX1D_JOuMw77I-NP.woff2", "fonts/f7-0QIvMX1D_JOuM3b7I-NP.woff2", "fonts/f8-0QIvMX1D_JOuM2T7I-NP.woff2", "fonts/f9-0QIvMX1D_JOuMwX7I-NP.woff2", "fonts/fonts-1.css", "fonts/fonts-2.css", "icon-192.png", "icon-512.png", "index.html", "manifest.json"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
