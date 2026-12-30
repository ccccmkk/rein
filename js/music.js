// 배경 음악: 파일 없이 브라우저가 직접 연주한다. 곡은 모두 이 게임을 위해 새로 쓴 것
const MUSIC=(()=>{
  // 짧게 되풀이하는 곡: 한 칸이 8분음표, 한 줄이 한 마디. '-'는 길게, '.'는 쉼
  const T={
    over:{bpm:84,ch:'Am F C G Am F Dm E',drum:'k.....h.....h...',bass:'R - - 5 - - 8 -',lead:`A4 - - C5 E5 - - -|F5 - E5 - C5 - - .|E5 - - G5 - - E5 -|D5 - - - B4 - - .|A4 - C5 - E5 - A5 -|G5 - F5 - C5 - - .|D5 - F5 - E5 - D5 -|E5 - - - G#4 - - .`},
    limbo:{bpm:66,ch:'Am Am F E',drum:'k.k.............',bass:'R - - - - - - -',lead:`E5 - - - - - . .|. . C5 - B4 - A4 -|F4 - - - A4 - - -|G#4 - - - - - . .`},
  };
  // ── 노래: 전주, 절, 후렴이 있는 긴 곡. 가락은 음계의 몇 번째 음인지로 적는다 (1은 으뜸음, 8은 한 옥타브 위, +는 반음 올림, r은 쉼)
  // 마디마다 맨 앞 글자가 리듬이다. 숫자는 16분음표 길이
  const RH={a:[3,3,2,4,4],b:[4,2,2,4,4],c:[6,2,4,4],d:[8,8],e:[12,4],f:[2,2,2,2,4,4],g:[3,3,2,8],h:[16],i:[4,4,4,4],j:[2,2,4,2,2,4],k:[6,6,4],l:[3,3,3,3,4],m:[8,4,4],o:[3,1,4,3,1,4],p:[2,2,2,2,2,2,2,2],q:[10,2,2,2],s:[3,3,4,2,4],t:[6,2,8],u:[4,4,8],v:[3,3,2,2,2,4]};
  // ch: 마디마다 화음 (음계의 몇 번째, M은 장화음, h는 반 마디씩). dr: 북 모양, ba: 베이스 모양, ar: 분산화음 모양, tone: 가락 음색
  const S={
    meadow:{key:'C',bpm:128,dr:'pop',ba:'drive',ar:'up',tone:'bright',
      A:['1 5 6 3 4 1 2 5','a 5 3 5 8 7|c 7 5 2 5|a 8 6 8 10 9|c 9 7 5 3|a 4 6 8 9 8|c 8 5 3 5|f 4 5 6 8 6 4|g 5 7 9 9'],
      B:['4 5 3 6 4 5 1 1','c 8 9 10 11|b 9 8 7 9 5|c 7 8 9 10|b 10 9 8 6 8|c 8 9 10 11|a 12 11 9 7 9|t 8 9 10|d 8 r']},
    field:{key:'Dm',bpm:124,dr:'pop',ba:'drive',ar:'up',tone:'bright',
      A:['1 6 3 7 1 6 4 5M','a 5 4 3 5 8|c 8 6 3 6|a 7 5 3 5 7|c 9 7 4 2|a 3 4 5 8 9|c 10 8 6 8|f 8 7 6 4 6 8|g 7+ 9 7+ 5'],
      B:['6 7 1 1 6 7 3 5M','b 10 9 8 10 13|b 11 9 7 9 11|c 10 9 8 5|j 5 8 10 9 8 5|b 10 9 8 10 13|a 14 13 11 9 11|c 10 12 10 7|u 9 7+ 5']},
    beach:{key:'F',bpm:116,dr:'latin',ba:'bossa',ar:'skip',tone:'soft',
      A:['1 6 2 5 1 6 4 5','l 5 3 5 8 7|g 6 8 10 8|l 6 4 6 9 8|g 7 5 9 7|l 8 7 5 3 5|g 6 8 10 12|l 11 10 8 6 8|t 9 8 7'],
      B:['4 3 2 1 4 3 2 5','s 8 10 11 10 8|g 7 5 7 9|s 6 8 9 8 6|g 5 3 5 8|s 8 10 11 13 11|g 10 9 7 5|f 6 8 9 11 9 8|d 9 7']},
    mush:{key:'G',bpm:138,dr:'bounce',ba:'oom',ar:'skip',tone:'pluck',
      A:['1 4 1 5 1 4 5 1','o 5 5 8 7 6 5|o 6 6 8 4 5 6|o 5 5 3 4 5 8|i 7 5 9 r|o 8 8 10 9 8 7|o 6 8 11 10 9 8|v 7 9 11 10 9 7|u 8 5 8'],
      B:['6 3 4 1 6 3 2 5','b 8 6 8 10 8|b 7 5 7 9 7|f 6 8 11 10 8 6|g 5 8 10 8|b 10 8 10 13 10|b 9 7 9 12 9|f 11 9 8 6 9 11|d 9 5']},
    sakura:{key:'D',bpm:104,dr:'ballad',ba:'long',ar:'harp',tone:'flute',
      A:['4 5 3 6 2 5 1 1','c 8 6 5 6|c 7 5 2 5|c 7 9 10 9|t 8 6 8|c 9 8 6 4|b 5 7 9 11 9|q 10 9 8 9|e 8 5'],
      B:['4 5 3 6 4 5 1 1','m 13 11 10|m 12 9 11|m 10 9 7|c 8 10 13 12|m 11 10 8|c 9 11 12 14|e 15 12|d 12 10']},
    jungle:{key:'G',bpm:130,dr:'tribal',ba:'synco',ar:'skip',tone:'pluck',
      A:['1 1 4 1 1 6 4 5','s 5 8 10 9 8|g 5 6 8 5|s 6 8 11 10 8|g 10 9 8 5|s 8 10 12 10 8|g 10 9 8 6|s 11 10 8 6 8|t 9 7 5'],
      B:['4 5 1 6 4 5 1 5','l 11 11 10 8 6|l 12 11 9 7 9|v 10 12 10 9 8 5|g 6 8 10 13|l 11 11 13 11 8|l 12 12 14 12 9|u 15 12 10|d 9 7']},
    desert:{key:'Em',bpm:112,dr:'tribal',ba:'synco',ar:'harp',tone:'reed',
      A:['1 1 6 7 1 4 6 5M','c 5 6 5 3|j 5 4 3 2 3 1|c 6 8 10 8|j 9 8 7 6 7 4|c 8 9 10 8|j 11 10 8 6 8 4|c 6 7+ 8 10|u 9 7+ 5'],
      B:['6 7 1 1 4 7 3 5M','a 10 8 10 13 12|a 11 9 11 14 12|f 12 10 9 8 7 8|g 5 8 10 12|a 11 13 11 8 6|a 11 9 7 9 11|c 10 12 10 7|g 9 7+ 5 5']},
    maple:{key:'Am',bpm:100,dr:'ballad',ba:'long',ar:'harp',tone:'flute',
      A:['1 6 3 7 4 1 2 5M','c 5 3 5 8|c 8 6 3 6|c 7 5 3 7|t 9 7 4|c 8 6 4 6|c 5 8 10 8|c 9 8 6 4|e 7+ 5'],
      B:['6 7 1 3 4 7 3 5M','m 13 12 10|m 11 9 7|c 12 10 8 5|m 10 9 7|c 11 13 11 8|c 9 11 14 11|e 12 10|u 9 7+ 9']},
    reef:{key:'F',bpm:92,dr:'half',ba:'long',ar:'wave',tone:'bell',
      A:['1 5 6 4 1 5 4 5','c 5 8 10 12|m 11 9 7|c 10 8 6 8|m 11 10 8|c 12 10 8 5|m 9 11 7|c 8 10 11 13|e 12 9'],
      B:['4 1 5 6 4 1 2 5','e 15 13|m 12 10 8|m 14 12 11|m 13 10 8|c 11 13 15 13|m 12 10 5|c 11 9 8 6|d 7 9']},
    lava:{key:'Em',bpm:132,dr:'rock',ba:'eighth',ar:'gate',tone:'saw',
      A:['1 1 6 7 1 1 4 5M','a 1 1 3 5 4|a 3 1 3 5 8|a 6 6 8 10 8|a 7 7 9 11 9|a 8 8 7 5 3|a 5 5 8 10 8|a 8 6 8 11 10|g 9 7+ 5 9'],
      B:['6 7 1 3 6 7 1 5M','b 13 12 10 8 10|b 11 9 11 14 11|b 12 10 8 10 12|g 14 12 10 7|b 13 12 10 13 15|b 14 11 9 11 14|t 15 12 10|u 9 7+ 5']},
    snow:{key:'G',bpm:108,dr:'half',ba:'long',ar:'wave',tone:'bell',
      A:['1 3 4 1 6 3 4 5','b 5 3 5 8 7|m 7 5 3|b 6 4 6 8 6|m 5 3 5|b 8 6 8 10 9|m 9 7 5|b 8 6 8 11 10|e 9 7'],
      B:['4 5 3 6 2 5 1 5','c 13 11 10 8|c 12 11 9 7|c 10 9 7 5|c 8 10 13 10|c 11 9 8 6|c 7 9 11 12|m 10 8 5|d 7 9']},
    cloud:{key:'D',bpm:136,dr:'pop',ba:'drive',ar:'up',tone:'bright',
      A:['1 4 5 1 6 4 5 5','v 5 6 8 5 6 8|c 11 10 8 6|v 7 9 11 7 9 11|t 12 10 8|v 8 10 13 8 10 13|c 11 13 11 8|a 12 11 9 7 9|e 9 5'],
      B:['4 5 6 3 4 5 1 1','a 13 13 11 8 11|a 12 12 14 12 9|a 13 12 10 8 10|g 9 10 12 7|a 11 13 15 13 11|a 14 12 11 9 12|t 15 12 15|d 12 10']},
    aurora:{key:'Em',bpm:88,dr:'half',ba:'long',ar:'wave',tone:'bell',
      A:['1 6 3 7 1 6 4 5','e 5 8|m 10 8 6|e 7 10|m 9 7 4|e 8 12|m 13 10 8|m 11 8 6|e 9 7'],
      B:['6 7 1 1 6 7 3 5M','m 13 15 13|m 14 11 9|e 12 10|t 8 10 12|m 15 13 10|m 11 14 16|e 14 12|u 12 9 7+']},
    star:{key:'C',bpm:96,dr:'half',ba:'long',ar:'wave',tone:'bell',
      A:['4 5 3 6 4 5 1 1','m 6 8 11|m 9 7 5|m 7 9 12|m 10 8 6|m 11 10 8|c 9 11 12 14|e 12 10|e 8 5'],
      B:['4 5 3 6 2 5 1 5','c 13 15 13 11|c 12 14 12 9|c 10 12 14 12|m 13 10 8|c 9 11 13 11|c 12 9 11 14|e 15 12|d 9 7']},
    deep:{key:'Cm',bpm:110,dr:'half',ba:'eighth',ar:'harp',tone:'reed',
      A:['1 6 4 5M 1 3 7 5M','c 1 3 5 8|c 8 6 5 3|c 4 6 8 11|d 9 7+|c 8 10 12 10|c 9 7 5 3|c 4 7 9 11|u 9 7+ 5'],
      B:['6 7 1 1 4 7 3 5M','m 13 10 8|m 14 11 9|c 12 10 8 10|m 12 15 12|m 11 13 11|m 9 11 14|c 12 10 9 7|d 9 7+']},
    abyss:{key:'Em',bpm:138,dr:'rock',ba:'eighth',ar:'gate',tone:'saw',
      A:['1 6 4 5M 1 3 7 5M','v 8 8 10 12 10 8|a 8 6 8 10 13|v 11 11 13 11 8 6|g 7+ 9 12 9|v 12 12 10 8 10 12|a 14 12 10 7 10|v 9 9 11 14 11 9|g 12 9 7+ 5'],
      B:['6 7 1 3 6 7 1 5M','c 15 13 10 13|c 14 11 9 11|c 12 15 12 10|c 14 12 10 7|c 13 15 17 15|c 16 14 11 14|t 15 12 15|u 12 9 7+']},
    heaven:{key:'F',bpm:132,dr:'pop',ba:'drive',ar:'up',tone:'bright',
      A:['1 5 6 3 4 1 2 5','c 8 5 8 10|a 9 7 5 7 9|c 10 8 6 10|a 9 7 5 7 9|c 8 6 8 11|a 10 8 5 8 10|f 11 9 8 6 8 9|e 9 12'],
      B:['4 5 3 6 4 5 1 1','b 15 13 11 13 15|b 14 12 9 12 14|b 12 10 7 10 12|c 13 12 10 8|b 11 13 15 13 11|b 12 14 16 14 12|t 15 12 15|d 17 15']},
    boss:{key:'Dm',bpm:156,dr:'metal',ba:'gallop',ar:'gate',tone:'saw',
      A:['1 1 6 7 1 1 4 5M','v 1 1 5 4 3 1|v 3 3 5 8 7 5|v 6 6 8 10 8 6|v 7 7 9 11 9 7|v 8 8 12 10 8 5|v 10 10 8 5 8 10|v 11 11 13 11 8 11|j 9 7+ 9 12 9 7+'],
      B:['6 7 1 5M 6 7 3 5M','c 13 12 10 8|c 14 12 11 9|c 15 12 10 8|u 9 7+ 12|c 13 15 13 10|c 14 16 14 11|t 17 14 12|p 9 7+ 5 7+ 9 12 9 12']},
    // 무한의 탑: 한 음씩 밟고 올라가는 가락. 50층마다 조가 올라간다
    tower:{key:'Am',bpm:144,dr:'rock',ba:'gallop',ar:'harp',tone:'reed',
      A:['1 6 3 7 1 6 4 5M','p 1 2 3 5 3 5 8 7|c 6 8 10 8|p 3 5 7 8 7 8 10 9|c 9 7 11 9|p 5 8 9 10 9 10 12 10|c 13 10 8 6|p 4 6 8 11 8 11 13 11|u 12 9 7+'],
      B:['6 7 1 1 4 7 3 5M','b 13 12 13 15 13|b 14 13 14 16 14|c 17 15 12 10|j 12 10 8 5 8 10|b 11 13 15 13 11|b 14 11 14 16 14|c 17 14 12 10|p 9 7+ 9 12 9 12 14 16']},
    boss2:{key:'Cm',bpm:166,dr:'metal',ba:'gallop',ar:'gate',tone:'saw',
      A:['1 1 6 5M 1 3 4 5M','j 8 7 8 5 8 10|j 10 9 8 5 3 5|j 8 6 8 10 8 6|j 7+ 5 7+ 9 7+ 5|j 12 10 8 5 8 10|j 14 12 10 7 10 12|j 11 8 11 13 11 8|u 9 7+ 9'],
      B:['6 7 5M 1 4 7 3 5M','a 13 13 15 13 10|a 14 14 11 9 11|a 12 9 7+ 9 12|g 15 12 10 8|a 11 13 15 13 11|a 14 16 14 11 9|b 14 12 10 12 14|j 12 9 7+ 9 12 14']},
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
  // 노래를 마디 단위로 펴 둔다: 전주 4, 절 8, 절 8, 후렴 8, 후렴 8, 간주 4, 절 8, 후렴 8 (한 바퀴 56마디)
  const FORM=[['I',4,0],['A',8,1],['A',8,2],['B',8,3],['B',8,4],['I',4,2],['A',8,2],['B',8,4]];
  for(const t of Object.values(S)){
    const minor=t.key.endsWith('m'),sc=minor?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11],root=N[minor?t.key.slice(0,-1):t.key],base=60+root+(t.key==='C'&&t.dr==='pop'?12:0);
    const pit=x=>{ const m=/^(\d+)(\+?)$/.exec(x),d=+m[1]-1; return base+sc[d%7]+12*Math.floor(d/7)+(m[2]?1:0); },deg=(x,k)=>{ const d=+x.replace('+','')-1+k; return d<0?null:base+sc[d%7]+12*Math.floor(d/7); };
    const sec=k=>{ const ch=t[k][0].split(' ').map(c=>{ const d=+c[0]-1,q=[0,2,4].map(z=>sc[(d+z)%7]+12*Math.floor((d+z)/7)+(c[1]&&z===2?1:0)); return q.map(v=>v+root); }); // 화음 세 음
      const mel=t[k][1].split('|').map((b,i)=>{ const p=b.trim().split(/\s+/),R=RH[p[0]]; let at=0; return R.map((l,j)=>{ const n=p[j+1],o=n==='r'?null:{at,l,m:pit(n),h:n.endsWith('+')?null:[-2,-3,-5].map(z=>deg(n,z)).find(v=>v!==null&&ch[i].some(c=>(v-c)%12===0))??null}; at+=l; return o; }).filter(Boolean); }); return {ch,mel}; };
    const A=sec('A'),B=sec('B'),bars=[]; for(const [k,n,lv] of FORM) for(let i=0;i<n;i++){ const q=k==='B'?B:A; bars.push({ch:q.ch[i],mel:k==='I'?[]:q.mel[i],lv,first:i===0,last:i===n-1,intro:k==='I'}); }
    t.song=bars; t.bars=bars.length;
  }
  let on=true,cur=null,want=null,tr=0,tr0=0,fastk=1,vm=70,timer=0,step=0,next=0,bus=null,filt=null,wave={},tense=false; try{ const v=localStorage.getItem('rein_music_vol'); vm=v===null?(localStorage.getItem('rein_music')==='0'?0:70):Math.max(0,Math.min(100,+v||0)); }catch(e){} on=vm>0;
  let VOL=.34*(vm/70)**1.4; let duckT=0,duckV=0,jb=null; // 연출 중에 낮춘 음량은 정한 시간까지 지킨다
  function setup(){
    const b=SND.bus(); if(!b) return false; if(bus) return true; const {ctx,to}=b;
    bus=ctx.createGain(); space(ctx); filt=ctx.createBiquadFilter(); filt.type='lowpass'; filt.frequency.value=9000; bus.gain.value=0; bus.connect(filt); filt.connect(to);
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
  const kr=(...ps)=>{ for(const p of ps) try{ p.automationRate='k-rate'; }catch(e){} }; // 덜 촘촘히 계산해서 폰에서도 가볍게
  // ── 노래용 악기. 소리마다 겹친 발진기, 여닫는 필터, 메아리를 쓴다
  let echo=null,room=null;
  function space(ctx){ // 메아리와 작은 홀의 울림
    echo=ctx.createGain(); const d=ctx.createDelay(1.5),fb=ctx.createGain(),lp=ctx.createBiquadFilter(),o=ctx.createGain(); echo.d=d; d.delayTime.value=.33; fb.gain.value=.34; lp.type='lowpass'; lp.frequency.value=2600; o.gain.value=.3; echo.connect(d); d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(o); o.connect(bus);
    room=ctx.createConvolver(); const n=Math.floor(ctx.sampleRate*.9),b=ctx.createBuffer(1,n,ctx.sampleRate); for(let c=0;c<1;c++){ const a=b.getChannelData(c); for(let i=0;i<n;i++) a[i]=(Math.random()*2-1)*(1-i/n)**3.2; } room.buffer=b; const w=ctx.createGain(); w.gain.value=.16; room.connect(w); w.connect(bus);
  }
  // [파형, 겹친 소리의 어긋남(센트), 필터 시작, 필터 끝, 서서히 커지는 시간, 유지, 떨림, 세기]
  const TONE={bright:['lead',9,5200,2600,.008,.72,1,.25],soft:['triangle',6,4200,2400,.015,.8,1,.24],flute:['sine',5,5000,3500,.04,.9,1,.19],bell:['sine',0,9000,5000,.004,.25,0,.4],saw:['sawtooth',12,4200,1700,.006,.75,1,.24],reed:['arp',7,3000,1700,.02,.8,1,.33],pluck:['lead',6,5200,900,.004,.18,0,.34]};
  function voice(ctx,m,at,len,k,vol=1,wet=.5){
    const [w,det,f0,f1,att,sus,vib,g0]=TONE[k],g=ctx.createGain(),f=ctx.createBiquadFilter(),v=g0*vol,end=at+len; f.type='lowpass'; kr(f.frequency,f.Q,f.gain,f.detune); f.Q.value=.8; f.frequency.setValueAtTime(f0,at); f.frequency.exponentialRampToValueAtTime(f1,at+Math.max(.08,len*.7));
    for(const c of det?[-det,det]:[0,0]){ const o=ctx.createOscillator(); if(wave[w]) o.setPeriodicWave(wave[w]); else o.type=w; kr(o.frequency,o.detune); const hzv=hz(m); o.frequency.setValueAtTime(hzv,at); o.detune.value=c;
      if(vib&&len>.32){ for(let t=at+.2,i=1;t<end;t+=.05,i++) o.frequency.linearRampToValueAtTime(hzv*(i%2?1.005:.995),t); } o.connect(f); o.start(at); o.stop(end+.12); if(!det) break; }
    if(k==='bell'){ const o=ctx.createOscillator(),q=ctx.createGain(); o.frequency.value=hz(m)*3.01; q.gain.setValueAtTime(v*.28,at); q.gain.exponentialRampToValueAtTime(.0005,at+.35); o.connect(q); q.connect(bus); q.connect(echo); o.start(at); o.stop(at+.4); }
    const hold=k==='bell'||k==='pluck'; g.gain.setValueAtTime(0,at); g.gain.linearRampToValueAtTime(v,at+att); if(hold) g.gain.exponentialRampToValueAtTime(Math.max(.001,v*sus*.25),at+Math.max(att+.05,Math.min(len,.9))); else g.gain.linearRampToValueAtTime(v*sus,at+Math.max(att+.02,len*.6)); g.gain.linearRampToValueAtTime(0,end+.09);
    f.connect(g); g.connect(bus); const e=ctx.createGain(); e.gain.value=wet; g.connect(e); e.connect(echo); e.connect(room);
  }
  function pick(ctx,m,at,len,vol){ const o=ctx.createOscillator(),g=ctx.createGain(); o.setPeriodicWave(wave.arp); kr(o.frequency,o.detune); o.frequency.value=hz(m); g.gain.setValueAtTime(vol,at); g.gain.exponentialRampToValueAtTime(.001,at+len+.06); o.connect(g); g.connect(bus); g.connect(echo); o.start(at); o.stop(at+len+.08); }
  function pad(ctx,ns,at,len,vol){ const g=ctx.createGain(),f=ctx.createBiquadFilter(); f.type='lowpass'; kr(f.frequency,f.Q,f.gain,f.detune); f.frequency.setValueAtTime(700,at); f.frequency.linearRampToValueAtTime(1500,at+len*.5); f.frequency.linearRampToValueAtTime(800,at+len); g.gain.setValueAtTime(0,at); g.gain.linearRampToValueAtTime(vol,at+.12); g.gain.setValueAtTime(vol,at+len-.12); g.gain.linearRampToValueAtTime(0,at+len+.12);
    for(const [j,m] of ns.entries()) for(const c of j?[j*7-10]:[-6,6]){ const o=ctx.createOscillator(); o.type='sawtooth'; o.frequency.value=hz(m); o.detune.value=c; o.connect(f); o.start(at); o.stop(at+len+.15); } f.connect(g); g.connect(bus); g.connect(room); }
  function low(ctx,m,at,len,vol){ const g=ctx.createGain(),f=ctx.createBiquadFilter(); f.type='lowpass'; kr(f.frequency,f.Q,f.gain,f.detune); f.frequency.setValueAtTime(1100,at); f.frequency.exponentialRampToValueAtTime(280,at+.16); g.gain.setValueAtTime(0,at); g.gain.linearRampToValueAtTime(vol,at+.006); g.gain.linearRampToValueAtTime(vol*.7,at+len*.7); g.gain.linearRampToValueAtTime(0,at+len+.02);
    for(const [t,q,x] of [['sawtooth',1,.45],['sine',1,1]]){ const o=ctx.createOscillator(),a=ctx.createGain(); o.type=t; kr(o.frequency,o.detune); o.frequency.value=hz(m)*q; a.gain.value=x; o.connect(a); a.connect(t==='sine'?g:f); o.start(at); o.stop(at+len+.05); } f.connect(g); g.connect(bus); }
  function hit(ctx,noise,c,at,v=1){
    const g=ctx.createGain(); g.gain.value=.72; g.connect(bus); const nz=(type,fq,vol,len,wet)=>{ const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),q=ctx.createGain(); s.buffer=noise; s.loop=len>.4; f.type=type; kr(f.frequency,f.Q,f.gain,f.detune); f.frequency.value=fq; q.gain.setValueAtTime(vol*v,at); q.gain.exponentialRampToValueAtTime(.001,at+len); s.connect(f); f.connect(q); q.connect(g); if(wet) q.connect(room); s.start(at,Math.random()*.2); s.stop(at+len+.02); },dr=(a,b,vol,len,t='sine')=>{ const o=ctx.createOscillator(),q=ctx.createGain(); o.type=t; o.frequency.setValueAtTime(a,at); o.frequency.exponentialRampToValueAtTime(b,at+len*.7); q.gain.setValueAtTime(vol*v,at); q.gain.exponentialRampToValueAtTime(.001,at+len); o.connect(q); q.connect(g); o.start(at); o.stop(at+len+.02); };
    if(c==='k'){ dr(165,46,.62,.2); nz('highpass',3000,.06,.012); } if(c==='s'){ dr(230,150,.22,.1,'triangle'); nz('bandpass',2400,.34,.16,1); nz('highpass',5200,.12,.1); } if(c==='h') nz('highpass',8200,.07,.035); if(c==='H') nz('highpass',7600,.08,.16);
    if(c==='c') nz('highpass',5200,.2,1.3,1); if(c==='t') dr(190,90,.34,.2); if(c==='T') dr(130,62,.38,.24); if(c==='r'){ dr(820,780,.07,.04,'triangle'); nz('bandpass',3200,.05,.03); } if(c==='x') nz('bandpass',6500,.05,.045);
  }
  // 북 모양 (한 마디 16칸). 같은 칸에 여러 소리
  const DR={pop:['k...|..h.|k.h.|..h.','k..k..k...k.....','....s.......s...','h.hhh.hhh.hhh.hh'],
    rock:['','k.k...k.k.k...k.','....s.......s..s','h.h.h.h.h.h.h.h.'],metal:['','k.kkk.kkk.kkk.kk','....s.......s...','h.h.h.h.h.h.h.h.'],latin:['','k..k..k.k..k..k.','....r..r..r.r...','x.xxx.xxx.xxx.xx'],
    bounce:['','k.......k.......','....s.......s...','h..hh..hh..hh..h'],ballad:['','k.......k.k.....','....s.......s...','h...h...h...h...'],tribal:['','k..T..k.k..T..T.','....s..t....s.t.','x.x.x.x.x.x.x.xx'],half:['','k.........k.....','........s.......','h...h...h...h.h.']};
  const BA={drive:[[0,3,0],[3,3,0],[6,2,1],[8,3,0],[11,3,0],[14,2,2]],bossa:[[0,6,0],[6,2,1],[8,6,1],[14,2,0]],oom:[[0,3,0],[8,3,1]],long:[[0,10,0],[10,6,1]],synco:[[0,3,0],[3,3,0],[6,4,2],[10,2,1],[12,4,0]],eighth:[0,2,4,6,8,10,12,14].map((a,i)=>[a,2,i===7?1:0]),gallop:[0,2,3,4,6,7,8,10,11,12,14,15].map((a,i)=>[a,a%4===0?2:1,i>9?1:0])};
  const AR={up:[0,1,2,3,2,1,2,3],skip:[0,2,1,2,3,2,1,2],harp:[0,1,2,3,4,3,2,1],wave:[0,2,4,3,2,3,1,2],gate:[0,0,2,0,0,3,0,2]};
  function song(ctx,noise,t,i,at,d){
    const b=t.song[(i>>4)%t.bars],q=i%16,K=tr0,lv=b.lv,c=b.ch,full=lv>=3,sw=t.dr==='bounce'&&q%2?d*.22:0; at+=sw; if(q===0&&echo) echo.d.delayTime.setTargetAtTime(Math.min(1.2,d*3),at,.02);
    const near=(m,lo)=>{ while(m<lo) m+=12; while(m>=lo+12) m-=12; return m; };
    for(const n of b.mel) if(n.at===q){ const len=d*n.l*.94; voice(ctx,n.m+K,at,len,t.tone,1); if(full&&n.h&&n.l>1) voice(ctx,n.h+K,at,len,'soft',lv>3?.6:.45,.3); if(lv>3) voice(ctx,n.m+K+(n.m>81?-12:12),at,len,'flute',.22,.6); }
    if(b.solo) return;
    if(q===0){ const ns=c.map((m,j)=>near(m+K,j?55:52)); pad(ctx,ns,at,d*16,(t.dr==='metal'||t.dr==='rock'?.012:.02)*(lv?full?1.15:.9:1.1)); if(b.first&&lv) hit(ctx,noise,'c',at,full?1:.6); }
    const ap=AR[t.ar]; if(q%(t.dr==='half'||t.dr==='ballad'?2:1)===0&&!(full&&t.ar!=='gate'&&q%2)){ const k=ap[(t.dr==='half'||t.dr==='ballad'?q/2:q)%8],m=near(c[k%3]+K,60)+12*Math.floor(k/3); pick(ctx,m,at,d*1.6,(b.intro?.075:.042)*(q%4?1:1.25)); }
    if(!(b.intro&&lv===0&&(i>>4)%t.bars<2)) for(const [a,l,w] of BA[t.ba]) if(a===q){ const r0=near(c[0]+K,36),m=r0+(w===1?(c[2]-c[0]):w===2?12:0); low(ctx,m,at,d*l*.9,.22); }
    if(b.last&&q>=8&&lv<4+1&&!b.intro){ const F='s.s.t.tt'[q-8]; if(q===8&&t.dr!=='half') hit(ctx,noise,'k',at); if(F&&F!=='.') hit(ctx,noise,q>13?'T':F,at,.8); }
    else if(b.intro&&lv===0){ if((i>>4)%t.bars>=2&&q%4===0) hit(ctx,noise,'h',at,1.3); if(b.last&&q>=12) hit(ctx,noise,'s',at,.4+.15*(q-12)); }
    else{ const [,k,s2,h]=DR[t.dr]; if(k[q]!=='.') hit(ctx,noise,k[q],at,q%4?.75:1); if(s2[q]!=='.') hit(ctx,noise,s2[q],at); if(h[q]!=='.'&&(lv>1||q%4===0||q%4===2)) hit(ctx,noise,full&&q%8===6?'H':h[q],at,q%4===2?1.2:.8); }
    if(tense&&q%2) hit(ctx,noise,'h',at,1.2);
  }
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
    const t=S[cur]||T[cur]; if(!t) return; if(next<ctx.currentTime-.1) next=ctx.currentTime+.05;
    while(next<ctx.currentTime+.28){ const d=60/(t.bpm*(tense?1.08:1)*fastk)/4; (t.song?song:play)(ctx,noise,t,step,next,d); next+=d; step++; }
  }
  const live=()=>on&&!SND.muted&&!document.hidden;
  function level(v,s=.4){ if(!bus) return; const c=SND.bus().ctx,g=bus.gain; g.cancelScheduledValues(c.currentTime); g.setValueAtTime(g.value,c.currentTime); g.linearRampToValueAtTime(v,c.currentTime+s); }
  function sync(){ if(live()&&want){ if(!setup()) return; if(!timer) timer=setInterval(tick,70); level(performance.now()<duckT?duckV:VOL); tick(); } else { level(0,.15); clearInterval(timer); timer=0; } }
  document.addEventListener('visibilitychange',sync);
  return {
    T,S,midi,get on(){ return on; },
    // 0에서 100. 70이 처음 크기
    get vol(){ return vm; },set vol(v){ vm=Math.max(0,Math.min(100,Math.round(v))); on=vm>0; VOL=.34*(vm/70)**1.4; try{ localStorage.setItem('rein_music_vol',vm); }catch(e){} sync(); },sync,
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
    J,_play:play,_song:song,_setup(ctx,to){ bus=ctx.createGain(); bus.gain.value=VOL; bus.connect(to); space(ctx); for(const [k,d] of [['lead',.25],['arp',.125]]){ const n=24,re=new Float32Array(n),im=new Float32Array(n); for(let i=1;i<n;i++) re[i]=2/(i*Math.PI)*Math.sin(Math.PI*i*d); wave[k]=ctx.createPeriodicWave(re,im); } },
  };
})();
