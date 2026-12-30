// 무한의 탑. 화면도 슬롯도 본 게임 그대로 쓰고 몬스터만 탑 몬스터로 바뀐다. 스핀은 무제한이고 코인은 쓰지도 벌지도 않는다
// 계산은 slot.js의 enterTower, 체력은 TWHP. game.tw = {f: 최고 층, n: 지금 층, d: 준 피해, r: 보상을 받은 층, h: 오르는 캐릭터, hb: 캐릭터마다 최고 층}. 캐릭터가 바뀌면 1층부터
const TOWER=(()=>{
  const PAY=f=>Math.max(0,f-1)+10*Math.floor(f/10)+30*Math.floor(f/50); // 층마다 1개, 10층마다 10개, 50층마다 30개 더
  function claim(){ const w=game.tw,a=w.r||1,n=PAY(w.f)-PAY(a); if(n<=0) return ''; let u=0; for(let k=Math.floor(a/50)*50+50;k<=w.f;k+=50) if(UNI.earn('rein','tower'+k,'무한의 탑 '+k+'층',100)) u+=100; w.r=w.f; game.shards+=n; return `${ico('shard')}+${n.toLocaleString()}${u?` ${ico('uni')}+${u}`:''}`; }
  const keep=()=>{ game.tw=game.twNow(); return claim(); };
  // 몬스터를 잡았다. 아무리 세게 때려도 한 번에 한 층씩만 오른다
  async function clear(){
    if(clearing||!game.tower) return; clearing=true; const t=game.tower,from=t.n,foe=game.monster[1];
    t.n=t.hunt&&t.n%10===0?t.hunt:Math.min(1500,t.n+1);
    $('mon').classList.add('die'); SND.stop(0); FX.burst(...FX.center($('mon')),26,'#ffd23c',340); await delay(FX.calm?80:380);
    t.best=Math.max(t.best,t.n); t.mine=Math.max(t.mine,t.n); const r=game.towerDrop(twMob(from)[0],from%10===0); game.floorWin=0; game.floorSpins=0; game.js={edge:game.js.edge||0,ghosts:game.js.ghosts||0,inf:game.js.inf};
    const pay=keep(),el=document.createElement('div'),boss=from%10===0; el.id='floor-up'; if(boss) el.className='boss'; if(r?.id) cardNew.add(r.id);
    const got=[r?.id?`<em class="cdrop${r.up?' up':''}">${qIcon(r.id)}<span>${CARDOF(r.id).name}<br>${r.up?`카드 Lv ${r.lv}!`:`조각 ${r.n}`}</span></em>`:'',r?.look?`<em class="cdrop up">${faceOf(r.look)}<span>${LOOKS.find(l=>l.id===r.look).name}<br>${r.isNew?'캐릭터 카드!':`경험치 +${CP_FLOORS}층`}</span></em>`:'',r?.item?`<em class="cdrop">${ico(CONSUMABLE_ITEMS.find(x=>x.id===r.item).e)}<span>${CONSUMABLE_ITEMS.find(x=>x.id===r.item).name}<br>획득!</span></em>`:''].join('');
    el.innerHTML=`<b>${from}층 돌파!</b><i>${foe} 처치</i>${pay?`<span>${pay}</span>`:''}${got}`; document.body.appendChild(el); MUSIC.jingle(boss?'boss':'clear')||SND.big(); buzz(boss?[40,30,80]:30); FX.fountain(boss?30:14); if(boss) FX.quake();
    persist(); if(r?.wpn) setTimeout(()=>WEAPON.got(r.wpn),700);
    await Promise.race([delay(got?1300:boss?900:650),new Promise(q=>el.onclick=q)]); el.remove(); clearing=false; if(!game.tower) return; refreshAll(); updateMusic(); checkQuests();
  }
  function open(){
    if(game.tower) return switchTab('slot'); if(!game.hero) return toast('캐릭터를 먼저 골라 줘'); if(game.spinning) return toast('릴이 멈춘 다음에 들어갈 수 있어'); if(clearing||!$('run-modal').classList.contains('hidden')||!$('milestone-modal').classList.contains('hidden')) return;
    if(game.pendingMilestone!=null||game.jobPick||game.augDue||game.floorState!=='play') return toast('본 게임에서 고를 것부터 고르고 들어와 줘'); stopAuto();
    const w=game.tw||{f:0,n:1,d:0},same=!w.h||w.h===game.hero; game.enterTower({n:same?Math.max(1,w.n||1):1,d:same?Math.max(0,w.d||0):0,best:Math.max(1,w.f||1),mine:Math.max(1,w.hb?.[game.hero]||(w.h?1:w.f)||1)});
    SND.wake(); SND.bless(); FX.quake(); switchTab('slot'); refreshAll(); updateMusic(); toast(same?`무한의 탑 ${game.tower.n.toLocaleString()}층`:`${HEROES.find(h=>h.id===game.hero).name}(으)로 바뀌어서 1층부터 올라가`);
  }
  function close(){ if(!game.tower) return; if(game.spinning||clearing) return toast('릴이 멈춘 다음에 나갈 수 있어'); keep(); game.leaveTower(); SND.tap(); persist(true); switchTab('slot'); refreshAll(); updateMusic(); toast('본 게임으로 돌아왔어'); }
  // 층 고르기. 갖고 싶은 카드가 나오는 구역만 돌거나, 그 층부터 다시 오른다
  function pick(){
    const t=game.tower,m=$('run-modal'); if(!t||!m.classList.contains('hidden')) return; if(game.spinning||clearing) return toast('릴이 멈춘 다음에 골라 줘'); SND.open(); const max=Math.ceil(t.mine/10),chip=id=>{ const l=game.cardLv(id),k=game.cards[id]||0,q=CARD_NEED[l]; return `<span class="${q?'':'mx'}">${qIcon(id)}<small>${q?`${k}/${q}`:'완성'}</small></span>`; };
    m.innerHTML=`<div class="sheet runs tz_" role="dialog" aria-modal="true"><h2>층 고르기</h2><p class="own">가 본 층이면 어디든 갈 수 있어. 최고 기록은 그대로 남아.</p><div class="tgo"><button data-s="-10">-10</button><button data-s="-1">-1</button><input type="number" inputmode="numeric" min="1" max="${t.mine}" value="${t.n}" aria-label="갈 층"><button data-s="1">+1</button><button data-s="10">+10</button><button class="tg_">이동</button></div><p class="own">아래에서 <b>여기만</b>을 고르면 그 열 층만 돌아.</p>${t.hunt?'<button class="big-btn bk">이어서 오르기</button>':''}<div class="rbody">${Array.from({length:max},(_,i)=>{ const a=i*10+1; return `<div class="zr${t.hunt===a?' on':''}"><div><b>${a}~${a+9}층</b><small>${ZONES[i%MONSTERS.length][0]}</small></div><i>${[twMob(a),twMob(a+1),twMob(a+9)].map(x=>chip(x[0])).join('')}</i><button data-hu="${a}">여기만</button><button data-u="${a}">여기부터</button></div>`; }).join('')}</div><button class="big-btn x2">닫기</button></div>`; m.classList.remove('hidden');
    const inp=m.querySelector('.tgo input'),fix=v=>Math.max(1,Math.min(t.mine,Math.round(+v)||1)); const out=()=>{ m.onclick=null; m.classList.add('hidden'); m.innerHTML=''; },go=(n,d,h)=>{ if(h&&!t.hunt) t.back={n:t.n,d:game.floorWin}; t.hunt=h; t.n=n; game.floorWin=d; game.floorSpins=0; out(); keep(); persist(); refreshAll(); updateMusic(); };
    m.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; SND.tap(); if(b.dataset.s){ inp.value=fix(fix(inp.value)+ +b.dataset.s); return; } if(b.classList.contains('tg_')) return go(fix(inp.value),0,0); if(b.classList.contains('x2')) return out(); if(b.classList.contains('bk')) return go(t.back.n,t.back.d,0); if(b.dataset.hu) return go(+b.dataset.hu,0,+b.dataset.hu); if(b.dataset.u) go(+b.dataset.u,0,0); };
  }
  const card=()=>`<button id="tower-in" type="button"><span class="ta"></span><div><b>무한의 탑</b><small>스핀 무제한. 지금 공격력으로 어디까지 갈까? 카드 조각도 나와</small></div><em>${game.tower?'싸우는 중':game.tw?.f>1?game.tw.f.toLocaleString()+'층':'도전'}</em></button>`;
  return {open,close,clear,pick,card,get on(){ return !!game.tower; }};
})();
