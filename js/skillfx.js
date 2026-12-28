// 큰 당첨 스킬 연출. 1/3 해상도 캔버스에 그리고, reveal 순간에 화면이 열리며 당첨 숫자가 나온다.
const SKILL=(()=>{
  const P=3,TAU=6.2832,cast=new Image(); cast.src='img/heroes.png';
  let cv=null,g,w,h,cx,cy,pats={};
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),seg=(t,a,b)=>cl((t-a)/(b-a)),out=k=>1-(1-k)**3,inn=k=>k*k*k,R=Math.round;
  const rnd=s=>{ const x=Math.sin(s*127.1+3.7)*43758.5453; return x-Math.floor(x); };
  const px=(x,y,c,s=1,s2=s)=>{ g.fillStyle=c; g.fillRect(R(x),R(y),s,s2); };
  const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  function veil(k,c){ // 디더로 덮기
    const l=R(cl(k)*16); if(!l) return; if(l===16){ g.fillStyle=c; g.fillRect(0,0,w,h); return; }
    const id=l+c; if(!pats[id]){ const q=document.createElement('canvas'); q.width=q.height=4; const d=q.getContext('2d'); d.fillStyle=c; BAY.forEach((b,i)=>b<l&&d.fillRect(i%4,i>>2,1,1)); pats[id]=q; }
    g.fillStyle=g.createPattern(pats[id],'repeat'); g.fillRect(0,0,w,h);
  }
  function line(x0,y0,x1,y1,c,th=1,a=0,b=1){ // a~b 구간만, 가운데가 두꺼운 칼자국은 th에 함수를 준다
    const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0,steep=Math.abs(y1-y0)>Math.abs(x1-x0); g.fillStyle=c;
    for(let i=n*a|0;i<=n*b;i++){ const s=i/n,q=typeof th==='function'?th(s):th; if(q<.5) continue; const z=Math.max(1,R(q)),x=x0+(x1-x0)*s,y=y0+(y1-y0)*s; steep?g.fillRect(R(x-z/2),R(y),z,1):g.fillRect(R(x),R(y-z/2),1,z); }
  }
  function ring(x,y,r,c,a=0,b=1,sq=1,s=1){ const n=Math.max(8,r*6|0); g.fillStyle=c; for(let i=n*a|0;i<n*b;i++) g.fillRect(R(x+Math.cos(i/n*TAU-1.57)*r),R(y+Math.sin(i/n*TAU-1.57)*r*sq),s,s); }
  function disc(x,y,r,c){ g.fillStyle=c; for(let i=-r|0;i<=r;i++){ const q=Math.sqrt(Math.max(0,r*r-i*i)); g.fillRect(R(x-q),R(y+i),R(q*2),1); } }
  function star(x,y,r,c){ for(let i=-r;i<=r;i++){ const q=Math.max(0,R((1-Math.abs(i)/r)**2*r*.5)); px(x-q,y+i,c,q*2+1,1); px(x+i,y-q,c,1,q*2+1); } }
  function hero(i,face,x,y,flip=0,sil=0,al=1){ // x,y: 발밑 가운데
    if(!cast.complete) return; g.save(); g.globalAlpha=al; g.translate(R(x),R(y)); if(flip) g.scale(-1,1);
    if(sil){ const q=document.createElement('canvas'); q.width=64; q.height=76; const d=q.getContext('2d'); d.drawImage(cast,i*64,face*76,64,76,0,0,64,76); d.globalCompositeOperation='source-in'; d.fillStyle=sil; d.fillRect(0,0,64,76); g.drawImage(q,-32,-74); }
    else g.drawImage(cast,i*64,face*76,64,76,-32,-74,64,76); g.restore();
  }
  const petals=(t,n,c,sp=1)=>{ for(let i=0;i<n;i++){ const x=((rnd(i)*1.3+t*(.35+rnd(i+9)*.4)*sp)%1.3)*w-w*.15,y=((rnd(i+40)+t*(.12+rnd(i+70)*.15)*sp)%1)*h+Math.sin(t*3+i)*4; const q=c[i%c.length],f=(t*5+i)%3|0; if(i%4===0) px(x,y,q,1); else if(f===0){ px(x,y,q,3,1); px(x+1,y+1,q,2,1); } else if(f===1){ px(x,y,q,2,2); px(x+2,y+1,q,1); } else { px(x,y,q,1,3); px(x+1,y+1,q,1,2); } } };

  // ── 사무라이: 베고, 멈추고, 갈라진다
  function blade(t,o,c1,c2){ const k=seg(t,o.t,o.t+.07),f=1-seg(t,o.t+.07,o.t+(o.keep||.32)); if(!k||(!f&&!o.stay)) return;
    const m=o.m||5; line(o.a[0]+2,o.a[1]+3,o.b[0]+2,o.b[1]+3,c2,s=>m*.7*f*Math.sin(s*3.14)**.6,0,k);
    line(...o.a,...o.b,c1,s=>Math.max(o.stay&&t>=o.t+.07?1:0,m*f*Math.sin(s*3.14)**.6),0,k); }
  function sparksAt(t,t0,x,y,n,c,sp=90,s0=0){ const k=t-t0; if(k<0||k>.6) return; for(let i=0;i<n;i++){ const a=rnd(i+s0)*TAU,v=sp*(.3+rnd(i+s0+50)),e=out(cl(k/.6)); if(k<.6*(.4+rnd(i+s0+90)*.6)) line(x+Math.cos(a)*v*e*.8,y+Math.sin(a)*v*e*.8,x+Math.cos(a)*v*e,y+Math.sin(a)*v*e,c[i%c.length]); } }
  function samurai(T){
    const V='#0a0610',A='#ff4f7e',S='#ffffff',main={a:[-6,cy+w*.42],b:[w+6,cy-w*.42]},my=x=>main.a[1]+(main.b[1]-main.a[1])*(x+6)/(w+12);
    if(T===1) return {reveal:.36,end:.75,cues:[[.06,()=>{ SND.slash(0); buzz(30); }],[.3,()=>SND.clink()]],draw(t){ veil(.62*seg(t,0,.06)*(1-seg(t,.36,.6)),V); blade(t,{...main,t:.06,m:6,keep:.5},S,A); sparksAt(t,.1,cx,cy,14,[S,'#ffb0a8',A]); }};
    if(T===2){ const L=[{a:[-6,cy-w*.3],b:[w+6,cy+w*.25],t:.5,m:6,stay:1},{a:[w*.75,-6],b:[w*.2,h+6],t:.6,m:6,stay:1},{...main,t:.7,m:9,stay:1}];
      return {reveal:1.12,end:1.6,cues:[[.36,()=>SND.whoosh()],...L.map((l,i)=>[l.t,()=>{ SND.slash(i); buzz(25); }]),[1,()=>SND.clink()],[1.12,()=>{ SND.boom(); buzz([60]); }]],draw(t){
        if(t<1.12){ veil(seg(t,0,.12),V); if(t>.12) petals(t,18,['#ffb7cc','#e87a98']); dash(t,.1,.38,cy+38); L.forEach(l=>blade(t,l,S,A)); if(t>.88) hero(0,2,w-26,cy+38,1); }
        else split(t,1.12); }}; }
    const L=[]; for(let i=0;i<11;i++){ const a=rnd(i+3)*3.14,x=cx+(rnd(i+20)-.5)*w*.7,y=h*(.18+.64*rnd(i+31)),d=h; L.push({a:[x-Math.cos(a)*d,y-Math.sin(a)*d],b:[x+Math.cos(a)*d,y+Math.sin(a)*d],t:.86+.5*out(i/11),m:4,stay:1,keep:.18}); }
    L.push({...main,t:1.5,m:12,stay:1,keep:.4});
    const sh=[],n=5,m=Math.ceil(n*h/w),q=(i,j)=>[i===0?-2:i===n?w+2:(i+(rnd(i*7+j*13)-.5)*.7)*w/n,j===0?-2:j===m?h+2:(j+(rnd(i*11+j*5+60)-.5)*.7)*h/m];
    for(let i=0;i<n;i++) for(let j=0;j<m;j++){ const a=q(i,j),b=q(i+1,j),c=q(i+1,j+1),d=q(i,j+1); sh.push([a,b,c],[a,c,d]); }
    return {reveal:2.08,end:2.85,cues:[[.05,()=>SND.wind(.7)],[.7,()=>SND.whoosh()],...L.map((l,i)=>[l.t,()=>{ if(i%2===0||i===11) SND.slash(i%4,i===11?1:.5); buzz(i===11?60:12); }]),[1.86,()=>SND.clink()],[2.08,()=>{ SND.shatter(); buzz([90,30,60]); }]],draw(t){
      if(t<2.08){ veil(seg(t,0,.14),V);
        if(t>.14&&t<.86){ const r=w*.36,y=cy+6-14*out(seg(t,.1,.7)); ring(cx,y,r+4,'#4a2440'); disc(cx,y,r,'#d88aa8'); disc(cx-2,y-2,r-3,'#ffd4e0'); disc(cx-r*.16,y-r*.16,r*.7,'#fff2f4'); for(const [a,b,q] of [[.35,-.3,.13],[-.25,.4,.17],[.45,.35,.09],[-.5,-.1,.08]]) disc(cx+r*a,y+r*b,r*q,'#f4bccd'); }
        if(t>.14) petals(t,34,['#ffb7cc','#e87a98','#fff0f4'],t<.8?1:.25); dash(t,.16,.72,cy+w*.36+18,1);
        L.forEach(l=>blade(t,l,t>1.95?A:S,A)); if(t>1.62) hero(0,2,w-28,cy+w*.36+18,1); }
      else { const k=t-2.08; sh.forEach((p,i)=>{ const x=(p[0][0]+p[1][0]+p[2][0])/3,y=(p[0][1]+p[1][1]+p[2][1])/3,d=.12*rnd(i),kk=Math.max(0,k-d),ex=(x-cx)*kk*1.6,ey=(y-cy)*kk*.5-30*kk+620*kk*kk,a=(rnd(i+5)-.5)*5*kk,s=Math.max(0,1-kk*.7);
        g.save(); g.translate(x+ex,y+ey); g.rotate(a); g.scale(s,s); g.beginPath(); p.forEach(z=>g.lineTo(z[0]-x,z[1]-y)); g.closePath(); g.fillStyle=i%4?V:'#1c0e22'; g.fill(); g.strokeStyle=k<.12?S:A; g.lineWidth=1; g.stroke(); g.restore(); }); } }};
    function dash(t,a,b,y,moon){ if(t<a||t>b+.2) return; const k=seg(t,b,b+.09),x0=moon?cx:30; if(k<1){ const x=x0+(w+50-x0)*inn(k); for(let i=4;i>0&&k>0;i--) hero(0,2,x-i*13,y,0,['','#ff8a98','#b02a44','#6a1830','#3a1020'][i]); hero(0,2,x-(1-seg(t,a,a+.1))*8,y,0,t<a+.05?'#fff':0); } for(let i=0;i<8&&t>b;i++) px(0,y-6-rnd(i)*50,i%2?A:'#fff',R(w*(1-seg(t,b,b+.2))*rnd(i+4)),1); }
    function split(t,t0){ const k=t-t0,d=inn(cl(k/.48))*h*.9+Math.min(1,k/.04)*5; for(let x=0;x<w;x++){ const y=my(x); g.fillStyle=V; g.fillRect(x,0,1,Math.max(0,R(y-d))); g.fillRect(x,R(y+d),1,h); g.fillStyle=k<.1?S:A; g.fillRect(x,R(y-d)-1,1,2); g.fillRect(x,R(y+d),1,2); } sparksAt(t,t0,cx,cy,22,[S,'#ffb0a8',A],120); }
  }

  // ── 마녀: 마법진이 그려지고, 별이 빨려 들어가고, 문이 열린다
  function sigil(x,y,r,rot,k,c,c2,sq=1){
    ring(x,y,r,c,0,k,sq); ring(x,y,r-3,c2,0,k,sq); ring(x,y,r*.62,c,1-k,1,sq); ring(x,y,r*.3,c2,0,k,sq);
    const p=(a,q)=>[x+Math.cos(a+rot)*q,y+Math.sin(a+rot)*q*sq],e=seg(k,.3,1);
    for(let i=0;i<6;i++){ line(...p(i*TAU/6,r*.62),...p((i+2)*TAU/6,r*.62),c,1,0,e); const o=p(i*TAU/6-rot*2,r*.81); if(e>i/6){ ring(o[0],o[1],Math.max(2,r*.09),c2,0,1,sq); px(o[0],o[1],'#fff'); } }
    for(let i=0;i<24;i++) if(k>i/24) line(...p(i*TAU/24-rot*1.6,r+2),...p(i*TAU/24-rot*1.6,r+(i%3?4:8)),c2);
  }
  function witch(T){
    const V='#070820',A='#8fb8ff',G='#ffe08a',M='#a884f0',S='#ffffff';
    if(T===1) return {reveal:.5,end:.95,cues:[[.02,()=>SND.chime(0)],[.42,()=>{ SND.chime(3); buzz(30); }]],draw(t){ const f=1-seg(t,.55,.95); veil(.62*seg(t,0,.08)*f,V); if(f>.25||(t*30&1)) sigil(cx,cy,w*.36+out(seg(t,.42,.95))*w*.2,t*1.2,out(seg(t,.02,.36)),A,M); for(let i=0;i<7;i++){ const a=i/7*TAU+.4,k=seg(t,.38+i*.02,.8); if(k>0&&k<1) star(cx+Math.cos(a)*w*.36*out(k)*1.2,cy+Math.sin(a)*w*.36*out(k)*1.2,Math.max(1,R(8*Math.sin(k*3.14))),i%2?G:S); } }};
    if(T===2) return {reveal:1.2,end:1.7,cues:[[.04,()=>SND.chime(0)],[.3,()=>SND.chime(2)],...[0,1,2,3,4].map(i=>[.66+i*.1,()=>{ SND.star(i); buzz(18); }]),[1.2,()=>{ SND.boom(); buzz(70); }]],draw(t){
      const r=w*.4,k=t-1.2; if(k<0){ veil(seg(t,0,.12),V); field(t,40,0); sigil(cx,cy,r,t*.9,out(seg(t,.08,.6)),A,M); hero(1,2,cx,cy+36,0,0,1); }
      else iris(k,.45,V,G);
      for(let i=0;i<5;i++){ const t0=.56+i*.1,q=seg(t,t0,t0+.12),a=i/5*TAU-1.57,x=cx+Math.cos(a)*r*.81,y=cy+Math.sin(a)*r*.81; if(q>0&&q<1){ const e=1-inn(q); for(let j=0;j<16;j++) px(x+(e*110+j*2.2)*.7,y-e*110-j*3,j<3?S:j<8?G:'#a0682a',j<3?3:2); } if(q===1&&k<0){ star(x,y,Math.max(4,R(12*(1-seg(t,t0+.12,t0+.3)))),G); sparksAt(t,t0+.12,x,y,9,[S,G],34,i*20); } } }};
    return {reveal:2.15,end:2.8,cues:[[.04,()=>SND.chime(0)],[.3,()=>SND.chime(1)],[.56,()=>SND.chime(2)],[.8,()=>SND.riser(.75)],[1.56,()=>SND.hush()],[1.95,()=>{ SND.boom(); buzz([40,20,120]); }]],draw(t){
      const by=cy+w*.46,suck=inn(seg(t,.8,1.55)); if(t<1.95) veil(seg(t,0,.14),V);
      if(t<1.95){ field(t,110,suck);
        const s=1-suck; if(s>.02) for(let i=0;i<3;i++) sigil(cx,by-i*w*.42*s-suck*(by-cy),Math.max(3,w*(.44-i*.09)*s),(i%2?-1:1)*(t*.8+suck*5),out(seg(t,.06+i*.24,.5+i*.24)),i===1?M:A,i===1?A:M,.34);
        if(t<1.5) hero(1,2,cx,by+2-suck*20,0,suck>.6?'#cfe0ff':0);
        if(t>1.5){ const p=1+Math.sin(t*40)*.6; star(cx,cy,R(5+3*p),S); } }
      else { const k=t-1.95,x=t<2.15?1.5+k*20:5+inn(cl((t-2.15)/.55))*w*.7,col=x=>x; g.fillStyle=V; g.fillRect(0,0,R(cx-x),h); g.fillRect(R(cx+x),0,w,h);
        if(t<2.15){ px(cx-x,0,S,R(x*2),h); } for(const d of[-1,1]) for(let i=0;i<10;i++) px(cx+d*(x+i)-(d<0?1:0),0,i<2?S:i<5?A:'#3a4a9c',1,h); for(let i=0;i<26;i++){ const y=((rnd(i)-k*(1.4+rnd(i+8)))%1+1)%1*h,d=i&1?1:-1; px(cx+d*(x+12+rnd(i+30)*34),y,i%3?A:G,1,4+rnd(i+2)*9); } } }};
    function field(t,n,s){ for(let i=0;i<n;i++){ const a=rnd(i)*TAU,r0=(12+rnd(i+200)**.7*h*.62),q=cl(s*1.5-rnd(i+90)*.5),r=r0*(1-q),b=a+q*3.4+t*.05,x=cx+Math.cos(b)*r,y=cy+Math.sin(b)*r; if(q>=1) continue; const c=i%7===0?G:i%3?'#5a6cc0':'#dfe8ff'; if(q>.02) line(x,y,cx+Math.cos(b-.12)*(r+14*q),cy+Math.sin(b-.12)*(r+14*q),c); else if((t*3+rnd(i)*6|0)%5) px(x,y,c,i%7?1:2); } }
    function iris(k,d,v,c){ const r=6+inn(cl(k/d))*h*.62; g.fillStyle=v; for(let y=0;y<h;y++){ const q=r*r-(y-cy)**2,x=q>0?Math.sqrt(q):0; g.fillRect(0,y,R(cx-x),1); g.fillRect(R(cx+x),y,w,1); } ring(cx,cy,r,'#fff',0,1,1,2); ring(cx,cy,r+3,c,0,1); ring(cx,cy,r+8,A); }
  }

  // ── 딜러: 카드가 날고, 깔리고, 뒤집힌다
  const GL={'1':['010','110','010','010','111'],'0':['111','101','101','101','111'],J:['0011','0001','0001','1001','0110'],Q:['0110','1001','1001','1011','0111'],K:['1001','1010','1100','1010','1001'],A:['0110','1001','1111','1001','1001']};
  const SU={s:['0001000','0011100','0111110','1111111','1111111','0101010','0011100'],h:['0110110','1111111','1111111','1111111','0111110','0011100','0001000']};
  const cards={};
  function card(f){ if(cards[f]) return cards[f]; const q=document.createElement('canvas'); q.width=25; q.height=35; const d=q.getContext('2d'),b=(c,x,y,a,e)=>{ d.fillStyle=c; d.fillRect(x,y,a,e); };
    b('#0b0a14',1,0,23,35); b('#0b0a14',0,1,25,33);
    if(f==='back'){ b('#ffdc62',1,1,23,33); b('#1a1630',2,2,21,31); for(let y=0;y<27;y++) for(let x=0;x<17;x++) if((x+y)%4===0||(x-y+40)%4===0) b('#5a4a98',4+x,4+y,1,1); b('#e8304a',10,14,5,7); b('#ffdc62',12,16,1,3); }
    else { b('#c6bce6',1,1,23,33); b('#fbf8ff',1,1,22,32); const c=f[0]==='h'?'#e8304a':'#1a1630',put=(m,x,y,z=1)=>m.forEach((r,j)=>[...r].forEach((v,i)=>v==='1'&&b(c,x+i*z,y+j*z,z,z))); let x=3; for(const l of f.slice(1)){ put(GL[l],x,3); x+=GL[l][0].length+(l==='1'?0:1); } put(SU[f[0]],f==='sA'?2:9,f==='sA'?10:15,f==='sA'?3:1); if(f!=='sA') put(SU[f[0]],15,24); }
    return cards[f]=q; }
  function put(f,x,y,s=1,a=0,fx=1){ const q=card(f); g.save(); g.translate(R(x),R(y)); g.rotate(a); g.scale(s*Math.max(.06,fx),s); g.drawImage(q,-12.5,-17.5); g.restore(); }
  function dealer(T){
    const V='#0b0a14',A='#e8304a',G='#ffdc62',S='#ffffff',F=['s10','sJ','sQ','sK','sA'];
    if(T===1) return {reveal:.52,end:.95,cues:[0,1,2,3,4].map(i=>[.04+i*.05,()=>SND.card(i)]).concat([[.42,()=>{ SND.clink(); buzz(30); }]]),draw(t){ veil(.62*seg(t,0,.06)*(1-seg(t,.55,.8)),V); for(let i=0;i<5;i++){ const k=out(seg(t,.04+i*.05,.24+i*.05)),a=(i-2)*.24,o=inn(seg(t,.56+i*.02,.86+i*.02)); if(k>0) put(i===2&&t>.4?'hA':'back',-20+(cx+Math.sin(a)*w*.55+20)*k+o*w,cy+w*.3-Math.cos(a)*w*.42+(1-k)*50-o*90,1.3,a-(1-k)*5+o*4,i===2&&t>.34&&t<.46?Math.abs(1-(t-.34)/.06):1); } }};
    if(T===2) return {reveal:1.2,end:1.65,cues:[[.05,()=>SND.riffle(.8)],[.96,()=>{ SND.clink(); }],[1.2,()=>{ SND.boom(); buzz(70); }]],draw(t){ const k=t-1.2; if(k<0) veil(seg(t,0,.12),V); else veil(1-seg(k,0,.2),V);
      const L=[]; for(let i=0;i<18;i++){ const a=i/18*TAU+t*5.5*(1-.4*seg(t,.7,1)),e=out(seg(t,.04+i*.018,.34+i*.018)),z=1-inn(seg(t,.78,1)),r=w*.44*e*z+(k>0?out(cl(k/.45))**1.6*h*.8:0); L.push([Math.sin(a),a,r,e,i]); }
      const dr=q=>{ const [s,a,r,e,i]=q; if(e>0&&(k>0||r>2||i<1)) put(i%3===0?'hA':'back',cx+Math.cos(a)*r,cy-8+Math.sin(a)*r*(k>0?1:.42)+(1-e)*60,.75+.3*s,k>0?a+k*6:Math.cos(a)*.5,k>0?1:.35+.65*Math.abs(s)); };
      L.sort((a,b)=>a[0]-b[0]); L.filter(q=>q[0]<0).forEach(dr); if(k<0&&t>.1) hero(2,t>.9?2:0,cx,cy+34); L.filter(q=>q[0]>=0).forEach(dr); if(k>0) sparksAt(t,1.2,cx,cy,20,[S,G,A],120); }};
    const X=i=>cx+(i-2)*w*.18-2,Y=i=>cy+Math.abs(i-2)*3;
    return {reveal:2.2,end:2.85,cues:[...F.map((f,i)=>[.22+i*.13,()=>{ SND.card(i); buzz(15); }]),...[0,1,2,3].map(i=>[1.06+i*.13,()=>SND.chime(i)]),[1.84,()=>{ SND.boom(); SND.clink(); buzz([40,20,120]); }],[2.2,()=>SND.riffle(.4)]],draw(t){
      const n=9,k=t-2.2,sw=w/n; if(k<0) veil(seg(t,0,.14),V); else for(let i=0;i<n;i++){ const d=inn(cl((k-Math.abs(i-4)*.035)/.42))*h*1.1,y=i%2?d:-d; px(i*sw,y,V,Math.ceil(sw),h); px(i*sw,i%2?y:y+h-1,G,Math.ceil(sw),1); }
      if(k<0&&t>.14) for(let i=0;i<26;i++){ const y=(rnd(i)-t*.05*(1+rnd(i+3))+1)%1*h; px(rnd(i+60)*w,y,i%4?'#2c2547':'#8a5a14',1); }
      const on=t>1.84; if(on&&k<.05){ const q=seg(t,1.84,2.2); for(let i=0;i<20;i++){ const a=i/20*TAU+t*.3; line(X(4)+Math.cos(a)*22,Y(4)+Math.sin(a)*26,X(4)+Math.cos(a)*(26+130*out(q)),Y(4)+Math.sin(a)*(26+130*out(q)),i%2?G:'#8a5a14',1,q*.7,1); } }
      F.forEach((f,i)=>{ const a=.14+i*.13,e=seg(t,a,a+.09); if(e<=0) return; const last=i===4,ft=last?1.76:1.04+i*.13,fk=seg(t,ft,ft+(last?.16:.12)),up=last?Math.sin(seg(t,1.4,1.92)*3.14)*10:0,o=k>0?inn(cl(k/.35))*h:0; put(fk>.5?f:'back',X(i),Y(i)-up-(1-e)*50+(i%2?o:-o),(1+(1-e)*1.2)*(last&&on?1.25:1),(i-2)*.05*(last&&on?0:1)+(1-e)*.5,Math.abs(1-fk*2)); sparksAt(t,a+.09,X(i),Y(i)+16,6,['#8a7fb8'],22,i*9); });
      if(k<0&&t>.2) hero(2,on?1:0,cx,h*.93-(1-out(seg(t,.2,.4)))*-30); if(on) sparksAt(t,1.84,X(4),Y(4),26,[S,G],110,7); }};
  }
  const SC={rose:samurai,luna:witch,mint:dealer};
  function play(id,tier,at){
    if(FX.calm||!SC[id]||cv) return Promise.resolve();
    cv=document.createElement('canvas'); cv.id='skillfx'; w=cv.width=Math.ceil(innerWidth/P); h=cv.height=Math.ceil(innerHeight/P); cx=R(at?at[0]/P:w/2); cy=R(at?at[1]/P:h*.42);
    g=cv.getContext('2d'); g.imageSmoothingEnabled=false; document.body.appendChild(cv); pats={};
    const s=SC[id](tier),cue=s.cues.slice().sort((a,b)=>a[0]-b[0]); let t=0,last=performance.now(),me=cv;
    return new Promise(res=>{ let open=false; const skip=()=>{ if(t<s.reveal){ t=s.reveal; cue.length=0; SND.boom(); } }; me.addEventListener('pointerdown',skip);
      const step=now=>{ t+=Math.max(0,Math.min(.05,(now-last)/1000)); last=now; while(cue.length&&cue[0][0]<=t) cue.shift()[1]();
        if(!open&&t>=s.reveal){ open=true; me.style.pointerEvents='none'; res(); }
        if(t>=s.end){ me.remove(); if(cv===me) cv=null; return; } g.clearRect(0,0,w,h); try{ s.draw(t); }catch(e){ me.remove(); cv=null; if(!open) res(); throw e; } requestAnimationFrame(step); };
      requestAnimationFrame(step); });
  }
  return {play,_scene:(id,tier,W,H)=>{ cv=document.createElement('canvas'); w=cv.width=W; h=cv.height=H; cx=W>>1; cy=R(H*.46); g=cv.getContext('2d'); g.imageSmoothingEnabled=false; const s=SC[id](tier),c=cv; cv=null; return {s,c,at(t){ g.clearRect(0,0,w,h); s.draw(t); }}; }};
})();
