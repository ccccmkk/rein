// 무한의 탑. 지금 조합을 복사해 스핀 제한 없이 싸운다. 코인도 별조각도 벌지 않고, 몬스터 체력만 끝없이 오른다
// 본 판은 건드리지 않는다. game.tw = {f: 최고 층, n: 지금 층, d: 지금 층에 준 피해}
const TOWER=(()=>{
  const HP=n=>Math.max(10,40*10**(.18*(n-1))),MOBS=MONSTERS.flat(),SPEED=[['1배속',420,1],['3배속',140,1],['10배속',160,4]];
  const mobOf=n=>n%10===0?(b=>['b_'+b.id,b.name])(BOSSES[(n/10-1)%BOSSES.length]):MOBS[(n*7)%MOBS.length];
  let T=null,sp=0;
  const time=s=>s<60?Math.max(1,Math.round(s))+'초':s<3600?Math.round(s/60)+'분':s<86400?(s/3600).toFixed(1)+'시간':s<31536000?Math.round(s/86400).toLocaleString()+'일':s<3.2e10?Math.round(s/31536000).toLocaleString()+'년':s<4e17?fmtS(s/31536000)+'년':'영원히';
  // 지금 판을 그대로 옮긴 대역. 체력 비율로 깎는 힘(처형, 저주)은 통하지 않는다
  function clone(){ const g=new SlotGame(); g.applyState(JSON.parse(JSON.stringify(game.getState()))); g.tower=true; g.pendingMilestone=null; g.jobPick=false; g.hex=[]; g.js={}; g.phx=1; g.freeLeft=0; g.freeSpin=false; g.skillOn=false; g.pendingConsumable=null; g.floorSpins=0;
    Object.defineProperty(g,'target',{get:()=>HP(T.n)}); Object.defineProperty(g,'boss',{value:null}); g.save=()=>{}; return g; }
  function spin(){ const g=T.g; g.balance=Math.max(game.balance,g.bet*10); g.floorWin=Math.min(T.d,HP(T.n)*.999); if(g.floorSpins>=g.spinsMax-1){ g.floorSpins=0; g.js={edge:g.js.edge||0,ghosts:g.js.ghosts||0,inf:g.js.inf}; } g.freeGot=0; if(g.skillReady&&!g.skillOn&&!g.freeLeft) g.useSkill(); g.floorWin=Math.min(T.d,HP(T.n)*.999); g.spin(); const r=g.resolve(); T.s++; T.sum+=r.total; T.L.push(r.total); if(T.L.length>300) T.L.shift(); return r.total; }
  function hit(v){ T.d+=v; let up=0; while(T.d>=HP(T.n)&&T.n<1500){ T.d-=HP(T.n); T.n++; up++; } if(T.n>T.best) T.best=T.n; return up; }
  const keep=()=>{ if(T) game.tw={f:Math.max(game.tw?.f||0,T.best),n:T.n,d:T.d}; };
  function draw(v,up){
    const e=T.e,m=mobOf(T.n),hp=HP(T.n),left=hp-T.d,avg=T.L.length?T.L.reduce((a,b)=>a+b,0)/T.L.length:0,per=SPEED[sp][1]/SPEED[sp][2]/1000,eta=avg?left/avg*per:Infinity;
    if(T.shown!==T.n){ T.shown=T.n; e.querySelector('.tm').style.setProperty('--m',MON_ART.indexOf(m[0])); e.querySelector('.tf').innerHTML=`<b>${T.n.toLocaleString()}층</b> ${m[1]}`; e.querySelector('.tb').textContent=`최고 ${T.best.toLocaleString()}층`; }
    e.querySelector('.th i').style.width=Math.max(0,left/hp*100)+'%'; e.querySelector('.th span').textContent=`${fmtS(Math.max(0,left))} / ${fmtS(hp)}`;
    const G=T.g.grid,n=T.g.gridSize,k=T.g; if(T.n0!==n){ T.n0=n; e.querySelector('.tg').style.gridTemplateColumns=`repeat(${n},1fr)`; } e.querySelector('.tg').innerHTML=G.flat().map(id=>{ const t=k.symTier(id); return `<span>${ico(t?id+'@'+t:id)}</span>`; }).join('');
    e.querySelector('.ti').innerHTML=`<div><span>한 스핀 평균</span><b>${fmtS(avg)}</b></div><div><span>이 몬스터 잡는 데</span><b class="${eta>3600?'far':''}">${avg?time(eta):'?'}</b></div><div><span>돌린 스핀</span><b>${T.s.toLocaleString()}</b></div>`;
    const w=e.querySelector('.tw'); w.textContent=!avg?'':eta>31536000?'이 딜로는 평생 못 잡아. 더 세져서 돌아오자':eta>3600?'여기가 지금 한계야. 본 게임에서 더 키워 오면 이어서 올라갈 수 있어':'';
    if(v){ const d=document.createElement('em'); d.className='td'+(up?' up':''); d.textContent=up?`${up>1?up+'층 돌파!':'돌파!'}`:'-'+fmtS(v); e.querySelector('.ts').appendChild(d); setTimeout(()=>d.remove(),700); const M=e.querySelector('.tm'); M.classList.remove('hit'); void M.offsetWidth; M.classList.add('hit'); const h=e.querySelector('.ts .girl'); h.classList.remove('jab'); void h.offsetWidth; h.classList.add('jab'); }
  }
  async function loop(me){ let n=0; while(T===me){ const [,ms,k]=SPEED[sp]; if(document.hidden||me.stop){ await delay(400); continue; } let v=0,up=0; for(let i=0;i<k;i++){ const x=spin(); v+=x; up+=hit(x); } if(T!==me) return; draw(v,up); if(up){ SND.hit(Math.min(9,up+2)); if(up>4) FX.burst(...FX.center(me.e.querySelector('.tm')),18,'#ffd23c',320); } else if(v) SND.tick(); if(++n%25===0){ keep(); persist(); } await delay(ms); } }
  function open(){
    if(T) return; if(!game.hero) return toast('캐릭터를 먼저 골라 줘'); if(game.spinning) return toast('릴이 멈춘 다음에 들어갈 수 있어'); stopAuto(); const w=game.tw||{f:0,n:1,d:0},e=document.createElement('div'); e.id='tower';
    e.innerHTML=`<header><h2>무한의 탑</h2><span class="tb"></span><button class="x" aria-label="나가기">✕</button></header><div class="ts">${heroArt(game.look)}<div class="tm"></div><div class="tf"></div><div class="th"><i></i><span></span></div></div><div class="tg"></div><div class="ti"></div><p class="tw"></p><footer><button class="re">1층부터 다시</button><button class="go">멈추기</button><button class="sp"></button></footer><p class="tn">지금 공격력 그대로 싸워. 스핀은 무제한이고, 여기서는 성장하지 않아.</p>`;
    document.body.appendChild(e); T={e,n:Math.max(1,w.n||1),d:Math.max(0,w.d||0),best:Math.max(1,w.f||1),s:0,sum:0,L:[]}; T.g=clone(); SND.wake(); SND.open(); updateMusic(); const lab=()=>e.querySelector('.sp').textContent=SPEED[sp][0]; lab();
    e.querySelector('.x').onclick=close; e.querySelector('.sp').onclick=()=>{ sp=(sp+1)%SPEED.length; SND.tap(); lab(); }; e.querySelector('.go').onclick=b=>{ T.stop=!T.stop; SND.tap(); b.target.textContent=T.stop?'계속하기':'멈추기'; };
    e.querySelector('.re').onclick=async()=>{ const t=T; t.stop=true; const ok=await ask({title:'1층부터 다시 오를까?',text:`최고 기록 ${t.best.toLocaleString()}층은 그대로 남아.`,ok:'다시 오르기'}); if(T!==t) return; t.stop=false; e.querySelector('.go').textContent='멈추기'; if(ok){ t.n=1; t.d=0; t.s=0; t.L=[]; t.g=clone(); } };
    draw(0,0); loop(T);
  }
  function close(){ if(!T) return; keep(); const e=T.e; T=null; e.remove(); SND.tap(); persist(true); updateMusic(); if($('tab-quest').classList.contains('active')) buildQuests(); if($('tab-rank').classList.contains('active')) buildRank(); }
  const card=()=>`<button id="tower-in" type="button"><span class="ta"></span><div><b>무한의 탑</b><small>스핀 무제한. 지금 공격력으로 어디까지 갈까?</small></div><em>${game.tw?.f>1?game.tw.f.toLocaleString()+'층':'도전'}</em></button>`;
  return {open,close,card,HP,get on(){ return !!T; },_t:()=>T};
})();
