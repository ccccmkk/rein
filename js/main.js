const DEMO=!!globalThis.REIN_DEMO;
const $=id=>document.getElementById(id);
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const store={
  get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } },
  set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} },
};
// 큰 수는 만/억/조로 줄여 쓴다
// 한 칸 뒤로 갈 때마다 1만 배. 항하사, 아승기, 나유타, 불가사의, 무량대수는 한 글자로 줄인다. 그 위는 A, B, C
const UNITS=[...'만억조경해자양구간정재극항아나불무'],unitOf=k=>UNITS[k+3]||(k-=14,k<26?String.fromCharCode(65+k):String.fromCharCode(64+Math.floor(k/26))+String.fromCharCode(65+k%26));
// 이 수의 단위가 어디쯤인지 앞뒤 두 칸과 함께 보여 준다
const unitRow=v=>{ const i=Math.floor(Math.log10(Math.max(1,v))/4)-1; if(i<2) return ''; return `<span class="ur" aria-label="단위 순서">${[-2,-1,0,1,2].map(d=>`${d?'<i>':'<b>'}${unitOf(i+d-3)}${d?'</i>':'</b>'}`).join('<u>&lt;</u>')}</span>`; };
function fmt(n){
  n=Math.round(n); if(!Number.isFinite(n)) return '∞';
  if(n>=1e16){ let k=Math.floor(Math.log10(n)/4)-4; if(n/10**(k*4+16)>=1e4) k++; return (Math.floor(n/10**(k*4+16)*100+1e-6)/100).toLocaleString()+unitOf(k); }
  for(const [u,name] of [[1e12,'조'],[1e8,'억']]) if(n>=u) return (Math.floor(n/u*100)/100).toLocaleString()+name;
  return n>=1e7?Math.floor(n/1e4).toLocaleString()+'만':n.toLocaleString();
}

// 좁은 자리용: 유효숫자 세 자리
const fmtS=n=>fmt(n).replace(/^([\d,]+)\.(\d)(\d?)(\D+)$/,(m,a,b,c,u)=>a.replace(/,/g,'').length>2?a+u:a.length>1?a+(b!=='0'?'.'+b:'')+u:m);
// 도트 아이콘. 이름 끝의 !는 가위표를 겹친 것
function ico(name,cls=''){
  if(name.startsWith('rx_')) return rxIco(name.slice(3)); if(/^[mbh]_/.test(name)) return `<i class="mi sm ${cls}" style="--m:${MON_ART.indexOf(name)}"></i>`;
  const one=(n,c)=>{ const i=SPRITES.indexOf(n); return `<i class="ico ${c}" style="--c:${i%8};--r:${i>>3}"></i>`; };
  return name.endsWith('!')?`<i class="ico2 ${cls}">${one(name.slice(0,-1),'')}${one('cross','')}</i>`:one(name,cls);
}

const game=new SlotGame(),MAIN=game;
game.load();
const fresh=!game.spinCount;
let playerNick=DEMO?'체험판':store.get('rein_nick')||'';

// ── 저장 ──────────────────────────────────────────────
let saveTimer=0,saveFailed=false;
// synced: 서버 기록을 읽고 어느 쪽이 진짜인지 정하기 전에는 서버에 쓰지 않는다
let synced=false,syncing=null,syncAt=0;
// 어느 기록이 더 나중인가. 돌린 횟수는 줄어들지 않으므로 횟수가 많은 쪽이 진짜다. 같으면 저장한 시각을 본다
const ahead=(a,b)=>{ const x=+a.spinCount||0,y=+b.spinCount||0; return x!==y?x>y:(+a.savedAt||0)>(+b.savedAt||0); };
// 이 기기 백업: 10분마다, 판이 바뀔 때, 다른 기록으로 바뀌기 직전에 남긴다
const BK='rein_backup',backups=()=>{ try{ const l=JSON.parse(localStorage.getItem(BK)); return Array.isArray(l)?l:[]; }catch(e){ return []; } };
function backup(force){
  if(DEMO||!game.spinCount) return; const l=backups(),z=l[0]; if(z&&z.nick===playerNick&&z.s.spinCount===game.spinCount) return;
  if(!force&&z&&z.nick===playerNick&&Date.now()-z.t<6e5&&z.s.runNo===game.runNo) return;
  l.unshift({t:Date.now(),nick:playerNick,s:game.getState()}); let keep=l.slice(0,14); while(keep.length) try{ localStorage.setItem(BK,JSON.stringify(keep)); break; }catch(e){ keep.pop(); }
}
// 깬 도전과제 수만큼 당첨금이 1%씩 오른다
const syncQ=()=>{ game.qn=Object.keys(UNI.state.done).filter(k=>k.startsWith('rein:')).length; };
function persist(now){
  syncQ();
  game.save(); backup();
  if(DEMO||!playerNick||holding) return;
  if(!synced){ syncKnownNick(); return; }
  if(now){ clearTimeout(saveTimer); saveTimer=0; return serverSave(); }
  if(!saveTimer) saveTimer=setTimeout(()=>{ saveTimer=0; serverSave(); },4000);
}
async function serverSave(){
  if(!synced) return; const s0=game.getState(),ok=await saveGameState(playerNick,{...s0,uni:UNI.state,pw:pwOf(),...(wiped?{wiped:true}:{})}); if(ok) wiped=false;
  // 서버가 이 기록을 받지 않았으면 (다른 기기에 더 나중 기록이 있다) 다시 맞춘다
  const g=Array.isArray(ok)&&ok[0]?.game_state; if(g&&(+g.spinCount||0)>(+s0.spinCount||0)&&(+g.spinCount||0)>game.spinCount){ synced=false; syncAt=0; syncKnownNick(); }
  if(ok===null&&!saveFailed) toast('서버 저장 실패 (이 기기엔 저장됨)');
  saveFailed=ok===null;
}
document.addEventListener('visibilitychange',()=>{ if(document.hidden&&saveTimer) persist(true); });

// ── 확인창 ────────────────────────────────────────────
// 첫 번째 값이 확인. input이면 입력값을, 취소면 null을 돌려준다
function ask({title,text,ok='확인',cancel='취소',danger,input,word,extra}){
  return new Promise(res=>{
    const m=$('ask');
    m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><h2></h2><p></p>${extra?'<div class="ask-x"></div>':''}${input?'<input id="pin-input" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="숫자 4자리">':word?'<input id="word-input" autocomplete="off" maxlength="12">':''}<div class="btns"><button class="no"></button><button class="${danger?'danger':'go'}"></button></div></div>`;
    m.querySelector('h2').textContent=title;
    m.querySelector('p').textContent=text;
    const [no,yes]=m.querySelectorAll('.btns button'); extra?.(m.querySelector('.ask-x'));
    no.textContent=cancel; yes.textContent=ok;
    if(word){ yes.disabled=true; $('word-input').oninput=e=>{ yes.disabled=e.target.value.trim()!==word; }; }
    const done=v=>{ m.classList.add('hidden'); m.innerHTML=''; res(v); };
    no.onclick=()=>done(input?null:false);
    yes.onclick=()=>{
      if(!input) return done(true);
      const v=$('pin-input').value;
      if(/^\d{4}$/.test(v)) done(v); else { $('pin-input').focus(); toast('숫자 4자리로 입력해줘'); }
    };
    m.classList.remove('hidden');
    if(input) $('pin-input').focus();
  });
}

// ── 닉네임과 서버 기록 ────────────────────────────────
async function pinHash(nick,pin){
  const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('rein|'+nick+'|'+pin));
  return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
}
function useServerState(s,later){
  stopAuto(); backup(true);
  if((s.season||0)<SEASON){ UNI.forget('rein'); s=seasonState(s); } else UNI.merge(s.uni);
  game.applyState(s); game.save(); refreshAll();
  toast('서버 기록을 불러왔어');
  if(!later) afterBoot();
}
let wiped=false;
// 서버와 맞추기. 끝나야 synced가 되고, 실패하면 5초 뒤 저장할 때 다시 한다
function syncKnownNick(boot){
  if(synced||DEMO||!playerNick) return Promise.resolve(); if(syncing) return syncing; if(!boot&&Date.now()-syncAt<5000) return Promise.resolve(); syncAt=Date.now();
  return syncing=(async()=>{
    const me=playerNick,s=await loadGameState(me); if(s===undefined||me!==playerNick) return;
    while(game.spinning) await new Promise(r=>setTimeout(r,200));
    if(s&&(s.season||0)>=SEASON){ UNI.merge(s.uni); if(ahead(s,game)){ synced=true; game.gift=false; useServerState(s,true); return 'server'; } }
    synced=true; if(!s||(s.season||0)<SEASON||ahead(game,s)) persist(true);
  })().finally(()=>{ syncing=null; });
}
async function claimNick(nick){
  const s=await loadGameState(nick); if(s===undefined){ toast('서버에 연결하지 못했어. 잠시 뒤에 다시 해 줘'); return false; }
  if(s){
    if(s.pin){
      const pin=await ask({title:'이미 있는 닉네임',text:`"${nick}"은 PIN으로 잠겨 있어. 본인이면 PIN을 입력해줘.`,ok:'불러오기',cancel:'다른 닉네임',input:true});
      if(pin===null) return false;
      if(await pinHash(nick,pin)!==s.pin){ toast('PIN이 달라'); return false; }
    }else if(!await ask({title:'이미 있는 닉네임',text:`"${nick}" 기록이 있어. 본인 기록이면 이어서 하고, 아니면 다른 닉네임을 써줘.`,ok:'이어서 하기',cancel:'다른 닉네임'})) return false;
  }
  playerNick=nick; store.set('rein_nick',nick); synced=true;
  if(s) useServerState(s,true); else persist(true);
  return true;
}
// 닉네임 바꾸기: 기록, 랭킹, 유물이 그대로 따라간다. PIN은 이름과 묶여 있어서 확인하고 다시 건다
async function changeNick(){
  if(DEMO||!playerNick) return; if(game.spinning||!shut('ask')) return toast('릴이 멈춘 다음에 눌러줘');
  stopAuto(); const m=$('ask'),was=playerNick;
  m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><h2>닉네임 바꾸기</h2><p>기록과 랭킹은 그대로 따라가. 최대 12자.</p><input id="word-input" maxlength="12" autocomplete="off" aria-label="새 닉네임">${game.pin?'<input id="pin-input" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="지금 PIN 4자리">':''}<p class="nerr" role="alert"></p><div class="btns"><button class="no">취소</button><button class="go">바꾸기</button></div></div>`;
  const i=m.querySelector('#word-input'),p=m.querySelector('#pin-input'),er=m.querySelector('.nerr'),go=m.querySelector('.go'); i.value=was; const close=()=>{ m.classList.add('hidden'); m.innerHTML=''; };
  m.querySelector('.no').onclick=close; m.classList.remove('hidden'); i.select();
  const run=async()=>{
    const v=i.value.trim(); if(go.disabled) return; if(!v) return er.textContent='닉네임을 적어 줘'; if(v===was) return close();
    go.disabled=true; er.textContent='확인하는 중...'; const no=t=>{ er.textContent=t; go.disabled=false; SND.deny(); };
    if(p&&await pinHash(was,p.value)!==game.pin) return no('PIN이 달라');
    clearTimeout(saveTimer); saveTimer=0; await serverSave(); const ok=await renameScore(was,v);
    if(ok==='taken') return no('이미 다른 사람이 쓰는 이름이야'); if(!ok) return no('서버에 연결하지 못했어. 잠시 뒤에 다시 해 줘');
    playerNick=v; store.set('rein_nick',v); if(p) game.pin=await pinHash(v,p.value); await persist(true);
    $('player-nick').textContent=v; DUEL.renick?.(); CHAT.renick(was,v); close(); SND.bless(); toast(`이제 ${v}야`); if($('tab-rank').classList.contains('active')) buildRank(); if($('tab-upg').classList.contains('active')) buildUpgradeTab();
  };
  go.onclick=run; i.onkeydown=e=>{ if(e.key==='Enter'&&!e.isComposing) run(); };
}
$('player-nick').onclick=changeNick;
function initNickname(){
  $('player-nick').textContent=playerNick;
  if(DEMO) return afterBoot();
  if(playerNick){ DUEL.connect(); // 서버 기록을 확인한 다음에 시작한다. 늦으면 6초까지만 기다린다
    const lk=$('spin-btn'); lk.disabled=true; let go=false; const start=()=>{ if(go) return; go=true; lk.disabled=false; afterBoot(); };
    setTimeout(start,6000); syncKnownNick(true).then(r=>{ if(go&&r==='server') return afterBoot(); if(synced) pingSeen(playerNick); start(); }); return; }
  const modal=$('nick-modal'),input=$('nick-input'),ok=$('nick-ok');
  modal.classList.remove('hidden'); input.focus();
  const go=async()=>{
    const v=input.value.trim();
    if(!v||ok.disabled) return;
    ok.disabled=true;
    const done=await claimNick(v);
    ok.disabled=false;
    if(!done){ input.select(); return; }
    modal.classList.add('hidden');
    $('player-nick').textContent=playerNick; DUEL.connect();
    afterBoot();
  };
  ok.onclick=go;
  input.onkeydown=e=>{ if(e.key==='Enter'&&!e.isComposing) go(); };
}

// ── 릴 ────────────────────────────────────────────────
const gridEl=$('grid');
let cellEls=[],reelEls=[];
function makeCell(id){
  const el=document.createElement('div');
  el.className='cell'+(SYM[id].special?' sp-'+SYM[id].special:'');
  const t=game.symTier(id);
  el.innerHTML=ico(t?id+'@'+t:id);
  return el;
}
function buildGrid(){
  const n=game.gridSize;
  gridEl.innerHTML=''; gridEl.classList.remove('dim'); reelEls=[]; cellEls=Array.from({length:n},()=>[]);
  for(let c=0;c<n;c++){
    const reel=document.createElement('div'),strip=document.createElement('div');
    reel.className='reel'; strip.className='strip';
    for(let r=0;r<n;r++){ const el=makeCell(game.grid[r][c]); cellEls[r][c]=el; strip.appendChild(el); }
    reel.appendChild(strip); gridEl.appendChild(reel); reelEls.push(reel);
  }
  sizeCells();
  const sel=$('grid-size-sel'); sel.innerHTML='';
  if(game.unlockedGridSizes.size>1&&!game.sizeLock){
    const all=[...game.unlockedGridSizes].sort(),b=document.createElement('button');
    b.className='gs-btn'; b.textContent=n+'×'+n; b.setAttribute('aria-label','그리드 크기 바꾸기');
    b.onclick=()=>{ if(!game.spinning&&game.setGridSize(all[(all.indexOf(n)+1)%all.length])){ buildGrid(); game.save(); } };
    sel.appendChild(b);
  }
}
function sizeCells(){
  gridEl.style.setProperty('--sym','1px');
  const w=reelEls[0]?.clientWidth;
  if(!w) return;
  // 도트 한 칸이 화면 픽셀의 정수배가 되게 맞춘다
  const d=devicePixelRatio||1,k=Math.max(1,Math.floor((w-2)*d/32));
  gridEl.style.setProperty('--sym',32*k/d+'px');
}
addEventListener('resize',sizeCells);

let fast=false,running=[];
function hurry(){ fast=true; running.forEach(a=>a.updatePlaybackRate(7)); }

// 한 열을 돌린다. 아래에 지금 칸, 위에 결과를 두고 위에서 아래로 흘려보낸다
async function rollReel(c,ms,charge){
  if(game.job==='sword') ms*=1-.05*Math.min(8,game.js.edge||0); // 폭주: 검기가 쌓일수록 릴이 빨라진다
  const n=game.gridSize,reel=reelEls[c],strip=reel.firstChild,pool=game._pool;
  const step=cellEls[0][c].offsetHeight+5;
  reel.style.height=n*step-5+'px';
  const count=Math.round(ms/48);
  const frag=document.createDocumentFragment();
  const rnd=()=>makeCell(pool[Math.floor(Math.random()*pool.length)].id);
  frag.appendChild(rnd()); // 멈출 때 살짝 넘치는 만큼을 채우는 칸
  const next=[];
  for(let r=0;r<n;r++){ const w=game.swaps.find(s=>s.r===r&&s.c===c),el=makeCell(w?w.from:game.grid[r][c]); if(game.held.some(([a,b])=>a===r&&b===c)) el.classList.add('held'); next.push(el); frag.appendChild(el); }
  for(let i=0;i<count;i++) frag.appendChild(rnd());
  strip.prepend(frag);
  reel.classList.add('moving');
  const from=-(count+n+1)*step,to=-step;
  const kf=FX.calm?[{opacity:.2,transform:`translateY(${to}px)`},{opacity:1,transform:`translateY(${to}px)`}]
    :[{transform:`translateY(${from}px)`,easing:'cubic-bezier(.3,.05,.45,.98)'},{transform:`translateY(${to+step*.16}px)`,offset:.93,easing:'ease-out'},{transform:`translateY(${to}px)`}];
  const a=strip.animate(kf,{duration:FX.calm?250+c*80:ms,fill:'forwards'});
  if(fast) a.updatePlaybackRate(7);
  running.push(a);
  await a.finished.catch(()=>{});
  running=running.filter(x=>x!==a);
  a.cancel();
  strip.replaceChildren(...next);
  next.forEach((el,r)=>{ cellEls[r][c]=el; el.classList.add('landed'); });
  reel.classList.remove('moving','charge'); reel.style.height='';
  SND.stop(c); buzz(12);
  const b=reel.getBoundingClientRect(); FX.dust(b.left+b.width/2,b.bottom-4,b.width);
}

// 마지막 열만 남았을 때 큰 당첨이 걸려 있는지 본다
function nearWin(){
  const n=game.gridSize,g=game.grid;
  let mega=0; for(let r=0;r<n;r++) for(let c=0;c<n-1;c++) if(g[r][c]==='mega') mega++;
  if(mega>=2) return true;
  const same=(a,b)=>{ const t=a==='wild'?b:a; return (a===b||a==='wild'||b==='wild')&&(t==='wild'||(!SYM[t].special&&SYM[t].val>=40)); };
  for(let r=0;r<n;r++) for(const d of [-1,0,1]){
    const r2=r+d,r3=r+2*d;
    if(r2<0||r2>=n||r3<0||r3>=n) continue;
    if(same(g[r][n-3],g[r2][n-2])) return true;
  }
  return false;
}

// 고르거나 봐야 할 것이 남아 있으면 스핀을 막는다. 막지 않으면 다음 층을 깨면서 아직 못 고른 전리품이 덮인다
let clearing=false;
const shut=id=>$(id).classList.contains('hidden');
function waiting(){
  clearTimeout(autoTimer);
  if(CHAT.on||clearing||falling||!shut('run-modal')||!shut('gacha')||!shut('ask')||!shut('milestone-modal')||document.getElementById('skillfx')||$('spin-btn').disabled){ if(autoOn) autoTimer=setTimeout(doSpin,600); return true; }
  if(game.jobPick||(game.augDue&&game.floorState==='play')){ nextPick(()=>game.pendingMilestone!=null&&showMilestoneModal(game.pendingMilestone)); return true; }
  if(game.pendingMilestone!=null){ showMilestoneModal(game.pendingMilestone); return game.pendingMilestone!=null; }
  if(game.floorState==='clear'){ clearFloor(); return true; }
  if(game.floorState==='fail'){ offerRevive(true); return true; }
  return false;
}
async function doSpin(){
  if(game.spinning){ hurry(); return; }
  if(waiting()) return;
  game.fitBet(); updateBet();
  if(!game.canSpin()&&!aid()){ SND.deny(); if(game.broke) endRun(); return; }
  game.spinning=true; fast=false;
  $('spin-btn').classList.add('busy'); $('spin-btn').textContent='STOP';
  gridEl.classList.remove('dim');
  cellEls.flat().forEach(c=>c.classList.remove('win','win-flash','landed'));
  $('win-lines').innerHTML=''; jackKill=sceneShown=false;
  setResult('','');
  if(game.activatePendingConsumable()) buildConsumableBar();
  const edge0=game.js.edge||0,ghost0=game.js.ghosts||0; SKILL.fresh();
  const tw0=game.balance,{wasFree}=game.spin(); if(game.tower) game.balance=tw0; WATCH.spin();
  if(wasFree) setResult('무료 스핀','');
  updateBalance(); updateFloor(); updateBet();

  const n=game.gridSize,near=nearWin();
  const ticker=setInterval(()=>SND.tick(),85);
  const rolls=[];
  for(let c=0;c<n-1;c++) rolls.push(rollReel(c,620+c*170));
  const lastMs=620+(n-1)*170;
  if(near&&!fast&&!FX.calm){
    const last=rollReel(n-1,lastMs+950);
    await Promise.all(rolls);
    if(!fast){ reelEls[n-1].classList.add('charge'); SND.charge(.95); buzz([20,60,20,50,25,40,30]); }
    await last;
  }else{ rolls.push(rollReel(n-1,lastMs)); await Promise.all(rolls); }
  clearInterval(ticker);

  for(const s of game.swaps){ // 카드가 뒤집히며 심볼이 바뀐다
    const old=cellEls[s.r][s.c],el=makeCell(s.to); el.classList.add('turned'); old.replaceWith(el); cellEls[s.r][s.c]=el;
    const p=FX.center(el); FX.burst(...p,14,'#78a8ff'); FX.ring(...p,70,'#78a8ff'); SND.swap(); buzz(20); await wait(260);
  }
  const allIn=!game.tower&&game.bet>0&&game.balance===0;
  const result=game.resolve(),seen=game.grid.map(r=>[...r]); WATCH.hit(result,seen); if(game.tower) game.balance=tw0;
  persist();
  await reveal(MECH[game.job]?await MECH[game.job](result):result);
  const x=result.total/result.bet;
  if(x>=10) quest('big'); if(x>=500) quest('x500'); if(tierOf(result)===3){ quest('jackpot'); game.tally('jack'); }
  if(allIn&&result.total>result.bet) quest('allin');
  if(Object.values(result.wins.reduce((a,w)=>(a[w.sym]=(a[w.sym]||0)+1,a),{})).some(n=>n>=5)) quest('quint');
  if(result.wins.length&&result.wins.length>=result.lineCount) quest('bingo');
  if(game.floorState==='clear'&&!game.tower){ if(game.spinsLeft===0) quest('last'); if(game.floorSpins<=(game.cost||1)) quest('onehit'); if(game.js.back) quest('back'); if(result.boosts.some(b=>b.name==='외줄 승부 1줄')) quest('solo'); }
  checkQuests(); updateFloor(); updateBalance(); updateHistory(); buildConsumableBar(); updateBet();
  for(const [r,c] of game.job==='chrono'?game.js.line?.cells||[]:game.js.held||[]) cellEls[r]?.[c]?.classList.add('held'); // 다음 스핀까지 남는 별
  if(game.js.edge&&game.js.edge===(game.fxOf('edge')||8)&&edge0<game.js.edge) SKILL.event('edge',{fast:autoOn}); if((game.js.ghosts||0)>ghost0) SKILL.event('ghost',{fast:autoOn,t:`망령 ${game.js.ghosts}`});
  if(game.boss&&game.job==='thief'&&game.floorSpins===1) SKILL.event('mask');
  if(result.fruitUp){ buildGrid(); SND.unlock(); buzz([20,30,40]); toast(`과일 왕국! 모든 과일 레벨 +${result.fruitUp}`); }
  if(result.phase) await unmask();
  const hx=game.tower?null:game.rollHex(); if(hx){ persist(); await hexShow(hx); updateFloor(); updateBalance(); updateBet(); }
  game.spinning=false;
  $('spin-btn').classList.remove('busy'); updateSpinBtn(); updateBet(); updatePower();
  if($('dock').getBoundingClientRect().bottom>innerHeight+1&&!$('app').scrollTop) fitView();
  afterSpin();
}

// ── 운명의 룰렛 ──
function wheelArt(L,W){
  const c=document.createElement('canvas'); c.width=c.height=112; const g=c.getContext('2d'),n=L.length,A=parseInt(W.c.slice(1),16),sd=k=>'rgb('+[A>>16,A>>8&255,A&255].map(v=>Math.min(255,Math.round(v*k))).join(',')+')',sh=new Image(); sh.src='img/sprites.png?v=95'; g.imageSmoothingEnabled=false;
  for(let y=0;y<112;y++) for(let x=0;x<112;x++){ const dx=x-55.5,dy=y-55.5,d=Math.hypot(dx,dy); if(d>55) continue; const a=(Math.atan2(dy,dx)+Math.PI/2+Math.PI/n+6.2832)%6.2832,i=Math.floor(a/6.2832*n)%n,e=(a/6.2832*n)%1;
    g.fillStyle=d>53?'#1a0818':d>50?'#ffe07a':d>47?'#b8791f':d>46?'#1a0818':d<9?'#ffe07a':d<10.5?'#1a0818':e<.035||e>.965?'#1a0818':L[i].bad?(i%2?'#4a1a5c':'#5c2470'):(i%2?sd(.92):sd(1.12)); g.fillRect(x,y,1,1); }
  const put=()=>L.forEach((h,i)=>{ const a=i/n*6.2832-Math.PI/2; if(h.t){ g.save(); g.translate(Math.round(55.5+Math.cos(a)*31),Math.round(55.5+Math.sin(a)*31)); g.rotate(a+Math.PI/2); g.font='bold 11px Galmuri,monospace'; g.textAlign='center'; for(const [q,z] of [[-1,0],[1,0],[0,-1],[0,1]]){ g.fillStyle='#1a0818'; g.fillText(h.t,q,z+4); } g.fillStyle='#fff'; g.fillText(h.t,0,4); g.restore(); return; } const k=SPRITES.indexOf(h.e); g.drawImage(sh,k%8*32,(k>>3)*32,32,32,Math.round(55.5+Math.cos(a)*30-10),Math.round(55.5+Math.sin(a)*30-10),20,20); });
  sh.complete&&sh.width?put():sh.onload=put; return c;
}
async function hexShow({h,how,wheel,slots,at}){
  wheel=wheel||WHEELS[0]; slots=slots||wheel.s(); at=at??Math.max(0,slots.indexOf(h));
  const el=document.createElement('div'),i=at,good=!h.bad||how==='love'||how==='block'||how==='book'; el.id='hexwheel'; el.innerHTML=`<div><b class="ht">${wheel.name}</b><p class="hd">${wheel.desc}</p></div><div class="wh"><i></i></div><div class="hr"><b></b><span></span></div>`; el.querySelector('.wh').prepend(wheelArt(slots,wheel));
  document.body.appendChild(el); SND.charge?.(.6); let skip=false; const tap=new Promise(r=>el.onclick=()=>{ skip=true; r(); });
  const cv=el.querySelector('canvas'),turn=(autoOn?2:4)*360-i*360/slots.length,ms=FX.calm?50:autoOn?900:1900;
  const a=cv.animate([{transform:'rotate(0deg)'},{transform:`rotate(${turn}deg)`}],{duration:ms,easing:'cubic-bezier(.12,.6,.12,1)',fill:'forwards'}); let tk=true; (async()=>{ for(let k=0,w=45;tk;k++){ SND.wheel(Math.min(1,k/26)); await delay(w); w*=1.085; } })(); MUSIC.duck(ms/1000+2,.03);
  await Promise.race([a.finished,tap]); a.finish(); tk=false;
  el.classList.add(good?'good':'bad'); el.querySelector('.hr b').textContent=(how==='book'?'금지된 책! ':how==='block'?(JOB(game.look)?.t2[0]||'깨달음')+'! ':how==='love'?(JOB(game.look)?.t2[0]||'저주 사랑')+'! ':h.bad?'저주: ':'축복: ')+h.name; el.querySelector('.hr span').textContent=how==='book'?'나쁜 일 대신 필살기가 가득 찼다':how==='block'?`${JOB(game.look)?.name||'대현자'}에게는 저주가 통하지 않는다`:how==='love'?`저주가 힘이 된다. 3스핀 동안 당첨금 ×${game.fxOf('love')||3}`:h.desc;
  const p=FX.center(cv);
  if(good){ SND.bless(); buzz([30,30,60]); FX.light(...p,300,'#fff0c0'); FX.ring(...p,260,'#ffe07a'); FX.burst(...p,40,'#ffd23c',480); }
  else{ SND.curse(); buzz([90,40,140]); FX.quake(); FX.ring(...p,260,'#b05cff'); FX.burst(...p,34,'#7a2ca8',420); for(let k=0;k<4;k++) setTimeout(()=>FX.job(p[0]+(Math.random()-.5)*160,p[1]+60,'curse',6),k*140);
    const m=$('hero-img'); m.classList.add('cursed'); setTimeout(()=>m.classList.remove('cursed'),2200); }
  skip=false; await Promise.race([delay(autoOn?900:1900),new Promise(r=>el.onclick=r)]); el.remove();
}

// 스핀이 끝난 뒤: 층을 깼는지, 실패했는지, 계속인지
// 처형 연출은 몬스터 하나에 한 번만: 잭팟으로 끝냈거나, 큰 장면 없이 보스를 잡았을 때
let jackKill=false,sceneShown=false;
const willKill=()=>!FX.calm&&(jackKill||(!!game.boss&&!sceneShown));
// 코인이 바닥나면 판마다 한 번 나오는 비상금
function aid(){ if(game.tower) return false; const n=game.rescue(); if(!n) return false; SND.bless(); buzz([30,40,60]); toast(`비상금 발견! 코인 +${fmt(n)} (이번 판에 한 번)`); FX.coins?.(); updateBalance(); updateBet(); persist(true); return true; }
function afterSpin(){
  aid(); const st=game.floorState;
  if(st==='clear') return clearFloor();
  if(st==='fail'||game.broke) return offerRevive();
  if(autoOn&&!game.tower) autoTimer=setTimeout(doSpin,320);
}
// ── 도전과제: 깨면 KCM UNIVERSE 공용 유니코인을 받는다 ──
const questQueue=[]; let questOn=false;
function quest(id){
  const q=QUESTS.find(q=>q[0]===id);
  if(q&&UNI.earn('rein',id,q[2],q[3])){ questQueue.push(q); showQuests(); }
}
function checkQuests(){
  for(const q of QUESTS) if(q[4]&&!UNI.has('rein',q[0])&&q[4](game)>=q[5]) quest(q[0]);
  // 50층부터는 10층마다 계속 나온다
  for(let f=60;f<=game.bestFloor;f+=10) if(UNI.earn('rein','floor'+f,f+'층 도달',200)){ questQueue.push(['floor'+f,'trophy',f+'층 도달',200]); showQuests(); }
}
async function showQuests(){
  if(questOn) return; questOn=true;
  while(questQueue.length){
    const q=questQueue.shift(),el=document.createElement('div'); el.className='quest-pop';
    el.innerHTML=`${qIcon(q[1])}<div><small>도전과제 달성, 당첨금 +1%</small><b>${q[2]}</b></div><span>${ico('uni')}+${q[3]}</span>`;
    document.body.appendChild(el); SND.buy(); buzz(30); await delay(1900); el.remove();
  }
  questOn=false;
}
const QG=[['전체',()=>1],['등반',k=>/^(floor|boss|mons|run|last|onehit|back|bust|phx)/.test(k)],['성장',k=>/^(job|evo|grid|stack|spin|total)/.test(k)],['유물',k=>/^(pull|own|eq|rx)/.test(k)],['무기',k=>/^(wp|cube|lens)/.test(k)],['카드',k=>/^(card|cc|cset)/.test(k)],['증강',k=>/^(aug|tw|win|item)/.test(k)],['행운',k=>/^(hex|curse|god|x10|perf|jack|ult|big|x500|quint|bingo|allin|solo)/.test(k)],['대결',k=>/^duel/.test(k)],['시간',k=>/^time/.test(k)]];
let qTab=0;
const qIcon=k=>/^[mbh]_/.test(k)?`<i class="mi" style="--m:${MON_ART.indexOf(k)}"></i>`:ico(k);
function buildQuests(){
  const el=$('quest-content'),val=q=>Math.max(0,q[4](game)),say=(q,v)=>/^time/.test(q[0])?`${playText(Math.min(v,q[5]))} / ${playText(q[5])}`:`${fmtS(Math.min(Math.floor(v),q[5]))} / ${fmtS(q[5])}`;
  const all=QUESTS.map(q=>({q,done:UNI.has('rein',q[0]),v:q[4]?Math.min(1,val(q)/q[5]):0,n:q[4]?val(q):0}));
  for(let f=60,n=Math.min(LAST_FLOOR,Math.floor(game.bestFloor/10)*10+10);f<=n;f+=10) if(!all.some(x=>x.q[0]==='floor'+f)) all.push({q:['floor'+f,'trophy',f+'층 도달',200,g=>g.bestFloor,f],done:UNI.has('rein','floor'+f),v:game.bestFloor/f,n:game.bestFloor});
  const list=all.filter(x=>QG[qTab][1](x.q[0])).sort((a,b)=>a.done-b.done||b.v-a.v),dn=L=>L.filter(x=>x.done).length;
  el.innerHTML=TOWER.card()+`<div class="uni-box">${ico('uni')}<div><small>유니코인</small><b>${UNI.balance.toLocaleString()}</b></div><p>KCM UNIVERSE 게임들이 같이 쓰는 코인이야. 여기선 층에 실패했을 때 스핀을 더 사거나 별조각으로 바꿀 수 있어.</p></div><div class="qst">${ico('medal')}도전과제 하나마다 당첨금 +1%<b>지금 +${Math.round((game.questWin-1)*100)}%</b></div>
    <div class="qtabs">${QG.map(([n],i)=>`<button data-i="${i}" aria-pressed="${i===qTab}">${n}</button>`).join('')}</div>
    <div class="sect">${QG[qTab][0]} ${dn(list)} / ${list.length} 달성</div>`+
    list.map(({q,done,v,n})=>`<div class="shop-item${done?' q-done':''}"><span class="shop-emoji">${qIcon(q[1])}</span><div class="shop-info"><div class="shop-name">${q[2]}</div>${done?'<div class="shop-desc">달성!</div>':q[4]?`<div class="q-bar"><i style="width:${Math.floor(v*100)}%"></i></div><small class="qn">${say(q,n)}</small>`:''}</div><b class="q-coin">${ico('uni')}${q[3]}</b></div>`).join('');
  $('tower-in').onclick=TOWER.open;
  el.querySelector('.qtabs').onclick=e=>{ const b=e.target.closest('[data-i]'); if(b){ qTab=+b.dataset.i; SND.tap(); buildQuests(); } };
}

// 딜러가 가면을 벗는다. 체력 절반과 스핀 세 번이 남은 채로 다시 시작
async function unmask(){
  MUSIC.duck(3,.02); SND.boom(); buzz([80,40,160]); FX.quake(); const p=FX.center($('mon')); FX.light(...p,420,'#ff3050'); FX.burst(...p,60,'#fff',520); FX.ring(...p,320,'#ff3050'); await delay(FX.calm?100:500); updateFloor();
  if(!FX.calm) await story('boss',{name:'레인',sub:'가면이 벗겨졌다 · 스핀 +3'}); updateFloor();
}
// 150층 정복: 징표를 받고 판이 끝난다
async function summit(){
  stopAuto(); clearing=true; MUSIC.duck(6,.02); if(!FX.calm){ await SKILL.play(game.hero,3,{look:game.look,mon:game.monster[0],total:game.target,cut:true}); }
  const e=document.createElement('div'); e.id='summit'; e.innerHTML=`<div class="sray"></div><small>마지막 층</small><h2>150층 정복!</h2>${heroArt(game.look)}<p>${ico(MARK_ICON)}<b>정복의 징표 +1</b></p><p class="own">징표로 영원히 남는 각인을 새길 수 있어. 다음 판부터 훨씬 세져.</p><button class="big-btn">징표 쓰러 가기</button>`;
  document.body.appendChild(e); SND.jackpot(); MUSIC.jingle('revive'); buzz([80,40,80,40,240]); FX.fountain(70); FX.quake(); const tm=setInterval(()=>FX.fountain(24),1400);
  await new Promise(r=>e.querySelector('button').onclick=r); clearInterval(tm); e.remove(); clearing=false; endRun(true);
}
// 징표 각인. 성장 탭 맨 위에 나온다
function markBox(box,redraw){
  box.innerHTML=`<div class="mk-top">${ico(MARK_ICON)}<div><b>정복의 징표 ${game.markLeft}개</b><small>${game.marks?`지금까지 ${game.marks}번 정복했어. 각인은 판이 끝나도 남아.`:'마지막 층인 150층을 깨면 하나 받아. 각인을 새기면 영원히 엄청 세져.'}</small></div></div>`;
  for(const m of MARKS){ const n=game.mk[m.id]||0,max=n>=m.max; box.appendChild(row({e:m.e,name:m.name,note:n?`Lv ${n}`:'',desc:m.desc,label:max?'완료':ico(MARK_ICON)+1,owned:max,poor:game.markLeft<1,on:()=>{ if(game.buyMark(m.id)){ SND.jackpot(); buzz([40,30,120]); FX.fountain(30); if(game.runSpins<1&&m.id==='wild') game.unlockedSymIds.add('wild'),game._rebuildPool(); if(game.runSpins<1&&m.id==='gold') game.balance+=1e5; redraw(); persist(true); } else SND.deny(); }})); }
}
async function clearFloor(){
  if(game.tower) return TOWER.clear();
  if(clearing) return; clearing=true; clearTimeout(autoTimer);
  const done=game.floor,z=game.zone;
  const foe=game.monster[1];
  if(willKill()) await SKILL.play(game.hero,2,{kind:'kill',look:game.look,mon:game.monster[0]}); jackKill=sceneShown=false;
  $('mon').classList.add('die'); SND.stop(0); FX.burst(...FX.center($('mon')),26,'#ffd23c',340); await delay(420);
  const {got,boss,up,card,last,wpn}=game.nextFloor();
  persist(!!last); if(wpn) setTimeout(()=>WEAPON.got(wpn),last?0:1200); if(last){ checkQuests(); clearing=false; return summit(); }
  const el=document.createElement('div'); el.id='floor-up'; if(boss) el.className='boss';
  el.innerHTML=`<b>${done}층 돌파!</b><i>${foe} 처치</i><span>${ico('coin')}+${fmt(got)}${boss?` ${ico('shard')}+3`:''}</span>${game.zone!==z?`<em>${game.zone[0]} 도착</em>`:''}${up?`<em class="lvup">${up.lv>1?`${HEROES.find(h=>h.id===game.hero).name} 숙련도 ${up.lv}!`:''}${up.get.map(t=>`<small>${t}</small>`).join('')}${up.gift?`<small>보상 별조각 +${up.gift}</small>`:''}</em>`:''}${card?`<em class="cdrop${card.up?' up':''}">${qIcon(card.id)}<span>${CARDOF(card.id).name}<br>${card.up?card.lv>1?`카드 Lv ${card.lv}!`:'카드 완성!':`카드 조각 ${card.n} / ${CARD_NEED[card.lv]}`}</span></em>`:''}`; if(card?.up){ cardNew.add(card.id); $('tab-card').classList.add('lit'); setTimeout(()=>SND.bless(),350); }
  document.body.appendChild(el);
  MUSIC.jingle(boss?'boss':'clear')||SND.big(); buzz([40,30,80]); FX.fountain(boss?46:20); FX.ring(innerWidth/2,innerHeight*.42,260);
  if(boss) FX.quake();
  await Promise.race([delay(boss?1500:1050),new Promise(r=>el.onclick=r)]);
  el.remove(); clearing=false; refreshAll();
  nextPick(()=>showMilestoneModal('floor'));
}

// ── 당첨 연출 ─────────────────────────────────────────
const pctText=x=>x>=1?'전부':x>=.1?Math.floor(x*100)+'%':x>=.001?(x*100).toFixed(1)+'%':'0.1% 미만';
function setResult(a,d,cls=''){ const el=$('rs-amount'); el.innerHTML=a; el.className=cls; $('rs-detail').innerHTML=d; }
const wait=ms=>delay(fast?Math.min(ms,60):ms);

// 보여주는 금액을 다 더하면 실제 당첨금이 되도록 순서대로 쌓는다
// 능력이 터지면 뜨는 전용 연출
const EV_OF={'외줄 승부 1줄':'solo','외줄 승부 2줄':'solo','왼손 칼':'offhand','더블 업!':'double'};
// 배수는 곱한 순서대로 더해진 금액을 적으면 나중 것일수록 커 보인다. 그래서 몇 배인지로 적는다
const mulT_=v=>'×'+(v>=1000?fmt(Math.round(v)):v>=10?Math.round(v):+v.toFixed(2));
function buildRevealList(res){
  const list=[...res.wins].sort((a,b)=>a.pay-b.pay).map(w=>({add:w.pay,cells:w.cells,line:true,two:w.two,sym:w.sym,cls:'wl-line',text:`${ico(w.sym)}×${w.count}`}));
  let sym=res.wins.reduce((a,w)=>a+w.pay,0);
  if(res.doubleActive&&sym){ list.push({add:sym,cls:'wl-double',text:ico('double')+'줄 당첨 2배'}); sym*=2; }
  if(res.multiplier>1&&sym){ list.push({add:sym*(res.multiplier-1),cls:'wl-double',text:ico('x3')+`줄 당첨 ${res.multiplier}배`}); }
  if(res.streakBonus) list.push({add:res.streakBonus,cls:'wl-perk',text:ico('flame')+'연승 보너스'});
  for(const s of res.scatters) if(s.pay) list.push({add:s.pay,cells:[[s.r,s.c]],cls:'wl-scatter',text:ico(s.sym.id)+s.sym.name,boom:s.sym.special==='bomb'});
  if(res.megaPay){
    const cells=[]; game.grid.forEach((row,r)=>row.forEach((id,c)=>{ if(id==='mega') cells.push([r,c]); }));
    list.push({add:res.megaPay,cells,cls:'wl-mega',text:ico('mega')+`MEGA ×${res.megaCount}`,boom:true});
  }
  if(res.chargeBonus) list.push({add:res.chargeBonus,cls:'wl-perk',text:ico('battery')+'패배 충전'});
  for(const g of res.bingoGroups) list.push({add:g.bonus,cls:'wl-bingo',text:ico(g.sym)+g.name});
  if(res.fullBingo) list.push({add:res.bet*100,cls:'wl-bingo',text:ico('target')+'FULL BINGO',boom:true});
  let run=list.reduce((a,x)=>a+x.add,0);
  for(const b of res.boosts){ const mul=b.m??(run>0?(run+b.add)/run:1); run+=b.add; list.push({add:b.add,mul,cls:b.add<0?'wl-tax':'wl-double',text:ico(b.e)+b.name,boom:b.name==='치명타!',ev:b.ev||EV_OF[b.name],evt:b.ev&&b.name}); }
  return list;
}

// 당첨금이 몬스터에게 날아가 체력을 깎는다. 화면만 먼저 줄이고 실제 값은 이미 계산돼 있다
function strike(from,add,sum){
  if(!FX.calm) $('hero-img').animate([{transform:'none'},{transform:'translateX(-3px)',offset:.25},{transform:'translateX(11px)',offset:.5},{transform:'none'}],{duration:200,easing:'steps(5)'});
  const mon=$('mon'),to=FX.center(mon),before=game.floorWin-game.lastHit;
  FX.shot(from,to,()=>{
    heroPose(); mon.classList.remove('hit'); void mon.offsetWidth; mon.classList.add('hit');
    FX.burst(to[0],to[1],7,JOBFX[game.look]?.c[1]||'#ff8a4a',210); FX.job(...to,game.look,game.weapon?2:4); if(game.weapon) FX.wep(...to,game.weapon,wTier(game.wd.lv));
    const hp=Math.max(0,game.target-before-sum);
    $('floor-fill').style.width=hp/game.target*100+'%';
    $('floor-goal').textContent=hpText(hp);
    const n=document.createElement('span'); n.className='dmg'; n.textContent='-'+fmtS(add); $('mon-box').appendChild(n); setTimeout(()=>n.remove(),700);
  },game.weapon?WCOL[game.weapon][1]:JOBFX[game.look]?.shot);
}

// 잭팟은 판이 잘 맞았을 때만: 얼마나 많은 줄이 맞았는지로 정한다 (공격력으로 터진 건 powerOf)
function tierOf(res){
  const f=res.wins.filter(w=>!w.two).length/res.lineCount;
  return res.fullBingo||(res.megaCount>=3&&res.megaPay)||f>=.65?3:f>=.5?2:f>=.34&&res.wins.length>2?1:0;
}
// 한 스핀에 몬스터 체력을 얼마나 깎았나. 2 일격, 1 강타
const powerOf=res=>{ const p=res.total/game.target; return p>=1?2:p>=.35?1:0; };
// 연출을 막지 않고 짧게 뜨는 타격 글자
function powerHit(k){
  const el=document.createElement('div'),[x,y]=FX.center(gridEl); el.className='pwhit p'+k; el.textContent=k===2?'일격!':'강타!'; el.style.left=x+'px'; el.style.top=y+'px'; document.body.appendChild(el); setTimeout(()=>el.remove(),k===2?900:650);
  SND.hitHeavy(k); buzz(k===2?[50,20,70]:35); FX.quake(); FX.ring(x,y,k===2?300:200,JOBFX[game.look]?.shot||'#ffd23c'); FX.job(x,y,game.look,k===2?14:7);
}

// ── 2차 직업의 슬롯 규칙 연출: 연쇄, 올인, 전염. 당첨을 세기 전에 짧게 보여 준다
const MECH=(()=>{
  const w8=ms=>wait(autoOn?ms*.6:ms),hurry_=()=>FX.calm||fast;
  const pop=(cells,color)=>cells.forEach(([r,c])=>{ const e=cellEls[r]?.[c]; if(!e) return; FX.burst(...FX.center(e),6,color,220); });
  const swapCell=(r,c,id,cls)=>{ const o=cellEls[r][c],e=makeCell(id); if(cls) e.classList.add(cls); o.replaceWith(e); cellEls[r][c]=e; return e; };
  // 템포가 늘지 않게 줄 당첨은 심볼별로 한 번에 보여 준다
  const pack=(res,keep)=>{ const G={}; for(const w of res.wins){ const x=G[w.sym]||(G[w.sym]={...w,pay:0,count:0,cells:keep?[]:null}); x.pay+=w.pay; x.count+=1; if(keep) for(const c of w.cells) if(!x.cells.some(([a,b])=>a===c[0]&&b===c[1])) x.cells.push(c); } return {...res,wins:Object.values(G)}; };
  return {
    async star(res){ const S=game.mx.steps||[]; if(S.length<2) return res; const step=cellEls[0][0].offsetHeight+5;
      for(let i=0;i<S.length;i++){ const s=S[i]; s.hit.forEach(([r,c])=>cellEls[r][c].classList.add('win')); setResult(i?`${i+1}연쇄!`:'당첨!',i?`단계 배수 ×${1+.25*i}`:'','on'); SND.hit(i*2+1); buzz(12+i*8); await w8(i?95:120); pop(s.hit,['#ffd23c','#ff943c','#ff5a4a','#ff5cc8','#b080ff','#6cc4ff','#fff'][i]); if(i>2) FX.quake();
        for(const [r,c,d] of s.fall){ const e=swapCell(r,c,s.next[r][c]); if(!hurry_()) e.animate([{transform:`translateY(${-d*step}px)`},{transform:'none'}],{duration:70+d*14,easing:'steps(6)'}); } SND.stop(1); await w8(125); }
      return pack(res); },
    async high(res){ const B=game.mx.boards||[]; if(B.length<2) return res; const n=game.gridSize,d=document.createElement('div'); d.className='minis'; d.innerHTML=B.slice(1,3).map(b=>`<div class="${b.s?'on':''}"><span style="grid-template-columns:repeat(${n},1fr)">${b.x.flat().map(id=>ico(game.symTier(id)?id+'@'+game.symTier(id):id)).join('')}</span><b>${b.s?'+'+fmtS(b.s):'꽝'}</b></div>`).join(''); $('grid-wrap').appendChild(d); SND.coin(1); const all=B.length>2&&B.every(b=>b.s); if(all){ SND.big(); FX.ring(...FX.center(gridEl),220,'#ffd23c'); } setTimeout(()=>d.remove(),autoOn?600:1000); await w8(all?200:90); return pack(res,true); },
    async curse(res){ const {was,ch}=game.mx; if(!was||!ch.length) return res; for(const [r,c] of ch){ swapCell(r,c,game.grid[r][c],'turned'); } pop(ch,'#7cffa4'); SND.swap(); buzz(15); await w8(110); return res; },
  };
})();
async function reveal(res){
  if(!res.total){
    if(hasExtra(res)){ setResult('꽝','약한 스핀'); SND.miss(); await wait(120); return extras(res); }
    if(res.shielded){ setResult(ico('shield')+'베팅 반환','','small'); SND.hit(0); }
    else { setResult('꽝','다음 판에'); SND.miss(); await wait(120); }
    return;
  }
  const tier=tierOf(res),list=buildRevealList(res);
  if(tier){ // 히트스톱: 큰 게 걸렸으면 잠깐 멈췄다가 터뜨린다
    const dark=document.createElement('div');
    if(tier===3){ dark.id='blackout'; document.body.appendChild(dark); }
    await delay(tier===3?620:180);
    dark.remove(); FX.quake();
  }
  gridEl.classList.add('dim');
  const gap=autoOn?Math.max(60,Math.min(220,900/list.length)):Math.max(110,Math.min(360,1700/list.length));
  let sum=0,combo=0; const groups={},cmb=n=>n?`<b class="cmb">${n}콤보</b> `:'';
  const label=g=>g.mul?`${g.text} <b>${mulT_(g.mul)}</b>`:`${g.text}${g.line?` ${g.n}줄`:''} <b>${g.sum<0?'-':'+'}${fmt(Math.abs(g.sum))}</b>`;
  for(let i=0;i<list.length;i++){
    const it=list[i]; sum+=it.add;
    if(it.line&&!it.two) combo++;
    if(it.cells){
      const pts=it.cells.map(([r,c])=>{ const el=cellEls[r][c]; el.classList.add('win'); el.classList.remove('win-flash'); void el.offsetWidth; el.classList.add('win-flash'); return FX.center(el); });
      if(it.line) FX.line(pts);
      pts.forEach(p=>FX.burst(p[0],p[1],it.boom?26:9,it.boom?'#ff8a4a':'#ffd23c'));
      if(it.boom){ FX.light(...pts[0]); FX.ring(...pts[0],150); FX.quake(); buzz(40); }
    }
    if(it.ev&&SKILL.event(it.ev,{fast:autoOn,t:it.evt})) await wait(autoOn?90:240);
    SND.hit(i); buzz(18); if(it.add>0) strike(it.cells?FX.center(cellEls[it.cells[0][0]][it.cells[0][1]]):FX.center(gridEl),it.add,sum);
    const amt=(it.add<0?'-':'+')+fmt(Math.abs(it.add)),key=it.sym||it.text;
    // 같은 심볼의 줄은 한 칸에 모아 한눈에 보이게 한다
    const grp=groups[key]||(groups[key]={n:0,sum:0,text:it.sym?ico(it.sym):it.text,cls:it.cls,line:!!it.sym,el:$('win-lines').appendChild(document.createElement('span'))});
    grp.n++; grp.sum+=it.add; if(it.mul) grp.mul=(grp.mul||1)*it.mul; grp.el.className='wl-item '+it.cls;
    grp.el.innerHTML=label(grp); void grp.el.offsetWidth; grp.el.classList.add('wl-reveal');
    setResult('+'+fmt(sum),`${cmb(combo)}${it.text} ${it.mul?mulT_(it.mul):amt}`,res.total<res.bet?'small':'on pop');
    await wait(gap);
  }
  if(game.history[0]) game.history[0].v=1,game.history[0].why=Object.values(groups).map(g=>g.mul?[g.text,'',0,g.mul]:[g.text,g.line?g.n+'줄':'',g.sum]);
  // 베팅보다 적게 돌아온 판은 당첨처럼 띄우지 않고 그대로 알려준다
  setResult('+'+fmt(res.total),cmb(res.wins.filter(w=>!w.two).length)+(game.dv>1?`체력 ${pctText(res.total/game.target)} · ${res.weak?'약한 스핀':'센 스핀'}`:`베팅의 ${(res.total/res.bet).toFixed(1)}배`),res.weak?'small':'on');
  if(hasExtra(res)) await extras(res);
  // 큰 연출은 판이 잘 맞았거나, 필살기를 썼거나, 보스를 한 방에 잡았을 때만
  const pw=powerOf(res); jackKill=tier===3; if(tier===3||(tier&&!res.ult)) await bigWin(res,tier); else if(res.ult) await bigWin(res,Math.max(1,pw),res.ult,true); else if(pw===2&&game.boss) await bigWin(res,2,'일격!'); else if(pw){ powerHit(pw); await wait(autoOn?160:320); }
  else if(!FX.calm&&res.total>=res.bet*3){ const [x,y]=FX.center(gridEl); FX.ring(x,y,190); FX.light(x,y); }
}

// 코인이 아닌 2차 직업 효과: 저주와 처형, 되감기, 밑장 빼기
const hasExtra=r=>!!(r.assist||r.hits.length||r.kept||r.saved?.length||r.phoenix||r.rewind||r.echo);
async function extras(res){
  const tag=(e,t,cls)=>{ const s=document.createElement('span'); s.className='wl-item wl-reveal '+cls; s.innerHTML=ico(e)+t; $('win-lines').appendChild(s); };
  let sum=res.total;
  for(const h of res.hits){ sum+=h.add; const kill=h.name==='처형!'; if(kill){ if(willKill()) SND.riser(.2); else if(SKILL.event('execute',{fast:autoOn})) await wait(autoOn?240:360); else SND.execute(); } else { SND.gnaw(); SKILL.event(h.name.startsWith('저주')?'bite':'bats',{fast:autoOn}); } tag(h.e,`${h.name} <b>피해 ${fmt(h.add)}</b>`,'wl-curse'); if(kill){ FX.quake(); buzz([30,20,60]); } strike(FX.center($('hero')),h.add,sum); await wait(kill?420:200); }
  if(res.kept){ SND.steal(); tag('coin',`${game.look==='gambler'?'타짜':game.look==='fate'?'운명':'밑장 빼기'}! 스핀 횟수를 안 썼어`,'wl-perk'); await wait(200); }
  for(const [id,n] of res.saved||[]){ SND.rewind(); tag(id?'rx_'+id:'glass',`${n}! 스핀 횟수를 안 썼어`,'wl-double'); await wait(200); }
  if(game.twin) tag('rx_twin','쌍둥이 전지! 필살기 두 칸','wl-perk');
  if(res.assist) await assistShow(res.assist,res.total);
  if(res.echo){ SKILL.event('echo',{fast:autoOn,t:JOB(game.look)?.t[0]})||SND.whoosh(); tag('mirror',`${JOB(game.look)?.t[0]||'잔상'}! 스핀 횟수를 안 썼어`,'wl-double'); await wait(200); }
  if(res.rewind){ tag('glass','되감기! 스핀을 돌려받았어','wl-double'); SKILL.event('rewind',{fast:autoOn})||SND.rewind(); await wait(autoOn?260:600); }
  if(res.phoenix){ await story('fall'); MUSIC.duck(2.6,.02); if(FX.calm) SND.bless(); await story('revive',{sub:`불사조 깃털! 스핀 +${Math.floor(game.rv('phoenix'))}`}); updateFloor(); }
}

async function bigWin(res,tier,name,ult){
  sceneShown=true;
  fast=false; heroFace(1); if(tier===3||ult) MUSIC.duck(tier===3?6:3,.03);
  await SKILL.play(game.hero,tier,{kind:ult?'ult':'',win:res.boosts.some(b=>b.name==='더블 업!'),look:game.look,mon:game.monster[0],total:res.total,cut:!!res.assist?.act});
  const el=document.createElement('div'); el.id='big'; el.className='t'+tier;
  el.innerHTML='<div id="big-title"></div><div id="big-sum"></div><div id="big-x"></div>';
  const [title,sum,x]=el.children;
  const stopRays=rays(el,tier);
  title.textContent=name||['','BIG WIN','MEGA WIN','JACKPOT'][tier]; if(name) el.classList.add('ult');
  x.textContent=(tier===3&&!name&&game.hero?SKILL.jackName(game.hero,game.look)+' · ':'')+(name?'':`${res.wins.filter(w=>!w.two).length}줄 당첨 · `)+`체력 ${pctText(res.total/game.target)}`;
  document.body.appendChild(el);
  tier===3?SND.jackpot():SND.big(); buzz(tier===3?[80,40,80,40,220]:[60,40,120]);
  const cx=innerWidth/2,cy=innerHeight/2;
  FX.light(cx,cy,420,'#fff0c0'); FX.ring(cx,cy,420); FX.burst(cx,cy,30+tier*20,'#ffd23c',620);
  FX.fountain(20*tier); FX.job(cx,cy-60,game.look,8+tier*6); if(tier===3) FX.rain(90);
  let skip=false; const tapped=new Promise(r=>el.onclick=()=>{ skip=true; r(); });
  const dur=[0,900,1600,2600][tier],t0=performance.now(); let lastTick=0;
  await new Promise(done=>{ (function f(){
    const k=skip?1:Math.min(1,(performance.now()-t0)/dur),v=1-(1-k)**3;
    sum.textContent='+'+fmt(res.total*v);
    if(performance.now()-lastTick>70&&k<1){ lastTick=performance.now(); SND.coin(k); }
    k<1?setTimeout(f,16):done();
  })(); });
  skip=false;
  await Promise.race([delay([0,700,1000,1700][tier]),tapped]);
  stopRays(); el.remove(); heroFace(0);
}

// 저해상도 캔버스에 픽셀 단위로 햇살을 그린다
function rays(el,tier){
  const cv=document.createElement('canvas'),w=cv.width=Math.round(innerWidth/4),h=cv.height=Math.round(innerHeight/4),g=cv.getContext('2d');
  const b=['#e8b23a','#e8b23a','#f27058'][tier-1];
  let t=0;
  const draw=()=>{ g.clearRect(0,0,w,h); g.fillStyle=b;
    for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const d=Math.hypot(x-w/2,y-h/2)/(w*.75),k=Math.floor((Math.atan2(y-h/2,x-w/2)+t)/(Math.PI/9))&1; if(k&&d<1&&(x+y)%2===0&&(d<.55||(x&1))) g.fillRect(x,y,1,1); } // 무대 위에 듬성듬성 얹는 빛
    t+=.045; };
  draw(); el.prepend(cv);
  const id=FX.calm?0:setInterval(draw,90);
  return ()=>clearInterval(id);
}

// ── 베팅, 자동, 스핀 버튼 ─────────────────────────────
// 베팅 칸은 좁아서 10만부터 줄여 쓴다: 13만, 130만
const fmtB=v=>v<1e5?fmt(v):v<1e8?(v%1e4&&v<1e6?(Math.floor(v/1e3)/10)+'만':fmt(Math.floor(v/1e4))+'만'):fmtS(v);
function updateBet(){
  if(!game.spinning) game.fitBet();
  $('bet-val').textContent=fmtB(game.bet);
  const o=game.betOptions();
  $('bet-down').disabled=game.bet<=o[0];
  $('bet-up').disabled=game.bet>=o[o.length-1];
  $('bet-mid').firstElementChild.textContent=o.length===1&&game.bet===game.balance?'올인':game.autoMax?'최대':'베팅';
}
$('bet-down').onclick=()=>changeBet(-1);
$('bet-up').onclick=()=>changeBet(1);
$('bet-mid').onclick=()=>{ if(game.spinning) return; if(game.autoMax) return toast('항상 최대로 거는 중이야. −를 누르면 낮출 수 있어'); game.autoMax=true; changeBet(1); toast('이제 항상 최대로 걸어'); };
function changeBet(d){
  if(game.spinning) return;
  SND.wake(); game.stepBet(d); SND.hit(d>0?3:1); updateBet(); updateSpinBtn(); updatePower(); game.save();
}
let autoOn=false,autoTimer=0,autoFull=false; // autoFull: 전리품까지 아무거나 골라 가며 도는 완전 자동
function updateSpinBtn(){
  const b=$('spin-btn');
  if(!game.spinning) b.innerHTML='SPIN'+(game.freeLeft?`<small>공짜 ${game.freeLeft}번</small>`:game.freeSpin?'<small>무료</small>':game.skillOn?`<small>${game.heroInfo.skill}!</small>`:game.hero&&!autoOn?`<small class="hh">꾹 눌러 ${chgOf().name}</small>`:'');
  const a=$('auto-btn'),open=game.bestFloor>=AUTO_FLOOR; if(game.tower){ a.disabled=false; a.innerHTML=game.tower.hunt?`${game.tower.hunt}~${game.tower.hunt+9}층<small>층 고르기</small>`:'층 고르기'; a.classList.remove('full','auto-active'); return; }
  a.disabled=!open; a.innerHTML=!open?`자동 ${AUTO_FLOOR}층`:autoOn?autoFull?'완전 자동<small>끄기</small>':'끄기<small>꾹: 완전</small>':'자동<small>꾹: 완전</small>'; a.classList.toggle('full',autoOn&&autoFull);
  a.title=open?'':`${AUTO_FLOOR}층에 가면 열려`;
  a.classList.toggle('auto-active',autoOn);
}
function stopAuto(){ autoOn=autoFull=false; clearTimeout(autoTimer); updateSpinBtn(); }
// 꾹 누르면 완전 자동
{ const b=$('auto-btn'); let t=0,done=false; const end=()=>clearTimeout(t);
  b.addEventListener('pointerdown',()=>{ done=false; if(b.disabled||game.tower) return; end(); t=setTimeout(()=>{ done=true; SND.bless(); buzz([30,30,60]); const was=autoOn; autoOn=autoFull=true; updateSpinBtn(); toast('완전 자동! 전리품도 알아서 골라. 전직만 직접 골라 줘'); if(!was||!game.spinning) doSpin(); },450); });
  for(const e of ['pointerup','pointercancel','pointerleave']) b.addEventListener(e,end); b.addEventListener('contextmenu',e=>e.preventDefault()); b.addEventListener('click',e=>{ if(done){ done=false; e.stopImmediatePropagation(); e.preventDefault(); } },true); }
$('milestone-modal').addEventListener('pointerdown',e=>{ if(autoOn&&autoFull&&!e.target.closest('.ms-perk-card')){ stopAuto(); toast('완전 자동을 껐어. 직접 골라 줘'); } });
$('auto-btn').onclick=()=>{
  SND.wake(); if(game.tower) return TOWER.pick();
  if(autoOn) return stopAuto();
  autoOn=true; updateSpinBtn(); if(!game.spinning) doSpin();
};
function press(){
  SND.wake();
  if(game.spinning){ hurry(); return; }
  clearTimeout(autoTimer);
  SND.lever(); buzz(25);
  $('lever').classList.add('pulled'); setTimeout(()=>$('lever').classList.remove('pulled'),300);
  doSpin();
}
// ── 길게 눌러 모으기: 캐릭터와 직업마다 방식이 다르다
const chgOf=()=>CHG[game.job]||CHG[game.hero];
function chgText(id){ const l=JOB(id)?LINE(id)[0]:id,c=CHG[l]; return c?`<p><b class="ck">꾹 누르기 ${c.name}</b> ${c.desc}</p>`:''; }
let hold=null,holdWait=0,holdSkip=false;
function chgStart(){
  const c=chgOf(); if(!c||game.spinning||autoOn||hold||clearing||falling||$('spin-btn').disabled||game.pendingMilestone!=null||game.jobPick||game.floorState!=='play') return;
  chgRun(c,$('chg'),$('spin-btn'));
}
// 게이지 하나를 돌린다. 대결 화면도 같이 쓴다. done이 있으면 놓았을 때 값만 넘긴다
function chgRun(c,el,btn,done){
  const g=el.querySelector('canvas').getContext('2d'),t0=performance.now(),me=hold={c,v:0,el,btn,done}; let lit=-1; el.classList.remove('hidden'); el.querySelector('b').textContent=c.name; el.querySelector('small').textContent=c.desc; btn.classList.add('hold'); SND.open();
  const box=(x,w,k,y=0,h=13)=>{ g.fillStyle=k; g.fillRect(Math.round(x),y,Math.round(w),h); };
  const f=()=>{ if(hold!==me) return; const t=(performance.now()-t0)/1000; box(0,100,'#1a0818'); let m=0;
    if(c.t==='sweet'){ const p=t/.95%1; hold.v=p>.76&&p<.9?2:p>.62&&p<.97?1:0; box(2,96,'#3a2028',2,9); box(2+96*.62,96*.35,'#7a4a20',2,9); box(2+96*.76,96*.14,'#ffdc62',2,9); box(2,96*p,hold.v===2?'#fff':'#ff6c7c',4,5); box(2+96*p-1,2,'#fff',0,13); m=Math.floor(p*8); }
    else if(c.t==='hold'){ const q=t/1.5%2,p=Math.min(3,(q<1?q:2-q)*3.36); hold.v=Math.floor(p); for(let i=0;i<3;i++){ box(2+i*32,31,'#28204c',2,9); box(2+i*32,31*Math.max(0,Math.min(1,p-i)),p>=i+1?'#ffe07a':'#8f9cff',2,9); } m=hold.v+10; el.querySelector('b').textContent=`${c.name} WILD ${hold.v*20}%`; }
    else{ const q=t/.62,p=q%2<1?q%1:1-q%1,n=c.seg.length,i=Math.min(n-1,Math.floor(p*n)); hold.v=c.seg[i]; c.seg.forEach((v,k)=>box(2+k*96/n,96/n-1,v>=2?'#ffdc62':v>1?'#3cb46c':v<1?'#8c2438':'#5a4a58',2,9)); box(2+96*p-1,3,'#fff',0,13); m=i+20; el.querySelector('b').textContent=`${c.name} ×${hold.v}`; }
    if(m!==lit){ lit=m; c.t==='hold'?hold.v===3?SND.chime(3):hold.v&&SND.star(hold.v):SND.wheel(c.t==='sweet'&&hold.v===2?0:.6); } requestAnimationFrame(f); }; f();
}
function chgEnd(fire){
  clearTimeout(holdWait); if(!hold) return; const {c,v,el,btn,done}=hold; hold=null; holdSkip=true; setTimeout(()=>holdSkip=false,400); el.classList.add('hidden'); btn.classList.remove('hold'); if(!fire) return; if(done) return done(v);
  game.chg={t:c.t,v}; const top=c.t==='sweet'?v===2:c.t==='hold'?v>=3:v>=2,p=FX.center($('spin-btn')); if(top){ game.tally('perf'); FX.burst(...p,30,'#ffe07a',420); FX.ring(...p,190,'#ffe07a'); SND.chime(3); buzz([20,20,60]); toast(`${c.name} 완벽!`); } else if(c.t==='sweet') toast(v?`${c.name} 좋아! 당첨금 ×1.2`:`${c.name} 실패`); else if(c.t==='hold') toast(v?`${c.name} ${v}칸, WILD 확률 ${v*20}%`:`${c.name} 실패`); else toast(`${c.name} ×${v}`);
  press(); if(!game.spinning) game.chg=null;
}
$('spin-btn').addEventListener('pointerdown',e=>{ if(e.button) return; holdSkip=false; clearTimeout(holdWait); if(!game.spinning) holdWait=setTimeout(chgStart,190); });
addEventListener('pointerup',()=>chgEnd(true)); for(const k of ['pointercancel','blur']) addEventListener(k,()=>chgEnd(false)); $('spin-btn').addEventListener('contextmenu',e=>e.preventDefault());
$('spin-btn').onclick=()=>{ if(!holdSkip) press(); };
$('lever').onclick=press;
$('lever').onkeydown=e=>{ if(e.key==='Enter') press(); };
gridEl.onclick=()=>{ if(game.spinning) hurry(); };
for(const k of ['contextmenu','selectstart','dragstart']) document.addEventListener(k,e=>{ const t=e.target instanceof Element?e.target:e.target?.parentElement; if(!t?.closest('input,textarea,.cb p')) e.preventDefault(); });
addEventListener('keydown',e=>{
  if(e.code!=='Space'||e.target.closest('input')||document.querySelector('.modal:not(.hidden),#big,#duel,#duel-ask')||$('slot-view').classList.contains('hidden')) return;
  if(['nick-modal','milestone-modal','unlock-popup','mult-modal'].some(i=>!$(i).classList.contains('hidden'))) return;
  e.preventDefault(); if(!e.repeat) press();
});
// 소리 단추: 전부 → 효과음만 → 끔
function updateMute(){ const off=SND.muted||(!SND.vol&&!MUSIC.vol); $('mute-btn').innerHTML=ico(off?'mute':'sound')+(!off&&MUSIC.vol?'<i class="note">♪</i>':''); $('mute-btn').setAttribute('aria-label','소리 크기 조절'); }
// 소리 단추: 배경 음악과 효과음 크기를 따로 맞춘다
function showSound(){
  const m=$('ask'); if(!shut('ask')) return; SND.wake();
  const line=(k,n,v)=>`<div class="vol" data-k="${k}"><div><span>${n}</span><b>${v}</b></div><div class="vr"><button aria-label="${n} 줄이기">−</button><input type="range" min="0" max="100" step="5" value="${v}" aria-label="${n} 크기"><button aria-label="${n} 키우기">+</button></div></div>`;
  m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><h2>소리</h2>${line('m','배경 음악',MUSIC.vol)}${line('s','효과음',SND.vol)}${navigator.vibrate?'<button type="button" class="vb"><span>진동</span><b></b></button>':''}<div class="btns"><button class="mt"></button><button class="go">닫기</button></div></div>`;
  const mt=m.querySelector('.mt'),draw=()=>{ mt.textContent=SND.muted?'소리 켜기':'모두 끄기'; m.querySelectorAll('.vol').forEach(e=>{ const v=e.dataset.k==='m'?MUSIC.vol:SND.vol,r=e.querySelector('input'); r.value=v; r.style.setProperty('--v',v+'%'); e.querySelector('b').textContent=v||'끔'; e.classList.toggle('off',SND.muted||!v); }); const vb=m.querySelector('.vb'); if(vb){ vb.setAttribute('aria-pressed',buzzOn()); vb.lastChild.textContent=buzzOn()?'켜짐':'꺼짐'; vb.onclick=()=>{ setBuzz(!buzzOn()); draw(); SND.tap(); buzz([60,40,60]); }; } updateMute(); };
  m.querySelectorAll('.vol').forEach(e=>{ const music=e.dataset.k==='m',o=music?MUSIC:SND,[a,b]=e.querySelectorAll('button'),r=e.querySelector('input'); let last=0;
    const set=v=>{ if(SND.muted) SND.toggle(); o.vol=v; if(music) updateMusic(); else if(performance.now()-last>110){ last=performance.now(); SND.hit(4); } draw(); };
    r.oninput=()=>set(+r.value); a.onclick=()=>set(o.vol-10); b.onclick=()=>set(o.vol+10); });
  mt.onclick=()=>{ SND.toggle(); MUSIC.sync(); draw(); }; const close=()=>{ m.onclick=null; m.classList.add('hidden'); m.innerHTML=''; };
  m.querySelector('.go').onclick=close; m.onclick=e=>{ if(e.target===m) close(); }; draw(); m.classList.remove('hidden');
}
$('mute-btn').onclick=showSound;
// 편지: 의견 보내기. 쓰다 만 글은 보낼 때까지 남겨 둔다
let mailAt=0;
function showMail(){
  const m=$('ask'); if(!shut('ask')) return; SND.wake(); SND.open(); const MAX=500;
  m.innerHTML=`<div class="sheet mail" role="dialog" aria-modal="true"><h2>의견 보내기</h2><p>버그, 바라는 점, 재미없는 점까지 편하게 적어 줘.</p><textarea maxlength="${MAX}" rows="6" aria-label="의견" placeholder="예: 20층 보스가 너무 세요"></textarea><div class="mc"><span class="nerr" role="alert"></span><span class="n"></span></div><p class="claude">매일 아침 클로드가 피드백을 체크합니다</p><p class="odds">닉네임, 층, 게임 버전, 화면 크기가 같이 가. 비밀번호나 연락처는 적지 마.</p><div class="btns"><button class="no">닫기</button><button class="go">보내기</button></div></div>`;
  const t=m.querySelector('textarea'),n=m.querySelector('.n'),er=m.querySelector('.nerr'),go=m.querySelector('.go'),cnt=()=>{ n.textContent=`${t.value.length} / ${MAX}`; go.disabled=!t.value.trim(); store.set('rein_mail',t.value); };
  t.value=store.get('rein_mail')||''; cnt(); t.oninput=cnt; const close=()=>{ m.onclick=null; m.classList.add('hidden'); m.innerHTML=''; }; m.querySelector('.no').onclick=close; m.classList.remove('hidden');
  go.onclick=async()=>{
    const v=t.value.trim(); if(!v||go.disabled) return; if(DEMO) return er.textContent='체험판에서는 보낼 수 없어'; const w=Math.ceil((mailAt+20000-Date.now())/1000); if(w>0) return er.textContent=`${w}초 뒤에 다시 보낼 수 있어`;
    go.disabled=true; er.textContent='보내는 중...'; const ok=await sendFeedback(v,{v:GAME_V,floor:game.floor,best:game.bestFloor,hero:game.look,w:innerWidth,h:innerHeight});
    if(ok===null){ er.textContent='못 보냈어. 인터넷을 확인하고 다시 눌러 줘'; go.disabled=false; return SND.deny(); }
    mailAt=Date.now(); store.set('rein_mail',''); close(); SND.bless(); toast('고마워! 의견을 잘 받았어');
  };
}
$('mail-btn').onclick=showMail; $('chat-btn').onclick=()=>CHAT.toggle();
const GAME_V=document.querySelector('script[src*="main.js"]')?.src.split('v=')[1]||'';
// 지금 상황에 맞는 곡: 층이 깊어지면 곡이 바뀌고, 보스와 대결은 따로, 스핀이 얼마 안 남으면 빨라지고, 상점에서는 멀리서 들린다
function updateMusic(){
  const duel=$('duel')&&!$('duel').classList.contains('hidden'),f=game.floor;
  if(TOWER.on&&!duel) return MUSIC.scene('tower',{up:Math.floor((game.tower.n-1)/50)%4,tense:game.tower.n%10===0});
  if(mood&&!duel) return MUSIC.scene(mood);
  // 다섯 층마다 스테이지가 바뀌고 곡도 바뀐다. 다 돌면 조와 빠르기가 달라진다
  const lap=Math.floor((f-1)/(ZONES.length*5)),z=Math.floor((f-1)/5)%ZONES.length,k=duel?'boss':game.boss?(f/5|0)%2?'boss':'boss2':(lap%2?['heaven','deep','beach','mush','sakura','jungle','desert','maple','reef','abyss','snow','cloud','aurora','star']:['meadow','field','beach','mush','sakura','jungle','desert','maple','reef','lava','snow','cloud','aurora','star'])[z];
  MUSIC.scene(k,{up:duel?0:[0,2,-2,3][lap%4],lap:duel?0:lap,far:!duel&&(!$('tab-slot').classList.contains('active')||!$('run-modal').classList.contains('hidden')),tense:!duel&&!game.boss&&game.floorState==='play'&&game.spinsLeft<=3});
}
addEventListener('pointerdown',()=>{ SND.wake(); setTimeout(updateMusic,60); },true); setInterval(()=>{ if(!document.hidden) updateMusic(); },900);
// 제 소리가 없는 단추는 눌렀을 때 기본 소리를 낸다
addEventListener('click',e=>{ const b=e.target.closest?.('button,[role=button]'); if(!b||b.disabled) return; const t=performance.now(); setTimeout(()=>{ if(SND.last<t-2) SND.tap(); },30); },true);

// 판을 누르면 최근 12번의 내역을 자세히 보여 준다
$('panel').onclick=()=>{
  const m=$('run-modal');
  // 기본 당첨을 먼저, 그다음 배수를 센 것부터. 막대는 배수의 자릿수에 비례한다
  const row=(h,i)=>{ const W=h.v?h.why||[]:[],B=W.filter(w=>!w[3]),X=W.filter(w=>w[3]).sort((a,b)=>b[3]-a[3]),base=B.reduce((a,w)=>a+w[2],0),top=Math.max(Math.log(2),...X.map(w=>Math.abs(Math.log(w[3]))));
    return `<details class="lg"${i?'':' open'}><summary><b class="${h.win>=h.bet?'on':''}">${h.win>0?'+'+fmt(h.win):'꽝'}</b><small>${h.floor?h.floor+'층 · ':''}베팅 ${fmt(h.bet||10)}</small></summary>${W.length?`<div class="lb"><h4>기본 당첨 <b>${fmt(base)}</b></h4>${B.sort((a,b)=>b[2]-a[2]).map(([t,n,s])=>`<p><span>${t}${n?' '+n:''}</span><em>${base?(p=>p<1?'1% 미만':p+'%')(Math.round(s/base*100)):''}</em></p>`).join('')}${X.length?`<h4>곱해진 배수 <b>${mulT_(X.reduce((a,w)=>a*w[3],1))}</b></h4>${X.map(([t,,,v])=>`<p class="${v<1?'dn':''}"><i style="width:${Math.max(2,Math.abs(Math.log(v))/top*100)}%"></i><span>${t}</span><em>${mulT_(v)}</em></p>`).join('')}`:''}</div>`:''}</details>`; };
  m.innerHTML=`<div class="sheet runs" role="dialog" aria-modal="true"><h2>최근 결과</h2><div class="rbody"><p class="own">기본 당첨에 배수를 모두 곱한 게 딜이야. 배수는 센 것부터 보여 줘.</p>${game.history.map(row).join('')||'<p class="own">아직 돌린 적이 없어</p>'}</div><button class="big-btn">닫기</button></div>`;
  m.querySelector('.big-btn').onclick=()=>{ m.classList.add('hidden'); m.innerHTML=''; };
  m.classList.remove('hidden');
};

// ── 새 판 ─────────────────────────────────────────────
let mood=null; // 판이 끝나는 동안의 음악
const story=(kind,o={})=>SKILL.play(game.hero,2,{kind,look:game.look,mon:game.monster[0],...o});
let falling=false;
async function offerRevive(quick){
  if(falling) return; falling=true; stopAuto(); clearTimeout(autoTimer);
  mood='limbo'; MUSIC.duck(2.2,.02); updateMusic(); const lk=$('spin-btn'); lk.disabled=true;
  if(!quick) await story('fall');
  $('slot-view').classList.add('fallen'); lk.disabled=false; falling=false;
  const c=game.reviveCost;
  if(game.floorWin<game.target&&UNI.balance>=c){
    const why=game.broke?'코인이 다 떨어졌어.':`${game.monster[1]} 체력이 ${fmt(game.target-game.floorWin)} 남았어.`;
    if(await ask({title:'이어서 할까?',text:`${why}\n유니코인 ${c}개로 스핀 5번을 더 받을 수 있어. (가진 유니코인 ${UNI.balance.toLocaleString()}개)`,ok:`${c}개 쓰기`,cancel:'그만하기',extra:reviveOdds})&&UNI.spend('rein',c)){
      game.revive(); game.js.back=1; persist(true); $('ask').classList.add('hidden'); MUSIC.duck(2.6,.02); if(FX.calm) SND.bless(); await story('revive'); mood=null; $('slot-view').classList.remove('fallen'); refreshAll(); updateMusic(); return;
    }
  }
  endRun();
}
async function askEnd(){
  if(game.spinning||falling||clearing) return toast('릴이 멈춘 다음에 눌러줘'); stopAuto();
  if(await ask({title:'이번 판을 끝낼까?',text:`코인과 해금은 사라지고 별조각 ${game.runReward()}개를 받아.\n최고 기록과 유물은 남아.`,ok:'끝내기'})) endRun();
}
$('end-btn').onclick=()=>{ SND.wake(); askEnd(); };
async function endRun(won){
  const lost=game.broke||game.floorState==='fail'; if(game.broke) quest('bust');
  stopAuto(); mood='over';
  const last={earn:game.runEarn,floor:game.floor,best:game.bestFloor,no:game.runNo,why:won?'150층 정복!':game.broke?'파산!':game.floorState==='fail'?`${game.floor}층에서 끝`:'판 정리',record:game.floor>=game.bestFloor&&game.floor>1,old:game.dv<2,sec:game.runSec,rs:game.rs,bal:game.balance};
  const show={look:game.look,mon:game.monster[0],hero:game.hero,sub:`${game.floor}층 ${game.monster[1]}에게 쓰러졌다`},gain=game.newRun();
  persist(true); MUSIC.duck(3.2,.02); updateMusic();
  if(lost&&!FX.calm) await SKILL.play(show.hero,2,{kind:'over',...show}); else SND.over();
  $('slot-view').classList.remove('fallen'); refreshAll(); switchTab('slot');
  showRunModal(last,gain);
}
// 판 통계. 이름은 서버 기록에서 올 수도 있어 글자만 남긴다
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),icoOk=e=>/^[a-z0-9_@!]{1,24}$/i.test(e)?ico(e):'';
// 층마다 한 스핀 평균 딜과 몬스터 체력. 몇 배씩 커지므로 세로축은 자릿수로 그린다
document.addEventListener('click',e=>{ const b=e.target.closest?.('[data-gl]'); if(b){ b.closest('.gbox').classList.toggle('lin',b.dataset.gl==='0'); SND.tap(); } });
function growSvg(r){
  const G=(Array.isArray(r.g)?r.g:[]).map(x=>[Math.floor(+x?.[0]),+x?.[1]]).filter(x=>x[0]>0&&x[0]<=LAST_FLOOR&&x[1]>=0&&x[1]<300); if(G.length<2) return '<div class="sect">딜이 큰 과정</div><p class="own">층을 두 번 넘게 깨면 여기에 그래프가 그려져.</p>';
  const H=G.map(x=>[x[0],Math.log10(hpAt(x[0]))]),a=G[0][0],b=G.at(-1)[0],lo=Math.floor(Math.min(...G.map(x=>x[1]),...H.map(x=>x[1]))),hi=Math.ceil(Math.max(...G.map(x=>x[1]),...H.map(x=>x[1])))||1,W=160,h=80,X=f=>Math.round((f-a)/Math.max(1,b-a)*(W-3)),Y=v=>Math.round((h-3)*(1-(v-lo)/Math.max(1,hi-lo)));
  const path=(L,c)=>{ let o='',k=0,py=null; const x1=X(L.at(-1)[0]); for(let x=0;x<=x1;x++){ while(k<L.length-2&&X(L[k+1][0])<x) k++; const a0=X(L[k][0]),a1=X(L[k+1][0]),t=a1>a0?Math.max(0,Math.min(1,(x-a0)/(a1-a0))):1,y=Math.round(Y(L[k][1])*(1-t)+Y(L[k+1][1])*t),p=py??y,s=Math.min(y,p); o+=`<rect x="${x}" y="${s}" width="2" height="${Math.max(2,Math.abs(y-p)+1)}"/>`; py=y; } return `<g fill="${c}">${o}</g>`; };
  let up=[0,0]; for(let i=1;i<G.length;i++){ const d=(G[i][1]-G[i-1][1])/Math.max(1,G[i][0]-G[i-1][0]); if(d>up[0]) up=[d,G[i][0]]; }
  const mid=(lo+hi)/2,tot=10**(G.at(-1)[1]-G[0][1]),top=Math.max(...G.map(x=>x[1]),...H.map(x=>x[1])),lin=L=>L.map(x=>[x[0],lo+(hi-lo)*10**(x[1]-top)]);
  const one=(cls,A,B,t)=>`<div class="gw ${cls}"><span>${t.map(v=>`<b>${fmtS(v)}</b>`).join('')}</span><svg viewBox="0 0 ${W} ${h}" shape-rendering="crispEdges" role="img" aria-label="${a}층부터 ${b}층까지 한 스핀 평균 딜이 ${fmtS(tot)}배가 됐다"><rect fill="#2c1a28" x="0" y="${Y(mid)}" width="${W}" height="1"/>${path(A,'#e05a4c')}${path(B,'#ffd23c')}</svg><u><b>${a}층</b><b>${b}층</b></u></div>`;
  return `<div class="gbox"><div class="sect">딜이 큰 과정</div><div class="gt"><button type="button" data-gl="0">그냥 보기</button><button type="button" data-gl="1">로그로 보기</button></div><p class="own gl"><i style="background:#ffd23c"></i>한 스핀 평균 딜 <i style="background:#e05a4c"></i>몬스터 체력</p>${one('lg',H,G,[10**hi,10**mid,Math.max(1,10**lo)])}${one('li',lin(H),lin(G),[10**top,10**top/2,0])}<div class="sl"><div><span>${a}층보다 세진 만큼</span><b>×${tot>=100?fmtS(tot):tot.toFixed(1)}</b></div>${up[1]?`<div><span>가장 많이 뛴 층</span><b>${up[1]}층, ×${10**up[0]>=100?fmtS(10**up[0]):(10**up[0]).toFixed(1)}</b></div>`:''}</div></div>`;
}
function statHtml(r,bal){
  if(!r?.n) return '<p class="ch-none">아직 돌린 스핀이 없어. 돌리면 여기에 쌓여.</p>';
  const p1=v=>v>0&&v<.001?'&lt;0.1%':(v*100).toFixed(v<.1?1:0)+'%',F=Object.entries(r.f).filter(x=>x[1][2]>0).sort((a,b)=>b[1][2]-a[1][2]),all=F.reduce((a,x)=>a+x[1][2],0)||1,mx=F[0]?.[1][2]||1,G=Object.entries(r.b||{}).filter(x=>x[1][1]).sort((a,b)=>b[1][2]-a[1][2]),gm=G[0]?.[1][2]||1,xs=v=>'×'+(v>=100?fmtS(v):v.toFixed(v<1.095?2:1));
  const bar=(e,n,c,v,m,t)=>`<div class="sb"><span>${icoOk(e)}</span><div><b>${esc(n)}</b><small>${c}</small><i style="width:${Math.max(2,v/m*100)}%"></i></div><em>${t}</em></div>`,line=(a,b)=>`<div><span>${a}</span><b>${b}</b></div>`;
  const S=Object.entries(r.s).filter(x=>SYM[x[0]]).sort((a,b)=>b[1][1]-a[1][1]),sa=S.reduce((a,x)=>a+x[1][1],0)||1,shop=Math.max(0,r.start+r.win+r.rew-r.bet-bal),n=v=>Math.round(v).toLocaleString();
  const T=Object.entries(game.hs).flatMap(([h,x])=>Object.entries(x.t||{}).filter(([k,v])=>LOOKS.some(l=>l.id===k)&&Array.isArray(v)&&v[0]>=10).map(([k,v])=>({k,n:LOOKS.find(l=>l.id===k).name,sp:v[0],d:v[1]/v[0],w:v[2]/v[0],f:v[3]}))).sort((a,b)=>b.d-a.d);
  return `<div class="stt">${r.mid?'<p class="own">이 판은 통계가 생기기 전에 시작해서 중간부터 셌어.</p>':''}
    <div class="sg">${line('한 스핀 평균 딜',p1(r.hp/r.n))}${line('약한 스핀',p1(r.weak/r.n))}${line('가장 센 한 방',fmtS(r.top[0]))}${line('그때',`${r.top[1]}층`)}</div><p class="own">딜은 몬스터 체력의 몇 %를 깎았는지로 세. 넘친 피해는 빼.</p>
    ${growSvg(r)}
    <div class="sect">딜이 나온 곳</div>${F.slice(0,12).map(([k,[e,c,v]])=>bar(e,k,`${n(c)}번`,v,mx,p1(v/all))).join('')}${G.length?`<div class="sect">공격을 키운 것</div><p class="own">오른쪽은 모든 스핀을 통틀어 공격을 평균 몇 배로 만들었나야. 자주 터지고 셀수록 커.</p>${G.slice(0,16).map(([k,[e,c,v]])=>bar(e,k,`${n(c)}번, 터지면 ${xs(Math.exp(v/c))}`,Math.max(0,v),gm>0?gm:1,xs(Math.exp(v/r.n)))).join('')}`:''}
    ${S.length?`<div class="sect">심볼별 줄 당첨</div>${S.slice(0,9).map(([k,[c,v]])=>bar(game.symTier(k)?k+'@'+game.symTier(k):k,SYM[k].name,`${n(c)}줄`,v,S[0][1][1]||1,p1(v/sa))).join('')}`:''}
    <div class="sect">돈</div><div class="sl">${line('당첨으로 딴 돈',fmtS(r.win))}${line('층 보상',fmtS(r.rew))}${line('베팅한 돈',fmtS(r.bet))}${line('상점과 강화에 쓴 돈',fmtS(shop))}${line('남은 돈',fmtS(bal))}${line('베팅 한 번에 평균',(r.ret/r.n>=1000?fmtS(r.ret/r.n):(r.ret/r.n).toFixed(1))+'배')}</div>
    <div class="sect">이런 일이 있었어</div><div class="sl">${line('스핀',n(r.n)+'번')}${line('깬 층',n(r.fl)+'층')}${line('2배 넘는 공격',n(r.x[0])+'번')}${line('5배 넘는 공격',n(r.x[1])+'번')}${line('10배 넘는 공격',n(r.x[2])+'번')}${line('50배 넘는 공격',n(r.x[3])+'번')}${line('가장 큰 배율',r.mx[0]>1?`×${r.mx[0]>=100?fmtS(r.mx[0]):r.mx[0].toFixed(1)} (${r.mx[1]}층)`:'없음')}${line('한 방에 잡은 몬스터',n(r.one)+'마리')}${line('필살기',n(r.ult)+'번')}${line('번개 2배',n(r.dbl)+'번')}${line('나온 WILD',n(r.wild)+'개')}${line('공짜 스핀',n(r.free)+'번')}${line('아낀 스핀',n(r.save)+'번')}${line('꽝',n(r.miss)+'번')}${line('센 스핀 최고 연속',n(r.best)+'번')}</div>
    ${T.length?`<div class="sect">캐릭터와 직업 비교</div><p class="own">지금까지 한 모든 판. 한 스핀에 몬스터 체력을 평균 얼마나 깎았나. 높은 층일수록 낮게 나와.</p>${T.map(t=>`<div class="sb j"><span class="rank-face">${heroArt(t.k)}</span><div><b>${t.n}</b><small>${n(t.sp)}스핀, ${n(t.f)}층 깸, 약한 스핀 ${p1(t.w)}</small><i style="width:${Math.max(2,t.d/T[0].d*100)}%"></i></div><em>${p1(t.d)}</em></div>`).join('')}`:''}</div>`;
}

// 유니온: 세 캐릭터의 숙련도와 모두에게 주는 힘
function unionHtml(){
  const g=game,sum=g.unionLv,nx=UNION_GIFT.find(u=>u[0]>sum),own=g.hero?(g.hs[g.hero]?g.lvOf(g.hero):0):0;
  return `<div class="un-top"><span>유니온 레벨</span><b>${sum}</b><small>${nx?`${nx[0]}이 되면 별조각 ${nx[1]}개`:'보상을 모두 받았어'}</small></div>`+HEROES.map(h=>{ const r=g.hs[h.id],l=r?g.lvOf(h.id):0,x=+r?.x||0,a=l>1?lvNeed(l):0,b=lvNeed(Math.max(1,l)+1),p=l>=LV_MAX?100:Math.max(0,Math.min(100,(x-a)/(b-a)*100)),[t,v]=UNION[h.id];
    return `<div class="un${h.id===g.hero?' on':''}"><span class="rank-face">${heroArt(h.id)}</span><div><b class="${l>=100?'gold':''}">${h.name} <em>Lv ${l}</em> ${l?titleOf(l):'아직 안 해 봄'}</b><i class="xp"><u style="width:${p}%"></u></i><small>모두에게 ${t} <b>+${+(v*l*100).toFixed(1)}%</b></small></div></div>`; }).join('')+
    (g.hero?`<div class="un-m"><b>${HEROES.find(h=>h.id===g.hero).name} 숙련 보상</b>${MASTERY.map(([l,t])=>`<span class="${own>=l?'ok':''}"><i>${l}</i>${t}</span>`).join('')}</div>`:'');
}
function showUnion(){ const m=$('run-modal'); if(!shut('run-modal')) return; m.innerHTML=`<div class="sheet runs" role="dialog" aria-modal="true"><h2>유니온</h2><p class="own">층을 깨면 그 캐릭터의 숙련도가 올라. 판이 끝나도 남고, 세 캐릭터의 힘은 누구로 하든 같이 붙어.</p><div class="rbody">${unionHtml()}</div><button class="big-btn">닫기</button></div>`; m.querySelector('.big-btn').onclick=()=>{ m.classList.add('hidden'); m.innerHTML=''; }; m.classList.remove('hidden'); }
function showRunModal(last,gain){
  const m=$('run-modal');
  // 한 화면에 다 들어오게 탭으로 나눈다. 살 수 있는 게 있는 탭에는 불이 켜진다
  const TB=[['st','통계'],['hero','캐릭터'],['evo','진화'],['meta','성장'],['rx','유물'],['card','카드'],['uni','유니온']];
  m.innerHTML=`<div class="sheet runs" role="dialog" aria-modal="true"><h2>${last.why}</h2><div class="rst"><span><small>간 층</small><b>${last.floor}층</b></span><span><small>점수</small><b>${fmtS(last.earn)}</b></span><span><small>시간</small><b>${playText(last.sec)}</b></span><span><small>별조각</small><b>+${gain}</b></span></div>${last.record?'<p class="rec">최고 층 기록이야!</p>':''}
    <div class="qtabs rtabs">${TB.map(([k,t])=>`<button data-t="${k}">${t}</button>`).join('')}</div><div class="rbody"><div data-p="st">${statHtml(last.rs,last.bal)}</div><div data-p="hero"><div id="hc"></div></div><div data-p="evo"><div id="jr"></div></div><div data-p="meta"><div id="run-mark"></div><p class="own">가진 별조각 ${ico('shard')}<b id="shards"></b></p><div id="run-meta"></div><button class="swap">${ico('uni')} 20개를 ${ico('shard')} 5개로 바꾸기</button></div><div data-p="rx"><div id="rxb"></div></div><div data-p="card"><div id="cdb"></div></div><div data-p="uni"></div></div><button class="rmore" hidden>아래에 더 있어 ▼</button><button class="big-btn">새 판 시작</button></div>`;
  const tab=k=>{ m.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===k)); m.querySelectorAll('[data-p]').forEach(p=>p.hidden=p.dataset.p!==k); m.querySelector('.jback')?.onclick(); body.scrollTop=0; hint(); };
  const body=m.querySelector('.rbody'),mo=m.querySelector('.rmore'),hint=()=>{ mo.hidden=body.scrollHeight-body.clientHeight-body.scrollTop<10; }; body.onscroll=hint; mo.onclick=()=>body.scrollBy({top:body.clientHeight*.8,behavior:'smooth'});
  m.querySelector('.rtabs').onclick=e=>{ const b=e.target.closest('[data-t]'); if(b){ SND.tap(); tab(b.dataset.t); } };
  const draw=()=>{
    m.querySelector('[data-p=uni]').innerHTML=unionHtml();
    const lit=(k,v)=>m.querySelector(`[data-t=${k}]`).classList.toggle('lit',v); lit('meta',game.markLeft>0||META_ITEMS.some(i=>(game.meta[i.id]||0)<i.max&&game.metaPrice(i)<=game.shards)); lit('rx',game.gachaPrice(1)<=game.shards);
    $('shards').textContent=game.shards; $('rxb').replaceChildren(GACHA.panel(draw));
    markBox($('run-mark'),draw); const box=$('run-meta'); box.innerHTML='';
    for(const it of META_ITEMS){
      const lv=game.meta[it.id]||0,max=lv>=it.max,cost=game.metaPrice(it);
      box.appendChild(row({e:it.e,name:it.name,note:it.max===Infinity?`Lv ${lv}`:'',desc:accText(it.id,lv,it.desc),label:max?'완료':ico('shard')+cost,owned:max,poor:game.shards<cost,
        on:()=>{ if(game.buyMeta(it.id)){ SND.buy(); draw(); persist(); } else SND.deny(); }}));
    }
  };
  cardPanel($('cdb')); draw(); tab(game.markLeft>0?'meta':last.rs.n?'st':m.querySelector('.lit')?.dataset.t||'hero');
  jobRow($('jr'),draw); heroCards($('hc'),game.hero,id=>{ game.setHero(id); jobRow($('jr'),draw); cardPanel($('cdb')); draw(); persist(); });
  const sw=m.querySelector('.swap'); sw.hidden=UNI.balance<20;
  sw.onclick=()=>{ if(UNI.spend('rein',20)){ game.shards+=5; SND.buy(); draw(); persist(); } sw.hidden=UNI.balance<20; };
  // 성장이나 유물을 보다가 캐릭터 고르기를 놓치지 않게, 시작하기 전에 누구로 할지 한 번 묻는다
  m.querySelector('.sheet>.big-btn').onclick=async()=>{
    if(!$('ask').classList.contains('hidden')) return; const h=HEROES.find(x=>x.id===game.hero); SND.tap(); if(!h) return tab('hero');
    if(!await ask({title:`${h.name}${josa(h.name,'으로','로')} 시작할까?`,text:`${h.job}. 판을 시작하면 끝날 때까지 못 바꿔.`,ok:'시작',cancel:'캐릭터 바꾸기',extra:x=>{ x.className='ask-x who'; x.innerHTML=heroArt(h.id); }})) return tab('hero');
    mood=null; m.classList.add('hidden'); m.innerHTML=''; SND.wake(); MUSIC.hush(); SND.start(); refreshAll(); persist(); updateMusic();
    if(game.pendingMilestone!=null) showMilestoneModal(game.pendingMilestone);
  };
  m.classList.remove('hidden');
}

// ── 겹치는 효과는 한 번 분량이 아니라 지금까지 쌓인 값으로 보여 준다: [무엇, n번 쌓였을 때 값]
const mulT=v=>'×'+(v<100?String(+v.toFixed(2)):fmt(Math.round(v))),addT=v=>'+'+fmt(Math.round(v*100))+'%';
const ACC={
  m_start:['시작 코인',n=>'+'+fmt(500*n)],m_luck:['모든 당첨금',n=>mulT(1.1**n)],m_coin:['버는 코인, 공격력은 그대로',n=>mulT(1.25**n)],
  up_match_mult:['줄 배율',n=>addT(.06*n)],up_sym_val:['모든 심볼 가치',n=>addT(.05*n)],up_scatter_bonus:['폭탄 보너스',n=>mulT(1.12**n)],up_wild_power:['줄의 WILD 1개당 배율',n=>addT(.1*n)],up_mega_jackpot:['MEGA 잭팟 보너스',n=>mulT(1.12**n)],
  r_line:['모든 줄 당첨금',n=>mulT(1.15**n)],r_fruit:['과일 네 종류 당첨금',n=>mulT(1.35**n)],r_metal:['벨과 별 줄 당첨금',n=>mulT(1.4**n)],r_gem:['다이아, 머니백, 왕관 당첨금',n=>mulT(1.5**n)],r_wild:['줄의 WILD 1개당 배율',n=>addT(.3*n)],r_scatter:['폭탄, MEGA 보너스',n=>mulT(1.55**n)],r_combo:['콤보 보너스',n=>mulT(1.6**n)],r_crit:['당첨금 3배가 될 확률',n=>Math.round((1-.92**n)*100)+'%'],r_time:['층마다 스핀',n=>'+'+n],r_first:['층의 첫 3스핀 당첨금',n=>mulT(1.4**n)],r_last:['층의 마지막 3스핀 당첨금',n=>mulT(1.5**n)],r_save:['층 보상 코인',n=>addT(.6*n)],
};
const accNow=(id,n)=>ACC[id]?`<b class="acc">${ACC[id][1](n)}</b>`:'';
const accText=(id,n,desc)=>ACC[id]?`${ACC[id][0]}<br>${accNow(id,n)} <span class="nx">다음 ${ACC[id][1](n+1)}</span>`:desc;

// ── 상점과 내 정보 ──────────────────────────────────
function row({e,name,note,desc,bars,label,owned,poor,on,extra,k}){
  const d=document.createElement('div'); d.className='shop-item'+(owned?' shop-owned':'');
  d.innerHTML=`<span class="shop-emoji">${ico(e)}</span><div class="shop-info"><div class="shop-name">${name}${note?` <span class="own-count">${note}</span>`:''}</div><div class="shop-desc">${desc}</div>${bars||''}</div>`;
  const b=document.createElement('button'); b.className='shop-btn'+(owned?' owned':poor?' poor':''); b.disabled=!!owned; b.innerHTML=label; b.onclick=on; b.dataset.k=k||name;
  d.appendChild(b); if(extra) d.appendChild(extra);
  return d;
}
const barsOf=(n,max)=>`<div class="lvbars">${Array.from({length:max},(_,i)=>`<span class="lvbar${i<n?' filled':''}"></span>`).join('')}</div>`;
const head=t=>{ const d=document.createElement('div'); d.className='sect'; d.textContent=t; return d; };
// 사는 버튼을 꾹 누르면 뗄 때까지 연달아 산다
let holding=false,holdT=0,held=0,holdK='';
function holdStart(e){
  const b=e.target.closest('#shop-content .shop-btn,#upg-content .shop-btn,#run-meta .shop-btn'); if(!b||b.disabled) return; const box=b.closest('#shop-content,#upg-content,#run-meta'),name=b.dataset.k; held=0; holdK=name;
  const again=()=>{ const q=[...box.querySelectorAll('.shop-btn')].find(x=>x.dataset.k===name); if(!holding||!q||q.disabled||q.classList.contains('poor')||!$('unlock-popup').classList.contains('hidden')) return holdEnd(); held++; q.onclick(); buzz(8); holdT=setTimeout(again,Math.max(35,160-held*12)); };
  clearTimeout(holdT); holdT=setTimeout(()=>{ holding=true; again(); },380);
}
function holdEnd(){ clearTimeout(holdT); if(!holding) return; holding=false; persist(); if(held>1){ const c=CONSUMABLE_ITEMS.find(x=>x.id===holdK); toast(c?`${c.name} ${held}개 구매! 지금 ${game.ownedConsumables[c.id]}개`:`${held}번 연달아 샀어`,c?.e); } }
addEventListener('pointerdown',holdStart); for(const e of ['pointerup','pointercancel','blur']) addEventListener(e,holdEnd); addEventListener('touchmove',()=>{ if(!holding) clearTimeout(holdT); },{passive:true});
addEventListener('click',e=>{ if(held&&e.target.closest?.('.shop-btn')){ e.stopPropagation(); e.preventDefault(); } held=0; },true); // 손을 뗄 때 한 번 더 사지 않게
addEventListener('contextmenu',e=>{ if(e.target.closest('.shop-btn')) e.preventDefault(); });

// 공격력: 한 스핀에 나올 수 있는 피해
const LENS='<svg viewBox="0 0 9 9" width="18" height="18" shape-rendering="crispEdges" aria-hidden="true"><path fill="#ffe07a" d="M2 0h3v1H2zM1 1h1v1H1zM5 1h1v1H5zM0 2h1v3H0zM6 2h1v3H6zM1 5h1v1H1zM5 5h1v1H5zM2 6h3v1H2zM6 6h1v1H6zM7 7h1v1H7zM8 8h1v1H8zM7 6h1v1H7zM8 7h1v1H8z"/><path fill="#8fd0ff" d="M2 1h3v1H2zM1 2h5v3H1zM2 5h3v1H2z"/><path fill="#fff" d="M2 2h1v1H2z"/></svg>';
const powerText=p=>{ return `공격력 <b>${fmtS(p.min)}~${fmtS(p.max)}</b>${LENS}`; };
let powT=0;
// 가운데 줄: 걸려 있는 상태, 없으면 보스 규칙, 그것도 없으면 스테이지 이름
function updateNote(){ const b=game.boss,j=[game.jobNote,game.aug('third')?(k=>k?`종까지 ${k}`:'다음은 종!')(2-game.runSpins%3):'',game.aug('fruit')&&!game.tower?`과일 ${game.fk}/${AV.fup}`:'',game.weapon==='trump'?`다음 카드 ×${WV.deal[game.runSpins%4]}`:''].filter(Boolean).join(' '),x=game.hexNote; $('floor-rule').innerHTML=j||x?`<em class="jn">${j}${j&&x?' ':''}${x?`<u>${x}</u>`:''}</em>`:b?(game.rule?b.desc:'규칙을 훔쳤어'):`<i>${game.tower?['노을 지는 탑','달밤의 탑','별바다의 탑','끝없는 공허'][game.place-15]:game.zone[0]}</i>`; }
// 잠깐 기다렸다가 조금씩 나눠 잰다. 그 사이에 또 사거나 스핀을 돌리면 처음부터 다시 기다린다
function updatePower(ms=30){ clearTimeout(powT); updateNote(); const step=()=>{ if(game.spinning) return; if(holding){ powT=setTimeout(step,200); return; } const p=game.powStep(); if(!p){ powT=setTimeout(step,0); return; } $('pow').innerHTML=powerText(p); document.querySelectorAll('.powcard').forEach(c=>powFill(c,p)); }; powT=setTimeout(step,ms); }
const powFill=(d,p,old)=>{ d.classList.toggle('stale',!!old); d.innerHTML=`<span><small>공격력, 평균 ${fmtS(Math.round(p.avg))}</small><b>${fmtS(p.min)} ~ ${fmtS(p.max)}</b>${unitRow(p.avg)}</span><em>${LENS}</em>`; };
function powerCard(){ const p=game._pw||game.power(),d=document.createElement('button'),old=p.key!==game.powKey; d.type='button'; d.className='powcard'; d.setAttribute('aria-label','공격력 확률 그래프 보기'); powFill(d,p,old); if(old) updatePower(280); d.onclick=showPower; return d; }
// 피해는 몇 배씩 벌어지므로 칸의 폭도 같은 배수로 나눈다. 그러면 종 모양이 드러난다
function distBins(hit,n,N=hit.length,lo=hit[0],hi=hit[hit.length-1]){
  const B=hi/lo<1.5?1:n,step=(hi/lo)**(1/B),bins=[]; for(let i=0;i<B;i++) bins.push({a:i?lo*step**i:lo,b:i===B-1?hi:lo*step**(i+1),p:0});
  for(const v of hit) bins[B<2?0:Math.min(B-1,Math.floor(Math.log(v/lo)/Math.log(step)+1e-9))].p+=1/N; return {bins,lo,hi,step,B,top:Math.max(...bins.map(b=>b.p))};
}
// 막대와 그 위의 부드러운 곡선(이웃 칸을 섞은 값)을 도트 격자에 맞춰 그린다
// gh: 견줄 그래프(무기나 분포를 뺀 것). 점선으로 겹쳐 그린다
function distSvg(hit,left,n,H,N,gh){
  if(!hit.length) return ''; const G=gh?.hit?.length?gh:null,lo=G?Math.min(hit[0],G.hit[0]):hit[0],hi=G?Math.max(hit.at(-1),G.hit.at(-1)):hit.at(-1),{bins,top:t0}=distBins(hit,n,N,lo,hi),gb=G?distBins(G.hit,n,G.N,lo,hi).bins:null,top=Math.max(t0,...(gb||[]).map(b=>b.p)),W=150,h=H/2,w=W/bins.length,K=[.06,.24,.4,.24,.06],sm=bins.map((_,i)=>{ let a=0,b=0; K.forEach((k,j)=>{ const q=bins[i+j-2]; if(q){ a+=q.p*k; b+=k; } }); return a/b; });
  const y=p=>Math.round(h-2-p/top*(h-6)); let g='',c=''; bins.forEach((b,i)=>{ const x=Math.round(i*w),x2=Math.round((i+1)*w); if(b.p) g+=`<rect x="${x}" y="${Math.min(h-2,y(b.p))}" width="${Math.max(1,x2-x-1)}" height="${h-Math.min(h-2,y(b.p))}" fill="${left&&b.a>=left?'#e0a020':'#c85a3c'}"/>`; });
  let py=null; for(let x=0;x<W;x++){ const t=(x+.5)/w-.5,i=Math.max(0,Math.min(sm.length-1,Math.floor(t))),f=Math.max(0,Math.min(1,t-i)),v=sm[i]*(1-f)+(sm[i+1]??sm[i])*f,Y=y(v),a=py===null?Y:Math.min(Y,py),z=py===null?1:Math.max(1,Math.abs(Y-py)); c+=`<rect x="${x}" y="${a}" width="1" height="${z}"/>`; py=Y; }
  return `<svg class="dsvg" viewBox="0 0 ${W} ${h}" preserveAspectRatio="none" style="height:${H}px" shape-rendering="crispEdges" aria-hidden="true">${g}<g fill="#fff4d0">${c}</g>${gb?`<path fill="#8fd0ff" d="${gb.map((b,i)=>{ const x=Math.round(i*w),x2=Math.round((i+1)*w); let o=''; if(b.p) for(let q=x;q<x2;q+=2) o+=`M${q} ${Math.min(h-2,y(b.p))}h1v1h-1z`; return o; }).join('')}"/>`:''}</svg>`;
}
// 공격력 분포: 지금 판을 복사해 4,000번 돌려 보고 얼마가 얼마나 자주 나오는지 막대로 보여 준다
const pct=x=>x<=0?'0%':x>=.995&&x<1?'99%+':x>=.1?Math.round(x*100)+'%':x>=.001?(x*100).toFixed(1)+'%':'0.1% 미만';
// 부활하면 잡을 수 있나: 지금 상태를 복사해 되살린 다음 다섯 스핀을 여러 번 돌려 본다 (필살기, 처형, 저주까지 전부 들어간다)
function reviveOdds(box){
  const N=400,s=JSON.stringify(game.getState()),left=game.target-game.floorWin,mk=()=>{ const g=new SlotGame(); g.applyState(JSON.parse(s)); g.revive(); return g; }; let i=0,one=0,win=0;
  box.innerHTML=`<p class="od">잡을 확률 계산 중...</p><button type="button" class="fxb">공격력 자세히 보기</button>`; box.querySelector('button').onclick=()=>{ SND.tap(); showPower(mk()); };
  const step=()=>{ if(!box.isConnected) return; for(let k=0;k<20&&i<N;k++,i++){ const g=mk(); let n=0; while(g.floorState==='play'&&n++<30&&!g.broke){ if(g.skillReady&&!g.skillOn&&!g.freeLeft) g.useSkill(); if(g.floorState==='play'){ g.spin(); g.resolve(); } if(n===1&&g.floorState==='clear') one++; } if(g.floorState==='clear') win++; }
    if(i<N) return setTimeout(step,8); const p=v=>v?v===N?'거의 100%':pct(v/N):'거의 0%'; box.querySelector('.od').innerHTML=`남은 체력 <b>${fmtS(left)}</b><br>첫 스핀 한 방에 잡을 확률 <b>${p(one)}</b><br>스핀 5번 안에 잡을 확률 <b class="${win/N>=.5?'hi2':win/N<.15?'lo2':''}">${p(win)}</b>`; };
  setTimeout(step,30);
}
async function showPower(src){
  const game=src instanceof SlotGame?src:MAIN,over_=src instanceof SlotGame;
  if(game.spinning) return toast('릴이 멈춘 다음에 볼 수 있어');
  const m=$('run-modal'); if(!m.classList.contains('hidden')) return; m.classList.toggle('over',over_);
  const N=4000,left=Math.max(0,game.target-game.floorWin),all=[]; SND.open();
  m.innerHTML=`<div class="sheet dist" role="dialog" aria-modal="true"><h2>공격력 확률</h2><p class="ds">계산 중...</p><button class="big-btn">닫기</button></div>`; m.classList.remove('hidden');
  let live=true; const close=()=>{ live=false; m.onclick=null; m.classList.add('hidden'); m.classList.remove('over'); m.innerHTML=''; }; m.querySelector('.big-btn').onclick=close; m.onclick=e=>{ if(e.target===m) close(); };
  for(let i=0;i<8;i++){ await delay(16); if(!live) return; all.push(...game.sample(N/8,20261229+i*7919)); }
  all.sort((a,b)=>a-b); const hit=all.filter(x=>x>0),miss=(N-hit.length)/N,over=v=>{ let a=0,b=N; while(a<b){ const k=a+b>>1; all[k]<v?a=k+1:b=k; } return (N-a)/N; };
  if(!hit.length){ m.querySelector('.ds').textContent='이 설정으로는 피해가 나오지 않아'; return; }
  const bent=!over_&&(game.weapon||game.au.some(id=>AUGOF(id).g==='dist')),pl=bent?(()=>{ const g=new SlotGame(); g.applyState(JSON.parse(JSON.stringify(game.getState()))); if(g.wp[g.hero]) g.wp[g.hero].w=null; g.au=g.au.filter(id=>AUGOF(id).g!=='dist'); return g.sample(1500).filter(x=>x>0).sort((a,b)=>a-b); })():null;
  const rl=pl?.length?Math.min(hit[0],pl[0]):hit[0],rh=pl?.length?Math.max(hit.at(-1),pl.at(-1)):hit.at(-1),{bins,lo,hi,step,B,top}=distBins(hit,24,N,rl,rh),q=k=>all[Math.min(N-1,Math.floor(N*k))],kill=over(left);
  m.querySelector('.ds').outerHTML=`<p class="ds">베팅 ${fmt(game.bet)} · 지금 상태로 ${fmt(N)}번 돌려 본 결과${all[N-1]>=1e16?`<br>단위는 하나 뒤로 갈 때마다 1만 배<br>${unitRow(q(.5)||hi)}`:''}</p>
    ${pl?'<p class="own gl2"><i></i>지금 <u></u>무기와 분포 증강을 뺐을 때</p>':''}<div class="dpick"></div><div class="dwrap">${distSvg(hit,left,24,150,N,pl?{hit:pl,N:1500}:null)}<div class="dbars">${bins.map((b,i)=>`<button data-i="${i}" aria-label="${fmtS(b.a)}부터 ${fmtS(b.b)}, ${pct(b.p)}"></button>`).join('')}</div></div>
    <div class="dax"><span>${fmtS(lo)}</span><span>${fmtS(B<2?lo:lo*step**(B/2))}</span><span>${fmtS(hi)}</span></div>
    ${left&&kill>0?`<div class="dleg"><i></i>한 방에 잡는 피해</div>`:''}
    <div class="dtab"><div>두 번에 한 번은<b>${q(.5)>0?fmtS(q(.5))+' 이상':'꽝'}</b></div><div>열 번에 한 번은<b>${q(.9)>0?fmtS(q(.9))+' 이상':'꽝'}</b></div><div>백 번에 한 번은<b>${fmtS(q(.99))} 이상</b></div><div>꽝<b>${pct(miss)}</b></div>${left?`<div class="w">남은 체력 ${fmtS(left)}, 한 방에 잡을 확률<b>${pct(kill)}</b></div>`:''}</div>
    <p class="ds">필살기와 저주 피해, 다시 돌리기는 빼고 셌어. 막대를 누르면 자세히 나와.</p>`;
  const bars=[...m.querySelectorAll('.dbars button')],pick=i=>{ bars.forEach((e,j)=>e.classList.toggle('on',i===j)); const b=bins[i]; m.querySelector('.dpick').innerHTML=`<b>${fmtS(b.a)} ~ ${fmtS(b.b)}</b><span>나올 확률 <em>${pct(b.p)}</em> · 이보다 세거나 같을 확률 <em>${pct(over(b.a))}</em></span>`; };
  bars.forEach((e,i)=>e.onclick=()=>{ pick(i); SND.tap(); }); pick(bins.findIndex(b=>b.p===top));
}
$('pow').onclick=showPower; $('tw-btn').onclick=()=>game.tower?TOWER.close():TOWER.open();
// 다시 그린 뒤에도 방금 누른 단추가 같은 자리에 있게 한다. 글이 길어져 칸 높이가 바뀌어도 손가락 밑에서 달아나지 않는다
let lastBuy='';
function steady(redraw){
  const at=()=>{ const b=lastBuy&&[...document.querySelectorAll('#shop-content .shop-btn,#upg-content .shop-btn')].find(x=>x.dataset.k===lastBuy&&x.offsetParent); return b?[b.getBoundingClientRect(),b.closest('#shop-view,#upg-view')]:null; },mid=r=>r.top+r.height/2;
  const a=at(); redraw(); const b=a&&at(); if(b){ const d=mid(b[0])-mid(a[0]); if(d) b[1].scrollTop+=d; }
}
addEventListener('pointerdown',e=>{ lastBuy=e.target.closest?.('.shop-btn')?.dataset.k||''; },true);
function bought(ok,redraw,pop,no='코인이 모자라'){
  if(!ok){ SND.deny(); toast(no); return; }
  SND.buy(); updateBalance(); updateBet(); steady(redraw); persist();
  if(pop) popup(...pop);
}
const coin=n=>ico('coin')+fmt(n);

// ── 몬스터 카드 ──────────────────────────────────────
const cardNew=new Set(); let cardSel='m_slime';
const CARD_ORDER=[...MONSTERS.flat().map(m=>m[0]),...BOSSES.map(b=>'b_'+b.id)];
const faceOf=id=>`<span class="cface">${heroArt(id)}</span>`,deckHtml=()=>`${game.cc?faceOf(game.cc):'<span class="e">+</span>'}${Array.from({length:CARD_SLOTS},(_,i)=>game.deck[i]?qIcon(game.deck[i]):'<span class="e">+</span>').join('')}`;
let cardTab='mon',ccSel=null;
function buildCards(){ $('tab-card').classList.remove('lit'); cardPanel($('card-content')); }
// 카드 탭, 판 준비 창, 층 사이 창이 같은 화면을 쓴다
function cardPanel(el){
  const scroller=el.closest('.rbody,#card-view'),again=()=>{ const t=scroller?.scrollTop||0; cardPanel(el); if(scroller){ scroller.scrollTop=t; scroller.onscroll?.(); } },own=CARDS.filter(c=>game.cardLv(c.id)).length,chars=LOOKS.filter(l=>game.ccLv(l.id)).length; el.classList.add('cardp');
  if(cardNew.size&&!cardNew.has(cardSel)) cardSel=[...cardNew].at(-1); if(!ccSel) ccSel=game.cc||LOOKS.find(l=>game.ccLv(l.id))?.id||'rose';
  const act=(f,no)=>{ if(game.spinning) return toast('릴이 멈춘 다음에 바꿀 수 있어'); if(!game.canDeck) return toast('이 층은 이미 시작했어. 층을 깨고 전리품을 고를 때 바꿀 수 있어'); if(f()){ SND.relic(); persist(); again(); updatePower(); checkQuests(); } else SND.deny(); };
  let body='';
  if(cardTab==='mon'){
    const c=CARDOF(cardSel),n=game.cards[cardSel]||0,lv=game.cardLv(cardSel),on=game.deck.includes(cardSel),nx=CARD_NEED[lv],zi=MONSTERS.findIndex(z=>z.some(m=>m[0]===cardSel)),where=c.boss?'보스로 나와':`${ZONES[zi][0]}, ${zi*5+1}~${zi*5+4}층`,seen=n||game.cnt[cardSel];
    body=`<section class="cinfo"><span class="pic${lv?'':seen?' dim':' hid'}">${qIcon(cardSel)}</span><div><b>${seen?c.name:'???'}</b> <small>${lv?'Lv '+lv:'미완성'}</small><p>${c.d(c.a+c.b*Math.max(0,lv-1))}</p>${lv&&nx?`<p class="nx">다음 레벨: ${c.d(c.a+c.b*lv)}</p>`:''}<small>${where}</small><i class="cb2"><u style="width:${nx?Math.min(100,(n-(CARD_NEED[lv-1]||0))/(nx-(CARD_NEED[lv-1]||0))*100):100}%"></u></i><small>${nx?`조각 ${n} / ${nx}`:'다 키웠어'}</small></div></section>
    <button class="big-btn ceq" ${lv?'':'disabled'}>${!lv?`조각 ${nx-n}개를 더 모으면 장착할 수 있어`:on?'빼기':game.deck.length>=CARD_SLOTS?'자리가 없어. 먼저 하나를 빼 줘':'장착하기'}</button>
    <p class="own">몬스터를 잡으면 절반 확률로 조각이 나와. 보스는 반드시 나와. 무한의 탑에서도 나와. 세 장까지 껴.</p>
    <div class="cgrid">${CARD_ORDER.map(id=>{ const l=game.cardLv(id),k=game.cards[id]||0,q=CARD_NEED[l],s=k||game.cnt[id]; return `<button data-c="${id}" class="${l?'':s?'dim':'hid'}${game.deck.includes(id)?' eq':''}${cardNew.has(id)?' new':''}" aria-pressed="${id===cardSel}" aria-label="${s?CARDOF(id).name:'아직 못 만난 몬스터'}${l?' 레벨 '+l:''}">${qIcon(id)}<small>${l?'Lv '+l:k?`${k}/${q}`:''}</small></button>`; }).join('')}</div>`; cardNew.clear();
  } else if(cardTab==='char'){
    const L=LOOKS.find(l=>l.id===ccSel),J=JOB(ccSel),lv=game.ccLv(ccSel),s=CHAR_S[J?.tier||0],A=ASSIST[J?LINE(ccSel)[0]:ccSel](s),[p,a]=CHAR_RATE(Math.max(1,lv)),f=game.ccFloors(ccSel),nx=CHAR_LV[lv-1],pc=v=>Math.round(v*100)+'%',on=game.cc===ccSel;
    body=`<section class="cinfo ch"><span class="pic${lv?'':' hid'}">${heroArt(ccSel)}</span><div><b>${L.name}</b> <small>${J?J.tier+'차 직업':'캐릭터'}${lv?', Lv '+lv:''}</small><p><em>패시브 ${pc(p)}</em> <b>${A[0]}</b><br>${A[1]}</p><p><em class="ac">액티브 ${pc(a)}</em> <b>${A[2]}</b><br>${A[3]}</p><i class="cb2"><u style="width:${lv?nx?Math.min(100,(f-(CHAR_LV[lv-2]||0))/(nx-(CHAR_LV[lv-2]||0))*100):100:0}%"></u></i><small>${!lv?(J?`${TIER_FLOOR[J.tier]}층에서 이 직업으로 전직하거나 무한의 탑에서 얻어`:'이 캐릭터로 한 판 하거나 무한의 탑에서 얻어'):nx?`이 모습으로 깬 층 ${f} / ${nx}`:'다 키웠어'}</small></div></section>
    <button class="big-btn ceq" ${lv?'':'disabled'}>${!lv?'아직 없는 카드야':on?'빼기':game.cc?'이 카드로 바꾸기':'장착하기'}</button>
    <p class="own">한 장만 껴. 스핀을 돌리다 보면 가끔 나타나서 패시브나 액티브 하나를 써 주고 가. 그 직업으로 층을 깰수록 레벨이 올라서 더 자주 나와.</p>
    ${HEROES.map(h=>`<div class="cgrid ch">${[h,...JOBS.filter(j=>j.hero===h.id).sort((x,y)=>x.tier-y.tier)].map(l=>{ const v=game.ccLv(l.id); return `<button data-h="${l.id}" class="${v?'':'hid'}${game.cc===l.id?' eq':''}" aria-pressed="${l.id===ccSel}" aria-label="${l.name}${v?' 레벨 '+v:' 없음'}">${faceOf(l.id)}<small>${v?'Lv '+v:l.tier?l.tier+'차':''}</small></button>`; }).join('')}</div>`).join('')}`;
  }
  else { const S=game.cardSets,won=S.filter(x=>x.h>=x.all),bar=x=>`<div class="cs${x.h>=x.all?' ok':''}"><div><b>${x.n}</b><small>${x.t}</small><i class="cb2"><u style="width:${x.h/x.all*100}%"></u></i></div><em>${x.h>=x.all?`×${x.m}`:`${x.h}/${x.all}`}<small>${x.h>=x.all?'받는 중':'×'+x.m}</small></em></div>`;
    body=`<p class="own">카드는 끼지 않아도 힘이 돼. 레벨마다 당첨금 +1%, 끝까지 키운 몬스터와 캐릭터 카드는 한 장에 +5%. 아래 세트를 채우면 전체에 곱해져.</p><div class="sl2"><div>끝까지 키운 카드<b>${game.cardMax}장</b></div><div>채운 세트<b>${won.length}/${S.length}</b></div></div>${[...S].sort((x,y)=>(y.h>=y.all)-(x.h>=x.all)||y.h/y.all-x.h/x.all).map(bar).join('')}`; }
  el.innerHTML=`<div class="cdeck"><div class="sl">${game.cc?`<button class="cc" data-h="${game.cc}" aria-label="캐릭터 카드">${faceOf(game.cc)}<i>${game.ccLv(game.cc)}</i></button>`:'<span class="cc" data-t2="char">캐릭터</span>'}${Array.from({length:CARD_SLOTS},(_,i)=>{ const id=game.deck[i]; return id?`<button data-c="${id}" aria-label="${CARDOF(id).name}">${qIcon(id)}<i>${game.cardLv(id)}</i></button>`:'<span data-t2="mon">+</span>'; }).join('')}</div><p>모은 카드의 힘 <b>${game.cardPow>=3?'×'+game.cardPow.toFixed(1):'+'+Math.round((game.cardPow-1)*100)+'%'}</b></p></div>
    <div class="qtabs ctabs"><button data-t2="mon" aria-pressed="${cardTab==='mon'}">몬스터 ${own}/${CARDS.length}</button><button data-t2="char" aria-pressed="${cardTab==='char'}">캐릭터 ${chars}/${LOOKS.length}</button><button data-t2="set" aria-pressed="${cardTab==='set'}">완성 보너스</button></div>${body}`;
  el.onclick=e=>{ const b=e.target.closest('[data-c],[data-h],[data-t2]'); if(!b) return; e.stopPropagation(); SND.tap(); if(b.dataset.t2) cardTab=b.dataset.t2; else if(b.dataset.c){ cardTab='mon'; cardSel=b.dataset.c; } else { cardTab='char'; ccSel=b.dataset.h; } again(); };
  if(el.querySelector('.ceq')) el.querySelector('.ceq').onclick=e=>{ e.stopPropagation(); act(()=>cardTab==='mon'?game.setCard(cardSel):game.setCC(ccSel)); };
}
// 층 사이에서 여는 카드 창
function cardSheet(then){
  const m=$('run-modal'); if(!m.classList.contains('hidden')) return; SND.open(); m.classList.add('over');
  m.innerHTML=`<div class="sheet runs" role="dialog" aria-modal="true"><h2>카드 고르기</h2><p class="own">${game.boss?`다음은 ${game.floor}층 보스 ${game.boss.name}: ${game.boss.desc}`:`다음은 ${game.floor}층 ${game.monster[1]}`}</p><div class="rbody"><div></div></div><button class="big-btn done">다 골랐어</button></div>`;
  m.classList.remove('hidden'); cardPanel(m.querySelector('.rbody>div')); m.querySelector('.done').onclick=()=>{ m.classList.add('hidden'); m.classList.remove('over'); m.innerHTML=''; then?.(); };
}

let shopTab=0;
function buildShop(){
  const el=$('shop-content'); el.innerHTML=''; el.appendChild(powerCard());
  const tb=document.createElement('div'); tb.className='qtabs shopt'; el.appendChild(tb); let sec=0; const can=[0,0,0,0];
  // 스핀이 도는 동안 풀이나 그리드가 바뀌면 결과가 어긋나므로 멈춘 뒤에만 산다
  const buy=(f,redraw,pop,no)=>()=>{ if(game.spinning) return toast('릴이 멈춘 다음에 살 수 있어'); bought(f(),redraw,pop,no); };
  const add=(title,items)=>{ const n=sec++; can[n]=items.some(i=>i&&!i.owned&&!i.poor); if(n!==shopTab) return; el.appendChild(head(title)); items.forEach(i=>i&&el.appendChild(row(i))); },own=id=>game.unlockedSymIds.has(id);
  // 잠긴 심볼은 여는 단추, 연 심볼은 그 자리에서 강화하는 단추
  const lock=id=>{ const i=PERMANENT_ITEMS.find(x=>x.sym===id),s=SYM[id]; return {k:'open_'+id,e:id,name:s.name,note:'잠김',desc:i.desc,label:coin(i.price),poor:game.balance<i.price,on:buy(()=>game.unlockSymbol(i.id),buildShop,[s.e,s.name+' 해금!',i.desc])}; };
  const up=(id,o={})=>{ const u=UPGRADES.find(x=>x.id===id),lv=game.upgradeLevels[id]||0,max=lv>=u.maxLevel,p=upgradePrice(u,lv); return {k:id,e:u.e,name:u.name,note:u.maxLevel===Infinity?`Lv ${lv}`:`${lv}/${u.maxLevel}`,desc:accText(id,lv,u.desc),bars:u.maxLevel===Infinity?'':barsOf(lv,u.maxLevel),owned:max,label:max?'MAX':coin(p),poor:game.balance<p,on:buy(()=>game.buyUpgrade(id),buildShop),...o}; };
  add('심볼 (열고 나면 그 자리에서 강화, 5레벨마다 진화)',ALL_SYMBOLS.filter(s=>!s.special).map(s=>{ if(!own(s.id)) return PERMANENT_ITEMS.some(p=>p.sym===s.id)?lock(s.id):null;
    if(!game._pool.some(x=>x.id===s.id)) return {e:s.id,name:s.name,desc:'증강 때문에 이번 판에는 안 나와',owned:true,label:'안 나옴'};
    const lv=game.symLv[s.id]||0,p=game.symPrice(s.id),t=game.symTier(s.id);
    return {k:'sym_'+s.id,e:t?s.id+'@'+t:s.id,name:game.symName(s.id),note:'Lv '+lv,desc:`${s.id==='bell'||s.id==='star'?`하나마다 당첨금 전체 +${Math.round(game.ring*100)}%<br>`:''}당첨금<br><b class="acc">${mulT(game.symMult(s.id))}</b> <span class="nx">다음 ${mulT(1.2**(lv+1)*1.5**Math.floor((lv+1)/5))}${lv%5===4?' 진화!':''}</span>`,bars:barsOf(lv%5,5),label:coin(p),poor:game.balance<p,
      on:buy(()=>{ const ok=game.levelSym(s.id); if(ok&&game.symLv[s.id]%5===0){ SND.big(); toast(`${game.symName(s.id)}(으)로 진화!`); } if(ok) buildGrid(); return ok; },buildShop)}; }));
  const done=(id,desc)=>({e:id,name:SYM[id].name,desc,owned:true,label:'보유중'});
  add('특수 심볼',[own('wild')?up('up_wild_power',{e:'wild',name:'WILD 파워'}):lock('wild'),
    own('bomb')?up('up_scatter_bonus',{e:'bomb',name:'BOMB'}):lock('bomb'),
    own('double')?done('double','줄 당첨 2배'):lock('double'),own('mega')?up('up_mega_jackpot',{name:'MEGA 잭팟'}):lock('mega')]);
  const g=GRID_ITEMS.find(i=>!game.unlockedGridSizes.has(i.size)),top=GRID_ITEMS.at(-1);
  add('판과 배율',[game.sizeLock?{e:'grid4',name:`${game.gridSize}×${game.gridSize} 판`,desc:'증강 때문에 이번 판은 크기를 못 바꿔',owned:true,label:'고정'}:g?{k:'grid',e:g.e,name:g.name,desc:g.desc,label:coin(g.price),poor:game.balance<g.price,on:buy(()=>{ const ok=game.buyGridItem(g.id); if(ok) buildGrid(); return ok; },buildShop,[g.e,g.name+' 해금!',g.desc])}:{e:top.e,name:top.name,desc:'판을 끝까지 키웠어',owned:true,label:'보유중'},
    up('up_match_mult'),up('up_sym_val'),up('up_sym_suppress')]);
  add(`소모품 (별조각 ${game.shards}개, 다 쓸 때까지 남아)`,CONSUMABLE_ITEMS.map(i=>({k:i.id,e:i.e,name:i.name,note:`${game.ownedConsumables[i.id]||0}개`,desc:i.desc,label:ico('shard')+i.price,poor:game.shards<i.price,on:buy(()=>game.buyConsumable(i.id),()=>{ buildShop(); buildConsumableBar(); gotItem(i); },null,'별조각이 모자라')})));
  ['심볼','특수','배율','소모품'].forEach((t,i)=>{ const b=document.createElement('button'); b.type='button'; b.textContent=t; b.setAttribute('aria-pressed',i===shopTab); b.classList.toggle('lit',can[i]&&i!==shopTab); b.onclick=()=>{ SND.tap(); shopTab=i; buildShop(); $('shop-view').scrollTop=0; }; tb.appendChild(b); });
}

// 소모품을 사면 그 줄이 반짝이고 +1이 떠오른다
function gotItem(i){
  const n=game.ownedConsumables[i.id],b=[...document.querySelectorAll('#shop-content .shop-btn')].find(x=>x.dataset.k===i.id); toast(`${i.name} 구매! 지금 ${n}개`,i.e); if(!b) return;
  const w=b.closest('.shop-item'),r=b.getBoundingClientRect(),f=document.createElement('span'); w.classList.add('got'); f.className='gotup'; f.innerHTML=`${ico(i.e)}+1`; f.style.left=r.left+r.width/2+'px'; f.style.top=r.top+'px'; document.body.appendChild(f); setTimeout(()=>f.remove(),700);
}
function buildConsumableBar(){
  const bar=$('con-bar'); bar.innerHTML='';
  for(const item of CONSUMABLE_ITEMS){
    const n=game.ownedConsumables[item.id]; if(!n) continue;
    const on=game.pendingConsumable===item.id,b=document.createElement('button');
    b.className='con-use-btn'+(on?' con-pending':''); b.setAttribute('aria-pressed',on); b.setAttribute('aria-label',item.name);
    b.innerHTML=`${ico(item.e)}<span class="con-count">×${n}</span>${on?'<span class="con-active-dot"></span>':''}`;
    b.onclick=()=>{ if(item.now){ if(game.spinning) return toast('릴이 멈춘 다음에 쓸 수 있어'); if(game.tower&&item.id==='con_time') return toast('탑은 스핀이 무제한이야'); if(!game.useNow(item.id)) return toast(item.id==='con_charge'?'필살기가 이미 가득 찼어':'지금은 쓸 수 없어'),SND.deny(); SND.bless(); buzz(40); toast(item.id==='con_charge'?'필살기가 가득 찼어!':'이 층의 스핀 +3'); persist(); refreshAll(); buildConsumableBar(); return; } const r=game.setPendingConsumable(item.id); buildConsumableBar(); if(r==='set'){ SND.hit(2); toast(`${item.name}: 켜 둔 동안 스핀마다 하나씩 써`); } };
    bar.appendChild(b);
  }
  sizeCells(); // 줄이 생기면 릴 크기가 바뀐다
}

// 캐릭터, 무기, 유물을 한눈에. 누르면 저마다의 창이 열린다
function gearCard(){
  const d=document.createElement('div'),hi=game.heroInfo,w=game.wd,x=w?.w&&WOF(w.w),re=()=>{ buildUpgradeTab(); updatePower(); }; d.className='gear';
  d.innerHTML=`<div class="gh">${hi?`<b>${hi.name}</b><small>${[game.jobTitle,game.lvOf(game.hero)?`숙련도 ${game.lvOf(game.hero)}`:''].filter(Boolean).join(' · ')}</small>${heroArt(hi.look,0,wRow())}`:'<b>캐릭터 없음</b>'}</div><div class="gs"><button type="button" class="gw_" style="--gc:${x?WCOL[x.id][1]:'#7a5a3c'}">${x?wIco(x.id,w.lv):'<span class="ne">+</span>'}<span><small>무기</small><b>${x?`${x.name}${w.lv?` ${w.lv}강`:''}`:w?'안 들었어':'아직 없어'}</b><small>${x?x.d():'눌러서 어떤 무기가 있는지 봐'}</small></span></button><div class="gr_"><small>유물</small><div>${Array.from({length:RX_SLOTS},(_,i)=>{ const id=game.eq[i]; return `<button type="button" style="--gc:${id?GRADES[RXOF(id).g][1]:'#7a5a3c'}" aria-label="${id?RXOF(id).name:'빈 유물 칸'}">${id?rxIco(id):'+'}</button>`; }).join('')}</div></div></div>${game.eq.length?`<div class="ge">${game.eq.map(id=>`<p><b style="color:${GRADES[RXOF(id).g][1]}">${RXOF(id).name}</b> ${game.rxNow(id)}</p>`).join('')}</div>`:''}<button type="button" class="gbtn">${game.gn?`유물 뽑기 · 가방 ${ico('shard')}${game.shards}`:'첫 유물 무료로 뽑기'}</button>`;
  d.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if(b.classList.contains('gw_')) return WEAPON.open(); if(game.spinning) return toast('릴이 멈춘 다음에 눌러줘'); SND.wake(); SND.open(); GACHA.bag(re); }; return d;
}
function buildUpgradeTab(){
  const el=$('upg-content'); el.innerHTML=''; el.appendChild(powerCard()); el.appendChild(gearCard());
  const own=RELICS.filter(r=>game.relic(r.id));
  if(own.length){
    el.appendChild(head('이번 판 전리품'));
    const w=document.createElement('div'); w.className='relics'; el.appendChild(w);
    w.innerHTML=own.map(r=>`<button type="button" class="relic" data-r="${r.id}" aria-expanded="false">${ico(r.e)}<b>${r.name}</b><small>${accNow(r.id,game.relic(r.id))}</small></button>`).join('')+'<div class="rinfo" hidden></div>';
    const inf=w.querySelector('.rinfo'); w.onclick=e=>{ const b=e.target.closest('[data-r]'); if(!b) return; SND.tap(); const open=b.getAttribute('aria-expanded')==='true'; w.querySelectorAll('[data-r]').forEach(x=>x.setAttribute('aria-expanded',!open&&x===b)); inf.hidden=open; if(!open){ const q=RELICS.find(x=>x.id===b.dataset.r),n=game.relic(q.id); let at=b; while(at.nextElementSibling&&at.nextElementSibling!==inf&&at.nextElementSibling.offsetTop===b.offsetTop) at=at.nextElementSibling; at.after(inf); inf.innerHTML=`${ico(q.e)}<div><b>${q.name}</b> ${n}개<p>${ACC[q.id][0]} ${accNow(q.id,n)}</p><p>하나 더 얻으면 <span class="nx">${ACC[q.id][1](n+1)}</span></p></div>`; } };
  }
  if(game.au.length){ el.appendChild(head(`이번 판 증강 ${game.au.length}/${AUG_FLOORS.length}`)); for(const id of game.au){ const p=AUGOF(id),d=document.createElement('div'); d.className='shop-item'; d.innerHTML=`<span class="shop-emoji">${ico(p.e)}</span><div class="shop-info"><div class="shop-name">${p.name}</div><div class="shop-desc">${p.d()}</div></div>`; el.appendChild(d); } }
  if(game.activePerks.length){
    el.appendChild(head('이번 판 특수 능력'));
    for(const id of game.activePerks){
      const p=MILESTONE_PERKS.find(x=>x.id===id); if(!p) continue;
      const d=document.createElement('div'); d.className='shop-item';
      d.innerHTML=`<span class="shop-emoji">${ico(p.e)}</span><div class="shop-info"><div class="shop-name">${p.name}</div><div class="shop-desc">${p.desc}</div></div>`;
      el.appendChild(d);
    }
  }
  { const b=document.createElement('button'); b.className='un-btn'; b.innerHTML=`<span>유니온 <b>${game.unionLv}</b></span><small>${game.hero&&game.hs[game.hero]?`${HEROES.find(h=>h.id===game.hero).name} 숙련도 ${game.lvOf(game.hero)} ${titleOf(game.lvOf(game.hero))}`:'층을 깨면 올라'}</small>`; b.onclick=showUnion; el.appendChild(b); }
  const hi=game.heroInfo; if(hi){ const d=document.createElement('div'); d.className='myjob'; d.innerHTML=`<span class="rank-face">${heroArt(hi.look)}</span><div class="hero-info"><p><b>${game.jobTitle} ${hi.name}</b> ${hi.passive}</p>${hi.j?jobInfo(game.look):`<p><b class="sk">필살기 ${hi.skill}</b> ${hi.sdesc}</p>${chgText(game.hero)}<p>${JOB_FLOOR}층을 깨면 2차 전직</p>`}</div>`; el.appendChild(d); }
  el.appendChild(head(`별조각 ${game.shards}개`));
  const meta=META_ITEMS.filter(i=>game.meta[i.id]).map(i=>`${i.name}${ACC[i.id]?' '+accNow(i.id,game.meta[i.id]):''}`).join(' · ');
  const d=document.createElement('div'); d.className='shop-desc';
  d.innerHTML=(meta?meta+'. ':'')+`지금 판을 끝내면 별조각 ${game.runReward()}개를 받아 다음 판을 키울 수 있어.`;
  el.appendChild(d);

  { const b=document.createElement('button'); b.className='un-btn'; b.innerHTML='<span>내 조합으로 <b>돌려 보기</b></span><small>봇이 대신 돌려서 몇 층까지 가는지 알려 줘</small>'; b.onclick=()=>SIMU.open(); el.appendChild(b); }
  el.appendChild(head('설정'));
  const wrap=document.createElement('div'); wrap.className='settings-wrap'; el.appendChild(wrap);
  const btn=(t,f,cls='')=>{ const b=document.createElement('button'); b.className='settings-btn '+cls; b.textContent=t; b.onclick=()=>game.spinning?toast('릴이 멈춘 다음에 눌러줘'):f(); wrap.appendChild(b); };
  btn('판 끝내기',askEnd,'end');
  if(!DEMO&&backups().length) btn('백업 불러오기',showBackups);
  if(!DEMO) btn('닉네임 바꾸기',changeNick);
  if(!DEMO) btn(game.pin?'PIN 바꾸기':'PIN 걸기',async()=>{
    const pin=await ask({title:'닉네임 PIN',text:'다른 기기에서 이 닉네임을 쓸 때 물어볼 숫자야. 다른 데서 쓰는 번호는 쓰지 마.',ok:'저장',input:true});
    if(pin!==null){ game.pin=await pinHash(playerNick,pin); await persist(true); buildUpgradeTab(); toast('PIN을 걸었어'); }
  });
  // 실수로 누르지 않게 접어 두고, 닉네임을 직접 적어야 지워진다
  const more=document.createElement('details'); more.className='wipe'; more.innerHTML='<summary>계정 관리</summary><p>새 판을 하려면 위의 "판 끝내기"를 눌러. 아래는 모든 기록을 지우는 버튼이야.</p><button>내 기록 전부 삭제</button>'; el.appendChild(more);
  more.querySelector('button').onclick=async()=>{
    if(game.spinning) return toast('릴이 멈춘 다음에 눌러줘');
    const me=playerNick||'삭제';
    if(!await ask({title:'기록을 전부 삭제할까?',text:`코인, 최고 기록, 별조각까지 사라지고 되돌릴 수 없어.\n삭제하려면 닉네임을 똑같이 적어줘: ${me}`,ok:'삭제',danger:true,word:me})) return;
    stopAuto(); backup(true); const pin=game.pin; game.applyState({pin,meta:{}}); wiped=true; synced=true; await persist(true); refreshAll(); switchTab('slot'); toast('처음부터 다시 시작해');
  };
}

// 이 기기에 남아 있는 백업에서 고른다
function showBackups(){
  const m=$('ask'); if(!shut('ask')) return; const L=backups(),ago=t=>{ const n=Math.round((Date.now()-t)/6e4); return n<60?`${Math.max(1,n)}분 전`:n<1440?`${Math.round(n/60)}시간 전`:`${Math.round(n/1440)}일 전`; };
  m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><h2>백업 불러오기</h2><p>10분마다, 그리고 판이 바뀔 때 이 기기에 저장해 둔 기록이야. 불러오면 지금 기록도 백업에 남아.</p><div class="bks">${L.map((b,i)=>`<button data-i="${i}"><b>${ago(b.t)}</b><span>${b.s.floor}층, 최고 ${b.s.bestFloor}층, ${fmt(b.s.spinCount)}번 돌림</span></button>`).join('')}</div><div class="btns"><button class="no">닫기</button></div></div>`; m.classList.remove('hidden');
  const close=()=>{ m.onclick=null; m.classList.add('hidden'); m.innerHTML=''; };
  m.onclick=async e=>{ if(e.target===m||e.target.closest('.no')) return close(); const b=e.target.closest('[data-i]'); if(!b) return; const s=L[+b.dataset.i].s; close();
    if(!await ask({title:'이 백업으로 돌아갈까?',text:`${s.floor}층, 최고 ${s.bestFloor}층 기록이야.`,ok:'불러오기'})) return;
    stopAuto(); backup(true); game.applyState({...s,pin:game.pin,spinCount:Math.max(+s.spinCount||0,game.spinCount)}); await persist(true); refreshAll(); switchTab('slot'); toast('백업을 불러왔어'); afterBoot(); };
}

// ── 배당표 ────────────────────────────────────────────
$('mult-btn').onclick=()=>{ payTab=2; buildPayModal(); $('mult-modal').classList.remove('hidden'); };
$('mult-close').onclick=()=>$('mult-modal').classList.add('hidden');
$('mult-modal').onclick=e=>{ if(e.target===$('mult-modal')) $('mult-modal').classList.add('hidden'); };
// 지금 받고 있는 효과. always는 늘 곱해지는 값, cond는 조건이 맞을 때
function effectsNow(){
  const g=game,A=[],C=[],up=k=>g.upgradeLevels[k]||0,add=(L,e,n,d,v)=>L.push({e,n,d,v});
  const mul=(e,n,v)=>{ if(v>1.0001) add(A,e,n,'',v); };
  mul('clover','타고난 운',1.1**(g.meta.m_luck||0)); if(g.hero==='rose') mul('flame','로제',2); if(g.hero==='mint') mul('ticket','민트',1.8); mul('chart','전리품 줄 강화',1.15**g.relic('r_line')); mul('double','매치 배율 강화',1+.06*up('up_match_mult')); mul('chart','심볼 가치 강화',1+.05*up('up_sym_val')); mul('crown@14','힘의 각인',g.markWin); mul('trophy','유니온과 숙련도',g.mastWin/g.markWin/g.questWin); mul('medal',`도전과제 ${g.qn||0}개`,g.questWin); mul('m_slime','모은 몬스터 카드',g.cardPow); const J=JOB(g.job4||g.job3); if(J) mul(J.e,`${J.name}, ${J.t[0]}`,J.fx.m||1); if(J) mul('crown',`각성 (${g.floor}층)`,g.riseNow); if(JOB(g.job)?.pow) mul(JOB(g.job).e,`${JOB(g.job).name}, ${JOB(g.job).t[0]}`,JOB(g.job).pow);
  for(const id of g.eq) add(C,'rx_'+id,RXOF(id).name,g.rxNow(id));
  for(const id of g.deck){ const c=CARDOF(id); add(C,id,c.name+' 카드',c.d(g.cv(c.k))); }
  if(g.hero){ const c=chgOf(); add(C,'ticket',`꾹 누르기, ${c.name}`,`SPIN을 길게 눌렀다 놓는다. ${c.desc}`); }
  for(const x of g.hex){ const h=HEX.find(q=>q.id===x.id); add(C,h?h.e:'rx_ring',h?h.name:'저주받은 반지',`${h?h.desc:'당첨금이 오른다'} · ${x.left}스핀 남음`); }
  for(const l of [g.job,g.job3,g.job4].filter(Boolean)){ const j=JOB(l); for(const t of [j.r,j.t,j.t2]) if(t) add(C,j.e,`${j.name}, ${t[0]}`,t[1]); }
  if(g.hero&&g.hero!=='rose'){ const h=HEROES.find(q=>q.id===g.hero); add(C,h.id==='luna'?'wild':'coin',h.name,h.passive); }
  for(const q of RELICS){ const n=g.relic(q.id); if(n&&q.id!=='r_line') add(C,q.e,q.name,`${ACC[q.id][0]} ${ACC[q.id][1](n)}`); }
  for(const u of UPGRADES){ const n=up(u.id); if(n&&!['up_match_mult','up_sym_val'].includes(u.id)) add(C,u.e,u.name,ACC[u.id]?`${ACC[u.id][0]} ${ACC[u.id][1](n)}`:`${u.desc} · ${n}단계`); }
  for(const id of g.activePerks){ const p=MILESTONE_PERKS.find(q=>q.id===id); if(p) add(C,p.e,p.name,p.desc); }
  if(g.boss) add(C,'skull',g.boss.name,g.rule?g.boss.desc:'규칙을 훔쳐서 걸리지 않는다'); return {A,C,total:A.reduce((a,x)=>a*x.v,1)};
}
let payTab=0;
const openWiki=()=>{ SND.tap(); persist(true); if(!window.open('wiki.html','_blank')) location.href='wiki.html'; };
function buildPayModal(){
  const probs=game.getSymbolProbabilities(),n=game.gridSize;
  const sc=k=>fmtS(Math.max(1,Math.round(k*game.scatMul*game.bet)));
  const desc={wild:'아무 심볼 대신',bomb:`개당 ${sc(.75)}~${sc(2.25)}`,double:'줄 당첨 2배',mega:`3개부터 개당 ${fmtS(Math.round(game.megaMul*game.bet))}`};
  const tabs=`<div class="qtabs">${[[2,'통계'],[1,'받는 효과'],[0,'배당표']].map(([i,t])=>`<button data-i="${i}" aria-pressed="${i===payTab}">${t}</button>`).join('')}<button class="wk">위키</button></div>`; $('mult-body').onclick=e=>{ if(e.target.closest('.wk')) return openWiki(); const b=e.target.closest('.qtabs [data-i]'); if(b){ payTab=+b.dataset.i; SND.tap(); buildPayModal(); } };
  if(payTab===2){ $('mult-body').innerHTML=tabs+statHtml(game.rs,game.balance); return; }
  if(payTab){ const {A,C,total}=effectsNow(),row=x=>`<div class="ef">${ico(x.e)}<div><b>${x.n}</b>${x.d?`<p>${x.d}</p>`:''}</div>${x.v?`<em>${mulT(x.v)}</em>`:''}</div>`;
    $('mult-body').innerHTML=tabs+`<div class="eft"><span>줄 당첨금에 늘 곱해지는 값</span><b>${mulT(total)}</b></div>${A.map(row).join('')||'<p class="odds">아직 없어</p>'}<div class="sect">조건이 맞으면 붙는 효과</div>${C.map(row).join('')||'<p class="odds">아직 없어</p>'}`; return; }
  $('mult-body').innerHTML=tabs+`<div class="pay hd"><span>베팅 ${fmtB(game.bet)}</span><span>3개</span><span>4개</span><span>5개</span></div>`+
    game._pool.map(s=>`<div class="pay"><span class="nm">${ico(game.symTier(s.id)?s.id+'@'+game.symTier(s.id):s.id)}<i>${s.name}<small>${(probs[s.id]*100).toFixed(1)}%</small></i></span>${s.special?`<span class="wide">${desc[s.special]}</span>`:[3,4,5].map(k=>k<=n?`<b>${fmtS(Math.max(1,Math.round(game.linePay(s.id,k))))}</b>`:'<span>-</span>').join('')}</div>`).join('');
}

// ── 팝업, 알림 ────────────────────────────────────────
let afterPopup=null;
function popup(e,name,desc,then){
  $('up-emoji').innerHTML=ico(e); $('up-name').textContent=name; $('up-desc').textContent=desc;
  afterPopup=then||null;
  const p=$('unlock-popup'); p.classList.remove('hidden'); p.classList.add('popin'); setTimeout(()=>p.classList.remove('popin'),500);
}
$('up-close').onclick=()=>{ $('unlock-popup').classList.add('hidden'); const f=afterPopup; afterPopup=null; f?.(); };
let toastTimer=0;
function toast(msg,e){
  const t=$('effect-toast'); t.textContent=msg; if(e) t.insertAdjacentHTML('afterbegin',ico(e)+' '); t.classList.remove('hidden'); t.classList.add('toast-in');
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.add('hidden'),2300);
}

function showMilestoneModal(at){
  FX.clear();
  const choices=game.getMilestoneChoices();
  if(!choices.length){ game.pendingMilestone=null; return; }
  $('ms-title').textContent=at==='start'?'첫수 전리품':'전리품 고르기';
  $('ms-sub').textContent=game.boss?`다음은 ${game.floor}층 보스 ${game.boss.name}: ${game.boss.desc}`:`다음은 ${game.floor}층 ${game.monster[1]}. 하나만 골라`;
  const box=$('ms-perks'); box.innerHTML='';
  choices.forEach(p=>{
    const b=document.createElement('button'); b.className='ms-perk-card';
    b.innerHTML=`<div class="ms-perk-e">${ico(p.e)}</div><div class="ms-perk-name">${p.name}${RELICS.includes(p)?` <small>${game.relic(p.id)?`지금 ${game.relic(p.id)}개`:'겹치기 가능'}</small>`:' <small>한 번뿐</small>'}</div><div class="ms-perk-desc">${game.relic(p.id)&&ACC[p.id]?accText(p.id,game.relic(p.id)):p.desc}</div>`;
    b.onclick=()=>{
      game.choosePerk(p.id); $('milestone-modal').classList.add('hidden'); SND.relic(); buzz(40);
      refreshAll(); persist(); toast(`${p.name} 획득`);
      if(game.broke) return offerRevive(true);
      if(game.pendingMilestone!=null) return showMilestoneModal(game.pendingMilestone); // 숙련 보상으로 하나 더
      const go=()=>{ if(autoOn){ clearTimeout(autoTimer); autoTimer=setTimeout(doSpin,500); } };
      if(game.boss&&!FX.calm){ const lk=$('spin-btn'); lk.disabled=true; story('boss',{name:game.boss.name,sub:`${game.floor}층 보스 · ${game.boss.desc}`}).then(()=>{ lk.disabled=false; updateSpinBtn(); go(); }); } else go();
    };
    box.appendChild(b);
  });
  { const old=$('ms-cards'); old?.remove(); if(game.canDeck&&(Object.keys(game.cards).length||LOOKS.some(l=>game.ccLv(l.id)))){ const b=document.createElement('button'); b.id='ms-cards'; b.type='button'; const put=()=>{ b.innerHTML=`<span>${deckHtml()}</span><b>카드 바꾸기</b>`; }; put(); b.onclick=()=>cardSheet(put); box.after(b); } }
  SND.big(); $('milestone-modal').classList.remove('hidden');
  if(autoOn&&autoFull){ // 돌아가며 비추다가 하나를 집는다. 그 전에 직접 누르면 그걸로
    const cs=[...box.children],k=Math.floor(Math.random()*cs.length); let i=0; const n=cs.length*2+k,step=()=>{ if(!cs[0].isConnected||$('milestone-modal').classList.contains('hidden')) return; if(!autoOn||!autoFull) return cs.forEach(c=>c.classList.remove('roll')); cs.forEach((c,j)=>c.classList.toggle('roll',j===i%cs.length)); if(i===n) return setTimeout(()=>{ if(autoOn&&autoFull&&cs[k].isConnected&&!$('milestone-modal').classList.contains('hidden')) cs[k].click(); },380); i++; SND.hit(0); setTimeout(step,60+i*8); }; setTimeout(step,250);
  }
}

// 캐릭터 카드가 나타나 거들고 간다
async function assistShow(a,total=0){
  const L=LOOKS.find(l=>l.id===a.id),e=document.createElement('div'); e.id='assist'; e.className=a.act?'act':''; e.style.setProperty('--hc',L.color); e.innerHTML=`<i class="pose" style="--g:${LOOKS.indexOf(L)};--k:${a.act?2:1};--f:1"></i><span><small>${L.name} ${a.act?'액티브':'패시브'}</small><b>${a.name}!</b></span>`;
  document.getElementById('assist')?.remove(); document.body.appendChild(e); a.act?SND.evolved?.(2):SND.chime(2); buzz(a.act?[40,20,60]:25); setTimeout(()=>e.remove(),autoOn?900:1500); await wait(autoOn?240:520);
  if(a.act&&!FX.calm){ MUSIC.duck(2.6,.03); await SKILL.play(JOB(a.id)?.hero||a.id,2,{kind:'ult',look:a.id,mon:game.monster[0],total,cut:true}); await wait(autoOn?200:420); } // 액티브는 그 캐릭터의 필살기 장면을 통째로 보여 준다
}

// ── 탭, 랭킹 ──────────────────────────────────────────
const TABS=['slot','shop','card','upg','quest','rank'];
TABS.forEach(t=>$('tab-'+t).onclick=()=>switchTab(t));
function switchTab(tab){
  if(tab!=='slot'&&autoOn) stopAuto();
  TABS.forEach(t=>{ $('tab-'+t).classList.toggle('active',t===tab); $(t+'-view').classList.toggle('hidden',t!==tab); });
  $('app').scrollTop=0;
  if(tab==='slot'){ buildConsumableBar(); sizeCells(); fitView(); }
  if(tab==='shop') buildShop();
  if(tab==='upg') buildUpgradeTab();
  if(tab==='card') buildCards();
  if(tab==='quest'){ checkQuests(); buildQuests(); }
  if(tab==='rank') buildRank();
}
let rankBy='best_run';
const RANKS={best_run:'한 판 최고',total_coins:'전체 코인',best_floor:'최고 층',tower:'탑',duel:'대결'};
// 전적 한 줄을 누르면 운 대결과 능력치 대결로 나뉜다. 나누어 세기 전의 기록은 따로 적는다
function duelRow(title,all,by,open){
  if(!all.t) return `<div class="wide">${title}<b>아직 없어</b></div>`; const q=k=>duelOf(...(Array.isArray(by?.[k])?by[k]:[0,0,0])),L=q('luck'),S=q('stat'),old=duelOf(all.w-L.w-S.w,all.l-L.l-S.l,all.d-L.d-S.d),line=(n,x,d)=>`<p><span>${n}<small>${d}</small></span><b>${x.t?`${x.text} · ${x.rate}%`:'아직 없어'}</b></p>`;
  return `<details class="wide dsp"${open?' open':''}><summary>${title}<b>${all.text} · 승률 ${all.rate}%</b></summary>${line('운 대결',L,'같은 조건, 운으로만')}${line('능력치 대결',S,'키운 만큼 유리')}${old.t?line('예전 기록',old,'종류를 나누기 전'):''}</details>`;
}
const duelOf=(w,l,d)=>{ const n=v=>Math.max(0,Math.floor(+v||0)); w=n(w); l=n(l); d=n(d); const t=w+l+d; return {w,l,d,t,text:t?`${w}승 ${l}패${d?` ${d}무`:''}`:'',rate:w+l?Math.round(w/(w+l)*100):0}; };
async function buildRank(){
  const el=$('rank-content');
  el.innerHTML=`<div class="rank-tabs">${Object.entries(RANKS).map(([k,n])=>`<button data-k="${k}" aria-pressed="${k===rankBy}">${n}</button>`).join('')}</div>
    <div class="stats"><div>내 한 판 최고<b>${fmt(game.bestRun)}</b></div><div>내 전체 코인<b>${fmt(game.totalEarn)}</b></div><div>내 최고 층<b>${game.bestFloor}층</b></div>${duelRow('내 대결 전적',duelOf(game.duelW,game.duelL,game.duelD),game.duelBy,rankBy==='duel')}<div class="wide">내 플레이 시간<b id="my-play">${playText(game.playSec)}</b></div></div><button class="my-prof">내 캐릭터별 기록 보기</button><div id="lobby"></div><div id="rank-list"></div>`;
  el.querySelector('.rank-tabs').onclick=e=>{ const k=e.target.dataset.k; if(k){ rankBy=k; buildRank(); } };
  el.querySelector('.my-prof').onclick=()=>{ SND.wake(); showProfile(); };
  const list=$('rank-list'),say=t=>{ list.innerHTML='<div class="rank-loading"></div>'; list.firstChild.textContent=t; };
  if(DEMO) return say('체험판에서는 랭킹과 대결에 연결하지 않아');
  DUEL.lobby($('lobby'));
  say('불러오는 중...');
  let rows=await getLeaderboard(rankBy); const dl=r=>r.nickname===playerNick?duelOf(game.duelW,game.duelL,game.duelD):duelOf(r.dw,r.dl,r.dd);
  const tf=r=>Math.max(0,Math.min(1500,Math.floor(r.nickname===playerNick?game.tw?.f||0:+r.tw?.f||0)));
  if(rankBy==='tower'&&rows){ rows=rows.filter(tf).sort((a,b)=>tf(b)-tf(a)); if(!rows.length) return say('아직 탑에 오른 사람이 없어. 도전 탭에서 처음으로 올라가 봐'); }
  if(rankBy==='duel'&&rows){ rows=rows.filter(r=>dl(r).t).sort((a,b)=>dl(b).w-dl(a).w||dl(a).l-dl(b).l); if(!rows.length) return say('아직 대결한 사람이 없어. 위 목록에서 먼저 신청해 봐'); }
  if(!rows||!rows.length) return say(rows?'아직 기록이 없어':'랭킹을 불러오지 못했어');
  list.innerHTML=''; const late=[]; setTimeout(async()=>{ for(const [r,e] of late){ if(!e.isConnected) return; const p=r.hero&&await pwFind(r); if(p) e.textContent=pwSaid(p); } });
  rows.forEach((r,i)=>{
    const d=document.createElement('button'); d.type='button'; d.setAttribute('aria-label',r.nickname+' 캐릭터별 기록 보기'); d.onclick=()=>{ SND.wake(); SND.hit(2); showProfile(r); }; d.className='rank-row'+(r.nickname===playerNick?' rank-me':'');
    const put=(c,t,to=d)=>{ const s=document.createElement('span'); s.className=c; s.textContent=t; to.appendChild(s); return s; };
    put('rank-pos p'+(i+1),i+1);
    const me=r.nickname===playerNick,hid=me?game.hero:r.hero,h=HEROES.find(x=>x.id===hid),j=JOB(me?game.look:r.job4||r.job3||r.job),jb=j&&j.hero===hid?j:null,face=put('rank-face',''); if(h){ face.innerHTML=heroArt(jb?jb.id:h.id); face.title=h.name; }
    const who=put('rank-nick',''),seen=me||DUEL.online(r.nickname)?[true,'접속 중']:seenText(r.updated_at); put('rn',r.nickname,who);
    put('rs'+(seen[0]?' live':''),seen[1],who); put('rf',(jb?jb.name+' ':h?h.name+' ':'')+`${me?game.floor:+r.floor||1}층`,who); put('rf',`최고 ${+r.best_floor||1}층`,who); { const mk=me?game.marks:Math.max(0,Math.floor(+r.marks||0)); if(mk){ const e=put('rf mk','',who); e.innerHTML=ico(MARK_ICON)+` 150층 ${mk}번 정복`; } }
    if(tf(r)) put('rf tw',`탑 ${tf(r).toLocaleString()}층`,who); const wq=wpOf(me?game:r,hid); if(wq){ const e=put('rq rw','',who); e.innerHTML=`${wIco(wq.w,wq.lv,.5)}<span>${wq.lv?wq.lv+'강':''}</span>`; e.title=WOF(wq.w).name; }
    const eq=rxOf(me?game.rx:r.rx,me?game.eq:r.eq).on; if(eq.length) put('rq','',who).innerHTML=eq.map(id=>rxIco(id,.75)).join('');
    const dk=deckOf(me?game:r); if(dk.cc||dk.deck.length) put('rq rc','',who).innerHTML=(dk.cc?faceOf(dk.cc):'')+dk.deck.map(([id])=>qIcon(id)).join('');
    const n=put('rank-num','');
    const dv=dl(r); if(rankBy==='tower'){ put('on',`탑 ${tf(r).toLocaleString()}층`,n); } if(rankBy==='duel'){ put('on',dv.text,n); put('',`승률 ${dv.rate}%`,n); } else put(rankBy==='total_coins'||rankBy==='tower'?'':'on',`한 판 최고 ${fmt(+r.best_run||0)}`,n); if(rankBy!=='duel'){ put(rankBy==='total_coins'?'on':'',`전체 ${fmt(+r.total_coins||0)}`,n); if(dv.t) put('dl','대결 '+dv.text,n); } const pw=me?pwOf():pwOk(r.pw),pe=put('pa','',n); if(pw) pe.textContent=pwSaid(pw); else late.push([r,pe]); const ps=me?game.playSec:+r.play; if(ps>0) put('pt','플레이 '+playText(ps),n);
    list.appendChild(d);
  });
}

// 공격력. 기록에 같이 저장해 두고, 아직 없는 옛 기록은 받아 와서 여기서 잰다
const pwOf=()=>{ const p=game.power(); return [p.min,p.max]; },pwOk=p=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(+v)&&+v>=0)&&+p[1]>0?p.map(Number):null,pwSaid=p=>`공격력 ${fmtS(p[0])}~${fmtS(p[1])}`,pwSeen=new Map();
async function pwFind(r){
  const k=r.nickname+r.updated_at; if(pwSeen.has(k)) return pwSeen.get(k); let v=null;
  try{ const s=await loadGameState(r.nickname); if(s&&[3,4,5,6].includes(s.gridSize??3)&&HEROES.some(h=>h.id===s.hero)){ const g=new SlotGame(); g.applyState(JSON.parse(JSON.stringify(s))); const p=g.power(120); v=pwOk([p.min,p.max]); } }catch(e){}
  pwSeen.set(k,v); return v;
}

// 유물 보기. 남의 값은 아는 이름과 숫자만 믿는다
const rxOf=(rx,eq)=>{ const own=RX.map(x=>[x,Math.min(RX_MAX,Math.max(0,Math.floor(+rx?.[x.id]||0)))]).filter(x=>x[1]),on=(Array.isArray(eq)?eq:[]).filter(id=>own.some(([x])=>x.id===id)).slice(0,RX_SLOTS); return {own:own.sort((a,b)=>on.includes(b[0].id)-on.includes(a[0].id)||b[0].g-a[0].g),on}; };
// 남의 카드는 서버에서 온 값이라 아는 카드만, 숫자만 믿는다
function deckOf(r){ const lv=id=>CARD_NEED.filter(x=>+(r.cards?.[id])>=x).length; return {cc:LOOKS.some(l=>l.id===r.cc)?r.cc:null,deck:[...new Set(Array.isArray(r.deck)?r.deck:[])].filter(id=>CARDOF(id)&&lv(id)).slice(0,CARD_SLOTS).map(id=>[id,lv(id)]),own:CARDS.filter(c=>lv(c.id)).length}; }
// 든 무기. 아는 이름과 숫자만
const wpOf=(r,hid)=>{ const w=r.wp?.[hid]; return w&&typeof w==='object'&&WOF(w.w)?.h===hid?{w:w.w,lv:Math.max(0,Math.min(9,Math.floor(+w.lv||0))),s:(Array.isArray(w.s)?w.s:[]).slice(0,3).filter(x=>WOP(x?.k)).map(x=>({k:x.k,g:Math.max(0,Math.min(3,Math.floor(+x.g||0)))}))}:null; };
// 모은 것 한눈에: 서버에서 온 값은 새 게임에 넣어 아는 것만 남긴다
function gotView(r,me){
  let g=game; if(!me){ g=new SlotGame(); try{ g.applyState(JSON.parse(JSON.stringify({season:SEASON,hero:HEROES.some(h=>h.id===r.hero)?r.hero:null,cards:r.cards||{},cp:r.cp||{},jobs:Array.isArray(r.jobs)?r.jobs:[],hs:r.hs||{},tw:r.tw,wp:r.wp||{},rx:r.rx||{},marks:Math.max(0,+r.marks||0),qn:+r.qn||0,bestFloor:+r.best_floor||1,au:r.au||[],floor:+r.floor||1,runSpins:1,dv:DV}))); }catch(e){ return document.createElement('section'); } }
  const S=g.cardSets,own=CARDS.filter(c=>g.cardLv(c.id)).length,ch=LOOKS.filter(l=>g.ccLv(l.id)).length,wn=HEROES.reduce((a,h)=>a+Object.keys(g.wp[h.id]?.own||{}).length,0),bar=(n,a,b)=>`<div class="gv"><span>${n}</span><i><u style="width:${Math.min(100,a/b*100)}%"></u></i><b>${a.toLocaleString()}/${b.toLocaleString()}</b></div>`,d=document.createElement('section'); d.className='pf rxv';
  d.innerHTML=`<b class="rxt">모은 것 <small>카드의 힘 ×${g.cardPow.toFixed(1)}</small></b>${bar('몬스터 카드',own,CARDS.length)}${bar('캐릭터 카드',ch,LOOKS.length)}${bar('끝까지 키운 카드',g.cardMax,CARDS.length+LOOKS.length)}${bar('카드 세트',S.filter(x=>x.h>=x.all).length,S.length)}${bar('유물',RX.filter(x=>g.rx[x.id]).length,RX.length)}${bar('무기',wn,WEAPONS.length)}${bar('도전과제',Math.min(QUESTS.length,g.qn),QUESTS.length)}<div class="gv2"><span>무한의 탑 <b>${(g.tw?.f||0).toLocaleString()}층</b></span><span>150층 정복 <b>${g.marks}번</b></span></div>`;
  const ws=HEROES.map(h=>[h,wpOf(g,h.id)]).filter(x=>x[1]); if(ws.length) d.insertAdjacentHTML('beforeend',`<b class="rxt">무기</b>${ws.map(([h,w])=>`<div class="cdl">${wIco(w.w,w.lv,2/3)}<p><b style="color:${WCOL[w.w][1]}">${WOF(w.w).name}</b> <small>${h.name}, ${w.lv}강</small><br>${WOF(w.w).d()}${w.s.map(x=>`<br><span style="color:${WG[x.g][1]}">${WOP(x.k).d(WOP(x.k).v[x.g])}</span>`).join('')}</p></div>`).join('')}`);
  if(g.au.length) d.insertAdjacentHTML('beforeend',`<b class="rxt">이번 판 증강</b><p>${g.au.map(id=>AUGOF(id).name).join(', ')}</p>`); return d;
}
function cardView(r){
  const {cc,deck,own}=deckOf(r),d=document.createElement('section'); d.className='pf rxv cdv';
  d.innerHTML=`<b class="rxt">장착한 카드 <small>모은 몬스터 카드 ${own} / ${CARDS.length}</small></b>`+(cc||deck.length?(cc?`<div class="cdl">${faceOf(cc)}<p><b>${LOOKS.find(l=>l.id===cc).name}</b> <small>캐릭터 카드</small><br>${(a=>`${a[0]}, ${a[2]}`)(ASSIST[JOB(cc)?LINE(cc)[0]:cc](CHAR_S[JOB(cc)?.tier||0]))}</p></div>`:'')+deck.map(([id,l])=>{ const c=CARDOF(id); return `<div class="cdl">${qIcon(id)}<p><b>${c.name}</b> <small>Lv ${l}</small><br>${c.d(c.a+c.b*(l-1))}</p></div>`; }).join(''):'<p>장착한 카드가 없어</p>');
  return d;
}
function rxView(rx,eq){
  const {own,on}=rxOf(rx,eq),d=document.createElement('section'); d.className='pf rxv';
  d.innerHTML=`<b class="rxt">유물 <small>${own.length} / ${RX.length}</small></b>`+(own.length?`<div class="rxs">${own.map(([x,l])=>`<button data-r="${x.id}" class="${on.includes(x.id)?'eq':''}" aria-label="${x.name} 레벨 ${l}${on.includes(x.id)?', 장착 중':''}" style="--gc:${GRADES[x.g][1]}">${rxIco(x.id)}<i class="l">${l}</i></button>`).join('')}</div><p class="rxn"></p>`:'<p>아직 유물이 없어</p>');
  const show=id=>{ const [x,l]=own.find(o=>o[0].id===id); d.querySelectorAll('[data-r]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===id)); d.querySelector('.rxn').innerHTML=`<b style="color:${GRADES[x.g][1]}">${x.name}</b> ${GRADES[x.g][0]} Lv ${l}${on.includes(id)?' <em>장착 중</em>':''}<br>${x.d(+(x.a+x.b*(l-1)).toFixed(2))}`; };
  if(own.length){ show(own[0][0].id); d.querySelector('.rxs').onclick=e=>{ const b=e.target.closest('[data-r]'); if(b){ SND.tap(); show(b.dataset.r); } }; }
  return d;
}

// 이펙트 다시 보기. 열어 본 캐릭터와 직업만
function fxBook(hid,jid=null){
  const h=HEROES.find(x=>x.id===hid),j=jid&&JOB(jid),m=document.createElement('div'); if(!h||jid&&!game.jobs.includes(jid)) return; SND.wake(); SND.tap();
  const ult=j?JOB(LINE(jid)[0]).skill:h.skill,L=[['ult','필살기',ult],['jack','잭팟',SKILL.jackName(hid,jid)],['kill','처형','보스를 끝낼 때'],['mega','MEGA WIN',''],['big','BIG WIN','']];
  m.id='fxbook'; m.className='modal'; m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><h2>${j?j.name:h.name}</h2><span class="fxface">${heroArt(jid||hid)}</span><div class="fxl">${L.map(([k,t,n])=>`<button data-k="${k}"><b>▶ ${t}</b>${n?`<small>${n}</small>`:''}</button>`).join('')}</div><button class="big-btn">닫기</button></div>`;
  m.querySelector('.big-btn').onclick=()=>{ SND.tap(); m.remove(); };
  m.querySelectorAll('[data-k]').forEach(b=>b.onclick=async()=>{ if(document.getElementById('skillfx')) return; if(FX.calm) return toast('폰의 "애니메이션 줄이기"를 끄면 볼 수 있어');
    const k=b.dataset.k; MUSIC.duck(k==='jack'?4:3,.03); await SKILL.play(hid,k==='jack'?3:k==='big'?1:2,{kind:k==='ult'||k==='kill'?k:'',look:jid,mon:game.monster[0],total:game.target}); });
  document.body.appendChild(m);
}

// 캐릭터별 기록. 남의 기록은 서버에서 온 값이라 숫자만 믿는다
function showProfile(r){
  const me=!r||r.nickname===playerNick,hs=(me?(game.log(),game.hs):r.hs)||{},jobs=(me?game.jobs:Array.isArray(r.jobs)?r.jobs:[]),num=v=>Math.max(0,Math.floor(+v||0)),m=$('run-modal');
  const now=me?game.hero:r.hero,nowJob=me?game.look:r.job4||r.job3||r.job,open=JOBS.filter(j=>jobs.includes(j.id)).length;
  m.innerHTML=`<div class="sheet prof" role="dialog" aria-modal="true"><h2></h2>
    <div class="stats"><div>최고 층<b>${me?game.bestFloor:num(r.best_floor)||1}층</b></div><div>한 판 최고<b>${fmtS(me?game.bestRun:num(r.best_run))}</b></div><div>열린 직업<b>${open} / ${JOBS.length}</b></div>${duelRow('대결 전적',me?duelOf(game.duelW,game.duelL,game.duelD):duelOf(r.dw,r.dl,r.dd),me?game.duelBy:r.db,rankBy==='duel')}</div>`+
    HEROES.map(h=>{ const x=hs[h.id],played=x&&(num(x.f)>1||num(x.n)||num(x.e)||num(x.s)),cur=now===h.id,look=cur&&JOB(nowJob)?.hero===h.id?nowJob:h.id;
      return `<section class="pf${played||cur?'':' none'}"><div class="pf-top"><span class="rank-face">${heroArt(look)}</span><div><b>${h.name}</b>${cur?'<em>지금 하는 중</em>':''}<p>${played?`최고 <i>${num(x.f)||1}층</i> · 끝낸 판 <i>${num(x.n)}</i> · 보스 <i>${num(x.b)}</i><br>한 판 최고 <i>${fmt(num(x.e))}</i><br>플레이 <i>${playText(num(x.s))}</i>`:'아직 기록이 없어'}</p>${me&&(played||cur)?`<button class="fxb" data-fxh="${h.id}">▶ 기본 이펙트</button>`:''}</div></div>
        ${treeHtml(h,jobs,cur&&JOB(nowJob)?.hero===h.id?nowJob:null,me?'own':'div',(j,ok)=>{ const f=num(x?.j?.[j.id]); return `<small>${ok?f?f+'층':'열림':'잠김'}</small>`; })}</section>`; }).join('')+
    `<p class="pf-note">${me?'열린 직업을 누르면 이펙트를 다시 볼 수 있어. ':''}30층에서 2차, 60층에서 3차, 100층에서 4차로 이어서 진화해.${me?' 캐릭터별 기록은 그 기능이 생긴 뒤부터 쌓여.':''}</p><button class="big-btn">닫기</button></div>`;
  { const e=document.createElement('div'); e.className='pwr'; e.innerHTML='공격력<b></b>'; const set=p=>e.lastChild.textContent=p?`${fmtS(p[0])} ~ ${fmtS(p[1])}`:'아직 없음',p=me?pwOf():pwOk(r.pw); set(p); if(!p&&r.hero&&r.updated_at) pwFind(r).then(set); m.querySelector('.stats').appendChild(e); }
  m.querySelector('.stats').after(gotView(me?game:r,me),rxView(me?game.rx:r.rx,me?game.eq:r.eq),cardView(me?game:r));
  m.querySelectorAll('.pf [data-j]').forEach(b=>b.onclick=()=>fxBook(JOB(b.dataset.j).hero,b.dataset.j)); m.querySelectorAll('[data-fxh]').forEach(b=>b.onclick=()=>fxBook(b.dataset.fxh));
  m.querySelectorAll('.pf-top').forEach((s,i)=>{ const h=HEROES[i]; if(!h) return; const l=now===h.id&&JOB(nowJob)?.hero===h.id?nowJob:h.id; traitTap(s.querySelector('.rank-face'),()=>traitSheet(l,me?playerNick:r.nickname)); });
  m.querySelector('h2').textContent=(me?playerNick||'내':r.nickname)+'의 기록';
  if(!me){ const b=document.createElement('button'); b.className='fxb pc'; b.textContent='개별 채팅 보내기'; b.onclick=()=>{ m.classList.add('hidden'); m.innerHTML=''; CHAT.to(r.nickname); }; m.querySelector('h2').after(b); }
  m.querySelector('.big-btn').onclick=()=>{ m.classList.add('hidden'); m.innerHTML=''; };
  m.classList.remove('hidden');
}

// 최근 2분 30초 안에 신호가 있으면 접속 중
const playText=s=>{ s=+s||0; const m=Math.floor(s/60),h=Math.floor(m/60); return m<1?'1분 미만':h<1?m+'분':h<100?`${h}시간${m%60?' '+m%60+'분':''}`:h.toLocaleString()+'시간'; };
// 화면을 켜 두고 실제로 하는 동안만 센다: 최근 1분 안에 눌렀거나 자동으로 도는 중
let lastTouch=0; for(const e of ['pointerdown','keydown']) addEventListener(e,()=>lastTouch=Date.now(),true);
setInterval(()=>{ if(document.hidden||!playerNick||!(autoOn||Date.now()-lastTouch<60000)) return; game.playSec++; game.runSec++; const h=game.log(); if(h) h.s++; const t=$('my-play'); if(t) t.textContent=playText(game.playSec); },1000);
function seenText(at){
  const s=(Date.now()-Date.parse(at))/1000; if(!(s>=-300)) return [false,'기록 없음'];
  if(s<150) return [true,'접속 중'];
  const m=Math.floor(s/60),d=Math.floor(m/1440); return [false,m<60?m+'분 전':m<1440?Math.floor(m/60)+'시간 전':d<30?d+'일 전':new Date(at).toLocaleDateString('ko-KR')];
}
setInterval(()=>{ if(!DEMO&&playerNick&&!document.hidden) pingSeen(playerNick); },60000);
// 돌아왔을 때 다른 기기에서 더 진행했는지 다시 본다
document.addEventListener('visibilitychange',()=>{ if(DEMO||!playerNick||document.hidden) return; pingSeen(playerNick); if(synced){ synced=false; syncAt=0; syncKnownNick().then(r=>{ if(r==='server') afterBoot(); }); } });

// ── 화면 갱신 ─────────────────────────────────────────
function updateHistory(){
  $('history').innerHTML=game.history.slice(0,6).map(h=>`<span class="hi ${h.win>=(h.bet||1)?'win':'lose'}">${h.win>0?'+'+fmt(h.win):'꽝'}</span>`).join('')||'<span class="hi lose">아직 없음</span>';
}
function updateBalance(){ $('balance').textContent=fmt(game.balance); }
const heroArt=(id,e=0,w=-1)=>`<i class="girl${w>=0?' w':''}"${w>=0?` data-h="${JOB(id)?.hero||id}"`:''} style="--g:${LOOKS.findIndex(h=>h.id===id)};--e:${e}${w>=0?';--w:'+w:''}"></i>`;
const heroFace=e=>{ const x=document.querySelector('#hero-img .girl'); if(x) x.style.setProperty('--e',e); };
function updateHero(){
  const h=game.heroInfo,el=$('hero'); el.classList.toggle('none',!h); if(!h) return;
  { const w=wRow(),k=h.look+'/'+w; if($('hero-img').dataset.h!==k){ $('hero-img').dataset.h=k; $('hero-img').innerHTML=heroArt(h.look,0,w); SKILL.arm(); } }
  const on=game.skillOn||game.freeLeft>0||game.js.wild>0,ready=game.skillReady;
  for(const x of [el,$('skill')]){ x.classList.toggle('ready',ready); x.classList.toggle('on',on); }
  $('skill').lastElementChild.textContent=on?h.skill+' 켜짐':ready?h.skill+' 쓰기!':`필살기 ${game.charge}/${h.need}`;
  $('hero-gauge').firstElementChild.style.width=(on?100:game.charge/h.need*100)+'%';
  el.setAttribute('aria-label',ready?`필살기 ${h.skill} 쓰기`:`${h.name}, 필살기까지 ${h.need-game.charge}번`);
}
function heroPose(){ const i=$('hero-img'); if(!game.hero) return; i.classList.remove('jab'); void i.offsetWidth; i.classList.add('jab'); }
$('skill').onclick=()=>$('hero').click();
$('hero').onclick=()=>{
  const h=game.heroInfo; if(!h||game.spinning||waiting()) return;
  SND.wake();
  const was=game.floorWin; if(!game.useSkill()) return toast(game.skillOn?`${h.skill} 준비 완료! 돌려 봐`:game.skillReady&&game.noBest?'이 층에서 아직 당첨이 없어. 한 번 맞은 뒤에 쓰자':game.freeLeft?`공짜 스핀 ${game.freeLeft}번 남았어`:`${h.skill}: ${h.sdesc}. ${h.need-game.charge}번 더 돌리면 차`);
  const el=document.createElement('div'); el.id='cutin'; el.style.setProperty('--hc',h.color);
  el.innerHTML=`<div class="cut-art">${heroArt(h.look,2,wRow())}</div><div><b>${h.skill}</b><span>${h.sdesc}</span></div>`;
  document.body.appendChild(el); setTimeout(()=>el.remove(),1000);
  SND.big(); buzz([30,30,90]); heroPose(); FX.ring(...FX.center($('hero')),150,h.color); FX.burst(...FX.center($('hero')),24,h.color,300);
  updateSpinBtn(); updateBalance(); updateBet(); game.save(); if(game.rung) setTimeout(()=>{ SND.chime(2); toast('메아리 종! 필살기가 다시 가득 찼어'); updateFloor(); },900);
  // 몬스터를 바로 때리는 필살기
  const pact=game.js.pact; if(pact>1) setTimeout(()=>toast(`저주 한도가 찼어. 못 깎은 만큼 다음 스핀 ×${pact}`,'eye'),game.floorWin>was?1500:300);
  const d=game.floorWin-was,now=d||game.js.wild===3||game.freeLeft>0; if(!now) return updateFloor();
  clearTimeout(autoTimer); if(d) game.lastHit=d; game.spinning=true; $('spin-btn').classList.add('busy');
  (async()=>{
    await delay(700); sceneShown=true; MUSIC.duck(2.6,.03); await SKILL.play(game.hero,2,{kind:'ult',look:game.look,mon:game.monster[0],total:d});
    if(d){ strike(FX.center($('hero')),d,d); game.job==='thief'?SND.steal():SND.gnaw(); SND.hitHeavy(1); FX.quake(); await delay(700); }
    game.spinning=false; $('spin-btn').classList.remove('busy'); updateFloor(); updateSpinBtn(); if(game.floorState==='clear') clearFloor(); else if(autoOn) autoTimer=setTimeout(doSpin,320);
  })();
};

// 캐릭터 고르기 카드. 고르면 done(id)
function heroCards(box,now,done){
  box.className='heroes'; box.innerHTML=HEROES.map(h=>`<button data-h="${h.id}" aria-pressed="${h.id===now}" style="--hc:${h.color}">${heroArt(h.id)}<b>${h.name}</b><small>${h.job.replace(' · ','<br>')}</small></button>`).join('')+'<div class="hero-info"></div>';
  const show=id=>{ const h=HEROES.find(x=>x.id===id); box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.h===id));
    box.querySelector('.hero-info').innerHTML=h?`<p>${h.passive}</p><p><b>${h.skill}</b> ${h.sdesc} <small>(${h.need}번 충전)</small></p>${chgText(h.id)}`:'<p>캐릭터를 눌러 봐</p>'; };
  show(now);
  box.querySelectorAll('button').forEach(b=>b.onclick=()=>{ SND.wake(); SND.hit(3); show(b.dataset.h); done(b.dataset.h); });
}
const hardOf=j=>{ const h=HARD[LINE(j.id)[0]]; return `<p class="hd${h}">운영 난이도 <b>${HARDT[h]}</b>${h>2?'. 잘 쓸수록 가장 높이 간다':h<2?'. 자동으로 돌려도 무난하다':''}</p>`; };
const jobText=(j,sub)=>`${sub?'':hardOf(j)}${j.r?`<p><b class="rl">${j.r[0]}</b> ${j.r[1]}</p>`:''}<p><b>${j.t[0]}</b> ${j.t[1]}</p><p><b>${j.t2[0]}</b> ${j.t2[1]}</p>${j.skill?`<p><b class="sk">필살기 ${j.skill}</b> ${j.sdesc}</p>`:''}`;
const TIER_FLOOR={2:30,3:60,4:100};
const pathText=id=>LINE(id).map(x=>JOB(x).name).join(' › ');
// 한 직업의 설명: 이어받은 2차 능력 + 지금 단계의 힘
const jobInfo=id=>{ const l=LINE(id).map(JOB),j=l[l.length-1]; return `<p class="path">${j.tier}차 · ${pathText(id)}</p>${l.length>1?jobText(j):''}${jobText(l[0],l.length>1)}${chgText(id)}${weakNote(l)}`; };
const weakNote=l=>/약한 스핀|센 스핀/.test(l.map(j=>j.t[1]+j.t2[1]).join())?'<p class="path">약한 스핀은 몬스터 체력의 12분의 1도 못 깎은 스핀, 센 스핀은 그보다 많이 깎은 스핀</p>':'';
// 남의 캐릭터를 누르면 뜨는 특성 창. 남이 보낸 값이라 아는 이름만 골라 쓰고, 글자는 모두 내 쪽 것을 쓴다
const buildOf=()=>{ const w=game.wd; return {w:w?.w?[w.w,w.lv,w.s.filter(Boolean).map(x=>[x.k,x.g])]:null,eq:game.eq.map(id=>[id,game.rx[id]||1]),au:[...game.au],cd:game.deck.map(id=>[id,game.cardLv(id)]),cc:game.cc||null}; };
function traitSheet(look,nick,{b,note}={}){
  const L=LOOKS.find(x=>x.id===look); if(!L) return; const j=JOB(look),h=HEROES.find(x=>x.id===(j?j.hero:look)),n=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v||0))),arr=x=>Array.isArray(x)?x.slice(0,8).filter(Array.isArray):[]; $('trait')?.remove();
  const row=(e,t,d)=>`<p>${e}<span><b>${t}</b> ${d}</span></p>`,R=[]; b=b&&typeof b==='object'?b:null;
  if(b){ const w=Array.isArray(b.w)&&WOF(b.w[0]); if(w){ const lv=n(b.w[1],9); R.push(row(wIco(w.id,lv),`${w.name}${lv?` ${lv}강`:''}`,[w.d(),...arr(b.w[2]).map(([k,g])=>WOP(k)?.d(WOP(k).v[n(g,3)])).filter(Boolean)].join('<br>'))); }
    for(const id of Array.isArray(b.au)?b.au.slice(0,4):[]){ const a=AUGOF(id); if(a) R.push(row(ico(a.e),a.name,typeof a.d==='function'?a.d():a.d||a.desc||'')); }
    for(const [id,l] of arr(b.eq)) if(RXOF(id)) R.push(row(rxIco(id),RXOF(id).name,game.rxText(id,Math.max(1,n(l,RX_MAX)))));
    for(const [id,l] of arr(b.cd)){ const c=CARDOF(id); if(c) R.push(row(ico(id),c.name+' 카드','Lv '+n(l,9))); }
    const c=LOOKS.find(x=>x.id===b.cc); if(c) R.push(row(`<i class="fc">${faceOf(c.id)}</i>`,c.name,'캐릭터 카드')); }
  const m=document.createElement('div'); m.id='trait'; m.className='modal'; m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><div class="th"><span class="rank-face">${heroArt(look)}</span><div><h2></h2><b>${L.name}</b></div></div>${note?`<p class="own">${note}</p>`:''}<div class="hero-info job-info">${j?jobInfo(look)+`<p><b>${h.name} 기본</b> ${h.passive}</p>`:`<p>${h.passive}</p><p><b class="sk">필살기 ${h.skill}</b> ${h.sdesc}</p>${chgText(h.id)}`}</div>${R.length?`<div class="sect">지금 끼고 있는 것</div><div class="tb">${R.join('')}</div>`:''}<button class="big-btn">닫기</button></div>`;
  m.querySelector('h2').textContent=nick||h.name; m.onclick=e=>{ if(e.target===m||e.target.closest('.big-btn')) m.remove(); }; SND.tap(); document.body.appendChild(m);
}
// 누를 수 있는 얼굴로 만든다
function traitTap(el,f){ if(!el) return; el.classList.add('tt'); el.setAttribute('role','button'); el.tabIndex=0; el.setAttribute('aria-label','캐릭터 특성 보기'); el.onclick=e=>{ e.stopPropagation(); f(); }; el.onkeydown=e=>{ if(e.key==='Enter') f(); }; }
// 진화 나무: 2차 하나가 두 갈래 3차로, 3차마다 하나의 4차로
function treeHtml(h,jobs,cur,tag,note){
  const on=LINE(cur),as=tag,node=j=>{ const ok=jobs.includes(j.id),tag=as==='own'?ok?'button':'div':as; return `<${tag} ${tag==='button'?`data-j="${j.id}" aria-pressed="${cur===j.id}" aria-label="${j.tier}차 ${j.name}${ok?'':' 잠김'}"`:''} class="nd${ok?'':' lock'}${on.includes(j.id)?' on':''}"><span>${heroArt(j.id)}</span><b>${j.name}</b>${note?note(j,ok):''}</${tag}>`; };
  return `<div class="tree">${JOBS.filter(j=>j.tier===2&&j.hero===h.id).map(j=>`<div class="br">${node(j)}<i class="fork"></i><div class="kids">${KIN(j.id).map(k=>`<div>${node(k)}<i class="stem"></i>${KIN(k.id).map(node).join('')}</div>`).join('')}</div></div>`).join('')}</div>`;
}
// 새 판 전에, 열어 둔 단계 중 어디서 시작할지 고른다
function jobRow(box){
  box.className='jobs'; const h=HEROES.find(x=>x.id===game.hero); if(!h){ box.innerHTML=''; return; }
  box.innerHTML=`<div class="sect">진화 <small>30층 2차, 60층 3차, 100층 4차</small></div>${treeHtml(h,game.jobs,null,'button')}<div class="hero-info job-info"></div>`;
  const info=id=>{ box.querySelector('.job-info').innerHTML=id?jobInfo(id):`<p>${h.passive}</p><p><b class="sk">필살기 ${h.skill}</b> ${h.sdesc}</p>${chgText(h.id)}`; }; info(null);
  box.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{ SND.wake(); SND.tap(); info(b.dataset.j); box.querySelectorAll('[data-j]').forEach(x=>x.setAttribute('aria-pressed',x===b));
    const body=box.closest('.rbody'); if(!body) return; const top=body.scrollTop,x=document.createElement('button'); x.className='jback'; x.textContent='✕ 닫기'; box.querySelector('.job-info').prepend(x); const J=b.dataset.j; if(game.jobs.includes(J)){ const p=document.createElement('button'); p.className='fxb'; p.textContent='▶ 이펙트 보기'; p.onclick=()=>fxBook(JOB(J).hero,J); box.querySelector('.job-info').append(p); } box.classList.add('sel'); body.scrollTop=0; body.onscroll?.();
    x.onclick=e=>{ if(e) SND.tap(); x.remove(); box.classList.remove('sel'); b.setAttribute('aria-pressed',false); body.scrollTop=top; body.onscroll?.(); }; });
}
const josa=(w,a,b)=>{ const e=(w.charCodeAt(w.length-1)-44032)%28; return e&&!(e===8&&b==='로')?a:b; };
// 30, 60, 100층을 깨면 지금 직업이 다음 단계로 진화한다
// 전직이 먼저, 그다음 증강, 마지막이 전리품
function nextPick(then){ if(game.jobPick) return pickJob(()=>nextPick(then)); if(game.augDue&&game.floorState==='play') return pickAug(()=>nextPick(then)); then?.(); }
const augBody=a=>`<span class="ms-perk-e">${ico(a.e)}</span><span class="ms-perk-name">${a.name}</span><span class="ms-perk-desc">${a.d()}</span>`;
// 증강 고르기: 이번 판의 규칙을 바꾼다. 한 번은 셋을 다시 뽑을 수 있다
function pickAug(then){
  const full=autoOn&&autoFull,then0=then; then=()=>{ if(full){ autoOn=autoFull=true; updateSpinBtn(); } then0?.(); }; stopAuto(); FX.clear();
  const m=$('run-modal'),n=game.au.length+1; let id=null;
  const draw=()=>{ const L=game.augChoices(); id=null; if(!L.length) return; m.innerHTML=`<div class="sheet augs" role="dialog" aria-modal="true"><h2>증강 선택</h2><p>${n}번째 증강 (모두 ${AUG_FLOORS.length}번). 이번 판이 끝날 때까지 규칙이 바뀌어.</p><div class="augl">${L.map(a=>`<button type="button" class="ms-perk-card" data-a="${a.id}" aria-pressed="false">${augBody(a)}</button>`).join('')}</div><div class="augb"><button type="button" class="settings-btn rr"${game.auR?' disabled':''}>다시 뽑기 ${game.auR?0:1}번</button><button class="big-btn" disabled>하나를 골라 줘</button></div></div>`;
    const go=m.querySelector('.big-btn'); m.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ id=b.dataset.a; m.querySelectorAll('[data-a]').forEach(x=>x.setAttribute('aria-pressed',x===b)); go.disabled=false; go.textContent='이걸로 할래'; SND.hit(4); });
    m.querySelector('.rr').onclick=()=>{ if(game.augReroll()){ persist(); SND.swap?.(); draw(); } };
    go.onclick=()=>{ const a=AUGOF(id); if(!a||!game.takeAug(id)) return; m.classList.add('hidden'); m.innerHTML=''; SND.big(); buzz([40,30,80]); refreshAll(); persist(true); toast(`증강 ${a.name}! 이제 규칙이 달라져`); FX.ring(...FX.center(gridEl),300); then(); }; };
  draw(); persist(); SND.big(); m.classList.remove('hidden');
}
function pickJob(then){
  const full=autoOn&&autoFull,then0=then; then=()=>{ if(full){ autoOn=autoFull=true; updateSpinBtn(); } then0?.(); };
  stopAuto(); FX.clear(); const t=game.jobPick,m=$('run-modal'),h=HEROES.find(x=>x.id===game.hero),list=game.nextJobs,now=JOB(game.look)?.name||h.name; if(!list.length){ game.jobPick=false; return then?.(); }
  m.innerHTML=`<div class="sheet jobpick" role="dialog" aria-modal="true"><h2>${t}차 전직!</h2><p>${TIER_FLOOR[t]}층을 넘은 ${now},<br>${t===4?'마지막 모습으로 진화할 때가 왔어':t===3?'어느 쪽으로 진화할까?':'어떤 길로 갈까?'}</p><div class="job-row n${list.length}">${list.map(j=>`<button data-j="${j.id}" aria-pressed="false" style="--hc:${j.color}">${heroArt(j.id)}<b>${j.name}</b><small>${game.jobs.includes(j.id)?'가 본 길':'새로운 길'}</small></button>`).join('')}</div><div class="hero-info job-info"><p>눌러서 살펴봐</p></div><button class="big-btn" disabled>직업을 골라 줘</button></div>`;
  let id=null; const go=m.querySelector('.big-btn');
  m.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{ id=b.dataset.j; const j=JOB(id); m.querySelectorAll('[data-j]').forEach(x=>x.setAttribute('aria-pressed',x===b)); const k=KIN(id); m.querySelector('.job-info').innerHTML=jobText(j)+weakNote([j])+(t>2?`<p class="path">${JOB(LINE(id)[0]).name}의 능력과 필살기는 그대로 이어져</p>`:'')+(k.length?`<p class="path">다음 진화: ${k.map(x=>x.name).join(' 또는 ')}</p>`:''); go.disabled=false; go.textContent=j.name+josa(j.name,'으로','로')+' 전직!'; SND.hit(4); });
  if(list.length===1) m.querySelector('[data-j]').onclick();
  go.onclick=async()=>{ const from=game.look; const fresh=!game.jobs.includes(id); if(!game.takeJob(id)) return; if(fresh){ ccSel=id; cardTab='char'; $('tab-card').classList.add('lit'); setTimeout(()=>toast(`${JOB(id).name} 캐릭터 카드를 얻었어`),3800); } const j=JOB(id); m.classList.add('hidden'); m.innerHTML=''; persist(true); await jobShow(h,j,from); refreshAll(); checkQuests(); game.jobPick?pickJob(then):then?.(); };
  SND.big(); m.classList.remove('hidden');
}
// 옛 모습이 빛에 싸였다가 새 모습으로 나온다
async function jobShow(h,j,from){
  const el=document.createElement('div'); el.id='jobup'; el.style.setProperty('--hc',j.color);
  el.innerHTML=`<div class="ju">${heroArt(from||h.id)}</div><b>${j.name}</b><span>${j.from?JOB(j.from).name:h.name} → ${j.tier}차 전직</span>`; document.body.appendChild(el);
  MUSIC.duck(j.tier>3?4.5:3.6,.015); SND.evolve(1.1); await delay(FX.calm?200:1100);
  el.querySelector('.ju').innerHTML=heroArt(j.id,1); el.classList.add('done'); SND.evolved(j.tier); buzz([60,30,60,30,160]);
  const p=FX.center(el.querySelector('.ju')); FX.light(...p,420,j.color); FX.ring(...p,320,j.color); FX.burst(...p,50,j.color,520); FX.fountain(40);
  await Promise.race([delay(2400),new Promise(r=>el.onclick=r)]); el.remove();
}
function pickHero(then){
  const m=$('run-modal');
  m.innerHTML='<div class="sheet" role="dialog" aria-modal="true"><h2>누구랑 갈까?</h2><div id="hc"></div><button class="big-btn" disabled>출발!</button></div>';
  let id=null; const go=m.querySelector('.big-btn');
  heroCards($('hc'),null,x=>{ id=x; go.disabled=false; });
  go.onclick=()=>{ game.setHero(id); m.classList.add('hidden'); m.innerHTML=''; refreshAll(); persist(); then?.(); };
  m.classList.remove('hidden');
}
const hpText=hp=>{ const t=`${fmtS(hp)} / ${fmtS(game.target)}`; return t.length>13?t:'체력 '+t; };
function updateFloor(){
  const b=game.boss,p=Math.min(1,game.floorWin/game.target);
  const [img,name]=game.monster,hp=Math.max(0,game.target-game.floorWin);
  const tw=game.tower,fk=img+(tw?'t'+tw.n:game.floor); document.body.classList.toggle('tw',!!tw);
  if($('mon').dataset.k!==fk){ $('mon').dataset.k=fk; $('mon').innerHTML=SAGA.foe()||`<i style="--m:${MON_ART.indexOf(img)}"></i>`; $('mon').className=b||tw&&tw.n%10===0?'boss':''; }
  $('floor-name').innerHTML=tw?`<b>탑 ${tw.n.toLocaleString()}층</b> ${name}`:`<b>${game.floor}층${game.floor>=LAST_FLOOR?' 마지막':''}</b> ${name}`;
  $('floor-left').innerHTML=tw?`최고 <b>${tw.mine.toLocaleString()}층</b>`:`남은 스핀 <b>${game.spinsLeft}</b>`;
  $('floor-left').classList.toggle('low',!tw&&game.spinsLeft<=5);
  $('floor-fill').style.width=(1-p)*100+'%';
  $('floor-goal').textContent=hpText(hp);
  updateNote(); updateHero(); $('floor').classList.toggle('boss',!!b);
  updatePower();
  setPlace();
}
// 스테이지 배경. 보스 방은 지하감옥
let placeNow=-1;
function setPlace(){
  const p=game.place,r=document.documentElement.style; if(p===placeNow) return; placeNow=p;
  const u=k=>`url("${new URL(`img/z/${k}${p}.png?v=95`,document.baseURI).href}")`;
  r.setProperty('--zone',(p===8||p>14?0:game.zone[1])+'deg'); r.setProperty('--st',u('s')); r.setProperty('--wl',u('w')); r.setProperty('--sy',p===8?'-324px':p>14?'-388px':'-416px'); SKILL.place(p);
}
// 화면이 한 번에 다 보이도록, 넘치는 만큼 슬롯 판을 줄인다
let fitT=0;
function fitView(){ cancelAnimationFrame(fitT); fitT=requestAnimationFrame(()=>{
  const r=document.documentElement.style,v=$('slot-view'),d=$('dock'); if(v.classList.contains('hidden')) return; r.setProperty('--fx','0px');
  let fx=0; for(let i=0;i<4;i++){ const over=Math.ceil(d.getBoundingClientRect().bottom+$('app').scrollTop-Math.min(innerHeight,$('app').clientHeight+$('app').getBoundingClientRect().top)); if(over<=0) break; fx+=over; r.setProperty('--fx',fx+'px'); }
  sizeCells(); }); }
addEventListener('resize',fitView); window.visualViewport?.addEventListener('resize',fitView);
function refreshAll(){
  fitView();
  buildGrid(); updateBalance(); updateBet(); updateFloor(); updateHistory(); buildConsumableBar(); updateSpinBtn();
  $('win-lines').innerHTML=''; setResult(game.runSpins?'':'레버를 당겨봐','');
}
// 고르다 만 능력이나 파산 직후에 껐다 켠 경우를 이어준다
function afterBoot(){ CHAT.start();
  if(game.gift){
    game.gift=false; persist(true);
    return popup('shard',`별조각 ${SEASON_GIFT}개`,'밸런스를 새로 맞추면서 모두 처음부터 다시 시작해. 별조각은 이번 판이 끝난 뒤 캐릭터 성장에 쓸 수 있어.',afterBoot);
  }
  if(!game.hero) return pickHero(afterBoot);
  if(game.jobPick||(game.augDue&&game.floorState==='play')) return nextPick(afterBoot);
  if(game.pendingMilestone!=null) showMilestoneModal(game.pendingMilestone);
  else if(game.broke||game.floorState==='fail') offerRevive(true);
  else if(game.floorState==='clear') clearFloor();
}
if(game.renewed){ UNI.forget('rein'); game.save(); }
updateMute(); refreshAll(); syncQ(); initNickname();
