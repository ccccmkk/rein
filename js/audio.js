// 효과음: 파일 없이 WebAudio로 합성한다. 첫 탭에서 켜진다.
const SND=(()=>{
  let ctx=null,out=null,noise=null;
  let muted=false;
  try{ muted=localStorage.getItem('rein_mute')==='1'; }catch(e){}
  function wake(){
    if(!ctx){
      const AC=window.AudioContext||window.webkitAudioContext;
      if(!AC) return;
      ctx=new AC();
      out=ctx.createGain(); out.gain.value=muted?0:.5;
      const comp=ctx.createDynamicsCompressor();
      out.connect(comp); comp.connect(ctx.destination);
      noise=ctx.createBuffer(1,ctx.sampleRate*.5,ctx.sampleRate);
      const d=noise.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
    }
    if(ctx.state!=='running') ctx.resume().catch(()=>{});
  }
  function tone(f,t=0,len=.12,vol=.3,type='triangle',to=0){
    if(!ctx||muted) return;
    const at=ctx.currentTime+t,o=ctx.createOscillator(),g=ctx.createGain();
    o.type=type; o.frequency.setValueAtTime(f,at);
    if(to) o.frequency.exponentialRampToValueAtTime(to,at+len);
    g.gain.setValueAtTime(vol,at); g.gain.exponentialRampToValueAtTime(.001,at+len);
    o.connect(g); g.connect(out); o.start(at); o.stop(at+len);
  }
  function hiss(t,len,vol,freq){
    if(!ctx||muted) return;
    const at=ctx.currentTime+t,s=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter();
    s.buffer=noise; s.loop=true; f.type='bandpass'; f.frequency.value=freq;
    g.gain.setValueAtTime(vol,at); g.gain.exponentialRampToValueAtTime(.001,at+len);
    s.connect(f); f.connect(g); g.connect(out); s.start(at); s.stop(at+len);
  }
  const SCALE=[523,587,659,784,880,1047,1175,1319,1568,1760];
  return {
    wake,
    get muted(){ return muted; },
    toggle(){
      muted=!muted; wake();
      if(out) out.gain.value=muted?0:.5;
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
    buy(){ tone(784,0,.1,.25); tone(1175,.08,.2,.25); },
    deny(){ tone(160,0,.14,.3,'square',110); },
    over(){ [392,330,262,196].forEach((f,i)=>tone(f,i*.18,.35,.28)); },
  };
})();

// 진동은 안드로이드에서만 된다 (아이폰 브라우저는 지원하지 않음)
function buzz(p){ if(!SND.muted&&navigator.vibrate) try{ navigator.vibrate(p); }catch(e){} }
