// 무기: 모습, 때릴 때 이펙트, 강화와 특수 슬롯 화면
// 무기 그림은 img/weapons.png 한 줄에 동작 다섯 개와 서 있는 모습. 줄 번호 = 무기 순서 x 4 + 모습 단계
const wTier=lv=>lv>=9?3:lv>=6?2:lv>=3?1:0,wRowOf=(id,lv)=>{ const i=WEAPONS.findIndex(w=>w.id===id); return i<0?-1:i*4+wTier(+lv||0); };
const wRow=(g=game)=>{ const w=g?.wp?.[g.hero]; return w?.w?wRowOf(w.w,w.lv):-1; };
const wIco=(id,lv=0,z=1)=>`<i class="wpi" style="--c:${WEAPONS.findIndex(w=>w.id===id)};--r:${wTier(lv)};--z:${z}"></i>`;
const WCOL={sakura:['#ffd8ec','#ff70ac','#b02860'],twin:['#e0fbff','#4cc8ec','#1c6890'],scythe:['#f4dcff','#a050e0','#3c1068'],odachi:['#fff0c8','#ff8c30','#8c1c0c'],dragon:['#fff4a0','#ff9c20','#c02808'],starrod:['#fffbd0','#ffd23c','#9c6cf0'],orb:['#e8fbff','#70c8ff','#5c60e0'],tome:['#e4fff8','#4ce0c8','#6c38c0'],moonmir:['#ffffff','#b8c8ff','#5868c8'],nova:['#ffffff','#ffa050','#d03c90'],trump:['#ffffff','#ff5c74','#2c2448'],bones:['#ffffff','#f0dcb0','#7c58dc'],piggy:['#fff4b0','#ffd23c','#ff80b0'],mallet:['#fff0d8','#ffc040','#d8485c'],roulette:['#fff8c0','#ffc83c','#d83048']};

// ── 때릴 때: 무기마다 다른 그림. x,y는 몬스터 가운데, k는 0에서 1
const WFX=(()=>{
  const cl=v=>Math.max(0,Math.min(1,v)),out=k=>1-(1-k)**3,rnd=i=>{ const v=Math.sin(i*127.1+3.7)*43758.5453; return v-Math.floor(v); },T=6.2832,ic=new Image(); let g,dot,P;
  const box=(x,y,w,h,c)=>{ g.fillStyle=c; g.fillRect(Math.round(x/P)*P,Math.round(y/P)*P,Math.max(P,Math.round(w/P)*P),Math.max(P,Math.round(h/P)*P)); };
  const px=(x,y,s,c)=>{ g.fillStyle=c; dot(x-s/2,y-s/2,Math.max(P,Math.round(s/P)*P)); };
  // 휘두른 자국: 앞은 두껍고 뒤는 가늘게 사라진다
  const arc=(x,y,r,a0,a1,th,c,k,sq=1)=>{ if(k<=0||k>=1) return; const hd=out(cl(k*2.4)),tl=cl((k-.3)/.7)**1.6,n=Math.ceil(Math.abs(a1-a0)*r/P); for(let i=Math.floor(n*tl);i<n*hd;i++){ const u=(i/n-tl)/Math.max(.05,hd-tl),a=a0+(a1-a0)*i/n,z=th*Math.sin(Math.min(1,u*1.05)*3)**.8*(1-tl*.6); for(let q=0;q<z;q+=P){ const v=q/z; if(v>.75&&(i+q/P)%2) continue; px(x+Math.cos(a)*(r-q),y+Math.sin(a)*(r-q)*sq,P*1.5,v<.2?c[1]:v<.55?'#fff':v<.8?c[0]:c[1]); } } };
  const seg=(x0,y0,x1,y1,w,c)=>{ const n=Math.max(1,Math.hypot(x1-x0,y1-y0)/P); for(let i=0;i<=n;i++){ const u=i/n,z=w*Math.sin(Math.min(.98,u*.9+.1)*3.14)**.7; if(z>.5) px(x0+(x1-x0)*u,y0+(y1-y0)*u,Math.max(P,z),c); } };
  const cut=(x,y,a,L,w,c,k)=>{ if(k<=0||k>=1) return; const h=out(cl(k*3)),f=1-cl((k-.35)/.65),X=Math.cos(a)*L,Y=Math.sin(a)*L; seg(x-X,y-Y,x-X+2*X*h,y-Y+2*Y*h,w*f+P,c[1]); seg(x-X*.9,y-Y*.9,x-X+1.9*X*h,y-Y+1.9*Y*h,w*f*.55,'#fff'); };
  const ring=(x,y,r,c,s=P,m=1)=>{ const n=Math.max(8,Math.floor(r*T/s/1.4)); for(let i=0;i<n;i+=m) px(x+Math.cos(i/n*T)*r,y+Math.sin(i/n*T)*r,s,c); };
  const disc=(x,y,r,c)=>{ for(let j=-r;j<=r;j+=P){ const w=Math.sqrt(Math.max(0,r*r-j*j)); box(x-w,y+j,w*2,P,c); } };
  const ray=(x,y,a,r0,r1,w,c)=>seg(x+Math.cos(a)*r0,y+Math.sin(a)*r0,x+Math.cos(a)*r1,y+Math.sin(a)*r1,w,c);
  const bits=(x,y,n,c,k,sp,gr=0,s=3)=>{ for(let i=0;i<n;i++){ const a=rnd(i+9)*T,v=sp*(.4+rnd(i+30)*.8),e=out(k); if(k>.55+rnd(i)*.45) continue; px(x+Math.cos(a)*v*e,y+Math.sin(a)*v*e+gr*k*k,P*(k<.4?s:s-1),c[i%c.length]); } };
  const star=(x,y,r,c,rt=0)=>{ for(let i=0;i<5;i++){ const a=i*T/5-T/4+rt,b=a+T*2/5; seg(x+Math.cos(a)*r,y+Math.sin(a)*r,x+Math.cos(b)*r,y+Math.sin(b)*r,P*2,c); } };
  const art=(id,t,x,y,s,a=0)=>{ if(!ic.width) return; const i=WEAPONS.findIndex(w=>w.id===id); g.save(); g.translate(Math.round(x),Math.round(y)); g.rotate(a); g.drawImage(ic,i*48,t*48,48,48,-s/2,-s/2,s,s); g.restore(); };
  const card=(x,y,a,c,s=1)=>{ g.save(); g.translate(Math.round(x),Math.round(y)); g.rotate(a); g.fillStyle='#1a0818'; g.fillRect(-9*s,-13*s,18*s,26*s); g.fillStyle='#fff'; g.fillRect(-7*s,-11*s,14*s,22*s); g.fillStyle=c; g.fillRect(-3*s,-4*s,6*s,8*s); g.restore(); };
  const die=(x,y,a,s,c,n)=>{ g.save(); g.translate(Math.round(x),Math.round(y)); g.rotate(a); g.fillStyle='#1a0818'; g.fillRect(-s-2,-s-2,s*2+4,s*2+4); g.fillStyle='#fff'; g.fillRect(-s,-s,s*2,s*2); g.fillStyle=n===1?'#e03048':c; for(const [i,j] of [[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,-1],[-1,1],[1,1]],[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]][n-1]) g.fillRect(i*s*.55-2,j*s*.55-2,4,4); g.restore(); };
  const F={
    sakura(x,y,k,t,c){ arc(x,y+8,54+t*6,-2.7,.7,12+t*3,c,k); for(let i=0;i<7+t*4;i++){ const u=rnd(i),q=k*1.1-u*.2; if(q<0||q>1) continue; px(x-50+rnd(i+5)*100+Math.sin(k*9+i)*8,y-46+q*88,P*(i%3?2:3),i%2?c[1]:c[0]); } },
    twin(x,y,k,t,c){ cut(x,y,.8,52+t*6,9+t*2,c,k*1.25); cut(x,y,2.35,52+t*6,9+t*2,c,(k-.2)*1.25); if(t>1) cut(x,y,0,60,6,c,(k-.32)*1.4); bits(x,y,6+t*3,c,cl(k*1.2-.2),70); },
    scythe(x,y,k,t,c){ arc(x,y-4,66+t*7,-3.5,1.1,18+t*4,c,k*1.05,.8); if(k>.3) cut(x,y,-.5,44,5,c,(k-.3)*1.4); for(let i=0;i<4+t*2;i++){ const q=cl(k*1.4-rnd(i)*.4); px(x-34+rnd(i+3)*68,y+30-q*74,P*2,q<.9?c[2]:c[1]); } },
    odachi(x,y,k,t,c){ const h=out(cl(k*4)),f=1-cl((k-.35)/.65); seg(x,y-86,x,y-86+124*h,(16+t*5)*f+P,c[1]); seg(x,y-80,x,y-86+118*h,(8+t*3)*f,'#fff'); if(k>.22){ const q=out((k-.22)/.78); for(let i=0;i<9+t*2;i++){ const a=-T/2*(i+.5)/(9+t*2); ray(x,y+36,a,18*q+8,(34+rnd(i)*34+t*8)*q+10,(1-q)*9+P,i%2?c[1]:c[0]); } } },
    dragon(x,y,k,t,c){ for(let i=-1;i<=1;i++) arc(x+i*21-8,y+i*5,60+t*5,-2.2,.35,9+t*2,c,(k-(i+1)*.07)*1.2); for(let i=0;i<9+t*5;i++){ const q=cl(k*1.3-rnd(i+2)*.3); if(q>=1) continue; px(x-42+rnd(i)*84+Math.sin(i+k*8)*6,y+34-q*92,P*(q<.4?4:q<.7?3:1.5),q<.35?'#fff':i%3?c[1]:c[2]); } },
    starrod(x,y,k,t,c){ const q=cl(k*3.2); if(q<1){ const X=x-90*(1-q),Y=y-100*(1-q); star(X,Y,12,c[1],k*9); for(let i=1;i<6;i++) px(X-i*9,Y-i*10,P*(3-i*.4),i%2?c[0]:c[1]); } else{ const u=(k-.31)/.69; star(x,y,(26+t*7)*out(u)+10,u>.6?c[2]:c[1],u*1.4); star(x,y,(15+t*4)*out(u)+6,'#fff',-u); for(let i=0;i<5+t*2;i++){ const a=i/(5+t*2)*T-.5,r=66*out(u); if(u<.85) star(x+Math.cos(a)*r,y+Math.sin(a)*r,5+t,c[i%3]); } } },
    orb(x,y,k,t,c){ for(let i=0;i<3+t;i++){ const q=(k-i*.12)/.6; if(q<=0||q>=1) continue; const X=x+(rnd(i+1)-.5)*56,Y=y+(rnd(i+7)-.5)*50,r=(16+t*4+rnd(i)*10)*out(q); if(q<.55){ ring(X,Y,r,c[1],P*2); px(X-r*.4,Y-r*.4,P*3,'#fff'); } else{ const u=(q-.55)/.45; for(let j=0;j<8;j++) ray(X,Y,j/8*T,r*(1+u*.3),r*(1.25+u*.5),(1-u)*5+P,j%2?c[0]:c[1]); } } },
    tome(x,y,k,t,c){ const r=k<.55?72-34*out(k/.55):38+60*out((k-.55)/.45),n=6+t,f=k>.8&&(k*30|0)%2; if(f) return; ring(x,y,r,c[1],P*2,2); ring(x,y,r*.72,c[0],P,2); for(let i=0;i<n;i++){ const a=i/n*T+k*3,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r; box(X-6,Y-6,12,12,c[2]); box(X-3,Y-3,3,6,'#fff'); box(X+1,Y-3,3,3,c[0]); } if(k>.5&&k<.72){ disc(x,y,30*(1-(k-.5)/.22)+8,'#fff'); } },
    moonmir(x,y,k,t,c){ const d=46*(1-out(cl(k*2.2)))+4; arc(x-d,y,46+t*6,-T*.31,-T*.69,16+t*4,c,k*.95+.02); arc(x+d,y,46+t*6,-T*.19,T*.19,16+t*4,c,k*.95+.02); if(k>.4){ const u=(k-.4)/.6; for(let i=0;i<8+t*2;i++){ const s=i%2?1:-1; px(x+s*(10+rnd(i)*54*u),y-34+rnd(i+4)*68,P*(u<.5?3:2),i%3?c[1]:'#fff'); } } },
    nova(x,y,k,t,c){ if(k<.32){ const q=k/.32; ring(x,y,58*(1-q)+6,c[1],P*2); disc(x,y,4+q*11,'#fff'); for(let i=0;i<10;i++){ const a=rnd(i)*T; ray(x,y,a,60*(1-q)+8,72*(1-q)+14,4,c[i%3]); } } else{ const u=(k-.32)/.68,n=12+t*2; for(let i=0;i<n;i++) ray(x,y,i/n*T+.1,12+50*u,(i%2?52:84+t*12)*out(u)+12,(1-u)*(i%2?7:12)+P,i%3?c[1]:c[0]); if(u<.5) disc(x,y,(1-u*2)*(26+t*4),'#fff'); ring(x,y,20+(84+t*10)*out(u),c[2],P*(u<.5?3:2)); } },
    trump(x,y,k,t,c){ const n=3+t; for(let i=0;i<n;i++){ const q=cl((k-i*.09)*3.4); if(q<=0) continue; const ex=x-30+60*i/(n-1),ey=y-18+Math.abs(i-(n-1)/2)*9,a=-.5+i/(n-1); if(q<1) card(x-120+(ex-x+120)*q,y-40+(ey-y+40)*q,a+(1-q)*7,i%2?c[1]:c[2]); else if(k<.86||(k*40|0)%2){ card(ex,ey,a,i%2?c[1]:c[2]); const u=(k-i*.09-.3)*3; if(u>0&&u<1) for(let j=0;j<4;j++) ray(ex,ey,j/4*T+.7,12,14+18*u,(1-u)*6,c[0]); } } },
    bones(x,y,k,t,c){ for(let i=0;i<2+(t>1);i++){ const q=cl(k*1.6-i*.1),bn=Math.abs(Math.sin(q*T*.75))*(1-q)*56,X=x-70*(1-q)+(i-.5)*30,Y=y+18-bn-(i===2?32:0); die(X,Y,q<1?q*9+i:i*.3-.2,11+t*1.4,c[2],q<1?1+((k*26+i*3)|0)%6:[6,5,4][i]); } if(k>.62){ const u=(k-.62)/.38; for(let i=0;i<8+t*2;i++) ray(x,y,i/(8+t*2)*T,34+u*10,44+u*28,(1-u)*7,i%2?c[1]:'#fff'); } },
    piggy(x,y,k,t,c){ for(let i=0;i<9+t*4;i++){ const a=-T/4+(rnd(i)-.5)*2.4,v=90+rnd(i+5)*80,X=x+Math.cos(a)*v*k,Y=y+20+Math.sin(a)*v*k+170*k*k,w=[1,.7,.25,.7][((k*18+i)|0)%4]; if(k>.9) continue; box(X-7*w,Y-7,14*w,14,'#8a5a14'); box(X-5*w,Y-5,10*w,10,i%4?c[1]:c[0]); } if(k<.4){ const q=k/.4; art('piggy',t,x,y-54+50*out(q),62+t*6,q*.5); } else ring(x,y,20+60*out((k-.4)/.6),c[2],P*2,2); },
    mallet(x,y,k,t,c){ const q=cl(k*3.4); if(k<.62) art('mallet',t,x-44+20*q,y-46+22*q,92+t*8,-1.5+1.5*q*q); if(q>=1){ const u=cl((k-.3)/.7),n=8; for(let i=0;i<n;i++) ray(x,y+6,i/n*T+.2,14+30*u,(i%2?36:62+t*9)*out(u)+12,(1-u)*(i%2?8:14)+P,i%2?c[0]:c[1]); if(u<.35) disc(x,y+6,22*(1-u*2),'#fff'); for(let i=0;i<5+t;i++){ const a=T/2*(i+.5)/(5+t); seg(x,y+34,x+Math.cos(a)*70*out(u),y+34+Math.sin(a)*12,P*2,'#2c1420'); } } },
    roulette(x,y,k,t,c){ const r=(36+t*5)*out(cl(k*4)),rt=out(k)*11,f=k>.86&&(k*40|0)%2; if(f) return; disc(x,y,r+5,'#8a5a14'); disc(x,y,r+3,c[1]); for(let i=0;i<12;i++) for(let q=.4;q<1;q+=.12){ const a=(i+.5)/12*T+rt; px(x+Math.cos(a)*r*q,y+Math.sin(a)*r*q,r*q*.42,i===3?'#3cbe6e':i%2?'#241c38':c[2]); } disc(x,y,r*.3,c[1]); disc(x,y,r*.14,'#fff'); const b=-rt*1.7; px(x+Math.cos(b)*r*.86,y+Math.sin(b)*r*.86,P*4,'#fff'); if(k>.6){ const u=(k-.6)/.4; for(let i=0;i<10+t*2;i++) ray(x,y,i/(10+t*2)*T,r+8,r+10+40*u,(1-u)*7,i%2?c[1]:c[0]); } }
  };
  const LIFE={nova:.62,mallet:.6,bones:.7,roulette:.72,tome:.62,trump:.62,piggy:.66};
  return {draw(G,D,PP,o,k){ g=G; dot=D; P=PP; F[o.id]?.(o.x,o.y,k,o.tr,WCOL[o.id]); },life:id=>LIFE[id]||.5,load(){ if(!ic.src) ic.src='img/wicon.png?v=93'; }};
})();
WFX.load();

// ── 화면
const WEAPON=(()=>{
  const el=()=>document.getElementById('weap'); let sel=null,busy=false,who=null;
  const chip=(x,cls='')=>x?`<b class="wo ${cls}" style="--gc:${WG[x.g][1]}"><small>${WG[x.g][0]}</small>${WOP(x.k).d(WOP(x.k).v[x.g])}</b>`:'';
  // 무기만의 그래프: 심볼을 다 연 5×5 빈 판에서 강화 없이 돌린다. 가로축은 무기 없을 때의 가운데 값의 몇 배인지이고, 어느 무기나 자가 같다
  const NB=30,LO=.03,HI=100,CV={},was={}; let bars=null;
  function shape(h,id){
    const k=h+(id||''); if(CV[k]) return CV[k]; const g=new SlotGame(); g.applyState({hero:h,dv:2,floor:8,runSpins:3,season:SEASON,gridSize:5,unlockedGridSizes:[3,5],unlockedSymIds:ALL_SYMBOLS.map(s=>s.id),wp:{[h]:{own:id?{[id]:1}:{},w:id,lv:0,f:0,s:[null,null,null]}}}); g.balance=1e9; g.bet=100;
    const old=Math.random; let a=20261230,tg=1e300; Math.random=()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; Object.defineProperty(g,'target',{get:()=>tg}); Object.defineProperty(g,'boss',{value:null}); g.save=()=>{};
    const go=n=>{ const o=[]; for(let i=0;i<n;i++){ g.balance=1e12; g.bet=100; g.freeSpin=false; g.freeLeft=0; g.charge=0; g.skillOn=false; g.phx=1; g.hex=[]; g.floorWin=0; g.floorSpins=i%12; g.spin(); o.push(g.resolve().total); } return o; }; let all; try{ tg=(id?shape(h,null).m:go(300).sort((p,q)=>p-q)[170])*9; g.js={}; g.winStreak=g.loseStreak=0; all=go(1600); }finally{ Math.random=old; }
    const L=all.filter(x=>x>0).sort((a,b)=>a-b),m=id?shape(h,null).m:L[L.length>>1],b=Array(NB).fill(0); for(const v of L) b[Math.max(0,Math.min(NB-1,Math.floor(Math.log(v/m/LO)/Math.log(HI/LO)*NB)))]+=1/L.length; const s=b.map((_,i)=>[.25,.5,.25].reduce((a,q,j)=>a+q*(b[i+j-1]||0),0)); return CV[k]={m,b:s,av:L.reduce((a,x)=>a+x,0)/1600};
  }
  function compare(id){
    const A=shape(who,null),B=shape(who,id),top=.17,H=v=>Math.min(100,v/top*100).toFixed(1),at=x=>Math.log(x/LO)/Math.log(HI/LO)*100; bars=B.b.map(H);
    return `<div class="wgr"><div class="wb">${B.b.map((v,i)=>`<i style="height:${was.b?.[i]??H(A.b[i])}%"></i>`).join('')}${A.b.map((v,i)=>v>.001?`<u style="left:${i/NB*100}%;width:${100/NB}%;bottom:${H(v)}%"></u>`:'').join('')}<s style="left:${at(1)}%"></s></div><div class="wx">${[.1,1,10].map(x=>`<span style="left:${at(x)}%">×${x}</span>`).join('')}</div><p><i></i>이 무기 <u></u>무기 없을 때 <b>평균 ×${(B.av/A.av).toFixed(1)}</b></p></div>`;
  }
  const grow=()=>{ if(!bars) return; const L=el()?.querySelectorAll('.wb i'),b=bars; was.b=b; bars=null; if(L) requestAnimationFrame(()=>requestAnimationFrame(()=>L.forEach((x,i)=>x.style.height=b[i]+'%'))); };
  const W=()=>game.wp[who]||null;
  function open(id){
    who=WOF(id)?.h||game.hero; if(game.spinning) return toast('릴이 멈춘 다음에 열 수 있어'); if(!game.hero) return; stopAuto(); if(!el()){ const e=document.createElement('div'); e.id='weap'; document.body.appendChild(e); SND.open(); } draw(id);
  }
  function close(){ el()?.remove(); persist(true); refreshAll(); if($('tab-upg').classList.contains('active')) buildUpgradeTab(); }
  function draw(id){
    const h=HEROES.find(x=>x.id===who),w=W(),mine=who===game.hero,can=!mine||game.canDeck,L=WEAPONS.filter(x=>x.h===h.id); sel=id||sel; if(!L.some(x=>x.id===sel)) sel=w?.w||L[0].id; const x=WOF(sel),own=!!w?.own[sel],on=w?.w===sel,lv=w?.lv||0,e=el(),top=e.querySelector('.rbody')?.scrollTop||0,max=!WUP[lv];
    e.innerHTML=`<div class="sheet runs"><h2>무기</h2><div class="qtabs wht">${HEROES.map(q=>`<button data-h="${q.id}" aria-pressed="${q.id===who}">${q.name} <small>${Object.keys(game.wp[q.id]?.own||{}).length}/5</small></button>`).join('')}</div><div class="rbody"><div class="wst${own?'':' no'}" style="--gc:${WCOL[x.id][1]}"><i class="pose w" style="--g:${LOOKS.findIndex(l=>l.id===(mine?game.look:who))};--k:${h.id==='mint'?0:1};--w:${wRowOf(sel,own?lv:0)}"></i><div><b>${x.name}</b><small>${own?lv?`${lv}강`:'':'아직 없음'}</small></div></div>
      <div class="wls">${L.map(q=>`<button data-w="${q.id}" class="${w?.own[q.id]?'':'no'}${w?.w===q.id?' eq':''}" aria-pressed="${q.id===sel}" aria-label="${q.name}${w?.own[q.id]?'':', 아직 없음'}" style="--gc:${WCOL[q.id][1]}">${wIco(q.id,lv)}</button>`).join('')}</div>
      <p class="wd"><b>${x.d()}</b><br>${x.gr}</p>${compare(sel)}${own?'':`<p class="own">몬스터를 잡으면 아주 드물게 나와. 보스가 훨씬 잘 줘. 절반은 지금 하는 캐릭터 것, 절반은 다른 캐릭터 것이야.</p>`}
      <button class="big-btn weq" ${own&&can?'':'disabled'}>${!own?'아직 없는 무기야':!can?'층을 깨고 전리품을 고를 때 바꿀 수 있어':on?'빼기':'들기'}</button>
      ${w?`<div class="sect">강화 <small>${h.name}의 모든 무기가 같이 써</small></div><div class="wup"><div class="pips">${WUP.map((_,i)=>`<i class="${i<lv?'on':''}${WSLOT.includes(i+1)?' s':''}"></i>`).join('')}</div><p>${lv}강, 당첨금 <b>×${(WPOW**lv).toFixed(2)}</b>${max?'':` <span class="nx">다음 ×${(WPOW**(lv+1)).toFixed(2)}</span>`}</p><button class="big-btn gu" ${max||game.shards<game.wCost(who)?'disabled':''}>${max?'끝까지 강화했어':`${lv+1}강 도전 ${ico('shard')}${game.wCost(who)} <small>성공 ${Math.round(game.wRate(who)*100)}%</small>`}</button>${max?'':`<p class="own">실패해도 부서지지 않고, 다음 확률이 10%씩 올라가.</p>`}</div>
      <div class="sect">특수 슬롯 <small>${ico('shard')}${game.shards}</small></div>${WSLOT.map((q,i)=>{ const s=w.s[i],c=w.c?.i===i?w.c:null; return `<div class="wsl${s?'':' lock'}" data-i="${i}">${!s?`<span>${q}강에 열려</span>`:c?`<div class="wvs"><button data-k="0"><small>원래 것</small>${chip(s)}</button><button data-k="1"><small>새로 나온 것</small>${chip(c,'nw')}</button></div>`:`<div class="wrl">${chip(s)}</div><button class="cb" ${game.shards<CUBE||w.c?'disabled':''}><span>큐브</span><span>${ico('shard')}${CUBE}</span></button>`}</div>`; }).join('')}<p class="own">큐브를 돌리면 옵션이 새로 나와. 결과를 보고 고를 수 있고, 돌릴수록 등급이 올라가. ${WG.map(g=>`<i style="color:${g[1]}">${g[0]}</i>`).join(' ')}</p>`:''}</div><button class="big-btn x">닫기</button></div>`;
    e.querySelector('.rbody').scrollTop=top; grow();
    e.onclick=async ev=>{ const b=ev.target.closest('button'); if(!b||busy||b.disabled) return; const d=b.dataset;
      if(b.classList.contains('x')) return close(); if(d.h){ SND.tap(); who=d.h; sel=null; e.querySelector('.rbody').scrollTop=0; return draw(); } if(d.w){ SND.tap(); return draw(d.w); }
      if(b.classList.contains('weq')){ if(game.setWeapon(sel)){ on?SND.swap():SND.relic(); persist(); checkQuests(); draw(); if(!on){ const p=e.querySelector('.wst'); const [X,Y]=FX.center(p); FX.wep(X+60,Y,sel,wTier(lv)); } } return; }
      if(b.classList.contains('gu')) return up(b); if(b.classList.contains('cb')) return cube(+b.closest('.wsl').dataset.i); if(d.k!==undefined){ d.k==='1'?SND.relic():SND.tap(); game.wKeep(d.k==='1',who); persist(); checkQuests(); draw(); } };
  }
  async function up(b){
    busy=true; b.disabled=true; const st=el().querySelector('.wst'); SND.riser(.7); if(!FX.calm){ st.classList.add('chg'); await delay(760); st.classList.remove('chg'); } const was=W().lv,r=game.wUp(who); busy=false; if(!r) return draw(); persist();
    const [x,y]=FX.center(st); if(r.ok){ const t=wTier(r.lv)>wTier(was); t?SND.evolved(3):SND.unlock(); buzz(t?[60,30,160]:40); FX.ring(x,y,t?300:180,'#ffe07a'); FX.burst(x,y,t?46:22,'#ffe07a',420); if(t) FX.light(x,y,360); toast(t?`${r.lv}강! 무기 모습이 바뀌고 특수 슬롯이 열렸어`:`${r.lv}강 성공!`); } else{ SND.deny(); buzz([30,40,30]); st.classList.add('bad'); toast('실패. 다음엔 확률이 10% 더 높아'); setTimeout(()=>st.classList.remove('bad'),500); } checkQuests(); draw();
  }
  // 슬롯머신처럼 옵션이 돌다가 멈춘다
  async function cube(i){
    const was=W().s[i].g,c=game.wCube(i,who); if(!c) return SND.deny(); busy=true; persist(); game.tally('cube'); const r=el().querySelector(`.wsl[data-i="${i}"] .wrl`),pool=()=>{ const g=Math.min(3,Math.floor(Math.random()*(c.g+1.3))),L=WOPT.filter(o=>(o.lo||0)<=g); return {k:L[Math.floor(Math.random()*L.length)].k,g}; };
    if(!FX.calm){ const n=14; r.innerHTML=`<div class="reel">${Array.from({length:n},()=>chip(pool())).join('')}${chip(c)}</div>`; const q=r.firstChild,h=r.clientHeight; q.style.setProperty('--h',h+'px'); const an=q.animate([{transform:'translateY(0)'},{transform:`translateY(${-h*n}px)`}],{duration:1150,easing:'cubic-bezier(.12,.6,.2,1)',fill:'forwards'}); for(let j=0;j<9;j++) setTimeout(()=>SND.wheel?.(j/9),j*j*11); await an.finished.catch(()=>{}); }
    const [x,y]=FX.center(r); if(c.g>was){ SND.evolved(c.g+1); FX.ring(x,y,260,WG[c.g][1]); FX.burst(x,y,40,WG[c.g][1],420); buzz([60,30,120]); toast(`${WG[c.g][0]} 등급으로 올랐어!`); } else{ SND.hit(5); buzz(15); } await delay(FX.calm?0:260); busy=false; draw();
  }
  // 정보 탭 요약
  function panel(){
    const w=game.wd,x=w?.w&&WOF(w.w),d=document.createElement('button'); d.type='button'; d.className='wpn'; d.innerHTML=x?`${wIco(x.id,w.lv)}<span><b style="color:${WCOL[x.id][1]}">${x.name}</b> ${w.lv?w.lv+'강':''}<small>${x.d()}</small>${w.s.filter(Boolean).map(s=>`<small style="color:${WG[s.g][1]}">${WOP(s.k).d(WOP(s.k).v[s.g])}</small>`).join('')}</span><em>열기</em>`:`<span><b>${w?'무기를 들지 않았어':'아직 무기가 없어'}</b><small>${w?'눌러서 골라 봐':game.runsDone>=WDROP.runs?'다음에 잡는 몬스터가 꼭 줘':`보스가 잘 줘. 늦어도 ${WDROP.runs+1}번째 판 첫 몬스터가 꼭 줘`}</small></span><em>열기</em>`; d.onclick=()=>open(); return d;
  }
  // 새 무기를 얻었을 때
  const got=r=>{ if(!r) return; if(r.dup) return toast(`${r.x.name}, 이미 있어서 별조각 +${r.back}`); SND.evolved(4); buzz([60,30,60,30,160]); const e=document.createElement('div'); e.className='wgot'; e.style.setProperty('--gc',WCOL[r.x.id][1]); const o=r.x.h!==game.hero&&HEROES.find(h=>h.id===r.x.h); e.innerHTML=`<small>무기 획득!</small>${wIco(r.x.id,game.wp[r.x.h]?.lv||0,2)}<b>${r.x.name}</b><p>${r.x.d()}</p>${o?`<p class="wo2">${o.name}의 무기야. ${o.name}로 하면 들 수 있어</p>`:''}`; document.body.appendChild(e); FX.light(innerWidth/2,innerHeight*.42,340,WCOL[r.x.id][1]); FX.burst(innerWidth/2,innerHeight*.42,40,WCOL[r.x.id][1],460); const off=()=>e.remove(); e.onclick=off; setTimeout(off,3200); checkQuests(); };
  return {open,panel,got};
})();
