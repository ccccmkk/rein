// REIN 위키. 수치는 js/slot.js의 표를 그대로 읽어서 만든다. 여기에는 설명과 공략만 적는다.
{
const $=i=>document.getElementById(i),n=v=>Number(v).toLocaleString('ko-KR'),pc=(v,d=1)=>+(v*100).toFixed(d)+'%';
const big=v=>{ const U=['','만','억','조','경','해','자','양','구','간','정','재','극']; let i=0; while(v>=1e4&&i<U.length-1){ v/=1e4; i++; } return i?(v>=100?Math.round(v).toLocaleString():+v.toFixed(1))+U[i]:n(Math.round(v)); };
// ── 그림
const one=s=>{ const i=SPRITES.indexOf(s); return `<i class="ico" style="--c:${i%8};--r:${i>>3}"></i>`; };
const rxi=id=>{ const i=RX.findIndex(x=>x.id===id); return `<i class="rxi" style="--c:${i%8};--r:${i>>3}"></i>`; };
const mon=(id,b='')=>`<i class="mon ${b}" style="--m:${MON_ART.indexOf(id)}"></i>`;
const ico=s=>s.startsWith('rx_')?rxi(s.slice(3)):s.startsWith('m_')?mon(s):s.endsWith('!')?`<span class="x">${one(s.slice(0,-1))}${one('cross')}</span>`:one(s);
const G=id=>LOOKS.findIndex(x=>x.id===id),girl=id=>`<i class="girl" style="--g:${G(id)}"></i>`,pose=(id,k,c='')=>`<i class="pose ${c}" style="--g:${G(id)};--k:${k}"></i>`,zone=k=>`url(${new URL(`img/z/s${k}.png?v=68`,document.baseURI).href})`;
// ── 표
const T=(head,rows,num=[])=>`<div class="tw"><table><thead><tr>${head.map((h,i)=>`<th class="${num.includes(i)?'num':''}">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>{ const id=r.id?` id="${r.id}"`:'',c=r.c||r; return `<tr${id}>${c.map((x,i)=>`<td class="${num.includes(i)?'num':typeof x==='string'&&/^<(i|span) class="(ico|rxi|mon|x|girl)/.test(x)?'i':''}">${x}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div>`;
const bars=(L,u='층')=>{ const m=Math.max(...L.map(x=>x[1])); return L.map(([k,v])=>`<div class="bar"><span>${k}</span><i style="width:${v/m*100}%"></i><span>${v}${u}</span></div>`).join(''); };
const note=t=>`<div class="nt"><p>${t}</p></div>`;
const AID=typeof SlotGame.prototype.rescue==='function';
const hp=f=>nice(floorBet(f)*SPINS*floorNeed(f)),TN={2:'2차',3:'3차',4:'4차'},TF={2:30,3:60,4:100};
const hero=id=>HEROES.find(h=>h.id===id),root=j=>JOB(LINE(j.id)[0]);

// ── 봇으로 재 본 값. 무작위로 고르는 봇이 같은 조건에서 평균 몇 층까지 갔나 (v56과 같은 규칙, 타고난 운 8, 항목마다 3,000판. 유물은 4,000판, 직업은 v58 규칙으로 260판)
const SIM={v:'v'+56,
  keep:[["0배", 9.8], ["10배", 15.7], ["30배", 20.4], ["60배", 21.5], ["120배", 21.7]],bet:[["1배", 9.0], ["2배", 12.4], ["5배", 18.1], ["최대(10배)", 20.3]],luck:[["0", 15.6], ["5", 18.7], ["10", 21.6], ["20", 26.5], ["40", 36.1]],
  rx:{dragon:5.5,dice:4.0,twin:3.2,cell:2.5,key:2.5,greed:2.0,phoenix:2.0,mask:1.9,doll:1.8,snow:1.8},
  job:{sword:29.3,oni:32.2,dance:31.6,chrono:40.3,curse:32.1,star:31.0,high:31.7,magic:34.8,thief:29.8,saint:45.5,asura:48.8,sage:49.6,night:50.5,empress:47.0,phantom:50.3,bloom:98.8,cosmos:98.2,fate:99.5,swordgod:87.0,frost:47.3,blizzard:86.8,wargod:101.2,reaper:45.9,yama:90.5,papillon:49.8,gale:51.2,raijin:100.2,warp:54.2,eternal:133.0,seer:56.3,oracle:118.0,abyss:96.4,necro:50.5,lich:105.7,moon:47.4,eclipse:94.2,midas:91.0,gambler:49.0,dream:94.2,jester:48.6,grand:95.1,shade:49.4,nightlord:94.7,pirate:47.6,corsair:100.3}};

// ── 직업별 운영법 (2차 갈래 기준. 3차와 4차도 같은 줄기면 그대로 통한다)
const TIP={
  rose:['꾸밈없이 센 캐릭터다. 처음 하는 사람에게 무난하다. 필살기가 7스핀이면 차서 셋 가운데 가장 자주 쓴다.','필살기는 아끼지 말고 차는 대로 쓰는 편이 낫다. 한 층이 12스핀이라 아껴 두면 한 번을 그냥 버리게 된다.'],
  luna:['WILD를 처음부터 들고 시작한다. 상점에서 WILD를 살 돈을 아끼는 셈이라 초반이 편하다. 대신 WILD가 나올 확률은 다른 캐릭터의 절반이다.','필살기가 14스핀으로 가장 느리다. 한 층에 한 번 쓰기도 어려우니 보스 층 바로 앞에서 차도록 맞추면 좋다.'],
  mint:['시작 코인이 500개 많고 층 보상이 ×1.7이라 돈이 잘 모인다. 상점을 제일 넉넉하게 쓰는 캐릭터다.','공짜 표는 스핀 횟수도 코인도 안 쓴다. 남은 스핀이 모자랄 때 쓰면 사실상 두 번 더 도는 것과 같다.'],
  sword:['검기는 이어질수록 세지고, 베팅만큼도 못 딴 스핀이 나오면 반으로 준다. 큰 한 방보다 꾸준히 맞는 판이 좋다.','그리드를 키우고 줄이 많이 맞게 만들면 검기가 잘 끊기지 않는다.'],
  oni:['몬스터 체력을 18% 밑으로만 만들면 그 자리에서 끝난다. 사실상 모든 몬스터의 체력이 18% 적은 셈이다.','참월은 몬스터가 약해져 있을수록 세다. 체력이 가득할 때 쓰지 말고 절반쯤 깎은 뒤에 쓴다.'],
  dance:['두 칸만 이어져도 당첨이라 꽝이 거의 없다. 작은 그리드에서도 안정적이다.','왼손 칼이 나갈 때 당첨금이 두 번 들어온다. 난무를 켠 3스핀에 길게 누르기까지 겹치면 가장 세다.'],
  chrono:['약한 스핀의 절반이 없던 일이 되고 스핀도 3번 많다. 오래 버티는 쪽으로는 으뜸이다.','어제의 별은 그 층에서 가장 컸던 당첨을 다시 받는다. 큰 당첨이 나온 뒤에 쓴다.'],
  curse:['스핀마다 몬스터 체력이 저절로 깎인다. 당첨이 안 나와도 층을 깰 수 있는 유일한 갈래다.','저주로는 한 층에 60%까지만 깎인다. 나머지 40%는 직접 때려야 하니 줄 당첨도 키워야 한다.'],
  star:['WILD가 나온 자리에 별이 박혀 다음 스핀까지 간다. WILD가 나올 확률을 올릴수록 끝없이 좋아진다.','WILD 자석, 조커의 힘처럼 WILD에 붙는 전리품을 먼저 집는다.'],
  high:['적게 맞아야 세다. 한 줄만 맞으면 8배다. 남들이 좋아하는 "줄 많이 맞히기"가 오히려 독이다.','비싼 심볼 하나만 높이 키우고, 조용한 종 유물을 끼면 한 줄 당첨이 더 커진다. 콤보 보너스는 거의 못 받는다.'],
  magic:['심볼 하나를 가장 비싸지는 심볼로 바꿔 준다. 2차 직업 가운데 봇이 가장 높이 올라갔다.','꽝 다음에는 반드시 바꿔치기가 나오니 연달아 망하는 일이 드물다.'],
  thief:['보스 규칙이 통하지 않고 보스 층 당첨금이 두 배다. 5층마다 오는 고비가 쉬는 시간이 된다.','남긴 스핀을 다음 층으로 가져간다. 쉬운 층을 빨리 깨고 어려운 층에 몰아 쓴다.']};
const BOSS_TIP={nofruit:'과일만 키웠다면 고비다. 벨이나 별을 하나는 갖고 간다.',nodiag:'대각선 강화를 집었다면 손해가 크다. 5×5에서는 20줄 가운데 10줄이 사라진다.',short:'12스핀이 8스핀으로 준다. 필살기를 채워 들어간다.',nowild:'WILD가 평소의 35%만 나온다. 루나 갈래에게 가장 까다롭다.',noscat:'BOMB, 선물에 기대지 않았다면 거의 보통 몬스터다.',tax:'당첨금이 25% 줄어든다. 특별한 대비법은 없고 그냥 세야 한다.'};

// ── 문서
const P={},A=[]; // A: 검색에 걸리는 항목
const page=(id,t,cat,body,ic='')=>{ P[id]={t,cat,body}; A.push({t,s:cat,id,ic}); };
const item=(t,s,id,at,ic='')=>A.push({t,s,id,at,ic});

page('main','REIN 위키','대문',()=>`<div class="top">${mon('m_bunny','b')}${pose('rose',1,'fl')}${pose('luna',0,'fl')}${pose('mint',2,'fl')}</div>
<p><b>REIN SLOTS</b>는 슬롯을 돌려 몬스터를 잡고 끝없는 층을 오르는 게임이다. 이 위키는 게임에 나오는 모든 캐릭터와 아이템, 그리고 더 높이 올라가는 법을 정리한다.</p>
<div class="cards">${[['guide','공략','lever'],['basic','게임 방법','cherry'],['heroes','캐릭터와 직업',''],['relics','유물','rx_dragon'],['cards','몬스터 카드','m_slime'],['chars','캐릭터 카드','rx_crown'],['loot','전리품','target'],['shop','상점','coin'],['symbols','심볼','crown'],['monsters','몬스터','m_cat'],['floors','층별 체력','trophy'],['wheel','룰렛','x2'],['quests','도전과제','ticket'],['duel','대결과 관전','flame'],['chat','채팅','sound'],['patch','패치노트','glass']].map(([i,t,e])=>`<a href="#${i}">${i==='heroes'?girl('rose'):SPRITES.includes(e)||/^(rx|m)_/.test(e)?ico(e):ico('shard')}<span>${t}</span></a>`).join('')}</div>
== 처음이라면
<ul><li>[[guide|공략]] 문서의 앞쪽 세 문단만 읽어도 초반 파산은 거의 막을 수 있다.</li><li>캐릭터는 [[h-rose|로제]]가 무난하고, 처음부터 WILD를 들고 싶으면 [[h-luna|루나]]를 고른다.</li><li>30층을 깨면 [[heroes|2차 전직]]이 열린다. 거기서부터가 이 게임의 진짜 시작이다.</li></ul>
== 게임에 나오는 것
${T(['무엇','수'],[['캐릭터',HEROES.length],['직업 (2차, 3차, 4차)',JOBS.length],['유물',RX.length],['전리품',MILESTONE_PERKS.length+RELICS.length],['심볼',ALL_SYMBOLS.length],['몬스터와 보스',MON_ART.length],['룰렛',WHEELS.length],['스테이지',ZONES.length],['도전과제',QUESTS.length]].map(r=>[r[0],r[1]+(r[0]==='캐릭터'?'명':r[0]==='스테이지'?'곳':'종')]),[1])}`);

page('basic','게임 방법','기본',()=>`<p>한 층에 몬스터가 한 마리 나온다. 정해진 스핀 안에 <b>당첨금만큼 피해를 줘서</b> 체력을 0으로 만들면 다음 층으로 간다. 딴 돈이 곧 공격력이라고 생각하면 된다.</p>
== 한 판의 흐름
<ul><li>한 층에서 돌릴 수 있는 횟수는 기본 <b>${SPINS}번</b>이다.</li><li>층을 깨면 보상 코인을 받고 [[loot|전리품]]을 하나 고른다.</li><li>번 코인으로 [[shop|상점]]에서 심볼을 열고 강화한다.</li><li>5층마다 [[monsters|보스]]가 나오고, 보스마다 불리한 규칙이 하나 붙는다.</li><li>스핀을 다 쓰거나 코인이 떨어지면 판이 끝난다. 간 층수만큼 별조각을 받는다.</li></ul>
== 당첨
<p>가로, 세로, 대각선 줄에서 같은 심볼이 <b>세 칸 이상 이어지면</b> 당첨이다. 대각선은 길이가 세 칸 이상이면 모두 센다.</p>
${T(['판 크기','줄 수','세 칸','네 칸','다섯 칸','지급 계수'],[3,4,5].map(k=>[`${k}×${k}`,new SlotGame()._lines(k).length+'줄','×3',k>3?'×8':'없음',k>4?'×30':'없음','×'+PAY_SCALE[k]]),[1,5])}
<p>판이 커지면 줄이 늘어나는 대신 한 줄에 받는 돈은 줄어든다. 그래도 네 칸, 다섯 칸 당첨과 [[#콤보|콤보]]가 가능해져서 결국은 큰 판이 유리하다.</p>
== 베팅
<p>베팅은 그 층 기본 베팅의 1, 2, 5, 10배 가운데서 고른다. 따로 만지지 않으면 언제나 <b>가진 돈으로 걸 수 있는 가장 큰 단계</b>로 맞춰진다. 기본 베팅은 층마다 약 1.3배씩 오른다((정확한 값은 [[floors|층별 체력]] 문서에 있다.)).</p>
== 통계
<p>배당표를 열고 통계 탭을 누르면 이번 판에서 딜이 어디서 나왔는지 볼 수 있다. 딜은 몬스터 체력을 몇 % 깎았는지로 센다. 금액을 그대로 더하면 마지막 몇 층이 전부를 차지하기 때문이다. 판이 끝난 뒤에도 같은 화면이 나오고, 맨 아래에서 지금까지 해 본 캐릭터와 직업의 평균 딜을 견줄 수 있다.</p>
== 약한 스핀
<p>여러 능력 설명에 나오는 "약한 스핀"은 <b>몬스터 체력의 12분의 1도 못 깎은 스핀</b>이다. 완전히 꽝이 아니어도 약한 스핀일 수 있다. 되감기, 가시 인형, 이 갈기 같은 능력이 이 기준을 쓴다.</p>
== 콤보
<p>[[shop|상점]]에서 콤보 보너스를 사면, 같은 심볼이 여러 줄에 동시에 맞았을 때 보너스가 붙는다. 전체 줄이 다 맞으면 FULL BINGO다.</p>
${T(['이름','맞은 줄','베팅의 몇 배 (3×3)','4×4','5×5'],[2,3,4,5].map(c=>[COMBO_NAMES[c],c+'줄'+(c===5?' 이상':''),...[3,4,5].map(k=>'×'+ +(COMBO_MULTS[c]*COMBO_SCALE[k]).toFixed(2))]),[2,3,4])}
== 필살기와 길게 누르기
<p>스핀을 돌리면 필살기 칸이 차고, 가득 차면 캐릭터를 눌러 쓴다. SPIN 단추를 <b>길게 누르면</b> 캐릭터마다 다른 게이지가 나온다. 자세한 것은 [[charge|길게 누르기]] 문서를 참고.</p>
== 자동
<p>자동 스핀은 ${AUTO_FLOOR}층을 한 번 밟으면 열린다. 전리품이나 전직을 고를 때는 저절로 멈춘다. 자동 단추를 <b>꾹 누르면 완전 자동</b>이 되어 전리품까지 아무거나 골라 가며 돈다. 전직은 이때도 직접 고른다.</p>
== 쓰러졌을 때
<p>유니코인 20개로 스핀 5번을 더 받을 수 있다. 같은 판에서 또 쓰면 40개, 80개로 두 배씩 오른다.${AID?' 판마다 한 번은 코인이 바닥났을 때 비상금이 나온다. 그 층 기본 베팅의 50배다.':''} 불사조 깃털 [[relics|유물]]을 끼고 있으면 공짜로 한 번 살아난다.</p>`);

page('guide','공략','공략',()=>`${note(`이 문서의 숫자는 무작위로 고르는 봇을 수천 판 돌려 잰 평균이다 (${SIM.v} 기준, 직업별 층수는 ${'v'+'66'} 기준). 사람은 골라서 집으니 이보다 높이 간다. 순서와 차이만 참고하자.`)}
<p>세 줄 요약: <b>상점에서 돈을 다 쓰지 말 것. 유물은 필살기 쪽부터 낄 것. 남는 별조각은 타고난 운에 넣을 것.</b></p>
== 파산하지 않는 법
<p>초반에 판이 끝나는 이유는 대부분 몬스터가 세서가 아니라 <b>돈이 떨어져서</b>다. 베팅이 언제나 최대로 맞춰지기 때문에, 상점에서 지갑을 비우고 나오면 서너 번만 꽝이어도 바닥난다. 판마다 한 번은 비상금이 나오지만 두 번째는 없다.</p>
<p>상점에 다녀온 뒤 기본 베팅의 몇 배를 남기느냐에 따라 평균 층이 이렇게 달라졌다.</p>${bars(SIM.keep)}
<p>기본 베팅의 <b>60배</b>, 그러니까 최대 베팅 여섯 번 값은 남기는 것이 좋다. 다 쓰고 나오면 71%가 파산으로 끝났고, 30배를 남기면 11%, 60배를 남기면 1%였다.</p>
== 베팅은 얼마가 좋은가
${bars(SIM.bet)}
<p><b>최대가 가장 높이 간다.</b> 다만 파산도 최대에서 가장 많으니(11%, 5배는 1%), 돈이 최대 베팅 다섯 번 값 밑으로 내려가면 한 단계 낮추는 것이 안전하다. 1배로 버티는 것은 파산은 없지만 체력을 못 깎아 진다.</p>
== 상점에서 사는 순서
<ul><li><b>4×4 그리드 (${n(GRID_ITEMS[0].price)})</b>가 첫 목표다. 그리드를 아예 안 산 봇은 평균 6층쯤 낮았다.</li><li>심볼은 <b>별, WILD, 벨</b>부터 연다. 하나만 열었을 때 별은 6층, WILD는 5층, 벨은 4층쯤 더 갔고 나머지는 1~3층이었다. 돈이 생기는 대로 전부 여는 것은 이득도 손해도 아니었으니 예비금이 먼저다.</li><li>그다음은 <b>매치 배율 강화</b>와 <b>심볼 가치 강화</b>. 모든 줄에 붙어서 버리는 것이 없다.</li><li>심볼 레벨은 비싼 것 하나에 몰기보다 <b>여러 종류를 고르게</b> 올린 봇이 6층쯤 더 갔다. 낮은 레벨이 싸기 때문이다. 5단계마다 ×1.5가 더 붙으니 4단계에서 멈추지 않는다.</li></ul>
== 전리품 고르기
<p>나올 때마다 그것만 집은 봇끼리 비교하면, 앞선 것은 <b>콤보 무료, 과일 절멸 네 종류, 모래시계, WILD 자석</b>이었다. 차이는 1층 안팎이다. 저금통만 고집하면 도리어 2층쯤, 치명타와 조커의 힘은 1층쯤 낮았다.</p>
<p>한 가지만 고집하기보다 <b>지금 판에 맞는 것</b>을 집는 편이 낫다는 뜻이다. 비싼 심볼을 키웠으면 보석 세공, WILD가 많으면 조커의 힘처럼 고른다.</p>
== 유물 고르기
<p>유물은 판이 끝나도 남는다. 처음 한 번은 공짜로 뽑을 수 있다. 1단계 하나만 꼈을 때 평균으로 몇 층 더 갔는지 재면 이렇다.</p>${bars(Object.entries(SIM.rx).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([k,v])=>[RXOF(k).name,v]))}
<p>필살기를 빨리 채우는 유물(용의 심장, 쌍둥이 전지, 작은 건전지)이 고르게 좋다. 일반 등급인 <b>작은 건전지</b>가 영웅 유물 일곱 종 가운데 유령 열쇠와 비슷하고 나머지보다는 높게 나왔다.</p>
== 별조각 쓰기
<p>처음 받는 별조각 ${SEASON_GIFT}개로는 <b>첫수 전리품(6개)</b>을 먼저 사고 나머지를 타고난 운에 넣는다. 타고난 운은 끝없이 살 수 있고 모든 당첨에 곱해진다.</p>${bars(SIM.luck.map(([k,v])=>['운 '+k+'단계',v]))}
<p>보스를 잡을 때마다 별조각이 3개씩 나온다. 5층마다 보스가 나오므로, 질 것 같아도 다음 보스까지는 버티는 편이 이득이다.</p>
== 어느 직업이 센가
<p>1층부터 그 직업으로 시작했을 때 평균으로 간 층이다. 실제로는 30층에서 전직하니 층수보다 순서를 본다.</p>
${[2,3,4].map(t=>`=== ${TN[t]} 직업\n${bars(JOBS.filter(j=>j.tier===t&&SIM.job[j.id]).sort((a,b)=>SIM.job[b.id]-SIM.job[a.id]).slice(0,9).map(j=>[`[[j-${j.id}|${j.name}]]`,SIM.job[j.id]]))}`).join('\n')}
<p>순위가 낮다고 못 쓰는 직업은 아니다. 봇은 필살기 때를 맞추지 않기 때문에 [[j-oni|나찰]]처럼 때를 재는 직업은 실제보다 낮게 나온다.</p>
== 길게 누르기
<p>공짜로 얻는 배수라서 익혀 두면 그대로 이득이다. 자세한 것은 [[charge|길게 누르기]] 문서에 있다.</p>`);

page('heroes','캐릭터와 직업','캐릭터',()=>`<p>캐릭터는 세 명이다. ${[2,3,4].map(t=>`<b>${TF[t]}층</b>을 깨면 ${TN[t]}`).join(', ')} 직업으로 진화한다. 2차 직업 아홉 개가 저마다 두 갈래의 3차로 나뉘고, 3차마다 4차가 하나씩 있다.</p><p>새 판은 언제나 기본 캐릭터로 시작한다. 전에 올린 직업은 기록으로만 남는다. 원래 특성과 2차 직업의 특성, 필살기는 끝까지 이어진다.</p>
${HEROES.map(h=>`== ${h.name}\n<p>[[h-${h.id}|${h.name}]]. ${h.job}. ${h.passive}.</p><div class="cards">${[2,3,4].flatMap(t=>JOBS.filter(j=>j.tier===t&&j.hero===h.id)).map(j=>`<a href="#j-${j.id}">${girl(j.id)}${j.name}<small>${TN[j.tier]}</small></a>`).join('')}</div>`).join('\n')}`);
const chg=id=>CHG[id]||null,tree=(h,me)=>`<div class="tree"><div><span>2차 (30층)</span><span>3차 (60층)</span><span>4차 (100층)</span></div>${JOBS.filter(j=>j.tier===2&&j.hero===h).flatMap(a=>KIN(a.id).map((b,i)=>{ const c=KIN(b.id)[0],l=x=>x?`<a class="${x.id===me?'me':''}" href="#j-${x.id}">${x.name}</a>`:'<span></span>'; return `<div>${i?'<span></span>':l(a)}${l(b)}${l(c)}</div>`; })).join('')}</div>`;
const box=(o,rows,z)=>`<div class="box" style="--c:${o.color};--z:${zone(z)}"><div class="t">${o.name}</div><div class="p">${pose(o.id,4)}${pose(o.id,0)}</div><dl>${rows.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></div>`;
for(const h of HEROES) page('h-'+h.id,h.name,'캐릭터',()=>{ const c=chg(h.id); return `${box(h,[['직업',h.job],['특성',h.passive],['필살기',`${h.skill}<br>${h.sdesc}`],['필살기 칸',h.need+'스핀'],['길게 누르기',c.name]],{rose:4,luna:6,mint:1}[h.id])}<p>${h.name}은(는) REIN SLOTS의 ${h.job} 캐릭터다. ${TIP[h.id][0]}</p>
== 능력
<ul><li><b>특성</b>: ${h.passive}</li><li><b>${h.skill}</b> (필살기, ${h.need}스핀마다): ${h.sdesc}</li><li><b>${c.name}</b> (길게 누르기): ${c.desc}</li></ul>
== 운영법
<p>${TIP[h.id][1]}</p>
== 진화
<p>30층, 60층, 100층을 깰 때마다 이어진 직업 하나를 고른다. 봇 기준으로는 ${JOBS.filter(j=>j.tier===2&&j.hero===h.id).sort((a,b)=>SIM.job[b.id]-SIM.job[a.id]).map(j=>`[[j-${j.id}|${j.name}]]`).join(', ')} 순서로 높이 갔다.</p>${tree(h.id)}`; },'');
for(const j of JOBS) page('j-'+j.id,j.name,TN[j.tier]+' 직업',()=>{ const h=hero(j.hero),r=root(j),c=chg(r.id)||chg(h.id),L=LINE(j.id).map(JOB),rank=JOBS.filter(x=>x.tier===j.tier).sort((a,b)=>SIM.job[b.id]-SIM.job[a.id]).indexOf(j)+1; const prev=JOB(j.from);
  return `${box(j,[['캐릭터',`[[h-${h.id}|${h.name}]]`],['단계',`${TN[j.tier]} (${TF[j.tier]}층)`],...(prev?[['이전',`[[j-${prev.id}|${prev.name}]]`]]:[]),...(KIN(j.id).length?[['다음',KIN(j.id).map(x=>`[[j-${x.id}|${x.name}]]`).join(', ')]]:[]),['필살기',`${r.skill}<br>${r.sdesc}`],['필살기 칸',r.need+'스핀'],['봇 순위',`${TN[j.tier]} ${JOBS.filter(x=>x.tier===j.tier).length}개 가운데 ${rank}위`]],{2:3,3:5,4:7}[j.tier])}<p><b>${j.name}</b>은(는) [[h-${h.id}|${h.name}]]의 ${TN[j.tier]} 직업이다. ${TF[j.tier]}층을 깨면 ${prev?`[[j-${prev.id}|${prev.name}]]에서`:''} 진화할 수 있다.</p>
== 능력
<ul><li><b>${j.t[0]}</b>: ${j.t[1]}</li><li><b>${j.t2[0]}</b>: ${j.t2[1]}</li></ul>
${j.tier>2?`=== 이어받는 능력\n<ul><li><b>${r.t[0]}</b>: ${r.t[1]}</li><li><b>${r.t2[0]}</b>: ${r.t2[1]}</li><li>${h.name} 특성: ${h.passive}</li></ul>${note(`3차와 4차의 당첨금 배수는 겹치지 않는다. 4차가 되면 배수는 4차의 것으로 바뀌고, 4차 설명에 없는 3차 능력은 그대로 남는다.`)}`:`=== 이어받는 능력\n<ul><li>${h.name} 특성: ${h.passive}</li></ul>`}
=== 필살기와 길게 누르기
<ul><li><b>${r.skill}</b> (${r.need}스핀마다): ${r.sdesc}</li><li><b>${c.name}</b>: ${c.desc}</li></ul>
== 운영법
<ul>${TIP[r.id].map(t=>`<li>${t}</li>`).join('')}</ul>
== 진화 경로
${tree(h.id,j.id)}`; },'');

page('charge','길게 누르기','기본',()=>`<p>SPIN 단추를 길게 누르면 게이지가 나오고, 놓는 순간에 따라 효과가 붙는다. 스핀이 도는 중에는 쓸 수 없다. 방식은 캐릭터마다 다르다.</p>
${[['sweet','로제: 알맞은 때에 놓기','게이지가 금색 칸에 왔을 때 놓는다.'],['hold','루나: 모았다가 놓기','칸이 하나씩 차고, 세 칸이 다 찬 다음에는 도로 줄어든다. 꽉 찬 순간은 약 0.3초다.'],['spin','민트: 움직이는 바늘 세우기','바늘이 좌우로 오간다. 가운데가 가장 좋은 칸이다.']].map(([t,a,d])=>`== ${a}\n<p>${d}</p>${T(['누가','이름','효과'],Object.entries(CHG).filter(([,c])=>c.t===t).map(([k,c])=>[hero(k)?`[[h-${k}|${hero(k).name}]]`:`[[j-${k}|${JOB(k).name}]] 갈래`,`<b>${c.name}</b>`,c.desc]))}`).join('\n')}`);

const TOTAL=ALL_SYMBOLS.reduce((a,s)=>a+s.w,0),FW=FRUITS.reduce((a,s)=>a+SYM[s].w,0);
const SP={wild:'어떤 심볼로든 대신 쓰인다',bomb:'나오기만 하면 베팅의 0.5~1.5배로 시작해, 다른 심볼 레벨이 오를수록 같이 커진다',double:'그 스핀의 줄 당첨이 두 배',gift:'나오기만 하면 베팅의 1~4배로 시작해, 다른 심볼 레벨이 오를수록 같이 커진다',mega:`세 개 이상이면 잭팟. 3×3에서 하나마다 베팅의 100배로 시작해, 다른 심볼 레벨이 오를수록 같이 커진다`};
page('symbols','심볼','아이템',()=>`<p>처음에는 과일 네 종류만 나온다. 나머지는 [[shop|상점]]에서 열어야 릴에 섞인다.</p>
== 보통 심볼
${T(['','이름','가치','처음 확률','다 열었을 때','여는 값'],ALL_SYMBOLS.filter(s=>!s.special).map(s=>({id:'sym-'+s.id,c:[ico(s.id),`<b>${s.name}</b>`,s.val,FRUITS.includes(s.id)?pc(s.w/FW):'',pc(s.w/TOTAL),n(PERMANENT_ITEMS.find(p=>p.sym===s.id)?.price||0).replace(/^0$/,'기본')]})),[2,3,4,5])}
<p>왕관 한 줄은 체리 한 줄의 ${SYM.crown.val/SYM.cherry.val}배다. 대신 훨씬 드물게 나온다.</p>
== 특수 심볼
${T(['','이름','하는 일','다 열었을 때','여는 값'],ALL_SYMBOLS.filter(s=>s.special).map(s=>({id:'sym-'+s.id,c:[ico(s.id),`<b>${s.name}</b>`,SP[s.id],pc(s.w/TOTAL),n(PERMANENT_ITEMS.find(p=>p.sym===s.id)?.price)]})),[3,4])}
== 심볼 진화
<p>보통 심볼은 코인으로 레벨을 올린다. 한 레벨마다 가치가 ×1.2, <b>5레벨마다 ×1.5가 더</b> 붙고 모습도 바뀐다. 모습은 ${(TIERS.length-1)*5}레벨 '${TIERS[TIERS.length-1].trim()}'까지 있고, 그 뒤로도 가치는 끝없이 오른다.</p>
${T(['','레벨','이름','가치'],TIERS.map((_,i)=>i*5).map(l=>[ico(l?'crown@'+l/5:'crown'),l,TIERS[l/5]+'왕관','×'+n(Math.round(1.2**l*1.5**(l/5)*10)/10)]),[1,3])}`);

page('shop','상점','아이템',()=>`<p>상점 탭에서 사는 것들이다. 잠긴 심볼을 열고, 연 심볼은 그 자리에서 강화한다. 코인으로 산 것은 <b>그 판에서만</b> 쓸 수 있고 새 판을 시작하면 사라진다. 판이 끝나도 남는 것은 [[#소모품|소모품]], [[meta|별조각 성장]], [[relics|유물]], [[union|유니온]]뿐이다.</p>
== 그리드
${T(['','이름','설명','값'],GRID_ITEMS.map(i=>({id:'s-'+i.id,c:[ico(i.e),`<b>${i.name}</b>`,i.desc,n(i.price)]})),[3])}
== 심볼 해금
${T(['','이름','설명','값'],PERMANENT_ITEMS.map(i=>[ico(i.sym),`<b>${SYM[i.sym].name}</b>`,i.desc,n(i.price)]),[3])}
== 강화
<p>살 때마다 값이 오른다. 표의 값은 1, 5, 10단계를 살 때다.</p>
${T(['','이름','한 단계마다','1','5','10'],UPGRADES.map(u=>({id:'s-'+u.id,c:[ico(u.e),`<b>${u.name}</b>`,u.desc+(u.maxLevel<1e9?` (최대 ${u.maxLevel})`:''),...[0,4,9].map(l=>l<u.maxLevel?big(upgradePrice(u,l)):'')]})),[3,4,5])}
== 콤보
${T(['','이름','설명','값'],BINGO_ITEMS.map(i=>({id:'s-'+i.id,c:[ico(i.e),`<b>${i.name}</b>`,i.desc,n(i.price)]})),[3])}
== 소모품
<p>코인이 아니라 별조각으로 산다. 개수 제한이 없고, 판이 끝나도 남아서 원하는 판에 쓸 수 있다.</p>
${T(['','이름','설명','별조각'],CONSUMABLE_ITEMS.map(i=>({id:'s-'+i.id,c:[ico(i.e),`<b>${i.name}</b>`,i.desc,i.price]})),[3])}`);

page('loot','전리품','아이템',()=>`<p>층을 깰 때마다 셋 가운데 하나를 고른다. 그 판에서만 남는다. 셋 중 하나는 한 번뿐인 능력, 둘은 겹쳐 쌓이는 전리품이다. 갖고 있지 않은 심볼에 붙는 것은 나오지 않는다.</p>
== 겹쳐 쌓이는 전리품
<p>같은 것을 또 집으면 곱해지거나 더해진다. 내가 키운 심볼에 붙는 것부터 고른다.</p>
${T(['','이름','효과','조건'],RELICS.map(r=>({id:'l-'+r.id,c:[ico(r.e),`<b>${r.name}</b>`,r.desc,r.bingo?'콤보 보너스':r.need&&!r.need.includes('cherry')?r.need.map(s=>SYM[s].name).join(', ')+(r.need.length>1?' 중 하나':''):'없음']})))}
== 한 번뿐인 능력
${T(['','이름','효과','조건'],MILESTONE_PERKS.map(r=>({id:'l-'+r.id,c:[ico(r.e),`<b>${r.name}</b>`,r.desc,r.req_sym?SYM[r.req_sym].name:r.syms?r.syms.map(s=>SYM[s].name).join(', ')+' 중 하나':'없음']})))}
<p>절멸은 보통 심볼이 네 종류 이하로 남으면 더 나오지 않는다. 그래서 새 심볼을 열어야 과일을 지울 기회도 생긴다.</p>`);

page('relics','유물','아이템',()=>`<p>별조각으로 뽑는 아이템이다. <b>판이 끝나도 남고</b>, 한 번에 ${RX_SLOTS}개까지 낀다. 같은 유물이 또 나오면 ${RX_MAX}단계까지 자란다. 판을 시작한 뒤에는 바꿔 낄 수 없다.</p>
== 뽑기
<ul><li>한 번에 별조각 ${GACHA_1}개, 열 번에 ${GACHA_10}개. <b>첫 한 번은 공짜</b>다.</li><li>열 번 안에 희귀 이상이 반드시 하나 나온다.</li><li>${PITY}번 안에 전설 이상이 반드시 하나 나온다.</li><li>${MYTH_PITY}번 안에 신화가 반드시 하나 나온다. 신화가 나오면 다시 처음부터 센다.</li></ul>
${T(['등급','확률','종류','다 자란 유물이 또 나오면'],GRADES.map((g,i)=>[`<span class="gr" style="--c:${g[1]}">${g[0]}</span>`,g[2]+'%',RX.filter(x=>x.g===i).length+'종',`별조각 ${RX_BACK[i]}개`]),[1,2])}
${GRADES.map((g,i)=>`== ${g[0]} 유물\n${T(['','이름','1단계',`${RX_MAX}단계`],RX.filter(x=>x.g===i).map(x=>({id:'r-'+x.id,c:[rxi(x.id),`<b>${x.name}</b>`,x.d(x.a),x.d(+(x.a+x.b*(RX_MAX-1)).toFixed(3))]})))}`).join('\n')}
== 어울리는 조합
<ul><li><b>용의 심장, 쌍둥이 전지, 메아리 종</b>: 필살기를 쉬지 않고 쓴다. 필살기가 빨리 차는 [[h-rose|로제]]와 가장 잘 맞는다.</li><li><b>짝수 주사위, 외눈 안경, 무한의 고리</b>: 모든 스핀에 배수가 붙고, 고리가 둘을 다 키운다.</li><li><b>금지된 책, 저주받은 반지, 네잎 책갈피</b>: 룰렛을 자주 돌려 저주를 힘으로 바꾼다.</li><li><b>조용한 종</b>과 [[j-high|하이롤러]]: 적게 맞을수록 센 직업이라 함께 쓰면 한 줄 당첨이 폭발한다.</li><li><b>유령 열쇠</b>와 [[j-thief|괴도]]: 남긴 스핀을 더 많이 다음 층으로 넘긴다.</li></ul>`);

page('meta','별조각 성장','아이템',()=>`<p>판이 끝나면 별조각을 받는다. 이걸로 사는 성장은 <b>다음 판에도 계속 남는다</b>. 새 판을 시작하기 전에만 살 수 있고, 살 때마다 값이 1개씩 오른다.</p>
== 살 수 있는 것
${T(['','이름','설명','첫 값','한도'],META_ITEMS.map(m=>({id:'m-'+m.id,c:[ico(m.e),`<b>${m.name}</b>`,m.desc,m.cost+'개',m.max>1e9?'없음':m.max+'번']})),[3,4])}
== 별조각 얻기
<ul><li>처음 시작하면 ${SEASON_GIFT}개를 준다.</li><li>보스를 잡을 때마다 3개.</li><li>판이 끝나면 간 층에 따라 받는다.</li></ul>
${T(['간 층','별조각'],[5,10,15,20,30,40,60,100].map(f=>[f+'층',SlotGame.prototype.runReward.call({floor:f})+'개']),[1])}
<p>높이 갈수록 층당 받는 양도 늘어난다. 낮은 층에서 여러 번 끝내는 것보다 한 번 높이 가는 편이 이득이다.</p>`);

page('union','유니온','시스템',()=>`<p>층을 깰 때마다 그때 하던 캐릭터의 <b>숙련도</b>가 오른다. 세 캐릭터의 숙련도를 합친 것이 유니온 레벨이다. 판이 끝나도 남고, 새 판을 해도 줄지 않는다.</p>
== 경험치
<p>한 층에 1, 10층마다 1씩 더 받고 보스는 3을 더 준다. 높이 갈수록 빨리 오른다. 한 캐릭터는 ${LV_MAX}레벨까지다.</p>${T(['숙련도','필요한 경험치 합','칭호'],[...TITLES].reverse().map(([l,t])=>[l,n(l>1?lvNeed(l):0),t]),[0,1])}
== 모두에게 주는 힘
<p>어느 캐릭터로 하든 세 캐릭터의 힘이 다 붙는다. 그래서 안 쓰던 캐릭터도 조금씩 키우는 것이 좋다.</p>${T(['캐릭터','힘','1레벨마다',LV_MAX+'레벨'],HEROES.map(h=>[`[[h-${h.id}|${h.name}]]`,UNION[h.id][0],'+'+pc(UNION[h.id][1]),'+'+pc(UNION[h.id][1]*LV_MAX)]),[2,3])}
== 숙련 보상
<p>그 캐릭터로 할 때만 붙는다. 한 캐릭터만 오래 한 사람을 위한 보상이다.</p>${T(['숙련도','보상'],MASTERY.map(m=>m),[0])}
== 유니온 레벨 보상
${T(['유니온 레벨','별조각'],UNION_GIFT.map(u=>u),[0,1])}
${note('유니온의 힘은 능력치 대결에도 들어간다.')}`);
page('wheel','룰렛','시스템',()=>{ const all=WHEELS.reduce((a,w)=>a+w.w,0); return `<p>${HEX_FLOOR}층부터 스핀이 끝날 때 ${pc(HEX_RATE)} 확률로 룰렛이 저절로 돈다. 좋은 일도 있고 나쁜 일(저주)도 있다.</p>
== 룰렛 종류
${T(['이름','나올 확률','설명','칸'],WHEELS.map(w=>{ const s=w.id==='one'?null:w.s().map(x=>typeof x==='string'?HEX.find(h=>h.id===x):x),c={}; s?.forEach(h=>c[h.name]=(c[h.name]||0)+1); return {id:'w-'+w.id,c:[`<b>${w.name}</b>`,pc(w.w/all),w.desc,s?Object.entries(c).map(([k,v])=>k+(v>1?' '+v+'칸':'')).join(', '):'돌리기 전에 정해진 한 가지로 여덟 칸이 다 찬다']}; }),[1])}
== 좋은 일
${T(['','이름','효과'],HEX.filter(h=>!h.bad).map(h=>[ico(h.e),`<b>${h.name}</b>`,h.desc]))}
== 나쁜 일
${T(['','이름','효과'],HEX.filter(h=>h.bad).map(h=>[ico(h.e),`<b>${h.name}</b>`,h.desc]))}
== 저주 피하기
<ul><li>[[j-sage|대현자]]와 [[j-cosmos|별의 신]]은 저주를 받지 않는다.</li><li>[[j-night|밤의 여왕]]과 [[j-abyss|심연의 여왕]]은 저주를 받으면 도리어 세진다.</li><li>[[j-fate|운명의 신]]은 룰렛이 두 배로 자주 나오고 언제나 좋은 일만 걸린다.</li><li>금지된 책 [[relics|유물]]은 저주를 막고 필살기를 채워 준다.</li></ul>`; });

page('monsters','몬스터','시스템',()=>`<p>스테이지는 다섯 층마다 바뀌고, ${ZONES.length*5}층을 넘으면 처음부터 다시 돈다. 스테이지마다 몬스터가 두 종류 산다. 몬스터 종류는 겉모습만 다르고 체력은 [[floors|층]]으로 정해진다.</p>
== 스테이지
${T(['층','스테이지','몬스터','',''],ZONES.map((z,i)=>[`${i*5+1}~${i*5+4}`,`<b>${z[0]}</b>`,MONSTERS[i].map(m=>m[1]).join(', '),mon(MONSTERS[i][0][0]),mon(MONSTERS[i][1][0])]))}
== 보스
<p>5층마다 나온다. 여섯 종류가 돌아가며 나오고, 새 판을 할 때마다 순서가 한 칸씩 밀린다. 보스를 잡으면 층 보상이 늘고 별조각 3개를 준다.</p>
${T(['','이름','규칙','대처법'],BOSSES.map(b=>({id:'b-'+b.id,c:[mon('b_'+b.id),`<b>${b.name}</b>`,b.desc,BOSS_TIP[b.id]||'']})))}
<p>[[j-thief|괴도]] 갈래에게는 보스 규칙이 통하지 않는다.</p>`);

page('floors','층별 체력','시스템',()=>{ const F=[...Array(10)].map((_,i)=>i+1).concat([15,20,25,30,35,40,45,50,55,60,70,80,90,100,120,150]); return `<p>몬스터 체력은 층수로만 정해진다. "필요한 배수"는 언제나 최대로 베팅할 때, ${SPINS}스핀 안에 잡으려면 한 스핀에 평균 베팅의 몇 배를 따야 하는지다.</p>
== 층 계산기
<div class="calc"><label for="fl">층</label><input id="fl" type="number" inputmode="numeric" min="1" max="150" value="30"><span id="flo"></span></div>
== 체력 표
${T(['층','기본 베팅','체력','필요한 배수'],F.map(f=>[f+(f%5?'':' 보스')+(({30:' (2차)',60:' (3차)',100:' (4차)'})[f]||''),big(floorBet(f)),big(hp(f)),'×'+ (v=>v<100?+v.toFixed(2):big(v))(hp(f)/SPINS/floorBet(f)/10)]),[1,2,3])}
== 층 보상
<p>층을 깨면 기본 베팅의 12배를 받는다. 남은 스핀 하나마다 1.5배가 붙고, 보스는 18배가 더 붙는다. 빨리 잡을수록 많이 받는다.</p>
== 마지막 층과 정복의 징표
<p>${LAST_FLOOR}층이 마지막 층이다. 깨면 판이 끝나고 <b>정복의 징표</b>를 하나 받는다. 새 판을 준비하는 창의 성장 탭에서 각인을 새긴다. 각인은 판이 끝나도 남고, 능력치 [[duel|대결]]에도 들어간다.</p>
${T(['각인','효과 (하나마다)','최대'],MARKS.map(m=>['<b>'+m.name+'</b>',m.desc,m.max]),[2])}`; });

page('quests','도전과제','시스템',()=>{ const all=QUESTS.reduce((a,q)=>a+q[3],0); return `<p>모두 ${QUESTS.length}개다. 깨면 KCM UNIVERSE 공용 <b>유니코인</b>을 받는다. 전부 깨면 ${n(all)}개다. 유니코인은 쓰러졌을 때 다시 일어나는 데 쓴다.</p>
${[['층과 보스',/^(floor|boss|onehit|last|back|phx)/],['직업',/^job/],['당첨',/^(big|jack|x500|quint|bingo|allin|solo|evo|grid|stack|bust)/],['유물과 룰렛',/^(pull|own|eq3|rx|hex|curse|god|x10)/],['대결',/^duel/],['꾸준히',/./]].reduce((a,[t,r])=>{ const L=QUESTS.filter(q=>!a.u.has(q)&&r.test(q[0])); L.forEach(q=>a.u.add(q)); a.h+=`== ${t}\n${T(['','이름','유니코인'],L.sort((x,y)=>x[3]-y[3]).map(q=>[ico(q[1]),q[2],n(q[3])]),[2])}\n`; return a; },{u:new Set(),h:''}).h}`; });

page('duel','대결과 관전','시스템',()=>`<p>랭킹 탭 아래쪽의 접속자 목록에서 신청한다. 두 사람이 모두 게임을 켜 두고 있어야 한다. 3, 5, 7판 가운데 골라 합계로 겨룬다.</p>
== 운 대결
<p>성장, 유물, 캐릭터 능력이 하나도 들어가지 않는다. 똑같은 슬롯을 돌리므로 처음 온 사람도 이길 확률이 반반이다. 판 크기를 3×3, 5×5, 10×10 가운데서 고른다. 10×10은 운 대결에서만 나온다.</p>
== 능력치 대결
<p>지금 하고 있는 판의 직업, 심볼, 강화, 전리품, 유물, 유니온을 전부 들고 싸운다. 규칙은 보통 몬스터를 잡을 때와 같다. 한 층의 스핀을 판 수대로 나눠, SPIN을 한 번 누르면 몇 스핀이 한꺼번에 나가고 준 피해를 모두 더해 겨룬다. 처형이나 저주처럼 체력에 비례하는 힘은 자기 조합이 한 층에서 보통 주는 피해를 기준으로 계산한다. 번갈아 한 번씩 때리고, 판마다 먼저 때리는 사람이 바뀐다. 필살기는 차는 대로 나가고 마지막 판에는 반드시 나간다. SPIN을 꾹 누르면 게이지를 채워 공격한다. 보스 규칙과 룰렛은 들어가지 않는다.</p>
== 공정성
<p>결과는 두 사람이 각자 낸 난수를 합쳐서 정한다. 신청한 쪽이 먼저 자기 난수의 지문을 보내 두기 때문에 어느 쪽도 결과를 고를 수 없다.</p>
== 친구 초대
<p>친구 초대하기를 누르면 링크가 나온다. 그 링크로 들어온 친구에게는 바로 대결 창이 뜬다.</p>
== 관전
<p>접속자 옆의 관전을 누르면 그 사람의 판을 실시간으로 본다. 응원 네 가지를 보낼 수 있다. 내 판을 보여 주기 싫으면 랭킹 탭이나 릴 옆의 눈 모양에서 끈다. 대결하는 화면은 아직 관전할 수 없다.</p>`);

page('cards','몬스터 카드','아이템',()=>`<p>몬스터를 잡으면 절반 확률로 그 몬스터의 카드 조각이 나온다. 보스는 반드시 준다. 조각 ${CARD_NEED[0]}개를 모으면 카드가 완성된다. 카드는 판이 끝나도 남는다.</p>
== 카드의 힘
<ul><li><b>모으기만 해도</b> 카드 레벨 하나마다 모든 당첨금이 1%씩 오른다.</li><li><b>장착한 ${CARD_SLOTS}장</b>은 저마다 특별한 힘을 낸다. 판을 준비할 때와 층을 깨고 전리품을 고를 때 바꿀 수 있으므로, 보스 앞에서 알맞은 카드로 갈아 끼우는 재미가 있다.</li><li>능력치 [[duel|대결]]에도 그대로 들어간다.</li></ul>
== 레벨
${T(['레벨','필요한 조각'],CARD_NEED.map((x,i)=>['Lv '+(i+1),x+'개']),[1])}
<p>카드가 생기기 전에 잡은 몬스터는 세 마리에 조각 하나로 쳐서 받는다.</p>
== 카드 목록
${T(['','몬스터','장착했을 때 (1레벨)','5레벨','나오는 곳'],CARDS.map(c=>{ const i=MONSTERS.findIndex(z=>z.some(m=>m[0]===c.id)); return {id:'c-'+c.id,c:[mon(c.id),`<b>${c.name}</b>`,c.d(c.a),c.d(c.a+c.b*4),c.boss?'보스 층':`${ZONES[i][0]} (${i*5+1}~${i*5+4}층)`]}; }))}`);

page('chars','캐릭터 카드','아이템',()=>`<p>해 본 캐릭터와 전직한 직업은 모두 캐릭터 카드가 된다. 카드는 <b>한 장만</b> 낄 수 있다. 끼고 있으면 스핀 중에 가끔 그 캐릭터가 나타나 패시브나 액티브 하나를 써 주고 간다. 지금 하는 캐릭터와 달라도 된다.</p>
== 레벨
<p>그 모습으로 층을 깰수록 레벨이 오르고, 오를수록 자주 나타난다.</p>
${T(['레벨','그 모습으로 깬 층','패시브 확률','액티브 확률'],[1,2,3,4,5].map(l=>['Lv '+l,l>1?CHAR_LV[l-2]+'층':'얻으면 바로',...CHAR_RATE(l).map(v=>pc(v,0))]),[1,2,3])}
== 갈래별 능력
<p>3차와 4차 직업은 2차의 능력을 더 세게 쓴다. 표는 2차와 4차의 수치다. 약한 직업일수록 카드로는 쓸모가 크도록 맞췄다.</p>
${T(['','카드','패시브','액티브','4차 패시브','4차 액티브'],[...HEROES.map(h=>h.id),...JOBS.filter(j=>j.tier===2).map(j=>j.id)].map(id=>{ const j=JOB(id),a=ASSIST[id](CHAR_S[j?2:0]),b=j?ASSIST[id](CHAR_S[4]):null; return {id:'cc-'+id,c:[girl(id),`<b>${LOOKS.find(l=>l.id===id).name}</b>`,`<b>${a[0]}</b><br>${a[1]}`,`<b>${a[2]}</b><br>${a[3]}`,b?b[1]:'',b?b[3]:'']}; }))}`);

page('chat','채팅','시스템',()=>`<p>게임 화면 위쪽의 말풍선 단추로 연다. 관전하는 화면에도 채팅 단추가 있고, 이때는 판을 보면서 칠 수 있게 아래쪽 절반만 덮는다.</p>
== 전체 채팅
<p>지금 게임을 켜 둔 사람끼리만 보인다. 어디에도 저장하지 않으므로 늦게 들어온 사람은 앞의 말을 볼 수 없고, 게임을 끄면 사라진다.</p>
== 개별 채팅
<p>둘만 보는 대화다. 서버에 남아서 상대가 접속하지 않았을 때도 보낼 수 있고, 보낸 시간과 읽음 표시가 나온다. 전체 채팅에서 이름을 누르거나 랭킹의 기록 창에서 시작한다.((상대가 채팅이 생긴 v56 뒤로 한 번은 접속했어야 보낼 수 있다.))</p>
<p>닉네임의 주인은 그 닉네임으로 채팅을 처음 연 기기다. 다른 기기에서 이어 보려면 쓰던 기기의 개별 탭 맨 아래에서 번호를 받아 새 기기에 넣는다. 번호는 10분 동안 한 번만 쓸 수 있다.</p>
== 차단
<p>차단하면 그 사람의 전체 채팅이 보이지 않고, 서로 개별 채팅을 보낼 수 없다.</p>`);

// 패치노트: 새 버전을 맨 위에 적는다. [버전, 날짜, 제목, {갈래:[줄]}]
const LOG=[
 ['68','12월 30일','신화 유물 보장',{추가:['[[relics|유물]]을 100번 뽑는 동안 신화가 한 번도 안 나오면 100번째는 반드시 신화다. 신화가 아직 없는 사람은 지금까지 뽑은 횟수도 쳐준다.'],변경:['신화 확률을 0.5%에서 1%로 올렸다. 일반은 58%에서 57.5%가 됐다.']}],
 ['67','12월 30일','설명 수정',{수정:['검성 설명에 당첨금 ×2가 두 번 적혀 있고 점성술사 설명에는 빠져 있던 것을 고쳤다. 실제 효과는 그대로다.']}],
 ['66','12월 29일','4차 각성과 150층 정복',{추가:['[[floors|150층]]이 마지막 층이 됐다. 깨면 정복의 징표를 하나 받고, 징표로 영원히 남는 각인을 새긴다. 힘의 각인 하나가 모든 당첨금 ×100이다.','4차 직업에 <b>각성</b>이 생겼다. 층이 하나 오를 때마다 당첨금이 ×1.07씩 더 붙는다. 100층이면 약 ×811이다.','4차 직업 전용 등장 컷과 마지막 폭발 연출.','랭킹과 기록 창에 장착한 카드가 보인다.'],변경:['4차 직업의 기본 당첨금 배수를 ×25~70에서 ×100~400으로 올렸다. 영원의 마녀와 시간의 신은 ×25다.','약한 2차, 3차 직업과 로제, 민트를 상향했다. 너프한 캐릭터는 없다.','숙련도 100 보상: 층이 오를 때마다 당첨금 ×1.03씩 더, 층마다 스핀 +2, 별조각 150개.']}],
 ['65','12월 29일','서브 캐릭터 장면',{추가:['[[chars|캐릭터 카드]]의 캐릭터가 액티브를 쓰면 그 캐릭터의 필살기 장면이 나온다. 능력치 [[duel|대결]]에서도 나온다.'],수정:['당첨이 난 스핀에서 캐릭터 카드가 능력을 써도 화면에 안 나타나던 것을 고쳤다.']}],
 ['64','12월 29일','턴제 대결',{변경:['능력치 [[duel|대결]]이 턴제가 됐다. 번갈아 돌리고, 때릴 때마다 그 직업의 공격 장면이 상대 캐릭터를 향해 나온다. 판마다 먼저 때리는 사람이 바뀐다.','승부가 나면 이긴 쪽의 마무리 장면이 나온다.']}],
 ['63','12월 29일','새 배경 음악',{변경:['스테이지 음악 14곡과 보스 음악 2곡, 깊은 층 음악 3곡을 새로 썼다. 전주, 절, 후렴이 있는 1분 반에서 2분 반짜리 곡이다.','가락에 화음이 따라붙고 메아리와 울림이 생겼다.']}],
 ['62','12월 29일','캐릭터 카드와 소모품 정리',{추가:['[[chars|캐릭터 카드]]가 생겼다. 해 본 캐릭터와 전직한 직업이 카드가 되고, 한 장을 끼면 스핀 중에 가끔 나타나 능력을 써 준다.','판을 준비하는 창과 층을 깬 뒤 전리품을 고르는 창에서 카드를 바꿀 수 있다.','소모품에 WILD 한 줌, 필살기 병, 모래 한 줌이 생겼다.'],변경:['다음 스핀 2배가 3배로 올랐다.','채팅을 열면 마지막으로 보던 대화가 나온다.'],삭제:['럭키 스핀과 스핀 보호를 없앴다. 갖고 있던 것은 별조각으로 돌려준다.']}],
 ['61','12월 29일','몬스터 카드',{추가:['[[cards|몬스터 카드]]가 생겼다. 몬스터를 잡으면 조각이 나오고, 모으면 카드가 된다. 서른네 장이 저마다 다른 힘을 가졌고 세 장까지 장착한다.','카드 도전과제 네 개가 생겼다.']}],
 ['60','12월 29일','상점 개편',{변경:['상점과 업그레이드를 한 탭으로 합쳤다. 잠긴 심볼을 열면 그 자리에서 바로 강화한다.','원래 업그레이드 탭은 유물, 전리품, 직업, 유니온, 설정을 모은 정보 탭이 됐다.','다이아, 머니백, 왕관, BOMB, 번개, 선물, MEGA가 싸지고 더 자주 나온다. 다이아, 머니백, 왕관은 당첨금도 올랐다.','소모품은 별조각으로 산다. 개수 제한이 없고 판이 끝나도 남는다.'],삭제:['과일 억제를 없앴다. 이번 판에서 이미 산 효과는 남는다.']}],
 ['59','12월 29일','채팅 알림',{추가:['채팅이 오면 화면 위에 알림 띠가 뜨고, 누르면 그 대화가 열린다. 말풍선 단추에는 새 글 수가 나온다.','전체 채팅 알림은 채팅 창 위쪽에서 끌 수 있다.']}],
 ['58','12월 29일','3차 직업 강화',{변경:['3차 직업의 당첨금 배율이 네 배가 됐다. 시공술사와 예언자는 원래 세서 두 배만 올랐다.','4차 직업도 3차와 벌어지게 다섯 배로 올렸다. 영원의 마녀와 시간의 신은 1.5배만 올랐다.'],수정:['화면을 길게 눌러도 글자가 선택되거나 메뉴가 뜨지 않는다.']}],
 ['57','12월 29일','통계와 새 심볼',{추가:['판 통계가 생겼다. 배당표의 통계 탭과 판이 끝난 뒤의 통계 탭에서 딜이 나온 곳, 번 돈과 쓴 돈, 몇 배짜리 공격이 몇 번 나왔는지, 캐릭터와 직업별 평균 딜을 본다.','태초 다음으로 성운, 천둥, 용신, 차원, 영겁, 창세 [[symbols|심볼]]이 생겼다. 45레벨부터 70레벨까지 5레벨마다 바뀐다.','부활할지 고를 때 한 방에 잡을 확률과 다섯 스핀 안에 잡을 확률이 나오고, 공격력을 자세히 볼 수 있다.','별조각 성장에 버는 코인이 ×1.25가 되는 코인 배수가 생겼다.'],삭제:['벨 지참을 없앴다. 산 사람에게는 별조각 4개를 돌려준다.']}],
 ['56','12월 29일','채팅, 대결 전면 개편',{추가:['[[chat|전체 채팅과 개별 채팅]]이 생겼다. 관전 중에도 쓸 수 있다.','운 대결의 판 크기를 3×3, 5×5, 10×10 가운데서 고를 수 있다.','위키에 패치노트 문서가 생겼고, 공략의 통계를 지금 규칙으로 다시 쟀다.','랭킹과 기록 창에 다른 사람의 공격력이 나온다.'],변경:['능력치 [[duel|대결]]이 보통 몬스터를 잡는 것과 같은 규칙으로 바뀌었다. 유물, 유니온, 콤보 무료, 처형, 저주, 되감기가 모두 들어간다.','SPIN 한 번에 한 층의 스핀을 나눠 몰아친다.'],수정:['과일을 절멸시켜도 대결에는 네 종류가 다시 나오던 버그를 고쳤다.']}],
 ['55','12월 29일','대결 손질',{추가:['대결 화면 위에 두 사람의 공격력이 나온다.','능력치 대결에서도 [[charge|꾹 누르기]]로 공격할 수 있다.','랭킹과 기록 창에서 낀 유물과 가진 유물을 볼 수 있다.'],수정:['능력치 대결에서 직업이 빠지고 전직 전 캐릭터로 싸우던 버그를 고쳤다.']}],
 ['54','12월 29일','폭탄 밸런스',{변경:['BOMB, 선물, MEGA 보너스가 다른 심볼의 레벨을 따라 커진다.','스캐터 보너스 강화와 MEGA 잭팟 강화는 살 때마다 ×1.12씩 곱으로 쌓인다.','폭탄 연쇄는 2배에서 3배로, 더 큰 폭죽은 ×1.5에서 ×1.55로 올랐다.','배당표에 폭탄과 선물이 주는 실제 금액이 나온다.']}],
 ['53','12월 29일','이펙트 다시 보기',{추가:['열어 본 캐릭터와 직업의 필살기, 잭팟, 처형 장면을 기록 창과 진화 탭에서 다시 볼 수 있다.']}],
 ['50 ~ 52','12월 29일','화면 다듬기',{추가:['진화 직업 설명에 닫기 단추가 생겼다.'],수정:['심볼이 바뀔 때 판이 길어지던 버그를 고쳤다.','배당표와 진화 화면의 글자와 숫자가 두 줄로 쪼개지던 문제를 고쳤다.']}],
 ['49','12월 29일','자연 스테이지와 유니온',{추가:['자연 스테이지 6곳과 몬스터 12마리가 늘었다.','심볼 진화가 네 단계 늘었다.','한 캐릭터를 오래 키우면 모든 캐릭터가 세지는 [[union|유니온]]이 생겼다.','자동 단추를 꾹 누르면 전리품까지 골라 주는 완전 자동이 된다.']}],
 ['47 ~ 48','12월 29일','기록 지키기',{추가:['기기와 서버에 기록을 따로 백업한다.'],변경:['판 정리 창을 탭으로 나눠 한 화면에 담았다.'],수정:['빈 기록이 진짜 기록을 덮어쓰던 버그를 고쳤다.']}],
 ['45 ~ 46','12월 29일','난이도 완화',{추가:['이 위키가 생겼다.','코인이 바닥나면 판마다 한 번 비상금이 나온다.'],변경:['2차 전직까지 가기가 쉬워졌다.','가시 인형이 한 층에 깎는 체력을 30%로 묶었다.','필살기 12개와 능력 이벤트를 새로 그렸다.']}],
 ['43 ~ 44','12월 29일','의견함과 관전',{추가:['편지 단추로 의견을 보낼 수 있다.','다른 사람의 판을 실시간으로 [[duel|관전]]하고 응원할 수 있다.']}],
 ['41 ~ 42','12월 29일','친구 초대',{추가:['초대 링크로 들어오면 바로 대결을 신청할 수 있다.','대결 전적을 운 대결과 능력치 대결로 나눠 본다.']}],
 ['37 ~ 40','12월 29일','유물 뽑기',{추가:['별조각으로 뽑는 [[relics|유물]]과 룰렛 일곱 종류가 생겼다.','SPIN을 길게 눌러 모으는 [[charge|꾹 누르기]]가 생겼다.','닉네임을 바꿀 수 있다.','도전과제가 91개로 늘었다.'],변경:['몬스터 22마리와 이펙트를 새로 그렸다.','영창은 가득 찬 뒤 다시 줄어든다.']}],
 ['34 ~ 36','12월 29일','직업별 연출',{추가:['직업마다 잭팟, 필살기, 능력 장면이 따로 생겼다.','처형, 사망, 부활, 보스 등장 장면이 생겼다.','스테이지마다 배경과 음악이 다르다.','공격력 확률 그래프가 생겼다.'],변경:['새 판은 언제나 처음 캐릭터로 시작한다.']}],
 ['31 ~ 33','12월 29일','3차와 4차 전직',{추가:['60층 3차, 100층 4차 전직이 생겼고 직업이 한 갈래로 이어진다.','[[wheel|운명의 룰렛]]이 생겼다.','배경 음악과 효과음이 생겼다.'],변경:['한 층의 스핀이 12번이 되고 난이도를 새로 짰다.']}],
 ['28 ~ 29','12월 29일','대결과 2차 전직',{추가:['실시간 [[duel|대결]]이 생겼다.','30층에서 2차 직업 아홉 가지로 전직한다.','캐릭터별 기록과 플레이 시간을 볼 수 있다.'],수정:['콤보 무료가 5×5에서 끝없이 반복되던 버그를 고쳤다.']}],
 ['24 ~ 27','12월 28일 ~ 29일','다시 태어난 REIN SLOTS',{추가:['도트 그림, 끝없는 층과 몬스터, 캐릭터 세 명, 심볼 진화, 도전과제와 유니코인이 들어갔다.'],변경:['랭킹을 새로 짜고 기록을 시즌 단위로 초기화했다. 처음 시작하면 별조각 20개를 받는다.']}],
];
page('patch','패치노트','기본',()=>`<p>REIN SLOTS가 버전마다 무엇이 달라졌는지 적는 문서다. 새 버전이 위에 온다. 아주 작은 수정은 적지 않는다.</p>
<p>지금 버전은 <b>v${LOG[0][0]}</b>이다. 바뀐 내용이 보이지 않으면 게임을 새로 고치면 된다.</p>
${LOG.map(([v,d,t,o])=>`== v${v} ${t}\n<p class="cat">2026년 ${d}</p>${Object.entries(o).map(([k,L])=>`<p><b>${k}</b></p><ul>${L.map(x=>`<li>${x}</li>`).join('')}</ul>`).join('')}`).join('\n')}`,'');
for(const [v,,t] of LOG) item('v'+v+' '+t,'패치노트','patch');

page('faq','자주 묻는 것','기본',()=>`== 새 판을 하면 뭐가 남나
<p>[[meta|별조각 성장]], [[relics|유물]], [[union|유니온]], 최고 기록, 도전과제가 남는다. 코인, 심볼, 강화, 전리품, 직업은 처음으로 돌아간다.</p>
== 직업이 풀렸는데 왜 기본 캐릭터로 시작하나
<p>원래 그렇다. 직업은 판마다 30층, 60층, 100층에서 다시 고른다. 전에 고른 것과 다른 갈래로 가 볼 수 있다.</p>
== 영창은 마법사만 되나
<p>루나 갈래만 쓴다. 로제는 발도, 민트는 배짱이다. [[charge|길게 누르기]] 참고.</p>
== 폰을 바꾸면 기록이 사라지나
<p>같은 닉네임으로 들어오면 이어진다. 다른 사람이 못 들어오게 하려면 랭킹 탭에서 PIN을 걸어 둔다.</p>
== 닉네임을 바꾸고 싶다
<p>게임 화면 왼쪽 위의 닉네임을 누르면 된다.</p>`);

// 아이템도 검색에 걸리게
for(const s of ALL_SYMBOLS) item(s.name,'심볼','symbols','sym-'+s.id,ico(s.id));
for(const r of RELICS) item(r.name,'전리품','loot','l-'+r.id,ico(r.e)); for(const r of MILESTONE_PERKS) item(r.name,'전리품','loot','l-'+r.id,ico(r.e));
for(const c of CARDS) item(c.name+' 카드','몬스터 카드','cards','c-'+c.id); for(const x of RX) item(x.name,GRADES[x.g][0]+' 유물','relics','r-'+x.id,rxi(x.id));
for(const i of [...GRID_ITEMS,...UPGRADES,...BINGO_ITEMS,...CONSUMABLE_ITEMS]) item(i.name,'상점','shop','s-'+i.id,ico(i.e));
for(const m of META_ITEMS) item(m.name,'별조각 성장','meta','m-'+m.id,ico(m.e)); for(const w of WHEELS) item(w.name,'룰렛','wheel','w-'+w.id);
for(const h of HEX) item(h.name,'룰렛','wheel',null,ico(h.e)); for(const b of BOSSES) item(b.name,'보스','monsters','b-'+b.id); for(const m of MONSTERS.flat()) item(m[1],'몬스터','monsters');
for(const j of JOBS.filter(j=>j.tier===2)) item(j.skill,j.name+' 필살기','j-'+j.id); for(const h of HEROES) item(h.skill,h.name+' 필살기','h-'+h.id);
for(const j of JOBS) for(const t of [j.t,j.t2]) item(t[0],j.name+' 능력','j-'+j.id);

// ── 문서 그리기: == 문단, === 작은 문단, [[문서|글]], ((각주))
const NAV=['main','patch','guide','basic','heroes','relics','cards','chars','loot','shop','symbols','monsters','floors','wheel','meta','union','charge','quests','duel','chat','faq'];
$('nav').innerHTML=NAV.map(i=>`<a href="#${i}">${i==='main'?'대문':P[i].t}</a>`).join('');
const J=(w,ok)=>{ const c=w.charCodeAt(w.length-1)-44032; return c>=0&&c<11172&&c%28?ok[0]:ok[1]; };
function draw(){
  let id=location.hash.slice(1)||'main'; if(!P[id]) id='main'; const p=P[id]; let a=0,b=0,open=false,fn=[]; const toc=[];
  let h=p.body().replace(/([가-힣]+)(<\/b>|\]\])?은\(는\)/g,(m,w,e='')=>w+e+J(w,['은','는'])).replace(/\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g,(m,i,t)=>`<a href="#${i}">${t}</a>`).replace(/\[\[#([^|\]]+)\|([^\]]+)\]\]/g,(m,i,t)=>`<a href="#" data-sec="${i}">${t}</a>`).replace(/\(\((.+?)\)\)/g,(m,t)=>{ fn.push(t); return `<sup><a href="#" data-to="fn${fn.length}" id="fr${fn.length}">[${fn.length}]</a></sup>`; });
  h=h.replace(/^(={2,3}) (.+)$/gm,(m,e,t)=>{ if(e==='=='){ a++; b=0; toc.push([a+'.',t,'s'+a,'']); const o=open?'</section>':''; open=true; return `${o}<section><h2 id="s${a}"><button type="button" aria-expanded="true">접기</button><span class="n">${a}.</span>${t}</h2>`; } b++; toc.push([`${a}.${b}.`,t,`s${a}-${b}`,'s']); return `<h3 id="s${a}-${b}"><span class="n">${a}.${b}.</span>${t}</h3>`; })+(open?'</section>':'');
  const T0=id!=='main'&&toc.length>2?`<div class="toc"><b>목차</b>${toc.map(([k,t,i,c])=>`<a class="${c}" href="#" data-to="${i}"><i>${k}</i>${t}</a>`).join('')}</div>`:'',at=h.indexOf('<section>');
  $('doc').innerHTML=(id==='main'?'':`<h1>${p.t}</h1><p class="cat">분류: ${p.cat}</p>`)+(at<0?h:h.slice(0,at)+T0+h.slice(at))+(fn.length?`<div class="fn">${fn.map((t,i)=>`<p id="fn${i+1}"><a href="#" data-to="fr${i+1}">[${i+1}]</a> ${t}</p>`).join('')}</div>`:'');
  document.title=id==='main'?'REIN 위키':p.t+' - REIN 위키'; const up=id.startsWith('h-')||id.startsWith('j-')?'heroes':id; for(const l of $('nav').children){ const on=l.hash==='#'+up; on?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'); if(on) $('nav').scrollLeft=l.offsetLeft-60; }
  const f=$('fl'); if(f){ const go=()=>{ const v=Math.max(1,Math.min(300,Math.floor(+f.value||1))); $('flo').textContent=`체력 ${big(hp(v))}, 기본 베팅 ${big(floorBet(v))}`; }; f.oninput=go; go(); }
}
let goal=null;
function mark(i){ const e=i&&$(i); if(!e) return scrollTo(0,0); const s=e.closest('section'); if(s) fold(s,false); e.scrollIntoView({block:e.tagName==='TR'?'center':'start'}); if(e.tagName==='TR'){ e.classList.add('hit'); setTimeout(()=>e.classList.remove('hit'),2500); } }
function fold(s,v){ s.toggleAttribute('data-shut',v); const b=s.querySelector('h2 button'); b.textContent=v?'펼치기':'접기'; b.setAttribute('aria-expanded',!v); }
addEventListener('hashchange',()=>{ draw(); mark(goal); goal=null; });
$('doc').addEventListener('click',e=>{ const b=e.target.closest('h2 button'); if(b){ const s=b.closest('section'); return fold(s,!s.hasAttribute('data-shut')); }
  const l=e.target.closest('a[data-to],a[data-sec]'); if(!l) return; e.preventDefault(); if(l.dataset.to) return mark(l.dataset.to); const h=[...document.querySelectorAll('#doc h2')].find(x=>x.lastChild.textContent===l.dataset.sec); if(h) mark(h.id); });
// ── 검색
const q=$('q'),sug=$('sug'); let L=[],cur=0;
const find=v=>{ v=v.replace(/\s/g,'').toLowerCase(); return A.map(x=>{ const t=x.t.replace(/\s/g,'').toLowerCase(),i=t.indexOf(v); return [i<0?99:(t===v?0:i+1)+(x.at===undefined?0:.5),x]; }).filter(x=>x[0]<99).sort((a,b)=>a[0]-b[0]).slice(0,12).map(x=>x[1]); };
function show(){ const v=q.value.trim(); if(!v){ sug.hidden=true; return; } L=find(v); cur=0; sug.hidden=false; sug.innerHTML=L.length?L.map((x,i)=>`<a href="#${x.id}" data-i="${i}" class="${i?'':'on'}">${x.ic||''}<span>${x.t}</span><small>${x.s}</small></a>`).join(''):'<p>찾는 문서가 없다. 다른 낱말로 찾아보자.</p>'; }
function go(x){ if(!x) return; sug.hidden=true; q.value=''; q.blur(); if(location.hash==='#'+x.id){ draw(); mark(x.at); } else { goal=x.at; location.hash=x.id; } }
q.oninput=q.onfocus=show; sug.onclick=e=>{ const a=e.target.closest('a'); if(a){ e.preventDefault(); go(L[+a.dataset.i]); } };
q.onkeydown=e=>{ if(e.key==='Escape') sug.hidden=true; if(e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); cur=(cur+(e.key==='ArrowDown'?1:-1)+L.length)%Math.max(1,L.length); [...sug.children].forEach((c,i)=>c.classList.toggle('on',i===cur)); } };
$('sf').onsubmit=e=>{ e.preventDefault(); if(!sug.hidden) go(L[cur]); }; document.addEventListener('pointerdown',e=>{ if(!e.target.closest('#sf')) sug.hidden=true; });
draw();
globalThis.WIKI={pages:Object.keys(P),items:A.length};
}
