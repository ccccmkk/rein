const VERSION='v35';
const CACHE='rein-'+VERSION;
const FILES=['./','css/style.css?v=35','css/skin.css?v=35','js/db.js?v=35','js/slot.js?v=35','js/uni.js?v=35','js/audio.js?v=35','js/music.js?v=35','js/fx.js?v=35','js/skillfx.js?v=35','js/duel.js?v=35','js/main.js?v=35','manifest.json','img/sprites.png','img/heroes.png','img/poses.png','img/mons.png','img/stage.png','img/wall.png','img/wood.png','img/cell.png','img/ribbon.png','img/cab0.png','img/cab1.png','img/f_panel.png','img/f_gold.png','img/f_dim.png','img/f_blue.png','img/f_thin.png','img/b_gold.png','img/b_red.png','img/b_gray.png','img/b_wood.png','img/b_blue.png','fonts/Galmuri14.woff2','fonts/Galmuri11.woff2','fonts/Galmuri11-Bold.woff2','icons/icon-192.png','icons/icon-512.png'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('rein-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
// 온라인이면 항상 새 파일, 오프라인이면 저장해 둔 파일. 랭킹 서버 요청은 건드리지 않는다.
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){ const copy=r.clone(); caches.open(CACHE).then(c=>c.put(e.request,copy)); }
    return r;
  }).catch(async()=>(await caches.match(e.request))||(e.request.mode==='navigate'?caches.match('./'):Response.error())));
});
