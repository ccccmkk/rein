// 이야기: 30, 60, 100, 150층의 사람 보스와 몬스터 카드의 기억
// 안 고른 판은 어디로 갔을까. 버려진 판도 하나하나가 세계였고, 탑은 그것이 쌓인 곳이다
const SAGA=(()=>{
  const HI_={h_gate:0,h_rec:1,h_me:2,h_deal:3,h_rein:4},NAMES={h_gate:'문지기',h_rec:'기록관',h_me:'지난 판의 나',h_deal:'딜러',h_rein:'레인'};
  const n=v=>Math.max(0,Math.floor(+v||0)).toLocaleString(),past=()=>game.lr&&LOOKS.find(l=>l.id===game.lr.l);
  // 만났을 때, 가면이 벗겨질 때, 쓰러졌을 때. 몇 번째인지에 따라 말이 달라진다
  const LINES={
    h_gate:{meet:k=>!k?['멈춰. 이 위로는 소원이 있는 사람만 지나간다.','...이상하네. 너, 전에도 여기 섰던 것 같은데.']:k<4?[`또 왔구나. 이번이 ${n(game.runNo)}번째 판이야.`,'넌 매번 나를 처음 본다는 얼굴을 해.']:[`${n(game.runNo)}번째. 이제 문을 닫아 두는 것도 지친다.`],
      end:k=>!k?['지나가. 나도 한때는 올라가던 사람이었어.','한 번 멈췄더니, 여기가 내 자리가 됐지.']:['위에서 나를 봤다는 말은 하지 마.']},
    h_rec:{meet:k=>!k?[`네가 지금까지 돌린 스핀은 ${n(game.spinCount)}번.`,'고른 판은 하나씩. 고르지 않은 판은 전부 여기 적혀 있다.']:[`${n(game.spinCount)}번. 지난번보다 책이 더 두꺼워졌어.`,'이름을 읽어 줄까? 하루로는 모자랄 텐데.'],
      end:k=>!k?['좋은 판 하나를 고를 때마다 나머지가 어디로 가는지, 궁금한 적 없었어?','버려진 판에도 사람이 살았어. 네가 잡고 올라온 그것들 말이야.']:['적는 건 멈추지 않아. 네가 돌리는 한.']},
    h_me:{meet:k=>{ const p=past(); return !k?[p?`${p.name}로 올라가던 판, 기억나?`:'먼저 올라가던 판, 기억나?','거기서 끝낸 다음에 별조각으로 바꿔 썼잖아. 그게 나야.']:[p?`이번엔 ${p.name}였던 나야.`:'또 나야.','나를 몇 개나 써서 여기까지 온 거야?']; },
      end:k=>!k?['괜찮아. 나도 나를 버리고 올라왔으니까.','꼭대기에 있는 사람 얼굴을 잘 봐.']:['다음 나한테 안부 전해 줘.']},
    h_deal:{meet:k=>!k?['끝까지 왔네. 소원은 뭐야?','아, 말 안 해도 돼. 다들 같은 걸 말하더라.']:[`${n(game.marks)}번이나 이기고도 자리에 안 앉았지.`,'그렇게까지 해서 다시 돌리고 싶은 게 뭐야?']},
    h_rein:{meet:k=>!k?['가면이 떨어졌다. 내 얼굴이다.','이긴 사람이 다음 딜러가 돼. 나도 그렇게 여기 앉았어.','레인은 이름이 아니야. 고삐라는 뜻이지. 이제 네가 쥘 차례야.']:['또 이 얼굴이라 놀랐어? 너도 매번 놀라더라.'],
      end:k=>!k?['빈 의자가 하나 남았다. 앉으면 소원이 이루어진다.','대신 다음에 올라올 나를, 가면을 쓰고 기다려야 한다.','나는 앉지 않았다. 그리고 다시 레버를 당겼다.']:['빈 의자는 아직 그대로다.','나는 이번에도 레버 쪽으로 손을 뻗는다.']}
  };
  // 몬스터 카드의 기억: 버려진 판에 살던 사람들
  const MEM={
    m_slime:'비 오는 날이면 물웅덩이를 밟고 놀았다. 내일도 비가 온다고 했다.',m_bunny:'"금방 올게." 그 말을 믿고 풀밭에 앉아 있었다.',m_bat:'야간 근무가 끝나는 아침이 좋았다. 그날은 아침이 오지 않았다.',m_cat:'간판 불을 끄는 건 늘 내 일이었다. 아직 아무도 끄러 오지 않는다.',
    m_crab:'바다에 가면 딸에게 조개를 주워 주기로 했다.',m_octo:'귀에 소라를 대면 파도 소리가 난다. 이제는 릴 돌아가는 소리가 난다.',m_shroom:'숲길을 다 외우고 있었다. 길이 하나씩 없어지기 전까지는.',m_acorn:'겨울 준비를 다 해 두었다. 겨울이 올 줄 알고.',
    m_fox:'축제 때 쓴 가면이 벗겨지지 않는다. 축제가 끝나지 않아서 그렇다.',m_kasa:'빌린 우산을 돌려주러 가던 길이었다. 이름은 적어 두었는데 읽을 수가 없다.',m_parrot:'들은 말만 따라 한다. 마지막으로 들은 말은 "이 판은 버려"였다.',m_monkey:'동생 몫은 남겨 두었다. 몇 번을 세어도 내 것과 같다.',
    m_cactus:'일 년에 하루 꽃이 핀다. 그 하루가 있는 판은 고르지 않았다.',m_scorpion:'독이 있는 쪽은 내가 아니라 레버를 잡은 손이었다.',m_tanuki:'장난으로 사라진 척했다. 이번에는 돌아오는 법을 모르겠다.',m_owl:'제자들에게 늘 말했다. 확률이 낮다고 없는 일은 아니라고.',
    m_puffer:'화가 난 게 아니라 무서웠던 거다.',m_seahorse:'손을 꼭 잡고 있었는데, 한쪽 손만 다른 판으로 갔다.',m_wisp:'길을 잃은 사람을 집까지 데려다주는 일을 했다. 집이 없어진 뒤로는 어디로 데려가야 할지 모른다.',m_ember:'불을 지키라고 했다. 그래서 아직 지키고 있다.',
    m_penguin:'왕을 지키는 기사였다. 왕이 누구였는지는 잊었다.',m_frost:'여기서는 시간이 얼어 있다. 녹으면 우리도 없다.',m_sheep:'잠이 안 오는 사람을 위해 울타리를 넘었다. 몇 번째인지 세던 목소리가 멈췄다.',m_storm:'울고 싶었는데 비가 됐다.',
    m_deer:'눈밭에 난 발자국을 따라왔다. 내 발자국이었다.',m_moth:'제일 밝은 판으로 가고 싶었다. 고른 판은 밖에서 보면 정말 환하다.',m_ghost:'나는 죽은 게 아니다. 골라지지 않았을 뿐이다.',m_jelly:'위로 떠오르는 것들은 전부 별조각이 된다. 아프지는 않다.',
    b_nofruit:'가을 축제의 주인공이었다. 과일이 사라진 판에서는 축제도 사라진다.',b_nodiag:'성벽을 쌓은 사람이다. 막으려던 것은 밖이 아니라 위에서 왔다.',b_short:'남의 시간을 훔쳐서라도 그날을 하루 더 살고 싶었다.',b_nowild:'무엇이든 될 수 있다고 믿었다. 그래서 아무도 내가 누군지 몰랐다.',
    b_noscat:'마지막 폭죽을 아껴 두었다. 다 같이 모이면 터뜨리려고.',b_tax:'모은 돈으로 판을 사려고 했다. 우리가 살던 그 판을.'
  };
  // 카드를 모을수록 풀리는 뒷이야기
  const DEEP=[[5,'몬스터들은 같은 말을 한다. "거기는 며칠이야?"'],[12,'카드 뒷면의 글씨는 전부 같은 사람이 썼다. 기록관은 한 번도 붓을 놓지 않았다.'],[20,'로제, 루나, 민트. 세 사람의 소원에 적힌 이름이 같다. 생일도, 흉터도 같다.'],[28,'그날 아침 한 사람이 문 앞에서 망설였다. 칼을 든 나, 책을 편 나, 패를 쥔 나로 갈라진 건 그때부터다.'],[34,'되찾으려던 사람은 처음부터 잃은 적이 없다. 그 사람이 살아 있던 판을, 더 좋은 판이 나올 것 같아서 내가 버렸다.']];
  const face=id=>`<i class="hb" style="--h:${HI_[id]}"></i>`,kills=id=>game.cnt[id]||0;
  const foe=()=>{ const id=game.monster[0]; if(id==='h_me'&&past()) return `<span class="shade">${heroArt(game.lr.l,0,game.lr.w??-1)}</span>`; return HI_[id]===undefined?'':face(id); };
  let on=false;
  function talk(id,when){
    const f=LINES[id]?.[when]; if(!f||FX.calm&&autoOn) return Promise.resolve(); const L=f(when==='end'?kills(id):id==='h_deal'?game.marks:id==='h_rein'?kills('h_rein'):kills(id)); on=true;
    return new Promise(res=>{ const e=document.createElement('div'); e.id='talk'; e.innerHTML=`<div class="tf_">${id==='h_me'?foe()||face(id):face(id)}</div><div class="tb_"><b>${NAMES[id]}</b><p></p><small>누르면 다음</small></div>`; document.body.appendChild(e); const p=e.querySelector('p'); let i=-1,t=0,c=0; const done=()=>{ clearTimeout(t); e.remove(); on=false; res(); };
      const type=()=>{ const s=L[i]; if(c<s.length){ c++; p.textContent=s.slice(0,c); if(c%3===1) SND.tick?.(); t=setTimeout(type,s[c-1]==='.'||s[c-1]==='?'?160:34); } else if(autoOn) t=setTimeout(next,1300); },next=()=>{ i++; c=0; if(i>=L.length) return done(); type(); };
      e.onclick=()=>{ if(i>=0&&c<L[i].length){ clearTimeout(t); c=L[i].length; p.textContent=L[i]; if(autoOn) t=setTimeout(next,1300); } else{ clearTimeout(t); next(); } }; next(); });
  }
  // 카드 탭의 기억
  function panel(){
    const own=CARDS.filter(c=>game.cardLv(c.id)),row=(ic,t,s,ok)=>`<div class="mem${ok?'':' no'}">${ic}<div><b>${ok?t:'???'}</b><p>${s}</p></div></div>`;
    const B=[['h_gate',30],['h_rec',60],['h_me',100],['h_rein',150]],q=B.map(([id,f])=>row(`<span class="mf">${face(id)}</span>`,NAMES[id],kills(id)?LINES[id].end(0).join(' '):`${f}층에서 만날 수 있어`,kills(id)));
    return `<p class="own">카드를 완성하면 그 몬스터가 누구였는지 알 수 있어. 모을수록 뒷이야기가 풀려.</p><div class="sl2"><div>기억<b>${own.length}/${CARDS.length}</b></div><div>뒷이야기<b>${DEEP.filter(d=>own.length>=d[0]).length}/${DEEP.length}</b></div></div><div class="sect">뒷이야기</div>${DEEP.map(([k,t],i)=>row('',`${i+1}번째 쪽`,own.length>=k?t:`카드 ${k}장을 모으면 읽을 수 있어 (${own.length}/${k})`,own.length>=k)).join('')}<div class="sect">사람들</div>${q.join('')}<div class="sect">카드 뒷면</div>${CARDS.map(c=>{ const ok=game.cardLv(c.id); return row(`<span class="${ok?'':'hid'}">${qIcon(c.id)}</span>`,c.name,ok?MEM[c.id]:'카드를 완성하면 읽을 수 있어',ok); }).join('')}`;
  }
  return {foe,talk,panel,MEM,DEEP,LINES,NAMES,face,get on(){ return on; }};
})();
