// 테스트판 화면: 규칙 고르기와 규칙마다 다른 연출. 본 게임에는 들어가지 않는다
{
  const get=k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } },put=(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} };
  MECH=MX[get('rein_lab_mech')]?get('rein_lab_mech'):MECH; const w8=(ms)=>wait(autoOn?ms*.6:ms),hurry_=()=>FX.calm||fast;
  // ── 릴: 폭주는 이어질수록 빨라진다
  const roll0=rollReel; rollReel=(c,ms,q)=>roll0(c,MECH==='rush'?ms*(1-.06*(game.mx?.run||0)):ms,q);
  const pop=(cells,color)=>cells.forEach(([r,c])=>{ const e=cellEls[r]?.[c]; if(!e) return; FX.burst(...FX.center(e),6,color,220); });
  const swapCell=(r,c,id,cls)=>{ const o=cellEls[r][c],e=makeCell(id); if(cls) e.classList.add(cls); o.replaceWith(e); cellEls[r][c]=e; return e; };
  // 템포가 늘지 않게 줄 당첨은 심볼별로 한 번에 보여 준다
  const pack=(res,keep)=>{ const G={}; for(const w of res.wins){ const x=G[w.sym]||(G[w.sym]={...w,pay:0,count:0,cells:keep?[]:null}); x.pay+=w.pay; x.count+=1; if(keep) for(const c of w.cells) if(!x.cells.some(([a,b])=>a===c[0]&&b===c[1])) x.cells.push(c); } return {...res,wins:Object.values(G)}; };
  const PRE={
    async chain(res){ const S=game.mx.steps||[]; if(S.length<2) return res; const step=cellEls[0][0].offsetHeight+5;
      for(let i=0;i<S.length;i++){ const s=S[i]; s.hit.forEach(([r,c])=>cellEls[r][c].classList.add('win')); setResult(i?`${i+1}연쇄!`:'당첨!',i?`단계 배수 ×${1+.25*i}`:'','on'); SND.hit(i*2+1); buzz(12+i*8); await w8(i?95:120); pop(s.hit,['#ffd23c','#ff943c','#ff5a4a','#ff5cc8','#b080ff','#6cc4ff','#fff'][i]); if(i>2) FX.quake();
        for(const [r,c,d] of s.fall){ const e=swapCell(r,c,s.next[r][c]); if(!hurry_()) e.animate([{transform:`translateY(${-d*step}px)`},{transform:'none'}],{duration:70+d*14,easing:'steps(6)'}); } SND.stop(1); await w8(125); }
      return pack(res); },
    async allin(res){ const B=game.mx.boards||[]; if(B.length<2) return res; const n=game.gridSize,d=document.createElement('div'); d.className='lab3'; d.innerHTML=B.slice(1).map(b=>`<div class="${b.s?'on':''}"><span style="grid-template-columns:repeat(${n},1fr)">${b.x.flat().map(id=>ico(game.symTier(id)?id+'@'+game.symTier(id):id)).join('')}</span><b>${b.s?'+'+fmtS(b.s):'꽝'}</b></div>`).join(''); $('grid-wrap').appendChild(d); SND.coin(1); const all=B.length===3&&B.every(b=>b.s); if(all){ SND.big(); FX.ring(...FX.center(gridEl),220,'#ffd23c'); } setTimeout(()=>d.remove(),autoOn?600:1000); await w8(all?200:90); return pack(res,true); },
    async infect(res){ const {was,ch}=game.mx; if(!was||!ch.length) return res; for(const [r,c] of ch){ swapCell(r,c,game.grid[r][c],'turned'); } pop(ch,'#7cffa4'); SND.swap(); buzz(15); await w8(110); return res; },
  };
  if(game.jobPick) game.jobPick=false;
  const reveal0=reveal; reveal=async res=>{ if(MECH&&PRE[MECH]) res=await PRE[MECH](res); await reveal0(res); tag(); };
  // 잔상으로 남을 줄은 다음 스핀 전까지 노랗게 표시한다
  const spin0=doSpin; doSpin=async()=>{ await spin0(); if(MECH==='ghost') for(const [r,c] of game.mx?.keep?.cells||[]) cellEls[r]?.[c]?.classList.add('held'); };
  // ── 위쪽 단추와 고르는 창
  const b=document.createElement('button'); b.id='lab-btn'; b.type='button'; document.querySelector('.top-right').prepend(b);
  const info=()=>{ const m=game.mx||{}; return MECH==='rush'?` ${m.run||0}`:MECH==='infect'&&m.inf?` ${SYM[m.inf.sym].name} ${m.inf.lv}`:''; };
  function tag(){ b.innerHTML=MECH?`${ico(MX[MECH].e)}<span>${MX[MECH].name}${info()}</span>`:'<span>규칙 없음</span>'; }
  const boot=s=>{ game.save=()=>{}; put('rein_lab_mech',MECH||''); if(s) put('rein_demo_save',JSON.stringify(s)); else try{ localStorage.removeItem('rein_demo_save'); }catch(e){} put('rein_lab_on','1'); location.reload(); };
  const mine=()=>{ try{ const s=JSON.parse(get('rein_save')); return s&&s.spinCount?s:null; }catch(e){ return null; } };
  const START={
    mine(){ const g=new SlotGame(); g.applyState(seasonState(JSON.parse(JSON.stringify(mine())))); g.pin=null; g.newRun(); g.gift=false; boot(g.getState()); },
    set(){ boot({...LAB_SET,hero:game.hero||'rose'}); },
    zero(){ const g=new SlotGame(); g.gift=false; boot(null); },
  };
  function sheet(){
    if(game.spinning) return toast('릴이 멈춘 다음에 눌러줘'); stopAuto(); const o=document.createElement('div'); o.id='lab-sheet'; const m=mine();
    const draw=()=>{ o.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><h2>테스트판</h2><div class="lrs">${[...Object.keys(MX),''].map(k=>`<button data-k="${k}" aria-pressed="${(MECH||'')===k}">${k?ico(MX[k].e):''}<b>${k?MX[k].name:'규칙 없음'}</b></button>`).join('')}</div><p class="ld">${MECH?MX[MECH].d:'새 규칙 없이 비교해 볼 때 써'}</p><h3>어디서 시작할까</h3><div class="lst">${m?'<button data-s="mine"><b>내 성장 그대로 새 판</b>본 게임의 별조각 성장, 유물, 카드를 복사해 와</button>':''}<button data-s="set"><b>31층부터</b>5×5 판과 강화를 갖추고 코인도 넉넉해</button><button data-s="zero"><b>맨몸으로 1층부터</b></button></div><button class="big-btn">하던 판 그대로 하기</button><p class="ln">규칙은 하는 도중에도 위쪽 노란 단추로 바꿀 수 있어. 여기서 한 건 본 게임에 안 남아.</p></div>`; };
    draw(); document.body.appendChild(o); o.onclick=e=>{ const k=e.target.closest('[data-k]'),s=e.target.closest('[data-s]'); if(k){ MECH=k.dataset.k||null; put('rein_lab_mech',MECH||''); game.mx={}; game.held=[]; SND.wake(); SND.tap(); const t=o.querySelector('.sheet').scrollTop; draw(); o.querySelector('.sheet').scrollTop=t; tag(); updatePower(); } else if(s){ SND.tap(); START[s.dataset.s](); } else if(e.target.closest('.big-btn')){ SND.tap(); o.remove(); updateFloor(); } };
  }
  b.onclick=sheet; for(const id of ['chat-btn','mail-btn']) $(id)?.remove(); tag();
  if(!get('rein_lab_on')){ put('rein_lab_on','1'); MECH=MECH||'chain'; tag(); sheet(); }
}
