// 큰 당첨 스킬 연출: 캐릭터가 지금 층의 몬스터를 때린다.
// 예비 동작 → 기 모으기 → 타격(임팩트 프레임, 히트스톱, 플래시, 넉백, 흔들림, 데미지 숫자) → 여운 → reveal에 화면이 열린다.
// 모든 장면은 시간 t의 함수라서 아무 때나 그려볼 수 있다. stops는 시간이 멈추는 구간(히트스톱).
const SKILL=(()=>{
  const P=2,TAU=6.2832,img=s=>{ const i=new Image(); i.src=s; return i; },cast=img('img/poses.png'),mob=img('img/mons.png'),bgi=img('img/stage.png'),wal=img('img/wall.png'),MN=SPRITES.filter(n=>/^[mb]_/.test(n));
  const HI=Object.fromEntries(LOOKS.map((l,i)=>[l.id,i])),PAL={sword:['#a8e0ff','#3c8cff','#14306c'],oni:['#ff8a70','#e01e3c','#4a0818'],dance:['#dcb8ff','#48d4e0','#3c1c78'],chrono:['#fff0c0','#40d4c8','#6a3a18'],curse:['#ff8ce0','#40e088','#3c0c4c'],star:['#fff2a0','#6cc4ff','#28508c'],high:['#ffe88a','#ff9a28','#6a1024'],magic:['#cfe0ff','#4c84ff','#14204c'],thief:['#dcb4ff','#9040e0','#24103c']}; let LOOK=null; const pal=c=>PAL[LOOK]||c;
  let cv=null,out0,g,world,w,h,cx,cy,gy,hx,mx,my,pats={},MON='b_tax',TOTAL=0;
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),seg=(t,a,b)=>cl((t-a)/(b-a)),out=k=>1-(1-k)**3,inn=k=>k*k*k,R=Math.round,mix=(a,b,k)=>a+(b-a)*k;
  const rnd=s=>{ const x=Math.sin(s*127.1+3.7)*43758.5453; return x-Math.floor(x); };
  const px=(x,y,c,s=1,s2=s)=>{ g.fillStyle=c; g.fillRect(R(x),R(y),s,s2); };
  const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  function veil(k,c,G=g){ const l=R(cl(k)*16); if(!l) return; G.fillStyle=c; if(l<16){ const id=l+c; if(!pats[id]){ const q=document.createElement('canvas'); q.width=q.height=4; const d=q.getContext('2d'); d.fillStyle=c; BAY.forEach((b,i)=>b<l&&d.fillRect(i%4,i>>2,1,1)); pats[id]=q; } G.fillStyle=G.createPattern(pats[id],'repeat'); } G.fillRect(0,0,w,h); }
  function line(x0,y0,x1,y1,c,th=1,a=0,b=1){ const n=Math.max(1,Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0),steep=Math.abs(y1-y0)>Math.abs(x1-x0); g.fillStyle=c;
    for(let i=n*a|0;i<=n*b;i++){ const s=i/n,q=typeof th==='function'?th(s):th; if(q<.5) continue; const z=Math.max(1,R(q)),x=x0+(x1-x0)*s,y=y0+(y1-y0)*s; steep?g.fillRect(R(x-z/2),R(y),z,1):g.fillRect(R(x),R(y-z/2),1,z); } }
  function ring(x,y,r,c,a=0,b=1,sq=1,s=1){ if(r<1) return; const n=Math.max(8,r*6.4|0); g.fillStyle=c; for(let i=n*a|0;i<n*b;i++){ const q=Math.max(s,2); g.fillRect(R(x+Math.cos(i/n*TAU-1.57)*r),R(y+Math.sin(i/n*TAU-1.57)*r*sq),q,q); } }
  function wave(x,y,r,k,c,sq=1){ // 충격파: 크기가 제각각인 덩어리가 흩어지며 줄어든다
    const n=Math.max(10,r*.62|0); for(let i=0;i<n;i++){ const a=i/n*TAU+rnd(i)*.12,z=R((2+rnd(i+3)*4)*(1-k)+.6),d=r+rnd(i+6)*9*k; g.fillStyle=k<.22?'#fff':i%4?c:'#fff2c0'; g.fillRect(R(x+Math.cos(a)*d-z/2),R(y+Math.sin(a)*d*sq-z/2),z,Math.max(1,R(z*(sq<1?.6:1)))); } }
  const puff=(x,y,r,cs)=>{ disc(x,y,r+1,'#1a0818'); disc(x,y,r,cs[1]); disc(x-r*.18,y-r*.2,r*.76,cs[0]); if(r>3) disc(x-r*.32,y-r*.36,r*.34,'#fff'); }; // 외곽선, 그늘, 빛이 있는 연기 덩어리
  function disc(x,y,r,c,sq=1){ g.fillStyle=c; for(let i=-R(r*sq);i<=r*sq;i++){ const q=Math.sqrt(Math.max(0,r*r-(i/sq)**2)); if(q>.4) g.fillRect(R(x-q),R(y+i),R(q*2),1); } }
  function star(x,y,r,c){ r=R(r); for(let i=-r;i<=r;i++){ const q=Math.max(0,R((1-Math.abs(i)/r)**2*r*.5)); px(x-q,y+i,c,q*2+1,1); px(x+i,y-q,c,1,q*2+1); } }

  // ── 인물과 몬스터
  const sils={};
  function sil(key,src,sx,sy,sw,sh,c){ const id=key+c; if(!sils[id]){ const q=document.createElement('canvas'); q.width=sw; q.height=sh; const d=q.getContext('2d'); d.drawImage(src,sx,sy,sw,sh,0,0,sw,sh); d.globalCompositeOperation='source-in'; d.fillStyle=c; d.fillRect(0,0,sw,sh); sils[id]=q; } return sils[id]; }
  function hero(id,k,x,y,o={}){ // x,y: 발밑
    if(!cast.complete||!cast.width) return; const i=HI[LOOK||id],s=o.s||1; g.save(); g.translate(R(x),R(y)); g.scale((o.flip?-1:1)*s*(o.sx||1),s*(o.sy||1)); if(o.a) g.globalAlpha=o.a;
    if(o.c) g.drawImage(sil('h'+i+k,cast,k*112,i*96,112,96,o.c),-56,-93); else { g.drawImage(cast,k*112,i*96,112,96,-56,-93,112,96); if(o.lit){ g.globalAlpha=o.lit; g.drawImage(sil('h'+i+k,cast,k*112,i*96,112,96,o.lc),-56,-93); } } g.restore(); }
  function mon(x,y,o={}){ // 가운데 기준, 64x64
    if(!mob.complete||!mob.width) return; const n=Math.max(0,MN.indexOf(MON)),sx=n*64,sy=0; g.save(); g.translate(R(x),R(y)); if(o.r) g.rotate(R(o.r/.13)*.13); g.scale((o.sx||1)*(o.s||1),(o.sy||1)*(o.s||1)); if(o.clip) o.clip(g);
    if(o.c) g.drawImage(sil('m'+n,mob,sx,sy,64,64,o.c),-32,-32); else g.drawImage(mob,sx,sy,64,64,-32,-32,64,64); g.restore(); }

  // ── 이펙트 부품
  function charge(t,a,b,x,y,cs,r=62){ if(t<a||t>b) return; const p=seg(t,a,b); for(let i=0;i<46;i++){ const s=((t-a)*2.1+rnd(i))%1,q=rnd(i+70)*TAU,d=r*(1-s*s); if(rnd(i+9)>p+.35) continue; const X=x+Math.cos(q+s)*d,Y=y+Math.sin(q+s)*d; line(X,Y,x+Math.cos(q+s-.1)*(d+7),y+Math.sin(q+s-.1)*(d+7),cs[i%cs.length]); }
    const z=2+p*6+Math.sin(t*50)*1.2; disc(x,y,z+2,cs[1]); disc(x,y,z,cs[0]); disc(x,y,z*.55,'#fff'); }
  function aura(t,x,y,cs,k=1){ for(let i=0;i<26;i++){ const s=(t*(1.3+rnd(i))+rnd(i+20))%1,X=x+(rnd(i+40)-.5)*50; px(X+Math.sin(t*6+i)*2,y-s*70*k,cs[i%cs.length],1,R(3+(1-s)*7*k)); } for(let i=0;i<9;i++){ const s=(t*.9+rnd(i+80))%1; px(x+(rnd(i+90)-.5)*70,y-s*24*k,'#8a7fa8',i%2?2:1); } }
  function crescent(x,y,r,a0,a1,t,t0,d,th,cs,sq=1){ // 칼 궤적: 머리는 빠르게, 꼬리는 천천히 따라온다
    const k=t-t0; if(k<0||k>d*3.4) return; const hd=out(cl(k/d)),tl=inn(cl((k-d*.5)/(d*2.9))),n=Math.ceil(Math.abs(a1-a0)*r*1.1);
    for(let i=n*tl|0;i<n*hd;i++){ const u=(i/n-tl)/Math.max(.05,hd-tl),a=mix(a0,a1,i/n),z=th*Math.sin(Math.min(1,u*1.06)*3.1)**.75*(1-tl*.7)*(.45+.55*u); const c=Math.cos(a),s=Math.sin(a)*sq; for(let q=0;q<z;q++){ const v=q/z; if(v>.72&&(i+q)%2) continue; px(x+c*(r-q),y+s*(r-q),v<.16?cs[1]:v<.52?'#ffffff':v<.76?cs[0]:cs[1]); } } }
  function sparks(t,t0,x,y,n,c,sp=100,sd=0,dir=null){ const k=t-t0; if(k<0||k>.55) return; for(let i=0;i<n;i++){ const life=.2+rnd(i+sd+90)*.35; if(k>life) continue; const a=dir===null?rnd(i+sd)*TAU:dir+(rnd(i+sd)-.5)*1.5,v=sp*(.35+rnd(i+sd+50)),e=out(k/life),X=x+Math.cos(a)*v*e*.5,Y=y+Math.sin(a)*v*e*.5+60*k*k; line(X,Y,X+Math.cos(a)*(1-k/life)*9,Y+Math.sin(a)*(1-k/life)*9,k<.07?'#fff':c[i%c.length],k<.1?2:1); } }
  function burst(t,t0,x,y,r,cs,sd=0){ const k=(t-t0)/.5; if(k<0||k>1) return; for(let i=0;i<11;i++){ const a=rnd(i+sd)*TAU,d=r*out(k)*(.25+rnd(i+sd+7)*.75),z=r*(.55-.25*rnd(i+sd+3))*(k<.18?k/.18:(1-k)*1.15); if(z<1) continue; puff(x+Math.cos(a)*d,y+Math.sin(a)*d-k*8,z,k<.12?['#fff','#fff']:k<.5?[cs[0],cs[1]]:[cs[1],cs[2]]); } if(k<.7) wave(x,y,r*1.7*out(k/.7),k/.7,cs[0]); }
  function shock(t,t0,x,y,r,c){ const k=(t-t0)/.4; if(k<0||k>1) return; wave(x,y,r*out(k),k,c,.3); }
  function crack(t,t0,x,y,L,c='#000',e='#5a4a7c'){ const k=out(seg(t,t0,t0+.09)); if(!k) return; for(let i=0;i<7;i++){ let X=x,Y=y,a=(i/6-.5)*2.9+1.57; for(let j=0;j<5;j++){ if(j/5>k) break; const l=L*(.14+rnd(i*5+j)*.12),b=a+(rnd(i*9+j+4)-.5)*1.1,X2=X+Math.cos(b)*l*1.7,Y2=Y+Math.abs(Math.sin(b))*l*.42; line(X,Y+1,X2,Y2+1,e); line(X,Y,X2,Y2,c,j<2?2:1); X=X2; Y=Y2; } } for(let i=0;i<14;i++){ const q=t-t0-rnd(i)*.04,v=60+rnd(i+30)*90; if(q>0&&q<.9){ const Y=y-v*q+190*q*q; if(Y<y+3) px(x+(rnd(i+60)-.5)*L*2.2*q+(rnd(i+60)-.5)*14,Y,i%3?'#5a4a7c':'#8a7fa8',1+i%3); } } }
  function embers(t,t0,x,y,cs,n=26){ const k=t-t0; if(k<0) return; for(let i=0;i<n;i++){ const q=k-rnd(i)*.3,l=.7+rnd(i+7); if(q>0&&q<l&&((t*22+i|0)%3||q<l*.6)) px(x+(rnd(i+20)-.5)*70+Math.sin(q*5+i)*5,y+10-q*(18+rnd(i+40)*34),cs[i%cs.length],q<l*.4?2:1); } }
  const petals=(t,n,c,sp=1)=>{ for(let i=0;i<n;i++){ const x=((rnd(i)*1.3+t*(.35+rnd(i+9)*.4)*sp)%1.3)*w-w*.15,y=((rnd(i+40)+t*(.12+rnd(i+70)*.15)*sp)%1)*h+Math.sin(t*3+i)*4,q=c[i%c.length],f=(t*5+i)%3|0; if(f===0){ px(x,y,q,3,1); px(x+1,y+1,q,2,1); } else if(f===1){ px(x,y,q,2,2); px(x+2,y+1,q,1); } else { px(x,y,q,1,3); px(x+1,y+1,q,1,2); } } };
  let hud=[]; // 숫자는 카메라 확대 바깥에 그린다
  const text=(...a)=>hud.push(a);
  function label(g,T,x,y,z,c){ g.font='bold 11px Galmuri,monospace'; g.textAlign='center'; const W=g.measureText(T).width+3; if(W*z>w) z=Math.max(1,Math.floor(w/W)); x=cl(x,W*z/2+1,w-W*z/2-1); g.save(); g.translate(R(x),R(y)); g.scale(z,z); g.fillStyle='#1a0818'; for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[0,2]]) g.fillText(T,a,b); g.fillStyle=c; g.fillText(T,0,0); g.restore(); }
  function dmg(t,H){ // 연타는 한 숫자에 쌓으면서 HIT 수를 세고, 마지막 한 방은 크게
    const L=H.filter(q=>q.v&&!q.sum&&q.t<=t),last=L[L.length-1],F=H.find(q=>q.sum),y=my-40;
    if(F&&t>=F.t){ const k=t-F.t; text('+'+fmt(TOTAL),w/2+(mx-w/2)*(F.big?.25:.8),y-out(cl(k/.25))*12,F.big?2:1,k<.06?'#fff':k<.5&&(k*24|0)%2?'#fff2c0':'#ffe06a'); return; }
    if(!last) return; const k=t-last.t; if(k>.9) return; const v=L.reduce((a,q)=>a+q.v,0); text('+'+fmt(TOTAL*Math.min(.95,v)),mx,y-(k<.05?5:k<.1?2:0),1,k<.05?'#fff':'#fff2c0'); if(L.length>1) text(L.length+' HIT',mx,y-14-(k<.05?3:0),1,k<.05?'#fff':'#ff8ab0'); }
  // 무대: 바닥, 원근선, 그림자
  function stage(t,V,F,Lc){ // 돌벽 무대. 스킬 색으로 어둡게 물들인다
    g.fillStyle='#0a0a14'; g.fillRect(0,0,w,h); const x0=R(cx-104),y0=gy-112; if(bgi.complete&&bgi.width) for(let x=x0-208;x<w;x+=208) g.drawImage(bgi,x,y0);
    if(wal.complete&&wal.width) for(let y=y0-64;y>-64;y-=64) for(let x=x0%64-64;x<w;x+=64) g.drawImage(wal,x,y); for(let y=gy+36;y<h;y++){ g.fillStyle=y<gy+46&&(y&1)?'#12131f':'#0a0a14'; g.fillRect(0,y,w,1); }
    veil(.44,V); disc(mx,gy+1,26,'#06060c',.2); disc(hx,gy+1,18,'#06060c',.2); }
  const speed=(t,c,n=26)=>{ for(let i=0;i<n;i++){ const y=rnd(i+(t*24|0)*7)*h,x=rnd(i+(t*24|0)*3+9)*w*1.4-w*.3; if(Math.abs(y-gy+30)>14) px(x,y,c[i%c.length],R(12+rnd(i)*46),1); } };
  const focus=(x,y,c,n,r0,sd)=>{ for(let i=0;i<n;i++){ const a=(i+rnd(i+sd)*.8)/n*TAU,r=r0*(.8+rnd(i+sd+5)*.7); line(x+Math.cos(a)*r,y+Math.sin(a)*r,x+Math.cos(a)*h,y+Math.sin(a)*h,c,s=>1+s*5); } };

  // hits: 맞는 순간들 {t 장면 시간, d 방향, p 세기, v 피해 비율, imp 임팩트 프레임}
  function react(t,H){ let r={dx:0,dy:0,sx:1,sy:1,c:null,r:0}; for(const q of H){ const k=t-q.t; if(k<0) continue; const e=Math.exp(-k*9)*(q.p||1); r.dx+=Math.cos(q.d||0)*11*e; r.dy+=Math.sin(q.d||0)*8*e; r.r+=(q.d>1.6?-1:1)*.22*e*Math.cos(k*22); const s=.26*Math.exp(-k*11)*Math.cos(k*38)*(q.p||1); r.sx+=s; r.sy-=s; const f=(q.p||0)<.6?.022:.055; if(k<f) r.c='#ffffff'; else if(k<f*1.9) r.c=q.c||'#ff8a9c'; } r.sx=cl(r.sx,.6,1.5); r.sy=cl(r.sy,.6,1.5); return r; }
  function mob_(t,H,o={}){ const r=react(t,H),b=H[0]&&t<H[0].t?Math.sin(t*7)*1.5:Math.sin(t*60)*(t-(H.filter(q=>q.t<=t).pop()||{t:-9}).t<.14?1.6:0); mon(mx+r.dx+(o.x||0),my+r.dy+(H[0]&&t<H[0].t?b:0)+(o.y||0),{sx:r.sx,sy:r.sy,r:r.r+(o.r||0),c:o.c||r.c,s:o.s}); if(H[0]&&t<H[0].t&&t>.1&&o.sweat!==false){ px(mx+24,my-24+t*30%10,'#9ad8ff',2,3); } }

  // ══ 사무라이
  function samurai(T){
    const V='#0c0714',F='#23142e',L='#4a2440',C=pal(['#ff9cc4','#ff4f8e','#7a1c4c']),S='#fff',id='rose',far=w-20;
    const pass=(t,a,b,x0,x1,k1,k2,fl)=>{ const k=seg(t,a,b); if(t<a) return; const x=mix(x0,x1,out(k)); if(k<1) for(let i=5;i>0;i--) hero(id,k1,x-(x1-x0)*.07*i*(1-k),gy,{flip:fl,c:['','#ffc0d8','#ff78a8','#c83c78','#7a1c4c','#3c1030'][i]}); hero(id,k<1?k1:k2,x+(k<1?0:Math.min(6,(t-b)*50)*(fl?-1:1)),gy,{flip:fl,sx:k<1?1.18:1,sy:k<1?.88:1}); };
    if(T===1){ const H=[{t:.2,d:0,p:1.2,v:1,sum:1}]; return {hits:H,stops:[[.225,.1]],reveal:.62,end:.95,over:.72,cues:[[.02,()=>SND.whoosh()],[.19,()=>SND.slash(0)],[.21,()=>SND.hitHeavy()],[.5,()=>SND.clink()]],draw(t){ stage(t,V,F,L); mob_(t,H); if(t<.18) hero(id,0,hx-inn(seg(t,0,.16))*7,gy,{sx:1.08,sy:.94}); else pass(t,.18,.24,hx,far,1,3); line(-4,my+16,w+6,my-10,S,s=>7*Math.sin(s*3.14)*(1-seg(t,.24,.55)),0,seg(t,.18,.22)); line(-4,my+19,w+6,my-7,C[1],s=>4*Math.sin(s*3.14)*(1-seg(t,.24,.5)),0,seg(t,.18,.22)); sparks(t,.2,mx,my,24,[S,...C],130,0,0); dmg(t,H); }}; }
    if(T===2){ const H=[{t:.6,d:0,p:1.2,v:.25},{t:.84,d:-1.57,p:1.2,v:.25},{t:1.2,d:1.57,p:2,v:1,sum:1,big:1,imp:1}],up=t=>t<.84?0:t<1.2?-Math.sin(seg(t,.84,1.32)*3.14)*46:0;
      return {hits:H,stops:[[.615,.07],[.855,.09],[1.21,.17]],reveal:1.78,end:2.25,over:9,cues:[[.02,()=>SND.riser(.5)],[.57,()=>SND.slash(0)],[.6,()=>SND.hitHeavy()],[.82,()=>SND.slash(2)],[.84,()=>SND.hitHeavy(1)],[1.17,()=>SND.slash(1,1.2)],[1.2,()=>{ SND.hitHeavy(2); SND.boom(); }],[1.62,()=>SND.clink()],[1.78,()=>SND.boom()]],
      zoom:t=>1+.16*inn(seg(t,.05,.55))-.16*seg(t,.55,.6)+.12*Math.exp(-Math.max(0,t-1.2)*9)*(t>1.2),draw(t){ if(t>=1.78) return split(t-1.78);
        stage(t,V,F,L); petals(t,20,C.slice(0,2),t>1.25?.35:1); if(t>.55&&t<.7) speed(t,[C[0],C[2]]); crack(t,1.2,mx,gy,34); if(t<.56) aura(t,hx,gy,C,seg(t,0,.4)); mob_(t,H,{y:up(t)}); 
        if(t<.56){ hero(id,0,hx-inn(seg(t,.2,.5))*8,gy,{sx:1+.08*seg(t,.2,.5),sy:1-.07*seg(t,.2,.5),lit:.25*Math.abs(Math.sin(t*30)),lc:C[0]}); charge(t,.08,.52,hx+14,gy-13,[C[0],C[1]]); if(t>.5) star(hx+14,gy-13,12*(1-seg(t,.5,.56))+3,S); }
        else if(t<.78) pass(t,.56,.63,hx,far-2,1,3); else if(t<1.0) hero(id,2,far-6-(t-.78)*30,gy-out(seg(t,.8,1))*30,{flip:1}); else if(t<1.17) hero(id,2,mx+6-seg(t,1,1.17)*12,gy-46-Math.sin(seg(t,1,1.17)*3.14)*14); else if(t<1.5) hero(id,3,mx-30,gy,{sx:1.1,sy:.92}); else hero(id,4,mx-34,gy,{flip:1});
        line(-4,my+16,w+6,my-10,S,s=>7*Math.sin(s*3.14)*(1-seg(t,.62,.8)),0,seg(t,.56,.6)); crescent(mx-6,my+4,42,1.9,-1.3,t,.8,.07,15,C); crescent(mx-20,my-6,52,-2.3,1.35,t,1.16,.06,20,C);
        sparks(t,.6,mx,my,20,[S,...C],120,0,0); sparks(t,.84,mx,my+up(.86),20,[S,...C],120,40,-1.57); burst(t,1.2,mx,gy-14,24,C,9); shock(t,1.2,mx,gy,70,C[0]); sparks(t,1.2,mx,gy-6,34,[S,...C],170,80,-1.57); embers(t,1.25,mx,gy-10,C); dmg(t,H); }}; }
    const sl=[]; for(let i=0;i<9;i++) sl.push({t:1.08+.075*i,a:[-.5,2.6,-2.2,.7,3.6,-1.1,1.6,-2.8,.2][i],k:[1,2,3,2,1,3,2,1,2][i],x:[24,-26,22,-20,26,-24,18,-26,20][i],y:[0,-26,-8,-34,0,-16,-30,-4,-20][i]});
    const E=1.98,H=[{t:1.0,d:0,p:1.4,v:.1,imp:1},...sl.map((s,i)=>({t:s.t,d:s.a,p:.55,v:.06+i*.01})),{t:E,d:0,p:.4}],CUT=2.62;
    const sh=[],n=5,m=Math.ceil(n*h/w),q=(i,j)=>[i===0?-2:i===n?w+2:(i+(rnd(i*7+j*13)-.5)*.7)*w/n,j===0?-2:j===m?h+2:(j+(rnd(i*11+j*5+60)-.5)*.7)*h/m]; for(let i=0;i<n;i++) for(let j=0;j<m;j++){ const a=q(i,j),b=q(i+1,j),c=q(i+1,j+1),d=q(i,j+1); sh.push([a,b,c],[a,c,d]); }
    H.push({t:CUT,d:0,p:0,v:1,sum:1,big:1});
    return {hits:H,stops:[[1.02,.12],[E+.01,.1],[CUT+.02,.12]],reveal:3.0,end:3.75,over:9,cues:[[.02,()=>SND.wind(.9)],[.3,()=>SND.riser(.6)],[.9,()=>SND.clink()],[.97,()=>SND.slash(0,1.2)],[1,()=>{ SND.hitHeavy(2); SND.boom(); }],...sl.map((s,i)=>[s.t,()=>{ SND.slash(i%4,.6); SND.hitHeavy(0,.5); }]),[E-.02,()=>SND.slash(1,1.2)],[CUT-.05,()=>SND.clink()],[CUT,()=>{ SND.hitHeavy(2); }],[3,()=>SND.shatter()]],
      zoom:t=>1+.3*out(seg(t,.1,.9))-.3*seg(t,.95,1)+.1*seg(t,1.05,1.7)-.1*seg(t,E,E+.05)+.14*Math.exp(-Math.max(0,t-CUT)*7)*(t>CUT),pan:t=>t<.97?[hx,gy-30]:[mx,my],draw(t){
        if(t>=3){ const k=t-3; sh.forEach((p,i)=>{ const x=(p[0][0]+p[1][0]+p[2][0])/3,y=(p[0][1]+p[1][1]+p[2][1])/3,d=.12*rnd(i),kk=Math.max(0,k-d),ex=(x-cx)*kk*1.6,ey=(y-cy)*kk*.5-30*kk+620*kk*kk,a=(rnd(i+5)-.5)*5*kk,s=Math.max(0,1-kk*.7); g.save(); g.translate(x+ex,y+ey); g.rotate(a); g.scale(s,s); g.beginPath(); p.forEach(z=>g.lineTo(z[0]-x,z[1]-y)); g.closePath(); g.fillStyle=i%4?V:'#2a1230'; g.fill(); g.strokeStyle=k<.12?S:C[1]; g.lineWidth=1; g.stroke(); g.restore(); }); return; }
        stage(t,V,F,L); { const r=30,y=gy-74-6*seg(t,0,1); ring(cx+4,y,r+4,'#3a1c3a'); disc(cx+4,y,r,'#d88aa8'); disc(cx+2,y-2,r-3,'#ffd4e0'); disc(cx-1,y-5,r*.7,'#fff2f4'); for(const [a,b,z] of [[.35,-.3,.13],[-.25,.4,.17],[.45,.35,.09]]) disc(cx+4+r*a,y+r*b,r*z,'#f4bccd'); }
        petals(t,30,[C[0],C[1],'#fff0f4'],t>E?.2:1); if(t<.95) aura(t,hx,gy,C,seg(t,.1,.8)); if(t>.95&&t<E) speed(t,[C[0],C[2]],18); crack(t,1,mx,gy,26);
        const cut=t-CUT; if(cut<0) mob_(t,H,{y:t>1.05?-14*out(seg(t,1.05,1.3))*(1-inn(seg(t,E+.1,E+.35))):0}); else for(let i=0;i<4;i++){ const a=[.5,-.7][i>>1],s=i&1?1:-1,d=out(cl(cut/.3)); mon(mx+s*d*9+(i>>1?s*3:0)*d,my+s*d*(i>>1?-7:6)+cut*cut*40,{c:cut<.06?S:cut<.1?C[0]:null,r:s*.12*d,clip:G=>{ G.beginPath(); const c=Math.cos(a),z=Math.sin(a),b=[.5,-.7][1-(i>>1)],c2=Math.cos(b),z2=Math.sin(b); G.moveTo(0,0); const u=s*(i>>1?1:1); G.lineTo(c*40*u,z*40*u); G.lineTo((i>>1?0:40)*u,(i>>1?-40:0)*u); G.lineTo(c2*40*(i>>1?-u:u),z2*40*(i>>1?-u:u)); G.closePath(); G.clip(); }}); }
        if(t<.95){ const c=seg(t,.7,.92); hero(id,0,hx-c*9,gy,{sx:1+.1*c,sy:1-.09*c,lit:.3*Math.abs(Math.sin(t*26))*seg(t,.2,.6),lc:C[0]}); charge(t,.15,.88,hx+14,gy-13,[C[0],C[1]],74); if(t>.86) star(hx+14,gy-13,17*Math.sin(seg(t,.86,.96)*3.14)+2,S); }
        else if(t<1.08) pass(t,.95,1.02,hx,far,1,3); sl.forEach((s,i)=>{ const k=t-s.t+.02; if(k>-.02&&k<.12){ hero(id,s.k,mx-s.x-(s.x>0?12:-12),gy+s.y,{flip:s.x<0,a:k<.055?1:.45,c:k<.055?0:'#ff4f8e'}); } crescent(mx,my-10,36+rnd(i)*14,s.a-1.5,s.a+1.5,t,s.t-.02,.05,13,C,.75+rnd(i+4)*.25); line(mx-Math.cos(s.a)*70,my-10-Math.sin(s.a)*70,mx+Math.cos(s.a)*70,my-10+Math.sin(s.a)*70,S,q=>4*Math.sin(q*3.14)*(1-seg(t,s.t,s.t+.14)),0,seg(t,s.t-.02,s.t+.02)); sparks(t,s.t,mx,my-10,9,[S,...C],100,i*20,s.a); });
        if(t>=E-.04&&t<3){ if(t<E+.12) pass(t,E-.04,E+.03,w+10,20,3,3,1); else hero(id,4,20,gy,{flip:0}); line(w+6,my-34,-6,my+22,S,q=>12*Math.sin(q*3.14)*(1-seg(t,E+.03,E+.3)),0,seg(t,E-.03,E+.02)); line(w+6,my-30,-6,my+26,C[1],q=>7*Math.sin(q*3.14)*(1-seg(t,E+.03,E+.25)),0,seg(t,E-.03,E+.02)); }
        sparks(t,1,mx,my,26,[S,...C],150,0,0); if(cut>0){ burst(t,CUT,mx,my,30,C,3); sparks(t,CUT,mx,my,44,[S,...C],200,60); shock(t,CUT,mx,gy,90,C[0]); } embers(t,1.1,mx,gy-10,C,34); dmg(t,H); }};
    function split(k){ const d=inn(cl(k/.45))*h*.9+Math.min(1,k/.04)*5; for(let x=0;x<w;x++){ const y=cy+w*.42-(x+6)*.84*w/(w+12); g.fillStyle=V; g.fillRect(x,0,1,Math.max(0,R(y-d))); g.fillRect(x,R(y+d),1,h); g.fillStyle=k<.1?S:C[1]; g.fillRect(x,R(y-d)-1,1,2); g.fillRect(x,R(y+d),1,2); } sparks(k,0,cx,cy,26,[S,...C],180); }
  }

  // ══ 마녀
  function sigil(x,y,r,rot,k,c,c2,sq=1){ // 굵은 획의 마법진. 회전은 12단계로 끊는다
    rot=R(rot*8)/8; if(k<=0||r<3) return; ring(x,y,r,c,0,k,sq); ring(x,y,r-5,c2,0,k,sq,1); ring(x,y,r*.62,c,1-k,1,sq); const p=(a,q)=>[x+Math.cos(a+rot)*q,y+Math.sin(a+rot)*q*sq],e=seg(k,.3,1); for(let i=0;i<6;i++){ line(...p(i*TAU/6,r*.62),...p((i+2)*TAU/6,r*.62),c,2,0,e); const o=p(i*TAU/6-rot*2,r*.81); if(e>i/6){ ring(o[0],o[1],Math.max(2,r*.09),c2,0,1,sq); px(o[0],o[1],'#fff'); } } for(let i=0;i<12;i++) if(k>i/12) line(...p(i*TAU/12-rot*1.6,r+4),...p(i*TAU/12-rot*1.6,r+(i%3?7:12)),c2,2); }
  function witch(T){
    const V='#070820',F='#141a44',L='#2a3a7c',C=pal(['#8fd0ff','#7a6cf0','#33206c']),G={curse:['#d8ffb8','#48e078','#0c5030'],star:['#fffbd0','#ffd848','#a86a18'],chrono:['#e8fffa','#48d8cc','#14585c']}[LOOK]||['#ffe08a','#ff9c4a','#7a3a20'],S='#fff',id='luna',tip=[hx+38,gy-39],air=t=>Math.sin(t*5)*2;
    const orb=(x,y,r,t)=>{ disc(x,y,r+2,C[1]); disc(x,y,r,C[0]); disc(x-r*.2,y-r*.2,r*.6,S); };
    if(T===1){ const H=[{t:.4,d:0,p:1.4,v:1,sum:1,c:C[0]}]; return {hits:H,stops:[[.42,.09]],reveal:.76,end:1.1,over:.86,cues:[[.02,()=>SND.chime(0)],[.27,()=>SND.zap()],[.4,()=>{ SND.hitHeavy(1); SND.star(3); }]],draw(t){ stage(t,V,F,L); mob_(t,H); if(t<.26){ sigil(hx,gy,30,t*4,out(seg(t,0,.16)),C[0],C[1],.3); hero(id,1,hx,gy-out(seg(t,0,.2))*5); charge(t,.02,.26,hx+22,gy-73,C,40); } else hero(id,2,hx-5*Math.exp(-(t-.26)*12)-2,gy); const k=seg(t,.27,.4); if(k>0&&k<1){ const x=mix(tip[0],mx,k),y=mix(tip[1],my,k); for(let i=1;i<9;i++) disc(x-i*5,y+Math.sin(t*40+i)*2,5-i*.5,i%2?C[1]:C[0]); orb(x,y,7,t); } burst(t,.4,mx,my,24,C); for(let i=0;i<6;i++){ const q=seg(t,.4,.75),a=i/6*TAU; if(q>0&&q<1) star(mx+Math.cos(a)*44*out(q),my+Math.sin(a)*44*out(q),8*(1-q)+1,i%2?S:G[0]); } sparks(t,.4,mx,my,20,[S,...C],130,0,0); dmg(t,H); }}; }
    if(T===2){ const M=[.78,.9,1.02,1.14,1.44],H=M.map((t,i)=>({t,d:1.57,p:i===4?2:.7,v:i===4?1:.12+i*.03,sum:i===4,big:i===4,imp:i===4,dx:[-10,12,-4,8,0][i],c:G[0]}));
      return {hits:H,stops:[[.79,.03],[1.15,.04],[1.45,.17]],reveal:1.98,end:2.45,over:9,cues:[[.02,()=>SND.chime(0)],[.3,()=>SND.chime(2)],...M.map((t,i)=>[t-.1,()=>SND.star(i)]),...M.map((t,i)=>[t,()=>{ SND.hitHeavy(i===4?2:0,i===4?1:.6); if(i===4) SND.boom(); }]),[1.98,()=>SND.boom()]],
      zoom:t=>1+.12*seg(t,.1,.6)-.12*seg(t,.62,.7)+.14*Math.exp(-Math.max(0,t-1.44)*8)*(t>1.44),pan:t=>t<.65?[hx,gy-34]:[mx,my],draw(t){ if(t>=1.98) return iris(t-1.98,.42);
        stage(t,V,F,L); sky(t,46,0); sigil(mx,gy-116,34,t*1.4,out(seg(t,.4,.75)),G[0],C[0],.34); crack(t,1.44,mx,gy,36); const up=t<.6; sigil(hx,gy,34,t*2,out(seg(t,.02,.4)),C[0],C[1],.3); if(t<1.5) aura(t,hx,gy,C,seg(t,0,.4)); mob_(t,H);
        hero(id,t<.42?0:t<1.6?1:4,hx,gy-(t>.42&&t<1.6?8+air(t):0),{lit:.22*Math.abs(Math.sin(t*20))*(t<1.5),lc:C[0]}); if(t>.42&&t<1.46) orb(hx+20,gy-82+air(t),4+Math.sin(t*30),t);
        M.forEach((s,i)=>{ const big=i===4,k=seg(t,s-(big?.2:.13),s),x0=mx+H[i].dx+70,y0=my-130; if(k>0&&k<1){ const e=k*k*.4+k*.6,x=mix(x0,mx+H[i].dx,e),y=mix(y0,my+(big?18:0),e),z=big?13:6; for(let j=16;j>0;j--) disc(x+j*3.2*(big?1.5:1),y-j*5.6*(big?1.5:1),z*(1-j/17),j<5?G[0]:j<10?G[1]:G[2]); disc(x,y,z,G[0]); disc(x-1,y+1,z*.62,S); } burst(t,s,mx+H[i].dx,my+(big?20:0),big?36:15,G,i*9); sparks(t,s,mx+H[i].dx,my,big?40:10,[S,...G],big?190:100,i*33,-1.57); }); shock(t,1.44,mx,gy,84,G[0]); embers(t,1.5,mx,gy-10,G,36); dmg(t,H); }}; }
    const B0=1.36,B1=2.3,H=[{t:B0+.04,d:0,p:1.6,v:.12,imp:1,c:C[0]}]; for(let i=1;i<9;i++) H.push({t:B0+.04+i*.095,d:0,p:.35,v:.06+i*.012,c:C[0]}); H.push({t:B1+.34,d:0,p:0,v:1,sum:1,big:1});
    return {hits:H,stops:[[B0+.05,.13]],reveal:3.0,end:3.6,over:9,cues:[[.02,()=>SND.chime(0)],[.26,()=>SND.chime(1)],[.5,()=>SND.chime(2)],[.72,()=>SND.riser(.6)],[B0,()=>{ SND.beam(1); SND.boom(); }],[B0+.04,()=>SND.hitHeavy(2)],...H.slice(1,9).map((q,i)=>[q.t,()=>SND.hitHeavy(0,.35)]),[B1+.02,()=>SND.hush()],[B1+.34,()=>{ SND.hitHeavy(2); SND.shatter(); }],[3,()=>SND.boom()]],
      zoom:t=>1+.26*out(seg(t,.1,1.2))-.26*seg(t,1.32,1.37)+.1*seg(t,1.5,2.2)-.1*seg(t,B1,B1+.05)+.14*Math.exp(-Math.max(0,t-B1-.34)*7)*(t>B1+.34),pan:t=>t<1.34?[hx,gy-36]:[cx,my],draw(t){
        if(t>=3){ const k=t-3,d=2+inn(cl(k/.55))*h*.62; g.fillStyle=V; g.fillRect(0,0,w,R(cy-d)); g.fillRect(0,R(cy+d),w,h); for(const s of [-1,1]) for(let i=0;i<9;i++) px(0,cy+s*(d+i)-(s<0?1:0),i<2?S:i<5?C[0]:C[1],w,1); for(let i=0;i<24;i++) px(((rnd(i)+k*(1.6+rnd(i+4)))%1)*w,cy+(i&1?1:-1)*(d+11+rnd(i+9)*30),i%3?C[0]:G[0],5+rnd(i)*9,1); return; }
        const on=t>=B0&&t<B1,suck=seg(t,.75,1.3); stage(t,V,F,L); sky(t,90,suck*.0); for(let i=0;i<3;i++) sigil(hx,gy-i*24,40-i*8,(i%2?-1:1)*(t*1.6+inn(suck)*4),out(seg(t,.04+i*.2,.42+i*.2))*(t<B1?1:1-seg(t,B1,B1+.3)),i===1?C[1]:C[0],i===1?C[0]:C[1],.3); aura(t,hx,gy,C,t<B1?seg(t,0,.7)*1.3:.2);
        const fin=t-B1-.34; if(fin<.0) mob_(t,H,{x:12*out(seg(t,B0,B0+.2))+4*seg(t,B0,B1),y:t>.9?-10*out(seg(t,.9,1.2))*(1-seg(t,B1,B1+.2)):0,c:on&&(t*30|0)%3===0?'#e8f6ff':t>B1?(t*24|0)%2?S:C[0]:0,s:t>B1?1-.75*inn(seg(t,B1,B1+.32)):1});
        if(t>.35&&t<1.36&&suck>0) sigil(hx+48,gy-39,24*out(seg(t,.8,1.05)),t*3,out(seg(t,.8,1.15)),G[0],C[0],1);
        const hy=t>.55&&t<1.32?-9+air(t):0; hero(id,t<.55?0:t<1.32?1:t<B1+.1?2:t<B1+.34?3:4,hx-(on?14+((t*40|0)%2):0),gy+hy,{lit:on?.35:.25*Math.abs(Math.sin(t*22))*(t<B1),lc:C[0]}); charge(t,.5,1.32,hx+20,gy-82,C,80);
        if(on){ const a=tip[0]-9,k=out(seg(t,B0,B0+.06)),z=(9+13*inn(seg(t,B0+.1,B1)))*(t>B1-.06?(B1-t)/.06:1); for(let x=a;x<a+(w+50-a)*k;x++){ const q=z*(.75+.25*Math.min(1,(x-a)/16))+Math.sin(x*.35-t*70)*1.8+Math.sin(x*.13-t*43)*1.6,y=tip[1]; px(x,y-q-3,C[2],1,R(q*2+6)); px(x,y-q,C[1],1,R(q*2)); px(x,y-q*.72,C[0],1,R(q*1.44)); px(x,y-q*.42,S,1,R(q*.84)); } orb(a,tip[1],z*.9+4,t); for(let i=0;i<20;i++){ const s=(t*5+rnd(i))%1; px(a+s*(w-a+20),tip[1]+(rnd(i+5)-.5)*z*4.4,i%3?C[0]:G[0],7,1); } sparks(t%.18,0,mx-14,tip[1],16,[S,...C],140,(t/.18|0)*20,3.14); wave(mx-10,tip[1],8+((t*7)%1)*26,(t*7)%1,C[0],1.3); }
        if(t>=B1&&fin<0){ charge(t,B1,B1+.34,mx,my,C,70); } if(fin>=0){ burst(t,B1+.34,mx,my,44,C,5); burst(t,B1+.42,mx-20,my+10,22,G,15); burst(t,B1+.46,mx+18,my-16,20,C,25); shock(t,B1+.34,mx,gy,110,C[0]); sparks(t,B1+.34,mx,my,50,[S,...C,G[0]],230,70); crack(t,B1+.34,mx,gy,32); for(let i=0;i<9;i++){ const q=seg(t,B1+.36,B1+.7),a=i/9*TAU; if(q>0&&q<1) star(mx+Math.cos(a)*66*out(q),my+Math.sin(a)*66*out(q),10*(1-q)+1,i%2?S:G[0]); } } embers(t,B1+.4,mx,gy-10,C,36); dmg(t,H); }};
    function sky(t,n){ for(let i=0;i<n;i++){ const y=rnd(i+200)*(gy-10); if((t*3+rnd(i)*6|0)%6) px(rnd(i)*w,y,i%7===0?G[0]:i%3?'#3a4a9c':'#dfe8ff',i%9?1:2); } }
    function iris(k,d){ const r=6+inn(cl(k/d))*h*.72; g.fillStyle=V; for(let y=0;y<h;y++){ const q=r*r-(y-my)**2,x=q>0?Math.sqrt(q):0; g.fillRect(0,y,R(mx-x),1); g.fillRect(R(mx+x),y,w,1); } ring(mx,my,r,S,0,1,1,2); ring(mx,my,r+3,G[0]); ring(mx,my,r+8,G[1]); }
  }

  // ══ 바니걸 딜러
  const GL={'1':['010','110','010','010','111'],'0':['111','101','101','101','111'],J:['0011','0001','0001','1001','0110'],Q:['0110','1001','1001','1011','0111'],K:['1001','1010','1100','1010','1001'],A:['0110','1001','1111','1001','1001']};
  const SU={s:['0001000','0011100','0111110','1111111','1111111','0101010','0011100'],h:['0110110','1111111','1111111','1111111','0111110','0011100','0001000']};
  const cards={};
  function card(f){ if(cards[f]) return cards[f]; const q=document.createElement('canvas'); q.width=25; q.height=35; const d=q.getContext('2d'),b=(c,x,y,a,e)=>{ d.fillStyle=c; d.fillRect(x,y,a,e); };
    b('#0b0a14',1,0,23,35); b('#0b0a14',0,1,25,33);
    if(f==='back'){ b('#ffdc62',1,1,23,33); b('#1a1630',2,2,21,31); for(let y=0;y<27;y++) for(let x=0;x<17;x++) if((x+y)%4===0||(x-y+40)%4===0) b('#5a4a98',4+x,4+y,1,1); b('#e8304a',10,14,5,7); b('#ffdc62',12,16,1,3); }
    else { b('#c6bce6',1,1,23,33); b('#fbf8ff',1,1,22,32); const c=f[0]==='h'?'#e8304a':'#1a1630',put=(m,x,y,z=1)=>m.forEach((r,j)=>[...r].forEach((v,i)=>v==='1'&&b(c,x+i*z,y+j*z,z,z))); let x=3; for(const l of f.slice(1)){ put(GL[l],x,3); x+=GL[l][0].length+(l==='1'?0:1); } put(SU[f[0]],f==='sA'?2:9,f==='sA'?10:15,f==='sA'?3:1); if(f!=='sA') put(SU[f[0]],15,24); }
    return cards[f]=q; }
  function put(f,x,y,s=1,a=0,fx=1){ const q=card(f); a=R(a/.3927)*.3927; g.save(); g.translate(R(x),R(y)); g.rotate(a); g.scale(s*Math.max(.06,fx),s); g.drawImage(q,-12.5,-17.5); g.restore(); }
  function dealer(T){
    const V='#0b0a16',F='#1d1a38',L='#3c3468',C=pal(['#ffdc62','#ff4f5e','#5a1a30']),S='#fff',id='mint',FC=['s10','sJ','sQ','sK','sA'];
    const throwC=(t,a,b,x0,y0,x1,y1,s,f,sp=16)=>{ const k=seg(t,a,b); if(k<=0||k>=1) return; const x=mix(x0,x1,k),y=mix(y0,y1,k)-Math.sin(k*3.14)*8; for(let i=1;i<7;i++) line(x-(x1-x0)*.05*i,y-(y1-y0)*.05*i,x-(x1-x0)*.05*(i+1),y-(y1-y0)*.05*(i+1),i<3?S:i<5?C[0]:C[1],Math.max(1,6-i)*s*1.4); put(f,x,y,s,t*sp*3,1); };
    const wind=(t,a,b)=>{ const k=seg(t,a,b); hero(id,0,hx-inn(k)*8,gy,{sx:1+.08*k,sy:1-.06*k}); },toss=(t,a)=>hero(id,1,hx-4+9*Math.exp(-(t-a)*9),gy,{sx:1+.12*Math.exp(-(t-a)*14),sy:1-.08*Math.exp(-(t-a)*14)});
    if(T===1){ const H=[.34,.41,.48].map((t,i)=>({t,d:0,p:.7+i*.3,v:i===2?1:.25,sum:i===2})); return {hits:H,stops:[[.495,.09]],reveal:.8,end:1.12,over:.88,cues:[[.02,()=>SND.riffle(.16)],...H.map((q,i)=>[q.t-.12,()=>SND.card(i)]),...H.map((q,i)=>[q.t,()=>SND.hitHeavy(i,.6+i*.2)])],draw(t){ stage(t,V,F,L); mob_(t,H); H.forEach((q,i)=>{ if(t>=q.t){ const r=react(t,H); put(i===2?'hA':'back',mx+r.dx+[-12,10,0][i],my+r.dy+[-8,4,-2][i],.62,[-.6,.5,.12][i]); } }); if(t<.2) wind(t,0,.18); else if(t<.64) toss(t,.2); else hero(id,4,hx,gy); H.forEach((q,i)=>throwC(t,q.t-.12,q.t,hx+30,gy-44,mx+[-12,10,0][i],my+[-8,4,-2][i],.7,i===2?'hA':'back')); H.forEach((q,i)=>sparks(t,q.t,mx,my,10+i*6,[S,...C],120,i*30,0)); burst(t,.48,mx,my,18,C); dmg(t,H); }}; }
    if(T===2){ const h7=[0,1,2,3,4,5,6].map(i=>.5+i*.07),E=1.5,H=[...h7.map((t,i)=>({t,d:0,p:.5,v:.07+i*.01})),{t:E,d:-1.57,p:2,v:1,sum:1,big:1,imp:1}],at=i=>[[-14,-16],[12,-12],[-18,4],[16,8],[-4,-22],[-8,14],[4,-2]][i];
      return {hits:H,stops:[[.93,.05],[E+.01,.17]],reveal:2.05,end:2.5,over:9,cues:[[.02,()=>SND.riffle(.3)],...h7.map((t,i)=>[t-.1,()=>SND.card(i)]),...h7.map((t,i)=>[t,()=>SND.hitHeavy(i%3,.5)]),[1.3,()=>SND.snap()],...[0,1,2].map(i=>[1.36+i*.045,()=>SND.clink()]),[E,()=>{ SND.hitHeavy(2); SND.boom(); }],[2.05,()=>SND.riffle(.35)]],
      zoom:t=>1+.12*seg(t,1.05,1.3)-.12*seg(t,E-.04,E)+.15*Math.exp(-Math.max(0,t-E)*8)*(t>E),pan:t=>t<E-.04?[hx+4,gy-40]:[mx,my],draw(t){ if(t>=2.05) return strips(t-2.05);
        stage(t,V,F,L); if(t>.4&&t<1) speed(t,['#3c3468',C[2]],14); crack(t,E,mx,gy,34); const r=react(t,H); if(t<E+.2) mob_(t,H,{c:t>1.34&&t<E&&(t*30|0)%2?C[0]:0,y:t>E?-out(seg(t,E,E+.2))*20:0,r:t>E?seg(t,E,E+.2)*2:0,s:t>E?1-seg(t,E,E+.2):1}); if(t<E) h7.forEach((s,i)=>{ if(t>=s){ const [a,b]=at(i),gl=t>1.34&&(t*30+i|0)%2; put(i%3===0?'hA':'back',mx+r.dx+a,my+r.dy+b,.6,(rnd(i)-.5)*1.6); if(gl) ring(mx+a,my+b,9,C[0]); } });
        if(t<.36) wind(t,0,.34); else if(t<.62) toss(t,.36); else if(t<.68) hero(id,0,hx,gy); else if(t<1.06) toss(t,.68); else hero(id,t<1.24?3:2,hx,gy); h7.forEach((s,i)=>throwC(t,s-.11,s,hx+30,gy-44,mx+at(i)[0],my+at(i)[1],.66,i%3===0?'hA':'back')); if(t>1.3) star(hx+23,gy-41,11*Math.sin(seg(t,1.3,1.46)*3.14),S);
        h7.forEach((s,i)=>sparks(t,s,mx+at(i)[0],my+at(i)[1],8,[S,...C],110,i*30,0)); burst(t,E,mx,my,40,C,2); burst(t,E+.07,mx-22,my+12,22,C,12); burst(t,E+.12,mx+20,my-14,22,C,22); shock(t,E,mx,gy,96,C[0]); sparks(t,E,mx,my,44,[S,...C],220,7); for(let i=0;i<12;i++){ const k=t-E; if(k>0){ const a=rnd(i)*TAU,v=120+rnd(i+9)*90; put(i%2?'back':'hA',mx+Math.cos(a)*v*k,my+Math.sin(a)*v*k*.8+130*k*k,.55,k*14+i,Math.cos(k*20+i)); } } embers(t,E+.1,mx,gy-10,C,34); dmg(t,H); }}; }
    const D=[.86,1.0,1.14,1.28,1.72],E=2.42,H=[...D.map((t,i)=>({t,d:1.57,p:i===4?1.8:.7,v:i===4?.2:.08+i*.02,imp:i===4,c:C[0]})),{t:E,d:-1.57,p:2,v:1,sum:1,big:1}],pos=i=>i===4?[0,-6]:[[-26,-14],[26,-14],[-20,18],[20,18]][i];
    return {hits:H,stops:[[1.73,.15],[E+.01,.14]],reveal:3.05,end:3.65,over:9,cues:[[.02,()=>SND.riffle(.6)],[.62,()=>SND.whoosh()],...D.map((t,i)=>[t-.09,()=>SND.card(i)]),...D.map((t,i)=>[t,()=>{ SND.hitHeavy(i===4?2:i%3,i===4?1:.6); SND.chime(i%4); if(i===4) SND.boom(); }]),[1.98,()=>SND.hush()],[2.16,()=>SND.snap()],...[0,1,2,3].map(i=>[2.2+i*.05,()=>SND.clink()]),[E,()=>{ SND.boom(); SND.shatter(); }],[3.05,()=>SND.riffle(.4)]],
      zoom:t=>1+.24*out(seg(t,.05,.55))-.24*seg(t,.62,.7)+.2*out(seg(t,1.95,2.14))-.2*seg(t,E-.05,E)+.16*Math.exp(-Math.max(0,t-E)*7)*(t>E),pan:t=>t<.66||(t>1.9&&t<E-.05)?[hx+6,gy-36]:[mx,my],draw(t){ if(t>=3.05) return strips(t-3.05);
        stage(t,V,F,L); for(let i=0;i<22;i++){ const y=(rnd(i)-t*.05*(1+rnd(i+3))+1)%1*gy; px(rnd(i+60)*w,y,i%4?'#2c2547':'#8a5a14',1+i%2); } crack(t,D[4],mx,gy,34);
        const orbit=[]; if(t<.8) for(let i=0;i<12;i++){ const a=i/12*TAU+t*7,e=out(seg(t,.03+i*.02,.3+i*.02))*(1-inn(seg(t,.58,.76))),up=inn(seg(t,.58,.76))*120; orbit.push([Math.sin(a),()=>e>.02&&put(i%3?'back':'hA',hx+Math.cos(a)*44*e,gy-34+Math.sin(a)*13*e-up,.5+.12*Math.sin(a),Math.cos(a)*.4,.3+.7*Math.abs(Math.sin(a)))]); } orbit.filter(q=>q[0]<0).forEach(q=>q[1]());
        const r=react(t,H); if(t<E+.2) mob_(t,H,{c:t>2.2&&t<E&&(t*30|0)%2?C[0]:0,y:t>E?-out(seg(t,E,E+.2))*24:0,s:t>E?1-seg(t,E,E+.2):1,r:t>E?seg(t,E,E+.2)*2:0});
        if(t<.6) hero(id,3,hx,gy-Math.max(0,Math.sin(t*6)*2),{lit:.2*Math.abs(Math.sin(t*20)),lc:C[0]}); else if(t<.72) wind(t,.6,.7); else if(t<1.45) toss(t,.72); else if(t<1.6) wind(t,1.45,1.58); else if(t<1.95) toss(t,1.6); else hero(id,t<2.1?3:t<2.75?2:4,hx,gy); orbit.filter(q=>q[0]>=0).forEach(q=>q[1]());
        D.forEach((s,i)=>{ const [a,b]=pos(i),big=i===4,k=seg(t,s-(big?.13:.1),s),z=big?1.35:.72; if(k<=0||t>=E) return; const x=mix(mx+a*.4+(big?0:a*2),mx+a,k),y=mix(-40,my+b,inn(k)*.5+k*.5); if(k<1){ px(x-9*z,-10,C[0],R(18*z),R(y)+8); px(x-5*z,-10,S,R(10*z),R(y)+4); } const gl=t>2.2&&(t*30+i|0)%2; put(FC[i],x+(k===1?r.dx:0),y+(k===1?r.dy:0),z*(k<1?1.15:1),k<1?(1-k)*3:[-.35,.35,-.2,.2,.04][i]); if(gl) ring(x,y,20*z,C[0]); });
        if(t>2.14) star(hx+23,gy-41,15*Math.sin(seg(t,2.14,2.34)*3.14),S); D.forEach((s,i)=>sparks(t,s,mx+pos(i)[0],my+pos(i)[1]+8,i===4?36:12,[S,...C],i===4?180:110,i*40,-1.57)); burst(t,D[4],mx,my+18,22,C,4); shock(t,D[4],mx,gy,80,C[0]);
        burst(t,E,mx,my,50,C,2); [[-28,-16],[28,-14],[-22,20],[24,20]].forEach((p,i)=>burst(t,E+.05+i*.05,mx+p[0],my+p[1],26,C,12+i*10)); shock(t,E,mx,gy,120,C[0]); sparks(t,E,mx,my,56,[S,...C],250,7); for(let i=0;i<18;i++){ const k=t-E; if(k>0){ const a=rnd(i)*TAU,v=130+rnd(i+9)*120; put(FC[i%5],mx+Math.cos(a)*v*k,my+Math.sin(a)*v*k*.8+130*k*k,.55,k*14+i,Math.cos(k*20+i)); } } embers(t,E+.1,mx,gy-10,C,40); dmg(t,H); }};
    function strips(k){ const n=9,sw=w/n; for(let i=0;i<n;i++){ const d=inn(cl((k-Math.abs(i-4)*.03)/.38))*h*1.1,y=i%2?d:-d; px(i*sw,y,V,Math.ceil(sw),h); px(i*sw,i%2?y:y+h-1,C[0],Math.ceil(sw),1); if(k<.4) put(i%2?'back':FC[(i>>1)%5],i*sw+sw/2,(i%2?y+22:y+h-22),.5); } }
  }
  const SC={rose:samurai,luna:witch,mint:dealer};

  // 2차 직업 무늬: 기 모을 때 몸을 돌고, 맞는 순간 직업마다 다르게 흩어진다
  function bit(J,x,y,z=1,w=1){ const W=J.g[0].length; J.g.forEach((r,j)=>[...r].forEach((v,i)=>{ if(v!=='.') px(x+(i-W/2)*z*w,y+(j-J.g.length/2)*z,J.c[v.charCodeAt()-97],Math.ceil(z)); })); }
  function sig(t,s){
    const J=JOBFX[LOOK]; if(!J||t>=s.reveal) return; const hs=s.hits,f=hs[0].t,flip=q=>J.m==='spin'||J.m==='flit'?[1,.6,.25,.6][(q*14|0)%4]:1;
    if(t<f-.03&&s.tier>1) for(let i=0;i<7;i++){ const a=t*3.4+i/7*TAU,r=46*(1-.55*t/f); bit(J,hx+Math.cos(a)*r,gy-34+Math.sin(a)*r*.6,1,flip(t+i)); }
    hs.slice(-7).forEach((q,h)=>{ const k=t-q.t; if(k<0||k>.95) return; const n=q.big||q.sum?14:4;
      for(let i=0;i<n;i++){ const r=rnd(i+h*17+5),a=r*TAU,v=34+rnd(i+h*9+30)*70,l=.5+rnd(i+h)*.4; if(k>l||(k>l*.75&&(k*30|0)%2)) continue; const e=out(k/l); let x=mx+Math.cos(a)*v*e*.8,y=my+Math.sin(a)*v*e*.6;
        if(J.m==='rise') y-=60*k; if(J.m==='fall'){ y+=46*k*k; x+=Math.sin(k*8+i)*5; } if(J.m==='flit') y+=Math.sin(k*20+i)*6-22*k; if(J.m==='toss') y+=-90*k+190*k*k; bit(J,x,y,J.m==='puff'?1+k*2:q.sum?1.5:1,flip(k+i*.1)); }
      if(!(q.sum||q.big)||k>.5) return; const e=out(k/.5),c=J.c,on=k<.34||(k*34|0)%2;
      if(!on) return;
      if(LOOK==='sword') for(let i=0;i<5;i++){ const a=i/5*TAU-1.57+e*.5; crescent(mx+Math.cos(a)*20*e,my+Math.sin(a)*20*e,22,a-1,a+1,t,q.t+i*.02,.1,4,c); }           // 다섯 꽃잎 검기
      if(LOOK==='oni') for(const d of [-1,1]) line(mx-54*d,my-46,mx+54*d,my+46,c[1],z=>7*Math.sin(z*3.14)*(1-k/.5),0,Math.min(1,k/.07));                                  // 엇갈린 참격
      if(LOOK==='dance'){ crescent(mx,my,46,2.6,-1.2,t,q.t,.1,8,[c[1],c[2]],.7); crescent(mx,my,40,.5,4.3,t,q.t+.05,.1,7,[c[2],c[1]],.7); }                                  // 두 칼의 원무
      if(LOOK==='chrono'){ ring(mx,my,48,c[1]); ring(mx,my,44,c[2]); for(let i=0;i<12;i++){ const a=i/12*TAU; line(mx+Math.cos(a)*36,my+Math.sin(a)*36,mx+Math.cos(a)*42,my+Math.sin(a)*42,c[0],i%3?1:2); } const a=-1.57-e*9; line(mx,my,mx+Math.cos(a)*32,my+Math.sin(a)*32,c[0],2); line(mx,my,mx+Math.cos(a/6)*20,my+Math.sin(a/6)*20,c[1],3); } // 거꾸로 도는 시계
      if(LOOK==='curse'){ const y=my-8-e*24,q=Math.min(1,k/.08),r=R(17*q),bob=R(e*3); disc(mx,y,r+2,'#0c3020'); g.fillStyle='#0c3020'; g.fillRect(R(mx-11*q),R(y+r-6),R(22*q),12+bob); disc(mx,y,r,c[1]); disc(mx-2,y-2,r*.84,c[0]); g.fillStyle=c[0]; g.fillRect(R(mx-9*q),R(y+r-7),R(18*q),7); disc(mx-7*q,y+3,5*q,'#0c3020'); disc(mx+7*q,y+3,5*q,'#0c3020'); disc(mx-7*q,y+3,2*q,c[2]); disc(mx+7*q,y+3,2*q,c[2]); px(mx-1,y+9,'#0c3020',2,3); g.fillStyle=c[1]; g.fillRect(R(mx-8*q),R(y+r+1+bob),R(16*q),4); for(let i=-2;i<3;i++) px(mx+i*4*q-1,y+r-5,'#0c3020',1,5); } // 떠오르는 해골
      if(LOOK==='star'){ const P5=[[-46,-20],[-20,-44],[8,-26],[36,-40],[46,2],[18,26]]; P5.forEach(([x,y],i)=>{ if(i) line(mx+P5[i-1][0],my+P5[i-1][1],mx+x,my+y,c[2],1,0,cl(k*16-i)); if(k*16>i) star(mx+x,my+y,6,c[1]); }); } // 별자리
      if(LOOK==='high') for(let i=0;i<9;i++){ const x=mx-40+i*10,h=R((2+rnd(i)*5)*Math.min(1,k/.12)); for(let j=0;j<h;j++){ px(x-4,gy-3-j*4,'#1a0818',9,4); px(x-3,gy-2-j*4,j%2?c[1]:c[2],7,2); } } // 칩 탑
      if(LOOK==='magic') for(let i=0;i<34;i++){ const a=i*.34+e*5,r=10+i*1.3; px(mx+Math.cos(a)*r*e,my+Math.sin(a)*r*.7*e,c[i%3],3,2); }                                       // 리본 소용돌이
      if(LOOK==='thief'){ const r=40*Math.min(1,k/.1); for(let y=-r;y<=r;y++) for(let x=-r;x<=r;x++) if(x*x+y*y<=r*r){ const d=Math.hypot(x-r*.42,y+r*.22); if(d>r*.84) px(mx+x,my+y,d<r*.92?c[1]:d>r*1.24?c[0]:'#d8b8ff'); } for(let i=0;i<8;i++){ const a=i/8*TAU; puff(mx+Math.cos(a)*48*e,my+Math.sin(a)*30*e+10,9*(1-k/.6),[c[1],c[2]]); } } // 초승달과 연막
    });
  }

  // 실제 시간 → 장면 시간: stops 구간에서는 장면이 멈춘다
  const warp=(t,S)=>{ let o=0; for(const [a,d] of S){ if(t-o<=a) break; o+=Math.min(d,t-o-a); } return t-o; };
  const real=(s,S)=>S.reduce((a,[b,d])=>s>b?a+d:a,s);
  function render(s,T){
    const t=warp(T,s.stops),op=t>=s.reveal; let sx=0,sy=0,imp=0;
    for(const q of s.hits){ const k=T-real(q.t,s.stops); if(k<0) continue; const e=Math.exp(-k*13)*(q.p||0)*(q.big||q.imp?5.5:3),c=Math.cos(k*75); sx+=Math.cos(q.d||0)*e*c; sy+=(Math.sin(q.d||0)||.35)*e*c; if((q.imp||q.big)&&k<.085) imp=k<.045?1:2; } // 때린 방향으로 흔들림
    hud=[]; out0.clearRect(0,0,w,h); g.clearRect(0,0,w,h);
    if(imp&&!op){ // 임팩트 프레임: 흰 바탕 검은 그림자, 이어서 반전
      const a=imp===1?'#fff':'#08040c',b=imp===1?'#08040c':'#fff',id=s.id; g.fillStyle=a; g.fillRect(0,0,w,h); focus(mx,my,b,30,58,T*60|0); mon(mx+7,my,{c:b,sx:1.12,sy:.92}); hero(id,id==='luna'&&s.tier<3?1:id==='rose'&&s.tier<3?3:1+(id==='luna'),hx-4,gy,{c:b}); if(id==='rose') line(-4,my+22,w+6,my-18,b==='#fff'?'#ff4f8e':'#ff4f8e',q=>9*Math.sin(q*3.14)); out0.drawImage(world,R(sx),R(sy)); return; }
    s.draw(t); sig(t,s); if(!op){ const z=s.zoom&&s.zoom(t)>1.09?2:1,[fx,fy]=s.pan&&z>1?s.pan(t):[mx,my]; const W=w*z,HH=h*z; out0.imageSmoothingEnabled=false; out0.drawImage(world,R(-fx*(z-1)+sx),R(-fy*(z-1)+sy),R(W),R(HH));
      hud.forEach(a=>label(out0,...a));
      const bar=R(s.tier>1?out(seg(T,0,.15))*h*.07:0); if(bar){ out0.fillStyle='#000'; out0.fillRect(0,0,w,bar); out0.fillRect(0,h-bar,w,bar); } if(T<.1){ out0.globalCompositeOperation='destination-in'; veil(T/.1,'#000',out0); out0.globalCompositeOperation='source-over'; } }
    else { if(s.over<9){ out0.drawImage(world,0,0); hud.forEach(a=>label(out0,...a)); out0.globalCompositeOperation='destination-in'; veil(1-seg(t,s.reveal,s.end-.04),'#000',out0); if(t>=s.end-.04) out0.clearRect(0,0,w,h); out0.globalCompositeOperation='source-over'; } else out0.drawImage(world,0,0); }
  }
  function setup(W,H2,at){ w=cv.width=W; h=cv.height=H2; world=document.createElement('canvas'); world.width=w; world.height=h; g=world.getContext('2d'); g.imageSmoothingEnabled=false; out0=cv.getContext('2d'); out0.imageSmoothingEnabled=false; pats={}; cx=w>>1; cy=R(h*.46); gy=R(h*.6); hx=R(cx-w*.24); mx=R(cx+w*.23); my=gy-31; }
  function play(id,tier,o={}){
    if(FX.calm||!SC[id]||cv) return Promise.resolve();
    cv=document.createElement('canvas'); cv.id='skillfx'; LOOK=JOB(o.look)?.hero===id?o.look:null; MON=o.mon||MON; TOTAL=o.total||0; setup(Math.ceil(innerWidth/P),Math.ceil(innerHeight/P)); document.body.appendChild(cv);
    const s=SC[id](tier); s.id=id; s.tier=tier; const rv=real(s.reveal,s.stops),end=real(s.end,s.stops),cue=s.cues.map(([a,f])=>[real(a,s.stops),f]).concat(s.hits.filter(q=>q.p>=.5).map(q=>[real(q.t,s.stops),()=>buzz(q.big||q.imp?[70,20,40]:18)])).sort((a,b)=>a[0]-b[0]);
    let t=0,last=performance.now(); const me=cv,kill=()=>{ me.remove(); if(cv===me) cv=null; };
    return new Promise(res=>{ let open=false; me.addEventListener('pointerdown',()=>{ if(t<rv){ t=rv; cue.length=0; SND.boom(); } });
      const step=now=>{ t+=Math.max(0,Math.min(.05,(now-last)/1000)); last=now; while(cue.length&&cue[0][0]<=t) cue.shift()[1]();
        if(!open&&t>=rv){ open=true; me.style.pointerEvents='none'; res(); } if(t>=end) return kill();
        try{ render(s,t); }catch(e){ kill(); if(!open) res(); throw e; } requestAnimationFrame(step); };
      requestAnimationFrame(step); });
  }
  return {play,_scene:(id,tier,W,H2,mon0,total,look=null)=>{ LOOK=look; cv=document.createElement('canvas'); MON=mon0; TOTAL=total; setup(W,H2); const s=SC[id](tier),c=cv; s.id=id; s.tier=tier; cv=null; return {c,end:real(s.end,s.stops),at:t=>render(s,t)}; }};
})();
