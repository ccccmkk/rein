// 배경 음악: 파일 없이 오래된 게임기처럼 네 채널(선율, 화음, 저음, 북)로 직접 연주한다. 곡은 모두 이 게임을 위해 새로 쓴 것
const MUSIC=(()=>{
  // 한 칸이 8분음표, 한 줄이 한 마디. '-'는 길게, '.'는 쉼
  const T={
    field:{bpm:122,ch:'Dm Bb C Am Dm Bb Gm A F C Gm Dm Bb C A A',drum:'k.h.s.hhk.k.s.h.',bass:'R . R 5 . R 8 .',lead:`D5 . F5 A5 - G5 F5 E5|F5 - D5 . Bb4 C5 D5 .|E5 . G5 C6 - Bb5 G5 E5|A5 - - . E5 F5 G5 .|D5 . F5 A5 - G5 F5 E5|F5 - D5 . F5 G5 A5 .|Bb5 - A5 G5 - F5 E5 D5|C#5 - E5 - A5 - - .|A5 - C6 - F5 - A5 .|G5 - E5 . C5 D5 E5 .|D5 - G5 Bb5 - A5 G5 .|A5 - F5 . D5 - . .|Bb5 . Bb5 A5 G5 - F5 .|C6 . C6 Bb5 A5 - G5 .|A5 - C#6 - E6 - D6 C#6|A5 - - - . E5 G5 .`},
    deep:{bpm:112,ch:'Cm Ab Fm G Cm Eb Bb G Ab Bb Cm Cm Fm Fm G G',drum:'k...s..hk.h.s...',bass:'R - - 5 R - 8 -',lead:`C5 - - Eb5 - G5 - -|Ab5 - G5 - Eb5 - - .|F5 - Ab5 - C6 - Bb5 Ab5|G5 - - - B4 - D5 .|C5 - Eb5 - G5 - C6 -|Bb5 - G5 - Eb5 - - .|F5 - D5 - Bb4 - F5 -|G5 - - - - - . .|C6 - Bb5 Ab5 - Eb5 - -|D6 - C6 Bb5 - F5 - -|Eb6 - D6 C6 - G5 - -|G5 - - . C5 D5 Eb5 G5|Ab5 - - G5 F5 - C5 -|F5 - G5 - Ab5 - C6 -|B5 - - - G5 - D5 -|G5 - F5 - D5 - B4 -`},
    abyss:{bpm:136,ch:'Em C Am B Em G D B',drum:'k.hhs.h.kkh.s.hh',bass:'R R . R 8 . R 5',lead:`E5 . E5 G5 . B5 - A5|G5 - E5 . C5 - E5 .|A5 . A5 C6 . E6 - D6|B5 - - D#5 F#5 - B5 .|E6 - D6 B5 - G5 - .|D6 - B5 G5 - D5 - .|F#5 - A5 D6 - C6 A5 .|B5 - - - - - . .`},
    heaven:{bpm:128,ch:'F C Dm Bb F C Bb C Dm Am Bb F Gm Dm C C',drum:'k.h.s.h.k.hks.hh',bass:'R . 5 . 8 . 5 R',lead:`C5 F5 - A5 C6 - A5 -|G5 - E5 - C5 - - .|D5 F5 - A5 D6 - C6 -|Bb5 - - A5 G5 F5 - .|C6 - F6 - E6 D6 C6 -|G5 - C6 - E5 - - .|D6 - C6 Bb5 - F5 - -|G5 - - - C5 D5 E5 .|F6 - E6 D6 - A5 - -|C6 - A5 E5 - - - .|D6 - Bb5 F5 - D5 F5 Bb5|A5 - - - C6 - - .|Bb5 - A5 G5 - D5 G5 -|A5 - G5 F5 - D5 F5 -|G5 - - A5 Bb5 - C6 -|E5 - G5 - C6 - - .`},
    boss:{bpm:154,ch:'Dm Dm Bb C Dm Dm Gm A',drum:'k.k.s.k.k.k.s.ss',bass:'R R 8 R R 8 R 5',lead:`D5 D5 . D5 F5 . E5 D5|A5 . G#5 A5 . F5 D5 .|Bb5 . A5 Bb5 . F5 D5 .|C6 . Bb5 C6 . G5 E5 .|D6 - C6 A5 - F5 D5 .|F5 . G5 A5 . D6 - .|Bb5 . A5 G5 . D5 G5 .|A5 - C#6 - E6 - - .`},
    meadow:{bpm:126,ch:'C G Am F C G F G F C Dm G F G C C',drum:'k.h.s.h.k.hhs.h.',bass:'R . 5 . 8 . 5 .',lead:`E5 - G5 C6 - B5 G5 -|D5 - G5 B5 - A5 G5 -|C6 - B5 A5 - E5 A5 -|A5 - G5 F5 - C5 F5 -|E5 G5 C6 E6 - D6 C6 -|B5 - D6 G5 - - A5 B5|C6 - A5 F5 - A5 C6 -|B5 - - D6 G5 - - .|A5 - C6 F6 - E6 C6 -|G5 - C6 E6 - - C6 -|D6 - A5 F5 - A5 D6 -|B5 - - C6 D6 - - .|F6 - E6 C6 - A5 C6 -|D6 - B5 G5 - B5 D6 -|E6 - D6 C6 - G5 E5 -|C6 - - - . . . .`},
    beach:{bpm:118,ch:'F F Bb C F Dm Gm C',drum:'k..hs..kk.h.s.h.',bass:'R . . R 5 . 8 .',lead:`C5 . F5 . A5 - F5 A5|C6 - . A5 . F5 A5 .|Bb5 . D6 . F6 - D6 .|C6 - . G5 . E5 G5 .|A5 . C6 . F6 - C6 A5|F5 - . A5 . D6 A5 .|Bb5 . G5 . D6 - Bb5 G5|C6 - E6 - G6 - . .`},
    sakura:{bpm:108,ch:'D A Bm G D A G D',drum:'k...s.h.k.k.s...',bass:'R - 5 - 8 - 5 -',lead:`A5 - F#5 A5 B5 - A5 -|E5 - - F#5 A5 - - .|B5 - D6 B5 F#5 - B5 -|A5 - B5 - D6 - - .|F#6 - E6 D6 A5 - D6 -|E6 - - C#6 A5 - - .|B5 - D6 B5 G5 - A5 B5|A5 - F#5 - D5 - - .`},
    snow:{bpm:112,ch:'G D Em C G D C D',drum:'k...h...s...h.hh',bass:'R - 5 - 8 - 5 -',lead:`D6 B5 G5 B5 D6 - G6 -|F#6 D6 A5 D6 F#6 - - .|E6 B5 G5 B5 E6 - G6 -|E6 C6 G5 C6 E6 - - .|G6 - F#6 G6 D6 - B5 -|A5 - D6 - F#6 - E6 D6|C6 - E6 - G6 - E6 C6|D6 - - - A5 - - .`},
    // 자연 스테이지: 폭포 밀림, 황금 사막, 단풍 계곡, 산호 바다, 구름 언덕, 오로라 호수
    jungle:{bpm:128,ch:'G G C D G Em Am D',drum:'k.hsk.h.k.hsk.hh',bass:'R . R 5 . 8 5 .',lead:`G5 . B5 D6 . B5 G5 .|A5 B5 . G5 . D5 . .|E5 . G5 C6 . G5 E5 .|F#5 A5 . D6 - . . .|B5 . D6 G6 . D6 B5 .|G5 . B5 . E6 - D6 B5|C6 . A5 C6 . E6 D6 C6|A5 - F#5 . D5 . F#5 A5`},
    desert:{bpm:112,ch:'Em Em F F Em Dm F Em',drum:'k..hs.h.k.k.s.h.',bass:'R . R . 5 . R 8',lead:`E5 - F5 G#5 - A5 G#5 F5|E5 - . B5 A5 G#5 F5 E5|F5 - A5 C6 - B5 A5 G#5|A5 - - F5 - . . .|B5 - C6 B5 A5 G#5 A5 B5|A5 - F5 D5 - F5 A5 -|C6 B5 A5 G#5 F5 - A5 -|G#5 - F5 - E5 - - .`},
    maple:{bpm:104,ch:'Am F C G F Em Dm E',drum:'k...s.h.k..ks.h.',bass:'R - 5 - 8 - 5 -',lead:`A5 - C6 E6 - D6 C6 -|A5 - F5 A5 - - C6 -|G5 - E5 G5 C6 - E6 -|D6 - B5 - G5 - - .|C6 - A5 F5 - A5 C6 -|B5 - G5 E5 - G5 B5 -|A5 - F5 D5 F5 A5 - D6|B5 - G#5 - E5 - - .`},
    reef:{bpm:96,ch:'F Am Bb C Dm Am Bb C',drum:'k.....h.s...h...',bass:'R - - 5 - - 8 -',lead:`A5 - C6 - F6 - C6 -|E6 - C6 - A5 - - .|D6 - Bb5 - F5 - Bb5 D6|C6 - G5 - E5 - - .|F6 - D6 A5 - D6 F6 -|E6 - - C6 A5 - - .|Bb5 - D6 F6 - D6 Bb5 -|G5 - C6 - E6 - - .`},
    cloud:{bpm:132,ch:'D G A Bm G A D A',drum:'k.h.s.h.k.k.s.hh',bass:'R . 8 . 5 . 8 .',lead:`F#5 A5 D6 - F#6 - E6 D6|B5 - D6 G6 - F#6 E6 D6|C#6 - E6 A6 - E6 C#6 -|D6 - B5 - F#5 - - .|G5 B5 D6 - G6 - F#6 E6|E6 - C#6 A5 - C#6 E6 -|F#6 - E6 D6 A5 - D6 -|E6 - - C#6 A5 - . .`},
    aurora:{bpm:92,ch:'Em C G D Am C D Em',drum:'k.......s.....h.',bass:'R - - - 5 - 8 -',lead:`B5 - - E6 - - G6 -|E6 - C6 - G5 - - .|D6 - B5 - G5 - B5 D6|A5 - - D6 F#6 - - .|E6 - C6 - A5 - C6 E6|G6 - E6 - C6 - - .|F#6 - D6 - A5 - D6 -|B5 - - G5 E5 - - .`},
    // 스테이지마다 다른 곡: 용암 금고, 버섯 숲, 얼음 궁전, 별무덤
    lava:{bpm:116,ch:'Em F Em Dm Em F G F',drum:'k..kh.k.s..kh.ks',bass:'R R . R R . 8 5',lead:`E5 - E5 F5 - E5 - B4|C5 - - F5 E5 - C5 -|E5 - G5 F5 - E5 - D5|D5 - F5 - A5 - - .|B5 - B5 C6 - B5 - G5|A5 - F5 - C5 - F5 -|D5 - G5 - B5 - D6 -|C6 - B5 A5 - F5 - .`},
    mush:{bpm:138,ch:'G Em C D G Em Am D',drum:'k.h.s.hhk.h.s.h.',bass:'R . 5 . R . 5 .',lead:`G5 . B5 . D6 B5 . G5|E5 . G5 . B5 - . .|C6 . B5 A5 . G5 E5 .|F#5 . A5 . D5 - . .|D6 . B5 . G5 A5 B5 .|G5 . E5 . G5 - B5 .|A5 . C6 . E6 . C6 A5|D6 . A5 . F#5 - D5 .`},
    star:{bpm:100,ch:'C Am F G C Em F G',drum:'k.....h.s.....h.',bass:'R - 5 - 8 - 5 -',lead:`G5 - - C6 - - E6 -|C6 - - A5 - - E5 -|F5 - A5 - C6 - F6 -|D6 - - - B5 - G5 -|E6 - - G6 - - E6 -|B5 - - E6 - - G5 -|A5 - C6 - F6 - E6 C6|D6 - - B5 G5 - - .`},
    boss2:{bpm:164,ch:'Cm Cm Ab G Cm Eb Fm G',drum:'k.ksk.ksk.ksk.ss',bass:'R . R R . R 8 8',lead:`C6 . G5 C6 . Eb6 D6 .|C6 . G5 F#5 . G5 . .|Ab5 . C6 Eb6 - C6 Ab5 .|G5 . B5 D6 - F6 D6 .|Eb6 . D6 C6 . G5 C6 .|Bb5 . G5 Eb5 - G5 Bb5 .|C6 - Ab5 . F5 . Ab5 C6|B5 - D6 - G6 - . .`},
    over:{bpm:84,ch:'Am F C G Am F Dm E',drum:'k.....h.....h...',bass:'R - - 5 - - 8 -',lead:`A4 - - C5 E5 - - -|F5 - E5 - C5 - - .|E5 - - G5 - - E5 -|D5 - - - B4 - - .|A4 - C5 - E5 - A5 -|G5 - F5 - C5 - - .|D5 - F5 - E5 - D5 -|E5 - - - G#4 - - .`},
    limbo:{bpm:66,ch:'Am Am F E',drum:'k.k.............',bass:'R - - - - - - -',lead:`E5 - - - - - . .|. . C5 - B4 - A4 -|F4 - - - A4 - - -|G#4 - - - - - . .`},
  };
  // 한 번만 울리는 짧은 곡
  const J={
    clear:{bpm:150,ch:'F C',drum:'k.h.s.h.k.k.s.ss',bass:'R . 5 . 8 . 5 R',lead:`C5 F5 A5 C6 - A5 C6 .|E6 - - F6 - - - -`},
    boss:{bpm:148,ch:'Bb C F F',drum:'k.hhs.h.k.k.s.ss',bass:'R . R 5 8 . 5 R',lead:`Bb5 - Bb5 Bb5 - D6 F6 -|E6 - E6 C6 - E6 G6 -|A6 - - G6 - F6 - C6|F6 - - - - - - .`},
    death:{bpm:78,ch:'Am F Dm E',drum:'k.......s.......',bass:'R - - - 5 - - -',lead:`A5 - G5 E5 - - C5 -|F5 - E5 C5 - - A4 -|D5 - - C5 B4 - A4 -|G#4 - - - - - - -`},
    revive:{bpm:140,ch:'Bb C F',drum:'k.h.k.h.s.s.s.ss',bass:'R . R . 8 . 5 .',lead:`D5 F5 Bb5 D6 - Bb5 D6 -|E6 - C6 E6 - G6 - -|F6 - - - - - - .`},
    warn:{bpm:132,ch:'Dm Dm',drum:'k.k.k.k.k.k.ssss',bass:'R R R R R R R R',lead:`D6 G#5 D6 G#5 D6 G#5 D6 G#5|D5 - - - C#5 - - -`},
    doom:{bpm:124,ch:'Dm A',drum:'k...k...k.k.kkss',bass:'R - R - R R R R',lead:`D5 . D5 . F5 - E5 -|C#5 - - A4 - - - .`},
  };
  const N={C:0,'C#':1,Db:1,D:2,'D#':3,Eb:3,E:4,F:5,'F#':6,Gb:6,G:7,'G#':8,Ab:8,A:9,'A#':10,Bb:10,B:11};
  const midi=s=>N[s.slice(0,-1)]+12*(+s.slice(-1)+1),hz=m=>440*2**((m-69)/12);
  for(const t of Object.values(J)) t.once=1;
  for(const t of [...Object.values(T),...Object.values(J)]){ t.ch=t.ch.split(' '); t.lead=t.lead.split('|').map(b=>b.trim().split(/\s+/)); t.bass=t.bass.split(' '); t.bars=t.lead.length; }
  let on=true,cur=null,want=null,tr=0,tr0=0,fastk=1,vm=70,timer=0,step=0,next=0,bus=null,filt=null,wave={},tense=false; try{ const v=localStorage.getItem('rein_music_vol'); vm=v===null?(localStorage.getItem('rein_music')==='0'?0:70):Math.max(0,Math.min(100,+v||0)); }catch(e){} on=vm>0;
  let VOL=.42*(vm/70)**1.4; let duckT=0,duckV=0,jb=null; // 연출 중에 낮춘 음량은 정한 시간까지 지킨다
  function setup(){
    const b=SND.bus(); if(!b) return false; if(bus) return true; const {ctx,to}=b;
    bus=ctx.createGain(); filt=ctx.createBiquadFilter(); filt.type='lowpass'; filt.frequency.value=9000; bus.gain.value=0; bus.connect(filt); filt.connect(to);
    // 옛 게임기의 네모파: 폭을 바꾸면 음색이 달라진다
    for(const [k,d] of [['lead',.25],['arp',.125]]){ const n=24,re=new Float32Array(n),im=new Float32Array(n); for(let i=1;i<n;i++) re[i]=2/(i*Math.PI)*Math.sin(Math.PI*i*d); wave[k]=ctx.createPeriodicWave(re,im); }
    return true;
  }
  function note(ctx,f,at,len,vol,w){ const o=ctx.createOscillator(),g=ctx.createGain(); if(w==='tri') o.type='triangle'; else o.setPeriodicWave(wave[w]); o.frequency.setValueAtTime(f,at);
    if(w==='lead'&&len>.3){ o.frequency.setValueAtTime(f,at+.16); for(let i=1;i<=6;i++) o.frequency.linearRampToValueAtTime(f*(i%2?1.006:.994),at+.16+i*.045); } // 긴 음은 살짝 떤다
    g.gain.setValueAtTime(0,at); g.gain.linearRampToValueAtTime(vol,at+.006); g.gain.linearRampToValueAtTime(vol*.6,at+len*.5); g.gain.linearRampToValueAtTime(0,at+len); o.connect(g); g.connect(bus); o.start(at); o.stop(at+len+.02); }
  function drum(ctx,noise,c,at){ if(c==='.') return; const g=ctx.createGain(); g.connect(bus);
    if(c==='k'){ const o=ctx.createOscillator(); o.type='triangle'; o.frequency.setValueAtTime(150,at); o.frequency.exponentialRampToValueAtTime(42,at+.11); g.gain.setValueAtTime(.55,at); g.gain.exponentialRampToValueAtTime(.001,at+.14); o.connect(g); o.start(at); o.stop(at+.15); return; }
    const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),l=c==='s'?.13:.035; s.buffer=noise; f.type=c==='s'?'bandpass':'highpass'; f.frequency.value=c==='s'?2200:7000; g.gain.setValueAtTime(c==='s'?.42:.13,at); g.gain.exponentialRampToValueAtTime(.001,at+l); s.connect(f); f.connect(g); s.start(at,Math.random()*.3); s.stop(at+l+.01); }
  // 한 걸음은 16분음표
  function play(ctx,noise,t,i,at,d){
    const K=t.once?0:tr0,bar=(i>>4)%t.bars,q=i%16,ch=t.ch[bar%t.ch.length],minor=ch.endsWith('m'),r=N[minor?ch.slice(0,-1):ch],tri=[0,minor?3:4,7,12],swing=q%2?d*.12:0; at+=swing;
    const loop=Math.floor((i>>4)/t.bars);
    if(q%2===0){ const row=t.lead[bar],k=q>>1,s=row[k]; if(s!=='.'&&s!=='-'){ let n=1; while(k+n<8&&row[k+n]==='-') n++; const m=midi(s); note(ctx,hz(m+K),at,d*2*n*.92,.2,'lead'); if(loop%2) note(ctx,hz(m-12+K),at,d*2*n*.9,.07,'arp'); }
      const b=t.bass[k]; if(b!=='.'&&b!=='-'){ let n=1; while(k+n<8&&t.bass[k+n]==='-') n++; note(ctx,hz(36+K+r+(r<4?12:0)+(b==='5'?7:b==='8'?12:0)-(r>=9?0:0)),at,d*2*n*.85,.42,'tri'); } }
    note(ctx,hz(60+K+r+tri[[0,1,2,3,2,1,2,1][(q+bar)%8]]-(r>7?12:0)),at,d*.8,.05,'arp');
    drum(ctx,noise,t.drum[q],at); if(tense&&q%2) drum(ctx,noise,'h',at);
  }
  function tick(){
    const b=SND.bus(); if(!b||!bus) return; const {ctx,noise}=b; if(ctx.state!=='running') return;
    if(want!==cur||tr!==tr0){ cur=want; tr0=tr; step=0; next=ctx.currentTime+.08; }
    const t=T[cur]; if(!t) return; if(next<ctx.currentTime-.1) next=ctx.currentTime+.05;
    while(next<ctx.currentTime+.28){ const d=60/(t.bpm*(tense?1.08:1)*fastk)/4; play(ctx,noise,t,step,next,d); next+=d; step++; }
  }
  const live=()=>on&&!SND.muted&&!document.hidden;
  function level(v,s=.4){ if(!bus) return; const c=SND.bus().ctx,g=bus.gain; g.cancelScheduledValues(c.currentTime); g.setValueAtTime(g.value,c.currentTime); g.linearRampToValueAtTime(v,c.currentTime+s); }
  function sync(){ if(live()&&want){ if(!setup()) return; if(!timer) timer=setInterval(tick,70); level(performance.now()<duckT?duckV:VOL); tick(); } else { level(0,.15); clearInterval(timer); timer=0; } }
  document.addEventListener('visibilitychange',sync);
  return {
    T,midi,get on(){ return on; },
    // 0에서 100. 70이 처음 크기
    get vol(){ return vm; },set vol(v){ vm=Math.max(0,Math.min(100,Math.round(v))); on=vm>0; VOL=.42*(vm/70)**1.4; try{ localStorage.setItem('rein_music_vol',vm); }catch(e){} sync(); },sync,
    // 층과 상황에 맞는 곡
    scene(k,o={}){ tense=!!o.tense; const u=o.up||0; if(u!==tr){ tr=u; if(timer) level(VOL,.1); } fastk=1+Math.min(.12,(o.lap||0)*.03); if(want!==k){ want=k; if(timer) level(VOL,.1); } sync(); if(filt){ const c=SND.bus().ctx; filt.frequency.linearRampToValueAtTime(o.far?750:9000,c.currentTime+.35); } },
    // 큰 연출이 나올 때 잠깐 줄인다
    duck(sec=1.6,to=.09){ duckT=Math.max(duckT,performance.now()+sec*1000); sec=(duckT-performance.now())/1000; duckV=to; if(!timer) return; level(to,.08); clearTimeout(this._d); this._d=setTimeout(()=>timer&&level(VOL,.7),sec*1000); },
    // 짧은 곡은 효과음처럼 배경 음악을 꺼도 들린다
    jingle(k){
      const t=J[k],b=SND.bus(); if(!t||!b||SND.muted||b.ctx.state!=='running'||!setup()) return; const {ctx,to,noise}=b; if(jb){ const o=jb; o.gain.linearRampToValueAtTime(0,ctx.currentTime+.08); setTimeout(()=>o.disconnect(),200); }
      jb=ctx.createGain(); jb.gain.value=.5*SND.level; jb.connect(to); const old=bus,d=60/t.bpm/4,n=t.bars*16; bus=jb; try{ for(let i=0;i<n;i++) play(ctx,noise,t,i,ctx.currentTime+.04+i*d,d); }finally{ bus=old; } this.duck(n*d,.02); return n*d;
    },
    // 새 판이 시작되면 끝나는 노래는 접는다
    hush(){ if(jb){ const o=jb,c=SND.bus().ctx; o.gain.linearRampToValueAtTime(0,c.currentTime+.2); setTimeout(()=>o.disconnect(),300); jb=null; } duckT=0; clearTimeout(this._d); if(timer) level(VOL,.3); },
    J,_play:play,_setup(ctx,to){ bus=ctx.createGain(); bus.gain.value=VOL; bus.connect(to); for(const [k,d] of [['lead',.25],['arp',.125]]){ const n=24,re=new Float32Array(n),im=new Float32Array(n); for(let i=1;i<n;i++) re[i]=2/(i*Math.PI)*Math.sin(Math.PI*i*d); wave[k]=ctx.createPeriodicWave(re,im); } },
  };
})();
