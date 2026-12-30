const SUPABASE_URL = 'https://jolaonlxlmnrqdusxjla.supabase.co';
const SUPABASE_KEY = 'sb_publishable_PpfXfhApmleTWvJ20Fwd0A_5c2Uz2Ky';

async function sbFetch(path, opts={}){
  try{
    const res = await fetch(SUPABASE_URL+'/rest/v1/'+path, {
      headers:{
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer '+SUPABASE_KEY,
        'Content-Type': 'application/json',
        'Prefer': opts.prefer||'',
        ...opts.headers
      },
      ...opts
    });
    if(!res.ok) return null;
    const text = await res.text();
    return text ? JSON.parse(text) : true; // 204 No Content = success
  }catch(e){ return null; }
}

const cap=n=>Math.min(2147483647,Math.round(n||0));

async function saveGameState(nickname, state){
  return sbFetch('scores?on_conflict=nickname', {
    method:'POST',
    prefer:'resolution=merge-duplicates,return=representation',
    body: JSON.stringify({
      nickname,
      // 옛 칸은 정수라 21억에서 끊는다. 제값은 아래 새 칸과 game_state에 있다
      balance: cap(state.balance),
      spin_count: cap(state.spinCount),
      max_coins: cap(state.maxCoins||state.balance),
      best_run: Math.round(state.bestRun||0),
      total_coins: Math.round(state.totalEarn||0),
      best_floor: state.bestFloor||1,
      game_state: state,
      updated_at: new Date().toISOString()
    })
  });
}

// 연결에 실패하면 undefined, 기록이 없으면 null. 둘을 섞으면 빈 기록이 진짜 기록을 덮는다
async function loadGameState(nickname){
  const rows = await sbFetch(`scores?nickname=eq.${encodeURIComponent(nickname)}&select=game_state,balance,spin_count,max_coins&limit=1`);
  if(!Array.isArray(rows)) return undefined;
  if(!rows.length) return null;
  const row = rows[0];
  if(!row.game_state) return null;
  return typeof row.game_state==='string' ? JSON.parse(row.game_state) : row.game_state;
}

// 화면을 켜 둔 동안 1분마다 접속 시각만 갱신한다
async function pingSeen(nickname){
  return sbFetch(`scores?nickname=eq.${encodeURIComponent(nickname)}`,{method:'PATCH',prefer:'return=minimal',body:JSON.stringify({updated_at:new Date().toISOString()})});
}

// by: best_run(한 판 최고), total_coins(전체 코인), best_floor(최고 층)
async function getLeaderboard(by='best_run'){
  return sbFetch(`scores?select=nickname,best_run,total_coins,best_floor,updated_at,hero:game_state->>hero,job:game_state->>job,job3:game_state->>job3,job4:game_state->>job4,play:game_state->>playSec,jobs:game_state->jobs,hs:game_state->hs,pw:game_state->pw,rx:game_state->rx,eq:game_state->eq,tw:game_state->tw,wp:game_state->wp,cp:game_state->cp,au:game_state->au,qn:game_state->>qn,cards:game_state->cards,deck:game_state->deck,cc:game_state->>cc,marks:game_state->>marks,floor:game_state->>floor,dw:game_state->duelW,dl:game_state->duelL,dd:game_state->duelD,db:game_state->duelBy&order=${by==='duel'?'game_state->duelW.desc.nullslast,game_state->duelL.asc.nullslast':by==='tower'?'game_state->tw->f.desc.nullslast':by+'.desc'},total_coins.desc&limit=20`);
}

// 닉네임 바꾸기: 기록이 든 줄의 이름만 바꾼다. 이미 있는 이름이면 서버가 거절한다. 'taken' | 'none' | true | null(연결 실패)
async function renameScore(from,to){
  const has=await sbFetch(`scores?nickname=eq.${encodeURIComponent(to)}&select=nickname&limit=1`); if(!has) return null; if(has.length) return 'taken';
  const r=await sbFetch(`scores?nickname=eq.${encodeURIComponent(from)}`,{method:'PATCH',prefer:'return=representation',body:JSON.stringify({nickname:to})}); return r===null?null:Array.isArray(r)&&!r.length?'none':true;
}

// 의견 보내기. 넣기만 되고 읽을 수는 없는 표라서 돌려받는 값이 없다
async function sendFeedback(message,info){
  return sbFetch('feedback',{method:'POST',prefer:'return=minimal',body:JSON.stringify({game:'rein',nickname:playerNick||null,message,info})});
}
