// 채팅. 전체 채팅은 대결 서버의 방송만 써서 어디에도 저장하지 않는다. 그래서 지금 접속한 사람에게만 보인다.
// 개별 채팅은 서버에 남는다. 로그인이 없는 게임이라 기기마다 만든 비밀 열쇠를 확인하는 함수(chat_*)로만 읽고 쓴다.
const CHAT=(()=>{
  // main.js보다 먼저 읽히는 파일이라 저장소를 직접 다룬다
  const store={get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } },set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }};
  const MAX=200,rpc=(f,a)=>sbFetch('rpc/chat_'+f,{method:'POST',body:JSON.stringify(a)});
  const load=(k,d)=>{ try{ return JSON.parse(store.get(k))||d; }catch(e){ return d; } };
  const all=[],flood={}; let me='',state='',threads=[],msgs=[],older=false,view='all',box=null,dotAll=0,lastSend=0,seenUnread=null,busy=false,draft={};
  let mute=load('rein_mute',[]); if(!Array.isArray(mute)) mute=[];
  const hex=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>b.toString(16).padStart(2,'0')).join('');
  const key=()=>{ const m=load('rein_ck',{}); if(!m[playerNick]){ m[playerNick]=hex(24); store.set('rein_ck',JSON.stringify(m)); } return m[playerNick]; };
  const el=(t,c,x)=>{ const e=document.createElement(t); if(c) e.className=c; if(x!==undefined) e.textContent=x; return e; };
  const btn=(c,x,f)=>{ const b=el('button',c,x); b.type='button'; b.onclick=f; return b; };
  const clock=d=>d.toLocaleTimeString('ko-KR',{hour:'numeric',minute:'2-digit'}),day=d=>d.toLocaleDateString('ko-KR',{year:d.getFullYear()===new Date().getFullYear()?undefined:'numeric',month:'long',day:'numeric',weekday:'short'}),same=(a,b)=>a.toDateString()===b.toDateString();
  const people=()=>{ const s=new Map(); for(const p of Object.values(DUEL.net.people())) if(p.id!==DUEL.net.cid&&p.nick!==playerNick) s.set(p.nick,p); return [...s.values()]; };

  // ── 개별 채팅 연결
  async function start(){
    if(DEMO||!playerNick||!synced||busy) return; busy=true;
    try{ if(me!==playerNick||state!=='ok'){ const nick=playerNick; if(me!==nick){ threads=[]; msgs=[]; seenUnread=null; } const r=await rpc('open',{p_nick:nick,p_key:key()}); if(nick!==playerNick) return; me=nick; state=typeof r==='string'?r:'off'; }
      if(state==='ok') await refresh(); else if(view==='dm') draw(); }finally{ busy=false; }
  }
  const unread=()=>threads.reduce((a,t)=>a+(t.blocked?0:+t.unread||0),0);
  async function refresh(){
    const r=await rpc('threads',{p_key:key()}); if(!Array.isArray(r)) return; const was=JSON.stringify(threads); threads=r; const u=unread();
    if(seenUnread!==null&&u>seenUnread&&!box){ const t=threads.find(x=>x.unread&&!x.blocked); if(t) pop(t.nick,t.body,'@'+t.nick); } seenUnread=u; badge();
    if(!box||was===JSON.stringify(threads)) return; if(view==='dm') draw(); else if(view.startsWith('@')&&threads.some(t=>t.nick===view.slice(1)&&t.unread)) read();
  }
  async function read(more){
    const w=view.slice(1); if(state!=='ok') return; const r=await rpc('read',{p_key:key(),p_with:w,p_before:more?msgs[0]?.id??null:null}); if(view!=='@'+w||!box) return;
    if(!Array.isArray(r)){ if(!msgs.length) hint('불러오지 못했어. 잠깐 뒤에 다시 열어 줘'); return; }
    if(more){ msgs=[...r,...msgs]; older=r.length===50; } else { const first=r[0]?.id??0,keep=msgs.filter(m=>m.id<first); if(!keep.length) older=r.length===50; msgs=[...keep,...r]; }
    const t=threads.find(x=>x.nick===w); if(t) t.unread=0; seenUnread=unread(); badge(); draw(more);
  }
  setInterval(()=>{ if(!document.hidden) start(); },45000); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) start(); });
  // 방송으로 온 것
  function recv(ev,q){
    const p=DUEL.net.people()[q.from]; if(!p||p.nick===playerNick) return;
    if(ev==='c_dm'&&q.to===DUEL.net.cid) return void start();
    if(ev!=='c_all'||typeof q.t!=='string'||mute.includes(p.nick)) return; const now=Date.now(),f=flood[q.from]=(flood[q.from]||[]).filter(t=>now-t<10000); if(f.length>=6) return; f.push(now);
    const t=q.t.trim().slice(0,MAX); if(t) add({nick:p.nick,hero:p.hero,t,at:new Date()});
  }
  function add(m){ all.push(m); if(all.length>100) all.shift(); if(box&&view==='all') draw(); else if(!m.mine){ dotAll++; badge(); if(box) tabs(); else if(!quiet) pop(m.nick,m.t,'all'); } }
  // 알림 띠: 누르면 그 대화가 열린다. 개별 채팅은 더 오래, 진동과 함께
  let quiet=store.get('rein_chat_quiet')==='1',popT=0;
  function pop(nick,text,to){
    document.getElementById('chat-pop')?.remove(); clearTimeout(popT); const dm=to!=='all',b=btn(dm?'dm':'','',()=>{ b.remove(); open(to); }); b.id='chat-pop'; b.setAttribute('role','status');
    b.append(el('em','',dm?'개별':'전체'),el('b','',nick),el('span','',text)); document.body.appendChild(b); if(dm){ SND.chime(1); SND.chime(3); buzz([40,60,40]); } else SND.tap(); popT=setTimeout(()=>b.remove(),dm?8000:4500);
  }
  function badge(){ for(const b of document.querySelectorAll('#chat-btn,.chat-open')) mark(b); }
  function mark(b){ const u=unread(); b.querySelector('.cn')?.remove(); if(u||dotAll) b.appendChild(el('i','cn'+(u?'':' all'),(u||dotAll)>99?'99+':u||dotAll)); b.setAttribute('aria-label',u?`채팅, 안 읽은 메시지 ${u}개`:dotAll?`채팅, 전체 채팅 새 글 ${dotAll}개`:'채팅'); }

  // ── 보내기
  async function send(t){
    t=t.trim().slice(0,MAX); if(!t) return false; const now=Date.now();
    if(view==='all'){ if(!DUEL.net.ready()) return hint('아직 연결 중이야. 잠깐 뒤에 다시 보내 줘'),false; if(now-lastSend<1500) return hint('조금만 천천히 보내 줘'),false; lastSend=now; DUEL.net.say(undefined,'c_all',{t}); add({nick:playerNick,hero:game.hero?game.look:null,t,at:new Date(),mine:true}); return true; }
    const w=view.slice(1),r=await rpc('send',{p_key:key(),p_to:w,p_body:t});
    if(r!=='ok'){ hint({slow:'너무 빨리 보냈어. 30초쯤 쉬었다가 보내 줘',blocked:'차단한 사이라서 보낼 수 없어',none:`${w}님은 아직 채팅을 쓸 수 없어. 새 버전으로 한 번 접속해야 해`,locked:'이 기기에서는 채팅이 잠겨 있어'}[r]||'못 보냈어. 인터넷을 확인하고 다시 보내 줘'); SND.deny(); return false; }
    for(const p of people()) if(p.nick===w) DUEL.net.say(p.id,'c_dm'); await read(); refresh(); return true;
  }
  const hint=t=>{ const h=box?.querySelector('.ch-hint'); if(h){ h.textContent=t; clearTimeout(hint.t); hint.t=setTimeout(()=>{ h.textContent=''; },4000); } };
  async function block(nick,on){ mute=on?[...new Set([...mute,nick])]:mute.filter(x=>x!==nick); store.set('rein_mute',JSON.stringify(mute)); if(on) for(let i=all.length;i--;) if(all[i].nick===nick) all.splice(i,1); if(state==='ok'){ await rpc('block',{p_key:key(),p_nick:nick,p_on:on}); await refresh(); } toast(on?`${nick}님을 차단했어`:`${nick}님 차단을 풀었어`); badge(); draw(); }

  // ── 화면
  function open(v='all'){
    document.getElementById('chat-pop')?.remove();
    if(DEMO) return toast('체험판에서는 채팅을 쓸 수 없어'); if(!playerNick) return; SND.wake(); SND.open();
    if(!box){ box=el('div','modal'); box.id='chat'; box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); box.setAttribute('aria-label','채팅');
      box.innerHTML='<div class="sheet"><div class="ch-top"><div class="qtabs"></div><button type="button" class="ch-x" aria-label="채팅 닫기">✕</button></div><div class="ch-sub"></div><div class="ch-list" aria-live="polite"></div><p class="ch-hint" role="status"></p><form class="ch-in"><input maxlength="200" autocomplete="off" enterkeyhint="send" aria-label="메시지"><button class="go">보내기</button></form></div>';
      document.body.appendChild(box); box.querySelector('.ch-x').onclick=close; box.onclick=e=>{ if(e.target===box) close(); };
      const f=box.querySelector('form'),i=f.querySelector('input'); let on=false; i.oninput=()=>{ draft[view]=i.value; }; f.onsubmit=async e=>{ e.preventDefault(); if(on||!i.value.trim()) return; on=true; const at=view,t=i.value; try{ if(await send(t)){ draft[at]=''; if(view===at) i.value=''; SND.tap(); } }finally{ on=false; } if(view===at) i.focus(); };
      visualViewport?.addEventListener('resize',fit); visualViewport?.addEventListener('scroll',fit); fit(); }
    go(v); start();
  }
  let last='all'; // 마지막으로 보던 대화
  function close(){ last=view.startsWith('?')?'all':view; box?.remove(); box=null; view='all'; visualViewport?.removeEventListener('resize',fit); visualViewport?.removeEventListener('scroll',fit); SND.tap(); }
  function fit(){ const v=visualViewport; if(!box) return; box.classList.toggle('half',WATCH.on&&(!v||v.height>innerHeight*.75)); if(v){ box.style.top=v.offsetTop+'px'; box.style.height=v.height+'px'; const l=box.querySelector('.ch-list'); l.scrollTop=l.scrollHeight; } }
  function go(v){ if(v!==view) msgs=[]; view=v; older=false; if(v==='all'){ dotAll=0; badge(); } hint(''); draw(); if(v.startsWith('@')) read(); }
  function tabs(){ const q=box.querySelector('.qtabs'),u=unread(); q.replaceChildren(...[['all','전체',dotAll],['dm','개별',u]].map(([k,t,n])=>{ const b=btn('',t,()=>{ SND.tap(); go(k); }); b.setAttribute('aria-pressed',k==='all'?view==='all':view!=='all'); if(n) b.appendChild(el('i','cn',n>99?'99+':n)); return b; })); }
  const stamp=(L,d,prev)=>{ if(!prev||!same(prev,d)) L.appendChild(el('p','ch-day',day(d))); };
  function bubble(m,at,who,extra){ const r=el('div','cm'+(m.mine?' me':'')); if(who) r.appendChild(who); const l=el('div','cb'); l.appendChild(el('p','',m.t??m.body)); l.appendChild(el('time','',(extra?extra+' ':'')+clock(at))); r.appendChild(l); return r; }
  function draw(more){
    if(!box) return; tabs(); const L=box.querySelector('.ch-list'),S=box.querySelector('.ch-sub'),F=box.querySelector('form'),I=F.querySelector('input'),end=L.scrollHeight-L.scrollTop-L.clientHeight<60||L.dataset.v!==view,back=L.scrollHeight-L.scrollTop; const kept=L.scrollTop;
    if(L.dataset.v!==view) I.value=draft[view]||''; L.dataset.v=view; L.replaceChildren(); S.replaceChildren(); F.hidden=view==='dm'||view.startsWith('?')||(view.startsWith('@')&&state!=='ok');
    if(view==='all'){
      const P=people(); S.appendChild(el('span','',DUEL.net.ready()?`접속 중 ${P.length+1}명`:'연결하는 중...')); const qb=btn('ch-p',quiet?'알림 꺼짐':'알림 켜짐',()=>{ quiet=!quiet; store.set('rein_chat_quiet',quiet?'1':'0'); SND.tap(); draw(); hint(quiet?'전체 채팅 알림을 껐어. 개별 채팅 알림은 계속 와':'전체 채팅 알림을 켰어'); }); qb.setAttribute('aria-pressed',!quiet); S.appendChild(qb); for(const p of P.slice(0,30)) S.appendChild(btn('ch-p',p.nick,()=>{ SND.tap(); go('?'+p.nick); }));
      I.placeholder='접속한 모두에게'; if(!all.length) L.appendChild(el('p','ch-none','지금 접속한 사람끼리만 보이는 채팅이야. 저장하지 않아서 게임을 끄면 사라져. 이름을 누르면 개별 채팅을 보낼 수 있어.'));
      let prev=null; for(const m of all){ stamp(L,m.at,prev); const same1=prev&&prev.nick===m.nick; prev=m.at; prev.nick=m.nick; const who=m.mine||same1?null:btn('ch-who',m.nick,()=>{ SND.tap(); go('?'+m.nick); }); L.appendChild(bubble(m,m.at,who)); }
    } else if(view==='dm'){
      if(state==='locked') return lock(L); if(state!=='ok'){ L.appendChild(el('p','ch-none',state==='none'?'기록이 서버에 저장되면 바로 쓸 수 있어. 한 번 돌리고 잠깐 기다려 줘.':'연결하는 중...')); return; }
      if(!threads.length) L.appendChild(el('p','ch-none','아직 나눈 대화가 없어. 전체 채팅의 이름이나 랭킹의 기록 창에서 시작할 수 있어. 여기 대화는 서버에 남아.'));
      for(const t of threads){ const d=new Date(t.at),b=btn('ch-t','',()=>{ SND.tap(); go('@'+t.nick); }),h=el('span','h'); h.append(el('b','',t.nick)); if(DUEL.online(t.nick)) h.append(el('i','on','접속 중')); h.append(el('time','',same(d,new Date())?clock(d):day(d))); const s=el('span','s'); s.append(el('span','',t.blocked?'차단함':(t.mine?'나: ':'')+t.body)); if(t.unread&&!t.blocked) s.append(el('i','cn',t.unread>99?'99+':t.unread)); b.append(h,s); L.appendChild(b); }
      L.appendChild(btn('ch-link','다른 기기에서도 이 대화 보기',async()=>{ const c=await rpc('link_make',{p_key:key()}); if(!c) return hint('번호를 못 만들었어. 다시 눌러 줘'); await ask({title:'다른 기기 잇기',text:`새 기기에서 같은 닉네임으로 들어가 채팅의 개별 탭을 열고 이 번호를 넣어 줘. 10분 동안 한 번만 쓸 수 있어. 다른 사람에게는 알려 주지 마.  ${c}`,ok:'확인',cancel:'닫기'}); }));
    } else if(view.startsWith('?')){
      const n=view.slice(1),off=mute.includes(n); S.append(btn('ch-p','← 뒤로',()=>go('all')),el('b','',n)); L.append(btn('ch-act','개별 채팅 보내기',()=>{ SND.tap(); go('@'+n); }),btn('ch-act','기록 보기',async()=>{ const r=(await getLeaderboard())?.find?.(x=>x.nickname===n); if(!r) return hint('기록을 못 찾았어'); close(); showProfile(r); }),btn('ch-act bad',off?'차단 풀기':'차단하기',()=>block(n,!off)),el('p','ch-none','차단하면 이 사람의 전체 채팅이 안 보이고, 서로 개별 채팅을 보낼 수 없어.'));
    } else {
      const n=view.slice(1),off=!!threads.find(t=>t.nick===n)?.blocked||mute.includes(n); S.append(btn('ch-p','← 뒤로',()=>go('dm')),el('b','',n),el('span','',DUEL.online(n)?'접속 중':''),btn('ch-p r',off?'차단 풀기':'차단',()=>block(n,!off)));
      if(state==='locked') return lock(L); I.placeholder=`${n}에게`; if(older) L.appendChild(btn('ch-more','이전 대화 더 보기',()=>read(true))); if(!msgs.length) L.appendChild(el('p','ch-none','둘만 보는 대화야. 서버에 남으니까 비밀번호나 연락처는 적지 마.'));
      let prev=null; const last=msgs.findLast(m=>m.mine&&m.seen); for(const m of msgs){ const d=new Date(m.at); stamp(L,d,prev); prev=d; L.appendChild(bubble(m,d,null,m===last?'읽음':'')); }
    }
    L.scrollTop=more?L.scrollHeight-back:end?L.scrollHeight:kept;
  }
  // 같은 닉네임이지만 열쇠가 없는 기기
  function lock(L){
    box.querySelector('form').hidden=true; L.appendChild(el('p','ch-none','이 닉네임의 개별 채팅은 다른 기기에서 쓰고 있어. 그 기기의 개별 채팅 맨 아래 "다른 기기에서도 이 대화 보기"를 눌러서 나온 번호를 여기에 넣어 줘.'));
    const f=el('form','ch-code'),i=el('input'); i.maxLength=10; i.autocomplete='off'; i.placeholder='번호 10자리'; i.setAttribute('aria-label','기기 잇기 번호'); f.append(i,el('button','go','잇기')); f.onsubmit=async e=>{ e.preventDefault(); const r=await rpc('link_use',{p_nick:playerNick,p_code:i.value,p_key:key()}); if(r==='ok'){ state=''; SND.bless(); toast('이 기기에서도 볼 수 있어'); go('dm'); start(); } else hint(r==='wrong'?'번호가 다르거나 시간이 지났어':'연결을 확인하고 다시 눌러 줘'); }; L.appendChild(f);
  }
  // 닉네임을 바꾸면 열쇠도 새 이름으로 옮긴다
  function renick(a,b){ const m=load('rein_ck',{}); if(m[a]){ m[b]=m[a]; delete m[a]; store.set('rein_ck',JSON.stringify(m)); } state=''; me=''; start(); }
  return {open,toggle:()=>box?close():open(last),badge,recv,renick,start,people:()=>{ if(box&&view==='all') draw(); },to:n=>open('@'+n),get on(){ return !!box; }};
})();
