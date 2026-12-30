// 무한의 탑. 본 게임처럼 SPIN을 눌러 직접 때린다. 스핀은 무제한이고 하루 제한도 없다. 안에서는 성장하지 않고 몬스터 체력만 끝없이 오른다
// 본 판은 건드리지 않는다. game.tw = {f: 최고 층, n: 지금 층, d: 지금 층에 준 피해, r: 보상을 받은 층, h: 오르는 캐릭터, hb: 캐릭터마다 최고 층}. 캐릭터가 바뀌면 1층부터
const TOWER=(()=>{
  const HP=n=>Math.max(10,40*10**(.18*(n-1)));
  const mobOf=n=>n%10===0?(b=>['b_'+b.id,b.name])(BOSSES[(n/10-1)%BOSSES.length]):MONSTERS[Math.floor((n-1)/10)%MONSTERS.length][(n%10)%2];
  let T=null;
  // 지금 판을 그대로 옮긴 대역. 체력 비율로 깎는 힘(처형, 저주)은 통하지 않는다
  function clone(){ const g=new SlotGame(); g.applyState(JSON.parse(JSON.stringify(game.getState()))); g.tower=true; g.pendingMilestone=null; g.jobPick=false; g.hex=[]; g.js={}; g.phx=1; g.freeLeft=0; g.freeSpin=false; g.skillOn=false; g.pendingConsumable=null; g.floorSpins=0;
    Object.defineProperty(g,'target',{get:()=>HP(T.n)}); Object.defineProperty(g,'boss',{value:null}); g.save=()=>{}; return g; }
  function spin(){ const g=T.g,set=()=>{ g.floorWin=Math.min(T.d,HP(T.n)*.999); }; g.balance=Math.max(game.balance,g.bet*10); if(g.floorSpins>=g.spinsMax-1){ g.floorSpins=0; g.js={edge:g.js.edge||0,ghosts:g.js.ghosts||0,inf:g.js.inf}; } g.freeGot=0; set(); g.spin(); const land=g.grid.map(r=>[...r]),ult=g.skillNow,r=g.resolve(); T.s++; T.L.push(r.total); if(T.L.length>100) T.L.shift(); return {r,land,ult}; }
  // 한 스핀에 전리품은 한 번만 굴린다. 여러 층을 한꺼번에 뚫었으면 그 가운데 한 마리 것
  function drop(n){ const r=game.towerDrop(mobOf(n)[0],n%10===0); if(!r) return; if(r.id) T.c.m++; if(r.item) T.c.k++; if(r.look) T.c.c++; T.log.unshift(r); if(T.log.length>4) T.log.pop(); if(r.look) toast(`캐릭터 카드 ${LOOKS.find(l=>l.id===r.look).name} ${r.isNew?'획득!':'경험치 +'+CP_FLOORS+'층'}`); else if(r.wpn) WEAPON.got(r.wpn); else if(r.item) toast(`${CONSUMABLE_ITEMS.find(x=>x.id===r.item).name} 획득!`); else if(r.up) toast(`${CARDOF(r.id).name} 카드 Lv ${r.lv}!`); if(r.id) cardNew.add(r.id); r.look||r.up||r.item?SND.relic():SND.coin(1); drops(); }
  const drops=()=>{ const c=T.c; T.e.querySelector('.tdp').innerHTML=`<span>잡은 몬스터 <b>${c.n}</b></span><span>카드 조각 <b>${c.m}</b></span><span>소모품 <b>${c.k}</b></span>`; T.e.querySelector('.tl').innerHTML=T.log.map(r=>(r.id?`<span>${qIcon(r.id)}${r.n}</span>`:'')+(r.item?`<span>${ico(CONSUMABLE_ITEMS.find(x=>x.id===r.item).e)}</span>`:'')+(r.look?`<span class="c">${faceOf(r.look)}</span>`:'')).join(''); };
  // 체력보다 센 한 방은 다음 보스까지 이어서 뚫는다. 구역을 돌 때는 한 마리씩
  function hit(v){ T.d+=v; if(T.d<HP(T.n)) return 0; const from=T.n; let up=0; if(T.hunt){ T.d=0; T.n=T.n%10===0?T.hunt:T.n+1; up=1; } else while(T.d>=HP(T.n)&&T.n<1500){ T.d-=HP(T.n); T.n++; up++; if((T.n-1)%10===0){ T.d=0; break; } } T.c.n+=up; drop(from+Math.floor(Math.random()*up)); if(T.n>T.best) T.best=T.n; if(T.n>T.mine) T.mine=T.n; return up; }
  const PAY=f=>Math.max(0,f-1)+10*Math.floor(f/10)+30*Math.floor(f/50); // 층마다 1개, 10층마다 10개, 50층마다 30개 더
  function claim(){ const w=game.tw; if(!w) return; const a=w.r||1,n=PAY(w.f)-PAY(a); if(n<=0) return; let u=0; for(let k=Math.floor(a/50)*50+50;k<=w.f;k+=50) if(UNI.earn('rein','tower'+k,'무한의 탑 '+k+'층',100)) u+=100; w.r=w.f; game.shards+=n; if(n<5&&T) return SND.coin(1); toast(`탑 ${w.f.toLocaleString()}층 보상! 별조각 +${n.toLocaleString()}${u?`, 유니코인 +${u}`:''}`); SND.coin(2); }
  const keep=()=>{ if(T){ const p=T.hunt?T.back:T; game.tw={f:Math.max(game.tw?.f||0,T.best),n:p.n,d:p.d,r:game.tw?.r||0,h:game.hero,hb:{...game.tw?.hb,[game.hero]:T.mine}}; claim(); } };
  const $q=s=>T.e.querySelector(s);
  function cell(id,win){ const t=T.g.symTier(id); return `<span${win?' class="win"':''}>${ico(t?id+'@'+t:id)}</span>`; }
  function board(G,win){ const n=G.length,b=$q('.tg'); b.style.gridTemplateColumns=`repeat(${n},minmax(0,1fr))`; b.style.setProperty('--tn',n); b.innerHTML=Array.from({length:n},(_,c)=>`<div class="tc"><div class="tst">${G.map((r,i)=>cell(r[c],win?.has(`${i},${c}`))).join('')}</div></div>`).join(''); }
  function draw(){
    const e=T.e,m=mobOf(T.n),hp=HP(T.n),left=Math.max(0,hp-T.d),avg=T.L.length?T.L.reduce((a,b)=>a+b,0)/T.L.length:0,need=avg?Math.ceil(left/avg):0,g=T.g,u=g.heroInfo?.need||1;
    if(T.shown!==T.n){ T.shown=T.n; const M=$q('.tm'); M.style.setProperty('--m',MON_ART.indexOf(m[0])); M.classList.remove('dead','in'); void M.offsetWidth; M.classList.add('in'); $q('.tf').innerHTML=`<b>${T.n.toLocaleString()}층</b> ${m[1]}`; $q('.tb').textContent=`최고 ${T.mine.toLocaleString()}층`; }
    drops(); $q('.ts').style.setProperty('--bg',`url(${new URL(`img/z/s${Math.floor((T.n-1)/10)%MONSTERS.length}.png?v=75`,document.baseURI).href})`); $q('.th i').style.width=left/hp*100+'%'; $q('.th span').textContent=`${fmtS(left)} / ${fmtS(hp)}`;
    $q('.ti').innerHTML=`<div><span>한 스핀 평균</span><b>${avg?fmtS(avg):'-'}</b></div><div><span>이 몬스터까지</span><b class="${need>300?'far':''}">${need?(need>9999?'만 스핀 넘게':need.toLocaleString()+'스핀쯤'):'-'}</b></div><div><span>돌린 스핀</span><b>${T.s.toLocaleString()}</b></div>`;
    const k=$q('.ul'); k.disabled=!g.skillReady&&!g.skillOn; k.classList.toggle('on',!!g.skillOn); k.innerHTML=g.skillOn?`${g.heroInfo.skill}!<small>다음 스핀에 나가</small>`:g.skillReady?`필살기<small>눌러서 쓰기</small>`:`필살기<small>${Math.min(u,Math.floor(g.charge||0))} / ${u}</small>`;
    $q('.tw').textContent=need>300?'지금 딜로는 오래 걸려. 본 게임에서 더 키워 오면 이어서 오를 수 있어':T.hunt?`${T.hunt}~${T.hunt+9}층만 도는 중. 카드 조각은 2%, 보스는 10%`:'';
  }
  // 한 열씩 굴러 내려온다
  function reel(c,G,ms){ const col=T.e.querySelectorAll('.tc')[c],st=col?.firstChild; if(!st) return Promise.resolve(); const n=G.length,h=col.clientHeight/n,pool=T.g._pool,k=Math.round(ms/60),R=Array.from({length:k},()=>cell(pool[Math.floor(Math.random()*pool.length)].id)).join(''); st.insertAdjacentHTML('afterbegin',G.map(r=>cell(r[c])).join('')+R); for(const x of st.children) x.style.height=h+'px';
    const a=st.animate([{transform:`translateY(${-(k+n)*h}px)`,easing:'cubic-bezier(.3,.05,.45,.98)'},{transform:`translateY(${h*.12}px)`,offset:.92},{transform:'translateY(0)'}],{duration:ms}); if(T.fast) a.updatePlaybackRate(5); T.run.push(a); return a.finished.catch(()=>{}).then(()=>{ if(!T) return; while(st.children.length>n) st.lastChild.remove(); SND.stop(c); buzz(8); }); }
  async function roll(){
    if(!T||T.stop) return; if(T.busy){ T.fast=true; T.run.forEach(a=>a.updatePlaybackRate(5)); return; }
    const me=T; T.busy=true; T.fast=false; T.run=[]; const b=$q('.go'); b.classList.add('busy');
    const {r,land,ult}=spin(),n=land.length; if(T.n0!==n){ T.n0=n; board(land); } $q('.tg').classList.remove('dim'); T.e.querySelectorAll('.win').forEach(x=>x.classList.remove('win'));
    if(!FX.calm){ const q=me.held?.65:1; await Promise.all(land.map((_,c)=>reel(c,land,(380+c*85)*q))); if(T!==me) return; }
    board(land,r.winCells); $q('.tg').classList.toggle('dim',r.winCells.size>0);
    if(ult&&!FX.calm){ await SKILL.play(game.hero,2,{kind:'ult',look:game.look,mon:mobOf(T.n)[0],total:r.total}); if(T!==me) return; }
    const big=r.total>=HP(T.n)-T.d,up=hit(r.total),M=$q('.tm'),h=$q('.ts .girl'),d=document.createElement('em'); d.className='td'+(up?' up':''); d.textContent=r.total?(up>1?`${up}층 돌파!`:'-'+fmtS(r.total)):'꽝'; $q('.ts').appendChild(d); setTimeout(()=>d.remove(),900);
    $q('.tr').innerHTML=r.total?`<b>+${fmtS(r.total)}</b>${r.wins.length?`<span>${r.wins.length}줄</span>`:''}${[...r.boosts].filter(x=>x.m>1).sort((x,y)=>y.m-x.m).slice(0,2).map(x=>`<span>${esc(x.name)} ×${+x.m.toFixed(1)}</span>`).join('')}`:'<b class="no">꽝</b>';
    if(r.total){ h.classList.remove('jab'); void h.offsetWidth; h.classList.add('jab'); M.classList.remove('hit'); void M.offsetWidth; M.classList.add('hit'); if(T.g.weapon) FX.wep(...FX.center(M),T.g.weapon,wTier(T.g.wd.lv)); SND.hit(up?9:4); buzz(up?30:12); if(big){ M.classList.add('dead'); FX.burst(...FX.center(M),up>4?40:22,'#ffd23c',380); } } else SND.deny();
    $q('.th i').style.width=(up?0:Math.max(0,1-T.d/HP(T.n))*100)+'%'; await delay(FX.calm?120:up?(me.held?260:420):me.held?130:220); if(T!==me) return;
    draw(); if(up||T.s%10===0){ keep(); persist(); } b.classList.remove('busy'); T.busy=false; if(T.held&&!T.stop) roll();
  }
  function open(){
    if(T) return; if(!game.hero) return toast('캐릭터를 먼저 골라 줘'); if(game.spinning) return toast('릴이 멈춘 다음에 들어갈 수 있어'); if(!$('run-modal').classList.contains('hidden')||!$('milestone-modal').classList.contains('hidden')) return; stopAuto();
    const w=game.tw||{f:0,n:1,d:0},same=!w.h||w.h===game.hero,name=HEROES.find(h=>h.id===game.hero).name,e=document.createElement('div'); e.id='tower';
    e.innerHTML=`<header><h2>무한의 탑</h2><span class="tb"></span><button class="x" aria-label="나가기">✕</button></header><div class="ts">${heroArt(game.look,0,wRow())}<div class="tm"></div><div class="tf"></div><div class="tl"></div><div class="th"><i></i><span></span></div></div><div class="tg"></div><div class="tr"></div><div class="ti"></div><div class="tdp"></div><p class="tw"></p><footer><div><button class="re">층 고르기</button><button class="ul"></button></div><button class="go">SPIN<small>누르고 있으면 계속 굴려</small></button></footer>`;
    document.body.appendChild(e); T={e,n:same?Math.max(1,w.n||1):1,d:same?Math.max(0,w.d||0):0,best:Math.max(1,w.f||1),mine:Math.max(1,w.hb?.[game.hero]||(w.h?1:w.f)||1),s:0,L:[],log:[],run:[],c:{n:0,m:0,k:0,c:0}}; T.g=clone(); T.n0=T.g.gridSize; board(T.g.grid); drops(); SND.wake(); SND.open(); updateMusic(); draw();
    if(!same) toast(`${name}(으)로 바뀌어서 1층부터 올라가`);
    $q('.x').onclick=close; $q('.re').onclick=()=>T.busy?toast('릴이 멈춘 다음에 골라 줘'):pickZone(); $q('.ul').onclick=()=>{ if(!T.busy&&T.g.skillReady&&!T.g.skillOn){ T.g.useSkill(); SND.bless(); buzz(40); draw(); } };
    const go=$q('.go'),off=()=>{ if(T) T.held=false; clearTimeout(T?.ht); }; go.onpointerdown=ev=>{ ev.preventDefault(); SND.wake(); roll(); T.ht=setTimeout(()=>{ if(T){ T.held=true; if(!T.busy) roll(); } },420); }; go.onpointerup=go.onpointercancel=go.onpointerleave=off; go.onclick=ev=>{ if(!ev.detail) roll(); }; go.oncontextmenu=ev=>ev.preventDefault();
  }
  // 층 고르기. 갖고 싶은 카드가 나오는 구역만 돌거나, 그 층부터 다시 오른다
  function pickZone(){
    const t=T,el=document.createElement('div'); el.className='tz'; SND.open(); const max=Math.ceil(t.mine/10),chip=id=>{ const l=game.cardLv(id),k=game.cards[id]||0,q=CARD_NEED[l]; return `<span class="${q?'':'mx'}">${qIcon(id)}<small>${q?`${k}/${q}`:'완성'}</small></span>`; };
    el.innerHTML=`<div class="sheet runs"><h2>층 고르기</h2><p class="own">여기만 돌기를 고르면 그 열 층에서만 싸워. 오르던 ${(t.hunt?t.back.n:t.n).toLocaleString()}층은 그대로 남아.</p>${t.hunt?'<button class="big-btn bk">이어서 오르기</button>':''}<div class="rbody">${Array.from({length:max},(_,i)=>{ const a=i*10+1; return `<div class="zr${t.hunt===a?' on':''}"><div><b>${a}~${a+9}층</b><small>${ZONES[i%MONSTERS.length][0]}</small></div><i>${[mobOf(a),mobOf(a+1),mobOf(a+9)].map(m=>chip(m[0])).join('')}</i><button data-h="${a}">여기만</button><button data-u="${a}">오르기</button></div>`; }).join('')}</div><button class="big-btn x2">닫기</button></div>`;
    t.stop=true; t.e.appendChild(el); const out=()=>{ el.remove(); t.stop=false; },go=(n,d,h)=>{ if(h&&!t.hunt) t.back={n:t.n,d:t.d}; t.hunt=h; t.n=n; t.d=d; t.L=[]; t.shown=0; out(); keep(); draw(); };
    el.onclick=async e=>{ const b=e.target.closest('button'); if(!b) return; SND.tap(); if(b.classList.contains('x2')) return out(); if(b.classList.contains('bk')) return go(t.back.n,t.back.d,0); if(b.dataset.h) return go(+b.dataset.h,0,+b.dataset.h); if(b.dataset.u&&await ask({title:`${b.dataset.u}층부터 다시 오를까?`,text:'최고 기록은 그대로 남아.',ok:'다시 오르기'})&&T===t){ t.hunt=0; go(+b.dataset.u,0,0); } };
  }
  function close(){ if(!T) return; keep(); const e=T.e; clearTimeout(T.ht); T=null; e.remove(); SND.tap(); persist(true); buildConsumableBar(); updateMusic(); if($('tab-quest').classList.contains('active')) buildQuests(); if($('tab-rank').classList.contains('active')) buildRank(); }
  const card=()=>`<button id="tower-in" type="button"><span class="ta"></span><div><b>무한의 탑</b><small>스핀 무제한. 지금 공격력으로 어디까지 갈까? 카드 조각도 나와</small></div><em>${game.tw?.f>1?game.tw.f.toLocaleString()+'층':'도전'}</em></button>`;
  return {open,close,card,HP,roll,get on(){ return !!T; },_t:()=>T};
})();
