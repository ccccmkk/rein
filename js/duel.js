// 실시간 대결. Supabase Realtime 방송과 접속 목록만 쓴다 (DB에 저장하지 않음).
// 결과는 두 사람이 각자 낸 난수를 합친 씨앗 하나로 양쪽에서 똑같이 계산한다.
// 신청자는 난수의 지문(해시)을 먼저 보내고 상대가 난수를 낸 뒤에 공개하므로, 어느 쪽도 결과를 고를 수 없다.
const DUEL=(()=>{
  const V=Number(document.querySelector('script[src*="js/duel.js"]')?.src.split('v=')[1])||0,look=(h,j)=>JOB(j)?.hero===h?j:h,cid=[...crypto.getRandomValues(new Uint8Array(8))].map(b=>b.toString(16).padStart(2,'0')).join('');
  const rid=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,'0')).join('');
  const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('duel|'+t)))].map(x=>x.toString(16).padStart(2,'0')).join('');
  const LUCK={3:['cherry','grape','bell','crown','wild','bomb'],5:['cherry','grape','bell','star','crown','wild','bomb','double'],10:['cherry','grape','bell','star','diamond','crown','wild','bomb','double']},SIZES=Object.keys(LUCK).map(Number); // 운 대결은 판 크기마다 정해진 심볼로 한다
  const TOPIC='realtime:rein-lobby',MODES={luck:['운 대결','아이템도 능력도 없이 똑같은 슬롯. 순수하게 운으로만'],stat:['능력치 대결','지금 판의 직업, 심볼, 전리품, 유물, 카드, 유니온까지 전부. 번갈아 때리고, 꾹 눌러 공격할 수 있다']};
  let ws=null,ref=0,beat=0,retry=0,joined=false,meta={},people={},M=null,inv=null,onList=null,timer=0,D=null,peek=null;

  // ── 친구 초대: 링크에 보낸 사람 이름이 들어 있다. 눌러서 들어온 친구에게 바로 대결을 권한다
  let host=null,told=false,came=new Set();
  try{ const u=new URL(location.href),q=u.searchParams.get('duel'); if(q){ sessionStorage.setItem('rein_host',q.trim().slice(0,12)); u.searchParams.delete('duel'); history.replaceState(null,'',u); } host=sessionStorage.getItem('rein_host')||null; }catch(e){}
  const via=host; // 누구의 링크로 들어왔는지 알려 준다
  const forget=()=>{ host=null; try{ sessionStorage.removeItem('rein_host'); }catch(e){} };
  const ga=n=>{ const c=n.charCodeAt(n.length-1)-44032; return n+(c>=0&&c<11172?(c%28?'이':'가'):' 님이'); };
  async function share(){
    SND.wake(); const url=location.origin+location.pathname+'?duel='+encodeURIComponent(playerNick),text=`${playerNick}의 대결 신청! 링크로 들어오면 바로 붙을 수 있어`;
    if(navigator.share) try{ return await navigator.share({title:'REIN SLOTS',text,url}); }catch(e){ if(e.name==='AbortError') return; }
    try{ await navigator.clipboard.writeText(`${text}\n${url}`); toast('초대 링크를 복사했어. 친구한테 붙여넣어 줘'); }catch(e){ await ask({title:'초대 링크',text:url,ok:'확인',cancel:'닫기'}); }
  }
  // 다른 창이 없고 릴이 멈췄을 때만 띄운다
  function greet(){
    if(!joined||!playerNick||!game.hero||D||M||inv||WATCH.on||$('duel-ask')||document.hidden) return;
    if(host===playerNick) forget(); const p=host&&others().find(x=>x.nick===host),busy=()=>game.spinning||document.querySelector('.modal:not(.hidden),#milestone-modal:not(.hidden),#nick-modal:not(.hidden),#unlock-popup:not(.hidden),#skillfx,#big,#hexwheel,#floor-up');
    if(host&&!p&&!told&&!busy()){ told=true; toast(`${host}의 초대를 받았어. 접속하면 알려 줄게`); }
    if(!p||p.busy) return; if(busy()) return stopAuto();
    const m=sheet(`<h2>대결에 초대받았어!</h2><div class="vs-face">${p.hero?heroArt(p.hero,2):''}</div><p class="who"></p><div class="btns"><button class="no">나중에</button><button class="go">대결하기</button></div>`); m.querySelector('.who').textContent=`${ga(p.nick)} 기다리고 있어`; SND.big(); forget();
    m.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; shut(); if(b.className==='go'){ const q=people[p.id]; q?choose(q):toast(ga(p.nick)+' 방금 나갔어'); } else toast('랭킹 탭에서 언제든 신청할 수 있어'); };
  }
  setInterval(()=>{ track(); greet(); },1000);

  // ── 연결
  const push=(event,payload,topic=TOPIC)=>{ if(ws?.readyState===1) ws.send(JSON.stringify({topic,event,payload,ref:String(++ref),join_ref:'1'})); };
  const say=(to,event,p={})=>push('broadcast',{type:'broadcast',event,payload:{...p,to,from:cid}});
  function connect(){
    if(DEMO||!playerNick||ws) return;
    try{ ws=new WebSocket(SUPABASE_URL.replace('http','ws')+'/realtime/v1/websocket?apikey='+SUPABASE_KEY+'&vsn=1.0.0'); }catch(e){ ws=null; return; }
    ws.onopen=()=>{ push('phx_join',{config:{broadcast:{ack:false,self:false},presence:{key:cid,enabled:true},private:false}}); beat=setInterval(()=>push('heartbeat',{},'phoenix'),25000); };
    ws.onmessage=e=>{ let m; try{ m=JSON.parse(e.data); }catch(x){ return; } if(m.topic!==TOPIC) return;
      if(m.event==='phx_reply'&&!joined&&m.payload?.status==='ok'){ joined=true; retry=0; track(); changed(); }
      if(m.event==='presence_state'){ people={}; for(const k in m.payload) put(k,m.payload[k].metas); changed(); }
      if(m.event==='presence_diff'){ for(const k in m.payload.leaves) if(!(k in m.payload.joins)){ delete people[k]; gone(k); } for(const k in m.payload.joins) put(k,m.payload.joins[k].metas); changed(); }
      const q=m.event==='broadcast'&&m.payload?.payload; if(!q||typeof q!=='object') return; if(String(m.payload.event).startsWith('c_')) return CHAT.recv(m.payload.event,q); if(String(m.payload.event).startsWith('w_')){ if(q.to===cid||(peek&&q.to===peek)) WATCH.recv(m.payload.event,q,q.to); } else if(q.to===cid) receive(m.payload.event,q); };
    ws.onclose=()=>{ clearInterval(beat); ws=null; joined=false; people={}; changed(); setTimeout(connect,Math.min(30000,1500*2**retry++)); };
  }
  function put(k,metas){ const x=metas?.[metas.length-1]; if(x&&typeof x.nick==='string') people[k]={id:k,nick:x.nick.slice(0,12),hero:HEROES.some(h=>h.id===x.hero)?look(x.hero,x.job):null,floor:Math.max(1,+x.floor||1),busy:!!x.busy,see:!!x.see}; if(x&&x.via===playerNick&&playerNick&&x.nick!==playerNick&&k!==cid&&!came.has(k)){ came.add(k); toast(`${ga(people[k].nick)} 초대 링크로 들어왔어!`); SND.bless(); } }
  function track(){ if(!joined) return; const n={nick:playerNick,hero:game.hero,job:game.look,floor:game.floor,busy:!!(D||M||inv),see:WATCH.allow,via:via||undefined}; if(JSON.stringify(n)===JSON.stringify(meta)) return; meta=n; push('presence',{type:'presence',event:'track',payload:n}); }
  const changed=()=>{ onList?.(); CHAT.people(); };
  const others=()=>Object.values(people).filter(p=>p.id!==cid&&p.nick!==playerNick);

  // ── 똑같은 난수로 계산
  function rng(seed){ let a=parseInt(seed.slice(0,8),16)|0,b=parseInt(seed.slice(8,16),16)|0,c=parseInt(seed.slice(16,24),16)|0,d=1; const f=()=>{ const t=(a+b|0)+d|0; d=d+1|0; a=b^b>>>9; b=c+(c<<3)|0; c=c<<21|c>>>11; c=c+t|0; return (t>>>0)/4294967296; }; for(let i=0;i<12;i++) f(); return f; }
  const build=()=>({hero:game.hero,job:game.job,job3:game.job3,job4:game.job4,gridSize:game.gridSize,au:game.au,wp:game.wp,unlockedSymIds:[...game.unlockedSymIds],upgradeLevels:game.upgradeLevels,bingoPurchased:game.bingoPurchased,activePerks:game.activePerks,weightBoosts:game.weightBoosts,extraSymVal:game.extraSymVal,suppressLevels:game.suppressLevels||{},meta:{m_luck:game.meta.m_luck||0},relics:game.relics,symLv:game.symLv,rx:game.rx,eq:game.eq,cards:game.cards,deck:game.deck,mk:game.mk,marks:game.marks,cc:game.cc,ccGive:game.cc?game.ccLv(game.cc):0,hs:Object.fromEntries(Object.entries(game.hs).map(([k,v])=>[k,{x:+v.x||0}]))});
  function clean(b){ // 상대가 보낸 값은 아는 이름과 숫자만 받는다
    const nums=(o,ok,max)=>Object.fromEntries(Object.entries(o||{}).filter(([k,v])=>ok(k)&&Number.isFinite(+v)).map(([k,v])=>[k,Math.max(0,Math.min(max,+v))])); b=b&&typeof b==='object'?b:{};
    const syms=(Array.isArray(b.unlockedSymIds)?b.unlockedSymIds:[]).filter(s=>SYM[s]);
    return {hero:HEROES.some(h=>h.id===b.hero)?b.hero:null,job:JOB(b.job)?.hero===b.hero?b.job:null,job3:JOB(b.job3)?.hero===b.hero?b.job3:null,job4:JOB(b.job4)?.hero===b.hero?b.job4:null,gridSize:[3,4,5,6].includes(b.gridSize)?b.gridSize:3,au:(Array.isArray(b.au)?b.au:[]).filter(AUGOF).slice(0,AUG_FLOORS.length),wp:b.wp&&typeof b.wp==='object'?JSON.parse(JSON.stringify(b.wp)):{},unlockedSymIds:syms.some(s=>!SYM[s].special)?[...new Set(syms)]:[...new Set([...FRUITS,...syms])],upgradeLevels:nums(b.upgradeLevels,k=>UPGRADES.some(u=>u.id===k),999),bingoPurchased:!!b.bingoPurchased,activePerks:(Array.isArray(b.activePerks)?b.activePerks:[]).filter(x=>typeof x==='string').slice(0,40),weightBoosts:nums(b.weightBoosts,k=>SYM[k],1e6),extraSymVal:Math.max(0,+b.extraSymVal||0),suppressLevels:nums(b.suppressLevels,k=>true,99),meta:{m_luck:Math.max(0,Math.min(9999,+b.meta?.m_luck||0))},relics:nums(b.relics,k=>/^r_[a-z]+$/.test(k),9999),symLv:nums(b.symLv,k=>SYM[k],9999),rx:nums(b.rx,k=>RXOF(k),RX_MAX),mk:nums(b.mk,k=>MARKS.some(m=>m.id===k),30),marks:Math.max(0,Math.min(999,Math.floor(+b.marks||0))),cc:LOOKS.some(l=>l.id===b.cc)?b.cc:null,ccGive:Math.max(0,Math.min(5,Math.floor(+b.ccGive||0))),cards:nums(b.cards,k=>CARDOF(k),CARD_NEED.at(-1)),deck:(Array.isArray(b.deck)?b.deck:[]).filter(k=>typeof k==='string').slice(0,CARD_SLOTS),eq:(Array.isArray(b.eq)?b.eq:[]).filter(k=>typeof k==='string'&&RXOF(k)&&b.rx?.[k]>0).slice(0,RX_SLOTS),hs:Object.fromEntries(HEROES.filter(h=>Number.isFinite(+b.hs?.[h.id]?.x)).map(h=>[h.id,{f:1,n:0,e:0,s:0,b:0,j:{},x:Math.max(0,Math.min(1e9,+b.hs[h.id].x))}]))};
  }
  const seedOf=i=>[7919,104729,1299709].map(p=>(Math.imul(i*p,2654435761)>>>0).toString(16).padStart(8,'0')).join('');
  // 공격력: 같은 조합으로 미리 여러 번 싸워 보고 한 판에 얼마가 나오는지 잰다. 드문 꽝과 대박은 빼고 보통 나오는 폭
  function power(mode,b,n,z){ const t=[]; for(let i=1;i<=(mode==='stat'?40:z===10?20:80);i++) for(const r of simulate(seedOf(i),mode,b,n,[],z)) if(r.t) t.push(r.t); t.sort((x,y)=>x-y); return t.length?[t[Math.floor(t.length*.05)],t[Math.floor(t.length*.95)]]:[0,0]; }
  // 꾹 누르기는 능력치 대결에서만. 놓은 값(ch)을 서로 보내고 양쪽에서 똑같이 계산한다
  const chgFor=(mode,b)=>mode==='stat'&&b.hero?CHG[b.job]||CHG[b.hero]:null;
  const chgOk=(c,v)=>c&&(c.t==='spin'?c.seg.includes(v):Number.isInteger(v)&&v>=0&&v<=(c.t==='hold'?3:2))?v:null;
  function simulate(seed,mode,b,n,ch=[],z=3){
    if(mode==='stat') return fight(seed,b,n,ch,hpOf(b));
    const old=Math.random,out=[]; Math.random=rng(seed);
    try{
      const g=new SlotGame(); g.applyState({hero:null,meta:{},season:9,gridSize:z,unlockedSymIds:LUCK[z]}); g.flat=true; g.gridSize=z;
      for(let i=0;i<n;i++){ g.balance=1e15; g.bet=100; g.floor=1; g.floorWin=0; g.floorSpins=i; g.freeSpin=false; g.freeLeft=0; g.spin(); const grid=g.grid.map(r=>[...r]),r=g.resolve(); out.push({grid,t:Math.max(0,Math.round(r.total)),cells:cellsOf(r,grid),tiers:Object.fromEntries(LUCK[z].map(s=>[s,0])),k:1}); }
    }finally{ Math.random=old; }
    return out;
  }
  const cellsOf=(r,grid)=>{ const c=[...r.wins.flatMap(w=>w.cells),...r.scatters.filter(s=>s.pay).map(s=>[s.r,s.c])]; if(r.megaPay) grid.forEach((x,y)=>x.forEach((id,k)=>{ if(id==='mega') c.push([y,k]); })); return c; };
  // 능력치 대결: 보통 몬스터 한 마리와 한 층을 싸우는 것과 같은 규칙. 한 층의 스핀을 판 수대로 나눠서 때린다.
  // 준 피해가 그대로 점수다. 공짜 스핀, 아낀 스핀, 처형, 저주, 유물, 유니온이 본 게임 코드 그대로 돈다
  function fight(seed,b,n,ch,hp){
    const old=Math.random,out=[],c=chgFor('stat',b); Math.random=rng(seed);
    try{
      const g=new SlotGame(); g.applyState({...JSON.parse(JSON.stringify(b)),season:9,floor:101,dv:DV}); g.pendingMilestone=null; g.jobPick=false; g.floor=1; g.floorWin=0; g.floorSpins=0; g.dfl=11; g.bet=100; g.js={}; g.phx=0;
      Object.defineProperty(g,'target',{value:hp}); const tiers=Object.fromEntries(ALL_SYMBOLS.map(s=>[s.id,g.symTier(s.id)])); if(g.hero) g.charge=Math.min(g.heroInfo.need,Math.floor(g.rv('cell')));
      for(let i=0;i<n;i++){
        const v=chgOk(c,ch[i]),was=g.floorWin; let best=null,k=0,skill=false,as=null; const each=[]; if(i===n-1&&g.hero) g.charge=g.heroInfo.need; // 마지막 판은 필살기를 채워 준다
        while(k<40&&(i<n-1?g.free||g.floorSpins<Math.ceil(g.spinsMax*(i+1)/n):g.free||g.spinsLeft>0)){
          g.balance=1e15; if(g.hero&&g.skillReady&&!g.skillOn&&!g.freeLeft){ g.useSkill(); skill=true; } if(v!==null) g.chg={t:c.t,v};
          g.spin(); const grid=g.grid.map(r=>[...r]),r=g.resolve(); k++; each.push(r.total); if(r.assist?.act) as=r.assist; if(g.js.best>hp) g.js.best=hp; /* 어제의 별은 몬스터 체력만큼까지만 다시 부른다 */ if(!best||r.total>best.total) best={total:r.total,grid,cells:cellsOf(r,grid)};
        }
        if(!best) best={grid:g.grid.map(r=>[...r]),cells:[]};
        out.push({grid:best.grid,cells:best.cells,t:Math.max(0,Math.round(g.floorWin-was)),skill,tiers,k,each,as});
      }
    }finally{ Math.random=old; }
    return out;
  }
  // 상대할 몬스터의 체력: 내 조합의 보통 한 스핀 피해 × 12스핀 (드문 대박은 빼고). 처형이나 저주처럼 체력에 비례하는 힘이 본 게임과 같은 값어치를 갖는다
  const HP=new WeakMap();
  function hpOf(b){ if(HP.has(b)) return HP.get(b); let hp=12000; for(let k=0;k<4;k++){ const t=[]; for(let i=1;i<=15;i++) for(const r of fight(seedOf(500+i),b,3,[],hp)) t.push(...r.each); t.sort((x,y)=>x-y); const q=t.slice(0,Math.ceil(t.length*.8)); hp=Math.max(1200,Math.round(q.reduce((a,x)=>a+x,0)/q.length*SPINS)); } HP.set(b,hp); return hp; }

  const named=(mode,z)=>MODES[mode][0]+(mode==='luck'?` ${z}×${z}`:'');
  // 도는 동안 스쳐 지나가는 심볼. 절멸시킨 심볼은 여기에도 안 나온다
  const poolOf=s=>{ const r=s.rounds[0],own=s.b?.hero&&D?.mode==='stat'?s.b.unlockedSymIds:Object.keys(r.tiers); return own.length?own:[...new Set(r.grid.flat())]; };

  // ── 신청
  function sheet(html,cls=''){ let m=$('duel-ask'); if(!m){ m=document.createElement('div'); m.id='duel-ask'; document.body.appendChild(m); } m.className=cls; m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true">${html}</div>`; return m; }
  const shut=()=>{ clearTimeout(timer); $('duel-ask')?.remove(); };
  function choose(p){
    let mode='luck',n=3,z=3;
    const m=sheet(`<h2>대결 신청</h2><p class="who"></p><div class="pick" data-k="mode">${Object.entries(MODES).map(([k,[t,d]])=>`<button data-v="${k}"><b>${t}</b><small>${d}</small></button>`).join('')}</div><div class="pick n" data-k="z">${SIZES.map(x=>`<button data-v="${x}"><b>${x}×${x}</b></button>`).join('')}</div><div class="pick n" data-k="n">${[3,5,7].map(x=>`<button data-v="${x}"><b>${x}판</b></button>`).join('')}</div><div class="btns"><button class="no">취소</button><button class="go">신청</button></div>`);
    m.querySelector('.who').textContent=p.nick+'에게 신청해';
    const draw=()=>m.querySelectorAll('.pick button').forEach(b=>b.setAttribute('aria-pressed',{mode,n:String(n),z:String(z)}[b.parentNode.dataset.k]===b.dataset.v)),lk=()=>{ m.querySelector('[data-k=z]').hidden=mode!=='luck'; }; draw(); lk();
    m.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.v){ const k=b.parentNode.dataset.k,v=b.dataset.v; k==='mode'?mode=v:k==='z'?z=+v:n=+v; SND.hit(0); draw(); lk(); } else if(b.className==='no') shut(); else invite(p,mode,n,z); };
  }
  async function invite(p,mode,n,z=3){
    if(!joined) return toast('아직 연결 중이야. 잠깐 뒤에 다시 눌러줘');
    const id=rid(),a=rid(); M={id,a,mode,n,p,z}; track(); SND.wake();
    const m=sheet(`<h2>기다리는 중</h2><p class="who"></p><div class="wait"><i></i></div><div class="btns"><button class="no">취소</button></div>`); m.querySelector('.who').textContent=`${p.nick}의 대답을 기다려. ${named(mode,z)}, ${n}판`;
    m.onclick=e=>{ if(e.target.closest('.no')){ say(p.id,'cancel',{id}); M=null; shut(); track(); } };
    timer=setTimeout(()=>{ if(M?.id===id){ say(p.id,'cancel',{id}); M=null; shut(); track(); toast(p.nick+' 쪽에서 대답이 없어'); } },30000);
    say(p.id,'invite',{id,v:V,mode,n,z,commit:await sha(a),nick:playerNick,hero:game.hero,job:game.look});
  }
  function asked(q){
    const nick=String(q.nick||'누군가').slice(0,12),mode=MODES[q.mode]?q.mode:'luck',n=[3,5,7].includes(q.n)?q.n:3,z=SIZES.includes(q.z)?q.z:3;
    if(q.v!==V) return say(q.from,'decline',{id:q.id,why:'ver'}); if(D||M||inv) return say(q.from,'decline',{id:q.id,why:'busy'});
    inv={id:q.id,from:q.from,commit:String(q.commit),mode,n,z,nick,hero:HEROES.some(h=>h.id===q.hero)?q.hero:null,job:look(q.hero,q.job)}; track(); stopAuto(); SND.big(); buzz([60,40,60]);
    const m=sheet(`<h2>대결 신청이 왔어!</h2><div class="vs-face">${inv.hero?heroArt(inv.job,2):''}</div><p class="who"></p><p class="mode"><b>${named(mode,z)} · ${n}판</b><br><small>${MODES[mode][1]}</small></p><div class="btns"><button class="no">거절</button><button class="go">승인</button></div>`);
    m.querySelector('.who').textContent=nick+'의 도전이야';
    m.onclick=async e=>{ const b=e.target.closest('button'); if(!b||!inv) return; if(b.className==='no'){ say(inv.from,'decline',{id:inv.id}); inv=null; shut(); track(); }
      else { SND.wake(); inv.b=rid(); inv.build=build(); say(inv.from,'accept',{id:inv.id,b:inv.b,build:inv.build,hero:game.hero,nick:playerNick}); m.querySelector('.btns').innerHTML='<span>시작하는 중...</span>'; const id=inv.id; timer=setTimeout(()=>{ if(inv?.id===id){ inv=null; shut(); track(); toast('연결이 끊겼어'); } },9000); } };
    const id=q.id; clearTimeout(timer); timer=setTimeout(()=>{ if(inv?.id===id&&!inv.b){ say(inv.from,'decline',{id,why:'late'}); inv=null; shut(); track(); } },28000);
  }
  async function receive(ev,q){
    if(ev==='invite') return asked(q);
    if(ev==='cancel'&&inv?.id===q.id){ inv=null; shut(); track(); return toast('상대가 신청을 취소했어'); }
    if(ev==='decline'&&M?.id===q.id){ const w={busy:'지금 다른 대결 중이야',ver:'상대 게임이 옛 버전이야. 새로고침하면 돼',late:'대답이 없었어'}[q.why]||'거절했어'; toast(`${M.p.nick}: ${w}`); M=null; shut(); track(); return; }
    if(ev==='accept'&&M?.id===q.id&&/^[0-9a-f]{24}$/.test(q.b)){ const mine=build(),x=M; M=null; say(q.from,'start',{id:x.id,a:x.a,build:mine}); return begin({id:x.id,mode:x.mode,n:x.n,z:x.z,opp:{id:q.from,nick:x.p.nick,hero:HEROES.some(h=>h.id===q.hero)?q.hero:null},seed:x.a+q.b,host:true,mine,theirs:clean(q.build)}); }
    if(ev==='start'&&inv?.id===q.id&&inv.b){ if(await sha(String(q.a))!==inv.commit){ say(q.from,'leave',{id:q.id}); inv=null; shut(); track(); return toast('상대가 보낸 값이 맞지 않아서 취소했어'); }
      const x=inv; inv=null; return begin({id:x.id,mode:x.mode,n:x.n,z:x.z,opp:{id:x.from,nick:x.nick,hero:x.hero},seed:q.a+x.b,host:false,mine:x.build,theirs:clean(q.build)}); }
    if(!D||D.id!==q.id) return;
    if(ev==='spin') theirSpin(q.v); if(ev==='leave') gone(q.from);
  }

  // ── 대결 화면
  // 상대가 보낸 무기도 아는 이름과 숫자만 쓴다
  const rowOf=b=>{ const w=b?.wp?.[b.hero]; return w&&WOF(w.w)?.h===b.hero?wRowOf(w.w,Math.max(0,Math.min(9,Math.floor(+w.lv||0)))):-1; };
  const pose=(id,k,flip,w=-1)=>`<i class="pose${w>=0?' w':''}" style="--g:${LOOKS.findIndex(h=>h.id===id)};--k:${k};--f:${flip?-1:1}${w>=0?';--w:'+w:''}"></i>`;
  async function begin(d){
    shut(); stopAuto(); WATCH.close(); D=d; track(); const h=await sha(d.seed),h2=await sha(d.seed+'2'),me=clean(d.mine); if(D!==d) return;
    // 신청자가 첫 번째 줄기를 쓴다. 양쪽에서 같은 조합이 된다
    d.A={k:'a',id:cid,nick:playerNick,hero:game.hero||'rose',look:look(game.hero||'rose',game.look),rounds:simulate(d.host?h:h2,d.mode,me,d.n,[],d.z),pow:power(d.mode,me,d.n,d.z),i:0,sum:0,busy:false};
    d.B={k:'b',id:d.opp.id,nick:d.opp.nick,hero:d.opp.hero||'rose',look:look(d.opp.hero||'rose',d.theirs.job4||d.theirs.job3||d.theirs.job),rounds:simulate(d.host?h2:h,d.mode,d.theirs,d.n,[],d.z),pow:power(d.mode,d.theirs,d.n,d.z),i:0,sum:0,busy:false,queue:[]};
    d.A.seed=d.host?h:h2; d.B.seed=d.host?h2:h; d.A.b=me; d.B.b=d.theirs; for(const s of [d.A,d.B]) s.ch=[];
    let el=$('duel'); if(!el){ el=document.createElement('div'); el.id='duel'; document.body.appendChild(el); }
    const side=s=>`<div class="ds ${s.k}"><div class="dh">${pose(s.look,4,s.k==='b',rowOf(s.b))}</div><b class="dn"></b><div class="dsum">0</div><div class="dg" style="--n:${s.rounds[0].grid.length}"></div><div class="dr">${'<span>-</span>'.repeat(d.n)}</div></div>`;
    el.innerHTML=`<div class="dtop"><b>${named(d.mode,d.z)}</b><span>${d.n}판 합계${d.mode==='stat'?', 한 층 싸움':''}</span></div><div class="dpow">${[d.A,d.B].map(s=>`<span>공격력 <b>${fmtS(s.pow[0])}~${fmtS(s.pow[1])}</b></span>`).join('')}</div><div class="dbar"><i></i></div><div class="dstage${d.A.rounds[0].grid.length>5?' big':''}">${side(d.A)}${side(d.B)}</div><div class="dmsg">준비됐으면 돌려!</div><div class="dbtn"><button class="quit">나가기</button><button class="dspin"></button><div id="dchg" class="hidden"><b></b><canvas width="100" height="13"></canvas><small></small></div></div>`; label(d);
    for(const s of [d.A,d.B]){ s.el=el.querySelector('.'+s.k); s.el.querySelector('.dn').textContent=s.nick; const g=s.el.querySelector('.dg'),n=s.rounds[0].grid.length; g.innerHTML='<span class="cell"></span>'.repeat(n*n); s.cells=[...g.children]; const r=s.rounds[0]; const q=poolOf(s); s.cells.forEach(c=>c.innerHTML=ico(q[Math.floor(Math.random()*q.length)])); }
    for(const s of [d.A,d.B]) traitTap(s.el.querySelector('.dh'),()=>traitSheet(s.look,s.nick,{note:d.mode==='stat'?'':'운 대결에서는 아이템도 능력도 안 써. 아래는 원래 특성이야.'}));
    const sb=el.querySelector('.dspin'),c=chgFor(d.mode,me); sb.onclick=()=>{ if(!holdSkip) mySpin(); }; sb.oncontextmenu=e=>e.preventDefault();
    if(c) sb.onpointerdown=e=>{ if(e.button) return; holdSkip=false; clearTimeout(holdWait); holdWait=setTimeout(()=>{ if(D===d&&!d.over&&!d.A.busy&&d.A.i<d.n&&!hold) chgRun(c,$('dchg'),sb,mySpin); },190); };
     el.querySelector('.quit').onclick=async()=>{ if(D?.over||await ask({title:'대결을 그만둘까?',text:'지금 나가면 진 걸로 끝나.',ok:'나가기',danger:true})) leave(); };
    fit(); addEventListener('resize',fit); SND.big(); buzz([40,30,80]); nudge(); ready(d); if(turns(d)) say_(d,turnOf(d)===d.A?'내가 먼저! SPIN을 눌러':`${ga(d.B.nick)} 먼저 공격해`);
  }
  function fit(){ if(!D) return; for(const s of [D.A,D.B]){ const w=s.cells[0].clientWidth,r=devicePixelRatio||1,k=Math.max(1,Math.floor((w-2)*r/16)/2); s.el.style.setProperty('--sym',s.cells.length>25?w+'px':32*k/r+'px'); } }
  function nudge(){ clearTimeout(timer); const d=D; timer=setTimeout(()=>{ if(D===d&&!d.over&&d.A.i<d.n&&!d.A.busy&&(!turns(d)||(turnOf(d)===d.A&&!d.B.busy))){ $('duel').querySelector('.dmsg').textContent='너무 오래 걸려서 대신 돌렸어'; mySpin(null); } },20000); }
  const label=d=>{ const b=$('duel').querySelector('.dspin'),c=chgFor(d.mode,d.A.b); b.innerHTML=d.A.i>=d.n?'끝!':'SPIN'+(c?`<small>꾹 눌러 ${c.name}</small>`:''); };
  // 능력치 대결은 턴제: 한 판마다 먼저 때리는 사람이 바뀐다
  const turns=d=>d.mode==='stat',turnOf=d=>d.A.i===d.B.i?((d.A.i%2===0)===d.host?d.A:d.B):d.A.i<d.B.i?d.A:d.B;
  function ready(d){ const b=$('duel')?.querySelector('.dspin'); if(!b||d.over) return; const my=!turns(d)||(turnOf(d)===d.A&&!d.B.busy); b.disabled=d.A.i>=d.n||d.A.busy||!my; label(d); if(turns(d)) for(const s of [d.A,d.B]) s.el.classList.toggle('turn',turnOf(d)===s&&s.i<d.n); }
  // 공격 장면. 화면이 꺼져 있으면 건너뛰어서 대결이 멈추지 않게 한다
  const scene=(s,o,opt,tier=2)=>FX.calm||document.hidden?Promise.resolve():Promise.race([SKILL.play(s.hero,tier,{look:s.look,mon:'@'+o.look,w:rowOf(s.b),mw:rowOf(o.b),...opt}),delay(7000)]);
  function mySpin(v){ const d=D; if(!d||d.over||d.A.busy||d.A.i>=d.n||(turns(d)&&(turnOf(d)!==d.A||d.B.busy))) return; v=chgOk(chgFor(d.mode,d.A.b),v); SND.wake(); say(d.B.id,'spin',{id:d.id,i:d.A.i,v}); roll(d,d.A,v); nudge(); }
  const top=(c,v)=>c.t==='sweet'?v===2:c.t==='hold'?v>=3:v>=2;
  function theirSpin(v){ const d=D; if(!d||d.B.i+d.B.queue.length+(d.B.busy?1:0)>=d.n) return; d.B.queue.push(v); drain(d); }
  async function drain(d){ if(d.B.busy) return; while(D===d&&d.B.queue.length&&(!turns(d)||(turnOf(d)===d.B&&!d.A.busy))) await roll(d,d.B,d.B.queue.shift()); }
  async function roll(d,s,v){
    s.busy=true; const cc=chgFor(d.mode,s.b); v=chgOk(cc,v);
    if(v!==null){ s.ch[s.i]=v; s.rounds=simulate(s.seed,d.mode,s.b,d.n,s.ch,d.z); const p=FX.center(s.el.querySelector('.dh')),t=top(cc,v); say_(d,`${s.nick}: ${cc.name} ${t?'완벽!':cc.t==='hold'?v+'칸':cc.t==='spin'?'×'+v:v?'좋아! ×1.2':'실패'}`); if(t){ FX.ring(...p,120,'#ffe07a'); FX.burst(...p,18,'#ffe07a',320); if(s===d.A){ SND.chime(3); buzz([20,20,60]); } } }
     const r=d&&s.rounds[s.i],n=r.grid.length,pool=poolOf(s),art=id=>ico(r.tiers[id]?id+'@'+r.tiers[id]:id); const btn=$('duel').querySelector('.dspin'); if(s===d.A) btn.disabled=true;
    if(r.skill){ s.el.classList.add('sk'); setPose(s,0); if(s===d.A) SND.riser(.5); say_(d,`${s.nick}: ${(LOOKS.find(h=>h.id===s.look).skill||'필살기')}!`); await delay(FX.calm?100:520); }
    s.cells.forEach(c=>c.className='cell roll'); const t0=performance.now(),stop=c=>520+c*(n>5?120:190); let done=0;
    await new Promise(res=>{ const id=setInterval(()=>{ const t=performance.now()-t0; for(let c=done;c<n;c++){ if(t>=stop(c)||FX.calm){ for(let y=0;y<n;y++){ const x=s.cells[y*n+c]; x.className='cell'; x.innerHTML=art(r.grid[y][c]); } done=c+1; if(s===d.A) SND.stop(c); } else for(let y=0;y<n;y++) s.cells[y*n+c].innerHTML=ico(pool[Math.floor(Math.random()*pool.length)]); } if(done>=n){ clearInterval(id); res(); } },55); });
    if(D!==d) return; r.cells.forEach(([y,c])=>s.cells[y*n+c].classList.add('win')); s.sum+=r.t; const o=s===d.A?d.B:d.A;
    const pip=s.el.querySelectorAll('.dr span')[s.i]; pip.textContent=fmt(r.t); pip.className=r.t>=1000?'hot':r.t?'on':''; s.el.querySelector('.dsum').textContent=fmt(s.sum);
    if(r.t&&turns(d)){ await delay(260); if(D!==d) return; const big=r.t>=s.pow[1]*.8; if(r.as){ say_(d,`${LOOKS.find(l=>l.id===r.as.id).name} 지원! ${r.as.name}`); await scene({hero:JOB(r.as.id)?.hero||r.as.id,look:r.as.id},o,{kind:'ult',total:r.t,cut:true}); if(D!==d) return; await delay(300); } if(r.skill&&(r.t>=s.pow[0]||big)) await scene(s,o,{kind:'ult',total:r.t,cut:true}); else if(!r.as||big) await scene(s,o,{total:r.t,cut:true},big?3:r.t>=(s.pow[0]+s.pow[1])*.22?2:1); if(D!==d) return; }
    if(r.t){ hit(s,o,r.t); } else { if(s===d.A) SND.miss(); setPose(s,4); }
    bar(d); s.i++; await delay(r.t?620:300); s.el.classList.remove('sk'); setPose(s,4); s.busy=false; if(D!==d) return;
    ready(d); if(turns(d)){ nudge(); if(s===d.A) drain(d); }
    if(d.A.i>=d.n&&d.B.i>=d.n) finish(d); else if(d.A.i>=d.n) say_(d,d.B.nick+' 차례 기다리는 중'); else if(turns(d)) say_(d,turnOf(d)===d.A?`${r.k>1?`${s.nick} ${r.k}스핀에 ${fmtS(r.t)}. `:''}내 차례야!`:`${d.B.nick} 차례`); else say_(d,d.B.i>d.A.i?'상대가 앞서 돌리고 있어':'계속 돌려!');
  }
  const say_=(d,t)=>{ if(D===d) $('duel').querySelector('.dmsg').textContent=t; };
  const setPose=(s,k)=>s.el.querySelector('.pose').style.setProperty('--k',k);
  function hit(s,o,t){ setPose(s,1); s.el.querySelector('.dh').animate(FX.calm?[]:[{transform:'none'},{transform:`translateX(${s.k==='a'?-6:6}px)`,offset:.2},{transform:`translateX(${s.k==='a'?26:-26}px)`,offset:.45},{transform:'none'}],{duration:420,easing:'steps(7)'}); const big=t>=1000; SND.hitHeavy(big?2:0,s.k==='a'?1:.5); if(s.k==='a') buzz(big?[60,20,60]:20);
    setTimeout(()=>{ const h=o.el.querySelector('.dh'); h.classList.remove('ouch'); void h.offsetWidth; h.classList.add('ouch'); const [x,y]=FX.center(h); FX.burst(x,y,big?34:12,s.k==='a'?'#ffe07a':'#ff8a9c',big?460:260); { const w=s.b?.wp?.[s.hero]; if(w&&WOF(w.w)?.h===s.hero) FX.wep(x,y,w.w,wTier(+w.lv||0)); } if(big){ FX.ring(x,y,130); FX.quake(); } const e=document.createElement('b'); e.className='dd'+(big?' big':''); e.textContent='-'+fmt(t); h.appendChild(e); setTimeout(()=>e.remove(),800); },170); }
  function bar(d){ const a=d.A.sum,b=d.B.sum; $('duel').querySelector('.dbar i').style.width=(a+b?Math.max(6,Math.min(94,a/(a+b)*100)):50)+'%'; }
  async function finish(d,why){
    if(d.over) return; d.over=true; clearTimeout(timer); await delay(500); if(D!==d) return;
    const w=why?1:Math.sign(d.A.sum-d.B.sum),W=w>=0?d.A:d.B,L=w>=0?d.B:d.A; game.duelEnd(d.mode,w);
    if(w&&turns(d)&&!why){ await scene(W,L,{kind:'kill',total:W.sum}); if(D!==d) return; }
    if(w){ setPose(W,0); if(!FX.calm){ SND.riser(.45); await delay(480); } setPose(W,W.hero==='mint'?1:2); SND.slash(1); SND.hitHeavy(2); SND.boom(); FX.quake(); const [x,y]=FX.center(L.el.querySelector('.dh')); FX.burst(x,y,46,'#ffe07a',560); FX.ring(x,y,220); FX.light(x,y); L.el.classList.add('lose'); W.el.classList.add('winner'); await delay(700); }
    if(D!==d) return; w>0?SND.jackpot():w<0?SND.over():SND.big(); if(w>0){ FX.fountain(40); buzz([80,40,160]); quest('duel1'); }
    checkQuests(); persist(true); const el=$('duel'); el.querySelector('.dmsg').innerHTML=`<b class="res ${w>0?'w':w<0?'l':''}">${w>0?'승리!':w<0?'패배':'무승부'}</b><small>${why||`${fmt(d.A.sum)} 대 ${fmt(d.B.sum)}`} · ${MODES[d.mode][0]} 전적 ${(a=>`${a[0]}승 ${a[1]}패`)(game.duelBy[d.mode]||[0,0])}</small>`;
    el.querySelector('.dbtn').innerHTML=`<button class="quit">나가기</button>${why?'':'<button class="again">다시 붙기</button>'}`; el.querySelector('.quit').onclick=leave; const ag=el.querySelector('.again'); if(ag) ag.onclick=()=>{ const p=people[d.B.id]; leave(); p?invite(p,d.mode,d.n,d.z):toast('상대가 나갔어'); };
  }
  function leave(){ const d=D; if(!d) return; if(!d.over){ say(d.B.id,'leave',{id:d.id}); game.duelEnd(d.mode,-1); persist(true); } D=null; clearTimeout(timer); removeEventListener('resize',fit); $('duel')?.remove(); track(); if(!$('rank-view').classList.contains('hidden')) buildRank(); }
  function gone(k){ WATCH.left(k); if(M?.p.id===k){ M=null; shut(); track(); toast('상대가 나갔어'); } if(inv?.from===k){ inv=null; shut(); track(); } const d=D; if(d&&!d.over&&d.B.id===k) finish(d,d.B.nick+' 나감'); }

  // ── 랭킹 탭의 접속자 목록
  function lobby(box){
    const draw=()=>{ if(!box.isConnected){ onList=null; return; } const L=others(); box.innerHTML=`<div class="lob-h"><b>지금 접속 중 ${L.length}명</b><small>내 대결 전적 ${game.duelW}승 ${game.duelL}패</small></div>`;
      box.insertAdjacentHTML('beforeend','<button class="share">친구 초대하기</button>'); box.querySelector('.share').onclick=share;
      const al=document.createElement('button'); al.className='allow'; al.setAttribute('aria-pressed',WATCH.allow); al.textContent=WATCH.allow?'내 판 관전 허용: 켜짐':'내 판 관전 허용: 꺼짐'; al.onclick=()=>{ WATCH.setAllow(!WATCH.allow); draw(); }; box.appendChild(al);
      if(!joined){ box.insertAdjacentHTML('beforeend','<p>연결하는 중...</p>'); return; }
      if(!L.length) box.insertAdjacentHTML('beforeend','<p>지금은 아무도 없어. 링크로 친구를 부르면 바로 대결할 수 있어. 둘 다 게임을 켜 놓고 있어야 해.</p>');
      for(const p of L.slice(0,30)){ const r=document.createElement('div'); r.className='lob'; r.innerHTML=`<span class="rank-face">${p.hero?heroArt(p.hero):''}</span><span class="ln"><b></b><small>${p.busy?'대결 중':p.floor+'층 도전 중'}</small></span><button class="see" ${p.see?'':'disabled'}>관전</button><button class="vs" ${p.busy?'disabled':''}>대결</button>`; r.querySelector('.ln b').textContent=p.nick; if(p.hero) traitTap(r.querySelector('.rank-face'),()=>traitSheet(p.job||p.hero,p.nick)); r.querySelector('.vs').onclick=()=>choose(p); r.querySelector('.see').onclick=()=>WATCH.open(p); box.appendChild(r); } };
    onList=draw; draw();
  }
  setInterval(track,5000);
  return {net:{ready:()=>joined,cid,say,sheet,shut,choose,people:()=>people,track:()=>track(),peek:t=>{ peek=t; }},renick(){ meta={}; track(); },connect,lobby,simulate,clean,get on(){ return !!D; },online:n=>Object.values(people).some(p=>p.nick===n)};
})();
