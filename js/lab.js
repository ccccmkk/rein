// 실험실: 새 메커니즘 일곱 가지를 바로 해 보는 곳. 본 게임 저장, 랭킹과 이어져 있지 않다
const $=i=>document.getElementById(i),STOP={},delay=ms=>new Promise(r=>setTimeout(r,ms)),K=1000,num=n=>Math.round(n).toLocaleString();
function fmt(n){
  n=Math.round(n);
  if(n>=1e52) return n.toExponential(2).replace('e+','×10^');
  for(const [u,name] of [[1e48,'극'],[1e44,'재'],[1e40,'정'],[1e36,'간'],[1e32,'구'],[1e28,'양'],[1e24,'자'],[1e20,'해'],[1e16,'경'],[1e12,'조'],[1e8,'억']]) if(n>=u) return (Math.floor(n/u*100)/100).toLocaleString()+name;
  return n>=1e7?Math.floor(n/1e4).toLocaleString()+'만':n.toLocaleString();
}
const sy=(n,px)=>{ const i=SPRITES.indexOf(n); return `<i class="sy${n==='seven'?' s7':''}" style="--c:${i%8};--r:${i>>3}${px?`;--c0:${px}px`:''}"></i>`; },art=(id,e=0)=>`<i class="girl" style="--g:${LOOKS.findIndex(h=>h.id===id)};--e:${e}"></i>`;
const best={get(k){ try{ return +JSON.parse(localStorage.getItem('rein-lab')||'{}')[k]||0; }catch(e){ return 0; } },set(k,v){ try{ const o=JSON.parse(localStorage.getItem('rein-lab')||'{}'); o[k]=v; localStorage.setItem('rein-lab',JSON.stringify(o)); }catch(e){} }};
const MODES=[
  {id:'high',look:'high',hero:'mint',name:'하이롤러',t:'한 줄 카지노',d:'릴 셋, 줄 하나. 거의 꽝이지만 777이면 한 방',how:['가로 한 줄만 본다. 셋이 같아야 당첨이야.','둘이 같으면 남은 릴을 한 번 더 당길 수 있어.','당첨되면 받거나, 빨강과 검정을 맞혀 두 배로 불려. 세 번까지 가능하고 틀리면 다 날아가.','777은 몬스터를 바로 끝내.']},
  {id:'dice',look:'gambler',hero:'mint',name:'승부사',t:'주사위 족보',d:'주사위 다섯 개를 잠그고 다시 굴려 족보 만들기',how:['주사위 다섯 개를 굴려.','남길 주사위를 눌러 고정하고 나머지를 두 번까지 다시 굴려.','족보가 높을수록 세게 때려. 마음에 들면 바로 공격해도 돼.']},
  {id:'slash',look:'sword',hero:'rose',name:'검성',t:'직접 베기',d:'손가락으로 같은 심볼을 이어서 베기',how:['붙어 있는 같은 심볼 위로 손가락을 그어. 대각선도 돼.','세 개부터 베이고, 길게 이을수록 훨씬 세.','시간 안에 세 번까지 벨 수 있어. WILD는 아무 심볼이나 돼.']},
  {id:'magic',look:'magic',hero:'mint',name:'마술사',t:'카드 뒤집기',d:'잠깐 보여 준 카드를 눈으로 따라가서 짝 맞추기',how:['열두 장 가운데 다섯 장을 먼저 보여 줘.','카드가 뒤집힌 채 네 번 자리를 바꿔. 눈으로 따라가.','다섯 장을 골라 뒤집어. 같은 그림이 많을수록 세.']},
  {id:'stars',look:'star',hero:'luna',name:'점성술사',t:'7×7 별자리',d:'같은 심볼 다섯 개가 붙으면 터지고 연쇄',how:['위아래와 옆으로 다섯 개가 붙으면 터지고, 위에서 새 심볼이 떨어져.','터지기 전에 한 칸을 눌러 WILD로 바꿔. 어디를 바꾸느냐가 전부야.','연쇄가 이어질수록 배수가 올라.']},
  {id:'clock',look:'chrono',hero:'luna',name:'시간술사',t:'릴 직접 멈추기',d:'도는 릴을 네 손으로 하나씩 세우기',how:['릴이 계속 돌아. 화면을 누르면 왼쪽부터 하나씩 멈춰.','가로 세 줄과 대각선 두 줄에 셋이 맞으면 당첨이야.','오른쪽 릴일수록 빨라. 다이아와 7을 노려.']},
  {id:'vault',look:'thief',hero:'mint',name:'괴도',t:'금고 털기',d:'열수록 세지지만 함정을 밟으면 끝',how:['금고 스무 개 가운데 여섯 개가 함정이야. 첫 칸은 안전해.','연 칸의 숫자는 둘레 여덟 칸에 있는 함정 수야.','하나 열 때마다 공격이 세져. 멈추고 싶을 때 챙겨서 때려. 함정을 밟으면 이번 턴은 0이야.']},
];
let S=null,run=0,autoFn=null,cancel=null;
const chk=r=>{ if(r!==run) throw STOP; },wait=async ms=>{ const r=run; await delay(S?.auto?ms*.55:ms); chk(r); },say=t=>{ const e=$('say'); if(e) e.innerHTML=t; };
// 사람 차례. 자동이면 잠깐 뒤에 봇이 대신 고른다
const turnOf=(set,auto)=>new Promise((res,rej)=>{ let done=false; const end=v=>{ if(done) return; done=true; autoFn=cancel=null; res(v); }; cancel=()=>{ done=true; rej(STOP); }; autoFn=()=>!done&&auto(end); set(end); if(S.auto) setTimeout(()=>autoFn&&S?.auto&&!done&&auto(end),260); });
const btn=(t,f,off)=>{ const b=$('go'); b.innerHTML=t; b.disabled=!f||!!off; b.onclick=f?()=>{ SND.wake(); f(); }:null; },sub=(t,f)=>{ const b=$('go2'); b.hidden=!t; b.innerHTML=t||''; b.onclick=f?()=>{ SND.wake(); f(); }:null; };
const table=(L,now)=>`<div class="ltab">${L.map(([a,b])=>`<div class="${a===now?'on':''}"><span>${a}</span><b>${b}</b></div>`).join('')}</div>`;
const dmgOf=m=>Math.round(m*LAB.SCALE[S.m.id]*K);

function lobby(){
  run++; cancel?.(); S=null; MUSIC.scene('meadow');
  $('lab').innerHTML=`<div class="lh"><h1>실험실</h1><button class="bk" id="mu">${SND.muted?'소리<br>꺼짐':'소리<br>켜짐'}</button></div><div class="ll"><p>새 메커니즘 일곱 가지야. 본 게임 저장과 랭킹에는 아무것도 안 남아.</p>${MODES.map((m,i)=>{ const b=best.get(m.id); return `<button class="lm" data-i="${i}">${art(m.look)}<span><b>${m.name}, ${m.t}</b>${m.d}</span><em>${b?'최고<br>'+b+'층':''}</em></button>`; }).join('')}</div>`;
  $('mu').onclick=()=>{ SND.toggle(); MUSIC.sync(); $('mu').innerHTML=SND.muted?'소리<br>꺼짐':'소리<br>켜짐'; };
  document.querySelector('.ll').onclick=e=>{ const b=e.target.closest('[data-i]'); if(b){ SND.wake(); SND.tap?.(); start(MODES[+b.dataset.i]); } };
}
function sheet(html,acts){ const o=document.createElement('div'); o.className='ov'; o.innerHTML=`<div role="dialog" aria-modal="true">${html}</div>`; for(const [t,f,g] of acts){ const b=document.createElement('button'); b.textContent=t; b.className=g?'g':''; b.onclick=()=>{ SND.wake(); SND.tap?.(); o.remove(); f(); }; o.firstChild.appendChild(b); } document.body.appendChild(o); return o; }
function start(m){
  run++; S={m,f:1,auto:false,sum:0,n:0,top:0}; game.hero=m.hero; game.look=m.look;
  $('lab').innerHTML=`<div class="lh"><button class="bk" id="bk">목록</button><h1 id="fl"></h1><button class="bk" id="hw">방법</button></div><div class="ls" id="st"><div class="lhp"><i></i><b></b></div><div class="ltn"></div>${art(m.look)}<div id="lmon"></div></div><div id="say"></div><div id="play"></div><div class="lb"><button class="au" id="au" aria-pressed="false">자동</button><button class="sub" id="go2" hidden></button><button id="go"></button></div>`;
  $('bk').onclick=()=>{ SND.tap?.(); lobby(); }; const how=(t,f)=>sheet(`<h2>${m.t}</h2>${art(m.look)}<ol>${m.how.map(x=>`<li>${x}</li>`).join('')}</ol>`,[[t,f]]); $('hw').onclick=()=>how('닫기',()=>{});
  $('au').onclick=()=>{ if(!S) return; S.auto=!S.auto; $('au').setAttribute('aria-pressed',S.auto); if(S.auto) autoFn?.(); };
  floor(); btn('준비'); const r=run; how('시작',()=>{ if(r===run) loop().catch(e=>{ if(e!==STOP) throw e; }); });
}
const FOES=MONSTERS.flat();
function floor(){ S.max=S.hp=LAB.HP(S.f)*K; S.left=LAB.TURNS; const boss=S.f%5===0,b=BOSSES[(S.f/5|0)%BOSSES.length]; S.foe=boss?['b_'+b.id,b.name]:FOES[(S.f-1-(S.f/5|0))%FOES.length]; game.monster=S.foe; const z=(S.f-1)/2%8|0; game.place=z===8?0:z; SKILL.place(z);
  $('st').style.backgroundImage=`url(img/z/s${z}.png?v=66)`; $('lmon').className=''; $('lmon').style.setProperty('--m',MON_ART.indexOf(S.foe[0])); $('fl').textContent=`${S.f}층 ${S.foe[1]}`; MUSIC.scene(boss?'boss':['meadow','field','beach','mush','sakura','jungle','desert','maple'][z]); hud(); }
function hud(){ const h=document.querySelector('.lhp'); h.children[0].style.width=Math.max(0,S.hp/S.max*100)+'%'; h.children[1].textContent=`${num(Math.max(0,S.hp))} / ${num(S.max)}`; const t=document.querySelector('.ltn'); t.textContent=`남은 턴 ${S.left}`; t.classList.toggle('low',S.left<=3); }
async function loop(){
  const r=run;
  for(;;){
    const v=await PLAY[S.m.id](); chk(r); S.left--; await attack(v); chk(r);
    if(S.hp<=0){ $('lmon').classList.add('dead'); SND.big(); FX.fountain(18); FX.burst(...FX.center($('lmon')),26,'#ffd23c',340); say(`${S.f}층 돌파!`); await wait(1000); S.f++; floor(); }
    else if(S.left<=0) return over();
  }
}
async function attack(v){ // v: 배수. Infinity면 즉시 끝낸다
  btn('공격!'); sub(); const kill=v===Infinity,d=kill?Math.max(S.hp,77777):dmgOf(v); S.n++; S.sum+=kill?S.max:d; S.top=Math.max(S.top,d);
  if(!d){ SND.miss(); say('이번 턴은 빈손이야'); hud(); return wait(700); }
  const big=kill?3:v*LAB.SCALE[S.m.id]>=(BIG[S.m.id]||4)?2:0;
  if(big&&!(S.auto&&!kill)){ MUSIC.duck(2.4,.05); await SKILL.play(S.m.hero,big,{look:S.m.look,mon:S.foe[0],total:d,kind:kill?'':'ult'}); chk(run); }
  const g=document.querySelector('.ls .girl'),m=$('lmon'); g.classList.remove('go'); void g.offsetWidth; g.classList.add('go'); await wait(120); S.hp-=d; m.classList.remove('hurt'); void m.offsetWidth; m.classList.add('hurt');
  const e=document.createElement('b'); e.className='dm'; e.textContent='+'+num(d); $('st').appendChild(e); setTimeout(()=>e.remove(),900); SND.hitHeavy(d>2500?2:0); buzz(d>2500?[50,20,40]:20); FX.burst(...FX.center(m),d>2500?26:12,'#ffd23c',300); if(d>2500){ const l=$('lab'); l.classList.remove('quakeL'); void l.offsetWidth; l.classList.add('quakeL'); }
  hud(); await wait(650);
}
const BIG={high:20,dice:2.1,slash:2.6,magic:2.6,stars:3.5,clock:3.4,vault:3.6};
function over(){
  const m=S.m,f=S.f,old=best.get(m.id),a=S.sum/S.n; if(f>old) best.set(m.id,f); MUSIC.jingle('over'); btn('끝'); sub(); const again=()=>start2(m);
  sheet(`<h2>${f}층에서 끝</h2>${art(m.look,2)}<p>${f>old?'최고 기록이야!':`최고 ${old}층`}</p><p>한 턴 평균 ${num(a)}, 가장 센 한 방 ${num(S.top)}</p><p>자동으로만 돌리면 평균 8층쯤 가.</p>`,[['다시 하기',again],['다른 메커니즘',lobby,1]]);
}
function start2(m){ start(m); document.querySelector('.ov button').click(); }

const P=()=>$('play'),fit=(cols,rows,gap=4,pad=16,max=90,more=0)=>{ const b=P().getBoundingClientRect(); return Math.floor(Math.min(max,(b.width-pad-gap*(cols-1))/cols,(b.height-pad-more-gap*(rows-1))/rows)); };
const PLAY={
  // ── 1. 한 줄 카지노
  async high(){
    const H=LAB.high,cellH=()=>P().querySelector('.gc').clientHeight,ic=s=>`<div>${sy(s)}</div>`; if(!P().querySelector('.lreel')){ P().innerHTML=`<div class="lreel" style="--c0:${Math.min(96,Math.floor(innerWidth*.22/32)*32||64)}px">${['seven','seven','seven'].map(()=>`<div class="gc"><div class="strip">${ic('crown')}</div></div>`).join('')}</div>${table([...H.W.map(([k])=>[k==='seven'?'777':SYMN[k]+' 셋',k==='seven'?'즉사':num(H.V[k]*LAB.SCALE.high*K)]),['둘만 같음','한 번 더']])}`; }
    const G=[...P().querySelectorAll('.gc')]; G.forEach(g=>g.classList.remove('hot','lwt')); say('레버를 당겨'); await turnOf(e=>btn('SPIN',e),e=>e()); btn('도는 중'); SND.lever();
    const spin=async(i,s,ms)=>{ const st=G[i].firstChild,L=[s,...Array.from({length:12+i*5},()=>H.one()),st.dataset.s||'crown']; st.dataset.s=s; st.innerHTML=L.map(ic).join(''); await st.animate([{transform:`translateY(${-cellH()*(L.length-1)}px)`},{transform:`translateY(${cellH()*.12}px)`,offset:.92},{transform:'none'}],{duration:S.auto?ms*.55:ms,easing:'cubic-bezier(.2,.5,.4,1)'}).finished; SND.stop(i); buzz(15); };
    const r=H.roll(),R=run,two=r[0]===r[1]; await Promise.all([spin(0,r[0],700),spin(1,r[1],1050),(async()=>{ if(two) setTimeout(()=>{ if(R===run){ G[2].classList.add('lwt'); SND.charge(.9); say('두 개가 같아!'); } },1000); await spin(2,r[2],two?2200:1400); })()]); chk(R);
    let odd=H.odd(r); if(odd>=0){ G.forEach((g,i)=>g.classList.toggle('lwt',i===odd)); say(`${SYMN[r[(odd+1)%3]]} 둘! 한 번 더 당길 수 있어`); await turnOf(e=>{ btn('한 번 더!',e); G[odd].onclick=()=>e(); },e=>e()); G[odd].onclick=null; btn('도는 중'); SND.charge(1.2); r[odd]=H.one(); await spin(odd,r[odd],1600); chk(R); }
    G.forEach(g=>g.classList.remove('lwt')); let v=H.pay(r); if(!v){ await wait(250); return 0; } G.forEach(g=>g.classList.add('hot')); if(r[0]==='seven'){ say('777!!!'); SND.jackpot(); FX.fountain(70); await wait(1300); return Infinity; }
    SND.big(); FX.burst(...FX.center(P()),24,'#ffd23c',320); for(let n=1;n<4;n++){ say(`${num(dmgOf(v))} 당첨! 두 배로 불릴까? (${n}/3)`); const c=await turnOf(e=>{ btn('받기',()=>e(0)); sub('빨강 / 검정',()=>{ sub(); btn('검정',()=>e(2)); const g=$('go2'); g.hidden=false; g.textContent='빨강'; g.onclick=()=>e(1); say('다음 카드 색은?'); }); },e=>e(0)); sub(); if(!c) break; btn('공개'); SND.charge(.6); await wait(700); const red=Math.random()<.5; if((c===1)===red){ v*=2; SND.big(); FX.burst(...FX.center(P()),20,red?'#ff5a4a':'#c8d8ff',300); say(`${red?'빨강':'검정'}! 두 배가 됐어`); await wait(800); } else { say(`${red?'빨강':'검정'}이었어. 다 날아갔다`); G.forEach(g=>g.classList.remove('hot')); SND.miss(); await wait(900); return 0; } }
    return v;
  },
  // ── 2. 주사위 족보
  async dice(){
    const D=LAB.dice,PIP=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]],T=[['파이브 다이스',14],['포카드',4.6],['스트레이트',4],['풀하우스',3],['미니 스트레이트',1.7],['트리플',1.4],['투페어',.9],['원페어',.4]].map(([a,b])=>[a,num(dmgOf(b))]); let d=[1,2,3,4,5].map(()=>6),k=[0,0,0,0,0],live=false;
    const draw=(now,rl)=>{ P().innerHTML=`<div class="ldice">${d.map((x,i)=>`<button data-i="${i}" class="${k[i]?'lk':rl?'rl':''}${x===1?' one':''}" aria-label="주사위 ${x}${k[i]?' 고정':''}">${Array.from({length:9},(_,j)=>`<i class="${PIP[x].includes(j)?'p':''}"></i>`).join('')}</button>`).join('')}</div>${table(T,now)}`; };
    draw(); say('주사위를 굴려'); await turnOf(e=>btn('굴리기',e),e=>e());
    const roll=async()=>{ btn('구르는 중'); sub(); SND.lever(); for(let q=0;q<7;q++){ d=D.roll(d,k); draw(null,1); SND.tick(); await wait(70); } d=D.roll(d,k); draw(D.hand(d)[0]); SND.stop(1); buzz(20); };
    await roll(); for(let left=2;left>0;left--){ const h=D.hand(d); say(`${h[0]}. 남길 주사위를 눌러`); const c=await turnOf(e=>{ live=true; const up=()=>btn(k.every(x=>x)?'다 고정했어':`다시 굴리기 (${left})`,()=>e(1),k.every(x=>x)); up(); sub('공격',()=>e(0)); P().onclick=ev=>{ const b=ev.target.closest('[data-i]'); if(!b||!live) return; const i=+b.dataset.i; k[i]=k[i]?0:1; SND.tick(); buzz(8); draw(h[0]); up(); }; },e=>{ if(h[1]>=3) return e(0); k=D.keepOf(d).map(x=>x?1:0); draw(h[0]); setTimeout(()=>e(1),260); }); live=false; P().onclick=null; if(!c) break; await roll(); }
    const h=D.hand(d); k=[0,0,0,0,0]; draw(h[0]); sub(); say(`${h[0]}! ${num(dmgOf(h[1]))}`); if(h[1]>=3){ SND.big(); FX.burst(...FX.center(P()),22,'#ffd23c',300); } else SND.hit(h[1]>1?4:1); await wait(650); return h[1];
  },
  // ── 3. 직접 베기
  async slash(){
    const L=LAB.slash,g=L.roll(),c=fit(5,5,4,12,84,26),ic=c>=68?64:c>=52?48:32; P().innerHTML=`<div class="tb"><i style="width:100%"></i></div><div class="gr" style="grid-template-columns:repeat(5,${c}px);--c0:${ic}px">${g.map(()=>`<div class="gc" style="width:${c}px;height:${c}px"></div>`).join('')}<canvas></canvas></div>`; const G=P().querySelector('.gr'),C=[...G.querySelectorAll('.gc')],cv=G.querySelector('canvas'),x=cv.getContext('2d'),W=5*c+16; cv.width=cv.height=W/2|0; x.imageSmoothingEnabled=false;
    say('시작하면 바로 그어'); await turnOf(e=>{ btn('판 깔기',e); },e=>e()); SND.lever(); for(let r=0;r<5;r++){ for(let q=0;q<5;q++) C[r*5+q].innerHTML=sy(g[r*5+q]); SND.stop(r); await wait(70); }
    let sum=0,cuts=0,path=[]; const mid=i=>[(i%5)*(c+4)+c/2,(i/5|0)*(c+4)+c/2],line=(p,col,w)=>{ if(p.length<2) return; for(let n=1;n<p.length;n++){ const [a,b]=mid(p[n-1]),[e,f]=mid(p[n]),m=Math.max(Math.abs(e-a),Math.abs(f-b))/2; x.fillStyle=col; for(let t=0;t<=m;t++) x.fillRect(Math.round((a+(e-a)*t/m-w)/2),Math.round((b+(f-b)*t/m-w)/2),w,w); } },paint=()=>{ x.clearRect(0,0,W,W); line(path,'#1a0818',7); line(path,'#8cd4ff',5); line(path,'#ffffff',2); C.forEach((e,i)=>e.classList.toggle('hot',path.includes(i))); };
    const cut=p=>{ const v=L.pay(g,p); path=[]; paint(); if(!v) return SND.deny?.(); sum+=v; cuts++; path=p; paint(); path=[]; p.forEach((i,n)=>setTimeout(()=>{ g[i]=null; C[i].classList.add('gone'); FX.burst(...FX.center(C[i]),7,'#8cd4ff',230); },n*35)); C.forEach(e=>e.classList.remove('hot')); setTimeout(()=>!path.length&&x.clearRect(0,0,W,W),240); SND.slash(Math.min(2,p.length-3)); buzz(25); say(`${p.length}개 베기! 합계 ${num(dmgOf(sum))}, 남은 베기 ${L.cuts-cuts}`); };
    const R=run,bar=P().querySelector('.tb i'); say('같은 심볼을 이어서 그어! 세 번');
    await turnOf(end=>{ const T=8000,t0=performance.now(),tick=()=>{ if(R!==run||cuts>=L.cuts) return; const k=1-(performance.now()-t0)/T; if(S.auto){ bar.style.width='100%'; return; } bar.style.width=Math.max(0,k*100)+'%'; if(k<=0){ if(path.length>2) cut(path); G.onpointerdown=G.onpointermove=null; return end(); } requestAnimationFrame(tick); }; tick(); btn('그만 베기',()=>end());
      const at=e=>{ const b=G.getBoundingClientRect(),X=e.clientX-b.left,Y=e.clientY-b.top,a=X/(c+4)|0,d=Y/(c+4)|0; if(X<0||Y<0||a>4||d>4) return -1; const [m,n]=mid(d*5+a); return Math.hypot(X-m,Y-n)<c*.44?d*5+a:-1; };
      G.onpointerdown=e=>{ if(S.auto) return; SND.wake(); try{ G.setPointerCapture(e.pointerId); }catch(_){} const i=at(e); path=i>=0&&g[i]?[i]:[]; paint(); };
      G.onpointermove=e=>{ if(!path.length) return; const i=at(e); if(i<0||!g[i]) return; const n=path.indexOf(i); if(n===path.length-2&&n>=0){ path.pop(); return paint(); } if(n>=0||!L.near(path[path.length-1],i)||!L.same(g,[...path,i])) return; path.push(i); SND.hit(path.length); buzz(6); paint(); };
      G.onpointerup=G.onpointercancel=()=>{ const p=path; if(p.length>2) cut(p); else { path=[]; paint(); } if(cuts>=L.cuts){ G.onpointerdown=G.onpointermove=null; setTimeout(end,320); } }; },
      async end=>{ try{ while(cuts<L.cuts){ const p=L.best(g,4); if(!p.length) break; path=p; paint(); await wait(330); cut(p); await wait(420); } end(); }catch(e){ if(e!==STOP) throw e; } });
    chk(R); G.onpointerdown=G.onpointermove=G.onpointerup=null; await wait(150); return sum;
  },
  // ── 4. 카드 뒤집기
  async magic(){
    const M=LAB.magic,d=M.deal(),cw=Math.min(92,Math.floor((P().clientWidth-16-24)/4)),ch=Math.min(Math.floor(cw*1.3),Math.floor((P().clientHeight-16-16)/3)),pos=d.map((_,i)=>i),ic=cw>=74&&ch>=74?64:48; P().innerHTML=`<div class="cg" style="width:${cw*4+24}px;height:${ch*3+16}px;--cw:${cw}px;--ch:${ch}px;--c0:${ic}px">${d.map((s,i)=>`<button class="lcard" data-i="${i}" aria-label="카드"><span class="f">${sy(s)}</span><span class="b"></span></button>`).join('')}</div>`;
    const C=[...P().querySelectorAll('.lcard')],put=()=>C.forEach((e,i)=>{ e.style.left=pos[i]%4*(cw+8)+'px'; e.style.top=(pos[i]/4|0)*(ch+8)+'px'; }),flip=(i,up)=>{ const e=C[i]; e.classList.remove('fl'); void e.offsetWidth; e.classList.add('fl'); setTimeout(()=>e.classList.toggle('up',up),90); }; put();
    say('다섯 장을 보여 줄게. 잘 기억해'); await turnOf(e=>btn('카드 보기',e),e=>e()); btn('기억해!'); const seen=M.shuf(d.map((_,i)=>i)).slice(0,M.show); for(const i of seen){ flip(i,true); SND.tick(); await wait(90); } await wait(2000); seen.forEach(i=>flip(i,false)); SND.whoosh(); await wait(350);
    say('섞는다. 눈으로 따라가!'); for(let q=0;q<M.swaps;q++){ const a=seen[LAB.rnd(M.show)]; let b=a; while(b===a) b=LAB.rnd(12); [a,b].forEach(i=>C[i].style.zIndex=5); [pos[a],pos[b]]=[pos[b],pos[a]]; put(); SND.whoosh(); await wait(460); [a,b].forEach(i=>C[i].style.zIndex=''); }
    const got=[]; let name=''; const R=run; await turnOf(end=>{ say('다섯 장을 골라'); btn(`${M.take}장 남음`); const take=i=>{ if(got.length>=M.take||got.includes(i)) return; got.push(i); flip(i,true); C[i].classList.add('got'); SND.hit(got.length*2); buzz(12); const h=M.pay(got.map(j=>d[j])); name=h[0]; say(got.length>1?`${h[0]}, ${num(dmgOf(h[1]))}`:'좋아, 네 장 더'); btn(`${M.take-got.length}장 남음`); if(got.length>=M.take){ P().onclick=null; setTimeout(()=>R===run&&end(),420); } }; PLAY._take=take; P().onclick=e=>{ const b=e.target.closest('.lcard'); if(b&&!S.auto) take(+b.dataset.i); }; },
      async()=>{ try{ for(const i of M.shuf(d.map((_,i)=>i))){ if(got.length>=M.take) break; if(!got.includes(i)){ PLAY._take(i); await wait(220); } } }catch(e){ if(e!==STOP) throw e; } }); chk(R);
    const h=M.pay(got.map(j=>d[j])); d.forEach((_,i)=>{ if(!got.includes(i)){ C[i].classList.add('dim'); flip(i,true); } }); if(h[1]>=2) SND.big(); say(`${h[0]}! ${num(dmgOf(h[1]))}`); await wait(900); return h[1];
  },
  // ── 5. 7×7 별자리
  async stars(){
    const A=LAB.stars; let g=A.roll(); const c=fit(7,7,3,10,62),ic=c>=52?48:32; P().innerHTML=`<div class="gr" style="gap:3px;grid-template-columns:repeat(7,${c}px);--c0:${ic}px">${g.map((_,i)=>`<button class="gc" data-i="${i}" style="width:${c}px;height:${c}px" aria-label="칸"></button>`).join('')}</div>`; const C=[...P().querySelectorAll('.gc')];
    say('별을 뿌려 보자'); await turnOf(e=>btn('별 뿌리기',e),e=>e()); btn('떨어지는 중'); SND.lever(); const drop=(fall)=>Promise.all(C.map((e,i)=>{ e.innerHTML=sy(g[i]); e.classList.remove('hot','gone'); const n=fall?fall[i]:7; if(!n) return; return e.firstChild.animate([{transform:`translateY(${-n*(c+3)}px)`},{transform:'none'}],{duration:(S.auto?110:180)+n*28,easing:'steps(9)'}).finished; })); C.forEach(e=>e.style.overflow='visible'); const R=run; await drop(); chk(R); SND.stop(2);
    const i=await turnOf(e=>{ say('한 칸을 눌러 WILD로 바꿔'); btn('칸을 골라'); P().onclick=v=>{ const b=v.target.closest('[data-i]'); if(b&&!S.auto) e(+b.dataset.i); }; },e=>e(A.best(g,Array.from({length:5},()=>LAB.rnd(49))))); P().onclick=null; btn('연쇄 중'); g[i]='wild'; C[i].innerHTML=sy('wild'); C[i].classList.add('hot'); SND.bless?.(); FX.burst(...FX.center(C[i]),14,'#ffe468',260); await wait(380); C[i].classList.remove('hot');
    let sum=0,ch=1; for(;ch<20;ch++){ const W=A.groups(g); if(!W.length) break; sum+=A.pay(W,ch); const H=new Set(W.flatMap(q=>q.c)); H.forEach(j=>C[j].classList.add('hot')); say(`${ch>1?ch+'연쇄! ':''}${H.size}개, 합계 ${num(dmgOf(sum))}`); SND.hit(ch*2+1); buzz(10+ch*6); await wait(430); H.forEach(j=>{ C[j].classList.remove('hot'); C[j].classList.add('gone'); FX.burst(...FX.center(C[j]),4,'#ffe468',200); }); SND.stop(1); await wait(130); const n=A.drop(g,W); g=n.g; await drop(n.fall); chk(R); await wait(120); }
    if(ch===1) say('아무것도 안 붙었어'); await wait(250); return sum;
  },
  // ── 6. 릴 직접 멈추기
  async clock(){
    const Q=LAB.clock,k=Math.min(110,Math.floor((P().clientWidth-70)/3),Math.floor((P().clientHeight-60)/3)),ic=k>=100?96:k>=68?64:48; if(!P().querySelector('.lclock')) P().innerHTML=`<div class="lclock" style="--k:${k}px;--c0:${ic}px">${[0,1,2].map(()=>`<div class="gc">${Array(5).fill('<i class="sy"></i>').join('')}</div>`).join('')}</div>`; const G=[...P().querySelectorAll('.lclock .gc')],pos=S.pos||(S.pos=[LAB.rnd(12),LAB.rnd(12),LAB.rnd(12)]);
    const draw=r=>{ const f=Math.floor(pos[r]),q=pos[r]-f; [...G[r].children].forEach((e,n)=>{ const nm=Q.at(r,f,n-1),i=SPRITES.indexOf(nm); e.classList.toggle('s7',nm==='seven'); e.style.setProperty('--c',i%8); e.style.setProperty('--r',i>>3); e.style.top=Math.round((n-1-q)*k+(k-ic)/2)+'px'; e.classList.remove('hit'); }); }; [0,1,2].forEach(draw); G.forEach(e=>e.classList.remove('hot'));
    say('돌리고, 하나씩 세워'); await turnOf(e=>btn('돌리기',e),e=>e()); SND.lever(); const go=[1,1,1],R=run; let last=performance.now(); const tick=t=>{ if(R!==run||!go.some(x=>x)) return; const dt=Math.min(.05,Math.max(0,(t-last)/1000)); last=t; for(let r=0;r<3;r++) if(go[r]){ pos[r]=((pos[r]-Q.SPD[r]*dt)%12+12)%12; draw(r); } requestAnimationFrame(tick); }; requestAnimationFrame(tick);
    await wait(S.auto?250:500); for(let r=0;r<3;r++){ G.forEach((e,i)=>e.classList.toggle('on',i===r)); say(['첫째','둘째','셋째'][r]+' 릴을 세워'); await turnOf(e=>{ btn('멈춰!',e); const b=$('go'); b.onclick=null; b.onpointerdown=P().onpointerdown=ev=>{ ev.preventDefault(); if(!S.auto) e(); }; b.onkeydown=ev=>{ if(ev.key==='Enter'||ev.key===' ') e(); }; },e=>{ pos[r]=LAB.rnd(12); e(); }); $('go').onpointerdown=P().onpointerdown=$('go').onkeydown=null; go[r]=0; pos[r]=((Math.round(pos[r])%12)+12)%12; draw(r); SND.stop(r); buzz(20); if(r<2) await wait(140); }
    G.forEach(e=>e.classList.remove('on')); btn('확인'); const w=Q.wins(pos),v=Q.pay(pos); if(w.length){ for(const l of w){ l.forEach((row,r)=>G[r].children[row+1].animate([{transform:'none'},{transform:'scale(1.25)'},{transform:'none'}],{duration:260,iterations:3,easing:'steps(3)'})); FX.line(l.map((row,r)=>{ const b=G[r].getBoundingClientRect(); return [b.left+b.width/2,b.top+(row+.5)*k]; })); } SND.big(); say(`${w.map(l=>SYMN[Q.at(0,pos[0],l[0])]).join(', ')} ${w.length>1?w.length+'줄 ':''}당첨! ${num(dmgOf(v))}`); await wait(850); } else { say(`아깝다. ${num(dmgOf(v))}`); SND.hit(0); await wait(500); } return v;
  },
  // ── 7. 금고 털기
  async vault(){
    const V=LAB.vault,k=fit(4,5,5,12,78); let T=null,o={},n=0; P().innerHTML=`<div class="vt" style="--k:${k}px;--c0:${k>=52?48:32}px">${Array.from({length:V.n},(_,i)=>`<button data-i="${i}" aria-label="금고 ${i+1}"></button>`).join('')}</div>`; const C=[...P().querySelectorAll('button')],R=run; let boom=false; say('아무 금고나 열어. 첫 칸은 안전해');
    while(n<V.n-V.t){ const i=await turnOf(e=>{ btn(n?`챙겨서 공격 ${num(dmgOf(V.mul(n)))}`:'금고를 열어',n?()=>e(-1):null); P().onclick=v=>{ const b=v.target.closest('[data-i]'); if(b&&!S.auto&&o[b.dataset.i]===undefined) e(+b.dataset.i); }; },e=>e(!n?5:n>=6?-1:V.risk(o)[0][0])); P().onclick=null; if(i<0) break; if(!T) T=V.lay(i);
      if(T.has(i)){ boom=true; T.forEach(j=>{ C[j].className='bm'; C[j].innerHTML=sy('bomb'); }); btn('함정!'); say('함정을 밟았어!'); SND.boom(); buzz([80,30,120]); FX.burst(...FX.center(C[i]),30,'#ff5a4a',360); $('lab').classList.remove('quakeL'); void $('lab').offsetWidth; $('lab').classList.add('quakeL'); await wait(1100); break; }
      n++; const c=o[i]=V.num(T,i); C[i].className='op n'+c; C[i].textContent=c||'·'; SND.hit(n); buzz(8+n*3); FX.burst(...FX.center(C[i]),6,'#ffd23c',200); say(`${n}개 열었어. 지금 ${num(dmgOf(V.mul(n)))}, 하나 더 열면 ${num(dmgOf(V.mul(n+1)))}`); await wait(60); }
    chk(R); if(!boom&&T){ T.forEach(j=>{ C[j].innerHTML=sy('bomb'); C[j].style.opacity=.6; }); SND.coin(1); await wait(350); } return boom?0:V.mul(n);
  },
};
const SYMN={cherry:'체리',lemon:'레몬',grape:'포도',bell:'종',star:'별',diamond:'다이아',crown:'왕관',money:'돈',seven:'7',wild:'WILD'};
addEventListener('pointerdown',()=>{ SND.wake(); setTimeout(()=>MUSIC.sync(),60); },true); addEventListener('contextmenu',e=>e.preventDefault());
lobby();
