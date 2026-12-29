// 실험실 규칙. 화면과 봇이 같은 함수를 쓴다. 공격력 1 = 자동으로 돌렸을 때의 기준 한 방
const LAB=(()=>{
  const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],wpick=W=>{ let r=Math.random()*W.reduce((a,x)=>a+x[1],0); for(const [k,w] of W) if((r-=w)<0) return k; return W[0][0]; };
  const HP=f=>8*1.1**(f-1),TURNS=12;
  // 1. 한 줄 카지노
  const HW=[['cherry',30],['bell',26],['star',20],['diamond',14],['seven',10]],HV={cherry:2,bell:3.4,star:6,diamond:14,seven:77};
  const high={roll:()=>[0,0,0].map(()=>wpick(HW)),one:()=>wpick(HW),odd:r=>r[0]===r[1]&&r[1]===r[2]?-1:r[0]===r[1]?2:r[0]===r[2]?1:r[1]===r[2]?0:-1,pay:r=>r[0]===r[1]&&r[1]===r[2]?HV[r[0]]:0,W:HW,V:HV,
    auto(){ const r=high.roll(),o=high.odd(r); if(o>=0) r[o]=high.one(); return r[0]==='seven'&&high.pay(r)?1e9:high.pay(r); },skill(){ return high.auto(); }};
  // 2. 주사위 족보
  const dcnt=d=>{ const c=Array(7).fill(0); d.forEach(x=>c[x]++); return c; };
  const hand=d=>{ const c=dcnt(d),g=c.slice().sort((a,b)=>b-a),run=n=>{ for(let s=1;s+n<=7;s++){ let k=0; while(k<n&&c[s+k]) k++; if(k===n) return true; } return false; };
    return g[0]===5?['파이브 다이스',14]:g[0]===4?['포카드',4.6]:run(5)?['스트레이트',4]:g[0]===3&&g[1]===2?['풀하우스',3]:run(4)?['미니 스트레이트',1.7]:g[0]===3?['트리플',1.4]:g[1]===2?['투페어',.9]:g[0]===2?['원페어',.4]:['꽝',.1]; };
  const die=()=>1+rnd(6),keepOf=d=>{ const c=dcnt(d); let b=0; for(let i=1;i<7;i++) if(c[i]>1&&c[i]>=(c[b]||0)) b=i; return d.map(x=>c[x]>1&&(x===b||c[x]===2)); };
  const dice={roll:(d,k)=>d.map((x,i)=>k[i]?x:die()),fresh:()=>[1,1,1,1,1].map(die),hand,keepOf,
    auto(){ let d=dice.fresh(); for(let i=0;i<2;i++){ if(hand(d)[1]>=3) break; d=dice.roll(d,keepOf(d)); } return hand(d)[1]; },
    skill(){ let d=dice.fresh(); for(let i=0;i<2;i++){ let best=hand(d)[1],bk=[1,1,1,1,1]; for(let m=0;m<31;m++){ const k=[0,1,2,3,4].map(j=>m>>j&1); let s=0; for(let q=0;q<60;q++) s+=hand(dice.roll(d,k))[1]; if(s/60>best){ best=s/60; bk=k; } } d=dice.roll(d,bk); } return hand(d)[1]; }};
  // 3. 직접 베기. 붙은 같은 심볼을 한 번에 긋는다
  const SW=[['cherry',26],['lemon',23],['grape',20],['bell',15],['diamond',10],['wild',5]],SV={cherry:.8,lemon:.9,grape:1,bell:1.4,diamond:2.2,wild:2.2},N5=5;
  const near=(a,b,n)=>a!==b&&Math.abs(a%n-b%n)<2&&Math.abs((a/n|0)-(b/n|0))<2;
  const same=(g,p)=>{ let s=null; for(const i of p){ if(g[i]==='wild') continue; if(!g[i]||(s&&g[i]!==s)) return null; s=g[i]; } return s||'wild'; };
  const slash={n:N5,roll:()=>Array.from({length:25},()=>wpick(SW)),near:(a,b)=>near(a,b,N5),same,W:SW,V:SV,cuts:3,pay:(g,p)=>p.length<3?0:SV[same(g,p)||'cherry']*(p.length-2)**1.25*.45,
    best(g,cap){ let B=[],bv=0; const go=p=>{ const v=slash.pay(g,p); if(v>bv){ bv=v; B=p.slice(); } if(p.length>=cap) return; for(let j=0;j<25;j++) if(g[j]&&!p.includes(j)&&near(p[p.length-1],j,5)){ p.push(j); if(same(g,p)) go(p); p.pop(); } }; for(let i=0;i<25;i++) if(g[i]) go([i]); return B; },
    run(cap,cuts){ const g=slash.roll(); let s=0; for(let i=0;i<cuts;i++){ const p=slash.best(g,cap); if(!p.length) break; s+=slash.pay(g,p); p.forEach(j=>g[j]=null); } return s; },auto:()=>slash.run(4,3),skill:()=>slash.run(6,3)};
  // 4. 카드 뒤집기. 열두 장 가운데 몇 장만 먼저 보여 주고 섞는다
  const MS=['cherry','lemon','grape','bell','star','diamond','crown'],shuf=a=>{ for(let i=a.length-1;i>0;i--){ const j=rnd(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const cardsPay=L=>{ const c={}; let w=0; L.forEach(x=>x==='wild'?w++:c[x]=(c[x]||0)+1); const g=Object.values(c).sort((a,b)=>b-a); g[0]=(g[0]||0)+w; return g[0]>=5?['다섯 장!',4.2]:g[0]===4?['포카드',2.5]:g[0]===3&&g[1]===2?['풀하우스',2.2]:g[0]===3?['트리플',1.4]:g[0]===2&&g[1]===2?['투페어',1]:g[0]===2?['원페어',.6]:['꽝',.2]; };
  const magic={show:5,swaps:4,take:5,deal(){ const s=shuf(MS.slice()); return shuf([s[0],s[0],s[0],s[0],s[1],s[1],s[1],s[2],s[2],s[3],s[3],'wild']); },shuf,pay:cardsPay,
    auto:()=>cardsPay(magic.deal().slice(0,5))[1],skill(){ const d=magic.deal(),k=d.slice(0,5),r=shuf(d.slice(5)),c={}; k.forEach(x=>{ if(x!=='wild') c[x]=(c[x]||0)+1; }); const b=Object.entries(c).sort((a,b)=>b[1]-a[1])[0][0],t=k.filter(x=>x===b||x==='wild'); while(t.length<5) t.push(r.pop()); return cardsPay(t)[1]; }};
  // 5. 별자리 7×7. 다섯 개 넘게 붙으면 터지고 위에서 떨어진다
  const N7=7,AW=[['cherry',22],['lemon',21],['grape',20],['star',18],['diamond',15]],AV={cherry:.8,lemon:.9,grape:1,star:1.3,diamond:1.7};
  const groups=g=>{ const O=[],used=new Set(); for(let i=0;i<49;i++){ const s=g[i]; if(!s||s==='wild'||used.has(i)) continue; const q=[i],in_=new Set(q); while(q.length){ const c=q.pop(),x=c%7,y=c/7|0; for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){ const X=x+a,Y=y+b,j=Y*7+X; if(X<0||Y<0||X>6||Y>6||in_.has(j)||(g[j]!==s&&g[j]!=='wild')) continue; in_.add(j); q.push(j); } } in_.forEach(j=>g[j]!=='wild'&&used.add(j)); if(in_.size>=5) O.push({s,c:[...in_]}); } return O; };
  const starPay=(G,ch)=>G.reduce((a,x)=>a+AV[x.s]*(x.c.length-3)**1.2*.3,0)*(1+.5*(ch-1));
  const stars={roll:()=>Array.from({length:49},()=>wpick(AW)),groups,pay:starPay,W:AW,
    drop(g,G){ const k=new Set(G.flatMap(x=>x.c)),o=Array(49),fall=Array(49).fill(0); for(let x=0;x<7;x++){ const c=[]; for(let y=6;y>=0;y--) if(!k.has(y*7+x)) c.push([g[y*7+x],y]); for(let y=6,i=0;y>=0;y--,i++){ if(i<c.length){ o[y*7+x]=c[i][0]; fall[y*7+x]=y-c[i][1]; } else { o[y*7+x]=wpick(AW); fall[y*7+x]=7-c.length; } } } return {g:o,fall}; },
    val(g,i){ const h=g.slice(); h[i]='wild'; return starPay(groups(h),1); },best(g,L){ let b=L[0],v=-1; for(const i of L){ const x=stars.val(g,i); if(x>v){ v=x; b=i; } } return b; },
    run(n){ let g=stars.roll(),s=0,ch=1; g[stars.best(g,n?Array.from({length:n},()=>rnd(49)):[...Array(49).keys()])]='wild'; for(;ch<20;ch++){ const G=groups(g); if(!G.length) break; s+=starPay(G,ch); g=stars.drop(g,G).g; } return s; },auto:()=>stars.run(5),skill:()=>stars.run(0)};
  // 6. 릴 직접 멈추기
  const ST=[['cherry','bell','lemon','star','cherry','seven','lemon','bell','cherry','diamond','lemon','star'],['bell','cherry','star','lemon','diamond','cherry','bell','lemon','seven','cherry','star','lemon'],['lemon','star','cherry','bell','seven','lemon','cherry','diamond','star','lemon','bell','cherry']],CV={cherry:1,lemon:1.1,bell:1.5,star:1.5,diamond:2.4,seven:3.6},SPD=[10,13,16];
  const LINES=[[1,1,1],[0,0,0],[2,2,2],[0,1,2],[2,1,0]],at=(r,o,row)=>ST[r][((o+row)%12+12)%12];
  const clock={S:ST,SPD,LINES,at,wins:o=>LINES.filter(l=>at(0,o[0],l[0])===at(1,o[1],l[1])&&at(1,o[1],l[1])===at(2,o[2],l[2])),near:o=>LINES.filter(l=>at(0,o[0],l[0])===at(1,o[1],l[1])).length,pay:o=>clock.wins(o).reduce((a,l)=>a+CV[at(0,o[0],l[0])]*.8,.35+.3*clock.near(o)),
    auto:()=>clock.pay([rnd(12),rnd(12),rnd(12)]),skill(){ const o=[rnd(12)]; const er=r=>Math.round((Math.random()+Math.random()+Math.random()-1.5)*.13*SPD[r]); // 사람 손 오차
      const e2=a=>{ let s=0; for(let c=0;c<12;c++) s=Math.max(s,clock.pay([o[0],a,c])); return s; }; let b=0,v=-1; for(let a=0;a<12;a++){ const x=e2(a); if(x>v){ v=x; b=a; } } o[1]=b+er(1); b=0; v=-1; for(let c=0;c<12;c++){ const x=clock.pay([o[0],o[1],c]); if(x>v){ v=x; b=c; } } o[2]=b+er(2); return clock.pay(o); }};
  // 7. 금고. 연 칸의 숫자는 둘레의 함정 수
  const VW=4,VH=5,VN=20,VT=6,vnear=i=>{ const x=i%VW,y=i/VW|0,o=[]; for(let a=-1;a<2;a++) for(let b=-1;b<2;b++) if((a||b)&&x+a>=0&&x+a<VW&&y+b>=0&&y+b<VH) o.push((y+b)*VW+x+a); return o; },VNB=[...Array(VN).keys()].map(vnear);
  const vault={w:VW,h:VH,n:VN,t:VT,near:VNB,lay(first){ return new Set(shuf([...Array(VN).keys()].filter(i=>i!==first)).slice(0,VT)); },num:(T,i)=>VNB[i].filter(j=>T.has(j)).length,mul:k=>k?.4+.2*(k-1):0,
    risk(open){ const U=[...Array(VN).keys()].filter(i=>open[i]===undefined),K=Object.keys(open).map(Number),c=Array(VN).fill(0); let n=0; for(let q=0;q<9000&&n<150;q++){ const T=new Set(shuf(U.slice()).slice(0,VT)); if(K.every(i=>vault.num(T,i)===open[i])){ n++; T.forEach(j=>c[j]++); } } return U.map(i=>[i,n?c[i]/n:.4]).sort((a,b)=>a[1]-b[1]); },
    auto(){ const T=vault.lay(5),o={5:vault.num(T,5)}; for(let k=1;k<6;k++){ const i=vault.risk(o)[0][0]; if(T.has(i)) return 0; o[i]=vault.num(T,i); } return vault.mul(6); },
    skill(){ const f=5,T=vault.lay(f),o={[f]:vault.num(T,f)}; for(let k=1;k<14;k++){ const [i,p]=vault.risk(o)[0]; if((1-p)*vault.mul(k+1)<vault.mul(k)*1.02) return vault.mul(k); if(T.has(i)) return 0; o[i]=vault.num(T,i); } return vault.mul(14); }};
  const M={high,dice,slash,magic,stars,clock,vault};
  // 봇이 자동으로 같은 층까지 가도록 맞춘 값
  const SCALE={high:7.9,dice:.55,slash:.45,magic:1.07,stars:.49,clock:1.63,vault:1.87};
  return {...M,M,SCALE,HP,TURNS,rnd};
})();
