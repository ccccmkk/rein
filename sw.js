const VERSION='v85';
const CACHE='rein-'+VERSION;
const FILES=['./','css/style.css?v=85','css/skin.css?v=85','js/db.js?v=85','js/slot.js?v=85','js/uni.js?v=85','js/audio.js?v=85','js/music.js?v=85','js/fx.js?v=85','js/weapon.js?v=85','js/skillfx.js?v=85','js/saga.js?v=85','js/gacha.js?v=85','js/duel.js?v=85','js/watch.js?v=85','js/chat.js?v=85','js/tower.js?v=85','js/sim.js?v=85','js/main.js?v=85','manifest.json','img/sprites.png?v=85','img/heroes.png','img/poses.png','img/mons.png?v=85','img/relics.png','img/stage.png','img/wall.png','img/z/s0.png?v=85','img/z/w0.png?v=85','img/z/s1.png?v=85','img/z/w1.png?v=85','img/z/s2.png?v=85','img/z/w2.png?v=85','img/z/s3.png?v=85','img/z/w3.png?v=85','img/z/s4.png?v=85','img/z/w4.png?v=85','img/z/s5.png?v=85','img/z/w5.png?v=85','img/z/s6.png?v=85','img/z/w6.png?v=85','img/z/s7.png?v=85','img/z/w7.png?v=85','img/z/s8.png?v=85','img/z/w8.png?v=85','img/z/s9.png?v=85','img/z/w9.png?v=85','img/z/s10.png?v=85','img/z/w10.png?v=85','img/z/s11.png?v=85','img/z/w11.png?v=85','img/z/s12.png?v=85','img/z/w12.png?v=85','img/z/s13.png?v=85','img/z/w13.png?v=85','img/z/s14.png?v=85','img/z/w14.png?v=85','img/wood.png','img/cell.png','img/ribbon.png','img/cab0.png','img/cab1.png','img/f_panel.png','img/f_gold.png','img/f_dim.png','img/f_blue.png','img/f_thin.png','img/b_gold.png','img/b_red.png','img/b_gray.png','img/b_wood.png','img/b_blue.png','fonts/Galmuri14.woff2','fonts/Galmuri11.woff2','fonts/Galmuri11-Bold.woff2','icons/icon-192.png','icons/icon-512.png'];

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
