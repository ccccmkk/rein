// 실시간 대결. Supabase Realtime 방송과 접속 목록만 쓴다 (DB에 저장하지 않음).
// 결과는 두 사람이 각자 낸 난수를 합친 씨앗 하나로 양쪽에서 똑같이 계산한다.
// 신청자는 난수의 지문(해시)을 먼저 보내고 상대가 난수를 낸 뒤에 공개하므로, 어느 쪽도 결과를 고를 수 없다.
const DUEL=(()=>{
  const V=6,look=(h,j)=>JOB(j)?.hero===h?j:h,cid=[...crypto.getRandomValues(new Uint8Array(8))].map(b=>b.toString(16).padStart(2,'0')).join('');
  const rid=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,'0')).join('');
  const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('duel|'+t)))].map(x=>x.toString(16).padStart(2,'0')).join('');
  const TOPIC='realtime:rein-lobby',MODES={luck:['운 대결','성장, 유물, 캐릭터 능력 없이 똑같은 슬롯'],stat:['능력치 대결','지금 판의 직업, 심볼, 강화, 전리품을 그대로. 꾹 누르기도 되고 마지막 판은 필살기']};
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
      const q=m.event==='broadcast'&&m.payload?.payload; if(!q||typeof q!=='object') return; if(String(m.payload.event).startsWith('w_')){ if(q.to===cid||(peek&&q.to===peek)) WATCH.recv(m.payload.event,q,q.to); } else if(q.to===cid) receive(m.payload.event,q); };
    ws.onclose=()=>{ clearInterval(beat); ws=null; joined=false; people={}; changed(); setTimeout(connect,Math.min(30000,1500*2**retry++)); };
  }
  function put(k,metas){ const x=metas?.[metas.length-1]; if(x&&typeof x.nick==='string') people[k]={id:k,nick:x.nick.slice(0,12),hero:HEROES.some(h=>h.id===x.hero)?look(x.hero,x.job):null,floor:Math.max(1,+x.floor||1),busy:!!x.busy,see:!!x.see}; if(x&&x.via===playerNick&&playerNick&&x.nick!==playerNick&&k!==cid&&!came.has(k)){ came.add(k); toast(`${ga(people[k].nick)} 초대 링크로 들어왔어!`); SND.bless(); } }
  function track(){ if(!joined) return; const n={nick:playerNick,hero:game.hero,job:game.look,floor:game.floor,busy:!!(D||M||inv),see:WATCH.allow,via:via||undefined}; if(JSON.stringify(n)===JSON.stringify(meta)) return; meta=n; push('presence',{type:'presence',event:'track',payload:n}); }
  const changed=()=>{ onList?.(); };
  const others=()=>Object.values(people).filter(p=>p.id!==cid&&p.nick!==playerNick);

  // ── 똑같은 난수로 계산
  function rng(seed){ let a=parseInt(seed.slice(0,8),16)|0,b=parseInt(seed.slice(8,16),16)|0,c=parseInt(seed.slice(16,24),16)|0,d=1; const f=()=>{ const t=(a+b|0)+d|0; d=d+1|0; a=b^b>>>9; b=c+(c<<3)|0; c=c<<21|c>>>11; c=c+t|0; return (t>>>0)/4294967296; }; for(let i=0;i<12;i++) f(); return f; }
  const build=()=>({hero:game.hero,job:game.job,job3:game.job3,job4:game.job4,gridSize:game.gridSize,unlockedSymIds:[...game.unlockedSymIds],upgradeLevels:game.upgradeLevels,bingoPurchased:game.bingoPurchased,activePerks:game.activePerks,weightBoosts:game.weightBoosts,extraSymVal:game.extraSymVal,suppressLevels:game.suppressLevels||{},meta:{m_luck:game.meta.m_luck||0},relics:game.relics,symLv:game.symLv});
  function clean(b){ // 상대가 보낸 값은 아는 이름과 숫자만 받는다
    const nums=(o,ok,max)=>Object.fromEntries(Object.entries(o||{}).filter(([k,v])=>ok(k)&&Number.isFinite(+v)).map(([k,v])=>[k,Math.max(0,Math.min(max,+v))])); b=b&&typeof b==='object'?b:{};
    const syms=(Array.isArray(b.unlockedSymIds)?b.unlockedSymIds:[]).filter(s=>SYM[s]);
    return {hero:HEROES.some(h=>h.id===b.hero)?b.hero:null,job:JOB(b.job)?.hero===b.hero?b.job:null,job3:JOB(b.job3)?.hero===b.hero?b.job3:null,job4:JOB(b.job4)?.hero===b.hero?b.job4:null,gridSize:[3,4,5].includes(b.gridSize)?b.gridSize:3,unlockedSymIds:[...new Set([...FRUITS,...syms])],upgradeLevels:nums(b.upgradeLevels,k=>UPGRADES.some(u=>u.id===k),999),bingoPurchased:!!b.bingoPurchased,activePerks:(Array.isArray(b.activePerks)?b.activePerks:[]).filter(x=>typeof x==='string').slice(0,40),weightBoosts:nums(b.weightBoosts,k=>SYM[k],1e6),extraSymVal:Math.max(0,+b.extraSymVal||0),suppressLevels:nums(b.suppressLevels,k=>true,99),meta:{m_luck:Math.max(0,Math.min(9999,+b.meta?.m_luck||0))},relics:nums(b.relics,k=>/^r_[a-z]+$/.test(k),9999),symLv:nums(b.symLv,k=>SYM[k],9999)};
  }
  // 공격력: 같은 조합으로 미리 여러 번 싸워 보고 한 판에 얼마가 나오는지 잰다 (필살기 판은 뺀다)
  function power(mode,b,n){ const t=[]; for(let i=1;i<=80;i++) for(const r of simulate([7919,104729,1299709].map(p=>(Math.imul(i*p,2654435761)>>>0).toString(16).padStart(8,'0')).join(''),mode,b,n)) if(!r.skill&&r.t) t.push(r.t); t.sort((x,y)=>x-y); return t.length?[t[Math.floor(t.length*.05)],t[Math.floor(t.length*.95)]]:[0,0]; // 드문 꽝과 대박은 빼고 보통 나오는 폭
  }
  // 꾹 누르기는 능력치 대결에서만. 놓은 값(ch)을 서로 보내고 양쪽에서 똑같이 계산한다
  const chgFor=(mode,b)=>mode==='stat'&&b.hero?CHG[b.job]||CHG[b.hero]:null;
  const chgOk=(c,v)=>c&&(c.t==='spin'?c.seg.includes(v):Number.isInteger(v)&&v>=0&&v<=(c.t==='hold'?3:2))?v:null;
  function simulate(seed,mode,b,n,ch=[]){
    const old=Math.random,out=[]; Math.random=rng(seed);
    try{
      const g=new SlotGame(); g.applyState(mode==='luck'?{hero:null,meta:{},season:9,unlockedSymIds:['cherry','grape','bell','crown','wild','bomb']}:{...b,season:9,floor:101});
      g.flat=true;
      for(let i=0;i<n;i++){ g.balance=1e15; g.bet=100; g.floor=1; g.floorWin=0; g.floorSpins=i; g.freeSpin=false; g.freeLeft=0; const last=mode==='stat'&&i===n-1&&!!g.hero; g.skillOn=last&&(!!g.job||g.hero!=='mint'); if(last&&g.job==='dance') g.js.wild=1;
        const c=chgFor(mode,b),v=chgOk(c,ch[i]); g.chg=v===null?null:{t:c.t,v};
        g.spin(); const grid=g.grid.map(r=>[...r]),r=g.resolve(); let t=Math.max(0,Math.round(r.total)); if(last&&g.hero==='mint'&&!g.job) t*=2;
        const cells=[...r.wins.flatMap(w=>w.cells),...r.scatters.filter(s=>s.pay).map(s=>[s.r,s.c])]; if(r.megaPay) grid.forEach((x,y)=>x.forEach((id,c)=>{ if(id==='mega') cells.push([y,c]); }));
        out.push({grid,t,cells,skill:last,tiers:Object.fromEntries(ALL_SYMBOLS.map(s=>[s.id,g.symTier(s.id)]))}); }
    }finally{ Math.random=old; }
    return out;
  }

  // ── 신청
  function sheet(html,cls=''){ let m=$('duel-ask'); if(!m){ m=document.createElement('div'); m.id='duel-ask'; document.body.appendChild(m); } m.className=cls; m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true">${html}</div>`; return m; }
  const shut=()=>{ clearTimeout(timer); $('duel-ask')?.remove(); };
  function choose(p){
    let mode='luck',n=3;
    const m=sheet(`<h2>대결 신청</h2><p class="who"></p><div class="pick" data-k="mode">${Object.entries(MODES).map(([k,[t,d]])=>`<button data-v="${k}"><b>${t}</b><small>${d}</small></button>`).join('')}</div><div class="pick n" data-k="n">${[3,5,7].map(x=>`<button data-v="${x}"><b>${x}판</b></button>`).join('')}</div><div class="btns"><button class="no">취소</button><button class="go">신청</button></div>`);
    m.querySelector('.who').textContent=p.nick+'에게 신청해';
    const draw=()=>m.querySelectorAll('.pick button').forEach(b=>b.setAttribute('aria-pressed',b.parentNode.dataset.k==='mode'?b.dataset.v===mode:+b.dataset.v===n)); draw();
    m.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.v){ b.parentNode.dataset.k==='mode'?mode=b.dataset.v:n=+b.dataset.v; SND.hit(0); draw(); } else if(b.className==='no') shut(); else invite(p,mode,n); };
  }
  async function invite(p,mode,n){
    if(!joined) return toast('아직 연결 중이야. 잠깐 뒤에 다시 눌러줘');
    const id=rid(),a=rid(); M={id,a,mode,n,p}; track(); SND.wake();
    const m=sheet(`<h2>기다리는 중</h2><p class="who"></p><div class="wait"><i></i></div><div class="btns"><button class="no">취소</button></div>`); m.querySelector('.who').textContent=`${p.nick}의 대답을 기다려. ${MODES[mode][0]}, ${n}판`;
    m.onclick=e=>{ if(e.target.closest('.no')){ say(p.id,'cancel',{id}); M=null; shut(); track(); } };
    timer=setTimeout(()=>{ if(M?.id===id){ say(p.id,'cancel',{id}); M=null; shut(); track(); toast(p.nick+' 쪽에서 대답이 없어'); } },30000);
    say(p.id,'invite',{id,v:V,mode,n,commit:await sha(a),nick:playerNick,hero:game.hero,job:game.look});
  }
  function asked(q){
    const nick=String(q.nick||'누군가').slice(0,12),mode=MODES[q.mode]?q.mode:'luck',n=[3,5,7].includes(q.n)?q.n:3;
    if(q.v!==V) return say(q.from,'decline',{id:q.id,why:'ver'}); if(D||M||inv) return say(q.from,'decline',{id:q.id,why:'busy'});
    inv={id:q.id,from:q.from,commit:String(q.commit),mode,n,nick,hero:HEROES.some(h=>h.id===q.hero)?q.hero:null,job:look(q.hero,q.job)}; track(); stopAuto(); SND.big(); buzz([60,40,60]);
    const m=sheet(`<h2>대결 신청이 왔어!</h2><div class="vs-face">${inv.hero?heroArt(inv.job,2):''}</div><p class="who"></p><p class="mode"><b>${MODES[mode][0]} · ${n}판</b><br><small>${MODES[mode][1]}</small></p><div class="btns"><button class="no">거절</button><button class="go">승인</button></div>`);
    m.querySelector('.who').textContent=nick+'의 도전이야';
    m.onclick=async e=>{ const b=e.target.closest('button'); if(!b||!inv) return; if(b.className==='no'){ say(inv.from,'decline',{id:inv.id}); inv=null; shut(); track(); }
      else { SND.wake(); inv.b=rid(); inv.build=build(); say(inv.from,'accept',{id:inv.id,b:inv.b,build:inv.build,hero:game.hero,nick:playerNick}); m.querySelector('.btns').innerHTML='<span>시작하는 중...</span>'; const id=inv.id; timer=setTimeout(()=>{ if(inv?.id===id){ inv=null; shut(); track(); toast('연결이 끊겼어'); } },9000); } };
    const id=q.id; clearTimeout(timer); timer=setTimeout(()=>{ if(inv?.id===id&&!inv.b){ say(inv.from,'decline',{id,why:'late'}); inv=null; shut(); track(); } },28000);
  }
  async function receive(ev,q){
    if(ev==='invite') return asked(q);
    if(ev==='cancel'&&inv?.id===q.id){ inv=null; shut(); track(); return toast('상대가 신청을 취소했어'); }
    if(ev==='decline'&&M?.id===q.id){ const w={busy:'지금 다른 대결 중이야',ver:'상대 게임이 옛 버전이야. 새로고침하면 돼',late:'대답이 없었어'}[q.why]||'거절했어'; toast(`${M.p.nick}: ${w}`); M=null; shut(); track(); return; }
    if(ev==='accept'&&M?.id===q.id&&/^[0-9a-f]{24}$/.test(q.b)){ const mine=build(),x=M; M=null; say(q.from,'start',{id:x.id,a:x.a,build:mine}); return begin({id:x.id,mode:x.mode,n:x.n,opp:{id:q.from,nick:x.p.nick,hero:HEROES.some(h=>h.id===q.hero)?q.hero:null},seed:x.a+q.b,host:true,mine,theirs:clean(q.build)}); }
    if(ev==='start'&&inv?.id===q.id&&inv.b){ if(await sha(String(q.a))!==inv.commit){ say(q.from,'leave',{id:q.id}); inv=null; shut(); track(); return toast('상대가 보낸 값이 맞지 않아서 취소했어'); }
      const x=inv; inv=null; return begin({id:x.id,mode:x.mode,n:x.n,opp:{id:x.from,nick:x.nick,hero:x.hero},seed:q.a+x.b,host:false,mine:x.build,theirs:clean(q.build)}); }
    if(!D||D.id!==q.id) return;
    if(ev==='spin') theirSpin(q.v); if(ev==='leave') gone(q.from);
  }

  // ── 대결 화면
  const pose=(id,k,flip)=>`<i class="pose" style="--g:${LOOKS.findIndex(h=>h.id===id)};--k:${k};--f:${flip?-1:1}"></i>`;
  async function begin(d){
    shut(); stopAuto(); WATCH.close(); D=d; track(); const h=await sha(d.seed),h2=await sha(d.seed+'2'),me=clean(d.mine); if(D!==d) return;
    // 신청자가 첫 번째 줄기를 쓴다. 양쪽에서 같은 조합이 된다
    d.A={k:'a',id:cid,nick:playerNick,hero:game.hero||'rose',look:look(game.hero||'rose',game.look),rounds:simulate(d.host?h:h2,d.mode,me,d.n),pow:power(d.mode,me,d.n),i:0,sum:0,busy:false};
    d.B={k:'b',id:d.opp.id,nick:d.opp.nick,hero:d.opp.hero||'rose',look:look(d.opp.hero||'rose',d.theirs.job4||d.theirs.job3||d.theirs.job),rounds:simulate(d.host?h2:h,d.mode,d.theirs,d.n),pow:power(d.mode,d.theirs,d.n),i:0,sum:0,busy:false,queue:[]};
    d.A.seed=d.host?h:h2; d.B.seed=d.host?h2:h; d.A.b=me; d.B.b=d.theirs; for(const s of [d.A,d.B]) s.ch=[];
    let el=$('duel'); if(!el){ el=document.createElement('div'); el.id='duel'; document.body.appendChild(el); }
    const side=s=>`<div class="ds ${s.k}"><div class="dh">${pose(s.look,s.k==='a'?4:4,s.k==='b')}</div><b class="dn"></b><div class="dsum">0</div><div class="dg" style="--n:${s.rounds[0].grid.length}"></div><div class="dr">${'<span>-</span>'.repeat(d.n)}</div></div>`;
    el.innerHTML=`<div class="dtop"><b>${MODES[d.mode][0]}</b><span>${d.n}판 합계로 승부</span></div><div class="dpow">${[d.A,d.B].map(s=>`<span>공격력 <b>${fmtS(s.pow[0])}~${fmtS(s.pow[1])}</b></span>`).join('')}</div><div class="dbar"><i></i></div><div class="dstage">${side(d.A)}${side(d.B)}</div><div class="dmsg">준비됐으면 돌려!</div><div class="dbtn"><button class="quit">나가기</button><button class="dspin"></button><div id="dchg" class="hidden"><b></b><canvas width="100" height="13"></canvas><small></small></div></div>`; label(d);
    for(const s of [d.A,d.B]){ s.el=el.querySelector('.'+s.k); s.el.querySelector('.dn').textContent=s.nick; const g=s.el.querySelector('.dg'),n=s.rounds[0].grid.length; g.innerHTML='<span class="cell"></span>'.repeat(n*n); s.cells=[...g.children]; const r=s.rounds[0]; s.cells.forEach(c=>c.innerHTML=ico(FRUITS[Math.floor(Math.random()*4)])); }
    const sb=el.querySelector('.dspin'),c=chgFor(d.mode,me); sb.onclick=()=>{ if(!holdSkip) mySpin(); }; sb.oncontextmenu=e=>e.preventDefault();
    if(c) sb.onpointerdown=e=>{ if(e.button) return; holdSkip=false; clearTimeout(holdWait); holdWait=setTimeout(()=>{ if(D===d&&!d.over&&!d.A.busy&&d.A.i<d.n&&!hold) chgRun(c,$('dchg'),sb,mySpin); },190); };
     el.querySelector('.quit').onclick=async()=>{ if(D?.over||await ask({title:'대결을 그만둘까?',text:'지금 나가면 진 걸로 끝나.',ok:'나가기',danger:true})) leave(); };
    fit(); addEventListener('resize',fit); SND.big(); buzz([40,30,80]); nudge();
  }
  function fit(){ if(!D) return; for(const s of [D.A,D.B]){ const w=s.cells[0].clientWidth,r=devicePixelRatio||1,k=Math.max(1,Math.floor((w-2)*r/16)/2); s.el.style.setProperty('--sym',32*k/r+'px'); } }
  function nudge(){ clearTimeout(timer); const d=D; timer=setTimeout(()=>{ if(D===d&&!d.over&&d.A.i<d.n){ $('duel').querySelector('.dmsg').textContent='너무 오래 걸려서 대신 돌렸어'; mySpin(null); } },20000); }
  const label=d=>{ const b=$('duel').querySelector('.dspin'),c=chgFor(d.mode,d.A.b); b.innerHTML=d.A.i>=d.n?'끝!':'SPIN'+(c?`<small>꾹 눌러 ${c.name}</small>`:''); };
  function mySpin(v){ const d=D; if(!d||d.over||d.A.busy||d.A.i>=d.n) return; v=chgOk(chgFor(d.mode,d.A.b),v); SND.wake(); say(d.B.id,'spin',{id:d.id,i:d.A.i,v}); roll(d,d.A,v); nudge(); }
  const top=(c,v)=>c.t==='sweet'?v===2:c.t==='hold'?v>=3:v>=2;
  function theirSpin(v){ const d=D; if(!d||d.B.i+d.B.queue.length+(d.B.busy?1:0)>=d.n) return; d.B.queue.push(v); drain(d); }
  async function drain(d){ if(d.B.busy) return; while(D===d&&d.B.queue.length) await roll(d,d.B,d.B.queue.shift()); }
  async function roll(d,s,v){
    s.busy=true; const cc=chgFor(d.mode,s.b); v=chgOk(cc,v);
    if(v!==null){ s.ch[s.i]=v; s.rounds=simulate(s.seed,d.mode,s.b,d.n,s.ch); const p=FX.center(s.el.querySelector('.dh')),t=top(cc,v); say_(d,`${s.nick}: ${cc.name} ${t?'완벽!':cc.t==='hold'?v+'칸':cc.t==='spin'?'×'+v:v?'좋아! ×1.2':'실패'}`); if(t){ FX.ring(...p,120,'#ffe07a'); FX.burst(...p,18,'#ffe07a',320); if(s===d.A){ SND.chime(3); buzz([20,20,60]); } } }
     const r=d&&s.rounds[s.i],n=r.grid.length,pool=Object.keys(r.tiers).filter(x=>r.grid.flat().includes(x)||FRUITS.includes(x)),art=id=>ico(r.tiers[id]?id+'@'+r.tiers[id]:id); const btn=$('duel').querySelector('.dspin'); if(s===d.A) btn.disabled=true;
    if(r.skill){ s.el.classList.add('sk'); setPose(s,0); if(s===d.A) SND.riser(.5); say_(d,`${s.nick}: ${(LOOKS.find(h=>h.id===s.look).skill||'필살기')}!`); await delay(FX.calm?100:520); }
    s.cells.forEach(c=>c.className='cell roll'); const t0=performance.now(),stop=c=>520+c*190; let done=0;
    await new Promise(res=>{ const id=setInterval(()=>{ const t=performance.now()-t0; for(let c=done;c<n;c++){ if(t>=stop(c)||FX.calm){ for(let y=0;y<n;y++){ const x=s.cells[y*n+c]; x.className='cell'; x.innerHTML=art(r.grid[y][c]); } done=c+1; if(s===d.A) SND.stop(c); } else for(let y=0;y<n;y++) s.cells[y*n+c].innerHTML=ico(pool[Math.floor(Math.random()*pool.length)]); } if(done>=n){ clearInterval(id); res(); } },55); });
    if(D!==d) return; r.cells.forEach(([y,c])=>s.cells[y*n+c].classList.add('win')); s.sum+=r.t; const o=s===d.A?d.B:d.A;
    const pip=s.el.querySelectorAll('.dr span')[s.i]; pip.textContent=fmt(r.t); pip.className=r.t>=1000?'hot':r.t?'on':''; s.el.querySelector('.dsum').textContent=fmt(s.sum);
    if(r.t){ hit(s,o,r.t); } else { if(s===d.A) SND.miss(); setPose(s,4); }
    bar(d); s.i++; await delay(r.t?620:300); s.el.classList.remove('sk'); setPose(s,4); s.busy=false; if(D!==d) return;
    if(s===d.A){ btn.disabled=d.A.i>=d.n; label(d); }
    if(d.A.i>=d.n&&d.B.i>=d.n) finish(d); else if(d.A.i>=d.n) say_(d,d.B.nick+' 차례 기다리는 중'); else say_(d,d.B.i>d.A.i?'상대가 앞서 돌리고 있어':'계속 돌려!');
  }
  const say_=(d,t)=>{ if(D===d) $('duel').querySelector('.dmsg').textContent=t; };
  const setPose=(s,k)=>s.el.querySelector('.pose').style.setProperty('--k',k);
  function hit(s,o,t){ setPose(s,1); s.el.querySelector('.dh').animate(FX.calm?[]:[{transform:'none'},{transform:`translateX(${s.k==='a'?-6:6}px)`,offset:.2},{transform:`translateX(${s.k==='a'?26:-26}px)`,offset:.45},{transform:'none'}],{duration:420,easing:'steps(7)'}); const big=t>=1000; SND.hitHeavy(big?2:0,s.k==='a'?1:.5); if(s.k==='a') buzz(big?[60,20,60]:20);
    setTimeout(()=>{ const h=o.el.querySelector('.dh'); h.classList.remove('ouch'); void h.offsetWidth; h.classList.add('ouch'); const [x,y]=FX.center(h); FX.burst(x,y,big?34:12,s.k==='a'?'#ffe07a':'#ff8a9c',big?460:260); if(big){ FX.ring(x,y,130); FX.quake(); } const e=document.createElement('b'); e.className='dd'+(big?' big':''); e.textContent='-'+fmt(t); h.appendChild(e); setTimeout(()=>e.remove(),800); },170); }
  function bar(d){ const a=d.A.sum,b=d.B.sum; $('duel').querySelector('.dbar i').style.width=(a+b?Math.max(6,Math.min(94,a/(a+b)*100)):50)+'%'; }
  async function finish(d,why){
    if(d.over) return; d.over=true; clearTimeout(timer); await delay(500); if(D!==d) return;
    const w=why?1:Math.sign(d.A.sum-d.B.sum),W=w>=0?d.A:d.B,L=w>=0?d.B:d.A; game.duelEnd(d.mode,w);
    if(w){ setPose(W,0); if(!FX.calm){ SND.riser(.45); await delay(480); } setPose(W,W.hero==='mint'?1:2); SND.slash(1); SND.hitHeavy(2); SND.boom(); FX.quake(); const [x,y]=FX.center(L.el.querySelector('.dh')); FX.burst(x,y,46,'#ffe07a',560); FX.ring(x,y,220); FX.light(x,y); L.el.classList.add('lose'); W.el.classList.add('winner'); await delay(700); }
    if(D!==d) return; w>0?SND.jackpot():w<0?SND.over():SND.big(); if(w>0){ FX.fountain(40); buzz([80,40,160]); quest('duel1'); }
    checkQuests(); persist(true); const el=$('duel'); el.querySelector('.dmsg').innerHTML=`<b class="res ${w>0?'w':w<0?'l':''}">${w>0?'승리!':w<0?'패배':'무승부'}</b><small>${why||`${fmt(d.A.sum)} 대 ${fmt(d.B.sum)}`} · ${MODES[d.mode][0]} 전적 ${(a=>`${a[0]}승 ${a[1]}패`)(game.duelBy[d.mode]||[0,0])}</small>`;
    el.querySelector('.dbtn').innerHTML=`<button class="quit">나가기</button>${why?'':'<button class="again">다시 붙기</button>'}`; el.querySelector('.quit').onclick=leave; const ag=el.querySelector('.again'); if(ag) ag.onclick=()=>{ const p=people[d.B.id]; leave(); p?invite(p,d.mode,d.n):toast('상대가 나갔어'); };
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
      for(const p of L.slice(0,30)){ const r=document.createElement('div'); r.className='lob'; r.innerHTML=`<span class="rank-face">${p.hero?heroArt(p.hero):''}</span><span class="ln"><b></b><small>${p.busy?'대결 중':p.floor+'층 도전 중'}</small></span><button class="see" ${p.see?'':'disabled'}>관전</button><button class="vs" ${p.busy?'disabled':''}>대결</button>`; r.querySelector('.ln b').textContent=p.nick; r.querySelector('.vs').onclick=()=>choose(p); r.querySelector('.see').onclick=()=>WATCH.open(p); box.appendChild(r); } };
    onList=draw; draw();
  }
  setInterval(track,5000);
  return {net:{cid,say,sheet,shut,choose,people:()=>people,track:()=>track(),peek:t=>{ peek=t; }},renick(){ meta={}; track(); },connect,lobby,simulate,clean,get on(){ return !!D; },online:n=>Object.values(people).some(p=>p.nick===n)};
})();
