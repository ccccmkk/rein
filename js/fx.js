// 2차 직업마다 다른 작은 도트 조각. 평소 타격(fx.js)과 큰 당첨 연출(skillfx.js)이 같이 쓴다
// m: 움직임. fall 흩날림, rise 피어오름, flit 팔랑임, toss 튀어 오름, spin 돌며 날아감, puff 번짐
const JOBFX={
  sword:{c:['#eaf8ff','#8cd4ff','#3c8cff'],shot:'#8cd4ff',m:'fall',g:['.aa.','abba','.bbc','..c.']},
  oni:{c:['#ffe0a0','#ff5a4a','#b0142c'],shot:'#ff4a4a',m:'rise',g:['..b..','.bb..','.bab.','baabc','baabc','.cbc.']},
  dance:{c:['#ffffff','#90f4f0','#c49cff'],shot:'#90f4f0',m:'flit',g:['bb.bb','babab','.bcb.','cb.bc']},
  chrono:{c:['#fffbe8','#ffdc62','#40d4c8'],shot:'#80f0e4',m:'spin',g:['.bbb.','baaab','bacab','baccb','.bbb.']},
  curse:{c:['#e8ffec','#7cffa4','#ff5cc8'],shot:'#7cffa4',m:'rise',g:['.aaa.','aaaaa','acaca','aaaaa','.a.a.']},
  star:{c:['#fffbd0','#ffe468','#6cc4ff'],shot:'#ffe468',m:'fall',g:['..b..','..b..','bbabb','.bab.','.b.b.']},
  high:{c:['#fff4b0','#ffcc48','#e4384c'],shot:'#ffcc48',m:'toss',g:['.bcb.','caaac','baaab','caaac','.bcb.']},
  magic:{c:['#ffffff','#b8d8ff','#4c84ff'],shot:'#78a8ff',m:'spin',g:['bbbb','aaab','acab','aaab','bbbb']},
  saint:{c:['#ffffff','#fff0b0','#ffc83c'],shot:'#ffe9a0',m:'fall',g:['..a','.ab','aab','ab.','b..']},
  asura:{c:['#fff0a0','#ff943c','#d83818'],shot:'#ff943c',m:'rise',g:['...c.','.c.b.','.bbbc','cbabb','cbaab','.cbc.']},
  sage:{c:['#ffffff','#9ce4ff','#3c8ce0'],shot:'#9ce4ff',m:'spin',g:['..b..','.bab.','baaab','.bab.','..c..']},
  night:{c:['#ffffff','#c89cff','#5c2ca0'],shot:'#c89cff',m:'flit',g:['c...c','bc.cb','bbabb','.bbb.','..c..']},
  empress:{c:['#fff8d0','#ffd23c','#dc3448'],shot:'#ffd23c',m:'toss',g:['b.b.b','bbabb','bcbcb','bbbbb']},
  phantom:{c:['#ffffff','#c8d8ff','#7c5ce0'],shot:'#d8e4ff',m:'puff',g:['aaaa','abca','acba','aaaa']},
  bloom:{c:['#ffffff','#ffb8d8','#f060a0'],shot:'#ffb8d8',m:'fall',g:['.bb.b','babbb','.bcb.','bbbab','b.bb.']},
  cosmos:{c:['#ffffff','#a0b8ff','#7c5ce0'],shot:'#a0b8ff',m:'spin',g:['....c','.bbc.','bacb.','.cbb.','c....']},
  fate:{c:['#ffffff','#ffe27a','#28c8b0'],shot:'#ffe27a',m:'toss',g:['.bcb.','bc.cb','c.a.c','bc.cb','.bcb.']},
  thief:{c:['#ecd8ff','#9c60e0','#4a2080'],shot:'#c49cff',m:'puff',g:['.bb.','baab','baac','.cc.']},
};
{ // 진화 갈래 직업들: [색 셋], 움직임, 조각 모양
  const G={flake:['b.b.b','.bab.','baaab','.bab.','b.b.b'],leaf:['..bb','.bab','bab.','cb..'],bolt:['..bb','.bb.','bbbb','..a.','.a..'],moon:['.bb.','bb..','ba..','bb..','.bb.'],ghost:['.aa.','aaaa','acca','aaaa','a.a.'],sun:['b.b.b','.bbb.','bbabb','.bbb.','b.b.b'],eye:['.bbb.','baaab','bacab','baaab','.bbb.'],tail:['..aa','.bba','.bb.','bb..'],gem:['.bb.','baab','bbcb','.cb.','..c.'],scythe:['.bbb','bb..','b...','c...','c...'],sword:['..a','.ab','aab','ab.','b..'],coin:JOBFX.high.g,card:JOBFX.magic.g,wing:JOBFX.dance.g,flame:JOBFX.oni.g,skull:JOBFX.curse.g,clock:JOBFX.chrono.g,star:JOBFX.sage.g};
  for(const [id,c,m,g] of [
    ['swordgod',['#ffffff','#9cd0ff','#ffd860'],'fall','sword'],['frost',['#ffffff','#bcf0ff','#6cc4ec'],'fall','flake'],['blizzard',['#ffffff','#a8ecff','#2c80b8'],'fall','flake'],['wargod',['#e0f8ff','#6cc0ff','#2c68e8'],'rise','flame'],['reaper',['#ffffff','#c0a4ff','#5c3c9c'],'spin','scythe'],['yama',['#fff0b0','#f070d0','#7c1c94'],'spin','scythe'],['papillon',['#ffffff','#94e0ff','#a060e0'],'flit','wing'],['gale',['#f0fff4','#8ce8a8','#38a868'],'spin','leaf'],['raijin',['#fffce0','#ffe050','#f09818'],'toss','bolt'],
    ['warp',['#fffbe8','#a0f0e4','#28a8a4'],'spin','clock'],['eternal',['#ffffff','#ffe9a0','#28b0a0'],'spin','clock'],['seer',['#ffffff','#ffb0d8','#a084f0'],'puff','eye'],['oracle',['#fff8d0','#ffc060','#b050e0'],'fall','sun'],['abyss',['#d8fffa','#5cf0e4','#6c34d0'],'rise','moon'],['necro',['#f0fff8','#8ce8b8','#1cb868'],'rise','ghost'],['lich',['#ffffff','#90fff8','#20a0a8'],'rise','ghost'],['moon',['#ffffff','#fff2a8','#b4ccf0'],'fall','moon'],['eclipse',['#fff4c0','#ffa040','#7a2010'],'spin','sun'],
    ['midas',['#fff8d0','#ffd23c','#dc9c2c'],'toss','coin'],['gambler',['#ffffff','#ff6c7c','#382c50'],'spin','card'],['dream',['#ffffff','#f4c4f0','#a0c8ff'],'flit','wing'],['jester',['#fff0a0','#ff6c7c','#5484ec'],'toss','gem'],['grand',['#fff8d0','#ffd868','#6c94e0'],'spin','star'],['shade',['#e4fffa','#8cfff0','#1c5458'],'puff','moon'],['nightlord',['#ffffff','#ffc484','#f04c62'],'flit','tail'],['pirate',['#fff0c0','#ffa850','#c84c28'],'toss','gem'],['corsair',['#fff8d0','#7cb0ff','#dc9c2c'],'toss','coin']]) JOBFX[id]={c,m,g:G[g],shot:c[1]};
}
// 파티클, 충격파, 빛, 당첨선. 그릴 것이 있을 때만 돈다.
const FX=(()=>{
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  const cv=document.getElementById('fx'),g=cv.getContext('2d');
  const P=2,sheet=new Image(); sheet.src='img/sprites.png?v=77';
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
    wfx(o,k){ WFX.draw(g,dot,P,o,k); },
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
    glyph(o,k,dt){ // 직업 도트 조각
      o.vy+=o.grav*dt; o.vx*=.97; o.x+=o.vx*dt; o.y+=o.vy*dt; const J=o.J,t=o.t; let x=o.x,y=o.y; if(J.m==='flit') y+=Math.sin(t*22+o.s)*9; if(J.m==='fall') x+=Math.sin(t*7+o.s)*9;
      if(k>.75&&Math.floor(t*24)&1) return; const w=J.m==='spin'||J.m==='flit'?[1,.6,.2,.6][Math.floor(t*14+o.s)%4]:1,z=P*(J.m==='puff'?1+k*1.6:1),W=J.g[0].length;
      J.g.forEach((r,j)=>[...r].forEach((v,i)=>{ if(v!=='.'){ g.fillStyle=J.c[v.charCodeAt()-97]; dot(x+(i-W/2)*z*w,y+(j-J.g.length/2)*z,Math.ceil(z)); } }));
    },
    light(o,k){
      const r=o.r*(1-k); g.fillStyle=o.color; // 디더로 번지는 빛
      for(let y=-r;y<r;y+=P*2) for(let x=-r;x<r;x+=P*2){ const d=Math.hypot(x,y)/r; if(d<.45||(d<1&&((x+y)/P/2&1))) if(((x-y)/P/2&1)===0) dot(o.x+x,o.y+y,P); }
    },
    shot(o,k){
      const e=k*k,x=o.x+(o.tx-o.x)*e,y=o.y+(o.ty-o.y)*e-Math.sin(k*3.14)*40;
      g.fillStyle=o.color||'#ffd93c'; dot(x,y,P*4); g.fillStyle='#fff'; dot(x+P,y+P,P*2);
      if(Math.random()<.7) items.push({kind:'spark',t:0,x,y,vx:0,vy:0,grav:0,r:3,color:o.color||'#f07d18',life:.18});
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
    job(x,y,id,count=5){ const J=JOBFX[id]; if(!J) return; const [gr,vy]={fall:[140,-60],rise:[-160,-50],flit:[-30,-40],toss:[700,-260],spin:[180,-90],puff:[-60,-20]}[J.m];
      for(let i=0;i<n(count);i++) add({kind:'glyph',J,s:i*2,x:x+(Math.random()-.5)*46,y:y+(Math.random()-.5)*40,vx:(Math.random()-.5)*150,vy:vy*(.6+Math.random()*.8),grav:gr,life:.55+Math.random()*.35}); },
    shot(a,b,done,color){ if(calm.matches) return done(); add({kind:'shot',color,x:a[0],y:a[1],tx:b[0],ty:b[1],done,life:.26}); },
    wep(x,y,id,t=0){ if(!calm.matches) add({kind:'wfx',x,y,id,tr:t,life:WFX.life(id)}); },
    line(pts){ add({kind:'line',pts,life:.8}); },
    fountain(count){ for(let i=0;i<n(count);i++) setTimeout(()=>add({kind:'coin',x:W/2+(Math.random()-.5)*90,y:H*.66,vx:(Math.random()-.5)*620,vy:-560-Math.random()*620,grav:1250,r:15+Math.random()*9,a:Math.random()*6,va:5+Math.random()*9,life:2.4}),i*14); },
    rain(count){ for(let i=0;i<n(count);i++) setTimeout(()=>add({kind:'coin',x:Math.random()*W,y:-20,vx:(Math.random()-.5)*60,vy:120+Math.random()*260,grav:700,r:14+Math.random()*10,a:Math.random()*6,va:4+Math.random()*8,life:2.6}),i*26); },
    quake(){ if(calm.matches) return; document.body.classList.remove('quake'); void document.body.offsetWidth; document.body.classList.add('quake'); setTimeout(()=>document.body.classList.remove('quake'),360); },
    clear(){ items=[]; },
  };
})();
