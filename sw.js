'use strict';
const SHELL='midad-shell-17', AUDIO='midad-audio-5';
const appShell=['./','index.html','app.css','app.js','manifest.webmanifest','assets/icon.png','assets/icon-dome.png','assets/icon-180.png','assets/icon-192.png','assets/portrait.jpg','assets/welcome/green-dome.webp','assets/welcome/sheikh.webp','assets/welcome/meem-dome.webp','assets/welcome/meem-portrait.webp','assets/welcome/recitation.mp3','assets/data/quran.js','assets/data/audio.js','assets/data/channels.js','assets/data/masters.js','assets/data/licenses.js','assets/data/locales.js','assets/fonts/rattil-ui-cyrillic.ttf','assets/fonts/rattil-ui-urdu.ttf','assets/fonts/noto-OFL.txt','assets/data/DigitalKhatt-MIT.txt','assets/fonts/madina.woff2','assets/fonts/cairo-600.ttf','assets/fonts/cairo-700.ttf','assets/fonts/cairo-900.ttf','assets/fonts/reemkufi-700.ttf','assets/fonts/DigitalKhatt-OFL.txt','assets/fonts/cairo-OFL.txt','assets/fonts/reemkufi-OFL.txt'];
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(appShell)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('midad-shell-')&&k!==SHELL).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
function media(req){return caches.open(AUDIO).then(c=>c.match(req.url)).then(res=>{
 if(!res)return fetch(req);
 const range=req.headers.get('range');if(!range)return res;
 return res.arrayBuffer().then(body=>{const m=/^bytes=(\d*)-(\d*)$/.exec(range),length=body.byteLength;let begin=0,end=length-1;
 if(!m||(!m[1]&&!m[2]))return new Response('',{status:416,headers:{'Content-Range':'bytes */'+length}});
 if(!m[1]){if(+m[2]===0)return new Response('',{status:416,headers:{'Content-Range':'bytes */'+length}});begin=Math.max(0,length-(+m[2]));}else{begin=+m[1];if(m[2])end=Math.min(end,+m[2]);}
 if(begin>=length||end<begin)return new Response('',{status:416,headers:{'Content-Range':'bytes */'+length}});
 return new Response(body.slice(begin,end+1),{status:206,headers:{'Content-Type':res.headers.get('Content-Type')||(/\.ogg$/.test(new URL(req.url).pathname)?'audio/ogg':/\.flac$/.test(new URL(req.url).pathname)?'audio/flac':'audio/mpeg'),'Content-Length':String(end-begin+1),'Content-Range':'bytes '+begin+'-'+end+'/'+length,'Accept-Ranges':'bytes'}});});});}
self.addEventListener('fetch',e=>{const req=e.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==self.location.origin)return;if(/(?:\/audio\/\d+\/\d+|\/full\/\d+(?:-listen)?)\.(?:mp3|m4a|ogg|flac)$/.test(u.pathname)){e.respondWith(media(req));return}if(req.mode==='navigate'){e.respondWith(caches.open(SHELL).then(c=>c.match('index.html')).then(x=>x||fetch(req)));return}e.respondWith(caches.open(SHELL).then(c=>c.match(req)).then(x=>x||fetch(req)));});
