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
const floorNeed = f => 0.5*1.15**(f-1)*1.014**((f-1)**2);
const BOSSES = [
  {id:'nofruit', name:'썩은 호박',  desc:'과일 줄은 절반만 준다'},
  {id:'nodiag',  name:'벽돌 골렘',  desc:'대각선 줄이 막힌다'},
  {id:'short',   name:'시계 도둑',  desc:'스핀이 4번 줄어든다'},
  {id:'nowild',  name:'가면 광대',  desc:'WILD가 나오지 않는다'},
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
  {id:'r_first',  e:'x2',     name:'먼저 치기',    desc:'층의 첫 5스핀 당첨금 ×1.4'},
  {id:'r_last',   e:'flame',  name:'뒷심',         desc:'층의 마지막 5스핀 당첨금 ×1.5'},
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
    this.hero=id; this.charge=0; this.skillOn=false;
    if(this.runSpins===0) this._startBonus();
    else if(id==='luna'){ this.unlockedSymIds.add('wild'); this._rebuildPool(); }
    return true;
  }
  get heroInfo(){ return HEROES.find(h=>h.id===this.hero)||null; }
  get skillReady(){ return !!this.hero&&!this.skillOn&&this.charge>=this.heroInfo.need; }
  useSkill(){
    if(this.spinning||!this.skillReady) return false;
    this.charge=0;
    if(this.hero==='mint') this.freeLeft=2; else this.skillOn=true;
    return true;
  }

  relic(id){ return this.relics[id]||0; }
  get boss(){ return this.floor%5?null:BOSSES[(this.floor/5-1+this.runNo-1)%BOSSES.length]; }
  get zone(){ return ZONES[Math.floor((this.floor-1)/5)%ZONES.length]; }
  // 층의 몬스터: 딴 코인이 그대로 피해가 된다
  get monster(){ const b=this.boss; return b?['b_'+b.id,b.name]:MONSTERS[(this.floor*7+this.runNo)%MONSTERS.length]; }
  get spinsMax(){ return FLOOR_SPINS+this.relic('r_time')-(this.boss?.id==='short'?4:0); }
  get spinsLeft(){ return Math.max(0,this.spinsMax-this.floorSpins); }
  get target(){ return nice(floorBet(this.floor)*FLOOR_SPINS*floorNeed(this.floor)); }
  get floorState(){ return this.floorWin>=this.target?'clear':this.spinsLeft<=0&&!this.free?'fail':'play'; }
  // 층에 실패했을 때 유니코인으로 스핀 5번을 더 산다. 한 판에 살 때마다 두 배
  get reviveCost(){ return 20*2**this.revives; }
  revive(){ this.revives++; this.floorSpins=Math.max(0,this.spinsMax-5); if(this.balance<floorBet(this.floor)*5) this.balance=floorBet(this.floor)*5; this.fitBet(); }
  floorReward(){
    const b=floorBet(this.floor);
    return Math.round(b*(12+(this.boss?18:0)+this.spinsLeft*1.5)*(1+0.6*this.relic('r_save'))*(this.hero==='mint'?1.7:1));
  }
  // 층을 깼다: 보상을 받고 다음 층으로. 유물 고르기는 pendingMilestone이 맡는다
  nextFloor(){
    const got=this.floorReward(),boss=!!this.boss;
    this.balance+=got; this.runMax=Math.max(this.runMax,this.balance); this.maxCoins=Math.max(this.maxCoins,this.balance);
    if(boss){ this.shards+=3; this.bosses++; }
    const was=this.bet/floorBet(this.floor);
    this.floor++; this.freeGot=0; this.floorSpins=0; this.floorWin=0;
    this.bestFloor=Math.max(this.bestFloor,this.floor);
    this.bet=floorBet(this.floor)*([1,2,5,10].includes(was)?was:1); this.fitBet();
    this.pendingMilestone='floor';
    return {got,boss};
  }

  symMult(id){ const lv=this.symLv[id]||0; return 1.2**lv*1.5**Math.floor(lv/5); }
  symTier(id){ return Math.min(4,Math.floor((this.symLv[id]||0)/5)); }
  symName(id){ return TIERS[this.symTier(id)]+SYM[id].name; }
  symPrice(id){ return nice(SYM[id].val*14*1.8**(this.symLv[id]||0)); }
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
    const gain=this.runReward();
    const keep={duelW:this.duelW,duelL:this.duelL,duelD:this.duelD,shards:this.shards+gain,meta:this.meta,maxCoins:this.maxCoins,spinCount:this.spinCount,runNo:this.runNo+1,pin:this.pin,bestFloor:this.bestFloor,bestRun:this.bestRun,totalEarn:this.totalEarn,bestSpin:this.bestSpin,bosses:this.bosses,hero:this.hero};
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
    if(s.id==='wild'&&this.boss?.id==='nowild') return 0;
    if(this.activePerks.includes('wild_magnet')&&s.id==='wild') w*=2;
    if(this.hero==='luna'&&s.id==='wild') w*=0.3;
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
    if(this.hero&&!this.skillNow) this.charge=Math.min(this.heroInfo.need,this.charge+1);
    if(!wasFree) this.balance-=this.bet;
    this.freeSpin=false;
    this.spinCount++;
    this.runSpins++;
    if(!wasFree) this.floorSpins++; // 무료 스핀은 층의 스핀을 쓰지 않는다
    const n=this.gridSize;
    this.grid=this._rollGrid(n);
    if(this.skillNow&&this.hero==='luna') this.grid.forEach(r=>r[n>>1]='wild');
    return {grid:this.grid,wasFree};
  }

  _topSym(){
    let best=null;
    for(const s of this._pool) if(!s.special&&(!best||s.val>best.val)) best=s;
    return best&&best.id;
  }

  resolve(){
    const flat=this.grid.flat();
    const wildPower=(this.upgradeLevels['up_wild_power']||0)*0.10+this.relic('r_wild')*0.30;
    const boss=this.boss?.id;
    const left=this.spinsLeft,used=this.floorSpins;

    const wins=[];
    const winCells=new Set();
    const n=this.gridSize;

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

    const hasDiagBoost=this.activePerks.includes('diag_boost');
    const hasCrownPower=this.activePerks.includes('crown_power');

    for(const line of lines){
      if(boss==='nodiag'&&line.isDiag) continue;
      // Find the longest consecutive run of matching symbols anywhere in the line
      let bestCells=[], bestTarget=null;
      for(let start=0; start<=line.coords.length-3; start++){
        const [r0,c0]=line.coords[start];
        // Determine target: first non-wild from this start position
        let target=null;
        for(let j=start;j<line.coords.length;j++){
          const sid=this.grid[line.coords[j][0]][line.coords[j][1]];
          if(sid!=='wild'){target=sid;break;}
        }
        // 전부 WILD면 가진 심볼 중 제일 비싼 것으로 친다
        if(!target||SYM[target].special) target=target&&target!=='wild'?null:this._topSym();
        if(!target) continue;
        const cells=[];
        for(let j=start;j<line.coords.length;j++){
          const id=this.grid[line.coords[j][0]][line.coords[j][1]];
          if(id===target||id==='wild') cells.push(line.coords[j]); else break;
        }
        if(cells.length>bestCells.length){bestCells=cells;bestTarget=target;}
      }
      if(bestCells.length<3) continue;
      let baseMult=this.lineMult(bestCells.length);
      const wilds=bestCells.filter(([r,c])=>this.grid[r][c]==='wild').length;
      baseMult*=1+wildPower*wilds;
      if(hasDiagBoost&&line.isDiag) baseMult*=2;
      if(hasCrownPower&&bestTarget==='crown') baseMult*=3;
      const mult=Math.round(baseMult*10)/10;
      bestCells.forEach(([rr,cc])=>winCells.add(`${rr},${cc}`));
      wins.push({sym:bestTarget,count:bestCells.length,mult,cells:bestCells,name:line.name,isDiag:line.isDiag});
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
      w.pay=Math.max(1,Math.round(this.linePay(w.sym,w.count)*w.mult/this.lineMult(w.count)*(boss==='nofruit'&&FRUITS.includes(w.sym)?0.5:1)));
      symWin+=w.pay;
    }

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
      for(const w of wins){ symGroups[w.sym]=(symGroups[w.sym]||0)+1; }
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
      if(wins.length>=totalLines){ fullBingo=true; bingoBonus+=this.bet*100; }
    }

    // 무료가 무료를 부르면 5×5에서 끝나지 않는다
    if(this.activePerks.includes('free_spin')&&bingoGroups.length>0&&!this.wasFree&&this.freeGot<5){ this.freeSpin=true; this.freeGot++; }

    const shielded=this.activeEffects.has('shield');
    // 마지막에 전체에 곱하는 것들. 화면에 하나씩 보여 준다
    let total=Math.round(symWin+scatterWin+fruitBonus+chargeBonus+bingoBonus);
    const boosts=[];
    const boost=(e,name,m)=>{ if(!total) return; const add=Math.round(total*(m-1)); boosts.push({e,name,add}); total+=add; };
    if(this.relic('r_first')&&used<=5) boost('x2','먼저 치기',1.4**this.relic('r_first'));
    if(this.relic('r_last')&&left<5) boost('flame','뒷심',1.5**this.relic('r_last'));
    if(this.relic('r_crit')&&Math.random()<1-0.92**this.relic('r_crit')) boost('double','치명타!',3);
    if(this.skillNow&&this.hero==='rose') boost('double','일섬',3);
    if(boss==='tax') boost('skull','세금',0.75);
    if(shielded&&total===0) this.balance+=this.bet;
    this.balance+=total;
    this.floorWin+=total;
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
      total,bet:this.bet,megaCount,megaPay,doubleActive,multiplier,shielded,boosts,lineCount:lines.length};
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
