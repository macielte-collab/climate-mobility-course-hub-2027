/* Offline support and installable app: network first (so updates arrive), cache fallback when offline. Same-origin GET only. */
var CACHE='clim-hub-v3';
var CORE=["./", "index.html", "manifest.webmanifest", "assets/icon-192.png", "assets/icon-512.png", "assets/install.js", "css/styles.css", "js/data.js", "js/app.js", "js/scenario.js", "js/sim-engine.js", "js/simulation.js", "assets/img/itcilo-logo.png", "assets/img/course-hero-900.webp", "assets/img/course-hero-1600.webp", "assets/fonts/noto-sans-latin-wdth-normal.woff2"];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return Promise.all(CORE.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(CACHE).then(function(c){c.put(r,cp)})}return res}).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match('index.html')})}))});
