const VERSION='v91';
const CACHE='rein-'+VERSION;
const FILES=['./','css/style.css?v=91','css/skin.css?v=91','js/db.js?v=91','js/slot.js?v=91','js/uni.js?v=91','js/audio.js?v=91','js/music.js?v=91','js/fx.js?v=91','js/weapon.js?v=91','js/skillfx.js?v=91','js/saga.js?v=91','js/gacha.js?v=91','js/duel.js?v=91','js/watch.js?v=91','js/chat.js?v=91','js/tower.js?v=91','js/sim.js?v=91','js/main.js?v=91','manifest.json','img/sprites.png?v=91','img/heroes.png','img/poses.png','img/mons.png?v=91','img/relics.png','img/stage.png','img/wall.png','img/z/s0.png?v=91','img/z/w0.png?v=91','img/z/s1.png?v=91','img/z/w1.png?v=91','img/z/s2.png?v=91','img/z/w2.png?v=91','img/z/s3.png?v=91','img/z/w3.png?v=91','img/z/s4.png?v=91','img/z/w4.png?v=91','img/z/s5.png?v=91','img/z/w5.png?v=91','img/z/s6.png?v=91','img/z/w6.png?v=91','img/z/s7.png?v=91','img/z/w7.png?v=91','img/z/s8.png?v=91','img/z/w8.png?v=91','img/z/s9.png?v=91','img/z/w9.png?v=91','img/z/s10.png?v=91','img/z/w10.png?v=91','img/z/s11.png?v=91','img/z/w11.png?v=91','img/z/s12.png?v=91','img/z/w12.png?v=91','img/z/s13.png?v=91','img/z/w13.png?v=91','img/z/s14.png?v=91','img/z/w14.png?v=91','img/wood.png','img/cell.png','img/ribbon.png','img/cab0.png','img/cab1.png','img/f_panel.png','img/f_gold.png','img/f_dim.png','img/f_blue.png','img/f_thin.png','img/b_gold.png','img/b_red.png','img/b_gray.png','img/b_wood.png','img/b_blue.png','fonts/Galmuri14.woff2','fonts/Galmuri11.woff2','fonts/Galmuri11-Bold.woff2','icons/icon-192.png','icons/icon-512.png'];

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
