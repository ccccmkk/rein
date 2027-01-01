// 관전하기. 대결과 같은 실시간 방송을 쓴다. 보는 사람이 있을 때만 판 상황을 보낸다 (DB에 저장하지 않음).
// 받은 값은 아는 이름과 숫자만 쓰고, 글자는 textContent로만 넣는다.
const WATCH=(()=>{
  const N=DUEL.net,CHEER=['나이스!','대박!','힘내!','가즈아!'],num=(v,max=Infinity)=>Math.max(0,Math.min(max,+v||0));
  const face=id=>LOOKS.findIndex(h=>h.id===id),shown=id=>{ const e=$(id); return e&&!e.classList.contains('hidden'); };
  let allow=true,fans=new Map(),last='',W=null;
  try{ allow=localStorage.getItem('rein_watch')!=='0'; }catch(e){}
  const nickOf=k=>N.people()[k]?.nick||'누군가';

  // ── 보여 주는 쪽
  const cast=(ev,p)=>{ if(fans.size) N.say('w:'+N.cid,ev,p); };
  const doing=()=>document.hidden?'잠깐 자리를 비웠어':DUEL.on?'대결하는 중':W?'다른 사람 관전하는 중':!game.hero?'캐릭터 고르는 중':game.jobPick||shown('jobup')?'전직 고르는 중':shown('milestone-modal')?'전리품 고르는 중':shown('run-modal')?'다음 판 준비하는 중':shown('gacha')?'유물 뽑는 중':!shown('slot-view')?'강화하거나 랭킹 보는 중':'';
  const tiersOf=g=>Object.fromEntries([...new Set(g.flat())].map(s=>[s,game.symTier(s)]));
  const state=()=>({look:game.hero?game.look:null,floor:game.floor,mon:MON_ART.indexOf(game.monster[0]),name:game.monster[1],boss:!!game.boss,win:game.floorWin,goal:game.target,left:game.spinsLeft,coin:game.balance,bet:game.bet,place:game.place,grid:game.grid,tiers:tiersOf(game.grid),say:doing(),fans:fans.size,bd:game.hero?buildOf():null});
  function tick(force){ if(!fans.size||(game.spinning&&!force)) return; const s=state(),j=JSON.stringify(s); if(j===last&&!force) return; last=j; cast('w_st',{s}); }
  function badge(){ let b=$('eye'); if(!fans.size){ b?.remove(); return; } if(!b){ b=document.createElement('button'); b.id='eye'; b.type='button'; b.onclick=fanSheet; $('grid-area').appendChild(b); } b.innerHTML='<svg viewBox="0 0 11 7" width="22" height="14" shape-rendering="crispEdges" aria-hidden="true"><path fill="#fff7cf" d="M3 0h5v1h2v1h1v3h-1v1H8v1H3V6H1V5H0V2h1V1h2z"/><path fill="#24568c" d="M4 1h3v1h1v3H7v1H4V5H3V2h1z"/><path fill="#0c080e" d="M5 2h2v3H5z"/></svg><span></span>'; b.lastChild.textContent=fans.size; b.setAttribute('aria-label',`관전 ${fans.size}명`); }
  function drop(k){ if(fans.delete(k)){ badge(); tick(true); } }
  function setAllow(v){ allow=v; try{ localStorage.setItem('rein_watch',v?'1':'0'); }catch(e){} if(!v){ cast('w_no',{why:'off'}); fans.clear(); badge(); } N.track(); toast(v?'이제 다른 사람이 내 판을 볼 수 있어':'관전을 껐어'); }
  function fanSheet(){
    const m=N.sheet('<h2>내 판을 보는 사람</h2><p class="who"></p><div class="btns"><button class="no">관전 끄기</button><button class="go">닫기</button></div>'); m.querySelector('.who').textContent=[...fans.keys()].map(nickOf).join(', ');
    m.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; N.shut(); if(b.className==='no') setAllow(false); };
  }
  function cheer(host,nick,i){ if(!CHEER[i]||!host) return; const L=host.querySelectorAll('.cheer'); if(L.length>3) L[0].remove(); const e=document.createElement('div'); e.className='cheer'; e.style.setProperty('--x',8+Math.floor(Math.random()*40)+'%'); e.textContent=`${nick}: ${CHEER[i]}`; host.appendChild(e); setTimeout(()=>e.remove(),2200); }
  setInterval(()=>{ const t=Date.now(); for(const [k,f] of fans) if(t-f.t>32000) drop(k); tick(); },1000);
  document.addEventListener('visibilitychange',()=>tick());
  // 화면 가득 나오는 장면은 보는 쪽에서도 똑같이 튼다
  const play=SKILL.play; SKILL.play=(id,tier,o={})=>{ cast('w_fx',{hero:id,tier,kind:o.kind||'',look:o.look,w:id===game.hero&&(!o.look||o.look===game.look)?wRow():-1,mon:o.mon,total:o.total||0,win:!!o.win,cut:!!o.cut}); return play(id,tier,o); };

  // ── 보는 쪽
  function open(p){
    if(!p||W||DUEL.on) return; stopAuto(); SND.wake(); N.shut();
    const el=document.createElement('div'); el.id='watch'; document.body.appendChild(el);
    el.innerHTML=`<div class="dtop"><b class="wn"></b><span class="wf"></span></div><div class="ws"><i class="pose" style="--g:0;--k:4;--f:1"></i><i class="wm"></i><div class="wfl"><b></b><span></span></div></div><div class="whp"><i></i><span></span></div><div class="wr">연결하는 중</div><div class="wgb"><div class="dg"></div><div class="wsay"></div></div><div class="wi"><span>코인 <b></b></span><span>베팅 <b></b></span><span>남은 스핀 <b></b></span></div><div class="wc">${CHEER.map((c,i)=>`<button data-i="${i}">${c}</button>`).join('')}</div><div class="dbtn"><button class="quit">나가기</button><button class="chat-open">채팅</button><button class="again">대결 신청</button></div>`;
    W={id:p.id,nick:p.nick,el,q:[],on:false,cells:[],n:0,s:null,at:Date.now(),ch:0}; N.peek('w:'+p.id); el.querySelector('.wn').textContent=p.nick;
    traitTap(el.querySelector('.ws .pose'),()=>{ if(W?.s) traitSheet(W.s.look,W.nick,{b:W.s.bd}); }); el.querySelector('.quit').onclick=()=>close(); el.querySelector('.chat-open').onclick=()=>CHAT.toggle(); CHAT.badge(); el.querySelector('.again').onclick=()=>{ const q=N.people()[p.id]; if(!q||q.busy) return toast('지금은 신청할 수 없어'); close(); N.choose(q); };
    el.querySelector('.wc').onclick=e=>{ const b=e.target.closest('button'); if(!b||!W||Date.now()-W.ch<1500) return; W.ch=Date.now(); SND.hit(0); N.say(W.id,'w_ch',{i:+b.dataset.i}); };
    const ping=()=>{ if(W?.id!==p.id) return clearInterval(W0); N.say(p.id,'w_in'); if(Date.now()-W.at>35000) end('연결이 끊겼어'); },W0=setInterval(ping,10000); W.t=W0; ping(); addEventListener('resize',fit); N.track();
  }
  function close(why){ const w=W; if(!w) return; W=null; $('trait')?.remove(); clearInterval(w.t); removeEventListener('resize',fit); N.peek(null); N.say(w.id,'w_out'); w.el.remove(); if(CHAT.on) CHAT.toggle(); SKILL.place(game.place); N.track(); if(why) toast(why); }
  function end(t){ if(!W||W.end) return; W.end=true; clearInterval(W.t); W.q=[]; put('.wsay',t); W.el.querySelector('.wsay').classList.add('on'); W.el.querySelectorAll('.wc button,.again').forEach(b=>b.disabled=true); }
  const put=(s,t)=>{ const e=W.el.querySelector(s); if(e.textContent!==String(t)) e.textContent=t; };
  const okGrid=g=>Array.isArray(g)&&[3,4,5,6].includes(g.length)&&g.every(r=>Array.isArray(r)&&r.length===g.length&&r.every(s=>Object.hasOwn(SYM,s)));
  const art=(id,t)=>{ const k=Math.floor(num(t?.[id],9)); return ico(k?id+'@'+k:id); };
  function board(g,t){ const n=g.length,d=W.el.querySelector('.dg'); if(n!==W.n){ W.n=n; d.style.setProperty('--n',n); d.innerHTML='<span class="cell"></span>'.repeat(n*n); W.cells=[...d.children]; fit(); } g.flat().forEach((s,i)=>{ W.cells[i].className='cell'; W.cells[i].innerHTML=art(s,t); }); }
  function fit(){ if(!W?.cells.length) return; const b=W.el.querySelector('.wgb'),d=b.firstChild; d.style.width=Math.min(b.clientWidth-20,b.clientHeight-4,420)+'px'; const r=devicePixelRatio||1,k=Math.max(1,Math.floor((W.cells[0].clientWidth-2)*r/16)/2); d.style.setProperty('--sym',32*k/r+'px'); }
  function hp(win,goal){ const h=Math.max(0,goal-win); W.el.querySelector('.whp i').style.width=(goal?h/goal*100:0)+'%'; put('.whp span',`체력 ${fmtS(h)} / ${fmtS(goal)}`); }
  function paint(s,keep){
    const e=W.el,g=face(s.look),p=Math.floor(num(s.place,18)),pose=e.querySelector('.pose'); pose.style.visibility=g<0?'hidden':''; if(g>=0) pose.style.setProperty('--g',g); setK(4);
    const m=Math.floor(num(s.mon,MON_ART.length-1)),mo=e.querySelector('.wm'); mo.style.setProperty('--m',m); mo.className='wm'+(s.boss===true?' boss':'');
    if(W.place!==p){ W.place=p; e.style.setProperty('--st',`url("${new URL(`img/z/s${p}.png?v=95`,document.baseURI).href}")`); e.style.setProperty('--sy',p===8?'-324px':p>14?'-388px':'-416px'); SKILL.place(p); }
    put('.wfl b',Math.floor(num(s.floor,99999))+'층'); put('.wfl span',String(s.name||'').slice(0,14)); hp(num(s.win),num(s.goal)); put('.wf',`관전 ${Math.max(1,Math.floor(num(s.fans,99)))}명`);
    const I=e.querySelectorAll('.wi b'); I[0].textContent=fmtS(num(s.coin)); I[1].textContent=fmtS(num(s.bet)); I[2].textContent=Math.floor(num(s.left,9999));
    const t=String(s.say||'').slice(0,24); put('.wsay',t); e.querySelector('.wsay').classList.toggle('on',!!t);
    if(okGrid(s.grid)&&(!keep||s.grid.length!==W.n)) board(s.grid,s.tiers);
    if(!W.s) put('.wr','다음 스핀을 기다리는 중'); W.s=s;
  }
  const setK=k=>W.el.querySelector('.pose').style.setProperty('--k',k);
  async function run(w){ // 온 순서대로 튼다. 밀리면 짧게 넘긴다
    if(w.on) return; w.on=true;
    try{ while(W===w&&w.q.length){ const [ev,p]=w.q.shift(),quick=w.q.length>4||document.hidden||FX.calm;
      if(ev==='w_st') paint(p.s,w.shown); 
      if(ev==='w_sp'&&okGrid(p.grid)) await roll(w,p,quick);
      if(ev==='w_hit') await hit(w,p,quick);
      if(ev==='w_fx'&&!quick) await scene(p); } }catch(e){ console.warn(e); }
    w.on=false; if(W===w&&w.q.length) run(w);
  }
  async function roll(w,p,quick){
    w.shown=true; put('.wr','스핀!'); setK(4); if(w.n!==p.grid.length) board(p.grid,p.tiers); if(quick) return board(p.grid,p.tiers);
    const n=w.n,pool=[...new Set([...p.grid.flat(),...FRUITS])]; w.cells.forEach(c=>c.className='cell roll'); const t0=performance.now(); let done=0;
    await new Promise(res=>{ const id=setInterval(()=>{ if(W!==w){ clearInterval(id); return res(); } const t=performance.now()-t0; for(let c=done;c<n;c++) for(let y=0;y<n;y++){ const x=w.cells[y*n+c]; if(t>=520+c*150){ x.className='cell'; x.innerHTML=art(p.grid[y][c],p.tiers); if(y===n-1){ done=c+1; SND.stop(c); } } else x.innerHTML=ico(pool[Math.floor(Math.random()*pool.length)]); } if(done>=n){ clearInterval(id); res(); } },60); });
  }
  async function hit(w,p,quick){
    if(okGrid(p.grid)) board(p.grid,p.tiers); const n=w.n,t=num(p.total),goal=num(p.goal),big=goal?t/goal:0;
    if(!t){ put('.wr','꽝'); if(!quick){ SND.miss(); await delay(260); } return; }
    for(const c of Array.isArray(p.cells)?p.cells.slice(0,100):[]) if(Array.isArray(c)) w.cells[c[0]*n+c[1]]?.classList.add('win');
    put('.wr','+'+fmt(t)); const cb=Math.min(99,Math.floor(num(p.n))); if(cb>0) w.el.querySelector('.wr').insertAdjacentHTML('beforeend',` <i class="cmb">${cb}콤보</i>`); hp(num(p.win),goal); if(quick) return;
    setK(1); const m=w.el.querySelector('.wm'); m.classList.remove('hit'); void m.offsetWidth; m.classList.add('hit'); SND.hitHeavy(big>=1?2:big>=.35?1:0); const [x,y]=FX.center(m); FX.burst(x,y,big>=.35?34:14,'#ffe07a',big>=.35?460:260); if(big>=1) FX.ring(x,y,130);
    const e=document.createElement('b'); e.className='dd'+(big>=.35?' big':''); e.textContent='-'+fmtS(t); w.el.querySelector('.ws').appendChild(e); setTimeout(()=>e.remove(),800); await delay(620); if(W===w) setK(4);
  }
  async function scene(p){
    if(!HEROES.some(h=>h.id===p.hero)||!['','ult','kill','fall','over','revive','boss'].includes(p.kind)||!MON_ART.includes(p.mon)) return;
    await play(p.hero,Math.floor(num(p.tier,3)),{kind:p.kind,look:face(p.look)>=0?p.look:p.hero,mon:p.mon,total:num(p.total),win:p.win===true,cut:p.cut===true});
  }

  function recv(ev,p,to){
    if(to===N.cid){
      if(ev==='w_in'){ if(!allow) return N.say(p.from,'w_no',{why:'off'}); const old=fans.get(p.from); if(!old&&fans.size>=20) return N.say(p.from,'w_no',{why:'full'}); fans.set(p.from,{t:Date.now(),c:old?.c||0}); if(!old){ badge(); toast(`${nickOf(p.from)} 관전 시작!`); } return tick(true); }
      if(ev==='w_out') return drop(p.from);
      if(ev==='w_ch'){ const f=fans.get(p.from),i=Math.floor(num(p.i,9)); if(!f||Date.now()-f.c<1000) return; f.c=Date.now(); cheer($('floor'),nickOf(p.from),i); SND.hit(0); return cast('w_ch',{i,nick:nickOf(p.from)}); }
      if(ev==='w_no'&&W?.id===p.from) return close(p.why==='full'?'보는 사람이 꽉 찼어':'관전을 꺼 둔 사람이야');
      return;
    }
    if(!W||p.from!==W.id||W.end) return; W.at=Date.now();
    if(ev==='w_no') return close('상대가 관전을 껐어');
    if(ev==='w_ch') return cheer(W.el.querySelector('.ws'),String(p.nick||'').slice(0,12),Math.floor(num(p.i,9)));
    if(ev==='w_st'&&(!p.s||typeof p.s!=='object')) return;
    W.q.push([ev,p]); if(W.q.length>40) W.q=W.q.slice(-10); run(W);
  }
  return {recv,open,close,setAllow,get allow(){ return allow; },get on(){ return !!W; },get fans(){ return fans.size; },
    left(k){ drop(k); if(W?.id===k) end('상대가 게임을 껐어'); },
    spin(){ if(fans.size) cast('w_sp',{grid:game.grid,tiers:tiersOf(game.grid)}); },
    hit(res,grid){ if(!fans.size) return; let cells=[...res.wins.flatMap(w=>w.cells),...res.scatters.filter(s=>s.pay).map(s=>[s.r,s.c])]; if(res.megaPay) grid.forEach((x,y)=>x.forEach((id,c)=>{ if(id==='mega') cells.push([y,c]); })); cells=[...new Map(cells.map(c=>[c+'',c])).values()]; cast('w_hit',{n:res.wins.filter(w=>!w.two).length,grid,tiers:tiersOf(grid),total:Math.max(0,Math.round(res.total+res.hits.reduce((a,h)=>a+h.add,0))),cells,win:game.floorWin,goal:game.target}); }};
})();
