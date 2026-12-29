// 테스트판 규칙 여섯 가지. 진짜 게임 엔진 위에 얹혀서 상점, 유물, 카드가 그대로 먹힌다. 본 게임은 이 파일을 읽지 않는다
let MECH=null;
const MX=(()=>{
  // 지금 판(grid)의 줄 당첨만 따로 센다. 심볼 레벨, 배수 강화, WILD 강화가 모두 들어간다
  const count=(g,grid)=>{ const was=g.grid,n=g.gridSize,top=g._topSym(),wp=(g.upgradeLevels.up_wild_power||0)*.1+g.relic('r_wild')*.3,W=[]; let sum=0; g.grid=grid;
    for(const l of g._lines(n)){ if(g.rule==='nodiag'&&l.isDiag) continue; const b=g._run(l,top); if(!b||b.cells.length<3) continue; const w=b.cells.filter(([r,c])=>grid[r][c]==='wild').length,pay=g.linePay(b.target,b.cells.length)*(1+wp*w); sum+=pay; W.push({sym:b.target,cells:b.cells,pay}); } g.grid=was; return {sum,W}; };
  // 늘어난 줄 당첨은 폭탄과 MEGA에는 곱하지 않는다
  const only=(g,o,m)=>{ const L=o.wins.reduce((a,w)=>a+w.pay,0),X=o.scatters.reduce((a,x)=>a+x.pay,0)+(o.mega>=3?o.mega*g.bet*g.megaMul:0); return L?big(1+(m-1)*L/(L+X)):1; };
  const copy=x=>x.map(r=>[...r]),big=v=>Math.round(v*100)/100;
  return {
    chain:{name:'연쇄',e:'blast',c:2.5,d:'당첨금 ×2.5. 당첨된 칸이 터지고 새 심볼이 떨어진다. 또 맞으면 이어지고, 단계마다 당첨금 +25%',
      spin(g){ let cur=copy(g.grid); const S=[],n=g.gridSize; for(let i=0;i<7;i++){ const {sum,W}=count(g,cur); if(!sum) break; const hit=new Set(W.flatMap(w=>w.cells.map(([r,c])=>r*n+c))),fresh=g._rollGrid(n),next=copy(cur),fall=[]; for(let c=0;c<n;c++){ const keep=[]; for(let r=n-1;r>=0;r--) if(!hit.has(r*n+c)) keep.push([cur[r][c],r]); for(let r=n-1,k=0;r>=0;r--,k++){ next[r][c]=k<keep.length?keep[k][0]:fresh[r][c]; const d=k<keep.length?r-keep[k][1]:n-keep.length; if(d) fall.push([r,c,d]); } } S.push({hit:[...hit].map(v=>[v/n|0,v%n]),sum,next,fall}); cur=next; } g.mx.steps=S; },
      boost(g,b,o){ const S=g.mx.steps||[]; if(S.length>1) b('blast',`연쇄 ${S.length}단`,only(g,o,S.reduce((a,s,i)=>a+s.sum*(1+.25*i),0)/S[0].sum)); }},
    allin:{name:'올인',e:'coin',c:2.5,d:'당첨금 ×2.5. SPIN 한 번에 스핀 3개를 걸고 판 3개를 한꺼번에 돌린다. 세 판이 모두 맞으면 ×1.5',
      spin(g){ const n=g.gridSize; let k=2; if(!g.wasFree){ k=Math.min(2,g.spinsLeft,Math.floor(g.balance/g.bet)); g.floorSpins+=k; g.balance-=g.bet*k; g.rs.bet+=g.bet*k; } if(g.hero&&!g.skillNow) g.charge=Math.min(g.heroInfo.need,g.charge+k); const B=[copy(g.grid),...Array.from({length:Math.max(0,k)},()=>g._rollGrid(n))].map(x=>({x,s:count(g,x).sum})).sort((a,b)=>b.s-a.s); g.grid=B[0].x; g.mx.boards=B; },
      boost(g,b,o){ const B=g.mx.boards||[]; if(!B.length||!B[0].s) return; const w=B.filter(x=>x.s).length; if(w>1) b('coin',`판 ${w}개`,only(g,o,B.reduce((a,x)=>a+x.s,0)/B[0].s)); if(w===3) b('coin','세 판 모두!',1.5); }},
    ghost:{name:'잔상',e:'mirror',c:2.5,d:'당첨금 ×2.5. 제일 비싼 줄이 다음 스핀까지 그대로 남는다. 줄이 더 길어지면 또 남는다',
      spin(g){ const k=g.mx.keep,n=g.gridSize; if(!k||k.cells.some(([r,c])=>r>=n||c>=n)){ g.mx.keep=null; return; } k.cells.forEach(([r,c])=>{ if(g.grid[r][c]!=='wild') g.grid[r][c]=k.sym; }); g.held=k.cells.map(([r,c])=>[r,c,1]); g.mx.fresh=k; g.mx.keep=null; },
      boost(){},
      post(g,res){ const o=g.mx.fresh; g.mx.fresh=null; let b=null; for(const w of res.wins){ if(w.two) continue; if(o&&w.cells.length<=o.cells.length&&w.cells.filter(([r,c])=>o.cells.some(([a,d])=>a===r&&d===c)).length>=2) continue; if(!b||w.pay>b.pay) b=w; } if(b) g.mx.keep={cells:b.cells,sym:b.sym}; }},
    infect:{name:'전염',e:'eye',c:1,d:'당첨된 심볼이 옆 칸을 자기 심볼로 바꾼다. 당첨될 때마다 그 심볼이 판에 더 자주 나온다 (최대 +18%, 층을 넘으면 절반)',
      spin(g){ const f=g.mx.inf; if(f&&SYM[f.sym]) g.grid=g.grid.map(r=>r.map(s=>s!=='wild'&&!SYM[s].special&&Math.random()<Math.min(.18,.018*f.lv)?f.sym:s)); g.mx.was=null; },
      pre(g){ const {W}=count(g,g.grid),n=g.gridSize; if(!W.length) return; const was=copy(g.grid),x=copy(g.grid),ch=[]; W.sort((a,b)=>b.pay-a.pay); for(const w of W.slice(0,3)){ const N=[]; for(const [r,c] of w.cells) for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){ const R=r+a,C=c+b; if(R<0||C<0||R>=n||C>=n) continue; const s=x[R][C]; if(s!==w.sym&&s!=='wild'&&!SYM[s].special&&!W.some(q=>q.cells.some(([p,d])=>p===R&&d===C))) N.push([R,C]); } if(N.length){ const [R,C]=N[Math.floor(Math.random()*N.length)]; x[R][C]=w.sym; ch.push([R,C]); } } g.mx.was=was; g.mx.ch=ch; g.grid=x;
        const f=g.mx.inf,t=W[0].sym; g.mx.inf=!f?{sym:t,lv:1}:{sym:g.symValue(t)>g.symValue(f.sym)?t:f.sym,lv:Math.min(10,f.lv+1)}; },
      boost(){},floor(g){ if(g.mx.inf) g.mx.inf.lv>>=1; }},
    mirror:{name:'거울',e:'diag',c:2.5,d:'당첨금 ×2.5. 왼쪽 릴이 오른쪽에 그대로 비친다. 줄이 겹쳐서 맞는다',
      spin(g){ const n=g.gridSize; g.grid=g.grid.map(r=>r.map((s,c)=>c<n/2?s:r[n-1-c])); },boost(){}},
    rush:{name:'폭주',e:'flame',c:3,d:'당첨금 ×3. 센 스핀이 이어질수록 릴이 빨라지고 당첨금 +20% (최대 10번). 5번부터는 40% 확률로 스핀을 안 쓴다. 약한 스핀이 나오면 처음부터',
      spin(){},boost(g,b){ const k=g.mx.run||0; if(k) b('flame',`폭주 ${k}`,1+.2*k); },
      post(g,res){ if(!res.weak&&(g.mx.run||0)>=5&&!g.wasFree&&Math.random()<.4){ g.floorSpins--; res.saved.push(['','폭주']); } g.mx.run=res.weak?0:Math.min(10,(g.mx.run||0)+1); }},
  };
})();
{
  const P=SlotGame.prototype,{spin,resolve,_cardBoost,nextFloor}=P,on=g=>MECH&&!g.flat?MX[MECH]:null;
  P.spin=function(){ const r=spin.call(this),m=on(this); if(m){ this.mx=this.mx||{}; m.spin(this); r.grid=this.grid; } return r; };
  P.resolve=function(){ const m=on(this); if(m) this.mx=this.mx||{}; m?.pre?.(this); const r=resolve.call(this); m?.post?.(this,r); return r; };
  P._cardBoost=function(boost,info){ const m=on(this); if(m){ m.boost(this,boost,info); if(m.c!==1) boost(m.e,m.name,m.c); } return _cardBoost.call(this,boost,info); };
  P._owed=function(){}; // 테스트판에서는 전직 대신 규칙을 고른다
  P.nextFloor=function(){ const r=nextFloor.call(this); if(MECH&&this.mx) MX[MECH].floor?.(this); this.jobPick=false; return r; };
}
