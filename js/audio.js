// 효과음: 파일 없이 WebAudio로 합성한다. 첫 탭에서 켜진다.
const SND=(()=>{
  let ctx=null,out=null,noise=null,comp=null,last=0;
  let muted=false,vs=70; try{ const v=localStorage.getItem('rein_sfx_vol'); if(v!==null) vs=Math.max(0,Math.min(100,+v||0)); }catch(e){}
  const lv=()=>(vs/70)**1.4;
  try{ muted=localStorage.getItem('rein_mute')==='1'; }catch(e){}
  function wake(){
    if(!ctx){
      const AC=window.AudioContext||window.webkitAudioContext;
      if(!AC) return;
      ctx=new AC();
      out=ctx.createGain(); out.gain.value=muted?0:.5*lv();
      comp=ctx.createDynamicsCompressor();
      out.connect(comp); comp.connect(ctx.destination);
      noise=ctx.createBuffer(1,ctx.sampleRate*.5,ctx.sampleRate);
      const d=noise.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
    }
    if(ctx.state!=='running') ctx.resume().catch(()=>{});
  }
  function tone(f,t=0,len=.12,vol=.3,type='triangle',to=0){
    if(!ctx||muted) return;
    last=performance.now(); const at=ctx.currentTime+t,o=ctx.createOscillator(),g=ctx.createGain();
    o.type=type; o.frequency.setValueAtTime(f,at);
    if(to) o.frequency.exponentialRampToValueAtTime(to,at+len);
    g.gain.setValueAtTime(vol,at); g.gain.exponentialRampToValueAtTime(.001,at+len);
    o.connect(g); g.connect(out); o.start(at); o.stop(at+len);
  }
  function hiss(t,len,vol,freq){
    if(!ctx||muted) return;
    last=performance.now(); const at=ctx.currentTime+t,s=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter();
    s.buffer=noise; s.loop=true; f.type='bandpass'; f.frequency.value=freq;
    g.gain.setValueAtTime(vol,at); g.gain.exponentialRampToValueAtTime(.001,at+len);
    s.connect(f); f.connect(g); g.connect(out); s.start(at); s.stop(at+len);
  }
  const SCALE=[523,587,659,784,880,1047,1175,1319,1568,1760];
  return {
    wake,
    get last(){ return last; },
    bus(){ return ctx?{ctx,to:comp,noise}:null; },
    get muted(){ return muted; },
    get level(){ return lv(); },get vol(){ return vs; },set vol(v){ vs=Math.max(0,Math.min(100,Math.round(v))); if(out) out.gain.value=muted?0:.5*lv(); try{ localStorage.setItem('rein_sfx_vol',vs); }catch(e){} },
    toggle(){
      muted=!muted; wake();
      if(out) out.gain.value=muted?0:.5*lv();
      try{ localStorage.setItem('rein_mute',muted?'1':'0'); }catch(e){}
      return muted;
    },
    lever(){ hiss(0,.09,.5,900); tone(170,0,.16,.4,'square',70); },
    tick(){ tone(900,0,.025,.06,'square'); },
    stop(i){ tone(130+i*22,0,.13,.6,'sine',60); hiss(0,.05,.5,1800); },
    charge(sec){ tone(180,0,sec,.16,'sawtooth',900); },
    miss(){ tone(300,0,.22,.16,'triangle',150); },
    hit(i){ const f=SCALE[Math.min(i,SCALE.length-1)]; tone(f,0,.22,.3); tone(f*2,.02,.14,.12,'sine'); },
    coin(k){ tone(1200+k*900,0,.05,.09,'square'); },
    big(){ [523,659,784,1047].forEach((f,i)=>{ tone(f,i*.09,.4,.3); tone(f/2,i*.09,.4,.2,'sawtooth'); }); hiss(0,.35,.5,3000); },
    jackpot(){
      hiss(0,.5,.8,700); tone(70,0,.7,.8,'sine',35);
      [523,659,784,1047,784,1047,1319,1568].forEach((f,i)=>{ tone(f,.12+i*.12,.5,.28); tone(f*1.5,.12+i*.12,.4,.12,'sawtooth'); });
    },
    slash(i=0,v=1){ hiss(0,.07,.9*v,5200-i*500); hiss(.02,.22,.4*v,2400); tone(2600-i*240,0,.12,.1*v,'sawtooth',420); },
    // 낮은 쿵 + 높은 짝 + 여운을 겹치고, 높낮이를 매번 조금씩 바꾼다
    hitHeavy(i=0,v=1){ const r=.92+Math.random()*.16; tone((150-i*22)*r,0,.2+i*.09,.85*v,'sine',42); hiss(0,.05,.9*v,3600*r); hiss(.01,.16+i*.08,.5*v,900*r); tone(520*r,0,.04,.25*v,'square',160); },
    zap(){ tone(1500,0,.14,.18,'sawtooth',260); hiss(0,.1,.4,3000); },
    beam(s){ tone(98,0,s,.3,'sawtooth',150); tone(196,0,s,.16,'square',300); tone(1200,0,s,.05,'sine',2400); hiss(0,s,.5,1500); },
    snap(){ hiss(0,.03,1,3200); tone(1900,0,.05,.3,'square',700); },
    clink(){ tone(2960,0,.5,.12,'sine'); tone(4430,0,.35,.07,'sine'); tone(1480,0,.05,.1,'square'); },
    whoosh(){ hiss(0,.16,.5,900); hiss(.05,.18,.4,2600); },
    wind(s){ hiss(0,s,.16,500); },
    boom(){ tone(110,0,.6,.9,'sine',32); hiss(0,.3,.6,420); },
    shatter(){ tone(95,0,.7,.9,'sine',30); for(let i=0;i<9;i++){ hiss(i*.035,.12,.4,2800+i*430); tone(1900+i*310,i*.03,.18,.05,'sine'); } },
    chime(i){ const f=[659,784,988,1319][i%4]; tone(f,0,.6,.2,'sine'); tone(f*2,.03,.5,.08,'sine'); tone(f*1.5,.06,.4,.06,'triangle'); },
    star(i){ tone(2200,0,.12,.12,'sine',520); tone(784+i*110,.1,.3,.18); hiss(.1,.08,.4,1600); },
    riser(s){ tone(90,0,s,.22,'sawtooth',720); tone(180,0,s,.12,'sine',1440); },
    hush(){ tone(1760,0,.4,.06,'sine'); },
    card(i=0){ hiss(0,.045,.7,3200+i*200); tone(210+i*18,.01,.05,.22,'square',120); },
    riffle(s){ for(let t=0,i=0;t<s;t+=.045,i++) hiss(t,.03,.35,2400+i%5*300); },
    buy(){ tone(784,0,.1,.25); tone(1175,.08,.2,.25); },
    tap(){ tone(620,0,.045,.13,'square',760); hiss(0,.02,.12,4200); },
    open(){ tone(392,0,.08,.12,'square'); tone(587,.05,.1,.12,'square'); hiss(0,.09,.14,2600); },
    relic(){ [784,988,1175,1568].forEach((f,i)=>tone(f,i*.055,.26,.17)); hiss(.02,.2,.12,6000); },
    unlock(){ hiss(0,.05,.6,2400); tone(220,0,.08,.3,'square',330); [659,880,1319].forEach((f,i)=>tone(f,.09+i*.07,.3,.2)); },
    // 진화: 빛이 모이며 음이 차오르고, 새 모습이 나오면 단계만큼 큰 팡파르
    evolve(s=1.1){ tone(82,0,s,.3,'sawtooth',660); tone(164,0,s,.14,'square',1320); for(let i=0,t=0;t<s;i++){ tone(523*2**([0,3,7,10,12,15,19,22][i%8]/12)*(1+t*.35),t,.1,.09+.1*t/s,'square'); t+=.13-.075*t/s; } hiss(s*.5,s*.5,.4,4200); },
    evolved(tier=2){
      tone(65,0,1.1,.85,'sine',30); hiss(0,.5,.8,900); hiss(.02,1.1,.25,6400);
      const seq=tier>3?[[523,0],[523,.12],[523,.24],[698,.36],[880,.6],[784,.84],[1047,1.08],[1397,1.32]]:tier>2?[[440,0],[554,.13],[659,.26],[880,.42],[831,.68],[1109,.84]]:[[392,0],[523,.13],[659,.26],[784,.42],[1047,.6]];
      seq.forEach(([f,t],i)=>{ const L=i===seq.length-1?1.3:.26; tone(f,t+.1,L,.26,'square'); tone(f*1.25,t+.1,L,.12,'sawtooth'); tone(f/2,t+.1,L,.26); });
      const e=seq[seq.length-1][1]+.1; for(let i=0;i<10;i++) tone(1568*2**([0,4,7,12,16][i%5]/12),e+i*.07,.3,.05,'sine');
    },
    wheel(k=0){ tone(1500-k*500,0,.022,.13,'square'); hiss(0,.018,.3,5200); },
    curse(){ tone(196,0,1.1,.36,'sawtooth',61); tone(207,.02,1.1,.3,'sawtooth',65); tone(466,.1,.8,.1,'square',220); hiss(0,1,.4,380); [370,311,262].forEach((f,i)=>tone(f,.18+i*.2,.34,.16,'square')); },
    bless(){ [523,659,784,1047,1319,1568].forEach((f,i)=>{ tone(f,i*.06,.45,.18); tone(f*2,.03+i*.06,.3,.05,'sine'); }); hiss(0,.5,.14,7000); },
    gnaw(){ tone(150,0,.18,.24,'sawtooth',62); hiss(0,.12,.35,650); },
    execute(){ hiss(0,.1,1,5200); hiss(.05,.4,.6,1400); tone(2200,0,.16,.2,'sawtooth',140); tone(62,.1,.7,.9,'sine',28); },
    rewind(){ for(let i=0;i<7;i++) tone(1400-i*150,i*.035,.05,.13,'square'); tone(300,.26,.25,.2,'triangle',900); },
    steal(){ hiss(0,.12,.6,2600); for(let i=0;i<8;i++) tone(1175+i%3*220,.12+i*.045,.09,.12,'square'); },
    swap(){ hiss(0,.05,.6,3600); tone(660,0,.06,.16,'square',1320); tone(990,.07,.14,.16); },
    start(){ [330,440,554,659].forEach((f,i)=>tone(f,i*.08,.2,.2,'square')); tone(110,0,.4,.4); },
    deny(){ tone(160,0,.14,.3,'square',110); },
    over(){ [392,330,262,196].forEach((f,i)=>tone(f,i*.18,.35,.28)); },
  };
})();

// 진동은 안드로이드에서만 된다 (아이폰 브라우저는 지원하지 않음)
// 진동은 소리와 따로 켜고 끈다
let buzz_=true; try{ buzz_=localStorage.getItem('rein_buzz')!=='0'; }catch(e){}
const buzzOn=()=>buzz_,setBuzz=v=>{ buzz_=v; try{ localStorage.setItem('rein_buzz',v?'1':'0'); if(!v) navigator.vibrate?.(0); }catch(e){} };
function buzz(p){ if(buzz_&&navigator.vibrate) try{ navigator.vibrate(p); }catch(e){} }
