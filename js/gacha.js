// 유물: 뽑기 기계, 가방, 끼우기
const rxIco=(id,z=1)=>{ const i=RX.findIndex(x=>x.id===id); return `<i class="rxi" style="--c:${i%8};--r:${i>>3};--z:${z}"></i>`; };
const GACHA=(()=>{
  const P=2,W=150,H=150,R=Math.round,rnd=i=>{ const v=Math.sin(i*127.1+311.7)*43758.5453; return v-Math.floor(v); },cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),INK='#1a0818';
  let g=null;
  const box=(x,y,w,h,c)=>{ g.fillStyle=c; g.fillRect(R(x),R(y),R(w),R(h)); };
  const disc=(x,y,r,c)=>{ g.fillStyle=c; for(let j=-Math.ceil(r);j<=r;j++){ const w=Math.sqrt(Math.max(0,r*r-j*j)); if(w>.4) g.fillRect(R(x-w),R(y+j),R(w*2),1); } };
  function ball(x,y,r,c){ disc(x,y,r+1.5,INK); disc(x,y,r,'#f6f0ff'); g.save(); g.beginPath(); g.rect(x-r-1,y-r-1,r*2+2,r+1); g.clip(); disc(x,y,r,c); g.restore(); box(x-r,y-1,r*2,2,INK); box(x-r*.5,y-r*.7,Math.max(2,r*.35),Math.max(1,r*.25),'#ffffffc0'); }
  // 기계: 유리 돔, 몸통, 손잡이, 나오는 곳
  function machine(t,go,best){
    const sh=go>0&&go<.9?Math.sin(t*70)*1.6:0,x=75+sh; if(best>=3&&go>0){ for(let i=0;i<18;i++){ const a=i/18*6.283+t*.8; g.fillStyle=i%2?'#ffb83c30':'#fff0a030'; g.beginPath(); g.moveTo(75,52); g.lineTo(75+Math.cos(a)*150,52+Math.sin(a)*150); g.lineTo(75+Math.cos(a+.2)*150,52+Math.sin(a+.2)*150); g.fill(); } }
    disc(x,48,45,INK); disc(x,48,43,'#5c84b8'); disc(x,48,41,'#24304c');
    const bob=go>0&&go<.9; for(let r=0,i=0;r<4;r++){ const y=82-r*9,w=Math.sqrt(Math.max(0,39*39-(y-48)**2))-5,n=Math.max(1,Math.floor(w*2/11)+1); for(let k=0;k<n;k++,i++){ const j=bob?Math.sin(t*32+i*2)*3-Math.abs(Math.sin(t*17+i))*7:0; ball(x-w+(n>1?w*2*k/(n-1):w),y+j,5,GRADES[i%13===6?3:i%7===3?2:i%3===1?1:0][1]); } }
    g.fillStyle='#ffffff30'; g.fillRect(R(x-30),20,6,26); g.fillRect(R(x-22),14,4,12); box(x-34,2,68,7,INK); box(x-32,3,64,5,'#d8404c'); box(x-8,-2,16,5,'#ffdc62');
    box(x-48,86,96,56,INK); box(x-46,88,92,52,'#c83040'); box(x-46,88,92,5,'#ff7060'); box(x-46,132,92,8,'#7c1830'); box(x-52,140,104,8,INK); box(x-50,141,100,5,'#b8791f');
    box(x-40,98,30,30,INK); box(x-38,100,26,26,'#ffdc62'); g.save(); g.translate(R(x-25),113); g.rotate(R(cl(go/.7)*12)*Math.PI/6); g.fillStyle=INK; g.fillRect(-11,-4,22,8); g.fillStyle='#f4e8d0'; g.fillRect(-9,-2,18,4); g.restore(); box(x+4,102,34,28,INK); box(x+6,104,30,24,'#38101c'); box(x+6,104,30,3,'#18060c');
  }
  // 한 번 돌리는 장면. 가장 좋은 등급의 빛이 새어 나온다
  function roll(cv,best,fast){
    g=cv.getContext('2d'); g.imageSmoothingEnabled=false; const T=fast?1.1:2,c=GRADES[best][1]; let t=0,last=performance.now(),skip=false,k=0; cv.onclick=()=>skip=true; const tick=[.05,.18,.31,.44,.57,.7].map(x=>x*T);
    return new Promise(res=>{ const st=now=>{ t+=Math.min(.05,(now-last)/1000); last=now; if(skip) t=T; const go=t/T/.62; while(k<tick.length&&t>tick[k]){ SND.wheel(k/6); buzz(8); k++; }
      g.clearRect(0,0,W,H); machine(t,go,best); const f=t/T; if(f>.6){ if(k===6){ k=7; SND.whoosh(); } const q=cl((f-.6)/.16),z=cl((f-.76)/.24); if(z<=0) ball(96,104+q*14,7,c); else{ g.fillStyle=`rgba(5,3,10,${z*.7})`; g.fillRect(0,0,W,H); const sh=z>.4?Math.sin(t*80)*2*z:0; for(let i=0;i<10;i++){ const a=i/10*6.283+t*3; g.fillStyle=c; g.fillRect(R(75+Math.cos(a)*(20+z*34)),R(75+Math.sin(a)*(20+z*34)),3,3); } ball(96+(75-96)*z+sh,118+(75-118)*z,7+z*21,c); } }
      if(t>=T){ g.clearRect(0,0,W,H); res(); return; } requestAnimationFrame(st); }; g.clearRect(0,0,W,H); requestAnimationFrame(st); });
  }
  const m=()=>$('gacha'),close=then=>{ m().classList.add('hidden'); m().innerHTML=''; then?.(); };
  const cardOf=(r,big)=>`<div class="gc g${r.x.g}${r.isNew?' new':''}" style="--gc:${GRADES[r.x.g][1]}">${rxIco(r.x.id,big?3:1)}<small>${GRADES[r.x.g][0]}</small><b>${r.x.name}</b><em>${r.isNew?'새 유물!':r.back?`별조각 +${r.back}`:`Lv ${r.lv}`}</em>${big?`<p>${game.rxText(r.x.id)}</p>`:''}</div>`;
  let busy=false;
  async function pull(n,then){
    if(busy) return; const got=game.gacha(n); if(!got){ SND.deny(); toast('별조각이 모자라. 판이 끝나면 층수만큼 받아'); return; }
    busy=true; persist(); const best=Math.max(...got.map(r=>r.x.g)),el=m(); el.innerHTML='<div class="sheet gach"><canvas width="150" height="150"></canvas><div class="gout"></div></div>'; el.classList.remove('hidden');
    MUSIC.duck(n>1?7:5,.05); if(best>=3) SND.riser(1.2); if(!FX.calm) await roll(el.querySelector('canvas'),best); el.querySelector('canvas').remove(); const out=el.querySelector('.gout');
    const pop=async(r,i)=>{ const q=r.x.g; q>=3?SND.evolved(q>3?4:3):q===2?SND.unlock():q===1?SND.relic():SND.card(i%5); buzz(q>=3?[60,30,140]:q>1?40:12); };
    if(n===1){ out.innerHTML=cardOf(got[0],true); await pop(got[0],0); const [x,y]=FX.center(out.firstChild); if(best>=2){ FX.ring(x,y,260,GRADES[best][1]); FX.burst(x,y,20+best*14,GRADES[best][1],420); if(best>=3){ FX.quake(); FX.fountain(20); } } }
    else{ out.innerHTML='<div class="gten"></div>'; let fast=false; out.onclick=()=>fast=true; for(let i=0;i<got.length;i++){ out.firstChild.insertAdjacentHTML('beforeend',cardOf(got[i])); if(!fast||got[i].x.g>=3){ await pop(got[i],i); if(got[i].x.g>=2){ const [x,y]=FX.center(out.firstChild.lastChild); FX.burst(x,y,16+got[i].x.g*8,GRADES[got[i].x.g][1],300); } await delay(fast?60:got[i].x.g>=3?650:got[i].x.g===2?330:150); } } }
    const p=game.gachaPrice(1); out.insertAdjacentHTML('beforeend',`<div class="btns"><button class="again" ${game.shards<(n===1?p:GACHA_10)?'disabled':''}>한 번 더 ${ico('shard')}${n===1?p:GACHA_10}</button><button class="go">가방 보기</button></div>`); busy=false;
    out.querySelector('.again').onclick=()=>pull(n,then); out.querySelector('.go').onclick=()=>bag(then); game.save();
  }
  // 가방: 위에는 낀 세 칸, 아래는 모든 유물
  function bag(then,sel){
    const el=m(),lock=game.runSpins>0,n=RX.filter(x=>game.rx[x.id]).length,y=el.querySelector('.rxs')?.scrollTop||0; sel=sel||game.eq[0]||RX.find(x=>game.rx[x.id])?.id||'jar'; const x=RXOF(sel),lv=game.rx[sel]||0,on=game.eq.includes(sel);
    el.innerHTML=`<div class="sheet gach" role="dialog" aria-modal="true"><h2>유물 가방</h2><div class="rslots">${slots()}</div>
      <div class="rxd" style="--gc:${GRADES[x.g][1]}">${lv?rxIco(sel,2):`<span class="hid">${rxIco(sel,2)}</span>`}<div><small>${GRADES[x.g][0]}</small><b>${lv?x.name:'아직 못 뽑은 유물'}</b>${lv?`<em>Lv ${lv}${lv<RX_MAX?'':' 끝'}</em><p>${game.rxText(sel)}</p>${lv<RX_MAX?`<p class="nx">다음: ${game.rxText(sel,lv+1)}</p>`:''}`:'<p>뽑으면 효과를 볼 수 있어</p>'}</div></div>
      <button class="eqb" ${!lv||lock?'disabled':''}>${lock?'판이 시작되면 바꿀 수 없어':on?'빼기':game.eq.length>=RX_SLOTS?'자리가 없어. 하나를 먼저 빼':'끼기'}</button>
      <div class="btns two"><button class="p1">1번 뽑기 ${game.gn?ico('shard')+GACHA_1:'무료'}</button><button class="p10">10번 뽑기 ${ico('shard')}${GACHA_10}</button></div>
      <div class="rxs">${[...RX].sort((a,b)=>b.g-a.g).map(r=>`<button data-r="${r.id}" class="${game.rx[r.id]?'':'no'}${game.eq.includes(r.id)?' eq':''}" aria-pressed="${r.id===sel}" aria-label="${game.rx[r.id]?r.name:'못 뽑은 유물'}" style="--gc:${GRADES[r.g][1]}">${rxIco(r.id)}${game.rx[r.id]?`<i class="l">${game.rx[r.id]}</i>`:''}</button>`).join('')}</div>
      <p class="odds">모은 유물 ${n} / ${RX.length}</p>
      <p class="odds">가진 별조각 ${game.shards} · ${GRADES.map(q=>`${q[0]} ${q[2]}%`).join(', ')}<br>10번 안에 희귀 이상 1개, ${PITY-game.gp}번 안에 전설 이상 1개는 꼭 나와</p><button class="big-btn">닫기</button></div>`;
    el.classList.remove('hidden'); const s=el.querySelector('.rxs'); s.scrollTop=y;
    s.onclick=e=>{ const b=e.target.closest('[data-r]'); if(b){ SND.tap(); bag(then,b.dataset.r); } }; el.querySelector('.rslots').onclick=e=>{ const b=e.target.closest('[data-r]'); if(b?.dataset.r){ SND.tap(); bag(then,b.dataset.r); } };
    el.querySelector('.eqb').onclick=()=>{ if(game.equip(sel)){ on?SND.swap():SND.relic(); game.save(); bag(then,sel); } else SND.deny(); };
    el.querySelector('.p1').onclick=()=>pull(1,then); el.querySelector('.p10').onclick=()=>pull(10,then); el.querySelector('.big-btn').onclick=()=>close(()=>{ persist(); then?.(); });
  }
  const slots=()=>[0,1,2].map(i=>{ const id=game.eq[i]; return id?`<button data-r="${id}" style="--gc:${GRADES[RXOF(id).g][1]}">${rxIco(id)}<i class="l">${game.rx[id]}</i></button>`:'<button data-r="" class="e" aria-label="빈 칸">+</button>'; }).join('');
  // 다른 화면에 넣는 요약 칸
  function panel(then){ const d=document.createElement('div'); d.className='rxp'; d.innerHTML=`<div class="rslots">${slots()}</div><div class="rxl">${game.eq.length?game.eq.map(id=>`<p><b style="color:${GRADES[RXOF(id).g][1]}">${RXOF(id).name}</b> ${game.rxText(id)}</p>`).join(''):'<p>유물을 뽑아서 세 개까지 낄 수 있어. 별조각으로만 뽑아.</p>'}</div><button class="gbtn">${game.gn?`유물 뽑기 · 가방 ${ico('shard')}${game.shards}`:'첫 유물 무료로 뽑기'}</button>`; d.onclick=()=>{ if(game.spinning) return toast('릴이 멈춘 다음에 눌러줘'); SND.wake(); SND.open(); bag(then); }; return d; }
  return {bag,pull,panel};
})();
