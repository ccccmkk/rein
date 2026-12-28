// 파티클, 충격파, 빛, 당첨선. 그릴 것이 있을 때만 돈다.
const FX=(()=>{
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  const cv=document.getElementById('fx'),g=cv.getContext('2d');
  const P=2,sheet=new Image(); sheet.src='img/sprites.png';
  const COIN=SPRITES.indexOf('coin');
  const dot=(x,y,s)=>g.fillRect(Math.round(x/P)*P,Math.round(y/P)*P,s,s);
  let W=0,H=0,items=[],raf=0,last=0;
  function size(){
    // 1/3 해상도로 그리고 CSS가 픽셀을 살려 키운다
    W=innerWidth;H=innerHeight;cv.width=Math.ceil(W/P);cv.height=Math.ceil(H/P);g.setTransform(1/P,0,0,1/P,0,0);g.imageSmoothingEnabled=false;
  }
  addEventListener('resize',size); size();
  function add(o){ if(items.length<420) items.push({t:0,...o}); if(!raf){ last=performance.now(); raf=requestAnimationFrame(loop); } }
  function loop(now){
    const dt=Math.max(0,Math.min(.04,(now-last)/1000)); last=now;
    g.clearRect(0,0,W+P,H+P);
    items=items.filter(o=>(o.t+=dt)<o.life);
    for(const o of items){ const k=o.t/o.life; g.save(); draw[o.kind](o,k,dt); g.restore(); }
    raf=items.length?requestAnimationFrame(loop):0;
    if(!raf) g.clearRect(0,0,W+P,H+P);
  }
  const draw={
    spark(o,k,dt){
      o.vy+=o.grav*dt; o.vx*=.985; o.x+=o.vx*dt; o.y+=o.vy*dt;
      g.fillStyle=k<.3?'#fff':o.color; dot(o.x,o.y,k<.35?P*3:k<.7?P*2:P);
    },
    coin(o,k,dt){
      o.vy+=o.grav*dt; o.x+=o.vx*dt; o.y+=o.vy*dt; o.a+=o.va*dt;
      if(o.y>H-14&&o.vy>0&&!o.b){ o.vy*=-.42; o.b=1; }
      // 네 장짜리 회전: 폭을 단계로 줄인다
      const w=[1,.72,.28,.72][Math.floor(Math.abs(o.a))%4]*o.r*2,h=o.r*2;
      if(k>.88&&Math.floor(o.t*20)&1) return;
      if(sheet.complete) g.drawImage(sheet,COIN%8*32,(COIN>>3)*32,32,32,Math.round((o.x-w/2)/P)*P,Math.round((o.y-h/2)/P)*P,w,h);
    },
    ring(o,k){
      const r=o.r*(1-(1-k)**3),n=Math.max(12,Math.round(r/6)); // 먼지 고리: 덩어리마다 크기가 다르고 흩어진다
      for(let i=0;i<n;i++){ const q=(i*7%5)/5,z=P*Math.max(1,Math.round((4-q*2)*(1-k))),d=r+q*14*k; g.fillStyle=k<.25?'#fff':i%3?o.color:'#fff2c0'; dot(o.x+Math.cos(i/n*6.283)*d,o.y+Math.sin(i/n*6.283)*d,z); }
    },
    light(o,k){
      const r=o.r*(1-k); g.fillStyle=o.color; // 디더로 번지는 빛
      for(let y=-r;y<r;y+=P*2) for(let x=-r;x<r;x+=P*2){ const d=Math.hypot(x,y)/r; if(d<.45||(d<1&&((x+y)/P/2&1))) if(((x-y)/P/2&1)===0) dot(o.x+x,o.y+y,P); }
    },
    shot(o,k){
      const e=k*k,x=o.x+(o.tx-o.x)*e,y=o.y+(o.ty-o.y)*e-Math.sin(k*3.14)*40;
      g.fillStyle='#ffd93c'; dot(x,y,P*4); g.fillStyle='#fff'; dot(x+P,y+P,P*2);
      if(Math.random()<.7) items.push({kind:'spark',t:0,x,y,vx:0,vy:0,grav:0,r:3,color:'#f07d18',life:.18});
      if(k>.9&&!o.hit){ o.hit=1; o.done(); }
    },
    line(o,k){
      const n=Math.min(1,k*4)*(o.pts.length-1),i=Math.floor(n);
      if(k>.7&&Math.floor(o.t*24)&1) return; g.lineCap='square';
      const path=()=>{ g.beginPath(); g.moveTo(...o.pts[0]); for(let j=1;j<=i;j++) g.lineTo(...o.pts[j]);
        if(i<o.pts.length-1){ const a=o.pts[i],b=o.pts[i+1],f=n-i; g.lineTo(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f); } g.stroke(); };
      g.strokeStyle='#8f1d2e'; g.lineWidth=12; path(); g.strokeStyle='#ffd93c'; g.lineWidth=6; path();
    },
  };
  const n=c=>calm.matches?0:c;
  return {
    get calm(){ return calm.matches; },
    center(el){ const b=el.getBoundingClientRect(); return [b.left+b.width/2,b.top+b.height/2]; },
    burst(x,y,count=16,color='#ffd23c',speed=330){
      for(let i=0;i<n(count);i++){ const a=Math.random()*6.283,v=speed*(.3+Math.random()*.9);
        add({kind:'spark',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,grav:520,r:2+Math.random()*3,color,life:.4+Math.random()*.5}); }
    },
    dust(x,y,w){ for(let i=0;i<n(7);i++) add({kind:'spark',x:x+(Math.random()-.5)*w,y,vx:(Math.random()-.5)*150,vy:-40-Math.random()*90,grav:420,r:2,color:'#a98be8',life:.3+Math.random()*.2}); },
    ring(x,y,r=200,color='#ffe9a0'){ if(!calm.matches) add({kind:'ring',x,y,r,color,life:.55}); },
    light(x,y,r=260,color='#ffcf5a'){ add({kind:'light',x,y,r:calm.matches?r*.6:r,color,life:.45}); },
    shot(a,b,done){ if(calm.matches) return done(); add({kind:'shot',x:a[0],y:a[1],tx:b[0],ty:b[1],done,life:.26}); },
    line(pts){ add({kind:'line',pts,life:.8}); },
    fountain(count){ for(let i=0;i<n(count);i++) setTimeout(()=>add({kind:'coin',x:W/2+(Math.random()-.5)*90,y:H*.66,vx:(Math.random()-.5)*620,vy:-560-Math.random()*620,grav:1250,r:15+Math.random()*9,a:Math.random()*6,va:5+Math.random()*9,life:2.4}),i*14); },
    rain(count){ for(let i=0;i<n(count);i++) setTimeout(()=>add({kind:'coin',x:Math.random()*W,y:-20,vx:(Math.random()-.5)*60,vy:120+Math.random()*260,grav:700,r:14+Math.random()*10,a:Math.random()*6,va:4+Math.random()*8,life:2.6}),i*26); },
    quake(){ if(calm.matches) return; document.body.classList.remove('quake'); void document.body.offsetWidth; document.body.classList.add('quake'); setTimeout(()=>document.body.classList.remove('quake'),360); },
    clear(){ items=[]; },
  };
})();
