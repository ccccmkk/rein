// img/sprites.png의 칸 순서 (tools/sprites.py의 NAMES와 같아야 한다)
const SPRITES=["cherry", "lemon", "orange", "grape", "bell", "star", "diamond", "money", "crown", "wild", "bomb", "double", "gift", "mega", "coin", "shard", "grid4", "grid5", "x2", "clover", "shield", "target", "magnet", "diag", "blast", "flame", "battery", "fruits", "eye", "ticket", "mirror", "bag", "chart", "down", "trophy", "sound", "mute", "knob", "cross", "glass", "skull", "cherry@1", "lemon@1", "orange@1", "grape@1", "bell@1", "star@1", "diamond@1", "money@1", "crown@1", "cherry@2", "lemon@2", "orange@2", "grape@2", "bell@2", "star@2", "diamond@2", "money@2", "crown@2", "cherry@3", "lemon@3", "orange@3", "grape@3", "bell@3", "star@3", "diamond@3", "money@3", "crown@3", "cherry@4", "lemon@4", "orange@4", "grape@4", "bell@4", "star@4", "diamond@4", "money@4", "crown@4", "uni", "medal", "m_slime", "m_bat", "m_shroom", "m_ghost", "m_crab", "m_wisp", "b_nofruit", "b_nodiag", "b_short", "b_nowild", "b_noscat", "b_tax", "cherry@5", "lemon@5", "orange@5", "grape@5", "bell@5", "star@5", "diamond@5", "money@5", "crown@5", "cherry@6", "lemon@6", "orange@6", "grape@6", "bell@6", "star@6", "diamond@6", "money@6", "crown@6", "cherry@7", "lemon@7", "orange@7", "grape@7", "bell@7", "star@7", "diamond@7", "money@7", "crown@7", "cherry@8", "lemon@8", "orange@8", "grape@8", "bell@8", "star@8", "diamond@8", "money@8", "crown@8", "cherry@9", "lemon@9", "orange@9", "grape@9", "bell@9", "star@9", "diamond@9", "money@9", "crown@9", "cherry@10", "lemon@10", "orange@10", "grape@10", "bell@10", "star@10", "diamond@10", "money@10", "crown@10", "cherry@11", "lemon@11", "orange@11", "grape@11", "bell@11", "star@11", "diamond@11", "money@11", "crown@11", "cherry@12", "lemon@12", "orange@12", "grape@12", "bell@12", "star@12", "diamond@12", "money@12", "crown@12", "cherry@13", "lemon@13", "orange@13", "grape@13", "bell@13", "star@13", "diamond@13", "money@13", "crown@13", "cherry@14", "lemon@14", "orange@14", "grape@14", "bell@14", "star@14", "diamond@14", "money@14", "crown@14", "x3"];
const ALL_SYMBOLS = [
  {id:'cherry', e:'cherry', name:'체리',   val:10,  w:22},
  {id:'lemon',  e:'lemon', name:'레몬',   val:15,  w:18},
  {id:'orange', e:'orange', name:'오렌지', val:20,  w:15},
  {id:'grape',  e:'grape', name:'포도',   val:30,  w:12},
  {id:'bell',   e:'bell', name:'벨',     val:40,  w:9},
  {id:'star',   e:'star', name:'별',     val:60,  w:7},
  {id:'diamond',e:'diamond', name:'다이아', val:110,  w:6},
  {id:'money',  e:'money', name:'머니백', val:180, w:4.5},
  {id:'crown',  e:'crown', name:'왕관',   val:300, w:3},
  {id:'wild',   e:'wild', name:'WILD',   val:0,   w:3,  special:'wild'},
  {id:'bomb',   e:'bomb', name:'BOMB',   val:0,   w:8,  special:'bomb'},
  {id:'double', e:'double', name:'2배 ALL', val:0,   w:3,special:'double'},
  {id:'mega',   e:'mega', name:'MEGA',   val:0,   w:2.8,special:'mega'},
];
const SYM = Object.fromEntries(ALL_SYMBOLS.map(s=>[s.id,s]));

// Symbol suppression shop items (reduce weight by 10% per purchase, max 5 stacks)

const PERMANENT_ITEMS = [
  {id:'unlock_bell',   sym:'bell',    price:800,   desc:'벨 심볼 추가. 판에 하나 있을 때마다 당첨금 전체 +12%'},
  {id:'unlock_star',   sym:'star',    price:2000,  desc:'별 심볼 추가. 판에 하나 있을 때마다 당첨금 전체 +12%'},
  {id:'unlock_diamond',sym:'diamond', price:2000,  desc:'다이아 심볼 추가 (고배율)'},
  {id:'unlock_money',  sym:'money',   price:2500, desc:'머니백 심볼 추가 (초고배율)'},
  {id:'unlock_crown',  sym:'crown',   price:4000, desc:'왕관 심볼 추가 (최고배율)'},
  {id:'unlock_wild',   sym:'wild',    price:3000,  desc:'WILD 심볼 추가 - 모든 심볼 대체'},
  {id:'unlock_bomb',   sym:'bomb',    price:800,  desc:'BOMB 심볼 추가 - 나오기만 하면 보너스, 심볼 레벨 따라 커짐'},
  {id:'unlock_double', sym:'double',  price:1500,  desc:'번개 심볼 추가 - 줄 당첨 2배'},
  {id:'unlock_mega',   sym:'mega',    price:3000, desc:'MEGA 심볼 추가 - 3개 이상이면 잭팟'},
];

const GRID_ITEMS = [
  {id:'grid_5x5', size:5, price:20000, e:'grid5', name:'5×5 그리드', desc:'판이 커지고 줄이 20개로 는다'},
];

// 소모품은 별조각으로 산다. 개수 제한이 없고 판이 끝나도 남는다
const CONSUMABLE_ITEMS = [
  {id:'con_2x',      price:2, name:'다음 스핀 3배',   e:'x3',  desc:'다음 1회 스핀 줄 당첨금 3배', effect:'double_spin'},
  {id:'con_wild',    price:2, name:'WILD 한 줌',      e:'wild',  desc:'다음 스핀에 WILD 세 개를 뿌린다', effect:'wilds'},
  {id:'con_jackpot', price:2, name:'잭팟 부스터',     e:'mega',  desc:'다음 스핀 MEGA 등장 확률 4배', effect:'jackpot_boost'},
  {id:'con_charge',  price:3, name:'필살기 병',       e:'battery',  desc:'누르면 바로 필살기가 가득 찬다', now:true},
  {id:'con_time',    price:4, name:'모래 한 줌',      e:'glass',  desc:'누르면 바로 이 층의 스핀 +3', now:true},
];


// Roguelike milestone perks
const MILESTONE_PERKS = [
  // Symbol removal
  {id:'rm_cherry',    e:'cherry!', name:'체리 절멸',    desc:'체리가 더는 안 나온다. 비싼 심볼이 더 잘 나온다', type:'remove_sym', sym:'cherry'},
  {id:'rm_lemon',     e:'lemon!', name:'레몬 절멸',    desc:'레몬이 더는 안 나온다. 비싼 심볼이 더 잘 나온다', type:'remove_sym', sym:'lemon'},
  {id:'rm_orange',    e:'orange!', name:'오렌지 절멸',  desc:'오렌지가 더는 안 나온다. 비싼 심볼이 더 잘 나온다', type:'remove_sym', sym:'orange'},
  {id:'rm_grape',     e:'grape!', name:'포도 절멸',    desc:'포도가 더는 안 나온다. 비싼 심볼이 더 잘 나온다', type:'remove_sym', sym:'grape'},
  // Probability boosts
  {id:'wild_magnet',  e:'magnet', name:'WILD 자석',    desc:'WILD 등장 확률 ×2', type:'wild_weight', req_sym:'wild'},
  {id:'ring',        e:'bell', name:'맑은 종소리',  desc:'벨과 별 하나마다 커지는 양 2배', type:'ring', req_sym:'bell'},
  {id:'boost_premium',e:'diamond', name:'고급 집중',    desc:'다이아·머니백·왕관 등장 확률 각 ×2', type:'weight_boost_multi', syms:['diamond','money','crown'], mult:2},
  // Special perks
  {id:'diag_boost',   e:'diag', name:'대각선 강화',  desc:'대각선 라인 당첨 배율 ×2', type:'diag_boost'},
  {id:'streak_bonus', e:'flame', name:'연승 보너스',  desc:'센 스핀이 3번 이어지면 줄 당첨금 +25%', type:'streak'},
  {id:'losing_charge',e:'battery', name:'이 갈기',      desc:'약한 스핀이 이어질 때마다 당첨금 +20%, 최대 ×3', type:'losing_charge'},
  {id:'mega_sense',   e:'eye', name:'MEGA 감각',    desc:'MEGA 2개만 있어도 작은 잭팟 + 등장 확률 ×1.5', type:'mega_sense', req_sym:'mega'},
  {id:'free_spin',    e:'ticket', name:'콤보 무료',    desc:'콤보 달성 시 다음 스핀 무료 (층마다 3번까지, 무료 스핀에서는 안 나온다)', type:'free_spin'},
  {id:'crown_power',  e:'crown', name:'왕관의 힘',    desc:'왕관 라인 당첨 배율 ×3', type:'crown_power', req_sym:'crown'},
  {id:'bomb_chain',   e:'bomb', name:'폭탄 연쇄',    desc:'폭탄 보너스가 늘 최대치. 두 개 이상 나오면 3배', type:'bomb_chain', req_sym:'bomb'},
  {id:'sym_mirror',   e:'mirror', name:'심볼 미러',    desc:'모든 심볼 기본 가치 영구 +10 추가', type:'sym_val_flat'},
];

// ── 끝없는 층 ──
// 층마다 정해진 스핀 안에 목표만큼 따야 다음 층으로 간다. 5층마다 보스 규칙이 붙는다.
const OPEN_LV=1,PACT=8,PWN=16,RING=.12; // 벨과 별은 판에 있는 개수만큼 당첨금 전체를 키운다. 종류가 늘어 줄이 덜 맞는 손해를 메운다
const FLOOR_SPINS = 20;
const nice = v => { const p=10**Math.max(0,Math.floor(Math.log10(v))-1); return Math.round(v/p)*p; };
const floorBet = f => nice(10*1.3**(f-1));
const oldNeed = f => 0.5*1.15**(f-1)*1.014**((f-1)**2);
const DV = 2, SPINS = 12; // DV: 난이도 규칙 번호. 하던 판은 끝날 때까지 옛 규칙(1)으로 간다
const floorNeed = f => 10**(-.45+[[1,6,.14],[6,30,.235],[30,60,.265],[60,100,.245],[100,1e9,.42]].reduce((a,[x,y,k])=>a+Math.max(0,Math.min(f,y)-x)*k,0)); // 층마다 몇 배씩 단단해지는지 구간별로. 보통 실력이면 세 번째 판쯤 30층(2차 전직)을 넘게 맞췄다. 100층부터는 4차 각성에 맞춰 가파르다
const BOSSES = [
  {id:'nofruit', name:'썩은 호박',  desc:'과일 줄은 30% 덜 준다'},
  {id:'nodiag',  name:'벽돌 골렘',  desc:'대각선 줄이 막힌다'},
  {id:'short',   name:'시계 도둑',  desc:'스핀이 4번 줄어든다'},
  {id:'nowild',  name:'가면 광대',  desc:'WILD가 드물게 나온다'},
  {id:'noscat',  name:'젖은 화약통',  desc:'폭탄이 터지지 않는다'},
  {id:'tax',     name:'세금 돼지', desc:'당첨금 25% 빼앗김'},
];
// 스테이지: 이름, 빛 색, img/z 그림 번호 (8번은 보스 방). 다섯 층마다 다음으로 넘어가고 70층을 넘으면 처음부터 다시 돈다
const ZONES = [['햇살 초원',-140,0],['네온 골목',0,1],['여름 해변',-70,2],['버섯 숲',-120,3],['벚꽃 마을',40,4],['폭포 밀림',-130,9],['황금 사막',120,10],['단풍 계곡',90,11],['산호 바다',-60,12],['용암 금고',95,5],['얼음 궁전',-50,6],['구름 언덕',-40,13],['오로라 호수',-90,14],['별무덤',10,7]];
// 이야기 보스. 규칙 훔치기에는 규칙이 통하지 않는 것도 같다
const HUMAN={30:{id:'gate',name:'문지기',desc:'첫 세 스핀은 절반',h:1},60:{id:'rec',name:'기록관',desc:'앞 스핀보다 약하면 절반',h:1},100:{id:'me',name:'지난 판의 나',desc:'필살기 스핀은 절반',h:1},150:{id:'deal',name:'딜러',desc:'반쯤 깎이면 가면을 벗는다',h:1}},REIN_={id:'rein',name:'레인',desc:'스핀마다 ×0.5에서 ×1.5',h:1};
const FEW=[,8,5,3.5,2.5,1.5,1.5]; // 외줄 승부: 맞은 줄 수에 따른 배수 (5×5의 20줄 기준)

// 몇 번이고 겹쳐 쌓는 유물
const RELICS = [
  {id:'r_line',   e:'chart',  name:'줄 강화',      desc:'모든 줄 당첨금 ×1.15'},
  {id:'r_fruit',  e:'fruits', name:'과일 축제',    desc:'과일 네 종류 당첨금 ×1.35', need:['cherry','lemon','orange','grape']},
  {id:'r_metal',  e:'bell',   name:'종과 별',      desc:'벨과 별 줄 당첨금 ×1.4, 하나마다 커지는 양 ×1.25', need:['bell','star']},
  {id:'r_gem',    e:'diamond',name:'보석 세공',    desc:'다이아, 머니백, 왕관 당첨금 ×1.5', need:['diamond','money','crown']},
  {id:'r_wild',   e:'wild',   name:'조커의 힘',    desc:'당첨 줄의 WILD 1개당 배율 +30%', need:['wild']},
  {id:'r_scatter',e:'blast',  name:'더 큰 폭죽',   desc:'폭탄, MEGA 보너스 ×1.55', need:['bomb','mega']},
  {id:'r_combo',  e:'target', name:'콤보 증폭',    desc:'콤보 보너스 ×1.6', bingo:true},
  {id:'r_crit',   e:'double', name:'치명타',       desc:'8% 확률로 당첨금 3배. 겹칠수록 자주'},
  {id:'r_time',   e:'glass',  name:'모래시계',     desc:'층마다 스핀 +1'},
  {id:'r_first',  e:'x2',     name:'먼저 치기',    desc:'층의 첫 3스핀 당첨금 ×1.4'},
  {id:'r_last',   e:'flame',  name:'뒷심',         desc:'층의 마지막 3스핀 당첨금 ×1.5'},
  {id:'r_save',   e:'bag',    name:'저금통',       desc:'층을 깰 때마다 보상 코인 +60%'},
];
// 도전과제: [id, 아이콘, 이름, 유니코인, 지금 값, 목표]
const slotTop=g=>Math.max(-1,...HEROES.flatMap(h=>(g.wp[h.id]?.s||[]).map(x=>x?x.g:-1)));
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
  ['job18','shard','3차 직업 18개 모두 열기',2000,g=>g.jobs.filter(j=>JOB(j).tier===3).length,18],
  ['job45','crown','4차 직업 18개 모두 열기',5000,g=>g.jobs.filter(j=>JOB(j).tier===4).length,18],
  ['evo1','bell@1','첫 진화',10,g=>Math.max(0,...Object.values(g.symLv)),5],
  ['evo4','crown@4','우주 심볼 만들기',100,g=>Math.max(0,...Object.values(g.symLv)),20],
  ['evo6','diamond@6','오로라 심볼 만들기',250,g=>Math.max(0,...Object.values(g.symLv)),30],
  ['evo8','crown@8','태초 심볼 만들기',800,g=>Math.max(0,...Object.values(g.symLv)),40],
  ['evo11','bell@11','용신 심볼 만들기',1200,g=>Math.max(0,...Object.values(g.symLv)),55],
  ['evo14','crown@14','창세 심볼 만들기',2000,g=>Math.max(0,...Object.values(g.symLv)),70],
  ...[[10,20],[50,80],[100,200],[200,600]].map(([n,c])=>['union'+n,'shard',`유니온 레벨 ${n}`,c,g=>g.unionLv,n]),
  ...[[30,60],[100,500]].map(([n,c])=>['mast'+n,'trophy',`한 캐릭터 숙련도 ${n}`,c,g=>Math.max(...HEROES.map(h=>g.lvOf(h.id))),n]),
  ['grid5','grid5','5×5 그리드 해금',15,g=>Math.max(...g.unlockedGridSizes),5],
  ['stack5','target','같은 전리품 5번 겹치기',30,g=>Math.max(0,...Object.values(g.relics)),5],
  ['big','x2','베팅의 10배 당첨',5],
  ['jackpot','crown','JACKPOT 터뜨리기',40],
  ['x500','diamond','베팅의 500배 당첨',100],
  ['quint','fruits','같은 심볼로 5줄 당첨',20],
  ['bingo','grid4','모든 줄 당첨',80],
  ['allin','bag','올인하고 이기기',25],
  ['last','glass','마지막 스핀에 층 깨기',25],
  ['bust','skull','첫 파산',5],
  ...[[75,400],[100,800],[150,2000]].map(([f,c])=>['floor'+f,'trophy',f+'층 도달',c,g=>g.bestFloor,f]),
  ...[[1,3000],[3,3000],[10,5000]].map(([n,c])=>['mark'+n,'crown@14',n===1?'150층 첫 정복':`150층 ${n}번 정복`,c,g=>g.marks,n]),
  ...[[300,600],[1000,1500]].map(([n,c])=>['boss'+n,'skull',`보스 ${n.toLocaleString()}번 꺾기`,c,g=>g.bosses,n]),
  ...[[30000,250],[100000,700]].map(([n,c])=>['spin'+n,'flame',`${n.toLocaleString()}번 돌리기`,c,g=>g.spinCount,n]),
  ...[[1800,10,'30분'],[3600,20,'1시간'],[10800,50,'3시간'],[36000,120,'10시간'],[108000,300,'30시간'],[360000,1000,'100시간']].map(([n,c,t])=>['time'+n,'glass',`${t} 플레이`,c,g=>g.playSec,n]),
  ...[[10,20],[50,80],[100,200]].map(([n,c])=>['run'+n,'bag',`${n}판 끝내기`,c,g=>g.runNo-1,n]),
  ...[[1,10],[10,30],[50,100],[200,400]].map(([n,c])=>['pull'+n,'gift',n===1?'첫 유물 뽑기':`유물 ${n}번 뽑기`,c,g=>g.gn,n]),
  ...[[5,20],[15,80],[25,250],[31,1000]].map(([n,c])=>['own'+n,'rx_jar',n===31?'유물 모두 모으기':`유물 ${n}종 모으기`,c,g=>Object.keys(g.rx).length,n]),
  ['eq3','rx_loop','유물 세 개 끼기',15,g=>g.eq.length,3],
  ['rxmax','rx_heart','유물 하나 끝까지 키우기',150,g=>Math.max(0,...Object.values(g.rx)),5],
  ['rxleg','rx_dice','전설 유물 얻기',100,g=>Object.keys(g.rx).filter(k=>RXOF(k).g>=3).length,1],
  ['rxmyth','rx_star','신화 유물 얻기',400,g=>Object.keys(g.rx).filter(k=>RXOF(k).g>=4).length,1],
  ...[[10,15],[50,60],[200,250]].map(([n,c])=>['hex'+n,'x2',`룰렛 ${n}번 돌리기`,c,g=>g.cnt.hex||0,n]),
  ...[[50,50],[100,100],[200,250],[300,500],[500,1000]].map(([n,c])=>['tw'+n,'grid5',`무한의 탑 ${n}층`,c,g=>g.tw?.f||0,n]),
  ['twday','m_slime','탑에서 카드 조각 30개 모으기',50,g=>g.cnt.twday?30:g.cnt.twc||0,30],
  ...[[1,20],[10,150],[25,500]].map(([n,c])=>['aug'+n,'magnet',`증강 ${n}종 써 보기`,c,g=>AUGS.filter(a=>g.cnt['au_'+a.id]).length,n]),
  ...[[1,300],[3,600],[10,1500]].map(([n,c])=>['win'+n,'crown',`150층 ${n}번 정복`,c,g=>g.marks,n]),
  ...[[1,50],[5,200],[10,500],[15,1200]].map(([n,c])=>['wp'+n,'flame',n===1?'첫 무기 얻기':n===15?'무기 15개 모두 모으기':`무기 ${n}개 모으기`,c,g=>HEROES.reduce((a,h)=>a+Object.keys(g.wp[h.id]?.own||{}).length,0),n]),
  ...[[3,50],[6,200],[9,800]].map(([n,c])=>['wpup'+n,'x2',`무기 ${n}강`,c,g=>Math.max(0,...HEROES.map(h=>g.wp[h.id]?.lv||0)),n]),
  ['wpall','trophy','세 캐릭터 무기 모두 9강',2500,g=>HEROES.filter(h=>g.wp[h.id]?.lv>=9).length,3],['wpleg','star','전설 무기 얻기',300,g=>WEAPONS.filter(w=>w.g===2&&g.wp[w.h]?.own?.[w.id]).length,1],
  ...[[10,40],[100,300],[500,1000]].map(([n,c])=>['cube'+n,'eye',`큐브 ${n}번 돌리기`,c,g=>g.cnt.cube||0,n]),
  ['wpg1','diamond','에픽 옵션 띄우기',50,g=>slotTop(g)>=1?1:0,1],['wpg2','diamond@2','유니크 옵션 띄우기',150,g=>slotTop(g)>=2?1:0,1],['wpg3','diamond@4','레전드리 옵션 띄우기',500,g=>slotTop(g)>=3?1:0,1],['wpg4','crown@4','레전드리 셋 맞추기',2000,g=>Math.max(0,...HEROES.map(h=>(g.wp[h.id]?.s||[]).filter(x=>x?.g===3).length)),3],
  ...[['h_gate',30,'문지기',60],['h_rec',60,'기록관',120],['h_me',100,'지난 판의 나',250],['h_rein',150,'가면 뒤의 얼굴',500]].map(([k,f,t,c])=>['saga_'+k,'eye',t+(k==='h_rein'?' 보기':' 넘어서기'),c,g=>g.cnt[k]||0,1]),
  ...[[5,200],[12,600],[23,3000]].map(([n,c])=>['cset'+n,'clover',`카드 세트 ${n}개 채우기`,c,g=>g.cardSets.filter(x=>x.h>=x.all).length,n]),...[[5,150],[20,600],[50,2000]].map(([n,c])=>['cardm'+n,'medal',`끝까지 키운 카드 ${n}장`,c,g=>g.cardMax,n]),
  ['cc48','crown@3','캐릭터 카드 48장 모두',2500,g=>LOOKS.filter(l=>g.ccLv(l.id)).length,48],
  ['hexall','eye','룰렛 7종 모두 만나기',150,g=>WHEELS.filter(w=>g.cnt['w_'+w.id]).length,7],
  ['curse20','skull','저주 20번 견디기',60,g=>g.cnt.bad||0,20],
  ['god','star','모 아니면 도에서 천국 뽑기',40,g=>g.cnt.god||0,1],['x10','mega','배율 룰렛에서 ×10 뽑기',80,g=>g.cnt.x10||0,1],
  ...[[1,10],[30,50],[200,250]].map(([n,c])=>['perf'+n,'ticket',n===1?'꾹 누르기 첫 완벽':`꾹 누르기 완벽 ${n}번`,c,g=>g.cnt.perf||0,n]),
  ...[[10,60],[100,300]].map(([n,c])=>['jack'+n,'crown',`JACKPOT ${n}번`,c,g=>g.cnt.jack||0,n]),
  ...[[10,15],[100,80],[500,300]].map(([n,c])=>['ult'+n,'battery',`필살기 ${n}번 쓰기`,c,g=>g.cnt.ult||0,n]),
  ['back','shield','부활하고 그 층 깨기',60],['phx','rx_phoenix','불사조 깃털로 되살아나기',80,g=>g.cnt.phx||0,1],
  ['solo','coin','외줄 승부로 한 줄만 맞혀 층 깨기',80],['onehit','flame','몬스터를 첫 스핀에 잡기',30],
  ['cc10','crown','캐릭터 카드 10장',100,g=>LOOKS.filter(l=>g.ccLv(l.id)).length,10],['cc5','trophy','캐릭터 카드 5레벨',400,g=>Math.max(0,...LOOKS.map(l=>g.ccLv(l.id))),5],['card1','m_slime','첫 몬스터 카드',30,g=>CARDS.filter(c=>g.cardLv(c.id)).length,1],['card12','m_cat','몬스터 카드 12장',150,g=>CARDS.filter(c=>g.cardLv(c.id)).length,12],['card34','m_owl','몬스터 카드 34장 모두',1500,g=>CARDS.filter(c=>g.cardLv(c.id)).length,34],['cardmax','b_tax','카드 한 장 끝까지 키우기',400,g=>Math.max(0,...CARDS.map(c=>g.cardLv(c.id))),5],
  ['mons28','m_owl','몬스터 28종 모두 잡기',400,g=>MONSTERS.flat().filter(m=>g.cnt[m[0]]).length,28],['mons','m_slime','몬스터 16종 잡기',200,g=>MONSTERS.flat().filter(m=>g.cnt[m[0]]).length,16],['bossall','skull','보스 6종 모두 잡기',150,g=>BOSSES.filter(b=>g.cnt['b_'+b.id]).length,6],
  ...[[50,300]].map(([n,c])=>['duel'+n,'trophy',`대결 ${n}번 이기기`,c,g=>g.duelW,n]),
];
// 스테이지마다 사는 몬스터 두 마리. 순서는 ZONES와 같다
const MONSTERS = [[['m_slime', '슬라임'], ['m_bunny', '풀잎 토끼']], [['m_bat', '박쥐'], ['m_cat', '네온 고양이']], [['m_crab', '집게발'], ['m_octo', '소라 문어']], [['m_shroom', '독버섯'], ['m_acorn', '도토리 병정']], [['m_fox', '가면 여우'], ['m_kasa', '우산 도깨비']], [['m_parrot', '밀림 앵무'], ['m_monkey', '바나나 원숭이']], [['m_cactus', '꽃 선인장'], ['m_scorpion', '모래 전갈']], [['m_tanuki', '단풍 너구리'], ['m_owl', '부엉이 스승']], [['m_puffer', '가시복'], ['m_seahorse', '산호 해마']], [['m_wisp', '불도깨비'], ['m_ember', '용암 도마뱀']], [['m_penguin', '펭귄 기사'], ['m_frost', '얼음 정령']], [['m_sheep', '번개 양'], ['m_storm', '심술 먹구름']], [['m_deer', '은빛 사슴'], ['m_moth', '오로라 나방']], [['m_ghost', '유령'], ['m_jelly', '별 해파리']]];
const MON_ART = ['m_slime','m_bat','m_shroom','m_ghost','m_crab','m_wisp','m_bunny','m_cat','m_octo','m_acorn','m_fox','m_kasa','m_ember','m_penguin','m_frost','m_jelly','b_nofruit','b_nodiag','b_short','b_nowild','b_noscat','b_tax','m_parrot','m_monkey','m_cactus','m_scorpion','m_tanuki','m_owl','m_puffer','m_seahorse','m_sheep','m_storm','m_deer','m_moth','h_gate','h_rec','h_me','h_deal','h_rein']; // img/mons.png 순서
// 몬스터 카드. 잡으면 조각이 나오고, 모이면 카드가 된다. 장착한 세 장만 특별한 힘을 내고, 가진 카드는 레벨마다 당첨금 +1%
// [몬스터, 갈래, 1레벨 값, 레벨마다 오르는 값, 설명]
// 무한의 탑. 몬스터 체력이 층마다 1.51배씩 끝없이 오른다
const TWHP=n=>Math.max(10,40*10**(.18*(n-1))),twMob=n=>n%10===0?(b=>['b_'+b.id,b.name])(BOSSES[(n/10-1)%BOSSES.length]):MONSTERS[Math.floor((n-1)/10)%MONSTERS.length][(n%10)%2];
// 탑에 있는 동안 따로 노는 값들. 나오면 들어가기 전으로 돌아간다. 나머지(코인, 카드, 무기, 소모품, 심볼, 별조각)는 본 게임과 하나다
const TWKEEP=['floorSpins','floorWin','js','hex','phx','charge','skillOn','freeSpin','freeLeft','freeGot','winStreak','loseStreak','rs','runSpins','history','maxCoins','runMax','runEarn','bestRun','totalEarn','bestSpin','hs','aid'];
const CP_FLOORS=5; // 탑에서 나온 캐릭터 카드 한 장이 쳐주는 층 수
const CARD_NEED=[4,10,20,35,55],CARD_SLOTS=3,CARD_RATE=.5,cp=v=>+(v*100).toFixed(1)+'%',cx=v=>'×'+ +v.toFixed(2);
const CARDS=[
  ['m_slime','all',1.2,.1,v=>`당첨금 ${cx(v)}`],['m_bunny','first1',1.6,.2,v=>`층의 첫 스핀 당첨금 ${cx(v)}`],['m_bat','low',1.5,.2,v=>`몬스터 체력이 30% 아래면 당첨금 ${cx(v)}`],['m_cat','crit',.1,.03,v=>`${cp(v)} 확률로 당첨금 ×2.5`],
  ['m_crab','fruit',2.8,.45,v=>`과일 줄이 세 개 이상 맞으면 당첨금 ${cx(v)}`],['m_octo','many',2.6,.5,v=>`여덟 줄 이상 맞으면 당첨금 ${cx(v)}`],['m_shroom','after',1.5,.2,v=>`약한 스핀 다음 스핀 당첨금 ${cx(v)}`],['m_acorn','pay',3,.6,v=>`층 보상 코인 ${cx(v)}`],
  ['m_fox','wild1',1.3,.1,v=>`WILD가 나오면 당첨금 ${cx(v)}`],['m_kasa','keep',.08,.025,v=>`${cp(v)} 확률로 스핀 횟수를 쓰지 않는다`],['m_parrot','run',3,.5,v=>`센 스핀이 세 번 이어지면 당첨금 ${cx(v)}`],['m_monkey','lemon',2.8,.45,v=>`레몬 줄이 맞으면 당첨금 ${cx(v)}`],
  ['m_cactus','end',2.2,.35,v=>`스핀이 네 번 이하로 남으면 당첨금 ${cx(v)}`],['m_scorpion','dot',.025,.01,v=>`스핀마다 몬스터 체력을 ${cp(v)} 깎는다 (한 층에 10%까지)`],['m_tanuki','coin',2.4,.4,v=>`버는 코인 ${cx(v)}`],['m_owl','charge',.25,.08,v=>`${cp(v)} 확률로 필살기가 한 칸 더 찬다`],
  ['m_puffer','boom',1.4,.15,v=>`폭탄이 나오면 당첨금 ${cx(v)}`],['m_seahorse','star',2,.3,v=>`별 줄이 맞으면 당첨금 ${cx(v)}`],['m_wisp','odd',1.5,.15,v=>`홀수 층에서 당첨금 ${cx(v)}`],['m_ember','skill',2,.3,v=>`필살기를 쓴 스핀 당첨금 ${cx(v)}`],
  ['m_penguin','back',.08,.03,v=>`약한 스핀이면 ${cp(v)} 확률로 스핀을 돌려받는다`],['m_frost','first3',1.6,.2,v=>`층의 첫 세 스핀 당첨금 ${cx(v)}`],['m_sheep','bolt',1.6,.2,v=>`번개가 나오면 당첨금 ${cx(v)}`],['m_storm','crit5',.1,.03,v=>`${cp(v)} 확률로 당첨금 ×5`],
  ['m_deer','dia',2.2,.35,v=>`다이아 줄이 맞으면 당첨금 ${cx(v)}`],['m_moth','wild3',1.7,.2,v=>`WILD가 세 개 이상 나오면 당첨금 ${cx(v)}`],['m_ghost','late',1.7,.3,v=>`층의 열 번째 스핀부터 당첨금 ${cx(v)}`],['m_jelly','combo',1.35,.1,v=>`같은 심볼이 두 줄 이상 맞으면 당첨금 ${cx(v)}`],
  ['b_nofruit','nofruit',1.5,.2,v=>`과일이 아닌 줄이 맞으면 당첨금 ${cx(v)}`],['b_nodiag','diag',1.5,.2,v=>`대각선 줄이 맞으면 당첨금 ${cx(v)}`],['b_short','spins',2,1,v=>`층마다 스핀 +${Math.floor(v)}`],['b_nowild','nowild',3,.5,v=>`WILD가 하나도 없으면 당첨금 ${cx(v)}`],
  ['b_noscat','mega',1.8,.25,v=>`MEGA가 나오면 당첨금 ${cx(v)}`],['b_tax','boss',2.6,.45,v=>`보스 층에서 당첨금 ${cx(v)}`]
].map(([id,k,a,b,d])=>({id,k,a,b,d,boss:id[0]==='b',name:id[0]==='b'?BOSSES.find(x=>'b_'+x.id===id).name:MONSTERS.flat().find(x=>x[0]===id)[1]})),CARDOF=id=>CARDS.find(c=>c.id===id);
// 고를 수 있는 캐릭터. need번 돌리면 필살기가 찬다
const HEROES = [
  {id:'rose', name:'로제', job:'사무라이', color:'#ff8cb8', passive:'줄 당첨금 ×2',              skill:'일섬',      sdesc:'다음 스핀 당첨금 3배', need:7},
  {id:'luna', name:'루나', job:'마녀', color:'#a884f0', passive:'WILD를 갖고 시작. 대신 WILD가 절반만 나온다', skill:'별의 문',   sdesc:'다음 스핀 가운데 릴이 전부 WILD', need:14},
  {id:'mint', name:'민트', job:'갬블러',  color:'#58d0a8', passive:'줄 당첨금 ×1.8, 층 보상 코인 ×1.7, 시작 코인 +500', skill:'공짜 표', sdesc:'다음 2번은 코인도 스핀도 안 쓴다', need:10},
];
// 2차 직업: 30층을 깰 때마다 하나씩 열린다. 원래 특성은 남고 필살기는 새것으로 바뀐다
const JOB_FLOOR = 30, KIN = id => JOBS.filter(j=>j.from===id), LINE = id => { const l=[]; for(let j=JOB(id);j;j=JOB(j.from)) l.unshift(j.id); return l; }, // KIN: 다음 진화, LINE: 2차부터 이어진 길
   JOB_FLOORS = {30:2,60:3,100:4};
const JOBS = [
  {id:'sword', pow:4, hero:'rose', name:'검성', color:'#7cc8ff', e:'flame', t:['검기','당첨금 ×4. 스핀을 이을 때마다 당첨금 +15% (최대 8번). 베팅만큼도 못 딴 스핀이 나오면 절반만 남는다'], t2:['명경지수','검기가 8번 쌓이면 필살기가 두 배로 빨리 찬다'], skill:'만개', sdesc:'다음 스핀에서 제일 비싼 줄을 다섯 번 더 벤다', need:8},
  {id:'oni', pow:12, hero:'rose', name:'나찰', color:'#ff5a5a', e:'skull', t:['처형','당첨금 ×12. 몬스터 체력이 18% 밑으로 떨어지면 그 자리에서 끝낸다'], t2:['피 냄새','처형으로 층을 깨면 다음 층 첫 6스핀 당첨금 ×1.5'], skill:'참월', sdesc:'다음 스핀 당첨금 2배. 몬스터가 약해져 있을수록 최대 10배', need:8},
  {id:'dance', pow:2, hero:'rose', name:'쌍검무희', color:'#c49cff', e:'mirror', t:['두 칸 베기','당첨금 ×2. 같은 심볼이 두 칸만 이어져도 당첨 (세 칸의 15%)'], t2:['왼손 칼','15% 확률로 당첨금을 한 번 더 받는다'], skill:'난무', sdesc:'3스핀 동안 왼손 칼이 반드시 나간다', need:9},
  {id:'chrono', pow:7, hero:'luna', name:'시간술사', color:'#80f0e4', e:'glass', t:['되감기','당첨금 ×7. 약한 스핀은 50% 확률로 되감아 스핀과 베팅을 돌려받는다'], t2:['느린 시계','층마다 스핀 +3'], skill:'어제의 별', sdesc:'이 층에서 가장 컸던 당첨을 다음 스핀에 네 번 더 받는다', need:10},
  {id:'curse', pow:5, hero:'luna', name:'흑마술사', color:'#ff5cc8', e:'eye', t:['저주','당첨금 ×5. 스핀마다 몬스터 체력을 갉아먹는다. 오래 싸울수록 아프다 (한 층에 최대 60%)'], t2:['제물','저주가 한 단계 깊어질 때마다 당첨금 +12% (최대 10단계). WILD가 나오면 두 단계씩 깊어진다'], skill:'영혼 계약', sdesc:'몬스터 체력의 15%를 바로 깎는다. 저주가 한 단계 깊을 때마다 3%씩 더 깎는다 (최대 45%). 저주를 다 합쳐 한 층에 70%까지고, 한도에 걸려 못 깎은 몫은 1%마다 다음 스핀 당첨금 +8%가 된다', need:14},
  {id:'star', pow:2, hero:'luna', name:'점성술사', color:'#ffe468', e:'star', t:['박힌 별','당첨금 ×2. WILD가 나온 자리는 다음 스핀에도 WILD로 남는다'], t2:['별빛 줄','WILD가 낀 줄은 당첨금 ×1.8'], skill:'유성우', sdesc:'다음 스핀에 WILD가 7칸 쏟아진다 (3×3은 3칸)', need:12},
  {id:'high', pow:2, hero:'mint', name:'하이롤러', color:'#ffcc48', e:'coin', t:['외줄 승부','당첨금 ×2. 적게 맞을수록 세다. 1줄 ×8, 2줄 ×5, 3줄 ×3.5, 4줄 ×2.5, 6줄까지 ×1.5 (5×5 기준. 3×3은 1줄 ×3.5, 2줄 ×1.5)'], t2:['밑장 빼기','3줄 이하로 맞으면 30% 확률로 스핀 횟수를 쓰지 않는다'], skill:'더블 업', sdesc:'다음 스핀 당첨금이 반반 확률로 10배 또는 그대로', need:9},
  {id:'magic', hero:'mint', name:'마술사', color:'#78a8ff', e:'gift', t:['바꿔치기','20% 확률로 심볼 하나를 가장 비싸지는 심볼로 바꾼다'], t2:['빈 모자','약한 스핀 다음에는 반드시 바꿔치기한다'], skill:'대마술', sdesc:'다음 스핀에 심볼 세 개를 바꿔치기한다', need:9},
  {id:'thief', pow:3, hero:'mint', name:'괴도', color:'#b080ff', e:'bag', t:['규칙 훔치기','당첨금 ×3. 보스 규칙이 통하지 않고, 보스 층 당첨금 ×2'], t2:['시간 훔치기','남긴 스핀을 다음 층으로 가져간다 (최대 5번)'], skill:'한탕', sdesc:'몬스터 남은 체력의 40%를 코인으로 훔친다', need:11},
];
JOBS.forEach(j=>j.tier=2);
// 운영 난이도. 어려울수록 잘했을 때 더 높이 간다. 3차와 4차는 2차를 따른다
const HARD={dance:1,magic:1,star:1,sword:2,oni:2,thief:2,high:3,curse:3,chrono:3},HARDT=['','쉬움','보통','어려움'];
// 2차 직업마다 붙는 슬롯 규칙의 이름과 설명 (계산은 MX)
const RULES={"sword":["폭주","검기가 5번 넘게 쌓였을 때 센 스핀이 나오면 35% 확률로 스핀 횟수를 쓰지 않는다. 검기가 쌓일수록 릴도 빨라진다"],"dance":["거울","왼쪽 릴이 오른쪽에 그대로 비친다. 줄이 겹쳐서 맞는다"],"chrono":["잔상","제일 비싼 줄이 다음 스핀까지 그대로 남는다. 줄이 더 길어지면 또 남는다"],"curse":["전염","당첨된 심볼이 옆 칸을 자기 심볼로 물들인다. 당첨될 때마다 그 심볼이 더 자주 나온다 (최대 +18%, 층을 넘으면 절반)"],"star":["연쇄","당첨된 칸이 터지고 새 심볼이 떨어진다. 또 맞으면 이어지고, 단계마다 줄 당첨금 +25%"],"high":["올인","스핀 한 번에 스핀 3개와 베팅 3번을 걸고 판 3개를 한꺼번에 돌린다. 줄 당첨을 모두 더하고, 모든 판이 맞으면 ×1.5. 외줄 승부는 가장 잘 맞은 판으로 센다"]};
JOBS.forEach(j=>{ if(RULES[j.id]) j.r=RULES[j.id]; });
// 한 줄기로 이어지는 진화: 2차 9개가 저마다 3차 두 갈래로, 3차는 저마다 하나의 4차로 간다 (9 → 18 → 18)
// 2차의 특성과 필살기는 끝까지 이어지고, fx는 3차와 4차에서 달라지는 힘이다. 순서는 img/heroes.png, img/poses.png와 같아야 한다
const EVO=(id,from,name,color,e,t,t2,fx)=>JOBS.push({id,from,tier:JOBS.find(j=>j.id===from).tier+1,hero:JOBS.find(j=>j.id===from).hero,name,color,e,t,t2,fx});
EVO('saint','sword','천검','#ffe9a0','crown',['하늘의 검','당첨금 ×20. 당첨 줄이 많으면 ×30 (3×3은 2줄, 5×5는 4줄)'],['한 획','필살기를 쓴 스핀은 당첨금 ×2 더'],{m:20,lines:[3,1.5],skillx:2});
EVO('asura','oni','수라','#ff7a3c','flame',['살의','당첨금 ×12. 같은 층에서 스핀을 쓸수록 10%씩 더 세진다'],['아수라참','15% 확률로 당첨금 ×4'],{m:12,grow:.1,crit:[.15,4]});
EVO('sage','star','대현자','#9ce4ff','eye',['천문','당첨금 ×25. 판에 나온 WILD 하나마다 +20% (최대 6개)'],['깨달음','룰렛의 저주를 받지 않는다'],{m:25,wilds:.2,block:1});
EVO('night','curse','밤의 여왕','#b48cff','glass',['밤의 장막','당첨금 ×60. 스핀마다 몬스터 체력을 5%씩 더 갉아먹는다 (한 층에 최대 25%)'],['저주 사랑','룰렛의 저주를 받으면 도리어 3스핀 동안 당첨금 ×3'],{m:60,dot:.05,love:3});
EVO('empress','high','여제','#ffd24a','crown',['황금 옥좌','당첨금 ×40. 외줄 승부의 배수가 2배로 커진다'],['조공','올인이 판 5개를 돌린다 (스핀은 3개만 쓴다). 층 보상 코인 ×2'],{m:40,few:2,pay:2,boards:5});
EVO('phantom','magic','환영','#d8e4ff','mirror',['잔상','당첨금 ×80. 30% 확률로 스핀 횟수를 쓰지 않는다'],['속임수','약한 스핀이면 필살기가 한 칸 더 찬다'],{m:80,echo:.3,trick:1});
JOBS.push({id:'bloom'},{id:'cosmos'},{id:'fate'}); // 그림 순서 때문에 자리만 먼저 잡고 아래에서 채운다
EVO('swordgod','saint','검신','#8cc4ff','crown',['신의 검','당첨금 ×100. 당첨 줄이 많으면 ×150 (3×3은 2줄, 5×5는 4줄)'],['무아지경','검기가 12번까지 쌓인다. 필살기 스핀은 ×2 더'],{m:100,rise:1.07,lines:[3,1.5],skillx:2,edge:12});
EVO('frost','sword','설화검','#9ce4ff','diamond',['눈꽃','당첨금 ×30'],['빙결','센 스핀이 나오면 몬스터가 얼어 다음 스핀 당첨금 ×2'],{m:30,ice:2});
EVO('blizzard','frost','설녀왕','#d0f4ff','diamond',['영원한 겨울','당첨금 ×100'],['절대영도','센 스핀이 나오면 다음 스핀 당첨금 ×3'],{m:100,rise:1.07,ice:3});
EVO('wargod','asura','투신','#ff5c3c','flame',['끝없는 살의','당첨금 ×100. 같은 층에서 스핀을 쓸수록 20%씩 더 세진다'],['파천참','20% 확률로 당첨금 ×5'],{m:100,rise:1.07,grow:.2,crit:[.2,5]});
EVO('reaper','oni','사신','#b498ff','skull',['사신의 낫','당첨금 ×40. 처형이 몬스터 체력 28%부터 나간다'],['영혼 수확','처형할 때마다 필살기가 가득 찬다'],{m:40,exec:.28,reap:1});
EVO('yama','reaper','염라','#e070f0','skull',['염라의 심판','당첨금 ×100. 처형이 몬스터 체력 40%부터 나간다'],['명부','처형할 때마다 필살기가 가득 찬다'],{m:100,rise:1.07,exec:.4,reap:1});
EVO('papillon','dance','호접','#8ceef0','mirror',['나비 걸음','당첨금 ×40. 왼손 칼이 35% 확률로 나간다'],['꿀','왼손 칼이 나가면 필살기가 한 칸 더 찬다'],{m:40,off:.35,nectar:1});
EVO('gale','dance','질풍','#8ce8a8','up',['바람길','당첨금 ×25. 당첨 줄 하나마다 +5% (최대 12줄)'],['칼바람','두 칸 당첨이 세 칸의 35%로 커진다'],{m:25,perline:.05,two:.35});
EVO('raijin','gale','뇌신','#ffe050','battery',['뇌운','당첨금 ×300. 당첨 줄 하나마다 +5% (최대 12줄). 두 칸 당첨은 세 칸의 35%'],['낙뢰','20% 확률로 벼락이 떨어져 당첨금 ×4'],{m:300,rise:1.07,perline:.05,two:.35,crit:[.2,4]});
EVO('warp','chrono','시공술사','#a0f0e4','glass',['되감는 손','당첨금 ×60. 되감기가 58% 확률로 일어난다'],['늘어난 하루','층마다 스핀 +2 더'],{m:60,rewind:.58,spins:2});
EVO('eternal','warp','영원의 마녀','#fff0c0','glass',['영원','당첨금 ×100. 되감기가 65% 확률로 일어난다'],['멈춘 시계탑','층마다 스핀 +3 더. 어제의 별은 쓸 때마다 한 번씩 더 받는다 (4번에서 시작해 최대 12번, 판이 끝날 때까지 쌓인다)'],{m:100,rise:1.09,rewind:.65,spins:3,yest:8});
EVO('seer','chrono','예언자','#ff9cd0','eye',['예지','당첨금 ×18. 4번째 스핀마다 당첨금 ×3'],['두 번째 어제','어제의 별을 여섯 번 더 받는다'],{m:18,every:[4,3],best:6});
EVO('oracle','seer','시간의 신','#ffc070','eye',['정해진 미래','당첨금 ×100. 3번째 스핀마다 당첨금 ×4'],['모든 어제','어제의 별을 여덟 번 더 받는다'],{m:100,rise:1.09,every:[3,4],best:8});
EVO('abyss','night','심연의 여왕','#9c6cff','glass',['심연','당첨금 ×200. 스핀마다 몬스터 체력을 8%씩 더 갉아먹는다 (한 층에 최대 35%)'],['저주 중독','룰렛의 저주를 받으면 도리어 3스핀 동안 당첨금 ×5'],{m:200,rise:1.09,dot:.08,love:5});
EVO('necro','curse','사령술사','#7cffa4','skull',['망령','당첨금 ×16. 약한 스핀마다 망령이 하나 붙는다. 하나마다 +25% (최대 5)'],['무덤지기','망령은 층을 넘어도 남는다'],{m:16,ghost:[5,.25]});
EVO('lich','necro','리치','#90fff8','skull',['망령 군단','당첨금 ×100. 망령 하나마다 +25% (최대 12)'],['불멸','망령은 층을 넘어도 남는다'],{m:100,rise:1.09,ghost:[12,.25]});
EVO('moon','star','월광술사','#fff6b0','star',['달무리','당첨금 ×50. 박힌 별이 두 스핀 동안 남는다'],['보름달','별이 3개 이상 박혀 있으면 당첨금 ×1.5'],{m:50,stay:2,full:[3,1.5]});
EVO('eclipse','moon','일식의 마녀','#ff9c4c','star',['일식','당첨금 ×500. 박힌 별이 두 스핀 동안 남는다'],['금환','별이 3개 이상 박혀 있으면 당첨금 ×2.5'],{m:500,rise:1.07,stay:2,full:[3,2.5]});
EVO('midas','empress','황금의 신','#ffdc62','coin',['황금 손','당첨금 ×400. 외줄 승부의 배수가 3배로 커진다'],['황금 비','올인이 판 7개를 돌린다 (스핀은 3개만 쓴다). 층 보상 코인 ×4'],{m:400,rise:1.09,few:3,pay:4,boards:7});
EVO('gambler','high','승부사','#ff6c7c','clover',['승부','당첨금 ×40. 반반 확률로 당첨금 ×2 더'],['타짜','3줄 이하로 맞으면 절반 확률로 스핀 횟수를 쓰지 않는다'],{m:40,crit:[.5,2],keep:.5});
EVO('dream','phantom','몽환술사','#f4c4f0','mirror',['깨지 않는 꿈','당첨금 ×2000. 35% 확률로 스핀 횟수를 쓰지 않는다'],['꿈속의 꿈','약한 스핀이면 필살기가 두 칸 더 찬다'],{m:2000,rise:1.07,echo:.35,trick:2});
EVO('jester','magic','조커','#7ca4ff','gift',['장난','당첨금 ×60. 바꿔치기가 80% 확률로 일어난다'],['마지막 장난','층의 마지막 스핀은 당첨금 ×8'],{m:60,swap:.8,last:8});
EVO('grand','jester','대마술사','#ffd868','gift',['위대한 쇼','당첨금 ×1500. 스핀마다 반드시 바꿔치기한다'],['피날레','층의 마지막 스핀은 당첨금 ×12'],{m:1500,rise:1.07,swap:1,last:12});
EVO('shade','thief','그림자','#8cfff0','bag',['밤그늘','당첨금 ×18. 층의 첫 3스핀은 ×2 더'],['긴 밤','남긴 스핀을 8번까지 가져간다'],{m:18,first:[3,2],carry:8});
EVO('nightlord','shade','밤의 지배자','#ffd49c','bag',['아홉 꼬리','당첨금 ×100. 층의 첫 4스핀은 ×3 더'],['끝없는 밤','남긴 스핀을 10번까지 가져간다'],{m:100,rise:1.07,first:[4,3],carry:10});
EVO('pirate','thief','해적 선장','#ffa870','coin',['보물 사냥','당첨금 ×15. 12% 확률로 보물을 찾아 당첨금 ×5'],['약탈','한탕이 몬스터 남은 체력의 50%를 훔친다'],{m:15,crit:[.12,5],heist:.5});
EVO('corsair','pirate','해적왕','#7cb0ff','coin',['대보물','당첨금 ×60. 20% 확률로 보물을 찾아 당첨금 ×6'],['바다의 왕','한탕이 몬스터 남은 체력의 60%를 훔친다'],{m:60,rise:1.07,crit:[.2,6],heist:.6});
{ const put=(id,...a)=>{ EVO(id,...a); const j=JOBS.pop(); Object.assign(JOBS.find(x=>x.id===id),j); };
  put('bloom','papillon','벚꽃의 신','#ffb4d8','star',['만개','당첨금 ×500. 3번째 스핀마다 꽃보라가 불어 ×3'],['꽃비','왼손 칼이 35% 확률로 나가고 필살기가 한 칸 더 찬다'],{m:500,rise:1.07,every:[3,3],off:.35,nectar:1});
  put('cosmos','sage','별의 신','#a0c8ff','star',['우주','당첨금 ×500. 판에 나온 WILD 하나마다 +20% (최대 6개)'],['첫 별','층의 첫 스핀은 가운데 릴이 전부 WILD. WILD가 1.2배 자주 나오고, 룰렛의 저주도 받지 않는다'],{m:500,rise:1.07,wilds:.2,block:1,dawn:1});
  put('fate','gambler','운명의 신','#ffe27a','clover',['운명','당첨금 ×300. 반반 확률로 당첨금 ×2 더. 3줄 이하면 절반 확률로 스핀 횟수를 안 쓴다'],['정해진 행운','룰렛이 두 배로 자주 나오고 언제나 축복이 걸린다'],{m:300,rise:1.09,crit:[.5,2],keep:.5,bless:1}); }
JOBS.forEach(j=>{ if(j.fx?.rise) j.t[1]+=`. 각성: 층이 하나 오를 때마다 당첨금 ×${j.fx.rise}씩 더 (100층이면 ×${Math.round(j.fx.rise**99).toLocaleString()})`; });
const JOB = id => JOBS.find(j=>j.id===id)||null;
// 운명의 룰렛: 스핀 뒤에 가끔 돌아간다
const HEX_FLOOR = 4, HEX_RATE = .07;
const HEX = [
  {id:'weak',  bad:1, e:'skull',  name:'무력',        desc:'3스핀 동안 당첨금 절반', left:3},
  {id:'time',  bad:0, e:'glass',  name:'덤',          desc:'이번 층 스핀 +2'},
  {id:'seal',  bad:1, e:'mute',   name:'봉인',        desc:'3스핀 동안 WILD가 나오지 않는다', left:3},
  {id:'heal',  bad:1, e:'magnet', name:'되살아남',    desc:'몬스터 체력 20% 회복'},
  {id:'rage',  bad:0, e:'flame',  name:'신들린 손',   desc:'3스핀 동안 당첨금 ×2', left:3},
  {id:'clock', bad:1, e:'down',   name:'시간 도둑',   desc:'이번 층 스핀 -2'},
  {id:'full',  bad:0, e:'battery',name:'각성',        desc:'필살기가 바로 가득 찬다'},
  {id:'rob',   bad:1, e:'bag',    name:'금고털이',    desc:'가진 코인 15%를 잃는다'},
  // 여기부터는 특별한 룰렛에만 나온다
  {id:'gold',  x:1, bad:0, e:'coin',   name:'코인 벼락',   desc:'베팅의 100배만큼 코인을 받는다', gold:100},
  {id:'gold2', x:1, bad:0, e:'money',  name:'돈벼락',      desc:'베팅의 300배만큼 코인을 받는다', gold:300},
  {id:'gold3', x:1, bad:0, e:'crown',  name:'황금 소나기', desc:'베팅의 2,000배만큼 코인을 받는다', gold:2000},
  {id:'bolt',  x:1, bad:0, e:'double', name:'하늘의 벌',   desc:'몬스터 체력 25%가 깎인다'},
  {id:'devil', x:1, bad:0, e:'gift',   name:'악마의 선물', desc:'3스핀 동안 당첨금 ×4', left:3, m:4},
  {id:'god',   x:1, bad:0, e:'star',   name:'천국',        desc:'3스핀 동안 당첨금 ×5', left:3, m:5},
  {id:'abyss', x:1, bad:1, e:'skull',  name:'바닥',        desc:'3스핀 동안 당첨금이 4분의 1', left:3, m:.25},
  {id:'x05',   x:1, bad:1, e:'down',   name:'반 토막',     desc:'다음 스핀 당첨금 ×0.5', left:1, m:.5, t:'×½'},
  {id:'x2',    x:1, bad:0, e:'x2',     name:'두 배',       desc:'다음 스핀 당첨금 ×2', left:1, m:2, t:'×2'},
  {id:'x3',    x:1, bad:0, e:'x2',     name:'세 배',       desc:'다음 스핀 당첨금 ×3', left:1, m:3, t:'×3'},
  {id:'x10',   x:1, bad:0, e:'mega',   name:'열 배',       desc:'다음 스핀 당첨금 ×10', left:1, m:10, t:'×10'},
];
// ══ 유물: 별조각으로만 뽑는다. 세 개까지 끼고, 같은 게 또 나오면 5단계까지 자란다
// [id, 등급, 이름, 종류(m 배수, p 확률, n 수), 1단계 값, 단계마다, 설명]
const MYTH_PITY = 100; // 신화는 아무리 늦어도 이만큼 뽑으면 나온다
const GRADES = [['일반','#b8b0a8',57.5],['희귀','#58b0ff',28],['영웅','#c07cff',10.5],['전설','#ffb83c',3],['신화','#ff5c7c',1]];
const RX = [
  ['jar',0,'깨진 저금통','m',5,2,v=>`층 보상 코인 ×${v}`],
  ['even',0,'짝수 주사위','m',2.5,.4,v=>`짝수 번째 스핀 당첨금 ×${v}`],
  ['odd',0,'외눈 안경','m',2.5,.4,v=>`홀수 번째 스핀 당첨금 ×${v}`],
  ['pot',0,'체리 화분','n',.6,.15,v=>`체리 줄이 하나 맞을 때마다 당첨금 +${P100(v)}`],
  ['boot',0,'낡은 장화','m',2.5,.5,v=>`층의 첫 스핀 당첨금 ×${v}`],
  ['candle',0,'타들어 가는 양초','n',.05,.015,v=>`이 층에서 돌린 스핀마다 당첨금 +${P100(v)}`],
  ['cell',0,'작은 건전지','n',4,1,v=>`층을 시작할 때 필살기가 ${Math.floor(v)}칸 찬다. 필살기를 쓴 스핀은 당첨금 ×2`],
  ['quiet',0,'조용한 종','m',1.6,.2,v=>`두 줄 이하로 맞으면 당첨금 ×${v}`],
  ['twin',1,'쌍둥이 전지','p',.8,.05,v=>`${P100(v)} 확률로 필살기가 두 칸씩 찬다`],
  ['hour',1,'깨진 모래시계','p',.15,.03,v=>`${P100(v)} 확률로 스핀 횟수를 쓰지 않는다`],
  ['doll',1,'가시 인형','n',.04,.01,v=>`약한 스핀이면 몬스터 체력을 ${P100(v)} 깎는다 (한 층에 30%까지)`],
  ['mask',1,'웃는 가면','p',.25,.06,v=>`${P100(v)} 확률로 아무 칸이나 하나가 WILD로 바뀐다`],
  ['snow',1,'눈덩이','n',.07,.02,v=>`맞은 스핀마다 그 층의 당첨금 +${P100(v)}씩 쌓인다`],
  ['hand',1,'손거울','p',.2,.04,v=>`${P100(v)} 확률로 당첨금 ×2`],
  ['ring',1,'저주받은 반지','m',7,1.5,v=>`저주를 받으면 3스핀 동안 당첨금 ×${v}`],
  ['mark',1,'네잎 책갈피','m',2.5,.5,v=>`룰렛이 ${v}배로 자주 돈다`],
  ['heart',2,'두근대는 심장','m',3.5,.6,v=>`필살기를 쓴 뒤 2스핀 동안 당첨금 ×${v}`],
  ['fang',2,'흡혈귀 송곳니','m',1.8,.2,v=>`몬스터 체력이 절반 아래면 당첨금 ×${v}`],
  ['crown',2,'부서진 왕관','m',5,1,v=>`보스에게 주는 당첨금 ×${v}`],
  ['chain',2,'번개 사슬','p',.4,.08,v=>`다섯 줄 이상 맞으면 ${P100(v)} 확률로 당첨금 ×3`],
  ['coil',2,'과충전 코일','n',.35,.08,v=>`필살기를 가득 채운 채 안 쓰면 스핀마다 당첨금 +${P100(v)} (6번까지)`],
  ['greed',2,'탐욕의 항아리','m',1.8,.2,v=>`가진 코인이 베팅의 300배를 넘으면 당첨금 ×${v}`],
  ['key',2,'유령 열쇠','n',3,1,v=>`층을 깨고 남은 스핀을 ${Math.floor(v)}번까지 다음 층으로 가져간다`],
  ['echo',3,'메아리 종','p',.5,.09,v=>`필살기를 쓰면 ${P100(v)} 확률로 바로 다시 가득 찬다`],
  ['phoenix',3,'불사조 깃털','n',5,1,v=>`한 판에 한 번, 층에 실패해도 스핀 ${Math.floor(v)}번을 받고 되살아난다`],
  ['clock',3,'거꾸로 가는 시계','m',12,3,v=>`층의 마지막 스핀 당첨금 ×${v}`],
  ['dice',3,'신의 주사위','m',4,.6,v=>`스핀마다 당첨금이 ×0.5에서 ×${v} 사이로 정해진다`],
  ['book',3,'금지된 책','n',1,.2,v=>`당첨금 ×${+(v*2).toFixed(1)}. 저주를 받아도 나쁜 일이 생기지 않고 필살기가 가득 찬다`],
  ['star',4,'별을 삼킨 눈','m',12,3,v=>`줄이 3분의 1 넘게 맞으면 당첨금 ×${v}`],
  ['loop',4,'무한의 고리','m',1.5,.2,v=>`당첨금 ×${+(v*2).toFixed(1)}. 같이 낀 다른 유물의 힘이 ${v}배`],
  ['dragon',4,'용의 심장','m',10,3,v=>`필살기가 3분의 1 빨리 차고, 필살기 스핀 당첨금 ×${v}`],
].map(([id,g,name,k,a,b,d])=>({id,g,name,k,a,b,d}));
const hpAt=f=>nice(floorBet(f)*SPINS*floorNeed(f));
const newStat=(b,mid)=>({n:0,hp:0,f:{},b:{},s:{},win:0,bet:0,rew:0,start:b,fl:0,miss:0,weak:0,free:0,save:0,ult:0,wild:0,dbl:0,one:0,run:0,best:0,ret:0,top:[0,1,''],mx:[0,1],x:[0,0,0,0],...(mid?{mid:1}:{})});
const P100 = v=>Math.round(v*100)+'%';
const RXOF = id=>RX.find(x=>x.id===id);
const RX_MAX = 5, RX_SLOTS = 3, GACHA_1 = 12, GACHA_10 = 110, PITY = 60;
const RX_BACK = [2,4,10,30,80]; // 다 자란 유물이 또 나오면 돌려받는 별조각
// ══ 룰렛 종류. s: 바늘이 설 수 있는 칸들
const WHEELS = [
  {id:'fate', name:'운명의 룰렛',  desc:'좋은 일 반, 나쁜 일 반', c:'#d89a2c', w:30, s:()=>HEX.filter(h=>!h.x)},
  {id:'luck', name:'행운의 룰렛',  desc:'좋은 일만 있다',         c:'#3cb46c', w:16, s:()=>['rage','time','gold','full','bolt','rage','time','devil']},
  {id:'doom', name:'저주의 룰렛',  desc:'한 칸 빼고 전부 저주',   c:'#7a2ca8', w:14, s:()=>['weak','clock','seal','devil','heal','rob','weak','clock']},
  {id:'one',  name:'외길 룰렛',    desc:'이미 정해진 운명',       c:'#4888d8', w:14, s:()=>{ const l=['rage','time','gold','full','bolt','weak','heal','clock'],p=l[Math.floor(Math.random()*l.length)]; return Array(8).fill(p); }},
  {id:'coin', name:'모 아니면 도', desc:'천국 아니면 바닥',       c:'#d84c5c', w:12, s:()=>['god','abyss','god','abyss','god','abyss','god','abyss']},
  {id:'mult', name:'배율 룰렛',    desc:'다음 스핀에 곱해진다',   c:'#e8803c', w:10, s:()=>['x05','x2','x3','x2','x05','x2','x3','x10']},
  {id:'gold', name:'황금 룰렛',    desc:'코인이 쏟아진다',        c:'#f0c030', w:4,  s:()=>['gold','gold2','gold','gold2','gold','gold2','gold','gold3']},
];
// ══ 길게 눌러 모으기. t: sweet 알맞은 때에 놓기, hold 오래 모으기, spin 움직이는 바늘 세우기
const CHG = {
  rose:{t:'sweet',name:'발도',   desc:'금색 칸에서 놓으면 당첨금 ×1.5, 그 옆 칸은 ×1.2'},
  sword:{t:'sweet',name:'발도',  desc:'금색 칸에서 놓으면 당첨금 ×1.5, 검기 +2'},
  oni:{t:'sweet',name:'피의 발도',desc:'금색 칸에서 놓으면 당첨금 ×1.5, 피 냄새 +1'},
  dance:{t:'sweet',name:'쌍검 발도',desc:'금색 칸에서 놓으면 왼손 칼이 꼭 나온다'},
  luna:{t:'hold',name:'영창',    desc:'한 칸마다 WILD가 섞일 확률 +20%. 세 칸이 다 차면 다시 줄어드니 그 순간에 놓는다'},
  chrono:{t:'hold',name:'시간 영창',desc:'한 칸마다 WILD 확률 +20%. 세 칸일 때 놓으면 15% 확률로 스핀을 안 쓴다'},
  curse:{t:'hold',name:'저주 영창',desc:'한 칸마다 WILD 확률 +20%. 세 칸일 때 놓으면 저주가 두 겹 더 쌓인다'},
  star:{t:'hold',name:'별의 영창',desc:'한 칸마다 WILD 확률 +20%. 이렇게 나온 WILD는 별로 박힌다'},
  mint:{t:'spin',name:'배짱',    desc:'바늘이 멈춘 칸만큼 당첨금이 바뀐다. 최대 ×2',seg:[.7,1,1.3,1,2,1,1.3,1,.7]},
  high:{t:'spin',name:'큰 배짱', desc:'바늘이 멈춘 칸만큼 당첨금이 바뀐다. 최대 ×5',seg:[.5,1,.5,1,5,1,.5,1,.5]},
  magic:{t:'spin',name:'속임수', desc:'×1.3 이상인 칸에 세우면 심볼 하나가 바꿔치기된다',seg:[.7,1,1.3,1,2,1,1.3,1,.7]},
  thief:{t:'spin',name:'슬쩍',   desc:'×2 칸에 세우면 30% 확률로 스핀을 안 쓴다',seg:[.7,1,1.3,1,2,1,1.3,1,.7]},
};
// 캐릭터 카드: 해 본 캐릭터와 전직한 직업이 카드가 된다. 한 장만 끼고, 스핀 중에 가끔 나타나 한 가지를 거들고 간다
// 갈래마다 [패시브 이름, 설명, 액티브 이름, 설명]. s는 단계의 세기 (캐릭터 .8, 2차 1, 3차 1.6, 4차 2.4)
const CHAR_LV=[10,30,60,100],CHAR_S={0:.8,2:1,3:1.6,4:2.4},CHAR_RATE=lv=>[.1+.02*lv,.03+.01*lv]; // [패시브, 액티브] 확률
const ASSIST={
  rose:s=>['칼바람',`당첨금 ${cx(1+1.8*s)}`,'일섬',`당첨금 ${cx(1+6*s)}`],
  luna:s=>['별 조각','WILD 하나를 놓고 간다','별의 문','WILD 두 개를 놓고 간다'],
  mint:s=>['공짜 표','이 스핀은 횟수를 쓰지 않는다','표 두 장','다음 두 번은 코인도 스핀도 안 쓴다'],
  sword:s=>['검기',`당첨금 ${cx(1+2*s)}`,'만개',`제일 비싼 줄을 ${+(8*s).toFixed(1)}번 더 벤다`],
  oni:s=>['처형',`몬스터 체력이 ${cp(.1+.06*s)} 아래면 끝낸다`,'참월',`당첨금 ${cx(1+5*s)}. 몬스터가 약할수록 최대 ${cx(1+12.5*s)}`],
  dance:s=>['왼손 칼',`당첨금 ${cx(1+1.4*s)}`,'난무',`당첨금 ${cx(1+4*s)}`],
  chrono:s=>['되감기','약한 스핀이면 스핀과 베팅을 돌려준다','어제의 별',`이 층에서 가장 컸던 당첨을 ${+s.toFixed(1)}번 더 준다`],
  curse:s=>['저주',`몬스터 체력을 ${cp(.06*s)} 깎는다`,'영혼 계약',`몬스터 체력을 ${cp(.14*s)} 깎는다`],
  star:s=>['박힌 별','WILD 하나를 놓고 간다','유성우',`WILD를 ${Math.round(2+1.5*s)}개 쏟는다`],
  high:s=>['외줄 승부',`네 줄 이하로 맞으면 당첨금 ${cx(1+3*s)}`,'더블 업',`반반 확률로 당첨금 ${cx(1+9*s)}`],
  magic:s=>['바꿔치기','심볼 하나를 가장 비싸지게 바꾼다','대마술',`심볼을 ${Math.round(1+1.2*s)}개 바꿔치기한다`],
  thief:s=>['슬쩍','이 스핀은 횟수를 쓰지 않는다','한탕',`몬스터 남은 체력의 ${cp(.16*s)}를 코인으로 훔친다`]};
const LOOKS = [...HEROES,...JOBS]; // img/heroes.png, img/poses.png 순서
const TIERS = ['','빛나는 ','황금 ','수정 ','우주 ','태양 ','오로라 ','심연 ','태초 ','성운 ','천둥 ','용신 ','차원 ','영겁 ','창세 '];

// 그리드 크기별 지급 계수. 시뮬레이션으로 맞춘 값 (tools/sim.js)
const PAY_SCALE = {3:0.37, 4:0.118, 5:0.052, 6:0.034, 10:0.012}; // 10은 운 대결에서만
const MEGA_SCALE = {3:1, 4:0.3, 5:0.12, 6:0.06};
const COMBO_MULTS = {2:1, 3:2, 4:5, 5:15};
const COMBO_SCALE = {3:1, 4:0.2, 5:0.06, 6:0.03};
const COMBO_NAMES = {2:'페어', 3:'트리플', 4:'쿼드', 5:'퀸테트'};
const FRUITS = ['cherry','lemon','orange','grape'];
// 시즌이 바뀌면 옛 기록은 PIN만 남기고 처음부터. 대신 별조각을 준다
const SEASON = 2, SEASON_GIFT = 20;
const seasonState = s => !s||(s.season||0)>=SEASON ? s : {pin:s.pin??null,meta:{},shards:SEASON_GIFT,season:SEASON,gift:true};
const SAVE_KEY = globalThis.REIN_DEMO ? 'rein_demo_save' : 'rein_save';
const AUTO_FLOOR = 3; // 이 층을 밟아 보면 자동 스핀이 열린다

// ══ 유니온: 깬 층만큼 캐릭터마다 숙련도가 오른다. 판이 끝나도 남는다
const LV_MAX = 100, lvNeed = l=>Math.round(5*l**1.6), lvAt = x=>{ let l=1; while(l<LV_MAX&&x>=lvNeed(l+1)) l++; return l; }; // lvNeed: 그 레벨이 되는 데 필요한 경험치 합
const floorXp = (f,boss)=>1+Math.floor(f/10)+(boss?3:0);
// 옛 기록으로 처음 경험치를 매긴다: 최고 층까지 오른 만큼, 끝낸 판, 잡은 보스
const oldXp = h=>{ let x=(h.n||0)*25+(h.b||0)*3; for(let f=1;f<(h.f||1);f++) x+=floorXp(f); return x; };
const TITLES = [[100,'전설'],[70,'명인'],[50,'달인'],[30,'고수'],[10,'숙련'],[1,'견습']], titleOf = l=>TITLES.find(t=>l>=t[0])[1];
// 모든 캐릭터에게 주는 힘: 레벨 하나마다
const UNION = {rose:['당첨금',.002],luna:['WILD 확률',.003],mint:['층 보상 코인',.005]};
// 그 캐릭터로 할 때만 붙는 숙련 보상
const MASTERY = [[5,'시작 코인 +1,000'],[10,'층을 시작할 때 필살기 1칸'],[20,'당첨금 ×1.05'],[30,'시작할 때 전리품 하나 더'],[50,'층마다 스핀 +1'],[70,'당첨금 ×1.1'],[100,'당첨금 ×1.1, 층이 하나 오를 때마다 당첨금 ×1.03씩 더, 층마다 스핀 +2, 별조각 150개, 금빛 이름']];
// 마지막 층. 여기를 깨면 판이 끝나고 징표를 하나 받는다. 징표는 영원히 남는 각인을 새기는 데 쓴다
const LAST_FLOOR = 150, MARK_ICON = 'crown@14';
const MARKS = [
  {id:'pow', e:'flame',  name:'힘의 각인',   desc:'모든 당첨금 ×100',               max:30},
  {id:'time',e:'glass',  name:'시간의 각인', desc:'층마다 스핀 +3',                 max:3},
  {id:'wild',e:'wild',   name:'행운의 각인', desc:'WILD가 1.5배 자주 나온다. WILD를 갖고 시작한다', max:3},
  {id:'gold',e:'coin',   name:'황금의 각인', desc:'층 보상 코인 ×10, 시작 코인 +100,000', max:3},
];
const MAST_RISE = 1.03, MAST_SHARD = 150; // 숙련도 100: 층마다 곱해지는 배수, 처음 한 번 받는 별조각
const UNION_GIFT = [[10,5],[30,10],[60,20],[100,40],[150,60],[200,100],[300,300]]; // [합친 레벨, 별조각]

// 판이 끝나도 남는 성장. 별조각으로 산다
const META_ITEMS = [
  {id:'m_start', e:'bag', name:'두둑한 주머니', desc:'시작 코인 +500',            max:Infinity, cost:2},
  {id:'m_luck',  e:'clover', name:'타고난 운',     desc:'모든 당첨금 ×1.1',        max:Infinity, cost:3},
  {id:'m_coin',  e:'coin', name:'코인 배수',     desc:'버는 코인 ×1.25 (공격력은 그대로)', max:Infinity, cost:2},
  {id:'m_wild',  e:'wild', name:'WILD 지참',     desc:'WILD를 해금한 채로 시작',   max:1, cost:8},
  {id:'m_perk',  e:'target', name:'첫수 전리품',   desc:'시작할 때 전리품 하나 선택',  max:1, cost:6},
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
    desc:'폭탄 보너스 ×1.12',
    maxLevel:Infinity, basePrice:500, priceScale:2.0,
  },
  {
    id:'up_wild_power', name:'WILD 파워 강화', e:'wild',
    desc:'당첨 줄의 WILD 1개당 배율 +10%',
    maxLevel:Infinity, basePrice:2000, priceScale:2.1,
  },
  {
    id:'up_mega_jackpot', name:'MEGA 잭팟 강화', e:'mega',
    desc:'MEGA 잭팟 보너스 ×1.12',
    maxLevel:Infinity, basePrice:20000, priceScale:2.1,
  },
  {
    id:'up_sym_suppress', name:'하위 심볼 약화', e:'down',
    desc:'체리/레몬/오렌지/포도 출현 확률 -8% (누적)',
    maxLevel:8, basePrice:800, priceScale:2.8,
  },
];

function upgradePrice(upg, currentLevel){
  return Math.round(upg.basePrice * Math.pow(upg.priceScale, currentLevel));
}

// ══ 2차 직업마다 다른 슬롯 규칙. 릴이 멈춘 뒤의 계산만 바꾸므로 심볼 강화, 유물, 카드가 모두 그대로 먹힌다
const RUSH_FREE=.35;
// ── 무기: 캐릭터마다 다섯 개. 강화와 특수 슬롯은 그 캐릭터가 가진 모든 무기가 같이 쓴다
const WDROP={mob:.002,boss:.04,tower:.01,first:20,next:50,runs:2};
const WDUP=60; // 이미 가진 무기가 또 나왔을 때 별조각. 무기에는 등급이 없다. 세기는 비슷하고 하는 일만 다르다
const WV={line:.42,wild:.45,deal:[.6,1,2.2,6],mid:2.7,dice:[.5,4],tail:3.2,nova:[.08,25],jack:[.2,1.5],cut:.4,flip:1,best:5,tome:4,mal:.06};
const WEAPONS=[
  {id:'sakura',h:'rose',name:'벚꽃도',d:()=>`맞은 줄 하나마다 당첨금 +${pc100(WV.line)} (열 줄까지)`,gr:'좋은 판일수록 더 멀리 밀려난다'},
  {id:'twin',h:'rose',name:'쌍월 단검',d:()=>'스핀마다 판 두 개를 굴려 좋은 쪽을 쓴다',gr:'그래프의 무게가 오른쪽으로 기운다'},
  {id:'scythe',h:'rose',name:'사신의 낫',d:()=>`나쁜 쪽 ${pc100(WV.cut)}의 판은 나오지 않는다`,gr:'그래프 왼쪽 끝을 베어 낸다'},
  {id:'odachi',h:'rose',name:'참마도',d:()=>`절반은 판 ${WV.best}개 중 가장 좋은 판, 절반은 두 개 중 나쁜 판`,gr:'가운데가 낮아지고 양쪽으로 넓게 퍼진다'},
  {id:'dragon',h:'rose',name:'용아검',d:()=>`상위 20% 안에 드는 판이면 당첨금 ×${WV.tail}`,gr:'오른쪽 꼬리가 길게 늘어난다'},
  {id:'starrod',h:'luna',name:'별 지팡이',d:()=>`판에 나온 WILD 하나마다 당첨금 +${pc100(WV.wild)} (다섯 개까지)`,gr:'WILD가 나온 판만 오른쪽으로 옮겨 간다'},
  {id:'orb',h:'luna',name:'수정 구슬',d:()=>`판 세 개를 굴려 가운데 판을 쓰고 당첨금 ×${WV.mid}`,gr:'그래프가 좁고 높아진다'},
  {id:'tome',h:'luna',name:'별의 마도서',d:()=>`약한 스핀 다음에는 판 ${WV.tome}개 중 가장 좋은 판이 나온다`,gr:'나쁜 날 다음은 언제나 좋은 날'},
  {id:'moonmir',h:'luna',name:'달 거울',d:()=>'나쁜 쪽 절반의 판이면 좋은 쪽 판으로 뒤집힌다',gr:'왼쪽이 접혀서 오른쪽에 겹친다'},
  {id:'nova',h:'luna',name:'초신성 홀',d:()=>`${Math.round(WV.nova[0]*100)}% 확률로 당첨금 ×${WV.nova[1]}`,gr:'오른쪽 멀리 작은 봉우리가 하나 더 생긴다'},
  {id:'trump',h:'mint',name:'은빛 트럼프',d:()=>`카드 넉 장을 차례로 낸다. 당첨금 ${WV.deal.map(v=>'×'+v).join(', ')} 순서로 되풀이`,gr:'네 스핀마다 그래프가 크게 오른쪽으로 뛴다'},
  {id:'bones',h:'mint',name:'뼈 주사위',d:()=>`스핀마다 당첨금 ×${WV.dice[0]}에서 ×${WV.dice[1]} 사이`,gr:'그래프가 납작하고 넓어진다'},
  {id:'piggy',h:'mint',name:'돼지 저금통',d:()=>'나쁜 쪽 절반의 판이 두 번 나오면, 다음은 판 열 개 중 가장 좋은 판',gr:'나쁜 운을 모아 오른쪽 끝에 쓴다'},
  {id:'mallet',h:'mint',name:'토끼 망치',d:()=>`한 층에서 스핀할 때마다 나쁜 쪽 판이 ${pc100(WV.mal)}씩 사라진다 (60%까지)`,gr:'스핀마다 그래프 왼쪽이 조금씩 부서진다'},
  {id:'roulette',h:'mint',name:'황금 룰렛',d:()=>`${Math.round(WV.jack[0]*100)}% 확률로 판 열 개 중 가장 좋은 판이 나오고 당첨금 ×${WV.jack[1]}`,gr:'오른쪽에 큰 봉우리가 하나 더 솟는다'},
];
const WOF=id=>WEAPONS.find(w=>w.id===id),WUP=[[30,1],[50,1],[80,.9],[120,.8],[180,.7],[260,.6],[380,.5],[550,.4],[800,.3]],WPOW=1.2,WSLOT=[3,6,9],CUBE=40;
const WG=[['레어','#5cb8ff'],['에픽','#b87cff'],['유니크','#ffc83c'],['레전드리','#6cf08c']],WGUP=[.1,.04,.015],WGPITY=[20,50,120];
// 특수 슬롯 옵션: 등급마다의 값. lo는 이 등급부터만 나온다
const WOPT=[
  {k:'win',v:[.1,.2,.35,.6],d:v=>`당첨금 +${pc100(v)}`},{k:'gem',v:[.15,.3,.5,.9],d:v=>`다이아, 머니백, 왕관 당첨금 +${pc100(v)}`},{k:'boss',v:[.2,.4,.7,1.3],d:v=>`보스에게 당첨금 +${pc100(v)}`},
  {k:'scat',v:[.2,.4,.7,1.3],d:v=>`폭탄, MEGA +${pc100(v)}`},{k:'ult',v:[.25,.5,.9,1.6],d:v=>`필살기 스핀 당첨금 +${pc100(v)}`},{k:'crit',v:[.05,.08,.12,.18],d:v=>`${pc100(v)} 확률로 당첨금 ×3`},
  {k:'spin',lo:2,v:[0,0,1,2],d:v=>`층마다 스핀 +${v}`},
  {k:'luck',v:[5,4,3,2],d:v=>`약한 스핀이 ${v}번 이어지면 다음은 판 열 개 중 가장 좋은 판`,gr:1},
  {k:'two',v:[.1,.18,.28,.45],d:v=>`${pc100(v)} 확률로 판 두 개 중 좋은 쪽`,gr:1},{k:'cut',v:[.05,.1,.17,.28],d:v=>`나쁜 쪽 ${pc100(v)}의 판이 나오지 않는다`,gr:1},{k:'tail',v:[1.4,1.8,2.4,3.5],d:v=>`상위 10% 판이면 당첨금 ×${v}`,gr:1}];
const pc100=v=>Math.round(v*100)+'%',WOP=k=>WOPT.find(o=>o.k===k);
// ── 증강: 정해진 층을 깨면 셋 중 하나를 골라 이번 판의 규칙을 바꾼다. g가 같으면 함께 나오지 않는다
const AUG_FLOORS=[30,60,100];
const AV={fruit:20,fup:120,noble:1.8,boomS:2.8,boomL:.6,mega:3.8,small:9,wide:1.3,single:13,heart:1.6,pillar:1.3,mono:1.8,even:1.1,hoard:[5,12],glass:2.8,slow:.1,rush:[6,.6],third:[6,.6],coin:[7,.1],ult:[4,.8],over:1.7,coll:.035,comet:4,calm:3};
const AUGS=[
  {id:'fruit',g:'sym',e:'fruits',name:'과일 왕국',d:()=>`일반 심볼은 과일만 나온다. 과일 당첨금 ×${AV.fruit}이고 모든 과일이 내 최고 심볼 레벨이 된다. 과일 줄이 ${AV.fup}개 맞을 때마다 모든 과일이 공짜로 1레벨씩 오른다`},
  {id:'noble',g:'sym',e:'crown',name:'귀족 연회',d:()=>`다이아, 머니백, 왕관이 한 줄에 섞여 있어도 맞은 것으로 친다. 셋 다 바로 열린다. 줄 값은 그 줄에서 가장 싼 심볼로 세고, 줄 당첨금 ×${AV.noble}`},
  {id:'boom',g:'scat',e:'bomb',name:'폭탄광',d:()=>`폭탄이 3배 자주 나오고 보너스 ×${AV.boomS}. 바로 열린다. 대신 줄 당첨금 ×${AV.boomL}`},
  {id:'mega',g:'scat',e:'mega',name:'잭팟 사냥꾼',d:()=>`MEGA가 ${AV.mega}배 자주 나온다. 바로 열린다. 대신 폭탄은 나오지 않는다`},
  {id:'small',g:'size',e:'grid4',name:'좁은 방',d:()=>`판이 3×3으로 줄고 더 못 키운다. 대신 모든 당첨금 ×${AV.small}, 층마다 스핀 +3`},
  {id:'wide',g:'size',e:'grid5',name:'넓은 방',d:()=>`판이 6×6이 된다. 모든 당첨금 ×${AV.wide}`},
  {id:'single',g:'size',e:'x2',name:'외길',d:()=>`가운데 가로줄 하나만 당첨된다. 대신 그 줄에는 레벨이 제일 높은 심볼이 절반 넘게 나오고 당첨금 ×${AV.single}`},
  {id:'heart',e:'wild',name:'심장',d:()=>`판 한가운데가 언제나 WILD다. 당첨금 ×${AV.heart}. 대신 다른 칸의 WILD는 3분의 1로 준다`},
  {id:'pillar',e:'diag',name:'기둥',d:()=>`스핀마다 세로줄 하나가 통째로 같은 심볼이 된다. 대신 당첨금 ×${AV.pillar}`},
  {id:'mono',g:'lv',e:'target',name:'한 우물',d:()=>`레벨이 제일 높은 심볼이 3배 자주 나오고 당첨금 ×${AV.mono}. 나머지 심볼은 ×0.3`},
  {id:'even',g:'lv',e:'chart',name:'골고루',d:()=>`최고 레벨 심볼과 5레벨 안쪽인 일반 심볼 하나마다 당첨금 ×${AV.even}`},
  {id:'hoard',e:'bag',name:'금고지기',d:()=>`가진 코인이 몬스터 체력보다 많으면 당첨금 ×${AV.hoard[0]}, 10배보다 많으면 ×${AV.hoard[1]}`},
  {id:'glass',g:'pace',e:'glass',name:'유리 대포',d:()=>`당첨금 ×${AV.glass}. 대신 층마다 스핀 5번이 줄어든다`},
  {id:'slow',g:'pace',e:'flame',name:'느린 불',d:()=>`한 층에서 돌릴수록 당첨금이 스핀마다 +${Math.round(AV.slow*100)}%. 스핀도 3번 늘어난다. 대신 첫 스핀은 절반`},
  {id:'rush',g:'pace',e:'ticket',name:'속전속결',d:()=>`층마다 처음 4스핀은 당첨금 ×${AV.rush[0]}, 그다음부터 ×${AV.rush[1]}`},
  {id:'third',e:'battery',name:'세 번째 종',d:()=>`세 번째 스핀마다 당첨금 ×${AV.third[0]}, 나머지는 ×${AV.third[1]}`},
  {id:'coin',e:'coin',name:'동전 던지기',d:()=>`스핀마다 동전을 던진다. 앞면이면 당첨금 ×${AV.coin[0]}, 뒷면이면 ×${AV.coin[1]}`},
  {id:'ult',e:'double',name:'필살기 중독',d:()=>`필살기 게이지가 두 배로 찬다. 필살기 스핀은 당첨금 ×${AV.ult[0]}, 나머지는 ×${AV.ult[1]}`},
  {id:'over',e:'skull',name:'과잉 살상',d:()=>`몬스터를 잡고 넘친 피해가 다음 몬스터에게 그대로 들어간다. 체력의 90%까지. 당첨금 ×${AV.over}`},
  {id:'coll',e:'magnet',name:'수집가',d:()=>`서로 다른 전리품과 특수 능력 하나마다 당첨금 +${Math.round(AV.coll*100)}%`},
];
AUGS.push( // 공격력 그래프의 모양을 바꾸는 것들. 판을 여러 개 굴려 보고 그중에서 고른다
  {id:'prune',g:'dist',e:'down',name:'가지치기',d:()=>'나쁜 쪽 절반의 판은 나오지 않는다. 공격력 그래프의 왼쪽 절반이 잘려 나간다'},
  {id:'triple',g:'dist',e:'mirror',name:'세쌍둥이',d:()=>'스핀마다 판 세 개를 굴려서 가장 좋은 판을 쓴다. 그래프가 통째로 오른쪽으로 간다'},
  {id:'peaks',g:'dist',e:'chart',name:'두 봉우리',d:()=>'절반은 판 여덟 개 중 가장 좋은 판, 절반은 두 개 중 나쁜 판. 그래프 가운데가 사라지고 양 끝으로 몰린다'},
  {id:'comet',g:'dist',e:'star',name:'혜성 꼬리',d:()=>`상위 20% 안에 드는 판이면 당첨금 ×${AV.comet}. 그래프의 오른쪽 꼬리가 길어진다`},
  {id:'calm',g:'dist',e:'shield',name:'평정심',d:()=>`판 다섯 개를 굴려 딱 가운데 판을 쓰고 당첨금 ×${AV.calm}. 그래프가 좁고 높아져서 늘 비슷하게 나온다`});
const AUGOF=id=>AUGS.find(a=>a.id===id);
const NOBLE=['diamond','money','crown'];
const MX=(()=>{
  // 지금 판(grid)의 줄 당첨만 따로 센다. 심볼 레벨, 배수 강화, WILD 강화가 모두 들어간다
  const count=(g,grid)=>{ const was=g.grid,n=g.gridSize,top=g._topSym(),wp=(g.upgradeLevels.up_wild_power||0)*.1+g.relic('r_wild')*.3,W=[]; let sum=0; g.grid=grid;
    for(const l of g._lines(n)){ if(g.rule==='nodiag'&&l.isDiag) continue; const b=g._run(l,top); if(!b||b.cells.length<3) continue; const w=b.cells.filter(([r,c])=>grid[r][c]==='wild').length,pay=g.linePay(b.target,b.cells.length)*(1+wp*w); sum+=pay; W.push({sym:b.target,cells:b.cells,pay}); } g.grid=was; return {sum,W}; };
  // 늘어난 줄 당첨은 폭탄과 MEGA에는 곱하지 않는다
  const only=(g,o,m)=>{ const L=o.wins.reduce((a,w)=>a+w.pay,0),X=o.scatters.reduce((a,x)=>a+x.pay,0)+(o.mega>=3?o.mega*g.bet*g.megaMul:0); return L?big(1+(m-1)*L/(L+X)):1; };
  const copy=x=>x.map(r=>[...r]),big=v=>Math.round(v*100)/100;
  return {
    star:{name:'연쇄',
      spin(g){ let cur=copy(g.grid); const S=[],n=g.gridSize; for(let i=0;i<7;i++){ const {sum,W}=count(g,cur); if(!sum) break; const hit=new Set(W.flatMap(w=>w.cells.map(([r,c])=>r*n+c))),fresh=g._rollGrid(n),next=copy(cur),fall=[]; for(let c=0;c<n;c++){ const keep=[]; for(let r=n-1;r>=0;r--) if(!hit.has(r*n+c)) keep.push([cur[r][c],r]); for(let r=n-1,k=0;r>=0;r--,k++){ next[r][c]=k<keep.length?keep[k][0]:fresh[r][c]; const d=k<keep.length?r-keep[k][1]:n-keep.length; if(d) fall.push([r,c,d]); } } S.push({hit:[...hit].map(v=>[v/n|0,v%n]),sum,next,fall}); cur=next; } g.mx.steps=S; },
      boost(g,b,o){ const S=g.mx.steps||[]; if(S.length>1) b('blast',`연쇄 ${S.length}단`,only(g,o,S.reduce((a,s,i)=>a+s.sum*(1+.25*i),0)/S[0].sum)); }},
    high:{name:'올인',
      recount(g){ const B=g.mx.boards; if(B?.length) B[0].s=count(g,B[0].x).sum; },
      spin(g){ const n=g.gridSize; let k=2; g.cost=1; if(!g.wasFree){ k=Math.max(0,Math.min(2,g.spinsLeft,Math.floor(g.balance/g.bet))); g.cost=k+1; g.floorSpins+=k; g.balance-=g.bet*k; g.rs.bet+=g.bet*k; } if(g.hero&&!g.skillNow) g.charge=Math.min(g.heroInfo.need,g.charge+k); const B=[copy(g.grid),...Array.from({length:Math.max(0,k)+(k>1?(g.fxOf('boards')||3)-3:0)},()=>g._rollGrid(n))].map(x=>({x,s:count(g,x).sum})).sort((a,b)=>b.s-a.s); g.grid=B[0].x; g.mx.boards=B; },
      boost(g,b,o){ const B=g.mx.boards||[]; if(!B.length||!B[0].s) return; const w=B.filter(x=>x.s).length; if(w>1) b('coin',`올인 판 ${w}개`,only(g,o,B.reduce((a,x)=>a+x.s,0)/B[0].s)); if(w>2&&w===B.length) b('coin','올인 전부 당첨!',1.5); }},
    chrono:{name:'잔상',
      spin(g){ const k=g.js.line,n=g.gridSize; if(!k||k.cells.some(([r,c])=>r>=n||c>=n)){ g.js.line=null; return; } k.cells.forEach(([r,c],i)=>{ if(g.grid[r][c]!=='wild') g.grid[r][c]=k.w?.includes(i)?'wild':k.sym; }); g.held=k.cells.map(([r,c])=>[r,c,1]); g.mx.fresh=k; g.js.line=null; },
      boost(){},
      post(g,res){ const o=g.mx.fresh; g.mx.fresh=null; let b=null; for(const w of res.wins){ if(w.two) continue; if(o&&w.cells.length<=o.cells.length&&w.cells.filter(([r,c])=>o.cells.some(([a,d])=>a===r&&d===c)).length>=2) continue; if(!b||w.pay>b.pay) b=w; } if(b) g.js.line={cells:b.cells,sym:b.sym,w:b.cells.flatMap(([r,c],i)=>g.grid[r][c]==='wild'?[i]:[])}; }},
    curse:{name:'전염',
      spin(g){ const f=g.js.inf; if(f&&SYM[f.sym]) g.grid=g.grid.map(r=>r.map(s=>s!=='wild'&&!SYM[s].special&&Math.random()<Math.min(.18,.018*f.lv)?f.sym:s)); g.mx.was=null; },
      pre(g){ const {W}=count(g,g.grid),n=g.gridSize; if(!W.length) return; const was=copy(g.grid),x=copy(g.grid),ch=[]; W.sort((a,b)=>b.pay-a.pay); for(const w of W.slice(0,3)){ const N=[]; for(const [r,c] of w.cells) for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){ const R=r+a,C=c+b; if(R<0||C<0||R>=n||C>=n) continue; const s=x[R][C]; if(s!==w.sym&&s!=='wild'&&s!=='bell'&&s!=='star'&&!SYM[s].special&&!W.some(q=>q.cells.some(([p,d])=>p===R&&d===C))) N.push([R,C]); } if(N.length){ const [R,C]=N[Math.floor(Math.random()*N.length)]; x[R][C]=w.sym; ch.push([R,C]); } } g.mx.was=was; g.mx.ch=ch; g.grid=x;
        const f=g.js.inf,t=W[0].sym; g.js.inf=!f?{sym:t,lv:1}:{sym:g.symValue(t)>g.symValue(f.sym)?t:f.sym,lv:Math.min(10,f.lv+1)}; },
      boost(){}},
    dance:{name:'거울',
      spin(g){ const n=g.gridSize; g.grid=g.grid.map(r=>r.map((s,c)=>c<n/2?s:r[n-1-c])); },boost(){}},
    // 폭주: 검기가 다섯 번 넘게 쌓이면 가끔 스핀을 쓰지 않는다
    sword:{name:'폭주',spin(){},boost(){},post(g,res){ if(!res.weak&&(g.js.edge||0)>5&&!g.wasFree&&Math.random()<RUSH_FREE){ g.floorSpins--; res.saved.push(['','폭주']); } }},
  };
})();
class SlotGame{
  constructor(){
    this.balance=1000; this.autoMax=true;
    this.bet=10;
    this.gridSize=3;
    this.unlockedGridSizes=new Set([3]);
    this.unlockedSymIds=new Set(['cherry','lemon','orange','grape']);
    this.ownedConsumables={};
    this.activeEffects=new Set();
    this.upgradeLevels={};
    this.bingoPurchased=true;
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
    this.shards=0; this.cnt={}; this.rx={}; this.eq=[]; this.cards={}; this.deck=[]; this.cc=null; this.marks=0; this.mk={}; this.tw=null; this.wp={}; this.wm=0; this.lr=null; this.cp={}; this.td=null; this.au=[]; this.fk=0; this.auR=0; this.auC=null; this.qn=0; this.gn=0; this.gp=0; this.gr=0; this.gm=0; this.phx=0; this.chg=null; this.cg=null;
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
    this.duelW=0; this.duelL=0; this.duelD=0; this.duelBy={}; // 종류별 [승, 패, 무]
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
  get broke(){ return !this.tower&&!this.free&&this.balance<1; }
  // 비상금: 판마다 한 번, 스핀이 남았는데 코인이 바닥나면 최대 베팅 다섯 번 값을 준다
  rescue(){ if(this.aid||!this.broke||this.spinsLeft<=0||this.floorWin>=this.target) return 0; const n=floorBet(this.floor)*50; this.aid=true; this.balance+=n; this.fitBet(); return n; }

  // 캐릭터는 판을 시작하기 전에만 바꾼다 (예전 저장처럼 아직 없으면 언제든 고른다)
  setHero(id){
    if(!HEROES.some(h=>h.id===id)||(this.hero&&this.runSpins>0)) return false;
    if(this.hero!==id){ this.hero=id; if(this.floor<=1) this._line(null); }
    this.charge=0; this.skillOn=false; this.js={};
    if(this.runSpins===0) this._startBonus();
    else if(id==='luna'){ this.unlockedSymIds.add('wild'); this._rebuildPool(); }
    return true;
  }
  get heroInfo(){ const h0=HEROES.find(h=>h.id===this.hero),j0=JOB(this.job),dr=this.eq.includes('dragon')&&!this.flat,nd=v=>dr?Math.ceil(v*2/3):v,h=h0&&{...h0,need:nd(h0.need)},j=j0&&{...j0,need:nd(j0.need)}; return h?j?{...h,look:this.look,job:j.name,color:(JOB(this.look)||j).color,skill:j.skill,sdesc:j.id==='chrono'?`이 층에서 가장 컸던 당첨을 다음 스핀에 ${this.echoN}번 더 받는다${this.fxOf('yest')?this.echoN<4+this.fxOf('yest')?'. 쓸수록 한 번씩 늘어난다':'. 끝까지 쌓였다':''}`:j.sdesc,need:j.need,j}:{...h,look:h.id}:null; }
  // 어제의 별을 몇 번 더 받나. 영원의 마녀는 이번 판에 쓴 만큼 늘어난다
  get echoN(){ return (this.fxOf('best')||4)+Math.min(this.fxOf('yest')||0,this.js.yest||0); }
  // 캐릭터별 기록: f 최고 층, n 끝낸 판, e 한 판 최고 점수, s 시간(초), b 보스, j 직업별 최고 층
  log(){
    if(!this.hero) return; const h=this.hs[this.hero]||(this.hs={...this.hs,[this.hero]:{f:1,n:0,e:0,s:0,b:0,x:0,j:{}}})[this.hero];
    h.f=Math.max(h.f,this.floor); h.e=Math.max(h.e,this.runEarn); for(const q of [this.job,this.job3,this.job4]) if(q) h.j[q]=Math.max(h.j[q]||0,this.floor); return h;
  }
  lvOf(id){ return lvAt(+this.hs[id]?.x||0); }
  get unionLv(){ return HEROES.reduce((a,h)=>a+(this.hs[h.id]?this.lvOf(h.id):0),0); }
  unionPow(id){ return this.flat||!this.hs[id]?1:1+UNION[id][1]*this.lvOf(id); }
  mast(l){ return !this.flat&&!!this.hero&&!!this.hs[this.hero]&&this.lvOf(this.hero)>=l; }
  mkOf(k){ return this.flat?0:this.mk?.[k]||0; }
  get markWin(){ return 100**this.mkOf('pow'); }
  get markLeft(){ return this.marks-MARKS.reduce((a,m)=>a+(this.mk[m.id]||0),0); }
  buyMark(id){ const m=MARKS.find(x=>x.id===id); if(!m||this.markLeft<1||(this.mk[id]||0)>=m.max) return false; this.mk={...this.mk,[id]:(this.mk[id]||0)+1}; return true; }
  get questWin(){ return this.flat?1:1+.01*(this.qn||0); }
  get mastWin(){ return this.questWin*this.markWin*this.unionPow('rose')*(this.mast(20)?1.05:1)*(this.mast(70)?1.1:1)*(this.mast(100)?1.1*MAST_RISE**this.lvl0:1); }
  // 층을 깨면 경험치. 레벨이 오르면 {lv, get, gift}를 돌려준다
  gainXp(boss){
    const h=this.log(); if(!h) return null; const was=this.lvOf(this.hero); h.x=(+h.x||0)+floorXp(this.floor,boss); const lv=this.lvOf(this.hero);
    let gift=0; while(UNION_GIFT[this.un]&&this.unionLv>=UNION_GIFT[this.un][0]) gift+=UNION_GIFT[this.un++][1]; gift+=MAST_SHARD*this.mast100(); this.shards+=gift;
    return lv>was?{lv,get:MASTERY.filter(m=>m[0]>was&&m[0]<=lv).map(m=>m[1]),gift}:gift?{lv,get:[],gift}:null;
  }
  // 각성: 층이 오를 때마다 곱으로 세진다. 대결에서는 층이 없어 정해진 층수만큼만 센다 (fight에서 dfl)
  get lvl0(){ return (this.dfl||this.floor)-1; }
  get riseNow(){ return (this.fxOf('rise')||1)**this.lvl0; }
  // 숙련도 100이 된 캐릭터마다 별조각을 한 번만 준다
  mast100(){ let n=0; for(const h of HEROES){ const x=this.hs[h.id]; if(x&&!x.m1&&this.lvOf(h.id)>=100){ x.m1=1; n++; } } return n; }
  // 열어 둔 직업은 새 판을 시작하기 전에 바꿀 수 있다
_line(id){ const l=LINE(id); this.job=l[0]||null; this.job3=l[1]||null; this.job4=l[2]||null; }
  fxOf(k){ return JOB(this.job4)?.fx[k]??JOB(this.job3)?.fx[k]; }
  // 30층을 깬 뒤의 전직
  _owed(){ const t=this.nextJobs[0]?.tier; if(this.hero&&t&&this.floor>+Object.keys(JOB_FLOORS).find(f=>JOB_FLOORS[f]===t)) this.jobPick=t; }
  // 지금 직업에서 갈 수 있는 다음 직업들
  get nextJobs(){ return this.job4?[]:this.job3?KIN(this.job3):this.job?KIN(this.job):JOBS.filter(j=>j.tier===2&&j.hero===this.hero); }
  takeJob(id){ const j=JOB(id); if(!this.jobPick||!this.nextJobs.includes(j)||j.tier!==this.jobPick) return false; if(!this.jobs.includes(id)) this.jobs=[...this.jobs,id]; this._line(id); this.jobPick=false; this.charge=this.heroInfo.need; this.skillOn=false; this.freeLeft=0; this.js={}; this._owed(); return true; }
  // 화면에 띄울 지금 특성 상태
  get jobNote(){ const s=this.js; return (({sword:s.edge?`검기 ${s.edge}`:'',oni:s.blood?`피 냄새 ${s.blood}`:'',dance:s.wild?`난무 ${s.wild}`:'',curse:(s.deep?`저주 ${s.deep}`:'')+(s.pact?` 계약 ×${s.pact}`:''),star:s.held?.length?`박힌 별 ${s.held.length}`:'',magic:s.sure?'빈 모자':'',thief:s.carry?`훔친 스핀 ${s.carry}`:''}[this.job]||'') + (s.ghosts?` 망령 ${s.ghosts}`:'')+(s.ice?' 빙결':'')).trim(); }
  get look(){ return this.job4||this.job3||this.job||this.hero; }
  get jobTitle(){ const j=JOB(this.look); return j?j.name:''; }
  // 스핀 뒤에 룰렛이 도는지 뽑는다. 결과는 바로 적용된다
  rollHex(){
    if(this.dv<2||this.floor<HEX_FLOOR||this.floorState!=='play'||Math.random()>=HEX_RATE*(this.fxOf('bless')?2:1)*(this.rv('mark')||1)) return null;
    const W=this.fxOf('bless')?WHEELS[1]:(()=>{ let r=Math.random()*WHEELS.reduce((a,x)=>a+x.w,0); return WHEELS.find(x=>(r-=x.w)<0)||WHEELS[0]; })();
    const slots=(this.tally('hex'),this.tally('w_'+W.id),W.s()).map(x=>typeof x==='string'?HEX.find(h=>h.id===x):x),at=Math.floor(Math.random()*slots.length),h=slots[at],out=how=>({h,how,wheel:W,slots,at}); let how=''; if(h.bad) this.tally('bad'); if(h.id==='god'||h.id==='x10') this.tally(h.id);
    if(h.bad&&this.fxOf('block')) return out('block');
    if(h.bad&&this.rv('ring')) this.hex=[...this.hex.filter(x=>x.id!=='ring'),{id:'ring',left:3}];
    if(h.bad&&this.rv('book')){ this.charge=this.heroInfo?.need||0; return out('book'); }
    if(h.bad&&this.fxOf('love')){ this.hex=[...this.hex.filter(x=>x.id!=='rage'),{id:'rage',left:3,m:this.fxOf('love')}]; return out('love'); }
    if(h.left) this.hex=[...this.hex.filter(x=>x.id!==h.id),h.m?{id:h.id,left:h.left,m:h.m}:{id:h.id,left:h.left}];
    if(h.gold){ const g=this.bet*h.gold; this.balance+=g; this.runMax=Math.max(this.runMax,this.balance); this.maxCoins=Math.max(this.maxCoins,this.balance); }
    if(h.id==='bolt') this.floorWin=Math.min(this.target-1,this.floorWin+Math.round(this.target*.25));
    if(h.id==='time') this.js.extra=(this.js.extra||0)+2;
    if(h.id==='clock') this.js.extra=(this.js.extra||0)-Math.min(2,this.spinsLeft-1);
    if(h.id==='heal') this.floorWin=Math.max(0,this.floorWin-Math.round(this.target*.2));
    if(h.id==='rob') this.balance=Math.max(1,Math.round(this.balance*.85));
    if(h.id==='full') this.charge=this.heroInfo?.need||0;
    return out(how);
  }
  hexOn(id){ return this.hex.find(x=>x.id===id&&x.left>0); }
  get hexNote(){ return this.hex.map(x=>({weak:'무력',seal:'봉인',rage:x.m?'저주 사랑':'신남',ring:'반지',devil:'악마 ×4',god:'천국 ×5',abyss:'바닥 ×¼'}[x.id]||'다음 ×'+(x.m||1))+(x.left>1||!/^x/.test(x.id)?' '+x.left:'')).join(' '); }
  get ring(){ return RING*(this.activePerks.includes('ring')?2:1)*1.25**this.relic('r_metal'); }
  get rule(){ return this.job==='thief'?null:this.boss?.id; }
  get skillReady(){ return !!this.hero&&!this.skillOn&&this.charge>=this.heroInfo.need; }
  // 이 층에서 아직 당첨이 없으면 어제의 별은 받을 것이 없다. 게이지를 날리지 않게 막는다
  get noBest(){ return this.job==='chrono'&&!this.flat&&!this.js.best; }
  useSkill(){
    if(this.spinning||!this.skillReady||this.noBest) return false;
    this.tally('ult'); this.js.ult=1; this.charge=0; this.js.coil=0; if(this.rv('heart')) this.js.heart=2; this.rung=Math.random()<this.rv('echo'); if(this.rung) this.charge=this.heroInfo.need;
    // 저주 한도(70%)에 걸려 못 깎은 몫은 다음 스핀 당첨금으로 돌아온다. 그래야 늦게 써도 버려지지 않는다
    if(this.job==='curse'){ const want=Math.min(this.target-this.floorWin,this.hpw*Math.min(.45,.15+.03*(this.js.deep||0))),h=this._hurt('eye','영혼 계약',want),lack=(want-(h?.add||0))/this.hpw; if(lack>.004) this.js.pact=Math.round((1+PACT*lack)*100)/100; }
    else if(this.job==='thief'){ const d=Math.round(Math.min(this.target-this.floorWin,this.hpw)*(this.fxOf('heist')||.4)); this._hurt('bag','한탕',d); if(this.tower) return true; this.balance+=d; this.rs.win+=d; this.runEarn+=d; this.totalEarn+=d; this.bestRun=Math.max(this.bestRun,this.runEarn); this.runMax=Math.max(this.runMax,this.balance); this.maxCoins=Math.max(this.maxCoins,this.balance); }
    else if(this.job==='dance') this.js.wild=3;
    else if(this.hero==='mint'&&!this.job){ this.freeLeft=2; if(this.tower) this.js.tk=2; } else this.skillOn=true;
    return true;
  }

  // 코인과 상관없이 몬스터 체력만 깎는다
  // 저주로 깎는 건 다 합쳐 한 층에 70%까지. 나머지는 스핀으로 잡아야 한다
  // 체력을 몇 %씩 깎는 효과가 기준으로 삼는 체력. 탑은 스핀이 무제한이라 그대로 두면 끝없이 뚫리니, 내 힘으로 한 층치 스핀만큼 때린 피해를 넘지 못한다
  get hpw(){ return this.tower&&!this._smp?Math.min(this.target,(this._pw||this.power()).avg*SPINS):this.target; }
  _hurt(e,name,d){ if(this.job==='curse') d=Math.min(d,this.hpw*.7-(this.js.bled||0)); d=Math.min(Math.round(d),this.target-this.floorWin); if(d<=0) return null; if(this.job==='curse') this.js.bled=(this.js.bled||0)+d; this.floorWin+=d; if(!this.flat){ this._stat(e,name,d/this.target); const t=this._mine(); if(t) t[1]+=d/this.target; } return {e,name,add:d}; }
  relic(id){ return this.relics[id]||0; }
  // 대결 결과: w는 1 승, -1 패, 0 무
  duelEnd(mode,w){ if(w>0) this.duelW++; else if(w<0) this.duelL++; else this.duelD++; const a=[...(this.duelBy[mode]||[0,0,0])]; a[w>0?0:w<0?1:2]++; this.duelBy={...this.duelBy,[mode]:a}; }
  tally(k,n=1){ this.cnt={...this.cnt,[k]:(this.cnt[k]||0)+n}; } // 도전과제에 쓰는 횟수
  cardLv(id){ const n=this.cards[id]||0; return CARD_NEED.filter(x=>n>=x).length; }
  // 모은 카드의 힘. 카드 레벨마다 +1%, 끝까지 키운 카드마다 +5%를 더한 다음 완성 보너스를 곱한다
  get cardSets(){
    const top=CARD_NEED.length,ct=CHAR_LV.length+1,lv=id=>this.cardLv(id),B=BOSSES.map(b=>'b_'+b.id),S=[],add=(k,n,ids,ok,m,t)=>S.push({k,n,h:ids.filter(ok).length,all:ids.length,m,t});
    MONSTERS.forEach((z,i)=>add('z'+i,ZONES[i][0]+' 두 마리',z.map(m=>m[0]),id=>lv(id)>=top,1.1,`둘 다 Lv ${top}`)); add('boss','보스 여섯',B,id=>lv(id)>=top,1.3,`모두 Lv ${top}`);
    add('have','몬스터 도감 완성',CARDS.map(c=>c.id),id=>lv(id)>0,1.2,'모두 Lv 1 이상'); add('max','몬스터 도감 정복',CARDS.map(c=>c.id),id=>lv(id)>=top,2,`모두 Lv ${top}`);
    for(const h of HEROES){ const l=[h.id,...JOBS.filter(j=>j.hero===h.id).map(j=>j.id)]; add('h_'+h.id,h.name+' 가족 모으기',l,id=>this.ccLv(id)>0,1.2,'카드 모두 갖기'); add('m_'+h.id,h.name+' 가족 완성',l,id=>this.ccLv(id)>=ct,1.5,`모두 Lv ${ct}`); }
    return S;
  }
  get cardMax(){ return CARDS.filter(c=>this.cardLv(c.id)>=CARD_NEED.length).length+LOOKS.filter(l=>this.ccLv(l.id)>CHAR_LV.length).length; }
  get cardPow(){ const c=this._cpc; if(c&&c[0]===this.cards&&c[1]===this.cp&&c[2]===this.floor&&c[3]===this.jobs&&c[4]===this.hs) return c[5]; const v=(1+.01*CARDS.reduce((a,x)=>a+this.cardLv(x.id),0)+.05*this.cardMax)*this.cardSets.reduce((a,x)=>x.h>=x.all?a*x.m:a,1); this._cpc=[this.cards,this.cp,this.floor,this.jobs,this.hs,v]; return v; }
  // 장착한 카드 가운데 이 갈래의 값. 없으면 0
  cv(k){ for(const id of this.deck){ const c=CARDOF(id); if(c?.k===k){ const l=this.cardLv(id); return l?c.a+c.b*(l-1):0; } } return 0; }
  get canDeck(){ return this.runSpins<1||this.floorSpins<1; } // 층을 시작하기 전에만 바꾼다
  setCard(id){ if(!this.canDeck||!this.cardLv(id)) return false; if(this.deck.includes(id)) this.deck=this.deck.filter(x=>x!==id); else if(this.deck.length<CARD_SLOTS) this.deck=[...this.deck,id]; else return false; return true; }
  // 무한의 탑에서 떨어지는 것. 스핀 한 번에 한 번만 굴린다
  towerDrop(id,boss){
    let out=null;
    if(CARDOF(id)&&(this.cards[id]||0)<CARD_NEED.at(-1)&&Math.random()<(boss?.1:.02)){ const was=this.cardLv(id),n=(this.cards[id]||0)+1; this.cards={...this.cards,[id]:n}; this.tally('twc'); const lv=this.cardLv(id); out={id,n,lv,up:lv>was}; }
    if(Math.random()<(boss?.04:.01)){ const x=CONSUMABLE_ITEMS[Math.floor(Math.random()*CONSUMABLE_ITEMS.length)]; this.ownedConsumables={...this.ownedConsumables,[x.id]:(this.ownedConsumables[x.id]||0)+1}; out={...out,item:x.id}; }
    if(boss&&this.hero&&Math.random()<WDROP.tower){ out={...out,wpn:this.gainWeapon()}; }
    if(boss&&Math.random()<.02){ const l=LOOKS.filter(x=>this.ccLv(x.id)<=CHAR_LV.length),w=x=>[50,,35,12,3][x.tier||0]; if(l.length){ let r=Math.random()*l.reduce((a,x)=>a+w(x),0),x=l[0]; for(const y of l){ x=y; if((r-=w(y))<=0) break; } const isNew=!this.ccLv(x.id); this.cp={...this.cp,[x.id]:(this.cp[x.id]||0)+1}; out={...out,look:x.id,isNew,clv:this.ccLv(x.id)}; } }
    return out;
  }
  dropCard(id,boss){ if(!CARDOF(id)||(!boss&&Math.random()>=CARD_RATE)) return null; const was=this.cardLv(id),n=(this.cards[id]||0)+1; if(was>=CARD_NEED.length) return null; this.cards={...this.cards,[id]:n}; const lv=this.cardLv(id); return {id,n,lv,up:lv>was}; }
  _cardBoost(boost,{hitN,used,wins,hp,flat,scatters,mega,bingo}){
    if(this.flat) return; for(const id of this.deck){ const c=CARDOF(id),v=c&&this.cv(c.k); if(!v) continue; const w=wins.filter(x=>!x.two),wild=flat.filter(x=>x==='wild').length,has=s=>w.some(x=>x.sym===s),k=c.k;
      const m=k==='crit'?(Math.random()<v?2.5:0):k==='crit5'?(Math.random()<v?5:0):({all:1,first1:used<=1,low:hp<.3,fruit:w.filter(x=>FRUITS.includes(x.sym)).length>=3,many:hitN>=8,after:this.loseStreak>0,wild1:wild>0,run:this.winStreak>=3,lemon:has('lemon'),end:this.spinsLeft<(this.tower?5:4),boom:scatters.some(s=>s.sym.id==='bomb'||s.sym.id==='gift'),star:has('star'),odd:this.floor%2===1,skill:this.ultNow,first3:used<=3,bolt:flat.includes('double'),dia:has('diamond'),wild3:wild>=3,late:used>=10,combo:bingo||w.some((x,i)=>w.findIndex(y=>y.sym===x.sym)!==i),nofruit:w.some(x=>!FRUITS.includes(x.sym)),diag:w.some(x=>x.isDiag),nowild:!wild,mega:mega>0,boss:!!this.boss})[k]?v:0;
      if(m) boost(id,c.name+' 카드',Math.round(m*100)/100); }
  }
  // ── 무기
  get wd(){ return this.flat?null:this.wp[this.hero]||null; }
  get weapon(){ const w=this.wd; return w?.w||null; }
  so(k){ const w=this.wd; if(!w?.w) return 0; let v=0; for(const x of w.s) if(x?.k===k) if(k==='luck') v=v?Math.min(v,WOP(k).v[x.g]):WOP(k).v[x.g]; else v+=WOP(k).v[x.g]-(k==='tail'&&v?1:0); return v; } // 같은 옵션이 겹치면 더한다
  setWeapon(id){ const h=WOF(id)?.h,w=this.wp[h]; if((h===this.hero&&!this.canDeck)||!w?.own[id]) return false; w.w=w.w===id?null:id; return true; }
  // 이번에 무엇이 나올지. 이미 가진 것은 5분의 1만 나온다
  // 지금 캐릭터 것이 절반, 다른 두 캐릭터 것이 4분의 1씩. 첫 무기는 지금 캐릭터 것
  gainWeapon(hero=Object.keys(this.wp).length&&Math.random()<.5?HEROES.filter(h=>h.id!==this.hero)[Math.floor(Math.random()*2)].id:this.hero){
    const L=WEAPONS.filter(x=>x.h===hero),own=this.wp[hero]?.own||{},wt=x=>own[x.id]?.2:1; let r=Math.random()*L.reduce((a,x)=>a+wt(x),0),x=L[0]; for(const y of L){ x=y; if((r-=wt(y))<=0) break; }
    this.wm=0; const dup=!!own[x.id]; if(dup) this.shards+=WDUP; else{ const w=this.wp[hero]||{own:{},w:null,lv:0,f:0,s:[null,null,null]}; w.own={...w.own,[x.id]:1}; if(!w.w) w.w=x.id; this.wp={...this.wp,[hero]:w}; } return {x,dup,back:dup?WDUP:0};
  }
  // 몬스터를 잡을 때. 하나도 없으면 보스 20마리 안에, 늦어도 두 판을 끝낸 다음 판의 첫 몬스터에서 꼭 나온다. 그다음은 보스 50마리 안
  get runsDone(){ return Object.values(this.hs).reduce((a,h)=>a+(h.n||0),0); }
  weaponDrop(boss){ if(!this.hero) return null; if(boss) this.wm++; const none=!Object.keys(this.wp).length; return (none&&this.runsDone>=WDROP.runs)||Math.random()<(boss?WDROP.boss:WDROP.mob)||(boss&&this.wm>=(none?WDROP.first:WDROP.next))?this.gainWeapon():null; }
  wCost(h=this.hero){ return WUP[this.wp[h]?.lv||0]?.[0]||0; }
  wRate(h=this.hero){ const w=this.wp[h]; return w&&WUP[w.lv]?Math.min(1,WUP[w.lv][1]+.1*w.f):0; }
  _roll(g){ const L=WOPT.filter(o=>(o.lo||0)<=g); return L[Math.floor(Math.random()*L.length)].k; }
  wUp(h=this.hero){ const w=this.wp[h]; if(!w||!WUP[w.lv]||this.shards<this.wCost(h)) return null; const ok=Math.random()<this.wRate(h); this.shards-=this.wCost(h); if(ok){ w.lv++; w.f=0; const i=WSLOT.indexOf(w.lv); if(i>=0) w.s[i]={k:this._roll(0),g:0,n:0}; return {ok,lv:w.lv,slot:i}; } w.f++; return {ok:false,lv:w.lv,slot:-1}; }
  // 큐브: 옵션을 새로 굴린다. 결과를 보고 원래 것과 새것 중에 고른다
  wCube(i,h=this.hero){ const w=this.wp[h],x=w?.s[i]; if(!x||this.shards<CUBE) return null; this.shards-=CUBE; x.n++; let g=x.g; if(g<3&&(Math.random()<WGUP[g]||x.n>=WGPITY[g])){ g++; x.n=0; } w.c={i,k:this._roll(g),g}; return w.c; }
  wKeep(yes,h=this.hero){ const w=this.wp[h],c=w?.c; if(!c) return; if(yes) w.s[c.i]={k:c.k,g:c.g,n:w.s[c.i].n}; delete w.c; }
  // 판의 값어치를 어림한다: 줄 당첨에 폭탄, MEGA까지
  _score(grid){
    const was=this.grid,n=this.gridSize,top=this._topSym(),wp=(this.upgradeLevels.up_wild_power||0)*.1+this.relic('r_wild')*.3; let s=0,b=0,m=0,x2=1,bl=0,st=0; this.grid=grid;
    for(const l of this._lines(n)){ if(this.rule==='nodiag'&&l.isDiag) continue; const q=this._run(l,top); if(!q||q.cells.length<3) continue; let w=0; if(wp) for(const [r,c] of q.cells) if(grid[r][c]==='wild') w++; s+=this.linePay(q.target,q.cells.length)*(1+wp*w)*(q.target==='crown'&&this.activePerks.includes('crown_power')?3:1); }
    this.grid=was; for(const r of grid) for(const id of r){ if(id==='bomb') b+=2; else if(id==='mega') m++; else if(id==='double') x2=2; else if(id==='bell') bl++; else if(id==='star') st++; }
    return (1+this.ring*bl)*(1+this.ring*st)*(s*x2+(this.rule==='noscat'?0:b*this.bet*this.scatMul)+(m>2||(m>1&&this.activePerks.includes('mega_sense'))?m*(m>2?1:.1)*this.bet*this.megaMul:0));
  }
  // 그래프를 바꾸는 힘들: 판을 더 굴려서 어떤 판을 쓸지 고른다
  _bend(){
    this._bt=1; if(this.flat) return; const lk=this.so('luck'),w=this.weapon,n=this.gridSize,st=this.js,two=this.so('two'),cut0=this.so('cut'),tl=this.so('tail'),a=this.au.find(id=>AUGOF(id).g==='dist');
    if(!a&&!two&&!cut0&&!tl&&!lk&&!['twin','scythe','odachi','dragon','orb','tome','moonmir','piggy','mallet','roulette'].includes(w)) return;
    const mk=()=>{ const g=this._rollGrid(n); return {g,s:this._score(g)}; }; let cur={g:this.grid,s:this._score(this.grid)};
    const best=k=>{ for(let i=1;i<k;i++){ const x=mk(); if(x.s>cur.s) cur=x; } },worst=k=>{ for(let i=1;i<k;i++){ const x=mk(); if(x.s<cur.s) cur=x; } },mid=k=>{ const L=[cur]; while(L.length<k) L.push(mk()); cur=L.sort((x,y)=>x.s-y.s)[k>>1]; };
    let R=null; const ref=()=>R||(R=Array.from({length:20},mk).sort((x,y)=>x.s-y.s)),rank=()=>ref().filter(x=>x.s<cur.s).length/20,cut=q=>{ if(q>0&&rank()<q) cur=ref()[Math.min(19,Math.floor(20*(q+Math.random()*(1-q))))]; };
    if(a==='triple') best(3); if(a==='calm') mid(5); if(a==='peaks') Math.random()<.5?best(8):worst(2); if(w==='twin') best(2); if(w==='orb') mid(3); if(w==='odachi') Math.random()<.5?best(WV.best):worst(2);
    if(lk&&this.loseStreak>=lk) best(10); if(w==='tome'&&st.wweak) best(WV.tome); if(w==='roulette'&&Math.random()<WV.jack[0]){ best(10); this._bt*=WV.jack[1]; st.wj=1; }
    if(w==='piggy'){ if((st.pig||0)>=2){ st.pig=0; best(10); } else if(rank()<.5) st.pig=(st.pig||0)+1; }
    if(w==='moonmir'&&rank()<.5&&Math.random()<WV.flip) cur=ref()[19-Math.min(9,Math.floor(rank()*20))];
    if(two&&Math.random()<two) best(2);
    let c=cut0; const add=q=>{ c=1-(1-c)*(1-q); }; if(a==='prune') add(.5); if(w==='scythe') add(WV.cut); if(w==='mallet') add(Math.min(.6,WV.mal*this.floorSpins)); if(c>0) cut(Math.min(.9,c));
    if(a==='comet'||w==='dragon'||tl){ const q=rank(); if(q>=.8){ if(a==='comet') this._bt*=AV.comet; if(w==='dragon') this._bt*=WV.tail; } if(q>=.9&&tl) this._bt*=tl; }
    this.grid=cur.g;
  }
  _wpBoost(boost,{hitN=0,flat=[]}={}){
    const w=this.wd; if(!this.flat&&this._bt&&this._bt!==1) boost('chart','그래프 끝',Math.round(this._bt*100)/100); if(!w?.w) return; let m=WPOW**w.lv*(1+this.so('win')); if(w.w==='sakura') m*=1+WV.line*Math.min(10,hitN); if(w.w==='starrod') m*=1+WV.wild*Math.min(5,flat.filter(x=>x==='wild').length); if(w.w==='trump') m*=WV.deal[(this.runSpins+3)%4]; if(w.w==='orb') m*=WV.mid; if(w.w==='bones') m*=WV.dice[0]+Math.random()*(WV.dice[1]-WV.dice[0]); if(this.boss) m*=1+this.so('boss'); if(this.ultNow) m*=1+this.so('ult');
    if(m!==1) boost('flame',WOF(w.w).name,Math.round(m*100)/100); if(w.w==='nova'&&Math.random()<WV.nova[0]) boost('star','초신성!',WV.nova[1]); if(Math.random()<this.so('crit')) boost('double','급소!',3);
  }
  // 증강. 운 대결에서는 쓰지 않는다
  aug(id){ return !this.flat&&this.au.includes(id); }
  get augDue(){ return AUG_FLOORS.filter(f=>f<this.floor).length>this.au.length; }
  // 고른 세 장은 저장해 둔다. 껐다 켜도 같은 것이 나온다. 과일 왕국과 귀족 연회는 심볼을 다 키우기 전에만
  augChoices(again){ if(!again&&this.auC?.length===3&&this.auC.every(id=>!this.au.includes(id))) return this.auC.map(AUGOF); const was=again?this.auC||[]:[],no=new Set(this.au.map(id=>AUGOF(id).g).filter(Boolean)),l=AUGS.filter(a=>!this.au.includes(a.id)&&!no.has(a.g)&&!was.includes(a.id)&&!(this.floor>31&&(a.id==='fruit'||a.id==='noble'))&&!(this.floor<=60&&a.id==='wide')),o=[]; while(o.length<3&&l.length) o.push(l.splice(Math.floor(Math.random()*l.length),1)[0]); this.auC=o.map(a=>a.id); return o; }
  augReroll(){ if(this.auR||!this.augDue) return false; this.auR=1; this.augChoices(true); return true; }
  takeAug(id){
    if(!this.augDue||this.au.includes(id)||!AUGOF(id)) return false; this.au=[...this.au,id]; this.tally('au_'+id); this.auR=0; this.auC=null; const open=a=>a.forEach(s=>this.unlockedSymIds.add(s));
    if(id==='fruit'){ open(FRUITS); const m=Math.max(0,...Object.values(this.symLv)); this.symLv={...this.symLv,...Object.fromEntries(FRUITS.map(s=>[s,m]))}; }
    if(id==='noble') open(NOBLE); if(id==='boom') open(['bomb']); if(id==='mega') open(['mega']);
    if(id==='small') this.gridSize=3; if(id==='wide') this.gridSize=6; this.js.line=null; this.js.held=[]; this._rebuildPool(); this._resetGrid(); return true;
  }
  get sizeLock(){ return this.aug('small')||this.aug('wide'); }
  get topLv(){ let b=null; for(const s of this._pool) if(!s.special&&(!b||(this.symLv[s.id]||0)>(this.symLv[b]||0)||((this.symLv[s.id]||0)===(this.symLv[b]||0)&&s.val>SYM[b].val))) b=s.id; return b; }
  _augSym(id){ return (NOBLE.includes(id)?1+this.so('gem'):1)*(this.au.length&&!this.flat?(this.aug('fruit')?AV.fruit:1)*(this.aug('mono')?id===this.topLv?AV.mono:.3:1):1); }
  get augLine(){ return (this.aug('noble')?AV.noble:1)*(this.aug('boom')?AV.boomL:1)*(this.aug('single')?AV.single:1); }
  // 이번 스핀에 전체에 곱하는 증강
  _augBoost(boost,{used}){
    if(this.flat||!this.au.length) return; const b=(id,m)=>{ if(m!==1) boost(AUGOF(id).e,AUGOF(id).name,Math.round(m*100)/100); };
    for(const id of this.au) switch(id){
            case 'small': case 'wide': case 'heart': case 'pillar': case 'glass': case 'over': case 'calm': b(id,AV[id]); break;
      case 'even':{ const m=Math.max(0,...Object.values(this.symLv)); b(id,AV.even**this._pool.filter(s=>!s.special&&(this.symLv[s.id]||0)>=m-5).length); break; }
      case 'hoard':{ const c=this._bal??this.balance; b(id,c>this.target*10?AV.hoard[1]:c>this.target?AV.hoard[0]:1); break; }
      case 'slow': b(id,.5+AV.slow*(used-1)); break;
      case 'rush': b(id,AV.rush[used<=4?0:1]); break;
      case 'third': b(id,AV.third[this.runSpins%3?1:0]); break;
      case 'coin': b(id,AV.coin[Math.random()<.5?0:1]); break;
      case 'ult': b(id,AV.ult[this.ultNow?0:1]); break;
      case 'coll': b(id,1+AV.coll*(Object.keys(this.relics).length+this.activePerks.length)); }
  }
  // 캐릭터 카드
  ccLv(id){ const j=JOB(id),h=j?j.hero:id; if(!(j?this.jobs.includes(id):this.hs[id])&&!this.cp[id]) return 0; const f=this.ccFloors(id); return 1+CHAR_LV.filter(x=>f>=x).length; }
  ccFloors(id){ return (+this.hs[JOB(id)?.hero||id]?.t?.[id]?.[3]||0)+CP_FLOORS*(this.cp[id]||0); }
  setCC(id){ if(!this.canDeck||!this.ccLv(id)) return false; this.cc=this.cc===id?null:id; return true; }
  // 이번 스핀에 나타날지 먼저 정한다. WILD와 바꿔치기는 판이 멈추기 전에 끝나야 한다
  _call(oneWild){
    this.as=null; const id=this.cc,lv=!this.flat&&id&&(this.ccLv(id)||this.ccGive); if(!lv) return; const [p,a]=CHAR_RATE(lv),r=Math.random(); if(r>=p+a) return;
    const j=JOB(id),k=j?LINE(id)[0]:id,s=CHAR_S[j?.tier||0],act=r<a; this.as={id,k,s,act,on:false};
    const done=()=>{ this.as.on=true; };
    if(k==='star'||k==='luna'){ for(let i=act?k==='luna'?2:Math.round(2+1.5*s):1;i--;) oneWild(); done(); }
    if(k==='magic'){ const was=this.swaps.length; for(let i=act?Math.round(1+1.2*s):1;i--;) this._swap(); if(this.swaps.length>was) done(); }
  }
  // 당첨금에 거드는 것. 저주와 처형, 스핀 아끼기는 resolve의 뒤쪽에서
  _aid(boost,{wins,hitN,hp,few}){
    const A=this.as,st=this.js; if(!A) return; const {k,s,act}=A,nm=LOOKS.find(l=>l.id===A.id).name+' 지원',b=m=>{ if(m>1){ boost('star',nm,Math.round(m*100)/100); A.on=true; } };
    if(k==='rose') b(1+(act?6:1.8)*s); if(k==='dance') b(1+(act?4:1.4)*s); if(k==='sword'&&!act) b(1+2*s); if(k==='oni'&&act) b(1+5*s*(1+1.5*(1-hp))); if(k==='high') act?Math.random()<.5&&b(1+9*s):hitN>0&&few<=4&&b(1+3*s);
    if(k==='sword'&&act){ const v=Math.round(Math.max(0,...wins.map(w=>w.pay))*8*s); if(v){ A.on=true; return [nm,v]; } } if(k==='chrono'&&act&&st.abest){ A.on=true; return [nm,Math.round(Math.min(this.target,st.abest)*s)]; }
  }
  rxNow(id){ const v=this.rv(id); return v?RXOF(id).d(+v.toFixed(2)):this.rxText(id); }
  // 낀 유물의 지금 힘. 안 꼈거나 대결 중이면 0. 무한의 고리는 다른 유물을 키운다
  rv(id){
    if(this.flat||!this.eq.includes(id)) return 0; const x=RXOF(id),l=this.rx[id]||1,v=x.a+x.b*(l-1); if(id==='loop'||!this.eq.includes('loop')) return v;
    const u=this.rv('loop'); return x.k==='m'?1+(v-1)*u:x.k==='p'?Math.min(.95,v*u):v*u;
  }
  rxText(id,l=this.rx[id]||1){ const x=RXOF(id); return x.d(+(x.a+x.b*(l-1)).toFixed(3)); }
  equip(id){ if(this.runSpins>0||!this.rx[id]) return false; if(this.eq.includes(id)) this.eq=this.eq.filter(x=>x!==id); else if(this.eq.length<RX_SLOTS) this.eq=[...this.eq,id]; else return false; return true; }
  // 뽑기: 열 번에 한 번은 희귀 이상, 60번 안에 전설 이상, 100번 안에 신화가 꼭 나온다
  gachaPrice(n){ return n===1?(this.gn?GACHA_1:0):GACHA_10; }
  gacha(n=1){
    const p=this.gachaPrice(n); if(this.shards<p) return null; this.shards-=p; const got=[];
    for(let i=0;i<n;i++){
      this.gn++; this.gp++; this.gr++; this.gm++; let r=Math.random()*100,g=0; while(g<4&&(r-=GRADES[g][2])>=0) g++;
      if(this.gr>=10&&g<1) g=1; if(this.gp>=PITY&&g<3) g=3; if(this.gm>=MYTH_PITY) g=4; if(g>=4) this.gm=0; if(g>=1) this.gr=0; if(g>=3) this.gp=0;
      const l=RX.filter(x=>x.g===g),x=l[Math.floor(Math.random()*l.length)],old=this.rx[x.id]||0,back=old>=RX_MAX?RX_BACK[g]:0;
      if(back) this.shards+=back; else this.rx={...this.rx,[x.id]:old+1}; got.push({x,isNew:!old,lv:Math.min(RX_MAX,old+1),back});
    }
    return got;
  }
  get boss(){ if(this.tower) return null; if(this.dv>1&&HUMAN[this.floor]) return this.js.ph===2?REIN_:HUMAN[this.floor]; return this.floor%5?null:BOSSES[(this.floor/5-1+this.runNo-1)%BOSSES.length]; }
  get place(){ return this.tower?15+Math.min(3,Math.floor((this.tower.n-1)/50)):this.boss?8:this.zone[2]; }
  get zone(){ return ZONES[this.tower?Math.floor((this.tower.n-1)/10)%MONSTERS.length:Math.floor((this.floor-1)/5)%ZONES.length]; }
  // 층의 몬스터: 딴 코인이 그대로 피해가 된다
  get monster(){ if(this.tower) return twMob(this.tower.n); const b=this.boss; return b?[(b.h?'h_':'b_')+b.id,b.name]:MONSTERS[Math.floor((this.floor-1)/5)%MONSTERS.length][(this.floor+this.runNo)%2]; }
  get spinsMax(){ return (this.dv>1?SPINS:FLOOR_SPINS)+(this.js.extra||0)+this.relic('r_time')-(this.rule==='short'?4:0)+(this.job==='chrono'?3:0)+(this.fxOf('spins')||0)+(this.js.carry||0)+(this.mast(50)?1:0)+(this.mast(100)?2:0)+3*this.mkOf('time')+(this.flat?0:Math.floor(this.cv('spins')))-(this.aug('glass')?5:0)+(this.aug('slow')?3:0)+(this.aug('small')?3:0)+(this.flat?0:this.so('spin')); }
  get spinsLeft(){ return Math.max(0,this.spinsMax-this.floorSpins); }
  get target(){ if(this.tower) return TWHP(this.tower.n); const f=this.floor; return nice(floorBet(f)*(this.dv>1?SPINS*floorNeed(f):FLOOR_SPINS*oldNeed(f))); }
  get floorState(){ return this.floorWin>=this.target?'clear':this.tower?'play':this.spinsLeft<=0&&!this.free?'fail':'play'; }
  // 층에 실패했을 때 유니코인으로 스핀 5번을 더 산다. 한 판에 살 때마다 두 배
  get reviveCost(){ return 20*2**this.revives; }
  revive(){ this.revives++; this.floorSpins=Math.max(0,this.spinsMax-5); if(this.balance<floorBet(this.floor)*5) this.balance=floorBet(this.floor)*5; this.fitBet(); }
  floorReward(){
    const b=floorBet(this.floor);
    return Math.round(b*(12+(this.boss?18:0)+this.spinsLeft*1.5)*(1+0.6*this.relic('r_save'))*(this.fxOf('pay')||1)*(this.rv('jar')||1)*(this.hero==='mint'?1.7:1)*this.unionPow('mint')*(this.cv('pay')||1)*this.coinMul);
  }
  // 층을 깼다: 보상을 받고 다음 층으로. 유물 고르기는 pendingMilestone이 맡는다
  nextFloor(){
    if(this.js.won) return {got:0,boss:true,up:null,card:null,last:true}; // 정복한 뒤 껐다 켰을 때 두 번 받지 않게
    this.tally(this.monster[0]); const card=this.dropCard(this.boss?.h?'b_'+BOSSES[Math.floor(Math.random()*BOSSES.length)].id:this.monster[0],!!this.boss),wpn=this.weaponDrop(!!this.boss);
    const got=this.floorReward(),boss=!!this.boss;
    this.balance+=got; this.rs.rew+=got; this.rs.fl++; if(this.rs.hit1) this.rs.one++; this.rs.hit1=0; { const t=this._mine(); if(t) t[3]++; } this.runMax=Math.max(this.runMax,this.balance); this.maxCoins=Math.max(this.maxCoins,this.balance);
    if(this.rs.gn){ const G=Array.isArray(this.rs.g)?this.rs.g:(this.rs.g=[]); if(G.length<LAST_FLOOR) G.push([this.floor,Math.round(Math.log10(Math.max(1,this.rs.gt/this.rs.gn))*100)/100]); this.rs.gn=this.rs.gt=0; }
    if(boss){ this.shards+=3; this.bosses++; const h=this.log(); if(h) h.b++; }
    const was=this.bet/floorBet(this.floor),ex=this.aug('over')?Math.max(0,this.floorWin-this.target):0;
    const old=this.js; this.js={edge:old.edge||0,pact:old.pact||0,yest:old.yest||0,blood:this.job==='oni'&&old.killed?6:0,pig:old.pig||0,wweak:old.wweak||0,carry:(this.job==='thief'?Math.min(this.fxOf('carry')||5,this.spinsLeft):0)+Math.min(Math.floor(this.rv('key')),this.spinsLeft),wild:old.wild||0,sure:old.sure,ghosts:old.ghosts||0,ice:old.ice||0,...(old.inf&&old.inf.lv>1?{inf:{sym:old.inf.sym,lv:old.inf.lv>>1}}:{})};
    const up=JOB_FLOORS[this.floor]; if(up&&this.hero&&this.nextJobs[0]?.tier===up) this.jobPick=up;
    if(this.rv('cell')&&this.hero) this.charge=Math.min(this.heroInfo.need,this.charge+Math.floor(this.rv('cell')));
    const up2=this.gainXp(boss);
    if(this.floor>=LAST_FLOOR){ this.marks++; this.jobPick=false; this.js={won:1}; return {got,boss,up:up2,card,wpn,last:true}; } // 층은 그대로 두고 판을 끝낸다
    this.floor++; this.freeGot=0; this.floorSpins=0; this.floorWin=0; if(ex) this.floorWin=Math.round(Math.min(this.target*.9,ex)); if(this.mast(10)) this.charge=Math.min(this.heroInfo.need,this.charge+1);
    this.bestFloor=Math.max(this.bestFloor,this.floor);
    this.bet=floorBet(this.floor)*([1,2,5,10].includes(was)?was:1); this.fitBet();
    this.pendingMilestone='floor';
    return {got,boss,up:up2,card,wpn};
  }

  // 폭탄, MEGA도 심볼 레벨을 따라 커진다: 지금 판에 나오는 심볼들의 평균 성장
  get scatGrow(){ let a=0,b=0; for(const s of this._pool) if(!s.special){ a+=s.w*this.symMult(s.id); b+=s.w; } return (b?a/b:1)*1.55**this.relic('r_scatter')*1.1**(this.meta.m_luck||0)*this.mastWin*this.cardPow; }
  get scatMul(){ return 1.12**(this.upgradeLevels.up_scatter_bonus||0)*this.scatGrow*3/this.gridSize*(this.aug('boom')?AV.boomS:1)*(1+this.so('scat')); }
  get megaMul(){ return 1.12**(this.upgradeLevels.up_mega_jackpot||0)*this.scatGrow*100*MEGA_SCALE[this.gridSize]*(1+this.so('scat')); }
  symMult(id){ const lv=this.symLv[id]||0; return 1.2**lv*1.5**Math.floor(lv/5); }
  symTier(id){ return Math.min(TIERS.length-1,Math.floor((this.symLv[id]||0)/5)); }
  symName(id){ return TIERS[this.symTier(id)]+SYM[id].name; }
  symPrice(id){ return nice(SYM[id].val*14*(this.dv>1?4.8:1.8)**(this.symLv[id]||0)); }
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

  // 새 판: 직업도 처음부터. 진행은 비우고 별조각과 영구 성장, 최고 기록만 남긴다
  get coinMul(){ return 1.25**(this.meta.m_coin||0)*(this.cv('coin')||1)*10**this.mkOf('gold'); }
  newRun(){
    const h=this.log(); if(h) h.n++;
    const gain=this.runReward();
    const keep={lr:this.runSpins>0&&this.hero?{l:this.look,w:(w=>w?.w?WEAPONS.findIndex(x=>x.id===w.w)*4+(w.lv>=9?3:w.lv>=6?2:w.lv>=3?1:0):-1)(this.wp[this.hero])}:this.lr,wp:this.wp,wm:this.wm,cp:this.cp,td:this.td,duelW:this.duelW,duelL:this.duelL,duelD:this.duelD,duelBy:this.duelBy,shards:this.shards+gain,meta:this.meta,maxCoins:this.maxCoins,spinCount:this.spinCount,runNo:this.runNo+1,cnt:this.cnt,rx:this.rx,eq:this.eq,gn:this.gn,gp:this.gp,gr:this.gr,gm:this.gm,pin:this.pin,bestFloor:this.bestFloor,bestRun:this.bestRun,totalEarn:this.totalEarn,bestSpin:this.bestSpin,bosses:this.bosses,hero:this.hero,dv:DV,jobs:this.jobs,playSec:this.playSec,hs:this.hs,un:this.un,ownedConsumables:this.ownedConsumables,cards:this.cards,deck:this.deck,cc:this.cc,marks:this.marks,mk:this.mk,qn:this.qn,tw:this.tw};
    this.applyState(keep);
    this._startBonus();
    return gain;
  }

  _startBonus(){
    this.balance=1000+500*(this.meta.m_start||0)+(this.hero==='mint'?500:0)+(this.mast(5)?1000:0)+1e5*this.mkOf('gold');
    this.picks=(this.meta.m_perk?1:0)+(this.mast(30)?1:0); this.pendingMilestone=null; if(this.mast(10)) this.charge=1;
    this.bet=10;
    this.unlockedSymIds=new Set(FRUITS);
    if(this.hero==='luna'||this.mkOf('wild')) this.unlockedSymIds.add('wild');
    this.runMax=this.balance; this.rs=newStat(this.balance);
    if(this.meta.m_wild) this.unlockedSymIds.add('wild');
    if(this.picks) this.pendingMilestone='start';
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
  setBet(v){ if(!this.spinning){ this.bet=v; this.autoMax=v>=this.maxBet(); } return this.fitBet(); }
  stepBet(d){ const o=this.betOptions(); this.fitBet(); return this.setBet(o[Math.max(0,Math.min(o.length-1,o.indexOf(this.bet)+d))]); }
  // 기본은 항상 최대: 가진 돈으로 걸 수 있는 가장 큰 단계. 직접 낮추면 그 배수를 지킨다
  fitBet(){ const o=this.betOptions(); if(this.autoMax){ this.bet=o[o.length-1]; return this.bet; } this.bet=o.filter(v=>v<=this.bet).pop()||o[0]; return this.bet; }

  // 소모품 값은 층의 베팅을 따라간다 (큰 베팅에 헐값으로 쓰는 것 방지)

  lineMult(count){
    const base=count>=5?30:count>=4?8:3;
    return base*(1+(this.upgradeLevels['up_match_mult']||0)*0.06);
  }
  symValue(id){
    return (SYM[id].val+this.extraSymVal)*(1+(this.upgradeLevels['up_sym_val']||0)*0.05)*this.symMult(id)*this.relicMult(id)*this._augSym(id);
  }
  linePay(id,count){
    return this.symValue(id)/10*this.lineMult(count)*PAY_SCALE[this.gridSize]*1.1**(this.meta.m_luck||0)*(this.hero==='rose'?2:this.hero==='mint'?1.8:1)*this.mastWin*this.cardPow*this.augLine*this.bet;
  }

  _resetGrid(){
    const n=this.gridSize;
    this.grid=this._rollGrid(n);
  }

  _rebuildPool(){
    const only=this.aug('fruit')?FRUITS:null;
    this._pool=ALL_SYMBOLS.filter(s=>this.unlockedSymIds.has(s.id)&&(!only||s.special||only.includes(s.id))&&!(this.aug('mega')&&s.id==='bomb'));
  }

  _getEffW(s){
    let w=s.w;
    if(s.id==='wild'&&(this.hexOn('seal')||(this.rule==='nowild'&&this.dv<2))) return 0;
    if(s.id==='wild'&&this.rule==='nowild') w*=.35;
    if(this.job4==='cosmos'&&s.id==='wild') w*=1.2;
    if(this.activePerks.includes('wild_magnet')&&s.id==='wild') w*=2;
    if(this.hero==='luna'&&s.id==='wild') w*=this.dv>1?0.5:0.3;
    if(s.id==='wild') w*=this.unionPow('luna')*1.5**this.mkOf('wild');
    if(this.activePerks.includes('mega_sense')&&s.id==='mega') w*=1.5;
    if(this.weightBoosts[s.id]) w*=this.weightBoosts[s.id];
    if(this.aug('boom')&&s.id==='bomb') w*=3; if(this.aug('mega')&&s.id==='mega') w*=AV.mega; if(this.aug('heart')&&s.id==='wild') w/=3;
    // Lower symbol suppression upgrade
    const suppressLevel=this.upgradeLevels['up_sym_suppress']||0;
    if(suppressLevel>0&&['cherry','lemon','orange','grape'].includes(s.id)){
      w*=1-suppressLevel*.08;
    }
    return w;
  }

  _weights(){
    const jackpotBoost=this.activeEffects.has('jackpot_boost');
    const lucky=this.activeEffects.has('lucky');
    const hot=this.aug('mono')?this.topLv:null;
    return this._pool.map(s=>{
      let w=this._getEffW(s); if(s.id===hot) w*=3;
      if(jackpotBoost&&s.id==='mega') w*=4;
      if(lucky&&s.id!=='cherry'&&s.id!=='lemon') w*=2;
      return {id:s.id,w};
    });
  }

  _rollGrid(n){
    const weights=this._weights(),total=weights.reduce((a,x)=>a+x.w,0);
    const pick=()=>{ let r=Math.random()*total; for(const {id,w} of weights){ r-=w; if(r<=0) return id; } return weights[0].id; };
    const g=Array.from({length:n},()=>Array.from({length:n},pick));
    if(this.aug('single')){ const t=this.topLv; g[n>>1]=g[n>>1].map(s=>!SYM[s].special&&Math.random()<.55?t:s); }
    if(this.aug('pillar')){ const c=Math.floor(Math.random()*n),x=g.map(r=>r[c]).find(id=>!SYM[id].special); if(x) g.forEach(r=>r[c]=x); }
    if(this.aug('heart')&&this.rule!=='nowild') g[n>>1][n>>1]='wild';
    return g;
  }

  getSymbolProbabilities(){
    let total=0;
    const weights=this._pool.map(s=>{ const w=this._getEffW(s); total+=w; return {id:s.id,w}; });
    const p={};
    for(const {id,w} of weights) p[id]=w/total;
    return p;
  }

  // 지금 세팅으로 n번 돌려 본 피해 목록. 똑같은 복사본을 정해진 난수로 돌리므로 실제 게임에는 영향이 없다
  sample(n,seed=20261229,from=0){
    const s=JSON.parse(JSON.stringify(this.getState())),old=Math.random,out=[]; let a=seed; Math.random=()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };
    try{ const g=new SlotGame(); g.applyState(s); g._smp=1; if(this.tower){ g.tower={n:this.tower.n}; s.js=this.js; g.hex=[]; } // 탑에서는 본판의 보스 규칙을 받지 않는다
      g.activeEffects.clear(); g._bal=s.balance;
      for(let i=from;i<from+n;i++){ a=(seed+Math.imul(i+1,0x9E3779B1))|0; g.balance=1e300; g.bet=s.bet; g.freeSpin=false; g.freeLeft=0; g.skillOn=false; g.charge=0; g.phx=1; g.freeGot=9; g.floorWin=0; g.floorSpins=this.floorSpins; g.winStreak=this.winStreak||0; g.loseStreak=0; g.js=JSON.parse(JSON.stringify(s.js||{})); g.spin(); out.push(g.resolve().total); }
    }finally{ Math.random=old; }
    return out;
  }
  // 한 스핀에 나올 수 있는 피해의 폭. 240번 돌려 보는데, 화면이 끊기지 않게 PWN번씩 나눠서도 잴 수 있다
  get powKey(){ const s=this.getState(); return JSON.stringify([s.bet,s.floor,s.gridSize,s.unlockedSymIds,s.upgradeLevels,s.bingoPurchased,s.activePerks,s.weightBoosts,s.extraSymVal,s.meta,s.relics,s.eq,s.rx,s.cards,s.deck,s.cc,s.mk,s.qn,s.symLv,s.au,s.wp,s.hero,s.job,s.job3,s.job4,this.hex,s.dv,this.js,this.floorSpins,this.winStreak,this.tower?.n]); }
  power(){ let p; while(!(p=this.powStep())); return p; }
  powStep(){
    const key=this.powKey,N=240,k=PWN; if(this._pw?.key===key) return this._pw;
    if(this._pj?.key!==key) this._pj={key,all:[]};
    const all=this._pj.all; all.push(...this.sample(k,undefined,all.length)); if(all.length<N) return null;
    const hit=all.filter(x=>x>0).sort((x,y)=>x-y); this._pj=null; return this._pw={key,hit,min:hit[Math.floor(hit.length*.02)]||0,max:hit[Math.ceil(hit.length*.98)-1]||0,avg:all.reduce((x,y)=>x+y,0)/N};
  }

  canSpin(){return !this.spinning&&(this.free||!!this.tower||this.balance>=this.bet);}

  unlockSymbol(permItemId){
    const item=PERMANENT_ITEMS.find(i=>i.id===permItemId);
    if(!item||this.balance<item.price||this.unlockedSymIds.has(item.sym)) return false;
    this.balance-=item.price;
    this.unlockedSymIds.add(item.sym); if(!SYM[item.sym].special) this.symLv={...this.symLv,[item.sym]:Math.max(this.symLv[item.sym]||0,Math.floor(Math.max(0,...Object.values(this.symLv))*OPEN_LV))};
    this._rebuildPool();
    return true;
  }

  buyConsumable(conItemId, qty=1){
    const item=CONSUMABLE_ITEMS.find(i=>i.id===conItemId);
    if(!item) return false;
    const total=item.price*qty; if(this.shards<total) return false;
    this.shards-=total;
    this.ownedConsumables[conItemId]=(this.ownedConsumables[conItemId]||0)+qty;
    return true;
  }

  buyGridItem(itemId){
    if(this.sizeLock) return false;
    const item=GRID_ITEMS.find(i=>i.id===itemId);
    if(!item||this.balance<item.price||this.unlockedGridSizes.has(item.size)) return false;
    this.balance-=item.price;
    this.unlockedGridSizes.add(item.size);
    this.gridSize=item.size;
    this._resetGrid();
    return true;
  }

  setGridSize(n){
    if(this.sizeLock||!this.unlockedGridSizes.has(n)) return false;
    this.gridSize=n;
    this._resetGrid();
    return true;
  }

  // 누르는 즉시 쓰는 소모품
  useNow(id){ const it=CONSUMABLE_ITEMS.find(i=>i.id===id); if(!it?.now||!this.ownedConsumables[id]||this.floorState==='clear') return false; if(id==='con_charge'){ if(!this.hero||this.skillReady) return false; this.charge=this.heroInfo.need; } else this.js.extra=(this.js.extra||0)+3; if(!--this.ownedConsumables[id]) delete this.ownedConsumables[id]; return true; }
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
    const has=id=>this._pool.some(s=>s.id===id);
    const available=MILESTONE_PERKS.filter(p=>{
      if(this.activePerks.includes(p.id)) return false;
      if(p.type==='remove_sym'&&!has(p.sym)) return false;
      // 일반 심볼이 4종 이하로 남으면 절멸은 나오지 않는다
      if(p.type==='remove_sym'&&this._pool.filter(s=>!s.special).length<=4) return false;
      if(p.req_sym&&!has(p.req_sym)) return false;
      if(p.type==='weight_boost'&&!has(p.sym)) return false;
      if(p.type==='weight_boost_multi'){
        const any=p.syms.some(s=>has(s));
        if(!any) return false;
      }
      return true;
    });
    const mix=a=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
    const relics=RELICS.filter(r=>(!r.need||r.need.some(s=>has(s)))&&(!r.bingo||this.bingoPurchased));
    // 한 번뿐인 능력 하나와 겹치는 유물 둘. 능력이 떨어지면 유물 셋
    const one=mix(available).slice(0,1);
    return mix([...one,...mix(relics).slice(0,3-one.length)]);
  }

  _picked(){ this.pendingMilestone=this.pendingMilestone==='start'&&--this.picks>0?'start':null; }
  choosePerk(perkId){
    if(RELICS.some(r=>r.id===perkId)){
      this.relics={...this.relics,[perkId]:this.relic(perkId)+1};
      this._picked();
      return true;
    }
    const perk=MILESTONE_PERKS.find(p=>p.id===perkId);
    if(!perk) return false;
    this.activePerks.push(perkId);
    this._picked();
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

  // 탑에 들어가고 나오기. t = {n: 층, d: 준 피해, best, mine, hunt, back}
  enterTower(t){ const cp=k=>this[k]&&typeof this[k]==='object'?JSON.parse(JSON.stringify(this[k])):this[k]; this.log(); this._keep=Object.fromEntries(TWKEEP.map(k=>[k,cp(k)])); this.tower=t; this._pw=null; Object.assign(this,{floorSpins:0,js:{},hex:[],phx:1,skillOn:false,freeSpin:false,freeLeft:0,freeGot:0,winStreak:0,loseStreak:0,floorWin:t.d||0}); this.held=[]; }
  leaveTower(){ if(!this.tower) return; this.tw=this.twNow(); const k=this._keep; this.tower=this._keep=this._pw=null; Object.assign(this,k); this.held=[]; }
  // 탑에서 다음 싸움으로 이어지는 것. 써 둔 필살기와 쌓은 힘은 그대로 가고, 한 층에 정해진 한도만 새로 찬다
  twJs(kill){ const o=this.js,k={}; for(const x of ['edge','pact','yest','ghosts','inf','wild','sure','ice','wweak','pig','ult','heart','coil','tk',...(kill?[]:['snow','blood',...(this.skillOn?['best','abest']:[])])]) if(o[x]!=null) k[x]=o[x]; if(kill&&this.job==='oni'&&o.killed) k.blood=6; return k; }
  twNow(){ const t=this.tower,p=t.hunt?t.back:{n:t.n,d:Math.min(this.floorWin,TWHP(t.n)*.999)}; return {...this.tw,f:Math.max(this.tw?.f||0,t.best),n:p.n,d:p.d,r:this.tw?.r||0,h:this.hero,hb:{...this.tw?.hb,[this.hero]:t.mine}}; }
  spin(){
    if(this.tower&&this.floorSpins>=this.spinsMax-1){ this.floorSpins=0; this.js=this.twJs(); } // 탑은 스핀이 무제한이다
    const wasFree=this.wasFree=this.free;
    if(!this.freeSpin&&this.freeLeft>0) this.freeLeft--;
    this.skillNow=this.skillOn; this.skillOn=false; this.ultNow=this.skillNow||!!this.js.ult; this.js.ult=0;
    const full=this.skillReady; this.twin=false;
    if(this.hero&&!this.skillNow){ this.twin=!full&&(Math.random()<this.rv('twin')||Math.random()<this.cv('charge')); this.charge=Math.min(this.heroInfo.need,this.charge+(this.job==='sword'&&(this.js.edge||0)>=8?2:1)+(this.twin?1:0)+(this.aug('ult')?1:0)); }
    if(this.rv('coil')) this.js.coil=full?Math.min(6,(this.js.coil||0)+1):0;
    if(!wasFree){ this.balance-=this.bet; this.rs.bet+=this.bet; }
    this.freeSpin=false;
    this.spinCount++;
    this.runSpins++;
    if(!wasFree) this.floorSpins++; // 무료 스핀은 층의 스핀을 쓰지 않는다
    const n=this.gridSize;
    this.grid=this._rollGrid(n); this._bend();
    if(this.skillNow&&this.hero==='luna'&&!this.job) this.grid.forEach(r=>r[n>>1]='wild');
    if(this.fxOf('dawn')&&this.floorSpins===1&&!wasFree&&this.rule!=='nowild') this.grid.forEach(r=>r[n>>1]='wild');
    this.wasFree=wasFree; this.swaps=[];
    // 웃는 가면, 길게 눌러 모으기
    // 올인은 여러 판 가운데 하나를 고르니, WILD는 고른 판에 뿌린다
    let late=this.job==='high'&&!this.flat?0:-1; const cg=this.cg=this.chg; this.chg=null; const oneWild=()=>{ if(late>=0){ late++; return; } if(this.rule==='nowild'||(this.hexOn('seal')&&!this.rv('book'))) return; const c=[]; this.grid.forEach((r,i)=>r.forEach((id,k)=>{ if(id!=='wild'&&!SYM[id].special) c.push([i,k]); })); if(c.length){ const [a,b]=c[Math.floor(Math.random()*c.length)]; this.grid[a][b]='wild'; } }; const call=()=>{ if(this.activeEffects.has('wilds')) for(let i=3;i--;) oneWild(); this._call(oneWild); };
    if(Math.random()<this.rv('mask')) oneWild();
    if(cg?.t==='hold'&&Math.random()<cg.v*.2) oneWild();
    if(this.job==='star'){ call(); // 한 줌과 카드로 나온 WILD도 별로 박힌다
      this.held=(this.js.held||[]).filter(([r,c])=>r<n&&c<n); const stay=this.fxOf('stay')||1;
      if(this.skillNow){ const cells=[]; for(let r=0;r<n;r++) for(let c=0;c<n;c++) cells.push([r,c]); for(let i=0,k=n+(n>3?2:0);i<k;i++){ const j=i+Math.floor(Math.random()*(cells.length-i)); [cells[i],cells[j]]=[cells[j],cells[i]]; this.grid[cells[i][0]][cells[i][1]]='wild'; } }
      // 새로 나온 WILD만 다음 스핀까지 남는다
      const next=[]; this.grid.forEach((row,r)=>row.forEach((id,c)=>{ if(id==='wild'&&!this.held.some(([a,b])=>a===r&&b===c)) next.push([r,c,stay]); }));
      this.held.forEach(([r,c,l=1])=>{ if(l>1) next.push([r,c,l-1]); });
      this.held.forEach(([r,c])=>this.grid[r][c]='wild'); this.js.held=next;
    }else this.held=[];
    if(this.job==='magic'){
      if(this.cg?.t==='spin'&&this.cg.v>=1.3) this._swap();
      const k=this.skillNow?3:this.js.sure||Math.random()<(this.fxOf('swap')||.2)?1:0; this.js.sure=false;
      for(let i=0;i<k;i++) this._swap();
    }
    if(this.job!=='star') call();
    this.cost=1; this.mx={}; this.rulex?.spin(this); { let k=late; late=-1; const more=k>0; while(k-->0) oneWild(); if(more) this.rulex?.recount?.(this); }
    return {grid:this.grid,wasFree};
  }

  // 마술사: 한 칸을 바꿔 줄 당첨금이 가장 커지는 자리를 찾는다
  _swap(){
    const n=this.gridSize,ids=[...new Set(this.grid.flat())].filter(id=>!SYM[id].special),score=()=>this._score(this.grid); // 벨과 별, 왕관의 힘까지 판 전체의 값으로 본다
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
    const lines=[]; if(this.aug('single')) return [{name:'가운데 줄',isDiag:false,coords:Array.from({length:n},(_,c)=>[n>>1,c])}];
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
  // 한 줄에서 세 칸 이상 이어진 것 가운데 가장 비싼 것. 없으면 가장 긴 것
  _run(line,top){
      let bestCells=[], bestTarget=null, bestPay=-1; const mix=this.aug('noble'),kin=(a,b)=>a===b||mix&&NOBLE.includes(a)&&NOBLE.includes(b);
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
          if(kin(id,target)||id==='wild') cells.push(line.coords[j]); else break;
        }
        if(mix&&NOBLE.includes(target)) for(const [r,c] of cells){ const id=this.grid[r][c]; if(NOBLE.includes(id)&&this.symValue(id)<this.symValue(target)) target=id; } // 귀족 연회: 가장 싼 심볼 값
        const k=cells.length,pay=k<3?-1:this.linePay(target,k)*(target==='crown'&&this.activePerks.includes('crown_power')?3:1);
        if(pay>bestPay||(pay===bestPay&&k>bestCells.length)){bestCells=cells;bestTarget=target;bestPay=pay;}
      }
      return bestTarget?{cells:bestCells,target:bestTarget}:null;
  }

  // 2차 직업의 슬롯 규칙. 운 대결에서는 쓰지 않는다
  get rulex(){ return this.flat||!this.mx?null:MX[this.job]; }
  resolve(){
    this.rulex?.pre?.(this);
    const flat=this.grid.flat();
    const wildPower=(this.upgradeLevels['up_wild_power']||0)*0.10+this.relic('r_wild')*0.30;
    const boss=this.rule;
    const left=this.spinsLeft,used=this.floorSpins-(this.wasFree?0:(this.cost||1)-1);

    const wins=[];
    const winCells=new Set();
    const n=this.gridSize;

    const lines=this._lines(n),allN=2*n+2*(2*(n-3)+1);

    const hasDiagBoost=this.activePerks.includes('diag_boost');
    const hasCrownPower=this.activePerks.includes('crown_power');

    for(const line of lines){
      if(boss==='nodiag'&&line.isDiag) continue;
      const found=this._run(line,this._topSym()); if(!found) continue;
      const bestCells=found.cells,bestTarget=found.target;
      const two=bestCells.length===2;
      if(bestCells.length<(this.job==='dance'?2:3)) continue;
      let baseMult=two?3*(this.fxOf('two')||.15)*(1+(this.upgradeLevels['up_match_mult']||0)*0.06):this.lineMult(bestCells.length);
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

    const scatterBonus=boss==='noscat'?0:this.scatMul,megaBonus=this.megaMul;
    const hasBombChain=this.activePerks.includes('bomb_chain');
    const hasMegaSense=this.activePerks.includes('mega_sense');

    let symWin=0;
    for(const w of wins){
      w.pay=Math.max(1,Math.round(this.linePay(w.sym,w.count)*w.mult/this.lineMult(w.count)*(boss==='nofruit'&&FRUITS.includes(w.sym)?0.7:1)));
      symWin+=w.pay;
    }
    // 검성 필살기: 제일 비싼 줄을 다섯 번 더
    const bloom=this.skillNow&&this.job==='sword'?Math.max(0,...wins.map(w=>w.pay))*5:0;

    let scatterWin=0;
    let bombCount=0;
    for(const s of scatters){
      if(s.sym.special==='bomb'){
        bombCount++;
        s.pay=this.bet*(hasBombChain?2.25:1.5*(.5+Math.random()))*scatterBonus;
      }
    }
    for(const s of scatters){
      if(hasBombChain&&bombCount>=2) s.pay*=3;
      s.pay=Math.round(s.pay);
      scatterWin+=s.pay;
    }

    const megaCount=flat.filter(id=>id==='mega').length;
    let megaPay=0;
    if(megaCount>=3) megaPay=Math.round(megaCount*this.bet*megaBonus);
    else if(hasMegaSense&&megaCount>=2) megaPay=Math.round(megaCount*.1*this.bet*megaBonus);
    if(megaPay) for(let r=0;r<n;r++) for(let c=0;c<n;c++) if(this.grid[r][c]==='mega') winCells.add(`${r},${c}`);
    scatterWin+=megaPay;

    if(doubleActive&&symWin>0) symWin*=2;

    let multiplier=1;
    if(this.activeEffects.has('double_spin')) multiplier=3;
    symWin*=multiplier;

    // Streak / losing_charge perks
    const hasStreak=this.activePerks.includes('streak_bonus');
    const hasLosingCharge=this.activePerks.includes('losing_charge');
    let streakBonus=0,chargeBonus=0;
    if(hasStreak&&this.winStreak>=3&&symWin>0) streakBonus=symWin*.25;
    if(hasLosingCharge&&this.loseStreak>0&&(symWin+scatterWin)>0){
      const rate=Math.min(this.loseStreak*0.20,2.0);
      chargeBonus=Math.round((symWin+scatterWin)*rate);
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
      const totalLines=allN;
      if(wins.filter(w=>!w.two).length>=totalLines){ fullBingo=true; bingoBonus+=this.bet*100; }
    }

    // 무료가 무료를 부르면 5×5에서 끝나지 않는다
    if(this.activePerks.includes('free_spin')&&bingoGroups.length>0&&!this.wasFree&&this.freeGot<3){ this.freeSpin=true; this.freeGot++; }

    const shielded=this.activeEffects.has('shield');
    // 마지막에 전체에 곱하는 것들. 화면에 하나씩 보여 준다
    let total=Math.round(symWin+scatterWin+chargeBonus+bingoBonus); const total0=total,pays=wins.reduce((a,w)=>a+w.pay,0);
    const boosts=[];
    const boost=(e,name,m,ev)=>{ if(!total) return; const add=Math.round(total*(m-1)); boosts.push({e,name,add,m,ev}); total+=add; }; // ev: 연출. 글씨는 name을 그대로 띄운다
    for(const [id,name] of [['bell','벨'],['star','별']]){ const k=flat.filter(x=>x===id).length; if(k) boost(id,`${name} ${k}개`,1+this.ring*k); }
    if(this.relic('r_first')&&used<=3) boost('x2','먼저 치기',1.4**this.relic('r_first'));
    if(this.relic('r_last')&&left<(this.dv>1?3:5)+(this.tower?1:0)) boost('flame','뒷심',1.5**this.relic('r_last'));
    if(this.relic('r_crit')&&Math.random()<1-0.92**this.relic('r_crit')) boost('double','치명타!',3);
    if(this.skillNow&&this.hero==='rose'&&!this.job) boost('double','일섬',3);
    if(this.tower&&this.js.tk>0){ this.js.tk--; boost('coin','공짜 표',2); } // 탑은 스핀이 늘 공짜라 두 배로 때리는 걸로 대신한다
    const hitN=wins.filter(w=>!w.two).length,few=Math.ceil(hitN*(n===5?1:20/allN)); // 작은 판은 5×5의 20줄에 맞춰 센다
    const J=this.job,st=this.js,hp=1-Math.min(1,this.floorWin/this.target);
    if(bloom&&pays){ const add=Math.round(bloom*symWin/pays*total/total0); boosts.push({e:'flame',name:'만개',add}); total+=add; } // 벤 줄에도 줄 2배, 벨과 별, 유물이 똑같이 붙는다
    if(this.flat){ if(['oni','curse','thief','high','chrono'].includes(J)) boost('chart','특성',this.skillNow&&J!=='high'?4:1.5); } // 대결에는 층과 보스가 없어서 배율로 대신한다
    else{
      if(J==='oni'&&this.skillNow) boost('skull','참월',2+8*(1-hp));
      if(J==='oni'&&(st.blood||0)>0){ st.blood--; boost('skull','피 냄새',1.5); }
      if(J==='high'&&few&&FEW[few]) boost('coin',`외줄 승부 ${hitN}줄`,Math.round(FEW[few]*(this.fxOf('few')||1)*10)/10);
      if(J==='curse'&&st.pact&&!this.flat){ boost('eye','영혼 계약',st.pact); st.pact=0; }
      if(J==='curse'&&st.deep) boost('eye','제물',1+.12*Math.min(10,st.deep));
      if(J==='thief'&&this.boss) boost('bag','규칙 훔치기',2);
    }
    if(!this.flat&&J&&JOB(J).pow) boost(JOB(J).e,JOB(J).name+'의 힘',JOB(J).pow);
    this.rulex?.boost(this,boost,{wins,scatters,mega:megaCount});
    if(J==='sword'&&st.edge) boost('flame',`검기 ${st.edge}`,1+.15*st.edge);
    const cg=this.cg,best=cg&&(cg.t==='sweet'?cg.v===2:cg.t==='hold'?cg.v>=3:cg.v>=2);
    if(cg?.t==='sweet'&&cg.v) boost('flame',CHG[J]?.name||'발도',cg.v===2?1.5:1.2);
    if(cg?.t==='spin'&&cg.v!==1) boost('ticket',CHG[J]?.name||'배짱',cg.v);
    if(best&&J==='sword') st.edge=Math.min(this.fxOf('edge')||8,(st.edge||0)+2); if(best&&J==='oni') st.blood=(st.blood||0)+1; if(best&&J==='curse') st.deep=(st.deep||0)+2;
    if(J==='dance'){ const sure=(st.wild||0)>0||best; if((st.wild||0)>0) st.wild--; if(sure||Math.random()<(this.fxOf('off')||.15)){ boost('mirror','왼손 칼',2); if(this.fxOf('nectar')&&this.hero) this.charge=Math.min(this.heroInfo.need,this.charge+1); } }
    if(J==='high'&&this.skillNow&&Math.random()<.5) boost('coin','더블 업!',10);
    // 3차와 4차의 힘
    const F=k=>this.fxOf(k),E=JOB(this.job4||this.job3);
    if(E){
      const fs=this.flat?1:used,L=wins.filter(w=>!w.two).length,W=Math.min(6,flat.filter(x=>x==='wild').length); let m=F('m');
      if(F('lines')&&L>=n-1) m*=F('lines')[1];
      if(F('grow')) m*=1+F('grow')*fs; if(F('wilds')) m*=1+F('wilds')*W; if(F('perline')) m*=1+F('perline')*Math.min(12,wins.length);
      if(F('ghost')) m*=1+F('ghost')[1]*Math.min(F('ghost')[0],st.ghosts||0);
      boost(E.e,E.name+'의 힘',Math.round(m*100)/100);
      if(F('rise')) boost('crown','각성',this.riseNow);
      if(F('skillx')&&this.skillNow) boost(E.e,E.t2[0],F('skillx'));
      if(F('crit')&&Math.random()<F('crit')[0]) boost(E.e,{gambler:'승부!',fate:'운명!',pirate:'보물!',corsair:'대보물!'}[E.id]||E.t2[0]+'!',F('crit')[1],{gambler:'dice',fate:'dice',pirate:'chest',corsair:'chest',raijin:'bolt'}[E.id]||'fury');
      if(st.ice){ boost(E.e,E.t2[0],F('ice')||1,'ice'); st.ice=0; }
      if(F('full')&&this.held.length>=F('full')[0]) boost('star',E.t2[0],F('full')[1],E.id==='eclipse'?'sun':'moon');
      if(!this.flat){
        if(F('every')&&used%F('every')[0]===0) boost(E.e,E.id==='bloom'?'꽃보라':E.t[0]+' 적중',F('every')[1],E.id==='bloom'?'petals':'eye');
        if(F('first')&&used<=F('first')[0]) boost(E.e,E.t[0],F('first')[1],'shadow');
        if(F('last')&&this.spinsLeft<(this.tower?2:1)) boost(E.e,E.t2[0],F('last'),'box');
      }
    }
    const rage=this.hexOn('rage'); if(rage) boost('flame',rage.m?(E?.t2[0]||'저주 사랑'):'신남',rage.m||2);
    for(const x of this.hex) if(x.id!=='rage'&&x.m&&x.left>0){ const q=HEX.find(h=>h.id===x.id); boost(q.e,q.name,x.m); }
    if(this.hexOn('weak')&&!this.rv('book')) boost('skull','무력',.5);
    this._rxBoost(boost,{hitN,few,used,lines:allN,wins,hp}); this._augBoost(boost,{used}); this._wpBoost(boost,{hitN,flat}); this._cardBoost(boost,{hitN,used,wins,hp,flat,scatters,mega:megaCount,bingo:bingoGroups.length>0}); { const x=this._aid(boost,{wins,hitN,hp,few}); if(x){ boosts.push({e:'star',name:x[0],add:x[1]}); total+=x[1]; } }
    this.hex=this.hex.map(x=>({...x,left:x.left-1})).filter(x=>x.left>0);
    // 어제의 별: 이미 배수가 다 붙은 당첨이라 맨 끝에 그대로 더하고, 더한 몫은 다음 기록에 넣지 않는다
    const again=J==='chrono'&&!this.flat&&this.skillNow&&st.best?Math.round(st.best*this.echoN):0; if(again){ boosts.push({e:'glass',name:`어제의 별 ${this.echoN}번`,add:again}); total+=again; if(F('yest')) st.yest=Math.min(F('yest'),(st.yest||0)+1); }
    if(boss==='tax') boost('skull','세금',0.75); if(boss==='gate'&&used<=3) boost('shield','닫힌 문',.5); if(boss==='rec'&&st.rec&&total<st.rec) boost('chart','기록 말소',.5); if(boss==='me'&&this.ultNow) boost('mirror','되받아치기',.5); if(boss==='rein') boost('eye','고삐',Math.round((.5+Math.random())*100)/100); if(boss==='rec') st.rec=total;
    // 5×5부터는 꽝이 거의 없다. 그래서 꽝이 아니라 '약한 스핀'(몬스터 체력의 12분의 1도 못 깎음)을 기준으로 삼는다
    let fruitUp=0; if(this.aug('fruit')&&!this.tower&&!this._smp){ this.fk+=wins.filter(w=>!w.two&&FRUITS.includes(w.sym)).length; fruitUp=Math.floor(this.fk/AV.fup); if(fruitUp){ this.fk%=AV.fup; this.symLv={...this.symLv,...Object.fromEntries(FRUITS.map(f=>[f,(this.symLv[f]||0)+fruitUp]))}; } }
    const weak=this.dv<2?!total:this.flat?total<this.bet:total<this.target/12;
    st.wweak=weak?1:0; if(shielded&&weak) this.balance+=this.bet;
    this.balance+=Math.round(total*this.coinMul);
    if(J==='sword') st.edge=total>=this.bet?Math.min(F('edge')||8,(st.edge||0)+1):(st.edge||0)>>1;
    if(F('ice')&&!weak) st.ice=1;
    if(F('ghost')&&weak) st.ghosts=Math.min(F('ghost')[0],(st.ghosts||0)+1);
    if(J==='chrono') st.best=Math.max(st.best||0,total-again);
    if(J==='magic'&&weak) st.sure=true;
    const kept=J==='high'&&!this.flat&&!this.wasFree&&few<=3&&Math.random()<(F('keep')||.3); if(kept) this.floorSpins-=this.cost||1;
    const rewind=J==='chrono'&&!this.flat&&!this.wasFree&&!this.skillNow&&weak&&!shielded&&Math.random()<(F('rewind')||.5); if(rewind){ this.floorSpins-=this.cost||1; this.balance+=this.bet; }
    const echo=!!F('echo')&&!this.flat&&!this.wasFree&&!rewind&&Math.random()<F('echo'); if(echo) this.floorSpins-=this.cost||1;
    if(F('trick')&&weak&&this.hero) this.charge=Math.min(this.heroInfo.need,this.charge+F('trick'));
    const saved=[]; if(!this.flat&&!this.wasFree&&!rewind&&!echo&&!kept){ if(Math.random()<this.rv('hour')) saved.push(['hour',RXOF('hour').name]); else if(Math.random()<this.cv('keep')) saved.push(['','우산 도깨비 카드']); else if(this.as&&((this.as.k==='mint'&&!this.as.act)||(this.as.k==='thief'&&!this.as.act)||(this.as.k==='chrono'&&!this.as.act&&weak))){ this.as.on=true; saved.push(['',LOOKS.find(l=>l.id===this.as.id).name+' 지원']); if(this.as.k==='chrono') this.balance+=this.bet; } else if(weak&&Math.random()<this.cv('back')) saved.push(['','펭귄 기사 카드']); else if(best&&J==='chrono'&&Math.random()<.15) saved.push(['','시간 영창']); else if(best&&J==='thief'&&Math.random()<.3) saved.push(['','슬쩍']); } if(saved.length) this.floorSpins-=this.cost||1;
    if(this.rv('snow')&&total) st.snow=(st.snow||0)+1;
    const hits=[],hpBefore=this.floorWin;
    this.floorWin+=total;
    if(weak&&this.rv('doll')){ const h=this._hurt('rx_doll',RXOF('doll').name,Math.min(this.hpw*this.rv('doll'),this.hpw*.3-(st.doll||0))); if(h){ st.doll=(st.doll||0)+h.add; hits.push(h); } }
    if(!this.flat&&this.cv('dot')){ const h=this._hurt('m_scorpion','모래 전갈 카드',Math.min(this.hpw*this.cv('dot'),this.hpw*.1-(st.sting||0))); if(h){ st.sting=(st.sting||0)+h.add; hits.push(h); } }
    if(this.as){ const A=this.as,nm=LOOKS.find(l=>l.id===A.id).name+' 지원',cut=(d,cap)=>{ const h=this._hurt('star',nm,Math.min(d,cap)); if(h){ A.on=true; hits.push(h); } return h; };
      if(A.k==='curse'){ const h=cut(this.hpw*(A.act?.14:.06)*A.s,this.hpw*.5-(st.aid||0)); if(h) st.aid=(st.aid||0)+h.add; } if(A.k==='thief'&&A.act){ const h=cut(Math.min(this.target-this.floorWin,this.hpw)*.16*A.s,this.target); if(h&&!this.tower){ this.balance+=h.add; this.rs.win+=h.add; } }
      if(A.k==='oni'&&!A.act&&this.floorWin<this.target&&this.target-this.floorWin<this.hpw*(.1+.06*A.s)) cut(this.target,this.target); if(A.k==='mint'&&A.act){ this.freeLeft+=2; A.on=true; } }
    st.abest=Math.max(st.abest||0,total);
    if(J==='curse'&&!this.flat){ st.deep=(st.deep||0)+1+(flat.includes('wild')?1:0); const cap=this.hpw*.6-(st.cursed||0),h=this._hurt('eye',`저주 ${st.deep}`,Math.min(cap,this.hpw*(this.dv>1?.009:.0036)*st.deep)); if(h){ st.cursed=(st.cursed||0)+h.add; hits.push(h); } }
    if(F('dot')&&!this.flat){ const h=this._hurt('glass',E.t[0],Math.min(this.hpw*F('dot'),this.hpw*(this.job4?.35:.25)-(st.night||0))); if(h){ st.night=(st.night||0)+h.add; hits.push(h); } }
    if(J==='oni'&&!this.flat&&this.floorWin<this.target&&this.target-this.floorWin<this.hpw*(F('exec')||.18)){ const h=this._hurt('skull','처형!',this.target); if(h){ st.killed=true; if(F('reap')) this.charge=this.heroInfo.need; hits.push(h); } }
    // 150층 딜러: 체력이 반이 되면 멈추고 가면을 벗는다. 스핀 세 번을 돌려준다
    let phase=false; if(this.floor===LAST_FLOOR&&this.dv>1&&!this.flat&&!this.tower&&!st.ph&&this.floorWin>=this.target/2){ this.floorWin=Math.round(this.target/2); st.ph=2; phase=true; this.floorSpins=Math.max(0,this.floorSpins-3); }
    let phoenix=false; if(this.rv('phoenix')&&!this.phx&&this.floorState==='fail'){ this.phx=1; phoenix=true; this.tally('phx'); this.floorSpins=Math.max(0,this.floorSpins-Math.floor(this.rv('phoenix'))); }
    this.lastHit=this.floorWin-hpBefore; if(!this.flat) this._note({wins,scatters,symWin,scatterWin,megaPay,bingoBonus,chargeBonus,boosts,total,hpBefore,weak,doubleActive,flat,saved:kept||rewind||echo||saved.length>0});
    this.runEarn+=total;
    this.totalEarn+=total;
    this.bestRun=Math.max(this.bestRun,this.runEarn);
    this.bestSpin=Math.max(this.bestSpin,total);
    if(this.balance>this.maxCoins) this.maxCoins=this.balance;
    if(this.balance>this.runMax) this.runMax=this.balance;

    if(!weak){ this.winStreak++; this.loseStreak=0; }
    else { this.loseStreak++; this.winStreak=0; }

    this.history.unshift({win:total,bet:this.bet,floor:this.floor});
    if(this.history.length>12) this.history.pop();
    this.activeEffects.clear();

    const res={wins,winCells,scatters,
      symWin,scatterWin:Math.round(scatterWin),
      chargeBonus,streakBonus:Math.round(streakBonus),
      bingoBonus:Math.round(bingoBonus),bingoGroups,fullBingo,
      total,bet:this.bet,megaCount,megaPay,doubleActive,multiplier,shielded,boosts,hits,kept,saved,phoenix,phase,fruitUp,rewind,echo,weak,ult:this.skillNow&&this.hero?this.heroInfo.skill:'',assist:this.as?.on?{id:this.as.id,act:this.as.act,name:ASSIST[this.as.k](this.as.s)[this.as.act?2:0]}:null,lineCount:lines.length};
    this.rulex?.post?.(this,res);
    return res;
  }

  // ── 판 통계. 딜은 몬스터 체력에 대한 몫으로 센다. 그대로 더하면 마지막 몇 층이 전부를 차지하기 때문이다
  // 직업별로 쌓는 것: [스핀, 준 체력 몫, 약한 스핀, 깬 층]
  _mine(){ const h=this.hero&&this.log(); if(!h) return null; const t=h.t||(h.t={}),k=this.look; return Array.isArray(t[k])?t[k]:(t[k]=[0,0,0,0]); }
  _stat(e,name,v,n=1){ const f=this.rs.f,k=name.replace(/[ !]*\d*줄?$/,'')||name,x=f[k]||(Object.keys(f).length<80?f[k]=[e,0,0]:null); if(x){ x[1]+=n; x[2]+=v; } }
  _note(o){
    const r=this.rs,T=this.target,total=o.total,left=Math.max(0,T-o.hpBefore),k=total>0?Math.min(total,left)/total/T:0,t=this._mine(); // 넘친 피해는 빼고 센다
    r.gn=(+r.gn||0)+1; r.gt=(+r.gt||0)+total; // 이 층의 스핀 수와 딜. 층을 깨면 평균을 그래프에 남긴다
    r.n++; r.win+=Math.round(total*this.coinMul); if(!total) r.miss++; if(o.weak){ r.weak++; r.run=0; } else{ r.run++; r.best=Math.max(r.best,r.run); } if(this.wasFree) r.free++; if(o.saved) r.save++; if(this.skillNow) r.ult++; r.wild+=o.flat.filter(x=>x==='wild').length; if(o.doubleActive) r.dbl++;
    r.ret+=total/this.bet; r.hp+=total*k; if(t){ t[0]++; t[1]+=total*k; if(o.weak) t[2]++; } if(!o.hpBefore&&total>=T) r.hit1=1;
    if(total>r.top[0]) r.top=[total,this.floor,this.monster[1]]; const base=o.symWin+o.scatterWin+o.chargeBonus+o.bingoBonus,m=base>0?total/base:0; if(m>r.mx[0]) r.mx=[m,this.floor]; [2,5,10,50].forEach((v,i)=>{ if(m>=v) r.x[i]++; });
    // 곱하는 순서에 따라 몫이 달라지지 않게, 원천의 몫은 끝까지 곱한 값으로, 배율은 로그로 따로 쌓는다
    const S=[],src=(e,name,v,n=1)=>{ if(v>0) S.push([e,name,v,n]); }; src('cherry','줄 당첨',o.symWin); src('mega','MEGA 잭팟',o.megaPay); src('bomb','폭탄',o.scatterWin-o.megaPay,o.scatters.filter(s=>s.pay).length); src('target','콤보',o.bingoBonus); src('fruits','과일 콤보',o.fruitBonus); src('battery','이 갈기',o.chargeBonus);
    for(const b of o.boosts) if(b.m){ for(const x of S) x[2]*=b.m; const n=b.name.replace(/[ !]*\d*줄?$/,'')||b.name,g=r.b[n]||(Object.keys(r.b).length<80?r.b[n]=[b.e,0,0]:null); if(g&&b.m>0){ g[1]++; g[2]+=Math.log(b.m); } } else src(b.e,b.name,b.add);
    const got=S.reduce((a,x)=>a+x[2],0); if(got>0) for(const x of S) this._stat(x[0],x[1],x[2]/got*total*k,x[3]);
    const sum=o.wins.reduce((a,w)=>a+w.pay,0); if(sum) for(const w of o.wins){ const s=r.s[w.sym]||(r.s[w.sym]=[0,0]); s[0]++; s[1]+=w.pay/sum*o.symWin*(m||1)*k; }
  }

  // 유물이 당첨금에 하는 일. 하나씩 따로 곱하므로 서로 맞물리면 크게 뛴다
  _rxBoost(boost,{hitN,few,used,lines,wins,hp}){
    if(this.flat||!this.eq.length) return; const v=id=>this.rv(id),st=this.js,b=(id,m)=>boost('rx_'+id,RXOF(id).name,Math.round(m*100)/100);
    if(v('even')&&used%2===0) b('even',v('even')); if(v('odd')&&used%2===1) b('odd',v('odd'));
    if(v('boot')&&used<=1) b('boot',v('boot')); if(v('candle')&&used>1) b('candle',1+v('candle')*(used-1));
    const ch=wins.filter(w=>!w.two&&w.sym==='cherry').length; if(v('pot')&&ch) b('pot',1+v('pot')*ch);
    if(v('quiet')&&hitN>0&&hitN<=2) b('quiet',v('quiet')); if(v('snow')&&st.snow) b('snow',1+v('snow')*st.snow);
    if(Math.random()<v('hand')) b('hand',2); if(v('ring')&&this.hexOn('ring')) b('ring',v('ring'));
    if(st.heart&&!this.skillNow){ st.heart--; if(v('heart')) b('heart',v('heart')); }
    if(v('fang')&&hp<.5) b('fang',v('fang')); if(v('crown')&&this.floor%5===0) b('crown',v('crown'));
    if(hitN>=5&&Math.random()<v('chain')) b('chain',3); if(v('coil')&&st.coil) b('coil',1+v('coil')*st.coil);
    if(v('greed')&&this.balance>=this.bet*300) b('greed',v('greed'));
    if(v('clock')&&this.spinsLeft<1) b('clock',v('clock')); if(v('dice')) b('dice',.5+Math.random()*(v('dice')-.5));
    if(v('star')&&hitN>=lines/3) b('star',v('star')); if(v('dragon')&&this.ultNow) b('dragon',v('dragon')); if(v('cell')&&this.ultNow) b('cell',2); if(v('loop')) b('loop',v('loop')*2); if(v('book')) b('book',v('book')*2);
  }

  getState(){
    const s=this._state(); if(!this.tower) return s; for(const k of TWKEEP) if(k in s) s[k]=this._keep[k]; s.tw=this.twNow(); return s;
  }
  _state(){
    return {
      rs:this.rs, cards:this.cards, deck:this.deck, cc:this.cc, marks:this.marks, mk:this.mk, qn:this.qn, tw:this.tw, wp:this.wp, wm:this.wm, lr:this.lr, cp:this.cp, td:this.td, au:this.au, fk:this.fk, auR:this.auR, auC:this.auC,
      cnt:this.cnt, rx:this.rx, eq:this.eq, gn:this.gn, gp:this.gp, gr:this.gr, gm:this.gm, phx:this.phx,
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
      pendingMilestone:this.pendingMilestone, picks:this.picks||0, un:this.un||0,
      suppressLevels:this.suppressLevels||{},
      bet:this.bet, autoMax:this.autoMax, aid:!!this.aid,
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
      bosses:this.bosses, duelW:this.duelW, duelL:this.duelL, duelD:this.duelD, duelBy:this.duelBy,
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
    this.tower=this._keep=null;
    this.gift=!!s.gift;
    this.balance=s.balance??1000;
    this.gridSize=s.gridSize??3;
    this.unlockedGridSizes=new Set((s.unlockedGridSizes??[3]).map(n=>n===4?5:n)); if(this.gridSize===4) this.gridSize=5; // 없앤 4×4는 5×5로 바꿔 준다
    this.unlockedSymIds=new Set((s.unlockedSymIds??['cherry','lemon','orange','grape']).map(id=>id==='gift'?'bomb':id)); // 없앤 선물은 폭탄으로
    this.ownedConsumables=s.ownedConsumables??{};
    this.upgradeLevels=s.upgradeLevels??{};
    this.bingoPurchased=true;
    this.spinCount=s.spinCount??0;
    this.activePerks=[...new Set((s.activePerks??[]).map(p=>({boost_bell:'ring',boost_star:'ring',scatter_max:'bomb_chain'})[p]||p))].filter(p=>MILESTONE_PERKS.some(m=>m.id===p)); // 합친 능력은 새것으로
    this.weightBoosts={...s.weightBoosts}; delete this.weightBoosts.bell; delete this.weightBoosts.star;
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
    this.bet=s.bet>0?s.bet:10; this.autoMax=s.autoMax??true; this.aid=!!s.aid;
    this.runSpins=s.runSpins??(s.meta?0:this.spinCount);
    this.runMax=s.runMax??this.balance;
    this.runNo=s.runNo??1;
    this.shards=s.shards??0; this.cnt=s.cnt&&typeof s.cnt==='object'?{...s.cnt}:{}; this.rx=Object.fromEntries(Object.entries(s.rx||{}).filter(([k,v])=>RXOF(k)&&v>0).map(([k,v])=>[k,Math.min(RX_MAX,Math.floor(v))])); this.eq=(Array.isArray(s.eq)?s.eq:[]).filter(k=>this.rx[k]).slice(0,RX_SLOTS); this.gn=+s.gn||0; this.gp=+s.gp||0; this.gr=+s.gr||0; this.gm=s.gm===undefined?(Object.keys(this.rx).some(k=>RXOF(k).g>=4)?0:this.gn):Math.max(0,+s.gm||0); /* 천장이 생기기 전에 뽑은 횟수도 신화가 없으면 쳐준다 */ this.phx=+s.phx||0; this.chg=null; this.cg=null;
    // 카드가 생기기 전에 잡은 몬스터는 세 마리에 조각 하나로 쳐준다
    const cd=s.cards&&typeof s.cards==='object'?s.cards:Object.fromEntries(CARDS.map(c=>[c.id,Math.floor((this.cnt[c.id]||0)/3)])); this.cards=Object.fromEntries(CARDS.filter(c=>+cd[c.id]>0).map(c=>[c.id,Math.min(CARD_NEED.at(-1),Math.floor(+cd[c.id]))])); this.deck=(Array.isArray(s.deck)?s.deck:[]).filter((id,i,a)=>CARDOF(id)&&this.cardLv(id)&&a.indexOf(id)===i).slice(0,CARD_SLOTS);
    for(const k of ['con_narrow','con_uni','con_pareto']) if(this.ownedConsumables?.[k]){ this.shards+=this.ownedConsumables[k]*(k==='con_pareto'?3:2); delete this.ownedConsumables[k]; } for(const k of ['con_lucky','con_shield']) if(this.ownedConsumables?.[k]){ this.shards+=this.ownedConsumables[k]; delete this.ownedConsumables[k]; if(this.pendingConsumable===k) this.pendingConsumable=null; } // 없앤 소모품은 별조각으로 돌려준다
    this.lr=LOOKS.some(l=>l.id===s.lr?.l)?{l:s.lr.l,w:Math.max(-1,Math.min(WEAPONS.length*4-1,Math.floor(Number.isFinite(+s.lr.w)?+s.lr.w:-1)))}:null; this.wm=Math.max(0,Math.floor(+s.wm||0)); this.wp={}; for(const h of HEROES){ const w=s.wp?.[h.id]; if(!w||typeof w!=='object') continue; const own=Object.fromEntries(WEAPONS.filter(x=>x.h===h.id&&w.own?.[x.id]).map(x=>[x.id,1])),lv=Math.max(0,Math.min(WUP.length,Math.floor(+w.lv||0))); if(!Object.keys(own).length) continue;
      this.wp[h.id]={own,w:own[w.w]?w.w:null,lv,f:Math.max(0,Math.min(9,Math.floor(+w.f||0))),s:WSLOT.map((q,i)=>{ const x=w.s?.[i]; return lv>=q&&WOP(x?.k)?{k:x.k,g:Math.max(0,Math.min(3,Math.floor(+x.g||0))),n:Math.max(0,Math.floor(+x.n||0))}:null; })}; if(typeof w.c==='object'&&w.c&&WOP(w.c.k)&&w.c.i>=0&&w.c.i<3) this.wp[h.id].c={i:Math.floor(w.c.i),k:w.c.k,g:Math.max(0,Math.min(3,Math.floor(+w.c.g||0)))}; }
    this.cp=Object.fromEntries(Object.entries(s.cp&&typeof s.cp==='object'?s.cp:{}).filter(([k,v])=>LOOKS.some(l=>l.id===k)&&+v>0).map(([k,v])=>[k,Math.min(99,Math.floor(+v))])); this.td=typeof s.td?.d==='string'?{d:s.td.d,m:+s.td.m||0,c:+s.td.c||0,k:+s.td.k||0,w:+s.td.w||0}:null;
    this.au=(Array.isArray(s.au)?s.au:[]).filter((id,i,a)=>AUGOF(id)&&a.indexOf(id)===i).slice(0,AUG_FLOORS.length); this.fk=Math.max(0,+s.fk||0); this.auR=+s.auR||0; this.auC=Array.isArray(s.auC)&&s.auC.length===3&&s.auC.every(AUGOF)?s.auC:null;
    this.tw=s.tw&&Number.isFinite(+s.tw.f)?{f:Math.max(0,Math.min(1500,Math.floor(+s.tw.f))),n:Math.max(1,Math.min(1500,Math.floor(+s.tw.n||1))),d:Math.max(0,+s.tw.d||0),r:Math.max(0,Math.min(1500,Math.floor(+s.tw.r||0)))}:null; this.qn=Math.max(0,Math.min(999,Math.floor(+s.qn||0))); this.marks=s.marks===undefined?(+s.bestFloor>LAST_FLOOR?1:0):Math.max(0,Math.floor(+s.marks||0)); { let left=this.marks; this.mk={}; for(const m of MARKS){ const n=Math.min(m.max,left,Math.max(0,Math.floor(+s.mk?.[m.id]||0))); if(n){ this.mk[m.id]=n; left-=n; } } }
    this.cc=typeof s.cc==='string'&&LOOKS.some(l=>l.id===s.cc)?s.cc:null; this.as=null; this.ccGive=Math.max(0,Math.min(5,Math.floor(+s.ccGive||0)));
    this.meta={...(s.meta??{})}; if(this.meta.m_bell){ delete this.meta.m_bell; this.shards+=4; } // 없앤 벨 지참은 값을 돌려준다
    this.rs=s.rs&&typeof s.rs==='object'&&Array.isArray(s.rs.x)?JSON.parse(JSON.stringify(s.rs)):newStat(this.balance,this.runSpins>0);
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
    this.runEarn=this.runSpins?s.runEarn??old:0; // 아직 안 돌린 판의 점수는 0
    this.bestRun=s.bestRun??old;
    this.totalEarn=s.totalEarn??old;
    this.bestSpin=s.bestSpin??0;
    this.bosses=s.bosses??0; this.duelW=s.duelW??0; this.duelL=s.duelL??0; this.duelD=s.duelD??0; this.duelBy=Object.fromEntries(['luck','stat'].filter(k=>Array.isArray(s.duelBy?.[k])).map(k=>[k,[0,1,2].map(i=>Math.max(0,Math.floor(+s.duelBy[k][i]||0)))]));
    this.revives=s.revives??0;
    this.hero=s.hero??null;
    this.charge=s.charge??0;
    this.skillOn=s.skillOn??false;
    this.freeLeft=s.freeLeft??0;
    this.hs=s.hs&&typeof s.hs==='object'?JSON.parse(JSON.stringify(s.hs)):{}; for(const k in this.hs) if(!(+this.hs[k].x>=0)) this.hs[k].x=oldXp(this.hs[k]);
    this.un=+s.un||0; this.picks=+s.picks||0; { let g=0; while(UNION_GIFT[this.un]&&this.unionLv>=UNION_GIFT[this.un][0]) g+=UNION_GIFT[this.un++][1]; this.shards+=g+MAST_SHARD*this.mast100(); }
    this.playSec=+s.playSec||0; this.runSec=+s.runSec||0;
    this.jobs=(Array.isArray(s.jobs)?s.jobs:[]).filter(JOB);
    this.dv=s.dv??(s.runSpins>0?1:DV); this.hex=(Array.isArray(s.hex)?s.hex:[]).filter(h=>(h.id==='ring'||HEX.some(x=>x.id===h.id))&&h.left>0);
    // 직업은 한 줄기다: 이어지지 않는 옛 조합은 이어지는 데까지만 살린다
    this.jobs=[...new Set(this.jobs.flatMap(LINE))]; const l=[s.job,s.job3,s.job4].filter(Boolean); let leaf=null; for(const id of l){ const j=JOB(id); if(j&&j.hero===this.hero&&(j.from||null)===leaf) leaf=id; else break; } this._line((s.floor||1)<=5?null:leaf); // 새 판은 언제나 처음 캐릭터로 시작한다
    this.jobPick=false; this._owed(); // 전직할 층을 이미 넘겼는데 아직 안 했으면 다시 묻는다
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
