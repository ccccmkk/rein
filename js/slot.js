// img/sprites.png의 칸 순서 (tools/sprites.py의 NAMES와 같아야 한다)
const SPRITES=["cherry", "lemon", "orange", "grape", "bell", "star", "diamond", "money", "crown", "wild", "bomb", "double", "gift", "mega", "coin", "shard", "grid4", "grid5", "x2", "clover", "shield", "target", "magnet", "diag", "blast", "flame", "battery", "fruits", "eye", "ticket", "mirror", "bag", "chart", "down", "trophy", "sound", "mute", "knob", "cross", "glass", "skull", "cherry@1", "lemon@1", "orange@1", "grape@1", "bell@1", "star@1", "diamond@1", "money@1", "crown@1", "cherry@2", "lemon@2", "orange@2", "grape@2", "bell@2", "star@2", "diamond@2", "money@2", "crown@2", "cherry@3", "lemon@3", "orange@3", "grape@3", "bell@3", "star@3", "diamond@3", "money@3", "crown@3", "cherry@4", "lemon@4", "orange@4", "grape@4", "bell@4", "star@4", "diamond@4", "money@4", "crown@4", "uni", "medal", "m_slime", "m_bat", "m_shroom", "m_ghost", "m_crab", "m_wisp", "b_nofruit", "b_nodiag", "b_short", "b_nowild", "b_noscat", "b_tax"];
const ALL_SYMBOLS = [
  {id:'cherry', e:'cherry', name:'체리',   val:10,  w:22},
  {id:'lemon',  e:'lemon', name:'레몬',   val:15,  w:18},
  {id:'orange', e:'orange', name:'오렌지', val:20,  w:15},
  {id:'grape',  e:'grape', name:'포도',   val:30,  w:12},
  {id:'bell',   e:'bell', name:'벨',     val:40,  w:9},
  {id:'star',   e:'star', name:'별',     val:60,  w:7},
  {id:'diamond',e:'diamond', name:'다이아', val:90,  w:4},
  {id:'money',  e:'money', name:'머니백', val:140, w:2.5},
  {id:'crown',  e:'crown', name:'왕관',   val:240, w:1.5},
  {id:'wild',   e:'wild', name:'WILD',   val:0,   w:3,  special:'wild'},
  {id:'bomb',   e:'bomb', name:'BOMB',   val:0,   w:2,  special:'bomb'},
  {id:'double', e:'double', name:'2배 ALL', val:0,   w:1.5,special:'double'},
  {id:'gift',   e:'gift', name:'선물',   val:0,   w:1,  special:'gift'},
  {id:'mega',   e:'mega', name:'MEGA',   val:0,   w:1.5,special:'mega'},
];
const SYM = Object.fromEntries(ALL_SYMBOLS.map(s=>[s.id,s]));

// Symbol suppression shop items (reduce weight by 10% per purchase, max 5 stacks)
const SUPPRESS_ITEMS = [
  {id:'sup_cherry', sym:'cherry', e:'cherry', name:'체리 억제', price:500,  maxStack:5, desc:'체리 출현 확률 -10% (최대 5회 구매)'},
  {id:'sup_lemon',  sym:'lemon',  e:'lemon', name:'레몬 억제', price:600,  maxStack:5, desc:'레몬 출현 확률 -10% (최대 5회 구매)'},
  {id:'sup_orange', sym:'orange', e:'orange', name:'오렌지 억제',price:800,  maxStack:5, desc:'오렌지 출현 확률 -10% (최대 5회 구매)'},
  {id:'sup_grape',  sym:'grape',  e:'grape', name:'포도 억제', price:1000, maxStack:5, desc:'포도 출현 확률 -10% (최대 5회 구매)'},
];

const PERMANENT_ITEMS = [
  {id:'unlock_bell',   sym:'bell',    price:800,   desc:'벨 심볼 추가 (체리의 4배)'},
  {id:'unlock_star',   sym:'star',    price:2000,  desc:'별 심볼 추가 (희귀)'},
  {id:'unlock_diamond',sym:'diamond', price:5000,  desc:'다이아 심볼 추가 (고배율)'},
  {id:'unlock_money',  sym:'money',   price:12000, desc:'머니백 심볼 추가 (초고배율)'},
  {id:'unlock_crown',  sym:'crown',   price:30000, desc:'왕관 심볼 추가 (최고배율)'},
  {id:'unlock_wild',   sym:'wild',    price:3000,  desc:'WILD 심볼 추가 - 모든 심볼 대체'},
  {id:'unlock_bomb',   sym:'bomb',    price:6000,  desc:'BOMB 심볼 추가 - 등장하면 베팅의 0.5~1.5배'},
  {id:'unlock_double', sym:'double',  price:8000,  desc:'번개 심볼 추가 - 줄 당첨 2배'},
  {id:'unlock_gift',   sym:'gift',    price:18000, desc:'선물 심볼 추가 - 등장하면 베팅의 1~4배'},
  {id:'unlock_mega',   sym:'mega',    price:50000, desc:'MEGA 심볼 추가 - 3개 이상이면 잭팟'},
];

const GRID_ITEMS = [
  {id:'grid_4x4', size:4, price:5000,  e:'grid4', name:'4×4 그리드', desc:'4×4 그리드 해금 — 더 많은 라인'},
  {id:'grid_5x5', size:5, price:20000, e:'grid5', name:'5×5 그리드', desc:'5×5 그리드 해금 — 최대 스케일'},
];

const CONSUMABLE_ITEMS = [
  {id:'con_2x',      price:1,   name:'다음 스핀 2배',   e:'x2',  desc:'다음 1회 스핀 당첨금 2배', effect:'double_spin'},
  {id:'con_lucky',   price:0.5, name:'럭키 스핀',       e:'clover',  desc:'다음 1회 스핀, 체리·레몬을 뺀 심볼 확률 2배', effect:'lucky'},
  {id:'con_jackpot', price:3,   name:'잭팟 부스터',     e:'mega',  desc:'다음 스핀 MEGA 등장 확률 4배', effect:'jackpot_boost'},
  {id:'con_shield',  price:0.5, name:'스핀 보호',       e:'shield',  desc:'다음 1회 스핀 패배하면 베팅 반환', effect:'shield'},
];

const BINGO_ITEMS = [
  {id:'bingo_basic', price:1800, e:'target', name:'콤보 보너스', desc:'같은 심볼이 여러 줄에 동시 당첨되면 보너스. 전체 줄 당첨은 FULL BINGO'},
];

// Roguelike milestone perks
const MILESTONE_PERKS = [
  // Symbol removal
  {id:'rm_cherry',    e:'cherry!', name:'체리 절멸',    desc:'체리를 풀에서 영구 제거 → 상위 심볼 확률 UP', type:'remove_sym', sym:'cherry'},
  {id:'rm_lemon',     e:'lemon!', name:'레몬 절멸',    desc:'레몬을 풀에서 영구 제거 → 상위 심볼 확률 UP', type:'remove_sym', sym:'lemon'},
  {id:'rm_orange',    e:'orange!', name:'오렌지 절멸',  desc:'오렌지를 풀에서 영구 제거 → 상위 심볼 확률 UP', type:'remove_sym', sym:'orange'},
  {id:'rm_grape',     e:'grape!', name:'포도 절멸',    desc:'포도를 풀에서 영구 제거 → 상위 심볼 확률 UP', type:'remove_sym', sym:'grape'},
  // Probability boosts
  {id:'wild_magnet',  e:'magnet', name:'WILD 자석',    desc:'WILD 등장 확률 ×2', type:'wild_weight', req_sym:'wild'},
  {id:'boost_bell',   e:'bell', name:'벨 마스터',    desc:'벨 등장 확률 ×3', type:'weight_boost', sym:'bell', mult:3, req_sym:'bell'},
  {id:'boost_premium',e:'diamond', name:'고급 집중',    desc:'다이아·머니백·왕관 등장 확률 각 ×2', type:'weight_boost_multi', syms:['diamond','money','crown'], mult:2},
  {id:'boost_star',   e:'star', name:'별 집중',      desc:'별 등장 확률 ×4', type:'weight_boost', sym:'star', mult:4, req_sym:'star'},
  // Special perks
  {id:'diag_boost',   e:'diag', name:'대각선 강화',  desc:'대각선 라인 당첨 배율 ×2', type:'diag_boost'},
  {id:'scatter_max',  e:'blast', name:'스캐터 맥스',  desc:'BOMB·선물 보너스 항상 최대치', type:'scatter_max'},
  {id:'streak_bonus', e:'flame', name:'연승 보너스',  desc:'3연승 이상이면 줄 당첨금 +25%', type:'streak'},
  {id:'losing_charge',e:'battery', name:'패배 충전',    desc:'연속 패배마다 다음 당첨금 +20% 누적 (최대 ×3)', type:'losing_charge'},
  {id:'fruit_combo',  e:'fruits', name:'과일 콤보',    desc:'4종류 과일이 다 나오면 베팅의 50% 보너스', type:'fruit_combo'},
  {id:'mega_sense',   e:'eye', name:'MEGA 감각',    desc:'MEGA 2개만 있어도 작은 잭팟 + 등장 확률 ×1.5', type:'mega_sense', req_sym:'mega'},
  {id:'free_spin',    e:'ticket', name:'콤보 무료',    desc:'콤보 달성 시 다음 스핀 무료 (층마다 5번까지, 무료 스핀에서는 안 나온다)', type:'free_spin'},
  {id:'crown_power',  e:'crown', name:'왕관의 힘',    desc:'왕관 라인 당첨 배율 ×3', type:'crown_power', req_sym:'crown'},
  {id:'bomb_chain',   e:'bomb', name:'폭탄 연쇄',    desc:'BOMB 2개↑ 등장시 보너스 2배', type:'bomb_chain', req_sym:'bomb'},
  {id:'sym_mirror',   e:'mirror', name:'심볼 미러',    desc:'모든 심볼 기본 가치 영구 +10 추가', type:'sym_val_flat'},
];

// ── 끝없는 층 ──
// 층마다 정해진 스핀 안에 목표만큼 따야 다음 층으로 간다. 5층마다 보스 규칙이 붙는다.
const FLOOR_SPINS = 20;
const nice = v => { const p=10**Math.max(0,Math.floor(Math.log10(v))-1); return Math.round(v/p)*p; };
const floorBet = f => nice(10*1.3**(f-1));
const oldNeed = f => 0.5*1.15**(f-1)*1.014**((f-1)**2);
const DV = 2, SPINS = 12; // DV: 난이도 규칙 번호. 하던 판은 끝날 때까지 옛 규칙(1)으로 간다
const floorNeed = f => 10**(-.36+[[1,6,.16],[6,30,.30],[30,60,.26],[60,100,.245],[100,1e9,.28]].reduce((a,[x,y,k])=>a+Math.max(0,Math.min(f,y)-x)*k,0)); // 층마다 몇 배씩 단단해지는지 구간별로
const BOSSES = [
  {id:'nofruit', name:'썩은 호박',  desc:'과일 줄은 30% 덜 준다'},
  {id:'nodiag',  name:'벽돌 골렘',  desc:'대각선 줄이 막힌다'},
  {id:'short',   name:'시계 도둑',  desc:'스핀이 4번 줄어든다'},
  {id:'nowild',  name:'가면 광대',  desc:'WILD가 드물게 나온다'},
  {id:'noscat',  name:'젖은 화약통',  desc:'폭탄과 선물이 터지지 않는다'},
  {id:'tax',     name:'세금 돼지', desc:'당첨금 25% 빼앗김'},
];
const ZONES = [['네온 골목',0],['용암 금고',95],['깊은 바다',-70],['버섯 숲',-140],['얼음 궁전',-40],['별무덤',40]];

// 몇 번이고 겹쳐 쌓는 유물
const RELICS = [
  {id:'r_line',   e:'chart',  name:'줄 강화',      desc:'모든 줄 당첨금 ×1.15'},
  {id:'r_fruit',  e:'fruits', name:'과일 축제',    desc:'과일 네 종류 당첨금 ×1.35', need:['cherry','lemon','orange','grape']},
  {id:'r_metal',  e:'bell',   name:'종과 별',      desc:'벨과 별 당첨금 ×1.4', need:['bell','star']},
  {id:'r_gem',    e:'diamond',name:'보석 세공',    desc:'다이아, 머니백, 왕관 당첨금 ×1.5', need:['diamond','money','crown']},
  {id:'r_wild',   e:'wild',   name:'조커의 힘',    desc:'당첨 줄의 WILD 1개당 배율 +30%', need:['wild']},
  {id:'r_scatter',e:'blast',  name:'더 큰 폭죽',   desc:'폭탄, 선물, MEGA 보너스 ×1.5', need:['bomb','gift','mega']},
  {id:'r_combo',  e:'target', name:'콤보 증폭',    desc:'콤보 보너스 ×1.6', bingo:true},
  {id:'r_crit',   e:'double', name:'치명타',       desc:'8% 확률로 당첨금 3배. 겹칠수록 자주'},
  {id:'r_time',   e:'glass',  name:'모래시계',     desc:'층마다 스핀 +1'},
  {id:'r_first',  e:'x2',     name:'먼저 치기',    desc:'층의 첫 3스핀 당첨금 ×1.4'},
  {id:'r_last',   e:'flame',  name:'뒷심',         desc:'층의 마지막 3스핀 당첨금 ×1.5'},
  {id:'r_save',   e:'bag',    name:'저금통',       desc:'층을 깰 때마다 보상 코인 +60%'},
];
// 도전과제: [id, 아이콘, 이름, 유니코인, 지금 값, 목표]
const QUESTS = [
  ...[[3,5],[5,10],[10,20],[15,30],[20,50],[30,80],[40,120],[50,200]].map(([f,c])=>['floor'+f,'trophy',f+'층 도달',c,g=>g.bestFloor,f]),
  ...[[1,10],[5,30],[20,80],[100,300]].map(([n,c])=>['boss'+n,'skull',`보스 ${n}번 꺾기`,c,g=>g.bosses,n]),
  ...[[100,5],[1000,20],[10000,100]].map(([n,c])=>['spin'+n,'flame',`${n.toLocaleString()}번 돌리기`,c,g=>g.spinCount,n]),
  ...[[1e4,5,'1만'],[1e6,20,'100만'],[1e8,40,'1억'],[1e12,80,'1조'],[1e16,150,'1경']].map(([n,c,t])=>['total'+t,'coin',`전체 코인 ${t}`,c,g=>g.totalEarn,n]),
  ['duel1','flame','대결 첫 승리',20,g=>g.duelW,1],
  ['duel10','trophy','대결 10번 이기기',80,g=>g.duelW,10],
  ['job1','x2','첫 2차 전직',50,g=>g.jobs.length,1],
  ['job60','flame','첫 3차 전직',200,g=>g.jobs.filter(j=>JOB(j).tier===3).length,1],
  ['job100','crown','첫 4차 전직',1000,g=>g.jobs.filter(j=>JOB(j).tier===4).length,1],
  ['job3','crown','한 캐릭터의 2차 직업 다 열기',150,g=>Math.max(...HEROES.map(h=>JOBS.filter(j=>j.tier===2&&j.hero===h.id&&g.jobs.includes(j.id)).length)),3],
  ['job9','shard','2차 직업 9개 모두 열기',500,g=>g.jobs.filter(j=>JOB(j).tier===2).length,9],
  ['evo1','bell@1','첫 진화',10,g=>Math.max(0,...Object.values(g.symLv)),5],
  ['evo4','crown@4','우주 심볼 만들기',100,g=>Math.max(0,...Object.values(g.symLv)),20],
  ['grid5','grid5','5×5 그리드 해금',15,g=>Math.max(...g.unlockedGridSizes),5],
  ['stack5','target','같은 유물 5번 겹치기',30,g=>Math.max(0,...Object.values(g.relics)),5],
  ['big','x2','베팅의 10배 당첨',5],
  ['jackpot','crown','JACKPOT 터뜨리기',40],
  ['x500','diamond','베팅의 500배 당첨',100],
  ['quint','fruits','같은 심볼로 5줄 당첨',20],
  ['bingo','grid4','모든 줄 당첨',80],
  ['allin','bag','올인하고 이기기',25],
  ['last','glass','마지막 스핀에 층 깨기',25],
  ['bust','skull','첫 파산',5],
];
const MONSTERS = [['m_slime','슬라임'],['m_bat','박쥐'],['m_shroom','독버섯'],['m_ghost','유령'],['m_crab','집게발'],['m_wisp','도깨비불']];
// 고를 수 있는 캐릭터. need번 돌리면 필살기가 찬다
const HEROES = [
  {id:'rose', name:'로제', job:'26세 · 사무라이', color:'#ff8cb8', passive:'줄 당첨금 ×1.3',              skill:'일섬',      sdesc:'다음 스핀 당첨금 3배', need:7},
  {id:'luna', name:'루나', job:'28세 · 마녀', color:'#a884f0', passive:'WILD를 갖고 시작', skill:'별의 문',   sdesc:'다음 스핀 가운데 릴이 전부 WILD', need:14},
  {id:'mint', name:'민트', job:'25세 · 바니걸',  color:'#58d0a8', passive:'층 보상 코인 ×1.7, 시작 코인 +500', skill:'공짜 표', sdesc:'다음 2번은 코인도 스핀도 안 쓴다', need:10},
];
// 2차 직업: 30층을 깰 때마다 하나씩 열린다. 원래 특성은 남고 필살기는 새것으로 바뀐다
const JOB_FLOOR = 30, JOB_FLOORS = {30:2,60:3,100:4};
const JOBS = [
  {id:'sword', hero:'rose', name:'검성', color:'#7cc8ff', e:'flame', t:['검기','베팅 이상 딴 스핀이 이어질 때마다 당첨금 +15% (최대 8번). 끊기면 절반만 남는다'], t2:['명경지수','검기가 가득 차면 필살기가 두 배로 빨리 찬다'], skill:'만개', sdesc:'다음 스핀에서 제일 비싼 줄을 다섯 번 더 벤다', need:8},
  {id:'oni', hero:'rose', name:'나찰', color:'#ff5a5a', e:'skull', t:['처형','몬스터 체력이 18% 밑으로 떨어지면 그 자리에서 끝낸다'], t2:['피 냄새','처형으로 층을 깨면 다음 층 첫 6스핀 당첨금 ×1.5'], skill:'참월', sdesc:'다음 스핀 당첨금 2배. 몬스터가 약해져 있을수록 최대 7배', need:8},
  {id:'dance', hero:'rose', name:'쌍검무희', color:'#c49cff', e:'mirror', t:['두 칸 베기','같은 심볼이 두 칸만 이어져도 당첨 (세 칸의 15%)'], t2:['왼손 칼','15% 확률로 당첨금을 한 번 더 받는다'], skill:'난무', sdesc:'3스핀 동안 왼손 칼이 반드시 나간다', need:9},
  {id:'chrono', hero:'luna', name:'시간술사', color:'#80f0e4', e:'glass', t:['되감기','이 층을 깨기에 모자란 스핀은 50% 확률로 되감아 스핀과 베팅을 돌려받는다'], t2:['느린 시계','층마다 스핀 +3'], skill:'어제의 별', sdesc:'이 층에서 가장 컸던 당첨을 다음 스핀에 두 번 더 받는다', need:10},
  {id:'curse', hero:'luna', name:'흑마술사', color:'#ff5cc8', e:'eye', t:['저주','스핀마다 몬스터 체력을 갉아먹는다. 오래 싸울수록 아프다 (한 층에 최대 60%)'], t2:['제물','WILD가 나오면 저주가 한 단계 더 깊어진다'], skill:'영혼 계약', sdesc:'몬스터 체력의 25%를 바로 깎는다', need:14},
  {id:'star', hero:'luna', name:'점성술사', color:'#ffe468', e:'star', t:['박힌 별','WILD가 나온 자리는 다음 스핀에도 WILD로 남는다'], t2:['별빛 줄','WILD가 낀 줄은 당첨금 ×1.8'], skill:'유성우', sdesc:'다음 스핀에 WILD가 여러 칸 쏟아진다', need:12},
  {id:'high', hero:'mint', name:'하이롤러', color:'#ffcc48', e:'coin', t:['큰손','크게 걸수록 당첨금이 붙는다. 2배 +30%, 5배 +80%, 10배 +150%'], t2:['개평','꽝이 나면 베팅의 절반을 돌려받는다'], skill:'더블 업', sdesc:'다음 스핀 당첨금이 반반 확률로 10배 또는 그대로', need:9},
  {id:'magic', hero:'mint', name:'마술사', color:'#78a8ff', e:'gift', t:['바꿔치기','20% 확률로 심볼 하나를 가장 비싸지는 심볼로 바꾼다'], t2:['빈 모자','꽝이 나면 다음 스핀은 반드시 바꿔치기한다'], skill:'대마술', sdesc:'다음 스핀에 심볼 세 개를 바꿔치기한다', need:9},
  {id:'thief', hero:'mint', name:'괴도', color:'#b080ff', e:'bag', t:['규칙 훔치기','보스 규칙이 통하지 않고, 보스 층 당첨금 ×2'], t2:['시간 훔치기','남긴 스핀을 다음 층으로 가져간다 (최대 5번)'], skill:'한탕', sdesc:'몬스터 남은 체력의 40%를 코인으로 훔친다', need:11},
];
JOBS.forEach(j=>j.tier=2);
// 3차(60층)와 4차(100층). 앞 직업의 특성과 필살기는 그대로 두고 위에 쌓인다
JOBS.push(
  {id:'saint', tier:3, hero:'rose', name:'천검', color:'#ffe9a0', e:'crown', t:['하늘의 검','당첨금 ×2. 당첨 줄이 3개 이상이면 ×3'], t2:['한 획','필살기를 쓴 스핀은 당첨금 ×2 더']},
  {id:'asura', tier:3, hero:'rose', name:'수라', color:'#ff7a3c', e:'flame', t:['살의','당첨금 ×2. 같은 층에서 스핀을 쓸수록 10%씩 더 세진다'], t2:['아수라참','15% 확률로 당첨금 ×4']},
  {id:'sage', tier:3, hero:'luna', name:'대현자', color:'#9ce4ff', e:'eye', t:['천문','당첨금 ×2. 판에 나온 WILD 하나마다 +20% (최대 6개)'], t2:['깨달음','룰렛의 저주를 받지 않는다']},
  {id:'night', tier:3, hero:'luna', name:'밤의 여왕', color:'#b48cff', e:'glass', t:['밤의 장막','당첨금 ×2. 스핀마다 몬스터 체력을 3%씩 더 갉아먹는다'], t2:['저주 사랑','룰렛의 저주를 받으면 도리어 3스핀 동안 당첨금 ×3']},
  {id:'empress', tier:3, hero:'mint', name:'여제', color:'#ffd24a', e:'crown', t:['황금 옥좌','당첨금 ×2.5. 베팅할 때 코인을 절반만 낸다'], t2:['조공','층 보상 코인 ×2']},
  {id:'phantom', tier:3, hero:'mint', name:'환영', color:'#d8e4ff', e:'mirror', t:['잔상','당첨금 ×2. 20% 확률로 스핀 횟수를 쓰지 않는다'], t2:['속임수','꽝이 나면 필살기가 두 칸 더 찬다']},
  {id:'bloom', tier:4, hero:'rose', name:'벚꽃의 신', color:'#ffb4d8', e:'star', t:['만개한 신','당첨금 ×4'], t2:['꽃보라','3번째 스핀마다 당첨금 ×3']},
  {id:'cosmos', tier:4, hero:'luna', name:'별의 신', color:'#a0c8ff', e:'star', t:['우주','당첨금 ×2.5. WILD가 1.2배 자주 나온다'], t2:['첫 별','층의 첫 스핀은 가운데 릴이 전부 WILD']},
  {id:'fate', tier:4, hero:'mint', name:'운명의 신', color:'#ffe27a', e:'clover', t:['운명','당첨금 ×8'], t2:['정해진 행운','룰렛이 두 배로 자주 나오고 언제나 축복이 걸린다']},
);
const JOB = id => JOBS.find(j=>j.id===id)||null;
// 운명의 룰렛: 스핀 뒤에 가끔 돌아간다
const HEX_FLOOR = 4, HEX_RATE = .05;
const HEX = [
  {id:'weak',  bad:1, e:'skull',  name:'무력',        desc:'3스핀 동안 당첨금 절반', left:3},
  {id:'time',  bad:0, e:'glass',  name:'덤',          desc:'이번 층 스핀 +2'},
  {id:'seal',  bad:1, e:'mute',   name:'봉인',        desc:'3스핀 동안 WILD가 나오지 않는다', left:3},
  {id:'heal',  bad:1, e:'magnet', name:'되살아남',    desc:'몬스터 체력 20% 회복'},
  {id:'rage',  bad:0, e:'flame',  name:'신들린 손',   desc:'3스핀 동안 당첨금 ×2', left:3},
  {id:'clock', bad:1, e:'down',   name:'시간 도둑',   desc:'이번 층 스핀 -2'},
  {id:'full',  bad:0, e:'battery',name:'각성',        desc:'필살기가 바로 가득 찬다'},
  {id:'rob',   bad:1, e:'bag',    name:'금고털이',    desc:'가진 코인 15%를 잃는다'},
];
const LOOKS = [...HEROES,...JOBS]; // img/heroes.png, img/poses.png 순서
const TIERS = ['','빛나는 ','황금 ','수정 ','우주 '];

// 그리드 크기별 지급 계수. 시뮬레이션으로 맞춘 값 (tools/sim.js)
const PAY_SCALE = {3:0.37, 4:0.118, 5:0.052};
const MEGA_SCALE = {3:1, 4:0.3, 5:0.12};
const COMBO_MULTS = {2:1, 3:2, 4:5, 5:15};
const COMBO_SCALE = {3:1, 4:0.2, 5:0.06};
const COMBO_NAMES = {2:'페어', 3:'트리플', 4:'쿼드', 5:'퀸테트'};
const CON_MAX = 5;
const FRUITS = ['cherry','lemon','orange','grape'];
// 시즌이 바뀌면 옛 기록은 PIN만 남기고 처음부터. 대신 별조각을 준다
const SEASON = 2, SEASON_GIFT = 20;
const seasonState = s => !s||(s.season||0)>=SEASON ? s : {pin:s.pin??null,meta:{},shards:SEASON_GIFT,season:SEASON,gift:true};
const SAVE_KEY = globalThis.REIN_DEMO ? 'rein_demo_save' : 'rein_save';
const AUTO_FLOOR = 3; // 이 층을 밟아 보면 자동 스핀이 열린다

// 판이 끝나도 남는 성장. 별조각으로 산다
const META_ITEMS = [
  {id:'m_start', e:'bag', name:'두둑한 주머니', desc:'시작 코인 +500',            max:Infinity, cost:2},
  {id:'m_luck',  e:'clover', name:'타고난 운',     desc:'모든 줄 당첨금 ×1.1',        max:Infinity, cost:3},
  {id:'m_bell',  e:'bell', name:'벨 지참',       desc:'벨을 해금한 채로 시작',     max:1, cost:4},
  {id:'m_wild',  e:'wild', name:'WILD 지참',     desc:'WILD를 해금한 채로 시작',   max:1, cost:8},
  {id:'m_perk',  e:'target', name:'첫수 유물',     desc:'시작할 때 유물 하나 선택',  max:1, cost:6},
];

const UPGRADES = [
  {
    id:'up_match_mult', name:'매치 배율 강화', e:'double',
    desc:'줄 배율 전체 +6%',
    maxLevel:Infinity, basePrice:400, priceScale:1.9,
  },
  {
    id:'up_sym_val', name:'심볼 가치 강화', e:'chart',
    desc:'모든 심볼 가치 +5%',
    maxLevel:Infinity, basePrice:300, priceScale:1.8,
  },
  {
    id:'up_scatter_bonus', name:'스캐터 보너스 강화', e:'blast',
    desc:'BOMB·선물 스캐터 보너스 +15%',
    maxLevel:Infinity, basePrice:500, priceScale:2.0,
  },
  {
    id:'up_wild_power', name:'WILD 파워 강화', e:'wild',
    desc:'당첨 줄의 WILD 1개당 배율 +10%',
    maxLevel:Infinity, basePrice:2000, priceScale:2.1,
  },
  {
    id:'up_mega_jackpot', name:'MEGA 잭팟 강화', e:'mega',
    desc:'MEGA 잭팟 보너스 +30%',
    maxLevel:Infinity, basePrice:20000, priceScale:2.1,
  },
  {
    id:'up_sym_suppress', name:'하위 심볼 약화', e:'down',
    desc:'체리/레몬/오렌지/포도 출현 확률 -3% (누적)',
    maxLevel:8, basePrice:800, priceScale:2.8,
  },
];

function upgradePrice(upg, currentLevel){
  return Math.round(upg.basePrice * Math.pow(upg.priceScale, currentLevel));
}

class SlotGame{
  constructor(){
    this.balance=1000;
    this.bet=10;
    this.gridSize=3;
    this.unlockedGridSizes=new Set([3]);
    this.unlockedSymIds=new Set(['cherry','lemon','orange','grape']);
    this.ownedConsumables={};
    this.activeEffects=new Set();
    this.upgradeLevels={};
    this.bingoPurchased=false;
    this.pendingConsumable=null;
    this.spinCount=0;
    this.activePerks=[];
    this.weightBoosts={};
    this.extraSymVal=0;
    this.winStreak=0;
    this.loseStreak=0;
    this.freeSpin=false;
    this.pendingMilestone=null;
    this.maxCoins=1000;
    this.suppressLevels={};
    // 판(run) 단위 기록과 영구 성장
    this.runSpins=0;
    this.runMax=1000;
    this.runNo=1;
    this.shards=0;
    this.meta={};
    this.pin=null;
    this.savedAt=0;
    this.floor=1;
    this.floorSpins=0;
    this.floorWin=0;
    this.bestFloor=1;
    this.relics={};
    this.symLv={};
    // 랭킹용 기록
    this.runEarn=0;
    this.bestRun=0;
    this.totalEarn=0;
    this.bestSpin=0;
    this.bosses=0;
    this.duelW=0; this.duelL=0; this.duelD=0;
    this.revives=0;
    this.hero=null;
    this.charge=0;
    this.skillOn=false;
    this.freeLeft=0; this.freeGot=0; this.wasFree=false;
    this.dv=DV; this.hex=[]; this.job3=null; this.job4=null; this.playSec=0; this.runSec=0; this.hs={}; this.jobs=[]; this.job=null; this.jobPick=false; this.js={}; this.lastHit=0;
    this._rebuildPool();
    this._resetGrid();
    this.spinning=false;
    this.history=[];
  }

  get free(){ return this.freeSpin||this.freeLeft>0; }
  get broke(){ return !this.free&&this.balance<1; }

  // 캐릭터는 판을 시작하기 전에만 바꾼다 (예전 저장처럼 아직 없으면 언제든 고른다)
  setHero(id){
    if(!HEROES.some(h=>h.id===id)||(this.hero&&this.runSpins>0)) return false;
    if(this.hero!==id){ this.hero=id; this.job=this.jobsOf(id)[0]?.id||null; this.job3=this.job?this.jobsOf(id,3)[0]?.id||null:null; this.job4=this.job3?this.jobsOf(id,4)[0]?.id||null:null; }
    this.charge=0; this.skillOn=false; this.js={};
    if(this.runSpins===0) this._startBonus();
    else if(id==='luna'){ this.unlockedSymIds.add('wild'); this._rebuildPool(); }
    return true;
  }
  get heroInfo(){ const h=HEROES.find(h=>h.id===this.hero),j=JOB(this.job); return h?j?{...h,look:this.look,job:j.name,color:(JOB(this.look)||j).color,skill:j.skill,sdesc:j.sdesc,need:j.need,j}:{...h,look:h.id}:null; }
  // 캐릭터별 기록: f 최고 층, n 끝낸 판, e 한 판 최고 점수, s 시간(초), b 보스, j 직업별 최고 층
  log(){
    if(!this.hero) return; const h=this.hs[this.hero]||(this.hs={...this.hs,[this.hero]:{f:1,n:0,e:0,s:0,b:0,j:{}}})[this.hero];
    h.f=Math.max(h.f,this.floor); h.e=Math.max(h.e,this.runEarn); for(const q of [this.job,this.job3,this.job4]) if(q) h.j[q]=Math.max(h.j[q]||0,this.floor); return h;
  }
  jobsOf(hero,t=2){ return JOBS.filter(j=>j.tier===t&&j.hero===hero&&this.jobs.includes(j.id)); }
  // 열어 둔 직업은 새 판을 시작하기 전에 바꿀 수 있다
  setJob(id,t=JOB(id)?.tier||2){ if(this.runSpins>0||(id&&(!this.jobs.includes(id)||JOB(id)?.hero!==this.hero))||(t===3&&!this.job)||(t===4&&!this.job3)) return false; if(t===2){ this.job=id||null; if(!id) this.job3=this.job4=null; } else if(t===3){ this.job3=id||null; if(!id) this.job4=null; } else this.job4=id||null; this.charge=0; this.skillOn=false; this.js={}; return true; }
  // 30층을 깬 뒤의 전직
  takeJob(id){ const j=JOB(id); if(!this.jobPick||!j||j.hero!==this.hero||j.tier!==this.jobPick) return false; if(!this.jobs.includes(id)) this.jobs=[...this.jobs,id]; if(j.tier===2) this.job=id; else if(j.tier===3) this.job3=id; else this.job4=id; this.jobPick=false; this.charge=this.heroInfo.need; this.skillOn=false; this.freeLeft=0; this.js={}; return true; }
  // 화면에 띄울 지금 특성 상태
  get jobNote(){ const s=this.js; return {sword:s.edge?`검기 ${s.edge}`:'',oni:s.blood?`피 냄새 ${s.blood}`:'',dance:s.wild?`난무 ${s.wild}`:'',curse:s.deep?`저주 ${s.deep}`:'',star:s.held?.length?`박힌 별 ${s.held.length}`:'',magic:s.sure?'빈 모자':'',thief:s.carry?`훔친 스핀 ${s.carry}`:''}[this.job]||''; }
  get look(){ return this.job4||this.job3||this.job||this.hero; }
  get jobTitle(){ const j=JOB(this.look); return j?j.name:''; }
  // 스핀 뒤에 룰렛이 도는지 뽑는다. 결과는 바로 적용된다
  rollHex(){
    if(this.dv<2||this.floor<HEX_FLOOR||this.floorState!=='play'||Math.random()>=HEX_RATE*(this.job4==='fate'?2:1)) return null;
    const list=this.job4==='fate'?HEX.filter(h=>!h.bad):HEX,h=list[Math.floor(Math.random()*list.length)]; let how='';
    if(h.bad&&this.job3==='sage') return {h,how:'block'};
    if(h.bad&&this.job3==='night'){ this.hex=[...this.hex.filter(x=>x.id!=='rage3'),{id:'rage',left:3,m:3}]; return {h,how:'love'}; }
    if(h.left) this.hex=[...this.hex.filter(x=>x.id!==h.id),{id:h.id,left:h.left}];
    if(h.id==='time') this.js.extra=(this.js.extra||0)+2;
    if(h.id==='clock') this.js.extra=(this.js.extra||0)-Math.min(2,this.spinsLeft-1);
    if(h.id==='heal') this.floorWin=Math.max(0,this.floorWin-Math.round(this.target*.2));
    if(h.id==='rob') this.balance=Math.max(1,Math.round(this.balance*.85));
    if(h.id==='full') this.charge=this.heroInfo?.need||0;
    return {h,how};
  }
  hexOn(id){ return this.hex.find(x=>x.id===id&&x.left>0); }
  get hexNote(){ return this.hex.map(x=>({weak:'무력',seal:'봉인',rage:x.m?'저주 사랑':'신들린 손'}[x.id])+' '+x.left).join(' '); }
  get rule(){ return this.job==='thief'?null:this.boss?.id; }
  get skillReady(){ return !!this.hero&&!this.skillOn&&this.charge>=this.heroInfo.need; }
  useSkill(){
    if(this.spinning||!this.skillReady) return false;
    this.charge=0;
    if(this.job==='curse') this._hurt('eye','영혼 계약',this.target*.25);
    else if(this.job==='thief'){ const d=Math.round((this.target-this.floorWin)*.4); this._hurt('bag','한탕',d); this.balance+=d; this.runEarn+=d; this.totalEarn+=d; this.bestRun=Math.max(this.bestRun,this.runEarn); this.runMax=Math.max(this.runMax,this.balance); this.maxCoins=Math.max(this.maxCoins,this.balance); }
    else if(this.job==='dance') this.js.wild=3;
    else if(this.hero==='mint'&&!this.job) this.freeLeft=2; else this.skillOn=true;
    return true;
  }

  // 코인과 상관없이 몬스터 체력만 깎는다
  _hurt(e,name,d){ d=Math.min(Math.round(d),this.target-this.floorWin); if(d<=0) return null; this.floorWin+=d; return {e,name,add:d}; }
  relic(id){ return this.relics[id]||0; }
  get boss(){ return this.floor%5?null:BOSSES[(this.floor/5-1+this.runNo-1)%BOSSES.length]; }
  get zone(){ return ZONES[Math.floor((this.floor-1)/5)%ZONES.length]; }
  // 층의 몬스터: 딴 코인이 그대로 피해가 된다
  get monster(){ const b=this.boss; return b?['b_'+b.id,b.name]:MONSTERS[(this.floor*7+this.runNo)%MONSTERS.length]; }
  get spinsMax(){ return (this.dv>1?SPINS:FLOOR_SPINS)+(this.js.extra||0)+this.relic('r_time')-(this.rule==='short'?4:0)+(this.job==='chrono'?3:0)+(this.js.carry||0); }
  get spinsLeft(){ return Math.max(0,this.spinsMax-this.floorSpins); }
  get target(){ const f=this.floor; return nice(floorBet(f)*(this.dv>1?SPINS*floorNeed(f):FLOOR_SPINS*oldNeed(f))); }
  get floorState(){ return this.floorWin>=this.target?'clear':this.spinsLeft<=0&&!this.free?'fail':'play'; }
  // 층에 실패했을 때 유니코인으로 스핀 5번을 더 산다. 한 판에 살 때마다 두 배
  get reviveCost(){ return 20*2**this.revives; }
  revive(){ this.revives++; this.floorSpins=Math.max(0,this.spinsMax-5); if(this.balance<floorBet(this.floor)*5) this.balance=floorBet(this.floor)*5; this.fitBet(); }
  floorReward(){
    const b=floorBet(this.floor);
    return Math.round(b*(12+(this.boss?18:0)+this.spinsLeft*1.5)*(1+0.6*this.relic('r_save'))*(this.job3==='empress'?2:1)*(this.hero==='mint'?1.7:1));
  }
  // 층을 깼다: 보상을 받고 다음 층으로. 유물 고르기는 pendingMilestone이 맡는다
  nextFloor(){
    const got=this.floorReward(),boss=!!this.boss;
    this.balance+=got; this.runMax=Math.max(this.runMax,this.balance); this.maxCoins=Math.max(this.maxCoins,this.balance);
    if(boss){ this.shards+=3; this.bosses++; const h=this.log(); if(h) h.b++; }
    const was=this.bet/floorBet(this.floor);
    const old=this.js; this.js={edge:old.edge||0,blood:this.job==='oni'&&old.killed?6:0,carry:this.job==='thief'?Math.min(5,this.spinsLeft):0,wild:old.wild||0,sure:old.sure};
    const up=JOB_FLOORS[this.floor]; if(up&&this.hero&&(up===2||(up===3&&this.job)||(up===4&&this.job3))) this.jobPick=up;
    this.floor++; this.freeGot=0; this.floorSpins=0; this.floorWin=0;
    this.bestFloor=Math.max(this.bestFloor,this.floor);
    this.bet=floorBet(this.floor)*([1,2,5,10].includes(was)?was:1); this.fitBet();
    this.pendingMilestone='floor';
    return {got,boss};
  }

  symMult(id){ const lv=this.symLv[id]||0; return 1.2**lv*1.5**Math.floor(lv/5); }
  symTier(id){ return Math.min(4,Math.floor((this.symLv[id]||0)/5)); }
  symName(id){ return TIERS[this.symTier(id)]+SYM[id].name; }
  symPrice(id){ return nice(SYM[id].val*14*(this.dv>1?3:1.8)**(this.symLv[id]||0)); }
  levelSym(id){
    const p=this.symPrice(id);
    if(this.balance<p||!this.unlockedSymIds.has(id)||SYM[id].special) return false;
    this.balance-=p; this.symLv={...this.symLv,[id]:(this.symLv[id]||0)+1};
    return true;
  }
  // 심볼 하나에 붙는 유물 배율
  relicMult(id){
    const g=FRUITS.includes(id)?1.35**this.relic('r_fruit'):id==='bell'||id==='star'?1.4**this.relic('r_metal'):1.5**this.relic('r_gem');
    return g*1.15**this.relic('r_line');
  }

  runReward(){ return Math.max(1,Math.floor(this.floor*0.8+this.floor**1.5/12)); }

  // 새 판: 진행은 비우고 별조각과 영구 성장, 최고 기록만 남긴다
  newRun(){
    const h=this.log(); if(h) h.n++;
    const gain=this.runReward();
    const keep={duelW:this.duelW,duelL:this.duelL,duelD:this.duelD,shards:this.shards+gain,meta:this.meta,maxCoins:this.maxCoins,spinCount:this.spinCount,runNo:this.runNo+1,pin:this.pin,bestFloor:this.bestFloor,bestRun:this.bestRun,totalEarn:this.totalEarn,bestSpin:this.bestSpin,bosses:this.bosses,hero:this.hero,dv:DV,jobs:this.jobs,job:this.job,job3:this.job3,job4:this.job4,playSec:this.playSec,hs:this.hs};
    this.applyState(keep);
    this._startBonus();
    return gain;
  }

  _startBonus(){
    this.balance=1000+500*(this.meta.m_start||0)+(this.hero==='mint'?500:0);
    this.bet=10;
    this.unlockedSymIds=new Set(FRUITS);
    if(this.hero==='luna') this.unlockedSymIds.add('wild');
    this.runMax=this.balance;
    if(this.meta.m_bell) this.unlockedSymIds.add('bell');
    if(this.meta.m_wild) this.unlockedSymIds.add('wild');
    if(this.meta.m_perk) this.pendingMilestone='start';
    this._rebuildPool();
    this._resetGrid();
  }

  metaPrice(item){ return item.cost+(this.meta[item.id]||0); }

  buyMeta(id){
    const item=META_ITEMS.find(i=>i.id===id);
    const lv=this.meta[id]||0;
    // 새 판을 시작하기 전에만 살 수 있다
    if(!item||this.runSpins>0||lv>=item.max||this.shards<this.metaPrice(item)) return false;
    this.shards-=this.metaPrice(item);
    this.meta={...this.meta,[id]:lv+1};
    this._startBonus();
    return true;
  }

  // 베팅은 층의 기본값에 1, 2, 5, 10배. 모자라면 남은 코인을 전부 건다
  betOptions(){
    const b=floorBet(this.floor),o=[1,2,5,10].map(k=>b*k).filter(v=>v<=this.balance);
    return o.length?o:[Math.max(1,Math.floor(this.balance))];
  }
  maxBet(){ return this.betOptions().pop(); }
  setBet(v){ if(!this.spinning) this.bet=v; return this.fitBet(); }
  stepBet(d){ const o=this.betOptions(); this.fitBet(); return this.setBet(o[Math.max(0,Math.min(o.length-1,o.indexOf(this.bet)+d))]); }
  fitBet(){ const o=this.betOptions(); this.bet=o.filter(v=>v<=this.bet).pop()||o[0]; return this.bet; }

  // 소모품 값은 층의 베팅을 따라간다 (큰 베팅에 헐값으로 쓰는 것 방지)
  conPrice(item){ return Math.max(5,nice(item.price*floorBet(this.floor)*5)); }

  lineMult(count){
    const base=count>=5?30:count>=4?8:3;
    return base*(1+(this.upgradeLevels['up_match_mult']||0)*0.06);
  }
  symValue(id){
    return (SYM[id].val+this.extraSymVal)*(1+(this.upgradeLevels['up_sym_val']||0)*0.05)*this.symMult(id)*this.relicMult(id);
  }
  linePay(id,count){
    return this.symValue(id)/10*this.lineMult(count)*PAY_SCALE[this.gridSize]*1.1**(this.meta.m_luck||0)*(this.hero==='rose'?1.3:1)*this.bet;
  }

  _resetGrid(){
    const n=this.gridSize;
    this.grid=this._rollGrid(n);
  }

  _rebuildPool(){
    this._pool=ALL_SYMBOLS.filter(s=>this.unlockedSymIds.has(s.id));
  }

  _getEffW(s){
    let w=s.w;
    if(s.id==='wild'&&(this.hexOn('seal')||(this.rule==='nowild'&&this.dv<2))) return 0;
    if(s.id==='wild'&&this.rule==='nowild') w*=.35;
    if(this.job4==='cosmos'&&s.id==='wild') w*=1.2;
    if(this.activePerks.includes('wild_magnet')&&s.id==='wild') w*=2;
    if(this.hero==='luna'&&s.id==='wild') w*=this.dv>1?0.5:0.3;
    if(this.activePerks.includes('mega_sense')&&s.id==='mega') w*=1.5;
    if(this.weightBoosts[s.id]) w*=this.weightBoosts[s.id];
    // Lower symbol suppression upgrade
    const suppressLevel=this.upgradeLevels['up_sym_suppress']||0;
    if(suppressLevel>0&&['cherry','lemon','orange','grape'].includes(s.id)){
      w*=1-suppressLevel*0.03;
    }
    return w;
  }

  _weights(){
    const jackpotBoost=this.activeEffects.has('jackpot_boost');
    const lucky=this.activeEffects.has('lucky');
    return this._pool.map(s=>{
      let w=this._getEffW(s);
      if(jackpotBoost&&s.id==='mega') w*=4;
      if(lucky&&s.id!=='cherry'&&s.id!=='lemon') w*=2;
      return {id:s.id,w};
    });
  }

  _rollGrid(n){
    const weights=this._weights(),total=weights.reduce((a,x)=>a+x.w,0);
    const pick=()=>{ let r=Math.random()*total; for(const {id,w} of weights){ r-=w; if(r<=0) return id; } return weights[0].id; };
    return Array.from({length:n},()=>Array.from({length:n},pick));
  }

  getSymbolProbabilities(){
    let total=0;
    const weights=this._pool.map(s=>{ const w=this._getEffW(s); total+=w; return {id:s.id,w}; });
    const p={};
    for(const {id,w} of weights) p[id]=w/total;
    return p;
  }

  // 지금 세팅으로 한 스핀에 나올 수 있는 피해의 폭. 똑같은 복사본을 정해진 난수로 돌려 본다
  power(n=240){
    const s=JSON.parse(JSON.stringify(this.getState())),key=JSON.stringify([s.bet,s.floor,s.gridSize,s.unlockedSymIds,s.upgradeLevels,s.bingoPurchased,s.activePerks,s.weightBoosts,s.extraSymVal,s.meta,s.relics,s.symLv,s.hero,s.job,s.job3,s.job4,s.hex,s.dv,s.js]);
    if(this._pw?.key===key) return this._pw;
    const old=Math.random; let a=20261229,hit=[],sum=0; Math.random=()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };
    try{ const g=new SlotGame(); g.applyState(s); g.activeEffects.clear();
      for(let i=0;i<n;i++){ g.balance=1e300; g.bet=s.bet; g.freeSpin=false; g.freeLeft=0; g.skillOn=false; g.charge=0; g.freeGot=9; g.floorWin=0; g.floorSpins=s.floorSpins; g.winStreak=s.winStreak||0; g.loseStreak=0; g.js=JSON.parse(JSON.stringify(s.js||{})); g.spin(); const r=g.resolve(); if(r.total>0) hit.push(r.total); sum+=r.total; }
    }finally{ Math.random=old; }
    hit.sort((x,y)=>x-y); return this._pw={key,min:hit[0]||0,max:hit[hit.length-1]||0,avg:sum/n};
  }

  canSpin(){return !this.spinning&&(this.free||this.balance>=this.bet);}

  unlockSymbol(permItemId){
    const item=PERMANENT_ITEMS.find(i=>i.id===permItemId);
    if(!item||this.balance<item.price||this.unlockedSymIds.has(item.sym)) return false;
    this.balance-=item.price;
    this.unlockedSymIds.add(item.sym);
    this._rebuildPool();
    return true;
  }

  buyConsumable(conItemId, qty=1){
    const item=CONSUMABLE_ITEMS.find(i=>i.id===conItemId);
    if(!item) return false;
    const total=this.conPrice(item)*qty;
    if(this.balance<total||(this.ownedConsumables[conItemId]||0)+qty>CON_MAX) return false;
    this.balance-=total;
    this.ownedConsumables[conItemId]=(this.ownedConsumables[conItemId]||0)+qty;
    return true;
  }

  buySuppressItem(supItemId){
    const item=SUPPRESS_ITEMS.find(i=>i.id===supItemId);
    if(!item||this.balance<item.price) return false;
    const cur=this.suppressLevels?.[supItemId]||0;
    if(cur>=item.maxStack) return false;
    this.balance-=item.price;
    if(!this.suppressLevels) this.suppressLevels={};
    this.suppressLevels[supItemId]=(cur+1);
    // Apply weight reduction: each stack * 0.9 multiplier
    this.weightBoosts[item.sym]=(this.weightBoosts[item.sym]||1)*0.9;
    return true;
  }

  buyGridItem(itemId){
    const item=GRID_ITEMS.find(i=>i.id===itemId);
    if(!item||this.balance<item.price||this.unlockedGridSizes.has(item.size)) return false;
    this.balance-=item.price;
    this.unlockedGridSizes.add(item.size);
    this.gridSize=item.size;
    this._resetGrid();
    return true;
  }

  setGridSize(n){
    if(!this.unlockedGridSizes.has(n)) return false;
    this.gridSize=n;
    this._resetGrid();
    return true;
  }

  buyBingo(itemId){
    const item=BINGO_ITEMS.find(i=>i.id===itemId);
    if(!item||this.balance<item.price||this.bingoPurchased) return false;
    this.balance-=item.price;
    this.bingoPurchased=true;
    return true;
  }

  setPendingConsumable(conItemId){
    if(this.pendingConsumable===conItemId){ this.pendingConsumable=null; return 'cancelled'; }
    if(!this.ownedConsumables[conItemId]) return false;
    this.pendingConsumable=conItemId;
    return 'set';
  }

  activatePendingConsumable(){
    if(!this.pendingConsumable) return null;
    const id=this.pendingConsumable;
    const item=CONSUMABLE_ITEMS.find(i=>i.id===id);
    if(!item||!this.ownedConsumables[id]){ this.pendingConsumable=null; return null; }
    this.ownedConsumables[id]--;
    if(!this.ownedConsumables[id]){
      delete this.ownedConsumables[id];
      this.pendingConsumable=null; // 재고 소진시 자동 해제
    }
    // pending은 유지 (재고 있는 한 계속 활성)
    this.activeEffects.add(item.effect);
    return item;
  }

  buyUpgrade(upgId){
    const upg=UPGRADES.find(u=>u.id===upgId);
    if(!upg) return false;
    const lv=this.upgradeLevels[upgId]||0;
    if(lv>=upg.maxLevel) return false;
    const price=upgradePrice(upg,lv);
    if(this.balance<price) return false;
    this.balance-=price;
    this.upgradeLevels[upgId]=lv+1;
    return true;
  }

  getMilestoneChoices(){
    const available=MILESTONE_PERKS.filter(p=>{
      if(this.activePerks.includes(p.id)) return false;
      if(p.type==='remove_sym'&&!this.unlockedSymIds.has(p.sym)) return false;
      // 일반 심볼이 4종 이하로 남으면 절멸은 나오지 않는다
      if(p.type==='remove_sym'&&this._pool.filter(s=>!s.special).length<=4) return false;
      if(p.req_sym&&!this.unlockedSymIds.has(p.req_sym)) return false;
      if(p.type==='weight_boost'&&!this.unlockedSymIds.has(p.sym)) return false;
      if(p.type==='weight_boost_multi'){
        const any=p.syms.some(s=>this.unlockedSymIds.has(s));
        if(!any) return false;
      }
      return true;
    });
    const mix=a=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
    const relics=RELICS.filter(r=>(!r.need||r.need.some(s=>this.unlockedSymIds.has(s)))&&(!r.bingo||this.bingoPurchased));
    // 한 번뿐인 능력 하나와 겹치는 유물 둘. 능력이 떨어지면 유물 셋
    const one=mix(available).slice(0,1);
    return mix([...one,...mix(relics).slice(0,3-one.length)]);
  }

  choosePerk(perkId){
    if(RELICS.some(r=>r.id===perkId)){
      this.relics={...this.relics,[perkId]:this.relic(perkId)+1};
      this.pendingMilestone=null;
      return true;
    }
    const perk=MILESTONE_PERKS.find(p=>p.id===perkId);
    if(!perk) return false;
    this.activePerks.push(perkId);
    this.pendingMilestone=null;
    if(perk.type==='remove_sym'){
      this.unlockedSymIds.delete(perk.sym);
      this._rebuildPool();
    }
    if(perk.type==='sym_val_flat') this.extraSymVal+=10;
    if(perk.type==='weight_boost') this.weightBoosts[perk.sym]=(this.weightBoosts[perk.sym]||1)*perk.mult;
    if(perk.type==='weight_boost_multi'){
      perk.syms.forEach(s=>{ if(this.unlockedSymIds.has(s)) this.weightBoosts[s]=(this.weightBoosts[s]||1)*perk.mult; });
    }
    // wild_magnet and mega_sense handled in _getEffW via activePerks check
    return true;
  }

  spin(){
    const wasFree=this.wasFree=this.free;
    if(!this.freeSpin&&this.freeLeft>0) this.freeLeft--;
    this.skillNow=this.skillOn; this.skillOn=false;
    if(this.hero&&!this.skillNow) this.charge=Math.min(this.heroInfo.need,this.charge+(this.job==='sword'&&(this.js.edge||0)>=8?2:1));
    if(!wasFree) this.balance-=this.job3==='empress'?Math.round(this.bet/2):this.bet;
    this.freeSpin=false;
    this.spinCount++;
    this.runSpins++;
    if(!wasFree) this.floorSpins++; // 무료 스핀은 층의 스핀을 쓰지 않는다
    const n=this.gridSize;
    this.grid=this._rollGrid(n);
    if(this.skillNow&&this.hero==='luna'&&!this.job) this.grid.forEach(r=>r[n>>1]='wild');
    if(this.job4==='cosmos'&&this.floorSpins===1&&!wasFree&&this.rule!=='nowild') this.grid.forEach(r=>r[n>>1]='wild');
    this.wasFree=wasFree; this.swaps=[];
    if(this.job==='star'){
      this.held=(this.js.held||[]).filter(([r,c])=>r<n&&c<n);
      if(this.skillNow){ const cells=[]; for(let r=0;r<n;r++) for(let c=0;c<n;c++) cells.push([r,c]); for(let i=0,k=n+(n>3?2:0);i<k;i++){ const j=i+Math.floor(Math.random()*(cells.length-i)); [cells[i],cells[j]]=[cells[j],cells[i]]; this.grid[cells[i][0]][cells[i][1]]='wild'; } }
      // 새로 나온 WILD만 다음 스핀까지 남는다
      const next=[]; this.grid.forEach((row,r)=>row.forEach((id,c)=>{ if(id==='wild'&&!this.held.some(([a,b])=>a===r&&b===c)) next.push([r,c]); }));
      this.held.forEach(([r,c])=>this.grid[r][c]='wild'); this.js.held=next;
    }else this.held=[];
    if(this.job==='magic'){
      const k=this.skillNow?3:this.js.sure||Math.random()<.2?1:0; this.js.sure=false;
      for(let i=0;i<k;i++) this._swap();
    }
    return {grid:this.grid,wasFree};
  }

  // 마술사: 한 칸을 바꿔 줄 당첨금이 가장 커지는 자리를 찾는다
  _swap(){
    const n=this.gridSize,ids=[...new Set(this.grid.flat())].filter(id=>!SYM[id].special),lines=this._lines(n),val=Object.fromEntries(this._pool.filter(s=>!s.special).map(s=>[s.id,this.symValue(s.id)])),top=this._topSym();
    const score=()=>{ let t=0; for(const l of lines){ if(this.rule==='nodiag'&&l.isDiag) continue; const b=this._run(l,top); if(b&&b.cells.length>=3) t+=(val[b.target]||0)*this.lineMult(b.cells.length); } return t; };
    const base=score(); let best=null;
    for(let r=0;r<n;r++) for(let c=0;c<n;c++){ const was=this.grid[r][c]; if(SYM[was].special||this.swaps.some(s=>s.r===r&&s.c===c)) continue;
      for(const id of ids) if(id!==was){ this.grid[r][c]=id; const v=score(); if(v>base&&(!best||v>best.v)) best={r,c,from:was,to:id,v}; }
      this.grid[r][c]=was; }
    if(best){ this.grid[best.r][best.c]=best.to; this.swaps.push(best); }
  }

  _topSym(){
    let best=null;
    for(const s of this._pool) if(!s.special&&(!best||s.val>best.val)) best=s;
    return best&&best.id;
  }

  _lines(n){
    const lines=[];
    for(let r=0;r<n;r++) lines.push({name:`${r+1}행`,isDiag:false,coords:Array.from({length:n},(_,c)=>[r,c])});
    for(let c=0;c<n;c++) lines.push({name:`${c+1}열`,isDiag:false,coords:Array.from({length:n},(_,r)=>[r,c])});
    // All diagonals of length >= 3 (↘ and ↙)
    for(let offset=-(n-3);offset<=n-3;offset++){
      const d1=[],d2=[];
      for(let i=0;i<n;i++){
        const r=i, c=i+offset;
        if(c>=0&&c<n) d1.push([r,c]);
      }
      for(let i=0;i<n;i++){
        const r=i, c=(n-1-i)+offset;
        if(c>=0&&c<n) d2.push([r,c]);
      }
      if(d1.length>=3) lines.push({name:`↘대각${offset>=0?'+':''}${offset}`,isDiag:true,coords:d1});
      if(d2.length>=3) lines.push({name:`↙대각${offset>=0?'+':''}${offset}`,isDiag:true,coords:d2});
    }
    return lines;
  }
  // 한 줄에서 가장 길게 이어진 칸들
  _run(line,top){
      // Find the longest consecutive run of matching symbols anywhere in the line
      let bestCells=[], bestTarget=null;
      for(let start=0; start<=line.coords.length-2; start++){
        const [r0,c0]=line.coords[start];
        // Determine target: first non-wild from this start position
        let target=null;
        for(let j=start;j<line.coords.length;j++){
          const sid=this.grid[line.coords[j][0]][line.coords[j][1]];
          if(sid!=='wild'){target=sid;break;}
        }
        // 전부 WILD면 가진 심볼 중 제일 비싼 것으로 친다
        if(!target||SYM[target].special) target=target&&target!=='wild'?null:top;
        if(!target) continue;
        const cells=[];
        for(let j=start;j<line.coords.length;j++){
          const id=this.grid[line.coords[j][0]][line.coords[j][1]];
          if(id===target||id==='wild') cells.push(line.coords[j]); else break;
        }
        if(cells.length>bestCells.length){bestCells=cells;bestTarget=target;}
      }
      return bestTarget?{cells:bestCells,target:bestTarget}:null;
  }

  resolve(){
    const flat=this.grid.flat();
    const wildPower=(this.upgradeLevels['up_wild_power']||0)*0.10+this.relic('r_wild')*0.30;
    const boss=this.rule;
    const left=this.spinsLeft,used=this.floorSpins;

    const wins=[];
    const winCells=new Set();
    const n=this.gridSize;

    const lines=this._lines(n);

    const hasDiagBoost=this.activePerks.includes('diag_boost');
    const hasCrownPower=this.activePerks.includes('crown_power');

    for(const line of lines){
      if(boss==='nodiag'&&line.isDiag) continue;
      const found=this._run(line,this._topSym()); if(!found) continue;
      const bestCells=found.cells,bestTarget=found.target;
      const two=bestCells.length===2;
      if(bestCells.length<(this.job==='dance'?2:3)) continue;
      let baseMult=two?3*.15*(1+(this.upgradeLevels['up_match_mult']||0)*0.06):this.lineMult(bestCells.length);
      const wilds=bestCells.filter(([r,c])=>this.grid[r][c]==='wild').length;
      baseMult*=1+wildPower*wilds;
      if(this.job==='star'&&wilds) baseMult*=1.8;
      if(hasDiagBoost&&line.isDiag) baseMult*=2;
      if(hasCrownPower&&bestTarget==='crown') baseMult*=3;
      const mult=Math.round(baseMult*(two?100:10))/(two?100:10);
      bestCells.forEach(([rr,cc])=>winCells.add(`${rr},${cc}`));
      wins.push({sym:bestTarget,count:bestCells.length,mult,cells:bestCells,name:line.name,isDiag:line.isDiag,two});
    }

    // Scatter specials
    const scatters=[];
    let doubleActive=false;
    for(let r=0;r<n;r++) for(let c=0;c<n;c++){
      const sym=SYM[this.grid[r][c]];
      if(sym?.special&&sym.special!=='wild'&&sym.special!=='mega'){
        scatters.push({r,c,sym,pay:0});
        winCells.add(`${r},${c}`);
        if(sym.special==='double') doubleActive=true;
      }
    }

    const boom=boss==='noscat'?0:1.5**this.relic('r_scatter');
    const scatterBonus=(1+(this.upgradeLevels['up_scatter_bonus']||0)*0.15)*boom;
    const megaBonus=(1+(this.upgradeLevels['up_mega_jackpot']||0)*0.30)*1.5**this.relic('r_scatter');
    const hasScatterMax=this.activePerks.includes('scatter_max');
    const hasBombChain=this.activePerks.includes('bomb_chain');
    const hasMegaSense=this.activePerks.includes('mega_sense');

    let symWin=0;
    for(const w of wins){
      w.pay=Math.max(1,Math.round(this.linePay(w.sym,w.count)*w.mult/this.lineMult(w.count)*(boss==='nofruit'&&FRUITS.includes(w.sym)?0.7:1)));
      symWin+=w.pay;
    }
    // 검성 필살기: 제일 비싼 줄을 다섯 번 더
    const bloom=this.skillNow&&this.job==='sword'?Math.max(0,...wins.map(w=>w.pay))*5:0;

    // 칸이 많을수록 특수 심볼도 자주 나오므로 칸 수로 나눈다
    const cellScale=9/(n*n);
    let scatterWin=0;
    let bombCount=0;
    for(const s of scatters){
      if(s.sym.special==='bomb'){
        bombCount++;
        s.pay=this.bet*(hasScatterMax?1.5:0.5+Math.random())*scatterBonus*cellScale;
      }
      if(s.sym.special==='gift'){
        s.pay=this.bet*(hasScatterMax?4:1+Math.random()*3)*scatterBonus*cellScale;
      }
    }
    for(const s of scatters){
      if(hasBombChain&&bombCount>=2) s.pay*=2;
      s.pay=Math.round(s.pay);
      scatterWin+=s.pay;
    }

    const megaCount=flat.filter(id=>id==='mega').length;
    let megaPay=0;
    if(megaCount>=3) megaPay=Math.round(megaCount*100*MEGA_SCALE[n]*this.bet*megaBonus);
    else if(hasMegaSense&&megaCount>=2) megaPay=Math.round(megaCount*10*MEGA_SCALE[n]*this.bet*megaBonus);
    if(megaPay) for(let r=0;r<n;r++) for(let c=0;c<n;c++) if(this.grid[r][c]==='mega') winCells.add(`${r},${c}`);
    scatterWin+=megaPay;

    if(doubleActive&&symWin>0) symWin*=2;

    let multiplier=1;
    if(this.activeEffects.has('double_spin')) multiplier=2;
    symWin*=multiplier;

    // Streak / losing_charge perks
    const hasStreak=this.activePerks.includes('streak_bonus');
    const hasLosingCharge=this.activePerks.includes('losing_charge');
    let streakBonus=0,chargeBonus=0;
    if(hasStreak&&this.winStreak>=3&&symWin>0) streakBonus=symWin*0.25;
    if(hasLosingCharge&&this.loseStreak>0&&(symWin+scatterWin)>0){
      const rate=Math.min(this.loseStreak*0.20,2.0);
      chargeBonus=Math.round((symWin+scatterWin)*rate);
    }

    // Fruit combo perk
    const hasFruitCombo=this.activePerks.includes('fruit_combo');
    let fruitBonus=0;
    if(hasFruitCombo){
      const fruits=['cherry','lemon','orange','grape'];
      const present=new Set(flat.filter(id=>fruits.includes(id)));
      if(present.size>=4) fruitBonus=Math.round(this.bet*0.5);
    }

    symWin=Math.round(symWin+streakBonus);

    // Bingo — per-symbol combo (페어/트리플/쿼드/퀸테트)
    const bingoGroups=[];
    let bingoBonus=0;
    let fullBingo=false;
    if(this.bingoPurchased){
      const symGroups={};
      for(const w of wins) if(!w.two){ symGroups[w.sym]=(symGroups[w.sym]||0)+1; }
      for(const [sym,count] of Object.entries(symGroups)){
        if(count>=2){
          const c=Math.min(count,5);
          const name=COMBO_NAMES[c]||count+'연속';
          const bonus=Math.max(1,Math.round(this.bet*COMBO_MULTS[c]*COMBO_SCALE[n]*1.6**this.relic('r_combo')));
          bingoGroups.push({sym,count,name,bonus});
          bingoBonus+=bonus;
        }
      }
      const totalLines=lines.length;
      if(wins.filter(w=>!w.two).length>=totalLines){ fullBingo=true; bingoBonus+=this.bet*100; }
    }

    // 무료가 무료를 부르면 5×5에서 끝나지 않는다
    if(this.activePerks.includes('free_spin')&&bingoGroups.length>0&&!this.wasFree&&this.freeGot<5){ this.freeSpin=true; this.freeGot++; }

    const shielded=this.activeEffects.has('shield');
    // 마지막에 전체에 곱하는 것들. 화면에 하나씩 보여 준다
    let total=Math.round(symWin+scatterWin+fruitBonus+chargeBonus+bingoBonus);
    const boosts=[];
    const boost=(e,name,m)=>{ if(!total) return; const add=Math.round(total*(m-1)); boosts.push({e,name,add}); total+=add; };
    if(this.relic('r_first')&&used<=(this.dv>1?3:5)) boost('x2','먼저 치기',1.4**this.relic('r_first'));
    if(this.relic('r_last')&&left<(this.dv>1?3:5)) boost('flame','뒷심',1.5**this.relic('r_last'));
    if(this.relic('r_crit')&&Math.random()<1-0.92**this.relic('r_crit')) boost('double','치명타!',3);
    if(this.skillNow&&this.hero==='rose'&&!this.job) boost('double','일섬',3);
    const J=this.job,st=this.js,hp=1-Math.min(1,this.floorWin/this.target);
    if(bloom){ boosts.push({e:'flame',name:'만개',add:bloom}); total+=bloom; }
    if(this.flat){ if(['oni','curse','thief','high','chrono'].includes(J)) boost('chart','특성',this.skillNow&&J!=='high'?4:1.5); } // 대결에는 층과 보스가 없어서 배율로 대신한다
    else{
      if(J==='oni'&&this.skillNow) boost('skull','참월',2+5*(1-hp));
      if(J==='oni'&&(st.blood||0)>0){ st.blood--; boost('skull','피 냄새',1.5); }
      if(J==='high'){ const k=this.bet/floorBet(this.floor),m=k>=9.9?2.5:k>=4.9?1.8:k>=1.9?1.3:1; if(m>1) boost('coin','큰손',m); }
      if(J==='thief'&&this.boss) boost('bag','규칙 훔치기',2);
      if(J==='chrono'&&this.skillNow&&st.best){ boosts.push({e:'glass',name:'어제의 별',add:st.best*2}); total+=st.best*2; }
    }
    if(J==='sword'&&st.edge) boost('flame',`검기 ${st.edge}`,1+.15*st.edge);
    if(J==='dance'){ const sure=(st.wild||0)>0; if(sure) st.wild--; if(sure||Math.random()<.15) boost('mirror','왼손 칼',2); }
    if(J==='high'&&this.skillNow&&Math.random()<.5) boost('coin','더블 업!',10);
    const a3=this.job3,a4=this.job4,fs=this.flat?1:used;
    if(a3==='saint') boost('crown','하늘의 검',(wins.filter(w=>!w.two).length>=3?3:2)*(this.skillNow?2:1));
    if(a3==='asura'){ boost('flame','살의',2*(1+.1*fs)); if(Math.random()<.15) boost('flame','아수라참!',4); }
    if(a3==='sage') boost('eye','천문',2*(1+.2*Math.min(6,flat.filter(x=>x==='wild').length)));
    if(a3==='night') boost('glass','밤의 장막',2);
    if(a3==='empress') boost('crown','황금 옥좌',2.5);
    if(a3==='phantom') boost('mirror','잔상',2);
    if(a4==='bloom'){ boost('star','만개한 신',4); if(!this.flat&&used%3===0) boost('star','꽃보라',3); }
    if(a4==='cosmos') boost('star','우주',2.5);
    if(a4==='fate') boost('clover','운명',8);
    const rage=this.hexOn('rage'); if(rage) boost('flame',rage.m?'저주 사랑':'신들린 손',rage.m||2);
    if(this.hexOn('weak')) boost('skull','무력',.5);
    this.hex=this.hex.map(x=>({...x,left:x.left-1})).filter(x=>x.left>0);
    if(boss==='tax') boost('skull','세금',0.75);
    if(shielded&&total===0) this.balance+=this.bet;
    this.balance+=total;
    if(J==='sword') st.edge=total>=this.bet?Math.min(8,(st.edge||0)+1):(st.edge||0)>>1;
    if(J==='chrono') st.best=Math.max(st.best||0,total);
    if(J==='magic'&&!total) st.sure=true;
    const refund=J==='high'&&!total&&!this.wasFree?Math.round(this.bet/2):0; this.balance+=refund;
    const rewind=J==='chrono'&&!this.flat&&!this.wasFree&&!this.skillNow&&total<this.target/this.spinsMax&&!shielded&&Math.random()<.5; if(rewind){ this.floorSpins--; this.balance+=this.bet; }
    const echo=a3==='phantom'&&!this.flat&&!this.wasFree&&!rewind&&Math.random()<.2; if(echo) this.floorSpins--;
    if(a3==='phantom'&&!total&&this.hero) this.charge=Math.min(this.heroInfo.need,this.charge+2);
    const hits=[],hpBefore=this.floorWin;
    this.floorWin+=total;
    if(J==='curse'&&!this.flat){ st.deep=(st.deep||0)+1+(flat.includes('wild')?1:0); const cap=this.target*.6-(st.cursed||0),h=this._hurt('eye',`저주 ${st.deep}`,Math.min(cap,this.target*(this.dv>1?.009:.0036)*st.deep)); if(h){ st.cursed=(st.cursed||0)+h.add; hits.push(h); } }
    if(a3==='night'&&!this.flat){ const h=this._hurt('glass','밤의 장막',Math.min(this.target*.03,this.target*.36-(st.night||0))); if(h){ st.night=(st.night||0)+h.add; hits.push(h); } }
    if(J==='oni'&&!this.flat&&this.floorWin<this.target&&this.target-this.floorWin<this.target*.18){ const h=this._hurt('skull','처형!',this.target); if(h){ st.killed=true; hits.push(h); } }
    this.lastHit=this.floorWin-hpBefore;
    this.runEarn+=total;
    this.totalEarn+=total;
    this.bestRun=Math.max(this.bestRun,this.runEarn);
    this.bestSpin=Math.max(this.bestSpin,total);
    if(this.balance>this.maxCoins) this.maxCoins=this.balance;
    if(this.balance>this.runMax) this.runMax=this.balance;

    if(total>0){ this.winStreak++; this.loseStreak=0; }
    else { this.loseStreak++; this.winStreak=0; }

    this.history.unshift({win:total,bet:this.bet,floor:this.floor});
    if(this.history.length>12) this.history.pop();
    this.activeEffects.clear();

    return{wins,winCells,scatters,
      symWin,scatterWin:Math.round(scatterWin),
      fruitBonus,chargeBonus,streakBonus:Math.round(streakBonus),
      bingoBonus:Math.round(bingoBonus),bingoGroups,fullBingo,
      total,bet:this.bet,megaCount,megaPay,doubleActive,multiplier,shielded,boosts,hits,refund,rewind,echo,lineCount:lines.length};
  }

  getState(){
    return {
      season:SEASON, gift:this.gift,
      balance:this.balance,
      gridSize:this.gridSize,
      unlockedGridSizes:[...this.unlockedGridSizes],
      unlockedSymIds:[...this.unlockedSymIds],
      ownedConsumables:this.ownedConsumables,
      upgradeLevels:this.upgradeLevels,
      bingoPurchased:this.bingoPurchased,
      spinCount:this.spinCount,
      activePerks:this.activePerks,
      weightBoosts:this.weightBoosts,
      extraSymVal:this.extraSymVal,
      winStreak:this.winStreak,
      loseStreak:this.loseStreak,
      freeSpin:this.freeSpin, freeGot:this.freeGot,
      history:this.history,
      maxCoins:this.maxCoins,
      pendingConsumable:this.pendingConsumable,
      pendingMilestone:this.pendingMilestone,
      suppressLevels:this.suppressLevels||{},
      bet:this.bet,
      runSpins:this.runSpins,
      runMax:this.runMax,
      runNo:this.runNo,
      shards:this.shards,
      meta:this.meta,
      pin:this.pin,
      savedAt:this.savedAt,
      floor:this.floor,
      floorSpins:this.floorSpins,
      floorWin:this.floorWin,
      bestFloor:this.bestFloor,
      relics:this.relics,
      symLv:this.symLv,
      runEarn:this.runEarn,
      bestRun:this.bestRun,
      totalEarn:this.totalEarn,
      bestSpin:this.bestSpin,
      bosses:this.bosses, duelW:this.duelW, duelL:this.duelL, duelD:this.duelD,
      revives:this.revives,
      hero:this.hero,
      charge:this.charge,
      skillOn:this.skillOn,
      freeLeft:this.freeLeft,
      hs:(this.log(),this.hs), playSec:this.playSec, runSec:this.runSec,
      dv:this.dv, hex:this.hex, job3:this.job3, job4:this.job4,
      jobs:this.jobs, job:this.job, jobPick:this.jobPick, js:this.js,
    };
  }

  applyState(s){
    this.gift=!!s.gift;
    this.balance=s.balance??1000;
    this.gridSize=s.gridSize??3;
    this.unlockedGridSizes=new Set(s.unlockedGridSizes??[3]);
    this.unlockedSymIds=new Set(s.unlockedSymIds??['cherry','lemon','orange','grape']);
    this.ownedConsumables=s.ownedConsumables??{};
    this.upgradeLevels=s.upgradeLevels??{};
    this.bingoPurchased=s.bingoPurchased??false;
    this.spinCount=s.spinCount??0;
    this.activePerks=s.activePerks??[];
    this.weightBoosts=s.weightBoosts??{};
    this.extraSymVal=s.extraSymVal??0;
    this.winStreak=s.winStreak??0;
    this.loseStreak=s.loseStreak??0;
    this.freeSpin=s.freeSpin??false; this.freeGot=s.freeGot??0;
    this.history=s.history??[];
    this.maxCoins=s.maxCoins??this.balance;
    this.pendingConsumable=s.pendingConsumable??null;
    this.pendingMilestone=s.pendingMilestone??null;
    this.suppressLevels=s.suppressLevels??{};
    // v23 이전 저장에는 아래 값이 없다
    this.bet=s.bet>0?s.bet:10;
    this.runSpins=s.runSpins??(s.meta?0:this.spinCount);
    this.runMax=s.runMax??this.balance;
    this.runNo=s.runNo??1;
    this.shards=s.shards??0;
    this.meta=s.meta??{};
    this.pin=s.pin??null;
    this.savedAt=s.savedAt??0;
    this.floor=s.floor??1;
    this.floorSpins=s.floorSpins??0;
    this.floorWin=s.floorWin??0;
    this.bestFloor=s.bestFloor??this.floor;
    this.relics=s.relics??{};
    this.symLv=s.symLv??{};
    // 예전 저장에는 딴 코인 기록이 없어 최고 코인으로 시작한다
    const old=s.floor?0:Math.max(0,(s.maxCoins??0)-1000);
    this.runEarn=s.runEarn??old;
    this.bestRun=s.bestRun??old;
    this.totalEarn=s.totalEarn??old;
    this.bestSpin=s.bestSpin??0;
    this.bosses=s.bosses??0; this.duelW=s.duelW??0; this.duelL=s.duelL??0; this.duelD=s.duelD??0;
    this.revives=s.revives??0;
    this.hero=s.hero??null;
    this.charge=s.charge??0;
    this.skillOn=s.skillOn??false;
    this.freeLeft=s.freeLeft??0;
    this.hs=s.hs&&typeof s.hs==='object'?JSON.parse(JSON.stringify(s.hs)):{};
    this.playSec=+s.playSec||0; this.runSec=+s.runSec||0;
    this.jobs=(Array.isArray(s.jobs)?s.jobs:[]).filter(JOB);
    this.dv=s.dv??(s.runSpins>0?1:DV); this.hex=(Array.isArray(s.hex)?s.hex:[]).filter(h=>HEX.some(x=>x.id===h.id)&&h.left>0);
    const jb=(id,t)=>{ const j=JOB(id); return j&&j.hero===this.hero&&j.tier===t?id:null; };
    this.job=jb(s.job,2); this.job3=this.job?jb(s.job3,3):null; this.job4=this.job3?jb(s.job4,4):null;
    this.jobPick=s.jobPick===true?2:s.jobPick??(!s.jobs&&!!this.hero&&this.floor>JOB_FLOOR?2:false); // 전직이 생기기 전에 이미 30층을 넘긴 판
    this.js=s.js&&typeof s.js==='object'?{...s.js}:{}; this.lastHit=0; this.held=[]; this.swaps=[];
    this.activeEffects.clear();
    this._rebuildPool();
    this._resetGrid();
  }

  save(){ this.savedAt=Date.now(); try{ localStorage.setItem(SAVE_KEY,JSON.stringify(this.getState())); }catch(e){} }

  load(){
    try{
      const raw=localStorage.getItem(SAVE_KEY);
      if(!raw) return false;
      const s=JSON.parse(raw); this.renewed=(s.season||0)<SEASON; this.applyState(seasonState(s));
      return true;
    }catch(e){ return false; }
  }
}
